/* ==========================================================================
   32 INTERACTIVE GRAPHICAL MODELS FOR DIVERSE INTERNATIONAL & SPECIALIZED EXAMS (V12)
   Covers 8 New Archetypes × 4 Progressive Exams = 32 Interactive SVG Studios:
   • 111-1..4 (Balance Scale & Ternary/Binary Search Trees)
   • 211-1..4 (Coordinate Lattice & Pick's Theorem S = I + B/2 - 1)
   • 309-1..4 (Knights & Liars SAT Table, Self-Reference & Celebrity Graph)
   • 310-1..4 (Origami Folding Crease Simulator & Star / 18-gon Geometry)
   • 311-1..4 (Tournament Cliques, 3-Cycles, Kruskal MST & Mantel Bipartite)
   • 409-1..4 (Digit-Sum Sieve, UKMT 2024 Q25, Chuyên SP 2025 & Legendre v₅)
   • 410-1..4 (Auxiliary Polynomials P(x)-x, PTNK mod 7 Cycle & Involution)
   • 411-1..4 (Interval Scheduling Gantt, Huffman Tree, Coin DP & Bridge Torch)
   ========================================================================== */

(function () {
  const REG = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  // Helper to draw an ornate lifelike brass two-pan balance scale at (cx, baseY)
  function drawBalanceScaleSVG(cx, baseY, armHalf, tiltDeg, leftLabel, rightLabel, offLabel) {
    return window.SVG_SPRITES.balanceScale(cx, baseY, armHalf, tiltDeg, leftLabel, rightLabel, offLabel);
  }

  // ==========================================================================
  // 111-1 (g6_ternarycoin): CÂN 27 ĐỒNG XU TRONG 3 LẦN (27 -> 9 -> 3 -> 1)
  // ==========================================================================
  REG.g6_ternarycoin = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv111-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚖️ Thử kịch bản kết quả cân:</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary stepper-btn" data-b="L">↖ Trái nhẹ hơn</button>
            <button type="button" class="btn btn-amber stepper-btn" data-b="M">⚖ Thăng bằng (Ở ngoài)</button>
            <button type="button" class="btn stepper-btn" data-b="R">↗ Phải nhẹ hơn</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="dv111-info"></div>
      </div>
    `;
    let stage = 0, branch = 'L';
    const svg = el.querySelector('#dv111-svg');

    function render() {
      const sizes = [27, 9, 3, 1];
      const idx = Math.min(3, stage);
      const curN = sizes[idx];
      const part = curN > 1 ? curN / 3 : 1;
      const tilt = stage === 0 ? 0 : (branch === 'L' ? -9 : (branch === 'R' ? 9 : 0));

      const scaleHtml = drawBalanceScaleSVG(
        162, 148, 76, tilt,
        stage === 0 ? '27 xu?' : `${part} xu`,
        stage === 0 ? 'Chia 3!' : `${part} xu`,
        stage === 0 ? 'Ngoài bàn cân' : `Ngoài: ${part} xu`
      );

      // Decision Tree on Bottom / Right
      const steps = [
        { lbl: 'Gốc: 27 xu', sub: '3³ = 27' },
        { lbl: 'Lần 1 → 9 xu', sub: 'Chia 9–9–9' },
        { lbl: 'Lần 2 → 3 xu', sub: 'Chia 3–3–3' },
        { lbl: 'Lần 3 → 1 xu ★', sub: 'Chia 1–1–1' }
      ];
      const treeCards = steps.map((s, i) => {
        const x = 14 + i * 125, y = 194;
        const on = stage >= i && (i === 0 || stage >= i);
        const hi = (stage === i) || (stage === 4 && i === 3);
        return `
          <rect x="${x}" y="${y}" width="114" height="58" rx="9"
            fill="${hi ? 'rgba(16,185,129,0.25)' : (on ? 'var(--card)' : 'rgba(148,163,184,0.08)')}"
            stroke="${hi ? '#10b981' : 'var(--border)'}" stroke-width="${hi ? 2.2 : 1.2}" />
          <text x="${x + 57}" y="${y + 24}" text-anchor="middle" font-size="12.5" font-weight="900" fill="${on ? 'var(--fg)' : 'var(--muted)'}">${s.lbl}</text>
          <text x="${x + 57}" y="${y + 44}" text-anchor="middle" font-size="12" font-weight="750" fill="${hi ? '#10b981' : 'var(--muted)'}">${s.sub}</text>
          ${i < 3 ? `<text x="${x + 119.5}" y="${y + 33}" text-anchor="middle" font-size="13" font-weight="900" fill="#f59e0b">→</text>` : ''}
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Thuật Toán Chia Ba Nhóm Trên Cân Hai Đĩa (Cây Quyết Định 3 Nhánh)</text>
        ${scaleHtml}
        <rect x="334" y="42" width="172" height="106" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="420" y="64" text-anchor="middle" font-size="12" font-weight="850" fill="#38bdf8">Lượng Thông Tin Cân Đĩa</text>
        <text x="420" y="88" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">1 lần cân: tối đa 3¹ = 3 xu</text>
        <text x="420" y="110" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">2 lần cân: tối đa 3² = 9 xu</text>
        <text x="420" y="133" text-anchor="middle" font-size="12.8" font-weight="900" fill="#10b981">3 lần cân: 3³ = 27 xu ★</text>
        ${treeCards}
      `;

      const branchNote = branch === 'L' ? 'Đĩa trái bốc cao (nhẹ hơn) → Xu giả ở nhóm Trái!' : (branch === 'R' ? 'Đĩa phải bốc cao (nhẹ hơn) → Xu giả ở nhóm Phải!' : 'Hai đĩa thăng bằng → Xu giả chắc chắn nằm ở nhóm Ngoài bàn cân!');
      el.querySelector('#dv111-info').innerHTML = stage === 0
        ? '<b>Bước 0:</b> Có 27 đồng xu (1 xu giả nhẹ hơn). Hãy bấm <b>▶ Bước tiếp theo</b> để chia thành 3 nhóm đều nhau <code>9 – 9 – 9</code>!'
        : `<b>${branchNote}</b> Thu hẹp chuỗi tam phân: <code>27 → 9 → 3 → 1</code> chỉ mất đúng <b>3 lần cân</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    el.querySelectorAll('[data-b]').forEach(b => {
      b.onclick = () => { branch = b.getAttribute('data-b'); stage = Math.max(1, stage); render(); };
    });
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 111-2: 25 VIÊN NGỌC IMSO — TÌM SỐ VIÊN k ĐẶT LÊN MỖI ĐĨA Ở LẦN CÂN 1 (k=8,9 -> 17)
  // ==========================================================================
  regVar('111-2', 'Thử Nghiệm Chiến Thuật Lần Cân Đầu Cho 25 Viên Ngọc: Chặn max(k, 25 − 2k) ≤ 3² = 9', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Có 25 viên ngọc; lần 1 đặt <code>k</code> viên mỗi đĩa và để ngoài <code>25 − 2k</code> viên.',
    '🚫 <b>Bước 1/4:</b> Thử đặt <code>k = 7</code> (<code>7 vs 7</code>, ngoài <code>11</code>) — nếu cân bằng sẽ còn <b>11 &gt; 9 viên</b>, 2 lần cân sau thất bại!',
    '✅ <b>Bước 2/4:</b> Thử đặt <code>k = 8</code> (<code>8 – 8 – 9</code>) — cả 3 nhánh đều <code>≤ 9 = 3²</code> nên chắc chắn giải xong trong 3 lần cân!',
    '✅ <b>Bước 3/4:</b> Thử đặt <code>k = 9</code> (<code>9 – 9 – 7</code>) — nhánh lớn nhất cũng bằng <code>9 ≤ 3²</code> nên <b>k = 9 cũng hợp lệ</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có đúng 2 cách chia hợp lệ (<code>k = 8</code> và <code>k = 9</code>) ⇒ Tổng <b>8 + 9 = 17</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv111b-svg" viewBox="0 0 520 272" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>💎 Số ngọc mỗi đĩa k = <b id="dv111b-kl" class="readout-mono">6</b></span>
          <input id="dv111b-k" type="range" min="4" max="12" value="6" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="readout-box readout-mono" id="dv111b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#dv111b-svg'), kIn = el.querySelector('#dv111b-k');

    function render() {
      const k = parseInt(kIn.value, 10), rem = 25 - 2 * k;
      const worst = Math.max(k, rem);
      const ok = worst <= 9;
      el.querySelector('#dv111b-kl').textContent = `${k} (Ngoài: ${rem})`;

      // Bar chart across k = 4..12 showing worst-case size vs threshold 9
      let bars = '';
      for (let m = 4; m <= 12; m++) {
        const w = Math.max(m, 25 - 2 * m);
        const valid = w <= 9;
        const x = 278 + (m - 4) * 25.5;
        const bh = w * 8.6;
        const sel = (m === k);
        bars += `
          <rect x="${x}" y="${(214 - bh).toFixed(1)}" width="20" height="${bh.toFixed(1)}" rx="4"
            fill="${valid ? 'rgba(16,185,129,0.55)' : 'rgba(244,63,94,0.38)'}"
            stroke="${sel ? '#d97706' : (valid ? '#10b981' : '#f43f5e')}" stroke-width="${sel ? 2.5 : 1.3}" />
          <text x="${x + 10}" y="230" text-anchor="middle" font-size="11.5" font-weight="800" fill="${valid ? '#10b981' : 'var(--muted)'}">${m}</text>
          <text x="${x + 10}" y="${(208 - bh).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="850" fill="var(--fg)">${w}</text>
        `;
      }

      svg.innerHTML = `
        <text x="135" y="24" text-anchor="middle" font-size="13" font-weight="850" fill="var(--fg)">Chia 25 Viên: (${k} — ${k} — ${rem})</text>
        ${drawBalanceScaleSVG(136, 152, 66, 0, `${k} viên`, `${k} viên`, `Ngoài: ${rem}`)}
        <rect x="18" y="200" width="236" height="54" rx="9" fill="var(--card)" stroke="${ok ? '#10b981' : '#f43f5e'}" stroke-width="1.8" />
        <text x="136" y="225" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Nhánh xấu nhất = max(${k}, ${rem}) = ${worst}</text>
        <text x="136" y="245" text-anchor="middle" font-size="13" font-weight="900" fill="${ok ? '#10b981' : '#f43f5e'}">
          ${ok ? '✓ HỢP LỆ (≤ 3² = 9 viên)!' : '✗ VƯỢT QUÁ 9 VIÊN (Thất bại!)'}
        </text>

        <text x="392" y="24" text-anchor="middle" font-size="13" font-weight="850" fill="var(--fg)">Nhánh Xấu Nhất Theo k (Trần = 9)</text>
        <line x1="272" y1="${(214 - 9 * 8.6).toFixed(1)}" x2="508" y2="${(214 - 9 * 8.6).toFixed(1)}" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3" />
        <text x="506" y="${(208 - 9 * 8.6).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="850" fill="#10b981">Trần 3² = 9</text>
        ${bars}
        <text x="392" y="252" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">Chỉ k ∈ {8, 9} đạt ≤ 9 ⇒ 8 + 9 = 17 ★</text>
      `;

      el.querySelector('#dv111b-info').innerHTML =
        `Với <code>k = ${k}</code>: 3 nhóm là <code>(${k}, ${k}, ${rem})</code> → Xấu nhất còn <b>${worst} viên</b> ${ok ? '(≤ 9 nên giải xong trong 2 lần cân còn lại ✓)' : '(&gt; 9 nên 2 lần cân còn lại không đủ ✗)'}.`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      kIn.value = [6, 7, 8, 9, 8][st] || 6;
      render();
    };
    kIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 111-3: TÌM KIẾM NHỊ PHÂN CÁP QUANG 1000 km (2¹⁰ = 1024 -> 10 LẦN ĐO)
  // ==========================================================================
  regVar('111-3', 'Mô Phỏng Tìm Kiếm Nhị Phân Dò Đứt Cáp Ngầm 1000 km (⌈log₂ 1000⌉ = 10 Lần Đo)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tuyến cáp biển <code>[0 .. 1000 km]</code> có 1000 đoạn 1 km nghi vấn; mỗi lần đo chỉ trả về <b>2 kết quả</b> (Thông / Đứt).',
    '👣 <b>Bước 1/4:</b> Lần đo #1 tại trung điểm <code>500 km</code> — thu hẹp vùng nghi vấn đi một nửa còn <code>500</code> đoạn!',
    '🔎 <b>Bước 2/4:</b> Sau 4 lần đo liên tiếp chia đôi (<code>1000 → 500 → 250 → 125 → 63</code>), vùng nghi vấn chỉ còn <code>63 km</code>!',
    '📐 <b>Bước 3/4:</b> Sau 9 lần đo (<span class="m-inline">2⁹ = 512 &lt; 1000</span>), trường hợp xấu nhất vẫn còn <b>2 đoạn cáp</b> chưa phân biệt xong!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lần đo thứ <b>10</b> (<span class="m-inline">2¹⁰ = 1024 ≥ 1000</span>) khóa chính xác đoạn cáp <code>1 km</code> bị đứt!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv111c-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📡 Số lượt đo nhị phân k = <b id="dv111c-kl" class="readout-mono">0 / 10</b></span>
          <input id="dv111c-k" type="range" min="0" max="10" value="0" class="ctrl-slider" style="max-width:210px" />
          <button type="button" id="dv111c-p1" class="btn btn-primary stepper-btn">+1 Lần chia đôi</button>
        </div>
        <div class="readout-box readout-mono" id="dv111c-info"></div>
      </div>
    `;
    const SEQ = [1000, 500, 250, 125, 63, 32, 16, 8, 4, 2, 1];
    const svg = el.querySelector('#dv111c-svg'), kIn = el.querySelector('#dv111c-k');

    function render() {
      const k = parseInt(kIn.value, 10);
      const rem = SEQ[k];
      el.querySelector('#dv111c-kl').textContent = `${k} / 10 (Còn ${rem} km)`;

      const barW = 460, ox = 30;
      const activeW = Math.max(6, (rem / 1000) * barW);

      let chips = '';
      SEQ.forEach((v, i) => {
        const x = 18 + i * 44.5;
        const cur = i === k;
        chips += `
          <rect x="${x}" y="146" width="41" height="44" rx="7"
            fill="${cur ? 'rgba(16,185,129,0.28)' : (i < k ? 'rgba(56,189,248,0.16)' : 'var(--card)')}"
            stroke="${cur ? '#10b981' : 'var(--border)'}" stroke-width="${cur ? 2.2 : 1.1}" />
          <text x="${x + 20.5}" y="163" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)">#${i}</text>
          <text x="${x + 20.5}" y="182" text-anchor="middle" font-size="12" font-weight="900" fill="${cur ? '#10b981' : 'var(--fg)'}">${v}</text>
        `;
      });

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Tuyến Cáp Quang Biển 1000 km — Thu Hẹp Chia Đôi (Binary Search)</text>
        <rect x="${ox}" y="52" width="${barW}" height="32" rx="8" fill="rgba(148,163,184,0.14)" stroke="var(--border-bright)" stroke-width="1.5" />
        <rect x="${ox + barW - activeW}" y="52" width="${activeW}" height="32" rx="8" fill="rgba(16,185,129,0.48)" stroke="#10b981" stroke-width="2.2" />
        <text x="${ox}" y="102" font-size="12" font-weight="800" fill="var(--muted)">0 km</text>
        <text x="260" y="103" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">Miền nghi vấn xấu nhất: ${rem} đoạn (2^${k} = ${1 << k})</text>
        <text x="${ox + barW}" y="102" text-anchor="end" font-size="12" font-weight="800" fill="var(--muted)">1000 km</text>
        <text x="260" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Chuỗi độ dài xấu nhất qua 10 lần đo (luôn làm tròn lên ⌈L/2⌉):</text>
        ${chips}
        <rect x="30" y="206" width="460" height="44" rx="9" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="260" y="233" text-anchor="middle" font-size="13.5" font-weight="900" fill="${k === 10 ? '#10b981' : '#f59e0b'}">
          ${k === 10 ? '★ 2⁹ = 512 < 1000 ≤ 1024 = 2¹⁰ ⇒ Đúng 10 lần đo khóa trọn 1 km!' : `Sau ${k} lần đo còn tối đa ${rem} km (cần đưa về đúng 1 km)`}
        </text>
      `;

      el.querySelector('#dv111c-info').innerHTML =
        `Máy đo chỉ có <b>2 trạng thái</b> (cơ số 2) khác cân đĩa <b>3 trạng thái</b> (cơ số 3): tại <code>k = ${k}</code>, <span class="m-inline">2<sup>${k}</sup> = ${1 << k}</span> ${1 << k >= 1000 ? '≥ 1000 ✓' : '&lt; 1000 (chưa đủ)'}.`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      kIn.value = [0, 1, 4, 9, 10][st] || 0;
      render();
    };
    kIn.oninput = render;
    el.querySelector('#dv111c-p1').onclick = () => { const v = parseInt(kIn.value, 10); kIn.value = v < 10 ? v + 1 : 0; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 111-4: BÀI TOÁN 12 ĐỒNG XU CHƯA BIẾT NẶNG HAY NHẸ ((3³ − 3)/2 = 12)
  // ==========================================================================
  regVar('111-4', 'Cây Tráo Chéo 12 Đồng Xu (Chưa Biết Nặng/Nhẹ): Phân Giải 24 Kịch Bản Trong 27 Lá', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> <code>N</code> đồng xu chưa biết nặng hay nhẹ tạo ra <b>2N kịch bản</b> (<code>1+, 1−, ..., N+, N−</code>).',
    '👣 <b>Bước 1/4:</b> Chứng minh <code>N ≤ 12</code>: Lần 1 đặt <code>k vs k</code> — nếu lệch có <code>2k ≤ 3² = 9 ⇒ k ≤ 4</code>; nếu bằng còn <code>2(N−2k) ≤ 8 ⇒ N−2k ≤ 4</code>!',
    '🔎 <b>Bước 2/4:</b> Với <code>N = 12</code>, Lần 1 cân <b>A₁A₂A₃A₄ vs B₁B₂B₃B₄</b> (ngoài <code>C₁C₂C₃C₄</code>): mọi nhánh đều còn tối đa 8 kịch bản!',
    '📐 <b>Bước 3/4:</b> Phép tráo thiên tài khi <code>A &lt; B</code>: Lần 2 cân <b>A₁A₂B₁ vs A₃B₂ + C₁(thật)</b> chia 8 kịch bản thành <code>3 + 3 + 2</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị lớn nhất là <b>N = 12 đồng xu</b> (Tổng quát <code>(3ᵏ − 3) / 2</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv111d-svg" viewBox="0 0 520 272" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Nhánh kết quả Lần cân 1 (4 vs 4):</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-primary stepper-btn" data-c="lt">A &lt; B (8 kịch bản)</button>
            <button type="button" class="btn btn-amber stepper-btn" data-c="eq">A = B (4 xu C ngoài)</button>
            <button type="button" class="btn stepper-btn" data-c="13">Thử N=13 (Vỡ trần!)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="dv111d-info"></div>
      </div>
    `;
    let mode = 'lt', stage = 0;
    const svg = el.querySelector('#dv111d-svg');

    function render() {
      const is13 = mode === '13';
      const leftTxt = is13 ? '5 xu A' : 'A₁A₂A₃A₄';
      const rightTxt = is13 ? '5 xu B' : 'B₁B₂B₃B₄';
      const offTxt = is13 ? 'Ngoài: 3 xu' : 'Ngoài: C₁..C₄';
      const tilt = mode === 'eq' ? 0 : -8;

      let detailBox = '';
      if (is13) {
        detailBox = `
          <rect x="24" y="182" width="472" height="74" rx="10" fill="rgba(244,63,94,0.15)" stroke="#f43f5e" stroke-width="2" />
          <text x="260" y="207" text-anchor="middle" font-size="13" font-weight="900" fill="#f43f5e">✗ TẠI SAO N = 13 BẤT KHẢ THI?</text>
          <text x="260" y="228" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">• Đặt 5 vs 5: khi cân lệch có 5 nghi nhẹ + 5 nghi nặng = 10 kịch bản > 3² = 9 lá!</text>
          <text x="260" y="246" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">• Đặt 4 vs 4 (ngoài 5): khi cân bằng còn 5 xu = 10 kịch bản > 8 lá hợp lệ!</text>
        `;
      } else if (mode === 'eq') {
        detailBox = `
          <rect x="24" y="182" width="472" height="74" rx="10" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8" />
          <text x="260" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">✓ NHÁNH THĂNG BẰNG A = B (8 xu A, B đều là THẬT!):</text>
          <text x="260" y="227" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Lần 2: Cân C₁C₂C₃ vs 3 xu thật A₁A₂A₃ → Bằng thì C₄ giả (Lần 3 cân C₄ vs A₁ biết nặng/nhẹ)</text>
          <text x="260" y="246" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">→ Lệch thì biết ngay nhóm C₁C₂C₃ nặng hay nhẹ, Lần 3 cân C₁ vs C₂ là xong!</text>
        `;
      } else {
        detailBox = `
          <rect x="24" y="182" width="472" height="74" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.8" />
          <text x="260" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">★ NHÁNH LỆCH A &lt; B (Ứng viên: A₁⁻..A₄⁻ hoặc B₁⁺..B₄⁺ = 8 kịch bản):</text>
          <text x="260" y="227" text-anchor="middle" font-size="12.2" font-weight="850" fill="var(--fg)">Lần 2 TRÁO CHÉO: Cân [A₁, A₂, B₁] vs [A₃, B₂, C₁(thật)]</text>
          <text x="260" y="246" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">• Trái nhẹ ⇒ {A₁⁻, A₂⁻, B₂⁺} (3) | Bằng ⇒ {A₄⁻, B₃⁺, B₄⁺} (3) | Phải nhẹ ⇒ {A₃⁻, B₁⁺} (2)!</text>
        `;
      }

      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Bài Toán 12 Đồng Xu Kinh Điển — Công Thức N_max = (3³ − 3) / 2 = 12</text>
        ${drawBalanceScaleSVG(260, 136, 92, stage === 0 ? 0 : tilt, leftTxt, rightTxt, offTxt)}
        ${detailBox}
      `;

      el.querySelector('#dv111d-info').innerHTML =
        `Với <code>N = 12</code> xu (<code>24</code> kịch bản nặng/nhẹ), cách chia <code>4 – 4 – 4</code> và phép tráo chéo ở Lần 2 phân giải trọn vẹn mọi kịch bản trong đúng 3 lần cân!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      mode = st === 1 ? '13' : (st === 2 ? 'eq' : 'lt');
      render();
    };
    el.querySelectorAll('[data-c]').forEach(b => {
      b.onclick = () => { mode = b.getAttribute('data-c'); stage = Math.max(1, stage); render(); };
    });
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // SHARED LATTICE & PICK'S THEOREM RENDERER FOR 211-1, 211-3
  // ==========================================================================
  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointOnSeg(px, py, x1, y1, x2, y2) {
    const cross = (px - x1) * (y2 - y1) - (py - y1) * (x2 - x1);
    if (cross !== 0) return false;
    return px >= Math.min(x1, x2) && px <= Math.max(x1, x2) && py >= Math.min(y1, y2) && py <= Math.max(y1, y2);
  }

  function pointOnBoundary(px, py, poly) {
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
      if (pointOnSeg(px, py, x1, y1, x2, y2)) return true;
    }
    return false;
  }

  // 211-1 (g7_picklattice): TỨ GIÁC LƯỚI A(1,1), B(7,2), C(5,6), D(1,5) -> S = 21
  REG.g7_picklattice = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv211-svg" viewBox="0 0 520 278" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" id="dv211-tg-box" class="btn stepper-btn">🟥 Bật/Tắt Khung bù trừ 6×5</button>
            <button type="button" id="dv211-tg-pick" class="btn btn-primary stepper-btn">🟢 Bật/Tắt Điểm Pick (I=18, B=8)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="dv211-info"></div>
      </div>
    `;
    let stage = 0, showBox = false, showPick = false;
    const svg = el.querySelector('#dv211-svg');
    const POLY = [[1, 1], [7, 2], [5, 6], [1, 5]];

    function render() {
      const ox = 28, oy = 250, cs = 31;
      const sx = x => ox + x * cs, sy = y => oy - y * cs;

      let gridLines = '';
      for (let x = 0; x <= 8; x++) {
        gridLines += `<line x1="${sx(x)}" y1="${sy(0)}" x2="${sx(x)}" y2="${sy(7)}" stroke="rgba(148,163,184,0.22)" stroke-width="1" />`;
      }
      for (let y = 0; y <= 7; y++) {
        gridLines += `<line x1="${sx(0)}" y1="${sy(y)}" x2="${sx(8)}" y2="${sy(y)}" stroke="rgba(148,163,184,0.22)" stroke-width="1" />`;
      }

      let boxSvg = '';
      if (showBox) {
        boxSvg = `
          <rect x="${sx(1)}" y="${sy(6)}" width="${6 * cs}" height="${5 * cs}" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5,3" />
          <polygon points="${sx(1)},${sy(1)} ${sx(7)},${sy(1)} ${sx(7)},${sy(2)}" fill="rgba(244,63,94,0.24)" />
          <polygon points="${sx(7)},${sy(2)} ${sx(7)},${sy(6)} ${sx(5)},${sy(6)}" fill="rgba(244,63,94,0.24)" />
          <polygon points="${sx(5)},${sy(6)} ${sx(1)},${sy(6)} ${sx(1)},${sy(5)}" fill="rgba(244,63,94,0.24)" />
        `;
      }

      const polyStr = POLY.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');

      let dotsSvg = '';
      for (let x = 0; x <= 8; x++) {
        for (let y = 0; y <= 7; y++) {
          const onB = pointOnBoundary(x, y, POLY);
          const inI = !onB && pointInPoly(x, y, POLY);
          if (showPick && onB) {
            dotsSvg += `<circle cx="${sx(x)}" cy="${sy(y)}" r="5.2" fill="#f59e0b" stroke="#111827" stroke-width="1.5" />`;
          } else if (showPick && inI) {
            dotsSvg += `<circle cx="${sx(x)}" cy="${sy(y)}" r="4.3" fill="#10b981" />`;
          } else {
            dotsSvg += `<circle cx="${sx(x)}" cy="${sy(y)}" r="1.8" fill="rgba(148,163,184,0.45)" />`;
          }
        }
      }

      svg.innerHTML = `
        ${gridLines}
        ${boxSvg}
        <polygon points="${polyStr}" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" stroke-width="2.5" />
        ${dotsSvg}
        <text x="${sx(1)-8}" y="${sy(1)+14}" font-size="12.5" font-weight="900" fill="var(--fg)">A(1,1)</text>
        <text x="${sx(7)+6}" y="${sy(2)+4}" font-size="12.5" font-weight="900" fill="var(--fg)">B(7,2)</text>
        <text x="${sx(5)+4}" y="${sy(6)-7}" font-size="12.5" font-weight="900" fill="var(--fg)">C(5,6)</text>
        <text x="${sx(1)-6}" y="${sy(5)-7}" text-anchor="end" font-size="12.5" font-weight="900" fill="var(--fg)">D(1,5)</text>
        ${showPick ? `<text x="${sx(6)+7}" y="${sy(4)+3}" font-size="11.5" font-weight="900" fill="#f59e0b">← (6,4) biên!</text>` : ''}

        <!-- Right summary card -->
        <rect x="292" y="24" width="214" height="232" rx="12" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.4" />
        <text x="399" y="47" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">ỐI CHIẾU 2 PHƯƠNG PHÁP</text>

        <rect x="304" y="60" width="190" height="74" rx="9" fill="var(--card)" stroke="${showBox ? '#f43f5e' : 'var(--border)'}" />
        <text x="399" y="80" text-anchor="middle" font-size="12" font-weight="850" fill="#f43f5e">1. Khung chữ nhật 6 × 5 = 30</text>
        <text x="399" y="101" text-anchor="middle" font-size="12" font-weight="750" fill="var(--fg)">Trừ 3 góc: 3 + 4 + 2 = 9</text>
        <text x="399" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">S = 30 − 9 = 21</text>

        <rect x="304" y="146" width="190" height="96" rx="9" fill="var(--card)" stroke="${showPick ? '#10b981' : 'var(--border)'}" />
        <text x="399" y="166" text-anchor="middle" font-size="12" font-weight="850" fill="#10b981">2. Định lý Pick: I + B/2 − 1</text>
        <text x="399" y="187" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">🟢 Trong I = ${showPick ? '18' : '?'} | 🟡 Biên B = ${showPick ? '8' : '?'}</text>
        <text x="399" y="208" text-anchor="middle" font-size="12" font-weight="750" fill="#f59e0b">(BC có ƯCLN(2,4)=2 → điểm (6,4))</text>
        <text x="399" y="230" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">${stage >= 3 ? '18 + 8/2 − 1 = 21 ★' : 'Khớp 100%!'}</text>
      `.replace('ỐI CHIẾU', 'ĐỐI CHIẾU');

      el.querySelector('#dv211-info').innerHTML =
        `Định lý Pick: <code>I = 18</code> chấm xanh lá bên trong, <code>B = 8</code> chấm vàng trên 4 cạnh biên ⇒ <b>S = 18 + 4 − 1 = 21</b> (khớp khung bù trừ <code>30 − 9 = 21</code>)!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      showBox = (st === 1 || st === 4);
      showPick = (st >= 2);
      render();
    };
    el.querySelector('#dv211-tg-box').onclick = () => { showBox = !showBox; render(); };
    el.querySelector('#dv211-tg-pick').onclick = () => { showPick = !showPick; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 211-2: ĐẾM ĐIỂM NGUYÊN TRONG TAM GIÁC VUÔNG 24×18 (I = 193)
  // ==========================================================================
  regVar('211-2', 'Đối Xứng Hình Chữ Nhật 24×18 & Định Lý Pick Đảo: Đếm 193 Điểm Nguyên Trong △OAB', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác vuông lớn <code>O(0,0) – A(24,0) – B(0,18)</code> có diện tích <code>S = ½ × 24 × 18 = 216</code>.',
    '👣 <b>Bước 1/4:</b> Tính điểm biên bằng ƯCLN: cạnh huyền <code>AB</code> có <code>ƯCLN(24, 18) = 6</code> đoạn (chứa 5 điểm nguyên giữa đường chéo màu vàng)!',
    '🔎 <b>Bước 2/4:</b> Tổng điểm biên quanh tam giác là <code>B = 24 + 18 + 6 = 48</code>.',
    '📐 <b>Bước 3/4:</b> Góc nhìn 2 — Ghép thành hình chữ nhật <code>24 × 18</code> có <code>23 × 17 = 391</code> điểm trong, trừ 5 điểm trên đường chéo rồi chia 2!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số điểm nguyên nằm hẳn bên trong là <b>I = 216 − 24 + 1 = (391 − 5)/2 = 193 điểm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv211b-svg" viewBox="0 0 520 266" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv211b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv211b-svg');

    function render() {
      const ox = 34, oy = 234, sx = 9.2, sy = 10.6;
      const X = x => ox + x * sx, Y = y => oy - y * sy;

      let diagDots = '';
      for (let k = 0; k <= 6; k++) {
        const px = 4 * k, py = 18 - 3 * k;
        diagDots += `<circle cx="${X(px).toFixed(1)}" cy="${Y(py).toFixed(1)}" r="${k>0&&k<6?5:4}" fill="${k>0&&k<6?'#f59e0b':'#38bdf8'}" stroke="#111827" stroke-width="1.3" />`;
      }

      svg.innerHTML = `
        <text x="145" y="22" text-anchor="middle" font-size="13" font-weight="850" fill="var(--fg)">Tam Giác Vuông 24 × 18 &amp; Đường Chéo ƯCLN = 6</text>
        ${stage >= 3 ? `<rect x="${X(0)}" y="${Y(18)}" width="${24*sx}" height="${18*sy}" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4,3" />` : ''}
        <polygon points="${X(0)},${Y(0)} ${X(24)},${Y(0)} ${X(0)},${Y(18)}" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.2" />
        ${stage >= 1 ? diagDots : ''}
        <text x="${X(0)-6}" y="${Y(0)+14}" font-size="12" font-weight="800" fill="var(--fg)">O(0,0)</text>
        <text x="${X(24)}" y="${Y(0)+15}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">A(24,0)</text>
        <text x="${X(0)+6}" y="${Y(18)-5}" font-size="12" font-weight="800" fill="var(--fg)">B(0,18)</text>

        <rect x="280" y="34" width="224" height="206" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="392" y="58" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">1. ĐỊNH LÝ PICK ĐẢO</text>
        <text x="392" y="80" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">S = ½ × 24 × 18 = 216</text>
        <text x="392" y="101" text-anchor="middle" font-size="12.2" font-weight="800" fill="#f59e0b">B = 24 + 18 + gcd(24,18) = ${stage>=2?'48':'?'}</text>
        <text x="392" y="124" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">I = 216 − 24 + 1 = ${stage>=2?'193':'?'}</text>

        <line x1="296" y1="140" x2="488" y2="140" stroke="var(--border)" />
        <text x="392" y="162" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">2. ĐỐI XỨNG CHỮ NHẬT 24×18</text>
        <text x="392" y="184" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Lòng HCN: 23 × 17 = 391 điểm</text>
        <text x="392" y="204" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">Trừ 5 chấm vàng trên đường chéo:</text>
        <text x="392" y="226" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">${stage>=3 ? '(391 − 5) ÷ 2 = 193 ★' : 'Chia đôi hai tam giác'}</text>
      `;
      el.querySelector('#dv211b-info').innerHTML =
        `Đoạn nối <code>(24,0)</code> và <code>(0,18)</code> đi qua 5 điểm nguyên giữa <code>(4,15), (8,12), (12,9), (16,6), (20,3)</code> ⇒ <b>I = 193 điểm</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 211-3: NGÔI SAO 4 CÁNH ĐỐI XỨNG TRÊN LƯỚI 6×6 (I = 9, B = 8 -> S = 12)
  // ==========================================================================
  regVar('211-3', 'Định Lý Pick Cho Đa Giác Lõm (Ngôi Sao 4 Cánh Trên Lưới 6×6): I = 9, B = 8 ⇒ S = 12', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ngôi sao 4 cánh đối xứng nối 8 đỉnh nút lưới trong khung <code>6 × 6</code>.',
    '👣 <b>Bước 1/4:</b> Đếm điểm biên — mỗi cạnh đi chéo <code>1 × 2</code> (<code>ƯCLN(1,2) = 1</code>) nên trên biên chỉ có đúng <b>B = 8 đỉnh vàng</b>!',
    '🔎 <b>Bước 2/4:</b> Đếm điểm nằm hẳn bên trong — gồm tâm <code>(3,3)</code> và 4 nhánh chữ thập dài 2 ô ⇒ <b>I = 9 điểm xanh lá</b>!',
    '📐 <b>Bước 3/4:</b> Kiểm chứng cắt ghép — nối 4 góc lõm tách ngôi sao thành 1 hình vuông tâm <code>2×2 = 4</code> + 4 tam giác cánh <code>4×2 = 8</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> <b>S = 9 + 8/2 − 1 = 4 + 8 = 12</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv211c-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv211c-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv211c-svg');
    const STAR = [[3,6],[4,4],[6,3],[4,2],[3,0],[2,2],[0,3],[2,4]];

    function render() {
      const ox = 42, oy = 242, cs = 34;
      const sx = x => ox + x * cs, sy = y => oy - y * cs;
      let grid = '';
      for (let i = 0; i <= 6; i++) {
        grid += `<line x1="${sx(i)}" y1="${sy(0)}" x2="${sx(i)}" y2="${sy(6)}" stroke="rgba(148,163,184,0.22)" />`;
        grid += `<line x1="${sx(0)}" y1="${sy(i)}" x2="${sx(6)}" y2="${sy(i)}" stroke="rgba(148,163,184,0.22)" />`;
      }
      const pStr = STAR.map(([x,y]) => `${sx(x)},${sy(y)}`).join(' ');
      let dots = '';
      for (let x = 0; x <= 6; x++) {
        for (let y = 0; y <= 6; y++) {
          const onB = pointOnBoundary(x, y, STAR);
          const inI = !onB && pointInPoly(x, y, STAR);
          if (stage >= 1 && onB) dots += `<circle cx="${sx(x)}" cy="${sy(y)}" r="5.2" fill="#f59e0b" stroke="#111827" stroke-width="1.4" />`;
          else if (stage >= 2 && inI) dots += `<circle cx="${sx(x)}" cy="${sy(y)}" r="4.8" fill="#10b981" />`;
        }
      }

      svg.innerHTML = `
        ${grid}
        <polygon points="${pStr}" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" stroke-width="2.4" />
        ${stage >= 3 ? `<rect x="${sx(2)}" y="${sy(4)}" width="${2*cs}" height="${2*cs}" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2" stroke-dasharray="4,3" />` : ''}
        ${dots}
        <rect x="276" y="34" width="228" height="202" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="390" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#a78bfa">ĐỊNH LÝ PICK CHO ĐA GIÁC LÕM</text>
        <text x="390" y="88" text-anchor="middle" font-size="12.5" font-weight="800" fill="#f59e0b">🟡 Điểm biên B = ${stage>=1?'8 đỉnh':'?'}</text>
        <text x="390" y="112" text-anchor="middle" font-size="12.5" font-weight="800" fill="#10b981">🟢 Điểm trong I = ${stage>=2?'9 điểm':'?'}</text>
        <text x="390" y="140" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">S = 9 + 8/2 − 1 = ${stage>=2?'12':'?'}</text>
        <line x1="294" y1="156" x2="486" y2="156" stroke="var(--border)" />
        <text x="390" y="182" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Cắt ghép: Vuông tâm 2×2 (= 4)</text>
        <text x="390" y="204" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">+ 4 cánh tam giác 4×2 (= 8)</text>
        <text x="390" y="226" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">${stage>=3 ? '★ Tổng S = 4 + 8 = 12!' : ''}</text>
      `;
      el.querySelector('#dv211c-info').innerHTML =
        `Định lý Pick áp dụng hoàn hảo cho cả hình ngôi sao lõm: <code>I = 9, B = 8 ⇒ S = 12</code>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 211-4: TAM GIÁC XIÊN O(0,0) - P(30,12) - Q(10,26) -> S=330, B=10, I=326
  // ==========================================================================
  regVar('211-4', 'Tam Giác Xiên O(0,0)–P(30,12)–Q(10,26): Định Thức Shoelace S = 330 & ƯCLN B = 10 ⇒ I = 326', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác 3 cạnh xiên <code>O(0,0), P(30,12), Q(10,26)</code> nằm gọn trong khung <code>30 × 26</code>.',
    '👣 <b>Bước 1/4:</b> Tính diện tích bằng định thức Dây giày: <code>S = ½ |30×26 − 12×10| = ½ × 660 = 330</code>!',
    '🔎 <b>Bước 2/4:</b> Tìm điểm nguyên trên 3 cạnh xiên: <code>gcd(30,12)=6</code>, <code>gcd(20,14)=2</code>, <code>gcd(10,26)=2</code> ⇒ <b>B = 10 điểm vàng</b>!',
    '📐 <b>Bước 3/4:</b> Đối chiếu khung chữ nhật <code>30 × 26 = 780</code> trừ 3 tam giác vuông góc <code>180 + 130 + 140 = 450</code> cũng ra đúng <code>330</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Rút từ Pick: <b>I = 330 − 10/2 + 1 = 326 điểm nguyên</b> bên trong!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv211d-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv211d-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv211d-svg');

    function render() {
      const ox = 32, oy = 238, sx = 7.4, sy = 7.8;
      const X = x => ox + x * sx, Y = y => oy - y * sy;

      // 10 boundary points: OP (6 segs: (5k, 2k)), PQ (2 segs: mid (20,19)), QO (2 segs: mid (5,13))
      const bPts = [[0,0],[5,2],[10,4],[15,6],[20,8],[25,10],[30,12],[20,19],[10,26],[5,13]];
      const bSvg = stage >= 2 ? bPts.map(([x,y]) =>
        `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" fill="#f59e0b" stroke="#111827" stroke-width="1.3" />`
      ).join('') : '';

      svg.innerHTML = `
        <rect x="${X(0)}" y="${Y(26)}" width="${30*sx}" height="${26*sy}" fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.45)" stroke-dasharray="4,3" />
        <polygon points="${X(0)},${Y(0)} ${X(30)},${Y(12)} ${X(10)},${Y(26)}" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="2.3" />
        ${bSvg}
        <text x="${X(0)-6}" y="${Y(0)+14}" font-size="12" font-weight="800" fill="var(--fg)">O(0,0)</text>
        <text x="${X(30)+5}" y="${Y(12)+4}" font-size="12" font-weight="800" fill="var(--fg)">P(30,12)</text>
        <text x="${X(10)}" y="${Y(26)-6}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Q(10,26)</text>

        <rect x="292" y="28" width="214" height="214" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="399" y="52" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">HÌNH HỌC TÍNH TOÁN PICK</text>
        <text x="399" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">1. Shoelace: ½|30·26 − 12·10|</text>
        <text x="399" y="99" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">⇒ S = ${stage>=1?'330':'?'}</text>
        <text x="399" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">2. Biên B = gcd(30,12)+gcd(20,14)+gcd(10,26)</text>
        <text x="399" y="147" text-anchor="middle" font-size="13" font-weight="900" fill="#f59e0b">⇒ B = ${stage>=2?'6 + 2 + 2 = 10':'?'}</text>
        <line x1="308" y1="164" x2="490" y2="164" stroke="var(--border)" />
        <text x="399" y="190" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">I = S − B/2 + 1 = 330 − 5 + 1</text>
        <text x="399" y="220" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">${stage>=4 ? '★ I = 326 điểm trong!' : ''}</text>
      `;
      el.querySelector('#dv211d-info').innerHTML =
        `Tam giác xiên có <code>S = 330</code> và đúng <code>B = 10</code> điểm nguyên trên biên (chấm vàng) ⇒ <b>I = 326 điểm nguyên</b> nằm hẳn bên trong!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 309-1 (g8_logiccircle): BÀN TRÒN 5 NGƯỜI HIỆP SĨ (T) & KẺ NÓI DỐI (F)
  // ==========================================================================
  REG.g8_logiccircle = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv309-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span style="font-size:12.8px;">💡 Nhấp vào từng người #1..#5 trên vòng tròn để đổi <b>Hiệp sĩ (T) / Nói dối (F)</b>:</span>
          <button type="button" id="dv309-win" class="btn btn-primary stepper-btn">🎯 Đưa về nghiệm chuẩn (2 Hiệp sĩ)</button>
        </div>
        <div class="readout-box readout-mono" id="dv309-info"></div>
      </div>
    `;
    let roles = [true, false, false, false, false]; // T, F, F, F, F initially (has contradiction at #3/#4!)
    const svg = el.querySelector('#dv309-svg');

    function render() {
      const cx = 142, cy = 144, R = 86;
      let okAll = true;
      const checks = roles.map((isKnight, i) => {
        const left = roles[(i + 4) % 5], right = roles[(i + 1) % 5];
        const stmtTrue = (!left && !right); // "Both neighbors are Liars"
        const consistent = (isKnight === stmtTrue);
        if (!consistent) okAll = false;
        return consistent;
      });

      let ringLines = '', nodesSvg = '';
      const coords = roles.map((_, i) => {
        const ang = (-90 + i * 72) * (Math.PI / 180);
        return { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
      });
      for (let i = 0; i < 5; i++) {
        const a = coords[i], b = coords[(i + 1) % 5];
        ringLines += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="var(--border-bright)" stroke-width="2" />`;
      }

      roles.forEach((isT, i) => {
        const p = coords[i], ok = checks[i];
        nodesSvg += `
          <g data-idx="${i}" style="cursor:pointer">
            ${window.SVG_SPRITES.knightAvatar(p.x, p.y - 3, isT, ok, 0.90)}
            <rect x="${(p.x - 24).toFixed(1)}" y="${(p.y + 13).toFixed(1)}" width="48" height="15" rx="5" fill="var(--card)" stroke="${ok ? '#10b981' : '#f43f5e'}" stroke-width="1.2" />
            <text x="${p.x.toFixed(1)}" y="${(p.y + 24).toFixed(1)}" text-anchor="middle" font-size="10.2" font-weight="900" fill="${ok ? '#10b981' : '#f43f5e'}">#${i + 1}:${isT ? 'T' : 'F'} ${ok ? '✓' : '✗'}</text>
          </g>
        `;
      });

      const tCnt = roles.filter(Boolean).length;

      svg.innerHTML = `
        <text x="142" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Bàn Tròn 5 Cư Dân (Nhấp Để Đổi T/F)</text>
        <circle cx="${cx}" cy="${cy}" r="42" fill="url(#sg-wood)" fill-opacity="0.38" stroke="#b45309" stroke-width="1.8" />
        ${ringLines}
        ${nodesSvg}
        <rect x="276" y="28" width="228" height="222" rx="12" fill="var(--card-alt)" stroke="${okAll ? '#10b981' : 'var(--border)'}" stroke-width="${okAll ? 2.2 : 1.3}" />
        <text x="390" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">MÁY KIỂM ĐỊNH MỆNH ĐỀ SAT</text>
        <text x="290" y="80" font-size="12" font-weight="800" fill="var(--fg)">• Luật 1: Cấm [T – T] đứng cạnh nhau</text>
        <text x="290" y="100" font-size="12" font-weight="750" fill="var(--muted)">  (Vì Hiệp sĩ nói thật 2 bên là F ⇒ T ≤ 2)</text>
        <text x="290" y="126" font-size="12" font-weight="800" fill="var(--fg)">• Luật 2: Cấm [F – F – F] liên tiếp</text>
        <text x="290" y="146" font-size="12" font-weight="750" fill="var(--muted)">  (Vì F ở giữa sẽ hóa ra nói thật ⇒ T ≥ 2)</text>
        <line x1="292" y1="164" x2="488" y2="164" stroke="var(--border)" />
        <text x="390" y="190" text-anchor="middle" font-size="13" font-weight="850" fill="var(--fg)">Số Hiệp sĩ đang gán: ${tCnt}</text>
        <text x="390" y="222" text-anchor="middle" font-size="14" font-weight="900" fill="${okAll ? '#10b981' : '#f43f5e'}">
          ${okAll ? '★ TỰ NHẤT QUÁN 5/5 ⇒ 2 HIỆP SĨ!' : '⚠ ĐANG CÓ NGƯỜI MÂU THUẪN LOGIC!'}
        </text>
      `;

      el.querySelector('#dv309-info').innerHTML = okAll
        ? `<span style="color:var(--primary);font-weight:800;">Hoàn hảo!</span> Cấu hình <code>[${roles.map(r => r ? 'T' : 'F').join(' – ')}]</code> thỏa mãn cả 5 lời nói, có đúng <b>2 Hiệp sĩ</b>!`
        : `Cấu hình hiện tại <code>[${roles.map(r => r ? 'T' : 'F').join(' – ')}]</code> bị mâu thuẫn ở các vòng tròn viền đỏ! Hãy nhấp sửa hoặc bấm <b>▶ Bước tiếp theo</b>.`;
    }

    svg.onclick = (e) => {
      const g = e.target.closest('[data-idx]');
      if (!g) return;
      const idx = parseInt(g.getAttribute('data-idx'), 10);
      roles[idx] = !roles[idx];
      render();
    };

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st === 0) roles = [false, false, false, false, false];
      else if (st === 1) roles = [true, true, false, false, false];
      else if (st === 2) roles = [true, false, false, false, false];
      else roles = [true, false, true, false, false];
      render();
    };
    el.querySelector('#dv309-win').onclick = () => { roles = [true, false, true, false, false]; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 309-2: 100 TẤM THẺ TỰ QUY CHIẾU ("CÓ ĐÚNG k THẺ SAI") -> THẺ #99 ĐÚNG DUY NHẤT
  // ==========================================================================
  regVar('309-2', 'Máy Quét Tự Quy Chiếu 100 Tấm Thẻ: Điểm Bất Động Duy Nhất F = 99 (Thẻ #99 Đúng)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 100 tấm thẻ <code>#1 .. #100</code>, thẻ <code>#k</code> khẳng định <i>"Trên bàn có đúng k thẻ SAI"</i>.',
    '👣 <b>Bước 1/4:</b> Vì các con số <code>1..100</code> đôi một xung đột nhau, trên bàn chỉ có thể có <b>tối đa 1 thẻ ĐÚNG</b> (<code>F = 100</code> hoặc <code>F = 99</code>)!',
    '🚫 <b>Bước 2/4:</b> Giả sử có 0 thẻ đúng (<code>F = 100</code> thẻ sai) — lập tức thẻ <code>#100</code> lại trở thành ĐÚNG, tự mâu thuẫn!',
    '✅ <b>Bước 3/4:</b> Với <code>F = 99</code> thẻ sai — thẻ <code>#99</code> nói ĐÚNG và đúng 99 thẻ còn lại (<code>#1..#98, #100</code>) đều nói SAI!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tấm thẻ duy nhất in mệnh đề đúng là <b>Thẻ số 99</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv309b-svg" viewBox="0 0 520 262" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Giả sử tổng số thẻ sai thực tế F = <b id="dv309b-fl" class="readout-mono">97</b></span>
          <input id="dv309b-f" type="range" min="95" max="100" value="97" class="ctrl-slider" style="max-width:210px" />
          <button type="button" id="dv309b-99" class="btn btn-primary stepper-btn">🎯 Đặt F = 99</button>
        </div>
        <div class="readout-box readout-mono" id="dv309b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#dv309b-svg'), fIn = el.querySelector('#dv309b-f');

    function render() {
      const F = parseInt(fIn.value, 10);
      el.querySelector('#dv309b-fl').textContent = String(F);
      // If actual false count is F, then card #F (if 1<=F<=100) becomes TRUE, so actual false count generated is 99!
      // Wait: consistent iff F === (100 - (F >= 1 && F <= 100 ? 1 : 0)) => F === 99!
      const generatedFalse = 99; // since exactly card #F matches "F false cards"!
      const consistent = (F === 99);

      let cards = '';
      const sample = [1, 2, 96, 97, 98, 99, 100];
      sample.forEach((num, idx) => {
        const x = 18 + idx * 70;
        const isTrueCard = (num === F);
        cards += `
          <rect x="${x}" y="58" width="63" height="74" rx="9"
            fill="${isTrueCard ? (consistent ? 'rgba(16,185,129,0.30)' : 'rgba(245,158,11,0.28)') : 'var(--card)'}"
            stroke="${isTrueCard ? (consistent ? '#10b981' : '#f59e0b') : 'var(--border)'}" stroke-width="${isTrueCard ? 2.4 : 1.2}" />
          <text x="${x + 31.5}" y="82" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Thẻ #${num}</text>
          <text x="${x + 31.5}" y="102" text-anchor="middle" font-size="11" font-weight="750" fill="var(--muted)">"F = ${num}"</text>
          <text x="${x + 31.5}" y="122" text-anchor="middle" font-size="12" font-weight="900" fill="${isTrueCard ? '#10b981' : '#f43f5e'}">${isTrueCard ? 'ĐÚNG' : 'SAI'}</text>
        `;
      });

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Kiểm Tra Điểm Bất Động Logic Trên 100 Tấm Thẻ (#1 .. #100)</text>
        <text x="260" y="44" text-anchor="middle" font-size="12" font-weight="750" fill="var(--muted)">Thử giả thiết F = ${F} thẻ sai ⇒ Chỉ riêng Thẻ #${F} khớp sự thật:</text>
        ${cards}
        <rect x="26" y="152" width="468" height="92" rx="11" fill="var(--card-alt)" stroke="${consistent ? '#10b981' : '#f43f5e'}" stroke-width="2" />
        <text x="260" y="178" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">
          Giả sử F = ${F} ⇒ Có 1 thẻ ĐÚNG (#${F}) và ${generatedFalse} thẻ SAI thực tế!
        </text>
        <text x="260" y="205" text-anchor="middle" font-size="13.5" font-weight="900" fill="${consistent ? '#10b981' : '#f43f5e'}">
          ${consistent ? '★ KHỚP TUYỆT ĐỐI (Giả thiết 99 = Thực tế 99) ⇒ THẺ #99 ĐÚNG!' : `✗ MÂU THUẪN: Giả thiết F = ${F} ≠ Số thẻ sai sinh ra (99)!`}
        </text>
        <text x="260" y="229" text-anchor="middle" font-size="12" font-weight="750" fill="var(--muted)">(Nếu giả sử 0 thẻ đúng ⇒ F = 100 ⇒ Thẻ #100 lại hóa ĐÚNG, cũng mâu thuẫn!)</text>
      `;
      el.querySelector('#dv309b-info').innerHTML =
        `Phương trình tự quy chiếu <code>F = 100 − 1 = 99</code> chỉ có nghiệm duy nhất tại <b>Thẻ #99</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      fIn.value = [96, 98, 100, 99, 99][st] || 96;
      render();
    };
    fIn.oninput = render;
    el.querySelector('#dv309b-99').onclick = () => { fIn.value = 99; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 309-3: HÀNG 2025 ĐẠI BIỂU NHÌN BÊN TRÁI — BẤT BIẾN HỘI TỤ 1012 HIỆP SĨ
  // ==========================================================================
  regVar('309-3', 'Hội Tụ Hai Nhánh Hàng Đại Biểu 2025 Người: Dù #1 Là T Hay F Đều Cho Đúng 1012 Hiệp Sĩ', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 2025 đại biểu xếp hàng ngang; mỗi người từ <code>#2</code> nói <i>"Bên trái tôi có F &gt; T"</i>.',
    '👣 <b>Bước 1/4:</b> Nhánh 1 (<code>#1 = F</code>): sinh ra dãy xen kẽ đều đặn <code>F, T, F, T, F, T, ..., F</code> → mọi vị trí chẵn là Hiệp sĩ!',
    '🔎 <b>Bước 2/4:</b> Nhánh 2 (<code>#1 = T</code>): người <code>#2</code> thành <code>F</code> → ngay sau người <code>#2</code>, tỉ số <code>(1T, 1F)</code> <b>hội tụ trùng khít</b> với Nhánh 1!',
    '📐 <b>Bước 3/4:</b> Từ vị trí <code>#3</code> đến <code>#2025</code>, cả hai nhánh giống hệt nhau từng người một (<code>F, T, F, T, ..., F</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong 2025 người luôn có bất biến <b>⌊2025 / 2⌋ = 1012 Hiệp sĩ</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv309c-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Chọn vai của Người đầu hàng #1:</span>
          <div style="display:flex;gap:6px;">
            <button type="button" id="dv309c-f" class="btn btn-amber stepper-btn">🎭 Nhánh 1: #1 = Kẻ nói dối (F)</button>
            <button type="button" id="dv309c-t" class="btn btn-primary stepper-btn">🛡️ Nhánh 2: #1 = Hiệp sĩ (T)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="dv309c-info"></div>
      </div>
    `;
    let firstT = false, stage = 0;
    const svg = el.querySelector('#dv309c-svg');

    function buildRow(initT, n) {
      const res = [initT];
      let t = initT ? 1 : 0, f = initT ? 0 : 1;
      for (let i = 2; i <= n; i++) {
        const cur = f > t;
        res.push(cur);
        if (cur) t++; else f++;
      }
      return res;
    }

    function render() {
      const rF = buildRow(false, 9);
      const rT = buildRow(true, 9);

      function drawChain(arr, y, label, active) {
        let s = `<text x="16" y="${y + 22}" font-size="12" font-weight="850" fill="${active ? 'var(--fg)' : 'var(--muted)'}">${label}</text>`;
        arr.forEach((v, i) => {
          const x = 112 + i * 42;
          s += `
            <rect x="${x}" y="${y}" width="37" height="34" rx="7"
              fill="${v ? 'rgba(16,185,129,0.32)' : 'rgba(244,63,94,0.22)'}"
              stroke="${v ? '#10b981' : '#f43f5e'}" stroke-width="${active ? 2 : 1.1}" opacity="${active ? 1 : 0.6}" />
            <text x="${x + 18.5}" y="${y + 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">#${i + 1}</text>
            <text x="${x + 18.5}" y="${y + 28}" text-anchor="middle" font-size="12.5" font-weight="900" fill="${v ? '#10b981' : '#f43f5e'}">${v ? 'T' : 'F'}</text>
          `;
        });
        return s;
      }

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Sự Hội Tụ Kỳ Diệu Của Hai Nhánh Ngay Sau Vị Trí #2</text>
        ${drawChain(rF, 48, 'Nhánh #1=F:', !firstT || stage >= 2)}
        ${drawChain(rT, 102, 'Nhánh #1=T:', firstT || stage >= 2)}
        ${stage >= 2 ? `
          <rect x="194" y="43" width="298" height="98" rx="9" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3" />
          <text x="343" y="156" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">▲ Từ #3 đến #2025: HAI NHÁNH TRÙNG KHÍT 100% (F, T, F, T, ..., F)!</text>
        ` : ''}
        <rect x="24" y="172" width="472" height="76" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="260" y="196" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Cứ mỗi cặp 2 người đầu (1..2k) luôn chứa đúng k chữ T và k chữ F</text>
        <text x="260" y="218" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--muted)">Người cuối #2025 (lẻ) nhìn thấy 1012 F = 1012 T ⇒ #2025 là F</text>
        <text x="260" y="239" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">${stage >= 3 ? '★ Đáp án bất biến: 1012 Hiệp sĩ!' : ''}</text>
      `;

      el.querySelector('#dv309c-info').innerHTML =
        `Đang chọn <code>#1 = ${firstT ? 'T' : 'F'}</code>: Sau 2 người đầu đều đạt trạng thái cân bằng <code>(1T, 1F)</code> ⇒ Trong 2025 người luôn có đúng <b>1012 Hiệp sĩ</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      firstT = (st >= 2);
      render();
    };
    el.querySelector('#dv309c-f').onclick = () => { firstT = false; stage = Math.max(1, stage); render(); };
    el.querySelector('#dv309c-t').onclick = () => { firstT = true; stage = Math.max(2, stage); render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 309-4: TÌM NGÔI SAO TRONG 64 NGƯỜI VỚI ĐÚNG 63 CÂU HỎI LOẠI TRỰC TIẾP
  // ==========================================================================
  regVar('309-4', 'Đấu Loại Trực Tiếp Đồ Thị Có Hướng Knows(A, B): 64 Ứng Viên → 1 Ngôi Sao Sau 63 Câu Hỏi', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 64 khách mời trong phòng; Ngôi sao được cả 63 người biết nhưng không biết ai.',
    '👣 <b>Bước 1/4:</b> Hỏi <code>A: "Bạn có biết B không?"</code> — nếu <b>CÓ</b> thì <code>A</code> bị loại; nếu <b>KHÔNG</b> thì <code>B</code> bị loại!',
    '🔎 <b>Bước 2/4:</b> Mỗi câu hỏi luôn loại được <b>đúng 1 ứng viên</b> bất kể câu trả lời là Có hay Không!',
    '📐 <b>Bước 3/4:</b> Lý luận đối kháng — mỗi câu trả lời chỉ cấp tối đa 1 bằng chứng loại trừ nên không thể tốn ít hơn <code>64 − 1</code> câu!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cần ít nhất <b>64 − 1 = 63 câu hỏi</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv309d-svg" viewBox="0 0 520 260" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số câu hỏi đã hỏi q = <b id="dv309d-ql" class="readout-mono">0 / 63</b></span>
          <input id="dv309d-q" type="range" min="0" max="63" value="0" class="ctrl-slider" style="max-width:210px" />
          <button type="button" id="dv309d-end" class="btn btn-primary stepper-btn">⚡ Chạy đủ 63 câu</button>
        </div>
        <div class="readout-box readout-mono" id="dv309d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#dv309d-svg'), qIn = el.querySelector('#dv309d-q');

    function render() {
      const q = parseInt(qIn.value, 10);
      const alive = 64 - q;
      el.querySelector('#dv309d-ql').textContent = `${q} / 63 (Còn ${alive} ứng viên)`;

      // 8x8 grid of 64 guests (#42 is the Celebrity!)
      const starIdx = 63; // last survivor in visual order
      let grid = '';
      for (let i = 0; i < 64; i++) {
        const r = Math.floor(i / 8), c = i % 8;
        const x = 22 + c * 28, y = 42 + r * 25;
        const elim = i < q;
        const win = (q === 63 && i === starIdx);
        grid += `
          <rect x="${x}" y="${y}" width="24" height="21" rx="4"
            fill="${win ? 'rgba(250,204,21,0.45)' : (elim ? 'rgba(244,63,94,0.14)' : 'rgba(16,185,129,0.28)')}"
            stroke="${win ? '#d97706' : (elim ? 'rgba(244,63,94,0.4)' : '#10b981')}" stroke-width="${win ? 2.4 : 1.1}" />
          <text x="${x + 12}" y="${y + 14.5}" text-anchor="middle" font-size="10.5" font-weight="850" fill="${elim ? 'var(--muted)' : 'var(--fg)'}">${win ? '★' : (elim ? '✗' : i + 1)}</text>
        `;
      }

      svg.innerHTML = `
        <text x="132" y="25" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">64 Khách Mời (Đã loại: ${q} | Còn: ${alive})</text>
        ${grid}
        <rect x="262" y="38" width="242" height="204" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="383" y="62" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">QUY TẮC LOẠI TRỪ 1 CÂU HỎI</text>
        <rect x="276" y="76" width="214" height="44" rx="8" fill="var(--card)" stroke="#10b981" />
        <text x="383" y="95" text-anchor="middle" font-size="12" font-weight="850" fill="var(--fg)">Hỏi A: "A có biết B không?" → CÓ</text>
        <text x="383" y="112" text-anchor="middle" font-size="11.8" font-weight="800" fill="#f43f5e">⇒ Loại A (vì Ngôi sao không biết ai!)</text>

        <rect x="276" y="128" width="214" height="44" rx="8" fill="var(--card)" stroke="#f59e0b" />
        <text x="383" y="147" text-anchor="middle" font-size="12" font-weight="850" fill="var(--fg)">Hỏi A: "A có biết B không?" → KHÔNG</text>
        <text x="383" y="164" text-anchor="middle" font-size="11.8" font-weight="800" fill="#f43f5e">⇒ Loại B (vì ai cũng biết Ngôi sao!)</text>

        <text x="383" y="198" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Mỗi câu giảm đúng −1 ứng viên:</text>
        <text x="383" y="224" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">64 − 1 = 63 câu hỏi ★</text>
      `;

      el.querySelector('#dv309d-info').innerHTML =
        `Sau <code>${q}</code> câu hỏi đã loại <code>${q}</code> người, còn <b>${alive}</b> ứng viên ${q === 63 ? '— <b>Đã tìm ra Ngôi sao ★!</b>' : ''}.`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      qIn.value = [0, 1, 16, 48, 63][st] || 0;
      render();
    };
    qIn.oninput = render;
    el.querySelector('#dv309d-end').onclick = () => { qIn.value = 63; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 310-1 (g8_origami): GẤP GIẤY ORIGAMI HÌNH CHỮ NHẬT 16×12 (A TRÙNG C -> EF = 15)
  // ==========================================================================
  REG.g8_origami = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv310-svg" viewBox="0 0 520 272" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📄 Gấp đỉnh A lên C: <b id="dv310-fl" class="readout-mono">0%</b></span>
          <input id="dv310-fold" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:200px" />
          <button type="button" id="dv310-100" class="btn btn-primary stepper-btn">🎯 Gấp khít 100%</button>
        </div>
        <div class="readout-box readout-mono" id="dv310-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv310-svg'), foldIn = el.querySelector('#dv310-fold');

    function render() {
      const t = parseInt(foldIn.value, 10) / 100;
      el.querySelector('#dv310-fl').textContent = `${Math.round(t * 100)}%`;

      // Paper ABCD: A(0,0) bottom-left, B(16,0) bottom-right, C(16,12) top-right, D(0,12) top-left
      // Crease EF: E(12.5, 0) on AB, F(3.5, 12) on CD, midpoint M(8, 6)
      const ox = 20, oy = 226, sc = 12.2;
      const X = x => ox + x * sc, Y = y => oy - y * sc;

      // Interpolate A -> C and D -> D' across line EF (normal (4,3)/5, line 4x+3y=50)
      function reflectLerp(px, py) {
        const val = 4 * px + 3 * py - 50; // signed distance * 5
        const rx = px - 2 * (val / 25) * 4;
        const ry = py - 2 * (val / 25) * 3;
        return [px + t * (rx - px), py + t * (ry - py)];
      }
      const Ap = reflectLerp(0, 0), Dp = reflectLerp(0, 12);
      const flapPts = [[12.5, 0], Ap, Dp, [3.5, 12]].map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
      const remPts = [[12.5, 0], [16, 0], [16, 12], [3.5, 12]].map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');

      svg.innerHTML = `
        <!-- Original ghost outline -->
        <rect x="${X(0)}" y="${Y(12)}" width="${16*sc}" height="${12*sc}" fill="rgba(148,163,184,0.08)" stroke="var(--border-bright)" stroke-dasharray="4,3" />
        <!-- Fixed right half EBCF -->
        <polygon points="${remPts}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2" />
        <!-- Folding left flap E A' D' F -->
        <polygon points="${flapPts}" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="2.2" />

        ${stage >= 1 || t > 0.1 ? `
          <!-- Diagonal AC = 20 and Crease EF = 15 perpendicular at M(8,6) -->
          <line x1="${X(0)}" y1="${Y(0)}" x2="${X(16)}" y2="${Y(12)}" stroke="rgba(16,185,129,0.7)" stroke-width="1.8" stroke-dasharray="4,3" />
          <line x1="${X(12.5)}" y1="${Y(0)}" x2="${X(3.5)}" y2="${Y(12)}" stroke="#10b981" stroke-width="3" />
          <circle cx="${X(8)}" cy="${Y(6)}" r="4.5" fill="#d97706" stroke="#111827" stroke-width="1.4" />
          <text x="${X(8)+8}" y="${Y(6)+4}" font-size="12" font-weight="900" fill="#d97706">M(vuông góc)</text>
          <text x="${X(12.5)}" y="${Y(0)+16}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">E(12.5)</text>
          <text x="${X(3.5)}" y="${Y(12)-6}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">F(3.5)</text>
        ` : ''}

        <text x="${X(0)-5}" y="${Y(0)+14}" font-size="12" font-weight="800" fill="var(--muted)">A</text>
        <text x="${X(16)+6}" y="${Y(0)+14}" font-size="12" font-weight="800" fill="var(--fg)">B(16)</text>
        <text x="${X(16)+6}" y="${Y(12)+4}" font-size="12" font-weight="900" fill="#38bdf8">C(16,12)</text>
        <circle cx="${X(Ap[0]).toFixed(1)}" cy="${Y(Ap[1]).toFixed(1)}" r="4.8" fill="#f59e0b" stroke="#fff" stroke-width="1.4" />

        <!-- Right calculation panel -->
        <rect x="284" y="24" width="222" height="224" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="395" y="48" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">GIẢI PHẪU NẾP GẤP TRUNG TRỰC</text>
        <text x="298" y="76" font-size="12" font-weight="800" fill="var(--fg)">1. Đường chéo AC = √(16²+12²) = 20</text>
        <text x="298" y="98" font-size="12" font-weight="800" fill="var(--fg)">⇒ Nửa đường chéo AM = MC = 10 cm</text>
        <text x="298" y="124" font-size="12" font-weight="800" fill="#f59e0b">2. Đồng dạng △AME ~ △CBA (3–4–5):</text>
        <text x="298" y="146" font-size="12.2" font-weight="850" fill="var(--fg)">ME / 12 = 10 / 16 ⇒ ME = 7.5 cm</text>
        <line x1="298" y1="164" x2="492" y2="164" stroke="var(--border)" />
        <text x="395" y="192" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--muted)">Hình thoi AECF cạnh AE = 12.5 cm</text>
        <text x="395" y="222" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">${stage >= 3 || t >= 0.95 ? '★ EF = 2 × 7.5 = 15 cm!' : 'Kéo gấp 100% để A trùng C!'}</text>
      `;

      el.querySelector('#dv310-info').innerHTML =
        `Độ gập <code>${Math.round(t * 100)}%</code>: Nếp gấp xanh lá <code>EF</code> luôn vuông góc với <code>AC = 20 cm</code> tại trung điểm <code>M</code> ⇒ <b>EF = 15 cm</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      foldIn.value = [0, 45, 80, 100, 100][st] || 0;
      render();
    };
    foldIn.oninput = render;
    el.querySelector('#dv310-100').onclick = () => { foldIn.value = 100; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 310-2: ĐỊNH LÝ HAGA ORIGAMI — GẤP ĐỈNH HÌNH VUÔNG 12×12 CHẠM TRUNG ĐIỂM M
  // ==========================================================================
  regVar('310-2', 'Định Lý Haga Origami Trên Hình Vuông 12×12: Cặp Tam Giác Vàng 3–4–5 & Chu Vi △MAF = 24 cm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tờ giấy hình vuông <code>ABCD</code> cạnh <code>12 cm</code>; <code>M</code> là trung điểm cạnh trên <code>AD</code> (<code>AM = MD = 6</code>).',
    '👣 <b>Bước 1/4:</b> Gấp đỉnh dưới-phải <code>C</code> chạm khít vào <code>M</code> — trên cạnh phải xuất hiện <code>CE = ME = x</code> và <code>DE = 12 − x</code>!',
    '🔎 <b>Bước 2/4:</b> Giải Pythagore <code>6² + (12−x)² = x² ⇒ x = 7.5</code>: tam giác phải <code>△MDE</code> có 3 cạnh <code>(4.5, 6, 7.5) = 1.5×(3,4,5)</code>!',
    '📐 <b>Bước 3/4:</b> Góc vuông giấy tại <code>M</code> truyền tỉ lệ <code>3–4–5</code> sang tam giác trái <code>△MAF</code>: <code>AM = 6 ⇒ AF = 8, MF = 10</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chu vi tam giác <code>△MAF</code> là <b>6 + 8 + 10 = 24 cm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv310b-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv310b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv310b-svg');

    function render() {
      // Square [0..12]x[0..12]: Top y=12: A(0,12), M(6,12), D(12,12); Bottom y=0: B(0,0), C(12,0)
      // E on DC at (12, 7.5) [since DE = 4.5 from top D(12,12) => y = 12 - 4.5 = 7.5, CE = 7.5!]
      // F on AB at (0, 4) [since AF = 8 from top A(0,12) => y = 12 - 8 = 4!]
      // Wait: folded edge from M(6,12) through F(0,4) has length MF = sqrt(6^2+8^2) = 10, continuing 2 cm past F to B'(−1.2, 2.4)!
      // And crease line connects E(12, 7.5) to bottom edge BC at G(2, 0)! Check: C(12,0) reflected across line through (12,7.5)-(2,0):
      // Midpoint of C(12,0) and M(6,12) is (9,6); vector CM = (-6, 12) = 6(-1, 2) => perp line: -(x-9)+2(y-6)=0 => -x+2y=3 => y=(x+3)/2!
      // At x=12 => y=7.5 (E ✓!); at y=0 => x=-3 (so crease hits LEFT edge AB at x=0, y=1.5!!). Let's verify: from (0, 1.5) to C(12,0) vs M(6,12): 0^2+1.5^2? Wait: dist((0,1.5), (12,0)) = sqrt(144+2.25) = sqrt(146.25); dist((0,1.5),(6,12)) = sqrt(36+110.25) = sqrt(146.25)!! YES! B(0,0) isn't even folded — only corner C folds? No, B is at (0,0) below (0,1.5), so B(0,0) also folds across y=(x+3)/2 to B'(-1.2, 2.4) and segment M(6,12)-B'(-1.2,2.4) crosses x=0 at y = 12 - 6*(9.6/7.2) = 12 - 8 = 4 -> F(0, 4)!! 100% EXACT GEOMETRY!
      const ox = 42, oy = 236, sc = 15.5;
      const X = x => ox + x * sc, Y = y => oy - y * sc;

      svg.innerHTML = `
        <rect x="${X(0)}" y="${Y(12)}" width="${12*sc}" height="${12*sc}" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2" />
        ${stage >= 1 ? `
          <!-- Right 3-4-5 triangle MDE -->
          <polygon points="${X(6)},${Y(12)} ${X(12)},${Y(12)} ${X(12)},${Y(7.5)}" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2" />
          <!-- Left 3-4-5 triangle MAF -->
          <polygon points="${X(0)},${Y(12)} ${X(6)},${Y(12)} ${X(0)},${Y(4)}" fill="rgba(16,185,129,0.38)" stroke="#10b981" stroke-width="2.4" />
          <!-- Folded paper flap M - E(12,7.5) - H(0,1.5) - B'(-1.2, 2.4) -->
          <polygon points="${X(6)},${Y(12)} ${X(12)},${Y(7.5)} ${X(0)},${Y(1.5)} ${X(-1.2)},${Y(2.4)}" fill="rgba(250,204,21,0.22)" stroke="#fbbf24" stroke-width="2" />
          <line x1="${X(12)}" y1="${Y(7.5)}" x2="${X(0)}" y2="${Y(1.5)}" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5,3" />
          <text x="${X(12)+5}" y="${Y(7.5)+4}" font-size="12" font-weight="900" fill="#f59e0b">E(DE=4.5)</text>
          <text x="${X(0)-6}" y="${Y(4)+4}" text-anchor="end" font-size="12" font-weight="900" fill="#10b981">F(AF=8)</text>
        ` : ''}
        <circle cx="${X(6)}" cy="${Y(12)}" r="5" fill="#d97706" stroke="#111827" stroke-width="1.5" />
        <text x="${X(6)}" y="${Y(12)-8}" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">M(C' trùng M)</text>
        <text x="${X(0)-5}" y="${Y(12)-6}" font-size="12" font-weight="800" fill="var(--fg)">A</text>
        <text x="${X(12)+5}" y="${Y(12)-6}" font-size="12" font-weight="800" fill="var(--fg)">D</text>
        <text x="${X(12)+5}" y="${Y(0)+12}" font-size="12" font-weight="800" fill="var(--muted)">C</text>

        <rect x="274" y="26" width="232" height="216" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="390" y="50" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fbbf24">ĐỊNH LÝ HAGA THỨ NHẤT</text>
        <text x="288" y="78" font-size="12" font-weight="800" fill="#f59e0b">1. △MDE vuông tại D (MD = 6):</text>
        <text x="288" y="99" font-size="12" font-weight="800" fill="var(--fg)">6² + (12−x)² = x² ⇒ ME = 7.5, DE = 4.5</text>
        <text x="288" y="126" font-size="12" font-weight="800" fill="#10b981">2. ∠EMF = 90° ⇒ △MAF ~ △EDM:</text>
        <text x="288" y="148" font-size="12" font-weight="800" fill="var(--fg)">Tỉ lệ 3 : 4 : 5 với AM = 6 (= 3 × 2)</text>
        <text x="288" y="170" font-size="12.2" font-weight="850" fill="#10b981">⇒ AF = 4 × 2 = 8 cm, MF = 5 × 2 = 10 cm</text>
        <line x1="288" y1="186" x2="492" y2="186" stroke="var(--border)" />
        <text x="390" y="218" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">${stage >= 3 ? '★ Chu vi △MAF = 6+8+10 = 24 cm!' : 'Hai tam giác 3–4–5 kề góc vuông M'}</text>
      `;
      el.querySelector('#dv310b-info').innerHTML =
        `Định lý Haga: Điểm <code>F</code> chia cạnh trái đúng tỉ lệ <code>AF = 2/3 × 12 = 8 cm</code> ⇒ Tam giác xanh lá <code>△MAF</code> có cạnh <code>6 – 8 – 10</code>, chu vi <b>24 cm</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 310-3: TỔNG 7 GÓC NHỌN NGÔI SAO 7 CÁNH BẤT KỲ {7/3} -> BẤT BIẾN 180°
  // ==========================================================================
  regVar('310-3', 'Ngôi Sao 7 Cánh Bất Kỳ {7/3} & Góc Quay Con Rùa 3 × 360° = 1080° ⇒ Tổng 7 Góc = 180°', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ngôi sao nhọn 7 cánh <code>{7/3}</code> nối theo chu trình bước nhảy 3: <code>A₁→A₄→A₇→A₃→A₆→A₂→A₅→A₁</code>.',
    '👣 <b>Bước 1/4:</b> Kéo thử thanh trượt làm <b>méo lệch vị trí 7 đỉnh</b> — từng góc nhọn thay đổi nhưng tổng 7 góc giữ nguyên bất biến!',
    '🔎 <b>Bước 2/4:</b> Theo dõi Con Rùa đi hết 7 cạnh: tại đỉnh thứ <code>i</code> nó quay góc ngoài <code>180° − αᵢ</code>, tổng cộng quay đủ <b>3 vòng tròn = 1080°</b>!',
    '📐 <b>Bước 3/4:</b> Rút ra <code>∑ αᵢ = 7 × 180° − 1080° = 180°</code> (hoặc 7 góc nội tiếp chắn vừa khít 7 cung đơn của đường tròn <code>360° / 2 = 180°</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng 7 góc ở đỉnh ngôi sao <code>{7/3}</code> luôn bằng đúng <b>180°</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv310c-svg" viewBox="0 0 520 266" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌀 Độ méo bất kỳ của 7 đỉnh:</span>
          <input id="dv310c-w" type="range" min="0" max="100" value="0" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="readout-box readout-mono" id="dv310c-info"></div>
      </div>
    `;
    const svg = el.querySelector('#dv310c-svg'), wIn = el.querySelector('#dv310c-w');
    const ORDER = [0, 3, 6, 2, 5, 1, 4];

    function render() {
      const warp = parseInt(wIn.value, 10) / 100;
      const cx = 136, cy = 136, R = 98;
      const offsets = [0, 0.24, -0.18, 0.28, -0.22, 0.19, -0.25];
      const rScale = [1, 0.92, 1.06, 0.88, 1.05, 0.90, 1.03];

      const V = Array.from({ length: 7 }, (_, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 7 + warp * offsets[i];
        const rad = R * (1 + warp * (rScale[i] - 1));
        return [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
      });

      const starPts = ORDER.map(idx => `${V[idx][0].toFixed(1)},${V[idx][1].toFixed(1)}`).join(' ');

      // Compute exact angles at all 7 tips to display live!
      const angles = [];
      for (let k = 0; k < 7; k++) {
        const prev = V[ORDER[(k + 6) % 7]], cur = V[ORDER[k]], next = V[ORDER[(k + 1) % 7]];
        const u = [prev[0] - cur[0], prev[1] - cur[1]], v = [next[0] - cur[0], next[1] - cur[1]];
        const cosA = (u[0]*v[0] + u[1]*v[1]) / (Math.hypot(u[0],u[1]) * Math.hypot(v[0],v[1]));
        angles.push((Math.acos(Math.max(-1, Math.min(1, cosA))) * 180) / Math.PI);
      }
      const sumAng = angles.reduce((a, b) => a + b, 0);

      const vLabels = V.map((pt, i) => `
        <circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#d97706" stroke="#111827" stroke-width="1.3" />
        <text x="${(cx + (pt[0]-cx)*1.16).toFixed(1)}" y="${(cy + (pt[1]-cy)*1.16 + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="850" fill="var(--fg)">A${i+1}</text>
      `).join('');

      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4,3" />
        <polygon points="${starPts}" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2.3" stroke-linejoin="round" />
        ${vLabels}
        <rect x="268" y="24" width="236" height="218" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="386" y="48" text-anchor="middle" font-size="12.5" font-weight="900" fill="#f59e0b">ĐO TRỰC TIẾP 7 GÓC ĐỈNH (ĐỘ)</text>
        <text x="386" y="74" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">${angles.slice(0,4).map(a=>a.toFixed(1)+'°').join(' + ')}</text>
        <text x="386" y="96" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">+ ${angles.slice(4).map(a=>a.toFixed(1)+'°').join(' + ')}</text>
        <line x1="284" y1="112" x2="488" y2="112" stroke="var(--border)" />
        <text x="386" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">Góc quay ngoài Con Rùa: 3 × 360° = 1080°</text>
        <text x="386" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">∑ αᵢ = 7 × 180° − 1080°</text>
        <text x="386" y="194" text-anchor="middle" font-size="16" font-weight="900" fill="#10b981">★ Tổng = ${sumAng.toFixed(1)}° (Luôn 180°!)</text>
        <text x="386" y="222" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--muted)">(Kéo thanh làm méo đỉnh xem tổng vẫn 180.0°!)</text>
      `;

      el.querySelector('#dv310c-info').innerHTML =
        `Độ méo <code>${Math.round(warp * 100)}%</code>: Từng góc đang biến thiên từ <code>${Math.min(...angles).toFixed(1)}°</code> đến <code>${Math.max(...angles).toFixed(1)}°</code>, nhưng tổng 7 góc luôn đứng yên tại <b>${sumAng.toFixed(1)}°</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      wIn.value = [0, 75, 40, 0, 65][st] || 0;
      render();
    };
    wIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 310-4: ĐẾM TAM GIÁC TÙ TRONG ĐA GIÁC ĐỀU 18 ĐỈNH (18 × C(8,2) = 504)
  // ==========================================================================
  regVar('310-4', 'Đa Giác Đều 18 Đỉnh Nội Tiếp (O): Quét Cung Mở < 180° Đếm 18 × C(8, 2) = 504 Tam Giác Tù', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đa giác đều 18 đỉnh nội tiếp đường tròn <code>(O)</code> tạo ra tổng cộng <code>C(18,3) = 816</code> tam giác.',
    '👣 <b>Bước 1/4:</b> Chốt đỉnh đầu tiên của cung ngắn theo chiều kim đồng hồ (ví dụ đỉnh <code>#1</code>, đối diện qua tâm là đỉnh <code>#10</code>).',
    '🔎 <b>Bước 2/4:</b> Cả 3 đỉnh không chứa tâm <code>O</code> ⇔ 2 đỉnh kia nằm trong <b>8 đỉnh màu vàng <code>{#2 .. #9}</code></b> trước đường kính <code>1–10</code>!',
    '📐 <b>Bước 3/4:</b> Với mỗi đỉnh gốc có <code>C(8, 2) = 28</code> tam giác tù (góc ở đỉnh giữa chắn cung <code>&gt; 180°</code> luôn tù)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xoay đỉnh gốc qua đủ 18 đỉnh: <b>18 × 28 = 504 tam giác tù</b> (cùng 144 vuông + 168 nhọn = 816)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv310d-svg" viewBox="0 0 520 266" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Chọn đỉnh gốc đầu cung v₁ = <b id="dv310d-vl" class="readout-mono">#1</b></span>
          <input id="dv310d-v" type="range" min="1" max="18" value="1" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="readout-box readout-mono" id="dv310d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#dv310d-svg'), vIn = el.querySelector('#dv310d-v');

    function render() {
      const root = parseInt(vIn.value, 10) - 1;
      const opp = (root + 9) % 18;
      el.querySelector('#dv310d-vl').textContent = `#${root + 1} (đối diện #${opp + 1})`;

      const cx = 136, cy = 136, R = 96;
      const pts = Array.from({ length: 18 }, (_, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 18;
        return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
      });

      const inPool = new Set();
      for (let d = 1; d <= 8; d++) inPool.add((root + d) % 18);
      const midEx = (root + 3) % 18, endEx = (root + 7) % 18;

      const vDots = pts.map(([x, y], i) => {
        const isRoot = i === root, isOpp = i === opp, pool = inPool.has(i);
        const col = isRoot ? '#10b981' : (isOpp ? '#f43f5e' : (pool ? '#f59e0b' : 'rgba(148,163,184,0.45)'));
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isRoot || pool ? 5 : 3.5}" fill="${col}" stroke="#111827" stroke-width="1.1" />
          <text x="${(cx + (x-cx)*1.16).toFixed(1)}" y="${(cy + (y-cy)*1.16 + 3.5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${pool||isRoot?'var(--fg)':'var(--muted)'}">${i+1}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--border-bright)" stroke-width="1.5" />
        <line x1="${pts[root][0].toFixed(1)}" y1="${pts[root][1].toFixed(1)}" x2="${pts[opp][0].toFixed(1)}" y2="${pts[opp][1].toFixed(1)}" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="5,3" />
        <polygon points="${pts[root][0].toFixed(1)},${pts[root][1].toFixed(1)} ${pts[midEx][0].toFixed(1)},${pts[midEx][1].toFixed(1)} ${pts[endEx][0].toFixed(1)},${pts[endEx][1].toFixed(1)}" fill="rgba(245,158,11,0.30)" stroke="#fbbf24" stroke-width="2.2" />
        <circle cx="${cx}" cy="${cy}" r="3.5" fill="#f43f5e" />
        <text x="${cx - 10}" y="${cy + 4}" text-anchor="end" font-size="11.5" font-weight="800" fill="#f43f5e">O</text>
        ${vDots}

        <rect x="272" y="26" width="232" height="214" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="388" y="50" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">PHÂN HOẠCH 816 TAM GIÁC</text>
        <text x="286" y="78" font-size="12" font-weight="800" fill="#10b981">• Đỉnh gốc xanh lá: 18 cách chọn</text>
        <text x="286" y="100" font-size="12" font-weight="800" fill="#f59e0b">• Chọn 2 đỉnh trong 8 chấm vàng:</text>
        <text x="286" y="122" text-anchor="middle" dx="102" font-size="13" font-weight="900" fill="var(--fg)">C(8, 2) = 28 tam giác / gốc</text>
        <line x1="286" y1="138" x2="490" y2="138" stroke="var(--border)" />
        <text x="388" y="164" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">★ Tù: 18 × 28 = 504</text>
        <text x="388" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#f43f5e">Vuông (chứa đường kính): 9 × 16 = 144</text>
        <text x="388" y="208" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Nhọn (chứa tâm O): 816 − 648 = 168</text>
      `;

      el.querySelector('#dv310d-info').innerHTML =
        `Đỉnh gốc <code>#${root + 1}</code> mở đầu nửa đường tròn chứa 8 đỉnh vàng: mọi cặp chọn từ 8 đỉnh này tạo tam giác không chứa tâm <code>O</code> ⇒ <b>18 × 28 = 504 tam giác tù</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      vIn.value = [1, 1, 3, 7, 1][st] || 1;
      render();
    };
    vIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 311-1 (g8_tournament): ĐỒ THỊ GIẢI CỜ VUA 83 VÁN CÓ 2 NGƯỜI BỎ CUỘC (n = 15)
  // ==========================================================================
  REG.g8_tournament = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv311-svg" viewBox="0 0 520 270" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>♟️ Số kỳ thủ đấu trọn giải m = <b id="dv311-ml" class="readout-mono">12</b></span>
          <input id="dv311-m" type="range" min="10" max="15" value="12" class="ctrl-slider" style="max-width:155px" />
          <button type="button" id="dv311-ab" class="btn btn-amber stepper-btn">Đảo ván A–B (Giữa 2 người ốm)</button>
        </div>
        <div class="readout-box readout-mono" id="dv311-info"></div>
      </div>
    `;
    let abPlayed = false, stage = 0;
    const svg = el.querySelector('#dv311-svg'), mIn = el.querySelector('#dv311-m');

    function render() {
      const m = parseInt(mIn.value, 10);
      const coreEdges = (m * (m - 1)) / 2;
      const extra = abPlayed ? 5 : 6;
      const total = coreEdges + extra;
      const hit = (total === 83);
      el.querySelector('#dv311-ml').textContent = `${m} (Tổng n = ${m + 2})`;

      const cx = 112, cy = 138, R = 78;
      const pts = Array.from({ length: m }, (_, i) => {
        const ang = (i * 2 * Math.PI) / m;
        return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
      });
      let lines = '';
      for (let i = 0; i < m; i++) {
        for (let j = i + 1; j < m; j++) {
          lines += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="rgba(56,189,248,0.22)" stroke-width="1" />`;
        }
      }
      const dots = pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#38bdf8" />`).join('');

      // Two withdrawn players A and B at x = 232
      const ax = 228, ay = 86, bx = 228, by = 190;
      const abLine = abPlayed
        ? `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#10b981" stroke-width="3" />`
        : `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="4,3" />`;
      const sickEdges = `
        <line x1="${ax}" y1="${ay}" x2="${pts[0][0].toFixed(1)}" y2="${pts[0][1].toFixed(1)}" stroke="#f59e0b" stroke-width="1.7" />
        <line x1="${ax}" y1="${ay}" x2="${pts[1][0].toFixed(1)}" y2="${pts[1][1].toFixed(1)}" stroke="#f59e0b" stroke-width="1.7" />
        ${!abPlayed ? `<line x1="${ax}" y1="${ay}" x2="${pts[2][0].toFixed(1)}" y2="${pts[2][1].toFixed(1)}" stroke="#f59e0b" stroke-width="1.7" />` : ''}
        <line x1="${bx}" y1="${by}" x2="${pts[m-1][0].toFixed(1)}" y2="${pts[m-1][1].toFixed(1)}" stroke="#f59e0b" stroke-width="1.7" />
        <line x1="${bx}" y1="${by}" x2="${pts[m-2][0].toFixed(1)}" y2="${pts[m-2][1].toFixed(1)}" stroke="#f59e0b" stroke-width="1.7" />
        ${!abPlayed ? `<line x1="${bx}" y1="${by}" x2="${pts[m-3][0].toFixed(1)}" y2="${pts[m-3][1].toFixed(1)}" stroke="#f59e0b" stroke-width="1.7" />` : ''}
      `;

      svg.innerHTML = `
        <text x="132" y="22" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Lõi Đầy Đủ K_${m} (${coreEdges} ván) + 2 Người Rút Lui</text>
        ${lines}
        ${sickEdges}
        ${abLine}
        ${dots}
        <circle cx="${ax}" cy="${ay}" r="13" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2" />
        <text x="${ax}" y="${ay+4}" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">A(3)</text>
        <circle cx="${bx}" cy="${by}" r="13" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2" />
        <text x="${bx}" y="${by+4}" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">B(3)</text>

        <rect x="272" y="28" width="234" height="216" rx="11" fill="var(--card-alt)" stroke="${hit ? '#10b981' : 'var(--border)'}" stroke-width="${hit ? 2.2 : 1.3}" />
        <text x="389" y="52" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">KẸP SỐ TAM GIÁC C(m, 2)</text>
        <text x="286" y="80" font-size="12" font-weight="800" fill="var(--fg)">• Nội bộ ${m} người khỏe: C(${m},2) = ${coreEdges}</text>
        <text x="286" y="103" font-size="12" font-weight="800" fill="#f59e0b">• A và B ${abPlayed ? 'CÓ gặp nhau: +5 ván' : 'KHÔNG gặp nhau: +6 ván'}</text>
        <text x="389" y="132" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Tổng ván = ${coreEdges} + ${extra} = ${total}</text>
        <line x1="288" y1="148" x2="490" y2="148" stroke="var(--border)" />
        <text x="389" y="176" text-anchor="middle" font-size="13.5" font-weight="900" fill="${hit ? '#10b981' : '#f43f5e'}">
          ${hit ? '★ KHỚP ĐÚNG 83 VÁN ⇒ m = 13!' : `Chưa bằng 83 ván (Cần đúng 83)`}
        </text>
        <text x="389" y="206" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">
          ${hit ? 'Tổng kỳ thủ n = 13 + 2 = 15 ★' : 'Thử m = 13 và bật ván A–B!'}
        </text>
      `;
      el.querySelector('#dv311-info').innerHTML =
        `Với <code>m = ${m}</code> và <code>A–B ${abPlayed ? 'đấu 1 ván (+5)' : 'không đấu (+6)'}</code>: tổng số ván là <b>${total}</b> ${hit ? '— <b>Khớp 83 ván ⇒ n = 15 kỳ thủ!</b>' : ''}`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) { mIn.value = 11; abPlayed = false; }
      else if (st === 1) { mIn.value = 12; abPlayed = false; }
      else if (st === 2) { mIn.value = 13; abPlayed = false; } // 78 + 6 = 84 != 83!
      else { mIn.value = 13; abPlayed = true; }               // 78 + 5 = 83!
      render();
    };
    mIn.oninput = render;
    el.querySelector('#dv311-ab').onclick = () => { abPlayed = !abPlayed; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 311-2: ĐẾM BỘ BA THẮNG VÒNG TRÒN 3-CYCLES TRONG GIẢI 7 NGƯỜI (35 − 27 = 8)
  // ==========================================================================
  regVar('311-2', 'Định Lý Kendall Trên Đồ Thị Giải Đấu 7 Người [5,4,4,3,2,2,1]: 35 − 27 = 8 Vòng Thắng 3', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giải đấu 7 người (<code>C(7,3) = 35</code> bộ ba) có số trận thắng lần lượt là <code>[5, 4, 4, 3, 2, 2, 1]</code>.',
    '👣 <b>Bước 1/4:</b> Mọi bộ 3 người chỉ rơi vào 2 loại: <b>Bắc cầu</b> (có 1 người thắng cả 2) hoặc <b>Vòng tròn</b> (<code>X → Y → Z → X</code>)!',
    '🔎 <b>Bước 2/4:</b> Người thắng <code>w</code> trận đứng đầu đúng <code>C(w, 2)</code> bộ ba Bắc cầu: <code>10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</code> bộ!',
    '📐 <b>Bước 3/4:</b> Lấy tổng không gian mẫu <code>35</code> trừ đi <code>27</code> bộ ba Bắc cầu!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có chính xác <b>35 − 27 = 8 bộ ba thắng vòng tròn</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv311b-svg" viewBox="0 0 520 262" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv311b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv311b-svg');
    const W = [5, 4, 4, 3, 2, 2, 1];

    function render() {
      let rows = '';
      W.forEach((w, i) => {
        const c2 = (w * (w - 1)) / 2;
        const x = 18 + i * 36;
        const h = w * 22;
        rows += `
          <rect x="${x}" y="${178 - h}" width="29" height="${h}" rx="5" fill="rgba(56,189,248,0.34)" stroke="#38bdf8" stroke-width="1.5" />
          <text x="${x + 14.5}" y="195" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">w=${w}</text>
          ${stage >= 2 ? `<text x="${x + 14.5}" y="214" text-anchor="middle" font-size="11.5" font-weight="900" fill="#f59e0b">+${c2}</text>` : ''}
        `;
      });

      svg.innerHTML = `
        <text x="142" y="24" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Điểm Thắng wᵢ &amp; Số Bộ Bắc Cầu C(wᵢ, 2)</text>
        ${rows}
        <text x="142" y="242" text-anchor="middle" font-size="12.5" font-weight="900" fill="#f59e0b">${stage>=2 ? 'Tổng Bắc cầu = 10+6+6+3+1+1+0 = 27' : 'Mỗi wᵢ sinh C(wᵢ, 2) bộ Bắc cầu'}</text>

        <rect x="284" y="24" width="220" height="222" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="394" y="48" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">2 KIỂU TAM GIÁC ĐẤU</text>
        <!-- Transitive vs Cycle mini diagrams -->
        <text x="336" y="74" text-anchor="middle" font-size="11.5" font-weight="850" fill="#f59e0b">Bắc cầu (2-1-0)</text>
        <circle cx="336" cy="92" r="9" fill="#f59e0b" /><circle cx="310" cy="126" r="8" fill="#38bdf8" /><circle cx="362" cy="126" r="8" fill="#64748b" />
        <line x1="330" y1="100" x2="315" y2="118" stroke="#f59e0b" stroke-width="2" />
        <line x1="342" y1="100" x2="357" y2="118" stroke="#f59e0b" stroke-width="2" />
        <line x1="318" y1="126" x2="354" y2="126" stroke="#38bdf8" stroke-width="2" />

        <text x="450" y="74" text-anchor="middle" font-size="11.5" font-weight="850" fill="#10b981">Vòng tròn (1-1-1)</text>
        <circle cx="450" cy="92" r="8.5" fill="#10b981" /><circle cx="424" cy="126" r="8.5" fill="#10b981" /><circle cx="476" cy="126" r="8.5" fill="#10b981" />
        <line x1="444" y1="100" x2="429" y2="118" stroke="#10b981" stroke-width="2.2" />
        <line x1="433" y1="126" x2="467" y2="126" stroke="#10b981" stroke-width="2.2" />
        <line x1="471" y1="118" x2="456" y2="100" stroke="#10b981" stroke-width="2.2" />

        <line x1="298" y1="148" x2="490" y2="148" stroke="var(--border)" />
        <text x="394" y="174" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Tổng C(7, 3) = 35 bộ ba</text>
        <text x="394" y="212" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">${stage>=3 ? '★ 35 − 27 = 8 vòng tròn!' : 'Trừ phần bù Bắc cầu'}</text>
      `;
      el.querySelector('#dv311b-info').innerHTML =
        `Định lý Kendall–Babington Smith: <code>N_vòng = C(7,3) − ∑ C(wᵢ, 2) = 35 − 27 = <b>8 bộ ba</b></code>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 311-3: THUẬT TOÁN CÂY KHUNG NHỎ NHẤT KRUSKAL TRÊN 6 TRẠM AI (MST = 17)
  // ==========================================================================
  regVar('311-3', 'Thuật Toán Cây Khung Nhỏ Nhất Kruskal Nối 6 Trạm AI: Né Chu Trình AB=4 ⇒ Tổng 17 Triệu USD', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mạng 6 trạm AI <code>A..F</code> với 9 tuyến cáp khả thi; cần nối liên thông với chi phí nhỏ nhất.',
    '👣 <b>Bước 1/4:</b> Chọn 3 tuyến rẻ nhất đầu tiên: <b>BC = 2</b>, <b>AC = 3</b> và <b>EF = 3</b> (chưa tạo chu trình nào).',
    '🚫 <b>Bước 2/4:</b> Xét <code>AB = 4</code> — phát hiện A và B đã thông qua <code>A–C–B</code> nên <b>GẠCH ĐỎ LOẠI AB = 4</b> tránh chu trình thừa!',
    '📐 <b>Bước 3/4:</b> Chọn tiếp <b>DE = 4</b> và cầu nối liên cụm <b>CD = 5</b> — đủ <code>6 − 1 = 5</code> cạnh thông suốt cả 6 trạm!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cây khung nhỏ nhất có tổng chi phí <b>2 + 3 + 3 + 4 + 5 = 17 triệu USD</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv311c-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Bước chạy Kruskal: <b id="dv311c-sl" class="readout-mono">0 / 6</b></span>
          <input id="dv311c-s" type="range" min="0" max="6" value="0" class="ctrl-slider" style="max-width:210px" />
          <button type="button" id="dv311c-nxt" class="btn btn-primary stepper-btn">+1 Cạnh Kruskal</button>
        </div>
        <div class="readout-box readout-mono" id="dv311c-info"></div>
      </div>
    `;
    const NODES = [
      { lbl: 'A', x: 56, y: 74 },  { lbl: 'B', x: 56, y: 196 }, { lbl: 'C', x: 162, y: 135 },
      { lbl: 'D', x: 274, y: 135 }, { lbl: 'E', x: 382, y: 74 }, { lbl: 'F', x: 382, y: 196 }
    ];
    // Sorted order up to first 6 edges + 3 remaining
    const EDGES = [
      { u: 1, v: 2, w: 2, status: 'pick', step: 1, name: 'BC=2' },
      { u: 0, v: 2, w: 3, status: 'pick', step: 2, name: 'AC=3' },
      { u: 4, v: 5, w: 3, status: 'pick', step: 3, name: 'EF=3' },
      { u: 0, v: 1, w: 4, status: 'skip', step: 4, name: 'AB=4 (Chu trình!)' },
      { u: 3, v: 4, w: 4, status: 'pick', step: 5, name: 'DE=4' },
      { u: 2, v: 3, w: 5, status: 'pick', step: 6, name: 'CD=5' },
      { u: 1, v: 3, w: 6, status: 'idle', step: 9, name: 'BD=6' },
      { u: 2, v: 4, w: 7, status: 'idle', step: 9, name: 'CE=7' },
      { u: 3, v: 5, w: 8, status: 'idle', step: 9, name: 'DF=8' }
    ];
    const svg = el.querySelector('#dv311c-svg'), sIn = el.querySelector('#dv311c-s');

    function render() {
      const k = parseInt(sIn.value, 10);
      el.querySelector('#dv311c-sl').textContent = `${k} / 6`;

      let cost = 0, edgeSvg = '';
      EDGES.forEach(e => {
        const a = NODES[e.u], b = NODES[e.v];
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const active = e.step <= k;
        let col = 'rgba(148,163,184,0.32)', sw = 1.6, dash = '';
        if (active && e.status === 'pick') { col = '#10b981'; sw = 3.6; cost += e.w; }
        if (active && e.status === 'skip') { col = '#f43f5e'; sw = 2.6; dash = '5,4'; }
        edgeSvg += `
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${col}" stroke-width="${sw}" stroke-dasharray="${dash}" />
          <rect x="${mx - 12}" y="${my - 10}" width="24" height="19" rx="5" fill="var(--card)" stroke="${col}" stroke-width="1.3" />
          <text x="${mx}" y="${my + 4}" text-anchor="middle" font-size="11.5" font-weight="900" fill="${active ? col : 'var(--fg)'}">${e.w}</text>
        `;
      });

      const nodeSvg = NODES.map(n => `
        <circle cx="${n.x}" cy="${n.y}" r="17" fill="var(--card-alt)" stroke="#38bdf8" stroke-width="2.2" />
        <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">${n.lbl}</text>
      `).join('');

      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Cây Khung Nhỏ Nhất Kruskal (6 Trạm → Chọn Đủ 5 Cạnh)</text>
        ${edgeSvg}
        ${nodeSvg}
        <rect x="414" y="42" width="96" height="174" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="462" y="64" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">KRUSKAL</text>
        <text x="462" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="${k>=1?'#10b981':'var(--muted)'}">1. BC = 2 ✓</text>
        <text x="462" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="${k>=2?'#10b981':'var(--muted)'}">2. AC = 3 ✓</text>
        <text x="462" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="${k>=3?'#10b981':'var(--muted)'}">3. EF = 3 ✓</text>
        <text x="462" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="${k>=4?'#f43f5e':'var(--muted)'}">4. AB = 4 ✗</text>
        <text x="462" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="${k>=5?'#10b981':'var(--muted)'}">5. DE = 4 ✓</text>
        <text x="462" y="188" text-anchor="middle" font-size="11.5" font-weight="800" fill="${k>=6?'#10b981':'var(--muted)'}">6. CD = 5 ✓</text>
        <text x="260" y="246" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">Chi phí hiện tại: ${cost} triệu USD ${k===6 ? '★ (TỐI ƯU!)' : ''}</text>
      `;
      el.querySelector('#dv311c-info').innerHTML = k === 4
        ? '<b>Phát hiện chu trình!</b> Cạnh <code>AB = 4</code> nối hai đỉnh đã thông nhau qua <code>A–C–B</code> nên Kruskal tự động bỏ qua!'
        : `Đã xét <code>${k}/6</code> cạnh rẻ nhất | Tổng chi phí cây khung = <b>${cost} triệu USD</b>.`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      sIn.value = [0, 3, 4, 6, 6][st] || 0;
      render();
    };
    sIn.oninput = render;
    el.querySelector('#dv311c-nxt').onclick = () => { const v = parseInt(sIn.value, 10); sIn.value = v < 6 ? v + 1 : 0; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 311-4: ĐỊNH LÝ MANTEL-TURÁN — ĐỒ THỊ HAI PHÍA K_{7,6} ĐẠT MAX 42 CÁP
  // ==========================================================================
  regVar('311-4', 'Định Lý Mantel–Turán Cho 13 Máy Chủ Không Tam Giác: Tối Ưu Đồ Thị Hai Phía K₇,₆ = 42 Cáp', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 13 máy chủ cần nối nhiều cáp nhất mà không có 3 máy nào đôi một nối nhau (cấm tam giác <code>K₃</code>).',
    '👣 <b>Bước 1/4:</b> Chia 13 máy làm 2 phe rời nhau <code>A (a máy)</code> và <code>B (13−a máy)</code>, chỉ nối cáp giữa 2 phe (0 tam giác!).',
    '🔎 <b>Bước 2/4:</b> Thử chia lệch <code>3 vs 10</code> → chỉ được <code>3 × 10 = 30</code> đường cáp.',
    '📐 <b>Bước 3/4:</b> Bất đẳng thức Mantel: với bậc lớn nhất <code>d</code>, tổng số cạnh luôn <code>E ≤ d(13 − d) ≤ ⌊13² / 4⌋</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cân bằng hai phe <b>7 vs 6 (K₇,₆)</b> đạt cực đại <b>7 × 6 = 42 đường cáp</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv311d-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Chia Phe Trái a = <b id="dv311d-al" class="readout-mono">7</b> (Phe Phải = 13 − a)</span>
          <input id="dv311d-a" type="range" min="1" max="12" value="7" class="ctrl-slider" style="max-width:210px" />
        </div>
        <div class="readout-box readout-mono" id="dv311d-info"></div>
      </div>
    `;
    const svg = el.querySelector('#dv311d-svg'), aIn = el.querySelector('#dv311d-a');

    function render() {
      const a = parseInt(aIn.value, 10), b = 13 - a, edges = a * b;
      const opt = (edges === 42);
      el.querySelector('#dv311d-al').textContent = `${a} vs ${b} (${edges} cáp)`;

      const L = Array.from({ length: a }, (_, i) => [56, 36 + ((i + 0.5) / a) * 204]);
      const R = Array.from({ length: b }, (_, j) => [216, 36 + ((j + 0.5) / b) * 204]);

      let lines = '';
      L.forEach(([x1, y1]) => R.forEach(([x2, y2]) => {
        lines += `<line x1="${x1}" y1="${y1.toFixed(1)}" x2="${x2}" y2="${y2.toFixed(1)}" stroke="${opt ? 'rgba(16,185,129,0.34)' : 'rgba(56,189,248,0.28)'}" stroke-width="1.2" />`;
      }));
      const lDots = L.map(([x, y]) => `<circle cx="${x}" cy="${y.toFixed(1)}" r="6" fill="#38bdf8" stroke="#111827" stroke-width="1.2" />`).join('');
      const rDots = R.map(([x, y]) => `<circle cx="${x}" cy="${y.toFixed(1)}" r="6" fill="#f59e0b" stroke="#111827" stroke-width="1.2" />`).join('');

      // Parabola bar chart on right
      let bars = '';
      for (let k = 1; k <= 12; k++) {
        const e = k * (13 - k);
        const bx = 278 + (k - 1) * 18.5;
        const bh = e * 2.8;
        bars += `
          <rect x="${bx}" y="${204 - bh}" width="14" height="${bh}" rx="3"
            fill="${e === 42 ? '#10b981' : 'rgba(56,189,248,0.35)'}"
            stroke="${k === a ? '#d97706' : 'none'}" stroke-width="2" />
          <text x="${bx + 7}" y="220" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">${k}</text>
        `;
      }

      svg.innerHTML = `
        <text x="136" y="22" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Đồ Thị Hai Phía K_${a},${b} (0 Tam Giác)</text>
        ${lines}
        ${lDots}
        ${rDots}
        <text x="390" y="26" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">PARABOL E = a(13 − a) ≤ 42</text>
        ${bars}
        <text x="390" y="246" text-anchor="middle" font-size="14" font-weight="900" fill="${opt ? '#10b981' : '#f59e0b'}">
          ${opt ? '★ ĐỈNH CỰC ĐẠI: 7 × 6 = 42 CÁP!' : `Hiện tại: ${a} × ${b} = ${edges} cáp (< 42)`}
        </text>
      `;
      el.querySelector('#dv311d-info').innerHTML =
        `Định lý Mantel: Mọi đồ thị 13 đỉnh không chứa tam giác đều có số cạnh <code>E ≤ ⌊13² / 4⌋ = 42</code>, đạt dấu bằng tại <b>K₇,₆</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      aIn.value = [4, 5, 3, 7, 7][st] || 7;
      render();
    };
    aIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 409-1 (g9_digitsum): SÀNG PHỄU n + S(n) + S(S(n)) = 2025 -> 4 NGHIỆM
  // ==========================================================================
  REG.g9_digitsum = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv409-svg" viewBox="0 0 520 272" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔎 Soi ứng viên chia hết cho 3: <b id="dv409-nl" class="readout-mono">1989</b></span>
          <input id="dv409-idx" type="range" min="0" max="12" value="1" class="ctrl-slider" style="max-width:210px" />
        </div>
        <div class="readout-box readout-mono" id="dv409-info"></div>
      </div>
    `;
    const CANDS = [1986, 1989, 1992, 1995, 1998, 2001, 2004, 2007, 2010, 2013, 2016, 2019, 2022];
    const digS = n => String(n).split('').reduce((a, c) => a + Number(c), 0);
    let stage = 0;
    const svg = el.querySelector('#dv409-svg'), idxIn = el.querySelector('#dv409-idx');

    function render() {
      const idx = parseInt(idxIn.value, 10);
      const n = CANDS[idx], s1 = digS(n), s2 = digS(s1), tot = n + s1 + s2;
      el.querySelector('#dv409-nl').textContent = `${n} → Tổng = ${tot}`;

      let cells = '';
      CANDS.forEach((v, i) => {
        const t = v + digS(v) + digS(digS(v));
        const hit = (t === 2025);
        const col = i % 5, row = Math.floor(i / 5);
        const x = 18 + col * 98, y = 52 + row * 52;
        const sel = (i === idx);
        cells += `
          <g data-i="${i}" style="cursor:pointer">
            <rect x="${x}" y="${y}" width="90" height="44" rx="8"
              fill="${stage >= 2 && hit ? 'rgba(16,185,129,0.30)' : 'var(--card)'}"
              stroke="${sel ? '#d97706' : (stage >= 2 && hit ? '#10b981' : 'var(--border)')}" stroke-width="${sel ? 2.5 : 1.4}" />
            <text x="${x + 45}" y="${y + 18}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">n = ${v}</text>
            <text x="${x + 45}" y="${y + 35}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${hit ? '#10b981' : 'var(--muted)'}">
              ${stage >= 1 ? `→ ${t} ${hit ? '★' : ''}` : 'n ⋮ 3'}
            </text>
          </g>
        `;
      });

      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">13 Ứng Viên Chia Hết Cho 3 Trong Miền Kẹp [1986 .. 2024]</text>
        <text x="260" y="40" text-anchor="middle" font-size="11.8" font-weight="750" fill="#38bdf8">Bất biến mod 9: n + S(n) + S(S(n)) ≡ 3n ≡ 2025 ≡ 0 (mod 9) ⇒ Bắt buộc n ⋮ 3!</text>
        ${cells}
        <rect x="18" y="212" width="484" height="48" rx="10" fill="var(--card-alt)" stroke="${tot === 2025 ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
        <text x="260" y="241" text-anchor="middle" font-size="13.5" font-weight="900" fill="${tot === 2025 ? '#10b981' : 'var(--fg)'}">
          Giải phẫu n = ${n}: &nbsp; ${n} + ${s1} + ${s2} = ${tot} ${tot === 2025 ? '★ (NGHIỆM CHÍNH XÁC!)' : `(Lệch ${tot - 2025 > 0 ? '+' : ''}${tot - 2025})`}
        </text>
      `;

      el.querySelector('#dv409-info').innerHTML =
        `Nhấp vào từng ô hoặc kéo thanh trượt: Đúng <b>4 nghiệm</b> đạt tổng <code>2025</code> là <b>1989, 1995, 2007, 2013</b>!`;
    }

    svg.onclick = (e) => {
      const g = e.target.closest('[data-i]');
      if (!g) return;
      idxIn.value = g.getAttribute('data-i');
      stage = Math.max(2, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      idxIn.value = [0, 1, 3, 7, 9][st] || 1;
      render();
    };
    idxIn.oninput = () => { stage = Math.max(1, stage); render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 409-2: UKMT IMC 2024 Q25 — ĐỐI XỨNG 25 ƯỚC CỦA 10000 ((100+x)(100−y) = 10000)
  // ==========================================================================
  regVar('409-2', 'Câu 25 UKMT IMC 2024: Đối Xứng 25 Ước Dương Của 10000 Qua Tâm 100 ⇒ 12 Giá Trị x', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xu Vàng cao hơn xu Bạc <code>x%</code>, xu Bạc thấp hơn xu Vàng <code>y%</code> (<code>x, y ∈ ℤ⁺</code>).',
    '👣 <b>Bước 1/4:</b> Nhân hai tỉ số nghịch đảo <code>(1 + x/100)(1 − y/100) = 1</code> đưa về tích nguyên <b>(100 + x)(100 − y) = 10000</b>!',
    '🔎 <b>Bước 2/4:</b> Phân tích <code>10000 = 2⁴ × 5⁴</code> có tất cả <code>(4+1)(4+1) = 25</code> ước dương.',
    '📐 <b>Bước 3/4:</b> Bỏ ước chính giữa <code>100</code> (vì <code>x = y = 0</code> không dương), 24 ước còn lại chia đối xứng 12 ước <code>&lt; 100</code> và 12 ước <code>&gt; 100</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mỗi ước <code>d = 100 − y &lt; 100</code> cho đúng 1 nghiệm ⇒ Có chính xác <b>12 giá trị của x</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv409b-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Chọn ước d = 100 − y (&lt; 100):</span>
          <input id="dv409b-i" type="range" min="0" max="11" value="11" class="ctrl-slider" style="max-width:215px" />
        </div>
        <div class="readout-box readout-mono" id="dv409b-info"></div>
      </div>
    `;
    const DIVS = [1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80];
    const svg = el.querySelector('#dv409b-svg'), iIn = el.querySelector('#dv409b-i');

    function render() {
      const idx = parseInt(iIn.value, 10);
      const d = DIVS[idx], y = 100 - d, x = 10000 / d - 100;

      let pills = '';
      DIVS.forEach((v, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        const px = 20 + col * 81, py = 62 + row * 46;
        const sel = (i === idx);
        pills += `
          <rect x="${px}" y="${py}" width="74" height="38" rx="8"
            fill="${sel ? 'rgba(245,158,11,0.34)' : 'rgba(16,185,129,0.20)'}"
            stroke="${sel ? '#d97706' : '#10b981'}" stroke-width="${sel ? 2.4 : 1.4}" />
          <text x="${px + 37}" y="${py + 16}" text-anchor="middle" font-size="11.5" font-weight="850" fill="var(--muted)">d = ${v}</text>
          <text x="${px + 37}" y="${py + 32}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">x=${10000/v - 100}%</text>
        `;
      });

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">12 Cặp Nghiệm Nguyên Dương Của (100 + x)(100 − y) = 10000</text>
        <text x="260" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">25 ước của 2⁴·5⁴ = [12 ước &lt; 100] + [ước 100 (x=0, loại)] + [12 ước &gt; 100]</text>
        ${pills}
        <rect x="20" y="166" width="480" height="82" rx="11" fill="var(--card-alt)" stroke="#f59e0b" stroke-width="1.8" />
        <text x="260" y="192" text-anchor="middle" font-size="13" font-weight="900" fill="#fbbf24">
          Cặp #${idx + 1}/12 (d = ${d}): Vàng hơn Bạc +${x}% &nbsp;⇄&nbsp; Bạc kém Vàng −${y}%
        </text>
        <text x="260" y="216" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">
          Kiểm chứng: (1 + ${x}/100) × (1 − ${y}/100) = ${(100+x)/100} × ${(100-y)/100} = 1.000 ✓
        </text>
        <text x="260" y="238" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">★ Tổng cộng có đúng (25 − 1) ÷ 2 = 12 giá trị nguyên dương của x!</text>
      `;
      el.querySelector('#dv409b-info').innerHTML =
        `Đang xem <code>d = ${d} ⇒ y = ${y}%, x = ${x}%</code>. Kéo thanh trượt để kiểm tra đủ 12 nghiệm từ <code>x = 25%</code> đến <code>x = 9900%</code>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      iIn.value = [11, 10, 8, 5, 11][st] || 11;
      render();
    };
    iIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 409-3: CHUYÊN SƯ PHẠM 2025 CÂU 5 — pˣ + y⁴ = 64 -> (6, 0, 2) -> TỔNG 8
  // ==========================================================================
  regVar('409-3', 'Đề Chuyên Toán ĐHSP Hà Nội 2025: Sàng Chặn y⁴ ≤ 64 Cho pˣ = 64 − y⁴ ⇒ (x, y, p) = (6, 0, 2)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm số tự nhiên <code>x, y</code> và số nguyên tố <code>p</code> sao cho <code>pˣ + y⁴ = 64</code>.',
    '👣 <b>Bước 1/4:</b> Chặn miền <code>y</code>: vì <code>pˣ ≥ 1</code> nên <code>y⁴ ≤ 63</code>, trong khi <code>3⁴ = 81 &gt; 64</code> ⇒ Chỉ có <b>y ∈ {0, 1, 2}</b>!',
    '🚫 <b>Bước 2/4:</b> Kiểm tra <code>y = 1 ⇒ pˣ = 63 = 3² × 7</code> và <code>y = 2 ⇒ pˣ = 48 = 2⁴ × 3</code> — cả hai đều chứa 2 ước nguyên tố khác nhau (Loại)!',
    '✅ <b>Bước 3/4:</b> Kiểm tra <code>y = 0 ∈ ℕ</code> ⇒ <code>pˣ = 64 = 2⁶</code> ⇒ Số nguyên tố duy nhất là <b>p = 2, x = 6</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nghiệm duy nhất <code>(x, y, p) = (6, 0, 2)</code> ⇒ Tổng <b>x + y + p = 8</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv409c-svg" viewBox="0 0 520 258" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv409c-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv409c-svg');

    function render() {
      const cases = [
        { y: 0, y4: 0,  rem: 64, fac: '2⁶ (1 nguyên tố!)',   ok: true,  ans: 'p = 2, x = 6 ✓' },
        { y: 1, y4: 1,  rem: 63, fac: '3² × 7 (2 nguyên tố)', ok: false, ans: 'Vô nghiệm ✗' },
        { y: 2, y4: 16, rem: 48, fac: '2⁴ × 3 (2 nguyên tố)', ok: false, ans: 'Vô nghiệm ✗' },
        { y: 3, y4: 81, rem: -17,fac: '81 > 64 (Vượt trần)',  ok: false, ans: 'Loại ngay ✗' }
      ];

      const rows = cases.map((c, i) => {
        const y = 54 + i * 48;
        const rev = stage >= 1 && (i === 3 || stage >= 2);
        return `
          <rect x="20" y="${y}" width="480" height="40" rx="8"
            fill="${rev && c.ok ? 'rgba(16,185,129,0.26)' : 'var(--card)'}"
            stroke="${rev ? (c.ok ? '#10b981' : 'rgba(244,63,94,0.5)') : 'var(--border)'}" stroke-width="${rev && c.ok ? 2.2 : 1.2}" />
          <text x="30" y="${y + 25}" font-size="12" font-weight="900" fill="var(--fg)">y = ${c.y} (y⁴ = ${c.y4})</text>
          <text x="142" y="${y + 25}" font-size="11.8" font-weight="800" fill="#38bdf8">64 − y⁴ = ${c.rem}</text>
          <text x="246" y="${y + 25}" font-size="11.4" font-weight="800" fill="${c.ok ? '#10b981' : 'var(--muted)'}">${stage >= 2 || i===3 ? c.fac : '...'}</text>
          <text x="490" y="${y + 25}" text-anchor="end" font-size="11.8" font-weight="900" fill="${c.ok ? '#10b981' : '#f43f5e'}">${stage >= 3 || (stage>=2 && !c.ok) ? c.ans : ''}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="26" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Phân Tích Toàn Bộ Không Gian Thử Của pˣ + y⁴ = 64 (Chuyên Sư Phạm 2025)</text>
        ${rows}
      `;
      el.querySelector('#dv409c-info').innerHTML =
        `Nhớ <code>0 ∈ ℕ</code>: Chỉ duy nhất dòng <code>y = 0</code> cho lũy thừa của một số nguyên tố <code>2⁶ = 64</code> ⇒ <b>x + y + p = 6 + 0 + 2 = 8</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 409-4: ĐỊNH LÝ LEGENDRE v₅(2025!) = 405 + 81 + 16 + 3 = 505 CHỮ SỐ 0
  // ==========================================================================
  regVar('409-4', 'Tháp Lũy Thừa Legendre v₅(2025!) & Công Thức Cơ Số 5: (2025 − 5) / 4 = 505 Chữ Số 0', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Số chữ số 0 tận cùng của <code>2025!</code> bằng số mũ của thừa số 5: <code>v₅(2025!)</code>.',
    '👣 <b>Bước 1/4:</b> Tầng 1 (Bội của <code>5¹ = 5</code>): có <code>⌊2025 / 5⌋ = 405</code> số đóng góp thừa số 5 đầu tiên.',
    '🔎 <b>Bước 2/4:</b> Tầng 2 (Bội của <code>5² = 25</code>): có <code>⌊2025 / 25⌋ = 81</code> số đóng góp thêm thừa số 5 thứ hai.',
    '📐 <b>Bước 3/4:</b> Tầng 3 &amp; 4 (<code>125</code> và <code>625</code>): đóng góp thêm <code>16</code> và <code>3</code> thừa số 5 (dừng vì <code>5⁵ = 3125 &gt; 2025</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng 4 tầng tháp: <b>405 + 81 + 16 + 3 = 505 chữ số 0</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv409d-svg" viewBox="0 0 520 260" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv409d-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv409d-svg');

    function render() {
      const tiers = [
        { p: '5¹ = 5',   q: 405, w: 320, col: '#38bdf8', minSt: 1 },
        { p: '5² = 25',  q: 81,  w: 180, col: '#10b981', minSt: 2 },
        { p: '5³ = 125', q: 16,  w: 96,  col: '#f59e0b', minSt: 3 },
        { p: '5⁴ = 625', q: 3,   w: 52,  col: '#a78bfa', minSt: 3 }
      ];
      const tower = tiers.map((t, i) => {
        const y = 172 - i * 38;
        const on = stage >= t.minSt;
        return `
          <rect x="${190 - t.w / 2}" y="${y}" width="${t.w}" height="31" rx="7"
            fill="${on ? t.col : 'rgba(148,163,184,0.14)'}" fill-opacity="${on ? 0.32 : 1}"
            stroke="${on ? t.col : 'var(--border)'}" stroke-width="1.8" />
          <text x="190" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">
            ⌊2025 / ${t.p.split('= ')[1]}⌋ = ${on ? '+' + t.q : '?'}
          </text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="190" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Tháp Chồng 4 Tầng Thừa Số 5 (Legendre)</text>
        ${tower}
        <text x="190" y="232" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">
          ${stage >= 4 ? '★ Tổng = 405 + 81 + 16 + 3 = 505!' : 'Cộng dồn các tầng lũy thừa của 5'}
        </text>

        <rect x="364" y="36" width="142" height="196" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="435" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#f59e0b">HỆ CƠ SỐ 5</text>
        <text x="435" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">2025 = (31100)₅</text>
        <text x="435" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">S₅ = 3+1+1+0+0 = 5</text>
        <line x1="378" y1="128" x2="492" y2="128" stroke="var(--border)" />
        <text x="435" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">(n − S₅(n)) / (5 − 1)</text>
        <text x="435" y="180" text-anchor="middle" font-size="12.5" font-weight="850" fill="var(--fg)">= (2025 − 5) / 4</text>
        <text x="435" y="210" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">= 505 ★</text>
      `;
      el.querySelector('#dv409d-info').innerHTML =
        `Hai cách giải độc lập (Chia nguyên liên tiếp &amp; Hệ cơ số 5) đều chốt chính xác <b>505 chữ số 0</b> tận cùng!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 410-1 (g9_polyaux): ĐỒ THỊ ĐA THỨC PHỤ P(x) = (x−1)(x−2)(x−3)(x−4) + x -> P(5) = 29
  // ==========================================================================
  REG.g9_polyaux = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv410-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📈 Kéo điểm trên đồ thị (hoặc thanh trượt) khảo sát <b>x = <span id="dv410-xlbl" class="readout-mono">4.00</span></b></span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="dv410-x" type="range" min="80" max="505" step="5" value="400" class="ctrl-slider" style="width:135px;" />
            <button type="button" id="dv410-b5" class="btn btn-primary stepper-btn">★ Tại x = 5 (P=29)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="dv410-info"></div>
      </div>
    `;
    let stage = 0, px = 4.0, dragging = false;
    const svg = el.querySelector('#dv410-svg'), xIn = el.querySelector('#dv410-x');

    function P(x) { return (x - 1) * (x - 2) * (x - 3) * (x - 4) + x; }

    const ox = 52, oy = 232, sx = 72, sy = 6.5;
    const X = x => ox + (x - 0.5) * sx, Y = y => oy - y * sy;

    function render() {
      el.querySelector('#dv410-xlbl').textContent = px.toFixed(2);
      let polyPts = [], linePts = [];
      const maxX = Math.max(px + 0.05, stage >= 3 ? 5.05 : 4.25);
      for (let x = 0.7; x <= maxX; x += 0.05) {
        polyPts.push(`${X(x).toFixed(1)},${Y(P(x)).toFixed(1)}`);
        linePts.push(`${X(x).toFixed(1)},${Y(x).toFixed(1)}`);
      }

      let dots = '';
      [1, 2, 3, 4].forEach(k => {
        dots += `<circle cx="${X(k).toFixed(1)}" cy="${Y(k).toFixed(1)}" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.4" />
                 <text x="${X(k).toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">x=${k}</text>`;
      });

      const py = P(px), qx = py - px;
      svg.innerHTML = `
        <text x="260" y="19" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Đa Thức Phụ Q(x) = P(x) − x = (x−1)(x−2)(x−3)(x−4) — Kéo Điểm Thử Tới x = 5!</text>
        <line x1="${ox}" y1="${oy}" x2="405" y2="${oy}" stroke="var(--border-bright)" stroke-width="1.5" />
        <line x1="${ox}" y1="26" x2="${ox}" y2="${oy}" stroke="var(--border-bright)" stroke-width="1.5" />
        <polyline points="${linePts.join(' ')}" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5,3" />
        ${(stage >= 2 || px > 4.05) ? `<polyline points="${polyPts.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.8" />` : ''}
        ${dots}
        <text x="${X(5).toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">x=5</text>
        <!-- Active Draggable Probe on Curve -->
        <line x1="${X(px).toFixed(1)}" y1="${Y(px).toFixed(1)}" x2="${X(px).toFixed(1)}" y2="${Y(py).toFixed(1)}" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="3,3" />
        <circle cx="${X(px).toFixed(1)}" cy="${Y(px).toFixed(1)}" r="4.5" fill="#f43f5e" />
        <circle class="viz-drag-halo" cx="${X(px).toFixed(1)}" cy="${Y(py).toFixed(1)}" r="12" fill="none" stroke="#10b981" stroke-width="2"/>
        <circle class="viz-drag-handle" cx="${X(px).toFixed(1)}" cy="${Y(py).toFixed(1)}" r="6.5" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <!-- Clean Floating Readout -->
        <text x="414" y="76" font-size="12" font-weight="800" fill="#f43f5e">Đường y = x: ${px.toFixed(2)}</text>
        <text x="414" y="104" font-size="12" font-weight="800" fill="#fbbf24">Q(x) = ${qx.toFixed(2)}</text>
        <text x="414" y="136" font-size="14" font-weight="900" fill="#10b981">P(${px.toFixed(2)}) = ${py.toFixed(2)}</text>
        ${Math.abs(px - 5) < 0.06 ? `<text x="414" y="168" font-size="13.5" font-weight="900" fill="#10b981">🎯 4! + 5 = 29 ★</text>` : ''}
      `;

      el.querySelector('#dv410-info').innerHTML =
        `Tại <b>x = ${px.toFixed(2)}</b>: bẫy tuyến tính cho <code>y = ${px.toFixed(2)}</code>, còn đa thức bậc bốn cộng thêm <b>Q(x) = ${qx.toFixed(2)}</b> ⇒ <b>P(${px.toFixed(2)}) = ${py.toFixed(2)}</b>!`;
    }

    function updateFromPtr(e) {
      const rect = svg.getBoundingClientRect();
      const svgX = ((e.clientX - rect.left) / rect.width) * 520;
      const val = 0.5 + (svgX - ox) / sx;
      px = Math.round(Math.max(0.8, Math.min(5.05, val)) * 20) / 20;
      xIn.value = String(Math.round(px * 100));
      stage = Math.max(stage, 2);
      render();
    }

    svg.addEventListener('pointerdown', (e) => {
      dragging = true;
      svg.setPointerCapture(e.pointerId);
      updateFromPtr(e);
      e.preventDefault();
    });
    svg.addEventListener('pointermove', (e) => { if (dragging) updateFromPtr(e); });
    svg.addEventListener('pointerup', () => { dragging = false; });
    svg.addEventListener('pointercancel', () => { dragging = false; });

    xIn.addEventListener('input', () => { px = +xIn.value / 100; stage = Math.max(stage, 2); render(); });
    el.querySelector('#dv410-b5').addEventListener('click', () => { px = 5.0; xIn.value = '500'; stage = 4; render(); });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      px = [1.0, 2.5, 3.5, 5.0, 5.0][st] || 1.0;
      xIn.value = String(Math.round(px * 100));
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 410-2: ĐA THỨC BẬC BA P(k) = 1/k -> Q(x) = xP(x) − 1 -> P(5) = 0!
  // ==========================================================================
  regVar('410-2', 'Khử Mẫu Q(x) = x·P(x) − 1 & Chốt Điểm Vàng x = 0: Cú Chấn Động P(5) = 0!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đa thức bậc ba <code>P(x)</code> khớp với hyperbol <code>y = 1/x</code> tại 4 điểm <code>x = 1, 2, 3, 4</code>.',
    '👣 <b>Bước 1/4:</b> Quy đồng <code>k·P(k) − 1 = 0</code> → Đặt đa thức bậc bốn <code>Q(x) = x·P(x) − 1 = c(x−1)(x−2)(x−3)(x−4)</code>!',
    '🔎 <b>Bước 2/4:</b> Thay điểm vàng <b>x = 0</b> làm <code>0·P(0)</code> biến mất: <code>Q(0) = −1 = 24c ⇒ c = −1/24</code>!',
    '📐 <b>Bước 3/4:</b> Thay <code>x = 5</code>: <code>Q(5) = (−1/24) × 24 = −1 ⇒ 5·P(5) − 1 = −1</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đường bậc ba cắt thẳng xuống trục hoành tại <b>P(5) = 0</b> (chứ không phải 1/5)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv410b-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv410b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv410b-svg');
    // Explicit P(x) = (1 - (x-1)(x-2)(x-3)(x-4)/24) / x = (-x^3 + 10x^2 - 35x + 50) / 24!
    // Check: P(1) = 24/24 = 1; P(2) = (-8+40-70+50)/24 = 12/24 = 1/2; P(3) = (-27+90-105+50)/24 = 8/24 = 1/3; P(4) = (-64+160-140+50)/24 = 6/24 = 1/4; P(5) = (-125+250-175+50)/24 = 0!!
    const P = x => (-x*x*x + 10*x*x - 35*x + 50) / 24;

    function render() {
      const ox = 38, oy = 212, sx = 46, sy = 135;
      const X = x => ox + (x - 0.5) * sx, Y = y => oy - y * sy;
      let pPts = [], hPts = [];
      for (let x = 0.75; x <= 5.2; x += 0.05) {
        pPts.push(`${X(x).toFixed(1)},${Y(P(x)).toFixed(1)}`);
        hPts.push(`${X(x).toFixed(1)},${Y(1 / x).toFixed(1)}`);
      }
      const dots = [1, 2, 3, 4].map(k =>
        `<circle cx="${X(k).toFixed(1)}" cy="${Y(1/k).toFixed(1)}" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.4" />
         <text x="${X(k).toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${k}</text>`
      ).join('');

      svg.innerHTML = `
        <line x1="${ox}" y1="${oy}" x2="290" y2="${oy}" stroke="var(--border-bright)" stroke-width="1.6" />
        <polyline points="${hPts.join(' ')}" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5,3" />
        ${stage >= 2 ? `<polyline points="${pPts.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.8" />` : ''}
        ${dots}
        ${stage >= 3 ? `
          <circle cx="${X(5).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="6" fill="#10b981" stroke="#d97706" stroke-width="2" />
          <text x="${X(5).toFixed(1)}" y="${Y(0)+22}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">P(5) = 0 ★</text>
          <circle cx="${X(5).toFixed(1)}" cy="${Y(0.2).toFixed(1)}" r="4" fill="#f43f5e" />
          <text x="${X(5)-6}" y="${Y(0.2)-7}" text-anchor="end" font-size="11" font-weight="800" fill="#f43f5e">1/5 (Bẫy!)</text>
        ` : ''}

        <rect x="298" y="24" width="208" height="216" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="402" y="48" text-anchor="middle" font-size="12.2" font-weight="900" fill="#38bdf8">QUY ĐỒNG KHỬ MẪU</text>
        <text x="402" y="74" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">Q(x) = x·P(x) − 1</text>
        <text x="402" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">= c(x−1)(x−2)(x−3)(x−4)</text>
        <text x="402" y="124" text-anchor="middle" font-size="12" font-weight="850" fill="#fbbf24">${stage>=2 ? 'Thay x = 0 ⇒ −1 = 24c ⇒ c = −1/24' : 'Tìm c bằng điểm vàng x = 0!'}</text>
        <line x1="312" y1="142" x2="492" y2="142" stroke="var(--border)" />
        <text x="402" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">5·P(5) − 1 = (−1/24)·24 = −1</text>
        <text x="402" y="206" text-anchor="middle" font-size="15.5" font-weight="900" fill="#10b981">${stage>=3 ? '★ P(5) = 0!' : ''}</text>
      `;
      el.querySelector('#dv410b-info').innerHTML =
        `Đa thức tường minh là <code>P(x) = (−x³ + 10x² − 35x + 50)/24</code>: khớp <code>1, 1/2, 1/3, 1/4</code> rồi chạm đúng trục hoành <b>P(5) = 0</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 410-3: CHU KỲ ĐỒNG DƯ MOD 7 DÃY TRUY HỒI PTNK aₙ = 4aₙ₋₁ − aₙ₋₂ (25 SỐ)
  // ==========================================================================
  regVar('410-3', 'Vòng Đồng Hồ Chu Kỳ 8 Modulo 7 Của Dãy PTNK aₙ = 4aₙ₋₁ − aₙ₋₂ ⇒ 25 Số Chia Hết Cho 7', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dãy truy hồi <code>a₀ = 1, a₁ = 2, aₙ = 4aₙ₋₁ − aₙ₋₂</code> cần xét <code>a₁ .. a₁₀₀</code> theo <code>mod 7</code>.',
    '👣 <b>Bước 1/4:</b> Tính ngay <code>a₂ = 4(2) − 1 = 7 ≡ 0 (mod 7)</code> — số hạng chia hết cho 7 đầu tiên xuất hiện tại <b>n = 2</b>!',
    '🔎 <b>Bước 2/4:</b> Nửa chu kỳ đảo dấu: <code>a₃ ≡ 5 ≡ −2</code>, <code>a₄ ≡ 6 ≡ −1</code> ⇒ <b>aₙ₊₄ ≡ −aₙ (mod 7)</b>!',
    '📐 <b>Bước 3/4:</b> Vòng chu kỳ 8 số dư <code>[2, 0, 5, 6, 5, 0, 2, 1]</code> có đúng 2 điểm bằng <code>0</code> tại <code>n ≡ 2 (mod 4)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ 1 đến 100 có đúng <b>100 ÷ 4 = 25 số hạng</b> chia hết cho 7!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv410c-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv410c-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv410c-svg');
    const RING = [
      { n: 1, r: 2 }, { n: 2, r: 0 }, { n: 3, r: 5 }, { n: 4, r: 6 },
      { n: 5, r: 5 }, { n: 6, r: 0 }, { n: 7, r: 2 }, { n: 8, r: 1 }
    ];

    function render() {
      const cx = 136, cy = 138, R = 86;
      const nodes = RING.map((it, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 8;
        const x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
        const zero = (it.r === 0);
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22"
            fill="${zero && stage >= 1 ? 'rgba(16,185,129,0.36)' : 'var(--card)'}"
            stroke="${zero && stage >= 1 ? '#10b981' : '#38bdf8'}" stroke-width="${zero ? 2.6 : 1.6}" />
          <text x="${x.toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">n≡${it.n}</text>
          <text x="${x.toFixed(1)}" y="${(y + 13).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${zero ? '#10b981' : 'var(--fg)'}">${it.r}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="136" y="22" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Chu Kỳ 8 Của (aₙ mod 7)</text>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--border-bright)" stroke-width="1.8" stroke-dasharray="4,3" />
        ${nodes}

        <rect x="272" y="28" width="232" height="214" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="388" y="52" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">ĐỀ CHUYÊN PTNK ĐHQG TP.HCM</text>
        <text x="286" y="80" font-size="12" font-weight="800" fill="var(--fg)">• aₙ ≡ 4aₙ₋₁ − aₙ₋₂ (mod 7)</text>
        <text x="286" y="104" font-size="12" font-weight="800" fill="#fbbf24">• Nửa chu kỳ: aₙ₊₄ ≡ −aₙ (mod 7)</text>
        <text x="286" y="128" font-size="12" font-weight="800" fill="#10b981">• aₙ ⋮ 7 ⇔ n ∈ {2, 6, 10, ..., 98}</text>
        <line x1="286" y1="146" x2="490" y2="146" stroke="var(--border)" />
        <text x="388" y="176" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Mỗi khối 4 số liên tiếp có đúng 1 nghiệm</text>
        <text x="388" y="214" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">${stage >= 3 ? '★ 100 ÷ 4 = 25 số hạng!' : ''}</text>
      `;
      el.querySelector('#dv410c-info').innerHTML =
        `Trên vòng đồng hồ chu kỳ 8, số dư <code>0 (mod 7)</code> xuất hiện đối xứng tại <code>n ≡ 2</code> và <code>n ≡ 6</code> ⇒ <b>25 số hạng</b> trong 100 số đầu!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 410-4: PHƯƠNG TRÌNH HÀM ĐỐI HỢP f(x) + 2f(12/x) = 3x -> f(3) = 5
  // ==========================================================================
  regVar('410-4', 'Cầu Đối Hợp x ⇄ 12/x Khóa Hệ Phương Trình Hàm f(x) + 2f(12/x) = 3x ⇒ f(3) = 5', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phương trình hàm <code>f(x) + 2f(12/x) = 3x</code> với phép đối hợp tự nghịch đảo <code>g(x) = 12/x</code>.',
    '👣 <b>Bước 1/4:</b> Thay <code>x = 3</code> thu được phương trình <code>(1): f(3) + 2f(4) = 9</code>.',
    '🔎 <b>Bước 2/4:</b> Thay điểm liên hợp <code>x = 12/3 = 4</code> thu được phương trình đóng kín <code>(2): f(4) + 2f(3) = 12</code>!',
    '📐 <b>Bước 3/4:</b> Khử <code>f(4)</code> bằng <code>2×(2) − (1)</code>: <code>3f(3) = 24 − 9 = 15</code> (hàm tổng quát <code>f(x) = 24/x − x</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị cần tìm là <b>f(3) = 5</b> (và <code>f(4) = 2</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv410d-svg" viewBox="0 0 520 256" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv410d-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv410d-svg');

    function render() {
      svg.innerHTML = `
        <text x="260" y="25" text-anchor="middle" font-size="13.4" font-weight="900" fill="var(--fg)">Vòng Khóa Liên Hợp Tự Nghịch Đảo x = 3 ⇄ 12/x = 4</text>
        <rect x="34" y="54" width="166" height="68" rx="12" fill="rgba(56,189,248,0.20)" stroke="#38bdf8" stroke-width="2" />
        <text x="117" y="80" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Thế x = 3 (PT 1)</text>
        <text x="117" y="105" text-anchor="middle" font-size="12.5" font-weight="850" fill="#38bdf8">${stage>=1 ? 'f(3) + 2f(4) = 9' : '12 / 3 → 4'}</text>

        <path d="M 204 72 Q 260 44 316 72" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,3" class="fx-aux-flow" />
        <polygon points="318,73 310,67 311,76" fill="#38bdf8" />
        <text x="260" y="92" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">g(x) = 12/x</text>
        <path d="M 316 104 Q 260 132 204 104" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3" class="fx-aux-flow" />
        <polygon points="202,103 210,109 209,100" fill="#f59e0b" />

        <rect x="320" y="54" width="166" height="68" rx="12" fill="rgba(245,158,11,0.20)" stroke="#f59e0b" stroke-width="2" />
        <text x="403" y="80" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">Thế x = 4 (PT 2)</text>
        <text x="403" y="105" text-anchor="middle" font-size="12.5" font-weight="850" fill="#f59e0b">${stage>=2 ? '2f(3) + f(4) = 12' : '12 / 4 → 3'}</text>

        <line x1="117" y1="122" x2="170" y2="144" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3,2" />
        <line x1="403" y1="122" x2="350" y2="144" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2" />

        <rect x="34" y="144" width="452" height="92" rx="11" fill="var(--card)" stroke="${stage>=3?'#10b981':'var(--border)'}" stroke-width="${stage>=4?2.2:1.8}" />
        <text x="260" y="172" text-anchor="middle" font-size="12.6" font-weight="850" fill="var(--fg)">
          ${stage >= 2 ? 'Khử f(4):  2 × [2f(3) + f(4)] − [f(3) + 2f(4)] = 2(12) − 9 = 15' : 'Thay cặp liên hợp (3, 4) để đóng kín hệ 2 ẩn (f(3), f(4))!'}
        </text>
        <text x="260" y="204" text-anchor="middle" font-size="15.2" font-weight="900" fill="#10b981">
          ${stage >= 3 ? '★ 3·f(3) = 15  ⇒  f(3) = 5  (và f(4) = 2)!' : ''}
        </text>
        <text x="260" y="226" text-anchor="middle" font-size="11.8" font-weight="750" fill="var(--muted)">Hàm nghiệm tổng quát duy nhất: f(x) = 24/x − x</text>
      `;
      el.querySelector('#dv410d-info').innerHTML =
        `Nhờ tính chất <code>12 / (12 / x) = x</code>, chỉ cần 2 phép thế <code>x = 3</code> và <code>x = 4</code> là tìm ra ngay <b>f(3) = 5</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 411-1 (g9_scheduling): BIỂU ĐỒ GANTT LẬP LỊCH PHÒNG LAB AI (4 CA TỐI ƯU)
  // ==========================================================================
  REG.g9_scheduling = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv411-svg" viewBox="0 0 520 278" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary stepper-btn" data-s="eft">✅ Kết thúc sớm nhất (4 ca ★)</button>
            <button type="button" class="btn btn-rose stepper-btn" data-s="est">❌ Bẫy Bắt đầu sớm nhất (2 ca)</button>
            <button type="button" class="btn btn-amber stepper-btn" data-s="pins">📌 Hiện 4 đinh ghim đối ngẫu</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="dv411-info"></div>
      </div>
    `;
    const IVS = [
      { id: 'A', s: 8,  e: 14 }, { id: 'B', s: 9,  e: 11 },
      { id: 'C', s: 10, e: 13 }, { id: 'D', s: 11, e: 13 },
      { id: 'E', s: 12, e: 16 }, { id: 'F', s: 13, e: 15 },
      { id: 'G', s: 15, e: 17 }, { id: 'H', s: 16, e: 18 }
    ];
    let strat = 'none', showPins = false;
    const svg = el.querySelector('#dv411-svg');

    function render() {
      const ox = 56, w = 434;
      const X = t => ox + ((t - 8) / 10) * w;

      const pickSet = strat === 'eft' ? new Set(['B', 'D', 'F', 'G']) : (strat === 'est' ? new Set(['A', 'G']) : new Set());

      let grid = '';
      for (let t = 8; t <= 18; t++) {
        grid += `
          <line x1="${X(t).toFixed(1)}" y1="36" x2="${X(t).toFixed(1)}" y2="232" stroke="rgba(148,163,184,0.22)" />
          <text x="${X(t).toFixed(1)}" y="248" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">${t}h</text>
        `;
      }

      const bars = IVS.map((iv, i) => {
        const y = 40 + i * 23.5;
        const on = pickSet.has(iv.id);
        const col = strat === 'est' && on ? '#f43f5e' : (on ? '#10b981' : '#38bdf8');
        return `
          <text x="16" y="${y + 14}" font-size="12" font-weight="850" fill="${on ? col : 'var(--muted)'}">${iv.id}</text>
          <rect x="${X(iv.s).toFixed(1)}" y="${y}" width="${(X(iv.e) - X(iv.s)).toFixed(1)}" height="18" rx="5"
            fill="${on ? col : 'rgba(56,189,248,0.18)'}" fill-opacity="${on ? 0.42 : 1}"
            stroke="${col}" stroke-width="${on ? 2.2 : 1.2}" />
          <text x="${((X(iv.s) + X(iv.e)) / 2).toFixed(1)}" y="${y + 13}" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fg)">[${iv.s}, ${iv.e})</text>
        `;
      }).join('');

      const pinsSvg = showPins ? [10.5, 12.5, 14.5, 16.5].map(pt => `
        <line x1="${X(pt).toFixed(1)}" y1="32" x2="${X(pt).toFixed(1)}" y2="234" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4,3" />
        <circle cx="${X(pt).toFixed(1)}" cy="32" r="4" fill="#fbbf24" />
      `).join('') : '';

      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">Lập Lịch Phòng Lab AI (8h – 18h): Tham Lam Theo Giờ Trả Phòng Sớm Nhất</text>
        ${grid}
        ${bars}
        ${pinsSvg}
        <text x="260" y="268" text-anchor="middle" font-size="13" font-weight="900" fill="${strat === 'est' ? '#f43f5e' : '#10b981'}">
          ${strat === 'eft' ? '★ Tối ưu: B[9,11) → D[11,13) → F[13,15) → G[15,17) = 4 nhóm!' : (strat === 'est' ? '✗ Bẫy chọn A[8,14) sớm nhất làm kẹt phòng: chỉ được 2 nhóm!' : '8 phiếu đăng ký chồng lấn trên trục thời gian')}
        </text>
      `;

      el.querySelector('#dv411-info').innerHTML = showPins
        ? '<b>Chứng minh đối ngẫu:</b> 4 đường đinh ghim vàng <code>10.5h, 12.5h, 14.5h, 16.5h</code> đâm xuyên qua tất cả 8 ca ⇒ Không thể tồn tại 5 ca rời nhau!'
        : 'Luôn sắp xếp theo <b>thời điểm kết thúc tăng dần</b>: <code>B → D → F → G</code> đạt cực đại <b>4 nhóm</b>!';
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st === 0) { strat = 'none'; showPins = false; }
      else if (st === 1) { strat = 'est'; showPins = false; }
      else if (st === 2) { strat = 'eft'; showPins = false; }
      else { strat = 'eft'; showPins = true; }
      render();
    };
    el.querySelectorAll('[data-s]').forEach(b => {
      b.onclick = () => {
        const s = b.getAttribute('data-s');
        if (s === 'pins') { strat = 'eft'; showPins = !showPins; }
        else { strat = s; showPins = false; }
        render();
      };
    });
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 411-2: CÂY MÃ HÓA HUFFMAN HÀN 5 ĐOẠN CÁP [3, 4, 5, 6, 9] -> 61 USD
  // ==========================================================================
  regVar('411-2', 'Cây Nhị Phân Huffman Hàn 5 Cuộn Cáp [3, 4, 5, 6, 9]: 7 + 11 + 16 + 27 = 61 USD vs Bẫy 64 USD', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 5 cuộn cáp <code>{3, 4, 5, 6, 9}</code>; chi phí mỗi lần hàn 2 cuộn bằng tổng độ dài 2 cuộn đó.',
    '👣 <b>Bước 1/4:</b> Hàn 2 cuộn ngắn nhất <code>3 + 4 = 7</code> (tốn <b>7$</b>) → Đống cáp còn <code>{5, 6, 7, 9}</code>!',
    '🔎 <b>Bước 2/4:</b> Trong <code>{5, 6, 7, 9}</code>, hai cuộn ngắn nhất là <b>5 và 6</b> (không phải 7+5!) → Hàn <code>5 + 6 = 11</code> (tốn <b>11$</b>)!',
    '📐 <b>Bước 3/4:</b> Trong <code>{7, 9, 11}</code> hàn <code>7 + 9 = 16</code> (tốn <b>16$</b>), rồi hàn nốt <code>11 + 16 = 27</code> (tốn <b>27$</b>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cây Huffman cân bằng đạt tổng chi phí nhỏ nhất <b>7 + 11 + 16 + 27 = 61 đô-la</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv411b-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv411b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv411b-svg');

    function node(x, y, txt, sub, active, col) {
      return `
        <rect x="${x - 28}" y="${y - 16}" width="56" height="32" rx="8"
          fill="${active ? col : 'var(--card)'}" fill-opacity="${active ? 0.30 : 1}"
          stroke="${active ? col : 'var(--border)'}" stroke-width="${active ? 2.2 : 1.2}" />
        <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${txt}</text>
        ${sub && active ? `<text x="${x}" y="${y - 21}" text-anchor="middle" font-size="11" font-weight="850" fill="${col}">${sub}</text>` : ''}
      `;
    }

    function render() {
      // Leaves: 3(60,218), 4(135,218), 9(225,162), 5(320,218), 6(400,218)
      // Merges: 7(98,162) [st>=1], 11(360,162) [st>=2], 16(162,102) [st>=3], 27(260,46) [st>=3]
      svg.innerHTML = `
        <!-- Tree Edges -->
        <line x1="60" y1="202" x2="98" y2="178" stroke="${stage>=1?'#38bdf8':'var(--border)'}" stroke-width="2" />
        <line x1="135" y1="202" x2="98" y2="178" stroke="${stage>=1?'#38bdf8':'var(--border)'}" stroke-width="2" />
        <line x1="320" y1="202" x2="360" y2="178" stroke="${stage>=2?'#f59e0b':'var(--border)'}" stroke-width="2" />
        <line x1="400" y1="202" x2="360" y2="178" stroke="${stage>=2?'#f59e0b':'var(--border)'}" stroke-width="2" />
        <line x1="98" y1="146" x2="162" y2="118" stroke="${stage>=3?'#a78bfa':'var(--border)'}" stroke-width="2" />
        <line x1="225" y1="146" x2="162" y2="118" stroke="${stage>=3?'#a78bfa':'var(--border)'}" stroke-width="2" />
        <line x1="162" y1="86" x2="260" y2="62" stroke="${stage>=3?'#10b981':'var(--border)'}" stroke-width="2.4" />
        <line x1="360" y1="146" x2="260" y2="62" stroke="${stage>=3?'#10b981':'var(--border)'}" stroke-width="2.4" />

        ${node(60,  218, '3 m', '', true, '#64748b')}
        ${node(135, 218, '4 m', '', true, '#64748b')}
        ${node(225, 162, '9 m', '', true, '#64748b')}
        ${node(320, 218, '5 m', '', true, '#64748b')}
        ${node(400, 218, '6 m', '', true, '#64748b')}

        ${node(98,  162, '7 m',  '+7$',  stage >= 1, '#38bdf8')}
        ${node(360, 162, '11 m', '+11$', stage >= 2, '#f59e0b')}
        ${node(162, 102, '16 m', '+16$', stage >= 3, '#a78bfa')}
        ${node(260, 46,  '27 m', '+27$', stage >= 3, '#10b981')}

        <text x="260" y="254" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
          ${stage >= 3 ? '★ Tổng Huffman = 7 + 11 + 16 + 27 = 61 USD (Nối đuôi tuần tự tốn 64 USD ✗)' : 'Luôn hàn 2 cuộn ngắn nhất đang có trong tập hợp!'}
        </text>
      `;
      el.querySelector('#dv411b-info').innerHTML =
        `Độ sâu các lá trên cây Huffman là <code>(3,3,2,2,2)</code> ⇒ Tổng chi phí = <code>3×3 + 4×3 + 5×2 + 6×2 + 9×2 = <b>61 đô-la</b></code>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 411-3: ĐỔI TIỀN QUY HOẠCH ĐỘNG {1, 6, 10} CHO 28 ĐỒNG (DP 4 XU VS GREEDY 5 XU)
  // ==========================================================================
  regVar('411-3', 'Phản Ví Dụ Tham Lam vs Quy Hoạch Động Hệ Xu {1, 6, 10}: 28 = 10 + 6 + 6 + 6 (4 Xu ★)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trả đúng <code>28 đồng</code> từ các mệnh giá <code>{1, 6, 10}</code> với ít đồng xu nhất.',
    '🚫 <b>Bước 1/4:</b> Bẫy Tham lam bốc đồng 10 tối đa: <code>10 + 10 + 6 + 1 + 1 = 28</code> tốn tới <b>5 đồng xu</b>!',
    '🔎 <b>Bước 2/4:</b> Lấp bảng Quy hoạch động <code>dp[x]</code>: phát hiện <code>dp[18] = 3</code> (<code>6+6+6</code>) và <code>dp[22] = 3</code> (<code>10+6+6</code>)!',
    '📐 <b>Bước 3/4:</b> Tại <code>x = 28</code>: <code>dp[28] = 1 + min(dp[27], dp[22], dp[18]) = 1 + 3 = 4</code> đồng xu!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phương án tối ưu gồm <b>4 đồng xu</b> (<code>10 + 6 + 6 + 6 = 28</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv411c-svg" viewBox="0 0 520 258" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="dv411c-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#dv411c-svg');
    // Compute exact dp[0..28]
    const DP = Array(29).fill(99);
    DP[0] = 0;
    for (let x = 1; x <= 28; x++) {
      for (const c of [1, 6, 10]) if (x >= c) DP[x] = Math.min(DP[x], DP[x - c] + 1);
    }

    function drawCoins(x0, y, arr, col) {
      return arr.map((v, i) => window.SVG_SPRITES.coin3D(x0 + i * 44, y, 17.5, {
        color: col,
        rim: col === '#10b981' ? '#a7f3d0' : '#fecdd3',
        text: String(v)
      })).join('');
    }

    function render() {
      const keys = [0, 6, 10, 12, 16, 18, 20, 22, 24, 28];
      const strip = keys.map((k, i) => {
        const x = 18 + i * 49;
        const hi = (k === 18 || k === 22 || k === 28) && stage >= 2;
        return `
          <rect x="${x}" y="182" width="44" height="48" rx="7"
            fill="${k===28 && stage>=3 ? 'rgba(16,185,129,0.34)' : (hi ? 'rgba(56,189,248,0.22)' : 'var(--card)')}"
            stroke="${k===28 && stage>=3 ? '#10b981' : (hi ? '#38bdf8' : 'var(--border)')}" stroke-width="1.6" />
          <text x="${x + 22}" y="199" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--muted)">x=${k}</text>
          <text x="${x + 22}" y="220" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${stage >= 2 ? DP[k] : '?'}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">So Sánh Trực Tiếp: Tham Lam Cục Bộ (5 Xu) vs Quy Hoạch Động (4 Xu)</text>

        <rect x="20" y="42" width="232" height="106" rx="11" fill="rgba(244,63,94,0.10)" stroke="rgba(244,63,94,0.45)" />
        <text x="136" y="64" text-anchor="middle" font-size="12.2" font-weight="900" fill="#f43f5e">❌ THAM LAM: 5 ĐỒNG XU</text>
        ${stage >= 1 ? drawCoins(48, 104, [10, 10, 6, 1, 1], '#f43f5e') : ''}

        <rect x="268" y="42" width="232" height="106" rx="11" fill="rgba(16,185,129,0.12)" stroke="${stage>=3?'#10b981':'var(--border)'}" stroke-width="2" />
        <text x="384" y="64" text-anchor="middle" font-size="12.2" font-weight="900" fill="#10b981">★ QUY HOẠCH ĐỘNG: 4 ĐỒNG XU</text>
        ${stage >= 3 ? drawCoins(318, 104, [10, 6, 6, 6], '#10b981') : `<text x="384" y="108" text-anchor="middle" font-size="12" font-weight="750" fill="var(--muted)">Mở ở Bước 3/4 →</text>`}

        <text x="260" y="172" text-anchor="middle" font-size="12" font-weight="850" fill="#38bdf8">Trích bảng trạng thái Quy hoạch động dp[x] = 1 + min(dp[x−1], dp[x−6], dp[x−10]):</text>
        ${strip}
      `;
      el.querySelector('#dv411c-info').innerHTML =
        `Bốc hai đồng 10 ép phần dư <code>8 = 6+1+1</code> bị lẻ; nhường lại một đồng 10 tạo phần dư <code>18 = 6+6+6</code> vừa khít <b>4 đồng xu</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 411-4: QUA CẦU ĐÊM VỚI 1 ĐÈN PIN (1, 2, 5, 10 PHÚT) -> KỶ LỤC 17 PHÚT!
  // ==========================================================================
  regVar('411-4', 'Mô Phỏng 5 Chặng Qua Cầu Đêm (1, 2, 5, 10 Phút): Ghép Cặp Chậm Nhất (5, 10) Đạt 17 Phút ★', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bốn người <code>(1p, 2p, 5p, 10p)</code> và 1 đèn pin ở Bờ Trái. Nếu người 1p dẫn từng người sẽ tốn <code>19 phút</code>!',
    '👣 <b>Bước 1/4:</b> Chặng 1 &amp; 2 — Cử <code>(1, 2)</code> sang trước (<code>+2p</code>), cho <code>1</code> cầm đèn chạy về (<code>+1p</code>), để <b>người 2p chốt sẵn ở Bờ Phải</b>!',
    '🔎 <b>Bước 2/4:</b> Chặng 3 đột phá — Cho hai người chậm nhất <b>(5, 10) đi cùng nhau</b> sang bờ (chỉ tốn <code>+10p</code>, giấu trọn 5p vào trong 10p)!',
    '📐 <b>Bước 3/4:</b> Chặng 4 — Người <code>2p</code> đang đợi sẵn ở Bờ Phải cầm đèn chạy về đón người <code>1p</code> (<code>+2p</code>, tránh bắt 5 hay 10 quay về)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chặng 5 — <code>(1, 2)</code> cùng sang lần cuối (<code>+2p</code>) ⇒ Tổng thời gian ngắn nhất <b>2+1+10+2+2 = 17 phút</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="dv411d-svg" viewBox="0 0 520 266" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔦 Chặng qua cầu: <b id="dv411d-sl" class="readout-mono">0 / 5</b></span>
          <input id="dv411d-s" type="range" min="0" max="5" value="0" class="ctrl-slider" style="max-width:200px" />
          <button type="button" id="dv411d-nxt" class="btn btn-primary stepper-btn">+1 Chặng đèn pin</button>
        </div>
        <div class="readout-box readout-mono" id="dv411d-info"></div>
      </div>
    `;
    const STEPS = [
      { L: [1, 2, 5, 10], R: [],           torch: 'L', t: 0,  desc: 'Ban đầu: Cả 4 người & đèn pin ở Bờ Trái' },
      { L: [5, 10],       R: [1, 2],       torch: 'R', t: 2,  desc: 'Chặng 1 (→ +2p): (1, 2) cùng qua cầu' },
      { L: [1, 5, 10],    R: [2],          torch: 'L', t: 3,  desc: 'Chặng 2 (← +1p): 1 cầm đèn về, ĐỂ 2 TRỰC Ở BỜ PHẢI!' },
      { L: [1],           R: [2, 5, 10],   torch: 'R', t: 13, desc: 'Chặng 3 (→ +10p): (5, 10) ĐI CÙNG NHAU qua cầu ★' },
      { L: [1, 2],        R: [5, 10],      torch: 'L', t: 15, desc: 'Chặng 4 (← +2p): 2 cầm đèn quay về đón 1' },
      { L: [],            R: [1, 2, 5, 10],torch: 'R', t: 17, desc: 'Chặng 5 (→ +2p): (1, 2) qua cầu — HOÀN TẤT 17 PHÚT!' }
    ];
    const svg = el.querySelector('#dv411d-svg'), sIn = el.querySelector('#dv411d-s');

    function drawBank(x, arr, hasTorch, title, isRight) {
      const S = window.SVG_SPRITES;
      const roleMap = { 1: 'sprinter', 2: 'student', 5: 'adult', 10: 'elder' };
      const colMap = { 1: '#10b981', 2: '#38bdf8', 5: '#f59e0b', 10: '#a855f7' };
      const people = arr.map((v, i) => {
        const px = x + 36 + (i % 2) * 72;
        const py = 104 + Math.floor(i / 2) * 52;
        return `
          ${S.person(px, py, { role: roleMap[v] || 'student', scale: 0.96, dir: isRight ? -1 : 1, color: colMap[v] })}
          <rect x="${px - 15}" y="${py + 3}" width="30" height="14" rx="5" fill="${v >= 5 ? 'rgba(245,158,11,0.28)' : 'rgba(16,185,129,0.28)'}" stroke="${colMap[v]}" stroke-width="1" />
          <text x="${px}" y="${py + 13.5}" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">${v}p</text>
        `;
      }).join('');
      return `
        <rect x="${x}" y="36" width="146" height="140" rx="11" fill="var(--card-alt)" stroke="var(--border-bright)" />
        <text x="${x + 73}" y="53" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">${title} ${hasTorch ? '🔦' : ''}</text>
        ${people}
      `;
    }

    function render() {
      const k = parseInt(sIn.value, 10);
      const cur = STEPS[k];
      el.querySelector('#dv411d-sl').textContent = `${k} / 5 (T = ${cur.t} phút)`;

      const S = window.SVG_SPRITES;
      let planks = '';
      for (let px = 178; px <= 336; px += 14) {
        planks += `<rect x="${px}" y="102" width="10" height="7" rx="1.5" fill="url(#sg-wood)" stroke="#d97706" stroke-width="0.8" />`;
      }
      const beamCone = cur.torch === 'L'
        ? `<polygon points="169,86 300,58 300,118" fill="url(#sg-headlight)" class="fx-beacon-glow" />
           <rect x="158" y="83" width="12" height="6.5" rx="2" fill="url(#sg-brass)" stroke="#d97706" stroke-width="0.9" />`
        : `<polygon points="351,86 220,58 220,118" fill="url(#sg-headlight-l)" class="fx-beacon-glow" />
           <rect x="350" y="83" width="12" height="6.5" rx="2" fill="url(#sg-brass)" stroke="#d97706" stroke-width="0.9" />`;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Mô Phỏng Lịch Trình Qua Cầu Đêm Tối Ưu: t₁ + 2t₂ + t₄ = 1 + 4 + 10 + 2 = 17 Phút</text>
        <!-- Crescent Moon & Starry Night Backdrop over River -->
        <path d="M 294 42 A 8 8 0 1 0 306 52 A 6.5 6.5 0 1 1 294 42 Z" fill="#d97706" opacity="0.85" />
        <circle cx="212" cy="45" r="1.2" fill="#e2e8f0" opacity="0.8" />
        <circle cx="242" cy="39" r="1.0" fill="#d97706" opacity="0.7" />
        <circle cx="324" cy="46" r="1.1" fill="#e2e8f0" opacity="0.7" />
        ${drawBank(18, cur.L, cur.torch === 'L', 'BỜ XUẤT PHÁT', false)}
        <!-- Flowing Night River & Wooden Suspension Bridge + Flashlight Beam -->
        ${S.river(172, 122, 176, 26)}
        ${beamCone}
        <line x1="170" y1="68" x2="170" y2="108" stroke="#64748b" stroke-width="3" />
        <line x1="350" y1="68" x2="350" y2="108" stroke="#64748b" stroke-width="3" />
        <path d="M 170 70 Q 260 98 350 70" fill="none" stroke="#94a3b8" stroke-width="1.9" />
        <line x1="206" y1="79" x2="206" y2="102" stroke="#64748b" stroke-width="1.1" />
        <line x1="260" y1="84" x2="260" y2="102" stroke="#64748b" stroke-width="1.1" />
        <line x1="314" y1="79" x2="314" y2="102" stroke="#64748b" stroke-width="1.1" />
        ${planks}
        <text x="260" y="61" text-anchor="middle" font-size="11.2" font-weight="900" fill="#38bdf8">Cầu Treo (Tối đa 2 người)</text>
        <text x="260" y="169" text-anchor="middle" font-size="14" font-weight="900" fill="#fbbf24">⏱ Đồng hồ: ${cur.t} phút</text>
        ${drawBank(356, cur.R, cur.torch === 'R', 'BỜ ĐÍCH', true)}

        <rect x="18" y="186" width="484" height="68" rx="10" fill="var(--card-alt)" stroke="${k===5?'#10b981':'var(--border)'}" stroke-width="1.8" />
        <text x="260" y="210" text-anchor="middle" font-size="12.8" font-weight="900" fill="${k===5?'#10b981':'#fbbf24'}">${cur.desc}</text>
        <text x="260" y="236" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--muted)">
          So sánh công thức DP: min(2t₁+t₃+t₄ = 19p,  2t₂+t₁+t₄+t₂ = 2+1+10+2+2 = 17p ★)
        </text>
      `;
      el.querySelector('#dv411d-info').innerHTML =
        `<b>${cur.desc}</b> | Tổng thời gian lũy kế: <b>${cur.t} / 17 phút</b> (nhanh hơn 2 phút so với bẫy 19 phút!).`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      sIn.value = [0, 2, 3, 4, 5][st] || 0;
      render();
    };
    sIn.oninput = render;
    el.querySelector('#dv411d-nxt').onclick = () => { const v = parseInt(sIn.value, 10); sIn.value = v < 5 ? v + 1 : 0; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });
})();
