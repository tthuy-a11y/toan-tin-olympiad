/* ==========================================================================
   V15 — 32 INTERACTIVE 5-STAGE SVG STUDIOS FOR GRADES 6 & 7 GLOBAL ARCHETYPES
   Covers:
   • 113-1..4 (Chocolate Bar 6×8, 7 Cups Flip-4, Grasshopper 1..9, 5×5 Knight White-Start 24)
   • 114-1..4 (Ams 2023–24 Two Squares 3.2 cm², Trapezoid Butterfly 25, Quad Cross-Product 8, Routh 1/7 Core 10)
   • 115-1..4 (Inverse Speed Bar Model 120 km, Newton Grazing Cows 12d, Double Meeting 1AB–3AB 102, 3 Taps 10h)
   • 116-1..4 (Boolean Gate Circuit (A⊕B)∧(B∨¬C), De Morgan 4-Var, Bitwise XOR+AND=OR 30, Secret X=21)
   • 213-1..4 (Blackboard a+b−1=191, Product ab+a+b=99, Absolute |a−b| 1..2025=1, Coin Monovariant 20)
   • 214-1..4 (JJMO 3×2 Grid 45°, 1×3 Three-Diagonals 90°, 5-Square Cross 20, Windmill 1/3 Parallelogram 90)
   • 215-1..4 (Hexagonal Honeycomb 331 ⇄ 11³−10³ Cube Shell, Odd Triangle Row 10³=1000, 10×10 Table 3025, Matchstick 108)
   • 216-1..4 (LIFO RPN Stack 15 tokens=5, Prefix Tree/Stack=50, Railway Shunting Catalan 14, Symbolic RPN x=13)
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
  // 113-1..4: VÒNG TRÒN NGA — BẤT BIẾN CHẴN LẺ & TRÒ CHƠI BẺ SÔ-CÔ-LA
  // ==========================================================================
  ECAP.g6_rusparity = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thanh sô-cô-la nguyên vẹn <code>6 × 8 = 48</code> ô (<code>M₀ = 1</code> miếng, đã bẻ <code>0</code> nhát).',
    '👣 <b>Bước 1/4:</b> Nhát bẻ #1 tách thanh lớn làm 2 miếng — tổng số miếng tăng <code>1 → 2</code> (<code>ΔM = +1</code>)!',
    '🔎 <b>Bước 2/4:</b> Sau <code>7</code> nhát bẻ bất kỳ (ngang hay dọc), trên bàn luôn có đúng <code>1 + 7 = 8</code> miếng rời nhau!',
    '📐 <b>Bước 3/4:</b> Sau <code>23</code> nhát bẻ có đúng <code>24</code> miếng — tổng <code>(Số miếng hiện có − Số nhát đã bẻ) = 1</code> bất biến!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tách hết thành <code>48</code> ô đơn vị bắt buộc qua đúng <b>48 − 1 = 47 nhát bẻ</b> (số lẻ ⇒ An đi trước thắng 100%)!'
  ];

  REG.g6_rusparity = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-113a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🍫 Số nhát bẻ k = <b id="v15-113a-lbl" class="readout-mono">0 / 47</b></span>
          <input id="v15-113a-k" type="range" min="0" max="47" value="0" class="ctrl-slider" style="max-width:210px" />
          <button type="button" id="v15-113a-btn" class="btn btn-primary stepper-btn">✂️ Bẻ thêm +1 nhát</button>
        </div>
        <div class="readout-box readout-mono" id="v15-113a-info"></div>
      </div>
    `;
    let k = 0;
    const svg = el.querySelector('#v15-113a-svg'), slider = el.querySelector('#v15-113a-k');
    function render() {
      const pieces = 1 + k;
      // Partition 48 cells (6x8) deterministically into (1 + k) pieces: first 7 vertical cuts (k=1..7 -> 8 cols of 6), then 5 horizontal cuts per col (8*5=40 -> total 47)
      let cells = '';
      for (let c = 0; c < 8; c++) {
        for (let r = 0; r < 6; r++) {
          const colSplitRight = c < Math.min(k, 7);
          const extra = Math.max(0, k - 7);
          const rowSplitBelow = (c * 5 + r) < extra && r < 5;
          const gapX = c <= Math.min(k, 7) ? c * 3.5 : Math.min(k, 7) * 3.5;
          const splitRowsBefore = Math.max(0, Math.min(r, extra - c * 5));
          const gapY = splitRowsBefore * 3.2;
          const x = 36 + c * 36 + gapX;
          const y = 44 + r * 28 + gapY;
          const done = k === 47;
          cells += window.SVG_SPRITES.chocolateTile(x, y, 33, 25, done, colSplitRight || rowSplitBelow || done);
        }
      }
      const turn = k === 0 ? 'Chưa bẻ' : (k % 2 === 1 ? 'An vừa bẻ (Lượt lẻ)' : 'Bình vừa bẻ (Lượt chẵn)');
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Thanh Sô-Cô-La 6 × 8 = 48 Ô — Bất Biến M = 1 + k Miếng</text>
        ${cells}
        <rect x="372" y="46" width="134" height="184" rx="11" fill="var(--card)" stroke="var(--border)" />
        <text x="439" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">ĐỒNG HỒ BẤT BIẾN</text>
        <text x="439" y="102" text-anchor="middle" font-size="22" font-weight="900" fill="#fbbf24">${pieces} miếng</text>
        <text x="439" y="125" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Đã bẻ: ${k} nhát</text>
        <text x="439" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#38bdf8">Còn lại: ${48 - pieces} nhát</text>
        <line x1="386" y1="162" x2="492" y2="162" stroke="var(--border)" />
        <text x="439" y="184" text-anchor="middle" font-size="11.2" font-weight="800" fill="${k % 2 === 1 ? '#10b981' : 'var(--muted)'}">${turn}</text>
        <text x="439" y="210" text-anchor="middle" font-size="11.8" font-weight="900" fill="${k === 47 ? '#10b981' : '#f59e0b'}">${k === 47 ? '🏆 AN THẮNG (#47)!' : 'M − k = 1 cố định'}</text>
      `;
      el.querySelector('#v15-113a-lbl').textContent = `${k} / 47`;
      el.querySelector('#v15-113a-info').innerHTML = `Số miếng hiện tại: <b>M = 1 + ${k} = ${pieces}</b> • Khi đạt <b>48</b> miếng 1×1 ⇒ Bắt buộc <b>k = 48 − 1 = 47 nhát</b> (Lẻ → An thắng)!`;
    }
    slider.addEventListener('input', () => { k = +slider.value; render(); });
    el.querySelector('#v15-113a-btn').addEventListener('click', () => { k = k < 47 ? k + 1 : 0; slider.value = String(k); render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      k = [0, 1, 7, 23, 47][st] || 0;
      slider.value = String(k);
      render();
    };
    render();
  };

  regVar('113-2', '7 Chiếc Cốc Đang Úp, Mỗi Lượt Lật Đúng 4 Chiếc — Bất Biến Số Cốc Úp Luôn Lẻ!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cả <code>7</code> chiếc cốc đều đang <b>Úp</b> (<code>U₀ = 7</code> lẻ, tích dấu <code>(−1)⁷ = −1</code>).',
    '👣 <b>Bước 1/4:</b> Lật 4 cốc đầu (4 Úp → 4 Ngửa): còn <code>7 − 4 = 3</code> cốc Úp (vẫn là <b>số lẻ</b>!).',
    '🔎 <b>Bước 2/4:</b> Thử lật 3 cốc Úp + 1 cốc Ngửa: <code>3 − 3 + 1 = 1</code> cốc Úp (vẫn lẻ, không thể diệt nốt chiếc lẻ loi!).',
    '📐 <b>Bước 3/4:</b> Công thức tổng quát: lật <code>a</code> Úp và <code>4 − a</code> Ngửa cho <code>U\' = U + 4 − 2a ≡ U (mod 2)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vì <code>U</code> vĩnh viễn lẻ nên không bao giờ đạt <code>U = 0</code> chẵn ⇒ Bất khả thi (Đáp số: <b>0</b>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-113b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <button type="button" id="v15-113b-f1" class="btn btn-primary stepper-btn">🔄 Lật 4 cốc [1,2,3,4]</button>
          <button type="button" id="v15-113b-f2" class="btn btn-amber stepper-btn">🔄 Lật 4 cốc [4,5,6,7]</button>
          <button type="button" id="v15-113b-rst" class="btn stepper-btn">↺ Đặt lại 7 Úp</button>
        </div>
        <div class="readout-box readout-mono" id="v15-113b-info"></div>
      </div>
    `;
    let cups = [1, 1, 1, 1, 1, 1, 1]; // 1 = Úp (-1), 0 = Ngửa (+1)
    let sel = [], stCur = 0;
    const svg = el.querySelector('#v15-113b-svg');
    function render() {
      const upCnt = cups.reduce((a, b) => a + b, 0);
      const prod = upCnt % 2 === 1 ? '−1' : '+1';
      const items = cups.map((isUp, i) => {
        const x = 24 + i * 68, y = 76;
        const picked = sel.includes(i);
        return window.SVG_SPRITES.glassCup(x, y, 58, 106, isUp === 1, i, picked);
      }).join('');
      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Nhấp Chọn Đúng 4 Chiếc Cốc Để Lật Đồng Loạt (${sel.length}/4 đã chọn)</text>
        <text x="260" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#fbbf24">Số cốc đang ÚP: U = ${upCnt} (LUÔN LÀ SỐ LẺ!) • Tích 7 dấu = ${prod} ≠ +1</text>
        ${items}
        <rect x="36" y="202" width="448" height="52" rx="10" fill="rgba(244,63,94,0.13)" stroke="#f43f5e" />
        <text x="260" y="224" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bất biến: U_mới = U + 4 − 2a ≡ U ≡ 1 (mod 2) • Không bao giờ đạt U = 0!</text>
        <text x="260" y="243" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fb7185">${stCur >= 4 ? '🎯 Kết luận Bất khả thi (nhập 0)' : 'Nhấp chọn đủ 4 chiếc cốc bất kỳ để lật thử!'}</text>
      `;
      svg.querySelectorAll('[data-idx]').forEach(g => g.addEventListener('click', () => {
        const idx = +g.getAttribute('data-idx');
        if (sel.includes(idx)) sel = sel.filter(v => v !== idx);
        else sel.push(idx);
        if (sel.length === 4) {
          sel.forEach(k => { cups[k] = 1 - cups[k]; });
          sel = [];
        }
        render();
      }));
      el.querySelector('#v15-113b-info').innerHTML = `Trạng thái 7 cốc: <b>${upCnt} Úp</b> &amp; <b>${7 - upCnt} Ngửa</b> (Số cốc Úp chỉ nhận <code>{1, 3, 5, 7}</code>, không bao giờ bằng <code>0</code>).`;
    }
    el.querySelector('#v15-113b-f1').addEventListener('click', () => { [0,1,2,3].forEach(i => cups[i] = 1 - cups[i]); sel = []; render(); });
    el.querySelector('#v15-113b-f2').addEventListener('click', () => { [3,4,5,6].forEach(i => cups[i] = 1 - cups[i]); sel = []; render(); });
    el.querySelector('#v15-113b-rst').addEventListener('click', () => { cups = [1,1,1,1,1,1,1]; sel = []; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stCur = st; sel = [];
      if (st === 0) cups = [1,1,1,1,1,1,1];
      else if (st === 1) cups = [0,0,0,0,1,1,1];
      else if (st === 2) cups = [1,0,0,0,0,0,0];
      else cups = [0,0,1,0,1,0,1];
      render();
    };
    render();
  });

  regVar('113-3', 'Con Châu Chấu Nhảy 1, 2, ..., 9 cm Trên Trục Số — Khoảng Cách Nhỏ Nhất |X| = 1 cm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Châu chấu đứng ở gốc <code>0</code>, chuẩn bị nhảy 9 bước có độ dài <code>1, 2, ..., 9 cm</code>.',
    '👣 <b>Bước 1/4:</b> Nếu nhảy toàn sang phải: <code>1 + 2 + ··· + 9 = +45 cm</code> (số lẻ!).',
    '🔎 <b>Bước 2/4:</b> Mỗi lần đổi một bước <code>+k</code> sang <code>−k</code>, vị trí cuối dịch chuyển <code>−2k</code> (luôn chẵn!) nên <code>X</code> luôn lẻ <code>≠ 0</code>!',
    '📐 <b>Bước 3/4:</b> Muốn đạt <code>X = +1</code>, chọn tổng bước sang trái <code>T = (45 − 1)/2 = 22 = 6 + 7 + 9</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dãy <code>+1+2+3+4+5−6−7+8−9 = +1</code> đạt khoảng cách nhỏ nhất <b>|X|<sub>min</sub> = 1 cm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-113c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span style="font-size:12px">Nhấp vào từng thẻ bước <code>1..9</code> để đảo chiều nhảy <code>(+) ↔ (−)</code>:</span>
          <button type="button" id="v15-113c-opt" class="btn btn-primary stepper-btn">✨ Đặt cấu hình tối ưu |X| = 1</button>
        </div>
        <div class="readout-box readout-mono" id="v15-113c-info"></div>
      </div>
    `;
    let signs = [1,1,1,1,1,1,1,1,1];
    const svg = el.querySelector('#v15-113c-svg');
    function render() {
      const pos = signs.reduce((acc, s, i) => acc + s * (i + 1), 0);
      const cards = signs.map((s, i) => {
        const x = 18 + i * 54, y = 178;
        const v = (s > 0 ? '+' : '−') + (i + 1);
        return `
          <g data-step="${i}" style="cursor:pointer">
            <rect x="${x}" y="${y}" width="48" height="54" rx="8" fill="${s > 0 ? 'rgba(16,185,129,0.25)' : 'rgba(244,63,94,0.26)'}" stroke="${s > 0 ? '#10b981' : '#f43f5e'}" stroke-width="1.8"/>
            <text x="${x + 24}" y="${y + 24}" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${v}</text>
            <text x="${x + 24}" y="${y + 43}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">${s > 0 ? 'Phải →' : '← Trái'}</text>
          </g>
        `;
      }).join('');
      const mapX = v => 260 + v * 4.7;
      let cur = 0, arcs = '';
      signs.forEach((s, i) => {
        const nxt = cur + s * (i + 1);
        const x1 = mapX(cur), x2 = mapX(nxt), xm = (x1 + x2) / 2, h = 16 + i * 4.5;
        arcs += `<path d="M ${x1.toFixed(1)} 118 Q ${xm.toFixed(1)} ${(118 - h).toFixed(1)} ${x2.toFixed(1)} 118" fill="none" stroke="${s > 0 ? '#34d399' : '#fb7185'}" stroke-width="1.8"/>`;
        cur = nxt;
      });
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Trục Số Nhảy Châu Chấu 9 Bước (±1 ± 2 ± ··· ± 9 Luôn Là Số Lẻ!)</text>
        <line x1="24" y1="122" x2="496" y2="122" stroke="var(--border-bright)" stroke-width="2.4"/>
        <line x1="260" y1="108" x2="260" y2="136" stroke="#fbbf24" stroke-width="2.5"/>
        <text x="260" y="150" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">Gốc 0 (Chẵn)</text>
        ${arcs}
        ${window.SVG_SPRITES.grasshopper(mapX(pos), 122, { scale: 1.05, dir: signs[8] >= 0 ? 1 : -1 })}
        <text x="${Math.max(52, Math.min(468, mapX(pos))).toFixed(1)}" y="166" text-anchor="middle" font-size="12.2" font-weight="900" fill="#d97706">Đích X = ${pos > 0 ? '+' + pos : pos} (|X| = ${Math.abs(pos)} cm)</text>
        ${cards}
      `;
      svg.querySelectorAll('[data-step]').forEach(g => g.addEventListener('click', () => {
        const i = +g.getAttribute('data-step');
        signs[i] *= -1;
        render();
      }));
      el.querySelector('#v15-113c-info').innerHTML = `Tọa độ cuối: <b>X = ${pos} cm</b> (Lẻ 100%!) • Khoảng cách tới gốc: <b>|X| = ${Math.abs(pos)} cm ≥ 1 cm</b>.`;
    }
    el.querySelector('#v15-113c-opt').addEventListener('click', () => { signs = [1,1,1,1,1,-1,-1,1,-1]; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st <= 1) signs = [1,1,1,1,1,1,1,1,1];
      else if (st === 2) signs = [1,1,1,1,1,1,1,1,-1];
      else signs = [1,1,1,1,1,-1,-1,1,-1];
      render();
    };
    render();
  });

  regVar('113-4', 'Hành Trình Quân Mã Xuất Phát Từ Ô Trắng (1, 2) Trên Bàn 5×5 — Tối Đa 24 Ô!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bàn <code>5 × 5</code> có <code>13</code> ô Đen và <code>12</code> ô Trắng; Quân Mã xuất phát ở ô Trắng <code>(1, 2)</code>.',
    '👣 <b>Bước 1/4:</b> Mỗi nước nhảy chữ L đổi chẵn lẻ <code>r + c</code> ⇒ Quân Mã bắt buộc nhảy xen kẽ <code>Trắng → Đen → Trắng → Đen...</code>!',
    '🔎 <b>Bước 2/4:</b> Đi tới ô thứ <code>12</code> — dùng hết 6 ô Trắng + 6 ô Đen, không bao giờ nhảy được hai ô Đen liên tiếp!',
    '📐 <b>Bước 3/4:</b> Vì chỉ có <code>12</code> ô Trắng nên chuỗi <code>T₁→Đ₁→···→T₁₂→Đ₁₂</code> dài tối đa <code>12 + 12 = 24</code> ô (dư 1 ô Đen)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đường đi Warnsdorff thực tế qua đúng <b>24 ô</b> (chỉ bỏ trống góc Đen <code>(5, 5)</code>)!'
  ], function (el) {
    const PATH = [
      [1,2],[2,4],[4,5],[5,3],[4,1],[2,2],[1,4],[3,5],[5,4],[3,3],[2,1],[4,2],
      [3,4],[1,5],[2,3],[1,1],[3,2],[1,3],[2,5],[4,4],[5,2],[3,1],[4,3],[5,1]
    ];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-113d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>♞ Tiến độ hành trình: <b id="v15-113d-lbl" class="readout-mono">1 / 24 ô</b></span>
          <input id="v15-113d-s" type="range" min="1" max="24" value="1" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="readout-box readout-mono" id="v15-113d-info"></div>
      </div>
    `;
    let len = 1;
    const svg = el.querySelector('#v15-113d-svg'), slider = el.querySelector('#v15-113d-s');
    function render() {
      const stepMap = {};
      for (let i = 0; i < len; i++) stepMap[PATH[i][0] + ',' + PATH[i][1]] = i + 1;
      let board = '', lines = '';
      const ox = 46, oy = 36, sz = 42;
      for (let r = 1; r <= 5; r++) {
        for (let c = 1; c <= 5; c++) {
          const isBlack = (r + c) % 2 === 0;
          const idx = stepMap[r + ',' + c];
          const x = ox + (c - 1) * sz, y = oy + (r - 1) * sz;
          const missedCorner = len === 24 && r === 5 && c === 5;
          board += `
            <rect x="${x}" y="${y}" width="${sz}" height="${sz}" rx="4"
              fill="${missedCorner ? 'rgba(244,63,94,0.35)' : (isBlack ? 'rgba(30,41,59,0.92)' : 'rgba(226,232,240,0.22)')}"
              stroke="${idx ? '#10b981' : (missedCorner ? '#f43f5e' : 'var(--border)')}" stroke-width="${idx || missedCorner ? 2 : 1}"/>
            <text x="${x + 21}" y="${y + 26}" text-anchor="middle" font-size="12.5" font-weight="900"
              fill="${idx ? '#d97706' : (missedCorner ? '#fb7185' : 'var(--muted)')}">${idx ? idx : (missedCorner ? '✕' : '')}</text>
          `;
        }
      }
      for (let i = 0; i < len - 1; i++) {
        const x1 = ox + (PATH[i][1] - 0.5) * sz, y1 = oy + (PATH[i][0] - 0.5) * sz;
        const x2 = ox + (PATH[i+1][1] - 0.5) * sz, y2 = oy + (PATH[i+1][0] - 0.5) * sz;
        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#38bdf8" stroke-width="2" opacity="0.8"/>`;
      }
      const wUsed = Math.ceil(len / 2), bUsed = Math.floor(len / 2);
      const curSq = PATH[len - 1];
      const kx = ox + (curSq[1] - 0.5) * sz, ky = oy + (curSq[0] - 0.5) * sz;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Bàn Cờ 5×5 (13 Đen • 12 Trắng) — Quân Mã Đi Từ Ô Trắng (1, 2)</text>
        ${board}${lines}
        ${window.SVG_SPRITES.chessKnight(kx, ky, 1.02)}
        <rect x="282" y="42" width="214" height="198" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">THỐNG KÊ MÀU Ô ĐÃ QUA</text>
        <text x="389" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Ô Trắng: ${wUsed} / 12 ô</text>
        <text x="389" y="124" text-anchor="middle" font-size="13" font-weight="800" fill="#38bdf8">Ô Đen: ${bUsed} / 13 ô</text>
        <line x1="300" y1="142" x2="478" y2="142" stroke="var(--border)"/>
        <text x="389" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Chuỗi xen kẽ T → Đ → T → Đ</text>
        <text x="389" y="196" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">Tối đa = 12 + 12 = 24 ô!</text>
        <text x="389" y="221" text-anchor="middle" font-size="11.2" font-weight="700" fill="#fb7185">Ô Đen (5,5) ✕ dư ra bắt buộc</text>
      `;
      el.querySelector('#v15-113d-lbl').textContent = `${len} / 24 ô`;
      const cur = PATH[len - 1];
      el.querySelector('#v15-113d-info').innerHTML = `Bước #${len} tại ô <b>(${cur[0]}, ${cur[1]})</b> (${(cur[0]+cur[1])%2===0 ? 'Đen' : 'Trắng'}) • Đã đi <b>${wUsed} Trắng + ${bUsed} Đen = ${len} ô</b>.`;
    }
    slider.addEventListener('input', () => { len = +slider.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      len = [1, 4, 12, 20, 24][st] || 1;
      slider.value = String(len);
      render();
    };
    render();
  });

  // ==========================================================================
  // 114-1..4: TỈ SỐ DIỆN TÍCH CÁNH BƯỚM (AMS 2023–2024 & TRẦN ĐẠI NGHĨA)
  // ==========================================================================
  ECAP.g6_amsarea = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông <code>ABCD</code> (cạnh <code>6</code>) đặt trên và <code>DHGI</code> (cạnh <code>4</code>) đặt dưới đường thẳng <code>DC</code>; <code>BI</code> cắt <code>DC</code> tại <code>F</code>.',
    '👣 <b>Bước 1/4:</b> Nối <code>BD</code> — tam giác <code>△BDI</code> có đáy đứng <code>DI = 4</code>, cao ngang <code>AB = 6</code> ⇒ <code>S(△BDI) = 12 cm²</code>!',
    '🔎 <b>Bước 2/4:</b> Nối <code>CI</code> — tam giác <code>△BCI</code> có đáy đứng <code>BC = 6</code>, cao ngang <code>DC = 6</code> ⇒ <code>S(△BCI) = 18 cm²</code>!',
    '📐 <b>Bước 3/4:</b> Chung đáy <code>BI</code> nên <code>DF : FC = 12 : 18 = 2 : 3</code> ⇒ Trên <code>DC = 6</code> có <code>DF = 2.4 cm ⇒ FH = 4 − 2.4 = 1.6 cm</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tam giác <code>△FHI</code> có đáy <code>FH = 1.6 cm</code>, đường cao <code>ID = 4 cm</code> ⇒ <b>S(△FHI) = ½ × 1.6 × 4 = 3.2 cm²</b>!'
  ];

  REG.g6_amsarea = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-114a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Kéo góc <b>G</b> (hoặc thanh trượt) đổi cạnh vuông dưới <b>b = <span id="v15-114a-blbl" class="readout-mono">4.0</span> cm</b></span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="v15-114a-b" type="range" min="20" max="60" step="2" value="40" class="ctrl-slider" style="width:140px;" />
            <button type="button" id="v15-114a-orig" class="btn btn-primary stepper-btn">★ Đề Ams (b = 4)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="v15-114a-info"></div>
      </div>
    `;
    let stage = 0, bSide = 4.0, dragging = false;
    const svg = el.querySelector('#v15-114a-svg'), bSlider = el.querySelector('#v15-114a-b');
    const ox = 166, oy = 144, sc = 19.5; // 1 cm = 19.5 px, wide uncluttered geometric stage

    function render() {
      const a = 6.0, b = bSide;
      const D = [ox, oy], A = [ox, oy - a * sc], B = [ox + a * sc, oy - a * sc], C = [ox + a * sc, oy];
      const H = [ox + b * sc, oy], G = [ox + b * sc, oy + b * sc], I = [ox, oy + b * sc];
      const df = (a * b) / (a + b);
      const fh = Math.max(0, b - df);
      const F = [ox + df * sc, oy];
      const sBDI = 0.5 * b * a, sBCI = 0.5 * a * a, sFHI = 0.5 * Math.abs(b - df) * b;
      const pt = p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
      el.querySelector('#v15-114a-blbl').textContent = b.toFixed(1);

      svg.innerHTML = `
        <text x="260" y="19" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Đề Vào 6 Hà Nội – Amsterdam: ABCD (6 cm) &amp; DHGI (b = ${b.toFixed(1)} cm) — Kéo Đỉnh G Trực Tiếp!</text>
        <polygon points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)}" fill="rgba(59,130,246,0.14)" stroke="#38bdf8" stroke-width="2.1"/>
        <polygon points="${pt(D)} ${pt(H)} ${pt(G)} ${pt(I)}" fill="rgba(139,92,246,0.15)" stroke="#a78bfa" stroke-width="2.1"/>
        ${stage >= 1 ? `<polygon points="${pt(B)} ${pt(D)} ${pt(I)}" fill="rgba(250,204,21,0.20)" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''}
        ${stage >= 2 ? `<polygon points="${pt(B)} ${pt(C)} ${pt(I)}" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''}
        <polygon points="${pt(F)} ${pt(H)} ${pt(I)}" fill="${stage >= 4 ? 'rgba(16,185,129,0.46)' : 'rgba(244,63,94,0.30)'}" stroke="${stage >= 4 ? '#10b981' : '#f43f5e'}" stroke-width="2.3"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${I[0]}" y2="${I[1]}" stroke="#fbbf24" stroke-width="2.5"/>
        <line x1="${H[0]}" y1="${H[1]}" x2="${I[0]}" y2="${I[1]}" stroke="#f43f5e" stroke-width="1.8"/>
        <circle cx="${F[0].toFixed(1)}" cy="${F[1].toFixed(1)}" r="4.8" fill="#fbbf24" stroke="#0f172a" stroke-width="1.3"/>
        <!-- Draggable vertex G with glowing halo -->
        <circle class="viz-drag-halo" cx="${G[0].toFixed(1)}" cy="${G[1].toFixed(1)}" r="12" fill="none" stroke="#10b981" stroke-width="2"/>
        <circle class="viz-drag-handle" data-drag="g" cx="${G[0].toFixed(1)}" cy="${G[1].toFixed(1)}" r="6.5" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
        <text x="${A[0]-12}" y="${A[1]+4}" font-size="12" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0]+8}" y="${B[1]+4}" font-size="12" font-weight="900" fill="var(--fg)">B</text>
        <text x="${C[0]+8}" y="${C[1]+4}" font-size="12" font-weight="900" fill="var(--fg)">C</text>
        <text x="${D[0]-14}" y="${D[1]+4}" font-size="12" font-weight="900" fill="var(--fg)">D</text>
        <text x="${H[0]+6}" y="${H[1]-6}" font-size="12" font-weight="900" fill="#a78bfa">H</text>
        <text x="${G[0]+14}" y="${G[1]+5}" font-size="12" font-weight="900" fill="#10b981">G (kéo)</text>
        <text x="${I[0]-13}" y="${I[1]+4}" font-size="12" font-weight="900" fill="#a78bfa">I</text>
        <text x="${F[0].toFixed(1)}" y="${F[1]-8}" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">F</text>
        <!-- Compact floating metric badges instead of giant boxed prose -->
        <text x="348" y="84" font-size="12" font-weight="800" fill="#fbbf24">S(△BDI) = ${sBDI.toFixed(1)} cm²</text>
        <text x="348" y="108" font-size="12" font-weight="800" fill="#38bdf8">S(△BCI) = ${sBCI.toFixed(1)} cm²</text>
        <text x="348" y="134" font-size="12" font-weight="800" fill="var(--fg)">DF = ${df.toFixed(2)} cm • FH = ${fh.toFixed(2)} cm</text>
        <text x="348" y="164" font-size="14.5" font-weight="900" fill="#10b981">S(△FHI) = ${sFHI.toFixed(2)} cm²</text>
      `;
      el.querySelector('#v15-114a-info').innerHTML =
        `Chung đáy BI ⇒ <b>DF : FC = ${sBDI.toFixed(1)} : ${sBCI.toFixed(1)}</b> ⇒ <b>DF = ${df.toFixed(2)} cm, FH = ${fh.toFixed(2)} cm</b> ⇒ <b>S(△FHI) = ${sFHI.toFixed(2)} cm²</b>.`;
    }

    bSlider.addEventListener('input', () => { bSide = +bSlider.value / 10; stage = Math.max(stage, 3); render(); });
    el.querySelector('#v15-114a-orig').addEventListener('click', () => { bSide = 4.0; bSlider.value = '40'; stage = 4; render(); });

    svg.addEventListener('pointerdown', (e) => {
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      const gx = ox + bSide * sc, gy = oy + bSide * sc;
      if (Math.hypot(sx - gx, sy - gy) < 28) {
        dragging = true;
        svg.setPointerCapture(e.pointerId);
        e.preventDefault();
      }
    });
    svg.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      const est = (((sx - ox) + (sy - oy)) / 2) / sc;
      bSide = Math.round(Math.max(2.0, Math.min(5.8, est)) * 5) / 5;
      bSlider.value = String(Math.round(bSide * 10));
      stage = Math.max(stage, 3);
      render();
    });
    svg.addEventListener('pointerup', () => { dragging = false; });
    svg.addEventListener('pointercancel', () => { dragging = false; });

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; if (st === 0 || st === 4) { bSide = 4.0; bSlider.value = '40'; } render(); };
    render();
  };

  regVar('114-2', 'Định Lý Cánh Bướm Hình Thang: S(OAB) = 4, S(OCD) = 9 ⇒ S(ABCD) = (√4 + √9)² = 25 cm²', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình thang <code>ABCD</code> (<code>AB ∥ CD</code>) có hai đường chéo cắt tại <code>O</code>; biết <code>S(OAB) = 4</code> và <code>S(OCD) = 9</code>.',
    '👣 <b>Bước 1/4:</b> Vì <code>AB ∥ CD</code> nên <code>S(△DAB) = S(△CAB)</code>; trừ phần chung <code>△OAB</code> cho 2 cánh bướm bằng nhau: <code>S(OAD) = S(OBC) = x</code>!',
    '🔎 <b>Bước 2/4:</b> Dọc đường chéo <code>AC</code>: tỉ số <code>OA / OC = 4 / x = x / 9</code>!',
    '📐 <b>Bước 3/4:</b> Nhân chéo <code>x² = 4 × 9 = 36 ⇒ x = 6 cm²</code> cho mỗi cánh bướm hai bên!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng cả 4 mảnh <code>4 + 6 + 6 + 9 = (2 + 3)² = <b>25 cm²</b></code>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-114b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-114b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-114b-svg');
    function render() {
      // A(150,52), B(290,52) [len 140]; D(85,222), C(355,222) [len 270 -> ratio 2:3 => A(140,54), B(260,54) len 120; D(95,219), C(275,219) len 180; O=(188, 120)]
      const A=[122,52], B=[258,52], D=[72,222], C=[276,222]; // AB=136, DC=204 (2:3!), O = (2/5 C + 3/5 A) = (0.4*276+0.6*122, 0.4*222+0.6*52) = (183.6, 120)
      const O=[183.6, 120], pt = p => p.join(',');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Hình Thang Cánh Bướm: Hai Cánh Bên Bằng Trung Bình Nhân √(4 × 9) = 6 cm²</text>
        <polygon points="${pt(O)} ${pt(A)} ${pt(B)}" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="${pt(O)} ${pt(D)} ${pt(C)}" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2"/>
        <polygon points="${pt(O)} ${pt(A)} ${pt(D)}" fill="${st >= 1 ? 'rgba(16,185,129,0.34)' : 'rgba(148,163,184,0.12)'}" stroke="#10b981" stroke-width="2"/>
        <polygon points="${pt(O)} ${pt(B)} ${pt(C)}" fill="${st >= 1 ? 'rgba(16,185,129,0.34)' : 'rgba(148,163,184,0.12)'}" stroke="#10b981" stroke-width="2"/>
        <text x="186" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">4 cm²</text>
        <text x="178" y="186" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">9 cm²</text>
        <text x="132" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">${st >= 3 ? '6 cm²' : 'x'}</text>
        <text x="234" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">${st >= 3 ? '6 cm²' : (st >= 1 ? 'x' : '?')}</text>
        <text x="114" y="46" font-size="11.5" font-weight="800" fill="var(--fg)">A</text>
        <text x="264" y="46" font-size="11.5" font-weight="800" fill="var(--fg)">B</text>
        <text x="283" y="228" font-size="11.5" font-weight="800" fill="var(--fg)">C</text>
        <text x="58" y="228" font-size="11.5" font-weight="800" fill="var(--fg)">D</text>
        <rect x="304" y="52" width="198" height="170" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="403" y="79" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">CÔNG THỨC CÁNH BƯỚM</text>
        <text x="403" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">S(OAD) = S(OBC) = x</text>
        <text x="403" y="134" text-anchor="middle" font-size="12.5" font-weight="800" fill="#38bdf8">4 / x = x / 9 ⇒ x = 6</text>
        <line x1="320" y1="152" x2="486" y2="152" stroke="var(--border)"/>
        <text x="403" y="182" text-anchor="middle" font-size="14" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--muted)'}">${st >= 4 ? 'Tổng = 25 cm²!' : '(√S₁ + √S₂)²'}</text>
        <text x="403" y="205" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--muted)">4 + 6 + 6 + 9 = 25</text>
      `;
      el.querySelector('#v15-114b-info').innerHTML = `Cánh bướm hình thang: <b>x = √(4 × 9) = 6 cm²</b> ⇒ <b>S(ABCD) = 4 + 6 + 6 + 9 = 25 cm²</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('114-3', 'Quy Tắc Tích Chéo Diện Tích Tứ Giác Lồi Bất Kỳ: S₁ × S₃ = S₂ × S₄ (6 × 20 = 15 × 8)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tứ giác lồi <code>ABCD</code> không có cạnh song song: biết <code>S(OAB)=6, S(OBC)=15, S(OCD)=20</code>.',
    '👣 <b>Bước 1/4:</b> Nhìn nửa phía đỉnh <code>B</code> trên đường chéo <code>AC</code>: <code>OA / OC = S(OAB) / S(OBC) = 6 / 15 = 2 / 5</code>.',
    '🔎 <b>Bước 2/4:</b> Nhìn nửa phía đỉnh <code>D</code> cũng trên <code>AC</code>: <code>S(OAD) / S(OCD) = OA / OC = 2 / 5</code>!',
    '📐 <b>Bước 3/4:</b> Quy tắc tích hai tam giác đối đỉnh: <code>S(OAB) × S(OCD) = S(OBC) × S(OAD) = 120</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích luống thứ tư là <b>S(△OAD) = 120 ÷ 15 = 8 m²</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-114c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-114c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-114c-svg');
    function render() {
      const O=[162,118], A=[106,56], C=[302,211], B=[254,50], D=[70,210], pt = p => p.join(',');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Tứ Giác Lồi Bất Kỳ: Tích Diện Tích Hai Tam Giác Đối Đỉnh Luôn Bằng Nhau!</text>
        <polygon points="${pt(O)} ${pt(A)} ${pt(B)}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="${pt(O)} ${pt(B)} ${pt(C)}" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2"/>
        <polygon points="${pt(O)} ${pt(C)} ${pt(D)}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="${pt(O)} ${pt(D)} ${pt(A)}" fill="${st >= 4 ? 'rgba(16,185,129,0.44)' : 'rgba(244,63,94,0.28)'}" stroke="${st >= 4 ? '#10b981' : '#f43f5e'}" stroke-width="2.2"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#d97706" stroke-width="2.5"/>
        <text x="176" y="77" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">6 m²</text>
        <text x="242" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">15 m²</text>
        <text x="178" y="186" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">20 m²</text>
        <text x="108" y="142" text-anchor="middle" font-size="13.5" font-weight="900" fill="#d97706">${st >= 4 ? '8 m²' : '?'}</text>
        <rect x="322" y="54" width="182" height="164" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="413" y="80" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">QUY TẮC TÍCH CHÉO</text>
        <text x="413" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">6 × 20 = 120</text>
        <text x="413" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">15 × S(OAD) = 120</text>
        <line x1="336" y1="152" x2="490" y2="152" stroke="var(--border)"/>
        <text x="413" y="184" text-anchor="middle" font-size="14.5" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--muted)'}">${st >= 4 ? 'S(OAD) = 8 m²!' : 'OA : OC = 2 : 5'}</text>
      `;
      el.querySelector('#v15-114c-info').innerHTML = `Tích hai mảnh đối đỉnh: <b>6 × 20 = 15 × S(△OAD) = 120 ⇒ S(△OAD) = 8 m²</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('114-4', 'Định Lý 1/7 Diện Tích Của Routh–Feynman: Ba Đường Chia Cạnh 2:1 Bao Quanh Lõi 70 / 7 = 10 cm²', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> (<code>70 cm²</code>) với <code>BD=2DC, CE=2EA, AF=2FB</code> tạo tam giác lõi <code>△PQR</code>.',
    '👣 <b>Bước 1/4:</b> Xét giao điểm <code>Q = AD ∩ BE</code>: chia <code>△ABC</code> thành 3 mảnh <code>△ACQ (v), △ABQ (2v), △BCQ (4v)</code>!',
    '🔎 <b>Bước 2/4:</b> Cộng <code>v + 2v + 4v = 7v = 70 cm² ⇒ v = 10 cm²</code>, nên mảnh viền <code>S(△ABQ) = 2v = 20 cm²</code>!',
    '📐 <b>Bước 3/4:</b> Đối xứng vòng quanh cho cả 3 mảnh viền không chồng lấn <code>△ABQ, △BCR, △CAP</code> đều bằng <code>20 cm²</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích tam giác lõi ở tâm là <b>70 − 3 × 20 = 10 cm²</b> (đúng <code>1/7</code> diện tích lớn)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-114d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-114d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-114d-svg');
    function render() {
      // A(170, 48), B(52, 246), C(298, 246) — clear gap below title at y=21
      const A=[170,48], B=[52,246], C=[298,246];
      const lerp = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
      const D = lerp(B, C, 2/3), E = lerp(C, A, 2/3), F = lerp(A, B, 2/3);
      // Barycentric of Q = AD ∩ BE: BD=2DC -> C gets 2, B gets 1; CE=2EA -> A gets 2, C gets 1 => A:4, B:1, C:2 (/7)
      const bary = (a, b, c) => [(a*A[0]+b*B[0]+c*C[0])/7, (a*A[1]+b*B[1]+c*C[1])/7];
      const Q = bary(4, 1, 2), R = bary(2, 4, 1), P = bary(1, 2, 4), pt = p => p.join(',');
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Định Lý 1/7 Diện Tích (Routh–Feynman): v + 2v + 4v = 7v = 70 cm²</text>
        <polygon points="${pt(A)} ${pt(B)} ${pt(C)}" fill="rgba(148,163,184,0.12)" stroke="var(--border-bright)" stroke-width="2"/>
        ${st >= 2 ? `<polygon points="${pt(A)} ${pt(B)} ${pt(Q)}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.6"/>` : ''}
        ${st >= 3 ? `<polygon points="${pt(B)} ${pt(C)} ${pt(R)}" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="1.6"/>
                     <polygon points="${pt(C)} ${pt(A)} ${pt(P)}" fill="rgba(168,85,247,0.26)" stroke="#a855f7" stroke-width="1.6"/>` : ''}
        <polygon points="${pt(P)} ${pt(Q)} ${pt(R)}" class="${st >= 4 ? 'fx-target-pulse' : ''}" fill="${st >= 4 ? 'rgba(16,185,129,0.56)' : 'rgba(250,204,21,0.32)'}" stroke="${st >= 4 ? '#10b981' : '#d97706'}" stroke-width="2.4"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="var(--fg)" stroke-width="1.35" stroke-dasharray="${st >= 1 ? '5,3' : ''}" opacity="0.72"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="var(--fg)" stroke-width="1.35" stroke-dasharray="${st >= 1 ? '5,3' : ''}" opacity="0.72"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${F[0]}" y2="${F[1]}" stroke="var(--fg)" stroke-width="1.35" stroke-dasharray="${st >= 1 ? '5,3' : ''}" opacity="0.72"/>
        <text x="174" y="184" text-anchor="middle" font-size="12.5" font-weight="900" fill="#d97706">${st >= 4 ? '10' : 'PQR'}</text>
        <text x="170" y="41" text-anchor="middle" font-size="11.5" font-weight="850" fill="var(--fg)">A</text>
        <text x="38" y="252" font-size="11.5" font-weight="850" fill="var(--fg)">B</text>
        <text x="304" y="252" font-size="11.5" font-weight="850" fill="var(--fg)">C</text>
        <rect x="322" y="48" width="184" height="178" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="414" y="74" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">PHÂN HOẠCH 4 MẢNH</text>
        <text x="414" y="102" text-anchor="middle" font-size="11.8" font-weight="800" fill="#38bdf8">S(△ABQ) = 20 cm²</text>
        <text x="414" y="126" text-anchor="middle" font-size="11.8" font-weight="800" fill="#f59e0b">S(△BCR) = 20 cm²</text>
        <text x="414" y="150" text-anchor="middle" font-size="11.8" font-weight="800" fill="#c084fc">S(△CAP) = 20 cm²</text>
        <line x1="336" y1="168" x2="492" y2="168" stroke="var(--border)"/>
        <text x="414" y="198" text-anchor="middle" font-size="13.8" font-weight="900" fill="#10b981">Lõi = 70 − 60 = 10 cm²!</text>
      `;
      el.querySelector('#v15-114d-info').innerHTML = `Ba mảnh viền đối xứng <code>3 × 20 = 60 cm²</code> bao quanh lõi trung tâm <b>S(△PQR) = 70 − 60 = 10 cm² (= 1/7 S)</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 115-1..4: SƠ ĐỒ ĐOẠN THẲNG, TỈ SỐ VẬN TỐC & ĐÀN BÒ ĂN CỎ NEWTON
  // ==========================================================================
  ECAP.g6_barmodel = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cùng quãng đường <code>AB</code>: đi <code>40 km/h</code> trễ 30 phút (<code>+0.5h</code>), đi <code>60 km/h</code> sớm 30 phút (<code>−0.5h</code>).',
    '👣 <b>Bước 1/4:</b> Trên trục thời gian quanh Giờ hẹn, tổng độ lệch thời gian giữa hai phương án là <code>0.5 + 0.5 = 1.0 giờ</code>!',
    '🔎 <b>Bước 2/4:</b> Vận tốc tỉ lệ <code>40 : 60 = 2 : 3</code> ⇒ Thời gian tỉ lệ nghịch <code>t₁ : t₂ = 3 : 2</code> (Sơ đồ thanh 3 phần vs 2 phần)!',
    '📐 <b>Bước 3/4:</b> Hiệu <code>3 − 2 = 1</code> phần ứng với <code>1 giờ</code> ⇒ <code>t₁ = 3 giờ</code> và <code>t₂ = 2 giờ</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Quãng đường <b>AB = 40 × 3 = 60 × 2 = 120 km</b>!'
  ];

  REG.g6_barmodel = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-115a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⏱ Kéo mốc thời gian chạy thử: <b id="v15-115a-tlbl" class="readout-mono">t = 2.50 giờ (Giờ hẹn)</b></span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="v15-115a-t" type="range" min="0" max="300" step="10" value="250" class="ctrl-slider" style="width:155px;" />
            <button type="button" id="v15-115a-due" class="btn btn-primary stepper-btn">⏰ Mốc 2.5h</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="v15-115a-info"></div>
      </div>
    `;
    let st = 0, tHr = 2.5;
    const svg = el.querySelector('#v15-115a-svg'), tSlider = el.querySelector('#v15-115a-t');
    function render() {
      const d1 = Math.min(120, 40 * tHr), d2 = Math.min(120, 60 * tHr);
      const xStart = 138, roadW = 336;
      const p1 = xStart + (d1 / 120) * roadW, p2 = xStart + (d2 / 120) * roadW;
      el.querySelector('#v15-115a-tlbl').textContent = `t = ${tHr.toFixed(2)} giờ${Math.abs(tHr - 2.5) < 0.05 ? ' (Giờ hẹn)' : ''}`;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Singapore Bar Model: Tỉ Số Vận Tốc 2 : 3 ⇄ Tỉ Số Thời Gian 3 : 2 (AB = 120 km)</text>
        <!-- Bar t1 (3 units = 3 hours) -->
        <text x="22" y="68" font-size="11.8" font-weight="900" fill="#fb7185">Xe 40 km/h (t₁):</text>
        <rect x="138" y="50" width="108" height="28" rx="5" fill="rgba(244,63,94,0.26)" stroke="#f43f5e" stroke-width="1.8"/>
        <rect x="250" y="50" width="108" height="28" rx="5" fill="rgba(244,63,94,0.26)" stroke="#f43f5e" stroke-width="1.8"/>
        <rect x="362" y="50" width="108" height="28" rx="5" fill="${st >= 1 ? 'rgba(250,204,21,0.34)' : 'rgba(244,63,94,0.26)'}" stroke="#fbbf24" stroke-width="2"/>
        <text x="192" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">1 phần (1h)</text>
        <text x="304" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">1 phần (1h)</text>
        <text x="416" y="69" text-anchor="middle" font-size="11.5" font-weight="900" fill="#d97706">${st >= 1 ? 'Δt = 1 giờ' : '1 phần (1h)'}</text>
        <!-- Bar t2 (2 units = 2 hours) -->
        <text x="22" y="114" font-size="11.8" font-weight="900" fill="#34d399">Xe 60 km/h (t₂):</text>
        <rect x="138" y="96" width="108" height="28" rx="5" fill="rgba(16,185,129,0.26)" stroke="#10b981" stroke-width="1.8"/>
        <rect x="250" y="96" width="108" height="28" rx="5" fill="rgba(16,185,129,0.26)" stroke="#10b981" stroke-width="1.8"/>
        <text x="192" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">1 phần (1h)</text>
        <text x="304" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">1 phần (1h)</text>
        <!-- Scheduled deadline vertical line at 2.5h = 138 + 2.5*112 = 416 -->
        <line x1="416" y1="40" x2="416" y2="140" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="416" y="154" text-anchor="middle" font-size="11.2" font-weight="900" fill="#38bdf8">⏰ Giờ hẹn 2.5h (−30p | +30p)</text>
        <!-- Live Two-Lane Highway Track AB = 120 km with Lifelike Olympiad School Buses -->
        <text x="22" y="196" font-size="11.5" font-weight="800" fill="#fb7185">Xe buýt 40 km/h:</text>
        <text x="22" y="224" font-size="11.5" font-weight="800" fill="#34d399">Xe buýt 60 km/h:</text>
        ${window.SVG_SPRITES.asphaltRoad(xStart - 12, 206, xStart + roadW + 14, 44)}
        <line x1="${xStart + roadW}" y1="184" x2="${xStart + roadW}" y2="228" stroke="#d97706" stroke-width="2.4" stroke-dasharray="3 3"/>
        ${window.SVG_SPRITES.bus(p1, 194, { scale: 0.68, dir: 1, color: '#f43f5e', moving: tHr > 0 && d1 < 120 })}
        <text x="${Math.max(154, Math.min(460, p1)).toFixed(1)}" y="177" text-anchor="middle" font-size="10.8" font-weight="900" fill="#fb7185">${d1.toFixed(0)} km</text>
        ${window.SVG_SPRITES.bus(p2, 217, { scale: 0.68, dir: 1, color: '#10b981', moving: tHr > 0 && d2 < 120 })}
        <text x="${Math.max(154, Math.min(460, p2)).toFixed(1)}" y="242" text-anchor="middle" font-size="10.8" font-weight="900" fill="#10b981">${d2.toFixed(0)} km</text>
        <text x="260" y="263" text-anchor="middle" font-size="12.4" font-weight="900" fill="${st >= 4 ? '#10b981' : '#fbbf24'}">
          ${st >= 4 ? '🎯 Quãng đường AB = 40 × 3 = 60 × 2 = 120 km!' : 'Hiệu 3 − 2 = 1 phần = 0.5h + 0.5h = 1 giờ ⇒ t₁ = 3h, t₂ = 2h'}
        </text>
      `;
      el.querySelector('#v15-115a-info').innerHTML =
        `Tại <b>t = ${tHr.toFixed(2)}h</b>: Xe 40 km/h đi được <b>${d1.toFixed(0)} km</b> • Xe 60 km/h đi được <b>${d2.toFixed(0)} km</b> (Đích B = 120 km).`;
    }
    tSlider.addEventListener('input', () => { tHr = +tSlider.value / 100; render(); });
    el.querySelector('#v15-115a-due').addEventListener('click', () => { tHr = 2.5; tSlider.value = '250'; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      tHr = [0.5, 2.0, 2.5, 3.0, 3.0][s] || 2.5;
      tSlider.value = String(Math.round(tHr * 100));
      render();
    };
    render();
  };

  regVar('115-2', 'Đàn Bò Ăn Cỏ Mọc Đều Của Isaac Newton: 15 Bò Gác Cỏ Mới + 6 Bò Ăn 72 Suất Cỏ Gốc = 12 Ngày!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Kịch bản 1: <code>27 bò × 6 ngày = 162 suất</code>; Kịch bản 2: <code>23 bò × 9 ngày = 207 suất</code>.',
    '👣 <b>Bước 1/4:</b> Chênh lệch <code>207 − 162 = 45 suất</code> chính là cỏ mọc thêm trong <code>9 − 6 = 3 ngày</code> ⇒ Mọc <b>15 suất/ngày</b>!',
    '🔎 <b>Bước 2/4:</b> Lượng cỏ có sẵn từ đầu trên đồng là <code>G₀ = 162 − 6 × 15 = 72 suất</code>!',
    '📐 <b>Bước 3/4:</b> Với <code>21</code> con bò: cử riêng <b>15 con bò</b> chuyên ăn sạch 15 suất cỏ mới mọc mỗi ngày!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Còn <code>21 − 15 = 6</code> con bò ăn hết <code>72</code> suất cỏ gốc sau đúng <b>72 ÷ 6 = 12 ngày</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-115b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🐄 Chọn đàn bò thả vào đồng: <b id="v15-115b-lbl" class="readout-mono">21 con bò</b></span>
          <input id="v15-115b-c" type="range" min="16" max="33" value="21" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-115b-info"></div>
      </div>
    `;
    let cows = 21;
    const svg = el.querySelector('#v15-115b-svg'), slider = el.querySelector('#v15-115b-c');
    function render() {
      const net = cows - 15;
      const days = (72 / net).toFixed(72 % net === 0 ? 0 : 1);
      const S = window.SVG_SPRITES;
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Mô Hình Đồng Cỏ Newton: Cỏ Gốc 72 Suất + Cỏ Mọc 15 Suất/Ngày</text>
        <rect x="26" y="42" width="222" height="162" rx="11" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
        <text x="137" y="64" text-anchor="middle" font-size="11.8" font-weight="900" fill="#34d399">ĐỘI 1: GÁC CỎ MỚI MỌC</text>
        <text x="137" y="88" text-anchor="middle" font-size="20" font-weight="900" fill="var(--fg)">15 con bò</text>
        ${S.grassPatch(40, 146, 194, { fresh: true })}
        ${S.cow(92, 145, { scale: 0.92, dir: 1 })}
        ${S.cow(178, 145, { scale: 0.88, dir: -1 })}
        <text x="137" y="170" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--muted)">Ăn vừa khít 15 suất cỏ mới/ngày</text>
        <text x="137" y="190" text-anchor="middle" font-size="11.5" font-weight="800" fill="#10b981">⇒ Khóa đồng cỏ về tĩnh!</text>

        <rect x="272" y="42" width="222" height="162" rx="11" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="383" y="64" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">ĐỘI 2: ĂN CỎ GỐC (72 SUẤT)</text>
        <text x="383" y="88" text-anchor="middle" font-size="20" font-weight="900" fill="var(--fg)">${cows} − 15 = ${net} bò</text>
        ${S.grassPatch(286, 146, 194, { fresh: false })}
        ${S.cow(346, 145, { scale: 0.92, dir: 1 })}
        ${net >= 8 ? S.cow(426, 145, { scale: 0.86, dir: -1 }) : ''}
        <text x="383" y="169" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--muted)">Thời gian = 72 ÷ ${net}</text>
        <text x="383" y="192" text-anchor="middle" font-size="15" font-weight="900" fill="#d97706">= ${days} ngày!</text>

        <rect x="12" y="216" width="496" height="40" rx="9" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="241" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">Kiểm chứng: 27 bò → 72/(27−15) = 6 ngày ✓ • 23 bò → 72/(23−15) = 9 ngày ✓ • 21 bò → 12 ngày ✓</text>
      `;
      el.querySelector('#v15-115b-lbl').textContent = `${cows} con bò`;
      el.querySelector('#v15-115b-info').innerHTML = `Với <b>${cows} con bò</b>: 15 bò ăn cỏ mọc + <b>${net} bò</b> ăn 72 suất cỏ gốc ⇒ Hết sạch sau <b>${days} ngày</b>.`;
    }
    slider.addEventListener('input', () => { cows = +slider.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      cows = [27, 23, 27, 21, 21][st] || 21;
      slider.value = String(cows);
      render();
    };
    render();
  });

  regVar('115-3', 'Hai Xe Ngược Chiều Gặp Nhau 2 Lần (1·AB Và 3·AB): AB = 3 × 40 − 18 = 102 km!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> An xuất phát từ <code>A</code>, Bình từ <code>B</code>; lần gặp 1 cách <code>A</code> là <code>40 km</code>, lần gặp 2 cách <code>B</code> là <code>18 km</code>.',
    '👣 <b>Bước 1/4:</b> Tới Lần gặp 1: hai xe đi chụm vào nhau nên tổng quãng đường cả hai là <b><code>1 × AB</code></b> (riêng An đi <code>40 km</code>).',
    '🔎 <b>Bước 2/4:</b> Khi mỗi xe chạm đầu bên kia, tổng quãng đường hai xe là <code>2 × AB</code>; quay đầu gặp lại lần 2 cộng thêm <code>1 × AB</code> = <b><code>3 × AB</code></b>!',
    '📐 <b>Bước 3/4:</b> Tổng quãng đường gấp <code>3</code> lần ⇒ Riêng An cũng đi gấp 3 lần: <code>3 × 40 = 120 km</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> An đi trọn <code>AB</code> rồi quay lại <code>18 km</code> ⇒ <b>AB = 120 − 18 = 102 km</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-115c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-115c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-115c-svg');
    function render() {
      const S = window.SVG_SPRITES;
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Sơ Đồ Gấp Khúc Lần Gặp 1 (Tổng = 1·AB) &amp; Lần Gặp 2 (Tổng = 3·AB)</text>
        ${S.asphaltRoad(42, 76, 478, 18)}
        <circle cx="50" cy="76" r="4.5" fill="#38bdf8"/><text x="50" y="59" text-anchor="middle" font-size="11.8" font-weight="900" fill="#38bdf8">A (0 km)</text>
        <circle cx="470" cy="76" r="4.5" fill="#f59e0b"/><text x="470" y="59" text-anchor="middle" font-size="11.8" font-weight="900" fill="#f59e0b">B (102 km)</text>
        <!-- Meet 1 -->
        <line x1="50" y1="112" x2="215" y2="112" stroke="#10b981" stroke-width="3.5"/>
        <line x1="470" y1="112" x2="215" y2="112" stroke="#fbbf24" stroke-width="3.5" stroke-dasharray="5 3"/>
        ${S.car(195, 107, { scale: 0.68, dir: 1, color: '#10b981', moving: true, beam: false })}
        ${S.car(235, 107, { scale: 0.68, dir: -1, color: '#f59e0b', moving: true, beam: false })}
        <text x="128" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34d399">An lần 1: 40 km</text>
        <text x="348" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fbbf24">Tổng 2 xe = 1 × AB</text>
        <!-- Meet 2 -->
        ${st >= 2 ? `
          <path d="M 50 160 L 470 160 L 396 186" fill="none" stroke="#10b981" stroke-width="3.2"/>
          ${S.car(396, 183, { scale: 0.70, dir: -1, color: '#10b981', moving: true })}
          <text x="260" y="151" text-anchor="middle" font-size="11.5" font-weight="900" fill="#34d399">Hành trình An tới Lần gặp 2 = 3 × 40 = 120 km (= AB + 18 km)</text>
          <text x="440" y="203" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fb7185">Quay lại 18 km</text>
        ` : ''}
        <rect x="50" y="216" width="420" height="42" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="242" text-anchor="middle" font-size="13.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 4 ? '🎯 AB = 3 × 40 − 18 = 120 − 18 = 102 km!' : 'Quy luật vàng: Thời gian tới Lần gặp 2 gấp đúng 3 lần Lần gặp 1!'}
        </text>
      `;
      el.querySelector('#v15-115c-info').innerHTML = `Lần gặp 1 tổng quãng đường = <b>1·AB</b> (An đi 40 km) ⇒ Lần gặp 2 tổng = <b>3·AB</b> (An đi 120 km = AB + 18) ⇒ <b>AB = 102 km</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('115-4', 'Ba Vòi Nước Mở Đôi Một (12h, 15h, 20h) — Đặt Dung Tích Ảo BCNN = 60 Lít Giải Trong 5 Giây!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mở cặp <code>(1+2) → 12h</code>, cặp <code>(2+3) → 15h</code>, cặp <code>(1+3) → 20h</code>.',
    '👣 <b>Bước 1/4:</b> Chọn dung tích bể ảo <code>V = BCNN(12, 15, 20) = 60 lít</code> để triệt tiêu sạch mọi phân số!',
    '🔎 <b>Bước 2/4:</b> Lưu lượng các cặp mỗi giờ: <code>V₁+V₂ = 5 L/h</code>, <code>V₂+V₃ = 4 L/h</code>, <code>V₁+V₃ = 3 L/h</code>!',
    '📐 <b>Bước 3/4:</b> Cộng đối xứng rồi chia 2: <code>V₁ + V₂ + V₃ = (5 + 4 + 3) ÷ 2 = 6 L/h</code> (riêng từng vòi là <code>2, 3, 1 L/h &gt; 0</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mở cả 3 vòi chảy đầy bể 60 lít sau đúng <b>60 ÷ 6 = 10 giờ</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-115d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-115d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-115d-svg');
    function render() {
      const fillH = [12, 38, 68, 98, 122][st] || 12;
      const waterTop = 204 - fillH;
      const S = window.SVG_SPRITES;
      const pour = st >= 1 && st < 4;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Bể Nước Ảo 60 Lít: (V₁+V₂)=5 L/h • (V₂+V₃)=4 L/h • (V₁+V₃)=3 L/h</text>
        <!-- Glass Water Tank & 3 Real Chrome Faucets -->
        <rect x="48" y="78" width="166" height="128" rx="9" fill="var(--card)" stroke="#38bdf8" stroke-width="2.4"/>
        <rect x="51" y="${waterTop}" width="160" height="${fillH}" rx="7" fill="rgba(56,189,248,0.40)"/>
        <path d="M 52 ${waterTop} q 20 -4 40 0 t 40 0 t 40 0 t 38 0" fill="none" stroke="#bae6fd" stroke-width="1.8" class="fx-wave-drift"/>
        <circle cx="92" cy="196" r="2.1" fill="#e0f2fe" class="fx-bubble-rise"/>
        <circle cx="164" cy="198" r="1.7" fill="#e0f2fe" class="fx-bubble-rise-d2"/>
        ${S.faucet(82, 54, { open: pour || st === 0, waterY: waterTop, color: '#38bdf8', label: 'V₁(2L)' })}
        ${S.faucet(131, 54, { open: pour || st === 0, waterY: waterTop, color: '#10b981', label: 'V₂(3L)' })}
        ${S.faucet(180, 54, { open: pour, waterY: waterTop, color: '#f59e0b', label: 'V₃(1L)' })}
        <text x="131" y="152" text-anchor="middle" font-size="14.5" font-weight="900" fill="var(--fg)">Bể V = 60 Lít</text>
        <rect x="242" y="54" width="246" height="152" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="365" y="80" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">CỘNG ĐỐI XỨNG VÒNG QUANH</text>
        <text x="258" y="106" font-size="11.8" font-weight="700" fill="var(--fg)">• Vòi 1 + Vòi 2 = 60/12 = 5 L/h</text>
        <text x="258" y="128" font-size="11.8" font-weight="700" fill="var(--fg)">• Vòi 2 + Vòi 3 = 60/15 = 4 L/h</text>
        <text x="258" y="150" font-size="11.8" font-weight="700" fill="var(--fg)">• Vòi 1 + Vòi 3 = 60/20 = 3 L/h</text>
        <line x1="258" y1="164" x2="472" y2="164" stroke="var(--border)"/>
        <text x="365" y="189" text-anchor="middle" font-size="12.8" font-weight="900" fill="#34d399">Cả 3 vòi = (5+4+3)/2 = 6 L/h</text>
        <rect x="48" y="220" width="440" height="38" rx="9" fill="rgba(16,185,129,0.16)" stroke="#10b981"/>
        <text x="268" y="244" text-anchor="middle" font-size="13.2" font-weight="900" fill="#d97706">${st >= 4 ? '🎯 Thời gian đầy bể = 60 ÷ 6 = 10 giờ (V₁=2, V₂=3, V₃=1 L/h ✓)' : 'Cộng 3 phương trình năng suất đôi một rồi chia 2'}</text>
      `;
      el.querySelector('#v15-115d-info').innerHTML = `Cộng 3 cặp chia đôi: <b>(1/12 + 1/15 + 1/20) ÷ 2 = 1/10 bể/giờ</b> ⇒ Đầy bể sau <b>10 giờ</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 116-1..4: ĐẠI SỐ BOOLE, CỔNG LOGIC & PHÉP TOÁN BIT (ACSL JUNIOR)
  // ==========================================================================
  ECAP.g6_booleangate = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mạch logic <code>Y = (A XOR B) AND (B OR (NOT C))</code> đang ở trạng thái thử <code>(0, 0, 0) → Y = 0</code>.',
    '👣 <b>Bước 1/4:</b> Khóa cổng <code>AND</code> cuối: bắt buộc <code>A XOR B = 1</code>, tức chỉ xét 2 nhánh <code>(A,B) = (0,1)</code> hoặc <code>(1,0)</code>!',
    '🔎 <b>Bước 2/4:</b> Nhánh <code>A = 0, B = 1</code>: vì <code>B = 1</code> nên cổng <code>OR</code> luôn bằng <code>1</code> cho cả <code>(0,1,0)</code> và <code>(0,1,1)</code> (2 bộ)!',
    '📐 <b>Bước 3/4:</b> Nhánh <code>A = 1, B = 0</code>: cần <code>NOT C = 1 ⇔ C = 0</code> ⇒ Thêm bộ thứ ba <code>(1, 0, 0)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong 8 tổ hợp đầu vào, có chính xác <b>3 bộ</b> làm sáng đèn LED: <code>(0,1,0), (0,1,1), (1,0,0)</code>!'
  ];

  REG.g6_booleangate = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-116a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <button type="button" id="v15-116a-ba" class="btn stepper-btn">Công tắc A = 0</button>
          <button type="button" id="v15-116a-bb" class="btn stepper-btn">Công tắc B = 0</button>
          <button type="button" id="v15-116a-bc" class="btn stepper-btn">Công tắc C = 0</button>
        </div>
        <div class="readout-box readout-mono" id="v15-116a-info"></div>
      </div>
    `;
    let A = 0, B = 0, C = 0;
    const svg = el.querySelector('#v15-116a-svg');
    function render() {
      const xorAB = A ^ B;
      const notC = 1 - C;
      const orBC = B | notC;
      const Y = xorAB & orBC;
      const wCol = b => b ? '#10b981' : '#64748b';
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Mạch Số Tương Tác ACSL: Y = (A XOR B) AND (B OR (NOT C))</text>
        <!-- Switches -->
        <g id="sw-a" style="cursor:pointer"><rect x="22" y="48" width="64" height="34" rx="8" fill="${A ? 'rgba(16,185,129,0.3)' : 'var(--card)'}" stroke="${wCol(A)}" stroke-width="2"/><text x="54" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">A = ${A}</text></g>
        <g id="sw-b" style="cursor:pointer"><rect x="22" y="114" width="64" height="34" rx="8" fill="${B ? 'rgba(16,185,129,0.3)' : 'var(--card)'}" stroke="${wCol(B)}" stroke-width="2"/><text x="54" y="136" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">B = ${B}</text></g>
        <g id="sw-c" style="cursor:pointer"><rect x="22" y="184" width="64" height="34" rx="8" fill="${C ? 'rgba(16,185,129,0.3)' : 'var(--card)'}" stroke="${wCol(C)}" stroke-width="2"/><text x="54" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">C = ${C}</text></g>
        <!-- Wires -->
        <line x1="86" y1="65" x2="156" y2="75" stroke="${wCol(A)}" stroke-width="2.6"/>
        <line x1="86" y1="131" x2="156" y2="95" stroke="${wCol(B)}" stroke-width="2.6"/>
        <line x1="86" y1="131" x2="236" y2="158" stroke="${wCol(B)}" stroke-width="2.6"/>
        <line x1="86" y1="201" x2="136" y2="201" stroke="${wCol(C)}" stroke-width="2.6"/>
        <!-- NOT C -->
        <rect x="136" y="184" width="66" height="34" rx="7" fill="var(--card)" stroke="${wCol(notC)}" stroke-width="2"/>
        <text x="169" y="205" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">NOT=${notC}</text>
        <line x1="202" y1="201" x2="236" y2="180" stroke="${wCol(notC)}" stroke-width="2.6"/>
        <!-- XOR -->
        <rect x="156" y="64" width="88" height="42" rx="9" fill="var(--card)" stroke="${wCol(xorAB)}" stroke-width="2.2"/>
        <text x="200" y="89" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">XOR = ${xorAB}</text>
        <!-- OR -->
        <rect x="236" y="148" width="84" height="42" rx="9" fill="var(--card)" stroke="${wCol(orBC)}" stroke-width="2.2"/>
        <text x="278" y="173" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">OR = ${orBC}</text>
        <!-- Final AND -->
        <line x1="244" y1="85" x2="342" y2="116" stroke="${wCol(xorAB)}" stroke-width="2.8"/>
        <line x1="320" y1="169" x2="342" y2="136" stroke="${wCol(orBC)}" stroke-width="2.8"/>
        <rect x="342" y="104" width="86" height="46" rx="10" fill="var(--card)" stroke="${wCol(Y)}" stroke-width="2.4"/>
        <text x="385" y="131" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">AND = ${Y}</text>
        <!-- LED -->
        <line x1="428" y1="127" x2="452" y2="127" stroke="${wCol(Y)}" stroke-width="3"/>
        <circle cx="476" cy="127" r="22" fill="${Y ? 'rgba(16,185,129,0.45)' : 'rgba(100,116,139,0.2)'}" stroke="${Y ? '#d97706' : 'var(--border)'}" stroke-width="2.6"/>
        <text x="476" y="132" text-anchor="middle" font-size="13" font-weight="900" fill="${Y ? '#d97706' : 'var(--muted)'}">Y=${Y}</text>
        <text x="260" y="252" text-anchor="middle" font-size="11.8" font-weight="800" fill="#fbbf24">3 bộ bật đèn LED (Y = 1): (0, 1, 0) • (0, 1, 1) • (1, 0, 0)</text>
      `;
      svg.querySelector('#sw-a').addEventListener('click', () => { A = 1 - A; render(); });
      svg.querySelector('#sw-b').addEventListener('click', () => { B = 1 - B; render(); });
      svg.querySelector('#sw-c').addEventListener('click', () => { C = 1 - C; render(); });
      el.querySelector('#v15-116a-ba').textContent = `Công tắc A = ${A}`;
      el.querySelector('#v15-116a-bb').textContent = `Công tắc B = ${B}`;
      el.querySelector('#v15-116a-bc').textContent = `Công tắc C = ${C}`;
      el.querySelector('#v15-116a-info').innerHTML = `Đầu vào <code>(${A}, ${B}, ${C})</code> ⇒ <code>A⊕B = ${xorAB}</code>, <code>B∨¬C = ${orBC}</code> ⇒ Đèn ra <b>Y = ${Y} (${Y ? 'SÁNG ✓' : 'TẮT'})</b>.`;
    }
    el.querySelector('#v15-116a-ba').addEventListener('click', () => { A = 1 - A; render(); });
    el.querySelector('#v15-116a-bb').addEventListener('click', () => { B = 1 - B; render(); });
    el.querySelector('#v15-116a-bc').addEventListener('click', () => { C = 1 - C; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const states = [[0,0,0],[0,1,0],[0,1,1],[1,0,0],[1,0,0]];
      [A, B, C] = states[st] || [0,0,0];
      render();
    };
    render();
  };

  regVar('116-2', 'Định Luật De Morgan Đảo Cổng 4 Biến: NOT((NOT A) OR B) AND (C OR D) = 1 × 3 = 3 Bộ', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức 4 công tắc <code>F = [NOT((NOT A) OR B)] AND (C OR D)</code> trên <code>2⁴ = 16</code> dòng.',
    '👣 <b>Bước 1/4:</b> Dùng Định luật De Morgan phá cổng <code>NOR</code>: <code>NOT((NOT A) OR B) = A AND (NOT B)</code>!',
    '🔎 <b>Bước 2/4:</b> Cụm <code>A AND (NOT B) = 1</code> ép cứng duy nhất <code>(A, B) = (1, 0)</code> (chỉ có <code>1</code> cách)!',
    '📐 <b>Bước 3/4:</b> Cụm độc lập <code>(C OR D) = 1</code> nhận <code>3</code> cặp <code>(0,1), (1,0), (1,1)</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Quy tắc nhân cho <b>1 × 3 = 3 bộ</b> làm <code>F = 1</code>: <code>(1,0,0,1), (1,0,1,0), (1,0,1,1)</code>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-116b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-116b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-116b-svg');
    function render() {
      let cells = '';
      for (let i = 0; i < 16; i++) {
        const A = (i >> 3) & 1, B = (i >> 2) & 1, C = (i >> 1) & 1, D = i & 1;
        const F = ((1 - ((1 - A) | B)) & (C | D));
        const r = Math.floor(i / 4), c = i % 4;
        const x = 28 + c * 70, y = 46 + r * 44;
        const hi = st >= 2 && A === 1 && B === 0;
        cells += `
          <rect x="${x}" y="${y}" width="62" height="36" rx="6"
            fill="${F ? 'rgba(16,185,129,0.36)' : (hi ? 'rgba(244,63,94,0.2)' : 'var(--card)')}"
            stroke="${F ? '#10b981' : (hi ? '#f43f5e' : 'var(--border)')}" stroke-width="${F ? 2.2 : 1.1}"/>
          <text x="${x + 31}" y="${y + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">${A}${B}${C}${D}</text>
          <text x="${x + 31}" y="${y + 30}" text-anchor="middle" font-size="10.5" font-weight="900" fill="${F ? '#d97706' : 'var(--muted)'}">F=${F}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Ma Trận Karnaugh 16 Trạng Thái: De Morgan Lọc Đúng Hàng AB = 10</text>
        ${cells}
        <rect x="316" y="46" width="184" height="172" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="408" y="74" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">BIẾN ĐỔI DE MORGAN</text>
        <text x="408" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">¬(¬A ∨ B) = A ∧ ¬B</text>
        <text x="408" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--fg)">• (A,B) = (1,0): 1 cách</text>
        <text x="408" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--fg)">• C ∨ D = 1: 3 cách</text>
        <line x1="332" y1="165" x2="484" y2="165" stroke="var(--border)"/>
        <text x="408" y="194" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">1 × 3 = 3 bộ TRUE!</text>
      `;
      el.querySelector('#v15-116b-info').innerHTML = `De Morgan: <b>NOT((NOT A) OR B) = A AND (NOT B)</b> ⇒ Khóa hàng <code>AB = 10</code> nhân 3 cột <code>CD ≠ 00</code> = <b>3 bộ</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('116-3', 'Bit-String Flicking ACSL: (11010₂ XOR 01110₂) + (11010₂ AND 01110₂) = 11010₂ OR 01110₂ = 30', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đặt thẳng 5 cột trọng số <code>[16, 8, 4, 2, 1]</code> cho <code>X = 11010₂ (26)</code> và <code>Y = 01110₂ (14)</code>.',
    '👣 <b>Bước 1/4:</b> Phép <code>X XOR Y</code> (khác nhau ghi 1): <code>10100₂ = 16 + 4 = 20</code>!',
    '🔎 <b>Bước 2/4:</b> Phép <code>X AND Y</code> (cùng bằng 1 ghi 1): <code>01010₂ = 8 + 2 = 10</code>!',
    '📐 <b>Bước 3/4:</b> Không có cột nào cả <code>XOR</code> lẫn <code>AND</code> cùng bằng 1 ⇒ Cộng không nhớ, bằng đúng <code>X OR Y = 11110₂</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị thập phân cần tìm là <b>20 + 10 = 30</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-116c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-116c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-116c-svg');
    function render() {
      const X = [1,1,0,1,0], Y = [0,1,1,1,0], W = [16,8,4,2,1];
      let cols = '';
      for (let i = 0; i < 5; i++) {
        const x = 140 + i * 56;
        const xr = X[i] ^ Y[i], an = X[i] & Y[i], orv = X[i] | Y[i];
        cols += `
          <text x="${x + 20}" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)">2^${4-i}=${W[i]}</text>
          <rect x="${x}" y="60" width="40" height="28" rx="5" fill="var(--card)" stroke="var(--border)"/><text x="${x+20}" y="79" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${X[i]}</text>
          <rect x="${x}" y="94" width="40" height="28" rx="5" fill="var(--card)" stroke="var(--border)"/><text x="${x+20}" y="113" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${Y[i]}</text>
          <rect x="${x}" y="136" width="40" height="28" rx="5" fill="${st>=1 && xr?'rgba(56,189,248,0.3)':'var(--card)'}" stroke="#38bdf8"/><text x="${x+20}" y="155" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">${st>=1?xr:'?'}</text>
          <rect x="${x}" y="170" width="40" height="28" rx="5" fill="${st>=2 && an?'rgba(245,158,11,0.3)':'var(--card)'}" stroke="#f59e0b"/><text x="${x+20}" y="189" text-anchor="middle" font-size="13" font-weight="900" fill="#fbbf24">${st>=2?an:'?'}</text>
          <rect x="${x}" y="212" width="40" height="30" rx="5" fill="${st>=3 && orv?'rgba(16,185,129,0.36)':'var(--card)'}" stroke="#10b981" stroke-width="2"/><text x="${x+20}" y="232" text-anchor="middle" font-size="13.5" font-weight="900" fill="#d97706">${st>=3?orv:'?'}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Bảng Cột Bit: (X XOR Y) + (X AND Y) ≡ X OR Y = 11110₂ = 30</text>
        <text x="30" y="79" font-size="12" font-weight="800" fill="var(--fg)">X (26):</text>
        <text x="30" y="113" font-size="12" font-weight="800" fill="var(--fg)">Y (14):</text>
        <text x="30" y="155" font-size="12" font-weight="900" fill="#38bdf8">X XOR Y:</text>
        <text x="30" y="189" font-size="12" font-weight="900" fill="#fbbf24">X AND Y:</text>
        <text x="30" y="232" font-size="12" font-weight="900" fill="#10b981">Tổng (=OR):</text>
        ${cols}
        <text x="436" y="155" font-size="12.5" font-weight="900" fill="#38bdf8">${st>=1?'= 20':''}</text>
        <text x="436" y="189" font-size="12.5" font-weight="900" fill="#fbbf24">${st>=2?'= 10':''}</text>
        <text x="436" y="232" font-size="14" font-weight="900" fill="#10b981">${st>=4?'= 30!':''}</text>
      `;
      el.querySelector('#v15-116c-info').innerHTML = `<code>11010₂ XOR 01110₂ = 20</code> + <code>11010₂ AND 01110₂ = 10</code> ⇒ Tổng <b>S = 30</b> (đúng bằng <code>X OR Y = 11110₂</code>).`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('116-4', 'Giải Mã Khóa Bí Mật X Từ X AND 13 = 5 Và X OR 13 = 29 — Bảo Toàn Tổng Bit X = 5 + 29 − 13 = 21!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biết <code>Y = 13 = 01101₂</code>, phần giao <code>X AND 13 = 5 = 00101₂</code> và hợp <code>X OR 13 = 29 = 11101₂</code>.',
    '👣 <b>Bước 1/4:</b> Tại từng cột bit <code>2ᵏ</code>, luôn có <code>xₖ + yₖ = (xₖ AND yₖ) + (xₖ OR yₖ)</code>!',
    '🔎 <b>Bước 2/4:</b> Cộng trên mọi cột suy ra định luật bảo toàn: <code>X + 13 = 5 + 29 = 34</code>!',
    '📐 <b>Bước 3/4:</b> Giải ngay <code>X = 34 − 13 = 21 = 10101₂</code> và thử lại từng cột <code>10101 AND 01101 = 00101 ✓</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số bí mật duy nhất là <b>X = 21</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-116d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-116d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-116d-svg');
    function render() {
      const cols = [
        { w: 16, y: 0, a: 0, o: 1, x: 1 },
        { w: 8,  y: 1, a: 0, o: 1, x: 0 },
        { w: 4,  y: 1, a: 1, o: 1, x: 1 },
        { w: 2,  y: 0, a: 0, o: 0, x: 0 },
        { w: 1,  y: 1, a: 1, o: 1, x: 1 }
      ];
      const bitCells = cols.map((c, idx) => {
        const bx = 296 + idx * 40;
        return `
          <rect x="${bx}" y="52" width="35" height="24" rx="5" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="${bx + 17.5}" y="68" text-anchor="middle" font-size="11" font-weight="900" fill="#38bdf8">${c.w}</text>
          <rect x="${bx}" y="82" width="35" height="24" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <text x="${bx + 17.5}" y="98" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">${c.y}</text>
          <rect x="${bx}" y="112" width="35" height="24" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <text x="${bx + 17.5}" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">${c.a}</text>
          <rect x="${bx}" y="142" width="35" height="24" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <text x="${bx + 17.5}" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">${c.o}</text>
          <rect x="${bx}" y="174" width="35" height="26" rx="5" fill="${st >= 2 && c.x ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="${st >= 2 && c.x ? '#10b981' : 'var(--border)'}" stroke-width="${st >= 2 && c.x ? 1.8 : 1.1}"/>
          <text x="${bx + 17.5}" y="191" text-anchor="middle" font-size="12" font-weight="900" fill="${st >= 2 ? (c.x ? '#10b981' : 'var(--muted)') : '#fbbf24'}">${st >= 2 ? c.x : '?'}</text>
        `;
      }).join('');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Bảo Toàn Trọng Số Nhị Phân {16, 8, 4, 2, 1}: X + Y = (X AND Y) + (X OR Y)</text>
        <circle cx="96" cy="128" r="62" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2.2"/>
        <circle cx="172" cy="128" r="62" fill="rgba(56,189,248,0.20)" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="64" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Chỉ X</text>
        <text x="64" y="133" text-anchor="middle" font-size="14.5" font-weight="900" fill="#fbbf24">${st >= 2 ? '{16}' : '?'}</text>
        <text x="134" y="98" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">AND=5</text>
        <text x="134" y="133" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">{4,1}</text>
        <text x="204" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#38bdf8">Chỉ 13</text>
        <text x="204" y="133" text-anchor="middle" font-size="14.5" font-weight="900" fill="#38bdf8">{8}</text>

        <text x="288" y="68" text-anchor="end" font-size="10.8" font-weight="850" fill="#38bdf8">Bit</text>
        <text x="288" y="98" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--fg)">Y=13</text>
        <text x="288" y="128" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--muted)">AND=5</text>
        <text x="288" y="158" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--muted)">OR=29</text>
        <text x="288" y="191" text-anchor="end" font-size="11.2" font-weight="900" fill="#10b981">X=?</text>
        ${bitCells}

        <rect x="34" y="218" width="452" height="38" rx="9" fill="var(--card)" stroke="${st >= 4 ? '#10b981' : 'var(--border)'}" stroke-width="${st >= 4 ? 2 : 1.2}"/>
        <text x="260" y="242" text-anchor="middle" font-size="12.8" font-weight="900" fill="${st >= 4 ? '#10b981' : '#fbbf24'}">
          ${st >= 3 ? '🎯 X = 16 + 4 + 1 = 21 (= 5 + 29 − 13 = 21 = 10101₂)!' : 'Hợp X OR 13 = {16, 8, 4, 1} = 29 • Riêng Y = {8, 4, 1} = 13'}
        </text>
      `;
      el.querySelector('#v15-116d-info').innerHTML = `Bảo toàn bit: <b>X = (X AND 13) + (X OR 13) − 13 = 5 + 29 − 13 = 21</b> (<code>10101₂</code>).`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 213-1..4: BẤT BIẾN ĐẠI SỐ & ĐƠN BIẾN XÓA BẢNG (VÒNG TRÒN NGA LỚP 7)
  // ==========================================================================
  ECAP.g7_blackboard = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng đen có <code>20</code> số <code>1..20</code> (Tổng <code>S₀ = 210</code>, đại lượng bất biến <code>I = ∑(xᵢ − 1) = 190</code>).',
    '👣 <b>Bước 1/4:</b> Xóa 1 cặp bất kỳ <code>(a, b)</code> thay bằng <code>a + b − 1</code>: còn <code>19</code> số, tổng giảm <code>−1</code> còn <code>209</code>, nhưng <code>I = 190</code> giữ nguyên!',
    '🔎 <b>Bước 2/4:</b> Gộp tiếp qua <code>10</code> bước ngẫu nhiên: còn <code>10</code> số, tổng <code>S = 200</code>, bất biến <code>I = ∑(xᵢ − 1) = 190</code> không nhúc nhích!',
    '📐 <b>Bước 3/4:</b> Sau <code>18</code> bước chỉ còn <code>2</code> số trên bảng, tổng của chúng luôn bằng <code>210 − 18 = 192</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sau bước thứ <code>19</code>, số duy nhất còn lại thỏa <code>X − 1 = 190</code> ⇒ <b>X = 191</b>!'
  ];

  REG.g7_blackboard = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-213a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <button type="button" id="v15-213a-step" class="btn btn-primary stepper-btn">⚡ Gộp ngẫu nhiên 1 cặp (a+b−1)</button>
          <button type="button" id="v15-213a-all" class="btn btn-amber stepper-btn">⏭ Gộp tới số cuối</button>
          <button type="button" id="v15-213a-rst" class="btn stepper-btn">↺ Khôi phục 1..20</button>
        </div>
        <div class="readout-box readout-mono" id="v15-213a-info"></div>
      </div>
    `;
    let nums = Array.from({ length: 20 }, (_, i) => i + 1);
    const svg = el.querySelector('#v15-213a-svg');
    function render() {
      const sum = nums.reduce((a, b) => a + b, 0);
      const inv = nums.reduce((a, b) => a + (b - 1), 0);
      const steps = 20 - nums.length;
      const chips = nums.map((v, idx) => {
        const r = Math.floor(idx / 5), c = idx % 5;
        const x = 22 + c * 62, y = 48 + r * 44;
        return `
          <rect x="${x}" y="${y}" width="55" height="35" rx="7" fill="${nums.length === 1 ? 'rgba(16,185,129,0.34)' : 'var(--card)'}" stroke="${nums.length === 1 ? '#10b981' : '#38bdf8'}" stroke-width="${nums.length === 1 ? 2.4 : 1.4}"/>
          <text x="${x + 27.5}" y="${y + 23}" text-anchor="middle" font-size="${nums.length === 1 ? 15 : 12.5}" font-weight="900" fill="var(--fg)">${v}</text>
        `;
      }).join('');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Bảng Phấn Moscow (Còn ${nums.length} số • Đã xóa ${steps}/19 bước): (a, b) ↦ a + b − 1</text>
        ${chips}
        <rect x="342" y="48" width="160" height="172" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="422" y="74" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fbbf24">BẤT BIẾN TUYỆT ĐỐI</text>
        <text x="422" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Tổng S = ${sum}</text>
        <text x="422" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">Số lượng k = ${nums.length}</text>
        <line x1="356" y1="142" x2="488" y2="142" stroke="var(--border)"/>
        <text x="422" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">I = ∑(xᵢ − 1) = S − k</text>
        <text x="422" y="198" text-anchor="middle" font-size="18" font-weight="900" fill="#10b981">I = ${inv}</text>
        <text x="260" y="252" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">${nums.length === 1 ? '🎯 Khi k = 1: X − 1 = 190 ⇒ X = 191 (Bất kể thứ tự xóa!)' : 'Mỗi bước cả S và k đều giảm 1 nên hiệu S − k = 190 BẤT BIẾN!'}</text>
      `;
      el.querySelector('#v15-213a-info').innerHTML = `Bước ${steps}/19: <b>Tổng S = ${sum}</b>, còn <b>${nums.length} số</b> ⇒ Bất biến <b>I = S − k = ${inv}</b> cố định!`;
    }
    function mergeOne(randomPick) {
      if (nums.length <= 1) return;
      const i = randomPick ? Math.floor(Math.random() * nums.length) : 0;
      const a = nums.splice(i, 1)[0];
      const j = randomPick ? Math.floor(Math.random() * nums.length) : 0;
      const b = nums.splice(j, 1)[0];
      nums.push(a + b - 1);
    }
    el.querySelector('#v15-213a-step').addEventListener('click', () => { mergeOne(true); render(); });
    el.querySelector('#v15-213a-all').addEventListener('click', () => { while (nums.length > 1) mergeOne(true); render(); });
    el.querySelector('#v15-213a-rst').addEventListener('click', () => { nums = Array.from({ length: 20 }, (_, i) => i + 1); render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      nums = Array.from({ length: 20 }, (_, i) => i + 1);
      const targetSteps = [0, 1, 10, 18, 19][st] || 0;
      for (let s = 0; s < targetSteps; s++) mergeOne(false);
      render();
    };
    render();
  };

  regVar('213-2', 'Bất Biến Tích ∏(xᵢ + 1) Trên 99 Phân Số 1, 1/2, ..., 1/99 Với Phép Gộp ab + a + b ⇒ X = 99!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên bảng có <code>1, 1/2, 1/3, ..., 1/99</code>; xét tích <code>P = ∏(xᵢ + 1)</code>.',
    '👣 <b>Bước 1/4:</b> Đồng nhất thức Simon: <code>(ab + a + b) + 1 = (a + 1)(b + 1)</code> ⇒ Tích <code>P</code> bảo toàn 100%!',
    '🔎 <b>Bước 2/4:</b> Tính tích ban đầu khử dây chuyền: <code>(2/1) × (3/2) × (4/3) × ··· × (100/99) = 100</code>!',
    '📐 <b>Bước 3/4:</b> Sau <code>98</code> bước còn duy nhất 1 số <code>X</code> trên bảng nên <code>P_cuối = X + 1 = 100</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trừ trả lại 1 thu được con số cuối cùng <b>X = 100 − 1 = 99</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-213b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-213b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-213b-svg');
    function render() {
      const boxes = ['2 / 1', '3 / 2', '4 / 3', '···', '99 / 98', '100 / 99'].map((t, i) => {
        const x = 22 + i * 80;
        const strike = st >= 2 && i < 5 && i !== 3;
        return `
          <rect x="${x}" y="96" width="72" height="46" rx="8" fill="var(--card)" stroke="${st >= 2 ? '#10b981' : '#38bdf8'}" stroke-width="1.8"/>
          <text x="${x + 36}" y="124" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${t}</text>
          ${strike ? `<line x1="${x+10}" y1="134" x2="${x+62}" y2="104" stroke="#f43f5e" stroke-width="2" opacity="0.7"/>` : ''}
        `;
      }).join('');
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Bất Biến Nhân Tử: (ab + a + b) + 1 = (a + 1)(b + 1) ⇒ ∏(xᵢ + 1) = 100</text>
        <text x="260" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#fbbf24">Cộng +1 vào từng phân số 1/k để biến thành tích khử dây chuyền (k+1)/k:</text>
        ${boxes}
        <rect x="46" y="172" width="428" height="76" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="199" text-anchor="middle" font-size="12.5" font-weight="800" fill="#38bdf8">P_đầu = (2/1)·(3/2)·(4/3)···(100/99) = 100 = P_cuối = X + 1</text>
        <text x="260" y="229" text-anchor="middle" font-size="15" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 3 ? '🎯 X + 1 = 100  ⇒  X = 99!' : 'Gộp theo bất kỳ thứ tự nào cũng giữ P = 100!'}
        </text>
      `;
      el.querySelector('#v15-213b-info').innerHTML = `Tích bất biến <b>∏(xᵢ + 1) = 100</b> ⇒ Số cuối cùng <code>X</code> thỏa mãn <b>X + 1 = 100 ⇒ X = 99</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('213-3', 'Xóa (a, b) Thay Bằng |a − b| Trên 1..2025: Bất Biến Lẻ & Khối 4 Số Đưa Về Cực Tiểu X = 1', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dãy <code>1, 2, ..., 2025</code> có tổng <code>2025 × 1013</code> là <b>số LẺ</b>.',
    '👣 <b>Bước 1/4:</b> Vì <code>(a + b) − |a − b| = 2·min(a,b)</code> chẵn ⇒ Tổng toàn bảng luôn LẺ, nên <code>X ≠ 0 ⇒ X ≥ 1</code>!',
    '🔎 <b>Bước 2/4:</b> Giữ riêng số <code>1</code> đầu; chia <code>2..2025</code> thành <code>506</code> khối 4 số liên tiếp <code>(2,3,4,5), ..., (2022..2025)</code>!',
    '📐 <b>Bước 3/4:</b> Mỗi khối 4 số liên tiếp đều triệt tiêu về <code>0</code>: <code>|3−2|=1, |5−4|=1 ⇒ |1−1|=0</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Gộp <code>506</code> số <code>0</code> vào số <code>1</code> đầu tiên thu được cực tiểu chính xác <b>X<sub>min</sub> = 1</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-213c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-213c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-213c-svg');
    function render() {
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Phép Xóa |a − b| Trên 1..2025 (2025 = 1 + 4 × 506)</text>
        <rect x="26" y="56" width="66" height="88" rx="10" fill="rgba(16,185,129,0.34)" stroke="#10b981" stroke-width="2.2"/>
        <text x="59" y="92" text-anchor="middle" font-size="18" font-weight="900" fill="#d97706">1</text>
        <text x="59" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">Giữ lẻ</text>
        <rect x="108" y="56" width="184" height="88" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="200" y="82" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">Khối #1: (2, 3, 4, 5)</text>
        <text x="200" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">|3−2|=1 &amp; |5−4|=1</text>
        <text x="200" y="128" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">${st >= 3 ? '⇒ |1 − 1| = 0!' : '→ Triệt tiêu về 0'}</text>
        <rect x="308" y="56" width="186" height="88" rx="10" fill="rgba(139,92,246,0.18)" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="401" y="82" text-anchor="middle" font-size="12" font-weight="900" fill="#c4b5fd">... Khối #506 (2022..2025)</text>
        <text x="401" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">|2023−2022|=1, |2025−2024|=1</text>
        <text x="401" y="128" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">${st >= 3 ? '⇒ |1 − 1| = 0!' : '→ Triệt tiêu về 0'}</text>
        <rect x="26" y="166" width="468" height="84" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="194" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">• Chiều 1 (Chặn dưới): S₀ = 2025 × 1013 lẻ &amp; |a−b| ≡ a+b (mod 2) ⇒ X lẻ ≥ 1.</text>
        <text x="260" y="224" text-anchor="middle" font-size="14" font-weight="900" fill="${st >= 4 ? '#10b981' : '#fbbf24'}">• Chiều 2 (Đạt dấu bằng): |1 − 0 − 0 − ··· − 0| = 1 ⇒ X_min = 1!</text>
      `;
      el.querySelector('#v15-213c-info').innerHTML = `Khép kín 2 chiều: Tổng ban đầu lẻ ép <b>X ≥ 1</b>; chia 506 cụm 4 số thu về <b>X = 1</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('213-4', 'Đơn Biến Trọng Số Tuyến Tính wᵢ = 9 − i Trên Chuỗi Xu 10101010 — Tối Đa 20 Nước Đi!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chuỗi 8 xu <code>1 0 1 0 1 0 1 0</code> gắn trọng số <code>w = [8, 7, 6, 5, 4, 3, 2, 1]</code> có tổng <code>W₀ = 8+6+4+2 = 20</code>.',
    '👣 <b>Bước 1/4:</b> Mọi nước lật <code>i (1→0)</code> và lật kề phải <code>i+1</code> đều làm <code>ΔW ≤ −wᵢ + w_{i+1} = −1</code> ⇒ Tối đa <code>≤ 20</code> bước!',
    '🔎 <b>Bước 2/4:</b> Dẫn quân <code>1</code> ở vị trí 7 ra mép phải (<code>2</code> bước): còn <code>1 0 1 0 1 0 0 0</code> (<code>W = 18</code>)!',
    '📐 <b>Bước 3/4:</b> Dẫn tiếp quân ở vị trí 5 (<code>4</code> bước) và vị trí 3 (<code>6</code> bước): còn <code>1 0 0 0 0 0 0 0</code> (<code>W = 8</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dẫn nốt quân đầu tiên qua <code>8</code> bước về <code>00000000</code> ⇒ Đạt cực đại <b>2 + 4 + 6 + 8 = 20 bước</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-213d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span style="font-size:12px">Nhấp vào đồng xu <code>1</code> để đẩy sang phải (<code>10→01</code> hoặc tắt ô 8):</span>
          <button type="button" id="v15-213d-rst" class="btn stepper-btn">↺ Đặt lại 10101010</button>
        </div>
        <div class="readout-box readout-mono" id="v15-213d-info"></div>
      </div>
    `;
    let bits = [1,0,1,0,1,0,1,0], moves = 0;
    const svg = el.querySelector('#v15-213d-svg');
    function render() {
      const W = bits.reduce((acc, b, i) => acc + b * (8 - i), 0);
      const cells = bits.map((b, i) => {
        const x = 20 + i * 60, y = 74, w = 8 - i;
        return `
          <g data-i="${i}" style="cursor:${b ? 'pointer' : 'default'}">
            <rect x="${x}" y="${y}" width="52" height="84" rx="9" fill="${b ? 'rgba(245,158,11,0.20)' : 'var(--card)'}" stroke="${b ? '#fbbf24' : 'var(--border)'}" stroke-width="${b ? 2.2 : 1.2}"/>
            <text x="${x + 26}" y="${y + 16}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">w_${i+1}=${w}</text>
            ${window.SVG_SPRITES.coin3D(x + 26, y + 43, 15.5, { color: b ? '#f59e0b' : '#475569', rim: b ? '#fde68a' : '#94a3b8', text: String(b) })}
            <text x="${x + 26}" y="${y + 76}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${b ? '#34d399' : 'var(--muted)'}">${b ? '+' + w : '0'}</text>
          </g>
        `;
      }).join('');
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Đơn Biến Trọng Số wᵢ = 9 − i: Mỗi Nước Đi Đều Giảm ΔW ≤ −1!</text>
        <text x="260" y="52" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">Số nước đã đi: ${moves} &nbsp;•&nbsp; Tổng trọng số còn lại W = ${W} &nbsp;•&nbsp; Tổng (moves + W) ≤ 20</text>
        ${cells}
        <rect x="28" y="182" width="464" height="68" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="208" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Chiến thuật đạt 20 bước: Dẫn từng quân 1 từ phải qua trái để luôn đi bước 10 → 01 (ΔW = −1)</text>
        <text x="260" y="234" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">${moves >= 20 ? '🎯 Cực đại = W₀ = 8 + 6 + 4 + 2 = 20 nước đi!' : 'Nhấp vào ô quân 1 để đi thử: mỗi nước giảm ΔW ≤ −1'}</text>
      `;
      svg.querySelectorAll('[data-i]').forEach(g => g.addEventListener('click', () => {
        const i = +g.getAttribute('data-i');
        if (!bits[i]) return;
        bits[i] = 0;
        if (i < 7 && bits[i + 1] === 0) bits[i + 1] = 1;
        moves++;
        render();
      }));
      el.querySelector('#v15-213d-info').innerHTML = `Đã thực hiện <b>${moves} nước</b> • Trọng số hiện tại <b>W = ${W}</b> • Trần còn lại tối đa <b>${W} nước</b> (Tổng ≤ 20).`;
    }
    el.querySelector('#v15-213d-rst').addEventListener('click', () => { bits = [1,0,1,0,1,0,1,0]; moves = 0; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st <= 1) { bits = [1,0,1,0,1,0,1,0]; moves = 0; }
      else if (st === 2) { bits = [1,0,1,0,1,0,0,0]; moves = 2; }
      else if (st === 3) { bits = [1,0,0,0,0,0,0,0]; moves = 12; }
      else { bits = [0,0,0,0,0,0,0,0]; moves = 20; }
      render();
    };
    render();
  });

  // ==========================================================================
  // 214-1..4: GÓC LƯỚI Ô VUÔNG & CỐI XAY GIÓ (JJMO NHẬT BẢN)
  // ==========================================================================
  ECAP.g7_jjmogrid = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khung lưới <code>3 × 2</code> với 3 nút lưới <code>A(0,1), B(2,0), C(3,2)</code>. Cần tìm góc <code>∠BAC</code>.',
    '👣 <b>Bước 1/4:</b> Kẻ đường phụ khép kín đoạn <code>BC</code> tạo tam giác <code>△ABC</code> nằm lọt trong khung chữ nhật!',
    '🔎 <b>Bước 2/4:</b> Tô sáng hai tam giác vuông góc lưới <code>△AOB (2×1)</code> và <code>△BDC (1×2)</code> ⇒ <code>△AOB = △BDC (c.g.c)</code>!',
    '📐 <b>Bước 3/4:</b> Suy ra <code>BA = BC = √5</code> và <code>∠ABO + ∠CBD = 90° ⇒ ∠ABC = 90°</code> (tam giác vuông cân tại <code>B</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Góc ở đáy tam giác vuông cân bằng chính xác <b>∠BAC = 45°</b>!'
  ];

  REG.g7_jjmogrid = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-214a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>↻ Kéo đỉnh vàng trên hình (hoặc thanh trượt) xoay <b>△BOA</b> quanh <b>B</b>: <b id="v15-214a-albl" class="readout-mono">0°</b></span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="v15-214a-ang" type="range" min="0" max="90" step="1" value="0" class="ctrl-slider" style="width:135px;" />
            <button type="button" id="v15-214a-snap90" class="btn btn-primary stepper-btn">↻ Xoay 90° khớp C</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="v15-214a-info"></div>
      </div>
    `;
    let st = 0, deg = 0, dragging = false;
    const svg = el.querySelector('#v15-214a-svg'), angIn = el.querySelector('#v15-214a-ang');
    // Centered spacious 3x2 grid (no cramped prose box inside SVG!)
    const ox = 122, oy = 224, s = 88;
    const gp = (gx, gy) => [ox + gx * s, oy - gy * s];

    function rotCW(gx, gy, thDeg) {
      const r = (thDeg * Math.PI) / 180;
      const dx = gx - 2, dy = gy - 0;
      return gp(2 + dx * Math.cos(r) + dy * Math.sin(r), -dx * Math.sin(r) + dy * Math.cos(r));
    }

    function render() {
      const A = gp(0, 1), B = gp(2, 0), C = gp(3, 2), O = gp(0, 0), D = gp(3, 0);
      const Ar = rotCW(0, 1, deg), Or = rotCW(0, 0, deg);
      const pt = p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
      el.querySelector('#v15-214a-albl').textContent = `${deg}°`;

      let grid = '';
      for (let i = 0; i <= 3; i++) {
        grid += `<line x1="${ox + i * s}" y1="${oy - 2 * s}" x2="${ox + i * s}" y2="${oy}" stroke="var(--border-bright)" stroke-width="1.4"/>`;
      }
      for (let j = 0; j <= 2; j++) {
        grid += `<line x1="${ox}" y1="${oy - j * s}" x2="${ox + 3 * s}" y2="${oy - j * s}" stroke="var(--border-bright)" stroke-width="1.4"/>`;
      }

      // Swept arc from BA to Ar around B
      const rArc = 34;
      const a0 = Math.atan2(A[1] - B[1], A[0] - B[0]);
      const a1 = Math.atan2(Ar[1] - B[1], Ar[0] - B[0]);
      const sx0 = B[0] + rArc * Math.cos(a0), sy0 = B[1] + rArc * Math.sin(a0);
      const sx1 = B[0] + rArc * Math.cos(a1), sy1 = B[1] + rArc * Math.sin(a1);

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">JJMO Nhật Bản: Phép Quay 90° Quanh B Biến Cạnh BA (√5) Trùng Khít Cạnh BC (√5)</text>
        ${grid}
        ${st >= 2 ? `<polygon points="${pt(A)} ${pt(O)} ${pt(B)}" fill="rgba(250,204,21,0.18)" stroke="#fbbf24" stroke-width="1.6"/>
                     <polygon points="${pt(B)} ${pt(D)} ${pt(C)}" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>` : ''}
        ${st >= 1 ? `<polygon points="${pt(A)} ${pt(B)} ${pt(C)}" fill="${st >= 4 || deg === 90 ? 'rgba(16,185,129,0.26)' : 'rgba(56,189,248,0.14)'}" stroke="none"/>` : ''}
        <!-- Rotating congruent 1x2 triangle -->
        ${(deg > 0 || st >= 2) ? `
          <polygon points="${pt(Ar)} ${pt(Or)} ${pt(B)}" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2.2"/>
          ${deg > 2 ? `<path d="M ${sx0.toFixed(1)} ${sy0.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${sx1.toFixed(1)} ${sy1.toFixed(1)}" fill="none" stroke="#f59e0b" stroke-width="2.2"/>` : ''}
        ` : ''}
        <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#38bdf8" stroke-width="2.8"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#10b981" stroke-width="2.8"/>
        ${(st >= 1 || deg > 0) ? `<line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#f43f5e" stroke-width="2.6" stroke-dasharray="${st >= 3 || deg === 90 ? 'none' : '6 3'}"/>` : ''}
        <circle cx="${A[0]}" cy="${A[1]}" r="5.5" fill="#38bdf8"/><text x="${A[0] - 10}" y="${A[1] + 4}" text-anchor="end" font-size="12.2" font-weight="900" fill="#38bdf8">A(0,1)</text>
        <circle cx="${B[0]}" cy="${B[1]}" r="5.5" fill="#38bdf8"/><text x="${B[0]}" y="${B[1] + 20}" text-anchor="middle" font-size="12.2" font-weight="900" fill="#38bdf8">B(2,0)</text>
        <circle cx="${C[0]}" cy="${C[1]}" r="5.5" fill="#10b981"/><text x="${C[0] + 9}" y="${C[1] + 4}" font-size="12.2" font-weight="900" fill="#10b981">C(3,2)</text>
        <!-- Draggable rotated handle Ar -->
        <circle class="viz-drag-halo" cx="${Ar[0].toFixed(1)}" cy="${Ar[1].toFixed(1)}" r="12" fill="none" stroke="#f59e0b" stroke-width="2"/>
        <circle class="viz-drag-handle" cx="${Ar[0].toFixed(1)}" cy="${Ar[1].toFixed(1)}" r="6.5" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
        ${deg === 90 || st >= 4 ? `<text x="${B[0] - 6}" y="${B[1] - 16}" text-anchor="middle" font-size="12.2" font-weight="900" fill="#f43f5e">∠ABC = 90°</text>
          <text x="${A[0] + 44}" y="${A[1] - 2}" font-size="13.5" font-weight="900" fill="#10b981">∠BAC = 45° ★</text>` : ''}
      `;
      el.querySelector('#v15-214a-info').innerHTML = deg === 90
        ? `<b>Đã xoay đủ 90°!</b> Đỉnh <code>A</code> trùng khít <code>C(3,2)</code> ⇒ <b>BA = BC = √5</b> và <b>∠ABC = 90°</b> (vuông cân tại B) ⇒ <b>∠BAC = 45°</b>!`
        : `Đang xoay <b>${deg}° / 90°</b> quanh tâm <code>B(2,0)</code> — kéo chấm tròn vàng chạm đỉnh <code>C(3,2)</code> để kiểm chứng <code>△ABC</code> vuông cân!`;
    }

    angIn.addEventListener('input', () => { deg = +angIn.value; st = Math.max(st, 2); render(); });
    el.querySelector('#v15-214a-snap90').addEventListener('click', () => { deg = 90; angIn.value = '90'; st = 4; render(); });

    svg.addEventListener('pointerdown', (e) => {
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      const Ar = rotCW(0, 1, deg);
      if (Math.hypot(sx - Ar[0], sy - Ar[1]) < 32) {
        dragging = true;
        svg.setPointerCapture(e.pointerId);
        e.preventDefault();
      }
    });
    svg.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 520;
      const sy = ((e.clientY - rect.top) / rect.height) * 274;
      const B = gp(2, 0), A = gp(0, 1);
      const baseAng = Math.atan2(A[1] - B[1], A[0] - B[0]);
      let curAng = Math.atan2(sy - B[1], sx - B[0]) - baseAng;
      while (curAng < -Math.PI) curAng += 2 * Math.PI;
      while (curAng > Math.PI) curAng -= 2 * Math.PI;
      deg = Math.round(Math.max(0, Math.min(90, (curAng * 180) / Math.PI)));
      angIn.value = String(deg);
      st = deg >= 88 ? 4 : Math.max(st, 2);
      render();
    });
    svg.addEventListener('pointerup', () => { dragging = false; });
    svg.addEventListener('pointercancel', () => { dragging = false; });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      deg = [0, 0, 35, 90, 90][s] || 0;
      angIn.value = String(deg);
      render();
    };
    render();
  };

  regVar('214-2', 'Dải 3 Hình Vuông 1×3: Tổng Ba Góc Đường Chéo ∠HAD + ∠HBD + ∠HCD = 45° + 45° = 90°!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dải 3 hình vuông đơn vị <code>A–B–C–D</code> với đỉnh phải-trên <code>H</code>; kẻ 3 tia <code>HA, HB, HC</code>.',
    '👣 <b>Bước 1/4:</b> Ô cuối <code>1 × 1</code> cho ngay <code>∠HCD = 45°</code> và cạnh xiên <code>CH = √2</code>!',
    '🔎 <b>Bước 2/4:</b> Phát hiện tỉ số vàng <code>CB / CH = 1 / √2 = √2 / 2 = CH / CA</code> ⇒ <code>△HCB ~ △ACH (c.g.c)</code>!',
    '📐 <b>Bước 3/4:</b> Suy ra <code>∠CHB = ∠HAD</code>; theo góc ngoài tại <code>C</code> của <code>△HBC</code>: <code>∠HAD + ∠HBD = ∠HCD = 45°</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng cả ba góc: <b>(∠HAD + ∠HBD) + ∠HCD = 45° + 45° = 90°</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-214b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-214b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-214b-svg');
    function render() {
      const ox = 56, oy = 176, s = 96;
      const A=[ox,oy], B=[ox+s,oy], C=[ox+2*s,oy], D=[ox+3*s,oy], H=[ox+3*s,oy-s];
      let sqs = '';
      for (let i = 0; i < 3; i++) sqs += `<rect x="${ox+i*s}" y="${oy-s}" width="${s}" height="${s}" fill="rgba(59,130,246,0.1)" stroke="var(--border-bright)" stroke-width="1.6"/>`;
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Dải 3 Hình Vuông JJMO: △HCB ~ △ACH (Tỉ Số 1 : √2) ⇒ α + β + 45° = 90°</text>
        ${sqs}
        ${st >= 2 ? `<polygon points="${H.join(',')} ${C.join(',')} ${B.join(',')}" fill="rgba(250,204,21,0.25)" stroke="none"/>` : ''}
        <line x1="${A[0]}" y1="${A[1]}" x2="${H[0]}" y2="${H[1]}" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${H[0]}" y2="${H[1]}" stroke="#fbbf24" stroke-width="2.4"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${H[0]}" y2="${H[1]}" stroke="#10b981" stroke-width="2.6"/>
        <text x="${A[0]}" y="${oy+20}" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">A (α≈18.4°)</text>
        <text x="${B[0]}" y="${oy+20}" text-anchor="middle" font-size="12" font-weight="900" fill="#fbbf24">B (β≈26.6°)</text>
        <text x="${C[0]}" y="${oy+20}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">C (45°)</text>
        <text x="${D[0]}" y="${oy+20}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">D</text>
        <text x="${H[0]+14}" y="${H[1]+6}" font-size="12.5" font-weight="900" fill="#d97706">H</text>
        <rect x="48" y="212" width="424" height="44" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="239" text-anchor="middle" font-size="13" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">
          ${st >= 3 ? '🎯 α + β = ∠CHB + ∠HBC = ∠HCD = 45°  ⇒  Tổng 3 góc = 90°!' : 'CB = 1, CH = √2, CA = 2 ⇒ CB/CH = CH/CA = 1/√2 ⇒ △HCB ~ △ACH'}
        </text>
      `;
      el.querySelector('#v15-214b-info').innerHTML = `Đồng dạng <b>△HCB ~ △ACH</b> cho <code>∠HAD = ∠CHB</code> ⇒ <b>∠HAD + ∠HBD = 45°</b> ⇒ Tổng 3 góc = <b>90°</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('214-3', 'Phép Cắt Ghép Chữ Thập Thụy Sĩ 5 Ô Vuông: Hình Vuông Lõi = 100 ÷ 5 = 20 cm²!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông <code>ABCD</code> cạnh <code>10 cm</code> (<code>100 cm²</code>) nối 4 đỉnh tới 4 trung điểm <code>M, N, P, Q</code>.',
    '👣 <b>Bước 1/4:</b> Bốn đường <code>AN, BP, CQ, DM</code> đối xứng quay <code>90°</code> nên đôi một vuông góc tạo hình vuông lõi cạnh <code>s</code>!',
    '🔎 <b>Bước 2/4:</b> Bốn mẩu tam giác vuông nhỏ ở rìa khớp khít với 4 hốc khuyết qua trung điểm!',
    '📐 <b>Bước 3/4:</b> Gập 4 mẩu rìa sang hốc đối diện biến cả hình vuông lớn thành <b>Chữ thập 5 hình vuông cạnh <code>s</code></b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích hình vuông lõi ở tâm là <b>100 ÷ 5 = 20 cm²</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-214c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-214c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-214c-svg');
    function render() {
      // Square 160x160 at (66, 48): A(66,48), B(66,208), C(226,208), D(226,48) -> M(66,128), N(146,208), P(226,128), Q(146,48)
      // Inner square vertices: AN: (66,48)->(146,208); BP: (66,208)->(226,128); CQ: (226,208)->(146,48); DM: (226,48)->(66,128)
      // Let u in [0,1]^2 with A(0,1), B(0,0), C(1,0), D(1,1): AN: 2x+y=1, CQ: 2x+y=2, BP: x-2y=0, DM: x-2y=-1
      // Intersections: E=AN∩BP=(0.4,0.2), F=BP∩CQ=(0.8,0.4), G=CQ∩DM=(0.6,0.8), H=DM∩AN=(0.2,0.6)
      const mp = (ux, uy) => [66 + ux * 165, 212 - uy * 165];
      const A=mp(0,1), B=mp(0,0), C=mp(1,0), D=mp(1,1), M=mp(0,0.5), N=mp(0.5,0), P=mp(1,0.5), Q=mp(0.5,1);
      const E=mp(0.4,0.2), F=mp(0.8,0.4), G=mp(0.6,0.8), H=mp(0.2,0.6), pt = p => p.join(',');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Cắt Ghép Chữ Thập 5 Ô Vuông (10×10 = 100 cm² ⇒ Lõi = 20 cm²)</text>
        <polygon points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)}" fill="rgba(56,189,248,0.12)" stroke="var(--border-bright)" stroke-width="2"/>
        <polygon points="${pt(E)} ${pt(F)} ${pt(G)} ${pt(H)}" fill="${st >= 4 ? 'rgba(16,185,129,0.52)' : 'rgba(250,204,21,0.34)'}" stroke="#d97706" stroke-width="2.4"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${N[0]}" y2="${N[1]}" stroke="#38bdf8" stroke-width="2"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#38bdf8" stroke-width="2"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="#38bdf8" stroke-width="2"/>
        <line x1="${D[0]}" y1="${D[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#38bdf8" stroke-width="2"/>
        <text x="148" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">20 cm²</text>
        <!-- Right side 5-square cross schematic -->
        <g transform="translate(310, 56)">
          <rect x="54" y="54" width="48" height="48" rx="4" fill="rgba(16,185,129,0.45)" stroke="#10b981" stroke-width="2"/>
          <rect x="54" y="4" width="48" height="48" rx="4" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.6"/>
          <rect x="54" y="104" width="48" height="48" rx="4" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.6"/>
          <rect x="4" y="54" width="48" height="48" rx="4" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.6"/>
          <rect x="104" y="54" width="48" height="48" rx="4" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="78" y="83" text-anchor="middle" font-size="11.5" font-weight="900" fill="#d97706">20</text>
          <text x="78" y="174" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Chữ thập 5 × 20 = 100 cm²</text>
        </g>
      `;
      el.querySelector('#v15-214c-info').innerHTML = `Cắt ghép thành chữ thập <b>5 hình vuông bằng nhau</b> ⇒ Diện tích lõi = <b>100 ÷ 5 = 20 cm²</b> (cạnh <code>2√5 cm</code>).`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('214-4', 'Bánh Xe Cối Xay Gió Chia Ba Cạnh (15 cm): Hình Bình Hành ANCQ Cho Lõi = 90 cm²!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông <code>ABCD</code> cạnh <code>15 cm</code> với <code>AM = BN = CP = DQ = 5 cm</code> (<code>1/3</code> cạnh).',
    '👣 <b>Bước 1/4:</b> Tô sáng tứ giác <code>ANCQ</code>: có <code>AQ = NC = 15 − 5 = 10 cm</code> và <code>AQ ∥ NC</code> ⇒ là <b>Hình bình hành</b>!',
    '🔎 <b>Bước 2/4:</b> Diện tích hình bình hành <code>ANCQ</code> tính theo đáy <code>AQ = 10</code>, cao <code>AB = 15</code> là <code>10 × 15 = 150 cm²</code>!',
    '📐 <b>Bước 3/4:</b> Tính theo cạnh xiên <code>AN = √(15² + 5²) = 5√10</code> và khoảng cách vuông góc <code>s</code>: <code>s = 150 / (5√10) = 30 / √10</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bình phương cạnh lõi cho diện tích <b>s² = 900 / 10 = 90 cm²</b> (<code>= 2/5 × 225</code>)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-214d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-214d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-214d-svg');
    function render() {
      // Normalized [0,1]^2 for k=3: AN: 3x+y=1, CQ: 3x+y=3, BP: x-3y=0, DM: x-3y=-2
      // E=AN∩BP=(0.3, 0.1), F=BP∩CQ=(0.9, 0.3), G=CQ∩DM=(0.7, 0.9), H=DM∩AN=(0.1, 0.7)
      const mp = (ux, uy) => [62 + ux * 170, 218 - uy * 170];
      const A=mp(0,1), B=mp(0,0), C=mp(1,0), D=mp(1,1), M=mp(0,2/3), N=mp(1/3,0), P=mp(1,1/3), Q=mp(2/3,1);
      const E=mp(0.3,0.1), F=mp(0.9,0.3), G=mp(0.7,0.9), H=mp(0.1,0.7), pt = p => p.join(',');
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">JJMO Final: Hình Bình Hành ANCQ (150 cm²) Khóa Cạnh Lõi s = 30/√10</text>
        <polygon points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)}" fill="rgba(148,163,184,0.1)" stroke="var(--border-bright)" stroke-width="2"/>
        ${st >= 1 ? `<polygon points="${pt(A)} ${pt(N)} ${pt(C)} ${pt(Q)}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>` : ''}
        <polygon points="${pt(E)} ${pt(F)} ${pt(G)} ${pt(H)}" fill="${st >= 4 ? 'rgba(16,185,129,0.5)' : 'rgba(250,204,21,0.32)'}" stroke="#d97706" stroke-width="2.4"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#f59e0b" stroke-width="1.8"/>
        <line x1="${D[0]}" y1="${D[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="147" y="138" text-anchor="middle" font-size="14" font-weight="900" fill="#d97706">90 cm²</text>
        <rect x="266" y="50" width="232" height="170" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="382" y="76" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">TUYỆT CHIÊU HÌNH BÌNH HÀNH</text>
        <text x="382" y="103" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--fg)">AQ = NC = 15 − 5 = 10 cm</text>
        <text x="382" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">S(ANCQ) = 10 × 15 = 150 cm²</text>
        <text x="382" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">AN = √(15² + 5²) = 5√10 cm</text>
        <line x1="282" y1="166" x2="482" y2="166" stroke="var(--border)"/>
        <text x="382" y="196" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">s² = (150 / 5√10)² = 90 cm²!</text>
      `;
      el.querySelector('#v15-214d-info').innerHTML = `Hình bình hành <code>ANCQ</code> diện tích <code>150 cm² = s × 5√10</code> ⇒ <b>s² = 90 cm²</b> (tổng quát <code>(k−1)²/(k²+1) · L²</code>).`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 215-1..4: KHÁM PHÁ ĐA TẦNG WATERLOO FRYER & AIMO ÚC
  // ==========================================================================
  ECAP.g7_fryerhex = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Lõi trung tâm Vòng <code>0</code> có đúng <code>1</code> viên gạch lục giác màu vàng (<code>1³ − 0³ = 1</code>).',
    '👣 <b>Bước 1/4:</b> Mở Vòng <code>1</code> (<code>+6</code> viên) và Vòng <code>2</code> (<code>+12</code> viên): tổng <code>1 + 6 + 12 = 19 = 3³ − 2³</code> viên!',
    '🔎 <b>Bước 2/4:</b> Mở tới Vòng <code>5</code>: tổng <code>1 + 6(1+2+3+4+5) = 91 = 6³ − 5³</code> viên!',
    '📐 <b>Bước 3/4:</b> Công thức tổng quát <code>H(n) = 1 + 3n(n + 1) = (n + 1)³ − n³</code> (vỏ 3 mặt của khối lập phương 3D)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại Vòng <code>n = 10</code>: <b>H(10) = 1 + 6 × 55 = 11³ − 10³ = 331 viên gạch</b>!'
  ];

  REG.g7_fryerhex = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-215a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🐝 Số vòng đồng tâm n = <b id="v15-215a-lbl" class="readout-mono">2 vòng</b></span>
          <input id="v15-215a-n" type="range" min="0" max="10" value="2" class="ctrl-slider" style="max-width:210px"/>
        </div>
        <div class="readout-box readout-mono" id="v15-215a-info"></div>
      </div>
    `;
    let n = 2;
    const svg = el.querySelector('#v15-215a-svg'), slider = el.querySelector('#v15-215a-n');
    function render() {
      const total = 1 + 3 * n * (n + 1);
      const R = Math.min(20, 102 / Math.max(1, n + 0.8));
      let hexes = '';
      const cx = 148, cy = 144;
      for (let q = -n; q <= n; q++) {
        for (let r = -n; r <= n; r++) {
          const s = -q - r;
          const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(s));
          if (ring <= n) {
            const px = cx + R * 1.52 * q;
            const py = cy + R * 0.88 * (2 * r + q);
            const rad = R * 0.82;
            let pts = '';
            for (let k = 0; k < 6; k++) {
              const ang = (Math.PI / 3) * k;
              pts += `${(px + rad * Math.cos(ang)).toFixed(1)},${(py + rad * Math.sin(ang)).toFixed(1)} `;
            }
            const col = ring === 0 ? 'rgba(250,204,21,0.55)' : (ring === n ? 'rgba(16,185,129,0.42)' : 'rgba(56,189,248,0.24)');
            hexes += `<polygon points="${pts}" fill="${col}" stroke="var(--fg)" stroke-width="0.7" opacity="0.95"/>`;
          }
        }
      }
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Tổ Ong Lục Giác Tâm Vòng 0..${n} ⇄ Hiệu Hai Lập Phương (${n+1})³ − ${n}³</text>
        ${hexes}
        <rect x="278" y="48" width="222" height="184" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="389" y="75" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">DẪN DẮT WATERLOO FRYER</text>
        <text x="389" y="103" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Vòng ngoài cùng #${n}: ${n === 0 ? 1 : 6 * n} viên</text>
        <text x="389" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">1 + 6(1+···+${n}) = ${total}</text>
        <text x="389" y="153" text-anchor="middle" font-size="12" font-weight="800" fill="#c084fc">Vỏ 3D: ${n+1}³ − ${n}³ = ${(n+1)**3} − ${n**3}</text>
        <line x1="296" y1="170" x2="482" y2="170" stroke="var(--border)"/>
        <text x="389" y="204" text-anchor="middle" font-size="18" font-weight="900" fill="#10b981">H(${n}) = ${total} viên</text>
      `;
      el.querySelector('#v15-215a-lbl').textContent = `${n} vòng`;
      el.querySelector('#v15-215a-info').innerHTML = `Từ Vòng 0 đến Vòng <b>${n}</b>: <b>H(${n}) = 1 + 3×${n}×${n+1} = ${n+1}³ − ${n}³ = ${total} viên gạch</b>.`;
    }
    slider.addEventListener('input', () => { n = +slider.value; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      n = [0, 2, 5, 8, 10][st] || 0;
      slider.value = String(n);
      render();
    };
    render();
  };

  regVar('215-2', 'Tháp Tam Giác Số Lẻ Nicomachus: Tổng Các Số Lẻ Trên Dòng Thứ n Luôn Đúng Bằng n³ (10³ = 1000)!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tháp số lẻ: Dòng 1 = <code>1</code>, Dòng 2 = <code>3+5=8</code>, Dòng 3 = <code>7+9+11=27</code>, Dòng 4 = <code>64</code>.',
    '👣 <b>Bước 1/4:</b> Phía trên Dòng <code>10</code> có <code>1 + 2 + ··· + 9 = 45</code> số lẻ (tổng 9 dòng đầu là <code>45² = 2025</code>)!',
    '🔎 <b>Bước 2/4:</b> Tính hết Dòng <code>10</code> có <code>45 + 10 = 55</code> số lẻ (tổng 10 dòng đầu là <code>55² = 3025</code>)!',
    '📐 <b>Bước 3/4:</b> Dòng 10 gồm 10 số lẻ <code>91, 93, ..., 109</code> có trung bình cộng đúng bằng <code>10² = 100</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng Dòng 10 = <code>55² − 45² = 10 × 100 = <b>1000</b></code> (<code>= 10³</code>)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-215b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-215b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-215b-svg');
    function render() {
      const rows = [
        { r: 1, nums: '1', s: '1³ = 1' },
        { r: 2, nums: '3 + 5', s: '2³ = 8' },
        { r: 3, nums: '7 + 9 + 11', s: '3³ = 27' },
        { r: 4, nums: '13 + 15 + 17 + 19', s: '4³ = 64' },
        { r: 10, nums: '91 + 93 + ··· + 107 + 109', s: st >= 4 ? '10³ = 1000!' : '10 × 100 = ?' }
      ];
      const bars = rows.map((it, idx) => {
        const y = 44 + idx * 42;
        const hi = it.r === 10;
        return `
          <rect x="28" y="${y}" width="320" height="33" rx="7" fill="${hi ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="${hi ? '#10b981' : 'var(--border)'}" stroke-width="${hi ? 2.2 : 1.2}"/>
          <text x="42" y="${y + 21}" font-size="12" font-weight="800" fill="var(--fg)">Dòng ${it.r}: &nbsp; ${it.nums}</text>
          <rect x="358" y="${y}" width="134" height="33" rx="7" fill="var(--card)" stroke="${hi ? '#d97706' : '#38bdf8'}"/>
          <text x="425" y="${y + 21}" text-anchor="middle" font-size="12.5" font-weight="900" fill="${hi ? '#d97706' : '#38bdf8'}">${it.s}</text>
        `;
      }).join('');
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Định Lý Nicomachus: Dòng Thứ n Bắt Đầu Từ (n²−n+1) Đến (n²+n−1) Có Tổng = n³</text>
        ${bars}
      `;
      el.querySelector('#v15-215b-info').innerHTML = `Dòng 10: <code>91 + 93 + ··· + 109 = 55² − 45² = <b>1000</b> (= 10³)</code>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('215-3', 'Bảng Nhân 10×10 & 10 Viền Chữ L: 1³ + 2³ + ··· + 10³ = (1 + 2 + ··· + 10)² = 3025!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng nhân <code>10 × 10</code> gồm 100 ô ghi các tích <code>i × j</code>.',
    '👣 <b>Bước 1/4:</b> Cộng theo hàng: Hàng <code>i</code> có tổng <code>i × (1+2+···+10) = 55i</code>!',
    '🔎 <b>Bước 2/4:</b> Cộng cả 10 hàng: <code>55 × (1+2+···+10) = 55 × 55 = 3025</code>!',
    '📐 <b>Bước 3/4:</b> Đối chiếu cộng theo 10 viền chữ L ngược: viền thứ <code>k</code> có tổng đúng bằng <code>k³</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng 100 ô bảng nhân bằng <b>55² = 3025</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-215c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-215c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-215c-svg');
    function render() {
      const cols = ['#10b981','#38bdf8','#a855f7','#f59e0b','#f43f5e','#2dd4bf','#eab308','#60a5fa','#c084fc','#34d399'];
      let grid = '';
      for (let r = 0; r < 10; r++) {
        for (let c = 0; c < 10; c++) {
          const layer = Math.max(r, c);
          const x = 32 + c * 22, y = 38 + r * 21;
          grid += `<rect x="${x}" y="${y}" width="20.5" height="19.5" rx="2" fill="${cols[layer]}" fill-opacity="${st >= 3 ? 0.36 : 0.18}" stroke="var(--border)" stroke-width="0.6"/>
                   <text x="${x+10.2}" y="${y+13.5}" text-anchor="middle" font-size="7.8" font-weight="800" fill="var(--fg)">${(r+1)*(c+1)}</text>`;
        }
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Bảng Nhân 10×10: Nhân Tử Hai Chiều 55² ⇄ 10 Viền Chữ L (1³ + 2³ + ··· + 10³)</text>
        ${grid}
        <rect x="270" y="44" width="228" height="196" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="384" y="72" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">HAI CÁCH ĐẾM BẢNG NHÂN</text>
        <text x="384" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">Cách 1 (Hàng × Cột):</text>
        <text x="384" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">(1+2+···+10)² = 55²</text>
        <text x="384" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c084fc">Cách 2 (10 Viền chữ L):</text>
        <text x="384" y="174" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">1³ + 2³ + ··· + 10³</text>
        <line x1="288" y1="190" x2="480" y2="190" stroke="var(--border)"/>
        <text x="384" y="220" text-anchor="middle" font-size="16" font-weight="900" fill="#10b981">Tổng = 3025!</text>
      `;
      el.querySelector('#v15-215c-info').innerHTML = `Tổng 100 ô bảng nhân: <b>(1 + 2 + ··· + 10)² = 55² = 3025</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('215-4', 'Tháp Que Diêm Lưới Tam Giác Đều 8 Tầng: Đếm Theo 3 Phương Song Song 3 × 36 = 108 Que!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tháp lưới tam giác đều <code>8</code> tầng ghép từ các que diêm đơn vị.',
    '👣 <b>Bước 1/4:</b> Tô sáng riêng họ que diêm <b>NẰM NGANG</b>: từ đỉnh xuống đáy có <code>1 + 2 + ··· + 8 = 36</code> que!',
    '🔎 <b>Bước 2/4:</b> Xoay <code>120°</code> sang họ que diêm <b>XIÊN TRÁI</b>: cũng có đúng <code>36</code> que!',
    '📐 <b>Bước 3/4:</b> Xoay tiếp <code>120°</code> sang họ que diêm <b>XIÊN PHẢI</b>: cũng có đúng <code>36</code> que!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng cả 3 phương rời nhau: <b>3 × 36 = 108 que diêm</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-215d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-215d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-215d-svg');
    function render() {
      const N = 8, s = 23, topX = 148, topY = 36, h = s * 0.866;
      const node = (r, c) => [topX + (c - r / 2) * s, topY + r * h];
      let lines = '';
      for (let r = 0; r < N; r++) {
        for (let c = 0; c <= r; c++) {
          const A = node(r, c), B = node(r + 1, c), C = node(r + 1, c + 1);
          // horizontal BC, left-slant AB, right-slant AC
          lines += `<line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="${st>=1?'#10b981':'var(--border-bright)'}" stroke-width="2.2"/>`;
          lines += `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${st>=2?'#38bdf8':'var(--border-bright)'}" stroke-width="2.2"/>`;
          lines += `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="${st>=3?'#fbbf24':'var(--border-bright)'}" stroke-width="2.2"/>`;
        }
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Tháp Que Diêm 8 Tầng: Phân Hoạch Theo 3 Hướng Song Song 120°</text>
        ${lines}
        <rect x="276" y="48" width="224" height="182" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="76" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">3 HỌ QUE DIÊM ĐỐI XỨNG</text>
        <text x="294" y="106" font-size="12" font-weight="800" fill="${st>=1?'#10b981':'var(--muted)'}">• Ngang: 1+2+···+8 = 36 que</text>
        <text x="294" y="132" font-size="12" font-weight="800" fill="${st>=2?'#38bdf8':'var(--muted)'}">• Xiên trái: 1+2+···+8 = 36 que</text>
        <text x="294" y="158" font-size="12" font-weight="800" fill="${st>=3?'#fbbf24':'var(--muted)'}">• Xiên phải: 1+2+···+8 = 36 que</text>
        <line x1="294" y1="176" x2="482" y2="176" stroke="var(--border)"/>
        <text x="388" y="206" text-anchor="middle" font-size="15" font-weight="900" fill="#d97706">Tổng = 3 × 36 = 108 que!</text>
      `;
      el.querySelector('#v15-215d-info').innerHTML = `Mỗi hướng có <code>8 × 9 / 2 = 36</code> que diêm (36 tam giác xuôi × 3 que) ⇒ <b>108 que diêm</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  // ==========================================================================
  // 216-1..4: NGĂN XẾP STACK (LIFO) & BIỂU THỨC HẬU TỐ RPN (ACSL & ZIO)
  // ==========================================================================
  ECAP.g7_rpnstack = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ống Stack đang rỗng trước khi quét 15 token <code>15 7 1 1 + − / 3 * 2 1 1 + + −</code>.',
    '👣 <b>Bước 1/4:</b> Push 4 số đầu <code>[15, 7, 1, 1]</code> (cao 4 tầng), rồi gặp <code>+</code> thu thành <code>[15, 7, 2]</code>!',
    '🔎 <b>Bước 2/4:</b> Gặp <code>−</code> (<code>7 − 2 = 5</code>) rồi <code>/</code> (<code>15 ÷ 5 = 3</code>), tiếp <code>3, *</code> ⇒ Nửa đầu thu gọn còn <code>[9]</code>!',
    '📐 <b>Bước 3/4:</b> Đẩy <code>2, 1, 1</code> thành <code>[9, 2, 1, 1]</code> rồi qua hai dấu <code>+</code> thu thành <code>[9, 4]</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phép <code>−</code> cuối lấy phần tử dưới trừ đỉnh: <b>9 − 4 = 5</b>!'
  ];

  REG.g7_rpnstack = function (el) {
    const TOKENS = ['15','7','1','1','+','−','/','3','*','2','1','1','+','+','−'];
    const SNAPSHOTS = [
      { idx: 0, stack: [], note: 'Stack rỗng — sẵn sàng đọc từ trái sang phải' },
      { idx: 1, stack: [15], note: 'Push 15' },
      { idx: 2, stack: [15,7], note: 'Push 7' },
      { idx: 3, stack: [15,7,1], note: 'Push 1' },
      { idx: 4, stack: [15,7,1,1], note: 'Push 1 (độ cao Stack = 4)' },
      { idx: 5, stack: [15,7,2], note: 'Toán tử + : Pop 1, 1 → Push (1 + 1 = 2)' },
      { idx: 6, stack: [15,5], note: 'Toán tử − : Pop 2 (phải), 7 (trái) → Push (7 − 2 = 5)' },
      { idx: 7, stack: [3], note: 'Toán tử / : Pop 5 (phải), 15 (trái) → Push (15 ÷ 5 = 3)' },
      { idx: 8, stack: [3,3], note: 'Push 3' },
      { idx: 9, stack: [9], note: 'Toán tử * : Pop 3, 3 → Push (3 × 3 = 9)' },
      { idx: 10, stack: [9,2], note: 'Push 2' },
      { idx: 11, stack: [9,2,1], note: 'Push 1' },
      { idx: 12, stack: [9,2,1,1], note: 'Push 1' },
      { idx: 13, stack: [9,2,2], note: 'Toán tử + : Pop 1, 1 → Push 2' },
      { idx: 14, stack: [9,4], note: 'Toán tử + : Pop 2, 2 → Push 4' },
      { idx: 15, stack: [5], note: 'Toán tử − cuối: Pop 4 (phải), 9 (trái) → 9 − 4 = 5!' }
    ];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v15-216a-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📚 Nhịp đọc token: <b id="v15-216a-lbl" class="readout-mono">0 / 15</b></span>
          <input id="v15-216a-t" type="range" min="0" max="15" value="0" class="ctrl-slider" style="max-width:190px"/>
          <button type="button" id="v15-216a-nxt" class="btn btn-primary stepper-btn">▶ Nhịp Stack +1</button>
        </div>
        <div class="readout-box readout-mono" id="v15-216a-info"></div>
      </div>
    `;
    let step = 0;
    const svg = el.querySelector('#v15-216a-svg'), slider = el.querySelector('#v15-216a-t');
    function render() {
      const snap = SNAPSHOTS[step];
      const tape = TOKENS.map((tk, i) => {
        const x = 16 + i * 32.8;
        const cur = i === step - 1;
        const done = i < step - 1;
        return `
          <rect x="${x.toFixed(1)}" y="34" width="29" height="28" rx="5"
            fill="${cur ? 'rgba(250,204,21,0.38)' : (done ? 'rgba(16,185,129,0.18)' : 'var(--card)')}"
            stroke="${cur ? '#d97706' : (done ? '#10b981' : 'var(--border)')}" stroke-width="${cur ? 2.2 : 1}"/>
          <text x="${(x + 14.5).toFixed(1)}" y="53" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--fg)">${tk}</text>
        `;
      }).join('');
      const stBlocks = snap.stack.map((val, si) => {
        const y = 210 - si * 34;
        const isTop = si === snap.stack.length - 1;
        return `
          <rect x="86" y="${y}" width="116" height="30" rx="6" fill="${isTop ? 'rgba(16,185,129,0.38)' : 'rgba(56,189,248,0.24)'}" stroke="${isTop ? '#10b981' : '#38bdf8'}" stroke-width="2"/>
          <text x="144" y="${y + 20}" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${val}${isTop ? '  ← TOP' : ''}</text>
        `;
      }).join('');
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.6" font-weight="900" fill="var(--fg)">Máy Thực Thi Hậu Tố RPN Bằng Ngăn Xếp LIFO Stack (ACSL)</text>
        ${tape}
        <!-- Stack Well -->
        <path d="M 76 82 L 76 248 L 212 248 L 212 82" fill="none" stroke="var(--border-bright)" stroke-width="3"/>
        <text x="144" y="265" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)">ỐNG STACK (LIFO)</text>
        ${stBlocks}
        <rect x="242" y="84" width="256" height="162" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="370" y="110" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">THAO TÁC VỪA THỰC HIỆN</text>
        <text x="370" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">${snap.note}</text>
        <line x1="258" y1="162" x2="482" y2="162" stroke="var(--border)"/>
        <text x="370" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">Lưu ý phép − và /: lấy DƯỚI op ĐỈNH!</text>
        <text x="370" y="220" text-anchor="middle" font-size="15" font-weight="900" fill="${step === 15 ? '#10b981' : '#38bdf8'}">${step === 15 ? '🎯 Kết quả = 5!' : `Stack cao: ${snap.stack.length} phần tử`}</text>
      `;
      el.querySelector('#v15-216a-lbl').textContent = `${step} / 15`;
      el.querySelector('#v15-216a-info').innerHTML = `${snap.note} • Stack [đáy → đỉnh]: <b>[${snap.stack.join(', ')}]</b>.`;
    }
    slider.addEventListener('input', () => { step = +slider.value; render(); });
    el.querySelector('#v15-216a-nxt').addEventListener('click', () => { step = step < 15 ? step + 1 : 0; slider.value = String(step); render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      step = [0, 5, 9, 14, 15][st] || 0;
      slider.value = String(step);
      render();
    };
    render();
  };

  regVar('216-2', 'Biểu Thức Tiền Tố ACSL (* + 4 / 18 3 − 11 6): Cây Biểu Thức Nhị Phân AST Cho Giá Trị = 50!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức Tiền tố <code>*  +  4  /  18  3  −  11  6</code> dựng thành cây nhị phân gốc <code>(*)</code>.',
    '👣 <b>Bước 1/4:</b> Tính nhánh chia <code>[/ 18 3] = 18 ÷ 3 = 6</code> và nhánh trừ <code>[− 11 6] = 11 − 6 = 5</code>!',
    '🔎 <b>Bước 2/4:</b> Thu gọn nút cộng bên trái <code>[+ 4 6] = 4 + 6 = 10</code>!',
    '📐 <b>Bước 3/4:</b> Nút gốc nhân hai nhánh con <code>[* 10 5]</code> (khớp quét Stack ngược Phải → Trái)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị biểu thức Tiền tố là <b>10 × 5 = 50</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-216b-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-216b-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-216b-svg');
    function render() {
      const nd = (x, y, lbl, col) => `<circle cx="${x}" cy="${y}" r="20" fill="${col}" stroke="#fff" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${lbl}</text>`;
      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Cây Biểu Thức AST Cho Tiền Tố: *  +  4  /  18  3  −  11  6</text>
        <line x1="260" y1="62" x2="156" y2="122" stroke="var(--border-bright)" stroke-width="2.2"/>
        <line x1="260" y1="62" x2="368" y2="122" stroke="var(--border-bright)" stroke-width="2.2"/>
        <line x1="156" y1="122" x2="96" y2="188" stroke="var(--border-bright)" stroke-width="2"/>
        <line x1="156" y1="122" x2="216" y2="188" stroke="var(--border-bright)" stroke-width="2"/>
        <line x1="216" y1="188" x2="176" y2="244" stroke="var(--border-bright)" stroke-width="1.8"/>
        <line x1="216" y1="188" x2="256" y2="244" stroke="var(--border-bright)" stroke-width="1.8"/>
        <line x1="368" y1="122" x2="326" y2="188" stroke="var(--border-bright)" stroke-width="2"/>
        <line x1="368" y1="122" x2="412" y2="188" stroke="var(--border-bright)" stroke-width="2"/>
        ${nd(260, 62, st >= 4 ? '* = 50' : '*', st >= 4 ? 'rgba(16,185,129,0.5)' : 'rgba(245,158,11,0.32)')}
        ${nd(156, 122, st >= 2 ? '+ = 10' : '+', st >= 2 ? 'rgba(56,189,248,0.42)' : 'var(--card)')}
        ${nd(368, 122, st >= 1 ? '− = 5' : '−', st >= 1 ? 'rgba(56,189,248,0.42)' : 'var(--card)')}
        ${nd(96, 188, '4', 'var(--card)')}
        ${nd(216, 188, st >= 1 ? '/ = 6' : '/', st >= 1 ? 'rgba(168,85,247,0.4)' : 'var(--card)')}
        ${nd(176, 244, '18', 'var(--card)')}
        ${nd(256, 244, '3', 'var(--card)')}
        ${nd(326, 188, '11', 'var(--card)')}
        ${nd(412, 188, '6', 'var(--card)')}
      `;
      el.querySelector('#v15-216b-info').innerHTML = `Thu gọn từ lá lên gốc: <code>(4 + 18/3) × (11 − 6) = 10 × 5 = <b>50</b></code>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('216-3', 'Ngã Ba Ray Cụt Đường Sắt Knuth (4 Toa Tàu): Số Catalan C₄ = 14 Hoán Vị Hợp Lệ!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bốn toa tàu <code>1, 2, 3, 4</code> đi từ phải qua nhánh ray cụt <code>Stack</code> để sang bến trái.',
    '👣 <b>Bước 1/4:</b> Luật cấm Knuth <code>c–a–b</code> (<code>a &lt; b &lt; c</code>): muốn <code>3</code> ra trước thì trong ray cụt <code>2</code> đè trên <code>1</code> nên cấm <code>(3, 1, 2)</code>!',
    '🔎 <b>Bước 2/4:</b> Trong <code>24</code> hoán vị: đầu <code>4</code> loại 5, đầu <code>3</code> loại 3, đầu <code>2</code> loại 1, đầu <code>1</code> loại 1 (tổng loại <code>10</code>)!',
    '📐 <b>Bước 3/4:</b> Song ánh 1–1 với <code>14</code> dãy ngoặc hợp lệ gồm 4 cặp <code>Push "("</code> và <code>Pop ")"</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số thứ tự xuất bến tạo được chính là Số Catalan <b>C₄ = 24 − 10 = 14</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-216c-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-216c-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-216c-svg');
    function render() {
      const valid14 = ['1234','1243','1324','1342','1432','2134','2143','2314','2341','2431','3214','3241','3421','4321'];
      const bad10 = ['1423','2413','3124','3142','3412','4123','4132','4213','4231','4312'];
      const vTags = valid14.map((s, i) => {
        const x = 20 + (i % 7) * 44, y = 138 + Math.floor(i / 7) * 28;
        return `<rect x="${x}" y="${y}" width="40" height="22" rx="4" fill="rgba(16,185,129,0.28)" stroke="#10b981"/><text x="${x+20}" y="${y+15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">${s}</text>`;
      }).join('');
      const bTags = bad10.map((s, i) => {
        const x = 344 + (i % 3) * 52, y = 104 + Math.floor(i / 3) * 28;
        return `<rect x="${x}" y="${y}" width="46" height="22" rx="4" fill="rgba(244,63,94,0.24)" stroke="#f43f5e"/><text x="${x+23}" y="${y+15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fb7185">${s}</text>`;
      }).join('');
      const S = window.SVG_SPRITES;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Điều Phối 4 Toa Tàu Qua Ray Cụt Stack: 14 Hợp Lệ (Catalan C₄) vs 10 Bị Cấm</text>
        <!-- Lifelike Railway Track & 4 Coupled Train Carriages -->
        ${S.railTrack(18, 66, 330)}
        <path d="M 164 66 Q 172 68 172 80 L 172 110" fill="none" stroke="#fbbf24" stroke-width="3.2"/>
        ${S.railCar(34, 66, 30, 17, '1', '#10b981')}
        ${S.railCar(157, 107, 30, 17, '2', '#fbbf24')}
        ${S.railCar(232, 66, 30, 17, '3', '#38bdf8')}
        ${S.railCar(270, 66, 30, 17, '4', '#a78bfa')}
        <text x="92" y="42" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">← Bến xuất (Pop)</text>
        <text x="268" y="42" text-anchor="middle" font-size="10.8" font-weight="800" fill="#38bdf8">Đầu vào (Push)</text>
        <text x="235" y="100" font-size="10.8" font-weight="800" fill="#fbbf24">Ray cụt Stack</text>
        <text x="20" y="130" font-size="11.6" font-weight="900" fill="#10b981">✓ 14 Thứ tự HỢP LỆ (Không chứa mẫu c–a–b):</text>
        ${vTags}
        <text x="344" y="92" font-size="11.5" font-weight="900" fill="#fb7185">✕ 10 Thứ tự BỊ CẤM:</text>
        ${st >= 1 ? bTags : ''}
        <text x="172" y="246" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">🎯 C₄ = C(8, 4) / 5 = 70 / 5 = 14 thứ tự!</text>
      `;
      el.querySelector('#v15-216c-info').innerHTML = `Trong <code>4! = 24</code> hoán vị: loại <b>10</b> hoán vị phạm mẫu <code>c–a–b</code>, còn <b>C₄ = 14</b> hoán vị tạo được qua Stack.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });

  regVar('216-4', 'Thực Thi Stack Tượng Trưng Theo Ẩn x: [x 4 + 3 * x 2 * −] = 3(x + 4) − 2x = 25 ⇒ x = 13!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đọc chuỗi Hậu tố chứa ẩn <code>x  4  +  3  *  x  2  *  −</code> bằng Stack tượng trưng.',
    '👣 <b>Bước 1/4:</b> Sau <code>x  4  +  3  *</code>: trong Stack có đúng 1 biểu thức <code>[3(x + 4)] = [3x + 12]</code>!',
    '🔎 <b>Bước 2/4:</b> Đọc tiếp <code>x  2  *</code>: đẩy biểu thức thứ hai lên đỉnh Stack → <code>[3x + 12,  2x]</code>!',
    '📐 <b>Bước 3/4:</b> Gặp dấu <code>−</code> cuối (dưới trừ đỉnh): <code>(3x + 12) − 2x = x + 12 = 25</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải ra <b>x = 13</b> (thử lại: <code>51 − 26 = 25 ✓</code>)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="v15-216d-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v15-216d-info"></div></div>`;
    let st = 0;
    const svg = el.querySelector('#v15-216d-svg');
    function render() {
      const states = [
        ['x', '4'],
        ['3(x + 4)'],
        ['3x + 12', '2x'],
        ['x + 12 = 25'],
        ['x = 13  (51 − 26 = 25 ✓)']
      ];
      const cur = states[st] || states[0];
      const cards = cur.map((txt, i) => `
        <rect x="64" y="${172 - i * 48}" width="184" height="40" rx="8" fill="${st >= 4 ? 'rgba(16,185,129,0.38)' : 'rgba(56,189,248,0.26)'}" stroke="#38bdf8" stroke-width="2"/>
        <text x="156" y="${197 - i * 48}" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">${txt}</text>
      `).join('');
      svg.innerHTML = `
        <text x="260" y="23" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Symbolic Stack Execution: x  4  +  3  *  x  2  *  −  =  25</text>
        <path d="M 52 72 L 52 224 L 260 224 L 260 72" fill="none" stroke="var(--border-bright)" stroke-width="3"/>
        <text x="156" y="246" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">STACK BIỂU THỨC ĐẠI SỐ</text>
        ${cards}
        <rect x="288" y="68" width="206" height="156" rx="11" fill="var(--card)" stroke="var(--border)"/>
        <text x="391" y="96" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fbbf24">PHƯƠNG TRÌNH TƯƠNG ĐƯƠNG</text>
        <text x="391" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">3(x + 4) − 2x = 25</text>
        <text x="391" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#38bdf8">⇔ x + 12 = 25</text>
        <line x1="304" y1="170" x2="478" y2="170" stroke="var(--border)"/>
        <text x="391" y="202" text-anchor="middle" font-size="16" font-weight="900" fill="#10b981">x = 13!</text>
      `;
      el.querySelector('#v15-216d-info').innerHTML = `Stack tượng trưng rút gọn thành <b>(3x + 12) − 2x = x + 12 = 25 ⇒ x = 13</b>.`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (s) { st = s; render(); };
    render();
  });
})();
