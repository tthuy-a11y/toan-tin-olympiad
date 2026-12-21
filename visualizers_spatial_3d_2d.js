/* ==========================================================================
   HIGH-DEFINITION 3D ⇄ 2D SPATIAL GEOMETRY ENGINE (LỚP 6 & LỚP 7)
   • True 3D Isometric/Axonometric Camera Projection + Painter's Algorithm
   • 3-Tone Directional Lighting, Specular Rim Highlights & X-Ray / Explode Views
   • Synchronized Dual-Panel Canvas: [Không Gian 3D] ⇄ [Hạ Chiều Hình Cơ Bản 2D]
   Covers: 109-1..4, 110-1..4, 209-1..4, 210-1..4 + HD Upgrade for 204-1 (g7_antbox)
   ========================================================================== */

(function () {
  const REG = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  // --------------------------------------------------------------------------
  // SHARED 3D CAMERA & SHADED VOXEL / POLYGON RENDERING CORE
  // World coords: x -> Right, y -> Depth (Front=0 .. Back=N), z -> Up
  //Wait: let's standardize: x in [0..Nx] (left->right), y in [0..Ny] (back->front, so y larger = closer to viewer!), z in [0..Nz] (bottom->top)
  // --------------------------------------------------------------------------
  function makeCamera(cx, cy, scale, yawDeg, pitchDeg) {
    const yaw = (yawDeg * Math.PI) / 180;
    const pitch = ((pitchDeg === undefined ? 27 : pitchDeg) * Math.PI) / 180;
    const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);

    return {
      proj(x, y, z) {
        // Rotate around vertical Z axis: x right, y toward front (+y closer)
        const rx = x * cyaw + y * syaw;
        const ry = -x * syaw + y * cyaw; // larger ry = closer to viewer
        const sx = cx + rx * scale;
        const sy = cy + (ry * sp - z * cp) * scale;
        const depth = ry * cp + z * sp; // larger depth = closer to camera
        return { x: sx, y: sy, d: depth };
      },
      // Outward camera ray vector in world coords (pointing toward viewer)
      viewVec: {
        x: -syaw * cp,
        y: cyaw * cp,
        z: sp
      }
    };
  }

  function polyPts(pts) {
    return pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  }

  const PALETTES = {
    sky:     { top: '#7dd3fc', left: '#0ea5e9', right: '#0369a1', stroke: '#e0f2fe' },
    emerald: { top: '#6ee7b7', left: '#10b981', right: '#047857', stroke: '#d1fae5' },
    amber:   { top: '#fde68a', left: '#f59e0b', right: '#b45309', stroke: '#fef3c7' },
    violet:  { top: '#ddd6fe', left: '#8b5cf6', right: '#5b21b6', stroke: '#ede9fe' },
    rose:    { top: '#fda4af', left: '#f43f5e', right: '#be123c', stroke: '#ffe4e6' },
    slate:   { top: '#cbd5e1', left: '#64748b', right: '#334155', stroke: '#f1f5f9' },
    glass:   { top: 'rgba(148,163,184,0.16)', left: 'rgba(100,116,139,0.12)', right: 'rgba(51,65,85,0.14)', stroke: 'rgba(148,163,184,0.34)' }
  };

  // Render an arbitrary list of unit voxels [{x, y, z, pal, alpha, explodeVec, faceColors}]
  // Centered around (ox, oy, oz)
  function renderVoxelsSVG(voxels, cam, center, opts) {
    const o = opts || {};
    const exp = o.explode || 0;
    const faces = [];
    const vv = cam.viewVec;

    const faceDefs = [
      { key: 'zp', n: [0, 0, 1],  shade: 'top',   verts: [[0,0,1],[1,0,1],[1,1,1],[0,1,1]] },
      { key: 'zn', n: [0, 0, -1], shade: 'right', verts: [[0,0,0],[0,1,0],[1,1,0],[1,0,0]] },
      { key: 'yp', n: [0, 1, 0],  shade: 'left',  verts: [[0,1,0],[0,1,1],[1,1,1],[1,1,0]] },
      { key: 'yn', n: [0, -1, 0], shade: 'right', verts: [[0,0,0],[1,0,0],[1,0,1],[0,0,1]] },
      { key: 'xp', n: [1, 0, 0],  shade: 'right', verts: [[1,0,0],[1,1,0],[1,1,1],[1,0,1]] },
      { key: 'xn', n: [-1, 0, 0], shade: 'left',  verts: [[0,0,0],[0,0,1],[0,1,1],[0,1,0]] }
    ];

    const occ = new Set();
    if (!exp && !o.xray) {
      voxels.forEach(v => occ.add(`${v.x},${v.y},${v.z}`));
    }

    voxels.forEach(v => {
      const pal = PALETTES[v.pal || 'sky'] || PALETTES.sky;
      const dx = (v.x + 0.5 - center[0]) * exp;
      const dy = (v.y + 0.5 - center[1]) * exp;
      const dz = (v.z + 0.5 - center[2]) * exp;
      const bx = v.x + dx - center[0];
      const by = v.y + dy - center[1];
      const bz = v.z + dz - center[2];

      faceDefs.forEach(fd => {
        const dot = fd.n[0] * vv.x + fd.n[1] * vv.y + fd.n[2] * vv.z;
        if (!o.xray && dot <= 0.001) return; // Back-face culling
        if (!exp && !o.xray) {
          const nk = `${v.x + fd.n[0]},${v.y + fd.n[1]},${v.z + fd.n[2]}`;
          if (occ.has(nk)) return; // Hidden internal shared face
        }
        const p2d = fd.verts.map(vt => cam.proj(bx + vt[0], by + vt[1], bz + vt[2]));
        const avgD = (p2d[0].d + p2d[1].d + p2d[2].d + p2d[3].d) * 0.25;
        let fill = (v.faceColors && v.faceColors[fd.key]) ? v.faceColors[fd.key] : pal[fd.shade];
        faces.push({
          d: avgD,
          pts: polyPts(p2d),
          fill,
          stroke: v.stroke || pal.stroke,
          sw: v.sw || 1.05,
          op: v.alpha !== undefined ? v.alpha : 1
        });
      });
    });

    faces.sort((a, b) => a.d - b.d);
    return faces.map(f =>
      `<polygon points="${f.pts}" fill="${f.fill}" fill-opacity="${f.op}" stroke="${f.stroke}" stroke-width="${f.sw}" stroke-linejoin="round" />`
    ).join('');
  }

  function dualFrameDefs(leftTitle, rightTitle) {
    return `
      <defs>
        <linearGradient id="sp-panel3d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(56,189,248,0.10)" />
          <stop offset="100%" stop-color="rgba(16,185,129,0.04)" />
        </linearGradient>
        <linearGradient id="sp-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#0284c7" stop-opacity="0.86" />
        </linearGradient>
        <linearGradient id="sp-water-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.68" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="236" height="280" rx="12" fill="url(#sp-panel3d)" stroke="var(--border)" stroke-width="1.3" />
      <text x="16" y="24" font-size="12" font-weight="850" fill="#38bdf8">🧊 ${leftTitle}</text>

      <rect x="250" y="6" width="264" height="280" rx="12" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.3" />
      <text x="260" y="24" font-size="12" font-weight="850" fill="#10b981">📐 ${rightTitle}</text>
    `;
  }

  function draw2DGrid(x0, y0, cell, rows, cols, cellFn, title, titleColor) {
    let out = title ? `<text x="${x0 + (cols * cell) / 2}" y="${y0 - 6}" text-anchor="middle" font-size="12" font-weight="800" fill="${titleColor || 'var(--fg)'}">${title}</text>` : '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const st = cellFn(r, c) || {};
        const x = x0 + c * cell, y = y0 + r * cell;
        out += `<rect x="${x}" y="${y}" width="${cell - 1.5}" height="${cell - 1.5}" rx="3.5"
          fill="${st.fill || 'rgba(148,163,184,0.10)'}"
          stroke="${st.stroke || 'var(--border)'}" stroke-width="${st.sw || 1.1}" />`;
        if (st.text !== undefined && st.text !== '') {
          out += `<text x="${x + (cell - 1.5) / 2}" y="${y + (cell - 1.5) / 2 + 4.2}" text-anchor="middle" font-size="${st.fs || 12}" font-weight="850" fill="${st.tc || 'var(--fg)'}">${st.text}</text>`;
        }
      }
    }
    return out;
  }

  // ==========================================================================
  // 109-1 (g6_proj3d): HÌNH CHIẾU 3 HƯỚNG THÁP 14 KHỐI -> 3 MẶT PHẲNG 2D
  // ==========================================================================
  REG.g6_proj3d = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp109-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Góc xoay 3D: <b id="sp109-ang" class="readout-mono">38°</b></span>
          <input id="sp109-yaw" type="range" min="-35" max="75" value="38" class="ctrl-slider" style="max-width:170px" />
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn stepper-btn" data-v="38">Góc chuẩn</button>
            <button type="button" class="btn stepper-btn" data-v="0">Nhìn Trước</button>
            <button type="button" class="btn stepper-btn" data-v="88">Nhìn Phải</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="sp109-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#sp109-svg');
    const yawIn = el.querySelector('#sp109-yaw');

    // Heights on 3x3 base: r=0(back)..2(front), c=0(left)..2(right)
    const H = [
      [3, 2, 1],
      [2, 2, 1],
      [1, 1, 1]
    ];

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      const pitch = stage === 1 && yaw === 38 ? 34 : 27;
      el.querySelector('#sp109-ang').textContent = `${yaw}°`;

      const cam = makeCamera(122, 174, 28, yaw, pitch);
      const voxels = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          for (let z = 0; z < H[r][c]; z++) {
            const fc = {};
            if (stage >= 1) fc.zp = '#34d399';
            if (stage >= 2) fc.yp = '#38bdf8';
            if (stage >= 3) fc.xp = '#fbbf24';
            voxels.push({ x: c, y: r, z, pal: 'slate', faceColors: fc });
          }
        }
      }

      const voxSvg = renderVoxelsSVG(voxels, cam, [1.5, 1.5, 1.2]);

      // 3 2D Projections on the right panel
      const gTop = draw2DGrid(272, 54, 21, 3, 3, () => ({
        fill: stage >= 1 ? 'rgba(16,185,129,0.34)' : 'rgba(148,163,184,0.10)',
        stroke: stage >= 1 ? '#10b981' : 'var(--border)',
        sw: stage >= 1 ? 1.7 : 1
      }), 'Trên (9 ô)', '#10b981');

      const frontCols = [3, 2, 1];
      const gFront = draw2DGrid(392, 54, 21, 3, 3, (r, c) => {
        const on = (3 - r) <= frontCols[c];
        return {
          fill: on ? (stage >= 2 ? 'rgba(56,189,248,0.36)' : 'rgba(148,163,184,0.15)') : 'transparent',
          stroke: on ? (stage >= 2 ? '#0ea5e9' : 'var(--border)') : 'rgba(148,163,184,0.18)',
          sw: on && stage >= 2 ? 1.7 : 1
        };
      }, 'Trước (6 ô)', '#38bdf8');

      const rightCols = [3, 2, 1];
      const gRight = draw2DGrid(272, 152, 21, 3, 3, (r, c) => {
        const on = (3 - r) <= rightCols[2 - c];
        return {
          fill: on ? (stage >= 3 ? 'rgba(245,158,11,0.36)' : 'rgba(148,163,184,0.15)') : 'transparent',
          stroke: on ? (stage >= 3 ? '#f59e0b' : 'var(--border)') : 'rgba(148,163,184,0.18)',
          sw: on && stage >= 3 ? 1.7 : 1
        };
      }, 'Phải (6 ô)', '#f59e0b');

      const sumCard = `
        <rect x="352" y="148" width="132" height="68" rx="10" fill="var(--card)" stroke="${stage >= 4 ? '#10b981' : 'var(--border)'}" stroke-width="${stage >= 4 ? 2 : 1.2}" />
        <text x="418" y="167" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Tổng 3 hình chiếu</text>
        <text x="418" y="187" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">${stage >= 1 ? '9' : '?'} + ${stage >= 2 ? '6' : '?'} + ${stage >= 3 ? '6' : '?'} = ${stage >= 3 ? '21' : '?'}</text>
        <text x="418" y="207" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">${stage >= 4 ? '× 2 = 42 cm² ★' : 'Nhân đôi 6 hướng'}</text>
      `;

      svg.innerHTML = `
        ${dualFrameDefs('KHỐI BẬC THANG 3D (14 KHỐI)', '3 HÌNH CHIẾU PHẲNG 2D')}
        ${voxSvg}
        <text x="124" y="268" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Tầng: 9 + 4 + 1 = 14 khối gỗ</text>
        ${gTop}
        ${gFront}
        ${gRight}
        ${sumCard}
        <rect x="264" y="230" width="218" height="44" rx="9" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.38)" />
        <text x="373" y="249" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Công thức Hạ chiều Không হốc lõm:</text>
        <text x="373" y="266" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">S = 2 × (S_trên + S_trước + S_phải)</text>
      `.replace('Không হốc', 'Không hốc');

      const info = el.querySelector('#sp109-info');
      const msgs = [
        '<b>Bước 0:</b> Tháp 14 khối lập phương 3D. Kéo thanh xoay 3D để quan sát từ mọi phía trước khi chiếu phẳng.',
        '<b>Bước 1 (Chiếu Bằng — Màu xanh lá):</b> Mọi mặt hướng lên trời ghép khít thành hình vuông phẳng <code>3 × 3 = 9 cm²</code> (bằng luôn mặt đáy!).',
        '<b>Bước 2 (Chiếu Đứng — Màu xanh dương):</b> Nhìn thẳng từ phía trước thấy bậc thang phẳng <code>3 + 2 + 1 = 6 cm²</code> (bằng mặt sau!).',
        '<b>Bước 3 (Chiếu Cạnh — Màu vàng):</b> Nhìn từ bên phải thấy bậc thang phẳng <code>3 + 2 + 1 = 6 cm²</code> (bằng mặt trái!).',
        '<span style="color:var(--primary);font-weight:800;">★ Đáp án: S_toàn_phần = 2 × (9 + 6 + 6) = 2 × 21 = 42 cm²!</span>'
      ];
      info.innerHTML = msgs[stage];
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    yawIn.oninput = render;
    el.querySelectorAll('[data-v]').forEach(b => {
      b.onclick = () => { yawIn.value = b.getAttribute('data-v'); render(); };
    });
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 109-2: KHOÉT GÓC (ΔS = 0) VS KHOÉT GIẾNG TÂM MẶT TRÊN (ΔS = +4) TRÊN 3×3×3
  // ==========================================================================
  regVar('109-2', 'So Sánh Khoét Đỉnh Góc (ΔS = 0) & Khoét Giếng Tâm Mặt (ΔS = +4) Trên Khối 3×3×3', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khối lập phương đặc <code>3 × 3 × 3</code> (27 khối) có diện tích toàn phần <code>S₀ = 6 × 9 = 54 cm²</code>.',
    '👣 <b>Bước 1/4:</b> Tháo 1 khối ở <b>đỉnh góc trên-trước-phải</b> — mất 3 mặt cũ nhưng lộ đúng 3 mặt mới ⇒ <b>ΔS₁ = 0</b>!',
    '🔎 <b>Bước 2/4:</b> Tháo tiếp 1 khối ở <b>tâm mặt trên</b> — tạo thành giếng sâu 1 cm có đáy bù mặt nắp nhưng phát sinh <b>4 vách đứng màu cam</b>!',
    '📐 <b>Bước 3/4:</b> Cả 3 hình chiếu ngoài vẫn là <code>3 × 3 = 9</code>, riêng 4 vách đứng trong giếng cộng thêm <b>ΔS₂ = +4 cm²</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích toàn phần mới tăng lên <b>54 + 0 + 4 = 58 cm²</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp109b-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Xoay 3D: <b id="sp109b-ang" class="readout-mono">35°</b></span>
          <input id="sp109b-yaw" type="range" min="-40" max="75" value="35" class="ctrl-slider" style="max-width:150px" />
          <button type="button" id="sp109b-c1" class="btn stepper-btn">Khoét góc</button>
          <button type="button" id="sp109b-c2" class="btn btn-amber stepper-btn">Khoét tâm mặt</button>
        </div>
        <div class="readout-box readout-mono" id="sp109b-info"></div>
      </div>
    `;
    let stage = 0, cutCorner = false, cutCenter = false;
    const svg = el.querySelector('#sp109b-svg'), yawIn = el.querySelector('#sp109b-yaw');

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      el.querySelector('#sp109b-ang').textContent = `${yaw}°`;
      const cam = makeCamera(124, 178, 28, yaw, 29);

      const voxels = [];
      for (let x = 0; x < 3; x++) {
        for (let y = 0; y < 3; y++) {
          for (let z = 0; z < 3; z++) {
            if (cutCorner && x === 2 && y === 2 && z === 2) continue;
            if (cutCenter && x === 1 && y === 1 && z === 2) continue;
            const fc = {};
            // Highlight exposed replacement faces at corner (2,2,2) in emerald
            if (cutCorner) {
              if (x === 1 && y === 2 && z === 2) fc.xp = '#34d399';
              if (x === 2 && y === 1 && z === 2) fc.yp = '#34d399';
              if (x === 2 && y === 2 && z === 1) fc.zp = '#34d399';
            }
            // Highlight 4 hidden inner well walls around (1,1,2) in bright amber/rose!
            if (cutCenter) {
              if (x === 1 && y === 1 && z === 1) fc.zp = '#38bdf8';
              if (x === 0 && y === 1 && z === 2) fc.xp = '#f59e0b';
              if (x === 2 && y === 1 && z === 2) fc.xn = '#f59e0b';
              if (x === 1 && y === 0 && z === 2) fc.yp = '#f59e0b';
              if (x === 1 && y === 2 && z === 2) fc.yn = '#f59e0b';
            }
            voxels.push({ x, y, z, pal: 'sky', faceColors: fc });
          }
        }
      }

      const dS1 = cutCorner ? 0 : 0;
      const dS2 = cutCenter ? 4 : 0;
      const totalS = 54 + dS1 + dS2;

      const topWellGrid = draw2DGrid(295, 52, 34, 3, 3, (r, c) => {
        if (cutCenter && r === 1 && c === 1) {
          return { fill: 'rgba(245,158,11,0.28)', stroke: '#f59e0b', sw: 2.4, text: '+4 vách', fs: 10.5, tc: '#f59e0b' };
        }
        if (cutCorner && r === 2 && c === 2) {
          return { fill: 'rgba(16,185,129,0.26)', stroke: '#10b981', sw: 2.2, text: 'Δ=0', fs: 11, tc: '#10b981' };
        }
        return { fill: 'rgba(56,189,248,0.20)', stroke: '#0ea5e9', text: '1' };
      }, 'Mặt Trên 2D & Giải Phẫu Hốc Lõm', 'var(--fg)');

      svg.innerHTML = `
        ${dualFrameDefs('KHỐI 3×3×3 KHOÉT BIẾN ĐỔI', 'PHÂN TÍCH VI PHÂN ΔS (2D)')}
        ${renderVoxelsSVG(voxels, cam, [1.5, 1.5, 1.5])}
        ${topWellGrid}
        <rect x="266" y="170" width="214" height="102" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="278" y="191" font-size="12.5" font-weight="800" fill="var(--fg)">• Gốc 3×3×3: <tspan fill="#38bdf8">S₀ = 6 × 9 = 54 cm²</tspan></text>
        <text x="278" y="213" font-size="12.5" font-weight="800" fill="${cutCorner ? '#10b981' : 'var(--muted)'}">• Khoét góc: −3 cũ + 3 mới = 0 cm²</text>
        <text x="278" y="235" font-size="12.5" font-weight="800" fill="${cutCenter ? '#f59e0b' : 'var(--muted)'}">• Khoét tâm: −1 nắp + 5 hốc = +4 cm²</text>
        <text x="373" y="261" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">Tổng S = ${totalS} cm²</text>
      `;

      el.querySelector('#sp109b-info').innerHTML =
        `Đang còn <b>${27 - (cutCorner ? 1 : 0) - (cutCenter ? 1 : 0)}</b> khối đơn vị | Diện tích toàn phần: <b>${totalS} cm²</b> ${cutCenter ? '(4 vách đứng màu vàng cam trong giếng làm tăng +4 cm²!)' : ''}`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      cutCorner = st >= 1;
      cutCenter = st >= 2;
      render();
    };
    yawIn.oninput = render;
    el.querySelector('#sp109b-c1').onclick = () => { cutCorner = !cutCorner; render(); };
    el.querySelector('#sp109b-c2').onclick = () => { cutCenter = !cutCenter; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 109-3: SUY LUẬN NGƯỢC TỪ 2 HÌNH CHIẾU [3,2,1] -> MAX M=14 VS MIN m=6
  // ==========================================================================
  regVar('109-3', 'Suy Luận Ngược Từ 2 Hình Chiếu 2D [3, 2, 1]: Cực Đại M = 14 Khối vs Cực Tiểu m = 6 Khối', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đế <code>3 × 3</code> chưa biết số gạch từng ô, chỉ biết bóng chiếu Trước <code>[3,2,1]</code> và bóng chiếu Phải <code>[3,2,1]</code>.',
    '👣 <b>Bước 1/4:</b> Chuyển vật thể 3D về <b>Ma trận độ cao 2D <code>h(r,c)</code></b> có trần hàng <code>[3,2,1]</code> và trần cột <code>[3,2,1]</code>.',
    '🏰 <b>Bước 2/4:</b> Cấu hình <b>NHIỀU NHẤT <code>M = 14</code> khối</b> — điền <code>min(R_r, C_c)</code> vào kín cả 9 ô!',
    '🧱 <b>Bước 3/4:</b> Cấu hình <b>ÍT NHẤT <code>m = 6</code> khối</b> — rút sạch 8 khối núp bóng, chỉ giữ 3 trụ đường chéo <code>(3, 2, 1)</code> mà bóng chiếu 2D không đổi!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chênh lệch số khối <b>M − m = 14 − 6 = 8 khối</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp109c-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" id="sp109c-max" class="btn btn-primary stepper-btn">🏰 Xếp Cực Đại (M = 14)</button>
            <button type="button" id="sp109c-min" class="btn btn-amber stepper-btn">🧱 Xếp Cực Tiểu (m = 6)</button>
          </div>
          <input id="sp109c-yaw" type="range" min="-35" max="75" value="36" class="ctrl-slider" style="max-width:140px" />
        </div>
        <div class="readout-box readout-mono" id="sp109c-info"></div>
      </div>
    `;
    let mode = 'max', stage = 0;
    const svg = el.querySelector('#sp109c-svg'), yawIn = el.querySelector('#sp109c-yaw');
    const M_GRID = [[3, 2, 1], [2, 2, 1], [1, 1, 1]];
    const m_GRID = [[3, 0, 0], [0, 2, 0], [0, 0, 1]];

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      const cam = makeCamera(122, 178, 28, yaw, 28);
      const G = mode === 'min' ? m_GRID : M_GRID;
      const voxels = [];
      let cnt = 0;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const h = stage === 0 ? 0 : G[r][c];
          cnt += h;
          const isDiag = (r === c);
          for (let z = 0; z < h; z++) {
            voxels.push({ x: c, y: r, z, pal: isDiag ? 'emerald' : 'amber' });
          }
        }
      }

      // Draw floor 3x3 wireframe
      let floorSvg = '';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const pts = [[0,0],[1,0],[1,1],[0,1]].map(([dx,dy]) => cam.proj(c+dx-1.5, r+dy-1.5, -1.3));
          floorSvg += `<polygon points="${polyPts(pts)}" fill="rgba(148,163,184,0.10)" stroke="rgba(148,163,184,0.35)" stroke-width="1" />`;
        }
      }

      const mat2D = draw2DGrid(272, 54, 30, 3, 3, (r, c) => {
        const val = stage === 0 ? '?' : G[r][c];
        const diag = r === c;
        return {
          fill: stage === 0 ? 'rgba(148,163,184,0.1)' : (val > 0 ? (diag ? 'rgba(16,185,129,0.30)' : 'rgba(245,158,11,0.28)') : 'rgba(148,163,184,0.06)'),
          stroke: diag && stage > 0 ? '#10b981' : 'var(--border)',
          sw: diag && stage > 0 ? 2 : 1.1,
          text: String(val),
          fs: 13.5
        };
      }, 'Bảng Độ Cao 2D h(r,c)', '#10b981');

      const shadowFront = draw2DGrid(394, 54, 24, 3, 3, (r, c) => {
        const on = (3 - r) <= [3, 2, 1][c];
        return {
          fill: on ? 'rgba(56,189,248,0.36)' : 'transparent',
          stroke: on ? '#0ea5e9' : 'rgba(148,163,184,0.15)'
        };
      }, 'Bóng Trước/Phải', '#38bdf8');

      svg.innerHTML = `
        ${dualFrameDefs(stage === 0 ? 'ĐẾ 3×3 CHƯA ĐẶT KHỐI' : (mode === 'max' ? 'CỰC ĐẠI M = 14 KHỐI' : 'CỰC TIỂU m = 6 KHỐI'), 'MA TRẬN ĐỘ CAO & BÓNG 2D')}
        ${floorSvg}
        ${renderVoxelsSVG(voxels, cam, [1.5, 1.5, 1.3])}
        ${mat2D}
        <text x="317" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">Max cột: [3, 2, 1] ✓</text>
        <text x="317" y="177" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">Max hàng: [3, 2, 1] ✓</text>
        ${shadowFront}
        <rect x="266" y="194" width="214" height="78" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="373" y="216" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Xanh lá: 3 trụ xương sống (6 khối)</text>
        <text x="373" y="236" text-anchor="middle" font-size="12.5" font-weight="800" fill="#f59e0b">Vàng cam: 8 khối núp bóng có thể rút</text>
        <text x="373" y="259" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">Hiệu M − m = 14 − 6 = 8 khối ★</text>
      `;

      el.querySelector('#sp109c-info').innerHTML = stage === 0
        ? 'Hãy bấm <b>▶ Bước tiếp theo</b> hoặc chuyển đổi qua lại giữa 2 nút <b>Cực Đại (14)</b> và <b>Cực Tiểu (6)</b> để thấy bóng chiếu 2D giống hệt nhau!'
        : `Đang hiển thị: <b>${mode === 'max' ? 'Cực đại M = 14 khối' : 'Cực tiểu m = 6 khối'}</b> — cả hai đều cho bóng chiếu Trước = Phải = <code>[3, 2, 1]</code> ⇒ <b>M − m = 8</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      mode = (st === 3) ? 'min' : 'max';
      render();
    };
    yawIn.oninput = render;
    el.querySelector('#sp109c-max').onclick = () => { stage = Math.max(stage, 2); mode = 'max'; render(); };
    el.querySelector('#sp109c-min').onclick = () => { stage = Math.max(stage, 3); mode = 'min'; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 109-4: KHỐI LẬP PHƯƠNG 4×4×4 KHOAN 3 ĐƯỜNG HẦM 2×2 XUYÊN TÂM (S = 120 cm²)
  // ==========================================================================
  regVar('109-4', 'Khối Khung 4×4×4 Khoan 3 Đường Hầm 2×2 Xuyên Tâm: 72 cm² Mặt Ngoài + 48 cm² Vách Hầm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khối lập phương <code>4 × 4 × 4</code> sau khi khoan 3 đường hầm <code>2 × 2</code> xuyên tâm còn lại bộ khung 32 khối.',
    '👣 <b>Bước 1/4:</b> Xét 6 mặt vỏ ngoài — mỗi mặt <code>4 × 4 = 16</code> thủng cửa sổ <code>2 × 2 = 4</code> còn <code>12 cm²</code> ⇒ <b>S_ngoài = 6 × 12 = 72 cm²</b>.',
    '🔎 <b>Bước 2/4:</b> Bật Tia X soi vào trong — từ buồng rỗng tâm <code>2×2×2</code> tỏa ra <b>6 cổ hầm</b> vuông <code>2×2</code> sâu <code>1 cm</code>!',
    '📐 <b>Bước 3/4:</b> Trải phẳng 1 cổ hầm ra dải chữ nhật <code>8 × 1 = 8 cm²</code> (4 vách màu vàng cam) ⇒ 6 cổ hầm có <b>6 × 8 = 48 cm²</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng diện tích toàn phần = <b>72 + 48 = 120 cm²</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp109d-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Xoay khung 3D:</span>
          <input id="sp109d-yaw" type="range" min="-45" max="75" value="32" class="ctrl-slider" style="max-width:165px" />
          <button type="button" id="sp109d-xr" class="btn btn-amber stepper-btn">🔍 Bật/Tắt Tia X xuyên hầm</button>
        </div>
        <div class="readout-box readout-mono" id="sp109d-info"></div>
      </div>
    `;
    let stage = 0, xray = false;
    const svg = el.querySelector('#sp109d-svg'), yawIn = el.querySelector('#sp109d-yaw');

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      const cam = makeCamera(124, 178, 22.5, yaw, 27);
      const voxels = [];
      for (let x = 0; x < 4; x++) {
        for (let y = 0; y < 4; y++) {
          for (let z = 0; z < 4; z++) {
            const midCnt = (x === 1 || x === 2 ? 1 : 0) + (y === 1 || y === 2 ? 1 : 0) + (z === 1 || z === 2 ? 1 : 0);
            if (midCnt >= 2) continue; // Drilled out!
            const isCorner = (midCnt === 0);
            const fc = {};
            if (stage >= 2 && !isCorner) {
              // Color inner tunnel-facing walls bright amber!
              if (x === 0) fc.xp = '#f59e0b';
              if (x === 3) fc.xn = '#f59e0b';
              if (y === 0) fc.yp = '#f59e0b';
              if (y === 3) fc.yn = '#f59e0b';
              if (z === 0) fc.zp = '#f59e0b';
              if (z === 3) fc.zn = '#f59e0b';
            }
            voxels.push({
              x, y, z,
              pal: isCorner ? 'violet' : 'sky',
              alpha: xray ? 0.56 : 1,
              faceColors: fc
            });
          }
        }
      }

      const face2D = draw2DGrid(272, 48, 22, 4, 4, (r, c) => {
        const hole = (r === 1 || r === 2) && (c === 1 || c === 2);
        return {
          fill: hole ? 'transparent' : (stage >= 1 ? 'rgba(56,189,248,0.34)' : 'rgba(148,163,184,0.14)'),
          stroke: hole ? '#f59e0b' : '#0ea5e9',
          sw: hole ? 1.8 : 1.2,
          text: hole ? '' : '1',
          fs: 11.5
        };
      }, '1 Mặt Ngoài (16−4=12)', '#38bdf8');

      const collar2D = draw2DGrid(382, 70, 22, 2, 4, () => ({
        fill: stage >= 3 ? 'rgba(245,158,11,0.36)' : 'rgba(148,163,184,0.12)',
        stroke: stage >= 3 ? '#f59e0b' : 'var(--border)',
        text: '1',
        fs: 11.5
      }), 'Trải 1 Cổ Hầm (8 cm²)', '#f59e0b');

      svg.innerHTML = `
        ${dualFrameDefs('KHUNG 4×4×4 ĐỤC 3 HẦM (32 KHỐI)', 'TÁCH VỎ NGOÀI 2D + 6 CỔ HẦM')}
        ${renderVoxelsSVG(voxels, cam, [2, 2, 2], { xray })}
        ${face2D}
        ${collar2D}
        <rect x="266" y="154" width="214" height="118" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="278" y="176" font-size="12.5" font-weight="800" fill="#38bdf8">1. Vỏ ngoài: 6 × 12 = ${stage >= 1 ? '72 cm²' : '? cm²'}</text>
        <text x="278" y="199" font-size="12.5" font-weight="800" fill="#f59e0b">2. Vách 6 cổ hầm: 6 × 8 = ${stage >= 3 ? '48 cm²' : '? cm²'}</text>
        <text x="278" y="221" font-size="12" font-weight="700" fill="var(--muted)">(Kiểm chứng: 32×6 − 2×36 mối dán)</text>
        <text x="373" y="253" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">${stage >= 4 ? '★ S_tp = 72 + 48 = 120 cm²' : 'S_tp = S_ngoài + S_hầm'}</text>
      `;

      el.querySelector('#sp109d-info').innerHTML =
        `Khung còn <code>8 đỉnh + 24 cạnh = 32 khối</code> | Chế độ Tia X: <b>${xray ? 'ĐANG BẬT (nhìn xuyên vách hầm màu cam)' : 'TẮT'}</b> | <code>72 + 48 = 120 cm²</code>.`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      xray = (st === 2 || st === 3);
      render();
    };
    yawIn.oninput = render;
    el.querySelector('#sp109d-xr').onclick = () => { xray = !xray; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // TRUE 3D HINGE-FOLDING ENGINE FOR CUBE NETS (USED BY 110-1, 110-3, 110-4)
  // Folds any tree of 2D grid squares smoothly from fold=0 (flat) to fold=1 (90° cube)
  // ==========================================================================
  function vecAdd(a, b) { return [a[0]+b[0], a[1]+b[1], a[2]+b[2]]; }
  function vecSub(a, b) { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
  function vecScale(a, s) { return [a[0]*s, a[1]*s, a[2]*s]; }
  function vecDot(a, b) { return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }
  function vecCross(a, b) {
    return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  }
  // Rodrigues rotation of point P around axis through O with unit dir U by angle theta
  function rotAroundAxis(P, O, U, theta) {
    const v = vecSub(P, O);
    const c = Math.cos(theta), s = Math.sin(theta);
    const uDotV = vecDot(U, v);
    const uCrossV = vecCross(U, v);
    const r = [
      v[0]*c + uCrossV[0]*s + U[0]*uDotV*(1 - c),
      v[1]*c + uCrossV[1]*s + U[1]*uDotV*(1 - c),
      v[2]*c + uCrossV[2]*s + U[2]*uDotV*(1 - c)
    ];
    return vecAdd(O, r);
  }

  // Build 3D folded polygons for a net rooted at rootIdx
  // Each node: { id, r, c, parent, dir ('N'|'S'|'W'|'E'), label, color, stroke }
  function foldNet3D(nodes, foldT) {
    const angle = foldT * (Math.PI / 2);
    // Initial flat coordinates in XY plane (z = 0): col -> x, row -> y (front)
    const r0 = nodes[0].r, c0 = nodes[0].c;
    const quads = nodes.map(nd => {
      const x = nd.c - c0 - 0.5, y = nd.r - r0 - 0.5;
      return {
        nd,
        corners: [[x, y, 0], [x+1, y, 0], [x+1, y+1, 0], [x, y+1, 0]],
        center: [x+0.5, y+0.5, 0]
      };
    });

    // Children adjacency list
    const children = nodes.map(() => []);
    nodes.forEach((nd, i) => { if (nd.parent >= 0) children[nd.parent].push(i); });

    function collectSubtree(idx, arr) {
      arr.push(idx);
      children[idx].forEach(ch => collectSubtree(ch, arr));
      return arr;
    }

    // Traverse top-down: rotate entire child subtree around parent's hinge edge so normals fold UP (+Z)!
    function foldRec(pIdx) {
      const pCorners = quads[pIdx].corners;
      // Parent upward normal = normalize((C1-C0) x (C3-C0)) -> initially +x x +y = +z
      children[pIdx].forEach(chIdx => {
        const dir = nodes[chIdx].dir;
        // Corners order: 0:(x,y) NW, 1:(x+1,y) NE, 2:(x+1,y+1) SE, 3:(x,y+1) SW (x Right, y Down => +x x +y = +z Up!)
        // Choose hinge A -> B so right-hand rule U x V points toward +Z (folds every flap cleanly UPWARD into a closed cube!)
        let A, B;
        if (dir === 'N') { A = pCorners[1]; B = pCorners[0]; }      // U = -x: (-x) x (-y) = +z!
        else if (dir === 'S') { A = pCorners[3]; B = pCorners[2]; } // U = +x: (+x) x (+y) = +z!
        else if (dir === 'E') { A = pCorners[2]; B = pCorners[1]; } // U = -y: (-y) x (+x) = +z!
        else if (dir === 'W') { A = pCorners[0]; B = pCorners[3]; } // U = +y: (+y) x (-x) = +z!
        const rawU = vecSub(B, A);
        const len = Math.hypot(rawU[0], rawU[1], rawU[2]) || 1;
        const U = vecScale(rawU, 1 / len);

        const sub = collectSubtree(chIdx, []);
        sub.forEach(si => {
          quads[si].corners = quads[si].corners.map(pt => rotAroundAxis(pt, A, U, angle));
          quads[si].center = rotAroundAxis(quads[si].center, A, U, angle);
        });
        foldRec(chIdx);
      });
    }
    foldRec(0);
    return quads;
  }

  function pointInQuad2D(pt, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
      const intersect = ((yi > pt.y) !== (yj > pt.y)) &&
        (pt.x < ((xj - xi) * (pt.y - yi)) / ((yj - yi) || 1e-6) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function renderFoldedQuadsSVG(quads, cam) {
    const items = quads.map(q => {
      const p2 = q.corners.map(pt => cam.proj(pt[0], pt[1], pt[2]));
      const c2 = cam.proj(q.center[0], q.center[1], q.center[2]);
      const avgD = (p2[0].d + p2[1].d + p2[2].d + p2[3].d) * 0.25;
      return { q, p2, c2, d: avgD };
    });
    items.sort((a, b) => a.d - b.d);
    return items.map((it, idx) => {
      // Hide occluded back-face labels when a nearer face covers or sits directly over this face's label center
      let occluded = false;
      for (let j = idx + 1; j < items.length; j++) {
        const front = items[j];
        if (pointInQuad2D(it.c2, front.p2) ||
            (Math.abs(front.c2.x - it.c2.x) < 34 && Math.abs(front.c2.y - it.c2.y) < 17)) {
          occluded = true;
          break;
        }
      }
      const fs = String(it.q.nd.label || '').length >= 4 ? '12.2' : '14';
      return `
      <g>
        <polygon points="${polyPts(it.p2)}" fill="${it.q.nd.color}" stroke="${it.q.nd.stroke || '#f8fafc'}" stroke-width="1.8" stroke-linejoin="round" />
        ${occluded ? '' : `<text x="${it.c2.x.toFixed(1)}" y="${(it.c2.y + 4.5).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="#ffffff">${it.q.nd.label}</text>`}
      </g>
    `;
    }).join('');
  }

  // ==========================================================================
  // 110-1 (g6_cubenet): GẤP LƯỚI BẬC THANG Z 2D ⇄ LẬP PHƯƠNG 3D (ĐÁP SỐ 465)
  // ==========================================================================
  REG.g6_cubenet = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp110-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Gấp 2D → 3D: <b id="sp110-flbl" class="readout-mono">0%</b></span>
          <input id="sp110-fold" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:160px" />
          <span>🔄 Xoay:</span>
          <input id="sp110-yaw" type="range" min="-50" max="80" value="34" class="ctrl-slider" style="max-width:110px" />
        </div>
        <div class="readout-box readout-mono" id="sp110-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#sp110-svg'), foldIn = el.querySelector('#sp110-fold'), yawIn = el.querySelector('#sp110-yaw');

    function render() {
      const foldT = parseInt(foldIn.value, 10) / 100;
      const yaw = parseInt(yawIn.value, 10);
      el.querySelector('#sp110-flbl').textContent = `${Math.round(foldT * 100)}%`;

      // Color pairs progressively by stage!
      const c35 = stage >= 1 ? 'rgba(16,185,129,0.82)' : 'rgba(59,130,246,0.65)';
      const c14 = stage >= 2 ? 'rgba(245,158,11,0.85)' : 'rgba(59,130,246,0.65)';
      const c26 = stage >= 3 ? 'rgba(139,92,246,0.85)' : 'rgba(59,130,246,0.65)';

      // Root at [3] (r=1, c=1)
      const nodes = [
        { id: 3, r: 1, c: 1, parent: -1, dir: '',  label: '3', color: c35 },
        { id: 2, r: 0, c: 1, parent: 0,  dir: 'N', label: '2', color: c26 },
        { id: 1, r: 0, c: 0, parent: 1,  dir: 'W', label: '1', color: c14 },
        { id: 4, r: 1, c: 2, parent: 0,  dir: 'E', label: '4', color: c14 },
        { id: 5, r: 1, c: 3, parent: 3,  dir: 'E', label: '5', color: c35 },
        { id: 6, r: 2, c: 3, parent: 4,  dir: 'S', label: '6', color: c26 }
      ];

      const cam = makeCamera(122, 172, 45, yaw, 28);
      const quads = foldNet3D(nodes, foldT);

      // Right side: 2D Z-net + 90-degree L-corner rolling ghost square [1']
      const ox = 276, oy = 46, cs = 40;
      const flatCells = [
        { r: 0, c: 0, lbl: '1', fill: stage >= 2 ? 'rgba(245,158,11,0.34)' : 'rgba(59,130,246,0.18)', st: stage >= 2 ? '#f59e0b' : '#3b82f6' },
        { r: 0, c: 1, lbl: '2', fill: stage >= 3 ? 'rgba(139,92,246,0.34)' : 'rgba(59,130,246,0.18)', st: stage >= 3 ? '#8b5cf6' : '#3b82f6' },
        { r: 1, c: 1, lbl: '3', fill: stage >= 1 ? 'rgba(16,185,129,0.34)' : 'rgba(59,130,246,0.18)', st: stage >= 1 ? '#10b981' : '#3b82f6' },
        { r: 1, c: 2, lbl: '4', fill: stage >= 2 ? 'rgba(245,158,11,0.34)' : 'rgba(59,130,246,0.18)', st: stage >= 2 ? '#f59e0b' : '#3b82f6' },
        { r: 1, c: 3, lbl: '5', fill: stage >= 1 ? 'rgba(16,185,129,0.34)' : 'rgba(59,130,246,0.18)', st: stage >= 1 ? '#10b981' : '#3b82f6' },
        { r: 2, c: 3, lbl: '6', fill: stage >= 3 ? 'rgba(139,92,246,0.34)' : 'rgba(59,130,246,0.18)', st: stage >= 3 ? '#8b5cf6' : '#3b82f6' }
      ];

      let net2D = flatCells.map(fc => `
        <rect x="${ox + fc.c * cs}" y="${oy + fc.r * cs}" width="${cs - 3}" height="${cs - 3}" rx="6" fill="${fc.fill}" stroke="${fc.st}" stroke-width="2" />
        <text x="${ox + fc.c * cs + (cs - 3)/2}" y="${oy + fc.r * cs + 24}" text-anchor="middle" font-size="15" font-weight="900" fill="var(--fg)">${fc.lbl}</text>
      `).join('');

      if (stage >= 2) {
        // Show rotated ghost [1'] at (r=1, c=0) with 90° curved arrow!
        net2D += `
          <rect x="${ox}" y="${oy + cs}" width="${cs - 3}" height="${cs - 3}" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3" />
          <text x="${ox + (cs - 3)/2}" y="${oy + cs + 24}" text-anchor="middle" font-size="13.5" font-weight="900" fill="#f59e0b">1'</text>
          <path d="M ${ox + 12} ${oy + cs - 2} Q ${ox + 2} ${oy + cs + 8} ${ox + 12} ${oy + cs + 14}" fill="none" stroke="#f59e0b" stroke-width="2" />
          <text x="${ox}" y="${oy + 2 * cs + 22}" font-size="12" font-weight="850" fill="#f59e0b">↺ Xoay chữ L 90°</text>
        `;
      }

      svg.innerHTML = `
        ${dualFrameDefs(`GẤP MƯỢT 3D (${Math.round(foldT*100)}%)`, 'BIẾN ĐỔI LƯỚI PHẲNG 2D')}
        ${renderFoldedQuadsSVG(quads, cam)}
        ${net2D}
        <rect x="262" y="200" width="240" height="74" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="274" y="221" font-size="12.2" font-weight="800" fill="${stage>=1?'#10b981':'var(--muted)'}">• Xanh lá (Cách 1 ô): 3 ↔ ${stage>=1?'5 (c=5)':'?'}</text>
        <text x="274" y="241" font-size="12.2" font-weight="800" fill="${stage>=2?'#f59e0b':'var(--muted)'}">• Vàng (Xoay chữ L 90°): 1 ↔ ${stage>=2?'4 (a=4)':'?'}</text>
        <text x="274" y="261" font-size="12.2" font-weight="900" fill="${stage>=3?'#a78bfa':'var(--muted)'}">• Tím (Cặp còn lại): 2 ↔ ${stage>=3?'6 (b=6)':'?'} ${stage>=4?'⇒ 465 ★':''}</text>
      `;

      const msgs = [
        '<b>Bước 0:</b> Lưới phẳng 6 ô chữ Z. Hãy kéo thử thanh trượt <b>Gấp 2D → 3D</b> từ 0% lên 100% để xem tấm bìa tự động khép thành khối lập phương!',
        '<b>Bước 1 (Quy tắc Cách 1 ô):</b> Hàng giữa có <code>[3] — [4] — [5]</code> thẳng hàng ⇒ Gập lên 50% thấy ngay <b>3 đối diện 5</b> (màu xanh lá, <code>c = 5</code>)!',
        '<b>Bước 2 (Xoay góc chữ L 90°):</b> Xoay ô <code>[1]</code> quanh góc chung xuống cạnh <code>[3]</code> thành <code>[1\'] — [3] — [4]</code> ⇒ <b>1 đối diện 4</b> (màu vàng, <code>a = 4</code>)!',
        '<b>Bước 3 (Khép kín 100% khối 3D):</b> Cặp mặt duy nhất còn lại khép kín mặt Trước &amp; mặt Sau là <b>2 đối diện 6</b> (màu tím, <code>b = 6</code>)!',
        '<span style="color:var(--primary);font-weight:800;">★ Đáp án cuối: (a, b, c) = (4, 6, 5) ⇒ Số có 3 chữ số là 465!</span>'
      ];
      el.querySelector('#sp110-info').innerHTML = msgs[stage];
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      const presetFold = [0, 55, 75, 100, 100];
      foldIn.value = presetFold[st] || 0;
      render();
    };
    foldIn.oninput = render;
    yawIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 110-2: XÚC XẮC CHUẨN LĂN 5 BƯỚC TRÊN BÀN CỜ 3D ⇄ BẢNG TRẠNG THÁI (T, F, R)
  // ==========================================================================
  regVar('110-2', 'Mô Phỏng Xúc Xắc 3D Lăn 5 Bước (Đông–Đông–Nam–Nam–Đông) & Bảng Trạng Thái (Trên, Trước, Phải)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xúc xắc tại ô <code>(0,0)</code> với <b>Trên = 1, Trước = 2, Phải = 3</b> (tổng cặp mặt đối diện luôn bằng 7).',
    '👣 <b>Bước 1/4:</b> Lăn <b>2 bước sang Đông</b> tới <code>(2,0)</code> — lật 180° ngang làm Đáy 6 lên Trên, Trái 4 sang Phải: <code>(6, 2, 4)</code>!',
    '🔎 <b>Bước 2/4:</b> Lăn tiếp <b>2 bước xuống Nam</b> tới <code>(2,2)</code> — lật 180° dọc giữ nguyên Phải = 4, đảo Trên 6 về lại 1: <code>(1, 5, 4)</code>!',
    '📐 <b>Bước 3/4:</b> Bước thứ 5 <b>sang Đông</b> tới đích <code>(3,2)</code> — mặt Trái (<code>7 − 4 = 3</code>) lật thẳng lên làm mặt Trên!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại ô đích <code>(3,2)</code>, mặt <b>TRÊN CÙNG có đúng 3 chấm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp110b-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎲 Bước lăn: <b id="sp110b-lbl" class="readout-mono">0 / 5</b></span>
          <input id="sp110b-st" type="range" min="0" max="5" value="0" class="ctrl-slider" style="max-width:155px" />
          <button type="button" id="sp110b-nxt" class="btn btn-primary stepper-btn">+1 Bước lăn</button>
          <button type="button" id="sp110b-rst" class="btn stepper-btn">↺ Về (0,0)</button>
        </div>
        <div class="readout-box readout-mono" id="sp110b-info"></div>
      </div>
    `;
    // Path of 6 states (step 0..5)
    const STATES = [
      { c: 0, r: 0, T: 1, F: 2, R: 3, move: 'Xuất phát (0,0)' },
      { c: 1, r: 0, T: 4, F: 2, R: 1, move: 'Bước 1: Sang Đông →' },
      { c: 2, r: 0, T: 6, F: 2, R: 4, move: 'Bước 2: Sang Đông → (Lật 180°)' },
      { c: 2, r: 1, T: 5, F: 6, R: 4, move: 'Bước 3: Xuống Nam ↓' },
      { c: 2, r: 2, T: 1, F: 5, R: 4, move: 'Bước 4: Xuống Nam ↓ (Lật 180°)' },
      { c: 3, r: 2, T: 3, F: 5, R: 1, move: 'Bước 5: Sang Đông → ĐÍCH!' }
    ];
    const svg = el.querySelector('#sp110b-svg'), stIn = el.querySelector('#sp110b-st');

    function render() {
      const k = parseInt(stIn.value, 10);
      const cur = STATES[k];
      el.querySelector('#sp110b-lbl').textContent = `${k} / 5 (${cur.move})`;

      const cam = makeCamera(120, 178, 32, 34, 30);
      // Draw 4x3 isometric board
      const pathSet = new Map();
      STATES.forEach((s, idx) => pathSet.set(`${s.c},${s.r}`, idx));

      let boardSvg = '';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const pIdx = pathSet.get(`${c},${r}`);
          const onPath = pIdx !== undefined;
          const visited = onPath && pIdx <= k;
          const pts = [[0,0],[1,0],[1,1],[0,1]].map(([dx,dy]) => cam.proj(c+dx-2, r+dy-1.5, 0));
          const ctr = cam.proj(c+0.5-2, r+0.5-1.5, 0);
          boardSvg += `
            <polygon points="${polyPts(pts)}"
              fill="${visited ? 'rgba(16,185,129,0.28)' : (onPath ? 'rgba(56,189,248,0.13)' : 'rgba(148,163,184,0.06)')}"
              stroke="${onPath ? '#38bdf8' : 'rgba(148,163,184,0.28)'}" stroke-width="${onPath ? 1.5 : 1}" />
            ${onPath && pIdx !== k ? `<text x="${ctr.x.toFixed(1)}" y="${(ctr.y+3).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">#${pIdx}</text>` : ''}
          `;
        }
      }

      // Draw 3D die at (cur.c, cur.r) with big face numbers on Top, Front, Right!
      const dx = cur.c - 2, dy = cur.r - 1.5;
      const topPts = [[0,0,1],[1,0,1],[1,1,1],[0,1,1]].map(p => cam.proj(dx+p[0], dy+p[1], p[2]));
      const frontPts = [[0,1,0],[0,1,1],[1,1,1],[1,1,0]].map(p => cam.proj(dx+p[0], dy+p[1], p[2]));
      const rightPts = [[1,0,0],[1,1,0],[1,1,1],[1,0,1]].map(p => cam.proj(dx+p[0], dy+p[1], p[2]));
      const cTop = cam.proj(dx+0.5, dy+0.5, 1);
      const cFront = cam.proj(dx+0.5, dy+1, 0.5);
      const cRight = cam.proj(dx+1, dy+0.5, 0.5);

      const dieSvg = `
        <polygon points="${polyPts(frontPts)}" fill="#0284c7" stroke="#e0f2fe" stroke-width="1.6" stroke-linejoin="round" />
        <polygon points="${polyPts(rightPts)}" fill="#0369a1" stroke="#e0f2fe" stroke-width="1.6" stroke-linejoin="round" />
        <polygon points="${polyPts(topPts)}" fill="${k===5 ? '#10b981' : '#f59e0b'}" stroke="#fef3c7" stroke-width="2" stroke-linejoin="round" />
        <text x="${cTop.x.toFixed(1)}" y="${(cTop.y+5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="900" fill="#111827">${cur.T}</text>
        <text x="${cFront.x.toFixed(1)}" y="${(cFront.y+4).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">${cur.F}</text>
        <text x="${cRight.x.toFixed(1)}" y="${(cRight.y+4).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#bae6fd">${cur.R}</text>
      `;

      // Right panel: Step-by-step state log table
      let rowsSvg = '';
      STATES.forEach((s, idx) => {
        const y = 58 + idx * 35;
        const active = idx === k;
        const shown = idx <= k;
        rowsSvg += `
          <rect x="262" y="${y}" width="222" height="30" rx="7"
            fill="${active ? 'rgba(16,185,129,0.22)' : 'var(--card)'}"
            stroke="${active ? '#10b981' : 'var(--border)'}" stroke-width="${active ? 1.8 : 1}" />
          <text x="271" y="${y + 19}" font-size="12" font-weight="800" fill="${shown ? 'var(--fg)' : 'var(--muted)'}">#${idx} (${s.c},${s.r})</text>
          <text x="348" y="${y + 19}" font-size="12.2" font-weight="900" fill="${shown ? (idx===5?'#10b981':'#f59e0b') : 'var(--muted)'}">
            ${shown ? `Trên=${s.T} | Tr=${s.F} | Ph=${s.R}` : '• • •'}
          </text>
        `;
      });

      svg.innerHTML = `
        ${dualFrameDefs('XÚC XẮC 3D LĂN TRÊN LƯỚI', 'NHẬT KÝ 3 MẶT (TRÊN, TRƯỚC, PHẢI)')}
        ${boardSvg}
        ${dieSvg}
        <text x="124" y="272" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Đáy = 7 − Trên = ${7 - cur.T} | Trái = 7 − Phải = ${7 - cur.R}</text>
        <text x="373" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Quy tắc Đông: (T,F,R) ↦ (7−R, F, T)</text>
        ${rowsSvg}
      `;

      el.querySelector('#sp110b-info').innerHTML =
        `Tại bước <b>${k}/5</b> <code>(${cur.c}, ${cur.r})</code>: <b>Mặt Trên = ${cur.T} chấm</b>, Mặt Trước = ${cur.F}, Mặt Phải = ${cur.R} (Mặt Trái = ${7 - cur.R}).`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const mapSt = [0, 2, 4, 5, 5];
      stIn.value = mapSt[st] || 0;
      render();
    };
    stIn.oninput = render;
    el.querySelector('#sp110b-nxt').onclick = () => { const v = parseInt(stIn.value, 10); stIn.value = v < 5 ? v + 1 : 0; render(); };
    el.querySelector('#sp110b-rst').onclick = () => { stIn.value = 0; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 110-3: TỔNG LỚN NHẤT 3 MẶT CHUNG ĐỈNH TRÊN HÌNH CHỮ THẬP [2,5,8,11] + [3,7]
  // ==========================================================================
  regVar('110-3', 'Gấp Chữ Thập [2, 5, 8, 11] + [3, 7] Thành 3D & Soi Đỉnh Cực Đại 8 + 11 + 7 = 26', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình chữ thập gồm cột dọc <code>2, 5, 8, 11</code> và hai cánh ngang <code>3, 7</code>.',
    '👣 <b>Bước 1/4:</b> Dùng quy tắc Cách 1 ô tìm ngay 3 cặp mặt đối diện: <b>{2, 8}</b>, <b>{5, 11}</b> và <b>{3, 7}</b>!',
    '🔎 <b>Bước 2/4:</b> Gấp 70% lên 3D — ô <code>[11]</code> ở đáy chữ thập bắt đầu cuộn vòng lên làm Mặt Nắp chạm vào cả <code>[8]</code> và <code>[7]</code>!',
    '📐 <b>Bước 3/4:</b> Khép kín 100% khối 3D — mỗi đỉnh là giao của 1 số từ mỗi cặp đối diện ⇒ Chọn <code>max(2,8) + max(5,11) + max(3,7)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đỉnh Trên–Trước–Phải chụm đúng 3 mặt <code>8, 11, 7</code> cho tổng lớn nhất <b>8 + 11 + 7 = 26</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp110c-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Gấp 2D → 3D: <b id="sp110c-fl" class="readout-mono">0%</b></span>
          <input id="sp110c-fold" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:165px" />
          <span>🔄 Xoay:</span>
          <input id="sp110c-yaw" type="range" min="-50" max="80" value="35" class="ctrl-slider" style="max-width:110px" />
        </div>
        <div class="readout-box readout-mono" id="sp110c-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#sp110c-svg'), foldIn = el.querySelector('#sp110c-fold'), yawIn = el.querySelector('#sp110c-yaw');

    function render() {
      const foldT = parseInt(foldIn.value, 10) / 100;
      const yaw = parseInt(yawIn.value, 10);
      el.querySelector('#sp110c-fl').textContent = `${Math.round(foldT * 100)}%`;

      const hiMax = stage >= 3;
      // Root at [5] (r=1, c=1)
      const nodes = [
        { id: 5,  r: 1, c: 1, parent: -1, dir: '',  label: '5',  color: hiMax ? 'rgba(100,116,139,0.55)' : 'rgba(16,185,129,0.75)' },
        { id: 2,  r: 0, c: 1, parent: 0,  dir: 'N', label: '2',  color: hiMax ? 'rgba(100,116,139,0.55)' : 'rgba(56,189,248,0.75)' },
        { id: 8,  r: 2, c: 1, parent: 0,  dir: 'S', label: '8',  color: hiMax ? '#f59e0b' : 'rgba(56,189,248,0.75)' },
        { id: 11, r: 3, c: 1, parent: 2,  dir: 'S', label: '11', color: hiMax ? '#10b981' : 'rgba(16,185,129,0.85)' },
        { id: 3,  r: 1, c: 0, parent: 0,  dir: 'W', label: '3',  color: hiMax ? 'rgba(100,116,139,0.55)' : 'rgba(139,92,246,0.75)' },
        { id: 7,  r: 1, c: 2, parent: 0,  dir: 'E', label: '7',  color: hiMax ? '#0ea5e9' : 'rgba(139,92,246,0.85)' }
      ];

      const cam = makeCamera(120, 162, 34, yaw, 28);
      const quads = foldNet3D(nodes, foldT);

      // Highlight glowing vertex (Top-Front-Right = x=+0.5, y=+0.5, z=+1) when folded >= 0.85
      let vtxDot = '';
      if (foldT >= 0.85 && stage >= 3) {
        const vp = cam.proj(0.5, 0.5, 1);
        vtxDot = `<circle cx="${vp.x.toFixed(1)}" cy="${vp.y.toFixed(1)}" r="7" fill="#fde047" stroke="#b45309" stroke-width="2.2" />`;
      }

      // Right 2D cross diagram
      const ox = 284, oy = 40, cs = 36;
      const cells = [
        { r: 0, c: 1, lbl: '2',  win: false, pair: '#38bdf8' },
        { r: 1, c: 0, lbl: '3',  win: false, pair: '#a78bfa' },
        { r: 1, c: 1, lbl: '5',  win: false, pair: '#10b981' },
        { r: 1, c: 2, lbl: '7',  win: true,  pair: '#a78bfa' },
        { r: 2, c: 1, lbl: '8',  win: true,  pair: '#38bdf8' },
        { r: 3, c: 1, lbl: '11', win: true,  pair: '#10b981' }
      ];
      const crossSvg = cells.map(cl => `
        <rect x="${ox + cl.c * cs}" y="${oy + cl.r * cs}" width="${cs - 2.5}" height="${cs - 2.5}" rx="6"
          fill="${stage >= 3 && cl.win ? 'rgba(245,158,11,0.34)' : 'rgba(148,163,184,0.14)'}"
          stroke="${stage >= 1 ? cl.pair : 'var(--border)'}" stroke-width="${stage >= 3 && cl.win ? 2.5 : 1.7}" />
        <text x="${ox + cl.c * cs + (cs-2.5)/2}" y="${oy + cl.r * cs + 22}" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">${cl.lbl}</text>
      `).join('');

      svg.innerHTML = `
        ${dualFrameDefs('GẤP CHỮ THẬP LÊN 3D', '3 CẶP ĐỐI DIỆN & CHỌN CỰC ĐẠI')}
        ${renderFoldedQuadsSVG(quads, cam)}
        ${vtxDot}
        ${crossSvg}
        <rect x="396" y="48" width="88" height="126" rx="9" fill="var(--card)" stroke="var(--border)" />
        <text x="440" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">3 Cặp Mặt</text>
        <text x="440" y="92" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">{2, 8} → 8</text>
        <text x="440" y="118" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">{5, 11} → 11</text>
        <text x="440" y="144" text-anchor="middle" font-size="12.5" font-weight="900" fill="#a78bfa">{3, 7} → 7</text>
        <rect x="266" y="198" width="216" height="72" rx="10" fill="var(--card)" stroke="${stage>=4?'#10b981':'var(--border)'}" stroke-width="${stage>=4?2:1.2}" />
        <text x="374" y="221" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">8 đỉnh = 2×2×2 cách chọn mỗi cặp 1 mặt</text>
        <text x="374" y="249" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">${stage>=3 ? 'Max = 8 + 11 + 7 = 26 ★' : 'Chọn số lớn nhất mỗi cặp!'}</text>
      `;

      el.querySelector('#sp110c-info').innerHTML = stage < 3
        ? 'Kéo thanh <b>Gấp 2D → 3D</b> lên 100% để thấy ô <b>11</b> ở đuôi chữ thập cuộn lên nắp trên, chạm trực tiếp vào mặt <b>8</b> và mặt <b>7</b>!'
        : '<span style="color:var(--primary);font-weight:800;">★ Đỉnh chấm vàng chụm đúng 3 mặt lớn nhất {8, 11, 7} ⇒ Tổng cực đại = 26!</span>';
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      foldIn.value = [0, 35, 72, 100, 100][st] || 0;
      render();
    };
    foldIn.oninput = render;
    yawIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 110-4: THÊM 1 Ô VÀO KHỐI CHỮ T (5 Ô) — BẤM THỬ CẢ 10 Ô KỀ & XEM GẤP 3D!
  // ==========================================================================
  regVar('110-4', 'Phòng Thử Nghiệm 10 Vị Trí Ghép Thêm Ô Thứ 6 Vào Chữ T & Kiểm Chứng Va Chạm Mặt 3D', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 5 ô chữ T màu xanh dương và <b>10 ô trắng viền đứt</b> kề cạnh. Nhấp vào bất kỳ ô nào để gấp thử 3D!',
    '👣 <b>Bước 1/4:</b> Gấp 5 ô chữ T quanh Đáy <code>(2,2)</code> — tạo thành chiếc hộp 5 mặt hoàn chỉnh chỉ còn thiếu <b>Mặt Nắp Trên</b>!',
    '🚫 <b>Bước 2/4:</b> Thử đặt vào cánh ngang <code>(1,0)</code> — khi gấp 100% lên 3D, ô <code>(1,0)</code> biến thành Mặt Trước <b>đè trùng đỏ rực</b> lên <code>(3,2)</code>!',
    '✅ <b>Bước 3/4:</b> Thử đặt vào <code>(0,1)</code> phía trên cánh trái — cạnh Bắc của Mặt Trái gập êm ru đúng vào <b>Mặt Nắp Trên màu vàng</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bật sáng đủ <b>4 vị trí hợp lệ</b> <code>(0,1), (0,2), (0,3), (4,2)</code> và gạch chéo 6 vị trí đè mặt!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp110d-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Gấp 3D: <b id="sp110d-fl" class="readout-mono">0%</b></span>
          <input id="sp110d-fold" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:155px" />
          <span style="font-size:12.5px;color:var(--muted);">💡 Nhấp trực tiếp vào 10 ô viền đứt bên phải để thử!</span>
        </div>
        <div class="readout-box readout-mono" id="sp110d-info"></div>
      </div>
    `;
    // 10 candidate neighbors around T5 = (1,1),(1,2),(1,3),(2,2),(3,2)
    // Root 0:(2,2), 1:(1,2 from 0 N), 2:(1,1 from 1 W), 3:(1,3 from 1 E), 4:(3,2 from 0 S)
    const CANDIDATES = [
      { key: '0,1', r: 0, c: 1, parent: 2, dir: 'N', ok: true,  note: 'Mép trên Mặt Trái → gập khít thành Nắp Trên ✓' },
      { key: '0,2', r: 0, c: 2, parent: 1, dir: 'N', ok: true,  note: 'Mép trên Mặt Sau → gập khít thành Nắp Trên ✓' },
      { key: '0,3', r: 0, c: 3, parent: 3, dir: 'N', ok: true,  note: 'Mép trên Mặt Phải → gập khít thành Nắp Trên ✓' },
      { key: '4,2', r: 4, c: 2, parent: 4, dir: 'S', ok: true,  note: 'Mép trên Mặt Trước → gập khít thành Nắp Trên ✓' },
      { key: '1,0', r: 1, c: 0, parent: 2, dir: 'W', ok: false, note: 'SAI: Cuộn vòng ra đè trùng lên Mặt Trước (3,2) ✗' },
      { key: '1,4', r: 1, c: 4, parent: 3, dir: 'E', ok: false, note: 'SAI: Cuộn vòng ra đè trùng lên Mặt Trước (3,2) ✗' },
      { key: '2,1', r: 2, c: 1, parent: 2, dir: 'S', ok: false, note: 'SAI: Gập xuống dưới đè trùng lên Mặt Đáy (2,2) ✗' },
      { key: '2,3', r: 2, c: 3, parent: 3, dir: 'S', ok: false, note: 'SAI: Gập xuống dưới đè trùng lên Mặt Đáy (2,2) ✗' },
      { key: '3,1', r: 3, c: 1, parent: 4, dir: 'W', ok: false, note: 'SAI: Gập sang bên đè trùng lên Mặt Trái (1,1) ✗' },
      { key: '3,3', r: 3, c: 3, parent: 4, dir: 'E', ok: false, note: 'SAI: Gập sang bên đè trùng lên Mặt Phải (1,3) ✗' }
    ];
    let stage = 0, selKey = null;
    const svg = el.querySelector('#sp110d-svg'), foldIn = el.querySelector('#sp110d-fold');

    function render() {
      const foldT = parseInt(foldIn.value, 10) / 100;
      el.querySelector('#sp110d-fl').textContent = `${Math.round(foldT * 100)}%`;

      const nodes = [
        { id: 'Đ', r: 2, c: 2, parent: -1, dir: '',  label: 'Đáy', color: 'rgba(37,99,235,0.82)' },
        { id: 'S', r: 1, c: 2, parent: 0,  dir: 'N', label: 'Sau', color: 'rgba(14,165,233,0.80)' },
        { id: 'T', r: 1, c: 1, parent: 1,  dir: 'W', label: 'Tr',  color: 'rgba(14,165,233,0.75)' },
        { id: 'P', r: 1, c: 3, parent: 1,  dir: 'E', label: 'Ph',  color: 'rgba(14,165,233,0.75)' },
        { id: 'F', r: 3, c: 2, parent: 0,  dir: 'S', label: 'Trư', color: 'rgba(59,130,246,0.82)' }
      ];
      const cand = CANDIDATES.find(x => x.key === selKey);
      if (cand) {
        nodes.push({
          id: '6', r: cand.r, c: cand.c, parent: cand.parent, dir: cand.dir,
          label: cand.ok ? 'NẮP✓' : 'ĐÈ✗',
          color: cand.ok ? 'rgba(16,185,129,0.92)' : 'rgba(244,63,94,0.92)',
          stroke: cand.ok ? '#fde047' : '#fecdd3'
        });
      }

      const cam = makeCamera(122, 168, 36, 36, 30);
      const quads = foldNet3D(nodes, foldT);

      // Right 5x5 interactive grid
      const ox = 282, oy = 38, cs = 37;
      const tSet = new Set(['1,1', '1,2', '1,3', '2,2', '3,2']);
      const cMap = new Map(CANDIDATES.map(c => [c.key, c]));

      let gridHtml = '';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const k = `${r},${c}`;
          const x = ox + c * cs, y = oy + r * cs;
          if (tSet.has(k)) {
            gridHtml += `
              <rect x="${x}" y="${y}" width="${cs-2.5}" height="${cs-2.5}" rx="5" fill="rgba(59,130,246,0.36)" stroke="#3b82f6" stroke-width="2" />
              <text x="${x+(cs-2.5)/2}" y="${y+22}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">T</text>
            `;
          } else if (cMap.has(k)) {
            const cd = cMap.get(k);
            const isSel = (selKey === k);
            let fill = 'rgba(148,163,184,0.08)', stroke = 'var(--muted)', lbl = '?';
            if (stage === 4 || isSel) {
              fill = cd.ok ? 'rgba(16,185,129,0.34)' : 'rgba(244,63,94,0.25)';
              stroke = cd.ok ? '#10b981' : '#f43f5e';
              lbl = cd.ok ? '✓' : '✗';
            }
            gridHtml += `
              <g data-cand="${k}" style="cursor:pointer">
                <rect x="${x}" y="${y}" width="${cs-2.5}" height="${cs-2.5}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2.8 : 1.5}" stroke-dasharray="${stage===4 || isSel ? '' : '3,3'}" />
                <text x="${x+(cs-2.5)/2}" y="${y+23}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${stage===4||isSel ? stroke : 'var(--muted)'}">${lbl}</text>
              </g>
            `;
          }
        }
      }

      svg.innerHTML = `
        ${dualFrameDefs('MÔ PHỎNG GẤP HỘP 3D', '10 VỊ TRÍ KỀ CHỮ T (NHẤP ĐỂ THỬ)')}
        ${renderFoldedQuadsSVG(quads, cam)}
        ${gridHtml}
        <rect x="266" y="232" width="216" height="44" rx="9" fill="var(--card)" stroke="var(--border)" />
        <text x="374" y="251" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">
          ${stage === 4 ? '★ Đúng 4 ô xanh lá ✓ gấp thành Nắp Trên!' : (cand ? `Ô (${cand.key}): ${cand.ok ? 'HỢP LỆ ✓' : 'BỊ ĐÈ MẶT ✗'}` : 'Nhấp thử 1 trong 10 ô ? để kiểm tra!')}
        </text>
        <text x="374" y="268" text-anchor="middle" font-size="11.8" font-weight="700" fill="#10b981">(0,1), (0,2), (0,3) &amp; (4,2)</text>
      `;

      el.querySelector('#sp110d-info').innerHTML = cand
        ? `Đang thử ô <code>(${cand.key})</code>: <b>${cand.note}</b>`
        : (stage === 4
          ? '<span style="color:var(--primary);font-weight:800;">★ Có chính xác 4 vị trí hợp lệ (4 mép miệng trên của 4 mặt bên) và 6 vị trí đè mặt!</span>'
          : '5 ô chữ T tạo thành hộp 5 mặt thiếu Nắp Trên. Hãy nhấp vào bất kỳ ô <code>?</code> nào ở bên phải để xem nó gấp lên 3D!');
    }

    svg.onclick = (e) => {
      const g = e.target.closest('[data-cand]');
      if (!g) return;
      selKey = g.getAttribute('data-cand');
      foldIn.value = 95;
      render();
    };

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) { selKey = null; foldIn.value = 0; }
      else if (st === 1) { selKey = null; foldIn.value = 95; }
      else if (st === 2) { selKey = '1,0'; foldIn.value = 92; }
      else if (st === 3) { selKey = '0,1'; foldIn.value = 96; }
      else { selKey = '0,2'; foldIn.value = 100; }
      render();
    };
    foldIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 209-1 (g7_paintcube): TÁCH LỚP KHỐI HỘP SƠN 6×5×4 -> 6 HÌNH CHỮ NHẬT 2D
  // ==========================================================================
  REG.g7_paintcube = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp209-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>💥 Tách lớp 3D: <b id="sp209-elbl" class="readout-mono">0%</b></span>
          <input id="sp209-exp" type="range" min="0" max="75" value="0" class="ctrl-slider" style="max-width:140px" />
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            <button type="button" class="btn stepper-btn" data-f="all">Tất cả (120)</button>
            <button type="button" class="btn btn-primary stepper-btn" data-f="1">1 mặt (52) ★</button>
            <button type="button" class="btn stepper-btn" data-f="2">2 mặt (36)</button>
            <button type="button" class="btn stepper-btn" data-f="0">Lõi 0 (24)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="sp209-info"></div>
      </div>
    `;
    let stage = 0, filter = 'all';
    const svg = el.querySelector('#sp209-svg'), expIn = el.querySelector('#sp209-exp');

    function render() {
      const exp = parseInt(expIn.value, 10) / 100;
      el.querySelector('#sp209-elbl').textContent = `${Math.round(exp * 133)}%`;
      const cam = makeCamera(122, 174, exp > 0.35 ? 16.5 : 21.5, 35, 27);

      const voxels = [];
      for (let x = 0; x < 6; x++) {
        for (let y = 0; y < 5; y++) {
          for (let z = 0; z < 4; z++) {
            const pCnt = (x === 0 || x === 5 ? 1 : 0) + (y === 0 || y === 4 ? 1 : 0) + (z === 0 || z === 3 ? 1 : 0);
            if (filter !== 'all' && String(pCnt) !== filter) continue;
            const palMap = { 3: 'amber', 2: 'sky', 1: 'emerald', 0: 'slate' };
            voxels.push({ x, y, z, pal: palMap[pCnt] });
          }
        }
      }

      // Right side: 3 peeled 2D rectangles (6x5 -> 4x3, 6x4 -> 4x2, 5x4 -> 3x2)
      const face65 = draw2DGrid(264, 48, 17.5, 5, 6, (r, c) => {
        const inner = r >= 1 && r <= 3 && c >= 1 && c <= 4;
        const corner = (r === 0 || r === 4) && (c === 0 || c === 5);
        return {
          fill: inner ? 'rgba(16,185,129,0.38)' : (corner ? 'rgba(245,158,11,0.30)' : 'rgba(56,189,248,0.22)'),
          stroke: inner ? '#10b981' : 'var(--border)',
          sw: inner ? 1.6 : 0.9
        };
      }, 'Mặt 6×5 (Lõi 12)', '#10b981');

      const face64 = draw2DGrid(394, 48, 17, 4, 6, (r, c) => {
        const inner = r >= 1 && r <= 2 && c >= 1 && c <= 4;
        return {
          fill: inner ? 'rgba(16,185,129,0.38)' : 'rgba(56,189,248,0.18)',
          stroke: inner ? '#10b981' : 'var(--border)'
        };
      }, 'Mặt 6×4 (Lõi 8)', '#10b981');

      svg.innerHTML = `
        ${dualFrameDefs('KHỐI HỘP SƠN 6×5×4 (120 KHỐI)', 'BÓC VIỀN 6 MẶT PHẲNG 2D')}
        ${renderVoxelsSVG(voxels, cam, [3, 2.5, 2], { explode: exp })}
        ${face65}
        ${face64}
        <rect x="262" y="146" width="240" height="126" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="274" y="167" font-size="12" font-weight="800" fill="#f59e0b">• 3 mặt (8 Đỉnh 0D): 8 khối</text>
        <text x="274" y="187" font-size="12" font-weight="800" fill="#38bdf8">• 2 mặt (12 Cạnh 1D): 4×(4+3+2) = 36</text>
        <text x="274" y="208" font-size="12.2" font-weight="900" fill="#10b981">• 1 mặt (6 HCN 2D): 2×(12+8+6) = 52 ★</text>
        <text x="274" y="228" font-size="12" font-weight="800" fill="var(--muted)">• 0 mặt (Lõi 3D): 4×3×2 = 24 khối</text>
        <text x="382" y="256" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">Kiểm chứng: 8 + 36 + 52 + 24 = 120 ✓</text>
      `;

      const msgs = [
        '<b>Bước 0:</b> Khối hộp <code>6 × 5 × 4</code> sơn kín 6 mặt (Vàng = 3 mặt, Xanh dương = 2 mặt, Xanh lá = 1 mặt).',
        '<b>Bước 1 (Tách lớp 3D):</b> Bung nhẹ các lớp để thấy phần xanh lá (1 mặt sơn) chính là các tấm chữ nhật phẳng nằm lọt giữa 6 mặt!',
        '<b>Bước 2 (Lọc riêng nhóm 1 mặt sơn):</b> Mỗi mặt <code>A × B</code> sau khi gọt viền rộng 1 ô ở 4 phía còn lại hình chữ nhật <code>(A−2) × (B−2)</code>!',
        '<b>Bước 3 (Kiểm chứng lõi 0 mặt sơn):</b> Bên trong cùng là khối hộp lõi <code>4 × 3 × 2 = 24</code> khối hoàn toàn không dính sơn.',
        '<span style="color:var(--primary);font-weight:800;">★ Đáp án: 2 × (4×3 + 4×2 + 3×2) = 2 × (12 + 8 + 6) = 52 khối sơn đúng 1 mặt!</span>'
      ];
      el.querySelector('#sp209-info').innerHTML = msgs[stage];
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) { filter = 'all'; expIn.value = 0; }
      else if (st === 1) { filter = 'all'; expIn.value = 38; }
      else if (st === 2) { filter = '1'; expIn.value = 25; }
      else if (st === 3) { filter = '0'; expIn.value = 15; }
      else { filter = '1'; expIn.value = 42; }
      render();
    };
    expIn.oninput = render;
    el.querySelectorAll('[data-f]').forEach(b => {
      b.onclick = () => { filter = b.getAttribute('data-f'); render(); };
    });
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 209-2: KHỐI 5×5×5 ĐẶT TRÊN SÀN (CHỈ SƠN 5 MẶT) -> LÕI SẠCH SƠN 3×3×4 = 36
  // ==========================================================================
  regVar('209-2', 'Khối 5×5×5 Đặt Trên Sàn (Chỉ Sơn 5 Mặt): Bóc Vỏ Lộ Lõi Chạm Đất 3×3×4 = 36 Khối', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khối <code>5 × 5 × 5</code> đặt sát sàn nhà — chỉ phun sơn xanh lên Nắp trên và 4 mặt xung quanh (mặt đáy sạch sơn!).',
    '👣 <b>Bước 1/4:</b> Bóc bỏ 4 vách đứng xung quanh ⇒ Chiều dài và chiều rộng đều giảm 2 đơn vị: <code>5 − 2 = 3</code>.',
    '🔎 <b>Bước 2/4:</b> Bóc bỏ 1 lớp nắp trên cùng ⇒ Chiều cao chỉ giảm <b>1 tầng</b> (<code>5 − 1 = 4</code> tầng từ sàn lên)!',
    '📐 <b>Bước 3/4:</b> Nhìn mặt cắt 2D — tầng 1 sát sàn có tới <code>3 × 3 = 9</code> khối sạch sơn mà công thức học vẹt <code>(5−2)³ = 27</code> bỏ sót!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lõi không dính sơn có kích thước <b>3 × 3 × 4 = 36 khối</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp209b-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <button type="button" id="sp209b-peel" class="btn btn-primary stepper-btn">🧅 Bóc lớp vỏ dính sơn (Lộ lõi 3×3×4)</button>
          <input id="sp209b-yaw" type="range" min="-40" max="75" value="34" class="ctrl-slider" style="max-width:155px" />
        </div>
        <div class="readout-box readout-mono" id="sp209b-info"></div>
      </div>
    `;
    let stage = 0, peeled = false;
    const svg = el.querySelector('#sp209b-svg'), yawIn = el.querySelector('#sp209b-yaw');

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      const cam = makeCamera(122, 184, 21, yaw, 27);
      const voxels = [];
      for (let x = 0; x < 5; x++) {
        for (let y = 0; y < 5; y++) {
          for (let z = 0; z < 5; z++) {
            const painted = (z === 4 || x === 0 || x === 4 || y === 0 || y === 4);
            if (peeled && painted) continue;
            const isBonusBottom = (!painted && z === 0);
            voxels.push({
              x, y, z,
              pal: painted ? 'sky' : (isBonusBottom ? 'amber' : 'emerald')
            });
          }
        }
      }

      // 2D vertical cross-section slice (5 wide x 5 tall)
      const slice2D = draw2DGrid(288, 46, 29, 5, 5, (r, c) => {
        const z = 4 - r; // r=0 is top z=4, r=4 is bottom floor z=0
        const painted = (z === 4 || c === 0 || c === 4);
        const bonus = (!painted && z === 0);
        return {
          fill: painted ? 'rgba(56,189,248,0.25)' : (bonus ? 'rgba(245,158,11,0.38)' : 'rgba(16,185,129,0.36)'),
          stroke: painted ? '#0ea5e9' : (bonus ? '#f59e0b' : '#10b981'),
          sw: painted ? 1 : 1.8,
          text: painted ? 'Sơn' : '0',
          fs: 11
        };
      }, 'Lát Cắt Đứng 2D (Giữa Khối)', '#10b981');

      svg.innerHTML = `
        ${dualFrameDefs(peeled ? 'LÕI SẠCH SƠN 3×3×4 (36 KHỐI)' : 'KHỐI 5×5×5 ĐẶT TRÊN SÀN', 'MẶT CẮT ĐỨNG 2D (ĐÁY KHÔNG SƠN)')}
        ${renderVoxelsSVG(voxels, cam, [2.5, 2.5, 2.2])}
        ${slice2D}
        <line x1="276" y1="192" x2="446" y2="192" stroke="#f59e0b" stroke-width="3" />
        <text x="361" y="207" text-anchor="middle" font-size="11.8" font-weight="800" fill="#f59e0b">▲ Mặt sàn nhà chắn sơn (Tầng đáy có +9 khối vàng!)</text>
        <rect x="266" y="218" width="216" height="54" rx="9" fill="var(--card)" stroke="var(--border)" />
        <text x="374" y="239" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">(5 − 2) × (5 − 2) × (5 − 1)</text>
        <text x="374" y="261" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">= 3 × 3 × 4 = 36 khối sạch sơn ★</text>
      `;

      el.querySelector('#sp209b-info').innerHTML = peeled
        ? '<span style="color:var(--primary);font-weight:800;">Đã bóc vỏ!</span> Lõi sạch sơn gồm <code>27</code> khối xanh lá (3 tầng giữa) + <b>9 khối vàng sát mặt sàn</b> = <b>36 khối</b>!'
        : 'Khối <code>5×5×5</code> đặt sát sàn. Bấm nút <b>🧅 Bóc lớp vỏ dính sơn</b> để xem lõi <code>3×3×4</code> chạm đất bên trong!';
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      peeled = st >= 2;
      render();
    };
    yawIn.oninput = render;
    el.querySelector('#sp209b-peel').onclick = () => { peeled = !peeled; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 209-3: TÌM CẠNH n KHI SỐ KHỐI 1 MẶT SƠN 6(n−2)² = SỐ KHỐI 0 MẶT SƠN (n−2)³
  // ==========================================================================
  regVar('209-3', 'Khảo Sát Cân Bằng Diện Tích 6 Mặt Lõi 6(n−2)² Và Thể Tích Lõi (n−2)³ Tại n = 8', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thử tại <code>n = 4</code> (lõi <code>k = 2</code>): 1 mặt sơn là <code>6×2² = 24</code> lớn gấp 3 lần lõi không sơn <code>2³ = 8</code>.',
    '👣 <b>Bước 1/4:</b> Tăng lên <code>n = 6</code> (lõi <code>k = 4</code>): 1 mặt sơn là <code>6×16 = 96</code> vẫn lớn hơn lõi không sơn <code>4³ = 64</code>.',
    '🔎 <b>Bước 2/4:</b> Đặt <code>k = n − 2</code>: 6 tấm vuông 2D ốp ngoài có <code>6k²</code> khối, còn khối lõi 3D gồm <code>k</code> lát vuông chồng nhau có <code>k · k²</code> khối!',
    '📐 <b>Bước 3/4:</b> Để <code>k · k² = 6 · k²</code> thì số lát <code>k</code> phải bằng đúng <b>6 mặt</b> (<code>k = 6</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng trả 2 lớp vỏ biên: <b>n = 6 + 2 = 8</b> (khi đó <code>N₁ = N₀ = 216</code> khối)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp209c-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Kích thước cạnh n = <b id="sp209c-nl" class="readout-mono">4</b></span>
          <input id="sp209c-n" type="range" min="3" max="10" value="4" class="ctrl-slider" style="max-width:200px" />
          <button type="button" id="sp209c-hit" class="btn btn-primary stepper-btn">🎯 Đưa về n = 8</button>
        </div>
        <div class="readout-box readout-mono" id="sp209c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#sp209c-svg'), nIn = el.querySelector('#sp209c-n');

    function render() {
      const n = parseInt(nIn.value, 10), k = n - 2;
      el.querySelector('#sp209c-nl').textContent = `${n} (lõi k = ${k})`;
      const n1 = 6 * k * k, n0 = k * k * k;
      const hit = (n === 8);

      // Left: render inner core k x k x k surrounded by 1 floating green k x k plate!
      const sc = Math.min(24, 118 / n);
      const cam = makeCamera(122, 174, sc, 35, 27);
      const voxels = [];
      for (let x = 0; x < k; x++) {
        for (let y = 0; y < k; y++) {
          for (let z = 0; z < k; z++) {
            voxels.push({ x, y, z, pal: 'sky' });
          }
        }
      }
      // Show top 1-face-painted k x k plate lifted slightly above core
      for (let x = 0; x < k; x++) {
        for (let y = 0; y < k; y++) {
          voxels.push({ x, y, z: k + 0.55, pal: 'emerald' });
        }
      }

      // Right: Curve comparison chart for n = 3..10
      const ox = 282, oy = 192, w = 186, h = 132;
      let pts1 = [], pts0 = '', dots = '';
      const p0Arr = [];
      for (let m = 3; m <= 10; m++) {
        const km = m - 2;
        const v1 = 6 * km * km, v0 = km * km * km;
        const px = ox + ((m - 3) / 7) * w;
        const py1 = oy - Math.min(1, v1 / 520) * h;
        const py0 = oy - Math.min(1, v0 / 520) * h;
        pts1.push(`${px.toFixed(1)},${py1.toFixed(1)}`);
        p0Arr.push(`${px.toFixed(1)},${py0.toFixed(1)}`);
        if (m === n) {
          dots += `
            <circle cx="${px.toFixed(1)}" cy="${py1.toFixed(1)}" r="5.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />
            <circle cx="${px.toFixed(1)}" cy="${py0.toFixed(1)}" r="5.5" fill="#38bdf8" stroke="#fff" stroke-width="1.5" />
          `;
        }
      }
      pts0 = p0Arr.join(' ');

      svg.innerHTML = `
        ${dualFrameDefs(`LÕI k=${k} (${n0}) & TẤM MẶT (${k}²)`, 'ĐỒ THỊ GIAO ĐIỂM N₁(n) VÀ N₀(n)')}
        ${renderVoxelsSVG(voxels, cam, [k / 2, k / 2, (k + 0.5) / 2])}
        <text x="124" y="268" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">6 tấm xanh (${n1}) vs Lõi xanh dương (${n0})</text>

        <line x1="${ox}" y1="${oy}" x2="${ox+w}" y2="${oy}" stroke="var(--border-bright)" stroke-width="1.5" />
        <line x1="${ox}" y1="${oy-h}" x2="${ox}" y2="${oy}" stroke="var(--border-bright)" stroke-width="1.5" />
        <polyline points="${pts1.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.6" />
        <polyline points="${pts0}" fill="none" stroke="#38bdf8" stroke-width="2.6" />
        ${dots}
        <text x="374" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">— N₁ = 6(n−2)² &nbsp;&nbsp; <tspan fill="#38bdf8">— N₀ = (n−2)³</tspan></text>

        <rect x="266" y="206" width="216" height="66" rx="10" fill="var(--card)" stroke="${hit ? '#10b981' : 'var(--border)'}" stroke-width="${hit ? 2.2 : 1.2}" />
        <text x="374" y="228" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">Tại n = ${n}: N₁ = ${n1} | N₀ = ${n0}</text>
        <text x="374" y="254" text-anchor="middle" font-size="14" font-weight="900" fill="${hit ? '#10b981' : '#f59e0b'}">
          ${hit ? '★ CÂN BẰNG 216 = 216 TẠI n = 8!' : (n1 > n0 ? 'N₁ đang lớn hơn N₀ (tăng n tiếp)' : 'N₀ đã vượt qua N₁ (giảm n xuống)')}
        </text>
      `;

      el.querySelector('#sp209c-info').innerHTML =
        `Với <code>n = ${n}</code> (cạnh lõi <code>k = n−2 = ${k}</code>): <code>N₁ = 6×${k}² = ${n1}</code>, <code>N₀ = ${k}³ = ${n0}</code> ${hit ? '— <b>KHỚP ĐÁP ÁN n = 8!</b>' : ''}`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      nIn.value = [4, 6, 7, 8, 8][st] || 4;
      render();
    };
    nIn.oninput = render;
    el.querySelector('#sp209c-hit').onclick = () => { nIn.value = 8; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 209-4: KHỐI 5×5×5 ĐỤC 3 ĐƯỜNG HẦM 1×1 XUYÊN TÂM NHÚNG SƠN -> 8 KHỐI 0 MẶT SƠN
  // ==========================================================================
  regVar('209-4', 'Giải Phẫu Tia X Khối 5×5×5 Đục 3 Hầm Xuyên Tâm: Lộ 8 Đỉnh Lõi (±1, ±1, ±1) Sạch Sơn', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khối <code>5 × 5 × 5</code> đục 3 đường hầm chữ thập <code>1 × 1</code> xuyên tâm (còn 112 khối), nhúng ngập sơn vàng.',
    '👣 <b>Bước 1/4:</b> Bóc bỏ toàn bộ lớp vỏ ngoài <code>5 × 5 × 5</code> (đều đã dính sơn ngoài) để thu gọn về <b>khối lõi <code>3 × 3 × 3</code></b> ở giữa!',
    '🔎 <b>Bước 2/4:</b> Trong lõi <code>3 × 3 × 3</code>, 3 đường hầm khoét mất 7 ô tâm (1 tâm + 6 tâm mặt), sơn chảy vào thấm ướt luôn <b>12 ô giữa cạnh màu xanh dương</b>!',
    '📐 <b>Bước 3/4:</b> Chỉ còn duy nhất <b>8 ô đỉnh góc của lõi <code>3 × 3 × 3</code></b> (màu xanh lá ngọc) được bao bọc kín cả 6 mặt bởi gỗ đặc!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có chính xác <b>8 khối</b> không dính mặt sơn nào (Phân bố 112 khối: <code>8 + 72 + 24 + 8 = 112</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp209d-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <button type="button" id="sp209d-core" class="btn btn-primary stepper-btn">🔍 Bóc vỏ soi Lõi 3×3×3</button>
          <button type="button" id="sp209d-only8" class="btn btn-amber stepper-btn">💎 Chỉ hiện 8 khối 0 mặt sơn</button>
          <input id="sp209d-yaw" type="range" min="-45" max="75" value="35" class="ctrl-slider" style="max-width:115px" />
        </div>
        <div class="readout-box readout-mono" id="sp209d-info"></div>
      </div>
    `;
    let viewMode = 'full', stage = 0; // 'full' | 'core' | 'only8'
    const svg = el.querySelector('#sp209d-svg'), yawIn = el.querySelector('#sp209d-yaw');

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      const scale = viewMode === 'full' ? 20.5 : 27;
      const cam = makeCamera(122, 176, scale, yaw, 28);

      const voxels = [];
      for (let x = -2; x <= 2; x++) {
        for (let y = -2; y <= 2; y++) {
          for (let z = -2; z <= 2; z++) {
            const zeroCnt = (x === 0 ? 1 : 0) + (y === 0 ? 1 : 0) + (z === 0 ? 1 : 0);
            if (zeroCnt >= 2) continue; // Drilled tunnel!
            const onShell = (Math.abs(x) === 2 || Math.abs(y) === 2 || Math.abs(z) === 2);
            const isUnpainted8 = (!onShell && zeroCnt === 0); // (±1, ±1, ±1)
            if (viewMode === 'core' && onShell) continue;
            if (viewMode === 'only8' && !isUnpainted8) continue;

            let pal = 'amber';
            if (!onShell) pal = isUnpainted8 ? 'emerald' : 'sky';
            voxels.push({ x: x + 2, y: y + 2, z: z + 2, pal });
          }
        }
      }

      // Right: 2D Slice at z = +1 of the 3x3x3 core!
      const sliceZ1 = draw2DGrid(294, 52, 36, 3, 3, (r, c) => {
        const dx = c - 1, dy = r - 1; // in {-1, 0, 1}
        if (dx === 0 && dy === 0) {
          return { fill: 'rgba(244,63,94,0.22)', stroke: '#f43f5e', sw: 2, text: 'Hầm', fs: 11, tc: '#f43f5e' };
        }
        if (dx !== 0 && dy !== 0) {
          return { fill: 'rgba(16,185,129,0.38)', stroke: '#10b981', sw: 2.2, text: '0 sơn★', fs: 10.8, tc: '#10b981' };
        }
        return { fill: 'rgba(56,189,248,0.28)', stroke: '#0ea5e9', sw: 1.5, text: '2 sơn', fs: 11 };
      }, 'Lát Cắt Lõi 3×3 Tại Tầng z = ±1', '#10b981');

      svg.innerHTML = `
        ${dualFrameDefs(viewMode === 'full' ? 'KHỐI 5×5×5 ĐỤC 3 HẦM (112)' : (viewMode === 'core' ? 'LÕI 3×3×3 (20 KHỐI CÒN LẠI)' : '8 ĐỈNH LÕI SẠCH SƠN (±1,±1,±1)'), 'GIẢI PHẪU LÁT CẮT LÕI 2D')}
        ${renderVoxelsSVG(voxels, cam, [2.5, 2.5, 2.5], { explode: viewMode === 'only8' ? 0.15 : 0.06 })}
        ${sliceZ1}
        <rect x="266" y="176" width="216" height="96" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="278" y="197" font-size="12" font-weight="800" fill="#f43f5e">• Tâm (0,0,±1): Đã bị khoan thành hầm</text>
        <text x="278" y="217" font-size="12" font-weight="800" fill="#38bdf8">• 12 cạnh lõi: Kề 2 hầm ⇒ Dính 2 mặt sơn</text>
        <text x="278" y="238" font-size="12.4" font-weight="900" fill="#10b981">• 4 góc × 2 tầng (z=±1) = 8 khối 0 sơn ★</text>
        <text x="374" y="261" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Tổng 112 khối = 8(3m) + 72(2m) + 24(1m) + 8(0m)</text>
      `;

      el.querySelector('#sp209d-info').innerHTML =
        `Đang xem: <b>${viewMode === 'full' ? 'Toàn bộ 112 khối' : (viewMode === 'core' ? '20 khối còn lại trong lõi 3×3×3 (12 xanh dương dính sơn hầm + 8 xanh lá sạch sơn)' : 'Đúng 8 khối (±1, ±1, ±1) hoàn toàn không dính sơn!')}</b>`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      viewMode = st === 0 ? 'full' : (st <= 2 ? 'core' : 'only8');
      render();
    };
    yawIn.oninput = render;
    el.querySelector('#sp209d-core').onclick = () => { viewMode = viewMode === 'core' ? 'full' : 'core'; render(); };
    el.querySelector('#sp209d-only8').onclick = () => { viewMode = viewMode === 'only8' ? 'core' : 'only8'; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 210-1 & 210-2 SHARED TRANSLUCENT 3D TILTING WATER TANK + 2D CROSS-SECTION
  // ==========================================================================
  function makeTiltedWaterTankViz(h0, isTriangleMode) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="sp210-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🌊 Mức nghiêng bể: <b id="sp210-tlbl" class="readout-mono">0%</b></span>
            <input id="sp210-tilt" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:190px" />
            <button type="button" id="sp210-max" class="btn btn-primary stepper-btn">🎯 Nghiêng chạm đỉnh 10 dm</button>
          </div>
          <div class="readout-box readout-mono" id="sp210-info"></div>
        </div>
      `;
      let stage = 0;
      const svg = el.querySelector('#sp210-svg'), tiltIn = el.querySelector('#sp210-tilt');
      const L = 12, W = 5, H = 10, area2D = L * h0; // 84 or 30

      function computeProfile(t) {
        // t in [0..1]: at t=0, flat rectangle height h0; at t=1, hRight = 10
        const hR = h0 + t * (H - h0);
        // Check if trapezoid covers full base L: area = L * (hL + hR) / 2 = area2D => hL = 2*h0 - hR
        const hL_try = 2 * h0 - hR;
        if (hL_try >= 0) {
          return { shape: 'trap', hL: hL_try, hR, baseCov: L, poly2D: [[0,0],[L,0],[L,hR],[0,hL_try]] };
        }
        // Phase transition to right triangle at bottom-right corner (x from L - b to L)!
        const b = (2 * area2D) / hR;
        return { shape: 'tri', hL: 0, hR, baseCov: b, poly2D: [[L - b, 0], [L, 0], [L, hR]] };
      }

      function render() {
        const t = parseInt(tiltIn.value, 10) / 100;
        el.querySelector('#sp210-tlbl').textContent = `${Math.round(t * 100)}%`;
        const prof = computeProfile(t);

        // Left: 3D Translucent Acrylic Tank tilted physically by small angle for realism + internal water prism!
        const tiltRad = t * 0.28; // visual physical tilt around bottom-right edge (x=L)
        const cam = makeCamera(128, 212, 11.2, 26, 23);

        function tankPt(x, y, z) {
          // Rotate (x - L, z) counter-clockwise by -tiltRad (left side lifts up!)
          const dx = x - L;
          const rx = L + dx * Math.cos(-tiltRad) - z * Math.sin(-tiltRad);
          const rz = dx * Math.sin(-tiltRad) + z * Math.cos(-tiltRad);
          return cam.proj(rx - 6, y - 2.5, rz);
        }

        // Back tank frame, water 3D prism (front face y=W, top surface, right face x=L), front wireframe
        const wPolyFront = prof.poly2D.map(([x, z]) => tankPt(x, W, z));
        const wPolyBack = prof.poly2D.map(([x, z]) => tankPt(x, 0, z));
        const surfA = prof.poly2D[prof.poly2D.length - 1]; // left-most water surface point
        const surfB = [L, prof.hR];                        // right-most water surface point
        const wTop = [tankPt(surfA[0], 0, surfA[1]), tankPt(surfB[0], 0, surfB[1]), tankPt(surfB[0], W, surfB[1]), tankPt(surfA[0], W, surfA[1])];
        const wRight = [tankPt(L, 0, 0), tankPt(L, W, 0), tankPt(L, W, prof.hR), tankPt(L, 0, prof.hR)];

        // Tank 12 edges wireframe
        const corners = [
          [0,0,0],[L,0,0],[L,W,0],[0,W,0],
          [0,0,H],[L,0,H],[L,W,H],[0,W,H]
        ].map(p => tankPt(p[0], p[1], p[2]));
        const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
        const wireSvg = edges.map(([i,j]) =>
          `<line x1="${corners[i].x.toFixed(1)}" y1="${corners[i].y.toFixed(1)}" x2="${corners[j].x.toFixed(1)}" y2="${corners[j].y.toFixed(1)}" stroke="rgba(226,232,240,0.65)" stroke-width="1.4" />`
        ).join('');

        // Right: Crisp 2D Cross-Section Rectangle 12 x 10
        const ox = 278, oy = 182, sx = 15.5, sy = 12.6;
        const p2Str = prof.poly2D.map(([x, z]) => `${(ox + x * sx).toFixed(1)},${(oy - z * sy).toFixed(1)}`).join(' ');

        const pivotSvg = !isTriangleMode ? `
          <line x1="${ox}" y1="${oy - h0*sy}" x2="${ox + L*sx}" y2="${oy - h0*sy}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,3" />
          <circle cx="${ox + 6*sx}" cy="${oy - h0*sy}" r="4.5" fill="#fbbf24" stroke="#111827" stroke-width="1.5" />
          <text x="${ox + 6*sx}" y="${oy - h0*sy - 8}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fbbf24">Tâm M(6, 7)</text>
        ` : '';

        svg.innerHTML = `
          ${dualFrameDefs('BỂ KÍNH 3D (12 × 5 × 10 dm)', 'MẶT CẮT PHẲNG 2D (S KHÔNG ĐỔI)')}
          <polygon points="${polyPts(wPolyBack)}" fill="rgba(14,165,233,0.32)" />
          <polygon points="${polyPts(wRight)}" fill="rgba(2,132,199,0.65)" />
          <polygon points="${polyPts(wPolyFront)}" fill="url(#sp-water)" stroke="#7dd3fc" stroke-width="1.5" />
          <polygon points="${polyPts(wTop)}" fill="url(#sp-water-top)" stroke="#e0f2fe" stroke-width="1.5" />
          ${wireSvg}
          <text x="124" y="271" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">V_nước = ${L*W*h0} dm³ (Rộng 5 dm không đổi)</text>

          <!-- 2D Side View 12 x 10 -->
          <rect x="${ox}" y="${oy - H*sy}" width="${L*sx}" height="${H*sy}" fill="rgba(148,163,184,0.08)" stroke="var(--fg)" stroke-width="1.8" />
          <polygon points="${p2Str}" fill="url(#sp-water)" stroke="#38bdf8" stroke-width="2.2" />
          ${pivotSvg}
          <text x="${ox - 5}" y="${oy - prof.hL*sy + 4}" text-anchor="end" font-size="12" font-weight="900" fill="#10b981">${prof.hL.toFixed(1)}</text>
          <text x="${ox + L*sx + 5}" y="${oy - prof.hR*sy + 4}" font-size="12" font-weight="900" fill="#38bdf8">${prof.hR.toFixed(1)}</text>
          <text x="${ox + (L - prof.baseCov/2)*sx}" y="${oy + 16}" text-anchor="middle" font-size="12" font-weight="900" fill="#f59e0b">Đáy phủ nước: ${prof.baseCov.toFixed(1)} dm</text>

          <rect x="262" y="206" width="240" height="66" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="382" y="227" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">
            Hình 2D: <tspan fill="#38bdf8">${prof.shape === 'trap' ? 'HÌNH THANG VUÔNG' : 'TAM GIÁC VUÔNG ★'}</tspan> (${area2D} dm²)
          </text>
          <text x="382" y="253" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
            ${!isTriangleMode
              ? `(${prof.hL.toFixed(1)} + ${prof.hR.toFixed(1)}) / 2 = 7.0 dm ${t>=0.99 ? '⇒ x = 4 dm ★' : ''}`
              : (prof.shape === 'tri' ? `½ × ${prof.hR.toFixed(1)} × ${prof.baseCov.toFixed(1)} = 30 ${t>=0.99 ? '⇒ b = 6 dm ★' : ''}` : `Chưa lộ đáy (nghiêng tiếp →)`)}
          </text>
        `;

        el.querySelector('#sp210-info').innerHTML = !isTriangleMode
          ? `Vách phải = <b>${prof.hR.toFixed(2)} dm</b> → Vách trái = <b>${prof.hL.toFixed(2)} dm</b> | Diện tích mặt cắt 2D luôn bằng <code>12 × 7 = 84 dm²</code>!`
          : `Hình dạng 2D hiện tại: <b>${prof.shape === 'trap' ? 'Hình thang vuông (nước còn chạm vách trái)' : 'Đã chuyển pha sang TAM GIÁC VUÔNG!'}</b> | Đoạn đáy phủ nước = <b>${prof.baseCov.toFixed(2)} dm</b>.`;
      }

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st;
        tiltIn.value = [0, 35, 68, 100, 100][st] || 0;
        render();
      };
      tiltIn.oninput = render;
      el.querySelector('#sp210-max').onclick = () => { tiltIn.value = 100; render(); };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  REG.g7_water3d = makeTiltedWaterTankViz(7, false);
  regVar('210-2', 'Chuyển Pha Thiết Diện 2D Khi Ít Nước (h₀ = 2.5 dm): Hình Thang → Tam Giác Vuông Đáy 6 dm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bể nằm ngang chứa ít nước (<code>h₀ = 2.5 dm</code>) ⇒ Diện tích mặt bên 2D bất biến là <code>12 × 2.5 = 30 dm²</code>.',
    '👣 <b>Bước 1/4:</b> Nghiêng nhẹ 35% — nước vẫn chạm vách trái nên thiết diện tạm thời còn là hình thang vuông.',
    '🔎 <b>Bước 2/4:</b> Vượt ngưỡng chuyển pha (<code>h_phải &gt; 5 dm</code>) — nước rút hoàn toàn khỏi vách trái, lộ đáy khô và biến thành <b>Tam giác vuông</b>!',
    '📐 <b>Bước 3/4:</b> Chạm đỉnh vách phải <code>10 dm</code>: tam giác vuông 2D có diện tích <code>½ × 10 × b = 30 dm²</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chiều dài mặt đáy còn được nước phủ là <b>b = 6 dm</b> (đúng một nửa đáy bể)!'
  ], makeTiltedWaterTankViz(2.5, true));

  // ==========================================================================
  // 210-3: NHÚNG CỌC SẮT ĐẶC 20 cm² CHẠM ĐÁY BỂ 60 cm² -> THU HẸP ĐÁY 2D (h' = 9 cm)
  // ==========================================================================
  regVar('210-3', 'Mô Phỏng Hạ Cọc Sắt 20 cm² Chạm Đáy Bể 60 cm² ⇄ Thu Hẹp Mặt Bằng Tự Do 2D (6 cm → 9 cm)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bể đáy <code>60 cm²</code> chứa nước sâu <code>6 cm</code> (<code>V = 360 cm³</code>); thanh sắt đặc <code>20 cm²</code> đang treo phía trên mặt nước.',
    '👣 <b>Bước 1/4:</b> Hạ thanh sắt chạm mặt nước và nhấn xuống nửa chừng — nước bắt đầu bị đẩy dâng lên xung quanh thành cọc.',
    '🔎 <b>Bước 2/4:</b> Nhấn thanh sắt <b>chạm khít đáy bể</b> — nhìn Hình chiếu Bằng 2D bên phải: diện tích đáy tự do cho nước chỉ còn <code>60 − 20 = 40 cm²</code>!',
    '📐 <b>Bước 3/4:</b> Chia thể tích nước không đổi cho đáy tự do 2D: <code>h\' = 360 ÷ 40 = 9 cm</code> (vẫn thấp hơn đỉnh cọc <code>15 cm</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mực nước mới dâng lên đúng <b>9 cm</b> (tránh gọn cả hai bẫy 8 cm và 11 cm)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp210c-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⬇️ Độ hạ cọc xuống đáy: <b id="sp210c-dl" class="readout-mono">0%</b></span>
          <input id="sp210c-drop" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:175px" />
          <button type="button" id="sp210c-bot" class="btn btn-primary stepper-btn">⚓ Đặt chạm khít đáy</button>
        </div>
        <div class="readout-box readout-mono" id="sp210c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#sp210c-svg'), dropIn = el.querySelector('#sp210c-drop');

    function render() {
      const p = parseInt(dropIn.value, 10) / 100; // 0 = bottom of rod at z=10 (above water), 1 = bottom of rod at z=0 (tank floor)
      el.querySelector('#sp210c-dl').textContent = `${Math.round(p * 100)}%`;
      const rodBot = 9 * (1 - p); // z from 9 down to 0
      // Exact physics: 360 + 20 * max(0, h - rodBot) = 60 * h  => if rodBot < h: 40*h = 360 - 20*rodBot => h = (360 - 20*rodBot)/40 = 9 - 0.5*rodBot
      let h = 6;
      if (rodBot < 6) {
        h = (360 - 20 * rodBot) / 40;
      }

      const cam = makeCamera(124, 224, 11.5, 32, 24);
      // Tank dimensions: 10 x 6 = 60 base, height 15
      function boxFaces(x0, x1, y0, y1, z0, z1, fillF, fillR, fillT, stroke, sw) {
        const F = [[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]].map(q => cam.proj(q[0]-5, q[1]-3, q[2]));
        const R = [[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]].map(q => cam.proj(q[0]-5, q[1]-3, q[2]));
        const T = [[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]].map(q => cam.proj(q[0]-5, q[1]-3, q[2]));
        return `
          <polygon points="${polyPts(F)}" fill="${fillF}" stroke="${stroke}" stroke-width="${sw||1.2}" />
          <polygon points="${polyPts(R)}" fill="${fillR}" stroke="${stroke}" stroke-width="${sw||1.2}" />
          <polygon points="${polyPts(T)}" fill="${fillT}" stroke="${stroke}" stroke-width="${sw||1.2}" />
        `;
      }

      const water3D = boxFaces(0, 10, 0, 6, 0, h, 'rgba(14,165,233,0.48)', 'rgba(2,132,199,0.58)', 'rgba(125,211,252,0.68)', '#7dd3fc', 1.4);
      // Iron pillar 5 x 4 = 20 cm² centered at x in [2.5..7.5], y in [1..5], height 15 (clipped top at 15.5 for display)
      const rodTop = Math.min(16.5, rodBot + 15);
      const rod3D = boxFaces(2.8, 7.2, 1.2, 4.8, rodBot, rodTop, '#f59e0b', '#b45309', '#fde68a', '#fef3c7', 1.5);
      const tankWire = boxFaces(0, 10, 0, 6, 0, 15, 'none', 'none', 'none', 'rgba(226,232,240,0.55)', 1.3);

      // Right: 2D Top-View Annular Base (60 - 20 = 40 cm²) + Side gauge
      svg.innerHTML = `
        ${dualFrameDefs('BỂ KÍNH 60 cm² & CỌC SẮT 20 cm²', 'HÌNH CHIẾU MẶT ĐÁY TỰ DO 2D')}
        ${water3D}
        ${rod3D}
        ${tankWire}
        <text x="124" y="272" text-anchor="middle" font-size="12" font-weight="850" fill="#38bdf8">Mực nước hiện tại: h = ${h.toFixed(2)} cm</text>

        <!-- 2D Top View 10 x 6 -->
        <text x="374" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Nhìn Từ Trên Xuống Đáy Bể (60 cm²)</text>
        <rect x="284" y="58" width="180" height="108" rx="6" fill="rgba(14,165,233,0.34)" stroke="#38bdf8" stroke-width="2" />
        <rect x="338" y="84" width="72" height="56" rx="4"
          fill="${rodBot <= 0.05 ? 'rgba(245,158,11,0.88)' : 'rgba(245,158,11,0.28)'}"
          stroke="#f59e0b" stroke-width="2" stroke-dasharray="${rodBot <= 0.05 ? '' : '4,3'}" />
        <text x="374" y="116" text-anchor="middle" font-size="12.5" font-weight="900" fill="#111827">Cọc 20 cm²</text>
        <text x="374" y="157" text-anchor="middle" font-size="12" font-weight="850" fill="#e0f2fe">Vùng nước tự do: 60 − 20 = 40 cm²</text>

        <rect x="266" y="182" width="216" height="90" rx="10" fill="var(--card)" stroke="${rodBot <= 0.05 ? '#10b981' : 'var(--border)'}" stroke-width="${rodBot <= 0.05 ? 2 : 1.2}" />
        <text x="374" y="204" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">V_nước cố định = 60 × 6 = 360 cm³</text>
        <text x="374" y="228" text-anchor="middle" font-size="12.5" font-weight="800" fill="#38bdf8">Đáy hiệu dụng khi chạm sàn = 40 cm²</text>
        <text x="374" y="255" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">
          ${rodBot <= 0.05 ? '★ h\' = 360 ÷ 40 = 9.00 cm!' : `Đang nhúng dở: h = ${h.toFixed(2)} cm`}
        </text>
      `;

      el.querySelector('#sp210c-info').innerHTML = rodBot <= 0.05
        ? '<span style="color:var(--primary);font-weight:800;">★ Cọc đã chạm đáy!</span> Phần cọc khô trên mặt nước (từ 9 cm đến 15 cm) không đẩy nước; đáy tự do 2D còn <code>40 cm² ⇒ h\' = 360 / 40 = 9 cm</code>!'
        : `Đáy cọc cách sàn <code>${rodBot.toFixed(1)} cm</code> → Mực nước dâng tới <b>${h.toFixed(2)} cm</b>. Kéo hết 100% để đặt cọc chạm sàn!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      dropIn.value = [0, 55, 100, 100, 100][st] || 0;
      render();
    };
    dropIn.oninput = render;
    el.querySelector('#sp210c-bot').onclick = () => { dropIn.value = 100; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 210-4: NGHIÊNG HỘP LẬP PHƯƠNG 6×6×6 QUA GÓC B' -> THIẾT DIỆN △A'BC' & CHÓP 1/6
  // ==========================================================================
  regVar('210-4', 'Thiết Diện Tam Giác Đều △A\'BC\' & Chóp Không Khí Đỉnh Cao B\' (V_nước = 216 − 36 = 180 cm³)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hộp kính lập phương kín cạnh <code>6 cm</code> (<code>216 cm³</code>) nghiêng sao cho đỉnh <code>B\'</code> hướng lên cao nhất.',
    '👣 <b>Bước 1/4:</b> Mặt phẳng mặt nước nằm ngang qua 3 đỉnh <code>A\', C\', B</code> tạo thành thiết diện <b>tam giác đều phẳng 2D</b> cạnh <code>6√2 cm</code>!',
    '🔎 <b>Bước 2/4:</b> Tách riêng phần <b>không khí nổi lên ở góc cao nhất <code>B\'</code></b> — đó là <b>chóp tam giác vuông <code>B\'.A\'BC\'</code></b> có 3 cạnh vuông góc dài <code>6 cm</code>!',
    '📐 <b>Bước 3/4:</b> Chọn đáy chóp là tam giác vuông 2D <code>△A\'B\'C\'</code> (<code>S = ½·6·6 = 18 cm²</code>), đường cao <code>BB\' = 6</code> ⇒ <code>V_khí = ⅓·18·6 = 36 cm³</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chóp không khí chiếm đúng <code>1/6</code> hộp, suy ra lượng nước bên dưới là <b>216 − 36 = 180 cm³</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp210d-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Xoay khối 3D:</span>
          <input id="sp210d-yaw" type="range" min="-25" max="80" value="32" class="ctrl-slider" style="max-width:155px" />
          <button type="button" id="sp210d-sep" class="btn btn-amber stepper-btn">💥 Tách chóp không khí góc B' (36 cm³)</button>
        </div>
        <div class="readout-box readout-mono" id="sp210d-info"></div>
      </div>
    `;
    let stage = 0, sep = false;
    const svg = el.querySelector('#sp210d-svg'), yawIn = el.querySelector('#sp210d-yaw');

    function render() {
      const yaw = parseInt(yawIn.value, 10);
      const cam = makeCamera(118, 178, 17.5, yaw, 26);

      // Cube [0..6]^3: Bottom ABCD (z=0), Top A'B'C'D' (z=6)
      // Let B' be front-right-top corner (6, 6, 6)!
      // Then A' = (0, 6, 6) [front-left-top], C' = (6, 0, 6) [back-right-top], D' = (0, 0, 6)
      // And B = (6, 6, 0) [front-right-bottom]!
      const P = {
        A: [0,6,0], B: [6,6,0], C: [6,0,0], D: [0,0,0],
        Ap:[0,6,6], Bp:[6,6,6], Cp:[6,0,6], Dp:[0,0,6]
      };
      const projP = (v, sh) => {
        const s = sh || [0,0,0];
        return cam.proj(v[0] + s[0] - 3, v[1] + s[1] - 3, v[2] + s[2] - 3);
      };

      // Remaining water polyhedron faces (tinted blue) + Cutaway Equilateral Triangle Ap-B-Cp!
      const wFront = [projP(P.A), projP(P.B), projP(P.Ap)];
      const wRight = [projP(P.B), projP(P.C), projP(P.Cp)];
      const wTopBack = [projP(P.Dp), projP(P.Cp), projP(P.Ap)];
      const cutTri = [projP(P.Ap), projP(P.B), projP(P.Cp)];

      // Spilled corner pyramid Bp - Ap, B, Cp (shifted outward when sep=true!)
      const shift = sep ? [1.2, 1.2, 1.1] : [0, 0, 0];
      const pBp = projP(P.Bp, shift), pAp = projP(P.Ap, shift), pB = projP(P.B, shift), pCp = projP(P.Cp, shift);

      const cubeEdges = [
        ['A','B'],['B','C'],['C','D'],['D','A'],
        ['Ap','Bp'],['Bp','Cp'],['Cp','Dp'],['Dp','Ap'],
        ['A','Ap'],['B','Bp'],['C','Cp'],['D','Dp']
      ].map(([u,v]) => {
        const p1 = projP(P[u]), p2 = projP(P[v]);
        return `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="rgba(226,232,240,0.48)" stroke-width="1.3" />`;
      }).join('');

      svg.innerHTML = `
        ${dualFrameDefs('LẬP PHƯƠNG 6³ & CHÓP GÓC B\'', 'HẠ CHIỀU ĐÁY CHÓP 2D & TỈ LỆ 1/6')}
        <polygon points="${polyPts(wTopBack)}" fill="rgba(14,165,233,0.42)" />
        <polygon points="${polyPts(wFront)}" fill="rgba(2,132,199,0.58)" />
        <polygon points="${polyPts(wRight)}" fill="rgba(3,105,161,0.62)" />
        <polygon points="${polyPts(cutTri)}" fill="rgba(52,211,153,0.55)" stroke="#10b981" stroke-width="2.4" />
        ${cubeEdges}

        ${stage >= 1 ? `
          <polygon points="${polyPts([pAp, pBp, pCp])}" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="1.8" />
          <polygon points="${polyPts([pAp, pBp, pB])}" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="1.6" />
          <polygon points="${polyPts([pBp, pCp, pB])}" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="1.6" />
        ` : ''}

        <text x="${pBp.x.toFixed(1)}" y="${(pBp.y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">B'</text>
        <text x="${projP(P.Ap).x.toFixed(1)}" y="${(projP(P.Ap).y - 5).toFixed(1)}" text-anchor="end" font-size="12" font-weight="900" fill="#34d399">A'</text>
        <text x="${projP(P.Cp).x.toFixed(1)}" y="${(projP(P.Cp).y - 5).toFixed(1)}" font-size="12" font-weight="900" fill="#34d399">C'</text>
        <text x="${projP(P.B).x.toFixed(1)}" y="${(projP(P.B).y + 14).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="#34d399">B</text>

        <!-- Right 2D Reduction: Top Square A'B'C'D' cut into Right Triangle A'B'C' -->
        <text x="374" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Mặt Miệng Hộp 2D (6 × 6 = 36 cm²)</text>
        <rect x="302" y="56" width="104" height="104" fill="rgba(14,165,233,0.18)" stroke="var(--border-bright)" stroke-width="1.6" />
        <polygon points="302,160 406,160 406,56" fill="rgba(245,158,11,0.38)" stroke="#f59e0b" stroke-width="2.2" />
        <text x="296" y="164" text-anchor="end" font-size="12" font-weight="800" fill="#34d399">A'</text>
        <text x="412" y="164" font-size="12" font-weight="900" fill="#f59e0b">B'(góc vuông)</text>
        <text x="412" y="62" font-size="12" font-weight="800" fill="#34d399">C'</text>
        <text x="370" y="136" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">S_đáy = 18</text>

        <rect x="266" y="176" width="216" height="96" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="278" y="197" font-size="12" font-weight="800" fill="#34d399">• Mặt thoáng △A'BC': Tam giác đều 6√2</text>
        <text x="278" y="218" font-size="12" font-weight="800" fill="#f59e0b">• Chóp không khí: ⅓ × 18 × 6 = 36 cm³ (1/6)</text>
        <text x="374" y="251" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">
          ${stage >= 3 ? '★ V_nước = 216 − 36 = 180 cm³!' : 'V_nước = V_hộp − V_chóp không khí'}
        </text>
      `;

      el.querySelector('#sp210d-info').innerHTML =
        `Thiết diện xanh lá <code>△A'BC'</code> là tam giác đều 2D; chóp không khí vàng <code>B'.A'BC'</code> ở góc cao nhất chiếm đúng <code>1/6</code> hộp = <b>36 cm³</b> ⇒ Lượng nước là <b>180 cm³</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      sep = st >= 2;
      render();
    };
    yawIn.oninput = render;
    el.querySelector('#sp210d-sep').onclick = () => { stage = Math.max(stage, 2); sep = !sep; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // BONUS HD VISUAL UPGRADE FOR EXISTING 204-1 (g7_antbox — HỘP 12×5×4 TRẢI PHẲNG)
  // Dual-panel Shaded 3D Box with 3D Geodesic Wrapping Path ⇄ 3 Unfolded 2D Nets!
  // ==========================================================================
  REG.g7_antbox = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="sp204-svg" viewBox="0 0 520 292" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary stepper-btn" data-m="0">Phương án 1: 12×(4+5) ★</button>
            <button type="button" class="btn stepper-btn" data-m="1">PA 2: (12+4)×5</button>
            <button type="button" class="btn stepper-btn" data-m="2">PA 3: (12+5)×4</button>
          </div>
          <span>Điểm cắt P:</span>
          <input id="sp204-p" type="range" min="10" max="90" value="44" class="ctrl-slider" style="max-width:105px" />
        </div>
        <div class="readout-box readout-mono" id="sp204-info"></div>
      </div>
    `;
    let stage = 0, mode = 0; // 0: 12 x (4+5)=15, 1: (12+4) x 5 = sqrt(281), 2: (12+5) x 4 = sqrt(305)
    const svg = el.querySelector('#sp204-svg'), pIn = el.querySelector('#sp204-p');

    function render() {
      const t = parseInt(pIn.value, 10) / 100;
      const cam = makeCamera(122, 188, 12.2, 28, 25);
      // 3D Box: X in [0..12], Y in [0..5] (0=back, 5=front!), Z in [0..4]
      // Wait: Start A = front-left-bottom (0, 5, 0), End B = back-right-top (12, 0, 4)!
      const P3 = (x, y, z) => cam.proj(x - 6, y - 2.5, z - 2);
      const F = [P3(0,5,0), P3(12,5,0), P3(12,5,4), P3(0,5,4)];
      const R = [P3(12,0,0), P3(12,5,0), P3(12,5,4), P3(12,0,4)];
      const T = [P3(0,0,4), P3(12,0,4), P3(12,5,4), P3(0,5,4)];
      const A2 = P3(0, 5, 0), B2 = P3(12, 0, 4);

      // Crossing point P in 3D on the shared hinge edge!
      let P_3d, dTotal, optStr, w1, h1, w2, h2, px2, py2, bx2, by2;
      if (mode === 0) {
        // Front (12x4) + Top (12x5) across edge (x = 12*t, y = 5, z = 4)
        const xp = 12 * t;
        P_3d = P3(xp, 5, 4);
        dTotal = Math.hypot(xp, 4) + Math.hypot(12 - xp, 5);
        optStr = '√(12² + (4+5)²) = √225 = 15.00 cm ★';
        w1 = 12; h1 = 4; w2 = 12; h2 = 5;
        px2 = xp; py2 = 4; bx2 = 12; by2 = 9;
      } else if (mode === 1) {
        // Front (12x4) + Right (5x4) across edge (x = 12, y = 5, z = 4*t)
        const zp = 4 * t;
        P_3d = P3(12, 5, zp);
        dTotal = Math.hypot(12, zp) + Math.hypot(5, 4 - zp);
        optStr = '√((12+5)² + 4²) = √305 ≈ 17.46 cm';
        w1 = 12; h1 = 4; w2 = 5; h2 = 4;
        px2 = 12; py2 = zp; bx2 = 17; by2 = 4;
      } else {
        // Left/Bottom or Top via (12+4)x5 -> Front-to-Right tilted: let's show Bottom(12x5) + Right(4x5): A(0,5,0) -> edge (12, 5*(1-t), 0) -> B(12,0,4)
        const yp = 5 * (1 - t);
        P_3d = P3(12, yp, 0);
        dTotal = Math.hypot(12, 5 - yp) + Math.hypot(yp, 4);
        optStr = '√((12+4)² + 5²) = √281 ≈ 16.76 cm';
        w1 = 12; h1 = 5; w2 = 4; h2 = 5;
        px2 = 12; py2 = 5 - yp; bx2 = 16; by2 = 5;
      }

      // Right 2D Unfolded Net Diagram
      const ox = 278, oy = 186, sc2 = mode === 0 ? 13.5 : 10.8;
      const ax = ox, ay = oy;
      const px = ox + px2 * sc2, py = oy - py2 * sc2;
      const bx = ox + bx2 * sc2, by = oy - by2 * sc2;

      const rect1 = `<rect x="${ox}" y="${oy - h1*sc2}" width="${w1*sc2}" height="${h1*sc2}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8" />`;
      const rect2 = mode === 0
        ? `<rect x="${ox}" y="${oy - (h1+h2)*sc2}" width="${w2*sc2}" height="${h2*sc2}" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8" />`
        : `<rect x="${ox + w1*sc2}" y="${oy - h2*sc2}" width="${w2*sc2}" height="${h2*sc2}" fill="rgba(245,158,11,0.20)" stroke="#f59e0b" stroke-width="1.8" />`;

      const ant3Pos = stage === 0 ? A2 : { x: (A2.x + P_3d.x) * 0.55, y: (A2.y + P_3d.y) * 0.55 };
      const ant3Ang = Math.atan2(P_3d.y - A2.y, P_3d.x - A2.x) * 180 / Math.PI;
      const ant2Pos = { x: (px + bx) * 0.5, y: (py + by) * 0.5 };
      const ant2Ang = Math.atan2(by - py, bx - px) * 180 / Math.PI;
      const S = window.SVG_SPRITES;

      svg.innerHTML = `
        ${dualFrameDefs('HỘP 3D (12×5×4 cm)', 'TRẢI PHẲNG 2 MẶT KỀ RA 2D')}
        <polygon points="${polyPts(T)}" fill="rgba(52,211,153,0.42)" stroke="#a7f3d0" stroke-width="1.4" />
        <polygon points="${polyPts(F)}" fill="rgba(14,165,233,0.46)" stroke="#bae6fd" stroke-width="1.4" />
        <polygon points="${polyPts(R)}" fill="rgba(3,105,161,0.55)" stroke="#bae6fd" stroke-width="1.4" />
        ${stage >= 1 ? `
          <polyline points="${A2.x.toFixed(1)},${A2.y.toFixed(1)} ${P_3d.x.toFixed(1)},${P_3d.y.toFixed(1)} ${B2.x.toFixed(1)},${B2.y.toFixed(1)}"
            fill="none" stroke="#fde047" stroke-width="2.6" stroke-dasharray="5,3" stroke-linecap="round" />
          <circle cx="${P_3d.x.toFixed(1)}" cy="${P_3d.y.toFixed(1)}" r="4.8" fill="#f59e0b" stroke="#fff" stroke-width="1.5" />
        ` : ''}
        <circle cx="${A2.x.toFixed(1)}" cy="${A2.y.toFixed(1)}" r="5" fill="#10b981" stroke="#fff" stroke-width="1.5" />
        <text x="${(A2.x-8).toFixed(1)}" y="${(A2.y+13).toFixed(1)}" font-size="12.5" font-weight="900" fill="#10b981">A</text>
        <circle cx="${B2.x.toFixed(1)}" cy="${B2.y.toFixed(1)}" r="5" fill="#f43f5e" stroke="#fff" stroke-width="1.5" />
        <text x="${(B2.x+7).toFixed(1)}" y="${(B2.y-4).toFixed(1)}" font-size="12.5" font-weight="900" fill="#f43f5e">B</text>
        ${S.ant(ant3Pos.x, ant3Pos.y, ant3Ang, { scale: 0.90 })}

        ${ stage >= 2 ? `
          ${rect1}
          ${rect2}
          <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="rgba(16,185,129,0.55)" stroke-width="1.8" stroke-dasharray="4,3" />
          <polyline points="${ax},${ay} ${px.toFixed(1)},${py.toFixed(1)} ${bx},${by}" fill="none" stroke="#fde047" stroke-width="2.6" />
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.8" fill="#f59e0b" stroke="#111827" stroke-width="1.4" />
          <text x="${(px+7).toFixed(1)}" y="${(py-5).toFixed(1)}" font-size="12" font-weight="900" fill="#fbbf24">P</text>
          ${S.ant(ant2Pos.x, ant2Pos.y, ant2Ang, { scale: 0.85 })}
        ` : `<text x="374" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--muted)">Bấm Bước 2/4 để mở phẳng mặt hộp sang 2D →</text>`}

        <rect x="256" y="206" width="236" height="66" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="374" y="227" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">Độ dài AP + PB hiện tại = ${dTotal.toFixed(2)} cm</text>
        <text x="374" y="253" text-anchor="middle" font-size="12.2" font-weight="900" fill="${mode===0 ? '#10b981' : '#f59e0b'}">${optStr}</text>
      `;

      el.querySelector('#sp204-info').innerHTML =
        `Đang mở phẳng theo <b>Phương án ${mode + 1}/3</b> | Tổng đường bò <code>AP + PB = ${dTotal.toFixed(2)} cm</code> (Ngắn nhất tuyệt đối khi gộp 2 cạnh nhỏ nhất <code>4 + 5 = 9</code> thành <b>15 cm</b>!).`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st <= 2) { mode = 0; pIn.value = 25; }
      else if (st === 3) { mode = 0; pIn.value = 44; } // 4/9 ≈ 44.4% collinear!
      else { mode = 0; pIn.value = 44; }
      render();
    };
    pIn.oninput = () => { stage = Math.max(stage, 2); render(); };
    el.querySelectorAll('[data-m]').forEach(b => {
      b.onclick = () => {
        mode = parseInt(b.getAttribute('data-m'), 10);
        stage = Math.max(stage, 2);
        pIn.value = mode === 0 ? 44 : 71;
        render();
      };
    });
    window.VIZ_ACTIVE_SET_STAGE(0);
  };
})();
