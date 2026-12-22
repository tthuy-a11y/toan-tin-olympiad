/* ==========================================================================
   V30 — GRADE 9 INTERACTIVE 5-STAGE SVG VISUALIZER EXPANSION (28 EXAMS)
   Covers 7 Primary Archetypes + 21 Specialized Exam Variants:
   • 417-1..4: Radical Equations (Substitution t ≥ 2, Conjugate, Sum of Squares, Partial t-Discriminant)
   • 418-1..4: Nonlinear Systems (Symmetric I, Symmetric II 5 Pairs, Homogeneous Conics, Factorizable)
   • 419-1..4: Olympiad Inequalities (Weighted Engel/Titu, Nesbitt, UCT Tangent, Reverse-Sign Cauchy)
   • 420-1..4: Parabola y = x² & Viète Geometry on Oxy (x₁²+x₂²=10, Area △OAB=3, Linear y₁ Reduction, Tangent)
   • 421-1..4: Trigonometry, Heron & Circle Optimization (13-14-15 Heron+r, Apollonius AM², Orthocenter 4R², Bunyakovsky)
   • 422-1..4: Combinatorics & Dirichlet (Erdős {1..20} Divisibility, 6×6 Square 5 Points, 3×7 Mono-Rect, 12-Player Double Count)
   • 423-1..4: Graph BFS & Dynamic Programming (4×5 Maze BFS=13, 0/1 Knapsack=49, LIS=5, Coin Change DP=3)
   ========================================================================== */

