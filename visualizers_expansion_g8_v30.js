/* ==========================================================================
   V30 — 28 INTERACTIVE 5-STAGE SVG STUDIOS FOR GRADE 8 EXPANSION ARCHETYPES
   Covers:
   • 317-1..4 (Bézout Linear Remainder R(5)=16, Horner Quartic ∑x²=18, Gauss a+b+c=0 → M=3, Divisibility a+b=2)
   • 318-1..4 (Palindromic Quartic Distinct Sum=4, Symmetric 4-Factor ∑x²=25, Rational Pole Trap x=1, Parameter No-Root ∑m=5)
   • 319-1..4 (Oxy Intercept Triangle S=24, Fixed Pivot Point x₀+y₀=2, Origin Altitude OH=24/5, Shoelace & Box S=16)
   • 320-1..4 (Trapezoid Harmonic Segment MN=8, Angle Bisector BD=10, Inscribed Square x=6, Similar Shadow x=3)
   • 321-1..4 (Menelaus AP/PB=1/6, Ceva AE/EC=3/2, Van Aubel AO/OD=13/6, Area-Ratio Invariant CF/OF=3)
   • 322-1..4 (Two Pointers Sum=20 → 3 Pairs, Elastic Window ≤8 → Len 5, Fixed Window k=3 → Max 20, Max Water Container S=24)
   • 323-1..4 (Binary Search Wood Cut L=8, Truck Capacity W=14, Max-Min Tower Distance D=5, Parallel 3D Printers T=21)
   ========================================================================== */

