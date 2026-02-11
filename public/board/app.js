// public/board/app.js — Bone Club static board (SVG + correctly positioned checkers)
// Milestone: SVG TEXTURES FIX (Chrome/Vite) — repair patterns after inlining
// - Left UI column + right chat placeholder INSIDE main container
// - Uses pip-centre + stacking positioning logic
// - Inlines SVG <image> textures (patterns + logo) as data URIs
// - Repairs <pattern> nodes so Chrome actually paints them
// - Re-applies pattern fills after injection

(async function () {
  console.log("app.js loaded (static)");

  // Served from Vite /public
  const BOARD_URL = "/board/assets/svg/board.svg";

  // Match length shown in the left UI
  const MATCH_LENGTH = 3;

  const CONFIG = {
    checkerScale: 0.92,
    checkerGapScale: 0.18,
    stackOffsetTopCols: -1.54,
    stackOffsetBottomCols: -1.55,
    stackOffsetXTop: 0,
    stackOffsetXBottom: 0,
  };

  const root = document.getElementById("board-root");
  if (!root) throw new Error("Missing #board-root");

  root.innerHTML = `
    <div id="board-wrap">
      <div id="left-ui" aria-hidden="true">
        <div class="clock-box top"><span>22.00</span></div>

        <div class="score-box top"><span>0</span></div>
        <div id="match-box"><span>${MATCH_LENGTH}</span></div>
        <div class="score-box bottom"><span>0</span></div>

        <div class="clock-box bottom"><span>22.00</span></div>
      </div>

      <div id="board-stage">
        <div id="pieces" aria-hidden="true"></div>
      </div>

      <aside id="chat-placeholder" aria-label="Chat placeholder">
        <img src="/board/assets/temp/chat.png" alt="Chat UI placeholder" />
      </aside>
    </div>
  `;

  const stage = document.getElementById("board-stage");
  const piecesLayer = document.getElementById("pieces");
  if (!stage || !piecesLayer) throw new Error("Missing #board-stage or #pieces after layout injection.");

  // ---------------------------------------------------------------------------
  // SVG texture inliner
  // ---------------------------------------------------------------------------
  const XLINK_NS = "http://www.w3.org/1999/xlink";

  function readImageHref(img) {
    return (
      img.getAttribute("href") ||
      img.getAttributeNS(XLINK_NS, "href") ||
      img.getAttribute("xlink:href") ||
      ""
    ).trim();
  }

  function toAbsoluteUrl(href) {
    if (!href) return "";
    if (href.startsWith("data:")) return href;

    // If already absolute with scheme, keep it
    if (/^[a-z]+:\/\//i.test(href)) return href;

    // Site-absolute
    if (href.startsWith("/")) return new URL(href, window.location.origin).href;

    // Relative
    return new URL(href, window.location.href).href;
  }

  async function urlToDataUrl(href) {
    const absUrl = toAbsoluteUrl(href);
    const res = await fetch(absUrl, { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch ${absUrl}: ${res.status}`);
    const blob = await res.blob();

    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  function setSvgImageHref(img, dataUrl) {
    // SVG2
    img.setAttribute("href", dataUrl);

    // SVG1.1 legacy (qualified name is important)
    img.setAttributeNS(XLINK_NS, "xlink:href", dataUrl);
    img.setAttribute("xlink:href", dataUrl);
  }

  async function inlineSvgImages(svg) {
    // Ensure xlink namespace exists
    if (!svg.getAttribute("xmlns:xlink")) {
      svg.setAttribute("xmlns:xlink", XLINK_NS);
    }

    const images = Array.from(svg.querySelectorAll("image"));
    console.log("SVG <image> nodes found:", images.length);

    let attempted = 0;
    let inlined = 0;

    for (const img of images) {
      const href = readImageHref(img);
      if (!href) continue;

      // Inline only your own asset paths
      const ok =
        href.startsWith("/board/assets/") ||
        href.startsWith("/assets/") ||
        href.startsWith("assets/") ||
        href.startsWith("./assets/") ||
        href.includes("assets/textures/") ||
        href.includes("assets/png/");

      if (!ok) continue;

      attempted++;

      try {
        const dataUrl = await urlToDataUrl(href);
        setSvgImageHref(img, dataUrl);
        inlined++;
      } catch (e) {
        console.error("Failed to inline SVG image:", href, e);
      }
    }

    console.log(`SVG textures inlined: ${inlined}/${attempted} (attempted)`);
  }

  // ---------------------------------------------------------------------------
  // Chrome/Vite pattern repair: make pattern <image> paint reliably
  // ---------------------------------------------------------------------------
  function repairPatterns(svg) {
    const patterns = Array.from(svg.querySelectorAll("pattern"));
    if (!patterns.length) return;

    let repaired = 0;

    for (const p of patterns) {
      // This matters for Chrome: make content units explicit
      p.setAttribute("patternContentUnits", "userSpaceOnUse");

      const img = p.querySelector("image");
      if (!img) continue;

      // Use the pattern tile size as the image size (more robust than 1300x1300)
      const w = p.getAttribute("width");
      const h = p.getAttribute("height");

      if (w) img.setAttribute("width", w);
      if (h) img.setAttribute("height", h);

      img.setAttribute("x", "0");
      img.setAttribute("y", "0");

      // Make sure it fills the tile
      img.setAttribute("preserveAspectRatio", "xMidYMid slice");

      repaired++;
    }

    console.log(`SVG patterns repaired: ${repaired}/${patterns.length}`);
  }

  // ---------------------------------------------------------------------------
  // Force pattern bindings onto the actual shapes (belt + braces)
  // ---------------------------------------------------------------------------
  function forcePatternFills(svg) {
    const has = (id) => !!svg.querySelector(`#${id}`);

    console.log("Patterns present:", {
      leatherTurquoise: has("leatherTurquoise"),
      frameTeal: has("frameTeal"),
      pipOrangeTex: has("pipOrangeTex"),
      pipBrownTex: has("pipBrownTex"),
    });

    // Playing-field pattern rect
    const layer5 = svg.querySelector("#Layer_5");
    if (layer5) {
      const rects = layer5.querySelectorAll("rect");
      if (rects.length >= 2) {
        rects[1].setAttribute("fill", "url(#leatherTurquoise)");
        rects[1].setAttribute("opacity", "1");
      }
    }

    // Pips (solid pips group)
    svg.querySelectorAll("#PIPS_SOLID path.st2").forEach((p) => p.setAttribute("fill", "url(#pipOrangeTex)"));
    svg.querySelectorAll("#PIPS_SOLID path.st5").forEach((p) => p.setAttribute("fill", "url(#pipBrownTex)"));

    // Frame (big evenodd path)
    const framePath = svg.querySelector('path[fill-rule="evenodd"]');
    if (framePath) framePath.setAttribute("fill", "url(#frameTeal)");
  }

  // ---------------------------------------------------------------------------
  // Load and inject SVG
  // ---------------------------------------------------------------------------
  const res = await fetch(BOARD_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch ${BOARD_URL}: ${res.status} ${res.statusText}`);
  const svgText = await res.text();

  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const parsedSvg = doc.querySelector("svg");
  if (!parsedSvg) throw new Error("board.svg did not contain an <svg> element.");

  stage.insertAdjacentElement("afterbegin", document.importNode(parsedSvg, true));

  const svgEl = stage.querySelector("svg");
  if (!svgEl) throw new Error("SVG injection failed.");

  // 1) Inline external pattern/logo images
  await inlineSvgImages(svgEl);

  // 2) Repair patterns so Chrome reliably paints them
  repairPatterns(svgEl);

  // 3) Force fills (ensures url(#id) is actually set on shapes)
  forcePatternFills(svgEl);

  // 4) Force a repaint (important in Chrome after modifying defs)
  //    Two RAFs is a common reliable pattern.
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  // Re-apply once more after paint tick (belt + braces)
  forcePatternFills(svgEl);

  // ---------------------------------------------------------------------------
  // Utilities (pip centre logic)
  // ---------------------------------------------------------------------------
  function getPipElements() {
    const all = Array.from(svgEl.querySelectorAll("[id]"));
    const byN = new Map();

    for (const el of all) {
      const id = (el.getAttribute("id") || "").trim();
      const m = id.match(/^pip-(\d+)\b/i);
      if (!m) continue;

      const n = parseInt(m[1], 10);
      if (n >= 1 && n <= 24) {
        if (!byN.has(n)) byN.set(n, el);
        if (id.toLowerCase() === `pip-${n}`) byN.set(n, el);
      }
    }

    const missing = [];
    for (let n = 1; n <= 24; n++) if (!byN.has(n)) missing.push(n);
    if (missing.length) console.warn("Missing pip ids:", missing.join(", "));

    return byN;
  }

  function elCenterInStagePixels(el) {
    const bbox = el.getBBox();
    const cx = bbox.x + bbox.width / 2;
    const cy = bbox.y + bbox.height / 2;

    const pt = svgEl.createSVGPoint();
    pt.x = cx;
    pt.y = cy;

    const ctm = el.getScreenCTM();
    const m = ctm || svgEl.getScreenCTM();
    if (!m) return null;

    const screen = pt.matrixTransform(m);
    const stageRect = stage.getBoundingClientRect();
    return { x: screen.x - stageRect.left, y: screen.y - stageRect.top };
  }

  function computePointColumnWidth(pipCenters) {
    const candidates = [];
    const bottom = [];
    for (let n = 1; n <= 6; n++) {
      if (pipCenters[n]) bottom.push({ n, ...pipCenters[n] });
    }
    bottom.sort((a, b) => a.x - b.x);
    for (let i = 1; i < bottom.length; i++) {
      candidates.push(Math.abs(bottom[i].x - bottom[i - 1].x));
    }
    if (candidates.length) return Math.max(1, Math.min(...candidates));

    const all = [];
    for (let n = 1; n <= 24; n++) if (pipCenters[n]) all.push(pipCenters[n]);
    let best = Infinity;
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const dx = Math.abs(all[i].x - all[j].x);
        if (dx > 2 && dx < best) best = dx;
      }
    }
    return Number.isFinite(best) ? best : 44;
  }

  const pipEls = getPipElements();
  const pipCenters = {};

  function recomputePipCenters() {
    for (let n = 1; n <= 24; n++) {
      const el = pipEls.get(n);
      if (!el) continue;
      const c = elCenterInStagePixels(el); vvv 
      if (c) pipCenters[n] = c;
    }
  }

  function renderPipNumbers(pointColW, midY) {
    stage.querySelectorAll(".pip-label").forEach((el) => el.remove());

    const yOffset = pointColW * 2.24;
    const xOffset = pointColW * 0.02;
    const halfW = stage.clientWidth / 2;

    for (let n = 1; n <= 24; n++) {
      const c = pipCenters[n];
      if (!c) continue;

      const isTop = c.y < midY;
      const isLeftHalf = c.x < halfW;

      const label = document.createElement("div");
      label.className = "pip-label";
      label.textContent = n;

      const x = c.x + (isLeftHalf ? -xOffset : +xOffset);
      const y = c.y + (isTop ? -yOffset : +yOffset);

      label.style.left = `${x}px`;
      label.style.top = `${y}px`;
      stage.appendChild(label);
    }
  }

  // Starting position
  const START = {
    teal: [
      { point: 24, count: 2 },
      { point: 13, count: 5 },
      { point: 8, count: 3 },
      { point: 6, count: 5 },
    ],
    bone: [
      { point: 1, count: 2 },
      { point: 12, count: 5 },
      { point: 17, count: 3 },
      { point: 19, count: 5 },
    ],
  };

  const pieces = [];

  function buildStartPieces() {
    pieces.length = 0;
    let id = 1;

    for (const group of START.teal) {
      for (let i = 0; i < group.count; i++) {
        pieces.push({ id: id++, color: "teal", point: group.point, stackIndex: i });
      }
    }
    for (const group of START.bone) {
      for (let i = 0; i < group.count; i++) {
        pieces.push({ id: id++, color: "bone", point: group.point, stackIndex: i });
      }
    }
  }

  function render() {
    recomputePipCenters();

    if (!pipCenters[1] || !pipCenters[24]) {
      console.warn("Pip centres not found (check SVG ids pip-1..pip-24).");
      return;
    }

    const pointColW = computePointColumnWidth(pipCenters);
    const midY = stage.getBoundingClientRect().height / 2;

    renderPipNumbers(pointColW, midY);

    const diameter = pointColW * CONFIG.checkerScale;
    const step = diameter * (1 - CONFIG.checkerGapScale);

    piecesLayer.style.setProperty("--checker-d", `${diameter}px`);

    const stacks = new Map();
    for (const p of pieces) {
      const key = `${p.color}-${p.point}`;
      if (!stacks.has(key)) stacks.set(key, []);
      stacks.get(key).push(p);
    }
    for (const arr of stacks.values()) {
      arr.sort((a, b) => a.id - b.id);
      arr.forEach((p, idx) => (p.stackIndex = idx));
    }

    piecesLayer.innerHTML = "";

    for (const p of pieces) {
      const c = pipCenters[p.point];
      if (!c) continue;

      const isTop = c.y < midY;
      const dir = isTop ? +1 : -1;

      const baseOffset = (isTop ? CONFIG.stackOffsetTopCols : CONFIG.stackOffsetBottomCols) * pointColW;

      const x = c.x + (isTop ? CONFIG.stackOffsetXTop : CONFIG.stackOffsetXBottom);
      const y = c.y + dir * (baseOffset + p.stackIndex * step);

      const el = document.createElement("div");
      el.className = `checker ${p.color}`;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.dataset.point = String(p.point);
      el.dataset.color = p.color;

      piecesLayer.appendChild(el);
    }
  }

  buildStartPieces();
  render();

  window.addEventListener("resize", render);
  const ro = new ResizeObserver(() => render());
  ro.observe(stage);
})();
