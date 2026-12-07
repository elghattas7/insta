/*
 * NoorStudio — outils d'export sans dépendance : archive ZIP et PDF.
 *  - makeZip(files)  : [{ name, data: Uint8Array }]  → Blob (méthode « stockée » : les PNG sont déjà compressés)
 *  - makePdf(pages)  : [{ jpeg: Uint8Array, width, height }] → Blob (une image JPEG plein cadre par page)
 */
window.ExportTools = (() => {
  const encoder = new TextEncoder();

  // ---- CRC-32 (nécessaire au format ZIP)
  let crcTable = null;
  function crc32(bytes) {
    if (!crcTable) {
      crcTable = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        crcTable[n] = c >>> 0;
      }
    }
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function dosDateTime(date) {
    const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
    const day = ((Math.max(1980, date.getFullYear()) - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
    return { time, day };
  }

  function makeZip(files) {
    const now = dosDateTime(new Date());
    const chunks = [];
    const central = [];
    let offset = 0;

    files.forEach((file) => {
      const nameBytes = encoder.encode(file.name);
      const data = file.data;
      const crc = crc32(data);

      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); // noms de fichiers en UTF-8
      local.setUint16(8, 0, true); // stocké
      local.setUint16(10, now.time, true);
      local.setUint16(12, now.day, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true);
      local.setUint32(22, data.length, true);
      local.setUint16(26, nameBytes.length, true);
      local.setUint16(28, 0, true);
      chunks.push(new Uint8Array(local.buffer), nameBytes, data);

      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true);
      cd.setUint16(4, 20, true);
      cd.setUint16(6, 20, true);
      cd.setUint16(8, 0x0800, true);
      cd.setUint16(10, 0, true);
      cd.setUint16(12, now.time, true);
      cd.setUint16(14, now.day, true);
      cd.setUint32(16, crc, true);
      cd.setUint32(20, data.length, true);
      cd.setUint32(24, data.length, true);
      cd.setUint16(28, nameBytes.length, true);
      cd.setUint32(42, offset, true);
      central.push(new Uint8Array(cd.buffer), nameBytes);

      offset += 30 + nameBytes.length + data.length;
    });

    const centralSize = central.reduce((sum, c) => sum + c.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);

    return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
  }

  // ---- PDF : une page par image JPEG ; 1 px d'image = 0,75 pt (taille réelle à 96 dpi)
  function makePdf(pages) {
    const parts = [];
    const offsets = [];
    let length = 0;
    const push = (chunk) => {
      const bytes = typeof chunk === "string" ? encoder.encode(chunk) : chunk;
      parts.push(bytes);
      length += bytes.length;
    };
    const beginObject = (id) => {
      offsets[id] = length;
      push(`${id} 0 obj\n`);
    };

    // Numérotation : 1 = catalogue, 2 = liste des pages, puis 3 objets par page (page, contenu, image)
    push("%PDF-1.4\n%\u00E2\u00E3\u00CF\u00D3\n");
    beginObject(1);
    push("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
    beginObject(2);
    push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>\nendobj\n`);

    pages.forEach((page, i) => {
      const pageId = 3 + i * 3;
      const contentId = pageId + 1;
      const imageId = pageId + 2;
      const w = Math.round(page.width * 0.75 * 100) / 100;
      const h = Math.round(page.height * 0.75 * 100) / 100;

      beginObject(pageId);
      push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
      );

      const content = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
      beginObject(contentId);
      push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`);

      beginObject(imageId);
      push(
        `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpeg.length} >>\nstream\n`
      );
      push(page.jpeg);
      push("\nendstream\nendobj\n");
    });

    const objectCount = 2 + pages.length * 3;
    const xrefStart = length;
    let xref = `xref\n0 ${objectCount + 1}\n0000000000 65535 f \n`;
    for (let id = 1; id <= objectCount; id++) xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
    push(xref);
    push(`trailer\n<< /Size ${objectCount + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

    return new Blob(parts, { type: "application/pdf" });
  }

  return { crc32, makeZip, makePdf };
})();