(function () {
  const REG = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});
  const ECAP = window.VIZ_STAGE_CAPTIONS_EXT || (window.VIZ_STAGE_CAPTIONS_EXT = {});

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  function escSvg(str) {
    return String(str || '')
      .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+);)/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fitFs(rawText, maxFs, maxPx) {
    const len = Math.max(1, String(rawText || '').length);
    return Math.min(maxFs, Math.floor((maxPx / (len * 0.57)) * 100) / 100);
  }

  function renderInfoCard(header, lines, verdict, isFinal) {
    const ys = [78, 100, 122, 144, 177, 199, 221];
    let body = '';
    for (let i = 0; i < lines.length && i < 7; i++) {
      const row = lines[i];
      if (!row || !row.text) continue;
      const fs = fitFs(row.text, row.size || 10.8, 218);
      body += `<text x="389" y="${ys[i]}" text-anchor="middle" font-size="${fs}" font-weight="${row.weight || 800}" fill="${row.fill || 'var(--fg)'}">${escSvg(row.text)}</text>`;
    }
    const hFs = fitFs(header, 11.2, 218);
    const vFs = fitFs(verdict, 12.6, 218);
    return `
      <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
      <text x="389" y="55" text-anchor="middle" font-size="${hFs}" font-weight="900" fill="#d97706">${escSvg(header)}</text>
      ${body}
      <line x1="286" y1="158" x2="492" y2="158" stroke="var(--border)"/>
      <text x="389" y="248" text-anchor="middle" font-size="${vFs}" font-weight="900" fill="${isFinal ? '#10b981' : '#7c3aed'}">${escSvg(verdict)}</text>
    `;
  }

  // ==========================================================================
  // 317-1..4: ĐỊNH LÝ BÉZOUT, SƠ ĐỒ HORNER & HẰNG ĐẲNG THỨC GAUSS BẬC 3
  // ==========================================================================
  ECAP.g8_poly_bezout_horner = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đa thức <code>P(x)</code> chia cho <code>x − 1</code> dư <code>4</code> và chia cho <code>x − 3</code> dư <code>10</code>. Tìm giá trị đa thức dư bậc nhất <code>R(x) = ax + b</code> tại <code>x = 5</code>.',
    '👣 <b>Bước 1/4:</b> Theo <b>Định lý Bézout</b>, số dư khi chia <code>P(x)</code> cho <code>x − c</code> chính là <code>P(c)</code> ⇒ khóa chặt hai điểm neo <code>P(1) = 4</code> và <code>P(3) = 10</code>!',
    '🔎 <b>Bước 2/4:</b> Biểu diễn phép chia: <code>P(x) = (x − 1)(x − 3)·Q(x) + ax + b</code>. Tại <code>x = 1</code> và <code>x = 3</code>, cụm nhân tử <code>(x − 1)(x − 3)Q(x)</code> triệt tiêu bằng <code>0</code>!',
    '📐 <b>Bước 3/4:</b> Thay hai mốc vào <code>R(x)</code>: hệ <code>{a + b = 4 ; 3a + b = 10}</code> ⇒ trừ vế được <code>2a = 6 ⇒ a = 3, b = 1</code> ⇒ đường thẳng dư <code>R(x) = 3x + 1</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ngoại suy trên đường thẳng dư <code>R(x) = 3x + 1</code> tại <code>x = 5</code>: <code>R(5) = 3·5 + 1 =</code> <b>16</b>!'
  ];

  REG.g8_poly_bezout_horner = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-317a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📍 Thăm dò hoành độ <b id="v30-317a-lbl" class="readout-mono">x = 1</b></span>
          <input id="v30-317a-sl" type="range" min="0" max="10" value="2" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-317a-info"></div>
      </div>
    `;
    let st = 0, xv = 1;
    const svg = el.querySelector('#v30-317a-svg'), sl = el.querySelector('#v30-317a-sl');
    const sx = x => 38 + x * 36;
    const sy = y => 232 - y * 9.5;

    function render() {
      const rx = 3 * xv + 1;
      const px = (xv - 1) * (xv - 3) + rx;
      let curveD = '';
      for (let i = 0; i < 56; i++) {
        const u = i * 0.1;
        const pu = (u - 1) * (u - 3) + 3 * u + 1;
        if (pu > 19.5) continue;
        curveD += `${curveD ? 'L' : 'M'} ${sx(u).toFixed(1)} ${sy(pu).toFixed(1)} `;
      }
      let grid = '';
      for (let gx = 0; gx < 6; gx++) {
        grid += `<line x1="${sx(gx)}" y1="46" x2="${sx(gx)}" y2="232" stroke="var(--border)" stroke-width="0.8"/>`;
        grid += `<text x="${sx(gx)}" y="250" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">${gx}</text>`;
      }
      [4, 10, 16].forEach(gy => {
        grid += `<line x1="38" y1="${sy(gy)}" x2="242" y2="${sy(gy)}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="0.8"/>`;
        grid += `<text x="31" y="${sy(gy) + 3.5}" text-anchor="end" font-size="9.8" font-weight="800" fill="var(--muted)">${gy}</text>`;
      });

      const secant = st > 1
        ? `<line x1="${sx(0)}" y1="${sy(1)}" x2="${sx(5.3)}" y2="${sy(16.9)}" stroke="#0ea5e9" stroke-width="2.4"/>`
        : '';
      const probeY = Math.min(19.2, px);
      const probe = `
        <line x1="${sx(xv)}" y1="232" x2="${sx(xv)}" y2="${sy(rx)}" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.5"/>
        <circle cx="${sx(xv)}" cy="${sy(rx)}" r="5" fill="#7c3aed" stroke="var(--card)" stroke-width="1.5"/>
        ${px < 19.2 ? `<circle cx="${sx(xv)}" cy="${sy(probeY)}" r="3.6" fill="#d97706"/>` : ''}
      `;

      const card = renderInfoCard(
        'NỘI SUY ĐA THỨC DƯ R(x)',
        [
          { text: 'Bézout: P(1) = 4, P(3) = 10', fill: 'var(--fg)' },
          { text: st > 0 ? 'P(x) = (x−1)(x−3)Q(x) + ax + b' : 'Chia cho tích (x − 1)(x − 3)', fill: '#0ea5e9' },
          { text: st > 1 ? 'Hệ: a + b = 4 và 3a + b = 10' : 'Bậc dư deg(R) ≤ 1 ⇒ R(x)=ax+b', fill: 'var(--muted)' },
          { text: st > 2 ? 'Giải hệ: 2a = 6 ⇒ a = 3, b = 1' : 'Khử Q(x) tại hai nghiệm 1 và 3', fill: '#d97706' },
          { text: st > 2 ? 'Đa thức dư: R(x) = 3x + 1' : 'Đang dựng cát tuyến qua 2 mốc', fill: '#10b981' },
          { text: ` Thăm dò x = ${xv}: R(${xv}) = ${rx.toFixed(1).replace('.0', '')}`, fill: '#7c3aed' },
          { text: `(x−1)(x−3) = ${((xv - 1) * (xv - 3)).toFixed(1).replace('.0', '')}`, fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 Đáp số: R(5) = 3·5 + 1 = 16!' : 'Thay x = 5 vào R(x) = 3x + 1',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Định Lý Bézout &amp; Cát Tuyến Dư Bậc Nhất R(x) = 3x + 1</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${grid}
        <line x1="38" y1="232" x2="246" y2="232" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="38" y1="44" x2="38" y2="232" stroke="var(--fg)" stroke-width="1.3"/>
        <path d="${curveD}" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>
        ${secant}
        <circle cx="${sx(1)}" cy="${sy(4)}" r="5" fill="#10b981"/>
        <text x="${sx(1) + 8}" y="${sy(4) + 12}" font-size="10" font-weight="900" fill="#10b981">A(1,4)</text>
        <circle cx="${sx(3)}" cy="${sy(10)}" r="5" fill="#10b981"/>
        <text x="${sx(3) + 8}" y="${sy(10) + 12}" font-size="10" font-weight="900" fill="#10b981">B(3,10)</text>
        ${st > 3 ? `<circle cx="${sx(5)}" cy="${sy(16)}" r="6" fill="#e11d48"/><text x="${sx(5) - 8}" y="${sy(16) - 8}" text-anchor="end" font-size="10.4" font-weight="900" fill="#e11d48">R(5)=16</text>` : ''}
        ${probe}
        ${card}
      `;
      el.querySelector('#v30-317a-lbl').textContent = `x = ${xv} → R(${xv}) = ${rx.toFixed(1).replace('.0', '')}`;
      el.querySelector('#v30-317a-info').innerHTML = `Tại <code>x = ${xv}</code>: cụm <code>(x−1)(x−3) = ${((xv - 1) * (xv - 3)).toFixed(2).replace(/\.00$/, '')}</code>, giá trị đường thẳng dư <code>R(${xv}) = 3·(${xv}) + 1 =</code> <b>${rx.toFixed(1).replace('.0', '')}</b> • Đáp số <code>R(5) =</code> <b>16</b>.`;
    }

    sl.addEventListener('input', () => {
      xv = parseInt(sl.value, 10) * 0.5;
      if (st === 0) st = 2;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [2, 2, 6, 8, 10][s] || 2;
      sl.value = String(preset);
      xv = preset * 0.5;
      render();
    };
    render();
  };

  regVar('317-2', 'Sơ Đồ Horner Hạ Bậc Phương Trình Bậc Bốn x⁴ − 2x³ − 7x² + 8x + 12 = 0', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho phương trình bậc bốn <code>P(x) = x⁴ − 2x³ − 7x² + 8x + 12 = 0</code>. Cần tìm tổng bình phương tất cả các nghiệm của phương trình.',
    '👣 <b>Bước 1/4:</b> Nhẩm ước nguyên của hệ số tự do <code>12</code>: thử <code>x = −1</code> thấy tổng hệ số đan dấu <code>1 + 2 − 7 − 8 + 12 = 0</code> ⇒ <code>x = −1</code> là nghiệm #1!',
    '🔎 <b>Bước 2/4:</b> Chạy <b>Sơ đồ Horner</b> ("nhân ngang cộng chéo") với <code>x = −1</code>: dãy hệ số <code>[1, −2, −7, 8, 12]</code> hạ xuống bậc ba <code>[1, −3, −4, 12 | dư 0]</code>!',
    '📐 <b>Bước 3/4:</b> Tiếp tục Horner với <code>x = 2</code> được thương bậc hai <code>x² − x − 6 = (x − 3)(x + 2)</code> ⇒ đủ 4 nghiệm thực phân biệt <code>{−2, −1, 2, 3}</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng bình phương các nghiệm: <code>(−2)² + (−1)² + 2² + 3² = 4 + 1 + 4 + 9 =</code> <b>18</b> (khớp Viète <code>s₁² − 2s₂ = 4 − 2(−7) = 18</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-317b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧮 Thử nghiệm nguyên trong bảng Horner: <b id="v30-317b-lbl" class="readout-mono">c = −1</b></span>
          <input id="v30-317b-sl" type="range" min="0" max="4" value="1" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-317b-info"></div>
      </div>
    `;
    const cands = [-2, -1, 1, 2, 3];
    const coef = [1, -2, -7, 8, 12];
    let st = 0, idx = 1;
    const svg = el.querySelector('#v30-317b-svg'), sl = el.querySelector('#v30-317b-sl');

    function render() {
      const c = cands[idx];
      const b = [coef[0]];
      for (let i = 1; i < 5; i++) b.push(b[i - 1] * c + coef[i]);
      const isRoot = b[4] === 0;

      let cells = '';
      for (let i = 0; i < 5; i++) {
        const cx = 42 + i * 44;
        cells += `
          <rect x="${cx - 19}" y="60" width="38" height="28" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <text x="${cx}" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">${coef[i]}</text>
          <rect x="${cx - 19}" y="102" width="38" height="30" rx="5" fill="${i === 4 ? (isRoot ? 'rgba(16,185,129,0.18)' : 'rgba(225,29,72,0.16)') : 'var(--card)'}" stroke="${i === 4 ? (isRoot ? '#10b981' : '#e11d48') : '#0ea5e9'}"/>
          <text x="${cx}" y="121" text-anchor="middle" font-size="11" font-weight="900" fill="${i === 4 ? (isRoot ? '#10b981' : '#e11d48') : '#0ea5e9'}">${b[i]}</text>
        `;
      }

      const roots = [-2, -1, 2, 3];
      let axis = `<line x1="28" y1="206" x2="246" y2="206" stroke="var(--fg)" stroke-width="1.4"/>`;
      roots.forEach(r => {
        const rx = 128 + r * 30;
        const active = st > 2 || r === c;
        axis += `
          <circle cx="${rx}" cy="206" r="${r === c ? 6.5 : 5}" fill="${active ? '#10b981' : 'var(--card)'}" stroke="#10b981" stroke-width="2"/>
          <text x="${rx}" y="191" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">${r}</text>
          <text x="${rx}" y="228" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">${r * r}</text>
        `;
      });

      const card = renderInfoCard(
        'PHÂN TÍCH HORNER & TỔNG BÌNH PHƯƠNG',
        [
          { text: `Đang thử c = ${c}: số dư P(${c}) = ${b[4]}`, fill: isRoot ? '#10b981' : '#e11d48' },
          { text: isRoot ? `✓ c = ${c} là nghiệm chính xác!` : `✗ c = ${c} không phải nghiệm`, fill: isRoot ? '#10b981' : 'var(--muted)' },
          { text: st > 1 ? 'P(x) = (x+1)(x−2)(x² − x − 6)' : 'Bước 1: chia (x + 1) hạ bậc 3', fill: '#0ea5e9' },
          { text: st > 2 ? 'P(x) = (x+2)(x+1)(x−2)(x−3)' : 'Bước 2: chia (x − 2) hạ bậc 2', fill: 'var(--fg)' },
          { text: 'Bốn nghiệm thực: {−2, −1, 2, 3}', fill: '#7c3aed' },
          { text: 'Bình phương: 4 + 1 + 4 + 9 = 18', fill: '#d97706' },
          { text: 'Viète: 2² − 2·(−7) = 4 + 14 = 18', fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 Tổng bình phương = 18!' : 'Cộng các bình phương nghiệm',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Sơ Đồ Horner Hạ Bậc Bốn: x⁴ − 2x³ − 7x² + 8x + 12 = 0</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="51" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">BẢNG HORNER VỚI c = ${c} (Ô CUỐI = P(c))</text>
        ${cells}
        <text x="137" y="156" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">Trục nghiệm thực &amp; giá trị xᵢ² bên dưới:</text>
        ${axis}
        <text x="137" y="252" text-anchor="middle" font-size="10.5" font-weight="900" fill="#10b981">∑xᵢ² = 4 + 1 + 4 + 9 = 18</text>
        ${card}
      `;
      el.querySelector('#v30-317b-lbl').textContent = `c = ${c} (${isRoot ? 'Nghiệm ✓' : 'Dư ' + b[4]})`;
      el.querySelector('#v30-317b-info').innerHTML = `Dòng Horner tại <code>c = ${c}</code>: <code>[${b.join(', ')}]</code> ⇒ <code>P(${c}) = ${b[4]}</code> • 4 nghiệm <code>{−2, −1, 2, 3}</code> có tổng bình phương <b>18</b>.`;
    }

    sl.addEventListener('input', () => { idx = parseInt(sl.value, 10); if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [1, 1, 1, 3, 4][s] || 1;
      sl.value = String(idx);
      render();
    };
    render();
  });

  regVar('317-3', 'Hằng Đẳng Thức Gauss Bậc Ba: a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho ba số thực khác <code>0</code> thỏa mãn <code>a + b + c = 0</code>. Tính giá trị biểu thức vòng quanh <code>M = a²/(bc) + b²/(ca) + c²/(ab)</code>.',
    '👣 <b>Bước 1/4:</b> Quy đồng mẫu số chung <code>abc ≠ 0</code> (nhân cả tử và mẫu từng phân thức với <code>a, b, c</code>): <code>M = (a³ + b³ + c³) / (abc)</code>!',
    '🔎 <b>Bước 2/4:</b> Kích hoạt hằng đẳng thức bậc ba Gauss: <code>a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)</code>!',
    '📐 <b>Bước 3/4:</b> Vì giả thiết <code>a + b + c = 0</code> nên toàn bộ vế phải sụp đổ về <code>0</code> ⇒ rút gọn tuyệt đẹp <code>a³ + b³ + c³ = 3abc</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thay vào tử số với <code>abc ≠ 0</code>: <code>M = (3abc) / (abc) =</code> <b>3</b> (hằng số bất biến với mọi bộ <code>a + b + c = 0</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-317c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚖️ Chọn bộ thử <code>a + b + c = 0</code>: <b id="v30-317c-lbl" class="readout-mono">(1, 2, −3)</b></span>
          <input id="v30-317c-sl" type="range" min="0" max="3" value="0" class="ctrl-slider" style="max-width:180px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-317c-info"></div>
      </div>
    `;
    const triples = [[1, 2, -3], [2, 3, -5], [-1, 4, -3], [1, 3, -4]];
    let st = 0, idx = 0;
    const svg = el.querySelector('#v30-317c-svg'), sl = el.querySelector('#v30-317c-sl');

    function render() {
      const [a, b, c] = triples[idx];
      const a3 = a * a * a, b3 = b * b * b, c3 = c * c * c;
      const sum3 = a3 + b3 + c3, p3 = 3 * a * b * c;
      const scale = 72 / Math.max(Math.abs(c3), Math.abs(p3));

      const bars = [
        { lbl: 'a³', val: a3, x: 46, col: '#0ea5e9' },
        { lbl: 'b³', val: b3, x: 96, col: '#10b981' },
        { lbl: 'c³', val: c3, x: 146, col: '#e11d48' },
        { lbl: '3abc', val: p3, x: 206, col: '#7c3aed' }
      ];
      let barSvg = `<line x1="26" y1="138" x2="246" y2="138" stroke="var(--fg)" stroke-width="1.3"/>`;
      bars.forEach(item => {
        const h = Math.max(4, Math.abs(item.val) * scale);
        const yTop = item.val > 0 ? 138 - h : 138;
        barSvg += `
          <rect x="${item.x - 15}" y="${yTop}" width="30" height="${h}" rx="4" fill="${item.col}" opacity="0.78"/>
          <text x="${item.x}" y="58" text-anchor="middle" font-size="10.2" font-weight="900" fill="${item.col}">${item.lbl}</text>
          <text x="${item.x}" y="232" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">${item.val}</text>
        `;
      });

      const card = renderInfoCard(
        'HẰNG ĐẲNG THỨC BẬC BA GAUSS',
        [
          { text: `Bộ thử: (${a}) + (${b}) + (${c}) = 0`, fill: 'var(--fg)' },
          { text: st > 0 ? 'Quy đồng: M = (a³ + b³ + c³)/(abc)' : 'M = a²/(bc) + b²/(ca) + c²/(ab)', fill: '#0ea5e9' },
          { text: st > 1 ? 'a³+b³+c³ − 3abc = (a+b+c)·Q' : 'Dùng nhân tử tổng (a + b + c)', fill: 'var(--muted)' },
          { text: st > 2 ? 'Vì a + b + c = 0 ⇒ a³+b³+c³ = 3abc' : 'Khử toàn bộ vế phải về 0', fill: '#10b981' },
          { text: `a³ + b³ + c³ = ${a3} + ${b3} + (${c3}) = ${sum3}`, fill: '#d97706' },
          { text: `3abc = 3·(${a})·(${b})·(${c}) = ${p3}`, fill: '#7c3aed' },
          { text: `Tỉ số M = (${sum3}) / (${a * b * c}) = 3`, fill: '#10b981' }
        ],
        st > 3 ? '🎯 Giá trị bất biến M = 3!' : 'Chia tử số 3abc cho mẫu abc',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tổng Bằng 0 &amp; Đẳng Thức Gauss: (a³ + b³ + c³)/(abc) = 3</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${barSvg}
        <text x="137" y="253" text-anchor="middle" font-size="10.4" font-weight="900" fill="#10b981">a³ + b³ + c³ = ${sum3} = 3abc</text>
        ${card}
      `;
      el.querySelector('#v30-317c-lbl').textContent = `(${a}, ${b}, ${c})`;
      el.querySelector('#v30-317c-info').innerHTML = `Với <code>(a,b,c) = (${a}, ${b}, ${c})</code>: <code>a³ + b³ + c³ = ${sum3}</code> khớp khít <code>3abc = ${p3}</code> ⇒ <code>M = ${sum3} / (${a * b * c}) =</code> <b>3</b>!`;
    }

    sl.addEventListener('input', () => { idx = parseInt(sl.value, 10); if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 0, 1, 2, 0][s] || 0;
      sl.value = String(idx);
      render();
    };
    render();
  });

  regVar('317-4', 'Chia Hết Đa Thức Cho x² − 3x + 2: Chốt Tức Thì a + b = 2 Tại x = 1', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm tổng <code>a + b</code> biết đa thức bậc bốn <code>P(x) = x⁴ − 3x³ + ax + b</code> chia hết hoàn toàn cho <code>x² − 3x + 2</code>.',
    '👣 <b>Bước 1/4:</b> Phân tích đa thức chia thành nhân tử bậc nhất: <code>x² − 3x + 2 = (x − 1)(x − 2)</code> (có hai nghiệm đơn <code>x = 1</code> và <code>x = 2</code>)!',
    '🔎 <b>Bước 2/4:</b> Theo Định lý Bézout, <code>P(x) ⋮ (x − 1)(x − 2)</code> khi và chỉ khi <code>P(1) = 0</code> và <code>P(2) = 0</code> đồng thời!',
    '📐 <b>Bước 3/4:</b> Cú chốt 3 giây tại <code>x = 1</code>: <code>P(1) = 1⁴ − 3·1³ + a·1 + b = −2 + a + b = 0</code> ⇒ bật ra ngay <code>a + b = 2</code> không cần giải rời từng ẩn!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kiểm chứng thêm <code>P(2) = −8 + 2a + b = 0 ⇒ (a, b) = (6, −4)</code> nên <code>P(x) = (x² − 3x + 2)(x² − 2)</code> và <code>a + b =</code> <b>2</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-317d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔍 Kiểm tra giá trị đa thức tại <b id="v30-317d-lbl" class="readout-mono">x = 1</b></span>
          <input id="v30-317d-sl" type="range" min="0" max="6" value="2" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-317d-info"></div>
      </div>
    `;
    let st = 0, xv = 1;
    const svg = el.querySelector('#v30-317d-svg'), sl = el.querySelector('#v30-317d-sl');
    const sx = x => 36 + (x + 0.5) * 58;
    const sy = y => 154 - y * 13;

    function render() {
      let pathD = '';
      for (let i = 0; i < 65; i++) {
        const u = -0.3 + i * 0.05;
        const val = Math.pow(u, 4) - 3 * Math.pow(u, 3) + 6 * u - 4;
        if (val > 7.5 || val < -6.5) continue;
        pathD += `${pathD ? 'L' : 'M'} ${sx(u).toFixed(1)} ${sy(val).toFixed(1)} `;
      }
      const pv = Math.pow(xv, 4) - 3 * Math.pow(xv, 3) + 6 * xv - 4;

      const card = renderInfoCard(
        'ĐIỀU KIỆN CHIA HẾT BÉZOUT KÉP',
        [
          { text: 'Số chia: x² − 3x + 2 = (x−1)(x−2)', fill: '#0ea5e9' },
          { text: st > 1 ? 'Chia hết ⇔ P(1) = 0 và P(2) = 0' : 'Hai nghiệm kiểm tra: x = 1, x = 2', fill: 'var(--fg)' },
          { text: st > 2 ? 'P(1) = 1 − 3 + a + b = 0' : 'Thay x = 1 xuất hiện đúng a + b', fill: '#10b981' },
          { text: st > 2 ? '⇒ Chốt nhanh: a + b = 2!' : 'Hệ số a, b đi cùng hệ số 1', fill: '#10b981' },
          { text: st > 3 ? 'P(2) = −8 + 2a + b = 0 ⇒ a=6, b=−4' : 'Đối chiếu thêm mốc x = 2', fill: '#d97706' },
          { text: `Thăm dò x = ${xv}: P(${xv}) = ${pv.toFixed(2).replace(/\.00$/, '')}`, fill: '#7c3aed' },
          { text: 'Thương: P(x) = (x²−3x+2)(x²−2)', fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 Tổng hệ số: a + b = 2!' : 'Từ P(1) = 0 suy ra ngay a + b',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Chia Hết Cho (x − 1)(x − 2): Khóa Nghiệm P(1) = P(2) = 0</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <line x1="26" y1="${sy(0)}" x2="246" y2="${sy(0)}" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="${sx(0)}" y1="46" x2="${sx(0)}" y2="244" stroke="var(--border-bright)" stroke-width="1.2"/>
        <path d="${pathD}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>
        <circle cx="${sx(1)}" cy="${sy(0)}" r="5.5" fill="#10b981"/>
        <text x="${sx(1)}" y="${sy(0) - 11}" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">x=1</text>
        <circle cx="${sx(2)}" cy="${sy(0)}" r="5.5" fill="#10b981"/>
        <text x="${sx(2)}" y="${sy(0) - 11}" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">x=2</text>
        <circle cx="${sx(xv)}" cy="${sy(Math.max(-6, Math.min(7, pv)))}" r="5" fill="#e11d48"/>
        <text x="137" y="252" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">P(1) = −2 + a + b = 0 ⇒ a + b = 2</text>
        ${card}
      `;
      el.querySelector('#v30-317d-lbl').textContent = `x = ${xv} → P(${xv}) = ${pv.toFixed(2).replace(/\.00$/, '')}`;
      el.querySelector('#v30-317d-info').innerHTML = `Thay <code>x = 1</code> vào <code>P(x)</code>: <code>1 − 3 + a + b = 0 ⇒ a + b =</code> <b>2</b> (với nghiệm đầy đủ <code>a = 6, b = −4</code>).`;
    }

    sl.addEventListener('input', () => { xv = parseInt(sl.value, 10) * 0.5; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [2, 2, 2, 4, 2][s] || 2;
      sl.value = String(preset);
      xv = preset * 0.5;
      render();
    };
    render();
  });

  // ==========================================================================
  // 318-1..4: PHƯƠNG TRÌNH ĐỐI XỨNG BẬC CAO, 4 NHÂN TỬ & BẪY ĐKXĐ PHÂN THỨC
  // ==========================================================================
  ECAP.g8_sym_poly_rational_eq = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tính tổng các nghiệm thực <b>PHÂN BIỆT</b> của phương trình hồi quy đối xứng <code>x⁴ − 5x³ + 8x² − 5x + 1 = 0</code>.',
    '👣 <b>Bước 1/4:</b> Kiểm tra <code>x = 0</code> không là nghiệm; chia cả hai vế cho <code>x² ≠ 0</code> để gom cặp đối xứng: <code>(x² + 1/x²) − 5(x + 1/x) + 8 = 0</code>!',
    '🔎 <b>Bước 2/4:</b> Đặt <code>t = x + 1/x</code> (<code>|t| ≥ 2</code>) ⇒ <code>x² + 1/x² = t² − 2</code>. Phương trình hạ bậc về <code>t² − 5t + 6 = 0 ⇔ (t − 2)(t − 3) = 0</code>!',
    '📐 <b>Bước 3/4:</b> Tách 2 nhánh: <code>t = 2 ⇒ (x − 1)² = 0</code> cho <b>nghiệm kép</b> <code>x = 1</code>; còn <code>t = 3 ⇒ x² − 3x + 1 = 0</code> (<code>Δ = 5 &gt; 0</code>) cho 2 nghiệm phân biệt tổng bằng <code>3</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cảnh giác bẫy Viète (<code>5</code> cộng trùng nghiệm kép <code>x = 1</code> hai lần!): tổng 3 nghiệm thực <b>PHÂN BIỆT</b> là <code>1 + 3 =</code> <b>4</b>!'
  ];

  REG.g8_sym_poly_rational_eq = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-318a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌿 Nhánh ẩn phụ <code>t = x + 1/x</code>: <b id="v30-318a-lbl" class="readout-mono">Cả 2 nhánh (t = 2 &amp; t = 3)</b></span>
          <button type="button" id="v30-318a-btn" class="btn btn-primary stepper-btn">🔄 Chuyển nhánh khảo sát</button>
        </div>
        <div class="readout-box readout-mono" id="v30-318a-info"></div>
      </div>
    `;
    let st = 0, mode = 0;
    const svg = el.querySelector('#v30-318a-svg');

    function render() {
      const cfs = ['1', '−5', '8', '−5', '1'];
      let coefBoxes = '';
      cfs.forEach((v, i) => {
        const cx = 42 + i * 47;
        const col = (i === 0 || i === 4) ? '#0ea5e9' : ((i === 1 || i === 3) ? '#d97706' : '#7c3aed');
        coefBoxes += `
          <rect x="${cx - 17}" y="58" width="34" height="26" rx="5" fill="var(--card)" stroke="${col}" stroke-width="1.6"/>
          <text x="${cx}" y="75" text-anchor="middle" font-size="10.8" font-weight="900" fill="${col}">${v}</text>
        `;
      });

      const hi2 = mode === 0 || mode === 1;
      const hi3 = mode === 0 || mode === 2;

      const card = renderInfoCard(
        'THÁP ĐẶT ẨN PHỤ t = x + 1/x',
        [
          { text: 'Chia x²: (x² + 1/x²) − 5(x + 1/x) + 8 = 0', fill: 'var(--fg)' },
          { text: st > 1 ? 'Thế x²+1/x² = t²−2 ⇒ t²−5t+6 = 0' : 'Hạ bậc 4 xuống bậc 2 theo t', fill: '#0ea5e9' },
          { text: 'Nhánh t = 2: (x−1)² = 0 ⇒ x = 1 (kép)', fill: hi2 ? '#d97706' : 'var(--muted)' },
          { text: 'Nhánh t = 3: x²−3x+1 = 0 (Δ = 5 > 0)', fill: hi3 ? '#10b981' : 'var(--muted)' },
          { text: 'Hai nghiệm nhánh t=3: (3 ± √5)/2', fill: '#10b981' },
          { text: '⚠ Bẫy Viète bậc 4: 1 + 1 + 3 = 5 (SAI)', fill: '#e11d48' },
          { text: '✓ Cộng nghiệm PHÂN BIỆT: 1 + 3 = 4', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Tổng nghiệm phân biệt = 4!' : 'Lọc nghiệm kép x = 1 đúng 1 lần',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Phương Trình Đối Xứng Bậc 4 &amp; Bẫy Nghiệm Kép x = 1</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <path d="M 42 56 Q 136 36 230 56" fill="none" stroke="#0ea5e9" stroke-width="1.4" stroke-dasharray="3 2"/>
        <path d="M 89 86 Q 136 102 183 86" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2"/>
        ${coefBoxes}
        <rect x="66" y="108" width="142" height="28" rx="6" fill="var(--card)" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="137" y="126" text-anchor="middle" font-size="10.6" font-weight="900" fill="#7c3aed">(t − 2)(t − 3) = 0</text>
        <line x1="105" y1="136" x2="72" y2="160" stroke="#d97706" stroke-width="1.6"/>
        <line x1="168" y1="136" x2="200" y2="160" stroke="#10b981" stroke-width="1.6"/>
        <rect x="22" y="160" width="104" height="58" rx="7" fill="${hi2 ? 'rgba(217,119,6,0.16)' : 'var(--card)'}" stroke="#d97706"/>
        <text x="74" y="180" text-anchor="middle" font-size="10.2" font-weight="900" fill="#d97706">t = 2 (Kép)</text>
        <text x="74" y="203" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">x = 1 (1 nghiệm)</text>
        <rect x="138" y="160" width="112" height="58" rx="7" fill="${hi3 ? 'rgba(16,185,129,0.16)' : 'var(--card)'}" stroke="#10b981"/>
        <text x="194" y="180" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">t = 3 (2 nghiệm)</text>
        <text x="194" y="203" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">x₁ + x₂ = 3</text>
        <text x="137" y="246" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Tổng 3 nghiệm phân biệt: 1 + 3 = 4</text>
        ${card}
      `;
      const lbls = ['Cả 2 nhánh (t = 2 & t = 3)', 'Nhánh t = 2 → x = 1 (nghiệm kép)', 'Nhánh t = 3 → x₁ + x₂ = 3'];
      el.querySelector('#v30-318a-lbl').textContent = lbls[mode];
      el.querySelector('#v30-318a-info').innerHTML = `Ba nghiệm thực phân biệt là <code>x = 1</code>, <code>(3−√5)/2 ≈ 0.382</code> và <code>(3+√5)/2 ≈ 2.618</code> ⇒ Tổng đúng bằng <code>1 + 3 =</code> <b>4</b>.`;
    }

    el.querySelector('#v30-318a-btn').addEventListener('click', () => {
      mode = (mode + 1) % 3;
      if (st === 0) st = 3;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mode = [0, 0, 0, 1, 0][s] || 0;
      render();
    };
    render();
  };

  regVar('318-2', 'Ghép Cặp Cân Xứng 4 Nhân Tử: (x+1)(x+2)(x+3)(x+4) = 24', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm tổng bình phương tất cả các <b>nghiệm thực</b> của phương trình <code>(x + 1)(x + 2)(x + 3)(x + 4) = 24</code>.',
    '👣 <b>Bước 1/4:</b> Ghép cặp đầu–cuối và cặp giữa có cùng tổng hằng số <code>1 + 4 = 2 + 3 = 5</code>: <code>[(x+1)(x+4)] · [(x+2)(x+3)] = 24</code>!',
    '🔎 <b>Bước 2/4:</b> Khai triển hai cụm bậc hai đồng dạng: <code>(x² + 5x + 4)(x² + 5x + 6) = 24</code>. Đặt tâm đối xứng <code>t = x² + 5x + 5</code>!',
    '📐 <b>Bước 3/4:</b> Phương trình trở thành hiệu hai bình phương <code>(t − 1)(t + 1) = 24 ⇔ t² = 25 ⇒ t = 5</code> hoặc <code>t = −5</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhánh <code>t = −5 ⇒ x² + 5x + 10 = 0</code> vô nghiệm thực (<code>Δ = −15 &lt; 0</code>); nhánh <code>t = 5 ⇒ x(x + 5) = 0</code> cho <code>{0, −5}</code> ⇒ <code>0² + (−5)² =</code> <b>25</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-318b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧪 Thử giá trị <code>x</code> trên tích 4 nhân tử: <b id="v30-318b-lbl" class="readout-mono">x = 0</b></span>
          <input id="v30-318b-sl" type="range" min="-5" max="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-318b-info"></div>
      </div>
    `;
    let st = 0, xv = 0;
    const svg = el.querySelector('#v30-318b-svg'), sl = el.querySelector('#v30-318b-sl');

    function render() {
      const prod = (xv + 1) * (xv + 2) * (xv + 3) * (xv + 4);
      const tVal = xv * xv + 5 * xv + 5;
      const tags = ['x+1', 'x+2', 'x+3', 'x+4'];
      let boxes = '';
      tags.forEach((tg, i) => {
        const cx = 44 + i * 58;
        const col = (i === 0 || i === 3) ? '#0ea5e9' : '#d97706';
        boxes += `
          <rect x="${cx - 23}" y="66" width="46" height="28" rx="6" fill="var(--card)" stroke="${col}" stroke-width="1.7"/>
          <text x="${cx}" y="84" text-anchor="middle" font-size="10.8" font-weight="900" fill="${col}">${tg}</text>
        `;
      });

      const card = renderInfoCard(
        'GHÉP CẶP ĐỐI XỨNG & LỌC Δ < 0',
        [
          { text: 'Ghép (1+4 = 2+3 = 5):', fill: 'var(--muted)' },
          { text: '(x² + 5x + 4)(x² + 5x + 6) = 24', fill: '#0ea5e9' },
          { text: st > 1 ? 'Đặt t = x² + 5x + 5 ⇒ t² − 1 = 24' : 'Lấy trung bình cộng hai cụm bậc 2', fill: '#7c3aed' },
          { text: st > 2 ? 't = 5 ⇒ x² + 5x = 0 ⇒ x ∈ {0, −5}' : 'Giải t² = 25 được t = ±5', fill: '#10b981' },
          { text: st > 2 ? 't = −5 ⇒ x²+5x+10 = 0 (Δ = −15 < 0)' : 'Kiểm tra biệt thức Δ từng nhánh', fill: '#e11d48' },
          { text: `Thử x = ${xv}: tích = ${prod} (t = ${tVal})`, fill: prod === 24 ? '#10b981' : '#d97706' },
          { text: 'Chỉ có 2 nghiệm thực: 0 và −5', fill: 'var(--fg)' }
        ],
        st > 3 ? '🎯 0² + (−5)² = 25!' : 'Loại nhánh Δ < 0, cộng bình phương',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cầu Vồng Ghép 4 Nhân Tử: (x+1)(x+4) · (x+2)(x+3) = 24</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <path d="M 44 64 Q 131 38 218 64" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>
        <path d="M 102 96 Q 131 116 160 96" fill="none" stroke="#d97706" stroke-width="1.8"/>
        ${boxes}
        <rect x="30" y="132" width="214" height="32" rx="7" fill="var(--card)" stroke="#7c3aed"/>
        <text x="137" y="152" text-anchor="middle" font-size="10.8" font-weight="900" fill="#7c3aed">(t − 1)(t + 1) = 24 ⇔ t = ±5</text>
        <rect x="24" y="180" width="106" height="58" rx="7" fill="rgba(16,185,129,0.16)" stroke="#10b981"/>
        <text x="77" y="200" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">t = 5 (Δ = 25)</text>
        <text x="77" y="223" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">x = 0 ; x = −5</text>
        <rect x="140" y="180" width="108" height="58" rx="7" fill="rgba(225,29,72,0.14)" stroke="#e11d48"/>
        <text x="194" y="200" text-anchor="middle" font-size="10.2" font-weight="900" fill="#e11d48">t = −5 (Δ = −15)</text>
        <text x="194" y="223" text-anchor="middle" font-size="10.2" font-weight="800" fill="#e11d48">Vô nghiệm thực</text>
        ${card}
      `;
      el.querySelector('#v30-318b-lbl').textContent = `x = ${xv} → Tích = ${prod}`;
      el.querySelector('#v30-318b-info').innerHTML = `Tại <code>x = ${xv}</code>: <code>(${xv + 1})(${xv + 2})(${xv + 3})(${xv + 4}) = ${prod}</code> ${prod === 24 ? '<b>(NGHIỆM THỰC ✓)</b>' : ''} • Tổng bình phương nghiệm thực: <code>0² + (−5)² =</code> <b>25</b>.`;
    }

    sl.addEventListener('input', () => { xv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [-2, -2, -2, -5, 0][s] ?? 0;
      sl.value = String(xv);
      render();
    };
    render();
  });

  regVar('318-3', 'Bẫy Nghiệm Ngoại Lai Vi Phạm ĐKXĐ: x/(x−2) − 8/(x²−4) = 5/(x+2)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giải phương trình phân thức đại số <code>x/(x − 2) − 8/(x² − 4) = 5/(x + 2)</code>.',
    '👣 <b>Bước 1/4:</b> Chốt <b>Điều kiện xác định (ĐKXĐ)</b> trước tiên: mẫu chung <code>x² − 4 = (x − 2)(x + 2) ≠ 0 ⇔ x ≠ 2</code> và <code>x ≠ −2</code>!',
    '🔎 <b>Bước 2/4:</b> Quy đồng và khử mẫu trên miền ĐKXĐ: <code>x(x + 2) − 8 = 5(x − 2) ⇔ x² + 2x − 8 = 5x − 10</code>!',
    '📐 <b>Bước 3/4:</b> Thu gọn phương trình hệ quả: <code>x² − 3x + 2 = 0 ⇔ (x − 1)(x − 2) = 0</code> cho hai ứng viên <code>x = 1</code> và <code>x = 2</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đối chiếu cổng ĐKXĐ: ứng viên <code>x = 2</code> làm mẫu <code>x − 2 = 0</code> (<b>nghiệm ngoại lai — LOẠI!</b>) ⇒ Chỉ còn nghiệm duy nhất <b>x = 1</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-318c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚧 Kiểm tra chốt chặn ĐKXĐ tại <b id="v30-318c-lbl" class="readout-mono">x = 1</b></span>
          <input id="v30-318c-sl" type="range" min="-2" max="3" value="1" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-318c-info"></div>
      </div>
    `;
    let st = 0, xv = 1;
    const svg = el.querySelector('#v30-318c-svg'), sl = el.querySelector('#v30-318c-sl');

    function render() {
      const pole = xv === 2 || xv === -2;
      const lhs = pole ? 'CHIA 0!' : (xv / (xv - 2) - 8 / (xv * xv - 4)).toFixed(2);
      const rhs = pole ? 'CẤM!' : (5 / (xv + 2)).toFixed(2);
      const sx = x => 62 + (x + 2) * 34;

      let ticks = `<line x1="28" y1="138" x2="246" y2="138" stroke="var(--fg)" stroke-width="1.5"/>`;
      for (let k = -2; k < 4; k++) {
        const tx = sx(k);
        const isPole = k === -2 || k === 2;
        const isSol = k === 1;
        const col = isPole ? '#e11d48' : (isSol ? '#10b981' : 'var(--muted)');
        ticks += `
          <circle cx="${tx}" cy="138" r="${isPole || isSol ? 7 : 4}" fill="${isPole ? 'var(--card)' : col}" stroke="${col}" stroke-width="2.2"/>
          <text x="${tx}" y="164" text-anchor="middle" font-size="10.4" font-weight="900" fill="${col}">${k}</text>
        `;
      }

      const card = renderInfoCard(
        'BỘ LỌC ĐKXĐ & NGHIỆM NGOẠI LAI',
        [
          { text: 'ĐKXĐ: x² − 4 ≠ 0 ⇔ x ≠ ±2', fill: '#e11d48' },
          { text: st > 1 ? 'Khử mẫu: x(x + 2) − 8 = 5(x − 2)' : 'Mẫu thức chung: (x − 2)(x + 2)', fill: '#0ea5e9' },
          { text: st > 2 ? 'Thu gọn: x² − 3x + 2 = 0' : 'Khai triển x² + 2x − 8 = 5x − 10', fill: 'var(--fg)' },
          { text: st > 2 ? 'Ứng viên: x = 1 hoặc x = 2' : 'Phân tích nhân tử (x−1)(x−2) = 0', fill: '#7c3aed' },
          { text: '✗ x = 2 vi phạm ĐKXĐ (ngoại lai!)', fill: '#e11d48' },
          { text: '✓ x = 1 thỏa mãn: VT = VP = 5/3', fill: '#10b981' },
          { text: `Đang thử x = ${xv}: VT=${lhs} | VP=${rhs}`, fill: pole ? '#e11d48' : '#d97706' }
        ],
        st > 3 ? '🎯 Nghiệm duy nhất: x = 1!' : 'Loại nghiệm ngoại lai x = 2',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Phương Trình Phân Thức &amp; Cổng Gác ĐKXĐ (x ≠ ±2)</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="58" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">TRỤC SỐ ĐKXĐ (VÒNG ĐỎ RỖNG = CỰC CẤM)</text>
        <text x="${sx(-2)}" y="112" text-anchor="middle" font-size="10" font-weight="900" fill="#e11d48">CẤM</text>
        <text x="${sx(1)}" y="112" text-anchor="middle" font-size="10" font-weight="900" fill="#10b981">NHẬN</text>
        <text x="${sx(2)}" y="112" text-anchor="middle" font-size="10" font-weight="900" fill="#e11d48">LOẠI!</text>
        ${ticks}
        <circle cx="${sx(xv)}" cy="138" r="10.5" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="26" y="186" width="222" height="60" rx="8" fill="var(--card)" stroke="var(--border)"/>
        <text x="137" y="208" text-anchor="middle" font-size="10.4" font-weight="800" fill="var(--fg)">x = ${xv} ⇒ Mẫu x²−4 = ${xv * xv - 4}</text>
        <text x="137" y="232" text-anchor="middle" font-size="10.6" font-weight="900" fill="${pole ? '#e11d48' : (xv === 1 ? '#10b981' : 'var(--muted)')}">${pole ? '⛔ MẪU BẰNG 0 — VÔ NGHĨA!' : (xv === 1 ? '✓ VT = 5/3 = VP (NGHIỆM ĐÚNG)' : 'VT ≠ VP (Không là nghiệm)')}</text>
        ${card}
      `;
      el.querySelector('#v30-318c-lbl').textContent = `x = ${xv} (${pole ? 'Vi phạm ĐKXĐ!' : (xv === 1 ? 'Nghiệm ✓' : 'Loại')})`;
      el.querySelector('#v30-318c-info').innerHTML = `Phương trình hệ quả <code>(x−1)(x−2) = 0</code> sinh ra <code>x = 2</code> trúng cực cấm <code>x ≠ 2</code> ⇒ Loại <code>2</code>, nghiệm thực duy nhất là <b>1</b>.`;
    }

    sl.addEventListener('input', () => { xv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [0, -2, 0, 2, 1][s] ?? 1;
      sl.value = String(xv);
      render();
    };
    render();
  });

  regVar('318-4', 'Biện Luận Tham Số m Để Phương Trình (mx − 4)/(x − 2) = 3 Vô Nghiệm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm tổng tất cả các giá trị tham số <code>m</code> để phương trình phân thức <code>(m·x − 4) / (x − 2) = 3</code> <b>vô nghiệm</b>.',
    '👣 <b>Bước 1/4:</b> Đặt ĐKXĐ <code>x ≠ 2</code>. Nhân chéo đưa về phương trình bậc nhất chứa tham số: <code>mx − 4 = 3(x − 2) ⇔ (m − 3)x = −2</code> (*).',
    '🔎 <b>Bước 2/4:</b> <b>Cơ chế vô nghiệm #1</b> — Bản thân phương trình bậc nhất (*) vô nghiệm khi hệ số <code>m − 3 = 0 ⇔ m = 3</code> (khi đó <code>0·x = −2</code>, vô lý!).',
    '📐 <b>Bước 3/4:</b> <b>Cơ chế vô nghiệm #2</b> — (*) có nghiệm duy nhất nhưng nghiệm đó rơi đúng vào điểm cấm <code>x = 2</code>: thay <code>x = 2</code> vào (*) được <code>2(m − 3) = −2 ⇔ m = 2</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hợp cả hai cơ chế cho tập giá trị <code>m ∈ {3 ; 2}</code> ⇒ Tổng các giá trị của <code>m</code> là <code>3 + 2 =</code> <b>5</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-318d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎛️ Điều chỉnh tham số <b id="v30-318d-lbl" class="readout-mono">m = 2</b></span>
          <input id="v30-318d-sl" type="range" min="0" max="5" value="2" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-318d-info"></div>
      </div>
    `;
    let st = 0, mv = 2;
    const svg = el.querySelector('#v30-318d-svg'), sl = el.querySelector('#v30-318d-sl');

    function render() {
      const noSol1 = mv === 3;
      const noSol2 = mv === 2;
      const xRoot = noSol1 ? null : -2 / (mv - 3);
      let boxes = '';
      for (let m = 0; m < 6; m++) {
        const cx = 42 + m * 38;
        const bad = m === 2 || m === 3;
        const sel = m === mv;
        boxes += `
          <rect x="${cx - 15}" y="70" width="30" height="32" rx="6" fill="${bad ? 'rgba(225,29,72,0.18)' : 'var(--card)'}" stroke="${sel ? '#7c3aed' : (bad ? '#e11d48' : 'var(--border)')}" stroke-width="${sel ? 2.4 : 1.3}"/>
          <text x="${cx}" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="${bad ? '#e11d48' : 'var(--fg)'}">${m}</text>
        `;
      }

      const statusTxt = noSol1
        ? '0·x = −2 (Song song / Vô nghiệm #1!)'
        : (noSol2 ? 'Nghiệm x = 2 trúng lỗ ĐKXĐ (Vô nghiệm #2!)' : `Có nghiệm hợp lệ x = ${xRoot.toFixed(2).replace(/\.00$/, '')} ≠ 2`);

      const card = renderInfoCard(
        'HAI CƠ CHẾ GÂY VÔ NGHIỆM',
        [
          { text: 'ĐKXĐ: x ≠ 2 • PT (*): (m−3)x = −2', fill: 'var(--fg)' },
          { text: 'TH1: Hệ số góc m − 3 = 0 ⇔ m = 3', fill: '#e11d48' },
          { text: '⇒ 0·x = −2 (PT (*) tự vô nghiệm)', fill: 'var(--muted)' },
          { text: 'TH2: Nghiệm (*) trùng cực cấm x = 2', fill: '#d97706' },
          { text: '⇒ (m − 3)·2 = −2 ⇔ m − 3 = −1 ⇔ m = 2', fill: '#d97706' },
          { text: `Đang thử m = ${mv}: (${mv - 3})x = −2`, fill: '#7c3aed' },
          { text: 'Tập m vô nghiệm: {2, 3}', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Tổng: 3 + 2 = 5!' : 'Cộng đủ cả 2 trường hợp m = 3 và m = 2',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Biện Luận Tham Số m &amp; Bẫy Nghiệm Trùng Điểm Cấm x = 2</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="56" text-anchor="middle" font-size="10.1" font-weight="900" fill="#d97706">QUÉT m ∈ {0..5} (ĐỎ: VÔ NGHIỆM)</text>
        ${boxes}
        <rect x="24" y="122" width="226" height="122" rx="8" fill="var(--card)" stroke="var(--border)"/>
        <text x="137" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">Khi m = ${mv}: (${mv} − 3)x = −2</text>
        <text x="137" y="174" text-anchor="middle" font-size="10.3" font-weight="800" fill="${noSol1 || noSol2 ? '#e11d48' : '#10b981'}">${statusTxt}</text>
        <text x="137" y="202" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">Quên TH2 (m = 2) là lỗi mất điểm phổ biến!</text>
        <text x="137" y="228" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">∑m = 3 + 2 = 5</text>
        ${card}
      `;
      el.querySelector('#v30-318d-lbl').textContent = `m = ${mv} (${noSol1 || noSol2 ? 'VÔ NGHIỆM ✓' : 'Có nghiệm'})`;
      el.querySelector('#v30-318d-info').innerHTML = `Cơ chế #1 cho <code>m = 3</code> (<code>0x = −2</code>); Cơ chế #2 (nghiệm rơi vào lỗ cấm <code>x = 2</code>) cho <code>m = 2</code> ⇒ Tổng <code>3 + 2 =</code> <b>5</b>.`;
    }

    sl.addEventListener('input', () => { mv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mv = [1, 1, 3, 2, 2][s] ?? 2;
      sl.value = String(mv);
      render();
    };
    render();
  });

  // ==========================================================================
  // 319-1..4: HÀM SỐ BẬC NHẤT y = ax + b, ĐIỂM CỐ ĐỊNH & HÌNH HỌC TỌA ĐỘ OXY
  // ==========================================================================
  ECAP.g8_linear_coord_oxy = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên mặt phẳng tọa độ <code>Oxy</code>, đường thẳng <code>(d): y = −(3/4)x + 6</code> cắt trục <code>Ox</code> tại <code>A</code> và trục <code>Oy</code> tại <code>B</code>. Tính diện tích <code>△OAB</code>.',
    '👣 <b>Bước 1/4:</b> Tìm giao điểm với trục tung <code>Oy</code>: cho <code>x = 0 ⇒ y = 6</code> ⇒ đỉnh <code>B(0, 6)</code>, độ dài cạnh góc vuông <code>OB = |6| = 6</code>!',
    '🔎 <b>Bước 2/4:</b> Tìm giao điểm với trục hoành <code>Ox</code>: cho <code>y = 0 ⇒ −(3/4)x + 6 = 0 ⇒ x = 8</code> ⇒ đỉnh <code>A(8, 0)</code>, độ dài cạnh góc vuông <code>OA = |8| = 8</code>!',
    '📐 <b>Bước 3/4:</b> Vì hai trục tọa độ vuông góc tại gốc <code>O(0, 0)</code> nên <code>△OAB</code> vuông tại <code>O</code> (bộ ba Pythagoras <code>6 – 8 – 10</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích tam giác vuông <code>S<sub>OAB</sub> = (1/2) · OA · OB = (1/2) · 8 · 6 =</code> <b>24</b> (đơn vị diện tích)!'
  ];

  REG.g8_linear_coord_oxy = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-319a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Trượt điểm <code>M(x, y)</code> dọc đường thẳng <code>(d)</code>: <b id="v30-319a-lbl" class="readout-mono">x = 4, y = 3</b></span>
          <input id="v30-319a-sl" type="range" min="0" max="8" value="4" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-319a-info"></div>
      </div>
    `;
    let st = 0, xv = 4;
    const svg = el.querySelector('#v30-319a-svg'), sl = el.querySelector('#v30-319a-sl');
    const sx = x => 42 + x * 22;
    const sy = y => 228 - y * 23;

    function render() {
      const yv = -0.75 * xv + 6;
      let grid = '';
      for (let gx = 0; gx < 10; gx += 2) {
        grid += `<line x1="${sx(gx)}" y1="48" x2="${sx(gx)}" y2="228" stroke="var(--border)" stroke-width="0.8"/>`;
        grid += `<text x="${sx(gx)}" y="246" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--muted)">${gx}</text>`;
      }
      for (let gy = 2; gy < 8; gy += 2) {
        grid += `<line x1="42" y1="${sy(gy)}" x2="244" y2="${sy(gy)}" stroke="var(--border)" stroke-width="0.8"/>`;
        grid += `<text x="34" y="${sy(gy) + 3.5}" text-anchor="end" font-size="9.8" font-weight="800" fill="var(--muted)">${gy}</text>`;
      }

      const card = renderInfoCard(
        'TAM GIÁC CHẮN HAI TRỤC TỌA ĐỘ',
        [
          { text: 'Đường thẳng (d): y = −(3/4)x + 6', fill: '#0ea5e9' },
          { text: st > 0 ? 'Cho x = 0 ⇒ B(0, 6) ⇒ OB = 6' : 'Tìm tung độ gốc trên trục Oy', fill: '#10b981' },
          { text: st > 1 ? 'Cho y = 0 ⇒ A(8, 0) ⇒ OA = 8' : 'Tìm hoành độ giao điểm trục Ox', fill: '#d97706' },
          { text: 'Ox ⊥ Oy tại O(0, 0) ⇒ △OAB vuông', fill: 'var(--fg)' },
          { text: 'Cạnh huyền AB = √(8² + 6²) = 10', fill: 'var(--muted)' },
          { text: `Điểm M(${xv}, ${yv.toFixed(2).replace(/\.00$/, '')}) ∈ (d)`, fill: '#7c3aed' },
          { text: 'S = (1/2) · OA · OB = (1/2)·8·6', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Diện tích S(OAB) = 24!' : 'Áp dụng S = ½ · OA · OB',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Mặt Phẳng Tọa Độ Oxy: Đường Thẳng y = −(3/4)x + 6 &amp; △OAB</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${grid}
        <polygon points="${sx(0)},${sy(0)} ${sx(8)},${sy(0)} ${sx(0)},${sy(6)}" fill="rgba(16,185,129,0.18)" stroke="none"/>
        <rect x="${sx(0)}" y="${sy(0) - 10}" width="10" height="10" fill="none" stroke="#10b981" stroke-width="1.3"/>
        <line x1="34" y1="228" x2="248" y2="228" stroke="var(--fg)" stroke-width="1.4"/>
        <line x1="42" y1="44" x2="42" y2="234" stroke="var(--fg)" stroke-width="1.4"/>
        <line x1="${sx(-0.3)}" y1="${sy(6.225)}" x2="${sx(9)}" y2="${sy(-0.75)}" stroke="#0ea5e9" stroke-width="2.4"/>
        <circle cx="${sx(0)}" cy="${sy(6)}" r="5" fill="#10b981"/>
        <text x="${sx(0) + 8}" y="${sy(6) - 4}" font-size="10.2" font-weight="900" fill="#10b981">B(0,6)</text>
        <circle cx="${sx(8)}" cy="${sy(0)}" r="5" fill="#d97706"/>
        <text x="${sx(8) - 4}" y="${sy(0) - 9}" text-anchor="end" font-size="10.2" font-weight="900" fill="#d97706">A(8,0)</text>
        <circle cx="${sx(xv)}" cy="${sy(yv)}" r="5" fill="#7c3aed"/>
        <text x="112" y="192" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">S = 24</text>
        ${card}
      `;
      el.querySelector('#v30-319a-lbl').textContent = `M(${xv}, ${yv.toFixed(2).replace(/\.00$/, '')})`;
      el.querySelector('#v30-319a-info').innerHTML = `Giao điểm <code>A(8, 0)</code> và <code>B(0, 6)</code> tạo tam giác vuông <code>△OAB</code> có hai cạnh góc vuông <code>8</code> và <code>6</code> ⇒ <code>S = ½·8·6 =</code> <b>24</b>.`;
    }

    sl.addEventListener('input', () => { xv = parseInt(sl.value, 10); if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [4, 0, 8, 4, 4][s] ?? 4;
      sl.value = String(xv);
      render();
    };
    render();
  };

  regVar('319-2', 'Tâm Quay Cố Định Họ Đường Thẳng (dₘ): y = (m − 2)x + 3m − 1', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khi tham số <code>m</code> thay đổi, họ đường thẳng <code>(dₘ): y = (m − 2)x + 3m − 1</code> luôn đi qua điểm cố định <code>I(x₀, y₀)</code>. Tính <code>x₀ + y₀</code>.',
    '👣 <b>Bước 1/4:</b> Bung ngoặc và gom tất cả số hạng chứa <code>m</code> về một cụm: <code>m(x + 3) + (−2x − y − 1) = 0</code>!',
    '🔎 <b>Bước 2/4:</b> Đẳng thức bậc nhất <code>A·m + B = 0</code> nghiệm đúng với <b>MỌI</b> <code>m ∈ ℝ</code> khi và chỉ khi đồng thời <code>A = 0</code> và <code>B = 0</code>!',
    '📐 <b>Bước 3/4:</b> Từ <code>x₀ + 3 = 0</code> tìm ngay <code>x₀ = −3</code>; thế vào <code>−2(−3) − y₀ − 1 = 0 ⇒ 6 − 1 = y₀ ⇒ y₀ = 5</code> ⇒ Tâm quay <code>I(−3, 5)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mọi đường thẳng trong chùm đều quay quanh chốt <code>I(−3, 5)</code> ⇒ Tổng tọa độ <code>x₀ + y₀ = −3 + 5 =</code> <b>2</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-319b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧭 Xoay chùm đường thẳng theo <b id="v30-319b-lbl" class="readout-mono">m = 1</b></span>
          <input id="v30-319b-sl" type="range" min="-2" max="6" value="2" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-319b-info"></div>
      </div>
    `;
    let st = 0, mv = 1;
    const svg = el.querySelector('#v30-319b-svg'), sl = el.querySelector('#v30-319b-sl');
    const sx = x => 168 + x * 20;
    const sy = y => 224 - y * 20;

    function clipLine(m) {
      const pts = [];
      [-6, 3.6].forEach(x => {
        const y = (m - 2) * x + 3 * m - 1;
        if (y > -1.2 && y < 9.1) pts.push([x, y]);
      });
      [-1, 9].forEach(y => {
        if (Math.abs(m - 2) > 0.01) {
          const x = (y - 3 * m + 1) / (m - 2);
          if (x > -6.1 && x < 3.7) pts.push([x, y]);
        }
      });
      if (pts.length < 2) return null;
      pts.sort((p, q) => p[0] - q[0]);
      return [pts[0], pts[pts.length - 1]];
    }

    function render() {
      let fan = '';
      [0, 1, 2, 3, 4].forEach(m => {
        const seg = clipLine(m);
        if (seg) {
          fan += `<line x1="${sx(seg[0][0])}" y1="${sy(seg[0][1])}" x2="${sx(seg[1][0])}" y2="${sy(seg[1][1])}" stroke="var(--border-bright)" stroke-dasharray="3 3" stroke-width="1.1"/>`;
        }
      });
      const activeSeg = clipLine(mv);
      const activeLine = activeSeg
        ? `<line x1="${sx(activeSeg[0][0])}" y1="${sy(activeSeg[0][1])}" x2="${sx(activeSeg[1][0])}" y2="${sy(activeSeg[1][1])}" stroke="#0ea5e9" stroke-width="2.5"/>`
        : '';

      const card = renderInfoCard(
        'ĐỒNG NHẤT THỨC THEO THAM SỐ m',
        [
          { text: 'y = (m − 2)x + 3m − 1', fill: '#0ea5e9' },
          { text: st > 0 ? '⇔ m(x + 3) − (2x + y + 1) = 0' : 'Nhóm riêng các số hạng chứa m', fill: 'var(--fg)' },
          { text: st > 1 ? 'Đúng ∀m ⇔ {x + 3 = 0 ; 2x+y+1 = 0}' : 'Cho hệ số của m và phần tự do = 0', fill: '#7c3aed' },
          { text: st > 2 ? 'Giải hệ: x₀ = −3 và y₀ = 5' : 'Tìm tọa độ giao điểm chung của họ', fill: '#10b981' },
          { text: 'Điểm cố định: I(−3, 5)', fill: '#e11d48' },
          { text: `Đang vẽ m = ${mv}: y = ${(mv - 2).toFixed(1).replace('.0', '')}x + ${(3 * mv - 1).toFixed(1).replace('.0', '')}`, fill: '#d97706' },
          { text: `Kiểm tra tại x=−3: y = ${(mv - 2) * (-3) + 3 * mv - 1} ✓`, fill: '#10b981' }
        ],
        st > 3 ? '🎯 x₀ + y₀ = −3 + 5 = 2!' : 'Cộng hoành độ và tung độ điểm I',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Chùm Đường Thẳng (dₘ) Quay Quanh Điểm Cố Định I(−3, 5)</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <line x1="28" y1="${sy(0)}" x2="246" y2="${sy(0)}" stroke="var(--fg)" stroke-width="1.2"/>
        <line x1="${sx(0)}" y1="44" x2="${sx(0)}" y2="246" stroke="var(--fg)" stroke-width="1.2"/>
        ${fan}
        ${activeLine}
        <circle cx="${sx(-3)}" cy="${sy(5)}" r="6" fill="#e11d48" stroke="var(--card)" stroke-width="1.6"/>
        <text x="${sx(-3) - 8}" y="${sy(5) - 10}" text-anchor="end" font-size="10.4" font-weight="900" fill="#e11d48">I(−3, 5)</text>
        <text x="${sx(0) + 6}" y="${sy(0) + 14}" font-size="9.8" font-weight="800" fill="var(--muted)">O</text>
        ${card}
      `;
      el.querySelector('#v30-319b-lbl').textContent = `m = ${mv}`;
      el.querySelector('#v30-319b-info').innerHTML = `Với mọi <code>m</code> (đang chọn <code>m = ${mv}</code>), đường thẳng luôn khóa chặt qua chốt cố định <code>I(−3, 5)</code> ⇒ <code>x₀ + y₀ = −3 + 5 =</code> <b>2</b>.`;
    }

    sl.addEventListener('input', () => { mv = parseInt(sl.value, 10) * 0.5; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [2, 4, 6, 1, 3][s] ?? 2;
      sl.value = String(preset);
      mv = preset * 0.5;
      render();
    };
    render();
  });

  regVar('319-3', 'Khoảng Cách Đường Cao OH Từ Gốc O(0, 0) Tới Đường Thẳng 3x + 4y = 24', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tính độ dài đường cao <code>OH</code> hạ từ gốc tọa độ <code>O(0, 0)</code> xuống đường thẳng <code>(d): 3x + 4y = 24</code>.',
    '👣 <b>Bước 1/4:</b> Xác định hai giao điểm với trục tọa độ: <code>y = 0 ⇒ A(8, 0)</code> (<code>OA = 8</code>) và <code>x = 0 ⇒ B(0, 6)</code> (<code>OB = 6</code>)!',
    '🔎 <b>Bước 2/4:</b> Trong tam giác vuông <code>△OAB</code> tại <code>O</code>, tính cạnh huyền theo Định lý Pythagoras: <code>AB = √(8² + 6²) = √100 = 10</code>!',
    '📐 <b>Bước 3/4:</b> Dùng hệ thức hai cách tính diện tích <code>2·S<sub>OAB</sub> = OA · OB = OH · AB</code> (hoặc <code>1/OH² = 1/OA² + 1/OB²</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Suy ra <code>OH = (OA · OB) / AB = (8 × 6) / 10 = 48/10 =</code> <b>24/5</b> (tức <b>4.8</b>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-319c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Dò điểm <code>P</code> trên <code>AB</code> tìm cực tiểu <code>OP</code>: <b id="v30-319c-lbl" class="readout-mono">OP = 4.80 (Min!)</b></span>
          <input id="v30-319c-sl" type="range" min="0" max="20" value="7" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-319c-info"></div>
      </div>
    `;
    let st = 0, tv = 0.36;
    const svg = el.querySelector('#v30-319c-svg'), sl = el.querySelector('#v30-319c-sl');
    const sx = x => 44 + x * 22;
    const sy = y => 228 - y * 24;

    function render() {
      const px = 8 * tv, py = 6 * (1 - tv);
      const op = Math.hypot(px, py);
      const hx = 2.88, hy = 3.84;

      const card = renderInfoCard(
        'ĐƯỜNG CAO TAM GIÁC VUÔNG OAB',
        [
          { text: 'Đường thẳng: 3x + 4y = 24', fill: '#0ea5e9' },
          { text: st > 0 ? 'Giao trục: A(8, 0) và B(0, 6)' : 'Tìm hai đoạn chắn OA, OB', fill: 'var(--fg)' },
          { text: st > 1 ? 'Pythagoras: AB = √(8² + 6²) = 10' : 'Tính cạnh huyền tam giác vuông', fill: '#d97706' },
          { text: st > 2 ? 'Hệ thức diện tích: OH·AB = OA·OB' : 'So sánh ½·OA·OB với ½·OH·AB', fill: '#7c3aed' },
          { text: st > 2 ? 'OH = (8 × 6) / 10 = 48/10 = 24/5' : 'Chân đường cao H(2.88, 3.84)', fill: '#10b981' },
          { text: `Thăm dò OP = ${op.toFixed(2)} ≥ OH = 4.80`, fill: Math.abs(op - 4.8) < 0.05 ? '#10b981' : '#e11d48' },
          { text: 'Kiểm chứng: 1/8² + 1/6² = 25/576', fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 OH = 24/5 = 4.8!' : 'Rút gọn phân số 48/10 = 24/5',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Đường Cao OH Từ Gốc Tọa Độ Xuống 3x + 4y = 24</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${sx(0)},${sy(0)} ${sx(8)},${sy(0)} ${sx(0)},${sy(6)}" fill="rgba(14,165,233,0.13)"/>
        <line x1="34" y1="228" x2="246" y2="228" stroke="var(--fg)" stroke-width="1.4"/>
        <line x1="44" y1="46" x2="44" y2="236" stroke="var(--fg)" stroke-width="1.4"/>
        <line x1="${sx(0)}" y1="${sy(6)}" x2="${sx(8)}" y2="${sy(0)}" stroke="#0ea5e9" stroke-width="2.4"/>
        <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(hx)}" y2="${sy(hy)}" stroke="#10b981" stroke-width="2.4"/>
        <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(px)}" y2="${sy(py)}" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.6"/>
        <circle cx="${sx(hx)}" cy="${sy(hy)}" r="5" fill="#10b981"/>
        <text x="${sx(hx) + 9}" y="${sy(hy) - 6}" font-size="10.2" font-weight="900" fill="#10b981">H (OH=4.8)</text>
        <circle cx="${sx(px)}" cy="${sy(py)}" r="4.5" fill="#7c3aed"/>
        <text x="${sx(0) + 8}" y="${sy(6) - 4}" font-size="10" font-weight="900" fill="var(--fg)">B(0,6)</text>
        <text x="${sx(8)}" y="248" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">A(8,0)</text>
        <text x="32" y="244" font-size="10" font-weight="900" fill="var(--fg)">O</text>
        ${card}
      `;
      el.querySelector('#v30-319c-lbl').textContent = `OP = ${op.toFixed(2)} ${Math.abs(op - 4.8) < 0.05 ? '(Cực tiểu OH = 4.8!)' : ''}`;
      el.querySelector('#v30-319c-info').innerHTML = `Đoạn <code>OP = ${op.toFixed(2)}</code> luôn <code>≥ OH</code> và đạt cực tiểu vuông góc tại <code>H(72/25, 96/25)</code> với <code>OH = 48/10 =</code> <b>24/5 (4.8)</b>.`;
    }

    sl.addEventListener('input', () => {
      const v = parseInt(sl.value, 10);
      tv = v === 7 ? 0.36 : v * 0.05;
      if (st === 0) st = 3;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [12, 0, 16, 7, 7][s] ?? 7;
      sl.value = String(preset);
      tv = preset === 7 ? 0.36 : preset * 0.05;
      render();
    };
    render();
  });

  regVar('319-4', 'Hộp Bao Hình Chữ Nhật & Công Thức Dây Giày Shoelace Tính Diện Tích △ABC', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tính diện tích tam giác <code>△ABC</code> trên mặt phẳng <code>Oxy</code> có ba đỉnh <code>A(1, 2)</code>, <code>B(7, 4)</code> và <code>C(3, 8)</code>.',
    '👣 <b>Bước 1/4:</b> Dựng <b>khung hình chữ nhật bao ngoài</b> <code>[1, 7] × [2, 8]</code> đi qua 3 đỉnh: rộng <code>7 − 1 = 6</code>, cao <code>8 − 2 = 6</code> ⇒ diện tích hộp <code>S<sub>hộp</sub> = 36</code>!',
    '🔎 <b>Bước 2/4:</b> Trừ đi 3 tam giác vuông ở 3 góc hộp: dưới <code>½·6·2 = 6</code>, phải <code>½·4·4 = 8</code>, trái <code>½·2·6 = 6</code> (tổng phần thừa <code>6 + 8 + 6 = 20</code>)!',
    '📐 <b>Bước 3/4:</b> Đối chiếu bằng <b>Công thức Shoelace (Dây giày)</b>: <code>S = ½ |(1·4 + 7·8 + 3·2) − (2·7 + 4·3 + 8·1)| = ½ |66 − 34|</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cả hai phương pháp đều hội tụ chính xác: <code>S<sub>ABC</sub> = 36 − 20 = 32 / 2 =</code> <b>16</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-319d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Góc nhìn chứng minh: <b id="v30-319d-lbl" class="readout-mono">Khung hộp bao 6×6 trừ 3 góc</b></span>
          <button type="button" id="v30-319d-btn" class="btn btn-primary stepper-btn">🔀 Đổi Hộp Bao / Shoelace</button>
        </div>
        <div class="readout-box readout-mono" id="v30-319d-info"></div>
      </div>
    `;
    let st = 0, mode = 0;
    const svg = el.querySelector('#v30-319d-svg');
    const sx = x => 26 + x * 27;
    const sy = y => 244 - y * 23;

    function render() {
      const boxParts = mode === 0 ? `
        <polygon points="${sx(1)},${sy(2)} ${sx(7)},${sy(2)} ${sx(7)},${sy(4)}" fill="rgba(217,119,6,0.2)" stroke="#d97706" stroke-dasharray="3 2"/>
        <polygon points="${sx(7)},${sy(4)} ${sx(7)},${sy(8)} ${sx(3)},${sy(8)}" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-dasharray="3 2"/>
        <polygon points="${sx(1)},${sy(2)} ${sx(1)},${sy(8)} ${sx(3)},${sy(8)}" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-dasharray="3 2"/>
        <text x="${sx(5.4)}" y="${sy(2.4)}" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">6</text>
        <text x="${sx(5.8)}" y="${sy(6.6)}" text-anchor="middle" font-size="9.8" font-weight="900" fill="#e11d48">8</text>
        <text x="${sx(1.6)}" y="${sy(6.4)}" text-anchor="middle" font-size="9.8" font-weight="900" fill="#7c3aed">6</text>
      ` : '';

      const card = renderInfoCard(
        mode === 0 ? 'PHƯƠNG PHÁP KHUNG HỘP BAO 6×6' : 'CÔNG THỨC DÂY GIÀY SHOELACE',
        mode === 0 ? [
          { text: 'Đỉnh: A(1,2), B(7,4), C(3,8)', fill: 'var(--fg)' },
          { text: 'Hộp bao [1..7]×[2..8]: 6 × 6 = 36', fill: '#0ea5e9' },
          { text: 'Góc dưới (6×2)/2 = 6', fill: '#d97706' },
          { text: 'Góc phải (4×4)/2 = 8', fill: '#e11d48' },
          { text: 'Góc trái (2×6)/2 = 6', fill: '#7c3aed' },
          { text: 'Tổng 3 tam giác thừa: 6 + 8 + 6 = 20', fill: 'var(--muted)' },
          { text: 'S(ABC) = 36 − 20 = 16', fill: '#10b981' }
        ] : [
          { text: ' Chu trình đỉnh: A → B → C → A', fill: 'var(--fg)' },
          { text: 'Tích chéo xuống: 1·4 + 7·8 + 3·2', fill: '#0ea5e9' },
          { text: '= 4 + 56 + 6 = 66', fill: '#0ea5e9' },
          { text: 'Tích chéo lên: 2·7 + 4·3 + 8·1', fill: '#e11d48' },
          { text: '= 14 + 12 + 8 = 34', fill: '#e11d48' },
          { text: 'Hiệu tuyệt đối: |66 − 34| = 32', fill: '#7c3aed' },
          { text: 'S(ABC) = 32 / 2 = 16', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Diện tích S(ABC) = 16!' : 'Khớp cả Hộp Bao lẫn Shoelace',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Diện Tích Tam Giác Lưới Tọa Độ: A(1,2), B(7,4), C(3,8)</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${boxParts}
        <polygon points="${sx(1)},${sy(2)} ${sx(7)},${sy(4)} ${sx(3)},${sy(8)}" fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="2.3"/>
        <circle cx="${sx(1)}" cy="${sy(2)}" r="4.8" fill="#10b981"/>
        <text x="${sx(1)}" y="${sy(2) + 15}" font-size="10" font-weight="900" fill="var(--fg)">A(1,2)</text>
        <circle cx="${sx(7)}" cy="${sy(4)}" r="4.8" fill="#10b981"/>
        <text x="${sx(7) + 4}" y="${sy(4) + 15}" text-anchor="end" font-size="10" font-weight="900" fill="var(--fg)">B(7,4)</text>
        <circle cx="${sx(3)}" cy="${sy(8)}" r="4.8" fill="#10b981"/>
        <text x="${sx(3)}" y="${sy(8) - 7}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">C(3,8)</text>
        <text x="${sx(3.7)}" y="${sy(4.7)}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">S = 16</text>
        ${card}
      `;
      el.querySelector('#v30-319d-lbl').textContent = mode === 0 ? 'Khung hộp bao 6×6 trừ 3 góc' : 'Định thức dây giày Shoelace';
      el.querySelector('#v30-319d-info').innerHTML = `Hộp bao: <code>6×6 − (6 + 8 + 6) = 16</code> • Shoelace: <code>½·|66 − 34| =</code> <b>16</b>.`;
    }

    el.querySelector('#v30-319d-btn').addEventListener('click', () => { mode = 1 - mode; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mode = s === 3 ? 1 : 0;
      render();
    };
    render();
  });

  // ==========================================================================
  // 320-1..4: ĐỊNH LÝ TALET, TAM GIÁC ĐỒNG DẠNG & TÍNH CHẤT ĐƯỜNG PHÂN GIÁC
  // ==========================================================================
  ECAP.g8_thales_similar_bisector = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình thang <code>ABCD</code> có hai đáy song song <code>AB = 6 cm</code>, <code>CD = 12 cm</code>; hai đường chéo cắt nhau tại <code>O</code>. Đoạn <code>MN ∥ AB</code> đi qua <code>O</code> dài bao nhiêu?',
    '👣 <b>Bước 1/4:</b> Vì <code>AB ∥ CD</code> nên <code>△OAB ~ △OCD</code> (g.g) ⇒ tỉ số đồng dạng trên đường chéo là <code>OA / OC = OB / OD = AB / CD = 6 / 12 = 1 / 2</code>!',
    '🔎 <b>Bước 2/4:</b> Suy ra tỉ số so với toàn đường chéo: <code>AO / AC = 1 / (1 + 2) = 1/3</code> và <code>CO / CA = 2/3</code> (tương tự <code>DO / DB = 2/3</code>)!',
    '📐 <b>Bước 3/4:</b> Áp dụng <b>Định lý Talet</b>: trong <code>△ACD</code> có <code>MO / CD = AO / AC = 1/3 ⇒ MO = 4 cm</code>; trong <code>△CAB</code> có <code>ON / AB = CO / CA = 2/3 ⇒ ON = 4 cm</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng hai cánh bằng nhau <code>MN = MO + ON = 4 + 4 =</code> <b>8 cm</b> (trung bình điều hòa <code>2ab/(a+b) = 2·6·12/18 = 8</code>)!'
  ];

  REG.g8_thales_similar_bisector = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-320a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Trượt cát tuyến ngang theo tỉ lệ cao <b id="v30-320a-lbl" class="readout-mono">t = 1/3 → PQ = 8.0 cm</b></span>
          <input id="v30-320a-sl" type="range" min="0" max="12" value="4" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-320a-info"></div>
      </div>
    `;
    let st = 0, stepIdx = 4;
    const svg = el.querySelector('#v30-320a-svg'), sl = el.querySelector('#v30-320a-sl');

    function render() {
      const t = stepIdx / 12;
      const A = [88, 66], B = [184, 66], C = [232, 222], D = [40, 222];
      // O divides AC in 1:2 from A => t = 1/3!
      const O = [A[0] + (C[0] - A[0]) / 3, A[1] + (C[1] - A[1]) / 3];
      const P = [A[0] + (D[0] - A[0]) * t, A[1] + (D[1] - A[1]) * t];
      const Q = [B[0] + (C[0] - B[0]) * t, B[1] + (C[1] - B[1]) * t];
      const pqLen = 6 + 6 * t;
      const atO = stepIdx === 4;

      const card = renderInfoCard(
        'TRUNG BÌNH ĐIỀU HÒA HÌNH THANG',
        [
          { text: 'Đáy nhỏ AB = 6 cm, đáy lớn CD = 12 cm', fill: 'var(--fg)' },
          { text: st > 0 ? '△OAB ~ △OCD ⇒ OA/OC = 6/12 = 1/2' : 'Xét cặp tam giác đồng dạng tại O', fill: '#0ea5e9' },
          { text: st > 1 ? '⇒ AO / AC = 1/3 và CO / CA = 2/3' : 'Cộng tỉ số trên đường chéo AC', fill: '#7c3aed' },
          { text: st > 2 ? 'Talet △ACD: MO = (1/3)·12 = 4 cm' : 'Tính cánh trái MO theo đáy CD', fill: '#10b981' },
          { text: st > 2 ? 'Talet △CAB: ON = (2/3)·6 = 4 cm' : 'Tính cánh phải ON theo đáy AB', fill: '#10b981' },
          { text: `Cát tuyến hiện tại: PQ = ${pqLen.toFixed(1)} cm`, fill: atO ? '#10b981' : '#d97706' },
          { text: 'Công thức tổng quát: MN = 2ab/(a+b)', fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 MN = 4 + 4 = 8 cm!' : 'Cộng hai đoạn MO + ON qua O',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Định Lý Talet Hình Thang: Đoạn MN = 2ab/(a + b) = 8 cm</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}" fill="rgba(14,165,233,0.1)" stroke="var(--fg)" stroke-width="1.8"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.3"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.3"/>
        <line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${atO ? '#10b981' : '#d97706'}" stroke-width="2.8"/>
        <circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#e11d48"/>
        <text x="${O[0]}" y="${O[1] - 9}" text-anchor="middle" font-size="10.2" font-weight="900" fill="#e11d48">O</text>
        <text x="136" y="56" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0ea5e9">A — AB = 6 cm — B</text>
        <text x="136" y="244" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0ea5e9">D — CD = 12 cm — C</text>
        <text x="${P[0] - 8}" y="${P[1] + 4}" text-anchor="end" font-size="10" font-weight="900" fill="${atO ? '#10b981' : '#d97706'}">${atO ? 'M' : 'P'}</text>
        <text x="${Q[0] + 8}" y="${Q[1] + 4}" font-size="10" font-weight="900" fill="${atO ? '#10b981' : '#d97706'}">${atO ? 'N' : 'Q'}</text>
        ${card}
      `;
      el.querySelector('#v30-320a-lbl').textContent = `${atO ? 'Đi qua O (t = 1/3) → MN = 8 cm ✓' : 't = ' + t.toFixed(2) + ' → PQ = ' + pqLen.toFixed(1) + ' cm'}`;
      el.querySelector('#v30-320a-info').innerHTML = `Khác đường trung bình cộng <code>(6+12)/2 = 9 cm</code> (tại <code>t = 0.5</code>), đoạn song song đi qua giao điểm hai đường chéo <code>O</code> đạt trung bình điều hòa <b>8 cm</b>!`;
    }

    sl.addEventListener('input', () => { stepIdx = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      stepIdx = [6, 4, 4, 4, 4][s] ?? 4;
      sl.value = String(stepIdx);
      render();
    };
    render();
  };

  regVar('320-2', 'Tính Chất Đường Phân Giác Trong Tam Giác: AB = 12, AC = 18, BC = 25', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> có <code>AB = 12 cm</code>, <code>AC = 18 cm</code> và <code>BC = 25 cm</code>. Tia phân giác trong góc <code>A</code> cắt <code>BC</code> tại <code>D</code>. Tính <code>BD</code>.',
    '👣 <b>Bước 1/4:</b> Theo <b>Định lý đường phân giác trong</b>: chân phân giác <code>D</code> chia cạnh đối diện <code>BC</code> theo tỉ số hai cạnh kề <code>BD / DC = AB / AC</code>!',
    '🔎 <b>Bước 2/4:</b> Rút gọn tỉ số hai cạnh bên: <code>BD / DC = 12 / 18 = 2 / 3</code> (đoạn <code>BD</code> chiếm 2 phần, đoạn <code>DC</code> chiếm 3 phần)!',
    '📐 <b>Bước 3/4:</b> Áp dụng tính chất dãy tỉ số bằng nhau với <code>BD + DC = BC = 25 cm</code>: <code>BD / 2 = DC / 3 = 25 / (2 + 3) = 5</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Suy ra ngay <code>BD = 2 × 5 =</code> <b>10 cm</b> (và đoạn còn lại <code>DC = 3 × 5 = 15 cm</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-320b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Thăm dò điểm <code>P</code> trên <code>BC</code>: <b id="v30-320b-lbl" class="readout-mono">BP = 10 cm (BP/PC = 2/3)</b></span>
          <input id="v30-320b-sl" type="range" min="4" max="21" value="10" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-320b-info"></div>
      </div>
    `;
    let st = 0, bp = 10;
    const svg = el.querySelector('#v30-320b-svg'), sl = el.querySelector('#v30-320b-sl');

    function render() {
      // Exact Euclidean triangle coordinates (1 cm = 8 px): B=(36,206), C=(236,206), A=(107.2,141.6)
      const B = [36, 206], C = [236, 206], A = [107.2, 141.6];
      const D = [36 + 10 * 8, 206];
      const P = [36 + bp * 8, 206];
      const pc = 25 - bp;
      const hit = bp === 10;

      const card = renderInfoCard(
        'ĐỊNH LÝ ĐƯỜNG PHÂN GIÁC TRONG',
        [
          { text: 'Tam giác ABC: AB = 12, AC = 18, BC = 25', fill: 'var(--fg)' },
          { text: st > 0 ? 'AD phân giác ∠A ⇒ BD/DC = AB/AC' : 'Tia phân giác chia cạnh đối tỉ lệ', fill: '#0ea5e9' },
          { text: st > 1 ? 'Tỉ số tối giản: BD/DC = 12/18 = 2/3' : 'Rút gọn phân số 12/18 cho 6', fill: '#7c3aed' },
          { text: st > 2 ? 'Tổng số phần: 2 + 3 = 5 phần (25 cm)' : 'Tổng hai đoạn BD + DC = 25 cm', fill: '#d97706' },
          { text: st > 2 ? '1 phần = 25 / 5 = 5 cm' : 'Tính giá trị mỗi phần bằng nhau', fill: 'var(--muted)' },
          { text: `Đang đặt BP = ${bp}, PC = ${pc} (BP/PC=${(bp / pc).toFixed(2)})`, fill: hit ? '#10b981' : '#e11d48' },
          { text: 'Khớp AB/AC = 0.67 khi BP = 10 cm', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Độ dài BD = 10 cm!' : 'BD = 2 phần × 5 cm = 10 cm',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Định Lý Đường Phân Giác Trong: BD / DC = AB / AC = 2 / 3</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="58" text-anchor="middle" font-size="10.3" font-weight="900" fill="#d97706">TỈ LỆ THẬT 12 : 18 : 25 (∠BAD = ∠CAD)</text>
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,0.11)" stroke="var(--fg)" stroke-width="1.9"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#10b981" stroke-width="2.3"/>
        ${!hit ? `<line x1="${A[0]}" y1="${A[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#e11d48" stroke-dasharray="3 2" stroke-width="1.6"/>` : ''}
        <circle cx="${D[0]}" cy="${D[1]}" r="5" fill="#10b981"/>
        <circle cx="${P[0]}" cy="${P[1]}" r="4.5" fill="${hit ? '#10b981' : '#e11d48'}"/>
        <text x="${A[0]}" y="${A[1] - 10}" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0] - 4}" y="${B[1] + 16}" font-size="10.5" font-weight="900" fill="var(--fg)">B</text>
        <text x="${C[0] + 4}" y="${C[1] + 16}" text-anchor="end" font-size="10.5" font-weight="900" fill="var(--fg)">C</text>
        <text x="${D[0]}" y="${D[1] + 18}" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">D</text>
        <text x="60" y="168" text-anchor="end" font-size="10" font-weight="900" fill="#0ea5e9">12</text>
        <text x="184" y="168" font-size="10" font-weight="900" fill="#7c3aed">18</text>
        <text x="76" y="246" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">BD = 10</text>
        <text x="176" y="246" text-anchor="middle" font-size="10.2" font-weight="900" fill="#7c3aed">DC = 15</text>
        ${card}
      `;
      el.querySelector('#v30-320b-lbl').textContent = `BP = ${bp} cm → BP/PC = ${(bp / pc).toFixed(2)} ${hit ? '= 2/3 ✓' : '≠ 2/3'}`;
      el.querySelector('#v30-320b-info').innerHTML = `Chia <code>BC = 25 cm</code> theo tỉ số <code>AB : AC = 12 : 18 = 2 : 3</code> ⇒ <code>BD = (2/5)·25 =</code> <b>10 cm</b>, <code>DC = 15 cm</code>.`;
    }

    sl.addEventListener('input', () => { bp = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      bp = [13, 10, 10, 10, 10][s] ?? 10;
      sl.value = String(bp);
      render();
    };
    render();
  });

  regVar('320-3', 'Hình Vuông ADEF Nội Tiếp Tam Giác Vuông ABC (AB = 10, AC = 15)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> vuông tại <code>A</code> có <code>AB = 10 cm</code>, <code>AC = 15 cm</code>. Hình vuông <code>ADEF</code> nội tiếp với <code>D ∈ AB, F ∈ AC, E ∈ BC</code>. Tìm cạnh hình vuông.',
    '👣 <b>Bước 1/4:</b> Gọi cạnh hình vuông là <code>x</code> (<code>0 &lt; x &lt; 10</code>) ⇒ <code>AD = DE = EF = FA = x</code>, đoạn thừa phía trên là <code>BD = 10 − x</code>!',
    '🔎 <b>Bước 2/4:</b> Vì <code>DE ∥ AC</code> (cùng vuông góc <code>AB</code>) nên <code>△BDE ~ △BAC</code> (hoặc áp dụng hệ quả Định lý Talet)!',
    '📐 <b>Bước 3/4:</b> Lập tỉ số đồng dạng: <code>BD / BA = DE / AC ⇔ (10 − x) / 10 = x / 15 ⇔ x/10 + x/15 = 1</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Quy đồng mẫu <code>30</code>: <code>(3x + 2x) / 30 = 1 ⇔ 5x = 30 ⇒ x =</code> <b>6 cm</b> (công thức tích chia tổng <code>10·15 / (10 + 15) = 6</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-320c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔲 Phóng/thu cạnh hình vuông <b id="v30-320c-lbl" class="readout-mono">x = 6.0 cm (Chạm khít BC!)</b></span>
          <input id="v30-320c-sl" type="range" min="4" max="18" value="12" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-320c-info"></div>
      </div>
    `;
    let st = 0, xv = 6;
    const svg = el.querySelector('#v30-320c-svg'), sl = el.querySelector('#v30-320c-sl');
    const sx = x => 44 + x * 13;
    const sy = y => 222 - y * 15;

    function render() {
      const hit = Math.abs(xv - 6) < 0.05;

      const card = renderInfoCard(
        'HÌNH VUÔNG NỘI TIẾP TAM GIÁC VUÔNG',
        [
          { text: 'Tam giác vuông: AB = 10, AC = 15', fill: 'var(--fg)' },
          { text: 'Gọi cạnh hình vuông ADEF là x', fill: '#0ea5e9' },
          { text: st > 0 ? 'Đoạn còn lại: BD = 10 − x' : 'D nằm trên AB ⇒ AD = x', fill: 'var(--muted)' },
          { text: st > 1 ? 'DE ∥ AC ⇒ △BDE ~ △BAC' : 'Cạnh hình vuông song song hai cạnh góc vuông', fill: '#7c3aed' },
          { text: st > 2 ? '(10 − x)/10 = x/15 ⇔ 5x = 30' : 'Tỉ số hai cạnh góc vuông tương ứng', fill: '#d97706' },
          { text: `Đang thử x = ${xv}: x/10 + x/15 = ${(xv / 10 + xv / 15).toFixed(2)}`, fill: hit ? '#10b981' : '#e11d48' },
          { text: 'Công thức nhanh: x = ab/(a+b) = 150/25', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Cạnh hình vuông x = 6 cm!' : 'Đỉnh E thuộc BC khi x/10 + x/15 = 1',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hình Vuông Nội Tiếp Tam Giác Vuông: x = ab/(a+b) = 6 cm</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${sx(0)},${sy(0)} ${sx(0)},${sy(10)} ${sx(15)},${sy(0)}" fill="rgba(14,165,233,0.1)" stroke="var(--fg)" stroke-width="1.8"/>
        <rect x="${sx(0)}" y="${sy(xv)}" width="${xv * 13}" height="${xv * 15}" fill="${hit ? 'rgba(16,185,129,0.24)' : 'rgba(225,29,72,0.16)'}" stroke="${hit ? '#10b981' : '#e11d48'}" stroke-width="2.2"/>
        <circle cx="${sx(xv)}" cy="${sy(xv)}" r="5" fill="${hit ? '#10b981' : '#e11d48'}"/>
        <text x="${sx(xv) + 7}" y="${sy(xv) - 6}" font-size="10.2" font-weight="900" fill="${hit ? '#10b981' : '#e11d48'}">E</text>
        <text x="32" y="${sy(10) + 4}" text-anchor="end" font-size="10" font-weight="900" fill="var(--fg)">B</text>
        <text x="32" y="${sy(0) + 4}" text-anchor="end" font-size="10" font-weight="900" fill="var(--fg)">A</text>
        <text x="${sx(15)}" y="242" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">C(15)</text>
        <text x="32" y="${sy(xv) + 4}" text-anchor="end" font-size="10" font-weight="900" fill="#0ea5e9">D</text>
        <text x="${sx(xv)}" y="242" text-anchor="middle" font-size="10" font-weight="900" fill="#0ea5e9">F(${xv})</text>
        ${card}
      `;
      el.querySelector('#v30-320c-lbl').textContent = `x = ${xv} cm ${hit ? '(E ∈ BC ✓)' : (xv < 6 ? '(Chưa chạm BC)' : '(Vượt ngoài BC)')}`;
      el.querySelector('#v30-320c-info').innerHTML = `Từ <code>(10 − x)/10 = x/15</code> rút ra <code>x = (10 × 15)/(10 + 15) = 150/25 =</code> <b>6 cm</b>.`;
    }

    sl.addEventListener('input', () => { xv = parseInt(sl.value, 10) * 0.5; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [9, 12, 12, 12, 12][s] ?? 12;
      sl.value = String(preset);
      xv = preset * 0.5;
      render();
    };
    render();
  });

  regVar('320-4', 'Tam Giác Đồng Dạng Thực Tế: Bóng Học Sinh Dưới Cột Đèn Cao 6 m', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cột đèn cao <code>6 m</code> dựng thẳng đứng. Học sinh cao <code>1.5 m</code> đứng cách chân cột đèn <code>9 m</code>. Tính độ dài bóng học sinh trên sân.',
    '👣 <b>Bước 1/4:</b> Gọi cột đèn là <code>AB = 6 m</code>, học sinh là <code>CD = 1.5 m</code> (<code>AC = 9 m</code>), đỉnh bóng là <code>S</code> với chiều dài bóng <code>CS = x (m)</code>!',
    '🔎 <b>Bước 2/4:</b> Vì người và cột đèn cùng vuông góc mặt sân (<code>CD ∥ AB</code>) nên tia sáng thẳng <code>B – D – S</code> tạo cặp tam giác đồng dạng <code>△SCD ~ △SAB</code>!',
    '📐 <b>Bước 3/4:</b> Lập tỉ số đồng dạng với đáy lớn <code>AS = x + 9</code>: <code>x / (x + 9) = 1.5 / 6 = 1 / 4</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân chéo <code>4x = x + 9 ⇔ 3x = 9 ⇒ x =</code> <b>3 m</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-320d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚶 Khoảng cách học sinh tới cột đèn <b id="v30-320d-lbl" class="readout-mono">d = 9 m → Bóng x = 3 m</b></span>
          <input id="v30-320d-sl" type="range" min="3" max="12" value="9" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-320d-info"></div>
      </div>
    `;
    let st = 0, dv = 9;
    const svg = el.querySelector('#v30-320d-svg'), sl = el.querySelector('#v30-320d-sl');

    function render() {
      const sh = dv / 3;
      const sx = x => 38 + x * 12.2;
      const gy = 216;
      const lampTopY = gy - 6 * 24;
      const stuTopY = gy - 1.5 * 24;

      const card = renderInfoCard(
        'ĐỒNG DẠNG BÓNG NẮNG & CỘT ĐÈN',
        [
          { text: 'Cột đèn AB = 6 m, Học sinh CD = 1.5 m', fill: 'var(--fg)' },
          { text: 'Tỉ số chiều cao: CD / AB = 1.5 / 6 = 1/4', fill: '#0ea5e9' },
          { text: st > 1 ? 'CD ∥ AB ⇒ △SCD ~ △SAB (g.g)' : 'Tia sáng thẳng qua đỉnh đèn và đầu người', fill: '#7c3aed' },
          { text: st > 2 ? 'Tỉ số đáy: x / (x + 9) = 1 / 4' : 'AS = AC + CS = 9 + x (m)', fill: '#d97706' },
          { text: st > 2 ? '⇔ 4x = x + 9 ⇔ 3x = 9 ⇒ x = 3 m' : 'Nhân chéo giải phương trình bậc nhất', fill: '#10b981' },
          { text: `Đang đứng cách d = ${dv} m ⇒ bóng = ${sh.toFixed(1).replace('.0', '')} m`, fill: dv === 9 ? '#10b981' : '#7c3aed' },
          { text: 'Tổng khoảng cách AS = 9 + 3 = 12 m', fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 Độ dài bóng x = 3 m!' : 'Giải 4x = x + 9 tìm bóng x',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tam Giác Vuông Đồng Dạng: Cột Đèn 6 m &amp; Bóng Học Sinh 3 m</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${sx(0)},${lampTopY} ${sx(0)},${gy} ${sx(dv + sh)},${gy}" fill="rgba(217,119,6,0.12)"/>
        <line x1="26" y1="${gy}" x2="248" y2="${gy}" stroke="var(--fg)" stroke-width="1.6"/>
        <line x1="${sx(0)}" y1="${gy}" x2="${sx(0)}" y2="${lampTopY}" stroke="#d97706" stroke-width="3.5"/>
        <circle cx="${sx(0)}" cy="${lampTopY}" r="6" fill="#d97706"/>
        <line x1="${sx(dv)}" y1="${gy}" x2="${sx(dv)}" y2="${stuTopY}" stroke="#0ea5e9" stroke-width="3.2"/>
        <circle cx="${sx(dv)}" cy="${stuTopY - 4}" r="4" fill="#0ea5e9"/>
        <line x1="${sx(dv)}" y1="${gy}" x2="${sx(dv + sh)}" y2="${gy}" stroke="#10b981" stroke-width="4"/>
        <line x1="${sx(0)}" y1="${lampTopY}" x2="${sx(dv + sh)}" y2="${gy}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.6"/>
        <text x="${sx(0) + 8}" y="${lampTopY + 6}" font-size="10" font-weight="900" fill="#d97706">6m</text>
        <text x="${sx(dv)}" y="${stuTopY - 12}" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0ea5e9">1.5m</text>
        <text x="${sx(dv / 2)}" y="236" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">d = ${dv}m</text>
        <text x="${sx(dv + sh / 2)}" y="252" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">x = ${sh.toFixed(1).replace('.0', '')}m</text>
        ${card}
      `;
      el.querySelector('#v30-320d-lbl').textContent = `d = ${dv} m → Bóng x = ${sh.toFixed(2).replace(/\.00$/, '')} m`;
      el.querySelector('#v30-320d-info').innerHTML = `Khi đứng cách chân đèn <code>d = 9 m</code>: <code>x / (x + 9) = 1.5 / 6 = 1/4 ⇒ 3x = 9 ⇒</code> bóng dài đúng <b>3 m</b>!`;
    }

    sl.addEventListener('input', () => { dv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      dv = [9, 6, 9, 9, 9][s] ?? 9;
      sl.value = String(dv);
      render();
    };
    render();
  });

  // ==========================================================================
  // 321-1..4: ĐỊNH LÝ MENELAUS, CEVA, VAN AUBEL & TỔNG TỈ SỐ DIỆN TÍCH
  // ==========================================================================
  ECAP.g8_menelaus_ceva = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên tia đối của tia <code>CB</code> lấy <code>M</code> sao cho <code>MB = 3·MC</code>; trên <code>AC</code> lấy <code>N</code> với <code>AN : NC = 1 : 2</code>. Cát tuyến <code>MN</code> cắt <code>AB</code> tại <code>P</code>. Tính <code>AP / PB</code>.',
    '👣 <b>Bước 1/4:</b> Xác định tỉ số trên đường kéo dài <code>BC</code>: vì <code>C</code> nằm giữa <code>B</code> và <code>M</code> nên <code>BM / MC = 3 / 1 = 3</code> (và <code>BC = 2·MC</code>)!',
    '🔎 <b>Bước 2/4:</b> Đi tiếp theo chu trình đỉnh <code>C → N → A</code> trên cạnh <code>CA</code>: từ <code>AN : NC = 1 : 2</code> suy ra <code>CN / NA = 2 / 1 = 2</code>!',
    '📐 <b>Bước 3/4:</b> Áp dụng <b>Định lý Menelaus</b> cho <code>△ABC</code> với cát tuyến <code>P – N – M</code>: <code>(AP / PB) · (BM / MC) · (CN / NA) = 1</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thay số <code>(AP / PB) · 3 · 2 = 1 ⇔ 6 · (AP / PB) = 1 ⇒ AP / PB =</code> <b>1/6</b> (cũng chứng minh được bằng kẻ <code>CQ ∥ MN</code>)!'
  ];

  REG.g8_menelaus_ceva = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-321a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔁 Chu trình 3 mắt xích Menelaus: <b id="v30-321a-lbl" class="readout-mono">Toàn bộ tích 3 tỉ số = 1</b></span>
          <button type="button" id="v30-321a-btn" class="btn btn-primary stepper-btn">➡️ Duyệt mắt xích kế tiếp</button>
        </div>
        <div class="readout-box readout-mono" id="v30-321a-info"></div>
      </div>
    `;
    let st = 0, hop = 0;
    const svg = el.querySelector('#v30-321a-svg');

    function render() {
      // Exact collinear geometry:
      // B=(34, 214), C=(154, 214) => BC=120, so MC=60 => M=(214, 214) (MB=180 = 3*60 ✓)
      // A=(88, 60). N divides AC in 1:2 => N = (2*A + C)/3 = ((176+154)/3, (120+214)/3) = (110, 111.33)
      // P divides AB in 1:6 => P = (6*A + B)/7 = ((528+34)/7, (360+214)/7) = (80.29, 82.0)
      // Check collinearity of P(80.29,82), N(110,111.33), M(214,214):
      // Slope PN = (111.333-82)/(110-80.286) = 29.333/29.714 = 0.98718; Slope NM = (214-111.333)/(214-110) = 102.667/104 = 0.98718! EXACT!
      const A = [88, 60], B = [34, 214], C = [154, 214], M = [214, 214], N = [110, 111.3], P = [80.3, 82];
      // Auxiliary Q on AB with CQ || MN: BQ:QP = 2:1 => Q = (A + 6*P? Wait: AP=1/7 AB, PQ=2/7 AB => AQ=3/7 AB => Q = (4*A + 3*B)/7 = (64.86, 126))
      const Q = [64.9, 126];

      const hi1 = hop === 0 || hop === 1;
      const hi2 = hop === 0 || hop === 2;
      const hi3 = hop === 0 || hop === 3;

      const card = renderInfoCard(
        'ĐỊNH LÝ MENELAUS & ĐƯỜNG PHỤ SONG SONG',
        [
          { text: 'Chu trình đỉnh: A → P → B → M → C → N → A', fill: 'var(--fg)' },
          { text: 'Mắt xích 1: BM / MC = 3 / 1 = 3', fill: hi2 ? '#d97706' : 'var(--muted)' },
          { text: 'Mắt xích 2: CN / NA = 2 / 1 = 2', fill: hi3 ? '#7c3aed' : 'var(--muted)' },
          { text: 'Menelaus: (AP/PB) · 3 · 2 = 1', fill: hi1 ? '#0ea5e9' : 'var(--muted)' },
          { text: st > 2 ? 'Cách 2 (Lớp 8): Kẻ CQ ∥ MN (Q ∈ AB)' : 'Cát tuyến P – N – M cắt đủ 3 đường cạnh', fill: '#10b981' },
          { text: st > 2 ? 'Talet: QP = PB/3 và AP = QP/2 = PB/6' : 'Tích 3 tỉ số có hướng luôn bằng 1', fill: 'var(--muted)' },
          { text: 'Suy ra: 6 · (AP / PB) = 1', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Tỉ số AP / PB = 1/6!' : 'Chia 1 cho tích (3 × 2 = 6)',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Định Lý Menelaus Cát Tuyến P–N–M: Tích Ba Tỉ Số Bằng 1</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,0.1)" stroke="var(--fg)" stroke-width="1.8"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="2"/>
        ${st > 2 ? `<line x1="${C[0]}" y1="${C[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="#10b981" stroke-dasharray="3 2" stroke-width="1.5"/>` : ''}
        <line x1="${P[0] - 12}" y1="${P[1] - 11.8}" x2="${M[0] + 10}" y2="${M[1] + 9.9}" stroke="#e11d48" stroke-width="2.3"/>
        ${hi1 ? `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#0ea5e9" stroke-width="3.2"/>` : ''}
        ${hi2 ? `<line x1="${B[0]}" y1="${B[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#d97706" stroke-width="3"/>` : ''}
        ${hi3 ? `<line x1="${C[0]}" y1="${C[1]}" x2="${A[0]}" y2="${A[1]}" stroke="#7c3aed" stroke-width="3"/>` : ''}
        <circle cx="${P[0]}" cy="${P[1]}" r="4.8" fill="#0ea5e9"/>
        <circle cx="${N[0]}" cy="${N[1]}" r="4.8" fill="#7c3aed"/>
        <circle cx="${M[0]}" cy="${M[1]}" r="4.8" fill="#d97706"/>
        <text x="${A[0]}" y="${A[1] - 8}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0] - 4}" y="${B[1] + 16}" font-size="10.4" font-weight="900" fill="var(--fg)">B</text>
        <text x="${C[0]}" y="${C[1] + 16}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">C</text>
        <text x="${M[0] + 4}" y="${M[1] + 16}" font-size="10.4" font-weight="900" fill="#d97706">M</text>
        <text x="${P[0] - 9}" y="${P[1] + 3}" text-anchor="end" font-size="10.2" font-weight="900" fill="#0ea5e9">P</text>
        <text x="${N[0] + 9}" y="${N[1] - 3}" font-size="10.2" font-weight="900" fill="#7c3aed">N</text>
        <text x="137" y="250" text-anchor="middle" font-size="10.3" font-weight="900" fill="#10b981">(AP/PB) × 3 × 2 = 1 ⇒ AP/PB = 1/6</text>
        ${card}
      `;
      const lbls = ['Toàn bộ tích 3 tỉ số = 1', 'Mắt xích #1: AP / PB = 1/6', 'Mắt xích #2: BM / MC = 3/1', 'Mắt xích #3: CN / NA = 2/1'];
      el.querySelector('#v30-321a-lbl').textContent = lbls[hop];
      el.querySelector('#v30-321a-info').innerHTML = `Chu trình Menelaus <code>(AP/PB)·(BM/MC)·(CN/NA) = 1</code> với <code>BM/MC = 3</code> và <code>CN/NA = 2</code> ⇒ <code>AP/PB =</code> <b>1/6</b>.`;
    }

    el.querySelector('#v30-321a-btn').addEventListener('click', () => { hop = (hop + 1) % 4; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      hop = [0, 2, 3, 1, 0][s] || 0;
      render();
    };
    render();
  };

  regVar('321-2', 'Định Lý Ceva Đồng Quy & Bẫy Đảo Chiều Tỉ Số AE / EC = 3 / 2', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba đường <code>AD, BE, CF</code> đồng quy tại <code>O</code> trong <code>△ABC</code>. Biết <code>AF/FB = 2/3</code> và <code>BD/DC = 9/4</code>. Tính tỉ số <code>AE / EC</code>.',
    '👣 <b>Bước 1/4:</b> Đi đúng <b>một chiều vòng quanh chu vi</b> <code>A → F → B → D → C → E → A</code> để viết tích Ceva không bị ngược tử–mẫu!',
    '🔎 <b>Bước 2/4:</b> Theo <b>Định lý Ceva</b>: <code>(AF / FB) · (BD / DC) · (CE / EA) = 1</code>. Thay số: <code>(2 / 3) · (9 / 4) · (CE / EA) = 1</code>!',
    '📐 <b>Bước 3/4:</b> Rút gọn tích hai phân số đầu <code>(2/3)·(9/4) = 18/12 = 3/2</code> ⇒ suy ra <code>(3/2) · (CE / EA) = 1 ⇔ CE / EA = 2/3</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chú ý đề hỏi <code>AE / EC</code> (nghịch đảo của <code>CE / EA</code>!) ⇒ lật ngược phân số được <code>AE / EC =</code> <b>3/2</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-321b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧭 Kiểm tra 3 cạnh vòng chu vi Ceva: <b id="v30-321b-lbl" class="readout-mono">Tích vòng (2/3)·(9/4)·(2/3) = 1</b></span>
          <button type="button" id="v30-321b-btn" class="btn btn-primary stepper-btn">🔄 Đổi cạnh đang soi</button>
        </div>
        <div class="readout-box readout-mono" id="v30-321b-info"></div>
      </div>
    `;
    let st = 0, edge = 0;
    const svg = el.querySelector('#v30-321b-svg');

    function render() {
      // Exact barycentric weights (mA=6, mB=4, mC=9) => sum = 19:
      const A = [124, 54], B = [34, 214], C = [234, 214];
      const F = [(6 * A[0] + 4 * B[0]) / 10, (6 * A[1] + 4 * B[1]) / 10]; // AF:FB = 4:6 = 2:3 ✓
      const D = [(4 * B[0] + 9 * C[0]) / 13, (4 * B[1] + 9 * C[1]) / 13]; // BD:DC = 9:4 ✓
      const E = [(6 * A[0] + 9 * C[0]) / 15, (6 * A[1] + 9 * C[1]) / 15]; // AE:EC = 9:6 = 3:2 ✓
      const O = [(6 * A[0] + 4 * B[0] + 9 * C[0]) / 19, (6 * A[1] + 4 * B[1] + 9 * C[1]) / 19];

      const card = renderInfoCard(
        'ĐỊNH LÝ CEVA & CHIỀU VÒNG CHU VI',
        [
          { text: 'Ba đường AD, BE, CF đồng quy tại O', fill: 'var(--fg)' },
          { text: 'Cạnh 1 (A→B): AF / FB = 2 / 3', fill: edge === 1 || edge === 0 ? '#0ea5e9' : 'var(--muted)' },
          { text: 'Cạnh 2 (B→C): BD / DC = 9 / 4', fill: edge === 2 || edge === 0 ? '#d97706' : 'var(--muted)' },
          { text: 'Ceva: (2/3) · (9/4) · (CE/EA) = 1', fill: '#7c3aed' },
          { text: st > 2 ? '⇔ (3/2) · (CE/EA) = 1 ⇒ CE/EA = 2/3' : 'Tính tỉ số theo đúng chiều C → E → A', fill: 'var(--fg)' },
          { text: '⚠ Cảnh giác: Đề yêu cầu AE / EC!', fill: '#e11d48' },
          { text: 'Nghịch đảo: AE / EC = 1 / (2/3) = 3/2', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Đáp số: AE / EC = 3/2!' : 'Lật ngược CE/EA để ra AE/EC',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Định Lý Ceva Đồng Quy Tại O: (AF/FB)·(BD/DC)·(CE/EA) = 1</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,0.1)" stroke="var(--fg)" stroke-width="1.8"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#d97706" stroke-width="1.8"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#10b981" stroke-width="1.8"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#0ea5e9" stroke-width="1.8"/>
        <circle cx="${O[0]}" cy="${O[1]}" r="5.2" fill="#e11d48"/>
        <circle cx="${F[0]}" cy="${F[1]}" r="4.3" fill="#0ea5e9"/>
        <circle cx="${D[0]}" cy="${D[1]}" r="4.3" fill="#d97706"/>
        <circle cx="${E[0]}" cy="${E[1]}" r="4.3" fill="#10b981"/>
        <text x="${A[0]}" y="${A[1] - 8}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0] - 4}" y="${B[1] + 16}" font-size="10.4" font-weight="900" fill="var(--fg)">B</text>
        <text x="${C[0] + 4}" y="${C[1] + 16}" text-anchor="end" font-size="10.4" font-weight="900" fill="var(--fg)">C</text>
        <text x="${F[0] - 8}" y="${F[1]}" text-anchor="end" font-size="10" font-weight="900" fill="#0ea5e9">F(2:3)</text>
        <text x="${D[0]}" y="${D[1] + 16}" text-anchor="middle" font-size="10" font-weight="900" fill="#d97706">D(9:4)</text>
        <text x="${E[0] + 8}" y="${E[1]}" font-size="10" font-weight="900" fill="#10b981">E(3:2)</text>
        <text x="${O[0] + 7}" y="${O[1] - 7}" font-size="10" font-weight="900" fill="#e11d48">O</text>
        ${card}
      `;
      const lbls = ['Tích vòng (2/3)·(9/4)·(2/3) = 1', 'Cạnh AB: AF / FB = 2/3', 'Cạnh BC: BD / DC = 9/4', 'Cạnh CA: CE/EA = 2/3 ⇒ AE/EC = 3/2'];
      el.querySelector('#v30-321b-lbl').textContent = lbls[edge];
      el.querySelector('#v30-321b-info').innerHTML = `Ceva cho <code>CE / EA = 2/3</code> (theo chiều <code>C → E → A</code>), lật lại theo yêu cầu đề bài được <code>AE / EC =</code> <b>3/2</b>.`;
    }

    el.querySelector('#v30-321b-btn').addEventListener('click', () => { edge = (edge + 1) % 4; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      edge = [0, 1, 2, 3, 0][s] || 0;
      render();
    };
    render();
  });

  regVar('321-3', 'Định Lý Van Aubel Bằng Tỉ Số Diện Tích: AO / OD = AF/FB + AE/EC = 13/6', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba đường <code>AD, BE, CF</code> đồng quy tại <code>O</code> trong <code>△ABC</code>. Biết <code>AF/FB = 2/3</code> và <code>AE/EC = 3/2</code>. Tính tỉ số <code>AO / OD</code>.',
    '👣 <b>Bước 1/4:</b> Dùng phương pháp diện tích: vì <code>AD</code> cắt <code>BC</code> tại <code>D</code> nên <code>AO / OD = S<sub>AOB</sub> / S<sub>DOB</sub> = S<sub>AOC</sub> / S<sub>DOC</sub> = (S<sub>AOB</sub> + S<sub>AOC</sub>) / S<sub>BOC</sub></code>!',
    '🔎 <b>Bước 2/4:</b> Tương tự với đường <code>CF</code> và <code>BE</code>: <code>S<sub>AOC</sub> / S<sub>BOC</sub> = AF / FB = 2/3</code> và <code>S<sub>AOB</sub> / S<sub>BOC</sub> = AE / EC = 3/2</code>!',
    '📐 <b>Bước 3/4:</b> Cộng hai tỉ số diện tích nhận được <b>Định lý Van Aubel</b>: <code>AO / OD = AF / FB + AE / EC</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Quy đồng mẫu số <code>6</code>: <code>AO / OD = 2/3 + 3/2 = (4 + 9) / 6 =</code> <b>13/6</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-321c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧩 Soi 3 mảnh diện tích quanh <code>O</code>: <b id="v30-321c-lbl" class="readout-mono">(4S + 9S) / 6S = 13/6</b></span>
          <button type="button" id="v30-321c-btn" class="btn btn-primary stepper-btn">🔍 Soi từng tam giác con</button>
        </div>
        <div class="readout-box readout-mono" id="v30-321c-info"></div>
      </div>
    `;
    let st = 0, sec = 0;
    const svg = el.querySelector('#v30-321c-svg');

    function render() {
      const A = [124, 52], B = [34, 210], C = [234, 210];
      const F = [(6 * A[0] + 4 * B[0]) / 10, (6 * A[1] + 4 * B[1]) / 10];
      const D = [(4 * B[0] + 9 * C[0]) / 13, (4 * B[1] + 9 * C[1]) / 13];
      const E = [(6 * A[0] + 9 * C[0]) / 15, (6 * A[1] + 9 * C[1]) / 15];
      const O = [(6 * A[0] + 4 * B[0] + 9 * C[0]) / 19, (6 * A[1] + 4 * B[1] + 9 * C[1]) / 19];

      const card = renderInfoCard(
        'ĐỊNH LÝ VAN AUBEL & KHỐI DIỆN TÍCH',
        [
          { text: 'Đặt S(BOC) = 6S làm đơn vị chuẩn:', fill: 'var(--fg)' },
          { text: 'S(AOC)/S(BOC) = AF/FB = 2/3 ⇒ 4S', fill: '#0ea5e9' },
          { text: 'S(AOB)/S(BOC) = AE/EC = 3/2 ⇒ 9S', fill: '#7c3aed' },
          { text: st > 1 ? 'AO/OD = [S(AOC) + S(AOB)] / S(BOC)' : 'Ghép hai cánh diện tích chung đáy AO', fill: '#d97706' },
          { text: st > 2 ? 'Van Aubel: AO/OD = AF/FB + AE/EC' : 'Tách thành tổng hai phân số cạnh bên', fill: '#10b981' },
          { text: 'Tính: 2/3 + 3/2 = 4/6 + 9/6', fill: 'var(--fg)' },
          { text: 'Tổng khối: (4S + 9S) / 6S = 13/6', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Tỉ số AO / OD = 13/6!' : 'Quy đồng 2/3 + 3/2 = 13/6',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Định Lý Van Aubel: Tỉ Số AO/OD = AF/FB + AE/EC = 13/6</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${A[0]},${A[1]} ${O[0]},${O[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,${sec === 1 || sec === 0 ? 0.26 : 0.08})" stroke="var(--fg)" stroke-width="1.2"/>
        <polygon points="${A[0]},${A[1]} ${O[0]},${O[1]} ${B[0]},${B[1]}" fill="rgba(124,58,237,${sec === 2 || sec === 0 ? 0.24 : 0.08})" stroke="var(--fg)" stroke-width="1.2"/>
        <polygon points="${B[0]},${B[1]} ${O[0]},${O[1]} ${C[0]},${C[1]}" fill="rgba(217,119,6,${sec === 3 || sec === 0 ? 0.26 : 0.08})" stroke="var(--fg)" stroke-width="1.2"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#10b981" stroke-width="2.4"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="var(--muted)" stroke-dasharray="3 2"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${F[0]}" y2="${F[1]}" stroke="var(--muted)" stroke-dasharray="3 2"/>
        <circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#e11d48"/>
        <text x="${A[0]}" y="${A[1] - 7}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0] - 4}" y="${B[1] + 15}" font-size="10.4" font-weight="900" fill="var(--fg)">B</text>
        <text x="${C[0] + 4}" y="${C[1] + 15}" text-anchor="end" font-size="10.4" font-weight="900" fill="var(--fg)">C</text>
        <text x="${D[0]}" y="${D[1] + 15}" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">D</text>
        <text x="164" y="142" font-size="10.2" font-weight="900" fill="#0ea5e9">4S</text>
        <text x="86" y="142" font-size="10.2" font-weight="900" fill="#7c3aed">9S</text>
        <text x="132" y="198" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">6S</text>
        <text x="137" y="250" text-anchor="middle" font-size="10.3" font-weight="900" fill="#10b981">AO / OD = (4S + 9S) / 6S = 13/6</text>
        ${card}
      `;
      const lbls = ['(4S + 9S) / 6S = 13/6', 'S(AOC) = 4S (AF/FB = 2/3)', 'S(AOB) = 9S (AE/EC = 3/2)', 'S(BOC) = 6S (đáy đối diện A)'];
      el.querySelector('#v30-321c-lbl').textContent = lbls[sec];
      el.querySelector('#v30-321c-info').innerHTML = `Định lý Van Aubel <code>AO / OD = AF / FB + AE / EC = 2/3 + 3/2 =</code> <b>13/6</b>.`;
    }

    el.querySelector('#v30-321c-btn').addEventListener('click', () => { sec = (sec + 1) % 4; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sec = [0, 3, 1, 2, 0][s] || 0;
      render();
    };
    render();
  });

  regVar('321-4', 'Bất Biến Tổng Tỉ Số Diện Tích Bằng 1: OD/AD + OE/BE + OF/CF = 1', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Điểm <code>O</code> nằm trong <code>△ABC</code>; các tia <code>AO, BO, CO</code> cắt <code>BC, CA, AB</code> tại <code>D, E, F</code>. Biết <code>OD/AD = 1/4</code> và <code>OE/BE = 5/12</code>. Tính <code>CF / OF</code>.',
    '👣 <b>Bước 1/4:</b> Hai tam giác <code>△OBC</code> và <code>△ABC</code> có chung cạnh đáy <code>BC</code> nên tỉ số diện tích bằng tỉ số đường cao (cũng bằng tỉ số đoạn cắt qua <code>D</code>): <code>OD / AD = S<sub>OBC</sub> / S<sub>ABC</sub></code>!',
    '🔎 <b>Bước 2/4:</b> Hoàn toàn tương tự trên hai cạnh kia: <code>OE / BE = S<sub>OCA</sub> / S<sub>ABC</sub></code> và <code>OF / CF = S<sub>OAB</sub> / S<sub>ABC</sub></code>!',
    '📐 <b>Bước 3/4:</b> Cộng cả ba vế: <code>OD/AD + OE/BE + OF/CF = (S<sub>OBC</sub> + S<sub>OCA</sub> + S<sub>OAB</sub>) / S<sub>ABC</sub> = 1</code>! Thay số: <code>1/4 + 5/12 + OF/CF = 1 ⇒ OF/CF = 4/12 = 1/3</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đề bài hỏi tỉ số nghịch đảo <code>CF / OF</code> ⇒ lật ngược <code>1/3</code> nhận ngay <code>CF / OF =</code> <b>3</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-321d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📊 Thanh phân hoạch 12 phần diện tích: <b id="v30-321d-lbl" class="readout-mono">3/12 + 5/12 + 4/12 = 1</b></span>
          <button type="button" id="v30-321d-btn" class="btn btn-primary stepper-btn">🔄 Duyệt 3 mảnh ghép</button>
        </div>
        <div class="readout-box readout-mono" id="v30-321d-info"></div>
      </div>
    `;
    let st = 0, part = 0;
    const svg = el.querySelector('#v30-321d-svg');

    function render() {
      // Barycentric weights (3, 5, 4) sum = 12:
      const A = [126, 48], B = [34, 194], C = [234, 194];
      const O = [(3 * A[0] + 5 * B[0] + 4 * C[0]) / 12, (3 * A[1] + 5 * B[1] + 4 * C[1]) / 12];
      const F = [(3 * A[0] + 5 * B[0]) / 8, (3 * A[1] + 5 * B[1]) / 8];

      const card = renderInfoCard(
        'BẤT BIẾN TỔNG BA TỈ SỐ DIỆN TÍCH = 1',
        [
          { text: 'OD / AD = S(OBC)/S(ABC) = 1/4 = 3/12', fill: '#0ea5e9' },
          { text: 'OE / BE = S(OCA)/S(ABC) = 5/12', fill: '#d97706' },
          { text: st > 1 ? 'Tổng 3 mảnh: 3/12 + 5/12 + OF/CF = 1' : 'Ba tam giác con phủ kín △ABC', fill: 'var(--fg)' },
          { text: st > 2 ? '⇒ OF / CF = 1 − 8/12 = 4/12 = 1/3' : 'Trừ tổng hai tỉ số đã biết khỏi 1', fill: '#7c3aed' },
          { text: '⚠ Đề hỏi CF / OF (nghịch đảo!)', fill: '#e11d48' },
          { text: '⇒ CF / OF = 1 / (1/3) = 3', fill: '#10b981' },
          { text: 'Bổ đề phụ: CO / OF = (3+5)/4 = 2', fill: 'var(--muted)' }
        ],
        st > 3 ? '🎯 Đáp số: CF / OF = 3!' : 'Nghịch đảo OF/CF = 1/3 được 3',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Bất Biến Diện Tích Quanh Điểm O: OD/AD + OE/BE + OF/CF = 1</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <polygon points="${B[0]},${B[1]} ${O[0]},${O[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,${part === 1 || part === 0 ? 0.28 : 0.08})" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${C[0]},${C[1]} ${O[0]},${O[1]} ${A[0]},${A[1]}" fill="rgba(217,119,6,${part === 2 || part === 0 ? 0.28 : 0.08})" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${A[0]},${A[1]} ${O[0]},${O[1]} ${B[0]},${B[1]}" fill="rgba(16,185,129,${part === 3 || part === 0 ? 0.28 : 0.08})" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#10b981" stroke-width="2.3"/>
        <circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#e11d48"/>
        <circle cx="${F[0]}" cy="${F[1]}" r="4.5" fill="#10b981"/>
        <text x="${A[0]}" y="${A[1] - 6}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0] - 4}" y="${B[1] + 14}" font-size="10" font-weight="900" fill="var(--fg)">B</text>
        <text x="${C[0] + 4}" y="${C[1] + 14}" text-anchor="end" font-size="10" font-weight="900" fill="var(--fg)">C</text>
        <text x="${F[0] - 8}" y="${F[1]}" text-anchor="end" font-size="10" font-weight="900" fill="#10b981">F</text>
        <rect x="30" y="218" width="54" height="18" fill="#0ea5e9" opacity="0.8"/>
        <rect x="84" y="218" width="90" height="18" fill="#d97706" opacity="0.8"/>
        <rect x="174" y="218" width="72" height="18" fill="#10b981" opacity="0.85"/>
        <text x="57" y="252" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0ea5e9">3/12</text>
        <text x="129" y="252" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">5/12</text>
        <text x="210" y="252" text-anchor="middle" font-size="9.8" font-weight="900" fill="#10b981">4/12=1/3</text>
        ${card}
      `;
      const lbls = ['3/12 + 5/12 + 4/12 = 1', 'S(OBC)/S = OD/AD = 1/4 (3/12)', 'S(OCA)/S = OE/BE = 5/12', 'S(OAB)/S = OF/CF = 1/3 ⇒ CF/OF = 3'];
      el.querySelector('#v30-321d-lbl').textContent = lbls[part];
      el.querySelector('#v30-321d-info').innerHTML = `Từ <code>1/4 + 5/12 + OF/CF = 1</code> suy ra <code>OF/CF = 1/3</code> ⇒ nghịch đảo <code>CF/OF =</code> <b>3</b>.`;
    }

    el.querySelector('#v30-321d-btn').addEventListener('click', () => { part = (part + 1) % 4; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      part = [0, 1, 2, 3, 0][s] || 0;
      render();
    };
    render();
  });

  // ==========================================================================
  // 322-1..4: HAI CON TRỎ & CỬA SỔ TRƯỢT (TWO POINTERS / SLIDING WINDOW) O(N)
  // ==========================================================================
  ECAP.g8_two_pointers_window = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mảng tăng dần <code>A = [2, 4, 6, 9, 11, 14, 16, 19]</code> (<code>N = 8</code>). Đếm số cặp <code>(i, j)</code> với <code>i &lt; j</code> có <code>A[i] + A[j] = 20</code> bằng kỹ thuật <b>Hai Con Trỏ O(N)</b>.',
    '👣 <b>Bước 1/4:</b> Đặt <code>L = 1 (2)</code>, <code>R = 8 (19)</code>: tổng <code>2 + 19 = 21 &gt; 20</code> (quá lớn ⇒ dịch <code>R ← 7</code>). Bước kế <code>2 + 16 = 18 &lt; 20</code> (quá nhỏ ⇒ dịch <code>L → 2</code>)!',
    '🔎 <b>Bước 2/4:</b> Tại <code>L = 2 (4), R = 7 (16)</code>: <code>4 + 16 = 20</code> ⇒ chốt <b>Cặp #1 (4, 16)</b> rồi thu hẹp đồng thời cả hai biên <code>L → 3, R ← 6</code>!',
    '📐 <b>Bước 3/4:</b> Tại <code>L = 3 (6), R = 6 (14)</code>: <code>6 + 14 = 20</code> ⇒ chốt <b>Cặp #2 (6, 14)</b>! Thu tiếp vào <code>L = 4 (9), R = 5 (11)</code>: <code>9 + 11 = 20</code> ⇒ chốt <b>Cặp #3 (9, 11)</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hai con trỏ gặp nhau sau đúng <code>5</code> phép so sánh (thay vì <code>C(8,2) = 28</code> cặp vét cạn <code>O(N²)</code>), thu được <b>3 cặp</b>!'
  ];

  REG.g8_two_pointers_window = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-322a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>👉 Bước chạy hai con trỏ <code>O(N)</code>: <b id="v30-322a-lbl" class="readout-mono">Bước 1/5</b></span>
          <input id="v30-322a-sl" type="range" min="0" max="4" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-322a-info"></div>
      </div>
    `;
    const A = [2, 4, 6, 9, 11, 14, 16, 19];
    const steps = [
      { L: 0, R: 7, cnt: 0, act: '2 + 19 = 21 > 20 ⇒ R--' },
      { L: 0, R: 6, cnt: 0, act: '2 + 16 = 18 < 20 ⇒ L++' },
      { L: 1, R: 6, cnt: 1, act: '4 + 16 = 20 ✓ (Cặp #1)' },
      { L: 2, R: 5, cnt: 2, act: '6 + 14 = 20 ✓ (Cặp #2)' },
      { L: 3, R: 4, cnt: 3, act: '9 + 11 = 20 ✓ (Cặp #3)' }
    ];
    let st = 0, idx = 0;
    const svg = el.querySelector('#v30-322a-svg'), sl = el.querySelector('#v30-322a-sl');

    function render() {
      const cur = steps[idx];
      const sum = A[cur.L] + A[cur.R];
      const ok = sum === 20;
      let cells = '', arcs = '';

      [[1, 6, 76], [2, 5, 92], [3, 4, 108]].forEach(([u, v, topY], k) => {
        if (idx > k + 1) {
          const x1 = 31 + u * 29, x2 = 31 + v * 29;
          arcs += `<path d="M ${x1} 122 Q ${(x1 + x2) / 2} ${topY} ${x2} 122" fill="none" stroke="#10b981" stroke-width="1.9"/>`;
        }
      });

      for (let i = 0; i < 8; i++) {
        const cx = 31 + i * 29;
        const isL = i === cur.L, isR = i === cur.R;
        const matched = (idx > 1 && (i === 1 || i === 6)) || (idx > 2 && (i === 2 || i === 5)) || (idx > 3 && (i === 3 || i === 4));
        const stroke = isL ? '#0ea5e9' : (isR ? '#e11d48' : (matched ? '#10b981' : 'var(--border)'));
        const fill = (isL || isR) ? (ok ? 'rgba(16,185,129,0.22)' : 'rgba(14,165,233,0.16)') : 'var(--card)';
        cells += `
          <rect x="${cx - 13}" y="124" width="26" height="34" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isL || isR ? 2.3 : 1.3}"/>
          <text x="${cx}" y="145" text-anchor="middle" font-size="10.6" font-weight="900" fill="var(--fg)">${A[i]}</text>
          ${isL ? `<text x="${cx}" y="180" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0ea5e9">L</text>` : ''}
          ${isR ? `<text x="${cx}" y="180" text-anchor="middle" font-size="10.5" font-weight="900" fill="#e11d48">R</text>` : ''}
        `;
      }

      const card = renderInfoCard(
        'HAI CON TRỎ ĐẦU–CUỐI ĐƠN ĐIỆU',
        [
          { text: 'Mảng đã sắp tăng dần (N = 8):', fill: 'var(--muted)' },
          { text: `L = ${cur.L + 1} (A[L]=${A[cur.L]}), R = ${cur.R + 1} (A[R]=${A[cur.R]})`, fill: 'var(--fg)' },
          { text: cur.act, fill: ok ? '#10b981' : '#d97706' },
          { text: 'Quy tắc: Tổng > 20 ⇒ dịch R sang trái', fill: '#e11d48' },
          { text: 'Quy tắc: Tổng < 20 ⇒ dịch L sang phải', fill: '#0ea5e9' },
          { text: `Số cặp khớp = 20 hiện tại: ${cur.cnt}`, fill: '#10b981' },
          { text: 'Độ phức tạp: 5 bước O(N) << 28 cặp O(N²)', fill: '#7c3aed' }
        ],
        st > 3 ? '🎯 Đáp số: 3 cặp (4,16),(6,14),(9,11)!' : 'Thu hẹp L → ← R không bỏ sót cặp nào',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hai Con Trỏ Trên Mảng Tăng Dần: Đếm Cặp A[i] + A[j] = 20</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="58" text-anchor="middle" font-size="10.3" font-weight="900" fill="#d97706">BƯỚC ${idx + 1}/5 • TỔNG HIỆN TẠI = ${sum}</text>
        ${arcs}
        ${cells}
        <text x="137" y="214" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">Các cặp khớp: (4,16), (6,14), (9,11)</text>
        <text x="137" y="244" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Đã đếm được: ${cur.cnt} / 3 cặp</text>
        ${card}
      `;
      el.querySelector('#v30-322a-lbl').textContent = `Bước ${idx + 1}/5: A[${cur.L + 1}]+A[${cur.R + 1}] = ${sum}`;
      el.querySelector('#v30-322a-info').innerHTML = `Bước ${idx + 1}: <code>${cur.act}</code> • Kết quả toàn mảng: <b>3 cặp</b> <code>(4, 16), (6, 14), (9, 11)</code>.`;
    }

    sl.addEventListener('input', () => { idx = parseInt(sl.value, 10); if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 1, 2, 3, 4][s] || 0;
      sl.value = String(idx);
      render();
    };
    render();
  };

  regVar('322-2', 'Cửa Sổ Trượt Co Giãn O(N): Đoạn Con Dài Nhất Có Tổng ≤ 8', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho mảng 9 số nguyên dương <code>A = [3, 1, 2, 1, 3, 1, 1, 2, 6]</code>. Tìm độ dài lớn nhất của đoạn con liên tiếp có tổng <code>≤ 8</code>.',
    '👣 <b>Bước 1/4:</b> Vì mọi <code>A[i] &gt; 0</code> nên khi mở rộng đầu phải <code>R</code>, tổng cửa sổ tăng đơn điệu; hễ <code>sum &gt; 8</code> ta chỉ cần nhích đầu trái <code>L++</code> (không bao giờ lùi lại)!',
    '🔎 <b>Bước 2/4:</b> Kéo <code>R = 1..4</code> được <code>[3, 1, 2, 1]</code> (tổng <code>7</code>, dài <code>4</code>). Khi <code>R = 5</code> (thêm <code>3</code>, tổng <code>10 &gt; 8</code>) ⇒ nhả <code>A[1] = 3</code> còn <code>[1, 2, 1, 3]</code> (tổng <code>7</code>)!',
    '📐 <b>Bước 3/4:</b> Tiến <code>R = 6</code> (thêm <code>1</code>): cửa sổ <code>A[2..6] = [1, 2, 1, 3, 1]</code> có tổng đúng bằng <code>8 ≤ 8</code> ⇒ lập kỷ lục <b>độ dài 5 phần tử</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tiếp tục trượt tới <code>R = 9</code> (<code>[2, 1, 3, 1, 1]</code> và <code>[1, 3, 1, 1, 2]</code> cũng dài <code>5</code>, không đoạn nào dài <code>6</code>) ⇒ Kỷ lục <b>5 phần tử</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-322b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪟 Đẩy biên phải cửa sổ <b id="v30-322b-lbl" class="readout-mono">R = 6 → [2..6] dài 5</b></span>
          <input id="v30-322b-sl" type="range" min="0" max="8" value="5" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-322b-info"></div>
      </div>
    `;
    const A = [3, 1, 2, 1, 3, 1, 1, 2, 6];
    // Precompute valid L for each R (0..8) with sum not exceeding 8
    const states = [];
    let L = 0, sAcc = 0, best = 0;
    for (let R = 0; R < 9; R++) {
      sAcc += A[R];
      while (sAcc > 8) { sAcc -= A[L]; L++; }
      const len = R - L + 1;
      if (len > best) best = len;
      states.push({ L, R, sum: sAcc, len, best });
    }
    let st = 0, rIdx = 5;
    const svg = el.querySelector('#v30-322b-svg'), sl = el.querySelector('#v30-322b-sl');

    function render() {
      const cur = states[rIdx];
      let cells = '';
      for (let i = 0; i < 9; i++) {
        const cx = 29 + i * 26;
        const inWin = i > cur.L - 1 && i < cur.R + 1;
        cells += `
          <rect x="${cx - 11.5}" y="108" width="23" height="34" rx="4" fill="${inWin ? 'rgba(16,185,129,0.22)' : 'var(--card)'}" stroke="${inWin ? '#10b981' : 'var(--border)'}" stroke-width="${inWin ? 2.1 : 1.2}"/>
          <text x="${cx}" y="129" text-anchor="middle" font-size="10.8" font-weight="900" fill="var(--fg)">${A[i]}</text>
          <text x="${cx}" y="96" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">${i + 1}</text>
        `;
      }
      const lx = 29 + cur.L * 26, rx = 29 + cur.R * 26;
      const ptrSvg = cur.L === cur.R
        ? `<text x="${lx}" y="164" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0ea5e9">L=R</text>`
        : `<text x="${lx}" y="164" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0ea5e9">L</text><text x="${rx}" y="164" text-anchor="middle" font-size="10.2" font-weight="900" fill="#e11d48">R</text>`;

      const card = renderInfoCard(
        'CỬA SỔ TRƯỢT CO GIÃN (SUM ≤ 8)',
        [
          { text: `Cửa sổ hiện tại: [${cur.L + 1} .. ${cur.R + 1}]`, fill: 'var(--fg)' },
          { text: `Tổng trong cửa sổ: Sum = ${cur.sum} ≤ 8`, fill: '#0ea5e9' },
          { text: `Độ dài hiện tại: R − L + 1 = ${cur.len}`, fill: cur.len === 5 ? '#10b981' : '#d97706' },
          { text: 'Mỗi phần tử vào 1 lần, ra tối đa 1 lần', fill: 'var(--muted)' },
          { text: '⇒ Tổng số thao tác ≤ 2N = 18 bước!', fill: '#7c3aed' },
          { text: 'Đoạn tối ưu mẫu: [1, 2, 1, 3, 1] = 8', fill: '#10b981' },
          { text: `Kỷ lục lớn nhất tới R=${cur.R + 1}: ${cur.best}`, fill: '#10b981' }
        ],
        st > 3 ? '🎯 Độ dài lớn nhất = 5 phần tử!' : 'Trượt R sang phải, co L khi Sum > 8',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cửa Sổ Trượt Co Giãn O(N): Đoạn Liên Tiếp Tổng Không Quá 8</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="58" text-anchor="middle" font-size="10.3" font-weight="900" fill="#d97706">KHUNG TRƯỢT [${cur.L + 1}..${cur.R + 1}] • TỔNG = ${cur.sum}/8</text>
        ${cells}
        ${ptrSvg}
        <rect x="30" y="192" width="214" height="14" rx="7" fill="var(--card)" stroke="var(--border)"/>
        <rect x="30" y="192" width="${(cur.sum / 8) * 214}" height="14" rx="7" fill="#10b981" opacity="0.8"/>
        <text x="137" y="236" text-anchor="middle" font-size="10.8" font-weight="900" fill="#10b981">Độ dài hiện tại: ${cur.len} | Max = ${cur.best}</text>
        ${card}
      `;
      el.querySelector('#v30-322b-lbl').textContent = `R = ${cur.R + 1} → [${cur.L + 1}..${cur.R + 1}] (Tổng ${cur.sum}, Dài ${cur.len})`;
      el.querySelector('#v30-322b-info').innerHTML = `Cửa sổ <code>A[${cur.L + 1}..${cur.R + 1}] = [${A.slice(cur.L, cur.R + 1).join(', ')}]</code> có tổng <code>${cur.sum} ≤ 8</code>, độ dài <code>${cur.len}</code> • Đáp số cực đại: <b>5 phần tử</b>.`;
    }

    sl.addEventListener('input', () => { rIdx = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      rIdx = [3, 4, 5, 6, 5][s] ?? 5;
      sl.value = String(rIdx);
      render();
    };
    render();
  });

  regVar('322-3', 'Cửa Sổ Cố Định k = 3 Giây: Công Thức Trượt S_mới = S_cũ − A[ra] + A[vào]', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Lưu lượng gói tin trong 8 giây là <code>A = [5, 2, 8, 6, 3, 9, 4, 7]</code>. Tìm tổng lưu lượng lớn nhất trong <code>k = 3</code> giây liên tiếp.',
    '👣 <b>Bước 1/4:</b> Tính tổng cửa sổ đầu tiên <code>W₁ = A[1] + A[2] + A[3] = 5 + 2 + 8 = 15</code>!',
    '🔎 <b>Bước 2/4:</b> Mỗi bước dịch sang phải 1 ô, cập nhật trong <code>O(1)</code> bằng công thức <code>S<sub>mới</sub> = S<sub>cũ</sub> − A[ra] + A[vào]</code>: <code>W₂ = 15 − 5 + 6 = 16</code>; <code>W₃ = 16 − 2 + 3 = 17</code>!',
    '📐 <b>Bước 3/4:</b> Trượt tiếp: <code>W₄ [6,3,9] = 17 − 8 + 9 = 18</code>; <code>W₅ [3,9,4] = 18 − 6 + 4 = 16</code>; và <code>W₆ [9,4,7] = 16 − 3 + 7 = 20</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> So sánh 6 cửa sổ <code>[15, 16, 17, 18, 16, 20]</code> ⇒ Tổng lưu lượng cực đại trong 3 giây liên tiếp là <b>20</b> (tại <code>[9, 4, 7]</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-322c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⏱️ Vị trí khung trượt <code>k = 3</code>: <b id="v30-322c-lbl" class="readout-mono">Khung #6 [9, 4, 7] = 20</b></span>
          <input id="v30-322c-sl" type="range" min="0" max="5" value="5" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-322c-info"></div>
      </div>
    `;
    const A = [5, 2, 8, 6, 3, 9, 4, 7];
    const wSums = [15, 16, 17, 18, 16, 20];
    let st = 0, wIdx = 5;
    const svg = el.querySelector('#v30-322c-svg'), sl = el.querySelector('#v30-322c-sl');

    function render() {
      let bars = '';
      for (let i = 0; i < 8; i++) {
        const cx = 31 + i * 29;
        const inW = i > wIdx - 1 && i < wIdx + 3;
        const h = A[i] * 12;
        const col = inW ? (wIdx === 5 ? '#10b981' : '#0ea5e9') : 'var(--muted)';
        bars += `
          <rect x="${cx - 11}" y="${196 - h}" width="22" height="${h}" rx="4" fill="${col}" opacity="${inW ? 0.85 : 0.3}"/>
          <text x="${cx}" y="${190 - h}" text-anchor="middle" font-size="10.2" font-weight="900" fill="${inW ? col : 'var(--fg)'}">${A[i]}</text>
          <text x="${cx}" y="214" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">s${i + 1}</text>
        `;
      }
      const frameX = 31 + wIdx * 29 - 14;
      const transTxt = wIdx === 0
        ? 'Khởi tạo W₁ = 5 + 2 + 8 = 15'
        : `W${wIdx + 1} = ${wSums[wIdx - 1]} − ${A[wIdx - 1]} (ra) + ${A[wIdx + 2]} (vào) = ${wSums[wIdx]}`;

      const card = renderInfoCard(
        'CỬA SỔ TRƯỢT CỐ ĐỊNH K = 3',
        [
          { text: `Đang chọn khung W${wIdx + 1}: giây ${wIdx + 1}..${wIdx + 3}`, fill: 'var(--fg)' },
          { text: `3 phần tử: [${A[wIdx]}, ${A[wIdx + 1]}, ${A[wIdx + 2]}]`, fill: '#0ea5e9' },
          { text: transTxt, fill: '#d97706' },
          { text: '6 tổng cửa sổ: 15, 16, 17, 18, 16, 20', fill: 'var(--muted)' },
          { text: 'Cập nhật O(1) không cần cộng lại từ đầu', fill: '#7c3aed' },
          { text: 'Đỉnh lưu lượng tại s6..s8: 9 + 4 + 7', fill: '#10b981' },
          { text: `Tổng hiện tại = ${wSums[wIdx]} (Max = 20)`, fill: wSums[wIdx] === 20 ? '#10b981' : 'var(--fg)' }
        ],
        st > 3 ? '🎯 Tổng lớn nhất = 20!' : 'Duyệt 6 vị trí tìm tổng cực đại',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cửa Sổ Cố Định k = 3: Tìm Tổng Lưu Lượng Cực Đại O(N)</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <rect x="${frameX}" y="68" width="86" height="132" rx="7" fill="none" stroke="${wIdx === 5 ? '#10b981' : '#0ea5e9'}" stroke-width="2.2" stroke-dasharray="4 2"/>
        ${bars}
        <text x="137" y="246" text-anchor="middle" font-size="10.8" font-weight="900" fill="${wIdx === 5 ? '#10b981' : '#0ea5e9'}">Tổng khung W${wIdx + 1} = ${wSums[wIdx]} ${wIdx === 5 ? '(CỰC ĐẠI!)' : ''}</text>
        ${card}
      `;
      el.querySelector('#v30-322c-lbl').textContent = `W${wIdx + 1} [${A[wIdx]}, ${A[wIdx + 1]}, ${A[wIdx + 2]}] = ${wSums[wIdx]}`;
      el.querySelector('#v30-322c-info').innerHTML = `${transTxt} • Giá trị lớn nhất toàn dãy là <code>9 + 4 + 7 =</code> <b>20</b>.`;
    }

    sl.addEventListener('input', () => { wIdx = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      wIdx = [0, 0, 2, 3, 5][s] ?? 5;
      sl.value = String(wIdx);
      render();
    };
    render();
  });

  regVar('322-4', 'Hai Con Trỏ Tham Lam Chứa Nước: H = [3, 8, 4, 6, 9, 5] → S_max = 24', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sáu vách ngăn tại <code>x = 1..6</code> có độ cao <code>H = [3, 8, 4, 6, 9, 5]</code>. Tìm diện tích chứa nước lớn nhất <code>S = (j − i) × min(H[i], H[j])</code>.',
    '👣 <b>Bước 1/4:</b> Bắt đầu rộng nhất <code>(i=1, j=6)</code>: <code>S = (6 − 1) × min(3, 5) = 5 × 3 = 15</code>. Quy tắc bất biến: <b>luôn dịch vách thấp hơn</b> (vì giữ vách thấp chỉ làm đáy hẹp đi mà mực nước không thể cao thêm)!',
    '🔎 <b>Bước 2/4:</b> Dịch <code>i → 2</code> (do <code>H[1]=3 &lt; H[6]=5</code>): cặp <code>(2, 6)</code> cho <code>S = (6 − 2) × min(8, 5) = 4 × 5 = 20</code>!',
    '📐 <b>Bước 3/4:</b> Dịch <code>j ← 5</code> (do <code>H[6]=5 &lt; H[2]=8</code>): cặp <code>(2, 5)</code> có độ cao <code>(8, 9)</code> cho <code>S = (5 − 2) × min(8, 9) = 3 × 8 = 24</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Các bước thu hẹp cuối <code>(3, 5) → 8</code> và <code>(4, 5) → 6</code> đều nhỏ hơn ⇒ Diện tích nước lớn nhất là <b>24</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-322d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌊 Bước thu hẹp hai vách ngăn: <b id="v30-322d-lbl" class="readout-mono">Cặp (2, 5): 3 × 8 = 24</b></span>
          <input id="v30-322d-sl" type="range" min="0" max="4" value="2" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-322d-info"></div>
      </div>
    `;
    const H = [3, 8, 4, 6, 9, 5];
    const trace = [[0, 5], [1, 5], [1, 4], [2, 4], [3, 4]];
    let st = 0, step = 2;
    const svg = el.querySelector('#v30-322d-svg'), sl = el.querySelector('#v30-322d-sl');

    function render() {
      const [i, j] = trace[step];
      const wLvl = Math.min(H[i], H[j]);
      const area = (j - i) * wLvl;
      const sx = k => 42 + k * 38;
      const gy = 212;
      const sc = 15;

      let walls = '';
      for (let k = 0; k < 6; k++) {
        const active = k === i || k === j;
        walls += `
          <line x1="${sx(k)}" y1="${gy}" x2="${sx(k)}" y2="${gy - H[k] * sc}" stroke="${active ? '#e11d48' : 'var(--fg)'}" stroke-width="${active ? 4 : 2.4}"/>
          <text x="${sx(k)}" y="${gy - H[k] * sc - 7}" text-anchor="middle" font-size="10" font-weight="900" fill="${active ? '#e11d48' : 'var(--muted)'}">${H[k]}</text>
          <text x="${sx(k)}" y="229" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">x=${k + 1}</text>
        `;
      }

      const card = renderInfoCard(
        'BỂ CHỨA NƯỚC CỰC ĐẠI (TWO POINTERS)',
        [
          { text: `Cặp vách hiện tại: i = ${i + 1}, j = ${j + 1}`, fill: 'var(--fg)' },
          { text: `Độ rộng đáy: j − i = ${j - i}`, fill: '#0ea5e9' },
          { text: `Mực nước: min(${H[i]}, ${H[j]}) = ${wLvl}`, fill: '#0ea5e9' },
          { text: `Diện tích S = ${j - i} × ${wLvl} = ${area}`, fill: area === 24 ? '#10b981' : '#d97706' },
          { text: 'Bất biến: Luôn bỏ qua vách thấp hơn!', fill: '#7c3aed' },
          { text: 'Lộ trình S: 15 → 20 → 24 → 8 → 6', fill: 'var(--muted)' },
          { text: 'Đỉnh cực đại tại (x=2, x=5): 3 × 8 = 24', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Diện tích lớn nhất S_max = 24!' : 'Dịch con trỏ ở phía vách thấp hơn',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hai Con Trỏ Tham Lam: Bể Chứa Nước Lớn Nhất S = 24</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <rect x="${sx(i)}" y="${gy - wLvl * sc}" width="${sx(j) - sx(i)}" height="${wLvl * sc}" fill="rgba(14,165,233,0.25)" stroke="#0ea5e9" stroke-dasharray="3 2"/>
        <line x1="26" y1="${gy}" x2="248" y2="${gy}" stroke="var(--fg)" stroke-width="1.5"/>
        ${walls}
        <text x="137" y="252" text-anchor="middle" font-size="10.8" font-weight="900" fill="${area === 24 ? '#10b981' : '#0ea5e9'}">S(${i + 1}, ${j + 1}) = ${j - i} × ${wLvl} = ${area}</text>
        ${card}
      `;
      el.querySelector('#v30-322d-lbl').textContent = `Bước ${step + 1}/5: (x=${i + 1}, x=${j + 1}) → S = ${area}`;
      el.querySelector('#v30-322d-info').innerHTML = `Giữa vách <code>x = 2 (cao 8)</code> và <code>x = 5 (cao 9)</code>, diện tích nước đạt đỉnh <code>(5 − 2) × min(8, 9) = 3 × 8 =</code> <b>24</b>.`;
    }

    sl.addEventListener('input', () => { step = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      step = [0, 0, 1, 2, 2][s] ?? 2;
      sl.value = String(step);
      render();
    };
    render();
  });

  // ==========================================================================
  // 323-1..4: TÌM KIẾM NHỊ PHÂN TRÊN TẬP KẾT QUẢ (BINARY SEARCH ON ANSWER)
  // ==========================================================================
  ECAP.g8_bsearch_on_answer = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Có 4 thanh gỗ dài <code>[20, 15, 11, 26] cm</code>. Cần cắt ra ít nhất <code>7</code> đoạn bằng nhau có độ dài nguyên <code>L cm</code>. Tìm <code>L</code> lớn nhất.',
    '👣 <b>Bước 1/4:</b> Xây dựng hàm kiểm tra <code>check(L) = ⌊20/L⌋ + ⌊15/L⌋ + ⌊11/L⌋ + ⌊26/L⌋ ≥ 7</code>. Khi <code>L</code> tăng, số đoạn cắt được giảm đơn điệu ⇒ dãy <code>[T, T, ..., T, F, F, ...]</code>!',
    '🔎 <b>Bước 2/4:</b> Chặt nhị phân trên <code>[1..26]</code>: thử <code>mid = 13</code> được <code>1+1+0+2 = 4 &lt; 7 (F)</code> ⇒ hạ <code>hi = 12</code>; thử <code>mid = 6</code> được <code>3+2+1+4 = 10 ≥ 7 (T)</code> ⇒ nâng <code>lo = 6</code>!',
    '📐 <b>Bước 3/4:</b> Thu hẹp vách ngăn <code>T / F</code>: thử <code>L = 9</code> chỉ được <code>2 + 1 + 1 + 2 = 6 &lt; 7 (F)</code>; trong khi tại <code>L = 8</code> được <code>2 + 1 + 1 + 3 = 7 ≥ 7 (T)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị <code>T</code> cuối cùng trước vách sụt giảm <code>F</code> chính là độ dài nguyên lớn nhất <code>L<sub>max</sub> =</code> <b>8 cm</b>!'
  ];

  REG.g8_bsearch_on_answer = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-323a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪚 Thử độ dài đoạn cắt <b id="v30-323a-lbl" class="readout-mono">L = 8 cm → 7 đoạn (TRUE ✓)</b></span>
          <input id="v30-323a-sl" type="range" min="5" max="12" value="8" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-323a-info"></div>
      </div>
    `;
    const W = [20, 15, 11, 26];
    let st = 0, Lv = 8;
    const svg = el.querySelector('#v30-323a-svg'), sl = el.querySelector('#v30-323a-sl');

    function cntPieces(L) {
      return W.reduce((acc, w) => acc + Math.floor(w / L), 0);
    }

    function render() {
      const pieces = W.map(w => Math.floor(w / Lv));
      const tot = pieces[0] + pieces[1] + pieces[2] + pieces[3];
      const ok = tot > 6;

      let planks = '';
      W.forEach((w, idx) => {
        const y = 52 + idx * 30;
        const sc = 6.2;
        planks += `<rect x="30" y="${y}" width="${w * sc}" height="18" rx="3" fill="var(--card)" stroke="var(--border)"/>`;
        for (let p = 0; p < pieces[idx]; p++) {
          planks += `<rect x="${30 + p * Lv * sc}" y="${y}" width="${Lv * sc - 1.5}" height="18" rx="2" fill="${ok ? 'rgba(16,185,129,0.28)' : 'rgba(225,29,72,0.2)'}" stroke="${ok ? '#10b981' : '#e11d48'}" stroke-width="1.2"/>`;
        }
        planks += `<text x="234" y="${y + 13}" text-anchor="end" font-size="9.8" font-weight="900" fill="var(--fg)">${w}→${pieces[idx]}</text>`;
      });

      let boolBar = '';
      for (let k = 5; k < 13; k++) {
        const cx = 36 + (k - 5) * 28;
        const pass = cntPieces(k) > 6;
        const sel = k === Lv;
        boolBar += `
          <rect x="${cx - 12}" y="192" width="24" height="24" rx="4" fill="${pass ? 'rgba(16,185,129,0.22)' : 'rgba(225,29,72,0.18)'}" stroke="${sel ? '#7c3aed' : (pass ? '#10b981' : '#e11d48')}" stroke-width="${sel ? 2.4 : 1.2}"/>
          <text x="${cx}" y="208" text-anchor="middle" font-size="10" font-weight="900" fill="${pass ? '#10b981' : '#e11d48'}">${pass ? 'T' : 'F'}</text>
          <text x="${cx}" y="236" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${k}</text>
        `;
      }

      const card = renderInfoCard(
        'CHẶT NHỊ PHÂN TRÊN TẬP KẾT QUẢ',
        [
          { text: 'Gỗ: [20, 15, 11, 26] • Cần ≥ 7 đoạn', fill: 'var(--fg)' },
          { text: `Thử L = ${Lv}: ${pieces.join(' + ')} = ${tot} đoạn`, fill: ok ? '#10b981' : '#e11d48' },
          { text: ok ? '✓ Đủ ≥ 7 đoạn (check = TRUE)' : '✗ Thiếu < 7 đoạn (check = FALSE)', fill: ok ? '#10b981' : '#e11d48' },
          { text: 'Dãy đơn điệu: [T, T, T, T | F, F, F, F]', fill: '#0ea5e9' },
          { text: 'Tại L = 8: 2 + 1 + 1 + 3 = 7 đoạn (T)', fill: '#10b981' },
          { text: 'Tại L = 9: 2 + 1 + 1 + 2 = 6 đoạn (F)', fill: '#e11d48' },
          { text: 'Ranh giới T cuối cùng nằm đúng ở L = 8', fill: '#7c3aed' }
        ],
        st > 3 ? '🎯 Độ dài lớn nhất L = 8 cm!' : 'Tìm chữ T cuối cùng trước dãy F',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Chặt Nhị Phân Kết Quả (Cắt Gỗ): Ranh Giới T → F Tại L = 8</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${planks}
        <text x="137" y="183" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">THANH BOOLEAN ĐƠN ĐIỆU L = 5..12:</text>
        ${boolBar}
        ${card}
      `;
      el.querySelector('#v30-323a-lbl').textContent = `L = ${Lv} cm → ${tot} đoạn (${ok ? 'TRUE ✓' : 'FALSE ✗'})`;
      el.querySelector('#v30-323a-info').innerHTML = `Với <code>L = ${Lv}</code>: <code>⌊20/${Lv}⌋ + ⌊15/${Lv}⌋ + ⌊11/${Lv}⌋ + ⌊26/${Lv}⌋ = ${tot}</code> • Ranh giới <code>L = 8 (7 đoạn, T) | L = 9 (6 đoạn, F)</code> ⇒ <b>L = 8 cm</b>.`;
    }

    sl.addEventListener('input', () => { Lv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      Lv = [10, 6, 9, 8, 8][s] ?? 8;
      sl.value = String(Lv);
      render();
    };
    render();
  };

  regVar('323-2', 'Chặt Nhị Phân Tải Trọng Xe Tải: 6 Kiện Hàng [4, 7, 3, 5, 6, 8] Tối Đa 3 Chuyến', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sáu kiện hàng theo thứ tự cố định <code>[4, 7, 3, 5, 6, 8]</code> tấn. Tìm tải trọng nhỏ nhất <code>W</code> để chở hết bằng tối đa <code>3</code> chuyến xe liên tiếp.',
    '👣 <b>Bước 1/4:</b> Chặn miền tìm kiếm: xe phải chở nổi kiện nặng nhất nên <code>lo = max(A) = 8</code>; chở 1 chuyến hết sạch là <code>hi = sum(A) = 33</code>!',
    '🔎 <b>Bước 2/4:</b> Hàm tham lam <code>check(W)</code>: chất tuần tự các kiện lên chuyến hiện tại chừng nào tổng <code>≤ W</code>; vượt <code>W</code> thì mở chuyến mới. Dãy trạng thái có dạng <code>[F, F, ..., F, T, T, ...]</code>!',
    '📐 <b>Bước 3/4:</b> Thử <code>W = 13</code>: các chuyến <code>[4,7]=11</code>, <code>[3,5]=8</code>, <code>[6]=6</code>, <code>[8]=8</code> mất <code>4 chuyến &gt; 3 (F)</code>! Tăng lên <code>W = 14</code>: <code>[4,7,3]=14</code>, <code>[5,6]=11</code>, <code>[8]=8</code> vừa khít <code>3 chuyến (T)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Điểm <code>TRUE</code> đầu tiên trên dãy đơn điệu chính là tải trọng tối thiểu <code>W<sub>min</sub> =</code> <b>14 tấn</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-323b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚚 Thử tải trọng xe <b id="v30-323b-lbl" class="readout-mono">W = 14 tấn → 3 chuyến (TRUE ✓)</b></span>
          <input id="v30-323b-sl" type="range" min="10" max="17" value="14" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-323b-info"></div>
      </div>
    `;
    const A = [4, 7, 3, 5, 6, 8];
    let st = 0, Wv = 14;
    const svg = el.querySelector('#v30-323b-svg'), sl = el.querySelector('#v30-323b-sl');

    function packTrips(W) {
      const groups = [[]];
      let cur = 0;
      A.forEach(x => {
        if (cur + x > W) { groups.push([x]); cur = x; }
        else { groups[groups.length - 1].push(x); cur += x; }
      });
      return groups;
    }

    function render() {
      const groups = packTrips(Wv);
      const ok = groups.length < 4;
      const cols = ['#0ea5e9', '#10b981', '#d97706', '#e11d48', '#7c3aed'];

      let tripSvg = '';
      groups.slice(0, 4).forEach((g, idx) => {
        const y = 54 + idx * 28;
        const gSum = g.reduce((p, q) => p + q, 0);
        tripSvg += `
          <rect x="26" y="${y}" width="${(gSum / 17) * 112}" height="20" rx="4" fill="${cols[idx]}" opacity="0.78"/>
          <text x="248" y="${y + 14}" text-anchor="end" font-size="9.4" font-weight="900" fill="var(--fg)">#${idx + 1}:[${g.join('+')}] = ${gSum}</text>
        `;
      });

      let boolBar = '';
      for (let k = 10; k < 18; k++) {
        const cx = 36 + (k - 10) * 28;
        const pass = packTrips(k).length < 4;
        const sel = k === Wv;
        boolBar += `
          <rect x="${cx - 12}" y="192" width="24" height="24" rx="4" fill="${pass ? 'rgba(16,185,129,0.22)' : 'rgba(225,29,72,0.18)'}" stroke="${sel ? '#7c3aed' : (pass ? '#10b981' : '#e11d48')}" stroke-width="${sel ? 2.4 : 1.2}"/>
          <text x="${cx}" y="208" text-anchor="middle" font-size="10" font-weight="900" fill="${pass ? '#10b981' : '#e11d48'}">${pass ? 'T' : 'F'}</text>
          <text x="${cx}" y="236" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${k}</text>
        `;
      }

      const card = renderInfoCard(
        'CHẶT NHỊ PHÂN TẢI TRỌNG TỐI THIỂU',
        [
          { text: 'Hàng: [4, 7, 3, 5, 6, 8] • Tối đa 3 chuyến', fill: 'var(--fg)' },
          { text: 'Miền nhị phân: [max=8 .. sum=33]', fill: '#0ea5e9' },
          { text: `Thử W = ${Wv}: cần ${groups.length} chuyến (${ok ? 'TRUE' : 'FALSE'})`, fill: ok ? '#10b981' : '#e11d48' },
          { text: 'W = 13: [4,7], [3,5], [6], [8] → 4 chuyến (F)', fill: '#e11d48' },
          { text: 'W = 14: [4,7,3], [5,6], [8] → 3 chuyến (T)', fill: '#10b981' },
          { text: 'Dãy đơn điệu: [F, F, F, F | T, T, T, T]', fill: '#7c3aed' },
          { text: 'Chữ T đầu tiên xuất hiện tại W = 14', fill: '#10b981' }
        ],
        st > 3 ? '🎯 Tải trọng nhỏ nhất W = 14 tấn!' : 'Tìm chữ T đầu tiên sau dãy F',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Chặt Nhị Phân Tải Trọng Xe: Ranh Giới F → T Tại W = 14</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${tripSvg}
        <text x="137" y="183" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">THANH ĐƠN ĐIỆU W = 10..17:</text>
        ${boolBar}
        ${card}
      `;
      el.querySelector('#v30-323b-lbl').textContent = `W = ${Wv} tấn → ${groups.length} chuyến (${ok ? 'TRUE ✓' : 'FALSE ✗'})`;
      el.querySelector('#v30-323b-info').innerHTML = `Tại <code>W = 14</code>: 3 chuyến <code>[4+7+3=14], [5+6=11], [8]</code> chở hết toàn bộ dãy (<code>W = 13</code> cần 4 chuyến) ⇒ <b>W = 14 tấn</b>.`;
    }

    sl.addEventListener('input', () => { Wv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      Wv = [11, 16, 13, 14, 14][s] ?? 14;
      sl.value = String(Wv);
      render();
    };
    render();
  });

  regVar('323-3', 'Max-Min Đặt 3 Trạm Phát Sóng Trên X = [1, 3, 6, 10, 15] → D_max = 5', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Năm cột mốc tại tọa độ <code>X = [1, 3, 6, 10, 15]</code>. Chọn <code>3</code> cột mốc đặt trạm phát sóng sao cho khoảng cách ngắn nhất <code>D</code> giữa hai trạm là lớn nhất.',
    '👣 <b>Bước 1/4:</b> Bài toán kinh điển <b>Max–Min (Aggressive Cows)</b>: kiểm tra <code>check(D)</code> bằng tham lam — luôn đặt trạm #1 tại đầu mút <code>X[1] = 1</code> để chừa nhiều không gian nhất phía sau!',
    '🔎 <b>Bước 2/4:</b> Từ trạm vừa đặt ở <code>last</code>, nhảy tới cột mốc đầu tiên thỏa <code>X[i] ≥ last + D</code>. Nếu đặt đủ <code>≥ 3</code> trạm thì <code>check(D) = TRUE</code>!',
    '📐 <b>Bước 3/4:</b> Thử <code>D = 5</code>: đặt tại <code>1 → 6 (6−1=5 ≥ 5) → 15 (15−6=9 ≥ 5)</code> đủ <code>3 trạm (TRUE)</code>! Thử <code>D = 6</code>: <code>1 → 10</code> rồi <code>15 − 10 = 5 &lt; 6</code> chỉ đặt được <code>2 trạm (FALSE)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ranh giới chuyển trạng thái <code>D = 5 (T) | D = 6 (F)</code> khẳng định khoảng cách ngắn nhất cực đại là <b>D = 5</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-323c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📡 Thử khoảng cách tối thiểu <b id="v30-323c-lbl" class="readout-mono">D = 5 → Đặt đủ 3 trạm {1, 6, 15} ✓</b></span>
          <input id="v30-323c-sl" type="range" min="2" max="8" value="5" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-323c-info"></div>
      </div>
    `;
    const X = [1, 3, 6, 10, 15];
    let st = 0, Dv = 5;
    const svg = el.querySelector('#v30-323c-svg'), sl = el.querySelector('#v30-323c-sl');

    function placeTowers(D) {
      const picked = [X[0]];
      for (let i = 1; i < X.length; i++) {
        if (X[i] - picked[picked.length - 1] > D - 1) picked.push(X[i]);
      }
      return picked;
    }

    function render() {
      const picked = placeTowers(Dv);
      const ok = picked.length > 2;
      const sx = x => 22 + x * 14.5;

      let nodes = `<line x1="28" y1="114" x2="246" y2="114" stroke="var(--fg)" stroke-width="1.6"/>`;
      X.forEach(x => {
        const has = picked.includes(x);
        nodes += `
          <circle cx="${sx(x)}" cy="114" r="${has ? 7 : 4.5}" fill="${has ? (ok ? '#10b981' : '#e11d48') : 'var(--card)'}" stroke="${has ? (ok ? '#10b981' : '#e11d48') : 'var(--muted)'}" stroke-width="2"/>
          <text x="${sx(x)}" y="138" text-anchor="middle" font-size="10" font-weight="900" fill="${has ? 'var(--fg)' : 'var(--muted)'}">${x}</text>
          ${has ? `<text x="${sx(x)}" y="94" text-anchor="middle" font-size="10.2" font-weight="900" fill="${ok ? '#10b981' : '#e11d48'}">▲</text>` : ''}
        `;
      });

      let boolBar = '';
      for (let k = 2; k < 9; k++) {
        const cx = 42 + (k - 2) * 31;
        const pass = placeTowers(k).length > 2;
        const sel = k === Dv;
        boolBar += `
          <rect x="${cx - 13}" y="190" width="26" height="24" rx="4" fill="${pass ? 'rgba(16,185,129,0.22)' : 'rgba(225,29,72,0.18)'}" stroke="${sel ? '#7c3aed' : (pass ? '#10b981' : '#e11d48')}" stroke-width="${sel ? 2.4 : 1.2}"/>
          <text x="${cx}" y="206" text-anchor="middle" font-size="10" font-weight="900" fill="${pass ? '#10b981' : '#e11d48'}">${pass ? 'T' : 'F'}</text>
          <text x="${cx}" y="234" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${k}</text>
        `;
      }

      const card = renderInfoCard(
        'THAM LAM + CHẶT NHỊ PHÂN MAX–MIN',
        [
          { text: 'Tọa độ cột mốc: X = [1, 3, 6, 10, 15]', fill: 'var(--fg)' },
          { text: 'Tham lam: Trạm #1 luôn cắm tại X = 1', fill: '#0ea5e9' },
          { text: `Thử D = ${Dv}: đặt tại {${picked.join(', ')}}`, fill: ok ? '#10b981' : '#e11d48' },
          { text: `Số trạm đặt được: ${picked.length}/3 (${ok ? 'TRUE' : 'FALSE'})`, fill: ok ? '#10b981' : '#e11d48' },
          { text: 'D = 5: {1, 6, 15} → khoảng cách 5 và 9 ✓', fill: '#10b981' },
          { text: 'D = 6: {1, 10} → thiếu trạm thứ 3 ✗', fill: '#e11d48' },
          { text: 'Chữ T cuối cùng đạt tại D = 5', fill: '#7c3aed' }
        ],
        st > 3 ? '🎯 Khoảng cách lớn nhất D = 5!' : 'Ranh giới T → F nằm giữa 5 và 6',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Bài Toán Đặt Trạm Phát Sóng Max–Min: X = [1, 3, 6, 10, 15]</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="137" y="58" text-anchor="middle" font-size="10.3" font-weight="900" fill="#d97706">THAM LAM ĐẶT TRẠM VỚI KHOẢNG CÁCH ≥ ${Dv}</text>
        ${nodes}
        <text x="137" y="176" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">DÃY ĐƠN ĐIỆU D = 2..8:</text>
        ${boolBar}
        ${card}
      `;
      el.querySelector('#v30-323c-lbl').textContent = `D = ${Dv} → {${picked.join(', ')}} (${picked.length} trạm — ${ok ? 'TRUE ✓' : 'FALSE ✗'})`;
      el.querySelector('#v30-323c-info').innerHTML = `Với <code>D = 5</code>, đặt 3 trạm tại <code>{1, 6, 15}</code> (khoảng cách <code>5</code> và <code>9</code>); với <code>D = 6</code> chỉ đặt được 2 trạm <code>{1, 10}</code> ⇒ <b>D = 5</b>.`;
    }

    sl.addEventListener('input', () => { Dv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      Dv = [3, 4, 6, 5, 5][s] ?? 5;
      sl.value = String(Dv);
      render();
    };
    render();
  });

  regVar('323-4', 'Ba Máy In 3D Song Song (2, 3, 6 Phút) & Bẫy Làm Tròn Xuống Tại T = 20 vs T = 21', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba máy in 3D chạy song song mất lần lượt <code>2 phút</code>, <code>3 phút</code> và <code>6 phút</code> cho mỗi chi tiết. Cần ít nhất bao nhiêu phút để in đủ <code>20</code> chi tiết?',
    '👣 <b>Bước 1/4:</b> Sau <code>T</code> phút, mỗi máy chỉ tính các chi tiết <b>đã in hoàn tất</b> (phần lẻ chưa xong không cộng gộp được!): <code>f(T) = ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋</code>!',
    '🔎 <b>Bước 2/4:</b> Cảnh giác <b>bẫy vận tốc trung bình</b>: tổng tốc độ <code>1/2 + 1/3 + 1/6 = 1 chi tiết/phút</code> dễ làm nhầm đáp số là <code>20 phút</code>!',
    '📐 <b>Bước 3/4:</b> Kiểm tra trực tiếp tại <code>T = 20</code>: <code>⌊20/2⌋ + ⌊20/3⌋ + ⌊20/6⌋ = 10 + 6 + 3 = 19 &lt; 20 (FALSE!)</code> vì máy #2 và #3 đang in dở!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sang phút <code>T = 21</code>: máy #2 vừa hoàn thành chi tiết thứ 7 ⇒ <code>⌊21/2⌋ + ⌊21/3⌋ + ⌊21/6⌋ = 10 + 7 + 3 = 20 ≥ 20 (TRUE!)</code> ⇒ Đáp số <b>21 phút</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-323d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⏲️ Thử thời gian chạy song song <b id="v30-323d-lbl" class="readout-mono">T = 21 phút → 10+7+3 = 20 ✓</b></span>
          <input id="v30-323d-sl" type="range" min="17" max="24" value="21" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-323d-info"></div>
      </div>
    `;
    let st = 0, Tv = 21;
    const svg = el.querySelector('#v30-323d-svg'), sl = el.querySelector('#v30-323d-sl');
    const totalAt = t => Math.floor(t / 2) + Math.floor(t / 3) + Math.floor(t / 6);

    function render() {
      const c1 = Math.floor(Tv / 2), c2 = Math.floor(Tv / 3), c3 = Math.floor(Tv / 6);
      const tot = c1 + c2 + c3;
      const ok = tot > 19;

      const machines = [
        { lbl: 'M1(2p)', step: 2, cnt: c1, col: '#0ea5e9', y: 60 },
        { lbl: 'M2(3p)', step: 3, cnt: c2, col: '#10b981', y: 98 },
        { lbl: 'M3(6p)', step: 6, cnt: c3, col: '#d97706', y: 136 }
      ];
      let tracks = '';
      machines.forEach(m => {
        const sc = 6.8;
        tracks += `<text x="22" y="${m.y + 14}" font-size="9.5" font-weight="900" fill="${m.col}">${m.lbl}</text>`;
        for (let i = 0; i < m.cnt; i++) {
          tracks += `<rect x="${66 + i * m.step * sc}" y="${m.y}" width="${m.step * sc - 1.5}" height="18" rx="2" fill="${m.col}" opacity="0.82"/>`;
        }
        const rem = Tv - m.cnt * m.step;
        if (rem > 0) {
          tracks += `<rect x="${66 + m.cnt * m.step * sc}" y="${m.y}" width="${rem * sc}" height="18" rx="2" fill="none" stroke="#e11d48" stroke-dasharray="2 2"/>`;
        }
        tracks += `<text x="248" y="${m.y + 14}" text-anchor="end" font-size="10" font-weight="900" fill="var(--fg)">${m.cnt}</text>`;
      });

      let boolBar = '';
      for (let k = 17; k < 25; k++) {
        const cx = 36 + (k - 17) * 28;
        const pass = totalAt(k) > 19;
        const sel = k === Tv;
        boolBar += `
          <rect x="${cx - 12}" y="192" width="24" height="24" rx="4" fill="${pass ? 'rgba(16,185,129,0.22)' : 'rgba(225,29,72,0.18)'}" stroke="${sel ? '#7c3aed' : (pass ? '#10b981' : '#e11d48')}" stroke-width="${sel ? 2.4 : 1.2}"/>
          <text x="${cx}" y="208" text-anchor="middle" font-size="10" font-weight="900" fill="${pass ? '#10b981' : '#e11d48'}">${pass ? 'T' : 'F'}</text>
          <text x="${cx}" y="236" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${k}</text>
        `;
      }

      const card = renderInfoCard(
        'MÁY IN SONG SONG & BẪY PHẦN NGUYÊN',
        [
          { text: 'Sản lượng: f(T) = ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋', fill: 'var(--fg)' },
          { text: '⚠ Bẫy cộng vận tốc: 20 / (1/2+1/3+1/6) = 20', fill: '#e11d48' },
          { text: 'Tại T = 20: 10 + 6 + 3 = 19 < 20 (FALSE!)', fill: '#e11d48' },
          { text: 'Tại T = 21: 10 + 7 + 3 = 20 ≥ 20 (TRUE!)', fill: '#10b981' },
          { text: `Đang thử T = ${Tv}: ${c1} + ${c2} + ${c3} = ${tot} chi tiết`, fill: ok ? '#10b981' : '#d97706' },
          { text: 'Nét đứt đỏ = chi tiết đang in dở (chưa tính)', fill: 'var(--muted)' },
          { text: 'Mốc TRUE đầu tiên trên trục là T = 21', fill: '#7c3aed' }
        ],
        st > 3 ? '🎯 Thời gian tối thiểu T = 21 phút!' : 'Kiểm tra phần nguyên ⌊T/tᵢ⌋ từng máy',
        st > 3
      );

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Ba Máy In Song Song: ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋ ≥ 20 (T = 21)</text>
        <rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        ${tracks}
        <text x="137" y="182" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">THANH ĐƠN ĐIỆU T = 17..24 PHÚT:</text>
        ${boolBar}
        ${card}
      `;
      el.querySelector('#v30-323d-lbl').textContent = `T = ${Tv} phút → ${c1}+${c2}+${c3} = ${tot} (${ok ? 'TRUE ✓' : 'FALSE ✗'})`;
      el.querySelector('#v30-323d-info').innerHTML = `Ở phút <code>20</code> chỉ xong <code>10 + 6 + 3 = 19</code> chi tiết (thiếu 1 do làm tròn xuống); đến phút <b>21</b> đạt đúng <code>10 + 7 + 3 = 20</code> chi tiết!`;
    }

    sl.addEventListener('input', () => { Tv = parseInt(sl.value, 10); if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      Tv = [18, 18, 20, 20, 21][s] ?? 21;
      sl.value = String(Tv);
      render();
    };
    render();
  });
})();
