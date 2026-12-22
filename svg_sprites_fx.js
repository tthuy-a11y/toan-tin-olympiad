/* ==========================================================================
   V20 — ILLUSTRATED 2D REALISM VECTOR SPRITE & CONTEXTUAL MOTION FX ENGINE
   Rich shaded 2D vector illustrations (gradients, specular glass, anatomy,
   foliage, metallic luster) — 100% pure inline SVG, zero external assets.
   Engineered for crisp contrast across Dark Aurora, Light Sapphire & Ocean.
   ========================================================================== */

(function () {
  const S = (window.SVG_SPRITES = window.SVG_SPRITES || {});
  window.SVG_SPRITES_FX = S;

  // --------------------------------------------------------------------------
  // 0. SHARED GLOBAL SVG GRADIENT & SHADING BANK (Zero-overhead url(#sg-*))
  // --------------------------------------------------------------------------
  function ensureDefsBank() {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.getElementById('svg-sprite-defs-bank')) return;
    const ns = 'http://www.w3.org/2000/svg';
    const wrap = document.createElementNS(ns, 'svg');
    wrap.setAttribute('id', 'svg-sprite-defs-bank');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.setAttribute('focusable', 'false');
    wrap.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    wrap.innerHTML = `
      <defs>
        <!-- Metallic Chrome, Brass, Gold & Silver -->
        <linearGradient id="sg-chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="38%" stop-color="#cbd5e1"/>
          <stop offset="68%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
        <linearGradient id="sg-chrome-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="45%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="sg-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="28%" stop-color="#fde68a"/>
          <stop offset="56%" stop-color="#f59e0b"/>
          <stop offset="82%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <linearGradient id="sg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="sg-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="sg-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="45%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#5c2807"/>
        </linearGradient>

        <!-- Water, Glass & Light Cones -->
        <linearGradient id="sg-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.58"/>
          <stop offset="55%" stop-color="#0284c7" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#0369a1" stop-opacity="0.62"/>
        </linearGradient>
        <linearGradient id="sg-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/>
          <stop offset="48%" stop-color="#7dd3fc" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#0284c7" stop-opacity="0.82"/>
        </linearGradient>
        <linearGradient id="sg-headlight" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.62"/>
          <stop offset="55%" stop-color="#fde047" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="sg-headlight-l" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.62"/>
          <stop offset="55%" stop-color="#fde047" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
        </linearGradient>

        <!-- Glossy Car & Bus Paint Finishes -->
        <linearGradient id="sg-paint-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="35%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>
        <linearGradient id="sg-paint-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="38%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
        <linearGradient id="sg-paint-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="38%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#065f46"/>
        </linearGradient>
        <linearGradient id="sg-paint-amber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="40%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="sg-paint-purple" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="40%" stop-color="#7c3aed"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </linearGradient>

        <!-- Bird Plumage, Cow Coat, Train Hull, Steel Ball & Chocolate -->
        <linearGradient id="sg-bird-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="68%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="sg-bird-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="55%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="sg-train-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="48%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="sg-road-surf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <radialGradient id="sg-steel-ball" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="26%" stop-color="#6ee7b7"/>
          <stop offset="68%" stop-color="#059669"/>
          <stop offset="100%" stop-color="#064e3b"/>
        </radialGradient>
        <linearGradient id="sg-choco" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9a4b16"/>
          <stop offset="50%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
        <linearGradient id="sg-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#f5b884"/>
        </linearGradient>
        <radialGradient id="sg-ladybug-shell" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fca5a5"/>
          <stop offset="30%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </radialGradient>
        <radialGradient id="sg-frog-skin" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#6ee7b7"/>
          <stop offset="45%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#047857"/>
        </radialGradient>
        <linearGradient id="sg-mountain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f766e" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#064e3b" stop-opacity="0.10"/>
        </linearGradient>
      </defs>
    `;
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  if (typeof document !== 'undefined') {
    if (document.body) ensureDefsBank();
    else document.addEventListener('DOMContentLoaded', ensureDefsBank);
  }
  S.ensureDefs = ensureDefsBank;

  function paintGrad(col) {
    const c = (col || '').toLowerCase();
    if (c.includes('ef44') || c.includes('f43f') || c.includes('dc26') || c.includes('fb71')) return 'url(#sg-paint-red)';
    if (c.includes('10b9') || c.includes('0596') || c.includes('34d3')) return 'url(#sg-paint-green)';
    if (c.includes('f59e') || c.includes('fbbf') || c.includes('eab3') || c.includes('d977')) return 'url(#sg-paint-amber)';
    if (c.includes('8b5c') || c.includes('7c3a') || c.includes('a855')) return 'url(#sg-paint-purple)';
    return 'url(#sg-paint-blue)';
  }

  // --------------------------------------------------------------------------
  // 0B. ATMOSPHERIC BACKDROPS (Soft Drifting Clouds & Pine-Crested Hills)
  // --------------------------------------------------------------------------
  S.clouds = function (positions) {
    const pts = positions || [[88, 34, 0.72], [326, 30, 0.64]];
    return pts.map(([x, y, sc]) => {
      const s = sc || 0.7;
      return `
        <g class="svg-cloud" transform="translate(${x},${y}) scale(${s})" opacity="0.34">
          <g class="fx-cloud-drift">
            <path d="M -22 6 Q -26 6 -26 1 Q -26 -5 -19 -5 Q -17 -14 -7 -14 Q 2 -14 6 -8 Q 10 -12 16 -10 Q 23 -8 23 -1 Q 27 0 27 4 Q 27 8 21 8 L -20 8 Z"
              fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.85" />
          </g>
        </g>
      `;
    }).join('');
  };

  // --------------------------------------------------------------------------
  // 1. REALISTIC STEEL SCHOOL LOCKER (3D Swung Door, Hinges, Lock & Bookshelf)
  // --------------------------------------------------------------------------
  S.locker = function (x, y, w, h, opts) {
    const o = opts || {};
    const open = !!o.open;
    const amber = !!o.amber;
    const selected = !!o.selected;
    const justTouched = !!o.justTouched;
    const num = o.num !== undefined ? o.num : '';

    const accent = amber ? '#f59e0b' : '#10b981';
    const cavityFill = open
      ? (amber ? 'rgba(245,158,11,0.28)' : 'rgba(16,185,129,0.26)')
      : 'var(--card)';
    const doorStroke = selected ? '#8b5cf6' : (open ? accent : (justTouched ? '#38bdf8' : 'var(--border-bright)'));
    const sw = selected ? 2.5 : (open ? 1.85 : 1.15);

    const openDoorLeaf = open ? `
      <!-- Swung-open 3D Perspective Door Leaf with Hinges & Interior Vent -->
      <polygon points="0,0.8 -5.4,3.4 -5.4,${(h - 1.1).toFixed(1)} 0,${(h - 0.8).toFixed(1)}"
        fill="${amber ? 'url(#sg-paint-amber)' : 'url(#sg-paint-green)'}"
        stroke="${amber ? '#fef3c7' : '#a7f3d0'}" stroke-width="0.9" stroke-linejoin="round" />
      <line x1="-4.1" y1="5.2" x2="-1.2" y2="4.1" stroke="#ffffff" stroke-opacity="0.72" stroke-width="0.75" />
      <line x1="-4.1" y1="7.4" x2="-1.2" y2="6.3" stroke="#ffffff" stroke-opacity="0.72" stroke-width="0.75" />
      <rect x="-1.1" y="4.2" width="1.6" height="2.4" rx="0.5" fill="url(#sg-chrome)" />
      <rect x="-1.1" y="${(h - 6.8).toFixed(1)}" width="1.6" height="2.4" rx="0.5" fill="url(#sg-chrome)" />
    ` : '';

    const details = open ? `
      <!-- Warm Interior Overhead Glow, Shelf & Colorful Books -->
      <rect x="2" y="1.8" width="${(w - 4).toFixed(1)}" height="3.2" rx="1" fill="${amber ? '#fef08a' : '#a7f3d0'}" fill-opacity="0.55" />
      <line x1="2.2" y1="${(h - 4.6).toFixed(1)}" x2="${(w - 2.2).toFixed(1)}" y2="${(h - 4.6).toFixed(1)}" stroke="${accent}" stroke-opacity="0.75" stroke-width="1.2" />
      <rect x="3.5" y="${(h - 11.4).toFixed(1)}" width="3.0" height="6.6" rx="0.6" fill="#ef4444" fill-opacity="0.82" />
      <rect x="6.9" y="${(h - 10.2).toFixed(1)}" width="2.8" height="5.4" rx="0.6" fill="#38bdf8" fill-opacity="0.86" />
      <rect x="10.0" y="${(h - 9.0).toFixed(1)}" width="2.5" height="4.2" rx="0.6" fill="#fbbf24" fill-opacity="0.86" />
    ` : `
      <!-- Metallic Bevel Sheen, 3 Recessed Louver Vents & Chrome Lock Latch -->
      <rect x="1.2" y="1.2" width="${(w - 2.4).toFixed(1)}" height="2.6" rx="1.5" fill="#ffffff" fill-opacity="0.09" />
      <line x1="4.2" y1="4.1" x2="11.8" y2="4.1" stroke="var(--muted)" stroke-opacity="0.72" stroke-width="1.05" stroke-linecap="round" />
      <line x1="4.2" y1="6.3" x2="11.8" y2="6.3" stroke="var(--muted)" stroke-opacity="0.72" stroke-width="1.05" stroke-linecap="round" />
      <line x1="4.2" y1="8.5" x2="11.8" y2="8.5" stroke="var(--muted)" stroke-opacity="0.72" stroke-width="1.05" stroke-linecap="round" />
      <rect x="${(w - 5.6).toFixed(1)}" y="${(h * 0.34).toFixed(1)}" width="2.5" height="6.8" rx="1.1" fill="url(#sg-chrome)" stroke="#475569" stroke-width="0.45" />
      <circle cx="${(w - 4.35).toFixed(1)}" cy="${(h * 0.34 + 1.8).toFixed(1)}" r="0.75" fill="#0f172a" />
    `;

    const pulseHalo = justTouched
      ? `<rect x="-1.6" y="-1.6" width="${(w + 3.2).toFixed(1)}" height="${(h + 3.2).toFixed(1)}" rx="5" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-opacity="0.78" />`
      : '';

    return `
      <g class="svg-locker" data-n="${num}" style="cursor:pointer" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
        ${pulseHalo}
        <rect width="${w}" height="${h}" rx="3.8" fill="${cavityFill}" stroke="${doorStroke}" stroke-width="${sw}" />
        ${details}
        ${openDoorLeaf}
        <text x="${(open ? w * 0.58 : w * 0.52).toFixed(1)}" y="${(h * 0.72).toFixed(1)}" text-anchor="middle"
          font-size="11.3" font-weight="${open ? '900' : '700'}"
          fill="${open ? 'var(--fg)' : 'var(--muted)'}">${num}</text>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 2. OAK WOODEN COAT RACK, CHROME HOOKS & DETAILED WINTER PARKA JACKETS (101-3)
  // --------------------------------------------------------------------------
  S.coatRackRail = function (x1, y, x2) {
    const w = x2 - x1;
    return `
      <g class="svg-coat-rail">
        <rect x="${x1}" y="${y - 5}" width="${w}" height="13.5" rx="4.5" fill="rgba(15,23,42,0.34)" />
        <rect x="${x1}" y="${y - 6.5}" width="${w}" height="13" rx="4.5" fill="url(#sg-wood)" stroke="#d97706" stroke-width="1.2" />
        <line x1="${x1 + 6}" y1="${y - 3.6}" x2="${x2 - 6}" y2="${y - 3.6}" stroke="#fde68a" stroke-opacity="0.34" stroke-width="1.2" />
        <line x1="${x1 + 14}" y1="${y + 2.4}" x2="${x2 - 18}" y2="${y + 2.4}" stroke="#451a03" stroke-opacity="0.45" stroke-width="1" />
        <!-- Brass wall-mount screws -->
        <circle cx="${x1 + 7}" cy="${y}" r="2.1" fill="url(#sg-brass)" stroke="#451a03" stroke-width="0.6" />
        <circle cx="${x2 - 7}" cy="${y}" r="2.1" fill="url(#sg-brass)" stroke="#451a03" stroke-width="0.6" />
      </g>
    `;
  };

  S.coatHook = function (px, y, opts) {
    const o = opts || {};
    const hasCoat = !!o.hasCoat;
    const ok = o.ok !== false;
    const bodyGrad = ok ? 'url(#sg-paint-green)' : 'url(#sg-paint-red)';
    const darkCol = ok ? '#064e3b' : '#7f1d1d';
    const trimCol = ok ? '#d1fae5' : '#fee2e2';

    let out = `
      <g class="svg-coat-hook" transform="translate(${px.toFixed(1)},${y.toFixed(1)})">
        <circle cx="0" cy="-0.8" r="2.2" fill="url(#sg-chrome)" stroke="#334155" stroke-width="0.7" />
        <path d="M 0 1 L 0 6.8 Q 0 10.2 3.1 8.5" fill="none" stroke="url(#sg-chrome)" stroke-width="1.8" stroke-linecap="round" />
    `;
    if (hasCoat) {
      out += `
        <!-- Hanging Winter Parka with Hood, Collar, Sleeves, Zipper & Flap Pockets -->
        <ellipse cx="0" cy="6.8" rx="3.4" ry="2.2" fill="${darkCol}" />
        <path d="M -2.6 6.8 Q 0 4.4 2.6 6.8 L 8.2 12.6 L 9.8 29.2 L 6.4 29.8 L 5.2 18.2 L 5.8 38.2 Q 0 39.4 -5.8 38.2 L -5.2 18.2 L -6.4 29.8 L -9.8 29.2 L -8.2 12.6 Z"
          fill="${bodyGrad}" stroke="${darkCol}" stroke-width="1.05" stroke-linejoin="round" />
        <!-- Folded Collar & Inner Lining -->
        <polygon points="-3.0,7.2 0,14.2 3.0,7.2 0,9.4" fill="${trimCol}" stroke="${darkCol}" stroke-width="0.55" />
        <!-- Metallic Zipper & Side Pockets -->
        <line x1="0" y1="14.2" x2="0" y2="38.2" stroke="${trimCol}" stroke-width="1.05" stroke-dasharray="1.8 1.2" />
        <rect x="-4.5" y="25.6" width="3.2" height="4.8" rx="1" fill="${darkCol}" fill-opacity="0.34" stroke="${trimCol}" stroke-width="0.6" />
        <rect x="1.3" y="25.6" width="3.2" height="4.8" rx="1" fill="${darkCol}" fill-opacity="0.34" stroke="${trimCol}" stroke-width="0.6" />
        <!-- Sleeve Cuffs -->
        <line x1="-9.5" y1="27.2" x2="-6.5" y2="27.8" stroke="${trimCol}" stroke-width="1.2" />
        <line x1="6.5" y1="27.8" x2="9.5" y2="27.2" stroke="${trimCol}" stroke-width="1.2" />
      `;
    }
    out += `</g>`;
    return out;
  };

  // --------------------------------------------------------------------------
  // 3. ASPHALT HIGHWAY, REALISTIC 2D SEDAN CAR & SCHOOL BUS (115-1, 115-3, 203-2, 208-3)
  // --------------------------------------------------------------------------
  S.asphaltRoad = function (x1, y, x2, h, opts) {
    const o = opts || {};
    const hh = h || 26;
    const w = x2 - x1;
    return `
      <g class="svg-road">
        <!-- Curb Shoulder -->
        <rect x="${x1}" y="${(y - hh / 2 - 2).toFixed(1)}" width="${w}" height="${hh + 4}" rx="7" fill="#475569" fill-opacity="0.55" />
        <!-- Textured Gradient Asphalt -->
        <rect x="${x1}" y="${(y - hh / 2).toFixed(1)}" width="${w}" height="${hh}" rx="6"
          fill="url(#sg-road-surf)" stroke="#64748b" stroke-width="1.3" />
        <line x1="${x1 + 6}" y1="${(y - hh / 2 + 2.5).toFixed(1)}" x2="${x2 - 6}" y2="${(y - hh / 2 + 2.5).toFixed(1)}"
          stroke="#f8fafc" stroke-opacity="0.45" stroke-width="1.1" />
        <line x1="${x1 + 6}" y1="${(y + hh / 2 - 2.5).toFixed(1)}" x2="${x2 - 6}" y2="${(y + hh / 2 - 2.5).toFixed(1)}"
          stroke="#f8fafc" stroke-opacity="0.45" stroke-width="1.1" />
        <line x1="${x1 + 10}" y1="${y.toFixed(1)}" x2="${x2 - 10}" y2="${y.toFixed(1)}"
          stroke="${o.centerColor || '#fbbf24'}" stroke-opacity="0.82" stroke-width="1.7" stroke-dasharray="9 7" />
      </g>
    `;
  };

  S.car = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#ef4444';
    const paint = paintGrad(col);
    const moving = o.moving !== false;
    const showBeam = o.beam !== false;
    const spinCls = moving ? 'class="fx-wheel-spin"' : '';

    return `
      <g class="svg-car" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Soft Gradient Headlight Beam -->
        ${showBeam ? `
          <polygon points="21,-2.2 54,-11.5 54,6.2 21,2.2" fill="url(#sg-headlight)" />
        ` : ''}
        <!-- Aerodynamic Speed Trails & Exhaust Puff -->
        ${moving ? `
          <line x1="-24" y1="-8.5" x2="-38" y2="-8.5" stroke="${col}" stroke-opacity="0.65" stroke-width="1.5" stroke-linecap="round" class="fx-speed-streak" />
          <line x1="-23" y1="-2.8" x2="-33" y2="-2.8" stroke="#cbd5e1" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round" class="fx-speed-streak" />
          <circle cx="-25" cy="3.6" r="2.2" fill="#cbd5e1" fill-opacity="0.35" class="fx-wake-foam" />
        ` : ''}
        <!-- Realistic Contact Ground Shadow -->
        <ellipse cx="0" cy="8.2" rx="22" ry="3.1" fill="rgba(2,6,23,0.48)" />
        <!-- Chrome Exhaust Pipe -->
        <rect x="-22.8" y="2.2" width="4" height="2" rx="0.8" fill="url(#sg-chrome)" />
        <!-- Sculpted 2D Sedan Body -->
        <path d="M -21 4.5 L -21 -2.4 Q -21 -5.6 -17.2 -6.2 L -12.6 -6.6 L -6.8 -13.2 Q -4.6 -15.0 -1.2 -15.0 L 7.4 -15.0 Q 10.6 -15.0 13.0 -12.2 L 17.5 -6.2 L 21.0 -4.8 Q 23.2 -3.8 23.2 0.2 L 23.2 4.5 Q 23.2 5.6 21.5 5.6 L -19.5 5.6 Q -21 5.6 -21 4.5 Z"
          fill="${paint}" stroke="#ffffff" stroke-opacity="0.72" stroke-width="0.95" stroke-linejoin="round" />
        <!-- Body Beltline Character Crease & Specular Roof Highlight -->
        <path d="M -18.5 -2.2 Q 0 -3.2 19.5 -2.0" fill="none" stroke="#ffffff" stroke-opacity="0.34" stroke-width="1.1" />
        <path d="M -4.2 -13.9 L 7.2 -13.9" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.2" stroke-linecap="round" />
        <!-- Tinted Glass Windows with Diagonal Reflections & Interior Silhouette -->
        <path d="M -10.4 -6.4 L -5.6 -12.4 L 1.2 -12.4 L 1.2 -6.4 Z" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.75" />
        <path d="M 2.8 -6.4 L 2.8 -12.4 L 8.8 -12.4 Q 10.4 -12.4 11.8 -10.5 L 15.2 -6.4 Z" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.75" />
        <!-- Driver Headrest & Steering Silhouette inside Cabin -->
        <ellipse cx="5.2" cy="-8.6" rx="1.7" ry="2.0" fill="#1e293b" fill-opacity="0.55" />
        <line x1="11.2" y1="-6.6" x2="9.4" y2="-9.2" stroke="#1e293b" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round" />
        <!-- Crisp Diagonal Windshield Glint -->
        <line x1="4.8" y1="-11.7" x2="7.8" y2="-7.2" stroke="#ffffff" stroke-opacity="0.78" stroke-width="1.3" stroke-linecap="round" />
        <line x1="-6.8" y1="-11.5" x2="-4.2" y2="-7.3" stroke="#ffffff" stroke-opacity="0.62" stroke-width="1.1" stroke-linecap="round" />
        <!-- Side Mirror & Chrome Door Handle -->
        <ellipse cx="13.5" cy="-6.2" rx="2.1" ry="1.3" fill="${paint}" stroke="#ffffff" stroke-width="0.6" />
        <rect x="3.2" y="-4.1" width="3.8" height="1.2" rx="0.6" fill="url(#sg-chrome)" />
        <!-- Front LED Headlight, Grille & Rear Taillight + Bumpers -->
        <path d="M 19.8 -3.4 Q 22.8 -2.8 22.6 0.2 L 19.6 0.2 Z" fill="#fef08a" stroke="#f59e0b" stroke-width="0.65" />
        <rect x="20.6" y="1.4" width="2.8" height="3.2" rx="0.8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.5" />
        <rect x="-21.4" y="-3.6" width="2.4" height="4.2" rx="0.9" fill="#fb7185" stroke="#ffffff" stroke-width="0.5" />
        <!-- Wheel Arch Cutouts -->
        <path d="M -18.2 5.6 A 6.4 6.4 0 0 1 -5.4 5.6 Z" fill="#020617" />
        <path d="M 6.4 5.6 A 6.4 6.4 0 0 1 19.2 5.6 Z" fill="#020617" />
        <!-- Rear Tire & 5-Spoke Alloy Rim -->
        <g transform="translate(-11.8, 5.2)">
          <g ${spinCls}>
            <circle r="5.5" fill="#0f172a" stroke="#475569" stroke-width="1.0" />
            <circle r="3.4" fill="url(#sg-chrome)" />
            <circle r="1.4" fill="#334155" />
            <line x1="-3.2" y1="0" x2="3.2" y2="0" stroke="#1e293b" stroke-width="0.95" />
            <line x1="0" y1="-3.2" x2="0" y2="3.2" stroke="#1e293b" stroke-width="0.95" />
            <line x1="-2.3" y1="-2.3" x2="2.3" y2="2.3" stroke="#1e293b" stroke-width="0.8" />
          </g>
        </g>
        <!-- Front Tire & 5-Spoke Alloy Rim -->
        <g transform="translate(12.8, 5.2)">
          <g ${spinCls}>
            <circle r="5.5" fill="#0f172a" stroke="#475569" stroke-width="1.0" />
            <circle r="3.4" fill="url(#sg-chrome)" />
            <circle r="1.4" fill="#334155" />
            <line x1="-3.2" y1="0" x2="3.2" y2="0" stroke="#1e293b" stroke-width="0.95" />
            <line x1="0" y1="-3.2" x2="0" y2="3.2" stroke="#1e293b" stroke-width="0.95" />
            <line x1="-2.3" y1="2.3" x2="2.3" y2="-2.3" stroke="#1e293b" stroke-width="0.8" />
          </g>
        </g>
      </g>
    `;
  };

  // Dedicated 2D Illustrated School / Olympiad Coach Bus (115-1)
  S.bus = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#f59e0b';
    const paint = paintGrad(col);
    const moving = o.moving !== false;
    const spinCls = moving ? 'class="fx-wheel-spin"' : '';

    return `
      <g class="svg-car svg-bus" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <polygon points="26,-1 56,-9 56,6 26,3" fill="url(#sg-headlight)" />
        ${moving ? `
          <line x1="-28" y1="-10" x2="-41" y2="-10" stroke="${col}" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round" class="fx-speed-streak" />
          <line x1="-27" y1="-3" x2="-36" y2="-3" stroke="#cbd5e1" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round" class="fx-speed-streak" />
        ` : ''}
        <ellipse cx="0" cy="8.2" rx="26" ry="3.0" fill="rgba(2,6,23,0.45)" />
        <!-- Coach Bus Body -->
        <path d="M -25 5.2 L -25 -13.5 Q -25 -17 -21 -17 L 20 -17 Q 25 -17 26.5 -10 L 27.5 3.2 Q 27.5 5.6 24.5 5.6 L -22.5 5.6 Q -25 5.6 -25 5.2 Z"
          fill="${paint}" stroke="#ffffff" stroke-opacity="0.78" stroke-width="0.95" />
        <!-- Roof A/C Unit & White Accent Stripe -->
        <rect x="-10" y="-19.2" width="16" height="2.4" rx="1.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.6" />
        <line x1="-24.2" y1="-1.2" x2="26.5" y2="-1.2" stroke="#ffffff" stroke-opacity="0.82" stroke-width="2.1" />
        <!-- Row of Passenger Windows + Front Panorama Windshield -->
        <rect x="-21.5" y="-14" width="8.5" height="8.5" rx="1.6" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.7" />
        <rect x="-11.2" y="-14" width="8.5" height="8.5" rx="1.6" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.7" />
        <rect x="-0.9" y="-14" width="8.5" height="8.5" rx="1.6" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.7" />
        <rect x="9.4" y="-14" width="7.2" height="8.5" rx="1.6" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.7" />
        <path d="M 18.4 -14 L 24.2 -14 L 25.8 -5.5 L 18.4 -5.5 Z" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.7" />
        <!-- Tiny Student Silhouettes in Windows -->
        <circle cx="-17.2" cy="-9.2" r="1.8" fill="#1e293b" fill-opacity="0.52" />
        <circle cx="-7.0" cy="-9.2" r="1.8" fill="#1e293b" fill-opacity="0.52" />
        <circle cx="3.3" cy="-9.2" r="1.8" fill="#1e293b" fill-opacity="0.52" />
        <circle cx="21.4" cy="-9.2" r="1.9" fill="#1e293b" fill-opacity="0.58" />
        <!-- Headlight & Side Mirror -->
        <ellipse cx="26.4" cy="1.8" rx="1.6" ry="2.2" fill="#fef08a" stroke="#f59e0b" stroke-width="0.6" />
        <rect x="-25.5" y="-3.2" width="2" height="4.5" rx="0.8" fill="#fb7185" />
        <!-- Wheels -->
        <g transform="translate(-14.5, 5.4)">
          <g ${spinCls}>
            <circle r="5.3" fill="#0f172a" stroke="#475569" stroke-width="1" />
            <circle r="3.1" fill="url(#sg-chrome)" />
            <line x1="-2.9" y1="0" x2="2.9" y2="0" stroke="#1e293b" stroke-width="0.9" />
            <line x1="0" y1="-2.9" x2="0" y2="2.9" stroke="#1e293b" stroke-width="0.9" />
          </g>
        </g>
        <g transform="translate(15.2, 5.4)">
          <g ${spinCls}>
            <circle r="5.3" fill="#0f172a" stroke="#475569" stroke-width="1" />
            <circle r="3.1" fill="url(#sg-chrome)" />
            <line x1="-2.9" y1="0" x2="2.9" y2="0" stroke="#1e293b" stroke-width="0.9" />
            <line x1="0" y1="-2.9" x2="0" y2="2.9" stroke="#1e293b" stroke-width="0.9" />
          </g>
        </g>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 4. REALISTIC 2D CYCLIST ON ROAD BICYCLE (Full Anatomy, Jersey, Helmet, Crank)
  // --------------------------------------------------------------------------
  S.bicycle = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#3b82f6';
    const paint = paintGrad(col);
    const tilt = o.tiltDeg || 0;
    const moving = o.moving !== false;
    const spinCls = moving ? 'class="fx-wheel-spin"' : '';

    return `
      <g class="svg-bicycle" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        ${moving ? `
          <line x1="-21" y1="-11" x2="-32" y2="-11" stroke="${col}" stroke-opacity="0.58" stroke-width="1.4" stroke-linecap="round" class="fx-speed-streak" />
          <line x1="-20" y1="-4" x2="-28" y2="-4" stroke="#cbd5e1" stroke-opacity="0.45" stroke-width="1.1" stroke-linecap="round" class="fx-speed-streak" />
        ` : ''}
        <!-- Ground Shadow -->
        <ellipse cx="0" cy="8.2" rx="19" ry="2.4" fill="rgba(2,6,23,0.38)" />
        <!-- Rear Spoked Wheel -->
        <g transform="translate(-12.5, 0.5)">
          <g ${spinCls}>
            <circle r="7.6" fill="none" stroke="#1e293b" stroke-width="2.4" />
            <circle r="6.3" fill="none" stroke="#e2e8f0" stroke-width="0.9" />
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="0" y1="-6" x2="0" y2="6" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="-4.2" y1="-4.2" x2="4.2" y2="4.2" stroke="#94a3b8" stroke-width="0.75" />
            <line x1="-4.2" y1="4.2" x2="4.2" y2="-4.2" stroke="#94a3b8" stroke-width="0.75" />
            <circle r="1.6" fill="url(#sg-chrome)" />
          </g>
        </g>
        <!-- Front Spoked Wheel -->
        <g transform="translate(12.5, 0.5)">
          <g ${spinCls}>
            <circle r="7.6" fill="none" stroke="#1e293b" stroke-width="2.4" />
            <circle r="6.3" fill="none" stroke="#e2e8f0" stroke-width="0.9" />
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="0" y1="-6" x2="0" y2="6" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="-4.2" y1="-4.2" x2="4.2" y2="4.2" stroke="#94a3b8" stroke-width="0.75" />
            <line x1="-4.2" y1="4.2" x2="4.2" y2="-4.2" stroke="#94a3b8" stroke-width="0.75" />
            <circle r="1.6" fill="url(#sg-chrome)" />
          </g>
        </g>
        <!-- Back Leg (Depth Layer) -->
        <path d="M -5.8 -12.8 L -1.2 -6.0 L -3.5 -0.8" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Racing Alloy Frame, Water Bottle, Chainring & Fork -->
        <path d="M -12.5 0.5 L -1.8 0.5 L 7.4 -10.0 L -5.5 -10.0 Z" fill="none" stroke="${col}" stroke-width="2.1" stroke-linejoin="round" />
        <line x1="-5.5" y1="-10.0" x2="-1.8" y2="0.5" stroke="${col}" stroke-width="2.1" />
        <!-- Water bottle on downtube -->
        <rect x="0.2" y="-6.8" width="2.8" height="5.2" rx="1" transform="rotate(42,1.6,-4.2)" fill="#e0f2fe" stroke="#0284c7" stroke-width="0.6" />
        <!-- Saddle & Seatpost -->
        <line x1="-5.5" y1="-10.0" x2="-7.2" y2="-13.6" stroke="#cbd5e1" stroke-width="1.8" />
        <path d="M -10.4 -13.6 Q -7 -14.8 -3.6 -13.4 L -4.2 -12.2 L -10.0 -12.6 Z" fill="#0f172a" />
        <!-- Front Fork & Drop Handlebars -->
        <path d="M 12.5 0.5 L 6.6 -13.4 L 10.6 -13.6 Q 13.0 -13.4 11.4 -10.6" fill="none" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="-1.8" cy="0.5" r="2.7" fill="#334155" stroke="#cbd5e1" stroke-width="0.8" />
        <!-- Rider: Cycling Shorts, Front Leg & Sneaker on Pedal -->
        <g class="${moving ? 'fx-runner-bob' : ''}">
          <path d="M -8.6 -13.2 L -4.0 -13.2 L -1.2 -6.8 L -5.6 -6.2 Z" fill="#1e293b" />
          <path d="M -2.5 -7.5 L 2.2 -3.6 L -0.4 1.6" fill="none" stroke="url(#sg-skin)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M -2.4 1.2 L 2.6 1.2 L 3.4 2.8 L -2.6 2.8 Z" fill="#f8fafc" stroke="${col}" stroke-width="0.7" />
          <!-- Athletic Jersey Torso with Stripe -->
          <path d="M -7.6 -13.4 Q -4.8 -21.0 2.6 -21.2 Q 5.6 -21.0 4.8 -17.2 L -2.8 -12.4 Z"
            fill="${paint}" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.8" />
          <line x1="-4.5" y1="-17.2" x2="2.6" y2="-18.6" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.3" />
          <!-- Rider Arm gripping Handlebar -->
          <path d="M 2.2 -19.2 L 6.6 -15.2 L 10.8 -13.4" fill="none" stroke="url(#sg-skin)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="10.8" cy="-13.4" r="1.4" fill="#1e293b" />
          <!-- Head, Profile Face & Vent Aero Helmet -->
          <circle cx="5.2" cy="-23.8" r="3.4" fill="url(#sg-skin)" stroke="#9a3412" stroke-width="0.45" />
          <circle cx="6.7" cy="-24.1" r="0.65" fill="#0f172a" />
          <path d="M 1.4 -24.8 Q 4.8 -29.2 9.4 -25.4 L 8.2 -23.6 Q 4.8 -24.6 1.6 -23.6 Z"
            fill="${paint}" stroke="#ffffff" stroke-width="0.7" />
          <line x1="4.0" y1="-26.2" x2="6.8" y2="-25.8" stroke="#ffffff" stroke-opacity="0.7" stroke-width="0.8" />
        </g>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 5. ILLUSTRATED QUADCOPTER DRONE (Carbon Arms, Translucent Rotors, Gimbal)
  // --------------------------------------------------------------------------
  S.drone = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#f59e0b';
    const paint = paintGrad(col);
    const bank = (o.moving !== false ? dir * 8 : 0);

    return `
      <g class="svg-drone" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${bank}) scale(${s.toFixed(3)})">
        <!-- Downwash airflow arcs -->
        <path d="M -16 9 Q -14 14 -17 18 M 16 9 Q 14 14 17 18" fill="none" stroke="#38bdf8" stroke-opacity="0.48" stroke-width="1.2" stroke-linecap="round" />
        <!-- Carbon-fiber Landing Skids -->
        <path d="M -9 4 L -12 11.5 L -5 11.5 M 9 4 L 12 11.5 L 5 11.5" fill="none" stroke="#64748b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Outrigger Carbon Arms -->
        <rect x="-19" y="-3.6" width="38" height="3.2" rx="1.6" fill="#334155" stroke="#94a3b8" stroke-width="0.7" />
        <!-- Brushless Motor Pods & LEDs -->
        <rect x="-20.5" y="-6.6" width="4.8" height="5.4" rx="1.2" fill="url(#sg-chrome-v)" stroke="#1e293b" stroke-width="0.7" />
        <rect x="15.7" y="-6.6" width="4.8" height="5.4" rx="1.2" fill="url(#sg-chrome-v)" stroke="#1e293b" stroke-width="0.7" />
        <circle cx="-18.1" cy="-0.4" r="1.2" fill="#ef4444" class="fx-beacon-glow" />
        <circle cx="18.1" cy="-0.4" r="1.2" fill="#10b981" class="fx-beacon-glow" />
        <!-- Spinning Translucent High-Speed Rotors -->
        <ellipse cx="-18.1" cy="-7.6" rx="11.5" ry="2.2" fill="#38bdf8" fill-opacity="0.52" stroke="#e0f2fe" stroke-width="0.9" class="fx-rotor-spin" />
        <ellipse cx="18.1" cy="-7.6" rx="11.5" ry="2.2" fill="#38bdf8" fill-opacity="0.52" stroke="#e0f2fe" stroke-width="0.9" class="fx-rotor-spin" />
        <!-- Aerodynamic Main Shell & GPS Dome -->
        <path d="M -11 2.2 Q -10.5 -5.8 -4 -6.4 L 4 -6.4 Q 10.5 -5.8 11 2.2 Q 11 4.8 7 4.8 L -7 4.8 Q -11 4.8 -11 2.2 Z"
          fill="${paint}" stroke="#fef3c7" stroke-width="1.0" />
        <line x1="-6" y1="-3.5" x2="6" y2="-3.5" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.1" stroke-linecap="round" />
        <circle cx="0" cy="-7.4" r="2.2" fill="#10b981" stroke="#ffffff" stroke-width="0.7" class="fx-beacon-glow" />
        <!-- Optical Gimbal Camera Sphere -->
        <circle cx="${(dir * 2.5).toFixed(1)}" cy="6.6" r="3.8" fill="#0f172a" stroke="#94a3b8" stroke-width="1.0" />
        <circle cx="${(dir * 3.4).toFixed(1)}" cy="6.2" r="1.9" fill="#0284c7" />
        <circle cx="${(dir * 3.9).toFixed(1)}" cy="5.6" r="0.7" fill="#ffffff" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 6. SCENIC FLOWING RIVER, REALISTIC SPEEDBOAT WITH PILOT & LIFELIKE SEAGULL
  // --------------------------------------------------------------------------
  S.river = function (x, y, w, h) {
    const wy1 = y + h * 0.30;
    const wy2 = y + h * 0.66;
    let wave1 = `M ${x + 8} ${wy1.toFixed(1)}`;
    let wave2 = `M ${x + 14} ${wy2.toFixed(1)}`;
    for (let px = x + 8; px < x + w - 18; px += 24) {
      wave1 += ` q 6 -3.5 12 0 t 12 0`;
      wave2 += ` q 6 3.5 12 0 t 12 0`;
    }
    return `
      <g class="svg-river">
        <!-- Soft Grassy Riverbanks -->
        <rect x="${x - 2}" y="${y - 4.5}" width="${w + 4}" height="6" rx="3" fill="#15803d" fill-opacity="0.58" />
        <rect x="${x - 2}" y="${y + h - 1.5}" width="${w + 4}" height="6" rx="3" fill="#15803d" fill-opacity="0.58" />
        <!-- Deep Gradient River Water -->
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"
          fill="url(#sg-water)" stroke="#0284c7" stroke-width="1.6" />
        <!-- Shimmering Drifting Wave Crests -->
        <path d="${wave1}" fill="none" stroke="#e0f2fe" stroke-opacity="0.76" stroke-width="1.5" class="fx-wave-drift" />
        <path d="${wave2}" fill="none" stroke="#bae6fd" stroke-opacity="0.55" stroke-width="1.3" class="fx-wave-drift" />
      </g>
    `;
  };

  S.speedboat = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#2563eb';
    const paint = paintGrad(col);

    return `
      <g class="svg-speedboat" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Multi-layer Trailing V-Wake & Foaming Spray -->
        <path d="M -18 3.2 Q -29 -0.5 -38 -5.5 M -18 4.4 Q -28 6.0 -37 8.5" fill="none" stroke="#ffffff" stroke-opacity="0.82" stroke-width="2.0" stroke-linecap="round" class="fx-wake-foam" />
        <path d="M -20 3.8 L -34 3.8" stroke="#bae6fd" stroke-opacity="0.65" stroke-width="2.4" stroke-dasharray="4 3" class="fx-wake-foam" />
        <ellipse cx="-20.5" cy="4.0" rx="5.5" ry="2.4" fill="#ffffff" fill-opacity="0.78" class="fx-wake-foam" />
        <!-- Outboard Stern Engine -->
        <path d="M -20.5 -4.8 L -16.2 -4.8 L -16.2 4.5 L -19.5 4.5 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="0.7" />
        <rect x="-20.8" y="-5.2" width="4.8" height="2.4" rx="1" fill="${paint}" />
        <!-- Pilot Silhouette Sitting Inside Cockpit -->
        <circle cx="-1.2" cy="-7.6" r="2.6" fill="url(#sg-skin)" />
        <path d="M -3.8 -8.6 Q -1 -11.4 2.2 -8.4 Z" fill="${paint}" />
        <path d="M -4.2 -2.2 Q -1.5 -5.8 1.5 -2.2 Z" fill="#f8fafc" />
        <!-- Swept Glass Windshield with Reflection -->
        <path d="M -6.8 -2.2 L -2.2 -8.8 L 6.6 -8.8 L 11.4 -2.2 Z" fill="url(#sg-glass)" fill-opacity="0.82" stroke="#0f172a" stroke-width="0.8" />
        <line x1="1.8" y1="-8.1" x2="5.4" y2="-3.0" stroke="#ffffff" stroke-opacity="0.78" stroke-width="1.3" stroke-linecap="round" />
        <!-- Two-Tone Sleek Speedboat Hull -->
        <path d="M -17.5 -2.2 L 10.5 -2.2 L 22.5 -5.4 Q 19.0 4.2 10.2 5.6 L -16.5 5.6 Z"
          fill="#f8fafc" stroke="#334155" stroke-width="0.95" stroke-linejoin="round" />
        <!-- Painted Racing Hull Band & Lower Waterline -->
        <path d="M -17.0 0.2 L 19.6 -1.5 Q 17.2 4.2 10.2 5.6 L -16.5 5.6 Z" fill="${paint}" />
        <line x1="-15.5" y1="0.8" x2="17.5" y2="-0.8" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.0" />
        <!-- Bow Splash Arc -->
        <path d="M 15.5 4.2 Q 21.5 1.2 24.8 4.8" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
      </g>
    `;
  };

  // Lifelike 2D Illustrated Flying Seagull with Multi-Layered Feathered Wings
  S.seagull = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;

    return `
      <g class="svg-seagull" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Graceful Flight Wind Streamlines -->
        <path d="M -18 1.5 Q -26 4 -34 0.5 M -15 -3 Q -23 -2 -29 -5" fill="none" stroke="#fbbf24" stroke-opacity="0.58" stroke-width="1.2" stroke-dasharray="4 3" class="fx-speed-streak" />
        <!-- Far Wing (Shaded Depth + Animated Flap) -->
        <g class="fx-wing-flap">
          <path d="M -1 -1.5 Q -4 -14.5 -16 -14.8 Q -13 -8.5 -9.5 -4.5 Q -5 -1.5 -1 0 Z"
            fill="url(#sg-bird-wing)" stroke="#475569" stroke-width="0.8" />
          <path d="M -11 -12.8 L -16 -14.8 L -14 -10.8 Z" fill="#1e293b" />
        </g>
        <!-- Fanned White Tail Feathers with Dark Band -->
        <path d="M -10 0.6 L -19.5 -2.2 L -18.2 1.2 L -19.0 3.8 L -9.5 2.4 Z" fill="#f8fafc" stroke="#64748b" stroke-width="0.75" />
        <line x1="-17.5" y1="-0.8" x2="-17.2" y2="2.6" stroke="#334155" stroke-width="1.2" />
        <!-- Streamlined Plump Seagull Body & Soft Shaded Belly -->
        <path d="M -11.5 1.2 Q -6 -4.0 3.5 -3.6 Q 9.2 -3.2 11.2 -0.6 Q 11.8 2.4 6.5 4.2 Q -2 5.6 -11.5 1.2 Z"
          fill="url(#sg-bird-body)" stroke="#475569" stroke-width="0.9" />
        <!-- Tucked Orange Webbed Feet under Tail -->
        <path d="M -8 3.6 L -12.5 5.2" stroke="#f59e0b" stroke-width="1.3" stroke-linecap="round" />
        <!-- Near Feathered Wing with Charcoal Primary Feather Tips (Animated Flap) -->
        <g class="fx-wing-flap">
          <path d="M 1.2 -0.6 Q 4.8 -14.5 -6.8 -18.5 Q -10.5 -14.5 -12.2 -11.5 Q -8.5 -8.5 -9.4 -5.8 Q -6.0 -3.2 -4.2 1.0 Z"
            fill="url(#sg-bird-body)" stroke="#475569" stroke-width="0.9" stroke-linejoin="round" />
          <!-- Slate Wing Covert Mantle -->
          <path d="M 0.2 -2.2 Q 1.5 -11.2 -6.4 -14.6 Q -7.8 -10.2 -4.6 -2.2 Z" fill="#cbd5e1" fill-opacity="0.72" />
          <!-- Black Primary Wingtip Feathers -->
          <path d="M -3.5 -16.8 Q -6.8 -18.5 -10.5 -14.5 L -12.2 -11.5 L -7.6 -10.2 L -6.0 -13.6 Z" fill="#1e293b" />
          <line x1="-8.8" y1="-13.6" x2="-11.8" y2="-11.8" stroke="#ffffff" stroke-width="0.65" />
          <line x1="-7.2" y1="-15.4" x2="-10.2" y2="-13.8" stroke="#ffffff" stroke-width="0.65" />
        </g>
        <!-- Crisp White Head, Bright Eye with Specular Dot & Yellow-Red Hooked Beak -->
        <circle cx="9.8" cy="-1.6" r="3.4" fill="#ffffff" stroke="#475569" stroke-width="0.8" />
        <circle cx="10.8" cy="-2.1" r="1.1" fill="#0f172a" />
        <circle cx="11.1" cy="-2.4" r="0.38" fill="#ffffff" />
        <path d="M 12.8 -2.3 L 19.2 -0.8 Q 18.6 1.0 12.6 0.8 Z" fill="#fbbf24" stroke="#b45309" stroke-width="0.55" />
        <circle cx="16.5" cy="0.1" r="0.85" fill="#ef4444" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 7. RAILWAY BALLAST, SHINKANSEN BULLET TRAIN, REALISTIC 2D HUMANS & RAILCARS
  // --------------------------------------------------------------------------
  S.railTrack = function (x1, y, x2) {
    let ties = '';
    for (let x = x1 + 6; x <= x2 - 6; x += 11) {
      ties += `<rect x="${x - 1.5}" y="${(y - 2).toFixed(1)}" width="3.2" height="8" rx="0.8" fill="#78350f" stroke="#451a03" stroke-width="0.4" />`;
    }
    return `
      <g class="svg-rail-track">
        <!-- Crushed Gravel Ballast Bed -->
        <rect x="${x1}" y="${(y - 1).toFixed(1)}" width="${x2 - x1}" height="8.5" rx="3" fill="#475569" fill-opacity="0.42" />
        ${ties}
        <line x1="${x1}" y1="${y.toFixed(1)}" x2="${x2}" y2="${y.toFixed(1)}" stroke="url(#sg-chrome)" stroke-width="2.5" />
        <line x1="${x1}" y1="${(y + 3.6).toFixed(1)}" x2="${x2}" y2="${(y + 3.6).toFixed(1)}" stroke="#64748b" stroke-width="1.5" />
      </g>
    `;
  };

  S.bulletTrain = function (xBack, yRail, widthPx, opts) {
    const o = opts || {};
    const w = Math.max(48, widthPx);
    const h = o.height || 28;
    const topY = yRail - h - 3;
    const noseLen = Math.min(30, w * 0.24);
    const xFront = xBack + w;
    const bodyEnd = xFront - noseLen;

    let windows = '';
    for (let wx = xBack + 10; wx < bodyEnd - 12; wx += 15.5) {
      windows += `
        <rect x="${wx.toFixed(1)}" y="${(topY + 6.5).toFixed(1)}" width="11" height="7.5" rx="2.2" fill="url(#sg-glass)" stroke="#1e3a8a" stroke-width="0.8" />
        <line x1="${(wx + 2.2).toFixed(1)}" y1="${(topY + 7.4).toFixed(1)}" x2="${(wx + 4.2).toFixed(1)}" y2="${(topY + 13.0).toFixed(1)}" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1" />
      `;
    }
    let wheels = '';
    const bogies = [xBack + 13, xBack + 25, xFront - 30, xFront - 18];
    bogies.forEach(bx => {
      if (bx > xBack + 4 && bx < xFront - 6) {
        wheels += `<circle cx="${bx.toFixed(1)}" cy="${(yRail - 2.6).toFixed(1)}" r="3.1" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.0" />`;
      }
    });

    return `
      <g class="svg-bullet-train">
        <!-- Soft Gradient Headlight Beam -->
        <polygon points="${xFront.toFixed(1)},${(topY + h - 5).toFixed(1)} ${(xFront + 38).toFixed(1)},${(topY + h - 14).toFixed(1)} ${(xFront + 38).toFixed(1)},${(topY + h + 2).toFixed(1)}"
          fill="url(#sg-headlight)" />
        <!-- Speed Lines -->
        <line x1="${(xBack - 4).toFixed(1)}" y1="${(topY + 8).toFixed(1)}" x2="${(xBack - 22).toFixed(1)}" y2="${(topY + 8).toFixed(1)}" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" class="fx-speed-streak" />
        <line x1="${(xBack - 3).toFixed(1)}" y1="${(topY + 17).toFixed(1)}" x2="${(xBack - 16).toFixed(1)}" y2="${(topY + 17).toFixed(1)}" stroke="#38bdf8" stroke-width="1.2" stroke-linecap="round" class="fx-speed-streak" />
        <!-- Roof Pantograph -->
        <path d="M ${(xBack + 22).toFixed(1)} ${topY.toFixed(1)} L ${(xBack + 29).toFixed(1)} ${(topY - 6.5).toFixed(1)} L ${(xBack + 20).toFixed(1)} ${(topY - 10).toFixed(1)} M ${(xBack + 15).toFixed(1)} ${(topY - 10).toFixed(1)} L ${(xBack + 26).toFixed(1)} ${(topY - 10).toFixed(1)}"
          fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" />
        <!-- Metallic Shinkansen Body -->
        <path d="M ${xBack.toFixed(1)} ${(topY + h).toFixed(1)} L ${xBack.toFixed(1)} ${(topY + 4).toFixed(1)} Q ${xBack.toFixed(1)} ${topY.toFixed(1)} ${(xBack + 5).toFixed(1)} ${topY.toFixed(1)}
                 L ${bodyEnd.toFixed(1)} ${topY.toFixed(1)} Q ${(xFront - 5).toFixed(1)} ${(topY + 2).toFixed(1)} ${xFront.toFixed(1)} ${(topY + h - 3.5).toFixed(1)}
                 Q ${xFront.toFixed(1)} ${(topY + h).toFixed(1)} ${(xFront - 4).toFixed(1)} ${(topY + h).toFixed(1)} Z"
          fill="url(#sg-train-hull)" stroke="#1d4ed8" stroke-width="1.4" />
        <!-- Shinkansen Twin Racing Stripes -->
        <line x1="${(xBack + 1.5).toFixed(1)}" y1="${(topY + h - 8.5).toFixed(1)}" x2="${(xFront - 3.5).toFixed(1)}" y2="${(topY + h - 8.5).toFixed(1)}" stroke="#2563eb" stroke-width="3.6" />
        <line x1="${(xBack + 1.5).toFixed(1)}" y1="${(topY + h - 5.2).toFixed(1)}" x2="${(xFront - 2.5).toFixed(1)}" y2="${(topY + h - 5.2).toFixed(1)}" stroke="#38bdf8" stroke-width="1.3" />
        <!-- Sleek Tinted Cockpit Windshield & Bright LED Lamp -->
        <path d="M ${(bodyEnd + 1).toFixed(1)} ${(topY + 4.8).toFixed(1)} Q ${(xFront - 9).toFixed(1)} ${(topY + 5.8).toFixed(1)} ${(xFront - 5).toFixed(1)} ${(topY + 13.5).toFixed(1)} L ${(bodyEnd + 1).toFixed(1)} ${(topY + 13.5).toFixed(1)} Z"
          fill="#0f172a" stroke="#38bdf8" stroke-width="0.95" />
        <ellipse cx="${(xFront - 3.2).toFixed(1)}" cy="${(topY + h - 5.2).toFixed(1)}" rx="2.4" ry="1.5" fill="#fef08a" stroke="#f59e0b" stroke-width="0.6" />
        ${windows}
        ${wheels}
      </g>
    `;
  };

  // Lifelike 2D Illustrated Running Athlete (Zero stick-figure lines!)
  S.runner = function (cx, yGround, opts) {
    const o = opts || {};
    const col = o.color || '#10b981';
    const paint = paintGrad(col);
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;

    return `
      <g class="svg-runner" transform="translate(${cx.toFixed(1)},${yGround.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Ground Contact Shadow -->
        <ellipse cx="0" cy="0.6" rx="10.5" ry="2.2" fill="rgba(2,6,23,0.40)" />
        <g class="fx-runner-bob">
          <!-- Back Arm (Swinging Forward) -->
          <path d="M 1.2 -20.5 L 6.5 -17.5 L 9.8 -19.5" fill="none" stroke="#d99b66" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Back Leg (Pushing Off) -->
          <path d="M -2.2 -11.5 L -6.8 -6.6 L -11.2 -3.4" fill="none" stroke="#d99b66" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M -13.2 -4.8 L -10.2 -1.2 L -8.6 -2.6 L -11.6 -5.8 Z" fill="#f8fafc" stroke="#334155" stroke-width="0.7" />
          <!-- Athletic Shorts -->
          <path d="M -5.4 -13.8 L 2.2 -13.6 L 3.8 -8.8 L -0.4 -8.4 L -1.8 -10.4 L -5.6 -9.0 Z" fill="#1e293b" stroke="#0f172a" stroke-width="0.6" />
          <!-- Front Leg (Striding Forward with Sneaker) -->
          <path d="M 1.2 -9.4 L 5.8 -6.2 L 7.8 -1.2" fill="none" stroke="url(#sg-skin)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 5.6 -1.8 L 11.4 -1.6 Q 12.2 0 10.6 0.4 L 5.4 0.4 Z" fill="${paint}" stroke="#ffffff" stroke-width="0.75" />
          <!-- Sport Jersey Torso with Chest Stripe -->
          <path d="M -4.2 -13.2 L -1.8 -23.0 Q 1.6 -23.8 4.4 -21.8 L 2.2 -13.2 Z" fill="${paint}" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.8" />
          <line x1="-2.2" y1="-17.8" x2="3.2" y2="-17.2" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.3" />
          <!-- Front Arm (Pumping Back) -->
          <path d="M 0.5 -20.8 L -4.4 -16.8 L -1.0 -14.2" fill="none" stroke="url(#sg-skin)" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Head, Hair / Sport Cap & Expressive Profile -->
          <circle cx="3.2" cy="-26.8" r="4.0" fill="url(#sg-skin)" stroke="#9a3412" stroke-width="0.45" />
          <path d="M -0.8 -27.8 Q 1.6 -32.2 6.8 -29.2 L 8.6 -28.6 L 6.2 -27.6 Q 2.2 -28.0 -0.2 -26.2 Z" fill="#1e293b" />
          <path d="M 0.2 -28.6 Q 3.4 -31.8 6.8 -29.2 L 9.2 -28.5 L 5.5 -28.2 Z" fill="${paint}" />
          <circle cx="5.2" cy="-26.9" r="0.75" fill="#0f172a" />
        </g>
      </g>
    `;
  };

  // Distinct 2D Character Builder (sprinter / student / adult / elder) for 411-4 & People Problems
  S.person = function (cx, yGround, opts) {
    const o = opts || {};
    const role = o.role || 'student';
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const shirt = o.color || (role === 'sprinter' ? '#10b981' : (role === 'student' ? '#38bdf8' : (role === 'adult' ? '#f59e0b' : '#a855f7')));
    const paint = paintGrad(shirt);
    const hair = role === 'elder' ? '#e2e8f0' : (role === 'adult' ? '#451a03' : '#1e293b');
    const pants = role === 'sprinter' ? '#0f172a' : (role === 'elder' ? '#475569' : '#1e3a8a');

    return `
      <g class="svg-person" transform="translate(${cx.toFixed(1)},${yGround.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <ellipse cx="0" cy="0.6" rx="8.5" ry="2.0" fill="rgba(2,6,23,0.38)" />
        ${role === 'student' ? `
          <!-- School Backpack -->
          <rect x="-8.6" y="-21.5" width="5.2" height="10.2" rx="2.2" fill="#f59e0b" stroke="#78350f" stroke-width="0.8" />
        ` : ''}
        <!-- Legs & Shoes -->
        <rect x="-4.4" y="-11.2" width="3.8" height="10.2" rx="1.6" fill="${pants}" />
        <rect x="0.8" y="-11.2" width="3.8" height="10.2" rx="1.6" fill="${pants}" />
        <ellipse cx="-2.0" cy="-0.4" rx="3.2" ry="1.6" fill="#f8fafc" stroke="#334155" stroke-width="0.6" />
        <ellipse cx="3.2" cy="-0.4" rx="3.2" ry="1.6" fill="#f8fafc" stroke="#334155" stroke-width="0.6" />
        <!-- Torso / Shirt / Jacket -->
        <path d="M -5.4 -10.8 L -4.6 -22.2 Q 0 -23.6 4.6 -22.2 L 5.4 -10.8 Z" fill="${paint}" stroke="#ffffff" stroke-opacity="0.6" stroke-width="0.8" />
        <!-- Arms -->
        <path d="M -4.2 -20.5 L -6.8 -13.2" stroke="${paint}" stroke-width="2.6" stroke-linecap="round" />
        <path d="M 4.2 -20.5 L 7.4 -14.2" stroke="${paint}" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="7.6" cy="-13.6" r="1.4" fill="url(#sg-skin)" />
        ${role === 'elder' ? `
          <!-- Wooden Walking Cane -->
          <path d="M 7.8 -13.6 Q 9.5 -15.5 11.2 -13.2 L 10.6 0.4" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" />
        ` : ''}
        <!-- Head, Hair & Friendly Face -->
        <circle cx="0" cy="-27.2" r="4.5" fill="url(#sg-skin)" stroke="#9a3412" stroke-width="0.45" />
        <path d="M -4.6 -27.5 Q -4.4 -32.8 0.4 -32.6 Q 4.8 -32.4 4.8 -27.8 Q 2.2 -29.8 -1.2 -29.2 Q -3.2 -28.8 -4.6 -27.5 Z" fill="${hair}" />
        ${role === 'sprinter' ? `<line x1="-4.2" y1="-29.0" x2="4.2" y2="-29.0" stroke="#fde047" stroke-width="1.4" />` : ''}
        ${role === 'elder' ? `<circle cx="1.6" cy="-27.2" r="1.35" fill="none" stroke="#cbd5e1" stroke-width="0.7" />` : ''}
        <circle cx="1.8" cy="-27.3" r="0.75" fill="#0f172a" />
        <path d="M 0.2 -25.1 Q 1.6 -24.2 2.8 -25.2" fill="none" stroke="#7c2d12" stroke-width="0.75" stroke-linecap="round" />
      </g>
    `;
  };

  S.railCar = function (x, yRail, w, h, num, col) {
    const c = col || '#38bdf8';
    const paint = paintGrad(c);
    const topY = yRail - h - 3;
    return `
      <g class="svg-rail-car">
        <line x1="${(x - 3.5).toFixed(1)}" y1="${(topY + h - 4).toFixed(1)}" x2="${(x + w + 3.5).toFixed(1)}" y2="${(topY + h - 4).toFixed(1)}" stroke="#94a3b8" stroke-width="2.6" />
        <!-- Roof & Shaded Freight/Passenger Carriage -->
        <rect x="${(x + 1.5).toFixed(1)}" y="${(topY - 2).toFixed(1)}" width="${(w - 3).toFixed(1)}" height="3" rx="1.5" fill="url(#sg-chrome)" />
        <rect x="${x.toFixed(1)}" y="${topY.toFixed(1)}" width="${w}" height="${h}" rx="3.5" fill="${paint}" fill-opacity="0.88" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.1" />
        <rect x="${(x + 3.2).toFixed(1)}" y="${(topY + 3).toFixed(1)}" width="6.2" height="5.2" rx="1.2" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.6" />
        <rect x="${(x + w - 9.4).toFixed(1)}" y="${(topY + 3).toFixed(1)}" width="6.2" height="5.2" rx="1.2" fill="url(#sg-glass)" stroke="#0f172a" stroke-width="0.6" />
        <circle cx="${(x + 6.8).toFixed(1)}" cy="${(yRail - 2.2).toFixed(1)}" r="2.9" fill="#1e293b" stroke="url(#sg-chrome)" stroke-width="1.1" />
        <circle cx="${(x + w - 6.8).toFixed(1)}" cy="${(yRail - 2.2).toFixed(1)}" r="2.9" fill="#1e293b" stroke="url(#sg-chrome)" stroke-width="1.1" />
        <text x="${(x + w / 2).toFixed(1)}" y="${(topY + h - 3.2).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="900" fill="#ffffff">${num}</text>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 8. LUSH PASTURE MEADOW (Fence, Flowers) & LIFELIKE HOLSTEIN DAIRY COW (115-2)
  // --------------------------------------------------------------------------
  S.grassPatch = function (x, y, w, opts) {
    const o = opts || {};
    const fresh = !!o.fresh;
    const baseCol = fresh ? '#10b981' : '#ca8a04';
    const blade1 = fresh ? '#34d399' : '#84cc16';
    const blade2 = fresh ? '#059669' : '#65a30d';

    let fence = '';
    for (let fx = x + 10; fx <= x + w - 10; fx += 34) {
      fence += `<rect x="${fx - 1.5}" y="${y - 19}" width="3" height="19" rx="1" fill="#d6d3d1" fill-opacity="0.34" />`;
    }
    fence += `<line x1="${x + 4}" y1="${y - 14}" x2="${x + w - 4}" y2="${y - 14}" stroke="#d6d3d1" stroke-opacity="0.30" stroke-width="2" />`;
    fence += `<line x1="${x + 4}" y1="${y - 8}" x2="${x + w - 4}" y2="${y - 8}" stroke="#d6d3d1" stroke-opacity="0.26" stroke-width="1.8" />`;

    let blades = '';
    for (let px = x + 6; px <= x + w - 6; px += 10) {
      blades += `<path d="M ${px} ${y} Q ${px - 2.5} ${y - 8} ${px - 4.5} ${y - 13} M ${px + 3} ${y} Q ${px + 5.5} ${y - 9.5} ${px + 7.5} ${y - 14}"
        fill="none" stroke="${blade1}" stroke-width="1.65" stroke-linecap="round" class="fx-grass-sway" />`;
      if ((px - x) % 30 === 6) {
        blades += `<circle cx="${px + 2}" cy="${y - 11.5}" r="1.9" fill="#ffffff" /><circle cx="${px + 2}" cy="${y - 11.5}" r="0.85" fill="#facc15" />`;
      }
    }
    return `
      <g class="svg-meadow">
        ${fence}
        <path d="M ${x} ${y + 1} Q ${x + w * 0.25} ${y - 5} ${x + w * 0.5} ${y} T ${x + w} ${y + 1} L ${x + w} ${y + 4} L ${x} ${y + 4} Z" fill="${blade2}" fill-opacity="0.45" />
        <line x1="${x}" y1="${y + 1}" x2="${x + w}" y2="${y + 1}" stroke="${baseCol}" stroke-width="3" stroke-linecap="round" />
        ${blades}
      </g>
    `;
  };

  S.cow = function (cx, yGround, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;

    return `
      <g class="svg-cow" transform="translate(${cx.toFixed(1)},${yGround.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Ground Shadow -->
        <ellipse cx="0" cy="0.8" rx="20" ry="2.8" fill="rgba(2,6,23,0.34)" />
        <!-- Swishing Tail with Black Tuft -->
        <g class="fx-tail-swish">
          <path d="M -18.5 -20 Q -25 -15 -23 -8.5" fill="none" stroke="#475569" stroke-width="1.6" stroke-linecap="round" />
          <path d="M -23 -9.2 Q -25.2 -6 -22.5 -4.6 Q -20.2 -6.2 -22.2 -9.2 Z" fill="#1e293b" />
        </g>
        <!-- Back Pair of Legs & Dark Hooves -->
        <rect x="-15" y="-11" width="3.6" height="10.5" rx="1.4" fill="#cbd5e1" stroke="#475569" stroke-width="0.7" />
        <rect x="6.5" y="-11" width="3.6" height="10.5" rx="1.4" fill="#cbd5e1" stroke="#475569" stroke-width="0.7" />
        <rect x="-15" y="-2.4" width="3.6" height="2.4" rx="0.8" fill="#1e293b" />
        <rect x="6.5" y="-2.4" width="3.6" height="2.4" rx="0.8" fill="#1e293b" />
        <!-- Pink Dairy Udder -->
        <ellipse cx="-4.2" cy="-10.0" rx="5.2" ry="3.0" fill="#fda4af" stroke="#f43f5e" stroke-width="0.65" />
        <!-- Front Pair of Legs & Dark Hooves -->
        <rect x="-10" y="-11" width="3.8" height="11" rx="1.4" fill="#f8fafc" stroke="#475569" stroke-width="0.75" />
        <rect x="11.2" y="-11" width="3.8" height="11" rx="1.4" fill="#f8fafc" stroke="#475569" stroke-width="0.75" />
        <rect x="-10" y="-2.2" width="3.8" height="2.4" rx="0.8" fill="#0f172a" />
        <rect x="11.2" y="-2.2" width="3.8" height="2.4" rx="0.8" fill="#0f172a" />
        <!-- Organic Curved Dairy Cow Torso -->
        <path d="M -18.5 -16.5 Q -19.2 -25.2 -10 -25.4 Q 1 -25.0 13.5 -24.2 Q 18.5 -23.5 17.8 -16.2 Q 17.2 -10.2 10.5 -10.0 L -11.5 -10.0 Q -18.2 -10.2 -18.5 -16.5 Z"
          fill="url(#sg-bird-body)" stroke="#334155" stroke-width="1.15" />
        <!-- Organic Holstein Black Spots -->
        <path d="M -13.5 -24.8 Q -5.5 -25.2 -3.8 -19.5 Q -5.8 -14.2 -13.2 -16.2 Q -16.2 -20.2 -13.5 -24.8 Z" fill="#1e293b" />
        <path d="M 2.5 -24.4 Q 10.2 -24.2 9.8 -17.5 Q 5.2 -14.8 1.5 -18.8 Z" fill="#1e293b" />
        <ellipse cx="-2.2" cy="-12.6" rx="3.4" ry="2.0" fill="#1e293b" />
        <!-- Animated Grazing Head, Ivory Horns, Collar & Brass Cowbell -->
        <g class="fx-cow-graze">
          <!-- Leather Neck Strap & Brass Bell -->
          <line x1="12.5" y1="-22.2" x2="15.8" y2="-12.5" stroke="#b45309" stroke-width="2.1" />
          <path d="M 14.0 -12.6 L 17.6 -12.6 L 18.6 -8.8 L 13.0 -8.8 Z" fill="url(#sg-brass)" stroke="#78350f" stroke-width="0.6" />
          <circle cx="15.8" cy="-8.4" r="1.0" fill="#78350f" />
          <!-- Head Profile Leaning Down -->
          <path d="M 13.5 -22.5 L 23.2 -19.2 L 25.5 -9.5 L 17.2 -8.2 L 13.2 -14.8 Z"
            fill="#ffffff" stroke="#334155" stroke-width="1.1" stroke-linejoin="round" />
          <!-- Dark Forehead Patch, Ear & Curved Ivory Horns -->
          <path d="M 14.5 -22.2 L 20.5 -20.2 L 19.2 -16.5 L 14.5 -18.2 Z" fill="#1e293b" />
          <path d="M 16.5 -22.2 Q 15.8 -26.8 19.5 -26.2 M 21.0 -20.8 Q 23.2 -25.2 25.4 -23.5" fill="none" stroke="#fef3c7" stroke-width="1.9" stroke-linecap="round" />
          <ellipse cx="14.2" cy="-19.5" rx="3.2" ry="1.6" transform="rotate(-18,14.2,-19.5)" fill="#1e293b" />
          <!-- Expressive Eye with Specular Sparkle -->
          <circle cx="20.4" cy="-16.2" r="1.5" fill="#0f172a" />
          <circle cx="20.8" cy="-16.6" r="0.48" fill="#ffffff" />
          <!-- Soft Pink Muzzle with Nostrils & Smile -->
          <ellipse cx="22.0" cy="-9.0" rx="4.4" ry="2.8" fill="#fda4af" stroke="#e11d48" stroke-width="0.6" />
          <ellipse cx="20.5" cy="-9.2" rx="0.85" ry="0.6" fill="#881337" />
          <ellipse cx="23.4" cy="-9.0" rx="0.85" ry="0.6" fill="#881337" />
        </g>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 9. LIT GLASS AQUARIUM & IRIDESCENT FAN-TAIL GUPPY FISH (107-3)
  // --------------------------------------------------------------------------
  S.guppy = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const bodyCol = o.color || '#f97316';
    const tailCol = o.tailColor || '#fde047';
    return `
      <g class="svg-guppy" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <g class="fx-fish-swim">
          <!-- Flowing Fan Tail Fin -->
          <path d="M -3.5 0 Q -8.5 -5.8 -12.2 -4.8 Q -10.5 0 -12.2 4.8 Q -8.5 5.8 -3.5 0 Z" fill="${tailCol}" stroke="${bodyCol}" stroke-width="0.55" />
          <!-- Dorsal & Ventral Fins -->
          <path d="M -2.2 -2.6 Q 1.2 -6.2 4.2 -2.4 Z" fill="${tailCol}" fill-opacity="0.85" />
          <path d="M -1.5 2.4 Q 1.2 4.8 3.2 2.4 Z" fill="${tailCol}" fill-opacity="0.8" />
          <!-- Shaded Iridescent Body -->
          <ellipse cx="1.2" cy="0" rx="5.8" ry="3.2" fill="${bodyCol}" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.6" />
          <ellipse cx="1.8" cy="1.1" rx="3.8" ry="1.3" fill="#ffffff" fill-opacity="0.32" />
          <!-- Bright Eye -->
          <circle cx="4.5" cy="-0.6" r="1.05" fill="#ffffff" />
          <circle cx="4.8" cy="-0.6" r="0.62" fill="#0f172a" />
        </g>
      </g>
    `;
  };

  S.miniAquarium = function (x, y, w, h, fishColors) {
    const cols = fishColors || ['#f97316', '#ec4899', '#10b981'];
    return `
      <g class="svg-aquarium">
        <!-- Outer Glass Tank Frame & Top LED Light Hood -->
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="rgba(14,165,233,0.14)" stroke="#38bdf8" stroke-width="1.6" />
        <rect x="${x + 5}" y="${y - 2}" width="${w - 10}" height="3.2" rx="1.5" fill="#334155" stroke="#94a3b8" stroke-width="0.6" />
        <!-- Water Volume with Top Glow -->
        <rect x="${x + 2}" y="${y + 5}" width="${w - 4}" height="${h - 7}" rx="3.5" fill="url(#sg-water)" />
        <line x1="${x + 4}" y1="${y + 5.5}" x2="${x + w - 4}" y2="${y + 5.5}" stroke="#e0f2fe" stroke-opacity="0.72" stroke-width="1.1" />
        <!-- Multi-tone Gravel Pebbles & Swaying Seaweed -->
        <rect x="${x + 2}" y="${y + h - 5.2}" width="${w - 4}" height="3.6" rx="1.5" fill="#d97706" fill-opacity="0.55" />
        <circle cx="${x + 14}" cy="${y + h - 3.6}" r="1.4" fill="#fde68a" />
        <circle cx="${x + 24}" cy="${y + h - 3.4}" r="1.2" fill="#cbd5e1" />
        <circle cx="${x + 34}" cy="${y + h - 3.8}" r="1.5" fill="#fcd34d" />
        <path d="M ${x + 8} ${y + h - 4.5} Q ${x + 5} ${y + h - 13} ${x + 9} ${y + h - 19} M ${x + 10} ${y + h - 5} Q ${x + 14} ${y + h - 12} ${x + 12} ${y + h - 17}"
          fill="none" stroke="#34d399" stroke-width="1.6" stroke-linecap="round" class="fx-grass-sway" />
        <!-- Rising Air Bubbles -->
        <circle cx="${x + w - 7}" cy="${y + h - 8}" r="1.5" fill="#e0f2fe" class="fx-bubble-rise" />
        <circle cx="${x + w - 11}" cy="${y + h - 6}" r="1.1" fill="#e0f2fe" class="fx-bubble-rise-d2" />
        <!-- Swimming Guppies -->
        ${S.guppy(x + w * 0.42, y + h * 0.44, { scale: 0.84, dir: 1, color: cols[0], tailColor: '#fde047' })}
        ${S.guppy(x + w * 0.70, y + h * 0.67, { scale: 0.72, dir: -1, color: cols[1] || '#a855f7', tailColor: '#fda4af' })}
        <!-- Glass Front Specular Highlight -->
        <line x1="${x + 4.5}" y1="${y + 8}" x2="${x + 4.5}" y2="${y + h - 7}" stroke="#ffffff" stroke-opacity="0.38" stroke-width="1.5" stroke-linecap="round" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 10. GLOSSY 2D ARTICULATED ANT, LADYBUG, TREE FROG & GRASSHOPPER
  // --------------------------------------------------------------------------
  S.ant = function (cx, cy, angleDeg, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const col = o.color || '#dc2626';
    const dark = '#7f1d1d';
    return `
      <g class="svg-ant" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${(angleDeg || 0).toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- 6 Jointed Insect Legs -->
        <path d="M -1.5 -2 L -4 -8.2 L -7.5 -9.8 M -1.5 2 L -4 8.2 L -7.5 9.8" fill="none" stroke="${dark}" stroke-width="1.2" stroke-linecap="round" />
        <path d="M 1.5 -2 L 1.8 -8.6 L 0 -10.8 M 1.5 2 L 1.8 8.6 L 0 10.8" fill="none" stroke="${dark}" stroke-width="1.2" stroke-linecap="round" />
        <path d="M 4.2 -1.8 L 7.2 -7.8 L 10.2 -9.0 M 4.2 1.8 L 7.2 7.8 L 10.2 9.0" fill="none" stroke="${dark}" stroke-width="1.2" stroke-linecap="round" />
        <!-- Glossy Segmented Gaster, Thorax & Head -->
        <ellipse cx="-7.2" cy="0" rx="5.2" ry="3.6" fill="url(#sg-paint-red)" stroke="#ffffff" stroke-width="0.65" />
        <ellipse cx="-8.0" cy="-1.2" rx="2.5" ry="1.0" fill="#ffffff" fill-opacity="0.45" />
        <ellipse cx="0.8" cy="0" rx="3.4" ry="2.3" fill="${col}" stroke="#ffffff" stroke-width="0.6" />
        <circle cx="6.8" cy="0" r="2.9" fill="url(#sg-paint-red)" stroke="#ffffff" stroke-width="0.65" />
        <circle cx="7.8" cy="-1.2" r="0.7" fill="#0f172a" />
        <circle cx="7.8" cy="1.2" r="0.7" fill="#0f172a" />
        <!-- Mandibles & Swept Antennae -->
        <path d="M 9.2 -1.1 L 12.6 -3.8 L 14.8 -2.8 M 9.2 1.1 L 12.6 3.8 L 14.8 2.8" fill="none" stroke="${dark}" stroke-width="1.05" stroke-linecap="round" />
      </g>
    `;
  };

  S.ladybug = function (cx, cy, angleDeg, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const ripple = o.ripple !== false;
    return `
      <g class="svg-ladybug" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        ${ripple ? `<circle cx="0" cy="0" r="14" fill="none" stroke="#f59e0b" stroke-width="1.6" class="fx-ripple-ring" />` : ''}
        <g transform="rotate(${(angleDeg || 0).toFixed(1)})">
          <line x1="-8.5" y1="-6.5" x2="8.5" y2="6.5" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round" />
          <line x1="-8.5" y1="6.5" x2="8.5" y2="-6.5" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round" />
          <line x1="0" y1="-10.2" x2="0" y2="10.2" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round" />
          <path d="M 7.5 -2.5 Q 12.2 -5.2 13.4 -3.2 M 7.5 2.5 Q 12.2 5.2 13.4 3.2" fill="none" stroke="#0f172a" stroke-width="1.15" stroke-linecap="round" />
          <circle cx="6.8" cy="0" r="4.1" fill="#0f172a" stroke="#475569" stroke-width="0.6" />
          <circle cx="8.2" cy="-1.6" r="1.05" fill="#ffffff" />
          <circle cx="8.2" cy="1.6" r="1.05" fill="#ffffff" />
          <!-- Glossy Radial-Shaded Red Elytra Shell -->
          <ellipse cx="-1" cy="0" rx="8.4" ry="7.2" fill="url(#sg-ladybug-shell)" stroke="#ffffff" stroke-width="1.0" />
          <line x1="-9.2" y1="0" x2="7.0" y2="0" stroke="#0f172a" stroke-width="1.15" />
          <!-- Curved Gloss Reflection -->
          <path d="M -5.8 -4.2 Q -1 -6.2 3.8 -4.0" fill="none" stroke="#ffffff" stroke-opacity="0.62" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="-3.6" cy="-3.2" r="1.5" fill="#0f172a" />
          <circle cx="-3.6" cy="3.2" r="1.5" fill="#0f172a" />
          <circle cx="2.0" cy="-3.1" r="1.35" fill="#0f172a" />
          <circle cx="2.0" cy="3.1" r="1.35" fill="#0f172a" />
          <circle cx="-6.6" cy="0" r="1.3" fill="#0f172a" />
        </g>
      </g>
    `;
  };

  S.frog = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    return `
      <g class="svg-frog" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <circle cx="0" cy="1" r="15" fill="none" stroke="#10b981" stroke-width="1.6" class="fx-ripple-ring" />
        <!-- Webbed Hind Jumping Legs -->
        <ellipse cx="-8.2" cy="3.4" rx="4.0" ry="6.0" transform="rotate(-26,-8.2,3.4)" fill="#059669" stroke="#ecfdf5" stroke-width="0.7" />
        <ellipse cx="8.2" cy="3.4" rx="4.0" ry="6.0" transform="rotate(26,8.2,3.4)" fill="#059669" stroke="#ecfdf5" stroke-width="0.7" />
        <path d="M -11.5 8.5 L -14.2 10.2 M -10.2 9.0 L -11.2 11.2 M 11.5 8.5 L 14.2 10.2 M 10.2 9.0 L 11.2 11.2" stroke="#047857" stroke-width="1.3" stroke-linecap="round" />
        <!-- Shaded Green Tree Frog Body & Cream Belly -->
        <ellipse cx="0" cy="1.2" rx="7.8" ry="6.8" fill="url(#sg-frog-skin)" stroke="#ffffff" stroke-width="0.95" />
        <ellipse cx="0" cy="3.0" rx="5.0" ry="3.6" fill="#d1fae5" />
        <!-- Bulging Golden Eyes with Horizontal Pupils & Highlight -->
        <circle cx="-4.6" cy="-5.5" r="2.9" fill="#10b981" stroke="#ffffff" stroke-width="0.7" />
        <circle cx="4.6" cy="-5.5" r="2.9" fill="#10b981" stroke="#ffffff" stroke-width="0.7" />
        <circle cx="-4.6" cy="-5.5" r="1.9" fill="#fde047" />
        <circle cx="4.6" cy="-5.5" r="1.9" fill="#fde047" />
        <ellipse cx="-4.6" cy="-5.5" rx="1.15" ry="0.75" fill="#0f172a" />
        <ellipse cx="4.6" cy="-5.5" rx="1.15" ry="0.75" fill="#0f172a" />
        <circle cx="-4.1" cy="-6.0" r="0.42" fill="#ffffff" />
        <circle cx="5.1" cy="-6.0" r="0.42" fill="#ffffff" />
        <!-- Rosy Cheeks & Cheerful Smile -->
        <circle cx="-4.8" cy="-0.4" r="1.1" fill="#fda4af" fill-opacity="0.65" />
        <circle cx="4.8" cy="-0.4" r="1.1" fill="#fda4af" fill-opacity="0.65" />
        <path d="M -3.8 -1.0 Q 0 1.4 3.8 -1.0" fill="none" stroke="#064e3b" stroke-width="1.2" stroke-linecap="round" />
      </g>
    `;
  };

  S.grasshopper = function (cx, yLine, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    return `
      <g class="svg-grasshopper" transform="translate(${cx.toFixed(1)},${yLine.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <ellipse cx="0" cy="0" rx="12" ry="3.2" fill="none" stroke="#10b981" stroke-width="1.3" class="fx-ripple-ring" />
        <!-- Powerful Springing Hind Femur & Serrated Tibia -->
        <path d="M -2 -6.5 L -11 -18.5 L -14.2 -1.2" fill="none" stroke="#059669" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -2 -6.5 L -11 -18.5" fill="none" stroke="#a7f3d0" stroke-width="1.2" stroke-linecap="round" />
        <path d="M 5.2 -5.2 L 7.8 -1 M 1.2 -5.2 L 2.2 -1" fill="none" stroke="#047857" stroke-width="1.5" stroke-linecap="round" />
        <!-- Shaded Leaf-Green Wing Sheath & Veins -->
        <ellipse cx="-2.2" cy="-7.6" rx="11.5" ry="3.8" transform="rotate(-7,-2.2,-7.6)" fill="url(#sg-frog-skin)" stroke="#ecfdf5" stroke-width="0.9" />
        <line x1="-10" y1="-6.8" x2="5" y2="-8.6" stroke="#d1fae5" stroke-opacity="0.7" stroke-width="0.8" />
        <!-- Head, Compound Eye & Swept Antennae -->
        <circle cx="9.4" cy="-9.6" r="3.6" fill="#34d399" stroke="#065f46" stroke-width="0.9" />
        <ellipse cx="10.4" cy="-10.2" rx="1.4" ry="1.8" fill="#0f172a" />
        <circle cx="10.8" cy="-10.7" r="0.45" fill="#ffffff" />
        <path d="M 11.8 -12.0 Q 16.5 -17.5 21 -16 M 12.2 -10.8 Q 17.5 -13.5 21.5 -11.8" fill="none" stroke="#10b981" stroke-width="1.15" stroke-linecap="round" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 11. LASER EMITTER TURRET, BEVELED MIRROR ROOM & ANIMATED PHOTON BEAM (205)
  // --------------------------------------------------------------------------
  S.mirrorFrame = function (x, y, w, h) {
    return `
      <g class="svg-mirror-room">
        <rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="${(w + 8).toFixed(1)}" height="${(h + 8).toFixed(1)}" rx="6"
          fill="none" stroke="url(#sg-chrome)" stroke-opacity="0.65" stroke-width="5.5" />
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"
          fill="var(--card)" stroke="#38bdf8" stroke-width="2.2" />
        <line x1="${(x + 8).toFixed(1)}" y1="${(y + 18).toFixed(1)}" x2="${(x + 20).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#bae6fd" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round" />
        <line x1="${(x + 14).toFixed(1)}" y1="${(y + 20).toFixed(1)}" x2="${(x + 24).toFixed(1)}" y2="${(y + 10).toFixed(1)}" stroke="#bae6fd" stroke-opacity="0.32" stroke-width="1.2" stroke-linecap="round" />
        <line x1="${(x + w - 22).toFixed(1)}" y1="${(y + h - 8).toFixed(1)}" x2="${(x + w - 8).toFixed(1)}" y2="${(y + h - 22).toFixed(1)}" stroke="#bae6fd" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round" />
      </g>
    `;
  };

  S.laserBeam = function (ptsStr, color) {
    const c = color || '#10b981';
    return `
      <g class="svg-laser-beam">
        <polyline points="${ptsStr}" fill="none" stroke="${c}" stroke-opacity="0.25" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="${ptsStr}" fill="none" stroke="${c}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="${ptsStr}" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="fx-laser-beam" />
      </g>
    `;
  };

  S.laserTurret = function (x, y, angleDeg) {
    return `
      <g class="svg-laser-turret" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(angleDeg || -45).toFixed(1)})">
        <circle cx="0" cy="0" r="7.0" fill="url(#sg-chrome-v)" stroke="#cbd5e1" stroke-width="1.2" />
        <rect x="0" y="-3.6" width="13.5" height="7.2" rx="2.2" fill="url(#sg-chrome-v)" stroke="#e2e8f0" stroke-width="0.9" />
        <line x1="4.8" y1="-3.6" x2="4.8" y2="3.6" stroke="#38bdf8" stroke-width="1.2" />
        <line x1="8.6" y1="-3.6" x2="8.6" y2="3.6" stroke="#38bdf8" stroke-width="1.2" />
        <circle cx="13.5" cy="0" r="2.8" fill="#fef08a" stroke="#10b981" stroke-width="1.1" />
      </g>
    `;
  };

  S.spark = function (x, y, label) {
    return `
      <g class="svg-spark" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
        <polygon points="0,-8 2.0,-2.0 8,0 2.0,2.0 0,8 -2.0,2.0 -8,0 -2.0,-2.0"
          fill="#fef08a" stroke="#f59e0b" stroke-width="0.85" class="fx-spark-burst" />
        ${label ? `<text x="9" y="-5" font-size="11.5" font-weight="900" fill="#f59e0b">${label}</text>` : ''}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 12. METALLIC CHROME WATER FAUCETS & GRADUATED LAB GLASS BEAKERS (115-4, 203)
  // --------------------------------------------------------------------------
  S.faucet = function (x, y, opts) {
    const o = opts || {};
    const open = !!o.open;
    const waterY = o.waterY !== undefined ? o.waterY : y + 48;
    const col = o.color || '#38bdf8';
    const lbl = o.label || '';

    return `
      <g class="svg-faucet">
        ${open && waterY > y + 10 ? `
          <!-- Translucent Pouring Water Jet with Sparkling Splash Droplets -->
          <line x1="${x.toFixed(1)}" y1="${(y + 10).toFixed(1)}" x2="${x.toFixed(1)}" y2="${waterY.toFixed(1)}"
            stroke="#38bdf8" stroke-opacity="0.48" stroke-width="5.6" stroke-linecap="round" />
          <line x1="${x.toFixed(1)}" y1="${(y + 10).toFixed(1)}" x2="${x.toFixed(1)}" y2="${waterY.toFixed(1)}"
            stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round" class="fx-water-stream" />
          <path d="M ${(x - 6).toFixed(1)} ${(waterY - 1).toFixed(1)} Q ${(x - 4).toFixed(1)} ${(waterY - 7).toFixed(1)} ${(x - 2).toFixed(1)} ${(waterY - 2).toFixed(1)} M ${(x + 2).toFixed(1)} ${(waterY - 2).toFixed(1)} Q ${(x + 4).toFixed(1)} ${(waterY - 7).toFixed(1)} ${(x + 6).toFixed(1)} ${(waterY - 1).toFixed(1)}"
            fill="none" stroke="#bae6fd" stroke-width="1.3" stroke-linecap="round" class="fx-spark-burst" />
        ` : ''}
        <!-- Wall Flange Collar -->
        <rect x="${(x - 14.5).toFixed(1)}" y="${(y - 6.8).toFixed(1)}" width="4.0" height="11.2" rx="1.2" fill="url(#sg-chrome-v)" stroke="#475569" stroke-width="0.8" />
        <!-- Valve Stem & Color-Coded T-Handle -->
        <rect x="${(x - 2.2).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="4.4" height="7" rx="1" fill="url(#sg-chrome)" />
        <rect x="${(x - 8.5).toFixed(1)}" y="${(y - 13.5).toFixed(1)}" width="17" height="3.8" rx="1.9" fill="${paintGrad(col)}" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.65" />
        <!-- Polished Chrome Gooseneck Body & Aerator Nozzle -->
        <path d="M ${(x - 11).toFixed(1)} ${(y - 4.4).toFixed(1)} L ${(x + 2.4).toFixed(1)} ${(y - 4.4).toFixed(1)} Q ${(x + 5.6).toFixed(1)} ${(y - 4.4).toFixed(1)} ${(x + 4.4).toFixed(1)} ${(y + 8.2).toFixed(1)}
                 L ${(x - 4.4).toFixed(1)} ${(y + 8.2).toFixed(1)} L ${(x - 4.4).toFixed(1)} ${(y + 2.2).toFixed(1)} L ${(x - 11).toFixed(1)} ${(y + 2.2).toFixed(1)} Z"
          fill="url(#sg-chrome)" stroke="#475569" stroke-width="1.05" stroke-linejoin="round" />
        <rect x="${(x - 5.0).toFixed(1)}" y="${(y + 7.6).toFixed(1)}" width="10.0" height="3.0" rx="1.2" fill="#475569" stroke="#cbd5e1" stroke-width="0.6" />
        ${lbl ? `<text x="${x.toFixed(1)}" y="${(y - 18).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="900" fill="${col}">${lbl}</text>` : ''}
      </g>
    `;
  };

  S.beaker = function (x, y, w, h, fillRatio, opts) {
    const o = opts || {};
    const ratio = Math.max(0, Math.min(0.95, fillRatio || 0));
    const liqH = ratio * (h - 8);
    const liqY = y + h - 3 - liqH;
    const col = o.color || '#3b82f6';
    const subRatio = Math.max(0, Math.min(ratio, o.subRatio || 0));
    const subH = subRatio * (h - 8);
    const subY = y + h - 3 - subH;

    let ticks = '';
    for (let k = 1; k <= 4; k++) {
      const ty = y + h - 4 - (k / 5) * (h - 10);
      ticks += `<line x1="${(x + w - (k % 2 === 0 ? 12 : 8)).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(x + w - 3).toFixed(1)}" y2="${ty.toFixed(1)}" stroke="var(--muted)" stroke-opacity="0.78" stroke-width="1.15" />`;
    }

    return `
      <g class="svg-beaker">
        <!-- Translucent Glass Tint -->
        <rect x="${(x + 1).toFixed(1)}" y="${(y + 2).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="${(h - 3).toFixed(1)}" rx="7" fill="rgba(186,230,253,0.08)" />
        ${o.pourColor ? `
          <line x1="${(x + w * 0.5).toFixed(1)}" y1="${(y - 10).toFixed(1)}" x2="${(x + w * 0.5).toFixed(1)}" y2="${liqY.toFixed(1)}"
            stroke="${o.pourColor}" stroke-width="4.2" stroke-linecap="round" class="fx-water-stream" />
          <ellipse cx="${(x + w * 0.5).toFixed(1)}" cy="${liqY.toFixed(1)}" rx="10" ry="2.8"
            fill="none" stroke="${o.pourColor}" stroke-width="1.4" class="fx-ripple-ring" />
        ` : ''}
        ${liqH > 1 ? `
          <rect x="${(x + 3).toFixed(1)}" y="${liqY.toFixed(1)}" width="${(w - 6).toFixed(1)}" height="${liqH.toFixed(1)}" rx="5"
            fill="${col}" fill-opacity="${o.fillOpacity || 0.38}" />
          <ellipse cx="${(x + w / 2).toFixed(1)}" cy="${liqY.toFixed(1)}" rx="${((w - 6) / 2).toFixed(1)}" ry="3.5"
            fill="${col}" fill-opacity="0.58" stroke="#e0f2fe" stroke-opacity="0.82" stroke-width="1" />
          <path d="M ${(x + 12).toFixed(1)} ${liqY.toFixed(1)} Q ${(x + w * 0.35).toFixed(1)} ${(liqY - 2.2).toFixed(1)} ${(x + w * 0.5).toFixed(1)} ${liqY.toFixed(1)} T ${(x + w - 12).toFixed(1)} ${liqY.toFixed(1)}"
            fill="none" stroke="#e0f2fe" stroke-opacity="0.65" stroke-width="1.2" class="fx-wave-drift" />
        ` : ''}
        ${subH > 1 ? `
          <rect x="${(x + 3).toFixed(1)}" y="${subY.toFixed(1)}" width="${(w - 6).toFixed(1)}" height="${subH.toFixed(1)}" rx="5"
            fill="${o.subColor || '#10b981'}" fill-opacity="0.52" />
        ` : ''}
        ${liqH > 14 ? `
          <circle cx="${(x + w * 0.30).toFixed(1)}" cy="${(y + h - 9).toFixed(1)}" r="2.1" fill="#e0f2fe" class="fx-bubble-rise" />
          <circle cx="${(x + w * 0.54).toFixed(1)}" cy="${(y + h - 13).toFixed(1)}" r="1.4" fill="#bae6fd" class="fx-bubble-rise-d2" />
          <circle cx="${(x + w * 0.72).toFixed(1)}" cy="${(y + h - 7).toFixed(1)}" r="1.8" fill="#e0f2fe" class="fx-bubble-rise-d2" />
        ` : ''}
        <!-- Borosilicate Glass Spout, Thick Base & Dual Specular Highlights -->
        <path d="M ${(x - 4.5).toFixed(1)} ${y.toFixed(1)} L ${x.toFixed(1)} ${(y + 4).toFixed(1)} L ${x.toFixed(1)} ${(y + h - 7).toFixed(1)}
                 Q ${x.toFixed(1)} ${(y + h).toFixed(1)} ${(x + 7).toFixed(1)} ${(y + h).toFixed(1)}
                 L ${(x + w - 7).toFixed(1)} ${(y + h).toFixed(1)}
                 Q ${(x + w).toFixed(1)} ${(y + h).toFixed(1)} ${(x + w).toFixed(1)} ${(y + h - 7).toFixed(1)}
                 L ${(x + w).toFixed(1)} ${(y + 3).toFixed(1)} L ${(x + w + 3.5).toFixed(1)} ${y.toFixed(1)}"
          fill="none" stroke="var(--fg)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="${(x + 6.5).toFixed(1)}" y1="${(y + 9).toFixed(1)}" x2="${(x + 6.5).toFixed(1)}" y2="${(y + h - 9).toFixed(1)}"
          stroke="#ffffff" stroke-opacity="0.46" stroke-width="2.4" stroke-linecap="round" />
        <line x1="${(x + 11.5).toFixed(1)}" y1="${(y + 13).toFixed(1)}" x2="${(x + 11.5).toFixed(1)}" y2="${(y + h - 14).toFixed(1)}"
          stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.2" stroke-linecap="round" />
        ${ticks}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 13. ORNATE BRASS BALANCE SCALE, BRASS CALIBRATION WEIGHTS & 3D COINS
  // --------------------------------------------------------------------------
  S.coin3D = function (cx, cy, r, opts) {
    const o = opts || {};
    const col = o.color || '#f59e0b';
    const isSil = col.toLowerCase().includes('94a3') || col.toLowerCase().includes('cbd5');
    const face = isSil ? 'url(#sg-silver)' : (col === '#f59e0b' ? 'url(#sg-gold)' : paintGrad(col));
    const rim = o.rim || (isSil ? '#f8fafc' : '#fef08a');
    const txt = o.text !== undefined ? o.text : '';
    return `
      <g class="svg-coin-3d" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <ellipse cx="0" cy="2.6" rx="${r}" ry="${(r * 0.94).toFixed(1)}" fill="#78350f" fill-opacity="0.65" />
        <circle cx="0" cy="0" r="${r}" fill="${face}" fill-opacity="${o.fillOpacity || 0.94}" stroke="${rim}" stroke-width="1.6" />
        <circle cx="0" cy="0" r="${(r * 0.76).toFixed(1)}" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="2.4 1.8" />
        <path d="M ${(-r * 0.52).toFixed(1)} ${(-r * 0.35).toFixed(1)} Q ${(-r * 0.25).toFixed(1)} ${(-r * 0.65).toFixed(1)} ${(r * 0.12).toFixed(1)} ${(-r * 0.62).toFixed(1)}"
          fill="none" stroke="#ffffff" stroke-opacity="0.78" stroke-width="1.5" stroke-linecap="round" />
        ${txt !== '' ? `<text x="0" y="${(r * 0.33).toFixed(1)}" text-anchor="middle" font-size="${Math.max(10, r * 0.78).toFixed(1)}" font-weight="900" fill="#ffffff">${txt}</text>` : ''}
      </g>
    `;
  };

  S.coinDisc3D = function (x, y, w, h, isSilver) {
    const body = isSilver ? 'url(#sg-silver)' : 'url(#sg-brass)';
    const top = isSilver ? '#ffffff' : '#fef08a';
    const stroke = isSilver ? '#e2e8f0' : '#fef3c7';
    return `
      <g class="svg-coin-disc">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="${Math.min(3.5, h * 0.4).toFixed(1)}"
          fill="${body}" stroke="${stroke}" stroke-width="0.85" />
        <rect x="${(x + 1.5).toFixed(1)}" y="${(y + 0.7).toFixed(1)}" width="${Math.max(2, w - 3).toFixed(1)}" height="${Math.min(2.2, h * 0.32).toFixed(1)}" rx="1"
          fill="${top}" fill-opacity="0.72" />
      </g>
    `;
  };

  S.brassWeight = function (x, y, w, h, topTag, massTxt, subTxt, opts) {
    const o = opts || {};
    const active = !!o.active;
    const col = o.color || (active ? '#10b981' : '#64748b');
    const bg = o.bg || (active ? 'rgba(16,185,129,0.24)' : 'var(--card)');
    const knobFill = active ? 'url(#sg-brass)' : 'url(#sg-chrome)';
    const cx = x + w / 2;

    return `
      <g class="svg-brass-weight">
        <!-- Turned Brass Lifting Knob & Collar -->
        <ellipse cx="${cx.toFixed(1)}" cy="${(y + 4).toFixed(1)}" rx="9.5" ry="3.6" fill="${knobFill}" stroke="${col}" stroke-width="1.2" />
        <rect x="${(cx - 4.8).toFixed(1)}" y="${(y + 5.6).toFixed(1)}" width="9.6" height="4.8" fill="${knobFill}" />
        <!-- Beveled Cylindrical Calibration Weight Body -->
        <rect x="${x.toFixed(1)}" y="${(y + 9.5).toFixed(1)}" width="${w}" height="${(h - 9.5).toFixed(1)}" rx="8"
          fill="${bg}" stroke="${col}" stroke-width="${active ? 2.3 : 1.35}" />
        <!-- Cylindrical Metallic Luster Band -->
        <rect x="${(x + 4.5).toFixed(1)}" y="${(y + 12).toFixed(1)}" width="4.5" height="${(h - 15).toFixed(1)}" rx="2"
          fill="#ffffff" fill-opacity="${active ? 0.24 : 0.12}" />
        ${topTag ? `<text x="${cx.toFixed(1)}" y="${(y + 24).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--muted)">${topTag}</text>` : ''}
        <text x="${cx.toFixed(1)}" y="${(y + (topTag ? 43 : 35)).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${active ? col : 'var(--fg)'}">${massTxt}</text>
        ${subTxt ? `<text x="${cx.toFixed(1)}" y="${(y + h - 7).toFixed(1)}" text-anchor="middle" font-size="11.2" font-weight="850" fill="${active ? '#d97706' : 'var(--muted)'}">${subTxt}</text>` : ''}
      </g>
    `;
  };

  S.balanceScale = function (cx, baseY, armHalf, tiltDeg, leftLabel, rightLabel, offLabel, opts) {
    const o = opts || {};
    const rad = (tiltDeg * Math.PI) / 180;
    const pivotY = baseY - (o.pillarH || 68);
    const lx = cx - armHalf * Math.cos(rad), ly = pivotY + armHalf * Math.sin(rad);
    const rx = cx + armHalf * Math.cos(rad), ry = pivotY - armHalf * Math.sin(rad);
    const panW = o.panW || 74;
    const needleX = cx + 17 * Math.sin(rad), needleY = pivotY - 17 * Math.cos(rad);

    return `
      <g class="svg-balance-scale">
        <!-- Carved Walnut Plinth & Polished Brass Column -->
        <polygon points="${cx - 18},${baseY} ${cx + 18},${baseY} ${cx + 5.8},${pivotY} ${cx - 5.8},${pivotY}"
          fill="url(#sg-brass)" fill-opacity="0.86" stroke="#92400e" stroke-width="1.2" />
        <rect x="${cx - 34}" y="${baseY - 3}" width="68" height="5.5" rx="2.5" fill="url(#sg-brass)" stroke="#78350f" stroke-width="0.8" />
        <rect x="${cx - 46}" y="${baseY + 1.5}" width="92" height="7" rx="3" fill="url(#sg-wood)" stroke="#d97706" stroke-width="1" />
        <!-- Engraved Fulcrum Dial & Sharp Pointer Needle -->
        <path d="M ${cx - 14} ${pivotY - 4} A 14 14 0 0 1 ${cx + 14} ${pivotY - 4}" fill="none" stroke="#cbd5e1" stroke-width="1.5" />
        <line x1="${cx}" y1="${pivotY - 17}" x2="${cx}" y2="${pivotY - 13}" stroke="#10b981" stroke-width="1.8" />
        <line x1="${cx}" y1="${pivotY}" x2="${needleX.toFixed(1)}" y2="${needleY.toFixed(1)}" stroke="#fef08a" stroke-width="2.3" stroke-linecap="round" />
        <!-- Sculpted Brass Beam -->
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}"
          stroke="url(#sg-brass)" stroke-width="4.8" stroke-linecap="round" />
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" fill="#fef08a" stroke="#92400e" stroke-width="1" />
        <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="3.5" fill="#fef08a" stroke="#92400e" stroke-width="1" />
        <circle cx="${cx}" cy="${pivotY}" r="6.5" fill="url(#sg-gold)" stroke="#ffffff" stroke-width="1.5" />

        <!-- Left Chains, Deep Brass Pan & Sample -->
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(lx - panW * 0.38).toFixed(1)}" y2="${(ly + 22).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="2.5 1.5" />
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(lx + panW * 0.38).toFixed(1)}" y2="${(ly + 22).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="2.5 1.5" />
        <path d="M ${(lx - panW * 0.48).toFixed(1)} ${(ly + 21).toFixed(1)} Q ${lx.toFixed(1)} ${(ly + 31).toFixed(1)} ${(lx + panW * 0.48).toFixed(1)} ${(ly + 21).toFixed(1)}"
          fill="url(#sg-brass)" fill-opacity="0.72" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round" />
        <rect x="${(lx - panW / 2).toFixed(1)}" y="${(ly + 25).toFixed(1)}" width="${panW}" height="23" rx="6"
          fill="${o.leftFill || 'rgba(56,189,248,0.24)'}" stroke="${o.leftStroke || '#38bdf8'}" stroke-width="1.8" />
        <text x="${lx.toFixed(1)}" y="${(ly + 40.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${leftLabel}</text>

        <!-- Right Chains & Deep Brass Pan -->
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx - panW * 0.38).toFixed(1)}" y2="${(ry + 22).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="2.5 1.5" />
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx + panW * 0.38).toFixed(1)}" y2="${(ry + 22).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="2.5 1.5" />
        <path d="M ${(rx - panW * 0.48).toFixed(1)} ${(ry + 21).toFixed(1)} Q ${rx.toFixed(1)} ${(ry + 31).toFixed(1)} ${(rx + panW * 0.48).toFixed(1)} ${(ry + 21).toFixed(1)}"
          fill="url(#sg-brass)" fill-opacity="0.72" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round" />
        <rect x="${(rx - panW / 2).toFixed(1)}" y="${(ry + 25).toFixed(1)}" width="${panW}" height="23" rx="6"
          fill="${o.rightFill || 'rgba(16,185,129,0.24)'}" stroke="${o.rightStroke || '#10b981'}" stroke-width="1.8" />
        <text x="${rx.toFixed(1)}" y="${(ry + 40.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${rightLabel}</text>

        ${offLabel ? `
          <rect x="${cx - 64}" y="${baseY + 12}" width="128" height="24" rx="7" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="4,3" />
          <text x="${cx}" y="${baseY + 28}" text-anchor="middle" font-size="11.8" font-weight="850" fill="#f59e0b">${offLabel}</text>
        ` : ''}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 14. 3D BEVELED CHOCOLATE, GLASS TUMBLER CUP, STAUNTON KNIGHT, DOMINO & SNEAKER
  // --------------------------------------------------------------------------
  S.chocolateTile = function (x, y, w, h, done, splitEdge) {
    const outerFill = done ? 'url(#sg-paint-green)' : 'url(#sg-choco)';
    const innerFill = done ? '#10b981' : '#92400e';
    const borderCol = splitEdge ? '#fbbf24' : (done ? '#6ee7b7' : '#451a03');
    return `
      <g class="svg-choco-tile">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="3.5"
          fill="${outerFill}" stroke="${borderCol}" stroke-width="1.35" />
        <!-- 4-Sided Molded Chocolate Bevel Facets -->
        <polygon points="${(x + 3.5).toFixed(1)},${(y + 3.2).toFixed(1)} ${(x + w - 3.5).toFixed(1)},${(y + 3.2).toFixed(1)} ${(x + w - 1).toFixed(1)},${(y + 1).toFixed(1)} ${(x + 1).toFixed(1)},${(y + 1).toFixed(1)}" fill="#ffffff" fill-opacity="0.18" />
        <rect x="${(x + 3.6).toFixed(1)}" y="${(y + 3.3).toFixed(1)}" width="${(w - 7.2).toFixed(1)}" height="${(h - 6.6).toFixed(1)}" rx="2"
          fill="${innerFill}" stroke="rgba(255,255,255,0.28)" stroke-width="0.8" />
        <line x1="${(x + 5.2).toFixed(1)}" y1="${(y + 5.0).toFixed(1)}" x2="${(x + w - 7).toFixed(1)}" y2="${(y + 5.0).toFixed(1)}"
          stroke="rgba(254,243,199,0.52)" stroke-width="1.15" stroke-linecap="round" />
      </g>
    `;
  };

  S.glassCup = function (x, y, w, h, isUpsideDown, idx, picked) {
    const col = isUpsideDown ? '#f43f5e' : '#10b981';
    const glassFill = isUpsideDown ? 'rgba(244,63,94,0.22)' : 'rgba(16,185,129,0.22)';
    const cx = x + w / 2;
    const bodyPath = isUpsideDown
      ? `M ${x + 13} ${y + 12} L ${x + w - 13} ${y + 12} L ${x + w - 5} ${y + 68} L ${x + 5} ${y + 68} Z`
      : `M ${x + 5} ${y + 14} L ${x + w - 5} ${y + 14} L ${x + w - 13} ${y + 70} L ${x + 13} ${y + 70} Z`;
    const topRx = isUpsideDown ? (w / 2 - 13) : (w / 2 - 5);
    const botRx = isUpsideDown ? (w / 2 - 5) : (w / 2 - 13);
    const topCy = isUpsideDown ? (y + 12) : (y + 14);
    const botCy = isUpsideDown ? (y + 68) : (y + 70);

    return `
      <g class="svg-glass-cup" data-idx="${idx}" style="cursor:pointer">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"
          fill="${picked ? 'rgba(250,204,21,0.22)' : 'var(--card)'}"
          stroke="${picked ? '#fbbf24' : 'var(--border)'}" stroke-width="${picked ? 2.3 : 1.2}" />
        <!-- Soft Tabletop Contact Shadow -->
        <ellipse cx="${cx}" cy="${botCy + 4.5}" rx="${botRx + 2}" ry="3.2" fill="rgba(2,6,23,0.28)" />
        <path d="${bodyPath}" fill="${glassFill}" stroke="${col}" stroke-width="1.9" stroke-linejoin="round" />
        <!-- Thick Refracting Glass Base -->
        <ellipse cx="${cx}" cy="${isUpsideDown ? topCy + 3 : botCy - 3}" rx="${isUpsideDown ? topRx : botRx}" ry="3.8"
          fill="${col}" fill-opacity="0.46" />
        <ellipse cx="${cx}" cy="${topCy}" rx="${topRx}" ry="3.8" fill="rgba(255,255,255,0.26)" stroke="${col}" stroke-width="1.8" />
        <ellipse cx="${cx}" cy="${botCy}" rx="${botRx}" ry="3.8" fill="none" stroke="${col}" stroke-width="1.6" />
        <!-- Dual Curved Glass Reflections -->
        <line x1="${(cx - 8.5).toFixed(1)}" y1="${topCy + 7}" x2="${(cx - (isUpsideDown ? 11.5 : 6.2)).toFixed(1)}" y2="${botCy - 7}"
          stroke="#ffffff" stroke-opacity="0.72" stroke-width="2.2" stroke-linecap="round" />
        <line x1="${(cx + 9.5).toFixed(1)}" y1="${topCy + 11}" x2="${(cx + (isUpsideDown ? 11.5 : 7.5)).toFixed(1)}" y2="${botCy - 12}"
          stroke="#ffffff" stroke-opacity="0.28" stroke-width="1.2" stroke-linecap="round" />
        <text x="${cx}" y="${y + 47}" text-anchor="middle" font-size="11.2" font-weight="900" fill="var(--fg)">${isUpsideDown ? 'ÚP' : 'NGỬA'}</text>
        <text x="${cx}" y="${y + 94}" text-anchor="middle" font-size="11.2" font-weight="800" fill="${isUpsideDown ? '#fb7185' : '#34d399'}">#${idx + 1} (${isUpsideDown ? '−1' : '+1'})</text>
      </g>
    `;
  };

  S.chessKnight = function (cx, cy, scale, accentCol) {
    const s = scale || 1;
    const fill = accentCol || 'url(#sg-gold)';
    return `
      <g class="svg-chess-knight" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <ellipse cx="0" cy="11.8" rx="10" ry="2.2" fill="rgba(2,6,23,0.42)" />
        <!-- Stepped Turned Wooden/Ivory Pedestal -->
        <rect x="-9.5" y="8" width="19" height="3.8" rx="1.8" fill="${fill}" stroke="#78350f" stroke-width="1.0" />
        <rect x="-7.5" y="6.2" width="15" height="2.4" rx="1" fill="#fef3c7" stroke="#92400e" stroke-width="0.75" />
        <!-- Sculpted Staunton Horse Head, Bridle & Carved Mane -->
        <path d="M -6.5 6.8 L -4.8 0.5 L -8.8 1.4 L -10.2 -2.6 L -3.8 -8.8 L -3.2 -12.8 L 0.8 -9.8 Q 7.2 -9.8 8.0 -2.0 Q 8.4 3.5 6.8 6.8 Z"
          fill="${fill}" stroke="#78350f" stroke-width="1.1" stroke-linejoin="round" />
        <circle cx="-2.4" cy="-5.6" r="1.15" fill="#451a03" />
        <circle cx="-2.1" cy="-5.9" r="0.35" fill="#ffffff" />
        <path d="M 3.6 -7.2 Q 6.2 -2.4 4.6 4.8 M 1.6 -5.2 Q 3.6 -1.5 2.4 4.8" fill="none" stroke="#92400e" stroke-width="1.05" stroke-linecap="round" />
      </g>
    `;
  };

  S.dominoTile = function (x, y, w, h, horiz) {
    const mx = x + w / 2, my = y + h / 2;
    return `
      <g class="svg-domino-tile">
        <rect x="${(x + 1.2).toFixed(1)}" y="${(y + 1.8).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="5" fill="rgba(2,6,23,0.42)" />
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="5"
          fill="url(#sg-paint-green)" stroke="#ecfdf5" stroke-width="1.45" />
        ${horiz
          ? `<line x1="${mx.toFixed(1)}" y1="${(y + 3).toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(y + h - 3).toFixed(1)}" stroke="#fef08a" stroke-width="1.5" />
             <circle cx="${(x + w * 0.25).toFixed(1)}" cy="${my.toFixed(1)}" r="2.1" fill="#ffffff" />
             <circle cx="${(x + w * 0.70).toFixed(1)}" cy="${(my - 3.5).toFixed(1)}" r="1.85" fill="#ffffff" />
             <circle cx="${(x + w * 0.80).toFixed(1)}" cy="${(my + 3.5).toFixed(1)}" r="1.85" fill="#ffffff" />`
          : `<line x1="${(x + 3).toFixed(1)}" y1="${my.toFixed(1)}" x2="${(x + w - 3).toFixed(1)}" y2="${my.toFixed(1)}" stroke="#fef08a" stroke-width="1.5" />
             <circle cx="${mx.toFixed(1)}" cy="${(y + h * 0.25).toFixed(1)}" r="2.1" fill="#ffffff" />
             <circle cx="${(mx - 3.5).toFixed(1)}" cy="${(y + h * 0.70).toFixed(1)}" r="1.85" fill="#ffffff" />
             <circle cx="${(mx + 3.5).toFixed(1)}" cy="${(y + h * 0.80).toFixed(1)}" r="1.85" fill="#ffffff" />`}
      </g>
    `;
  };

  // Detailed High-Top / Low-Top Basketball Sneaker (103-3 Jordan Collection!)
  S.sneaker = function (cx, cy, opts) {
    const o = opts || {};
    const isRed = !!o.isRed;
    const isHigh = !!o.isHigh;
    const both = isRed && isHigh;
    const s = o.scale || 1;
    const mainFill = both ? 'url(#sg-paint-green)' : (isRed ? 'url(#sg-paint-red)' : 'url(#sg-silver)');
    const strokeCol = both ? '#6ee7b7' : (isHigh ? '#38bdf8' : '#64748b');
    const cuffY = isHigh ? -13.5 : -7.2;

    return `
      <g class="svg-sneaker" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- Upper Leather & Ankle Collar -->
        <path d="M -8.5 4.2 L -8.5 ${cuffY} L -1.2 ${cuffY} L 1.6 -4.5 L 7.8 -2.2 Q 10.2 -1.2 10.0 4.2 Z"
          fill="${mainFill}" stroke="${strokeCol}" stroke-width="1.25" stroke-linejoin="round" />
        ${isHigh ? `<line x1="-8.0" y1="-10.2" x2="-1.2" y2="-10.2" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.3" />` : ''}
        <!-- Crisp White Laces & Rubber Midsole -->
        <line x1="-0.2" y1="-5.2" x2="2.6" y2="-4.0" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" />
        <line x1="1.6" y1="-3.2" x2="4.4" y2="-2.2" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" />
        <rect x="-9.2" y="3.8" width="19.6" height="3.2" rx="1.4" fill="#f8fafc" stroke="#334155" stroke-width="0.75" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 15. KNITTED SOCKS, SWIRL GLASS MARBLES, PEBBLES, HATS, WHEELS & LIGHTHOUSE
  // --------------------------------------------------------------------------
  S.sock = function (cx, cy, color, scale) {
    const s = scale || 1;
    const paint = paintGrad(color);
    return `
      <g class="svg-sock" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <path d="M -5.2 -9.5 L 3.4 -9.5 L 3.4 1.0 Q 3.4 4.2 6.5 4.6 L 10.6 5.6 Q 13.2 6.8 12.2 9.8 Q 11.2 12.0 7.2 12.0 L -2.2 12.0 Q -5.8 12.0 -5.8 7.8 Z"
          fill="${paint}" stroke="#ffffff" stroke-opacity="0.82" stroke-width="0.95" stroke-linejoin="round" />
        <!-- Ribbed Elastic Cuff & Twin Athletic Stripes -->
        <rect x="-5.4" y="-9.6" width="9.0" height="3.5" rx="0.9" fill="#ffffff" fill-opacity="0.42" />
        <line x1="-5.2" y1="-4.2" x2="3.2" y2="-4.2" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.1" />
        <line x1="-5.2" y1="-2.2" x2="3.2" y2="-2.2" stroke="#ffffff" stroke-opacity="0.52" stroke-width="0.9" />
        <!-- Reinforced Heel & Toe Cap -->
        <path d="M -5.5 6.5 Q -1.2 6.5 -1.2 11.8 L -3.2 11.8 Q -5.5 11.8 -5.5 8.5 Z" fill="#ffffff" fill-opacity="0.38" />
        <path d="M 8.6 5.2 L 10.6 5.6 Q 13.2 6.8 12.2 9.8 Q 11.4 11.6 8.4 11.8 Q 7.8 8.4 8.6 5.2 Z" fill="#ffffff" fill-opacity="0.34" />
      </g>
    `;
  };

  S.marble = function (cx, cy, r, color) {
    return `
      <g class="svg-marble" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle cx="0" cy="0" r="${r}" fill="${paintGrad(color)}" stroke="#ffffff" stroke-opacity="0.78" stroke-width="1" />
        <!-- Translucent Cat's-Eye Glass Swirl Ribbon -->
        <path d="M ${(-r * 0.56).toFixed(1)} ${(r * 0.34).toFixed(1)} C ${(-r * 0.1).toFixed(1)} ${(-r * 0.45).toFixed(1)}, ${(r * 0.25).toFixed(1)} ${(r * 0.42).toFixed(1)}, ${(r * 0.62).toFixed(1)} ${(-r * 0.26).toFixed(1)}"
          fill="none" stroke="#ffffff" stroke-opacity="0.58" stroke-width="${Math.max(1.8, r * 0.22).toFixed(1)}" stroke-linecap="round" />
        <circle cx="${(-r * 0.34).toFixed(1)}" cy="${(-r * 0.36).toFixed(1)}" r="${(r * 0.26).toFixed(1)}" fill="#ffffff" fill-opacity="0.92" />
        <circle cx="${(r * 0.28).toFixed(1)}" cy="${(r * 0.34).toFixed(1)}" r="${(r * 0.11).toFixed(1)}" fill="#ffffff" fill-opacity="0.52" />
      </g>
    `;
  };

  S.pebble = function (cx, cy, rx, ry, color) {
    return `
      <g class="svg-pebble" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <ellipse cx="0.6" cy="1.6" rx="${rx}" ry="${ry}" fill="rgba(2,6,23,0.38)" />
        <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${color || '#94a3b8'}" stroke="#e2e8f0" stroke-opacity="0.65" stroke-width="0.9" />
        <ellipse cx="${(-rx * 0.26).toFixed(1)}" cy="${(-ry * 0.28).toFixed(1)}" rx="${(rx * 0.38).toFixed(1)}" ry="${(ry * 0.26).toFixed(1)}" fill="#ffffff" fill-opacity="0.44" />
      </g>
    `;
  };

  S.hat = function (cx, cy, scale, matched, label) {
    const s = scale || 1;
    const body = matched ? 'url(#sg-paint-green)' : 'url(#sg-chrome-v)';
    const band = matched ? '#fef08a' : '#38bdf8';
    return `
      <g class="svg-hat" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <ellipse cx="0" cy="6.4" rx="14.5" ry="3.8" fill="rgba(2,6,23,0.34)" />
        <ellipse cx="0" cy="5.5" rx="14.2" ry="3.6" fill="${body}" stroke="#e2e8f0" stroke-width="0.9" />
        <path d="M -8.8 5 L -7.0 -5.6 Q 0 -8.2 7.0 -5.6 L 8.8 5 Z" fill="${body}" stroke="#e2e8f0" stroke-width="0.9" />
        <rect x="-8.2" y="1.6" width="16.4" height="2.9" rx="0.8" fill="${band}" />
        ${label !== undefined ? `<text x="0" y="0.6" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">${label}</text>` : ''}
      </g>
    `;
  };

  S.spokedWheel = function (cx, cy, r, color) {
    const col = color || '#3b82f6';
    let spokes = '';
    for (let k = 0; k < 10; k++) {
      const a = (k * Math.PI) / 5;
      const x2 = (r * 0.85 * Math.cos(a)).toFixed(1), y2 = (r * 0.85 * Math.sin(a)).toFixed(1);
      spokes += `<line x1="0" y1="0" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-opacity="0.62" stroke-width="${Math.max(1.0, r * 0.028).toFixed(2)}" />`;
    }
    return `
      <g class="svg-spoked-wheel" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <!-- Rubber Tire Tread & Metallic Rim -->
        <circle r="${r.toFixed(1)}" fill="${col}" fill-opacity="0.10" stroke="#1e293b" stroke-width="${Math.max(3.0, r * 0.088).toFixed(2)}" />
        <circle r="${(r * 0.94).toFixed(1)}" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="4 3" />
        <circle r="${(r * 0.88).toFixed(1)}" fill="none" stroke="${col}" stroke-width="2.1" />
        ${spokes}
        <circle r="${Math.max(4.0, r * 0.13).toFixed(1)}" fill="url(#sg-chrome)" stroke="${col}" stroke-width="1.4" />
        <circle r="${Math.max(1.6, r * 0.055).toFixed(1)}" fill="#0f172a" />
      </g>
    `;
  };

  S.steelBall = function (cx, cy, r, color) {
    const useEmerald = !color || color === '#10b981';
    return `
      <g class="svg-steel-ball" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle r="${r.toFixed(1)}" fill="${useEmerald ? 'url(#sg-steel-ball)' : paintGrad(color)}" stroke="#ecfdf5" stroke-width="1.3" />
        <ellipse cx="${(-r * 0.30).toFixed(1)}" cy="${(-r * 0.32).toFixed(1)}" rx="${Math.max(1.5, r * 0.30).toFixed(1)}" ry="${Math.max(1.0, r * 0.20).toFixed(1)}" transform="rotate(-32,${(-r * 0.30).toFixed(1)},${(-r * 0.32).toFixed(1)})" fill="#ffffff" fill-opacity="0.92" />
      </g>
    `;
  };

  S.beaconTower = function (cx, yBase, lit, color, label) {
    const col = color || '#10b981';
    return `
      <g class="svg-beacon" transform="translate(${cx.toFixed(1)},${yBase.toFixed(1)})">
        ${lit ? `
          <polygon points="0,-26 -28,-40 -28,-14" fill="url(#sg-headlight-l)" class="fx-beacon-glow" />
          <polygon points="0,-26 28,-40 28,-14" fill="url(#sg-headlight)" class="fx-beacon-glow" />
        ` : ''}
        <!-- Striped Lighthouse Tower & Lantern Gallery -->
        <rect x="-10" y="-2.5" width="20" height="3.5" rx="1.2" fill="#334155" />
        <polygon points="-7.5,-2 7.5,-2 4.6,-22 -4.6,-22" fill="#f8fafc" stroke="#475569" stroke-width="0.95" />
        <polygon points="-6.5,-8 6.5,-8 5.8,-13.5 -5.8,-13.5" fill="#ef4444" />
        <polygon points="-5.2,-17.5 5.2,-17.5 4.6,-21.8 -4.6,-21.8" fill="#ef4444" />
        <rect x="-6.4" y="-23.2" width="12.8" height="2.2" rx="1" fill="#334155" />
        <circle cx="0" cy="-26.5" r="4.6" fill="${lit ? col : '#334155'}" stroke="#ffffff" stroke-width="1.1" />
        <polygon points="-5.2,-29.8 5.2,-29.8 0,-34.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.7" />
        ${label ? `<text x="0" y="14" text-anchor="middle" font-size="10.8" font-weight="850" fill="${lit ? col : 'var(--muted)'}">${label}</text>` : ''}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 16. EXPANDED V21 2D SPRITES: CONE, BOOKSHOP, CANDY, LAMP, MEDAL, PROBE, KNIGHT
  // --------------------------------------------------------------------------
  S.trafficCone = function (cx, cy, scale) {
    const s = scale || 1;
    return `
      <g class="svg-traffic-cone" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})" pointer-events="none">
        <ellipse cx="0" cy="8.5" rx="10.5" ry="2.6" fill="rgba(2,6,23,0.38)" />
        <rect x="-10" y="6" width="20" height="3.2" rx="1.2" fill="#ea580c" stroke="#9a3412" stroke-width="0.8" />
        <polygon points="-7.2,6.2 7.2,6.2 2.4,-9.5 -2.4,-9.5" fill="#f97316" stroke="#c2410c" stroke-width="0.85" stroke-linejoin="round" />
        <polygon points="-5.3,0.8 5.3,0.8 4.2,-2.6 -4.2,-2.6" fill="#f8fafc" />
        <polygon points="-3.4,-4.8 3.4,-4.8 2.6,-7.4 -2.6,-7.4" fill="#f8fafc" />
      </g>
    `;
  };

  S.bookShop = function (cx, cy, scale) {
    const s = scale || 1;
    return `
      <g class="svg-bookshop" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})" pointer-events="none">
        <rect x="-11" y="-5" width="22" height="14" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
        <!-- Striped Awning Roof -->
        <polygon points="-13,-5 13,-5 10,-12 -10,-12" fill="#ef4444" stroke="#991b1b" stroke-width="0.8" />
        <polygon points="-7,-5 -2,-5 -1.5,-12 -5.5,-12" fill="#ffffff" />
        <polygon points="2,-5 7,-5 5.5,-12 1.5,-12" fill="#ffffff" />
        <!-- Door & Open Book Sign -->
        <rect x="-3.2" y="0.5" width="6.4" height="8.5" rx="1" fill="url(#sg-wood)" />
        <rect x="-9.2" y="-2.2" width="4.4" height="5" rx="0.8" fill="url(#sg-glass)" stroke="#0284c7" stroke-width="0.6" />
        <rect x="4.8" y="-2.2" width="4.4" height="5" rx="0.8" fill="url(#sg-glass)" stroke="#0284c7" stroke-width="0.6" />
      </g>
    `;
  };

  S.bookStack = function (cx, cy, scale) {
    const s = scale || 1;
    return `
      <g class="svg-book-stack" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <ellipse cx="0" cy="8.2" rx="14" ry="2.4" fill="rgba(2,6,23,0.34)" />
        <rect x="-12" y="2.5" width="24" height="5.2" rx="1.5" fill="url(#sg-paint-blue)" stroke="#1e3a8a" stroke-width="0.7" />
        <rect x="-10" y="3.5" width="20.5" height="3.2" rx="0.8" fill="#fef3c7" />
        <rect x="-11" y="-2.8" width="23" height="5.2" rx="1.5" fill="url(#sg-paint-green)" stroke="#064e3b" stroke-width="0.7" />
        <rect x="-9" y="-1.8" width="19.5" height="3.2" rx="0.8" fill="#f8fafc" />
        <rect x="-12.5" y="-8.0" width="23.5" height="5.2" rx="1.5" fill="url(#sg-paint-red)" stroke="#7f1d1d" stroke-width="0.7" />
        <rect x="-10.5" y="-7.0" width="20" height="3.2" rx="0.8" fill="#fef9c3" />
      </g>
    `;
  };

  S.candy = function (cx, cy, color, scale) {
    const s = scale || 1;
    const paint = paintGrad(color || '#f59e0b');
    return `
      <g class="svg-candy" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- Twisted Foil Wrapper Ends -->
        <polygon points="-8,0 -15,-5.5 -13.5,0 -15,5.5" fill="${paint}" stroke="#ffffff" stroke-opacity="0.7" stroke-width="0.7" />
        <polygon points="8,0 15,-5.5 13.5,0 15,5.5" fill="${paint}" stroke="#ffffff" stroke-opacity="0.7" stroke-width="0.7" />
        <!-- Glossy Bonbon Center with Swirl Stripe -->
        <ellipse cx="0" cy="0" rx="9.2" ry="6.8" fill="${paint}" stroke="#ffffff" stroke-opacity="0.85" stroke-width="0.95" />
        <path d="M -3.5 -6.2 Q 0 0 -2.5 6.2 M 2.5 -6.2 Q 5.5 0 3.2 6.2" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.3" />
        <ellipse cx="-2.8" cy="-2.6" rx="3.0" ry="1.3" fill="#ffffff" fill-opacity="0.72" />
      </g>
    `;
  };

  S.streetLamp = function (cx, yBase, lit, scale, num) {
    const s = scale || 1;
    return `
      <g class="svg-street-lamp" transform="translate(${cx.toFixed(1)},${yBase.toFixed(1)}) scale(${s.toFixed(3)})">
        ${lit ? `
          <polygon points="0,-29 -13,-4 13,-4" fill="#fde047" fill-opacity="0.24" class="fx-beacon-glow" />
          <circle cx="0" cy="-31" r="9.5" fill="#fef08a" fill-opacity="0.34" class="fx-beacon-glow" />
        ` : ''}
        <rect x="-5.5" y="-3" width="11" height="3.2" rx="1.2" fill="#475569" />
        <rect x="-1.6" y="-27" width="3.2" height="24" fill="url(#sg-chrome-v)" />
        <!-- Classic Lantern Head -->
        <polygon points="-5.8,-27 5.8,-27 4.2,-35 -4.2,-35" fill="${lit ? '#fef08a' : 'rgba(148,163,184,0.22)'}" stroke="${lit ? '#f59e0b' : '#64748b'}" stroke-width="1.1" />
        <polygon points="-7,-35 7,-35 0,-39.5" fill="#334155" stroke="#94a3b8" stroke-width="0.7" />
        ${num !== undefined ? `<text x="0" y="10.5" text-anchor="middle" font-size="10.2" font-weight="850" fill="${lit ? '#fbbf24' : 'var(--muted)'}">${num}</text>` : ''}
      </g>
    `;
  };

  S.medalBadge = function (cx, cy, color, num, active, scale) {
    const s = scale || 1;
    const paint = active ? paintGrad(color || '#f59e0b') : 'url(#sg-chrome-v)';
    return `
      <g class="svg-medal-badge" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- Twin Ribbon Tails -->
        <polygon points="-5,6 -9,16 -4.5,13.5 -1,16 -1,6" fill="${active ? '#ef4444' : '#475569'}" />
        <polygon points="5,6 9,16 4.5,13.5 1,16 1,6" fill="${active ? '#dc2626' : '#334155'}" />
        <!-- Enamel Medal Rosette & Star -->
        <circle cx="0" cy="0" r="10.5" fill="${paint}" stroke="${active ? '#fef08a' : '#94a3b8'}" stroke-width="1.5" />
        <polygon points="0,-6.5 1.8,-2.2 6.4,-1.8 2.8,1.2 3.9,5.8 0,3.3 -3.9,5.8 -2.8,1.2 -6.4,-1.8 -1.8,-2.2"
          fill="${active ? '#fef08a' : '#cbd5e1'}" />
        ${num !== undefined ? `<text x="0" y="2.8" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">${num}</text>` : ''}
      </g>
    `;
  };

  S.spaceProbe = function (cx, cy, scale) {
    const s = scale || 1;
    return `
      <g class="svg-space-probe" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- Twin Blue Photovoltaic Solar Wings -->
        <rect x="-32" y="-5.5" width="19" height="11" rx="1.5" fill="url(#sg-paint-blue)" stroke="#bae6fd" stroke-width="0.9" />
        <line x1="-25.6" y1="-5.5" x2="-25.6" y2="5.5" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="0.7" />
        <line x1="-19.3" y1="-5.5" x2="-19.3" y2="5.5" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="0.7" />
        <line x1="-32" y1="0" x2="-13" y2="0" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="0.7" />

        <rect x="13" y="-5.5" width="19" height="11" rx="1.5" fill="url(#sg-paint-blue)" stroke="#bae6fd" stroke-width="0.9" />
        <line x1="19.3" y1="-5.5" x2="19.3" y2="5.5" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="0.7" />
        <line x1="25.6" y1="-5.5" x2="25.6" y2="5.5" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="0.7" />
        <line x1="13" y1="0" x2="32" y2="0" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="0.7" />

        <!-- Gold-Foil Bus & High-Gain Dish Antenna -->
        <line x1="-13" y1="0" x2="13" y2="0" stroke="#cbd5e1" stroke-width="2" />
        <rect x="-8" y="-7.5" width="16" height="15" rx="3" fill="url(#sg-brass)" stroke="#fef08a" stroke-width="1" />
        <path d="M -9 7.5 Q 0 15 9 7.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1" />
        <line x1="0" y1="11" x2="0" y2="16.5" stroke="#38bdf8" stroke-width="1.4" />
        <circle cx="0" cy="17" r="1.8" fill="#38bdf8" class="fx-beacon-glow" />
        <!-- Radio Telemetry Waves -->
        <path d="M -6 21 Q 0 25 6 21 M -10 25 Q 0 30 10 25" fill="none" stroke="#38bdf8" stroke-opacity="0.75" stroke-width="1.2" stroke-linecap="round" class="fx-beacon-glow" />
      </g>
    `;
  };

  S.knightAvatar = function (cx, cy, isKnight, ok, scale) {
    const s = scale || 1;
    return `
      <g class="svg-knight-avatar" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <circle cx="0" cy="0" r="24"
          fill="${isKnight ? 'rgba(16,185,129,0.24)' : 'rgba(245,158,11,0.20)'}"
          stroke="${ok ? (isKnight ? '#10b981' : '#f59e0b') : '#f43f5e'}" stroke-width="${ok ? 2.4 : 3.2}" />
        ${isKnight ? `
          <!-- Silver Knight Plumed Helmet -->
          <path d="M -4 -17 Q 0 -24 7 -19 Q 4 -15 0 -15 Z" fill="#ef4444" />
          <path d="M -9 -4 Q -9 -15 0 -15 Q 9 -15 9 -4 L 8 6 Q 0 9 -8 6 Z" fill="url(#sg-silver)" stroke="#334155" stroke-width="1" />
          <rect x="-6" y="-5" width="12" height="3.2" rx="1.2" fill="#0f172a" />
          <line x1="0" y1="-11" x2="0" y2="6.5" stroke="#475569" stroke-width="1.1" />
        ` : `
          <!-- Trickster Knave Hood & Domino Mask -->
          <path d="M -9 -3 Q -9 -14 0 -14 Q 9 -14 11 -18 Q 11 -9 9 -3 Z" fill="url(#sg-paint-amber)" stroke="#78350f" stroke-width="0.9" />
          <circle cx="11.2" cy="-18.2" r="1.8" fill="#fef08a" />
          <circle cx="0" cy="-1" r="7.5" fill="url(#sg-skin)" stroke="#9a3412" stroke-width="0.6" />
          <path d="M -7 -3.5 Q -3.5 -5.5 0 -3 Q 3.5 -5.5 7 -3.5 L 6.5 0 Q 3.5 1 0 -0.8 Q -3.5 1 -6.5 0 Z" fill="#1e293b" />
          <circle cx="-3.4" cy="-2.0" r="1.0" fill="#fef08a" />
          <circle cx="3.4" cy="-2.0" r="1.0" fill="#fef08a" />
          <path d="M -2.6 3.2 Q 0.5 4.8 3.4 2.4" fill="none" stroke="#7c2d12" stroke-width="1" stroke-linecap="round" />
        `}
      </g>
    `;
  };
})();
