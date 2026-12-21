/* ==========================================================================
   PARAMETRIZED INTERACTIVE GRAPHICAL ENGINES FOR ALL 96 VARIANT PROBLEMS
   Covers Đề 2, Đề 3, Đề 4 across all 32 Archetypes (101..108 .. 401..408)
   Every variant starts at clean Stage 0 and exposes VIZ_ACTIVE_SET_STAGE(0..4)
   ========================================================================== */

window.VARIANT_VIZ_REGISTRY = {};
window.VARIANT_STAGE_CAPTIONS = {};

(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY;
  const VCAP = window.VARIANT_STAGE_CAPTIONS;
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const nCr = (n, r) => {
    if (r < 0 || r > n) return 0;
    r = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= r; i++) res = (res * (n - r + i)) / i;
    return Math.round(res);
  };

  function regVar(key, title, caps, mountFn) {
    VCAP[key] = { title, caps };
    VREG[key] = mountFn;
  }

  // ==========================================================================
  // 101-2 & 101-4: 100 LOCKERS VARIANT ENGINE (TOUCH=3 & ODD STUDENTS ONLY)
  // ==========================================================================
  function makeLockersVar(mode) {
    return function (el) {
      const isOddMode = (mode === 'odd');
      const maxStep = isOddMode ? 50 : 100;
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vlv-svg" viewBox="0 0 440 262" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Tiến độ: <b id="vlv-lbl" class="readout-mono">0 / ${maxStep}</b></span>
            <div style="display:flex;gap:5px;">
              <button id="vlv-p1" class="btn btn-amber">+1 Lượt HS</button>
              <button id="vlv-end" class="btn btn-primary">⚡ Chạy hết lượt</button>
              <button id="vlv-rst" class="btn">↺ Ban đầu</button>
            </div>
          </div>
          <input id="vlv-sl" type="range" min="0" max="${maxStep}" value="0" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vlv-info"></div>
        </div>
      `;
      let step = 0, sel = isOddMode ? 18 : 25;
      const svg = el.querySelector('#vlv-svg'), sl = el.querySelector('#vlv-sl');

      function render() {
        const touches = new Array(101).fill(0);
        const open = new Array(101).fill(false);
        for (let idx = 1; idx <= step; idx++) {
          const k = isOddMode ? (2 * idx - 1) : idx;
          for (let m = k; m <= 100; m += k) {
            touches[m]++;
            open[m] = !open[m];
          }
        }
        let hitCnt = 0;
        for (let i = 1; i <= 100; i++) {
          if (isOddMode ? open[i] : (touches[i] === 3)) hitCnt++;
        }
        el.querySelector('#vlv-lbl').textContent = step === 0 ? 'Chưa đi (0)' : (isOddMode ? `Đã qua ${step}/50 HS lẻ (tới #${2*step-1})` : `Đã qua HS #${step}/100`);

        let cells = '';
        const S = window.SVG_SPRITES;
        for (let i = 1; i <= 100; i++) {
          const r = Math.floor((i - 1) / 10), c = (i - 1) % 10;
          const x = 8 + c * 42.6, y = 7 + r * 25.1;
          const targetHit = isOddMode ? open[i] : (step === maxStep ? touches[i] === 3 : touches[i] === 3);
          const is2Sq = isOddMode && open[i] && Math.round(Math.sqrt(i)) ** 2 !== i;
          cells += S.locker(x, y, 39.2, 22, {
            num: i,
            open: step > 0 && targetHit,
            amber: is2Sq,
            selected: i === sel
          });
        }
        svg.innerHTML = cells;

        const divs = [];
        for (let d = 1; d <= sel; d++) {
          if (sel % d === 0 && (!isOddMode || d % 2 === 1)) divs.push(d);
        }
        el.querySelector('#vlv-info').innerHTML = step === 0
          ? `<div><b>Hình ban đầu:</b> 100 tủ đóng kín. ${isOddMode ? 'Chỉ 50 học sinh số LẺ (1, 3, ..., 99) sẽ đi qua.' : 'Cần tìm các tủ bị chạm ĐÚNG 3 LẦN sau 100 lượt.'} *(Nhấp tủ bất kỳ để soi ước!)*</div>`
          : `<div>Đang soi Tủ <b>#${sel}</b> → ${isOddMode ? `Các ước LẺ (${divs.length}): [${divs.join(', ')}]` : `Các ước (${divs.length}): [${divs.join(', ')}]`} | Đã chạm: <b>${touches[sel]} lần</b></div>
             <div style="color:var(--primary);font-weight:800;margin-top:3px;">★ Số tủ thỏa mãn hiện tại: ${hitCnt} tủ ${step===maxStep ? (isOddMode ? '(10 số u² xanh + 7 số 2v² vàng = 17 ★)' : '(4, 9, 25, 49 = 4 tủ p² ★)') : ''}</div>`;
      }

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        const mapS = isOddMode ? [0, 3, 15, 35, 50] : [0, 5, 25, 50, 100];
        step = mapS[st] || 0; sl.value = step;
        sel = isOddMode ? (st >= 3 ? 18 : 9) : (st === 3 ? 36 : 25);
        render();
      };
      svg.onclick = (e) => { const g = e.target.closest('[data-n]'); if (g) { sel = parseInt(g.getAttribute('data-n'), 10); render(); } };
      sl.oninput = () => { step = parseInt(sl.value, 10); render(); };
      el.querySelector('#vlv-p1').onclick = () => { if (step < maxStep) step++; sl.value = step; render(); };
      el.querySelector('#vlv-end').onclick = () => { step = maxStep; sl.value = step; render(); };
      el.querySelector('#vlv-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(0);
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('101-2', 'Mô Hình Đếm Số Lần Chạm τ(n) = 3 — Lọc Bình Phương Số Nguyên Tố', [
    '🖼️ <b>Hình gốc Đề 2:</b> 100 tủ khóa ban đầu — cần lọc những tủ bị đổi trạng thái <b>đúng 3 lần</b>.',
    '👣 <b>Bước 1/4:</b> Qua 5 lượt đầu, Tủ #4 đã bị chạm bởi {1, 2, 4} = đúng 3 lần!',
    '🔎 <b>Bước 2/4:</b> Tới lượt #25, các tủ 4 (2²), 9 (3²), 25 (5²) đều có đúng 3 ước {1, p, p²}.',
    '⚠️ <b>Bước 3/4:</b> Nhìn Tủ #36 — tuy cũng MỞ nhưng có tới 9 ước (bị chạm 9 lần ≠ 3 nên bị loại!).',
    '🎯 <b>Đáp án Đề 2:</b> Sau đủ 100 lượt, chỉ có đúng <b>4 chiếc tủ</b> bị chạm 3 lần là <b>4, 9, 25, 49</b>!'
  ], makeLockersVar('touch3'));

  regVar('101-4', 'Mô Hình 50 Học Sinh Số Lẻ — Xuất Hiện Hai Họ Nghiệm u² (Xanh) & 2v² (Vàng)', [
    '🖼️ <b>Hình gốc Đề 4:</b> 100 tủ đóng kín; các học sinh chẵn nghỉ, chỉ 50 học sinh số LẺ (1, 3, ..., 99) đi qua.',
    '👣 <b>Bước 1/4:</b> Qua 3 HS lẻ đầu (1, 3, 5): để ý Tủ #2 và #8 mở vì chúng không bị HS #2 đóng lại!',
    '🔎 <b>Bước 2/4:</b> Tủ <code>n</code> mở khi có số LẺ các ước lẻ ⇔ phần lẻ của <code>n</code> là số chính phương!',
    '📐 <b>Bước 3/4:</b> Soi Tủ #18 = 2 × 3² (màu vàng): chỉ có 3 ước lẻ {1, 3, 9} nên kết thúc ở trạng thái MỞ!',
    '🎯 <b>Đáp án Đề 4:</b> Có đúng <b>17 tủ mở</b> = 10 tủ chính phương <code>u²</code> (xanh) + 7 tủ <code>2v²</code> (vàng: 2, 8, 18, 32, 50, 72, 98)!'
  ], makeLockersVar('odd'));

  // ==========================================================================
  // 101-3 (35 COAT HOOKS) & 107-3 (4 GUPPY TANKS)
  // ==========================================================================
  regVar('101-3', 'Thanh 35 Móc Treo Áo Cách Đều — (c + 1)(x + 1) = 36 (2024 AMC 8 Câu 22)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Thanh ngang 35 chiếc móc; cần treo <code>c ≥ 1</code> áo sao cho các khoảng móc trống ở hai đầu và giữa các áo đều bằng <code>x ≥ 1</code>.',
    '👣 <b>Bước 1/4:</b> Thử <code>c = 1</code> chiếc áo đặt chính giữa: chia thanh thành 2 khoảng trống đều <code>x = 17</code> móc (17 + 1 + 17 = 35 ✓).',
    '🔎 <b>Bước 2/4:</b> Thử <code>c = 4</code> chiếc áo: cần chia thành 5 khoảng đều nhau nhưng <code>36</code> không chia hết cho <code>4 + 1 = 5</code> ⇒ Lệch khoảng (Đỏ ✗)!',
    '📐 <b>Bước 3/4:</b> Ghép mỗi áo với 1 khoảng trống thành cụm <code>(x + 1)</code> cộng thêm 1 móc ảo ở cuối ⇒ <code>(c + 1)(x + 1) = 36</code>!',
    '🎯 <b>Đáp án Đề 3:</b> Thử thanh trượt sẽ thấy đúng <b>7 cấu hình xanh lá</b> tại <code>c ∈ {1, 2, 3, 5, 8, 11, 17}</code>!'
  ], function (el) {
    const validC = [1, 2, 3, 5, 8, 11, 17];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vhk-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số áo thử treo: <b id="vhk-cl" class="readout-mono">c = 5 áo</b></span>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            ${validC.map(v => `<button data-c="${v}" class="btn stepper-btn">${v} áo</button>`).join('')}
          </div>
        </div>
        <input id="vhk-c" type="range" min="1" max="18" value="5" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vhk-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vhk-svg'), cIn = el.querySelector('#vhk-c');
    function render() {
      const c = parseInt(cIn.value, 10);
      el.querySelector('#vhk-cl').textContent = stage === 0 ? 'Chưa treo (35 móc trống)' : `c = ${c} chiếc áo`;
      const ok = (36 % (c + 1) === 0) && c >= 1 && c <= 17;
      const x = ok ? (36 / (c + 1) - 1) : Math.floor((35 - c) / (c + 1));
      const coatSet = new Set();
      if (stage > 0) {
        for (let i = 1; i <= c; i++) {
          const pos = i * (x + 1);
          if (pos <= 35) coatSet.add(pos);
        }
      }
      const S = window.SVG_SPRITES;
      let hooks = S.coatRackRail(15, 74, 425);
      for (let h = 1; h <= 35; h++) {
        const px = 21 + (h - 1) * 11.7;
        const hasCoat = coatSet.has(h);
        hooks += S.coatHook(px, 74, { hasCoat, ok });
      }
      svg.innerHTML = `
        <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Thanh Móc Treo Áo Lớp Học (35 Móc + 1 Móc Ảo = 36)</text>
        ${hooks}
        ${stage >= 3 ? `<circle cx="431" cy="78" r="4.5" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="2,2" /><text x="434" y="58" text-anchor="end" font-size="11.5" font-weight="800" fill="#f59e0b">+1 ảo</text>` : ''}
        <rect x="14" y="136" width="412" height="86" rx="10" fill="var(--card)" stroke="${stage===0?'var(--border)':(ok?'#10b981':'#ef4444')}" stroke-width="1.8" />
        <text x="220" y="164" text-anchor="middle" font-size="12.6" font-weight="800" fill="var(--fg)">
          ${stage === 0 ? 'Yêu cầu: (c + 1) khoảng trống đều bằng x móc (c ≥ 1, x ≥ 1)' : (ok ? `✓ CÁCH ĐỀU HOÀN HẢO: ${c} áo chia thành ${c+1} khoảng × ${x} móc trống!` : `✗ KHÔNG CHIA ĐỀU ĐƯỢC: 36 không chia hết cho c + 1 = ${c + 1}`)}
        </text>
        <text x="220" y="192" text-anchor="middle" font-size="11.8" fill="var(--primary)" font-weight="700">
          ${stage >= 3 ? `Phương trình ước số: (${c} + 1)(${ok ? x : '?'} + 1) = 36  |  7 nghiệm: 1, 2, 3, 5, 8, 11, 17` : 'Hãy bấm "▶ Bước tiếp theo" hoặc chọn các nút số áo ở dưới!'}
        </text>
      `;
      el.querySelector('#vhk-info').innerHTML = ok && stage > 0
        ? `<div style="color:var(--primary);font-weight:800;">✓ Hợp lệ (${validC.indexOf(c)+1}/7): c = ${c} áo, mỗi khoảng trống x = ${x} móc (${c} + ${c+1}×${x} = 35).</div>`
        : `<div>Kéo thanh trượt để kiểm tra từng số lượng áo c từ 1 đến 18 trên thanh 35 móc.</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      const mapC = [5, 1, 4, 5, 8];
      cIn.value = mapC[st]; render();
    };
    cIn.oninput = () => { stage = 4; render(); };
    el.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => { stage = 4; cIn.value = b.getAttribute('data-c'); render(); }; });
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('107-3', 'Mô Hình 4 Bể Cá Bảy Màu: x + (x+1) + (x+3) + (x+6) = 90 (2024 AMC 8 Câu 12)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Bốn bể cá có tổng cộng 90 con; độ chênh liên tiếp giữa các bể là +1, +2 và +3.',
    '👣 <b>Bước 1/4:</b> Quy cả 4 bể về số cá bể 1 là <code>x</code>: phần dôi thêm ở 4 bể lần lượt là <code>0, +1, +3, +6</code>!',
    '🔎 <b>Bước 2/4:</b> Cắt riêng phần dôi màu cam: <code>1 + 3 + 6 = 10</code> con cá dư ra ngoài 4 khối <code>x</code> bằng nhau.',
    '📐 <b>Bước 3/4:</b> Bốn khối xanh bằng nhau còn lại chứa <code>90 − 10 = 80</code> con ⇒ Mỗi khối <code>x = 80 ÷ 4 = 20</code> con!',
    '🎯 <b>Đáp án Đề 3:</b> Bể thứ 4 có <code>x + 6 = 20 + 6 = <b>26 con cá</b></code> (kiểm chứng: 20 + 21 + 23 + 26 = 90)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vgt-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thử số cá Bể 1: <b id="vgt-xl" class="readout-mono">x = 20</b></span>
          <button id="vgt-20" class="btn btn-primary">🎯 Đưa về tổng = 90 (x = 20)</button>
        </div>
        <input id="vgt-x" type="range" min="12" max="26" value="20" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vgt-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vgt-svg'), xIn = el.querySelector('#vgt-x');
    function render() {
      const x = parseInt(xIn.value, 10), extras = [0, 1, 3, 6];
      const tot = 4 * x + 10, ok = (tot === 90);
      el.querySelector('#vgt-xl').textContent = stage < 3 ? 'x = ?' : `x = ${x} con`;
      let bars = '';
      const S = window.SVG_SPRITES;
      const guppyPal = [['#f97316','#ec4899'], ['#10b981','#38bdf8'], ['#f59e0b','#a855f7'], ['#ef4444','#10b981']];
      for (let i = 0; i < 4; i++) {
        const y = 42 + i * 43, wBase = (stage < 3 ? 18 : x) * 6.2, wEx = extras[i] > 0 ? Math.max(20, extras[i] * 10.8) : 0;
        bars += `
          ${S.miniAquarium(12, y - 2, 48, 32, guppyPal[i])}
          <text x="98" y="${y + 19}" text-anchor="end" font-size="12" font-weight="800" fill="var(--fg)">Bể ${i + 1}:</text>
          <rect x="105" y="${y}" width="${wBase.toFixed(1)}" height="28" rx="5" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.8" />
          <text x="${(105 + wBase / 2).toFixed(1)}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${stage >= 3 ? x : 'x'}</text>
          ${extras[i] > 0 && stage >= 1 ? `
            <rect x="${(107 + wBase).toFixed(1)}" y="${y}" width="${wEx}" height="28" rx="5" fill="rgba(245,158,11,0.38)" stroke="#f59e0b" stroke-width="1.8" />
            <text x="${(107 + wBase + wEx / 2).toFixed(1)}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="900" fill="#f59e0b">+${extras[i]}</text>
          ` : ''}
          ${stage >= 4 ? `<text x="${(114 + wBase + wEx).toFixed(1)}" y="${y + 19}" font-size="12.5" font-weight="900" fill="${i===3?'#10b981':'var(--muted)'}">= ${x + extras[i]} ${i===3?'★':''}</text>` : ''}
        `;
      }
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Sơ Đồ Thanh Đoạn Thẳng 4 Bể Cá (Tổng = ${stage < 3 ? '90' : tot})</text>
        ${bars}
        <text x="220" y="232" text-anchor="middle" font-size="12.5" font-weight="800" fill="${ok && stage>=3 ? '#10b981' : 'var(--amber)'}">
          ${stage < 2 ? 'Bể 2 = Bể 1 + 1 | Bể 3 = Bể 2 + 2 | Bể 4 = Bể 3 + 3' : `4x + (1 + 3 + 6) = 4x + 10 = ${stage>=3?tot:'90'}  ⟹  Bể 4 = x + 6 = ${stage>=4 ? x+6 : '?'}`}
        </text>
      `;
      el.querySelector('#vgt-info').innerHTML = stage >= 3
        ? `<div>Tổng 4 bể = <code>${x} + ${x+1} + ${x+3} + ${x+6} = <b>${tot}</b></code> ${ok ? '<b style="color:var(--primary)">✓ Khớp 90 ⇒ Bể 4 = 26 con!</b>' : '(Chưa bằng 90)'}</div>`
        : `<div>Bấm <b>▶ Bước tiếp theo</b> để tách phần dôi <code>+1, +3, +6</code> khỏi 4 thanh <code>x</code> bằng nhau!</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; xIn.value = 20; render(); };
    xIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vgt-20').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 102-2, 102-3, 102-4: TELESCOPING SUM & PRODUCT ENGINE
  // ==========================================================================
  function makeSeriesVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vsr-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Số phần tử đang ghép: <b id="vsr-nl" class="readout-mono">1 / ${cfg.maxN}</b></span>
            <div style="display:flex;gap:5px;">
              <button id="vsr-p1" class="btn btn-amber">+1 Phần tử</button>
              <button id="vsr-all" class="btn btn-primary">⚡ Ghép đủ ${cfg.maxN} phần tử</button>
            </div>
          </div>
          <input id="vsr-n" type="range" min="1" max="${cfg.maxN}" value="1" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vsr-info"></div>
        </div>
      `;
      let stage = 0;
      const svg = el.querySelector('#vsr-svg'), nIn = el.querySelector('#vsr-n');

      function render() {
        const N = parseInt(nIn.value, 10);
        el.querySelector('#vsr-nl').textContent = `${N} / ${cfg.maxN}`;
        const res = cfg.evalAt(N);
        const maxVal = cfg.scaleMax || 1.0;
        const barW = 376, ox = 32;
        const fillW = Math.min(barW, Math.max(4, (res.val / maxVal) * barW));

        svg.innerHTML = `
          <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${cfg.chartTitle}</text>
          <rect x="${ox}" y="52" width="${barW}" height="38" rx="7" fill="var(--card)" stroke="var(--border)" stroke-width="1.8" />
          <rect x="${ox}" y="52" width="${fillW.toFixed(1)}" height="38" rx="7" fill="rgba(16,185,129,0.38)" stroke="#10b981" stroke-width="2" />
          <text x="${ox + barW / 2}" y="76" text-anchor="middle" font-size="13.5" font-weight="900" fill="var(--fg)">
            ${stage === 0 ? cfg.initLabel : `Giá trị sau ${N} bước = ${res.frac} (≈ ${res.val.toFixed(4)})`}
          </text>

          <rect x="24" y="114" width="392" height="108" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="220" y="142" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3b82f6">${cfg.ruleText}</text>
          <text x="220" y="172" text-anchor="middle" font-size="12.5" fill="var(--fg)">${stage === 0 ? 'Bấm "▶ Bước tiếp theo" để kích hoạt chuỗi khử liên tiếp!' : res.chainText}</text>
          <text x="220" y="202" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
            ${stage >= 3 || N === cfg.maxN ? `★ Kết quả rút gọn: ${res.formula} = ${res.frac}` : ''}
          </text>
        `;
        el.querySelector('#vsr-info').innerHTML = `<div>${stage === 0 ? cfg.stage0Info : `Đang xét <b>${N}</b> số hạng đầu → Kết quả chính xác = <b style="color:var(--primary)">${res.frac}</b>`}</div>`;
      }

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st;
        nIn.value = cfg.stageN[st];
        render();
      };
      nIn.oninput = () => { stage = Math.max(stage, 2); render(); };
      el.querySelector('#vsr-p1').onclick = () => { stage = Math.max(stage, 2); const v = parseInt(nIn.value, 10); nIn.value = Math.min(cfg.maxN, v + 1); render(); };
      el.querySelector('#vsr-all').onclick = () => { stage = 4; nIn.value = cfg.maxN; render(); };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('102-2', 'Thước Khử Liên Tiếp Bước Nhảy Lẻ: ½ · (1 − 1/(2N+1)) → 49/99', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tổng 49 phân số có mẫu số cách nhau 2 đơn vị: <code>1/(1×3) + 1/(3×5) + ··· + 1/(97×99)</code>.',
    '👣 <b>Bước 1/4:</b> Chú ý hiệu <code>1/(2k−1) − 1/(2k+1) = 2 / [(2k−1)(2k+1)]</code> nên phải nhân <b>1/2</b> ở ngoài!',
    '🔎 <b>Bước 2/4:</b> Ghép 5 phân số đầu: các mốc lẻ <code>1/3, 1/5, 1/7, 1/9</code> tự triệt tiêu sạch sẽ!',
    '📐 <b>Bước 3/4:</b> Mở rộng tới 20 phân số: tổng luôn bằng <code>½ × (1 − 1/(2N+1)) = N / (2N+1)</code>.',
    '🎯 <b>Đáp án Đề 2:</b> Tại <code>N = 49</code> (mẫu cuối 97×99): <code>B = ½ × (1 − 1/99) = <b>49/99</b></code>!'
  ], makeSeriesVar({
    maxN: 49, scaleMax: 0.5, stageN: [1, 2, 5, 20, 49],
    chartTitle: 'Thanh Hội Tụ Về Giới Hạn 1/2 (0.5000) Của Dãy Phân Số Bước Nhảy Lẻ',
    initLabel: 'Số hạng đầu: 1/(1×3) = 1/3',
    ruleText: 'Quy tắc tách: 1 / [(2k−1)(2k+1)] = ½ · [ 1/(2k−1) − 1/(2k+1) ]',
    stage0Info: 'Mẫu số tăng bước nhảy 2 (1→3→5...→99) gồm tất cả 49 phân số.',
    evalAt: (N) => {
      const num = N, den = 2 * N + 1, g = gcd(num, den);
      return {
        val: num / den,
        frac: `${num / g}/${den / g}`,
        chainText: `½ · [ (1 − 1/3) + (1/3 − 1/5) + ··· − 1/${2 * N + 1} ]`,
        formula: `½ · (1 − 1/${2 * N + 1})`
      };
    }
  }));

  regVar('102-3', 'Tích Khử Dây Chuyền Hiệu Bình Phương: (1 − 1/k²) → 21/40', [
    '🖼️ <b>Hình gốc Đề 3:</b> Tích 19 ngoặc từ <code>k = 2</code> đến <code>k = 20</code> của <code>(1 − 1/k²)</code>.',
    '👣 <b>Bước 1/4:</b> Dùng hằng đẳng thức tách mỗi ngoặc thành <code>(k − 1)/k × (k + 1)/k</code>!',
    '🔎 <b>Bước 2/4:</b> Tới <code>k = 5</code>: tử số và mẫu số chéo nhau gạch khử liên hoàn, chỉ giữ đầu <code>1/2</code> và đuôi <code>(k+1)/k</code>!',
    '📐 <b>Bước 3/4:</b> Công thức rút gọn sau <code>k</code> ngoặc luôn là <code>(k + 1) / (2k)</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Tại <code>k = 20</code> (19 thừa số): <code>P = (20 + 1) / (2 × 20) = <b>21/40</b></code>!'
  ], makeSeriesVar({
    maxN: 19, scaleMax: 1.0, stageN: [1, 2, 4, 10, 19],
    chartTitle: 'Thanh Tích Lũy Tích (1 − 1/2²)(1 − 1/3²)···(1 − 1/(N+1)²)',
    initLabel: 'Thừa số đầu (k=2): 1 − 1/4 = 3/4',
    ruleText: 'Tách nhân tử: 1 − 1/k² = [(k − 1) / k] × [(k + 1) / k]',
    stage0Info: 'Mỗi thừa số nhỏ hơn 1 làm thanh độ dài co dần về trên mốc 1/2.',
    evalAt: (N) => {
      const k = N + 1, num = k + 1, den = 2 * k, g = gcd(num, den);
      return {
        val: num / den,
        frac: `${num / g}/${den / g}`,
        chainText: `(1/2 · 2/3 ··· ${k - 1}/${k}) × (3/2 · 4/3 ··· ${k + 1}/${k})`,
        formula: `(1/${k}) × (${k + 1}/2)`
      };
    }
  }));

  regVar('102-4', 'Tổng Khử Liên Tiếp Bậc 3 Dưới Mẫu: 1/[k(k+1)(k+2)] → 189/760', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tổng 18 phân số có tích 3 số tự nhiên liên tiếp dưới mẫu từ <code>1×2×3</code> đến <code>18×19×20</code>.',
    '👣 <b>Bước 1/4:</b> Ghép hiệu hai tích 2 thừa số: <code>1/[k(k+1)] − 1/[(k+1)(k+2)] = 2 / [k(k+1)(k+2)]</code>.',
    '🔎 <b>Bước 2/4:</b> Nhân hệ số <code>1/2</code> ra ngoài, toàn bộ các cụm <code>1/(2×3), 1/(3×4)...</code> triệt tiêu từng đôi!',
    '📐 <b>Bước 3/4:</b> Sau <code>N</code> số hạng, tổng luôn bằng <code>½ × [1/2 − 1/((N+1)(N+2))]</code>.',
    '🎯 <b>Đáp án Đề 4:</b> Tại <code>N = 18</code>: <code>½ × (1/2 − 1/380) = ½ × 189/380 = <b>189/760</b></code>!'
  ], makeSeriesVar({
    maxN: 18, scaleMax: 0.26, stageN: [1, 2, 5, 12, 18],
    chartTitle: 'Thanh Hội Tụ Về Giới Hạn 1/4 (0.2500) Của Tổng Bậc 3 Thừa Số',
    initLabel: 'Số hạng đầu: 1/(1×2×3) = 1/6',
    ruleText: 'Quy tắc bậc 3: 1/[k(k+1)(k+2)] = ½ · [ 1/(k(k+1)) − 1/((k+1)(k+2)) ]',
    stage0Info: 'Tích 3 thừa số tăng rất nhanh nên tổng hội tụ sát về 1/4 = 0.25.',
    evalAt: (N) => {
      const den0 = (N + 1) * (N + 2);
      const num = den0 - 2, den = 4 * den0, g = gcd(num, den);
      return {
        val: num / den,
        frac: `${num / g}/${den / g}`,
        chainText: `½ · [ (1/2 − 1/6) + (1/6 − 1/12) + ··· − 1/${den0} ]`,
        formula: `½ · (1/2 − 1/${den0})`
      };
    }
  }));

  // ==========================================================================
  // 103-2, 103-3, 103-4, 207-4: VENN & PIE INTERACTIVE ENGINE
  // ==========================================================================
  function makeVennVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vvn-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
        <div class="viz-controls">
          ${cfg.hasSlider ? `
            <div class="ctrl-row">
              <span>${cfg.sliderLabel}: <b id="vvn-sl-lbl" class="readout-mono"></b></span>
              <button id="vvn-opt" class="btn btn-primary">🎯 Đưa về trạng thái cực trị</button>
            </div>
            <input id="vvn-sl" type="range" min="${cfg.min}" max="${cfg.max}" value="${cfg.opt}" class="ctrl-slider" />
          ` : ''}
          <div class="readout-box readout-mono" id="vvn-info"></div>
        </div>
      `;
      let stage = 0;
      const svg = el.querySelector('#vvn-svg'), sl = el.querySelector('#vvn-sl');
      function render() {
        const val = sl ? parseInt(sl.value, 10) : cfg.opt;
        if (sl) el.querySelector('#vvn-sl-lbl').textContent = val;
        cfg.draw(svg, el.querySelector('#vvn-info'), stage, val);
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st;
        if (sl) sl.value = st === 0 ? cfg.init : cfg.opt;
        render();
      };
      if (sl) {
        sl.oninput = () => { stage = 4; render(); };
        el.querySelector('#vvn-opt').onclick = () => { stage = 4; sl.value = cfg.opt; render(); };
      }
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('103-2', 'Thanh Khuyết Phần Bù — Cực Tiểu Giao 3 Tập Hợp (50 Học Sinh)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tổng 50 học sinh; Scratch = 42, Python = 38, Robotics = 35.',
    '👣 <b>Bước 1/4:</b> Đếm ngược phần KHUYẾT (không biết kỹ năng): Không Scratch = <code>8</code>, Không Python = <code>12</code>, Không Robot = <code>15</code>!',
    '🔎 <b>Bước 2/4:</b> Muốn số bạn biết CẢ 3 ít nhất, phải xếp 3 đoạn khuyết <code>8, 12, 15</code> rời hẳn nhau không chồng lấn!',
    '📐 <b>Bước 3/4:</b> Tổng số học sinh bị thiếu ít nhất 1 kỹ năng tối đa là <code>8 + 12 + 15 = 35</code> bạn.',
    '🎯 <b>Đáp án Đề 2:</b> Còn lại ít nhất <code>50 − 35 = <b>15 học sinh</b></code> chắc chắn hội tụ đủ cả 3 kỹ năng!'
  ], makeVennVar({
    hasSlider: true, sliderLabel: 'Độ chồng lấn các nhóm thiếu kỹ năng', min: 0, max: 15, init: 6, opt: 0,
    draw: (svg, info, st, ov) => {
      const all3 = 15 + ov;
      const sc = 7.2, ox = 40;
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Thanh 50 Học Sinh — Xếp Tách Rời 3 Nhóm "Thiếu Kỹ Năng"</text>
        <rect x="${ox}" y="48" width="${50 * sc}" height="32" rx="6" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2" />
        <text x="${ox + 25 * sc}" y="69" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Tổng 50 học sinh trại hè</text>

        ${st >= 1 ? `
          <rect x="${ox}" y="96" width="${8 * sc}" height="24" rx="4" fill="#ef4444" fill-opacity="0.7" />
          <text x="${ox + 4 * sc}" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−8</text>
          <rect x="${(ox + (8 - ov * 0.4) * sc).toFixed(1)}" y="124" width="${12 * sc}" height="24" rx="4" fill="#f59e0b" fill-opacity="0.75" />
          <text x="${(ox + (14 - ov * 0.4) * sc).toFixed(1)}" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−12</text>
          <rect x="${(ox + (20 - ov) * sc).toFixed(1)}" y="152" width="${15 * sc}" height="24" rx="4" fill="#8b5cf6" fill-opacity="0.75" />
          <text x="${(ox + (27.5 - ov) * sc).toFixed(1)}" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−15</text>
        ` : ''}
        ${st >= 3 ? `
          <rect x="${(ox + (35 - ov) * sc).toFixed(1)}" y="96" width="${(all3 * sc).toFixed(1)}" height="82" rx="6" fill="rgba(16,185,129,0.34)" stroke="#10b981" stroke-width="2.4" />
          <text x="${(ox + (35 - ov + all3 / 2) * sc).toFixed(1)}" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">Cả 3: ${all3}</text>
        ` : ''}
        <text x="220" y="218" text-anchor="middle" font-size="12.5" font-weight="800" fill="#10b981">
          ${st >= 2 ? `Công thức: |A ∩ B ∩ C| ≥ (42 + 38 + 35) − 2×50 = 115 − 100 = 15 ★` : 'Mỗi thanh màu là các bạn KHÔNG biết 1 trong 3 môn'}
        </text>
      `;
      info.innerHTML = `<div>Số học sinh biết đồng thời cả 3 môn hiện tại = <b style="color:var(--primary)">${st === 0 ? '? (tối thiểu bao nhiêu?)' : all3 + ' bạn'}</b> ${ov === 0 && st >= 3 ? '★ (Nhỏ nhất = 15)' : ''}</div>`;
    }
  }));

  regVar('103-3', 'Thanh Trượt 15 Đôi Giày Jordan: 9 Đỏ & 10 Cổ Cao → Giao Tối Thiểu 4/15', [
    '🖼️ <b>Hình gốc Đề 3 (2024 AMC 8 Câu 19):</b> Bộ sưu tập 15 đôi giày gồm <code>3/5 × 15 = 9</code> đôi Đỏ và <code>2/3 × 15 = 10</code> đôi Cổ cao.',
    '👣 <b>Bước 1/4:</b> Vẽ thanh 9 đôi Đỏ sát mép trái của kệ 15 đôi (còn thừa 6 ô cho giày Trắng).',
    '🔎 <b>Bước 2/4:</b> Để số giày vừa Đỏ vừa Cổ cao ít nhất, đẩy thanh 10 đôi Cổ cao kịch sát về mép phải (ưu tiên lấp đầy 6 đôi Trắng trước)!',
    '📐 <b>Bước 3/4:</b> Sau khi lấp hết 6 đôi Trắng, thanh 10 đôi Cổ cao vẫn tràn sang vùng Đỏ đúng <code>10 − 6 = 4</code> đôi!',
    '🎯 <b>Đáp án Đề 3:</b> Số đôi Đỏ Cổ cao nhỏ nhất là <code>4</code> trên <code>15</code> đôi ⇒ Phân số tối thiểu = <b>4/15</b>!'
  ], makeVennVar({
    hasSlider: true, sliderLabel: 'Số đôi vừa Đỏ vừa Cổ cao', min: 4, max: 9, init: 7, opt: 4,
    draw: (svg, info, st, both) => {
      const sc = 25.5, ox = 32;
      const S = window.SVG_SPRITES;
      let boxes = `<rect x="20" y="120" width="400" height="8" rx="3" fill="url(#sg-wood)" stroke="#b45309" stroke-width="0.9" />`;
      for (let i = 0; i < 15; i++) {
        const isRed = i < 9;
        const isHigh = st >= 2 ? (i >= 9 - both && i < 19 - both) : false;
        const cx = ox + i * sc + 10;
        boxes += `
          ${isHigh ? `<rect x="${(cx - 11.5).toFixed(1)}" y="74" width="23" height="45" rx="5" fill="rgba(56,189,248,0.12)" stroke="${isRed ? '#10b981' : '#38bdf8'}" stroke-width="1.5" stroke-dasharray="3 2" />` : ''}
          ${S.sneaker(cx, 111, { isRed, isHigh, scale: 0.96 })}
          <text x="${cx.toFixed(1)}" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isRed && isHigh ? '#10b981' : 'var(--muted)'}">${i + 1}</text>
        `;
      }
      svg.innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Kệ 15 Đôi Giày Jordan: 9 Đỏ (1..9) &amp; 10 Cổ Cao (Viền Sáng)</text>
        ${boxes}
        <text x="220" y="170" text-anchor="middle" font-size="13" font-weight="800" fill="#10b981">
          ${st < 2 ? 'Kéo thanh 10 đôi Cổ cao sang phải tối đa để giảm chồng lấn!' : `Chồng lấn hiện tại: ${both} / 15 đôi ${both === 4 ? '(CỰC TIỂU = 4/15 ★)' : ''}`}
        </text>
        <text x="220" y="198" text-anchor="middle" font-size="12" fill="var(--muted)">|Đỏ ∩ Cao| ≥ 9 + 10 − 15 = 4 đôi</text>
      `;
      info.innerHTML = `<div>Tỉ lệ giày Đỏ Cổ cao = <b style="color:var(--primary)">${st < 2 ? '? / 15' : both + '/15'}</b> ${both === 4 && st >= 3 ? '★ (Nhỏ nhất!)' : ''}</div>`;
    }
  }));

  function make3CircleVenn(cfg) {
    return makeVennVar({
      hasSlider: false, opt: cfg.ans, init: cfg.ans,
      draw: (svg, info, st) => {
        svg.innerHTML = `
          <circle cx="185" cy="96" r="58" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="2.2" />
          <circle cx="255" cy="96" r="58" fill="rgba(245,158,11,0.20)" stroke="#f59e0b" stroke-width="2.2" />
          <circle cx="220" cy="152" r="58" fill="rgba(139,92,246,0.20)" stroke="#8b5cf6" stroke-width="2.2" />
          <text x="142" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">${cfg.l1}</text>
          <text x="298" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">${cfg.l2}</text>
          <text x="220" y="194" text-anchor="middle" font-size="12" font-weight="800" fill="#8b5cf6">${cfg.l3}</text>
          <circle cx="220" cy="114" r="22" fill="${st >= 3 ? 'rgba(16,185,129,0.45)' : 'var(--card)'}" stroke="#10b981" stroke-width="2.2" />
          <text x="220" y="119" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${st >= 3 ? cfg.coreTxt : '?'}</text>
          <text x="220" y="236" text-anchor="middle" font-size="12.5" font-weight="800" fill="#10b981">${st >= 2 ? cfg.formulaTxt : cfg.initTxt}</text>
        `;
        info.innerHTML = `<div>${cfg.stepInfos[st]}</div>`;
      }
    });
  }

  regVar('103-4', 'Sơ Đồ Venn 3 Vòng Tròn Đầy Đủ — Giải Tìm Lõi Giao 3 Môn = 11', [
    '🖼️ <b>Hình gốc Đề 4:</b> 60 học sinh (ngoài = 4); Toán = 32, Python = 28, Robot = 26; giao đôi = 15, 12, 14.',
    '👣 <b>Bước 1/4:</b> Trừ 4 bạn ở ngoài ⇒ Hợp 3 vòng tròn <code>|A ∪ B ∪ C| = 60 − 4 = 56</code>.',
    '🔎 <b>Bước 2/4:</b> Cộng 3 vòng <code>32 + 28 + 26 = 86</code> rồi trừ 3 giao đôi <code>15 + 12 + 14 = 41</code> còn <code>45</code> (lõi trung tâm bị trừ sạch về 0 lần!).',
    '📐 <b>Bước 3/4:</b> Bù lại lõi trung tâm <code>x</code>: <code>45 + x = 56 ⇒ x = 11</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Có đúng <b>11 học sinh</b> học đồng thời cả 3 lớp!'
  ], make3CircleVenn({
    ans: 11, l1: 'Toán (32)', l2: 'Python (28)', l3: 'Robot (26)', coreTxt: '11',
    initTxt: 'Tổng lớp = 60 | Không học môn nào = 4',
    formulaTxt: '56 = (32 + 28 + 26) − (15 + 12 + 14) + x  ⟹  x = 11 ★',
    stepInfos: [
      'Hình ban đầu: Tìm lõi giao của cả 3 vòng tròn ở chính giữa.',
      'Hợp 3 vòng = 60 − 4 = 56 học sinh.',
      'Tổng đơn − Tổng giao đôi = 86 − 41 = 45 (thiếu đúng lõi x).',
      'Giải ra lõi trung tâm x = 56 − 45 = 11 học sinh.',
      '★ Hoàn tất kiểm chứng: 11 học sinh học cả 3 môn!'
    ]
  }));

  regVar('207-4', 'Sơ Đồ Bù Trừ 3 Tấm Thảm Vuông 5m, 7m, 9m Trên Sàn 130 m²', [
    '🖼️ <b>Hình gốc Đề 4:</b> Sàn 130 m² có 25 m² trống; 3 thảm vuông cạnh 5, 7, 9 m không có điểm nào chồng 3 lớp.',
    '👣 <b>Bước 1/4:</b> Diện tích sàn thực sự có thảm phủ là <code>130 − 25 = 105 m²</code>.',
    '🔎 <b>Bước 2/4:</b> Tổng diện tích riêng rẽ của 3 thảm là <code>5² + 7² + 9² = 25 + 49 + 81 = 155 m²</code>.',
    '📐 <b>Bước 3/4:</b> Vì vùng chồng 3 lớp = 0, độ dôi <code>155 − 105</code> chính là tổng các miền chồng 2 lớp!',
    '🎯 <b>Đáp án Đề 4:</b> Tổng diện tích chồng đúng 2 tấm thảm = <b>50 m²</b>!'
  ], make3CircleVenn({
    ans: 50, l1: '5² = 25', l2: '7² = 49', l3: '9² = 81', coreTxt: '0',
    initTxt: 'Sàn 130 m² | Trống 25 m² | Lõi chồng 3 lớp = 0',
    formulaTxt: 'Chồng 2 lớp = (25 + 49 + 81) − (130 − 25) = 155 − 105 = 50 m² ★',
    stepInfos: [
      'Ba tấm thảm có lõi giao cả 3 bằng 0; cần tìm tổng 3 cánh hoa giao đôi.',
      'Diện tích hợp trên sàn = 130 − 25 = 105 m².',
      'Tổng diện tích rời = 25 + 49 + 81 = 155 m².',
      'Hiệu 155 − 105 = 50 m² chính là phần bị đếm 2 lần.',
      '★ Đáp án cuối: 50 m² sàn có đúng 2 lớp thảm!'
    ]
  }));

  // ==========================================================================
  // 104-2, 104-3, 104-4, 208-3: RELATIVE MOTION & MULTI-ZONE TRACK ENGINE
  // ==========================================================================
  function makeMotionVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vmo-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Thời gian: <b id="vmo-tl" class="readout-mono">t = 0</b></span>
            <button id="vmo-play" class="btn btn-primary">▶ Chạy mô phỏng chậm</button>
          </div>
          <input id="vmo-t" type="range" min="0" max="100" value="0" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vmo-info"></div>
        </div>
      `;
      let anim = null, stage = 0;
      const svg = el.querySelector('#vmo-svg'), tIn = el.querySelector('#vmo-t'), btn = el.querySelector('#vmo-play');
      const stop = () => { if (anim) { cancelAnimationFrame(anim); anim = null; } btn.textContent = '▶ Chạy mô phỏng chậm'; };
      window.VIZ_CLEANUP = stop;

      function render() {
        const p = parseInt(tIn.value, 10) / 100;
        cfg.draw(svg, el.querySelector('#vmo-tl'), el.querySelector('#vmo-info'), p, stage);
      }

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stop(); stage = st;
        tIn.value = [0, 25, 55, 85, 100][st];
        render();
      };
      tIn.oninput = () => { stop(); stage = 4; render(); };
      btn.onclick = () => {
        if (anim) { stop(); return; }
        tIn.value = 0; stage = 4;
        const t0 = performance.now();
        btn.textContent = '⏸ Tạm dừng';
        const tick = (now) => {
          const k = Math.min(1, (now - t0) / 4800);
          tIn.value = Math.round(k * 100);
          render();
          if (k < 1) anim = requestAnimationFrame(tick); else stop();
        };
        anim = requestAnimationFrame(tick);
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('104-2', 'Mô Hình Hải Âu & Hai Ca-Nô Trên Sông Có Dòng Chảy 2.5 km/h', [
    '🖼️ <b>Hình gốc Đề 2:</b> Sông AB dài 50 km, nước chảy A→B <code>2.5 km/h</code>; Ca-nô 1 xuôi (14+2.5), Ca-nô 2 ngược (11−2.5).',
    '👣 <b>Bước 1/4:</b> Nhìn tổng vận tốc khép lại: <code>(14 + 2.5) + (11 − 2.5) = 25 km/h</code> — vận tốc dòng nước tự triệt tiêu hoàn toàn!',
    '🔎 <b>Bước 2/4:</b> Thời gian hai ca-nô gặp nhau là <code>50 ÷ 25 = 2.00 giờ</code> (gặp tại mốc 33 km cách A).',
    '📐 <b>Bước 3/4:</b> Hải âu bay liên tục với tốc độ <code>28 km/h</code> suốt đúng 2 giờ đó.',
    '🎯 <b>Đáp án Đề 2:</b> Tổng quãng đường hải âu bay = <code>28 × 2 = <b>56 km</b></code>!'
  ], makeMotionVar({
    draw: (svg, tl, info, p) => {
      const t = p * 2.0, x1 = 16.5 * t, x2 = 50 - 8.5 * t;
      const phase = p * Math.PI * 5;
      const xBird = x1 + (x2 - x1) * (0.5 - 0.5 * Math.cos(phase));
      const birdDir = Math.sin(phase) >= 0 ? 1 : -1;
      tl.textContent = `t = ${t.toFixed(2)} / 2.00 giờ`;
      const sx = (v) => 38 + (v / 50) * 364;
      const S = window.SVG_SPRITES;
      svg.innerHTML = `
        <text x="220" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Sông Dài 50 km (Dòng Nước +2.5 km/h Tự Triệt Tiêu Trong Tổng Vận Tốc!)</text>
        ${S.clouds([[86, 42, 0.62], [352, 44, 0.56]])}
        ${S.river(22, 84, 396, 44)}
        <!-- Wooden River Docks A & B -->
        <rect x="18" y="88" width="9" height="36" rx="2" fill="url(#sg-wood)" stroke="#d97706" stroke-width="0.9" />
        <rect x="413" y="88" width="9" height="36" rx="2" fill="url(#sg-wood)" stroke="#d97706" stroke-width="0.9" />
        <text x="220" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#38bdf8">» Dòng nước chảy xuôi A → B (2.5 km/h) »</text>
        ${S.speedboat(sx(x1), 100, { scale: 0.96, dir: 1, color: '#2563eb' })}
        <text x="${Math.max(54, sx(x1)).toFixed(1)}" y="77" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3b82f6">Ca-nô 1 (16.5)</text>
        ${S.speedboat(sx(x2), 112, { scale: 0.96, dir: -1, color: '#7c3aed' })}
        <text x="${Math.min(386, sx(x2)).toFixed(1)}" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8b5cf6">Ca-nô 2 (8.5)</text>
        ${S.seagull(sx(xBird), 52, { scale: 1.24, dir: birdDir })}
        <text x="220" y="191" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">Hải âu đã bay: 28 × ${t.toFixed(2)}h = ${(28 * t).toFixed(1)} km ${p>=0.99?'★':''}</text>
        <text x="220" y="216" text-anchor="middle" font-size="12" fill="var(--muted)">v₁ + v₂ = (14 + 2.5) + (11 − 2.5) = 25 km/h ⟹ t_gặp = 50/25 = 2 giờ</text>
      `;
      info.innerHTML = `<div>Khoảng cách hai mũi ca-nô: <b>${Math.max(0, x2 - x1).toFixed(1)} km</b> | Quãng đường hải âu: <b style="color:var(--primary)">${(28 * t).toFixed(1)} km</b></div>`;
    }
  }));

  regVar('104-3', 'Mô Hình Đoàn Tàu 180 m (25 m/s) Vượt Người Chạy Cùng Chiều (5 m/s)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Tại <code>t = 0s</code>, mũi đầu tàu (dài 180 m, 25 m/s) vừa chạm ngang người chạy bộ cùng chiều (5 m/s).',
    '👣 <b>Bước 1/4:</b> Vì chạy CÙNG CHIỀU, vận tốc vượt tương đối chỉ bằng hiệu <code>25 − 5 = 20 m/s</code>!',
    '🔎 <b>Bước 2/4:</b> Tại <code>t = 5s</code>, cả người và tàu cùng tiến lên, thân tàu đã trôi qua người được <code>20 × 5 = 100 m</code>.',
    '📐 <b>Bước 3/4:</b> Tàu vượt qua hoàn toàn khi toa đuôi chạm ngang người (vượt đủ <code>180 m</code> chiều dài tàu).',
    '🎯 <b>Đáp án Đề 3:</b> Thời gian vượt xong = <code>180 ÷ (25 − 5) = <b>9 giây</b></code>!'
  ], makeMotionVar({
    draw: (svg, tl, info, p) => {
      const t = p * 9.0, runnerX = 180 + 5 * t, trainFront = 180 + 25 * t, trainBack = trainFront - 180;
      tl.textContent = `t = ${t.toFixed(2)} / 9.00 giây`;
      const sx = (m) => 28 + (m / 420) * 384;
      const S = window.SVG_SPRITES;
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Tàu Cao Tốc Dài 180 m Vượt Vận Động Viên Chạy Cùng Chiều</text>
        ${S.clouds([[82, 46, 0.56], [358, 44, 0.52]])}
        <!-- Running Jogging Path & Railway Ballast -->
        <line x1="18" y1="84" x2="422" y2="84" stroke="var(--border-bright)" stroke-width="2" stroke-dasharray="6 4" />
        ${S.railTrack(18, 134, 422)}
        ${S.bulletTrain(sx(trainBack), 134, sx(trainFront) - sx(trainBack))}
        <text x="${((sx(trainBack)+sx(trainFront))/2).toFixed(1)}" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3b82f6">Tàu cao tốc 180m (25 m/s)</text>
        ${S.runner(sx(runnerX), 84, { scale: 0.98, color: '#10b981' })}
        <line x1="${sx(runnerX).toFixed(1)}" y1="86" x2="${sx(runnerX).toFixed(1)}" y2="140" stroke="#10b981" stroke-dasharray="3,3" stroke-width="2" />
        <text x="${sx(runnerX).toFixed(1)}" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#10b981">VĐV (5 m/s)</text>
        <text x="220" y="186" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">Phần thân tàu đã vượt qua người: ${(20 * t).toFixed(1)} / 180 m ${p>=0.99?'(VƯỢT XONG TẠI 9s ★)':''}</text>
        <text x="220" y="211" text-anchor="middle" font-size="12" fill="var(--muted)">Vận tốc tương đối cùng chiều: 25 − 5 = 20 m/s ⟹ t = 180 / 20 = 9 giây</text>
      `;
      info.innerHTML = `<div>Thân tàu đã qua: <b>${(20 * t).toFixed(1)} m</b> | Thời gian: <b style="color:var(--primary)">${t.toFixed(2)} giây</b></div>`;
    }
  }));

  regVar('104-4', 'So Sánh Hai Lần Đi Thang Cuốn Đang Chạy: (2+v)×12 = (1+v)×18 = 36 Bậc', [
    '🖼️ <b>Hình gốc Đề 4:</b> Hai làn mô phỏng cùng một thang cuốn: Lần 1 bước <code>2 bậc/s</code> (12s), Lần 2 bước <code>1 bậc/s</code> (18s).',
    '👣 <b>Bước 1/4:</b> Lần 1 An tự bước <code>2×12 = 24</code> bậc; Lần 2 An chỉ tự bước <code>1×18 = 18</code> bậc (ít hơn 6 bậc).',
    '🔎 <b>Bước 2/4:</b> Vì Lần 2 đứng lâu hơn <code>18 − 12 = 6</code> giây nên thang tự đẩy bù 6 bậc ⇒ Tốc độ thang <code>v = 1 bậc/giây</code>!',
    '📐 <b>Bước 3/4:</b> Tổng số bậc lộ ra = (Số bậc An tự bước) + (Số bậc thang đẩy phụ).',
    '🎯 <b>Đáp án Đề 4:</b> Số bậc thang khi đứng yên là <code>24 + 12×1 = 18 + 18×1 = <b>36 bậc</b></code>!'
  ], makeMotionVar({
    draw: (svg, tl, info, p) => {
      const t = p * 18.0;
      const pos1 = Math.min(36, 3 * t), pos2 = Math.min(36, 2 * t);
      tl.textContent = `t = ${t.toFixed(1)} / 18.0 giây`;
      const sx = (b) => 48 + (b / 36) * 344;
      const S = window.SVG_SPRITES;
      let treads1 = '', treads2 = '';
      for (let bx = 48; bx < 384; bx += 19.1) {
        treads1 += `<polyline points="${bx.toFixed(1)},90 ${(bx+10).toFixed(1)},90 ${(bx+10).toFixed(1)},82" fill="none" stroke="var(--muted)" stroke-opacity="0.55" stroke-width="1.2"/>`;
        treads2 += `<polyline points="${bx.toFixed(1)},160 ${(bx+10).toFixed(1)},160 ${(bx+10).toFixed(1)},152" fill="none" stroke="var(--muted)" stroke-opacity="0.55" stroke-width="1.2"/>`;
      }
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đối Chiếu Hai Lần Leo Thang Cuốn (Vận tốc thang v = 1 bậc/s)</text>
        <rect x="48" y="72" width="344" height="22" rx="6" fill="var(--card)" stroke="var(--border-bright)" />
        <rect x="48" y="72" width="${((pos1/36)*344).toFixed(1)}" height="22" rx="6" fill="rgba(59,130,246,0.38)" />
        ${treads1}
        ${S.runner(sx(pos1), 73, { scale: 0.72, color: '#3b82f6' })}
        <text x="48" y="50" font-size="11.8" font-weight="800" fill="#3b82f6">Lần 1 (An 2 + Thang 1 = 3 bậc/s): ${pos1.toFixed(0)}/36 bậc ${t>=12?'(Tới đỉnh lúc 12s ✓)':''}</text>

        <rect x="48" y="142" width="344" height="22" rx="6" fill="var(--card)" stroke="var(--border-bright)" />
        <rect x="48" y="142" width="${((pos2/36)*344).toFixed(1)}" height="22" rx="6" fill="rgba(16,185,129,0.38)" />
        ${treads2}
        ${S.runner(sx(pos2), 143, { scale: 0.72, color: '#10b981' })}
        <text x="48" y="120" font-size="11.8" font-weight="800" fill="#10b981">Lần 2 (An 1 + Thang 1 = 2 bậc/s): ${pos2.toFixed(0)}/36 bậc ${t>=18?'(Tới đỉnh lúc 18s ✓)':''}</text>

        <line x1="${sx(36)}" y1="54" x2="${sx(36)}" y2="172" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4,3" />
        <text x="220" y="204" text-anchor="middle" font-size="13.2" font-weight="900" fill="#10b981">Tổng số bậc lộ ra cố định: L = (2 + 1)×12 = (1 + 1)×18 = 36 bậc ★</text>
      `;
      info.innerHTML = `<div>Lần 1 đã lên: <b>${pos1.toFixed(1)} bậc</b> | Lần 2 đã lên: <b>${pos2.toFixed(1)} bậc</b></div>`;
    }
  }));

  regVar('208-3', 'Đường Đua 3 Chặng Giới Hạn Tốc Độ 25 – 40 – 20 mph (2025 AMC 8 Câu 19)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Đường AB dài 15 dặm chia 3 chặng 5 dặm: <code>25 mph | 40 mph | 20 mph</code>.',
    '👣 <b>Bước 1/4:</b> Phút thứ 12: Xe 1 (từ A) vừa hết chặng đầu chạm mốc <b>dặm 5</b> và bắt đầu tăng tốc lên 40 mph!',
    '🔎 <b>Bước 2/4:</b> Phút thứ 15: Xe 2 (từ B) vừa hết chặng 20 mph chạm mốc <b>dặm 10</b>; lúc này Xe 1 đã tiến tới <b>dặm 7</b>!',
    '📐 <b>Bước 3/4:</b> Từ phút 15 trở đi, cả hai xe cùng chạy đối đầu ở <code>40 mph</code> giữa dặm 7 và dặm 10!',
    '🎯 <b>Đáp án Đề 3:</b> Hai xe gặp nhau tại chính trung điểm <code>(7 + 10) / 2 = <b>8.5 dặm</b></code> cách A!'
  ], makeMotionVar({
    draw: (svg, tl, info, p) => {
      const tMin = p * 17.25;
      const x1 = tMin <= 12 ? (25 * tMin / 60) : (5 + 40 * (tMin - 12) / 60);
      const x2 = tMin <= 15 ? (15 - 20 * tMin / 60) : (10 - 40 * (tMin - 15) / 60);
      tl.textContent = `t = ${tMin.toFixed(2)} / 17.25 phút`;
      const sx = (m) => 34 + (m / 15) * 372;
      const S = window.SVG_SPRITES;
      const mov = p > 0.005 && p < 0.995;
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Đường Cao Tốc 15 Dặm: [0..5: 25 mph] • [5..10: 40 mph] • [10..15: 20 mph]</text>
        ${S.asphaltRoad(24, 98, 416, 32)}
        <rect x="${sx(0)}" y="82" width="${372/3}" height="32" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3" />
        <rect x="${sx(5)}" y="82" width="${372/3}" height="32" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.3" />
        <rect x="${sx(10)}" y="82" width="${372/3}" height="32" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.3" />
        ${[0, 5, 7, 8.5, 10, 15].map(m => `<text x="${sx(m).toFixed(1)}" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="${m===8.5?'#10b981':'var(--muted)'}">${m}</text>`).join('')}
        ${S.car(sx(x1), 90, { scale: 0.78, dir: 1, color: '#3b82f6', moving: mov })}
        <text x="${Math.max(54, sx(x1)).toFixed(1)}" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3b82f6">Ô tô A (${x1.toFixed(2)})</text>
        ${S.car(sx(x2), 104, { scale: 0.78, dir: -1, color: '#ef4444', moving: mov })}
        <text x="${Math.min(386, sx(x2)).toFixed(1)}" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ef4444">Ô tô B (${x2.toFixed(2)})</text>
        <text x="220" y="192" text-anchor="middle" font-size="13.2" font-weight="900" fill="#10b981">
          ${tMin >= 15 ? 'Phút 15: Xe A ở dặm 7, Xe B ở dặm 10 (cùng 40 mph) ⟹ Trung điểm = 8.5 dặm ★' : 'Hai ô tô đang tiến vào chặng tốc độ cao 40 mph ở giữa...'}
        </text>
      `;
      info.innerHTML = `<div>Vị trí Ô tô A: <b>${x1.toFixed(2)} dặm</b> | Vị trí Ô tô B: <b>${x2.toFixed(2)} dặm</b></div>`;
    }
  }));

  // ==========================================================================
  // 105-2, 105-3, 105-4: MODULAR SIEVE & LCM SYNC ENGINE
  // ==========================================================================
  function makeModSieveVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vmsv-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>${cfg.label}: <b id="vmsv-nl" class="readout-mono"></b></span>
            <button id="vmsv-win" class="btn btn-primary">🎯 Đưa về nghiệm chuẩn (${cfg.ansVal})</button>
          </div>
          <input id="vmsv-n" type="range" min="${cfg.min}" max="${cfg.max}" value="${cfg.init}" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vmsv-info"></div>
        </div>
      `;
      let stage = 0;
      const svg = el.querySelector('#vmsv-svg'), nIn = el.querySelector('#vmsv-n');
      function render() {
        const N = parseInt(nIn.value, 10);
        el.querySelector('#vmsv-nl').textContent = N;
        cfg.draw(svg, el.querySelector('#vmsv-info'), N, stage);
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st;
        nIn.value = st >= 3 ? cfg.ansVal : cfg.init;
        render();
      };
      nIn.oninput = () => { stage = 4; render(); };
      el.querySelector('#vmsv-win').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('105-2', 'Sàng Đồng Dư Thiếu 2: Chia 4 Dư 2, Chia 6 Dư 4, Chia 9 Dư 7 → 214', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tìm số nhỏ nhất <code>N &gt; 200</code> chia 4 dư 2, chia 6 dư 4, chia 9 dư 7.',
    '👣 <b>Bước 1/4:</b> Cả 3 phép chia đều <b>thiếu đúng 2 đơn vị</b> (<code>4−2 = 6−4 = 9−7 = 2</code>) ⇒ Mượn <b>+2 phần tử ảo</b>!',
    '🔎 <b>Bước 2/4:</b> Khi đó <code>N + 2</code> chia hết cho 4, 6, 9 ⇒ Là bội của <code>BCNN(4, 6, 9) = 36</code>.',
    '📐 <b>Bước 3/4:</b> Bội nhỏ nhất của 36 lớn hơn <code>202</code> là <code>36 × 6 = 216</code>.',
    '🎯 <b>Đáp án Đề 2:</b> Trả lại 2 phần tử ảo được <code>N = 216 − 2 = <b>214</b></code>!'
  ], makeModSieveVar({
    label: 'Thử số N', min: 201, max: 250, init: 206, ansVal: 214,
    draw: (svg, info, N, st) => {
      const mods = [[4, 2], [6, 4], [9, 7]];
      const okAll = mods.every(([m, r]) => N % m === r);
      const cards = mods.map(([m, req], i) => {
        const rem = N % m, ok = rem === req, x = 26 + i * 134;
        return `
          <rect x="${x}" y="44" width="120" height="74" rx="10" fill="${ok ? 'rgba(16,185,129,0.22)' : 'var(--card)'}" stroke="${ok ? '#10b981' : 'var(--border)'}" stroke-width="2" />
          <text x="${x+60}" y="66" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Chia cho ${m}</text>
          <text x="${x+60}" y="90" text-anchor="middle" font-size="14" font-weight="900" fill="${ok ? '#10b981' : '#f59e0b'}">Dư ${rem} ${ok ? '✓' : `(cần ${req})`}</text>
          <text x="${x+60}" y="109" text-anchor="middle" font-size="11.2" fill="var(--muted)">Thiếu ${m - rem}</text>
        `;
      }).join('');
      const nx = (v) => 34 + ((Math.min(252, Math.max(200, v)) - 200) / 52) * 372;
      let ticks = '';
      for (let v = 200; v <= 252; v += 4) {
        const tx = nx(v), is216 = (v === 216);
        ticks += `<line x1="${tx.toFixed(1)}" y1="146" x2="${tx.toFixed(1)}" y2="${is216 ? 160 : 154}" stroke="${is216 ? '#10b981' : 'var(--muted)'}" stroke-width="${is216 ? 2.2 : 1.1}" />`;
      }
      svg.innerHTML = `
        <text x="220" y="25" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">Kiểm Tra Số Dư Của N = ${N} (Mượn +2 Ảo: N + 2 = ${N + 2})</text>
        ${cards}
        <line x1="34" y1="150" x2="406" y2="150" stroke="var(--border-bright)" stroke-width="2" />
        ${ticks}
        <circle cx="${nx(216).toFixed(1)}" cy="150" r="4.5" fill="#38bdf8" />
        <text x="${nx(216).toFixed(1)}" y="173" text-anchor="middle" font-size="10.8" font-weight="850" fill="#38bdf8">216 (=36×6)</text>
        <circle cx="${nx(N).toFixed(1)}" cy="150" r="5.5" fill="${okAll ? '#10b981' : '#f59e0b'}" stroke="#ffffff" stroke-width="1.4" />
        <path d="M ${nx(N).toFixed(1)} 144 Q ${((nx(N)+nx(N+2))/2).toFixed(1)} 128 ${nx(N+2).toFixed(1)} 144" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3,2" />
        <text x="220" y="201" text-anchor="middle" font-size="13" font-weight="900" fill="${okAll ? '#10b981' : 'var(--amber)'}">
          ${st >= 2 ? `BCNN(4, 6, 9) = 36  |  N + 2 = ${N + 2} ${okAll ? '= 36 × 6 ⟹ N = 214 ★' : '(Chưa chia hết cho 36)'}` : 'Nhận xét: 4−2 = 2, 6−4 = 2, 9−7 = 2 (cùng thiếu 2!)'}
        </text>
      `;
      info.innerHTML = `<div>${okAll ? '<b style="color:var(--primary)">★ Khớp hoàn hảo tại N = 214!</b>' : `Đang thử N = ${N}: kéo thanh trượt tới 214 để cả 3 ô cùng bật xanh!`}</div>`;
    }
  }));

  regVar('105-3', 'Trục Thời Gian 60 Phút Của 3 Đèn Tín Hiệu 12s – 18s – 30s (SASMO 2025)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Ba đèn chớp mỗi 12s, 18s, 30s cùng sáng lúc <code>20:00:00</code> (t = 0).',
    '👣 <b>Bước 1/4:</b> Phân tích nguyên tố tìm nhịp trùng pha: <code>BCNN(12, 18, 30) = 180 giây = 3 phút</code>!',
    '🔎 <b>Bước 2/4:</b> Cứ đúng mỗi 3 phút (phút 3, 6, 9, ..., 60) cả 3 đèn lại chớp sáng cùng lúc.',
    '📐 <b>Bước 3/4:</b> Không tính lại mốc t = 0 ban đầu, chỉ đếm từ phút thứ 3 đến phút thứ 60.',
    '🎯 <b>Đáp án Đề 3:</b> Trong 1 giờ tiếp theo có đúng <code>60 ÷ 3 = <b>20 lần</b></code> cùng phát sáng!'
  ], makeModSieveVar({
    label: 'Phút thứ t', min: 1, max: 60, init: 9, ansVal: 60,
    draw: (svg, info, tMin) => {
      const cnt = Math.floor(tMin / 3);
      const sync = (tMin % 3 === 0);
      const S = window.SVG_SPRITES;
      let ticks = `<line x1="24" y1="146" x2="416" y2="146" stroke="var(--border-bright)" stroke-width="3" />`;
      for (let m = 3; m <= 60; m += 3) {
        const x = 24 + (m / 60) * 392, lit = (m <= tMin);
        ticks += `<circle cx="${x.toFixed(1)}" cy="146" r="${lit ? 5.5 : 3}" fill="${lit ? '#10b981' : 'var(--muted)'}" />`;
        if (m % 9 === 0 || m === 60) ticks += `<text x="${x.toFixed(1)}" y="168" text-anchor="middle" font-size="11.5" fill="var(--fg)">${m}p</text>`;
      }
      svg.innerHTML = `
        <text x="220" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Trục 60 Phút — BCNN(12s, 18s, 30s) = 180s = 3 Phút / Lần</text>
        ${S.beaconTower(112, 86, sync, '#38bdf8', 'Đèn 12s')}
        ${S.beaconTower(220, 86, sync, '#f59e0b', 'Đèn 18s')}
        ${S.beaconTower(328, 86, sync, '#10b981', 'Đèn 30s')}
        <text x="220" y="122" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">Tính tới phút ${tMin}: Đã trùng pha thêm ${cnt} lần ${tMin===60?'★':''}</text>
        ${ticks}
        <text x="220" y="206" text-anchor="middle" font-size="12" fill="var(--muted)">20:03 (#1) • 20:06 (#2) • ··· • 21:00 (#20)</text>
      `;
      info.innerHTML = `<div>Tới phút thứ <b>${tMin}</b> (${tMin*60} giây): Có <b style="color:var(--primary)">${cnt} lần</b> cả 3 tháp hải đăng cùng phát sáng!</div>`;
    }
  }));

  regVar('105-4', 'Kỹ Thuật Nhân Đôi 2N Đồng Bộ Số Dư Lệch (3 Dư 1, 5 Dư 2, 7 Dư 3 → 157)', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tìm <code>N ∈ [100..200]</code> chia 3 dư 1 (thiếu 2), chia 5 dư 2 (thiếu 3), chia 7 dư 3 (thiếu 4).',
    '👣 <b>Bước 1/4:</b> Độ thiếu (2, 3, 4) khác nhau, nhưng khi <b>nhân đôi lên 2N</b> thì số dư thành (2, 4, 6) — cả ba cùng <b>thiếu đúng 1</b>!',
    '🔎 <b>Bước 2/4:</b> Vậy <code>2N + 1</code> phải chia hết cho <code>BCNN(3, 5, 7) = 105</code>!',
    '📐 <b>Bước 3/4:</b> Trong miền <code>201 ≤ 2N + 1 ≤ 401</code>, bội LẺ duy nhất của 105 là <code>105 × 3 = 315</code>.',
    '🎯 <b>Đáp án Đề 4:</b> <code>2N + 1 = 315 ⇒ N = <b>157 quyển sách</b></code>!'
  ], makeModSieveVar({
    label: 'Thử số sách N', min: 100, max: 200, init: 130, ansVal: 157,
    draw: (svg, info, N, st) => {
      const mods = [[3, 1], [5, 2], [7, 3]];
      const okAll = mods.every(([m, r]) => N % m === r);
      const cards = mods.map(([m, req], i) => {
        const rem = N % m, rem2 = (2 * N) % m, ok = rem === req, x = 26 + i * 134;
        return `
          <rect x="${x}" y="52" width="120" height="92" rx="10" fill="${ok ? 'rgba(16,185,129,0.22)' : 'var(--card)'}" stroke="${ok ? '#10b981' : 'var(--border)'}" stroke-width="2" />
          <text x="${x+60}" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">N mod ${m} = ${rem}</text>
          <text x="${x+60}" y="102" text-anchor="middle" font-size="12.5" font-weight="800" fill="#f59e0b">${st>=1 ? `2N mod ${m} = ${rem2}` : `Cần dư ${req}`}</text>
          <text x="${x+60}" y="126" text-anchor="middle" font-size="12" fill="${ok?'#10b981':'var(--muted)'}">${ok ? 'Thiếu 1 ở 2N ✓' : 'Chưa khớp'}</text>
        `;
      }).join('');
      const S = window.SVG_SPRITES || null;
      const booksLeft = S ? S.bookStack(36, 24, 0.85) : '';
      const booksRight = S ? S.bookStack(404, 24, 0.85) : '';
      svg.innerHTML = `
        ${booksLeft}
        <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đang Thử N = ${N} quyển ⟹ 2N + 1 = ${2 * N + 1}</text>
        ${booksRight}
        ${cards}
        <text x="220" y="186" text-anchor="middle" font-size="13.5" font-weight="900" fill="${okAll ? '#10b981' : 'var(--amber)'}">
          ${okAll ? '★ 2(157) + 1 = 315 = 3 × BCNN(3,5,7) ⟹ N = 157!' : 'Cần 2N + 1 chia hết cho BCNN(3,5,7) = 105'}
        </text>
      `;
      info.innerHTML = `<div>${okAll ? '<b style="color:var(--primary)">✓ Chính xác: 157 chia 3 dư 1, chia 5 dư 2, chia 7 dư 3!</b>' : `Với N = ${N}: 2N + 1 = ${2*N+1} chia 105 dư ${(2*N+1)%105}.`}</div>`;
    }
  }));

  // ==========================================================================
  // 106-2, 106-3, 106-4, 207-3: GEOMETRIC AREA INVARIANCE & ROTATION ENGINE
  // ==========================================================================
  function makeAreaVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="var-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>${cfg.label}: <b id="var-vl" class="readout-mono"></b></span>
            <button id="var-btn" class="btn btn-primary">${cfg.btnText}</button>
          </div>
          <input id="var-sl" type="range" min="${cfg.min}" max="${cfg.max}" value="${cfg.init}" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="var-info"></div>
        </div>
      `;
      let stage = 0;
      const svg = el.querySelector('#var-svg'), sl = el.querySelector('#var-sl');
      function render() {
        const v = parseInt(sl.value, 10);
        cfg.draw(svg, el.querySelector('#var-vl'), el.querySelector('#var-info'), v, stage);
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st; sl.value = cfg.stageVals[st]; render();
      };
      sl.oninput = () => { stage = 4; render(); };
      el.querySelector('#var-btn').onclick = () => { stage = 4; sl.value = cfg.btnVal; render(); };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('106-2', 'Hai Tấm Bìa Chồng Lấn (60 cm² & 38 cm²) — Hiệu Bất Biến S₁ − S₂ = 22 cm²', [
    '🖼️ <b>Hình gốc Đề 2:</b> Hình chữ nhật 60 cm² và tam giác 38 cm² đặt chồng một phần diện tích chung <code>S₀</code> chưa biết.',
    '👣 <b>Bước 1/4:</b> Phần không bị che của HCN là <code>S₁ = 60 − S₀</code>; của tam giác là <code>S₂ = 38 − S₀</code>.',
    '🔎 <b>Bước 2/4:</b> Kéo dịch hai hình chồng sâu hơn — cả <code>S₁</code> và <code>S₂</code> đều giảm đi cùng một lượng <code>S₀</code>!',
    '📐 <b>Bước 3/4:</b> Lấy hiệu: <code>S₁ − S₂ = (60 − S₀) − (38 − S₀) = 60 − 38</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Hiệu <code>S₁ − S₂ = <b>22 cm²</b></code> hoàn toàn bất biến!'
  ], makeAreaVar({
    label: 'Kéo dịch độ chồng lấn', min: 0, max: 30, init: 14, btnVal: 0, btnText: '🧲 Tách rời S₀ = 0', stageVals: [14, 14, 24, 5, 16],
    draw: (svg, vl, info, ov, st) => {
      const s1 = 60 - ov, s2 = 38 - ov;
      vl.textContent = `S₀ = ${ov} cm²`;
      const shift = ov * 3.2;
      const triPts = `${(254 - shift).toFixed(1)},162 ${(324 - shift).toFixed(1)},42 ${(398 - shift).toFixed(1)},162`;
      svg.innerHTML = `
        <defs>
          <clipPath id="v25-106b-clip"><rect x="56" y="48" width="170" height="106" rx="6" /></clipPath>
        </defs>
        <text x="220" y="23" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">Bất Biến Hiệu Diện Tích Khi Trượt Chồng Hai Hình (60 cm² &amp; 38 cm²)</text>
        <rect x="56" y="48" width="170" height="106" rx="6" fill="rgba(59,130,246,0.26)" stroke="#3b82f6" stroke-width="2.2" />
        <polygon points="${triPts}" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2.2" />
        <polygon points="${triPts}" clip-path="url(#v25-106b-clip)" fill="rgba(168,85,247,0.46)" stroke="#c084fc" stroke-width="2" stroke-dasharray="4,2" />
        <text x="112" y="105" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">S₁ = ${st===0?'?':s1}</text>
        <text x="${(344 - shift).toFixed(1)}" y="132" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">S₂ = ${st===0?'?':s2}</text>
        <rect x="56" y="170" width="${(s1 * 2.6).toFixed(1)}" height="11" rx="5" fill="#3b82f6" />
        <rect x="56" y="185" width="${(s2 * 2.6).toFixed(1)}" height="11" rx="5" fill="#f59e0b" />
        <line x1="${(56 + s2 * 2.6).toFixed(1)}" y1="191" x2="${(56 + s1 * 2.6).toFixed(1)}" y2="191" stroke="#10b981" stroke-width="2.5" stroke-dasharray="3,2" />
        <text x="382" y="189" text-anchor="end" font-size="11.5" font-weight="850" fill="#10b981">Hiệu cố định = 22</text>
        <text x="220" y="220" text-anchor="middle" font-size="13.2" font-weight="900" fill="#10b981">
          ${st === 0 ? 'Cần tính hiệu S₁ − S₂ = ?' : `S₁ − S₂ = (60 − ${ov}) − (38 − ${ov}) = 22 cm² BẤT BIẾN ★`}
        </text>
      `;
      info.innerHTML = `<div>S₁ = <b>${s1}</b> | S₂ = <b>${s2}</b> ⟹ Hiệu S₁ − S₂ = <b style="color:var(--primary)">22 cm²</b></div>`;
    }
  }));

  regVar('106-3', 'Ba Tam Giác Răng Cưa Giữa Hai Cạnh Hình Chữ Nhật 18 × 10 → 90 cm²', [
    '🖼️ <b>Hình gốc Đề 3:</b> Hình chữ nhật <code>18 × 10 cm</code>; đáy AB chia làm 3 đoạn, 3 đỉnh P, Q, R nằm tự do trên cạnh đối CD.',
    '👣 <b>Bước 1/4:</b> Cả 3 tam giác đều có chung chiều cao hạ từ CD xuống AB bằng đúng <code>10 cm</code>!',
    '🔎 <b>Bước 2/4:</b> Kéo trượt 3 đỉnh P, Q, R dọc cạnh trên CD — diện tích từng tam giác không hề thay đổi!',
    '📐 <b>Bước 3/4:</b> Đặt nhân tử chung chiều cao: <code>½ × 10 × (AM + MN + NB) = ½ × 10 × 18</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Tổng diện tích luôn bằng <b>90 cm²</b> (một nửa hình chữ nhật)!'
  ], makeAreaVar({
    label: 'Trượt các đỉnh P, Q, R trên CD', min: 0, max: 100, init: 35, btnVal: 80, btnText: '🧲 Nghiêng đỉnh tối đa', stageVals: [35, 35, 75, 10, 50],
    draw: (svg, vl, info, v) => {
      vl.textContent = `Vị trí lệch ${v}%`;
      const ox = 58, oy = 44, W = 324, H = 135;
      const m1 = ox + 90, m2 = ox + 210;
      const p1 = ox + 20 + v * 0.9, p2 = ox + 120 + v * 1.1, p3 = ox + 220 + v * 0.95;
      svg.innerHTML = `
        <rect x="${ox}" y="${oy}" width="${W}" height="${H}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
        <polygon points="${ox},${oy+H} ${m1},${oy+H} ${p1.toFixed(1)},${oy}" fill="rgba(16,185,129,0.34)" stroke="#10b981" stroke-width="2" />
        <polygon points="${m1},${oy+H} ${m2},${oy+H} ${p2.toFixed(1)},${oy}" fill="rgba(59,130,246,0.34)" stroke="#3b82f6" stroke-width="2" />
        <polygon points="${m2},${oy+H} ${ox+W},${oy+H} ${p3.toFixed(1)},${oy}" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="2" />
        <text x="220" y="214" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">Tổng = ½ × (AM + MN + NB) × 10 = ½ × 18 × 10 = 90 cm² ★</text>
      `;
      info.innerHTML = `<div>Dù trượt P, Q, R đến đâu trên cạnh CD, tổng diện tích vẫn khóa cứng ở <b style="color:var(--primary)">90 cm²</b>!</div>`;
    }
  }));

  regVar('106-4', 'Hình Chữ Nhật 120 cm² Chưa Biết Dài Rộng — Tam Giác Giữa △DMN = 48 cm²', [
    '🖼️ <b>Hình gốc Đề 4:</b> HCN <code>ABCD</code> diện tích 120 cm²; hai tam giác cạnh D có diện tích <code>24 cm²</code> và <code>30 cm²</code>.',
    '👣 <b>Bước 1/4:</b> Từ <code>S(ADM) = 24</code> trên nửa HCN <code>60</code> suy ra tỉ số <code>AM / AB = 24 / 60 = 2/5 ⇒ MB / AB = 3/5</code>!',
    '🔎 <b>Bước 2/4:</b> Từ <code>S(DCN) = 30</code> trên nửa HCN <code>60</code> suy ra <code>CN / BC = 30 / 60 = 1/2 ⇒ BN / BC = 1/2</code>!',
    '📐 <b>Bước 3/4:</b> Tam giác góc thứ ba <code>△MBN</code> có diện tích <code>½ × (3/5 AB) × (1/2 BC) = 3/20 × 120 = 18 cm²</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Thử co giãn tỉ lệ dài–rộng hình chữ nhật: <code>S(DMN) = 120 − 24 − 30 − 18 = <b>48 cm²</b></code> bất biến!'
  ], makeAreaVar({
    label: 'Co giãn chiều ngang HCN (giữ S=120)', min: 10, max: 20, init: 15, btnVal: 12, btnText: '📐 Đưa về HCN 12 × 10', stageVals: [15, 15, 15, 12, 18],
    draw: (svg, vl, info, wUnit, st) => {
      const hUnit = 120 / wUnit;
      vl.textContent = `${wUnit.toFixed(0)} × ${hUnit.toFixed(1)} = 120`;
      const W = wUnit * 16, H = hUnit * 13;
      const ox = (440 - W) / 2, oy = (190 - H) / 2 + 12;
      // D=(ox,oy) top-left, C=(ox+W,oy) top-right, A=(ox,oy+H) bot-left, B=(ox+W,oy+H) bot-right
      // M on AB at AM = 2/5 W -> Mx = ox + 0.4*W, My = oy + H
      // N on BC at CN = 1/2 H -> Nx = ox + W, Ny = oy + 0.5*H
      const Mx = ox + 0.4 * W, My = oy + H, Nx = ox + W, Ny = oy + 0.5 * H;
      svg.innerHTML = `
        <rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
        <polygon points="${ox},${oy} ${ox},${oy+H} ${Mx.toFixed(1)},${My.toFixed(1)}" fill="rgba(59,130,246,0.26)" stroke="#3b82f6" />
        <polygon points="${ox},${oy} ${ox+W},${oy} ${Nx.toFixed(1)},${Ny.toFixed(1)}" fill="rgba(139,92,246,0.26)" stroke="#8b5cf6" />
        <polygon points="${Mx.toFixed(1)},${My.toFixed(1)} ${ox+W},${oy+H} ${Nx.toFixed(1)},${Ny.toFixed(1)}" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" />
        <polygon points="${ox},${oy} ${Mx.toFixed(1)},${My.toFixed(1)} ${Nx.toFixed(1)},${Ny.toFixed(1)}" fill="rgba(16,185,129,0.36)" stroke="#10b981" stroke-width="2.4" />
        <text x="${(ox + 0.14*W).toFixed(1)}" y="${(oy + 0.72*H).toFixed(1)}" font-size="12" font-weight="800" fill="#3b82f6">24</text>
        <text x="${(ox + 0.65*W).toFixed(1)}" y="${(oy + 0.22*H).toFixed(1)}" font-size="12" font-weight="800" fill="#8b5cf6">30</text>
        <text x="${(ox + 0.76*W).toFixed(1)}" y="${(oy + 0.86*H).toFixed(1)}" font-size="12" font-weight="800" fill="#f59e0b">${st>=3?'18':'?'}</text>
        <text x="${(ox + 0.45*W).toFixed(1)}" y="${(oy + 0.54*H).toFixed(1)}" font-size="14" font-weight="900" fill="#10b981">${st>=4?'48 ★':'S=?'}</text>
        <text x="220" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="#10b981">S(DMN) = 120 − 24 − 30 − 18 = 48 cm² (Bất biến khi co giãn HCN!)</text>
      `;
      info.innerHTML = `<div>Kích thước thử: <b>${wUnit} × ${hUnit.toFixed(2)} = 120</b> ⟹ S(MBN) = 18, S(DMN) = <b style="color:var(--primary)">48 cm²</b>!</div>`;
    }
  }));

  regVar('207-3', 'Phép Quay 90° Hình Chữ Nhật 5×3 Quanh Trung Điểm M Cạnh DC (2025 AMC 8 Câu 10)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Hình chữ nhật <code>ABCD</code> kích thước <code>5 × 3</code> (diện tích 15), chấm tâm quay tại trung điểm <code>M</code> của cạnh dài <code>DC = 5</code>.',
    '👣 <b>Bước 1/4:</b> Bắt đầu quay hình chữ nhật theo chiều kim đồng hồ quanh chốt <code>M</code>.',
    '🔎 <b>Bước 2/4:</b> Khi quay đủ <code>90°</code>, nửa cạnh <code>MC = 2.5</code> dựng đứng lên và chiều rộng <code>3</code> vươn sang phải!',
    '📐 <b>Bước 3/4:</b> Phần giao nhau của hai hình chữ nhật đúng bằng hình vuông cạnh <code>2.5 × 2.5 = 6.25 inch²</code>!',
    '🎯 <b>Đáp án Đề 3:</b> Diện tích phủ = <code>15 + 15 − 6.25 = <b>23.75 inch²</b></code>!'
  ], makeAreaVar({
    label: 'Góc quay quanh trung điểm M', min: 0, max: 90, init: 0, btnVal: 90, btnText: '↻ Quay đủ 90°', stageVals: [0, 35, 90, 90, 90],
    draw: (svg, vl, info, deg, st) => {
      vl.textContent = `${deg}°`;
      const cx = 205, cy = 128, sc = 24;
      // Original: x in [-2.5, 2.5], y_math in [0, 3] -> svg y in [cy - 3*sc, cy]
      svg.innerHTML = `
        <rect x="${cx - 2.5*sc}" y="${cy - 3*sc}" width="${5*sc}" height="${3*sc}" fill="rgba(59,130,246,0.26)" stroke="#3b82f6" stroke-width="2.2" />
        <g transform="rotate(${deg}, ${cx}, ${cy})">
          <rect x="${cx - 2.5*sc}" y="${cy - 3*sc}" width="${5*sc}" height="${3*sc}" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2.2" />
        </g>
        ${deg === 90 && st >= 3 ? `
          <rect x="${cx}" y="${cy - 2.5*sc}" width="${2.5*sc}" height="${2.5*sc}" fill="rgba(16,185,129,0.45)" stroke="#10b981" stroke-width="2.5" />
          <text x="${cx + 1.25*sc}" y="${cy - 1.15*sc}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">2.5²=6.25</text>
        ` : ''}
        <circle cx="${cx}" cy="${cy}" r="5" fill="#ef4444" />
        <text x="${cx - 14}" y="${cy + 16}" font-size="12" font-weight="800" fill="#ef4444">M(0,0)</text>
        <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${deg === 90 ? 'S_hợp = 15 + 15 − 2.5² = 30 − 6.25 = 23.75 inch² ★' : 'Kéo thanh trượt tới 90° để khóa phần giao hình vuông 2.5 × 2.5!'}
        </text>
      `;
      info.innerHTML = `<div>Góc quay: <b>${deg}°</b> ${deg === 90 ? '⟹ Phần giao = <b>6.25</b>, Tổng phủ = <b style="color:var(--primary)">23.75 inch²</b>!' : ''}</div>`;
    }
  }));

  // ==========================================================================
  // 107-2, 107-4, 108-2, 108-3, 108-4: DIGITS & COMBINATORIAL STACKS ENGINE
  // ==========================================================================
  regVar('107-2', 'Máy Giải Mã 8 × FLYFLY = BUGBUG — Săn 6 Chữ Số Khác Nhau (2024 AMC 8 Câu 15)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tìm <code>FLY</code> lớn nhất để <code>8 × FLYFLY = BUGBUG</code> với 6 chữ số <code>F,L,Y,B,U,G</code> đôi một khác nhau.',
    '👣 <b>Bước 1/4:</b> Chia cả hai vế cho thừa số khối lặp <code>1001</code> ⇒ Rút gọn còn <b>8 × FLY = BUG</b>!',
    '🔎 <b>Bước 2/4:</b> Để <code>BUG ≤ 999</code> (3 chữ số), <code>FLY</code> không thể vượt quá <code>⌊999/8⌋ = 124</code>!',
    '⚠️ <b>Bước 3/4:</b> Thử biên lớn nhất <code>FLY = 124</code>: <code>8 × 124 = 992</code> bị trùng chữ số <code>9</code> (loại!).',
    '🎯 <b>Đáp án Đề 2:</b> Lùi 1 đơn vị <code>FLY = 123 ⇒ BUG = 984</code> (6 chữ số <code>1,2,3,9,8,4</code> khác nhau!) ⇒ Tổng <b>1107</b>!'
  ], makeModSieveVar({
    label: 'Thử số FLY', min: 102, max: 125, init: 120, ansVal: 123,
    draw: (svg, info, fly, st) => {
      const bug = 8 * fly, s = `${fly}${bug}`;
      const threeDig = bug < 1000;
      const distinct = threeDig && (new Set(s.split('')).size === 6);
      const boxes = (threeDig ? s : `${fly}...`).split('').map((ch, i) => `
        <rect x="${42 + i * 60 + (i>=3?18:0)}" y="68" width="48" height="54" rx="8"
          fill="${distinct ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="${distinct ? '#10b981' : '#ef4444'}" stroke-width="2.2" />
        <text x="${66 + i * 60 + (i>=3?18:0)}" y="90" text-anchor="middle" font-size="12" fill="var(--muted)">${'FLYBUG'[i]}</text>
        <text x="${66 + i * 60 + (i>=3?18:0)}" y="112" text-anchor="middle" font-size="17" font-weight="900" fill="var(--fg)">${st===0?'?':ch}</text>
      `).join('');
      svg.innerHTML = `
        <text x="220" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">8 × ${st===0?'FLY':fly} = ${st===0?'BUG':bug} (Chia 1001 từ 8 × FLYFLY = BUGBUG)</text>
        ${boxes}
        <text x="220" y="168" text-anchor="middle" font-size="13.5" font-weight="900" fill="${distinct ? '#10b981' : '#ef4444'}">
          ${st === 0 ? 'Bấm "▶ Bước tiếp theo" để dò từ trần 124 xuống!' : (!threeDig ? `✗ ${bug} vượt quá 3 chữ số!` : (distinct ? `✓ HỢP LỆ! 6 chữ số {${s.split('').join(',')}} khác nhau ⟹ FLY + BUG = ${fly + bug} ★` : `✗ Bị trùng chữ số trong bộ {${s.split('').join(',')}}!`))}
        </text>
      `;
      info.innerHTML = `<div>FLY = <b>${fly}</b>, BUG = <b>${bug}</b> ⟹ Tổng = <b style="color:var(--primary)">${fly + bug}</b> ${fly===123?'(Lớn nhất hợp lệ = 1107 ★)':''}</div>`;
    }
  }));

  regVar('107-4', 'Máy Dò Chèn Chữ Số 0 Vào Giữa: a0b = 9 × ab → 45', [
    '🖼️ <b>Hình gốc Đề 4:</b> Chèn chữ số <code>0</code> vào giữa số 2 chữ số <code>ab</code> được <code>a0b = 9 × ab</code>.',
    '👣 <b>Bước 1/4:</b> Tách giá trị hàng: <code>100a + b = 9 × (10a + b) = 90a + 9b</code>.',
    '🔎 <b>Bước 2/4:</b> Thu gọn hai vế còn <code>10a = 8b ⇔ 5a = 4b</code>!',
    '📐 <b>Bước 3/4:</b> Vì <code>ƯCLN(5,4) = 1</code> và <code>1 ≤ a ≤ 9</code> nên <code>a</code> là bội của 4 và <code>b</code> là bội của 5 ⇒ <code>a = 4, b = 5</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Số duy nhất thỏa mãn là <b>45</b> (<code>405 = 9 × 45</code>)!'
  ], makeModSieveVar({
    label: 'Thử số 2 chữ số ab', min: 10, max: 99, init: 25, ansVal: 45,
    draw: (svg, info, n, st) => {
      const a = Math.floor(n / 10), b = n % 10, a0b = 100 * a + b, rhs = 9 * n, ok = (a0b === rhs);
      const wL = Math.min(180, 5 * a * 4), wR = Math.min(180, 4 * b * 4);
      svg.innerHTML = `
        <text x="220" y="25" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">Cấu Tạo Thập Phân Khi Chèn Số 0 Vào Giữa: a0b = 9 × ab</text>
        <rect x="34" y="44" width="44" height="50" rx="8" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2" />
        <text x="56" y="75" text-anchor="middle" font-size="17" font-weight="900" fill="var(--fg)">${st===0?'a':a}</text>
        <rect x="84" y="44" width="44" height="50" rx="8" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,2" />
        <text x="106" y="75" text-anchor="middle" font-size="17" font-weight="900" fill="#f59e0b">0</text>
        <rect x="134" y="44" width="44" height="50" rx="8" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2" />
        <text x="156" y="75" text-anchor="middle" font-size="17" font-weight="900" fill="var(--fg)">${st===0?'b':b}</text>
        <text x="106" y="111" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">100a + b = ${st===0?'?':a0b}</text>

        <text x="214" y="74" text-anchor="middle" font-size="18" font-weight="900" fill="${ok?'#10b981':'#ef4444'}">${ok?'=':'≠'}</text>

        <rect x="248" y="44" width="158" height="54" rx="10" fill="${ok?'rgba(16,185,129,0.26)':'var(--card)'}" stroke="${ok?'#10b981':'#f59e0b'}" stroke-width="2" />
        <text x="327" y="66" text-anchor="middle" font-size="11.5" font-weight="750" fill="var(--muted)">9 × (10a + b)</text>
        <text x="327" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="var(--fg)">${st===0?'90a + 9b':`9×${n} = ${rhs}`}</text>

        <rect x="34" y="128" width="372" height="44" rx="9" fill="var(--card)" stroke="${ok?'#10b981':'var(--border)'}" stroke-width="1.5" />
        <rect x="220" y="136" width="${wR}" height="11" rx="5" fill="#f59e0b" />
        <rect x="${220 - wL}" y="136" width="${wL}" height="11" rx="5" fill="#38bdf8" />
        <line x1="220" y1="132" x2="220" y2="152" stroke="var(--fg)" stroke-width="2" />
        <text x="220" y="164" text-anchor="middle" font-size="11.3" font-weight="850" fill="var(--fg)">Đòn bẩy rút gọn: 5a = ${5*a}  |  4b = ${4*b}</text>

        <text x="220" y="196" text-anchor="middle" font-size="13.2" font-weight="900" fill="${ok ? '#10b981' : 'var(--amber)'}">
          ${st < 2 ? '100a + b = 90a + 9b  ⟺  5a = 4b' : (ok ? '★ KHỚP TUYỆT ĐỐI: 405 = 9 × 45 ⟹ Số ban đầu là 45!' : `Chênh lệch: 5a (${5*a}) ≠ 4b (${4*b})`)}
        </text>
      `;
      info.innerHTML = `<div>Số gốc: <b>${n}</b> → Chèn 0 được <b>${a0b}</b> | 9 × ${n} = <b>${rhs}</b> ${ok ? '<b style="color:var(--primary)">✓</b>' : ''}</div>`;
    }
  }));

  regVar('108-2', 'Phân Tích 60 Thành Tổng k Số Lẻ Liên Tiếp (2026 AMC 8 Câu 18)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tìm số cách viết <code>60</code> thành tổng của <code>k ≥ 2</code> số nguyên dương lẻ liên tiếp.',
    '👣 <b>Bước 1/4:</b> Tổng bằng 60 (chẵn) nên số lượng số lẻ <code>k</code> bắt buộc phải là <b>số CHẴN</b> (loại mọi <code>k</code> lẻ)!',
    '🔎 <b>Bước 2/4:</b> Thử <code>k = 2</code>: trung bình cộng <code>m = 60/2 = 30</code> (chẵn) ⇒ Cặp số lẻ <b>29 + 31 = 60</b> ✓!',
    '⚠️ <b>Bước 3/4:</b> Thử <code>k = 4</code>: trung bình cộng <code>60/4 = 15</code> (lẻ) ⇒ Bốn số quanh 15 là <code>12+14+16+18</code> toàn số CHẴN (Loại ✗)!',
    '🎯 <b>Đáp án Đề 2:</b> Thử <code>k = 6</code>: trung bình cộng <code>10</code> (chẵn) ⇒ <b>5+7+9+11+13+15 = 60</b> ✓ ⇒ Có đúng <b>2 cách</b>!'
  ], makeModSieveVar({
    label: 'Thử số lượng số hạng k', min: 2, max: 10, init: 4, ansVal: 6,
    draw: (svg, info, k, st) => {
      // Sum of k consecutive integers with step 2 centered at m = 60/k: first term = 60/k - (k - 1)
      const divOk = (60 % k === 0) && (k % 2 === 0);
      const m = 60 / k, first = Math.round(m - (k - 1));
      const valid = divOk && (m % 2 === 0) && first >= 1;
      const arr = Array.from({ length: k }, (_, i) => first + 2 * i);
      const maxVal = Math.max(18, ...arr.map(v => Math.abs(v)));
      const bw = Math.min(44, Math.floor(330 / k) - 5);
      const totW = k * (bw + 5) - 5;
      const startX = 220 - totW / 2, baseY = 156;
      const bars = arr.map((v, idx) => {
        const bh = Math.max(10, Math.min(92, (Math.max(2, Math.abs(v)) / maxVal) * 92));
        const bx = startX + idx * (bw + 5), by = v >= 0 ? baseY - bh : baseY;
        const col = valid ? '#10b981' : '#ef4444';
        return `
          <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="5"
            fill="${valid ? 'rgba(16,185,129,0.34)' : 'rgba(239,68,68,0.22)'}" stroke="${col}" stroke-width="1.6" />
          <text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="850" fill="var(--fg)">${divOk ? v : '?'}</text>
        `;
      }).join('');
      const meanY = baseY - Math.min(88, (m / maxVal) * 92);
      svg.innerHTML = `
        <text x="220" y="25" text-anchor="middle" font-size="12.8" font-weight="850" fill="var(--fg)">Biểu Đồ Bậc Thang k = ${k} Số Cách Đều 2 Đơn Vị (Tổng = 60)</text>
        <line x1="34" y1="${baseY}" x2="406" y2="${baseY}" stroke="var(--border-bright)" stroke-width="1.8" />
        ${bars}
        <line x1="38" y1="${meanY.toFixed(1)}" x2="402" y2="${meanY.toFixed(1)}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5,3" />
        <text x="42" y="${(meanY - 6).toFixed(1)}" text-anchor="start" font-size="10.8" font-weight="850" fill="#38bdf8">TB = 60/${k} = ${Number.isInteger(m)?m:m.toFixed(1)}</text>
        <text x="220" y="180" text-anchor="middle" font-size="12.2" font-weight="900" fill="${valid ? '#10b981' : '#ef4444'}">
          ${valid ? `✓ HỢP LỆ: ${arr.join(' + ')} = 60 (Toàn số lẻ dương!)` : (divOk ? `✗ LOẠI: ${arr.join(', ')} (Dãy chẵn hoặc dính số ≤ 0!)` : `✗ LOẠI: k = ${k} không chia chẵn trung bình cho số lẻ!`)}
        </text>
        <text x="220" y="201" text-anchor="middle" font-size="12.2" font-weight="850" fill="#10b981">Đúng 2 nghiệm: k = 2 (29 + 31) và k = 6 (5 + 7 + 9 + 11 + 13 + 15) ★</text>
      `;
      info.innerHTML = `<div>Thử k = 2 và k = 6 trên thanh trượt để xem cả <b>2 cách biểu diễn</b> hợp lệ!</div>`;
    }
  }));

  regVar('108-3', 'Bảng 2 × 10 Tương Tác Không Chênh Nhau 10 → Bất Biến Tổng 105 (2025 AMC 8 Câu 16)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Hàng trên <code>1..10</code>, hàng dưới <code>11..20</code>; chọn mỗi hàng 5 số sao cho không có 2 số nào cùng một cột!',
    '👣 <b>Bước 1/4:</b> Xếp 20 số vào 10 cột <code>(k, k + 10)</code> — cấm chênh 10 chính là <b>cấm chọn cả 2 ô cùng cột</b>!',
    '🔎 <b>Bước 2/4:</b> Cần chọn tổng cộng 10 số trên 10 cột ⇒ <b>Mỗi cột phải có ĐÚNG 1 ô được chọn</b>!',
    '📐 <b>Bước 3/4:</b> 5 cột chọn hàng trên đóng góp <code>k</code>; 5 cột chọn hàng dưới đóng góp <code>k + 10</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Nhấp đổi cột tùy thích: Tổng luôn cố định <code>(1+..+10) + 5×10 = 55 + 50 = <b>105</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v210-svg" viewBox="0 0 440 236" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Bấm đảo thử cách chọn 5 cột dưới:</span>
          <button id="v210-shuf" class="btn btn-primary">🎲 Đổi 5 cột ngẫu nhiên (Xem tổng!)</button>
        </div>
        <div class="readout-box readout-mono" id="v210-info"></div>
      </div>
    `;
    let botCols = new Set([2, 4, 6, 8, 10]), stage = 0;
    const svg = el.querySelector('#v210-svg');
    function render() {
      let tot = 0, grid = '';
      for (let k = 1; k <= 10; k++) {
        const isBot = botCols.has(k), x = 18 + (k - 1) * 40.5;
        tot += isBot ? (k + 10) : k;
        const showSel = stage >= 2;
        grid += `
          <rect x="${x}" y="52" width="36" height="38" rx="6" fill="${showSel && !isBot ? 'rgba(59,130,246,0.38)' : 'var(--card)'}" stroke="${showSel && !isBot ? '#3b82f6' : 'var(--border)'}" stroke-width="1.8" />
          <text x="${x+18}" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${k}</text>
          <rect x="${x}" y="102" width="36" height="38" rx="6" fill="${showSel && isBot ? 'rgba(16,185,129,0.38)' : 'var(--card)'}" stroke="${showSel && isBot ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
          <text x="${x+18}" y="126" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${k + 10}</text>
        `;
      }
      svg.innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">10 Cột Ghép Cặp (k, k + 10) — Chọn 5 Ô Hàng Trên &amp; 5 Ô Hàng Dưới</text>
        ${grid}
        <text x="220" y="182" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">
          ${stage < 2 ? 'Mỗi cột chỉ được chọn tối đa 1 số!' : `Tổng 10 số đang chọn = (1 + ··· + 10) + 5 × 10 = ${tot} BẤT BIẾN ★`}
        </text>
      `;
      el.querySelector('#v210-info').innerHTML = `<div>5 số hàng trên + 5 số hàng dưới hiện tại có tổng = <b style="color:var(--primary)">${stage<2?'?':tot}</b>!</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    el.querySelector('#v210-shuf').onclick = () => {
      stage = 4;
      const arr = [1,2,3,4,5,6,7,8,9,10].sort(() => Math.random() - 0.5).slice(0, 5);
      botCols = new Set(arr);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('108-4', '14 Cột Xu Cao 9 mm Không Có Hai Xu Bạc Nằm Chồng Nhau', [
    '🖼️ <b>Hình gốc Đề 4:</b> Xếp xu Vàng (1 mm) và Bạc (3 mm) cao <code>9 mm</code>, cấm 2 xu Bạc chạm nhau!',
    '👣 <b>Bước 1/4:</b> Nhóm 0 xu Bạc (1 cách) + Nhóm 1 xu Bạc và 6 xu Vàng (<code>C(7,1) = 7</code> cách) = 8 cách.',
    '🔎 <b>Bước 2/4:</b> Nhóm 2 xu Bạc + 3 xu Vàng: đặt 3 xu Vàng tạo 4 khe trống <code>_ V _ V _ V _</code>, chọn 2 khe có <code>C(4,2) = 6</code> cách!',
    '🚫 <b>Bước 3/4:</b> Nhóm 3 xu Bạc (<code>3+3+3 = 9</code>) bị loại hoàn toàn vì các xu Bạc chạm trực tiếp nhau!',
    '🎯 <b>Đáp án Đề 4:</b> Vẽ trọn vẹn <code>1 + 7 + 6 = <b>14 cột xu</b></code> hợp lệ (khớp <code>F(h) = F(h−1) + F(h−4)</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vcs4-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Chiều cao H = <b id="vcs4-hl" class="readout-mono">9 mm</b></span>
          <input id="vcs4-h" type="range" min="1" max="9" value="9" class="ctrl-slider" style="max-width:240px" />
        </div>
        <div class="readout-box readout-mono" id="vcs4-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vcs4-svg'), hIn = el.querySelector('#vcs4-h');
    function gen(H) {
      const res = [];
      const dfs = (rem, seq) => {
        if (rem === 0) { res.push(seq); return; }
        if (rem >= 1) dfs(rem - 1, seq.concat([1]));
        if (rem >= 3 && (!seq.length || seq[seq.length - 1] !== 3)) dfs(rem - 3, seq.concat([3]));
      };
      dfs(H, []);
      res.sort((a, b) => a.filter(x => x === 3).length - b.filter(x => x === 3).length);
      return res;
    }
    function render() {
      const H = parseInt(hIn.value, 10), all = gen(H);
      el.querySelector('#vcs4-hl').textContent = `${H} mm`;
      const shown = stage === 0 ? [] : (stage === 1 ? all.filter(s => s.filter(x => x === 3).length <= 1) : all);
      let towers = '';
      const colW = Math.min(22, Math.floor(392 / Math.max(1, shown.length)) - 4);
      const x0 = 220 - (shown.length * (colW + 4)) / 2;
      shown.forEach((st, i) => {
        let cy = 186;
        const x = x0 + i * (colW + 4);
        st.forEach(c => {
          cy -= c * 14;
          towers += window.SVG_SPRITES.coinDisc3D(x, cy, colW, c * 14 - 1.5, c === 3);
        });
      });
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Cột Xu Cao ${H} mm Không Có 2 Xu Bạc (Tím) Chạm Nhau</text>
        ${stage === 0 ? `<text x="220" y="122" text-anchor="middle" font-size="13" fill="var(--muted)">Bấm "▶ Bước tiếp theo" để dựng từng nhóm cột hợp lệ!</text>` : towers}
        <text x="220" y="218" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
          ${stage === 0 ? 'Luật mới: Giữa hai xu Bạc (3 mm) phải có ít nhất 1 xu Vàng (1 mm)' : `Đang hiển thị ${shown.length} / ${all.length} cột hợp lệ ${H===9 && stage>=2 ? '(14 cách ★)' : ''}`}
        </text>
      `;
      el.querySelector('#vcs4-info').innerHTML = `<div>Với H = <b>${H} mm</b> (cấm Bạc kề Bạc): Có đúng <b style="color:var(--primary)">${all.length} cách xếp</b>!</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; hIn.value = 9; render(); };
    hIn.oninput = () => { stage = 4; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // GRADE 7 VARIANTS: 201..206 & 207-2, 208-2, 208-4
  // ==========================================================================
  regVar('201-2', 'Bẫy Cạn Nguồn Hộp Bi [3 Vàng, 7 Đỏ, 9 Xanh, 12 Trắng] → 19 Viên', [
    '🖼️ <b>Hình gốc Đề 2:</b> Bốn cột màu có giới hạn chứa: Vàng chỉ có <b>3 viên</b>, Đỏ 7, Xanh 9, Trắng 12; vạch thắng là 6 viên cùng màu.',
    '👣 <b>Bước 1/4:</b> Kẻ đối kháng rút sạch cả <b>3 viên Vàng</b> (cột Vàng cạn sạch, không thể lên 5 viên!).',
    '🔎 <b>Bước 2/4:</b> Rút tiếp mỗi màu còn lại tối đa <code>5 viên</code>: <code>[3 Vàng, 5 Đỏ, 5 Xanh, 5 Trắng]</code>.',
    '⚠️ <b>Bước 3/4:</b> Ngưỡng kẹt xấu nhất là <code>3 + 5 + 5 + 5 = 18 viên</code> (nếu tính máy móc 4×5 + 1 = 21 là dính bẫy!).',
    '🎯 <b>Đáp án Đề 2:</b> Bốc viên thứ <b>19</b> chắc chắn đẩy Đỏ, Xanh hoặc Trắng chạm mốc 6 viên!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vp2-svg" viewBox="0 0 440 240" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <button id="vp2-p1" class="btn btn-amber">😈 Bốc xấu nhất (+1)</button>
          <button id="vp2-18" class="btn">Ngưỡng kẹt 18 viên</button>
          <button id="vp2-19" class="btn btn-primary">⚡ Viên thứ 19 (Thắng!)</button>
          <button id="vp2-rst" class="btn">↺ 0 viên</button>
        </div>
        <div class="readout-box readout-mono" id="vp2-info"></div>
      </div>
    `;
    const caps = [3, 7, 9, 12], cols = ['#eab308', '#ef4444', '#3b82f6', '#94a3b8'], nms = ['Vàng (3)', 'Đỏ (7)', 'Xanh (9)', 'Trắng (12)'];
    let cnt = [0, 0, 0, 0];
    const svg = el.querySelector('#vp2-svg');
    function render() {
      const tot = cnt.reduce((a, b) => a + b, 0), won = cnt.some(c => c >= 6);
      let bins = '';
      for (let i = 0; i < 4; i++) {
        const x = 28 + i * 100;
        bins += `
          <rect x="${x}" y="46" width="80" height="142" rx="10" fill="var(--card)" stroke="${cnt[i]>=6?'#10b981':'var(--border-bright)'}" stroke-width="2" />
          <line x1="${x+8}" y1="46" x2="${x+72}" y2="46" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
          <line x1="${x-4}" y1="68" x2="${x+84}" y2="68" stroke="#10b981" stroke-dasharray="3,3" />
          <text x="${x+40}" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">${nms[i]}</text>
        `;
        for (let k = 0; k < Math.min(6, cnt[i]); k++) {
          const mc = k % 2, mr = Math.floor(k / 2);
          bins += window.SVG_SPRITES.marble(x + 25 + mc * 30, 168 - mr * 36, 12, cols[i]);
        }
        if (i === 0 && cnt[0] === 3) bins += `<text x="${x+56}" y="132" text-anchor="middle" font-size="11" font-weight="900" fill="#ef4444">CẠN!</text>`;
      }
      svg.innerHTML = `<text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đã rút: ${tot} viên — Mục tiêu 6 viên cùng màu</text>${bins}`;
      el.querySelector('#vp2-info').innerHTML = `<div>Trạng thái: <code>[${cnt.join(', ')}]</code> (Tổng <b>${tot}</b> viên) ${won ? '<b style="color:var(--primary)">★ CHẠM 6 VIÊN TẠI LƯỢT 19!</b>' : ''}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      cnt = [[0,0,0,0], [3,0,0,0], [3,3,3,3], [3,5,5,5], [3,6,5,5]][st];
      render();
    };
    el.querySelector('#vp2-p1').onclick = () => {
      if (cnt.some(c => c >= 6)) cnt = [0,0,0,0];
      if (cnt[0] < 3) cnt[0]++;
      else { let bi = 1; for (let i = 2; i < 4; i++) if (cnt[i] < cnt[bi]) bi = i; cnt[bi]++; }
      render();
    };
    el.querySelector('#vp2-18').onclick = () => window.VIZ_ACTIVE_SET_STAGE(3);
    el.querySelector('#vp2-19').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    el.querySelector('#vp2-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(0);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('201-3', '25 Cặp Chuồng Có Tổng Bằng 51 Từ Thẻ 1..50 → Thẻ Thứ 26', [
    '🖼️ <b>Hình gốc Đề 3:</b> 50 tấm thẻ từ 1..50 xếp thành 25 cặp chuồng đối xứng <code>{1,50}, {2,49}, ..., {25,26}</code>.',
    '👣 <b>Bước 1/4:</b> Kịch bản xấu nhất: rút 10 thẻ đầu mỗi chuồng chỉ dính đúng 1 nửa bên trên.',
    '🔎 <b>Bước 2/4:</b> Tới 25 thẻ (ví dụ rút sạch <code>1..25</code>): toàn bộ 25 chuồng đều mới có 1 thẻ, chưa có cặp nào tổng 51!',
    '📐 <b>Bước 3/4:</b> Không còn bất kỳ chuồng trống nào nữa!',
    '🎯 <b>Đáp án Đề 3:</b> Rút thẻ thứ <b>26</b> bắt buộc ghép đôi với 1 thẻ sẵn có tạo tổng <code>51</code>!'
  ], makeModSieveVar({
    label: 'Số thẻ đã rút xấu nhất', min: 0, max: 26, init: 0, ansVal: 26,
    draw: (svg, info, k) => {
      let cells = '';
      for (let i = 0; i < 25; i++) {
        const col = i % 5, row = Math.floor(i / 5), x = 26 + col * 79, y = 44 + row * 36;
        const has1 = i < k, has2 = (k === 26 && i === 0);
        cells += `
          <rect x="${x}" y="${y}" width="72" height="30" rx="6" fill="${has2 ? 'rgba(16,185,129,0.38)' : (has1 ? 'rgba(245,158,11,0.22)' : 'var(--card)')}" stroke="${has2 ? '#10b981' : (has1 ? '#f59e0b' : 'var(--border)')}" stroke-width="1.6" />
          <text x="${x+36}" y="${y+20}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">{${i+1}, ${50-i}}</text>
        `;
      }
      svg.innerHTML = `<text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">25 Chuồng Tổng 51 — Đã Rút ${k} Thẻ ${k===26?'(CHẮC CHẮN TRÙNG CẶP ★)':''}</text>${cells}`;
      info.innerHTML = `<div>Đã rút <b>${k}</b> thẻ: ${k < 26 ? 'Kẻ đối kháng vẫn rải mỗi chuồng tối đa 1 thẻ!' : '<b style="color:var(--primary)">★ Thẻ thứ 26 bắt buộc tạo 1 cặp có tổng bằng 51!</b>'}</div>`;
    }
  }));

  regVar('201-4', 'Bảng Hình Chữ Nhật 6×8 Chia 4 Chuồng 3×4 Đường Chéo 5 cm → 5 Điểm', [
    '🖼️ <b>Hình gốc Đề 4:</b> Bảng chữ nhật <code>6 cm × 8 cm</code> — hãy nhấp chuột chấm thử các điểm lên bảng!',
    '👣 <b>Bước 1/4:</b> Đặt 4 điểm ở 4 góc ngoài: khoảng cách nhỏ nhất là <code>6 cm &gt; 5 cm</code> (4 điểm chưa đủ!).',
    '🔎 <b>Bước 2/4:</b> Kẻ hai đường trung bình chia bảng thành <b>4 chuồng chữ nhật nhỏ 3 × 4 cm</b>!',
    '📐 <b>Bước 3/4:</b> Trong mỗi ô <code>3 × 4</code>, đường chéo dài đúng <code>√(3² + 4²) = 5.00 cm</code> (khoảng cách cực đại trong 1 ô).',
    '🎯 <b>Đáp án Đề 4:</b> Chấm điểm thứ <b>5</b> chắc chắn có 2 điểm chung một ô <code>3 × 4</code> ⇒ Khoảng cách <code>≤ 5 cm</code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vpg-svg" viewBox="0 0 440 246" class="viz-svg" style="cursor:crosshair"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Nhấp lên hình chữ nhật để tự chấm điểm!</span>
          <button id="vpg-rst" class="btn">↺ Đặt lại 4 góc</button>
        </div>
        <div class="readout-box readout-mono" id="vpg-info"></div>
      </div>
    `;
    let pts = [], showGrid = false;
    const svg = el.querySelector('#vpg-svg');
    const ox = 80, oy = 32, sc = 35; // 8*35 = 280 wide, 6*35 = 210? Make sc=30 -> 240x180
    const S = 30;
    function render() {
      let minD = 999, pair = null;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < minD) { minD = d; pair = [pts[i], pts[j]]; }
        }
      }
      svg.innerHTML = `
        <rect x="100" y="26" width="${8*S}" height="${6*S}" fill="var(--card)" stroke="var(--fg)" stroke-width="2.2" />
        ${showGrid ? `
          <line x1="${100 + 4*S}" y1="26" x2="${100 + 4*S}" y2="${26 + 6*S}" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,3" />
          <line x1="100" y1="${26 + 3*S}" x2="${100 + 8*S}" y2="${26 + 3*S}" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,3" />
          <line x1="100" y1="26" x2="${100 + 4*S}" y2="${26 + 3*S}" stroke="#f59e0b" stroke-dasharray="3,3" />
          <text x="${100 + 2*S}" y="${26 + 1.4*S}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">Chéo 3-4-5 = 5cm</text>
        ` : ''}
        ${pair && minD <= 5.001 ? `<line x1="${100 + pair[0].x*S}" y1="${26 + pair[0].y*S}" x2="${100 + pair[1].x*S}" y2="${26 + pair[1].y*S}" stroke="#10b981" stroke-width="3" />` : ''}
        ${pts.map((p, i) => `<circle cx="${100 + p.x*S}" cy="${26 + p.y*S}" r="6" fill="${minD<=5.001 && pair && (pair[0]===p||pair[1]===p) ? '#10b981' : '#ef4444'}" stroke="#fff" stroke-width="1.5" />`).join('')}
        <text x="220" y="230" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Số điểm trên bảng 8 × 6 cm: ${pts.length} điểm</text>
      `;
      el.querySelector('#vpg-info').innerHTML = pts.length < 2
        ? `<div>Nhấp chuột vào bên trong hình chữ nhật <code>8 × 6 cm</code> để thử đặt các điểm cách xa nhau hơn 5 cm!</div>`
        : `<div>Khoảng cách gần nhất giữa 2 điểm = <b style="color:${minD<=5.001?'var(--primary)':'var(--amber)'}">${minD.toFixed(2)} cm</b> ${minD<=5.001 ? '✓ (≤ 5.00 cm — Dirichlet kích hoạt!)' : '(Vẫn > 5 cm)'}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      showGrid = st >= 2;
      if (st === 0) pts = [];
      else if (st <= 3) pts = [{x:0,y:0},{x:8,y:0},{x:0,y:6},{x:8,y:6}];
      else pts = [{x:0,y:0},{x:8,y:0},{x:0,y:6},{x:8,y:6},{x:3.2,y:2.4}];
      render();
    };
    svg.onclick = (e) => {
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const ctm = svg.getScreenCTM(); if (!ctm) return;
      const loc = pt.matrixTransform(ctm.inverse());
      const mx = Math.max(0, Math.min(8, (loc.x - 100) / S));
      const my = Math.max(0, Math.min(6, (loc.y - 26) / S));
      showGrid = true;
      if (pts.length >= 8) pts = [];
      pts.push({ x: mx, y: my });
      render();
    };
    el.querySelector('#vpg-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(2);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 202-2, 202-3, 202-4: GRID PATHS VARIANTS (CHECKPOINT, DIAMOND, CATALAN)
  // ==========================================================================
  regVar('202-2', 'Bản Đồ 6×4 Bắt Buộc Ghé Tiệm Sách M(2,2) & Tránh Y(4,3) → 36 Lộ Trình', [
    '🖼️ <b>Hình gốc Đề 2:</b> Lưới <code>6 × 4</code> từ A(0,0) tới B(6,4), đánh dấu ngôi sao <b>M(2,2)</b> bắt buộc qua và rào đỏ <b>Y(4,3)</b>.',
    '👣 <b>Bước 1/4:</b> Mọi lộ trình không đi qua <code>M(2,2)</code> (tức các nút có <code>x&gt;2, y&lt;2</code> hoặc <code>x&lt;2, y&gt;2</code>) đều bị gán bằng <b>0</b>!',
    '🔎 <b>Bước 2/4:</b> Chặng 1 từ <code>A(0,0) → M(2,2)</code> có đúng <code>C(4, 2) = 6</code> cách!',
    '📐 <b>Bước 3/4:</b> Chặng 2 từ <code>M(2,2) → B(6,4)</code> tránh <code>Y(4,3)</code>: <code>C(6,2) − C(3,1)×C(3,1) = 15 − 9 = 6</code> cách!',
    '🎯 <b>Đáp án Đề 2:</b> Quy tắc nhân tại trạm M: <code>6 × 6 = <b>36 lộ trình</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vg2-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Bước sóng cộng dồn: <b id="vg2-wl" class="readout-mono">0 / 10</b></span>
          <input id="vg2-w" type="range" min="0" max="10" value="0" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="readout-box readout-mono" id="vg2-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vg2-svg'), wIn = el.querySelector('#vg2-w');
    function render() {
      const wave = parseInt(wIn.value, 10);
      el.querySelector('#vg2-wl').textContent = `${wave} / 10`;
      const dp = Array.from({ length: 7 }, () => new Array(5).fill(0));
      dp[0][0] = 1;
      for (let s = 1; s <= 10; s++) {
        for (let x = 0; x <= 6; x++) {
          const y = s - x;
          if (y < 0 || y > 4) continue;
          if (x === 4 && y === 3) { dp[x][y] = 0; continue; }
          if ((x > 2 && y < 2) || (x < 2 && y > 2)) { dp[x][y] = 0; continue; }
          dp[x][y] = (x > 0 ? dp[x-1][y] : 0) + (y > 0 ? dp[x][y-1] : 0);
        }
      }
      const gx = (x) => 48 + x * 57, gy = (y) => 214 - y * 45;
      let h = '';
      for (let x = 0; x <= 6; x++) for (let y = 0; y <= 4; y++) {
        if (x < 6) h += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x+1)}" y2="${gy(y)}" stroke="var(--border)" stroke-width="1.8" />`;
        if (y < 4) h += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x)}" y2="${gy(y+1)}" stroke="var(--border)" stroke-width="1.8" />`;
      }
      for (let x = 0; x <= 6; x++) for (let y = 0; y <= 4; y++) {
        const isM = (x === 2 && y === 2), isY = (x === 4 && y === 3), vis = wave > 0 && (x + y <= wave);
        const pruned = (x > 2 && y < 2) || (x < 2 && y > 2);
        let fill = isY ? 'rgba(239,68,68,0.28)' : (isM ? 'rgba(245,158,11,0.38)' : (vis && !pruned ? 'rgba(16,185,129,0.26)' : 'var(--card)'));
        let stroke = isY ? '#ef4444' : (isM ? '#f59e0b' : (vis && !pruned ? '#10b981' : 'var(--border)'));
        const txt = isY ? '✕' : (wave === 0 ? (isM ? 'M★' : (x===0&&y===0?'A':(x===6&&y===4?'B':''))) : (vis ? dp[x][y] : ''));
        const icon = isY ? window.SVG_SPRITES.trafficCone(0, -1, 0.85) : (isM && wave === 0 ? window.SVG_SPRITES.bookShop(0, -1, 0.86) : `<text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${txt}</text>`);
        const shopTag = isM && wave > 0 ? window.SVG_SPRITES.bookShop(0, -24, 0.62) : '';
        h += `<g transform="translate(${gx(x)},${gy(y)})"><circle r="14.5" fill="var(--card)"/><circle r="14.5" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${icon}${shopTag}</g>`;
      }
      svg.innerHTML = h;
      el.querySelector('#vg2-info').innerHTML = `<div>${wave === 0 ? 'Bắt buộc hội tụ qua nút vàng M(2,2) rồi tỏa đi vòng tránh nút đỏ Y(4,3).' : `Tại M(2,2) có <b>6</b> đường; nhân với <b>6</b> đường từ M→B = <b style="color:var(--primary)">36 lộ trình ★</b>!`}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { wIn.value = [0, 2, 4, 7, 10][st]; render(); };
    wIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('202-3', 'Lưới Hình Thoi 5×5 & Cặp Đường Đi Đối Xứng Gương (2025 AMC 8 Câu 25)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Lưới hình thoi <code>5 × 5</code> (diện tích 25 ô đơn vị), có <code>C(10,5) = 252</code> lộ trình từ đáy lên đỉnh.',
    '👣 <b>Bước 1/4:</b> Vẽ một lộ trình mẫu <code>P</code> (màu xanh lá) — diện tích bên phải của <code>P</code> gồm các ô được tô xanh.',
    '🔎 <b>Bước 2/4:</b> Vẽ lộ trình đối xứng gương <code>P\'</code> (màu cam) qua trục đứng — diện tích bên phải <code>P\'</code> bằng đúng phần bên trái của <code>P</code>!',
    '📐 <b>Bước 3/4:</b> Cộng hai lộ trình đối xứng luôn phủ khít hình thoi: <code>Area(P) + Area(P\') = 25</code> cho MỌI cặp!',
    '🎯 <b>Đáp án Đề 3:</b> Ghép 252 đường thành 126 cặp × 25 = <b>3150</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vdm-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thử các cặp đường đối xứng khác nhau:</span>
          <button id="vdm-rand" class="btn btn-primary">🎲 Đổi cặp đường đối xứng (P, P')</button>
        </div>
        <div class="readout-box readout-mono" id="vdm-info"></div>
      </div>
    `;
    let moves = [1, 1, 0, 1, 0, 0, 1, 0, 1, 0], stage = 0; // 1=NE, 0=NW
    const svg = el.querySelector('#vdm-svg');
    function render() {
      // Map (u, v) in [0..5]x[0..5] to diamond SVG: bottom (0,0) at (220, 218), NE (+dx, -dy), NW (-dx, -dy)
      const dx = 20, dy = 18.5;
      const pt = (u, v) => ({ x: 220 + (u - v) * dx, y: 214 - (u + v) * dy });
      let grid = '';
      for (let i = 0; i <= 5; i++) {
        const a1 = pt(i, 0), a2 = pt(i, 5), b1 = pt(0, i), b2 = pt(5, i);
        grid += `<line x1="${a1.x}" y1="${a1.y}" x2="${a2.x}" y2="${a2.y}" stroke="var(--border)" /><line x1="${b1.x}" y1="${b1.y}" x2="${b2.x}" y2="${b2.y}" stroke="var(--border)" />`;
      }
      let u = 0, v = 0, areaP = 0;
      const pPts = [pt(0,0)], mPts = [pt(0,0)];
      let mu = 0, mv = 0;
      moves.forEach(m => {
        if (m === 1) u++; else { areaP += (5 - u); v++; }
        pPts.push(pt(u, v));
        if (m === 0) mu++; else mv++;
        mPts.push(pt(mu, mv));
      });
      const areaM = 25 - areaP;
      svg.innerHTML = `
        <text x="220" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Lưới Hình Thoi 5 × 5 — Cặp Đường Đối Xứng P (Xanh) &amp; P' (Cam)</text>
        ${grid}
        ${stage >= 1 ? `<polyline points="${pPts.map(q=>`${q.x},${q.y}`).join(' ')}" fill="none" stroke="#10b981" stroke-width="3.5" />` : ''}
        ${stage >= 2 ? `<polyline points="${mPts.map(q=>`${q.x},${q.y}`).join(' ')}" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5,3" />` : ''}
        <text x="220" y="236" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">
          ${stage === 0 ? 'Tổng số đường = C(10, 5) = 252 đường' : `Diện tích phải(P) = ${areaP}  |  Diện tích phải(P') = ${stage>=2?areaM:'?'}  ${stage>=3?`⟹ Tổng cặp = ${areaP}+${areaM} = 25 ★`:''}`}
        </text>
      `;
      el.querySelector('#vdm-info').innerHTML = `<div>${stage < 3 ? 'Bấm <b>▶ Bước tiếp theo</b> để thấy tổng diện tích mỗi cặp đối xứng luôn bằng 25!' : `<b>126 cặp × 25 = <span style="color:var(--primary)">3150</span></b> (Thử bấm đổi cặp ngẫu nhiên: ${areaP} + ${areaM} luôn = 25!)`}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    el.querySelector('#vdm-rand').onclick = () => {
      stage = 4;
      const arr = [1,1,1,1,1,0,0,0,0,0].sort(() => Math.random() - 0.5);
      moves = arr; render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('202-4', 'Tam Giác Lưới Catalan y ≤ x — Lộ Trình Không Vượt Đường Chéo → 42', [
    '🖼️ <b>Hình gốc Đề 4:</b> Lưới <code>5 × 5</code> từ (0,0) tới (5,5); vùng <code>y &gt; x</code> phía trên đường chéo bị ngập nước (đỏ)!',
    '👣 <b>Bước 1/4:</b> Khởi động cộng dồn từ (0,0)=1: tại (1,1) nhận <code>C₁ = 1</code>, tại (2,2) nhận <code>C₂ = 2</code>.',
    '🔎 <b>Bước 2/4:</b> Tới (3,3) nhận số Catalan <code>C₃ = 5</code> (không được cộng từ ô ngập nước bên trái đường chéo!).',
    '📐 <b>Bước 3/4:</b> Tới (4,4) nhận <code>C₄ = 14</code> lộ trình hợp lệ.',
    '🎯 <b>Đáp án Đề 4:</b> Chạm đích B(5,5) với đúng <b>C₅ = 42 lộ trình</b> (<code>C(10,5) / 6 = 42</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vcat-svg" viewBox="0 0 440 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Bước sóng chéo: <b id="vcat-wl" class="readout-mono">0 / 10</b></span>
          <input id="vcat-w" type="range" min="0" max="10" value="0" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="readout-box readout-mono" id="vcat-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vcat-svg'), wIn = el.querySelector('#vcat-w');
    function render() {
      const wave = parseInt(wIn.value, 10);
      el.querySelector('#vcat-wl').textContent = `${wave} / 10`;
      const dp = Array.from({ length: 6 }, () => new Array(6).fill(0));
      dp[0][0] = 1;
      for (let x = 0; x <= 5; x++) for (let y = 0; y <= x; y++) {
        if (x === 0 && y === 0) continue;
        dp[x][y] = (x > 0 && y <= x - 1 ? dp[x-1][y] : 0) + (y > 0 ? dp[x][y-1] : 0);
      }
      const gx = (x) => 85 + x * 54, gy = (y) => 222 - y * 39;
      let h = `<line x1="${gx(0)}" y1="${gy(0)}" x2="${gx(5)}" y2="${gy(5)}" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,3" />`;
      for (let x = 0; x <= 5; x++) for (let y = 0; y <= 5; y++) {
        if (x < 5 && y <= x) h += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x+1)}" y2="${gy(y)}" stroke="var(--border)" stroke-width="1.8" />`;
        if (y < x) h += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x)}" y2="${gy(y+1)}" stroke="var(--border)" stroke-width="1.8" />`;
      }
      for (let x = 0; x <= 5; x++) for (let y = 0; y <= 5; y++) {
        const bad = y > x, vis = !bad && wave > 0 && (x + y <= wave), onDiag = (x === y);
        const fill = bad ? 'rgba(239,68,68,0.14)' : (vis ? (onDiag ? 'rgba(245,158,11,0.36)' : 'rgba(16,185,129,0.26)') : 'var(--card)');
        const stroke = bad ? '#ef4444' : (vis ? (onDiag ? '#f59e0b' : '#10b981') : 'var(--border)');
        const txt = bad ? '✕' : (wave === 0 ? (x===0&&y===0?'A':(x===5&&y===5?'B':'')) : (vis ? dp[x][y] : ''));
        h += `<g transform="translate(${gx(x)},${gy(y)})"><circle r="13.5" fill="var(--card)"/><circle r="13.5" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="${bad?'#ef4444':'var(--fg)'}">${txt}</text></g>`;
      }
      svg.innerHTML = h;
      el.querySelector('#vcat-info').innerHTML = `<div>Dãy số Catalan trên đường chéo vàng (k, k): <code>1, 1, 2, 5, 14, <b style="color:var(--primary)">42 ★</b></code></div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { wIn.value = [0, 4, 6, 8, 10][st]; render(); };
    wIn.oninput = render;
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 203-2, 203-3, 203-4: HARMONIC SPEED, LEVER & DILUTION ENGINE
  // ==========================================================================
  regVar('203-2', 'Đua Đối Chứng Lên Đèo 15 km/h – Xuống Đèo 30 km/h Với Xe Đều 20 km/h', [
    '🖼️ <b>Hình gốc Đề 2:</b> Giả sử đèo dài 30 km (khứ hồi 60 km); Xe Thật leo 15 km/h rồi đổ dốc 30 km/h.',
    '👣 <b>Bước 1/4:</b> Chặng leo đèo 30 km ở 15 km/h ngốn mất <b>2.0 giờ</b>!',
    '🔎 <b>Bước 2/4:</b> Chặng đổ dốc 30 km ở 30 km/h chỉ tốn <b>1.0 giờ</b> (thời gian đi chậm dài gấp đôi đi nhanh!).',
    '📐 <b>Bước 3/4:</b> Tổng thời gian đi 60 km là <code>2 + 1 = 3 giờ</code> (xe ảo chạy đều 22.5 km/h đã về đích sớm từ 2.67h!).',
    '🎯 <b>Đáp án Đề 2:</b> Vận tốc trung bình điều hòa = <code>60 ÷ 3 = <b>20 km/h</b></code>!'
  ], makeMotionVar({
    draw: (svg, tl, info, p) => {
      const t = p * 3.0;
      const posReal = t <= 2 ? (15 * t) : (30 - 30 * (t - 2));
      const distReal = t <= 2 ? (15 * t) : (30 + 30 * (t - 2));
      const dist20 = 20 * t;
      tl.textContent = `t = ${t.toFixed(2)} / 3.00 giờ`;
      const S = window.SVG_SPRITES;
      const bx = 50 + (distReal / 60) * 340, by = 142 - (posReal / 30) * 86;
      const slopeTilt = t <= 2 ? -27 : 27;
      const mov = p > 0.005 && p < 0.995;
      svg.innerHTML = `
        <text x="220" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Chọn Đèo Mẫu D = 30 km (Khứ Hồi = 60 km)</text>
        ${S.clouds([[86, 46, 0.56], [354, 48, 0.54]])}
        <!-- Layered Scenic Alpine Mountain, Pine Trees & Snow Peak -->
        <polygon points="24,146 112,86 196,146" fill="url(#sg-mountain)" />
        <polygon points="244,146 334,88 416,146" fill="url(#sg-mountain)" />
        <polygon points="50,145 220,54 390,145" fill="rgba(100,116,139,0.22)" stroke="#64748b" stroke-width="3" stroke-linejoin="round" />
        <polygon points="184,73 220,54 256,73 242,78 228,70 214,79 198,71" fill="rgba(248,250,252,0.78)" />
        <!-- Mini Pine Trees at Mountain Foot -->
        <polygon points="62,144 68,128 74,144" fill="#059669" fill-opacity="0.72" />
        <polygon points="75,144 80,132 85,144" fill="#10b981" fill-opacity="0.65" />
        <polygon points="356,144 362,129 368,144" fill="#059669" fill-opacity="0.72" />
        <polygon points="369,144 374,133 379,144" fill="#10b981" fill-opacity="0.65" />
        ${S.bicycle(bx, by - 5, { scale: 0.88, dir: 1, color: '#10b981', tiltDeg: slopeTilt, moving: mov })}
        <text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">Đỉnh đèo 30 km (t = 2.0h)</text>
        ${S.asphaltRoad(42, 184, 398, 20)}
        <rect x="50" y="177" width="${((dist20/60)*340).toFixed(1)}" height="14" rx="4" fill="rgba(59,130,246,0.34)" />
        ${S.car(50 + (dist20 / 60) * 340, 181, { scale: 0.74, dir: 1, color: '#3b82f6', moving: mov })}
        <text x="220" y="218" text-anchor="middle" font-size="12.6" font-weight="900" fill="#10b981">Xe đạp đèo (15 &amp; 30): ${distReal.toFixed(1)} km  |  Ô tô đều 20 km/h: ${dist20.toFixed(1)} km ${p>=0.99?'★':''}</text>
      `;
      info.innerHTML = `<div>Trung bình điều hòa: <code>2×15×30 / (15+30) = <b style="color:var(--primary)">20 km/h</b></code> (Lên đèo mất 2/3 tổng thời gian!).</div>`;
    }
  }));

  regVar('203-3', 'Đòn Bẩy Điểm Thi Thử AMC 8: 18 HS (19đ) Cân Với n_B HS (24đ) Tại 21đ → 12', [
    '🖼️ <b>Hình gốc Đề 3:</b> Bên trái có 18 học sinh Phòng A (19 điểm), điểm tựa đặt tại trung bình chung 21 điểm.',
    '👣 <b>Bước 1/4:</b> Đo cánh tay đòn: Trái dài <code>21 − 19 = 2</code>; Phải dài <code>24 − 21 = 3</code>.',
    '🔎 <b>Bước 2/4:</b> Mô-men bên trái cố định bằng <code>18 × 2 = 36</code>.',
    '⚖️ <b>Bước 3/4:</b> Điều chỉnh sĩ số Phòng B sao cho mô-men phải <code>n_B × 3 = 36</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Đòn bẩy nằm ngang khi <code>n_B = 36 ÷ 3 = <b>12 học sinh</b></code>!'
  ], makeModSieveVar({
    label: 'Thử sĩ số Phòng B', min: 4, max: 24, init: 8, ansVal: 12,
    draw: (svg, info, nB, st) => {
      const avg = (18 * 19 + nB * 24) / (18 + nB), ok = (nB === 12);
      const deg = Math.max(-14, Math.min(14, (nB * 3 - 36) * 0.4));
      svg.innerHTML = `
        <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đòn Bẩy Điểm Trung Bình (Điểm Tựa = 21.0)</text>
        <polygon points="205,152 188,188 222,188" fill="${ok ? '#10b981' : '#f59e0b'}" />
        <g transform="rotate(${deg.toFixed(1)}, 205, 152)">
          <line x1="75" y1="152" x2="365" y2="152" stroke="var(--fg)" stroke-width="5" />
          <rect x="75" y="102" width="66" height="46" rx="6" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" stroke-width="2" />
          <text x="108" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">18 HS (19đ)</text>
          <rect x="305" y="102" width="66" height="46" rx="6" fill="rgba(16,185,129,0.3)" stroke="#10b981" stroke-width="2" />
          <text x="338" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${st===0?'?':nB} HS (24đ)</text>
        </g>
        <text x="220" y="218" text-anchor="middle" font-size="13" font-weight="900" fill="${ok ? '#10b981' : 'var(--amber)'}">
          Điểm TB hiện tại = ${avg.toFixed(2)} ${ok ? '(Cân bằng 18×2 = 12×3 = 36 ⟹ 12 học sinh ★)' : ''}
        </text>
      `;
      info.innerHTML = `<div>Mô-men Trái: <b>36</b> | Mô-men Phải: <code>${nB} × 3 = <b>${nB * 3}</b></code></div>`;
    }
  }));

  regVar('203-4', 'Mô Phỏng Bình 400 ml Qua 2 Chặng Rút – Pha Liên Tiếp: 20% → 15% → 20%', [
    '🖼️ <b>Hình gốc Đề 4:</b> Bình 400 ml dung dịch muối 20% (chứa đúng <code>80 g</code> muối hòa tan).',
    '👣 <b>Bước 1/4:</b> Múc đổ đi 100 ml (mất 1/4 lượng muối, còn <code>60 g</code> muối trong 300 ml).',
    '🔎 <b>Bước 2/4:</b> Rót bù 100 ml nước 0% ⇒ Bình đầy 400 ml với <code>60 g</code> muối, nồng độ giảm còn <b>15%</b>!',
    '📐 <b>Bước 3/4:</b> Lại múc đổ đi 100 ml hỗn hợp 15% (còn <code>300 ml × 15% = 45 g</code> muối).',
    '🎯 <b>Đáp án Đề 4:</b> Rót bù 100 ml dung dịch 35% (+35 g muối) ⇒ Tổng muối <code>45 + 35 = 80 g</code> trên 400 ml = <b>20%</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vmx-svg" viewBox="0 0 490 242" class="viz-svg"></svg></div>
      <div class="viz-controls"><div class="readout-box readout-mono" id="vmx-info"></div></div>
    `;
    const states = [
      { vol: 400, salt: 80, conc: '20%',   tag: 'BAN ĐẦU',      delta: 'Khởi điểm: 400 ml × 20% = 80 g muối', pour: null,      col: '#3b82f6', desc: 'Ban đầu: 400 ml dung dịch 20% (80 g muối nguyên chất)' },
      { vol: 300, salt: 60, conc: '20%',   tag: 'LẦN 1a (RÚT)', delta: 'Đổ bớt 100 ml → Còn 3/4 × 80 = 60 g', pour: null,      col: '#38bdf8', desc: 'Lần 1a: Đổ bớt 100 ml → Còn 300 ml (60 g muối, giữ 20%)' },
      { vol: 400, salt: 60, conc: '15%',   tag: 'LẦN 1b (PHA)', delta: 'Rót +100 ml nước (0%) → 60/400 = 15%', pour: '#38bdf8', col: '#0ea5e9', desc: 'Lần 1b: Pha thêm 100 ml nước 0% → 400 ml nồng độ 15%' },
      { vol: 300, salt: 45, conc: '15%',   tag: 'LẦN 2a (RÚT)', delta: 'Đổ bớt 100 ml → Còn 3/4 × 60 = 45 g', pour: null,      col: '#f59e0b', desc: 'Lần 2a: Đổ bớt 100 ml loại 15% → Còn 300 ml (45 g muối)' },
      { vol: 400, salt: 80, conc: '20% ★', tag: 'LẦN 2b (CHỐT)',delta: 'Rót +100 ml 35% (+35 g) → 45+35 = 80 g!', pour: '#10b981', col: '#10b981', desc: 'Lần 2b: Thêm 100 ml loại 35% (+35 g) → 80 g / 400 ml = 20% ★' }
    ];
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const s = states[st];
      const saltBarW = Math.round((s.salt / 100) * 196);
      el.querySelector('#vmx-svg').innerHTML = `
        <text x="245" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">Bình Thí Nghiệm 400 ml — Bảo Toàn Lượng Chất Tan (Muối)</text>
        ${window.SVG_SPRITES.beaker(36, 48, 138, 146, s.vol / 425, { color: s.col, fillOpacity: 0.30, subRatio: s.salt / 115, subColor: '#10b981', pourColor: s.pour })}
        <text x="105" y="114" text-anchor="middle" font-size="18.5" font-weight="900" fill="var(--fg)">${s.conc}</text>
        <text x="105" y="137" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">${s.salt} g / ${s.vol} ml</text>

        <rect x="200" y="48" width="268" height="146" rx="11" fill="var(--card)" stroke="${st === 4 ? '#10b981' : 'var(--border-bright)'}" stroke-width="${st === 4 ? 2.2 : 1.4}" class="${st === 4 ? 'fx-target-pulse' : ''}" />
        <rect x="214" y="60" width="96" height="22" rx="6" fill="${st === 4 ? 'rgba(16,185,129,0.22)' : 'rgba(56,189,248,0.18)'}" stroke="${st === 4 ? '#10b981' : '#38bdf8'}" stroke-width="1.1" />
        <text x="262" y="75" text-anchor="middle" font-size="10.8" font-weight="900" fill="${st === 4 ? '#10b981' : '#38bdf8'}">${s.tag}</text>
        <text x="454" y="75" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--muted)">Bước ${st}/4</text>

        <text x="214" y="103" font-size="11.1" font-weight="800" fill="var(--fg)">${s.delta}</text>
        <text x="214" y="126" font-size="11.2" font-weight="750" fill="var(--muted)">Thanh đo lượng muối nguyên chất (g):</text>
        <rect x="214" y="134" width="240" height="14" rx="7" fill="rgba(148,163,184,0.16)" stroke="var(--border)" />
        <rect x="214" y="134" width="${saltBarW}" height="14" rx="7" fill="${st === 4 ? '#10b981' : '#38bdf8'}" />
        <text x="450" y="145" text-anchor="end" font-size="10.5" font-weight="900" fill="var(--fg)">${s.salt} g</text>

        <text x="214" y="176" font-size="12.6" font-weight="900" fill="${st === 4 ? '#10b981' : '#fbbf24'}">Nồng độ = ${s.salt} ÷ ${s.vol} × 100% = ${s.conc}</text>
        <text x="245" y="222" text-anchor="middle" font-size="12.2" font-weight="850" fill="#10b981">${s.desc}</text>
      `;
      el.querySelector('#vmx-info').innerHTML = `<div>${s.desc}</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 204-2, 204-3, 204-4: 3D SPATIAL VARIANTS
  // ==========================================================================
  regVar('204-2', 'Trải Phẳng Mặt Trụ Tròn Cao 7 m, Chu Vi 12 m Quấn 2 Vòng → 24 × 7 → 25 m', [
    '🖼️ <b>Hình 3D Đề 2:</b> Cột trụ tròn cao <code>7 m</code>, chu vi đáy <code>12 m</code>; dây đèn LED quấn xoắn ốc đúng <b>2 vòng</b> từ A lên B.',
    '👣 <b>Bước 1/4:</b> Cắt dọc thân cột theo đường sinh AB để chuẩn bị trải mặt cong ra mặt phẳng.',
    '🔎 <b>Bước 2/4:</b> Vì dây quấn <b>2 vòng</b> nên ta trải nối tiếp <b>2 tờ hình chữ nhật 12 × 7</b> thành một hình chữ nhật lớn <code>24 m × 7 m</code>!',
    '📐 <b>Bước 3/4:</b> Hai đoạn dây chéo ở vòng 1 và vòng 2 nối thẳng tắp thành 1 đường chéo duy nhất!',
    '🎯 <b>Đáp án Đề 2:</b> Theo bộ ba Pythagore <code>7 – 24 – 25</code>: Độ dài dây ngắn nhất = <code>√(24² + 7²) = <b>25 m</b></code>!'
  ], makeAreaVar({
    label: 'Độ trải phẳng 2 vòng mặt trụ', min: 0, max: 100, init: 0, btnVal: 100, btnText: '▶ Trải phẳng 100% (24 × 7)', stageVals: [0, 30, 75, 100, 100],
    draw: (svg, vl, info, uPct) => {
      vl.textContent = `${uPct}%`;
      const u = uPct / 100;
      const cylW = 74, flatW = 292, curW = cylW * (1 - u) + flatW * u, ox = 220 - curW / 2;
      const capRy = Math.max(0, (1 - u) * 11);
      svg.innerHTML = `
        <text x="220" y="25" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Biến Đổi Mặt Trụ Quấn 2 Vòng Thành Hình Chữ Nhật (2 × 12) × 7</text>
        <rect x="${ox.toFixed(1)}" y="56" width="${curW.toFixed(1)}" height="120" rx="${((1-u)*10).toFixed(1)}" fill="url(#sg-water)" fill-opacity="0.42" stroke="#38bdf8" stroke-width="2.2" />
        ${capRy > 1.2 ? `
          <ellipse cx="220" cy="56" rx="${(curW/2).toFixed(1)}" ry="${capRy.toFixed(1)}" fill="rgba(186,230,253,0.34)" stroke="#7dd3fc" stroke-width="1.6" />
          <ellipse cx="220" cy="176" rx="${(curW/2).toFixed(1)}" ry="${capRy.toFixed(1)}" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4,3" />
        ` : ''}
        <line x1="220" y1="56" x2="220" y2="176" stroke="#7dd3fc" stroke-width="1.5" stroke-dasharray="5,4" />
        ${u > 0.6 ? `
          <line x1="${ox.toFixed(1)}" y1="176" x2="${(ox+curW).toFixed(1)}" y2="56" stroke="#10b981" stroke-width="4" stroke-linecap="round" />
          <line x1="${ox.toFixed(1)}" y1="176" x2="${(ox+curW).toFixed(1)}" y2="56" stroke="#a7f3d0" stroke-width="1.8" class="fx-laser-beam" />
          <circle cx="${ox.toFixed(1)}" cy="176" r="4.8" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4" />
          <circle cx="${(ox+curW).toFixed(1)}" cy="56" r="4.8" fill="#10b981" stroke="#ffffff" stroke-width="1.4" />
          <text x="${(ox - 12).toFixed(1)}" y="180" font-size="11.5" font-weight="900" fill="#fbbf24">A</text>
          <text x="${(ox + curW + 8).toFixed(1)}" y="60" font-size="11.5" font-weight="900" fill="#10b981">B'</text>
          <text x="220" y="199" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--fg)">Ngang = 12 + 12 = 24 m  |  Cao = 7 m</text>
        ` : `
          <path d="M ${ox.toFixed(1)} 176 Q 220 146 ${(ox+curW).toFixed(1)} 116 M ${ox.toFixed(1)} 116 Q 220 86 ${(ox+curW).toFixed(1)} 56" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" />
          <path d="M ${ox.toFixed(1)} 176 Q 220 146 ${(ox+curW).toFixed(1)} 116 M ${ox.toFixed(1)} 116 Q 220 86 ${(ox+curW).toFixed(1)} 56" fill="none" stroke="#fef08a" stroke-width="1.5" class="fx-laser-beam" />
          <circle cx="${ox.toFixed(1)}" cy="176" r="4.5" fill="#fbbf24" stroke="#ffffff" stroke-width="1.3" />
          <circle cx="${(ox+curW).toFixed(1)}" cy="56" r="4.5" fill="#10b981" stroke="#ffffff" stroke-width="1.3" />
        `}
        <text x="220" y="226" text-anchor="middle" font-size="13.2" font-weight="900" fill="#10b981">${u > 0.85 ? 'Đường chéo = √(24² + 7²) = √625 = 25 m ★' : 'Kéo thanh trượt để duỗi thẳng dây xoắn ốc!'}</text>
      `;
      info.innerHTML = `<div>Độ mở phẳng: <b>${uPct}%</b> ${u > 0.85 ? '⟹ <b style="color:var(--primary)">Dây thẳng dài 25.00 m!</b>' : ''}</div>`;
    }
  }));

  regVar('204-3', 'Lắp Ghép 4 Khối Lập Phương 2×2×1 Giấu Kín 8 Mặt Tô Đậm Vào Tâm (2026 AMC 8 Câu 15)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Bốn khối lập phương tách rời — mỗi khối có <b>2 mặt tô đậm màu tím</b> chung nhau 1 cạnh chữ L.',
    '👣 <b>Bước 1/4:</b> Xoay cả 4 khối sao cho góc chữ L tô đậm của chúng cùng hướng vào trục tâm ở giữa!',
    '🔎 <b>Bước 2/4:</b> Đẩy dần 4 khối khép lại gần nhau thành cụm vuông phẳng <code>2 × 2 × 1</code>.',
    '📐 <b>Bước 3/4:</b> Từng cặp mặt tô đậm áp khít mặt-đối-mặt vào nhau ở các vách ngăn bên trong!',
    '🎯 <b>Đáp án Đề 3:</b> Khi dán khít 100%, cả 8 mặt tô đậm biến mất hoàn toàn vào ruột — cần tối thiểu <b>4 khối</b>!'
  ], makeAreaVar({
    label: 'Đẩy khít 4 khối lập phương vào tâm', min: 0, max: 100, init: 0, btnVal: 100, btnText: '🧲 Dán khít 4 khối (100%)', stageVals: [0, 25, 60, 88, 100],
    draw: (svg, vl, info, pct) => {
      vl.textContent = `${pct}%`;
      const gap = (1 - pct / 100) * 34, cx = 220, cy = 118, sz = 52;
      const dirs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      let cubes = '';
      dirs.forEach(([dx, dy]) => {
        const x = cx + (dx < 0 ? -sz - gap : gap), y = cy + (dy < 0 ? -sz - gap : gap);
        const ix = dx < 0 ? x + sz : x, iy = dy < 0 ? y + sz : y;
        cubes += `
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${sz}" height="${sz}" rx="4" fill="rgba(148,163,184,0.22)" stroke="var(--fg)" stroke-width="2" />
          ${pct < 98 ? `
            <line x1="${ix.toFixed(1)}" y1="${y.toFixed(1)}" x2="${ix.toFixed(1)}" y2="${(y+sz).toFixed(1)}" stroke="#8b5cf6" stroke-width="5" />
            <line x1="${x.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${(x+sz).toFixed(1)}" y2="${iy.toFixed(1)}" stroke="#8b5cf6" stroke-width="5" />
          ` : ''}
        `;
      });
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Mặt Cắt Nhìn Từ Trên Xuống Của Cụm 2 × 2 × 1 (Cạnh Tím = Mặt Tô Đậm)</text>
        ${cubes}
        <text x="220" y="226" text-anchor="middle" font-size="13" font-weight="900" fill="${pct >= 98 ? '#10b981' : '#8b5cf6'}">
          ${pct >= 98 ? '★ 100% MẶT NGOÀI TRƠN NHẴN! Cả 8 mặt tô đậm đã bị khóa kín ở chữ thập bên trong!' : 'Các mặt tô đậm (màu tím) đang quay vào nhau chuẩn bị áp khít...'}
        </text>
      `;
      info.innerHTML = `<div>Với <b>4 khối</b> xếp vòng 360° quanh trục tâm, không còn bất kỳ mặt tô đậm nào lộ ra ngoài!</div>`;
    }
  }));

  regVar('204-4', 'Cột Trụ Bảo Tàng Khóa Trần & Đáy (16 × 8 × 7) → Trải 2 Mặt Tường Đứng 24 × 7 → 25 dm', [
    '🖼️ <b>Hình gốc Đề 4:</b> Cột hộp đáy <code>16 × 8 dm</code>, cao <code>7 dm</code> có mặt trên &amp; mặt dưới bị khóa đỏ (kịch trần và sàn)!',
    '🚫 <b>Bước 1/4:</b> Cảnh báo bẫy: Đường ảo <code>√(16² + (8+7)²) ≈ 21.93 dm</code> bị CẤM vì phải bò xuyên qua mặt trần nhà!',
    '🔎 <b>Bước 2/4:</b> Mở phẳng 2 bức tường thẳng đứng kề nhau: tường trước (<code>16 × 7</code>) + tường bên (<code>8 × 7</code>)!',
    '📐 <b>Bước 3/4:</b> Thu được dải chữ nhật phẳng ngang <code>16 + 8 = 24 dm</code> và cao <code>7 dm</code>.',
    '🎯 <b>Đáp án Đề 4:</b> Quãng đường hợp lệ ngắn nhất là <code>√(24² + 7²) = <b>25 dm</b></code>!'
  ], makeAreaVar({
    label: 'Mở phẳng 2 bức tường đứng', min: 0, max: 100, init: 0, btnVal: 100, btnText: '▶ Mở phẳng tường bên (24×7)', stageVals: [0, 0, 50, 100, 100],
    draw: (svg, vl, info, uPct, st) => {
      vl.textContent = `${uPct}%`;
      const u = uPct / 100;
      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Trải 2 Mặt Tường Đứng (Mặt Trần 16×8 Bị Cấm Màu Đỏ!)</text>
        ${u < 0.7 ? `<polygon points="90,82 250,82 306,50 146,50" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2" /><text x="198" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">TRẦN BỊ KHÓA ✕</text>` : ''}
        <rect x="70" y="86" width="180" height="92" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2" />
        <text x="160" y="136" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Tường 16 × 7</text>
        <polygon points="250,86 ${(250 + 56*(1-u) + 95*u).toFixed(1)},${(86 - 32*(1-u)).toFixed(1)} ${(250 + 56*(1-u) + 95*u).toFixed(1)},${(178 - 32*(1-u)).toFixed(1)} 250,178"
          fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="2" />
        ${u > 0.75 ? `<line x1="70" y1="178" x2="345" y2="86" stroke="#10b981" stroke-width="3.5" />` : ''}
        ${window.SVG_SPRITES.ant(70 + 165 * u, 178 - 55 * u, -18.5, { scale: 0.96 })}
        <text x="220" y="218" text-anchor="middle" font-size="13" font-weight="900" fill="${st===1?'#ef4444':'#10b981'}">
          ${st === 1 ? '⚠ Cấm đi qua mặt trần 16×8!' : `Đường thẳng qua 2 tường đứng: √((16 + 8)² + 7²) = √(24² + 7²) = 25 dm ★`}
        </text>
      `;
      info.innerHTML = `<div>Dải tường trải phẳng rộng <code>16 + 8 = 24 dm</code>, cao <code>7 dm</code> ⇒ Đường chéo = <b style="color:var(--primary)">25 dm</b>!</div>`;
    }
  }));

  // ==========================================================================
  // 205-2, 205-3, 205-4: ARBITRARY-SLOPE LASER MIRROR ENGINE
  // ==========================================================================
  function makeLaserSlope(p, q, dx, dy, showDist) {
    // Ray x(t) = dx * t, y(t) = dy * t. Virtual corner: dx*t = p*m, dy*t = q*n => (p*dy)*m = (q*dx)*n
    const a = p * dy, b = q * dx, g = gcd(a, b);
    const m = b / g, n = a / g; // p*m / dx == q*n / dy
    const X = p * m, Y = q * n, bounces = (m - 1) + (n - 1);
    const dist = Math.hypot(X, Y);

    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vls-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <div style="display:flex;gap:5px;">
              <button id="vls-p1" class="btn btn-amber">+1 Nhịp phản xạ</button>
              <button id="vls-real" class="btn btn-primary">1. Phòng thật (${p}×${q})</button>
              <button id="vls-unf" class="btn">2. Lưới gương ảo (${m}×${n})</button>
            </div>
          </div>
          <div class="readout-box readout-mono" id="vls-info"></div>
        </div>
      `;
      let mode = 'real', segs = 0;
      const svg = el.querySelector('#vls-svg');
      // Compute exact bounce parameter stops u in (0, 1] along (X*u, Y*u)
      const stops = [];
      for (let i = 1; i < m; i++) stops.push(i / m);
      for (let j = 1; j < n; j++) stops.push(j / n);
      stops.push(1.0);
      stops.sort((u1, u2) => u1 - u2);
      const fold = (val, L) => {
        const qFloor = Math.floor(val / L + 1e-9), rem = val - qFloor * L;
        return (qFloor % 2 === 0) ? rem : (L - rem);
      };

      function render() {
        const uMax = segs === 0 ? 0.12 : stops[Math.min(stops.length - 1, segs - 1)];
        let h = '';
        const S = window.SVG_SPRITES;
        const launchDeg = -Math.atan2(dy, dx) * 180 / Math.PI;
        if (mode === 'real') {
          const sc = Math.min(306 / p, 180 / q), ox = (440 - p * sc) / 2, oy = (232 + q * sc) / 2;
          const sx = (x) => ox + x * sc, sy = (y) => oy - y * sc;
          h += S.mirrorFrame(sx(0), sy(q), p * sc, q * sc);
          const samples = [0].concat(stops.filter(s => s <= uMax + 1e-7));
          if (samples[samples.length - 1] < uMax) samples.push(uMax);
          const poly = samples.map(u => `${sx(fold(X * u, p)).toFixed(1)},${sy(fold(Y * u, q)).toFixed(1)}`);
          h += S.laserBeam(poly.join(' '), '#10b981');
          h += S.laserTurret(sx(0), sy(0), launchDeg);
          stops.slice(0, -1).filter(s => s <= uMax + 1e-7).forEach((u, idx) => {
            const bx = sx(fold(X * u, p)), by = sy(fold(Y * u, q));
            h += S.spark(bx, by, '#' + (idx + 1));
          });
        } else {
          const sc = Math.min(306 / X, 180 / Y), ox = (440 - X * sc) / 2, oy = (232 + Y * sc) / 2;
          const sx = (x) => ox + x * sc, sy = (y) => oy - y * sc;
          h += S.mirrorFrame(sx(0), sy(Y), X * sc, Y * sc);
          h += `<rect x="${sx(0)}" y="${sy(q)}" width="${p*sc}" height="${q*sc}" fill="rgba(59,130,246,0.22)" stroke="#38bdf8" stroke-width="1.4" />`;
          for (let i = 1; i < m; i++) h += `<line x1="${sx(i*p)}" y1="${sy(0)}" x2="${sx(i*p)}" y2="${sy(Y)}" stroke="var(--border-bright)" stroke-dasharray="4,3" />`;
          for (let j = 1; j < n; j++) h += `<line x1="${sx(0)}" y1="${sy(j*q)}" x2="${sx(X)}" y2="${sy(j*q)}" stroke="var(--border-bright)" stroke-dasharray="4,3" />`;
          h += S.laserBeam(`${sx(0).toFixed(1)},${sy(0).toFixed(1)} ${sx(X).toFixed(1)},${sy(Y).toFixed(1)}`, '#10b981');
          h += S.laserTurret(sx(0), sy(0), launchDeg);
          h += `<text x="${sx(X)}" y="${sy(Y)-8}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">(${X}, ${Y})</text>`;
        }
        svg.innerHTML = h;
        el.querySelector('#vls-info').innerHTML = segs === 0 && mode === 'real'
          ? `<div><b>Hình ban đầu:</b> Phòng gương <code>${p} m × ${q} m</code>, tia laser bắn từ A(0,0) theo hướng <code>(${dx}, ${dy})</code>.</div>`
          : `<div>Lưới nhân bản: <b>${m} ngang × ${n} dọc</b> (đích ảo <code>(${X}, ${Y})</code>) ⇒ Phản xạ: <b style="color:var(--primary)">(${m}−1)+(${n}−1) = ${bounces} lần</b> ${showDist ? `| Quãng đường = <b style="color:var(--primary)">√(${X}²+${Y}²) = ${dist.toFixed(0)} m ★</b>` : '★'}</div>`;
      }

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        if (st === 0) { mode = 'real'; segs = 0; }
        else if (st === 1) { mode = 'real'; segs = 1; }
        else if (st === 2) { mode = 'real'; segs = Math.max(2, Math.floor(stops.length / 2)); }
        else if (st === 3) { mode = 'real'; segs = stops.length; }
        else { mode = 'unfold'; segs = stops.length; }
        el.querySelector('#vls-real').className = mode === 'real' ? 'btn btn-primary' : 'btn';
        el.querySelector('#vls-unf').className = mode === 'unfold' ? 'btn btn-primary' : 'btn';
        render();
      };
      el.querySelector('#vls-p1').onclick = () => { mode = 'real'; segs = segs < stops.length ? segs + 1 : 0; render(); };
      el.querySelector('#vls-real').onclick = () => { mode = 'real'; segs = stops.length; el.querySelector('#vls-real').className='btn btn-primary'; el.querySelector('#vls-unf').className='btn'; render(); };
      el.querySelector('#vls-unf').onclick = () => { mode = 'unfold'; segs = stops.length; el.querySelector('#vls-unf').className='btn btn-primary'; el.querySelector('#vls-real').className='btn'; render(); };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('205-2', 'Phòng Gương 15 m × 9 m Góc 45° — Rút Gọn Tỉ Số 5 : 3 → 6 Lần Phản Xạ', [
    '🖼️ <b>Hình gốc Đề 2:</b> Phòng gương <code>15 m × 9 m</code>, tia laser bắn góc 45° từ A(0,0).',
    '👣 <b>Bước 1/4:</b> Nhịp chạm gương đầu tiên tại tường trên <code>(9, 9)</code> (#1).',
    '🔎 <b>Bước 2/4:</b> Tia bật zíc-zắc qua các vách gương trong phòng thật.',
    '⚡ <b>Bước 3/4:</b> Chạm chính xác góc đối diện <code>C(15, 9)</code> sau tổng cộng <b>6 lần phản xạ</b>!',
    '🎯 <b>Đáp án Đề 2:</b> Lưới gương ảo <code>BCNN(15,9) = 45 m</code> gồm <code>3 ngang × 5 dọc ⇒ (3−1)+(5−1) = <b>6 lần</b></code>!'
  ], makeLaserSlope(15, 9, 1, 1, false));

  regVar('205-3', 'Phòng Gương 12 m × 10 m Tia Xiên Qua (3, 2) → 7 Lần Phản Xạ', [
    '🖼️ <b>Hình gốc Đề 3:</b> Phòng gương <code>12 m × 10 m</code>, tia laser bắn xiên qua <code>(3, 2)</code> (hệ số góc 2/3 ≠ 45°!).',
    '👣 <b>Bước 1/4:</b> Chạm vách phải lần đầu tại <code>(12, 8)</code> (#1).',
    '🔎 <b>Bước 2/4:</b> Tiếp tục phản xạ với góc tới bằng góc phản xạ trên 4 bức tường.',
    '⚡ <b>Bước 3/4:</b> Trúng cảm biến góc sau đúng <b>7 lần phản xạ</b>!',
    '🎯 <b>Đáp án Đề 3:</b> Trên lưới ảo, <code>10n = (2/3)·12m ⇔ 5n = 4m ⇒ m=5, n=4</code> (đích ảo 60, 40) ⇒ <code>(5−1)+(4−1) = <b>7 lần</b></code>!'
  ], makeLaserSlope(12, 10, 3, 2, false));

  regVar('205-4', 'Phòng Gương 8 m × 9 m Tia Qua (4, 3) → Tổng Quãng Đường 30 Mét', [
    '🖼️ <b>Hình gốc Đề 4:</b> Phòng gương <code>8 m × 9 m</code>, tia laser từ (0,0) đi qua <code>(4, 3)</code>.',
    '👣 <b>Bước 1/4:</b> Chạm tường phải đầu tiên tại <code>(8, 6)</code> (#1) (độ dài đoạn đầu = 10 m).',
    '🔎 <b>Bước 2/4:</b> Phản xạ lên tường trên (#2) rồi bật tiếp sang tường trái (#3).',
    '⚡ <b>Bước 3/4:</b> Rơi trúng góc <code>B(8, 0)</code> sau 3 lần phản xạ!',
    '🎯 <b>Đáp án Đề 4:</b> Duỗi thẳng trên lưới ảo tới <code>(24, 18)</code> ⇒ Tổng quãng đường = <code>√(24² + 18²) = <b>30 mét</b></code>!'
  ], makeLaserSlope(8, 9, 4, 3, true));

  // ==========================================================================
  // 206-2, 206-3, 206-4 & 207-2, 208-2, 208-4
  // ==========================================================================
  regVar('206-2', 'Tô 3 Màu Đồng Dư (r + c) mod 3 Kiểm Chứng Lát Gạch 3×1 Bàn Cờ 8×8 Khuyết Góc', [
    '🖼️ <b>Hình gốc Đề 2:</b> Bàn cờ <code>8 × 8</code> cắt bỏ 1 góc <code>(0, 0)</code> còn 63 ô (chia hết cho 3!).',
    '👣 <b>Bước 1/4:</b> Tô 2 màu Đen–Trắng thất bại (31 vs 32 không bác bỏ được gạch 3×1!). Phải nâng cấp lên <b>Tô 3 màu (r + c) mod 3</b>!',
    '🔎 <b>Bước 2/4:</b> Bất biến: Mọi viên gạch thẳng <code>3 × 1</code> (ngang hay dọc) luôn phủ <b>đúng 1 ô Màu 0 + 1 ô Màu 1 + 1 ô Màu 2</b>!',
    '📐 <b>Bước 3/4:</b> Đếm cả bàn 64 ô: có <code>21</code> ô Màu 0, <code>22</code> ô Màu 1, <code>21</code> ô Màu 2. Cắt góc <code>(0,0)</code> (Màu 0) ⇒ Còn <b>20 Màu 0, 22 Màu 1, 21 Màu 2</b>!',
    '🎯 <b>Đáp án Đề 2:</b> Ba màu không bằng nhau (<code>20 ≠ 22 ≠ 21</code>) nên 21 viên gạch 3×1 <b>KHÔNG THỂ</b> lát kín!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vt3-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vt3-info"></div></div>`;
    const cols = ['rgba(59,130,246,0.38)', 'rgba(245,158,11,0.38)', 'rgba(139,92,246,0.38)'];
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      let cells = '';
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const x = 112 + c * 27, y = 16 + (7 - r) * 27, rem = (r === 0 && c === 0), m = (r + c) % 3;
        cells += `<rect x="${x}" y="${y}" width="25" height="25" rx="3" fill="${rem ? 'rgba(239,68,68,0.25)' : (st>=1 ? cols[m] : 'var(--card)')}" stroke="var(--border)" />`;
        if (rem) cells += `<text x="${x+12.5}" y="${y+17}" text-anchor="middle" font-size="13" font-weight="900" fill="#ef4444">✕</text>`;
        else if (st >= 1) cells += `<text x="${x+12.5}" y="${y+17}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${m}</text>`;
      }
      el.querySelector('#vt3-svg').innerHTML = cells;
      el.querySelector('#vt3-info').innerHTML = st === 0
        ? `<div>63 ô còn lại chia hết cho 3 — liệu 21 viên gạch thẳng <code>3 × 1</code> có lát kín được không?</div>`
        : `<div style="color:var(--rose);font-weight:800;">Số ô 3 màu còn lại: [Màu 0: 20 ô] ≠ [Màu 1: 22 ô] ≠ [Màu 2: 21 ô] ⟹ KHÔNG THỂ LÁT KÍN ★</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('206-3', 'Lưới 9 × 9 Nén 27 Bội Số Của 3 Vào Khung r × c ≥ 27 → Min(r + c) = 11', [
    '🖼️ <b>Hình gốc Đề 3 (2024 AMC 8 Câu 16):</b> Điền 1..81 vào bảng <code>9 × 9</code> (có <code>27</code> số chia hết cho 3).',
    '👣 <b>Bước 1/4:</b> Hàng/cột có tích chia hết cho 3 ⇔ chứa ít nhất 1 bội của 3. Muốn ít hàng+cột nhất, phải gom cả 27 số này vào giao của <code>r</code> hàng và <code>c</code> cột!',
    '🔎 <b>Bước 2/4:</b> Thử <code>r = 5, c = 5</code> (tổng 10): vùng giao chỉ có <code>5 × 5 = 25 &lt; 27</code> ô ⇒ Thừa 2 bội của 3 tràn ra ngoài (Không đủ ✗)!',
    '📐 <b>Bước 3/4:</b> Tăng lên <code>r = 5, c = 6</code>: vùng giao có <code>5 × 6 = 30 ≥ 27</code> ô ⇒ Nhốt gọn toàn bộ 27 bội của 3!',
    '🎯 <b>Đáp án Đề 3:</b> Tổng số hàng và cột nhỏ nhất chia hết cho 3 là <code>5 + 6 = <b>11</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v99-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Hàng r = <b id="v99-rl">5</b> <input id="v99-r" type="range" min="1" max="9" value="5" class="ctrl-slider" style="max-width:110px"/></span>
          <span>Cột c = <b id="v99-cl">6</b> <input id="v99-c" type="range" min="1" max="9" value="6" class="ctrl-slider" style="max-width:110px"/></span>
        </div>
        <div class="readout-box readout-mono" id="v99-info"></div>
      </div>
    `;
    const svg = el.querySelector('#v99-svg'), rIn = el.querySelector('#v99-r'), cIn = el.querySelector('#v99-c');
    let stage = 0;
    function render() {
      const r = parseInt(rIn.value, 10), c = parseInt(cIn.value, 10), cap = r * c, ok = cap >= 27;
      el.querySelector('#v99-rl').textContent = r; el.querySelector('#v99-cl').textContent = c;
      let cells = '', placed = 0;
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
        const inBox = stage > 0 && i < r && j < c;
        const hasMult3 = inBox && placed < 27;
        if (hasMult3) placed++;
        const x = 118 + j * 23, y = 18 + i * 23;
        cells += `<rect x="${x}" y="${y}" width="21" height="21" rx="3" fill="${hasMult3 ? (ok ? 'rgba(16,185,129,0.42)' : 'rgba(239,68,68,0.35)') : (inBox ? 'rgba(59,130,246,0.18)' : 'var(--card)')}" stroke="var(--border)" />`;
      }
      svg.innerHTML = cells;
      el.querySelector('#v99-info').innerHTML = stage === 0
        ? `<div>Cần xếp gọn <b>27 bội của 3</b> vào ít hàng + cột nhất trên bảng 9 × 9.</div>`
        : `<div>Khung <code>${r} × ${c} = ${cap} ô</code> ${ok ? `<b style="color:var(--primary)">≥ 27 ✓ ⟹ Tổng r + c = ${r + c} ${r+c===11?'(NHỎ NHẤT ★)':''}</b>` : `<b style="color:var(--rose)">&lt; 27 ✗ (Thiếu ${27 - cap} chỗ!)</b>`}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 2) { rIn.value = 5; cIn.value = 5; } else { rIn.value = 5; cIn.value = 6; }
      render();
    };
    rIn.oninput = () => { stage = 4; render(); };
    cIn.oninput = () => { stage = 4; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('206-4', 'Bàn Cờ 5 × 5 (13 Đen – 12 Trắng) & Bất Biến Đổi Màu Nước Nhảy Quân Mã', [
    '🖼️ <b>Hình gốc Đề 4:</b> Bàn cờ <code>5 × 5</code> (25 ô), quân Mã đứng ở góc <code>(1, 1)</code>.',
    '👣 <b>Bước 1/4:</b> Tô màu bàn cờ: có <b>13 ô Đen</b> và <b>12 ô Trắng</b>; ô xuất phát (1,1) là ô Đen.',
    '🔎 <b>Bước 2/4:</b> Mọi nước nhảy chữ L của quân Mã đều biến <b>Đen → Trắng</b> hoặc <b>Trắng → Đen</b>!',
    '📐 <b>Bước 3/4:</b> Sau 24 bước đi qua hết các ô còn lại, quân Mã đứng ở ô thứ 25 (màu Đen).',
    '🎯 <b>Đáp án Đề 4:</b> Nước nhảy thứ <b>25</b> (số lẻ!) bắt buộc rơi vào <b>ô Trắng</b> nên <b>KHÔNG THỂ</b> về lại ô Đen (1,1)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vkn-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vkn-info"></div></div>`;
    const sampleOpenTour = [[0,0],[1,2],[2,0],[0,1],[1,3],[3,4],[4,2],[3,0],[1,1],[0,3],[2,4],[4,3],[3,1],[4,0]]; // illustrative prefix
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      let h = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const x = 125 + c * 38, y = 24 + (4 - r) * 38, dark = (r + c) % 2 === 0;
        h += `<rect x="${x}" y="${y}" width="36" height="36" rx="4" fill="${dark ? 'rgba(59,130,246,0.32)' : 'var(--card)'}" stroke="var(--border)" />`;
        if (r === 0 && c === 0) h += window.SVG_SPRITES.chessKnight(x + 18, y + 19, 1.08);
      }
      if (st >= 2) {
        const jumps = [[1,2],[2,1]].map(([dr,dc]) => `<line x1="${125+18}" y1="${24+4*38+18}" x2="${125+dc*38+18}" y2="${24+(4-dr)*38+18}" stroke="#f59e0b" stroke-width="3" /><circle cx="${125+dc*38+18}" cy="${24+(4-dr)*38+18}" r="6" fill="#f59e0b" />`).join('');
        h += jumps;
      }
      el.querySelector('#vkn-svg').innerHTML = h;
      el.querySelector('#vkn-info').innerHTML = st === 0
        ? `<div>Quân Mã xuất phát tại góc (1,1). Liệu sau 25 nước nhảy có khép kín về lại (1,1) được không?</div>`
        : `<div style="color:var(--rose);font-weight:800;">Bước chẵn → Ô Đen | Bước lẻ → Ô Trắng ⟹ Bước 25 (LẺ) chắc chắn ở Ô Trắng ≠ (1,1) (KHÔNG THỂ ★)</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('207-2', 'Ba Đường Tròn Đồng Tâm Bán Kính 1, 2, 3 — Góc Quạt ∠BOC = 108° (2024 AMC 8 Câu 18)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Ba đường tròn đồng tâm bán kính 1, 2, 3; tổng diện tích hình tròn lớn là <code>9π</code> (một nửa là <code>4.5π</code>).',
    '👣 <b>Bước 1/4:</b> Vành khăn trong (giữa r=1 và r=2) có diện tích <code>π(2² − 1²) = 3π</code>.',
    '🔎 <b>Bước 2/4:</b> Để đủ <code>4.5π</code>, phần quạt ở vành khăn ngoài (tổng diện tích <code>5π</code>) cần đóng góp đúng <code>4.5π − 3π = 1.5π</code>!',
    '📐 <b>Bước 3/4:</b> Tỉ lệ góc quạt là <code>1.5π / 5π = 3/10</code> vòng tròn!',
    '🎯 <b>Đáp án Đề 2:</b> Số đo góc <code>∠BOC = 3/10 × 360° = <b>108°</b></code>!'
  ], makeAreaVar({
    label: 'Kéo mở góc ở tâm ∠BOC', min: 15, max: 180, init: 70, btnVal: 108, btnText: '🎯 Cân bằng 4.5π (108°)', stageVals: [70, 70, 90, 108, 108],
    draw: (svg, vl, info, deg, st) => {
      vl.textContent = `${deg}°`;
      const shaded = 3 + (deg / 360) * 5, ok = (deg === 108);
      const cx = 220, cy = 116, sc = 31;
      const rad = (-90 + deg) * Math.PI / 180;
      const x3 = cx + 3 * sc * Math.cos(rad), y3 = cy + 3 * sc * Math.sin(rad);
      const x2 = cx + 2 * sc * Math.cos(rad), y2 = cy + 2 * sc * Math.sin(rad);
      const sectorPath = `M ${cx} ${cy - 3*sc} A ${3*sc} ${3*sc} 0 0 1 ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${2*sc} ${2*sc} 0 0 0 ${cx} ${cy - 2*sc} Z`;
      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${3*sc}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
        <path d="${sectorPath}" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="2" />
        <circle cx="${cx}" cy="${cy}" r="${2*sc}" fill="rgba(59,130,246,0.38)" stroke="#3b82f6" stroke-width="2" />
        <circle cx="${cx}" cy="${cy}" r="${1*sc}" fill="var(--bg)" stroke="var(--fg)" stroke-width="2" />
        <text x="220" y="234" text-anchor="middle" font-size="13" font-weight="900" fill="${ok ? '#10b981' : 'var(--amber)'}">
          S_đậm = 3π + (${deg}°/360°)·5π = ${shaded.toFixed(2)}π / 9π ${ok ? '(= 4.50π CÂN BẰNG 50% ★)' : ''}
        </text>
      `;
      info.innerHTML = `<div>Diện tích tô đậm: <b>${shaded.toFixed(2)}π</b> | Không tô đậm: <b>${(9 - shaded).toFixed(2)}π</b> ${ok ? '<b style="color:var(--primary)">✓</b>' : ''}</div>`;
    }
  }));

  regVar('208-2', 'Tỉ Số Đồng Dạng Diện Tích R² Giữa Hai Đường Tròn & Hình Vuông Nội Tiếp (2025 AMC 8 Câu 18)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Hình trái (<code>r = 1</code>) tô cả 4 múi; Hình phải (<code>R = ?</code>) chỉ tô đúng <b>1/4</b> (1 múi duy nhất).',
    '👣 <b>Bước 1/4:</b> Diện tích 4 múi ở hình bán kính 1 là <code>S₁ = π − 2</code>.',
    '🔎 <b>Bước 2/4:</b> Phóng to bán kính gấp <code>R</code> lần thì cả 4 múi rộng gấp <code>R²</code> lần, nên 1 múi (1/4) có diện tích <code>¼ R² · (π − 2)</code>!',
    '📐 <b>Bước 3/4:</b> Đặt hai diện tích bằng nhau: <code>¼ R² (π − 2) = (π − 2)</code> — hằng số <code>(π − 2)</code> tự gạch chéo!',
    '🎯 <b>Đáp án Đề 2:</b> <code>¼ R² = 1 ⇒ R² = 4 ⇒ <b>R = 2</b></code>!'
  ], makeAreaVar({
    label: 'Thử bán kính R (×10)', min: 10, max: 28, init: 14, btnVal: 20, btnText: '🎯 Đưa về R = 2.0', stageVals: [14, 14, 17, 20, 20],
    draw: (svg, vl, info, r10) => {
      const R = r10 / 10, ratio = (R * R) / 4, ok = (r10 === 20);
      vl.textContent = `R = ${R.toFixed(1)}`;
      const sc = 34, c1x = 105, c2x = 305, cy = 112, Rp = R * sc, sq1 = sc * Math.SQRT2, sq2 = Rp * Math.SQRT2;
      svg.innerHTML = `
        <circle cx="${c1x}" cy="${cy}" r="${sc}" fill="rgba(59,130,246,0.38)" stroke="#3b82f6" stroke-width="2" />
        <rect x="${(c1x - sq1/2).toFixed(1)}" y="${(cy - sq1/2).toFixed(1)}" width="${sq1.toFixed(1)}" height="${sq1.toFixed(1)}" fill="var(--card)" stroke="var(--fg)" stroke-width="1.8" />
        <text x="${c1x}" y="205" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">r = 1 (Tô cả 4 múi = S₁)</text>

        <circle cx="${c2x}" cy="${cy}" r="${Rp.toFixed(1)}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
        <path d="M ${c2x} ${(cy - Rp).toFixed(1)} A ${Rp.toFixed(1)} ${Rp.toFixed(1)} 0 0 1 ${(c2x + Rp).toFixed(1)} ${cy} L ${c2x} ${(cy - Rp).toFixed(1)} Z" fill="rgba(16,185,129,0.48)" transform="rotate(-45, ${c2x}, ${cy})" />
        <rect x="${(c2x - sq2/2).toFixed(1)}" y="${(cy - sq2/2).toFixed(1)}" width="${sq2.toFixed(1)}" height="${sq2.toFixed(1)}" fill="var(--card)" stroke="var(--fg)" stroke-width="1.8" />
        <text x="${c2x}" y="205" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">R = ${R.toFixed(1)} (1 múi = ${ratio.toFixed(2)}·S₁)</text>
        <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="${ok ? '#10b981' : 'var(--amber)'}">¼ R² = ${ratio.toFixed(2)} ${ok ? '(= 1.00 ⟹ Hai miền bằng nhau tại R = 2 ★)' : ''}</text>
      `;
      info.innerHTML = `<div>Tỉ số diện tích (Múi phải / 4 Múi trái) = <code>¼ × ${R.toFixed(1)}² = <b>${ratio.toFixed(2)}</b></code></div>`;
    }
  }));

  regVar('208-4', 'Cây Xác Suất Tự Đồng Dạng Tung Đồng Xu Luân Phiên → P(An) = 2/3', [
    '🖼️ <b>Hình gốc Đề 4:</b> An tung trước, Bình tung sau luân phiên tới khi xuất hiện mặt Ngửa đầu tiên.',
    '👣 <b>Bước 1/4:</b> Lượt 1: An tung Ngửa (1/2) thắng ngay; Sấp (1/2) chuyển xu sang Bình.',
    '🔎 <b>Bước 2/4:</b> Lượt 2: Bình tung Ngửa (1/4) thắng; nếu Sấp (1/4) đồng xu quay về tay An y hệt trạng thái gốc!',
    '📐 <b>Bước 3/4:</b> Ở mọi cặp lượt, xác suất An thắng luôn <b>gấp đôi</b> Bình (1/2 vs 1/4, 1/8 vs 1/16, ... ⇒ Tỉ lệ 2 : 1)!',
    '🎯 <b>Đáp án Đề 4:</b> <code>P = ½ + ¼ P ⇒ P(An) = <b>2/3</b></code> (≈ 66.67%)!'
  ], makeModSieveVar({
    label: 'Số lượt tung tối đa khảo sát', min: 1, max: 10, init: 2, ansVal: 10,
    draw: (svg, info, n, st) => {
      let pAn = 0, pBi = 0;
      for (let k = 1; k <= n; k++) { if (k % 2 === 1) pAn += Math.pow(0.5, k); else pBi += Math.pow(0.5, k); }
      const wA = pAn * 340, wB = pBi * 340;
      svg.innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Tích Lũy Xác Suất Thắng Qua ${n} Lượt Tung Đầu Tiên</text>
        <text x="50" y="68" font-size="12.5" font-weight="800" fill="#10b981">An (đi trước): ${(pAn*100).toFixed(2)}%</text>
        <rect x="50" y="76" width="340" height="24" rx="6" fill="var(--card)" stroke="var(--border)" />
        <rect x="50" y="76" width="${wA.toFixed(1)}" height="24" rx="6" fill="#10b981" />
        <line x1="${(50 + 340*2/3).toFixed(1)}" y1="62" x2="${(50 + 340*2/3).toFixed(1)}" y2="176" stroke="#10b981" stroke-width="2" stroke-dasharray="4,3" />

        <text x="50" y="132" font-size="12.5" font-weight="800" fill="#3b82f6">Bình (đi sau): ${(pBi*100).toFixed(2)}%</text>
        <rect x="50" y="140" width="340" height="24" rx="6" fill="var(--card)" stroke="var(--border)" />
        <rect x="50" y="140" width="${wB.toFixed(1)}" height="24" rx="6" fill="#3b82f6" />
        <text x="220" y="212" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">${st>=3 ? 'Tỉ lệ bất biến An : Bình = 2 : 1 ⟹ P(An) = 2/3 (66.67%) ★' : 'Kéo tăng số lượt tung để xem thanh xanh chạm vạch đứt 2/3!'}</text>
      `;
      info.innerHTML = `<div>Sau ${n} lượt: P(An) = <b>${(pAn*100).toFixed(2)}%</b> | P(Bình) = <b>${(pBi*100).toFixed(2)}%</b> | Chưa ngã ngũ: ${(Math.pow(0.5,n)*100).toFixed(2)}%</div>`;
    }
  }));
})();


/* ==========================================================================
   PART 2A — GRADE 8 INTERACTIVE VARIANT VISUALIZERS (301-2..4 -> 308-2..4)
   24 Dedicated Interactive Models with Stage 0..4 Walkthrough & Controls
   ========================================================================== */
(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY;
  const VCAP = window.VARIANT_STAGE_CAPTIONS;
  const nCr = (n, r) => {
    if (r < 0 || r > n) return 0;
    r = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= r; i++) res = (res * (n - r + i)) / i;
    return Math.round(res);
  };

  function regVar(key, title, caps, mountFn) {
    VCAP[key] = { title, caps };
    VREG[key] = mountFn;
  }

  // ==========================================================================
  // 301-2, 301-3, 301-4: MODULAR CYCLES & LEGENDRE FACTORIAL ZEROS
  // ==========================================================================
  function makeModCycleG8(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vm8-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Số mũ khảo sát: <b id="vm8-kl" class="readout-mono">k = 1</b></span>
            <button id="vm8-jmp" class="btn btn-primary">⚡ ${cfg.jumpText}</button>
          </div>
          <input id="vm8-k" type="range" min="1" max="18" value="1" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vm8-info"></div>
        </div>
      `;
      let stage = 0, jumped = false;
      const svg = el.querySelector('#vm8-svg'), kIn = el.querySelector('#vm8-k');
      function render() {
        const k = jumped ? cfg.targetExp : parseInt(kIn.value, 10);
        el.querySelector('#vm8-kl').textContent = `k = ${k}`;
        const per = cfg.period;
        const pos = ((k - 1) % per) + 1;
        const cw = (392 - (per - 1) * 6) / per;
        let cols = '';
        for (let i = 1; i <= per; i++) {
          const x = 24 + (i - 1) * (cw + 6);
          const active = (stage >= 2 && i === pos) || (stage < 2 && i === k);
          const row = cfg.evalStep(i);
          cols += `
            <rect x="${x.toFixed(1)}" y="54" width="${cw.toFixed(1)}" height="114" rx="8"
              fill="${active ? 'rgba(16,185,129,0.28)' : 'var(--card)'}"
              stroke="${active ? '#10b981' : 'var(--border)'}" stroke-width="${active ? 2.4 : 1.2}" />
            <text x="${(x + cw / 2).toFixed(1)}" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Nhịp ${i}</text>
            <text x="${(x + cw / 2).toFixed(1)}" y="102" text-anchor="middle" font-size="12" fill="#3b82f6" font-weight="700">${row.t1}</text>
            <text x="${(x + cw / 2).toFixed(1)}" y="126" text-anchor="middle" font-size="12" fill="#8b5cf6" font-weight="700">${row.t2}</text>
            <text x="${(x + cw / 2).toFixed(1)}" y="154" text-anchor="middle" font-size="13" font-weight="900" fill="${active ? '#10b981' : 'var(--amber)'}">⇒ ${row.rem}</text>
          `;
        }
        const cur = cfg.evalStep(pos);
        svg.innerHTML = `
          <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${cfg.chartTitle}</text>
          ${cols}
          <text x="220" y="204" text-anchor="middle" font-size="13" font-weight="900" fill="${stage >= 3 ? '#10b981' : 'var(--fg)'}">
            ${stage === 0 ? cfg.initBanner : `Tại mũ k = ${k} (thuộc Nhịp ${pos}/${per}): Số dư = ${cur.rem} ${jumped ? '★' : ''}`}
          </text>
          <text x="220" y="228" text-anchor="middle" font-size="12" fill="var(--muted)">${stage >= 2 ? cfg.cycleFormula : 'Kéo thanh trượt số mũ để quan sát chu kỳ lặp lại tuần hoàn!'}</text>
        `;
        el.querySelector('#vm8-info').innerHTML = `<div>${stage === 0 ? cfg.stage0Info : `Mũ <b>${k}</b> chia chu kỳ <b>${per}</b> ứng với <b>Nhịp ${pos}</b> → Kết quả đồng dư = <b style="color:var(--primary)">${cur.rem}</b>`}</div>`;
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st; jumped = (st === 4);
        kIn.value = [1, 2, cfg.period, cfg.matchSmall, cfg.matchSmall][st];
        render();
      };
      kIn.oninput = () => { jumped = false; stage = Math.max(stage, 2); render(); };
      el.querySelector('#vm8-jmp').onclick = () => { jumped = true; stage = 4; render(); };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('301-2', 'Bảng Chu Kỳ Euler 6 Nhịp Mod 9 Của 2ᵏ + 5ᵏ → Dư 2 Tại k = 2026', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tìm số dư của <code>2²⁰²⁶ + 5²⁰²⁶</code> khi chia cho <code>9</code> (khởi tạo khảo sát từ mũ nhỏ <code>k = 1</code>).',
    '👣 <b>Bước 1/4:</b> Xét <code>k = 2</code>: <code>2² ≡ 4</code>, <code>5² = 25 ≡ 7 (mod 9)</code> ⇒ Tổng dư <code>(4 + 7) mod 9 = 2</code>.',
    '🔎 <b>Bước 2/4:</b> Lập trọn chu kỳ 6 nhịp (theo Định lý Euler <code>φ(9) = 6</code>: <code>2⁶ ≡ 5⁶ ≡ 1 mod 9</code>)!',
    '📐 <b>Bước 3/4:</b> Thử tại <code>k = 10</code> (chia 6 dư 4): rơi đúng vào <b>Nhịp 4</b> với <code>(7 + 4) mod 9 = 2</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Vì <code>2026 = 6 × 337 + 4</code> (Nhịp 4), số dư chính xác là <b>(7 + 4) mod 9 = 2</b>!'
  ], makeModCycleG8({
    period: 6, targetExp: 2026, matchSmall: 10, jumpText: 'Nhảy tới k = 2026 (Nhịp 4)',
    chartTitle: 'Chu Kỳ 6 Nhịp Theo Mod 9: 2ᵏ mod 9 & 5ᵏ mod 9 (φ(9) = 6)',
    initBanner: 'Khảo sát số dư (2ᵏ + 5ᵏ) mod 9 qua từng nhịp mũ k',
    cycleFormula: '2026 = 6 × 337 + 4 (Nhịp 4) ⟹ 2⁴ + 5⁴ ≡ 7 + 4 = 11 ≡ 2 (mod 9)',
    stage0Info: '2 và 5 nguyên tố cùng nhau với 9 nên lũy thừa lặp lại sau tối đa φ(9) = 6 bước.',
    evalStep: (i) => {
      const r2 = [2, 4, 8, 7, 5, 1][i - 1], r5 = [5, 7, 8, 4, 2, 1][i - 1];
      return { t1: `2^k≡${r2}`, t2: `5^k≡${r5}`, rem: (r2 + r5) % 9 };
    }
  }));

  regVar('301-3', 'Hạ Cơ Số Mod 7 & Chu Kỳ 3 Nhịp Của 2024²⁰²⁵ + 2025²⁰²⁶ → Dư 3', [
    '🖼️ <b>Hình gốc Đề 3:</b> Tìm số dư của <code>2024²⁰²⁵ + 2025²⁰²⁶</code> khi chia cho <code>7</code>.',
    '👣 <b>Bước 1/4:</b> Hạ cơ số trước: <code>2024 = 7×289 + 1 ≡ 1 (mod 7)</code> (mọi lũy thừa luôn dư 1!), còn <code>2025 ≡ 2 (mod 7)</code>!',
    '🔎 <b>Bước 2/4:</b> Vì <code>2³ = 8 ≡ 1 (mod 7)</code>, lũy thừa <code>2ᵏ mod 7</code> lặp lại cực ngắn chỉ sau <b>3 nhịp</b>: <code>2 → 4 → 1</code>!',
    '📐 <b>Bước 3/4:</b> Kiểm tra tại <code>k = 7</code> (chia 3 dư 1): <code>1 + 2⁷ ≡ 1 + 2 = 3 (mod 7)</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Với mũ <code>2026 = 3 × 675 + 1</code> (Nhịp 1), tổng số dư là <b>1 + 2¹ = 3</b>!'
  ], makeModCycleG8({
    period: 3, targetExp: 2026, matchSmall: 7, jumpText: 'Nhảy tới mũ 2026 (Nhịp 1)',
    chartTitle: 'Hạ Cơ Số: 2024 ≡ 1 (mod 7), 2025 ≡ 2 (mod 7) — Chu Kỳ 3 Nhịp Của 2ᵏ mod 7',
    initBanner: 'Bước đầu tiên: Chia cơ số 2024 và 2025 cho 7 để thu gọn biểu thức',
    cycleFormula: '2024²⁰²⁵ ≡ 1 | 2026 = 3 × 675 + 1 ⟹ 2025²⁰²⁶ ≡ 2¹ = 2 ⟹ 1 + 2 = 3 (mod 7)',
    stage0Info: 'Đừng bao giờ nhân trực tiếp 2024 hay 2025 — hãy lấy phần dư mod 7 ngay lập tức!',
    evalStep: (i) => {
      const r2 = [2, 4, 1][i - 1];
      return { t1: '1²⁰²⁵ ≡ 1', t2: `2ᵏ ≡ ${r2}`, rem: (1 + r2) % 7 };
    }
  }));

  regVar('301-4', 'Thước Đo Định Lý Legendre — Đếm Lũy Thừa Của 5 Tạo Chữ Số 0 Tận Cùng Của N!', [
    '🖼️ <b>Hình gốc Đề 4:</b> Mỗi chữ số <code>0</code> tận cùng của <code>N!</code> sinh ra từ 1 cặp <code>2 × 5 = 10</code> (số thừa số 5 quyết định vì ít hơn thừa số 2).',
    '👣 <b>Bước 1/4:</b> Tầng 1 — Cứ mỗi bội số của <code>5</code> (<code>5, 10, ..., 100</code>) đóng góp 1 thừa số 5 ⇒ Có <code>⌊100/5⌋ = 20</code> thừa số.',
    '🔎 <b>Bước 2/4:</b> Bẫy chết người nếu dừng ở 20! Các số <code>25, 50, 75, 100</code> chứa <code>5² = 25</code> nên đóng góp <b>thêm tầng thứ 2</b>!',
    '📐 <b>Bước 3/4:</b> Tầng 2 có <code>⌊100/25⌋ = 4</code> thừa số 5 bổ sung; còn <code>5³ = 125 &gt; 100</code> nên Tầng 3 bằng <code>0</code>.',
    '🎯 <b>Đáp án Đề 4:</b> Tổng số chữ số 0 tận cùng của <code>100!</code> là <code>20 + 4 = <b>24 chữ số 0</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vlg-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Giai thừa đang xét: <b id="vlg-nl" class="readout-mono">100!</b></span>
          <button id="vlg-100" class="btn btn-primary">🎯 Chốt N = 100!</button>
        </div>
        <input id="vlg-n" type="range" min="10" max="130" step="5" value="100" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vlg-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vlg-svg'), nIn = el.querySelector('#vlg-n');
    function render() {
      const N = parseInt(nIn.value, 10);
      el.querySelector('#vlg-nl').textContent = `${N}!`;
      const f1 = Math.floor(N / 5), f2 = Math.floor(N / 25), f3 = Math.floor(N / 125);
      const tot = f1 + f2 + f3;
      const sc = 12.5;
      svg.innerHTML = `
        <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Công Thức Legendre: v₅(${N}!) = ⌊${N}/5⌋ + ⌊${N}/25⌋ + ⌊${N}/125⌋</text>
        <text x="108" y="68" text-anchor="end" font-size="12" font-weight="800" fill="#3b82f6">Tầng 5¹ (⌊N/5⌋):</text>
        <rect x="118" y="50" width="${stage >= 1 ? Math.max(4, f1 * sc) : 6}" height="26" rx="5" fill="rgba(59,130,246,0.34)" stroke="#3b82f6" stroke-width="1.8" />
        <text x="${126 + (stage >= 1 ? f1 * sc : 6)}" y="68" font-size="12.5" font-weight="900" fill="#3b82f6">${stage >= 1 ? `+${f1}` : '?'}</text>

        <text x="108" y="112" text-anchor="end" font-size="12" font-weight="800" fill="#f59e0b">Tầng 5² (⌊N/25⌋):</text>
        <rect x="118" y="94" width="${stage >= 2 ? Math.max(4, f2 * sc) : 6}" height="26" rx="5" fill="rgba(245,158,11,0.38)" stroke="#f59e0b" stroke-width="1.8" />
        <text x="${126 + (stage >= 2 ? f2 * sc : 6)}" y="112" font-size="12.5" font-weight="900" fill="#f59e0b">${stage >= 2 ? `+${f2} (25,50...)` : '?'}</text>

        <text x="108" y="156" text-anchor="end" font-size="12" font-weight="800" fill="#8b5cf6">Tầng 5³ (⌊N/125⌋):</text>
        <rect x="118" y="138" width="${stage >= 3 ? Math.max(4, f3 * sc) : 6}" height="26" rx="5" fill="rgba(139,92,246,0.38)" stroke="#8b5cf6" stroke-width="1.8" />
        <text x="${126 + (stage >= 3 ? f3 * sc : 6)}" y="156" font-size="12.5" font-weight="900" fill="#8b5cf6">${stage >= 3 ? `+${f3}` : '?'}</text>

        <rect x="36" y="184" width="368" height="44" rx="9" fill="var(--card)" stroke="${stage >= 3 ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
        <text x="220" y="211" text-anchor="middle" font-size="13.5" font-weight="900" fill="${stage >= 3 ? '#10b981' : 'var(--fg)'}">
          ${stage < 3 ? 'Bấm "▶ Bước tiếp theo" để cộng dồn các tầng lũy thừa của 5!' : `★ Tổng số chữ số 0 tận cùng của ${N}! = ${f1} + ${f2} + ${f3} = ${tot}`}
        </text>
      `;
      el.querySelector('#vlg-info').innerHTML = stage >= 3
        ? `<div>Với <b>${N}!</b>: <code>⌊${N}/5⌋ + ⌊${N}/25⌋ + ⌊${N}/125⌋ = ${f1} + ${f2} + ${f3} = <b style="color:var(--primary)">${tot} chữ số 0</b></code></div>`
        : `<div>Thử kéo thanh trượt N lên 125! để thấy tầng 5³ = 125 nhảy thêm +1 chữ số 0!</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; nIn.value = 100; render(); };
    nIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vlg-100').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 302-2, 302-3, 302-4: SIMON'S FAVORITE FACTORING TRICK (SFFT) ENGINE
  // ==========================================================================
  function makeSfftVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vsf-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Khảo sát cặp ước <code>(u, v)</code>:</span>
            <div id="vsf-btns" style="display:flex;gap:4px;flex-wrap:wrap;"></div>
          </div>
          <div class="readout-box readout-mono" id="vsf-info"></div>
        </div>
      `;
      let stage = 0, selIdx = 0;
      const svg = el.querySelector('#vsf-svg'), btnsEl = el.querySelector('#vsf-btns');
      btnsEl.innerHTML = cfg.pairs.map((p, idx) =>
        `<button type="button" data-i="${idx}" class="btn stepper-btn">${p.lbl}</button>`
      ).join('');

      function render() {
        const cur = cfg.pairs[selIdx];
        let chips = '';
        const cols = Math.min(4, cfg.pairs.length);
        cfg.pairs.forEach((p, i) => {
          const r = Math.floor(i / 4), c = i % 4;
          const w = 92, x = 26 + c * 98, y = 84 + r * 46;
          const isSel = i === selIdx && stage >= 3;
          const ok = p.valid;
          chips += `
            <g data-i="${i}" style="cursor:pointer">
              <rect x="${x}" y="${y}" width="${w}" height="38" rx="7"
                fill="${stage < 3 ? 'var(--card)' : (ok ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.18)')}"
                stroke="${isSel ? '#f59e0b' : (stage < 3 ? 'var(--border)' : (ok ? '#10b981' : '#ef4444'))}"
                stroke-width="${isSel ? 2.6 : 1.5}" />
              <text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${stage >= 2 ? p.uv : '?'}</text>
              <text x="${x + w / 2}" y="${y + 31}" text-anchor="middle" font-size="12" font-weight="700" fill="${stage >= 3 ? (ok ? '#10b981' : '#ef4444') : 'var(--muted)'}">${stage >= 3 ? p.xy : '...'}</text>
            </g>
          `;
        });
        svg.innerHTML = `
          <text x="220" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${cfg.title}</text>
          <rect x="26" y="38" width="388" height="34" rx="8" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" />
          <text x="220" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#3b82f6">
            ${stage === 0 ? cfg.rawEq : cfg.factoredEq}
          </text>
          ${chips}
          <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
            ${stage >= 4 ? cfg.finalBanner : 'Bấm "▶ Bước tiếp theo" hoặc chọn từng cặp ước để lọc nghiệm nguyên dương!'}
          </text>
        `;
        el.querySelector('#vsf-info').innerHTML = stage < 2
          ? `<div>${cfg.stage01Info}</div>`
          : `<div>Đang soi ước <code>${cur.uv}</code> ⟹ Nghiệm <b>${cur.xy}</b> ${cur.valid ? '<b style="color:var(--primary)">✓ Hợp lệ</b>' : '<b style="color:var(--rose)">✗ Loại (không nguyên dương)</b>'} ${cur.extra || ''}</div>`;
      }

      window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; selIdx = cfg.bestIdx || 0; render(); };
      svg.onclick = (e) => { const g = e.target.closest('[data-i]'); if (g) { stage = 4; selIdx = parseInt(g.getAttribute('data-i'), 10); render(); } };
      btnsEl.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => { stage = 4; selIdx = parseInt(b.getAttribute('data-i'), 10); render(); }; });
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('302-2', 'Sàng Ước SFFT Bất Đối Xứng: (x + 5)(y + 3) = 60 Với Ràng Buộc x+5 ≥ 6, y+3 ≥ 4', [
    '🖼️ <b>Hình gốc Đề 2:</b> Phương trình <code>xy + 3x + 5y = 45</code> với <code>x, y</code> nguyên dương (<code>x ≥ 1, y ≥ 1</code>).',
    '👣 <b>Bước 1/4:</b> Cộng bù hằng số góc <code>3 × 5 = 15</code> vào hai vế ⇒ Đóng nhân tử <b>(x + 5)(y + 3) = 60</b>!',
    '🔎 <b>Bước 2/4:</b> Liệt kê các cặp ước của 60, nhưng chú ý điều kiện biên <code>x + 5 ≥ 6</code> và <code>y + 3 ≥ 4</code>!',
    '📐 <b>Bước 3/4:</b> Các cặp ước quá lệch như <code>(1,60), (4,15), (20,3)</code> làm <code>x ≤ 0</code> hoặc <code>y ≤ 0</code> nên bị gạch ĐỎ!',
    '🎯 <b>Đáp án Đề 2:</b> Chỉ còn đúng <b>4 cặp xanh lá</b>: <code>(1, 7), (5, 3), (7, 2), (10, 1)</code>!'
  ], makeSfftVar({
    title: 'Lọc Các Cặp Ước Của 60 Thỏa Mãn x + 5 ≥ 6 Và y + 3 ≥ 4',
    rawEq: 'Phương trình gốc: xy + 3x + 5y = 45  (x, y ∈ ℤ⁺)',
    factoredEq: 'Cộng bù +15 hai vế ⟺ (x + 5)(y + 3) = 60',
    stage01Info: 'Vì dấu trước 3x và 5y là dấu CỘNG nên x + 5 ≥ 6 và y + 3 ≥ 4 chặn bớt phần lớn các ước của 60!',
    finalBanner: '★ Đáp án: Có đúng 4 cặp nghiệm nguyên dương (1,7), (5,3), (7,2), (10,1)!',
    bestIdx: 1,
    pairs: [
      { lbl: '4×15', uv: 'u=4, v=15', xy: '(-1, 12) ✗', valid: false },
      { lbl: '6×10', uv: 'u=6, v=10', xy: '(1, 7) ✓', valid: true },
      { lbl: '10×6', uv: 'u=10, v=6', xy: '(5, 3) ✓', valid: true },
      { lbl: '12×5', uv: 'u=12, v=5', xy: '(7, 2) ✓', valid: true },
      { lbl: '15×4', uv: 'u=15, v=4', xy: '(10, 1) ✓', valid: true },
      { lbl: '20×3', uv: 'u=20, v=3', xy: '(15, 0) ✗', valid: false },
      { lbl: '30×2', uv: 'u=30, v=2', xy: '(25,-1) ✗', valid: false },
      { lbl: '5×12', uv: 'u=5, v=12', xy: '(0, 9) ✗', valid: false }
    ]
  }));

  regVar('302-3', 'SFFT Mang Dấu Trừ: (a − 5)(b − 3) = 24 — Kiểm Tra Cả Ước Dương & Bẫy Ước Âm', [
    '🖼️ <b>Hình gốc Đề 3:</b> Phương trình <code>ab − 3a − 5b = 9</code> với <code>a, b</code> nguyên dương.',
    '👣 <b>Bước 1/4:</b> Cộng bù <code>(−5)(−3) = +15</code> vào hai vế ⇒ <b>(a − 5)(b − 3) = 24</b>!',
    '🔎 <b>Bước 2/4:</b> Số <code>24 = 2³·3¹</code> có 8 ước dương — cả 8 ước dương đều cho <code>a &gt; 5, b &gt; 3</code> nguyên dương!',
    '⚠️ <b>Bước 3/4:</b> Kiểm tra bẫy ước ÂM: vì <code>a−5 ≥ −4</code> và <code>b−3 ≥ −2</code> nên tích hai số âm tối đa là <code>8 &lt; 24</code> (vô nghiệm âm)!',
    '🎯 <b>Đáp án Đề 3:</b> Có trọn vẹn <b>8 cặp nghiệm nguyên dương</b>!'
  ], makeSfftVar({
    title: '8 Cặp Ước Dương Hợp Lệ Của 24 (Nhánh Ước Âm Tối Đa (-4)(-2) = 8 < 24 Bị Loại)',
    rawEq: 'Phương trình gốc: ab − 3a − 5b = 9  (a, b ∈ ℤ⁺)',
    factoredEq: 'Cộng bù +15 hai vế ⟺ (a − 5)(b − 3) = 24',
    stage01Info: 'Khi nhân tử có dấu TRỪ (a − 5)(b − 3), luôn nhớ kiểm tra xem có cặp ước âm nào lọt qua điều kiện a, b ≥ 1 không!',
    finalBanner: '★ Đáp án: Đúng 8 cặp nghiệm nguyên dương (tất cả ước âm đều cho a ≤ 0 hoặc b ≤ 0)!',
    bestIdx: 0,
    pairs: [
      { lbl: '1×24', uv: '1 × 24', xy: '(6, 27) ✓', valid: true },
      { lbl: '2×12', uv: '2 × 12', xy: '(7, 15) ✓', valid: true },
      { lbl: '3×8', uv: '3 × 8', xy: '(8, 11) ✓', valid: true },
      { lbl: '4×6', uv: '4 × 6', xy: '(9, 9) ✓', valid: true },
      { lbl: '6×4', uv: '6 × 4', xy: '(11, 7) ✓', valid: true },
      { lbl: '8×3', uv: '8 × 3', xy: '(13, 6) ✓', valid: true },
      { lbl: '12×2', uv: '12 × 2', xy: '(17, 5) ✓', valid: true },
      { lbl: '-4×-6', uv: '-4 × -6', xy: '(1, -3) ✗', valid: false }
    ]
  }));

  regVar('302-4', 'Cực Đại Hóa Tổng x + y Trên Nhánh Hyperbol 1/x + 2/y = 1/4 ⇔ (x−4)(y−8) = 32', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tìm <code>max(x + y)</code> với <code>x, y ∈ ℤ⁺</code> thỏa <code>1/x + 2/y = 1/4</code>.',
    '👣 <b>Bước 1/4:</b> Quy đồng <code>xy − 8x − 4y = 0</code> rồi cộng bù <code>4 × 8 = 32</code> ⇒ <b>(x − 4)(y − 8) = 32</b>!',
    '🔎 <b>Bước 2/4:</b> Đặt <code>u = x − 4, v = y − 8</code> (<code>uv = 32</code>) ⇒ Tổng cần cực đại là <code>x + y = 12 + (u + v)</code>!',
    '📐 <b>Bước 3/4:</b> Tích không đổi <code>uv = 32</code> thì tổng <code>u + v</code> lớn nhất khi hai ước <b>xa nhau nhất</b>: <code>(1, 32)</code> hoặc <code>(32, 1)</code>!',
    '🎯 <b>Đáp án Đề 4:</b> <b>max(x + y) = 12 + 33 = 45</b> (đạt tại <code>(5, 40)</code> và <code>(36, 9)</code>)!'
  ], makeSfftVar({
    title: 'So Sánh Tổng x + y = 12 + (u + v) Qua 6 Cặp Ước Dương Của 32',
    rawEq: 'Phương trình phân thức: 1/x + 2/y = 1/4  ⟹  Tìm max(x + y)',
    factoredEq: 'Quy đồng & SFFT: (x − 4)(y − 8) = 32  (u·v = 32)',
    stage01Info: 'Khi tích u·v = 32 cố định, tổng u + v càng lớn khi hai thừa số u, v càng chênh lệch biên!',
    finalBanner: '★ Đáp án: max(x + y) = 45 tại hai điểm biên (x,y) = (5, 40) và (36, 9)!',
    bestIdx: 0,
    pairs: [
      { lbl: '1×32 ★', uv: 'u=1, v=32', xy: 'x+y = 45 ★', valid: true, extra: '→ (5, 40)' },
      { lbl: '2×16', uv: 'u=2, v=16', xy: 'x+y = 30', valid: true, extra: '→ (6, 24)' },
      { lbl: '4×8', uv: 'u=4, v=8', xy: 'x+y = 24', valid: true, extra: '→ (8, 16)' },
      { lbl: '8×4', uv: 'u=8, v=4', xy: 'x+y = 24', valid: true, extra: '→ (12, 12)' },
      { lbl: '16×2', uv: 'u=16, v=2', xy: 'x+y = 30', valid: true, extra: '→ (20, 10)' },
      { lbl: '32×1 ★', uv: 'u=32, v=1', xy: 'x+y = 45 ★', valid: true, extra: '→ (36, 9)' }
    ]
  }));

  // ==========================================================================
  // 303-2, 303-3, 303-4: MASS POINTS, CEVA & ROUTH 1/7 CENTRAL TRIANGLE
  // ==========================================================================
  function makeMassTriangleVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vmp-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="readout-box readout-mono" id="vmp-info"></div>
        </div>
      `;
      const svg = el.querySelector('#vmp-svg'), info = el.querySelector('#vmp-info');
      const A = [195, 28], B = [56, 206], C = [384, 206];
      const lerp = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
      const intersect = (P1, P2, P3, P4) => {
        const d = (P1[0]-P2[0])*(P3[1]-P4[1]) - (P1[1]-P2[1])*(P3[0]-P4[0]);
        const t = ((P1[0]-P3[0])*(P3[1]-P4[1]) - (P1[1]-P3[1])*(P3[0]-P4[0])) / d;
        return [P1[0] + t*(P2[0]-P1[0]), P1[1] + t*(P2[1]-P1[1])];
      };

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        if (cfg.routh) {
          const D = lerp(B, C, 1/3), E = lerp(C, A, 1/3), F = lerp(A, B, 1/3);
          const X = intersect(A, D, B, E), Y = intersect(B, E, C, F), Z = intersect(C, F, A, D);
          svg.innerHTML = `
            <polygon points="${A} ${B} ${C}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
            <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#3b82f6" stroke-width="1.8" />
            <line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#f59e0b" stroke-width="1.8" />
            <line x1="${C[0]}" y1="${C[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#8b5cf6" stroke-width="1.8" />
            ${st >= 2 ? `<polygon points="${A} ${B} ${Z}" fill="rgba(59,130,246,0.22)" />` : ''}
            ${st >= 3 ? `<polygon points="${X} ${Y} ${Z}" fill="rgba(16,185,129,0.48)" stroke="#10b981" stroke-width="2.5" />` : ''}
            <text x="${A[0]}" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">A</text>
            <text x="${B[0]-12}" y="212" font-size="12.5" font-weight="800" fill="var(--fg)">B</text>
            <text x="${C[0]+8}" y="212" font-size="12.5" font-weight="800" fill="var(--fg)">C</text>
            <text x="220" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
              ${st === 0 ? 'BD:DC = CE:EA = AF:FB = 1:2 | S(ABC) = 140 cm²' : (st < 4 ? 'Mỗi tam giác biên S(ABZ) = S(BCX) = S(CAY) = (2/7)·140 = 40 cm²' : '★ Tam giác lõi S(XYZ) = 140 − 3×40 = 20 cm² (= 1/7 S_ABC)!')}
            </text>
          `;
          info.innerHTML = `<div>${cfg.infos[st]}</div>`;
          return;
        }
        const D = lerp(B, C, cfg.tD), E = lerp(A, C, cfg.tE), F = lerp(A, B, cfg.tF);
        const P = intersect(A, D, B, E);
        svg.innerHTML = `
          <polygon points="${A} ${B} ${C}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
          ${st >= 3 && cfg.shadeABP ? `<polygon points="${A} ${B} ${P}" fill="rgba(16,185,129,0.34)" />` : ''}
          <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#3b82f6" stroke-width="2" />
          <line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#f59e0b" stroke-width="2" />
          ${cfg.showCF && st >= 2 ? `<line x1="${C[0]}" y1="${C[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#10b981" stroke-width="2.4" stroke-dasharray="5,3" /><circle cx="${F[0]}" cy="${F[1]}" r="5" fill="#10b981" /><text x="${F[0]-18}" y="${F[1]}" font-size="12.5" font-weight="900" fill="#10b981">F</text>` : ''}
          <circle cx="${P[0]}" cy="${P[1]}" r="5" fill="#ef4444" />
          <text x="${P[0]+8}" y="${P[1]-5}" font-size="12.5" font-weight="900" fill="#ef4444">P</text>
          <text x="${A[0]}" y="18" text-anchor="middle" font-size="12.5" font-weight="900" fill="#3b82f6">A ${st>=1?`[m=${cfg.mA}]`:''}</text>
          <text x="${B[0]}" y="224" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">B ${st>=1?`[m=${cfg.mB}]`:''}</text>
          <text x="${C[0]}" y="224" text-anchor="middle" font-size="12.5" font-weight="900" fill="#8b5cf6">C ${st>=1?`[m=${cfg.mC}]`:''}</text>
          <text x="${D[0]}" y="222" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">D</text>
          <text x="${E[0]+12}" y="${E[1]}" font-size="12" font-weight="800" fill="var(--muted)">E</text>
          <text x="220" y="243" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${st >= 3 ? cfg.ansText : cfg.initText}</text>
        `;
        info.innerHTML = `<div>${cfg.infos[st]}</div>`;
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('303-2', 'Tia Đồng Quy Thứ Ba CP — Mass Points & Định Lý Ceva Cho AF / FB = 6', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tam giác <code>ABC</code> có <code>BD:DC = 1:2</code> và <code>AE:EC = 3:1</code>, hai đường cắt nhau tại <code>P</code>.',
    '👣 <b>Bước 1/4:</b> Đặt khối lượng <code>m_C = 3</code> ⇒ Cân trên <code>BC</code> cho <code>m_B = 6</code>; cân trên <code>AC</code> cho <code>m_A = 1</code>!',
    '🔎 <b>Bước 2/4:</b> Nối tia thứ ba <code>CP</code> cắt cạnh <code>AB</code> tại điểm tựa cân bằng <code>F</code>!',
    '📐 <b>Bước 3/4:</b> Cân đòn bẩy trên thanh <code>AB</code>: <code>m_A · AF = m_B · FB ⇔ 1 · AF = 6 · FB</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Tỉ số <b>AF / FB = 6</b> (khớp Định lý Ceva <code>(1/2)·(1/3)·(AF/FB) = 1</code>)!'
  ], makeMassTriangleVar({
    tD: 1/3, tE: 3/4, tF: 6/7, mA: 1, mB: 6, mC: 3, showCF: true, shadeABP: false,
    initText: 'Cho BD:DC = 1:2 và AE:EC = 3:1 — Kéo dài CP cắt AB tại F',
    ansText: '★ Cân trên cạnh AB: AF / FB = m_B / m_A = 6 / 1 = 6!',
    infos: [
      'Hình ban đầu: Hai đường AD và BE cắt nhau tại P.',
      'Gán quả nặng: m_A = 1, m_B = 6, m_C = 3 đồng thời cân bằng cả D và E.',
      'Tia CP đi qua trọng tâm P nên cắt AB đúng tại trọng tâm F của cặp (A, B).',
      'Theo quy tắc đòn bẩy Archimedes: AF / FB = m_B / m_A = 6.',
      '★ Hoàn tất: AF / FB = 6!'
    ]
  }));

  regVar('303-3', 'Mass Points Không Đối Xứng: BD:DC = 2:3, CE:EA = 1:2, S(ABC) = 180 → S(ABP) = 60', [
    '🖼️ <b>Hình gốc Đề 3:</b> <code>S(ABC) = 180 cm²</code>, <code>BD:DC = 2:3</code>, <code>CE:EA = 1:2</code>, giao tại <code>P</code>.',
    '👣 <b>Bước 1/4:</b> Đặt <code>m_C = 2</code> ⇒ Cân cạnh <code>BC</code> (<code>2·BD = 3·DC</code>) cho <code>m_B = 3</code> (tổng <code>m_D = 5</code>)!',
    '🔎 <b>Bước 2/4:</b> Cân cạnh <code>CA</code> (<code>2·1 = m_A·2</code>) cho <code>m_A = 1</code> ⇒ Trên thanh <code>AD</code>: <code>AP : PD = m_D : m_A = 5 : 1</code>!',
    '📐 <b>Bước 3/4:</b> Diện tích <code>S(ABD) = (2/5) × 180 = 72 cm²</code>, và <code>S(ABP) = (5/6) × 72 = 60 cm²</code>!',
    '🎯 <b>Đáp án Đề 3:</b> <b>S(ABP) = 60 cm²</b> (công thức siêu tốc: <code>m_C / (m_A + m_B + m_C) × 180 = 2/6 × 180 = 60</code>)!'
  ], makeMassTriangleVar({
    tD: 2/5, tE: 2/3, tF: 3/4, mA: 1, mB: 3, mC: 2, showCF: false, shadeABP: true,
    initText: 'S(ABC) = 180 cm² | BD:DC = 2:3 | CE:EA = 1:2',
    ansText: '★ AP:PD = 5:1 & S(ABD) = 72 ⟹ S(ABP) = (5/6)×72 = 60 cm²!',
    infos: [
      'Cần tìm diện tích miền tam giác ABP.',
      'Chọn m_C = 2 để triệt tiêu mẫu số ở cả hai tỉ lệ 2:3 và 1:2 ⟹ m_B = 3, m_A = 1.',
      'Khối lượng gộp tại D là m_D = 3 + 2 = 5 ⟹ AP / AD = 5 / (5 + 1) = 5/6.',
      'S(ABD) = (2/5)·180 = 72 cm² ⟹ S(ABP) = (5/6)·72 = 60 cm².',
      '★ Đáp án cuối: S(ABP) = 60 cm²!'
    ]
  }));

  regVar('303-4', 'Tam Giác Lõi Trung Tâm 1/7 Của Routh — Feynman (S = 140 cm² → 20 cm²)', [
    '🖼️ <b>Hình gốc Đề 4:</b> Ba đường <code>AD, BE, CF</code> chia ba cạnh theo cùng tỉ lệ vòng <code>1 : 2</code> trên tam giác <code>140 cm²</code>.',
    '👣 <b>Bước 1/4:</b> Dùng Mass Points cho <code>P = AD ∩ BE</code>: đặt <code>m_C = 2 ⇒ m_A = 1, m_B = 4</code> ⇒ <code>AP : PD = 6 : 1</code>!',
    '🔎 <b>Bước 2/4:</b> Suy ra mảnh viền <code>S(ABP) = (6/7)·S(ABD) = (6/7)·(1/3)·140 = (2/7)·140 = 40 cm²</code>!',
    '📐 <b>Bước 3/4:</b> Do đối xứng xoay vòng, 3 tam giác phủ ngoài <code>△ABP, △BCQ, △CAR</code> rời nhau và mỗi mảnh rộng đúng <code>(2/7)·140 = 40 cm²</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Tam giác lõi ở giữa <code>S(PQR) = 140 − 3 × 40 = <b>20 cm²</b></code> (đúng bằng <code>1/7 S_ABC</code>)!'
  ], makeMassTriangleVar({
    routh: true,
    infos: [
      'Ba đường chia ba các cạnh cắt nhau tạo thành tam giác lõi XYZ ở trung tâm.',
      'Đặt m_C = 1 ⟹ m_B = 2 (vì BD:DC = 1:2) và m_F trên AB suy ra tỉ số đoạn cắt 3 : 3 : 1 trên mỗi đường!',
      'Mỗi một trong 3 tam giác biên không giao nhau chiếm đúng 2/7 diện tích tam giác lớn (= 40 cm²).',
      'Trừ đi 3 tam giác biên: 1 − 3 × (2/7) = 1/7 diện tích tam giác ABC!',
      '★ Đáp án Định lý Routh 1/7: S(XYZ) = 140 / 7 = 20 cm²!'
    ]
  }));

  // ==========================================================================
  // 304-2, 304-3, 304-4: GEOMETRIC & DISCRETE PROBABILITY ENGINE
  // ==========================================================================
  regVar('304-2', 'Miền Xác Suất Hình Học x + y ≥ 4 Trên Hình Vuông [0, 6]² → P = 7/9', [
    '🖼️ <b>Hình gốc Đề 2:</b> Chọn ngẫu nhiên điểm <code>(x, y)</code> trong hình vuông <code>[0, 6] × [0, 6]</code> (diện tích <code>36</code>).',
    '👣 <b>Bước 1/4:</b> Vẽ đường biên <code>x + y = 4</code> nối điểm <code>(4, 0)</code> và <code>(0, 4)</code>.',
    '🔎 <b>Bước 2/4:</b> Miền thất bại <code>x + y &lt; 4</code> ở góc gốc tọa độ là tam giác vuông cân cạnh <code>4</code> có diện tích <code>½ × 4 × 4 = 8</code>!',
    '📐 <b>Bước 3/4:</b> Lấy diện tích hình vuông trừ phần bù: <code>S_thỏa = 36 − 8 = 28</code>.',
    '🎯 <b>Đáp án Đề 2:</b> Xác suất <code>P(x + y ≥ 4) = 28 / 36 = <b>7/9</b></code> (≈ 77.78%)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vgp2-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Ngưỡng tổng <code>x + y ≥ c</code>: <b id="vgp2-cl" class="readout-mono">c = 4</b></span>
          <button id="vgp2-4" class="btn btn-primary">🎯 Chốt c = 4 (P = 7/9)</button>
        </div>
        <input id="vgp2-c" type="range" min="1" max="6" value="4" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vgp2-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vgp2-svg'), cIn = el.querySelector('#vgp2-c');
    function render() {
      const c = parseInt(cIn.value, 10), fail = 0.5 * c * c, good = 36 - fail;
      el.querySelector('#vgp2-cl').textContent = `c = ${c}`;
      const ox = 56, oy = 24, sz = 174, sc = sz / 6;
      let grid = '';
      for (let g = 1; g < 6; g++) {
        grid += `<line x1="${(ox + g * sc).toFixed(1)}" y1="${oy}" x2="${(ox + g * sc).toFixed(1)}" y2="${oy + sz}" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="2,2" />`;
        grid += `<line x1="${ox}" y1="${(oy + g * sc).toFixed(1)}" x2="${ox + sz}" y2="${(oy + g * sc).toFixed(1)}" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="2,2" />`;
      }
      svg.innerHTML = `
        <rect x="${ox}" y="${oy}" width="${sz}" height="${sz}" fill="${stage >= 2 ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="var(--fg)" stroke-width="2" />
        ${grid}
        ${stage >= 1 ? `
          <polygon points="${ox},${oy+sz} ${(ox+c*sc).toFixed(1)},${oy+sz} ${ox},${(oy+sz-c*sc).toFixed(1)}" fill="rgba(239,68,68,0.40)" stroke="#ef4444" stroke-width="2" />
          <circle cx="${(ox+c*sc).toFixed(1)}" cy="${oy+sz}" r="4" fill="#ef4444" stroke="#fff" stroke-width="1.2" />
          <circle cx="${ox}" cy="${(oy+sz-c*sc).toFixed(1)}" r="4" fill="#ef4444" stroke="#fff" stroke-width="1.2" />
          <text x="${(ox + c*sc*0.34).toFixed(1)}" y="${(oy + sz - c*sc*0.24).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="850" fill="#ef4444">−${fail}</text>
        ` : ''}
        ${stage >= 2 ? `<text x="${ox + sz*0.66}" y="${oy + sz*0.38}" text-anchor="middle" font-size="12.2" font-weight="900" fill="#10b981">S = ${good}</text>` : ''}
        <text x="${ox-8}" y="${oy+sz+4}" text-anchor="end" font-size="11" fill="var(--muted)">(0,0)</text>
        <text x="${ox+sz+6}" y="${oy+sz+4}" font-size="11" fill="var(--muted)">(6,0)</text>
        <text x="${ox-8}" y="${oy+10}" text-anchor="end" font-size="11" fill="var(--muted)">(0,6)</text>

        <rect x="262" y="42" width="160" height="136" rx="10" fill="var(--card)" stroke="${c===4 && stage>=3 ? '#10b981' : 'var(--border)'}" stroke-width="1.6" />
        <text x="342" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="#38bdf8">TỶ SỐ DIỆN TÍCH</text>
        <text x="342" y="94" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--fg)">Ω = 6 × 6 = 36</text>
        <text x="342" y="118" text-anchor="middle" font-size="11.8" font-weight="800" fill="#ef4444">Góc loại = ½·${c}² = ${fail}</text>
        <text x="342" y="152" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">P = ${good}/36 ${c===4 ? '= 7/9 ★' : ''}</text>

        <text x="220" y="232" text-anchor="middle" font-size="12.8" font-weight="900" fill="#10b981">
          ${stage < 2 ? 'Không gian mẫu: Hình vuông [0, 6] × [0, 6] có diện tích 36' : `P(x + y ≥ ${c}) = (36 − ${fail}) / 36 = ${good}/36 ${c===4 ? '= 7/9 ★' : ''}`}
        </text>
      `;
      el.querySelector('#vgp2-info').innerHTML = `<div>Tam giác góc thất bại = <b>${fail}</b> | Miền xanh thỏa mãn = <b style="color:var(--primary)">${good} / 36</b></div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; cIn.value = 4; render(); };
    cIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vgp2-4').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('304-3', 'Lưới 5 × 5 Hai Hộp Thẻ {1..5} × {6..10} — Biến Cố Đối Tích Lẻ 6/25 → Chẵn 19/25', [
    '🖼️ <b>Hình gốc Đề 3 (Chuyên Tuyên Quang 2025–2026):</b> Hộp I <code>{1,2,3,4,5}</code> × Hộp II <code>{6,7,8,9,10}</code> tạo thành lưới <code>25</code> ô đồng khả năng.',
    '👣 <b>Bước 1/4:</b> Tích hai số là LẺ khi và chỉ khi <b>cả hai thẻ đều LẺ</b>!',
    '🔎 <b>Bước 2/4:</b> Hộp I có <code>3</code> thẻ lẻ <code>{1,3,5}</code>; Hộp II có <code>2</code> thẻ lẻ <code>{7,9}</code> ⇒ Chỉ có đúng <code>3 × 2 = 6</code> ô đỏ tích lẻ!',
    '📐 <b>Bước 3/4:</b> Mọi ô còn lại trên bảng 25 ô đều cho tích CHẴN: <code>25 − 6 = 19</code> ô xanh!',
    '🎯 <b>Đáp án Đề 3:</b> Xác suất tích chẵn = <code>1 − 6/25 = <b>19/25</b></code> (= 0.76)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vbx-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vbx-info"></div></div>`;
    const A = [1, 2, 3, 4, 5], B = [6, 7, 8, 9, 10];
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      let cells = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const prod = A[r] * B[c], even = prod % 2 === 0;
        const x = 116 + c * 46, y = 26 + r * 36;
        let fill = 'var(--card)';
        if (st >= 2 && !even) fill = 'rgba(239,68,68,0.36)';
        if (st >= 3 && even) fill = 'rgba(16,185,129,0.32)';
        cells += `
          <rect x="${x}" y="${y}" width="42" height="32" rx="5" fill="${fill}" stroke="var(--border)" />
          <text x="${x + 21}" y="${y + 21}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${A[r]}×${B[c]}</text>
        `;
      }
      el.querySelector('#vbx-svg').innerHTML = `
        ${cells}
        <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${st < 2 ? 'Không gian mẫu: 5 × 5 = 25 cặp thẻ rút ngẫu nhiên' : `25 ô − 6 ô Lẻ (Đỏ) = 19 ô Chẵn (Xanh) ⟹ P = 19/25 ★`}
        </text>
      `;
      el.querySelector('#vbx-info').innerHTML = `<div>Tích lẻ: <b>6/25</b> (3 lẻ Hộp I × 2 lẻ Hộp II) | Tích chẵn: <b style="color:var(--primary)">19/25 (76%)</b></div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('304-4', 'Tam Giác Tọa Độ Bẻ Gậy Ngẫu Nhiên Tại 2 Điểm (x, y) → Lõi Tam Giác Giữa = 1/4', [
    '🖼️ <b>Hình gốc Đề 4:</b> Chọn 2 điểm bẻ <code>x, y ∈ (0, 1)</code> trên hình vuông đơn vị <code>[0, 1]²</code>.',
    '👣 <b>Bước 1/4:</b> Xét nửa dưới <code>x &lt; y</code> (diện tích <code>1/2</code>): ba đoạn gậy là <code>x</code>, <code>y − x</code> và <code>1 − y</code>.',
    '🔎 <b>Bước 2/4:</b> Ba đoạn lập thành tam giác ⇔ mỗi đoạn <code>&lt; 1/2</code> ⇔ <code>x &lt; 1/2</code>, <code>y &gt; 1/2</code> và <code>y − x &lt; 1/2</code>!',
    '📐 <b>Bước 3/4:</b> Ba đường trung bình chia nửa hình vuông thành 4 tam giác bằng nhau — chỉ đúng <b>1 tam giác ở tâm</b> thỏa mãn (diện tích <code>1/8</code>)!',
    '🎯 <b>Đáp án Đề 4:</b> Gộp đối xứng cả hai nửa <code>x &lt; y</code> và <code>x &gt; y</code>: <code>2 × 1/8 = <b>1/4</b></code> (25%)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vst-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vst-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const ox = 130, oy = 20, sz = 180, h = sz / 2;
      el.querySelector('#vst-svg').innerHTML = `
        <rect x="${ox}" y="${oy}" width="${sz}" height="${sz}" fill="var(--card)" stroke="var(--fg)" stroke-width="2" />
        <line x1="${ox}" y1="${oy+sz}" x2="${ox+sz}" y2="${oy}" stroke="var(--muted)" stroke-dasharray="4,3" />
        ${st >= 2 ? `
          <polygon points="${ox},${oy+h} ${ox+h},${oy+h} ${ox+h},${oy+sz}" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="2.2" />
          ${st >= 3 ? `<polygon points="${ox+h},${oy} ${ox+h},${oy+h} ${ox+sz},${oy+h}" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="2.2" />` : ''}
        ` : ''}
        <text x="220" y="228" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${st < 2 ? 'Miền (x, y) ∈ [0, 1]² — Ba đoạn gậy phải đều nhỏ hơn 1/2' : 'Hai tam giác xanh ở tâm chiếm 1/8 + 1/8 = 1/4 diện tích hình vuông ★'}
        </text>
      `;
      el.querySelector('#vst-info').innerHTML = `<div>${st < 3 ? 'Mỗi nửa hình vuông (x < y và y < x) bị chia làm 4 tam giác con bằng nhau.' : '★ Xác suất ghép được tam giác = 2 × (1/8) = <b>1/4 (25%)</b>!'}</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 305-2, 305-3, 305-4: BOUNDARY AM-GM & TITU INEQUALITY CURVE ENGINE
  // ==========================================================================
  function makeCurveMinVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vcv-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>${cfg.varName}: <b id="vcv-xl" class="readout-mono"></b></span>
            <button id="vcv-opt" class="btn btn-primary">🎯 Đưa về Điểm Rơi Tối Ưu</button>
          </div>
          <input id="vcv-x" type="range" min="0" max="100" value="50" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vcv-info"></div>
        </div>
      `;
      let stage = 0;
      const svg = el.querySelector('#vcv-svg'), xIn = el.querySelector('#vcv-x');
      function render() {
        const p = parseInt(xIn.value, 10) / 100;
        const x = cfg.xMin + p * (cfg.xMax - cfg.xMin);
        const y = cfg.fn(x);
        el.querySelector('#vcv-xl').textContent = `${x.toFixed(2)} → Giá trị = ${y.toFixed(3)}`;
        const sx = (v) => 48 + ((v - cfg.plotX0) / (cfg.plotX1 - cfg.plotX0)) * 356;
        const sy = (v) => 196 - ((v - cfg.plotY0) / (cfg.plotY1 - cfg.plotY0)) * 150;
        let pts = '';
        for (let i = 0; i <= 80; i++) {
          const xv = cfg.xMin + (i / 80) * (cfg.xMax - cfg.xMin);
          const yv = Math.min(cfg.plotY1, cfg.fn(xv));
          pts += `${sx(xv).toFixed(1)},${sy(yv).toFixed(1)} `;
        }
        const optPx = sx(cfg.xOpt), optPy = sy(cfg.yOpt);
        const curPx = sx(x), curPy = sy(Math.min(cfg.plotY1, y));

        svg.innerHTML = `
          <text x="220" y="22" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--fg)">${cfg.title}</text>
          <line x1="48" y1="196" x2="408" y2="196" stroke="var(--border)" stroke-width="1.5" />
          <line x1="48" y1="36" x2="48" y2="196" stroke="var(--border)" stroke-width="1.5" />
          ${cfg.trapY && stage >= 2 ? `
            <line x1="48" y1="${sy(cfg.trapY).toFixed(1)}" x2="404" y2="${sy(cfg.trapY).toFixed(1)}" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5,3" />
            <text x="398" y="${(sy(cfg.trapY) - 5).toFixed(1)}" text-anchor="end" font-size="12" font-weight="800" fill="#ef4444">${cfg.trapLabel}</text>
          ` : ''}
          <polyline points="${pts}" fill="none" stroke="#3b82f6" stroke-width="2.6" />
          ${stage >= 3 ? `
            <line x1="48" y1="${optPy.toFixed(1)}" x2="404" y2="${optPy.toFixed(1)}" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4,3" />
            <circle cx="${optPx.toFixed(1)}" cy="${optPy.toFixed(1)}" r="6" fill="#10b981" />
          ` : ''}
          <circle cx="${curPx.toFixed(1)}" cy="${curPy.toFixed(1)}" r="5.5" fill="#f59e0b" stroke="#fff" stroke-width="1.5" />
          <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
            ${stage >= 3 ? cfg.ansBanner : 'Kéo chấm cam dọc đường cong để tìm đáy thấp nhất!'}
          </text>
        `;
        el.querySelector('#vcv-info').innerHTML = `<div>Tại <code>${cfg.varShort} = ${x.toFixed(2)}</code> ⟹ Giá trị biểu thức = <b style="color:var(--primary)">${y.toFixed(3)}</b> ${Math.abs(x - cfg.xOpt) < 0.04 ? '★ (ĐẠT CỰC TIỂU!)' : ''}</div>`;
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = st;
        const pct = Math.round(((cfg.stageX[st] - cfg.xMin) / (cfg.xMax - cfg.xMin)) * 100);
        xIn.value = Math.max(0, Math.min(100, pct));
        render();
      };
      xIn.oninput = () => { stage = 4; render(); };
      el.querySelector('#vcv-opt').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('305-2', 'Kỹ Thuật Tách Điểm Rơi Tại Biên x = 3: A = (x + 9/x) + 3x ≥ 6 + 9 = 15', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tìm GTNN của <code>A = 4x + 9/x</code> trên miền bị chặn <code>x ≥ 3</code>.',
    '👣 <b>Bước 1/4:</b> Trên miền <code>x ≥ 3</code>, nhánh đường cong dốc lên đơn điệu khi <code>x</code> tăng từ 3 trở đi!',
    '🚫 <b>Bước 2/4:</b> Bẫy Cauchy mù quáng <code>2√(4x·9/x) = 12</code> (vạch đỏ) — dấu bằng đòi <code>x = 1.5 &lt; 3</code> (bất khả thi)!',
    '📐 <b>Bước 3/4:</b> Tách hệ số khớp biên <code>x = 3</code>: <code>A = (x + 9/x) + 3x ≥ 2√9 + 3(3) = 6 + 9 = 15</code>!',
    '🎯 <b>Đáp án Đề 2:</b> <b>A<sub>min</sub> = 15</b> đạt chính xác tại biên <b>x = 3</b>!'
  ], makeCurveMinVar({
    title: 'Đồ Thị A(x) = 4x + 9/x Trên Miền Hợp Lệ x ∈ [3, 6] (Cực Tiểu Tự Do x=1.5 Bị Cấm)',
    varName: 'Biến x (≥ 3)', varShort: 'x',
    xMin: 3.0, xMax: 6.0, plotX0: 2.7, plotX1: 6.2, plotY0: 10, plotY1: 27,
    xOpt: 3.0, yOpt: 15.0, trapY: 12.0, trapLabel: 'Bẫy Cauchy = 12 (x=1.5 ∉ [3,∞))',
    stageX: [4.5, 3.8, 3.5, 3.0, 3.0],
    fn: (x) => 4 * x + 9 / x,
    ansBanner: '★ Đáp án: A_min = 15 đạt tại biên x = 3!'
  }));

  regVar('305-3', 'Đồng Bộ Hóa Hệ Số a + 2b = 8 Trước Khi Dùng Titu: Q = 2/a + 9/b ≥ 4', [
    '🖼️ <b>Hình gốc Đề 3:</b> Cho <code>a + 2b = 8</code> (<code>a, b &gt; 0</code>). Tìm GTNN của <code>Q = 2/a + 9/b</code>.',
    '👣 <b>Bước 1/4:</b> Để mẫu số khớp đúng tổng <code>a + 2b</code>, nhân tử và mẫu của phân thức sau với <code>2</code>: <code>9/b = 18 / (2b)</code>!',
    '🔎 <b>Bước 2/4:</b> Viết thành bình phương đẹp: <code>Q = (√2)²/a + (3√2)²/(2b)</code>.',
    '📐 <b>Bước 3/4:</b> Áp dụng Titu: <code>Q ≥ (√2 + 3√2)² / (a + 2b) = (4√2)² / 8 = 32 / 8 = 4</code>!',
    '🎯 <b>Đáp án Đề 3:</b> <b>Q<sub>min</sub> = 4</b> đạt tại điểm rơi <b>(a = 2, b = 3)</b>!'
  ], makeCurveMinVar({
    title: 'Đồ Thị Q(a) = 2/a + 18/(8 − a) Với Ràng Buộc Lệch a + 2b = 8',
    varName: 'Biến a (với b = (8−a)/2)', varShort: 'a',
    xMin: 0.7, xMax: 6.5, plotX0: 0.4, plotX1: 6.8, plotY0: 3.2, plotY1: 11,
    xOpt: 2.0, yOpt: 4.0, trapY: null, trapLabel: '',
    stageX: [3.5, 4.0, 2.8, 2.0, 2.0],
    fn: (a) => 2 / a + 18 / (8 - a),
    ansBanner: '★ Đáp án: Q_min = 4 đạt tại (a = 2, b = 3)!'
  }));

  regVar('305-4', 'Tách Ngược Dấu P = x² + y² + 5/(xy) Với x + y = 2 → Điểm Rơi x = y = 1 (P_min = 7)', [
    '🖼️ <b>Hình gốc Đề 4:</b> Cho <code>x, y &gt; 0</code> thỏa <code>x + y = 2</code>. Tìm GTNN của <code>P = x² + y² + 5/(xy)</code>.',
    '👣 <b>Bước 1/4:</b> Biến đổi theo tích <code>t = xy ∈ (0, 1]</code>: <code>x² + y² = 4 − 2t</code> ⇒ <code>P(t) = 4 − 2t + 5/t</code>!',
    '🚫 <b>Bước 2/4:</b> Nếu ghép Cauchy trực tiếp <code>4 − 2t + 5/t</code> sẽ bị lệch vì <code>−2t</code> mang dấu TRỪ!',
    '📐 <b>Bước 3/4:</b> Tách <code>5/t = 2/t + 3/t</code>: tại <code>t ≤ 1</code> ta có <code>(2/t − 2t) ≥ 0</code> và <code>3/t ≥ 3</code> ⇒ <code>P ≥ 4 + 0 + 3 = 7</code>!',
    '🎯 <b>Đáp án Đề 4:</b> <b>P<sub>min</sub> = 7</b> đạt tại <b>x = y = 1</b> (<code>t = xy = 1</code>)!'
  ], makeCurveMinVar({
    title: 'Đồ Thị P(x) = x² + (2−x)² + 5/[x(2−x)] Trên Khoảng (0, 2)',
    varName: 'Biến x (với y = 2 − x)', varShort: 'x',
    xMin: 0.35, xMax: 1.65, plotX0: 0.2, plotX1: 1.8, plotY0: 6, plotY1: 16,
    xOpt: 1.0, yOpt: 7.0, trapY: null, trapLabel: '',
    stageX: [0.55, 0.7, 1.25, 1.0, 1.0],
    fn: (x) => x * x + (2 - x) * (2 - x) + 5 / (x * (2 - x)),
    ansBanner: '★ Đáp án: P_min = 7 đạt tại tâm đối xứng x = y = 1!'
  }));

  // ==========================================================================
  // 306-2, 306-3, 306-4: 2-PILE NIM, CHOCOLATE INVARIANT & POWER-OF-2 NIM
  // ==========================================================================
  regVar('306-2', 'Trò Chơi Nim 2 Đống Sỏi (15, 9) — Chiến Thuật Phản Chiếu Đưa Về (9, 9)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Đống 1 có <code>15</code> viên sỏi, Đống 2 có <code>9</code> viên sỏi. An đi trước.',
    '👣 <b>Bước 1/4:</b> Trạng thái Tử huyệt (L-position) của Nim 2 đống chính là khi <b>hai đống BẰNG NHAU</b> <code>(k, k)</code> (XOR = 0)!',
    '🔎 <b>Bước 2/4:</b> Từ <code>(15, 9)</code>, An chỉ cần bốc <code>15 − 9 = 6</code> viên ở Đống 1 để ép bàn chơi về trạng thái cân bằng <code>(9, 9)</code>!',
    '📐 <b>Bước 3/4:</b> Sau đó dù Bình bốc <code>m</code> viên ở đống nào, An luôn bốc <code>m</code> viên ở đống kia để giữ hai đống bằng nhau mãi tới <code>(0, 0)</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Nước đầu tiên duy nhất đảm bảo thắng là bốc <b>6 viên ở Đống 1</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vn2-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thử nước đi đầu từ Đống 1: <b id="vn2-ml" class="readout-mono">Bốc 6 viên</b></span>
          <button id="vn2-6" class="btn btn-primary">🎯 Bốc 6 viên → (9, 9)</button>
        </div>
        <input id="vn2-m" type="range" min="0" max="15" value="0" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vn2-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vn2-svg'), mIn = el.querySelector('#vn2-m');
    function render() {
      const take = parseInt(mIn.value, 10), p1 = 15 - take, p2 = 9, win = (p1 === p2);
      const S = window.SVG_SPRITES;
      el.querySelector('#vn2-ml').textContent = take === 0 ? 'Chưa bốc (0)' : `Bốc ${take} viên → Còn (${p1}, 9)`;
      let row1 = '', row2 = '';
      for (let i = 0; i < p1; i++) row1 += S.pebble(62 + i * 21, 82, 8.8, 5.8, win ? '#34d399' : '#60a5fa');
      for (let i = 0; i < p2; i++) row2 += S.pebble(62 + i * 21, 154, 8.8, 5.8, '#34d399');
      svg.innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Hai Đống Sỏi Nim: Đống 1 (${p1} viên) vs Đống 2 (${p2} viên)</text>
        <rect x="46" y="64" width="${Math.max(18, p1 * 21 + 12)}" height="36" rx="8" fill="${win ? 'rgba(16,185,129,0.22)' : 'rgba(59,130,246,0.18)'}" stroke="#3b82f6" stroke-width="1.8" />
        ${row1}
        <text x="52" y="56" font-size="12.5" font-weight="800" fill="#3b82f6">Đống 1: ${p1} viên ${take>0?`(đã bốc ${take})`:''}</text>
        <rect x="46" y="136" width="${p2 * 21 + 12}" height="36" rx="8" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8" />
        ${row2}
        <text x="52" y="128" font-size="12.5" font-weight="800" fill="#10b981">Đống 2: 9 viên</text>
        <text x="220" y="214" text-anchor="middle" font-size="13" font-weight="900" fill="${win ? '#10b981' : 'var(--amber)'}">
          ${take === 0 ? 'Trạng thái ban đầu (15, 9) lệch nhau 6 viên' : (win ? '✓ CÂN BẰNG (9, 9) — Tổng Nim XOR = 0 (Thế thắng tuyệt đối ★)' : `Còn lệch (${p1}, 9) — Đối thủ sẽ phản công cân bằng lại!`)}
        </text>
      `;
      el.querySelector('#vn2-info').innerHTML = `<div>Hiệu hai đống sau nước đi: <b>|${p1} − 9| = ${Math.abs(p1 - 9)}</b> ${win ? '<b style="color:var(--primary)">✓ Cân bằng!</b>' : ''}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; mIn.value = st >= 2 ? 6 : 0; render(); };
    mIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vn2-6').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('306-3', 'Bất Biến Bẻ Thanh Sô-Cô-La 6 × 8 (48 Ô) — Mỗi Lượt Luôn Tăng Đúng +1 Mảnh', [
    '🖼️ <b>Hình gốc Đề 3:</b> Thanh sô-cô-la nguyên khối <code>6 × 8 = 48</code> ô vuông (hiện đang là <code>1</code> mảnh lớn).',
    '👣 <b>Bước 1/4:</b> Nhát bẻ 1 chia thanh lớn thành <code>2</code> mảnh; nhát bẻ 2 trên một mảnh bất kỳ nâng tổng số mảnh lên <code>3</code>!',
    '🔎 <b>Bước 2/4:</b> Phát hiện bất biến tuyệt đối: Dù bẻ ngang hay dọc ở mảnh nào, <b>1 nhát bẻ luôn tăng số mảnh thêm đúng +1</b>!',
    '📐 <b>Bước 3/4:</b> Từ <code>1</code> mảnh ban đầu muốn tách rời hết thành <code>48</code> ô đơn cần đúng <code>48 − 1 = 47</code> lượt bẻ!',
    '🎯 <b>Đáp án Đề 3:</b> Luôn kết thúc sau đúng <b>47 lượt</b> (số lẻ ⇒ Người đi trước chắc chắn đi nước cuối và THẮNG)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vch-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số nhát đã bẻ: <b id="vch-kl" class="readout-mono">0 / 47</b></span>
          <button id="vch-47" class="btn btn-primary">⚡ Bẻ rời toàn bộ (47 nhát)</button>
        </div>
        <input id="vch-k" type="range" min="0" max="47" value="0" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vch-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vch-svg'), kIn = el.querySelector('#vch-k');
    function render() {
      const k = parseInt(kIn.value, 10), pieces = 1 + k;
      el.querySelector('#vch-kl').textContent = `${k} nhát → ${pieces} mảnh`;
      let cells = '';
      for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) {
        const idx = r * 8 + c;
        const separated = idx < k;
        const x = 92 + c * 31 + (separated ? (c % 2) * 2.5 : 0);
        const y = 24 + r * 27 + (separated ? (r % 2) * 2.5 : 0);
        cells += window.SVG_SPRITES.chocolateTile(x, y, 27, 23, k === 47, separated);
      }
      svg.innerHTML = `
        ${cells}
        <text x="220" y="220" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          Số mảnh = 1 + Số nhát bẻ = 1 + ${k} = ${pieces} mảnh ${k===47 ? '(Đủ 48 ô rời sau 47 nhát ★)' : ''}
        </text>
      `;
      el.querySelector('#vch-info').innerHTML = `<div>Bất biến: <code>Số nhát bẻ = 48 − 1 = <b style="color:var(--primary)">47 lượt</b></code> (không phụ thuộc cách chơi!).</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { kIn.value = [0, 2, 12, 30, 47][st]; render(); };
    kIn.oninput = render;
    el.querySelector('#vch-47').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('306-4', 'Trò Chơi Bốc Lũy Thừa Của 2 (1, 2, 4, 8...) Trên 2027 Viên Sỏi — Bất Biến Mod 3', [
    '🖼️ <b>Hình gốc Đề 4:</b> Có <code>2027</code> viên sỏi; mỗi lượt chỉ được bốc <code>2ᵏ ∈ {1, 2, 4, 8, 16, ...}</code> viên.',
    '👣 <b>Bước 1/4:</b> Kiểm tra các số nhỏ: <code>0 (L)</code>, <code>1 (W)</code>, <code>2 (W)</code>, nhưng tại <b>3</b> chỉ bốc được 1 hoặc 2 (đều dẫn tới W) ⇒ <b>3 là Tử huyệt (L)</b>!',
    '🔎 <b>Bước 2/4:</b> Mọi lũy thừa <code>2ᵏ</code> đều <b>không chia hết cho 3</b> (<code>2ᵏ mod 3 ∈ {1, 2}</code>)!',
    '📐 <b>Bước 3/4:</b> Do đó các bội số của 3 (<code>0, 3, 6, 9, ..., 2025</code>) chính là toàn bộ các chốt Tử huyệt (L)!',
    '🎯 <b>Đáp án Đề 4:</b> Vì <code>2027 ≡ 2 (mod 3)</code>, nước đi thắng nhỏ nhất của An là bốc <b>2 viên</b> (ép về <code>2025 ⋮ 3</code>; lưu ý bốc 8, 32... cũng thắng nhưng <b>2</b> là nhỏ nhất)!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vp2-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vp2-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const S = window.SVG_SPRITES || null;
      let nodes = '';
      for (let i = 0; i <= 12; i++) {
        const x = 18 + i * 31.8, isL = (i % 3 === 0);
        const show = st >= 2 || (st === 1 && i <= 3);
        nodes += `
          <rect x="${x.toFixed(1)}" y="50" width="28" height="44" rx="6"
            fill="${!show ? 'var(--card)' : (isL ? 'rgba(239,68,68,0.32)' : 'rgba(16,185,129,0.28)')}"
            stroke="${!show ? 'var(--border)' : (isL ? '#ef4444' : '#10b981')}" stroke-width="1.8" />
          <text x="${(x+14).toFixed(1)}" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${i}</text>
          <text x="${(x+14).toFixed(1)}" y="87" text-anchor="middle" font-size="12" font-weight="900" fill="${isL ? '#ef4444' : '#10b981'}">${show ? (isL ? 'L' : 'W') : '?'}</text>
        `;
      }
      const pebbleGroup = S ? `
        <rect x="44" y="106" width="96" height="34" rx="8" fill="rgba(148,163,184,0.10)" stroke="var(--border)" stroke-dasharray="4 3" />
        ${S.pebble(64, 123, 9.5, 7, '#64748b')}
        ${S.pebble(92, 123, 9.5, 7, '#94a3b8')}
        ${S.pebble(120, 123, 9.5, 7, '#64748b')}
        <text x="155" y="127" text-anchor="middle" font-size="13" font-weight="900" fill="var(--muted)">···</text>
        <rect x="170" y="106" width="96" height="34" rx="8" fill="rgba(148,163,184,0.10)" stroke="var(--border)" stroke-dasharray="4 3" />
        ${S.pebble(190, 123, 9.5, 7, '#94a3b8')}
        ${S.pebble(218, 123, 9.5, 7, '#64748b')}
        ${S.pebble(246, 123, 9.5, 7, '#94a3b8')}
        <text x="282" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">+</text>
        <rect x="298" y="106" width="98" height="34" rx="8" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6" />
        ${S.pebble(322, 123, 10, 7.5, '#10b981')}
        ${S.pebble(352, 123, 10, 7.5, '#10b981')}
        <text x="380" y="127" text-anchor="middle" font-size="11.2" font-weight="900" fill="#10b981">dư 2</text>
      ` : '';
      el.querySelector('#vp2-svg').innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Bảng Trạng Thái Bốc 2ᵏ Viên Sỏi — Chu Kỳ Tử Huyệt Mod 3</text>
        ${nodes}
        ${pebbleGroup}
        <text x="220" y="172" text-anchor="middle" font-size="12.6" font-weight="800" fill="#3b82f6">Mọi lũy thừa 2ᵏ ≡ 1 hoặc 2 (mod 3) — Không bao giờ chia hết cho 3!</text>
        <text x="220" y="208" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${st >= 3 ? '★ 2027 = 3×675 + 2 ⟹ Bốc nhỏ nhất 2¹ = 2 viên để khóa Bình vào 2025 (L)!' : 'Quan sát quy luật các ô L màu đỏ xuất hiện cách đều 3 bước!'}
        </text>
      `;
      el.querySelector('#vp2-info').innerHTML = `<div>2027 chia 3 dư 2 → Bốc <b>2 viên</b> (lũy thừa nhỏ nhất chia 3 dư 2) đưa về <code>2025 ⋮ 3</code>!</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 307-2, 307-3, 307-4: TWIN PRIME SIEVE, ISOSCELES TRIANGLES & DERANGEMENTS
  // ==========================================================================
  regVar('307-2', 'Sàng 6 Ứng Viên N = k² − 1 Tận Cùng 99 — Bẫy 91 = 7×13 & Nghiệm Duy Nhất 3599', [
    '🖼️ <b>Hình gốc Đề 2 (2025 AMC 8 Câu 23):</b> Tìm số 4 chữ số tận cùng <code>99</code>, dạng <code>k² − 1</code> và là tích 2 số nguyên tố.',
    '👣 <b>Bước 1/4:</b> <code>N = k² − 1</code> tận cùng <code>99 ⇒ k²</code> tận cùng <code>00 ⇒ k ∈ {40, 50, 60, 70, 80, 90}</code> (chỉ có 6 ứng viên!).',
    '🔎 <b>Bước 2/4:</b> Viết <code>N = (k − 1)(k + 1)</code>: cả <code>k − 1</code> và <code>k + 1</code> phải là <b>cặp số nguyên tố sinh đôi</b>!',
    '⚠️ <b>Bước 3/4:</b> Cẩn thận bẫy <code>k = 90 → 89 × 91</code>: số <code>91 = 7 × 13</code> là HỢP SỐ nên 8099 có 3 thừa số nguyên tố (Loại)!',
    '🎯 <b>Đáp án Đề 2:</b> Duy nhất <b>1 số</b> thỏa mãn là <code>k = 60 ⇒ 3599 = 59 × 61</code>!'
  ], function (el) {
    const cands = [
      { k: 40, n: 1599, f: '39 × 41 (39 = 3×13 ✗)', ok: false },
      { k: 50, n: 2499, f: '49 × 51 (49=7², 51=3×17 ✗)', ok: false },
      { k: 60, n: 3599, f: '59 × 61 (Cặp nguyên tố ★)', ok: true },
      { k: 70, n: 4899, f: '69 × 71 (69 = 3×23 ✗)', ok: false },
      { k: 80, n: 6399, f: '79 × 81 (81 = 3⁴ ✗)', ok: false },
      { k: 90, n: 8099, f: '89 × 91 (BẪY: 91 = 7×13 ✗)', ok: false }
    ];
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vtp-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vtp-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      let rows = '';
      cands.forEach((c, i) => {
        const y = 38 + i * 33;
        const rev = st >= 2;
        rows += `
          <rect x="26" y="${y}" width="388" height="28" rx="6"
            fill="${!rev ? 'var(--card)' : (c.ok ? 'rgba(16,185,129,0.30)' : 'rgba(239,68,68,0.16)')}"
            stroke="${!rev ? 'var(--border)' : (c.ok ? '#10b981' : '#ef4444')}" stroke-width="${c.ok && rev ? 2.2 : 1.2}" />
          <text x="40" y="${y + 19}" font-size="12.2" font-weight="800" fill="var(--fg)">k=${c.k} → N=${c.n}</text>
          <text x="402" y="${y + 19}" text-anchor="end" font-size="12.2" font-weight="800" fill="${!rev ? 'var(--muted)' : (c.ok ? '#10b981' : '#ef4444')}">${st >= 1 ? c.f : '?'}</text>
        `;
      });
      el.querySelector('#vtp-svg').innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Sàng 6 Ứng Viên 4 Chữ Số N = k² − 1 Tận Cùng Bằng 99</text>
        ${rows}
      `;
      el.querySelector('#vtp-info').innerHTML = `<div>${st < 3 ? 'Kiểm tra tính nguyên tố của từng cặp (k−1) và (k+1).' : '★ Duy nhất <b>1 số</b> hợp lệ: <b>3599 = 59 × 61</b> (nhớ tránh bẫy 91 = 7×13)!'}</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('307-3', 'Phân Hoạch 2 Nhánh Tam Giác Cân Cạnh Dài Nhất 2025 → 2025 + 1012 = 3037', [
    '🖼️ <b>Hình gốc Đề 3 (2025 AMC 10A Câu 3):</b> Đếm tam giác cân cạnh nguyên dương có cạnh dài nhất bằng <code>2025</code>.',
    '👣 <b>Bước 1/4:</b> Nhánh 1 — Hai cạnh bên cùng bằng <code>2025</code>: bộ <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code> ⇒ Có đủ <b>2025</b> tam giác (gồm cả tam giác đều)!',
    '🔎 <b>Bước 2/4:</b> Nhánh 2 — Đáy duy nhất dài <code>2025</code>: bộ <code>(a, a, 2025)</code> với <code>a &lt; 2025</code> (tách riêng để không đếm trùng tam giác đều!).',
    '📐 <b>Bước 3/4:</b> Bất đẳng thức tam giác <code>a + a &gt; 2025 ⇔ a ≥ 1013</code> ⇒ <code>a ∈ {1013..2024}</code> có <code>2024 − 1013 + 1 = 1012</code> tam giác!',
    '🎯 <b>Đáp án Đề 3:</b> Tổng hai nhánh rời nhau = <code>2025 + 1012 = <b>3037 tam giác</b></code>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vis-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vis-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      el.querySelector('#vis-svg').innerHTML = `
        <rect x="24" y="34" width="186" height="142" rx="10" fill="${st>=1?'rgba(59,130,246,0.18)':'var(--card)'}" stroke="#3b82f6" stroke-width="2" />
        <text x="117" y="58" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3b82f6">Nhánh 1: (2025, 2025, b)</text>
        <polygon points="117,74 82,142 152,142" fill="rgba(59,130,246,0.30)" stroke="#3b82f6" stroke-width="2" />
        <text x="117" y="164" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${st>=1 ? 'b ∈ {1..2025} → 2025 hình' : 'Hai cạnh bên = 2025'}</text>

        <rect x="230" y="34" width="186" height="142" rx="10" fill="${st>=3?'rgba(16,185,129,0.18)':'var(--card)'}" stroke="#10b981" stroke-width="2" />
        <text x="323" y="58" text-anchor="middle" font-size="12.5" font-weight="800" fill="#10b981">Nhánh 2: (a, a, 2025)</text>
        <polygon points="323,98 265,142 381,142" fill="rgba(16,185,129,0.30)" stroke="#10b981" stroke-width="2" />
        <text x="323" y="164" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">${st>=3 ? 'a ∈ {1013..2024} → 1012 hình' : 'Cạnh đáy = 2025 (a < 2025)'}</text>

        <text x="220" y="214" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">
          ${st >= 4 ? '★ Tổng cộng: 2025 + 1012 = 3037 tam giác cân (Không trùng tam giác đều)!' : 'Tách chặt a < 2025 ở Nhánh 2 để tam giác đều (2025,2025,2025) chỉ tính 1 lần!'}
        </text>
      `;
      el.querySelector('#vis-info').innerHTML = `<div>Nhánh 1: <b>2025</b> | Nhánh 2 (<code>2a &gt; 2025, a ≤ 2024</code>): <b>1012</b> | Tổng = <b style="color:var(--primary)">3037</b></div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('307-4', 'Ma Trận 24 Hoán Vị Của 4 Chiếc Mũ — Lọc 9 Hoán Vị Mất Thứ Tự (!4 = D₄ = 9)', [
    '🖼️ <b>Hình gốc Đề 4:</b> 4 bạn nhận ngẫu nhiên 4 chiếc mũ <code>(1, 2, 3, 4)</code> (tổng cộng <code>4! = 24</code> hoán vị).',
    '👣 <b>Bước 1/4:</b> Gạch bỏ mọi hoán vị có điểm bất động (<code>pᵢ = i</code>, tức có người nhận đúng mũ của mình)!',
    '🔎 <b>Bước 2/4:</b> Theo Bù trừ PIE: <code>24 − 4×6 + 6×2 − 4×1 + 1 = 24 − 24 + 12 − 4 + 1 = 9</code>!',
    '📐 <b>Bước 3/4:</b> Xét cấu trúc chu trình: <code>6</code> chu trình dài 4 + <code>3</code> cặp hoán đổi đôi <code>(ab)(cd)</code> = <b>9 cấu hình xanh</b>!',
    '🎯 <b>Đáp án Đề 4:</b> Có đúng <b>D₄ = 9 cách phát mũ</b> không ai trùng mũ của mình!'
  ], function (el) {
    const perms = [
      '1234','1243','1324','1342','1423','1432',
      '2134','2143','2314','2341','2413','2431',
      '3124','3142','3214','3241','3412','3421',
      '4123','4132','4213','4231','4312','4321'
    ];
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vdr-svg" viewBox="0 0 440 262" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vdr-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const S = window.SVG_SPRITES || null;
      const hatsShelf = S ? [1, 2, 3, 4].map((hNum, idx) => {
        const hx = 82 + idx * 92;
        return S.hat(hx, 39, 0.92, st >= 2, '#' + hNum);
      }).join('') : '';
      let cells = '';
      perms.forEach((p, idx) => {
        const r = Math.floor(idx / 6), c = idx % 6;
        const x = 22 + c * 67, y = 58 + r * 38;
        const der = p[0]!=='1' && p[1]!=='2' && p[2]!=='3' && p[3]!=='4';
        let fill = 'var(--card)', stroke = 'var(--border)';
        if (st >= 2) {
          fill = der ? 'rgba(16,185,129,0.34)' : 'rgba(239,68,68,0.15)';
          stroke = der ? '#10b981' : '#ef4444';
        }
        cells += `
          <rect x="${x}" y="${y}" width="61" height="31" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${der && st>=2 ? 2.2 : 1.1}" />
          <text x="${x + 30.5}" y="${y + 20.5}" text-anchor="middle" font-size="12.4" font-weight="800" fill="var(--fg)">${p}</text>
        `;
      });
      el.querySelector('#vdr-svg').innerHTML = `
        <text x="220" y="19" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--fg)">Toàn Bộ 4! = 24 Hoán Vị 4 Chiếc Mũ — Lọc 9 Cấu Hình Mất Thứ Tự (Xanh Lá)</text>
        ${hatsShelf}
        ${cells}
        <text x="220" y="238" text-anchor="middle" font-size="11.5" font-weight="900" fill="#10b981">
          ${st < 2 ? 'Mỗi ô là thứ tự mũ phát cho (Người 1, 2, 3, 4)' : '★ Đúng 9 ô xanh lá hợp lệ: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321!'}
        </text>
      `;
      el.querySelector('#vdr-info').innerHTML = `<div>Công thức mất thứ tự: <code>D₄ = 4!(1 − 1/1! + 1/2! − 1/3! + 1/4!) = <b style="color:var(--primary)">9 cách</b></code></div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 308-2, 308-3, 308-4: SPERNER ANTICHAIN, MEAN=2*MEDIAN & MAX MEDIAN-OF-MEDIANS
  // ==========================================================================
  regVar('308-2', 'Biểu Đồ Hệ Số Nhị Thức Giữa C(n, ⌊n/2⌋) ≥ 100 → n_min = 9 Ngôn Ngữ (2024 AMC 10B)', [
    '🖼️ <b>Hình gốc Đề 2:</b> Cần tạo ra <code>100</code> tập con cỡ <code>k</code> đôi một không bao hàm nhau từ <code>n</code> ngôn ngữ.',
    '👣 <b>Bước 1/4:</b> Hai tập con cùng cỡ <code>k</code> hễ khác nhau là tự khắc mỗi tập có 1 ngôn ngữ tập kia không biết ⇒ Cần <code>C(n, k) ≥ 100</code>!',
    '🔎 <b>Bước 2/4:</b> Với mỗi <code>n</code>, số tập con đạt đỉnh cao nhất tại <code>k = ⌊n/2⌋</code>. Tại <code>n = 8</code>: <code>C(8, 4) = 70 &lt; 100</code> (chưa chạm vạch 100)!',
    '📐 <b>Bước 3/4:</b> Tăng lên <code>n = 9</code> (với <code>k = 4</code> hoặc <code>5</code>): <code>C(9, 4) = 126 ≥ 100</code> vượt qua vạch mục tiêu!',
    '🎯 <b>Đáp án Đề 2:</b> Số ngôn ngữ tối thiểu là <b>n = 9</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vsp-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vsp-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const ns = [5, 6, 7, 8, 9, 10];
      let bars = '';
      ns.forEach((n, idx) => {
        const val = nCr(n, Math.floor(n / 2));
        const h = Math.min(150, (val / 260) * 150);
        const x = 48 + idx * 58, y = 192 - h;
        const hit = n === 9 && st >= 3;
        bars += `
          <rect x="${x}" y="${y.toFixed(1)}" width="40" height="${h.toFixed(1)}" rx="5"
            fill="${val >= 100 ? (hit ? 'rgba(16,185,129,0.5)' : 'rgba(16,185,129,0.28)') : 'rgba(239,68,68,0.26)'}"
            stroke="${val >= 100 ? '#10b981' : '#ef4444'}" stroke-width="${hit ? 2.6 : 1.5}" />
          <text x="${x+20}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${st >= 1 ? val : '?'}</text>
          <text x="${x+20}" y="210" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">n=${n}</text>
        `;
      });
      const y100 = 192 - (100 / 260) * 150;
      el.querySelector('#vsp-svg').innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đỉnh Tổ Hợp C(n, ⌊n/2⌋) So Với Ngưỡng 100 Học Sinh</text>
        <line x1="36" y1="${y100.toFixed(1)}" x2="404" y2="${y100.toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3" />
        <text x="402" y="${(y100 - 5).toFixed(1)}" text-anchor="end" font-size="12" font-weight="800" fill="#f59e0b">Mục tiêu = 100</text>
        ${bars}
        <text x="220" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${st>=3 ? '★ C(8,4) = 70 < 100 nhưng C(9,4) = 126 ≥ 100 ⟹ n_min = 9!' : 'So sánh sức chứa tập con cực đại theo số ngôn ngữ n'}</text>
      `;
      el.querySelector('#vsp-info').innerHTML = `<div>Định lý Sperner: Tập phản xích lớn nhất của tập n phần tử có lực lượng <code>C(n, ⌊n/2⌋)</code>.</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('308-3', 'Thanh Trượt Chèn Số N Vào [2, 6, 7, 7, 28] Để Trung Bình Cộng = 2 × Trung Vị → N = 34', [
    '🖼️ <b>Hình gốc Đề 3 (2025 AMC 8 Câu 14):</b> Dãy gốc 5 số <code>[2, 6, 7, 7, 28]</code> có tổng bằng <code>50</code>.',
    '👣 <b>Bước 1/4:</b> Khi chèn <code>N ≥ 7</code>, hai số đứng giữa (vị trí 3 và 4) của dãy 6 số luôn khóa cứng là <code>(7, 7)</code> ⇒ <b>Trung vị = 7</b>!',
    '🔎 <b>Bước 2/4:</b> Để Trung bình cộng gấp đôi Trung vị, ta cần <code>TBC = 2 × 7 = 14</code> ⇒ Tổng 6 số phải bằng <code>6 × 14 = 84</code>!',
    '📐 <b>Bước 3/4:</b> Thử kéo <code>N &lt; 7</code>: các nhánh khác đều dẫn tới mâu thuẫn miền (<code>N = 1.6 ∉ [6,7)</code> và <code>N = 28 ∉ (-∞,6)</code>).',
    '🎯 <b>Đáp án Đề 3:</b> Giá trị duy nhất thỏa mãn là <code>N = 84 − 50 = <b>34</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vmd-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thử chèn số: <b id="vmd-nl" class="readout-mono">N = 34</b></span>
          <button id="vmd-34" class="btn btn-primary">🎯 Chốt N = 34 (TBC = 14 = 2×7)</button>
        </div>
        <input id="vmd-n" type="range" min="0" max="42" value="12" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vmd-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vmd-svg'), nIn = el.querySelector('#vmd-n');
    function render() {
      const N = parseInt(nIn.value, 10);
      const arr = [2, 6, 7, 7, 28, N].sort((a, b) => a - b);
      const med = (arr[2] + arr[3]) / 2, mean = (50 + N) / 6, ok = Math.abs(mean - 2 * med) < 1e-6;
      el.querySelector('#vmd-nl').textContent = `N = ${N}`;
      const boxes = arr.map((v, i) => {
        const x = 28 + i * 65, mid = (i === 2 || i === 3);
        return `
          <rect x="${x}" y="68" width="56" height="46" rx="8"
            fill="${v === N ? 'rgba(245,158,11,0.34)' : (mid ? 'rgba(59,130,246,0.25)' : 'var(--card)')}"
            stroke="${mid ? '#3b82f6' : 'var(--border)'}" stroke-width="${mid ? 2.4 : 1.3}" />
          <text x="${x + 28}" y="97" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${stage === 0 && v === N ? 'N?' : v}</text>
        `;
      }).join('');
      svg.innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Dãy 6 Số Đã Sắp Xếp (2 Ô Giữa Quyết Định Trung Vị)</text>
        ${boxes}
        <text x="220" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">
          ${stage === 0 ? 'Tổng 5 số gốc = 50 | Cần tìm N sao cho TBC = 2 × Trung vị' : `Trung vị = ${med.toFixed(1)}  |  2 × Trung vị = ${(2*med).toFixed(1)}  |  TBC = ${mean.toFixed(2)}`}
        </text>
        <text x="220" y="198" text-anchor="middle" font-size="13.5" font-weight="900" fill="${ok && stage > 0 ? '#10b981' : 'var(--amber)'}">
          ${ok && stage > 0 ? '✓ KHỚP TUYỆT ĐỐI: TBC (14) = 2 × Trung vị (7) tại N = 34 ★' : 'Kéo thanh trượt N tới khi TBC chạm đúng 2 × Trung vị!'}
        </text>
      `;
      el.querySelector('#vmd-info').innerHTML = `<div>Tổng 6 số = <code>50 + ${N} = ${50 + N}</code> ⟹ TBC = <b>${mean.toFixed(2)}</b> vs <code>2 × Med = <b>${(2 * med).toFixed(2)}</b></code></div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; nIn.value = [12, 15, 22, 34, 34][st]; render(); };
    nIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vmd-34').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('308-4', 'Đối Ngẫu Cực Đại Trung Vị Của 5 Trung Vị Trên Bảng 5×5 — Khối Góc Phải-Dưới 3×3 → M_max = 17', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tìm giá trị <b>LỚN NHẤT</b> của trung vị <code>M</code> của 5 trung vị từ tập <code>{1..25}</code>.',
    '👣 <b>Bước 1/4:</b> Sắp mỗi hàng tăng dần và cột trung vị (cột 3) tăng dần ⇒ <code>M</code> nằm ở tâm <code>(3, 3)</code>.',
    '🔎 <b>Bước 2/4:</b> Khóa khối góc <b>dưới-bên phải 3 × 3</b> (9 ô màu xanh lá): cả 9 ô này đều <code>≥ M</code>!',
    '📐 <b>Bước 3/4:</b> Để tồn tại 9 số khác nhau từ <code>{1..25}</code> đều <code>≥ M</code>, số <code>M</code> tối đa chỉ có thể là <code>25 − 9 + 1 = 17</code> (tập <code>{17..25}</code>)!',
    '🎯 <b>Đáp án Đề 4:</b> <b>M<sub>max</sub> = 17</b> (cấu hình đối xứng tuyệt đẹp với <code>M<sub>min</sub> = 9</code> qua tâm <code>13</code>: <code>9 + 17 = 26</code>)!'
  ], function (el) {
    const optGrid = [
      [1, 2, 9, 10, 11],
      [3, 4, 12, 13, 14],
      [5, 6, 17, 18, 19],
      [7, 8, 20, 21, 22],
      [15, 16, 23, 24, 25]
    ];
    const natGrid = [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25]
    ];
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vm25-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vm25-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const G = st >= 3 ? optGrid : natGrid;
      let cells = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const x = 95 + c * 50, y = 26 + r * 36;
        const inBR = r >= 2 && c >= 2;
        const isCenter = r === 2 && c === 2;
        let fill = 'var(--card)', stroke = 'var(--border)';
        if (st >= 2 && inBR) { fill = 'rgba(16,185,129,0.32)'; stroke = '#10b981'; }
        if (isCenter && st >= 1) { stroke = '#f59e0b'; }
        cells += `
          <rect x="${x}" y="${y}" width="45" height="31" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isCenter ? 2.6 : 1.3}" />
          <text x="${x + 22.5}" y="${y + 21}" text-anchor="middle" font-size="12.5" font-weight="${c===2?'900':'700'}" fill="var(--fg)">${G[r][c]}</text>
        `;
      }
      el.querySelector('#vm25-svg').innerHTML = `
        ${cells}
        <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${st < 2 ? 'Cột 3 là 5 trung vị — Tâm (3,3) là Trung vị của 5 trung vị M' : `9 ô góc dưới-phải ≥ M ⟹ M ≤ 25 − 8 = 17 ${st>=3 ? '(Đạt M_max = 17 ★)' : ''}`}
        </text>
      `;
      el.querySelector('#vm25-info').innerHTML = `<div>Dãy 5 trung vị tối ưu: <code>[9, 12, <b>17</b>, 20, 23]</code> ⟹ <b style="color:var(--primary)">M_max = 17</b></div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });
})();


/* ==========================================================================
   PART 2B — GRADE 9 INTERACTIVE VARIANT VISUALIZERS (401-2..4 -> 408-2..4)
   + GLOBAL VARIANT DISPATCHER (window.mountVisualizer)
   ========================================================================== */
(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY;
  const VCAP = window.VARIANT_STAGE_CAPTIONS;

  function regVar(key, title, caps, mountFn) {
    VCAP[key] = { title, caps };
    VREG[key] = mountFn;
  }

  // ==========================================================================
  // 401-2, 401-3, 401-4: VIETA & NEWTON POWER-SUM ESCALATOR ENGINE
  // ==========================================================================
  function makeVietaVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vvt-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Bậc tổng lũy thừa mở khóa: <b id="vvt-kl" class="readout-mono"></b></span>
            <div style="display:flex;gap:4px;">
              ${cfg.steps.map((s, idx) => `<button type="button" data-k="${idx}" class="btn stepper-btn">${s.tag}</button>`).join('')}
            </div>
          </div>
          <div class="readout-box readout-mono" id="vvt-info"></div>
        </div>
      `;
      let unlocked = 0;
      const svg = el.querySelector('#vvt-svg');
      function render() {
        el.querySelector('#vvt-kl').textContent = unlocked === 0 ? 'Khởi tạo Viète' : cfg.steps[unlocked - 1].tag;
        const n = cfg.steps.length, cw = (392 - (n - 1) * 6) / n;
        let cards = '';
        cfg.steps.forEach((s, idx) => {
          const x = 24 + idx * (cw + 6), show = idx < unlocked;
          const isLast = idx === n - 1 && show;
          cards += `
            <rect x="${x.toFixed(1)}" y="56" width="${cw.toFixed(1)}" height="106" rx="8"
              fill="${isLast ? 'rgba(16,185,129,0.32)' : (show ? 'rgba(59,130,246,0.18)' : 'var(--card)')}"
              stroke="${isLast ? '#10b981' : (show ? '#3b82f6' : 'var(--border)')}" stroke-width="${isLast ? 2.4 : 1.4}" />
            <text x="${(x + cw / 2).toFixed(1)}" y="80" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">${s.tag}</text>
            <text x="${(x + cw / 2).toFixed(1)}" y="114" text-anchor="middle" font-size="15" font-weight="900" fill="${isLast ? '#10b981' : 'var(--fg)'}">${show ? s.val : '?'}</text>
            <text x="${(x + cw / 2).toFixed(1)}" y="144" text-anchor="middle" font-size="12" fill="var(--muted)">${show ? s.sub : '...'}</text>
          `;
        });
        svg.innerHTML = `
          <text x="220" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${cfg.title}</text>
          <text x="220" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">${cfg.vietaLine}</text>
          ${cards}
          <text x="220" y="198" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--fg)">${cfg.recurLine}</text>
          <text x="220" y="228" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
            ${unlocked >= n ? cfg.finalLine : 'Bấm "▶ Bước tiếp theo" hoặc chọn từng bậc S_k để leo thang Newton!'}
          </text>
        `;
        el.querySelector('#vvt-info').innerHTML = `<div>${unlocked === 0 ? cfg.initInfo : cfg.steps[unlocked - 1].desc}</div>`;
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        unlocked = Math.min(cfg.steps.length, st === 0 ? 0 : (st === 4 ? cfg.steps.length : st));
        if (st === 3 && cfg.steps.length === 5) unlocked = 4;
        render();
      };
      el.querySelectorAll('[data-k]').forEach(b => {
        b.onclick = () => { unlocked = parseInt(b.getAttribute('data-k'), 10) + 1; render(); };
      });
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('401-2', 'Thang Truy Hồi Newton Bậc 5: Sₙ = 4·Sₙ₋₁ − Sₙ₋₂ → S₅ = 724', [
    '🖼️ <b>Hình gốc Đề 2:</b> Phương trình <code>x² − 4x + 1 = 0</code> có <code>x₁ + x₂ = 4, x₁x₂ = 1</code>. Tính <code>S₅ = x₁⁵ + x₂⁵</code>.',
    '👣 <b>Bước 1/4:</b> Khởi tạo <code>S₁ = 4</code> và <code>S₂ = 4² − 2(1) = 14</code>.',
    '🔎 <b>Bước 2/4:</b> Nhân <code>xⁿ⁻²</code> vào phương trình gốc thu được truy hồi vàng <code>Sₙ = 4·Sₙ₋₁ − Sₙ₋₂</code> ⇒ <code>S₃ = 52</code>.',
    '📐 <b>Bước 3/4:</b> Nâng lên bậc 4: <code>S₄ = 4(52) − 14 = 194</code> (kết quả Bài Mẫu).',
    '🎯 <b>Đáp án Đề 2:</b> Nâng tiếp một nhịp lên bậc 5: <code>S₅ = 4(194) − 52 = 776 − 52 = <b>724</b></code>!'
  ], makeVietaVar({
    title: 'Leo Thang Tổng Lũy Thừa Nghiệm x² − 4x + 1 = 0 Tới Bậc 5',
    vietaLine: 'Định lý Viète: S₁ = x₁ + x₂ = 4  |  P = x₁x₂ = 1',
    recurLine: 'Hệ thức truy hồi tuyến tính: Sₙ = 4·Sₙ₋₁ − 1·Sₙ₋₂',
    finalLine: '★ Đáp án: x₁⁵ + x₂⁵ = 4 × 194 − 52 = 724!',
    initInfo: 'Không bao giờ khai triển (2 ± √3)⁵ — dùng truy hồi chỉ mất 15 giây!',
    steps: [
      { tag: 'S₁', val: '4', sub: 'Viète', desc: 'S₁ = x₁ + x₂ = 4.' },
      { tag: 'S₂', val: '14', sub: '4² − 2', desc: 'S₂ = S₁² − 2P = 16 − 2 = 14.' },
      { tag: 'S₃', val: '52', sub: '4·14 − 4', desc: 'S₃ = 4·S₂ − S₁ = 56 − 4 = 52.' },
      { tag: 'S₄', val: '194', sub: '4·52 − 14', desc: 'S₄ = 4·S₃ − S₂ = 208 − 14 = 194.' },
      { tag: 'S₅ ★', val: '724', sub: '4·194 − 52', desc: '★ S₅ = 4·194 − 52 = 776 − 52 = 724!' }
    ]
  }));

  regVar('401-3', 'Khử Bất Đối Xứng Viète: 5x₂³ − 2x₂² = x₂⁴ (Từ x² − 5x + 2 = 0) → S₄ = 433', [
    '🖼️ <b>Hình gốc Đề 3:</b> Cho <code>x² − 5x + 2 = 0</code>. Tính biểu thức lệch bậc <code>M = x₁⁴ + 5x₂³ − 2x₂²</code>.',
    '👣 <b>Bước 1/4:</b> Phát hiện bẫy: <code>x₂² = 5x₂ − 2</code> ⇒ Nhân cả hai vế với <code>x₂²</code> được ngay <b>x₂⁴ = 5x₂³ − 2x₂²</b>!',
    '🔎 <b>Bước 2/4:</b> Thay vào <code>M</code> biến biểu thức lệch về đối xứng thuần khiết: <code>M = x₁⁴ + x₂⁴ = S₄</code>!',
    '📐 <b>Bước 3/4:</b> Tính nhanh với <code>S₁ = 5, P = 2</code>: <code>S₂ = 5² − 2(2) = 21</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Bình phương thêm 1 lần: <code>S₄ = S₂² − 2P² = 21² − 2(4) = 441 − 8 = <b>433</b></code>!'
  ], makeVietaVar({
    title: 'Hóa Giải Biểu Thức Lệch x₁⁴ + (5x₂³ − 2x₂²) Về Đối Xứng S₄',
    vietaLine: 'Vì x₂² − 5x₂ + 2 = 0 ⟹ 5x₂³ − 2x₂² = x₂⁴ ⟹ M = x₁⁴ + x₂⁴!',
    recurLine: 'Viète: x₁ + x₂ = 5, x₁x₂ = 2  |  S₄ = S₂² − 2(x₁x₂)²',
    finalLine: '★ Đáp án: M = S₄ = 21² − 2(2²) = 441 − 8 = 433!',
    initInfo: 'Hễ thấy biểu thức Viète lệch hai nghiệm, hãy dùng chính phương trình bậc hai gốc để hạ/nâng bậc!',
    steps: [
      { tag: 'Khử lệch', val: 'x₂⁴', sub: '5x₂³−2x₂²', desc: 'Nhân x₂² vào 5x₂ − 2 = x₂² biến cụm lệch thành đúng x₂⁴!' },
      { tag: 'S₁, P', val: '5; 2', sub: 'Viète', desc: 'Tổng S₁ = 5 và Tích P = 2.' },
      { tag: 'S₂', val: '21', sub: '5² − 2·2', desc: 'S₂ = x₁² + x₂² = 25 − 4 = 21.' },
      { tag: 'M = S₄ ★', val: '433', sub: '21² − 8', desc: '★ S₄ = S₂² − 2P² = 441 − 8 = 433!' }
    ]
  }));

  regVar('401-4', 'Quy Đồng Phân Thức Lệch Bậc x₁³/x₂ + x₂³/x₁ = S₄ / P = 1016 / 2 = 508', [
    '🖼️ <b>Hình gốc Đề 4:</b> Cho <code>x² − 6x + 2 = 0</code>. Tính <code>K = x₁³/x₂ + x₂³/x₁</code>.',
    '👣 <b>Bước 1/4:</b> Quy đồng mẫu số chung <code>x₁x₂ = P = 2</code>: <code>K = (x₁⁴ + x₂⁴) / (x₁x₂) = S₄ / 2</code>!',
    '🔎 <b>Bước 2/4:</b> Từ Viète <code>S₁ = 6, P = 2</code> ⇒ Tính bậc hai <code>S₂ = 6² − 2(2) = 32</code>.',
    '📐 <b>Bước 3/4:</b> Tính bậc bốn <code>S₄ = S₂² − 2P² = 32² − 2(4) = 1024 − 8 = 1016</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Chia cho mẫu số <code>P = 2</code>: <code>K = 1016 / 2 = <b>508</b></code>!'
  ], makeVietaVar({
    title: 'Quy Đồng K = (x₁⁴ + x₂⁴) / (x₁x₂) Trên Phương Trình x² − 6x + 2 = 0',
    vietaLine: 'Định lý Viète: S₁ = x₁ + x₂ = 6  |  P = x₁x₂ = 2',
    recurLine: 'K = S₄ / P  với  S₄ = S₂² − 2P²',
    finalLine: '★ Đáp án: K = 1016 / 2 = 508!',
    initInfo: 'Quy đồng mẫu thức ngay lập tức đẩy tử số lên tổng lũy thừa bậc 4 đối xứng!',
    steps: [
      { tag: 'S₁, P', val: '6; 2', sub: 'Viète', desc: 'Tổng nghiệm = 6, Tích nghiệm = 2.' },
      { tag: 'S₂', val: '32', sub: '6² − 4', desc: 'S₂ = 36 − 4 = 32.' },
      { tag: 'S₄', val: '1016', sub: '32² − 8', desc: 'S₄ = 1024 − 8 = 1016 (nhớ trừ 2P² = 8 chứ không phải 2P = 4!).' },
      { tag: 'K ★', val: '508', sub: '1016 / 2', desc: '★ K = S₄ / P = 1016 / 2 = 508!' }
    ]
  }));

  // ==========================================================================
  // 402-2, 402-3, 402-4: DESCARTES TANGENT CIRCLES ON A LINE ENGINE
  // ==========================================================================
  function makeTangentCirclesVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vtc-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="readout-box readout-mono" id="vtc-info"></div>
        </div>
      `;
      const svg = el.querySelector('#vtc-svg'), info = el.querySelector('#vtc-info');
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        const gy = 198, sc = cfg.scale;
        const R1 = cfg.R1 * sc, R2 = cfg.R2 * sc, r = cfg.r * sc;
        const x1 = cfg.ox, x2 = x1 + 2 * Math.sqrt(R1 * R2);
        const xm = x1 + 2 * Math.sqrt(R1 * r);
        const S = window.SVG_SPRITES;
        let extraBall = '';
        if (cfg.r2) {
          const r2p = cfg.r2 * sc, x2b = x1 + 2 * Math.sqrt(R1 * r2p);
          if (st >= 2) {
            extraBall = S.steelBall(x2b, gy - r2p, Math.max(3.5, r2p), '#ef4444');
          }
        }
        svg.innerHTML = `
          <rect x="20" y="${gy}" width="400" height="5.5" rx="2.5" fill="#475569" />
          <line x1="20" y1="${gy}" x2="420" y2="${gy}" stroke="var(--fg)" stroke-width="2.2" />
          ${S.spokedWheel(x1, gy - R1, R1, '#3b82f6')}
          ${S.spokedWheel(x2, gy - R2, R2, '#8b5cf6')}
          ${S.steelBall(xm, gy - r, Math.max(4, r), '#10b981')}
          ${extraBall}
          ${st >= 1 ? `<line x1="${x1.toFixed(1)}" y1="${(gy - R1).toFixed(1)}" x2="${x2.toFixed(1)}" y2="${(gy - R2).toFixed(1)}" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5,3" />` : ''}
          <text x="${x1.toFixed(1)}" y="${(gy - R1 - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">R₁=${cfg.lbl1}</text>
          <text x="${x2.toFixed(1)}" y="${(gy - R2 - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#8b5cf6">R₂=${cfg.lbl2}</text>
          <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${st >= 3 ? cfg.ansBanner : cfg.formulaLine}</text>
        `;
        info.innerHTML = `<div>${cfg.infos[st]}</div>`;
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('402-2', 'Hai Bánh Xe Bán Kính R₁ = 16, R₂ = 9 & Viên Bi Khe Giữa r = 144/49', [
    '🖼️ <b>Hình gốc Đề 2:</b> Hai đường tròn <code>R₁ = 16 cm</code>, <code>R₂ = 9 cm</code> tiếp xúc ngoài trên mặt bàn phẳng.',
    '👣 <b>Bước 1/4:</b> Đoạn tiếp tuyến chung trên mặt bàn dài <code>2√(16 × 9) = 2 × 12 = 24 cm</code>.',
    '🔎 <b>Bước 2/4:</b> Áp dụng hệ thức nghịch đảo căn: <code>1/√r = 1/√16 + 1/√9 = 1/4 + 1/3 = 7/12</code>!',
    '📐 <b>Bước 3/4:</b> Nghịch đảo được <code>√r = 12/7</code>.',
    '🎯 <b>Đáp án Đề 2:</b> Bình phương hai vế chốt <code>r = (12/7)² = <b>144/49 cm</b></code>!'
  ], makeTangentCirclesVar({
    R1: 16, R2: 9, r: 144/49, scale: 5.2, ox: 120, lbl1: '16', lbl2: '9',
    formulaLine: 'Hệ thức tiếp tuyến chung: 1/√r = 1/√R₁ + 1/√R₂',
    ansBanner: '★ 1/√r = 1/4 + 1/3 = 7/12 ⟹ r = 144/49 cm!',
    infos: [
      'Cần tìm bán kính viên bi xanh r nằm kẹt giữa R₁ = 16 và R₂ = 9.',
      'Khoảng cách hai tiếp điểm lớn trên mặt đất: d = 2√(16·9) = 24 cm.',
      'Cộng hai khoảng cách con: 2√(16r) + 2√(9r) = 24 ⇔ 8√r + 6√r = 24.',
      '14√r = 24 ⇔ √r = 12/7.',
      '★ Đáp số tối giản: r = 144/49 cm!'
    ]
  }));

  regVar('402-3', 'Bài Toán Ngược Đường Tròn Tiếp Xúc: Biết r = 4, R₁ = 9 → Giải Tìm R₂ = 36', [
    '🖼️ <b>Hình gốc Đề 3:</b> Biết viên bi ở khe giữa có <code>r = 4</code> và bánh xe trái <code>R₁ = 9</code>; giải ngược tìm bánh xe lớn <code>R₂</code>!',
    '👣 <b>Bước 1/4:</b> Viết phương trình nghịch đảo căn: <code>1/√R₂ = 1/√r − 1/√R₁</code>.',
    '🔎 <b>Bước 2/4:</b> Thay số đẹp: <code>1/√R₂ = 1/√4 − 1/√9 = 1/2 − 1/3 = 1/6</code>!',
    '📐 <b>Bước 3/4:</b> Suy ra ngay <code>√R₂ = 6</code>!',
    '🎯 <b>Đáp án Đề 3:</b> Bán kính bánh xe lớn là <code>R₂ = 6² = <b>36</b></code>!'
  ], makeTangentCirclesVar({
    R1: 9, R2: 36, r: 4, scale: 2.35, ox: 96, lbl1: '9', lbl2: '?',
    formulaLine: 'Giải ngược: 1/√R₂ = 1/√r − 1/√R₁ = 1/2 − 1/3',
    ansBanner: '★ 1/√R₂ = 1/6 ⟹ √R₂ = 6 ⟹ R₂ = 36!',
    infos: [
      'Cho trước viên bi xanh r = 4 và đường tròn trái R₁ = 9. Tìm R₂ bên phải.',
      'Rút ẩn cần tìm: 1/√R₂ = 1/√4 − 1/√9.',
      'Quy đồng: 1/2 − 1/3 = 1/6.',
      'Nghịch đảo: √R₂ = 6.',
      '★ Đáp án cuối: R₂ = 36!'
    ]
  }));

  regVar('402-4', 'Đệ Quy Chuỗi Bi Ford Thế Hệ 2: Kẹt Giữa R₁ = 9 Và r₁ = 36/25 → r₂ = 36/49 (p+q = 85)', [
    '🖼️ <b>Hình gốc Đề 4:</b> Từ Bài Mẫu đã có <code>R₁ = 9, R₂ = 4</code> và viên bi thế hệ 1 là <code>r₁ = 36/25</code>.',
    '👣 <b>Bước 1/4:</b> Thả thêm viên bi đỏ thế hệ 2 (<code>r₂</code>) vào khe hẹp hơn giữa bánh xe <code>R₁ = 9</code> và viên bi <code>r₁ = 36/25</code>!',
    '🔎 <b>Bước 2/4:</b> Áp dụng lặp lại đúng công thức nghịch đảo căn cho cặp <code>(R₁, r₁)</code>: <code>1/√r₂ = 1/√9 + 1/√(36/25)</code>!',
    '📐 <b>Bước 3/4:</b> Tính cực êm: <code>1/√r₂ = 1/3 + 5/6 = 7/6 ⇒ √r₂ = 6/7</code>!',
    '🎯 <b>Đáp án Đề 4:</b> <code>r₂ = 36/49</code> (tối giản) ⇒ Tổng tử và mẫu <code>p + q = 36 + 49 = <b>85</b></code>!'
  ], makeTangentCirclesVar({
    R1: 9, R2: 4, r: 36/25, r2: 36/49, scale: 9.2, ox: 120, lbl1: '9', lbl2: '4',
    formulaLine: 'Đệ quy thế hệ 2 giữa R₁ = 9 và r₁ = 36/25 (√r₁ = 6/5)',
    ansBanner: '★ 1/√r₂ = 1/3 + 5/6 = 7/6 ⟹ r₂ = 36/49 ⟹ p + q = 85!',
    infos: [
      'Bài Mẫu đã cho viên bi xanh thế hệ 1 có √r₁ = 6/5 (r₁ = 36/25).',
      'Đặt tiếp viên bi đỏ r₂ vào khe giữa R₁ = 9, r₁ = 36/25 và mặt bàn.',
      'Áp dụng lại công thức cho cặp (R₁, r₁): 1/√r₂ = 1/3 + 5/6 = 7/6.',
      'Suy ra r₂ = (6/7)² = 36/49 (ƯCLN(36, 49) = 1).',
      '★ Đáp án cuối: p + q = 36 + 49 = 85!'
    ]
  }));

  // ==========================================================================
  // 403-2, 403-3, 403-4: 1D DYNAMIC PROGRAMMING BAR TABLE ENGINE
  // ==========================================================================
  function makeDpBarVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vdp-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Bước quy hoạch động: <b id="vdp-nl" class="readout-mono"></b></span>
            <button id="vdp-all" class="btn btn-primary">⚡ Điền trọn bảng DP</button>
          </div>
          <input id="vdp-n" type="range" min="1" max="${cfg.arr.length}" value="2" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vdp-info"></div>
        </div>
      `;
      const svg = el.querySelector('#vdp-svg'), nIn = el.querySelector('#vdp-n');
      function render() {
        const S = window.SVG_SPRITES || null;
        const k = parseInt(nIn.value, 10), tot = cfg.arr.length;
        const hasBroken = cfg.arr.some(o => o.broken);
        const maxBarH = hasBroken ? 96 : 124;
        el.querySelector('#vdp-nl').textContent = `${k} / ${tot}`;
        const maxV = Math.max(...cfg.arr.map(o => o.v), 1);
        const cw = (392 - (tot - 1) * 5) / tot;
        let bars = '';
        cfg.arr.forEach((o, i) => {
          const show = i < k;
          const h = show ? Math.max(4, (o.v / maxV) * maxBarH) : 4;
          const x = 24 + i * (cw + 5), y = 178 - h;
          const cx = x + cw / 2;
          const broken = o.broken;
          const isRunnerHere = hasBroken && !broken && i === k - 1;
          const lblY = broken ? 139 : (isRunnerHere ? y - 27 : y - 6);
          bars += `
            <rect x="${x.toFixed(1)}" y="${broken ? 154 : y.toFixed(1)}" width="${cw.toFixed(1)}" height="${broken ? 24 : h.toFixed(1)}" rx="5"
              fill="${broken ? 'rgba(239,68,68,0.34)' : (i === tot - 1 && show ? 'rgba(16,185,129,0.48)' : (show ? 'rgba(59,130,246,0.30)' : 'var(--card)'))}"
              stroke="${broken ? '#ef4444' : (i === tot - 1 && show ? '#10b981' : 'var(--border)')}" stroke-width="1.6" />
            ${broken ? `
              <path d="M ${(x + 4).toFixed(1)} 160 L ${(cx - 3).toFixed(1)} 168 L ${(cx + 4).toFixed(1)} 163 L ${(x + cw - 4).toFixed(1)} 173" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              ${S ? S.trafficCone(cx, 152, 0.72) : ''}
            ` : ''}
            ${isRunnerHere && S ? S.runner(cx, y - 1, { scale: 0.70, color: '#10b981' }) : ''}
            <text x="${cx.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="${broken ? '#ef4444' : 'var(--fg)'}">${show ? (broken ? '✕0' : o.v) : '?'}</text>
            <text x="${cx.toFixed(1)}" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">${o.lbl}</text>
          `;
        });
        svg.innerHTML = `
          <text x="220" y="23" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--fg)">${cfg.title}</text>
          ${bars}
          <text x="220" y="228" text-anchor="middle" font-size="12.8" font-weight="900" fill="#10b981">
            ${k === tot ? cfg.finalLine : cfg.ruleLine}
          </text>
        `;
        const cur = cfg.arr[k - 1];
        el.querySelector('#vdp-info').innerHTML = `<div>Trạng thái <b>${cur.lbl}</b>: <b style="color:var(--primary)">${cur.v} cách</b> ${cur.note || ''}</div>`;
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        nIn.value = cfg.stageK[st];
        render();
      };
      nIn.oninput = render;
      el.querySelector('#vdp-all').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('403-2', 'Quy Hoạch Động Leo 9 Bậc Thang Có Bậc #5 Bị Hỏng (dp[5] = 0) → 15 Cách', [
    '🖼️ <b>Hình gốc Đề 2:</b> Leo từ bậc 0 lên bậc 9 (mỗi bước 1 hoặc 2 bậc), riêng <b>bậc #5 bị gãy cấm dẫm</b>!',
    '👣 <b>Bước 1/4:</b> Từ bậc 1 đến bậc 4 cộng Fibonacci bình thường: <code>dp[1..4] = 1, 2, 3, 5</code>.',
    '🚫 <b>Bước 2/4:</b> Tại bậc #5 bị hỏng: khóa cứng <b>dp[5] = 0</b>! Suy ra bậc #6 chỉ nhận đường nhảy 2 bậc từ #4: <code>dp[6] = 0 + 5 = 5</code>!',
    '📐 <b>Bước 3/4:</b> Từ bậc 7 trở đi cộng lại bình thường: <code>dp[7] = 5 + 0 = 5</code>, <code>dp[8] = 5 + 5 = 10</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Đỉnh bậc 9 có <code>dp[9] = dp[8] + dp[7] = 10 + 5 = <b>15 cách</b></code> (khớp quy tắc nhân <code>5 × 3 = 15</code>)!'
  ], makeDpBarVar({
    title: 'Bảng Quy Hoạch Động dp[1..9] Với Điểm Chặn dp[5] = 0',
    ruleLine: 'Công thức: dp[n] = dp[n−1] + dp[n−2] (gán cứng dp[5] = 0)',
    finalLine: '★ Đáp án: dp[9] = 10 + 5 = 15 cách (hoặc tách tích 0→4→6→9: 5 × 1 × 3 = 15)!',
    stageK: [2, 4, 6, 8, 9],
    arr: [
      { lbl: 'B1', v: 1 }, { lbl: 'B2', v: 2 }, { lbl: 'B3', v: 3 }, { lbl: 'B4', v: 5, note: '(Phải đi qua #4)' },
      { lbl: 'B5✕', v: 0, broken: true, note: '(Bậc gãy = 0!)' },
      { lbl: 'B6', v: 5, note: '(= dp[5]+dp[4] = 5)' }, { lbl: 'B7', v: 5 }, { lbl: 'B8', v: 10 }, { lbl: 'B9★', v: 15 }
    ]
  }));

  regVar('403-3', 'Lát Đường Băng 2 × 8 Bằng Gạch 1×2 & Gạch Vuông 2×2 — Dãy Jacobsthal aₙ = aₙ₋₁ + 2aₙ₋₂ → 171', [
    '🖼️ <b>Hình gốc Đề 3:</b> Lát kín bảng <code>2 × 8</code> bằng gạch domino <code>1×2</code> và gạch vuông <code>2×2</code>.',
    '👣 <b>Bước 1/4:</b> Cơ sở: <code>a₁ = 1</code> cách (1 viên dọc); <code>a₂ = 3</code> cách (2 dọc, 2 ngang, hoặc 1 vuông 2×2).',
    '🔎 <b>Bước 2/4:</b> Xét cột cuối: lắp 1 viên dọc còn <code>aₙ₋₁</code>; lắp 2 viên ngang HOẶC 1 viên vuông 2×2 đều còn <code>aₙ₋₂</code> ⇒ <b>aₙ = aₙ₋₁ + 2·aₙ₋₂</b>!',
    '📐 <b>Bước 3/4:</b> Tính tuần tự: <code>a₃ = 5, a₄ = 11, a₅ = 21, a₆ = 43, a₇ = 85</code>.',
    '🎯 <b>Đáp án Đề 3:</b> Tại <code>n = 8</code>: <code>a₈ = 85 + 2 × 43 = <b>171 cách lát</b></code>!'
  ], makeDpBarVar({
    title: 'Dãy Truy Hồi Jacobsthal: aₙ = aₙ₋₁ + 2·aₙ₋₂ (n = 1..8)',
    ruleLine: 'Mỗi nhịp tiến: aₙ = aₙ₋₁ (1 dọc) + 2 · aₙ₋₂ (2 ngang hoặc 1 vuông 2×2)',
    finalLine: '★ Đáp án: a₈ = 85 + 2 × 43 = 171 cách lát!',
    stageK: [2, 3, 5, 7, 8],
    arr: [
      { lbl: 'n=1', v: 1 }, { lbl: 'n=2', v: 3 }, { lbl: 'n=3', v: 5 }, { lbl: 'n=4', v: 11 },
      { lbl: 'n=5', v: 21 }, { lbl: 'n=6', v: 43 }, { lbl: 'n=7', v: 85 }, { lbl: 'n=8★', v: 171 }
    ]
  }));

  regVar('403-4', 'Chuỗi Tam Phân {0, 1, 2} Độ Dài 5 Không Chứa "00" — Tₙ = 2·Tₙ₋₁ + 2·Tₙ₋₂ → 164', [
    '🖼️ <b>Hình gốc Đề 4:</b> Đếm chuỗi tam phân <code>{0, 1, 2}</code> dài <code>5</code> ký tự không có hai số <code>0</code> kề nhau.',
    '👣 <b>Bước 1/4:</b> Cơ sở: <code>T₁ = 3</code> chuỗi (<code>0, 1, 2</code>); <code>T₂ = 3² − 1 = 8</code> chuỗi (chỉ bỏ <code>"00"</code>).',
    '🔎 <b>Bước 2/4:</b> Phân hoạch theo đuôi: kết thúc bằng <code>1</code> hoặc <code>2</code> có <code>2·Tₙ₋₁</code> chuỗi; kết thúc bằng <code>"10"</code> hoặc <code>"20"</code> có <code>2·Tₙ₋₂</code> chuỗi!',
    '📐 <b>Bước 3/4:</b> Hệ thức truy hồi <code>Tₙ = 2·Tₙ₋₁ + 2·Tₙ₋₂</code> cho <code>T₃ = 22</code> và <code>T₄ = 60</code>.',
    '🎯 <b>Đáp án Đề 4:</b> Tại <code>n = 5</code>: <code>T₅ = 2(60) + 2(22) = 120 + 44 = <b>164 chuỗi</b></code>!'
  ], makeDpBarVar({
    title: 'Quy Hoạch Động Chuỗi Tam Phân Không Có "00": Tₙ = 2(Tₙ₋₁ + Tₙ₋₂)',
    ruleLine: 'Đuôi ∈ {1, 2} → 2·Tₙ₋₁  |  Đuôi ∈ {10, 20} → 2·Tₙ₋₂',
    finalLine: '★ Đáp án: T₅ = 2 × (60 + 22) = 164 chuỗi tam phân hợp lệ!',
    stageK: [1, 2, 3, 4, 5],
    arr: [
      { lbl: 'n=1', v: 3 }, { lbl: 'n=2', v: 8 }, { lbl: 'n=3', v: 22 }, { lbl: 'n=4', v: 60 }, { lbl: 'n=5★', v: 164 }
    ]
  }));

  // ==========================================================================
  // 404-2, 404-3, 404-4: CIRCUMCIRCLE, INVARIANT AH = 2*OM & EULER LINE OH
  // ==========================================================================
  regVar('404-3', 'Kéo Trượt Đỉnh A Trên Cung Chắn Góc 60° (R = 10) — Bất Biến Tuyệt Đối AH = 2·OM = 10', [
    '🖼️ <b>Hình gốc Đề 3:</b> Tam giác nhọn <code>ABC</code> nội tiếp đường tròn <code>(O, R = 10 cm)</code> có góc <code>∠BAC = 60°</code> cố định.',
    '👣 <b>Bước 1/4:</b> Góc ở tâm chắn cung <code>BC</code> là <code>∠BOC = 2 × 60° = 120°</code> ⇒ Trong tam giác vuông <code>OMB</code> có <code>∠BOM = 60°</code>!',
    '🔎 <b>Bước 2/4:</b> Suy ra khoảng cách từ tâm <code>O</code> tới dây <code>BC</code> khóa cứng bằng <code>OM = R · cos 60° = 10 × ½ = 5 cm</code>!',
    '📐 <b>Bước 3/4:</b> Theo bổ đề đường kính <code>BK</code> (<code>AHCK</code> là hình bình hành), ta luôn có <b>AH = 2 · OM</b>!',
    '🎯 <b>Đáp án Đề 3:</b> Thử kéo đỉnh <code>A</code> chạy khắp cung tròn: <code>H</code> dịch chuyển nhưng độ dài <b>AH = 2 × 5 = 10 cm</b> đứng yên bất biến!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vah-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Góc vị trí đỉnh A trên cung tròn: <b id="vah-al" class="readout-mono">78°</b></span>
          <span class="badge badge-topic">Đo trực tiếp: AH = 10.00 cm ★</span>
        </div>
        <input id="vah-a" type="range" min="42" max="138" value="78" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vah-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vah-svg'), aIn = el.querySelector('#vah-a');
    function render() {
      const angA = parseInt(aIn.value, 10) * Math.PI / 180;
      el.querySelector('#vah-al').textContent = `${aIn.value}°`;
      const cx = 220, cy = 120, R = 84;
      // B and C at -150 deg and -30 deg in math coords -> screen y down: B at 150 deg (left-bottom), C at 30 deg (right-bottom) => BOC = 120 deg!
      const Bx = cx - R * Math.cos(Math.PI / 6), By = cy + R * Math.sin(Math.PI / 6);
      const Cx = cx + R * Math.cos(Math.PI / 6), Cy = cy + R * Math.sin(Math.PI / 6);
      const Ax = cx + R * Math.cos(-angA), Ay = cy + R * Math.sin(-angA);
      const Mx = cx, My = By;
      // Vector OH = OA + OB + OC => H = O + (A-O) + (B-O) + (C-O)
      const Hx = cx + (Ax - cx) + (Bx - cx) + (Cx - cx);
      const Hy = cy + (Ay - cy) + (By - cy) + (Cy - cy);

      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--card)" stroke="var(--border)" stroke-width="2" />
        <polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)}" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2" />
        ${stage >= 1 ? `<line x1="${cx}" y1="${cy}" x2="${Mx}" y2="${My.toFixed(1)}" stroke="#f59e0b" stroke-width="3" /><text x="${cx+8}" y="${((cy+My)/2+4).toFixed(1)}" font-size="12" font-weight="900" fill="#f59e0b">OM=5</text>` : ''}
        <line x1="${Ax.toFixed(1)}" y1="${Ay.toFixed(1)}" x2="${Hx.toFixed(1)}" y2="${Hy.toFixed(1)}" stroke="#10b981" stroke-width="3.2" />
        <circle cx="${cx}" cy="${cy}" r="4" fill="#f59e0b" />
        <circle cx="${Ax.toFixed(1)}" cy="${Ay.toFixed(1)}" r="5.5" fill="#3b82f6" />
        <circle cx="${Hx.toFixed(1)}" cy="${Hy.toFixed(1)}" r="5" fill="#10b981" />
        <text x="${Ax.toFixed(1)}" y="${(Ay - 9).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#3b82f6">A (60°)</text>
        <text x="${(Hx + 10).toFixed(1)}" y="${(Hy + 4).toFixed(1)}" font-size="12.5" font-weight="900" fill="#10b981">H</text>
        <text x="220" y="234" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">
          ${stage < 2 ? 'Kéo đỉnh A trên cung tròn và quan sát đoạn xanh lá AH!' : '★ Bất biến đường tròn: AH = 2 · OM = 2 × 5 = 10 cm!'}
        </text>
      `;
      el.querySelector('#vah-info').innerHTML = `<div>Bán kính <code>R = 10</code>, <code>∠A = 60°</code> ⟹ <code>OM = R·cos 60° = 5</code> ⟹ <b style="color:var(--primary)">AH = 2·OM = 10 cm</b>!</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; aIn.value = [78, 78, 65, 108, 78][st]; render(); };
    aIn.oninput = () => { stage = 4; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  function make131415CircleVar(mode) {
    return function (el) {
      const isEuler = (mode === 'euler');
      el.innerHTML = `<div class="viz-svg-wrap"><svg id="v13-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="v13-info"></div></div>`;
      // Exact coordinates of 13-14-15: B(0,0), C(14,0), D(5,0), A(5,12) => O(7, 33/8 = 4.125), H(5, 15/4 = 3.75), R = 65/8 = 8.125
      const sc = 10.2, toS = (x, y) => [145 + x * sc, 182 - y * sc];
      const A = toS(5, 12), B = toS(0, 0), C = toS(14, 0), D = toS(5, 0), O = toS(7, 4.125), H = toS(5, 3.75), K = toS(14, 8.25);
      const Rp = 8.125 * sc;
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        el.querySelector('#v13-svg').innerHTML = `
          <circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${Rp.toFixed(1)}" fill="var(--card)" stroke="var(--border)" stroke-width="2" />
          <polygon points="${A} ${B} ${C}" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2" />
          <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="var(--muted)" stroke-dasharray="4,3" />
          ${!isEuler && st >= 2 ? `<line x1="${B[0]}" y1="${B[1]}" x2="${K[0]}" y2="${K[1]}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3" />` : ''}
          ${isEuler && st >= 2 ? `<line x1="${O[0]}" y1="${O[1]}" x2="${H[0]}" y2="${H[1]}" stroke="#ef4444" stroke-width="3.2" />` : ''}
          <circle cx="${O[0]}" cy="${O[1]}" r="4.5" fill="#f59e0b" />
          <text x="${O[0]+8}" y="${O[1]+4}" font-size="12" font-weight="900" fill="#f59e0b">O</text>
          ${isEuler ? `<circle cx="${H[0]}" cy="${H[1]}" r="4.5" fill="#10b981" /><text x="${H[0]-16}" y="${H[1]+4}" font-size="12" font-weight="900" fill="#10b981">H</text>` : ''}
          <text x="${A[0]}" y="${A[1]-8}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">A (AD=12)</text>
          <text x="${B[0]-12}" y="${B[1]+12}" font-size="12" font-weight="800" fill="var(--fg)">B</text>
          <text x="${C[0]+8}" y="${C[1]+12}" font-size="12" font-weight="800" fill="var(--fg)">C</text>
          <text x="220" y="234" text-anchor="middle" font-size="12.8" font-weight="900" fill="#10b981">
            ${!isEuler
              ? (st < 3 ? 'Tam giác 13–14–15: p = 21 ⟹ S = √(21·8·7·6) = 84' : '★ R = abc / (4S) = (13·14·15) / (4·84) = 65/8 = 8.125!')
              : (st < 3 ? 'Đường thẳng Euler nối tâm ngoại tiếp O và trực tâm H' : '★ OH² = 9R² − (a²+b²+c²) = 9(4225/64) − 590 = 265/64 ⟹ 64·OH² = 265!')}
          </text>
        `;
        el.querySelector('#v13-info').innerHTML = !isEuler
          ? `<div>Đồng dạng <code>△ABD ~ △AKC ⇒ 2R = AB·AC / AD = 13·15 / 12 = 65/4 ⇒ <b style="color:var(--primary)">R = 65/8 = 8.125</b></code></div>`
          : `<div>Tọa độ chính xác: <code>O(7, 33/8)</code> và <code>H(5, 30/8)</code> ⇒ <code>OH² = 2² + (3/8)² = 265/64 ⇒ <b style="color:var(--primary)">64·OH² = 265</b></code>!</div>`;
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('404-2', 'Bán Kính Ngoại Tiếp Tam Giác Kinh Điển 13–14–15: R = abc / (4S) = 65/8', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tam giác <code>ABC</code> có <code>AB = 13, BC = 14, CA = 15</code> nội tiếp đường tròn <code>(O, R)</code>.',
    '👣 <b>Bước 1/4:</b> Nửa chu vi <code>p = 21</code> ⇒ Công thức Heron <code>S = √(21·8·7·6) = 84</code> ⇒ Đường cao <code>AD = 2S/14 = 12</code>!',
    '🔎 <b>Bước 2/4:</b> Kẻ đường kính <code>AK = 2R</code>: hai tam giác vuông <code>△ABD</code> và <code>△AKC</code> đồng dạng (chung góc nội tiếp chắn cung AB)!',
    '📐 <b>Bước 3/4:</b> Suy ra hệ thức vàng <code>AB / AK = AD / AC ⇔ 2R = (13 × 15) / 12 = 65/4</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Bán kính đường tròn ngoại tiếp <code>R = <b>65/8</b> = <b>8.125</b></code>!'
  ], make131415CircleVar('radius'));

  regVar('404-4', 'Khoảng Cách Euler OH Trên Tam Giác 13–14–15: OH² = 9R² − (a²+b²+c²) → 64·OH² = 265', [
    '🖼️ <b>Hình gốc Đề 4:</b> Trên tam giác <code>13–14–15</code>, tính chính xác <code>64 · OH²</code> giữa tâm ngoại tiếp <code>O</code> và trực tâm <code>H</code>.',
    '👣 <b>Bước 1/4:</b> Đặt hệ trục tại chân đường cao <code>D(0,0)</code>: <code>B(−5,0), C(9,0), A(0,12)</code>.',
    '🔎 <b>Bước 2/4:</b> Từ Bài Mẫu đã có <code>AH = 33/4 ⇒ H(0, 15/4)</code>; trung trực <code>BC</code> là <code>x = 2</code> và <code>OM = AH/2 = 33/8 ⇒ O(2, 33/8)</code>!',
    '📐 <b>Bước 3/4:</b> Khoảng cách tọa độ: <code>OH² = (2 − 0)² + (33/8 − 30/8)² = 4 + 9/64 = 265/64</code> (khớp <code>9R² − (13²+14²+15²)</code>)!',
    '🎯 <b>Đáp án Đề 4:</b> Giá trị cần tìm <code>64 · OH² = <b>265</b></code>!'
  ], make131415CircleVar('euler'));

  // ==========================================================================
  // 405-2, 405-3, 405-4: BOUNDING SQUARES & MOD 3 PRIME SIEVE ENGINE
  // ==========================================================================
  function makeDiophSieveG9(cfg) {
    return function (el) {
      el.innerHTML = `<div class="viz-svg-wrap"><svg id="vd9-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vd9-info"></div></div>`;
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        let rows = '';
        cfg.rows.forEach((r, i) => {
          const y = 42 + i * 33;
          const rev = st >= 2;
          rows += `
            <rect x="24" y="${y}" width="392" height="28" rx="6"
              fill="${!rev ? 'var(--card)' : (r.ok ? 'rgba(16,185,129,0.32)' : 'rgba(239,68,68,0.16)')}"
              stroke="${!rev ? 'var(--border)' : (r.ok ? '#10b981' : '#ef4444')}" stroke-width="${r.ok && rev ? 2.3 : 1.2}" />
            <text x="38" y="${y + 19}" font-size="12.2" font-weight="800" fill="var(--fg)">${r.left}</text>
            <text x="404" y="${y + 19}" text-anchor="end" font-size="12.2" font-weight="800" fill="${!rev ? 'var(--muted)' : (r.ok ? '#10b981' : '#ef4444')}">${st >= 1 ? r.right : '?'}</text>
          `;
        });
        el.querySelector('#vd9-svg').innerHTML = `
          <text x="220" y="25" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--fg)">${cfg.title}</text>
          ${rows}
        `;
        el.querySelector('#vd9-info').innerHTML = `<div>${st < 3 ? cfg.midInfo : cfg.finalInfo}</div>`;
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('405-2', 'Kẹp Giữa Hai Bình Phương & Phân Tích (k − n − 1)(k + n + 1) = 11 → n = 4', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tìm <code>n ∈ ℤ⁺</code> để <code>n² + 2n + 12 = k²</code> là số chính phương.',
    '👣 <b>Bước 1/4:</b> Đóng bình phương <code>(n + 1)² + 11 = k² ⇔ (k − n − 1)(k + n + 1) = 11</code>!',
    '🔎 <b>Bước 2/4:</b> Vì 11 là số nguyên tố nên cặp ước duy nhất là <code>k − n − 1 = 1</code> và <code>k + n + 1 = 11</code>!',
    '📐 <b>Bước 3/4:</b> Góc nhìn kẹp bình phương: với mọi <code>n ≥ 5</code> thì <code>(n+1)² &lt; n²+2n+12 &lt; (n+2)²</code> nên không thể chính phương!',
    '🎯 <b>Đáp án Đề 2:</b> Nghiệm nguyên dương duy nhất là <b>n = 4</b> (<code>4² + 8 + 12 = 36 = 6²</code>)!'
  ], makeDiophSieveG9({
    title: 'Khảo Sát n² + 2n + 12 = (n + 1)² + 11 Bị Kẹp Chặt Khi n ≥ 5',
    midInfo: 'Từ n = 5 trở đi, khoảng cách giữa (n+1)² và (n+2)² là 2n + 3 ≥ 13 > 11 nên bị khóa sạch!',
    finalInfo: '★ Đáp án duy nhất: <b>n = 4</b> cho <code>36 = 6²</code>!',
    rows: [
      { left: 'n = 1 → 15', right: '3² < 15 < 4² (Loại)', ok: false },
      { left: 'n = 2 → 20', right: '4² < 20 < 5² (Loại)', ok: false },
      { left: 'n = 3 → 27', right: '5² < 27 < 6² (Loại)', ok: false },
      { left: 'n = 4 → 36', right: '36 = 6² (CHÍNH PHƯƠNG ★)', ok: true },
      { left: 'n = 5 → 47', right: '6²=36 < 47 < 49=7² (Bị kẹp!)', ok: false },
      { left: 'Mọi n ≥ 5', right: '(n+1)² < (n+1)²+11 < (n+2)² ✗', ok: false }
    ]
  }));

  regVar('405-3', 'Sàng Đồng Dư Mod 3 Cho 2ᵖ + p² Nguyên Tố — Mọi p > 3 Đều Chia Hết Cho 3!', [
    '🖼️ <b>Hình gốc Đề 3:</b> Tìm tất cả các số nguyên tố <code>p</code> sao cho <code>2ᵖ + p²</code> cũng là số nguyên tố.',
    '👣 <b>Bước 1/4:</b> Thử <code>p = 2</code>: <code>2² + 2² = 8</code> (hợp số chẵn, loại). Thử <code>p = 3</code>: <code>2³ + 3² = 8 + 9 = 17</code> (Nguyên tố ✓)!',
    '🔎 <b>Bước 2/4:</b> Với mọi nguyên tố <code>p &gt; 3</code>: <code>p</code> lẻ nên <code>2ᵖ = (−1)ᵖ ≡ −1 (mod 3)</code>, còn <code>p ∤ 3</code> nên <code>p² ≡ 1 (mod 3)</code>!',
    '📐 <b>Bước 3/4:</b> Cộng lại: <code>2ᵖ + p² ≡ (−1) + 1 = 0 (mod 3)</code> và lớn hơn 3 nên 100% là HỢP SỐ!',
    '🎯 <b>Đáp án Đề 3:</b> Số nguyên tố duy nhất thỏa mãn là <b>p = 3</b>!'
  ], makeDiophSieveG9({
    title: 'Sàng Nguyên Tố 2ᵖ + p² Theo Đồng Dư Mod 3',
    midInfo: 'Khi p lẻ và không chia hết cho 3: 2ᵖ ≡ 2 (mod 3) và p² ≡ 1 (mod 3) luôn bù nhau chia hết cho 3!',
    finalInfo: '★ Số nguyên tố duy nhất là <b>p = 3</b> (cho <code>2³ + 3² = 17</code>)!',
    rows: [
      { left: 'p = 2', right: '2² + 2² = 8 = 2×4 (Hợp số ✗)', ok: false },
      { left: 'p = 3', right: '2³ + 3² = 17 (NGUYÊN TỐ ★)', ok: true },
      { left: 'p = 5', right: '32 + 25 = 57 = 3 × 19 ⋮ 3 ✗', ok: false },
      { left: 'p = 7', right: '128 + 49 = 177 = 3 × 59 ⋮ 3 ✗', ok: false },
      { left: 'p = 11', right: '2048 + 121 = 2169 = 3 × 723 ⋮ 3 ✗', ok: false },
      { left: 'Mọi p > 3', right: '2ᵖ + p² ≡ (-1) + 1 = 0 (mod 3) ✗', ok: false }
    ]
  }));

  regVar('405-4', 'Kẹp Đa Thức Bậc Bốn (n² + n)² < n⁴ + 2n³ + 2n² + 2n + 10 < (n² + n + 1)² → n = 3', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tìm <code>n ∈ ℤ⁺</code> để <code>P(n) = n⁴ + 2n³ + 2n² + 2n + 10</code> là số chính phương.',
    '👣 <b>Bước 1/4:</b> Nhóm hai số hạng đầu thành <code>(n² + n)² = n⁴ + 2n³ + n²</code> ⇒ Phần dư còn lại là <code>n² + 2n + 10</code>!',
    '🔎 <b>Bước 2/4:</b> So với bình phương liền kề <code>(n² + n + 1)² = (n² + n)² + (2n² + 2n + 1)</code>!',
    '📐 <b>Bước 3/4:</b> Khi <code>n² + 2n + 10 &lt; 2n² + 2n + 1 ⇔ n² &gt; 9 ⇔ n ≥ 4</code>, <code>P(n)</code> bị kẹp chết giữa 2 số chính phương liên tiếp!',
    '🎯 <b>Đáp án Đề 4:</b> Chỉ cần thử <code>n ∈ {1, 2, 3}</code>: duy nhất <b>n = 3</b> cho <code>P(3) = 169 = 13²</code>!'
  ], makeDiophSieveG9({
    title: 'Phương Pháp Kẹp Đa Thức Bậc 4 Giữa (n² + n)² Và (n² + n + 1)²',
    midInfo: 'Với mọi n ≥ 4, hiệu (n²+n+1)² − P(n) = n² − 9 > 0 nên P(n) lọt vào khe giữa hai bình phương liên tiếp!',
    finalInfo: '★ Nghiệm nguyên dương duy nhất: <b>n = 3</b> (<code>P(3) = 81 + 54 + 18 + 6 + 10 = 169 = 13²</code>)!',
    rows: [
      { left: 'n = 1 → P(1) = 17', right: '4² < 17 < 5² (Loại)', ok: false },
      { left: 'n = 2 → P(2) = 54', right: '7² < 54 < 8² (Loại)', ok: false },
      { left: 'n = 3 → P(3) = 169', right: '169 = 13² (CHÍNH PHƯƠNG ★)', ok: true },
      { left: 'n = 4 → P(4) = 434', right: '20²=400 < 434 < 441=21² (Kẹp!)', ok: false },
      { left: 'n = 5 → P(5) = 945', right: '30²=900 < 945 < 961=31² (Kẹp!)', ok: false },
      { left: 'Mọi n ≥ 4', right: '(n²+n)² < P(n) < (n²+n+1)² ✗', ok: false }
    ]
  }));

  // ==========================================================================
  // 406-2, 406-3, 406-4: MARKOV EXPECTATION, BIPARTITE SQUARE & 3D TETRAHEDRON
  // ==========================================================================
  regVar('406-2', 'Hệ Phương Trình Kỳ Vọng Markov Trên Tam Giác Đều ABC → E(Quay Lại A) = 3 Giây', [
    '🖼️ <b>Hình gốc Đề 2:</b> Con bọ xuất phát từ <code>A</code>; mỗi giây nhảy đều 50%–50% sang đỉnh kề và dừng ngay khi chạm lại <code>A</code>.',
    '👣 <b>Bước 1/4:</b> Bước đầu tiên tốn <code>1 giây</code> chắc chắn đưa con bọ từ <code>A</code> sang trạng thái đối xứng <code>S = {B hoặc C}</code>!',
    '🔎 <b>Bước 2/4:</b> Gọi <code>x</code> là số giây kỳ vọng còn thêm từ <code>B</code> (hoặc <code>C</code>) để về tới <code>A</code>: ta có <code>E = 1 + x</code>.',
    '📐 <b>Bước 3/4:</b> Từ <code>B</code>, tốn 1 giây: xác suất <code>1/2</code> về trúng <code>A</code> (xong: +0), xác suất <code>1/2</code> nhảy sang <code>C</code> (còn kỳ vọng <code>x</code>) ⇒ <code>x = 1 + ½(0) + ½(x) ⇒ x = 2</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Thời gian kỳ vọng quay lại <code>A</code> là <code>E = 1 + 2 = <b>3 giây</b></code> (= <code>1 / π_A = 1 / (1/3)</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vem-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Kiểm chứng bằng mô phỏng Monte Carlo:</span>
          <button id="vem-sim" class="btn btn-primary">🎲 Chạy thử 2,000 chuyến đi ngẫu nhiên</button>
        </div>
        <div class="readout-box readout-mono" id="vem-info"></div>
      </div>
    `;
    let simAvg = null, stage = 0;
    const svg = el.querySelector('#vem-svg');
    function render() {
      const bugX = stage === 1 ? 124 : 220, bugY = stage === 1 ? 136 : 19;
      svg.innerHTML = `
        <line x1="220" y1="52" x2="124" y2="168" stroke="var(--border-bright)" stroke-width="2.5" />
        <line x1="220" y1="52" x2="316" y2="168" stroke="var(--border-bright)" stroke-width="2.5" />
        <line x1="124" y1="168" x2="316" y2="168" stroke="#f59e0b" stroke-width="2.5" />
        <circle cx="220" cy="52" r="24" fill="rgba(16,185,129,0.34)" stroke="#10b981" stroke-width="2.4" />
        <circle cx="124" cy="168" r="24" fill="rgba(59,130,246,0.26)" stroke="#3b82f6" stroke-width="2" />
        <circle cx="316" cy="168" r="24" fill="rgba(59,130,246,0.26)" stroke="#3b82f6" stroke-width="2" />
        <text x="220" y="57" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">A (Đích)</text>
        <text x="124" y="173" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">B ${stage>=2?'(x=2)':''}</text>
        <text x="316" y="173" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">C ${stage>=2?'(x=2)':''}</text>
        ${window.SVG_SPRITES.ladybug(bugX, bugY, stage === 1 ? -55 : 90, { scale: 0.92 })}
        <text x="220" y="220" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${stage < 3 ? 'E = 1 + x  và  x = 1 + ½(0) + ½(x)' : `★ Giải hệ: ½x = 1 ⟹ x = 2s ⟹ Kỳ vọng E = 1 + 2 = 3.00 giây! ${simAvg ? `(Mô phỏng: ${simAvg}s)` : ''}`}
        </text>
      `;
      el.querySelector('#vem-info').innerHTML = simAvg
        ? `<div>Trung bình thực nghiệm 2,000 chuyến đi = <b style="color:var(--primary)">${simAvg} giây</b> (sát nút lý thuyết <b>3.000 giây</b>!).</div>`
        : `<div>Định lý Kac cho chuỗi Markov đối xứng N đỉnh: Kỳ vọng thời gian quay lại đỉnh gốc luôn bằng <b>N = 3 bước</b>!</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; render(); };
    el.querySelector('#vem-sim').onclick = () => {
      let tot = 0;
      for (let i = 0; i < 2000; i++) {
        let pos = Math.random() < 0.5 ? 1 : 2, steps = 1;
        while (pos !== 0) { steps++; pos = Math.random() < 0.5 ? 0 : (3 - pos); }
        tot += steps;
      }
      simAvg = (tot / 2000).toFixed(3); stage = 4; render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  function makeWalkProbVar(cfg) {
    return function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="vwk-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>Số bước nhảy: <b id="vwk-nl" class="readout-mono">n = 0</b></span>
            <button id="vwk-ans" class="btn btn-primary">🎯 Chốt n = ${cfg.targetN} bước</button>
          </div>
          <input id="vwk-n" type="range" min="0" max="8" value="0" class="ctrl-slider" />
          <div class="readout-box readout-mono" id="vwk-info"></div>
        </div>
      `;
      const svg = el.querySelector('#vwk-svg'), nIn = el.querySelector('#vwk-n');
      function render() {
        const n = parseInt(nIn.value, 10);
        el.querySelector('#vwk-nl').textContent = `n = ${n}`;
        cfg.draw(svg, el.querySelector('#vwk-info'), n);
      }
      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        nIn.value = cfg.stageN[st];
        render();
      };
      nIn.oninput = render;
      el.querySelector('#vwk-ans').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  regVar('406-3', 'Bước Nhảy Ngẫu Nhiên Trên Hình Vuông ABCD — Tính Chẵn Lẻ Hai Phía Khóa P₂ₖ(A) = 1/2', [
    '🖼️ <b>Hình gốc Đề 3:</b> Ếch xuất phát từ đỉnh <code>A</code> của hình vuông <code>ABCD</code> (bước <code>n = 0</code>).',
    '👣 <b>Bước 1/4:</b> Sau <code>n = 1</code> bước (lẻ): ếch chỉ có thể ở tập chéo <code>{B, D}</code> (xác suất ở A và C đều bằng 0!).',
    '🔎 <b>Bước 2/4:</b> Sau <code>n = 2</code> bước (chẵn): từ B hoặc D, ếch đều nhảy về <code>A</code> với xác suất <code>1/2</code> và sang <code>C</code> với xác suất <code>1/2</code>!',
    '📐 <b>Bước 3/4:</b> Phát hiện bất biến chấn động: Tại <b>MỌI bước chẵn n ≥ 2</b>, xác suất ở <code>A</code> luôn bằng đúng <b>1/2</b> (không đổi)!',
    '🎯 <b>Đáp án Đề 3:</b> Tại <code>n = 6</code> bước (chẵn): xác suất ếch đứng ở <code>A</code> bằng chính xác <b>1/2</b> (50%)!'
  ], makeWalkProbVar({
    targetN: 6, stageN: [0, 1, 2, 4, 6],
    draw: (svg, info, n) => {
      const pA = n === 0 ? '1' : (n % 2 === 1 ? '0' : '1/2');
      const pBD = n % 2 === 1 ? '1/2' : '0';
      const pC = n === 0 ? '0' : (n % 2 === 1 ? '0' : '1/2');
      const frogPt = (n % 2 === 1) ? [295, 17] : [145, 17];
      svg.innerHTML = `
        <rect x="145" y="44" width="150" height="132" fill="none" stroke="var(--border-bright)" stroke-width="2.5" />
        ${n > 0 ? `<path d="M 168 36 Q 220 12 272 36" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3" />` : ''}
        <circle cx="145" cy="44" r="23" fill="${pA!=='0'?'rgba(16,185,129,0.40)':'var(--card)'}" stroke="#10b981" stroke-width="2.4" />
        <circle cx="295" cy="44" r="23" fill="${pBD!=='0'?'rgba(59,130,246,0.34)':'var(--card)'}" stroke="#3b82f6" stroke-width="2" />
        <circle cx="295" cy="176" r="23" fill="${pC!=='0'?'rgba(139,92,246,0.34)':'var(--card)'}" stroke="#8b5cf6" stroke-width="2" />
        <circle cx="145" cy="176" r="23" fill="${pBD!=='0'?'rgba(59,130,246,0.34)':'var(--card)'}" stroke="#3b82f6" stroke-width="2" />
        <text x="145" y="49" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--fg)">A:${pA}</text>
        <text x="295" y="49" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">B:${pBD}</text>
        <text x="295" y="181" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">C:${pC}</text>
        <text x="145" y="181" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">D:${pBD}</text>
        ${window.SVG_SPRITES.frog(frogPt[0], frogPt[1], { scale: 0.92 })}
        <text x="220" y="228" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          Sau n = ${n} bước: P(A) = ${pA} ${n === 6 ? '(Chốt đáp án n=6: P = 1/2 ★)' : ''}
        </text>
      `;
      info.innerHTML = `<div>Hình vuông là đồ thị 2 phía <code>{A, C} ↔ {B, D}</code>: mọi bước chẵn ≥ 2 đều chia đều <b>1/2</b> cho A và <b>1/2</b> cho C!</div>`;
    }
  }));

  regVar('406-4', 'Markov Không Gian 3D Trên Tứ Diện Đều ABCD: pₙ = (1 − pₙ₋₁) / 3 → P₄(A) = 7/27', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tứ diện đều <code>ABCD</code> (đồ thị đầy đủ <code>K₄</code>: mỗi đỉnh nối với cả 3 đỉnh còn lại, xác suất <code>1/3</code> mỗi cạnh).',
    '👣 <b>Bước 1/4:</b> Khởi tạo <code>p₀ = 1</code>, <code>p₁ = 0</code> (bước đầu bắt buộc rời khỏi A).',
    '🔎 <b>Bước 2/4:</b> Nếu ở bước <code>n − 1</code> con kiến KHÔNG ở A (xác suất <code>1 − pₙ₋₁</code>), nó có đúng <code>1/3</code> cơ hội nhảy về A ⇒ <b>pₙ = (1 − pₙ₋₁) / 3</b>!',
    '📐 <b>Bước 3/4:</b> Tính dây chuyền: <code>p₂ = 1/3</code> → <code>p₃ = (1 − 1/3)/3 = 2/9</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Tại <code>n = 4</code> bước: <code>p₄ = (1 − 2/9)/3 = (7/9)/3 = <b>7/27</b></code> (hội tụ nhanh về <code>1/4</code>)!'
  ], makeWalkProbVar({
    targetN: 4, stageN: [0, 1, 2, 3, 4],
    draw: (svg, info, n) => {
      let num = 1, den = 1;
      for (let i = 1; i <= n; i++) { num = den - num; den = den * 3; }
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const g = gcd(num, den), pStr = `${num/g}/${den/g}`;
      const A = [220, 42], B = [115, 172], C = [325, 172], D = [220, 122];
      const bugPt = n === 1 ? [B[0] - 18, B[1] - 20] : [A[0], A[1] - 26];
      svg.innerHTML = `
        <line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="var(--border-bright)" stroke-width="2" />
        <line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="var(--muted)" stroke-dasharray="4,3" />
        <line x1="${C[0]}" y1="${C[1]}" x2="${D[0]}" y2="${D[1]}" stroke="var(--muted)" stroke-dasharray="4,3" />
        <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#3b82f6" stroke-width="2" />
        <line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#3b82f6" stroke-width="2" />
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,3" />
        <circle cx="${A[0]}" cy="${A[1]}" r="21" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="2.4" />
        <circle cx="${B[0]}" cy="${B[1]}" r="18" fill="var(--card)" stroke="#3b82f6" stroke-width="1.8" />
        <circle cx="${C[0]}" cy="${C[1]}" r="18" fill="var(--card)" stroke="#3b82f6" stroke-width="1.8" />
        <circle cx="${D[0]}" cy="${D[1]}" r="17" fill="var(--card)" stroke="#3b82f6" stroke-width="1.8" />
        <text x="${A[0]}" y="${A[1]+5}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">A</text>
        <text x="${B[0]}" y="${B[1]+5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">B</text>
        <text x="${C[0]}" y="${C[1]+5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">C</text>
        <text x="${D[0]}" y="${D[1]+5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">D</text>
        ${window.SVG_SPRITES.ladybug(bugPt[0], bugPt[1], n === 1 ? -45 : 90, { scale: 0.88 })}
        <text x="220" y="224" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
          Bước n = ${n}: Pₙ(A) = ${pStr} (≈ ${(num/den*100).toFixed(2)}%) ${n === 4 ? '★' : ''}
        </text>
      `;
      info.innerHTML = `<div>Công thức đóng trên K₄: <code>Pₙ(A) = ¼ + ¾·(−1/3)ⁿ</code> → Tại <code>n = 4</code>: <b style="color:var(--primary)">7/27</b>!</div>`;
    }
  }));

  // ==========================================================================
  // 407-2, 407-3, 407-4: CHORD GEOMETRY & ARCHIMEDES ARBELOS ENGINE
  // ==========================================================================
  regVar('407-2', 'Hai Đường Tròn Cắt Nhau Theo Dây Chung AB = 30 (R = 25, OS = 10) → r² = 325', [
    '🖼️ <b>Hình gốc Đề 2 (2024 MATHCOUNTS State):</b> Đường tròn <code>(O)</code> diện tích <code>625π ⇒ R = 25</code>, cắt <code>(S)</code> theo dây <code>AB = 30</code>, <code>OS = 10</code>.',
    '👣 <b>Bước 1/4:</b> Đường nối tâm vuông góc dây chung tại trung điểm <code>M</code> ⇒ <code>AM = 15 cm</code>.',
    '🔎 <b>Bước 2/4:</b> Trong tam giác vuông <code>△OAM</code> (<code>3–4–5 × 5</code>): <code>OM = √(25² − 15²) = 20 cm</code>!',
    '📐 <b>Bước 3/4:</b> Vì <code>S</code> nằm trên đoạn <code>OM</code> và <code>OS = 10</code> nên <code>SM = 20 − 10 = 10 cm</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Trong <code>△SAM</code> vuông tại M: <code>r² = 10² + 15² = 325 ⇒ S = 325π (<b>k = 325</b>)</code>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vic-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vic-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const sc = 3.5, Ox = 165, cy = 112, Mx = Ox + 20 * sc, Sx = Ox + 10 * sc;
      const Ay = cy - 15 * sc, By = cy + 15 * sc, R = 25 * sc, r = Math.sqrt(325) * sc;
      el.querySelector('#vic-svg').innerHTML = `
        <circle cx="${Ox}" cy="${cy}" r="${R.toFixed(1)}" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2" />
        <circle cx="${Sx}" cy="${cy}" r="${r.toFixed(1)}" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2.2" />
        <line x1="${Mx}" y1="${Ay.toFixed(1)}" x2="${Mx}" y2="${By.toFixed(1)}" stroke="#f59e0b" stroke-width="3" />
        <line x1="${Ox}" y1="${cy}" x2="${Mx}" y2="${cy}" stroke="var(--fg)" stroke-width="1.8" stroke-dasharray="4,3" />
        ${st >= 2 ? `<line x1="${Ox}" y1="${cy}" x2="${Mx}" y2="${Ay.toFixed(1)}" stroke="#3b82f6" stroke-width="1.8" />` : ''}
        ${st >= 3 ? `<line x1="${Sx}" y1="${cy}" x2="${Mx}" y2="${Ay.toFixed(1)}" stroke="#10b981" stroke-width="2.4" />` : ''}
        <circle cx="${Ox}" cy="${cy}" r="4" fill="#3b82f6" /><text x="${Ox-14}" y="${cy+4}" font-size="12" font-weight="900" fill="#3b82f6">O</text>
        <circle cx="${Sx}" cy="${cy}" r="4" fill="#10b981" /><text x="${Sx-4}" y="${cy+16}" font-size="12" font-weight="900" fill="#10b981">S</text>
        <circle cx="${Mx}" cy="${cy}" r="4" fill="#f59e0b" /><text x="${Mx+7}" y="${cy+4}" font-size="12" font-weight="900" fill="#f59e0b">M</text>
        <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${st < 3 ? 'OA = 25, AM = 15 ⟹ OM = 20 cm, OS = 10 cm' : '★ SM = 10, AM = 15 ⟹ r² = 10² + 15² = 325 ⟹ k = 325!'}
        </text>
      `;
      el.querySelector('#vic-info').innerHTML = `<div><code>OM = 20</code>, <code>SM = 20 − 10 = 10</code> ⇒ Diện tích <code>(S) = π(10² + 15²) = <b style="color:var(--primary)">325π cm²</b></code>!</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('407-3', 'Hai Dây Song Song Cùng Phía AB = 16 & CD = 12 Cách Nhau 2 cm → R = 10 cm', [
    '🖼️ <b>Hình gốc Đề 3:</b> Hai dây song song <code>AB = 16 cm</code>, <code>CD = 12 cm</code> nằm cùng phía tâm <code>O</code> và cách nhau <code>2 cm</code>.',
    '👣 <b>Bước 1/4:</b> Hạ đường vuông góc <code>O → H → K</code> qua trung điểm hai dây ⇒ <code>AH = 8, CK = 6</code>, đặt <code>OH = d ⇒ OK = d + 2</code>!',
    '🔎 <b>Bước 2/4:</b> Hai bán kính <code>OA = OC = R</code> cho phương trình Pythagore <code>d² + 8² = (d + 2)² + 6²</code>!',
    '📐 <b>Bước 3/4:</b> Khử <code>d²</code> hai vế: <code>64 = 4d + 40 ⇒ 4d = 24 ⇒ d = 6 cm</code>!',
    '🎯 <b>Đáp án Đề 3:</b> Thay <code>d = 6</code> thu được bán kính <code>R = √(6² + 8²) = <b>10 cm</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vpc-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thử khoảng cách <code>d = OH</code>: <b id="vpc-dl" class="readout-mono">d = 6 cm</b></span>
          <button id="vpc-6" class="btn btn-primary">🎯 Chốt d = 6 cm (OA = OC = 10)</button>
        </div>
        <input id="vpc-d" type="range" min="2" max="10" value="6" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vpc-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vpc-svg'), dIn = el.querySelector('#vpc-d');
    function render() {
      const d = parseInt(dIn.value, 10);
      const r1 = Math.hypot(d, 8), r2 = Math.hypot(d + 2, 6), ok = (d === 6);
      el.querySelector('#vpc-dl').textContent = `d = ${d} cm`;
      const cx = 220, cy = 148, sc = 9.2;
      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${(10*sc).toFixed(1)}" fill="var(--card)" stroke="var(--border)" stroke-width="2" />
        <line x1="${cx - 8*sc}" y1="${cy - 6*sc}" x2="${cx + 8*sc}" y2="${cy - 6*sc}" stroke="#3b82f6" stroke-width="3" />
        <line x1="${cx - 6*sc}" y1="${cy - 8*sc}" x2="${cx + 6*sc}" y2="${cy - 8*sc}" stroke="#8b5cf6" stroke-width="3" />
        ${stage >= 1 ? `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 8*sc}" stroke="#f59e0b" stroke-width="2.2" />` : ''}
        ${stage >= 2 ? `<line x1="${cx}" y1="${cy}" x2="${cx + 8*sc}" y2="${cy - 6*sc}" stroke="#10b981" stroke-width="2" /><line x1="${cx}" y1="${cy}" x2="${cx + 6*sc}" y2="${cy - 8*sc}" stroke="#10b981" stroke-width="2" stroke-dasharray="4,3" />` : ''}
        <circle cx="${cx}" cy="${cy}" r="4" fill="var(--fg)" /><text x="${cx+8}" y="${cy+5}" font-size="12" font-weight="800" fill="var(--fg)">O</text>
        <text x="${cx + 8*sc + 8}" y="${cy - 6*sc + 4}" font-size="12" font-weight="800" fill="#3b82f6">AB=16</text>
        <text x="${cx + 6*sc + 8}" y="${cy - 8*sc + 4}" font-size="12" font-weight="800" fill="#8b5cf6">CD=12</text>
        <text x="220" y="236" text-anchor="middle" font-size="12.8" font-weight="900" fill="${ok && stage>=3 ? '#10b981' : 'var(--amber)'}">
          OA = √(${d}²+8²) = ${r1.toFixed(2)}  |  OC = √(${d+2}²+6²) = ${r2.toFixed(2)} ${ok ? '(= 10.00 cm KHỚP ★)' : ''}
        </text>
      `;
      el.querySelector('#vpc-info').innerHTML = `<div>Hiệu bình phương: <code>(${d}² + 64) − (${d+2}² + 36) = ${d*d+64 - ((d+2)*(d+2)+36)}</code> ${ok ? '<b style="color:var(--primary)">✓ R = 10 cm!</b>' : ''}</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; dIn.value = st === 2 ? 4 : 6; render(); };
    dIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vpc-6').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('407-4', 'Con Dao Đóng Giày Arbelos Của Archimedes (AC = 10, CB = 4) → S = π·r₁·r₂ = 10π', [
    '🖼️ <b>Hình gốc Đề 4:</b> Nửa đường tròn lớn đường kính <code>AB = 14</code> bị khoét hai nửa đường tròn con đường kính <code>AC = 10</code> và <code>CB = 4</code>.',
    '👣 <b>Bước 1/4:</b> Ba bán kính lần lượt là <code>R = 7</code>, <code>r₁ = 5</code>, <code>r₂ = 2</code> (luôn có <code>R = r₁ + r₂</code>!).',
    '🔎 <b>Bước 2/4:</b> Tính đại số siêu đẹp: <code>R² − r₁² − r₂² = (r₁ + r₂)² − r₁² − r₂² = 2·r₁·r₂</code>!',
    '📐 <b>Bước 3/4:</b> Chia đôi nhân <code>π</code>: <code>S_Arbelos = ½π(2·r₁·r₂) = π·r₁·r₂</code> (đúng bằng diện tích hình tròn đường kính <code>CD ⊥ AB</code> của Archimedes)!',
    '🎯 <b>Đáp án Đề 4:</b> <code>S = π × 5 × 2 = <b>10π</b></code> ⇒ <b>k = 10</b>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="varb-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="varb-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const sc = 22, gy = 188, Ax = 66, Cx = Ax + 10 * sc, Bx = Ax + 14 * sc;
      const R = 7 * sc, r1 = 5 * sc, r2 = 2 * sc;
      const CD = Math.sqrt(10 * 4) * sc;
      const arbelosPath = `M ${Ax} ${gy} A ${R} ${R} 0 0 1 ${Bx} ${gy} A ${r2} ${r2} 0 0 0 ${Cx} ${gy} A ${r1} ${r1} 0 0 0 ${Ax} ${gy} Z`;
      el.querySelector('#varb-svg').innerHTML = `
        <path d="${arbelosPath}" fill="rgba(16,185,129,0.38)" stroke="#10b981" stroke-width="2.2" />
        <line x1="${Ax}" y1="${gy}" x2="${Bx}" y2="${gy}" stroke="var(--fg)" stroke-width="2" />
        ${st >= 3 ? `
          <line x1="${Cx}" y1="${gy}" x2="${Cx}" y2="${(gy - CD).toFixed(1)}" stroke="#f59e0b" stroke-width="2.5" />
          <circle cx="${Cx}" cy="${(gy - CD/2).toFixed(1)}" r="${(CD/2).toFixed(1)}" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3" />
        ` : ''}
        <text x="${Ax}" y="${gy+17}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">A</text>
        <text x="${Cx}" y="${gy+17}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">C (10 | 4)</text>
        <text x="${Bx}" y="${gy+17}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">B</text>
        <text x="220" y="232" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">
          ${st < 2 ? 'R = 7, r₁ = 5, r₂ = 2  |  S = ½π(7² − 5² − 2²)' : '★ Định lý Archimedes: S = π · r₁ · r₂ = π · 5 · 2 = 10π (k = 10)!'}
        </text>
      `;
      el.querySelector('#varb-info').innerHTML = `<div>Hình tròn đường kính <code>CD = √(10×4) = √40</code> (viền cam đứt) có diện tích <code>π(√10)² = 10π</code> bằng hệt Arbelos!</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // 408-2, 408-3, 408-4: GRAPH HANDSHAKE, POLYNOMIAL Δ & 5x8 PERCOLATION
  // ==========================================================================
  regVar('408-2', 'Đồ Thị Quen Biết Hai Trường A – B (Chuyên Hà Nội 2025–2026) & Bẫy Bổ Đề Bắt Tay 77 vs 70', [
    '🖼️ <b>Hình gốc Đề 2:</b> Trường A (<code>a</code> HS) và Trường B (<code>b</code> HS), <code>a + b ≤ 80</code>; mỗi HS A quen 5 bạn A, quen 4 bạn B; mỗi HS B quen 3 bạn A.',
    '👣 <b>Bước 1/4:</b> Đếm bằng 2 cách số cạnh nối giữa A và B: <code>4a = 3b ⇒ a = 3t, b = 4t ⇒ a + b = 7t</code>!',
    '⚠️ <b>Bước 2/4:</b> Bẫy mất sạch điểm: Chọn <code>t = 11 ⇒ a + b = 77 ≤ 80</code>! Nhưng khi đó <code>a = 33</code>, tổng bậc nội bộ trường A là <code>5 × 33 = 165</code> (LẺ — Trái Bổ đề Bắt tay)!',
    '📐 <b>Bước 3/4:</b> Để <code>5a = 15t</code> CHẴN thì <code>t</code> bắt buộc phải <b>CHẴN</b> (<code>t ≥ 2</code> để <code>a = 3t ≥ 6</code> đủ quen 5 bạn A)!',
    '🎯 <b>Đáp án Đề 2:</b> Giá trị <code>t</code> chẵn lớn nhất thỏa <code>7t ≤ 80</code> là <code>t = 10 ⇒ a = 30, b = 40 ⇒ <b>max(a + b) = 70</b></code>!'
  ], function (el) {
    el.innerHTML = `<div class="viz-svg-wrap"><svg id="vgr-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div><div class="viz-controls"><div class="readout-box readout-mono" id="vgr-info"></div></div>`;
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      el.querySelector('#vgr-svg').innerHTML = `
        <rect x="28" y="34" width="160" height="126" rx="14" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2" />
        <text x="108" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#3b82f6">Trường A (a = 3t)</text>
        <text x="108" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">Bậc nội bộ = 5 (LẺ!)</text>
        <text x="108" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="${st>=2?'#ef4444':'var(--muted)'}">${st>=2 ? '⟹ a phải CHẴN!' : '5a = 2·|E_A|'}</text>
        <text x="108" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${st>=4 ? 'a = 30 HS ✓' : ''}</text>

        <rect x="252" y="34" width="160" height="126" rx="14" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="2" />
        <text x="332" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#8b5cf6">Trường B (b = 4t)</text>
        <text x="332" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">Quen chéo = 3 bạn A</text>
        <text x="332" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${st>=4 ? 'b = 40 HS ✓' : ''}</text>

        <line x1="188" y1="82" x2="252" y2="82" stroke="#f59e0b" stroke-width="2.5" />
        <line x1="188" y1="108" x2="252" y2="108" stroke="#f59e0b" stroke-width="2.5" />
        <text x="220" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#f59e0b">4a = 3b</text>

        <text x="220" y="196" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ef4444">${st>=2 ? '✗ Bẫy t = 11 (77 HS): a = 33 lẻ không thể mỗi người quen 5 người!' : 'Đếm cạnh chéo: 4a = 3b ⟹ a + b = 7t ≤ 80'}</text>
        <text x="220" y="226" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">${st>=3 ? '★ t chẵn lớn nhất: t = 10 ⟹ a + b = 30 + 40 = 70 học sinh!' : ''}</text>
      `;
      el.querySelector('#vgr-info').innerHTML = `<div>Xây dựng đồ thị tồn tại cho <code>a = 30, b = 40</code>: chia thành 5 cụm hoàn chỉnh <code>(K₆, B₈)</code> độc lập!</div>`;
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('408-3', 'Máy Biến Đổi Đa Thức & Đại Lượng Bất Biến Biệt Thức Δ = b² − 4ac (4 ≠ 64 → Không Thể)', [
    '🖼️ <b>Hình gốc Đề 3:</b> Đa thức ban đầu <code>P₀(x) = x² + 4x + 3</code>; đích cần xét là <code>Q(x) = x² + 10x + 9</code>.',
    '👣 <b>Bước 1/4:</b> Phép 1 (tịnh tiến <code>x ↦ x + 1</code>) chỉ dịch ngang đồ thị parabol nên khoảng cách hai nghiệm & biệt thức <code>Δ</code> giữ nguyên!',
    '🔎 <b>Bước 2/4:</b> Phép 2 (nghịch đảo hệ số <code>x²·P(1/x)</code>: đổi chỗ <code>a ↔ c</code>) giữ nguyên tích <code>ac</code> nên <b>Δ = b² − 4ac BẤT BIẾN 100%</b>!',
    '📐 <b>Bước 3/4:</b> Tính biệt thức gốc: <code>Δ(P₀) = 4² − 4(1)(3) = 4</code>. Biệt thức đích: <code>Δ(Q) = 10² − 4(1)(9) = 64</code>!',
    '🎯 <b>Đáp án Đề 3:</b> Vì <code>4 ≠ 64</code> nên dù bấm máy bao nhiêu triệu bước cũng <b>KHÔNG THỂ</b> thu được <code>x² + 10x + 9</code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vpl-svg" viewBox="0 0 440 242" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Tự bấm thử 2 phép biến đổi trên máy:</span>
          <div style="display:flex;gap:5px;">
            <button id="vpl-op1" class="btn btn-amber">Phép 1: P(x+1)</button>
            <button id="vpl-op2" class="btn btn-recent">Phép 2: Đổi a ↔ c</button>
            <button id="vpl-rst" class="btn">↺ Gốc</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="vpl-info"></div>
      </div>
    `;
    let a = 1, b = 4, c = 3, stage = 0;
    const svg = el.querySelector('#vpl-svg');
    function render() {
      const del = b * b - 4 * a * c;
      svg.innerHTML = `
        <rect x="26" y="18" width="184" height="94" rx="10" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2" />
        <text x="118" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">Đa thức hiện tại P(x)</text>
        <text x="118" y="68" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">${a}x² + ${b}x + ${c}</text>
        <text x="118" y="95" text-anchor="middle" font-size="12.5" font-weight="900" fill="#10b981">${stage>=2 ? `Δ = b² − 4ac = ${del}` : 'Thử bấm Phép 1 & 2!'}</text>

        <rect x="230" y="18" width="184" height="94" rx="10" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="2" />
        <text x="322" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">Đa thức mục tiêu Q(x)</text>
        <text x="322" y="68" text-anchor="middle" font-size="14" font-weight="900" fill="var(--fg)">x² + 10x + 9</text>
        <text x="322" y="95" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ef4444">${stage>=3 ? 'Δ(Q) = 100 − 36 = 64' : 'Liệu có chạm tới được?'}</text>

        <rect x="26" y="122" width="388" height="68" rx="10" fill="var(--card)" stroke="var(--border)" />
        <line x1="44" y1="162" x2="396" y2="162" stroke="var(--border-bright)" stroke-width="1.5" />
        <path d="M 88 130 Q 118 188 148 130" fill="none" stroke="#38bdf8" stroke-width="2.2" />
        <circle cx="101" cy="162" r="3.6" fill="#10b981" /><circle cx="135" cy="162" r="3.6" fill="#10b981" />
        <text x="118" y="181" text-anchor="middle" font-size="10.8" font-weight="850" fill="#10b981">Độ mở √Δ = 2</text>

        <path d="M 244 128 Q 318 194 392 128" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="4,2" />
        <circle cx="268" cy="162" r="3.6" fill="#ef4444" /><circle cx="368" cy="162" r="3.6" fill="#ef4444" />
        <text x="318" y="181" text-anchor="middle" font-size="10.8" font-weight="850" fill="#ef4444">Độ mở mục tiêu √Δ = 8</text>

        <text x="220" y="216" text-anchor="middle" font-size="12.8" font-weight="900" fill="#10b981">
          ${stage >= 3 ? `★ Bất biến Δ luôn khóa cứng ở ${del} ≠ 64 ⟹ KHÔNG THỂ biến đổi thành Q(x)!` : 'Bấm thử "Phép 1" và "Phép 2" bên dưới để xem hệ số đổi nhưng Δ bất động!'}
        </text>
      `;
      el.querySelector('#vpl-info').innerHTML = `<div>Hệ số hiện tại <code>(${a}, ${b}, ${c})</code> → Biệt thức <code>Δ = ${b}² − 4(${a})(${c}) = <b style="color:var(--primary)">${del}</b></code> (không bao giờ đổi!).</div>`;
    }
    window.VIZ_ACTIVE_SET_STAGE = function (st) { stage = st; a = 1; b = 4; c = 3; render(); };
    el.querySelector('#vpl-op1').onclick = () => { const na = a, nb = 2*a + b, nc = a + b + c; a = na; b = nb; c = nc; stage = 4; render(); };
    el.querySelector('#vpl-op2').onclick = () => { const t = a; a = c; c = t; stage = 4; render(); };
    el.querySelector('#vpl-rst').onclick = () => { a = 1; b = 4; c = 3; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  regVar('408-4', 'Lan Truyền Ô Đỏ Trên Lưới Chữ Nhật 5 × 8 — Bất Biến Chu Vi P ≤ 26 → k_min = ⌈26/4⌉ = 7', [
    '🖼️ <b>Hình gốc Đề 4:</b> Mở rộng đề Chuyên Toán Hà Nội sang bảng chữ nhật <code>5 × 8</code> (40 ô); ô trắng kề <code>≥ 2</code> ô đỏ sẽ hóa đỏ.',
    '👣 <b>Bước 1/4:</b> Bất biến Chu vi vẫn giữ nguyên: <code>P</code> không bao giờ tăng! Khi cả bảng <code>5 × 8</code> đỏ kín thì <code>P_cuối = 2 × (5 + 8) = 26</code>!',
    '🔎 <b>Bước 2/4:</b> Vì <code>k</code> ô ban đầu có chu vi tối đa <code>4k</code> nên <code>4k ≥ 26 ⇒ k ≥ 6.5 ⇒ k ≥ 7</code> (với 6 ô thì <code>P₀ ≤ 24 &lt; 26</code> bị kẹt chắc chắn)!',
    '📐 <b>Bước 3/4:</b> Đặt <b>7 hạt giống</b>: 5 ô chéo <code>(1,1)..(5,5)</code> phủ khối 5×5, thêm <code>(1,7)</code> kéo thành 5×7 (<code>P = 24</code>), và <code>(5,8)</code> mở sang cột 8 (<code>P = 26</code>)!',
    '🎯 <b>Đáp án Đề 4:</b> Sau các nhịp sóng lan truyền, đủ <b>40/40 ô hóa đỏ</b> với <b>k<sub>min</sub> = 7 ô</b>! *(Nhấp trực tiếp vào ô trên lưới để tự thí nghiệm!)*'
  ], function (el) {
    const R = 5, C = 8;
    const seeds7 = [[0,0],[1,1],[2,2],[3,3],[4,4],[0,6],[4,7]];
    const seeds6 = [[0,0],[1,1],[2,2],[3,3],[4,4],[0,7]];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vp58-svg" viewBox="0 0 440 246" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thao tác thí nghiệm trực tiếp trên lưới 5 × 8:</span>
          <div style="display:flex;gap:5px;">
            <button id="vp58-6" class="btn btn-amber">Thử 6 ô (Kẹt!)</button>
            <button id="vp58-7" class="btn btn-primary">Đặt 7 ô tối ưu</button>
            <button id="vp58-step" class="btn btn-recent">+1 Bước lan</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="vp58-info"></div>
      </div>
    `;
    let grid = Array.from({ length: R }, () => Array(C).fill(0));
    let initSeeds = new Set();
    const svg = el.querySelector('#vp58-svg');

    function loadSeeds(list, steps) {
      grid = Array.from({ length: R }, () => Array(C).fill(0));
      initSeeds = new Set();
      list.forEach(([r, c]) => { grid[r][c] = 1; initSeeds.add(`${r},${c}`); });
      for (let s = 0; s < steps; s++) stepOnce();
    }
    function stepOnce() {
      const next = grid.map(row => row.slice());
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        if (grid[r][c]) continue;
        let nb = 0;
        if (r > 0 && grid[r-1][c]) nb++;
        if (r < R-1 && grid[r+1][c]) nb++;
        if (c > 0 && grid[r][c-1]) nb++;
        if (c < C-1 && grid[r][c+1]) nb++;
        if (nb >= 2) next[r][c] = 1;
      }
      grid = next;
    }
    function render() {
      let redCnt = 0, perim = 0, cells = '';
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        if (grid[r][c]) {
          redCnt++;
          if (r === 0 || !grid[r-1][c]) perim++;
          if (r === R-1 || !grid[r+1][c]) perim++;
          if (c === 0 || !grid[r][c-1]) perim++;
          if (c === C-1 || !grid[r][c+1]) perim++;
        }
        const x = 64 + c * 39, y = 22 + r * 35;
        const isSeed = initSeeds.has(`${r},${c}`);
        cells += `
          <g data-rc="${r},${c}" style="cursor:pointer">
            <rect x="${x}" y="${y}" width="35" height="31" rx="5"
              fill="${grid[r][c] ? (isSeed ? '#ef4444' : 'rgba(239,68,68,0.45)') : 'var(--card)'}"
              stroke="${grid[r][c] ? '#10b981' : 'var(--border)'}" stroke-width="${grid[r][c] ? 1.8 : 1.1}" />
            ${isSeed ? `<text x="${x+17.5}" y="${y+20}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">★</text>` : ''}
          </g>
        `;
      }
      svg.innerHTML = `
        ${cells}
        <text x="220" y="226" text-anchor="middle" font-size="13" font-weight="900" fill="${redCnt===40 ? '#10b981' : 'var(--amber)'}">
          Hạt giống k = ${initSeeds.size}  |  Đã đỏ: ${redCnt} / 40 ô  |  Chu vi P = ${perim} (Đích P_cuối = 26) ${redCnt===40 ? '★' : ''}
        </text>
      `;
      el.querySelector('#vp58-info').innerHTML = `<div>Công thức tổng quát bảng <code>m × n</code>: <code>k_min = ⌈(m + n) / 2⌉ = ⌈(5 + 8)/2⌉ = <b style="color:var(--primary)">7 ô</b></code>!</div>`;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st === 0) loadSeeds([], 0);
      else if (st === 1) loadSeeds(seeds6, 20);
      else if (st === 2) loadSeeds(seeds7, 0);
      else if (st === 3) loadSeeds(seeds7, 2);
      else loadSeeds(seeds7, 20);
      render();
    };
    svg.onclick = (e) => {
      const g = e.target.closest('[data-rc]');
      if (!g) return;
      const [r, c] = g.getAttribute('data-rc').split(',').map(Number);
      const key = `${r},${c}`;
      if (initSeeds.has(key)) initSeeds.delete(key); else initSeeds.add(key);
      const list = Array.from(initSeeds).map(s => s.split(',').map(Number));
      loadSeeds(list, 0);
      render();
    };
    el.querySelector('#vp58-6').onclick = () => { loadSeeds(seeds6, 20); render(); };
    el.querySelector('#vp58-7').onclick = () => { loadSeeds(seeds7, 0); render(); };
    el.querySelector('#vp58-step').onclick = () => { stepOnce(); render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // UNIFIED VARIANT VISUALIZER DISPATCHER WRAPPER
  // Automatically routes subExam >= 2 to its dedicated parameter-exact model!
  // ==========================================================================
  const _baseMountViz = window.mountVisualizer;
  window.mountVisualizer = function (vizId, mountEl, subExam, prob) {
    if (subExam && subExam >= 2 && prob) {
      const vKey = `${prob.id}-${subExam}`;
      const vFn = VREG[vKey];
      if (vFn && mountEl) {
        if (typeof window.VIZ_CLEANUP === 'function') {
          window.VIZ_CLEANUP();
          window.VIZ_CLEANUP = null;
        }
        window.VIZ_ACTIVE_SET_STAGE = null;
        mountEl.innerHTML = '';
        vFn(mountEl);
        return;
      }
    }
    if (typeof _baseMountViz === 'function') {
      _baseMountViz(vizId, mountEl);
    }
  };
})();
