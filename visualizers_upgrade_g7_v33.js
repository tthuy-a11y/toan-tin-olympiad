/* ==========================================================================
   V33 — BATCH 2 (GRADE 7): 20 INTERACTIVE 5-STAGE SVG VISUALIZER UPGRADES
   Covers:
   • 211-2, 211-3, 211-4 (Pick's Theorem & Lattice Polygons)
   • 215-2, 215-3, 215-4 (Waterloo Fryer Multi-Tier Patterns & 3D/2D Bijections)
   • 214-2, 214-3, 214-4 (JJMO Grid Angles & Pinwheel Dissections)
   • 213-2, 213-3 (Russian Math Circle Invariants & Monovariants)
   • 216-2, 216-3, 216-4 (ACSL Prefix/Postfix Stack & Knuth Catalan Shunting)
   • 212-2, 212-4 (Stars & Bars with Lower/Upper Bounds & Inclusion-Exclusion)
   • 203-4 (Two-Stage Dilution Mass Conservation)
   • 207-4 (Three Overlapping Square Carpets Inclusion-Exclusion)
   • 206-2, 206-4 (3-Color Residue Tiling & 5x5 Knight's Tour Parity)
   ========================================================================== */

(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});

  function regVar(key, title, caps, mountFn) {
    VCAP[key] = { title, caps };
    VREG[key] = mountFn;
  }

  // ==========================================================================
  // 1. 211-2: TAM GIÁC VUÔNG 24×18 — ĐỐI XỨNG HÌNH CHỮ NHẬT & ĐỊNH LÝ PICK
  // ==========================================================================
  regVar('211-2', 'Đối Xứng Hình Chữ Nhật 24×18 & Định Lý Pick Trên Tam Giác Vuông OAB', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác vuông <code>O(0,0) – A(24,0) – B(0,18)</code> trên mặt phẳng tọa độ; cần đếm số điểm nguyên nằm hẳn bên trong.',
    '👣 <b>Bước 1/4:</b> Xét cạnh huyền <code>AB</code>: vì <code>ƯCLN(24, 18) = 6</code> nên đoạn <code>AB</code> được chia thành <code>6</code> bước lưới bằng nhau (chứa <code>5</code> điểm nguyên bên trong đường chéo).',
    '🔎 <b>Bước 2/4:</b> Cộng số điểm nguyên trên toàn bộ chu vi tam giác: <code>B = 24 + 18 + 6 = 48</code> điểm biên; diện tích <code>S = ½ × 24 × 18 = 216</code>.',
    '📐 <b>Bước 3/4:</b> Đối chiếu ghép hình chữ nhật <code>24 × 18</code>: bên trong có <code>23 × 17 = 391</code> điểm nguyên, trừ <code>5</code> điểm nằm trên đường chéo <code>AB</code> rồi chia đôi.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cả Định lý Pick và phép đối xứng đều cho <b>I = 216 − 48/2 + 1 = (391 − 5) / 2 = 193 điểm nguyên</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-211-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Quét cột nguyên x (0..24): <b id="v33-211-2-lbl" class="readout-mono">x = 8</b></span>
          <input id="v33-211-2-sl" type="range" min="0" max="24" step="1" value="8" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-211-2-info"></div>
      </div>
    `;
    let st = 0, xCol = 8;
    const svg = el.querySelector('#v33-211-2-svg'), sl = el.querySelector('#v33-211-2-sl');

    function render() {
      const ox = 38, oy = 218, sx = 8.2, sy = 9.0;
      const ax = ox + 24 * sx, ay = oy;
      const bx = ox, by = oy - 18 * sy;
      const cx = ax, cy = by;

      const yExact4 = 72 - 3 * xCol; // 4 * y_AB = 72 - 3x
      const onDiag = (xCol > 0 && xCol < 24 && yExact4 % 4 === 0);
      const maxInY = (xCol <= 0 || xCol >= 24) ? 0 : Math.ceil(yExact4 / 4) - 1;
      const colPts = Math.max(0, maxInY);

      let gridLines = '';
      for (let gx = 0; gx <= 24; gx += 4) {
        const px = ox + gx * sx;
        gridLines += `<line x1="${px.toFixed(1)}" y1="${by}" x2="${px.toFixed(1)}" y2="${oy}" stroke="var(--border)" stroke-width="0.7" stroke-dasharray="2 2"/>`;
      }
      for (let gy = 0; gy <= 18; gy += 3) {
        const py = oy - gy * sy;
        gridLines += `<line x1="${ox}" y1="${py.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--border)" stroke-width="0.7" stroke-dasharray="2 2"/>`;
      }

      let colDots = '';
      const colX = ox + xCol * sx;
      const yTop = oy - (yExact4 / 4) * sy;
      if (xCol > 0 && xCol < 24) {
        colDots += `<line x1="${colX.toFixed(1)}" y1="${oy}" x2="${colX.toFixed(1)}" y2="${yTop.toFixed(1)}" stroke="#0ea5e9" stroke-width="1.6" stroke-dasharray="3 2"/>`;
        for (let yy = 1; yy <= colPts; yy++) {
          colDots += `<circle cx="${colX.toFixed(1)}" cy="${(oy - yy * sy).toFixed(1)}" r="2.2" fill="#10b981"/>`;
        }
      }

      let diagPts = '';
      if (st >= 1) {
        for (let k = 0; k <= 6; k++) {
          const dx = 4 * k, dy = 18 - 3 * k;
          const px = ox + dx * sx, py = oy - dy * sy;
          const isMid = k > 0 && k < 6;
          diagPts += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isMid ? 4.2 : 3.6}" fill="${isMid ? '#d97706' : '#e11d48'}"/>`;
        }
      }

      let rectOverlay = '';
      if (st >= 3) {
        rectOverlay = `
          <polygon points="${bx},${by} ${cx.toFixed(1)},${cy} ${ax.toFixed(1)},${ay}" fill="rgba(124,58,237,0.09)" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="${(ox + 15.5 * sx).toFixed(1)}" y="${(by + 22).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#7c3aed">Nửa đối xứng C(24,18)</text>
        `;
      }

      const stageLine1 = st === 0 ? 'Bước 0: Dựng △OAB vuông tại O'
        : (st === 1 ? 'Bước 1: ƯCLN(24, 18) = 6 đoạn chéo'
        : (st === 2 ? 'Bước 2: Tổng biên B = 24+18+6 = 48'
        : (st === 3 ? 'Bước 3: HCN 24×18 có 23×17 = 391' : 'Bước 4: Hội tụ Pick & Đối xứng')));
      const stageLine2 = st === 0 ? 'Diện tích S = ½ × 24 × 18 = 216'
        : (st === 1 ? 'Có 5 điểm nguyên giữa đoạn AB'
        : (st === 2 ? 'Công thức Pick: I = S − B/2 + 1'
        : (st === 3 ? 'Trừ 5 điểm chéo rồi chia 2 tam giác' : 'I = 216 − 24 + 1 = (391 − 5) / 2')));
      const bottomBanner = st === 0 ? 'Cần tìm: Số điểm nguyên trong I = ?'
        : (st === 1 ? 'Điểm chéo AB: (4k, 18 − 3k), k=1..5'
        : (st === 2 ? 'Thay số: I = 216 − 48 / 2 + 1'
        : (st === 3 ? 'Đối xứng: I = (391 − 5) ÷ 2' : '🎯 Đáp số: I = 193 điểm nguyên')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tam Giác Vuông O(0,0)–A(24,0)–B(0,18) &amp; Lưới Điểm Nguyên</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${gridLines}
        ${rectOverlay}
        <polygon points="${ox},${oy} ${ax.toFixed(1)},${ay} ${bx},${by}" fill="${st === 4 ? 'rgba(16,185,129,0.16)' : 'rgba(14,165,233,0.11)'}" stroke="${st >= 2 ? '#0ea5e9' : 'var(--fg)'}" stroke-width="2"/>
        ${colDots}
        ${diagPts}
        <text x="${ox - 10}" y="${oy + 14}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">O(0,0)</text>
        <text x="${(ax - 12).toFixed(1)}" y="${oy + 14}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">A(24,0)</text>
        <text x="${ox + 22}" y="${by - 6}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">B(0,18)</text>
        <text x="137" y="254" text-anchor="middle" font-size="9.8" font-weight="800" fill="#10b981">Cột x = ${xCol}: có ${colPts} điểm trong${onDiag ? ' (+1 chéo)' : ''}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">PHÂN TÍCH LƯỚI TỌA ĐỘ</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${stageLine1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${stageLine2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Cạnh góc vuông: OA = 24, OB = 18</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="${st >= 1 ? '#d97706' : 'var(--muted)'}">Cạnh AB: ${st >= 1 ? 'ƯCLN(24,18) = 6 đoạn' : 'Đang xét ước chung hai cạnh'}</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Soi cột x = ${xCol}: y &lt; ${(yExact4 / 4).toFixed(2)}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.2" font-weight="800" fill="#10b981">Số điểm trong tại cột x=${xCol}: ${colPts}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">${onDiag ? `Điểm (${xCol}, ${yExact4 / 4}) nằm đúng trên AB` : 'Không có điểm nguyên trên AB tại x này'}</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${bottomBanner}</text>
      `;

      el.querySelector('#v33-211-2-lbl').textContent = `x = ${xCol}`;
      el.querySelector('#v33-211-2-info').innerHTML = st === 0
        ? `Cột <code>x = ${xCol}</code> có tung độ biên <code>y = 18 − 3×${xCol}/4 = ${(yExact4 / 4).toFixed(2)}</code> ⇒ chứa <b>${colPts}</b> điểm nguyên dương bên trong.`
        : `Tại <code>x = ${xCol}</code>: <b>${colPts}</b> điểm trong ${onDiag ? `(chạm điểm chéo nguyên <code>(${xCol}, ${yExact4 / 4})</code>)` : ''} • Biên <code>B = 48</code>, diện tích <code>S = 216</code>.`;
    }

    sl.addEventListener('input', () => { xCol = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [6, 8, 12, 16, 4];
      xCol = preset[s] !== undefined ? preset[s] : 8;
      sl.value = String(xCol);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 2. 211-3: NGÔI SAO BỐN CÁNH ĐỐI XỨNG TRÊN LƯỚI 6×6 — ĐỊNH LÝ PICK & CẮT GHÉP
  // ==========================================================================
  regVar('211-3', 'Định Lý Pick & Cắt Ghép Ngôi Sao Bốn Cánh Đối Xứng Trên Lưới 6×6', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ngôi sao 4 cánh đối xứng nối 8 đỉnh nút lưới khép kín trong khung tọa độ <code>6 × 6</code>.',
    '👣 <b>Bước 1/4:</b> Đếm điểm biên: mỗi cạnh ngôi sao là bước chéo <code>1 × 2</code> có <code>ƯCLN(1, 2) = 1</code> nên trên biên chỉ có đúng <b>B = 8 đỉnh</b>.',
    '🔎 <b>Bước 2/4:</b> Đếm điểm nguyên nằm hẳn bên trong: gồm tâm <code>(3, 3)</code> và 4 nhánh chữ thập mỗi nhánh 2 điểm ⇒ <b>I = 9 điểm trong</b>.',
    '📐 <b>Bước 3/4:</b> Kiểm chứng cắt ghép: nối 4 đỉnh lõm <code>(2,4)–(4,4)–(4,2)–(2,2)</code> tách hình thành 1 hình vuông tâm <code>2 × 2 = 4</code> và 4 tam giác cánh <code>4 × (½·2·2) = 8</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Công thức Pick cho đa giác lõm khớp tuyệt đối với cắt ghép: <b>S = 9 + 8/2 − 1 = 4 + 8 = 12</b>!'
  ], function (el) {
    const ptsList = [
      { x: 3, y: 6, t: 'B' }, { x: 4, y: 4, t: 'B' }, { x: 6, y: 3, t: 'B' }, { x: 4, y: 2, t: 'B' },
      { x: 3, y: 0, t: 'B' }, { x: 2, y: 2, t: 'B' }, { x: 0, y: 3, t: 'B' }, { x: 2, y: 4, t: 'B' },
      { x: 3, y: 3, t: 'I' }, { x: 3, y: 5, t: 'I' }, { x: 3, y: 4, t: 'I' }, { x: 3, y: 2, t: 'I' },
      { x: 3, y: 1, t: 'I' }, { x: 1, y: 3, t: 'I' }, { x: 2, y: 3, t: 'I' }, { x: 4, y: 3, t: 'I' }, { x: 5, y: 3, t: 'I' }
    ];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-211-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔍 Soi nút lưới #1..17: <b id="v33-211-3-lbl" class="readout-mono">#1 (3, 6)</b></span>
          <input id="v33-211-3-sl" type="range" min="0" max="16" step="1" value="0" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-211-3-info"></div>
      </div>
    `;
    let st = 0, pIdx = 0;
    const svg = el.querySelector('#v33-211-3-svg'), sl = el.querySelector('#v33-211-3-sl');

    function render() {
      const ox = 45, oy = 226, step = 30;
      const toX = gx => ox + gx * step;
      const toY = gy => oy - gy * step;

      let grid = '';
      for (let i = 0; i <= 6; i++) {
        grid += `<line x1="${toX(i)}" y1="${toY(6)}" x2="${toX(i)}" y2="${toY(0)}" stroke="var(--border)" stroke-width="0.9"/>`;
        grid += `<line x1="${toX(0)}" y1="${toY(i)}" x2="${toX(6)}" y2="${toY(i)}" stroke="var(--border)" stroke-width="0.9"/>`;
      }

      const starVerts = ptsList.slice(0, 8).map(p => `${toX(p.x)},${toY(p.y)}`).join(' ');
      let dissect = '';
      if (st >= 3) {
        dissect = `<rect x="${toX(2)}" y="${toY(4)}" width="${2 * step}" height="${2 * step}" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 2"/>`;
      }

      let dots = '';
      ptsList.forEach((p, idx) => {
        const isB = p.t === 'B';
        const showB = st >= 1 && isB;
        const showI = st >= 2 && !isB;
        const isSel = idx === pIdx;
        if (st === 0 && !isB && !isSel) return;
        const col = isB ? (showB ? '#d97706' : '#0ea5e9') : (showI ? '#10b981' : 'var(--muted)');
        dots += `<circle cx="${toX(p.x)}" cy="${toY(p.y)}" r="${isSel ? 6.2 : (isB ? 4.2 : 4.0)}" fill="${col}" stroke="${isSel ? '#e11d48' : 'none'}" stroke-width="2.2"/>`;
      });

      const cur = ptsList[pIdx];
      const sLine1 = st === 0 ? 'Bước 0: Nối 8 đỉnh sao trên lưới 6×6'
        : (st === 1 ? 'Bước 1: Mỗi cạnh đi chéo vector (1,2)'
        : (st === 2 ? 'Bước 2: Chữ thập tâm gồm 9 nút trong'
        : (st === 3 ? 'Bước 3: Tách vuông lõi 2×2 + 4 cánh' : 'Bước 4: Pick khớp cắt ghép diện tích')));
      const sLine2 = st === 0 ? 'Đa giác lõm khép kín không tự cắt'
        : (st === 1 ? 'ƯCLN(1,2) = 1 ⇒ Biên B = 8 điểm'
        : (st === 2 ? 'Tâm (3,3) + 4×2 nút nhánh ⇒ I = 9'
        : (st === 3 ? 'S = S_vuông (4) + 4 × S_cánh (2)' : 'S = I + B/2 − 1 = 9 + 4 − 1')));
      const banner = st === 0 ? 'Cần tìm: Diện tích ngôi sao S = ?'
        : (st === 1 ? 'Đã xác định điểm biên: B = 8'
        : (st === 2 ? 'Đã đếm điểm trong: I = 9, B = 8'
        : (st === 3 ? 'Cắt ghép: S = 2×2 + 4 × (½·2·2)' : '🎯 Đáp số: S = 12 đơn vị diện tích')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Ngôi Sao Bốn Cánh Đối Xứng Trên Lưới 6×6 (Định Lý Pick)</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${grid}
        <polygon points="${starVerts}" fill="${st === 4 ? 'rgba(16,185,129,0.18)' : 'rgba(14,165,233,0.13)'}" stroke="#0ea5e9" stroke-width="2.1"/>
        ${dissect}
        ${dots}
        <text x="137" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="${cur.t === 'B' ? '#d97706' : '#10b981'}">Nút #${pIdx + 1}: (${cur.x}, ${cur.y}) — ${cur.t === 'B' ? 'Đỉnh biên (B)' : 'Điểm trong (I)'}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">ĐỊNH LÝ PICK ĐA GIÁC LÕM</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${sLine1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${sLine2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10.2" font-weight="800" fill="${st >= 1 ? '#d97706' : 'var(--muted)'}">Số điểm trên biên: ${st >= 1 ? 'B = 8 đỉnh' : 'Đang đếm B...'}</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="${st >= 2 ? '#10b981' : 'var(--muted)'}">Số điểm bên trong: ${st >= 2 ? 'I = 9 điểm' : 'Đang đếm I...'}</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Đang soi nút: (${cur.x}, ${cur.y})</text>
        <text x="389" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Phân loại: ${cur.t === 'B' ? 'Nằm trên cạnh biên ngôi sao' : 'Nằm hẳn trong miền ngôi sao'}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">Công thức Pick: S = I + B/2 − 1</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${banner}</text>
      `;

      el.querySelector('#v33-211-3-lbl').textContent = `#${pIdx + 1} (${cur.x}, ${cur.y})`;
      el.querySelector('#v33-211-3-info').innerHTML = `Đang chọn nút <code>(${cur.x}, ${cur.y})</code>: thuộc nhóm <b>${cur.t === 'B' ? 'Điểm biên B (1 trong 8 đỉnh)' : 'Điểm nằm hẳn bên trong I (1 trong 9 nút chữ thập)'}</b>.`;
    }

    sl.addEventListener('input', () => { pIdx = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const mapIdx = [0, 2, 8, 1, 8];
      pIdx = mapIdx[s] || 0;
      sl.value = String(pIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 3. 211-4: TAM GIÁC XIÊN O(0,0)–P(30,12)–Q(10,26) — SHOELACE & PICK ĐẢO
  // ==========================================================================
  regVar('211-4', 'Định Thức Dây Giày & Định Lý Pick Trên Tam Giác Xiên O(0,0)–P(30,12)–Q(10,26)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác có cả 3 cạnh xiên <code>O(0,0), P(30,12), Q(10,26)</code> đặt trong khung chữ nhật bao <code>30 × 26</code>.',
    '👣 <b>Bước 1/4:</b> Tính diện tích bằng khung chữ nhật trừ 3 tam giác vuông góc: <code>S = 30×26 − (180 + 130 + 140) = 780 − 450 = 330</code> (khớp định thức <code>½|30·26 − 12·10|</code>).',
    '🔎 <b>Bước 2/4:</b> Đếm điểm nguyên trên 3 cạnh xiên bằng ƯCLN: <code>ƯCLN(30,12) = 6</code>, <code>ƯCLN(20,14) = 2</code>, <code>ƯCLN(10,26) = 2</code> ⇒ <b>B = 6 + 2 + 2 = 10 điểm biên</b>.',
    '📐 <b>Bước 3/4:</b> Thiết lập phương trình Định lý Pick đảo rút <code>I</code> theo <code>S</code> và <code>B</code>: <code>I = S − B/2 + 1</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số điểm nguyên nằm hẳn bên trong tam giác <code>OPQ</code> là <b>I = 330 − 10/2 + 1 = 326 điểm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-211-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Quét lát cắt dọc x (0..30): <b id="v33-211-4-lbl" class="readout-mono">x = 10</b></span>
          <input id="v33-211-4-sl" type="range" min="0" max="30" step="1" value="10" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-211-4-info"></div>
      </div>
    `;
    let st = 0, xVal = 10;
    const svg = el.querySelector('#v33-211-4-svg'), sl = el.querySelector('#v33-211-4-sl');

    function render() {
      const ox = 36, oy = 220, sx = 6.6, sy = 6.4;
      const X = v => (ox + v * sx).toFixed(1);
      const Y = v => (oy - v * sy).toFixed(1);

      const yLow = 0.4 * xVal; // OP: y = 12/30 x = 2/5 x
      const yHigh = xVal <= 10 ? (2.6 * xVal) : (26 - 0.7 * (xVal - 10));
      let strictCnt = 0;
      if (xVal > 0 && xVal < 30) {
        const minInt = Math.floor(yLow + 1e-9) + 1;
        const maxInt = Math.ceil(yHigh - 1e-9) - 1;
        strictCnt = Math.max(0, maxInt - minInt + 1);
      }

      let boxDecor = '';
      if (st >= 1) {
        boxDecor = `
          <rect x="${X(0)}" y="${Y(26)}" width="${(30 * sx).toFixed(1)}" height="${(26 * sy).toFixed(1)}" fill="rgba(124,58,237,0.06)" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="${X(23)}" y="${Y(23.5)}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">140</text>
          <text x="${X(3.5)}" y="${Y(19)}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">130</text>
          <text x="${X(21)}" y="${Y(3.5)}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">180</text>
        `;
      }

      const bPts = [
        [0, 0], [5, 2], [10, 4], [15, 6], [20, 8], [25, 10],
        [30, 12], [20, 19], [10, 26], [5, 13]
      ];
      let bDots = '';
      if (st >= 2) {
        bPts.forEach(([bx, by]) => {
          const isVert = (bx === 0 && by === 0) || (bx === 30 && by === 12) || (bx === 10 && by === 26);
          bDots += `<circle cx="${X(bx)}" cy="${Y(by)}" r="${isVert ? 4.3 : 3.5}" fill="${isVert ? '#e11d48' : '#d97706'}"/>`;
        });
      }

      let sliceSvg = '';
      if (xVal > 0 && xVal < 30) {
        sliceSvg = `<line x1="${X(xVal)}" y1="${Y(yLow)}" x2="${X(xVal)}" y2="${Y(yHigh)}" stroke="#10b981" stroke-width="2.1"/>`;
      }

      const l1 = st === 0 ? 'Bước 0: Tam giác 3 cạnh xiên OPQ'
        : (st === 1 ? 'Bước 1: Khung bao 30×26 trừ 3 góc'
        : (st === 2 ? 'Bước 2: Đếm biên bằng ƯCLN 3 cạnh'
        : (st === 3 ? 'Bước 3: Rút I từ công thức Pick đảo' : 'Bước 4: Kết tinh số điểm nguyên trong')));
      const l2 = st === 0 ? 'Đỉnh O(0,0), P(30,12), Q(10,26)'
        : (st === 1 ? 'S = 780 − (180+130+140) = 330'
        : (st === 2 ? 'B = gcd(30,12)+gcd(20,14)+gcd(10,26)'
        : (st === 3 ? 'I = S − B/2 + 1 = 330 − 10/2 + 1' : 'Tổng 29 lát cắt dọc x = 1..29 khớp!')));
      const ban = st === 0 ? 'Cần tìm: Số điểm nguyên trong I = ?'
        : (st === 1 ? 'Diện tích chuẩn xác: S = 330'
        : (st === 2 ? 'Tổng điểm biên: B = 6 + 2 + 2 = 10'
        : (st === 3 ? 'Thay vào Pick: I = 330 − 5 + 1' : '🎯 Đáp số: I = 326 điểm nguyên')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tam Giác Xiên O(0,0)–P(30,12)–Q(10,26): Khung Bao &amp; Pick</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${boxDecor}
        <polygon points="${X(0)},${Y(0)} ${X(30)},${Y(12)} ${X(10)},${Y(26)}" fill="${st === 4 ? 'rgba(16,185,129,0.17)' : 'rgba(14,165,233,0.13)'}" stroke="#0ea5e9" stroke-width="2"/>
        ${sliceSvg}
        ${bDots}
        <text x="${ox + 10}" y="${oy + 14}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">O(0,0)</text>
        <text x="${ox + 186}" y="${oy - 62}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0ea5e9">P(30,12)</text>
        <text x="${ox + 68}" y="${oy - 170}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0ea5e9">Q(10,26)</text>
        <text x="137" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="#10b981">Lát x = ${xVal}: chứa ${strictCnt} điểm nguyên trong</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">DÂY GIÀY &amp; ĐỊNH LÝ PICK</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10.2" font-weight="800" fill="${st >= 1 ? '#10b981' : 'var(--muted)'}">Diện tích: ${st >= 1 ? 'S = ½|30·26 − 12·10| = 330' : 'Đang tính diện tích S...'}</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="${st >= 2 ? '#d97706' : 'var(--muted)'}">Điểm biên: ${st >= 2 ? 'B = 6 + 2 + 2 = 10 nút' : 'Đang tính điểm biên B...'}</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Tại x = ${xVal}: y ∈ (${yLow.toFixed(1)}; ${yHigh.toFixed(1)})</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.2" font-weight="800" fill="#10b981">Điểm nguyên trên lát x=${xVal}: ${strictCnt}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Pick đảo: I = S − B/2 + 1</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-211-4-lbl').textContent = `x = ${xVal}`;
      el.querySelector('#v33-211-4-info').innerHTML = `Lát cắt dọc <code>x = ${xVal}</code> bị chặn bởi <code>${yLow.toFixed(2)} &lt; y &lt; ${yHigh.toFixed(2)}</code> ⇒ có đúng <b>${strictCnt}</b> điểm nguyên nằm hẳn bên trong.`;
    }

    sl.addEventListener('input', () => { xVal = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [10, 15, 20, 12, 10];
      xVal = preset[s] || 10;
      sl.value = String(xVal);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 4. 215-2: WATERLOO FRYER — THÁP TAM GIÁC SỐ LẺ NICOMACHUS (DÒNG THỨ 10)
  // ==========================================================================
  regVar('215-2', 'Tháp Tam Giác Số Lẻ Nicomachus & Quy Luật Tổng Dòng Thứ n', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Các số nguyên dương lẻ <code>1, 3, 5, 7, ...</code> xếp thành tháp tam giác sao cho Dòng <code>n</code> chứa đúng <code>n</code> số lẻ liên tiếp.',
    '👣 <b>Bước 1/4:</b> Đếm số lượng phía trên Dòng 10: 9 dòng đầu tiên chứa <code>1 + 2 + ··· + 9 = 45</code> số lẻ đầu tiên (có tổng bằng <code>45² = 2025</code>).',
    '🔎 <b>Bước 2/4:</b> Tính gộp hết Dòng 10: 10 dòng đầu chứa <code>45 + 10 = 55</code> số lẻ đầu tiên (có tổng bằng <code>55² = 3025</code>).',
    '📐 <b>Bước 3/4:</b> Đối chiếu trực tiếp trên Dòng 10: gồm 10 số lẻ từ <code>91</code> đến <code>109</code> đối xứng quanh trung bình cộng <code>(91 + 109)/2 = 100 = 10²</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng các số trên Dòng 10 bằng <b>55² − 45² = 3025 − 2025 = 10 × 100 = 1000</b> (đúng bằng <code>10³</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-215-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔺 Chọn tầng tháp n (1..10): <b id="v33-215-2-lbl" class="readout-mono">Dòng n = 4</b></span>
          <input id="v33-215-2-sl" type="range" min="1" max="10" step="1" value="4" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-215-2-info"></div>
      </div>
    `;
    let st = 0, rowN = 4;
    const svg = el.querySelector('#v33-215-2-svg'), sl = el.querySelector('#v33-215-2-sl');

    function render() {
      const prevCnt = (rowN * (rowN - 1)) / 2;
      const totCnt = (rowN * (rowN + 1)) / 2;
      const firstOdd = 2 * prevCnt + 1; // n^2 - n + 1
      const lastOdd = 2 * totCnt - 1;   // n^2 + n - 1
      const avgVal = rowN * rowN;
      const rowSum = rowN * rowN * rowN;

      let pyr = '';
      let val = 1;
      for (let r = 1; r <= 5; r++) {
        const cy = 44 + (r - 1) * 32;
        const startX = 137 - ((r - 1) * 36) / 2;
        const hi = r === rowN;
        for (let c = 0; c < r; c++) {
          const cx = startX + c * 36;
          pyr += `
            <rect x="${cx - 15}" y="${cy}" width="30" height="24" rx="5"
              fill="${hi ? 'rgba(16,185,129,0.22)' : 'rgba(14,165,233,0.11)'}"
              stroke="${hi ? '#10b981' : '#0ea5e9'}" stroke-width="${hi ? 2 : 1.2}"/>
            <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">${val}</text>
          `;
          val += 2;
        }
      }

      const stripText = rowN <= 4
        ? Array.from({ length: rowN }, (_, i) => firstOdd + 2 * i).join(' + ')
        : `${firstOdd} + ${firstOdd + 2} + ··· + ${lastOdd}`;

      const l1 = st === 0 ? 'Bước 0: Cấu trúc tháp tam giác số lẻ'
        : (st === 1 ? 'Bước 1: Tổng 9 dòng đầu = 45 số lẻ'
        : (st === 2 ? 'Bước 2: Tổng 10 dòng đầu = 55 số lẻ'
        : (st === 3 ? 'Bước 3: Dòng 10 từ 91..109 (TB = 100)' : 'Bước 4: Định lý Nicomachus Dòng n = n³')));
      const l2 = st === 0 ? 'Dòng thứ n chứa đúng n số lẻ liên tiếp'
        : (st === 1 ? '1+3+···+89 = 45² = 2025'
        : (st === 2 ? '1+3+···+109 = 55² = 3025'
        : (st === 3 ? 'Ghép cặp đầu–cuối: 91+109 = 200' : '55² − 45² = 3025 − 2025 = 10³')));
      const ban = st === 0 ? 'Cần tìm: Tổng 10 số lẻ ở Dòng 10 = ?'
        : (st === 1 ? 'Phía trên Dòng 10: S_9 = 45² = 2025'
        : (st === 2 ? 'Tính hết Dòng 10: S_10 = 55² = 3025'
        : (st === 3 ? 'Dòng 10: 10 số × TB 100 = 10 × 10²' : '🎯 Đáp số: Tổng Dòng 10 = 1000')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tháp Tam Giác Số Lẻ Nicomachus (Waterloo Fryer)</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${pyr}
        <rect x="26" y="206" width="222" height="48" rx="7" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.3"/>
        <text x="137" y="224" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">Dòng n = ${rowN}: ${stripText}</text>
        <text x="137" y="245" text-anchor="middle" font-size="10" font-weight="900" fill="#10b981">${st === 0 && rowN === 10 ? 'Gồm 10 số lẻ liên tiếp' : `TB = ${avgVal} ⇒ Tổng = ${rowN}×${avgVal} = ${rowSum}`}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">QUY LUẬT HIỆU HAI BÌNH PHƯƠNG</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Tổng k số lẻ đầu luôn bằng k²</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Trước Dòng ${rowN}: có ${prevCnt} số lẻ</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Dòng ${rowN}: từ ${firstOdd} tới ${lastOdd}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Trung bình cộng = ${rowN}² = ${avgVal}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Hiệu: ${totCnt}² − ${prevCnt}² = ${rowN}³</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-215-2-lbl').textContent = `Dòng n = ${rowN}`;
      el.querySelector('#v33-215-2-info').innerHTML = st === 0 && rowN === 10
        ? `Đang chọn <code>Dòng 10</code>: bắt đầu sau <code>45</code> số lẻ đầu tiên.`
        : `Dòng <code>n = ${rowN}</code> gồm <code>${rowN}</code> số lẻ <code>[${firstOdd}..${lastOdd}]</code> • Tổng = <code>${totCnt}² − ${prevCnt}² = ${rowN}³ = ${rowSum}</code>.`;
    }

    sl.addEventListener('input', () => { rowN = +sl.value; if (st === 0 && rowN === 10) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [4, 9, 5, 8, 10];
      rowN = preset[s] || 4;
      sl.value = String(rowN);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 5. 215-3: BẢNG NHÂN CỬU CHƯƠNG 10×10 — NHÂN TỬ HÀNG & VIỀN CHỮ L (GNOMON)
  // ==========================================================================
  regVar('215-3', 'Bảng Nhân 10×10: Phân Nhân Tử Theo Hàng & Phân Lớp Viền Chữ L', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng ô vuông <code>10 × 10</code> gồm 100 ô, mỗi ô ở Hàng <code>i</code> Cột <code>j</code> ghi tích <code>i × j</code>.',
    '👣 <b>Bước 1/4:</b> Đặt thừa số chung theo từng hàng: Hàng thứ <code>i</code> có tổng bằng <code>i × (1 + 2 + ··· + 10) = 55i</code>.',
    '🔎 <b>Bước 2/4:</b> Cộng cả 10 hàng lại và đặt <code>55</code> làm thừa số chung: <code>55 × (1 + 2 + ··· + 10) = 55 × 55</code>.',
    '📐 <b>Bước 3/4:</b> Góc nhìn hình học — tách bảng thành 10 lớp viền chữ L ngược: viền thứ <code>k</code> có tổng đúng bằng <code>k³</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng toàn bộ 100 ô số trong bảng nhân là <b>55² = 1³ + 2³ + ··· + 10³ = 3025</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-215-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🟦 Soi lớp / hàng k (1..10): <b id="v33-215-3-lbl" class="readout-mono">k = 4</b></span>
          <input id="v33-215-3-sl" type="range" min="1" max="10" step="1" value="4" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-215-3-info"></div>
      </div>
    `;
    let st = 0, kSel = 4;
    const svg = el.querySelector('#v33-215-3-svg'), sl = el.querySelector('#v33-215-3-sl');

    function render() {
      const ox = 32, oy = 42, cs = 19.5;
      let cells = '';
      for (let r = 1; r <= 10; r++) {
        for (let c = 1; c <= 10; c++) {
          const x = ox + (c - 1) * cs, y = oy + (r - 1) * cs;
          const layer = Math.max(r, c);
          let fill = 'var(--card)';
          let stroke = 'var(--border)';
          if (st === 1 || st === 2) {
            if (r === kSel) { fill = 'rgba(14,165,233,0.26)'; stroke = '#0ea5e9'; }
            else if (st === 2) { fill = 'rgba(16,185,129,0.11)'; }
          } else if (st >= 3) {
            if (layer === kSel) { fill = 'rgba(217,119,6,0.28)'; stroke = '#d97706'; }
            else if (layer < kSel) { fill = 'rgba(16,185,129,0.13)'; }
          } else {
            if (r === kSel && c === kSel) { fill = 'rgba(124,58,237,0.24)'; stroke = '#7c3aed'; }
          }
          cells += `
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs - 1.2).toFixed(1)}" height="${(cs - 1.2).toFixed(1)}" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="0.9"/>
            <text x="${(x + cs / 2 - 0.6).toFixed(1)}" y="${(y + 12.8).toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="800" fill="var(--fg)">${r * c}</text>
          `;
        }
      }

      const rowSum = 55 * kSel;
      const gnomonSum = kSel * kSel * kSel;
      const subTri = (kSel * (kSel + 1)) / 2;
      const subSqSum = subTri * subTri;

      const l1 = st === 0 ? 'Bước 0: Ma trận bảng nhân 10×10 (100 ô)'
        : (st === 1 ? `Bước 1: Cộng Hàng ${kSel} = ${kSel}×(1+··+10)`
        : (st === 2 ? 'Bước 2: Cộng 10 hàng = 55×(1+··+10)'
        : (st === 3 ? `Bước 3: Viền chữ L thứ k=${kSel} có tổng k³` : 'Bước 4: Song ánh Tổng Lập Phương = 55²')));
      const l2 = st === 0 ? 'Ô (i, j) mang giá trị tích i × j'
        : (st === 1 ? `Tổng riêng Hàng ${kSel} = 55 × ${kSel} = ${rowSum}`
        : (st === 2 ? 'Tích hai tổng tam giác: T₁₀ × T₁₀'
        : (st === 3 ? `Viền L_${kSel} = ${gnomonSum}; góc ${kSel}×${kSel} = ${subSqSum}` : '1³ + 2³ + ··· + 10³ = (1 + ··· + 10)²')));
      const ban = st === 0 ? 'Cần tìm: Tổng toàn bộ 100 ô số = ?'
        : (st === 1 ? `Hàng i bất kỳ có tổng = 55i`
        : (st === 2 ? 'Gộp 10 hàng: S = 55 × 55'
        : (st === 3 ? `Viền chữ L thứ ${kSel}: tổng = ${kSel}³ = ${gnomonSum}` : '🎯 Đáp số: Tổng 100 ô = 3025')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bảng Nhân Cửu Chương 10×10 &amp; Cấu Trúc Viền Chữ L</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${cells}
        <text x="137" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">${st >= 3 ? `Viền chữ L thứ ${kSel}: tổng = ${gnomonSum}` : `Hàng ${kSel}: tổng 10 ô = 55×${kSel} = ${rowSum}`}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">NHÂN TỬ HÓA MA TRẬN TÍCH</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Tổng 1..10 = 10 × 11 / 2 = 55</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Tổng Hàng ${kSel}: 55 × ${kSel} = ${rowSum}</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Tổng Viền chữ L(${kSel}): ${kSel}³ = ${gnomonSum}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">${st === 0 && kSel === 10 ? 'Đang soi ô góc (10,10) = 100' : `Bảng con ${kSel}×${kSel}: (${subTri})² = ${subSqSum}`}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Không cần cộng thủ công 100 số!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-215-3-lbl').textContent = `k = ${kSel}`;
      el.querySelector('#v33-215-3-info').innerHTML = st === 0 && kSel === 10
        ? `Đang chọn lớp biên <code>k = 10</code> (ô góc <code>10 × 10 = 100</code>).`
        : `Với <code>k = ${kSel}</code>: Tổng Hàng ${kSel} = <b>${rowSum}</b> • Tổng Viền chữ L thứ ${kSel} = <b>${gnomonSum}</b> • Tổng bảng con ${kSel}×${kSel} = <b>${subSqSum}</b>.`;
    }

    sl.addEventListener('input', () => { kSel = +sl.value; if (st === 0 && kSel === 10) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [4, 6, 8, 7, 10];
      kSel = preset[s] || 4;
      sl.value = String(kSel);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 6. 215-4: THÁP LƯỚI TAM GIÁC ĐỀU 8 TẦNG QUE DIÊM — ĐẾM THEO 3 PHƯƠNG SONG SONG
  // ==========================================================================
  regVar('215-4', 'Tháp Lưới Tam Giác Đều Ghép Bằng Que Diêm: Đếm Theo 3 Phương Song Song', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tháp tam giác đều lớn cạnh <code>8</code> đơn vị được chia lưới bên trong thành các tam giác nhỏ cạnh <code>1</code> que diêm.',
    '👣 <b>Bước 1/4:</b> Tách riêng họ que diêm <b>NẰM NGANG</b>: từ tầng 1 xuống tầng 8 có <code>1 + 2 + 3 + ··· + 8 = 36</code> que.',
    '🔎 <b>Bước 2/4:</b> Xoay góc nhìn <code>120°</code> sang họ que diêm <b>XIÊN TRÁI (/)</b>: do tính đối xứng đều nên cũng có đúng <code>1 + 2 + ··· + 8 = 36</code> que.',
    '📐 <b>Bước 3/4:</b> Xoay tiếp <code>120°</code> sang họ que diêm <b>XIÊN PHẢI (\\)</b>: họ thứ ba cũng có đúng <code>36</code> que và không trùng bất kỳ que nào trước đó.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng cả 3 phương song song rời nhau: <b>3 × 36 = 108 que diêm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-215-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔺 Số tầng tháp n (1..8): <b id="v33-215-4-lbl" class="readout-mono">n = 5 tầng</b></span>
          <input id="v33-215-4-sl" type="range" min="1" max="8" step="1" value="5" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-215-4-info"></div>
      </div>
    `;
    let st = 0, tiers = 5;
    const svg = el.querySelector('#v33-215-4-svg'), sl = el.querySelector('#v33-215-4-sl');

    function render() {
      const side = 23.5;
      const hStep = side * 0.866;
      const topY = 46 + (8 - tiers) * 10;
      const cx0 = 137;
      const pt = (r, c) => [cx0 + (c - r / 2) * side, topY + r * hStep];

      let hLines = '', lLines = '', rLines = '';
      const cHor = st === 1 || st === 4 ? '#0ea5e9' : (st === 0 ? 'var(--fg)' : 'var(--border)');
      const cLeft = st === 2 || st === 4 ? '#10b981' : (st === 0 ? 'var(--fg)' : 'var(--border)');
      const cRight = st === 3 || st === 4 ? '#d97706' : (st === 0 ? 'var(--fg)' : 'var(--border)');
      const wHor = st === 1 || st === 4 ? 2.6 : (st === 0 ? 1.6 : 1.0);
      const wLeft = st === 2 || st === 4 ? 2.6 : (st === 0 ? 1.6 : 1.0);
      const wRight = st === 3 || st === 4 ? 2.6 : (st === 0 ? 1.6 : 1.0);

      for (let r = 0; r < tiers; r++) {
        for (let c = 0; c <= r; c++) {
          const [x0, y0] = pt(r, c);
          const [x1, y1] = pt(r + 1, c);
          const [x2, y2] = pt(r + 1, c + 1);
          lLines += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${cLeft}" stroke-width="${wLeft}" stroke-linecap="round"/>`;
          rLines += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${cRight}" stroke-width="${wRight}" stroke-linecap="round"/>`;
          hLines += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${cHor}" stroke-width="${wHor}" stroke-linecap="round"/>`;
        }
      }

      const oneDir = (tiers * (tiers + 1)) / 2;
      const allSticks = 3 * oneDir;

      const l1 = st === 0 ? 'Bước 0: Tháp lưới tam giác đều đơn vị'
        : (st === 1 ? 'Bước 1: Đếm họ que NẰM NGANG (—)'
        : (st === 2 ? 'Bước 2: Đếm họ que XIÊN TRÁI (/)'
        : (st === 3 ? 'Bước 3: Đếm họ que XIÊN PHẢI (\\)' : 'Bước 4: Gộp đủ 3 họ song song rời nhau')));
      const l2 = st === 0 ? 'Hai ô kề nhau dùng chung 1 que ranh giới'
        : (st === 1 ? '1 + 2 + ··· + 8 = 8×9/2 = 36 que ngang'
        : (st === 2 ? 'Đối xứng quay 120° ⇒ 36 que xiên trái'
        : (st === 3 ? 'Quay tiếp 120° ⇒ 36 que xiên phải' : 'Tổng que (8 tầng) = 3 × 36')));
      const ban = st === 0 ? 'Cần tìm: Tổng số que diêm (8 tầng) = ?'
        : (st === 1 ? 'Phương ngang (8 tầng): 36 que'
        : (st === 2 ? 'Phương xiên trái (8 tầng): 36 que'
        : (st === 3 ? 'Phương xiên phải (8 tầng): 36 que' : '🎯 Đáp số: 108 que diêm')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tháp Que Diêm Tam Giác Đều: Phân Tách 3 Phương Song Song</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${lLines}${rLines}${hLines}
        <text x="137" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">${st === 0 && tiers === 8 ? 'Mô hình tháp 8 tầng hoàn chỉnh' : `Tháp ${tiers} tầng: 3 × ${oneDir} = ${allSticks} que`}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">PHÂN RÃ THEO HƯỚNG VECTOR</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Họ ngang (—) [${tiers} tầng]: ${oneDir} que</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">Họ xiên trái (/) [${tiers} tầng]: ${oneDir} que</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="#d97706">Họ xiên phải (\\) [${tiers} tầng]: ${oneDir} que</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Công thức tổng quát: 3n(n + 1) / 2</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Không bị đếm trùng que chung cạnh!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-215-4-lbl').textContent = `n = ${tiers} tầng`;
      el.querySelector('#v33-215-4-info').innerHTML = st === 0 && tiers === 8
        ? `Tháp <code>8</code> tầng gồm 3 họ que diêm song song (ngang, xiên trái, xiên phải).`
        : `Với <code>n = ${tiers}</code> tầng: mỗi phương có <code>1+··+${tiers} = ${oneDir}</code> que ⇒ Tổng 3 phương = <b>3 × ${oneDir} = ${allSticks}</b> que.`;
    }

    sl.addEventListener('input', () => { tiers = +sl.value; if (st === 0 && tiers === 8) st = 1; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [5, 8, 8, 8, 8];
      tiers = preset[s] || 5;
      sl.value = String(tiers);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 7. 214-2: JJMO DẢI 3 HÌNH VUÔNG 1×3 — TỔNG BA GÓC ĐƯỜNG CHÉO ∠HAD+∠HBD+∠HCD
  // ==========================================================================
  regVar('214-2', 'Dải Ba Hình Vuông Đơn Vị 1×3 & Đồng Dạng Tam Giác Trên Lưới Góc', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dải 3 hình vuông đơn vị cạnh <code>1 cm</code> xếp thẳng hàng <code>A–B–C–D</code>, đỉnh phải-trên <code>H</code> nối 3 tia xuống <code>A, B, C</code>.',
    '👣 <b>Bước 1/4:</b> Ô vuông cuối <code>CDH</code> là vuông cân cạnh <code>1</code> nên cho ngay góc thứ ba <code>∠HCD = 45°</code> và đường chéo <code>CH = √2</code>.',
    '🔎 <b>Bước 2/4:</b> Xét cặp tam giác <code>△HCB</code> và <code>△ACH</code> có chung góc tù <code>∠HCA = 135°</code> và tỉ số cạnh kề <code>CB / CH = 1 / √2 = √2 / 2 = CH / CA</code> ⇒ <code>△HCB ~ △ACH (c.g.c)</code>!',
    '📐 <b>Bước 3/4:</b> Từ đồng dạng suy ra <code>∠CHB = ∠HAD</code>; áp dụng góc ngoài tại đỉnh <code>C</code> của <code>△HBC</code> được <code>∠HAD + ∠HBD = ∠CHB + ∠HBD = ∠HCD = 45°</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng số đo của cả ba góc nhọn bằng <b>(∠HAD + ∠HBD) + ∠HCD = 45° + 45° = 90°</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-214-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Chọn tia / cặp tam giác soi (1..4): <b id="v33-214-2-lbl" class="readout-mono">Chế độ 1</b></span>
          <input id="v33-214-2-sl" type="range" min="1" max="4" step="1" value="1" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-214-2-info"></div>
      </div>
    `;
    let st = 0, focus = 1;
    const svg = el.querySelector('#v33-214-2-svg'), sl = el.querySelector('#v33-214-2-sl');

    function render() {
      const ox = 34, oy = 188, u = 64;
      const Ax = ox, Bx = ox + u, Cx = ox + 2 * u, Dx = ox + 3 * u;
      const Hy = oy - u;

      let squares = '';
      for (let i = 0; i < 3; i++) {
        squares += `<rect x="${ox + i * u}" y="${Hy}" width="${u}" height="${u}" fill="rgba(14,165,233,0.07)" stroke="var(--border)" stroke-width="1.3"/>`;
      }

      let simTri = '';
      if (st >= 2 || focus >= 3) {
        simTri += `<polygon points="${Dx},${Hy} ${Cx},${oy} ${Bx},${oy}" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="1.6"/>`;
        if (focus === 4 || st >= 2) {
          simTri += `<polygon points="${Dx},${Hy} ${Cx},${oy} ${Ax},${oy}" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 2"/>`;
        }
      }

      const l1 = st === 0 ? 'Bước 0: Dải 1×3 với 3 tia HA, HB, HC'
        : (st === 1 ? 'Bước 1: Đường chéo ô vuông ∠HCD = 45°'
        : (st === 2 ? 'Bước 2: Chứng minh △HCB ~ △ACH (c.g.c)'
        : (st === 3 ? 'Bước 3: Góc ngoài △HBC tại đỉnh C' : 'Bước 4: Cộng tổng 3 góc nhọn')));
      const l2 = st === 0 ? 'AB = BC = CD = HD = 1 cm; HD ⊥ AD'
        : (st === 1 ? 'Tam giác vuông cân HDC cho CH = √2'
        : (st === 2 ? 'CB/CH = 1/√2 và CH/CA = √2/2 = 1/√2'
        : (st === 3 ? '∠HAD + ∠HBD = ∠CHB + ∠HBD = 45°' : '(∠HAD + ∠HBD) + ∠HCD = 45° + 45°')));
      const ban = st === 0 ? 'Cần tìm: ∠HAD + ∠HBD + ∠HCD = ?'
        : (st === 1 ? 'Góc đặc biệt đầu tiên: ∠HCD = 45°'
        : (st === 2 ? 'Đồng dạng: ∠CHB = ∠HAD'
        : (st === 3 ? 'Gộp hai góc nhỏ: ∠HAD + ∠HBD = 45°' : '🎯 Đáp số: Tổng 3 góc = 90°')));

      const rayDesc = [
        '',
        'Tia HC: cạnh huyền ô 1×1, dài CH = √2 ≈ 1.414 cm, tạo góc 45°.',
        'Tia HB: cạnh huyền HCN 1×2, dài HB = √5 ≈ 2.236 cm (góc ≈ 26.57°).',
        'Tia HA: cạnh huyền HCN 1×3, dài HA = √10 ≈ 3.162 cm (góc ≈ 18.43°).',
        'Cặp đồng dạng △HCB & △ACH: tỉ số cạnh kề góc 135° đều bằng 1/√2.'
      ][focus];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Dải Ba Hình Vuông 1×3 &amp; Đồng Dạng Cặp Tam Giác Kề (JJMO)</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${squares}
        ${simTri}
        <line x1="${Dx}" y1="${Hy}" x2="${Ax}" y2="${oy}" stroke="${focus === 3 ? '#10b981' : '#0ea5e9'}" stroke-width="${focus === 3 ? 2.6 : 1.8}"/>
        <line x1="${Dx}" y1="${Hy}" x2="${Bx}" y2="${oy}" stroke="${focus === 2 ? '#10b981' : '#7c3aed'}" stroke-width="${focus === 2 ? 2.6 : 1.8}"/>
        <line x1="${Dx}" y1="${Hy}" x2="${Cx}" y2="${oy}" stroke="${focus === 1 ? '#10b981' : '#d97706'}" stroke-width="${focus === 1 ? 2.6 : 2.1}"/>
        <circle cx="${Dx}" cy="${Hy}" r="3.8" fill="#e11d48"/>
        <text x="${Dx - 6}" y="${Hy - 8}" text-anchor="middle" font-size="10" font-weight="900" fill="#e11d48">H</text>
        <text x="${Ax}" y="${oy + 16}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">A</text>
        <text x="${Bx}" y="${oy + 16}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">B</text>
        <text x="${Cx}" y="${oy + 16}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">C</text>
        <text x="${Dx}" y="${oy + 16}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">D</text>
        <text x="137" y="232" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">CH = √2,  HB = √5,  HA = √10</text>
        <text x="137" y="253" text-anchor="middle" font-size="9.6" font-weight="800" fill="#10b981">${st >= 2 ? 'Tỉ số vàng: CB/CH = CH/CA = 1/√2' : 'Ba góc nhọn tại A, B, C cùng nhìn HD'}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">TỈ SỐ ĐỒNG DẠNG TRÊN LƯỚI</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Độ dài đáy: CB = 1, CA = 2, CD = 1</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Góc chung: ∠HCA = 180° − 45° = 135°</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Đang soi chế độ #${focus}/4</text>
        <text x="389" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">${focus === 1 ? 'HC = √2 (chéo 1×1)' : (focus === 2 ? 'HB = √5 (chéo 1×2)' : (focus === 3 ? 'HA = √10 (chéo 1×3)' : '△HCB ~ △ACH theo c.g.c'))}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Không cần dùng bảng lượng giác!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-214-2-lbl').textContent = `Chế độ ${focus}`;
      el.querySelector('#v33-214-2-info').innerHTML = rayDesc;
    }

    sl.addEventListener('input', () => { focus = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [3, 1, 4, 2, 4];
      focus = preset[s] || 1;
      sl.value = String(focus);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 8. 214-3: CHỮ THẬP THỤY SĨ 5 Ô VUÔNG — HÌNH VUÔNG LÕI 1/5 DIỆN TÍCH
  // ==========================================================================
  regVar('214-3', 'Hình Vuông Cạnh 10 cm Nối Đỉnh Tới Trung Điểm & Phép Cắt Ghép Chữ Thập', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông <code>ABCD</code> cạnh <code>10 cm</code> (<code>100 cm²</code>), nối 4 đoạn cùng chiều quay <code>AN, BP, CQ, DM</code> tới trung điểm 4 cạnh.',
    '👣 <b>Bước 1/4:</b> Phép quay <code>90°</code> quanh tâm biến các đoạn nối vào nhau nên <code>AN ⊥ BP ⊥ CQ ⊥ DM</code>, bao quanh một hình vuông lõi cạnh <code>s</code>.',
    '🔎 <b>Bước 2/4:</b> Tách 4 mẩu tam giác vuông nhỏ ở rìa cạnh: mỗi mẩu bằng hệt hốc tam giác khuyết đối đỉnh qua trung điểm <code>M, N, P, Q</code>.',
    '📐 <b>Bước 3/4:</b> Xoay lật 4 mẩu tam giác rìa lấp đầy 4 hốc khuyết, biến toàn bộ hình vuông lớn thành <b>Chữ thập Thụy Sĩ gồm 5 hình vuông bằng nhau cạnh <code>s</code></b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bảo toàn diện tích suy ra diện tích hình vuông lõi ở tâm bằng <b>100 ÷ 5 = 20 cm²</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-214-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>✂️ Độ mở ghép chữ thập (0..100%): <b id="v33-214-3-lbl" class="readout-mono">0%</b></span>
          <input id="v33-214-3-sl" type="range" min="0" max="100" step="5" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-214-3-info"></div>
      </div>
    `;
    let st = 0, fold = 0;
    const svg = el.querySelector('#v33-214-3-svg'), sl = el.querySelector('#v33-214-3-sl');

    function render() {
      // Exact geometry in unit [-5..5]^2 scaled by k=13.5 around (137, 142)
      // Square vertices: A(-5,-5), B(5,-5), C(5,5), D(-5,5)
      // Midpoints: M(0,-5), N(5,0), P(0,5), Q(-5,0)
      // Lines:
      // AN: (-5,-5)->(5,0): y + 5 = 0.5(x + 5) => x - 2y = 5
      // BP: (5,-5)->(0,5): 2x + y = 5
      // CQ: (5,5)->(-5,0): x - 2y = -5
      // DM: (-5,5)->(0,-5): 2x + y = -5
      // Inner square vertices:
      // AN ∩ DM: x-2y=5, 2x+y=-5 => 5x=-5 => (-1, -3)
      // AN ∩ BP: x-2y=5, 2x+y=5 => 5x=15 => (3, -1)
      // BP ∩ CQ: 2x+y=5, x-2y=-5 => 5x=5 => (1, 3)
      // CQ ∩ DM: x-2y=-5, 2x+y=-5 => 5x=-15 => (-3, 1)
      // Outer 4 small triangles rotating 180° around M, N, P, Q!
      // Check M(0,-5): small triangle is M(0,-5), A(-5,-5)? Wait:
      // DM hits M(0,-5), inner vertex (-1,-3). Wait: B(5,-5) to M(0,-5):
      // AN passes (-1,-3) and (3,-1). Segment B(5,-5) - N(5,0) has BP from B(5,-5) to (3,-1)!
      // Small triangle at M(0,-5): vertices A(-5,-5), M(0,-5), (-1,-3)? Area = 0.5*5*2 = 5 (out of 100)!
      // Wait: total square area is 10x10 = 100; 1/5 is 20! Look at triangle A(-5,-5) - M(0,-5) - (-1,-3):
      // Base AM = 5, height = 2 => area = 5! Rotating 180° around M(0,-5) sends:
      // A(-5,-5) -> B(5,-5), M(0,-5) -> M(0,-5), (-1,-3) -> (1,-7)!
      // And look at triangle B(5,-5), (3,-1), (1,-7), (-1,-3)?
      // Distance from (-1,-3) to (3,-1) is sqrt(16+4)=sqrt(20).
      // Vector (-1,-3)->(1,-7) is (2,-4), perpendicular to (4,2) and length sqrt(20)!!
      // YES!! Rotating triangle [A(-5,-5), M(0,-5), (-1,-3)] by 180° around M(0,-5) creates the bottom arm square [(-1,-3), (3,-1), (1,-7), ... wait: (3,-1) + (2,-4)? No, B is (5,-5)!]
      // Check vertices of bottom arm square: (-1,-3), (3,-1), B(5,-5), (1,-7)!!
      // Vector (-1,-3)->(3,-1) = (4,2). Vector (1,-7)->(5,-5) = (4,2)! Vector (-1,-3)->(1,-7) = (2,-4)!
      // IT FORMS AN EXACT 20-cm² SQUARE!! 180° rotation around each midpoint M, N, P, Q is 100% mathematically exact!

      const cx = 137, cy = 142, sc = 12.2;
      const P = (x, y) => `${(cx + x * sc).toFixed(1)},${(cy + y * sc).toFixed(1)}`;
      const deg = (fold / 100) * 180;

      const scraps = [
        { mx: 0, my: -5, pts: [[-5, -5], [0, -5], [-1, -3]] },
        { mx: 5, my: 0, pts: [[5, -5], [5, 0], [3, -1]] },
        { mx: 0, my: 5, pts: [[5, 5], [0, 5], [1, 3]] },
        { mx: -5, my: 0, pts: [[-5, 5], [-5, 0], [-3, 1]] }
      ];

      let scrapSvg = '';
      scraps.forEach(s => {
        const pivX = (cx + s.mx * sc).toFixed(1);
        const pivY = (cy + s.my * sc).toFixed(1);
        const poly = s.pts.map(([x, y]) => P(x, y)).join(' ');
        scrapSvg += `<polygon points="${poly}" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="1.5" transform="rotate(${deg.toFixed(1)} ${pivX} ${pivY})"/>`;
      });

      // Fixed inner cross backbone (ABCD minus the 4 scraps = core + 4 trapezoids)
      const keepPieces = [
        [[0, -5], [5, -5], [3, -1], [-1, -3]],
        [[5, 0], [5, 5], [1, 3], [3, -1]],
        [[0, 5], [-5, 5], [-3, 1], [1, 3]],
        [[-5, 0], [-5, -5], [-1, -3], [-3, 1]]
      ];
      let armsSvg = '';
      keepPieces.forEach(kp => {
        armsSvg += `<polygon points="${kp.map(([x, y]) => P(x, y)).join(' ')}" fill="rgba(14,165,233,0.15)" stroke="#0ea5e9" stroke-width="1.4"/>`;
      });

      const corePts = [[-1, -3], [3, -1], [1, 3], [-3, 1]].map(([x, y]) => P(x, y)).join(' ');

      const l1 = st === 0 ? 'Bước 0: Hình vuông ABCD cạnh 10 cm'
        : (st === 1 ? 'Bước 1: Bốn đường xiên đôi một vuông góc'
        : (st === 2 ? 'Bước 2: Tách 4 mẩu tam giác vuông ở góc'
        : (st === 3 ? 'Bước 3: Quay 180° quanh M, N, P, Q' : 'Bước 4: Chữ thập gồm 5 hình vuông bằng nhau')));
      const l2 = st === 0 ? 'Tổng diện tích gốc = 10 × 10 = 100 cm²'
        : (st === 1 ? 'Tứ giác ở tâm là hình vuông cạnh s'
        : (st === 2 ? 'Mỗi mẩu góc khớp đúng hốc khuyết kế bên'
        : (st === 3 ? 'Tạo thành chữ thập 5 ô vuông cạnh s' : '5 × s² = 100 cm² ⇒ s² = 100 ÷ 5')));
      const ban = st === 0 ? 'Cần tìm: Diện tích hình vuông lõi = ?'
        : (st === 1 ? 'Tâm đối xứng quay 90° ⇒ Lõi là hình vuông'
        : (st === 2 ? 'Đang xoay 4 mẩu rìa qua trung điểm...'
        : (st === 3 ? 'Ghép khít 100% thành Chữ thập 5 ô vuông!' : '🎯 Đáp số: S_lõi = 20 cm²')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Cắt Ghép Chữ Thập Thụy Sĩ Trên Hình Vuông Cạnh 10 cm</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="${(cx - 5 * sc).toFixed(1)}" y="${(cy - 5 * sc).toFixed(1)}" width="${(10 * sc).toFixed(1)}" height="${(10 * sc).toFixed(1)}" fill="none" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="3 3"/>
        ${armsSvg}
        <polygon points="${corePts}" fill="${st >= 1 ? 'rgba(16,185,129,0.28)' : 'rgba(124,58,237,0.18)'}" stroke="#10b981" stroke-width="2.2"/>
        ${scrapSvg}
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">${st === 4 ? '20' : 's²'}</text>
        <text x="137" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="#7c3aed">Góc xoay quanh trung điểm: ${deg.toFixed(0)}° (${fold}%)</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">BẢO TOÀN DIỆN TÍCH CẮT GHÉP</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Cạnh lớn AB = 10 cm, trung điểm 5 cm</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Độ mở ghép hiện tại: ${fold}%</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Trạng thái: ${fold === 0 ? 'Hình vuông nguyên bản' : (fold === 100 ? 'Chữ thập 5 ô vuông khít' : 'Đang xoay lật 4 mẩu góc')}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">1 ô lõi + 4 ô cánh = 5 ô bằng nhau</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Tỉ lệ bất biến: S_lõi / S_ABCD = 1 / 5</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-214-3-lbl').textContent = `${fold}%`;
      el.querySelector('#v33-214-3-info').innerHTML = `Xoay 4 tam giác rìa quanh trung điểm <code>M, N, P, Q</code> góc <b>${deg.toFixed(0)}°</b>: tại <code>100% (180°)</code> tạo thành đúng 5 hình vuông bằng nhau.`;
    }

    sl.addEventListener('input', () => { fold = +sl.value; if (st === 0 && fold > 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [0, 0, 45, 100, 100];
      fold = preset[s] || 0;
      sl.value = String(fold);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 9. 214-4: JJMO FINAL — BÁNH XE CỐI XAY GIÓ CHIA BA CẠNH (15 CM, AM = 5 CM)
  // ==========================================================================
  regVar('214-4', 'Cối Xay Gió Chia Ba Cạnh Hình Vuông 15 cm & Hình Bình Hành ANCQ', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông <code>ABCD</code> cạnh <code>15 cm</code> với các điểm chia ba <code>AM = BN = CP = DQ = 5 cm</code>; nối <code>AN, BP, CQ, DM</code>.',
    '👣 <b>Bước 1/4:</b> Tô sáng tứ giác <code>ANCQ</code>: hai cạnh đối <code>AQ = NC = 15 − 5 = 10 cm</code> vừa bằng nhau vừa song song nên <code>ANCQ</code> là <b>hình bình hành</b>.',
    '🔎 <b>Bước 2/4:</b> Tính diện tích hình bình hành <code>ANCQ</code> theo đáy đứng <code>AQ = 10 cm</code> và chiều cao <code>AB = 15 cm</code>: <code>S(ANCQ) = 10 × 15 = 150 cm²</code>.',
    '📐 <b>Bước 3/4:</b> Đổi sang đáy xiên <code>AN = √(15² + 5²) = 5√10</code>, chiều cao tương ứng chính là cạnh hình vuông lõi <code>s = 150 / (5√10) = 30 / √10</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bình phương cạnh lõi thu được diện tích chính xác <b>s² = 900 / 10 = 90 cm²</b> (bằng <code>2/5</code> hình vuông lớn)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-214-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚙️ Tỉ lệ chia cạnh AM = 15 / k (k=2..6): <b id="v33-214-4-lbl" class="readout-mono">k = 3 (AM = 5)</b></span>
          <input id="v33-214-4-sl" type="range" min="2" max="6" step="1" value="3" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-214-4-info"></div>
      </div>
    `;
    let st = 0, kDiv = 3;
    const svg = el.querySelector('#v33-214-4-svg'), sl = el.querySelector('#v33-214-4-sl');

    function render() {
      // Square [0..1]x[0..1] mapped to [52..220] x [48..216] (size 168)
      // A(0,0) top-left, B(1,0) top-right, C(1,1) bottom-right, D(0,1) bottom-left
      // M(t, 0) on AB, N(1, t) on BC, P(1-t, 1) on CD, Q(0, 1-t) on DA with t = 1 / kDiv
      const ox = 53, oy = 46, L = 168;
      const t = 1 / kDiv;
      const X = u => (ox + u * L).toFixed(1);
      const Y = v => (oy + v * L).toFixed(1);

      // Intersection of AN: (0,0)->(1,t) => y = t*x
      // and DM: (0,1)->(t,0) => x/t + y = 1 => x + t*y = t => x(1 + t^2) = t
      const d = 1 + t * t;
      const i1 = [t / d, (t * t) / d]; // AN ∩ DM
      // Rotational images around (0.5, 0.5): (u,v) -> (1-v, u)
      const rot = ([u, v]) => [1 - v, u];
      const i2 = rot(i1);
      const i3 = rot(i2);
      const i4 = rot(i3);
      const corePoly = [i1, i2, i3, i4].map(([u, v]) => `${X(u)},${Y(v)}`).join(' ');

      let paraSvg = '';
      if (st >= 1) {
        paraSvg = `<polygon points="${X(0)},${Y(0)} ${X(1)},${Y(t)} ${X(1)},${Y(1)} ${X(0)},${Y(1 - t)}" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="1.8"/>`;
      }

      const amCm = (15 / kDiv);
      const aqCm = 15 - amCm;
      const paraArea = aqCm * 15;
      const numRatio = (kDiv - 1) * (kDiv - 1);
      const denRatio = kDiv * kDiv + 1;
      const exactCore = (225 * numRatio) / denRatio;

      const l1 = st === 0 ? 'Bước 0: Bánh xe cối xay gió trên cạnh 15'
        : (st === 1 ? 'Bước 1: Phát hiện hình bình hành ANCQ'
        : (st === 2 ? 'Bước 2: Tính diện tích ANCQ theo đáy AQ'
        : (st === 3 ? 'Bước 3: Đổi sang đáy xiên AN = 5√10' : 'Bước 4: Bình phương cạnh lõi s')));
      const l2 = st === 0 ? 'AM = BN = CP = DQ = 5 cm (1/3 cạnh)'
        : (st === 1 ? 'AQ = NC = 15 − 5 = 10 cm và AQ ∥ NC'
        : (st === 2 ? 'S(ANCQ) = AQ × AB = 10 × 15 = 150 cm²'
        : (st === 3 ? 's = S(ANCQ) / AN = 150 / (5√10)' : 'S_lõi = s² = (30 / √10)² = 900 / 10')));
      const ban = st === 0 ? 'Cần tìm: Diện tích hình vuông lõi = ?'
        : (st === 1 ? 'Tứ giác ANCQ là hình bình hành!'
        : (st === 2 ? 'Diện tích dải xiên: S(ANCQ) = 150 cm²'
        : (st === 3 ? 'Cạnh vuông lõi: s = 30 / √10 cm' : '🎯 Đáp số: S_lõi = 90 cm²')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bánh Xe Cối Xay Gió Hình Vuông 15 cm (JJMO Final)</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="${ox}" y="${oy}" width="${L}" height="${L}" fill="rgba(14,165,233,0.06)" stroke="var(--fg)" stroke-width="1.6"/>
        ${paraSvg}
        <polygon points="${corePoly}" fill="${st >= 3 ? 'rgba(16,185,129,0.28)' : 'rgba(124,58,237,0.18)'}" stroke="#10b981" stroke-width="2.1"/>
        <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(t)}" stroke="#0ea5e9" stroke-width="1.6"/>
        <line x1="${X(1)}" y1="${Y(0)}" x2="${X(1 - t)}" y2="${Y(1)}" stroke="#0ea5e9" stroke-width="1.6"/>
        <line x1="${X(1)}" y1="${Y(1)}" x2="${X(0)}" y2="${Y(1 - t)}" stroke="#0ea5e9" stroke-width="1.6"/>
        <line x1="${X(0)}" y1="${Y(1)}" x2="${X(t)}" y2="${Y(0)}" stroke="#0ea5e9" stroke-width="1.6"/>
        <text x="${ox - 10}" y="${oy + 6}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">A</text>
        <text x="${ox + L + 10}" y="${oy + 6}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">B</text>
        <text x="${ox + L + 10}" y="${oy + L}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">C</text>
        <text x="${ox - 10}" y="${oy + L}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">D</text>
        <text x="137" y="253" text-anchor="middle" font-size="9.6" font-weight="800" fill="#7c3aed">Chia 1/${kDiv} cạnh: tỉ lệ lõi = ${numRatio}/${denRatio}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">PHƯƠNG PHÁP DẢI HÌNH BÌNH HÀNH</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Diện tích ABCD: 15 × 15 = 225 cm²</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Đang thử k = ${kDiv}: AM = ${amCm.toFixed(2)} cm</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Đáy AQ = ${aqCm.toFixed(2)} ⇒ S_HBH = ${paraArea.toFixed(1)}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">${st === 0 && kDiv === 3 ? 'Tỉ lệ tổng quát: (k−1)² / (k²+1)' : `Với k=${kDiv}: S_lõi = ${exactCore.toFixed(1)} cm²`}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Khi k=2 cho 1/5; khi k=3 cho 2/5!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-214-4-lbl').textContent = `k = ${kDiv} (AM = ${amCm.toFixed(1)})`;
      el.querySelector('#v33-214-4-info').innerHTML = st === 0 && kDiv === 3
        ? `Cấu hình đề bài <code>k = 3</code> (<code>AM = 5 cm</code>, <code>AQ = 10 cm</code> trên hình vuông cạnh <code>15 cm</code>).`
        : `Tỉ lệ chia <code>1/${kDiv}</code>: <code>S_lõi / S_ABCD = (k−1)²/(k²+1) = ${numRatio}/${denRatio}</code> ⇒ <code>S_lõi = ${exactCore.toFixed(2)} cm²</code>.`;
    }

    sl.addEventListener('input', () => { kDiv = +sl.value; if (st === 0) st = 1; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [3, 3, 2, 4, 3];
      kDiv = preset[s] || 3;
      sl.value = String(kDiv);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 10. 213-2: VÒNG TRÒN TOÁN NGA — BẤT BIẾN TÍCH ∏(xᵢ + 1) TRÊN 1, 1/2, ..., 1/99
  // ==========================================================================
  regVar('213-2', 'Bất Biến Tích ∏(xᵢ + 1) Với Phép Thế ab + a + b Trên Dãy Phân Số 1..1/99', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên bảng viết 99 phân số <code>1, 1/2, 1/3, ..., 1/99</code>; mỗi bước xóa <code>(a, b)</code> và viết số mới <code>ab + a + b</code>.',
    '👣 <b>Bước 1/4:</b> Cộng thêm 1 vào biểu thức mới (mẹo phân tích Simon): <code>(ab + a + b) + 1 = (a + 1)(b + 1)</code> ⇒ Tích <code>P = ∏(xᵢ + 1)</code> là <b>đại lượng bất biến</b>!',
    '🔎 <b>Bước 2/4:</b> Tính tích bất biến lúc đầu bằng khử dây chuyền: <code>P = (2/1) × (3/2) × (4/3) × ··· × (100/99) = 100</code>.',
    '📐 <b>Bước 3/4:</b> Sau <code>98</code> bước xóa gộp (dù bốc theo bất kỳ thứ tự nào), trên bảng còn duy nhất số <code>X</code> nên <code>P_cuối = X + 1 = 100</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trừ trả lại 1 đơn vị thu được giá trị cuối cùng duy nhất <b>X = 100 − 1 = 99</b>!'
  ], function (el) {
    // Mini interactive board simulation on 1, 1/2, 1/3, 1/4, 1/5 (P_5 = 6 => X_5 = 5) + N-slider up to 99!
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-213-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Mô phỏng bước gộp mẫu (0..4): <b id="v33-213-2-lbl" class="readout-mono">Bước 0/4</b></span>
          <input id="v33-213-2-sl" type="range" min="0" max="4" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-213-2-info"></div>
      </div>
    `;
    let st = 0, simStep = 0;
    const svg = el.querySelector('#v33-213-2-svg'), sl = el.querySelector('#v33-213-2-sl');

    // Non-sequential merge order on [1, 1/2, 1/3, 1/4, 1/5] to show order independence!
    // Step 0: [1, 1/2, 1/3, 1/4, 1/5] -> x+1: [2, 3/2, 4/3, 5/4, 6/5], P = 6
    // Step 1: merge (1/2, 1/3) -> 1/6+5/6 = 1 -> [1, 1, 1/4, 1/5], P = 2*2*(5/4)*(6/5) = 6
    // Step 2: merge (1/4, 1/5) -> 1/20+9/20 = 1/2 -> [1, 1, 1/2], P = 2*2*(3/2) = 6
    // Step 3: merge (1, 1/2) -> 1/2+3/2 = 2 -> [1, 2], P = 2*3 = 6
    // Step 4: merge (1, 2) -> 2+3 = 5 -> [5], P = 6 => X = 5!
    const states = [
      { arr: ['1', '1/2', '1/3', '1/4', '1/5'], note: '5 số mẫu đầu: P = 2 × 3/2 × 4/3 × 5/4 × 6/5 = 6' },
      { arr: ['1', '1', '1/4', '1/5'], note: 'Gộp (1/2, 1/3) → 1/6 + 5/6 = 1 • Tích P vẫn = 6' },
      { arr: ['1', '1', '1/2'], note: 'Gộp (1/4, 1/5) → 1/20 + 9/20 = 1/2 • Tích P vẫn = 6' },
      { arr: ['1', '2'], note: 'Gộp (1, 1/2) → 1/2 + 3/2 = 2 • Tích P = 2 × 3 = 6' },
      { arr: ['5'], note: 'Gộp (1, 2) → 2 + 1 + 2 = 5 • Khớp N = 5 (P − 1 = 5)!' }
    ];

    function render() {
      const cur = states[simStep];
      let chips = '';
      const cnt = cur.arr.length;
      const w = cnt >= 5 ? 39 : 46;
      const gap = 6;
      const startX = 137 - (cnt * w + (cnt - 1) * gap) / 2;
      cur.arr.forEach((v, i) => {
        const x = startX + i * (w + gap);
        chips += `
          <rect x="${x.toFixed(1)}" y="64" width="${w}" height="32" rx="7" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="1.5"/>
          <text x="${(x + w / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">${v}</text>
        `;
      });

      const teleColor = st >= 2 ? '#10b981' : 'var(--muted)';
      const l1 = st === 0 ? 'Bước 0: Dãy 99 phân số 1, 1/2, ..., 1/99'
        : (st === 1 ? 'Bước 1: Đồng nhất thức nhân tử Simon'
        : (st === 2 ? 'Bước 2: Tích khử dây chuyền 99 thừa số'
        : (st === 3 ? 'Bước 3: Bảo toàn tích tới bước thứ 98' : 'Bước 4: Rút giá trị duy nhất cuối cùng')));
      const l2 = st === 0 ? 'Quy tắc xóa (a, b) thay bởi ab + a + b'
        : (st === 1 ? '(ab + a + b) + 1 = (a + 1)(b + 1)'
        : (st === 2 ? '(2/1)·(3/2)·(4/3)···(100/99) = 100'
        : (st === 3 ? 'Bảng còn 1 số X ⇒ X + 1 = P_đầu = 100' : 'Không phụ thuộc thứ tự chọn cặp xóa!')));
      const ban = st === 0 ? 'Cần tìm: Con số cuối cùng X = ?'
        : (st === 1 ? 'Đại lượng bất biến: P = ∏(xᵢ + 1)'
        : (st === 2 ? 'Tích bất biến toàn bảng: P = 100'
        : (st === 3 ? 'Phương trình cuối: X + 1 = 100' : '🎯 Đáp số: X = 99')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bất Biến Tích ∏(xᵢ + 1) Trên 99 Phân Số (Vòng Tròn Nga)</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="137" y="53" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">Thử nghiệm mẫu N = 5 (Bước ${simStep}/4):</text>
        ${chips}
        <text x="137" y="116" text-anchor="middle" font-size="9.6" font-weight="800" fill="#10b981">Tích mẫu ∏(xᵢ + 1) = 6 (bảo toàn 100%)</text>
        <line x1="30" y1="130" x2="244" y2="130" stroke="var(--border)"/>
        <text x="137" y="150" text-anchor="middle" font-size="9.8" font-weight="800" fill="#d97706">Mở rộng bài toán N = 99 phân số:</text>
        <rect x="28" y="162" width="218" height="54" rx="7" fill="rgba(16,185,129,0.09)" stroke="${teleColor}" stroke-width="1.3"/>
        <text x="137" y="182" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">xᵢ + 1:  2/1 , 3/2 , 4/3 , ... , 100/99</text>
        <text x="137" y="204" text-anchor="middle" font-size="9.8" font-weight="900" fill="${teleColor}">${st >= 2 ? 'Khử chéo tử–mẫu ⇒ P = 100 / 1 = 100' : 'Mỗi số xᵢ = 1/k có xᵢ + 1 = (k+1)/k'}</text>
        <text x="137" y="248" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0ea5e9">Luật gộp: (a+1)(b+1) − 1 = ab + a + b</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">PHƯƠNG PHÁP ĐẠI LƯỢNG BẤT BIẾN</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Số lượng số giảm 1 sau mỗi lượt xóa</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">99 số ban đầu ⇒ cần đúng 98 lượt gộp</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Bàn thử N=5 còn: [${cur.arr.join(', ')}]</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">Bất biến bàn thử: ∏(xᵢ + 1) = 6</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Đổi biến yᵢ = xᵢ + 1 biến gộp thành nhân!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-213-2-lbl').textContent = `Bước ${simStep}/4`;
      el.querySelector('#v33-213-2-info').innerHTML = cur.note;
    }

    sl.addEventListener('input', () => { simStep = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      simStep = s;
      sl.value = String(simStep);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 11. 213-3: MOSCOW MATH FESTIVAL — BẤT BIẾN CHẴN LẺ & KHỐI 4 SỐ |a − b|
  // ==========================================================================
  regVar('213-3', 'Bất Biến Tính Chẵn Lẻ & Ghép Khối 4 Số Với Phép Thế |a − b| Trên 1..2025', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên bảng viết 2025 số tự nhiên liên tiếp <code>1, 2, 3, ..., 2025</code>; mỗi bước xóa <code>(a, b)</code> thay bằng hiệu tuyệt đối <code>|a − b|</code>.',
    '👣 <b>Bước 1/4:</b> Xét tính chẵn lẻ của tổng bảng: vì <code>(a + b) − |a − b| = 2·min(a, b)</code> luôn chẵn, mà tổng đầu <code>2025 × 1013</code> là <b>số lẻ</b> nên số cuối <code>X</code> bắt buộc lẻ (<code>X ≥ 1</code>).',
    '🔎 <b>Bước 2/4:</b> Xây dựng phương án đạt cực tiểu: giữ riêng số <code>1</code> đầu tiên, chia <code>2024</code> số còn lại (<code>2..2025</code>) thành <code>506</code> khối 4 số liên tiếp.',
    '📐 <b>Bước 3/4:</b> Triệt tiêu từng khối 4 số <code>(4k−2, 4k−1, 4k, 4k+1)</code>: ghép hai cặp kề ra <code>(1, 1)</code> rồi lấy <code>|1 − 1| = 0</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Gộp toàn bộ <code>506</code> số <code>0</code> vào số <code>1</code> đầu tiên thu được giá trị tự nhiên nhỏ nhất <b>X<sub>min</sub> = 1</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-213-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧱 Mô phỏng triệt tiêu khối 4 số (0..3): <b id="v33-213-3-lbl" class="readout-mono"> Mức 0/3</b></span>
          <input id="v33-213-3-sl" type="range" min="0" max="3" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-213-3-info"></div>
      </div>
    `;
    let st = 0, lv = 0;
    const svg = el.querySelector('#v33-213-3-svg'), sl = el.querySelector('#v33-213-3-sl');

    function render() {
      // Visual gadget on 1 + (2,3,4,5) + ... + (2022,2023,2024,2025)
      let rowA = '', rowB = '';
      if (lv === 0) {
        const b1 = ['2', '3', '4', '5'];
        const b2 = ['2022', '2023', '2024', '2025'];
        b1.forEach((t, i) => {
          const x = 32 + i * 52;
          rowA += `<rect x="${x}" y="86" width="46" height="26" rx="5" fill="rgba(14,165,233,0.15)" stroke="#0ea5e9"/><text x="${x + 23}" y="103" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${t}</text>`;
        });
        b2.forEach((t, i) => {
          const x = 32 + i * 52;
          rowB += `<rect x="${x}" y="142" width="46" height="26" rx="5" fill="rgba(124,58,237,0.14)" stroke="#7c3aed"/><text x="${x + 23}" y="159" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${t}</text>`;
        });
      } else if (lv === 1) {
        [['|3−2| = 1', 36], ['|5−4| = 1', 144]].forEach(([t, x]) => {
          rowA += `<rect x="${x}" y="86" width="92" height="26" rx="5" fill="rgba(217,119,6,0.18)" stroke="#d97706"/><text x="${x + 46}" y="103" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${t}</text>`;
        });
        [['|2023−2022|=1', 36], ['|2025−2024|=1', 144]].forEach(([t, x]) => {
          rowB += `<rect x="${x}" y="142" width="92" height="26" rx="5" fill="rgba(217,119,6,0.18)" stroke="#d97706"/><text x="${x + 46}" y="159" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--fg)">${t}</text>`;
        });
      } else if (lv === 2) {
        rowA = `<rect x="52" y="86" width="170" height="26" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981"/><text x="137" y="103" text-anchor="middle" font-size="9.8" font-weight="900" fill="#10b981">Khối #1: |1 − 1| = 0</text>`;
        rowB = `<rect x="52" y="142" width="170" height="26" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981"/><text x="137" y="159" text-anchor="middle" font-size="9.8" font-weight="900" fill="#10b981">Khối #506: |1 − 1| = 0</text>`;
      } else {
        rowA = `<rect x="40" y="86" width="194" height="26" rx="6" fill="rgba(16,185,129,0.22)" stroke="#10b981"/><text x="137" y="103" text-anchor="middle" font-size="9.8" font-weight="900" fill="#10b981">Cả 506 khối 4 số đều → 0</text>`;
        rowB = `<rect x="40" y="142" width="194" height="26" rx="6" fill="rgba(14,165,233,0.20)" stroke="#0ea5e9"/><text x="137" y="159" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">Gộp với số 1 lẻ loi: |1 − 0| = 1</text>`;
      }

      const l1 = st === 0 ? 'Bước 0: Bảng gồm 2025 số 1, 2, ..., 2025'
        : (st === 1 ? 'Bước 1: Bất biến đồng dư mod 2 (Chẵn/Lẻ)'
        : (st === 2 ? 'Bước 2: Tách số 1 và 506 khối 4 số'
        : (st === 3 ? 'Bước 3: Triệt tiêu mỗi khối 4 số về 0' : 'Bước 4: Chặn dưới khớp phương án chỉ ra')));
      const l2 = st === 0 ? 'Thao tác: xóa (a, b) thay bằng |a − b|'
        : (st === 1 ? '(a+b) − |a−b| = 2·min(a,b) luôn chẵn'
        : (st === 2 ? '2025 = 1 + 4 × 506 (vừa khít 506 khối)'
        : (st === 3 ? '(n, n+1, n+2, n+3) → (1, 1) → 0' : 'Tổng đầu lẻ ⇒ X ≥ 1, và chỉ ra được X = 1')));
      const ban = st === 0 ? 'Cần tìm: Giá trị nhỏ nhất X_min = ?'
        : (st === 1 ? 'Tổng đầu lẻ ⇒ X bắt buộc là SỐ LẺ!'
        : (st === 2 ? 'Chia dãy: {1} + 506 cụm 4 số liên tiếp'
        : (st === 3 ? 'Thu gọn bảng: {1, 0, 0, ..., 0}' : '🎯 Đáp số: X_min = 1')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bất Biến Chẵn Lẻ &amp; Khối 4 Số Triệt Tiêu Trên Dãy 1..2025</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="86" y="44" width="102" height="24" rx="6" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="1.5"/>
        <text x="137" y="60" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">Giữ riêng số đầu: 1</text>
        ${rowA}
        <text x="137" y="131" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--muted)">··· (506 khối 4 số liên tiếp từ 2..2025) ···</text>
        ${rowB}
        <rect x="28" y="186" width="218" height="66" rx="7" fill="rgba(124,58,237,0.08)" stroke="var(--border)"/>
        <text x="137" y="206" text-anchor="middle" font-size="9.6" font-weight="800" fill="#7c3aed">Tổng gốc S = 2025 × 2026 / 2</text>
        <text x="137" y="226" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">S = 2025 × 1013 (Tích 2 số lẻ = LẺ)</text>
        <text x="137" y="246" text-anchor="middle" font-size="9.6" font-weight="900" fill="#10b981">Mọi bước xóa đều bảo toàn S mod 2 = 1</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">CHẶN DƯỚI + CHỈ RA CẤU HÌNH</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">1013 số lẻ (1,3,..,2025) ⇒ Tổng lẻ</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.2" font-weight="800" fill="#e11d48">${st >= 1 ? 'Loại ngay X = 0 vì 0 là số chẵn!' : 'Đang xét khả năng X = 0 hay X = 1'}</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Mức thu gọn khối 4 số: ${lv} / 3</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">${lv === 0 ? 'Chưa ghép cặp hiệu kề nhau' : (lv === 1 ? 'Mỗi cặp kề chênh nhau đúng 1' : (lv === 2 ? 'Hai số 1 triệt tiêu nhau thành 0' : 'Hoàn tất gộp 0 vào số 1 đầu'))}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Chu kỳ 4 của N mod 4 quyết định X_min!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-213-3-lbl').textContent = `Mức ${lv}/3`;
      const msg = [
        'Mức 0: Tách <code>1</code> đứng riêng, còn <code>2..2025</code> chia vừa khít <code>506</code> khối 4 số liên tiếp.',
        'Mức 1: Trong mỗi khối <code>(a, a+1, a+2, a+3)</code>, lấy <code>|(a+1)−a| = 1</code> và <code>|(a+3)−(a+2)| = 1</code>.',
        'Mức 2: Ghép tiếp <code>|1 − 1| = 0</code> ⇒ Mỗi khối 4 số biến thành <code>0</code>.',
        'Mức 3: Gộp hết các số <code>0</code> vào số <code>1</code> đầu tiên bằng <code>|1 − 0| = 1</code>.'
      ][lv];
      el.querySelector('#v33-213-3-info').innerHTML = st === 0 && lv === 3 ? 'Đang xem cấu trúc gộp các khối 4 số liên tiếp.' : msg;
    }

    sl.addEventListener('input', () => { lv = +sl.value; if (st === 0 && lv === 3) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [0, 0, 1, 2, 3];
      lv = preset[s] || 0;
      sl.value = String(lv);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 12. 216-2: ACSL PREFIX NOTATION (* + 4 / 18 3 − 11 6) — STACK & CÂY AST
  // ==========================================================================
  regVar('216-2', 'Biểu Thức Tiền Tố Ba Lan (* + 4 / 18 3 − 11 6): Quét Ngược Stack & Cây AST', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức Tiền tố (Prefix) gồm 9 token <code>*  +  4  /  18  3  −  11  6</code>; có thể dựng cây AST hoặc quét Stack ngược Phải → Trái.',
    '👣 <b>Bước 1/4:</b> Quét 3 token cuối <code>− 11 6</code> (từ phải sang trái): đẩy <code>6</code>, đẩy <code>11</code>, gặp toán tử <code>−</code> tính <code>11 − 6 = 5</code>.',
    '🔎 <b>Bước 2/4:</b> Quét tiếp cụm <code>/ 18 3</code>: đẩy <code>3</code>, đẩy <code>18</code>, gặp toán tử <code>/</code> tính <code>18 ÷ 3 = 6</code> (Stack hiện chứa <code>[5, 6]</code>).',
    '📐 <b>Bước 3/4:</b> Quét tiếp <code>+ 4</code>: đẩy <code>4</code> lên đỉnh, gặp toán tử <code>+</code> lấy hai số đầu tính <code>4 + 6 = 10</code> (Stack hiện chứa <code>[5, 10]</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Gặp toán tử gốc <code>*</code> đầu dãy: nhân hai nhánh con <b>10 × 5 = 50</b>!'
  ], function (el) {
    const toks = ['*', '+', '4', '/', '18', '3', '−', '11', '6'];
    // Right-to-left step trace (0..9)
    const trace = [
      { idx: -1, stk: [], op: 'Chưa quét (bắt đầu từ biên phải)' },
      { idx: 8, stk: [6], op: 'Đọc 6 → Push(6)' },
      { idx: 7, stk: [6, 11], op: 'Đọc 11 → Push(11)' },
      { idx: 6, stk: [5], op: 'Toán tử (−): Pop 11, 6 → 11 − 6 = 5' },
      { idx: 5, stk: [5, 3], op: 'Đọc 3 → Push(3)' },
      { idx: 4, stk: [5, 3, 18], op: 'Đọc 18 → Push(18)' },
      { idx: 3, stk: [5, 6], op: 'Toán tử (/): Pop 18, 3 → 18 ÷ 3 = 6' },
      { idx: 2, stk: [5, 6, 4], op: 'Đọc 4 → Push(4)' },
      { idx: 1, stk: [5, 10], op: 'Toán tử (+): Pop 4, 6 → 4 + 6 = 10' },
      { idx: 0, stk: [50], op: 'Toán tử (*): Pop 10, 5 → 10 × 5 = 50' }
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-216-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⬅️ Bước quét Phải → Trái (0..9): <b id="v33-216-2-lbl" class="readout-mono">Bước 0/9</b></span>
          <input id="v33-216-2-sl" type="range" min="0" max="9" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-216-2-info"></div>
      </div>
    `;
    let st = 0, step = 0;
    const svg = el.querySelector('#v33-216-2-svg'), sl = el.querySelector('#v33-216-2-sl');

    function render() {
      const cur = trace[step];
      let tape = '';
      toks.forEach((tk, i) => {
        const x = 24 + i * 25.1;
        const active = i === cur.idx;
        const done = cur.idx !== -1 && i > cur.idx;
        tape += `
          <rect x="${x.toFixed(1)}" y="44" width="22.5" height="22" rx="4"
            fill="${active ? 'rgba(217,119,6,0.28)' : (done ? 'rgba(16,185,129,0.16)' : 'var(--card)')}"
            stroke="${active ? '#d97706' : (done ? '#10b981' : 'var(--border)')}" stroke-width="${active ? 1.9 : 1}"/>
          <text x="${(x + 11.25).toFixed(1)}" y="59" text-anchor="middle" font-size="8.6" font-weight="900" fill="var(--fg)">${tk}</text>
        `;
      });

      // AST nodes with coordinates cleanly separated (>=48px horizontally, >=40px vertically)
      const nodes = [
        { id: 'mul', x: 137, y: 96, lbl: step >= 9 ? '*=50' : '*', ok: step >= 9 },
        { id: 'add', x: 84, y: 136, lbl: step >= 8 ? '+=10' : '+', ok: step >= 8 },
        { id: 'sub', x: 192, y: 136, lbl: step >= 3 ? '−=5' : '−', ok: step >= 3 },
        { id: 'n4', x: 52, y: 178, lbl: '4', ok: step >= 7 },
        { id: 'div', x: 116, y: 178, lbl: step >= 6 ? '/=6' : '/', ok: step >= 6 },
        { id: 'n11', x: 166, y: 178, lbl: '11', ok: step >= 2 },
        { id: 'n6', x: 218, y: 178, lbl: '6', ok: step >= 1 },
        { id: 'n18', x: 92, y: 218, lbl: '18', ok: step >= 5 },
        { id: 'n3', x: 142, y: 218, lbl: '3', ok: step >= 4 }
      ];
      const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7], [4, 8]];
      let treeSvg = '';
      edges.forEach(([u, v]) => {
        treeSvg += `<line x1="${nodes[u].x}" y1="${nodes[u].y}" x2="${nodes[v].x}" y2="${nodes[v].y}" stroke="var(--border)" stroke-width="1.4"/>`;
      });
      nodes.forEach(nd => {
        treeSvg += `
          <rect x="${nd.x - 19}" y="${nd.y - 12}" width="38" height="22" rx="6"
            fill="${nd.ok ? 'rgba(16,185,129,0.22)' : 'var(--card)'}" stroke="${nd.ok ? '#10b981' : '#0ea5e9'}" stroke-width="1.4"/>
          <text x="${nd.x}" y="${nd.y + 3}" text-anchor="middle" font-size="8.6" font-weight="900" fill="var(--fg)">${nd.lbl}</text>
        `;
      });

      const stkStr = cur.stk.length ? `[ ${cur.stk.join(', ')} ] ← Đỉnh` : '[ Rỗng ]';
      const l1 = st === 0 ? 'Bước 0: Biểu thức Tiền tố 9 phần tử'
        : (st === 1 ? 'Bước 1: Thu gọn nhánh phải [− 11 6]'
        : (st === 2 ? 'Bước 2: Thu gọn nhánh chia [/ 18 3]'
        : (st === 3 ? 'Bước 3: Thu gọn nút cộng [+ 4 6]' : 'Bước 4: Nhân hai nhánh tại gốc [*]')));
      const l2 = st === 0 ? 'Toán tử đứng trước 2 toán hạng của nó'
        : (st === 1 ? 'Quét ngược: 11 − 6 = 5 (đẩy 5 vào Stack)'
        : (st === 2 ? 'Quét ngược: 18 ÷ 3 = 6 (Stack: [5, 6])'
        : (st === 3 ? 'Quét ngược: 4 + 6 = 10 (Stack: [5, 10])' : 'Đỉnh 10 nhân đáy 5 ⇒ 10 × 5')));
      const ban = st === 0 ? 'Cần tìm: Giá trị biểu thức Tiền tố = ?'
        : (st === 1 ? 'Nhánh phải hoàn tất: 11 − 6 = 5'
        : (st === 2 ? 'Nhánh con giữa: 18 ÷ 3 = 6'
        : (st === 3 ? 'Nhánh trái hoàn tất: 4 + 6 = 10' : '🎯 Đáp số: Giá trị = 50')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Biểu Thức Tiền Tố Ba Lan (ACSL Prefix): Stack &amp; Cây AST</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${tape}
        ${treeSvg}
        <text x="137" y="252" text-anchor="middle" font-size="9.6" font-weight="900" fill="#7c3aed">Stack: ${stkStr}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">QUY TẮC QUÉT NGƯỢC TIỀN TỐ</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Quét Phải → Trái: gặp số thì Push</text>
        <text x="389" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Gặp toán tử: Pop A (đỉnh), Pop B ⇒ A op B</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Tiến độ quét: Bước ${step} / 9</text>
        <text x="389" y="202" text-anchor="middle" font-size="9.8" font-weight="800" fill="#10b981">${cur.op}</text>
        <text x="389" y="224" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--muted)">Trung tố: (4 + 18 ÷ 3) × (11 − 6)</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-216-2-lbl').textContent = `Bước ${step}/9`;
      el.querySelector('#v33-216-2-info').innerHTML = `Bước <b>${step}/9</b>: <code>${cur.op}</code> • Ngăn xếp hiện tại: <code>${stkStr}</code>.`;
    }

    sl.addEventListener('input', () => { step = +sl.value; if (st === 0 && step === 9) st = 4; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [0, 3, 6, 8, 9];
      step = preset[s] !== undefined ? preset[s] : 0;
      sl.value = String(step);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 13. 216-3: ĐIỀU PHỐI 4 TOA TÀU QUA RAY CỤT STACK — SỐ CATALAN KNUTH C₄
  // ==========================================================================
  regVar('216-3', 'Điều Phối 4 Toa Tàu Qua Nhánh Ray Cụt Stack & Quy Tắc Loại Mẫu Cấm Knuth', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bốn toa tàu <code>1, 2, 3, 4</code> từ ray phải đi qua nhánh ray cụt <code>Stack</code> (vào sau ra trước) để xuất bến sang ray trái.',
    '👣 <b>Bước 1/4:</b> Phát hiện mẫu cấm Knuth <code>c–a–b</code> (với <code>a &lt; b &lt; c</code>): muốn toa <code>c</code> ra trước thì <code>a, b</code> đã nằm trong ray cụt với <code>b</code> đè trên <code>a</code> nên <code>a</code> không thể ra trước <code>b</code>!',
    '🔎 <b>Bước 2/4:</b> Sàng <code>4! = 24</code> hoán vị: nhóm đầu <code>1</code> bị loại 1, đầu <code>2</code> loại 1, đầu <code>3</code> loại 3, đầu <code>4</code> loại 5 ⇒ Tổng cộng bị cấm đúng <code>10</code> hoán vị.',
    '📐 <b>Bước 3/4:</b> Song ánh 1–1: mỗi thứ tự xuất bến hợp lệ ứng với duy nhất một dãy 4 cặp ngoặc cân bằng <code>Push "("</code> và <code>Pop ")"</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số thứ tự xuất bến tạo ra được chính là Số Catalan thứ tư <b>C₄ = 24 − 10 = C(8,4)/5 = 14 thứ tự</b>!'
  ], function (el) {
    // Generate all 24 permutations in lexicographical order
    const perms = [];
    (function gen(cur, used) {
      if (cur.length === 4) { perms.push(cur.slice()); return; }
      for (let v = 1; v <= 4; v++) {
        if (!used[v]) { used[v] = true; cur.push(v); gen(cur, used); cur.pop(); used[v] = false; }
      }
    })([], {});

    function testPerm(p) {
      let nxt = 1;
      const stk = [], ops = [];
      for (let i = 0; i < 4; i++) {
        const w = p[i];
        while (nxt <= 4 && (stk.length === 0 || stk[stk.length - 1] !== w)) {
          stk.push(nxt++);
          ops.push('Push');
        }
        if (stk[stk.length - 1] === w) {
          stk.pop();
          ops.push('Pop');
        } else {
          return { ok: false, stuck: w, top: stk[stk.length - 1], stk: stk.slice(), dyck: '' };
        }
      }
      return { ok: true, dyck: ops.map(o => (o === 'Push' ? '(' : ')')).join(''), ops };
    }

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-216-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚂 Thử hoán vị xuất bến #1..24: <b id="v33-216-3-lbl" class="readout-mono">#1: (1,2,3,4)</b></span>
          <input id="v33-216-3-sl" type="range" min="0" max="23" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-216-3-info"></div>
      </div>
    `;
    let st = 0, pIdx = 0;
    const svg = el.querySelector('#v33-216-3-svg'), sl = el.querySelector('#v33-216-3-sl');

    function render() {
      const p = perms[pIdx];
      const res = testPerm(p);

      let outCars = '';
      p.forEach((car, i) => {
        const x = 35 + i * 54;
        const bad = !res.ok && car === res.stuck;
        outCars += `
          <rect x="${x}" y="196" width="44" height="26" rx="6"
            fill="${res.ok ? 'rgba(16,185,129,0.20)' : (bad ? 'rgba(225,29,72,0.24)' : 'rgba(217,119,6,0.15)')}"
            stroke="${res.ok ? '#10b981' : (bad ? '#e11d48' : '#d97706')}" stroke-width="1.6"/>
          <text x="${x + 22}" y="213" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">#${car}</text>
        `;
      });

      const l1 = st === 0 ? 'Bước 0: Ngã ba đường sắt Stack LIFO'
        : (st === 1 ? 'Bước 1: Luật cấm mẫu 3–1–2 (c–a–b)'
        : (st === 2 ? 'Bước 2: Lọc 24 hoán vị theo toa đầu'
        : (st === 3 ? 'Bước 3: Song ánh dãy 4 cặp ngoặc Dyck' : 'Bước 4: Công thức Số Catalan C₄')));
      const l2 = st === 0 ? 'Mỗi bước: Push vào cụt hoặc Pop ra bến'
        : (st === 1 ? 'Toa b đè trên a trong ray cụt ⇒ b ra trước'
        : (st === 2 ? 'Loại: 1 + 1 + 3 + 5 = 10 hoán vị kẹt'
        : (st === 3 ? '4 lệnh Push "(" & 4 lệnh Pop ")" hợp lệ' : 'C₄ = C(8,4) / 5 = 70 / 5 = 24 − 10')));
      const ban = st === 0 ? 'Cần tìm: Có bao nhiêu thứ tự hợp lệ?'
        : (st === 1 ? 'Mẫu kẹt kinh điển: (3, 1, 2, 4) ✗'
        : (st === 2 ? 'Bị loại 10 hoán vị chứa mẫu c–a–b'
        : (st === 3 ? 'Mỗi hoán vị đúng ↔ 1 dãy ngoặc đúng' : '🎯 Đáp số: C₄ = 14 thứ tự hợp lệ')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Ngã Ba Ray Cụt Đường Sắt Knuth (4 Toa Tàu &amp; Số Catalan)</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="137" y="53" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">Ray vào (Phải): [ 1, 2, 3, 4 ] → Nhánh cụt</text>
        <line x1="32" y1="68" x2="242" y2="68" stroke="var(--fg)" stroke-width="2"/>
        <rect x="103" y="76" width="68" height="92" rx="7" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="137" y="96" text-anchor="middle" font-size="9.4" font-weight="900" fill="#7c3aed">RAY CỤT</text>
        <text x="137" y="118" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">(STACK)</text>
        <text x="137" y="140" text-anchor="middle" font-size="9.2" font-weight="800" fill="${res.ok ? '#10b981' : '#e11d48'}">${res.ok ? `Dyck: ${res.dyck}` : `Kẹt: #${res.top} đè #${res.stuck}`}</text>
        <text x="137" y="185" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">Thứ tự thử #${pIdx + 1}/24 tại bến trái:</text>
        ${outCars}
        <text x="137" y="250" text-anchor="middle" font-size="9.8" font-weight="900" fill="${res.ok ? '#10b981' : '#e11d48'}">${res.ok ? 'HỢP LỆ — Xuất bến thành công ✓' : 'BỊ CẤM — Chứa mẫu c–a–b (kẹt ray) ✗'}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">ĐỊNH LÝ HOÁN VỊ STACK KNUTH</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Tổng số hoán vị 4 toa: 4! = 24</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#d97706">Điều kiện cần &amp; đủ: Tránh mẫu 3–1–2</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Đang thử #${pIdx + 1}: (${p.join(', ')})</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="${res.ok ? '#10b981' : '#e11d48'}">${res.ok ? `Mã lệnh: ${res.dyck} ✓` : `Toa #${res.top} chặn đầu toa #${res.stuck} ✗`}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Dãy Catalan: C₁=1, C₂=2, C₃=5, ... </text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-216-3-lbl').textContent = `#${pIdx + 1}: (${p.join(',')})`;
      el.querySelector('#v33-216-3-info').innerHTML = res.ok
        ? `Hoán vị <code>(${p.join(', ')})</code> <b>HỢP LỆ ✓</b> • Chuỗi thao tác: <code>${res.ops.join(' → ')}</code> (<code>${res.dyck}</code>).`
        : `Hoán vị <code>(${p.join(', ')})</code> <b>KHÔNG THỂ TẠO ✗</b>: cần lấy toa <code>#${res.stuck}</code> nhưng đỉnh ray cụt đang bị toa <code>#${res.top}</code> chặn!`;
    }

    sl.addEventListener('input', () => { pIdx = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      // #0=(1,2,3,4), #12=(3,1,2,4) blocked, #19=(4,1,3,2) blocked, #9=(2,3,4,1) valid, #14=(3,2,1,4) valid
      const preset = [0, 12, 19, 9, 14];
      pIdx = preset[s] !== undefined ? preset[s] : 0;
      sl.value = String(pIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 14. 216-4: ACSL INTERMEDIATE — GIẢI PHƯƠNG TRÌNH HẬU TỐ RPN CHỨA ẨN x
  // ==========================================================================
  regVar('216-4', 'Thực Thi Ngăn Xếp Tượng Trưng Cho Biểu Thức Hậu Tố Chứa Ẩn (x 4 + 3 * x 2 * −)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức Hậu tố (RPN) gồm 9 token <code>x  4  +  3  *  x  2  *  −</code> thực thi trên Stack cho kết quả cuối bằng <code>25</code>.',
    '👣 <b>Bước 1/4:</b> Quét 5 token đầu <code>x  4  +  3  *</code> từ trái sang phải: Stack thu gọn thành một biểu thức bậc nhất duy nhất <code>3(x + 4) = 3x + 12</code>.',
    '🔎 <b>Bước 2/4:</b> Quét tiếp 3 token <code>x  2  *</code>: biểu thức thứ hai <code>2x</code> được đẩy lên nằm ở đỉnh Stack, phía trên <code>3x + 12</code>.',
    '📐 <b>Bước 3/4:</b> Gặp dấu trừ <code>−</code> cuối cùng (quy tắc RPN lấy <b>phần tử dưới trừ phần tử đỉnh</b>!): <code>(3x + 12) − 2x = x + 12 = 25</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải phương trình thu được <b>x = 25 − 12 = 13</b> (kiểm chứng: <code>3×17 − 2×13 = 51 − 26 = 25 ✓</code>)!'
  ], function (el) {
    const toks = ['x', '4', '+', '3', '*', 'x', '2', '*', '−'];
    const states = [
      { idx: -1, stk: [], desc: 'Stack rỗng trước khi đọc chuỗi RPN' },
      { idx: 0, stk: ['x'], desc: 'Đọc ẩn x → Push(x)' },
      { idx: 1, stk: ['x', '4'], desc: 'Đọc 4 → Push(4)' },
      { idx: 2, stk: ['x + 4'], desc: 'Gặp (+): Pop 4, x → Push(x + 4)' },
      { idx: 3, stk: ['x + 4', '3'], desc: 'Đọc 3 → Push(3)' },
      { idx: 4, stk: ['3x + 12'], desc: 'Gặp (*): 3 × (x + 4) = 3x + 12' },
      { idx: 5, stk: ['3x + 12', 'x'], desc: 'Đọc ẩn x lần hai → Push(x)' },
      { idx: 6, stk: ['3x + 12', 'x', '2'], desc: 'Đọc 2 → Push(2)' },
      { idx: 7, stk: ['3x + 12', '2x'], desc: 'Gặp (*): Pop 2, x → Push(2x) lên đỉnh' },
      { idx: 8, stk: ['x + 12'], desc: 'Gặp (−): Dưới trừ Đỉnh = (3x + 12) − 2x = x + 12' }
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-216-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>➡️ Bước chạy Stack Trái → Phải (0..9): <b id="v33-216-4-lbl" class="readout-mono">Bước 0/9</b></span>
          <input id="v33-216-4-sl" type="range" min="0" max="9" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-216-4-info"></div>
      </div>
    `;
    let st = 0, step = 0;
    const svg = el.querySelector('#v33-216-4-svg'), sl = el.querySelector('#v33-216-4-sl');

    function render() {
      const cur = states[step];
      let tape = '';
      toks.forEach((tk, i) => {
        const x = 24 + i * 25.1;
        const active = i === cur.idx;
        const done = i < cur.idx;
        tape += `
          <rect x="${x.toFixed(1)}" y="44" width="22.5" height="22" rx="4"
            fill="${active ? 'rgba(217,119,6,0.28)' : (done ? 'rgba(14,165,233,0.15)' : 'var(--card)')}"
            stroke="${active ? '#d97706' : (done ? '#0ea5e9' : 'var(--border)')}" stroke-width="${active ? 1.9 : 1}"/>
          <text x="${(x + 11.25).toFixed(1)}" y="59" text-anchor="middle" font-size="8.8" font-weight="900" fill="var(--fg)">${tk}</text>
        `;
      });

      let frames = '';
      for (let slot = 0; slot < 3; slot++) {
        const y = 182 - slot * 38;
        const has = slot < cur.stk.length;
        const isTop = has && slot === cur.stk.length - 1;
        frames += `
          <rect x="52" y="${y}" width="170" height="30" rx="6"
            fill="${isTop ? 'rgba(16,185,129,0.22)' : (has ? 'rgba(14,165,233,0.13)' : 'var(--card)')}"
            stroke="${isTop ? '#10b981' : (has ? '#0ea5e9' : 'var(--border)')}" stroke-width="${isTop ? 1.9 : 1.1}" stroke-dasharray="${has ? 'none' : '3 3'}"/>
          <text x="137" y="${y + 19}" text-anchor="middle" font-size="10" font-weight="900" fill="${has ? 'var(--fg)' : 'var(--muted)'}">${has ? `${cur.stk[slot]}${isTop ? '  (Đỉnh)' : ''}` : '— ô trống —'}</text>
        `;
      }

      const l1 = st === 0 ? 'Bước 0: Chuỗi RPN chứa ẩn số x'
        : (st === 1 ? 'Bước 1: Sau cụm [x 4 + 3 *]'
        : (st === 2 ? 'Bước 2: Sau cụm [x 2 *] tiếp theo'
        : (st === 3 ? 'Bước 3: Toán tử trừ [−] ở cuối dãy' : 'Bước 4: Giải phương trình & thử lại')));
      const l2 = st === 0 ? 'Kết quả đầu ra của Stack cho bằng 25'
        : (st === 1 ? 'Đáy Stack lưu biểu thức: 3x + 12'
        : (st === 2 ? 'Stack gồm 2 tầng: [3x + 12,  2x]'
        : (st === 3 ? '(3x + 12) − 2x = x + 12 = 25' : 'x = 25 − 12 ⇒ 51 − 26 = 25 ✓')));
      const ban = st === 0 ? 'Cần tìm: Giá trị của ẩn số x = ?'
        : (st === 1 ? 'Tầng 1 thu gọn: 3(x + 4) = 3x + 12'
        : (st === 2 ? 'Hai toán hạng: Dưới (3x+12), Đỉnh (2x)'
        : (st === 3 ? 'Phương trình: x + 12 = 25' : '🎯 Đáp số: x = 13')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Thực Thi Stack Tượng Trưng Giải Phương Trình Hậu Tố RPN</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${tape}
        <text x="137" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">Khung Ngăn Xếp Tượng Trưng (3 tầng):</text>
        ${frames}
        <text x="137" y="248" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">${step === 9 ? 'Biểu thức cuối: x + 12 = 25' : 'Giá trị đích sau thực thi = 25'}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">ĐẠI SỐ TRÊN NGĂN XẾP RPN</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Lưu ý bẫy dấu trừ &amp; chia trong RPN:</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#e11d48">[A, B, −] nghĩa là A − B (không phải B−A)</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Bước đang chạy: ${step} / 9</text>
        <text x="389" y="202" text-anchor="middle" font-size="9.8" font-weight="800" fill="#10b981">Số phần tử trong Stack: ${cur.stk.length}</text>
        <text x="389" y="224" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--muted)">Trung tố: 3(x + 4) − 2x = 25</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-216-4-lbl').textContent = `Bước ${step}/9`;
      el.querySelector('#v33-216-4-info').innerHTML = `Bước <b>${step}/9</b>: ${cur.desc}.`;
    }

    sl.addEventListener('input', () => { step = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [0, 5, 8, 9, 9];
      step = preset[s] !== undefined ? preset[s] : 0;
      sl.value = String(step);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 15. 212-2: CHIA KẸO EULER VỚI CẬN DƯỚI KHÁC NHAU (0, 1, 2, 3 — TỔNG 15)
  // ==========================================================================
  regVar('212-2', 'Chia Kẹo Euler Với Cận Dưới Khác Nhau (a ≥ 0, b ≥ 1, c ≥ 2, d ≥ 3, Tổng 15)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phương trình <code>a + b + c + d = 15</code> với 4 cận dưới lệch nhau: <code>a ≥ 0, b ≥ 1, c ≥ 2, d ≥ 3</code>.',
    '👣 <b>Bước 1/4:</b> Chuẩn hóa bằng phát trước mức sàn bắt buộc vào 4 giỏ: khóa cố định <code>0 + 1 + 2 + 3 = 6</code> đơn vị màu cam.',
    '🔎 <b>Bước 2/4:</b> Đổi biến phần dư tự do <code>a\' = a, b\' = b−1, c\' = c−2, d\' = d−3 ≥ 0</code>: còn lại <code>15 − 6 = 9</code> ngôi sao tự do.',
    '📐 <b>Bước 3/4:</b> Trải <code>9</code> ngôi sao tự do cùng <code>4 − 1 = 3</code> vách ngăn lên một hàng thẳng gồm <code>9 + 3 = 12</code> vị trí.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số bộ bốn số nguyên thỏa mãn là <b>C(12, 3) = (12 × 11 × 10) / 6 = 220 bộ</b>!'
  ], function (el) {
    const samples = [
      [2, 2, 3, 2],
      [0, 3, 3, 3],
      [4, 1, 2, 2],
      [1, 4, 0, 4],
      [3, 0, 5, 1],
      [0, 0, 0, 9],
      [9, 0, 0, 0]
    ]; // free parts summing to 9
    const floors = [0, 1, 2, 3];
    const names = ['a', 'b', 'c', 'd'];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-212-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🍬 Duyệt cấu hình mẫu #1..7: <b id="v33-212-2-lbl" class="readout-mono">Mẫu #1</b></span>
          <input id="v33-212-2-sl" type="range" min="0" max="6" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-212-2-info"></div>
      </div>
    `;
    let st = 0, sIdx = 0;
    const svg = el.querySelector('#v33-212-2-svg'), sl = el.querySelector('#v33-212-2-sl');

    function render() {
      const free = samples[sIdx];
      const full = free.map((f, i) => f + floors[i]);

      let bins = '';
      for (let i = 0; i < 4; i++) {
        const cx = 50 + i * 58;
        const fH = floors[i] * 9;
        const gH = free[i] * 9;
        bins += `
          <rect x="${cx - 20}" y="62" width="40" height="114" rx="6" fill="var(--card)" stroke="var(--border)" stroke-width="1.3"/>
          ${fH > 0 ? `<rect x="${cx - 17}" y="${173 - fH}" width="34" height="${fH}" rx="3" fill="${st >= 1 ? 'rgba(217,119,6,0.34)' : 'rgba(14,165,233,0.20)'}" stroke="#d97706"/>` : ''}
          ${(st >= 2 && gH > 0) ? `<rect x="${cx - 17}" y="${173 - fH - gH}" width="34" height="${gH}" rx="3" fill="rgba(16,185,129,0.28)" stroke="#10b981"/>` : ''}
          <text x="${cx}" y="53" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">${names[i]}=${st >= 2 ? full[i] : `≥${floors[i]}`}</text>
          <text x="${cx}" y="191" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">sàn ${floors[i]}</text>
        `;
      }

      // Build 12-slot Stars & Bars visual row (9 circles + 3 vertical divider bars)
      const seq = [];
      for (let i = 0; i < 4; i++) {
        for (let q = 0; q < free[i]; q++) seq.push('S');
        if (i < 3) seq.push('B');
      }
      let sbSvg = '';
      if (st >= 3) {
        seq.forEach((ch, idx) => {
          const px = 38 + idx * 18;
          if (ch === 'S') {
            sbSvg += `<circle cx="${px}" cy="218" r="5.2" fill="#10b981"/>`;
          } else {
            sbSvg += `<rect x="${px - 2.2}" y="207" width="4.4" height="22" rx="2" fill="#e11d48"/>`;
          }
        });
      } else {
        sbSvg = `<text x="137" y="222" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">Tổng 4 giỏ = 15 đơn vị (sàn 0, 1, 2, 3)</text>`;
      }

      const l1 = st === 0 ? 'Bước 0: Bốn ẩn có cận dưới lệch nhau'
        : (st === 1 ? 'Bước 1: Nạp trước 0+1+2+3 = 6 viên sàn'
        : (st === 2 ? 'Bước 2: Còn 15 − 6 = 9 viên tự do'
        : (st === 3 ? 'Bước 3: Dãy 9 Sao xanh & 3 Vách đỏ' : 'Bước 4: Chọn 3 chỗ đặt vách trong 12 chỗ')));
      const l2 = st === 0 ? 'a + b + c + d = 15 (0, 1, 2, 3)'
        : (st === 1 ? 'Khóa cứng 6 đơn vị để khử điều kiện lệch'
        : (st === 2 ? 'a\' + b\' + c\' + d\' = 9 (mọi ẩn ≥ 0)'
        : (st === 3 ? 'Tổng vị trí = 9 sao + 3 vách = 12 ô' : 'C(12, 3) = (12 × 11 × 10) / (3 × 2 × 1)')));
      const ban = st === 0 ? 'Cần tìm: Số bộ nghiệm (a,b,c,d) = ?'
        : (st === 1 ? 'Đã khóa trước: 6 đơn vị sàn cố định'
        : (st === 2 ? 'Bài toán chuẩn: Chia 9 kẹo vào 4 giỏ'
        : (st === 3 ? 'Song ánh dãy 12 vị trí (9 sao, 3 vách)' : '🎯 Đáp số: C(12, 3) = 220 bộ')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Chia Kẹo Euler Cận Dưới Lệch (0, 1, 2, 3) — Stars &amp; Bars</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${bins}
        ${sbSvg}
        <text x="137" y="251" text-anchor="middle" font-size="9.6" font-weight="800" fill="#10b981">Bộ mẫu: (${full.join(', ')}) = 6 sàn + 9 tự do</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">CHUẨN HÓA CẬN DƯỚI VỀ 0</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Đổi biến: a\'=a, b\'=b−1, c\'=c−2, d\'=d−3</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#d97706">Định mức sàn: 0 + 1 + 2 + 3 = 6</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Phần tự do mẫu #${sIdx + 1}: (${free.join(', ')})</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">Nghiệm thực tế: (${full.join(', ')})</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Công thức Euler: C(n_dư + k − 1, k − 1)</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-212-2-lbl').textContent = `Mẫu #${sIdx + 1}`;
      el.querySelector('#v33-212-2-info').innerHTML = `Mẫu #${sIdx + 1}: Phần tự do <code>(${free.join(', ')})</code> + Sàn <code>(0, 1, 2, 3)</code> ⇒ Bộ nghiệm <code>(${full.join(', ')})</code> (tổng = 15).`;
    }

    sl.addEventListener('input', () => { sIdx = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sIdx = s % samples.length;
      sl.value = String(sIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 16. 212-4: CHIA 14 KẸO CÓ TRẦN HAI ĐẦU (1 ≤ xᵢ ≤ 5) — BAO HÀM LOẠI TRỪ
  // ==========================================================================
  regVar('212-4', 'Chia 14 Viên Kẹo Có Trần Hai Đầu (1 ≤ xᵢ ≤ 5) & Sàng Bao Hàm – Loại Trừ', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chia hết <code>14</code> viên kẹo giống nhau cho 4 bạn sao cho mỗi bạn nhận từ <code>1</code> đến <code>5</code> viên (<code>1 ≤ xᵢ ≤ 5</code>).',
    '👣 <b>Bước 1/4:</b> Tạm bỏ trần trên (chỉ giữ <code>xᵢ ≥ 1</code>): tổng số nghiệm nguyên dương là <code>C(14 − 1, 4 − 1) = C(13, 3) = 286</code> cách.',
    '🔎 <b>Bước 2/4:</b> Trừ các trường hợp có ít nhất 1 bạn vượt trần (<code>xᵢ ≥ 6</code>, bơm trước 5 viên): trừ <code>4 × C(13 − 5, 3) = 4 × C(8, 3) = 224</code> lượt.',
    '📐 <b>Bước 3/4:</b> Phát hiện trừ lặp! Các bộ có <b>2 bạn cùng ≥ 6</b> như <code>(6, 6, 1, 1)</code> đã bị trừ 2 lần ⇒ Phải cộng bù <code>C(4, 2) × C(13 − 10, 3) = 6 × 1 = +6</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sàng Bao hàm – Loại trừ (và đổi biến bù <code>yᵢ = 5 − xᵢ</code>) cùng cho <b>286 − 224 + 6 = 84 − 16 = 68 cách</b>!'
  ], function (el) {
    const cases = [
      { tup: [4, 4, 3, 3], tag: 'Hợp lệ ✓ (mọi bạn ≤ 5)', col: '#10b981' },
      { tup: [5, 5, 2, 2], tag: 'Hợp lệ sát trần ✓ (max = 5)', col: '#10b981' },
      { tup: [6, 4, 2, 2], tag: 'Vi phạm đơn ✗ (1 bạn ≥ 6 → trừ 1 lần)', col: '#d97706' },
      { tup: [8, 3, 2, 1], tag: 'Vi phạm đơn ✗ (1 bạn ≥ 6 → trừ 1 lần)', col: '#d97706' },
      { tup: [6, 6, 1, 1], tag: 'Vi phạm KÉP ⚠ (2 bạn ≥ 6 → cộng bù +6)', col: '#e11d48' },
      { tup: [7, 6, 1, 0], tag: 'Ngoài tập gốc (vì x₄ = 0 < 1)', col: '#7c3aed' }
    ];
    const kids = ['An', 'Bình', 'Chi', 'Dũng'];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-212-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧪 Thử trường hợp phân phối #1..5: <b id="v33-212-4-lbl" class="readout-mono">Mẫu #1</b></span>
          <input id="v33-212-4-sl" type="range" min="0" max="4" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-212-4-info"></div>
      </div>
    `;
    let st = 0, cIdx = 0;
    const svg = el.querySelector('#v33-212-4-svg'), sl = el.querySelector('#v33-212-4-sl');

    function render() {
      const cur = cases[cIdx];
      const baseY = 198, unitH = 15;
      const capY = baseY - 5 * unitH; // y = 123

      let bars = '';
      cur.tup.forEach((v, i) => {
        const cx = 50 + i * 58;
        const h = v * unitH;
        const over = v > 5;
        bars += `
          <rect x="${cx - 18}" y="${baseY - h}" width="36" height="${h}" rx="5"
            fill="${over ? 'rgba(225,29,72,0.25)' : 'rgba(16,185,129,0.24)'}"
            stroke="${over ? '#e11d48' : '#10b981'}" stroke-width="1.6"/>
          <text x="${cx}" y="${baseY - h - 7}" text-anchor="middle" font-size="9.6" font-weight="900" fill="${over ? '#e11d48' : 'var(--fg)'}">${v}</text>
          <text x="${cx}" y="${baseY + 16}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${kids[i]}</text>
        `;
      });

      const l1 = st === 0 ? 'Bước 0: Chia 14 kẹo có chặn 1 ≤ xᵢ ≤ 5'
        : (st === 1 ? 'Bước 1: Không gian gốc (xᵢ ≥ 1)'
        : (st === 2 ? 'Bước 2: Trừ 4 tập vi phạm đơn (xᵢ ≥ 6)'
        : (st === 3 ? 'Bước 3: Cộng bù giao đôi (2 bạn ≥ 6)' : 'Bước 4: Hội tụ PIE & Đổi biến phần bù')));
      const l2 = st === 0 ? 'Mỗi cột kẹo không được vượt vạch trần 5'
        : (st === 1 ? '|U| = C(14 − 1, 4 − 1) = C(13, 3) = 286'
        : (st === 2 ? '−C(4,1) × C(8, 3) = −4 × 56 = −224'
        : (st === 3 ? '+C(4,2) × C(3, 3) = +6 × 1 = +6' : '286 − 224 + 6  (hay C(9,3) − 4·C(4,3))')));
      const ban = st === 0 ? 'Cần tìm: Số cách chia hợp lệ = ?'
        : (st === 1 ? 'Tổng chưa chặn trần: 286 cách'
        : (st === 2 ? 'Tạm trừ 1 bạn vượt trần: 286 − 224 = 62'
        : (st === 3 ? 'Bù 6 bộ đôi (6,6,1,1) bị trừ hai lần!' : '🎯 Đáp số: 68 cách chia kẹo')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Chia 14 Viên Kẹo Chặn Hai Đầu (1 ≤ xᵢ ≤ 5) &amp; Sàng Bù Trừ</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <line x1="26" y1="${capY}" x2="248" y2="${capY}" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="137" y="52" text-anchor="middle" font-size="9.2" font-weight="900" fill="#e11d48">Vạch trần tối đa = 5 viên / học sinh</text>
        <line x1="26" y1="${baseY}" x2="248" y2="${baseY}" stroke="var(--fg)" stroke-width="1.4"/>
        ${bars}
        <text x="137" y="236" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">Bộ đang soi: (${cur.tup.join(' + ')}) = 14</text>
        <text x="137" y="254" text-anchor="middle" font-size="9.2" font-weight="900" fill="${cur.col}">${cur.tag}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">SÀNG BAO HÀM – LOẠI TRỪ (PIE)</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">3 bạn cùng ≥ 6 cần ≥ 19 &gt; 14 (0 cách)</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Cách 2 nhanh: đặt yᵢ = 5 − xᵢ ∈ [0..4]</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">y₁+y₂+y₃+y₄ = 20 − 14 = 6 (yᵢ ≤ 4)</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">C(9, 3) − 4 × C(4, 3) = 84 − 16</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Đổi biến khoảng thiếu tránh được giao đôi!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-212-4-lbl').textContent = `Mẫu #${cIdx + 1}: (${cur.tup.join(',')})`;
      el.querySelector('#v33-212-4-info').innerHTML = `Bộ <code>(${cur.tup.join(', ')})</code>: <b>${cur.tag}</b>.`;
    }

    sl.addEventListener('input', () => { cIdx = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [0, 1, 2, 4, 1];
      cIdx = preset[s] !== undefined ? preset[s] : 0;
      sl.value = String(cIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 17. 203-4: MÚC BỚT & RÓT BÙ DUNG DỊCH QUA 2 CHẶNG LIÊN TIẾP (400 ML)
  // ==========================================================================
  regVar('203-4', 'Mô Hình Bảo Toàn Khối Lượng Chất Tan Qua Hai Chặng Rút – Rót Bù (400 ml)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bình thí nghiệm chứa <code>400 ml</code> dung dịch muối nồng độ <code>20%</code> (lượng muối nguyên chất là <code>400 × 20% = 80 g</code>).',
    '👣 <b>Bước 1/4:</b> Lần 1 múc bỏ đi <code>100 ml</code> (mất đúng <code>1/4</code> thể tích và <code>1/4</code> lượng muối): trong bình còn <code>300 ml</code> chứa <code>80 − 20 = 60 g</code> muối.',
    '🔎 <b>Bước 2/4:</b> Rót bù <code>100 ml</code> nước tinh khiết <code>0%</code> (<code>+0 g</code> muối): bình đầy lại <code>400 ml</code> chứa <code>60 g</code> muối ⇒ nồng độ mới <code>60 / 400 = 15%</code>.',
    '📐 <b>Bước 3/4:</b> Lần 2 lại múc bỏ <code>100 ml</code> dung dịch <code>15%</code>: còn <code>300 ml</code> chứa <code>300 × 15% = 45 g</code> muối.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Rót bù <code>100 ml</code> dung dịch muối đặc <code>35%</code> (<code>+35 g</code> muối): tổng muối <code>45 + 35 = 80 g</code> trên <code>400 ml</code> ⇒ nồng độ bằng đúng <b>20%</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-203-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧪 Thử nồng độ dung dịch rót bù Lần 2 (0..50%): <b id="v33-203-4-lbl" class="readout-mono">35%</b></span>
          <input id="v33-203-4-sl" type="range" min="0" max="50" step="5" value="35" class="ctrl-slider" style="max-width:180px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-203-4-info"></div>
      </div>
    `;
    let st = 0, cRefill = 35;
    const svg = el.querySelector('#v33-203-4-svg'), sl = el.querySelector('#v33-203-4-sl');

    function render() {
      const vols = [400, 300, 400, 300, 400];
      const salts = [80, 60, 60, 45, 45 + cRefill];
      const curV = vols[st];
      const curS = salts[st];
      const curC = (curS / curV) * 100;

      // Beaker [82..204] x [62..206] (height 144 => 0.36 px/ml)
      const bx = 84, by = 62, bw = 118, bh = 144;
      const liqH = (curV / 400) * (bh - 16);
      const liqY = by + bh - liqH;

      let ticks = '';
      [100, 200, 300, 400].forEach(ml => {
        const ty = by + bh - (ml / 400) * (bh - 16);
        ticks += `
          <line x1="${bx}" y1="${ty.toFixed(1)}" x2="${bx + 12}" y2="${ty.toFixed(1)}" stroke="var(--fg)" stroke-width="1.2"/>
          <text x="${bx - 8}" y="${(ty + 3.5).toFixed(1)}" text-anchor="end" font-size="8.6" font-weight="800" fill="var(--muted)">${ml}</text>
        `;
      });

      const l1 = st === 0 ? 'Bước 0: Bình gốc 400 ml nồng độ 20%'
        : (st === 1 ? 'Bước 1: Múc bỏ 100 ml dung dịch 20%'
        : (st === 2 ? 'Bước 2: Rót bù 100 ml nước lọc (0%)'
        : (st === 3 ? 'Bước 3: Múc bỏ 100 ml hỗn hợp 15%' : `Bước 4: Rót bù 100 ml dung dịch ${cRefill}%`)));
      const l2 = st === 0 ? 'Khối lượng chất tan: 400 × 20% = 80 g'
        : (st === 1 ? 'Còn 3/4 bình ⇒ Muối còn 80 × 3/4 = 60 g'
        : (st === 2 ? '60 g muối / 400 ml ⇒ Nồng độ = 15%'
        : (st === 3 ? 'Còn 300 ml × 15% = 45 g muối hòa tan' : `Tổng muối: 45 + ${cRefill} = ${45 + cRefill} g / 400 ml`)));
      const ban = st === 0 ? 'Cần tìm: Nồng độ cuối sau 2 lần pha = ?'
        : (st === 1 ? 'Sau khi múc lần 1: 60 g trong 300 ml'
        : (st === 2 ? 'Hết Chặng 1: Nồng độ hạ xuống 15%'
        : (st === 3 ? 'Sau khi múc lần 2: còn đúng 45 g muối' : (cRefill === 35 ? '🎯 Đáp số: Nồng độ cuối = 20%' : `Với bù ${cRefill}%: Nồng độ = ${curC.toFixed(2)}%`))));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bảo Toàn Lượng Muối Hòa Tan Qua Hai Chặng Rút – Rót Bù</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="${bx}" y="${liqY.toFixed(1)}" width="${bw}" height="${liqH.toFixed(1)}" rx="4" fill="rgba(14,165,233,0.25)"/>
        <path d="M ${bx} ${by} L ${bx} ${by + bh} L ${bx + bw} ${by + bh} L ${bx + bw} ${by}" fill="none" stroke="var(--fg)" stroke-width="2.2"/>
        ${ticks}
        <text x="${bx + bw / 2}" y="${(liqY + liqH / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">${curS} g muối</text>
        <text x="137" y="232" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0ea5e9">Thể tích: ${curV} ml  |  Nồng độ: ${curC.toFixed(1)}%</text>
        <text x="137" y="253" text-anchor="middle" font-size="9.4" font-weight="800" fill="#10b981">${st === 0 ? 'Bình gốc chứa 80 g muối hòa tan' : `Chặng hiện tại: ${curS} g / ${curV} ml`}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">SỔ CÁI KHỐI LƯỢNG CHẤT TAN</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Múc ra 1/4 thể tích ⇒ mất 1/4 chất tan</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#e11d48">Sai lầm hay gặp: cộng trừ trực tiếp %!</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Nồng độ bình rót bù lần 2: ${cRefill}%</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">Muối thêm ở lần 2: +${cRefill} g</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">${st >= 3 ? `Sau pha lần 2: (45 + ${cRefill}) / 400` : 'Đang theo dõi biến thiên lượng muối...'}</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-203-4-lbl').textContent = `${cRefill}%`;
      el.querySelector('#v33-203-4-info').innerHTML = st === 0
        ? `Bình ban đầu: <code>400 ml × 20% = 80 g</code> muối. Hãy chuyển bước hoặc kéo thanh trượt thử nồng độ rót bù lần 2.`
        : `Với bình bù lần 2 là <code>${cRefill}%</code>: tại Bước ${st}/4 bình có <b>${curS} g</b> muối trong <b>${curV} ml</b> (nồng độ <b>${curC.toFixed(2)}%</b>).`;
    }

    sl.addEventListener('input', () => { cRefill = +sl.value; if (st < 3) st = 4; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      cRefill = 35;
      sl.value = '35';
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 18. 207-4: BA TẤM THẢM VUÔNG (5m, 7m, 9m) TRÊN SÀN 130 m² — BÙ TRỪ DIỆN TÍCH
  // ==========================================================================
  regVar('207-4', 'Nguyên Lý Bù Trừ Diện Tích Ba Tấm Thảm Vuông (5m, 7m, 9m) Trên Sàn 130 m²', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sàn phòng rộng <code>130 m²</code> trải ba tấm thảm vuông cạnh <code>5 m, 7 m, 9 m</code>; phần sàn trống bằng <code>25 m²</code> và không nơi nào chồng 3 lớp.',
    '👣 <b>Bước 1/4:</b> Tính diện tích mặt sàn thực tế có thảm che phủ (hợp của 3 tấm thảm): <code>S_phủ = 130 − 25 = 105 m²</code>.',
    '🔎 <b>Bước 2/4:</b> Tính tổng diện tích riêng rẽ của cả 3 tấm thảm trước khi trải chồng: <code>S_riêng = 5² + 7² + 9² = 25 + 49 + 81 = 155 m²</code>.',
    '📐 <b>Bước 3/4:</b> Theo công thức Bao hàm – Loại trừ: <code>S_phủ = S_riêng − S_chồng_2 + S_chồng_3</code>; vì <code>S_chồng_3 = 0</code> nên <code>S_chồng_2 = S_riêng − S_phủ</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng diện tích mặt sàn có đúng 2 tấm thảm chồng lên nhau bằng <b>155 − 105 = 50 m²</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-207-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>↔️ Trượt vị trí thảm 5×5 x_A (4..8 m): <b id="v33-207-4-lbl" class="readout-mono">x_A = 8 m</b></span>
          <input id="v33-207-4-sl" type="range" min="4" max="8" step="1" value="8" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-207-4-info"></div>
      </div>
    `;
    let st = 0, xA = 8;
    const svg = el.querySelector('#v33-207-4-svg'), sl = el.querySelector('#v33-207-4-sl');

    function render() {
      // Exact 13m x 10m = 130 m² floor grid!
      // B(7x7): [0..7]x[0..7], C(9x9): [2..11]x[0..9], A(5x5): [xA..xA+5]x[0..5]
      // At xA = 8: c0 = 25 m², c1 = 55 m², c2 = 50 m² (35 + 15), c3 = 0 m²!
      let c0 = 0, c1 = 0, c2 = 0, c3 = 0;
      const ox = 36, oy = 48, u = 15.4;
      let gridCells = '';
      for (let gy = 0; gy < 10; gy++) {
        for (let gx = 0; gx < 13; gx++) {
          const cnt = (gx < 7 && gy < 7 ? 1 : 0)
            + (gx >= 2 && gx < 11 && gy < 9 ? 1 : 0)
            + (gx >= xA && gx < xA + 5 && gy < 5 ? 1 : 0);
          if (cnt === 0) c0++;
          else if (cnt === 1) c1++;
          else if (cnt === 2) c2++;
          else c3++;

          let fill = 'var(--card)';
          if (st === 0) {
            fill = cnt === 0 ? 'var(--card)' : 'rgba(14,165,233,0.16)';
          } else {
            fill = cnt === 0 ? 'var(--card)'
              : (cnt === 1 ? 'rgba(14,165,233,0.20)'
              : (cnt === 2 ? 'rgba(217,119,6,0.34)' : 'rgba(225,29,72,0.36)'));
          }
          gridCells += `<rect x="${(ox + gx * u).toFixed(1)}" y="${(oy + (9 - gy) * u).toFixed(1)}" width="${(u - 0.8).toFixed(1)}" height="${(u - 0.8).toFixed(1)}" fill="${fill}"/>`;
        }
      }

      const outlines = `
        <rect x="${ox}" y="${(oy + 3 * u).toFixed(1)}" width="${(7 * u).toFixed(1)}" height="${(7 * u).toFixed(1)}" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>
        <rect x="${(ox + 2 * u).toFixed(1)}" y="${(oy + 1 * u).toFixed(1)}" width="${(9 * u).toFixed(1)}" height="${(9 * u).toFixed(1)}" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
        <rect x="${(ox + xA * u).toFixed(1)}" y="${(oy + 5 * u).toFixed(1)}" width="${(5 * u).toFixed(1)}" height="${(5 * u).toFixed(1)}" fill="none" stroke="#10b981" stroke-width="2"/>
      `;

      const l1 = st === 0 ? 'Bước 0: Ba thảm vuông trên sàn 130 m²'
        : (st === 1 ? 'Bước 1: Diện tích sàn thực sự có thảm'
        : (st === 2 ? 'Bước 2: Tổng diện tích rời của 3 thảm'
        : (st === 3 ? 'Bước 3: Độ dôi diện tích khi chồng 3=0' : 'Bước 4: Kết quả miền chồng đúng 2 lớp')));
      const l2 = st === 0 ? 'Cạnh 5m, 7m, 9m; trống 25 m²; chồng 3=0'
        : (st === 1 ? 'S_phủ = 130 − 25 = 105 m²'
        : (st === 2 ? 'S_riêng = 5² + 7² + 9² = 25+49+81 = 155'
        : (st === 3 ? 'S_chồng_2 = S_riêng − S_phủ = 155 − 105' : 'Khớp mô hình phòng 13×10: 35 + 15 m²!')));
      const ban = st === 0 ? 'Cần tìm: Tổng diện tích chồng 2 lớp = ?'
        : (st === 1 ? 'Miền có thảm che phủ: 105 m²'
        : (st === 2 ? 'Tổng 3 thảm rời nhau: 155 m²'
        : (st === 3 ? 'Hiệu bù trừ: S₂ = 155 − 105' : '🎯 Đáp số: Chồng 2 lớp = 50 m²')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bù Trừ Ba Tấm Thảm Vuông (5m, 7m, 9m) Trên Sàn 130 m²</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="${ox}" y="${oy}" width="${(13 * u).toFixed(1)}" height="${(10 * u).toFixed(1)}" fill="none" stroke="var(--fg)" stroke-width="1.5"/>
        ${gridCells}
        ${outlines}
        <text x="137" y="224" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Thảm 7×7 (lam) • 9×9 (tím) • 5×5 (lục, x=${xA})</text>
        <text x="137" y="248" text-anchor="middle" font-size="9.4" font-weight="900" fill="${c3 === 0 ? '#10b981' : '#e11d48'}">${st === 0 ? `Trống: ${c0} m² | Phủ: ${130 - c0} m² | Chồng 3: ${c3} m²` : `0 lớp:${c0} | 1 lớp:${c1} | 2 lớp:${c2} | 3 lớp:${c3}`}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">ĐẾM LỚP THẢM BẰNG BÙ TRỪ</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">S_riêng = S₁ + 2·S₂ + 3·S₃ = 155</text>
        <text x="389" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">S_phủ   = S₁ + 1·S₂ + 1·S₃ = ${130 - c0}</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Trừ vế theo vế: S₂ + 2·S₃ = ${155 - (130 - c0)}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="${c3 === 0 ? '#10b981' : '#e11d48'}">${c3 === 0 ? 'Đạt chuẩn đề bài: S₃ = 0, Trống = 25 ✓' : `Đang có vùng chồng 3 lớp: S₃ = ${c3} m²`}</text>
        <text x="389" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Không phụ thuộc hình dạng từng mảng!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-207-4-lbl').textContent = `x_A = ${xA} m`;
      el.querySelector('#v33-207-4-info').innerHTML = st === 0
        ? `Mô hình sàn <code>13 m × 10 m = 130 m²</code>: khi <code>x_A = 8 m</code> thì diện tích sàn trống đúng bằng <code>25 m²</code> và <code>S₃ = 0</code>.`
        : `Tại <code>x_A = ${xA} m</code>: Sàn trống = <b>${c0} m²</b> • Phủ 1 lớp = <b>${c1} m²</b> • Chồng 2 lớp = <b>${c2} m²</b> • Chồng 3 lớp = <b>${c3} m²</b>.`;
    }

    sl.addEventListener('input', () => { xA = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xA = 8;
      sl.value = '8';
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 19. 206-2: LÁT GẠCH 3×1 TRÊN BÀN CỜ 8×8 KHUYẾT 1 GÓC — TÔ 3 MÀU (r+c) mod 3
  // ==========================================================================
  regVar('206-2', 'Bất Biến Tô Ba Màu Đồng Dư (r + c) mod 3 Trên Bàn Cờ 8×8 Khuyết Góc', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bàn cờ <code>8 × 8</code> bị cắt bỏ 1 ô góc dưới-trái <code>(0, 0)</code>, còn lại <code>63</code> ô (chia hết cho <code>3</code>); xét xem <code>21</code> viên gạch thẳng <code>3 × 1</code> có lát kín được không.',
    '👣 <b>Bước 1/4:</b> Thử tô 2 màu Đen – Trắng cổ điển: còn <code>31</code> Đen và <code>32</code> Trắng, nhưng viên gạch <code>3 × 1</code> phủ <code>(2,1)</code> hoặc <code>(1,2)</code> nên <b>2 màu chưa đủ sức bác bỏ</b>!',
    '🔎 <b>Bước 2/4:</b> Nâng cấp lên <b>Tô 3 màu theo số dư <code>(r + c) mod 3 ∈ {0, 1, 2}</code></b>: mọi viên gạch thẳng <code>3 × 1</code> (ngang hay dọc) luôn phủ <b>đúng 1 ô Màu 0 + 1 ô Màu 1 + 1 ô Màu 2</b>!',
    '📐 <b>Bước 3/4:</b> Đếm số ô mỗi màu trên 64 ô: có <code>(21, 22, 21)</code>; cắt bỏ ô góc <code>(0, 0)</code> mang Màu <code>0</code> làm bảng 63 ô còn <b>20 Màu 0, 22 Màu 1, 21 Màu 2</b>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nếu lát được 21 viên gạch <code>3 × 1</code> thì mỗi màu phải có đúng <code>21</code> ô, mâu thuẫn với <code>(20, 22, 21)</code> ⇒ <b>KHÔNG THỂ lát kín</b>!'
  ], function (el) {
    const tiles = [
      { r: 2, c: 1, dir: 'H', lbl: 'Ngang tại hàng 2, cột 1..3' },
      { r: 5, c: 3, dir: 'H', lbl: 'Ngang tại hàng 5, cột 3..5' },
      { r: 1, c: 6, dir: 'V', lbl: 'Dọc tại cột 6, hàng 1..3' },
      { r: 4, c: 0, dir: 'V', lbl: 'Dọc tại cột 0, hàng 4..6' },
      { r: 7, c: 4, dir: 'H', lbl: 'Ngang tại hàng 7, cột 4..6' },
      { r: 0, c: 2, dir: 'V', lbl: 'Dọc tại cột 2, hàng 0..2' }
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-206-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧱 Đặt thử viên gạch 3×1 mẫu (#1..6): <b id="v33-206-2-lbl" class="readout-mono">Vị trí #1</b></span>
          <input id="v33-206-2-sl" type="range" min="0" max="5" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-206-2-info"></div>
      </div>
    `;
    let st = 0, tIdx = 0;
    const svg = el.querySelector('#v33-206-2-svg'), sl = el.querySelector('#v33-206-2-sl');

    function render() {
      const ox = 44, oy = 42, cs = 23.2;
      const curT = tiles[tIdx];
      const cov = new Set();
      for (let k = 0; k < 3; k++) {
        const rr = curT.dir === 'V' ? curT.r + k : curT.r;
        const cc = curT.dir === 'H' ? curT.c + k : curT.c;
        cov.add(`${rr},${cc}`);
      }

      const pal3 = ['rgba(14,165,233,0.28)', 'rgba(16,185,129,0.28)', 'rgba(217,119,6,0.30)'];
      let cells = '';
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const x = ox + c * cs;
          const y = oy + (7 - r) * cs;
          if (r === 0 && c === 0) {
            cells += `
              <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs - 1).toFixed(1)}" height="${(cs - 1).toFixed(1)}" fill="rgba(225,29,72,0.16)" stroke="#e11d48" stroke-width="1.4"/>
              <line x1="${(x + 4).toFixed(1)}" y1="${(y + 4).toFixed(1)}" x2="${(x + cs - 5).toFixed(1)}" y2="${(y + cs - 5).toFixed(1)}" stroke="#e11d48" stroke-width="1.8"/>
              <line x1="${(x + cs - 5).toFixed(1)}" y1="${(y + 4).toFixed(1)}" x2="${(x + 4).toFixed(1)}" y2="${(y + cs - 5).toFixed(1)}" stroke="#e11d48" stroke-width="1.8"/>
            `;
            continue;
          }
          const mod3 = (r + c) % 3;
          const mod2 = (r + c) % 2;
          let fill = 'var(--card)';
          if (st === 1) fill = mod2 === 0 ? 'rgba(124,58,237,0.25)' : 'var(--card)';
          else if (st >= 2) fill = pal3[mod3];

          const inTile = cov.has(`${r},${c}`);
          cells += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs - 1).toFixed(1)}" height="${(cs - 1).toFixed(1)}" rx="2" fill="${fill}" stroke="${inTile ? '#e11d48' : 'var(--border)'}" stroke-width="${inTile ? 2.2 : 0.7}"/>`;
          if (inTile && st >= 2) {
            cells += `<text x="${(x + cs / 2 - 0.5).toFixed(1)}" y="${(y + 15).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">${mod3}</text>`;
          }
        }
      }

      const resArr = [0, 1, 2].map(k => {
        const rr = curT.dir === 'V' ? curT.r + k : curT.r;
        const cc = curT.dir === 'H' ? curT.c + k : curT.c;
        return (rr + cc) % 3;
      });

      const l1 = st === 0 ? 'Bước 0: Bàn 8×8 cắt góc (0,0) còn 63 ô'
        : (st === 1 ? 'Bước 1: Tô 2 màu Đen–Trắng chưa đủ mạnh'
        : (st === 2 ? 'Bước 2: Tô 3 màu chéo (r + c) mod 3'
        : (st === 3 ? 'Bước 3: Kiểm kê số ô 3 màu trên 63 ô' : 'Bước 4: Phản chứng bất biến bộ đếm 3 màu')));
      const l2 = st === 0 ? '63 chia hết cho 3 (cần 21 viên gạch 3×1)'
        : (st === 1 ? '11 gạch (1Đ,2T) + 10 gạch (2Đ,1T) = 31Đ,32T!'
        : (st === 2 ? '3 số tự nhiên liên tiếp luôn đủ {0, 1, 2}'
        : (st === 3 ? '64 ô: (21,22,21) − góc (0,0) ⇒ (20,22,21)' : '21 viên gạch đòi hỏi (21,21,21) ≠ (20,22,21)')));
      const ban = st === 0 ? 'Câu hỏi: 21 viên 3×1 có lát kín được?'
        : (st === 1 ? 'Cần công cụ mạnh hơn tô 2 màu!'
        : (st === 2 ? 'Mỗi viên 3×1 luôn phủ đủ {0, 1, 2}'
        : (st === 3 ? 'Bàn khuyết: 20 Lam • 22 Lục • 21 Cam' : '🎯 Đáp số: Không (20 ≠ 22 ≠ 21)')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tô Ba Màu (r + c) mod 3 Trên Bàn Cờ 8×8 Khuyết Góc</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${cells}
        <text x="137" y="250" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">${st >= 2 ? `Viên gạch thử phủ các số dư: [${resArr.join(', ')}]` : `Đang đặt thử gạch 3×1 (${curT.dir === 'H' ? 'Ngang' : 'Dọc'})`}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">BẤT BIẾN ĐỒNG DƯ MOD 3</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Gạch kích thước k×1 ⇒ Tô k màu mod k</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">Mọi viên 3×1 luôn phủ (1, 1, 1) ba màu</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Viên thử #${tIdx + 1}: ${curT.dir === 'H' ? 'Ngang 1×3' : 'Dọc 3×1'}</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="#d97706">Ba ô bị phủ mod 3: { ${resArr.join(', ')} }</text>
        <text x="389" y="224" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--muted)">Chỉ lát được nếu bỏ ô mang Màu 1 (22→21)!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#e11d48' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-206-2-lbl').textContent = `Vị trí #${tIdx + 1}`;
      el.querySelector('#v33-206-2-info').innerHTML = `Viên gạch thử #${tIdx + 1} (${curT.lbl}) phủ 3 ô có nhãn <code>(r+c) mod 3 = [${resArr.join(', ')}]</code> — luôn gồm đủ một bộ <code>{0, 1, 2}</code>.`;
    }

    sl.addEventListener('input', () => { tIdx = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      tIdx = s % tiles.length;
      sl.value = String(tIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 20. 206-4: QUÂN MÃ ĐI TUẦN KHÉP KÍN TRÊN BÀN CỜ 5×5 — BẤT BIẾN ĐỔI MÀU
  // ==========================================================================
  regVar('206-4', 'Bất Biến Đổi Màu Nước Nhảy Quân Mã & Chu Trình Hamilton Bàn Cờ 5×5', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bàn cờ <code>5 × 5</code> gồm <code>25</code> ô vuông; quân Mã xuất phát từ ô góc <code>(1, 1)</code> muốn đi qua đủ 25 ô rồi nhảy bước thứ 25 về lại <code>(1, 1)</code>.',
    '👣 <b>Bước 1/4:</b> Tô màu Đen – Trắng bàn cờ: vì <code>25</code> lẻ và góc <code>(1, 1)</code> màu Đen nên toàn bàn có <b>13 ô Đen</b> và <b>12 ô Trắng</b>.',
    '🔎 <b>Bước 2/4:</b> Mỗi nước nhảy chữ L dịch chuyển <code>(±1, ±2)</code> làm tổng tọa độ thay đổi <code>±1</code> hoặc <code>±3</code> (số lẻ!) ⇒ Quân Mã <b>luôn đổi màu ô</b> sau mỗi bước nhảy!',
    '📐 <b>Bước 3/4:</b> Đi đường mở 24 bước qua đủ 25 ô thì thực hiện được (Đen → Trắng → ··· → ô thứ 25 mang màu <b>Đen</b>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nước nhảy khép vòng thứ <b>25</b> (số lẻ!) bắt buộc đáp xuống một <b>ô Trắng</b>, không thể về lại ô xuất phát <code>(1, 1)</code> màu Đen ⇒ <b>KHÔNG TỒN TẠI</b>!'
  ], function (el) {
    // Verified 25-square Open Knight's Tour on 5x5 from (0,0) to (0,4)
    const TOUR = [
      [0, 0], [1, 2], [2, 4], [4, 3], [3, 1],
      [1, 0], [2, 2], [0, 3], [1, 1], [3, 0],
      [4, 2], [3, 4], [1, 3], [0, 1], [2, 0],
      [4, 1], [3, 3], [1, 4], [0, 2], [2, 1],
      [4, 0], [3, 2], [4, 4], [2, 3], [0, 4]
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-206-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🐴 Chạy đường đi tuần mở (0..24 bước): <b id="v33-206-4-lbl" class="readout-mono">Bước 0/24</b></span>
          <input id="v33-206-4-sl" type="range" min="0" max="24" step="1" value="0" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-206-4-info"></div>
      </div>
    `;
    let st = 0, jmp = 0;
    const svg = el.querySelector('#v33-206-4-svg'), sl = el.querySelector('#v33-206-4-sl');

    function render() {
      const ox = 52, oy = 42, cs = 34;
      const visitStep = {};
      for (let i = 0; i <= jmp; i++) {
        visitStep[`${TOUR[i][0]},${TOUR[i][1]}`] = i + 1;
      }

      let board = '';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const x = ox + c * cs;
          const y = oy + (4 - r) * cs;
          const isBlack = (r + c) % 2 === 0;
          const vNum = visitStep[`${r},${c}`];
          const isCur = TOUR[jmp][0] === r && TOUR[jmp][1] === c;
          const fill = isCur ? 'rgba(16,185,129,0.34)'
            : (isBlack ? 'rgba(124,58,237,0.22)' : 'var(--card)');
          board += `
            <rect x="${x}" y="${y}" width="${cs - 1}" height="${cs - 1}" rx="3" fill="${fill}" stroke="${isCur ? '#10b981' : 'var(--border)'}" stroke-width="${isCur ? 2.2 : 0.9}"/>
            ${vNum ? `<text x="${x + cs / 2 - 0.5}" y="${y + 21}" text-anchor="middle" font-size="9.4" font-weight="900" fill="${isCur ? '#10b981' : 'var(--fg)'}">${vNum}</text>` : ''}
          `;
        }
      }

      let pathSvg = '';
      if (jmp > 0) {
        const pts = [];
        for (let i = 0; i <= jmp; i++) {
          const [rr, cc] = TOUR[i];
          pts.push(`${(ox + cc * cs + cs / 2).toFixed(1)},${(oy + (4 - rr) * cs + cs / 2).toFixed(1)}`);
        }
        pathSvg = `<polyline points="${pts.join(' ')}" fill="none" stroke="#0ea5e9" stroke-width="1.8" stroke-opacity="0.8"/>`;
      }
      if (st === 4 && jmp === 24) {
        const x1 = ox + 4 * cs + cs / 2, y1 = oy + 4 * cs + cs / 2;
        const x2 = ox + cs / 2, y2 = oy + 4 * cs + cs / 2;
        pathSvg += `<line x1="${x1}" y1="${y1 + 10}" x2="${x2}" y2="${y2 + 10}" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 3"/>`;
      }

      const [cr, cc] = TOUR[jmp];
      const curIsBlack = (cr + cc) % 2 === 0;

      const l1 = st === 0 ? 'Bước 0: Quân Mã xuất phát tại ô (1, 1)'
        : (st === 1 ? 'Bước 1: Đếm màu bàn 5×5 (13 Đen, 12 Trắng)'
        : (st === 2 ? 'Bước 2: Luật đổi màu mỗi nước nhảy chữ L'
        : (st === 3 ? 'Bước 3: Đi tuần MỞ qua đủ 25 ô (24 bước)' : 'Bước 4: Nước thứ 25 không thể khép vòng')));
      const l2 = st === 0 ? 'Hỏi có chu trình khép kín 25 bước không?'
        : (st === 1 ? 'Ô (1, 1) mang màu Đen (1 + 1 = 2 chẵn)'
        : (st === 2 ? 'Δr + Δc ∈ {±1, ±3} ⇒ Đen ↔ Trắng luân phiên'
        : (st === 3 ? 'Ô thứ 25 tại (1, 5) cũng mang màu Đen' : 'Từ ô Đen #25 nhảy bước 25 phải vào ô Trắng!')));
      const ban = st === 0 ? 'Câu hỏi: Tồn tại chu trình khép kín?'
        : (st === 1 ? 'Chênh lệch màu: 13 ô Đen vs 12 ô Trắng'
        : (st === 2 ? 'Bước chẵn → ô Đen | Bước lẻ → ô Trắng'
        : (st === 3 ? 'Đi tuần mở 25 ô: Thành công tại ô Đen!' : '🎯 Đáp số: Không (bước 25 rơi vào Trắng)')));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Quân Mã Đi Tuần Bàn Cờ 5×5 &amp; Bất Biến Đổi Màu Chữ L</text>
        <rect x="18" y="34" width="238" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${board}
        ${pathSvg}
        <text x="137" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">Ô hiện tại #${jmp + 1}: (${cr + 1}, ${cc + 1}) — Màu ${curIsBlack ? 'ĐEN' : 'TRẮNG'}</text>
        <text x="137" y="252" text-anchor="middle" font-size="9.2" font-weight="900" fill="${st === 4 ? '#e11d48' : '#0ea5e9'}">${st === 4 ? 'Bước 25 (lẻ) chỉ tới được ô Trắng ≠ (1,1)!' : 'Tím = 13 ô Đen  |  Sáng = 12 ô Trắng'}</text>

        <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">ĐỒ THỊ HAI PHÍA (BIPARTITE)</text>
        <text x="389" y="79" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">${l1}</text>
        <text x="389" y="101" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--fg)">${l2}</text>
        <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Mọi chu trình khép kín trong đồ thị</text>
        <text x="389" y="145" text-anchor="middle" font-size="10.1" font-weight="800" fill="#d97706">đổi màu bắt buộc có ĐỘ DÀI CHẴN!</text>
        <line x1="286" y1="160" x2="492" y2="160" stroke="var(--border)"/>
        <text x="389" y="180" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Đã nhảy: ${jmp} bước (qua ${jmp + 1}/25 ô)</text>
        <text x="389" y="202" text-anchor="middle" font-size="10.1" font-weight="800" fill="${curIsBlack ? '#7c3aed' : '#10b981'}">${jmp % 2 === 0 ? 'Bước chẵn ⇒ Đang đứng ở ô ĐEN' : 'Bước lẻ ⇒ Đang đứng ở ô TRẮNG'}</text>
        <text x="389" y="224" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--muted)">Tổng quát: bàn n×n lẻ không có vòng kín!</text>
        <text x="389" y="250" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st === 4 ? '#e11d48' : '#d97706'}">${ban}</text>
      `;

      el.querySelector('#v33-206-4-lbl').textContent = `Bước ${jmp}/24`;
      el.querySelector('#v33-206-4-info').innerHTML = `Sau <b>${jmp}</b> nước nhảy: Quân Mã ở ô thứ <b>${jmp + 1}</b> tọa độ <code>(${cr + 1}, ${cc + 1})</code> — mang màu <b>${curIsBlack ? 'ĐEN' : 'TRẮNG'}</b>.`;
    }

    sl.addEventListener('input', () => { jmp = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [0, 2, 9, 24, 24];
      jmp = preset[s] !== undefined ? preset[s] : 0;
      sl.value = String(jmp);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

})();
