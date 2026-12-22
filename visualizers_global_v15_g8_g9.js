/* ==========================================================================
   V15 — 32 INTERACTIVE 5-STAGE SVG STUDIOS FOR GRADES 8 & 9 GLOBAL ARCHETYPES
   Covers:
   • 313-1..4 (Tournament ≥3 Kings, 2025 Nearest-Neighbor Balloons 1 Dry, Red-Blue Uncrossing 0, Max-Cut 2 Rooms ≤1)
   • 314-1..4 (Soccer Ball C60 20 White Hexagons, Planar Graph 3V-6=30, Moser Circle n=6 -> 31, Truncated Cube 74)
   • 315-1..4 (IMO 1959 ƯCLN(21n+4,14n+3)=1, Max ƯCLN(n²+4,(n+1)²+4)=17, ƯCLN(2^30-1,2^18-1)=63, Fibonacci 89×55 -> 10 Squares)
   • 316-1..4 (BST Insert Depth Sum=12, Pre+In->Postorder 452631, Mod-3 Binary DFA k=0, Trap DFA "11" Reject=43)
   • 413-1..4 (Lam Sơn Ellipse 5(x²+xy+y²)=7(x+2y) -> 3, d|3n² Square d=432, Phan Bội Châu Cubic -> 2, Cubic Squeeze -> 2)
   • 414-1..4 (Zeckendorf 100=89+8+3 -> 18, Grid Diagonal 24×18 -> 36, Sylvester Egyptian M=1806, Odd Divisors S(64)=1366)
   • 415-1..4 (Pompeiu-Ptolemy MA=5+8=13, Orthogonal Chords 4R²=125, Radical Center PF=12, Cyclic CHOD HC/HD=4/9)
   • 416-1..4 (Hamming(7,4) Syndrome=5 Data=13, Hamming(15,11) k=11, Binary Code A(5,3)=4, 2D Parity Rectangles=36)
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

  // ==========================================================================
  // 313-1..4: VÒNG TRÒN NGA & BAMO — NGUYÊN LÝ CỰC HẠN & ĐƠN BIẾN THUẬT TOÁN
  // ==========================================================================
  ECAP.g8_extremalking = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giải đấu vòng tròn <code>10</code> kỳ thủ không hòa, không có "Độc Cô Cầu Bại" thắng cả 9 người. Hỏi ít nhất bao nhiêu <b>Vua</b> (vươn tới mọi người ≤ 2 bước)?',
    '👣 <b>Bước 1/4:</b> Chọn <code>A</code> thắng nhiều nhất (<code>deg⁺(A) = max</code>): nếu ai ở tập thắng <code>A</code> (<code>L<sub>A</sub></code>) mà thắng luôn cả <code>W<sub>A</sub></code> thì người đó thắng nhiều hơn <code>A</code> (vô lý!) ⇒ <b>A là Vua #1</b>!',
    '🔎 <b>Bước 2/4:</b> Vì <code>A</code> không toàn thắng nên tập thắng <code>A</code> là <code>L<sub>A</sub> ≠ ∅</code>; chọn <code>B ∈ L<sub>A</sub></code> thắng nhiều nhất trong <code>L<sub>A</sub></code> ⇒ <code>B → A → W<sub>A</sub></code> nên <b>B là Vua #2</b>!',
    '📐 <b>Bước 3/4:</b> Vì <code>B</code> cũng không toàn thắng nên tập người thắng <code>B</code> là <code>L<sub>B</sub> ≠ ∅</code> (và <code>A ∉ L<sub>B</sub></code> vì <code>B → A</code>!); chọn <code>C ∈ L<sub>B</sub></code> cực đại ⇒ <b>C là Vua #3</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cấu hình chu trình <code>A → B → C → A</code> cùng thắng cả <code>D₁..D₇</code> đạt đúng <b>3 Vua</b> (Định lý Maurer — nhấp từng đỉnh để kiểm chứng)!'
  ];

  REG.g8_extremalking = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-313a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>👑 Nhấp chọn kỳ thủ kiểm tra tầm phủ ≤ 2 bước: <b id="v15-313a-lbl" class="readout-mono">A (Vua #1)</b></span>
          <button type="button" id="v15-313a-cyc" class="btn btn-primary stepper-btn">🔄 Đổi đỉnh khảo sát</button>
        </div>
        <div class="readout-box readout-mono" id="v15-313a-info"></div>
      </div>
    `;
    const names = ['A', 'B', 'C', 'D₁', 'D₂', 'D₃', 'D₄', 'D₅', 'D₆', 'D₇'];
    // Adjacency: A(0)->B(1)->C(2)->A(0); {0,1,2} -> {3..9}; D_i -> D_j for i < j
    function beats(u, v) {
      if (u === v) return false;
      if (u < 3 && v < 3) return (u + 1) % 3 === v;
      if (u < 3 && v >= 3) return true;
      if (u >= 3 && v < 3) return false;
      return u < v;
    }
    let st = 0, sel = 0;
    const svg = el.querySelector('#v15-313a-svg');
    function render() {
      const pts = [
        [170, 56], [235, 118], [105, 118],
        [44, 214], [86, 232], [130, 242], [175, 245], [220, 242], [264, 232], [306, 214]
      ];
      const step1 = new Set(), step2 = new Set();
      for (let v = 0; v < 10; v++) if (beats(sel, v)) step1.add(v);
      step1.forEach(w => {
        for (let z = 0; z < 10; z++) if (z !== sel && !step1.has(z) && beats(w, z)) step2.add(z);
      });
      const reachCnt = 1 + step1.size + step2.size;
      const isKing = reachCnt === 10;

      let edges = '';
      // Draw top 3-cycle A->B->C->A
      const cycPairs = [[0, 1], [1, 2], [2, 0]];
      cycPairs.forEach(([u, v], idx) => {
        const active = st >= idx + 1;
        edges += `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}"
          stroke="${active ? '#fbbf24' : 'rgba(148,163,184,0.35)'}" stroke-width="${active ? 2.8 : 1.5}"/>`;
      });
      // Fan edges from {A,B,C} to D1..D7
      for (let u = 0; u < 3; u++) {
        for (let v = 3; v < 10; v++) {
          const hi = st >= 1 && u === sel;
          edges += `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}"
            stroke="${hi ? 'rgba(16,185,129,0.55)' : 'rgba(148,163,184,0.16)'}" stroke-width="${hi ? 1.8 : 1}"/>`;
        }
      }

      let nodes = '';
      for (let i = 0; i < 10; i++) {
        const kingShow = (st >= 1 && i === 0) || (st >= 2 && i === 1) || (st >= 3 && i === 2);
        const isSel = st >= 1 && i === sel;
        const fill = kingShow ? 'rgba(245,158,11,0.32)' : (step1.has(i) && st >= 1 ? 'rgba(16,185,129,0.25)' : (step2.has(i) && st >= 1 ? 'rgba(56,189,248,0.25)' : 'var(--card)'));
        const stroke = isSel ? '#d97706' : (kingShow ? '#f59e0b' : (i < 3 ? '#38bdf8' : 'var(--border-bright)'));
        nodes += `
          <g data-v="${i}" style="cursor:pointer">
            <circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${i < 3 ? 19 : 14}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 3 : 1.8}"/>
            <text x="${pts[i][0]}" y="${pts[i][1] + 4}" text-anchor="middle" font-size="${i < 3 ? 12.5 : 10.8}" font-weight="900" fill="var(--fg)">${names[i]}${kingShow ? '👑' : ''}</text>
          </g>
        `;
      }

      svg.innerHTML = `
        <text x="175" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Đồ Thị Giải Đấu 10 Kỳ Thủ (Định Lý Vua Maurer)</text>
        ${edges}
        ${nodes}
        <rect x="336" y="36" width="170" height="214" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="421" y="60" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">KIỂM TRA ĐỈNH ${names[sel]}</text>
        <text x="421" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Thắng trực tiếp (1 bước): ${step1.size}</text>
        <text x="421" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#38bdf8">Thắng bắc cầu (2 bước): ${step2.size}</text>
        <text x="421" y="130" text-anchor="middle" font-size="12.5" font-weight="900" fill="${isKing ? '#10b981' : '#fb7185'}">Phủ: ${reachCnt}/10 (${isKing ? 'LÀ VUA 👑' : 'KHÔNG LÀ VUA'})</text>
        <line x1="350" y1="146" x2="492" y2="146" stroke="var(--border)"/>
        <text x="421" y="170" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--muted)">Cực hạn liên tiếp:</text>
        <text x="421" y="191" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--fg)">A → B → C → A (3 Vua)</text>
        <text x="421" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">D₁..D₇ thua cả {A,B,C}</text>
        <text x="421" y="236" text-anchor="middle" font-size="13.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">${st >= 4 ? '🎯 Min = 3 Vua!' : 'Không có 1 Vua ⇒ ≥ 3 Vua'}</text>
      `;
      svg.querySelectorAll('[data-v]').forEach(g => g.addEventListener('click', () => {
        sel = +g.getAttribute('data-v');
        if (st === 0) st = 1;
        render();
      }));
      el.querySelector('#v15-313a-lbl').textContent = `${names[sel]} (${isKing ? 'Vua 👑' : 'Không phủ tới A,B,C'})`;
      el.querySelector('#v15-313a-info').innerHTML = `Đỉnh <b>${names[sel]}</b> thắng trực tiếp <b>${step1.size}</b> người, bắc cầu 2 bước thêm <b>${step2.size}</b> người (${reachCnt}/10) • Số Vua nhỏ nhất khi không có người toàn thắng là <b>3</b>!`;
    }
    el.querySelector('#v15-313a-cyc').addEventListener('click', () => { sel = (sel + 1) % 10; if (st === 0) st = 1; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sel = [0, 0, 1, 2, 0][s] || 0;
      render();
    };
    render();
  };

  regVar('313-2', '2025 Học Sinh Ném Bóng Nước Vào Người Gần Nhất: Cặp Cực Hạn Min-Distance & Quy Nạp Lẻ → Ít Nhất 1 Người Khô!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Số lẻ <code>2N + 1</code> học sinh (<code>2025</code> người) với mọi khoảng cách đôi một khác nhau; mỗi người ném 1 quả bóng vào người gần mình nhất.',
    '👣 <b>Bước 1/4:</b> Xét cặp cực hạn <code>(A, B)</code> có khoảng cách <b>nhỏ nhất toàn sân</b> ⇒ <code>A</code> và <code>B</code> bắt buộc ném bóng vào nhau (<code>A ⇄ B</code>, tốn 2 quả bóng)!',
    '🔎 <b>Bước 2/4:</b> TH1 — Nếu có thêm <code>≥ 1</code> người ngoài ném vào <code>{A, B}</code>: tổng bóng bay vào <code>{A, B} ≥ 3</code>, nên <code>2023</code> người còn lại nhận tối đa <code>2022</code> quả ⇒ Dirichlet ép <b>≥ 1 người khô</b>!',
    '📐 <b>Bước 3/4:</b> TH2 — Nếu KHÔNG ai khác ném vào <code>{A, B}</code>: bóc bỏ <code>{A, B}</code>, bài toán hạ bậc quy nạp <code>2025 → 2023 → 2021 → ... → 3 → 1</code> người khô!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dựng trục tọa độ lũy thừa <code>xₖ = 2ᵏ⁻¹ − 1</code> (<code>P₁ ⇄ P₂ ← P₃ ← P₄ ← ··· ← P₂₀₂₅</code>) làm đúng một mình <code>P₂₀₂₅</code> khô ⇒ Đạt cực tiểu <b>1 học sinh khô</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-313b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-313b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-313b-svg');
    function render() {
      // Illustrate exact 7-student chain at x = [0, 1, 3, 7, 15, 31, 63]:
      // Distances: d(P1,P2)=1 (min pair P1<->P2!), d(P3,P2)=2 < d(P3,P4)=4 so P3->P2, P4->P3, P5->P4, P6->P5, P7->P6 -> ONLY P7 is DRY (1 dry)!
      const xs = [46, 98, 158, 224, 294, 368, 446];
      const coords = ['0', '1', '3', '7', '15', '31', '2²⁰²⁴−1'];
      const labels = ['P₁', 'P₂', 'P₃', 'P₄', 'P₅', 'P₆', 'P₂₀₂₅'];
      let nodes = '', arrows = '';
      for (let i = 0; i < 7; i++) {
        const isMinPair = i <= 1;
        const isDry = i === 6;
        const fill = (st >= 4 && isDry) ? 'rgba(16,185,129,0.34)' : (st >= 1 && isMinPair ? 'rgba(245,158,11,0.3)' : 'rgba(56,189,248,0.2)');
        const stroke = (st >= 4 && isDry) ? '#10b981' : (st >= 1 && isMinPair ? '#f59e0b' : '#38bdf8');
        nodes += `
          <circle cx="${xs[i]}" cy="126" r="19" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
          <text x="${xs[i]}" y="130" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">${labels[i]}</text>
          <text x="${xs[i]}" y="162" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--muted)">x=${coords[i]}</text>
        `;
      }
      if (st >= 1) {
        arrows += `<path d="M ${xs[0]+14} 112 Q ${(xs[0]+xs[1])/2} 84 ${xs[1]-14} 112" fill="none" stroke="#fbbf24" stroke-width="2.4"/>`;
        arrows += `<path d="M ${xs[1]-14} 140 Q ${(xs[0]+xs[1])/2} 168 ${xs[0]+14} 140" fill="none" stroke="#fbbf24" stroke-width="2.4"/>`;
        arrows += `<ellipse cx="${(xs[0]+xs[1])/2}" cy="96" rx="5.5" ry="4" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>`;
        arrows += `<ellipse cx="${(xs[0]+xs[1])/2}" cy="156" rx="5.5" ry="4" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>`;
        arrows += `<text x="${(xs[0]+xs[1])/2}" y="80" text-anchor="middle" font-size="10.8" font-weight="900" fill="#d97706">Min d=1: P₁ ⇄ P₂</text>`;
      }
      if (st >= 2) {
        for (let i = 2; i < 7; i++) {
          const dashed = i === 6 ? 'stroke-dasharray="4 3"' : '';
          const mx = (xs[i-1] + xs[i]) / 2;
          arrows += `<path d="M ${xs[i]-16} 114 Q ${mx} 90 ${xs[i-1]+16} 114" fill="none" stroke="#38bdf8" stroke-width="2" ${dashed}/>`;
          arrows += `<ellipse cx="${mx}" cy="100" rx="5" ry="3.6" fill="#38bdf8" stroke="#bae6fd" stroke-width="0.9"/>`;
        }
      }
      const umbrellaSvg = st >= 4 ? `
        <path d="M ${xs[6]-18} 96 A 18 14 0 0 1 ${xs[6]+18} 96 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
        <line x1="${xs[6]}" y1="96" x2="${xs[6]}" y2="107" stroke="#a7f3d0" stroke-width="1.6"/>
        <text x="${xs[6]}" y="76" text-anchor="middle" font-size="11.5" font-weight="900" fill="#10b981">KHÔ RÁO (0 bóng)!</text>
      ` : '';
      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">2025 Học Sinh Ném Bóng Nước: Cặp Gần Nhất P₁ ⇄ P₂ &amp; Dây Chuyền xₖ = 2ᵏ⁻¹ − 1</text>
        <line x1="30" y1="126" x2="486" y2="126" stroke="var(--border)" stroke-width="1.5"/>
        ${arrows}
        ${nodes}
        ${umbrellaSvg}
        <rect x="34" y="190" width="452" height="64" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="214" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">
          ${st < 2 ? 'Bước cực hạn: Cặp gần nhau nhất toàn sân luôn khóa chặt 2 mũi tên đối đầu P₁ ⇄ P₂' : (st < 4 ? 'P₃ ném thêm vào P₂ ⇒ Cặp {P₁, P₂} hứng 3 bóng, 2023 người kia chỉ nhận ≤ 2022 bóng!' : '🎯 Cận dưới ≥ 1 người khô + Cấu hình xₖ = 2ᵏ⁻¹ − 1 có đúng P₂₀₂₅ khô ⇒ Min = 1!')}
        </text>
        <text x="260" y="238" text-anchor="middle" font-size="11.5" font-weight="800" fill="${st >= 4 ? '#10b981' : '#fbbf24'}">
          ${st >= 4 ? 'Đáp số: Ít nhất 1 học sinh hoàn toàn không bị ướt!' : 'Nếu không ai ném vào {P₁, P₂}: hạ bậc quy nạp 2025 → 2023 → ... → 1!'}
        </text>
      `;
      el.querySelector('#v15-313b-info').innerHTML = `Cặp khoảng cách nhỏ nhất <code>P₁ ⇄ P₂</code> + Nguyên lý Dirichlet / Quy nạp bậc lẻ <code>2025 → 1</code> ⇒ Ít nhất <b>1 học sinh khô ráo</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('313-3', 'Gỡ Giao Cắt 6 Điểm Đỏ – 6 Điểm Xanh: Đơn Biến Tổng Độ Dài L Giảm Nghiêm Ngặt Tới 0 Giao Điểm!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 6 điểm Đỏ và 6 điểm Xanh không có 3 điểm thẳng hàng; phép nối ban đầu đang có nhiều cặp đoạn thẳng cắt nhau!',
    '👣 <b>Bước 1/4:</b> Xét một cặp cắt nhau <code>R₁B₁</code> và <code>R₂B₂</code> tại <code>X</code>: theo BĐT tam giác trên <code>△XR₁B₂</code> và <code>△XR₂B₁</code>, đổi chéo thành <code>R₁B₂ + R₂B₁</code> luôn <b>ngắn hơn</b>!',
    '🔎 <b>Bước 2/4:</b> Thực hiện thao tác gỡ chéo liên tiếp — dù một bước gỡ có thể vô tình làm phát sinh giao điểm khác, <b>tổng độ dài L luôn giảm nghiêm ngặt</b>!',
    '📐 <b>Bước 3/4:</b> Không gian chỉ có hữu hạn <code>6! = 720</code> phép ghép song ánh Đỏ–Xanh nên đại lượng <code>L</code> không thể giảm mãi vô hạn!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thuật toán bắt buộc dừng sau hữu hạn bước, và khi dừng không thể còn bất kỳ cặp cắt nhau nào ⇒ Đúng <b>0 giao điểm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-313c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>✂️ Đơn biến Tổng độ dài L = <b id="v15-313c-lbl" class="readout-mono">--</b></span>
          <button type="button" id="v15-313c-step" class="btn btn-primary stepper-btn">⚡ Gỡ 1 cặp cắt nhau</button>
          <button type="button" id="v15-313c-rst" class="btn stepper-btn">↺ Xáo trộn lại</button>
        </div>
        <div class="readout-box readout-mono" id="v15-313c-info"></div>
      </div>
    `;
    const R = [[64, 54], [164, 44], [278, 56], [56, 146], [182, 140], [296, 142]];
    const B = [[86, 98], [218, 92], [312, 92], [96, 214], [208, 218], [302, 208]];
    let perm = [5, 3, 4, 2, 0, 1];
    const svg = el.querySelector('#v15-313c-svg');
    function ccw(A, C, D) { return (D[1] - A[1]) * (C[0] - A[0]) > (C[1] - A[1]) * (D[0] - A[0]); }
    function cross(A, B1, C, D) { return ccw(A, C, D) !== ccw(B1, C, D) && ccw(A, B1, C) !== ccw(A, B1, D); }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function findCrossings() {
      const list = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          if (cross(R[i], B[perm[i]], R[j], B[perm[j]])) list.push([i, j]);
        }
      }
      return list;
    }
    function uncrossOne() {
      const cr = findCrossings();
      if (cr.length > 0) {
        const [i, j] = cr[0];
        const tmp = perm[i]; perm[i] = perm[j]; perm[j] = tmp;
      }
    }
    function render() {
      const cr = findCrossings();
      const crossedIdx = new Set();
      cr.forEach(([i, j]) => { crossedIdx.add(i); crossedIdx.add(j); });
      let totL = 0;
      for (let i = 0; i < 6; i++) totL += dist(R[i], B[perm[i]]);
      let segs = '';
      for (let i = 0; i < 6; i++) {
        const bad = crossedIdx.has(i);
        segs += `<line x1="${R[i][0]}" y1="${R[i][1]}" x2="${B[perm[i]][0]}" y2="${B[perm[i]][1]}"
          stroke="${bad ? '#f43f5e' : '#10b981'}" stroke-width="${bad ? 2.6 : 2.5}"/>`;
      }
      let ptsHtml = '';
      for (let i = 0; i < 6; i++) {
        ptsHtml += `<circle cx="${R[i][0]}" cy="${R[i][1]}" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.4"/>`;
        ptsHtml += `<circle cx="${B[i][0]}" cy="${B[i][1]}" r="7" fill="#3b82f6" stroke="#fff" stroke-width="1.4"/>`;
      }
      svg.innerHTML = `
        <text x="184" y="22" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">6 Đỏ – 6 Xanh: Đổi Chéo AC + BD &lt; AB + CD</text>
        ${segs}
        ${ptsHtml}
        <rect x="342" y="38" width="164" height="198" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="424" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">ĐỒNG HỒ ĐƠN BIẾN</text>
        <text x="424" y="96" text-anchor="middle" font-size="19" font-weight="900" fill="#38bdf8">L = ${totL.toFixed(1)}</text>
        <text x="424" y="124" text-anchor="middle" font-size="13" font-weight="900" fill="${cr.length === 0 ? '#10b981' : '#fb7185'}">Giao điểm: ${cr.length}</text>
        <line x1="356" y1="142" x2="492" y2="142" stroke="var(--border)"/>
        <text x="424" y="166" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--fg)">6! = 720 trạng thái</text>
        <text x="424" y="188" text-anchor="middle" font-size="11.2" font-weight="700" fill="#fbbf24">Mỗi bước: ΔL &lt; 0</text>
        <text x="424" y="218" text-anchor="middle" font-size="13" font-weight="900" fill="${cr.length === 0 ? '#10b981' : 'var(--muted)'}">${cr.length === 0 ? '🎯 DỪNG: 0 CẮT!' : 'Còn cắt ⇒ Còn giảm!'}</text>
      `;
      el.querySelector('#v15-313c-lbl').textContent = `${totL.toFixed(1)} px (${cr.length} cặp cắt)`;
      el.querySelector('#v15-313c-info').innerHTML = `Mỗi phép gỡ chéo làm tổng độ dài <b>L giảm nghiêm ngặt</b> trên tập hữu hạn <code>6! = 720</code> cách nối ⇒ Khi dừng còn đúng <b>0 giao điểm</b>!`;
    }
    el.querySelector('#v15-313c-step').addEventListener('click', () => { uncrossOne(); render(); });
    el.querySelector('#v15-313c-rst').addEventListener('click', () => { perm = [5, 3, 4, 2, 0, 1]; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      perm = [5, 3, 4, 2, 0, 1];
      const steps = [0, 1, 2, 4, 20][s] || 0;
      for (let t = 0; t < steps; t++) uncrossOne();
      render();
    };
    render();
  });

  regVar('313-4', 'Chia 30 Học Sinh (Bậc ≤ 3) Vào 2 Phòng A & B: Đơn Biến Cạnh Cùng Phòng Giảm Tới Tối Đa 1 Bạn Thân!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mỗi học sinh có tối đa <code>3</code> người bạn thân; chia ngẫu nhiên vào Phòng A và Phòng B đang có người quen tới 2–3 bạn cùng phòng!',
    '👣 <b>Bước 1/4:</b> Xét học sinh <code>v</code> vi phạm (có <code>≥ 2</code> bạn cùng phòng): vì tổng số bạn của <code>v</code> là <code>≤ 3</code> nên <code>v</code> chỉ có <b>tối đa 1 bạn ở phòng bên kia</b>!',
    '🔎 <b>Bước 2/4:</b> Chuyển <code>v</code> sang phòng bên kia: mất đi <code>≥ 2</code> cạnh cùng phòng và chỉ sinh thêm <code>≤ 1</code> cạnh cùng phòng ⇒ Đơn biến <code>E<sub>in</sub></code> giảm <b>ít nhất 1</b>!',
    '📐 <b>Bước 3/4:</b> Vì <code>E<sub>in</sub> ≥ 0</code> là số tự nhiên nên quá trình chuyển phòng chắc chắn dừng sau hữu hạn bước khi mọi người đều có <code>≤ 1</code> bạn cùng phòng!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kể cả khi có cụm 4 bạn đôi một thân nhau (<code>K₄</code>, chia 2–2), không thể hạ xuống 0 ⇒ Ngưỡng nhỏ nhất luôn đảm bảo được là <b>k = 1 người bạn</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-313d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚪 Số cặp bạn CÙNG phòng E_in = <b id="v15-313d-lbl" class="readout-mono">--</b></span>
          <button type="button" id="v15-313d-mv" class="btn btn-primary stepper-btn">🏃 Chuyển 1 HS có ≥ 2 bạn cùng phòng</button>
          <button type="button" id="v15-313d-rst" class="btn stepper-btn">↺ Ban đầu</button>
        </div>
        <div class="readout-box readout-mono" id="v15-313d-info"></div>
      </div>
    `;
    // 8-node cubic graph (K4 + 4-prism) with deg=3: 0..3 form K4, 4..7 form 4-cycle + matching (4-5,5-6,6-7,7-4, 4-6,5-7 = another K4!)
    const E = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3], [4,5],[5,6],[6,7],[7,4],[4,6],[5,7]];
    let room = [0, 0, 0, 1, 0, 0, 0, 0]; // 0 = Room A, 1 = Room B
    const svg = el.querySelector('#v15-313d-svg');
    function sameDeg(v) {
      let c = 0;
      E.forEach(([u, w]) => {
        if (u === v && room[w] === room[v]) c++;
        if (w === v && room[u] === room[v]) c++;
      });
      return c;
    }
    function moveOne() {
      for (let v = 0; v < 8; v++) {
        if (sameDeg(v) >= 2) { room[v] = 1 - room[v]; return; }
      }
    }
    function render() {
      const roomA = [], roomB = [];
      for (let v = 0; v < 8; v++) (room[v] === 0 ? roomA : roomB).push(v);
      const pos = {};
      roomA.forEach((v, idx) => { pos[v] = [74 + (idx % 2) * 78, 76 + Math.floor(idx / 2) * 48]; });
      roomB.forEach((v, idx) => { pos[v] = [334 + (idx % 2) * 78, 76 + Math.floor(idx / 2) * 48]; });
      let ein = 0;
      let lines = '';
      E.forEach(([u, w]) => {
        const same = room[u] === room[w];
        if (same) ein++;
        lines += `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[w][0]}" y2="${pos[w][1]}"
          stroke="${same ? '#f43f5e' : 'rgba(56,189,248,0.4)'}" stroke-width="${same ? 2.6 : 1.4}" ${same ? '' : 'stroke-dasharray="4 3"'}/>`;
      });
      let maxSame = 0, nodes = '';
      for (let v = 0; v < 8; v++) {
        const sd = sameDeg(v);
        if (sd > maxSame) maxSame = sd;
        nodes += `
          <circle cx="${pos[v][0]}" cy="${pos[v][1]}" r="16" fill="${sd >= 2 ? 'rgba(244,63,94,0.34)' : 'rgba(16,185,129,0.28)'}"
            stroke="${sd >= 2 ? '#f43f5e' : '#10b981'}" stroke-width="2.2"/>
          <text x="${pos[v][0]}" y="${pos[v][1] + 4}" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fg)">H${v+1}(${sd})</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Thuật Toán Max-Cut Chuyển Phòng (Mỗi Đỉnh Bậc ≤ 3 → ΔE_in ≤ −1)</text>
        <rect x="28" y="38" width="176" height="214" rx="12" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.6"/>
        <text x="116" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">PHÒNG A</text>
        <rect x="304" y="38" width="188" height="214" rx="12" fill="rgba(168,85,247,0.08)" stroke="#a855f7" stroke-width="1.6"/>
        <text x="398" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#c084fc">PHÒNG B</text>
        ${lines}
        ${nodes}
        <text x="254" y="138" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">E_in = ${ein}</text>
        <text x="254" y="160" text-anchor="middle" font-size="11.5" font-weight="800" fill="${maxSame <= 1 ? '#10b981' : '#fb7185'}">Max/HS = ${maxSame}</text>
      `;
      el.querySelector('#v15-313d-lbl').textContent = `${ein} cạnh (Max mỗi HS = ${maxSame} bạn cùng phòng)`;
      el.querySelector('#v15-313d-info').innerHTML = `Chuyển HS có <code>≥ 2</code> bạn cùng phòng làm <code>E<sub>in</sub></code> giảm ít nhất <code>1</code> ⇒ Luôn đạt trạng thái mọi HS có tối đa <b>k = 1</b> bạn thân cùng phòng!`;
    }
    el.querySelector('#v15-313d-mv').addEventListener('click', () => { moveOne(); render(); });
    el.querySelector('#v15-313d-rst').addEventListener('click', () => { room = [0, 0, 0, 1, 0, 0, 0, 0]; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      room = [0, 0, 0, 1, 0, 0, 0, 0];
      const steps = [0, 1, 2, 3, 10][s] || 0;
      for (let t = 0; t < steps; t++) moveOne();
      render();
    };
    render();
  });

  // ==========================================================================
  // 314-1..4: CÔNG THỨC ĐA DIỆN & ĐỒ THỊ PHẲNG EULER V − E + F = 2
  // ==========================================================================
  ECAP.g8_eulerplanar = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Quả bóng đá chuẩn FIFA ghép từ <code>B</code> ngũ giác Đen và <code>W</code> lục giác Trắng (mỗi đỉnh tụ đúng 3 miếng, mỗi ngũ giác Đen giáp 5 lục giác Trắng, mỗi lục giác Trắng giáp 3 Đen + 3 Trắng).',
    '👣 <b>Bước 1/4:</b> Đếm theo đỉnh và cạnh: tổng góc đa giác <code>5B + 6W</code> ⇒ <code>3V = 5B + 6W</code> và <code>2E = 5B + 6W</code> (tức <code>V = (5B+6W)/3, E = (5B+6W)/2</code>)!',
    '🔎 <b>Bước 2/4:</b> Thay vào Công thức Euler <code>V − E + F = 2</code> với <code>F = B + W</code>: kỳ diệu thay <code>W</code> tự triệt tiêu hoàn toàn (<code>6W/3 − 6W/2 + W = 0</code>), ép cứng <b>B/6 = 2 ⇒ B = 12 miếng Đen</b>!',
    '📐 <b>Bước 3/4:</b> Đếm đôi số đường chỉ khâu Đen–Trắng: <code>5</code> cạnh của mỗi miếng Đen đều khâu với Trắng, còn mỗi miếng Trắng có đúng <code>3</code> cạnh khâu với Đen ⇒ <b>5B = 3W</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>3W = 5 × 12 = 60</code> tìm được chính xác <b>W = 20 lục giác Trắng</b> (<code>V = 60, E = 90, F = 32</code> — phân tử Fullerene <code>C₆₀</code>)!'
  ];

  REG.g8_eulerplanar = function (el) {
    const SOLIDS = [
      { key: 'c60', name: '★ Bóng đá C₆₀', V: 60, E: 90, F: 32, note: '12 ngũ giác Đen + 20 lục giác Trắng (5B = 3W = 60)' },
      { key: 'dod', name: '12 mặt đều', V: 20, E: 30, F: 12, note: '12 ngũ giác đều, mỗi đỉnh tụ 3 mặt (20 − 30 + 12 = 2)' },
      { key: 'ico', name: '20 mặt đều', V: 12, E: 30, F: 20, note: '20 tam giác đều, mỗi đỉnh tụ 5 mặt (12 − 30 + 20 = 2)' },
      { key: 'cub', name: 'Lập phương', V: 8, E: 12, F: 6, note: '6 hình vuông, mỗi đỉnh tụ 3 mặt (8 − 12 + 6 = 2)' }
    ];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-314a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Kiểm chứng bất biến <b>V − E + F = 2</b> trên khối đa diện:</span>
          <div id="v15-314a-btns" style="display:flex;gap:5px;flex-wrap:wrap;"></div>
        </div>
        <div class="readout-box readout-mono" id="v15-314a-info"></div>
      </div>
    `;
    let st = 0, selIdx = 0, activeSeam = -1;
    const svg = el.querySelector('#v15-314a-svg'), btnWrap = el.querySelector('#v15-314a-btns');

    function polyPts(cx, cy, r, n, rotDeg) {
      const arr = [];
      for (let i = 0; i < n; i++) {
        const a = ((rotDeg + (360 * i) / n) * Math.PI) / 180;
        arr.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
      }
      return arr.join(' ');
    }

    function render() {
      const sol = SOLIDS[selIdx];
      btnWrap.innerHTML = SOLIDS.map((s, idx) =>
        `<button type="button" data-sidx="${idx}" class="btn stepper-btn ${idx === selIdx ? 'btn-primary' : ''}">${s.name}</button>`
      ).join('');
      btnWrap.querySelectorAll('[data-sidx]').forEach(b => {
        b.onclick = () => { selIdx = +b.getAttribute('data-sidx'); render(); };
      });

      const cx = 178, cy = 144;
      let hexes = '';
      for (let i = 0; i < 5; i++) {
        const a = ((-90 + i * 72) * Math.PI) / 180;
        const hx = cx + 64 * Math.cos(a), hy = cy + 64 * Math.sin(a);
        const hi = activeSeam === i;
        hexes += `
          <g data-hex="${i}" style="cursor:pointer">
            <polygon points="${polyPts(hx, hy, 32, 6, -90 + i * 72)}"
              fill="${hi ? 'rgba(16,185,129,0.34)' : (st >= 3 ? 'rgba(248,250,252,0.92)' : 'rgba(226,232,240,0.78)')}"
              stroke="${hi || st >= 3 ? '#10b981' : '#475569'}" stroke-width="${hi ? 2.8 : 2}"/>
            <text x="${hx.toFixed(1)}" y="${(hy + 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Trắng #${i + 1}</text>
          </g>
        `;
      }

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Quả Bóng Đá C₆₀: Mỗi Miếng Đen Khâu Với 5 Trắng (Nhấp Từng Miếng Lục Giác!)</text>
        <!-- Spherical 3D Soccer Ball Shell & Outer Rim Pentagons -->
        <ellipse cx="${cx}" cy="${cy + 110}" rx="74" ry="8" fill="rgba(15,23,42,0.34)"/>
        <circle cx="${cx}" cy="${cy}" r="108" fill="rgba(241,245,249,0.16)" stroke="var(--fg)" stroke-width="2.2"/>
        ${[0,1,2,3,4].map(i => {
          const a = ((-54 + i * 72) * Math.PI) / 180;
          return `<circle cx="${(cx + 98 * Math.cos(a)).toFixed(1)}" cy="${(cy + 98 * Math.sin(a)).toFixed(1)}" r="10" fill="#0f172a" stroke="#64748b" stroke-width="1.2"/>`;
        }).join('')}
        ${hexes}
        <polygon points="${polyPts(cx, cy, 33, 5, -90)}" fill="#0f172a" stroke="#fbbf24" stroke-width="2.6"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#d97706">Đen (5 cạnh)</text>
        <!-- Clean Open Euler Balance Bars on Right -->
        <text x="398" y="62" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">${sol.name}</text>
        <text x="322" y="96" font-size="12.5" font-weight="800" fill="var(--fg)">Đỉnh V = ${sol.V}</text>
        <text x="322" y="124" font-size="12.5" font-weight="800" fill="#fbbf24">Cạnh E = ${sol.E}</text>
        <text x="322" y="152" font-size="12.5" font-weight="800" fill="#10b981">Mặt  F = ${sol.F}</text>
        <line x1="322" y1="168" x2="484" y2="168" stroke="var(--border-bright)"/>
        <text x="322" y="196" font-size="14" font-weight="900" fill="#10b981">V − E + F = ${sol.V} − ${sol.E} + ${sol.F} = 2 ✓</text>
        ${selIdx === 0 ? `<text x="322" y="226" font-size="12.2" font-weight="900" fill="#fbbf24">${st >= 4 ? '🎯 B = 12 Đen ⇒ W = 20 Trắng!' : 'Đếm đôi chỉ khâu: 5B = 3W'}</text>` : ''}
      `;
      svg.querySelectorAll('[data-hex]').forEach(g => {
        g.addEventListener('click', () => { activeSeam = +g.getAttribute('data-hex'); st = Math.max(st, 3); render(); });
      });
      el.querySelector('#v15-314a-info').innerHTML = `<b>${sol.name}:</b> ${sol.note} • Bất biến Euler: <b>${sol.V} − ${sol.E} + ${sol.F} = 2</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; if (s === 0) selIdx = 0; render(); };
    render();
  };

  regVar('314-2', 'Mạng Đường Sắt Phẳng Cực Đại Giữa V = 12 Nhà Ga: Cận Trên Tam Giác Hóa E_max = 3V − 6 = 30 Tuyến!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên mặt phẳng có <code>V = 12</code> nhà ga; cần xây nhiều tuyến đường sắt nối đôi một nhất mà không có hai tuyến nào cắt nhau ngoài nhà ga!',
    '👣 <b>Bước 1/4:</b> Khi số cạnh đạt cực đại, mọi miền mặt phẳng <code>F</code> (kể cả miền vô hạn bên ngoài) đều phải bị chia kín thành các <b>tam giác (3 cạnh)</b>!',
    '🔎 <b>Bước 2/4:</b> Đếm đôi cặp (Mặt, Cạnh): mỗi mặt có <code>≥ 3</code> cạnh biên và mỗi cạnh ngăn cách đúng <code>2</code> mặt ⇒ <b>3F ≤ 2E ⇔ F ≤ 2E/3</b>!',
    '📐 <b>Bước 3/4:</b> Thay <code>F ≤ 2E/3</code> vào Euler <code>2 = V − E + F ≤ V − E/3</code> ⇒ <b>E ≤ 3V − 6 = 3(12) − 6 = 30</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dựng thực tế đồ thị bánh xe kép (2 cực Bắc–Nam nối vành xích đạo 10 ga: <code>10 + 10 + 10 = 30</code>) ⇒ Tối đa <b>30 tuyến</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-314b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-314b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-314b-svg');
    function render() {
      // Planar realization of V=12, E=30, F=20 (Bipyramid over 10-gon: center hub N inside 10-gon = 10 spokes + 10 rim edges = 20, outer hub S connected via curved arcs around outside = +10 edges -> total 30!)
      const cx = 148, cy = 142, R = 74;
      const rim = [];
      for (let i = 0; i < 10; i++) {
        const a = ((-90 + i * 36) * Math.PI) / 180;
        rim.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
      }
      let lines = '';
      // 10 rim edges
      for (let i = 0; i < 10; i++) {
        const j = (i + 1) % 10;
        lines += `<line x1="${rim[i][0].toFixed(1)}" y1="${rim[i][1].toFixed(1)}" x2="${rim[j][0].toFixed(1)}" y2="${rim[j][1].toFixed(1)}" stroke="#38bdf8" stroke-width="2"/>`;
      }
      // 10 inner spokes from hub 11 (cx, cy)
      if (st >= 1) {
        for (let i = 0; i < 10; i++) {
          lines += `<line x1="${cx}" y1="${cy}" x2="${rim[i][0].toFixed(1)}" y2="${rim[i][1].toFixed(1)}" stroke="#10b981" stroke-width="1.8"/>`;
        }
      }
      // 10 outer planar arcs to hub 12 at (36, 44) or top-left? Even cleaner: Nested two 5-cycles + center + outer! Actually Nested Concentric: center C(1) -> inner pentagon(5) [5+5=10] -> outer pentagon(5) triangulated [10+5=15] -> outer pole(1) [5] => 1+5+5+1 = 12 vertices, 5+5+10+5+5 = 30 STRAIGHT planar edges (Icosahedron Schlegel diagram)!!
      // YES! The Icosahedron Schlegel diagram has 12 vertices and 30 STRAIGHT-LINE non-crossing edges!! Let's draw the exact Schlegel diagram of the Icosahedron (outer triangle 3 + middle 6 + inner 3 = 12 vertices, 30 straight segments, 0 crossings)!!
      const outer = [], mid = [], inner = [];
      for (let i = 0; i < 3; i++) {
        const a1 = ((-90 + i * 120) * Math.PI) / 180;
        const a2 = ((90 + i * 120) * Math.PI) / 180;
        outer.push([cx + 102 * Math.cos(a1), cy + 102 * Math.sin(a1)]);
        inner.push([cx + 24 * Math.cos(a2), cy + 24 * Math.sin(a2)]);
      }
      for (let i = 0; i < 6; i++) {
        const am = ((-60 + i * 60) * Math.PI) / 180;
        mid.push([cx + 56 * Math.cos(am), cy + 56 * Math.sin(am)]);
      }
      const pts12 = outer.concat(mid, inner); // 0..2 outer, 3..8 mid, 9..11 inner
      // Exact 30 edges of Icosahedron Schlegel diagram:
      // Outer 3: (0,1),(1,2),(2,0)
      // Outer-to-mid (9 edges): 0->(8,3,4)? Let's verify angles:
      // outer: 0=-90°, 1=30°, 2=150°
      // mid: 3=-60°, 4=0°, 5=60°, 6=120°, 7=180°, 8=240°(-120°)
      // inner: 9=90°, 10=210°(-150°), 11=330°(-30°)
      // Check outer->mid:
      // 0(-90°) connects to 8(-120°), 3(-60°) [2 edges], plus 1(30°) connects to 3(-60°)? Wait: edge from 0(-90,r=102) to 1(30,r=102) passes at radius 102*cos(60)=51! So mid radius must be 44 (< 51) and inner radius 17 (< 22)!
      const outer2 = [], mid2 = [], inner2 = [];
      for (let i = 0; i < 3; i++) {
        const a1 = ((-90 + i * 120) * Math.PI) / 180;
        const a2 = ((90 + i * 120) * Math.PI) / 180;
        outer2.push([cx + 106 * Math.cos(a1), cy + 98 * Math.sin(a1) + 12]);
        inner2.push([cx + 18 * Math.cos(a2), cy + 18 * Math.sin(a2) + 12]);
      }
      for (let i = 0; i < 6; i++) {
        const am = ((-90 + i * 60) * Math.PI) / 180; // -90, -30, 30, 90, 150, 210!
        const rad = i % 2 === 0 ? 44 : 38;
        mid2.push([cx + rad * Math.cos(am), cy + rad * Math.sin(am) + 12]);
      }
      // With mid angles -90(3), -30(4), 30(5), 90(6), 150(7), 210(8) and outer -90(0), 30(1), 150(2) and inner 90(9), 210(10), -30(11):
      // Outer cycle (3): (0,1),(1,2),(2,0)
      // Mid cycle (6): (3,4),(4,5),(5,6),(6,7),(7,8),(8,3)
      // Inner cycle (3): (9,10),(10,11),(11,9)
      // Outer-to-Mid (9): 0->(8,3,4), 1->(4,5,6), 2->(6,7,8) -> total 3+6+3+9 = 21 edges!
      // Mid-to-Inner (9): 9(90°)->(5,6,7), 10(210°)->(7,8,3), 11(-30°)->(3,4,5) -> +9 = 30 edges, every single vertex has degree 5, 20 triangles, ZERO crossings!!
      const V12 = outer2.concat(mid2, inner2);
      const E30 = [
        [0,1],[1,2],[2,0],
        [3,4],[4,5],[5,6],[6,7],[7,8],[8,3],
        [9,10],[10,11],[11,9],
        [0,8],[0,3],[0,4], [1,4],[1,5],[1,6], [2,6],[2,7],[2,8],
        [9,5],[9,6],[9,7], [10,7],[10,8],[10,3], [11,3],[11,4],[11,5]
      ];
      const showCnt = [0, 12, 21, 30, 30][st] || 0;
      let eHtml = '';
      for (let i = 0; i < showCnt; i++) {
        const [u, v] = E30[i];
        eHtml += `<line x1="${V12[u][0].toFixed(1)}" y1="${V12[u][1].toFixed(1)}" x2="${V12[v][0].toFixed(1)}" y2="${V12[v][1].toFixed(1)}"
          stroke="${st >= 4 ? '#10b981' : '#38bdf8'}" stroke-width="1.8"/>`;
      }
      let vHtml = '';
      V12.forEach((p, idx) => {
        vHtml += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.2" fill="#fbbf24" stroke="#0f172a" stroke-width="1.3"/>`;
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Đồ Thị Phẳng Cực Đại V = 12 Ga (Biểu Đồ Schlegel Khối 20 Mặt Đều)</text>
        ${eHtml}
        ${vHtml}
        <rect x="278" y="44" width="224" height="202" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="390" y="70" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">CHỨNG MINH E ≤ 3V − 6</text>
        <text x="390" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--fg)">Mỗi mặt ≥ 3 cạnh ⇒ 3F ≤ 2E</text>
        <text x="390" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#38bdf8">2 = V − E + F ≤ V − E/3</text>
        <text x="390" y="146" text-anchor="middle" font-size="12.2" font-weight="900" fill="#d97706">⇒ E ≤ 3(12) − 6 = 30!</text>
        <line x1="294" y1="164" x2="486" y2="164" stroke="var(--border)"/>
        <text x="390" y="190" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">Đang dựng: ${showCnt} / 30 tuyến phẳng</text>
        <text x="390" y="220" text-anchor="middle" font-size="15" font-weight="900" fill="${st >= 4 ? '#10b981' : '#38bdf8'}">${st >= 4 ? '🎯 E_max = 30 tuyến!' : 'F = 20 mặt tam giác'}</text>
      `;
      el.querySelector('#v15-314b-info').innerHTML = `Với <code>V = 12</code> nhà ga: cận trên Euler <code>E ≤ 3V − 6 = 30</code> và đạt được chính xác bởi tam giác hóa phẳng 20 mặt (<b>30 tuyến</b>)!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('314-3', 'Phản Ví Dụ Kinh Điển Của Leo Moser: 6 Điểm Trên Đường Tròn Tạo 31 Miền (KHÔNG Phải 2⁵ = 32)!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Quy luật đánh lừa trực giác: <code>n = 1, 2, 3, 4, 5</code> điểm trên đường tròn chia hình tròn thành <code>1, 2, 4, 8, 16</code> miền!',
    '👣 <b>Bước 1/4:</b> Xét <code>n = 6</code> điểm ở vị trí tổng quát (không có 3 dây đồng quy): nối tất cả <code>C(6, 2) = 15</code> dây cung!',
    '🔎 <b>Bước 2/4:</b> Mỗi bộ 4 điểm trên vành tròn xác định duy nhất <b>1 giao điểm trong lòng</b> ⇒ Có <code>V<sub>trong</sub> = C(6, 4) = 15</code> đỉnh trong (tổng <code>V = 6 + 15 = 21</code>)!',
    '📐 <b>Bước 3/4:</b> Tổng số đoạn cạnh (gồm 6 cung vành tròn + các đoạn dây bị cắt) là <code>E = 6 + 15 + 2 × 15 = 51</code> cạnh!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Euler <code>F<sub>trong</sub> = E − V + 1 = 51 − 21 + 1</code> = <code>1 + C(6,2) + C(6,4) = 1 + 15 + 15</code> = <b>31 miền</b> (thiếu hạng tử <code>C(n,6)</code> của <code>2⁵ = 32</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-314c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⭕ Chọn số điểm trên vành tròn n = <b id="v15-314c-lbl" class="readout-mono">6 điểm → 31 miền</b></span>
          <input id="v15-314c-n" type="range" min="1" max="6" value="6" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-314c-info"></div>
      </div>
    `;
    let n = 6, st = 0;
    const svg = el.querySelector('#v15-314c-svg'), sl = el.querySelector('#v15-314c-n');
    function comb(a, b) {
      if (b < 0 || b > a) return 0;
      let r = 1;
      for (let i = 1; i <= b; i++) r = (r * (a - i + 1)) / i;
      return Math.round(r);
    }
    function segInter(A, B, C, D) {
      const a1 = B[1] - A[1], b1 = A[0] - B[0], c1 = a1 * A[0] + b1 * A[1];
      const a2 = D[1] - C[1], b2 = C[0] - D[0], c2 = a2 * C[0] + b2 * C[1];
      const det = a1 * b2 - a2 * b1;
      return [(b2 * c1 - b1 * c2) / det, (a1 * c2 - a2 * c1) / det];
    }
    function render() {
      // Slightly perturbed angles so NO 3 diagonals concur at the center for n=6!
      const angs = [-92, -27, 34, 93, 151, 214].slice(0, n);
      const cx = 142, cy = 138, R = 96;
      const P = angs.map(deg => [cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)]);
      let chords = '';
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          chords += `<line x1="${P[i][0].toFixed(1)}" y1="${P[i][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" stroke="#38bdf8" stroke-width="1.5"/>`;
        }
      }
      let interDots = '';
      for (let a = 0; a < n; a++)
        for (let b = a + 1; b < n; b++)
          for (let c = b + 1; c < n; c++)
            for (let d = c + 1; d < n; d++) {
              const q = segInter(P[a], P[c], P[b], P[d]);
              interDots += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.4" fill="#fbbf24"/>`;
            }
      const c2 = comb(n, 2), c4 = comb(n, 4);
      const regions = 1 + c2 + c4;
      const pow2 = Math.pow(2, n - 1);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Bài Toán Chia Hình Tròn Leo Moser: R(n) = 1 + C(n,2) + C(n,4)</text>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="2.3"/>
        ${chords}
        ${st >= 2 || n < 6 ? interDots : ''}
        ${P.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.5" fill="#f43f5e" stroke="#fff" stroke-width="1.4"/>`).join('')}
        <rect x="264" y="40" width="240" height="208" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="384" y="66" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">KHẢO SÁT n = ${n} ĐIỂM</text>
        <text x="384" y="92" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">Số dây cung C(${n},2) = ${c2}</text>
        <text x="384" y="116" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fbbf24">Giao điểm trong C(${n},4) = ${c4}</text>
        <text x="384" y="142" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">Số miền R(${n}) = 1 + ${c2} + ${c4} = ${regions}</text>
        <line x1="280" y1="160" x2="488" y2="160" stroke="var(--border)"/>
        <text x="384" y="185" text-anchor="middle" font-size="11.3" font-weight="800" fill="${regions === pow2 ? 'var(--muted)' : '#fb7185'}">
          So với 2^(${n}−1) = ${pow2}: ${regions === pow2 ? 'Đang khớp ngẫu nhiên!' : 'PHÁ VỠ QUY LUẬT 32 → 31!'}
        </text>
        <text x="384" y="216" text-anchor="middle" font-size="13.5" font-weight="900" fill="#d97706">1, 2, 4, 8, 16, 31!</text>
      `;
      el.querySelector('#v15-314c-lbl').textContent = `${n} điểm → ${regions} miền`;
      el.querySelector('#v15-314c-info').innerHTML = `Tại <code>n = 6</code>: <code>V = 6 + 15 = 21</code>, <code>E = 6 + 15 + 30 = 51</code> ⇒ <b>R(6) = 51 − 21 + 1 = 31 miền</b> (cảnh tỉnh mọi phép đoán quy nạp thiếu chứng minh)!`;
    }
    sl.addEventListener('input', () => { n = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      n = [5, 6, 6, 6, 6][s] || 6;
      sl.value = String(n);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('314-4', 'Cắt Vát 8 Đỉnh Khối Lập Phương (Chưa Chạm Trung Điểm): V = 24, E = 36, F = 14 ⇒ V + E + F = 74!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khối lập phương gốc có <code>V₀ = 8</code> đỉnh, <code>E₀ = 12</code> cạnh, <code>F₀ = 6</code> mặt vuông (<code>8 − 12 + 6 = 2</code>).',
    '👣 <b>Bước 1/4:</b> Cắt vát mỗi đỉnh (nhát cắt nhỏ chưa chạm trung điểm cạnh): mỗi đỉnh cũ biến thành <b>1 mặt tam giác mới</b> có <b>3 đỉnh mới</b> ⇒ <code>V = 8 × 3 = 24</code>!',
    '🔎 <b>Bước 2/4:</b> Đếm số mặt <code>F</code>: giữ nguyên <code>6</code> mặt cũ (nay thành 6 hình bát giác) cộng thêm <code>8</code> mặt tam giác ở 8 góc ⇒ <code>F = 6 + 8 = 14</code>!',
    '📐 <b>Bước 3/4:</b> Đếm số cạnh <code>E</code>: <code>12</code> cạnh gốc bị xén hai đầu vẫn còn nguyên 12 đoạn giữa, cộng <code>8 × 3 = 24</code> cạnh tam giác mới ⇒ <code>E = 12 + 24 = 36</code> (kiểm tra Euler: <code>24 − 36 + 14 = 2</code> ✓)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng đặc trưng tổ hợp của khối đa diện cụt là <b>V + E + F = 24 + 36 + 14 = 74</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-314d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-314d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-314d-svg');
    function render() {
      // Project 3D truncated cube with cut ratio t = 0 (stage 0) vs t = 0.28 (stages 1..4)
      const t = st === 0 ? 0 : 0.28;
      function proj(x, y, z) {
        const rad = 0.52;
        const rx = x * Math.cos(rad) - z * Math.sin(rad);
        const rz = x * Math.sin(rad) + z * Math.cos(rad);
        const ry = y * 0.92 - rz * 0.36;
        return [142 + rx * 62, 144 - ry * 62];
      }
      // Draw front/visible edges of truncated cube
      const corners = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
      const cubeEdges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      let lines = '', tris = '';
      cubeEdges.forEach(([i, j]) => {
        const A = corners[i], B = corners[j];
        const P1 = proj(A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1]), A[2] + t * (B[2] - A[2]));
        const P2 = proj(B[0] + t * (A[0] - B[0]), B[1] + t * (A[1] - B[1]), B[2] + t * (A[2] - B[2]));
        lines += `<line x1="${P1[0].toFixed(1)}" y1="${P1[1].toFixed(1)}" x2="${P2[0].toFixed(1)}" y2="${P2[1].toFixed(1)}" stroke="#38bdf8" stroke-width="2.2"/>`;
      });
      if (t > 0) {
        corners.forEach(C => {
          const nb = corners.filter(D => Math.abs(C[0]-D[0]) + Math.abs(C[1]-D[1]) + Math.abs(C[2]-D[2]) === 2);
          const T = nb.map(D => proj(C[0] + t * (D[0] - C[0]), C[1] + t * (D[1] - C[1]), C[2] + t * (D[2] - C[2])));
          tris += `<polygon points="${T.map(p => p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="rgba(245,158,11,0.32)" stroke="#fbbf24" stroke-width="1.8"/>`;
        });
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Khối Lập Phương Cụt 8 Góc (Truncated Cube): 6 Bát Giác + 8 Tam Giác</text>
        ${lines}
        ${tris}
        <rect x="274" y="42" width="228" height="206" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">${st === 0 ? 'KHỐI LẬP PHƯƠNG GỐC' : 'SAU KHI CẮT VÁT 8 ĐỈNH'}</text>
        <text x="388" y="96" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Số đỉnh V = ${st === 0 ? '8' : '8 × 3 = 24'}</text>
        <text x="388" y="122" text-anchor="middle" font-size="12.2" font-weight="800" fill="#38bdf8">Số cạnh E = ${st === 0 ? '12' : '12 + 24 = 36'}</text>
        <text x="388" y="148" text-anchor="middle" font-size="12.2" font-weight="800" fill="#f59e0b">Số mặt F = ${st === 0 ? '6' : '6 + 8 = 14'}</text>
        <text x="388" y="174" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Euler: ${st === 0 ? '8 − 12 + 6 = 2 ✓' : '24 − 36 + 14 = 2 ✓'}</text>
        <line x1="290" y1="188" x2="486" y2="188" stroke="var(--border)"/>
        <text x="388" y="220" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">${st >= 4 ? '🎯 V + E + F = 74!' : 'Tổng 24 + 36 + 14 = ?'}</text>
      `;
      el.querySelector('#v15-314d-info').innerHTML = `Cắt 8 góc chưa chạm trung điểm: <code>V = 24, E = 36, F = 14</code> (Euler <code>24 − 36 + 14 = 2</code>) ⇒ <b>V + E + F = 74</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 315-1..4: THUẬT TOÁN EUCLID, ĐỒNG NHẤT THỨC BÉZOUT & CẮT HÌNH VUÔNG FIBONACCI
  // ==========================================================================
  ECAP.g8_euclidgcd = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bài toán mở màn lịch sử IMO lần thứ 1 (Romania 1959): Chứng minh phân số <code>(21n + 4) / (14n + 3)</code> tối giản với mọi số tự nhiên <code>n</code>!',
    '👣 <b>Bước 1/4:</b> Nhịp Euclid #1: lấy <code>(21n + 4) − (14n + 3) = 7n + 1</code> ⇒ <code>ƯCLN(21n + 4, 14n + 3) = ƯCLN(14n + 3, 7n + 1)</code>!',
    '🔎 <b>Bước 2/4:</b> Nhịp Euclid #2: lấy <code>(14n + 3) − 2(7n + 1) = 1</code> ⇒ <code>ƯCLN(14n + 3, 7n + 1) = ƯCLN(7n + 1, 1) = 1</code>!',
    '📐 <b>Bước 3/4:</b> Gộp 2 bước thành Đồng nhất thức Bézout khử sạch biến <code>n</code>: <b>3(14n + 3) − 2(21n + 4) = (42n + 9) − (42n + 8) = 1</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mọi ước chung dương của tử và mẫu đều phải là ước của <code>1</code> ⇒ <b>ƯCLN = 1</b> tuyệt đối với mọi <code>n</code>!'
  ];

  REG.g8_euclidgcd = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-315a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔢 Thử thay số tự nhiên n = <b id="v15-315a-lbl" class="readout-mono">5</b></span>
          <input id="v15-315a-n" type="range" min="1" max="50" value="5" class="ctrl-slider" style="max-width:210px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-315a-info"></div>
      </div>
    `;
    let n = 5, st = 0;
    const svg = el.querySelector('#v15-315a-svg'), sl = el.querySelector('#v15-315a-n');
    function render() {
      const A = 21 * n + 4, B = 14 * n + 3, R1 = 7 * n + 1;
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Bài Số 1 IMO Đầu Tiên (1959): Khử Tuyến Tính Bézout &amp; Cầu Thang Euclid</text>
        <rect x="26" y="42" width="468" height="42" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="260" y="68" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Với n = ${n}: Tử 21n + 4 = ${A} &nbsp;|&nbsp; Mẫu 14n + 3 = ${B}</text>
        <line x1="138" y1="84" x2="138" y2="100" stroke="${st >= 1 ? '#f59e0b' : 'var(--border-bright)'}" stroke-width="2" stroke-dasharray="4,3" class="${st >= 1 ? 'fx-aux-flow' : ''}" />
        <line x1="250" y1="131" x2="270" y2="131" stroke="${st >= 2 ? '#10b981' : 'var(--border-bright)'}" stroke-width="2.2" stroke-dasharray="4,3" class="${st >= 2 ? 'fx-aux-flow' : ''}" />
        <line x1="382" y1="160" x2="382" y2="176" stroke="${st >= 3 ? '#10b981' : 'var(--border-bright)'}" stroke-width="2" stroke-dasharray="4,3" class="${st >= 3 ? 'fx-aux-flow' : ''}" />
        <rect x="26" y="102" width="224" height="58" rx="10" fill="${st >= 1 ? 'rgba(245,158,11,0.22)' : 'var(--card)'}" stroke="${st >= 1 ? '#f59e0b' : 'var(--border)'}" stroke-width="1.8"/>
        <text x="138" y="125" text-anchor="middle" font-size="11.5" font-weight="850" fill="#fbbf24">Bước 1 Euclid: A − B</text>
        <text x="138" y="147" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${A} − ${B} = ${R1} (= 7n + 1)</text>
        <rect x="270" y="102" width="224" height="58" rx="10" fill="${st >= 2 ? 'rgba(16,185,129,0.24)' : 'var(--card)'}" stroke="${st >= 2 ? '#10b981' : 'var(--border)'}" stroke-width="1.8"/>
        <text x="382" y="125" text-anchor="middle" font-size="11.5" font-weight="850" fill="#34d399">Bước 2 Euclid: B − 2(7n + 1)</text>
        <text x="382" y="147" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${B} − 2×${R1} = 1!</text>
        <rect x="26" y="178" width="468" height="72" rx="11" fill="${st >= 4 ? 'rgba(16,185,129,0.14)' : 'var(--card)'}" stroke="${st >= 3 ? '#10b981' : 'var(--border)'}" stroke-width="${st >= 4 ? 2.4 : 1.8}" class="${st >= 4 ? 'fx-target-pulse' : ''}"/>
        <text x="260" y="205" text-anchor="middle" font-size="12.5" font-weight="900" fill="#d97706">Đẳng thức Bézout: 3×(${B}) − 2×(${A}) = ${3*B} − ${2*A} = 1</text>
        <text x="260" y="234" text-anchor="middle" font-size="15" font-weight="900" fill="${st >= 4 ? '#10b981' : '#38bdf8'}">${st >= 4 ? '🎯 ƯCLN(21n + 4, 14n + 3) = 1 với MỌI n!' : 'Khử tuyến tính n qua 2 nhịp chia Euclid'}</text>
      `;
      el.querySelector('#v15-315a-lbl').textContent = `${n} → phân số ${A}/${B}`;
      el.querySelector('#v15-315a-info').innerHTML = `Vì <code>3(14n + 3) − 2(21n + 4) = 1</code> đúng với mọi <code>n</code> nên ước chung lớn nhất luôn bằng <b>1</b>!`;
    }
    sl.addEventListener('input', () => { n = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  };

  regVar('315-2', 'Cực Đại Hóa ƯCLN(n² + 4, (n + 1)² + 4): Khử Bậc Hai Thành Hằng Số 17 (Đạt Đỉnh Tại n = 8)!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khi <code>n = 1, 2, 3...</code> phần lớn các cặp <code>(n² + 4, (n + 1)² + 4)</code> đều nguyên tố cùng nhau (<code>ƯCLN = 1</code>) — liệu có luôn bằng 1 không?',
    '👣 <b>Bước 1/4:</b> Gọi <code>d = ƯCLN(n² + 4, (n + 1)² + 4)</code> ⇒ <code>d</code> chia hết hiệu hai số là <b>(n + 1)² − n² = 2n + 1</b> (luôn là số lẻ)!',
    '🔎 <b>Bước 2/4:</b> Khử sạch <code>n</code> bằng tổ hợp đại số: <code>4(n² + 4) − (2n − 1)(2n + 1) = (4n² + 16) − (4n² − 1) = 17</code> ⇒ <b>d | 17</b>!',
    '📐 <b>Bước 3/4:</b> Vì <code>17</code> là số nguyên tố nên <code>d ∈ {1, 17}</code>. Điều kiện đạt <code>d = 17</code> là <code>2n + 1 ≡ 0 (mod 17) ⇔ 2n ≡ 16 ⇔ n ≡ 8 (mod 17)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kéo tới <b>n = 8</b>: <code>8² + 4 = 68 = 4 × 17</code> và <code>9² + 4 = 85 = 5 × 17</code> ⇒ Đạt giá trị lớn nhất <b>d<sub>max</sub> = 17</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-315b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📈 Quét số nguyên dương n = <b id="v15-315b-lbl" class="readout-mono">1</b></span>
          <input id="v15-315b-n" type="range" min="1" max="26" value="1" class="ctrl-slider" style="max-width:220px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-315b-info"></div>
      </div>
    `;
    let n = 1;
    const svg = el.querySelector('#v15-315b-svg'), sl = el.querySelector('#v15-315b-n');
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    function render() {
      let bars = '';
      for (let k = 1; k <= 26; k++) {
        const g = gcd(k * k + 4, (k + 1) * (k + 1) + 4);
        const h = g === 17 ? 132 : 18;
        const x = 22 + (k - 1) * 18.4;
        const y = 186 - h;
        const sel = k === n;
        bars += `<rect x="${x.toFixed(1)}" y="${y}" width="14" height="${h}" rx="3"
          fill="${g === 17 ? 'rgba(16,185,129,0.75)' : (sel ? 'rgba(56,189,248,0.7)' : 'rgba(148,163,184,0.28)')}"
          stroke="${sel ? '#d97706' : (g === 17 ? '#10b981' : 'none')}" stroke-width="${sel ? 2.2 : 1}"/>`;
        if (g === 17 || k === 1 || k === 26 || sel) {
          bars += `<text x="${(x + 7).toFixed(1)}" y="202" text-anchor="middle" font-size="9.5" font-weight="800" fill="${g===17?'#10b981':'var(--muted)'}">${k}</text>`;
        }
        if (g === 17) {
          bars += `<text x="${(x + 7).toFixed(1)}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="900" fill="#d97706">17★</text>`;
        }
      }
      const A = n * n + 4, B = (n + 1) * (n + 1) + 4, G = gcd(A, B);
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Biểu Đồ Xung Đỉnh ƯCLN(n² + 4, (n + 1)² + 4) — Chu Kỳ n ≡ 8 (mod 17)</text>
        <line x1="16" y1="186" x2="504" y2="186" stroke="var(--border)" stroke-width="1.5"/>
        ${bars}
        <rect x="24" y="214" width="472" height="46" rx="9" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="242" text-anchor="middle" font-size="12.5" font-weight="900" fill="${G === 17 ? '#10b981' : 'var(--fg)'}">
          Tại n = ${n}: ƯCLN(${A}, ${B}) = ${G} ${G === 17 ? '🎯 ĐẠT CỰC ĐẠI 17!' : '(4(n²+4) − (4n²−1) = 17)'}
        </text>
      `;
      el.querySelector('#v15-315b-lbl').textContent = `${n} → ƯCLN = ${G}`;
      el.querySelector('#v15-315b-info').innerHTML = `Đồng nhất thức <code>4(n² + 4) − (2n − 1)(2n + 1) = 17</code> chặn <code>d | 17</code>, đạt bằng <b>17</b> tại <code>n = 8, 25, ...</code>!`;
    }
    sl.addEventListener('input', () => { n = +sl.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      n = [1, 3, 5, 8, 25][s] || 1;
      if (s === 4) n = 8;
      sl.value = String(n);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('315-3', 'ƯCLN Hai Số Mersenne Lũy Thừa Lớn: ƯCLN(2³⁰ − 1, 2¹⁸ − 1) = 2^{ƯCLN(30, 18)} − 1 = 63!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ở hệ nhị phân, <code>2³⁰ − 1</code> là dãy <b>30 chữ số 1</b>, còn <code>2¹⁸ − 1</code> là dãy <b>18 chữ số 1</b>!',
    '👣 <b>Bước 1/4:</b> Cắt bớt khối 18 chữ số 1 ở đầu của dãy 30 chữ số 1: <code>(2³⁰ − 1) − 2¹²(2¹⁸ − 1) = 2¹² − 1</code> (còn lại <b>12 chữ số 1</b>)!',
    '🔎 <b>Bước 2/4:</b> Lặp tiếp phép trừ dãy bit 1: từ <code>(18 chữ số 1, 12 chữ số 1)</code> rút xuống còn <code>(12 chữ số 1, 6 chữ số 1)</code>!',
    '📐 <b>Bước 3/4:</b> Dãy <code>12 chữ số 1</code> chia hết chẵn cho dãy <code>6 chữ số 1</code> (<code>111111111111₂ = 111111₂ × 1000001₂</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thuật toán Euclid diễn ra song song trên số mũ <code>ƯCLN(30, 18) = 6</code> ⇒ Đáp số <b>2⁶ − 1 = 63</b> (<code>111111₂</code>)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-315c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-315c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-315c-svg');
    function bitBar(x, y, len, color, label) {
      let boxes = '';
      for (let i = 0; i < len; i++) {
        boxes += `<rect x="${x + i * 11.5}" y="${y}" width="10" height="20" rx="2" fill="${color}" stroke="#0f172a" stroke-width="0.8"/>`;
      }
      return `${boxes}<text x="${x + len * 11.5 + 8}" y="${y + 15}" font-size="11.5" font-weight="900" fill="var(--fg)">${label}</text>`;
    }
    function render() {
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Euclid Trên Dãy Bit Toàn Số 1: ƯCLN(2ᵃ − 1, 2ᵇ − 1) = 2^{ƯCLN(a, b)} − 1</text>
        ${bitBar(20, 44, 30, 'rgba(56,189,248,0.75)', '2³⁰−1 (30 bit 1)')}
        ${bitBar(20, 76, 18, 'rgba(245,158,11,0.8)', '2¹⁸−1 (18 bit 1)')}
        ${st >= 1 ? bitBar(20, 114, 12, 'rgba(168,85,247,0.8)', 'Bước 1: 30 mod 18 = 12 bit 1 (2¹²−1)') : ''}
        ${st >= 2 ? bitBar(20, 148, 6, 'rgba(16,185,129,0.9)', 'Bước 2: 18 mod 12 = 6 bit 1 (2⁶−1 = 63)') : ''}
        <rect x="24" y="188" width="472" height="66" rx="11" fill="var(--card)" stroke="${st >= 4 ? '#10b981' : 'var(--border)'}" stroke-width="1.8"/>
        <text x="260" y="213" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">
          ${st < 3 ? 'Mỗi phép chia có dư ở số mũ a = bq + r khớp 1-1 với phép chia đa thức nhị phân!' : 'Bước 3: 12 mod 6 = 0 ⇒ 2¹² − 1 = (2⁶ − 1)(2⁶ + 1) chia hết hoàn toàn!'}
        </text>
        <text x="260" y="239" text-anchor="middle" font-size="15" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 ƯCLN(2³⁰ − 1, 2¹⁸ − 1) = 2⁶ − 1 = 63!' : 'ƯCLN(30, 18) = 6 ⇒ 111111₂ = 63'}
        </text>
      `;
      el.querySelector('#v15-315c-info').innerHTML = `Định lý lũy thừa Euclid: <code>ƯCLN(2³⁰ − 1, 2¹⁸ − 1) = 2^{ƯCLN(30, 18)} − 1 = 2⁶ − 1 =</code> <b>63</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('315-4', 'Cắt Tham Lam Hình Chữ Nhật Vàng Fibonacci 89 × 55: Xoắn Ốc Euclid Qua Đúng 10 Hình Vuông!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình chữ nhật Fibonacci <code>89 × 55</code> (<code>F₁₁ × F₁₀</code>); mỗi bước cắt ra hình vuông lớn nhất có thể bằng cạnh ngắn hiện tại!',
    '👣 <b>Bước 1/4:</b> Nhát #1 &amp; #2: cắt vuông <code>55 × 55</code> (còn <code>55 × 34</code>), cắt tiếp vuông <code>34 × 34</code> (còn <code>34 × 21</code>)!',
    '🔎 <b>Bước 2/4:</b> Nhát #3, #4, #5: chuỗi Fibonacci lùi đều mỗi nhịp 1 thương số <code>q = 1</code>: cắt các vuông cạnh <code>21</code>, <code>13</code>, <code>8</code>!',
    '📐 <b>Bước 3/4:</b> Nhát #6, #7, #8: xoắn ốc thu vào tâm với các hình vuông cạnh <code>5</code>, <code>3</code>, <code>2</code> (còn mảnh cuối <code>2 × 1</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mảnh <code>2 × 1</code> tách nốt thành <b>2 hình vuông 1 × 1</b> (do <code>2 ÷ 1 = 2</code>!) ⇒ Tổng cộng <code>8 + 2 =</code> <b>10 hình vuông</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-315d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-315d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-315d-svg');
    function render() {
      // Simulate greedy rectangle dissection of 89 x 55 scaled by sc = 3.2 (width 284.8, height 176)
      const sc = 3.28;
      let x = 26, y = 46, w = 89 * sc, h = 55 * sc;
      const sizes = [55, 34, 21, 13, 8, 5, 3, 2, 1, 1];
      const colors = ['#10b981','#38bdf8','#f59e0b','#a855f7','#fb7185','#2dd4bf','#60a5fa','#fbbf24','#c084fc','#34d399'];
      const lim = [0, 2, 5, 8, 10][st];
      let rects = `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="rgba(148,163,184,0.08)" stroke="var(--border-bright)" stroke-width="2"/>`;
      let cx = x, cy = y, cw = w, ch = h;
      for (let i = 0; i < lim; i++) {
        const s = sizes[i] * sc;
        const horiz = cw >= ch - 0.01;
        rects += `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}"
          fill="${colors[i]}33" stroke="${colors[i]}" stroke-width="1.8"/>`;
        if (sizes[i] >= 5) {
          rects += `<text x="${(cx + s/2).toFixed(1)}" y="${(cy + s/2 + 4).toFixed(1)}" text-anchor="middle" font-size="${sizes[i]>=13?12:9.5}" font-weight="900" fill="var(--fg)">${sizes[i]}²</text>`;
        }
        if (horiz) { cx += s; cw -= s; } else { cy += s; ch -= s; }
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Xoắn Ốc Hình Vuông Fibonacci 89 × 55 = Tổng Các Thương Số Euclid ∑qᵢ</text>
        ${rects}
        <rect x="334" y="46" width="168" height="176" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="418" y="70" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">10 HÌNH VUÔNG</text>
        <text x="418" y="94" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--fg)">55, 34, 21, 13, 8</text>
        <text x="418" y="116" text-anchor="middle" font-size="11.2" font-weight="800" fill="#38bdf8">5, 3, 2, 1, 1</text>
        <line x1="348" y1="132" x2="488" y2="132" stroke="var(--border)"/>
        <text x="418" y="156" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--muted)">Đã cắt: ${lim} / 10 vuông</text>
        <text x="418" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#fb7185">Lưu ý cuối: 2 ÷ 1 = 2 ô 1×1!</text>
        <text x="418" y="207" text-anchor="middle" font-size="14" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">${st >= 4 ? '🎯 Tổng = 10 vuông!' : 'Cắt dần theo thương Euclid'}</text>
        <text x="260" y="248" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--muted)">Kiểm chứng diện tích: 55²+34²+21²+13²+8²+5²+3²+2²+1²+1² = 4895 = 89 × 55 ✓</text>
      `;
      el.querySelector('#v15-315d-info').innerHTML = `Cắt tham lam chính là tổng các thương số của Thuật toán Euclid: <code>1+1+1+1+1+1+1+1 + 2 =</code> <b>10 hình vuông</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 316-1..4: CẤU TRÚC DỮ LIỆU CÂY NHỊ PHÂN BST & MÁY TRẠNG THÁI HỮU HẠN DFA
  // ==========================================================================
  ECAP.g8_bstdffsm = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khởi tạo Cây Tìm Kiếm Nhị Phân (<code>BST</code>) rỗng; chuẩn bị chèn tuần tự 7 khóa <code>[40, 20, 60, 10, 30, 25, 35]</code> (nhỏ hơn rẽ Trái, lớn hơn rẽ Phải, gốc có độ sâu <code>0</code>).',
    '👣 <b>Bước 1/4:</b> Chèn <code>40</code> làm Gốc (<code>d = 0</code>), rồi chèn <code>20 &lt; 40</code> sang con Trái (<code>d = 1</code>) và <code>60 &gt; 40</code> sang con Phải (<code>d = 1</code>)!',
    '🔎 <b>Bước 2/4:</b> Chèn <code>10</code> (<code>&lt; 40, &lt; 20 → d = 2</code>) và <code>30</code> (<code>&lt; 40, &gt; 20 → d = 2</code>) — hai con của nút <code>20</code>!',
    '📐 <b>Bước 3/4:</b> Chèn <code>25</code> và <code>35</code>: cả hai đều <code>&lt; 40</code> (Trái), <code>&gt; 20</code> (Phải tới 30), rồi <code>25</code> rẽ Trái và <code>35</code> rẽ Phải của <code>30</code> ở độ sâu <code>d = 3</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng độ sâu cả 7 nút: <b>0 + (1 + 1) + (2 + 2) + (3 + 3) = 12</b>!'
  ];

  REG.g8_bstdffsm = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-316a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌲 Số khóa đã chèn: <b id="v15-316a-lbl" class="readout-mono">0 / 7 khóa</b> (Nhấp nút cây để dò đường đi!)</span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="v15-316a-cnt" type="range" min="0" max="7" step="1" value="0" class="ctrl-slider" style="width:115px;" />
            <button type="button" id="v15-316a-plus" class="btn btn-primary stepper-btn">+1 Chèn khóa</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="v15-316a-info"></div>
      </div>
    `;
    let st = 0, cnt = 0, selNode = -1;
    const svg = el.querySelector('#v15-316a-svg'), cntIn = el.querySelector('#v15-316a-cnt');
    // Spacious full-width tree coordinates (no cramped right prose box!)
    const nodes = [
      { v: 40, d: 0, x: 260, y: 48,  p: -1, dir: 'Gốc' },
      { v: 20, d: 1, x: 164, y: 106, p: 0,  dir: '20 < 40 (Trái)' },
      { v: 60, d: 1, x: 356, y: 106, p: 0,  dir: '60 > 40 (Phải)' },
      { v: 10, d: 2, x: 92,  y: 168, p: 1,  dir: '10 < 20 (Trái)' },
      { v: 30, d: 2, x: 236, y: 168, p: 1,  dir: '30 > 20 (Phải)' },
      { v: 25, d: 3, x: 184, y: 230, p: 4,  dir: '25 < 30 (Trái)' },
      { v: 35, d: 3, x: 288, y: 230, p: 4,  dir: '35 > 30 (Phải)' }
    ];

    function pathSetOf(idx) {
      const s = new Set();
      let cur = idx;
      while (cur >= 0) { s.add(cur); cur = nodes[cur].p; }
      return s;
    }

    function render() {
      const hiSet = selNode >= 0 && selNode < cnt ? pathSetOf(selNode) : new Set();
      let edges = '', circles = '', sumD = 0;
      for (let i = 0; i < cnt; i++) {
        sumD += nodes[i].d;
        if (nodes[i].p >= 0) {
          const par = nodes[nodes[i].p];
          const onPath = hiSet.has(i) && hiSet.has(nodes[i].p);
          edges += `<line x1="${par.x}" y1="${par.y}" x2="${nodes[i].x}" y2="${nodes[i].y}"
            stroke="${onPath ? '#fbbf24' : '#38bdf8'}" stroke-width="${onPath ? 3.2 : 2.2}"/>`;
        }
      }
      for (let i = 0; i < cnt; i++) {
        const nd = nodes[i];
        const onPath = hiSet.has(i);
        circles += `
          <g data-nidx="${i}" style="cursor:pointer">
            <circle cx="${nd.x}" cy="${nd.y}" r="19"
              fill="${onPath ? 'rgba(245,158,11,0.34)' : 'rgba(16,185,129,0.26)'}"
              stroke="${onPath ? '#fbbf24' : '#10b981'}" stroke-width="${onPath ? 3 : 2.2}"/>
            <text x="${nd.x}" y="${nd.y + 4}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${nd.v}</text>
            <text x="${nd.x + 25}" y="${nd.y + 4}" font-size="10.8" font-weight="800" fill="#fbbf24">d=${nd.d}</text>
          </g>
        `;
      }
      const remKeys = nodes.slice(cnt).map(x => x.v).join(', ');
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">ACSL Binary Search Tree: Chèn [40, 20, 60, 10, 30, 25, 35] • Tổng Độ Sâu ∑d = ${sumD}</text>
        ${cnt === 0 ? `<text x="260" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="var(--muted)">Cây đang rỗng — Bấm "+1 Chèn khóa" hoặc "▶ Bước tiếp" để dựng cây!</text>` : ''}
        ${edges}
        ${circles}
        ${cnt > 0 && remKeys ? `<text x="415" y="232" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">Chờ chèn: [${remKeys}]</text>` : ''}
        ${cnt === 7 ? `<text x="422" y="206" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">🎯 ∑d = 12!</text>` : ''}
      `;
      svg.querySelectorAll('[data-nidx]').forEach(g => {
        g.addEventListener('click', () => { selNode = +g.getAttribute('data-nidx'); render(); });
      });
      el.querySelector('#v15-316a-lbl').textContent = `${cnt} / 7 khóa (∑d = ${sumD})`;
      if (selNode >= 0 && selNode < cnt) {
        const chain = Array.from(hiSet).reverse().map(idx => nodes[idx].v).join(' → ');
        el.querySelector('#v15-316a-info').innerHTML = `Đường tìm khóa <b>${nodes[selNode].v}</b>: <b>${chain}</b> (độ sâu <b>d = ${nodes[selNode].d}</b> nhánh rẽ • ${nodes[selNode].dir}).`;
      } else {
        el.querySelector('#v15-316a-info').innerHTML = `Đã chèn <b>${cnt}/7</b> nút • Tổng độ sâu hiện tại <b>∑d = ${sumD}</b>${cnt === 7 ? ' = <b>0 + 1 + 1 + 2 + 2 + 3 + 3 = 12</b>!' : '.'}`;
      }
    }

    cntIn.addEventListener('input', () => { cnt = +cntIn.value; selNode = cnt - 1; render(); });
    el.querySelector('#v15-316a-plus').addEventListener('click', () => {
      cnt = cnt < 7 ? cnt + 1 : 0;
      cntIn.value = String(cnt);
      selNode = cnt - 1;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      cnt = [0, 3, 5, 7, 7][s] || 0;
      cntIn.value = String(cnt);
      selNode = cnt > 0 ? cnt - 1 : -1;
      render();
    };
    render();
  };

  regVar('316-2', 'Khôi Phục Duyệt Hậu Thứ Tự (Postorder) Từ Preorder [1,2,4,5,3,6] & Inorder [4,2,5,1,6,3] → 452631!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đề cho Tiền tự <code>Pre = [1, 2, 4, 5, 3, 6]</code> (Gốc–Trái–Phải) và Trung tự <code>In = [4, 2, 5, 1, 6, 3]</code> (Trái–Gốc–Phải).',
    '👣 <b>Bước 1/4:</b> Phần tử đầu của <code>Pre</code> là <b>Gốc = 1</b>! Tìm <code>1</code> trong <code>In</code> chia đôi thành Cây con Trái <code>[4, 2, 5]</code> và Cây con Phải <code>[6, 3]</code>!',
    '🔎 <b>Bước 2/4:</b> Đệ quy nhánh Trái (<code>Pre=[2,4,5], In=[4,2,5]</code>): Gốc là <code>2</code>, con trái <code>4</code>, con phải <code>5</code> ⇒ Hậu tự nhánh Trái là <b>4 → 5 → 2</b>!',
    '📐 <b>Bước 3/4:</b> Đệ quy nhánh Phải (<code>Pre=[3,6], In=[6,3]</code>): Gốc là <code>3</code>, còn <code>6</code> đứng bên TRÁI của <code>3</code> trong <code>In</code> nên <code>6</code> là con Trái của <code>3</code> ⇒ Hậu tự nhánh Phải là <b>6 → 3</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ghép Hậu tự toàn cây (<code>Trái → Phải → Gốc</code>): <b>4 → 5 → 2 → 6 → 3 → 1</b> (chuỗi <b>452631</b>)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-316b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-316b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-316b-svg');
    function render() {
      const treeNodes = [
        { v: 1, x: 176, y: 54, ord: 6, show: 1 },
        { v: 2, x: 106, y: 118, ord: 3, show: 2 },
        { v: 3, x: 246, y: 118, ord: 5, show: 3 },
        { v: 4, x: 64,  y: 186, ord: 1, show: 2 },
        { v: 5, x: 148, y: 186, ord: 2, show: 2 },
        { v: 6, x: 204, y: 186, ord: 4, show: 3 }
      ];
      const edges = [[0,1,2],[0,2,3],[1,3,2],[1,4,2],[2,5,3]];
      let eHtml = '', nHtml = '';
      edges.forEach(([u, w, req]) => {
        if (st >= req) eHtml += `<line x1="${treeNodes[u].x}" y1="${treeNodes[u].y}" x2="${treeNodes[w].x}" y2="${treeNodes[w].y}" stroke="#38bdf8" stroke-width="2.3"/>`;
      });
      treeNodes.forEach(nd => {
        if (st >= nd.show) {
          nHtml += `
            <circle cx="${nd.x}" cy="${nd.y}" r="19" fill="${st >= 4 ? 'rgba(16,185,129,0.3)' : 'rgba(56,189,248,0.25)'}" stroke="${st >= 4 ? '#10b981' : '#38bdf8'}" stroke-width="2.3"/>
            <text x="${nd.x}" y="${nd.y + 5}" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${nd.v}</text>
            ${st >= 4 ? `<text x="${nd.x}" y="${nd.y + 34}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#d97706">#${nd.ord}</text>` : ''}
          `;
        }
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Khôi Phục Cây Nhị Phân Duy Nhất Từ Preorder + Inorder → Postorder</text>
        ${eHtml}
        ${nHtml}
        <rect x="306" y="46" width="196" height="196" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="404" y="72" text-anchor="middle" font-size="11.2" font-weight="800" fill="#38bdf8">Pre: [1 | 2,4,5 | 3,6]</text>
        <text x="404" y="96" text-anchor="middle" font-size="11.2" font-weight="800" fill="#fbbf24">In: [4,2,5 | 1 | 6,3]</text>
        <line x1="322" y1="112" x2="486" y2="112" stroke="var(--border)"/>
        <text x="404" y="136" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--fg)">Trái: 4 → 5 → 2</text>
        <text x="404" y="158" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--fg)">Phải: 6 (con trái) → 3</text>
        <text x="404" y="180" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--fg)">Gốc cuối: 1</text>
        <text x="404" y="216" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">${st >= 4 ? '🎯 452631!' : 'Postorder = ?'}</text>
      `;
      el.querySelector('#v15-316b-info').innerHTML = `Đầu <code>Preorder</code> chỉ định Gốc, <code>Inorder</code> chẻ đôi Trái/Phải ⇒ Hậu thứ tự duy nhất là <b>452631</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('316-3', 'Máy Trạng Thái Hữu Hạn DFA 3 Đỉnh {S₀, S₁, S₂} Kiểm Tra Chia Hết Cho 3 Trên Xâu 1101001₂ → k = 0!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Máy Otomat <code>DFA</code> xuất phát tại <code>S₀</code>; quy tắc đọc bit <code>b</code> chuyển <code>S<sub>r</sub> → S<sub>(2r + b) mod 3</sub></code> trên xâu <code>1101001</code>!',
    '👣 <b>Bước 1/4:</b> Đọc 2 bit đầu <code>"11"</code>: từ <code>S₀ —(1)→ S₁ —(1)→ S₀</code> (vì <code>11₂ = 3 ≡ 0 mod 3</code>)!',
    '🔎 <b>Bước 2/4:</b> Đọc tiếp 2 bit <code>"01"</code>: từ <code>S₀ —(0)→ S₀ —(1)→ S₁</code> (tiền tố <code>1101₂ = 13 ≡ 1 mod 3</code>)!',
    '📐 <b>Bước 3/4:</b> Đọc tiếp 2 bit <code>"00"</code>: từ <code>S₁ —(0)→ S₂ —(0)→ S₁</code> (tiền tố <code>110100₂ = 52 ≡ 1 mod 3</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đọc bit cuối <code>"1"</code>: từ <code>S₁ —(1)→ S₀</code> (vì <code>1101001₂ = 105 = 3 × 35 ≡ 0 mod 3</code>) ⇒ Dừng tại <b>k = 0</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-316c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🤖 Đã đọc: <b id="v15-316c-lbl" class="readout-mono">0 / 7 bit (Đang ở S₀)</b></span>
          <button type="button" id="v15-316c-step" class="btn btn-primary stepper-btn">▶ Đọc +1 bit tiếp theo</button>
          <button type="button" id="v15-316c-rst" class="btn stepper-btn">↺ Về S₀</button>
        </div>
        <div class="readout-box readout-mono" id="v15-316c-info"></div>
      </div>
    `;
    const bits = [1, 1, 0, 1, 0, 0, 1];
    let step = 0;
    const svg = el.querySelector('#v15-316c-svg');
    function render() {
      let cur = 0, val = 0;
      for (let i = 0; i < step; i++) { val = val * 2 + bits[i]; cur = (2 * cur + bits[i]) % 3; }
      const pos = [[96, 134], [254, 72], [254, 198]];
      const tape = bits.map((b, i) => {
        const done = i < step;
        const just = i === step - 1;
        return `<rect x="${338 + i * 23}" y="68" width="20" height="28" rx="4"
          fill="${just ? 'rgba(250,204,21,0.35)' : (done ? 'rgba(16,185,129,0.25)' : 'var(--card)')}"
          stroke="${just ? '#d97706' : (done ? '#10b981' : 'var(--border)')}" stroke-width="1.6"/>
          <text x="${348 + i * 23}" y="87" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${b}</text>`;
      }).join('');
      const stCircles = [0, 1, 2].map(r => `
        <circle cx="${pos[r][0]}" cy="${pos[r][1]}" r="26"
          fill="${cur === r ? 'rgba(16,185,129,0.34)' : 'var(--card)'}"
          stroke="${cur === r ? '#10b981' : '#38bdf8'}" stroke-width="${cur === r ? 3 : 1.8}"/>
        <text x="${pos[r][0]}" y="${pos[r][1] + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">S_${r}</text>
      `).join('');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Máy Otomat DFA Tính Số Dư Nhị Phân Chia Cho 3: r ↦ (2r + b) mod 3</text>
        <path d="M 118 118 Q 176 74 228 74" fill="none" stroke="#fbbf24" stroke-width="2"/><text x="172" y="76" font-size="11" font-weight="900" fill="#fbbf24">1</text>
        <path d="M 230 88 Q 176 122 122 132" fill="none" stroke="#fbbf24" stroke-width="2"/><text x="180" y="124" font-size="11" font-weight="900" fill="#fbbf24">1</text>
        <path d="M 266 98 Q 286 135 266 172" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="286" y="138" font-size="11" font-weight="900" fill="#38bdf8">0</text>
        <path d="M 242 172 Q 222 135 242 98" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="218" y="138" font-size="11" font-weight="900" fill="#38bdf8">0</text>
        <circle cx="56" cy="134" r="14" fill="none" stroke="#38bdf8" stroke-width="1.8"/><text x="36" y="138" font-size="11" font-weight="900" fill="#38bdf8">0↺</text>
        <circle cx="294" cy="198" r="14" fill="none" stroke="#fbbf24" stroke-width="1.8"/><text x="304" y="202" font-size="11" font-weight="900" fill="#fbbf24">↺1</text>
        ${stCircles}
        <rect x="328" y="42" width="180" height="196" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="418" y="60" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--muted)">BĂNG BIT ĐẦU VÀO</text>
        ${tape}
        <text x="418" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Giá trị tiền tố: ${val}</text>
        <text x="418" y="150" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">${val} mod 3 = ${cur}</text>
        <line x1="342" y1="168" x2="494" y2="168" stroke="var(--border)"/>
        <text x="418" y="204" text-anchor="middle" font-size="15" font-weight="900" fill="${step === 7 ? '#10b981' : '#d97706'}">
          ${step === 7 ? '🎯 Dừng ở S₀ ⇒ k = 0!' : `Trạng thái: S_${cur}`}
        </text>
      `;
      el.querySelector('#v15-316c-lbl').textContent = `${step} / 7 bit (Đang ở S_${cur})`;
      el.querySelector('#v15-316c-info').innerHTML = `Tiền tố đã đọc có giá trị thập phân <b>${val} ≡ ${cur} (mod 3)</b> • Khi đọc hết <code>1101001₂ = 105</code> máy dừng tại <b>k = 0</b>!`;
    }
    el.querySelector('#v15-316c-step').addEventListener('click', () => { step = step < 7 ? step + 1 : 0; render(); });
    el.querySelector('#v15-316c-rst').addEventListener('click', () => { step = 0; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      step = [0, 2, 4, 6, 7][s] || 0;
      render();
    };
    render();
  });

  regVar('316-4', 'Máy Otomat Có Hố Bẫy Từ Chối C (Khi Gặp "11"): Quy Hoạch Động 64 − 21 = 43 Xâu 6-Bit Bị Từ Chối!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Máy <code>DFA</code> 3 đỉnh <code>A</code> (khởi đầu), <code>B</code> (vừa gặp bit 1), và <code>C</code> (<b>Hố bẫy từ chối</b> khóa chặt mọi xâu có <code>"11"</code>)!',
    '👣 <b>Bước 1/4:</b> Quy hoạch động số xâu độ dài <code>k</code> tại <code>(A, B, C)</code>: <code>k=1 → (1,1,0)</code>; <code>k=2 → (2,1,1)</code> (xâu <code>11</code> đầu tiên sập bẫy C)!',
    '🔎 <b>Bước 2/4:</b> Mở tới <code>k = 4</code>: <code>aₖ = a_{k−1} + b_{k−1}</code>, <code>bₖ = a_{k−1}</code>, <code>cₖ = b_{k−1} + 2c_{k−1}</code> cho <code>k=3:(3,2,3) → k=4:(5,3,8)</code>!',
    '📐 <b>Bước 3/4:</b> Tại <code>k = 5</code>: <code>(8, 5, 19)</code> (tổng <code>8 + 5 + 19 = 32 = 2⁵</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>k = 6</code>: <code>(13, 8, 43)</code> — có <code>13 + 8 = 21</code> xâu Fibonacci thoát bẫy và đúng <b>64 − 21 = 43 xâu bị từ chối</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-316d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-316d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-316d-svg');
    const dp = [[1,0,0],[1,1,0],[2,1,1],[3,2,3],[5,3,8],[8,5,19],[13,8,43]];
    function render() {
      const maxK = [0, 2, 4, 5, 6][st];
      let rows = '';
      for (let k = 0; k <= maxK; k++) {
        const y = 66 + k * 27;
        const hi = k === 6;
        rows += `
          <rect x="240" y="${y - 16}" width="260" height="23" rx="4" fill="${hi ? 'rgba(244,63,94,0.24)' : 'rgba(148,163,184,0.08)'}"/>
          <text x="262" y="${y}" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--muted)">k=${k}</text>
          <text x="316" y="${y}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#10b981">${dp[k][0]}</text>
          <text x="372" y="${y}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">${dp[k][1]}</text>
          <text x="430" y="${y}" text-anchor="middle" font-size="12" font-weight="900" fill="#fb7185">${dp[k][2]}</text>
          <text x="480" y="${y}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">/${1 << k}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Otomat Hố Bẫy Từ Chối C (Cấm "11") — Bảng Quy Hoạch Động (aₖ, bₖ, cₖ)</text>
        <circle cx="56" cy="96" r="24" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="2.2"/>
        <text x="56" y="101" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">A</text>
        <circle cx="164" cy="96" r="24" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="164" y="101" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">B</text>
        <circle cx="110" cy="198" r="26" fill="rgba(244,63,94,0.3)" stroke="#f43f5e" stroke-width="2.6"/>
        <text x="110" y="196" text-anchor="middle" font-size="12" font-weight="900" fill="#ffe4e6">BẪY C</text>
        <text x="110" y="211" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fda4af">0,1 ↺</text>
        <line x1="80" y1="88" x2="140" y2="88" stroke="#fbbf24" stroke-width="2"/><text x="110" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#fbbf24">1 →</text>
        <line x1="140" y1="106" x2="80" y2="106" stroke="#38bdf8" stroke-width="2"/><text x="110" y="121" text-anchor="middle" font-size="11" font-weight="900" fill="#38bdf8">← 0</text>
        <line x1="152" y1="118" x2="123" y2="174" stroke="#f43f5e" stroke-width="2.4"/><text x="150" y="152" font-size="11.5" font-weight="900" fill="#fb7185">1 ↘</text>
        <text x="262" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="var(--muted)">Độ dài</text>
        <text x="316" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Đỉnh A</text>
        <text x="372" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#38bdf8">Đỉnh B</text>
        <text x="430" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#fb7185">Bẫy C</text>
        ${rows}
      `;
      el.querySelector('#v15-316d-info').innerHTML = `Tại <code>k = 6</code>: <code>a₆ = 13, b₆ = 8</code> (<code>21</code> xâu hợp lệ) và <b>c₆ = 5 + 2×19 = 43 xâu bị từ chối</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 413-1..4: PHƯƠNG TRÌNH NGHIỆM NGUYÊN ĐỀ CHUYÊN LAM SƠN & PHAN BỘI CHÂU
  // ==========================================================================
  ECAP.g9_vnchuyendioph = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đề Chuyên Toán Lam Sơn – Thanh Hóa 2024–2025: Đường cong bậc hai <code>5(x² + xy + y²) = 7(x + 2y)</code> là một <b>hình Elip khép kín</b> trên mặt phẳng tọa độ!',
    '👣 <b>Bước 1/4:</b> Viết thành tam thức bậc hai theo <code>x</code>: <code>5x² + (5y − 7)x + (5y² − 14y) = 0</code> ⇒ Điều kiện có nghiệm thực <code>Δₓ = −75y² + 210y + 49 ≥ 0</code> khóa cứng miền <code>1 ≤ y ≤ 3</code>!',
    '🔎 <b>Bước 2/4:</b> Hoặc tính <code>Δᵧ</code> theo <code>x</code> còn thần tốc hơn: <code>Δᵧ = (5x − 14)² − 20(5x² − 7x) = −75x² + 196 ≥ 0</code> ⇒ Chặn thẳng <code>|x| ≤ 1</code> nên <code>x ∈ ℤ⁺</code> chỉ có thể <b>x = 1</b>!',
    '📐 <b>Bước 3/4:</b> Cảnh báo bẫy tại <code>y = 3</code>: tuy <code>Δₓ = 4 = 2²</code> chính phương và đi qua điểm nguyên <code>(−1, 3)</code>, nhưng <code>x = −1 &lt; 0</code> bị loại vì đề yêu cầu <b>nguyên dương</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong góc phần tư nguyên dương <code>x, y ≥ 1</code> chỉ có duy nhất điểm lưới <b>(1, 2)</b> nằm trên Elip ⇒ Tổng <b>x + y = 1 + 2 = 3</b>!'
  ];

  REG.g9_vnchuyendioph = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-413a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎯 Nhấp / Kéo đầu dò lưới nguyên: <b id="v15-413a-ptlbl" class="readout-mono">(1, 2) ★</b></span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" id="v15-413a-b12" class="btn btn-primary stepper-btn">★ (1, 2) Nguyên dương</button>
            <button type="button" id="v15-413a-bm13" class="btn btn-amber stepper-btn">⚠ (−1, 3) Bẫy x âm</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="v15-413a-info"></div>
      </div>
    `;
    let st = 0, px = 1, py = 2, dragging = false;
    const svg = el.querySelector('#v15-413a-svg');
    // Wide spacious coordinate stage (no giant prose box eating 45% of the SVG!)
    const ox = 166, oy = 216, sc = 44;
    const toSvg = (x, y) => [ox + x * sc, oy - y * sc];

    function render() {
      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const t = (2 * Math.PI * i) / 120;
        const u = 14 * Math.cos(t);
        const v = (14 / Math.sqrt(3)) * Math.sin(t);
        const y = (v + 7) / 5;
        const x = (u - v) / 10;
        const p = toSvg(x, y);
        pts.push(`${p[0].toFixed(1)},${p[1].toFixed(1)}`);
      }
      let grid = '', latticeDots = '';
      for (let gx = -2; gx <= 3; gx++) {
        const [sx] = toSvg(gx, 0);
        grid += `<line x1="${sx}" y1="30" x2="${sx}" y2="254" stroke="${gx === 0 ? 'var(--border-bright)' : 'rgba(148,163,184,0.16)'}" stroke-width="${gx === 0 ? 1.8 : 1}"/>`;
        if (gx !== 0) grid += `<text x="${sx}" y="${oy + 14}" text-anchor="middle" font-size="10" fill="var(--muted)">${gx}</text>`;
      }
      for (let gy = -1; gy <= 4; gy++) {
        const [, sy] = toSvg(0, gy);
        grid += `<line x1="48" y1="${sy}" x2="328" y2="${sy}" stroke="${gy === 0 ? 'var(--border-bright)' : 'rgba(148,163,184,0.16)'}" stroke-width="${gy === 0 ? 1.8 : 1}"/>`;
        if (gy !== 0) grid += `<text x="${ox - 8}" y="${sy + 3}" text-anchor="end" font-size="10" fill="var(--muted)">${gy}</text>`;
      }
      for (let gx = -2; gx <= 3; gx++) {
        for (let gy = 0; gy <= 4; gy++) {
          const [sx, sy] = toSvg(gx, gy);
          const onCurve = 5 * (gx * gx + gx * gy + gy * gy) === 7 * (gx + 2 * gy);
          latticeDots += `<circle data-gp="${gx},${gy}" cx="${sx}" cy="${sy}" r="${onCurve ? 5 : 3.2}"
            fill="${onCurve ? (gx > 0 && gy > 0 ? '#10b981' : '#f43f5e') : 'rgba(148,163,184,0.35)'}" style="cursor:pointer"/>`;
        }
      }

      const lhs = 5 * (px * px + px * py + py * py);
      const rhs = 7 * (px + 2 * py);
      const deltaX = -75 * py * py + 210 * py + 49;
      const hit = lhs === rhs;
      const posHit = hit && px > 0 && py > 0;
      const [prX, prY] = toSvg(px, py);
      const [bxMin] = toSvg(-14 / Math.sqrt(75), 0), [bxMax] = toSvg(14 / Math.sqrt(75), 0);
      const [, ySliceSvg] = toSvg(0, py);

      el.querySelector('#v15-413a-ptlbl').textContent = `(${px}, ${py}) ${posHit ? '★ Nghiệm nguyên dương!' : (hit ? '⚠ Trên Elip nhưng không nguyên dương' : '✗ Ngoài Elip')}`;

      svg.innerHTML = `
        <text x="260" y="19" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Đề Chuyên Lam Sơn 2024–2025: Elip 5(x² + xy + y²) = 7(x + 2y) — Dò Điểm Lưới Nguyên!</text>
        ${grid}
        <line x1="48" y1="${ySliceSvg}" x2="328" y2="${ySliceSvg}" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.75"/>
        ${st >= 2 ? `<line x1="${bxMin.toFixed(1)}" y1="30" x2="${bxMin.toFixed(1)}" y2="254" stroke="#fbbf24" stroke-dasharray="4 3" stroke-width="1.6"/>
                     <line x1="${bxMax.toFixed(1)}" y1="30" x2="${bxMax.toFixed(1)}" y2="254" stroke="#fbbf24" stroke-dasharray="4 3" stroke-width="1.6"/>` : ''}
        <polygon points="${pts.join(' ')}" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.6"/>
        ${latticeDots}
        <!-- Active Draggable Lattice Probe -->
        <circle class="viz-drag-halo" cx="${prX}" cy="${prY}" r="12.5" fill="none" stroke="${posHit ? '#10b981' : '#fbbf24'}" stroke-width="2"/>
        <circle class="viz-drag-handle" cx="${prX}" cy="${prY}" r="6.8" fill="${posHit ? '#10b981' : (hit ? '#f43f5e' : '#fbbf24')}" stroke="#ffffff" stroke-width="2"/>
        <text x="${prX + 11}" y="${prY - 7}" font-size="12" font-weight="900" fill="${posHit ? '#10b981' : 'var(--fg)'}">(${px}, ${py})${posHit ? ' ★' : ''}</text>
        <!-- Clean Floating Readout on Right Margin (No Heavy Box!) -->
        <text x="348" y="64" font-size="12.2" font-weight="900" fill="#fbbf24">Đang xét (${px}, ${py}):</text>
        <text x="348" y="92" font-size="12" font-weight="800" fill="var(--fg)">VT = 5(x²+xy+y²) = ${lhs}</text>
        <text x="348" y="116" font-size="12" font-weight="800" fill="#38bdf8">VP = 7(x + 2y) = ${rhs}</text>
        <text x="348" y="142" font-size="12.2" font-weight="900" fill="${hit ? '#10b981' : '#fb7185'}">${hit ? 'VT = VP (Thuộc Elip ✓)' : `Lệch VT − VP = ${lhs - rhs}`}</text>
        <line x1="348" y1="158" x2="500" y2="158" stroke="var(--border)"/>
        <text x="348" y="182" font-size="11.5" font-weight="800" fill="var(--muted)">Tại y = ${py}: Δₓ = ${deltaX} ${deltaX >= 0 ? '≥ 0' : '< 0'}</text>
        <text x="348" y="214" font-size="13.8" font-weight="900" fill="#10b981">${posHit || st >= 4 ? '🎯 (1, 2) ⇒ x + y = 3!' : 'Miền x ∈ ℤ⁺ khóa x = 1'}</text>
      `;

      el.querySelector('#v15-413a-info').innerHTML = posHit
        ? `Tại <b>(1, 2)</b>: <code>VT = 5(1 + 2 + 4) = 35 = 7(1 + 4) = VP</code> và <code>x, y ∈ ℤ⁺</code> ⇒ Nghiệm nguyên dương duy nhất, <b>x + y = 3</b>!`
        : `Tại <b>(${px}, ${py})</b>: <code>VT = ${lhs}</code>, <code>VP = ${rhs}</code> • <code>Δₓ(${py}) = −75(${py})² + 210(${py}) + 49 = ${deltaX}</code>.`;
    }

    function snapFromEvent(e) {
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      const gx = Math.round((sx - ox) / sc);
      const gy = Math.round((oy - sy) / sc);
      if (gx >= -2 && gx <= 3 && gy >= -1 && gy <= 4) {
        px = gx; py = gy;
        render();
      }
    }

    svg.addEventListener('pointerdown', (e) => {
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      if (sx <= 338) {
        dragging = true;
        svg.setPointerCapture(e.pointerId);
        snapFromEvent(e);
        e.preventDefault();
      }
    });
    svg.addEventListener('pointermove', (e) => { if (dragging) snapFromEvent(e); });
    svg.addEventListener('pointerup', () => { dragging = false; });
    svg.addEventListener('pointercancel', () => { dragging = false; });

    el.querySelector('#v15-413a-b12').addEventListener('click', () => { px = 1; py = 2; st = 4; render(); });
    el.querySelector('#v15-413a-bm13').addEventListener('click', () => { px = -1; py = 3; st = Math.max(st, 3); render(); });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      if (s === 0) { px = 2; py = 2; }
      else if (s === 3) { px = -1; py = 3; }
      else { px = 1; py = 2; }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  regVar('413-2', 'Mở Rộng Ý b Chuyên Lam Sơn (n = 12): Ước d | 3n² = 432 Để n² + d Chính Phương → Kẹp k² + 3k = t² Khóa k = 1, d = 432!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>n = 12</code> (<code>n² = 144, 3n² = 432</code>); tìm ước dương <code>d | 432</code> sao cho <code>144 + d = m²</code> là số chính phương!',
    '👣 <b>Bước 1/4:</b> Đặt thương số nguyên dương <code>k = 3n² / d ≥ 1</code> (tức <code>kd = 3n²</code>), nhân hai vế với <code>k²</code>: <b>n²(k² + 3k) = (km)² ⇒ k² + 3k = t²</b>!',
    '🔎 <b>Bước 2/4:</b> Kẹp giữa hai bình phương liên tiếp: với mọi <b>k ≥ 2</b>, ta luôn có <code>(k + 1)² = k² + 2k + 1 &lt; k² + 3k &lt; k² + 4k + 4 = (k + 2)²</code> (rơi trọn vào khe hở không có số chính phương)!',
    '📐 <b>Bước 3/4:</b> Duy nhất tại <b>k = 1</b> biểu thức thoát khỏi khe kẹp vì chạm đúng biên phải: <code>1² + 3(1) = 4 = 2²</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với <code>k = 1</code> và <code>n = 12</code>: <b>d = 3n² / 1 = 432</b> (kiểm tra: <code>144 + 432 = 576 = 24²</code> ✓)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-413b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-413b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-413b-svg');
    function render() {
      let rows = '';
      for (let k = 1; k <= 5; k++) {
        const y = 74 + (k - 1) * 32;
        const lo = (k + 1) * (k + 1), mid = k * k + 3 * k, hi = (k + 2) * (k + 2);
        const ok = k === 1;
        rows += `
          <rect x="28" y="${y - 17}" width="464" height="26" rx="6" fill="${ok && st>=3 ? 'rgba(16,185,129,0.26)' : 'rgba(148,163,184,0.08)'}" stroke="${ok && st>=3 ? '#10b981' : 'var(--border)'}"/>
          <text x="64" y="${y}" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">k = ${k}</text>
          <text x="172" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">(k+1)² = ${lo}</text>
          <text x="294" y="${y}" text-anchor="middle" font-size="12" font-weight="900" fill="${ok ? '#10b981' : '#fb7185'}">k²+3k = ${mid} ${ok ? '= 2² ✓' : '(kẹt giữa!)'}</text>
          <text x="430" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">(k+2)² = ${hi}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Kỹ Thuật Kẹp Bình Phương: n² + 3n²/k = m² ⇔ k² + 3k = t²</text>
        <text x="260" y="44" text-anchor="middle" font-size="11.3" font-weight="700" fill="#38bdf8">Với mọi k ≥ 2: (k + 1)² &lt; k² + 3k &lt; (k + 2)² ⇒ Vô nghiệm!</text>
        ${rows}
        <text x="260" y="250" text-anchor="middle" font-size="14.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 Duy nhất k = 1 ⇒ d = 3 × 12² = 432 (144 + 432 = 24² ✓)!' : 'So sánh đề gốc d | 2n²: k² < k² + 2k < (k+1)² với mọi k ≥ 1 (0 nghiệm)'}
        </text>
      `;
      el.querySelector('#v15-413b-info').innerHTML = `Đổi biến thương số <code>k = 3n²/d</code> triệt tiêu hoàn toàn <code>n</code>, khóa cứng <code>k = 1</code> ⇒ <b>d = 432</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('413-3', 'Đề Chuyên Phan Bội Châu – Nghệ An 2024–2025: (x − 2y)(x² + xy + 2y²) = y + 1 Có Đúng 2 Nghiệm Nguyên!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đề Chuyên Phan Bội Châu 2024–2025: Tìm mọi nghiệm nguyên <code>(x, y) ∈ ℤ²</code> của <code>x³ = 4y³ + x²y + y + 1</code>!',
    '👣 <b>Bước 1/4:</b> Gom phần đồng bậc bậc ba sang vế trái và phân tích nhân tử: <b>(x − 2y)(x² + xy + 2y²) = y + 1</b>!',
    '🔎 <b>Bước 2/4:</b> Xét riêng điểm triệt tiêu <code>y + 1 = 0 ⇔ y = −1</code>: khi đó <code>x − 2y = 0 ⇒ x = −2</code> cho nghiệm âm <b>(−2, −1)</b>!',
    '📐 <b>Bước 3/4:</b> Khi <code>y ≠ −1</code> thì <code>|x − 2y| ≥ 1</code> ⇒ Parabol bậc hai <code>7y²/4 ≤ x² + xy + 2y² ≤ |y + 1|</code> đè bẹp đường thẳng bậc nhất, ép <code>y ∈ {0, 1}</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>y = 0 ⇒ x³ = 1 ⇒ (1, 0)</code>; tại <code>y = 1</code> vô nghiệm ⇒ Có chính xác <b>2 cặp nghiệm nguyên</b> <code>(−2, −1)</code> và <code>(1, 0)</code>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-413c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-413c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-413c-svg');
    function render() {
      // Compare 7y^2 vs 4|y+1| for y = -3..3
      const ys = [-3, -2, -1, 0, 1, 2, 3];
      let cols = '';
      ys.forEach((yv, idx) => {
        const x = 44 + idx * 66;
        const lhs = 7 * yv * yv;
        const rhs = 4 * Math.abs(yv + 1);
        const h1 = Math.min(130, lhs * 2.1);
        const h2 = Math.min(130, rhs * 2.1);
        const valid = (yv === -1) || (lhs <= rhs);
        cols += `
          <rect x="${x - 16}" y="${194 - h1}" width="14" height="${h1}" rx="2" fill="rgba(244,63,94,0.7)"/>
          <rect x="${x + 2}" y="${194 - h2}" width="14" height="${h2}" rx="2" fill="rgba(56,189,248,0.8)"/>
          <text x="${x}" y="212" text-anchor="middle" font-size="11" font-weight="900" fill="${valid ? '#10b981' : 'var(--muted)'}">y=${yv}</text>
          <text x="${x}" y="227" text-anchor="middle" font-size="9.8" font-weight="800" fill="${valid ? '#d97706' : 'var(--muted)'}">${yv===-1?'0=0★':(valid?'Xét!':'7y²>4|y+1|')}</text>
        `;
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Đề Chuyên Phan Bội Châu 2024–2025: 7y² (Đỏ) Đè Bẹp 4|y + 1| (Xanh) Khi |y| ≥ 2</text>
        <text x="260" y="42" text-anchor="middle" font-size="11.3" font-weight="800" fill="#fbbf24">(x − 2y)(x² + xy + 2y²) = y + 1 &nbsp;•&nbsp; x² + xy + 2y² = (x + y/2)² + 7y²/4</text>
        <line x1="24" y1="194" x2="496" y2="194" stroke="var(--border)" stroke-width="1.5"/>
        ${cols}
        <text x="260" y="254" text-anchor="middle" font-size="13.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#38bdf8'}">
          ${st >= 4 ? '🎯 Đúng 2 cặp nghiệm nguyên: (−2, −1) và (1, 0)!' : 'Chỉ 3 giá trị y ∈ {−1, 0, 1} lọt qua hàng rào bậc hai!'}
        </text>
      `;
      el.querySelector('#v15-413c-info').innerHTML = `Nhân tử bậc hai xác định dương <code>≥ 7y²/4</code> chặn đứng mọi <code>|y| ≥ 2</code>; kiểm tra <code>y ∈ {−1, 0, 1}</code> chốt đúng <b>2 cặp nghiệm nguyên</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('413-4', 'Kẹp Giữa Hai Lập Phương Liên Tiếp Trên Toàn Tập ℤ: x³ < x³ + 2x² + 3x + 2 < (x + 2)³ → Tổng Giá Trị y = 2!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm mọi nghiệm nguyên <code>(x, y) ∈ ℤ²</code> của <code>y³ = x³ + 2x² + 3x + 2</code> và tính tổng các giá trị <code>y</code>!',
    '👣 <b>Bước 1/4:</b> So với cận dưới <code>x³</code>: hiệu <code>y³ − x³ = 2x² + 3x + 2 = 2(x + 3/4)² + 7/8 &gt; 0</code> với <b>MỌI x ∈ ℝ</b> ⇒ Luôn có <b>y³ &gt; x³</b>!',
    '🔎 <b>Bước 2/4:</b> So với cận trên <code>(x + 1)³ = x³ + 3x² + 3x + 1</code>: hiệu <code>(x + 1)³ − y³ = x² − 1 &gt; 0</code> với mọi <b>|x| ≥ 2</b>!',
    '📐 <b>Bước 3/4:</b> Vì hàm <code>t ↦ t³</code> đồng biến nghiêm ngặt trên cả số âm lẫn số dương, nên với mọi <code>|x| ≥ 2</code> ta có <code>x &lt; y &lt; x + 1</code> (vô nghiệm nguyên)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử <code>x ∈ {−1, 0, 1}</code>: <code>x = −1 ⇒ y³ = 0 ⇒ (−1, 0)</code>; <code>x = 0 ⇒ y³ = 2</code> (loại); <code>x = 1 ⇒ y³ = 8 ⇒ (1, 2)</code> ⇒ Tổng các giá trị <code>y</code> là <b>0 + 2 = 2</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-413d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-413d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-413d-svg');
    function render() {
      const xs = [-3, -2, -1, 0, 1, 2, 3];
      let rows = '';
      xs.forEach((xv, idx) => {
        const y = 66 + idx * 25;
        const lo = xv ** 3, val = xv ** 3 + 2 * xv * xv + 3 * xv + 2, hi = (xv + 1) ** 3;
        const hit = xv === -1 || xv === 1;
        rows += `
          <rect x="28" y="${y - 15}" width="464" height="21" rx="4" fill="${hit && st>=3 ? 'rgba(16,185,129,0.25)' : 'rgba(148,163,184,0.07)'}"/>
          <text x="66" y="${y}" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fg)">x = ${xv}</text>
          <text x="164" y="${y}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">x³ = ${lo}</text>
          <text x="284" y="${y}" text-anchor="middle" font-size="11.5" font-weight="900" fill="${hit ? '#10b981' : '#fbbf24'}">y³ = ${val}${xv===-1?' = 0³ ★':(xv===1?' = 2³ ★':'')}</text>
          <text x="418" y="${y}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">(x+1)³ = ${hi}</text>
        `;
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Nguyên Lý Kẹp Lập Phương: x³ &lt; x³ + 2x² + 3x + 2 &lt; (x + 1)³ Với Mọi |x| ≥ 2</text>
        <text x="260" y="41" text-anchor="middle" font-size="11.2" font-weight="700" fill="#38bdf8">Hiệu dưới: 2(x + 3/4)² + 7/8 &gt; 0 ∀x &nbsp;|&nbsp; Hiệu trên: (x+1)³ − y³ = x² − 1 &gt; 0 ∀|x| ≥ 2</text>
        ${rows}
        <text x="260" y="254" text-anchor="middle" font-size="14" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 Nghiệm (−1, 0) & (1, 2) ⇒ Tổng các giá trị y = 0 + 2 = 2!' : 'Tại x = ±1 chạm khít biên trên y = x + 1!'}
        </text>
      `;
      el.querySelector('#v15-413d-info').innerHTML = `Kẹp chặt giữa <code>x³</code> và <code>(x + 1)³</code> với mọi <code>|x| ≥ 2</code>; xét <code>x ∈ {−1, 0, 1}</code> tìm được <code>y ∈ {0, 2}</code> ⇒ Tổng bằng <b>2</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 414-1..4: CEMC WATERLOO FRYER — ĐỊNH LÝ ZECKENDORF, LƯỚI CHÉO & SYLVESTER
  // ==========================================================================
  ECAP.g9_fryerzeck = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Định lý Zeckendorf (Waterloo Fryer): Biểu diễn duy nhất <code>N = 100</code> thành tổng các số Fibonacci không kề nhau từ dãy <code>F₁=1, F₂=2, F₃=3, F₄=5, F₅=8, F₆=13, F₇=21, F₈=34, F₉=55, F₁₀=89</code>!',
    '👣 <b>Bước 1/4:</b> Tham lam chọn số Fibonacci lớn nhất <code>≤ 100</code>: bắt buộc phải lấy <b>F₁₀ = 89</b> (vì tổng các số không kề nhau từ <code>F₁..F₉</code> tối đa chỉ là <code>F₁₀ − 1 = 88 &lt; 100</code>)!',
    '🔎 <b>Bước 2/4:</b> Phần dư <code>100 − 89 = 11</code>: số Fibonacci lớn nhất <code>≤ 11</code> là <b>F₅ = 8</b> (cách xa <code>F₁₀</code> nên không kề nhau)!',
    '📐 <b>Bước 3/4:</b> Phần dư cuối <code>11 − 8 = 3</code> chính là <b>F₃ = 3</b> ⇒ <code>100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng các chỉ số duy nhất của biểu diễn Zeckendorf là <b>10 + 5 + 3 = 18</b>!'
  ];

  REG.g9_fryerzeck = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-414a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌻 Thử phân tích Zeckendorf cho N = <b id="v15-414a-lbl" class="readout-mono">100</b></span>
          <input id="v15-414a-n" type="range" min="1" max="143" value="100" class="ctrl-slider" style="max-width:210px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-414a-info"></div>
      </div>
    `;
    const F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
    let N = 100;
    const svg = el.querySelector('#v15-414a-svg'), sl = el.querySelector('#v15-414a-n');
    function render() {
      let rem = N;
      const chosen = new Set();
      const idxList = [], valList = [];
      for (let i = 9; i >= 0; i--) {
        if (F[i] <= rem) { chosen.add(i); rem -= F[i]; idxList.push(i + 1); valList.push(F[i]); }
      }
      const idxSum = idxList.reduce((a, b) => a + b, 0);
      let cards = '';
      for (let i = 0; i < 10; i++) {
        const x = 16 + i * 49.2;
        const hit = chosen.has(i);
        cards += `
          <rect x="${x.toFixed(1)}" y="68" width="44" height="78" rx="8"
            fill="${hit ? 'rgba(16,185,129,0.32)' : 'var(--card)'}"
            stroke="${hit ? '#10b981' : 'var(--border)'}" stroke-width="${hit ? 2.4 : 1.3}"/>
          <text x="${(x + 22).toFixed(1)}" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)">F_${i + 1}</text>
          <text x="${(x + 22).toFixed(1)}" y="118" text-anchor="middle" font-size="14" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">${F[i]}</text>
          <text x="${(x + 22).toFixed(1)}" y="138" text-anchor="middle" font-size="10.5" font-weight="900" fill="${hit ? '#d97706' : 'var(--muted)'}">${hit ? 'CHỌN' : '0'}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Định Lý Zeckendorf (CEMC Fryer): Tổng Các Số Fibonacci Không Kề Nhau</text>
        <text x="260" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#38bdf8">Không bao giờ có hai ô xanh đứng sát cạnh nhau (vì Fₖ + Fₖ₊₁ tự gộp thành Fₖ₊₂!)</text>
        ${cards}
        <rect x="24" y="168" width="472" height="84" rx="11" fill="var(--card)" stroke="#10b981" stroke-width="1.8"/>
        <text x="260" y="198" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">
          ${N} = ${valList.join(' + ')} = ${idxList.map(k => 'F_' + k).join(' + ')}
        </text>
        <text x="260" y="232" text-anchor="middle" font-size="15.5" font-weight="900" fill="#d97706">
          ${N === 100 && (typeof st414 !== 'undefined' && st414 >= 4) ? `🎯 Tổng chỉ số = ${idxList.join(' + ')} = ${idxSum}!` : `Tổng chỉ số hiện tại = ${idxList.join(' + ')} = ${idxSum}`}
        </text>
      `;
      el.querySelector('#v15-414a-lbl').textContent = `${N} → Tổng chỉ số = ${idxSum}`;
      el.querySelector('#v15-414a-info').innerHTML = `Với <code>N = 100</code>: <code>100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃</code> ⇒ Tổng chỉ số = <b>10 + 5 + 3 = 18</b>!`;
    }
    sl.addEventListener('input', () => { N = +sl.value; render(); });
    var st414 = 0;
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st414 = s; N = [20, 34, 55, 89, 100][s] || 100; sl.value = String(N); render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  regVar('414-2', 'Đường Chéo Lưới Gạch 24 × 18: Đi Qua 24 + 18 − ƯCLN(24, 18) = 36 Ô Vuông Đơn Vị (6 Khối 4 × 3)!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sàn gạch kích thước <code>24 × 18</code>; tia laser căng dọc đường chéo từ <code>(0, 0)</code> tới <code>(24, 18)</code>.',
    '👣 <b>Bước 1/4:</b> Tìm các nút lưới nguyên mà đường chéo đi xuyên đúng góc: <code>y = (18/24)x = (3/4)x</code> nguyên khi <code>4 | x</code> ⇒ Có <code>ƯCLN(24, 18) = 6</code> khối đồng dạng <b>4 × 3</b>!',
    '🔎 <b>Bước 2/4:</b> Phóng to 1 khối nguyên tố cùng nhau <code>4 × 3</code> (<code>ƯCLN(4, 3) = 1</code>): tia chéo không đi qua góc nguyên nội bộ nào!',
    '📐 <b>Bước 3/4:</b> Trong khối <code>4 × 3</code>: xuất phát ở 1 ô đầu, cắt qua <code>(4 − 1) = 3</code> vách dọc và <code>(3 − 1) = 2</code> vách ngang rời nhau ⇒ Xuyên qua <code>1 + 3 + 2 = 4 + 3 − 1 = 6</code> ô!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân lên <code>6</code> khối nối đuôi nhau: <b>6 × 6 = 24 + 18 − 6 = 36 ô gạch</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-414b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-414b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-414b-svg');
    function render() {
      const ox = 24, oy = 40, cs = 10.6; // 24*10.6 = 254.4, 18*10.6 = 190.8
      let cells = '';
      for (let c = 0; c < 24; c++) {
        for (let r = 0; r < 18; r++) {
          // Line y = 0.75 x enters interior of cell [c, c+1] x [r, r+1] iff max(0.75*c, r) < min(0.75*(c+1), r+1)
          const hit = Math.max(0.75 * c, r) < Math.min(0.75 * (c + 1), r + 1) - 1e-9;
          const blk = Math.floor(c / 4);
          const showHit = hit && (st >= 4 || (st >= 2 && blk === 0) || (st >= 3 && blk <= 2));
          cells += `<rect x="${(ox + c * cs).toFixed(1)}" y="${(oy + (17 - r) * cs).toFixed(1)}" width="${cs}" height="${cs}"
            fill="${showHit ? 'rgba(16,185,129,0.45)' : 'rgba(148,163,184,0.06)'}" stroke="rgba(148,163,184,0.22)" stroke-width="0.7"/>`;
        }
      }
      let knots = '';
      if (st >= 1) {
        for (let k = 0; k <= 6; k++) {
          const kx = ox + k * 4 * cs, ky = oy + (18 - k * 3) * cs;
          knots += `<circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="3.8" fill="#d97706" stroke="#0f172a" stroke-width="1"/>`;
        }
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Đường Chéo Lưới 24 × 18: Công Thức m + n − ƯCLN(m, n) = 36 Ô</text>
        ${cells}
        <line x1="${ox}" y1="${(oy + 18 * cs).toFixed(1)}" x2="${(ox + 24 * cs).toFixed(1)}" y2="${oy}" stroke="#f43f5e" stroke-width="2.2"/>
        ${knots}
        <rect x="296" y="42" width="204" height="190" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="398" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">PHÂN RÃ KHỐI ĐỒNG DẠNG</text>
        <text x="398" y="94" text-anchor="middle" font-size="11.3" font-weight="700" fill="var(--fg)">ƯCLN(24, 18) = 6 khối (4 × 3)</text>
        <text x="398" y="118" text-anchor="middle" font-size="11.3" font-weight="800" fill="#38bdf8">Mỗi khối 4×3: 4 + 3 − 1 = 6 ô</text>
        <text x="398" y="142" text-anchor="middle" font-size="11.3" font-weight="700" fill="var(--muted)">(5 nút vàng giữa làm hụt 5 ô!)</text>
        <line x1="312" y1="160" x2="484" y2="160" stroke="var(--border)"/>
        <text x="398" y="198" text-anchor="middle" font-size="15.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 6 × 6 = 36 ô!' : '24 + 18 − 6 = 36'}
        </text>
      `;
      el.querySelector('#v15-414b-info').innerHTML = `Mỗi nút lưới nội bộ làm tia laser đi lọt khe thay vì vào 2 ô mới ⇒ <code>24 + 18 − ƯCLN(24, 18) =</code> <b>36 ô gạch</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('414-3', 'Chuỗi Phân Số Ai Cập Tham Lam Của Sylvester: 1/2 + 1/3 + 1/7 + 1/43 = 1805 / 1806 → M = 1806!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dãy phân số đơn vị Sylvester tiệm cận <code>1</code> nhanh nhất: <code>a₁ = 2</code>, và <code>aₖ₊₁ = a₁·a₂···aₖ + 1</code>!',
    '👣 <b>Bước 1/4:</b> Nhịp 1 &amp; 2: bắt đầu từ <code>1 − 1/2 = 1/2</code>; lấy tiếp <code>a₂ = 2 + 1 = 3</code> còn thiếu <code>1/2 − 1/3 = 1/6</code>!',
    '🔎 <b>Bước 2/4:</b> Nhịp 3: lấy <code>a₃ = 6 + 1 = 7</code> còn thiếu <code>1/6 − 1/7 = 1 / (6 × 7) = 1/42</code> (hằng đẳng thức lồng nhau <code>1/Pₖ − 1/(Pₖ + 1) = 1 / Pₖ₊₁</code>)!',
    '📐 <b>Bước 3/4:</b> Nhịp 4: lấy <code>a₄ = 42 + 1 = 43</code> còn thiếu đúng một khe siêu mỏng <code>1/42 − 1/43 = 1 / (42 × 43) = 1 / 1806</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng <code>1/2 + 1/3 + 1/7 + 1/43 = 1 − 1/1806 = 1805 / 1806</code> (tối giản vì <code>1806 − 1805 = 1</code>) ⇒ <b>M = 1806</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-414c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-414c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-414c-svg');
    function render() {
      const W = 460, ox = 30;
      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Thanh Đơn Vị Phân Số Ai Cập Sylvester: 1 − ∑(1/aᵢ) = 1 / (a₁a₂a₃a₄)</text>
        <rect x="${ox}" y="58" width="${W}" height="44" rx="7" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.8"/>
        <rect x="${ox}" y="58" width="${W/2}" height="44" rx="6" fill="rgba(16,185,129,0.45)" stroke="#10b981"/>
        <text x="${ox + W/4}" y="85" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">1/2</text>
        ${st >= 1 ? `<rect x="${ox + W/2}" y="58" width="${(W/3).toFixed(1)}" height="44" fill="rgba(56,189,248,0.45)" stroke="#38bdf8"/>
                     <text x="${ox + W/2 + W/6}" y="85" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">1/3</text>` : ''}
        ${st >= 2 ? `<rect x="${(ox + 5*W/6).toFixed(1)}" y="58" width="${(W/7).toFixed(1)}" height="44" fill="rgba(245,158,11,0.5)" stroke="#f59e0b"/>
                     <text x="${(ox + 5*W/6 + W/14).toFixed(1)}" y="85" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">1/7</text>` : ''}
        ${st >= 3 ? `<rect x="${(ox + 41*W/42).toFixed(1)}" y="58" width="${(W/43).toFixed(1)}" height="44" fill="rgba(168,85,247,0.75)" stroke="#c084fc"/>` : ''}
        <rect x="30" y="126" width="460" height="122" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">1 − 1/2 = 1/2 &nbsp;→&nbsp; 1/2 − 1/3 = 1/6 &nbsp;→&nbsp; 1/6 − 1/7 = 1/42</text>
        <text x="260" y="182" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">1/42 − 1/43 = 1 / (42 × 43) = 1 / 1806</text>
        <text x="260" y="222" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 Tổng = 1805 / 1806 ⇒ Mẫu tối giản M = 1806!' : 'Khe hở còn lại = 1 / (2 × 3 × 7 × 43)'}
        </text>
      `;
      el.querySelector('#v15-414c-info').innerHTML = `Chuỗi lồng nhau <code>1 − (1/2 + 1/3 + 1/7 + 1/43) = 1 / (2×3×7×43) = 1/1806</code> ⇒ Mẫu số tối giản <b>M = 1806</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('414-4', 'Tổng Các Ước Lẻ Lớn Nhất S(64) = f(1) + f(2) + ··· + f(64): Tách Lẻ – Chẵn Quy Nạp 32² + 16² + ··· + 1 = 1366!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Với mỗi <code>n</code>, gọi <code>f(n)</code> là ước lẻ lớn nhất của <code>n</code> (nhận thấy <code>f(2k − 1) = 2k − 1</code> và <code>f(2k) = f(k)</code>!). Tính <code>S(64)</code>!',
    '👣 <b>Bước 1/4:</b> Chẻ đôi tập <code>{1..64}</code>: <code>32</code> số lẻ đóng góp <code>1 + 3 + ... + 63 = 32² = 1024</code>; còn <code>32</code> số chẵn biến thành <b>S(32)</b>!',
    '🔎 <b>Bước 2/4:</b> Lặp tiếp phép chia đôi đệ quy: <code>S(32) = 16² + S(16) = 256 + 8² + S(8) = 256 + 64 + 16 + S(2)</code>!',
    '📐 <b>Bước 3/4:</b> Xuống đáy tháp: <code>S(2) = 1² + S(1) = 1 + 1 = 2</code> (đừng quên lõi cuối <code>f(64) = f(1) = 1</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng toàn tháp: <b>1024 + 256 + 64 + 16 + 4 + 1 + 1 = (4⁶ + 2) / 3 = 1366</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-414d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-414d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-414d-svg');
    const layers = [
      { lbl: '32 số lẻ trong 1..64: 1+3+...+63 = 32²', val: 1024, w: 340 },
      { lbl: '16 số lẻ từ 2×(1..32): 1+3+...+31 = 16²', val: 256,  w: 270 },
      { lbl: '8 số lẻ từ 4×(1..16): 1+3+...+15 = 8²',   val: 64,   w: 210 },
      { lbl: '4 số lẻ từ 8×(1..8): 1+3+5+7 = 4²',       val: 16,   w: 165 },
      { lbl: '2 số lẻ từ 16×(1..4): 1+3 = 2²',          val: 4,    w: 130 },
      { lbl: '1 số lẻ 32×1 (1²) + lõi cuối 64=2⁶ (1)',  val: 2,    w: 105 }
    ];
    function render() {
      const show = [0, 1, 4, 6, 6][st];
      let sum = 0, bars = '';
      for (let i = 0; i < layers.length; i++) {
        const active = i < show;
        if (active) sum += layers[i].val;
        const y = 44 + i * 31;
        bars += `
          <rect x="28" y="${y}" width="${layers[i].w}" height="25" rx="6"
            fill="${active ? 'rgba(16,185,129,0.3)' : 'var(--card)'}" stroke="${active ? '#10b981' : 'var(--border)'}" stroke-width="1.6"/>
          <text x="38" y="${y + 17}" font-size="10.8" font-weight="800" fill="var(--fg)">${layers[i].lbl}</text>
          <text x="482" y="${y + 17}" text-anchor="end" font-size="12" font-weight="900" fill="${active ? '#d97706' : 'var(--muted)'}">+${layers[i].val}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Tháp Quy Nạp Chia Đôi S(2ⁿ) = (2ⁿ⁻¹)² + S(2ⁿ⁻¹) = (4ⁿ + 2) / 3</text>
        ${bars}
        <text x="260" y="254" text-anchor="middle" font-size="15" font-weight="900" fill="${st >= 4 ? '#10b981' : '#38bdf8'}">
          ${st >= 4 ? '🎯 S(64) = 1024 + 256 + 64 + 16 + 4 + 1 + 1 = 1366!' : `Tổng cộng dồn = ${sum}`}
        </text>
      `;
      el.querySelector('#v15-414d-info').innerHTML = `Hệ thức <code>S(2k) = k² + S(k)</code> rút gọn tổng 64 số về tổng bình phương lũy thừa 2 cộng 1: <b>S(64) = 1366</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 415-1..4: ĐỊNH LÝ PTOLEMY, PHƯƠNG TÍCH, TRỤC ĐẲNG PHƯƠNG & TỨ GIÁC CHOD
  // ==========================================================================
  ECAP.g9_ptolemycircle = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác đều <code>△ABC</code> nội tiếp đường tròn <code>(O)</code>; điểm <code>M</code> trên cung nhỏ <code>BC</code> có <code>MB = 5, MC = 8</code>. Tính <code>MA</code>!',
    '👣 <b>Bước 1/4:</b> Cách 1 (Định lý Ptolemy cho tứ giác nội tiếp <code>ABMC</code>): tích hai đường chéo bằng tổng tích hai cặp cạnh đối ⇒ <b>MA · BC = MB · AC + MC · AB</b>!',
    '🔎 <b>Bước 2/4:</b> Chia cả hai vế cho cạnh tam giác đều <code>a = AB = BC = CA &gt; 0</code>: cạnh <code>a</code> biến mất hoàn toàn, để lại hằng đẳng thức Pompeiu <b>MA = MB + MC</b>!',
    '📐 <b>Bước 3/4:</b> Cách 2 (Phép quay 60° / Dựng hình thuần túy): lấy <code>D</code> trên <code>MA</code> sao cho <code>MD = MB = 5</code> ⇒ <code>∠BMD = ∠BCA = 60°</code> nên <code>△BMD</code> đều, kéo theo <code>△ABD = △CBF</code> cho <code>DA = MC = 8</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dù đường tròn to hay nhỏ, luôn có <b>MA = 5 + 8 = 13</b> (kéo trượt điểm M để kiểm chứng hệ thức bất biến)!'
  ];

  REG.g9_ptolemycircle = function (el) {
    const goldDeg = 30 + (360 / Math.PI) * Math.asin(4 / Math.sqrt(43));
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-415a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🟢 Kéo trực tiếp điểm <b>M</b> dọc cung <b>BC</b>: <b id="v15-415a-lbl" class="readout-mono">MB = 5.00, MC = 8.00 ⇒ MA = 13.00</b></span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="v15-415a-ang" type="range" min="38" max="142" step="1" value="${Math.round(goldDeg)}" class="ctrl-slider" style="width:120px;" />
            <button type="button" id="v15-415a-gold" class="btn btn-primary stepper-btn">★ Đề gốc (5 + 8 = 13)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="v15-415a-info"></div>
      </div>
    `;
    let st = 0, degM = goldDeg, dragging = false;
    const svg = el.querySelector('#v15-415a-svg'), angIn = el.querySelector('#v15-415a-ang');
    const cx = 166, cy = 138, R = 94, Rmath = Math.sqrt(43);

    function render() {
      const A = [cx, cy - R];
      const B = [cx - R * Math.sin(Math.PI / 3), cy + R * Math.cos(Math.PI / 3)];
      const C = [cx + R * Math.sin(Math.PI / 3), cy + R * Math.cos(Math.PI / 3)];
      const thM = (degM * Math.PI) / 180;
      const M = [cx + R * Math.cos(thM), cy + R * Math.sin(thM)];

      const mb = 2 * Rmath * Math.sin(((150 - degM) * Math.PI) / 360);
      const mc = 2 * Rmath * Math.sin(((degM - 30) * Math.PI) / 360);
      const ma = mb + mc;
      const D = [M[0] + (mb / ma) * (A[0] - M[0]), M[1] + (mb / ma) * (A[1] - M[1])];

      el.querySelector('#v15-415a-lbl').textContent = `MB = ${mb.toFixed(2)}, MC = ${mc.toFixed(2)} ⇒ MA = ${ma.toFixed(2)}`;

      // Live visual Segment Comparison Bars on right side (instead of static prose box!)
      const bScale = 11.2, bx = 314;
      const wB = mb * bScale, wC = mc * bScale, wA = ma * bScale;

      svg.innerHTML = `
        <text x="260" y="20" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Định Lý Pompeiu – Ptolemy: Kéo Trực Tiếp M Trên Cung BC Để Thấy MA = MB + MC!</text>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(56,189,248,0.08)" stroke="var(--border-bright)" stroke-width="2"/>
        <polygon points="${A[0].toFixed(1)},${A[1].toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)} ${C[0].toFixed(1)},${C[1].toFixed(1)}"
          fill="rgba(59,130,246,0.12)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#f59e0b" stroke-width="2.6"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="#a855f7" stroke-width="2.6"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${A[0].toFixed(1)}" y2="${A[1].toFixed(1)}" stroke="#10b981" stroke-width="3"/>
        ${st >= 3 ? `<polygon points="${B[0].toFixed(1)},${B[1].toFixed(1)} ${M[0].toFixed(1)},${M[1].toFixed(1)} ${D[0].toFixed(1)},${D[1].toFixed(1)}"
          fill="rgba(245,158,11,0.26)" stroke="#fbbf24" stroke-width="1.8"/>
          <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="4.5" fill="#fbbf24"/><text x="${(D[0]+9).toFixed(1)}" y="${(D[1]+4).toFixed(1)}" font-size="11.2" font-weight="900" fill="#fbbf24">D</text>` : ''}
        <circle cx="${A[0]}" cy="${A[1]}" r="5" fill="#38bdf8"/><text x="${A[0]}" y="${A[1]-8}" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">A</text>
        <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="5" fill="#38bdf8"/><text x="${(B[0]-14).toFixed(1)}" y="${(B[1]+5).toFixed(1)}" font-size="12" font-weight="900" fill="#38bdf8">B</text>
        <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="5" fill="#38bdf8"/><text x="${(C[0]+8).toFixed(1)}" y="${(C[1]+5).toFixed(1)}" font-size="12" font-weight="900" fill="#38bdf8">C</text>
        <!-- Draggable vertex M with pulsing halo -->
        <circle class="viz-drag-halo" cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="13" fill="none" stroke="#10b981" stroke-width="2.2"/>
        <circle class="viz-drag-handle" cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
        <text x="${(M[0]-4).toFixed(1)}" y="${(M[1]+22).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">M (kéo)</text>
        <!-- Live Visual Segment Addition Bars: [MB] + [MC] === [MA] -->
        <text x="${bx}" y="78" font-size="11.8" font-weight="800" fill="var(--muted)">Ghép trực tiếp hai đoạn MB + MC:</text>
        <rect x="${bx}" y="90" width="${wB.toFixed(1)}" height="20" rx="4" fill="rgba(245,158,11,0.75)"/>
        <rect x="${(bx + wB + 1.5).toFixed(1)}" y="90" width="${wC.toFixed(1)}" height="20" rx="4" fill="rgba(168,85,247,0.75)"/>
        <text x="${bx}" y="126" font-size="11.5" font-weight="800" fill="#f59e0b">MB = ${mb.toFixed(2)}</text>
        <text x="${bx + 92}" y="126" font-size="11.5" font-weight="800" fill="#c084fc">+ MC = ${mc.toFixed(2)}</text>
        <text x="${bx}" y="158" font-size="11.8" font-weight="800" fill="var(--muted)">Đối chiếu độ dài đoạn MA:</text>
        <rect x="${bx}" y="170" width="${wA.toFixed(1)}" height="20" rx="4" fill="rgba(16,185,129,0.82)"/>
        <text x="${bx}" y="212" font-size="14.5" font-weight="900" fill="#10b981">MA = ${ma.toFixed(2)} = MB + MC ✓</text>
      `;
      el.querySelector('#v15-415a-info').innerHTML =
        `Định lý Ptolemy <code>MA·a = MB·a + MC·a</code> ⇒ <b>MA = ${mb.toFixed(2)} + ${mc.toFixed(2)} = ${ma.toFixed(2)}</b> (đúng tại mọi vị trí trên cung nhỏ BC!).`;
    }

    function updateFromPointer(e) {
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      let ang = (Math.atan2(sy - cy, sx - cx) * 180) / Math.PI;
      if (ang < -90) ang += 360;
      degM = Math.max(36, Math.min(144, ang));
      angIn.value = String(Math.round(degM));
      render();
    }

    svg.addEventListener('pointerdown', (e) => {
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      const thM = (degM * Math.PI) / 180;
      const mx = cx + R * Math.cos(thM), my = cy + R * Math.sin(thM);
      if (Math.hypot(sx - mx, sy - my) < 34 || (sx < 280 && Math.abs(Math.hypot(sx - cx, sy - cy) - R) < 22)) {
        dragging = true;
        svg.setPointerCapture(e.pointerId);
        updateFromPointer(e);
        e.preventDefault();
      }
    });
    svg.addEventListener('pointermove', (e) => { if (dragging) updateFromPointer(e); });
    svg.addEventListener('pointerup', () => { dragging = false; });
    svg.addEventListener('pointercancel', () => { dragging = false; });

    angIn.addEventListener('input', () => { degM = +angIn.value; render(); });
    el.querySelector('#v15-415a-gold').addEventListener('click', () => { degM = goldDeg; angIn.value = String(Math.round(goldDeg)); st = 4; render(); });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      degM = goldDeg;
      angIn.value = String(Math.round(goldDeg));
      render();
    };
    render();
  };

  regVar('415-2', 'Bổ Đề Dây Cung Vuông Góc Archimedes: PA=3, PB=8, PC=4 ⇒ PD=6 & 4R² = PA² + PB² + PC² + PD² = 125!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai dây <code>AB ⊥ CD</code> tại <code>P</code> trong đường tròn <code>(O, R)</code> với <code>PA = 3, PB = 8, PC = 4</code>. Tính <code>4R²</code>!',
    '👣 <b>Bước 1/4:</b> Phương tích hai dây cắt nhau tại <code>P</code>: <code>PA · PB = PC · PD ⇒ 3 × 8 = 4 × PD ⇒ PD = 6</code>!',
    '🔎 <b>Bước 2/4:</b> Hạ <code>OM ⊥ AB</code> và <code>ON ⊥ CD</code>: trung điểm dây <code>AM = (3 + 8)/2 = 5.5</code>, và hình chữ nhật <code>OMPN</code> cho <code>OM = PN = |6 − 4|/2 = 1</code>!',
    '📐 <b>Bước 3/4:</b> Pythagore trong <code>△OMA</code>: <code>R² = AM² + OM² = 5.5² + 1² = 121/4 + 1 = 125/4</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khớp Bổ đề Archimedes <b>4R² = PA² + PB² + PC² + PD² = 9 + 64 + 16 + 36 = 125</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-415b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-415b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-415b-svg');
    function render() {
      // Exact geometry: O=(0,0), R = sqrt(125)/2 = 5.59017; AB horizontal at y = -1 (OM=1), x from -5.5 to +5.5; P at x = -2.5 (so PA = 3, PB = 8!); CD vertical at x = -2.5, y from -5 to +5 -> wait: at x=-2.5, y^2 = 125/4 - 25/4 = 100/4 = 25 -> y = ±5! Since P=(-2.5, -1), PC (up or down? down to -5 is 4, up to +5 is 6!!)!
      const sc = 16, ox = 148, oy = 138;
      const toP = (x, y) => [ox + x * sc, oy - y * sc];
      const O = toP(0, 0), P = toP(-2.5, -1), A = toP(-5.5, -1), B = toP(5.5, -1), C = toP(-2.5, -5), D = toP(-2.5, 5), M = toP(0, -1);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Hai Dây Cung Vuông Góc Archimedes: 4R² = PA² + PB² + PC² + PD²</text>
        <circle cx="${O[0]}" cy="${O[1]}" r="${(Math.sqrt(125)/2 * sc).toFixed(1)}" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#10b981" stroke-width="2.5"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#f59e0b" stroke-width="2.5"/>
        ${st >= 2 ? `<line x1="${O[0]}" y1="${O[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#fb7185" stroke-width="2"/>
                     <line x1="${O[0]}" y1="${O[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>` : ''}
        <circle cx="${O[0]}" cy="${O[1]}" r="4.5" fill="#d97706"/><text x="${O[0]+7}" y="${O[1]-5}" font-size="11.5" font-weight="900" fill="#d97706">O</text>
        <circle cx="${P[0]}" cy="${P[1]}" r="4.5" fill="#fff"/><text x="${P[0]-15}" y="${P[1]-6}" font-size="11" font-weight="900" fill="var(--fg)">P</text>
        <text x="${A[0]-14}" y="${A[1]+4}" font-size="11" font-weight="900" fill="#10b981">A</text>
        <text x="${B[0]+6}" y="${B[1]+4}" font-size="11" font-weight="900" fill="#10b981">B</text>
        <text x="${C[0]-4}" y="${C[1]+15}" font-size="11" font-weight="900" fill="#f59e0b">C</text>
        <text x="${D[0]-4}" y="${D[1]-7}" font-size="11" font-weight="900" fill="#f59e0b">D</text>
        <rect x="268" y="42" width="234" height="204" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="385" y="68" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">PHƯƠNG TÍCH &amp; ARCHIMEDES</text>
        <text x="385" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">PA·PB = PC·PD ⇒ 3×8 = 4×PD</text>
        <text x="385" y="118" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">⇒ PD = 6</text>
        <text x="385" y="144" text-anchor="middle" font-size="11.3" font-weight="700" fill="var(--muted)">R² = 5.5² + 1² = 125 / 4</text>
        <line x1="284" y1="164" x2="486" y2="164" stroke="var(--border)"/>
        <text x="385" y="192" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">3² + 8² + 4² + 6² = 9+64+16+36</text>
        <text x="385" y="220" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">${st >= 4 ? '🎯 4R² = 125!' : '4R² = PA² + PB² + PC² + PD²'}</text>
      `;
      el.querySelector('#v15-415b-info').innerHTML = `Phương tích cho <code>PD = 6</code>, rồi Bổ đề Archimedes cho ngay <b>4R² = 3² + 8² + 4² + 6² = 125</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('415-3', 'Tâm Đẳng Phương Của Ba Đường Tròn Đôi Một Cắt Nhau: PA·PB = PC·PD = PE·PF = 36 ⇒ PF = 12!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba đường tròn <code>(O₁), (O₂), (O₃)</code> đôi một cắt nhau theo 3 dây cung chung <code>AB, CD, EF</code>; biết <code>PA = 4, PB = 9, PE = 3</code> tại giao điểm <code>P = AB ∩ CD</code>.',
    '👣 <b>Bước 1/4:</b> Phương tích của <code>P</code> đối với <code>(O₁)</code> là <code>PA · PB = 4 × 9 = 36</code>!',
    '🔎 <b>Bước 2/4:</b> Bắc cầu qua dây chung <code>AB</code> của <code>(O₁),(O₂)</code> rồi dây chung <code>CD</code> của <code>(O₂),(O₃)</code>: <code>P<sub>/(O₁)</sub> = P<sub>/(O₂)</sub> = P<sub>/(O₃)</sub> = 36</code>!',
    '📐 <b>Bước 3/4:</b> Vậy <code>P</code> có cùng phương tích với <code>(O₁)</code> và <code>(O₃)</code> nên <code>P</code> bắt buộc nằm trên trục đẳng phương <code>EF</code> (3 dây đồng quy tại Tâm đẳng phương <code>P</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong đường tròn <code>(O₃)</code>: <code>PE · PF = 36 ⇒ 3 × PF = 36</code> ⇒ <b>PF = 12</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-415c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-415c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-415c-svg');
    function render() {
      // Three circles intersecting with common interior radical center P=(142, 138) of power -36 (scaled: r_power = 48 px):
      // Circle 1 center (114, 114), r^2 = 28^2 + 24^2 + 48^2 = 784+576+2304 = 3664 -> r = 60.5
      // Circle 2 center (174, 116), r^2 = 32^2 + 22^2 + 2304 = 1024+484+2304 = 3812 -> r = 61.7
      // Circle 3 center (144, 172), r^2 = 2^2 + 34^2 + 2304 = 4+1156+2304 = 3464 -> r = 58.9
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Định Lý Tâm Đẳng Phương: Ba Trục Đẳng Phương AB, CD, EF Đồng Quy Tại P</text>
        <circle cx="114" cy="114" r="60.5" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="174" cy="116" r="61.7" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="2"/>
        <circle cx="144" cy="172" r="58.9" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="2"/>
        <line x1="146" y1="68" x2="138" y2="208" stroke="#38bdf8" stroke-width="2"/>
        <line x1="78" y1="158" x2="206" y2="118" stroke="#10b981" stroke-width="2"/>
        <line x1="76" y1="115" x2="208" y2="161" stroke="${st >= 3 ? '#f43f5e' : 'rgba(244,63,94,0.45)'}" stroke-width="2.3"/>
        <circle cx="142" cy="138" r="5.5" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
        <text x="152" y="135" font-size="12" font-weight="900" fill="#d97706">P</text>
        <rect x="264" y="42" width="238" height="204" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="383" y="68" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">BẮC CẦU PHƯƠNG TÍCH</text>
        <text x="383" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">Trong (O₁): PA · PB = 4 × 9 = 36</text>
        <text x="383" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#10b981">Trong (O₂): PA · PB = PC · PD = 36</text>
        <text x="383" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="#f59e0b">Trong (O₃): PC · PD = PE · PF = 36</text>
        <line x1="280" y1="168" x2="486" y2="168" stroke="var(--border)"/>
        <text x="383" y="206" text-anchor="middle" font-size="16.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 PF = 36 ÷ 3 = 12!' : '3 × PF = 36 ⇒ PF = ?'}
        </text>
      `;
      el.querySelector('#v15-415c-info').innerHTML = `Tính bắc cầu phương tích qua 3 đường tròn cho <code>PE · PF = PA · PB = 4 × 9 = 36</code> ⇒ <b>PF = 12</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('415-4', 'Mô Hình Kinh Điển Đề Vào 10 Chuyên Việt Nam: Tứ Giác Nội Tiếp CHOD & Phân Giác Tỉ Số HC / HD = 4 / 9!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Từ <code>M</code> ngoài <code>(O, R=9)</code> với <code>MO = 15</code> kẻ 2 tiếp tuyến <code>MA, MB</code> (<code>AB ∩ MO = H</code>) và cát tuyến <code>MCD</code> có <code>MC = 8</code>. Tìm tỉ số <code>HC / HD</code>!',
    '👣 <b>Bước 1/4:</b> Hệ thức lượng trong <code>△MAO</code> vuông tại <code>A</code>: <code>MA² = MO² − R² = 225 − 81 = 144</code>; phương tích <code>MC · MD = MA² = 144 ⇒ MD = 144 ÷ 8 = 18</code>!',
    '🔎 <b>Bước 2/4:</b> Mặt khác <code>MA² = MH · MO</code> ⇒ <code>MC · MD = MH · MO ⇔ MC / MO = MH / MD</code> ⇒ <code>△MCH ~ △MOD (c.g.c)</code> ⇒ <b>Tứ giác CHOD nội tiếp</b>!',
    '📐 <b>Bước 3/4:</b> Trong tứ giác nội tiếp <code>CHOD</code> có hai bán kính <code>OC = OD = 9</code> bằng nhau ⇒ Hai góc nội tiếp chắn hai cung bằng nhau: <b>∠CHO = ∠DHO</b> (<code>HO</code> là phân giác ngoài, <code>HB</code> là phân giác trong của <code>△CHD</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Theo tính chất đường phân giác ngoài <code>HM</code> của <code>△CHD</code> cắt đường thẳng <code>CD</code> tại <code>M</code>: <b>HC / HD = MC / MD = 8 / 18 = 4 / 9</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-415d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-415d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-415d-svg');
    function render() {
      // Exact coordinates: O=(0,0), R=9, M=(-15,0).
      // H: OH = R^2 / 15 = 81/15 = 5.4 -> H = (-5.4, 0)! A = (-5.4, 7.2), B = (-5.4, -7.2).
      // Secant from M=(-15,0) at angle alpha where MC=8, MD=18: midpoint of CD is at distance 13 from M, so OM_perp^2 = 15^2 - 13^2 = 56, R^2 - 5^2 = 81 - 25 = 56 (100% EXACT!).
      // cos(alpha) = 13/15, sin(alpha) = sqrt(56)/15!
      // Verify HC / HD numerically!
      // C = (-15 + 8*(13/15), 8*sqrt(56)/15) = (-121/15, 8*sqrt(56)/15)
      // D = (-15 + 18*(13/15), 18*sqrt(56)/15) = (9/15, 18*sqrt(56)/15)
      // H = (-81/15, 0)
      // HC^2 = ((-40)^2 + 64*56) / 225 = (1600 + 3584)/225 = 5184/225 => HC = 72/15 = 4.8!
      // HD^2 = ((90)^2 + 324*56) / 225 = (8100 + 18144)/225 = 26244/225 => HD = 162/15 = 10.8!
      // HC / HD = 4.8 / 10.8 = 48 / 108 = 4 / 9!! 100% EXACT RATIONAL NUMBERS (HC = 4.8, HD = 10.8)!!
      const sc = 9.2, ox = 176, oy = 148;
      const toP = (x, y) => [ox + x * sc, oy - y * sc];
      const cosA = 13 / 15, sinA = Math.sqrt(56) / 15;
      const O = toP(0, 0), M = toP(-15, 0), H = toP(-5.4, 0), A = toP(-5.4, 7.2), B = toP(-5.4, -7.2);
      const C = toP(-15 + 8 * cosA, 8 * sinA), D = toP(-15 + 18 * cosA, 18 * sinA);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Tứ Giác Nội Tiếp Kinh Điển CHOD &amp; Phân Giác Ngoài HM: HC / HD = 4 / 9</text>
        <circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${(9 * sc).toFixed(1)}" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${O[0].toFixed(1)}" y2="${O[1].toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.8"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${A[0].toFixed(1)}" y2="${A[1].toFixed(1)}" stroke="#94a3b8" stroke-width="1.6"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#94a3b8" stroke-width="1.6"/>
        <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#fbbf24" stroke-width="2.2"/>
        ${st >= 2 ? `<polygon points="${C[0].toFixed(1)},${C[1].toFixed(1)} ${H[0].toFixed(1)},${H[1].toFixed(1)} ${O[0].toFixed(1)},${O[1].toFixed(1)} ${D[0].toFixed(1)},${D[1].toFixed(1)}"
          fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2.2"/>` : ''}
        <circle cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="4.5" fill="#fbbf24"/><text x="${(M[0]-12).toFixed(1)}" y="${(M[1]+4).toFixed(1)}" font-size="11" font-weight="900" fill="#fbbf24">M</text>
        <circle cx="${H[0].toFixed(1)}" cy="${H[1].toFixed(1)}" r="4.5" fill="#10b981"/><text x="${(H[0]-4).toFixed(1)}" y="${(H[1]+15).toFixed(1)}" font-size="11" font-weight="900" fill="#10b981">H</text>
        <circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="4.5" fill="#d97706"/><text x="${(O[0]+6).toFixed(1)}" y="${(O[1]+14).toFixed(1)}" font-size="11" font-weight="900" fill="#d97706">O</text>
        <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="4.5" fill="#fb7185"/><text x="${(C[0]-10).toFixed(1)}" y="${(C[1]-7).toFixed(1)}" font-size="11" font-weight="900" fill="#fb7185">C</text>
        <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="4.5" fill="#fb7185"/><text x="${(D[0]+6).toFixed(1)}" y="${(D[1]-6).toFixed(1)}" font-size="11" font-weight="900" fill="#fb7185">D</text>
        <rect x="276" y="42" width="228" height="204" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="390" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">CHUỖI SUY LUẬN ĐỀ CHUYÊN</text>
        <text x="390" y="92" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--fg)">MA² = 15² − 9² = 144 ⇒ MD = 18</text>
        <text x="390" y="116" text-anchor="middle" font-size="11.2" font-weight="800" fill="#38bdf8">MC·MD = MH·MO ⇒ CHOD nội tiếp</text>
        <text x="390" y="140" text-anchor="middle" font-size="11.2" font-weight="800" fill="#10b981">OC = OD ⇒ HM là phân giác ngoài</text>
        <text x="390" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">(Thực đo: HC = 4.8, HD = 10.8!)</text>
        <line x1="292" y1="180" x2="488" y2="180" stroke="var(--border)"/>
        <text x="390" y="214" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 HC / HD = 8/18 = 4/9!' : 'HC / HD = MC / MD'}
        </text>
      `;
      el.querySelector('#v15-415d-info').innerHTML = `Tứ giác <code>CHOD</code> nội tiếp + <code>OC = OD</code> làm <code>HM</code> là phân giác ngoài của <code>∠CHD</code> ⇒ <b>HC / HD = MC / MD = 8/18 = 4/9</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 416-1..4: HMMT / BMT POWER ROUND — MÃ SỬA LỖI VŨ TRỤ HAMMING(7,4)
  // ==========================================================================
  ECAP.g9_hammingcode = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khung tín hiệu vệ tinh <code>Hamming(7,4)</code> nhận được <code>b₁..b₇ = 1 0 1 0 0 0 1</code> (3 vòng tròn chẵn lẻ <code>V₁={1,3,5,7}, V₂={2,3,6,7}, V₄={4,5,6,7}</code>).',
    '👣 <b>Bước 1/4:</b> Kiểm tra vòng <code>V₁</code> (bit cuối 1 ở chỉ số nhị phân): <code>s₁ = b₁ ⊕ b₃ ⊕ b₅ ⊕ b₇ = 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1</code> (BÁO ĐỘNG LỖI ở V₁)!',
    '🔎 <b>Bước 2/4:</b> Kiểm tra vòng <code>V₂</code>: <code>s₂ = b₂ ⊕ b₃ ⊕ b₆ ⊕ b₇ = 0 ⊕ 1 ⊕ 0 ⊕ 1 = 0</code> (V₂ an toàn ⇒ lỗi KHÔNG nằm trong V₂)!',
    '📐 <b>Bước 3/4:</b> Kiểm tra vòng <code>V₄</code>: <code>s₄ = b₄ ⊕ b₅ ⊕ b₆ ⊕ b₇ = 0 ⊕ 0 ⊕ 0 ⊕ 1 = 1</code> (BÁO ĐỘNG!) ⇒ Mã Syndrome <b>(s₄s₂s₁)₂ = 101₂ = 5</b> chỉ thẳng vào <code>b₅</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lật sửa <code>b₅: 0 → 1</code> được từ mã chuẩn <code>1010101</code>; trích 4 bit dữ liệu <code>(b₃b₅b₆b₇)₂ = 1101₂</code> = <b>13</b>!'
  ];

  REG.g9_hammingcode = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-416a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🛰️ Nhấp thử vào bất kỳ bit b₁..b₇ nào để giả lập tia vũ trụ bắn lỗi:</span>
          <button type="button" id="v15-416a-fix" class="btn btn-primary stepper-btn">🔧 Tự sửa bit lỗi</button>
          <button type="button" id="v15-416a-rst" class="btn stepper-btn">↺ Khung đề bài (1010001)</button>
        </div>
        <div class="readout-box readout-mono" id="v15-416a-info"></div>
      </div>
    `;
    let b = [0, 1, 0, 1, 0, 0, 0, 1]; // 1-indexed b[1..7] = 1,0,1,0,0,0,1
    let st = 0;
    const svg = el.querySelector('#v15-416a-svg');
    function render() {
      const s1 = b[1] ^ b[3] ^ b[5] ^ b[7];
      const s2 = b[2] ^ b[3] ^ b[6] ^ b[7];
      const s4 = b[4] ^ b[5] ^ b[6] ^ b[7];
      const syn = (s4 << 2) | (s2 << 1) | s1;
      const fixed = b.slice();
      if (syn >= 1 && syn <= 7) fixed[syn] ^= 1;
      const dataVal = (fixed[3] << 3) | (fixed[5] << 2) | (fixed[6] << 1) | fixed[7];
      // Venn diagram positions for b1..b7 inside 3 circles V1(118,112), V2(192,112), V4(155,176)
      const c1 = [116, 112], c2 = [190, 112], c4 = [153, 174];
      const bp = {
        1: [76, 88], 2: [230, 88], 4: [153, 220],
        3: [153, 86], 5: [110, 160], 6: [196, 160], 7: [153, 134]
      };
      let bitNodes = '';
      for (let i = 1; i <= 7; i++) {
        const isErr = st >= 3 && syn === i;
        bitNodes += `
          <g data-bi="${i}" style="cursor:pointer">
            <circle cx="${bp[i][0]}" cy="${bp[i][1]}" r="16"
              fill="${isErr ? 'rgba(244,63,94,0.45)' : 'var(--card)'}"
              stroke="${isErr ? '#d97706' : (i===3||i>=5 ? '#38bdf8' : '#94a3b8')}" stroke-width="${isErr ? 2.8 : 1.8}"/>
            <text x="${bp[i][0]}" y="${bp[i][1] + 4}" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">b${i}:${b[i]}</text>
          </g>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Biểu Đồ Venn Mã Vũ Trụ Hamming(7, 4) — Syndrome (s₄s₂s₁)₂ Định Vị Lỗi</text>
        <circle cx="${c1[0]}" cy="${c1[1]}" r="62" fill="none" stroke="${st>=1 && s1 ? '#f43f5e' : '#10b981'}" stroke-width="2.2"/>
        <circle cx="${c2[0]}" cy="${c2[1]}" r="62" fill="none" stroke="${st>=2 && s2 ? '#f43f5e' : '#38bdf8'}" stroke-width="2.2"/>
        <circle cx="${c4[0]}" cy="${c4[1]}" r="62" fill="none" stroke="${st>=3 && s4 ? '#f43f5e' : '#f59e0b'}" stroke-width="2.2"/>
        <text x="52" y="54" font-size="11" font-weight="900" fill="${s1?'#fb7185':'#10b981'}">V₁ (s₁=${s1})</text>
        <text x="218" y="54" font-size="11" font-weight="900" fill="${s2?'#fb7185':'#38bdf8'}">V₂ (s₂=${s2})</text>
        <text x="153" y="254" text-anchor="middle" font-size="11" font-weight="900" fill="${s4?'#fb7185':'#f59e0b'}">V₄ (s₄=${s4})</text>
        ${window.SVG_SPRITES.spaceProbe(42, 232, 0.78)}
        ${bitNodes}
        <rect x="284" y="42" width="218" height="206" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="393" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">BỘ GIẢI MÃ SYNDROME</text>
        <text x="393" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">Thu được: ${b.slice(1).join('')}</text>
        <text x="393" y="118" text-anchor="middle" font-size="12" font-weight="900" fill="${syn===0?'#10b981':'#fb7185'}">
          (s₄s₂s₁)₂ = ${s4}${s2}${s1}₂ = ${syn} ${syn===0?'(0 lỗi!)':`(Lỗi ở b${syn}!)`}
        </text>
        <text x="393" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">Sau sửa: ${fixed.slice(1).join('')}</text>
        <text x="393" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">Data (b₃b₅b₆b₇) = ${fixed[3]}${fixed[5]}${fixed[6]}${fixed[7]}₂</text>
        <line x1="300" y1="184" x2="486" y2="184" stroke="var(--border)"/>
        <text x="393" y="218" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 || syn === 0 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? `🎯 Giá trị = ${dataVal}!` : 'Nhấp bit hoặc bấm Bước tiếp để dò lỗi'}
        </text>
      `;
      svg.querySelectorAll('[data-bi]').forEach(g => g.addEventListener('click', () => {
        const idx = +g.getAttribute('data-bi');
        b[idx] ^= 1;
        if (st < 3) st = 3;
        render();
      }));
      el.querySelector('#v15-416a-info').innerHTML = `Syndrome <code>(s₄s₂s₁)₂ = ${s4}${s2}${s1}₂ = ${syn}</code> • Dữ liệu gốc 4-bit khôi phục là <code>${fixed[3]}${fixed[5]}${fixed[6]}${fixed[7]}₂ =</code> <b>${dataVal}</b>!`;
    }
    el.querySelector('#v15-416a-fix').addEventListener('click', () => {
      const syn = ((b[4]^b[5]^b[6]^b[7])<<2) | ((b[2]^b[3]^b[6]^b[7])<<1) | (b[1]^b[3]^b[5]^b[7]);
      if (syn >= 1 && syn <= 7) b[syn] ^= 1;
      st = 4;
      render();
    });
    el.querySelector('#v15-416a-rst').addEventListener('click', () => { b = [0,1,0,1,0,0,0,1]; st = 0; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      b = s === 4 ? [0,1,0,1,0,1,0,1] : [0,1,0,1,0,0,0,1];
      render();
    };
    render();
  };

  regVar('416-2', 'Giới Hạn Đóng Gói Quả Cầu Hamming Với n = 15 Bit: 2ᵏ · (1 + 15) ≤ 2¹⁵ ⇒ Số Bit Dữ Liệu Tối Đa k_max = 11!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Không gian toàn bộ các xâu 15-bit có <code>2¹⁵ = 32,768</code> điểm; cần chọn <code>2ᵏ</code> từ mã hợp lệ sao cho sửa được mọi lỗi 1-bit!',
    '👣 <b>Bước 1/4:</b> Quanh mỗi từ mã tâm <code>c</code>, "quả cầu Hamming bán kính 1" chứa đúng <b>1 + 15 = 16 = 2⁴</b> xâu (gồm chính nó + 15 xâu sai 1 vị trí)!',
    '🔎 <b>Bước 2/4:</b> Để bộ giải mã không bao giờ nhầm lẫn giữa hai từ mã, cả <code>2ᵏ</code> quả cầu dung tích <code>16</code> này phải <b>đôi một rời nhau</b>!',
    '📐 <b>Bước 3/4:</b> Bất đẳng thức đóng gói quả cầu: <code>2ᵏ × 16 ≤ 2¹⁵ ⇔ 2^{k + 4} ≤ 2¹⁵ ⇔ k ≤ 11</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đẳng thức xảy ra khít 100% (mã hoàn hảo <code>Hamming(15, 11)</code> chỉ tốn 4 bit kiểm tra cho 11 bit dữ liệu!) ⇒ <b>k_max = 11</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-416b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-416b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-416b-svg');
    function render() {
      let spheres = '';
      const centers = [[84, 96], [176, 96], [84, 184], [176, 184]];
      centers.forEach(([cx, cy], idx) => {
        spheres += `<circle cx="${cx}" cy="${cy}" r="38" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/>`;
        spheres += `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#d97706"/>`;
        for (let j = 0; j < 15; j++) {
          const a = (2 * Math.PI * j) / 15;
          spheres += `<circle cx="${(cx + 26*Math.cos(a)).toFixed(1)}" cy="${(cy + 26*Math.sin(a)).toFixed(1)}" r="2.3" fill="#38bdf8"/>`;
        }
      });
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Đóng Gói Quả Cầu Hamming Hoàn Hảo (Sphere-Packing Bound n = 15)</text>
        <rect x="28" y="42" width="204" height="198" rx="14" fill="rgba(56,189,248,0.06)" stroke="var(--border-bright)" stroke-width="1.8"/>
        ${spheres}
        <text x="130" y="256" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--muted)">Mỗi quả cầu = 1 tâm + 15 láng giềng = 16 xâu</text>
        <rect x="252" y="42" width="244" height="198" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="374" y="68" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">CẬN HAMMING (n = 15)</text>
        <text x="374" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--fg)">Không gian mẫu: 2¹⁵ = 32,768</text>
        <text x="374" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">1 quả cầu R=1: 1 + 15 = 16 = 2⁴</text>
        <text x="374" y="146" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">2ᵏ · 2⁴ ≤ 2¹⁵ ⇒ k ≤ 15 − 4 = 11</text>
        <line x1="268" y1="166" x2="480" y2="166" stroke="var(--border)"/>
        <text x="374" y="206" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#38bdf8'}">
          ${st >= 4 ? '🎯 k_max = 11 bit dữ liệu!' : 'Hamming(15, 11) lấp kín 100%!'}
        </text>
      `;
      el.querySelector('#v15-416b-info').innerHTML = `Cận đóng gói quả cầu <code>2ᵏ(1 + 15) ≤ 2¹⁵</code> đạt đẳng thức hoàn hảo tại <b>k_max = 11</b> (<code>2,048</code> từ mã)!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('416-3', 'Số Từ Mã 5-Bit Tối Đa Có Khoảng Cách Hamming Đôi Một d ≥ 3: Phản Ví Dụ Cận Cầu A(5, 3) = 4 (Không Phải 5)!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm số lượng lớn nhất <code>M = A(5, 3)</code> các xâu nhị phân 5-bit sao cho hai xâu bất kỳ khác nhau ở <b>ít nhất 3 vị trí</b>!',
    '👣 <b>Bước 1/4:</b> Cận đóng gói quả cầu chỉ cho <code>M × (1 + 5) ≤ 2⁵ = 32 ⇒ M ≤ ⌊32/6⌋ = 5</code> — rất dễ sập bẫy trả lời <code>5</code>!',
    '🔎 <b>Bước 2/4:</b> Chứng minh <code>M = 5</code> bất khả thi: tịnh tiến XOR để từ mã đầu là <code>c₀ = 00000</code> ⇒ 4 từ mã còn lại phải có <b>≥ 3 số 1</b>; nếu có xâu <code>5</code> số 1 (<code>11111</code>) thì 3 xâu kia chỉ được có tối đa <code>2</code> số 1 (vô lý)!',
    '📐 <b>Bước 3/4:</b> Vậy cả 4 xâu kia có trọng số thuộc <code>{3, 4}</code> và khác nhau đôi một <code>≥ 3</code> vị trí: xét tổng số chữ số 1 trong 4 xâu (<code>≥ 12</code>), theo Dirichlet có 1 cột chứa <code>≥ 3</code> số 1 ⇒ 3 xâu chung số 1 ở cột đó chỉ còn 4 cột để cách nhau <code>≥ 3</code> (bất khả thi cho 3 xâu trọng số ≥ 3)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dựng tường minh 4 từ mã tuyến tính <code>{00000, 00111, 11001, 11110}</code> có mọi cặp cách nhau <code>≥ 3</code> ⇒ <b>A(5, 3) = 4</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-416c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-416c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-416c-svg');
    const codes = ['00000', '00111', '11001', '11110'];
    function hDist(a, b) {
      let d = 0;
      for (let i = 0; i < 5; i++) if (a[i] !== b[i]) d++;
      return d;
    }
    function render() {
      let rows = '';
      codes.forEach((c, r) => {
        const y = 74 + r * 38;
        rows += `<text x="64" y="${y + 18}" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${c}</text>`;
        for (let col = 0; col < 4; col++) {
          const d = hDist(c, codes[col]);
          const x = 128 + col * 48;
          rows += `
            <rect x="${x}" y="${y}" width="42" height="28" rx="5"
              fill="${r===col ? 'rgba(148,163,184,0.12)' : 'rgba(16,185,129,0.26)'}" stroke="${r===col ? 'var(--border)' : '#10b981'}"/>
            <text x="${x + 21}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${d}</text>
          `;
        }
      });
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Ma Trận Khoảng Cách Hamming Của Bộ Mã Cực Đại A(5, 3) = 4</text>
        <text x="149" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">c₀</text>
        <text x="197" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">c₁</text>
        <text x="245" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">c₂</text>
        <text x="293" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">c₃</text>
        ${rows}
        <rect x="334" y="54" width="168" height="176" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="418" y="80" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fb7185">BẪY CẬN QUẢ CẦU</text>
        <text x="418" y="104" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--fg)">⌊32 / 6⌋ = 5 (SAI!)</text>
        <text x="418" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">5 quả cầu R=1 không thể</text>
        <text x="418" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">xếp khít trong Q₅ = 32!</text>
        <line x1="348" y1="164" x2="488" y2="164" stroke="var(--border)"/>
        <text x="418" y="202" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 A(5, 3) = 4!' : 'Kiểm tra ma trận khoảng cách d ≥ 3'}
        </text>
        <text x="176" y="252" text-anchor="middle" font-size="11.3" font-weight="800" fill="#38bdf8">Mọi cặp khác nhau đều có khoảng cách d ∈ {3, 4} ≥ 3 ✓</text>
      `;
      el.querySelector('#v15-416c-info').innerHTML = `Cận Plotkin / Dirichlet loại trừ <code>M = 5</code>, còn bộ 4 từ mã <code>{00000, 00111, 11001, 11110}</code> chứng minh <b>A(5, 3) = 4</b>!`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('416-4', 'Lưới Chẵn Lẻ Hai Chiều 4 × 4: Đếm Số Mẫu Lỗi 4-Bit Hình Chữ Nhật Lọt Lưới Kiểm Tra C(4,2) × C(4,2) = 36!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng dữ liệu <code>4 × 4</code> gắn bit kiểm tra chẵn lẻ cho từng hàng và từng cột (phát hiện 100% mọi lỗi 1, 2 hoặc 3 bit!).',
    '👣 <b>Bước 1/4:</b> Khi có đúng <code>4</code> bit bị đảo lỗi mà mọi hàng và mọi cột vẫn có tổng chẵn: mỗi hàng/cột có lỗi bắt buộc phải chứa <b>số chẵn lỗi (2 hoặc 4)</b>!',
    '🔎 <b>Bước 2/4:</b> Không thể có hàng nào chứa cả 4 lỗi (vì khi đó 4 cột mỗi cột chỉ có đúng 1 lỗi lẻ — báo động ngay!) ⇒ Phải có đúng <b>2 hàng, mỗi hàng 2 lỗi</b>, và tương tự <b>2 cột, mỗi cột 2 lỗi</b>!',
    '📐 <b>Bước 3/4:</b> Giao của 2 hàng được chọn và 2 cột được chọn chính là <b>4 đỉnh của một hình chữ nhật</b> (không nhất thiết kề nhau)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chọn 2 hàng trong 4 hàng (<code>C(4,2) = 6</code>) × chọn 2 cột trong 4 cột (<code>C(4,2) = 6</code>) = <b>36 mẫu lỗi 4-bit</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-416d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔲 Mẫu chữ nhật lọt lưới #<b id="v15-416d-lbl" class="readout-mono">1 / 36</b></span>
          <input id="v15-416d-idx" type="range" min="0" max="35" value="0" class="ctrl-slider" style="max-width:210px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-416d-info"></div>
      </div>
    `;
    const pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
    let idx = 0, st = 0;
    const svg = el.querySelector('#v15-416d-svg'), sl = el.querySelector('#v15-416d-idx');
    function render() {
      const rp = pairs[Math.floor(idx / 6)], cp = pairs[idx % 6];
      let cells = '';
      for (let r = 0; r < 4; r++) {
        let rXor = 0;
        for (let c = 0; c < 4; c++) {
          const err = st >= 1 && (r === rp[0] || r === rp[1]) && (c === cp[0] || c === cp[1]);
          if (err) rXor ^= 1;
          const x = 44 + c * 42, y = 48 + r * 42;
          cells += `
            <rect x="${x}" y="${y}" width="36" height="36" rx="6"
              fill="${err ? 'rgba(244,63,94,0.42)' : 'var(--card)'}"
              stroke="${err ? '#d97706' : 'var(--border-bright)'}" stroke-width="${err ? 2.4 : 1.4}"/>
            <text x="${x + 18}" y="${y + 23}" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${err ? '⚡1' : '0'}</text>
          `;
        }
        cells += `<text x="226" y="${48 + r * 42 + 23}" font-size="11.5" font-weight="900" fill="#10b981">⊕=${rXor}✓</text>`;
      }
      for (let c = 0; c < 4; c++) {
        cells += `<text x="${44 + c * 42 + 18}" y="232" text-anchor="middle" font-size="11.2" font-weight="900" fill="#10b981">⊕=0✓</text>`;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Mã Chẵn Lẻ 2D (4 × 4): 36 Hình Chữ Nhật Lỗi 4-Bit Tàng Hình</text>
        ${cells}
        <rect x="274" y="46" width="226" height="194" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="387" y="72" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">SONG ÁNH HÌNH CHỮ NHẬT</text>
        <text x="387" y="98" text-anchor="middle" font-size="11.3" font-weight="800" fill="var(--fg)">Cặp hàng: (${rp[0]+1}, ${rp[1]+1}) — C(4,2) = 6</text>
        <text x="387" y="122" text-anchor="middle" font-size="11.3" font-weight="800" fill="#38bdf8">Cặp cột: (${cp[0]+1}, ${cp[1]+1}) — C(4,2) = 6</text>
        <text x="387" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Mỗi hàng &amp; cột đều có 0 hoặc 2 lỗi</text>
        <line x1="290" y1="166" x2="484" y2="166" stroke="var(--border)"/>
        <text x="387" y="204" text-anchor="middle" font-size="16" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 6 × 6 = 36 mẫu lỗi!' : 'C(4, 2) cặp hàng × C(4, 2) cặp cột'}
        </text>
      `;
      el.querySelector('#v15-416d-lbl').textContent = `${idx + 1} / 36 (Hàng ${rp[0]+1},${rp[1]+1} × Cột ${cp[0]+1},${cp[1]+1})`;
      el.querySelector('#v15-416d-info').innerHTML = `Kéo thanh trượt duyệt đủ <b>36</b> hình chữ nhật 4 góc: <code>C(4, 2) × C(4, 2) = 6 × 6 =</code> <b>36 mẫu lỗi 4-bit</b>!`;
    }
    sl.addEventListener('input', () => { idx = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 3, 14, 25, 17][s] || 0; // idx=14 is outer corners (1,4)x(1,4)!
      sl.value = String(idx);
      render();
    };
    render();
  });
})();
