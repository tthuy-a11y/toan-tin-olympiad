/* ==========================================================================
   V33 INTERACTIVE 5-STAGE SVG VISUALIZER UPGRADE — BATCH 1 (GRADE 6)
   9 Variant Engines: 115-3, 115-4, 114-2, 114-3, 114-4, 116-2, 116-3, 116-4, 103-4
   Clean Stage-0 (Zero Spoiler), 5 Distinct Stages, Live Sliders & High-Contrast SVG
   ========================================================================== */

(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});

  function regVar(key, title, caps, mountFn) {
    VCAP[key] = { title: title, caps: caps };
    VREG[key] = mountFn;
  }

  function escSvg(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function topTitle(text) {
    return '<text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">' + escSvg(text) + '</text>';
  }

  function rightPanel(header, headerColor, lines, subFooter, mainFooter, mainColor) {
    const ys = [86, 110, 134, 158, 182];
    let body = '';
    for (let i = 0; i < lines.length && i < 5; i++) {
      const ln = lines[i];
      if (!ln || !ln.text) continue;
      body += '<text x="389" y="' + ys[i] + '" text-anchor="middle" font-size="' + (ln.size || 10.3) + '" font-weight="' + (ln.weight || 700) + '" fill="' + (ln.color || 'var(--fg)') + '">' + escSvg(ln.text) + '</text>';
    }
    return (
      '<rect x="272" y="36" width="234" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.4"/>' +
      '<text x="389" y="56" text-anchor="middle" font-size="10.8" font-weight="900" fill="' + headerColor + '">' + escSvg(header) + '</text>' +
      '<line x1="286" y1="66" x2="492" y2="66" stroke="var(--border)"/>' +
      body +
      '<line x1="286" y1="198" x2="492" y2="198" stroke="var(--border)"/>' +
      (subFooter ? '<text x="389" y="218" text-anchor="middle" font-size="10.1" font-weight="700" fill="var(--muted)">' + escSvg(subFooter) + '</text>' : '') +
      '<text x="389" y="' + (subFooter ? 244 : 232) + '" text-anchor="middle" font-size="11.4" font-weight="900" fill="' + mainColor + '">' + escSvg(mainFooter) + '</text>'
    );
  }

  // ==========================================================================
  // 1. KEY 115-3: HAI XE ĐI NGƯỢC CHIỀU GẶP NHAU HAI LẦN (1·AB & 3·AB)
  // ==========================================================================
  regVar(
    '115-3',
    'Chuyển Động Ngược Chiều Gặp Nhau Hai Lần (Mô Hình 1·AB Và 3·AB)',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> An xuất phát từ <code>A</code>, Bình xuất phát từ <code>B</code>; lần gặp 1 tại <code>M₁</code> cách <code>A</code> là <code>40 km</code>, lần gặp 2 tại <code>M₂</code> cách <code>B</code> là <code>18 km</code>.',
      '👣 <b>Bước 1/4:</b> Tới lần gặp 1 (<code>M₁</code>): hai xe đi ngược chiều khép kín quãng đường nên tổng quãng đường cả hai xe là <b><code>1 × AB</code></b> (riêng An đi <code>40 km</code>).',
      '🔎 <b>Bước 2/4:</b> Khi mỗi xe chạm đầu bên kia, tổng quãng đường hai xe là <code>2 × AB</code>; quay đầu gặp lại tại <code>M₂</code> cộng thêm <code>1 × AB</code> thành <b><code>3 × AB</code></b>!',
      '📐 <b>Bước 3/4:</b> Tổng quãng đường gấp <code>3</code> lần nên thời gian gấp <code>3</code> lần ⇒ Riêng An cũng đi gấp 3 lần: <code>3 × 40 = 120 km</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> An đi trọn <code>AB</code> rồi quay lại từ <code>B</code> thêm <code>18 km</code> ⇒ <b>AB = 120 − 18 = 102 km</b>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-115-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>🚴 Tiến độ tổng quãng đường: <b id="v33-115-3-lbl" class="readout-mono">0.00 × AB</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-115-3-b1" class="btn">📍 Gặp 1 (1·AB)</button>' +
              '<button type="button" id="v33-115-3-b2" class="btn btn-primary">📍 Gặp 2 (3·AB)</button>' +
              '<button type="button" id="v33-115-3-br" class="btn">↺ Đầu</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-115-3-sl" type="range" min="0" max="300" step="5" value="0" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-115-3-info"></div>' +
        '</div>';

      let st = 0;
      let u = 0; // 0.00 .. 3.00 units of total combined AB
      const svg = el.querySelector('#v33-115-3-svg');
      const sl = el.querySelector('#v33-115-3-sl');
      const lbl = el.querySelector('#v33-115-3-lbl');
      const info = el.querySelector('#v33-115-3-info');

      function foldPosA(f) {
        if (f < 1) return f;
        if (f < 2) return 2 - f;
        return f - 2;
      }
      function foldPosB(f) {
        if (f < 1) return 1 - f;
        if (f < 2) return f - 1;
        return 3 - f;
      }

      function render() {
        const xA = 32, xB = 242, W = xB - xA;
        const xM1 = xA + (40 / 102) * W;
        const xM2 = xB - (18 / 102) * W;
        const fA = u * (40 / 102);
        const fB = u * (62 / 102);
        const curA = xA + foldPosA(fA) * W;
        const curB = xA + foldPosB(fB) * W;
        const anKm = (u * 40).toFixed(0);

        lbl.textContent = u.toFixed(2) + ' × AB';

        let bars = '';
        // Meet 1 schematic bar (y=152..166)
        bars += '<rect x="32" y="150" width="210" height="14" rx="4" fill="var(--card)" stroke="var(--border)"/>';
        if (st > 0 || u > 0.05) {
          const w1A = Math.min(1, u) * (xM1 - xA);
          const w1B = Math.min(1, u) * (xB - xM1);
          bars += '<rect x="' + xA + '" y="150" width="' + w1A.toFixed(1) + '" height="14" rx="3" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="1.3"/>';
          bars += '<rect x="' + (xB - w1B).toFixed(1) + '" y="150" width="' + w1B.toFixed(1) + '" height="14" rx="3" fill="rgba(217,119,6,0.30)" stroke="#d97706" stroke-width="1.3"/>';
        }

        // Meet 2 folded path of An (y=198..220)
        if (st > 1) {
          bars += '<line x1="32" y1="204" x2="242" y2="204" stroke="#10b981" stroke-width="2.6"/>';
          bars += '<line x1="242" y1="204" x2="242" y2="218" stroke="#10b981" stroke-width="2.2"/>';
          bars += '<line x1="242" y1="218" x2="' + xM2.toFixed(1) + '" y2="218" stroke="#e11d48" stroke-width="2.8"/>';
          bars += '<circle cx="' + xM2.toFixed(1) + '" cy="218" r="4" fill="#e11d48"/>';
        } else {
          bars += '<line x1="32" y1="210" x2="242" y2="210" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 3"/>';
        }

        const lines = st === 0 ? [
          { text: 'An đi từ A, Bình đi từ B', color: 'var(--fg)' },
          { text: 'Gặp lần 1: AM₁ = 40 km', color: '#10b981' },
          { text: 'Chạm đích quay đầu ngay', color: 'var(--muted)' },
          { text: 'Gặp lần 2: M₂B = 18 km', color: '#e11d48' },
          { text: 'Cần tìm: Quãng đường AB', color: '#0ea5e9' }
        ] : st === 1 ? [
          { text: 'Tới M₁: hai xe đi ngược chiều', color: 'var(--fg)' },
          { text: 'S_An + S_Bình = 1 × AB', color: '#0ea5e9' },
          { text: 'Trong mỗi 1 × AB chung:', color: 'var(--muted)' },
          { text: 'Riêng An đóng góp 40 km', color: '#10b981' },
          { text: 'Tỉ lệ vận tốc không đổi', color: '#d97706' }
        ] : st === 2 ? [
          { text: 'Chạm đích bên kia: 2 × AB', color: 'var(--fg)' },
          { text: 'Quay lại gặp ở M₂: +1 × AB', color: '#d97706' },
          { text: 'Tổng quãng đường cả 2 xe:', color: 'var(--muted)' },
          { text: 'S_tổng(lần 2) = 3 × AB', color: '#7c3aed' },
          { text: 'Gấp đúng 3 lần mốc gặp 1!', color: '#0ea5e9' }
        ] : st === 3 ? [
          { text: 'S_tổng gấp 3 ⇒ Thời gian × 3', color: '#7c3aed' },
          { text: 'Quãng đường An tới M₂:', color: 'var(--muted)' },
          { text: 'S_An = 3 × 40 = 120 km', color: '#10b981' },
          { text: 'Mà An đi trọn AB + 18 km:', color: 'var(--fg)' },
          { text: 'AB + 18 = 120 km', color: '#e11d48' }
        ] : [
          { text: 'Tổng 2 xe ở M₁: 1 × AB', color: '#0ea5e9' },
          { text: 'Tổng 2 xe ở M₂: 3 × AB', color: '#7c3aed' },
          { text: 'Hành trình An: 3 × 40 = 120 km', color: '#10b981' },
          { text: 'Trừ đoạn quay lại M₂B = 18 km', color: '#e11d48' },
          { text: 'Kiểm tra: Bình đi 186 km ✓', color: 'var(--muted)' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt để mô phỏng 2 xe' : (st < 4 ? 'So sánh hành trình An với đoạn AB' : 'AB = 3 × 40 − 18');
        const mainF = st === 0 ? 'AB = ? km' : (st === 1 ? 'Mốc 1: Tổng = 1 × AB' : (st === 2 ? 'Mốc 2: Tổng = 3 × AB' : (st === 3 ? 'AB + 18 = 120 km' : '🎯 Đáp án: AB = 102 km')));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        const leftStatus = st === 0
          ? 'AM₁ = 40 km | M₂B = 18 km'
          : (st === 1 ? 'Gặp 1 tại M₁: An đi 40 km' : (st === 2 ? 'Gặp 2 tại M₂: Tổng 2 xe = 3·AB' : (st === 3 ? 'An đi: 3 × 40 = 120 km' : 'AB = 120 − 18 = 102 km ✓')));

        const foldCap = st < 2
          ? 'Thanh tổng quãng đường lần gặp 1'
          : (st === 2 ? 'Quay đầu tại B: cộng dồn 3·AB' : 'Đường gấp khúc An: AB + 18 = 120');

        svg.innerHTML =
          topTitle('Hai Xe Ngược Chiều Gặp Nhau 2 Lần (1·AB Và 3·AB)') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="32" y="54" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0ea5e9">A</text>' +
          '<text x="' + xM1.toFixed(1) + '" y="54" text-anchor="middle" font-size="10.2" font-weight="800" fill="#10b981">M₁</text>' +
          '<text x="' + xM2.toFixed(1) + '" y="54" text-anchor="middle" font-size="10.2" font-weight="800" fill="#e11d48">M₂</text>' +
          '<text x="242" y="54" text-anchor="middle" font-size="10.5" font-weight="900" fill="#d97706">B</text>' +
          // Road track
          '<rect x="28" y="64" width="218" height="26" rx="6" fill="rgba(14,165,233,0.08)" stroke="var(--border)" stroke-width="1.4"/>' +
          '<line x1="32" y1="77" x2="242" y2="77" stroke="var(--border)" stroke-dasharray="5 4"/>' +
          '<line x1="' + xM1.toFixed(1) + '" y1="62" x2="' + xM1.toFixed(1) + '" y2="92" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3 2"/>' +
          '<line x1="' + xM2.toFixed(1) + '" y1="62" x2="' + xM2.toFixed(1) + '" y2="92" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="3 2"/>' +
          // Cyclist markers
          '<circle cx="' + curA.toFixed(1) + '" cy="71" r="5.5" fill="#10b981" stroke="var(--card)" stroke-width="1.4"/>' +
          '<circle cx="' + curB.toFixed(1) + '" cy="83" r="5.5" fill="#d97706" stroke="var(--card)" stroke-width="1.4"/>' +
          '<text x="137" y="109" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">' + escSvg('An (xanh): ' + anKm + ' km | Tổng: ' + u.toFixed(2) + '·AB') + '</text>' +
          '<text x="137" y="138" text-anchor="middle" font-size="10.1" font-weight="800" fill="#7c3aed">Sơ đồ cộng dồn quãng đường</text>' +
          bars +
          '<text x="137" y="184" text-anchor="middle" font-size="9.9" font-weight="700" fill="var(--muted)">' + escSvg(foldCap) + '</text>' +
          '<rect x="28" y="230" width="218" height="24" rx="6" fill="' + (st === 4 ? 'rgba(16,185,129,0.16)' : 'rgba(14,165,233,0.10)') + '" stroke="' + (st === 4 ? '#10b981' : '#0ea5e9') + '"/>' +
          '<text x="137" y="246" text-anchor="middle" font-size="10.3" font-weight="900" fill="' + (st === 4 ? '#10b981' : 'var(--fg)') + '">' + escSvg(leftStatus) + '</text>' +
          rightPanel('PHÂN TÍCH QUY LUẬT 1·AB – 3·AB', '#0ea5e9', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Mô hình ban đầu: Lần gặp 1 cách <b>A</b> là <b>40 km</b>, lần gặp 2 cách <b>B</b> là <b>18 km</b>. Hãy kéo thanh trượt để quan sát hai xe gặp nhau!'
          : 'Tiến độ <b>' + u.toFixed(2) + ' × AB</b>: An đã đạp <b>' + anKm + ' km</b>' +
            (st === 4 ? ' ⇒ Tại lần gặp 2 (3·AB), An đi <b>120 km = AB + 18 km</b> ⇒ <b>AB = 102 km</b>.' : '.');
      }

      sl.oninput = function () {
        u = parseInt(sl.value, 10) / 100;
        if (st === 0 && u > 0) st = u > 2.5 ? 3 : 1;
        render();
      };
      el.querySelector('#v33-115-3-b1').onclick = function () {
        u = 1.0; sl.value = '100'; if (st === 0) st = 1; render();
      };
      el.querySelector('#v33-115-3-b2').onclick = function () {
        u = 3.0; sl.value = '300'; if (st < 3) st = 3; render();
      };
      el.querySelector('#v33-115-3-br').onclick = function () {
        u = 0; sl.value = '0'; render();
      };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        const mapU = [0, 1.0, 2.2, 3.0, 3.0];
        u = mapU[s] !== undefined ? mapU[s] : 0;
        sl.value = String(Math.round(u * 100));
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 2. KEY 115-4: BA VÒI NƯỚC MỞ TỪNG CẶP ĐÔI MỘT (12h – 15h – 20h)
  // ==========================================================================
  regVar(
    '115-4',
    'Ba Vòi Nước Mở Đôi Một (12h, 15h, 20h) & Phương Pháp Dung Tích Ảo BCNN',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mở cặp <code>(1+2)</code> đầy sau <code>12h</code>, cặp <code>(2+3)</code> đầy sau <code>15h</code>, cặp <code>(1+3)</code> đầy sau <code>20h</code>.',
      '👣 <b>Bước 1/4:</b> Chọn dung tích bể ảo <code>V = BCNN(12, 15, 20) = 60 lít</code> để khử hoàn toàn phân số!',
      '🔎 <b>Bước 2/4:</b> Lưu lượng từng cặp mỗi giờ: <code>V₁+V₂ = 5 L/h</code>, <code>V₂+V₃ = 4 L/h</code>, <code>V₁+V₃ = 3 L/h</code>!',
      '📐 <b>Bước 3/4:</b> Cộng đối xứng rồi chia đôi: <code>V₁ + V₂ + V₃ = (5 + 4 + 3) ÷ 2 = 6 L/h</code> (riêng từng vòi <code>2, 3, 1 L/h</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mở đồng thời cả 3 vòi chảy đầy bể <code>60 lít</code> sau đúng <b>60 ÷ 6 = 10 giờ</b>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-115-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>🚰 Thời gian mở vòi: <b id="v33-115-4-lbl" class="readout-mono">0 giờ</b></span>' +
            '<div style="display:flex;gap:4px;">' +
              '<button type="button" id="v33-115-4-p12" class="btn">Cặp 1+2</button>' +
              '<button type="button" id="v33-115-4-p23" class="btn">Cặp 2+3</button>' +
              '<button type="button" id="v33-115-4-p13" class="btn">Cặp 1+3</button>' +
              '<button type="button" id="v33-115-4-pall" class="btn btn-primary">⚡ Cả 3 vòi</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-115-4-sl" type="range" min="0" max="20" step="1" value="0" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-115-4-info"></div>' +
        '</div>';

      let st = 0;
      let mode = '12'; // '12' (5 L/h), '23' (4 L/h), '13' (3 L/h), '123' (6 L/h)
      let hrs = 0;
      const svg = el.querySelector('#v33-115-4-svg');
      const sl = el.querySelector('#v33-115-4-sl');
      const lbl = el.querySelector('#v33-115-4-lbl');
      const info = el.querySelector('#v33-115-4-info');

      const rates = { '12': 5, '23': 4, '13': 3, '123': 6 };
      const modeNames = { '12': 'Vòi 1 + Vòi 2', '23': 'Vòi 2 + Vòi 3', '13': 'Vòi 1 + Vòi 3', '123': 'Cả 3 vòi (1+2+3)' };

      function render() {
        const rate = rates[mode] || 5;
        const liters = Math.min(60, hrs * rate);
        const pct = Math.round((liters / 60) * 100);
        const tankY = 82, tankH = 128;
        const fillH = Math.round((liters / 60) * (tankH - 6));
        const waterY = tankY + tankH - 3 - fillH;

        const on1 = mode.indexOf('1') > -1;
        const on2 = mode.indexOf('2') > -1;
        const on3 = mode.indexOf('3') > -1;

        lbl.textContent = hrs + ' giờ';

        function drawValve(cx, name, active, col) {
          let s = '<rect x="' + (cx - 18) + '" y="42" width="36" height="20" rx="5" fill="' + (active ? 'rgba(16,185,129,0.18)' : 'var(--card)') + '" stroke="' + (active ? col : 'var(--border)') + '" stroke-width="1.6"/>';
          s += '<text x="' + cx + '" y="56" text-anchor="middle" font-size="10.2" font-weight="900" fill="' + (active ? col : 'var(--muted)') + '">' + escSvg(name) + '</text>';
          s += '<rect x="' + (cx - 3) + '" y="62" width="6" height="20" fill="' + (active ? col : 'var(--border)') + '"/>';
          if (active && hrs > 0 && liters < 60) {
            s += '<line x1="' + cx + '" y1="82" x2="' + cx + '" y2="' + waterY + '" stroke="' + col + '" stroke-width="3" stroke-dasharray="4 3"/>';
          }
          return s;
        }

        let ticks = '';
        if (st > 0) {
          for (let k = 1; k < 6; k++) {
            const ty = tankY + tankH - 3 - Math.round((k / 6) * (tankH - 6));
            ticks += '<line x1="52" y1="' + ty + '" x2="62" y2="' + ty + '" stroke="var(--border)" stroke-width="1.2"/>';
          }
        }

        const capLabel = st === 0 ? 'Bể chứa (dung tích V)' : 'Bể ảo V = 60 Lít';
        const levelLabel = st === 0
          ? ('Mức đầy: ' + pct + '% bể')
          : ('Đã chảy: ' + liters + ' / 60 Lít (' + pct + '%)');
        const flowLabel = st === 0
          ? (mode === '123' ? 'Chế độ thử 3 vòi' : 'Đang chọn: ' + modeNames[mode])
          : (st < 3 && mode === '123' ? 'Tổng lưu lượng đang giải...' : ('Lưu lượng: ' + rate + ' Lít/giờ'));

        const lines = st === 0 ? [
          { text: 'Mở (V₁ + V₂): đầy sau 12 giờ', color: '#0ea5e9' },
          { text: 'Mở (V₂ + V₃): đầy sau 15 giờ', color: '#10b981' },
          { text: 'Mở (V₁ + V₃): đầy sau 20 giờ', color: '#d97706' },
          { text: 'Mỗi vòi xuất hiện đúng 2 lần', color: 'var(--muted)' },
          { text: 'Hỏi mở cả 3 vòi: bao lâu đầy?', color: '#7c3aed' }
        ] : st === 1 ? [
          { text: 'Bước khử phân số thông minh:', color: 'var(--muted)' },
          { text: 'Đặt dung tích ảo V = BCNN', color: 'var(--fg)' },
          { text: 'BCNN(12, 15, 20) = 60 Lít', color: '#0ea5e9' },
          { text: 'Chia bể thành 6 vạch × 10 Lít', color: '#10b981' },
          { text: 'Mọi lưu lượng đều nguyên!', color: '#d97706' }
        ] : st === 2 ? [
          { text: 'Lưu lượng từng cặp vòi:', color: 'var(--muted)' },
          { text: 'V₁ + V₂ = 60 ÷ 12 = 5 L/h', color: '#0ea5e9' },
          { text: 'V₂ + V₃ = 60 ÷ 15 = 4 L/h', color: '#10b981' },
          { text: 'V₁ + V₃ = 60 ÷ 20 = 3 L/h', color: '#d97706' },
          { text: 'Cộng vế theo vế 3 phương trình', color: '#7c3aed' }
        ] : st === 3 ? [
          { text: '2×(V₁ + V₂ + V₃) = 5 + 4 + 3', color: 'var(--fg)' },
          { text: '⇒ V₁ + V₂ + V₃ = 12 ÷ 2 = 6 L/h', color: '#10b981' },
          { text: 'Suy ra riêng từng vòi dương:', color: 'var(--muted)' },
          { text: 'V₁ = 2, V₂ = 3, V₃ = 1 (L/h)', color: '#0ea5e9' },
          { text: 'Mỗi giờ cả 3 vòi bơm 6 Lít', color: '#d97706' }
        ] : [
          { text: 'Dung tích bể ảo: V = 60 Lít', color: '#0ea5e9' },
          { text: 'Tổng lưu lượng 3 vòi: 6 L/h', color: '#10b981' },
          { text: 'V₁ = 2 L/h, V₂ = 3 L/h, V₃ = 1 L/h', color: 'var(--fg)' },
          { text: 'Thời gian = 60 ÷ 6 = 10 giờ', color: '#d97706' },
          { text: 'Kiểm chứng 3 cặp: 12h, 15h, 20h ✓', color: 'var(--muted)' }
        ];

        const subF = st === 0 ? 'Bấm chọn cặp vòi & kéo số giờ' : 'Cộng đối xứng 3 cặp vòi chia 2';
        const mainF = st === 0 ? 'Thời gian 3 vòi = ? giờ' : (st === 1 ? 'V_ảo = 60 Lít' : (st === 2 ? 'Tổng 3 cặp = 12 L/h' : (st === 3 ? 'V₁ + V₂ + V₃ = 6 L/h' : '🎯 Đáp án: 10 giờ')));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('Ba Vòi Nước Mở Đôi Một (12h, 15h, 20h) — Bể Ảo BCNN') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          drawValve(76, st > 2 ? 'V₁(2L)' : 'Vòi 1', on1, '#0ea5e9') +
          drawValve(138, st > 2 ? 'V₂(3L)' : 'Vòi 2', on2, '#10b981') +
          drawValve(200, st > 2 ? 'V₃(1L)' : 'Vòi 3', on3, '#d97706') +
          '<rect x="50" y="82" width="176" height="128" rx="9" fill="var(--card)" stroke="#0ea5e9" stroke-width="2.2"/>' +
          (fillH > 0 ? '<rect x="53" y="' + waterY + '" width="170" height="' + fillH + '" rx="6" fill="' + (liters === 60 && st === 4 ? 'rgba(16,185,129,0.30)' : 'rgba(14,165,233,0.25)') + '"/>' : '') +
          ticks +
          '<text x="138" y="122" text-anchor="middle" font-size="11.2" font-weight="900" fill="var(--fg)">' + escSvg(capLabel) + '</text>' +
          '<text x="138" y="152" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0ea5e9">' + escSvg(levelLabel) + '</text>' +
          '<text x="138" y="182" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">' + escSvg(flowLabel) + '</text>' +
          '<rect x="30" y="224" width="216" height="26" rx="6" fill="' + (st === 4 ? 'rgba(16,185,129,0.16)' : 'rgba(124,58,237,0.10)') + '" stroke="' + (st === 4 ? '#10b981' : '#7c3aed') + '"/>' +
          '<text x="138" y="241" text-anchor="middle" font-size="10.3" font-weight="900" fill="' + (st === 4 ? '#10b981' : 'var(--fg)') + '">' +
            escSvg(st === 4 ? 'Cả 3 vòi (6 L/h): Đầy sau 10 giờ ✓' : (modeNames[mode] + ' • t = ' + hrs + 'h')) +
          '</text>' +
          rightPanel('PHƯƠNG PHÁP ĐỐI XỨNG BCNN', '#0ea5e9', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Đang thử <b>' + modeNames[mode] + '</b> tại <b>t = ' + hrs + ' giờ</b> (' + pct + '% bể). Tiến qua các bước để dựng bể ảo BCNN = 60 lít!'
          : 'Chế độ <b>' + modeNames[mode] + '</b> (' + rate + ' L/h) sau <b>' + hrs + ' giờ</b> bơm được <b>' + liters + ' / 60 lít</b>' +
            (st === 4 ? ' ⇒ Mở cả 3 vòi đầy bể sau đúng <b>10 giờ</b>!' : '.');
      }

      sl.oninput = function () {
        hrs = parseInt(sl.value, 10);
        if (st === 0 && mode === '123') st = 3;
        render();
      };
      el.querySelector('#v33-115-4-p12').onclick = function () { mode = '12'; hrs = 12; sl.value = '12'; render(); };
      el.querySelector('#v33-115-4-p23').onclick = function () { mode = '23'; hrs = 15; sl.value = '15'; render(); };
      el.querySelector('#v33-115-4-p13').onclick = function () { mode = '13'; hrs = 20; sl.value = '20'; render(); };
      el.querySelector('#v33-115-4-pall').onclick = function () { mode = '123'; if (st < 3) st = 3; hrs = 10; sl.value = '10'; render(); };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        const cfg = [
          { m: '12', h: 0 },
          { m: '12', h: 6 },
          { m: '23', h: 10 },
          { m: '123', h: 5 },
          { m: '123', h: 10 }
        ][s] || { m: '12', h: 0 };
        mode = cfg.m;
        hrs = cfg.h;
        sl.value = String(hrs);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 3. KEY 114-2: ĐỊNH LÝ CÁNH BƯỚM TRONG HÌNH THANG (4 cm² & 9 cm²)
  // ==========================================================================
  regVar(
    '114-2',
    'Định Lý Cánh Bướm Trong Hình Thang & Tỉ Số Diện Tích Qua Đường Chéo',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình thang <code>ABCD</code> (<code>AB ∥ CD</code>) có hai đường chéo cắt tại <code>O</code>; biết <code>S(△OAB) = 4 cm²</code> và <code>S(△OCD) = 9 cm²</code>.',
      '👣 <b>Bước 1/4:</b> Vì <code>AB ∥ CD</code> nên <code>S(△DAB) = S(△CAB)</code>; cùng bớt phần chung <code>△OAB</code> suy ra hai cánh bướm bằng nhau: <code>S(△OAD) = S(△OBC) = x</code>!',
      '🔎 <b>Bước 2/4:</b> Xét dọc đường chéo <code>AC</code>: tỉ số đoạn thẳng bằng tỉ số diện tích <code>OA / OC = 4 / x = x / 9</code>!',
      '📐 <b>Bước 3/4:</b> Nhân chéo <code>x² = 4 × 9 = 36 ⇒ x = 6 cm²</code> cho mỗi cánh bướm hai bên!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng đủ 4 mảnh tam giác: <code>4 + 6 + 6 + 9 = (2 + 3)² =</code> <b>25 cm²</b>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-114-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>🦋 Trượt song song đáy AB: <b id="v33-114-2-lbl" class="readout-mono">Δx = 0</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-114-2-iso" class="btn">📐 Cân đối</button>' +
              '<button type="button" id="v33-114-2-skw" class="btn btn-primary">↔ Nghiêng cánh bướm</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-114-2-sl" type="range" min="-32" max="32" step="2" value="0" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-114-2-info"></div>' +
        '</div>';

      let st = 0;
      let sh = 0; // horizontal shear of top base AB (-32 .. +32)
      const svg = el.querySelector('#v33-114-2-svg');
      const sl = el.querySelector('#v33-114-2-sl');
      const lbl = el.querySelector('#v33-114-2-lbl');
      const info = el.querySelector('#v33-114-2-info');

      function pt(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }

      function render() {
        const A = [78 + sh, 64];
        const B = [198 + sh, 64];
        const D = [48, 222];
        const C = [228, 222];
        const O = [0.6 * A[0] + 0.4 * C[0], 127.2];

        const wingFill = st === 0 ? 'rgba(14,165,233,0.06)' : (st === 4 ? 'rgba(16,185,129,0.32)' : 'rgba(16,185,129,0.22)');
        const wingTxt = st === 0 ? '?' : (st < 3 ? 'x' : '6 cm²');
        const wingCol = st === 0 ? 'var(--muted)' : '#10b981';

        const lx = 82 + 0.53 * sh;
        const rx = 194 + 0.53 * sh;

        lbl.textContent = 'Δx = ' + (sh > 0 ? '+' + sh : sh);

        let aux = '';
        if (st === 1) {
          aux += '<line x1="' + D[0] + '" y1="64" x2="' + D[0] + '" y2="222" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>';
          aux += '<line x1="42" y1="64" x2="236" y2="64" stroke="#7c3aed" stroke-width="1.1" stroke-dasharray="3 3"/>';
        }
        if (st === 2) {
          aux += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="#7c3aed" stroke-width="3"/>';
        }

        const lines = st === 0 ? [
          { text: 'Hình thang ABCD (AB ∥ CD)', color: 'var(--fg)' },
          { text: 'Hai đường chéo cắt nhau tại O', color: 'var(--muted)' },
          { text: 'Tam giác trên: S(OAB) = 4 cm²', color: '#0ea5e9' },
          { text: 'Tam giác dưới: S(OCD) = 9 cm²', color: '#d97706' },
          { text: 'Cần tìm: Tổng diện tích ABCD', color: '#7c3aed' }
        ] : st === 1 ? [
          { text: 'AB ∥ CD ⇒ Cùng chiều cao h', color: '#7c3aed' },
          { text: '⇒ S(△DAB) = S(△CAB)', color: 'var(--fg)' },
          { text: 'Cùng trừ phần chung S(△OAB):', color: 'var(--muted)' },
          { text: 'S(△OAD) = S(△OBC) = x', color: '#10b981' },
          { text: 'Hai cánh bướm luôn bằng nhau!', color: '#0ea5e9' }
        ] : st === 2 ? [
          { text: 'Xét đường chéo AC (màu tím):', color: '#7c3aed' },
          { text: 'Chung đỉnh B: OA/OC = 4 / x', color: '#0ea5e9' },
          { text: 'Chung đỉnh D: OA/OC = x / 9', color: '#d97706' },
          { text: 'Bắc cầu tỉ số đoạn thẳng:', color: 'var(--muted)' },
          { text: '4 / x = x / 9', color: '#10b981' }
        ] : st === 3 ? [
          { text: 'Từ tỉ lệ thức 4 / x = x / 9:', color: 'var(--muted)' },
          { text: 'Nhân chéo: x × x = 4 × 9 = 36', color: 'var(--fg)' },
          { text: 'Vì diện tích x > 0:', color: 'var(--muted)' },
          { text: '⇒ x = 6 cm² (mỗi cánh bên)', color: '#10b981' },
          { text: 'Bất biến khi trượt AB ∥ CD!', color: '#0ea5e9' }
        ] : [
          { text: 'Mảnh trên S(OAB) = 4 cm²', color: '#0ea5e9' },
          { text: 'Hai cánh bướm: 6 + 6 = 12 cm²', color: '#10b981' },
          { text: 'Mảnh dưới S(OCD) = 9 cm²', color: '#d97706' },
          { text: 'Công thức đẹp: (√4 + √9)²', color: '#7c3aed' },
          { text: 'Tổng: 4 + 6 + 6 + 9 = 25 cm² ✓', color: '#10b981' }
        ];

        const subF = st === 0 ? 'Trượt đáy AB để kiểm nghiệm bất biến' : 'Định lý Cánh bướm hình thang';
        const mainF = st === 0 ? 'S(ABCD) = ? cm²' : (st === 1 ? 'Hai cánh bên: S = x' : (st === 2 ? 'Tỉ lệ: 4 / x = x / 9' : (st === 3 ? 'Mỗi cánh: x = 6 cm²' : '🎯 Đáp án: 25 cm²')));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('Định Lý Cánh Bướm Hình Thang (AB ∥ CD) Qua Giao Điểm O') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(A) + ' ' + pt(B) + '" fill="rgba(14,165,233,0.24)" stroke="#0ea5e9" stroke-width="1.8"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(D) + ' ' + pt(C) + '" fill="rgba(217,119,6,0.24)" stroke="#d97706" stroke-width="1.8"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(A) + ' ' + pt(D) + '" fill="' + wingFill + '" stroke="#10b981" stroke-width="1.8"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(B) + ' ' + pt(C) + '" fill="' + wingFill + '" stroke="#10b981" stroke-width="1.8"/>' +
          (st === 4 ? '<polygon points="' + pt(A) + ' ' + pt(B) + ' ' + pt(C) + ' ' + pt(D) + '" fill="none" stroke="#10b981" stroke-width="2.6"/>' : '') +
          aux +
          '<circle cx="' + O[0].toFixed(1) + '" cy="' + O[1].toFixed(1) + '" r="3.5" fill="#7c3aed"/>' +
          '<text x="' + (A[0] - 6).toFixed(1) + '" y="55" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">A</text>' +
          '<text x="' + (B[0] + 6).toFixed(1) + '" y="55" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">B</text>' +
          '<text x="' + ((A[0] + B[0] + O[0]) / 3).toFixed(1) + '" y="88" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0ea5e9">4 cm²</text>' +
          '<text x="' + lx.toFixed(1) + '" y="140" text-anchor="middle" font-size="10.8" font-weight="900" fill="' + wingCol + '">' + escSvg(wingTxt) + '</text>' +
          '<text x="' + O[0].toFixed(1) + '" y="140" text-anchor="middle" font-size="10.2" font-weight="900" fill="#7c3aed">O</text>' +
          '<text x="' + rx.toFixed(1) + '" y="140" text-anchor="middle" font-size="10.8" font-weight="900" fill="' + wingCol + '">' + escSvg(wingTxt) + '</text>' +
          '<text x="' + ((D[0] + C[0] + O[0]) / 3).toFixed(1) + '" y="194" text-anchor="middle" font-size="11.2" font-weight="900" fill="#d97706">9 cm²</text>' +
          '<text x="38" y="238" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">D</text>' +
          '<text x="138" y="246" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--muted)">' + escSvg(st === 4 ? 'Tổng 4 mảnh = 25 cm² ✓' : 'Đáy song song: AB ∥ CD') + '</text>' +
          '<text x="238" y="238" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">C</text>' +
          rightPanel('SUY LUẬN ĐỊNH LÝ CÁNH BƯỚM', '#10b981', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Trượt song song đáy <b>AB</b> (<code>Δx = ' + sh + '</code>): hai đáy vẫn song song nên diện tích <code>4 cm²</code> và <code>9 cm²</code> được bảo toàn!'
          : 'Độ trượt <code>Δx = ' + sh + '</code>: Hai cánh bướm <b>S(OAD) = S(OBC)' + (st > 2 ? ' = 6 cm²' : ' = x') + '</b> không phụ thuộc độ nghiêng hình thang' +
            (st === 4 ? ' ⇒ <b>S(ABCD) = 25 cm²</b>.' : '.');
      }

      sl.oninput = function () {
        sh = parseInt(sl.value, 10);
        render();
      };
      el.querySelector('#v33-114-2-iso').onclick = function () { sh = 0; sl.value = '0'; render(); };
      el.querySelector('#v33-114-2-skw').onclick = function () { sh = 24; sl.value = '24'; render(); };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        sh = s === 2 ? 16 : 0;
        sl.value = String(sh);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 4. KEY 114-3: QUY TẮC TÍCH CHÉO DIỆN TÍCH 4 MẢNH TỨ GIÁC LỒI BẤT KỲ
  // ==========================================================================
  regVar(
    '114-3',
    'Quy Tắc Tích Chéo Diện Tích Bốn Tam Giác Trong Tứ Giác Lồi',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tứ giác lồi <code>ABCD</code> không có cạnh song song: biết <code>S(△OAB) = 6 m²</code>, <code>S(△OBC) = 15 m²</code>, <code>S(△OCD) = 20 m²</code>.',
      '👣 <b>Bước 1/4:</b> Nhìn nửa trên đỉnh <code>B</code> dọc đường chéo <code>AC</code>: <code>OA / OC = S(△OAB) / S(△OBC) = 6 / 15 = 2 / 5</code>.',
      '🔎 <b>Bước 2/4:</b> Nhìn nửa dưới đỉnh <code>D</code> cũng trên <code>AC</code>: <code>S(△OAD) / S(△OCD) = OA / OC = 2 / 5</code>!',
      '📐 <b>Bước 3/4:</b> Quy tắc tích chéo hai tam giác đối đỉnh: <code>S(△OAB) × S(△OCD) = S(△OBC) × S(△OAD) = 120</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích luống hoa thứ tư là <b>S(△OAD) = 120 ÷ 15 = 8 m²</b>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-114-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>🌷 Thử thay đổi luống S(OCD): <b id="v33-114-3-lbl" class="readout-mono">20 m²</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-114-3-b15" class="btn">S₃ = 15 m²</button>' +
              '<button type="button" id="v33-114-3-b20" class="btn btn-primary">📌 Đề gốc (20 m²)</button>' +
              '<button type="button" id="v33-114-3-b25" class="btn">S₃ = 25 m²</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-114-3-sl" type="range" min="10" max="30" step="5" value="20" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-114-3-info"></div>' +
        '</div>';

      let st = 0;
      let s3 = 20; // S(OCD) in multiples of 5; S(OAD) = (6 * s3) / 15 = 0.4 * s3 (integer!)
      const svg = el.querySelector('#v33-114-3-svg');
      const sl = el.querySelector('#v33-114-3-sl');
      const lbl = el.querySelector('#v33-114-3-lbl');
      const info = el.querySelector('#v33-114-3-info');

      function pt(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }

      function render() {
        const s4 = (6 * s3) / 15;
        const prod = 6 * s3;
        const scaleD = 0.72 + (s3 / 20) * 0.28; // visual stretch of OD proportional to s3
        const O = [126, 114];
        const A = [82, 70];
        const C = [234, 222];
        const B = [195, 66];
        const D = [126 - 78 * scaleD, 114 + 56 * scaleD];

        lbl.textContent = s3 + ' m²';

        const f1 = st === 3 ? 'rgba(14,165,233,0.34)' : 'rgba(14,165,233,0.20)';
        const f2 = st === 3 ? 'rgba(217,119,6,0.34)' : 'rgba(217,119,6,0.20)';
        const f3 = st === 3 ? 'rgba(14,165,233,0.34)' : 'rgba(124,58,237,0.18)';
        const f4 = st === 4 ? 'rgba(16,185,129,0.36)' : (st === 3 ? 'rgba(217,119,6,0.28)' : 'rgba(225,29,72,0.14)');
        const s4Label = st < 4 ? (st > 1 ? 'S₄' : '?') : (s4 + ' m²');
        const s4Col = st === 4 ? '#10b981' : '#e11d48';

        let aux = '';
        if (st > 0) {
          aux += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="#7c3aed" stroke-width="2.6"/>';
        }
        if (st === 1) {
          aux += '<line x1="' + B[0] + '" y1="' + B[1] + '" x2="152" y2="140" stroke="#0ea5e9" stroke-width="1.5" stroke-dasharray="4 3"/>';
        }
        if (st === 2) {
          aux += '<line x1="' + D[0].toFixed(1) + '" y1="' + D[1].toFixed(1) + '" x2="102" y2="90" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4 3"/>';
        }

        const lines = st === 0 ? [
          { text: 'Tứ giác lồi ABCD bất kỳ', color: 'var(--fg)' },
          { text: 'Không có cặp cạnh nào song song', color: 'var(--muted)' },
          { text: 'S(OAB) = 6 m², S(OBC) = 15 m²', color: '#0ea5e9' },
          { text: 'Luống dưới: S(OCD) = ' + s3 + ' m²', color: '#7c3aed' },
          { text: 'Cần tìm: Luống thứ tư S(OAD)', color: '#e11d48' }
        ] : st === 1 ? [
          { text: 'Xét △OAB và △OBC trên đáy AC:', color: 'var(--fg)' },
          { text: 'Chung đường cao hạ từ đỉnh B', color: '#0ea5e9' },
          { text: '⇒ OA / OC = S(OAB) / S(OBC)', color: 'var(--muted)' },
          { text: 'OA / OC = 6 / 15 = 2 / 5', color: '#10b981' },
          { text: 'Tỉ số chia đoạn chéo là 2 : 5', color: '#7c3aed' }
        ] : st === 2 ? [
          { text: 'Xét △OAD và △OCD trên đáy AC:', color: 'var(--fg)' },
          { text: 'Chung đường cao hạ từ đỉnh D', color: '#e11d48' },
          { text: '⇒ S(OAD) / S(OCD) = OA / OC', color: 'var(--muted)' },
          { text: 'S₄ / ' + s3 + ' = 2 / 5', color: '#d97706' },
          { text: 'Bắc cầu tỉ số qua cạnh AC!', color: '#7c3aed' }
        ] : st === 3 ? [
          { text: 'Nhân chéo hai tỉ số bằng nhau:', color: 'var(--muted)' },
          { text: 'S(OAB) × S(OCD) = 6 × ' + s3 + ' = ' + prod, color: '#0ea5e9' },
          { text: 'S(OBC) × S(OAD) = 15 × S₄', color: '#d97706' },
          { text: '⇒ 15 × S₄ = ' + prod, color: '#7c3aed' },
          { text: 'Tích 2 mảnh đối diện bằng nhau!', color: '#10b981' }
        ] : [
          { text: 'Tích cặp đối 1: 6 × ' + s3 + ' = ' + prod, color: '#0ea5e9' },
          { text: 'Tích cặp đối 2: 15 × ' + s4 + ' = ' + prod, color: '#10b981' },
          { text: 'Tỉ số trên: 6 : 15 = 2 : 5', color: 'var(--muted)' },
          { text: 'Tỉ số dưới: ' + s4 + ' : ' + s3 + ' = 2 : 5 ✓', color: 'var(--fg)' },
          { text: 'Luống hoa thứ tư: ' + s4 + ' m²', color: '#10b981' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt đổi diện tích S(OCD)' : 'Quy tắc tích chéo: S₁ × S₃ = S₂ × S₄';
        const mainF = st === 0 ? 'S(OAD) = ? m²' : (st === 1 ? 'OA : OC = 2 : 5' : (st === 2 ? 'S₄ : ' + s3 + ' = 2 : 5' : (st === 3 ? '15 × S₄ = ' + prod : ('🎯 Đáp án: S(OAD) = ' + s4 + ' m²'))));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('Quy Tắc Tích Chéo Diện Tích Bốn Mảnh Tứ Giác Lồi') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(A) + ' ' + pt(B) + '" fill="' + f1 + '" stroke="#0ea5e9" stroke-width="1.8"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(B) + ' ' + pt(C) + '" fill="' + f2 + '" stroke="#d97706" stroke-width="1.8"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(C) + ' ' + pt(D) + '" fill="' + f3 + '" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<polygon points="' + pt(O) + ' ' + pt(D) + ' ' + pt(A) + '" fill="' + f4 + '" stroke="' + s4Col + '" stroke-width="2.1"/>' +
          aux +
          '<circle cx="126" cy="114" r="3.5" fill="#7c3aed"/>' +
          '<text x="74" y="60" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">A</text>' +
          '<text x="203" y="58" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">B</text>' +
          '<text x="136" y="86" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0ea5e9">6 m²</text>' +
          '<text x="130" y="111" text-anchor="middle" font-size="10" font-weight="900" fill="#7c3aed">O</text>' +
          '<text x="75" y="136" text-anchor="middle" font-size="11" font-weight="900" fill="' + s4Col + '">' + escSvg(s4Label) + '</text>' +
          '<text x="192" y="136" text-anchor="middle" font-size="10.8" font-weight="900" fill="#d97706">15 m²</text>' +
          '<text x="' + (D[0] - 8).toFixed(1) + '" y="' + (D[1] + 4).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">D</text>' +
          '<text x="134" y="178" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3aed">' + escSvg(s3 + ' m²') + '</text>' +
          '<text x="244" y="224" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">C</text>' +
          '<text x="138" y="248" text-anchor="middle" font-size="10.1" font-weight="800" fill="' + (st === 4 ? '#10b981' : 'var(--muted)') + '">' +
            escSvg(st === 0 ? 'Bốn luống hoa cắt bởi AC & BD' : (st === 4 ? ('6 × ' + s3 + ' = 15 × ' + s4 + ' = ' + prod + ' ✓') : 'Tỉ số chia chéo OA : OC = 2 : 5')) +
          '</text>' +
          rightPanel('QUY TẮC TÍCH CHÉO DIỆN TÍCH', '#7c3aed', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Tứ giác lồi không có cạnh song song: biết 3 luống <code>6 m²</code>, <code>15 m²</code>, <code>' + s3 + ' m²</code>. Hãy khám phá quy tắc tích chéo!'
          : 'Với <code>S(OCD) = ' + s3 + ' m²</code>: Tích hai tam giác đối đỉnh <b>6 × ' + s3 + ' = ' + prod + '</b>' +
            (st === 4 ? ' ⇒ <b>S(△OAD) = ' + prod + ' ÷ 15 = ' + s4 + ' m²</b>.' : '.');
      }

      sl.oninput = function () {
        s3 = parseInt(sl.value, 10);
        if (st === 0) st = 3;
        render();
      };
      el.querySelector('#v33-114-3-b15').onclick = function () { s3 = 15; sl.value = '15'; if (st === 0) st = 4; render(); };
      el.querySelector('#v33-114-3-b20').onclick = function () { s3 = 20; sl.value = '20'; render(); };
      el.querySelector('#v33-114-3-b25').onclick = function () { s3 = 25; sl.value = '25'; if (st === 0) st = 4; render(); };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        s3 = 20;
        sl.value = '20';
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 5. KEY 114-4: ĐỊNH LÝ 1/7 DIỆN TÍCH CỦA ROUTH–FEYNMAN (S = 70 cm²)
  // ==========================================================================
  regVar(
    '114-4',
    'Định Lý Routh–Feynman: Tam Giác Lõi Tạo Bởi Ba Đường Chia Cạnh 2 : 1',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> (<code>70 cm²</code>) với <code>BD = 2·DC, CE = 2·EA, AF = 2·FB</code> tạo tam giác lõi <code>△PQR</code> ở giữa.',
      '👣 <b>Bước 1/4:</b> Xét giao điểm <code>Q = AD ∩ BE</code>: chia <code>△ABC</code> thành 3 mảnh tỉ lệ <code>△ACQ (v), △ABQ (2v), △BCQ (4v)</code>!',
      '🔎 <b>Bước 2/4:</b> Cộng <code>v + 2v + 4v = 7v = 70 cm² ⇒ v = 10 cm²</code>, nên mảnh viền <code>S(△ABQ) = 2v = 20 cm²</code>!',
      '📐 <b>Bước 3/4:</b> Đối xứng vòng quanh cho cả 3 mảnh viền không chồng lấn <code>△ABQ, △BCR, △CAP</code> đều bằng <code>20 cm²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích tam giác lõi ở tâm là <b>70 − 3 × 20 = 10 cm²</b> (đúng bằng <code>1/7</code> diện tích lớn)!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-114-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>📐 Tỉ số chia cạnh k = BD/DC: <b id="v33-114-4-lbl" class="readout-mono">k = 2.0</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-114-4-k1" class="btn">Trung tuyến (k=1)</button>' +
              '<button type="button" id="v33-114-4-k2" class="btn btn-primary">📌 Đề gốc (k=2)</button>' +
              '<button type="button" id="v33-114-4-k3" class="btn">k = 3</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-114-4-sl" type="range" min="10" max="35" step="5" value="20" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-114-4-info"></div>' +
        '</div>';

      let st = 0;
      let k = 2.0;
      const svg = el.querySelector('#v33-114-4-svg');
      const sl = el.querySelector('#v33-114-4-sl');
      const lbl = el.querySelector('#v33-114-4-lbl');
      const info = el.querySelector('#v33-114-4-info');

      function lerp(u, v, t) { return [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]; }
      function pt(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }

      function render() {
        const A = [138, 54], B = [36, 228], C = [240, 228];
        const t = k / (k + 1);
        const D = lerp(B, C, t);
        const E = lerp(C, A, t);
        const F = lerp(A, B, t);
        const den = k * k + k + 1;
        function bary(wa, wb, wc) {
          return [(wa * A[0] + wb * B[0] + wc * C[0]) / den, (wa * A[1] + wb * B[1] + wc * C[1]) / den];
        }
        const Q = bary(k * k, 1, k);
        const R = bary(k, k * k, 1);
        const P = bary(1, k, k * k);

        const routhNum = (k - 1) * (k - 1);
        const coreArea = (70 * routhNum) / den;
        const coreStr = Math.abs(coreArea - Math.round(coreArea)) < 0.05 ? String(Math.round(coreArea)) : coreArea.toFixed(1);

        lbl.textContent = 'k = ' + k.toFixed(1);

        let patches = '';
        if (st === 1) {
          patches += '<polygon points="' + pt(A) + ' ' + pt(C) + ' ' + pt(Q) + '" fill="rgba(124,58,237,0.18)" stroke="none"/>';
          patches += '<polygon points="' + pt(A) + ' ' + pt(B) + ' ' + pt(Q) + '" fill="rgba(14,165,233,0.22)" stroke="none"/>';
          patches += '<polygon points="' + pt(B) + ' ' + pt(C) + ' ' + pt(Q) + '" fill="rgba(217,119,6,0.20)" stroke="none"/>';
        } else if (st === 2) {
          patches += '<polygon points="' + pt(A) + ' ' + pt(B) + ' ' + pt(Q) + '" fill="rgba(14,165,233,0.30)" stroke="#0ea5e9" stroke-width="1.6"/>';
        } else if (st > 2) {
          patches += '<polygon points="' + pt(A) + ' ' + pt(B) + ' ' + pt(Q) + '" fill="rgba(14,165,233,0.22)" stroke="#0ea5e9" stroke-width="1.3"/>';
          patches += '<polygon points="' + pt(B) + ' ' + pt(C) + ' ' + pt(R) + '" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.3"/>';
          patches += '<polygon points="' + pt(C) + ' ' + pt(A) + ' ' + pt(P) + '" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="1.3"/>';
        }

        const coreFill = st === 4 ? 'rgba(16,185,129,0.44)' : (st === 0 ? 'rgba(14,165,233,0.12)' : 'rgba(217,119,6,0.22)');
        const coreStroke = st === 4 ? '#10b981' : '#d97706';
        const coreLabel = st === 4 ? (coreStr + ' cm²') : (k === 1 ? 'G' : 'PQR');

        const lines = st === 0 ? [
          { text: 'Tam giác ABC có S = 70 cm²', color: 'var(--fg)' },
          { text: 'Chia 3 cạnh cùng chiều quay:', color: 'var(--muted)' },
          { text: 'BD = 2·DC, CE = 2·EA, AF = 2·FB', color: '#0ea5e9' },
          { text: 'AD, BE, CF cắt nhau tạo △PQR', color: '#d97706' },
          { text: 'Cần tìm: Diện tích lõi S(△PQR)', color: '#7c3aed' }
        ] : st === 1 ? [
          { text: 'Xét riêng giao điểm Q = AD ∩ BE:', color: 'var(--fg)' },
          { text: 'CE = 2·EA ⇒ S(BCQ) = 2·S(BAQ)', color: '#d97706' },
          { text: 'BD = 2·DC ⇒ S(BAQ) = 2·S(CAQ)', color: '#0ea5e9' },
          { text: 'Đặt S(△CAQ) = v thì:', color: 'var(--muted)' },
          { text: 'CAQ : BAQ : BCQ = v : 2v : 4v', color: '#7c3aed' }
        ] : st === 2 ? [
          { text: 'Tổng 3 mảnh quanh đỉnh Q:', color: 'var(--muted)' },
          { text: 'v + 2v + 4v = 7v = 70 cm²', color: 'var(--fg)' },
          { text: '⇒ Đơn vị diện tích v = 10 cm²', color: '#10b981' },
          { text: 'Mảnh viền xanh S(△ABQ) = 2v:', color: '#0ea5e9' },
          { text: 'S(△ABQ) = 2 × 10 = 20 cm²', color: '#0ea5e9' }
        ] : st === 3 ? [
          { text: 'Quay đối xứng vòng quanh A→B→C:', color: 'var(--muted)' },
          { text: '• Mảnh viền S(△ABQ) = 20 cm²', color: '#0ea5e9' },
          { text: '• Mảnh viền S(△BCR) = 20 cm²', color: '#d97706' },
          { text: '• Mảnh viền S(△CAP) = 20 cm²', color: '#7c3aed' },
          { text: '3 mảnh viền rời nhau tổng 60 cm²', color: '#10b981' }
        ] : [
          { text: 'Tổng diện tích lớn: 70 cm²', color: 'var(--fg)' },
          { text: 'Trừ 3 mảnh viền: 3 × 20 = 60 cm²', color: '#0ea5e9' },
          { text: 'Với k = ' + k.toFixed(1) + ': tỉ lệ (k−1)²/(k²+k+1)', color: 'var(--muted)' },
          { text: 'Khi k = 2: tỉ lệ đúng bằng 1/7', color: '#7c3aed' },
          { text: 'Lõi S(△PQR) = ' + coreStr + ' cm² ✓', color: '#10b981' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt đổi tỉ số chia cạnh k' : 'Phân hoạch 3 viền rời nhau + 1 lõi';
        const mainF = st === 0 ? 'S(△PQR) = ? cm²' : (st === 1 ? 'Tỉ lệ: v : 2v : 4v' : (st === 2 ? 'S(△ABQ) = 20 cm²' : (st === 3 ? '3 viền = 3 × 20 = 60 cm²' : ('🎯 Đáp án: ' + coreStr + ' cm²'))));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('Định Lý Routh–Feynman: Tam Giác Lõi Chia Ba Cạnh 2 : 1') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<polygon points="' + pt(A) + ' ' + pt(B) + ' ' + pt(C) + '" fill="rgba(14,165,233,0.04)" stroke="var(--fg)" stroke-width="1.7"/>' +
          patches +
          '<polygon points="' + pt(P) + ' ' + pt(Q) + ' ' + pt(R) + '" fill="' + coreFill + '" stroke="' + coreStroke + '" stroke-width="2.2"/>' +
          '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + D[0].toFixed(1) + '" y2="' + D[1].toFixed(1) + '" stroke="var(--fg)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
          '<line x1="' + B[0] + '" y1="' + B[1] + '" x2="' + E[0].toFixed(1) + '" y2="' + E[1].toFixed(1) + '" stroke="var(--fg)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
          '<line x1="' + C[0] + '" y1="' + C[1] + '" x2="' + F[0].toFixed(1) + '" y2="' + F[1].toFixed(1) + '" stroke="var(--fg)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
          '<text x="138" y="47" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">A</text>' +
          '<text x="' + (E[0] + 13).toFixed(1) + '" y="' + E[1].toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#7c3aed">E</text>' +
          '<text x="' + (F[0] - 13).toFixed(1) + '" y="' + F[1].toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">F</text>' +
          '<text x="138" y="175" text-anchor="middle" font-size="10.5" font-weight="900" fill="' + (st === 4 ? '#10b981' : '#d97706') + '">' + escSvg(coreLabel) + '</text>' +
          '<text x="27" y="244" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">B</text>' +
          '<text x="' + D[0].toFixed(1) + '" y="244" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">D</text>' +
          '<text x="248" y="244" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">C</text>' +
          rightPanel('PHÂN HOẠCH ROUTH – FEYNMAN', '#d97706', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Tam giác <code>ABC</code> diện tích <code>70 cm²</code>, tỉ số chia cạnh <code>k = ' + k.toFixed(1) + '</code>. Hãy đi qua từng bước để bóc tách 3 mảnh viền!'
          : 'Với tỉ số chia cạnh <b>k = ' + k.toFixed(1) + '</b>: tỉ lệ lõi Routh là <code>(k−1)²/(k²+k+1)</code>' +
            (st === 4 ? ' ⇒ <b>S(△PQR) = ' + coreStr + ' cm²</b>' + (k === 2 ? ' (đúng 1/7 diện tích tam giác ABC!).' : '.') : '.');
      }

      sl.oninput = function () {
        k = parseInt(sl.value, 10) / 10;
        if (st === 0) st = 4;
        render();
      };
      el.querySelector('#v33-114-4-k1').onclick = function () { k = 1.0; sl.value = '10'; if (st === 0) st = 4; render(); };
      el.querySelector('#v33-114-4-k2').onclick = function () { k = 2.0; sl.value = '20'; render(); };
      el.querySelector('#v33-114-4-k3').onclick = function () { k = 3.0; sl.value = '30'; if (st === 0) st = 4; render(); };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        k = 2.0;
        sl.value = '20';
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 6. KEY 116-2: ACSL JUNIOR — ĐỊNH LUẬT DE MORGAN 4 CÔNG TẮC
  // ==========================================================================
  regVar(
    '116-2',
    'Mạch Logic 4 Công Tắc & Phép Biến Đổi Đảo Cổng De Morgan (ACSL)',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức 4 công tắc <code>F = [NOT((NOT A) OR B)] AND (C OR D)</code> trên không gian <code>2⁴ = 16</code> bộ đầu vào.',
      '👣 <b>Bước 1/4:</b> Áp dụng Định luật De Morgan phá cổng <code>NOR</code>: <code>NOT((NOT A) OR B) = A AND (NOT B)</code>!',
      '🔎 <b>Bước 2/4:</b> Để <code>F = 1</code>, cụm đầu <code>A AND (NOT B) = 1</code> khóa cứng duy nhất hàng <code>(A, B) = (1, 0)</code> (<code>1</code> cách)!',
      '📐 <b>Bước 3/4:</b> Cụm sau độc lập <code>(C OR D) = 1</code> nhận đúng <code>3</code> cột <code>(0,1), (1,0), (1,1)</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Quy tắc nhân cho <b>1 × 3 = 3 bộ</b> làm mạch sáng: <code>(1,0,0,1), (1,0,1,0), (1,0,1,1)</code>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-116-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>🎛️ Thử bộ công tắc (ABCD): <b id="v33-116-2-lbl" class="readout-mono">0000 (F=0)</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-116-2-nxt" class="btn">+1 Bộ</button>' +
              '<button type="button" id="v33-116-2-hit" class="btn btn-primary">💡 Nhảy bộ F = 1</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-116-2-sl" type="range" min="0" max="15" step="1" value="0" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-116-2-info"></div>' +
        '</div>';

      let st = 0;
      let sel = 0; // 0..15
      const winners = [9, 10, 11];
      let winIdx = 0;
      const svg = el.querySelector('#v33-116-2-svg');
      const sl = el.querySelector('#v33-116-2-sl');
      const lbl = el.querySelector('#v33-116-2-lbl');
      const info = el.querySelector('#v33-116-2-info');

      function bits4(n) {
        return [((n >> 3) & 1), ((n >> 2) & 1), ((n >> 1) & 1), (n & 1)];
      }
      function evalF(n) {
        const b = bits4(n);
        const left = 1 - ((1 - b[0]) | b[1]);
        const right = b[2] | b[3];
        return left & right;
      }

      function render() {
        const sb = bits4(sel);
        const sf = evalF(sel);
        const sCode = sb.join('');
        lbl.textContent = sCode + ' (F=' + sf + ')';

        const colHdr = ['00', '01', '10', '11'];
        let grid = '';
        grid += '<text x="39" y="54" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">AB\\CD</text>';
        for (let c = 0; c < 4; c++) {
          const cx = 84 + c * 46;
          const cCol = (st > 2 && c > 0) ? '#7c3aed' : 'var(--muted)';
          grid += '<text x="' + cx + '" y="54" text-anchor="middle" font-size="10.2" font-weight="900" fill="' + cCol + '">' + colHdr[c] + '</text>';
        }

        for (let r = 0; r < 4; r++) {
          const ry = 85 + r * 38;
          const rCol = (st > 1 && r === 2) ? '#0ea5e9' : 'var(--muted)';
          grid += '<text x="39" y="' + ry + '" text-anchor="middle" font-size="10.2" font-weight="900" fill="' + rCol + '">' + colHdr[r] + '</text>';
          for (let c = 0; c < 4; c++) {
            const idx = r * 4 + c;
            const fVal = evalF(idx);
            const x = 64 + c * 46;
            const y = 66 + r * 38;
            let fill = 'var(--card)';
            let stroke = 'var(--border)';
            let tCol = 'var(--fg)';
            let sw = '1.2';
            let cellText = bits4(idx).join('');

            if (st === 1 && r !== 2) {
              tCol = 'var(--muted)';
            } else if (st === 2 && r === 2) {
              fill = 'rgba(14,165,233,0.16)'; stroke = '#0ea5e9'; tCol = '#0ea5e9';
            } else if (st === 3) {
              if (r === 2) { fill = 'rgba(14,165,233,0.14)'; stroke = '#0ea5e9'; }
              if (c > 0) { stroke = '#7c3aed'; }
              if (r === 2 && c > 0) { fill = 'rgba(124,58,237,0.20)'; tCol = '#7c3aed'; sw = '1.8'; }
            } else if (st === 4 && fVal === 1) {
              fill = 'rgba(16,185,129,0.26)'; stroke = '#10b981'; tCol = '#10b981'; sw = '2.1';
              cellText = cellText + '✓';
            }

            if (idx === sel) {
              stroke = sf ? '#10b981' : '#d97706';
              sw = '2.2';
            }

            grid += '<rect x="' + x + '" y="' + y + '" width="40" height="29" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
            grid += '<text x="' + (x + 20) + '" y="' + (y + 19) + '" text-anchor="middle" font-size="9.8" font-weight="800" fill="' + tCol + '">' + escSvg(cellText) + '</text>';
          }
        }

        const lines = st === 0 ? [
          { text: '4 biến nhị phân ⇒ 2⁴ = 16 bộ', color: 'var(--fg)' },
          { text: 'F = ¬(¬A ∨ B) ∧ (C ∨ D)', color: '#0ea5e9' },
          { text: 'Cổng AND tổng đòi hỏi cả 2 vế = 1', color: 'var(--muted)' },
          { text: 'Đang thử: (' + sb.join(',') + ') → F = ' + sf, color: '#d97706' },
          { text: 'Cần đếm: Có bao nhiêu bộ F = 1?', color: '#7c3aed' }
        ] : st === 1 ? [
          { text: 'Áp dụng Định luật De Morgan:', color: '#7c3aed' },
          { text: '¬(X ∨ Y) = (¬X) ∧ (¬Y)', color: 'var(--muted)' },
          { text: 'Thay X = ¬A và Y = B:', color: 'var(--fg)' },
          { text: '¬(¬A ∨ B) = ¬(¬A) ∧ (¬B)', color: '#0ea5e9' },
          { text: '= A ∧ (¬B)', color: '#10b981' }
        ] : st === 2 ? [
          { text: 'Rút gọn: F = A ∧ (¬B) ∧ (C ∨ D)', color: 'var(--fg)' },
          { text: 'Điều kiện 1: A ∧ (¬B) = 1', color: '#0ea5e9' },
          { text: '⇒ Bắt buộc A = 1 và B = 0', color: '#10b981' },
          { text: 'Khóa duy nhất hàng AB = 10!', color: '#0ea5e9' },
          { text: 'Số cách chọn (A, B): 1 cách', color: '#d97706' }
        ] : st === 3 ? [
          { text: 'Điều kiện 2 (độc lập với A, B):', color: 'var(--muted)' },
          { text: 'C ∨ D = 1 (loại cột CD = 00)', color: '#7c3aed' },
          { text: 'Nhận 3 cột: 01, 10, 11', color: '#7c3aed' },
          { text: 'Giao hàng AB=10 với 3 cột CD:', color: 'var(--fg)' },
          { text: 'Quy tắc nhân: 1 × 3 tổ hợp', color: '#10b981' }
        ] : [
          { text: 'Hàng thỏa mãn: AB = 10 (1 cách)', color: '#0ea5e9' },
          { text: 'Cột thỏa mãn: CD ≠ 00 (3 cách)', color: '#7c3aed' },
          { text: '• Bộ 1: (1, 0, 0, 1) → F = 1 ✓', color: '#10b981' },
          { text: '• Bộ 2: (1, 0, 1, 0) → F = 1 ✓', color: '#10b981' },
          { text: '• Bộ 3: (1, 0, 1, 1) → F = 1 ✓', color: '#10b981' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt quét bảng chân trị 4×4' : 'Tách biến độc lập bằng De Morgan';
        const mainF = st === 0 ? 'Số bộ F = 1 là ?' : (st === 1 ? '¬(¬A ∨ B) = A ∧ ¬B' : (st === 2 ? 'Hàng AB = 10: 1 cách' : (st === 3 ? 'Cột CD ≠ 00: 3 cách' : '🎯 Đáp án: 3 bộ')));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('Bảng Chân Trị 4×4 & Định Luật Đảo Cổng De Morgan') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          grid +
          '<text x="138" y="246" text-anchor="middle" font-size="10.1" font-weight="900" fill="' + (sf ? '#10b981' : 'var(--fg)') + '">' +
            escSvg('Thử (' + sb.join(',') + '): ¬(¬A∨B)=' + (1 - ((1 - sb[0]) | sb[1])) + ', C∨D=' + (sb[2] | sb[3]) + ' ⇒ F=' + sf) +
          '</text>' +
          rightPanel('ĐẠI SỐ BOOLE & DE MORGAN', '#7c3aed', lines, subF, mainF, mainCol);

        info.innerHTML = 'Đang soi bộ <code>(' + sb.join(', ') + ')</code>: vế trái <code>NOT((NOT A) OR B) = ' + (1 - ((1 - sb[0]) | sb[1])) + '</code>, vế phải <code>(C OR D) = ' + (sb[2] | sb[3]) + '</code> ⇒ <b>F = ' + sf + '</b>' +
          (st === 4 ? ' (Tổng cộng đúng <b>3 bộ</b> làm F = 1!).' : '.');
      }

      sl.oninput = function () {
        sel = parseInt(sl.value, 10);
        render();
      };
      el.querySelector('#v33-116-2-nxt').onclick = function () {
        sel = (sel + 1) % 16; sl.value = String(sel); render();
      };
      el.querySelector('#v33-116-2-hit').onclick = function () {
        sel = winners[winIdx % winners.length];
        winIdx++;
        sl.value = String(sel);
        if (st < 2) st = 2;
        render();
      };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        sel = [0, 4, 8, 9, 11][s] || 0;
        sl.value = String(sel);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 7. KEY 116-3: ACSL BIT-STRING FLICKING (XOR + AND = OR)
  // ==========================================================================
  regVar(
    '116-3',
    'Phép Toán Bit Từng Cột ACSL: Tổng Của (X XOR Y) Và (X AND Y)',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đặt thẳng 5 cột trọng số <code>[16, 8, 4, 2, 1]</code> cho <code>X = 11010₂ (26)</code> và <code>Y = 01110₂ (14)</code>.',
      '👣 <b>Bước 1/4:</b> Tính từng cột <code>X XOR Y</code> (hai bit khác nhau ghi <code>1</code>): thu được <code>10100₂ = 16 + 4 = 20</code>!',
      '🔎 <b>Bước 2/4:</b> Tính từng cột <code>X AND Y</code> (hai bit cùng bằng <code>1</code> ghi <code>1</code>): thu được <code>01010₂ = 8 + 2 = 10</code>!',
      '📐 <b>Bước 3/4:</b> Không có cột nào cả <code>XOR</code> lẫn <code>AND</code> cùng bằng <code>1</code> ⇒ Cộng không nhớ, bằng đúng <code>X OR Y = 11110₂</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị hệ thập phân cần tìm là <b>20 + 10 = 30</b>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-116-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>💻 Đổi thử chuỗi 5-bit X: <b id="v33-116-3-lbl" class="readout-mono">X = 26 (11010₂)</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-116-3-std" class="btn btn-primary">📌 Đề gốc (X=26)</button>' +
              '<button type="button" id="v33-116-3-alt" class="btn">Thử X = 21</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-116-3-sl" type="range" min="0" max="31" step="1" value="26" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-116-3-info"></div>' +
        '</div>';

      let st = 0;
      let xVal = 26;
      const yVal = 14;
      const weights = [16, 8, 4, 2, 1];
      const svg = el.querySelector('#v33-116-3-svg');
      const sl = el.querySelector('#v33-116-3-sl');
      const lbl = el.querySelector('#v33-116-3-lbl');
      const info = el.querySelector('#v33-116-3-info');

      function toBits5(n) {
        return [(n >> 4) & 1, (n >> 3) & 1, (n >> 2) & 1, (n >> 1) & 1, n & 1];
      }

      function render() {
        const xb = toBits5(xVal);
        const yb = toBits5(yVal);
        const xorVal = xVal ^ yVal;
        const andVal = xVal & yVal;
        const orVal = xVal | yVal;
        const xrb = toBits5(xorVal);
        const anb = toBits5(andVal);
        const orb = toBits5(orVal);

        lbl.textContent = 'X = ' + xVal + ' (' + xb.join('') + '₂)';

        let cols = '';
        for (let i = 0; i < 5; i++) {
          const cx = 92 + i * 35;
          const bx = cx - 14;
          cols += '<text x="' + cx + '" y="54" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--muted)">' + weights[i] + '</text>';
          // X bit
          cols += '<rect x="' + bx + '" y="65" width="28" height="23" rx="4" fill="var(--card)" stroke="var(--border)"/>';
          cols += '<text x="' + cx + '" y="81" text-anchor="middle" font-size="10.8" font-weight="900" fill="var(--fg)">' + xb[i] + '</text>';
          // Y bit
          cols += '<rect x="' + bx + '" y="95" width="28" height="23" rx="4" fill="var(--card)" stroke="var(--border)"/>';
          cols += '<text x="' + cx + '" y="111" text-anchor="middle" font-size="10.8" font-weight="900" fill="var(--fg)">' + yb[i] + '</text>';
          // XOR bit
          const showXor = st > 0;
          cols += '<rect x="' + bx + '" y="130" width="28" height="23" rx="4" fill="' + (showXor && xrb[i] ? 'rgba(14,165,233,0.22)' : 'var(--card)') + '" stroke="' + (showXor ? '#0ea5e9' : 'var(--border)') + '"/>';
          cols += '<text x="' + cx + '" y="146" text-anchor="middle" font-size="10.8" font-weight="900" fill="' + (showXor ? '#0ea5e9' : 'var(--muted)') + '">' + (showXor ? xrb[i] : '?') + '</text>';
          // AND bit
          const showAnd = st > 1;
          cols += '<rect x="' + bx + '" y="160" width="28" height="23" rx="4" fill="' + (showAnd && anb[i] ? 'rgba(217,119,6,0.22)' : 'var(--card)') + '" stroke="' + (showAnd ? '#d97706' : 'var(--border)') + '"/>';
          cols += '<text x="' + cx + '" y="176" text-anchor="middle" font-size="10.8" font-weight="900" fill="' + (showAnd ? '#d97706' : 'var(--muted)') + '">' + (showAnd ? anb[i] : '?') + '</text>';
          // SUM = OR bit
          const showOr = st > 2;
          cols += '<rect x="' + bx + '" y="196" width="28" height="24" rx="4" fill="' + (showOr && orb[i] ? 'rgba(16,185,129,0.26)' : 'var(--card)') + '" stroke="' + (showOr ? '#10b981' : 'var(--border)') + '" stroke-width="' + (st === 4 ? '2' : '1.3') + '"/>';
          cols += '<text x="' + cx + '" y="212" text-anchor="middle" font-size="11" font-weight="900" fill="' + (showOr ? '#10b981' : 'var(--muted)') + '">' + (showOr ? orb[i] : '?') + '</text>';
        }

        const lines = st === 0 ? [
          { text: 'Chuỗi X = ' + xb.join('') + '₂ (thập phân ' + xVal + ')', color: 'var(--fg)' },
          { text: 'Chuỗi Y = 01110₂ (thập phân 14)', color: 'var(--fg)' },
          { text: '5 cột trọng số: 16, 8, 4, 2, 1', color: 'var(--muted)' },
          { text: 'S = (X XOR Y) + (X AND Y)', color: '#0ea5e9' },
          { text: 'Cần tìm: Giá trị thập phân của S', color: '#7c3aed' }
        ] : st === 1 ? [
          { text: 'Phép XOR (khác = 1, giống = 0):', color: '#0ea5e9' },
          { text: xb.join('') + '₂ ⊕ 01110₂ = ' + xrb.join('') + '₂', color: 'var(--fg)' },
          { text: 'Đổi sang hệ cơ số 10:', color: 'var(--muted)' },
          { text: 'X XOR Y = ' + xorVal, color: '#0ea5e9' },
          { text: 'Giữ các cột chỉ có đúng 1 số 1', color: 'var(--muted)' }
        ] : st === 2 ? [
          { text: 'Phép AND (cùng là 1 mới ghi 1):', color: '#d97706' },
          { text: xb.join('') + '₂ ∧ 01110₂ = ' + anb.join('') + '₂', color: 'var(--fg)' },
          { text: 'Đổi sang hệ cơ số 10:', color: 'var(--muted)' },
          { text: 'X AND Y = ' + andVal, color: '#d97706' },
          { text: 'Giữ các cột cả X và Y cùng bằng 1', color: 'var(--muted)' }
        ] : st === 3 ? [
          { text: 'Nhận xét vàng trên từng cột bit:', color: '#7c3aed' },
          { text: 'XOR và AND không bao giờ cùng = 1!', color: 'var(--fg)' },
          { text: '⇒ Cộng từng cột KHÔNG CÓ NHỚ', color: '#10b981' },
          { text: '(X XOR Y) + (X AND Y) = X OR Y', color: '#0ea5e9' },
          { text: 'Chuỗi tổng = ' + orb.join('') + '₂', color: '#10b981' }
        ] : [
          { text: 'Thành phần X XOR Y = ' + xorVal, color: '#0ea5e9' },
          { text: 'Thành phần X AND Y = ' + andVal, color: '#d97706' },
          { text: 'Hằng đẳng thức: S = X OR Y', color: '#7c3aed' },
          { text: orb.join('') + '₂ = ' + orVal, color: '#10b981' },
          { text: 'Tổng thập phân: ' + xorVal + ' + ' + andVal + ' = ' + orVal + ' ✓', color: '#10b981' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt thử nghiệm mọi X (0..31)' : 'Hằng đẳng thức: (X⊕Y) + (X∧Y) = X∨Y';
        const mainF = st === 0 ? 'Tổng S = ?' : (st === 1 ? 'X XOR Y = ' + xorVal : (st === 2 ? 'X AND Y = ' + andVal : (st === 3 ? 'S = X OR Y = ' + orb.join('') + '₂' : ('🎯 Đáp án: S = ' + orVal))));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('ACSL Bit-String Flicking: Phép Toán XOR & AND Từng Cột') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="25" y="54" font-size="9.8" font-weight="800" fill="var(--muted)">Bit</text>' +
          '<text x="25" y="81" font-size="10.2" font-weight="900" fill="var(--fg)">X</text>' +
          '<text x="25" y="111" font-size="10.2" font-weight="900" fill="var(--fg)">Y</text>' +
          '<text x="25" y="146" font-size="10.2" font-weight="900" fill="#0ea5e9">XOR</text>' +
          '<text x="25" y="176" font-size="10.2" font-weight="900" fill="#d97706">AND</text>' +
          '<line x1="24" y1="190" x2="248" y2="190" stroke="var(--border)"/>' +
          '<text x="25" y="212" font-size="10.2" font-weight="900" fill="#10b981">OR</text>' +
          cols +
          '<text x="138" y="246" text-anchor="middle" font-size="10.1" font-weight="800" fill="' + (st === 4 ? '#10b981' : 'var(--muted)') + '">' +
            escSvg(st === 0 ? 'X = ' + xVal + ', Y = 14 trên 5 cột nhị phân' : (st === 4 ? (xorVal + ' + ' + andVal + ' = ' + orVal + ' (không nhớ) ✓') : 'Cộng độc lập từng cột từ phải qua trái')) +
          '</text>' +
          rightPanel('PHÉP TOÁN BIT TỪNG CỘT ACSL', '#0ea5e9', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Đặt thẳng cột hai số 5-bit <code>X = ' + xb.join('') + '₂ (' + xVal + ')</code> và <code>Y = 01110₂ (14)</code>. Tiến qua các bước để xem phép cộng không nhớ!'
          : 'Với <code>X = ' + xVal + '</code>, <code>Y = 14</code>: <code>X XOR Y = ' + xorVal + '</code>, <code>X AND Y = ' + andVal + '</code> ⇒ <b>S = ' + (st > 2 ? orVal : '?') + '</b>.';
      }

      sl.oninput = function () {
        xVal = parseInt(sl.value, 10);
        if (st === 0) st = 3;
        render();
      };
      el.querySelector('#v33-116-3-std').onclick = function () { xVal = 26; sl.value = '26'; render(); };
      el.querySelector('#v33-116-3-alt').onclick = function () { xVal = 21; sl.value = '21'; if (st === 0) st = 4; render(); };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        xVal = 26;
        sl.value = '26';
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 8. KEY 116-4: GIẢI MÃ SỐ BÍ MẬT X TỪ X AND 13 = 5 VÀ X OR 13 = 29
  // ==========================================================================
  regVar(
    '116-4',
    'Giải Mã Số Nhị Phân Bí Mật Từ Phép Giao AND Và Phép Hợp OR',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biết hằng số <code>Y = 13 = 01101₂</code>, phần giao <code>X AND 13 = 5 = 00101₂</code> và hợp <code>X OR 13 = 29 = 11101₂</code>.',
      '👣 <b>Bước 1/4:</b> Tại từng cột bit <code>2ᵏ</code>, luôn có bảo toàn số chữ số 1: <code>xₖ + yₖ = (xₖ AND yₖ) + (xₖ OR yₖ)</code>!',
      '🔎 <b>Bước 2/4:</b> Nhân trọng số rồi cộng trên mọi cột suy ra định luật bảo toàn: <code>X + 13 = 5 + 29 = 34</code>!',
      '📐 <b>Bước 3/4:</b> Giải ngay <code>X = 34 − 13 = 21 = 10101₂</code> và đối chiếu khớp cả 5 cột bit!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số bí mật duy nhất mở khóa hệ thống là <b>X = 21</b>!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-116-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>🔐 Dò khóa nhị phân X: <b id="v33-116-4-lbl" class="readout-mono">Chưa mở khóa</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-116-4-nxt" class="btn">+1 Mã thử</button>' +
              '<button type="button" id="v33-116-4-sol" class="btn btn-primary">🔓 Giải mã X</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-116-4-sl" type="range" min="0" max="31" step="1" value="0" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-116-4-info"></div>' +
        '</div>';

      let st = 0;
      let guess = 0;
      const Y = 13, targetAnd = 5, targetOr = 29;
      const weights = [16, 8, 4, 2, 1];
      const svg = el.querySelector('#v33-116-4-svg');
      const sl = el.querySelector('#v33-116-4-sl');
      const lbl = el.querySelector('#v33-116-4-lbl');
      const info = el.querySelector('#v33-116-4-info');

      function toBits5(n) {
        return [(n >> 4) & 1, (n >> 3) & 1, (n >> 2) & 1, (n >> 1) & 1, n & 1];
      }

      function render() {
        const yb = toBits5(Y);
        const ab = toBits5(targetAnd);
        const ob = toBits5(targetOr);
        const gb = toBits5(guess);
        const unlocked = st > 2 && guess === 21;

        lbl.textContent = st === 0 ? 'Đang khóa (?)' : ('X = ' + guess + ' (' + gb.join('') + '₂)');

        let cols = '';
        let matchCount = 0;
        for (let i = 0; i < 5; i++) {
          const cx = 94 + i * 35;
          const bx = cx - 14;
          const colOk = ((gb[i] & yb[i]) === ab[i]) && ((gb[i] | yb[i]) === ob[i]);
          if (colOk) matchCount++;

          let xDisp = '?';
          let xCol = 'var(--muted)';
          let xFill = 'var(--card)';
          let xStroke = 'var(--border)';
          if (st === 2) {
            if (ab[i] === 1) { xDisp = '1'; xCol = '#0ea5e9'; xFill = 'rgba(14,165,233,0.18)'; xStroke = '#0ea5e9'; }
          } else if (st > 2) {
            xDisp = String(gb[i]);
            xCol = colOk ? '#10b981' : '#e11d48';
            xFill = colOk ? 'rgba(16,185,129,0.22)' : 'rgba(225,29,72,0.16)';
            xStroke = colOk ? '#10b981' : '#e11d48';
          }

          cols += '<text x="' + cx + '" y="53" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--muted)">' + weights[i] + '</text>';
          // Y=13
          cols += '<rect x="' + bx + '" y="63" width="28" height="22" rx="4" fill="var(--card)" stroke="var(--border)"/>';
          cols += '<text x="' + cx + '" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">' + yb[i] + '</text>';
          // AND=5
          cols += '<rect x="' + bx + '" y="92" width="28" height="22" rx="4" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9"/>';
          cols += '<text x="' + cx + '" y="107" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0ea5e9">' + ab[i] + '</text>';
          // OR=29
          cols += '<rect x="' + bx + '" y="121" width="28" height="22" rx="4" fill="rgba(217,119,6,0.12)" stroke="#d97706"/>';
          cols += '<text x="' + cx + '" y="136" text-anchor="middle" font-size="10.5" font-weight="900" fill="#d97706">' + ob[i] + '</text>';
          // Secret X
          cols += '<rect x="' + bx + '" y="156" width="28" height="24" rx="4" fill="' + xFill + '" stroke="' + xStroke + '" stroke-width="1.7"/>';
          cols += '<text x="' + cx + '" y="172" text-anchor="middle" font-size="10.8" font-weight="900" fill="' + xCol + '">' + xDisp + '</text>';
          // Match mark
          const mTxt = st < 3 ? (st === 1 ? 'x+y' : '·') : (colOk ? '✓' : '✗');
          const mCol = st < 3 ? '#7c3aed' : (colOk ? '#10b981' : '#e11d48');
          cols += '<text x="' + cx + '" y="204" text-anchor="middle" font-size="9.6" font-weight="900" fill="' + mCol + '">' + mTxt + '</text>';
        }

        const lines = st === 0 ? [
          { text: 'Hằng số khóa: Y = 13 = 01101₂', color: 'var(--fg)' },
          { text: 'Phép giao: X AND 13 = 5 (00101₂)', color: '#0ea5e9' },
          { text: 'Phép hợp: X OR 13 = 29 (11101₂)', color: '#d97706' },
          { text: 'Ẩn số nguyên không âm X = ?', color: '#7c3aed' },
          { text: 'Tìm giá trị thập phân của X', color: 'var(--muted)' }
        ] : st === 1 ? [
          { text: 'Xét hai bit bất kỳ xₖ, yₖ ∈ {0,1}:', color: 'var(--fg)' },
          { text: '• Nếu (0,1) hay (1,0): AND=0, OR=1', color: 'var(--muted)' },
          { text: '• Nếu (1,1): AND=1, OR=1 (tổng = 2)', color: 'var(--muted)' },
          { text: 'Luôn có hằng đẳng thức bảo toàn:', color: '#7c3aed' },
          { text: 'xₖ + yₖ = (xₖ AND yₖ) + (xₖ OR yₖ)', color: '#10b981' }
        ] : st === 2 ? [
          { text: 'Nhân trọng số 2ᵏ và cộng cả 5 cột:', color: 'var(--muted)' },
          { text: 'X + Y = (X AND Y) + (X OR Y)', color: '#7c3aed' },
          { text: 'Thay Y = 13, AND = 5, OR = 29:', color: 'var(--fg)' },
          { text: 'X + 13 = 5 + 29 = 34', color: '#0ea5e9' },
          { text: 'Cột 4 và 1 có AND=1 ⇒ bit X=1', color: '#d97706' }
        ] : st === 3 ? [
          { text: 'Đang kiểm định X = ' + guess + ' (' + gb.join('') + '₂):', color: 'var(--fg)' },
          { text: '• X AND 13 = ' + (guess & 13) + ' (cần bằng 5)', color: (guess & 13) === 5 ? '#10b981' : '#e11d48' },
          { text: '• X OR 13 = ' + (guess | 13) + ' (cần bằng 29)', color: (guess | 13) === 29 ? '#10b981' : '#e11d48' },
          { text: 'Số cột bit khớp: ' + matchCount + ' / 5 cột', color: '#7c3aed' },
          { text: unlocked ? 'Khớp hoàn toàn 10101₂!' : 'Kéo thanh trượt để khớp 5/5 cột!', color: unlocked ? '#10b981' : '#d97706' }
        ] : [
          { text: 'Bảo toàn tổng: X + 13 = 5 + 29', color: '#7c3aed' },
          { text: '⇒ X = 34 − 13 = 21', color: '#10b981' },
          { text: 'Nhị phân: 21 = 16 + 4 + 1 = 10101₂', color: 'var(--fg)' },
          { text: '10101₂ AND 01101₂ = 00101₂ (5) ✓', color: '#0ea5e9' },
          { text: '10101₂ OR 01101₂ = 11101₂ (29) ✓', color: '#d97706' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt để tự dò khóa X (0..31)' : 'Định luật bảo toàn: X + Y = (X∧Y) + (X∨Y)';
        const mainF = st === 0 ? 'Khóa bí mật X = ?' : (st === 1 ? 'xₖ + yₖ = AND + OR' : (st === 2 ? 'X + 13 = 34' : (st === 3 ? ('Khớp ' + matchCount + '/5 cột bit') : '🎯 Đáp án: X = 21')));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        svg.innerHTML =
          topTitle('Giải Mã Khóa Nhị Phân: Bảo Toàn Tổng Bit AND Và OR') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="24" y="53" font-size="9.6" font-weight="800" fill="var(--muted)">Cột</text>' +
          '<text x="24" y="78" font-size="10" font-weight="900" fill="var(--fg)">Y=13</text>' +
          '<text x="24" y="107" font-size="10" font-weight="900" fill="#0ea5e9">AND=5</text>' +
          '<text x="24" y="136" font-size="10" font-weight="900" fill="#d97706">OR=29</text>' +
          '<text x="24" y="172" font-size="10" font-weight="900" fill="#7c3aed">Khóa X</text>' +
          '<text x="24" y="204" font-size="9.6" font-weight="800" fill="var(--muted)">Khớp</text>' +
          cols +
          '<rect x="28" y="224" width="220" height="26" rx="6" fill="' + (unlocked ? 'rgba(16,185,129,0.16)' : 'rgba(124,58,237,0.10)') + '" stroke="' + (unlocked ? '#10b981' : '#7c3aed') + '"/>' +
          '<text x="138" y="241" text-anchor="middle" font-size="10.2" font-weight="900" fill="' + (unlocked ? '#10b981' : 'var(--fg)') + '">' +
            escSvg(st === 0 ? 'Trạng thái: Ổ khóa nhị phân đang đóng' : (unlocked ? 'MỞ KHÓA THÀNH CÔNG: X = 21 ✓' : ('Đang giải mã (' + matchCount + '/5 cột khớp)'))) +
          '</text>' +
          rightPanel('GIẢI MÃ BẢO TOÀN TRỌNG SỐ BIT', '#7c3aed', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Đã biết <code>Y = 13</code>, <code>X AND 13 = 5</code> và <code>X OR 13 = 29</code>. Hãy kéo thanh trượt để dò mã hoặc đi qua 4 bước giải!'
          : (st < 3
            ? 'Định luật bảo toàn tổng bit trên mọi cột: <b>X + 13 = 5 + 29 = 34</b>.'
            : 'Thử <code>X = ' + guess + '</code>: <code>AND = ' + (guess & 13) + '</code>, <code>OR = ' + (guess | 13) + '</code> (' + matchCount + '/5 cột khớp)' + (unlocked ? ' ⇒ <b>X = 21</b> chính xác!' : '.'));
      }

      sl.oninput = function () {
        guess = parseInt(sl.value, 10);
        if (st < 3) st = 3;
        render();
      };
      el.querySelector('#v33-116-4-nxt').onclick = function () {
        guess = (guess + 1) % 32; sl.value = String(guess); if (st < 3) st = 3; render();
      };
      el.querySelector('#v33-116-4-sol').onclick = function () {
        guess = 21; sl.value = '21'; st = 4; render();
      };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        guess = s > 2 ? 21 : 0;
        sl.value = String(guess);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 9. KEY 103-4: NGUYÊN LÝ BAO HÀM – LOẠI TRỪ 3 CÂU LẠC BỘ (SƠ ĐỒ VENN)
  // ==========================================================================
  regVar(
    '103-4',
    'Sơ Đồ Venn 3 Tập Hợp & Nguyên Lý Bao Hàm – Loại Trừ (60 Học Sinh)',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trại hè có <code>60</code> học sinh (ngoài cả 3 lớp = <code>4</code>); Toán = <code>32</code>, Python = <code>28</code>, Robot = <code>26</code>; giao đôi = <code>15, 12, 14</code>.',
      '👣 <b>Bước 1/4:</b> Trừ <code>4</code> bạn không học lớp nào ⇒ Hợp 3 vòng tròn <code>|A ∪ B ∪ C| = 60 − 4 = 56</code> học sinh.',
      '🔎 <b>Bước 2/4:</b> Cộng 3 vòng <code>32 + 28 + 26 = 86</code> rồi trừ 3 phần giao đôi <code>15 + 12 + 14 = 41</code> còn <code>45</code> (lõi trung tâm bị trừ sạch về 0 lần!).',
      '📐 <b>Bước 3/4:</b> Đặt lõi trung tâm là <code>x</code>, tổng 7 miền rời nhau là <code>45 + x = 56 ⇒ x = 11</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có đúng <b>11 học sinh</b> đăng ký học đồng thời cả 3 lớp!'
    ],
    function (el) {
      el.innerHTML =
        '<div class="viz-svg-wrap"><svg id="v33-103-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>' +
        '<div class="viz-controls">' +
          '<div class="ctrl-row">' +
            '<span>⭕ Thử giá trị lõi giao 3 môn x: <b id="v33-103-4-lbl" class="readout-mono">x = ?</b></span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" id="v33-103-4-dec" class="btn">−1</button>' +
              '<button type="button" id="v33-103-4-inc" class="btn">+1</button>' +
              '<button type="button" id="v33-103-4-bal" class="btn btn-primary">⚖️ Cân bằng hợp = 56</button>' +
            '</div>' +
          '</div>' +
          '<input id="v33-103-4-sl" type="range" min="0" max="12" step="1" value="6" class="ctrl-slider" />' +
          '<div class="readout-box readout-mono" id="v33-103-4-info"></div>' +
        '</div>';

      let st = 0;
      let xCore = 6; // slider 0..12
      const svg = el.querySelector('#v33-103-4-svg');
      const sl = el.querySelector('#v33-103-4-sl');
      const lbl = el.querySelector('#v33-103-4-lbl');
      const info = el.querySelector('#v33-103-4-info');

      function render() {
        const onlyA = 3 + xCore;
        const onlyB = 1 + xCore;
        const onlyC = xCore;
        const abOnly = 15 - xCore;
        const acOnly = 14 - xCore;
        const bcOnly = 12 - xCore;
        const curUnion = 45 + xCore;
        const balanced = st > 2 && xCore === 11;

        lbl.textContent = st < 3 ? 'Đang ẩn (?)' : ('x = ' + xCore + ' (Hợp = ' + curUnion + ')');

        const rA = st === 0 ? '·' : (st < 3 ? '3+x' : String(onlyA));
        const rB = st === 0 ? '·' : (st < 3 ? '1+x' : String(onlyB));
        const rC = st === 0 ? '·' : (st < 3 ? 'x' : String(onlyC));
        const rAB = st === 0 ? '∩15' : (st < 3 ? '15−x' : String(abOnly));
        const rAC = st === 0 ? '∩14' : (st < 3 ? '14−x' : String(acOnly));
        const rBC = st === 0 ? '∩12' : (st < 3 ? '12−x' : String(bcOnly));
        const rCore = st === 0 ? '?' : (st < 3 ? 'x' : String(xCore));

        const lines = st === 0 ? [
          { text: 'Tổng trại hè: 60 HS (ngoài = 4)', color: 'var(--fg)' },
          { text: 'Toán = 32, Python = 28, Robot = 26', color: '#0ea5e9' },
          { text: 'Giao đôi: T∩P=15, P∩R=12, T∩R=14', color: '#d97706' },
          { text: 'Lõi giao cả 3 môn ở chính giữa', color: '#7c3aed' },
          { text: 'Cần tìm: Số HS học đồng thời 3 lớp', color: 'var(--muted)' }
        ] : st === 1 ? [
          { text: 'Bước 1: Tìm hợp của 3 vòng tròn', color: '#0ea5e9' },
          { text: 'Có 4 bạn đứng ngoài cả 3 câu lạc bộ', color: 'var(--muted)' },
          { text: '⇒ |A ∪ B ∪ C| = 60 − 4 = 56 HS', color: '#10b981' },
          { text: 'Tổng 7 mảnh rời nhau trong hình', color: 'var(--fg)' },
          { text: 'bắt buộc phải bằng đúng 56!', color: '#d97706' }
        ] : st === 2 ? [
          { text: 'Tổng 3 vòng đơn: 32 + 28 + 26 = 86', color: '#0ea5e9' },
          { text: 'Tổng 3 giao đôi: 15 + 12 + 14 = 41', color: '#d97706' },
          { text: 'Hiệu 86 − 41 = 45 học sinh', color: 'var(--fg)' },
          { text: 'Lõi giữa: cộng 3 lần, trừ 3 lần → 0!', color: '#e11d48' },
          { text: 'Phải cộng bù lại đúng 1 lần lõi x', color: '#7c3aed' }
        ] : st === 3 ? [
          { text: 'Tổng 7 miền rời nhau theo x:', color: 'var(--muted)' },
          { text: 'Hợp(x) = 45 + x (cần đạt 56)', color: '#7c3aed' },
          { text: 'Đang thử x = ' + xCore + ' ⇒ Hợp = ' + curUnion, color: balanced ? '#10b981' : '#d97706' },
          { text: 'Chênh lệch: ' + (curUnion - 56) + ' học sinh', color: balanced ? '#10b981' : '#e11d48' },
          { text: balanced ? 'Cân bằng khít 45 + 11 = 56!' : 'Chỉnh thanh trượt để Hợp = 56!', color: '#10b981' }
        ] : [
          { text: 'Hợp 3 lớp: 60 − 4 = 56 học sinh', color: '#0ea5e9' },
          { text: 'Bao hàm – loại trừ: 86 − 41 + x = 56', color: '#7c3aed' },
          { text: '⇒ 45 + x = 56 ⇒ x = 11 HS', color: '#10b981' },
          { text: '7 mảnh: 14+12+11 + 4+3+1 + 11 = 56', color: 'var(--fg)' },
          { text: 'Kiểm tra từng vòng: 32, 28, 26 ✓', color: 'var(--muted)' }
        ];

        const subF = st === 0 ? 'Kéo thanh trượt thử nghiệm lõi giao x' : '|A∪B∪C| = Σ|A| − Σ|A∩B| + |A∩B∩C|';
        const mainF = st === 0 ? 'Lõi cả 3 lớp = ?' : (st === 1 ? '|A ∪ B ∪ C| = 56' : (st === 2 ? '86 − 41 = 45 (thiếu x)' : (st === 3 ? ('45 + ' + xCore + ' = ' + curUnion + ' (đích 56)') : '🎯 Đáp án: 11 học sinh')));
        const mainCol = st === 4 ? '#10b981' : '#0ea5e9';

        const unionFooter = st === 0
          ? 'Hợp 3 CLB = ?'
          : (st < 3 ? 'Đích: Hợp = 56' : ('Hợp = ' + curUnion + '/56'));

        svg.innerHTML =
          topTitle('Sơ Đồ Venn 3 Tập Hợp: Toán • Python • Robotics') +
          '<rect x="18" y="36" width="240" height="226" rx="10" fill="var(--card)" stroke="' + (st === 1 ? '#0ea5e9' : 'var(--border)') + '" stroke-width="' + (st === 1 ? '2' : '1.2') + '"/>' +
          '<text x="28" y="53" text-anchor="start" font-size="9.9" font-weight="800" fill="var(--fg)">Tổng: 60 HS</text>' +
          '<text x="248" y="53" text-anchor="end" font-size="9.9" font-weight="800" fill="#e11d48">Ngoài: 4 HS</text>' +
          // 3 Venn circles
          '<circle cx="104" cy="126" r="50" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="1.9"/>' +
          '<circle cx="172" cy="126" r="50" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.9"/>' +
          '<circle cx="138" cy="180" r="50" fill="rgba(124,58,237,0.14)" stroke="#7c3aed" stroke-width="1.9"/>' +
          '<circle cx="138" cy="142" r="17" fill="' + (balanced ? 'rgba(16,185,129,0.34)' : 'var(--card)') + '" stroke="' + (balanced ? '#10b981' : '#7c3aed') + '" stroke-width="2"/>' +
          // Strict non-overlapping row coordinates: y = 78, 108, 145, 168, 206, 247
          '<text x="64" y="78" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0ea5e9">Toán(32)</text>' +
          '<text x="212" y="78" text-anchor="middle" font-size="9.8" font-weight="900" fill="#d97706">Python(28)</text>' +
          '<text x="76" y="110" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">' + escSvg(rA) + '</text>' +
          '<text x="138" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="#d97706">' + escSvg(rAB) + '</text>' +
          '<text x="200" y="110" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">' + escSvg(rB) + '</text>' +
          '<text x="138" y="146" text-anchor="middle" font-size="11.2" font-weight="900" fill="' + (balanced ? '#10b981' : '#7c3aed') + '">' + escSvg(rCore) + '</text>' +
          '<text x="96" y="170" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">' + escSvg(rAC) + '</text>' +
          '<text x="180" y="170" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">' + escSvg(rBC) + '</text>' +
          '<text x="138" y="208" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">' + escSvg(rC) + '</text>' +
          '<text x="64" y="247" text-anchor="middle" font-size="9.8" font-weight="900" fill="#7c3aed">Robot(26)</text>' +
          '<text x="192" y="247" text-anchor="middle" font-size="9.9" font-weight="900" fill="' + (balanced ? '#10b981' : '#0ea5e9') + '">' + escSvg(unionFooter) + '</text>' +
          rightPanel('BAO HÀM – LOẠI TRỪ 3 TẬP HỢP', '#0ea5e9', lines, subF, mainF, mainCol);

        info.innerHTML = st === 0
          ? 'Sơ đồ Venn 3 câu lạc bộ trên <code>60</code> học sinh (<code>4</code> bạn ở ngoài). Hãy tiến qua từng bước hoặc kéo thanh trượt thử giá trị lõi <code>x</code>!'
          : (st < 3
            ? 'Hợp 3 vòng tròn bằng <code>60 − 4 = 56</code>, trong khi <code>86 − 41 = 45</code> đã khử sạch lõi trung tâm về 0 lần.'
            : 'Với lõi <b>x = ' + xCore + '</b>: tổng 7 miền rời nhau là <b>45 + ' + xCore + ' = ' + curUnion + '</b>' + (balanced ? ' (Khớp đúng 56 ⇒ <b>x = 11 học sinh</b>!).' : ' (cần đạt 56).'));
      }

      sl.oninput = function () {
        xCore = parseInt(sl.value, 10);
        if (st < 3) st = 3;
        render();
      };
      el.querySelector('#v33-103-4-dec').onclick = function () {
        xCore = Math.max(0, xCore - 1); sl.value = String(xCore); if (st < 3) st = 3; render();
      };
      el.querySelector('#v33-103-4-inc').onclick = function () {
        xCore = Math.min(12, xCore + 1); sl.value = String(xCore); if (st < 3) st = 3; render();
      };
      el.querySelector('#v33-103-4-bal').onclick = function () {
        xCore = 11; sl.value = '11'; st = 4; render();
      };

      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = s;
        xCore = s === 4 ? 11 : (s === 3 ? 8 : 6);
        sl.value = String(xCore);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );
})();
