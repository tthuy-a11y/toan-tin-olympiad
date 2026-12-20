/* ==========================================================================
   16 INTERACTIVE SVG STUDIOS FOR V13 US TEEN & INTERNATIONAL YOUTH ARCHETYPES
   Covers:
   • 112-1..4 (Binary Weights 2^k, Hidden Base b, Double Palindromes, Balanced Ternary)
   • 212-1..4 (Stars & Bars C(n-1,k-1), Offset Bounds, Non-Adjacent Lamps, Upper-Bound PIE)
   • 312-1..4 (Hat-Check E=1 Monte Carlo, Boy-Girl Bridges, Circle Peaks, Coupon Collector)
   • 412-1..4 (Sophie Germain AIME 373, JBMO n^4+4^n, ARML 3-Desk Relay, Riemann Squeeze 18)
   ========================================================================== */

(function () {
  const REG = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  function comb(n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
    return Math.round(r);
  }

  // ==========================================================================
  // 112-1 (g6_numbase): BỘ QUẢ CÂN NHỊ PHÂN [64,32,16,8,4,2,1] CÂN VẬT 89 g
  // ==========================================================================
  REG.g6_numbase = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us112-svg" viewBox="0 0 520 274" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚖️ Khối lượng mẫu vật W = <b id="us112-wl" class="readout-mono">89 g</b></span>
          <input id="us112-w" type="range" min="1" max="127" value="89" class="ctrl-slider" style="max-width:190px" />
          <button type="button" id="us112-auto" class="btn btn-primary stepper-btn">✨ Tự khớp mã nhị phân</button>
        </div>
        <div class="readout-box readout-mono" id="us112-info"></div>
      </div>
    `;
    const WEIGHTS = [64, 32, 16, 8, 4, 2, 1];
    let targetW = 89;
    let mask = 0; // 7-bit mask corresponding to WEIGHTS[0..6]
    const svg = el.querySelector('#us112-svg'), wIn = el.querySelector('#us112-w');

    function sumMask(m) {
      return WEIGHTS.reduce((acc, w, i) => acc + (((m >> (6 - i)) & 1) ? w : 0), 0);
    }

    function render() {
      const curSum = sumMask(mask);
      const cnt = WEIGHTS.filter((_, i) => (mask >> (6 - i)) & 1).length;
      const diff = curSum - targetW;
      const tilt = diff === 0 ? 0 : (diff < 0 ? -8 : 8);
      const rad = (tilt * Math.PI) / 180;
      const cx = 148, baseY = 142, pivotY = 78, arm = 76;
      const lx = cx - arm * Math.cos(rad), ly = pivotY + arm * Math.sin(rad);
      const rx = cx + arm * Math.cos(rad), ry = pivotY - arm * Math.sin(rad);

      const cards = WEIGHTS.map((w, i) => {
        const bit = (mask >> (6 - i)) & 1;
        const x = 14 + i * 71, y = 188;
        return `
          <g data-bit="${6 - i}" style="cursor:pointer">
            <rect x="${x}" y="${y}" width="64" height="68" rx="9"
              fill="${bit ? 'rgba(16,185,129,0.28)' : 'var(--card)'}"
              stroke="${bit ? '#10b981' : 'var(--border)'}" stroke-width="${bit ? 2.3 : 1.2}" />
            <text x="${x + 32}" y="${y + 20}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">2^${6 - i}</text>
            <text x="${x + 32}" y="${y + 41}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${bit ? '#10b981' : 'var(--fg)'}">${w}g</text>
            <text x="${x + 32}" y="${y + 60}" text-anchor="middle" font-size="12" font-weight="900" fill="${bit ? '#fde047' : 'var(--muted)'}">Bit: ${bit}</text>
          </g>
        `;
      }).join('');

      const bitStr = WEIGHTS.map((_, i) => (mask >> (6 - i)) & 1).join('');

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">Bộ 7 Quả Cân Nhị Phân (Nhấp Từng Quả Để Đặt Lên Đĩa Phải)</text>
        <!-- Balance Scale -->
        <polygon points="${cx - 22},${baseY} ${cx + 22},${baseY} ${cx + 5},${pivotY} ${cx - 5},${pivotY}" fill="rgba(100,116,139,0.35)" stroke="var(--border-bright)" stroke-width="1.4" />
        <rect x="${cx - 38}" y="${baseY}" width="76" height="7" rx="3.5" fill="#64748b" />
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" />
        <circle cx="${cx}" cy="${pivotY}" r="5.5" fill="#f59e0b" stroke="#fff" stroke-width="1.5" />
        <!-- Left Pan (Target W) -->
        <rect x="${(lx - 38).toFixed(1)}" y="${(ly + 16).toFixed(1)}" width="76" height="26" rx="7" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2" />
        <text x="${lx.toFixed(1)}" y="${(ly + 33).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Vật: ${targetW}g</text>
        <!-- Right Pan (Binary Sum) -->
        <rect x="${(rx - 38).toFixed(1)}" y="${(ry + 16).toFixed(1)}" width="76" height="26" rx="7" fill="${diff === 0 ? 'rgba(16,185,129,0.32)' : 'rgba(56,189,248,0.24)'}" stroke="${diff === 0 ? '#10b981' : '#38bdf8'}" stroke-width="2" />
        <text x="${rx.toFixed(1)}" y="${(ry + 33).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">Cân: ${curSum}g</text>

        <!-- Right Binary Register Card -->
        <rect x="292" y="36" width="214" height="126" rx="10" fill="var(--card-alt)" stroke="${diff === 0 ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
        <text x="399" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">THANH GHI NHỊ PHÂN 7-BIT</text>
        <text x="399" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#fde047">(${bitStr})₂ = ${curSum} g</text>
        <text x="399" y="108" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Số quả cân đang bật: ${cnt} quả</text>
        <text x="399" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="${diff === 0 ? '#10b981' : '#f43f5e'}">
          ${diff === 0 ? `★ CÂN BẰNG: ${cnt} QUẢ CÂN!` : (diff < 0 ? `Thiếu ${-diff} g bên phải` : `Thừa +${diff} g bên phải`)}
        </text>

        <text x="260" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Nhấp bật/tắt từng quả cân lũy thừa của 2 (64g → 1g):</text>
        ${cards}
      `;

      const picked = WEIGHTS.filter((_, i) => (mask >> (6 - i)) & 1);
      el.querySelector('#us112-wl').textContent = `${targetW} g`;
      el.querySelector('#us112-info').innerHTML = picked.length === 0
        ? `<b>Bước 0:</b> Mẫu vật nặng <code>${targetW} g</code> ở đĩa Trái; chưa đặt quả cân nào ở đĩa Phải.`
        : `Đang chọn: <code>${picked.join(' + ')} = ${curSum} g</code> (${cnt} quả cân) ${diff === 0 ? '— <b>Thăng bằng tuyệt đối ★!</b>' : ''}`;
    }

    svg.onclick = (e) => {
      const g = e.target.closest('[data-bit]');
      if (!g) return;
      const b = parseInt(g.getAttribute('data-bit'), 10);
      mask ^= (1 << b);
      render();
    };
    wIn.oninput = () => {
      targetW = parseInt(wIn.value, 10);
      mask = targetW;
      render();
    };
    el.querySelector('#us112-auto').onclick = () => { mask = targetW; render(); };

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      targetW = 89;
      wIn.value = 89;
      // Progressive greedy reveal for 89 = 64 + 16 + 8 + 1:
      mask = [0, 64, 64 + 16, 64 + 16 + 8, 89][st] || 0;
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 112-2: GIẢI MÃ CƠ SỐ ẨN (245)_b = 165 -> b = 8
  // ==========================================================================
  regVar('112-2', 'Máy Giải Mã Cơ Số Ẩn MATHCOUNTS: (245)_b = 2b² + 4b + 5 = 165 ⇒ b = 8', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Số <code>(245)_b</code> gồm 3 hàng trọng số <code>2·b²</code>, <code>4·b</code> và <code>5·1</code>; chữ số 5 ép <code>b ≥ 6</code>.',
    '👣 <b>Bước 1/4:</b> Thử cơ số nhỏ nhất <code>b = 6</code>: <code>2(36) + 4(6) + 5 = 101 &lt; 165</code> (còn thấp hơn vạch 165).',
    '🔎 <b>Bước 2/4:</b> Tăng lên <code>b = 7</code>: <code>2(49) + 4(7) + 5 = 131 &lt; 165</code>.',
    '📐 <b>Bước 3/4:</b> Rút gọn đại số <code>2b² + 4b = 160 ⇔ b(b + 2) = 80 = 8 × 10</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <b>b = 8</b> (Hệ bát phân): <code>128 + 32 + 5 = 165</code> khớp chính xác vạch đích!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us112b-svg" viewBox="0 0 520 258" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔢 Thử cơ số b (&gt; 5): <b id="us112b-bl" class="readout-mono">b = 6</b></span>
          <input id="us112b-b" type="range" min="6" max="11" value="6" class="ctrl-slider" style="max-width:210px" />
        </div>
        <div class="readout-box readout-mono" id="us112b-info"></div>
      </div>
    `;
    const svg = el.querySelector('#us112b-svg'), bIn = el.querySelector('#us112b-b');

    function render() {
      const b = parseInt(bIn.value, 10);
      const v2 = 2 * b * b, v1 = 4 * b, v0 = 5, tot = v2 + v1 + v0;
      el.querySelector('#us112b-bl').textContent = `b = ${b} → Tổng = ${tot}`;

      let bars = '';
      for (let m = 6; m <= 11; m++) {
        const val = 2 * m * m + 4 * m + 5;
        const x = 278 + (m - 6) * 38;
        const bh = Math.min(168, val * 0.56);
        const hit = (m === 8);
        const sel = (m === b);
        bars += `
          <rect x="${x}" y="${214 - bh}" width="28" height="${bh}" rx="5"
            fill="${hit ? 'rgba(16,185,129,0.55)' : 'rgba(56,189,248,0.28)'}"
            stroke="${sel ? '#fde047' : (hit ? '#10b981' : '#38bdf8')}" stroke-width="${sel ? 2.6 : 1.3}" />
          <text x="${x + 14}" y="232" text-anchor="middle" font-size="11.5" font-weight="850" fill="var(--fg)">b=${m}</text>
          <text x="${x + 14}" y="${208 - bh}" text-anchor="middle" font-size="11" font-weight="850" fill="${hit ? '#10b981' : 'var(--muted)'}">${val}</text>
        `;
      }
      const targetY = 214 - 165 * 0.56;

      svg.innerHTML = `
        <rect x="16" y="22" width="238" height="218" rx="11" fill="var(--card-alt)" stroke="${tot === 165 ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
        <text x="135" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#38bdf8">KHAI TRIỂN (245)_${b}</text>
        <rect x="30" y="62" width="210" height="36" rx="7" fill="var(--card)" stroke="#a78bfa" />
        <text x="135" y="85" text-anchor="middle" font-size="12.5" font-weight="850" fill="var(--fg)">Hàng b²: 2 × ${b}² = ${v2}</text>
        <rect x="30" y="106" width="210" height="36" rx="7" fill="var(--card)" stroke="#38bdf8" />
        <text x="135" y="129" text-anchor="middle" font-size="12.5" font-weight="850" fill="var(--fg)">Hàng b¹: 4 × ${b} = ${v1}</text>
        <rect x="30" y="150" width="210" height="32" rx="7" fill="var(--card)" stroke="#f59e0b" />
        <text x="135" y="171" text-anchor="middle" font-size="12.5" font-weight="850" fill="var(--fg)">Đơn vị b⁰: 5 × 1 = 5</text>
        <text x="135" y="216" text-anchor="middle" font-size="14.5" font-weight="900" fill="${tot === 165 ? '#10b981' : '#f43f5e'}">
          Tổng = ${tot} ${tot === 165 ? '= 165 ★' : (tot < 165 ? '(< 165)' : '(> 165)')}
        </text>

        <text x="390" y="26" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Đồ Thị Tăng Trưởng Theo Cơ Số b</text>
        <line x1="270" y1="${targetY.toFixed(1)}" x2="506" y2="${targetY.toFixed(1)}" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3" />
        <text x="504" y="${(targetY - 5).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="900" fill="#10b981">Đích 165</text>
        ${bars}
      `;
      el.querySelector('#us112b-info').innerHTML =
        `Phương trình <code>2b² + 4b + 5 = 165 ⇔ b(b + 2) = 80</code>. Tại <code>b = ${b}</code>: <code>${b} × ${b + 2} = ${b * (b + 2)}</code> ${b === 8 ? '<b>= 80 (Chính xác b = 8 ★)!</b>' : ''}`;
    }

    bIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      bIn.value = [6, 6, 7, 8, 8][st] || 6;
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 112-3: SỐ ĐỐI XỨNG KÉP HỆ 10 & HỆ 2 TỪ 1..99 (7 SỐ: 1,3,5,7,9,33,99)
  // ==========================================================================
  regVar('112-3', 'Sàng 18 Số Đối Xứng Hệ 10 (1..99): Đối Chiếu Gương Nhị Phân ⇒ 7 Số Đối Xứng Kép', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Có 18 số nguyên dương <code>&lt; 100</code> đối xứng trong hệ thập phân: <code>1..9</code> và <code>11..99</code>.',
    '👣 <b>Bước 1/4 (Loại sạch số chẵn):</b> Số chẵn tận cùng bằng bit <code>0</code> trong hệ 2 (trong khi đầu trái luôn là <code>1</code>) ⇒ Loại ngay 8 số chẵn!',
    '🔎 <b>Bước 2/4 (Nhóm 1 chữ số lẻ):</b> Kiểm tra <code>1(1₂), 3(11₂), 5(101₂), 7(111₂), 9(1001₂)</code> — cả <b>5 số</b> đều đối xứng bit!',
    '📐 <b>Bước 3/4 (Nhóm 2 chữ số lẻ):</b> Trong <code>11, 33, 55, 77, 99</code> chỉ có <b>33 = 100001₂</b> và <b>99 = 1100011₂</b> đối xứng bit!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có chính xác <b>5 + 2 = 7 số đối xứng kép</b> (<code>1, 3, 5, 7, 9, 33, 99</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us112c-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="us112c-info"></div></div>
    `;
    const PALS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, 66, 77, 88, 99];
    const isBinPal = n => { const s = n.toString(2); return s === [...s].reverse().join(''); };
    let stage = 0, sel = 99;
    const svg = el.querySelector('#us112c-svg');

    function render() {
      let grid = '';
      PALS.forEach((n, idx) => {
        const col = idx % 6, row = Math.floor(idx / 6);
        const x = 16 + col * 82, y = 44 + row * 48;
        const even = (n % 2 === 0);
        const ok = isBinPal(n);
        let fill = 'var(--card)', stroke = 'var(--border)';
        if (stage >= 1 && even) { fill = 'rgba(244,63,94,0.12)'; stroke = 'rgba(244,63,94,0.45)'; }
        else if (stage >= 2 && n < 10 && ok) { fill = 'rgba(16,185,129,0.28)'; stroke = '#10b981'; }
        else if (stage >= 3 && n >= 10) {
          fill = ok ? 'rgba(16,185,129,0.32)' : 'rgba(244,63,94,0.14)';
          stroke = ok ? '#10b981' : 'rgba(244,63,94,0.45)';
        }
        if (n === sel) stroke = '#fde047';
        grid += `
          <g data-n="${n}" style="cursor:pointer">
            <rect x="${x}" y="${y}" width="75" height="40" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${n === sel ? 2.4 : 1.3}" />
            <text x="${x + 37.5}" y="${y + 17}" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">${n}</text>
            <text x="${x + 37.5}" y="${y + 33}" text-anchor="middle" font-size="10.8" font-weight="800" fill="${ok && stage >= 2 ? '#10b981' : 'var(--muted)'}">${stage >= 1 ? n.toString(2) + '₂' : 'Hệ 10 ✓'}</text>
          </g>
        `;
      });

      const bStr = sel.toString(2);
      const revStr = [...bStr].reverse().join('');
      const okSel = (bStr === revStr);

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">18 Số Đối Xứng Hệ 10 Từ 1..99 (Nhấp Ô Để Soi Gương Bit Hệ 2)</text>
        ${grid}
        <rect x="16" y="198" width="488" height="56" rx="10" fill="var(--card-alt)" stroke="${okSel ? '#10b981' : '#f43f5e'}" stroke-width="1.8" />
        <text x="260" y="221" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">
          Soi số ${sel}: Nhị phân = (${bStr})₂ &nbsp;⇄&nbsp; Đọc ngược = (${revStr})₂
        </text>
        <text x="260" y="243" text-anchor="middle" font-size="12.8" font-weight="900" fill="${okSel ? '#10b981' : '#f43f5e'}">
          ${okSel ? '✓ ĐỐI XỨNG KÉP HỢP LỆ!' : '✗ KHÔNG ĐỐI XỨNG TRONG HỆ NHỊ PHÂN!'} ${stage >= 4 ? ' — Tổng cộng: 7 số ★' : ''}
        </text>
      `;
      el.querySelector('#us112c-info').innerHTML =
        `Nhấp vào <code>55</code> (<code>110111₂</code> ✗) và <code>99</code> (<code>1100011₂</code> ✓) để thấy sự khác biệt từng bit! Đáp số: <b>7 số</b> (<code>1, 3, 5, 7, 9, 33, 99</code>).`;
    }

    svg.onclick = (e) => {
      const g = e.target.closest('[data-n]');
      if (!g) return;
      sel = parseInt(g.getAttribute('data-n'), 10);
      stage = Math.max(1, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      sel = [11, 22, 9, 33, 99][st] || 99;
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 112-4: HỆ TAM PHÂN CÂN BẰNG {1, 3, 9, 27, 81 g} Ở CẢ HAI ĐĨA CÂN VẬT 50 g
  // ==========================================================================
  regVar('112-4', 'Cân Hai Đĩa Tam Phân Đối Xứng Bachet {1, 3, 9, 27, 81 g}: 50 + 27 + 3 + 1 = 81 ⇒ 4 Quả Cân', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thiên thạch <code>50 g</code> đặt ở đĩa Trái; 5 quả cân <code>{1, 3, 9, 27, 81 g}</code> đang ở ngoài bàn cân.',
    '👣 <b>Bước 1/4:</b> Vì <code>1+3+9+27 = 40 &lt; 50</code>, bắt buộc đặt quả <b>81 g</b> lên đĩa Phải (đĩa Phải đang nặng hơn <code>81 − 50 = 31 g</code>).',
    '🔎 <b>Bước 2/4:</b> Đặt quả <b>27 g</b> sang đĩa Trái cùng với thiên thạch (Trái = <code>77 g</code>, chỉ còn thiếu <code>4 g</code>).',
    '📐 <b>Bước 3/4:</b> Bỏ qua quả <code>9 g</code>, đặt tiếp hai quả <b>3 g</b> và <b>1 g</b> sang đĩa Trái ⇒ <code>50 + 27 + 3 + 1 = 81 g</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cân thăng bằng tuyệt đối với đúng <b>4 quả cân</b> (<code>81 g</code> ở Phải; <code>27, 3, 1 g</code> ở Trái)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us112d-svg" viewBox="0 0 520 272" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="us112d-info"></div></div>
    `;
    const W3 = [81, 27, 9, 3, 1];
    // pos: 0 = off, 1 = Right pan (+), -1 = Left pan with 50g (-)
    let pos = [0, 0, 0, 0, 0];
    const svg = el.querySelector('#us112d-svg');

    function render() {
      const leftSum = 50 + W3.reduce((a, w, i) => a + (pos[i] === -1 ? w : 0), 0);
      const rightSum = W3.reduce((a, w, i) => a + (pos[i] === 1 ? w : 0), 0);
      const used = pos.filter(x => x !== 0).length;
      const diff = rightSum - leftSum;
      const tilt = diff === 0 ? 0 : (diff < 0 ? -7 : 7);
      const rad = (tilt * Math.PI) / 180;
      const cx = 260, baseY = 144, pivotY = 78, arm = 120;
      const lx = cx - arm * Math.cos(rad), ly = pivotY + arm * Math.sin(rad);
      const rx = cx + arm * Math.cos(rad), ry = pivotY - arm * Math.sin(rad);

      const cards = W3.map((w, i) => {
        const p = pos[i];
        const x = 22 + i * 97, y = 186;
        const col = p === 1 ? '#10b981' : (p === -1 ? '#f59e0b' : 'var(--border)');
        const bg = p === 1 ? 'rgba(16,185,129,0.26)' : (p === -1 ? 'rgba(245,158,11,0.26)' : 'var(--card)');
        const tag = p === 1 ? 'Đĩa Phải (+1)' : (p === -1 ? 'Đĩa Trái (−1)' : 'Ngoài (0)');
        return `
          <g data-idx="${i}" style="cursor:pointer">
            <rect x="${x}" y="${y}" width="88" height="68" rx="9" fill="${bg}" stroke="${col}" stroke-width="${p !== 0 ? 2.2 : 1.2}" />
            <text x="${x + 44}" y="${y + 24}" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${w} g</text>
            <text x="${x + 44}" y="${y + 48}" text-anchor="middle" font-size="11.2" font-weight="850" fill="${p === 0 ? 'var(--muted)' : col}">${tag}</text>
          </g>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">Nhấp Từng Quả Cân Để Đổi Vị Trí: Ngoài (0) → Phải (+1) → Trái (−1)</text>
        <polygon points="${cx - 24},${baseY} ${cx + 24},${baseY} ${cx + 6},${pivotY} ${cx - 6},${pivotY}" fill="rgba(100,116,139,0.35)" stroke="var(--border-bright)" />
        <rect x="${cx - 42}" y="${baseY}" width="84" height="7" rx="3.5" fill="#64748b" />
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" />
        <circle cx="${cx}" cy="${pivotY}" r="6" fill="#f59e0b" stroke="#fff" stroke-width="1.5" />

        <rect x="${(lx - 66).toFixed(1)}" y="${(ly + 16).toFixed(1)}" width="132" height="30" rx="8" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="2" />
        <text x="${lx.toFixed(1)}" y="${(ly + 36).toFixed(1)}" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Trái: ${leftSum}g (Vật 50g)</text>

        <rect x="${(rx - 62).toFixed(1)}" y="${(ry + 16).toFixed(1)}" width="124" height="30" rx="8" fill="rgba(16,185,129,0.26)" stroke="#10b981" stroke-width="2" />
        <text x="${rx.toFixed(1)}" y="${(ry + 36).toFixed(1)}" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">Phải: ${rightSum}g</text>

        <text x="260" y="172" text-anchor="middle" font-size="12.5" font-weight="900" fill="${diff === 0 ? '#10b981' : '#38bdf8'}">
          ${diff === 0 ? `★ THĂNG BẰNG ${leftSum}g = ${rightSum}g — ĐÃ DÙNG ĐÚNG ${used} QUẢ CÂN!` : `Chênh lệch hiện tại: Trái ${leftSum}g vs Phải ${rightSum}g (Đang dùng ${used} quả)`}
        </text>
        ${cards}
      `;
      el.querySelector('#us112d-info').innerHTML =
        `Hệ Tam phân đối xứng: <code>50 = (+1)·81 + (−1)·27 + 0·9 + (−1)·3 + (−1)·1</code> ⇒ Dùng đúng <b>4 quả cân</b>!`;
    }

    svg.onclick = (e) => {
      const g = e.target.closest('[data-idx]');
      if (!g) return;
      const idx = parseInt(g.getAttribute('data-idx'), 10);
      pos[idx] = pos[idx] === 0 ? 1 : (pos[idx] === 1 ? -1 : 0);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const states = [
        [0, 0, 0, 0, 0],
        [1, 0, 0, 0, 0],
        [1, -1, 0, 0, 0],
        [1, -1, 0, -1, -1],
        [1, -1, 0, -1, -1]
      ];
      pos = (states[st] || states[0]).slice();
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 212-1 (g7_starsbars): CHIA 10 VÉ CHO 4 CLB (9 KHE ĐẶT 3 VÁCH NGĂN -> C(9,3)=84)
  // ==========================================================================
  REG.g7_starsbars = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us212-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>✨ Nhấp vào 9 khe giữa 10 ngôi sao để đổi vị trí 3 vách ngăn, hoặc bấm:</span>
          <button type="button" id="us212-rnd" class="btn btn-primary stepper-btn">🎲 Đổi bộ 3 vách ngẫu nhiên</button>
        </div>
        <div class="readout-box readout-mono" id="us212-info"></div>
      </div>
    `;
    let bars = [2, 5, 6]; // gap indices in 1..9
    let stage = 0;
    const svg = el.querySelector('#us212-svg');

    function render() {
      const sorted = bars.slice().sort((a, b) => a - b);
      const parts = [sorted[0], sorted[1] - sorted[0], sorted[2] - sorted[1], 10 - sorted[2]];
      const clubs = ['CLB Toán', 'CLB Tin', 'CLB Lý', 'CLB Robot'];
      const cols = ['#38bdf8', '#10b981', '#f59e0b', '#a78bfa'];

      let starsSvg = '';
      for (let i = 0; i < 10; i++) {
        const cx = 36 + i * 49.5;
        let cIdx = 0;
        if (stage >= 2) {
          if (i + 1 > sorted[2]) cIdx = 3;
          else if (i + 1 > sorted[1]) cIdx = 2;
          else if (i + 1 > sorted[0]) cIdx = 1;
        }
        const col = stage >= 2 ? cols[cIdx] : '#fbbf24';
        starsSvg += `
          <circle cx="${cx}" cy="84" r="15" fill="${col}" fill-opacity="0.24" stroke="${col}" stroke-width="2" />
          <text x="${cx}" y="89" text-anchor="middle" font-size="13.5" font-weight="900" fill="${col}">★</text>
        `;
      }

      let gapsSvg = '';
      if (stage >= 1) {
        for (let g = 1; g <= 9; g++) {
          const gx = 36 + (g - 0.5) * 49.5;
          const hasBar = stage >= 2 && sorted.includes(g);
          gapsSvg += `
            <g data-g="${g}" style="cursor:pointer">
              <rect x="${gx - 8}" y="52" width="16" height="64" rx="5"
                fill="${hasBar ? 'rgba(244,63,94,0.28)' : 'rgba(148,163,184,0.10)'}"
                stroke="${hasBar ? '#f43f5e' : 'var(--border-bright)'}" stroke-dasharray="${hasBar ? '' : '3,3'}" stroke-width="${hasBar ? 2.2 : 1.1}" />
              ${hasBar ? `<line x1="${gx}" y1="56" x2="${gx}" y2="112" stroke="#fda4af" stroke-width="3.5" stroke-linecap="round" />` : ''}
              <text x="${gx}" y="131" text-anchor="middle" font-size="10.8" font-weight="800" fill="${hasBar ? '#f43f5e' : 'var(--muted)'}">#${g}</text>
            </g>
          `;
        }
      }

      const boxes = clubs.map((name, i) => {
        const x = 18 + i * 123, y = 152;
        return `
          <rect x="${x}" y="${y}" width="114" height="58" rx="9" fill="var(--card)" stroke="${stage >= 2 ? cols[i] : 'var(--border)'}" stroke-width="1.8" />
          <text x="${x + 57}" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="850" fill="${cols[i]}">${name}</text>
          <text x="${x + 57}" y="${y + 45}" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${stage >= 2 ? parts[i] + ' vé' : '≥ 1 vé'}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="25" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">10 Ngôi Sao ★ Tạo Đúng 9 Khe Ở Giữa — Chọn 3 Khe Đặt Vách Ngăn</text>
        ${starsSvg}
        ${gapsSvg}
        ${boxes}
        <rect x="18" y="220" width="484" height="38" rx="9" fill="var(--card-alt)" stroke="${stage >= 3 ? '#10b981' : 'var(--border)'}" />
        <text x="260" y="244" text-anchor="middle" font-size="13.2" font-weight="900" fill="${stage >= 3 ? '#10b981' : 'var(--fg)'}">
          ${stage >= 3 ? '★ Số cách chọn 3 khe trong 9 khe: C(9, 3) = (9 × 8 × 7) / 6 = 84 cách!' : (stage === 0 ? 'Bước 0: 10 tấm vé giống nhau cần chia thành 4 phần khác rỗng' : '9 khe hợp lệ (#1 .. #9) đảm bảo mỗi nhóm luôn có ≥ 1 ngôi sao!')}
        </text>
      `;

      el.querySelector('#us212-info').innerHTML = stage < 2
        ? `Bấm <b>▶ Bước tiếp theo</b> để đặt 3 vách ngăn chia 10 ngôi sao cho 4 CLB!`
        : `Vách tại khe <code>{${sorted.join(', ')}}</code> ⇄ Nghiệm <code>(${parts.join(' + ')}) = 10</code>. Tổng cộng có <b>C(9, 3) = 84 cách</b>!`;
    }

    svg.onclick = (e) => {
      const gEl = e.target.closest('[data-g]');
      if (!gEl) return;
      const g = parseInt(gEl.getAttribute('data-g'), 10);
      stage = Math.max(3, stage);
      if (bars.includes(g)) return;
      // Replace nearest bar
      let bestI = 0, bestD = 99;
      bars.forEach((b, i) => { if (Math.abs(b - g) < bestD) { bestD = Math.abs(b - g); bestI = i; } });
      bars[bestI] = g;
      render();
    };
    el.querySelector('#us212-rnd').onclick = () => {
      const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      pool.sort(() => Math.random() - 0.5);
      bars = pool.slice(0, 3).sort((a, b) => a - b);
      stage = Math.max(3, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 2) bars = [2, 5, 6];
      if (st === 4) bars = [3, 6, 8];
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 212-2: CẬN DƯỚI LỆCH a>=0, b>=1, c>=2, d>=3 (a+b+c+d = 15 -> C(12,3) = 220)
  // ==========================================================================
  regVar('212-2', 'Chuẩn Hóa Cận Dưới Lệch (0, 1, 2, 3): Khóa Trước 6 Đơn Vị ⇒ C(9 + 3, 3) = 220 Bộ', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bốn giỏ <code>a, b, c, d</code> có tổng <code>15</code> với mức sàn bắt buộc khác nhau: <code>0, 1, 2, 3</code>.',
    '👣 <b>Bước 1/4:</b> Phát trước đúng định mức sàn vào 4 giỏ: <code>0 + 1 + 2 + 3 = 6</code> viên bi khóa cố định!',
    '🔎 <b>Bước 2/4:</b> Còn lại <code>15 − 6 = 9</code> viên bi tự do chia vào 4 giỏ (lúc này mỗi giỏ nhận thêm <code>≥ 0</code> viên)!',
    '📐 <b>Bước 3/4:</b> Xếp chung <code>9</code> ngôi sao tự do và <code>3</code> vách ngăn trên <code>9 + 3 = 12</code> vị trí!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số bộ nghiệm nguyên là <b>C(12, 3) = 220 bộ</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us212b-svg" viewBox="0 0 520 260" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="us212b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#us212b-svg');

    function render() {
      const floors = [0, 1, 2, 3], extras = [2, 0, 4, 3]; // sum extra = 9
      const names = ['a ≥ 0', 'b ≥ 1', 'c ≥ 2', 'd ≥ 3'];
      const bins = names.map((nm, i) => {
        const x = 22 + i * 122, y = 46;
        let dots = '';
        for (let f = 0; f < floors[i]; f++) {
          dots += `<circle cx="${x + 24 + f * 24}" cy="${y + 46}" r="9" fill="#f59e0b" /><text x="${x + 24 + f * 24}" y="${y + 50}" text-anchor="middle" font-size="10" font-weight="900" fill="#111827">🔒</text>`;
        }
        if (stage >= 2) {
          for (let e = 0; e < extras[i]; e++) {
            dots += `<circle cx="${x + 20 + e * 22}" cy="${y + 78}" r="8.5" fill="#10b981" />`;
          }
        }
        return `
          <rect x="${x}" y="${y}" width="110" height="114" rx="10" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.5" />
          <text x="${x + 55}" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">${nm}</text>
          ${stage >= 1 ? dots : ''}
          <text x="${x + 55}" y="${y + 103}" text-anchor="middle" font-size="11.5" font-weight="850" fill="var(--muted)">
            ${stage >= 2 ? `Sàn ${floors[i]} + Tự do ${extras[i]}` : `Cần tối thiểu ${floors[i]}`}
          </text>
        `;
      }).join('');

      // 12 slots (9 stars + 3 bars): e.g. ★ ★ | | ★ ★ ★ ★ | ★ ★ ★
      const pattern = ['★', '★', '|', '|', '★', '★', '★', '★', '|', '★', '★', '★'];
      const slots = stage >= 3 ? pattern.map((ch, idx) => {
        const sx = 24 + idx * 39.8;
        const isBar = ch === '|';
        return `
          <rect x="${sx}" y="176" width="34" height="34" rx="6" fill="${isBar ? 'rgba(244,63,94,0.28)' : 'rgba(16,185,129,0.22)'}" stroke="${isBar ? '#f43f5e' : '#10b981'}" stroke-width="1.6" />
          <text x="${sx + 17}" y="198" text-anchor="middle" font-size="13.5" font-weight="900" fill="${isBar ? '#fda4af' : '#10b981'}">${ch}</text>
        `;
      }).join('') : '';

      svg.innerHTML = `
        <text x="260" y="25" text-anchor="middle" font-size="13.3" font-weight="900" fill="var(--fg)">Đổi Biến Khử Sàn Lệch: a′ + b′ + c′ + d′ = 15 − (0+1+2+3) = 9</text>
        ${bins}
        ${slots}
        <text x="260" y="238" text-anchor="middle" font-size="14" font-weight="900" fill="${stage >= 4 ? '#10b981' : '#f59e0b'}">
          ${stage >= 3 ? '★ Chọn 3 chỗ đặt vách trong 12 chỗ: C(12, 3) = 220 bộ nghiệm!' : 'Bước 1–2: Khóa 6 đơn vị sàn (vàng), còn 9 đơn vị tự do (xanh lá)'}
        </text>
      `;
      el.querySelector('#us212b-info').innerHTML =
        `Hai vách ngăn được phép đứng sát nhau (như <code>b′ = 0</code> ở trên ứng với <code>b = 1</code>) nên tổng số vị trí là <code>9 + 3 = 12</code> ⇒ <b>C(12, 3) = 220</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 212-3: CHỌN 5 TRẠM ĐÈN KHÔNG KỀ NHAU TRÊN 15 TRẠM (C(11,5) = 462)
  // ==========================================================================
  regVar('212-3', 'Song Ánh Kaplansky (AMC 10A): 10 Đèn Tắt Tạo 11 Khe Cho 5 Đèn Sáng ⇒ C(11, 5) = 462', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dãy <code>15</code> trạm đèn <code>1..15</code>; cần bật <code>5</code> trạm sao cho không có 2 trạm sáng nào kề nhau.',
    '👣 <b>Bước 1/4:</b> Tách <code>10</code> bóng đèn TẮT xếp ra trước thành một hàng ngang!',
    '🔎 <b>Bước 2/4:</b> Quanh <code>10</code> bóng tắt xuất hiện đúng <b>11 khe</b> (9 khe giữa + 2 khe ở hai đầu mút ngoài cùng).',
    '📐 <b>Bước 3/4:</b> Thả <code>5</code> bóng SÁNG vào <code>5</code> trong <code>11</code> khe rồi đánh số lại <code>1..15</code> — không bao giờ có 2 bóng sáng chạm nhau!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số cách chọn chính bằng <b>C(11, 5) = 462 cách</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us212c-svg" viewBox="0 0 520 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>💡 Minh họa cấu hình 5 trạm sáng tách rời:</span>
          <button type="button" id="us212c-rnd" class="btn btn-primary stepper-btn">🎲 Sinh cấu hình hợp lệ mới</button>
        </div>
        <div class="readout-box readout-mono" id="us212c-info"></div>
      </div>
    `;
    let gapPick = [0, 2, 5, 7, 10]; // 5 chosen gaps out of 0..10
    let stage = 0;
    const svg = el.querySelector('#us212c-svg');

    function gapsToPositions(gp) {
      // If sorted gap indices are g_0 < g_1 < ... < g_4 in 0..10, actual 1-based positions in 1..15 are g_i + i + 1!
      return gp.slice().sort((a, b) => a - b).map((g, i) => g + i + 1);
    }

    function render() {
      const pos15 = gapsToPositions(gapPick);
      let row15 = '';
      for (let p = 1; p <= 15; p++) {
        const on = stage >= 3 && pos15.includes(p);
        const x = 14 + (p - 1) * 33.2;
        row15 += `
          <rect x="${x}" y="46" width="29" height="42" rx="6"
            fill="${on ? 'rgba(250,204,21,0.34)' : 'var(--card)'}"
            stroke="${on ? '#fde047' : 'var(--border)'}" stroke-width="${on ? 2.2 : 1.1}" />
          <text x="${x + 14.5}" y="65" text-anchor="middle" font-size="12" font-weight="900" fill="${on ? '#fde047' : 'var(--muted)'}">${on ? '💡' : '○'}</text>
          <text x="${x + 14.5}" y="82" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">${p}</text>
        `;
      }

      // 11 gaps interleaved with 10 OFF bulbs
      let bij = '';
      if (stage >= 1) {
        for (let i = 0; i <= 10; i++) {
          const gx = 24 + i * 45;
          const picked = stage >= 3 && gapPick.includes(i);
          if (stage >= 2) {
            bij += `
              <rect x="${gx - 10}" y="128" width="20" height="36" rx="5"
                fill="${picked ? 'rgba(16,185,129,0.35)' : 'rgba(56,189,248,0.12)'}"
                stroke="${picked ? '#10b981' : '#38bdf8'}" stroke-dasharray="${picked ? '' : '3,2'}" stroke-width="${picked ? 2.2 : 1.2}" />
              <text x="${gx}" y="150" text-anchor="middle" font-size="10.8" font-weight="900" fill="${picked ? '#10b981' : '#38bdf8'}">${picked ? '★' : i + 1}</text>
            `;
          }
          if (i < 10) {
            bij += `<circle cx="${gx + 22.5}" cy="146" r="9.5" fill="var(--card)" stroke="var(--muted)" stroke-width="1.5" />
                    <text x="${gx + 22.5}" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">○</text>`;
          }
        }
      }

      svg.innerHTML = `
        <text x="260" y="25" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">15 Trạm Đèn Đại Lộ — Cấm 2 Trạm Sáng Đứng Cạnh Nhau</text>
        ${row15}
        <text x="260" y="114" text-anchor="middle" font-size="12" font-weight="850" fill="#38bdf8">
          ${stage >= 1 ? 'Song ánh: Xếp 10 bóng Tắt (○) trước → Sinh ra 11 khe hợp lệ để thả 5 bóng Sáng (★):' : ''}
        </text>
        ${bij}
        <rect x="20" y="186" width="480" height="52" rx="10" fill="var(--card-alt)" stroke="${stage >= 4 ? '#10b981' : 'var(--border)'}" />
        <text x="260" y="217" text-anchor="middle" font-size="13.8" font-weight="900" fill="${stage >= 4 ? '#10b981' : 'var(--fg)'}">
          ${stage >= 3 ? `★ C(15 − 5 + 1, 5) = C(11, 5) = 462 cách! (Đang bật trạm: ${pos15.join(', ')})` : 'Bấm ▶ Bước tiếp theo để mở song ánh 10 Đèn Tắt – 11 Khe Trống!'}
        </text>
      `;
      el.querySelector('#us212c-info').innerHTML =
        `Khe được chọn <code>[${gapPick.map(g => g + 1).join(', ')}]</code> trong 11 khe ⇄ Vị trí trạm đèn <code>[${pos15.join(', ')}]</code> (luôn cách nhau <code>≥ 2</code>)!`;
    }

    el.querySelector('#us212c-rnd').onclick = () => {
      const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      pool.sort(() => Math.random() - 0.5);
      gapPick = pool.slice(0, 5).sort((a, b) => a - b);
      stage = Math.max(3, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 212-4: CHIA 14 KẸO CHO 4 BẠN VỚI TRẦN 1 <= x_i <= 5 (286 - 224 + 6 = 68)
  // ==========================================================================
  regVar('212-4', 'Chia Kẹo Chặn Hai Đầu (1 ≤ xᵢ ≤ 5, Tổng 14): Sàng Bao Hàm – Loại Trừ 286 − 224 + 6 = 68', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chia <code>14</code> kẹo cho 4 bạn, mỗi bạn từ <code>1</code> đến <code>5</code> viên.',
    '👣 <b>Bước 1/4 (Bỏ trần trên):</b> Nghiệm nguyên dương <code>x₁+x₂+x₃+x₄ = 14 (xᵢ ≥ 1)</code> có <code>C(13, 3) = 286</code> cách.',
    '🚫 <b>Bước 2/4 (Trừ 1 bạn vi phạm ≥ 6):</b> Có <code>4 × C(8, 3) = 4 × 56 = 224</code> lượt vi phạm (còn <code>286 − 224 = 62</code> — chưa dừng!).',
    '🔄 <b>Bước 3/4 (Cộng bù 2 bạn cùng ≥ 6):</b> Các bộ <code>(6,6,1,1)</code> bị trừ lặp 2 lần ⇒ Cộng bù <code>C(4,2) × C(3,3) = +6</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khớp cả 2 phương pháp: <code>286 − 224 + 6 = 84 − 16 = <b>68 cách</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us212d-svg" viewBox="0 0 520 258" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="us212d-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#us212d-svg');

    function render() {
      svg.innerHTML = `
        <text x="142" y="24" text-anchor="middle" font-size="12.8" font-weight="900" fill="#38bdf8">CÁCH 1: BAO HÀM – LOẠI TRỪ</text>
        <rect x="16" y="38" width="252" height="44" rx="8" fill="${stage >= 1 ? 'rgba(56,189,248,0.18)' : 'var(--card)'}" stroke="#38bdf8" />
        <text x="142" y="65" text-anchor="middle" font-size="12.2" font-weight="850" fill="var(--fg)">Tổng không trần: C(13,3) = +286</text>

        <rect x="16" y="92" width="252" height="44" rx="8" fill="${stage >= 2 ? 'rgba(244,63,94,0.18)' : 'var(--card)'}" stroke="#f43f5e" />
        <text x="142" y="119" text-anchor="middle" font-size="12.2" font-weight="850" fill="var(--fg)">Trừ 1 bạn ≥ 6: −4·C(8,3) = −224</text>

        <rect x="16" y="146" width="252" height="44" rx="8" fill="${stage >= 3 ? 'rgba(245,158,11,0.22)' : 'var(--card)'}" stroke="#f59e0b" />
        <text x="142" y="173" text-anchor="middle" font-size="12.2" font-weight="850" fill="var(--fg)">Bù 2 bạn ≥ 6 (6,6,1,1): +C(4,2) = +6</text>

        <rect x="16" y="202" width="252" height="42" rx="9" fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="2" />
        <text x="142" y="228" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">
          ${stage >= 3 ? '286 − 224 + 6 = 68 ★' : 'Đang mở từng tầng sàng PIE...'}
        </text>

        <rect x="284" y="38" width="220" height="206" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="394" y="62" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">CÁCH 2: ĐỔI BIẾN ĐỐI XỨNG</text>
        <text x="394" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Đặt yᵢ = 5 − xᵢ ∈ {0, 1, 2, 3, 4}</text>
        <text x="394" y="112" text-anchor="middle" font-size="12.2" font-weight="850" fill="#fde047">y₁ + y₂ + y₃ + y₄ = 20 − 14 = 6</text>
        <line x1="300" y1="128" x2="488" y2="128" stroke="var(--border)" />
        <text x="394" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">• Mọi yᵢ ≥ 0: C(9, 3) = 84</text>
        <text x="394" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#f43f5e">• Loại (6,0,0,0) [4] &amp; (5,1,0,0) [12]</text>
        <text x="394" y="218" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">${stage >= 4 ? '84 − 16 = 68 cách ★' : ''}</text>
      `;
      el.querySelector('#us212d-info').innerHTML =
        `Đối chiếu hai hướng giải độc lập: cả Bao hàm – Loại trừ (<code>286 − 224 + 6</code>) lẫn Đổi biến từ trần xuống (<code>84 − 16</code>) đều chốt <b>68 cách</b>!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 312-1 (g8_expectation): KỲ VỌNG TRẢ MŨ E[X] = 1 & MÔ PHỎNG MONTE CARLO 1000 LẦN
  // ==========================================================================
  REG.g8_expectation = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us312-svg" viewBox="0 0 520 272" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎓 Sĩ số N = <b id="us312-nl" class="readout-mono">10</b></span>
          <input id="us312-n" type="range" min="2" max="12" value="10" class="ctrl-slider" style="max-width:140px" />
          <button type="button" id="us312-sim" class="btn btn-primary stepper-btn">🎲 Chia mũ ngẫu nhiên 1000 ván</button>
        </div>
        <div class="readout-box readout-mono" id="us312-info"></div>
      </div>
    `;
    let N = 10, stage = 0;
    let samplePerm = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let empMean = 1.000, hist = [368, 368, 184, 61, 15, 4];
    const svg = el.querySelector('#us312-svg'), nIn = el.querySelector('#us312-n');

    function runMonteCarlo() {
      const trials = 1000;
      let totalHits = 0;
      const counts = [0, 0, 0, 0, 0, 0];
      let lastArr = [];
      for (let t = 0; t < trials; t++) {
        const arr = Array.from({ length: N }, (_, i) => i + 1);
        for (let i = N - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        let h = 0;
        for (let i = 0; i < N; i++) if (arr[i] === i + 1) h++;
        totalHits += h;
        counts[Math.min(5, h)]++;
        if (t === trials - 1) lastArr = arr;
      }
      samplePerm = lastArr;
      empMean = totalHits / trials;
      hist = counts;
    }

    function render() {
      el.querySelector('#us312-nl').textContent = `${N} học sinh`;
      if (samplePerm.length !== N) runMonteCarlo();

      let slots = '';
      let curMatches = 0;
      for (let i = 0; i < N; i++) {
        const col = i % 6, row = Math.floor(i / 6);
        const x = 14 + col * 43, y = 48 + row * 66;
        const hit = samplePerm[i] === i + 1;
        if (hit) curMatches++;
        slots += `
          <rect x="${x}" y="${y}" width="39" height="56" rx="7"
            fill="${stage >= 1 && hit ? 'rgba(16,185,129,0.32)' : 'var(--card)'}"
            stroke="${stage >= 1 && hit ? '#10b981' : 'var(--border)'}" stroke-width="${hit ? 2.1 : 1.1}" />
          <text x="${x + 19.5}" y="${y + 18}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">HS#${i + 1}</text>
          <text x="${x + 19.5}" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="900" fill="${hit ? '#10b981' : 'var(--fg)'}">🎩${samplePerm[i]}</text>
        `;
      }

      // Histogram on Right
      let bars = '';
      hist.forEach((c, k) => {
        const bx = 296 + k * 35;
        const bh = Math.min(110, (c / 1000) * 240);
        bars += `
          <rect x="${bx}" y="${172 - bh}" width="26" height="${bh}" rx="4" fill="rgba(56,189,248,0.42)" stroke="#38bdf8" />
          <text x="${bx + 13}" y="188" text-anchor="middle" font-size="11" font-weight="850" fill="var(--fg)">${k === 5 ? '5+' : k}</text>
          <text x="${bx + 13}" y="${167 - bh}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">${Math.round(c / 10)}%</text>
        `;
      });

      svg.innerHTML = `
        <text x="142" y="24" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Ván Mẫu (N = ${N}, Đúng mũ: ${curMatches})</text>
        ${slots}
        <rect x="14" y="188" width="254" height="68" rx="9" fill="var(--card-alt)" stroke="#10b981" stroke-width="1.6" />
        <text x="141" y="212" text-anchor="middle" font-size="12" font-weight="850" fill="#38bdf8">Biến chỉ thị: E[Iₖ] = P(Mũ k đúng) = 1/${N}</text>
        <text x="141" y="239" text-anchor="middle" font-size="13.8" font-weight="900" fill="#10b981">
          ${stage >= 2 ? `★ E[X] = ${N} × (1/${N}) = 1 (BẤT BIẾN!)` : 'X = I₁ + I₂ + ... + I_N'}
        </text>

        <text x="398" y="24" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Phân Phối 1000 Ván Thử (Số mũ đúng)</text>
        ${bars}
        <rect x="288" y="200" width="218" height="56" rx="9" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="397" y="222" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Trung bình 1000 ván ngẫu nhiên:</text>
        <text x="397" y="244" text-anchor="middle" font-size="14" font-weight="900" fill="#fbbf24">X̄ = ${empMean.toFixed(3)} ≈ 1.000 ★</text>
      `;

      el.querySelector('#us312-info').innerHTML =
        `Dù đổi sĩ số <code>N = ${N}</code> (có <code>${N}!</code> cách phát mũ), tổng <code>${N}</code> biến chỉ thị <code>E[I₁] + ... + E[I_${N}] = ${N} × (1/${N})</code> vẫn luôn bằng đúng <b>1 học sinh</b>!`;
    }

    nIn.oninput = () => { N = parseInt(nIn.value, 10); runMonteCarlo(); stage = Math.max(2, stage); render(); };
    el.querySelector('#us312-sim').onclick = () => { runMonteCarlo(); stage = Math.max(2, stage); render(); };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      N = st === 1 ? 3 : 10;
      nIn.value = N;
      runMonteCarlo();
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 312-2: KỲ VỌNG CẶP NAM - NỮ KỀ NHAU (6 NAM, 4 NỮ -> 9 × 8/15 = 24/5 = 4.8)
  // ==========================================================================
  regVar('312-2', '9 Cầu Nối Chỉ Thị Giữa 6 Nam & 4 Nữ: E[X] = 9 × (2·6·4 / 90) = 24/5 = 4.8 Cặp', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xếp ngẫu nhiên <code>6</code> Nam (Xanh) và <code>4</code> Nữ (Hồng) trên hàng ngang 10 ghế.',
    '👣 <b>Bước 1/4:</b> Giữa 10 ghế có đúng <b>9 khe kề nhau</b> <code>I₁, I₂, ..., I₉</code> — ta chỉ xét từng khe độc lập!',
    '🔎 <b>Bước 2/4:</b> Tại 1 khe bất kỳ: xác suất 2 ghế khác giới là <code>(6×4) / C(10, 2) = 24 / 45 = 8 / 15</code>!',
    '📐 <b>Bước 3/4:</b> Cộng tuyến tính cả 9 khe: <code>E[X] = 9 × (8 / 15) = 72 / 15</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Rút gọn tối giản thu được <b>E[X] = 24/5 = 4.8 cặp giao lưu</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us312b-svg" viewBox="0 0 520 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧑‍🤝‍🧑 Xáo trộn hàng 6 Nam – 4 Nữ:</span>
          <button type="button" id="us312b-shuf" class="btn btn-primary stepper-btn">🔀 Xếp ngẫu nhiên mới</button>
        </div>
        <div class="readout-box readout-mono" id="us312b-info"></div>
      </div>
    `;
    let row = ['B', 'G', 'B', 'B', 'G', 'B', 'G', 'G', 'B', 'B'];
    let stage = 0;
    const svg = el.querySelector('#us312b-svg');

    function render() {
      let people = '', bridges = '', hits = 0;
      for (let i = 0; i < 10; i++) {
        const x = 18 + i * 49.5;
        const isB = row[i] === 'B';
        people += `
          <rect x="${x}" y="58" width="38" height="48" rx="8"
            fill="${isB ? 'rgba(56,189,248,0.26)' : 'rgba(244,114,182,0.26)'}"
            stroke="${isB ? '#38bdf8' : '#f472b6'}" stroke-width="2" />
          <text x="${x + 19}" y="87" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${isB ? 'Nam' : 'Nữ'}</text>
        `;
        if (i < 9 && stage >= 1) {
          const diff = row[i] !== row[i + 1];
          if (diff) hits++;
          const bx = x + 38;
          bridges += `
            <line x1="${bx}" y1="82" x2="${bx + 11.5}" y2="82" stroke="${diff ? '#10b981' : 'var(--border)'}" stroke-width="${diff ? 4 : 1.5}" />
            <circle cx="${bx + 5.75}" cy="122" r="9" fill="${diff ? 'rgba(16,185,129,0.3)' : 'var(--card)'}" stroke="${diff ? '#10b981' : 'var(--border)'}" />
            <text x="${bx + 5.75}" y="126" text-anchor="middle" font-size="10.5" font-weight="900" fill="${diff ? '#10b981' : 'var(--muted)'}">${diff ? '1' : '0'}</text>
          `;
        }
      }

      svg.innerHTML = `
        <text x="260" y="26" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">10 Ghế &amp; 9 Khe Chỉ Thị I₁..I₉ ${stage >= 1 ? `(Hàng mẫu đang có ${hits} cặp Nam–Nữ)` : ''}</text>
        ${people}
        ${bridges}
        <rect x="20" y="152" width="480" height="82" rx="10" fill="var(--card-alt)" stroke="${stage >= 3 ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
        <text x="260" y="178" text-anchor="middle" font-size="12.5" font-weight="850" fill="#38bdf8">
          Xác suất khác giới tại 1 khe kề bất kỳ: P(Iₖ = 1) = (6 × 4) / C(10, 2) = 24 / 45 = 8 / 15
        </text>
        <text x="260" y="214" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">
          ${stage >= 3 ? '★ Kỳ vọng tổng 9 khe: E[X] = 9 × (8 / 15) = 24/5 = 4.8 cặp!' : 'Bấm ▶ Bước tiếp theo để cộng tuyến tính 9 biến chỉ thị!'}
        </text>
      `;
      el.querySelector('#us312b-info').innerHTML =
        `Công thức tổng quát cho <code>a</code> Nam, <code>b</code> Nữ: <code>E[X] = (a + b − 1) × 2ab / [(a+b)(a+b−1)] = 2ab / (a + b) = 48/10 = <b>4.8</b></code>!`;
    }

    el.querySelector('#us312b-shuf').onclick = () => {
      row.sort(() => Math.random() - 0.5);
      stage = Math.max(2, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 312-3: KỲ VỌNG SỐ ĐỈNH NÚI TRÊN VÒNG TRÒN 9 SỐ 1..9 (HMMT -> 9 × 1/3 = 3)
  // ==========================================================================
  regVar('312-3', 'Vòng Tròn 9 Số Phân Biệt (HMMT): Đối Xứng Cụm 3 Ghế P(Đỉnh) = 1/3 ⇒ E[X] = 3 Đỉnh Núi', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chín số phân biệt <code>1..9</code> xếp ngẫu nhiên quanh vòng tròn 9 ghế.',
    '👣 <b>Bước 1/4:</b> Xét một ghế cố định <code>k</code> cùng hai ghế hàng xóm trái – phải tạo thành bộ 3 số phân biệt.',
    '🔎 <b>Bước 2/4:</b> Mọi bộ 3 số phân biệt <code>{a &lt; b &lt; c}</code> có <code>3! = 6</code> hoán vị đồng khả năng, đúng <b>2 hoán vị</b> đặt <code>c</code> ở giữa (<code>a–c–b, b–c–a</code>)!',
    '📐 <b>Bước 3/4:</b> Suy ra tại mỗi ghế, xác suất là "Đỉnh núi" luôn bằng <code>2/6 = 1/3</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng tuyến tính 9 ghế quanh vòng tròn: <b>E[X] = 9 × (1/3) = 3 đỉnh núi</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us312c-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⛰️ Xáo trộn vòng tròn 9 số 1..9:</span>
          <button type="button" id="us312c-shuf" class="btn btn-primary stepper-btn">🎲 Xoay hoán vị ngẫu nhiên</button>
        </div>
        <div class="readout-box readout-mono" id="us312c-info"></div>
      </div>
    `;
    let vals = [9, 2, 7, 4, 8, 1, 6, 3, 5];
    let stage = 0;
    const svg = el.querySelector('#us312c-svg');

    function render() {
      const cx = 136, cy = 138, R = 88;
      let nodes = '', peaks = 0;
      for (let i = 0; i < 9; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 9;
        const x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
        const prev = vals[(i + 8) % 9], next = vals[(i + 1) % 9];
        const isPeak = vals[i] > prev && vals[i] > next;
        if (isPeak) peaks++;
        const hi = stage >= 1 && isPeak;
        nodes += `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20"
            fill="${hi ? 'rgba(16,185,129,0.34)' : 'var(--card)'}"
            stroke="${hi ? '#10b981' : 'var(--border-bright)'}" stroke-width="${hi ? 2.6 : 1.5}" />
          <text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="900" fill="${hi ? '#fde047' : 'var(--fg)'}">${vals[i]}${hi ? '▲' : ''}</text>
        `;
      }

      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--border-bright)" stroke-width="1.8" stroke-dasharray="5,4" />
        ${nodes}
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">
          ${stage >= 1 ? `Mẫu: ${peaks} đỉnh` : 'Vòng 9 số'}
        </text>

        <rect x="268" y="28" width="236" height="212" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="386" y="52" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38bdf8">6 THỨ TỰ CỦA 3 GHẾ LIÊN TIẾP</text>
        <text x="386" y="78" text-anchor="middle" font-size="12" font-weight="850" fill="#10b981">✓ a &lt; c &gt; b &nbsp;(Giữa cực đại!)</text>
        <text x="386" y="98" text-anchor="middle" font-size="12" font-weight="850" fill="#10b981">✓ b &lt; c &gt; a &nbsp;(Giữa cực đại!)</text>
        <text x="386" y="120" text-anchor="middle" font-size="11.8" font-weight="750" fill="var(--muted)">✗ c – a – b &nbsp;|&nbsp; ✗ c – b – a</text>
        <text x="386" y="140" text-anchor="middle" font-size="11.8" font-weight="750" fill="var(--muted)">✗ a – b – c &nbsp;|&nbsp; ✗ b – a – c</text>
        <line x1="286" y1="156" x2="486" y2="156" stroke="var(--border)" />
        <text x="386" y="182" text-anchor="middle" font-size="12.5" font-weight="850" fill="var(--fg)">P(Ghế k là đỉnh) = 2 / 6 = 1/3</text>
        <text x="386" y="216" text-anchor="middle" font-size="15" font-weight="900" fill="#10b981">
          ${stage >= 3 ? '★ E[X] = 9 × (1/3) = 3!' : ''}
        </text>
      `;
      el.querySelector('#us312c-info').innerHTML =
        `Vòng tròn mẫu hiện có <b>${peaks} đỉnh núi</b> (trên toàn bộ <code>8! = 40,320</code> vòng tròn, trung bình cộng luôn bằng chính xác <b>3 đỉnh núi</b>)!`;
    }

    el.querySelector('#us312c-shuf').onclick = () => {
      vals.sort(() => Math.random() - 0.5);
      stage = Math.max(2, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 312-4: BÀI TOÁN SƯU TẬP ĐỦ 6 HUY HIỆU COUPON COLLECTOR (14.7 HỘP)
  // ==========================================================================
  regVar('312-4', 'Cầu Thang Kỳ Vọng Sưu Tập 6 Huy Hiệu (CMIMC / AIME): 6·(1 + 1/2 + ... + 1/6) = 14.7 Hộp', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cần sưu tập đủ <code>6</code> mẫu huy hiệu khác nhau từ các hộp quà ngẫu nhiên đồng khả năng <code>1/6</code>.',
    '👣 <b>Bước 1/4:</b> Chặng 1 &amp; 2: Mẫu đầu tốn đúng <code>6/6 = 1</code> hộp; mẫu thứ 2 có xác suất <code>5/6</code> nên tốn trung bình <code>6/5 = 1.2</code> hộp.',
    '🔎 <b>Bước 2/4:</b> Chặng 3 &amp; 4: Xác suất giảm còn <code>4/6</code> và <code>3/6</code> ⇒ Tốn trung bình <code>1.5</code> hộp và <code>2.0</code> hộp.',
    '📐 <b>Bước 3/4:</b> Chặng 5 &amp; 6 (Khó nhất!): Săn 2 mẫu cuối có xác suất <code>2/6</code> và <code>1/6</code> ⇒ Tốn tới <code>3.0 + 6.0 = 9.0</code> hộp!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng 6 bậc thang: <b>1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7 hộp (147/10)</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us312d-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎁 Mở thử hộp bí ẩn thực tế:</span>
          <button type="button" id="us312d-try" class="btn btn-primary stepper-btn">🎲 Thử sưu tập đủ 6 mẫu (1 lượt)</button>
        </div>
        <div class="readout-box readout-mono" id="us312d-info"></div>
      </div>
    `;
    let stage = 0, lastDraws = null;
    const svg = el.querySelector('#us312d-svg');

    function render() {
      const steps = [
        { k: 1, p: '6/6', e: 1.0, minSt: 1 },
        { k: 2, p: '5/6', e: 1.2, minSt: 1 },
        { k: 3, p: '4/6', e: 1.5, minSt: 2 },
        { k: 4, p: '3/6', e: 2.0, minSt: 2 },
        { k: 5, p: '2/6', e: 3.0, minSt: 3 },
        { k: 6, p: '1/6', e: 6.0, minSt: 3 }
      ];

      const bars = steps.map((s, i) => {
        const x = 24 + i * 80;
        const bh = s.e * 22;
        const on = stage >= s.minSt;
        return `
          <rect x="${x}" y="${198 - bh}" width="62" height="${bh}" rx="7"
            fill="${on ? (i >= 4 ? 'rgba(245,158,11,0.38)' : 'rgba(16,185,129,0.34)') : 'rgba(148,163,184,0.14)'}"
            stroke="${on ? (i >= 4 ? '#f59e0b' : '#10b981') : 'var(--border)'}" stroke-width="1.8" />
          <text x="${x + 31}" y="216" text-anchor="middle" font-size="11.5" font-weight="850" fill="var(--fg)">Mẫu #${s.k}</text>
          <text x="${x + 31}" y="232" text-anchor="middle" font-size="10.8" font-weight="750" fill="var(--muted)">p = ${s.p}</text>
          <text x="${x + 31}" y="${191 - bh}" text-anchor="middle" font-size="12.5" font-weight="900" fill="${on ? 'var(--fg)' : 'var(--muted)'}">${on ? s.e + ' hộp' : '?'}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="24" text-anchor="middle" font-size="13.2" font-weight="900" fill="var(--fg)">Số Hộp Trung Bình Cần Mở Ở Từng Chặng E[Tₖ] = 1 / pₖ</text>
        <line x1="18" y1="198" x2="502" y2="198" stroke="var(--border-bright)" stroke-width="1.5" />
        ${bars}
        <text x="260" y="254" text-anchor="middle" font-size="14" font-weight="900" fill="${stage >= 4 ? '#10b981' : '#38bdf8'}">
          ${stage >= 4 ? '★ Tổng kỳ vọng: 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7 hộp (147/10)!' : 'Hai mẫu cuối (#5, #6) ngốn tới 9.0 / 14.7 hộp!'}
        </text>
      `;

      el.querySelector('#us312d-info').innerHTML = lastDraws
        ? `Lượt mở thử vừa tốn <b>${lastDraws.length} hộp</b>: <code>[${lastDraws.join(', ')}]</code> (Lý thuyết trung bình vô hạn lượt = <b>14.7 hộp</b>)!`
        : `Bấm nút <b>🎲 Thử sưu tập đủ 6 mẫu</b> để xem chuỗi mở hộp ngẫu nhiên thực tế!`;
    }

    el.querySelector('#us312d-try').onclick = () => {
      const seen = new Set(), seq = [];
      while (seen.size < 6) {
        const x = 1 + Math.floor(Math.random() * 6);
        seen.add(x);
        seq.push('#' + x);
      }
      lastDraws = seq;
      stage = Math.max(3, stage);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 412-1 (g9_germainrelay): TÍCH KHỬ DÂY CHUYỀN SOPHIE GERMAIN (AIME -> 373)
  // ==========================================================================
  REG.g9_germainrelay = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us412-svg" viewBox="0 0 520 268" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔗 Số cặp ngoặc dây chuyền <b>k = <span id="us412-klbl" class="readout-mono">5</span> / 5</b></span>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="us412-k" type="range" min="1" max="5" step="1" value="5" class="ctrl-slider" style="width:130px;" />
            <button type="button" id="us412-full" class="btn btn-primary stepper-btn">★ Đủ 5 cặp (= 373)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="us412-info"></div>
      </div>
    `;
    let stage = 0, kCnt = 5;
    const svg = el.querySelector('#us412-svg'), kIn = el.querySelector('#us412-k');

    function render() {
      const numX = [10, 22, 34, 46, 58].slice(0, kCnt);
      const denX = [4, 16, 28, 40, 52].slice(0, kCnt);
      el.querySelector('#us412-klbl').textContent = String(kCnt);

      const lastR = numX[kCnt - 1] + 3;
      const valTop = lastR * lastR + 9, valBot = 10, ratioVal = valTop / valBot;

      const numCards = numX.map((x, i) => {
        const px = 16 + i * 99;
        const l = x - 3, r = x + 3;
        return `
          <rect x="${px}" y="52" width="92" height="58" rx="8" fill="var(--card)" stroke="#38bdf8" stroke-width="1.6" />
          <text x="${px + 46}" y="71" text-anchor="middle" font-size="11.5" font-weight="900" fill="#38bdf8">${x}⁴ + 324</text>
          ${stage >= 2 ? `
            <text x="${px + 24}" y="96" text-anchor="middle" font-size="11.2" font-weight="850" fill="${stage >= 3 ? 'var(--muted)' : 'var(--fg)'}" text-decoration="${stage >= 3 ? 'line-through' : 'none'}">f(${l})</text>
            <text x="${px + 68}" y="96" text-anchor="middle" font-size="11.5" font-weight="900" fill="${i === kCnt - 1 && stage >= 3 ? '#10b981' : (stage >= 3 ? 'var(--muted)' : 'var(--fg)')}" text-decoration="${stage >= 3 && i < kCnt - 1 ? 'line-through' : 'none'}">f(${r})</text>
          ` : `<text x="${px + 46}" y="96" text-anchor="middle" font-size="11" fill="var(--muted)">Tử #${i + 1}</text>`}
        `;
      }).join('');

      const denCards = denX.map((x, i) => {
        const px = 16 + i * 99;
        const l = x - 3, r = x + 3;
        return `
          <rect x="${px}" y="132" width="92" height="58" rx="8" fill="var(--card)" stroke="#f59e0b" stroke-width="1.6" />
          <text x="${px + 46}" y="151" text-anchor="middle" font-size="11.5" font-weight="900" fill="#f59e0b">${x}⁴ + 324</text>
          ${stage >= 2 ? `
            <text x="${px + 24}" y="176" text-anchor="middle" font-size="11.5" font-weight="900" fill="${i === 0 && stage >= 3 ? '#fbbf24' : (stage >= 3 ? 'var(--muted)' : 'var(--fg)')}" text-decoration="${stage >= 3 && i > 0 ? 'line-through' : 'none'}">f(${l})</text>
            <text x="${px + 68}" y="176" text-anchor="middle" font-size="11.2" font-weight="850" fill="${stage >= 3 ? 'var(--muted)' : 'var(--fg)'}" text-decoration="${stage >= 3 ? 'line-through' : 'none'}">f(${r})</text>
          ` : `<text x="${px + 46}" y="176" text-anchor="middle" font-size="11" fill="var(--muted)">Mẫu #${i + 1}</text>`}
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">AIME Sophie Germain: x⁴ + 4·3⁴ = f(x − 3)·f(x + 3) với f(t) = t² + 9</text>
        <text x="260" y="40" text-anchor="middle" font-size="11.6" font-weight="800" fill="#10b981">
          ${stage >= 1 ? '324 = 4 × 3⁴ ⇒ Mỗi ngoặc bậc 4 tách thành 2 mắt xích cách nhau 6 đơn vị!' : `Đang xét tích ${kCnt} cặp thừa số bậc bốn`}
        </text>
        ${numCards}
        <line x1="14" y1="121" x2="${18 + kCnt * 99}" y2="121" stroke="var(--fg)" stroke-width="2" />
        ${denCards}
        <text x="260" y="224" text-anchor="middle" font-size="12.2" font-weight="850" fill="var(--muted)">
          ${stage >= 3 ? `Khử sạch ${2 * kCnt - 1} cặp mắt xích chung, chỉ sót đầu phải f(${lastR}) chia đầu trái f(1):` : 'Kéo thanh k (1..5) hoặc bấm ▶ Bước tiếp để xem khử dây chuyền!'}
        </text>
        <text x="260" y="248" text-anchor="middle" font-size="14" font-weight="900" fill="${stage >= 3 ? '#10b981' : '#38bdf8'}">
          A(${kCnt}) = f(${lastR}) / f(1) = (${lastR}² + 9) / 10 = ${valTop} / 10 = ${ratioVal}${kCnt === 5 ? ' ★' : ''}
        </text>
      `;

      el.querySelector('#us412-info').innerHTML =
        `Với <b>k = ${kCnt}</b> cặp ngoặc: Tử sót <code>f(${lastR}) = ${valTop}</code>, Mẫu sót <code>f(1) = 10</code> ⇒ Thương thu gọn bằng <b>${ratioVal}</b>!`;
    }

    kIn.addEventListener('input', () => { kCnt = +kIn.value; stage = Math.max(stage, 3); render(); });
    el.querySelector('#us412-full').addEventListener('click', () => { kCnt = 5; kIn.value = '5'; stage = 4; render(); });
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; if (st === 0 || st === 4) { kCnt = 5; kIn.value = '5'; } render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // ==========================================================================
  // 412-2: JBMO SÀNG SỐ NGUYÊN TỐ P(n) = n^4 + 4^n (DUY NHẤT n = 1 CHO P(1) = 5)
  // ==========================================================================
  regVar('412-2', 'Sàng Số Học JBMO P(n) = n⁴ + 4ⁿ: Duy Nhất n = 1 Nguyên Tố, Mọi n ≥ 2 Đều Tách Tích Hợp Số!', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát tính nguyên tố của dãy <code>P(n) = n⁴ + 4ⁿ</code> với <code>n = 1, 2, 3, 4, 5, ...</code>',
    '👣 <b>Bước 1/4:</b> Mọi <b>n chẵn</b> (<code>n = 2, 4, 6...</code>) đều cho <code>P(n)</code> là số chẵn <code>&gt; 2</code> ⇒ Hợp số!',
    '🔎 <b>Bước 2/4:</b> Với <b>n = 2k + 1 lẻ</b>: viết <code>4²ᵏ⁺¹ = 4·(2ᵏ)⁴</code> để tách Sophie Germain <code>[(n − 2ᵏ)² + 4ᵏ][(n + 2ᵏ)² + 4ᵏ]</code>!',
    '📐 <b>Bước 3/4:</b> Khi <code>k ≥ 1 (n ≥ 3)</code>, cả 2 nhân tử đều <code>≥ 4 &gt; 1</code> (ví dụ <code>n=3 → 5×29</code>, <code>n=5 → 17×97</code>) ⇒ Hợp số!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chỉ tại <b>n = 1 (k = 0)</b> nhân tử nhỏ bằng <code>1</code> cho <code>P(1) = 1 × 5 = 5</code> ⇒ Đúng <b>1 giá trị</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us412b-svg" viewBox="0 0 520 262" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="us412b-info"></div></div>
    `;
    let stage = 0;
    const svg = el.querySelector('#us412b-svg');

    function render() {
      const rows = [
        { n: 1, val: 5,    fac: '1 × 5 (Nhân tử nhỏ = 1!)', prime: true },
        { n: 2, val: 32,   fac: '2 × 16 (Chẵn > 2)',        prime: false },
        { n: 3, val: 145,  fac: '[(3−2)²+4][(3+2)²+4] = 5 × 29', prime: false },
        { n: 4, val: 512,  fac: '2 × 256 (Chẵn > 2)',       prime: false },
        { n: 5, val: 1649, fac: '[(5−4)²+16][(5+4)²+16] = 17 × 97', prime: false }
      ];

      const htmlRows = rows.map((r, i) => {
        const y = 46 + i * 41;
        const show = stage >= 1 && (r.n % 2 === 0 || stage >= 3 || (stage >= 4 && r.n === 1));
        return `
          <rect x="18" y="${y}" width="484" height="35" rx="7"
            fill="${r.prime && stage >= 4 ? 'rgba(16,185,129,0.28)' : 'var(--card)'}"
            stroke="${r.prime && stage >= 4 ? '#10b981' : (show && !r.prime ? 'rgba(244,63,94,0.48)' : 'var(--border)')}" stroke-width="${r.prime && stage >= 4 ? 2.3 : 1.2}" />
          <text x="34" y="${y + 22}" font-size="12.5" font-weight="900" fill="var(--fg)">n = ${r.n}</text>
          <text x="102" y="${y + 22}" font-size="12.2" font-weight="850" fill="#38bdf8">P(${r.n}) = ${r.val}</text>
          <text x="220" y="${y + 22}" font-size="11.8" font-weight="800" fill="${r.prime ? '#10b981' : 'var(--muted)'}">${stage >= 2 || (stage >= 1 && r.n % 2 === 0) ? r.fac : '...'}</text>
          <text x="490" y="${y + 22}" text-anchor="end" font-size="12" font-weight="900" fill="${r.prime ? '#10b981' : '#f43f5e'}">${stage >= 3 || (stage >= 1 && r.n % 2 === 0) ? (r.prime ? 'NGUYÊN TỐ ★' : 'Hợp số ✗') : ''}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="25" text-anchor="middle" font-size="13.3" font-weight="900" fill="var(--fg)">Phân Tích Nhân Tử Sophie Germain Cho Dãy P(n) = n⁴ + 4ⁿ (JBMO)</text>
        ${htmlRows}
      `;
      el.querySelector('#us412b-info').innerHTML =
        `Với mọi <code>n = 2k + 1 ≥ 3</code>, nhân tử nhỏ <code>(n − 2ᵏ)² + 4ᵏ ≥ 4 &gt; 1</code> nên chỉ duy nhất <b>n = 1</b> (1 giá trị) sinh ra số nguyên tố!`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 412-3: VÒNG TIẾP SỨC ĐỒNG ĐỘI MỸ ARML / HMMT RELAY (T1=24 -> T2=12 -> T3=170)
  // ==========================================================================
  regVar('412-3', 'Đấu Trường Tiếp Sức 3 Bàn ARML Relay (Mỹ): T₁ = 24 ➔ T₂ = 12 ➔ T₃ = 170 ★', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba học sinh ngồi 3 bàn nối đuôi nhau; Bàn #2 và #3 rút gọn sẵn công thức theo biến <code>T</code> trước khi nhận giấy!',
    '🏃 <b>Bước 1/4 (Bàn #1):</b> Dùng <code>1 + 24×26 = 25²</code> và <code>1 + 23×25 = 24²</code> chốt <b>T₁ = 24</b> chuyền xuống Bàn #2!',
    '🏃 <b>Bước 2/4 (Bàn #2):</b> Đã rút gọn sẵn <code>T₂ = 3T₁ / 6 = T₁ / 2</code> ⇒ Nhận <code>24</code> điền ngay <b>T₂ = 12</b> chuyền xuống Bàn #3!',
    '🏃 <b>Bước 3/4 (Bàn #3):</b> Đã rút gọn Sophie Germain <code>T₃ = (T₂ + 1)² + 1</code> ⇒ Nhận <code>12</code> tính ngay <code>13² + 1 = 170</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bàn #3 giơ phiếu nộp trọng tài: <b>T₃ = 170</b> (Thử kéo sai T₁ để thấy hiệu ứng dây chuyền Relay)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us412c-svg" viewBox="0 0 520 258" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🧪 Giả lập phiếu T₁ Bàn #1 chuyền xuống: <b id="us412c-tl" class="readout-mono">T₁ = 24 (Đúng ★)</b></span>
          <input id="us412c-t1" type="range" min="18" max="30" step="2" value="24" class="ctrl-slider" style="max-width:170px" />
        </div>
        <div class="readout-box readout-mono" id="us412c-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#us412c-svg'), t1In = el.querySelector('#us412c-t1');

    function render() {
      const t1 = parseInt(t1In.value, 10);
      const t2 = t1 / 2;
      const t3 = (t2 + 1) * (t2 + 1) + 1;
      const exact = (t1 === 24);
      el.querySelector('#us412c-tl').textContent = `T₁ = ${t1} ${exact ? '(Đúng ★)' : '(Giả lập lệch!)'}`;

      const desks = [
        { title: '🏃 BÀN #1 (Mở màn)', pre: '√(1 + 23√(1+24·26))', val: stage >= 1 ? `T₁ = ${t1}` : 'Đang tính...', on: stage >= 1, col: '#38bdf8' },
        { title: '🏃 BÀN #2 (Trung gian)', pre: 'Rút sẵn: T₂ = T₁ / 2', val: stage >= 2 ? `T₂ = ${t2}` : 'Chờ T₁...', on: stage >= 2, col: '#f59e0b' },
        { title: '🏁 BÀN #3 (Chốt đích)', pre: 'Rút sẵn: (T₂ + 1)² + 1', val: stage >= 3 ? `T₃ = ${t3}` : 'Chờ T₂...', on: stage >= 3, col: '#10b981' }
      ];

      const cards = desks.map((d, i) => {
        const x = 16 + i * 168;
        return `
          <rect x="${x}" y="48" width="152" height="132" rx="11"
            fill="${d.on ? 'var(--card)' : 'rgba(148,163,184,0.08)'}"
            stroke="${d.on ? (exact ? d.col : '#f43f5e') : 'var(--border)'}" stroke-width="${d.on ? 2.3 : 1.2}" />
          <text x="${x + 76}" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="${d.col}">${d.title}</text>
          <text x="${x + 76}" y="98" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--muted)">${d.pre}</text>
          <rect x="${x + 16}" y="116" width="120" height="44" rx="8" fill="var(--card-alt)" stroke="${d.on ? d.col : 'var(--border)'}" />
          <text x="${x + 76}" y="143" text-anchor="middle" font-size="14.5" font-weight="900" fill="${d.on ? (exact ? 'var(--fg)' : '#f43f5e') : 'var(--muted)'}">${d.val}</text>
          ${i < 2 ? `<text x="${x + 160}" y="118" text-anchor="middle" font-size="15" font-weight="900" fill="#fde047">➔</text>` : ''}
        `;
      }).join('');

      svg.innerHTML = `
        <text x="260" y="25" text-anchor="middle" font-size="13.3" font-weight="900" fill="var(--fg)">Mô Phỏng Vòng Tiếp Sức ARML / HMMT Team Relay (3 Học Sinh)</text>
        ${cards}
        <rect x="16" y="196" width="488" height="46" rx="9" fill="var(--card-alt)" stroke="${exact && stage >= 3 ? '#10b981' : 'var(--border)'}" />
        <text x="260" y="224" text-anchor="middle" font-size="12.4" font-weight="900" fill="${exact ? '#10b981' : '#f43f5e'}">
          ${exact ? (stage >= 3 ? '★ Cả 3 chặng chính xác tuyệt đối: 24 ➔ 12 ➔ T₃ = 170!' : 'Chiến thuật Relay Mỹ: Rút gọn sẵn theo T trước khi nhận giấy!') : `⚠ Cảnh báo Relay: T₁ lệch thành ${t1} kéo T₃ lệch vọt sang ${t3}!`}
        </text>
      `;
      el.querySelector('#us412c-info').innerHTML =
        `Nhờ Sophie Germain <code>(T₂⁴ + 4)/(T₂² − 2T₂ + 2) = (T₂ + 1)² + 1</code>, Bàn #3 tính nhẩm <code>13² + 1 = <b>170</b></code> chỉ trong 2 giây!`;
    }

    t1In.oninput = () => { stage = Math.max(3, stage); render(); };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      t1In.value = 24;
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 412-4: KẸP BẤT ĐẲNG THỨC KHỬ DÂY CHUYỀN 18 < S < 19 -> FLOOR(S) = 18
  // ==========================================================================
  regVar('412-4', 'Kẹp Tổng Nghịch Đảo Căn Dưới Đường Cong y = 1/√x: 18 < S ≈ 18.59 < 19 ⇒ ⌊S⌋ = 18', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tổng 100 hình chữ nhật diện tích <code>1/√k</code> (<code>k = 1..100</code>) dọc theo đường cong <code>y = 1/√x</code>.',
    '👣 <b>Bước 1/4 (Chặn dưới):</b> Dùng <code>1/√k &gt; 2(√(k+1) − √k)</code> cộng từ <code>1..100</code> được <code>S &gt; 2(√101 − 1) &gt; 18</code>!',
    '🚫 <b>Bước 2/4 (Bẫy chặn trên lỏng):</b> Nếu áp dụng <code>2(√k − √(k−1))</code> ngay từ <code>k = 1</code> sẽ ra <code>S &lt; 20</code> (chưa biết 18 hay 19!).',
    '📐 <b>Bước 3/4 (Tách riêng k = 1):</b> Giữ nguyên hộp đầu <code>1</code>, chỉ kẹp từ <code>k = 2..100</code> ⇒ <code>S &lt; 1 + 2(√100 − 1) = 19</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kẹp khít <code>18 &lt; S ≈ 18.5896 &lt; 19</code> ⇒ Phần nguyên <b>⌊S⌋ = 18</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="us412d-svg" viewBox="0 0 520 264" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📈 Thử với số lượng số hạng N = <b id="us412d-nl" class="readout-mono">100</b> (chính phương)</span>
          <input id="us412d-n" type="range" min="4" max="100" value="100" class="ctrl-slider" style="max-width:190px" />
        </div>
        <div class="readout-box readout-mono" id="us412d-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#us412d-svg'), nIn = el.querySelector('#us412d-n');

    function render() {
      const N = parseInt(nIn.value, 10);
      let exactS = 0;
      for (let k = 1; k <= N; k++) exactS += 1 / Math.sqrt(k);
      const low = 2 * (Math.sqrt(N + 1) - 1);
      const high = 1 + 2 * (Math.sqrt(N) - 1);
      el.querySelector('#us412d-nl').textContent = `${N} → ⌊S⌋ = ${Math.floor(exactS)}`;

      // Visual Riemann bars for first 10 terms on Left
      let bars = '', curvePts = [];
      const ox = 28, oy = 186, sx = 21, sy = 128;
      for (let k = 1; k <= 10; k++) {
        const h = (1 / Math.sqrt(k)) * sy;
        bars += `<rect x="${ox + (k - 1) * sx}" y="${(oy - h).toFixed(1)}" width="${sx - 1.5}" height="${h.toFixed(1)}" rx="2"
                  fill="${k === 1 && stage >= 3 ? 'rgba(245,158,11,0.42)' : 'rgba(56,189,248,0.28)'}"
                  stroke="${k === 1 && stage >= 3 ? '#f59e0b' : '#38bdf8'}" stroke-width="1.3" />`;
      }
      for (let x = 0.85; x <= 10.5; x += 0.15) {
        const y = Math.min(1.12, 1 / Math.sqrt(x));
        curvePts.push(`${(ox + (x - 1) * sx).toFixed(1)},${(oy - y * sy).toFixed(1)}`);
      }

      // Number line squeeze on bottom
      const mapV = v => 36 + ((v - (low - 0.4)) / (high - low + 1.8)) * 448;
      const xLow = mapV(Math.floor(low)), xS = mapV(exactS), xHigh = mapV(high), xLoose = mapV(high + 1);

      svg.innerHTML = `
        <text x="135" y="24" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">10 Hộp Đầu &amp; Đường y = 1/√x</text>
        <line x1="${ox - 4}" y1="${oy}" x2="${ox + 10 * sx + 6}" y2="${oy}" stroke="var(--border-bright)" />
        ${bars}
        <polyline points="${curvePts.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.6" />
        ${stage >= 3 ? `<text x="${ox + 10}" y="48" font-size="11.2" font-weight="900" fill="#f59e0b">Tách riêng k=1 (=1)</text>` : ''}

        <rect x="262" y="28" width="242" height="158" rx="11" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="383" y="50" text-anchor="middle" font-size="12.3" font-weight="900" fill="#38bdf8">KẸP DÂY CHUYỀN (N = ${N})</text>
        <text x="383" y="76" text-anchor="middle" font-size="12" font-weight="850" fill="var(--fg)">Cận dưới: 2(√${N + 1} − 1) = ${low.toFixed(3)}</text>
        <text x="383" y="102" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fde047">Tổng thực: S = ${exactS.toFixed(4)}</text>
        <text x="383" y="128" text-anchor="middle" font-size="12" font-weight="850" fill="${stage >= 3 ? '#10b981' : 'var(--muted)'}">
          ${stage >= 3 ? `Cận trên chặt: 1 + 2(√${N} − 1) = ${high.toFixed(3)}` : `Cận trên chưa tách 1: ${(high + 1).toFixed(3)}`}
        </text>
        <text x="383" y="164" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10b981">
          ${stage >= 3 ? `★ ⌊S⌋ = ${Math.floor(exactS)}!` : ''}
        </text>

        <!-- Squeeze ruler -->
        <line x1="28" y1="224" x2="492" y2="224" stroke="var(--border-bright)" stroke-width="3" stroke-linecap="round" />
        <circle cx="${xLow.toFixed(1)}" cy="224" r="5.5" fill="#38bdf8" />
        <text x="${xLow.toFixed(1)}" y="246" text-anchor="middle" font-size="11.5" font-weight="900" fill="#38bdf8">${Math.floor(low)}</text>
        <circle cx="${xS.toFixed(1)}" cy="224" r="6.5" fill="#fde047" stroke="#111827" stroke-width="1.4" />
        <text x="${xS.toFixed(1)}" y="210" text-anchor="middle" font-size="11.8" font-weight="900" fill="#fde047">S ≈ ${exactS.toFixed(2)}</text>
        ${stage >= 3 ? `
          <circle cx="${xHigh.toFixed(1)}" cy="224" r="5.5" fill="#10b981" />
          <text x="${xHigh.toFixed(1)}" y="246" text-anchor="middle" font-size="11.5" font-weight="900" fill="#10b981">${high.toFixed(1)}</text>
        ` : `
          <circle cx="${xLoose.toFixed(1)}" cy="224" r="5" fill="#f43f5e" />
          <text x="${xLoose.toFixed(1)}" y="246" text-anchor="middle" font-size="11.2" font-weight="850" fill="#f43f5e">${(high + 1).toFixed(1)} (Lỏng)</text>
        `}
      `;
      el.querySelector('#us412d-info').innerHTML =
        `Với mọi số chính phương <code>N = m²</code> (<code>m ≥ 2</code>), luôn có <code>2m − 2 &lt; S &lt; 2m − 1</code> nên phần nguyên luôn bằng đúng <b>2m − 2</b> (tại <code>m = 10</code> là <b>18</b>)!`;
    }

    nIn.oninput = () => { stage = Math.max(3, stage); render(); };
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      nIn.value = 100;
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });
})();
