/* NoorStudio — formats Reel supplémentaires, profondeur 2,5D, vidéos libres, récitation. */
window.ReelFormats = (() => {
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (v) => 1 - Math.pow(1 - clamp(v), 3);
  const AR = '"Amiri", serif';
  const main = (C) => C.bodyText || C.titleText || C.sc.spoken || "";
  const font = (C, size, fam, weight = 700) => (C.ctx.font = `${weight} ${Math.round(size * C.fs)}px ${fam || C.uiFont}`);

  // Découpe en lignes, réduit la taille jusqu'à tenir dans maxH
  function fit(C, text, width, maxH, size, fam, lh = C.bodyLineRatio) {
    let lines, h;
    for (; ; size -= 3) {
      font(C, size, fam);
      const cjk = /[\u3040-\u9fff\u0e00-\u0eff]/.test(text);
      lines = [""];
      for (const w of String(text).split(cjk ? "" : /\s+/)) {
        const i = lines.length - 1;
        const next = lines[i] ? lines[i] + (cjk ? "" : " ") + w : w;
        if (lines[i] && C.ctx.measureText(next).width > width) lines.push(w);
        else lines[i] = next;
      }
      h = lines.length * size * C.fs * lh;
      if (h <= maxH || size <= 22) return { lines, h, step: size * C.fs * lh };
    }
  }
  function write(C, f, y, color, x = C.centerX, align = "center", dir = C.fallbackDir) {
    const c = C.ctx;
    c.save();
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.direction = dir;
    f.lines.forEach((l, i) => c.fillText(l, x, y + f.step * (i + 0.5)));
    c.restore();
  }
  function box(c, x, y, w, h, r, fill) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = fill;
    c.fill();
  }
  const center = (C, text, size, color, offset = 0, fam) => {
    const f = fit(C, text, C.contentWidth, C.availableH * 0.6, size, fam);
    write(C, f, C.safeTop + (C.availableH - f.h) / 2 + offset, color);
  };

  const draw = {
    // 1. Typographie animée calée sur la durée de la voix
    typo(C) {
      const c = C.ctx;
      for (let i = 0; i < 70; i++) {
        c.globalAlpha = 0.2 + 0.6 * Math.abs(Math.sin(C.tClamped * 1.5 + i));
        box(c, (i * 379) % C.W, (i * 733 + C.tClamped * (8 + (i % 5) * 6)) % C.H, 4, 4, 2, C.theme.accent);
      }
      c.globalAlpha = 1;
      const words = String(C.sc.spoken || main(C)).split(/\s+/);
      const speech = C.sc.audioBuffer ? C.sc.audioBuffer.duration : C.dur * 0.85;
      const total = words.join("").length || 1;
      let chars = 0, now = 0;
      for (let i = 0; i < words.length; i++) {
        if (C.localT >= (chars / total) * speech) now = i;
        chars += words[i].length;
      }
      const start = now - (now % 4);
      const before = words.slice(0, now).join("").length;
      const p = ease((C.localT - (before / total) * speech) / 0.25);
      words.slice(start, now + 1).forEach((w, i, a) => {
        const last = i === a.length - 1;
        font(C, 110);
        const size = 110 * Math.min(1, C.contentWidth / c.measureText(w).width) * (last ? 0.6 + 0.4 * p : 0.8);
        font(C, size);
        c.fillStyle = last ? C.theme.accent : C.theme.title;
        c.textAlign = "center";
        c.direction = C.fallbackDir;
        c.fillText(w, C.centerX + (last ? (1 - p) * 120 * C.fs : 0), C.safeTop + C.availableH * 0.28 + i * 150 * C.fs);
      });
    },

    // 2. Verset calligraphié + traduction surlignée progressivement
    verse(C) {
      const c = C.ctx;
      let y = C.safeTop + 60 * C.fs;
      if (C.arabicText) {
        const a = fit(C, C.arabicText, C.contentWidth, C.availableH * 0.45, 76, AR, 1.9);
        write(C, a, y, C.theme.arabic, C.centerX, "center", "rtl");
        y += a.h + 50 * C.fs;
      }
      const t = fit(C, main(C), C.contentWidth - 40 * C.fs, C.safeBottom - y - 80 * C.fs, 46);
      const done = clamp(C.localT / (C.dur * 0.85)) * t.lines.length;
      t.lines.forEach((l, i) => {
        const w = c.measureText(l).width + 24 * C.fs;
        const p = clamp(done - i);
        const x = C.fallbackDir === "rtl" ? C.centerX + w / 2 - w * p : C.centerX - w / 2;
        c.globalAlpha = 0.3;
        box(c, x, y + t.step * i + t.step * 0.12, w * p, t.step * 0.76, 8, C.theme.accent);
        c.globalAlpha = 1;
      });
      write(C, t, y, C.theme.body);
      font(C, 30);
      write(C, { lines: [C.sourceText], step: 40 * C.fs }, y + t.h + 30 * C.fs, C.theme.accent);
    },

    // 3. Quiz : question + minuteur circulaire (1re scène), puis réponses révélées
    timer(C) {
      const c = C.ctx;
      if (C.sceneIdx > 0) {
        c.save();
        const s = 0.85 + 0.15 * ease(C.localT / 0.45);
        c.translate(C.centerX, C.H / 2);
        c.scale(s, s);
        c.translate(-C.centerX, -C.H / 2);
        center(C, main(C), 58, C.theme.title);
        c.restore();
        return;
      }
      const f = fit(C, C.titleText || main(C), C.contentWidth, C.availableH * 0.4, 62);
      write(C, f, C.safeTop + 50 * C.fs, C.theme.title);
      const y = C.safeTop + C.availableH * 0.72, r = 130 * C.fs;
      c.lineWidth = 22 * C.fs;
      c.strokeStyle = C.theme.accent;
      c.beginPath();
      c.arc(C.centerX, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - C.localT / C.dur));
      c.stroke();
      font(C, 100);
      write(C, { lines: [String(Math.ceil(C.dur - C.localT))], step: 0 }, y, C.theme.title);
    },

    // 4. Compte à rebours Top N
    countdown(C) {
      const n = C.timeline.scenes.length - C.sceneIdx;
      if (C.sceneIdx === 0) return center(C, C.titleText || main(C), 72, C.theme.title);
      const p = ease(C.localT / 0.45);
      font(C, 360 * (1.5 - 0.5 * p));
      write(C, { lines: [String(n)], step: 0 }, C.safeTop + 230 * C.fs, C.theme.accent);
      const y = C.safeTop + 460 * C.fs + (1 - p) * 500 * C.fs;
      const f = fit(C, main(C), C.contentWidth - 80 * C.fs, C.safeBottom - C.safeTop - 540 * C.fs, 48);
      box(C.ctx, C.contentLeft, y, C.contentWidth, f.h + 80 * C.fs, 32 * C.fs, C.theme.badgeBg);
      write(C, f, y + 40 * C.fs, C.theme.title);
    },

    // 5. Carte qui se retourne (mythe → réalité)
    flip(C) {
      const c = C.ctx;
      const p = C.sceneIdx ? clamp(C.localT / 0.7) : 1;
      const sc = p < 0.5 ? C.timeline.scenes[C.sceneIdx - 1] : C.sc;
      const y = C.safeTop + 60 * C.fs, h = C.availableH - 120 * C.fs;
      c.save();
      c.translate(C.centerX, 0);
      c.scale(Math.max(0.01, Math.abs(Math.cos(p * Math.PI))), 1);
      c.translate(-C.centerX, 0);
      const tint = sc.kind === "myth" ? "#B5473A" : sc.kind === "reality" ? "#23855A" : C.theme.border;
      box(c, C.contentLeft, y, C.contentWidth, h, 44 * C.fs, tint);
      box(c, C.contentLeft + 10, y + 10, C.contentWidth - 20, h - 20, 38 * C.fs, C.theme.bgBottom);
      font(C, 36);
      write(C, { lines: [sc.badge || ""], step: 60 * C.fs }, y + 40 * C.fs, C.theme.accent);
      const f = fit(C, sc.body || sc.title || sc.spoken, C.contentWidth - 90 * C.fs, h - 200 * C.fs, 54);
      write(C, f, y + (h - f.h) / 2, C.theme.title);
      c.restore();
    },

    // 6. Messagerie : bulles qui s'accumulent
    chat(C) {
      const c = C.ctx, gap = 28 * C.fs, w = C.contentWidth * 0.82;
      const items = C.timeline.scenes.slice(0, C.sceneIdx + 1).map((s, i) => {
        const typing = i === C.sceneIdx && i % 2 === 1 && C.localT < 0.8;
        const text = typing ? "• • •" : s.body || s.title || s.spoken;
        return { i, f: fit(C, text, w - 60 * C.fs, C.availableH * 0.55, 38) };
      });
      const total = items.reduce((n, m) => n + m.f.h + 50 * C.fs + gap, 0);
      let y = C.safeTop + 30 * C.fs - Math.max(0, total - C.availableH + 30 * C.fs);
      c.save();
      c.beginPath();
      c.rect(0, C.safeTop, C.W, C.availableH);
      c.clip();
      for (const { i, f } of items) {
        const right = i % 2 === 1;
        const x = right ? C.contentLeft + C.contentWidth - w : C.contentLeft;
        const h = f.h + 50 * C.fs;
        box(c, x, y, w, h, 34 * C.fs, right ? C.theme.accent : "#F4F4F2");
        write(C, f, y + 25 * C.fs, "#14201B", x + w / 2);
        y += h + gap;
      }
      c.restore();
    },

    // 7. Infographie : chiffre présent dans le texte → compteur + barre ; sinon frise
    info(C) {
      const c = C.ctx, m = main(C).match(/(\d+(?:[.,]\d+)?)\s*(%)?/);
      const p = ease(C.localT / 1.6);
      if (m && m[2]) {
        const v = parseFloat(m[1].replace(",", "."));
        font(C, 220);
        write(C, { lines: [Math.round(v * p) + " %"], step: 0 }, C.safeTop + 220 * C.fs, C.theme.accent);
        box(c, C.contentLeft, C.safeTop + 400 * C.fs, C.contentWidth, 44 * C.fs, 22 * C.fs, C.theme.badgeBg);
        box(c, C.contentLeft, C.safeTop + 400 * C.fs, C.contentWidth * clamp((v / 100) * p), 44 * C.fs, 22 * C.fs, C.theme.accent);
        const f = fit(C, main(C), C.contentWidth, C.availableH - 560 * C.fs, 42);
        return write(C, f, C.safeTop + 510 * C.fs, C.theme.body);
      }
      const n = C.timeline.scenes.length, step = (C.availableH * 0.4) / n;
      const x = C.contentLeft + 24 * C.fs, top = C.safeTop + 40 * C.fs;
      box(c, x - 4, top, 8, step * (C.sceneIdx + p), 4, C.theme.accent);
      for (let i = 0; i <= C.sceneIdx; i++) box(c, x - 18 * C.fs, top + step * (i + 1) - 18 * C.fs, 36 * C.fs, 36 * C.fs, 18 * C.fs, C.theme.accent);
      const f = fit(C, main(C), C.contentWidth - 40 * C.fs, C.availableH * 0.5, 44);
      write(C, f, top + C.availableH * 0.45, C.theme.title);
    },

    // 10. Écriture progressive sur tableau blanc (balayage ligne par ligne + pointe du feutre)
    hand(C) {
      const c = C.ctx, fam = `"Segoe Print", "Bradley Hand", "Comic Sans MS", ${C.uiFont}`;
      box(c, C.contentLeft - 20, C.safeTop, C.contentWidth + 40, C.availableH, 24, "#FBFBF7");
      const f = fit(C, main(C), C.contentWidth - 50 * C.fs, C.availableH - 100 * C.fs, 56, fam, 1.7);
      const done = clamp(C.localT / (C.dur * 0.82)) * f.lines.length;
      const top = C.safeTop + (C.availableH - f.h) / 2, rtl = C.fallbackDir === "rtl";
      f.lines.forEach((l, i) => {
        const p = clamp(done - i), w = c.measureText(l).width;
        if (!p) return;
        const left = C.centerX - w / 2, edge = rtl ? left + w * (1 - p) : left + w * p;
        c.save();
        c.beginPath();
        c.rect(rtl ? edge : left, top + f.step * i, w * p, f.step);
        c.clip();
        write(C, { lines: [l], step: f.step }, top + f.step * i, "#16264A");
        c.restore();
        if (p < 1) box(c, edge - 8, top + f.step * (i + 0.6) + Math.sin(C.localT * 30) * 8, 16, 16, 8, "#C0392B");
      });
    },
  };

  // ---- Fonds : vidéo libre ou parallaxe 2,5D
  let video = null, credit = "", depth = null;
  function cover(c, m, W, H, scale = 1, dx = 0) {
    const mw = m.videoWidth || m.naturalWidth || m.width, mh = m.videoHeight || m.naturalHeight || m.height;
    const k = Math.max(W / mw, H / mh) * scale;
    c.drawImage(m, (W - mw * k) / 2 + dx, (H - mh * k) / 2, mw * k, mh * k);
  }
  function background(c, W, H, t, opts) {
    const useVideo = video && video.readyState >= 2;
    const useDepth = depth && opts.bgFrames && opts.bgFrames[0] === depth.src;
    if (!useVideo && !useDepth) return false;
    if (useVideo) cover(c, video, W, H);
    else {
      const s = Math.sin(t * 0.6);
      cover(c, depth.src, W, H, 1.1, -s * W * 0.008);
      cover(c, depth.front, W, H, 1.13, s * W * 0.025);
    }
    c.fillStyle = "rgba(5, 12, 20, 0.55)";
    c.fillRect(0, 0, W, H);
    if (useVideo) {
      c.fillStyle = "#fff";
      c.font = `400 ${Math.round(H / 100)}px sans-serif`;
      c.fillText(credit, W * 0.04, H * 0.985, W * 0.92);
    }
    return true;
  }

  async function makeDepth(img) {
    const { pipeline, RawImage } = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2");
    const cv = document.createElement("canvas");
    cv.width = img.naturalWidth || img.width;
    cv.height = img.naturalHeight || img.height;
    const c = cv.getContext("2d");
    c.drawImage(img, 0, 0);
    const estimate = await pipeline("depth-estimation", "onnx-community/depth-anything-v2-small", { dtype: "q8" });
    const out = await estimate(await RawImage.fromURL(cv.toDataURL("image/jpeg", 0.9)));
    const map = out.depth.resize ? await out.depth.resize(cv.width, cv.height) : out.depth;
    const px = c.getImageData(0, 0, cv.width, cv.height);
    // Valeur élevée = proche : l'alpha isole l'avant-plan avec un bord doux
    for (let i = 0; i < cv.width * cv.height; i++) px.data[i * 4 + 3] = clamp((map.data[i] - 120) / 40) * 255;
    c.putImageData(px, 0, 0);
    depth = { src: img, front: cv };
  }

  async function findVideo(query) {
    const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=20&prop=videoinfo&viprop=url|derivatives|extmetadata&gsrsearch=" + encodeURIComponent("filetype:video " + query);
    const data = await (await fetch(url)).json();
    const list = Object.values(data.query?.pages || {}).map((p) => p.videoinfo?.[0]).filter((v) => /^(CC0|Public domain|CC BY)(?!.*(NC|ND))/i.test(v?.extmetadata?.LicenseShortName?.value || ""));
    if (!list.length) throw new Error("Aucune vidéo libre trouvée.");
    const v = list[Math.floor(Math.random() * list.length)];
    const small = (v.derivatives || []).filter((d) => d.height >= 480 && d.height <= 1080 && /webm/.test(d.type))[0];
    const el = document.createElement("video");
    Object.assign(el, { crossOrigin: "anonymous", muted: true, loop: true, playsInline: true, src: small?.src || v.url });
    await new Promise((ok, ko) => { el.onloadeddata = ok; el.onerror = () => ko(new Error("Vidéo illisible, réessayez.")); });
    await el.play();
    const author = (v.extmetadata.Artist?.value || "").replace(/<[^>]*>/g, "").trim();
    credit = `${author} · ${v.extmetadata.LicenseShortName.value} · Wikimedia Commons`;
    video = el;
  }

  // ---- Récitation (Alafasy, cdn.islamic.network)
  async function recite(scenes) {
    const Q = window.QURAN_META, audio = new AudioContext();
    let count = 0;
    try {
      for (const sc of scenes) {
        const ref = sc.arabic && Q.findRefs(sc.source || sc.badge)[0];
        const v = ref && Q.validate(ref.surah, ref.ayah);
        if (!v?.ok) continue;
        const base = Q.surahs.slice(0, v.surah.n - 1).reduce((n, s) => n + s.ayahs, 0);
        const parts = [];
        for (let a = v.from; a <= v.to; a++) {
          const res = await fetch(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${base + a}.mp3`);
          if (!res.ok) throw new Error("Récitation indisponible.");
          parts.push(await audio.decodeAudioData(await res.arrayBuffer()));
        }
        const all = audio.createBuffer(1, parts.reduce((n, b) => n + b.length, 0), audio.sampleRate);
        parts.reduce((at, b) => (all.copyToChannel(b.getChannelData(0), 0, at), at + b.length), 0);
        sc.audioBuffer = all;
        count++;
      }
    } finally {
      audio.close();
    }
    if (!count) throw new Error("Aucune scène avec verset arabe et référence valide.");
  }

  function mountTools(parent, api) {
    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin:8px 0";
    const status = document.createElement("small");
    status.style.width = "100%";
    status.setAttribute("role", "status");
    const query = document.createElement("select");
    query.setAttribute("aria-label", "Thème de la vidéo de fond");
    [["sea waves", "Mer"], ["clouds sky", "Ciel"], ["forest nature", "Nature"], ["earth from space", "Espace"], ["mosque architecture", "Architecture"]].forEach(([v, l]) => query.add(new Option(l, v)));
    const button = (label, task) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = label;
      b.onclick = async () => {
        b.disabled = true;
        status.textContent = "Chargement…";
        try { await task(); status.textContent = "Prêt."; api.redraw(); }
        catch (e) { status.textContent = e.message; }
        b.disabled = false;
      };
      bar.append(b);
    };
    bar.append(query);
    button("Vidéo libre en fond", () => findVideo(query.value));
    button("Parallaxe 2,5D", async () => {
      const img = api.getImage();
      if (!img) throw new Error("Choisissez d'abord une image de fond (IA ou la vôtre).");
      video = null;
      await makeDepth(img);
    });
    button("Récitation du verset", async () => { await recite(api.getScenes()); api.apply(); });
    button("Retirer le fond", async () => { video = null; depth = null; });
    bar.append(status);
    parent.after(bar);
  }

  return { draw, background, mountTools };
})();
