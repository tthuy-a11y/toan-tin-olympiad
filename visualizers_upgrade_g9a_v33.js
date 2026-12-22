/* ==========================================================================
   V33 — GRADE 9 PART A INTERACTIVE 5-STAGE SVG VISUALIZER UPGRADE (15 ENGINES)
   Covers:
   • 409-3, 409-4: Exponential Prime Sieve (HNUE 2025) & Legendre Factorial Tower
   • 410-2, 410-3, 410-4: Auxiliary Polynomial Q(x), Mod-7 Period Clock, Involution FE
   • 411-2, 411-3: Huffman Greedy Cable Tree & Coin-Change DP vs Greedy Counterexample
   • 413-2, 413-3, 413-4: Lam Son Divisor Squeeze, PBC Homogeneous Cubic, Cubic Sandwich
   • 414-2, 414-3, 414-4: 24x18 Diagonal Lattice Tiles, Sylvester Fractions, Odd-Divisor Sum
   • 415-2, 415-3: Archimedes Orthogonal Chords 4R² & Radical Center of Three Circles
   ========================================================================== */

(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});

  const clamp = (v, lo, hi) => (v < lo ? lo : (v > hi ? hi : v));

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  // Standardized right-side summary card (x in 272..506, centered at 389, Δy = 23px)
  function cardSvg(hdr, r1, r2, r3, r4, b1, b2, ans, done) {
    const badgeFill = done ? 'rgba(16,185,129,0.16)' : 'rgba(217,119,6,0.13)';
    const badgeStroke = done ? '#10b981' : '#d97706';
    const ansColor = done ? '#10b981' : '#d97706';
    return `
      <rect x="272" y="34" width="234" height="228" rx="11" fill="var(--card)" stroke="var(--border)"/>
      <text x="389" y="55" text-anchor="middle" font-size="10.2" font-weight="900" fill="#d97706">${hdr}</text>
      <text x="389" y="78" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r1.c || 'var(--fg)'}">${r1.t}</text>
      <text x="389" y="101" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r2.c || 'var(--fg)'}">${r2.t}</text>
      <text x="389" y="124" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r3.c || 'var(--muted)'}">${r3.t}</text>
      <text x="389" y="147" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r4.c || 'var(--fg)'}">${r4.t}</text>
      <line x1="286" y1="162" x2="492" y2="162" stroke="var(--border)"/>
      <text x="389" y="183" text-anchor="middle" font-size="9.3" font-weight="800" fill="${b1.c || 'var(--muted)'}">${b1.t}</text>
      <text x="389" y="206" text-anchor="middle" font-size="9.3" font-weight="800" fill="${b2.c || 'var(--fg)'}">${b2.t}</text>
      <rect x="284" y="221" width="210" height="29" rx="7" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="1.3"/>
      <text x="389" y="240" text-anchor="middle" font-size="10.4" font-weight="900" fill="${ansColor}">${ans}</text>
    `;
  }

  // ==========================================================================
  // 1. 409-3: PHƯƠNG TRÌNH MŨ NGUYÊN TỐ p^x + y^4 = 64 (CHUYÊN ĐHSP HÀ NỘI 2025)
  // ==========================================================================
  regVar(
    '409-3',
    'Đề Chuyên ĐHSP Hà Nội 2025: Sàng Chặn Lũy Thừa Bậc Bốn Cho pˣ + y⁴',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm số tự nhiên <code>x, y</code> và số nguyên tố <code>p</code> sao cho <code>pˣ + y⁴ = 64</code>, từ đó tính tổng <code>x + y + p</code>.',
      '👣 <b>Bước 1/4:</b> Chặn miền <code>y</code>: vì <code>pˣ ≥ 1</code> nên <code>y⁴ ≤ 63</code>, trong khi <code>3⁴ = 81 &gt; 64</code> ⇒ Chỉ có <b>y ∈ {0, 1, 2}</b>!',
      '🚫 <b>Bước 2/4:</b> Kiểm tra <code>y = 1 ⇒ pˣ = 63 = 3² × 7</code> và <code>y = 2 ⇒ pˣ = 48 = 2⁴ × 3</code> — cả hai đều chứa 2 ước nguyên tố khác nhau (Loại)!',
      '✅ <b>Bước 3/4:</b> Kiểm tra <code>y = 0 ∈ ℕ</code> ⇒ <code>pˣ = 64 = 2⁶</code> ⇒ Số nguyên tố duy nhất là <b>p = 2, x = 6</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nghiệm duy nhất <code>(x, y, p) = (6, 0, 2)</code> ⇒ Tổng <b>x + y + p = 8</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-409c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử ứng viên số tự nhiên y: <b id="v33-409c-lbl" class="readout-mono">y = 1</b></span>
            <input id="v33-409c-sl" type="range" min="0" max="4" step="1" value="1" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-409c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-409c-svg');
      const sl = el.querySelector('#v33-409c-sl');
      let st = 0, selY = 1;

      const cands = [
        { y: 0, y4: 0, rem: 64, fac: '2⁶ (lũy thừa NT)', ok: true },
        { y: 1, y4: 1, rem: 63, fac: '3² × 7 (2 ước NT)', ok: false },
        { y: 2, y4: 16, rem: 48, fac: '2⁴ × 3 (2 ước NT)', ok: false },
        { y: 3, y4: 81, rem: -17, fac: '81 > 64 (vượt trần)', ok: false },
        { y: 4, y4: 256, rem: -192, fac: '256 > 64 (vượt trần)', ok: false }
      ];

      function render() {
        const cur = cands[selY];
        let rows = '';
        for (let i = 0; i < 4; i++) {
          const c = cands[i];
          const ry = 70 + i * 38;
          const isSel = selY === i;
          const wY4 = Math.min(84, (c.y4 / 81) * 145);
          const wRem = c.rem > 0 ? (c.rem / 81) * 145 : 0;
          let stColor = '#0ea5e9';
          let rightTxt = c.rem > 0 ? `pˣ=${c.rem}` : 'y⁴=81';
          if (st >= 1 && i === 3) { stColor = '#e11d48'; rightTxt = 'Loại (>64)'; }
          if (st >= 2 && (i === 1 || i === 2)) {
            stColor = '#e11d48';
            rightTxt = i === 1 ? '3²·7 ✗' : '2⁴·3 ✗';
          }
          if (st >= 3 && i === 0) {
            stColor = '#10b981';
            rightTxt = st >= 4 ? '2⁶ ⇒ Tổng=8' : '64=2⁶ ✓';
          }
          rows += `
            <rect x="25" y="${ry - 13}" width="228" height="30" rx="6" fill="${isSel ? 'rgba(124,58,237,0.12)' : 'rgba(148,163,184,0.08)'}" stroke="${isSel ? '#7c3aed' : 'var(--border)'}" stroke-width="${isSel ? 1.6 : 1}"/>
            <text x="33" y="${ry + 6}" font-size="9.4" font-weight="900" fill="${isSel ? '#7c3aed' : 'var(--fg)'}">y=${c.y}</text>
            <rect x="64" y="${ry - 7}" width="${Math.max(2, wY4).toFixed(1)}" height="17" rx="3" fill="rgba(217,119,6,0.35)" stroke="#d97706"/>
            ${wRem > 0 ? `<rect x="${(64 + wY4).toFixed(1)}" y="${ry - 7}" width="${wRem.toFixed(1)}" height="17" rx="3" fill="rgba(14,165,233,0.24)" stroke="${stColor}"/>` : ''}
            <text x="247" y="${ry + 6}" text-anchor="end" font-size="9.1" font-weight="800" fill="${stColor}">${rightTxt}</text>
          `;
        }
        const ceilX = 64 + (64 / 81) * 145;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Sàng Chặn Lũy Thừa Bậc Bốn: pˣ + y⁴ = 64</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Thanh phân rã y⁴ (cam) + phần bù 64 − y⁴</text>
          ${rows}
          <line x1="${ceilX.toFixed(1)}" y1="56" x2="${ceilX.toFixed(1)}" y2="215" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.4"/>
          <text x="${ceilX.toFixed(1)}" y="229" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">Trần tổng = 64</text>
          <text x="139" y="251" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">Đang xét y=${cur.y}: y⁴=${cur.y4}, 64−y⁴=${cur.rem}</text>
          ${cardSvg(
            'SÀNG NGHIỆM NGUYÊN TỐ pˣ',
            { t: 'Điều kiện: x, y ∈ ℕ và p nguyên tố', c: 'var(--muted)' },
            { t: st >= 1 ? 'pˣ ≥ 1 ⇒ y⁴ ≤ 63 ⇒ y ∈ {0, 1, 2}' : 'So sánh y⁴ với trần 64 (pˣ ≥ 1)', c: '#0ea5e9' },
            { t: st >= 2 ? 'y = 1 ⇒ 63 = 3²·7 (hợp số đa ước ✗)' : 'Thử y = 1: xét tính nguyên tố pˣ', c: st >= 2 ? '#e11d48' : 'var(--fg)' },
            { t: st >= 2 ? 'y = 2 ⇒ 48 = 2⁴·3 (hợp số đa ước ✗)' : 'Thử y = 2: xét phân tích thừa số', c: st >= 2 ? '#e11d48' : 'var(--fg)' },
            { t: st >= 3 ? 'y = 0 ∈ ℕ ⇒ pˣ = 64 = 2⁶ ✓' : 'Đừng bỏ sót số tự nhiên y = 0', c: st >= 3 ? '#10b981' : 'var(--muted)' },
            { t: st >= 3 ? 'Lũy thừa nguyên tố: p = 2, x = 6' : 'Đối chiếu dạng lũy thừa pˣ duy nhất', c: st >= 3 ? '#7c3aed' : 'var(--fg)' },
            st >= 4 ? '🎯 (6, 0, 2) ⇒ x + y + p = 8' : 'Tính tổng x + y + p của nghiệm',
            st >= 4
          )}
        `;

        el.querySelector('#v33-409c-lbl').textContent = `y = ${cur.y} (y⁴ = ${cur.y4})`;
        if (st === 0) {
          el.querySelector('#v33-409c-info').innerHTML = `Thử <code>y = ${cur.y}</code>: <code>y⁴ = ${cur.y4}</code> ⇒ hiệu <code>64 − y⁴ = ${cur.rem}</code>. Bấm từng bước để lọc lũy thừa nguyên tố <code>pˣ</code>!`;
        } else {
          el.querySelector('#v33-409c-info').innerHTML = `Tại <code>y = ${cur.y}</code>: <code>64 − y⁴ = ${cur.rem}</code> (${cur.fac}) ${cur.ok ? '⇒ Nhận <b>p = 2, x = 6</b>!' : '⇒ Loại!'}`;
        }
      }

      sl.addEventListener('input', () => {
        selY = +sl.value;
        if (st === 0) st = 2;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        selY = [1, 3, 2, 0, 0][s] ?? 0;
        sl.value = String(selY);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 2. 409-4: ĐỊNH LÝ LEGENDRE — ĐẾM CHỮ SỐ 0 TẬN CÙNG CỦA 2025!
  // ==========================================================================
  regVar(
    '409-4',
    'Định Lý Legendre: Tháp Lũy Thừa v₅(2025!) Đếm Chữ Số 0 Tận Cùng',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Số chữ số 0 tận cùng của <code>2025!</code> bằng đúng số mũ của thừa số 5 là <code>v₅(2025!)</code> (vì thừa số 2 luôn dư thừa).',
      '👣 <b>Bước 1/4:</b> Tầng 1 (Bội của <code>5¹ = 5</code>): có <code>⌊2025 / 5⌋ = 405</code> số nguyên dương đóng góp thừa số 5 đầu tiên.',
      '🔎 <b>Bước 2/4:</b> Tầng 2 (Bội của <code>5² = 25</code>): có <code>⌊2025 / 25⌋ = 81</code> số đóng góp thêm thừa số 5 thứ hai.',
      '📐 <b>Bước 3/4:</b> Tầng 3 &amp; 4 (<code>125</code> và <code>625</code>): đóng góp thêm <code>16</code> và <code>3</code> thừa số 5 (dừng vì <code>5⁵ = 3125 &gt; 2025</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng 4 tầng tháp Legendre: <b>405 + 81 + 16 + 3 = 505 chữ số 0</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-409d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Khảo sát giai thừa N!: <b id="v33-409d-lbl" class="readout-mono">N = 2025</b></span>
            <input id="v33-409d-sl" type="range" min="25" max="2500" step="25" value="2025" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-409d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-409d-svg');
      const sl = el.querySelector('#v33-409d-sl');
      let st = 0, nVal = 2025;

      function render() {
        const t1 = Math.floor(nVal / 5);
        const t2 = Math.floor(nVal / 25);
        const t3 = Math.floor(nVal / 125);
        const t4 = Math.floor(nVal / 625);
        const tot = t1 + t2 + t3 + t4;
        const tiers = [
          { k: 1, p: 5, v: t1, on: st >= 1, col: '#0ea5e9' },
          { k: 2, p: 25, v: t2, on: st >= 2, col: '#7c3aed' },
          { k: 3, p: 125, v: t3, on: st >= 3, col: '#d97706' },
          { k: 4, p: 625, v: t4, on: st >= 3, col: '#10b981' }
        ];

        let bars = '';
        for (let i = 0; i < 4; i++) {
          const tr = tiers[i];
          const y = 182 - i * 35;
          const maxW = 148;
          const w = tr.on ? Math.max(12, (tr.v / Math.max(1, t1)) * maxW) : 26;
          const x = 145 - w / 2;
          bars += `
            <text x="25" y="${y + 15}" font-size="9.1" font-weight="800" fill="var(--muted)">5^${tr.k}=${tr.p}</text>
            <rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="23" rx="5" fill="${tr.on ? 'rgba(14,165,233,0.18)' : 'rgba(148,163,184,0.10)'}" stroke="${tr.on ? tr.col : 'var(--border)'}" stroke-width="1.5"/>
            <text x="249" y="${y + 15}" text-anchor="end" font-size="9.4" font-weight="900" fill="${tr.on ? tr.col : 'var(--muted)'}">${tr.on ? '+' + tr.v : '?'}</text>
          `;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tháp Lũy Thừa Legendre v₅(N!) Cho Giai Thừa Lớn</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0ea5e9">Tháp bội số ⌊${nVal} / 5ᵏ⌋ từ đáy lên đỉnh</text>
          <text x="145" y="67" text-anchor="middle" font-size="8.9" font-weight="800" fill="${st >= 3 ? '#e11d48' : 'var(--muted)'}">${st >= 3 ? '5⁵ = 3125 > ' + nVal + ' ⇒ Tầng 5 = 0 (Dừng)' : 'Tầng k với 5ᵏ ≤ ' + nVal}</text>
          ${bars}
          <line x1="30" y1="216" x2="248" y2="216" stroke="var(--border-bright)"/>
          <text x="139" y="233" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">${st >= 4 && nVal === 2025 ? 'Hệ cơ số 5: 2025 = 31100₅ (S₅ = 5)' : 'Mỗi cặp 2 × 5 sinh đúng 1 chữ số 0'}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.5" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st === 0 ? 'Đang xét N = ' + nVal + '! (chưa cộng tháp)' : (st >= 4 ? 'Tổng v₅(' + nVal + '!) = ' + tot + ' chữ số 0' : 'Tạm tính các tầng đã mở của ' + nVal + '!')}</text>
          ${cardSvg(
            'CÔNG THỨC ĐỊNH LÝ LEGENDRE',
            { t: 'Số chữ số 0 tận cùng = min(v₂, v₅) = v₅', c: 'var(--muted)' },
            { t: st >= 1 ? `Tầng 1 (÷5): ⌊${nVal}/5⌋ = ${t1}` : 'Tầng 1: đếm các bội số của 5', c: '#0ea5e9' },
            { t: st >= 2 ? `Tầng 2 (÷25): ⌊${nVal}/25⌋ = ${t2}` : 'Tầng 2: cộng thêm bội số của 25', c: '#7c3aed' },
            { t: st >= 3 ? `Tầng 3 & 4 (÷125, ÷625): ${t3} + ${t4}` : 'Tầng 3 & 4: bội của 125 và 625', c: '#d97706' },
            { t: st >= 3 ? 'Tầng 5: 5⁵ = 3125 > 2025 ⇒ 0' : 'Điều kiện dừng khi 5ᵏ > N', c: 'var(--muted)' },
            { t: st >= 4 ? 'Kiểm chứng: (2025 − S₅(2025))/4 = 2020/4' : 'Rút gọn: v₅(N!) = (N − S₅(N)) / 4', c: '#10b981' },
            st >= 4 ? '🎯 2025! có 505 chữ số 0' : 'Cộng tổng tất cả các tầng ⌊N/5ᵏ⌋',
            st >= 4
          )}
        `;

        el.querySelector('#v33-409d-lbl').textContent = `N = ${nVal}`;
        el.querySelector('#v33-409d-info').innerHTML = st === 0
          ? `Xét <code>N = ${nVal}!</code>: ta cần đếm tổng lũy thừa của thừa số nguyên tố <code>5</code> qua từng tầng <code>5, 25, 125, 625</code>.`
          : `Với <code>N = ${nVal}</code>: <code>v₅(${nVal}!) = ${t1} + ${t2} + ${t3} + ${t4} = ${tot}</code> chữ số 0 tận cùng.`;
      }

      sl.addEventListener('input', () => {
        nVal = +sl.value;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        nVal = 2025;
        sl.value = '2025';
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 3. 410-2: ĐA THỨC PHỤ Q(x) = x·P(x) - 1 VỚI P(k) = 1/k (k = 1, 2, 3, 4)
  // ==========================================================================
  regVar(
    '410-2',
    'Đa Thức Phụ Khử Mẫu Q(x) = x·P(x) − 1 Nội Suy Bốn Điểm Nghịch Đảo',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đa thức bậc ba <code>P(x)</code> khớp với hyperbol <code>y = 1/x</code> tại 4 điểm <code>x = 1, 2, 3, 4</code>. Cần tính <code>P(5)</code>.',
      '👣 <b>Bước 1/4:</b> Quy đồng <code>k·P(k) − 1 = 0</code> → Đặt đa thức bậc bốn <code>Q(x) = x·P(x) − 1 = c(x−1)(x−2)(x−3)(x−4)</code>!',
      '🔎 <b>Bước 2/4:</b> Thay điểm vàng <b>x = 0</b> làm <code>0·P(0)</code> triệt tiêu: <code>Q(0) = −1 = 24c ⇒ c = −1/24</code>!',
      '📐 <b>Bước 3/4:</b> Thay <code>x = 5</code>: <code>Q(5) = (−1/24) × 24 = −1 ⇒ 5·P(5) − 1 = −1</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đường bậc ba cắt thẳng xuống trục hoành tại <b>P(5) = 0</b> (chứ không phải bẫy 1/5)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-410b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Dò hoành độ x trên đồ thị: <b id="v33-410b-lbl" class="readout-mono">x = 2.00</b></span>
            <input id="v33-410b-sl" type="range" min="50" max="530" step="10" value="200" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-410b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-410b-svg');
      const sl = el.querySelector('#v33-410b-sl');
      let st = 0, xv = 2.0;

      const Px = x => (-x * x * x + 10 * x * x - 35 * x + 50) / 24;
      const Qx = x => -((x - 1) * (x - 2) * (x - 3) * (x - 4)) / 24;
      const sx = x => 34 + (x / 5.5) * 208;
      const sy = y => 198 - (clamp(y, -0.35, 1.35) / 1.35) * 124;

      function render() {
        let hypPts = '', cubPts = '';
        for (let i = 0; i <= 56; i++) {
          const xi = 0.72 + (4.68 * i) / 56;
          hypPts += `${sx(xi).toFixed(1)},${sy(1 / xi).toFixed(1)} `;
          cubPts += `${sx(xi).toFixed(1)},${sy(Px(xi)).toFixed(1)} `;
        }
        const zY = sy(0);
        let nodes = '';
        for (let k = 1; k <= 4; k++) {
          nodes += `<circle cx="${sx(k).toFixed(1)}" cy="${sy(1 / k).toFixed(1)}" r="4.3" fill="#0ea5e9" stroke="var(--card)" stroke-width="1.2"/>`;
        }
        if (st >= 1) {
          for (let k = 1; k <= 4; k++) {
            nodes += `<circle cx="${sx(k).toFixed(1)}" cy="${zY.toFixed(1)}" r="3.2" fill="#d97706"/>`;
          }
        }
        if (st >= 2) {
          nodes += `
            <circle cx="${sx(0).toFixed(1)}" cy="${zY.toFixed(1)}" r="4.8" fill="#7c3aed"/>
            <text x="${(sx(0) + 5).toFixed(1)}" y="80" font-size="9.0" font-weight="900" fill="#7c3aed">Chốt x=0: Q(0)=−1</text>
          `;
        }
        if (st >= 4) {
          nodes += `
            <circle cx="${sx(5).toFixed(1)}" cy="${zY.toFixed(1)}" r="5.4" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
            <text x="${(sx(5) - 4).toFixed(1)}" y="${(zY - 12).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="900" fill="#10b981">P(5)=0 ★</text>
          `;
        } else {
          nodes += `<line x1="${sx(5).toFixed(1)}" y1="68" x2="${sx(5).toFixed(1)}" y2="212" stroke="#d97706" stroke-dasharray="3 3"/>`;
        }

        const pyProbe = st >= 3 ? sy(Px(xv)) : sy(1 / xv);
        const pv = Px(xv), hv = 1 / xv, qv = Qx(xv);

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đa Thức Phụ Q(x) = x·P(x) − 1 &amp; Bốn Nghiệm Nguyên</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">${st >= 3 ? 'Đa thức bậc ba P(x) (tím) vs y = 1/x (nét đứt)' : '4 mốc P(k) = 1/k trên nhánh hyperbol y = 1/x'}</text>
          <line x1="28" y1="${zY.toFixed(1)}" x2="250" y2="${zY.toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="${sx(0).toFixed(1)}" y1="64" x2="${sx(0).toFixed(1)}" y2="216" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
          <polyline points="${hypPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="5 3"/>
          ${st >= 3 ? `<polyline points="${cubPts.trim()}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>` : ''}
          ${nodes}
          <circle cx="${sx(xv).toFixed(1)}" cy="${pyProbe.toFixed(1)}" r="4.5" fill="#e11d48"/>
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Trục hoành: mốc k = 1..4 và điểm hỏi x = 5</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${st >= 3 ? `x=${xv.toFixed(1)}: P(x)=${pv.toFixed(2)}, 1/x=${hv.toFixed(2)}` : `x=${xv.toFixed(1)}: 1/x=${hv.toFixed(2)} (đang dựng Q(x))`}</text>
          ${cardSvg(
            'KHỬ MẪU LẬP ĐA THỨC PHỤ',
            { t: 'Giả thiết: deg(P) = 3, P(k) = 1/k (1..4)', c: 'var(--muted)' },
            { t: st >= 1 ? 'Đặt Q(x) = x·P(x) − 1 (bậc 4)' : 'Quy đồng mẫu: k·P(k) − 1 = 0', c: '#0ea5e9' },
            { t: st >= 1 ? 'Q(x) = c(x−1)(x−2)(x−3)(x−4)' : 'Tìm 4 nghiệm nguyên của đa thức phụ', c: '#d97706' },
            { t: st >= 2 ? 'Thay x = 0: −1 = 24c ⇒ c = −1/24' : 'Chọn điểm vàng triệt tiêu x·P(x)', c: '#7c3aed' },
            { t: st >= 3 ? 'Tại x = 5: Q(5) = (−1/24)·4! = −1' : 'Tính giá trị Q(5) từ hệ số c', c: 'var(--fg)' },
            { t: st >= 3 ? '5·P(5) − 1 = −1 ⇒ 5·P(5) = 0' : 'Trả ngược từ Q(5) về P(5)', c: '#10b981' },
            st >= 4 ? '🎯 Kết quả chính xác: P(5) = 0' : 'Xác định giá trị của P(5)',
            st >= 4
          )}
        `;

        el.querySelector('#v33-410b-lbl').textContent = `x = ${xv.toFixed(2)}`;
        el.querySelector('#v33-410b-info').innerHTML = st < 3
          ? `Tại <code>x = ${xv.toFixed(2)}</code>: hyperbol <code>1/x = ${hv.toFixed(3)}</code>. Dùng đa thức phụ <code>Q(x) = x·P(x) − 1</code> để khóa hệ số bậc cao nhất!`
          : `Tại <code>x = ${xv.toFixed(2)}</code>: <code>P(x) = ${pv.toFixed(3)}</code>, <code>Q(x) = ${qv.toFixed(3)}</code> (so với <code>1/x = ${hv.toFixed(3)}</code>).`;
      }

      sl.addEventListener('input', () => {
        xv = +sl.value / 100;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        xv = [2.0, 3.0, 1.0, 4.6, 5.0][s] ?? 2.0;
        sl.value = String(Math.round(xv * 100));
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 4. 410-3: CHU KỲ ĐỒNG DƯ MOD 7 CỦA DÃY TRUY HỒI a_n = 4a_{n-1} - a_{n-2}
  // ==========================================================================
  regVar(
    '410-3',
    'Đề Chuyên PTNK: Vòng Đồng Hồ Đồng Dư Modulo 7 Của Dãy Truy Hồi',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dãy truy hồi <code>a₀ = 1, a₁ = 2, aₙ = 4aₙ₋₁ − aₙ₋₂</code>; cần đếm trong <code>a₁ .. a₁₀₀</code> có bao nhiêu số chia hết cho 7.',
      '👣 <b>Bước 1/4:</b> Tính ngay <code>a₂ = 4(2) − 1 = 7 ≡ 0 (mod 7)</code> — số hạng chia hết cho 7 đầu tiên xuất hiện tại <b>n = 2</b>!',
      '🔎 <b>Bước 2/4:</b> Nửa chu kỳ đảo dấu: <code>a₃ ≡ 5 ≡ −2</code>, <code>a₄ ≡ 6 ≡ −1</code> ⇒ <b>aₙ₊₄ ≡ −aₙ (mod 7)</b>!',
      '📐 <b>Bước 3/4:</b> Vòng chu kỳ 8 số dư <code>(n = 0..7): [1, 2, 0, 5, 6, 5, 0, 2]</code> có đúng 2 vị trí bằng <code>0</code> tại <code>n ≡ 2 (mod 4)</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>n = 1</code> đến <code>100</code> có đúng <b>100 ÷ 4 = 25 số hạng</b> chia hết cho 7!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-410c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Dò chỉ số số hạng n (1..100): <b id="v33-410c-lbl" class="readout-mono">n = 1</b></span>
            <input id="v33-410c-sl" type="range" min="1" max="100" step="1" value="1" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-410c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-410c-svg');
      const sl = el.querySelector('#v33-410c-sl');
      let st = 0, nIdx = 1;
      const cyc = [1, 2, 0, 5, 6, 5, 0, 2]; // r_k = a_k mod 7 for k mod 8 = 0..7

      function render() {
        const cx = 139, cy = 138, rad = 64;
        const maxVis = [1, 2, 4, 7, 7][st];
        const activeSlot = nIdx % 8;
        let ring = `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>`;

        if (st >= 2) {
          const a0 = -Math.PI / 2;
          const a4 = a0 + Math.PI;
          ring += `<line x1="${(cx + (rad - 16) * Math.cos(a0)).toFixed(1)}" y1="${(cy + (rad - 16) * Math.sin(a0)).toFixed(1)}" x2="${(cx + (rad - 16) * Math.cos(a4)).toFixed(1)}" y2="${(cy + (rad - 16) * Math.sin(a4)).toFixed(1)}" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.4"/>`;
        }
        if (st >= 3) {
          const a2 = 0, a6 = Math.PI;
          ring += `<line x1="${(cx + (rad - 16) * Math.cos(a2)).toFixed(1)}" y1="${(cy + (rad - 16) * Math.sin(a2)).toFixed(1)}" x2="${(cx + (rad - 16) * Math.cos(a6)).toFixed(1)}" y2="${(cy + (rad - 16) * Math.sin(a6)).toFixed(1)}" stroke="#10b981" stroke-width="1.6"/>`;
        }

        for (let k = 0; k < 8; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI) / 4;
          const nx = cx + rad * Math.cos(ang);
          const ny = cy + rad * Math.sin(ang);
          const shown = k <= maxVis;
          const isZero = shown && cyc[k] === 0;
          const isCur = st >= 1 && k === activeSlot;
          const col = isZero ? '#10b981' : (isCur ? '#7c3aed' : (shown ? '#0ea5e9' : 'var(--border)'));
          const fill = isZero ? 'rgba(16,185,129,0.22)' : (isCur ? 'rgba(124,58,237,0.20)' : 'var(--card)');
          ring += `
            <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${isCur ? 16.5 : 15}" fill="${fill}" stroke="${col}" stroke-width="${isCur || isZero ? 2 : 1.3}"/>
            <text x="${nx.toFixed(1)}" y="${(ny + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="${shown ? col : 'var(--muted)'}">${shown ? 'r' + k + '=' + cyc[k] : 'r' + k + '=?'}</text>
          `;
        }

        const hitsSoFar = Math.floor((nIdx + 2) / 4);
        const remCur = cyc[activeSlot];

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Vòng Đồng Hồ Chu Kỳ 8 Modulo 7: aₙ = 4aₙ₋₁ − aₙ₋₂</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">8 pha đồng dư rₖ = aₖ mod 7 (k = 0..7)</text>
          ${ring}
          <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="9.4" font-weight="900" fill="${st >= 3 ? '#10b981' : '#d97706'}">${st === 0 ? 'mod 7' : (st >= 3 ? 'T = 8' : 'aₙ mod 7')}</text>
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">${st >= 3 ? 'Chia hết cho 7 ⇔ rₖ = 0 ⇔ n ≡ 2 (mod 4)' : 'Khởi tạo: a₀ = 1, a₁ = 2'}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">n = ${nIdx} (pha ${activeSlot}): aₙ ≡ ${st === 0 && nIdx > 1 ? '?' : remCur} (mod 7)</text>
          ${cardSvg(
            'PHÂN TÍCH CHU KỲ ĐỒNG DƯ',
            { t: 'Truy hồi: a₀ = 1, a₁ = 2, aₙ = 4aₙ₋₁ − aₙ₋₂', c: 'var(--muted)' },
            { t: st >= 1 ? 'n = 2: a₂ = 4·2 − 1 = 7 ≡ 0 (mod 7) ★' : 'Tính số dư đầu tiên tại n = 2', c: '#10b981' },
            { t: st >= 2 ? 'a₃ ≡ 5 ≡ −2, a₄ ≡ 6 ≡ −1 (mod 7)' : 'Tìm quy luật đối xứng nửa chu kỳ', c: '#7c3aed' },
            { t: st >= 2 ? 'Đảo dấu: aₙ₊₄ ≡ −aₙ ⇒ aₙ₊₈ ≡ aₙ' : 'Chứng minh tính tuần hoàn modulo 7', c: '#0ea5e9' },
            { t: st >= 3 ? 'Chu kỳ T = 8 có 2 nghiệm 0 tại n ≡ 2, 6' : 'Đếm số điểm dư 0 trong 1 vòng T = 8', c: '#d97706' },
            { t: st >= 3 ? 'Gộp lại: aₙ ⋮ 7 ⇔ n ≡ 2 (mod 4)' : 'Rút gọn điều kiện chia hết theo mod 4', c: 'var(--fg)' },
            st >= 4 ? '🎯 Trong a₁..a₁₀₀ có 25 số ⋮ 7' : 'Đếm các chỉ số thỏa mãn trong 1..100',
            st >= 4
          )}
        `;

        el.querySelector('#v33-410c-lbl').textContent = `n = ${nIdx}`;
        el.querySelector('#v33-410c-info').innerHTML = st === 0
          ? `Khởi tạo <code>a₀ = 1, a₁ = 2</code>. Hãy tiến qua các bước hoặc kéo thanh trượt <code>n</code> để khám phá chu kỳ số dư <code>mod 7</code>!`
          : `Tại <code>n = ${nIdx}</code> (<code>n mod 8 = ${activeSlot}</code>): <code>a_${nIdx} ≡ ${remCur} (mod 7)</code> • Trong <code>a₁..a_${nIdx}</code> có <b>${hitsSoFar}</b> số hạng chia hết cho 7.`;
      }

      sl.addEventListener('input', () => {
        nIdx = +sl.value;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        nIdx = [1, 2, 4, 6, 100][s] ?? 1;
        sl.value = String(nIdx);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 5. 410-4: PHƯƠNG TRÌNH HÀM ĐỐI HỢP f(x) + 2f(12/x) = 3x
  // ==========================================================================
  regVar(
    '410-4',
    'Phương Trình Hàm Đối Hợp Tự Nghịch Đảo x ⇄ 12/x Khóa Hệ Tuyến Tính',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phương trình hàm <code>f(x) + 2f(12/x) = 3x</code> (∀x ≠ 0) với phép đối hợp tự nghịch đảo <code>g(x) = 12/x</code>. Tính <code>f(3)</code>.',
      '👣 <b>Bước 1/4:</b> Thay <code>x = 3</code> thu được phương trình thứ nhất <code>(1): f(3) + 2f(4) = 9</code>.',
      '🔎 <b>Bước 2/4:</b> Thay điểm liên hợp <code>x = 12/3 = 4</code> thu được phương trình đóng kín <code>(2): f(4) + 2f(3) = 12</code>!',
      '📐 <b>Bước 3/4:</b> Khử <code>f(4)</code> bằng <code>2×(2) − (1)</code>: <code>3f(3) = 24 − 9 = 15</code> (tổng quát <code>f(x) = 24/x − x</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị cần tìm là <b>f(3) = 5</b> (kèm giá trị liên hợp <code>f(4) = 2</code>)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-410d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Chọn cặp liên hợp (x, 12/x): <b id="v33-410d-lbl" class="readout-mono">x = 3.00 ⇄ 4.00</b></span>
            <input id="v33-410d-sl" type="range" min="150" max="800" step="50" value="300" class="ctrl-slider" style="max-width:185px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-410d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-410d-svg');
      const sl = el.querySelector('#v33-410d-sl');
      let st = 0, xv = 3.0;
      const fx = x => 24 / x - x;

      function render() {
        const yv = 12 / xv;
        let leftInner = '';

        if (st < 3) {
          leftInner = `
            <circle cx="72" cy="134" r="28" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="2"/>
            <text x="72" y="131" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0ea5e9">x = ${xv.toFixed(1)}</text>
            <text x="72" y="147" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">f(${xv.toFixed(1)})</text>
            <circle cx="206" cy="134" r="28" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="2"/>
            <text x="206" y="131" text-anchor="middle" font-size="10.2" font-weight="900" fill="#7c3aed">12/x=${yv.toFixed(1)}</text>
            <text x="206" y="147" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">f(${yv.toFixed(1)})</text>
            <path d="M 96 112 Q 139 74 182 112" fill="none" stroke="${st >= 1 ? '#d97706' : 'var(--border-bright)'}" stroke-width="2"/>
            <text x="139" y="84" text-anchor="middle" font-size="9.1" font-weight="800" fill="${st >= 1 ? '#d97706' : 'var(--muted)'}">${st >= 1 ? '(1) f(3) + 2f(4) = 9' : 'g(x) = 12 / x'}</text>
            <path d="M 182 156 Q 139 194 96 156" fill="none" stroke="${st >= 2 ? '#10b981' : 'var(--border-bright)'}" stroke-width="2" stroke-dasharray="${st >= 2 ? '0' : '4 3'}"/>
            <text x="139" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="${st >= 2 ? '#10b981' : 'var(--muted)'}">${st >= 2 ? '(2) f(4) + 2f(3) = 12' : 'g(g(x)) = x (khép kín)'}</text>
          `;
        } else {
          const sx = x => 30 + ((x - 1.2) / 7.2) * 214;
          const sy = y => 176 - (clamp(y, -5.5, 15.5) / 16) * 102;
          let pts = '';
          for (let i = 0; i <= 50; i++) {
            const xi = 1.5 + (6.5 * i) / 50;
            pts += `${sx(xi).toFixed(1)},${sy(fx(xi)).toFixed(1)} `;
          }
          const zY = sy(0);
          leftInner = `
            <line x1="28" y1="${zY.toFixed(1)}" x2="248" y2="${zY.toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.3"/>
            <polyline points="${pts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>
            <line x1="${sx(xv).toFixed(1)}" y1="${sy(fx(xv)).toFixed(1)}" x2="${sx(yv).toFixed(1)}" y2="${sy(fx(yv)).toFixed(1)}" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.5"/>
            <circle cx="${sx(xv).toFixed(1)}" cy="${sy(fx(xv)).toFixed(1)}" r="4.6" fill="#d97706"/>
            <circle cx="${sx(yv).toFixed(1)}" cy="${sy(fx(yv)).toFixed(1)}" r="4.6" fill="#7c3aed"/>
            ${st >= 4 ? `
              <circle cx="${sx(3).toFixed(1)}" cy="${sy(5).toFixed(1)}" r="5.5" fill="#10b981" stroke="var(--fg)" stroke-width="1.3"/>
              <text x="${(sx(3) + 8).toFixed(1)}" y="${(sy(5) - 6).toFixed(1)}" font-size="9.3" font-weight="900" fill="#10b981">(3, 5) ★</text>
            ` : ''}
          `;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Cầu Đối Hợp x ⇄ 12/x Giải Phương Trình Hàm Đối Xứng</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">${st < 3 ? 'Chu trình đối hợp 2 bước khóa 2 ẩn' : 'Đồ thị hàm nghiệm f(x) = 24/x − x'}</text>
          ${leftInner}
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Điểm bất động tự liên hợp: x = √12 ≈ 3.46</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${st >= 3 ? `f(${xv.toFixed(1)})=${fx(xv).toFixed(2)}, f(${yv.toFixed(1)})=${fx(yv).toFixed(2)}` : `Cặp khóa: (${xv.toFixed(1)}, ${yv.toFixed(1)}) có tích = 12`}</text>
          ${cardSvg(
            'KHỬ LIÊN HỢP HỆ 2 PHƯƠNG TRÌNH',
            { t: 'Đồng nhất thức: f(x) + 2f(12/x) = 3x', c: 'var(--muted)' },
            { t: st >= 1 ? 'Thay x = 3 ⇒ (1): f(3) + 2f(4) = 9' : 'Bước 1: Thay giá trị cần tính x = 3', c: '#d97706' },
            { t: st >= 2 ? 'Thay x = 4 ⇒ (2): 2f(3) + f(4) = 12' : 'Bước 2: Thay phần tử đối hợp 12/3 = 4', c: '#10b981' },
            { t: st >= 3 ? 'Lấy 2×(2) − (1): 3·f(3) = 24 − 9 = 15' : 'Tổ hợp tuyến tính khử ẩn phụ f(4)', c: '#0ea5e9' },
            { t: st >= 3 ? 'Hàm tổng quát: f(x) = 24/x − x (∀x≠0)' : 'Mở rộng công thức nghiệm cho mọi x', c: '#7c3aed' },
            { t: st >= 4 ? 'Thử lại: 5 + 2·2 = 9 và 2 + 2·5 = 12 ✓' : 'Kiểm tra lại vào hệ ban đầu', c: 'var(--fg)' },
            st >= 4 ? '🎯 Giá trị chính xác: f(3) = 5' : 'Giải tìm giá trị của f(3)',
            st >= 4
          )}
        `;

        el.querySelector('#v33-410d-lbl').textContent = `x = ${xv.toFixed(2)} ⇄ ${yv.toFixed(2)}`;
        el.querySelector('#v33-410d-info').innerHTML = st < 3
          ? `Phép thế <code>x ↦ 12/x</code> ghép đôi <code>x = ${xv.toFixed(2)}</code> với <code>12/x = ${yv.toFixed(2)}</code> thành hệ 2 phương trình bậc nhất 2 ẩn.`
          : `Với <code>x = ${xv.toFixed(2)}</code>: <code>f(x) = ${fx(xv).toFixed(2)}</code> và <code>f(${yv.toFixed(2)}) = ${fx(yv).toFixed(2)}</code> ⇒ Kiểm tra <code>f(x)+2f(12/x) = ${(fx(xv) + 2 * fx(yv)).toFixed(2)} = 3x</code> ✓`;
      }

      sl.addEventListener('input', () => {
        xv = +sl.value / 100;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        xv = [3.0, 3.0, 4.0, 2.0, 3.0][s] ?? 3.0;
        sl.value = String(Math.round(xv * 100));
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 6. 411-2: CÂY NHỊ PHÂN HUFFMAN HÀN 5 CUỘN CÁP [3, 4, 5, 6, 9]
  // ==========================================================================
  regVar(
    '411-2',
    'Cây Nhị Phân Tham Lam Huffman: Bài Toán Hàn Nối Năm Cuộn Cáp Quang',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> 5 cuộn cáp rời <code>{3, 4, 5, 6, 9}</code> (m); chi phí mỗi mối hàn hai cuộn <code>a, b</code> bằng đúng <code>a + b</code> đô-la.',
      '👣 <b>Bước 1/4:</b> Hàn 2 cuộn ngắn nhất <code>3 + 4 = 7</code> (tốn <b>7$</b>) → Kho cáp còn <code>{5, 6, 7, 9}</code>!',
      '🔎 <b>Bước 2/4:</b> Trong <code>{5, 6, 7, 9}</code>, hai cuộn ngắn nhất là <b>5 và 6</b> (tránh bẫy nối tiếp <code>7 + 5</code>!) → Hàn <code>5 + 6 = 11</code> (tốn <b>11$</b>)!',
      '📐 <b>Bước 3/4:</b> Trong <code>{7, 9, 11}</code> hàn <code>7 + 9 = 16</code> (tốn <b>16$</b>), rồi hàn nốt mối cuối <code>11 + 16 = 27</code> (tốn <b>27$</b>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cây Huffman cân bằng đạt tổng chi phí nhỏ nhất <b>7 + 11 + 16 + 27 = 61 đô-la</b> (so với nối tuần tự 64$)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-411b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Mô phỏng lượt hàn Huffman (0..4) / So bẫy (5): <b id="v33-411b-lbl" class="readout-mono">Lượt 0</b></span>
            <input id="v33-411b-sl" type="range" min="0" max="5" step="1" value="0" class="ctrl-slider" style="max-width:170px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-411b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-411b-svg');
      const sl = el.querySelector('#v33-411b-sl');
      let st = 0, stepK = 0;

      // Planar crossing-free leaf order: (3, 4, 9, 5, 6)
      const leaves = [
        { v: '3', x: 42, y: 206 },
        { v: '4', x: 82, y: 206 },
        { v: '9', x: 130, y: 206 },
        { v: '5', x: 180, y: 206 },
        { v: '6', x: 222, y: 206 }
      ];

      function render() {
        const k = stepK === 5 ? 4 : stepK;
        const showTrap = stepK === 5;
        let edges = '', nodes = '';

        if (k >= 1) {
          edges += `<line x1="42" y1="194" x2="62" y2="168" stroke="#0ea5e9" stroke-width="2"/><line x1="82" y1="194" x2="62" y2="168" stroke="#0ea5e9" stroke-width="2"/>`;
          nodes += `<rect x="46" y="148" width="32" height="21" rx="6" fill="rgba(14,165,233,0.2)" stroke="#0ea5e9" stroke-width="1.6"/><text x="62" y="162" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0ea5e9">7$</text>`;
        }
        if (k >= 2) {
          edges += `<line x1="180" y1="194" x2="201" y2="168" stroke="#7c3aed" stroke-width="2"/><line x1="222" y1="194" x2="201" y2="168" stroke="#7c3aed" stroke-width="2"/>`;
          nodes += `<rect x="184" y="148" width="34" height="21" rx="6" fill="rgba(124,58,237,0.2)" stroke="#7c3aed" stroke-width="1.6"/><text x="201" y="162" text-anchor="middle" font-size="9.2" font-weight="900" fill="#7c3aed">11$</text>`;
        }
        if (k >= 3) {
          edges += `<line x1="62" y1="148" x2="96" y2="122" stroke="#d97706" stroke-width="2"/><line x1="130" y1="194" x2="96" y2="122" stroke="#d97706" stroke-width="2"/>`;
          nodes += `<rect x="79" y="102" width="34" height="21" rx="6" fill="rgba(217,119,6,0.2)" stroke="#d97706" stroke-width="1.6"/><text x="96" y="116" text-anchor="middle" font-size="9.2" font-weight="900" fill="#d97706">16$</text>`;
        }
        if (k >= 4) {
          edges += `<line x1="96" y1="102" x2="148" y2="79" stroke="#10b981" stroke-width="2.2"/><line x1="201" y1="148" x2="148" y2="79" stroke="#10b981" stroke-width="2.2"/>`;
          nodes += `<rect x="129" y="58" width="38" height="22" rx="6" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/><text x="148" y="73" text-anchor="middle" font-size="9.5" font-weight="900" fill="#10b981">27$</text>`;
        }

        leaves.forEach(lf => {
          nodes += `
            <circle cx="${lf.x}" cy="${lf.y}" r="13.5" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
            <text x="${lf.x}" y="${lf.y + 3.5}" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">${lf.v}</text>
          `;
        });

        const costArr = [0, 7, 18, 34, 61];
        const pools = ['{3, 4, 5, 6, 9}', '{5, 6, 7, 9}', '{7, 9, 11}', '{11, 16}', '{27} (Hoàn tất)'];

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Cây Nhị Phân Huffman Hàn 5 Cuộn Cáp [3, 4, 5, 6, 9]</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="${showTrap ? '#e11d48' : '#0ea5e9'}">${showTrap ? 'Bẫy hàn tuần tự: 7+12+18+27 = 64$ (> 61$)' : 'Luôn rút 2 cuộn ngắn nhất trong Min-Heap'}</text>
          ${edges}
          ${nodes}
          <text x="139" y="233" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Kho cáp hiện tại: ${pools[k]}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="900" fill="${k === 4 ? '#10b981' : 'var(--fg)'}">Chi phí cộng dồn (${k}/4 mối hàn): ${costArr[k]} USD</text>
          ${cardSvg(
            'THUẬT TOÁN THAM LAM HUFFMAN',
            { t: 'Chi phí mỗi lá = độ dài × độ sâu trên cây', c: 'var(--muted)' },
            { t: st >= 1 ? 'Mối 1: min(3, 4) → 7m (tốn 7$)' : 'Bước 1: Chọn cặp cuộn ngắn nhất đầu tiên', c: '#0ea5e9' },
            { t: st >= 2 ? 'Mối 2: min(5, 6) → 11m (tốn 11$)' : 'Bước 2: So sánh cuộn mới 7m với {5, 6, 9}', c: '#7c3aed' },
            { t: st >= 3 ? 'Mối 3: min(7, 9) → 16m (tốn 16$)' : 'Bước 3: Ghép 2 cuộn ngắn nhất của {7,9,11}', c: '#d97706' },
            { t: st >= 3 ? 'Mối 4: 11 + 16 → 27m (tốn 27$)' : 'Bước 4: Hàn hai nhánh cuối thành 27m', c: '#10b981' },
            { t: st >= 4 ? 'Bẫy nối tiếp (((3+4)+5)+6)+9 tốn 64$' : 'Cây cân bằng giảm độ sâu các cuộn dài', c: st >= 4 ? '#e11d48' : 'var(--fg)' },
            st >= 4 ? '🎯 Tổng nhỏ nhất: 61 đô-la' : 'Cộng chi phí của cả 4 mối hàn',
            st >= 4
          )}
        `;

        el.querySelector('#v33-411b-lbl').textContent = showTrap ? 'So sánh Bẫy 64$' : `Lượt ${k}/4`;
        el.querySelector('#v33-411b-info').innerHTML = showTrap
          ? `Hàn tuần tự từ trái qua phải tốn <code>7 + 12 + 18 + 27 = 64$</code>, đắt hơn cây Huffman cân bằng (<code>7 + 11 + 16 + 27 = 61$</code>) đúng <b>3$</b>!`
          : `Sau <code>${k}/4</code> mối hàn: kho cáp còn <code>${pools[k]}</code>, chi phí tích lũy = <b>${costArr[k]} đô-la</b>.`;
      }

      sl.addEventListener('input', () => {
        stepK = +sl.value;
        if (st === 0 && stepK > 0) st = Math.min(4, stepK);
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        stepK = [0, 1, 2, 3, 4][s] ?? 0;
        sl.value = String(stepK);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 7. 411-3: ĐỔI TIỀN QUY HOẠCH ĐỘNG vs THAM LAM {1, 6, 10} CHO 28 ĐỒNG
  // ==========================================================================
  regVar(
    '411-3',
    'Tham Lam Đối Đầu Quy Hoạch Động: Bài Toán Đổi Xu Hệ Mệnh Giá {1, 6, 10}',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Máy cần trả chính xác <code>28 đồng</code> từ ba mệnh giá <code>{1, 6, 10}</code> với tổng số đồng xu ít nhất.',
      '🚫 <b>Bước 1/4:</b> Bẫy Tham lam bốc đồng 10 tối đa: <code>10 + 10 + 6 + 1 + 1 = 28</code> tốn tới <b>5 đồng xu</b>!',
      '🔎 <b>Bước 2/4:</b> Lấp bảng Quy hoạch động <code>dp[x]</code>: phát hiện các mốc đẹp <code>dp[18] = 3</code> (<code>6+6+6</code>) và <code>dp[22] = 3</code> (<code>10+6+6</code>)!',
      '📐 <b>Bước 3/4:</b> Công thức truy hồi tại <code>x = 28</code>: <code>dp[28] = 1 + min(dp[27], dp[22], dp[18]) = 1 + min(4, 3, 3) = 4</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phương án tối ưu gồm <b>4 đồng xu</b> (<code>10 + 6 + 6 + 6 = 28</code>)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-411c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử số tiền X (1..30 đồng): <b id="v33-411c-lbl" class="readout-mono">X = 28đ</b></span>
            <input id="v33-411c-sl" type="range" min="1" max="30" step="1" value="28" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-411c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-411c-svg');
      const sl = el.querySelector('#v33-411c-sl');
      let st = 0, amt = 28;

      const dp = new Array(31).fill(99);
      const choice = new Array(31).fill(1);
      dp[0] = 0;
      for (let x = 1; x <= 30; x++) {
        for (const c of [1, 6, 10]) {
          if (x >= c && dp[x - c] + 1 < dp[x]) {
            dp[x] = dp[x - c] + 1;
            choice[x] = c;
          }
        }
      }
      function getDpCoins(x) {
        const res = [];
        let cur = x;
        while (cur > 0) { res.push(choice[cur]); cur -= choice[cur]; }
        return res.sort((a, b) => b - a);
      }
      function getGreedyCoins(x) {
        const res = [];
        let cur = x;
        for (const c of [10, 6, 1]) {
          while (cur >= c) { res.push(c); cur -= c; }
        }
        return res;
      }

      function render() {
        const gCoins = getGreedyCoins(amt);
        const dCoins = getDpCoins(amt);
        let viz = '';

        if (st === 0) {
          const denoms = [
            { v: '1đ', x: 72, c: '#0ea5e9' },
            { v: '6đ', x: 139, c: '#7c3aed' },
            { v: '10đ', x: 206, c: '#d97706' }
          ];
          denoms.forEach(d => {
            viz += `<circle cx="${d.x}" cy="116" r="22" fill="var(--card)" stroke="${d.c}" stroke-width="2"/><text x="${d.x}" y="120" text-anchor="middle" font-size="10.5" font-weight="900" fill="${d.c}">${d.v}</text>`;
          });
          viz += `<rect x="46" y="164" width="186" height="34" rx="8" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9"/><text x="139" y="185" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">Mục tiêu: Trả đúng ${amt} đồng</text>`;
        } else {
          // Row 1: Greedy coins
          viz += `<text x="28" y="75" font-size="9.1" font-weight="900" fill="#e11d48">Tham lam (${gCoins.length} xu):</text>`;
          gCoins.slice(0, 7).forEach((c, idx) => {
            const cx = 42 + idx * 30;
            viz += `<circle cx="${cx}" cy="98" r="12.5" fill="rgba(225,29,72,0.14)" stroke="#e11d48" stroke-width="1.4"/><text x="${cx}" y="102" text-anchor="middle" font-size="9.0" font-weight="900" fill="#e11d48">${c}</text>`;
          });

          if (st >= 2) {
            const cells = [6, 12, 18, 22, 27];
            cells.forEach((v, idx) => {
              const bx = 28 + idx * 44;
              const hi = (v === 18 || v === 22);
              viz += `
                <rect x="${bx}" y="124" width="40" height="32" rx="5" fill="${hi ? 'rgba(14,165,233,0.18)' : 'var(--card)'}" stroke="${hi ? '#0ea5e9' : 'var(--border)'}" stroke-width="1.3"/>
                <text x="${bx + 20}" y="137" text-anchor="middle" font-size="8.4" font-weight="800" fill="var(--muted)">dp[${v}]</text>
                <text x="${bx + 20}" y="151" text-anchor="middle" font-size="9.3" font-weight="900" fill="${hi ? '#0ea5e9' : 'var(--fg)'}">${dp[v]}</text>
              `;
            });
          }

          if (st >= 3) {
            viz += `<text x="28" y="177" font-size="9.1" font-weight="900" fill="#10b981">Quy hoạch động (${st >= 4 ? dCoins.length + ' xu ★' : '1 + min(...) = ' + dCoins.length}):</text>`;
          }
          if (st >= 4) {
            dCoins.slice(0, 7).forEach((c, idx) => {
              const cx = 42 + idx * 32;
              viz += `<circle cx="${cx}" cy="200" r="13.5" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.7"/><text x="${cx}" y="204" text-anchor="middle" font-size="9.4" font-weight="900" fill="#10b981">${c}</text>`;
            });
          } else if (st === 3) {
            viz += `<rect x="34" y="185" width="210" height="26" rx="6" fill="rgba(124,58,237,0.14)" stroke="#7c3aed"/><text x="139" y="202" text-anchor="middle" font-size="9.1" font-weight="900" fill="#7c3aed">dp[28] = 1 + min(dp[27], dp[22], dp[18])</text>`;
          }
        }

        const beat = gCoins.length > dCoins.length;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Phản Ví Dụ Tham Lam vs Quy Hoạch Động: Xu {1, 6, 10}</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">Đối chiếu số đồng xu trả cho X = ${amt} đồng</text>
          ${viz}
          <text x="139" y="233" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">${st === 0 ? '3 mệnh giá không chia hết bội nhau (6 ∤ 10)' : (beat ? 'Phát hiện bẫy: Tham lam tốn nhiều xu hơn DP!' : 'Tại mức X này Tham lam trùng kết quả DP')}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${st === 0 ? 'Cần tìm số xu tối thiểu cho X = ' + amt + 'đ' : `X = ${amt}đ: Tham lam = ${gCoins.length} xu | DP = ${dCoins.length} xu`}</text>
          ${cardSvg(
            'QUY HOẠCH ĐỘNG ĐỔI TIỀN dp[X]',
            { t: 'Mệnh giá xu: C = {1, 6, 10} (vô hạn)', c: 'var(--muted)' },
            { t: st >= 1 ? 'Tham lam 28 = 10+10+6+1+1 (5 xu ✗)' : 'Thử chiến lược bốc xu lớn nhất trước', c: '#e11d48' },
            { t: st >= 2 ? 'Cơ sở DP: dp[0]=0, dp[6]=1, dp[10]=1' : 'Xây bảng quy hoạch động từ nhỏ tới lớn', c: '#0ea5e9' },
            { t: st >= 2 ? 'Mốc trung gian: dp[18]=3, dp[22]=3' : 'Tìm các tổng con dùng toàn xu 6 và 10', c: '#7c3aed' },
            { t: st >= 3 ? 'dp[28] = 1 + min(dp[27],dp[22],dp[18])' : 'Xét cả 3 nhánh đồng xu cuối cùng', c: '#d97706' },
            { t: st >= 4 ? 'Tối ưu: 28 = 10 + 6 + 6 + 6 ✓' : 'Truy vết tổ hợp đồng xu đạt cực tiểu', c: '#10b981' },
            st >= 4 ? '🎯 Ít nhất: 4 đồng xu' : 'Xác định giá trị dp[28]',
            st >= 4
          )}
        `;

        el.querySelector('#v33-411c-lbl').textContent = `X = ${amt}đ`;
        el.querySelector('#v33-411c-info').innerHTML = st === 0
          ? `Hệ xu <code>{1, 6, 10}</code> không chuẩn tắc vì <code>6 + 6 = 12 &gt; 10 + 1</code>. Tiến từng bước để xem Quy hoạch động đánh bại Tham lam!`
          : `Với <code>X = ${amt}đ</code>: Tham lam dùng <b>${gCoins.length} xu</b> (<code>${gCoins.join('+')}</code>) • Quy hoạch động dùng <b>${dCoins.length} xu</b> (<code>${dCoins.join('+')}</code>).`;
      }

      sl.addEventListener('input', () => {
        amt = +sl.value;
        if (st === 0) st = 4;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        amt = 28;
        sl.value = '28';
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 8. 413-2: MỞ RỘNG CHUYÊN LAM SƠN (n = 12): ƯỚC d | 3n² ĐỂ n² + d CHÍNH PHƯƠNG
  // ==========================================================================
  regVar(
    '413-2',
    'Mở Rộng Chuyên Lam Sơn: Tìm Ước d Của 3n² Để n² + d Là Số Chính Phương',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>n = 12</code> (<code>n² = 144, 3n² = 432</code>); tìm ước nguyên dương <code>d | 432</code> sao cho <code>144 + d = m²</code> là số chính phương!',
      '👣 <b>Bước 1/4:</b> Đặt thương nguyên dương <code>k = 3n² / d ≥ 1</code> (<code>kd = 3n²</code>), nhân hai vế với <code>k²</code>: <b>n²(k² + 3k) = (km)² ⇒ k² + 3k = t²</b>!',
      '🔎 <b>Bước 2/4:</b> Kẹp giữa hai bình phương liên tiếp: với mọi <b>k ≥ 2</b>, luôn có <code>(k + 1)² &lt; k² + 3k &lt; (k + 2)²</code> (rơi trọn vào khe hở vô nghiệm)!',
      '📐 <b>Bước 3/4:</b> Duy nhất tại <b>k = 1</b> biểu thức thoát khỏi khe kẹp vì chạm đúng biên dưới: <code>1² + 3(1) = 4 = 2²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với <code>k = 1</code> và <code>n = 12</code>: <b>d = 3n² / 1 = 432</b> (kiểm tra: <code>144 + 432 = 576 = 24²</code> ✓)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-413b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Dò thương số k = 432 / d: <b id="v33-413b-lbl" class="readout-mono">k = 2 (d = 216)</b></span>
            <input id="v33-413b-sl" type="range" min="0" max="9" step="1" value="1" class="ctrl-slider" style="max-width:185px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-413b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-413b-svg');
      const sl = el.querySelector('#v33-413b-sl');
      const ks = [1, 2, 3, 4, 6, 8, 9, 12, 16, 18];
      let st = 0, idx = 1;

      function render() {
        const k = ks[idx];
        const d = 432 / k;
        const val = k * k + 3 * k;
        const lo = (k + 1) * (k + 1);
        const hi = (k + 2) * (k + 2);
        const sumSq = 144 + d;

        // Plot sqrt(k^2 + 3k) vs (k+1) and (k+2) for k in 1..6 (linear & crisp!)
        const sx = u => 38 + ((u - 0.8) / 5.5) * 198;
        const sy = v => 206 - ((v - 1.5) / 7.0) * 136;
        let loLine = '', hiLine = '', midPts = '';
        for (let i = 0; i <= 40; i++) {
          const u = 1 + (5 * i) / 40;
          loLine += `${sx(u).toFixed(1)},${sy(u + 1).toFixed(1)} `;
          hiLine += `${sx(u).toFixed(1)},${sy(u + 2).toFixed(1)} `;
          midPts += `${sx(u).toFixed(1)},${sy(Math.sqrt(u * u + 3 * u)).toFixed(1)} `;
        }

        let dots = '';
        for (let u = 1; u <= 6; u++) {
          const sv = Math.sqrt(u * u + 3 * u);
          const col = (u === 1 && st >= 3) ? '#10b981' : (u >= 2 && st >= 2 ? '#e11d48' : '#0ea5e9');
          dots += `<circle cx="${sx(u).toFixed(1)}" cy="${sy(sv).toFixed(1)}" r="${u === 1 && st >= 3 ? 5.2 : 3.7}" fill="${col}"/>`;
        }
        const pk = Math.min(6, k);

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Kẹp Bình Phương Liên Tiếp: (k+1)² ≤ k² + 3k &lt; (k+2)²</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">${st === 0 ? 'Đặt k = 432 / d để kiểm tra 144 + d = m²' : 'Đường √(k²+3k) nằm kẹp giữa k+1 và k+2'}</text>
          ${st >= 2 ? `<polygon points="${loLine.trim()} ${sx(6).toFixed(1)},${sy(8).toFixed(1)} ${sx(1).toFixed(1)},${sy(3).toFixed(1)}" fill="rgba(225,29,72,0.10)"/>` : ''}
          ${st >= 2 ? `<polyline points="${loLine.trim()}" fill="none" stroke="#d97706" stroke-width="1.7" stroke-dasharray="4 3"/>` : ''}
          ${st >= 2 ? `<polyline points="${hiLine.trim()}" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4 3"/>` : ''}
          ${st >= 1 ? `<polyline points="${midPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>` : ''}
          ${st >= 1 ? dots : `<rect x="44" y="102" width="190" height="58" rx="8" fill="var(--card)" stroke="var(--border)"/><text x="139" y="126" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">n = 12 ⇒ n² = 144, 3n² = 432</text><text x="139" y="146" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">Tìm ước d | 432 sao cho 144 + d = m²</text>`}
          ${st >= 1 ? `<circle cx="${sx(pk).toFixed(1)}" cy="${sy(Math.sqrt(pk * pk + 3 * pk)).toFixed(1)}" r="5.6" fill="none" stroke="#7c3aed" stroke-width="1.8"/>` : ''}
          ${st >= 3 ? `<text x="${(sx(1) + 8).toFixed(1)}" y="${(sy(2) + 12).toFixed(1)}" font-size="9.1" font-weight="900" fill="#10b981">k=1: √4=2 ★</text>` : ''}
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">k=${k} ⇒ k²+3k=${val} vs [${lo}, ${hi}]</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="${k === 1 && st >= 3 ? '#10b981' : 'var(--fg)'}">d = 432/${k} = ${d} ⇒ 144 + d = ${sumSq}</text>
          ${cardSvg(
            'ĐỔI BIẾN THƯƠNG SỐ & KẸP BẬC HAI',
            { t: 'Cho n = 12: n² = 144, 3n² = 432, d | 432', c: 'var(--muted)' },
            { t: st >= 1 ? 'Đặt k = 3n²/d ∈ ℤ⁺ ⇒ k² + 3k = t²' : 'Đưa ước d về thương nguyên dương k', c: '#0ea5e9' },
            { t: st >= 2 ? 'Với k ≥ 2: (k+1)² < k²+3k < (k+2)²' : 'So sánh k² + 3k với (k+1)² và (k+2)²', c: '#e11d48' },
            { t: st >= 2 ? '⇒ Không tồn tại bình phương khi k ≥ 2' : 'Loại toàn bộ nhánh thương số k ≥ 2', c: 'var(--fg)' },
            { t: st >= 3 ? 'Tại k = 1: 1² + 3·1 = 4 = 2² (Nhận!)' : 'Kiểm tra điểm biên duy nhất k = 1', c: '#10b981' },
            { t: st >= 4 ? 'd = 432/1 = 432 ⇒ 144+432 = 576 = 24²' : 'Tính ước số d ứng với thương k = 1', c: '#7c3aed' },
            st >= 4 ? '🎯 Ước duy nhất: d = 432' : 'Kết luận giá trị nguyên dương d',
            st >= 4
          )}
        `;

        el.querySelector('#v33-413b-lbl').textContent = `k = ${k} (d = ${d})`;
        el.querySelector('#v33-413b-info').innerHTML = st === 0
          ? `Đang thử ước <code>d = ${d}</code> của <code>432</code>: <code>144 + ${d} = ${sumSq}</code>. Tiến qua các bước để dùng phép kẹp bình phương liên tiếp!`
          : (k === 1
            ? `Tại <b>k = 1</b>: <code>k² + 3k = 4 = 2²</code> chạm đúng <code>(k+1)²</code> ⇒ <b>d = 432</b> cho <code>144 + 432 = 576 = 24²</code> ✓`
            : `Tại <code>k = ${k} ≥ 2</code>: <code>(k+1)² = ${lo} &lt; ${val} &lt; ${hi} = (k+2)²</code> ⇒ <code>144 + ${d} = ${sumSq}</code> không thể chính phương!`);
      }

      sl.addEventListener('input', () => {
        idx = +sl.value;
        if (st === 0) st = 2;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        idx = [1, 2, 1, 0, 0][s] ?? 0;
        sl.value = String(idx);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 9. 413-3: ĐỀ CHUYÊN PHAN BỘI CHÂU 2024–2025: x³ = 4y³ + x²y + y + 1
  // ==========================================================================
  regVar(
    '413-3',
    'Đề Chuyên Phan Bội Châu: Phân Tích Đồng Bậc Phương Trình Bậc Ba Nghiệm Nguyên',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đề Chuyên Phan Bội Châu 2024–2025: Tìm số cặp nghiệm nguyên <code>(x, y) ∈ ℤ²</code> của <code>x³ = 4y³ + x²y + y + 1</code>.',
      '👣 <b>Bước 1/4:</b> Gom nhóm đồng bậc bậc ba sang vế trái và phân tích nhân tử: <b>(x − 2y)(x² + xy + 2y²) = y + 1</b>!',
      '🔎 <b>Bước 2/4:</b> Xét riêng điểm triệt tiêu <code>y + 1 = 0 ⇔ y = −1</code>: do <code>x² + xy + 2y² &gt; 0</code> nên <code>x − 2y = 0 ⇒ x = −2</code> cho nghiệm <b>(−2, −1)</b>!',
      '📐 <b>Bước 3/4:</b> Khi <code>y ≠ −1</code> thì <code>|x − 2y| ≥ 1</code> ⇒ Parabol <code>7y²/4 ≤ x² + xy + 2y² ≤ |y + 1|</code> vượt đường bậc nhất, khóa chặt <code>y ∈ {0, 1}</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử <code>y = 0 ⇒ x = 1</code>; <code>y = 1</code> vô nghiệm ⇒ Có chính xác <b>2 cặp nghiệm nguyên</b> <code>(−2, −1)</code> và <code>(1, 0)</code>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-413c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Quét ứng viên nguyên y ∈ [−4, 4]: <b id="v33-413c-lbl" class="readout-mono">y = 0</b></span>
            <input id="v33-413c-sl" type="range" min="-4" max="4" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-413c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-413c-svg');
      const sl = el.querySelector('#v33-413c-sl');
      let st = 0, yv = 0;

      const sx = y => 139 + (y / 3.6) * 98;
      const sy = v => 204 - (clamp(v, 0, 14) / 14) * 132;

      function render() {
        let parPts = '', linPts = '';
        for (let i = 0; i <= 56; i++) {
          const u = -3.4 + (6.8 * i) / 56;
          parPts += `${sx(u).toFixed(1)},${sy(1.75 * u * u).toFixed(1)} `;
          linPts += `${sx(u).toFixed(1)},${sy(Math.abs(u + 1)).toFixed(1)} `;
        }
        const qVal = 1.75 * yv * yv;
        const lVal = Math.abs(yv + 1);

        let marks = '';
        if (st >= 2) {
          marks += `
            <circle cx="${sx(-1).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="5" fill="#10b981" stroke="var(--fg)" stroke-width="1.2"/>
            <text x="${(sx(-1) - 7).toFixed(1)}" y="${(sy(0) - 10).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="900" fill="#10b981">(−2, −1) ★</text>
          `;
        }
        if (st >= 3) {
          marks += `<rect x="${(sx(-0.4)).toFixed(1)}" y="68" width="${(sx(1.3) - sx(-0.4)).toFixed(1)}" height="136" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-dasharray="3 2"/>`;
        }
        if (st >= 4) {
          marks += `
            <circle cx="${sx(0).toFixed(1)}" cy="${sy(1).toFixed(1)}" r="5" fill="#10b981" stroke="var(--fg)" stroke-width="1.2"/>
            <text x="${(sx(0) + 8).toFixed(1)}" y="${(sy(1) - 8).toFixed(1)}" font-size="9.0" font-weight="900" fill="#10b981">(1, 0) ★</text>
            <circle cx="${sx(1).toFixed(1)}" cy="${sy(1.75).toFixed(1)}" r="4.2" fill="#e11d48"/>
          `;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đề Chuyên Phan Bội Châu: (x − 2y)(x² + xy + 2y²) = y + 1</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">${st >= 3 ? 'Parabol 7y²/4 (lam) đè bẹp |y + 1| (cam)' : 'Tách nhân tử đồng bậc &amp; xét mốc y + 1 = 0'}</text>
          <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="${sx(0).toFixed(1)}" y1="66" x2="${sx(0).toFixed(1)}" y2="210" stroke="rgba(148,163,184,0.38)" stroke-width="1.1"/>
          <polyline points="${linPts.trim()}" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
          ${st >= 1 ? `<polyline points="${parPts.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>` : ''}
          ${marks}
          <line x1="${sx(yv).toFixed(1)}" y1="${sy(0).toFixed(1)}" x2="${sx(yv).toFixed(1)}" y2="${sy(Math.max(qVal, lVal)).toFixed(1)}" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3 2"/>
          <circle cx="${sx(yv).toFixed(1)}" cy="${sy(lVal).toFixed(1)}" r="3.8" fill="#d97706"/>
          ${st >= 1 ? `<circle cx="${sx(yv).toFixed(1)}" cy="${sy(qVal).toFixed(1)}" r="3.8" fill="#0ea5e9"/>` : ''}
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Tại y = ${yv}: 7y²/4 = ${qVal.toFixed(2)} so với |y+1| = ${lVal}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${yv === -1 ? 'y = −1: VP = 0 ⇒ x = 2y = −2' : (qVal <= lVal ? 'Miền khả dĩ 7y²/4 ≤ |y+1| (cần thử x)' : 'Loại ngay vì 7y²/4 > |y+1| (khi y ≠ −1)')}</text>
          ${cardSvg(
            'NHÂN TỬ ĐỒNG BẬC & ĐÁNH GIÁ BẬC 2',
            { t: 'Chuyển vế: x³ − x²y − 4y³ = y + 1', c: 'var(--muted)' },
            { t: st >= 1 ? '⇔ (x − 2y)(x² + xy + 2y²) = y + 1' : 'Phân tích vế trái thành nhân tử đồng bậc', c: '#0ea5e9' },
            { t: st >= 2 ? 'TH1 (y = −1): VP = 0 ⇒ x = 2y = −2 ✓' : 'Xét trường hợp vế phải triệt tiêu y = −1', c: '#10b981' },
            { t: st >= 3 ? 'TH2 (y ≠ −1): |x − 2y| ≥ 1' : 'Khi y ≠ −1 thì |x − 2y| là số nguyên ≥ 1', c: '#d97706' },
            { t: st >= 3 ? '⇒ |y + 1| ≥ (x+y/2)² + 7y²/4 ≥ 7y²/4' : 'Đánh giá cận dưới bình phương đủ', c: '#7c3aed' },
            { t: st >= 4 ? '7y² ≤ 4|y+1| ⇒ y∈{0,1} ⇒ chỉ (1,0) thỏa' : 'Giải bất phương trình bậc hai khóa miền y', c: 'var(--fg)' },
            st >= 4 ? '🎯 Đúng 2 nghiệm: (−2,−1), (1,0)' : 'Đếm tổng số cặp nghiệm nguyên (x, y)',
            st >= 4
          )}
        `;

        el.querySelector('#v33-413c-lbl').textContent = `y = ${yv}`;
        if (st === 0) {
          el.querySelector('#v33-413c-info').innerHTML = `Đang xét lát cắt <code>y = ${yv}</code> cho phương trình bậc ba hai ẩn. Bấm tiếp để tách nhân tử đồng bậc!`;
        } else if (yv === -1) {
          el.querySelector('#v33-413c-info').innerHTML = `Tại <code>y = −1</code>: <code>y + 1 = 0</code> và <code>x² − x + 2 &gt; 0</code> ⇒ bắt buộc <code>x = 2y = −2</code> ⇒ Nghiệm <b>(−2, −1)</b> ✓`;
        } else if (yv === 0) {
          el.querySelector('#v33-413c-info').innerHTML = `Tại <code>y = 0</code>: <code>7y²/4 = 0 ≤ 1</code>, thay vào đề được <code>x³ = 1 ⇒ x = 1</code> ⇒ Nghiệm <b>(1, 0)</b> ✓`;
        } else if (yv === 1) {
          el.querySelector('#v33-413c-info').innerHTML = `Tại <code>y = 1</code>: <code>7y²/4 = 1.75 ≤ 2</code>, nhưng <code>(x−2)(x²+x+2) = 2</code> không có nghiệm nguyên <code>x</code> ✗`;
        } else {
          el.querySelector('#v33-413c-info').innerHTML = `Tại <code>y = ${yv}</code>: cận dưới <code>7y²/4 = ${qVal.toFixed(2)} &gt; |y + 1| = ${lVal}</code> ⇒ Vô nghiệm nguyên!`;
        }
      }

      sl.addEventListener('input', () => {
        yv = +sl.value;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        yv = [0, 2, -1, 1, 0][s] ?? 0;
        sl.value = String(yv);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 10. 413-4: KẸP GIỮA HAI LẬP PHƯƠNG x³ + 2x² + 3x + 2 = y³ TRÊN ℤ
  // ==========================================================================
  regVar(
    '413-4',
    'Nguyên Lý Kẹp Giữa Hai Lập Phương Liên Tiếp Cho Phương Trình Bậc Ba Trên ℤ',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm mọi nghiệm nguyên <code>(x, y) ∈ ℤ²</code> của <code>y³ = x³ + 2x² + 3x + 2</code> và tính tổng các giá trị <code>y</code>.',
      '👣 <b>Bước 1/4:</b> Cận dưới <code>x³</code>: hiệu <code>y³ − x³ = 2(x + 3/4)² + 7/8 &gt; 0</code> với <b>MỌI x ∈ ℝ</b> ⇒ Luôn có <b>y &gt; x</b>!',
      '🔎 <b>Bước 2/4:</b> Cận trên <code>(x + 1)³</code>: hiệu <code>(x + 1)³ − y³ = x² − 1 &gt; 0</code> với mọi <b>|x| ≥ 2</b> ⇒ <b>y &lt; x + 1</b>!',
      '📐 <b>Bước 3/4:</b> Với mọi <code>|x| ≥ 2</code>, số nguyên <code>y</code> bị kẹp chặt trong khoảng đơn vị <code>x &lt; y &lt; x + 1</code> (vô nghiệm), chỉ còn cửa sổ <code>x ∈ {−1, 0, 1}</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử <code>x = −1 ⇒ (−1, 0)</code>; <code>x = 0 ⇒ y³ = 2</code> (loại); <code>x = 1 ⇒ (1, 2)</code> ⇒ Tổng các giá trị <code>y</code> là <b>0 + 2 = 2</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-413d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử hoành độ nguyên x ∈ [−4, 4]: <b id="v33-413d-lbl" class="readout-mono">x = 0</b></span>
            <input id="v33-413d-sl" type="range" min="-4" max="4" step="1" value="0" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-413d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-413d-svg');
      const sl = el.querySelector('#v33-413d-sl');
      let st = 0, xv = 0;

      const poly = x => x * x * x + 2 * x * x + 3 * x + 2;
      const sx = x => 139 + (x / 4.2) * 102;
      const sy = y => 146 - (y / 5.2) * 76;

      function render() {
        let crv = '', loL = '', hiL = '';
        for (let i = 0; i <= 60; i++) {
          const u = -3.8 + (7.6 * i) / 60;
          crv += `${sx(u).toFixed(1)},${sy(Math.cbrt(poly(u))).toFixed(1)} `;
          loL += `${sx(u).toFixed(1)},${sy(u).toFixed(1)} `;
          hiL += `${sx(u).toFixed(1)},${sy(u + 1).toFixed(1)} `;
        }

        const pv = poly(xv);
        const yReal = Math.cbrt(pv);
        let ann = '';
        if (st >= 3) {
          ann += `<rect x="${sx(-1.35).toFixed(1)}" y="62" width="${(sx(1.35) - sx(-1.35)).toFixed(1)}" height="150" fill="rgba(16,185,129,0.09)" stroke="#10b981" stroke-dasharray="3 2"/>`;
        }
        if (st >= 4) {
          ann += `
            <circle cx="${sx(-1).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="5" fill="#10b981" stroke="var(--fg)" stroke-width="1.2"/>
            <text x="${(sx(-1) - 8).toFixed(1)}" y="${(sy(0) - 6).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="900" fill="#10b981">(−1, 0)</text>
            <circle cx="${sx(1).toFixed(1)}" cy="${sy(2).toFixed(1)}" r="5" fill="#10b981" stroke="var(--fg)" stroke-width="1.2"/>
            <text x="${(sx(1) + 8).toFixed(1)}" y="${(sy(2) - 4).toFixed(1)}" font-size="9.0" font-weight="900" fill="#10b981">(1, 2)</text>
          `;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Kẹp Hai Lập Phương: x³ &lt; x³+2x²+3x+2 &lt; (x+1)³</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Đồ thị y = ∛(x³+2x²+3x+2) và dải kẹp (x, x+1)</text>
          <line x1="28" y1="${sy(0).toFixed(1)}" x2="250" y2="${sy(0).toFixed(1)}" stroke="var(--border-bright)" stroke-width="1.2"/>
          <line x1="${sx(0).toFixed(1)}" y1="62" x2="${sx(0).toFixed(1)}" y2="214" stroke="rgba(148,163,184,0.35)" stroke-width="1.1"/>
          ${st >= 1 ? `<polyline points="${loL.trim()}" fill="none" stroke="#d97706" stroke-width="1.7" stroke-dasharray="4 3"/>` : ''}
          ${st >= 2 ? `<polyline points="${hiL.trim()}" fill="none" stroke="#e11d48" stroke-width="1.7" stroke-dasharray="4 3"/>` : ''}
          <polyline points="${crv.trim()}" fill="none" stroke="#0ea5e9" stroke-width="2.3"/>
          ${ann}
          <circle cx="${sx(xv).toFixed(1)}" cy="${sy(yReal).toFixed(1)}" r="4.6" fill="#7c3aed" stroke="var(--card)" stroke-width="1.2"/>
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">x = ${xv}: x³ = ${xv * xv * xv}, y³ = ${pv}, (x+1)³ = ${(xv + 1) ** 3}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">y = ∛(${pv}) ≈ ${yReal.toFixed(2)} ${Math.abs(yReal - Math.round(yReal)) < 1e-9 && st >= 1 ? '(NGUYÊN ✓)' : ''}</text>
          ${cardSvg(
            'KẸP ĐỒNG BIẾN HÀM LẬP PHƯƠNG',
            { t: 'Phương trình trên ℤ²: y³ = x³ + 2x² + 3x + 2', c: 'var(--muted)' },
            { t: st >= 1 ? 'y³ − x³ = 2(x + 3/4)² + 7/8 > 0 (∀x)' : 'So sánh y³ với lập phương cận dưới x³', c: '#d97706' },
            { t: st >= 2 ? '(x+1)³ − y³ = x² − 1 > 0 (∀|x| ≥ 2)' : 'So sánh y³ với lập phương kế tiếp (x+1)³', c: '#e11d48' },
            { t: st >= 3 ? '|x| ≥ 2 ⇒ x < y < x + 1 (Vô nghiệm!)' : 'Khóa chặt miền ngoài |x| ≥ 2', c: '#0ea5e9' },
            { t: st >= 3 ? 'Cửa sổ thoát kẹp: x ∈ {−1, 0, 1}' : 'Thu hẹp về 3 giá trị nguyên của x', c: '#7c3aed' },
            { t: st >= 4 ? 'x=−1 ⇒ y=0 ✓ | x=0 loại | x=1 ⇒ y=2 ✓' : 'Thử trực tiếp 3 ứng viên x ∈ {−1, 0, 1}', c: '#10b981' },
            st >= 4 ? '🎯 Tổng các giá trị y: 0 + 2 = 2' : 'Tính tổng các tung độ nguyên y',
            st >= 4
          )}
        `;

        el.querySelector('#v33-413d-lbl').textContent = `x = ${xv}`;
        el.querySelector('#v33-413d-info').innerHTML = st === 0
          ? `Tại <code>x = ${xv}</code>: vế trái bằng <code>${pv}</code> (<code>∛${pv} ≈ ${yReal.toFixed(3)}</code>). Tiến từng bước để dựng hai hàng rào lập phương liên tiếp!`
          : (Math.abs(xv) >= 2
            ? `Tại <code>x = ${xv}</code> (<code>|x| ≥ 2</code>): <code>${xv}³ = ${xv ** 3} &lt; y³ = ${pv} &lt; ${(xv + 1) ** 3} = (${xv + 1})³</code> ⇒ <code>${xv} &lt; y &lt; ${xv + 1}</code> (Loại!).`
            : `Trong cửa sổ <code>x = ${xv} ∈ {−1, 0, 1}</code>: <code>y³ = ${pv}</code> ⇒ ${xv === 0 ? '2 không phải lập phương (Loại)' : 'nhận nghiệm nguyên <b>(' + xv + ', ' + Math.round(yReal) + ')</b> ✓'}!`);
      }

      sl.addEventListener('input', () => {
        xv = +sl.value;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        xv = [0, -2, 2, 0, 1][s] ?? 0;
        sl.value = String(xv);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 11. 414-2: ĐƯỜNG CHÉO LƯỚI GẠCH 24 × 18 ĐI XUYÊN QUA BAO NHIÊU Ô VUÔNG?
  // ==========================================================================
  regVar(
    '414-2',
    'Hình Học Lưới Nguyên: Đếm Ô Vuông Đơn Vị Bị Cắt Bởi Đường Chéo 24 × 18',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sàn gạch kích thước <code>24 × 18</code>; sợi dây căng thẳng dọc đường chéo từ <code>(0, 0)</code> tới <code>(24, 18)</code>.',
      '👣 <b>Bước 1/4:</b> Tìm các nút lưới nguyên trên đường chéo: <code>y = (3/4)x ∈ ℤ ⇔ 4 | x</code> ⇒ Chia sàn thành <code>ƯCLN(24, 18) = 6</code> khối đồng dạng <b>4 × 3</b>!',
      '🔎 <b>Bước 2/4:</b> Xét 1 khối nguyên tố cùng nhau <code>4 × 3</code> (<code>ƯCLN(4, 3) = 1</code>): đường chéo không đi qua bất kỳ đỉnh góc nội bộ nào!',
      '📐 <b>Bước 3/4:</b> Trong mỗi khối <code>4 × 3</code>: xuất phát từ 1 ô, mỗi lần vượt <code>3</code> vách dọc + <code>2</code> vách ngang lại sang đúng 1 ô mới ⇒ <code>1 + 3 + 2 = 6</code> ô!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân lên <code>6</code> khối nối tiếp dọc đường chéo: <b>6 × 6 = 24 + 18 − 6 = 36 ô vuông</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-414b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Quét tia chéo tới cột x (1..24): <b id="v33-414b-lbl" class="readout-mono">x = 24</b></span>
            <input id="v33-414b-sl" type="range" min="1" max="24" step="1" value="24" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-414b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-414b-svg');
      const sl = el.querySelector('#v33-414b-sl');
      let st = 0, xLim = 24;

      function render() {
        const x0 = 31, y0 = 58, cw = 9, ch = 8.5; // 216 x 153 -> x: 31..247, y: 58..211
        const gx = u => x0 + u * cw;
        const gy = v => y0 + (18 - v) * ch;

        let gridLines = '';
        for (let c = 0; c <= 24; c++) {
          gridLines += `<line x1="${gx(c)}" y1="${y0}" x2="${gx(c)}" y2="${y0 + 18 * ch}" stroke="rgba(148,163,184,0.24)" stroke-width="0.7"/>`;
        }
        for (let r = 0; r <= 18; r++) {
          gridLines += `<line x1="${x0}" y1="${y0 + r * ch}" x2="${x0 + 24 * cw}" y2="${y0 + r * ch}" stroke="rgba(148,163,184,0.24)" stroke-width="0.7"/>`;
        }

        let cells = '';
        let cntLim = 0;
        const showLim = st === 0 ? 0 : (st === 1 ? 0 : (st === 2 ? 4 : (st === 3 ? 8 : xLim)));
        for (let ix = 0; ix < 24; ix++) {
          for (let iy = 0; iy < 18; iy++) {
            if (Math.max(3 * ix, 4 * iy) < Math.min(3 * (ix + 1), 4 * (iy + 1))) {
              if (ix < xLim) cntLim++;
              if (ix < showLim) {
                const blk = Math.floor(ix / 4);
                const fill = blk % 2 === 0 ? 'rgba(16,185,129,0.40)' : 'rgba(14,165,233,0.40)';
                const strk = blk % 2 === 0 ? '#10b981' : '#0ea5e9';
                cells += `<rect x="${gx(ix)}" y="${gy(iy + 1)}" width="${cw}" height="${ch}" fill="${fill}" stroke="${strk}" stroke-width="0.7"/>`;
              }
            }
          }
        }

        let blocks = '', knots = '';
        if (st >= 1) {
          for (let b = 0; b < 6; b++) {
            blocks += `<rect x="${gx(4 * b)}" y="${gy(3 * (b + 1))}" width="${4 * cw}" height="${3 * ch}" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2"/>`;
          }
          for (let b = 0; b <= 6; b++) {
            knots += `<circle cx="${gx(4 * b)}" cy="${gy(3 * b)}" r="2.7" fill="#d97706"/>`;
          }
        }
        if (st === 3) {
          // Mark 3 vertical + 2 horizontal wall crossings in first 4x3 block
          for (let u = 1; u <= 3; u++) knots += `<circle cx="${gx(u)}" cy="${gy(0.75 * u)}" r="2.3" fill="#7c3aed"/>`;
          for (let v = 1; v <= 2; v++) knots += `<circle cx="${gx((4 * v) / 3)}" cy="${gy(v)}" r="2.3" fill="#e11d48"/>`;
        }

        const rayX = st === 4 ? xLim : 24;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đường Chéo Lưới 24 × 18: M + N − ƯCLN(M, N)</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Lưới gạch 24 × 18 (gồm 6 khối con 4 × 3)</text>
          ${cells}
          ${gridLines}
          ${blocks}
          <line x1="${gx(0)}" y1="${gy(0)}" x2="${gx(rayX)}" y2="${gy(0.75 * rayX)}" stroke="#e11d48" stroke-width="1.9"/>
          ${knots}
          <text x="139" y="230" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">${st === 0 ? 'Tia chéo y = (3/4)x nối (0,0) tới (24,18)' : '7 nút nguyên chia tia thành 6 khối 4 × 3'}</text>
          <text x="139" y="251" text-anchor="middle" font-size="9.4" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st === 0 ? 'Đếm số ô vuông có phần diện tích trong bị cắt' : (st < 4 ? 'Mỗi khối 4 × 3 cắt đúng 4 + 3 − 1 = 6 ô vuông' : `Tới cột x = ${xLim}: tia cắt xuyên qua ${cntLim} ô gạch`)}</text>
          ${cardSvg(
            'PHƯƠNG PHÁP ĐẾM VÁCH NGĂN LƯỚI',
            { t: 'Kích thước sàn: M = 24, N = 18 (432 ô)', c: 'var(--muted)' },
            { t: st >= 1 ? 'Nút góc nguyên: ƯCLN(24, 18) = 6 khối' : 'Tìm số điểm nút nguyên tia đi xuyên góc', c: '#d97706' },
            { t: st >= 2 ? 'Thu gọn về 1 khối 4 × 3: ƯCLN(4, 3) = 1' : 'Cô lập một khối con nguyên tố cùng nhau', c: '#0ea5e9' },
            { t: st >= 3 ? 'Tia cắt (4−1)=3 vách dọc, (3−1)=2 ngang' : 'Đếm số lần tia vượt vách dọc & vách ngang', c: '#7c3aed' },
            { t: st >= 3 ? '⇒ 1 khối 4 × 3 có 1 + 3 + 2 = 6 ô bị cắt' : 'Mỗi vách cắt rời nhau mở sang 1 ô mới', c: '#10b981' },
            { t: st >= 4 ? 'Tổng quát: M + N − ƯCLN(M,N) = 24+18−6' : 'Nhân đều cho 6 khối 4 × 3 nối đuôi nhau', c: 'var(--fg)' },
            st >= 4 ? '🎯 Xuyên qua đúng 36 ô vuông' : 'Tính tổng số viên gạch trên toàn sàn',
            st >= 4
          )}
        `;

        el.querySelector('#v33-414b-lbl').textContent = `x = ${xLim}`;
        el.querySelector('#v33-414b-info').innerHTML = st === 0
          ? `Tia chéo đi từ <code>(0, 0)</code> lên <code>(24, 18)</code>. Lưu ý: nếu chỉ chạm đỉnh góc viên gạch thì không tính viên đó!`
          : `Từ cột <code>0</code> đến cột <code>x = ${xLim}</code>: tia laser đã xuyên qua phần trong của <b>${cntLim} ô vuông</b> (trọn sàn <code>x = 24</code> là <b>36 ô</b>).`;
      }

      sl.addEventListener('input', () => {
        xLim = +sl.value;
        st = 4;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        xLim = 24;
        sl.value = '24';
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 12. 414-3: DÃY PHÂN SỐ AI CẬP SYLVESTER 1/2 + 1/3 + 1/7 + 1/43 = (M-1)/M
  // ==========================================================================
  regVar(
    '414-3',
    'Dãy Phân Số Đơn Vị Sylvester & Chuỗi Lồng Nhau Tiệm Cận Đơn Vị',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dãy Sylvester <code>u₁ = 2, uₖ₊₁ = uₖ² − uₖ + 1</code> cho 4 số đầu <code>2, 3, 7, 43</code>. Tìm mẫu số <code>M</code> của <code>1/2 + 1/3 + 1/7 + 1/43 = (M − 1)/M</code>.',
      '👣 <b>Bước 1/4:</b> Nhịp 1 &amp; 2: từ <code>1 − 1/2 = 1/2</code>, cộng tiếp <code>1/3</code> thì phần thiếu hụt còn lại là <code>1/2 − 1/3 = 1/6</code>!',
      '🔎 <b>Bước 2/4:</b> Nhịp 3: cộng tiếp <code>1/7</code> (với <code>7 = 6 + 1</code>), khe hở co lại theo hằng đẳng thức <code>1/6 − 1/7 = 1/(6 × 7) = 1/42</code>!',
      '📐 <b>Bước 3/4:</b> Nhịp 4: cộng <code>1/43</code> (với <code>43 = 42 + 1</code>), khe hở cuối cùng chỉ còn đúng <code>1/42 − 1/43 = 1/(42 × 43) = 1/1806</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng bằng <code>1 − 1/1806 = 1805 / 1806</code> (tối giản) ⇒ Mẫu số <b>M = 1806</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-414c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="viz-controls-inner ctrl-row">
            <span>🎚️ Số lượng phân số Ai Cập ghép vào (k = 1..4): <b id="v33-414c-lbl" class="readout-mono">k = 1</b></span>
            <input id="v33-414c-sl" type="range" min="1" max="4" step="1" value="1" class="ctrl-slider" style="max-width:175px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-414c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-414c-svg');
      const sl = el.querySelector('#v33-414c-sl');
      let st = 0, kTerms = 1;

      const steps = [
        { k: 1, u: 2, num: 1, den: 2, eq: '1 − 1/2 = 1/2' },
        { k: 2, u: 3, num: 5, den: 6, eq: '1/2 − 1/3 = 1/(2×3) = 1/6' },
        { k: 3, u: 7, num: 41, den: 42, eq: '1/6 − 1/7 = 1/(6×7) = 1/42' },
        { k: 4, u: 43, num: 1805, den: 1806, eq: '1/42 − 1/43 = 1/(42×43) = 1/1806' }
      ];

      function render() {
        const cur = steps[kTerms - 1];
        const bx = 30, bw = 216;
        const w1 = bw * 0.5;
        const w2 = bw / 3;
        const w3 = bw / 7;
        const w4 = bw / 43;

        let bar = `<rect x="${bx}" y="66" width="${bw}" height="28" rx="5" fill="rgba(148,163,184,0.12)" stroke="var(--border-bright)"/>`;
        if (st >= 1 || kTerms >= 1) {
          bar += `<rect x="${bx}" y="66" width="${w1.toFixed(1)}" height="28" rx="4" fill="rgba(14,165,233,0.30)" stroke="#0ea5e9"/><text x="${(bx + w1 / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="9.3" font-weight="900" fill="#0ea5e9">1/2</text>`;
        }
        if (kTerms >= 2) {
          bar += `<rect x="${(bx + w1).toFixed(1)}" y="66" width="${w2.toFixed(1)}" height="28" fill="rgba(124,58,237,0.28)" stroke="#7c3aed"/><text x="${(bx + w1 + w2 / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="9.3" font-weight="900" fill="#7c3aed">1/3</text>`;
        }
        if (kTerms >= 3) {
          bar += `<rect x="${(bx + w1 + w2).toFixed(1)}" y="66" width="${w3.toFixed(1)}" height="28" fill="rgba(217,119,6,0.30)" stroke="#d97706"/><text x="${(bx + w1 + w2 + w3 / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="8.6" font-weight="900" fill="#d97706">1/7</text>`;
        }
        if (kTerms >= 4) {
          bar += `<rect x="${(bx + w1 + w2 + w3).toFixed(1)}" y="66" width="${w4.toFixed(1)}" height="28" fill="rgba(16,185,129,0.45)" stroke="#10b981"/>`;
        }

        // Magnifier box below (y = 114..206) showing zoomed split of current remainder
        const zoomBox = st === 0
          ? `
            <rect x="30" y="116" width="216" height="88" rx="8" fill="var(--card)" stroke="var(--border)"/>
            <text x="138" y="142" text-anchor="middle" font-size="9.5" font-weight="900" fill="var(--fg)">u₁=2, u₂=3, u₃=7, u₄=43</text>
            <text x="138" y="166" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">Quy luật: uₖ₊₁ − 1 = uₖ(uₖ − 1)</text>
            <text x="138" y="189" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">⇒ 1/(uₖ−1) − 1/uₖ = 1/(uₖ₊₁−1)</text>
          `
          : `
            <rect x="30" y="116" width="216" height="88" rx="8" fill="var(--card)" stroke="${kTerms === 4 ? '#10b981' : '#0ea5e9'}" stroke-width="1.4"/>
            <text x="138" y="136" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0ea5e9">Kính lúp khe hở sau nhịp k = ${kTerms}:</text>
            <rect x="44" y="146" width="142" height="20" rx="4" fill="rgba(16,185,129,0.22)" stroke="#10b981"/>
            <text x="115" y="160" text-anchor="middle" font-size="8.9" font-weight="900" fill="#10b981">+ 1/${cur.u}</text>
            <rect x="188" y="146" width="44" height="20" rx="4" fill="rgba(225,29,72,0.18)" stroke="#e11d48"/>
            <text x="210" y="160" text-anchor="middle" font-size="8.4" font-weight="900" fill="#e11d48">dư</text>
            <text x="138" y="189" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">${cur.eq}</text>
          `;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Chuỗi Phân Số Ai Cập Sylvester Tiệm Cận Đơn Vị 1</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Thanh đơn vị [0, 1]: tổng các phân số 1/uₖ</text>
          ${bar}
          ${zoomBox}
          <text x="139" y="230" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">${st === 0 ? 'Biểu diễn tổng dạng phân số tối giản (M − 1) / M' : `Phần thiếu tới 1 là: 1 − S_${kTerms} = 1 / ${cur.den}`}</text>
          <text x="139" y="251" text-anchor="middle" font-size="9.4" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st === 0 ? 'Bấm từng bước để thu gọn chuỗi lồng nhau' : `Tổng S_${kTerms} = ${cur.num} / ${cur.den}`}</text>
          ${cardSvg(
            'HẰNG ĐẲNG THỨC KHỬ LỒNG NHAU',
            { t: 'Truy hồi: uₖ₊₁ = uₖ² − uₖ + 1 ⇒ u₅ = 1807', c: 'var(--muted)' },
            { t: st >= 1 ? 'Nhịp 1 & 2: 1 − (1/2 + 1/3) = 1/6' : 'Tính phần bù tới 1 của hai số hạng đầu', c: '#0ea5e9' },
            { t: st >= 2 ? 'Nhịp 3: 1/6 − 1/7 = 1/(6·7) = 1/42' : 'Áp dụng 1/P − 1/(P+1) = 1 / [P(P+1)]', c: '#7c3aed' },
            { t: st >= 3 ? 'Nhịp 4: 1/42 − 1/43 = 1/(42·43) = 1/1806' : 'Thu hẹp khe hở tại phân số thứ tư 1/43', c: '#d97706' },
            { t: st >= 3 ? 'Tổng = 1 − 1/(u₅ − 1) = 1 − 1/1806' : 'Liên hệ trực tiếp với số hạng kế tiếp u₅', c: 'var(--fg)' },
            { t: st >= 4 ? '1805 / 1806 tối giản ⇒ (M−1)/M khớp!' : 'Đối chiếu dạng phân số tối giản (M−1)/M', c: '#10b981' },
            st >= 4 ? '🎯 Mẫu số cần tìm: M = 1806' : 'Xác định giá trị mẫu số M',
            st >= 4
          )}
        `;

        el.querySelector('#v33-414c-lbl').textContent = `k = ${kTerms} số hạng`;
        el.querySelector('#v33-414c-info').innerHTML = st === 0
          ? `Dãy Sylvester chọn phân số đơn vị tham lam lớn nhất ở mỗi bước để tiến sát <code>1</code> nhanh nhất có thể.`
          : `Tổng <code>${kTerms}</code> phân số đầu: <code>S_${kTerms} = ${cur.num}/${cur.den}</code> (chỉ còn kém <code>1</code> một khe <code>1/${cur.den}</code>).`;
      }

      sl.addEventListener('input', () => {
        kTerms = +sl.value;
        if (st === 0) st = kTerms;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        kTerms = [1, 2, 3, 4, 4][s] ?? 1;
        sl.value = String(kTerms);
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 13. 414-4: TỔNG ƯỚC LẺ LỚN NHẤT S(64) = f(1) + f(2) + ... + f(64)
  // ==========================================================================
  regVar(
    '414-4',
    'Đệ Quy Chia Đôi Chẵn – Lẻ: Tổng Các Ước Nguyên Dương Lẻ Lớn Nhất S(64)',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ký hiệu <code>f(k)</code> là ước lẻ lớn nhất của <code>k</code> (nhận thấy <code>f(2m−1) = 2m−1</code> và <code>f(2m) = f(m)</code>). Tính <code>S(64)</code>!',
      '👣 <b>Bước 1/4:</b> Chẻ đôi tập <code>{1..64}</code>: <code>32</code> số lẻ đóng góp <code>1 + 3 + ··· + 63 = 32² = 1024</code>; còn <code>32</code> số chẵn rút gọn thành <b>S(32)</b>!',
      '🔎 <b>Bước 2/4:</b> Lặp tiếp phép chia đôi đệ quy: <code>S(32) = 16² + S(16) = 256 + 64 + 16 + S(4)</code>!',
      '📐 <b>Bước 3/4:</b> Chạm đáy tháp: <code>S(4) = 2² + 1² + f(1) = 4 + 1 + 1</code> (lưu ý lõi cuối <code>f(64) = f(1) = 1</code> không bị mất)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng toàn tháp: <b>1024 + 256 + 64 + 16 + 4 + 1 + 1 = (4⁶ + 2)/3 = 1366</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-414d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Khảo sát cỡ bài toán N = 2ᵐ: <b id="v33-414d-lbl" class="readout-mono">N = 64 (m = 6)</b></span>
            <input id="v33-414d-sl" type="range" min="0" max="6" step="1" value="6" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-414d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-414d-svg');
      const sl = el.querySelector('#v33-414d-sl');
      let st = 0, mExp = 6;

      function render() {
        const N = 1 << mExp;
        const totM = (Math.pow(4, mExp) + 2) / 3;
        const layers = [
          { lbl: '32 lẻ', val: 1024, needSt: 1, needM: 6, col: '#0ea5e9' },
          { lbl: '16 lẻ×2', val: 256, needSt: 2, needM: 5, col: '#7c3aed' },
          { lbl: '8 lẻ×4', val: 64, needSt: 2, needM: 4, col: '#0ea5e9' },
          { lbl: '4 lẻ×8', val: 16, needSt: 2, needM: 3, col: '#7c3aed' },
          { lbl: '2 lẻ×16', val: 4, needSt: 3, needM: 2, col: '#d97706' },
          { lbl: '1 lẻ×32', val: 1, needSt: 3, needM: 1, col: '#d97706' },
          { lbl: 'Lõi f(1)', val: 1, needSt: 3, needM: 0, col: '#10b981' }
        ];

        let rows = '';
        if (st === 0) {
          rows = `
            <rect x="34" y="72" width="210" height="128" rx="9" fill="var(--card)" stroke="var(--border)"/>
            <text x="139" y="96" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0ea5e9">Ví dụ hàm ước lẻ lớn nhất f(k):</text>
            <text x="139" y="120" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">f(1)=1, f(3)=3, f(15)=15 (số lẻ)</text>
            <text x="139" y="144" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">f(12) = f(6) = f(3) = 3 (số chẵn)</text>
            <text x="139" y="168" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">f(64) = f(32) = ··· = f(1) = 1</text>
          `;
        } else {
          const activeLayers = layers.filter(L => L.needM <= mExp);
          activeLayers.forEach((L, idx) => {
            const ry = 70 + idx * 22;
            const on = st >= L.needSt;
            const w = on ? Math.max(10, Math.log2(L.val * 2 + 1) * 11.5) : 14;
            rows += `
              <text x="27" y="${ry + 11}" font-size="8.8" font-weight="800" fill="var(--muted)">${L.lbl}</text>
              <rect x="86" y="${ry}" width="${w.toFixed(1)}" height="15" rx="4" fill="${on ? 'rgba(16,185,129,0.22)' : 'rgba(148,163,184,0.12)'}" stroke="${on ? L.col : 'var(--border)'}" stroke-width="1.3"/>
              <text x="248" y="${ry + 11}" text-anchor="end" font-size="9.0" font-weight="900" fill="${on ? L.col : 'var(--muted)'}">${on ? '+' + L.val : '...'}</text>
            `;
          });
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tháp Đệ Quy Chia Đôi Chẵn – Lẻ: S(2N) = N² + S(N)</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Tháp chia đôi chẵn – lẻ cho N = ${N} số đầu</text>
          ${rows}
          <text x="139" y="233" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Tổng N số lẻ đầu tiên: 1 + 3 + ··· + (2N−1) = N²</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st === 0 ? `Cần tính tổng S(${N}) = f(1) + ··· + f(${N})` : (st >= 4 ? `S(${N}) = (4^${mExp} + 2) / 3 = ${totM}` : 'Đang bóc tách dần các lớp số lẻ & số chẵn')}</text>
          ${cardSvg(
            'HỆ THỨC TRUY HỒI S(2N) = N² + S(N)',
            { t: 'Tính chất: f(2k−1) = 2k−1 và f(2k) = f(k)', c: 'var(--muted)' },
            { t: st >= 1 ? 'Tách S(64) = (1+3+···+63) + S(32)' : 'Tách 64 số hạng thành 32 lẻ + 32 chẵn', c: '#0ea5e9' },
            { t: st >= 1 ? '⇒ S(64) = 32² + S(32) = 1024 + S(32)' : 'Tổng k số lẻ đầu tiên luôn bằng k²', c: '#7c3aed' },
            { t: st >= 2 ? 'Hạ bậc: + 16² + 8² + 4² (256+64+16)' : 'Lặp đệ quy cho S(32), S(16), S(8)', c: '#0ea5e9' },
            { t: st >= 3 ? 'Đáy tháp: + 2² + 1² + f(1) = 4 + 1 + 1' : 'Chú ý số hạng lõi cuối cùng S(1) = f(1)', c: '#d97706' },
            { t: st >= 4 ? 'Cấp số nhân: (4⁶−1)/(4−1) + 1 = 1365 + 1' : 'Thu gọn tổng cấp số nhân công bội 4', c: '#10b981' },
            st >= 4 ? '🎯 Tổng S(64) = 1366' : 'Cộng toàn bộ 7 tầng của tháp',
            st >= 4
          )}
        `;

        el.querySelector('#v33-414d-lbl').textContent = `N = ${N} (m = ${mExp})`;
        el.querySelector('#v33-414d-info').innerHTML = st === 0
          ? `Mỗi khi chia đôi một số chẵn, ước lẻ lớn nhất của nó giữ nguyên: <code>f(2k) = f(k)</code>.`
          : `Với <code>N = 2^${mExp} = ${N}</code>: <code>S(${N}) = (4^${mExp} + 2)/3 = ${totM}</code>.`;
      }

      sl.addEventListener('input', () => {
        mExp = +sl.value;
        if (st === 0) st = 4;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        mExp = 6;
        sl.value = '6';
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 14. 415-2: BỔ ĐỀ DÂY CUNG VUÔNG GÓC ARCHIMEDES (PA=3, PB=8, PC=4 ⇒ 4R²=125)
  // ==========================================================================
  regVar(
    '415-2',
    'Bổ Đề Archimedes Về Hai Dây Cung Vuông Góc Nội Tiếp Đường Tròn (O, R)',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai dây <code>AB ⊥ CD</code> cắt nhau tại <code>P</code> trong đường tròn <code>(O, R)</code> với <code>PA = 3, PB = 8, PC = 4</code>. Tính <code>4R²</code>!',
      '👣 <b>Bước 1/4:</b> Phương tích hai dây cắt nhau tại <code>P</code>: <code>PA · PB = PC · PD ⇒ 3 × 8 = 4 × PD ⇒ PD = 6</code>!',
      '🔎 <b>Bước 2/4:</b> Hạ <code>OM ⊥ AB</code>, <code>ON ⊥ CD</code>: trung điểm dây <code>AM = (3 + 8)/2 = 5.5</code>, và hình chữ nhật <code>OMPN</code> cho <code>OM = PN = |6 − 4|/2 = 1</code>!',
      '📐 <b>Bước 3/4:</b> Định lý Pythagore trong <code>△OMA</code> vuông tại <code>M</code>: <code>R² = AM² + OM² = 5.5² + 1² = 121/4 + 1 = 125/4</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khớp Bổ đề Archimedes <b>4R² = PA² + PB² + PC² + PD² = 9 + 64 + 16 + 36 = 125</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-415b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử nghiệm độ dài PA (với PB=8, PC=4): <b id="v33-415b-lbl" class="readout-mono">PA = 3.0 cm</b></span>
            <input id="v33-415b-sl" type="range" min="20" max="45" step="5" value="30" class="ctrl-slider" style="max-width:175px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-415b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-415b-svg');
      const sl = el.querySelector('#v33-415b-sl');
      let st = 0, pa = 3.0;
      const pb = 8.0, pc = 4.0;

      function render() {
        const pd = (pa * pb) / pc;
        const fourR2 = pa * pa + pb * pb + pc * pc + pd * pd;
        const R = 0.5 * Math.sqrt(fourR2);
        const cx = 139, cy = 141, Rpx = 67;
        const sc = Rpx / R;

        // Exact Euclidean coordinates relative to O = (0, 0)
        const xN = -(pb - pa) / 2;
        const yM = -(pd - pc) / 2;
        const halfAB = (pa + pb) / 2;
        const halfCD = (pc + pd) / 2;

        const X = u => (cx + u * sc).toFixed(1);
        const Y = v => (cy + v * sc).toFixed(1);

        const Ax = X(-halfAB), Ay = Y(yM);
        const Bx = X(halfAB), By = Y(yM);
        const Cx = X(xN), Cy = Y(-halfCD);
        const Dx = X(xN), Dy = Y(halfCD);
        const Px = X(xN), Py = Y(yM);
        const Mx = X(0), My = Y(yM);
        const Nx = X(xN), Ny = Y(0);

        let aux = '';
        if (st >= 2) {
          aux += `
            <rect x="${Math.min(+Px, cx).toFixed(1)}" y="${Math.min(+Py, cy).toFixed(1)}" width="${Math.abs(cx - +Px).toFixed(1)}" height="${Math.abs(cy - +Py).toFixed(1)}" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-dasharray="3 2"/>
            <circle cx="${Mx}" cy="${My}" r="3" fill="#d97706"/>
            <circle cx="${Nx}" cy="${Ny}" r="3" fill="#d97706"/>
          `;
        }
        if (st >= 3) {
          aux += `
            <polygon points="${Ax},${Ay} ${Mx},${My} ${cx},${cy}" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
          `;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bổ Đề Archimedes: Hai Dây Cung Vuông Góc AB ⊥ CD</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Đường tròn (O, R) &amp; hai dây AB ⊥ CD tại P</text>
          <circle cx="${cx}" cy="${cy}" r="${Rpx}" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="2"/>
          ${aux}
          <line x1="${Ax}" y1="${Ay}" x2="${Bx}" y2="${By}" stroke="${st >= 4 ? '#10b981' : '#7c3aed'}" stroke-width="2.1"/>
          <line x1="${Cx}" y1="${Cy}" x2="${Dx}" y2="${Dy}" stroke="${st >= 1 ? '#10b981' : '#0ea5e9'}" stroke-width="2.1"/>
          <rect x="${(+Px + 1).toFixed(1)}" y="${(+Py - 7).toFixed(1)}" width="6" height="6" fill="none" stroke="var(--fg)" stroke-width="1.1"/>
          <circle cx="${cx}" cy="${cy}" r="3.2" fill="var(--fg)"/>
          <circle cx="${Px}" cy="${Py}" r="3.6" fill="#e11d48"/>
          <text x="${(+Ax - 6).toFixed(1)}" y="${(+Ay + 4).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="900" fill="var(--fg)">A</text>
          <text x="${(+Bx + 6).toFixed(1)}" y="${(+By + 4).toFixed(1)}" font-size="9.2" font-weight="900" fill="var(--fg)">B</text>
          <text x="${Cx}" y="${(+Cy - 6).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">C</text>
          <text x="${Dx}" y="${(+Dy + 13).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">D</text>
          <text x="${(+Px - 7).toFixed(1)}" y="${(+Py - 5).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="900" fill="#e11d48">P</text>
          <text x="${cx + 9}" y="${cy + 5}" font-size="9.1" font-weight="900" fill="var(--fg)">O</text>
          <text x="139" y="233" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">PA=${pa.toFixed(1)}, PB=8, PC=4 ${st >= 1 ? '⇒ PD=' + pd.toFixed(1) : '⇒ PD = ?'}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st < 3 ? 'Dựng hình chữ nhật tâm – trung điểm OMPN' : `R² = ${ (fourR2 / 4).toFixed(2) } ⇒ 4R² = ${fourR2.toFixed(1)} cm²`}</text>
          ${cardSvg(
            'PHƯƠNG TÍCH & HÌNH CHỮ NHẬT TÂM',
            { t: 'Giả thiết: AB ⊥ CD tại P; PA=3, PB=8, PC=4', c: 'var(--muted)' },
            { t: st >= 1 ? 'Phương tích: PA·PB = PC·PD ⇒ PD = 6' : 'Bước 1: Dùng phương tích tìm đoạn PD', c: '#0ea5e9' },
            { t: st >= 2 ? 'Trung điểm M của AB: AM = (3+8)/2 = 5.5' : 'Bước 2: Hạ OM ⊥ AB tại trung điểm M', c: '#7c3aed' },
            { t: st >= 2 ? 'HCN OMPN ⇒ OM = PN = (6 − 4)/2 = 1' : 'Hạ ON ⊥ CD tạo hình chữ nhật OMPN', c: '#d97706' },
            { t: st >= 3 ? '△OMA vuông: R² = 5.5² + 1² = 125/4' : 'Áp dụng Pythagore trong tam giác △OMA', c: '#10b981' },
            { t: st >= 4 ? 'Archimedes: 4R² = 3² + 8² + 4² + 6²' : 'Đối chiếu đẳng thức tổng 4 bình phương', c: 'var(--fg)' },
            st >= 4 ? '🎯 Bình phương đường kính: 4R² = 125' : 'Nhân 4 tìm bình phương đường kính 4R²',
            st >= 4
          )}
        `;

        el.querySelector('#v33-415b-lbl').textContent = `PA = ${pa.toFixed(1)} cm`;
        el.querySelector('#v33-415b-info').innerHTML = st === 0
          ? `Hai dây <code>AB ⊥ CD</code> cắt nhau tại <code>P</code> chia thành 4 đoạn; hiện biết 3 đoạn <code>PA = ${pa.toFixed(1)}, PB = 8, PC = 4</code>.`
          : `Với <code>PA = ${pa.toFixed(1)}</code>: phương tích cho <code>PD = ${pd.toFixed(1)}</code> ⇒ <code>4R² = ${pa.toFixed(1)}² + 8² + 4² + ${pd.toFixed(1)}² = ${fourR2.toFixed(1)} cm²</code>.`;
      }

      sl.addEventListener('input', () => {
        pa = +sl.value / 10;
        if (st === 0) st = 3;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        pa = 3.0;
        sl.value = '30';
        render();
      };
      render();
    }
  );

  // ==========================================================================
  // 15. 415-3: TÂM ĐẲNG PHƯƠNG CỦA BA ĐƯỜNG TRÒN ĐÔI MỘT CẮT NHAU (PF = 12)
  // ==========================================================================
  regVar(
    '415-3',
    'Định Lý Tâm Đẳng Phương Của Ba Đường Tròn Đôi Một Cắt Nhau',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba đường tròn <code>(O₁), (O₂), (O₃)</code> đôi một cắt nhau theo 3 dây chung <code>AB, CD, EF</code>; hai đường <code>AB, CD</code> cắt nhau tại <code>P</code> với <code>PA = 4, PB = 9, PE = 3</code>.',
      '👣 <b>Bước 1/4:</b> Phương tích của điểm <code>P</code> đối với đường tròn <code>(O₁)</code> qua cát tuyến <code>PAB</code> là <code>PA · PB = 4 × 9 = 36</code>!',
      '🔎 <b>Bước 2/4:</b> Bắc cầu qua trục đẳng phương <code>AB</code> của <code>(O₁),(O₂)</code> rồi trục <code>CD</code> của <code>(O₂),(O₃)</code>: <code>P/(O₁) = P/(O₂) = P/(O₃) = 36</code>!',
      '📐 <b>Bước 3/4:</b> Vì <code>P</code> có cùng phương tích với <code>(O₁)</code> và <code>(O₃)</code> nên <code>P</code> nằm trên trục đẳng phương <code>EF</code> (3 dây đồng quy tại Tâm đẳng phương <code>P</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trên cát tuyến <code>PEF</code> của <code>(O₃)</code>: <code>PE · PF = 36 ⇒ 3 × PF = 36</code> ⇒ <b>PF = 12 cm</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-415c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Biến thiên cát tuyến PE (với PA·PB = 36): <b id="v33-415c-lbl" class="readout-mono">PE = 3.0 cm</b></span>
            <input id="v33-415c-sl" type="range" min="25" max="45" step="5" value="30" class="ctrl-slider" style="max-width:175px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-415c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-415c-svg');
      const sl = el.querySelector('#v33-415c-sl');
      let st = 0, pe = 3.0;
      const K = 36.0; // Power PA * PB = 4 * 9 = 36

      function solveCircle(th1, m1, th2, m2) {
        const c1 = Math.cos(th1), s1 = Math.sin(th1);
        const c2 = Math.cos(th2), s2 = Math.sin(th2);
        const D = c1 * s2 - s1 * c2;
        const ox = (m1 * s2 - m2 * s1) / D;
        const oy = (c1 * m2 - c2 * m1) / D;
        const r = Math.sqrt(Math.max(1, ox * ox + oy * oy - K));
        return { ox, oy, r };
      }

      function render() {
        const pf = K / pe;
        const px0 = 42, py0 = 96, sc = 11.4;
        const t1 = (7 * Math.PI) / 180;   // Ray AB: PA=4, PB=9 -> m1 = 6.5
        const t2 = (30 * Math.PI) / 180;  // Ray EF: PE=pe, PF=36/pe -> m2 = (pe+pf)/2
        const t3 = (53 * Math.PI) / 180;  // Ray CD: PC=4.5, PD=8 -> m3 = 6.25

        const m1 = 6.5, m2 = (pe + pf) / 2, m3 = 6.25;
        const C1 = solveCircle(t1, m1, t2, m2); // (O1) has AB & EF
        const C2 = solveCircle(t1, m1, t3, m3); // (O2) has AB & CD
        const C3 = solveCircle(t2, m2, t3, m3); // (O3) has EF & CD

        const pt = (th, dist) => ({
          x: (px0 + dist * Math.cos(th) * sc).toFixed(1),
          y: (py0 + dist * Math.sin(th) * sc).toFixed(1)
        });
        const PA = pt(t1, 4), PB = pt(t1, 9);
        const PE = pt(t2, pe), PF = pt(t2, pf);
        const PC = pt(t3, 4.5), PD = pt(t3, 8);

        const cSvg = (C, col, sw, fillOp) =>
          `<circle cx="${(px0 + C.ox * sc).toFixed(1)}" cy="${(py0 + C.oy * sc).toFixed(1)}" r="${(C.r * sc).toFixed(1)}" fill="${fillOp}" stroke="${col}" stroke-width="${sw}"/>`;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tâm Đẳng Phương P Của Ba Đường Tròn Đôi Một Cắt Nhau</text>
          <rect x="18" y="34" width="242" height="228" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="50" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Ba trục đẳng phương AB, CD, EF đồng quy tại P</text>
          ${cSvg(C1, '#0ea5e9', st === 1 ? 2.2 : 1.5, st === 1 ? 'rgba(14,165,233,0.12)' : 'rgba(14,165,233,0.04)')}
          ${cSvg(C2, '#7c3aed', st === 2 ? 2.1 : 1.5, st === 2 ? 'rgba(124,58,237,0.11)' : 'rgba(124,58,237,0.04)')}
          ${cSvg(C3, '#d97706', st >= 2 ? 2.0 : 1.5, st >= 4 ? 'rgba(16,185,129,0.09)' : 'rgba(217,119,6,0.04)')}
          <line x1="${px0}" y1="${py0}" x2="${PB.x}" y2="${PB.y}" stroke="#0ea5e9" stroke-width="1.8"/>
          <line x1="${px0}" y1="${py0}" x2="${PD.x}" y2="${PD.y}" stroke="#7c3aed" stroke-width="1.8"/>
          ${st >= 3
            ? `<line x1="${px0}" y1="${py0}" x2="${PF.x}" y2="${PF.y}" stroke="#10b981" stroke-width="2.3"/>`
            : `<line x1="${PE.x}" y1="${PE.y}" x2="${PF.x}" y2="${PF.y}" stroke="#d97706" stroke-width="1.7" stroke-dasharray="4 2"/>`}
          <circle cx="${px0}" cy="${py0}" r="4.2" fill="#e11d48"/>
          <circle cx="${PA.x}" cy="${PA.y}" r="2.8" fill="#0ea5e9"/>
          <circle cx="${PB.x}" cy="${PB.y}" r="2.8" fill="#0ea5e9"/>
          <circle cx="${PE.x}" cy="${PE.y}" r="3.1" fill="#10b981"/>
          <circle cx="${PF.x}" cy="${PF.y}" r="3.4" fill="#10b981"/>
          <circle cx="${PC.x}" cy="${PC.y}" r="2.6" fill="#7c3aed"/>
          <circle cx="${PD.x}" cy="${PD.y}" r="2.6" fill="#7c3aed"/>
          <text x="${px0 - 9}" y="${py0 + 3}" text-anchor="middle" font-size="9.4" font-weight="900" fill="#e11d48">P</text>
          <text x="${PA.x}" y="${(+PA.y - 7).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0ea5e9">A</text>
          <text x="${PB.x}" y="${(+PB.y - 7).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0ea5e9">B</text>
          <text x="${(+PE.x + 7).toFixed(1)}" y="${(+PE.y + 4).toFixed(1)}" font-size="8.8" font-weight="900" fill="#10b981">E</text>
          <text x="${(+PF.x + 8).toFixed(1)}" y="${(+PF.y + 4).toFixed(1)}" font-size="9.0" font-weight="900" fill="#10b981">F</text>
          <text x="${(+PD.x - 4).toFixed(1)}" y="${(+PD.y + 13).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="900" fill="#7c3aed">D</text>
          <text x="139" y="232" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">PA = 4, PB = 9 ${st >= 1 ? '⇒ Phương tích K = 36' : '• Dây thứ ba EF'}</text>
          <text x="139" y="252" text-anchor="middle" font-size="9.4" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st < 3 ? 'Chứng minh đường thẳng EF đi qua điểm P' : `PE = ${pe.toFixed(1)} ⇒ PF = 36 / ${pe.toFixed(1)} = ${pf.toFixed(1)} cm`}</text>
          ${cardSvg(
            'BẮC CẦU PHƯƠNG TÍCH BA ĐƯỜNG TRÒN',
            { t: 'Giao điểm: P = AB ∩ CD; PA=4, PB=9, PE=3', c: 'var(--muted)' },
            { t: st >= 1 ? 'P/(O₁) = PA · PB = 4 × 9 = 36' : 'Tính phương tích của P đối với (O₁)', c: '#0ea5e9' },
            { t: st >= 2 ? 'P ∈ AB ⇒ P/(O₂) = P/(O₁) = 36' : 'Bắc cầu qua dây chung AB sang (O₂)', c: '#7c3aed' },
            { t: st >= 2 ? 'P ∈ CD ⇒ P/(O₃) = P/(O₂) = 36' : 'Bắc cầu qua dây chung CD sang (O₃)', c: '#d97706' },
            { t: st >= 3 ? '⇒ P/(O₁) = P/(O₃) ⇒ P ∈ đường thẳng EF!' : 'Suy ra P thuộc trục đẳng phương EF', c: '#10b981' },
            { t: st >= 4 ? 'Cát tuyến PEF: PE · PF = 36 ⇒ 3·PF = 36' : 'Áp dụng phương tích trên cát tuyến PEF', c: 'var(--fg)' },
            st >= 4 ? '🎯 Độ dài đoạn thẳng: PF = 12 cm' : 'Tính độ dài đoạn thẳng PF',
            st >= 4
          )}
        `;

        el.querySelector('#v33-415c-lbl').textContent = `PE = ${pe.toFixed(1)} cm`;
        el.querySelector('#v33-415c-info').innerHTML = st === 0
          ? `Ba dây cung chung <code>AB, CD, EF</code> của 3 đường tròn đôi một cắt nhau. Hãy chứng minh <code>EF</code> đi qua giao điểm <code>P = AB ∩ CD</code>!`
          : `Phương tích bất biến tại tâm đẳng phương <code>P</code> là <code>PA·PB = 36</code> ⇒ Với <code>PE = ${pe.toFixed(1)} cm</code> thì <b>PF = 36 / ${pe.toFixed(1)} = ${pf.toFixed(2)} cm</b>!`;
      }

      sl.addEventListener('input', () => {
        pe = +sl.value / 10;
        if (st === 0) st = 4;
        render();
      });
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        pe = 3.0;
        sl.value = '30';
        render();
      };
      render();
    }
  );
})();
