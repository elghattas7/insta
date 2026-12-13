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

  // Zones sûres Instagram Reels (évite l'en-tête haut, la barre de boutons à droite et la légende en bas)
  const SAFE = {
    top: 220,
    bottom: 350,
    left: 72,
    right: 145,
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

  /**
   * Transforme un kit généré (ou un script) en scènes chronométrées pour un Reel 9:16.
   */
  function buildScenes(kit, opts = {}) {
    const pace = opts.pace || "standard";
    const ui = opts.ui || {};
    const scLabels = ui.script || {
      hook: "Accroche",
      myth: "Ce qu'on entend souvent",
      reality: "En réalité",
      verse: "Le verset",
      open: "Ouverture",
    };

    if (kit && Array.isArray(kit.scriptScenes) && kit.scriptScenes.length) {
      return kit.scriptScenes.map((s, idx) => ({
        id: s.id || `scene-${idx + 1}`,
        kind: s.kind || "reality",
        badge: s.badge || "",
        title: s.title || "",
        body: s.body || "",
        arabic: s.arabic || "",
        source: s.source || "",
        spoken: s.spoken || [s.title, s.body].filter(Boolean).join(". "),
        duration: estimateSeconds(s.spoken || `${s.title} ${s.body}`, s.minSec || 3.8, s.maxSec || 11.5, pace),
        aiPrompt: s.aiPrompt || buildVisualMoodPrompt(kit),
      }));
    }

    // Repli générique à partir de kit.script.text ou slides
    const rawText = (kit && kit.script && kit.script.text) || "";
    const parts = rawText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length) {
      return parts.map((p, idx) => {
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
          duration: estimateSeconds(body, 3.8, 10.5, pace),
          aiPrompt: buildVisualMoodPrompt(kit),
        };
      });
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

  function buildExternalAiPrompts(kit, timeline) {
    const mood = buildVisualMoodPrompt(kit);
    const lines = [
      `=== PROMPTS VIDÉO IA (9:16 INSTAGRAM REEL) ===`,
      `Sujet : ${(kit && kit.label) || "Reel"}`,
      `Format : Vertical 9:16 (1080×1920) · Durée totale ≈ ${Math.round(timeline.totalDuration)} s`,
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

  function renderFrame(ctx, timeline, timeSec, opts) {
    const W = WIDTH;
    const H = HEIGHT;
    const theme = opts.theme;
    const langMeta = opts.langMeta || { code: "fr", dir: "ltr", fontFamily: LATIN_FONT };
    const fallbackDir = opts.contentDir || langMeta.dir || "ltr";
    const isLatinLang = langMeta.fontFamily === LATIN_FONT;
    const uiFont = isLatinLang ? LATIN_FONT : `"Plus Jakarta Sans", ${langMeta.fontFamily}`;
    const titleFont = isLatinLang ? PLAYFAIR : uiFont;
    const handle = opts.handle || "@decouvrir.lislam";
    const scaleFactor = opts.canvasScale || 1;

    ctx.save();
    ctx.setTransform(scaleFactor, 0, 0, scaleFactor, 0, 0);

    // Trouver la scène active
    const total = Math.max(1, timeline.totalDuration);
    const tClamped = clamp(timeSec, 0, total - 0.001);
    let sceneIdx = timeline.scenes.findIndex((s) => tClamped >= s.start && tClamped < s.end);
    if (sceneIdx < 0) sceneIdx = timeline.scenes.length - 1;
    const sc = timeline.scenes[sceneIdx];
    const localT = tClamped - sc.start;
    const dur = sc.duration;

    // Enveloppe d'animation entrée/sortie de scène (la 1ʳᵉ scène est immédiatement lisible dès t=0 pour la couverture Instagram)
    const enterP = sceneIdx === 0 ? 1 : easeOutCubic(localT / 0.42);
    const exitP = localT > dur - 0.32 ? easeOutCubic((dur - localT) / 0.32) : 1;
    const sceneAlpha = clamp(enterP * exitP, 0, 1);
    const slideY = (1 - enterP) * 34;

    // 1. Fond dégradé + léger mouvement respirant
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 1b. Fond IA optionnel : image générée, animée en zoom + panoramique doux (avec voile de contraste)
    if (opts.bgFrames && opts.bgFrames.length && !opts.bgTainted) {
      try {
        const frames = opts.bgFrames;
        const seg = 8;
        const idx = Math.floor(tClamped / seg) % frames.length;
        const local = (tClamped % seg) / seg;
        const zoom = 1.06 + local * 0.08;
        const panX = Math.sin(tClamped * 0.18) * 0.35 * local;
        const panY = Math.cos(tClamped * 0.14) * 0.22 * local;
        drawBackgroundMediaCover(ctx, frames[idx], W, H, zoom, panX, panY);
        ctx.fillStyle = theme.bgBottom;
        ctx.globalAlpha = 0.6;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      } catch {
        // Repli silencieux sur le fond Studio si le canvas est restreint
      }
    }

    // 2. Halo radial doux + étoiles géométriques animées + particules
    const pulse = 0.5 + 0.5 * Math.sin(tClamped * 0.9);
    const rad = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.42, 720);
    rad.addColorStop(0, theme.accent);
    rad.addColorStop(1, "transparent");
    ctx.save();
    ctx.globalAlpha = 0.09 + pulse * 0.05;
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    if (opts.showDecor !== false) {
      const rot = tClamped * 0.06;
      drawEightPointStar(ctx, W - 95, 290, 155, 90, theme.border, 0.14, rot);
      drawEightPointStar(ctx, 95, H - 360, 175, 102, theme.border, 0.12, -rot * 0.8);

      ctx.save();
      ctx.strokeStyle = theme.border;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 36, 90, W - 72, H - 180, 32);
      ctx.stroke();
      ctx.restore();
    }

    // Particules lumineuses flottantes
    PARTICLES.forEach((p) => {
      const py = ((p.y - tClamped * p.speed) % 1 + 1) % 1;
      const px = p.x + Math.sin(tClamped * 0.7 + p.phase) * 0.015;
      ctx.save();
      ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(tClamped * 1.4 + p.phase));
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(px * W, py * H, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 3. Barre de progression segmentée (style Stories/Reels) en haut
    const barY = 128;
    const barLeft = SAFE.left;
    const barRight = W - SAFE.left;
    const gap = 10;
    const segCount = timeline.scenes.length;
    const segW = (barRight - barLeft - gap * (segCount - 1)) / segCount;
    for (let i = 0; i < segCount; i++) {
      const sx = barLeft + i * (segW + gap);
      ctx.save();
      ctx.fillStyle = theme.title;
      ctx.globalAlpha = 0.22;
      drawRoundedRect(ctx, sx, barY, segW, 7, 3.5);
      ctx.fill();

      let fillRatio = 0;
      if (i < sceneIdx) fillRatio = 1;
      else if (i === sceneIdx) fillRatio = clamp(localT / dur, 0, 1);

      if (fillRatio > 0) {
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = theme.accent;
        drawRoundedRect(ctx, sx, barY, Math.max(7, segW * fillRatio), 7, 3.5);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Zone sûre Instagram pour le contenu central
    const contentLeft = SAFE.left;
    const contentRight = W - SAFE.right;
    const contentWidth = contentRight - contentLeft;
    const centerX = contentLeft + contentWidth / 2;
    const safeTop = SAFE.top + 18;
    const safeBottom = H - SAFE.bottom - 76;
    const availableH = safeBottom - safeTop;

    const badgeText = (sc.badge || "").trim();
    const arabicText = (sc.arabic || "").trim();
    const titleText = (sc.title || "").trim();
    const bodyText = (sc.body || "").trim();
    const sourceText = (sc.source || "").trim();

    const bodyLineRatio =
      langMeta.code === "ur" || langMeta.code === "brh" ? 1.85 : TALL_SCRIPT_LANGS.has(langMeta.code) ? 1.68 : 1.48;

    const measure = (scale) => {
      const sz = {
        badge: Math.max(20, Math.round(25 * scale)),
        arabic: Math.round(54 * scale),
        title: Math.round((sc.kind === "hook" || sc.kind === "myth" ? 58 : 48) * scale),
        body: Math.round(40 * scale),
        source: Math.max(20, Math.round(27 * scale)),
      };
      const lh = {
        arabic: sz.arabic * 1.66,
        title: sz.title * 1.32,
        body: sz.body * bodyLineRatio,
        source: sz.source * 1.4,
      };
      ctx.font = `700 ${sz.arabic}px ${ARABIC_FONT}`;
      const arabicLines = arabicText ? wrapLines(ctx, arabicText, contentWidth - 40) : [];
      ctx.font = `700 ${sz.title}px ${titleFont}`;
      const titleLines = titleText ? wrapLines(ctx, titleText, contentWidth - 40) : [];
      ctx.font = `400 ${sz.body}px ${uiFont}`;
      const bodyLines = bodyText ? wrapLines(ctx, bodyText, contentWidth - 40) : [];
      ctx.font = `600 ${sz.source}px ${uiFont}`;
      const sourceLines = sourceText ? wrapLines(ctx, sourceText, contentWidth - 40) : [];

      let h = 0;
      if (badgeText) h += 58 + 38;
      if (arabicLines.length) h += arabicLines.length * lh.arabic + 30;
      if (titleLines.length) h += titleLines.length * lh.title + 26;
      if (titleLines.length && bodyLines.length) h += 20;
      if (bodyLines.length) h += bodyLines.reduce((a, l) => a + (l === "" ? lh.body * 0.5 : lh.body), 0) + 26;
      if (sourceLines.length) h += sourceLines.length * lh.source;
      return { sz, lh, arabicLines, titleLines, bodyLines, sourceLines, h };
    };

    let fitScale = 1;
    let layout = measure(fitScale);
    const maxH = availableH - 80;
    while (layout.h > maxH && fitScale > 0.55) {
      fitScale = Math.round((fitScale - 0.05) * 100) / 100;
      layout = measure(fitScale);
    }

    const { sz, lh, arabicLines, titleLines, bodyLines, sourceLines } = layout;
    let y = safeTop + Math.max(0, (availableH - layout.h) / 2) + slideY;

    ctx.save();
    ctx.globalAlpha = sceneAlpha;

    // Carte translucide derrière le texte de la scène
    const cardPad = 38;
    const cardTop = Math.max(safeTop - 20, y - cardPad);
    const cardBottom = Math.min(safeBottom + 16, y + layout.h + cardPad);
    ctx.save();
    ctx.fillStyle = theme.cardBg;
    drawRoundedRect(ctx, contentLeft - 12, cardTop, contentWidth + 24, Math.max(120, cardBottom - cardTop), 32);
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.28 * sceneAlpha;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    const drawCenteredLine = (text, yy, font, color, dir) => {
      ctx.save();
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textBaseline = "top";
      ctx.direction = dir;
      ctx.textAlign = "center";
      ctx.fillText(text, centerX, yy);
      ctx.restore();
    };

    // Badge de scène
    if (badgeText) {
      let bSize = sz.badge;
      ctx.font = `700 ${bSize}px ${uiFont}`;
      while (bSize > 16 && ctx.measureText(badgeText).width > contentWidth - 80) {
        bSize -= 1;
        ctx.font = `700 ${bSize}px ${uiFont}`;
      }
      const bw = Math.min(contentWidth - 20, ctx.measureText(badgeText).width + 64);
      const bh = 58;
      ctx.save();
      ctx.fillStyle = sc.kind === "myth" ? "rgba(217, 119, 6, 0.24)" : theme.badgeBg;
      drawRoundedRect(ctx, centerX - bw / 2, y, bw, bh, 29);
      ctx.fill();
      ctx.font = `700 ${bSize}px ${uiFont}`;
      ctx.fillStyle = theme.badgeText;
      ctx.direction = detectDir(badgeText, fallbackDir);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeText, centerX, y + bh / 2 + 1);
      ctx.restore();
      y += bh + 38;
    }

    // Verset arabe
    if (arabicLines.length) {
      const aDir = detectDir(arabicText, "rtl");
      arabicLines.forEach((line) => {
        drawCenteredLine(line, y, `700 ${sz.arabic}px ${ARABIC_FONT}`, theme.arabic, aDir);
        y += lh.arabic;
      });
      y += 30;
    }

    // Titre / Accroche
    if (titleLines.length) {
      const tDir = detectDir(titleText, fallbackDir);
      titleLines.forEach((line) => {
        drawCenteredLine(line, y, `700 ${sz.title}px ${titleFont}`, theme.title, tDir);
        y += lh.title;
      });
      y += 26;
    }

    // Séparateur subtil si titre + corps
    if (titleLines.length && bodyLines.length) {
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.7 * sceneAlpha;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(centerX - 64, y - 6);
      ctx.lineTo(centerX + 64, y - 6);
      ctx.stroke();
      ctx.restore();
      y += 20;
    }

    // Corps explicatif (avec révélation progressive douce sur les longs textes)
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
        ctx.globalAlpha = sceneAlpha * lineAlpha;
        drawCenteredLine(line, y, `400 ${sz.body}px ${uiFont}`, theme.body, bDir);
        ctx.restore();
        y += lh.body;
      });
      y += 26;
    }

    // Source vérifiée
    if (sourceLines.length) {
      const sDir = detectDir(sourceText, fallbackDir);
      sourceLines.forEach((line) => {
        drawCenteredLine(line, y, `600 ${sz.source}px ${uiFont}`, theme.accent, sDir);
        y += lh.source;
      });
    }

    ctx.restore(); // fin sceneAlpha

    // 5. Pied de Reel dans la zone sûre (@compte + logo éventuel)
    const footerY = H - SAFE.bottom - 26;
    if (opts.logoImage && opts.logoImage.complete && opts.logoImage.naturalWidth) {
      const lhgt = 54;
      const lw = lhgt * (opts.logoImage.naturalWidth / opts.logoImage.naturalHeight);
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(opts.logoImage, contentLeft, footerY - lhgt / 2, lw, lhgt);
      ctx.restore();
    }

    ctx.save();
    ctx.font = `600 28px ${LATIN_FONT}`;
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";
    ctx.fillText(handle, centerX, footerY);
    ctx.restore();

    // 6. Calque visuel optionnel « Zones sûres Instagram » (uniquement dans l'aperçu, jamais dans l'export)
    if (opts.showSafeZones) {
      ctx.save();
      ctx.fillStyle = "rgba(220, 38, 38, 0.16)";
      ctx.fillRect(0, 0, W, SAFE.top);
      ctx.fillRect(0, H - SAFE.bottom, W, SAFE.bottom);
      ctx.fillRect(W - SAFE.right, SAFE.top, SAFE.right, H - SAFE.top - SAFE.bottom);
      ctx.strokeStyle = "rgba(248, 113, 113, 0.85)";
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.strokeRect(SAFE.left, SAFE.top, W - SAFE.left - SAFE.right, H - SAFE.top - SAFE.bottom);
      ctx.font = `700 24px ${LATIN_FONT}`;
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText("UI Instagram (haut)", W / 2, 76);
      ctx.fillText("Légende & Audio Instagram (bas)", W / 2, H - 170);
      ctx.restore();
    }

    // 7. Sous-titres incrustés (optionnel) : texte parlé de la scène active
    if (opts.burnSubtitles) {
      const subText = String(sc.spoken || sc.title || sc.body || "").replace(/\s+/g, " ").trim();
      if (subText) {
        ctx.save();
        ctx.font = `600 34px ${uiFont}`;
        const subLines = wrapLines(ctx, subText, contentWidth - 80).slice(0, 3);
        const lineH = 44;
        const padX = 26;
        const padY = 16;
        let maxW = 0;
        subLines.forEach((line) => {
          maxW = Math.max(maxW, ctx.measureText(line).width);
        });
        const bw = Math.min(contentWidth, maxW + padX * 2);
        const bh = subLines.length * lineH + padY * 2;
        const bx = centerX - bw / 2;
        const by = Math.max(safeTop, H - SAFE.bottom - 118 - bh);
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        drawRoundedRect(ctx, bx, by, bw, bh, 18);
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
    }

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
   * options = { gender: "female" | "male", speed: 0.8–1.3 }
   */
  async function generateAiVoiceover(scenes, langCode, onProgress, options = {}) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Web Audio API non prise en charge par ce navigateur.");
    if (typeof fetch !== "function") throw new Error("Connexion requise pour la synthèse vocale.");
    const audioCtx = new AudioCtx();
    const out = [];
    const gender = options.gender === "male" ? "male" : "female";
    const speed = Math.min(1.3, Math.max(0.7, Number(options.speed) || 1));

    try {
      for (let i = 0; i < scenes.length; i++) {
        const sc = scenes[i];
        if (onProgress) onProgress(i + 1, scenes.length);
        const text = String(sc.spoken || sc.title || sc.body || "").trim().slice(0, 2800);
        if (!text) {
          out.push(sc);
          continue;
        }
        const arr = await fetchTtsMp3(text, langCode, { gender });
        let buffer = await audioCtx.decodeAudioData(arr);
        if (!buffer || !buffer.duration) throw new Error("Audio de synthèse illisible.");
        buffer = resampleBuffer(audioCtx, buffer, speed);
        out.push({
          ...sc,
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
   * Enregistre le Reel complet en 1080×1920 @ 30 fps avec audio IA éventuel.
   * Retourne { blob, mimeType, ext } ou rejette en cas d'annulation / erreur.
   */
  async function exportVideo(timeline, opts, callbacks = {}) {
    if (typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
      throw new Error("Votre navigateur ne prend pas encore en charge l'export vidéo HTML5 (utilisez Chrome ou Edge récent).");
    }

    const hasVoice = timeline.scenes.some((s) => Boolean(s.audioBuffer));
    const musicBuffer = opts.musicBuffer || null;
    const musicVolume = Math.min(1, Math.max(0, typeof opts.musicVolume === "number" ? opts.musicVolume : 0.3));
    const hasAudio = hasVoice || Boolean(musicBuffer);
    const mimeType = pickMimeType(hasAudio);
    if (!mimeType) {
      throw new Error("Aucun codec vidéo compatible détecté dans ce navigateur.");
    }

    const offCanvas = document.createElement("canvas");
    offCanvas.width = WIDTH;
    offCanvas.height = HEIGHT;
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
    buildScenes,
    computeTimeline,
    buildSrt,
    buildExternalAiPrompts,
    buildVisualMoodPrompt,
    renderFrame,
    generateAiVoiceover,
    generateAiBackgroundClip,
    exportVideo,
    isMp4Supported: () => pickMimeType(false).includes("mp4"),
    aiCooldownRemaining: () => Math.max(0, AI_IMAGE_COOLDOWN - (Date.now() - lastAiImageAt)),
    hasVoiceFor: (langCode) => Boolean(TTS_VOICE_INDEX[langCode]),
  };
})();