(function () {
  const REG = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});
  const ECAP = window.VIZ_STAGE_CAPTIONS_EXT || (window.VIZ_STAGE_CAPTIONS_EXT = {});

  const gte = (a, b) => !(a < b);
  const lte = (a, b) => !(a > b);
  const clamp = (v, lo, hi) => (v < lo ? lo : (v > hi ? hi : v));

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  // Standardized right-side academic summary card (x in 272..506, centered at 389, Δy ≥ 23px)
  function cardSvg(hdr, r1, r2, r3, r4, b1, b2, ans, done) {
    const badgeFill = done ? 'rgba(16,185,129,0.16)' : 'rgba(217,119,6,0.14)';
    const badgeStroke = done ? '#10b981' : '#d97706';
    const ansColor = done ? '#10b981' : '#d97706';
    return `
      <rect x="272" y="36" width="234" height="226" rx="11" fill="var(--card)" stroke="var(--border)"/>
      <text x="389" y="57" text-anchor="middle" font-size="10.7" font-weight="900" fill="#d97706">${hdr}</text>
      <text x="389" y="80" text-anchor="middle" font-size="9.7" font-weight="800" fill="${r1.c || 'var(--fg)'}">${r1.t}</text>
      <text x="389" y="103" text-anchor="middle" font-size="9.7" font-weight="800" fill="${r2.c || 'var(--fg)'}">${r2.t}</text>
      <text x="389" y="126" text-anchor="middle" font-size="9.7" font-weight="800" fill="${r3.c || 'var(--muted)'}">${r3.t}</text>
      <text x="389" y="149" text-anchor="middle" font-size="9.7" font-weight="800" fill="${r4.c || 'var(--fg)'}">${r4.t}</text>
      <line x1="286" y1="164" x2="492" y2="164" stroke="var(--border)"/>
      <text x="389" y="185" text-anchor="middle" font-size="9.7" font-weight="800" fill="${b1.c || 'var(--muted)'}">${b1.t}</text>
      <text x="389" y="208" text-anchor="middle" font-size="9.7" font-weight="800" fill="${b2.c || 'var(--fg)'}">${b2.t}</text>
      <rect x="284" y="222" width="210" height="29" rx="7" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="1.3"/>
      <text x="389" y="241" text-anchor="middle" font-size="11.2" font-weight="900" fill="${ansColor}">${ans}</text>
    `;
  }

  // ==========================================================================
  // 417-1..4: PHƯƠNG TRÌNH VÔ TỈ (CĂN THỨC): ẨN PHỤ, LIÊN HỢP & ĐÁNH GIÁ
  // ==========================================================================
  ECAP.g9_radical_equations = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét phương trình <code>x² − 2x + 3√(x² − 2x + 5) = 13</code>. Vì <code>(x − 1)² + 4 ≥ 4</code> nên biểu thức dưới căn luôn dương với mọi <code>x ∈ ℝ</code>.',
    '👣 <b>Bước 1/4:</b> Đặt ẩn phụ <code>t = √(x² − 2x + 5)</code> với điều kiện chặt <code>t ≥ 2</code> (đạt cực tiểu <code>t = 2</code> tại đỉnh đối xứng <code>x = 1</code>). Khi đó <code>x² − 2x = t² − 5</code>.',
    '🔎 <b>Bước 2/4:</b> Thế vào phương trình: <code>(t² − 5) + 3t = 13 ⇔ t² + 3t − 18 = 0 ⇔ (t − 3)(t + 6) = 0</code>. Đối chiếu <code>t ≥ 2</code> ta loại <code>t = −6</code>, nhận duy nhất <code>t = 3</code>.',
    '📐 <b>Bước 3/4:</b> Trả ẩn <code>t = 3</code>: <code>√(x² − 2x + 5) = 3 ⇔ x² − 2x − 4 = 0</code> (<code>Δ\' = 5 &gt; 0</code>) cắt trục hoành tại hai nghiệm thực <code>x = 1 ± √5</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Theo định lý Viète cho <code>x² − 2x − 4 = 0</code>, tích tất cả các nghiệm thực là <b>x₁ · x₂ = −4</b>!'
  ];

  REG.g9_radical_equations = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-417a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Thăm dò hoành độ x: <b id="v30-417a-lbl" class="readout-mono">x = 1.00</b></span>
          <input id="v30-417a-sl" type="range" min="-240" max="440" step="5" value="100" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-417a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-417a-svg');
    const sl = el.querySelector('#v30-417a-sl');
    let st = 0, xv = 1.0;
    const f = x => x * x - 2 * x + 3 * Math.sqrt(x * x - 2 * x + 5) - 13;
    const x1 = 1 - Math.sqrt(5), x2 = 1 + Math.sqrt(5);
    const sx = x => 30 + ((x + 2.5) / 7.0) * 218;
    const sy = y => 152 - (y / 13.0) * 86;

    function render() {
      let pts = '';
      for (let i = 0; i < 71; i++) {
        const xi = -2.5 + (7.0 * i) / 70;
        const yi = clamp(f(xi), -9.2, 13.5);
        pts += `${sx(xi).toFixed(1)},${sy(yi).toFixed(1)} `;
      }
      const tv = Math.sqrt(xv * xv - 2 * xv + 5);
      const fv = f(xv);
      const px = sx(xv), py = sy(clamp(fv, -9.2, 13.5));
      const zY = sy(0);

      let marks = '';
      if (st > 0) {
        marks += `<line x1="${sx(1).toFixed(1)}" y1="54" x2="${sx(1).toFixed(1)}" y2="226" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.3"/>`;
        marks += `<circle cx="${sx(1).toFixed(1)}" cy="${sy(-8).toFixed(1)}" r="4.2" fill="#d97706"/>`;
        marks += `<text x="${sx(1).toFixed(1)}" y="228" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">Đỉnh x=1 (t=2)</text>`;
      }
      if (st > 2) {
        marks += `<circle cx="${sx(x1).toFixed(1)}" cy="${zY.toFixed(1)}" r="5" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>`;
        marks += `<circle cx="${sx(x2).toFixed(1)}" cy="${zY.toFixed(1)}" r="5" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>`;
        marks += `<text x="${sx(x1).toFixed(1)}" y="${(zY - 11).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#10b981">x₁≈−1.24</text>`;
        marks += `<text x="${sx(x2).toFixed(1)}" y="${(zY - 11).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#10b981">x₂≈3.24</text>`;
      }

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Ẩn Phụ Căn Thức: x² − 2x + 3√(x² − 2x + 5) = 13</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">Đồ thị f(x) = VT − 13 (đối xứng x = 1)</text>
        <line x1="28" y1="${zY.toFixed(1)}" x2="250" y2="${zY.toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.5"/>
        <line x1="${sx(0).toFixed(1)}" y1="60" x2="${sx(0).toFixed(1)}" y2="222" stroke="rgba(148,163,184,0.35)" stroke-width="1.1"/>
        <polyline points="${pts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.4"/>
        ${marks}
        <line x1="${px.toFixed(1)}" y1="${zY.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.4"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.8" fill="#7c3aed" stroke="var(--card)" stroke-width="1.4"/>
        <text x="139" y="253" text-anchor="middle" font-size="9.9" font-weight="800" fill="var(--fg)">x=${xv.toFixed(2)} ⇒ t=${tv.toFixed(2)}, f(x)=${fv.toFixed(2)}</text>
        ${cardSvg(
          'ĐẶT ẨN PHỤ CHẶN MIỀN t ≥ 2',
          { t: 't = √((x − 1)² + 4) ≥ 2', c: '#0ea5e9' },
          { t: st > 0 ? 'x² − 2x = t² − 5' : 'Biểu diễn x² − 2x theo t²', c: 'var(--fg)' },
          { t: st > 1 ? 't² + 3t − 18 = (t−3)(t+6) = 0' : 'Đưa về tam thức bậc hai theo t', c: '#d97706' },
          { t: st > 1 ? 'Nhận t = 3 (loại t = −6 < 2)' : 'Đối chiếu điều kiện t ≥ 2', c: '#10b981' },
          { t: st > 2 ? 'Trả ẩn: x² − 2x − 4 = 0 (Δ\'=5)' : 'Giải phương trình tại t = 3', c: 'var(--fg)' },
          { t: st > 2 ? 'Nghiệm x = 1 ± √5 ∈ ℝ' : 'Hai nghiệm đối xứng qua x = 1', c: '#7c3aed' },
          st > 3 ? '🎯 Viète: x₁ · x₂ = −4' : 'Tính tích các nghiệm x₁ · x₂',
          st > 3
        )}
      `;
      el.querySelector('#v30-417a-lbl').textContent = `x = ${xv.toFixed(2)} (t = ${tv.toFixed(2)})`;
      el.querySelector('#v30-417a-info').innerHTML = `Tại <code>x = ${xv.toFixed(2)}</code>: <code>t = √(x²−2x+5) = ${tv.toFixed(2)} ≥ 2</code> và <code>f(x) = ${fv.toFixed(2)}</code> • Nghiệm <code>x = 1 ± √5</code> có tích <b>x₁ · x₂ = −4</b>!`;
    }

    sl.addEventListener('input', () => { xv = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [0.2, 1.0, 1.0, 3.24, -1.24][s] || 1.0;
      sl.value = String(Math.round(xv * 100));
      render();
    };
    render();
  };

  regVar('417-2', 'Nhân Liên Hợp Khử Căn: √(x + 3) + √(3x + 1) = 4x ⇒ Nghiệm Duy Nhất x = 1', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét <code>√(x + 3) + √(3x + 1) = 4x</code>. Điều kiện căn thức <code>x ≥ −1/3</code>, đồng thời vế trái dương nên nghiệm phải thỏa <code>x &gt; 0</code>.',
    '👣 <b>Bước 1/4:</b> Nhẩm nghiệm đẹp <code>x = 1</code> làm hai căn đều nhận giá trị nguyên: <code>√(1 + 3) = 2</code> và <code>√(3 + 1) = 2</code> (tổng <code>2 + 2 = 4 = 4·1</code>).',
    '🔎 <b>Bước 2/4:</b> Tách hằng số để nhân liên hợp: <code>[√(x + 3) − 2] + [√(3x + 1) − 2] − 4(x − 1) = 0</code>.',
    '📐 <b>Bước 3/4:</b> Đặt nhân tử chung <code>(x − 1)·g(x) = 0</code> với <code>g(x) = 1/[√(x+3)+2] + 3/[√(3x+1)+2] − 4</code>. Trên <code>x ≥ −1/3</code> luôn có <code>g(x) &lt; 0.5 + 1.5 − 4 = −2 &lt; 0</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân tử phụ <code>g(x)</code> âm nghiêm ngặt nên đồ thị cắt trục hoành duy nhất tại <b>x = 1</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-417b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Khảo sát x ≥ −0.30: <b id="v30-417b-lbl" class="readout-mono">x = 1.00</b></span>
          <input id="v30-417b-sl" type="range" min="-30" max="240" step="5" value="100" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-417b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-417b-svg');
    const sl = el.querySelector('#v30-417b-sl');
    let st = 0, xv = 1.0;
    const lhs = x => Math.sqrt(x + 3) + Math.sqrt(3 * x + 1);
    const gx = x => 1 / (Math.sqrt(x + 3) + 2) + 3 / (Math.sqrt(3 * x + 1) + 2) - 4;
    const sx = x => 34 + ((x + 0.35) / 2.85) * 212;
    const sy = y => 214 - ((y + 1.2) / 11.2) * 150;

    function render() {
      let pL = '', pR = '';
      for (let i = 0; i < 61; i++) {
        const xi = -1 / 3 + (2.83 * i) / 60;
        pL += `${sx(xi).toFixed(1)},${sy(lhs(xi)).toFixed(1)} `;
        pR += `${sx(xi).toFixed(1)},${sy(4 * xi).toFixed(1)} `;
      }
      const lv = lhs(xv), rv = 4 * xv, gv = gx(xv);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Nhân Liên Hợp Khử Căn: √(x + 3) + √(3x + 1) = 4x</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Tương giao VT (lam) &amp; VP = 4x (tím)</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <polyline points="${pL.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.4"/>
        <polyline points="${pR.trim()}" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>
        <circle cx="${sx(1).toFixed(1)}" cy="${sy(4).toFixed(1)}" r="5.2" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${(sx(1) - 6).toFixed(1)}" y="${(sy(4) - 11).toFixed(1)}" text-anchor="end" font-size="9.8" font-weight="900" fill="#10b981">Giao (1, 4)</text>
        <line x1="${sx(xv).toFixed(1)}" y1="${sy(lv).toFixed(1)}" x2="${sx(xv).toFixed(1)}" y2="${sy(rv).toFixed(1)}" stroke="#d97706" stroke-width="1.8"/>
        <circle cx="${sx(xv).toFixed(1)}" cy="${sy(lv).toFixed(1)}" r="4" fill="#0ea5e9"/>
        <circle cx="${sx(xv).toFixed(1)}" cy="${sy(rv).toFixed(1)}" r="4" fill="#7c3aed"/>
        <text x="139" y="230" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">ĐKXĐ: x ≥ −1/3 • Nhân tử g(x) = ${gv.toFixed(2)} &lt; 0</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.9" font-weight="800" fill="var(--fg)">VT=${lv.toFixed(2)}, VP=${rv.toFixed(2)}, VT−VP=${(lv - rv).toFixed(2)}</text>
        ${cardSvg(
          'LIÊN HỢP & ĐÁNH GIÁ DẤU',
          { t: 'ĐKXĐ: x ≥ −1/3 và 4x > 0 ⇒ x > 0', c: 'var(--muted)' },
          { t: st > 0 ? 'Tâm liên hợp: x₀ = 1 (√4 + √4 = 4)' : 'Nhẩm nghiệm nguyên đẹp x₀', c: '#0ea5e9' },
          { t: st > 1 ? '(√(x+3)−2) + (√(3x+1)−2) = 4(x−1)' : 'Tách hằng số 2 cho mỗi căn', c: '#d97706' },
          { t: st > 2 ? '(x − 1) · g(x) = 0' : 'Đặt nhân tử chung (x − 1)', c: 'var(--fg)' },
          { t: st > 2 ? '1/(√(x+3)+2) + 3/(√(3x+1)+2) < 2' : 'Ước lượng tổng hai phân thức', c: '#7c3aed' },
          { t: st > 2 ? '⇒ g(x) < 2 − 4 = −2 < 0 (∀x)' : 'Chứng minh g(x) vô nghiệm', c: '#e11d48' },
          st > 3 ? '🎯 Nghiệm duy nhất: x = 1' : 'Kết luận nghiệm thực duy nhất',
          st > 3
        )}
      `;
      el.querySelector('#v30-417b-lbl').textContent = `x = ${xv.toFixed(2)}`;
      el.querySelector('#v30-417b-info').innerHTML = `Tại <code>x = ${xv.toFixed(2)}</code>: hiệu <code>(x − 1)·g(x) = ${(lv - rv).toFixed(3)}</code> với <code>g(x) = ${gv.toFixed(3)} &lt; 0</code> ⇒ Nghiệm thực duy nhất <b>x = 1</b>!`;
    }

    sl.addEventListener('input', () => { xv = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [0.4, 1.0, 0.2, 1.8, 1.0][s] || 1.0;
      sl.value = String(Math.round(xv * 100));
      render();
    };
    render();
  });

  regVar('417-3', 'Tổng Hai Bình Phương: 2x + 6 = 2√(x − 1) + 4√(x + 2) ⇒ Chạm Đáy x = 2', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét phương trình <code>2x + 6 = 2√(x − 1) + 4√(x + 2)</code> trên miền xác định <code>x ≥ 1</code>.',
    '👣 <b>Bước 1/4:</b> Chuyển vế và tách <code>2x + 6 = (x − 1 + 1) + (x + 2 + 4)</code> để ghép riêng từng căn thức thành hằng đẳng thức.',
    '🔎 <b>Bước 2/4:</b> Nhóm hạng tử #1: <code>(x − 1) − 2√(x − 1) + 1 = [√(x − 1) − 1]² ≥ 0</code>. Nhóm hạng tử #2: <code>(x + 2) − 4√(x + 2) + 4 = [√(x + 2) − 2]² ≥ 0</code>.',
    '📐 <b>Bước 3/4:</b> Tổng hai bình phương <code>A(x)² + B(x)² = 0</code> chỉ xảy ra khi đồng thời <code>A(x) = 0</code> và <code>B(x) = 0</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải <code>√(x − 1) = 1</code> và <code>√(x + 2) = 2</code> đều khớp tại duy nhất điểm chạm đáy <b>x = 2</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-417c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Trượt x ≥ 1.00 kiểm tra tổng bình phương: <b id="v30-417c-lbl" class="readout-mono">x = 2.00</b></span>
          <input id="v30-417c-sl" type="range" min="100" max="500" step="10" value="200" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-417c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-417c-svg');
    const sl = el.querySelector('#v30-417c-sl');
    let st = 0, xv = 2.0;
    const fA = x => Math.pow(Math.sqrt(x - 1) - 1, 2);
    const fB = x => Math.pow(Math.sqrt(x + 2) - 2, 2);
    const sx = x => 34 + ((x - 1.0) / 4.0) * 210;
    const sy = y => 206 - (y / 2.2) * 138;

    function render() {
      let pA = '', pB = '', pS = '';
      for (let i = 0; i < 61; i++) {
        const xi = 1.0 + (4.0 * i) / 60;
        const a2 = fA(xi), b2 = fB(xi);
        pA += `${sx(xi).toFixed(1)},${sy(a2).toFixed(1)} `;
        pB += `${sx(xi).toFixed(1)},${sy(b2).toFixed(1)} `;
        pS += `${sx(xi).toFixed(1)},${sy(a2 + b2).toFixed(1)} `;
      }
      const a2 = fA(xv), b2 = fB(xv), s2 = a2 + b2;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tổng Bình Phương: (√(x−1)−1)² + (√(x+2)−2)² = 0</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">Tổng S(x) = A² + B² ≥ 0 (miền x ≥ 1)</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.5"/>
        <polyline points="${pA.trim()}" fill="none" stroke="#0ea5e9" stroke-width="1.7" stroke-dasharray="4 3"/>
        <polyline points="${pB.trim()}" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4 3"/>
        <polyline points="${pS.trim()}" fill="none" stroke="#d97706" stroke-width="2.6"/>
        <circle cx="${sx(2).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="5.3" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="139" y="228" text-anchor="middle" font-size="9.7" font-weight="900" fill="#10b981">Tiếp xúc trục y = 0 duy nhất tại x = 2</text>
        <circle cx="${sx(xv).toFixed(1)}" cy="${sy(s2).toFixed(1)}" r="4.5" fill="#e11d48"/>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">x=${xv.toFixed(1)}: A²=${a2.toFixed(2)}, B²=${b2.toFixed(2)}, S=${s2.toFixed(2)}</text>
        ${cardSvg(
          'GHÉP HẰNG ĐẲNG THỨC CĂN',
          { t: 'ĐKXĐ: x − 1 ≥ 0 và x + 2 ≥ 0 ⇔ x ≥ 1', c: 'var(--muted)' },
          { t: st > 0 ? '2x + 6 = (x − 1 + 1) + (x + 2 + 4)' : 'Tách 2x + 6 theo hai biểu thức căn', c: '#0ea5e9' },
          { t: st > 1 ? 'A(x)² = (√(x − 1) − 1)² ≥ 0' : 'Nhóm bình phương thứ nhất', c: '#0ea5e9' },
          { t: st > 1 ? 'B(x)² = (√(x + 2) − 2)² ≥ 0' : 'Nhóm bình phương thứ hai', c: '#7c3aed' },
          { t: st > 2 ? 'A(x)² + B(x)² = 0 ⇔ A = B = 0' : 'Điều kiện tổng không âm triệt tiêu', c: '#d97706' },
          { t: st > 2 ? '√(x − 1) = 1 và √(x + 2) = 2' : 'Hai phương trình cùng nghiệm!', c: '#10b981' },
          st > 3 ? '🎯 Nghiệm thực: x = 2' : 'Đối chiếu x = 2 ≥ 1 thỏa mãn',
          st > 3
        )}
      `;
      el.querySelector('#v30-417c-lbl').textContent = `x = ${xv.toFixed(2)} (S = ${s2.toFixed(3)})`;
      el.querySelector('#v30-417c-info').innerHTML = `Tại <code>x = ${xv.toFixed(2)}</code>: <code>(√(x−1)−1)² + (√(x+2)−2)² = ${a2.toFixed(3)} + ${b2.toFixed(3)} = ${s2.toFixed(3)}</code> • Chạm <code>0</code> khi và chỉ khi <b>x = 2</b>!`;
    }

    sl.addEventListener('input', () => { xv = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [1.2, 3.6, 1.4, 2.0, 2.0][s] || 2.0;
      sl.value = String(Math.round(xv * 100));
      render();
    };
    render();
  });

  regVar('417-4', 'Ẩn Phụ Không Hoàn Toàn (Δ Chính Phương): x² + 7x + 16 = (3x + 5)√(2x + 7)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét <code>x² + 7x + 16 = (3x + 5)√(2x + 7)</code> (ĐKXĐ <code>x ≥ −3.5</code>). Đặt <code>t = √(2x + 7) ≥ 0 ⇒ t² = 2x + 7</code>.',
    '👣 <b>Bước 1/4:</b> Giữ lại <code>x</code> làm tham số và thay <code>16 = 2t² − 4x + 2</code> để tạo phương trình bậc hai theo <code>t</code>: <code>2t² − (3x + 5)t + (x² + 3x + 2) = 0</code>.',
    '🔎 <b>Bước 2/4:</b> Tính biệt thức theo <code>t</code>: <code>Δ_t = (3x + 5)² − 8(x² + 3x + 2) = x² + 6x + 9 = (x + 3)²</code> chính phương tuyệt đẹp!',
    '📐 <b>Bước 3/4:</b> Phân tích <code>(2t − x − 1)(t − x − 2) = 0</code>. Với <code>t ≥ 0</code>: nhánh <code>2√(2x+7) = x+1</code> cho <code>x = 9</code>; nhánh <code>√(2x+7) = x+2</code> cho <code>x = 1</code> (loại nghiệm ngoại lai <code>x = −3</code> vì <code>t &lt; 0</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hai nghiệm thực hợp lệ là <code>x₁ = 1</code> và <code>x₂ = 9</code> ⇒ Tổng các nghiệm <b>1 + 9 = 10</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-417d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Quét hoành độ x trên mặt phẳng (x, t): <b id="v30-417d-lbl" class="readout-mono">x = 9.0</b></span>
          <input id="v30-417d-sl" type="range" min="-35" max="100" step="5" value="90" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-417d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-417d-svg');
    const sl = el.querySelector('#v30-417d-sl');
    let st = 0, xv = 9.0;
    const sx = x => 32 + ((x + 3.8) / 14.3) * 214;
    const sy = t => 190 - (t / 6.2) * 124;

    function render() {
      let pRad = '';
      for (let i = 0; i < 61; i++) {
        const xi = -3.5 + (13.8 * i) / 60;
        pRad += `${sx(xi).toFixed(1)},${sy(Math.sqrt(2 * xi + 7)).toFixed(1)} `;
      }
      const tv = Math.sqrt(Math.max(0, 2 * xv + 7));
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Ẩn Phụ Không Hoàn Toàn Δ = (x + 3)²: Tổng Nghiệm = 10</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Mặt phẳng (x, t): t = √(2x+7) cắt 2 tia</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.4"/>
        <polyline points="${pRad.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>
        <line x1="${sx(-3.5).toFixed(1)}" y1="${sy(-1.25).toFixed(1)}" x2="${sx(10.2).toFixed(1)}" y2="${sy(5.6).toFixed(1)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3"/>
        <line x1="${sx(-3.5).toFixed(1)}" y1="${sy(-1.5).toFixed(1)}" x2="${sx(4.0).toFixed(1)}" y2="${sy(6.0).toFixed(1)}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="${sx(1).toFixed(1)}" cy="${sy(3).toFixed(1)}" r="4.8" fill="#d97706" stroke="var(--fg)" stroke-width="1.2"/>
        <text x="${(sx(1) - 6).toFixed(1)}" y="${(sy(3) - 8).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="900" fill="#d97706">(1, t=3)</text>
        <circle cx="${sx(9).toFixed(1)}" cy="${sy(5).toFixed(1)}" r="4.8" fill="#10b981" stroke="var(--fg)" stroke-width="1.2"/>
        <text x="${(sx(9) - 8).toFixed(1)}" y="${(sy(5) - 6).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="900" fill="#10b981">(9, t=5)</text>
        <circle cx="${sx(-3).toFixed(1)}" cy="${sy(-1).toFixed(1)}" r="4.2" fill="#e11d48"/>
        <text x="139" y="230" text-anchor="middle" font-size="9.4" font-weight="800" fill="#e11d48">Loại x = −3 vì t = −1 &lt; 0 (dưới trục t = 0)</text>
        <circle cx="${sx(xv).toFixed(1)}" cy="${sy(tv).toFixed(1)}" r="4.2" fill="#7c3aed"/>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">x=${xv.toFixed(1)} ⇒ t=${tv.toFixed(2)}, t₁=${((xv+1)/2).toFixed(2)}, t₂=${(xv+2).toFixed(1)}</text>
        ${cardSvg(
          'TAM THỨC BẬC HAI THEO t',
          { t: 'Đặt t = √(2x + 7) ≥ 0 (x ≥ −3.5)', c: '#0ea5e9' },
          { t: st > 0 ? '2t² − (3x + 5)t + x² + 3x + 2 = 0' : 'Tách 16 = 2t² − 4x + 2', c: 'var(--fg)' },
          { t: st > 1 ? 'Δ_t = (3x+5)² − 8(x²+3x+2) = (x+3)²' : 'Kiểm tra biệt thức Δ_t chính phương', c: '#d97706' },
          { t: st > 1 ? '⇔ (2t − x − 1)(t − x − 2) = 0' : 'Phân tích thành hai tia tuyến tính', c: '#7c3aed' },
          { t: st > 2 ? 'Nhánh 2t = x + 1 ⇒ x = 9 (nhận)' : 'Giải từng tia với điều kiện t ≥ 0', c: '#10b981' },
          { t: st > 2 ? 'Nhánh t = x + 2 ⇒ x = 1 (loại −3)' : 'Kiểm tra nghiệm ngoại lai x = −3', c: '#d97706' },
          st > 3 ? '🎯 Tổng nghiệm: 1 + 9 = 10' : 'Tính tổng các nghiệm thực hợp lệ',
          st > 3
        )}
      `;
      el.querySelector('#v30-417d-lbl').textContent = `x = ${xv.toFixed(1)} (t = ${tv.toFixed(2)})`;
      el.querySelector('#v30-417d-info').innerHTML = `Nhân tử hóa <code>(2t − x − 1)(t − x − 2) = 0</code> cắt nhánh dương <code>t = √(2x+7) ≥ 0</code> tại <code>x = 1</code> và <code>x = 9</code> ⇒ Tổng <b>10</b>!`;
    }

    sl.addEventListener('input', () => { xv = +sl.value / 10; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xv = [0.0, 4.0, -3.0, 1.0, 9.0][s] || 9.0;
      sl.value = String(Math.round(xv * 10));
      render();
    };
    render();
  });

  // ==========================================================================
  // 418-1..4: HỆ PHƯƠNG TRÌNH CHUYÊN: ĐỐI XỨNG I–II, ĐẲNG CẤP & NHÂN TỬ HÓA
  // ==========================================================================
  ECAP.g9_nonlinear_systems = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hệ đối xứng loại I gồm <code>x + y + xy = 11</code> (Hypebol) và <code>x² + y² + xy = 19</code> (Elip nghiêng) đối xứng qua phân giác <code>y = x</code>.',
    '👣 <b>Bước 1/4:</b> Đặt <code>S = x + y</code> và <code>P = xy</code> (điều kiện tồn tại nghiệm thực <code>S² ≥ 4P</code>). Hệ trở thành <code>S + P = 11</code> và <code>S² − P = 19</code>.',
    '🔎 <b>Bước 2/4:</b> Khử <code>P = 11 − S</code>: <code>S² + S − 30 = 0 ⇔ S = 5</code> hoặc <code>S = −6</code>. Nhánh <code>(S = −6, P = 17)</code> có <code>S² − 4P = −32 &lt; 0</code> nên bị loại!',
    '📐 <b>Bước 3/4:</b> Với <code>(S = 5, P = 6)</code>: phương trình Viète đảo <code>t² − 5t + 6 = 0</code> cho <code>t ∈ {2, 3}</code> ⇒ hai cặp nghiệm đối xứng <code>(2, 3)</code> và <code>(3, 2)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử biểu thức bất đối xứng <code>2x + y</code>: tại <code>(2, 3)</code> được <code>7</code>; tại <code>(3, 2)</code> đạt giá trị lớn nhất <b>2·3 + 2 = 8</b>!'
  ];

  REG.g9_nonlinear_systems = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-418a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Chọn cặp nghiệm / nhánh (S, P): <b id="v30-418a-lbl" class="readout-mono">(3, 2) ⇒ 2x + y = 8</b></span>
          <button type="button" id="v30-418a-btn" class="btn btn-primary stepper-btn">Đổi nhánh nghiệm</button>
        </div>
        <div class="readout-box readout-mono" id="v30-418a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-418a-svg');
    let st = 0, mode = 0; // 0: (3,2), 1: (2,3), 2: S=-6 rejected
    const sx = x => 126 + x * 21;
    const sy = y => 162 - y * 21;

    function render() {
      // Parametric rotated ellipse x^2 + xy + y^2 = 19: u = (x+y)/2, v = (x-y)/2 => 3u^2 + v^2 = 19
      let ePts = '';
      for (let i = 0; i < 85; i++) {
        const th = (2 * Math.PI * i) / 84;
        const u = Math.sqrt(19 / 3) * Math.cos(th);
        const v = Math.sqrt(19) * Math.sin(th);
        ePts += `${sx(u + v).toFixed(1)},${sy(u - v).toFixed(1)} `;
      }
      // Hyperbola upper-right branch (x+1)(y+1) = 12 for x in [-0.2..4.8]
      let hPts = '';
      for (let i = 0; i < 51; i++) {
        const xi = 0.7 + (4.3 * i) / 50;
        const yi = 12 / (xi + 1) - 1;
        hPts += `${sx(xi).toFixed(1)},${sy(yi).toFixed(1)} `;
      }
      const selPt = mode === 0 ? [3, 2] : [2, 3];
      const objC = mode === 0 ? 8 : 7;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hệ Đối Xứng Loại I (S, P): Elip ∩ Hypebol &amp; Cực Đại 2x + y</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Elip x²+xy+y²=19 &amp; Hypebol (x+1)(y+1)=12</text>
        <line x1="28" y1="${sy(0)}" x2="250" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.2"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="232" stroke="var(--border-bright)" stroke-width="1.2"/>
        <line x1="${sx(-2.6).toFixed(1)}" y1="${sy(-2.6).toFixed(1)}" x2="${sx(4.5).toFixed(1)}" y2="${sy(4.5).toFixed(1)}" stroke="rgba(148,163,184,0.4)" stroke-dasharray="4 3"/>
        <polygon points="${ePts.trim()}" fill="rgba(14,165,233,0.08)" stroke="#0ea5e9" stroke-width="2.1"/>
        <polyline points="${hPts.trim()}" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
        ${mode < 2 ? `<line x1="${sx((objC - 4.4) / 2).toFixed(1)}" y1="${sy(4.4).toFixed(1)}" x2="${sx((objC + 1.4) / 2).toFixed(1)}" y2="${sy(-1.4).toFixed(1)}" stroke="#10b981" stroke-width="1.7" stroke-dasharray="4 2"/>` : ''}
        <circle cx="${sx(2)}" cy="${sy(3)}" r="${mode === 1 ? 5.6 : 4.2}" fill="${mode === 1 ? '#d97706' : '#0ea5e9'}" stroke="var(--fg)" stroke-width="1.2"/>
        <text x="${sx(2) - 8}" y="${sy(3) - 7}" text-anchor="end" font-size="9.5" font-weight="900" fill="var(--fg)">M₁(2,3)</text>
        <circle cx="${sx(3)}" cy="${sy(2)}" r="${mode === 0 ? 5.8 : 4.2}" fill="#10b981" stroke="var(--fg)" stroke-width="1.2"/>
        <text x="${sx(3) + 7}" y="${sy(2) + 4}" font-size="9.5" font-weight="900" fill="#10b981">M₂(3,2)★</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="${mode === 2 ? '#e11d48' : 'var(--fg)'}">${mode === 2 ? 'Nhánh S=−6, P=17: Δ = −32 < 0 (vô nghiệm)' : `Điểm (${selPt[0]}, ${selPt[1]}): 2x + y = ${objC}`}</text>
        ${cardSvg(
          'ĐẶT S = x + y, P = xy',
          { t: 'S + P = 11 và S² − P = 19', c: '#0ea5e9' },
          { t: st > 0 ? '⇒ S² + S − 30 = (S − 5)(S + 6) = 0' : 'Khử P đưa về bậc hai theo S', c: 'var(--fg)' },
          { t: st > 1 ? 'Loại (S=−6, P=17) vì S² − 4P = −32' : 'Kiểm tra điều kiện thực S² ≥ 4P', c: '#e11d48' },
          { t: st > 1 ? 'Nhận (S=5, P=6): S² − 4P = 1 > 0' : 'Chọn nhánh thỏa mãn Δ ≥ 0', c: '#10b981' },
          { t: st > 2 ? 'Viète đảo: t² − 5t + 6 = 0 ⇒ t ∈ {2,3}' : 'Lập phương trình t² − St + P = 0', c: '#7c3aed' },
          { t: st > 2 ? '(2,3) cho 7 • (3,2) cho 2·3+2 = 8' : 'So sánh giá trị 2x + y trên 2 cặp', c: '#d97706' },
          st > 3 ? '🎯 Max(2x + y) = 8' : 'Tìm cực đại của 2x + y',
          st > 3
        )}
      `;
      const labels = ['(3, 2) ⇒ 2x + y = 8 ★', '(2, 3) ⇒ 2x + y = 7', 'S = −6, P = 17 (Loại vì Δ < 0)'];
      el.querySelector('#v30-418a-lbl').textContent = labels[mode];
      el.querySelector('#v30-418a-info').innerHTML = `Hệ đối xứng có 2 cặp nghiệm thực <code>(2, 3)</code> và <code>(3, 2)</code> • Biểu thức bất đối xứng <code>2x + y</code> đạt cực đại tại <code>(3, 2)</code> bằng <b>8</b>!`;
    }

    el.querySelector('#v30-418a-btn').addEventListener('click', () => { mode = (mode + 1) % 3; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mode = [0, 1, 2, 1, 0][s] || 0;
      render();
    };
    render();
  };

  regVar('418-2', 'Hệ Đối Xứng Loại II: x³ = 3x + 2y & y³ = 3y + 2x ⇒ Đủ 5 Cặp Nghiệm Thực!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét hệ hoán vị vòng <code>x³ = 3x + 2y</code> và <code>y³ = 3y + 2x</code>. Học sinh rất dễ chỉ giải <code>x = y</code> mà bỏ sót nghiệm ngoài phân giác!',
    '👣 <b>Bước 1/4:</b> Trừ vế theo vế hai phương trình: <code>x³ − y³ = x − y ⇔ (x − y)(x² + xy + y² − 1) = 0</code>.',
    '🔎 <b>Bước 2/4:</b> Nhánh #1 (phân giác <code>x = y</code>): thay vào được <code>x³ = 5x ⇔ x(x² − 5) = 0</code> ⇒ có <b>3 cặp nghiệm</b> <code>(0, 0), (√5, √5), (−√5, −√5)</code>.',
    '📐 <b>Bước 3/4:</b> Nhánh #2 (Elip <code>x² + xy + y² = 1</code>): cộng hai phương trình <code>(x + y)(x² − xy + y² − 5) = 0</code>. Kết hợp Elip cho <code>x + y = 0 ⇒ x = ±1</code> ⇒ thêm <b>2 cặp</b> <code>(1, −1)</code> và <code>(−1, 1)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Năm giao điểm đôi một phân biệt <code>3 + 2</code> tạo thành tổng cộng <b>5 cặp nghiệm thực</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-418b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Duyệt 5 cặp nghiệm thực #(1..5): <b id="v30-418b-lbl" class="readout-mono">#1: (0, 0)</b></span>
          <input id="v30-418b-sl" type="range" min="0" max="4" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-418b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-418b-svg');
    const sl = el.querySelector('#v30-418b-sl');
    const s5 = Math.sqrt(5);
    const roots = [
      { x: 0, y: 0, lbl: '(0, 0)', br: 'Nhánh x = y' },
      { x: s5, y: s5, lbl: '(√5, √5)', br: 'Nhánh x = y' },
      { x: -s5, y: -s5, lbl: '(−√5, −√5)', br: 'Nhánh x = y' },
      { x: 1, y: -1, lbl: '(1, −1)', br: 'Elip x²+xy+y²=1' },
      { x: -1, y: 1, lbl: '(−1, 1)', br: 'Elip x²+xy+y²=1' }
    ];
    let st = 0, idx = 0;
    const sx = x => 139 + x * 31;
    const sy = y => 144 - y * 31;

    function render() {
      let ePts = '';
      for (let i = 0; i < 73; i++) {
        const th = (2 * Math.PI * i) / 72;
        const u = Math.sqrt(1 / 3) * Math.cos(th);
        const v = Math.sin(th);
        ePts += `${sx(u + v).toFixed(1)},${sy(u - v).toFixed(1)} `;
      }
      let dots = '';
      roots.forEach((r, i) => {
        const hi = i === idx;
        const col = i < 3 ? '#10b981' : '#d97706';
        dots += `<circle cx="${sx(r.x).toFixed(1)}" cy="${sy(r.y).toFixed(1)}" r="${hi ? 6.2 : 4.3}" fill="${col}" stroke="var(--fg)" stroke-width="${hi ? 1.8 : 1.1}"/>`;
      });
      const cur = roots[idx];
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hệ Đối Xứng II: x³ = 3x+2y &amp; y³ = 3y+2x (5 Nghiệm)</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Đường chéo y = x (3) ∪ Elip nhỏ (2)</text>
        <line x1="34" y1="${sy(0)}" x2="244" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.1"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="226" stroke="var(--border-bright)" stroke-width="1.1"/>
        <line x1="${sx(-2.6).toFixed(1)}" y1="${sy(-2.6).toFixed(1)}" x2="${sx(2.6).toFixed(1)}" y2="${sy(2.6).toFixed(1)}" stroke="#10b981" stroke-width="1.8"/>
        <line x1="${sx(-2.2).toFixed(1)}" y1="${sy(2.2).toFixed(1)}" x2="${sx(2.2).toFixed(1)}" y2="${sy(-2.2).toFixed(1)}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>
        <polygon points="${ePts.trim()}" fill="rgba(217,119,6,0.14)" stroke="#0ea5e9" stroke-width="2"/>
        ${dots}
        <text x="139" y="232" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">Đang chọn #${idx + 1}/5: ${cur.lbl} (${cur.br})</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Kiểm chứng: x³=${Math.pow(cur.x, 3).toFixed(2)}, 3x+2y=${(3 * cur.x + 2 * cur.y).toFixed(2)}</text>
        ${cardSvg(
          'TRỪ VẾ & CỘNG VẾ ĐỐI XỨNG II',
          { t: 'Trừ vế: x³ − y³ = x − y', c: '#0ea5e9' },
          { t: st > 0 ? '⇔ (x − y)(x² + xy + y² − 1) = 0' : 'Phân tích hiệu hai lập phương', c: 'var(--fg)' },
          { t: st > 1 ? 'TH1 (y = x): x³ = 5x ⇒ 0, ±√5 (3 cặp)' : 'Giải nhánh đường chéo y = x', c: '#10b981' },
          { t: st > 2 ? 'TH2: x² + xy + y² = 1 & cộng hai PT' : 'Xét nhánh Elip ngoài đường chéo', c: '#d97706' },
          { t: st > 2 ? '(x + y)(x² − xy + y² − 5) = 0' : 'Cộng vế: x³ + y³ = 5(x + y)', c: '#7c3aed' },
          { t: st > 2 ? 'y = −x ⇒ (1, −1) và (−1, 1) (2 cặp)' : 'Nhánh x²−xy+y²=5 vô nghiệm thực', c: '#d97706' },
          st > 3 ? '🎯 Tổng cộng: 3 + 2 = 5 cặp' : 'Đếm đủ mọi giao điểm phân biệt',
          st > 3
        )}
      `;
      el.querySelector('#v30-418b-lbl').textContent = `#${idx + 1}: ${cur.lbl}`;
      el.querySelector('#v30-418b-info').innerHTML = `Cặp <b>#${idx + 1} ${cur.lbl}</b> thuộc <b>${cur.br}</b> • Đừng quên 2 nghiệm đối xứng lệch <code>(1, −1), (−1, 1)</code> trên Elip ⇒ Có đúng <b>5 cặp nghiệm</b>!`;
    }

    sl.addEventListener('input', () => { idx = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 0, 1, 3, 4][s] || 0;
      sl.value = String(idx);
      render();
    };
    render();
  });

  regVar('418-3', 'Hệ Đẳng Cấp Bậc Hai: x² + xy = 6 & 2x² − xy + y² = 7 ⇒ 3x + y = 7', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai phương trình <code>x² + xy = 6</code> và <code>2x² − xy + y² = 7</code> đều thuần nhất bậc 2 ở vế trái.',
    '👣 <b>Bước 1/4:</b> Đồng bậc hóa để khử hằng số tự do: nhân phương trình (1) với <code>7</code> và phương trình (2) với <code>6</code> rồi cho bằng nhau.',
    '🔎 <b>Bước 2/4:</b> Thu gọn: <code>7(x² + xy) = 6(2x² − xy + y²) ⇔ 5x² − 13xy + 6y² = 0 ⇔ (x − 2y)(5x − 3y) = 0</code>.',
    '📐 <b>Bước 3/4:</b> Tia <code>5x = 3y</code> cho nghiệm phân số <code>(±3/2, ±5/2)</code> (loại vì cần nguyên dương). Tia <code>x = 2y</code> thế vào <code>x² + xy = 6 ⇒ 6y² = 6 ⇒ (x, y) = (2, 1) ∈ ℤ⁺</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại cặp nghiệm nguyên dương duy nhất <code>(2, 1)</code>, giá trị <b>3x + y = 3·2 + 1 = 7</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-418c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Khảo sát tia đồng bậc qua gốc O: <b id="v30-418c-lbl" class="readout-mono">Tia x = 2y ⇒ (2, 1) ∈ ℤ⁺</b></span>
          <button type="button" id="v30-418c-btn" class="btn btn-primary stepper-btn">Đổi tia tỷ số x/y</button>
        </div>
        <div class="readout-box readout-mono" id="v30-418c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-418c-svg');
    let st = 0, ray = 0; // 0: (2,1), 1: (1.5,2.5)
    const sx = x => 138 + x * 30;
    const sy = y => 150 - y * 30;

    function render() {
      // Ellipse 2x^2 - xy + y^2 = 7 => 7/4 x^2 + (y - x/2)^2 = 7
      let ePts = '';
      for (let i = 0; i < 73; i++) {
        const th = (2 * Math.PI * i) / 72;
        const x = 2 * Math.cos(th);
        const y = x / 2 + Math.sqrt(7) * Math.sin(th);
        ePts += `${sx(x).toFixed(1)},${sy(y).toFixed(1)} `;
      }
      let gridDots = '';
      for (let gx = -2; gx < 4; gx++) {
        for (let gy = -2; gy < 4; gy++) {
          gridDots += `<circle cx="${sx(gx)}" cy="${sy(gy)}" r="2.1" fill="rgba(148,163,184,0.38)"/>`;
        }
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hệ Đẳng Cấp Bậc Hai: Khử Hằng Số Tách Hai Tia Qua Gốc O</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Elip 2x²−xy+y²=7 cắt 2 tia nhân tử</text>
        <line x1="32" y1="${sy(0)}" x2="246" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.2"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="232" stroke="var(--border-bright)" stroke-width="1.2"/>
        ${gridDots}
        <polygon points="${ePts.trim()}" fill="rgba(14,165,233,0.1)" stroke="#0ea5e9" stroke-width="2"/>
        <line x1="${sx(-2.6)}" y1="${sy(-1.3)}" x2="${sx(2.8)}" y2="${sy(1.4)}" stroke="#10b981" stroke-width="${ray === 0 ? 2.5 : 1.5}"/>
        <line x1="${sx(-1.68).toFixed(1)}" y1="${sy(-2.8).toFixed(1)}" x2="${sx(1.68).toFixed(1)}" y2="${sy(2.8).toFixed(1)}" stroke="#d97706" stroke-width="${ray === 1 ? 2.5 : 1.5}" stroke-dasharray="4 3"/>
        <circle cx="${sx(2)}" cy="${sy(1)}" r="5.5" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${sx(2) + 8}" y="${sy(1) - 5}" font-size="9.6" font-weight="900" fill="#10b981">(2, 1)★</text>
        <circle cx="${sx(1.5)}" cy="${sy(2.5)}" r="4.5" fill="#d97706" stroke="var(--fg)" stroke-width="1.1"/>
        <text x="${sx(1.5) - 7}" y="${sy(2.5) - 4}" text-anchor="end" font-size="9.2" font-weight="800" fill="#d97706">(1.5, 2.5)</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">${ray === 0 ? 'Tia x = 2y: điểm lưới nguyên dương (2, 1)' : 'Tia 5x = 3y: điểm phân số (3/2, 5/2) ∉ ℤ⁺'}</text>
        ${cardSvg(
          'ĐỒNG BẬC HÓA KHỬ HẰNG SỐ',
          { t: 'x² + xy = 6 (1) & 2x² − xy + y² = 7 (2)', c: '#0ea5e9' },
          { t: st > 0 ? 'Lấy 7·(1) = 6·(2) đồng bậc hai:' : 'Nhân chéo hệ số tự do 7 và 6', c: 'var(--fg)' },
          { t: st > 1 ? '5x² − 13xy + 6y² = 0' : 'Thu gọn phương trình thuần nhất', c: '#d97706' },
          { t: st > 1 ? '⇔ (x − 2y)(5x − 3y) = 0' : 'Phân tích thành tích hai tia', c: '#7c3aed' },
          { t: st > 2 ? 'Tia 5x = 3y ⇒ (3/2, 5/2) không nguyên' : 'Thử từng tia vào x² + xy = 6', c: '#e11d48' },
          { t: st > 2 ? 'Tia x = 2y ⇒ 6y² = 6 ⇒ (x,y) = (2,1)' : 'Lọc nghiệm nguyên dương x, y ∈ ℤ⁺', c: '#10b981' },
          st > 3 ? '🎯 3x + y = 3·2 + 1 = 7' : 'Tính giá trị 3x + y',
          st > 3
        )}
      `;
      el.querySelector('#v30-418c-lbl').textContent = ray === 0 ? 'Tia x = 2y ⇒ (2, 1) ∈ ℤ⁺' : 'Tia 5x = 3y ⇒ (1.5, 2.5) ∉ ℤ⁺';
      el.querySelector('#v30-418c-info').innerHTML = `Nhân chéo <code>7(x²+xy) = 6(2x²−xy+y²)</code> tách thành 2 tia <code>x = 2y</code> và <code>5x = 3y</code> • Nghiệm nguyên dương duy nhất <code>(2, 1)</code> cho <b>3x + y = 7</b>!`;
    }

    el.querySelector('#v30-418c-btn').addEventListener('click', () => { ray = 1 - ray; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      ray = s === 2 ? 1 : 0;
      render();
    };
    render();
  });

  regVar('418-4', 'Nhân Tử Hóa Từ Một Phương Trình: x² − 3xy + 2y² = 0 (x > y > 0) ⇒ x·y = 8', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét hệ <code>x² − 3xy + 2y² = 0</code> và <code>x² + y² + x − y = 22</code> trên miền nêm <code>x &gt; y &gt; 0</code>.',
    '👣 <b>Bước 1/4:</b> Phương trình thứ nhất là tam thức đẳng cấp phân tích ngay thành <code>(x − y)(x − 2y) = 0</code>.',
    '🔎 <b>Bước 2/4:</b> Vì điều kiện đề bài ép <code>x &gt; y &gt; 0</code> nên <code>x − y &gt; 0</code> (loại tia biên <code>x = y</code>), bắt buộc <code>x = 2y</code>!',
    '📐 <b>Bước 3/4:</b> Thế <code>x = 2y</code> vào phương trình đường tròn (2): <code>4y² + y² + 2y − y = 22 ⇔ 5y² + y − 22 = (y − 2)(5y + 11) = 0</code>. Do <code>y &gt; 0</code> nên <code>y = 2 ⇒ x = 4</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cặp nghiệm duy nhất trong miền <code>x &gt; y &gt; 0</code> là <code>(4, 2)</code> ⇒ Tích <b>x · y = 4 · 2 = 8</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-418d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Kiểm tra điều kiện miền x &gt; y &gt; 0: <b id="v30-418d-lbl" class="readout-mono">Nhận (4, 2) ⇒ x·y = 8</b></span>
          <button type="button" id="v30-418d-btn" class="btn btn-primary stepper-btn">Đổi điểm giao</button>
        </div>
        <div class="readout-box readout-mono" id="v30-418d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-418d-svg');
    let st = 0, mode = 0; // 0: (4,2) valid, 1: x=y excluded, 2: (-4.4,-2.2) excluded
    const sx = x => 132 + x * 18;
    const sy = y => 154 - y * 18;

    function render() {
      // Circle (x + 0.5)^2 + (y - 0.5)^2 = 22.5 => r = sqrt(22.5) * 18 = 85.38
      const cx = sx(-0.5), cy = sy(0.5), cr = Math.sqrt(22.5) * 18;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Nhân Tử Hóa (x − y)(x − 2y) = 0 Trên Miền x &gt; y &gt; 0</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">Đường tròn x²+y²+x−y=22 &amp; miền x &gt; y &gt; 0</text>
        <polygon points="${sx(0)},${sy(0)} ${sx(5.4)},${sy(0)} ${sx(5.4)},${sy(5.0)}" fill="rgba(16,185,129,0.13)"/>
        <line x1="30" y1="${sy(0)}" x2="246" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.2"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="234" stroke="var(--border-bright)" stroke-width="1.2"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${cr.toFixed(1)}" fill="none" stroke="#0ea5e9" stroke-width="2"/>
        <line x1="${sx(-3.6)}" y1="${sy(-3.6)}" x2="${sx(4.5)}" y2="${sy(4.5)}" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="${sx(-4.8)}" y1="${sy(-2.4)}" x2="${sx(5.2)}" y2="${sy(2.6)}" stroke="#10b981" stroke-width="2.3"/>
        <circle cx="${sx(4)}" cy="${sy(2)}" r="${mode === 0 ? 5.8 : 4.4}" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${sx(4) + 7}" y="${sy(2) - 5}" font-size="9.6" font-weight="900" fill="#10b981">(4, 2)★</text>
        <circle cx="${sx(-4.4).toFixed(1)}" cy="${sy(-2.2).toFixed(1)}" r="4.2" fill="#e11d48"/>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="800" fill="${mode === 0 ? 'var(--fg)' : '#e11d48'}">${mode === 0 ? 'Hợp lệ: (4, 2) thỏa 4 > 2 > 0 ⇒ x·y = 8' : (mode === 1 ? 'Loại tia x = y vì đề bắt buộc x > y' : 'Loại (−22/5, −11/5) vì y < 0')}</text>
        ${cardSvg(
          'PHÂN TÍCH NHÂN TỬ & LỌC MIỀN',
          { t: 'PT(1): x² − 3xy + 2y² = 0', c: '#0ea5e9' },
          { t: st > 0 ? '⇔ (x − y)(x − 2y) = 0' : 'Tách hạng tử −3xy = −xy − 2xy', c: 'var(--fg)' },
          { t: st > 1 ? 'Vì x > y > 0 ⇒ x − y ≠ 0 ⇒ x = 2y' : 'Dùng điều kiện x > y loại tia x = y', c: '#10b981' },
          { t: st > 2 ? 'Thế vào (2): (2y)² + y² + 2y − y = 22' : 'Thế x = 2y vào PT đường tròn', c: '#d97706' },
          { t: st > 2 ? '5y² + y − 22 = (y − 2)(5y + 11) = 0' : 'Giải phương trình bậc hai theo y', c: '#7c3aed' },
          { t: st > 2 ? 'y > 0 ⇒ y = 2 và x = 2·2 = 4' : 'Loại nghiệm âm y = −11/5', c: '#10b981' },
          st > 3 ? '🎯 Tích x · y = 4 · 2 = 8' : 'Tính tích x · y tại (4, 2)',
          st > 3
        )}
      `;
      const lbls = ['Nhận (4, 2) ⇒ x·y = 8 ★', 'Tia x = y (Loại vì x > y)', '(−4.4, −2.2) (Loại vì y < 0)'];
      el.querySelector('#v30-418d-lbl').textContent = lbls[mode];
      el.querySelector('#v30-418d-info').innerHTML = `Trên vùng nêm xanh <code>x &gt; y &gt; 0</code>, chỉ có tia <code>x = 2y</code> cắt đường tròn tại <code>(4, 2)</code> ⇒ <b>x · y = 8</b>!`;
    }

    el.querySelector('#v30-418d-btn').addEventListener('click', () => { mode = (mode + 1) % 3; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mode = [0, 1, 0, 2, 0][s] || 0;
      render();
    };
    render();
  });

  // ==========================================================================
  // 419-1..4: BẤT ĐẲNG THỨC CAUCHY–SCHWARZ (ENGEL), NESBITT & TIẾP TUYẾN UCT
  // ==========================================================================
  ECAP.g9_cauchy_schwarz_uct = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>a, b, c &gt; 0</code> thỏa mãn tổng có trọng số <code>a + 2b + 3c = 12</code>. Tìm GTNN của <code>P = 1/a + 2/b + 3/c</code>.',
    '👣 <b>Bước 1/4:</b> Đồng bộ hóa mẫu số khớp với giả thiết <code>a + 2b + 3c</code>: nhân cả tử và mẫu để viết <code>P = 1²/a + 2²/(2b) + 3²/(3c)</code>.',
    '🔎 <b>Bước 2/4:</b> Áp dụng BĐT Cộng mẫu Engel (Titu\'s Lemma): <code>P ≥ (1 + 2 + 3)² / (a + 2b + 3c) = 6² / 12 = 36 / 12 = 3</code>.',
    '📐 <b>Bước 3/4:</b> Góc nhìn Tiếp tuyến UCT tương đương: hàm lồi <code>y = 1/t</code> nằm trên tiếp tuyến <code>y = 1 − t/4</code> tại điểm rơi <code>t₀ = 2</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đẳng thức xảy ra khi <code>1/a = 2/(2b) = 3/(3c) ⇔ a = b = c = 2</code> ⇒ Giá trị nhỏ nhất <b>Min P = 3</b>!'
  ];

  REG.g9_cauchy_schwarz_uct = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-419a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Phân bổ biến a (giữ a + 2b + 3c = 12): <b id="v30-419a-lbl" class="readout-mono">a=b=c=2 ⇒ P=3.00</b></span>
          <input id="v30-419a-sl" type="range" min="80" max="440" step="20" value="200" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-419a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-419a-svg');
    const sl = el.querySelector('#v30-419a-sl');
    let st = 0, av = 2.0;
    const sx = t => 32 + ((t - 0.5) / 4.3) * 212;
    const sy = y => 212 - ((y + 0.15) / 1.65) * 144;

    function render() {
      const bv = 2.0, cv = (8.0 - av) / 3.0; // a + 4 + (8-a) = 12 always!
      const pv = 1 / av + 2 / bv + 3 / cv;
      let cPts = '';
      for (let i = 0; i < 61; i++) {
        const ti = 0.68 + (4.0 * i) / 60;
        cPts += `${sx(ti).toFixed(1)},${sy(1 / ti).toFixed(1)} `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cộng Mẫu Engel &amp; Tiếp Tuyến Lồi: Min(1/a + 2/b + 3/c) = 3</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Hàm lồi y = 1/t ≥ 1 − t/4 tại t = 2</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0.6).toFixed(1)}" y1="${sy(1 - 0.6 / 4).toFixed(1)}" x2="${sx(4.5).toFixed(1)}" y2="${sy(1 - 4.5 / 4).toFixed(1)}" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
        <polyline points="${cPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>
        <circle cx="${sx(av).toFixed(1)}" cy="${sy(1 / av).toFixed(1)}" r="4.4" fill="#7c3aed"/>
        <circle cx="${sx(cv).toFixed(1)}" cy="${sy(1 / cv).toFixed(1)}" r="4.4" fill="#e11d48"/>
        <circle cx="${sx(2).toFixed(1)}" cy="${sy(0.5).toFixed(1)}" r="5.4" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${(sx(2) + 8).toFixed(1)}" y="${(sy(0.5) - 7).toFixed(1)}" font-size="9.5" font-weight="900" fill="#10b981">Chạm (2, 0.5)</text>
        <text x="139" y="230" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">a=${av.toFixed(1)}, b=${bv.toFixed(1)}, c=${cv.toFixed(2)} (a+2b+3c=12)</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="${Math.abs(av - 2) < 0.05 ? '#10b981' : 'var(--fg)'}">P = ${pv.toFixed(3)} ≥ 3.000 (Độ lệch +${(pv - 3).toFixed(3)})</text>
        ${cardSvg(
          'CỘNG MẪU ENGEL (TITU) TRỌNG SỐ',
          { t: 'Giả thiết: a + 2b + 3c = 12 (a,b,c > 0)', c: 'var(--muted)' },
          { t: st > 0 ? 'P = 1²/a + 2²/(2b) + 3²/(3c)' : 'Nhân khớp hệ số mẫu a, 2b, 3c', c: '#0ea5e9' },
          { t: st > 1 ? 'P ≥ (1 + 2 + 3)² / (a + 2b + 3c)' : 'Áp dụng BĐT Cauchy–Schwarz cộng mẫu', c: '#d97706' },
          { t: st > 1 ? 'P ≥ 6² / 12 = 36 / 12 = 3' : 'Thay tổng mẫu bằng 12', c: '#10b981' },
          { t: st > 2 ? 'Đẳng thức: 1/a = 2/(2b) = 3/(3c)' : 'Điều kiện dấu bằng tỷ lệ tử/mẫu', c: '#7c3aed' },
          { t: st > 2 ? '⇔ a = b = c = 2' : 'Giải hệ cùng với a + 2b + 3c = 12', c: '#10b981' },
          st > 3 ? '🎯 Giá trị nhỏ nhất: Min P = 3' : 'Kết luận cực tiểu của P',
          st > 3
        )}
      `;
      el.querySelector('#v30-419a-lbl').textContent = `a=${av.toFixed(1)}, c=${cv.toFixed(2)} ⇒ P=${pv.toFixed(3)}`;
      el.querySelector('#v30-419a-info').innerHTML = `Với <code>(a, b, c) = (${av.toFixed(2)}, 2.00, ${cv.toFixed(2)})</code> thỏa <code>a + 2b + 3c = 12</code>: <code>P = ${pv.toFixed(3)} ≥ 3</code> • Đạt <b>Min = 3</b> tại <code>a = b = c = 2</code>!`;
    }

    sl.addEventListener('input', () => { av = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      av = [3.2, 2.8, 1.2, 2.0, 2.0][s] || 2.0;
      sl.value = String(Math.round(av * 100));
      render();
    };
    render();
  };

  regVar('419-2', 'Bất Đẳng Thức Nesbitt Kinh Điển: a/(b+c) + b/(c+a) + c/(a+b) ≥ 3/2', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức Nesbitt <code>M = a/(b+c) + b/(c+a) + c/(a+b)</code> thuần nhất bậc 0 với mọi <code>a, b, c &gt; 0</code>.',
    '👣 <b>Bước 1/4:</b> Cách 1 (Engel): Nhân tử & mẫu với <code>a, b, c</code> được <code>M = a²/(ab+ac) + b²/(bc+ba) + c²/(ca+cb) ≥ (a+b+c)² / [2(ab+bc+ca)]</code>.',
    '🔎 <b>Bước 2/4:</b> Vì <code>(a + b + c)² ≥ 3(ab + bc + ca)</code> (hiệu bằng <code>½[(a−b)²+(b−c)²+(c−a)²] ≥ 0</code>) nên <code>M ≥ 3 / 2 = 1.5</code>!',
    '📐 <b>Bước 3/4:</b> Cách 2 (Chuẩn hóa <code>a + b + c = 3</code>): Hàm lồi <code>f(t) = t/(3 − t)</code> luôn nằm trên tiếp tuyến <code>(3t − 1)/4</code> tại <code>t = 1</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đẳng thức đạt tại tâm đối xứng <code>a = b = c</code> ⇒ Giá trị nhỏ nhất <b>Min M = 3/2 (1.5)</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-419b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Trượt biến chuẩn hóa (a + b + c = 3): <b id="v30-419b-lbl" class="readout-mono">a=b=c=1 ⇒ M=1.500</b></span>
          <input id="v30-419b-sl" type="range" min="30" max="180" step="10" value="100" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-419b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-419b-svg');
    const sl = el.querySelector('#v30-419b-sl');
    let st = 0, av = 1.0;
    const ft = t => t / (3 - t);
    const sx = t => 32 + (t / 2.2) * 212;
    const sy = y => 204 - ((y + 0.25) / 2.5) * 140;

    function render() {
      const bv = 1.0, cv = 2.0 - av;
      const mv = ft(av) + ft(bv) + ft(cv);
      let cPts = '';
      for (let i = 0; i < 61; i++) {
        const ti = 0.08 + (2.06 * i) / 60;
        cPts += `${sx(ti).toFixed(1)},${sy(ft(ti)).toFixed(1)} `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">BĐT Nesbitt: a/(b+c) + b/(c+a) + c/(a+b) ≥ 3/2</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Chuẩn hóa Σ=3: t/(3−t) ≥ (3t−1)/4</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0.1).toFixed(1)}" y1="${sy((0.3 - 1) / 4).toFixed(1)}" x2="${sx(2.15).toFixed(1)}" y2="${sy((6.45 - 1) / 4).toFixed(1)}" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
        <polyline points="${cPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>
        <circle cx="${sx(av).toFixed(1)}" cy="${sy(ft(av)).toFixed(1)}" r="4.4" fill="#7c3aed"/>
        <circle cx="${sx(cv).toFixed(1)}" cy="${sy(ft(cv)).toFixed(1)}" r="4.4" fill="#e11d48"/>
        <circle cx="${sx(1).toFixed(1)}" cy="${sy(0.5).toFixed(1)}" r="5.4" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${(sx(1) + 8).toFixed(1)}" y="${(sy(0.5) + 14).toFixed(1)}" font-size="9.5" font-weight="900" fill="#10b981">T(1, 1/2)</text>
        <text x="139" y="230" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">(a, b, c) = (${av.toFixed(1)}, 1.0, ${cv.toFixed(1)})</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="${Math.abs(av - 1) < 0.05 ? '#10b981' : 'var(--fg)'}">M = ${mv.toFixed(3)} ≥ 3/2 = 1.500</text>
        ${cardSvg(
          'CHỨNG MINH NESBITT (ENGEL & UCT)',
          { t: 'M = a²/(ab+ac) + b²/(bc+ba) + c²/(ca+cb)', c: '#0ea5e9' },
          { t: st > 0 ? 'Engel: M ≥ (a+b+c)² / [2(ab+bc+ca)]' : 'Cộng mẫu 3 phân thức đối xứng', c: 'var(--fg)' },
          { t: st > 1 ? 'Mà (a + b + c)² ≥ 3(ab + bc + ca)' : 'Đánh giá tử số theo tổng tích đôi', c: '#d97706' },
          { t: st > 1 ? '⇒ M ≥ 3(ab+bc+ca) / [2(ab+bc+ca)] = 3/2' : 'Triệt tiêu nhân tử dương ab+bc+ca', c: '#10b981' },
          { t: st > 2 ? 'UCT (Σ=3): t/(3−t) − (3t−1)/4' : 'Kiểm chứng bằng tiếp tuyến UCT', c: '#7c3aed' },
          { t: st > 2 ? '= 3(t − 1)² / [4(3 − t)] ≥ 0' : 'Bình phương không âm tại t = 1', c: '#10b981' },
          st > 3 ? '🎯 Min M = 3/2 (hay 1.5)' : 'Đẳng thức khi a = b = c',
          st > 3
        )}
      `;
      el.querySelector('#v30-419b-lbl').textContent = `a=${av.toFixed(1)}, c=${cv.toFixed(1)} ⇒ M=${mv.toFixed(3)}`;
      el.querySelector('#v30-419b-info').innerHTML = `Tại <code>(a, b, c) = (${av.toFixed(1)}, 1.0, ${cv.toFixed(1)})</code>: <code>M = ${mv.toFixed(3)} ≥ 1.5</code> • Giá trị nhỏ nhất Nesbitt là <b>3/2</b>!`;
    }

    sl.addEventListener('input', () => { av = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      av = [1.6, 0.5, 1.4, 1.0, 1.0][s] || 1.0;
      sl.value = String(Math.round(av * 100));
      render();
    };
    render();
  });

  regVar('419-3', 'Phương Pháp Tiếp Tuyến UCT: a + b + c = 3 ⇒ Max Σ a/(a² + 3) = 3/4', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>a, b, c &gt; 0</code> có <code>a + b + c = 3</code>. Cần chặn trên <code>T = f(a) + f(b) + f(c)</code> với <code>f(t) = t / (t² + 3)</code> trên <code>(0, 3)</code>.',
    '👣 <b>Bước 1/4:</b> Dự đoán điểm rơi đối xứng <code>t₀ = 1</code>: ta có <code>f(1) = 1/4</code> và hệ số góc đạo hàm <code>f\'(1) = (3 − 1²)/(1² + 3)² = 2/16 = 1/8</code>.',
    '🔎 <b>Bước 2/4:</b> Lập tiếp tuyến trần tại <code>t₀ = 1</code>: <code>L(t) = (1/8)(t − 1) + 1/4 = (t + 1) / 8</code>.',
    '📐 <b>Bước 3/4:</b> Xét hiệu số <code>L(t) − f(t) = (t + 1)/8 − t/(t² + 3) = (t − 1)²(t + 3) / [8(t² + 3)] ≥ 0</code> đúng tuyệt đối với mọi <code>t &gt; 0</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng theo 3 biến: <code>T ≤ (a + b + c + 3) / 8 = 6 / 8 =</code> <b>3/4 (0.75)</b> tại <code>a = b = c = 1</code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-419c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Phân bổ a (a + b + c = 3): <b id="v30-419c-lbl" class="readout-mono">a=b=c=1 ⇒ T=0.750</b></span>
          <input id="v30-419c-sl" type="range" min="20" max="180" step="10" value="100" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-419c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-419c-svg');
    const sl = el.querySelector('#v30-419c-sl');
    let st = 0, av = 1.0;
    const ft = t => t / (t * t + 3);
    const sx = t => 32 + (t / 3.0) * 212;
    const sy = y => 210 - (y / 0.52) * 140;

    function render() {
      const bv = 1.0, cv = 2.0 - av;
      const tv = ft(av) + ft(bv) + ft(cv);
      let cPts = '';
      for (let i = 0; i < 61; i++) {
        const ti = (3.0 * i) / 60;
        cPts += `${sx(ti).toFixed(1)},${sy(ft(ti)).toFixed(1)} `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tiếp Tuyến Trần UCT: t/(t² + 3) ≤ (t + 1)/8 ⇒ Max T = 3/4</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Tiếp tuyến (t+1)/8 phủ kín miền t &gt; 0</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0).toFixed(1)}" y1="${sy(1 / 8).toFixed(1)}" x2="${sx(3).toFixed(1)}" y2="${sy(4 / 8).toFixed(1)}" stroke="#d97706" stroke-width="2.1" stroke-dasharray="5 3"/>
        <polyline points="${cPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>
        <circle cx="${sx(av).toFixed(1)}" cy="${sy(ft(av)).toFixed(1)}" r="4.3" fill="#7c3aed"/>
        <circle cx="${sx(cv).toFixed(1)}" cy="${sy(ft(cv)).toFixed(1)}" r="4.3" fill="#e11d48"/>
        <circle cx="${sx(1).toFixed(1)}" cy="${sy(0.25).toFixed(1)}" r="5.4" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${(sx(1) + 6).toFixed(1)}" y="${(sy(0.25) + 17).toFixed(1)}" font-size="9.5" font-weight="900" fill="#10b981">Chạm (1, 1/4)</text>
        <text x="139" y="230" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">(a, b, c) = (${av.toFixed(1)}, 1.0, ${cv.toFixed(1)})</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="${Math.abs(av - 1) < 0.05 ? '#10b981' : 'var(--fg)'}">T = ${tv.toFixed(4)} ≤ 3/4 = 0.7500</text>
        ${cardSvg(
          'KỸ THUẬT HỆ SỐ BẤT ĐỊNH UCT',
          { t: 'Xét f(t) = t / (t² + 3) với t ∈ (0, 3)', c: '#0ea5e9' },
          { t: st > 0 ? 'Điểm rơi t₀ = 1: f(1)=1/4, f\'(1)=1/8' : 'Tìm hệ số góc tiếp tuyến tại t₀ = 1', c: 'var(--fg)' },
          { t: st > 1 ? 'Tiếp tuyến: y = (t + 1) / 8' : 'Viết phương trình tiếp tuyến L(t)', c: '#d97706' },
          { t: st > 2 ? '(t+1)/8 − f(t) = (t−1)²(t+3)/[8(t²+3)]' : 'Biến đổi hiệu số L(t) − f(t)', c: '#7c3aed' },
          { t: st > 2 ? 'Luôn ≥ 0 với mọi t > 0 (không rách!)' : 'Kiểm tra dấu nhân tử (t + 3) > 0', c: '#10b981' },
          { t: st > 2 ? 'T ≤ (a + b + c + 3) / 8 = 6 / 8' : 'Cộng 3 bất đẳng thức cùng chiều', c: 'var(--fg)' },
          st > 3 ? '🎯 Max T = 3/4 (hay 0.75)' : 'Đẳng thức tại a = b = c = 1',
          st > 3
        )}
      `;
      el.querySelector('#v30-419c-lbl').textContent = `a=${av.toFixed(1)}, c=${cv.toFixed(1)} ⇒ T=${tv.toFixed(4)}`;
      el.querySelector('#v30-419c-info').innerHTML = `Hằng đẳng thức tiếp tuyến <code>t/(t²+3) ≤ (t+1)/8</code> đúng với mọi <code>t &gt; 0</code> ⇒ Tổng <code>T = ${tv.toFixed(4)} ≤</code> <b>3/4 (0.75)</b>!`;
    }

    sl.addEventListener('input', () => { av = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      av = [1.8, 0.4, 1.5, 1.0, 1.0][s] || 1.0;
      sl.value = String(Math.round(av * 100));
      render();
    };
    render();
  });

  regVar('419-4', 'Kỹ Thuật Cauchy Ngược Dấu: a + b + c = 3 ⇒ Min Σ a/(b² + 1) = 3/2', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>a + b + c = 3</code> (<code>a, b, c &gt; 0</code>). Nếu áp dụng AM–GM trực tiếp ở mẫu <code>b² + 1 ≥ 2b</code> thì <code>a/(b²+1) ≤ a/(2b)</code> bị <b>ngược chiều</b> dấu lớn hơn!',
    '👣 <b>Bước 1/4:</b> Khử ngược chiều bằng phép tách phần bù ("Cauchy ngược dấu"): <code>a / (b² + 1) = a − (a · b²) / (b² + 1)</code>.',
    '🔎 <b>Bước 2/4:</b> Bây giờ đánh giá ở phần bị trừ: <code>b² + 1 ≥ 2b ⇒ ab² / (b² + 1) ≤ ab² / (2b) = ab / 2 ⇒ a / (b² + 1) ≥ a − ab / 2</code> (đúng chiều!).',
    '📐 <b>Bước 3/4:</b> Cộng hoán vị 3 biến: <code>Q ≥ (a + b + c) − (ab + bc + ca) / 2</code>. Mà <code>ab + bc + ca ≤ (a + b + c)² / 3 = 3</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Suy ra <code>Q ≥ 3 − 3 / 2 =</code> <b>3/2 (1.5)</b>, đạt được tại <code>a = b = c = 1</code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-419d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Thử bộ hoán vị (a + b + c = 3): <b id="v30-419d-lbl" class="readout-mono">a=b=c=1 ⇒ Q=1.500</b></span>
          <input id="v30-419d-sl" type="range" min="30" max="180" step="10" value="100" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-419d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-419d-svg');
    const sl = el.querySelector('#v30-419d-sl');
    let st = 0, av = 1.0;
    const kt = t => 1 / (t * t + 1);
    const sx = t => 32 + (t / 2.4) * 212;
    const sy = y => 206 - ((y + 0.25) / 1.35) * 140;

    function render() {
      const bv = 1.0, cv = 2.0 - av;
      const qv = av / (bv * bv + 1) + bv / (cv * cv + 1) + cv / (av * av + 1);
      const lb = 3 - (av * bv + bv * cv + cv * av) / 2;
      let cPts = '';
      for (let i = 0; i < 61; i++) {
        const ti = (2.4 * i) / 60;
        cPts += `${sx(ti).toFixed(1)},${sy(kt(ti)).toFixed(1)} `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cauchy Ngược Dấu (a+b+c = 3): Min Σ a/(b²+1) = 3/2</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Nhân lõi 1/(t² + 1) ≥ 1 − t/2 (∀t &gt; 0)</text>
        <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0).toFixed(1)}" y1="${sy(1).toFixed(1)}" x2="${sx(2.4).toFixed(1)}" y2="${sy(1 - 1.2).toFixed(1)}" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
        <polyline points="${cPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>
        <circle cx="${sx(av).toFixed(1)}" cy="${sy(kt(av)).toFixed(1)}" r="4.3" fill="#7c3aed"/>
        <circle cx="${sx(cv).toFixed(1)}" cy="${sy(kt(cv)).toFixed(1)}" r="4.3" fill="#e11d48"/>
        <circle cx="${sx(1).toFixed(1)}" cy="${sy(0.5).toFixed(1)}" r="5.4" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${(sx(1) + 8).toFixed(1)}" y="${(sy(0.5) - 7).toFixed(1)}" font-size="9.5" font-weight="900" fill="#10b981">Chạm (1, 1/2)</text>
        <text x="139" y="230" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">Q=${qv.toFixed(3)} ≥ 3 − Σab/2 = ${lb.toFixed(3)} ≥ 1.500</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="${Math.abs(av - 1) < 0.05 ? '#10b981' : 'var(--fg)'}">(a,b,c)=(${av.toFixed(1)}, 1.0, ${cv.toFixed(1)}) ⇒ Q = ${qv.toFixed(3)}</text>
        ${cardSvg(
          'TÁCH PHẦN BÙ ĐỔI CHIỀU AM–GM',
          { t: 'a / (b² + 1) = a − ab² / (b² + 1)', c: '#0ea5e9' },
          { t: st > 0 ? 'Mẫu: b² + 1 ≥ 2b ⇒ ab²/(b²+1) ≤ ab/2' : 'Áp dụng AM–GM cho mẫu của phần trừ', c: 'var(--fg)' },
          { t: st > 1 ? 'Đổi dấu trừ: a / (b² + 1) ≥ a − ab / 2' : 'Đảo chiều bất đẳng thức thành công!', c: '#10b981' },
          { t: st > 2 ? 'Cộng vòng: Q ≥ (a+b+c) − (ab+bc+ca)/2' : 'Lấy tổng hoán vị 3 phân thức', c: '#d97706' },
          { t: st > 2 ? 'Mà ab + bc + ca ≤ (a+b+c)² / 3 = 3' : 'Chặn trên tổng tích đôi ab + bc + ca', c: '#7c3aed' },
          { t: st > 2 ? '⇒ Q ≥ 3 − 3/2 = 3/2' : 'Thay a + b + c = 3 vào cận dưới', c: '#10b981' },
          st > 3 ? '🎯 Min Q = 3/2 (hay 1.5)' : 'Đẳng thức tại a = b = c = 1',
          st > 3
        )}
      `;
      el.querySelector('#v30-419d-lbl').textContent = `a=${av.toFixed(1)}, c=${cv.toFixed(1)} ⇒ Q=${qv.toFixed(3)}`;
      el.querySelector('#v30-419d-info').innerHTML = `Chuỗi đánh giá hai tầng <code>Q = ${qv.toFixed(3)} ≥ 3 − (ab+bc+ca)/2 = ${lb.toFixed(3)} ≥ 1.500</code> đạt cực tiểu <b>3/2</b> khi <code>a = b = c = 1</code>!`;
    }

    sl.addEventListener('input', () => { av = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      av = [1.7, 0.5, 1.4, 1.0, 1.0][s] || 1.0;
      sl.value = String(Math.round(av * 100));
      render();
    };
    render();
  });

  // ==========================================================================
  // 420-1..4: TƯƠNG GIAO PARABOL y = x² – ĐƯỜNG THẲNG & VIÈTE HÌNH HỌC OXY
  // ==========================================================================
  ECAP.g9_parabola_viete_oxy = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên mặt phẳng <code>Oxy</code>, xét Parabol <code>(P): y = x²</code> và họ đường thẳng song song <code>(d): y = 2x + m − 1</code>.',
    '👣 <b>Bước 1/4:</b> Phương trình hoành độ giao điểm: <code>x² − 2x − m + 1 = 0</code>. Để <code>(d)</code> cắt <code>(P)</code> tại 2 điểm phân biệt: <code>Δ\' = 1 − (1 − m) = m &gt; 0</code>.',
    '🔎 <b>Bước 2/4:</b> Theo hệ thức Viète: tổng hai hoành độ <code>x₁ + x₂ = 2</code> (trung điểm luôn có hoành độ <code>1</code>) và tích <code>x₁x₂ = 1 − m</code>.',
    '📐 <b>Bước 3/4:</b> Biến đổi điều kiện tổng hai tung độ <code>x₁² + x₂² = 10 ⇔ (x₁ + x₂)² − 2x₁x₂ = 10 ⇔ 4 − 2(1 − m) = 10 ⇔ 2m = 8</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải được <b>m = 4 &gt; 0</b> (thỏa mãn <code>Δ\' &gt; 0</code>, hai giao điểm là <code>A(−1, 1)</code> và <code>B(3, 9)</code> có <code>1 + 9 = 10</code>)!'
  ];

  REG.g9_parabola_viete_oxy = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-420a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Điều chỉnh tham số m &gt; 0: <b id="v30-420a-lbl" class="readout-mono">m = 4.00 ⇒ x₁² + x₂² = 10.0</b></span>
          <input id="v30-420a-sl" type="range" min="25" max="525" step="25" value="400" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-420a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-420a-svg');
    const sl = el.querySelector('#v30-420a-sl');
    let st = 0, mv = 4.0;
    const sx = x => 110 + x * 31;
    const sy = y => 214 - y * 13.8;

    function render() {
      let pPts = '';
      for (let i = 0; i < 61; i++) {
        const xi = -2.5 + (6.2 * i) / 60;
        pPts += `${sx(xi).toFixed(1)},${sy(xi * xi).toFixed(1)} `;
      }
      const x1 = 1 - Math.sqrt(mv), x2 = 1 + Math.sqrt(mv);
      const y1 = x1 * x1, y2 = x2 * x2;
      const sumSq = 2 + 2 * mv;
      const hit = Math.abs(mv - 4) < 0.05;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tương Giao y = x² &amp; y = 2x + m − 1 (x₁² + x₂² = 10)</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Cát tuyến &amp; hai cột tung độ y = x²</text>
        <line x1="28" y1="${sy(0)}" x2="250" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="226" stroke="var(--border-bright)" stroke-width="1.3"/>
        <polyline points="${pPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.4"/>
        <line x1="${sx(-2.2).toFixed(1)}" y1="${sy(-4.4 + mv - 1).toFixed(1)}" x2="${sx(3.6).toFixed(1)}" y2="${sy(7.2 + mv - 1).toFixed(1)}" stroke="${hit ? '#10b981' : '#d97706'}" stroke-width="2.1"/>
        <line x1="${sx(x1).toFixed(1)}" y1="${sy(0)}" x2="${sx(x1).toFixed(1)}" y2="${sy(y1).toFixed(1)}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2"/>
        <line x1="${sx(x2).toFixed(1)}" y1="${sy(0)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2"/>
        <circle cx="${sx(x1).toFixed(1)}" cy="${sy(y1).toFixed(1)}" r="4.6" fill="${hit ? '#10b981' : '#d97706'}" stroke="var(--fg)" stroke-width="1.2"/>
        <circle cx="${sx(x2).toFixed(1)}" cy="${sy(y2).toFixed(1)}" r="4.6" fill="${hit ? '#10b981' : '#d97706'}" stroke="var(--fg)" stroke-width="1.2"/>
        <text x="139" y="233" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">A(${x1.toFixed(2)}, ${y1.toFixed(2)}) • B(${x2.toFixed(2)}, ${y2.toFixed(2)})</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.9" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">m=${mv.toFixed(2)} ⇒ x₁² + x₂² = ${sumSq.toFixed(1)}</text>
        ${cardSvg(
          'HỆ THỨC VIÈTE TRÊN PARABOL',
          { t: 'PT hoành độ: x² − 2x + (1 − m) = 0', c: '#0ea5e9' },
          { t: st > 0 ? 'Cắt 2 điểm phân biệt ⇔ Δ\' = m > 0' : 'Điều kiện tồn tại hai giao điểm A, B', c: 'var(--fg)' },
          { t: st > 1 ? 'Viète: x₁ + x₂ = 2, x₁x₂ = 1 − m' : 'Tổng và tích hai hoành độ giao điểm', c: '#7c3aed' },
          { t: st > 2 ? 'x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂' : 'Đưa x₁² + x₂² về S và P', c: '#d97706' },
          { t: st > 2 ? '⇔ 2² − 2(1 − m) = 10 ⇔ 2 + 2m = 10' : 'Thay S = 2 và P = 1 − m', c: 'var(--fg)' },
          { t: st > 2 ? '⇔ m = 4 (thỏa mãn m > 0!)' : 'Đối chiếu điều kiện Δ\' > 0', c: '#10b981' },
          st > 3 ? '🎯 Đáp án: m = 4' : 'A(−1,1), B(3,9) ⇒ 1 + 9 = 10',
          st > 3
        )}
      `;
      el.querySelector('#v30-420a-lbl').textContent = `m = ${mv.toFixed(2)} ⇒ x₁² + x₂² = ${sumSq.toFixed(1)}`;
      el.querySelector('#v30-420a-info').innerHTML = `Tại <code>m = ${mv.toFixed(2)}</code>: <code>x₁² + x₂² = 2 + 2m = ${sumSq.toFixed(2)}</code> • Đạt đúng <code>10</code> khi <b>m = 4</b> (<code>A(−1, 1), B(3, 9)</code>)!`;
    }

    sl.addEventListener('input', () => { mv = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mv = [1.5, 1.0, 2.5, 4.0, 4.0][s] || 4.0;
      sl.value = String(Math.round(mv * 100));
      render();
    };
    render();
  };

  regVar('420-2', 'Diện Tích Tam Giác △OAB Cắt Trục Tung Oy: y = x² & y = x + m ⇒ m = 2', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đường thẳng <code>(d): y = x + m</code> (<code>m &gt; 0</code>) cắt <code>(P): y = x²</code> tại <code>A, B</code> nằm hai phía trục tung và cắt <code>Oy</code> tại <code>C(0, m)</code>.',
    '👣 <b>Bước 1/4:</b> PT hoành độ <code>x² − x − m = 0</code> có <code>x₁x₂ = −m &lt; 0</code> nên <code>x₁ &lt; 0 &lt; x₂</code> (hai điểm luôn nằm khác phía đối với <code>Oy</code>).',
    '🔎 <b>Bước 2/4:</b> Chia <code>△OAB</code> theo đáy chung <code>OC = m</code> trên trục tung: <code>S(△OAB) = S(△OAC) + S(△OBC) = ½·OC·(|x₁| + |x₂|) = ½·m·(x₂ − x₁)</code>.',
    '📐 <b>Bước 3/4:</b> Dùng Viète tính hiệu hoành độ: <code>x₂ − x₁ = √[(x₁ + x₂)² − 4x₁x₂] = √(1 + 4m)</code>. Suy ra <code>½·m·√(1 + 4m) = 3 ⇔ m√(1 + 4m) = 6</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vế trái đồng biến nghiêm ngặt với <code>m &gt; 0</code> và tại <b>m = 2</b> ta có <code>2·√9 = 6</code> khớp tuyệt đối!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-420b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Trượt m &gt; 0 quan sát diện tích △OAB: <b id="v30-420b-lbl" class="readout-mono">m = 2.00 ⇒ S = 3.00</b></span>
          <input id="v30-420b-sl" type="range" min="50" max="325" step="25" value="200" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-420b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-420b-svg');
    const sl = el.querySelector('#v30-420b-sl');
    let st = 0, mv = 2.0;
    const sx = x => 126 + x * 36;
    const sy = y => 214 - y * 22;

    function render() {
      let pPts = '';
      for (let i = 0; i < 61; i++) {
        const xi = -2.3 + (5.1 * i) / 60;
        pPts += `${sx(xi).toFixed(1)},${sy(xi * xi).toFixed(1)} `;
      }
      const d = Math.sqrt(1 + 4 * mv);
      const x1 = (1 - d) / 2, x2 = (1 + d) / 2;
      const y1 = x1 * x1, y2 = x2 * x2;
      const area = 0.5 * mv * d;
      const hit = Math.abs(mv - 2) < 0.05;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tách Đáy Chung OC Trục Tung: S(△OAB) = ½·m·√(1+4m) = 3</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#10b981">△OAB = △OAC (trái) + △OBC (phải)</text>
        <polygon points="${sx(0)},${sy(0)} ${sx(x1).toFixed(1)},${sy(y1).toFixed(1)} ${sx(0)},${sy(mv).toFixed(1)}" fill="rgba(14,165,233,0.22)" stroke="#0ea5e9" stroke-width="1.3"/>
        <polygon points="${sx(0)},${sy(0)} ${sx(x2).toFixed(1)},${sy(y2).toFixed(1)} ${sx(0)},${sy(mv).toFixed(1)}" fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="1.3"/>
        <line x1="28" y1="${sy(0)}" x2="250" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="224" stroke="var(--border-bright)" stroke-width="1.4"/>
        <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(mv).toFixed(1)}" stroke="#e11d48" stroke-width="3"/>
        <polyline points="${pPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>
        <line x1="${sx(-2.1).toFixed(1)}" y1="${sy(-2.1 + mv).toFixed(1)}" x2="${sx(2.7).toFixed(1)}" y2="${sy(2.7 + mv).toFixed(1)}" stroke="#d97706" stroke-width="1.9"/>
        <circle cx="${sx(x1).toFixed(1)}" cy="${sy(y1).toFixed(1)}" r="4.3" fill="#0ea5e9"/>
        <circle cx="${sx(x2).toFixed(1)}" cy="${sy(y2).toFixed(1)}" r="4.3" fill="#10b981"/>
        <circle cx="${sx(0)}" cy="${sy(mv).toFixed(1)}" r="4.2" fill="#e11d48"/>
        <text x="139" y="233" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">Đáy OC = ${mv.toFixed(2)} • Bề rộng |x₁|+|x₂| = ${d.toFixed(2)}</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">S(△OAB) = ½ · ${mv.toFixed(2)} · ${d.toFixed(2)} = ${area.toFixed(2)}</text>
        ${cardSvg(
          'TÁCH TAM GIÁC QUA TRỤC TUNG Oy',
          { t: 'x² − x − m = 0 (m > 0 ⇒ x₁ < 0 < x₂)', c: '#0ea5e9' },
          { t: st > 0 ? 'Giao trục tung: C(0, m) ⇒ đáy OC = m' : 'Tìm giao điểm C của (d) với Oy', c: '#e11d48' },
          { t: st > 1 ? 'S(△OAB) = ½·OC·(|x₁| + |x₂|)' : 'Cộng diện tích △OAC và △OBC', c: 'var(--fg)' },
          { t: st > 1 ? '= ½ · m · (x₂ − x₁)' : 'Vì x₁ < 0 < x₂ nên |x₁|+|x₂| = x₂−x₁', c: '#d97706' },
          { t: st > 2 ? 'x₂ − x₁ = √[(x₁+x₂)² − 4x₁x₂] = √(1+4m)' : 'Tính khoảng cách ngang bằng Viète', c: '#7c3aed' },
          { t: st > 2 ? 'm√(1 + 4m) = 6 ⇔ m = 2 (hàm tăng)' : 'Giải phương trình đơn điệu m > 0', c: '#10b981' },
          st > 3 ? '🎯 Đáp án: m = 2' : 'Tại m=2: A(−1,1), B(2,4) ⇒ S = 3',
          st > 3
        )}
      `;
      el.querySelector('#v30-420b-lbl').textContent = `m = ${mv.toFixed(2)} ⇒ S = ${area.toFixed(2)}`;
      el.querySelector('#v30-420b-info').innerHTML = `Cắt đôi <code>△OAB</code> theo đoạn chắn trục tung <code>OC = m = ${mv.toFixed(2)}</code>: <code>S = ½·m·√(1+4m) = ${area.toFixed(2)}</code> • Đạt <code>S = 3</code> khi <b>m = 2</b>!`;
    }

    sl.addEventListener('input', () => { mv = +sl.value / 100; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mv = [1.0, 1.5, 2.5, 2.0, 2.0][s] || 2.0;
      sl.value = String(Math.round(mv * 100));
      render();
    };
    render();
  });

  regVar('420-3', 'Hạ Bậc Khử Tung Độ Bất Đối Xứng: y = x² & y = 3x + m − 2 (y₁ + 3x₂ = 13)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>(P): y = x²</code> và <code>(d): y = 3x + m − 2</code> cắt nhau tại <code>A(x₁, y₁), B(x₂, y₂)</code> thỏa mãn biểu thức lệch <code>y₁ + 3x₂ = 13</code>.',
    '👣 <b>Bước 1/4:</b> PT hoành độ <code>x² − 3x − m + 2 = 0</code> có <code>Δ = 4m + 1 &gt; 0 ⇔ m &gt; −1/4</code>, và Viète cho <code>x₁ + x₂ = 3</code>.',
    '🔎 <b>Bước 2/4:</b> Bí quyết vàng: Thay vì viết <code>y₁ = x₁²</code> (bậc hai lệch), dùng phương trình đường thẳng <code>(d)</code> để hạ bậc tuyến tính <code>y₁ = 3x₁ + m − 2</code>!',
    '📐 <b>Bước 3/4:</b> Biểu thức lập tức tự đối xứng hóa: <code>y₁ + 3x₂ = (3x₁ + m − 2) + 3x₂ = 3(x₁ + x₂) + m − 2 = 3·3 + m − 2 = m + 7</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải <code>m + 7 = 13 ⇔</code> <b>m = 6</b> (thỏa mãn <code>m &gt; −1/4</code>, bất biến dù đổi vai trò <code>A, B</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-420c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Trượt m kiểm chứng y₁ + 3x₂ = m + 7: <b id="v30-420c-lbl" class="readout-mono">m = 6.0 ⇒ y₁ + 3x₂ = 13.0</b></span>
          <input id="v30-420c-sl" type="range" min="10" max="80" step="5" value="60" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-420c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-420c-svg');
    const sl = el.querySelector('#v30-420c-sl');
    let st = 0, mv = 6.0;
    const sx = x => 96 + x * 27;
    const sy = y => 214 - y * 8.2;

    function render() {
      let pPts = '';
      for (let i = 0; i < 61; i++) {
        const xi = -2.2 + (6.8 * i) / 60;
        pPts += `${sx(xi).toFixed(1)},${sy(xi * xi).toFixed(1)} `;
      }
      const disc = Math.sqrt(4 * mv + 1);
      const x1 = (3 - disc) / 2, x2 = (3 + disc) / 2;
      const y1 = 3 * x1 + mv - 2, y2 = 3 * x2 + mv - 2;
      const val = y1 + 3 * x2;
      const hit = Math.abs(mv - 6) < 0.05;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hạ Bậc Tung Độ Giao Điểm: y₁ = 3x₁ + m − 2 ⇒ y₁ + 3x₂ = 13</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">Trục trung bình (x₁+x₂)/2 = 1.5 cố định</text>
        <line x1="28" y1="${sy(0)}" x2="250" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="224" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(1.5).toFixed(1)}" y1="62" x2="${sx(1.5).toFixed(1)}" y2="220" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.3"/>
        <polyline points="${pPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>
        <line x1="${sx(-2.0).toFixed(1)}" y1="${sy(-6 + mv - 2).toFixed(1)}" x2="${sx(4.5).toFixed(1)}" y2="${sy(13.5 + mv - 2).toFixed(1)}" stroke="${hit ? '#10b981' : '#d97706'}" stroke-width="2"/>
        <circle cx="${sx(x1).toFixed(1)}" cy="${sy(y1).toFixed(1)}" r="4.6" fill="${hit ? '#10b981' : '#d97706'}" stroke="var(--fg)" stroke-width="1.2"/>
        <circle cx="${sx(x2).toFixed(1)}" cy="${sy(y2).toFixed(1)}" r="4.6" fill="${hit ? '#10b981' : '#d97706'}" stroke="var(--fg)" stroke-width="1.2"/>
        <text x="139" y="233" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">A(${x1.toFixed(2)}, ${y1.toFixed(2)}) • B(${x2.toFixed(2)}, ${y2.toFixed(2)})</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.9" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">y₁ + 3x₂ = 3(x₁+x₂)+m−2 = ${val.toFixed(1)}</text>
        ${cardSvg(
          'THẾ TUYẾN TÍNH ĐỐI XỨNG HÓA',
          { t: 'PT: x² − 3x + (2 − m) = 0 (m > −1/4)', c: '#0ea5e9' },
          { t: st > 0 ? 'Viète: x₁ + x₂ = 3 (bất biến theo m)' : 'Tính tổng hai hoành độ x₁ + x₂', c: '#7c3aed' },
          { t: st > 1 ? 'Vì A ∈ (d) nên y₁ = 3x₁ + m − 2' : 'Hạ bậc y₁ bằng phương trình đường thẳng', c: '#d97706' },
          { t: st > 2 ? 'y₁ + 3x₂ = 3(x₁ + x₂) + m − 2' : 'Ghép 3x₁ với 3x₂ tạo tổng đối xứng!', c: '#10b981' },
          { t: st > 2 ? '⇔ 3 · 3 + m − 2 = 13 ⇔ m + 7 = 13' : 'Thay x₁ + x₂ = 3 vào biểu thức', c: 'var(--fg)' },
          { t: st > 2 ? '⇔ m = 6 (thỏa Δ = 25 > 0)' : 'Kiểm tra điều kiện hai nghiệm phân biệt', c: '#10b981' },
          st > 3 ? '🎯 Đáp án: m = 6' : 'A(−1,1), B(4,16) ⇒ 1 + 12 = 13',
          st > 3
        )}
      `;
      el.querySelector('#v30-420c-lbl').textContent = `m = ${mv.toFixed(1)} ⇒ y₁ + 3x₂ = ${val.toFixed(1)}`;
      el.querySelector('#v30-420c-info').innerHTML = `Nhờ thế <code>y₁ = 3x₁ + m − 2</code>, biểu thức bất đối xứng thu gọn thành <code>m + 7 = ${val.toFixed(1)}</code> ⇒ Đạt <code>13</code> tại <b>m = 6</b>!`;
    }

    sl.addEventListener('input', () => { mv = +sl.value / 10; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mv = [2.5, 3.5, 5.0, 6.0, 6.0][s] || 6.0;
      sl.value = String(Math.round(mv * 10));
      render();
    };
    render();
  });

  regVar('420-4', 'Điều Kiện Tiếp Tuyến Parabol Δ\' = 0: y = 4x + k Tiếp Xúc y = x² Tại T(2, 4)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét họ đường thẳng có hệ số góc <code>4</code> là <code>(d): y = 4x + k</code> và Parabol <code>(P): y = x²</code>.',
    '👣 <b>Bước 1/4:</b> Lập phương trình hoành độ giao điểm: <code>x² − 4x − k = 0</code> có biệt thức thu gọn <code>Δ\' = (−2)² − (−k) = 4 + k</code>.',
    '🔎 <b>Bước 2/4:</b> Đường thẳng <code>(d)</code> tiếp xúc với <code>(P)</code> tại duy nhất 1 điểm khi và chỉ khi <code>Δ\' = 0 ⇔ 4 + k = 0 ⇔ k = −4</code>.',
    '📐 <b>Bước 3/4:</b> Tại <code>k = −4</code>, phương trình <code>(x − 2)² = 0</code> có nghiệm kép <code>x₀ = 2 ⇒ y₀ = x₀² = 4</code>, tức tiếp điểm là <code>T(2, 4)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thay vào biểu thức: <b>x₀ + y₀ − k = 2 + 4 − (−4) = 10</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-420d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Dịch chuyển tung độ gốc k: <b id="v30-420d-lbl" class="readout-mono">k = −4.0 (Tiếp xúc!)</b></span>
          <input id="v30-420d-sl" type="range" min="-70" max="10" step="5" value="-40" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-420d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-420d-svg');
    const sl = el.querySelector('#v30-420d-sl');
    let st = 0, kv = -4.0;
    const sx = x => 90 + x * 34;
    const sy = y => 176 - y * 10.5;

    function render() {
      let pPts = '';
      for (let i = 0; i < 61; i++) {
        const xi = -1.6 + (5.4 * i) / 60;
        pPts += `${sx(xi).toFixed(1)},${sy(xi * xi).toFixed(1)} `;
      }
      const dp = 4 + kv;
      const isTan = Math.abs(dp) < 0.05;
      const lineCol = isTan ? '#10b981' : (dp > 0 ? '#d97706' : '#e11d48');
      let ptsMark = '';
      if (isTan) {
        ptsMark = `<circle cx="${sx(2)}" cy="${sy(4)}" r="5.6" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
                   <text x="${sx(2) + 8}" y="${sy(4) + 4}" font-size="9.6" font-weight="900" fill="#10b981">T(2, 4)★</text>`;
      } else if (dp > 0) {
        const r1 = 2 - Math.sqrt(dp), r2 = 2 + Math.sqrt(dp);
        ptsMark = `<circle cx="${sx(r1).toFixed(1)}" cy="${sy(r1 * r1).toFixed(1)}" r="4.2" fill="#d97706"/>
                   <circle cx="${sx(r2).toFixed(1)}" cy="${sy(r2 * r2).toFixed(1)}" r="4.2" fill="#d97706"/>`;
      }

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tiếp Tuyến Parabol y = x² &amp; y = 4x + k: Tiếp Điểm T(2, 4)</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Họ đường thẳng y = 4x + k song song</text>
        <line x1="28" y1="${sy(0)}" x2="250" y2="${sy(0)}" stroke="var(--border-bright)" stroke-width="1.3"/>
        <line x1="${sx(0)}" y1="60" x2="${sx(0)}" y2="228" stroke="var(--border-bright)" stroke-width="1.3"/>
        <polyline points="${pPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.4"/>
        <line x1="${sx(-0.5).toFixed(1)}" y1="${sy(-2 + kv).toFixed(1)}" x2="${sx(3.6).toFixed(1)}" y2="${sy(14.4 + kv).toFixed(1)}" stroke="${lineCol}" stroke-width="2.2"/>
        ${ptsMark}
        <text x="139" y="233" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">k = ${kv.toFixed(1)} ⇒ Δ' = 4 + k = ${dp.toFixed(1)}</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.9" font-weight="900" fill="${lineCol}">${isTan ? 'Tiếp xúc duy nhất tại T(2, 4)!' : (dp > 0 ? 'Cát tuyến (2 giao điểm phân biệt)' : 'Không cắt Parabol (0 giao điểm)')}</text>
        ${cardSvg(
          'ĐIỀU KIỆN TIẾP XÚC Δ\' = 0',
          { t: 'PT hoành độ: x² − 4x − k = 0', c: '#0ea5e9' },
          { t: st > 0 ? 'Biệt thức thu gọn: Δ\' = 4 + k' : 'Tính Δ\' = b\'² − ac', c: 'var(--fg)' },
          { t: st > 1 ? 'Tiếp xúc ⇔ Δ\' = 0 ⇔ k = −4' : 'Giải điều kiện nghiệm kép duy nhất', c: '#10b981' },
          { t: st > 2 ? 'Hoành độ tiếp điểm: x₀ = −b/(2a) = 2' : 'Tìm tọa độ điểm tiếp xúc T(x₀, y₀)', c: '#d97706' },
          { t: st > 2 ? 'Tung độ tiếp điểm: y₀ = 2² = 4' : 'Thay x₀ = 2 vào y = x²', c: '#7c3aed' },
          { t: st > 2 ? 'x₀ + y₀ − k = 2 + 4 − (−4)' : 'Chú ý dấu trừ của k = −4!', c: 'var(--fg)' },
          st > 3 ? '🎯 Kết quả: x₀ + y₀ − k = 10' : 'Tính giá trị x₀ + y₀ − k',
          st > 3
        )}
      `;
      el.querySelector('#v30-420d-lbl').textContent = `k = ${kv.toFixed(1)} (Δ' = ${dp.toFixed(1)})`;
      el.querySelector('#v30-420d-info').innerHTML = `Khi <code>k = −4</code>: <code>x² − 4x + 4 = (x − 2)² = 0</code> tiếp xúc tại <code>T(2, 4)</code> ⇒ <code>x₀ + y₀ − k = 2 + 4 − (−4) =</code> <b>10</b>!`;
    }

    sl.addEventListener('input', () => { kv = +sl.value / 10; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      kv = [0.0, -6.0, -2.0, -4.0, -4.0][s] ?? -4.0;
      sl.value = String(Math.round(kv * 10));
      render();
    };
    render();
  });

  // ==========================================================================
  // 421-1..4: HỆ THỨC LƯỢNG GIÁC (SIN, COSIN, HERON) & CỰC TRỊ ĐƯỜNG TRÒN
  // ==========================================================================
  ECAP.g9_trig_heron_circle_opt = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác vàng Olympiad <code>ABC</code> có ba cạnh liên tiếp <code>AB = 13, BC = 14, CA = 15</code> (cm), nửa chu vi <code>p = (13 + 14 + 15)/2 = 21</code> cm.',
    '👣 <b>Bước 1/4:</b> Tính diện tích theo Heron: <code>S = √[21·(21−14)·(21−15)·(21−13)] = √(21·7·6·8) = 84 cm²</code> (tương ứng đường cao <code>AH = 12</code> chia đáy <code>14 = 5 + 9</code>!).',
    '🔎 <b>Bước 2/4:</b> Bán kính đường tròn nội tiếp <code>(I; r)</code> tiếp xúc cả 3 cạnh: <code>S = p · r ⇒ r = S / p = 84 / 21 = 4 cm</code>.',
    '📐 <b>Bước 3/4:</b> Mở rộng hệ thức đường tròn ngoại tiếp <code>(O; R)</code>: <code>R = abc / (4S) = (13·14·15) / 336 = 65/8 = 8.125 cm</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng diện tích và bán kính nội tiếp là <b>S + r = 84 + 4 = 88</b>!'
  ];

  REG.g9_trig_heron_circle_opt = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-421a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Lớp cấu trúc hình học (13–14–15): <b id="v30-421a-lbl" class="readout-mono">Nội tiếp r = 4 &amp; Heron S = 84</b></span>
          <button type="button" id="v30-421a-btn" class="btn btn-primary stepper-btn">Đổi lớp quan sát</button>
        </div>
        <div class="readout-box readout-mono" id="v30-421a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-421a-svg');
    let st = 0, layer = 2; // 0: base, 1: altitude h=12, 2: incircle r=4, 3: +circumcircle R=65/8
    // Exact geometry scale 11.2 px/cm: B(52, 210), C(208.8, 210), H(108, 210), A(108, 75.6)
    // Incenter I at (6, 4) from B => (119.2, 165.2), r = 44.8 px
    // Circumcenter O at (7, 33/8) from B => (130.4, 163.8), R = 91.0 px (top 72.8, bot 254.8!)
    const sc = 11.2, bx = 52, by = 210;
    const cx = bx + 14 * sc, hx = bx + 5 * sc, ay = by - 12 * sc;
    const ix = bx + 6 * sc, iy = by - 4 * sc, ir = 4 * sc;
    const ox = bx + 7 * sc, oy = by - 4.125 * sc, orad = 8.125 * sc;

    function render() {
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tam Giác Heron (13, 14, 15): Đường Cao h=12, Nội Tiếp r=4</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="51" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">Ghép hai tam giác vuông 5-12-13 &amp; 9-12-15</text>
        ${layer === 3 ? `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="${orad.toFixed(1)}" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>` : ''}
        <polygon points="${hx.toFixed(1)},${ay.toFixed(1)} ${bx},${by} ${cx.toFixed(1)},${by}" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" stroke-width="2.3"/>
        ${gte(layer, 1) ? `<line x1="${hx.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${by}" stroke="#d97706" stroke-width="1.9" stroke-dasharray="4 2"/>` : ''}
        ${gte(layer, 2) ? `<circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${ir.toFixed(1)}" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.2"/>
                           <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="3.2" fill="#10b981"/>
                           <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${ix.toFixed(1)}" y2="${by}" stroke="#10b981" stroke-width="1.8"/>` : ''}
        <text x="${hx.toFixed(1)}" y="${(ay - 7).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">A</text>
        <text x="${bx - 10}" y="${by + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">B</text>
        <text x="${(cx + 11).toFixed(1)}" y="${by + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">C</text>
        <text x="64" y="138" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">13</text>
        <text x="176" y="138" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0ea5e9">15</text>
        <text x="132" y="226" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">BC = 14 (BH=5, HC=9)</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.8" font-weight="900" fill="#10b981">${layer === 3 ? 'R = abc/(4S) = 65/8 • r = 4 • S = 84' : 'h = 12 ⇒ S = 84 cm², r = S/p = 4 cm'}</text>
        ${cardSvg(
          'CÔNG THỨC HERON & BÁN KÍNH r',
          { t: 'Ba cạnh: a = 14, b = 15, c = 13 (cm)', c: '#0ea5e9' },
          { t: st > 0 ? 'Nửa chu vi: p = (13+14+15)/2 = 21 cm' : 'Tính nửa chu vi p của △ABC', c: 'var(--fg)' },
          { t: st > 0 ? 'Heron: S = √(21 · 7 · 6 · 8) = 84 cm²' : 'Áp dụng S = √[p(p−a)(p−b)(p−c)]', c: '#d97706' },
          { t: st > 1 ? 'Hệ thức nội tiếp: S = p · r' : 'Liên hệ diện tích S với bán kính r', c: '#10b981' },
          { t: st > 1 ? '⇒ r = S / p = 84 / 21 = 4 cm' : 'Tính bán kính đường tròn nội tiếp', c: '#10b981' },
          { t: st > 2 ? 'Mở rộng: AH = 12, R = abc/(4S) = 65/8' : 'Kiểm chứng bằng đường cao AH = 12', c: '#7c3aed' },
          st > 3 ? '🎯 Tổng S + r = 84 + 4 = 88' : 'Cộng S + r theo yêu cầu đề bài',
          st > 3
        )}
      `;
      const names = ['Tam giác 13–14–15', 'Đường cao AH = 12 (5+9)', 'Nội tiếp (I; r = 4)', 'Nội tiếp r=4 & Ngoại tiếp R=65/8'];
      el.querySelector('#v30-421a-lbl').textContent = names[layer];
      el.querySelector('#v30-421a-info').innerHTML = `Tam giác <code>(13, 14, 15)</code> có nửa chu vi <code>p = 21</code>, diện tích <code>S = 84 cm²</code> và bán kính nội tiếp <code>r = 84/21 = 4 cm</code> ⇒ <b>S + r = 88</b>!`;
    }

    el.querySelector('#v30-421a-btn').addEventListener('click', () => { layer = (layer + 1) % 4; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      layer = [0, 1, 2, 3, 2][s] ?? 2;
      render();
    };
    render();
  };

  regVar('421-2', 'Định Lý Trung Tuyến Apollonius (Cosin Kép): AB=7, AC=9, BC=8 ⇒ AM² = 49', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> có <code>AB = 7, AC = 9, BC = 8</code> (cm) và <code>M</code> là trung điểm <code>BC</code> (<code>BM = CM = 4 cm</code>).',
    '👣 <b>Bước 1/4:</b> Đặt <code>∠AMB = θ</code> thì <code>∠AMC = 180° − θ</code> (hai góc kề bù nên <code>cos(180° − θ) = −cos θ</code>).',
    '🔎 <b>Bước 2/4:</b> Định lý Cosin trong <code>△ABM</code> và <code>△ACM</code>: <code>AB² = AM² + BM² − 2·AM·BM·cos θ</code> và <code>AC² = AM² + CM² + 2·AM·CM·cos θ</code>.',
    '📐 <b>Bước 3/4:</b> Cộng hai đẳng thức (triệt tiêu hoàn toàn <code>cos θ</code>!): <code>AB² + AC² = 2·AM² + BC²/2 ⇒ AM² = (2·AB² + 2·AC² − BC²) / 4</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thay số: <code>AM² = (2·49 + 2·81 − 64) / 4 = 196 / 4 =</code> <b>49 cm²</b> (nên <code>AM = 7 cm = AB</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-421b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Chế độ chứng minh Định lý Cosin kép: <b id="v30-421b-lbl" class="readout-mono">Tổng Apollonius ⇒ AM² = 49</b></span>
          <button type="button" id="v30-421b-btn" class="btn btn-primary stepper-btn">Đổi tam giác con</button>
        </div>
        <div class="readout-box readout-mono" id="v30-421b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-421b-svg');
    let st = 0, sub = 0; // 0: both, 1: ABM, 2: ACM
    // Exact coords (19.5 px/cm): B(54, 210), C(210, 210), M(132, 210), A = (54 + 2*19.5, 210 - 3*sqrt(5)*19.5) = (93, 79.2)
    const bx = 54, cx = 210, mx = 132, by = 210, ax = 93, ay = 79.2;

    function render() {
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Trung Tuyến Apollonius: AB=7, AC=9, BC=8 ⇒ AM² = 49</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Hai góc kề bù tại M triệt tiêu cos θ</text>
        <polygon points="${ax},${ay} ${bx},${by} ${mx},${by}" fill="${sub === 2 ? 'transparent' : 'rgba(14,165,233,0.18)'}" stroke="#0ea5e9" stroke-width="2"/>
        <polygon points="${ax},${ay} ${mx},${by} ${cx},${by}" fill="${sub === 1 ? 'transparent' : 'rgba(124,58,237,0.16)'}" stroke="#7c3aed" stroke-width="2"/>
        <line x1="${ax}" y1="${ay}" x2="${mx}" y2="${by}" stroke="#10b981" stroke-width="2.8"/>
        <circle cx="${mx}" cy="${by}" r="4.2" fill="#d97706"/>
        <text x="${ax}" y="${ay - 8}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">A</text>
        <text x="${bx - 11}" y="${by + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">B</text>
        <text x="${mx}" y="${by + 16}" text-anchor="middle" font-size="9.6" font-weight="900" fill="#d97706">M (BM=CM=4)</text>
        <text x="${cx + 11}" y="${by + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">C</text>
        <text x="60" y="142" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0ea5e9">c = 7</text>
        <text x="166" y="138" text-anchor="middle" font-size="9.6" font-weight="900" fill="#7c3aed">b = 9</text>
        <text x="126" y="158" text-anchor="start" font-size="9.6" font-weight="900" fill="#10b981">AM = 7</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.9" font-weight="900" fill="#10b981">AM² = (2·7² + 2·9² − 8²)/4 = 49 cm²</text>
        ${cardSvg(
          'ĐỊNH LÝ COSIN KÉP TẠI TRUNG ĐIỂM',
          { t: 'AB = 7, AC = 9, BC = 8 ⇒ BM = CM = 4', c: '#0ea5e9' },
          { t: st > 0 ? '△ABM: 7² = AM² + 4² − 8·AM·cos θ' : 'Viết Định lý Cosin trong △ABM', c: '#0ea5e9' },
          { t: st > 1 ? '△ACM: 9² = AM² + 4² + 8·AM·cos θ' : 'Góc bù 180°−θ đổi dấu thành +cos θ', c: '#7c3aed' },
          { t: st > 2 ? 'Cộng vế: 7² + 9² = 2·AM² + 2·4²' : 'Cộng hai vế khử ±8·AM·cos θ', c: '#d97706' },
          { t: st > 2 ? '⇔ 49 + 81 = 2·AM² + 32 ⇔ 2·AM² = 98' : 'Tổng quát: AM² = (2b² + 2c² − a²)/4', c: 'var(--fg)' },
          { t: st > 2 ? '⇔ AM² = 49 (△ABM cân: AM = AB = 7!)' : 'Chia hai vế cho 2', c: '#10b981' },
          st > 3 ? '🎯 Bình phương AM² = 49' : 'Đơn vị: cm²',
          st > 3
        )}
      `;
      const lbls = ['Tổng Apollonius ⇒ AM² = 49', 'Xét △ABM (góc θ)', 'Xét △ACM (góc bù 180° − θ)'];
      el.querySelector('#v30-421b-lbl').textContent = lbls[sub];
      el.querySelector('#v30-421b-info').innerHTML = `Cộng định lý Cosin trên <code>△ABM</code> và <code>△ACM</code> triệt tiêu <code>cos θ</code>, cho <code>AM² = (98 + 162 − 64)/4 =</code> <b>49 cm²</b>!`;
    }

    el.querySelector('#v30-421b-btn').addEventListener('click', () => { sub = (sub + 1) % 3; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sub = [0, 1, 2, 0, 0][s] || 0;
      render();
    };
    render();
  });

  regVar('421-3', 'Định Lý Sin & Bổ Đề Trực Tâm AH = 2·OM: R = 10, ∠A = 60° ⇒ BC² + AH² = 400', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác nhọn <code>ABC</code> nội tiếp <code>(O; R = 10 cm)</code> có góc <code>∠BAC = 60°</code> và trực tâm <code>H</code>.',
    '👣 <b>Bước 1/4:</b> Kẻ đường kính <code>AK = 2R</code>. Vì <code>BH ∥ KC</code> (cùng <code>⊥ AC</code>) và <code>CH ∥ KB</code> (cùng <code>⊥ AB</code>), tứ giác <code>BHCK</code> là <b>hình bình hành</b>!',
    '🔎 <b>Bước 2/4:</b> Gọi <code>M</code> là trung điểm <code>BC</code> ⇒ <code>M</code> cũng là trung điểm <code>HK</code>. Đường trung bình <code>OM</code> của <code>△AHK</code> cho bổ đề kinh điển <b>AH = 2·OM</b>!',
    '📐 <b>Bước 3/4:</b> Trong <code>△OMB</code> vuông tại <code>M</code>: <code>BM² + OM² = OB² = R² ⇒ (BC/2)² + (AH/2)² = R² ⇒ BC² + AH² = 4R²</code> (bất biến tuyệt đối!).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cụ thể <code>BC = 2R sin 60° = 10√3</code> (<code>BC² = 300</code>), <code>AH = 2R cos 60° = 10</code> (<code>AH² = 100</code>) ⇒ <b>BC² + AH² = 400</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-421c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Trượt đỉnh A trên cung nhọn ∠A = 60°: <b id="v30-421c-lbl" class="readout-mono">BC² + AH² = 400 (Bất biến!)</b></span>
          <input id="v30-421c-sl" type="range" min="68" max="114" step="2" value="98" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-421c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-421c-svg');
    const sl = el.querySelector('#v30-421c-sl');
    let st = 0, deg = 98;
    const ox = 139, oy = 140, R = 70;
    // Fixed chord BC at 30 deg below center => ∠BOC = 120 deg => ∠BAC = 60 deg!
    const my = oy + R * 0.5;
    const bx = ox - R * Math.sqrt(3) * 0.5, cx = ox + R * Math.sqrt(3) * 0.5;

    function render() {
      const rad = (deg * Math.PI) / 180;
      const ax = ox + R * Math.cos(rad), ay = oy - R * Math.sin(rad);
      const kx = 2 * ox - ax, ky = 2 * oy - ay;
      // Euler vector OH = OA + OB + OC => H = A + (0, R) since OB + OC = (0, R) downward!
      const hx = ax, hy = ay + R;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Bất Biến Trực Tâm (O; R = 10): BC² + AH² = 4R² = 400</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">Hình bình hành BHCK ⇒ AH = 2·OM = 10</text>
        <circle cx="${ox}" cy="${oy}" r="${R}" fill="none" stroke="#0ea5e9" stroke-width="1.9"/>
        ${st > 0 ? `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${kx.toFixed(1)}" y2="${ky.toFixed(1)}" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.4"/>
                    <polygon points="${bx.toFixed(1)},${my.toFixed(1)} ${hx.toFixed(1)},${hy.toFixed(1)} ${cx.toFixed(1)},${my.toFixed(1)} ${kx.toFixed(1)},${ky.toFixed(1)}" fill="rgba(124,58,237,0.1)" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.2"/>` : ''}
        <polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${my.toFixed(1)} ${cx.toFixed(1)},${my.toFixed(1)}" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" stroke-width="2.1"/>
        <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#10b981" stroke-width="2.8"/>
        <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${my}" stroke="#d97706" stroke-width="2.6"/>
        <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="4.3" fill="#0ea5e9"/>
        <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4.3" fill="#10b981"/>
        <circle cx="${ox}" cy="${oy}" r="3.4" fill="#d97706"/>
        <text x="${(bx - 10).toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">B</text>
        <text x="${(cx + 10).toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">C</text>
        <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">BC=10√3 (300) • AH=2·OM=10 (100)</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="#10b981">BC² + AH² = 300 + 100 = 400 cm²</text>
        ${cardSvg(
          'ĐƯỜNG KÍNH AK & BỔ ĐỀ AH = 2·OM',
          { t: '(O; R = 10 cm), ∠BAC = 60° (△ABC nhọn)', c: '#0ea5e9' },
          { t: st > 0 ? 'Kẻ ĐK AK = 2R ⇒ BHCK là hình bình hành' : 'Dựng đường kính phụ AK = 2R = 20', c: '#7c3aed' },
          { t: st > 1 ? 'Đường trung bình △AHK ⇒ AH = 2·OM' : 'Gọi M là trung điểm chung BC và HK', c: '#d97706' },
          { t: st > 2 ? 'Pythagoras △OMB: BM² + OM² = R²' : 'Xét tam giác vuông △OMB tại M', c: 'var(--fg)' },
          { t: st > 2 ? '⇔ (BC/2)² + (AH/2)² = R² ⇒ 4R²' : 'Nhân 4 hai vế: BC² + AH² = 4R²', c: '#10b981' },
          { t: st > 2 ? 'Định lý Sin: (10√3)² + 10² = 300 + 100' : 'Hoặc BC=2R sin 60°, AH=2R cos 60°', c: 'var(--muted)' },
          st > 3 ? '🎯 BC² + AH² = 4·10² = 400' : 'Thay R = 10 cm vào 4R²',
          st > 3
        )}
      `;
      el.querySelector('#v30-421c-lbl').textContent = `Góc vị trí A=${deg}° ⇒ BC²+AH²=400`;
      el.querySelector('#v30-421c-info').innerHTML = `Dù đỉnh <code>A</code> trượt trên cung nhọn <code>∠BAC = 60°</code>, vectơ <code>AH = 2·OM</code> luôn dài <code>10 cm</code> và <code>BC = 10√3 cm</code> ⇒ <b>BC² + AH² = 400</b>!`;
    }

    sl.addEventListener('input', () => { deg = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      deg = [98, 98, 76, 110, 98][s] || 98;
      sl.value = String(deg);
      render();
    };
    render();
  });

  regVar('421-4', 'Cực Trị Bunyakovsky Trên Đường Tròn: Đường Kính AB = 10 ⇒ Max(3·MA + 4·MB) = 50', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Điểm <code>M</code> di động trên nửa đường tròn đường kính <code>AB = 10 cm</code>. Cần tìm cực đại <code>P = 3·MA + 4·MB</code>.',
    '👣 <b>Bước 1/4:</b> Góc nội tiếp chắn nửa đường tròn là góc vuông <code>∠AMB = 90°</code> ⇒ Bất biến Pythagoras <code>MA² + MB² = AB² = 100</code>.',
    '🔎 <b>Bước 2/4:</b> Áp dụng BĐT Bunyakovsky (Cauchy–Schwarz) cho 2 bộ <code>(3, 4)</code> và <code>(MA, MB)</code>: <code>(3·MA + 4·MB)² ≤ (3² + 4²)(MA² + MB²)</code>.',
    '📐 <b>Bước 3/4:</b> Thay số: <code>P² ≤ 25 · 100 = 2500 ⇒ P ≤ √2500 = 50 cm</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dấu bằng đạt khi <code>MA/3 = MB/4</code> kết hợp <code>MA² + MB² = 100 ⇒ MA = 6, MB = 8</code> ⇒ <b>Max P = 50 cm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-421d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Di chuyển M trên nửa đường tròn (∠MAB): <b id="v30-421d-lbl" class="readout-mono">MA=6.0, MB=8.0 ⇒ P=50.0</b></span>
          <input id="v30-421d-sl" type="range" min="15" max="75" step="1" value="53" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-421d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-421d-svg');
    const sl = el.querySelector('#v30-421d-sl');
    let st = 0, ang = 53.13;
    const ox = 139, oy = 196, R = 86;
    const ax = ox - R, bx = ox + R;

    function render() {
      const al = (ang * Math.PI) / 180;
      const ma = 10 * Math.cos(al), mb = 10 * Math.sin(al);
      const pv = 3 * ma + 4 * mb;
      const mx = ox - R * Math.cos(2 * al), my = oy - R * Math.sin(2 * al);
      // Optimal M*: cos al = 0.6 => cos 2al = 2(0.36)-1 = -0.28, sin 2al = 0.96
      const optX = ox - R * (-0.28), optY = oy - R * 0.96;
      const hit = pv > 49.96;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cực Trị Bunyakovsky Đường Tròn: Max(3·MA + 4·MB) = 50</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">Đường kính AB = 10 cm ⇒ MA² + MB² = 100</text>
        <path d="M ${ax} ${oy} A ${R} ${R} 0 0 1 ${bx} ${oy}" fill="rgba(14,165,233,0.08)" stroke="#0ea5e9" stroke-width="2.2"/>
        <line x1="${ax}" y1="${oy}" x2="${bx}" y2="${oy}" stroke="var(--border-bright)" stroke-width="2"/>
        <line x1="${ax}" y1="${oy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#7c3aed" stroke-width="2.2"/>
        <line x1="${bx}" y1="${oy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#d97706" stroke-width="2.2"/>
        <circle cx="${optX.toFixed(1)}" cy="${optY.toFixed(1)}" r="6" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 2"/>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="5" fill="${hit ? '#10b981' : '#e11d48'}" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${ax - 11}" y="${oy + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">A</text>
        <text x="${ox}" y="${oy + 16}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">O (R = 5)</text>
        <text x="${bx + 11}" y="${oy + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">B</text>
        <text x="139" y="233" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">MA = ${ma.toFixed(2)} cm • MB = ${mb.toFixed(2)} cm</text>
        <text x="139" y="253" text-anchor="middle" font-size="10" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">P = 3·MA + 4·MB = ${pv.toFixed(2)} ≤ 50.00 cm</text>
        ${cardSvg(
          'PYTHAGORAS + BUNYAKOVSKY',
          { t: 'M ∈ nửa (O) ĐK AB = 10 ⇒ ∠AMB = 90°', c: '#0ea5e9' },
          { t: st > 0 ? 'Pythagoras: MA² + MB² = 10² = 100' : 'Lập tổng bình phương hai dây cung', c: 'var(--fg)' },
          { t: st > 1 ? '(3·MA + 4·MB)² ≤ (3² + 4²)(MA² + MB²)' : 'Áp dụng BĐT Bunyakovsky trọng số 3, 4', c: '#d97706' },
          { t: st > 1 ? 'P² ≤ 25 · 100 = 2500 ⇒ P ≤ 50' : 'Khai căn hai vế dương', c: '#10b981' },
          { t: st > 2 ? 'Đẳng thức: MA / 3 = MB / 4 = k > 0' : 'Điều kiện xảy ra dấu bằng tỷ lệ', c: '#7c3aed' },
          { t: st > 2 ? '25k² = 100 ⇒ k = 2 ⇒ (MA,MB) = (6,8)' : 'Tồn tại điểm M* thật trên cung!', c: '#10b981' },
          st > 3 ? '🎯 Max P = 50 cm' : '3·6 + 4·8 = 18 + 32 = 50',
          st > 3
        )}
      `;
      el.querySelector('#v30-421d-lbl').textContent = `MA=${ma.toFixed(1)}, MB=${mb.toFixed(1)} ⇒ P=${pv.toFixed(2)}`;
      el.querySelector('#v30-421d-info').innerHTML = `Nhờ <code>MA² + MB² = 100</code>, BĐT Bunyakovsky chặn <code>P = 3·MA + 4·MB = ${pv.toFixed(2)} ≤</code> <b>50 cm</b> (đạt tại <code>MA = 6, MB = 8</code>)!`;
    }

    sl.addEventListener('input', () => {
      const v = +sl.value;
      ang = v === 53 ? 53.13 : v;
      if (st === 0) st = 3;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      ang = [28, 38, 68, 53.13, 53.13][s] || 53.13;
      sl.value = String(Math.round(ang));
      render();
    };
    render();
  });

  // ==========================================================================
  // 422-1..4: TỔ HỢP TẬP HỢP, TÔ MÀU LƯỚI & DIRICHLET NÂNG CAO (ĐỀ CHUYÊN)
  // ==========================================================================
  ECAP.g9_comb_dirichlet_grid = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bài toán kinh điển của Paul Erdős: Chọn ít nhất bao nhiêu số từ <code>{1, 2, ..., 20}</code> để chắc chắn có 2 số chia hết cho nhau?',
    '👣 <b>Bước 1/4:</b> Phản ví dụ chặn dưới: Nếu chỉ chọn <b>10 số nửa trên</b> <code>{11, 12, ..., 20}</code> thì tỷ số hai số bất kỳ <code>&lt; 20/11 &lt; 2</code> ⇒ không số nào chia hết cho số nào!',
    '🔎 <b>Bước 2/4:</b> Phân hoạch <code>{1..20}</code> thành <b>10 lồng nhân đôi</b> theo phần lõi lẻ <code>m ∈ {1, 3, 5, 7, 9, 11, 13, 15, 17, 19}</code> với biểu diễn duy nhất <code>x = 2ᵏ · m</code>.',
    '📐 <b>Bước 3/4:</b> Hai số cùng rơi vào một lồng lõi lẻ <code>m</code> có dạng <code>2ᵃ·m</code> và <code>2ᵇ·m</code> (<code>a &lt; b</code>) nên số lớn chắc chắn chia hết cho số bé!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chọn <b>11 số</b> bỏ vào <code>10</code> lồng phần lẻ ⇒ Theo Dirichlet luôn có <code>≥ 1</code> lồng chứa <code>≥ 2</code> số chia hết cho nhau ⇒ Đáp án <b>11</b>!'
  ];

  REG.g9_comb_dirichlet_grid = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-422a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Bổ sung số thứ 11 vào tập {11..20}: <b id="v30-422a-lbl" class="readout-mono">Thêm số 5 ⇒ {5, 20} trùng lồng!</b></span>
          <input id="v30-422a-sl" type="range" min="0" max="10" step="1" value="5" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-422a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-422a-svg');
    const sl = el.querySelector('#v30-422a-sl');
    const cages = [
      { m: 1, arr: [1, 2, 4, 8, 16], base: 16 },
      { m: 3, arr: [3, 6, 12], base: 12 },
      { m: 5, arr: [5, 10, 20], base: 20 },
      { m: 7, arr: [7, 14], base: 14 },
      { m: 9, arr: [9, 18], base: 18 },
      { m: 11, arr: [11], base: 11 },
      { m: 13, arr: [13], base: 13 },
      { m: 15, arr: [15], base: 15 },
      { m: 17, arr: [17], base: 17 },
      { m: 19, arr: [19], base: 19 }
    ];
    let st = 0, extra = 5; // 0 means only 10 numbers {11..20}; 1..10 adds number `extra`

    function oddCore(n) {
      let v = n;
      while (v > 0 && v % 2 === 0) v /= 2;
      return v;
    }

    function render() {
      const hitCore = extra > 0 ? oddCore(extra) : -1;
      let boxes = '';
      cages.forEach((cg, idx) => {
        const col = idx < 5 ? 0 : 1;
        const row = idx % 5;
        const bx = col === 0 ? 27 : 151;
        const by = 60 + row * 34;
        const bw = col === 0 ? 118 : 98;
        const hit = cg.m === hitCore;
        const fill = hit ? 'rgba(16,185,129,0.25)' : 'var(--card)';
        const stroke = hit ? '#10b981' : 'var(--border-bright)';
        const txt = col === 0 ? `${cg.m}:{${cg.arr.join(',')}}` : `m=${cg.m}: {${cg.base}}`;
        boxes += `
          <rect x="${bx}" y="${by}" width="${bw}" height="28" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${hit ? 2.1 : 1.2}"/>
          <text x="${bx + bw / 2}" y="${by + 18}" text-anchor="middle" font-size="9.4" font-weight="${hit ? '900' : '800'}" fill="${hit ? '#10b981' : 'var(--fg)'}">${txt}</text>
        `;
      });
      const hitCage = cages.find(c => c.m === hitCore);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Phân Hoạch 10 Lồng Lõi Lẻ Erdős x = 2ᵏ·m Trên Tập {1..20}</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="51" text-anchor="middle" font-size="9.9" font-weight="800" fill="#0ea5e9">10 lồng xích nhân đôi theo phần lẻ m</text>
        ${boxes}
        <text x="139" y="251" text-anchor="middle" font-size="9.2" font-weight="900" fill="${extra > 0 ? '#10b981' : '#d97706'}">${extra === 0 ? '10 số {11..20}: mỗi lồng 1 số (An toàn!)' : `11 số (+${extra}): lồng m=${hitCore} ⇒ ${extra} | ${hitCage.base}!`}</text>
        ${cardSvg(
          'PHÂN HOẠCH XÍCH LŨY THỪA 2ᵏ·m',
          { t: 'Tập gốc: {1, 2, ..., 20} (10 số lẻ)', c: '#0ea5e9' },
          { t: st > 0 ? 'Phản ví dụ 10 số: {11, 12, ..., 20}' : 'Thử tập 10 số lớn nhất nửa trên', c: '#d97706' },
          { t: st > 0 ? 'Mọi tỷ số < 20/11 < 2 ⇒ chưa đủ!' : 'Không có cặp nào chia hết cho nhau', c: '#e11d48' },
          { t: st > 1 ? 'Viết x = 2ᵏ · m (m lẻ ∈ {1,3,...,19})' : 'Tách lũy thừa của 2 khỏi phần lẻ m', c: 'var(--fg)' },
          { t: st > 2 ? 'Có đúng 10 lồng m; cùng lồng ⇒ a | b' : 'Hai số cùng m có dạng 2ᵃm | 2ᵇm', c: '#7c3aed' },
          { t: st > 2 ? '11 thỏ vào 10 lồng ⇒ ≥ 2 số cùng lồng!' : 'Áp dụng nguyên lý Dirichlet', c: '#10b981' },
          st > 3 ? '🎯 Ít nhất: 11 số' : 'Chặt cả hai chiều cần và đủ',
          st > 3
        )}
      `;
      el.querySelector('#v30-422a-lbl').textContent = extra === 0 ? 'Chỉ 10 số {11..20} (Chưa chia hết)' : `Thêm số ${extra} ⇒ ${extra} | ${hitCage.base}`;
      el.querySelector('#v30-422a-info').innerHTML = extra === 0
        ? `Tập <b>10 số</b> <code>{11..20}</code> rải mỗi số vào 1 lồng riêng nên không cặp nào chia hết • Kéo thanh trượt thêm số thứ 11 để thấy va chạm!`
        : `Thêm số thứ 11 là <code>${extra} = 2ᵏ·${hitCore}</code> rơi vào lồng <code>m = ${hitCore}</code> đang chứa <code>${hitCage.base}</code> ⇒ <b>${extra} ước của ${hitCage.base}</b> ⇒ Cần ít nhất <b>11 số</b>!`;
    }

    sl.addEventListener('input', () => { extra = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      extra = [0, 0, 3, 6, 5][s] ?? 5;
      sl.value = String(extra);
      render();
    };
    render();
  };

  regVar('422-2', 'Dirichlet Hình Học: Chia Hình Vuông 6×6 Thành 4 Ô 3×3 ⇒ 5 Điểm Khoảng Cách ≤ 3√2', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông lớn cạnh <code>6 cm</code>. Cần đặt ít nhất bao nhiêu điểm để luôn có 2 điểm cách nhau <code>≤ 3√2 cm</code>?',
    '👣 <b>Bước 1/4:</b> Phản ví dụ 4 điểm: Đặt 4 điểm tại 4 đỉnh góc của hình vuông cạnh <code>6 cm</code> ⇒ khoảng cách nhỏ nhất bằng <code>6 cm &gt; 3√2 ≈ 4.24 cm</code>!',
    '🔎 <b>Bước 2/4:</b> Kẻ 2 đường trung bình vuông góc chia hình vuông <code>6 × 6</code> thành <b>4 hình vuông con</b> bằng nhau, mỗi ô có cạnh <code>3 cm</code>.',
    '📐 <b>Bước 3/4:</b> Khoảng cách xa nhất giữa 2 điểm bất kỳ trong cùng một hình vuông cạnh <code>3 cm</code> là đường chéo <code>d_max = √(3² + 3²) = 3√2 cm</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đặt <b>5 điểm</b> vào <code>4</code> ô vuông con ⇒ Dirichlet ép ít nhất 1 ô chứa <code>≥ 2</code> điểm có khoảng cách <code>≤ 3√2 cm</code> ⇒ Đáp án <b>5 điểm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-422b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Đặt điểm thứ 5 vào các góc phần tư: <b id="v30-422b-lbl" class="readout-mono">5 điểm (Ô #2 trùng 2 điểm!)</b></span>
          <input id="v30-422b-sl" type="range" min="0" max="4" step="1" value="2" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-422b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-422b-svg');
    const sl = el.querySelector('#v30-422b-sl');
    let st = 0, qMode = 2; // 0: only 4 corners, 1..4: 5th point in quadrant 1..4
    // Square 6x6 at x in [61..217] (156px => 26px/cm), y in [60..216]
    const x0 = 61, y0 = 60, h = 78;
    const corners = [[x0 + 6, y0 + 6], [x0 + 150, y0 + 6], [x0 + 6, y0 + 150], [x0 + 150, y0 + 150]];
    const fifths = [null, [x0 + 56, y0 + 52], [x0 + 102, y0 + 56], [x0 + 54, y0 + 104], [x0 + 104, y0 + 102]];
    const qBoxes = [null, [x0, y0], [x0 + h, y0], [x0, y0 + h], [x0 + h, y0 + h]];

    function render() {
      let extraSvg = '';
      if (qMode > 0) {
        const qb = qBoxes[qMode], fp = fifths[qMode], cp = corners[qMode - 1];
        const distCm = Math.hypot(fp[0] - cp[0], fp[1] - cp[1]) / 26;
        extraSvg = `
          <rect x="${qb[0]}" y="${qb[1]}" width="${h}" height="${h}" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2.2"/>
          <line x1="${qb[0]}" y1="${qb[1]}" x2="${qb[0] + h}" y2="${qb[1] + h}" stroke="rgba(217,119,6,0.55)" stroke-dasharray="4 3" stroke-width="1.4"/>
          <line x1="${cp[0]}" y1="${cp[1]}" x2="${fp[0]}" y2="${fp[1]}" stroke="#10b981" stroke-width="2.4"/>
          <circle cx="${fp[0]}" cy="${fp[1]}" r="5.3" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
          <text x="139" y="253" text-anchor="middle" font-size="9.7" font-weight="900" fill="#10b981">Ô #${qMode} có 2 điểm: d = ${distCm.toFixed(2)} ≤ 3√2 ≈ 4.24 cm!</text>
        `;
      } else {
        extraSvg = `<text x="139" y="253" text-anchor="middle" font-size="9.7" font-weight="800" fill="#d97706">4 điểm sát 4 góc: min d ≈ 5.54 &gt; 3√2 cm</text>`;
      }

      let cDots = '';
      corners.forEach(p => {
        cDots += `<circle cx="${p[0]}" cy="${p[1]}" r="4.6" fill="#0ea5e9" stroke="var(--fg)" stroke-width="1.2"/>`;
      });

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Dirichlet Hình Học: Hình Vuông 6×6 Chia 4 Ô 3×3 (Chéo 3√2)</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="51" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">4 lồng hình vuông con 3 × 3 cm</text>
        <rect x="${x0}" y="${y0}" width="156" height="156" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.8"/>
        <line x1="${x0 + h}" y1="${y0}" x2="${x0 + h}" y2="${y0 + 156}" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.5"/>
        <line x1="${x0}" y1="${y0 + h}" x2="${x0 + 156}" y2="${y0 + h}" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.5"/>
        ${extraSvg}
        ${cDots}
        <text x="139" y="232" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Đường chéo ô 3×3: d_max = 3√2 ≈ 4.24 cm</text>
        ${cardSvg(
          'PHÂN HOẠCH HÌNH HỌC DIRICHLET',
          { t: 'Hình vuông cạnh 6 cm, ngưỡng d ≤ 3√2', c: '#0ea5e9' },
          { t: st > 0 ? '4 điểm ở 4 góc: d_min = 6 > 3√2 (thiếu)' : 'Kiểm tra phản ví dụ với 4 điểm', c: '#e11d48' },
          { t: st > 1 ? 'Chia thành 4 hình vuông con cạnh 3 cm' : 'Tìm cách chia lồng đường kính 3√2', c: '#7c3aed' },
          { t: st > 2 ? 'Đường chéo ô con: √(3² + 3²) = 3√2 cm' : 'Tính khoảng cách cực đại trong 1 ô', c: '#d97706' },
          { t: st > 2 ? '5 điểm đặt vào 4 ô ⇒ ⌈5/4⌉ = 2 điểm' : 'Áp dụng nguyên lý Dirichlet 5 thỏ 4 lồng', c: '#10b981' },
          { t: st > 2 ? 'Hai điểm cùng ô luôn cách nhau ≤ 3√2!' : 'Bất đẳng thức đường kính hình vuông', c: 'var(--fg)' },
          st > 3 ? '🎯 Ít nhất: 5 điểm' : 'Kết luận số điểm nhỏ nhất',
          st > 3
        )}
      `;
      el.querySelector('#v30-422b-lbl').textContent = qMode === 0 ? 'Chỉ 4 điểm góc (d > 3√2)' : `5 điểm (Điểm #5 rơi vào Ô #${qMode})`;
      el.querySelector('#v30-422b-info').innerHTML = `Chia hình vuông <code>6 × 6</code> thành <code>4</code> ô vuông con <code>3 × 3</code> (đường chéo <code>3√2 cm</code>): với <b>5 điểm</b> chắc chắn có 2 điểm nằm cùng một ô!`;
    }

    sl.addEventListener('input', () => { qMode = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      qMode = [0, 0, 1, 4, 2][s] ?? 2;
      sl.value = String(qMode);
      render();
    };
    render();
  });

  regVar('422-3', 'Tô Màu Lưới 3 × n Bằng 2 Màu: Cột Nhỏ Nhất n = 7 Luôn Có Hình Chữ Nhật Đơn Sắc', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng <code>3 hàng × n cột</code>, mỗi ô tô Đỏ hoặc Xanh. Tìm <code>n</code> nhỏ nhất để mọi cách tô luôn có 4 đỉnh hình chữ nhật cùng màu.',
    '👣 <b>Bước 1/4:</b> Xét 1 cột gồm 3 ô tô bởi 2 màu ⇒ Theo Dirichlet mỗi cột luôn có <b>ít nhất 2 ô cùng màu</b>!',
    '🔎 <b>Bước 2/4:</b> Mỗi cột sinh ra một chữ ký <code>(màu chủ đạo ∈ {Đỏ, Xanh}, cặp hàng trùng ∈ {{1,2}, {1,3}, {2,3}})</code> ⇒ Có tất cả <code>2 × C(3, 2) = 6</code> lồng chữ ký!',
    '📐 <b>Bước 3/4:</b> Phản ví dụ chặt với <code>n = 6</code>: xếp đúng 6 cột cân bằng <code>(ĐĐX, ĐXĐ, XĐĐ, XXĐ, XĐX, ĐXX)</code> thì chưa có hai cột nào trùng cặp cùng màu!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sang cột thứ <b>7</b>: <code>7</code> cột bỏ vào <code>6</code> lồng chữ ký bắt buộc có 2 cột trùng cặp hàng cùng màu, tạo hình chữ nhật đơn sắc ⇒ <b>n = 7</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-422c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Thử đủ 8 cách tô Cột thứ 7 (0..7): <b id="v30-422c-lbl" class="readout-mono">Mẫu #3: Đ-X-Đ ⇒ Trùng Cột 2!</b></span>
          <input id="v30-422c-sl" type="range" min="0" max="7" step="1" value="2" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-422c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-422c-svg');
    const sl = el.querySelector('#v30-422c-sl');
    // 1 = Red, 0 = Blue. First 6 columns are all 6 balanced patterns (zero monochromatic rectangle!)
    const baseCols = [
      [1, 1, 0], [1, 0, 1], [0, 1, 1],
      [0, 0, 1], [0, 1, 0], [1, 0, 0]
    ];
    const all8 = [
      [1, 1, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1],
      [0, 0, 0], [0, 0, 1], [0, 1, 0], [1, 0, 0]
    ];
    let st = 0, p7 = 2;

    function render() {
      const col7 = all8[p7];
      const grid = [...baseCols, col7];
      // Find dominant color & pair of rows in col7, and matching column in 0..5
      const ones = col7[0] + col7[1] + col7[2];
      const dom = gte(ones, 2) ? 1 : 0;
      const rows = [];
      for (let r = 0; r < 3; r++) if (col7[r] === dom && rows.length < 2) rows.push(r);
      let matchC = 0;
      for (let c = 0; c < 6; c++) {
        if (grid[c][rows[0]] === dom && grid[c][rows[1]] === dom) { matchC = c; break; }
      }

      const show7 = st === 0 || gte(st, 3);
      const nShow = st === 2 ? 6 : 7;
      let cells = '';
      for (let c = 0; c < nShow; c++) {
        const cx = 29 + c * 31;
        for (let r = 0; r < 3; r++) {
          const cy = 68 + r * 42;
          const isRed = grid[c][r] === 1;
          const isCorner = show7 && nShow === 7 && (c === matchC || c === 6) && (r === rows[0] || r === rows[1]);
          const fill = isRed ? 'rgba(225,29,72,0.28)' : 'rgba(14,165,233,0.28)';
          const stroke = isCorner ? '#d97706' : (isRed ? '#e11d48' : '#0ea5e9');
          cells += `
            <rect x="${cx}" y="${cy}" width="25" height="32" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isCorner ? 2.6 : 1.3}"/>
            <text x="${cx + 12.5}" y="${cy + 20}" text-anchor="middle" font-size="9.8" font-weight="900" fill="${isRed ? '#e11d48' : '#0ea5e9'}">${isRed ? 'Đ' : 'X'}</text>
          `;
        }
        cells += `<text x="${cx + 12.5}" y="207" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--muted)">${c + 1}</text>`;
      }

      let rectOverlay = '';
      if (show7 && nShow === 7) {
        const xA = 29 + matchC * 31 + 12.5, xB = 29 + 6 * 31 + 12.5;
        const yA = 68 + rows[0] * 42 + 16, yB = 68 + rows[1] * 42 + 16;
        rectOverlay = `<rect x="${xA}" y="${yA}" width="${xB - xA}" height="${yB - yA}" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2"/>`;
      }

      const patStr = col7.map(v => (v ? 'Đ' : 'X')).join('-');
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tô Màu Bảng 3 × 7 (2 Màu): Hình Chữ Nhật Đơn Sắc</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">6 cột chuẩn né HCN + Cột 7 bất kỳ</text>
        ${rectOverlay}
        ${cells}
        <text x="139" y="230" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--muted)">Cột 7 (${patStr}): màu ${dom ? 'Đỏ' : 'Xanh'} ở hàng (${rows[0] + 1}, ${rows[1] + 1})</text>
        <text x="139" y="253" text-anchor="middle" font-size="9.7" font-weight="900" fill="${nShow === 6 ? '#d97706' : '#10b981'}">${nShow === 6 ? '6 cột đầu: 0 hình chữ nhật đơn sắc!' : `Khớp Cột ${matchC + 1} & Cột 7 ⇒ HCN ${dom ? 'Đỏ' : 'Xanh'}!`}</text>
        ${cardSvg(
          'DIRICHLET HAI TẦNG TRÊN LƯỚI 3×n',
          { t: 'Tầng 1: Mỗi cột 3 ô, 2 màu ⇒ ≥ 2 ô trùng', c: '#0ea5e9' },
          { t: st > 0 ? 'Số cặp vị trí hàng: C(3, 2) = 3 cặp' : 'Đếm số cặp hàng trong một cột', c: 'var(--fg)' },
          { t: st > 1 ? 'Số lồng (màu, cặp hàng): 2 × 3 = 6 lồng' : 'Nhân với 2 lựa chọn màu chủ đạo', c: '#7c3aed' },
          { t: st > 1 ? 'n = 6: xếp 6 mẫu cân bằng né được HCN' : 'Kiểm tra tính chặt tại n = 6 cột', c: '#d97706' },
          { t: st > 2 ? 'n = 7: 7 cột vào 6 lồng ⇒ ≥ 2 cột trùng!' : 'Áp dụng Dirichlet cho 7 cột', c: '#10b981' },
          { t: st > 2 ? '4 giao điểm của 2 cột × 2 hàng cùng màu' : 'Tạo thành 4 đỉnh hình chữ nhật', c: 'var(--fg)' },
          st > 3 ? '🎯 Số cột nhỏ nhất: n = 7' : 'Đúng với mọi cách tô 2 màu',
          st > 3
        )}
      `;
      el.querySelector('#v30-422c-lbl').textContent = `Cột 7 (${patStr}) ⇒ HCN với Cột ${matchC + 1}`;
      el.querySelector('#v30-422c-info').innerHTML = `6 cột đầu phân biệt cả 6 trạng thái <code>(màu, cặp hàng)</code>; dù tô Cột 7 theo mẫu <code>${patStr}</code> nào cũng khớp ngay với <b>Cột ${matchC + 1}</b> ở hàng <code>(${rows[0] + 1}, ${rows[1] + 1})</code> ⇒ <b>n = 7</b>!`;
    }

    sl.addEventListener('input', () => { p7 = +sl.value; if (st === 0 || st === 2) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      p7 = [2, 1, 2, 5, 0][s] ?? 2;
      sl.value = String(p7);
      render();
    };
    render();
  });

  regVar('422-4', 'Đếm Hai Cách Giải Đấu Vòng Tròn 12 Kỳ Thủ: Σ wᵢ² = 410 ⇒ Σ lᵢ² = 410', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giải cờ vua <code>12</code> kỳ thủ đấu vòng tròn một lượt không hòa. Biết tổng bình phương số trận thắng <code>w₁² + ··· + w₁₂² = 410</code>.',
    '👣 <b>Bước 1/4:</b> Mỗi kỳ thủ đấu với đúng <code>11</code> đối thủ còn lại nên <code>wᵢ + lᵢ = 11</code> với mọi <code>i = 1..12</code>.',
    '🔎 <b>Bước 2/4:</b> Đếm hai cách tổng số trận đấu <code>C(12, 2) = 66</code>: mỗi ván có đúng 1 người thắng và 1 người thua nên <code>Σ wᵢ = Σ lᵢ = 66</code>!',
    '📐 <b>Bước 3/4:</b> Xét hiệu <code>Σ (wᵢ² − lᵢ²) = Σ (wᵢ − lᵢ)(wᵢ + lᵢ) = 11 · Σ (wᵢ − lᵢ) = 11 · (66 − 66) = 0</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong mọi giải vòng tròn không hòa luôn có bất biến <code>Σ lᵢ² = Σ wᵢ²</code> ⇒ Đáp án <b>410</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-422d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Soi kỳ thủ thứ i (dãy Landau thực tế): <b id="v30-422d-lbl" class="readout-mono">Kỳ thủ #12: w=10, l=1</b></span>
          <input id="v30-422d-sl" type="range" min="0" max="11" step="1" value="11" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-422d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-422d-svg');
    const sl = el.querySelector('#v30-422d-sl');
    // Exact valid Landau score sequence for n=12 with sum(w)=66 and sum(w^2)=410!
    const ws = [2, 3, 4, 5, 5, 5, 6, 6, 6, 7, 7, 10];
    let st = 0, pid = 11;

    function render() {
      let bars = '';
      for (let i = 0; i < 12; i++) {
        const w = ws[i], l = 11 - w;
        const bx = 30 + i * 18;
        const wh = w * 12, lh = l * 12;
        const yBot = 204;
        const hi = i === pid;
        bars += `
          <rect x="${bx}" y="${yBot - wh}" width="13" height="${wh}" rx="2" fill="rgba(16,185,129,0.45)" stroke="${hi ? '#d97706' : '#10b981'}" stroke-width="${hi ? 2 : 1}"/>
          <rect x="${bx}" y="${yBot - 132}" width="13" height="${lh}" rx="2" fill="rgba(14,165,233,0.32)" stroke="${hi ? '#d97706' : '#0ea5e9'}" stroke-width="${hi ? 2 : 1}"/>
        `;
      }
      const cw = ws[pid], cl = 11 - cw;
      const diffSq = cw * cw - cl * cl;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Giải Đấu 12 Kỳ Thủ: Σ wᵢ² = Σ lᵢ² = 410 (wᵢ + lᵢ = 11)</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">12 cột ghép wᵢ (lục) + lᵢ (lam) = 11 ván</text>
        <line x1="26" y1="72" x2="250" y2="72" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.3"/>
        ${bars}
        <text x="139" y="226" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--muted)">Σwᵢ = Σlᵢ = 66 • Σwᵢ² = 410 • Σlᵢ² = 410</text>
        <text x="139" y="252" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Kỳ thủ #${pid + 1}: w=${cw}, l=${cl} ⇒ w²−l² = 11·(${cw - cl}) = ${diffSq}</text>
        ${cardSvg(
          'ĐẾM HAI CÁCH & HẰNG ĐẲNG THỨC',
          { t: '12 kỳ thủ không hòa ⇒ wᵢ + lᵢ = 11 (∀i)', c: '#0ea5e9' },
          { t: st > 0 ? 'Số ván toàn giải: C(12, 2) = 66 ván' : 'Tính tổng số cặp đấu vòng tròn', c: 'var(--fg)' },
          { t: st > 1 ? 'Đếm hai cách: Σ wᵢ = Σ lᵢ = 66' : 'Tổng số trận thắng bằng tổng trận thua', c: '#d97706' },
          { t: st > 2 ? 'Σ(wᵢ² − lᵢ²) = Σ(wᵢ − lᵢ)(wᵢ + lᵢ)' : 'Hiệu hai bình phương từng kỳ thủ', c: '#7c3aed' },
          { t: st > 2 ? '= 11 · (Σ wᵢ − Σ lᵢ) = 11 · 0 = 0' : 'Đưa nhân tử chung wᵢ + lᵢ = 11 ra ngoài!', c: '#10b981' },
          { t: st > 2 ? '⇒ Σ lᵢ² = Σ wᵢ² = 410' : 'Tổng độ lệch triệt tiêu hoàn toàn', c: '#10b981' },
          st > 3 ? '🎯 Đáp án: Σ lᵢ² = 410' : 'Đúng với mọi cấu hình giải đấu!',
          st > 3
        )}
      `;
      el.querySelector('#v30-422d-lbl').textContent = `Kỳ thủ #${pid + 1}: w=${cw}, l=${cl}`;
      el.querySelector('#v30-422d-info').innerHTML = `Cấu hình thực tế <code>w = [2,3,4,5,5,5,6,6,6,7,7,10]</code> có <code>Σwᵢ = Σlᵢ = 66</code> nên <code>Σ(wᵢ² − lᵢ²) = 11·(66 − 66) = 0</code> ⇒ <b>Σ lᵢ² = 410</b>!`;
    }

    sl.addEventListener('input', () => { pid = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      pid = [0, 5, 9, 11, 11][s] ?? 11;
      sl.value = String(pid);
      render();
    };
    render();
  });

  // ==========================================================================
  // 423-1..4: ĐỒ THỊ BFS ĐƯỜNG NGẮN NHẤT & QUY HOẠCH ĐỘNG (KNAPSACK / LIS / COIN)
  // ==========================================================================
  ECAP.g9_bfs_dp_knapsack = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mê cung <code>4 × 5</code> từ <code>S(1, 1)</code> tới <code>G(4, 5)</code> có hai bức tường răng lược chắn tại cột 2 <code>(1..3, 2)</code> và cột 4 <code>(2..4, 4)</code>.',
    '👣 <b>Bước 1/4:</b> Khởi tạo hàng đợi BFS <code>Q = [(1, 1)]</code> với <code>dist[1][1] = 0</code>. Sóng loang xuống đáy cột 1 tới <code>(4, 1)</code> ở bước <code>3</code> và vòng qua khe <code>(4, 2) → (4, 3)</code> (bước <code>5</code>).',
    '🔎 <b>Bước 2/4:</b> Từ <code>(4, 3)</code> sóng BFS leo ngược hành lang cột 3 lên đỉnh <code>(1, 3)</code> (bước <code>8</code>) rồi vượt khe trên cột 4 sang <code>(1, 5)</code> (bước <code>10</code>).',
    '📐 <b>Bước 3/4:</b> Từ <code>(1, 5)</code> sóng đổ thẳng xuống cột 5 tới đích <code>G(4, 5)</code>. Do đồ thị không trọng số, lần chạm đầu tiên của BFS đảm bảo đường đi ngắn nhất!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đường chữ S vượt 2 vách ngăn tốn đúng <code>7 (Manhattan) + 3 + 3 =</code> <b>13 bước</b>!'
  ];

  REG.g9_bfs_dp_knapsack = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-423a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Lớp sóng loang hàng đợi BFS (0..13): <b id="v30-423a-lbl" class="readout-mono">Bước 13 / 13 (Chạm đích!)</b></span>
          <input id="v30-423a-sl" type="range" min="0" max="13" step="1" value="13" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-423a-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-423a-svg');
    const sl = el.querySelector('#v30-423a-sl');
    // Exact shortest path sequence (0-indexed [r,c], 14 nodes => 13 steps)
    const path = [
      [0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [2, 2],
      [1, 2], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4]
    ];
    const walls = new Set(['0,1', '1,1', '2,1', '1,3', '2,3', '3,3']);
    const distMap = {};
    path.forEach((p, d) => { distMap[`${p[0]},${p[1]}`] = d; });
    let st = 0, wave = 13;

    function render() {
      let cells = '', tracePts = '';
      for (let d = 0; d < wave + 1; d++) {
        const [pr, pc] = path[d];
        tracePts += `${29 + pc * 44 + 19},${61 + pr * 41 + 17.5} `;
      }
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 5; c++) {
          const k = `${r},${c}`;
          const x = 29 + c * 44, y = 61 + r * 41;
          const isWall = walls.has(k);
          const d = distMap[k];
          const vis = !isWall && lte(d, wave);
          const isCur = !isWall && d === wave;
          const fill = isWall ? 'rgba(225,29,72,0.25)' : (isCur ? 'rgba(16,185,129,0.36)' : (vis ? 'rgba(14,165,233,0.2)' : 'var(--card)'));
          const stroke = isWall ? '#e11d48' : (isCur ? '#10b981' : (vis ? '#0ea5e9' : 'var(--border-bright)'));
          let txt = '·';
          if (isWall) txt = '■';
          else if (r === 0 && c === 0) txt = 'S:0';
          else if (r === 3 && c === 4) txt = vis ? 'G:13' : 'G';
          else if (vis) txt = String(d);
          const tc = isWall ? '#e11d48' : (isCur ? '#10b981' : (vis ? 'var(--fg)' : 'var(--muted)'));
          cells += `
            <rect x="${x}" y="${y}" width="38" height="35" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${isCur ? 2.3 : 1.3}"/>
            <text x="${x + 19}" y="${y + 22}" text-anchor="middle" font-size="10.2" font-weight="900" fill="${tc}">${txt}</text>
          `;
        }
      }
      const [cr, cc] = path[wave];
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Loang BFS Mê Cung 4 × 5: S(1,1) → G(4,5) = 13 Bước</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="51" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">Mảng khoảng cách lớp sóng BFS dist[r][c]</text>
        ${cells}
        ${wave > 0 ? `<polyline points="${tracePts.trim()}" fill="none" stroke="#d97706" stroke-width="2.1" stroke-dasharray="3 2"/>` : ''}
        <text x="139" y="249" text-anchor="middle" font-size="9.7" font-weight="900" fill="${wave === 13 ? '#10b981' : 'var(--fg)'}">Đầu sóng Queue: ô (${cr + 1}, ${cc + 1}) • Bước d = ${wave}</text>
        ${cardSvg(
          'THUẬT TOÁN LOANG HÀNG ĐỢI BFS',
          { t: 'Lưới 4×5, xuất phát S(1,1) → đích G(4,5)', c: '#0ea5e9' },
          { t: st > 0 ? 'Tường chắn cột 2: (1,2), (2,2), (3,2)' : '6 ô tường tạo hành lang hình chữ S', c: '#e11d48' },
          { t: st > 0 ? 'Tường chắn cột 4: (2,4), (3,4), (4,4)' : 'Bắt buộc luồn khe dưới (4,2) & trên (1,4)', c: '#e11d48' },
          { t: st > 1 ? 'Hàng đợi FIFO loang từng lớp dist + 1' : 'BFS duyệt theo lớp khoảng cách tăng dần', c: '#d97706' },
          { t: st > 2 ? 'Khe dưới (4,2): d=4 • Khe trên (1,4): d=9' : 'Tọa độ mốc tại hai cửa mở duy nhất', c: '#7c3aed' },
          { t: st > 2 ? 'Chạm G(4,5) tại dist[4][5] = 13' : 'Manhattan 7 bước + 6 bước vòng tường', c: '#10b981' },
          st > 3 ? '🎯 Đường ngắn nhất: 13 bước' : 'Độ phức tạp O(R·C) = 20 ô',
          st > 3
        )}
      `;
      el.querySelector('#v30-423a-lbl').textContent = `Bước ${wave} / 13 — ô (${cr + 1}, ${cc + 1})`;
      el.querySelector('#v30-423a-info').innerHTML = `Sóng BFS loang từ <code>(1, 1)</code> đến <code>(${cr + 1}, ${cc + 1})</code> ở lớp <code>d = ${wave}</code> • Đường đi ngắn nhất đến <code>(4, 5)</code> là <b>13 bước</b>!`;
    }

    sl.addEventListener('input', () => { wave = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      wave = [0, 4, 9, 12, 13][s] ?? 13;
      sl.value = String(wave);
      render();
    };
    render();
  };

  regVar('423-2', 'Quy Hoạch Động Ba-Lô 0/1 (W = 10 kg) Đánh Bại Bẫy Tham Lam: Đạt 49 Điểm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba-lô <code>W = 10 kg</code> và 4 món đồ <code>A(6kg, 33đ), B(5kg, 25đ), C(5kg, 24đ), D(3kg, 12đ)</code> (mỗi món tối đa 1 chiếc).',
    '👣 <b>Bước 1/4:</b> Cảnh báo <b>Bẫy Tham lam</b>: Món <code>A</code> có đơn giá cao nhất (<code>33/6 = 5.5 đ/kg</code>), nhưng nếu chọn <code>A</code> trước thì còn <code>4 kg</code> chỉ nhét thêm được <code>D</code> ⇒ <code>A + D = 45 điểm</code> (thừa 1 kg lãng phí)!',
    '🔎 <b>Bước 2/4:</b> Gọi <code>dp[w]</code> là giá trị lớn nhất với tải trọng tối đa <code>w</code> (<code>0..10</code>). Duyệt từng món và cập nhật ngược <code>w = 10 → wᵢ</code> để không dùng lặp 1 món.',
    '📐 <b>Bước 3/4:</b> Sau <code>A</code> và <code>B</code>: <code>dp[5] = 25, dp[6..10] = 33</code>. Khi xét món <code>C(5, 24)</code> tại <code>w = 10</code>: <code>dp[10] = max(33, dp[5] + 24) = max(33, 25 + 24) = 49</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cặp món <code>B + C</code> lấp đầy khít <code>5 + 5 = 10 kg</code> đạt tổng giá trị tối ưu <b>49 điểm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-423b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Xét lần lượt từng món đồ (0..4): <b id="v30-423b-lbl" class="readout-mono">Sau món #4 (D): dp[10] = 49</b></span>
          <input id="v30-423b-sl" type="range" min="0" max="4" step="1" value="4" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-423b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-423b-svg');
    const sl = el.querySelector('#v30-423b-sl');
    const states = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 33, 33, 33, 33, 33],
      [0, 0, 0, 0, 0, 25, 33, 33, 33, 33, 33],
      [0, 0, 0, 0, 0, 25, 33, 33, 33, 33, 49],
      [0, 0, 0, 12, 12, 25, 33, 33, 37, 45, 49]
    ];
    const items = [
      { n: 'A(6kg,33đ)', x: 30, y: 58 },
      { n: 'B(5kg,25đ)', x: 142, y: 58 },
      { n: 'C(5kg,24đ)', x: 30, y: 92 },
      { n: 'D(3kg,12đ)', x: 142, y: 92 }
    ];
    let st = 0, step = 4;

    function render() {
      const dp = states[step];
      let itemBoxes = '';
      items.forEach((it, idx) => {
        const active = idx < step;
        const opt = gte(step, 3) && (idx === 1 || idx === 2);
        const fill = opt ? 'rgba(16,185,129,0.24)' : (active ? 'rgba(14,165,233,0.16)' : 'var(--card)');
        const stroke = opt ? '#10b981' : (active ? '#0ea5e9' : 'var(--border)');
        itemBoxes += `
          <rect x="${it.x}" y="${it.y}" width="106" height="26" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${opt ? 2 : 1.2}"/>
          <text x="${it.x + 53}" y="${it.y + 17}" text-anchor="middle" font-size="9.6" font-weight="900" fill="${opt ? '#10b981' : 'var(--fg)'}">${it.n}</text>
        `;
      });

      let row1 = '', row2 = '';
      for (let w = 0; w < 6; w++) {
        const x = 27 + w * 38;
        const hi = w === 5 && gte(step, 2);
        row1 += `
          <rect x="${x}" y="148" width="34" height="30" rx="5" fill="${hi ? 'rgba(217,119,6,0.22)' : 'var(--card)'}" stroke="${hi ? '#d97706' : 'var(--border-bright)'}" stroke-width="1.3"/>
          <text x="${x + 17}" y="167" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">${w}:${dp[w]}</text>
        `;
      }
      for (let w = 6; w < 11; w++) {
        const x = 31 + (w - 6) * 44;
        const hi10 = w === 10 && gte(step, 3);
        const trap9 = w === 9 && step === 4;
        const fill = hi10 ? 'rgba(16,185,129,0.28)' : (trap9 ? 'rgba(225,29,72,0.16)' : 'var(--card)');
        const stroke = hi10 ? '#10b981' : (trap9 ? '#e11d48' : 'var(--border-bright)');
        row2 += `
          <rect x="${x}" y="194" width="40" height="30" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${hi10 ? 2.2 : 1.3}"/>
          <text x="${x + 20}" y="213" text-anchor="middle" font-size="9.3" font-weight="900" fill="${hi10 ? '#10b981' : 'var(--fg)'}">${w}:${dp[w]}</text>
        `;
      }

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">QHĐ Ba-Lô 0/1 (W = 10): B + C = 49 &gt; Tham Lam 45</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="51" text-anchor="middle" font-size="9.9" font-weight="800" fill="#0ea5e9">4 món đồ &amp; bảng trạng thái w : dp[w]</text>
        ${itemBoxes}
        <text x="139" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">Mảng dp[0..10] cập nhật duyệt ngược w:</text>
        ${row1}
        ${row2}
        <text x="139" y="249" text-anchor="middle" font-size="9.6" font-weight="900" fill="${gte(step, 3) ? '#10b981' : '#d97706'}">${gte(step, 3) ? 'dp[10] = dp[5]+24 = 49 ★ (Tham lam A+D=45)' : `Sau ${step} món: dp[10] hiện tại = ${dp[10]}`}</text>
        ${cardSvg(
          'QUY HOẠCH ĐỘNG CÁI TÚI 0/1',
          { t: 'Đơn giá: A(5.5) > B(5.0) > C(4.8) > D(4.0)', c: 'var(--muted)' },
          { t: st > 0 ? 'Bẫy Tham lam: chọn A + D = 9kg ⇒ 45đ' : 'Thử chiến lược tham lam theo đơn giá', c: '#e11d48' },
          { t: st > 1 ? 'Công thức: dp[w] = max(dp[w], dp[w−wᵢ]+vᵢ)' : 'Thiết lập trạng thái tối ưu dp[0..10]', c: '#0ea5e9' },
          { t: st > 1 ? 'Duyệt ngược w = 10 → wᵢ (mỗi món 1 lần)' : 'Tránh cộng lặp cùng một món đồ', c: '#7c3aed' },
          { t: st > 2 ? 'Sau B: dp[5] = 25 • Thêm C(5kg, 24đ):' : 'Cập nhật bước quyết định tại món C', c: '#d97706' },
          { t: st > 2 ? 'dp[10] = max(33, 25 + 24) = 49 điểm!' : 'Vượt qua phương án tham lam 45 điểm', c: '#10b981' },
          st > 3 ? '🎯 Giá trị lớn nhất: 49 điểm' : 'Tổ hợp tối ưu: B(5,25) + C(5,24)',
          st > 3
        )}
      `;
      const names = ['Khởi tạo dp = 0', 'Sau món #1: A(6,33)', 'Sau món #2: B(5,25)', 'Sau món #3: C(5,24) ⇒ 49!', 'Sau món #4: D(3,12) ⇒ 49'];
      el.querySelector('#v30-423b-lbl').textContent = names[step];
      el.querySelector('#v30-423b-info').innerHTML = `Tham lam theo <code>v/w</code> bị kẹt ở <code>A + D = 45 điểm</code>; quy hoạch động <code>dp[10] = dp[5] + 24</code> ghép khít <code>B + C (5 + 5 = 10 kg)</code> đạt <b>49 điểm</b>!`;
    }

    sl.addEventListener('input', () => { step = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      step = [0, 1, 2, 3, 4][s] ?? 4;
      sl.value = String(step);
      render();
    };
    render();
  });

  regVar('423-3', 'Quy Hoạch Động Dãy Con Tăng Dài Nhất (LIS): A = [10,4,6,3,8,7,12,9,15] ⇒ Độ Dài 5', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho mảng 9 phần tử <code>A = [10, 4, 6, 3, 8, 7, 12, 9, 15]</code>. Tìm dãy con tăng nghiêm ngặt dài nhất từ trái sang phải.',
    '👣 <b>Bước 1/4:</b> Gọi <code>L[i]</code> là độ dài LIS kết thúc tại <code>A[i]</code>: <code>L[i] = 1 + max{L[j] : j &lt; i, A[j] &lt; A[i]}</code> (nếu không có <code>j</code> nào thì <code>L[i] = 1</code>).',
    '🔎 <b>Bước 2/4:</b> Tính nửa đầu: <code>L[1]=1 (10), L[2]=1 (4), L[3]=2 (4→6), L[4]=1 (3), L[5]=3 (4→6→8), L[6]=3 (4→6→7)</code>.',
    '📐 <b>Bước 3/4:</b> Nối tiếp nửa sau: <code>A[7]=12 &gt; 8</code> cho <code>L[7]=4</code>; <code>A[8]=9 &gt; 8</code> cũng cho <code>L[8]=4</code>; và <code>A[9]=15 &gt; 12</code> nâng lên <code>L[9] = 4 + 1 = 5</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Truy vết xích tăng <code>[4, 6, 8, 12, 15]</code> (hoặc <code>[4, 6, 7, 9, 15]</code>) đạt độ dài cực đại <b>LIS = 5</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-423c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Bước duyệt chỉ số i (1..9): <b id="v30-423c-lbl" class="readout-mono">i = 9 (A[9]=15) ⇒ L[9] = 5</b></span>
          <input id="v30-423c-sl" type="range" min="0" max="8" step="1" value="8" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-423c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-423c-svg');
    const sl = el.querySelector('#v30-423c-sl');
    const A = [10, 4, 6, 3, 8, 7, 12, 9, 15];
    const L = [1, 1, 2, 1, 3, 3, 4, 4, 5];
    const lisSet = new Set([1, 2, 4, 6, 8]); // indices of [4, 6, 8, 12, 15]
    let st = 0, cur = 8;

    function render() {
      let bars = '', chainPts = '';
      for (let i = 0; i < 9; i++) {
        const cx = 35 + i * 25;
        const bh = A[i] * 7.2;
        const yBase = 176;
        const done = lte(i, cur);
        const inChain = cur === 8 && lisSet.has(i);
        const isCur = i === cur;
        const fill = inChain ? 'rgba(16,185,129,0.34)' : (isCur ? 'rgba(217,119,6,0.32)' : (done ? 'rgba(14,165,233,0.22)' : 'rgba(148,163,184,0.12)'));
        const stroke = inChain ? '#10b981' : (isCur ? '#d97706' : (done ? '#0ea5e9' : 'var(--border)'));
        if (inChain) chainPts += `${cx},${(yBase - bh).toFixed(1)} `;
        bars += `
          <rect x="${cx - 8}" y="${(yBase - bh).toFixed(1)}" width="16" height="${bh.toFixed(1)}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${inChain || isCur ? 2 : 1.2}"/>
          <text x="${cx}" y="196" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${A[i]}</text>
          <text x="${cx}" y="222" text-anchor="middle" font-size="9.6" font-weight="900" fill="${done ? (inChain ? '#10b981' : '#d97706') : 'var(--muted)'}">${done ? L[i] : '·'}</text>
        `;
      }
      const bestSoFar = Math.max(...L.slice(0, cur + 1));

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Quy Hoạch Động Dãy Con Tăng Dài Nhất (LIS): Max L[i] = 5</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.9" font-weight="800" fill="#0ea5e9">Cột giá trị A[i] (trên) &amp; nhãn L[i] (dưới)</text>
        <line x1="25" y1="176" x2="248" y2="176" stroke="var(--border-bright)" stroke-width="1.2"/>
        ${bars}
        ${chainPts ? `<polyline points="${chainPts.trim()}" fill="none" stroke="#10b981" stroke-width="2.2"/>` : ''}
        <text x="139" y="250" text-anchor="middle" font-size="9.6" font-weight="900" fill="${cur === 8 ? '#10b981' : 'var(--fg)'}">Xét A[${cur + 1}]=${A[cur]} ⇒ L[${cur + 1}]=${L[cur]} (Max hiện tại: ${bestSoFar})</text>
        ${cardSvg(
          'CÔNG THỨC TRUY HỒI LIS O(n²)',
          { t: 'A = [10, 4, 6, 3, 8, 7, 12, 9, 15]', c: '#0ea5e9' },
          { t: st > 0 ? 'L[i] = 1 + max{L[j] : j < i, A[j] < A[i]}' : 'Định nghĩa L[i] kết thúc tại A[i]', c: 'var(--fg)' },
          { t: st > 1 ? '4 → 6 → 8 cho L[2]=1, L[3]=2, L[5]=3' : 'Khởi tạo nhánh tăng từ A[2] = 4', c: '#d97706' },
          { t: st > 2 ? 'A[7]=12 nối sau 8/7 ⇒ L[7] = 4' : 'Cập nhật mốc độ dài 4 tại 12 và 9', c: '#7c3aed' },
          { t: st > 2 ? 'A[9]=15 nối sau 12/9 ⇒ L[9] = 4 + 1 = 5' : 'Bước nhảy cuối cùng tại A[9] = 15', c: '#10b981' },
          { t: st > 2 ? 'Dãy tối ưu: 4 < 6 < 8 < 12 < 15' : 'Truy vết dãy con tăng nghiêm ngặt', c: '#10b981' },
          st > 3 ? '🎯 Độ dài LIS = 5' : 'Kết quả max(L[1..9]) = 5',
          st > 3
        )}
      `;
      el.querySelector('#v30-423c-lbl').textContent = `i = ${cur + 1} (A=${A[cur]}) ⇒ L=${L[cur]}`;
      el.querySelector('#v30-423c-info').innerHTML = `Mảng quy hoạch động <code>L = [1, 1, 2, 1, 3, 3, 4, 4, 5]</code> đạt cực đại <b>5</b> với dãy con tăng <code>[4, 6, 8, 12, 15]</code>!`;
    }

    sl.addEventListener('input', () => { cur = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      cur = [0, 2, 4, 6, 8][s] ?? 8;
      sl.value = String(cur);
      render();
    };
    render();
  });

  regVar('423-4', 'Đổi Xu Quy Hoạch Động {1, 6, 10} Cho 18 Xu: 6+6+6 (3 Đồng) Thắng Tham Lam (4 Đồng)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hệ mệnh giá không chuẩn <code>C = {1, 6, 10}</code> xu. Cần đổi đúng <code>18 xu</code> với số lượng đồng xu ít nhất.',
    '👣 <b>Bước 1/4:</b> <b>Bẫy Tham lam</b>: Chọn đồng lớn nhất <code>10 xu</code> trước thì còn <code>8 = 6 + 1 + 1</code> ⇒ tốn <code>10 + 6 + 1 + 1 =</code> <b>4 đồng xu</b> (không tối ưu)!',
    '🔎 <b>Bước 2/4:</b> Quy hoạch động <code>dp[s]</code> = số xu ít nhất đổi tổng <code>s</code>: <code>dp[0] = 0</code> và <code>dp[s] = 1 + min{dp[s − c] : c ∈ {1, 6, 10}, c ≤ s}</code>.',
    '📐 <b>Bước 3/4:</b> Tính mốc trung gian: <code>dp[6] = 1</code>, <code>dp[8] = 3</code> (<code>6+1+1</code>), <code>dp[10] = 1</code>, <code>dp[12] = dp[6] + 1 = 2</code> (<code>6+6</code>), <code>dp[17] = 3</code> (<code>10+6+1</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>s = 18</code>: <code>dp[18] = 1 + min(dp[17]=3, dp[12]=2, dp[8]=3) = 1 + 2 =</code> <b>3 đồng xu</b> (<code>6 + 6 + 6</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-423d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Soi trạng thái tổng tiền s (1..18): <b id="v30-423d-lbl" class="readout-mono">s = 18 xu ⇒ dp[18] = 3 đồng</b></span>
          <input id="v30-423d-sl" type="range" min="1" max="18" step="1" value="18" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-423d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v30-423d-svg');
    const sl = el.querySelector('#v30-423d-sl');
    const coins = [1, 6, 10];
    const dp = new Array(19).fill(99);
    dp[0] = 0;
    for (let s = 1; s < 19; s++) {
      coins.forEach(c => {
        if (gte(s, c) && dp[s - c] + 1 < dp[s]) dp[s] = dp[s - c] + 1;
      });
    }
    let st = 0, amt = 18;

    function render() {
      // Render 19 states s=0..18 in 3 rows: [0..6], [7..12], [13..18]
      const rows = [
        { s0: 0, cnt: 7, y: 70, dx: 32, x0: 27, w: 29 },
        { s0: 7, cnt: 6, y: 124, dx: 37, x0: 30, w: 33 },
        { s0: 13, cnt: 6, y: 178, dx: 37, x0: 30, w: 33 }
      ];
      const bestPred = coins.filter(c => gte(amt, c)).reduce((best, c) => (dp[amt - c] < dp[amt - best] ? c : best), 1);
      const optSrc = amt - bestPred;
      const greedySrc = gte(amt, 10) ? amt - 10 : -1;

      let cells = '';
      rows.forEach(rg => {
        for (let i = 0; i < rg.cnt; i++) {
          const s = rg.s0 + i;
          const x = rg.x0 + i * rg.dx;
          const isTarget = s === amt;
          const isOpt = s === optSrc;
          const isTrap = s === greedySrc && greedySrc !== optSrc;
          const fill = isTarget ? 'rgba(16,185,129,0.32)' : (isOpt ? 'rgba(217,119,6,0.24)' : (isTrap ? 'rgba(225,29,72,0.2)' : 'var(--card)'));
          const stroke = isTarget ? '#10b981' : (isOpt ? '#d97706' : (isTrap ? '#e11d48' : 'var(--border-bright)'));
          cells += `
            <rect x="${x}" y="${rg.y}" width="${rg.w}" height="32" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isTarget || isOpt ? 2.1 : 1.2}"/>
            <text x="${x + rg.w / 2}" y="${rg.y + 20}" text-anchor="middle" font-size="9.1" font-weight="900" fill="${isTarget ? '#10b981' : 'var(--fg)'}">${s}:${dp[s]}</text>
          `;
        }
      });

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">QHĐ Đổi Xu {1, 6, 10}: 18 = 6 + 6 + 6 (3 Đồng Xu)</text>
        <rect x="20" y="36" width="238" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
        <text x="139" y="52" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">Bảng s:dp[s] (vàng=tối ưu, hồng=tham lam)</text>
        ${cells}
        <text x="139" y="230" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--muted)">Chuyển tối ưu: dp[${amt}] = dp[${optSrc}] + 1 (+xu ${bestPred})</text>
        <text x="139" y="252" text-anchor="middle" font-size="9.6" font-weight="900" fill="${amt === 18 ? '#10b981' : 'var(--fg)'}">s = ${amt} xu ⇒ Tối thiểu dp[${amt}] = ${dp[amt]} đồng</text>
        ${cardSvg(
          'COIN CHANGE DP VS BẪY THAM LAM',
          { t: 'Mệnh giá xu: {1, 6, 10} • Đích s = 18', c: '#0ea5e9' },
          { t: st > 0 ? 'Bẫy Tham lam: 10 + 6 + 1 + 1 = 4 đồng' : 'Thử bốc mệnh giá lớn nhất 10 xu', c: '#e11d48' },
          { t: st > 1 ? 'dp[s] = 1 + min{dp[s−c] : c ∈ {1,6,10}}' : 'Xét đủ 3 lựa chọn đồng xu cuối', c: 'var(--fg)' },
          { t: st > 2 ? 'dp[6] = 1 ⇒ dp[12] = dp[6] + 1 = 2' : 'Tính các trạng thái bội của 6 xu', c: '#d97706' },
          { t: st > 2 ? 'Lùi 10: dp[8]+1=4 • Lùi 1: dp[17]+1=4' : 'So sánh 3 nhánh dẫn tới s = 18', c: '#7c3aed' },
          { t: st > 2 ? 'Lùi 6 xu: dp[12] + 1 = 2 + 1 = 3 đồng!' : 'Nhánh lùi 6 xu chiến thắng tuyệt đối', c: '#10b981' },
          st > 3 ? '🎯 Ít nhất: 3 đồng xu (6+6+6)' : 'Kết luận dp[18] = 3 đồng',
          st > 3
        )}
      `;
      el.querySelector('#v30-423d-lbl').textContent = `s = ${amt} xu ⇒ dp[${amt}] = ${dp[amt]} đồng`;
      el.querySelector('#v30-423d-info').innerHTML = `Tại <code>s = 18</code>: tham lam lấy <code>10 xu</code> rơi vào <code>dp[8] + 1 = 4 đồng</code>, còn quy hoạch động chọn nhánh <code>dp[12] + 1 = 2 + 1 =</code> <b>3 đồng xu</b> (<code>6 + 6 + 6</code>)!`;
    }

    sl.addEventListener('input', () => { amt = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      amt = [6, 10, 12, 18, 18][s] ?? 18;
      sl.value = String(amt);
      render();
    };
    render();
  });
})();
