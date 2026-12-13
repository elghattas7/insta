/*
 * NoorStudio — Générateur vidéo Instagram Reels (9:16 · 1080×1920)
 *  - Transforme automatiquement le script Reel généré en vidéo verticale animée adaptée à Instagram
 *  - Mode Studio Animé 100 % gratuit, sans clé API et utilisable hors ligne
 *  - Enrichissement gratuit optionnel : voix off (TTS public, sans clé API) + fond IA animé (image Pollinations)
 *  - Export vidéo (.mp4 / .webm) via MediaRecorder + export sous-titres (.srt) + prompts IA externes
 */
window.ReelVideo = (() => {
  const WIDTH = 1080;
  const HEIGHT = 1920;
  const FPS = 30;
  const LATIN_FONT = '"Plus Jakarta Sans", "Segoe UI", sans-serif';
  const PLAYFAIR = '"Playfair Display", Georgia, serif';
  const ARABIC_FONT = '"Amiri", "Traditional Arabic", serif';
  const RTL_CHAR = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  const TALL_SCRIPT_LANGS = new Set(["ur", "brh", "my", "km", "lo", "th", "si", "ml", "kn", "te", "ta", "or"]);

  // Formats de sortie : Reel/Story 9:16, fil carré 1:1 et portrait 4:5.
  // Les zones sûres reprennent celles d'Instagram, pondérées pour les formats non verticaux.
  const FORMATS = {
    vertical: {
      key: "vertical",
      label: "9:16 · Reel / Story",
      width: 1080,
      height: 1920,
      safe: { top: 220, bottom: 350, left: 72, right: 145 },
    },
    square: {
      key: "square",
      label: "1:1 · Fil",
      width: 1080,
      height: 1080,
      safe: { top: 120, bottom: 170, left: 64, right: 64 },
    },
    portrait: {
      key: "portrait",
      label: "4:5 · Portrait",
      width: 1080,
      height: 1350,
      safe: { top: 150, bottom: 230, left: 66, right: 100 },
    },
  };
  const SAFE = FORMATS.vertical.safe;

  // Styles visuels. Chaque style a une transition par défaut (surchargée par le réglage utilisateur).
  const TEMPLATES = {
    classic: { label: "Classique (carte centrée)", transition: "fade" },
    cinematic: { label: "Cinématique (plein écran)", transition: "parallax" },
    kinetic: { label: "Typographie cinétique", transition: "whip" },
    split: { label: "Mythe / Réalité", transition: "slide" },
    quote: { label: "Citation / verset", transition: "fade" },
    editorial: { label: "Éditorial papier", transition: "mask" },
    list: { label: "Liste 1·2·3", transition: "whip" },
    reveal: { label: "Quiz / révélation", transition: "zoom" },
  };

  Object.assign(TEMPLATES, {
    typo: { label: "Typographie sur la voix", transition: "fade" },
    verse: { label: "Verset surligné", transition: "fade" },
    timer: { label: "Quiz avec minuteur", transition: "fade" },
    countdown: { label: "Compte à rebours Top N", transition: "fade" },
    flip: { label: "Carte Mythe / Réalité", transition: "fade" },
    chat: { label: "Messagerie", transition: "fade" },
    info: { label: "Infographie animée", transition: "fade" },
    hand: { label: "Écriture progressive", transition: "fade" },
  });

  const TRANSITIONS = {
    auto: "Auto (selon le style)",
    fade: "Fondu",
    slide: "Glissement",
    whip: "Zoom brusque (whip)",
    parallax: "Parallaxe",
    mask: "Révélation par masque",
    zoom: "Zoom",
  };

  const BG_MODES = {
    auto: "Auto (image si disponible, sinon dégradé animé)",
    gradient: "Dégradé animé",
    geometric: "Motif géométrique",
    solid: "Couleur unie",
  };

  const PACE_FACTORS = {
    fast: 0.82,
    standard: 1.0,
    calm: 1.25,
  };

  // Particules lumineuses déterministes pour éviter tout scintillement entre les images
  const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
    x: ((i * 197 + 53) % 1000) / 1000,
    y: ((i * 313 + 97) % 1000) / 1000,
    r: 3 + (i % 5) * 2.2,
    speed: 0.015 + (i % 4) * 0.008,
    phase: (i * 0.7) % (Math.PI * 2),
    alpha: 0.08 + (i % 4) * 0.04,
  }));

  function detectDir(text, fallback = "ltr") {
    for (const ch of String(text || "")) {
      if (RTL_CHAR.test(ch)) return "rtl";
      if (/\p{L}/u.test(ch)) return "ltr";
    }
    return fallback;
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutSine(x) {
    return -(Math.cos(Math.PI * clamp(x, 0, 1)) - 1) / 2;
  }

  function estimateSeconds(text, minSec = 3.6, maxSec = 11.5, pace = "standard") {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    const base = clamp(words * 0.36 + 2.1, minSec, maxSec);
    return Math.round(base * (PACE_FACTORS[pace] || 1) * 10) / 10;
  }

  function drawRoundedRect(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function drawEightPointStar(c, cx, cy, rOuter, rInner, color, alpha, rotation = 0) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rotation);
    c.strokeStyle = color;
    c.globalAlpha = alpha;
    c.lineWidth = 2.4;
    c.beginPath();
    const spikes = 8;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const angle = (i * Math.PI) / spikes;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.closePath();
    c.stroke();
    c.restore();
  }

  function wrapLines(c, text, maxWidth) {
    if (!text) return [];
    const paragraphs = String(text).split("\n");
    const lines = [];
    paragraphs.forEach((para) => {
      const trimmed = para
        .trim()
        .replace(/«\s+/g, "«\u00A0")
        .replace(/\s+([»!?:;])/g, "\u00A0$1");
      if (!trimmed) {
        lines.push("");
        return;
      }
      const words = trimmed.split(/ +/);
      let line = "";
      words.forEach((word) => {
        if (c.measureText(word).width > maxWidth) {
          if (line) {
            lines.push(line);
            line = "";
          }
          let chunk = "";
          for (const ch of word) {
            const testChunk = chunk + ch;
            if (c.measureText(testChunk).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk = testChunk;
            }
          }
          line = chunk;
          return;
        }
        const test = line ? `${line} ${word}` : word;
        if (c.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      });
      if (line) lines.push(line);
    });
    return lines;
  }

  // Construit une ambiance visuelle non figurative adaptée au sujet pour les IA vidéo/image
  function buildVisualMoodPrompt(kit) {
    const label = String((kit && kit.label) || "").toLowerCase();
    if (/pri|salat|prayer|dua|invocation/.test(label)) {
      return "Vertical 9:16 serene golden dawn sunlight streaming through geometric stone mosque arches, gentle floating dust motes, calm peaceful atmosphere, slow cinematic camera glide, no people, no text";
    }
    if (/ramadan|jeûne|fasting|lune/.test(label)) {
      return "Vertical 9:16 warm glowing brass Moroccan lantern under a deep starry twilight sky, soft bokeh lights, serene peaceful mood, slow camera motion, no people, no text";
    }
    if (/paix|miséricorde|mercy|peace|coeur|heart/.test(label)) {
      return "Vertical 9:16 tranquil olive grove bathed in warm golden sunset light, gentle breeze through leaves, peaceful nature cinematography, slow motion, no people, no text";
    }
    if (/science|savoir|raison|coran|quran|book/.test(label)) {
      return "Vertical 9:16 warm sunlight illuminating intricate Islamic geometric marble courtyard and calm reflecting pool, gentle water ripples, serene aesthetic, no people, no text";
    }
    return "Vertical 9:16 serene warm golden hour light over tranquil courtyard arches and soft sky clouds, subtle glowing particles, calm contemplative mood, slow cinematic movement, no people, no text";
  }

  // Version courte (7–15 s) : accroche + plan clé + chute, sans dépasser ~15 s estimées.
  function pickShortScenes(list) {
    if (!Array.isArray(list) || list.length <= 2) return list;
    const first = list[0];
    const last = list[list.length - 1];
    const middle =
      list.find((s) => s.kind === "verse") ||
      list.find((s, i) => i > 0 && i < list.length - 1 && s.kind === "reality") ||
      null;
    const three = [first, middle, last].filter(Boolean);
    const estimate = three.reduce((a, s) => a + (Number(s.duration) || 4), 0);
    const result = middle && estimate <= 15.5 ? three : [first, last];
    return result.filter((s, i, arr) => s && arr.indexOf(s) === i);
  }

  /**
   * Transforme un kit généré (ou un script) en scènes chronométrées pour un Reel 9:16.
   * opts.short = true : ne garde que l'accroche, un plan clé et la chute.
   */
  function buildScenes(kit, opts = {}) {
    const pace = opts.pace || "standard";
    const short = Boolean(opts.short);
    const ui = opts.ui || {};
    const scLabels = ui.script || {
      hook: "Accroche",
      myth: "Ce qu'on entend souvent",
      reality: "En réalité",
      verse: "Le verset",
      open: "Ouverture",
    };

    if (kit && Array.isArray(kit.scriptScenes) && kit.scriptScenes.length) {
      const mapped = kit.scriptScenes.map((s, idx) => ({
        id: s.id || `scene-${idx + 1}`,
        kind: s.kind || "reality",
        badge: s.badge || "",
        title: s.title || "",
        body: s.body || "",
        arabic: s.arabic || "",
        source: s.source || "",
        spoken: s.spoken || [s.title, s.body].filter(Boolean).join(". "),
        duration: estimateSeconds(s.spoken || `${s.title} ${s.body}`, short ? 2.8 : s.minSec || 3.8, short ? 5.4 : s.maxSec || 11.5, pace),
        aiPrompt: s.aiPrompt || buildVisualMoodPrompt(kit),
      }));
      return short ? pickShortScenes(mapped) : mapped;
    }

    // Repli générique à partir de kit.script.text ou slides
    const rawText = (kit && kit.script && kit.script.text) || "";
    const parts = rawText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length) {
      const mapped = parts.map((p, idx) => {
        const cleaned = p.replace(/^\d+\.\s*/, "");
        const colonIdx = cleaned.indexOf(":");
        const head = colonIdx > 0 && colonIdx < 48 ? cleaned.slice(0, colonIdx).replace(/\([^)]*\)/g, "").trim() : scLabels.reality;
        const body = colonIdx > 0 && colonIdx < 48 ? cleaned.slice(colonIdx + 1).trim() : cleaned;
        return {
          id: `scene-${idx + 1}`,
          kind: idx === 0 ? "hook" : idx === parts.length - 1 ? "closing" : "reality",
          badge: head.toUpperCase(),
          title: idx === 0 ? body : "",
          body: idx === 0 ? "" : body,
          arabic: "",
          source: "",
          spoken: body,
          duration: estimateSeconds(body, short ? 2.8 : 3.8, short ? 5.4 : 10.5, pace),
          aiPrompt: buildVisualMoodPrompt(kit),
        };
      });
      return short ? pickShortScenes(mapped) : mapped;
    }

    return [
      {
        id: "scene-1",
        kind: "hook",
        badge: scLabels.hook || "REEL",
        title: (kit && kit.label) || "Découvrir l'Islam",
        body: "",
        arabic: "",
        source: "",
        spoken: (kit && kit.label) || "Découvrir l'Islam",
        duration: 4.5,
        aiPrompt: buildVisualMoodPrompt(kit),
      },
    ];
  }

  /**
   * Calcule la chronologie cumulative des scènes.
   */
  function computeTimeline(scenes) {
    let cursor = 0;
    const entries = scenes.map((sc) => {
      const dur = Math.max(2.6, Number(sc.duration) || 4.5);
      const start = cursor;
      const end = cursor + dur;
      cursor = end;
      return { ...sc, start, end, duration: dur };
    });
    return { scenes: entries, totalDuration: cursor };
  }

  function formatSrtTime(sec) {
    const msTotal = Math.max(0, Math.round(sec * 1000));
    const ms = msTotal % 1000;
    const sTotal = Math.floor(msTotal / 1000);
    const s = sTotal % 60;
    const mTotal = Math.floor(sTotal / 60);
    const m = mTotal % 60;
    const h = Math.floor(mTotal / 60);
    const pad = (n, len = 2) => String(n).padStart(len, "0");
    return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
  }

  function buildSrt(timeline) {
    return timeline.scenes
      .map((sc, i) => {
        const text = String(sc.spoken || sc.title || sc.body || "").trim();
        return `${i + 1}\n${formatSrtTime(sc.start)} --> ${formatSrtTime(sc.end)}\n${text}\n`;
      })
      .join("\n");
  }

  function buildExternalAiPrompts(kit, timeline, formatKey) {
    const fmt = resolveFormat(formatKey);
    const mood = buildVisualMoodPrompt(kit);
    const lines = [
      `=== PROMPTS VIDÉO IA (INSTAGRAM) ===`,
      `Sujet : ${(kit && kit.label) || "Reel"}`,
      `Format : ${fmt.label} (${fmt.width}×${fmt.height}) · Durée totale ≈ ${Math.round(timeline.totalDuration)} s`,
      `Style visuel recommandé (respectueux, sans représentation figurative) :`,
      mood,
      ``,
      `--- DÉCOUPAGE SCÈNE PAR SCÈNE ---`,
    ];
    timeline.scenes.forEach((sc, i) => {
      const t0 = `${sc.start.toFixed(1)}s`;
      const t1 = `${sc.end.toFixed(1)}s`;
      lines.push(`\n[Scène ${i + 1} · ${t0}–${t1}] ${sc.badge || sc.kind}`);
      lines.push(`Voix / Sous-titre : ${sc.spoken}`);
      if (sc.arabic) lines.push(`Texte arabe à afficher : ${sc.arabic}`);
      if (sc.source) lines.push(`Source à afficher : ${sc.source}`);
      lines.push(`Prompt plan vidéo IA : ${sc.aiPrompt || mood}`);
    });
    return lines.join("\n");
  }

  // ==================== RENDU D'UNE IMAGE 9:16 À L'INSTANT T ====================
  function drawBackgroundMediaCover(ctx, media, W, H, zoom = 1.0, panX = 0, panY = 0) {
    const mw = media.videoWidth || media.naturalWidth || media.width;
    const mh = media.videoHeight || media.naturalHeight || media.height;
    if (!mw || !mh) return false;
    const scale = Math.max(W / mw, H / mh) * zoom;
    const dw = mw * scale;
    const dh = mh * scale;
    const dx = (W - dw) / 2 + (panX * (dw - W)) / 2;
    const dy = (H - dh) / 2 + (panY * (dh - H)) / 2;
    ctx.drawImage(media, dx, dy, dw, dh);
    return true;
  }

  function resolveFormat(key) {
    return FORMATS[key] || FORMATS.vertical;
  }

  function easeOutQuad(x) {
    const t = clamp(x, 0, 1);
    return 1 - (1 - t) * (1 - t);
  }

  function setFont(ctx, weight, size, family) {
    ctx.font = `${weight} ${Math.max(8, Math.round(size))}px ${family}`;
  }

  function detectAlign(dir, align) {
    if (align === "center") return "center";
    return dir === "rtl" ? "right" : "left";
  }

  function drawTextLine(ctx, text, x, y, font, color, align, dir, alpha = 1) {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.globalAlpha *= alpha;
    ctx.direction = dir;
    ctx.textAlign = align;
    ctx.textBaseline = "top";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  /**
   * Ajuste un texte à une largeur et un nombre de lignes maximum.
   * Retourne { size, lines, lh } : la police est laissée réglée sur ctx.font.
   */
  function fitText(ctx, text, maxWidth, maxLines, startSize, minSize, weight, family, lineRatio = 1.35) {
    let size = Math.max(8, Math.round(startSize));
    const min = Math.max(8, Math.round(minSize));
    let lines = wrapLines(ctx, text, maxWidth);
    while ((lines.length > maxLines || lines.length * size * lineRatio > maxWidth * 1.9) && size > min) {
      size -= 2;
      setFont(ctx, weight, size, family);
      lines = wrapLines(ctx, text, maxWidth);
    }
    setFont(ctx, weight, size, family);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      const last = lines[lines.length - 1];
      lines[lines.length - 1] = `${last.replace(/\s+$/, "")}…`;
    }
    return { size, lines, lh: size * lineRatio };
  }

  // ==================== FONDS (image, dégradé animé, motif, couleur unie) ====================
  function drawParticles(ctx, W, H, t, theme, alphaFactor = 1) {
    PARTICLES.forEach((p) => {
      const py = ((p.y - t * p.speed) % 1 + 1) % 1;
      const px = p.x + Math.sin(t * 0.7 + p.phase) * 0.015;
      ctx.save();
      ctx.globalAlpha = p.alpha * alphaFactor * (0.65 + 0.35 * Math.sin(t * 1.4 + p.phase));
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(px * W, py * H, p.r * (H / 1920), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawAnimatedGradient(ctx, W, H, t, theme) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const blobs = [
      {
        x: 0.5 + 0.24 * Math.sin(t * 0.16),
        y: 0.3 + 0.12 * Math.cos(t * 0.13),
        r: 0.72,
        color: theme.accent,
        alpha: 0.16,
      },
      {
        x: 0.5 + 0.3 * Math.cos(t * 0.1 + 1.4),
        y: 0.72 + 0.1 * Math.sin(t * 0.17 + 0.6),
        r: 0.62,
        color: theme.border,
        alpha: 0.12,
      },
    ];
    blobs.forEach((b) => {
      const r = Math.max(W, H) * b.r;
      const g = ctx.createRadialGradient(W * b.x, H * b.y, 10, W * b.x, H * b.y, r);
      g.addColorStop(0, b.color);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.globalAlpha = b.alpha * (0.75 + 0.25 * Math.sin(t * 0.35 + b.x));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    });
    drawParticles(ctx, W, H, t, theme, 0.8);
  }

  function drawGeometricBackground(ctx, W, H, t, theme) {
    drawAnimatedGradient(ctx, W, H, t, theme);
    ctx.save();
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.08;
    ctx.lineWidth = 1.4;
    const step = Math.round(Math.min(W, H) / 8);
    for (let x = step; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();

    drawEightPointStar(ctx, W * 0.82, H * 0.18, H * 0.13, H * 0.075, theme.border, 0.18, t * 0.05);
    drawEightPointStar(ctx, W * 0.14, H * 0.8, H * 0.15, H * 0.086, theme.accent, 0.12, -t * 0.04);
    drawEightPointStar(ctx, W * 0.5, H * 0.5, H * 0.34, H * 0.2, theme.border, 0.05, t * 0.015);
  }

  function drawImageScrim(ctx, W, H, theme, strength = 0.62) {
    ctx.save();
    ctx.fillStyle = theme.bgBottom;
    ctx.globalAlpha = strength * 0.58;
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, H * 0.28, 0, H);
    g.addColorStop(0, "rgba(0, 0, 0, 0)");
    g.addColorStop(1, theme.bgBottom);
    ctx.globalAlpha = Math.min(0.96, strength + 0.18);
    ctx.fillStyle = g;
    ctx.fillRect(0, H * 0.28, W, H * 0.72);
    ctx.restore();
  }

  function drawBackground(ctx, W, H, t, opts, theme) {
    const mode = BG_MODES[opts.bgMode] ? opts.bgMode : "auto";
    if (mode === "auto" && window.ReelFormats?.background(ctx, W, H, t, opts)) return;
    const frames = opts.bgFrames;
    const hasImage = Boolean(frames && frames.length && !opts.bgTainted);

    if (mode === "auto" && hasImage) {
      try {
        // Zoom et panoramique continus (aucun saut au changement de segment).
        const zoom = 1.06 + 0.045 * (0.5 + 0.5 * Math.sin(t * 0.16));
        const panX = Math.sin(t * 0.07) * 0.55;
        const panY = Math.cos(t * 0.055) * 0.4;
        drawBackgroundMediaCover(ctx, frames[0], W, H, zoom, panX, panY);
        drawImageScrim(ctx, W, H, theme, 0.6);
      } catch {
        drawAnimatedGradient(ctx, W, H, t, theme);
      }
      return;
    }

    if (mode === "solid") {
      ctx.fillStyle = theme.bgTop;
      ctx.fillRect(0, 0, W, H);
      const g = ctx.createRadialGradient(W * 0.5, H * 0.4, 20, W * 0.5, H * 0.4, Math.max(W, H) * 0.8);
      g.addColorStop(0, theme.accent);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.globalAlpha = 0.07;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
      return;
    }

    if (mode === "geometric") {
      drawGeometricBackground(ctx, W, H, t, theme);
      return;
    }

    drawAnimatedGradient(ctx, W, H, t, theme);
  }

  // ==================== CHROME COMMUN (progression, pied, sous-titres, zones sûres) ====================
  function drawProgressBar(ctx, W, safe, timeline, sceneIdx, localT, dur, theme, fs) {
    const barY = Math.max(28, safe.top - 92 * fs);
    const barLeft = safe.left;
    const barRight = W - safe.left;
    const gap = 10 * fs;
    const segCount = timeline.scenes.length;
    const segW = (barRight - barLeft - gap * (segCount - 1)) / segCount;
    for (let i = 0; i < segCount; i++) {
      const sx = barLeft + i * (segW + gap);
      ctx.save();
      ctx.fillStyle = theme.title;
      ctx.globalAlpha = 0.22;
      drawRoundedRect(ctx, sx, barY, segW, 7 * fs, 3.5 * fs);
      ctx.fill();
      let fillRatio = 0;
      if (i < sceneIdx) fillRatio = 1;
      else if (i === sceneIdx) fillRatio = clamp(localT / dur, 0, 1);
      if (fillRatio > 0) {
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = theme.accent;
        drawRoundedRect(ctx, sx, barY, Math.max(7 * fs, segW * fillRatio), 7 * fs, 3.5 * fs);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawFooter(ctx, W, H, safe, theme, handle, logoImage, fs) {
    const footerY = H - safe.bottom - 26 * fs;
    if (logoImage && logoImage.complete && logoImage.naturalWidth) {
      const lhgt = 54 * fs;
      const lw = lhgt * (logoImage.naturalWidth / logoImage.naturalHeight);
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(logoImage, safe.left, footerY - lhgt / 2, lw, lhgt);
      ctx.restore();
    }
    ctx.save();
    ctx.font = `600 ${Math.round(28 * fs)}px ${LATIN_FONT}`;
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";
    ctx.fillText(handle, safe.left + (W - safe.left - safe.right) / 2, footerY);
    ctx.restore();
  }

  function drawSubtitleBand(ctx, W, H, safe, sc, fallbackDir, uiFont, contentWidth, centerX, fs) {
    const subText = String(sc.spoken || sc.title || sc.body || "")
      .replace(/\s+/g, " ")
      .trim();
    if (!subText) return;
    ctx.save();
    ctx.font = `600 ${Math.round(34 * fs)}px ${uiFont}`;
    const subLines = wrapLines(ctx, subText, contentWidth - 80 * fs).slice(0, 3);
    const lineH = 44 * fs;
    const padX = 26 * fs;
    const padY = 16 * fs;
    let maxW = 0;
    subLines.forEach((line) => {
      maxW = Math.max(maxW, ctx.measureText(line).width);
    });
    const bw = Math.min(contentWidth, maxW + padX * 2);
    const bh = subLines.length * lineH + padY * 2;
    const bx = centerX - bw / 2;
    const by = Math.max(safe.top, H - safe.bottom - (118 * fs) - bh);
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    drawRoundedRect(ctx, bx, by, bw, bh, 18 * fs);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = detectDir(subText, fallbackDir);
    subLines.forEach((line, i) => {
      ctx.fillText(line, centerX, by + padY + lineH * i + lineH / 2);
    });
    ctx.restore();
  }

  function drawSafeZones(ctx, W, H, safe) {
    ctx.save();
    ctx.fillStyle = "rgba(220, 38, 38, 0.16)";
    ctx.fillRect(0, 0, W, safe.top);
    ctx.fillRect(0, H - safe.bottom, W, safe.bottom);
    ctx.fillRect(W - safe.right, safe.top, safe.right, H - safe.top - safe.bottom);
    ctx.strokeStyle = "rgba(248, 113, 113, 0.85)";
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 10]);
    ctx.strokeRect(safe.left, safe.top, W - safe.left - safe.right, H - safe.top - safe.bottom);
    ctx.font = `700 24px ${LATIN_FONT}`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("UI Instagram (haut)", W / 2, 76);
    ctx.fillText("Légende & Audio Instagram (bas)", W / 2, H - 170);
    ctx.restore();
  }

  // ==================== TRANSITIONS DE SCÈNE ====================
  function applySceneTransition(ctx, W, H, kind, enterP, exitP, sceneIdx) {
    const enter = easeOutCubic(enterP);
    const exit = easeOutCubic(exitP);
    const outP = 1 - exit;
    let dx = 0;
    let dy = 0;
    let scale = 1;
    let alpha = clamp(enter * exit, 0, 1);
    let clipH = null;

    switch (kind) {
      case "slide":
        dx = (1 - enter) * W * 0.42 - outP * W * 0.22;
        alpha = clamp(Math.min(enter, exit), 0, 1);
        break;
      case "whip": {
        const dir = sceneIdx % 2 === 0 ? 1 : -1;
        dx = ((1 - enter) * W * 0.9 - outP * W * 0.18) * dir;
        scale = 0.965 + 0.035 * enter;
        alpha = clamp(Math.min(enter * 1.15, exit), 0, 1);
        break;
      }
      case "zoom":
        scale = 0.9 + 0.1 * enter + 0.035 * outP;
        break;
      case "parallax":
        dy = (1 - enter) * 70 - outP * 18;
        break;
      case "mask":
        clipH = H * easeOutQuad(enter) * easeOutQuad(exit);
        alpha = 1;
        break;
      case "fade":
      default:
        dy = (1 - enter) * 42 - outP * 10;
        break;
    }

    ctx.save();
    if (clipH !== null) {
      ctx.beginPath();
      ctx.rect(0, 0, W, Math.max(0, clipH));
      ctx.clip();
    }
    ctx.globalAlpha = alpha;
    if (dx || dy || scale !== 1) {
      ctx.translate(W / 2 + dx, H / 2 + dy);
      ctx.scale(scale, scale);
      ctx.translate(-W / 2, -H / 2);
    }
  }

  // ==================== RENDU D'UNE IMAGE ====================
  function buildSceneContext(ctx, timeline, timeSec, opts, fmt, template) {
    const W = fmt.width;
    const H = fmt.height;
    const safe = fmt.safe;
    const fs = H / 1920;
    const theme = opts.theme;
    const langMeta = opts.langMeta || { code: "fr", dir: "ltr", fontFamily: LATIN_FONT };
    const fallbackDir = opts.contentDir || langMeta.dir || "ltr";
    const isLatinLang = langMeta.fontFamily === LATIN_FONT;
    const uiFont = isLatinLang ? LATIN_FONT : `"Plus Jakarta Sans", ${langMeta.fontFamily}`;
    const titleFont = isLatinLang ? PLAYFAIR : uiFont;
    const handle = opts.handle || "@decouvrir.lislam";

    const total = Math.max(1, timeline.totalDuration);
    const tClamped = clamp(timeSec, 0, total - 0.001);
    let sceneIdx = timeline.scenes.findIndex((s) => tClamped >= s.start && tClamped < s.end);
    if (sceneIdx < 0) sceneIdx = timeline.scenes.length - 1;
    const sc = timeline.scenes[sceneIdx];
    const localT = tClamped - sc.start;
    const dur = sc.duration;

    const contentLeft = safe.left;
    const contentRight = W - safe.right;
    const contentWidth = contentRight - contentLeft;
    const centerX = contentLeft + contentWidth / 2;
    const safeTop = safe.top + 18 * fs;
    const safeBottom = H - safe.bottom - 76 * fs;

    const bodyLineRatio =
      langMeta.code === "ur" || langMeta.code === "brh" ? 1.85 : TALL_SCRIPT_LANGS.has(langMeta.code) ? 1.68 : 1.48;

    return {
      ctx,
      timeline,
      timeSec,
      tClamped,
      W,
      H,
      safe,
      fs,
      theme,
      langMeta,
      fallbackDir,
      uiFont,
      titleFont,
      handle,
      template,
      opts,
      sc,
      sceneIdx,
      localT,
      dur,
      total,
      contentLeft,
      contentRight,
      contentWidth,
      centerX,
      safeTop,
      safeBottom,
      availableH: safeBottom - safeTop,
      bodyLineRatio,
      badgeText: String(sc.badge || "").trim(),
      arabicText: String(sc.arabic || "").trim(),
      titleText: String(sc.title || "").trim(),
      bodyText: String(sc.body || "").trim(),
      sourceText: String(sc.source || "").trim(),
    };
  }

  // ==================== STYLE 1 : CLASSIQUE (carte centrée) ====================
  function drawClassic(C) {
    const { ctx, theme, uiFont, titleFont, fs, fallbackDir, sc, contentLeft, contentWidth, centerX, safeTop, safeBottom, availableH, badgeText, arabicText, titleText, bodyText, sourceText, localT, bodyLineRatio } = C;

    const measure = (scale) => {
      const sz = {
        badge: Math.max(18, Math.round(25 * fs * scale)),
        arabic: Math.round(54 * fs * scale),
        title: Math.round((sc.kind === "hook" || sc.kind === "myth" ? 58 : 48) * fs * scale),
        body: Math.round(40 * fs * scale),
        source: Math.max(18, Math.round(27 * fs * scale)),
      };
      const lh = {
        arabic: sz.arabic * 1.66,
        title: sz.title * 1.32,
        body: sz.body * bodyLineRatio,
        source: sz.source * 1.4,
      };
      ctx.font = `700 ${sz.arabic}px ${ARABIC_FONT}`;
      const arabicLines = arabicText ? wrapLines(ctx, arabicText, contentWidth - 40 * fs) : [];
      ctx.font = `700 ${sz.title}px ${titleFont}`;
      const titleLines = titleText ? wrapLines(ctx, titleText, contentWidth - 40 * fs) : [];
      ctx.font = `400 ${sz.body}px ${uiFont}`;
      const bodyLines = bodyText ? wrapLines(ctx, bodyText, contentWidth - 40 * fs) : [];
      ctx.font = `600 ${sz.source}px ${uiFont}`;
      const sourceLines = sourceText ? wrapLines(ctx, sourceText, contentWidth - 40 * fs) : [];

      let h = 0;
      if (badgeText) h += 58 * fs + 38 * fs;
      if (arabicLines.length) h += arabicLines.length * lh.arabic + 30 * fs;
      if (titleLines.length) h += titleLines.length * lh.title + 26 * fs;
      if (titleLines.length && bodyLines.length) h += 20 * fs;
      if (bodyLines.length) h += bodyLines.reduce((a, l) => a + (l === "" ? lh.body * 0.5 : lh.body), 0) + 26 * fs;
      if (sourceLines.length) h += sourceLines.length * lh.source;
      return { sz, lh, arabicLines, titleLines, bodyLines, sourceLines, h };
    };

    let fitScale = 1;
    let layout = measure(fitScale);
    const maxH = availableH - 80 * fs;
    while (layout.h > maxH && fitScale > 0.55) {
      fitScale = Math.round((fitScale - 0.05) * 100) / 100;
      layout = measure(fitScale);
    }

    const { sz, lh, arabicLines, titleLines, bodyLines, sourceLines } = layout;
    let y = safeTop + Math.max(0, (availableH - layout.h) / 2);

    // Carte translucide derrière le texte
    const cardPad = 38 * fs;
    const cardTop = Math.max(safeTop - 20 * fs, y - cardPad);
    const cardBottom = Math.min(safeBottom + 16 * fs, y + layout.h + cardPad);
    ctx.save();
    ctx.fillStyle = theme.cardBg;
    drawRoundedRect(ctx, contentLeft - 12 * fs, cardTop, contentWidth + 24 * fs, Math.max(120 * fs, cardBottom - cardTop), 32 * fs);
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    const drawCenteredLine = (text, yy, font, color, dir) => {
      drawTextLine(ctx, text, centerX, yy, font, color, "center", dir);
    };

    // Badge de scène
    if (badgeText) {
      let bSize = sz.badge;
      ctx.font = `700 ${bSize}px ${uiFont}`;
      while (bSize > 16 && ctx.measureText(badgeText).width > contentWidth - 80 * fs) {
        bSize -= 1;
        ctx.font = `700 ${bSize}px ${uiFont}`;
      }
      const bw = Math.min(contentWidth - 20 * fs, ctx.measureText(badgeText).width + 64 * fs);
      const bh = 58 * fs;
      ctx.save();
      ctx.fillStyle = sc.kind === "myth" ? "rgba(217, 119, 6, 0.24)" : theme.badgeBg;
      drawRoundedRect(ctx, centerX - bw / 2, y, bw, bh, 29 * fs);
      ctx.fill();
      ctx.font = `700 ${bSize}px ${uiFont}`;
      ctx.fillStyle = theme.badgeText;
      ctx.direction = detectDir(badgeText, fallbackDir);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeText, centerX, y + bh / 2 + 1);
      ctx.restore();
      y += bh + 38 * fs;
    }

    // Verset arabe
    if (arabicLines.length) {
      const aDir = detectDir(arabicText, "rtl");
      arabicLines.forEach((line) => {
        drawCenteredLine(line, y, `700 ${sz.arabic}px ${ARABIC_FONT}`, theme.arabic, aDir);
        y += lh.arabic;
      });
      y += 30 * fs;
    }

    // Titre / Accroche
    if (titleLines.length) {
      const tDir = detectDir(titleText, fallbackDir);
      titleLines.forEach((line) => {
        drawCenteredLine(line, y, `700 ${sz.title}px ${titleFont}`, theme.title, tDir);
        y += lh.title;
      });
      y += 26 * fs;
    }

    // Séparateur subtil si titre + corps
    if (titleLines.length && bodyLines.length) {
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(centerX - 64 * fs, y - 6 * fs);
      ctx.lineTo(centerX + 64 * fs, y - 6 * fs);
      ctx.stroke();
      ctx.restore();
      y += 20 * fs;
    }

    // Corps explicatif
    if (bodyLines.length) {
      const bDir = detectDir(bodyText, fallbackDir);
      bodyLines.forEach((line, li) => {
        if (line === "") {
          y += lh.body * 0.5;
          return;
        }
        const lineDelay = li * 0.12;
        const lineAlpha = easeOutCubic((localT - lineDelay) / 0.35);
        ctx.save();
        ctx.globalAlpha = lineAlpha;
        drawCenteredLine(line, y, `400 ${sz.body}px ${uiFont}`, theme.body, bDir);
        ctx.restore();
        y += lh.body;
      });
      y += 26 * fs;
    }

    // Source vérifiée
    if (sourceLines.length) {
      const sDir = detectDir(sourceText, fallbackDir);
      sourceLines.forEach((line) => {
        drawCenteredLine(line, y, `600 ${sz.source}px ${uiFont}`, theme.accent, sDir);
        y += lh.source;
      });
    }
  }

  // ==================== STYLE 2 : CINÉMATIQUE (plein écran, texte bas) ====================
  function drawCinematic(C) {
    const { ctx, W, H, theme, uiFont, titleFont, fs, fallbackDir, badgeText, arabicText, titleText, bodyText, sourceText, contentLeft, contentRight, contentWidth, safeTop, safeBottom, localT } = C;

    const dir = detectDir(titleText || bodyText || arabicText, fallbackDir);
    const isRtl = dir === "rtl";
    const x = isRtl ? contentRight : contentLeft;
    const align = isRtl ? "right" : "left";
    const maxW = contentWidth;

    const titleFit = titleText ? fitText(ctx, titleText, maxW, 5, 82 * fs, 38 * fs, "700", titleFont, 1.14) : null;
    const bodyFit = bodyText ? fitText(ctx, bodyText, maxW, 6, 37 * fs, 24 * fs, "400", uiFont, C.bodyLineRatio) : null;
    const arabicFit = arabicText ? fitText(ctx, arabicText, maxW, 2, 58 * fs, 34 * fs, "700", ARABIC_FONT, 1.5) : null;
    const sourceFit = sourceText ? fitText(ctx, sourceText, maxW, 2, 25 * fs, 16 * fs, "600", uiFont, 1.4) : null;

    const gap = 16 * fs;
    const badgeH = badgeText ? 30 * fs + 20 * fs : 0;
    const arabicH = arabicFit ? arabicFit.lines.length * arabicFit.lh + gap : 0;
    const titleH = titleFit ? titleFit.lines.length * titleFit.lh + (bodyFit || sourceFit ? gap : 0) : 0;
    const bodyH = bodyFit ? bodyFit.lines.reduce((a, l) => a + (l === "" ? bodyFit.lh * 0.5 : bodyFit.lh), 0) + (sourceFit ? gap : 0) : 0;
    const sourceH = sourceFit ? sourceFit.lines.length * sourceFit.lh : 0;
    const blockH = badgeH + arabicH + titleH + bodyH + sourceH;

    let y = Math.max(safeTop + 10 * fs, safeBottom - blockH);
    const enterDrift = (1 - easeOutCubic(C.localT / 0.5)) * 26 * fs;
    y += enterDrift;

    ctx.save();
    ctx.globalAlpha = 0.95;

    if (badgeText) {
      const barX = isRtl ? x - 40 * fs : x;
      ctx.save();
      ctx.fillStyle = theme.accent;
      drawRoundedRect(ctx, barX, y + 8 * fs, 34 * fs, 5 * fs, 2.5 * fs);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.font = `700 ${Math.round(22 * fs)}px ${uiFont}`;
      ctx.fillStyle = theme.badgeText;
      ctx.direction = dir;
      ctx.textAlign = align;
      ctx.textBaseline = "top";
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${Math.round(3 * fs)}px`;
      ctx.fillText(badgeText.toUpperCase(), isRtl ? x - 48 * fs : x + 48 * fs, y);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      ctx.restore();
      y += badgeH;
    }

    const lineAlpha = easeOutCubic((localT - 0.08) / 0.45);

    if (arabicFit) {
      const aDir = detectDir(arabicText, "rtl");
      arabicFit.lines.forEach((line) => {
        drawTextLine(ctx, line, x, y, `700 ${arabicFit.size}px ${ARABIC_FONT}`, theme.arabic, align, aDir, lineAlpha);
        y += arabicFit.lh;
      });
      y += gap;
    }

    if (titleFit) {
      titleFit.lines.forEach((line, i) => {
        drawTextLine(ctx, line, x, y, `700 ${titleFit.size}px ${titleFont}`, theme.title, align, dir, easeOutCubic((localT - 0.1 - i * 0.06) / 0.42));
        y += titleFit.lh;
      });
      y += gap;
    }

    if (bodyFit) {
      bodyFit.lines.forEach((line, i) => {
        if (line === "") {
          y += bodyFit.lh * 0.5;
          return;
        }
        drawTextLine(ctx, line, x, y, `400 ${bodyFit.size}px ${uiFont}`, theme.body, align, dir, easeOutCubic((localT - 0.2 - i * 0.05) / 0.42));
        y += bodyFit.lh;
      });
      y += gap;
    }

    if (sourceFit) {
      sourceFit.lines.forEach((line) => {
        drawTextLine(ctx, line, x, y, `600 ${sourceFit.size}px ${uiFont}`, theme.accent, align, dir, 0.95);
        y += sourceFit.lh;
      });
    }

    ctx.restore();
  }

  // ==================== STYLE 3 : TYPOGRAPHIE CINÉTIQUE ====================
  function drawKinetic(C) {
    const { ctx, W, H, theme, uiFont, titleFont, fs, fallbackDir, badgeText, titleText, bodyText, sourceText, contentWidth, centerX, safeTop, safeBottom, localT, dur, sc } = C;
    const source = (titleText || bodyText || sc.spoken || "").trim();
    if (!source) return;
    const dir = detectDir(source, fallbackDir);
    const words = source.split(/\s+/).filter(Boolean);
    const targetChunks = clamp(Math.round(dur / 1.5), 2, 6);
    const per = Math.max(1, Math.ceil(words.length / targetChunks));
    const chunks = [];
    for (let i = 0; i < words.length; i += per) chunks.push(words.slice(i, i + per).join(" "));
    const progress = clamp(localT / Math.max(0.1, dur), 0, 1);
    const idx = Math.min(chunks.length - 1, Math.floor(progress * chunks.length));
    const local = clamp(progress * chunks.length - idx, 0, 1);
    const chunk = chunks[idx];
    const fit = fitText(ctx, chunk, contentWidth - 40 * fs, 4, 120 * fs, 48 * fs, "800", titleFont, 1.12);

    // Fond assombri pour la lisibilité
    ctx.save();
    ctx.fillStyle = theme.bgBottom;
    ctx.globalAlpha = 0.34;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    if (badgeText) {
      ctx.save();
      ctx.font = `700 ${Math.round(24 * fs)}px ${uiFont}`;
      ctx.fillStyle = theme.badgeText;
      ctx.direction = dir;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${Math.round(4 * fs)}px`;
      ctx.fillText(badgeText.toUpperCase(), centerX, safeTop);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      ctx.restore();
    }

    const totalH = fit.lines.length * fit.lh;
    const barW = 96 * fs;
    const inA = easeOutCubic(local / 0.16);
    const outA = local > 0.86 ? clamp((1 - local) / 0.14, 0, 1) : 1;
    const scale = 1 + 0.055 * (1 - easeOutCubic(local / 0.22));

    ctx.save();
    ctx.globalAlpha = clamp(inA * outA, 0, 1);
    ctx.translate(centerX, safeTop + (safeBottom - safeTop) / 2);
    ctx.scale(scale, scale);
    ctx.translate(-centerX, -(safeTop + (safeBottom - safeTop) / 2));
    let y = safeTop + (safeBottom - safeTop - totalH) / 2 - 22 * fs;

    ctx.save();
    ctx.fillStyle = theme.accent;
    drawRoundedRect(ctx, centerX - barW / 2, y - 34 * fs, barW, 6 * fs, 3 * fs);
    ctx.fill();
    ctx.restore();

    fit.lines.forEach((line) => {
      drawTextLine(ctx, line, centerX, y, `800 ${fit.size}px ${titleFont}`, theme.title, "center", dir);
      y += fit.lh;
    });
    ctx.restore();

    if (sourceText) {
      drawTextLine(ctx, sourceText, centerX, safeBottom - 8 * fs, `600 ${Math.round(25 * fs)}px ${uiFont}`, theme.accent, "center", detectDir(sourceText, fallbackDir), 0.9);
    }
  }

  // ==================== STYLE 4 : MYTHE / RÉALITÉ ====================
  function splitPairFor(timeline, idx) {
    const scenes = timeline.scenes;
    const sc = scenes[idx];
    const mythIdx = (() => {
      if (sc.kind === "myth") return idx;
      for (let i = idx - 1; i >= Math.max(0, idx - 3); i--) if (scenes[i].kind === "myth") return i;
      return -1;
    })();
    const realityIdx = (() => {
      if (sc.kind === "reality") return idx;
      for (let i = idx + 1; i <= Math.min(scenes.length - 1, idx + 3); i++) if (scenes[i].kind === "reality") return i;
      return -1;
    })();
    if (mythIdx < 0 && realityIdx < 0) return null;
    return {
      myth: mythIdx >= 0 ? scenes[mythIdx] : null,
      reality: realityIdx >= 0 ? scenes[realityIdx] : null,
      active: sc.kind === "myth" ? "myth" : sc.kind === "reality" ? "reality" : null,
    };
  }

  function drawPanelText(C, box, part, options = {}) {
    const { ctx, theme, uiFont, titleFont, fs, fallbackDir } = C;
    const cell = part || C.sc;
    const badge = String(cell.badge || "").trim();
    const arabic = String(cell.arabic || "").trim();
    const title = String(cell.title || "").trim();
    const body = String(cell.body || "").trim();
    const source = String(cell.source || "").trim();
    const dir = detectDir(title || body || arabic, fallbackDir);
    const center = options.align !== "start";
    const align = center ? "center" : dir === "rtl" ? "right" : "left";
    const x = center ? box.x + box.w / 2 : dir === "rtl" ? box.x + box.w : box.x;
    const padX = options.padX != null ? options.padX : 26 * fs;
    const maxW = Math.max(120, box.w - padX * 2);

    const fitArabic = arabic ? fitText(ctx, arabic, maxW, 2, (options.arabicSize || 48) * fs, 28 * fs, "700", ARABIC_FONT, 1.5) : null;
    const fitTitle = title ? fitText(ctx, title, maxW, options.titleLines || 5, (options.titleSize || 46) * fs, 22 * fs, "700", titleFont, 1.2) : null;
    const fitBody = body ? fitText(ctx, body, maxW, options.bodyLines || 6, (options.bodySize || 29) * fs, 17 * fs, "400", uiFont, C.bodyLineRatio) : null;
    const fitSource = source ? fitText(ctx, source, maxW, 2, (options.sourceSize || 23) * fs, 15 * fs, "600", uiFont, 1.4) : null;
    const fitBadge = badge ? fitText(ctx, badge, maxW, 1, (options.badgeSize || 22) * fs, 13 * fs, "700", uiFont, 1.2) : null;

    const gap = 14 * fs;
    let h = 0;
    if (fitBadge) h += fitBadge.lh + 12 * fs;
    if (fitArabic) h += fitArabic.lines.length * fitArabic.lh + gap;
    if (fitTitle) h += fitTitle.lines.length * fitTitle.lh + (fitBody ? gap : 0);
    if (fitBody) h += fitBody.lines.reduce((a, l) => a + (l === "" ? fitBody.lh * 0.5 : fitBody.lh), 0);
    if (fitSource) h += fitSource.lines.length * fitSource.lh + gap;

    let y = box.y + Math.max(0, (box.h - h) / 2);

    if (fitBadge) {
      ctx.save();
      ctx.font = `700 ${fitBadge.size}px ${uiFont}`;
      const tw = ctx.measureText(badge).width;
      const bw = Math.min(maxW, tw + 34 * fs);
      const bx = center ? x - bw / 2 : dir === "rtl" ? x - bw : x;
      ctx.fillStyle = options.badgeFill || theme.badgeBg;
      drawRoundedRect(ctx, bx, y, bw, fitBadge.lh + 10 * fs, (fitBadge.lh + 10 * fs) / 2);
      ctx.fill();
      ctx.fillStyle = theme.badgeText;
      ctx.direction = dir;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(badge, bx + bw / 2, y + (fitBadge.lh + 10 * fs) / 2 + 1);
      ctx.restore();
      y += fitBadge.lh + 12 * fs;
    }

    if (fitArabic) {
      const aDir = detectDir(arabic, "rtl");
      fitArabic.lines.forEach((line) => {
        drawTextLine(ctx, line, x, y, `700 ${fitArabic.size}px ${ARABIC_FONT}`, theme.arabic, align, aDir);
        y += fitArabic.lh;
      });
      y += gap;
    }

    if (fitTitle) {
      fitTitle.lines.forEach((line) => {
        drawTextLine(ctx, line, x, y, `700 ${fitTitle.size}px ${titleFont}`, theme.title, align, dir);
        y += fitTitle.lh;
      });
      y += fitBody ? gap : 0;
    }

    if (fitBody) {
      fitBody.lines.forEach((line) => {
        if (line === "") {
          y += fitBody.lh * 0.5;
          return;
        }
        drawTextLine(ctx, line, x, y, `400 ${fitBody.size}px ${uiFont}`, theme.body, align, dir);
        y += fitBody.lh;
      });
    }

    if (fitSource) {
      y += gap;
      fitSource.lines.forEach((line) => {
        drawTextLine(ctx, line, x, y, `600 ${fitSource.size}px ${uiFont}`, theme.accent, align, dir, 0.95);
        y += fitSource.lh;
      });
    }
  }

  function fillOverlay(ctx, x, y, w, h, color, alpha) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawSplit(C) {
    const { ctx, W, H, theme, fs, timeline, sceneIdx, sc, contentLeft, contentWidth, safeTop, safeBottom, availableH } = C;
    const pair = splitPairFor(timeline, sceneIdx);
    const vertical = W <= H;

    if (!pair || (!pair.myth && !pair.reality)) {
      // Scène isolée : grande carte plein écran
      ctx.save();
      ctx.fillStyle = theme.cardBg;
      drawRoundedRect(ctx, contentLeft - 12 * fs, safeTop - 18 * fs, contentWidth + 24 * fs, availableH + 44 * fs, 32 * fs);
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      drawPanelText(C, { x: contentLeft, y: safeTop, w: contentWidth, h: availableH }, sc, { titleSize: 52, bodySize: 31, arabicSize: 52 });
      return;
    }

    const active = pair.active || (sc.kind === "reality" ? "reality" : sc.kind === "myth" ? "myth" : null);

    // Deux panneaux : mythe (ambre) / réalité (palette)
    if (vertical) {
      const mid = H * 0.5;
      ctx.fillStyle = "rgba(217, 119, 6, 0.22)";
      ctx.fillRect(0, 0, W, mid);
      ctx.fillStyle = theme.badgeBg;
      ctx.fillRect(0, mid, W, H - mid);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 5 * fs;
      ctx.beginPath();
      ctx.moveTo(0, mid);
      ctx.lineTo(W, mid);
      ctx.stroke();

      const topBox = { x: contentLeft, y: safeTop, w: contentWidth, h: Math.max(120, mid - safeTop - 26 * fs) };
      const botBox = { x: contentLeft, y: mid + 28 * fs, w: contentWidth, h: Math.max(120, safeBottom - mid - 28 * fs) };
      if (active === "reality") {
        fillOverlay(ctx, 0, 0, W, mid, theme.bgBottom, 0.56);
      } else if (active === "myth") {
        fillOverlay(ctx, 0, mid, W, H - mid, theme.bgBottom, 0.56);
      }
      if (pair.myth) drawPanelText(C, topBox, pair.myth, { titleSize: 44, bodySize: 27, align: "start", badgeFill: "rgba(217, 119, 6, 0.3)" });
      else drawUnknownHalf(ctx, W, mid, fs, theme, vertical);
      if (pair.reality) drawPanelText(C, botBox, pair.reality, { titleSize: 44, bodySize: 27, align: "start" });
      else drawUnknownHalf(ctx, W, H, fs, theme, vertical, mid);
    } else {
      const mid = W * 0.5;
      ctx.fillStyle = "rgba(217, 119, 6, 0.22)";
      ctx.fillRect(0, 0, mid, H);
      ctx.fillStyle = theme.badgeBg;
      ctx.fillRect(mid, 0, W - mid, H);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 5 * fs;
      ctx.beginPath();
      ctx.moveTo(mid, 0);
      ctx.lineTo(mid, H);
      ctx.stroke();

      const leftBox = { x: contentLeft, y: safeTop, w: Math.max(140, mid - contentLeft - 26 * fs), h: availableH };
      const rightBox = { x: mid + 26 * fs, y: safeTop, w: Math.max(140, W - safe.right - mid - 26 * fs), h: availableH };
      if (active === "reality") {
        fillOverlay(ctx, 0, 0, mid, H, theme.bgBottom, 0.56);
      } else if (active === "myth") {
        fillOverlay(ctx, mid, 0, W - mid, H, theme.bgBottom, 0.56);
      }
      if (pair.myth) drawPanelText(C, leftBox, pair.myth, { titleSize: 40, bodySize: 25, align: "start", badgeFill: "rgba(217, 119, 6, 0.3)" });
      else drawUnknownHalf(ctx, mid, H, fs, theme, vertical);
      if (pair.reality) drawPanelText(C, rightBox, pair.reality, { titleSize: 40, bodySize: 25, align: "start" });
      else drawUnknownHalf(ctx, W, H, fs, theme, vertical, mid);
    }
  }

  function drawUnknownHalf(ctx, W, H, fs, theme, vertical, start = 0) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = theme.title;
    ctx.font = `800 ${Math.round(150 * fs)}px latin`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (vertical) ctx.fillText("?", W / 2, (start + H) / 2);
    else ctx.fillText("?", (start + W) / 2, H / 2);
    ctx.restore();
  }

  // ==================== STYLE 5 : CITATION / VERSET ====================
  function drawQuote(C) {
    const { ctx, W, H, theme, uiFont, titleFont, fs, fallbackDir, arabicText, titleText, bodyText, sourceText, contentWidth, centerX, safeTop, safeBottom, availableH, localT, tClamped } = C;
    const hasArabic = Boolean(arabicText);
    const dir = detectDir(titleText || bodyText, fallbackDir);
    const maxW = contentWidth - 20 * fs;

    // Ornement discret
    ctx.save();
    ctx.globalAlpha = 0.1;
    drawEightPointStar(ctx, W / 2, safeTop + availableH * 0.3, availableH * 0.26, availableH * 0.15, theme.border, 0.9, tClamped * 0.04);
    ctx.restore();

    const arabicFit = hasArabic ? fitText(ctx, arabicText, maxW, 3, 68 * fs, 34 * fs, "700", ARABIC_FONT, 1.55) : null;
    const titleFit = titleText ? fitText(ctx, titleText, maxW, 5, 52 * fs, 26 * fs, "700", titleFont, 1.22) : null;
    const bodyFit = bodyText ? fitText(ctx, bodyText, maxW, 6, 35 * fs, 20 * fs, "400", uiFont, C.bodyLineRatio) : null;
    const sourceFit = sourceText ? fitText(ctx, sourceText, maxW, 2, 25 * fs, 15 * fs, "600", uiFont, 1.4) : null;

    const gap = 24 * fs;
    let h = 0;
    if (arabicFit) h += arabicFit.lines.length * arabicFit.lh + gap;
    if (titleFit) h += titleFit.lines.length * titleFit.lh + (bodyFit ? gap : 0);
    if (bodyFit) h += bodyFit.lines.reduce((a, l) => a + (l === "" ? bodyFit.lh * 0.5 : bodyFit.lh), 0);
    if (sourceFit) h += sourceFit.lines.length * sourceFit.lh + gap;
    let y = safeTop + Math.max(0, (availableH - h) / 2);

    if (!hasArabic) {
      ctx.save();
      ctx.font = `700 ${Math.round(160 * fs)}px ${titleFont}`;
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.22;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText("“", centerX, y - 70 * fs);
      ctx.restore();
    }

    if (arabicFit) {
      const aDir = detectDir(arabicText, "rtl");
      const breathe = 1 + 0.008 * Math.sin(tClamped * 0.9);
      ctx.save();
      ctx.translate(centerX, y + (arabicFit.lines.length * arabicFit.lh) / 2);
      ctx.scale(breathe, breathe);
      ctx.translate(-centerX, -(y + (arabicFit.lines.length * arabicFit.lh) / 2));
      arabicFit.lines.forEach((line) => {
        drawTextLine(ctx, line, centerX, y, `700 ${arabicFit.size}px ${ARABIC_FONT}`, theme.arabic, "center", aDir, easeOutCubic(localT / 0.5));
        y += arabicFit.lh;
      });
      ctx.restore();
      // Filet ornemental
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.5 * easeOutCubic((localT - 0.2) / 0.5);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX - 70 * fs, y + 6 * fs);
      ctx.lineTo(centerX + 70 * fs, y + 6 * fs);
      ctx.stroke();
      ctx.restore();
      y += gap;
    }

    if (titleFit) {
      titleFit.lines.forEach((line, i) => {
        drawTextLine(ctx, line, centerX, y, `700 ${titleFit.size}px ${titleFont}`, theme.title, "center", dir, easeOutCubic((localT - 0.18 - i * 0.06) / 0.5));
        y += titleFit.lh;
      });
      y += bodyFit ? gap : 0;
    }

    if (bodyFit) {
      bodyFit.lines.forEach((line, i) => {
        if (line === "") {
          y += bodyFit.lh * 0.5;
          return;
        }
        drawTextLine(ctx, line, centerX, y, `400 ${bodyFit.size}px ${uiFont}`, theme.body, "center", dir, easeOutCubic((localT - 0.3 - i * 0.04) / 0.5));
        y += bodyFit.lh;
      });
    }

    if (sourceFit) {
      y += gap;
      sourceFit.lines.forEach((line) => {
        drawTextLine(ctx, line, centerX, y, `600 ${sourceFit.size}px ${uiFont}`, theme.accent, "center", dir, easeOutCubic((localT - 0.35) / 0.5));
        y += sourceFit.lh;
      });
    }
  }

  // ==================== STYLE 6 : ÉDITORIAL PAPIER ====================
  const PAPER_SPECKS = Array.from({ length: 150 }, (_, i) => ({
    x: ((i * 173 + 41) % 997) / 997,
    y: ((i * 317 + 83) % 991) / 991,
    r: 0.5 + (i % 4) * 0.55,
    a: 0.025 + (i % 5) * 0.012,
  }));

  function drawEditorial(C) {
    const { ctx, W, H, theme, uiFont, titleFont, fs, fallbackDir, badgeText, titleText, bodyText, sourceText, arabicText, contentLeft, contentRight, contentWidth, safeTop, safeBottom, availableH, localT, sc, sceneIdx, handle } = C;
    const dir = detectDir(titleText || bodyText || arabicText, fallbackDir);
    const isRtl = dir === "rtl";
    const x = isRtl ? contentRight : contentLeft;
    const align = isRtl ? "right" : "left";

    // Texture papier
    ctx.save();
    ctx.fillStyle = theme.border;
    PAPER_SPECKS.forEach((p) => {
      ctx.globalAlpha = p.a;
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H, p.r * (H / 1080), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 0.06;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1;
    for (let y = safeTop; y < H; y += 42 * fs) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();

    // Filet supérieur + en-tête
    ctx.save();
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2 * fs;
    ctx.beginPath();
    ctx.moveTo(contentLeft, safeTop);
    ctx.lineTo(contentRight, safeTop);
    ctx.stroke();
    ctx.restore();

    const headerY = safeTop + 14 * fs;
    drawTextLine(ctx, handle, contentLeft, headerY, `600 ${Math.round(20 * fs)}px ${uiFont}`, theme.muted, "left", "ltr");
    const edition = `N° ${String(sceneIdx + 1).padStart(2, "0")}`;
    drawTextLine(ctx, edition, contentRight, headerY, `600 ${Math.round(20 * fs)}px ${uiFont}`, theme.muted, "right", "ltr");

    let y = headerY + 48 * fs;

    if (badgeText) {
      ctx.save();
      ctx.font = `700 ${Math.round(21 * fs)}px ${uiFont}`;
      ctx.fillStyle = theme.accent;
      ctx.direction = dir;
      ctx.textAlign = align;
      ctx.textBaseline = "top";
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${Math.round(4 * fs)}px`;
      ctx.fillText(badgeText.toUpperCase(), x, y);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      ctx.restore();
      y += 40 * fs;
    }

    const arabicFit = arabicText ? fitText(ctx, arabicText, contentWidth, 3, 46 * fs, 26 * fs, "700", ARABIC_FONT, 1.5) : null;
    if (arabicFit) {
      const aDir = detectDir(arabicText, "rtl");
      arabicFit.lines.forEach((line) => {
        drawTextLine(ctx, line, x, y, `700 ${arabicFit.size}px ${ARABIC_FONT}`, theme.arabic, align, aDir);
        y += arabicFit.lh;
      });
      y += 16 * fs;
    }

    const titleFit = titleText ? fitText(ctx, titleText, contentWidth, 5, 78 * fs, 36 * fs, "700", titleFont, 1.13) : null;
    if (titleFit) {
      titleFit.lines.forEach((line, i) => {
        drawTextLine(ctx, line, x, y, `700 ${titleFit.size}px ${titleFont}`, theme.title, align, dir, easeOutCubic((localT - 0.08 - i * 0.06) / 0.45));
        y += titleFit.lh;
      });
      y += 18 * fs;
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.75;
      ctx.lineWidth = 3 * fs;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (isRtl ? -1 : 1) * 88 * fs, y);
      ctx.stroke();
      ctx.restore();
      y += 30 * fs;
    }

    if (bodyText) {
      const maxBodyH = safeBottom - 60 * fs - y;
      const twoCols = contentWidth > 760 * fs && maxBodyH > 300 * fs && bodyText.length > 260;
      if (twoCols) {
        const colGap = 40 * fs;
        const colW = (contentWidth - colGap) / 2;
        const fit = fitText(ctx, bodyText, colW, 22, 31 * fs, 20 * fs, "400", uiFont, C.bodyLineRatio);
        const half = Math.ceil(fit.lines.length / 2);
        const cols = [fit.lines.slice(0, half), fit.lines.slice(half)];
        cols.forEach((lines, ci) => {
          const colX = isRtl ? contentRight - ci * (colW + colGap) : contentLeft + ci * (colW + colGap);
          let cy = y;
          lines.forEach((line) => {
            if (line === "") {
              cy += fit.lh * 0.5;
              return;
            }
            drawTextLine(ctx, line, colX, cy, `400 ${fit.size}px ${uiFont}`, theme.body, align, dir);
            cy += fit.lh;
          });
        });
      } else {
        const fit = fitText(ctx, bodyText, contentWidth, 14, 32 * fs, 20 * fs, "400", uiFont, C.bodyLineRatio);
        fit.lines.forEach((line) => {
          if (line === "") {
            y += fit.lh * 0.5;
            return;
          }
          drawTextLine(ctx, line, x, y, `400 ${fit.size}px ${uiFont}`, theme.body, align, dir);
          y += fit.lh;
        });
      }
      y += 22 * fs;
    }

    if (sourceText) {
      drawTextLine(ctx, sourceText, x, Math.min(y, safeBottom - 30 * fs), `600 ${Math.round(23 * fs)}px ${uiFont}`, theme.accent, align, dir, 0.95);
    }

    // Pied de page éditorial
    ctx.save();
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1.5 * fs;
    ctx.beginPath();
    ctx.moveTo(contentLeft, safeBottom + 12 * fs);
    ctx.lineTo(contentRight, safeBottom + 12 * fs);
    ctx.stroke();
    ctx.restore();
    drawTextLine(ctx, `${String(sceneIdx + 1).padStart(2, "0")} / ${String(C.timeline.scenes.length).padStart(2, "0")}`, contentRight, safeBottom + 24 * fs, `600 ${Math.round(20 * fs)}px ${uiFont}`, theme.muted, "right", "ltr");
  }

  // ==================== STYLE 7 : LISTE 1·2·3 ====================
  function drawList(C) {
    const { ctx, W, H, theme, uiFont, titleFont, fs, fallbackDir, badgeText, titleText, bodyText, sourceText, contentLeft, contentRight, contentWidth, safeTop, safeBottom, availableH, localT, sceneIdx } = C;
    const dir = detectDir(titleText || bodyText, fallbackDir);
    const isRtl = dir === "rtl";
    const horizontal = W > H;
    const number = String(sceneIdx + 1).padStart(2, "0");
    const revealP = easeOutCubic(localT / 0.5);

    ctx.save();
    ctx.globalAlpha = 0.16 * revealP;
    ctx.fillStyle = theme.accent;
    ctx.font = `800 ${Math.round((horizontal ? 300 : 320) * fs)}px ${titleFont}`;
    ctx.textAlign = isRtl ? "right" : "left";
    ctx.textBaseline = "top";
    ctx.direction = "ltr";
    const nx = isRtl ? contentRight : contentLeft - 10 * fs;
    const ny = safeTop - 36 * fs;
    ctx.translate(nx, ny);
    const numScale = 0.86 + 0.14 * revealP;
    ctx.scale(numScale, numScale);
    ctx.fillText(number, 0, 0);
    ctx.restore();

    const textX = horizontal ? contentLeft + 330 * fs : contentLeft;
    const textY = horizontal ? safeTop : safeTop + 290 * fs;
    const boxW = horizontal ? contentWidth - 330 * fs : contentWidth;
    const boxH = horizontal ? availableH : Math.max(150, availableH - 310 * fs);
    const box = { x: textX, y: textY, w: Math.max(160, boxW), h: boxH };

    // Trait vertical d'accent
    ctx.save();
    ctx.fillStyle = theme.accent;
    ctx.globalAlpha = 0.85 * revealP;
    drawRoundedRect(ctx, (isRtl ? box.x + box.w - 6 * fs : box.x - 22 * fs), box.y + 4 * fs, 6 * fs, Math.min(120 * fs, box.h * 0.4), 3 * fs);
    ctx.fill();
    ctx.restore();

    drawPanelText(C, box, C.sc, { align: "start", titleSize: horizontal ? 52 : 56, bodySize: horizontal ? 30 : 33, padX: 0 });
    if (sourceText) {
      drawTextLine(ctx, sourceText, isRtl ? contentRight : contentLeft, safeBottom - 20 * fs, `600 ${Math.round(23 * fs)}px ${uiFont}`, theme.accent, isRtl ? "right" : "left", dir, 0.95);
    }
  }

  // ==================== STYLE 8 : QUIZ / RÉVÉLATION ====================
  function drawReveal(C) {
    const { ctx, W, H, theme, uiFont, titleFont, fs, fallbackDir, badgeText, titleText, bodyText, sourceText, contentWidth, centerX, safeTop, safeBottom, availableH, localT, dur, sc } = C;
    const dir = detectDir(titleText || bodyText, fallbackDir);
    const revealAt = dur * 0.52;
    const isRevealed = localT >= revealAt;
    const revealP = isRevealed ? easeOutCubic((localT - revealAt) / 0.5) : 0;
    const question = titleText || sc.spoken || badgeText;
    const answer = bodyText || sourceText;

    // Question
    const qFit = question ? fitText(ctx, question, contentWidth - 30 * fs, 5, 62 * fs, 30 * fs, "700", titleFont, 1.18) : null;
    const qH = qFit ? qFit.lines.length * qFit.lh : 0;
    let y = safeTop + Math.max(0, (availableH * 0.62 - qH) / 2);

    if (badgeText) {
      drawTextLine(ctx, badgeText, centerX, safeTop + 6 * fs, `700 ${Math.round(23 * fs)}px ${uiFont}`, theme.badgeText, "center", dir, 0.95);
    }

    if (qFit) {
      qFit.lines.forEach((line, i) => {
        drawTextLine(ctx, line, centerX, y, `700 ${qFit.size}px ${titleFont}`, theme.title, "center", dir, easeOutCubic((localT - 0.08 - i * 0.06) / 0.4));
        y += qFit.lh;
      });
    }

    // Anneau de compte à rebours
    const ringY = Math.min(safeBottom - 150 * fs, y + 90 * fs);
    const ringR = 43 * fs;
    const progress = clamp(localT / Math.max(0.1, revealAt), 0, 1);
    ctx.save();
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 7 * fs;
    ctx.beginPath();
    ctx.arc(centerX, ringY, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.95;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(centerX, ringY, ringR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
    ctx.stroke();
    ctx.fillStyle = isRevealed ? theme.accent : theme.title;
    ctx.globalAlpha = 1;
    ctx.font = `800 ${Math.round(44 * fs)}px ${uiFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";
    ctx.fillText(isRevealed ? "✓" : "?", centerX, ringY + 2 * fs);
    ctx.restore();

    // Réponse
    if (isRevealed && answer) {
      const aFit = fitText(ctx, answer, contentWidth - 90 * fs, 7, 35 * fs, 22 * fs, "600", uiFont, C.bodyLineRatio);
      const padX = 34 * fs;
      const padY = 26 * fs;
      const textH = aFit.lines.reduce((a, l) => a + (l === "" ? aFit.lh * 0.5 : aFit.lh), 0);
      const bw = contentWidth;
      const bh = Math.min(availableH * 0.46, textH + padY * 2);
      const bx = centerX - bw / 2;
      const by = Math.min(safeBottom - bh, ringY + ringR + 46 * fs);
      const scale = 0.92 + 0.08 * revealP;
      ctx.save();
      ctx.globalAlpha = revealP;
      ctx.translate(centerX, by + bh / 2);
      ctx.scale(scale, scale);
      ctx.translate(-centerX, -(by + bh / 2));
      ctx.fillStyle = theme.cardBg;
      drawRoundedRect(ctx, bx, by, bw, bh, 26 * fs);
      ctx.fill();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.7 * revealP;
      ctx.lineWidth = 3 * fs;
      ctx.stroke();
      ctx.globalAlpha = revealP;
      let ay = by + padY + Math.max(0, (bh - padY * 2 - textH) / 2);
      aFit.lines.forEach((line) => {
        if (line === "") {
          ay += aFit.lh * 0.5;
          return;
        }
        drawTextLine(ctx, line, centerX, ay, `600 ${aFit.size}px ${uiFont}`, theme.title, "center", dir);
        ay += aFit.lh;
      });
      ctx.restore();
    }
  }

  // ==================== RENDU PRINCIPAL ====================
  function renderFrame(ctx, timeline, timeSec, opts = {}) {
    const fmt = resolveFormat(opts.format);
    const W = fmt.width;
    const H = fmt.height;
    const safe = fmt.safe;
    const fs = H / 1920;
    const template = TEMPLATES[opts.template] ? opts.template : "classic";
    const theme = opts.theme || {
      bgTop: "#124935",
      bgBottom: "#0B3023",
      cardBg: "rgba(255, 252, 244, 0.06)",
      border: "#C9A55A",
      badgeBg: "rgba(201, 165, 90, 0.18)",
      badgeText: "#F2D591",
      arabic: "#F6E7C1",
      title: "#FFFFFF",
      body: "#E2EAE6",
      muted: "#B4C7BE",
      accent: "#E3BE6D",
    };
    const scaleFactor = opts.canvasScale || 1;

    ctx.save();
    ctx.setTransform(scaleFactor, 0, 0, scaleFactor, 0, 0);

    const total = Math.max(1, timeline.totalDuration);
    const tClamped = clamp(timeSec, 0, total - 0.001);
    let sceneIdx = timeline.scenes.findIndex((s) => tClamped >= s.start && tClamped < s.end);
    if (sceneIdx < 0) sceneIdx = timeline.scenes.length - 1;
    const sc = timeline.scenes[sceneIdx];
    const localT = tClamped - sc.start;
    const dur = sc.duration;

    // Enveloppe d'entrée/sortie (la 1ʳᵉ scène est lisible dès t=0 pour la couverture Instagram)
    const enterP = sceneIdx === 0 ? 1 : easeOutCubic(localT / 0.42);
    const exitP = localT > dur - 0.32 ? easeOutCubic((dur - localT) / 0.32) : 1;

    // 1. Fond
    drawBackground(ctx, W, H, tClamped, opts, theme);

    // 2. Barre de progression (masquée sur les styles éditoriaux)
    if (template !== "quote" && template !== "editorial" && template !== "cinematic") {
      drawProgressBar(ctx, W, safe, timeline, sceneIdx, localT, dur, theme, fs);
    }

    // 3. Contenu de la scène
    const C = buildSceneContext(ctx, timeline, timeSec, opts, fmt, template);
    const transition = TRANSITIONS[opts.transition] && opts.transition !== "auto" ? opts.transition : TEMPLATES[template].transition;
    if (template !== "chat" && template !== "flip") applySceneTransition(ctx, W, H, transition, enterP, exitP, sceneIdx);
    try {
      if (window.ReelFormats?.draw[template]) window.ReelFormats.draw[template](C);
      else if (template === "cinematic") drawCinematic(C);
      else if (template === "kinetic") drawKinetic(C);
      else if (template === "split") drawSplit(C);
      else if (template === "quote") drawQuote(C);
      else if (template === "editorial") drawEditorial(C);
      else if (template === "list") drawList(C);
      else if (template === "reveal") drawReveal(C);
      else drawClassic(C);
    } finally {
      ctx.restore();
    }

    // 4. Pied de Reel (fixe, hors transition)
    if (template !== "editorial") {
      drawFooter(ctx, W, H, safe, theme, opts.handle || "@decouvrir.lislam", opts.logoImage, fs);
    }

    // 5. Sous-titres incrustés
    if (opts.burnSubtitles) {
      const langMeta = opts.langMeta || { fontFamily: LATIN_FONT };
      const uiFont = langMeta.fontFamily === LATIN_FONT ? LATIN_FONT : `"Plus Jakarta Sans", ${langMeta.fontFamily}`;
      drawSubtitleBand(ctx, W, H, safe, sc, opts.contentDir || langMeta.dir || "ltr", uiFont, W - safe.left - safe.right, safe.left + (W - safe.left - safe.right) / 2, fs);
    }

    // 6. Zones sûres (aperçu uniquement)
    if (opts.showSafeZones) drawSafeZones(ctx, W, H, safe);

    ctx.restore();
  }

  // ==================== VOIX OFF & FOND IA 100 % GRATUITS (SANS CLÉ API) ====================
  // Voix off : API TTS publique FreeAPI.pro (aucune inscription, aucune clé) → MP3 décodé localement.
  // Repli : API publique StreamElements (voix Amazon Polly) lorsqu'elle répond.
  // Fond IA : image Pollinations.ai générée sans clé, puis animée (zoom + panoramique) dans le canvas.
  // Aucune de ces fonctions n'utilise de compte, de jeton ou de carte bancaire.
  const TTS_ENDPOINT = "https://freeapi.pro/api/tts";
  const AI_IMAGE_ENDPOINT = "https://image.pollinations.ai/prompt/";
  const AI_IMAGE_CACHE = new Map();
  const AI_IMAGE_COOLDOWN = 46000;
  const AI_BG_DB = "noorstudio-ai-bg";
  const AI_BG_STORE = "backgrounds";

  // Voix FreeAPI.pro (index 1-based de /api/voices) : une voix féminine et une masculine par langue.
  const TTS_VOICE_INDEX = {
    fr: { female: 114, male: 115 },
    ar: { female: 133, male: 134 },
    en: { female: 12, male: 13 },
    es: { female: 55, male: 56 },
    de: { female: 125, male: 126 },
    tr: { female: 305, male: 304 },
    id: { female: 220, male: 219 },
    pt: { female: 267, male: 266 },
    it: { female: 224, male: 223 },
    nl: { female: 192, male: 191 },
    pl: { female: 265, male: 264 },
    ja: { female: 227, male: 226 },
    ko: { female: 237, male: 236 },
    zh: { female: 100, male: 102 },
    hi: { female: 214, male: 213 },
    th: { female: 303, male: 302 },
    vi: { female: 314, male: 315 },
    ms: { female: 247, male: 246 },
    bn: { female: 173, male: 174 },
    fa: { female: 262, male: 263 },
    sw: { female: 287, male: 286 },
    uk: { female: 307, male: 306 },
    tl: { female: 199, male: 198 },
    ru: { female: 273, male: 272 },
    ur: { female: 308, male: 309 },
  };

  function voiceIndexFor(langCode, gender) {
    const entry = TTS_VOICE_INDEX[langCode] || TTS_VOICE_INDEX.en;
    return gender === "male" ? entry.male : entry.female;
  }

  function fetchWithTimeout(url, options = {}, ms = 35000) {
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { ...options, signal: ctrl.signal }).finally(() => clearTimeout(id));
  }

  // Voix Amazon Polly utilisées en repli (aucune clé : endpoint public StreamElements)
  const POLLY_VOICE_BY_LANG = {
    fr: "Celine",
    en: "Joanna",
    ar: "Zeina",
    es: "Lucia",
    pt: "Ines",
    de: "Vicki",
    it: "Bianca",
    tr: "Filiz",
    id: "Andika",
    ru: "Tatyana",
    ja: "Mizuki",
    ko: "Seoyeon",
    zh: "Zhiyu",
    hi: "Aditi",
    nl: "Lotte",
    pl: "Ewa",
  };

  const POLLY_VOICE_BY_LANG_MALE = {
    fr: "Mathieu",
    en: "Matthew",
    ar: "Zeina",
    es: "Enrique",
    pt: "Cristiano",
    de: "Hans",
    it: "Giorgio",
    tr: "Filiz",
    id: "Andika",
    ru: "Maxim",
    ja: "Takumi",
    ko: "Seoyeon",
    zh: "Zhiyu",
    hi: "Aditi",
    nl: "Ruben",
    pl: "Jacek",
  };

  /**
   * Récupère un MP3 de synthèse vocale sans clé API.
   * Essaie FreeAPI.pro puis StreamElements ; renvoie un ArrayBuffer audio.
   */
  async function fetchTtsMp3(text, langCode, options = {}) {
    const gender = options.gender === "male" ? "male" : "female";
    let lastErr = null;
    try {
      const res = await fetchWithTimeout(
        TTS_ENDPOINT,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voiceIndex: voiceIndexFor(langCode, gender) }),
        },
        35000
      );
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("audio")) return await res.arrayBuffer();
      let msg = "";
      try {
        msg = (await res.json()).error || "";
      } catch {
        /* corps non JSON */
      }
      throw new Error(msg || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }

    // Repli Polly public (parfois indisponible selon l'IP : on tente sans bloquer)
    try {
      const table = gender === "male" ? POLLY_VOICE_BY_LANG_MALE : POLLY_VOICE_BY_LANG;
      const voice = table[langCode] || (gender === "male" ? "Matthew" : "Joanna");
      const res = await fetchWithTimeout(
        `https://api.streamelements.com/kappa/v2/speech?voice=${encodeURIComponent(voice)}&text=${encodeURIComponent(text)}`,
        {},
        30000
      );
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("audio")) return await res.arrayBuffer();
      throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      if (!lastErr) lastErr = err;
    }
    throw new Error(`Synthèse vocale gratuite indisponible (${lastErr ? lastErr.message : "réseau"}). Réessayez dans un instant.`);
  }

  // Accélère / ralentit un AudioBuffer décodé (léger décalage de hauteur accepté).
  function resampleBuffer(audioCtx, buffer, speed) {
    if (!buffer || !(speed > 0) || Math.abs(speed - 1) < 0.01) return buffer;
    const channels = Math.min(2, buffer.numberOfChannels);
    const newLength = Math.max(1, Math.round(buffer.length / speed));
    const out = audioCtx.createBuffer(channels, newLength, buffer.sampleRate);
    for (let ch = 0; ch < channels; ch++) {
      const src = buffer.getChannelData(ch);
      const dst = out.getChannelData(ch);
      for (let i = 0; i < newLength; i++) {
        const pos = i * speed;
        const i0 = Math.floor(pos);
        const i1 = Math.min(i0 + 1, src.length - 1);
        const frac = pos - i0;
        dst[i] = (src[i0] || 0) * (1 - frac) + (src[i1] || 0) * frac;
      }
    }
    return out;
  }

  /**
   * Génère une voix off gratuite (sans clé API) pour chaque scène et ajuste les durées.
   * options = { gender: "female" | "male", speed: 0.8–1.3, mode: "single" | "dialogue" | "none" }
   */
  async function generateAiVoiceover(scenes, langCode, onProgress, options = {}) {
    const mode = options.mode === "dialogue" ? "dialogue" : options.mode === "none" ? "none" : "single";
    if (mode === "none") return scenes;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Web Audio API non prise en charge par ce navigateur.");
    if (typeof fetch !== "function") throw new Error("Connexion requise pour la synthèse vocale.");
    const audioCtx = new AudioCtx();
    const out = [];
    const primary = options.gender === "male" ? "male" : "female";
    const secondary = primary === "male" ? "female" : "male";
    const speed = Math.min(1.3, Math.max(0.7, Number(options.speed) || 1));

    // Dialogue A/B : le mythe prend une voix, la réalité l'autre (les autres scènes alternent).
    const voiceFor = (sc, i) => {
      if (mode !== "dialogue") return primary;
      if (sc.kind === "myth") return primary;
      if (sc.kind === "reality") return secondary;
      return i % 2 === 0 ? primary : secondary;
    };

    try {
      for (let i = 0; i < scenes.length; i++) {
        const sc = scenes[i];
        if (onProgress) onProgress(i + 1, scenes.length);
        const text = String(sc.spoken || sc.title || sc.body || "").trim().slice(0, 2800);
        if (!text) {
          out.push(sc);
          continue;
        }
        const arr = await fetchTtsMp3(text, langCode, { gender: voiceFor(sc, i) });
        let buffer = await audioCtx.decodeAudioData(arr);
        if (!buffer || !buffer.duration) throw new Error("Audio de synthèse illisible.");
        buffer = resampleBuffer(audioCtx, buffer, speed);
        out.push({
          ...sc,
          voiceGender: mode === "dialogue" ? voiceFor(sc, i) : undefined,
          audioBuffer: buffer,
          duration: Math.max(2.6, Math.round((buffer.duration + 0.55) * 10) / 10),
        });
        // Petite pause pour respecter les limites des services publics gratuits
        if (i < scenes.length - 1) await new Promise((r) => setTimeout(r, 200));
      }
    } finally {
      try {
        await audioCtx.close();
      } catch {
        /* ignoré */
      }
    }
    return out;
  }

  // Charge une image IA (CORS activé pour pouvoir l'exporter dans la vidéo)
  function loadAiImage(url, timeoutMs = 60000) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error("Délai dépassé pendant la génération de l'image IA."));
      }, timeoutMs);
      const cleanup = () => {
        clearTimeout(timer);
        img.onload = null;
        img.onerror = null;
      };
      img.onload = () => {
        cleanup();
        if (img.naturalWidth) resolve(img);
        else reject(new Error("Image IA vide."));
      };
      img.onerror = () => {
        cleanup();
        reject(new Error("Impossible de charger l'image IA."));
      };
      img.src = url;
    });
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function aiImageUrl(prompt, seed) {
    const params = new URLSearchParams({
      width: String(WIDTH),
      height: String(HEIGHT),
      nologo: "true",
      seed: String(seed),
    });
    return `${AI_IMAGE_ENDPOINT}${encodeURIComponent(prompt)}?${params.toString()}`;
  }

  let lastAiImageAt = 0;

  function aiBgKey(prompt, seed) {
    return `${seed}::${prompt}`;
  }

  // ---- Cache persistant (IndexedDB) des fonds IA : réutilisation hors session, sans nouvelle requête
  let aiBgDbPromise = null;
  function aiBgDb() {
    if (!("indexedDB" in window)) return Promise.resolve(null);
    if (aiBgDbPromise) return aiBgDbPromise;
    aiBgDbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(AI_BG_DB, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(AI_BG_STORE)) db.createObjectStore(AI_BG_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return aiBgDbPromise;
  }

  async function idbGet(key) {
    const db = await aiBgDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AI_BG_STORE, "readonly");
        const req = tx.objectStore(AI_BG_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbSet(key, value) {
    const db = await aiBgDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AI_BG_STORE, "readwrite");
        tx.objectStore(AI_BG_STORE).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function imageToBlob(img) {
    try {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth || WIDTH;
      c.height = img.naturalHeight || HEIGHT;
      c.getContext("2d").drawImage(img, 0, 0);
      return await new Promise((resolve) => c.toBlob(resolve, "image/jpeg", 0.92));
    } catch {
      return null;
    }
  }

  /**
   * Génère un fond IA gratuit (image Pollinations.ai, sans clé), animé ensuite dans le canvas.
   * options = { seed, force }
   * Retourne { frames, urls, prompt, rawSrc, tainted, seed, cached }.
   */
  async function generateAiBackgroundClip(kit, options = {}) {
    const prompt = buildVisualMoodPrompt(kit);
    const seed =
      Number.isFinite(Number(options.seed)) && options.seed !== null && options.seed !== undefined
        ? Math.abs(Math.round(Number(options.seed))) % 1000000
        : hashString(prompt) % 900000;
    const key = aiBgKey(prompt, seed);

    if (!options.force && AI_IMAGE_CACHE.has(key)) {
      return { ...AI_IMAGE_CACHE.get(key), cached: true };
    }

    // Cache persistant : même graine = même image, disponible même après rechargement.
    if (!options.force) {
      const blob = await idbGet(key);
      if (blob) {
        try {
          const url = URL.createObjectURL(blob);
          const img = await loadAiImage(url, 20000);
          const clip = { frames: [img], urls: [url], prompt, rawSrc: url, tainted: false, seed, cached: true };
          AI_IMAGE_CACHE.set(key, clip);
          return clip;
        } catch {
          /* cache illisible : on régénère */
        }
      }
    }

    // Le service gratuit limite à 1 image / 45 s par IP : on attend si nécessaire.
    const wait = AI_IMAGE_COOLDOWN - (Date.now() - lastAiImageAt);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));

    let img = null;
    let lastErr = null;
    for (let attempt = 0; attempt < 2 && !img; attempt++) {
      try {
        img = await loadAiImage(aiImageUrl(prompt, seed + attempt), 60000);
      } catch (err) {
        lastErr = err;
        // 402 = limite gratuite : patienter puis retenter une fois
        await new Promise((r) => setTimeout(r, AI_IMAGE_COOLDOWN));
      }
    }
    lastAiImageAt = Date.now();
    if (!img) throw lastErr || new Error("Le générateur d'images IA gratuit n'a renvoyé aucune image.");

    let tainted = false;
    try {
      const testC = document.createElement("canvas");
      testC.width = 8;
      testC.height = 8;
      const tCtx = testC.getContext("2d");
      tCtx.drawImage(img, 0, 0, 8, 8);
      tCtx.getImageData(0, 0, 1, 1);
    } catch {
      tainted = true;
    }

    const clip = { frames: [img], urls: [img.src], prompt, rawSrc: img.src, tainted, seed, cached: false };
    AI_IMAGE_CACHE.set(key, clip);
    if (!tainted) {
      const blob = await imageToBlob(img);
      if (blob) await idbSet(key, blob);
    }
    return clip;
  }

  // ==================== EFFETS SONORES LÉGERS (whoosh / ding), SYNTHÉTISÉS LOCALEMENT ====================
  const SFX_CACHE = new WeakMap();

  function getSfxBuffers(audioCtx) {
    if (SFX_CACHE.has(audioCtx)) return SFX_CACHE.get(audioCtx);
    const rate = audioCtx.sampleRate;

    const whoosh = audioCtx.createBuffer(1, Math.floor(rate * 0.38), rate);
    const wd = whoosh.getChannelData(0);
    let low = 0;
    for (let i = 0; i < wd.length; i++) {
      const p = i / wd.length;
      const noise = Math.random() * 2 - 1;
      low = low * 0.82 + noise * 0.18;
      const env = Math.sin(Math.PI * Math.pow(p, 0.7));
      wd[i] = low * env * 0.5 + Math.sin(2 * Math.PI * (160 + 460 * p) * (i / rate)) * env * 0.06;
    }

    const ding = audioCtx.createBuffer(1, Math.floor(rate * 0.9), rate);
    const dd = ding.getChannelData(0);
    for (let i = 0; i < dd.length; i++) {
      const t = i / rate;
      const env = Math.exp(-t * 4.4);
      dd[i] = (Math.sin(2 * Math.PI * 880 * t) * 0.55 + Math.sin(2 * Math.PI * 1320 * t) * 0.22) * env * 0.6;
    }

    const entry = { whoosh, ding };
    SFX_CACHE.set(audioCtx, entry);
    return entry;
  }

  /**
   * Programme les effets sonores sur la chronologie (export et aperçu).
   * Retourne les sources créées pour pouvoir les arrêter.
   */
  function scheduleSfx(audioCtx, destination, timeline, opts = {}, baseTime, offsetSec = 0) {
    if (!opts.sfx) return [];
    const { whoosh, ding } = getSfxBuffers(audioCtx);
    const sources = [];
    timeline.scenes.forEach((sc) => {
      const events = [{ at: Math.max(0, sc.start - 0.08), buffer: whoosh, volume: 0.16 }];
      if (opts.template === "reveal") {
        events.push({ at: sc.start + sc.duration * 0.52, buffer: ding, volume: 0.12 });
      }
      events.forEach((ev) => {
        if (ev.at < offsetSec + 0.02) return;
        const src = audioCtx.createBufferSource();
        src.buffer = ev.buffer;
        const gain = audioCtx.createGain();
        gain.gain.value = ev.volume;
        src.connect(gain);
        gain.connect(destination);
        src.start(baseTime + (ev.at - offsetSec));
        sources.push(src);
      });
    });
    return sources;
  }

  // ==================== EXPORT VIDÉO (.MP4 / .WEBM) VIA MEDIARECORDER ====================
  function pickMimeType(hasAudio) {
    if (typeof MediaRecorder === "undefined") return "";
    const candidates = hasAudio
      ? [
          "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
          "video/mp4;codecs=avc1,mp4a.40.2",
          "video/mp4",
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm",
        ]
      : [
          "video/mp4;codecs=avc1.42E01E",
          "video/mp4;codecs=avc1",
          "video/mp4",
          "video/webm;codecs=vp9",
          "video/webm;codecs=vp8",
          "video/webm",
        ];
    return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";
  }

  /**
   * Enregistre la vidéo au format choisi (9:16, 1:1 ou 4:5) @ 30 fps avec audio éventuel.
   * Retourne { blob, mimeType, ext } ou rejette en cas d'annulation / erreur.
   */
  async function exportVideo(timeline, opts, callbacks = {}) {
    if (typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
      throw new Error("Votre navigateur ne prend pas encore en charge l'export vidéo HTML5 (utilisez Chrome ou Edge récent).");
    }

    const fmt = resolveFormat(opts.format);
    const hasVoice = timeline.scenes.some((s) => Boolean(s.audioBuffer));
    const musicBuffer = opts.musicBuffer || null;
    const musicVolume = Math.min(1, Math.max(0, typeof opts.musicVolume === "number" ? opts.musicVolume : 0.3));
    const hasAudio = hasVoice || Boolean(musicBuffer) || Boolean(opts.sfx);
    const mimeType = pickMimeType(hasAudio);
    if (!mimeType) {
      throw new Error("Aucun codec vidéo compatible détecté dans ce navigateur.");
    }

    const offCanvas = document.createElement("canvas");
    offCanvas.width = fmt.width;
    offCanvas.height = fmt.height;
    const ctx = offCanvas.getContext("2d");

    const videoStream = offCanvas.captureStream(FPS);
    const tracks = [...videoStream.getVideoTracks()];

    let audioCtx = null;
    const scheduledSources = [];
    if (hasAudio) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") await audioCtx.resume();
      const dest = audioCtx.createMediaStreamDestination();
      const baseTime = audioCtx.currentTime + 0.08;

      // Musique de fond (bouclée) avec atténuation automatique sous la voix off
      if (musicBuffer) {
        const musicSrc = audioCtx.createBufferSource();
        musicSrc.buffer = musicBuffer;
        musicSrc.loop = true;
        const musicGain = audioCtx.createGain();
        musicGain.gain.setValueAtTime(musicVolume, baseTime);
        musicSrc.connect(musicGain);
        musicGain.connect(dest);
        if (hasVoice) {
          timeline.scenes.forEach((sc) => {
            if (!sc.audioBuffer) return;
            const s = baseTime + Math.max(0, sc.start);
            const e = baseTime + Math.max(sc.start, sc.end);
            musicGain.gain.setValueAtTime(musicVolume, Math.max(baseTime, s - 0.25));
            musicGain.gain.linearRampToValueAtTime(musicVolume * 0.26, s + 0.12);
            musicGain.gain.setValueAtTime(musicVolume * 0.26, Math.max(s + 0.12, e - 0.2));
            musicGain.gain.linearRampToValueAtTime(musicVolume, e + 0.35);
          });
        }
        musicSrc.start(baseTime);
        scheduledSources.push(musicSrc);
      }

      timeline.scenes.forEach((sc) => {
        if (!sc.audioBuffer) return;
        const srcNode = audioCtx.createBufferSource();
        srcNode.buffer = sc.audioBuffer;
        srcNode.connect(dest);
        srcNode.start(baseTime + sc.start);
        scheduledSources.push(srcNode);
      });

      scheduledSources.push(...scheduleSfx(audioCtx, dest, timeline, opts, baseTime, 0));
      dest.stream.getAudioTracks().forEach((tr) => tracks.push(tr));
    }

    const combinedStream = new MediaStream(tracks);
    const recorder = new MediaRecorder(combinedStream, {
      mimeType,
      videoBitsPerSecond: 6_000_000,
    });

    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    let cancelled = false;
    if (callbacks.onCancelToken) {
      callbacks.onCancelToken(() => {
        cancelled = true;
      });
    }

    const total = timeline.totalDuration;
    const renderOpts = { ...opts, canvasScale: 1, showSafeZones: false };

    return new Promise((resolve, reject) => {
      let timerId = null;
      const cleanup = () => {
        if (timerId) clearInterval(timerId);
        scheduledSources.forEach((n) => {
          try {
            n.stop();
          } catch {
            /* ignoré */
          }
        });
        if (audioCtx) {
          audioCtx.close().catch(() => {});
        }
        tracks.forEach((t) => t.stop());
      };

      recorder.onerror = (ev) => {
        cleanup();
        reject((ev && ev.error) || new Error("Erreur pendant l'encodage vidéo."));
      };

      recorder.onstop = () => {
        cleanup();
        if (cancelled) {
          reject(new Error("CANCELLED"));
          return;
        }
        const blob = new Blob(chunks, { type: mimeType });
        const ext = mimeType.includes("mp4") ? "mp4" : "webm";
        resolve({ blob, mimeType, ext });
      };

      // Dessiner la première image avant de démarrer l'enregistrement
      renderFrame(ctx, timeline, 0, renderOpts);
      const startedAt = performance.now();
      recorder.start(250);

      // Cadence à 30 fps via setInterval (continue même si l'onglet perd le focus)
      timerId = setInterval(() => {
        if (cancelled) {
          clearInterval(timerId);
          if (recorder.state !== "inactive") recorder.stop();
          return;
        }
        const elapsed = (performance.now() - startedAt) / 1000;
        if (elapsed >= total) {
          renderFrame(ctx, timeline, total - 0.01, renderOpts);
          clearInterval(timerId);
          if (callbacks.onProgress) callbacks.onProgress(total, total);
          if (recorder.state !== "inactive") recorder.stop();
          return;
        }
        renderFrame(ctx, timeline, elapsed, renderOpts);
        if (callbacks.onProgress) callbacks.onProgress(elapsed, total);
      }, Math.round(1000 / FPS));
    });
  }

  return {
    WIDTH,
    HEIGHT,
    FORMATS,
    TEMPLATES,
    TRANSITIONS,
    BG_MODES,
    buildScenes,
    pickShortScenes,
    computeTimeline,
    buildSrt,
    buildExternalAiPrompts,
    buildVisualMoodPrompt,
    renderFrame,
    generateAiVoiceover,
    generateAiBackgroundClip,
    scheduleSfx,
    exportVideo,
    isMp4Supported: () => pickMimeType(false).includes("mp4"),
    aiCooldownRemaining: () => Math.max(0, AI_IMAGE_COOLDOWN - (Date.now() - lastAiImageAt)),
    hasVoiceFor: (langCode) => Boolean(TTS_VOICE_INDEX[langCode]),
  };
})();
