/* ==========================================================================
   V19 — LIFELIKE PHYSICAL-OBJECT VECTOR SPRITE & CONTEXTUAL MOTION FX LIBRARY
   Pure inline SVG vector illustrations (zero external URLs, zero broken emojis)
   Engineered for high contrast across Dark Aurora, Light Sapphire & Ocean themes.
   ========================================================================== */

(function () {
  const S = (window.SVG_SPRITES = window.SVG_SPRITES || {});

  // --------------------------------------------------------------------------
  // 1. SCHOOL LOCKER CABINET (3D Swung-Open Door, Louver Vents, Lit Interior)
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
      ? (amber ? 'rgba(245,158,11,0.30)' : 'rgba(16,185,129,0.28)')
      : 'var(--card)';
    const doorStroke = selected ? '#8b5cf6' : (open ? accent : (justTouched ? '#38bdf8' : 'var(--border-bright)'));
    const sw = selected ? 2.6 : (open ? 1.9 : 1.15);

    // 3D perspective swung-open door leaf protruding on left hinge when open
    const openDoorLeaf = open ? `
      <polygon points="0,0.8 -4.4,3.2 -4.4,${(h - 1.2).toFixed(1)} 0,${(h - 0.8).toFixed(1)}"
        fill="${amber ? '#d97706' : '#059669'}" fill-opacity="0.88"
        stroke="${amber ? '#fde68a' : '#a7f3d0'}" stroke-width="0.95" stroke-linejoin="round" />
      <line x1="-3.3" y1="5.4" x2="-1.1" y2="4.4" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.8" />
      <line x1="-3.3" y1="7.6" x2="-1.1" y2="6.6" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.8" />
    ` : '';

    // Interior shelf & mini textbook silhouettes when open; louver vents & chrome latch when closed
    const details = open ? `
      <rect x="2.2" y="2.2" width="${(w - 4.4).toFixed(1)}" height="2.4" rx="1" fill="${amber ? '#fde68a' : '#6ee7b7'}" fill-opacity="0.55" />
      <line x1="2.5" y1="${(h - 4.8).toFixed(1)}" x2="${(w - 2.5).toFixed(1)}" y2="${(h - 4.8).toFixed(1)}" stroke="${accent}" stroke-opacity="0.55" stroke-width="1" />
      <rect x="4.0" y="${(h - 11.2).toFixed(1)}" width="3.1" height="6.2" rx="0.7" fill="${amber ? '#fbbf24' : '#34d399'}" fill-opacity="0.78" />
      <rect x="7.6" y="${(h - 9.8).toFixed(1)}" width="2.8" height="4.8" rx="0.7" fill="#38bdf8" fill-opacity="0.75" />
    ` : `
      <line x1="4.2" y1="4.2" x2="11.2" y2="4.2" stroke="var(--muted)" stroke-opacity="0.65" stroke-width="1.05" stroke-linecap="round" />
      <line x1="4.2" y1="6.4" x2="11.2" y2="6.4" stroke="var(--muted)" stroke-opacity="0.65" stroke-width="1.05" stroke-linecap="round" />
      <line x1="4.2" y1="8.6" x2="11.2" y2="8.6" stroke="var(--muted)" stroke-opacity="0.65" stroke-width="1.05" stroke-linecap="round" />
      <rect x="${(w - 5.2).toFixed(1)}" y="${(h * 0.36).toFixed(1)}" width="2.1" height="6.4" rx="1" fill="var(--muted)" fill-opacity="0.72" />
    `;

    const pulseHalo = justTouched
      ? `<rect x="-1.5" y="-1.5" width="${(w + 3).toFixed(1)}" height="${(h + 3).toFixed(1)}" rx="5" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-opacity="0.7" />`
      : '';

    return `
      <g class="svg-locker" data-n="${num}" style="cursor:pointer" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
        ${pulseHalo}
        <rect width="${w}" height="${h}" rx="3.8" fill="${cavityFill}" stroke="${doorStroke}" stroke-width="${sw}" />
        ${details}
        ${openDoorLeaf}
        <text x="${(open ? w * 0.56 : w * 0.52).toFixed(1)}" y="${(h * 0.70).toFixed(1)}" text-anchor="middle"
          font-size="11.4" font-weight="${open ? '900' : '700'}"
          fill="${open ? 'var(--fg)' : 'var(--muted)'}">${num}</text>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 2. COAT RACK RAIL, CURVED CHROME J-HOOK & HANGING WINTER JACKET (101-3)
  // --------------------------------------------------------------------------
  S.coatRackRail = function (x1, y, x2) {
    const w = x2 - x1;
    return `
      <rect x="${x1}" y="${y - 6}" width="${w}" height="12" rx="4" fill="#78350f" stroke="#b45309" stroke-width="1.5" />
      <line x1="${x1 + 4}" y1="${y - 3}" x2="${x2 - 4}" y2="${y - 3}" stroke="#fcd34d" stroke-opacity="0.32" stroke-width="1.2" />
    `;
  };

  S.coatHook = function (px, y, opts) {
    const o = opts || {};
    const hasCoat = !!o.hasCoat;
    const ok = o.ok !== false;
    const bodyCol = ok ? '#10b981' : '#ef4444';
    const darkCol = ok ? '#047857' : '#b91c1c';
    const trimCol = ok ? '#a7f3d0' : '#fecaca';

    let out = `
      <g class="svg-coat-hook" transform="translate(${px.toFixed(1)},${y.toFixed(1)})">
        <circle cx="0" cy="-1" r="2.2" fill="#cbd5e1" stroke="#475569" stroke-width="0.8" />
        <path d="M 0 1 L 0 6.5 Q 0 9.5 2.6 8.2" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" />
    `;
    if (hasCoat) {
      out += `
        <!-- Tailored hanging winter jacket -->
        <path d="M -2.2 6.8 Q 0 4.2 2.2 6.8 L 7.8 12.5 L 9.2 27.5 L 6.2 28.2 L 5.1 17.5 L 5.4 35.5 L -5.4 35.5 L -5.1 17.5 L -6.2 28.2 L -9.2 27.5 L -7.8 12.5 Z"
          fill="${bodyCol}" stroke="${darkCol}" stroke-width="1.15" stroke-linejoin="round" />
        <!-- Collar & Lapels -->
        <polygon points="-2.4,7.2 0,13.2 2.4,7.2 0,9.0" fill="${trimCol}" />
        <!-- Zipper & Pocket lines -->
        <line x1="0" y1="13.2" x2="0" y2="35.0" stroke="${darkCol}" stroke-width="1" />
        <line x1="-3.8" y1="25.5" x2="-1.4" y2="25.5" stroke="${trimCol}" stroke-width="0.9" stroke-linecap="round" />
        <line x1="1.4" y1="25.5" x2="3.8" y2="25.5" stroke="${trimCol}" stroke-width="0.9" stroke-linecap="round" />
      `;
    }
    out += `</g>`;
    return out;
  };

  // --------------------------------------------------------------------------
  // 3. ASPHALT ROADWAY & SLEEK AUTOMOBILE / CAR WITH HEADLIGHT CONE & WHEELS
  // --------------------------------------------------------------------------
  S.asphaltRoad = function (x1, y, x2, h, opts) {
    const o = opts || {};
    const hh = h || 24;
    const w = x2 - x1;
    return `
      <g class="svg-road">
        <rect x="${x1}" y="${(y - hh / 2).toFixed(1)}" width="${w}" height="${hh}" rx="6"
          fill="#1e293b" stroke="#475569" stroke-width="1.5" />
        <line x1="${x1 + 6}" y1="${(y - hh / 2 + 2.4).toFixed(1)}" x2="${x2 - 6}" y2="${(y - hh / 2 + 2.4).toFixed(1)}"
          stroke="rgba(248,250,252,0.38)" stroke-width="1" />
        <line x1="${x1 + 6}" y1="${(y + hh / 2 - 2.4).toFixed(1)}" x2="${x2 - 6}" y2="${(y + hh / 2 - 2.4).toFixed(1)}"
          stroke="rgba(248,250,252,0.38)" stroke-width="1" />
        <line x1="${x1 + 10}" y1="${y.toFixed(1)}" x2="${x2 - 10}" y2="${y.toFixed(1)}"
          stroke="${o.centerColor || '#fbbf24'}" stroke-opacity="0.72" stroke-width="1.6" stroke-dasharray="8 7" />
      </g>
    `;
  };

  S.car = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#ef4444';
    const roofCol = o.roofColor || col;
    const moving = o.moving !== false;
    const showBeam = o.beam !== false;
    const spinCls = moving ? 'class="fx-wheel-spin"' : '';

    return `
      <g class="svg-car" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        ${showBeam ? `
          <polygon points="18,-2 44,-9 44,5 18,2" fill="#fde047" fill-opacity="0.22" />
        ` : ''}
        ${moving ? `
          <line x1="-21" y1="-6" x2="-33" y2="-6" stroke="${col}" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round" class="fx-speed-streak" />
          <line x1="-20" y1="-1" x2="-29" y2="-1" stroke="${col}" stroke-opacity="0.45" stroke-width="1.2" stroke-linecap="round" class="fx-speed-streak" />
        ` : ''}
        <!-- Ground shadow -->
        <ellipse cx="0" cy="7.5" rx="18" ry="2.6" fill="rgba(15,23,42,0.38)" />
        <!-- Aerodynamic car body -->
        <path d="M -18 4 L -18 -2.2 Q -18 -4.8 -14.5 -5.2 L -10.5 -5.6 L -5.5 -11.5 Q -3.8 -13.2 -1 -13.2 L 6.5 -13.2 Q 9.2 -13.2 11.2 -10.8 L 15.2 -5.5 L 18.2 -4.4 Q 20 -3.6 20 0 L 20 4 Z"
          fill="${col}" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.15" stroke-linejoin="round" />
        <!-- Cabin windows (rear + front windshield) -->
        <path d="M -8.6 -5.6 L -4.6 -10.8 L 1.2 -10.8 L 1.2 -5.6 Z" fill="#bae6fd" stroke="${roofCol}" stroke-width="0.7" />
        <path d="M 2.6 -5.6 L 2.6 -10.8 L 7.8 -10.8 Q 9.4 -10.8 10.6 -9.1 L 13.4 -5.6 Z" fill="#e0f2fe" stroke="${roofCol}" stroke-width="0.7" />
        <!-- Headlight & Taillight -->
        <ellipse cx="18.8" cy="-1.4" rx="1.6" ry="2.1" fill="#fef08a" stroke="#f59e0b" stroke-width="0.7" />
        <rect x="-18.6" y="-2.8" width="1.8" height="3.6" rx="0.8" fill="#fda4af" />
        <!-- Door handle -->
        <line x1="3.4" y1="-2.2" x2="6.2" y2="-2.2" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1" stroke-linecap="round" />
        <!-- Rear Spoked Alloy Wheel -->
        <g transform="translate(-10.8, 4.4)">
          <g ${spinCls}>
            <circle r="4.8" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.2" />
            <circle r="2.5" fill="#94a3b8" />
            <line x1="-3.6" y1="0" x2="3.6" y2="0" stroke="#e2e8f0" stroke-width="0.9" />
            <line x1="0" y1="-3.6" x2="0" y2="3.6" stroke="#e2e8f0" stroke-width="0.9" />
          </g>
        </g>
        <!-- Front Spoked Alloy Wheel -->
        <g transform="translate(11.0, 4.4)">
          <g ${spinCls}>
            <circle r="4.8" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.2" />
            <circle r="2.5" fill="#94a3b8" />
            <line x1="-3.6" y1="0" x2="3.6" y2="0" stroke="#e2e8f0" stroke-width="0.9" />
            <line x1="0" y1="-3.6" x2="0" y2="3.6" stroke="#e2e8f0" stroke-width="0.9" />
          </g>
        </g>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 4. CYCLIST ON SPOKED ROAD BICYCLE (104-1 & 203-2 Mountain Pass)
  // --------------------------------------------------------------------------
  S.bicycle = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#3b82f6';
    const tilt = o.tiltDeg || 0;
    const moving = o.moving !== false;
    const spinCls = moving ? 'class="fx-wheel-spin"' : '';

    return `
      <g class="svg-bicycle" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        ${moving ? `
          <line x1="-18" y1="-8" x2="-27" y2="-8" stroke="${col}" stroke-opacity="0.55" stroke-width="1.3" stroke-linecap="round" class="fx-speed-streak" />
        ` : ''}
        <!-- Rear Wheel -->
        <g transform="translate(-10, 0)">
          <g ${spinCls}>
            <circle r="6.4" fill="none" stroke="#334155" stroke-width="2.1" />
            <circle r="5.3" fill="none" stroke="#cbd5e1" stroke-width="0.8" />
            <line x1="-5" y1="0" x2="5" y2="0" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="0" y1="-5" x2="0" y2="5" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" stroke="#94a3b8" stroke-width="0.8" />
          </g>
        </g>
        <!-- Front Wheel -->
        <g transform="translate(10, 0)">
          <g ${spinCls}>
            <circle r="6.4" fill="none" stroke="#334155" stroke-width="2.1" />
            <circle r="5.3" fill="none" stroke="#cbd5e1" stroke-width="0.8" />
            <line x1="-5" y1="0" x2="5" y2="0" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="0" y1="-5" x2="0" y2="5" stroke="#94a3b8" stroke-width="0.8" />
            <line x1="-3.5" y1="3.5" x2="3.5" y2="-3.5" stroke="#94a3b8" stroke-width="0.8" />
          </g>
        </g>
        <!-- Diamond Bike Frame -->
        <path d="M -10 0 L -1.5 0 L 5.8 -8.2 L -4.2 -8.2 Z" fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round" />
        <line x1="-4.2" y1="-8.2" x2="-5.8" y2="-11.2" stroke="#94a3b8" stroke-width="1.6" />
        <line x1="-7.8" y1="-11.2" x2="-3.4" y2="-11.2" stroke="#1e293b" stroke-width="2.1" stroke-linecap="round" />
        <path d="M 10 0 L 5.2 -11.5 L 8.5 -11.8" fill="none" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Rider Torso, Legs, Arms & Aero Helmet -->
        <path d="M -4.8 -11.8 L 1.2 -17.5 L 6.8 -12.0" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -4.5 -11.2 L -0.5 -5.2 L -1.5 0" fill="none" stroke="#475569" stroke-width="2.0" stroke-linecap="round" />
        <circle cx="3.2" cy="-20.2" r="2.8" fill="#fde68a" />
        <path d="M 0 -21.2 Q 3.5 -24.5 6.8 -20.6 Z" fill="${col}" stroke="#ffffff" stroke-width="0.7" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 5. QUADCOPTER DRONE WITH SPINNING ROTORS & CAMERA GIMBAL (104-1)
  // --------------------------------------------------------------------------
  S.drone = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#f59e0b';
    const bank = (o.moving !== false ? dir * 7 : 0);

    return `
      <g class="svg-drone" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${bank}) scale(${s.toFixed(3)})">
        <!-- Downwash airwaves -->
        <path d="M -13 8 Q -11 12 -14 15 M 13 8 Q 11 12 14 15" fill="none" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.1" stroke-linecap="round" />
        <!-- Landing skids -->
        <path d="M -8 4 L -10 10 L -5 10 M 8 4 L 10 10 L 5 10" fill="none" stroke="#64748b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Outrigger rotor arms -->
        <line x1="-16" y1="-2.5" x2="16" y2="-2.5" stroke="#475569" stroke-width="2.4" stroke-linecap="round" />
        <!-- Motor pods -->
        <rect x="-18" y="-5.2" width="4" height="4.2" rx="1" fill="#334155" />
        <rect x="14" y="-5.2" width="4" height="4.2" rx="1" fill="#334155" />
        <!-- Spinning Translucent Rotors -->
        <ellipse cx="-16" cy="-6.2" rx="9.5" ry="1.9" fill="#38bdf8" fill-opacity="0.55" stroke="#bae6fd" stroke-width="0.9" class="fx-rotor-spin" />
        <ellipse cx="16" cy="-6.2" rx="9.5" ry="1.9" fill="#38bdf8" fill-opacity="0.55" stroke="#bae6fd" stroke-width="0.9" class="fx-rotor-spin" />
        <!-- Central Fuselage & Blinking Navigation Beacon -->
        <rect x="-9" y="-4.8" width="18" height="8.2" rx="4" fill="${col}" stroke="#fef3c7" stroke-width="1.1" />
        <circle cx="0" cy="-5.6" r="2.1" fill="#10b981" class="fx-beacon-glow" />
        <!-- Camera Gimbal Lens -->
        <circle cx="${(dir * 2.2).toFixed(1)}" cy="4.8" r="3.1" fill="#0f172a" stroke="#94a3b8" stroke-width="1" />
        <circle cx="${(dir * 2.8).toFixed(1)}" cy="4.5" r="1.2" fill="#38bdf8" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 6. FLOWING RIVER, SPEEDBOAT / CA-NÔ WITH FOAM WAKE & FLAPPING SEAGULL (104-2)
  // --------------------------------------------------------------------------
  S.river = function (x, y, w, h) {
    const wy1 = y + h * 0.34;
    const wy2 = y + h * 0.68;
    let wave1 = `M ${x + 6} ${wy1.toFixed(1)}`;
    let wave2 = `M ${x + 12} ${wy2.toFixed(1)}`;
    for (let px = x + 6; px < x + w - 18; px += 24) {
      wave1 += ` q 6 -3.5 12 0 t 12 0`;
      wave2 += ` q 6 3.5 12 0 t 12 0`;
    }
    return `
      <g class="svg-river">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"
          fill="rgba(14,165,233,0.22)" stroke="#0284c7" stroke-width="1.6" />
        <path d="${wave1}" fill="none" stroke="#38bdf8" stroke-opacity="0.72" stroke-width="1.5" class="fx-wave-drift" />
        <path d="${wave2}" fill="none" stroke="#7dd3fc" stroke-opacity="0.55" stroke-width="1.3" class="fx-wave-drift" />
      </g>
    `;
  };

  S.speedboat = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const col = o.color || '#2563eb';

    return `
      <g class="svg-speedboat" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Trailing V-Wake & Foam Spray -->
        <path d="M -16 3 Q -25 0 -32 -4 M -16 4 Q -24 5 -31 7" fill="none" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round" class="fx-wake-foam" />
        <ellipse cx="-18" cy="3.5" rx="4.5" ry="2.1" fill="#ffffff" fill-opacity="0.75" class="fx-wake-foam" />
        <!-- Outboard Stern Motor -->
        <rect x="-17.5" y="-3.5" width="3.6" height="6.8" rx="1" fill="#334155" />
        <!-- Pointed Speedboat Hull -->
        <path d="M -15 -2 L 8 -2 L 18 -4.5 Q 15 3.5 8 4.8 L -14 4.8 Z"
          fill="${col}" stroke="#ffffff" stroke-width="1.15" stroke-linejoin="round" />
        <!-- Cabin & Angled Windshield -->
        <path d="M -6 -2 L -2 -7.2 L 5.5 -7.2 L 9.5 -2 Z" fill="#bae6fd" stroke="${col}" stroke-width="0.9" />
        <!-- Bow Water Splash -->
        <path d="M 13 3.8 Q 18 1.5 21 4.5" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
      </g>
    `;
  };

  S.seagull = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;

    return `
      <g class="svg-seagull" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <!-- Subtle flight breeze trail -->
        <path d="M -13 1 Q -20 3 -26 0" fill="none" stroke="#fbbf24" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 3" />
        <!-- Back Wing (Animated Flap) -->
        <path d="M -2 -1.5 Q -6 -12 -14 -10 Q -8 -4 -3 0 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="0.8" class="fx-wing-flap" />
        <!-- Streamlined Seagull Body & Tail -->
        <path d="M -12 0.5 L -7 -1.5 Q 0 -3.4 7 -1.2 Q 10 0 7 2.2 Q 0 3.8 -7 2.0 Z"
          fill="#f8fafc" stroke="#475569" stroke-width="1" />
        <!-- Front Wing with Slate Wingtip (Animated Flap) -->
        <g class="fx-wing-flap">
          <path d="M -1 -0.5 Q 3 -13.5 -7 -14.5 Q -9 -8 -3 0.5 Z" fill="#ffffff" stroke="#475569" stroke-width="0.95" />
          <path d="M -4.6 -12.6 Q -7 -14.5 -7.8 -11.2 Z" fill="#334155" />
        </g>
        <!-- Head, Eye & Golden Beak -->
        <circle cx="7.5" cy="-0.8" r="2.6" fill="#ffffff" stroke="#475569" stroke-width="0.8" />
        <circle cx="8.2" cy="-1.2" r="0.8" fill="#0f172a" />
        <polygon points="9.8,-1.5 14.5,-0.3 9.8,0.8" fill="#f59e0b" stroke="#b45309" stroke-width="0.5" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 7. RAILWAY TRACK, BULLET TRAIN, JOGGER & COUPLED RAILCARS (104-3, 104-4, 216-3)
  // --------------------------------------------------------------------------
  S.railTrack = function (x1, y, x2) {
    let ties = '';
    for (let x = x1 + 6; x <= x2 - 6; x += 12) {
      ties += `<line x1="${x}" y1="${(y - 2).toFixed(1)}" x2="${x}" y2="${(y + 5).toFixed(1)}" stroke="#78350f" stroke-width="2.6" />`;
    }
    return `
      <g class="svg-rail-track">
        ${ties}
        <line x1="${x1}" y1="${y.toFixed(1)}" x2="${x2}" y2="${y.toFixed(1)}" stroke="#94a3b8" stroke-width="2.2" />
        <line x1="${x1}" y1="${(y + 3.2).toFixed(1)}" x2="${x2}" y2="${(y + 3.2).toFixed(1)}" stroke="#64748b" stroke-width="1.4" />
      </g>
    `;
  };

  S.bulletTrain = function (xBack, yRail, widthPx, opts) {
    const o = opts || {};
    const w = Math.max(44, widthPx);
    const h = o.height || 26;
    const topY = yRail - h - 3;
    const noseLen = Math.min(26, w * 0.22);
    const xFront = xBack + w;
    const bodyEnd = xFront - noseLen;

    let windows = '';
    for (let wx = xBack + 10; wx < bodyEnd - 12; wx += 16) {
      windows += `<rect x="${wx.toFixed(1)}" y="${(topY + 7).toFixed(1)}" width="10.5" height="6.8" rx="2" fill="#bae6fd" stroke="#0284c7" stroke-width="0.8" />`;
    }
    let wheels = '';
    const bogies = [xBack + 12, xBack + 24, xFront - 28, xFront - 16];
    bogies.forEach(bx => {
      if (bx > xBack + 4 && bx < xFront - 6) {
        wheels += `<circle cx="${bx.toFixed(1)}" cy="${(yRail - 2.6).toFixed(1)}" r="2.8" fill="#334155" stroke="#cbd5e1" stroke-width="0.9" />`;
      }
    });

    return `
      <g class="svg-bullet-train">
        <!-- Headlight Cone -->
        <polygon points="${xFront.toFixed(1)},${(topY + h - 5).toFixed(1)} ${(xFront + 28).toFixed(1)},${(topY + h - 12).toFixed(1)} ${(xFront + 28).toFixed(1)},${(topY + h + 1).toFixed(1)}"
          fill="#fde047" fill-opacity="0.24" />
        <!-- Speed lines -->
        <line x1="${(xBack - 4).toFixed(1)}" y1="${(topY + 8).toFixed(1)}" x2="${(xBack - 18).toFixed(1)}" y2="${(topY + 8).toFixed(1)}" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round" class="fx-speed-streak" />
        <line x1="${(xBack - 3).toFixed(1)}" y1="${(topY + 16).toFixed(1)}" x2="${(xBack - 14).toFixed(1)}" y2="${(topY + 16).toFixed(1)}" stroke="#38bdf8" stroke-width="1.2" stroke-linecap="round" class="fx-speed-streak" />
        <!-- Pantograph on Roof -->
        <path d="M ${(xBack + 22).toFixed(1)} ${topY.toFixed(1)} L ${(xBack + 28).toFixed(1)} ${(topY - 6).toFixed(1)} L ${(xBack + 20).toFixed(1)} ${(topY - 9).toFixed(1)} M ${(xBack + 16).toFixed(1)} ${(topY - 9).toFixed(1)} L ${(xBack + 25).toFixed(1)} ${(topY - 9).toFixed(1)}"
          fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" />
        <!-- Streamlined Shinkansen Hull -->
        <path d="M ${xBack.toFixed(1)} ${(topY + h).toFixed(1)} L ${xBack.toFixed(1)} ${(topY + 4).toFixed(1)} Q ${xBack.toFixed(1)} ${topY.toFixed(1)} ${(xBack + 5).toFixed(1)} ${topY.toFixed(1)}
                 L ${bodyEnd.toFixed(1)} ${topY.toFixed(1)} Q ${(xFront - 4).toFixed(1)} ${(topY + 2).toFixed(1)} ${xFront.toFixed(1)} ${(topY + h - 3).toFixed(1)}
                 Q ${xFront.toFixed(1)} ${(topY + h).toFixed(1)} ${(xFront - 4).toFixed(1)} ${(topY + h).toFixed(1)} Z"
          fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8" />
        <!-- Aerodynamic Blue Racing Stripe -->
        <line x1="${(xBack + 2).toFixed(1)}" y1="${(topY + h - 7).toFixed(1)}" x2="${(xFront - 3).toFixed(1)}" y2="${(topY + h - 7).toFixed(1)}" stroke="#2563eb" stroke-width="3.2" />
        <!-- Cockpit Windshield -->
        <path d="M ${(bodyEnd + 1).toFixed(1)} ${(topY + 4.5).toFixed(1)} Q ${(xFront - 8).toFixed(1)} ${(topY + 5.5).toFixed(1)} ${(xFront - 4.5).toFixed(1)} ${(topY + 13).toFixed(1)} L ${(bodyEnd + 1).toFixed(1)} ${(topY + 13).toFixed(1)} Z"
          fill="#0f172a" stroke="#38bdf8" stroke-width="0.9" />
        ${windows}
        ${wheels}
      </g>
    `;
  };

  S.runner = function (cx, yGround, opts) {
    const o = opts || {};
    const col = o.color || '#10b981';
    const s = o.scale || 1;
    return `
      <g class="svg-runner" transform="translate(${cx.toFixed(1)},${yGround.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- Head -->
        <circle cx="2.5" cy="-22.5" r="3.4" fill="#fde68a" stroke="${col}" stroke-width="1.1" />
        <!-- Leaning Torso -->
        <line x1="1.8" y1="-19" x2="-1.2" y2="-10" stroke="${col}" stroke-width="3" stroke-linecap="round" />
        <!-- Pumping Arms -->
        <path d="M -5.5 -14 L 1.2 -17.5 L 6.5 -13.5" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Striding Legs -->
        <path d="M -1.2 -10 L 4.5 -5.5 L 7.5 -0.8" fill="none" stroke="#334155" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -1.2 -10 L -5.5 -5.2 L -8.8 -2.5" fill="none" stroke="#475569" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      </g>
    `;
  };

  S.railCar = function (x, yRail, w, h, num, col) {
    const c = col || '#38bdf8';
    const topY = yRail - h - 3;
    return `
      <g class="svg-rail-car">
        <!-- Couplers -->
        <line x1="${(x - 3).toFixed(1)}" y1="${(topY + h - 4).toFixed(1)}" x2="${(x + w + 3).toFixed(1)}" y2="${(topY + h - 4).toFixed(1)}" stroke="#64748b" stroke-width="2.4" />
        <!-- Carriage Body -->
        <rect x="${x.toFixed(1)}" y="${topY.toFixed(1)}" width="${w}" height="${h}" rx="3.5" fill="${c}" fill-opacity="0.28" stroke="${c}" stroke-width="1.8" />
        <rect x="${(x + 3).toFixed(1)}" y="${(topY + 3).toFixed(1)}" width="6" height="5" rx="1" fill="#bae6fd" />
        <rect x="${(x + w - 9).toFixed(1)}" y="${(topY + 3).toFixed(1)}" width="6" height="5" rx="1" fill="#bae6fd" />
        <circle cx="${(x + 6.5).toFixed(1)}" cy="${(yRail - 2.2).toFixed(1)}" r="2.6" fill="#334155" stroke="#cbd5e1" stroke-width="0.9" />
        <circle cx="${(x + w - 6.5).toFixed(1)}" cy="${(yRail - 2.2).toFixed(1)}" r="2.6" fill="#334155" stroke="#cbd5e1" stroke-width="0.9" />
        <text x="${(x + w / 2).toFixed(1)}" y="${(topY + h - 3.5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">${num}</text>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 8. GRAZING HOLSTEIN DAIRY COW & SWAYING MEADOW GRASS (115-2 Newton)
  // --------------------------------------------------------------------------
  S.grassPatch = function (x, y, w, opts) {
    const o = opts || {};
    const fresh = !!o.fresh;
    const baseCol = fresh ? '#10b981' : '#eab308';
    const bladeCol = fresh ? '#34d399' : '#84cc16';
    let blades = '';
    for (let px = x + 6; px <= x + w - 6; px += 11) {
      blades += `<path d="M ${px} ${y} Q ${px - 2} ${y - 8} ${px - 4} ${y - 12} M ${px + 3} ${y} Q ${px + 5} ${y - 9} ${px + 7} ${y - 13}"
        fill="none" stroke="${bladeCol}" stroke-width="1.6" stroke-linecap="round" class="fx-grass-sway" />`;
    }
    return `
      <g class="svg-meadow">
        <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${baseCol}" stroke-width="3" stroke-linecap="round" />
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
        <!-- Tail -->
        <path d="M -18 -19 Q -23 -15 -22 -9" fill="none" stroke="#475569" stroke-width="1.4" stroke-linecap="round" />
        <ellipse cx="-22" cy="-8" rx="1.6" ry="2.4" fill="#1e293b" />
        <!-- 4 Legs & Hooves -->
        <rect x="-14" y="-10" width="3.2" height="10" rx="1.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.8" />
        <rect x="-9" y="-10" width="3.2" height="10" rx="1.2" fill="#f8fafc" stroke="#64748b" stroke-width="0.8" />
        <rect x="6" y="-10" width="3.2" height="10" rx="1.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.8" />
        <rect x="11" y="-10" width="3.2" height="10" rx="1.2" fill="#f8fafc" stroke="#64748b" stroke-width="0.8" />
        <!-- Pink Udder -->
        <ellipse cx="-3.5" cy="-9.2" rx="4.2" ry="2.4" fill="#fda4af" />
        <!-- Rounded Dairy Cow Torso -->
        <rect x="-18" y="-23" width="34" height="14.5" rx="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.2" />
        <!-- Holstein Dark Patches -->
        <path d="M -12 -22.5 Q -5 -22.5 -4 -17 Q -6 -13 -13 -15 Z" fill="#1e293b" />
        <path d="M 2 -22.5 Q 9 -22.5 8 -16 Q 4 -14 1 -18 Z" fill="#1e293b" />
        <!-- Animated Grazing Head, Horns, Snout & Golden Cowbell -->
        <g class="fx-cow-graze">
          <!-- Cowbell -->
          <circle cx="14.5" cy="-11.5" r="2.3" fill="#fbbf24" stroke="#b45309" stroke-width="0.8" />
          <!-- Head angled down toward grass -->
          <path d="M 13 -21 L 22 -18 L 24 -9.5 L 16 -8.5 L 13 -14 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.15" stroke-linejoin="round" />
          <!-- Curved Horns & Ear -->
          <path d="M 16 -21 Q 16 -25 19 -24.5 M 20 -20 Q 22 -24 24 -22.5" fill="none" stroke="#fde68a" stroke-width="1.5" stroke-linecap="round" />
          <ellipse cx="14.5" cy="-18.5" rx="2.4" ry="1.3" fill="#1e293b" />
          <!-- Eye & Pink Muzzle -->
          <circle cx="19.2" cy="-15.8" r="1.15" fill="#0f172a" />
          <ellipse cx="20.8" cy="-9.2" rx="3.6" ry="2.3" fill="#fda4af" stroke="#f43f5e" stroke-width="0.6" />
          <circle cx="19.8" cy="-9.2" r="0.6" fill="#881337" />
          <circle cx="22.0" cy="-9.2" r="0.6" fill="#881337" />
        </g>
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 9. GLASS AQUARIUM & SWIMMING FAN-TAIL GUPPY FISH (107-3)
  // --------------------------------------------------------------------------
  S.guppy = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    const bodyCol = o.color || '#f97316';
    const tailCol = o.tailColor || '#fbbf24';
    return `
      <g class="svg-guppy" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <g class="fx-fish-swim">
          <polygon points="-4,0 -10,-4.5 -8.5,0 -10,4.5" fill="${tailCol}" />
          <ellipse cx="1" cy="0" rx="5.5" ry="3.1" fill="${bodyCol}" />
          <polygon points="-1,-2.8 2,-5.2 3.2,-2.6" fill="${tailCol}" />
          <circle cx="4.0" cy="-0.6" r="0.85" fill="#0f172a" />
        </g>
      </g>
    `;
  };

  S.miniAquarium = function (x, y, w, h, fishColors) {
    const cols = fishColors || ['#f97316', '#ec4899', '#10b981'];
    return `
      <g class="svg-aquarium">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="1.6" />
        <rect x="${x + 2}" y="${y + 5}" width="${w - 4}" height="${h - 7}" rx="3.5" fill="rgba(56,189,248,0.22)" />
        <!-- Sandy gravel & aquatic sprig -->
        <rect x="${x + 2}" y="${y + h - 4.5}" width="${w - 4}" height="3" rx="1.5" fill="#fde68a" fill-opacity="0.65" />
        <path d="M ${x + 8} ${y + h - 4} Q ${x + 6} ${y + h - 12} ${x + 9} ${y + h - 17} M ${x + 8} ${y + h - 7} Q ${x + 11} ${y + h - 13} ${x + 12} ${y + h - 16}"
          fill="none" stroke="#10b981" stroke-width="1.4" stroke-linecap="round" />
        <!-- Rising Air Bubbles -->
        <circle cx="${x + w - 8}" cy="${y + h - 8}" r="1.4" fill="#e0f2fe" class="fx-bubble-rise" />
        <circle cx="${x + w - 12}" cy="${y + h - 6}" r="1.1" fill="#e0f2fe" class="fx-bubble-rise-d2" />
        <!-- Swimming Guppies -->
        ${S.guppy(x + w * 0.42, y + h * 0.46, { scale: 0.78, dir: 1, color: cols[0], tailColor: '#fde047' })}
        ${S.guppy(x + w * 0.68, y + h * 0.66, { scale: 0.68, dir: -1, color: cols[1] || '#a855f7', tailColor: '#fda4af' })}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 10. ARTICULATED CRAWLING ANT, SPOTTED LADYBUG, TREE FROG & GRASSHOPPER
  // --------------------------------------------------------------------------
  S.ant = function (cx, cy, angleDeg, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const col = o.color || '#dc2626';
    const dark = '#7f1d1d';
    return `
      <g class="svg-ant" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${(angleDeg || 0).toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- 6 Jointed Legs -->
        <path d="M -1 -2 L -3 -7.5 L -6 -9 M -1 2 L -3 7.5 L -6 9" fill="none" stroke="${dark}" stroke-width="1.1" stroke-linecap="round" />
        <path d="M 1.5 -2 L 1.5 -8 L 0 -10 M 1.5 2 L 1.5 8 L 0 10" fill="none" stroke="${dark}" stroke-width="1.1" stroke-linecap="round" />
        <path d="M 4 -1.8 L 6.5 -7.2 L 9 -8.5 M 4 1.8 L 6.5 7.2 L 9 8.5" fill="none" stroke="${dark}" stroke-width="1.1" stroke-linecap="round" />
        <!-- Gaster (Abdomen), Thorax & Head -->
        <ellipse cx="-6.5" cy="0" rx="4.6" ry="3.2" fill="${col}" stroke="#ffffff" stroke-width="0.7" />
        <ellipse cx="0.8" cy="0" rx="3.1" ry="2.1" fill="${col}" stroke="#ffffff" stroke-width="0.6" />
        <circle cx="6.2" cy="0" r="2.6" fill="${col}" stroke="#ffffff" stroke-width="0.7" />
        <!-- Antennae & Mandibles -->
        <path d="M 8.2 -1.2 L 11.5 -3.5 L 13.5 -2.5 M 8.2 1.2 L 11.5 3.5 L 13.5 2.5" fill="none" stroke="${dark}" stroke-width="1" stroke-linecap="round" />
      </g>
    `;
  };

  S.ladybug = function (cx, cy, angleDeg, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const ripple = o.ripple !== false;
    return `
      <g class="svg-ladybug" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        ${ripple ? `<circle cx="0" cy="0" r="13" fill="none" stroke="#f59e0b" stroke-width="1.6" class="fx-ripple-ring" />` : ''}
        <g transform="rotate(${(angleDeg || 0).toFixed(1)})">
          <!-- 6 Tiny Legs -->
          <line x1="-8" y1="-6" x2="8" y2="6" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round" />
          <line x1="-8" y1="6" x2="8" y2="-6" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round" />
          <line x1="0" y1="-9.5" x2="0" y2="9.5" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round" />
          <!-- Head & Antennae -->
          <path d="M 7 -2.5 Q 11.5 -4.8 12.5 -3 M 7 2.5 Q 11.5 4.8 12.5 3" fill="none" stroke="#0f172a" stroke-width="1.1" stroke-linecap="round" />
          <circle cx="6.5" cy="0" r="3.8" fill="#0f172a" />
          <circle cx="7.8" cy="-1.5" r="0.9" fill="#ffffff" />
          <circle cx="7.8" cy="1.5" r="0.9" fill="#ffffff" />
          <!-- Glossy Red Elytra Shell -->
          <ellipse cx="-1" cy="0" rx="7.8" ry="6.8" fill="#ef4444" stroke="#ffffff" stroke-width="1.1" />
          <line x1="-8.6" y1="0" x2="6.6" y2="0" stroke="#0f172a" stroke-width="1.1" />
          <!-- 5 Classic Black Spots -->
          <circle cx="-3.5" cy="-3.2" r="1.4" fill="#0f172a" />
          <circle cx="-3.5" cy="3.2" r="1.4" fill="#0f172a" />
          <circle cx="1.8" cy="-3.0" r="1.3" fill="#0f172a" />
          <circle cx="1.8" cy="3.0" r="1.3" fill="#0f172a" />
          <circle cx="-6.2" cy="0" r="1.2" fill="#0f172a" />
        </g>
      </g>
    `;
  };

  S.frog = function (cx, cy, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    return `
      <g class="svg-frog" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <circle cx="0" cy="1" r="14" fill="none" stroke="#10b981" stroke-width="1.6" class="fx-ripple-ring" />
        <!-- Folded Hind Jumping Legs -->
        <ellipse cx="-7.5" cy="3" rx="3.5" ry="5.5" transform="rotate(-24,-7.5,3)" fill="#059669" stroke="#ffffff" stroke-width="0.7" />
        <ellipse cx="7.5" cy="3" rx="3.5" ry="5.5" transform="rotate(24,7.5,3)" fill="#059669" stroke="#ffffff" stroke-width="0.7" />
        <!-- Plump Frog Body & Pale Belly -->
        <ellipse cx="0" cy="1" rx="7.2" ry="6.5" fill="#10b981" stroke="#ffffff" stroke-width="1" />
        <ellipse cx="0" cy="2.6" rx="4.6" ry="3.4" fill="#a7f3d0" />
        <!-- Bulging Golden Eyes & Smile -->
        <circle cx="-4.2" cy="-5.2" r="2.6" fill="#10b981" stroke="#ffffff" stroke-width="0.7" />
        <circle cx="4.2" cy="-5.2" r="2.6" fill="#10b981" stroke="#ffffff" stroke-width="0.7" />
        <circle cx="-4.2" cy="-5.2" r="1.6" fill="#fde047" />
        <circle cx="4.2" cy="-5.2" r="1.6" fill="#fde047" />
        <circle cx="-4.2" cy="-5.2" r="0.85" fill="#0f172a" />
        <circle cx="4.2" cy="-5.2" r="0.85" fill="#0f172a" />
        <path d="M -3.5 -1 Q 0 1.2 3.5 -1" fill="none" stroke="#064e3b" stroke-width="1.1" stroke-linecap="round" />
      </g>
    `;
  };

  S.grasshopper = function (cx, yLine, opts) {
    const o = opts || {};
    const s = o.scale || 1;
    const dir = o.dir === -1 ? -1 : 1;
    return `
      <g class="svg-grasshopper" transform="translate(${cx.toFixed(1)},${yLine.toFixed(1)}) scale(${(dir * s).toFixed(3)},${s.toFixed(3)})">
        <ellipse cx="0" cy="0" rx="11" ry="3.2" fill="none" stroke="#10b981" stroke-width="1.3" class="fx-ripple-ring" />
        <!-- Powerful Folded Hind Jumping Femur & Tibia -->
        <path d="M -2 -6 L -10 -17 L -13 -1.5" fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -2 -6 L -10 -17" fill="none" stroke="#6ee7b7" stroke-width="1.1" stroke-linecap="round" />
        <!-- Front & Middle Legs -->
        <path d="M 5 -5 L 7 -1 M 1 -5 L 2 -1" fill="none" stroke="#047857" stroke-width="1.4" stroke-linecap="round" />
        <!-- Streamlined Wing Sheath & Thorax -->
        <ellipse cx="-2" cy="-7.2" rx="10.5" ry="3.4" transform="rotate(-7,-2,-7.2)" fill="#10b981" stroke="#ecfdf5" stroke-width="0.9" />
        <!-- Head, Eye & Swept Antennae -->
        <circle cx="8.8" cy="-9.2" r="3.2" fill="#34d399" stroke="#065f46" stroke-width="0.9" />
        <circle cx="9.8" cy="-9.8" r="1.1" fill="#0f172a" />
        <path d="M 11 -11.5 Q 15 -16 19 -15 M 11.5 -10.5 Q 16 -13 19.5 -11.5" fill="none" stroke="#10b981" stroke-width="1.1" stroke-linecap="round" />
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 11. LASER EMITTER TURRET, BEVELED MIRROR ROOM & ANIMATED PHOTON BEAM (205)
  // --------------------------------------------------------------------------
  S.mirrorFrame = function (x, y, w, h) {
    return `
      <g class="svg-mirror-room">
        <rect x="${(x - 3.5).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="${(w + 7).toFixed(1)}" height="${(h + 7).toFixed(1)}" rx="5"
          fill="none" stroke="#94a3b8" stroke-opacity="0.45" stroke-width="5" />
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"
          fill="var(--card)" stroke="#38bdf8" stroke-width="2.2" />
        <!-- Diagonal glass mirror sheen marks -->
        <line x1="${(x + 8).toFixed(1)}" y1="${(y + 18).toFixed(1)}" x2="${(x + 20).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#bae6fd" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round" />
        <line x1="${(x + 14).toFixed(1)}" y1="${(y + 20).toFixed(1)}" x2="${(x + 24).toFixed(1)}" y2="${(y + 10).toFixed(1)}" stroke="#bae6fd" stroke-opacity="0.3" stroke-width="1.2" stroke-linecap="round" />
        <line x1="${(x + w - 22).toFixed(1)}" y1="${(y + h - 8).toFixed(1)}" x2="${(x + w - 8).toFixed(1)}" y2="${(y + h - 22).toFixed(1)}" stroke="#bae6fd" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round" />
      </g>
    `;
  };

  S.laserBeam = function (ptsStr, color) {
    const c = color || '#10b981';
    return `
      <g class="svg-laser-beam">
        <polyline points="${ptsStr}" fill="none" stroke="${c}" stroke-opacity="0.24" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="${ptsStr}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="${ptsStr}" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="fx-laser-beam" />
      </g>
    `;
  };

  S.laserTurret = function (x, y, angleDeg) {
    return `
      <g class="svg-laser-turret" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(angleDeg || -45).toFixed(1)})">
        <circle cx="0" cy="0" r="6.5" fill="#334155" stroke="#94a3b8" stroke-width="1.4" />
        <rect x="0" y="-3.4" width="12.5" height="6.8" rx="2" fill="#475569" stroke="#cbd5e1" stroke-width="1" />
        <line x1="4.5" y1="-3.4" x2="4.5" y2="3.4" stroke="#38bdf8" stroke-width="1.1" />
        <line x1="8.0" y1="-3.4" x2="8.0" y2="3.4" stroke="#38bdf8" stroke-width="1.1" />
        <circle cx="12.5" cy="0" r="2.6" fill="#fde047" stroke="#10b981" stroke-width="1.1" />
      </g>
    `;
  };

  S.spark = function (x, y, label) {
    return `
      <g class="svg-spark" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
        <polygon points="0,-7.5 1.9,-1.9 7.5,0 1.9,1.9 0,7.5 -1.9,1.9 -7.5,0 -1.9,-1.9"
          fill="#fde047" stroke="#f59e0b" stroke-width="0.8" class="fx-spark-burst" />
        ${label ? `<text x="8" y="-5" font-size="11.5" font-weight="900" fill="#f59e0b">${label}</text>` : ''}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 12. CHROME WATER FAUCETS & GRADUATED LABORATORY GLASS BEAKERS (115-4, 203)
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
          <line x1="${x.toFixed(1)}" y1="${(y + 10).toFixed(1)}" x2="${x.toFixed(1)}" y2="${waterY.toFixed(1)}"
            stroke="#38bdf8" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
          <line x1="${x.toFixed(1)}" y1="${(y + 10).toFixed(1)}" x2="${x.toFixed(1)}" y2="${waterY.toFixed(1)}"
            stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round" class="fx-water-stream" />
          <circle cx="${(x - 4).toFixed(1)}" cy="${(waterY - 2).toFixed(1)}" r="1.8" fill="#bae6fd" class="fx-spark-burst" />
          <circle cx="${(x + 4).toFixed(1)}" cy="${(waterY - 2).toFixed(1)}" r="1.8" fill="#bae6fd" class="fx-spark-burst" />
        ` : ''}
        <!-- Valve T-Handle -->
        <line x1="${(x - 7).toFixed(1)}" y1="${(y - 11).toFixed(1)}" x2="${(x + 7).toFixed(1)}" y2="${(y - 11).toFixed(1)}" stroke="${col}" stroke-width="3" stroke-linecap="round" />
        <line x1="${x.toFixed(1)}" y1="${(y - 11).toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y - 4).toFixed(1)}" stroke="#94a3b8" stroke-width="2.6" />
        <!-- Chrome Gooseneck Body & Nozzle -->
        <path d="M ${(x - 11).toFixed(1)} ${(y - 4).toFixed(1)} L ${(x + 2).toFixed(1)} ${(y - 4).toFixed(1)} Q ${(x + 5).toFixed(1)} ${(y - 4).toFixed(1)} ${(x + 4).toFixed(1)} ${(y + 8).toFixed(1)}
                 L ${(x - 4).toFixed(1)} ${(y + 8).toFixed(1)} L ${(x - 4).toFixed(1)} ${(y + 2).toFixed(1)} L ${(x - 11).toFixed(1)} ${(y + 2).toFixed(1)} Z"
          fill="#cbd5e1" stroke="#475569" stroke-width="1.15" stroke-linejoin="round" />
        <rect x="${(x - 4.8).toFixed(1)}" y="${(y + 7.5).toFixed(1)}" width="9.6" height="2.8" rx="1" fill="#64748b" />
        ${lbl ? `<text x="${x.toFixed(1)}" y="${(y - 16).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="900" fill="${col}">${lbl}</text>` : ''}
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
      ticks += `<line x1="${(x + w - 10).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(x + w - 3).toFixed(1)}" y2="${ty.toFixed(1)}" stroke="var(--muted)" stroke-opacity="0.7" stroke-width="1.1" />`;
    }

    return `
      <g class="svg-beaker">
        ${liqH > 1 ? `
          <rect x="${(x + 3).toFixed(1)}" y="${liqY.toFixed(1)}" width="${(w - 6).toFixed(1)}" height="${liqH.toFixed(1)}" rx="5"
            fill="${col}" fill-opacity="${o.fillOpacity || 0.34}" />
          <ellipse cx="${(x + w / 2).toFixed(1)}" cy="${liqY.toFixed(1)}" rx="${((w - 6) / 2).toFixed(1)}" ry="3.2"
            fill="${col}" fill-opacity="0.52" stroke="#bae6fd" stroke-opacity="0.65" stroke-width="0.9" />
        ` : ''}
        ${subH > 1 ? `
          <rect x="${(x + 3).toFixed(1)}" y="${subY.toFixed(1)}" width="${(w - 6).toFixed(1)}" height="${subH.toFixed(1)}" rx="5"
            fill="${o.subColor || '#10b981'}" fill-opacity="0.52" />
        ` : ''}
        ${liqH > 14 ? `
          <circle cx="${(x + w * 0.32).toFixed(1)}" cy="${(y + h - 9).toFixed(1)}" r="1.8" fill="#e0f2fe" class="fx-bubble-rise" />
          <circle cx="${(x + w * 0.65).toFixed(1)}" cy="${(y + h - 7).toFixed(1)}" r="1.4" fill="#e0f2fe" class="fx-bubble-rise-d2" />
        ` : ''}
        <!-- Glass Beaker Outline with Flared Spout Lip & Specular Highlight -->
        <path d="M ${(x - 4).toFixed(1)} ${y.toFixed(1)} L ${x.toFixed(1)} ${(y + 4).toFixed(1)} L ${x.toFixed(1)} ${(y + h - 7).toFixed(1)}
                 Q ${x.toFixed(1)} ${(y + h).toFixed(1)} ${(x + 7).toFixed(1)} ${(y + h).toFixed(1)}
                 L ${(x + w - 7).toFixed(1)} ${(y + h).toFixed(1)}
                 Q ${(x + w).toFixed(1)} ${(y + h).toFixed(1)} ${(x + w).toFixed(1)} ${(y + h - 7).toFixed(1)}
                 L ${(x + w).toFixed(1)} ${(y + 3).toFixed(1)} L ${(x + w + 3).toFixed(1)} ${y.toFixed(1)}"
          fill="none" stroke="var(--fg)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="${(x + 6).toFixed(1)}" y1="${(y + 9).toFixed(1)}" x2="${(x + 6).toFixed(1)}" y2="${(y + h - 9).toFixed(1)}"
          stroke="#ffffff" stroke-opacity="0.38" stroke-width="2.2" stroke-linecap="round" />
        ${ticks}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 13. ORNATE BRASS TWO-PAN BALANCE SCALE, BRASS WEIGHTS & 3D BEVELED COINS
  // --------------------------------------------------------------------------
  S.coin3D = function (cx, cy, r, opts) {
    const o = opts || {};
    const col = o.color || '#f59e0b';
    const rim = o.rim || '#fde68a';
    const txt = o.text !== undefined ? o.text : '';
    return `
      <g class="svg-coin-3d" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <!-- 3D Lower Rim Thickness -->
        <ellipse cx="0" cy="2.1" rx="${r}" ry="${(r * 0.94).toFixed(1)}" fill="#92400e" fill-opacity="0.65" />
        <!-- Outer Milled Coin Face -->
        <circle cx="0" cy="0" r="${r}" fill="${col}" fill-opacity="${o.fillOpacity || 0.85}" stroke="${rim}" stroke-width="1.6" />
        <circle cx="0" cy="0" r="${(r * 0.76).toFixed(1)}" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2.5 2" />
        <!-- Specular Metallic Sheen -->
        <line x1="${(-r * 0.45).toFixed(1)}" y1="${(-r * 0.45).toFixed(1)}" x2="${(-r * 0.12).toFixed(1)}" y2="${(-r * 0.62).toFixed(1)}" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round" />
        ${txt !== '' ? `<text x="0" y="${(r * 0.32).toFixed(1)}" text-anchor="middle" font-size="${Math.max(10, r * 0.78).toFixed(1)}" font-weight="900" fill="#ffffff">${txt}</text>` : ''}
      </g>
    `;
  };

  S.coinDisc3D = function (x, y, w, h, isSilver) {
    const body = isSilver ? '#94a3b8' : '#f59e0b';
    const top = isSilver ? '#e2e8f0' : '#fde68a';
    const stroke = isSilver ? '#f8fafc' : '#fef3c7';
    return `
      <g class="svg-coin-disc">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="${Math.min(3.5, h * 0.4).toFixed(1)}"
          fill="${body}" stroke="${stroke}" stroke-width="0.95" />
        <rect x="${(x + 1.5).toFixed(1)}" y="${(y + 0.7).toFixed(1)}" width="${Math.max(2, w - 3).toFixed(1)}" height="${Math.min(2.2, h * 0.32).toFixed(1)}" rx="1"
          fill="${top}" fill-opacity="0.78" />
      </g>
    `;
  };

  S.brassWeight = function (x, y, w, h, topTag, massTxt, subTxt, opts) {
    const o = opts || {};
    const active = !!o.active;
    const col = o.color || (active ? '#10b981' : '#64748b');
    const bg = o.bg || (active ? 'rgba(16,185,129,0.26)' : 'var(--card)');
    const knobCol = active ? '#fbbf24' : '#94a3b8';
    const cx = x + w / 2;

    return `
      <g class="svg-brass-weight">
        <!-- Brass Handle Knob & Neck -->
        <ellipse cx="${cx.toFixed(1)}" cy="${(y + 4).toFixed(1)}" rx="9" ry="3.5" fill="${knobCol}" stroke="${col}" stroke-width="1.3" />
        <rect x="${(cx - 5).toFixed(1)}" y="${(y + 5.5).toFixed(1)}" width="10" height="5" fill="${knobCol}" />
        <!-- Beveled Cylindrical Weight Body -->
        <rect x="${x.toFixed(1)}" y="${(y + 9.5).toFixed(1)}" width="${w}" height="${(h - 9.5).toFixed(1)}" rx="8"
          fill="${bg}" stroke="${col}" stroke-width="${active ? 2.3 : 1.3}" />
        <!-- Metallic Specular Highlight Strip -->
        <line x1="${(x + 6).toFixed(1)}" y1="${(y + 15).toFixed(1)}" x2="${(x + 6).toFixed(1)}" y2="${(y + h - 6).toFixed(1)}"
          stroke="#ffffff" stroke-opacity="0.28" stroke-width="2.4" stroke-linecap="round" />
        ${topTag ? `<text x="${cx.toFixed(1)}" y="${(y + 24).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--muted)">${topTag}</text>` : ''}
        <text x="${cx.toFixed(1)}" y="${(y + (topTag ? 43 : 35)).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${active ? col : 'var(--fg)'}">${massTxt}</text>
        ${subTxt ? `<text x="${cx.toFixed(1)}" y="${(y + h - 7).toFixed(1)}" text-anchor="middle" font-size="11.2" font-weight="850" fill="${active ? '#fde047' : 'var(--muted)'}">${subTxt}</text>` : ''}
      </g>
    `;
  };

  S.balanceScale = function (cx, baseY, armHalf, tiltDeg, leftLabel, rightLabel, offLabel, opts) {
    const o = opts || {};
    const rad = (tiltDeg * Math.PI) / 180;
    const pivotY = baseY - (o.pillarH || 68);
    const lx = cx - armHalf * Math.cos(rad), ly = pivotY + armHalf * Math.sin(rad);
    const rx = cx + armHalf * Math.cos(rad), ry = pivotY - armHalf * Math.sin(rad);
    const panW = o.panW || 72;
    const needleX = cx + 16 * Math.sin(rad), needleY = pivotY - 16 * Math.cos(rad);

    return `
      <g class="svg-balance-scale">
        <!-- Stepped Brass Pedestal & Fluted Column -->
        <polygon points="${cx - 22},${baseY} ${cx + 22},${baseY} ${cx + 5.5},${pivotY} ${cx - 5.5},${pivotY}"
          fill="rgba(245,158,11,0.25)" stroke="#d97706" stroke-width="1.5" />
        <rect x="${cx - 34}" y="${baseY - 3}" width="68" height="5" rx="2.5" fill="#b45309" />
        <rect x="${cx - 44}" y="${baseY + 1}" width="88" height="6.5" rx="3" fill="#78350f" stroke="#f59e0b" stroke-width="1" />
        <!-- Fulcrum Degree Dial & Pointer Needle -->
        <path d="M ${cx - 12} ${pivotY - 4} A 13 13 0 0 1 ${cx + 12} ${pivotY - 4}" fill="none" stroke="#94a3b8" stroke-width="1.4" />
        <line x1="${cx}" y1="${pivotY}" x2="${needleX.toFixed(1)}" y2="${needleY.toFixed(1)}" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" />
        <!-- Sculpted Balance Beam -->
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}"
          stroke="#fbbf24" stroke-width="4.4" stroke-linecap="round" />
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.2" fill="#fde68a" stroke="#b45309" stroke-width="1" />
        <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="3.2" fill="#fde68a" stroke="#b45309" stroke-width="1" />
        <circle cx="${cx}" cy="${pivotY}" r="6.2" fill="#f59e0b" stroke="#ffffff" stroke-width="1.6" />

        <!-- Left Braided Suspension Chains & Curved Brass Pan -->
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(lx - panW * 0.36).toFixed(1)}" y2="${(ly + 22).toFixed(1)}" stroke="#94a3b8" stroke-width="1.4" />
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(lx + panW * 0.36).toFixed(1)}" y2="${(ly + 22).toFixed(1)}" stroke="#94a3b8" stroke-width="1.4" />
        <path d="M ${(lx - panW * 0.46).toFixed(1)} ${(ly + 21).toFixed(1)} Q ${lx.toFixed(1)} ${(ly + 29).toFixed(1)} ${(lx + panW * 0.46).toFixed(1)} ${(ly + 21).toFixed(1)}"
          fill="rgba(251,191,36,0.35)" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" />
        <rect x="${(lx - panW / 2).toFixed(1)}" y="${(ly + 25).toFixed(1)}" width="${panW}" height="23" rx="6"
          fill="${o.leftFill || 'rgba(56,189,248,0.24)'}" stroke="${o.leftStroke || '#38bdf8'}" stroke-width="1.8" />
        <text x="${lx.toFixed(1)}" y="${(ly + 40.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${leftLabel}</text>

        <!-- Right Braided Suspension Chains & Curved Brass Pan -->
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx - panW * 0.36).toFixed(1)}" y2="${(ry + 22).toFixed(1)}" stroke="#94a3b8" stroke-width="1.4" />
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx + panW * 0.36).toFixed(1)}" y2="${(ry + 22).toFixed(1)}" stroke="#94a3b8" stroke-width="1.4" />
        <path d="M ${(rx - panW * 0.46).toFixed(1)} ${(ry + 21).toFixed(1)} Q ${rx.toFixed(1)} ${(ry + 29).toFixed(1)} ${(rx + panW * 0.46).toFixed(1)} ${(ry + 21).toFixed(1)}"
          fill="rgba(251,191,36,0.35)" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" />
        <rect x="${(rx - panW / 2).toFixed(1)}" y="${(ry + 25).toFixed(1)}" width="${panW}" height="23" rx="6"
          fill="${o.rightFill || 'rgba(16,185,129,0.24)'}" stroke="${o.rightStroke || '#10b981'}" stroke-width="1.8" />
        <text x="${rx.toFixed(1)}" y="${(ry + 40.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${rightLabel}</text>

        ${offLabel ? `
          <rect x="${cx - 62}" y="${baseY + 11}" width="124" height="24" rx="7" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="4,3" />
          <text x="${cx}" y="${baseY + 27}" text-anchor="middle" font-size="11.8" font-weight="850" fill="#f59e0b">${offLabel}</text>
        ` : ''}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 14. 3D EMBOSSED CHOCOLATE, GLASS TUMBLER CUP, CHESS KNIGHT & DOMINO
  // --------------------------------------------------------------------------
  S.chocolateTile = function (x, y, w, h, done, splitEdge) {
    const outerFill = done ? '#047857' : '#78350f';
    const innerFill = done ? '#10b981' : '#92400e';
    const borderCol = splitEdge ? '#fbbf24' : (done ? '#6ee7b7' : '#451a03');
    return `
      <g class="svg-choco-tile">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="3.5"
          fill="${outerFill}" stroke="${borderCol}" stroke-width="1.35" />
        <rect x="${(x + 3.5).toFixed(1)}" y="${(y + 3.2).toFixed(1)}" width="${(w - 7).toFixed(1)}" height="${(h - 6.4).toFixed(1)}" rx="2"
          fill="${innerFill}" stroke="rgba(255,255,255,0.28)" stroke-width="0.8" />
        <line x1="${(x + 5).toFixed(1)}" y1="${(y + 4.8).toFixed(1)}" x2="${(x + w - 7).toFixed(1)}" y2="${(y + 4.8).toFixed(1)}"
          stroke="rgba(254,243,199,0.45)" stroke-width="1.1" stroke-linecap="round" />
      </g>
    `;
  };

  S.glassCup = function (x, y, w, h, isUpsideDown, idx, picked) {
    const col = isUpsideDown ? '#f43f5e' : '#10b981';
    const glassFill = isUpsideDown ? 'rgba(244,63,94,0.22)' : 'rgba(16,185,129,0.22)';
    const cx = x + w / 2;
    // Upside-down: narrow thick glass base at top, wide open rim resting on table at bottom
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
        <path d="${bodyPath}" fill="${glassFill}" stroke="${col}" stroke-width="1.9" stroke-linejoin="round" />
        <!-- Thick glass bottom slab -->
        <ellipse cx="${cx}" cy="${isUpsideDown ? topCy + 2.5 : botCy - 2.5}" rx="${topRx && isUpsideDown ? topRx : botRx}" ry="3.4"
          fill="${col}" fill-opacity="0.42" />
        <!-- Top & Bottom Elliptical Glass Rims -->
        <ellipse cx="${cx}" cy="${topCy}" rx="${topRx}" ry="3.8" fill="rgba(255,255,255,0.24)" stroke="${col}" stroke-width="1.8" />
        <ellipse cx="${cx}" cy="${botCy}" rx="${botRx}" ry="3.8" fill="none" stroke="${col}" stroke-width="1.6" />
        <!-- Vertical Specular Glass Reflection -->
        <line x1="${(cx - 8).toFixed(1)}" y1="${topCy + 7}" x2="${(cx - (isUpsideDown ? 11 : 6)).toFixed(1)}" y2="${botCy - 7}"
          stroke="#ffffff" stroke-opacity="0.65" stroke-width="2" stroke-linecap="round" />
        <text x="${cx}" y="${y + 47}" text-anchor="middle" font-size="11.2" font-weight="900" fill="var(--fg)">${isUpsideDown ? 'ÚP' : 'NGỬA'}</text>
        <text x="${cx}" y="${y + 94}" text-anchor="middle" font-size="11.2" font-weight="800" fill="${isUpsideDown ? '#fb7185' : '#34d399'}">#${idx + 1} (${isUpsideDown ? '−1' : '+1'})</text>
      </g>
    `;
  };

  S.chessKnight = function (cx, cy, scale, accentCol) {
    const s = scale || 1;
    const fill = accentCol || '#fde68a';
    return `
      <g class="svg-chess-knight" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- Turned Pedestal Base -->
        <rect x="-9" y="8" width="18" height="3.5" rx="1.5" fill="${fill}" stroke="#78350f" stroke-width="1.1" />
        <!-- Sculpted Staunton Horse Head & Mane -->
        <path d="M -6.5 8 L -5 1 L -8.5 1.5 L -9.5 -2.5 L -3.5 -8.5 L -3 -12 L 0.5 -9.5 Q 6.5 -9.5 7.5 -2 Q 8 3.5 6.5 8 Z"
          fill="${fill}" stroke="#78350f" stroke-width="1.15" stroke-linejoin="round" />
        <circle cx="-2.2" cy="-5.5" r="1.05" fill="#451a03" />
        <path d="M 3.5 -6.5 Q 5.5 -2 4.2 5" fill="none" stroke="#92400e" stroke-width="1.1" stroke-linecap="round" />
      </g>
    `;
  };

  S.dominoTile = function (x, y, w, h, horiz) {
    const mx = x + w / 2, my = y + h / 2;
    return `
      <g class="svg-domino-tile">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="5"
          fill="rgba(16,185,129,0.88)" stroke="#ecfdf5" stroke-width="1.5" />
        ${horiz
          ? `<line x1="${mx.toFixed(1)}" y1="${(y + 3).toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(y + h - 3).toFixed(1)}" stroke="#fef08a" stroke-width="1.4" />
             <circle cx="${(x + w * 0.25).toFixed(1)}" cy="${my.toFixed(1)}" r="2" fill="#ffffff" />
             <circle cx="${(x + w * 0.70).toFixed(1)}" cy="${(my - 3.5).toFixed(1)}" r="1.8" fill="#ffffff" />
             <circle cx="${(x + w * 0.80).toFixed(1)}" cy="${(my + 3.5).toFixed(1)}" r="1.8" fill="#ffffff" />`
          : `<line x1="${(x + 3).toFixed(1)}" y1="${my.toFixed(1)}" x2="${(x + w - 3).toFixed(1)}" y2="${my.toFixed(1)}" stroke="#fef08a" stroke-width="1.4" />
             <circle cx="${mx.toFixed(1)}" cy="${(y + h * 0.25).toFixed(1)}" r="2" fill="#ffffff" />
             <circle cx="${(mx - 3.5).toFixed(1)}" cy="${(y + h * 0.70).toFixed(1)}" r="1.8" fill="#ffffff" />
             <circle cx="${(mx + 3.5).toFixed(1)}" cy="${(y + h * 0.80).toFixed(1)}" r="1.8" fill="#ffffff" />`}
      </g>
    `;
  };

  // --------------------------------------------------------------------------
  // 15. KNITTED SOCKS, GLASS MARBLES, PEBBLES, HATS, WHEELS & BEACON TOWERS
  // --------------------------------------------------------------------------
  S.sock = function (cx, cy, color, scale) {
    const s = scale || 1;
    return `
      <g class="svg-sock" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <!-- L-Shaped Knitted Sock -->
        <path d="M -5 -9 L 3 -9 L 3 1 Q 3 4 6 4.5 L 10 5.5 Q 12.5 6.5 11.5 9.5 Q 10.5 11.5 7 11.5 L -2 11.5 Q -5.5 11.5 -5.5 7.5 Z"
          fill="${color}" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1" stroke-linejoin="round" />
        <!-- Ribbed Cuff & Contrasting Heel/Toe -->
        <rect x="-5.2" y="-9.2" width="8.4" height="3.2" rx="0.8" fill="#ffffff" fill-opacity="0.35" />
        <path d="M -5.3 6.5 Q -1.5 6.5 -1.5 11.3 L -3 11.3 Q -5.3 11.3 -5.3 8.5 Z" fill="#ffffff" fill-opacity="0.35" />
      </g>
    `;
  };

  S.marble = function (cx, cy, r, color) {
    return `
      <g class="svg-marble" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle cx="0" cy="0" r="${r}" fill="${color}" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1" />
        <path d="M ${(-r * 0.45).toFixed(1)} ${(r * 0.3).toFixed(1)} Q 0 ${(-r * 0.25).toFixed(1)} ${(r * 0.48).toFixed(1)} ${(-r * 0.2).toFixed(1)}"
          fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round" />
        <circle cx="${(-r * 0.34).toFixed(1)}" cy="${(-r * 0.34).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="#ffffff" fill-opacity="0.85" />
      </g>
    `;
  };

  S.pebble = function (cx, cy, rx, ry, color) {
    return `
      <g class="svg-pebble" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <ellipse cx="0" cy="1.2" rx="${rx}" ry="${ry}" fill="rgba(15,23,42,0.32)" />
        <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${color || '#94a3b8'}" stroke="#e2e8f0" stroke-opacity="0.65" stroke-width="0.9" />
        <ellipse cx="${(-rx * 0.26).toFixed(1)}" cy="${(-ry * 0.28).toFixed(1)}" rx="${(rx * 0.34).toFixed(1)}" ry="${(ry * 0.24).toFixed(1)}" fill="#ffffff" fill-opacity="0.38" />
      </g>
    `;
  };

  S.hat = function (cx, cy, scale, matched, label) {
    const s = scale || 1;
    const body = matched ? '#10b981' : '#475569';
    const band = matched ? '#fde047' : '#38bdf8';
    return `
      <g class="svg-hat" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${s.toFixed(3)})">
        <ellipse cx="0" cy="5.5" rx="13.5" ry="3.4" fill="${body}" stroke="#e2e8f0" stroke-width="0.9" />
        <path d="M -8.5 5 L -6.8 -5.5 Q 0 -7.5 6.8 -5.5 L 8.5 5 Z" fill="${body}" stroke="#e2e8f0" stroke-width="0.9" />
        <rect x="-7.9" y="1.6" width="15.8" height="2.8" fill="${band}" />
        ${label !== undefined ? `<text x="0" y="0.5" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">${label}</text>` : ''}
      </g>
    `;
  };

  S.spokedWheel = function (cx, cy, r, color) {
    const col = color || '#3b82f6';
    let spokes = '';
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const x2 = (r * 0.84 * Math.cos(a)).toFixed(1), y2 = (r * 0.84 * Math.sin(a)).toFixed(1);
      spokes += `<line x1="0" y1="0" x2="${x2}" y2="${y2}" stroke="${col}" stroke-opacity="0.52" stroke-width="${Math.max(1.1, r * 0.032).toFixed(2)}" />`;
    }
    return `
      <g class="svg-spoked-wheel" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle r="${r.toFixed(1)}" fill="${col}" fill-opacity="0.11" stroke="#334155" stroke-width="${Math.max(2.2, r * 0.075).toFixed(2)}" />
        <circle r="${(r * 0.90).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.8" />
        ${spokes}
        <circle r="${Math.max(3.4, r * 0.12).toFixed(1)}" fill="${col}" stroke="#ffffff" stroke-width="1.2" />
      </g>
    `;
  };

  S.steelBall = function (cx, cy, r, color) {
    const col = color || '#10b981';
    return `
      <g class="svg-steel-ball" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle r="${r.toFixed(1)}" fill="${col}" fill-opacity="0.78" stroke="#ecfdf5" stroke-width="1.5" />
        <circle cx="${(-r * 0.3).toFixed(1)}" cy="${(-r * 0.3).toFixed(1)}" r="${Math.max(1.2, r * 0.28).toFixed(1)}" fill="#ffffff" fill-opacity="0.88" />
      </g>
    `;
  };

  S.beaconTower = function (cx, yBase, lit, color, label) {
    const col = color || '#10b981';
    return `
      <g class="svg-beacon" transform="translate(${cx.toFixed(1)},${yBase.toFixed(1)})">
        ${lit ? `
          <polygon points="0,-24 -22,-36 -22,-14" fill="${col}" fill-opacity="0.28" class="fx-beacon-glow" />
          <polygon points="0,-24 22,-36 22,-14" fill="${col}" fill-opacity="0.28" class="fx-beacon-glow" />
        ` : ''}
        <polygon points="-7,0 7,0 4.2,-20 -4.2,-20" fill="#475569" stroke="#cbd5e1" stroke-width="1" />
        <line x1="-5.5" y1="-7" x2="5.5" y2="-7" stroke="#f8fafc" stroke-width="1.4" />
        <line x1="-4.8" y1="-14" x2="4.8" y2="-14" stroke="#f8fafc" stroke-width="1.4" />
        <circle cx="0" cy="-24" r="4.6" fill="${lit ? col : '#334155'}" stroke="#ffffff" stroke-width="1.1" />
        ${label ? `<text x="0" y="13" text-anchor="middle" font-size="10.5" font-weight="800" fill="${lit ? col : 'var(--muted)'}">${label}</text>` : ''}
      </g>
    `;
  };
})();
