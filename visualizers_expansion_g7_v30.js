/* ==========================================================================
   V30 — 24 INTERACTIVE 5-STAGE SVG STUDIOS FOR GRADE 7 GLOBAL ARCHETYPES
   Covers:
   • 217-1..4: (2n+9)/(n+2) ∈ ℤ (4), 2x42x4 ⋮ 9 (x=3), 1.2(36)=68/55 (123), 3/7 digit #2026 (5)
   • 218-1..4: |3x−6|=x+2 sum=5, min(|x−1|+|x−4|+|x−9|)=8, 6-sensor median min=36, |x−2y+1|+(y−3)²=0 (8)
   • 219-1..4: Equal ratios z=21, 350 books Grade 8=150, a+b+c=0 vs ≠0 P₁+P₂=7, Inverse work 90ha fastest=40
   • 220-1..4: Integer triangles P=15 (7), Double median AM=6, Heron river min=15, Isosceles right HK=17
   • 221-1..4: 4 coins complement 7/8, Dice & 2 bags 5/12, Pascal–Fermat 64 coins (48), Octagon right △ 3/7
   • 222-1..4: Prefix sum S₁+S₂=14, Subarrays mod 5 (7), Sieve p=5 newly crossed (2), Prime prefix π(50)−π(19)=7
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
  // 217-1..4: CHIA HẾT BIỂU THỨC NGUYÊN, KHỐI LẶP 1001 & CHU KỲ THẬP PHÂN
  // ==========================================================================
  ECAP.g7_int_div_period = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm tất cả số nguyên <code>n</code> (cả âm và dương) để phân thức <code>A = (2n + 9) / (n + 2)</code> nhận giá trị nguyên.',
    '👣 <b>Bước 1/4:</b> Tách phần nguyên khử <code>n</code> trên tử số: <code>2n + 9 = 2(n + 2) + 5</code> ⇒ <code>A = 2 + 5 / (n + 2)</code>.',
    '🔎 <b>Bước 2/4:</b> Vì <code>2 ∈ ℤ</code> nên <code>A ∈ ℤ</code> khi và chỉ khi <code>5 ⋮ (n + 2)</code>, tức <code>n + 2</code> thuộc tập ước nguyên <code>Ư(5) = {−5, −1, 1, 5}</code>.',
    '📐 <b>Bước 3/4:</b> Giải lần lượt 4 phương trình: <code>n + 2 = −5 ⇒ n = −7</code>; <code>n + 2 = −1 ⇒ n = −3</code>; <code>n + 2 = 1 ⇒ n = −1</code>; <code>n + 2 = 5 ⇒ n = 3</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kiểm chứng cả 4 giá trị đều cho mẫu <code>n + 2 ≠ 0</code> và <code>A ∈ {1, −3, 7, 3}</code> ⇒ Có đúng <b>4 số nguyên n</b>!'
  ];

  REG.g7_int_div_period = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-217a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔢 Thử số nguyên n: <b id="v30-217a-lbl" class="readout-mono">n = 3</b></span>
          <input id="v30-217a-sl" type="range" min="-8" max="5" step="1" value="3" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-217a-info"></div>
      </div>
    `;
    let st = 0, nVal = 3;
    const validSet = new Set([-7, -3, -1, 3]);
    const svg = el.querySelector('#v30-217a-svg'), sl = el.querySelector('#v30-217a-sl');

    function render() {
      const denom = nVal + 2;
      const num = 2 * nVal + 9;
      const isZero = denom === 0;
      const isInt = !isZero && (5 % denom === 0);
      const valStr = isZero ? 'Không XĐ' : (isInt ? String(2 + 5 / denom) : `${num}/${denom}`);

      const cards = [
        { d: -5, n: -7, a: 1, x: 18, y: 90 },
        { d: -1, n: -3, a: -3, x: 140, y: 90 },
        { d: 1, n: -1, a: 7, x: 18, y: 144 },
        { d: 5, n: 3, a: 3, x: 140, y: 144 }
      ];
      let cardSvg = '';
      cards.forEach((c, idx) => {
        const active = st > 2 || nVal === c.n;
        const sel = nVal === c.n;
        cardSvg += `
          <rect x="${c.x}" y="${c.y}" width="118" height="46" rx="8"
            fill="${sel ? 'rgba(16,185,129,0.22)' : (active ? 'rgba(14,165,233,0.12)' : 'var(--card)')}"
            stroke="${sel ? '#10b981' : (active ? '#0ea5e9' : 'var(--border)')}" stroke-width="${sel ? 2.2 : 1.3}"/>
          <text x="${c.x + 59}" y="${c.y + 18}" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Ước #${idx + 1}: n+2 = ${c.d}</text>
          <text x="${c.x + 59}" y="${c.y + 38}" text-anchor="middle" font-size="10.4" font-weight="900" fill="${active ? '#10b981' : 'var(--muted)'}">n = ${c.n} ⇒ A = ${c.a}</text>
        `;
      });

      let ticks = '';
      for (let k = -8; k < 6; k++) {
        const px = 26 + (k + 8) * 17.2;
        const hit = validSet.has(k);
        const cur = k === nVal;
        ticks += `<circle cx="${px}" cy="226" r="${cur ? 6.5 : (hit ? 5 : 3)}"
          fill="${hit ? '#10b981' : (k === -2 ? '#e11d48' : 'var(--muted)')}"
          stroke="${cur ? '#d97706' : 'none'}" stroke-width="2.2"/>`;
      }

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tách Phần Nguyên: (2n + 9) / (n + 2) = 2 + 5 / (n + 2)</text>
        <rect x="18" y="36" width="240" height="46" rx="8" fill="var(--card)" stroke="var(--border)"/>
        <text x="138" y="54" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">2n + 9 = 2(n + 2) + 5</text>
        <text x="138" y="74" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">A ∈ ℤ ⇔ n + 2 ∈ {−5, −1, 1, 5}</text>
        ${cardSvg}
        <rect x="18" y="198" width="240" height="64" rx="8" fill="var(--card)" stroke="var(--border)"/>
        <text x="138" y="214" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">Trục n ∈ [−8..5] (4 chấm xanh nguyên)</text>
        <line x1="22" y1="226" x2="252" y2="226" stroke="var(--border)" stroke-width="1.6"/>
        ${ticks}
        <text x="138" y="252" text-anchor="middle" font-size="10.5" font-weight="900" fill="${isInt ? '#10b981' : '#d97706'}">Đang thử n = ${nVal} ⇒ A = ${valStr}</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">PHÂN TÍCH ƯỚC NGUYÊN</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Điều kiện xác định: n ≠ −2</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">Biến đổi: A = 2 + 5 / (n + 2)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Số 5 là nguyên tố nên có</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">2 ước dương &amp; 2 ước âm</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Tập nghiệm: {−7; −3; −1; 3}</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Đừng quên 2 ước nguyên âm!</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="${isInt ? '#10b981' : '#e11d48'}">${isInt ? 'Thỏa mãn A ∈ ℤ ✓' : 'Không chia hết (loại)'}</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 4 giá trị n' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-217a-lbl').textContent = `n = ${nVal} (n + 2 = ${denom})`;
      el.querySelector('#v30-217a-info').innerHTML = `Với <code>n = ${nVal}</code>: <code>(2n+9)/(n+2) = ${num}/${denom} = ${valStr}</code> • Có đúng <b>4 giá trị nguyên</b> <code>n ∈ {−7, −3, −1, 3}</code>.`;
    }
    sl.addEventListener('input', () => { nVal = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const arr = [0, 1, -7, -3, 3];
      nVal = arr[s] !== undefined ? arr[s] : 3;
      sl.value = String(nVal);
      render();
    };
    render();
  };

  regVar('217-2', 'Khối Lặp 2x42x4 = 2x4 × 1001 Chia Hết Cho 9: Tìm Chữ Số x = 3', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Số tự nhiên 6 chữ số dạng <code>2x42x4</code> lặp khối 3 chữ số <code>2x4</code> hai lần; tìm chữ số <code>x</code> để số này chia hết cho <code>9</code>.',
    '👣 <b>Bước 1/4:</b> Cấu trúc giải thích: <code>2x42x4 = 2x4 × 1000 + 2x4 = 2x4 × 1001 = 2x4 × 7 × 11 × 13</code> (luôn chia hết cho 7, 11, 13 với mọi <code>x</code>).',
    '🔎 <b>Bước 2/4:</b> Áp dụng dấu hiệu chia hết cho 9: tổng các chữ số là <code>S = (2 + x + 4) × 2 = 2(x + 6) = 2x + 12</code>.',
    '📐 <b>Bước 3/4:</b> Để <code>2(x + 6) ⋮ 9</code>, vì <code>ƯCLN(2, 9) = 1</code> nên bắt buộc <code>(x + 6) ⋮ 9</code>. Do <code>0 ≤ x ≤ 9</code> nên <code>6 ≤ x + 6 ≤ 15</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bội duy nhất của 9 trong <code>[6..15]</code> là <code>x + 6 = 9 ⇒ x = 3</code> (kiểm tra: <code>234234 = 9 × 26026</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-217b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔣 Chọn chữ số x (0..9): <b id="v30-217b-lbl" class="readout-mono">x = 3</b></span>
          <input id="v30-217b-sl" type="range" min="0" max="9" step="1" value="3" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-217b-info"></div>
      </div>
    `;
    let st = 0, xDig = 3;
    const svg = el.querySelector('#v30-217b-svg'), sl = el.querySelector('#v30-217b-sl');
    function render() {
      const digits = ['2', String(xDig), '4', '2', String(xDig), '4'];
      const sumD = 2 * xDig + 12;
      const rem = sumD % 9;
      const ok = rem === 0;
      let tiles = '';
      digits.forEach((d, i) => {
        const isX = i === 1 || i === 4;
        const px = 20 + i * 39;
        tiles += `
          <rect x="${px}" y="40" width="35" height="40" rx="7"
            fill="${isX ? (ok ? 'rgba(16,185,129,0.22)' : 'rgba(217,119,6,0.18)') : 'var(--card)'}"
            stroke="${isX ? (ok ? '#10b981' : '#d97706') : 'var(--border-bright)'}" stroke-width="${isX ? 2.2 : 1.3}"/>
          <text x="${px + 17.5}" y="65" text-anchor="middle" font-size="13.5" font-weight="900" fill="${isX ? (ok ? '#10b981' : '#d97706') : 'var(--fg)'}">${d}</text>
        `;
      });
      let grid = '';
      for (let d = 0; d < 10; d++) {
        const r = Math.floor(d / 5), c = d % 5;
        const gx = 20 + c * 47, gy = 124 + r * 46;
        const s = 2 * d + 12;
        const hit = s % 9 === 0;
        const cur = d === xDig;
        grid += `
          <rect x="${gx}" y="${gy}" width="42" height="38" rx="6"
            fill="${hit ? 'rgba(16,185,129,0.22)' : (cur ? 'rgba(225,29,72,0.15)' : 'var(--card)')}"
            stroke="${cur ? (hit ? '#10b981' : '#e11d48') : (hit ? '#10b981' : 'var(--border)')}" stroke-width="${cur ? 2.3 : 1.2}"/>
          <text x="${gx + 21}" y="${gy + 24}" text-anchor="middle" font-size="10.2" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">x=${d}:${s}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Khối Lặp 2x42x4 = 2x4 × 1001 &amp; Chia Hết Cho 9 (x = 3)</text>
        ${tiles}
        <text x="138" y="104" text-anchor="middle" font-size="10.3" font-weight="800" fill="#0ea5e9">2x4 × 1001 = 2x4 × 7 × 11 × 13</text>
        ${grid}
        <text x="138" y="242" text-anchor="middle" font-size="10.6" font-weight="900" fill="${ok ? '#10b981' : '#e11d48'}">Tổng S = 2(${xDig}) + 12 = ${sumD} (dư ${rem})</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">KIỂM ĐỊNH CHIA HẾT CHO 9</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Số đang xét: 2${xDig}42${xDig}4</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">Tổng chữ số: S = 2(x + 6)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">ƯCLN(2, 9) = 1 ⇒ (x + 6) ⋮ 9</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Miền: 6 ≤ x + 6 ≤ 15</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Duy nhất x + 6 = 9 ⇒ x = 3</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">234234 = 9 × 26026 ✓</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="${ok ? '#10b981' : '#e11d48'}">${ok ? 'S = 18 chia hết cho 9!' : 'Không chia hết cho 9'}</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: x = 3' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-217b-lbl').textContent = `x = ${xDig} (2${xDig}42${xDig}4)`;
      el.querySelector('#v30-217b-info').innerHTML = `Số <code>2${xDig}42${xDig}4</code> có tổng chữ số <code>S = ${sumD}</code> (${ok ? '<b>chia hết cho 9 ✓</b>' : `chia 9 dư ${rem}`}) ⇒ Đáp số duy nhất <b>x = 3</b>.`;
    }
    sl.addEventListener('input', () => { xDig = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xDig = [0, 1, 5, 3, 3][s] || 0;
      sl.value = String(xDig);
      render();
    };
    render();
  });

  regVar('217-3', 'Số Thập Phân Tuần Hoàn Tạp A = 1.2(36) = 68/55 ⇒ p + q = 123', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đổi số thập phân vô hạn tuần hoàn tạp <code>A = 1.2(36) = 1.2363636...</code> ra phân số tối giản <code>p/q</code> và tính <code>p + q</code>.',
    '👣 <b>Bước 1/4:</b> Dịch dấu phẩy qua 1 chữ số phần tạp (<code>2</code>): nhân <code>10</code> được <code>10A = 12.(36) = 12.363636...</code> (đưa về tuần hoàn đơn).',
    '🔎 <b>Bước 2/4:</b> Dịch tiếp qua 1 chu kỳ 2 chữ số (<code>36</code>): nhân <code>1000</code> được <code>1000A = 1236.(36) = 1236.363636...</code>.',
    '📐 <b>Bước 3/4:</b> Trừ vế theo vế triệt tiêu hoàn toàn phần đuôi vô hạn <code>.(36)</code>: <code>1000A − 10A = 990A = 1236 − 12 = 1224</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Rút gọn cho <code>ƯCLN(1224, 990) = 18</code> được <code>A = 68/55</code> ⇒ Tổng <code>p + q = 68 + 55 =</code> <b>123</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-217c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚙️ Cấp rút gọn ước chung d: <b id="v30-217c-lbl" class="readout-mono">÷ 18 ⇒ 68/55</b></span>
          <input id="v30-217c-sl" type="range" min="0" max="3" step="1" value="3" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-217c-info"></div>
      </div>
    `;
    const simp = [
      { d: 1, p: 1224, q: 990, tag: 'Chưa rút gọn (÷1)' },
      { d: 2, p: 612, q: 495, tag: 'Chia cả tử mẫu cho 2' },
      { d: 6, p: 204, q: 165, tag: 'Chia cho 6 (còn ước 3)' },
      { d: 18, p: 68, q: 55, tag: 'Tối giản ÷18: ƯCLN=1 ✓' }
    ];
    let st = 0, idx = 3;
    const svg = el.querySelector('#v30-217c-svg'), sl = el.querySelector('#v30-217c-sl');
    function render() {
      const cur = simp[idx];
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Khử Đuôi Vô Hạn Tuần Hoàn Tạp: A = 1.2(36) → 990A = 1224</text>
        <rect x="18" y="36" width="484" height="150" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="262" y="68" width="160" height="48" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-dasharray="4 3"/>
        <text x="260" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)">Gốc ban đầu: A = 1.2363636... (tạp: 2 | chu kỳ: 36)</text>
        <text x="260" y="84" text-anchor="middle" font-size="11.4" font-weight="900" fill="#0ea5e9">×10 dịch qua phần tạp:   10A =   12 . 363636...</text>
        <text x="260" y="108" text-anchor="middle" font-size="11.4" font-weight="900" fill="#7c3aed">×1000 dịch thêm chu kỳ: 1000A = 1236 . 363636...</text>
        <line x1="46" y1="120" x2="474" y2="120" stroke="var(--border-bright)" stroke-width="1.4"/>
        <text x="260" y="142" text-anchor="middle" font-size="11.5" font-weight="900" fill="#d97706">Trừ vế: 1000A − 10A = 990A = 1236 − 12 = 1224 (đuôi .3636... = 0)</text>
        <text x="260" y="170" text-anchor="middle" font-size="11.6" font-weight="900" fill="#10b981">Rút gọn (÷${cur.d}): A = ${cur.p} / ${cur.q} — ${cur.tag}</text>

        <rect x="18" y="196" width="484" height="68" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="219" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">ƯCLN(1224, 990) = 18 ⇒ p = 1224 ÷ 18 = 68, q = 990 ÷ 18 = 55</text>
        <text x="260" y="247" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Phân số tối giản 68/55 ⇒ p + q = 68 + 55 = 123' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-217c-lbl').textContent = `÷ ${cur.d} ⇒ ${cur.p}/${cur.q}`;
      el.querySelector('#v30-217c-info').innerHTML = `<code>990A = 1224 ⇒ A = 1224/990 = 68/55</code> (<code>ƯCLN(68, 55) = 1</code>) ⇒ <code>p + q = 68 + 55 =</code> <b>123</b>.`;
    }
    sl.addEventListener('input', () => { idx = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 0, 1, 2, 3][s] || 0;
      sl.value = String(idx);
      render();
    };
    render();
  });

  regVar('217-4', 'Vòng Chu Kỳ 3/7 = 0.(428571): Chữ Số Thứ 2026 Sau Dấu Phẩy Là 5', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khi viết <code>3/7 = 0.428571428571...</code>, tìm chữ số thứ <code>2026</code> ở bên phải dấu phẩy thập phân.',
    '👣 <b>Bước 1/4:</b> Thực hiện phép chia <code>3 ÷ 7</code>: chuỗi số dư <code>3 → 2 → 6 → 4 → 5 → 1 → 3</code> tạo chu kỳ đúng <code>T = 6</code> chữ số <code>(4, 2, 8, 5, 7, 1)</code>.',
    '🔎 <b>Bước 2/4:</b> Mọi vị trí thứ <code>k</code> có cùng số dư khi chia cho <code>6</code> sẽ mang cùng một chữ số trên bánh xe chu kỳ 6 cung.',
    '📐 <b>Bước 3/4:</b> Chia chỉ số <code>2026</code> cho độ dài chu kỳ <code>6</code>: <code>2026 = 6 × 337 + 4</code> (thương <code>337</code> vòng trọn vẹn, số dư <code>r = 4</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dư <code>r = 4</code> ứng với chữ số đứng thứ 4 trong cụm <code>(4, 2, 8, 5, 7, 1)</code> ⇒ Đáp số bằng <b>5</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-217d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎡 Vị trí chữ số k: <b id="v30-217d-lbl" class="readout-mono">k = 2026</b></span>
          <input id="v30-217d-sl" type="range" min="1" max="24" step="1" value="4" class="ctrl-slider" style="max-width:140px"/>
          <button type="button" id="v30-217d-jmp" class="btn btn-primary stepper-btn">⚡ k = 2026</button>
        </div>
        <div class="readout-box readout-mono" id="v30-217d-info"></div>
      </div>
    `;
    const cyc = ['4', '2', '8', '5', '7', '1'];
    const rems = ['r=1', 'r=2', 'r=3', 'r=4', 'r=5', 'r=0'];
    const pts = [[138, 70], [202, 107], [202, 181], [138, 218], [74, 181], [74, 107]];
    let st = 0, kPos = 2026;
    const svg = el.querySelector('#v30-217d-svg'), sl = el.querySelector('#v30-217d-sl');
    function render() {
      const idx = (kPos - 1) % 6;
      const q = Math.floor(kPos / 6), r = kPos % 6;
      let spokes = '', nodes = '';
      for (let i = 0; i < 6; i++) {
        const nxt = (i + 1) % 6;
        spokes += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[nxt][0]}" y2="${pts[nxt][1]}" stroke="var(--border-bright)" stroke-width="1.6"/>`;
      }
      for (let i = 0; i < 6; i++) {
        const act = i === idx;
        nodes += `
          <circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${act ? 23 : 20}"
            fill="${act ? 'rgba(16,185,129,0.24)' : 'var(--card)'}"
            stroke="${act ? '#10b981' : '#0ea5e9'}" stroke-width="${act ? 2.6 : 1.5}"/>
          <text x="${pts[i][0]}" y="${pts[i][1] + 4}" text-anchor="middle" font-size="10.6" font-weight="900" fill="${act ? '#10b981' : 'var(--fg)'}">${rems[i]}:${cyc[i]}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Bánh Xe Chu Kỳ 3/7 = 0.(428571) — Độ Dài T = 6 Chữ Số</text>
        <circle cx="138" cy="144" r="74" fill="none" stroke="var(--border)" stroke-dasharray="4 3"/>
        ${spokes}
        <circle cx="138" cy="144" r="24" fill="var(--card)" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="138" y="148" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">T = 6</text>
        ${nodes}

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">ĐỒNG DƯ CHỈ SỐ MOD 6</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Chu kỳ: (4, 2, 8, 5, 7, 1)</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">Đang xét vị trí: k = ${kPos}</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">${kPos} = 6 × ${q} + ${r}</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Số dư mod 6 là r = ${r}</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Chữ số thứ ${kPos} là: ${cyc[idx]}</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Với k = 2026: 6×337 + 4</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Ô thứ 4 trong chu kỳ → 5</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Chữ số thứ 2026 là 5' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-217d-lbl').textContent = `k = ${kPos} (dư ${r} → ${cyc[idx]})`;
      el.querySelector('#v30-217d-info').innerHTML = `<code>3/7 = 0.(428571)</code> có chu kỳ <code>6</code> • <code>2026 = 6 × 337 + 4</code> ⇒ Chữ số thứ 2026 là chữ số thứ 4 của chu kỳ: <b>5</b>.`;
    }
    sl.addEventListener('input', () => { kPos = +sl.value; if (st === 0) st = 2; render(); });
    el.querySelector('#v30-217d-jmp').addEventListener('click', () => { kPos = 2026; st = 4; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      kPos = [1, 6, 10, 2026, 2026][s] || 2026;
      if (kPos < 25) sl.value = String(kPos);
      render();
    };
    render();
  });

  // ==========================================================================
  // 218-1..4: GIÁ TRỊ TUYỆT ĐỐI, ĐIỂM RƠI TRUNG VỊ & TỔNG KHÔNG ÂM
  // ==========================================================================
  ECAP.g7_abs_median_dist = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm tổng tất cả các nghiệm thực của phương trình chứa dấu giá trị tuyệt đối <code>|3x − 6| = x + 2</code>.',
    '👣 <b>Bước 1/4:</b> Chốt chặn điều kiện không âm của vế phải: vì <code>|3x − 6| ≥ 0</code> nên bắt buộc <code>x + 2 ≥ 0 ⇔ x ≥ −2</code>.',
    '🔎 <b>Bước 2/4:</b> Nhánh 1 (cùng dấu): <code>3x − 6 = x + 2 ⇔ 2x = 8 ⇔ x₁ = 4</code> (thỏa mãn <code>4 ≥ −2</code>, nhận!).',
    '📐 <b>Bước 3/4:</b> Nhánh 2 (trái dấu): <code>3x − 6 = −(x + 2) = −x − 2 ⇔ 4x = 4 ⇔ x₂ = 1</code> (thỏa mãn <code>1 ≥ −2</code>, nhận!).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đồ thị chữ V <code>y = |3x − 6|</code> cắt đường thẳng <code>y = x + 2</code> tại <code>x = 1</code> và <code>x = 4</code> ⇒ Tổng nghiệm <code>1 + 4 =</code> <b>5</b>!'
  ];

  REG.g7_abs_median_dist = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-218a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📍 Khảo sát hoành độ x: <b id="v30-218a-lbl" class="readout-mono">x = 4</b></span>
          <input id="v30-218a-sl" type="range" min="-3" max="5.5" step="0.5" value="4" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-218a-info"></div>
      </div>
    `;
    let st = 0, xCur = 4;
    const svg = el.querySelector('#v30-218a-svg'), sl = el.querySelector('#v30-218a-sl');
    function mapX(x) { return 30 + (x + 3) * 26; }
    function mapY(y) { return 216 - Math.min(9.2, Math.max(-1.2, y)) * 17.5; }
    function render() {
      const lhs = Math.abs(3 * xCur - 6);
      const rhs = xCur + 2;
      const match = Math.abs(lhs - rhs) < 0.01;
      const vPath = `M ${mapX(-1)} ${mapY(9)} L ${mapX(2)} ${mapY(0)} L ${mapX(5)} ${mapY(9)}`;
      const lPath = `M ${mapX(-3)} ${mapY(-1)} L ${mapX(5.2)} ${mapY(7.2)}`;
      const px = mapX(xCur), py1 = mapY(lhs), py2 = mapY(rhs);

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Giao Điểm Đồ Thị Chữ V: |3x − 6| = x + 2 ⇒ x ∈ {1; 4}</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="53" text-anchor="middle" font-size="10.3" font-weight="800" fill="var(--muted)">y₁ = |3x − 6| (tím) &amp; y₂ = x + 2 (lam)</text>
        <line x1="26" y1="${mapY(0)}" x2="252" y2="${mapY(0)}" stroke="var(--border-bright)" stroke-width="1.4"/>
        <path d="${vPath}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
        <path d="${lPath}" fill="none" stroke="#0ea5e9" stroke-width="2.2"/>
        <line x1="${px}" y1="${py1}" x2="${px}" y2="${py2}" stroke="${match ? '#10b981' : '#e11d48'}" stroke-width="1.8" stroke-dasharray="3 2"/>
        <circle cx="${mapX(1)}" cy="${mapY(3)}" r="5.5" fill="#10b981"/>
        <circle cx="${mapX(4)}" cy="${mapY(6)}" r="5.5" fill="#10b981"/>
        <circle cx="${px}" cy="${py1}" r="4.5" fill="#d97706"/>
        <text x="96" y="168" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">A(1; 3)</text>
        <text x="208" y="96" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">B(4; 6)</text>
        <text x="139" y="248" text-anchor="middle" font-size="10.3" font-weight="800" fill="var(--fg)">Mốc: x = −2 (ĐK) | Đỉnh V: x = 2</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">GIẢI PHƯƠNG TRÌNH 2 NHÁNH</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="#d97706">Điều kiện: x + 2 ≥ 0 ⇔ x ≥ −2</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">Nhánh 1: 3x − 6 = x + 2 ⇒ x₁ = 4</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Nhánh 2: 3x − 6 = −x − 2 ⇒ x₂ = 1</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Cả 2 nghiệm đều thỏa x ≥ −2</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tại x = ${xCur}: VT=${lhs}, VP=${rhs}</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.8" font-weight="800" fill="${match ? '#10b981' : '#e11d48'}">${match ? 'VT = VP (Nghiệm đúng ✓)' : 'VT ≠ VP (Không là nghiệm)'}</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tổng nghiệm: x₁ + x₂ = 4 + 1</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Tổng các nghiệm = 5' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-218a-lbl').textContent = `x = ${xCur}`;
      el.querySelector('#v30-218a-info').innerHTML = `Tại <code>x = ${xCur}</code>: <code>|3x−6| = ${lhs}</code> và <code>x+2 = ${rhs}</code> • Hai nghiệm hợp lệ <code>x₁ = 4, x₂ = 1</code> có tổng <b>5</b>.`;
    }
    sl.addEventListener('input', () => { xCur = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const arr = [2, -2, 4, 1, 4];
      xCur = arr[s] !== undefined ? arr[s] : 4;
      sl.value = String(xCur);
      render();
    };
    render();
  };

  regVar('218-2', 'Điểm Rơi Trung Vị 3 Mốc: Min(|x − 1| + |x − 4| + |x − 9|) = 8', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm giá trị nhỏ nhất của tổng khoảng cách <code>P(x) = |x − 1| + |x − 4| + |x − 9|</code> trên trục số thực.',
    '👣 <b>Bước 1/4:</b> Sắp xếp 3 mốc tọa độ tăng dần: <code>1 &lt; 4 &lt; 9</code> (số lượng mốc lẻ <code>n = 3</code> nên trung vị chính là mốc giữa <code>x = 4</code>).',
    '🔎 <b>Bước 2/4:</b> Ghép cặp hai mốc biên bằng BĐT tam giác: <code>|x − 1| + |x − 9| = |x − 1| + |9 − x| ≥ |(x − 1) + (9 − x)| = 8</code> (dấu bằng khi <code>1 ≤ x ≤ 9</code>).',
    '📐 <b>Bước 3/4:</b> Đánh giá số hạng ở giữa: <code>|x − 4| ≥ 0</code> với mọi <code>x</code>, dấu bằng xảy ra duy nhất tại <code>x = 4</code> (nằm lọt trong đoạn <code>[1, 9]</code>!).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai bất đẳng thức: <code>P(x) ≥ 8 + 0 = 8</code>, đạt cực tiểu tại <code>x = 4</code> ⇒ <b>Min P = 8</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-218b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📍 Kéo điểm x trên trục số: <b id="v30-218b-lbl" class="readout-mono">x = 4 ⇒ P = 8</b></span>
          <input id="v30-218b-sl" type="range" min="0" max="10" step="0.5" value="4" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-218b-info"></div>
      </div>
    `;
    let st = 0, xCur = 4;
    const svg = el.querySelector('#v30-218b-svg'), sl = el.querySelector('#v30-218b-sl');
    function mapX(v) { return 30 + v * 21.4; }
    function pVal(v) { return Math.abs(v - 1) + Math.abs(v - 4) + Math.abs(v - 9); }
    function mapY(p) { return 150 - (p - 7) * 10.5; }
    function render() {
      const curP = pVal(xCur);
      const opt = Math.abs(xCur - 4) < 0.01;
      const bowl = `M ${mapX(0)} ${mapY(14)} L ${mapX(1)} ${mapY(11)} L ${mapX(4)} ${mapY(8)} L ${mapX(9)} ${mapY(13)} L ${mapX(10)} ${mapY(16)}`;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Cực Tiểu Trung Vị: P(x) = |x − 1| + |x − 4| + |x − 9|</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <path d="${bowl}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
        <circle cx="${mapX(4)}" cy="${mapY(8)}" r="5.5" fill="#10b981"/>
        <circle cx="${mapX(xCur)}" cy="${mapY(curP)}" r="5" fill="#d97706"/>
        <text x="139" y="54" text-anchor="middle" font-size="10.3" font-weight="800" fill="#7c3aed">Đồ thị đáy nhọn P(4) = 8</text>
        <path d="M ${mapX(1)} 194 Q 138 158 ${mapX(9)} 194" fill="none" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="4 2"/>
        <text x="139" y="170" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Cặp biên (1, 9): tổng ≥ 8</text>
        <line x1="26" y1="198" x2="250" y2="198" stroke="var(--border-bright)" stroke-width="1.8"/>
        <circle cx="${mapX(1)}" cy="198" r="5" fill="#0ea5e9"/>
        <circle cx="${mapX(4)}" cy="198" r="6" fill="#10b981"/>
        <circle cx="${mapX(9)}" cy="198" r="5" fill="#0ea5e9"/>
        <circle cx="${mapX(xCur)}" cy="198" r="5" fill="#d97706"/>
        <text x="${mapX(1)}" y="220" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">1</text>
        <text x="${mapX(4)}" y="220" text-anchor="middle" font-size="10.4" font-weight="900" fill="#10b981">4 (TV)</text>
        <text x="${mapX(9)}" y="220" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">9</text>
        <text x="139" y="248" text-anchor="middle" font-size="10.6" font-weight="900" fill="${opt ? '#10b981' : '#d97706'}">x = ${xCur} ⇒ P(x) = ${curP}</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">GHÉP CẶP ĐỐI XỨNG TRUNG VỊ</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">|x−1| + |9−x| ≥ 9 − 1 = 8</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">(Đạt dấu bằng khi 1 ≤ x ≤ 9)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Mốc giữa: |x − 4| ≥ 0</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">(Đạt dấu bằng khi x = 4)</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Chi tiết: ${Math.abs(xCur - 1)} + ${Math.abs(xCur - 4)} + ${Math.abs(xCur - 9)} = ${curP}</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.8" font-weight="800" fill="${opt ? '#10b981' : '#d97706'}">${opt ? 'Đạt cực tiểu tại trung vị!' : 'Lệch khỏi trung vị x = 4'}</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">P(x) ≥ 8 + 0 = 8</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Min P = 8 (tại x = 4)' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-218b-lbl').textContent = `x = ${xCur} ⇒ P = ${curP}`;
      el.querySelector('#v30-218b-info').innerHTML = `Ghép cặp <code>(|x−1|+|x−9|) ≥ 8</code> và <code>|x−4| ≥ 0</code> ⇒ <b>Min P = 8</b> tại trung vị <code>x = 4</code>.`;
    }
    sl.addEventListener('input', () => { xCur = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xCur = [7, 2, 6, 4, 4][s] || 4;
      sl.value = String(xCur);
      render();
    };
    render();
  });

  regVar('218-3', 'Đặt Trạm Thu Cho 6 Cảm Biến (1, 3, 6, 10, 15, 21): Đoạn Trung Vị [6, 10] & Min = 36 km', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sáu cảm biến đặt tại tọa độ <code>1, 3, 6, 10, 15, 21</code> (km). Tìm tổng khoảng cách nhỏ nhất <code>S(x)</code> tới trạm thu <code>x</code>.',
    '👣 <b>Bước 1/4:</b> Cặp ngoài cùng <code>(1, 21)</code>: <code>|x − 1| + |x − 21| ≥ 21 − 1 = 20</code> km (đạt dấu bằng khi <code>x ∈ [1, 21]</code>).',
    '🔎 <b>Bước 2/4:</b> Cặp tầng giữa <code>(3, 15)</code>: <code>|x − 3| + |x − 15| ≥ 15 − 3 = 12</code> km (đạt dấu bằng khi <code>x ∈ [3, 15]</code>).',
    '📐 <b>Bước 3/4:</b> Cặp trong cùng <code>(6, 10)</code>: <code>|x − 6| + |x − 10| ≥ 10 − 6 = 4</code> km (đạt dấu bằng khi <code>x ∈ [6, 10]</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với mọi <code>x</code> thuộc đoạn trung vị <code>[6, 10]</code>, cả 3 cặp đồng thời đạt cực tiểu ⇒ <code>Min S = 20 + 12 + 4 =</code> <b>36 km</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-218c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📡 Vị trí trạm thu x (km): <b id="v30-218c-lbl" class="readout-mono">x = 8 ⇒ S = 36 km</b></span>
          <input id="v30-218c-sl" type="range" min="0" max="22" step="1" value="8" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-218c-info"></div>
      </div>
    `;
    const pts = [1, 3, 6, 10, 15, 21];
    let st = 0, xPos = 8;
    const svg = el.querySelector('#v30-218c-svg'), sl = el.querySelector('#v30-218c-sl');
    function mx(v) { return 34 + v * 20.4; }
    function render() {
      const sVal = pts.reduce((acc, p) => acc + Math.abs(xPos - p), 0);
      const inMed = !(xPos < 6) && !(xPos > 10);
      let pins = '';
      pts.forEach(p => {
        pins += `
          <circle cx="${mx(p)}" cy="150" r="5.5" fill="#0ea5e9"/>
          <text x="${mx(p)}" y="174" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">${p}</text>
        `;
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Ghép 3 Cặp Cảm Biến: (1,21) + (3,15) + (6,10) = 36 km</text>
        <rect x="18" y="34" width="484" height="152" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <path d="M ${mx(1)} 146 Q 260 46 ${mx(21)} 146" fill="none" stroke="#7c3aed" stroke-width="2" opacity="${st > 0 ? 1 : 0.35}"/>
        <text x="260" y="50" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7c3aed">Cặp ngoài (1, 21): tổng ≥ 21 − 1 = 20 km</text>
        <path d="M ${mx(3)} 146 Q 218 82 ${mx(15)} 146" fill="none" stroke="#0ea5e9" stroke-width="2" opacity="${st > 1 ? 1 : 0.35}"/>
        <text x="220" y="78" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0ea5e9">Cặp giữa (3, 15): tổng ≥ 15 − 3 = 12 km</text>
        <path d="M ${mx(6)} 146 Q 198 114 ${mx(10)} 146" fill="none" stroke="#10b981" stroke-width="2.2" opacity="${st > 2 ? 1 : 0.35}"/>
        <text x="198" y="108" text-anchor="middle" font-size="10.5" font-weight="900" fill="#10b981">Cặp trong (6, 10): ≥ 4 km</text>

        <line x1="28" y1="150" x2="490" y2="150" stroke="var(--border-bright)" stroke-width="2"/>
        <line x1="${mx(6)}" y1="150" x2="${mx(10)}" y2="150" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
        ${pins}
        <circle cx="${mx(xPos)}" cy="150" r="7" fill="${inMed ? '#10b981' : '#e11d48'}" stroke="#d97706" stroke-width="2.2"/>

        <rect x="18" y="196" width="484" height="68" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="219" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">Trạm tại x = ${xPos} km ⇒ S(${xPos}) = ${sVal} km (${inMed ? 'Nằm trong đáy phẳng trung vị [6, 10] ✓' : 'Ngoài đoạn trung vị [6, 10]'})</text>
        <text x="260" y="247" text-anchor="middle" font-size="12.5" font-weight="900" fill="${st > 3 || inMed ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Với mọi x ∈ [6, 10]: Min S(x) = 20 + 12 + 4 = 36 km' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-218c-lbl').textContent = `x = ${xPos} ⇒ S = ${sVal} km`;
      el.querySelector('#v30-218c-info').innerHTML = `6 mốc chẵn có đoạn trung vị <code>[6, 10]</code> • Tổng khoảng cách nhỏ nhất <code>20 + 12 + 4 =</code> <b>36 km</b>.`;
    }
    sl.addEventListener('input', () => { xPos = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xPos = [12, 18, 13, 6, 8][s] || 8;
      sl.value = String(xPos);
      render();
    };
    render();
  });

  regVar('218-4', 'Tổng Hai Đại Lượng Không Âm Bằng 0: |x − 2y + 1| + (y − 3)² = 0 ⇒ x + y = 8', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho các số thực <code>x, y</code> thỏa mãn <code>|x − 2y + 1| + (y − 3)² = 0</code>. Tính giá trị <code>x + y</code>.',
    '👣 <b>Bước 1/4:</b> Đánh giá dấu từng hạng tử: với mọi <code>x, y ∈ ℝ</code>, ta luôn có <code>|x − 2y + 1| ≥ 0</code> và <code>(y − 3)² ≥ 0</code>.',
    '🔎 <b>Bước 2/4:</b> Tổng của hai số không âm bằng <code>0</code> khi và chỉ khi <b>từng số hạng đồng thời bằng 0</b> (không thể bù trừ âm – dương!).',
    '📐 <b>Bước 3/4:</b> Từ <code>(y − 3)² = 0 ⇒ y = 3</code>. Thế vào <code>x − 2y + 1 = 0 ⇒ x = 2(3) − 1 = 5</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cặp nghiệm duy nhất <code>(x, y) = (5, 3)</code> cho tổng <code>x + y = 5 + 3 =</code> <b>8</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-218d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Thử x, y: <b id="v30-218d-lbl" class="readout-mono">(x=5, y=3)</b></span>
          <input id="v30-218d-sx" type="range" min="1" max="8" step="1" value="5" class="ctrl-slider" style="max-width:105px"/>
          <input id="v30-218d-sy" type="range" min="1" max="6" step="1" value="3" class="ctrl-slider" style="max-width:105px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-218d-info"></div>
      </div>
    `;
    let st = 0, vx = 5, vy = 3;
    const svg = el.querySelector('#v30-218d-svg');
    const sx = el.querySelector('#v30-218d-sx'), sy = el.querySelector('#v30-218d-sy');
    function render() {
      const a = Math.abs(vx - 2 * vy + 1);
      const b = (vy - 3) * (vy - 3);
      const tot = a + b;
      const zero = tot === 0;
      const hA = Math.min(120, a * 16), hB = Math.min(120, b * 14);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tổng Không Âm Bằng 0: |x − 2y + 1| + (y − 3)² = 0</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <line x1="32" y1="196" x2="246" y2="196" stroke="#10b981" stroke-width="2"/>
        <rect x="50" y="${196 - hA}" width="54" height="${Math.max(3, hA)}" rx="5" fill="rgba(14,165,233,0.3)" stroke="#0ea5e9" stroke-width="1.8"/>
        <rect x="168" y="${196 - hB}" width="54" height="${Math.max(3, hB)}" rx="5" fill="rgba(124,58,237,0.3)" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="77" y="${Math.min(182, 186 - hA)}" text-anchor="middle" font-size="11" font-weight="900" fill="#0ea5e9">A = ${a}</text>
        <text x="195" y="${Math.min(182, 186 - hB)}" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">B = ${b}</text>
        <text x="77" y="218" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">|x−2y+1|</text>
        <text x="195" y="218" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">(y − 3)²</text>
        <text x="139" y="248" text-anchor="middle" font-size="10.8" font-weight="900" fill="${zero ? '#10b981' : '#e11d48'}">Tổng A + B = ${tot} ${zero ? '= 0 ✓' : '&gt; 0'}</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">NGUYÊN LÝ TỔNG KHÔNG ÂM</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">A ≥ 0 và B ≥ 0 với mọi x, y</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">A + B = 0 ⇔ A = 0 &amp; B = 0</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">(1) (y − 3)² = 0 ⇒ y = 3</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">(2) x − 2(3) + 1 = 0 ⇒ x = 5</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Đang thử: x = ${vx}, y = ${vy}</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Chạm đáy 0 duy nhất tại (5; 3)</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tổng cần tìm: x + y = 5 + 3</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 || zero ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: x + y = 8' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-218d-lbl').textContent = `(x=${vx}, y=${vy}) ⇒ A+B=${tot}`;
      el.querySelector('#v30-218d-info').innerHTML = `Cả <code>|x−2y+1| ≥ 0</code> và <code>(y−3)² ≥ 0</code> triệt tiêu đồng thời duy nhất tại <code>y = 3, x = 5</code> ⇒ <code>x + y =</code> <b>8</b>.`;
    }
    sx.addEventListener('input', () => { vx = +sx.value; if (st === 0) st = 2; render(); });
    sy.addEventListener('input', () => { vy = +sy.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const presets = [[3, 2], [4, 5], [2, 3], [5, 3], [5, 3]];
      vx = presets[s][0]; vy = presets[s][1];
      sx.value = String(vx); sy.value = String(vy);
      render();
    };
    render();
  });

  // ==========================================================================
  // 219-1..4: DÃY TỈ SỐ BẰNG NHAU, BẪY TỔNG BẰNG 0 & TỈ LỆ NGHỊCH NĂNG SUẤT
  // ==========================================================================
  ECAP.g7_equal_ratios = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm <code>z</code> biết ba số <code>x, y, z</code> thỏa mãn <code>x/3 = y/5 = z/7</code> và <code>2x + y − z = 12</code>.',
    '👣 <b>Bước 1/4:</b> Đặt hệ số tỉ lệ chung <code>k = x/3 = y/5 = z/7</code> (hoặc viết <code>2x/6 = y/5 = z/7</code> để khớp hệ số <code>2x</code>).',
    '🔎 <b>Bước 2/4:</b> Áp dụng tính chất dãy tỉ số bằng nhau: <code>k = (2x + y − z) / (2·3 + 5 − 7) = 12 / (6 + 5 − 7)</code>.',
    '📐 <b>Bước 3/4:</b> Thu gọn mẫu số tổ hợp: <code>6 + 5 − 7 = 4 ≠ 0</code> ⇒ Hệ số tỉ lệ <code>k = 12 / 4 = 3</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân ngược từng thành phần: <code>x = 9, y = 15</code> và <code>z = 7k = 7 × 3 =</code> <b>21</b>!'
  ];

  REG.g7_equal_ratios = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-219a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Thử hệ số tỉ lệ k: <b id="v30-219a-lbl" class="readout-mono">k = 3 ⇒ z = 21</b></span>
          <input id="v30-219a-sl" type="range" min="1" max="5" step="0.5" value="3" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-219a-info"></div>
      </div>
    `;
    let st = 0, kVal = 3;
    const svg = el.querySelector('#v30-219a-svg'), sl = el.querySelector('#v30-219a-sl');
    function render() {
      const x = 3 * kVal, y = 5 * kVal, z = 7 * kVal, comb = 4 * kVal;
      const hit = Math.abs(kVal - 3) < 0.01;
      function drawBlocks(cnt, yTop, col) {
        let s = '';
        for (let i = 0; i < cnt; i++) {
          s += `<rect x="${92 + i * 16}" y="${yTop}" width="14" height="20" rx="3" fill="${col}" stroke="var(--border-bright)"/>`;
        }
        return s;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Dãy Tỉ Số Bằng Nhau: x/3 = y/5 = z/7 = (2x+y−z)/4 = 3</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="26" y="58" font-size="10.4" font-weight="800" fill="var(--fg)">x (3p)</text>
        ${drawBlocks(3, 44, 'rgba(14,165,233,0.32)')}
        <text x="234" y="58" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0ea5e9">${x}</text>

        <text x="26" y="92" font-size="10.4" font-weight="800" fill="var(--fg)">y (5p)</text>
        ${drawBlocks(5, 78, 'rgba(124,58,237,0.32)')}
        <text x="234" y="92" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7c3aed">${y}</text>

        <text x="26" y="126" font-size="10.4" font-weight="800" fill="var(--fg)">z (7p)</text>
        ${drawBlocks(7, 112, 'rgba(16,185,129,0.34)')}
        <text x="234" y="126" text-anchor="middle" font-size="10.5" font-weight="900" fill="#10b981">${z}</text>

        <line x1="30" y1="148" x2="248" y2="148" stroke="var(--border)"/>
        <text x="139" y="172" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">2x + y − z = (6 + 5 − 7)k = 4k</text>
        <text x="139" y="198" text-anchor="middle" font-size="10.8" font-weight="900" fill="${hit ? '#10b981' : '#d97706'}">Với k = ${kVal}: 4k = ${comb} ${hit ? '= 12 ✓' : '≠ 12'}</text>
        <text x="139" y="224" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--muted)">Khớp đề bài khi k = 12 ÷ 4 = 3</text>
        <text x="139" y="248" text-anchor="middle" font-size="11.2" font-weight="900" fill="#10b981">z = 7 × 3 = 21</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">TỔ HỢP TỬ VÀ MẪU TƯƠNG ỨNG</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">x/3 = 2x/6 = y/5 = z/7</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">k = (2x + y − z) / (6 + 5 − 7)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">k = 12 / 4 = 3</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Từ k = 3 suy ra cả 3 ẩn:</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">x = 3×3 = 9; y = 5×3 = 15</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">z = 7 × 3 = 21</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Thử: 2(9) + 15 − 21 = 12 ✓</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: z = 21' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-219a-lbl').textContent = `k = ${kVal} ⇒ z = ${z}`;
      el.querySelector('#v30-219a-info').innerHTML = `<code>k = (2x+y−z)/(6+5−7) = 12/4 = 3</code> ⇒ <code>z = 7 × 3 =</code> <b>21</b>.`;
    }
    sl.addEventListener('input', () => { kVal = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      kVal = [1, 2, 2.5, 3, 3][s] || 3;
      sl.value = String(kVal);
      render();
    };
    render();
  };

  regVar('219-2', 'Quy Đồng Cầu Nối Khối 7 (2:3 & 4:5 → 8:12:15): Khối 8 Góp 150 Quyển Sách', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba khối 6, 7, 8 góp tổng <code>350</code> quyển sách; biết <code>K6 : K7 = 2 : 3</code> và <code>K7 : K8 = 4 : 5</code>. Tính sách Khối 8.',
    '👣 <b>Bước 1/4:</b> Khối 7 đóng vai trò cầu nối xuất hiện ở cả hai tỉ số với số phần khác nhau (<code>3</code> phần và <code>4</code> phần).',
    '🔎 <b>Bước 2/4:</b> Quy đồng số phần Khối 7 về <code>BCNN(3, 4) = 12</code>: nhân tỉ số đầu với <code>4</code> (<code>8 : 12</code>), nhân tỉ số sau với <code>3</code> (<code>12 : 15</code>).',
    '📐 <b>Bước 3/4:</b> Hợp nhất dãy tỉ số liên hoàn <code>a/8 = b/12 = c/15 = 350 / (8 + 12 + 15) = 350 / 35 = 10</code> quyển/phần.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối 8 chiếm <code>15</code> phần ⇒ Số sách Khối 8 quyên góp là <code>15 × 10 =</code> <b>150 quyển</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-219b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📚 Giá trị 1 phần sách k: <b id="v30-219b-lbl" class="readout-mono">10 quyển/phần</b></span>
          <input id="v30-219b-sl" type="range" min="4" max="14" step="2" value="10" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-219b-info"></div>
      </div>
    `;
    let st = 0, unit = 10;
    const svg = el.querySelector('#v30-219b-svg'), sl = el.querySelector('#v30-219b-sl');
    function render() {
      const b6 = 8 * unit, b7 = 12 * unit, b8 = 15 * unit, tot = 35 * unit;
      const hit = unit === 10;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Quy Đồng Cầu Nối BCNN(3, 4) = 12 Phần: Tỉ Lệ 8 : 12 : 15</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="56" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">K6:K7 = 2:3 (×4) | K7:K8 = 4:5 (×3)</text>
        <text x="139" y="78" text-anchor="middle" font-size="10.6" font-weight="900" fill="#7c3aed">Tỉ lệ chung: 8 : 12 : 15 (35 phần)</text>

        <text x="26" y="110" font-size="10.3" font-weight="800" fill="var(--fg)">K6 (8p)</text>
        <rect x="86" y="96" width="68" height="20" rx="4" fill="rgba(14,165,233,0.3)" stroke="#0ea5e9"/>
        <text x="230" y="110" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0ea5e9">${b6}</text>

        <text x="26" y="144" font-size="10.3" font-weight="800" fill="var(--fg)">K7 (12p)</text>
        <rect x="86" y="130" width="102" height="20" rx="4" fill="rgba(124,58,237,0.3)" stroke="#7c3aed"/>
        <text x="230" y="144" text-anchor="middle" font-size="10.4" font-weight="900" fill="#7c3aed">${b7}</text>

        <text x="26" y="178" font-size="10.3" font-weight="800" fill="var(--fg)">K8 (15p)</text>
        <rect x="86" y="164" width="126" height="20" rx="4" fill="rgba(16,185,129,0.34)" stroke="#10b981"/>
        <text x="234" y="178" text-anchor="middle" font-size="10.4" font-weight="900" fill="#10b981">${b8}</text>

        <line x1="30" y1="198" x2="248" y2="198" stroke="var(--border)"/>
        <text x="139" y="220" text-anchor="middle" font-size="10.5" font-weight="800" fill="${hit ? '#10b981' : '#d97706'}">Tổng 35 phần = ${tot} ${hit ? '= 350 ✓' : '≠ 350'}</text>
        <text x="139" y="246" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Khối 8 = 15 × 10 = 150 quyển</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">QUY ĐỒNG CẦU NỐI KHỐI 7</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">a/2 = b/3 ⇒ a/8 = b/12</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">b/4 = c/5 ⇒ b/12 = c/15</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tổng số phần: 8 + 12 + 15 = 35</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">1 phần: 350 ÷ 35 = 10 quyển</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">K6 = 80 | K7 = 120 | K8 = 150</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Kiểm tra: 80:120 = 2:3 ✓</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">120:150 = 4:5 &amp; tổng 350 ✓</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Khối 8: 150 quyển' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-219b-lbl').textContent = `${unit} quyển/phần (Tổng ${tot})`;
      el.querySelector('#v30-219b-info').innerHTML = `Quy đồng <code>8 : 12 : 15</code> (35 phần) ⇒ <code>350 ÷ 35 = 10</code> quyển/phần ⇒ Khối 8 góp <code>15 × 10 =</code> <b>150 quyển</b>.`;
    }
    sl.addEventListener('input', () => { unit = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      unit = [6, 8, 12, 10, 10][s] || 10;
      sl.value = String(unit);
      render();
    };
    render();
  });

  regVar('219-3', 'Bẫy Tổng Mẫu Bằng 0: Hai Nhánh a+b+c ≠ 0 (P₁ = 8) & a+b+c = 0 (P₂ = −1) ⇒ P₁ + P₂ = 7', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>a, b, c ≠ 0</code> thỏa <code>(b+c)/a = (c+a)/b = (a+b)/c</code>. Tính <code>P₁ + P₂</code> của <code>P = (1+a/b)(1+b/c)(1+c/a)</code>.',
    '👣 <b>Bước 1/4:</b> Quy đồng từng nhân tử: <code>P = ((a+b)/b)·((b+c)/c)·((c+a)/a) = (a+b)(b+c)(c+a) / (abc)</code>.',
    '🔎 <b>Bước 2/4:</b> Nhánh 1 (<code>a + b + c ≠ 0</code>): cộng tử và mẫu được tỉ số <code>2(a+b+c)/(a+b+c) = 2</code> ⇒ <code>b+c=2a, c+a=2b, a+b=2c</code> ⇒ <code>P₁ = 8abc/abc = 8</code>.',
    '📐 <b>Bước 3/4:</b> Nhánh 2 (<code>a + b + c = 0</code> — cấm chia cho 0!): thay <code>a+b = −c, b+c = −a, c+a = −b</code> ⇒ <code>P₂ = (−c)(−a)(−b)/(abc) = −1</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cả hai nhánh đều có nghiệm thực hợp lệ (như <code>(1,1,1)</code> và <code>(1,2,−3)</code>) ⇒ <code>P₁ + P₂ = 8 + (−1) =</code> <b>7</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-219c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔀 Chuyển nhánh kiểm chứng: <b id="v30-219c-lbl" class="readout-mono">Cả 2 nhánh (P₁+P₂ = 7)</b></span>
          <button type="button" id="v30-219c-b1" class="btn stepper-btn">Nhánh 1 (≠ 0)</button>
          <button type="button" id="v30-219c-b2" class="btn btn-primary stepper-btn">Nhánh 2 (= 0)</button>
        </div>
        <div class="readout-box readout-mono" id="v30-219c-info"></div>
      </div>
    `;
    let st = 0, br = 0;
    const svg = el.querySelector('#v30-219c-svg');
    function render() {
      const hi1 = br === 1 || st === 2 || st > 3;
      const hi2 = br === 2 || st === 3 || st > 3;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Hai Nhánh Tỉ Số: a+b+c ≠ 0 (P₁=8) &amp; a+b+c = 0 (P₂=−1)</text>
        <rect x="24" y="36" width="228" height="34" rx="8" fill="var(--card)" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="138" y="57" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">(b+c)/a = (c+a)/b = (a+b)/c</text>
        <line x1="96" y1="70" x2="74" y2="90" stroke="var(--border-bright)" stroke-width="1.6"/>
        <line x1="180" y1="70" x2="200" y2="90" stroke="var(--border-bright)" stroke-width="1.6"/>

        <rect x="16" y="90" width="116" height="114" rx="9" fill="${hi1 ? 'rgba(14,165,233,0.16)' : 'var(--card)'}" stroke="${hi1 ? '#0ea5e9' : 'var(--border)'}" stroke-width="${hi1 ? 2.2 : 1.3}"/>
        <text x="74" y="110" text-anchor="middle" font-size="10.3" font-weight="900" fill="#0ea5e9">a + b + c ≠ 0</text>
        <text x="74" y="134" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Tỉ số = 2</text>
        <text x="74" y="158" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">a+b = 2c...</text>
        <text x="74" y="188" text-anchor="middle" font-size="12.2" font-weight="900" fill="#0ea5e9">P₁ = 8</text>

        <rect x="142" y="90" width="118" height="114" rx="9" fill="${hi2 ? 'rgba(225,29,72,0.15)' : 'var(--card)'}" stroke="${hi2 ? '#e11d48' : 'var(--border)'}" stroke-width="${hi2 ? 2.2 : 1.3}"/>
        <text x="201" y="110" text-anchor="middle" font-size="10.3" font-weight="900" fill="#e11d48">a + b + c = 0</text>
        <text x="201" y="134" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Cấm chia 0!</text>
        <text x="201" y="158" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">a+b = −c...</text>
        <text x="201" y="188" text-anchor="middle" font-size="12.2" font-weight="900" fill="#e11d48">P₂ = −1</text>

        <rect x="18" y="216" width="242" height="44" rx="8" fill="var(--card)" stroke="#10b981" stroke-width="1.8"/>
        <text x="139" y="243" text-anchor="middle" font-size="11.2" font-weight="900" fill="#10b981">P₁ + P₂ = 8 + (−1) = 7</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">CẢNH BÁO BẪY CHIA CHO 0</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">P = (a+b)(b+c)(c+a) / (abc)</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">Mẫu thử nhánh 1: (2, 2, 2)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">⇒ Tỉ số = 2, P₁ = 2·2·2 = 8</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="800" fill="#e11d48">Mẫu thử nhánh 2: (1, 2, −3)</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">⇒ Tỉ số = −1, P₂ = (−1)³ = −1</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Quên nhánh tổng = 0 mất 50% điểm!</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Tổng: P₁ + P₂ = 8 − 1 = 7</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: P₁ + P₂ = 7' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-219c-lbl').textContent = br === 1 ? 'Nhánh 1: P₁ = 8' : (br === 2 ? 'Nhánh 2: P₂ = −1' : 'Hợp nhất: P₁ + P₂ = 7');
      el.querySelector('#v30-219c-info').innerHTML = `Nhánh <code>a+b+c ≠ 0</code> cho <code>P₁ = 8</code>; nhánh bẫy <code>a+b+c = 0</code> cho <code>P₂ = −1</code> ⇒ <code>P₁ + P₂ =</code> <b>7</b>.`;
    }
    el.querySelector('#v30-219c-b1').addEventListener('click', () => { br = 1; st = 2; render(); });
    el.querySelector('#v30-219c-b2').addEventListener('click', () => { br = 2; st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      br = [0, 0, 1, 2, 0][s] || 0;
      render();
    };
    render();
  });

  regVar('219-4', 'Tỉ Lệ Nghịch Năng Suất 3 Máy Cày (3h, 4h, 6h) Trên 90 ha: Máy Nhanh Nhất 40 ha', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba máy cày làm riêng mất <code>3h, 4h, 6h</code>. Khi cùng cày chung cánh đồng <code>90 ha</code>, máy nhanh nhất cày được bao nhiêu ha?',
    '👣 <b>Bước 1/4:</b> Trong cùng thời gian làm việc, diện tích cày được <code>(x, y, z)</code> tỉ lệ nghịch với thời gian hoàn thành riêng: <code>3x = 4y = 6z</code>.',
    '🔎 <b>Bước 2/4:</b> Chia cả 3 tích cho <code>BCNN(3, 4, 6) = 12</code> để đưa về dãy tỉ số thuận: <code>x/4 = y/3 = z/2</code>.',
    '📐 <b>Bước 3/4:</b> Áp dụng dãy tỉ số bằng nhau với tổng <code>x + y + z = 90</code>: <code>k = 90 / (4 + 3 + 2) = 90 / 9 = 10</code> (ha/phần).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Máy nhanh nhất là máy mất <code>3h</code> (ứng với <code>4</code> phần) ⇒ Diện tích cày được là <code>x = 4 × 10 =</code> <b>40 ha</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-219d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚜 Tiến độ cày chung cánh đồng: <b id="v30-219d-lbl" class="readout-mono">100% (90 / 90 ha)</b></span>
          <input id="v30-219d-sl" type="range" min="10" max="100" step="10" value="100" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-219d-info"></div>
      </div>
    `;
    let st = 0, pct = 100;
    const svg = el.querySelector('#v30-219d-svg'), sl = el.querySelector('#v30-219d-sl');
    function render() {
      const wFill = 2.24 * pct;
      const a1 = (0.4 * pct).toFixed(0), a2 = (0.3 * pct).toFixed(0), a3 = (0.2 * pct).toFixed(0);
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tỉ Lệ Nghịch Thời Gian 3x = 4y = 6z ⇔ Năng Suất 4 : 3 : 2</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <rect x="27" y="46" width="224" height="140" rx="6" fill="var(--card-alt)" stroke="var(--border-bright)"/>
        <rect x="27" y="46" width="${wFill}" height="62" fill="rgba(16,185,129,0.28)"/>
        <rect x="27" y="108" width="${wFill}" height="46" fill="rgba(14,165,233,0.24)"/>
        <rect x="27" y="154" width="${wFill}" height="32" fill="rgba(124,58,237,0.24)"/>
        <line x1="27" y1="108" x2="251" y2="108" stroke="var(--border-bright)"/>
        <line x1="27" y1="154" x2="251" y2="154" stroke="var(--border-bright)"/>
        <text x="139" y="81" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Máy 1 (3h): 4 phần = ${a1} ha</text>
        <text x="139" y="135" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Máy 2 (4h): 3 phần = ${a2} ha</text>
        <text x="139" y="174" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">Máy 3 (6h): 2 phần = ${a3} ha</text>
        <text x="139" y="214" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">Chia BCNN(3,4,6)=12 ⇒ x/4=y/3=z/2</text>
        <text x="139" y="244" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Máy nhanh nhất (3h) = 40 ha</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">CHUYỂN NGHỊCH SANG THUẬN</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Cùng thời gian: 3x = 4y = 6z</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0ea5e9">⇔ x/4 = y/3 = z/2 (tổng 9 phần)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">k = 90 / (4 + 3 + 2) = 10 ha</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Thời gian ít nhất ⇔ Nhanh nhất</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Máy 1 (3 giờ): 4 × 10 = 40 ha</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">Máy 2: 30 ha | Máy 3: 20 ha</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Tổng: 40 + 30 + 20 = 90 ha ✓</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 40 ha' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-219d-lbl').textContent = `${pct}% (${(0.9 * pct).toFixed(0)} / 90 ha)`;
      el.querySelector('#v30-219d-info').innerHTML = `<code>3x = 4y = 6z ⇒ x/4 = y/3 = z/2 = 90/9 = 10</code> ⇒ Máy cày nhanh nhất (mất 3h) đạt <b>40 ha</b>.`;
    }
    sl.addEventListener('input', () => { pct = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      pct = [30, 50, 70, 90, 100][s] || 100;
      sl.value = String(pct);
      render();
    };
    render();
  });

  // ==========================================================================
  // 220-1..4: BẤT ĐẲNG THỨC TAM GIÁC, GẤP ĐÔI TRUNG TUYẾN & ĐỐI XỨNG HERON
  // ==========================================================================
  ECAP.g7_tri_ineq_congruence = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đếm số tam giác không bằng nhau có 3 cạnh nguyên dương <code>a ≤ b ≤ c</code> và chu vi <code>a + b + c = 15</code>.',
    '👣 <b>Bước 1/4:</b> Chặn trên cạnh lớn nhất <code>c</code> bằng BĐT tam giác: <code>c &lt; a + b = 15 − c ⇒ 2c &lt; 15 ⇒ c ≤ 7</code>.',
    '🔎 <b>Bước 2/4:</b> Chặn dưới cạnh lớn nhất: <code>15 = a + b + c ≤ 3c ⇒ c ≥ 5</code>. Vậy <code>c</code> chỉ nhận 3 giá trị <code>c ∈ {5, 6, 7}</code>!',
    '📐 <b>Bước 3/4:</b> Duyệt theo <code>c</code>: Với <code>c = 7</code> (<code>a+b=8</code>) có 4 bộ <code>(1,7,7),(2,6,7),(3,5,7),(4,4,7)</code>; với <code>c = 6</code> có 2 bộ <code>(3,6,6),(4,5,6)</code>; với <code>c = 5</code> có 1 bộ <code>(5,5,5)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Không bỏ sót và không trùng lặp: tổng cộng có <code>4 + 2 + 1 =</code> <b>7 tam giác nguyên</b>!'
  ];

  REG.g7_tri_ineq_congruence = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-220a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Duyệt 7 tam giác nguyên (P=15): <b id="v30-220a-lbl" class="readout-mono">#6: (4, 5, 6)</b></span>
          <input id="v30-220a-sl" type="range" min="0" max="6" step="1" value="5" class="ctrl-slider" style="max-width:175px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-220a-info"></div>
      </div>
    `;
    const tris = [
      [1, 7, 7, 'Cân đỉnh nhọn'],
      [2, 6, 7, 'Tam giác thường'],
      [3, 5, 7, 'Tam giác tù (120°)'],
      [4, 4, 7, 'Tam giác cân đáy 7'],
      [3, 6, 6, 'Tam giác cân'],
      [4, 5, 6, 'Tam giác nhọn'],
      [5, 5, 5, 'Tam giác đều']
    ];
    let st = 0, idx = 5;
    const svg = el.querySelector('#v30-220a-svg'), sl = el.querySelector('#v30-220a-sl');
    function render() {
      const [a, b, c, kind] = tris[idx];
      const sc = 18.5;
      const x1 = 139 - (c * sc) / 2, y1 = 184;
      const x2 = 139 + (c * sc) / 2, y2 = 184;
      const cosA = (b * b + c * c - a * a) / (2 * b * c);
      const sinA = Math.sqrt(Math.max(0.01, 1 - cosA * cosA));
      const x3 = x1 + b * sc * cosA;
      const y3 = Math.max(66, y1 - b * sc * sinA);

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tam Giác Nguyên Chu Vi 15: Chặn 5 ≤ c ≤ 7 ⇒ 7 Tam Giác</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="54" text-anchor="middle" font-size="10.6" font-weight="900" fill="#7c3aed">Mẫu #${idx + 1}/7: (${a}, ${b}, ${c}) — ${kind}</text>
        <polygon points="${x1.toFixed(1)},${y1} ${x2.toFixed(1)},${y2} ${x3.toFixed(1)},${y3.toFixed(1)}"
          fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="${x1.toFixed(1)}" cy="${y1}" r="4" fill="#0ea5e9"/>
        <circle cx="${x2.toFixed(1)}" cy="${y2}" r="4" fill="#0ea5e9"/>
        <circle cx="${x3.toFixed(1)}" cy="${y3.toFixed(1)}" r="4" fill="#d97706"/>
        <text x="139" y="212" text-anchor="middle" font-size="10.5" font-weight="800" fill="#10b981">BĐT: ${a} + ${b} = ${a + b} &gt; ${c} ✓ (P = 15)</text>
        <text x="139" y="244" text-anchor="middle" font-size="10.4" font-weight="800" fill="var(--fg)">c=7 (4) + c=6 (2) + c=5 (1) = 7</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">CHẶN CẠNH LỚN NHẤT c</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">c &lt; a + b = 15 − c ⇒ c ≤ 7</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">3c ≥ a + b + c = 15 ⇒ c ≥ 5</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">• c=7: (1,7,7)(2,6,7)(3,5,7)(4,4,7)</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">• c=6: (3,6,6), (4,5,6)</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">• c=5: (5,5,5) — đều duy nhất</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Đã sắp a ≤ b ≤ c tránh trùng</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Tổng số bộ: 4 + 2 + 1 = 7</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 7 tam giác' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-220a-lbl').textContent = `#${idx + 1}: (${a}, ${b}, ${c})`;
      el.querySelector('#v30-220a-info').innerHTML = `Cạnh lớn nhất <code>c ∈ {5, 6, 7}</code> sinh ra đúng <code>4 + 2 + 1 =</code> <b>7 tam giác nguyên</b> không bằng nhau.`;
    }
    sl.addEventListener('input', () => { idx = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [6, 0, 4, 5, 5][s] || 5;
      sl.value = String(idx);
      render();
    };
    render();
  };

  regVar('220-2', 'Kỹ Thuật Gấp Đôi Trung Tuyến AM (AB=6, AC=10): AD = 2·AM ⇒ AM = 6 cm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>△ABC</code> nhọn tại <code>A</code> có <code>AB = 6</code> cm, <code>AC = 10</code> cm, trung tuyến <code>AM</code> chia hết cho <code>3</code>. Tìm <code>AM</code>.',
    '👣 <b>Bước 1/4:</b> Kẻ đường phụ gấp đôi trung tuyến: Trên tia đối của tia <code>MA</code> lấy điểm <code>D</code> sao cho <code>MD = MA</code> (tức <code>AD = 2·AM</code>).',
    '🔎 <b>Bước 2/4:</b> Xét <code>△MAB</code> và <code>△MDC</code> có <code>MB = MC</code>, <code>∠AMB = ∠DMC</code>, <code>MA = MD</code> ⇒ <code>△MAB = △MDC</code> (c.g.c) ⇒ <code>CD = AB = 6</code> cm.',
    '📐 <b>Bước 3/4:</b> Áp dụng BĐT tam giác trên <code>△ACD</code>: <code>AC − CD &lt; AD &lt; AC + CD ⇔ 4 &lt; 2·AM &lt; 16 ⇔ 2 &lt; AM &lt; 8</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với cấu hình chuẩn <code>∠BAC &lt; 90°</code> (<code>AM &gt; √34 ≈ 5.83</code>), bội của <code>3</code> thuộc <code>(2, 8)</code> đạt tại <b>AM = 6 cm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-220b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Mở góc ∠BAC khảo sát AM: <b id="v30-220b-lbl" class="readout-mono">∠A = 86° ⇒ AM = 6.0 cm</b></span>
          <input id="v30-220b-sl" type="range" min="56" max="106" step="2" value="86" class="ctrl-slider" style="max-width:180px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-220b-info"></div>
      </div>
    `;
    let st = 0, deg = 86;
    const svg = el.querySelector('#v30-220b-svg'), sl = el.querySelector('#v30-220b-sl');
    function render() {
      const rad = (deg * Math.PI) / 180;
      const ax = 66, ay = 70, cx = 196, cy = 70;
      const bx = ax + 78 * Math.cos(rad), by = ay + 78 * Math.sin(rad);
      const mx = (bx + cx) / 2, my = (by + cy) / 2;
      const dx = 2 * mx - ax, dy = 2 * my - ay;
      const adCm = Math.hypot(dx - ax, dy - ay) / 13;
      const amCm = (adCm / 2).toFixed(2);
      const hit = Math.abs(deg - 86) < 3;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Kẻ Đường Phụ Gấp Đôi Trung Tuyến: MD = MA ⇒ △MAB = △MDC</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="53" text-anchor="middle" font-size="10.3" font-weight="800" fill="var(--fg)">A(trái) — C(phải): AC=10, AB=CD=6</text>
        <polygon points="${ax},${ay} ${bx.toFixed(1)},${by.toFixed(1)} ${cx},${cy}" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="2"/>
        ${st > 0 ? `
          <polygon points="${ax},${ay} ${cx},${cy} ${dx.toFixed(1)},${dy.toFixed(1)}" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2"/>
          <line x1="${ax}" y1="${ay}" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}" stroke="#d97706" stroke-width="2.2"/>
          <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.5" fill="#10b981"/>
        ` : `<line x1="${ax}" y1="${ay}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#d97706" stroke-width="2.2"/>`}
        <circle cx="${ax}" cy="${ay}" r="4.5" fill="#0ea5e9"/>
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.5" fill="#0ea5e9"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0ea5e9"/>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.5" fill="#d97706"/>
        <text x="139" y="182" text-anchor="middle" font-size="10.3" font-weight="800" fill="#7c3aed">MD = MA ⇒ CD = AB = 6 cm</text>
        <text x="139" y="210" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">△ACD: 10 − 6 &lt; 2·AM &lt; 10 + 6</text>
        <text x="139" y="242" text-anchor="middle" font-size="10.6" font-weight="900" fill="${hit ? '#10b981' : '#d97706'}">∠A = ${deg}° ⇒ AM ≈ ${amCm} cm</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">GẤP ĐÔI TRUNG TUYẾN AM</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">Lấy D trên tia đối MA: MD = MA</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">△MAB = △MDC (c.g.c) ⇒ CD = 6</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">BĐT △ACD: 4 &lt; AD &lt; 16</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">⇒ 2 &lt; AM &lt; 8 (vì AD = 2·AM)</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">Với ∠A nhọn: AM &gt; √34 ≈ 5.83</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Số nguyên chia hết cho 3 là 6</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Kiểm tra: △ACD có cạnh (10,6,12)</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: AM = 6 cm' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-220b-lbl').textContent = `∠A = ${deg}° ⇒ AM ≈ ${amCm} cm`;
      el.querySelector('#v30-220b-info').innerHTML = `Gấp đôi trung tuyến <code>AD = 2·AM</code> đưa hai cạnh <code>6, 10</code> về cùng <code>△ACD</code> ⇒ <code>2 &lt; AM &lt; 8</code> ⇒ <b>AM = 6 cm</b>.`;
    }
    sl.addEventListener('input', () => { deg = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      deg = [70, 64, 96, 86, 86][s] || 86;
      sl.value = String(deg);
      render();
    };
    render();
  });

  regVar('220-3', 'Bài Toán Dòng Sông Heron (AA\'=3, BB\'=6, A\'B\'=12): Đối Xứng Gương Min(MA + MB) = 15 km', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai trạm <code>A, B</code> cùng phía bờ sông <code>d</code> có <code>AA\' = 3</code> km, <code>BB\' = 6</code> km, <code>A\'B\' = 12</code> km. Tìm <code>Min(MA + MB)</code>.',
    '👣 <b>Bước 1/4:</b> Phép đối xứng trục: Lấy <code>A₁</code> đối xứng với <code>A</code> qua bờ sông <code>d</code> ⇒ <code>d</code> là trung trực của <code>AA₁</code> nên <code>MA = MA₁</code> với mọi <code>M ∈ d</code>.',
    '🔎 <b>Bước 2/4:</b> Chuyển đường gấp khúc thành đường thẳng: <code>MA + MB = MA₁ + MB ≥ A₁B</code> (dấu bằng khi <code>M = A₁B ∩ d</code>).',
    '📐 <b>Bước 3/4:</b> Dựng tam giác vuông <code>△A₁HB</code> (<code>A₁H ⊥ BB\'</code>): có <code>A₁H = A\'B\' = 12</code> km và <code>BH = BB\' + AA\' = 6 + 3 = 9</code> km.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Theo định lý Pythagore: <code>A₁B = √(12² + 9²) = √225 =</code> <b>15 km</b> (đạt tại <code>A\'M = 4</code> km)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-220c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚰 Trượt trạm bơm M dọc bờ sông: <b id="v30-220c-lbl" class="readout-mono">x = 4 km ⇒ 15.00 km</b></span>
          <input id="v30-220c-sl" type="range" min="0" max="12" step="0.5" value="4" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-220c-info"></div>
      </div>
    `;
    let st = 0, xm = 4;
    const svg = el.querySelector('#v30-220c-svg'), sl = el.querySelector('#v30-220c-sl');
    function render() {
      const sc = 13.5, x0 = 48, yr = 142;
      const ax = x0, ay = yr - 3 * sc;
      const bx = x0 + 12 * sc, by = yr - 6 * sc;
      const a1x = x0, a1y = yr + 3 * sc;
      const hx = bx, hy = a1y;
      const mx = x0 + xm * sc, my = yr;
      const dist = Math.hypot(xm, 3) + Math.hypot(12 - xm, 6);
      const opt = Math.abs(xm - 4) < 0.01;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Đối Xứng Gương Bờ Sông Heron: Min(MA + MB) = 15 km</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <line x1="28" y1="${yr}" x2="250" y2="${yr}" stroke="#0ea5e9" stroke-width="2.4"/>
        <line x1="${ax}" y1="${ay}" x2="${ax}" y2="${a1y}" stroke="var(--border-bright)" stroke-dasharray="3 2"/>
        <line x1="${bx}" y1="${by}" x2="${hx}" y2="${hy}" stroke="var(--border-bright)" stroke-dasharray="3 2"/>
        <line x1="${a1x}" y1="${a1y}" x2="${hx}" y2="${hy}" stroke="var(--border-bright)" stroke-dasharray="3 2"/>
        ${st > 1 ? `<line x1="${a1x}" y1="${a1y}" x2="${bx}" y2="${by}" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2"/>` : ''}
        <line x1="${ax}" y1="${ay}" x2="${mx}" y2="${my}" stroke="#d97706" stroke-width="2.2"/>
        <line x1="${mx}" y1="${my}" x2="${bx}" y2="${by}" stroke="#d97706" stroke-width="2.2"/>
        <circle cx="${ax}" cy="${ay}" r="4.5" fill="#7c3aed"/>
        <circle cx="${bx}" cy="${by}" r="4.5" fill="#7c3aed"/>
        <circle cx="${a1x}" cy="${a1y}" r="4.5" fill="#10b981"/>
        <circle cx="${mx}" cy="${my}" r="5.5" fill="${opt ? '#10b981' : '#e11d48'}"/>
        <text x="76" y="92" text-anchor="middle" font-size="10" font-weight="900" fill="#7c3aed">A (3km)</text>
        <text x="196" y="54" text-anchor="middle" font-size="10" font-weight="900" fill="#7c3aed">B (6km)</text>
        <text x="139" y="134" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0ea5e9">Sông d — M tại x = ${xm} km</text>
        <text x="139" y="206" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">A₁H = 12 km | BH = 6 + 3 = 9 km</text>
        <text x="139" y="242" text-anchor="middle" font-size="10.6" font-weight="900" fill="${opt ? '#10b981' : '#d97706'}">MA + MB = ${dist.toFixed(2)} km</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">PHÉP ĐỐI XỨNG TRỤC HERON</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">Lấy A₁ đối xứng A qua bờ sông d</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">⇒ MA = MA₁ với mọi điểm M ∈ d</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">MA + MB = MA₁ + MB ≥ A₁B</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="800" fill="#10b981">Dấu &quot;=&quot; khi A₁, M, B thẳng hàng</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">△A₁HB vuông: 12² + 9² = 225</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">A₁B = √225 = 15 km (x = 4 km)</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Bộ ba Pythagore 9 – 12 – 15</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 || opt ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Min(MA + MB) = 15 km' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-220c-lbl').textContent = `x = ${xm} km ⇒ ${dist.toFixed(2)} km`;
      el.querySelector('#v30-220c-info').innerHTML = `Đối xứng <code>A → A₁</code> qua sông <code>d</code>: <code>Min(MA+MB) = A₁B = √(12² + (6+3)²) =</code> <b>15 km</b>.`;
    }
    sl.addEventListener('input', () => { xm = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xm = [8, 6, 2, 4, 4][s] || 4;
      sl.value = String(xm);
      render();
    };
    render();
  });

  regVar('220-4', 'Tam Giác Vuông Cân Chiếu Lên Đường Thẳng Ngoài d (BH=5, CK=12): △BHA = △AKC ⇒ HK = 17 cm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> <code>△ABC</code> vuông cân tại <code>A</code>; đường thẳng <code>d</code> qua <code>A</code> nằm ngoài tam giác; hạ <code>BH ⊥ d, CK ⊥ d</code> với <code>BH = 5, CK = 12</code>. Tính <code>HK</code>.',
    '👣 <b>Bước 1/4:</b> Truy góc phụ nhau tại đỉnh <code>A</code>: vì <code>∠BAH + 90° + ∠CAK = 180°</code> nên <code>∠BAH + ∠CAK = 90°</code>.',
    '🔎 <b>Bước 2/4:</b> Trong <code>△BHA</code> vuông tại <code>H</code> có <code>∠BAH + ∠ABH = 90°</code> ⇒ <code>∠ABH = ∠CAK</code> (cùng phụ với <code>∠BAH</code>).',
    '📐 <b>Bước 3/4:</b> Hai tam giác vuông <code>△BHA</code> và <code>△AKC</code> có cạnh huyền <code>AB = AC</code> và <code>∠ABH = ∠CAK</code> ⇒ <code>△BHA = △AKC</code> (ch-gn).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Suy ra <code>HA = CK = 12</code> cm và <code>AK = BH = 5</code> cm; vì <code>A</code> nằm giữa <code>H, K</code> nên <code>HK = 12 + 5 =</code> <b>17 cm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-220d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Góc xoay đường thẳng d quanh A: <b id="v30-220d-lbl" class="readout-mono">BH=5, CK=12 ⇒ HK=17</b></span>
          <input id="v30-220d-sl" type="range" min="15" max="70" step="1" value="23" class="ctrl-slider" style="max-width:165px"/>
          <button type="button" id="v30-220d-std" class="btn btn-primary stepper-btn">⚡ Khóa (5; 12)</button>
        </div>
        <div class="readout-box readout-mono" id="v30-220d-info"></div>
      </div>
    `;
    let st = 0, ang = 22.62;
    const svg = el.querySelector('#v30-220d-svg'), sl = el.querySelector('#v30-220d-sl');
    function render() {
      const rad = (ang * Math.PI) / 180;
      const bh = 13 * Math.sin(rad), ck = 13 * Math.cos(rad);
      const hk = bh + ck;
      const sc = 9.2, yd = 184;
      const hx = 139 - (hk * sc) / 2;
      const ax = hx + ck * sc;
      const kx = ax + bh * sc;
      const by = yd - bh * sc, cy = yd - ck * sc;
      const locked = Math.abs(ang - 22.62) < 0.8;

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tam Giác Vuông Cân Chiếu Lên d: △BHA = △AKC ⇒ HK = 17</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="53" text-anchor="middle" font-size="10.1" font-weight="800" fill="#7c3aed">△BHA (lam) = △AKC (lục) — AB = AC</text>
        <polygon points="${hx.toFixed(1)},${yd} ${ax.toFixed(1)},${yd} ${hx.toFixed(1)},${by.toFixed(1)}" fill="rgba(14,165,233,0.2)" stroke="#0ea5e9" stroke-width="2"/>
        <polygon points="${ax.toFixed(1)},${yd} ${kx.toFixed(1)},${yd} ${kx.toFixed(1)},${cy.toFixed(1)}" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/>
        <polygon points="${ax.toFixed(1)},${yd} ${hx.toFixed(1)},${by.toFixed(1)} ${kx.toFixed(1)},${cy.toFixed(1)}" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 2"/>
        <line x1="28" y1="${yd}" x2="250" y2="${yd}" stroke="var(--fg)" stroke-width="1.8"/>
        <circle cx="${hx.toFixed(1)}" cy="${by.toFixed(1)}" r="4" fill="#0ea5e9"/>
        <circle cx="${kx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="#10b981"/>
        <circle cx="${ax.toFixed(1)}" cy="${yd}" r="4.5" fill="#d97706"/>
        <text x="52" y="205" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0ea5e9">H</text>
        <text x="139" y="205" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">A (90°)</text>
        <text x="226" y="205" text-anchor="middle" font-size="10.4" font-weight="900" fill="#10b981">K</text>
        <text x="139" y="229" text-anchor="middle" font-size="10.3" font-weight="800" fill="var(--fg)">BH = ${bh.toFixed(1)} cm | CK = ${ck.toFixed(1)} cm</text>
        <text x="139" y="251" text-anchor="middle" font-size="10.8" font-weight="900" fill="${locked ? '#10b981' : '#d97706'}">HK = HA + AK = ${hk.toFixed(1)} cm</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">CHỨNG MINH △BHA = △AKC</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">∠BAH + ∠CAK = 180° − 90° = 90°</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">Mà ∠BAH + ∠ABH = 90° (vuông H)</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">⇒ ∠ABH = ∠CAK &amp; AB = AC</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">⇒ △BHA = △AKC (ch – gn)</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">HA = CK = 12 cm; AK = BH = 5 cm</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">d nằm ngoài △ABC ⇒ A giữa H, K</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">HK = HA + AK = 12 + 5 = 17</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: HK = 17 cm' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-220d-lbl').textContent = `BH=${bh.toFixed(1)}, CK=${ck.toFixed(1)} ⇒ HK=${hk.toFixed(1)}`;
      el.querySelector('#v30-220d-info').innerHTML = `<code>△BHA = △AKC</code> (cạnh huyền – góc nhọn) ⇒ <code>HK = HA + AK = CK + BH = 12 + 5 =</code> <b>17 cm</b>.`;
    }
    sl.addEventListener('input', () => { ang = +sl.value; if (st === 0) st = 2; render(); });
    el.querySelector('#v30-220d-std').addEventListener('click', () => { ang = 22.62; sl.value = '23'; st = 4; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      ang = [22.62, 35, 50, 22.62, 22.62][s] || 22.62;
      sl.value = String(Math.round(ang));
      render();
    };
    render();
  });

  // ==========================================================================
  // 221-1..4: XÁC SUẤT PHẦN BÙ, SƠ ĐỒ CÂY, PASCAL–FERMAT & ĐƯỜNG KÍNH BÁT GIÁC
  // ==========================================================================
  ECAP.g7_prob_comp_game = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tung một đồng xu cân đối <code>4</code> lần liên tiếp. Tính xác suất xuất hiện <b>ít nhất 1 Ngửa và ít nhất 1 Sấp</b>.',
    '👣 <b>Bước 1/4:</b> Không gian mẫu gồm <code>|Ω| = 2⁴ = 16</code> chuỗi kết quả đồng khả năng từ <code>NNNN</code> đến <code>SSSS</code>.',
    '🔎 <b>Bước 2/4:</b> Xét biến cố đối <code>Ē</code>: &quot;Không đồng thời có cả Ngửa và Sấp&quot; ⇔ cả 4 lần tung đều ra cùng một mặt!',
    '📐 <b>Bước 3/4:</b> Tập biến cố đối chỉ có đúng 2 kết quả độc nhất: <code>Ē = {NNNN, SSSS}</code> ⇒ <code>P(Ē) = 2/16 = 1/8</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lấy phần bù: <code>P(E) = 1 − P(Ē) = 1 − 1/8 = 14/16 =</code> <b>7/8</b>!'
  ];

  REG.g7_prob_comp_game = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-221a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪙 Lọc theo số mặt Ngửa k: <b id="v30-221a-lbl" class="readout-mono">Tất cả (14/16 = 7/8)</b></span>
          <input id="v30-221a-sl" type="range" min="-1" max="4" step="1" value="-1" class="ctrl-slider" style="max-width:180px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-221a-info"></div>
      </div>
    `;
    const outs = [];
    for (let m = 0; m < 16; m++) {
      let s = '', cntN = 0;
      for (let b = 3; !(b < 0); b--) {
        const isN = ((m >> b) & 1) === 0;
        s += isN ? 'N' : 'S';
        if (isN) cntN++;
      }
      outs.push({ s, cntN, bad: cntN === 0 || cntN === 4 });
    }
    let st = 0, filt = -1;
    const svg = el.querySelector('#v30-221a-svg'), sl = el.querySelector('#v30-221a-sl');
    function render() {
      let cells = '';
      outs.forEach((o, idx) => {
        const r = Math.floor(idx / 4), c = idx % 4;
        const gx = 22 + c * 59, gy = 38 + r * 38;
        const focus = filt === -1 || o.cntN === filt;
        const fill = o.bad ? 'rgba(225,29,72,0.22)' : 'rgba(16,185,129,0.2)';
        const stroke = o.bad ? '#e11d48' : '#10b981';
        cells += `
          <rect x="${gx}" y="${gy}" width="53" height="32" rx="6"
            fill="${focus ? fill : 'var(--card)'}" stroke="${focus ? stroke : 'var(--border)'}"
            stroke-width="${focus ? 1.8 : 1}" opacity="${focus ? 1 : 0.42}"/>
          <text x="${gx + 26.5}" y="${gy + 20}" text-anchor="middle" font-size="10.6" font-weight="900"
            fill="${o.bad ? '#e11d48' : 'var(--fg)'}">${o.s}</text>
        `;
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Tung Đồng Xu 4 Lần (2⁴ = 16): Phần Bù 1 − 2/16 = 7/8</text>
        ${cells}
        <rect x="18" y="196" width="242" height="66" rx="8" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="218" text-anchor="middle" font-size="10.3" font-weight="800" fill="#e11d48">Phần bù Ē = {NNNN, SSSS} (2 ô đỏ)</text>
        <text x="139" y="246" text-anchor="middle" font-size="11" font-weight="900" fill="#10b981">Hợp lệ: 16 − 2 = 14 ô ⇒ 7/8</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">PHƯƠNG PHÁP PHẦN BÙ</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tổng số kết quả: |Ω| = 2⁴ = 16</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">Phân bố Ngửa: 1+4+6+4+1 = 16</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="#e11d48">Biến cố đối Ē: toàn N hoặc toàn S</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">|Ē| = 1 + 1 = 2 ⇒ P(Ē) = 1/8</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">P(E) = 1 − 1/8 = 7/8 (0.875)</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Cộng trực tiếp: (4 + 6 + 4)/16</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tỉ số 14/16 = 7/8 (khớp tuyệt đối!)</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 7/8' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-221a-lbl').textContent = filt === -1 ? 'Tất cả (14/16 = 7/8)' : `k = ${filt} mặt Ngửa`;
      el.querySelector('#v30-221a-info').innerHTML = `Loại 2 chuỗi đồng nhất <code>NNNN, SSSS</code> khỏi <code>16</code> chuỗi ⇒ <code>P = 1 − 2/16 =</code> <b>7/8</b>.`;
    }
    sl.addEventListener('input', () => { filt = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      filt = [-1, -1, 4, 0, -1][s];
      sl.value = String(filt);
      render();
    };
    render();
  };

  regVar('221-2', 'Sơ Đồ Cây 2 Tầng Xúc Xắc & Hai Túi Bi: P(Đỏ) = (1/3)(3/4) + (2/3)(1/4) = 5/12', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xúc xắc ra <code>{1,2}</code> bốc Túi A (<code>3Đ, 1X</code>); ra <code>{3,4,5,6}</code> bốc Túi B (<code>1Đ, 3X</code>). Tính xác suất bốc được bi Đỏ.',
    '👣 <b>Bước 1/4:</b> Xác suất chọn từng túi: <code>P(A) = 2/6 = 1/3</code> và <code>P(B) = 4/6 = 2/3</code> (lưu ý hai túi không đồng khả năng 1/2!).',
    '🔎 <b>Bước 2/4:</b> Nhánh qua Túi A: <code>P(A ∩ Đỏ) = (1/3) × (3/4) = 3/12</code> (ứng với <code>6</code> ô Đỏ trên bảng diện tích <code>6 × 4 = 24</code> ô).',
    '📐 <b>Bước 3/4:</b> Nhánh qua Túi B: <code>P(B ∩ Đỏ) = (2/3) × (1/4) = 2/12</code> (ứng với <code>4</code> ô Đỏ trên bảng <code>24</code> ô đồng khả năng).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai nhánh xung khắc: <code>P(Đỏ) = 3/12 + 2/12 =</code> <b>5/12</b> (<code>10/24 = 5/12</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-221b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎲 Chọn mặt xúc xắc (0 = Toàn bộ 6 mặt): <b id="v30-221b-lbl" class="readout-mono">Toàn bộ ⇒ 10/24 = 5/12</b></span>
          <input id="v30-221b-sl" type="range" min="0" max="6" step="1" value="0" class="ctrl-slider" style="max-width:170px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-221b-info"></div>
      </div>
    `;
    let st = 0, face = 0;
    const svg = el.querySelector('#v30-221b-svg'), sl = el.querySelector('#v30-221b-sl');
    function render() {
      let rows = '';
      for (let r = 0; r < 6; r++) {
        const isA = r < 2;
        const gy = 38 + r * 26;
        const actRow = face === 0 || face === r + 1;
        rows += `<text x="39" y="${gy + 15}" text-anchor="middle" font-size="9.8" font-weight="900" fill="${isA ? '#d97706' : '#0ea5e9'}">${r + 1}(${isA ? 'A' : 'B'})</text>`;
        for (let c = 0; c < 4; c++) {
          const isRed = isA ? c < 3 : c < 1;
          const gx = 66 + c * 46;
          rows += `
            <rect x="${gx}" y="${gy}" width="40" height="21" rx="4"
              fill="${isRed ? 'rgba(225,29,72,0.25)' : 'rgba(14,165,233,0.18)'}"
              stroke="${isRed ? '#e11d48' : '#0ea5e9'}" stroke-width="${actRow ? 1.6 : 0.8}"
              opacity="${actRow ? 1 : 0.35}"/>
            <text x="${gx + 20}" y="${gy + 15}" text-anchor="middle" font-size="9.8" font-weight="900"
              fill="${isRed ? '#e11d48' : '#0ea5e9'}">${isRed ? 'Đ' : 'X'}</text>
          `;
        }
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Mô Hình 6 × 4 = 24 Ô Đồng Khả Năng: 10/24 = 5/12 Bi Đỏ</text>
        <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card)" stroke="var(--border)"/>
        ${rows}
        <text x="139" y="218" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Túi A (hàng 1,2): 6 Đỏ | Túi B: 4 Đỏ</text>
        <text x="139" y="246" text-anchor="middle" font-size="10.8" font-weight="900" fill="#10b981">Tổng ô Đỏ: 10 / 24 = 5 / 12</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">CÔNG THỨC CÂY XÁC SUẤT</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="#d97706">P(Túi A) = 2/6 = 1/3; P(Đ|A) = 3/4</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">⇒ Nhánh A = (1/3)·(3/4) = 3/12</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">P(Túi B) = 4/6 = 2/3; P(Đ|B) = 1/4</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">⇒ Nhánh B = (2/3)·(1/4) = 2/12</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">P(Đỏ) = 3/12 + 2/12 = 5/12</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Tránh bẫy lấy trung bình (3/4+1/4)/2</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">vì Túi B có trọng số gấp đôi Túi A!</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 5/12' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-221b-lbl').textContent = face === 0 ? 'Toàn bộ ⇒ 10/24 = 5/12' : `Mặt ${face} chấm (${face < 3 ? 'Túi A: 3/4' : 'Túi B: 1/4'})`;
      el.querySelector('#v30-221b-info').innerHTML = `Nhánh A góp <code>3/12</code> + Nhánh B góp <code>2/12</code> ⇒ Xác suất bốc được bi Đỏ là <b>5/12</b>.`;
    }
    sl.addEventListener('input', () => { face = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      face = [0, 1, 2, 4, 0][s] || 0;
      sl.value = String(face);
      render();
    };
    render();
  });

  regVar('221-3', 'Bài Toán Chia Thưởng Pascal – Fermat (An 2–1 Bình, Chạm 3 Nhận 64 Xu): An Nhận 48 Xu', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đấu chạm <code>3</code> thắng nhận <code>64</code> xu vàng; giải dừng khi <code>An dẫn 2–1 Bình</code>. Chia thưởng công bằng cho An?',
    '👣 <b>Bước 1/4:</b> An chỉ cần thắng <b>1 ván nữa</b>, còn Bình buộc phải thắng <b>2 ván liên tiếp</b> (ván 4 và ván 5) mới lật ngược thế cờ.',
    '🔎 <b>Bước 2/4:</b> Ý tưởng Fermat (1654): Giả sử đấu tiếp đủ 2 ván nữa sẽ sinh <code>2² = 4</code> kịch bản đồng khả năng <code>(AA, AB, BA, BB)</code>.',
    '📐 <b>Bước 3/4:</b> Trong 4 kịch bản đồng khả năng (mỗi kịch bản ứng <code>64 ÷ 4 = 16</code> xu), An thắng chung cuộc ở <code>3</code> kịch bản <code>{AA, AB, BA}</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xác suất thắng của An là <code>3/4</code> (Bình <code>1/4</code>) ⇒ An nhận <code>(3/4) × 64 =</code> <b>48 xu vàng</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-221c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>👑 Khảo sát 4 kịch bản Fermat (Ván 4–5): <b id="v30-221c-lbl" class="readout-mono">Tổng hợp 3/4 ⇒ 48 xu</b></span>
          <input id="v30-221c-sl" type="range" min="0" max="4" step="1" value="0" class="ctrl-slider" style="max-width:170px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-221c-info"></div>
      </div>
    `;
    const cases = [
      { code: 'A – A', win: 'An thắng (+16)', an: true, x: 20, y: 82 },
      { code: 'A – B', win: 'An thắng (+16)', an: true, x: 142, y: 82 },
      { code: 'B – A', win: 'An thắng (+16)', an: true, x: 20, y: 140 },
      { code: 'B – B', win: 'Bình thắng (+16)', an: false, x: 142, y: 140 }
    ];
    let st = 0, sel = 0;
    const svg = el.querySelector('#v30-221c-svg'), sl = el.querySelector('#v30-221c-sl');
    function render() {
      let cards = '';
      cases.forEach((c, i) => {
        const hi = sel === 0 || sel === i + 1;
        cards += `
          <rect x="${c.x}" y="${c.y}" width="114" height="48" rx="8"
            fill="${c.an ? 'rgba(16,185,129,0.2)' : 'rgba(217,119,6,0.2)'}"
            stroke="${c.an ? '#10b981' : '#d97706'}" stroke-width="${hi ? 2.2 : 1}" opacity="${hi ? 1 : 0.4}"/>
          <text x="${c.x + 57}" y="${c.y + 19}" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Ván 4-5: ${c.code}</text>
          <text x="${c.x + 57}" y="${c.y + 40}" text-anchor="middle" font-size="10.2" font-weight="900" fill="${c.an ? '#10b981' : '#d97706'}">${c.win}</text>
        `;
      });
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Chia Thưởng Pascal – Fermat (1654): An 2–1 Bình ⇒ 48 Xu</text>
        <rect x="20" y="38" width="236" height="34" rx="8" fill="var(--card)" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="138" y="59" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">Tỉ số dừng: An 2 – 1 Bình (64 xu)</text>
        ${cards}
        <rect x="20" y="202" width="177" height="22" rx="4" fill="rgba(16,185,129,0.3)" stroke="#10b981"/>
        <rect x="197" y="202" width="59" height="22" rx="4" fill="rgba(217,119,6,0.3)" stroke="#d97706"/>
        <text x="138" y="246" text-anchor="middle" font-size="10.8" font-weight="900" fill="#10b981">An: 48 xu (75%) | Bình: 16 xu (25%)</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">KỲ VỌNG PASCAL &amp; BẢNG FERMAT</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.6" font-weight="800" fill="var(--fg)">Cần tối đa 2 ván để phân thắng bại</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">• Ván 4 An thắng ngay: P = 1/2</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">• Ván 4 Bình, Ván 5 An: P = 1/4</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">⇒ P(An chung cuộc) = 1/2 + 1/4 = 3/4</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.6" font-weight="800" fill="#e11d48">Sai lầm phổ biến: chia 2:1 theo tỉ số!</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Chia đúng theo tương lai còn lại:</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">An = (3/4) × 64 = 48 xu vàng</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 48 xu vàng' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-221c-lbl').textContent = sel === 0 ? 'Tổng hợp 3/4 ⇒ 48 xu' : `Kịch bản #${sel}: ${cases[sel - 1].code}`;
      el.querySelector('#v30-221c-info').innerHTML = `An thắng ở <code>3/4</code> kịch bản đồng khả năng <code>(AA, AB, BA)</code> ⇒ Nhận <code>3/4 × 64 =</code> <b>48 xu vàng</b>.`;
    }
    sl.addEventListener('input', () => { sel = +sl.value; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sel = [0, 1, 3, 4, 0][s] || 0;
      sl.value = String(sel);
      render();
    };
    render();
  });

  regVar('221-4', 'Chọn 3 Đỉnh Bát Giác Đều Nội Tiếp Tạo Tam Giác Vuông: 24 / 56 = 3/7', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chọn ngẫu nhiên <code>3</code> đỉnh từ <code>8</code> đỉnh của bát giác đều nội tiếp đường tròn. Tính xác suất tạo thành <b>tam giác vuông</b>.',
    '👣 <b>Bước 1/4:</b> Không gian mẫu: số cách chọn 3 đỉnh bất kỳ từ 8 đỉnh là <code>|Ω| = C(8, 3) = (8 × 7 × 6) / 6 = 56</code> tam giác.',
    '🔎 <b>Bước 2/4:</b> Tính chất hình học: Tam giác nội tiếp đường tròn là tam giác vuông khi và chỉ khi <b>cạnh huyền là đường kính</b> của đường tròn!',
    '📐 <b>Bước 3/4:</b> Bát giác đều có đúng <code>8 ÷ 2 = 4</code> đường kính đối tâm; ứng với mỗi đường kính, chọn thêm <code>1</code> trong <code>6</code> đỉnh còn lại cho <code>6</code> góc vuông.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có <code>4 × 6 = 24</code> tam giác vuông đôi một phân biệt ⇒ Xác suất <code>P = 24/56 =</code> <b>3/7</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-221d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⭕ Duyệt 24 tam giác vuông trên bát giác: <b id="v30-221d-lbl" class="readout-mono">#1 / 24</b></span>
          <input id="v30-221d-sl" type="range" min="0" max="23" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-221d-info"></div>
      </div>
    `;
    const subs = ['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈'];
    const cx = 138, cy = 132, R = 64, RL = 82;
    const vPts = [], lPts = [];
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 4;
      vPts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
      lPts.push([cx + RL * Math.cos(a), cy + RL * Math.sin(a) + 4]);
    }
    const rightTris = [];
    for (let d = 0; d < 4; d++) {
      const u = d, v = d + 4;
      for (let w = 0; w < 8; w++) {
        if (w !== u && w !== v) rightTris.push([u, v, w, d + 1]);
      }
    }
    let st = 0, idx = 0;
    const svg = el.querySelector('#v30-221d-svg'), sl = el.querySelector('#v30-221d-sl');
    function render() {
      const [u, v, w, dIdx] = rightTris[idx];
      let octPoly = vPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      let dots = '';
      for (let i = 0; i < 8; i++) {
        const isHyp = i === u || i === v;
        const isRight = i === w;
        dots += `
          <circle cx="${vPts[i][0].toFixed(1)}" cy="${vPts[i][1].toFixed(1)}" r="${isRight ? 6 : (isHyp ? 5.5 : 3.8)}"
            fill="${isRight ? '#10b981' : (isHyp ? '#d97706' : 'var(--card)')}" stroke="#0ea5e9" stroke-width="1.5"/>
          <text x="${lPts[i][0].toFixed(1)}" y="${lPts[i][1].toFixed(1)}" text-anchor="middle" font-size="10.2" font-weight="900"
            fill="${isRight ? '#10b981' : (isHyp ? '#d97706' : 'var(--fg)')}">A${subs[i]}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Bát Giác Đều: 4 Đường Kính × 6 Đỉnh Vuông = 24/56 = 3/7</text>
        <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--border-bright)" stroke-dasharray="3 2"/>
        <polygon points="${octPoly}" fill="none" stroke="var(--border)" stroke-width="1.2"/>
        <polygon points="${vPts[u][0].toFixed(1)},${vPts[u][1].toFixed(1)} ${vPts[v][0].toFixed(1)},${vPts[v][1].toFixed(1)} ${vPts[w][0].toFixed(1)},${vPts[w][1].toFixed(1)}"
          fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.2"/>
        <line x1="${vPts[u][0].toFixed(1)}" y1="${vPts[u][1].toFixed(1)}" x2="${vPts[v][0].toFixed(1)}" y2="${vPts[v][1].toFixed(1)}"
          stroke="#d97706" stroke-width="2.5"/>
        ${dots}
        <text x="139" y="249" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">ĐK #${dIdx}: A${subs[u]}A${subs[v]} | Vuông tại A${subs[w]}</text>

        <rect x="272" y="36" width="232" height="226" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="388" y="57" text-anchor="middle" font-size="11.2" font-weight="900" fill="#7c3aed">ĐẾM TAM GIÁC VUÔNG NỘI TIẾP</text>
        <text x="388" y="81" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Tổng số tam giác: C(8, 3) = 56</text>
        <text x="388" y="103" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0ea5e9">Góc nội tiếp 90° ⇔ Chắn đường kính</text>
        <text x="388" y="125" text-anchor="middle" font-size="10.8" font-weight="800" fill="#d97706">Số đường kính đối tâm: 8 ÷ 2 = 4</text>
        <text x="388" y="147" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">Mỗi ĐK chọn đỉnh góc vuông: 6 cách</text>
        <line x1="286" y1="162" x2="490" y2="162" stroke="var(--border)"/>
        <text x="388" y="183" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Số tam giác vuông: 4 × 6 = 24</text>
        <text x="388" y="205" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--muted)">Mỗi △ vuông có duy nhất 1 cạnh huyền</text>
        <text x="388" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="#10b981">P = 24 / 56 = (24 ÷ 8)/(56 ÷ 8)</text>
        <text x="388" y="251" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số: 3/7' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-221d-lbl').textContent = `#${idx + 1}/24 (△A${subs[u]}A${subs[w]}A${subs[v]})`;
      el.querySelector('#v30-221d-info').innerHTML = `<code>4</code> đường kính × <code>6</code> đỉnh còn lại = <code>24</code> tam giác vuông trên <code>C(8,3) = 56</code> ⇒ <b>3/7</b>.`;
    }
    sl.addEventListener('input', () => { idx = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 1, 7, 14, 20][s] || 0;
      sl.value = String(idx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 222-1..4: MẢNG CỘNG DỒN PREFIX SUM O(1) & SÀNG NGUYÊN TỐ ERATOSTHENES
  // ==========================================================================
  ECAP.g7_prefix_sieve = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho mảng <code>A[1..8] = [4, −2, 7, 1, −5, 6, 3, 2]</code>. Tính tổng hai truy vấn đoạn <code>S₁ = Sum(2..6)</code> và <code>S₂ = Sum(4..8)</code>.',
    '👣 <b>Bước 1/4:</b> Tiền xử lý <code>O(N)</code> xây mảng cộng dồn <code>P[0] = 0</code>, <code>P[i] = P[i−1] + A[i]</code> ⇒ <code>P = [0, 4, 2, 9, 10, 5, 11, 14, 16]</code>.',
    '🔎 <b>Bước 2/4:</b> Công thức hiệu tiền tố <code>O(1)</code>: <code>Sum(L..R) = P[R] − P[L − 1]</code> (lấy tổng tới <code>R</code> trừ phần thừa trước <code>L</code>!).',
    '📐 <b>Bước 3/4:</b> Tính hai truy vấn: <code>S₁ = P[6] − P[1] = 11 − 4 = 7</code>; <code>S₂ = P[8] − P[3] = 16 − 9 = 7</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai kết quả truy vấn: <code>S₁ + S₂ = 7 + 7 =</code> <b>14</b>!'
  ];

  REG.g7_prefix_sieve = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-222a-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>💻 Truy vấn đoạn [L..R]: <b id="v30-222a-lbl" class="readout-mono">[2..6] ⇒ S = 7</b></span>
          <button type="button" id="v30-222a-q1" class="btn btn-primary stepper-btn">Đoạn S₁ [2..6]</button>
          <button type="button" id="v30-222a-q2" class="btn stepper-btn">Đoạn S₂ [4..8]</button>
          <input id="v30-222a-sl" type="range" min="1" max="8" step="1" value="6" class="ctrl-slider" style="max-width:110px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-222a-info"></div>
      </div>
    `;
    const A = [0, 4, -2, 7, 1, -5, 6, 3, 2];
    const P = [0];
    for (let i = 1; i < 9; i++) P.push(P[i - 1] + A[i]);
    let st = 0, L = 2, R = 6;
    const svg = el.querySelector('#v30-222a-svg'), sl = el.querySelector('#v30-222a-sl');
    function render() {
      if (R < L) R = L;
      const ans = P[R] - P[L - 1];
      let cols = '';
      for (let i = 0; i < 9; i++) {
        const gx = 44 + i * 51;
        const inRange = !(i < L) && !(i > R) && i > 0;
        const isPR = i === R;
        const isPL = i === L - 1;
        cols += `
          <text x="${gx + 22}" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">i=${i}</text>
          <rect x="${gx}" y="60" width="44" height="32" rx="6"
            fill="${inRange ? 'rgba(14,165,233,0.22)' : 'var(--card)'}"
            stroke="${inRange ? '#0ea5e9' : 'var(--border)'}" stroke-width="${inRange ? 2 : 1.1}"/>
          <text x="${gx + 22}" y="81" text-anchor="middle" font-size="11.2" font-weight="900" fill="${i === 0 ? 'var(--muted)' : 'var(--fg)'}">${i === 0 ? '—' : A[i]}</text>

          <rect x="${gx}" y="106" width="44" height="34" rx="6"
            fill="${isPR ? 'rgba(16,185,129,0.25)' : (isPL ? 'rgba(225,29,72,0.22)' : 'var(--card)')}"
            stroke="${isPR ? '#10b981' : (isPL ? '#e11d48' : 'var(--border-bright)')}" stroke-width="${isPR || isPL ? 2.4 : 1.2}"/>
          <text x="${gx + 22}" y="128" text-anchor="middle" font-size="11.4" font-weight="900"
            fill="${isPR ? '#10b981' : (isPL ? '#e11d48' : 'var(--fg)')}">${P[i]}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Mảng Cộng Dồn Prefix Sum O(1): Sum(L..R) = P[R] − P[L−1]</text>
        <text x="24" y="81" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0ea5e9">A</text>
        <text x="24" y="128" text-anchor="middle" font-size="10.8" font-weight="900" fill="#7c3aed">P</text>
        ${cols}
        <text x="260" y="170" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0ea5e9">Đang truy vấn [${L}..${R}]: P[${R}] − P[${L - 1}] = ${P[R]} − ${P[L - 1]} = ${ans}</text>

        <rect x="18" y="194" width="484" height="70" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">S₁ = P[6] − P[1] = 11 − 4 = 7  |  S₂ = P[8] − P[3] = 16 − 9 = 7</text>
        <text x="260" y="246" text-anchor="middle" font-size="12.6" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Đáp số chung cuộc: S₁ + S₂ = 7 + 7 = 14' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-222a-lbl').textContent = `[${L}..${R}] ⇒ P[${R}]−P[${L - 1}] = ${ans}`;
      el.querySelector('#v30-222a-info').innerHTML = `<code>P = [0, 4, 2, 9, 10, 5, 11, 14, 16]</code> • <code>S₁ = 11 − 4 = 7</code> và <code>S₂ = 16 − 9 = 7</code> ⇒ <code>S₁ + S₂ =</code> <b>14</b>.`;
    }
    el.querySelector('#v30-222a-q1').addEventListener('click', () => { L = 2; R = 6; sl.value = '6'; st = 3; render(); });
    el.querySelector('#v30-222a-q2').addEventListener('click', () => { L = 4; R = 8; sl.value = '8'; st = 3; render(); });
    sl.addEventListener('input', () => { R = +sl.value; if (R < L) L = R; if (st === 0) st = 2; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const pairs = [[1, 8], [1, 4], [2, 6], [4, 8], [2, 6]];
      L = pairs[s][0]; R = pairs[s][1];
      sl.value = String(R);
      render();
    };
    render();
  };

  regVar('222-2', 'Đếm Đoạn Con Tổng Chia Hết Cho 5 Bằng Đồng Dư Prefix Sum: C(4,2) + C(2,2) = 7 Đoạn', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho mảng <code>A[1..6] = [2, 3, 1, 4, 5, 2]</code>. Đếm số đoạn con liên tiếp <code>A[L..R]</code> có tổng chia hết cho <code>5</code>.',
    '👣 <b>Bước 1/4:</b> Xây mảng cộng dồn <code>P[0..6] = [0, 2, 5, 6, 10, 15, 17]</code> (nhớ khởi tạo mốc nền <code>P[0] = 0</code>!).',
    '🔎 <b>Bước 2/4:</b> Tính chất đồng dư: <code>Sum(L..R) = P[R] − P[L−1] ⋮ 5 ⇔ P[R] ≡ P[L−1] (mod 5)</code>! Lấy mảng số dư <code>R = [0, 2, 0, 1, 0, 0, 2]</code>.',
    '📐 <b>Bước 3/4:</b> Gom tần suất số dư trên 7 mốc: Dư <code>0</code> xuất hiện <code>4</code> lần (<code>i ∈ {0,2,4,5}</code>); dư <code>2</code> xuất hiện <code>2</code> lần (<code>i ∈ {1,6}</code>); dư <code>1</code> xuất hiện <code>1</code> lần.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mỗi cặp mốc cùng số dư tạo đúng 1 đoạn con hợp lệ ⇒ <code>C(4, 2) + C(2, 2) = 6 + 1 =</code> <b>7 đoạn con</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-222b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔗 Duyệt 7 cặp mốc đồng dư (L−1, R): <b id="v30-222b-lbl" class="readout-mono">#1 / 7</b></span>
          <input id="v30-222b-sl" type="range" min="0" max="6" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-222b-info"></div>
      </div>
    `;
    const A = [0, 2, 3, 1, 4, 5, 2];
    const P = [0, 2, 5, 6, 10, 15, 17];
    const M = [0, 2, 0, 1, 0, 0, 2];
    const segs = [[0, 2], [0, 4], [0, 5], [2, 4], [2, 5], [4, 5], [1, 6]];
    let st = 0, idx = 0;
    const svg = el.querySelector('#v30-222b-svg'), sl = el.querySelector('#v30-222b-sl');
    function render() {
      const [i1, i2] = segs[idx];
      let cols = '';
      for (let i = 0; i < 7; i++) {
        const gx = 58 + i * 62;
        const inSeg = i > i1 && !(i > i2);
        const endPt = i === i1 || i === i2;
        const rCol = M[i] === 0 ? '#10b981' : (M[i] === 2 ? '#0ea5e9' : '#d97706');
        cols += `
          <text x="${gx + 26}" y="48" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">i=${i}</text>
          <rect x="${gx}" y="58" width="52" height="28" rx="5"
            fill="${inSeg ? 'rgba(16,185,129,0.2)' : 'var(--card)'}" stroke="${inSeg ? '#10b981' : 'var(--border)'}" stroke-width="${inSeg ? 2 : 1}"/>
          <text x="${gx + 26}" y="77" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fg)">${i === 0 ? '—' : A[i]}</text>

          <rect x="${gx}" y="94" width="52" height="28" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <text x="${gx + 26}" y="113" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">${P[i]}</text>

          <rect x="${gx}" y="130" width="52" height="30" rx="6"
            fill="${endPt ? 'rgba(124,58,237,0.22)' : 'var(--card)'}" stroke="${endPt ? '#7c3aed' : rCol}" stroke-width="${endPt ? 2.4 : 1.5}"/>
          <text x="${gx + 26}" y="150" text-anchor="middle" font-size="11.2" font-weight="900" fill="${rCol}">dư ${M[i]}</text>
        `;
      }
      const x1 = 84 + i1 * 62, x2 = 84 + i2 * 62;
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Đồng Dư Prefix Sum P[R] ≡ P[L−1] (mod 5) ⇒ 6 + 1 = 7 Đoạn</text>
        <text x="28" y="77" text-anchor="middle" font-size="10.2" font-weight="900" fill="#10b981">A[i]</text>
        <text x="28" y="113" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">P[i]</text>
        <text x="28" y="150" text-anchor="middle" font-size="10.2" font-weight="900" fill="#7c3aed">% 5</text>
        ${cols}
        <path d="M ${x1} 162 Q ${(x1 + x2) / 2} 190 ${x2} 162" fill="none" stroke="#7c3aed" stroke-width="2.2"/>

        <rect x="18" y="194" width="484" height="70" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="var(--fg)">Đoạn #${idx + 1}/7: A[${i1 + 1}..${i2}] có tổng P[${i2}] − P[${i1}] = ${P[i2]} − ${P[i1]} = ${P[i2] - P[i1]} ⋮ 5 (cùng dư ${M[i1]})</text>
        <text x="260" y="246" text-anchor="middle" font-size="12.5" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 Dư 0 (4 mốc): C(4,2) = 6  +  Dư 2 (2 mốc): C(2,2) = 1  ⇒  7 đoạn!' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-222b-lbl').textContent = `#${idx + 1}/7: A[${i1 + 1}..${i2}] (tổng ${P[i2] - P[i1]})`;
      el.querySelector('#v30-222b-info').innerHTML = `4 mốc dư 0 sinh <code>C(4,2) = 6</code> đoạn; 2 mốc dư 2 sinh <code>C(2,2) = 1</code> đoạn ⇒ <b>7 đoạn con</b>.`;
    }
    sl.addEventListener('input', () => { idx = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 1, 3, 6, 6][s] || 0;
      sl.value = String(idx);
      render();
    };
    render();
  });

  regVar('222-3', 'Sàng Nguyên Tố Eratosthenes (2..50): Ở Lượt p = 5 Chỉ Gạch Mới Đúng 2 Hợp Số (25 & 35)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chạy Sàng Eratosthenes trên <code>2..50</code>. Hỏi ở lượt của số nguyên tố <code>p = 5</code>, có bao nhiêu hợp số được <b>gạch MỚI</b>?',
    '👣 <b>Bước 1/4:</b> Lượt <code>p = 2</code>: Gạch mọi hợp số chẵn <code>4, 6, 8, ..., 50</code> (trong đó đã gạch sẵn <code>10, 20, 30, 40, 50</code>!).',
    '🔎 <b>Bước 2/4:</b> Lượt <code>p = 3</code>: Bắt đầu gạch mới từ <code>3² = 9</code> gồm <code>9, 15, 21, 27, 33, 39, 45</code> (đã gạch luôn <code>15</code> và <code>45</code>!).',
    '📐 <b>Bước 3/4:</b> Quy luật <code>p²</code>: Ở lượt <code>p = 5</code>, mọi bội <code>5k</code> với <code>k &lt; 5</code> hoặc <code>2 ∣ k, 3 ∣ k</code> đều đã bị gạch; chỉ bắt đầu xét từ <code>5² = 25</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Các tích <code>5 × m ≤ 50</code> với <code>ƯCLN(m, 6) = 1, m ≥ 5</code> chỉ có <code>5 × 5 = 25</code> và <code>5 × 7 = 35</code> ⇒ Đúng <b>2 hợp số mới</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-222c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧮 Lượt chạy Sàng Eratosthenes: <b id="v30-222c-lbl" class="readout-mono">Lượt p = 5 (25 &amp; 35)</b></span>
          <input id="v30-222c-sl" type="range" min="0" max="4" step="1" value="3" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v30-222c-info"></div>
      </div>
    `;
    let st = 0, pass = 3;
    const svg = el.querySelector('#v30-222c-svg'), sl = el.querySelector('#v30-222c-sl');
    function firstFactor(n) {
      if (n < 2) return 1;
      for (const p of [2, 3, 5, 7]) {
        if (n === p) return 0;
        if (n % p === 0) return p;
      }
      return 0;
    }
    function render() {
      let cells = '';
      for (let n = 1; n < 51; n++) {
        const r = Math.floor((n - 1) / 10), c = (n - 1) % 10;
        const gx = 24 + c * 47, gy = 36 + r * 30;
        const ff = firstFactor(n);
        let fill = 'var(--card)', stroke = 'var(--border)', tCol = 'var(--fg)', sw = 1.1;
        if (n === 1) {
          tCol = 'var(--muted)';
        } else if (ff === 2 && pass > 0) {
          fill = 'rgba(14,165,233,0.16)'; stroke = '#0ea5e9'; tCol = 'var(--muted)';
        } else if (ff === 3 && pass > 1) {
          fill = 'rgba(124,58,237,0.18)'; stroke = '#7c3aed'; tCol = 'var(--muted)';
        } else if (ff === 5 && pass > 2) {
          fill = 'rgba(225,29,72,0.28)'; stroke = '#e11d48'; tCol = '#e11d48'; sw = 2.4;
        } else if (ff === 7 && pass > 3) {
          fill = 'rgba(217,119,6,0.2)'; stroke = '#d97706'; tCol = 'var(--muted)';
        } else if (ff === 0 && pass > 2) {
          stroke = '#10b981'; tCol = '#10b981';
        }
        cells += `
          <rect x="${gx}" y="${gy}" width="42" height="25" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          <text x="${gx + 21}" y="${gy + 17}" text-anchor="middle" font-size="10.8" font-weight="900" fill="${tCol}">${n}</text>
        `;
      }
      const names = ['Chưa sàng', 'Sau lượt p = 2', 'Sau lượt p = 3', 'Lượt p = 5 (gạch mới 25, 35)', 'Hoàn tất sàng (p ≤ 7)'];
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Sàng Eratosthenes 1..50: Lượt p = 5 Gạch Mới 25 &amp; 35</text>
        ${cells}
        <rect x="18" y="194" width="484" height="70" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="218" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">10, 20, 30, 40, 50 đã gạch ở p=2 (lam) | 15, 45 đã gạch ở p=3 (tím)</text>
        <text x="260" y="246" text-anchor="middle" font-size="12.4" font-weight="900" fill="${st > 3 ? '#10b981' : '#e11d48'}">${st > 3 ? '🎯 Ở lượt p = 5 chỉ còn đúng 2 hợp số gạch MỚI: 25 (=5×5) và 35 (=5×7)!' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-222c-lbl').textContent = names[pass];
      el.querySelector('#v30-222c-info').innerHTML = `Tối ưu Sàng Eratosthenes bắt đầu từ <code>p² = 25</code> • Lượt <code>p = 5</code> chỉ gạch mới <code>25</code> và <code>35</code> ⇒ <b>2 số</b>.`;
    }
    sl.addEventListener('input', () => { pass = +sl.value; if (st === 0) st = 3; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      pass = [0, 1, 2, 3, 4][s] || 3;
      sl.value = String(pass);
      render();
    };
    render();
  });

  regVar('222-4', 'Prefix Sum Đếm Số Nguyên Tố Trên Sàng: π(50) − π(19) = 15 − 8 = 7 Số Nguyên Tố', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Gọi <code>π(n)</code> là mảng cộng dồn đếm số nguyên tố từ <code>1..n</code>. Tính <code>π(50) − π(19)</code> (số nguyên tố trong <code>[20, 50]</code>).',
    '👣 <b>Bước 1/4:</b> Chạy Sàng Eratosthenes dựng mảng nhị phân <code>isPrime[1..50]</code> rồi cộng dồn <code>π(i) = π(i−1) + isPrime[i]</code>.',
    '🔎 <b>Bước 2/4:</b> Từ <code>1..19</code> có <code>8</code> số nguyên tố <code>{2, 3, 5, 7, 11, 13, 17, 19}</code> ⇒ <code>π(19) = 8</code>.',
    '📐 <b>Bước 3/4:</b> Từ <code>1..50</code> có tất cả <code>15</code> số nguyên tố ⇒ <code>π(50) = 15</code>. Công thức đoạn đóng <code>[20, 50]</code> là <code>π(50) − π(19)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hiệu <code>π(50) − π(19) = 15 − 8 =</code> <b>7 số nguyên tố</b> (gồm <code>23, 29, 31, 37, 41, 43, 47</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v30-222d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔍 Đoạn truy vấn [L..R]: <b id="v30-222d-lbl" class="readout-mono">[20..50] ⇒ 7 số NT</b></span>
          <input id="v30-222d-sl" type="range" min="2" max="45" step="1" value="20" class="ctrl-slider" style="max-width:130px"/>
          <button type="button" id="v30-222d-rst" class="btn btn-primary stepper-btn">⚡ Khóa [20..50]</button>
        </div>
        <div class="readout-box readout-mono" id="v30-222d-info"></div>
      </div>
    `;
    const isP = Array(51).fill(true);
    isP[0] = false; isP[1] = false;
    for (let p = 2; p * p < 51; p++) {
      if (isP[p]) for (let m = p * p; m < 51; m += p) isP[m] = false;
    }
    const pi = [0];
    for (let i = 1; i < 51; i++) pi.push(pi[i - 1] + (isP[i] ? 1 : 0));

    let st = 0, L = 20, R = 50;
    const svg = el.querySelector('#v30-222d-svg'), sl = el.querySelector('#v30-222d-sl');
    function render() {
      const cnt = pi[R] - pi[L - 1];
      let cells = '';
      for (let n = 1; n < 51; n++) {
        const r = Math.floor((n - 1) / 10), c = (n - 1) % 10;
        const gx = 24 + c * 47, gy = 36 + r * 30;
        const inSeg = !(n < L) && !(n > R);
        const before = n < L;
        let fill = 'var(--card)', stroke = 'var(--border)', tCol = 'var(--muted)', sw = 1;
        if (isP[n] && inSeg) {
          fill = 'rgba(16,185,129,0.26)'; stroke = '#10b981'; tCol = '#10b981'; sw = 2.3;
        } else if (isP[n] && before) {
          fill = 'rgba(14,165,233,0.16)'; stroke = '#0ea5e9'; tCol = '#0ea5e9'; sw = 1.6;
        } else if (inSeg) {
          tCol = 'var(--fg)';
        }
        cells += `
          <rect x="${gx}" y="${gy}" width="42" height="25" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          <text x="${gx + 21}" y="${gy + 17}" text-anchor="middle" font-size="10.8" font-weight="900" fill="${tCol}">${n}</text>
        `;
      }
      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Sàng &amp; Prefix Sum: π(50) − π(19) = 15 − 8 = 7 Nguyên Tố</text>
        ${cells}
        <rect x="18" y="194" width="484" height="70" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="260" y="218" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--fg)">Đoạn [${L}..${R}]: π(${R}) = ${pi[R]} (tổng NT) − π(${L - 1}) = ${pi[L - 1]} (ô lam trước ${L}) = ${cnt} ô lục</text>
        <text x="260" y="246" text-anchor="middle" font-size="12.4" font-weight="900" fill="${st > 3 ? '#10b981' : '#d97706'}">${st > 3 ? '🎯 [20..50] gồm {23, 29, 31, 37, 41, 43, 47} ⇒ π(50) − π(19) = 7!' : '🔍 Bước ' + st + '/4: Kéo thanh trượt khảo sát'}</text>
      `;
      el.querySelector('#v30-222d-lbl').textContent = `[${L}..${R}] ⇒ π(${R})−π(${L - 1}) = ${cnt}`;
      el.querySelector('#v30-222d-info').innerHTML = `<code>π(50) = 15</code> và <code>π(19) = 8</code> ⇒ Số lượng số nguyên tố trong <code>[20, 50]</code> là <code>15 − 8 =</code> <b>7</b>.`;
    }
    sl.addEventListener('input', () => { L = +sl.value; if (st === 0) st = 2; render(); });
    el.querySelector('#v30-222d-rst').addEventListener('click', () => { L = 20; R = 50; sl.value = '20'; st = 4; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      L = [2, 10, 20, 20, 20][s] || 20;
      sl.value = String(L);
      render();
    };
    render();
  });
})();
