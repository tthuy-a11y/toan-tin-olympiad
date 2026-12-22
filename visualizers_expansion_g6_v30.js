(function () {
  const REG = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});
  const ECAP = window.VIZ_STAGE_CAPTIONS_EXT || (window.VIZ_STAGE_CAPTIONS_EXT = {});

  function regVar(key, title, caps, fn) {
    VCAP[key] = { title, caps };
    VREG[key] = fn;
  }

  function escSvg(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function rightPanel(header, headerColor, lines, subFooter, mainFooter, mainColor) {
    const ys = [82, 106, 130, 154, 178];
    let body = '';
    for (let i = 0; i < lines.length && i < 5; i++) {
      const ln = lines[i];
      if (!ln || !ln.text) continue;
      body += `<text x="390" y="${ys[i]}" text-anchor="middle" font-size="${ln.size || 10.4}" font-weight="${ln.weight || 700}" fill="${ln.color || 'var(--fg)'}">${escSvg(ln.text)}</text>`;
    }
    return `
      <rect x="272" y="36" width="236" height="224" rx="10" fill="var(--card)" stroke="var(--border)"/>
      <text x="390" y="58" text-anchor="middle" font-size="10.9" font-weight="900" fill="${headerColor}">${escSvg(header)}</text>
      ${body}
      <line x1="286" y1="195" x2="494" y2="195" stroke="var(--border)"/>
      ${subFooter ? `<text x="390" y="216" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--muted)">${escSvg(subFooter)}</text>` : ''}
      <text x="390" y="${subFooter ? 243 : 230}" text-anchor="middle" font-size="12" font-weight="900" fill="${mainColor}">${escSvg(mainFooter)}</text>
    `;
  }

  function polar(cx, cy, r, degFromTopCW) {
    const rad = ((degFromTopCW - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function sectorPath(cx, cy, r, startDegCW, endDegCW) {
    const [x1, y1] = polar(cx, cy, r, startDegCW);
    const [x2, y2] = polar(cx, cy, r, endDegCW);
    const span = ((endDegCW - startDegCW) % 360 + 360) % 360;
    const large = span > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
  }

  // ==========================================================================
  // ARCHETYPE 117: XÁC SUẤT CỔ ĐIỂN, SƠ ĐỒ CÂY & BẢNG TẦN SỐ 2×2
  // ==========================================================================
  ECAP.g6_prob_dice_tree = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Gieo đồng thời <code>2</code> xúc xắc cân đối 6 mặt (<code>1..6</code>). Mỗi ô trên bảng <code>6 × 6</code> biểu diễn một cặp kết quả <code>(d₁, d₂)</code> đồng khả năng.',
    '👣 <b>Bước 1/4:</b> Không gian mẫu có <code>6 × 6 = 36</code> ô đồng khả năng. Tổng hai mặt trải từ <code>2</code> đến <code>12</code>, nên các bội của <code>4</code> có thể là <code>4, 8, 12</code>; đường chéo <code>S = 4</code> có <b>3 ô</b>.',
    '🔎 <b>Bước 2/4:</b> Xét tiếp đường chéo <code>S = 8</code> gồm các cặp <code>(2,6), (3,5), (4,4), (5,3), (6,2)</code> — thu thêm đúng <b>5 ô</b> thuận lợi!',
    '📐 <b>Bước 3/4:</b> Xét bội cuối cùng <code>S = 12</code> chỉ có duy nhất cặp cực đại <code>(6,6)</code> — thêm <b>1 ô</b>. Tổng số kết quả thuận lợi là <code>3 + 5 + 1 = 9</code> ô.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xác suất để tổng hai mặt chia hết cho 4 là <code>9 / 36 =</code> <b>1/4</b> (tương đương <code>0.25</code> hay <code>25%</code>).'
  ];

  REG.g6_prob_dice_tree = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-117-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎲 Bộ lọc đường chéo tổng: <b id="g6-117-1-lbl" class="readout-mono">Khám phá</b></span>
          <input type="range" id="g6-117-1-sl" min="0" max="4" value="0" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-117-1-info"></div>
      </div>
    `;
    let st = 0, mode = 0, selR = 1, selC = 2;
    const svg = el.querySelector('#g6-117-1-svg');
    const sl = el.querySelector('#g6-117-1-sl');

    function render() {
      let grid = '';
      for (let c = 0; c < 6; c++) {
        grid += `<text x="${57 + c * 33}" y="47" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0ea5e9">${c + 1}</text>`;
      }
      let cnt4 = 0, cnt8 = 0, cnt12 = 0;
      for (let r = 0; r < 6; r++) {
        grid += `<text x="26" y="${74 + r * 31}" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">${r + 1}</text>`;
        for (let c = 0; c < 6; c++) {
          const sum = r + c + 2;
          if (sum === 4) cnt4++;
          if (sum === 8) cnt8++;
          if (sum === 12) cnt12++;
          const hi4 = mode >= 1 && sum === 4;
          const hi8 = mode >= 2 && sum === 8;
          const hi12 = mode >= 3 && sum === 12;
          const win = hi4 || hi8 || hi12;
          const isSel = r === selR && c === selC;
          let fill = 'var(--card)';
          let stroke = 'var(--border)';
          let tColor = 'var(--muted)';
          if (mode === 4 && sum % 4 === 0) {
            fill = 'rgba(16,185,129,0.22)'; stroke = '#10b981'; tColor = '#10b981';
          } else if (hi4) {
            fill = 'rgba(14,165,233,0.20)'; stroke = '#0ea5e9'; tColor = '#0ea5e9';
          } else if (hi8) {
            fill = 'rgba(217,119,6,0.20)'; stroke = '#d97706'; tColor = '#d97706';
          } else if (hi12) {
            fill = 'rgba(124,58,237,0.20)'; stroke = '#7c3aed'; tColor = '#7c3aed';
          }
          if (isSel && st > 0) stroke = '#e11d48';
          const x = 43 + c * 33, y = 56 + r * 31;
          grid += `
            <g data-cell="${r},${c}" style="cursor:pointer">
              <rect x="${x}" y="${y}" width="28" height="26" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${win || isSel ? 2 : 1.1}"/>
              <text x="${x + 14}" y="${y + 17}" text-anchor="middle" font-size="10.4" font-weight="800" fill="${win ? tColor : 'var(--fg)'}">${sum}</text>
            </g>
          `;
        }
      }
      const shownWins = (mode >= 1 ? cnt4 : 0) + (mode >= 2 ? cnt8 : 0) + (mode >= 3 ? cnt12 : 0);
      const selSum = selR + selC + 2;
      const lines = st === 0 ? [
        { text: 'Xúc xắc 1: hàng 1..6', color: '#d97706' },
        { text: 'Xúc xắc 2: cột 1..6', color: '#0ea5e9' },
        { text: 'Mỗi ô ghi tổng S = d₁ + d₂', color: 'var(--fg)' },
        { text: 'Cần tìm: S chia hết cho 4', color: '#7c3aed' },
        { text: 'Kéo thanh trượt lọc đường chéo', color: 'var(--muted)' }
      ] : [
        { text: 'Không gian mẫu: 6 × 6 = 36 ô', color: 'var(--fg)' },
        { text: `Đường chéo S = 4: ${mode >= 1 ? '3 ô' : '...'}`, color: '#0ea5e9' },
        { text: `Đường chéo S = 8: ${mode >= 2 ? '5 ô' : '...'}`, color: '#d97706' },
        { text: `Đường chéo S = 12: ${mode >= 3 ? '1 ô' : '...'}`, color: '#7c3aed' },
        { text: `Ô (${selR + 1},${selC + 1}) có S = ${selSum}`, color: 'var(--muted)' }
      ];
      const subF = st === 0 ? 'Tổng S nằm trong đoạn 2..12' : `Ô chia hết cho 4: ${shownWins} / 36`;
      const mainF = st >= 4 ? 'Đáp số: 9/36 = 1/4' : (st === 0 ? 'Tìm tỷ số ô thuận lợi' : `Tạm đếm: ${shownWins}/36 ô`);

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Lưới 6 × 6 Hai Xúc Xắc: Tổng Chia Hết Cho 4</text>
        ${grid}
        <text x="140" y="258" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Nhấp ô bất kỳ xem cặp (d₁, d₂)</text>
        ${rightPanel('KHÔNG GIAN MẪU 36 Ô', '#0ea5e9', lines, subF, mainF, st >= 4 ? '#10b981' : '#d97706')}
      `;

      svg.querySelectorAll('[data-cell]').forEach(g => {
        g.addEventListener('click', () => {
          const parts = g.getAttribute('data-cell').split(',');
          selR = +parts[0];
          selC = +parts[1];
          if (st === 0) { st = 1; mode = 1; sl.value = '1'; }
          render();
        });
      });

      const modeNames = ['Chưa lọc', 'Tổng S = 4 (3 ô)', 'S ∈ {4, 8} (8 ô)', 'S ∈ {4, 8, 12} (9 ô)', 'Đủ 9/36 = 1/4'];
      el.querySelector('#g6-117-1-lbl').textContent = modeNames[mode];
      el.querySelector('#g6-117-1-info').innerHTML = st === 0
        ? 'Bảng gồm các cặp kết quả <code>(d₁, d₂)</code> khi gieo 2 xúc xắc. Hãy chuyển bước hoặc kéo thanh trượt để lọc các ô có tổng chia hết cho <code>4</code>.'
        : `Ô đang chọn <code>(${selR + 1}, ${selC + 1})</code> có tổng <b>${selSum}</b> (${selSum % 4 === 0 ? 'chia hết cho 4 ✓' : 'không chia hết cho 4'}) • Thuận lợi: <code>3 + 5 + 1 = 9</code> trên <code>36</code> ô${st >= 4 ? ' ⇒ <b>P = 9/36 = 1/4</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      mode = +sl.value;
      if (st === 0 && mode > 0) st = mode;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mode = s;
      sl.value = String(mode);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // 117-2: Rút 2 thẻ không hoàn lại từ 3 Đỏ, 2 Xanh -> khác màu = 3/5
  regVar('117-2', 'Rút 2 Thẻ Không Hoàn Lại (3 Đỏ, 2 Xanh): Ma Trận 5 × 4 & Hai Nhánh Khác Màu', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hộp có <code>3</code> thẻ Đỏ (<code>Đ₁, Đ₂, Đ₃</code>) và <code>2</code> thẻ Xanh (<code>X₁, X₂</code>). Rút liên tiếp 2 thẻ <b>không hoàn lại</b>.',
    '👣 <b>Bước 1/4:</b> Lần 1 có <code>5</code> cách chọn; vì không hoàn lại nên thẻ trên đường chéo bị loại, lần 2 còn <code>4</code> cách ⇒ Có <code>5 × 4 = 20</code> cặp có thứ tự đồng khả năng.',
    '🔎 <b>Bước 2/4:</b> Nhánh 1 (<b>Đỏ trước → Xanh sau</b>): có <code>3 × 2 = 6</code> cặp ô màu lam (ứng với xác suất nhánh <code>3/5 × 2/4 = 6/20</code>).',
    '📐 <b>Bước 3/4:</b> Nhánh 2 (<b>Xanh trước → Đỏ sau</b>): có <code>2 × 3 = 6</code> cặp ô màu cam (ứng với xác suất nhánh <code>2/5 × 3/4 = 6/20</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai trường hợp khác màu: <code>(6 + 6) / 20 = 12 / 20 =</code> <b>3/5</b> (hay <code>0.6 = 60%</code>).'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-117-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🃏 Khảo sát nhánh rút lần 1: <b id="g6-117-2-lbl" class="readout-mono">Tất cả thẻ</b></span>
          <input type="range" id="g6-117-2-sl" min="0" max="5" value="0" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-117-2-info"></div>
      </div>
    `;
    const cards = ['Đ₁', 'Đ₂', 'Đ₃', 'X₁', 'X₂'];
    let st = 0, rowFocus = 0;
    const svg = el.querySelector('#g6-117-2-svg');
    const sl = el.querySelector('#g6-117-2-sl');

    function render() {
      let cells = '';
      for (let c = 0; c < 5; c++) {
        const colClr = c < 3 ? '#e11d48' : '#0ea5e9';
        cells += `<text x="${65 + c * 39}" y="48" text-anchor="middle" font-size="10.6" font-weight="900" fill="${colClr}">${cards[c]}</text>`;
      }
      for (let r = 0; r < 5; r++) {
        const rowClr = r < 3 ? '#e11d48' : '#0ea5e9';
        cells += `<text x="27" y="${78 + r * 37}" text-anchor="middle" font-size="10.6" font-weight="900" fill="${rowClr}">${cards[r]}</text>`;
        for (let c = 0; c < 5; c++) {
          const sameCard = r === c;
          const rRed = r < 3, cRed = c < 3;
          const rxBranch = rRed && !cRed;
          const xrBranch = !rRed && cRed;
          const diffColor = rxBranch || xrBranch;
          const x = 48 + c * 39, y = 58 + r * 37;
          let fill = 'var(--card)';
          let stroke = 'var(--border)';
          let lbl = sameCard ? '×' : (diffColor ? '≠' : '=');
          let tClr = 'var(--muted)';
          if (sameCard) {
            fill = 'var(--card-alt)';
          } else if (st >= 4 && diffColor) {
            fill = 'rgba(16,185,129,0.22)'; stroke = '#10b981'; tClr = '#10b981'; lbl = '✓';
          } else if (st >= 2 && rxBranch) {
            fill = 'rgba(14,165,233,0.20)'; stroke = '#0ea5e9'; tClr = '#0ea5e9'; lbl = 'ĐX';
          } else if (st >= 3 && xrBranch) {
            fill = 'rgba(217,119,6,0.20)'; stroke = '#d97706'; tClr = '#d97706'; lbl = 'XĐ';
          } else if (st === 0 && !sameCard) {
            lbl = '?';
          }
          if (rowFocus > 0 && rowFocus - 1 === r && !sameCard) {
            stroke = '#7c3aed';
          }
          cells += `
            <rect x="${x}" y="${y}" width="34" height="30" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${!sameCard && (rowFocus - 1 === r || (st >= 2 && diffColor)) ? 2 : 1.1}"/>
            <text x="${x + 17}" y="${y + 19}" text-anchor="middle" font-size="10.2" font-weight="800" fill="${tClr}">${lbl}</text>
          `;
        }
      }

      const lines = st === 0 ? [
        { text: 'Hộp: 3 thẻ Đỏ (Đ₁..Đ₃)', color: '#e11d48' },
        { text: 'Và 2 thẻ Xanh (X₁, X₂)', color: '#0ea5e9' },
        { text: 'Rút 2 thẻ không hoàn lại', color: 'var(--fg)' },
        { text: 'Đường chéo (×): trùng thẻ', color: 'var(--muted)' },
        { text: 'Tìm P(2 thẻ khác màu)', color: '#7c3aed' }
      ] : [
        { text: 'Tổng cặp hợp lệ: 5 × 4 = 20', color: 'var(--fg)' },
        { text: `Đỏ → Xanh: ${st >= 2 ? '3 × 2 = 6 cặp' : 'đang xét...'}`, color: '#0ea5e9' },
        { text: `Xanh → Đỏ: ${st >= 3 ? '2 × 3 = 6 cặp' : 'đang xét...'}`, color: '#d97706' },
        { text: 'Cùng màu: 6 + 2 = 8 cặp', color: 'var(--muted)' },
        { text: st >= 3 ? 'Khác màu: 6 + 6 = 12 cặp' : 'Tách 2 nhánh xung khắc', color: '#10b981' }
      ];
      const subF = st === 0 ? 'Hàng = Lần 1, Cột = Lần 2' : 'P = (3/5)(2/4) + (2/5)(3/4)';
      const mainF = st >= 4 ? 'Đáp số: 12/20 = 3/5' : (st === 0 ? 'Loại 5 ô trùng thẻ' : 'Đếm cặp ĐX và XĐ');

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Rút 2 Thẻ Không Hoàn Lại (3 Đỏ, 2 Xanh)</text>
        ${cells}
        <text x="142" y="258" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Hàng: Lần 1 • Cột: Lần 2</text>
        ${rightPanel('SƠ ĐỒ CÂY & LƯỚI 5 × 4', '#7c3aed', lines, subF, mainF, st >= 4 ? '#10b981' : '#d97706')}
      `;

      const fNames = ['Toàn bộ 5 hàng', 'Lần 1 = Đ₁ (2 Xanh / 4)', 'Lần 1 = Đ₂ (2 Xanh / 4)', 'Lần 1 = Đ₃ (2 Xanh / 4)', 'Lần 1 = X₁ (3 Đỏ / 4)', 'Lần 1 = X₂ (3 Đỏ / 4)'];
      el.querySelector('#g6-117-2-lbl').textContent = fNames[rowFocus];
      el.querySelector('#g6-117-2-info').innerHTML = st === 0
        ? 'Rút không hoàn lại nghĩa là thẻ đã rút ở lần 1 không thể xuất hiện lại ở lần 2 (5 ô đường chéo bị gạch <code>×</code>).'
        : `Không gian mẫu <code>5 × 4 = 20</code> cặp đồng khả năng • Khác màu gồm <code>6</code> cặp (Đỏ, Xanh) và <code>6</code> cặp (Xanh, Đỏ)${st >= 4 ? ' ⇒ <b>12/20 = 3/5</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      rowFocus = +sl.value;
      if (st === 0 && rowFocus > 0) st = 1;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      rowFocus = [0, 0, 1, 4, 0][s] || 0;
      sl.value = String(rowFocus);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 117-3: Vòng quay 4 quạt (Vàng 120, Xanh 90, Đỏ 90, Tím 60), quay 2 lần, P(ít nhất 1 Vàng) = 5/9
  regVar('117-3', 'Vòng Quay Hình Quạt (Vàng 120°) Quay 2 Lần: Biến Cố Đối & Lưới Diện Tích 3 × 3', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Vòng quay tròn <code>360°</code> chia thành 4 quạt: <b>Vàng 120°</b>, Xanh 90°, Đỏ 90°, Tím 60°. Quay độc lập <code>2</code> lần.',
    '👣 <b>Bước 1/4:</b> Trong mỗi lần quay, xác suất dừng ở ô Vàng là tỷ số góc: <code>120° / 360° = 1/3</code>; xác suất Không Vàng là <code>240° / 360° = 2/3</code>.',
    '🔎 <b>Bước 2/4:</b> Chia vòng tròn thành <code>3</code> cung bằng nhau <code>120°</code> (<code>V, K₁, K₂</code>) ⇒ Hai lần quay độc lập tạo thành lưới <code>3 × 3 = 9</code> ô đồng khả năng.',
    '📐 <b>Bước 3/4:</b> Tính qua <b>biến cố đối</b> (cả 2 lần đều Không Vàng): chỉ có <code>2 × 2 = 4</code> ô góc dưới phải ⇒ <code>P(không Vàng) = (2/3)² = 4/9</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xác suất có ít nhất 1 lần dừng ở ô Vàng là <code>1 − 4/9 =</code> <b>5/9</b> (đúng 5 ô chữ L đầu bảng)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-117-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎡 Góc kim thử nghiệm: <b id="g6-117-3-lbl" class="readout-mono">60° (Vàng)</b></span>
          <input type="range" id="g6-117-3-sl" min="0" max="355" step="5" value="60" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-117-3-info"></div>
      </div>
    `;
    let st = 0, ang = 60;
    const svg = el.querySelector('#g6-117-3-svg');
    const sl = el.querySelector('#g6-117-3-sl');

    function render() {
      const cx = 76, cy = 144, r = 52;
      const wheel = `
        <path d="${sectorPath(cx, cy, r, 0, 120)}" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="1.8"/>
        <path d="${sectorPath(cx, cy, r, 120, 210)}" fill="rgba(14,165,233,0.22)" stroke="#0ea5e9" stroke-width="1.4"/>
        <path d="${sectorPath(cx, cy, r, 210, 300)}" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-width="1.4"/>
        <path d="${sectorPath(cx, cy, r, 300, 360)}" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="1.4"/>
      `;
      const [px, py] = polar(cx, cy, r - 8, ang);
      const pointer = `
        <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--fg)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--fg)"/>
      `;

      const tags = ['V', 'K₁', 'K₂'];
      let grid = '';
      for (let i = 0; i < 3; i++) {
        grid += `<text x="${173 + i * 30}" y="86" text-anchor="middle" font-size="10" font-weight="900" fill="${i === 0 ? '#d97706' : 'var(--muted)'}">${tags[i]}</text>`;
        grid += `<text x="147" y="${112 + i * 30}" text-anchor="middle" font-size="10" font-weight="900" fill="${i === 0 ? '#d97706' : 'var(--muted)'}">${tags[i]}</text>`;
      }
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        for (let cIdx = 0; cIdx < 3; cIdx++) {
          const hasV = rIdx === 0 || cIdx === 0;
          const x = 160 + cIdx * 30, y = 95 + rIdx * 30;
          let fill = 'var(--card)', stroke = 'var(--border)', txt = '·', tClr = 'var(--muted)';
          if (st >= 4 && hasV) {
            fill = 'rgba(16,185,129,0.24)'; stroke = '#10b981'; txt = 'V✓'; tClr = '#10b981';
          } else if (st >= 3 && !hasV) {
            fill = 'rgba(225,29,72,0.18)'; stroke = '#e11d48'; txt = 'KK'; tClr = '#e11d48';
          } else if (st >= 2) {
            fill = hasV ? 'rgba(217,119,6,0.16)' : 'var(--card-alt)';
            stroke = hasV ? '#d97706' : 'var(--border)';
            txt = hasV ? 'V' : 'K';
            tClr = hasV ? '#d97706' : 'var(--muted)';
          }
          grid += `
            <rect x="${x}" y="${y}" width="26" height="26" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${st >= 2 ? 1.7 : 1.1}"/>
            <text x="${x + 13}" y="${y + 17}" text-anchor="middle" font-size="9.8" font-weight="800" fill="${tClr}">${txt}</text>
          `;
        }
      }

      const secName = ang < 120 ? 'Vàng (120°)' : (ang < 210 ? 'Xanh (90°)' : (ang < 300 ? 'Đỏ (90°)' : 'Tím (60°)'));
      const lines = st === 0 ? [
        { text: 'Vàng: 120° • Xanh: 90°', color: '#d97706' },
        { text: 'Đỏ: 90° • Tím: 60°', color: '#e11d48' },
        { text: 'Tổng vòng tròn = 360°', color: 'var(--fg)' },
        { text: 'Quay độc lập 2 lần', color: '#0ea5e9' },
        { text: 'Tìm P(≥ 1 lần Vàng)', color: '#7c3aed' }
      ] : [
        { text: 'P(Vàng) = 120°/360° = 1/3', color: '#d97706' },
        { text: 'P(Không Vàng) = 240°/360° = 2/3', color: '#0ea5e9' },
        { text: st >= 2 ? 'Lưới 2 lần: 3 × 3 = 9 ô' : 'Chia theo cung đơn vị 120°', color: 'var(--fg)' },
        { text: st >= 3 ? '2 lần trượt V: (2/3)² = 4/9' : 'Xét biến cố đối 2 lần K', color: '#e11d48' },
        { text: st >= 4 ? 'Ít nhất 1 Vàng: 1 − 4/9 = 5/9' : 'Lấy 1 trừ xác suất đối', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Vòng Quay Hình Quạt (Vàng 120°) &amp; Lưới 3 × 3</text>
        <text x="76" y="64" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Vàng = 120°</text>
        ${wheel}
        ${pointer}
        <text x="76" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Kim: ${ang}°</text>
        <text x="200" y="64" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Lưới 3 × 3</text>
        ${grid}
        <text x="138" y="250" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">V = 1/3 • K₁, K₂ = 2/3</text>
        ${rightPanel('TỶ SỐ GÓC & BIẾN CỐ ĐỐI', '#d97706', lines, st === 0 ? 'Xoay kim thử 4 miền quạt' : '5 ô có V + 4 ô KK = 9 ô', st >= 4 ? 'Đáp số: 5/9' : (st === 0 ? 'So góc quạt với 360°' : 'Đối: 1 − (2/3)²'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-117-3-lbl').textContent = `${ang}° → ${secName}`;
      el.querySelector('#g6-117-3-info').innerHTML = st === 0
        ? `Kim đang chỉ góc <code>${ang}°</code> thuộc miền <b>${secName}</b>. Xác suất rơi vào mỗi quạt tỉ lệ thuận với số đo góc ở tâm.`
        : `Quạt Vàng chiếm <code>120°/360° = 1/3</code> • Hai lần đều trượt Vàng là <code>(2/3)² = 4/9</code>${st >= 4 ? ' ⇒ Ít nhất 1 lần Vàng = <b>1 − 4/9 = 5/9</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      ang = +sl.value;
      if (st === 0) st = 1;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      ang = [60, 60, 160, 250, 60][s] || 60;
      sl.value = String(ang);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 117-4: 40 HS: 18 Chó, 16 Mèo, 12 không nuôi. Chọn trong nhóm nuôi Chó, P(cũng nuôi Mèo) = 1/3
  regVar('117-4', 'Biểu Đồ Venn & Không Gian Mẫu Thu Hẹp (40 Học Sinh: Chó & Mèo)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Lớp 6A có <code>40</code> học sinh: <code>18</code> bạn nuôi Chó, <code>16</code> bạn nuôi Mèo, và <code>12</code> bạn không nuôi con nào.',
    '👣 <b>Bước 1/4:</b> Số bạn có nuôi ít nhất 1 thú cưng (hợp của hai vòng tròn Chó ∪ Mèo) là <code>40 − 12 = 28</code> học sinh.',
    '🔎 <b>Bước 2/4:</b> Theo nguyên lý Bao hàm – Loại trừ, số bạn nuôi <b>cả Chó lẫn Mèo</b> (phần giao ở giữa) là <code>18 + 16 − 28 = 6</code> bạn.',
    '📐 <b>Bước 3/4:</b> Đề chọn ngẫu nhiên 1 bạn <b>trong số các bạn có nuôi Chó</b> ⇒ Không gian mẫu thu hẹp về đúng vòng tròn Chó gồm <code>18</code> bạn (<code>12</code> chỉ Chó + <code>6</code> cả hai).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xác suất bạn được chọn cũng nuôi Mèo là <code>6 / 18 =</code> <b>1/3</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-117-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🐾 Khảo sát miền tập hợp: <b id="g6-117-4-lbl" class="readout-mono">Toàn lớp (40)</b></span>
          <input type="range" id="g6-117-4-sl" min="0" max="3" value="0" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-117-4-info"></div>
      </div>
    `;
    let st = 0, zone = 0;
    const svg = el.querySelector('#g6-117-4-svg');
    const sl = el.querySelector('#g6-117-4-sl');

    function render() {
      const hiDogPool = st >= 3 || zone === 3;
      const hiBoth = st >= 2 || zone === 2;
      const onlyDogTxt = st >= 2 ? '12' : '?';
      const bothTxt = st >= 2 ? '6' : '?';
      const onlyCatTxt = st >= 2 ? '10' : '?';

      const lines = st === 0 ? [
        { text: 'Sĩ số lớp 6A: 40 học sinh', color: 'var(--fg)' },
        { text: 'Nuôi Chó: 18 • Mèo: 16', color: '#0ea5e9' },
        { text: 'Không nuôi con nào: 12', color: 'var(--muted)' },
        { text: 'Chọn 1 bạn từ nhóm nuôi Chó', color: '#d97706' },
        { text: 'Hỏi P(bạn đó nuôi cả Mèo)?', color: '#7c3aed' }
      ] : [
        { text: 'Có nuôi thú: 40 − 12 = 28', color: '#0ea5e9' },
        { text: st >= 2 ? 'Cả hai: 18 + 16 − 28 = 6' : 'Tổng 18 + 16 = 34 (lặp giao)', color: '#10b981' },
        { text: st >= 2 ? 'Chỉ Chó: 12 • Chỉ Mèo: 10' : 'Tìm phần giao cộng 2 lần', color: 'var(--muted)' },
        { text: st >= 3 ? 'Mẫu thu hẹp (nuôi Chó): 18' : 'Xác định tập mẫu điều kiện', color: '#d97706' },
        { text: st >= 4 ? 'Xác suất: 6 / 18 = 1/3' : 'Lấy Giao chia nhóm nuôi Chó', color: '#7c3aed' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Biểu Đồ Venn Lớp 6A (40 HS) &amp; Xác Suất Thu Hẹp Mẫu</text>
        <rect x="18" y="36" width="242" height="224" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <text x="139" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">Toàn lớp 6A = 40 học sinh</text>
        <circle cx="104" cy="140" r="56" fill="${hiDogPool ? 'rgba(14,165,233,0.22)' : 'rgba(14,165,233,0.12)'}" stroke="#0ea5e9" stroke-width="${hiDogPool ? 2.8 : 1.8}"/>
        <circle cx="174" cy="140" r="52" fill="${hiDogPool ? 'rgba(217,119,6,0.08)' : 'rgba(217,119,6,0.14)'}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="${hiDogPool ? '4,3' : 'none'}"/>
        <text x="72" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#0ea5e9">${onlyDogTxt}</text>
        <text x="72" y="157" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--muted)">Chỉ Chó</text>
        <text x="140" y="135" text-anchor="middle" font-size="13.5" font-weight="900" fill="${hiBoth ? '#10b981' : 'var(--fg)'}">${bothTxt}</text>
        <text x="140" y="157" text-anchor="middle" font-size="9.6" font-weight="800" fill="#10b981">Cả hai</text>
        <text x="204" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">${onlyCatTxt}</text>
        <text x="204" y="157" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--muted)">Chỉ Mèo</text>
        <text x="86" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">Chó (18)</text>
        <text x="192" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">Mèo (16)</text>
        <text x="139" y="220" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--muted)">Không nuôi: 12 bạn</text>
        <text x="139" y="244" text-anchor="middle" font-size="10.2" font-weight="800" fill="${hiDogPool ? '#0ea5e9' : '#7c3aed'}">${hiDogPool ? 'Mẫu chọn: 18 bạn nuôi Chó' : 'Chó ∪ Mèo = 40 − 12 = 28'}</text>
        ${rightPanel('BAO HÀM – LOẠI TRỪ', '#0ea5e9', lines, st === 0 ? '4 miền rời nhau có tổng = 40' : '12 + 6 + 10 = 28 bạn nuôi thú', st >= 4 ? 'Đáp số: 6/18 = 1/3' : (st === 0 ? 'Tìm phần giao ở giữa' : 'Mẫu mới = 18 bạn nuôi Chó'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      const zNames = ['Toàn lớp (40 HS)', 'Hợp Chó ∪ Mèo (28 HS)', 'Giao Chó ∩ Mèo', 'Nhóm điều kiện Nuôi Chó (18)'];
      el.querySelector('#g6-117-4-lbl').textContent = zNames[zone];
      el.querySelector('#g6-117-4-info').innerHTML = st === 0
        ? 'Lưu ý câu hỏi chọn ngẫu nhiên <b>trong số các bạn có nuôi Chó</b>, nên mẫu số không phải 40!'
        : `Hợp = <code>28</code> ⇒ Giao (nuôi cả hai) = <code>18 + 16 − 28 = 6</code> bạn trên tập mẫu <code>18</code> bạn nuôi Chó${st >= 4 ? ' ⇒ <b>P = 6/18 = 1/3</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      zone = +sl.value;
      if (st === 0 && zone > 0) st = zone;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      zone = Math.min(3, s);
      sl.value = String(zone);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // ARCHETYPE 118: TRUNG BÌNH CỘNG, TRUNG VỊ, MỐT & CỰC TRỊ THỐNG KÊ
  // ==========================================================================
  ECAP.g6_stat_mean_median = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Qua <code>4</code> bài kiểm tra Toán đầu tiên, An đạt trung bình <code>84</code> điểm. Mục tiêu mới là nâng trung bình cả <code>5</code> bài lên đúng <code>87</code> điểm.',
    '👣 <b>Bước 1/4:</b> Tổng số điểm tích lũy của 4 bài đầu tiên là <code>4 × 84 = 336</code> điểm.',
    '🔎 <b>Bước 2/4:</b> Để trung bình <code>5</code> bài đạt <code>87</code> điểm, tổng điểm cả 5 bài bắt buộc phải bằng <code>5 × 87 = 435</code> điểm.',
    '📐 <b>Bước 3/4:</b> Tư duy bù trừ trực quan: mỗi bài cũ đang hụt <code>87 − 84 = 3</code> điểm so với vạch đích, nên Bài 5 vừa phải đạt <code>87</code> vừa phải bù thêm <code>4 × 3 = 12</code> điểm!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Điểm bài thứ 5 An cần đạt là <code>435 − 336 = 87 + 12 =</code> <b>99 điểm</b>!'
  ];

  REG.g6_stat_mean_median = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-118-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📊 Thử điểm Bài thứ 5: <b id="g6-118-1-lbl" class="readout-mono">84 điểm</b></span>
          <input type="range" id="g6-118-1-sl" min="74" max="100" value="84" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-118-1-info"></div>
      </div>
    `;
    let st = 0, x5 = 84;
    const svg = el.querySelector('#g6-118-1-svg');
    const sl = el.querySelector('#g6-118-1-sl');

    function yOf(score) {
      return 226 - (score - 65) * 4.2;
    }

    function render() {
      const scores = [84, 84, 84, 84, x5];
      const curAvg = (336 + x5) / 5;
      let bars = '';
      for (let i = 0; i < 5; i++) {
        const sc = scores[i];
        const cx = 44 + i * 47;
        const topY = yOf(sc);
        const h = 226 - topY;
        const isFifth = i === 4;
        const fill = isFifth
          ? (sc === 99 ? 'rgba(16,185,129,0.26)' : 'rgba(124,58,237,0.22)')
          : 'rgba(14,165,233,0.20)';
        const stroke = isFifth ? (sc === 99 ? '#10b981' : '#7c3aed') : '#0ea5e9';
        bars += `
          <rect x="${cx - 15}" y="${topY.toFixed(1)}" width="30" height="${h.toFixed(1)}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
          <text x="${cx}" y="${Math.max(46, topY - 7).toFixed(1)}" text-anchor="middle" font-size="10.6" font-weight="900" fill="${stroke}">${isFifth && st === 0 ? '?' : sc}</text>
          <text x="${cx}" y="246" text-anchor="middle" font-size="10.4" font-weight="800" fill="var(--muted)">B${i + 1}</text>
        `;
        if (st >= 3 && !isFifth) {
          const y87 = yOf(87);
          bars += `<rect x="${cx - 15}" y="${y87.toFixed(1)}" width="30" height="${(topY - y87).toFixed(1)}" rx="3" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-dasharray="3,2"/>`;
        }
      }
      const yTarget = yOf(87);
      const lines = st === 0 ? [
        { text: '4 bài đầu: TB = 84 điểm', color: '#0ea5e9' },
        { text: 'Mục tiêu 5 bài: TB = 87', color: '#d97706' },
        { text: 'Kéo thanh trượt thử Bài 5', color: '#7c3aed' },
        { text: 'Xem điểm TB mới thay đổi', color: 'var(--fg)' },
        { text: 'Cần nâng mức TB thêm +3', color: 'var(--muted)' }
      ] : [
        { text: 'Tổng 4 bài: 4 × 84 = 336', color: '#0ea5e9' },
        { text: st >= 2 ? 'Tổng 5 bài: 5 × 87 = 435' : 'Tính tổng mục tiêu 5 bài', color: '#d97706' },
        { text: st >= 3 ? 'Bù 4 bài cũ: 4 × 3 = +12' : `B5 = ${x5} ⇒ TB = ${curAvg.toFixed(1)}`, color: '#7c3aed' },
        { text: st >= 3 ? 'Bài 5 = 87 + 12 = 435 − 336' : `Tổng hiện tại: ${336 + x5}`, color: 'var(--fg)' },
        { text: curAvg === 87 ? 'Đạt chuẩn TB = 87.0!' : `Lệch đích: ${(curAvg - 87).toFixed(1)} điểm`, color: curAvg === 87 ? '#10b981' : '#e11d48' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">San Bằng Thanh Điểm Trung Bình Cộng 5 Bài Kiểm Tra</text>
        <line x1="20" y1="226" x2="258" y2="226" stroke="var(--border-bright)" stroke-width="1.5"/>
        <line x1="20" y1="${yTarget.toFixed(1)}" x2="258" y2="${yTarget.toFixed(1)}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5,3"/>
        <text x="24" y="${(yTarget - 22).toFixed(1)}" font-size="10" font-weight="800" fill="#d97706">Đích TB = 87</text>
        ${bars}
        ${rightPanel('TỔNG ĐIỂM & BÙ TRỪ', '#0ea5e9', lines, st === 0 ? 'Mỗi bài cũ thiếu 3 điểm' : `TB mới: (336+${x5})/5 = ${curAvg.toFixed(1)}`, st >= 4 ? 'Đáp số: 99 điểm' : (st === 0 ? 'Tìm điểm Bài 5' : `Thử B5 = ${x5} điểm`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-118-1-lbl').textContent = st === 0 ? 'Chưa mở (?)' : `${x5} điểm (TB = ${curAvg.toFixed(1)})`;
      el.querySelector('#g6-118-1-info').innerHTML = st === 0
        ? '4 bài đầu tương đương 4 cột cao <code>84</code>. Hãy kéo thanh trượt điểm Bài 5 xem khi nào trung bình cả 5 bài chạm đúng vạch <code>87</code>!'
        : `Tổng 4 bài = <code>336</code> • Với Bài 5 = <b>${x5}</b>, tổng 5 bài = <code>${336 + x5}</code> ⇒ TB = <b>${curAvg.toFixed(1)}</b>${x5 === 99 ? ' (Đạt chuẩn <b>87</b> ⇒ Đáp số <b>99 điểm</b>!)' : '.'}`;
    }

    sl.addEventListener('input', () => {
      x5 = +sl.value;
      if (st === 0) st = 2;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      x5 = [84, 84, 92, 96, 99][s] || 84;
      sl.value = String(x5);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // 118-2: 5 số nguyên dương: TB = 10, trung vị = 9, mốt duy nhất = 4 -> max = 23
  regVar('118-2', 'Cực Trị Danh Sách 5 Số Thống Kê (TB = 10, Trung Vị = 9, Mốt Duy Nhất = 4)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét 5 số nguyên dương sắp tăng dần <code>a₁ ≤ a₂ ≤ a₃ ≤ a₄ ≤ a₅</code> có trung bình cộng <code>10</code>, trung vị <code>9</code> và <b>mốt duy nhất</b> bằng <code>4</code>.',
    '👣 <b>Bước 1/4:</b> Tổng 5 số cố định bằng <code>5 × 10 = 50</code>, và số đứng chính giữa (trung vị) bị khóa cứng là <code>a₃ = 9</code>.',
    '🔎 <b>Bước 2/4:</b> Vì <code>4</code> là mốt duy nhất và <code>4 &lt; 9</code>, số <code>4</code> phải xuất hiện ít nhất <code>2</code> lần ở bên trái <code>a₃</code> ⇒ Bắt buộc <code>a₁ = 4</code> và <code>a₂ = 4</code>!',
    '📐 <b>Bước 3/4:</b> Để <code>a₅</code> lớn nhất cần <code>a₄</code> nhỏ nhất (<code>a₄ ≥ 9</code>). Nhưng nếu <code>a₄ = 9</code> thì số <code>9</code> cũng xuất hiện 2 lần làm mất tính <i>mốt duy nhất</i> ⇒ Phải chọn <code>a₄ = 10</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bộ tối ưu là <code>[4, 4, 9, 10, 23]</code> ⇒ Giá trị lớn nhất của số thứ năm là <code>50 − (4 + 4 + 9 + 10) =</code> <b>23</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-118-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎚️ Chọn thử giá trị a₄ (≥ 9): <b id="g6-118-2-lbl" class="readout-mono">a₄ = 10</b></span>
          <input type="range" id="g6-118-2-sl" min="9" max="15" value="11" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-118-2-info"></div>
      </div>
    `;
    let st = 0, a4 = 11;
    const svg = el.querySelector('#g6-118-2-svg');
    const sl = el.querySelector('#g6-118-2-sl');

    function render() {
      const a5 = 50 - (4 + 4 + 9 + a4);
      const valid = a4 >= 10 && a4 < a5;
      const vals = st <= 1 ? ['?', '?', '9', '?', '?'] : [4, 4, 9, a4, a5];
      const heights = st <= 1 ? [55, 55, 85, 100, 130] : [4, 4, 9, a4, a5].map(v => Math.max(24, v * 6.5));

      let bars = '';
      for (let i = 0; i < 5; i++) {
        const cx = 42 + i * 48;
        const h = heights[i];
        const y = 224 - h;
        let clr = '#0ea5e9';
        if (i === 2) clr = '#d97706';
        if (i === 3) clr = valid ? '#7c3aed' : '#e11d48';
        if (i === 4) clr = (st >= 4 && a4 === 10) ? '#10b981' : (valid ? '#0ea5e9' : '#e11d48');
        bars += `
          <rect x="${cx - 15}" y="${y.toFixed(1)}" width="30" height="${h.toFixed(1)}" rx="5" fill="var(--card-alt)" stroke="${clr}" stroke-width="2"/>
          <text x="${cx}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="900" fill="${clr}">${vals[i]}</text>
          <text x="${cx}" y="246" text-anchor="middle" font-size="10.4" font-weight="800" fill="var(--muted)">a${i + 1}</text>
        `;
      }

      const lines = st === 0 ? [
        { text: '5 số nguyên dương a₁ ≤ .. ≤ a₅', color: 'var(--fg)' },
        { text: 'Trung bình cộng = 10', color: '#0ea5e9' },
        { text: 'Trung vị (số giữa a₃) = 9', color: '#d97706' },
        { text: 'Mốt duy nhất = 4', color: '#7c3aed' },
        { text: 'Tìm giá trị lớn nhất của a₅', color: 'var(--muted)' }
      ] : [
        { text: 'Tổng cố định: 5 × 10 = 50', color: 'var(--fg)' },
        { text: st >= 2 ? 'Mốt 4 < 9 ⇒ a₁ = 4, a₂ = 4' : 'Khóa số chính giữa a₃ = 9', color: '#0ea5e9' },
        { text: st >= 2 ? `Thử a₄ = ${a4} ⇒ a₅ = ${a5}` : 'Xác định vị trí cặp số 4', color: '#7c3aed' },
        { text: !valid ? 'Sai: a₄ = 9 gây trùng 2 mốt!' : 'Hợp lệ: chỉ số 4 lặp 2 lần ✓', color: valid ? '#10b981' : '#e11d48' },
        { text: st >= 3 ? 'Nhỏ nhất hợp lệ: a₄ = 10' : 'Giảm a₄ để đẩy cao a₅', color: '#d97706' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Cực Đại Hóa a₅ Với Ràng Buộc Trung Bình – Trung Vị – Mốt</text>
        <line x1="20" y1="224" x2="258" y2="224" stroke="var(--border-bright)" stroke-width="1.5"/>
        ${bars}
        ${rightPanel('RÀNG BUỘC CỰC TRỊ THỐNG KÊ', '#7c3aed', lines, st <= 1 ? 'Tổng 5 cột luôn bằng 50' : `4 + 4 + 9 + ${a4} + ${a5} = 50`, st >= 4 ? 'Đáp số: max(a₅) = 23' : (!valid ? 'Loại a₄ = 9 (hai mốt!)' : 'Giảm a₄ xuống thấp nhất'), st >= 4 ? '#10b981' : (valid ? '#d97706' : '#e11d48'))}
      `;

      el.querySelector('#g6-118-2-lbl').textContent = `a₄ = ${a4} (${valid ? 'Hợp lệ' : 'Mất mốt duy nhất!'})`;
      el.querySelector('#g6-118-2-info').innerHTML = st <= 1
        ? 'Sắp xếp <code>a₁ ≤ a₂ ≤ a₃ ≤ a₄ ≤ a₅</code>: tổng bằng <code>50</code> và chính giữa <code>a₃ = 9</code>.'
        : `Dãy <code>[4, 4, 9, ${a4}, ${a5}]</code>: ${valid ? `mốt duy nhất là <code>4</code> ✓, cho <code>a₅ = ${a5}</code>` : 'số <code>9</code> cũng lặp 2 lần nên mốt không còn duy nhất ✗'}${st >= 4 ? ' ⇒ Cực đại hợp lệ là <b>23</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      a4 = +sl.value;
      if (st < 2) st = 3;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      a4 = [11, 11, 11, 9, 10][s] || 10;
      sl.value = String(a4);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 118-3: 9 HS, nhập nhầm 85 thành 58 làm TB = 79 -> TB đúng = 82
  regVar('118-3', 'Hiệu Chỉnh Sai Số Nhập Liệu 9 Học Sinh (58 → 85, San Đều +27 Điểm)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhóm <code>9</code> học sinh có điểm trung bình tạm tính là <code>79</code> do một bài điểm <code>85</code> bị gõ nhầm đảo chữ số thành <code>58</code>.',
    '👣 <b>Bước 1/4:</b> Độ chênh lệch bị thiếu của riêng bài bị nhập nhầm là <code>85 − 58 = +27</code> điểm.',
    '🔎 <b>Bước 2/4:</b> Cách 1 (theo tổng điểm): Tổng sai <code>9 × 79 = 711</code> ⇒ Tổng thực tế đúng là <code>711 + 27 = 738</code> điểm.',
    '📐 <b>Bước 3/4:</b> Cách 2 (san bằng nhanh): Đem <code>+27</code> điểm trả lại chia đều cho <code>9</code> học sinh, mỗi bạn được nâng thêm <code>27 ÷ 9 = +3</code> điểm!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Điểm trung bình thực tế đúng của nhóm 9 bạn là <code>79 + 3 = 738 ÷ 9 =</code> <b>82 điểm</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-118-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚖️ Mức hoàn trả &amp; san đều (+27 điểm): <b id="g6-118-3-lbl" class="readout-mono">0%</b></span>
          <input type="range" id="g6-118-3-sl" min="0" max="100" step="25" value="0" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-118-3-info"></div>
      </div>
    `;
    let st = 0, pct = 0;
    const svg = el.querySelector('#g6-118-3-svg');
    const sl = el.querySelector('#g6-118-3-sl');

    function render() {
      let cols = '';
      const addMean = (3 * pct) / 100;
      const curMean = 79 + addMean;
      for (let i = 0; i < 9; i++) {
        const x = 25 + i * 25;
        const isErr = i === 4;
        const baseH = isErr && st <= 1 ? 84 : 114;
        const extraH = st >= 3 ? (pct / 100) * 26 : (isErr && st === 2 ? 54 : 0);
        const yBase = 216 - baseH;
        cols += `<rect x="${x}" y="${yBase}" width="18" height="${baseH}" rx="3" fill="${isErr ? 'rgba(225,29,72,0.18)' : 'rgba(14,165,233,0.18)'}" stroke="${isErr ? '#e11d48' : '#0ea5e9'}" stroke-width="1.4"/>`;
        if (extraH > 0) {
          cols += `<rect x="${x}" y="${(yBase - extraH).toFixed(1)}" width="18" height="${extraH.toFixed(1)}" rx="3" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="1.5"/>`;
        }
      }
      const yMeanLine = 216 - 114 - (st >= 3 ? (pct / 100) * 26 : 0);

      const lines = st === 0 ? [
        { text: 'Quy mô nhóm: 9 học sinh', color: 'var(--fg)' },
        { text: 'Điểm TB lúc nhầm: 79 điểm', color: '#0ea5e9' },
        { text: '1 bài 85 bị gõ thành 58', color: '#e11d48' },
        { text: 'Cột đỏ #5 đang bị hụt điểm', color: '#d97706' },
        { text: 'Tính điểm TB thực tế đúng', color: '#7c3aed' }
      ] : [
        { text: 'Độ hụt điểm: 85 − 58 = +27', color: '#e11d48' },
        { text: st >= 2 ? 'Tổng sai: 9 × 79 = 711 điểm' : 'Tính phần điểm cần cộng bù', color: '#0ea5e9' },
        { text: st >= 2 ? 'Tổng đúng: 711 + 27 = 738' : 'Hoàn trả +27 điểm vào tổng', color: '#d97706' },
        { text: st >= 3 ? 'San 9 bạn: +27 ÷ 9 = +3/bạn' : 'Chia đều phần bù cho 9 cột', color: '#10b981' },
        { text: st >= 4 ? 'TB đúng: 79 + 3 = 82 điểm' : `Mức TB đang nâng: ${curMean.toFixed(2)}`, color: '#7c3aed' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">San Đều Độ Lệch Nhập Nhầm (+27 Điểm Chia Cho 9 Học Sinh)</text>
        <text x="137" y="50" text-anchor="middle" font-size="10.1" font-weight="800" fill="${st >= 3 ? '#10b981' : '#e11d48'}">${st >= 3 ? 'Mỗi cột tăng +27 ÷ 9 = +3 điểm' : 'Cột #5 gõ nhầm: 58 thay vì 85'}</text>
        <line x1="20" y1="216" x2="254" y2="216" stroke="var(--border-bright)" stroke-width="1.5"/>
        ${cols}
        <line x1="20" y1="${yMeanLine.toFixed(1)}" x2="254" y2="${yMeanLine.toFixed(1)}" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="137" y="242" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">${st === 0 ? 'Vạch TB lúc nhập sai = 79' : `Vạch TB: ${curMean.toFixed(2)} điểm (9 HS)`}</text>
        ${rightPanel('PHÉP BÙ TRỪ ĐỘ LỆCH ΔS', '#0ea5e9', lines, st === 0 ? 'Không cần điểm lẻ 8 bạn kia' : 'Công thức nhanh: TB_mới = TB + ΔS/N', st >= 4 ? 'Đáp số: TB đúng = 82' : (st === 0 ? 'Tìm độ hụt ΔS trước' : 'San +27 cho 9 học sinh'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-118-3-lbl').textContent = st < 3 ? 'Chưa san đều' : `${pct}% (+${addMean.toFixed(2)} điểm/HS)`;
      el.querySelector('#g6-118-3-info').innerHTML = st === 0
        ? 'Thầy gõ nhầm <code>85 → 58</code> làm tổng điểm cả nhóm bị hụt. Chuyển bước hoặc kéo thanh trượt để hoàn trả và san đều!'
        : `Chênh lệch <code>85 − 58 = +27</code> điểm chia cho <code>9</code> học sinh giúp trung bình tăng <code>27 ÷ 9 = +3</code>${st >= 4 ? ' ⇒ <b>79 + 3 = 82 điểm</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      pct = +sl.value;
      if (st < 3) st = 3;
      if (pct === 100) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      pct = [0, 0, 0, 50, 100][s] || 0;
      sl.value = String(pct);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 118-4: 7 số nguyên dương phân biệt: TB = 11, trung vị = 10 -> max = 38
  regVar('118-4', '7 Số Nguyên Dương Đôi Một Phân Biệt (TB = 11, Trung Vị = 10 → Cực Đại = 38)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét <code>7</code> số nguyên dương <b>đôi một phân biệt</b> <code>x₁ &lt; x₂ &lt; x₃ &lt; x₄ &lt; x₅ &lt; x₆ &lt; x₇</code> có trung bình cộng <code>11</code> và trung vị <code>10</code>.',
    '👣 <b>Bước 1/4:</b> Tổng của cả 7 số không đổi bằng <code>7 × 11 = 77</code>, và số chính giữa thứ tư bị cố định <code>x₄ = 10</code>.',
    '🔎 <b>Bước 2/4:</b> Để <code>x₇</code> lớn nhất, 5 số còn lại phải nhỏ nhất có thể. Ba số nguyên dương phân biệt bên trái <code>x₄</code> đạt cực tiểu tại <code>x₁ = 1, x₂ = 2, x₃ = 3</code>.',
    '📐 <b>Bước 3/4:</b> Hai số nguyên dương phân biệt đứng ngay bên phải <code>x₄ = 10</code> phải lớn hơn <code>10</code> ⇒ Đạt cực tiểu tại <code>x₅ = 11</code> và <code>x₆ = 12</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng 6 số đầu là <code>1 + 2 + 3 + 10 + 11 + 12 = 39</code> ⇒ Giá trị lớn nhất <code>x₇ = 77 − 39 =</code> <b>38</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-118-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📉 Độ nới lỏng các cột phụ Δ: <b id="g6-118-4-lbl" class="readout-mono">Nén chặt nhất (Δ = 0)</b></span>
          <input type="range" id="g6-118-4-sl" min="0" max="4" value="2" style="width:125px">
        </div>
        <div class="readout-box readout-mono" id="g6-118-4-info"></div>
      </div>
    `;
    let st = 0, slack = 2;
    const svg = el.querySelector('#g6-118-4-svg');
    const sl = el.querySelector('#g6-118-4-sl');

    function render() {
      const left3 = [1 + slack, 2 + slack, 3 + slack];
      const right2 = [11 + slack, 12 + slack];
      const sum6 = left3[0] + left3[1] + left3[2] + 10 + right2[0] + right2[1];
      const x7 = 77 - sum6;
      const arr = [...left3, 10, ...right2, x7];

      let bars = '';
      for (let i = 0; i < 7; i++) {
        const cx = 32 + i * 34;
        const v = arr[i];
        const showVal = st >= 4 || (st >= 1 && i === 3) || (st >= 2 && i < 3) || (st >= 3 && (i === 4 || i === 5));
        const h = showVal ? Math.max(18, v * 3.8) : 52;
        const y = 224 - h;
        let clr = '#0ea5e9';
        if (i === 3) clr = '#d97706';
        if (i === 4 || i === 5) clr = '#7c3aed';
        if (i === 6) clr = (st >= 4 && slack === 0) ? '#10b981' : '#e11d48';
        bars += `
          <rect x="${cx - 11}" y="${y.toFixed(1)}" width="22" height="${h.toFixed(1)}" rx="4" fill="var(--card-alt)" stroke="${clr}" stroke-width="1.8"/>
          <text x="${cx}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="900" fill="${clr}">${showVal ? v : '?'}</text>
          <text x="${cx}" y="246" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">x${i + 1}</text>
        `;
      }

      const lines = st === 0 ? [
        { text: '7 số nguyên dương phân biệt', color: 'var(--fg)' },
        { text: 'x₁ < x₂ < x₃ < x₄ < x₅ < x₆ < x₇', color: '#0ea5e9' },
        { text: 'TB = 11 • Trung vị x₄ = 10', color: '#d97706' },
        { text: 'Không có 2 số nào bằng nhau', color: '#7c3aed' },
        { text: 'Tìm giá trị cực đại của x₇', color: 'var(--muted)' }
      ] : [
        { text: 'Tổng 7 số: 7 × 11 = 77 (x₄=10)', color: '#d97706' },
        { text: st >= 2 ? `Nhóm trái: {${left3.join(', ')}}` : 'Ép nhỏ nhất 3 số bên trái x₄', color: '#0ea5e9' },
        { text: st >= 3 ? `Nhóm phải: {${right2.join(', ')}}` : 'Ép nhỏ nhất 2 số ngay sau 10', color: '#7c3aed' },
        { text: st >= 3 ? `Tổng 6 số đầu = ${sum6}` : 'Cộng tổng 6 vị trí đầu tiên', color: 'var(--fg)' },
        { text: st >= 4 ? `x₇ = 77 − ${sum6} = ${x7}` : 'Dồn toàn bộ phần dư cho x₇', color: slack === 0 && st >= 4 ? '#10b981' : '#e11d48' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Nén Cực Tiểu 6 Vị Trí Đầu Để Cực Đại Hóa x₇ (Tổng = 77)</text>
        <line x1="18" y1="224" x2="256" y2="224" stroke="var(--border-bright)" stroke-width="1.5"/>
        ${bars}
        ${rightPanel('NÉN CỰC HẠN DÃY TĂNG NGẶT', '#d97706', lines, st === 0 ? 'Kéo Δ về 0 để nén chặt nhất' : 'Tổng cả 7 cột luôn bằng 77', st >= 4 && slack === 0 ? 'Đáp số: max(x₇) = 38' : (st === 0 ? 'Khóa trung vị x₄ = 10' : `Δ = ${slack} ⇒ x₇ = ${x7}`), st >= 4 && slack === 0 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-118-4-lbl').textContent = slack === 0 ? 'Nén cực tiểu (Δ = 0)' : `Nới +${slack} (mất ${5 * slack} đơn vị của x₇)`;
      el.querySelector('#g6-118-4-info').innerHTML = st === 0
        ? 'Vì 7 số nguyên dương đôi một phân biệt nên không được chọn trùng <code>1, 1, 1</code> hay trùng trung vị <code>10</code>.'
        : `Khi <code>Δ = ${slack}</code>, 6 số đầu là <code>[${left3.join(', ')}, 10, ${right2.join(', ')}]</code> (tổng <code>${sum6}</code>) ⇒ <code>x₇ = ${x7}</code>${st >= 4 && slack === 0 ? ' — <b>Cực đại bằng 38</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      slack = +sl.value;
      if (st < 3) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      slack = [2, 1, 0, 0, 0][s] || 0;
      sl.value = String(slack);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // ARCHETYPE 119: CÔNG VIỆC CHUNG, VÒI NƯỚC CHẢY & NĂNG SUẤT THAY ĐỔI
  // ==========================================================================
  ECAP.g6_work_pipes = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bể đang cạn. Mở riêng <b>Vòi A</b> mất <code>6 giờ</code> đầy bể; mở riêng <b>Vòi B</b> mất <code>12 giờ</code> đầy bể. Chia bể thành <code>12</code> vạch thể tích bằng nhau.',
    '👣 <b>Bước 1/4:</b> Quy về năng suất <code>1 giờ</code>: Vòi A chảy được <code>1/6 = 2/12</code> bể; Vòi B chảy được <code>1/12</code> bể.',
    '🔎 <b>Bước 2/4:</b> Mở đồng thời cả hai vòi, mỗi giờ lượng nước vào bể là <code>1/6 + 1/12 = 3/12 = 1/4</code> bể (sau <code>2 giờ</code> đầy đúng nửa bể <code>6/12</code>).',
    '📐 <b>Bước 3/4:</b> Sau <code>3 giờ</code>, mực nước dâng tới <code>3 × (1/4) = 3/4</code> bể (<code>9/12</code> vạch thể tích), chỉ còn thiếu đúng <code>1/4</code> bể cuối.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thời gian để hai vòi cùng chảy đầy bể là <code>1 ÷ (1/4) =</code> <b>4 giờ</b>!'
  ];

  REG.g6_work_pipes = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-119-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🚰 Thời gian mở 2 vòi t: <b id="g6-119-1-lbl" class="readout-mono">0.0 giờ</b></span>
          <input type="range" id="g6-119-1-sl" min="0" max="4" step="0.5" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-119-1-info"></div>
      </div>
    `;
    let st = 0, t = 0;
    const svg = el.querySelector('#g6-119-1-svg');
    const sl = el.querySelector('#g6-119-1-sl');

    function render() {
      const units = Math.min(12, t * 3);
      const tankX = 56, tankY = 76, tankW = 156, tankH = 156;
      const waterH = (units / 12) * tankH;
      const waterY = tankY + tankH - waterH;

      let ticks = '';
      for (let k = 1; k < 12; k++) {
        const ty = tankY + tankH - (k / 12) * tankH;
        ticks += `<line x1="${tankX}" y1="${ty.toFixed(1)}" x2="${tankX + (k % 3 === 0 ? 156 : 16)}" y2="${ty.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${k % 3 === 0 ? '4,3' : 'none'}"/>`;
      }

      const lines = st === 0 ? [
        { text: 'Vòi A riêng: 6 giờ đầy bể', color: '#0ea5e9' },
        { text: 'Vòi B riêng: 12 giờ đầy bể', color: '#d97706' },
        { text: 'Chia bể: BCNN(6,12) = 12 phần', color: 'var(--fg)' },
        { text: 'Mở cả 2 vòi cùng lúc lúc cạn', color: '#7c3aed' },
        { text: 'Kéo thanh trượt thời gian t', color: 'var(--muted)' }
      ] : [
        { text: '1 giờ Vòi A: 1/6 = 2/12 bể', color: '#0ea5e9' },
        { text: '1 giờ Vòi B: 1/12 bể', color: '#d97706' },
        { text: st >= 2 ? 'Gộp 1 giờ: 2/12 + 1/12 = 1/4' : 'Cộng năng suất 2 vòi mỗi giờ', color: '#7c3aed' },
        { text: `Tại t = ${t.toFixed(1)}h: đạt ${units.toFixed(1)}/12 bể`, color: 'var(--fg)' },
        { text: units >= 12 ? 'Bể đầy 100% (12/12 phần)!' : `Còn thiếu ${(12 - units).toFixed(1)}/12 phần`, color: units >= 12 ? '#10b981' : 'var(--muted)' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Mô Phỏng Hai Vòi Nước Cùng Chảy (12 Phần Thể Tích)</text>
        <text x="76" y="52" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Vòi A (6h)</text>
        <text x="192" y="52" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Vòi B (12h)</text>
        <path d="M 52 58 L 84 58 L 84 74" fill="none" stroke="#0ea5e9" stroke-width="5" stroke-linecap="round"/>
        <path d="M 216 58 L 184 58 L 184 74" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
        ${t > 0 && units < 12 ? `<line x1="84" y1="74" x2="84" y2="${waterY.toFixed(1)}" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="4,3"/><line x1="184" y1="74" x2="184" y2="${waterY.toFixed(1)}" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4,3"/>` : ''}
        <rect x="${tankX}" y="${tankY}" width="${tankW}" height="${tankH}" rx="6" fill="var(--card)" stroke="var(--border-bright)" stroke-width="2"/>
        ${waterH > 0 ? `<rect x="${tankX + 1}" y="${waterY.toFixed(1)}" width="${tankW - 2}" height="${waterH.toFixed(1)}" rx="4" fill="rgba(14,165,233,0.26)"/>` : ''}
        ${ticks}
        <text x="134" y="158" text-anchor="middle" font-size="12.2" font-weight="900" fill="var(--fg)">${units.toFixed(1)} / 12 bể</text>
        <text x="134" y="253" text-anchor="middle" font-size="10.2" font-weight="800" fill="${units >= 12 ? '#10b981' : '#7c3aed'}">t = ${t.toFixed(1)}h (${Math.round((units / 12) * 100)}% bể)</text>
        ${rightPanel('CỘNG NĂNG SUẤT 1 GIỜ', '#0ea5e9', lines, st === 0 ? 'Bẫy sai: lấy (6 + 12)/2 = 9h!' : 'Thời gian = 1 ÷ Năng suất gộp', st >= 4 ? 'Đáp số: 4 giờ đầy bể' : (st === 0 ? 'Tính phần bể sau 1 giờ' : 'Gộp: 3/12 = 1/4 bể/giờ'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-119-1-lbl').textContent = `${t.toFixed(1)} giờ (${units.toFixed(1)}/12 bể)`;
      el.querySelector('#g6-119-1-info').innerHTML = st === 0
        ? 'Cảnh báo bẫy thường gặp: hai vòi cùng chảy phải <b>nhanh hơn 6 giờ</b>! Hãy quy về phần bể mỗi vòi chảy trong <code>1 giờ</code>.'
        : `Mỗi giờ: Vòi A <code>2/12</code> + Vòi B <code>1/12</code> = <code>3/12 = 1/4</code> bể • Tại <code>t = ${t.toFixed(1)}h</code> đạt <b>${units.toFixed(1)}/12</b> bể${st >= 4 ? ' ⇒ Đầy bể sau đúng <b>4 giờ</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      t = +sl.value;
      if (st === 0 && t > 0) st = 2;
      if (t === 4) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      t = [0, 1, 2, 3, 4][s] || 0;
      sl.value = String(t);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // 119-2: Chung 12 ngày; làm chung 8 ngày + Đội II làm riêng 10 ngày -> Đội II riêng từ đầu = 30 ngày
  regVar('119-2', 'Hai Đội Sửa Đường Giữa Chừng Nghỉ (8 Ngày Chung + 10 Ngày Riêng → 30 Ngày)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai đội cùng sửa đường thì xong trong <code>12 ngày</code>. Thực tế hai đội làm chung <code>8 ngày</code> rồi Đội I nghỉ, Đội II làm tiếp <code>10 ngày</code> mới xong.',
    '👣 <b>Bước 1/4:</b> Năng suất chung của hai đội là <code>1/12</code> công việc/ngày ⇒ Sau <code>8 ngày</code> làm chung, hai đội đã hoàn thành <code>8 × (1/12) = 2/3</code> đoạn đường.',
    '🔎 <b>Bước 2/4:</b> Phần đoạn đường còn lại chưa sửa khi Đội I nghỉ là <code>1 − 2/3 = 1/3</code> công việc.',
    '📐 <b>Bước 3/4:</b> Đội II làm một mình trong <code>10 ngày</code> mới xong <code>1/3</code> công việc đó ⇒ Năng suất riêng của Đội II là <code>(1/3) ÷ 10 = 1/30</code> công việc/ngày.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nếu Đội II làm một mình ngay từ đầu thì mất <code>1 ÷ (1/30) =</code> <b>30 ngày</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-119-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🛣️ Tiến độ ngày thực tế: <b id="g6-119-2-lbl" class="readout-mono">Ngày 0 / 18</b></span>
          <input type="range" id="g6-119-2-sl" min="0" max="18" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-119-2-info"></div>
      </div>
    `;
    let st = 0, day = 0;
    const svg = el.querySelector('#g6-119-2-svg');
    const sl = el.querySelector('#g6-119-2-sl');

    function render() {
      const barX = 24, barW = 228;
      const wJoint = Math.min(8, day) / 12 * barW;
      const wSolo = day > 8 ? ((day - 8) / 30) * barW : 0;
      const xSplit = barX + (2 / 3) * barW;

      const lines = st === 0 ? [
        { text: 'Kế hoạch I + II: 12 ngày', color: '#0ea5e9' },
        { text: 'Chặng 1: làm chung 8 ngày', color: '#0ea5e9' },
        { text: 'Chặng 2: II làm riêng 10 ngày', color: '#d97706' },
        { text: 'Tổng thực tế: 8 + 10 = 18 ngày', color: 'var(--fg)' },
        { text: 'Hỏi Đội II riêng mất bao lâu?', color: '#7c3aed' }
      ] : [
        { text: '8 ngày chung: 8/12 = 2/3 đường', color: '#0ea5e9' },
        { text: st >= 2 ? 'Phần còn lại: 1 − 2/3 = 1/3' : 'Tính phần việc sau ngày thứ 8', color: '#7c3aed' },
        { text: st >= 3 ? 'Đội II làm 1/3 đường: 10 ngày' : 'Đội II riêng gánh phần còn lại', color: '#d97706' },
        { text: st >= 3 ? 'Năng suất II: (1/3)÷10 = 1/30' : `Ngày ${day}: đạt ${Math.round(((wJoint + wSolo) / barW) * 100)}%`, color: 'var(--fg)' },
        { text: st >= 4 ? 'Cả đường: 3 × 10 = 30 ngày!' : 'Mỗi 1/3 đường cần 10 ngày', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Tách Hai Chặng Sửa Đường: 8 Ngày Chung &amp; 10 Ngày Riêng</text>
        <text x="138" y="54" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Chuẩn I + II: 12 ngày (3 phần)</text>
        <rect x="${barX}" y="66" width="${barW}" height="32" rx="6" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.6"/>
        <line x1="${barX + 76}" y1="66" x2="${barX + 76}" y2="98" stroke="var(--border-bright)" stroke-dasharray="4,3"/>
        <line x1="${barX + 152}" y1="66" x2="${barX + 152}" y2="98" stroke="var(--border-bright)" stroke-dasharray="4,3"/>
        <text x="${barX + 38}" y="86" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--muted)">4d (1/3)</text>
        <text x="${barX + 114}" y="86" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--muted)">4d (1/3)</text>
        <text x="${barX + 190}" y="86" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--muted)">4d (1/3)</text>

        <text x="138" y="132" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">Thực tế: 8d chung + 10d riêng</text>
        <rect x="${barX}" y="144" width="${barW}" height="40" rx="6" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.8"/>
        ${wJoint > 0 ? `<rect x="${barX}" y="144" width="${wJoint.toFixed(1)}" height="40" rx="5" fill="rgba(14,165,233,0.25)" stroke="#0ea5e9" stroke-width="1.6"/>` : ''}
        ${wSolo > 0 ? `<rect x="${xSplit.toFixed(1)}" y="144" width="${wSolo.toFixed(1)}" height="40" rx="5" fill="rgba(217,119,6,0.26)" stroke="#d97706" stroke-width="1.6"/>` : ''}
        <line x1="${xSplit.toFixed(1)}" y1="140" x2="${xSplit.toFixed(1)}" y2="188" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4,2"/>
        <text x="${barX + 76}" y="168" text-anchor="middle" font-size="10" font-weight="900" fill="#0ea5e9">I+II (8d)</text>
        <text x="${barX + 190}" y="168" text-anchor="middle" font-size="10" font-weight="900" fill="#d97706">II (10d)</text>
        <text x="138" y="218" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">${st >= 3 ? '1/3 đường = 10 ngày Đội II' : 'Đối chiếu 8 ngày với 12 ngày'}</text>
        <text x="138" y="244" text-anchor="middle" font-size="10.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#7c3aed'}">${st >= 4 ? 'Cả đường = 10 × 3 = 30 ngày!' : `Tiến độ: Ngày ${day} / 18`}</text>
        ${rightPanel('TÁCH CHẶNG CÔNG VIỆC', '#d97706', lines, st === 0 ? 'Kéo thanh trượt từ 0 tới 18' : 'Đội I riêng: 1/(1/12−1/30) = 20d', st >= 4 ? 'Đáp số: 30 ngày' : (st === 0 ? 'Tính phần việc 8 ngày' : '1/3 việc = 10 ngày II'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-119-2-lbl').textContent = `Ngày ${day} / 18 (${day <= 8 ? 'Hai đội làm chung' : 'Đội II làm một mình'})`;
      el.querySelector('#g6-119-2-info').innerHTML = st === 0
        ? 'Chia đoạn đường làm 3 phần bằng nhau: làm chung 12 ngày xong cả 3 phần ⇒ cứ <code>4 ngày</code> chung xong <code>1/3</code> đường!'
        : `8 ngày chung giải quyết <code>2/3</code> đường; <code>1/3</code> đường cuối Đội II làm riêng mất <code>10 ngày</code>${st >= 4 ? ' ⇒ Làm cả <code>3/3</code> đường một mình mất <b>30 ngày</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      day = +sl.value;
      if (st === 0 && day > 0) st = day <= 8 ? 1 : 3;
      if (day === 18) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      day = [0, 8, 8, 18, 18][s] || 0;
      sl.value = String(day);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 119-3: Vòi cấp A (4h), cấp B (6h), xả C (12h) -> 3 giờ đầy
  regVar('119-3', 'Hai Vòi Cấp & Một Vòi Xả Đáy (1/4 + 1/6 − 1/12 = 1/3 → 3 Giờ)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bể cạn có <b>vòi cấp A</b> (<code>4h</code> đầy), <b>vòi cấp B</b> (<code>6h</code> đầy) và <b>vòi xả đáy C</b> (<code>12h</code> cạn bể đầy). Mở đồng thời cả 3 vòi.',
    '👣 <b>Bước 1/4:</b> Quy đồng theo <code>BCNN(4, 6, 12) = 12</code> phần bể: mỗi giờ Vòi A bơm vào <code>+3/12</code> bể, Vòi B bơm vào <code>+2/12</code> bể.',
    '🔎 <b>Bước 2/4:</b> Cùng mỗi giờ đó, vòi xả đáy C tháo bớt ra <code>−1/12</code> bể nước.',
    '📐 <b>Bước 3/4:</b> Năng suất tích nước <b>ròng</b> mỗi giờ = <code>1/4 + 1/6 − 1/12 = (3 + 2 − 1)/12 = 4/12 = 1/3</code> bể/giờ!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mở cả 3 vòi từ lúc bể cạn thì bể đầy sau <code>1 ÷ (1/3) =</code> <b>3 giờ</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-119-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⏱️ Thời gian mở cả 3 vòi t: <b id="g6-119-3-lbl" class="readout-mono">0.0 giờ</b></span>
          <input type="range" id="g6-119-3-sl" min="0" max="3" step="0.5" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-119-3-info"></div>
      </div>
    `;
    let st = 0, t = 0;
    const svg = el.querySelector('#g6-119-3-svg');
    const sl = el.querySelector('#g6-119-3-sl');

    function render() {
      const units = Math.min(12, t * 4);
      const tankX = 52, tankY = 74, tankW = 148, tankH = 148;
      const waterH = (units / 12) * tankH;
      const waterY = tankY + tankH - waterH;

      let gridLines = '';
      for (let k = 1; k < 12; k++) {
        const y = tankY + tankH - (k / 12) * tankH;
        gridLines += `<line x1="${tankX}" y1="${y.toFixed(1)}" x2="${tankX + (k % 4 === 0 ? tankW : 14)}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${k % 4 === 0 ? '4,3' : 'none'}"/>`;
      }

      const lines = st === 0 ? [
        { text: 'Vòi cấp A: +1 bể / 4 giờ', color: '#0ea5e9' },
        { text: 'Vòi cấp B: +1 bể / 6 giờ', color: '#10b981' },
        { text: 'Vòi xả C: −1 bể / 12 giờ', color: '#e11d48' },
        { text: 'Mở đồng thời A, B, C lúc cạn', color: 'var(--fg)' },
        { text: 'Tìm thời gian thực tế đầy bể', color: '#7c3aed' }
      ] : [
        { text: '1 giờ A cấp: +3/12 bể', color: '#0ea5e9' },
        { text: '1 giờ B cấp: +2/12 bể', color: '#10b981' },
        { text: st >= 2 ? '1 giờ C xả đáy: −1/12 bể' : 'Tính phần nước xả qua vòi C', color: '#e11d48' },
        { text: st >= 3 ? 'Ròng: (3+2−1)/12 = 1/3 bể/h' : 'Lưu lượng ròng = Cấp − Xả', color: '#7c3aed' },
        { text: `Tại t = ${t.toFixed(1)}h: đạt ${units.toFixed(1)}/12 bể`, color: units >= 12 ? '#10b981' : 'var(--fg)' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Cân Bằng Lưu Lượng Bể Nước: 2 Vòi Bơm Vào &amp; 1 Vòi Xả</text>
        <text x="72" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">A (+3/12)</text>
        <text x="180" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#10b981">B (+2/12)</text>
        <path d="M 52 56 L 78 56 L 78 72" fill="none" stroke="#0ea5e9" stroke-width="5" stroke-linecap="round"/>
        <path d="M 200 56 L 174 56 L 174 72" fill="none" stroke="#10b981" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="${tankX}" y="${tankY}" width="${tankW}" height="${tankH}" rx="6" fill="var(--card)" stroke="var(--border-bright)" stroke-width="2"/>
        ${waterH > 0 ? `<rect x="${tankX + 1}" y="${waterY.toFixed(1)}" width="${tankW - 2}" height="${waterH.toFixed(1)}" rx="4" fill="rgba(14,165,233,0.26)"/>` : ''}
        ${gridLines}
        <path d="M 200 208 L 226 208 L 226 226" fill="none" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round"/>
        <text x="232" y="196" text-anchor="middle" font-size="9.6" font-weight="800" fill="#e11d48">Xả C</text>
        <text x="126" y="152" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">${units.toFixed(1)} / 12 bể</text>
        <text x="134" y="250" text-anchor="middle" font-size="10.1" font-weight="800" fill="${units >= 12 ? '#10b981' : '#7c3aed'}">${st === 0 ? 'Cấp mang dấu (+), xả dấu (−)' : `t=${t.toFixed(1)}h: +${(t * 5).toFixed(1)} − ${(t * 1).toFixed(1)} = ${units.toFixed(1)}/12`}</text>
        ${rightPanel('PHƯƠNG TRÌNH LƯU LƯỢNG', '#0ea5e9', lines, st === 0 ? 'Chia bể thành 12 phần bằng nhau' : 'Mỗi giờ tăng ròng 4/12 = 1/3 bể', st >= 4 ? 'Đáp số: 3 giờ đầy bể' : (st === 0 ? 'Gán dấu (+) cấp, (−) xả' : 'Ròng: 4/12 = 1/3 bể/giờ'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-119-3-lbl').textContent = `${t.toFixed(1)} giờ (${units.toFixed(1)}/12 bể)`;
      el.querySelector('#g6-119-3-info').innerHTML = st === 0
        ? 'Khi mở đồng thời cả vòi cấp lẫn vòi xả, lượng nước giữ lại mỗi giờ bằng <b>Tổng vòi cấp trừ vòi xả</b>.'
        : `Mỗi giờ: <code>+3/12 + 2/12 − 1/12 = +4/12 = 1/3</code> bể${st >= 4 ? ' ⇒ Sau <code>1 ÷ (1/3) =</code> <b>3 giờ</b> bể đầy hoàn toàn!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      t = +sl.value;
      if (st === 0 && t > 0) st = 3;
      if (t === 3) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      t = [0, 1, 1.5, 2, 3][s] || 0;
      sl.value = String(t);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 119-4: A+B = 6h, B+C = 4h, C+A = 3h -> A+B+C = 160 phút
  regVar('119-4', 'Hệ Đối Xứng Vòng Quanh 3 Máy In (A+B, B+C, C+A → 160 Phút)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> In một lô tài liệu theo từng cặp máy: <code>A + B</code> mất <code>6 giờ</code>, <code>B + C</code> mất <code>4 giờ</code>, <code>C + A</code> mất <code>3 giờ</code>. Hỏi cả 3 máy cùng in mất bao nhiêu <b>phút</b>?',
    '👣 <b>Bước 1/4:</b> Quy về năng suất <code>1 giờ</code> (lấy mẫu chung <code>12</code> phần lô): <code>A + B = 1/6 = 2/12</code>, <code>B + C = 1/4 = 3/12</code>, <code>C + A = 1/3 = 4/12</code>.',
    '🔎 <b>Bước 2/4:</b> Cộng cả 3 cặp lại, mỗi máy <code>A, B, C</code> đều được tính đúng <b>2 lần</b>: <code>2(A + B + C) = (2 + 3 + 4)/12 = 9/12 = 3/4</code> lô/giờ!',
    '📐 <b>Bước 3/4:</b> Chia đôi để được năng suất chung của đúng một bộ 3 máy: <code>A + B + C = (3/4) ÷ 2 = 3/8</code> lô/giờ ⇒ Thời gian là <code>8/3 giờ</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đổi từ giờ sang phút: <code>(8/3) × 60 = 8 × 20 =</code> <b>160 phút</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-119-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🖨️ Chế độ gộp tổ hợp máy: <b id="g6-119-4-lbl" class="readout-mono">3 cặp rời</b></span>
          <input type="range" id="g6-119-4-sl" min="0" max="4" value="0" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-119-4-info"></div>
      </div>
    `;
    let st = 0;
    const svg = el.querySelector('#g6-119-4-svg');
    const sl = el.querySelector('#g6-119-4-sl');

    function render() {
      const pairs = [
        { name: 'A + B (6h)', rate: '2/12 lô/h', w: 56, clr: '#0ea5e9', y: 60 },
        { name: 'B + C (4h)', rate: '3/12 lô/h', w: 84, clr: '#d97706', y: 104 },
        { name: 'C + A (3h)', rate: '4/12 lô/h', w: 112, clr: '#7c3aed', y: 148 }
      ];
      let bars = '';
      pairs.forEach(p => {
        bars += `
          <text x="22" y="${p.y + 16}" font-size="10.2" font-weight="800" fill="${p.clr}">${p.name}</text>
          <rect x="96" y="${p.y}" width="156" height="24" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <rect x="96" y="${p.y}" width="${st >= 1 ? p.w : 32}" height="24" rx="5" fill="var(--card-alt)" stroke="${p.clr}" stroke-width="1.8"/>
          <text x="174" y="${p.y + 16}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">${st >= 1 ? p.rate : '?'}</text>
        `;
      });

      const lines = st === 0 ? [
        { text: 'Cặp A + B: 6 giờ xong lô', color: '#0ea5e9' },
        { text: 'Cặp B + C: 4 giờ xong lô', color: '#d97706' },
        { text: 'Cặp C + A: 3 giờ xong lô', color: '#7c3aed' },
        { text: 'Chú ý đơn vị hỏi: SỐ PHÚT!', color: '#e11d48' },
        { text: 'Dùng tính đối xứng vòng quanh', color: 'var(--muted)' }
      ] : [
        { text: 'A+B=2/12, B+C=3/12, C+A=4/12', color: 'var(--fg)', size: 10 },
        { text: st >= 2 ? 'Cộng 3 vế: 2(A+B+C) = 3/4' : 'Cộng cả 3 cặp năng suất lại', color: '#0ea5e9' },
        { text: st >= 3 ? 'Chia đôi: A+B+C = 3/8 lô/giờ' : 'Mỗi máy A, B, C xuất hiện 2 lần', color: '#7c3aed' },
        { text: st >= 3 ? 'Thời gian: 1 ÷ (3/8) = 8/3 giờ' : 'Chia 2 để ra tổng của 3 máy', color: '#d97706' },
        { text: st >= 4 ? 'Đổi phút: (8/3) × 60 = 160 phút' : 'Nhân 60 đổi từ giờ ra phút', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Đối Xứng Vòng Quanh 3 Máy In: 2(A + B + C) → Chia Đôi</text>
        ${bars}
        <rect x="22" y="192" width="232" height="58" rx="8" fill="var(--card)" stroke="${st >= 3 ? '#10b981' : 'var(--border-bright)'}" stroke-width="1.8"/>
        <text x="138" y="213" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0ea5e9">${st >= 2 ? '2(A+B+C) = 9/12 = 3/4 lô/h' : 'Gộp: (A+B) + (B+C) + (C+A)'}</text>
        <text x="138" y="237" text-anchor="middle" font-size="10.5" font-weight="900" fill="${st >= 4 ? '#10b981' : '#d97706'}">${st >= 4 ? 'A+B+C = 3/8 → 160 phút' : (st >= 3 ? 'A+B+C = 3/8 → 8/3 giờ' : 'Mỗi máy được đếm đúng 2 lần')}</text>
        ${rightPanel('THỦ THUẬT CỘNG ĐỐI XỨNG', '#7c3aed', lines, st === 0 ? 'Không cần tìm lẻ từng máy!' : 'Lẻ: A=1/24, B=3/24, C=5/24', st >= 4 ? 'Đáp số: 160 phút' : (st === 0 ? 'Quy về năng suất 1 giờ' : 'A + B + C = 3/8 lô/h'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      const sNames = ['Đề bài 3 cặp', 'Quy đồng mẫu 12', 'Cộng gộp 2(A+B+C)', 'Chia đôi ra 8/3 giờ', 'Đổi sang 160 phút'];
      el.querySelector('#g6-119-4-lbl').textContent = sNames[st];
      el.querySelector('#g6-119-4-info').innerHTML = st === 0
        ? 'Bài toán đối xứng kinh điển: cộng thẳng <code>(A+B) + (B+C) + (C+A)</code> giúp xuất hiện ngay <code>2 × (A+B+C)</code>!'
        : `<code>2(A+B+C) = 1/6 + 1/4 + 1/3 = 3/4</code> ⇒ <code>A+B+C = 3/8</code> lô/giờ ⇒ mất <code>8/3</code> giờ${st >= 4 ? ' = <b>160 phút</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      st = +sl.value;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sl.value = String(s);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // ARCHETYPE 120: CHUYỂN ĐỘNG VÒNG TRÒN KHÉP KÍN & HAI KIM ĐỒNG HỒ
  // ==========================================================================
  ECAP.g6_clock_circle_chase = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét mặt đồng hồ chuẩn chia <code>12</code> khoảng giờ (mỗi khoảng <code>360° ÷ 12 = 30°</code>). Ta khảo sát góc tạo bởi hai kim đúng lúc <b>3 giờ 20 phút</b>.',
    '👣 <b>Bước 1/4:</b> Lấy mốc <code>12 giờ</code> làm <code>0°</code>: lúc <code>3:00</code> đúng, kim giờ chỉ số <code>3</code> ứng với góc xuất phát <code>3 × 30° = 90°</code>.',
    '🔎 <b>Bước 2/4:</b> Mỗi phút kim phút quay <code>360° ÷ 60 = 6°</code> ⇒ Lúc <code>20 phút</code>, kim phút chỉ đúng số <code>4</code> tại góc <code>20 × 6° = 120°</code>.',
    '📐 <b>Bước 3/4:</b> Đừng quên kim giờ cũng trôi! Mỗi phút kim giờ quay <code>30° ÷ 60 = 0.5°</code> ⇒ Trong <code>20 phút</code> kim giờ tiến thêm <code>20 × 0.5° = 10°</code> tới góc <code>90° + 10° = 100°</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Góc nhỏ hơn giữa hai kim lúc <code>3:20</code> là <code>|120° − 100°| =</code> <b>20°</b> (nhiều bạn quên độ trôi của kim giờ nên nhầm là 30°)!'
  ];

  REG.g6_clock_circle_chase = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-120-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🕒 Phút sau mốc 3 giờ: <b id="g6-120-1-lbl" class="readout-mono">3:00</b></span>
          <input type="range" id="g6-120-1-sl" min="0" max="60" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-120-1-info"></div>
      </div>
    `;
    let st = 0, min = 0;
    const svg = el.querySelector('#g6-120-1-svg');
    const sl = el.querySelector('#g6-120-1-sl');

    function render() {
      const cx = 136, cy = 148, r = 86;
      const mDeg = min * 6;
      const hDeg = 90 + min * 0.5;
      const rawDiff = Math.abs(mDeg - hDeg);
      const smallAng = Math.min(rawDiff, 360 - rawDiff);

      let ticks = '';
      for (let h = 0; h < 12; h++) {
        const [x1, y1] = polar(cx, cy, r - 6, h * 30);
        const [x2, y2] = polar(cx, cy, r, h * 30);
        ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-bright)" stroke-width="${h % 3 === 0 ? 2.2 : 1.3}"/>`;
      }

      const lo = Math.min(hDeg, mDeg), hi = Math.max(hDeg, mDeg);
      const wedge = (hi - lo <= 180)
        ? sectorPath(cx, cy, 52, lo, hi)
        : sectorPath(cx, cy, 52, hi, lo + 360);

      const [hx, hy] = polar(cx, cy, 54, hDeg);
      const [mx, my] = polar(cx, cy, 74, mDeg);

      const lines = st === 0 ? [
        { text: 'Mặt đồng hồ = 360° (12 số)', color: 'var(--fg)' },
        { text: 'Mỗi khoảng giờ = 30°', color: '#d97706' },
        { text: 'Thời điểm xét: 3 giờ 20 phút', color: '#0ea5e9' },
        { text: 'Cả hai kim đều quay đều!', color: '#7c3aed' },
        { text: 'Kéo thanh trượt phút 0..20', color: 'var(--muted)' }
      ] : [
        { text: 'Mốc 3:00 → kim giờ ở 90°', color: '#d97706' },
        { text: st >= 2 ? `Kim phút: ${min} × 6° = ${mDeg.toFixed(1)}°` : 'Vận tốc kim phút = 6°/phút', color: '#0ea5e9' },
        { text: st >= 3 ? `Giờ trôi: ${min} × 0.5° = ${(min * 0.5).toFixed(1)}°` : 'Vận tốc kim giờ = 0.5°/phút', color: '#7c3aed' },
        { text: st >= 3 ? `Góc kim giờ: 90° + ${(min * 0.5).toFixed(1)}° = ${hDeg.toFixed(1)}°` : 'Cộng góc trôi vào mốc 90°', color: 'var(--fg)' },
        { text: st >= 3 ? `Hiệu góc: |${mDeg.toFixed(0)}° − ${hDeg.toFixed(1)}°| = ${smallAng.toFixed(1)}°` : 'Lấy hiệu góc giữa hai kim', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Góc Giữa Hai Kim Đồng Hồ: Vận Tốc 6°/Phút &amp; 0.5°/Phút</text>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--card)" stroke="var(--border-bright)" stroke-width="2.2"/>
        ${st >= 1 && smallAng > 0.2 ? `<path d="${wedge}" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.4"/>` : ''}
        ${ticks}
        <text x="${cx}" y="${cy - 67}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">12</text>
        <text x="${cx + 70}" y="${cy + 4}" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">3</text>
        <text x="${cx + 59}" y="${cy + 39}" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0ea5e9">4</text>
        <text x="${cx}" y="${cy + 75}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">6</text>
        <text x="${cx - 70}" y="${cy + 4}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">9</text>
        <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#0ea5e9" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--fg)"/>
        <text x="${cx}" y="255" text-anchor="middle" font-size="10.2" font-weight="800" fill="${st >= 4 && min === 20 ? '#10b981' : 'var(--fg)'}">${st === 0 ? '3:00 (xuất phát)' : `3:${String(min).padStart(2, '0')} → Góc = ${smallAng.toFixed(1)}°`}</text>
        ${rightPanel('TỌA ĐỘ GÓC TỪ MỐC 12 GIỜ', '#0ea5e9', lines, st === 0 ? 'Bẫy: quên kim giờ cũng quay!' : 'Công thức: |30H − 5.5M|', st >= 4 ? 'Đáp số: 20°' : (st === 0 ? 'Đặt mốc 12 giờ = 0°' : `3:${String(min).padStart(2, '0')} → ${smallAng.toFixed(1)}°`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-120-1-lbl').textContent = `3:${String(min).padStart(2, '0')}`;
      el.querySelector('#g6-120-1-info').innerHTML = st === 0
        ? 'Hãy kéo thanh trượt phút tới <code>20</code> để xem kim giờ rời khỏi vạch số 3 như thế nào khi kim phút tiến tới số 4!'
        : `Lúc <code>3:${String(min).padStart(2, '0')}</code>: Kim phút = <code>${mDeg.toFixed(1)}°</code>, Kim giờ = <code>${hDeg.toFixed(1)}°</code> ⇒ Góc nhỏ = <b>${smallAng.toFixed(1)}°</b>${st >= 4 && min === 20 ? ' (Chuẩn xác <b>20°</b>!)' : '.'}`;
    }

    sl.addEventListener('input', () => {
      min = +sl.value;
      if (st === 0 && min > 0) st = 3;
      if (min === 20 && st >= 3) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      min = [0, 0, 20, 20, 20][s] || 0;
      sl.value = String(min);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // 120-2: Lúc 4h cách 120°, sau bao nhiêu phút kim phút đuổi kịp kim giờ -> 240/11
  regVar('120-2', 'Kim Phút Đuổi Kịp Kim Giờ Từ Mốc 4:00 (120° ÷ 5.5° = 240/11 Phút)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đúng lúc <code>4:00</code>, kim phút ở mốc <code>0°</code> (số 12) còn kim giờ đi trước một góc <code>4 × 30° = 120°</code> (số 4).',
    '👣 <b>Bước 1/4:</b> Hai kim chuyển động cùng chiều trên vòng tròn: kim phút chạy <code>6°/phút</code>, kim giờ chạy <code>0.5°/phút</code>.',
    '🔎 <b>Bước 2/4:</b> Hiệu vận tốc góc (tốc độ thu hẹp khoảng cách mỗi phút) là <code>Δω = 6° − 0.5° = 5.5° = 11/2</code> (độ/phút).',
    '📐 <b>Bước 3/4:</b> Để đuổi kịp trùng khít lần đầu, kim phút phải san lấp đúng góc dẫn trước <code>120°</code>: <code>t = 120 ÷ (11/2)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hai kim trùng khít sau đúng <code>120 × 2 / 11 =</code> <b>240/11 phút</b> (tức <code>21</code> phút <code>9/11</code> ≈ <code>21.82</code> phút)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-120-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⏱️ Thời gian rượt đuổi t: <b id="g6-120-2-lbl" class="readout-mono">0.00 phút</b></span>
          <input type="range" id="g6-120-2-sl" min="0" max="240" value="0" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-120-2-info"></div>
      </div>
    `;
    let st = 0, u = 0;
    const svg = el.querySelector('#g6-120-2-svg');
    const sl = el.querySelector('#g6-120-2-sl');

    function render() {
      const t = u / 11;
      const cx = 136, cy = 148, r = 86;
      const mDeg = t * 6;
      const hDeg = 120 + t * 0.5;
      const gap = Math.max(0, hDeg - mDeg);

      let ticks = '';
      for (let h = 0; h < 12; h++) {
        const [x1, y1] = polar(cx, cy, r - 6, h * 30);
        const [x2, y2] = polar(cx, cy, r, h * 30);
        ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-bright)" stroke-width="${h % 3 === 0 ? 2.2 : 1.3}"/>`;
      }
      const [hx, hy] = polar(cx, cy, 56, hDeg);
      const [mx, my] = polar(cx, cy, 75, mDeg);

      const lines = st === 0 ? [
        { text: 'Xuất phát: đúng 4 giờ 00', color: 'var(--fg)' },
        { text: 'Góc cách ban đầu: 120°', color: '#d97706' },
        { text: 'Kim phút rượt theo kim giờ', color: '#0ea5e9' },
        { text: 'Tới số 4 thì kim giờ đã nhích!', color: '#e11d48' },
        { text: 'Tìm phân số t = a/b phút', color: '#7c3aed' }
      ] : [
        { text: 'Phút: 6°/p • Giờ: 0.5°/p', color: '#0ea5e9' },
        { text: st >= 2 ? 'Hiệu vận tốc: 6 − 0.5 = 11/2' : 'Tính hiệu vận tốc góc Δω', color: '#7c3aed' },
        { text: `t = ${u}/11 p → còn ${gap.toFixed(1)}°`, color: 'var(--fg)' },
        { text: st >= 3 ? 'Thời gian: 120 ÷ (11/2) phút' : 'Lấy góc đầu chia hiệu vận tốc', color: '#d97706' },
        { text: u === 240 ? 'Trùng khít tại 240/11 phút!' : 'Kéo thanh trượt tới 240/11', color: u === 240 ? '#10b981' : 'var(--muted)' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Đuổi Kịp Vòng Tròn: Hai Kim Trùng Khít Sau 4 Giờ</text>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--card)" stroke="var(--border-bright)" stroke-width="2.2"/>
        ${gap > 0.3 ? `<path d="${sectorPath(cx, cy, 52, mDeg, hDeg)}" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="1.3"/>` : ''}
        ${ticks}
        <text x="${cx}" y="${cy - 67}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">12</text>
        <text x="${cx + 70}" y="${cy + 4}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">3</text>
        <text x="${cx + 59}" y="${cy + 39}" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">4</text>
        <text x="${cx}" y="${cy + 75}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">6</text>
        <text x="${cx - 70}" y="${cy + 4}" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--muted)">9</text>
        <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#d97706" stroke-width="4.4" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${u === 240 ? '#10b981' : '#0ea5e9'}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--fg)"/>
        <text x="${cx}" y="255" text-anchor="middle" font-size="10.1" font-weight="800" fill="${u === 240 && st >= 4 ? '#10b981' : 'var(--fg)'}">t = ${u}/11 p • Còn ${gap.toFixed(1)}°</text>
        ${rightPanel('ĐUỔI KỊP CÙNG CHIỀU', '#d97706', lines, st === 0 ? 'Bẫy: 20 phút chưa đuổi kịp!' : '120 ÷ (11/2) = 240/11 phút', st >= 4 ? 'Đáp số: 240/11' : (st === 0 ? 'Góc dẫn trước = 120°' : `Đang ở t = ${u}/11 p`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-120-2-lbl').textContent = `${u}/11 phút (${t.toFixed(2)}p)`;
      el.querySelector('#g6-120-2-info').innerHTML = st === 0
        ? 'Lúc <code>4:20</code> kim phút mới chạy tới số 4, trong khi kim giờ đã trôi thêm <code>10°</code> nữa — cuộc rượt đuổi vẫn tiếp diễn!'
        : `Hiệu vận tốc <code>11/2</code> độ/phút • Tại <code>t = ${u}/11</code> phút, góc lệch còn <b>${gap.toFixed(1)}°</b>${u === 240 ? ' ⇒ Trùng khít tại <b>240/11 phút</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      u = +sl.value;
      if (st === 0 && u > 0) st = 2;
      if (u === 240) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      u = [0, 66, 154, 220, 240][s] || 0;
      sl.value = String(u);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 120-3: Trong 24 giờ (00:00 -> 24:00), hai kim vuông góc 90° bao nhiêu lần -> 44 lần
  regVar('120-3', 'Đếm Số Lần Hai Kim Vuông Góc Trong 24 Giờ (22 Vòng Tương Đối × 2 = 44 Lần)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Từ <code>00:00</code> đến <code>24:00</code> (trọn một ngày đêm <code>24 giờ</code>), hai kim đồng hồ tạo với nhau góc vuông <code>90°</code> tất cả bao nhiêu lần?',
    '👣 <b>Bước 1/4:</b> Trong <code>24 giờ</code>, kim phút quay trọn <code>24 vòng</code> quanh mặt số, trong khi kim giờ quay cùng chiều được đúng <code>2 vòng</code>.',
    '🔎 <b>Bước 2/4:</b> Đứng trên hệ quy chiếu gắn với kim giờ, kim phút chỉ quay vượt qua kim giờ đúng <code>24 − 2 = 22</code> <b>vòng tương đối</b>!',
    '📐 <b>Bước 3/4:</b> Trong mỗi vòng tương đối <code>360°</code>, góc lệch từ <code>0° → 360°</code> đi qua trạng thái vuông góc đúng <b>2 lần</b> (tại góc lệch <code>90°</code> và <code>270°</code>), và hai mốc đầu-cuối <code>00:00, 24:00</code> đều là <code>0°</code> nên không trùng biên.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng số lần vuông góc trong 24 giờ là <code>22 × 2 =</code> <b>44 lần</b> (nhiều bạn lấy <code>24 × 2 = 48</code> là sai vì trùng ở các mốc 3h, 9h, 15h, 21h)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-120-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌗 Duyệt 22 vòng tương đối trong 24h: <b id="g6-120-3-lbl" class="readout-mono">0 / 22 vòng</b></span>
          <input type="range" id="g6-120-3-sl" min="0" max="22" value="0" style="width:130px">
        </div>
        <div class="readout-box readout-mono" id="g6-120-3-info"></div>
      </div>
    `;
    let st = 0, laps = 0;
    const svg = el.querySelector('#g6-120-3-svg');
    const sl = el.querySelector('#g6-120-3-sl');

    function render() {
      let badges = '';
      for (let i = 0; i < 22; i++) {
        const row = Math.floor(i / 11);
        const col = i % 11;
        const x = 22 + col * 21;
        const y = 92 + row * 68;
        const active = i < laps;
        badges += `
          <rect x="${x}" y="${y}" width="17" height="38" rx="4" fill="${active ? 'rgba(16,185,129,0.20)' : 'var(--card)'}" stroke="${active ? '#10b981' : 'var(--border)'}" stroke-width="1.3"/>
          <circle cx="${x + 8.5}" cy="${y + 11}" r="3.8" fill="${active ? '#0ea5e9' : 'var(--border-bright)'}"/>
          <circle cx="${x + 8.5}" cy="${y + 27}" r="3.8" fill="${active ? '#d97706' : 'var(--border-bright)'}"/>
        `;
      }

      const cnt = laps * 2;
      const lines = st === 0 ? [
        { text: 'Khảo sát trọn 24 giờ', color: 'var(--fg)' },
        { text: 'Bẫy sai: 24 × 2 = 48 lần?', color: '#e11d48' },
        { text: 'Kim giờ quay làm hụt 2 vòng!', color: '#d97706' },
        { text: 'Xét số vòng vượt tương đối', color: '#0ea5e9' },
        { text: 'Đếm số lần góc lệch = 90°', color: '#7c3aed' }
      ] : [
        { text: '24h: Phút 24 vòng, Giờ 2 vòng', color: '#0ea5e9' },
        { text: st >= 2 ? 'Vòng tương đối: 24 − 2 = 22' : 'Lấy vòng phút trừ vòng giờ', color: '#7c3aed' },
        { text: st >= 3 ? 'Mỗi vòng: 2 lần (90° & 270°)' : 'Mỗi vòng vượt có 2 góc vuông', color: '#d97706' },
        { text: `Đã quét: ${laps}/22 vòng → ${cnt} lần`, color: 'var(--fg)' },
        { text: st >= 4 ? 'Tổng 24h: 22 × 2 = 44 lần!' : '12h đầu 22 + 12h sau 22', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">22 Vòng Tương Đối Trong 24 Giờ: Mỗi Vòng 2 Lần Vuông Góc</text>
        <text x="136" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">1 hộp = 1 vòng vượt (90° &amp; 270°)</text>
        <text x="136" y="80" text-anchor="middle" font-size="9.9" font-weight="800" fill="var(--muted)">00:00 → 12:00 (11 vòng = 22 lần)</text>
        ${badges}
        <text x="136" y="150" text-anchor="middle" font-size="9.9" font-weight="800" fill="var(--muted)">12:00 → 24:00 (11 vòng = 22 lần)</text>
        <text x="136" y="224" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">${st === 0 ? 'Kéo thanh trượt đếm 22 vòng' : `Đã đếm: ${cnt} lần vuông góc`}</text>
        <text x="136" y="248" text-anchor="middle" font-size="10.1" font-weight="800" fill="${st >= 4 ? '#10b981' : '#7c3aed'}">${st >= 4 ? '22 vòng × 2 = 44 lần!' : 'Biên 0h và 24h góc 0° (không trùng)'}</text>
        ${rightPanel('VẬN TỐC GÓC TƯƠNG ĐỐI', '#7c3aed', lines, st === 0 ? 'Mốc 3:00 và 9:00 dùng chung!' : 'Trùng nhau: 22 • Thẳng hàng: 22', st >= 4 ? 'Đáp số: 44 lần' : (st === 0 ? 'Tìm số vòng tương đối' : `${laps} vòng × 2 = ${cnt} lần`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-120-3-lbl').textContent = `${laps} / 22 vòng (${cnt} lần 90°)`;
      el.querySelector('#g6-120-3-info').innerHTML = st === 0
        ? 'Nếu đếm thủ công từng giờ dễ nhầm ở khung 2h–4h và 8h–10h. Đổi sang <b>số vòng tương đối</b> sẽ giải quyết trong một dòng!'
        : `Số vòng tương đối = <code>24 − 2 = 22</code> vòng; mỗi vòng có đúng <code>2</code> lần vuông góc (<code>90°</code> và <code>270°</code>)${st >= 4 ? ' ⇒ Tổng cộng <b>44 lần</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      laps = +sl.value;
      if (st === 0 && laps > 0) st = 2;
      if (laps === 22) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      laps = [0, 4, 11, 18, 22][s] || 0;
      sl.value = String(laps);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 120-4: Đường đua tròn 400 m, v1 = 6 m/s, v2 = 4 m/s cùng chiều -> vượt 1 vòng sau 200 giây
  regVar('120-4', 'Đua Cùng Chiều Vòng Tròn 400 m (6 m/s & 4 m/s → Vượt 1 Vòng Sau 200 Giây)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai vận động viên xuất phát cùng lúc tại vạch <code>A</code> chạy <b>cùng chiều</b> trên đường đua tròn dài <code>400 m</code> với vận tốc <code>6 m/s</code> và <code>4 m/s</code>.',
    '👣 <b>Bước 1/4:</b> Mỗi giây người chạy nhanh tạo ra khoảng cách dẫn trước thêm <code>Δv = 6 − 4 = 2 m/s</code> so với người chạy chậm.',
    '🔎 <b>Bước 2/4:</b> Sau <code>100 giây</code>, hiệu quãng đường là <code>100 × 2 = 200 m</code> (đúng nửa vòng sân — hai người ở vị trí xuyên tâm đối nhau).',
    '📐 <b>Bước 3/4:</b> Để người nhanh vượt hơn người chậm <b>đúng 1 vòng sân</b> lần đầu tiên, hiệu quãng đường phải đạt đúng chu vi <code>C = 400 m</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thời gian vượt 1 vòng đầu tiên là <code>400 ÷ (6 − 4) =</code> <b>200 giây</b> (khi đó người nhanh chạy 3 vòng = 1200 m, người chậm chạy 2 vòng = 800 m, gặp lại ngay tại A)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-120-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🏃 Thời gian chạy t: <b id="g6-120-4-lbl" class="readout-mono">0 giây</b></span>
          <input type="range" id="g6-120-4-sl" min="0" max="200" step="10" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-120-4-info"></div>
      </div>
    `;
    let st = 0, t = 0;
    const svg = el.querySelector('#g6-120-4-svg');
    const sl = el.querySelector('#g6-120-4-sl');

    function render() {
      const cx = 136, cy = 148, r = 78;
      const d1 = 6 * t, d2 = 4 * t, diff = d1 - d2;
      const deg1 = ((d1 % 400) / 400) * 360;
      const deg2 = ((d2 % 400) / 400) * 360;
      const [x1, y1] = polar(cx, cy, r + 6, deg1);
      const [x2, y2] = polar(cx, cy, r - 8, deg2);

      const lines = st === 0 ? [
        { text: 'Chu vi sân tròn: C = 400 m', color: 'var(--fg)' },
        { text: 'VĐV 1 (xanh lá): v₁ = 6 m/s', color: '#10b981' },
        { text: 'VĐV 2 (xanh lam): v₂ = 4 m/s', color: '#0ea5e9' },
        { text: 'Xuất phát cùng chiều từ A', color: '#d97706' },
        { text: 'Khi nào hơn đúng 1 vòng?', color: '#7c3aed' }
      ] : [
        { text: 'Hiệu vận tốc: 6 − 4 = 2 m/s', color: '#7c3aed' },
        { text: `VĐV 1: ${d1} m (${(d1 / 400).toFixed(2)} vòng)`, color: '#10b981' },
        { text: `VĐV 2: ${d2} m (${(d2 / 400).toFixed(2)} vòng)`, color: '#0ea5e9' },
        { text: `Hiệu ΔS = ${diff} / 400 m`, color: '#d97706' },
        { text: diff === 400 ? 'Đạt ΔS = 400 m (hơn 1 vòng)!' : 'Cần ΔS = 1 chu vi = 400 m', color: diff === 400 ? '#10b981' : 'var(--muted)' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Đua Cùng Chiều Đường Tròn 400 m: Vượt Hơn 1 Vòng</text>
        <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="none" stroke="var(--border)" stroke-dasharray="4,3"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--card)" stroke="var(--border-bright)" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="${r - 8}" fill="none" stroke="var(--border)" stroke-dasharray="4,3"/>
        <line x1="${cx}" y1="${cy - r - 12}" x2="${cx}" y2="${cy - r + 10}" stroke="#e11d48" stroke-width="2.5"/>
        <text x="${cx}" y="47" text-anchor="middle" font-size="10.2" font-weight="900" fill="#e11d48">Vạch A (0 m)</text>
        <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6.5" fill="#0ea5e9" stroke="var(--card)" stroke-width="1.5"/>
        <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="7.5" fill="#10b981" stroke="var(--card)" stroke-width="1.5"/>
        <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--fg)">Chu vi = 400 m</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="10.4" font-weight="900" fill="#d97706">ΔS = ${diff} m</text>
        <text x="${cx}" y="254" text-anchor="middle" font-size="10.1" font-weight="800" fill="${diff === 400 && st >= 4 ? '#10b981' : 'var(--fg)'}">t=${t}s • S₁=${d1}m, S₂=${d2}m</text>
        ${rightPanel('VƯỢT VÒNG KHÉP KÍN', '#10b981', lines, st === 0 ? 'Cùng chiều: trừ v, ngược: cộng v' : 'Công thức: t = C ÷ (v₁ − v₂)', st >= 4 ? 'Đáp số: 200 giây' : (st === 0 ? 'Tính hiệu vận tốc Δv' : `t = ${t}s → hơn ${diff} m`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-120-4-lbl').textContent = `${t} giây (ΔS = ${diff} m)`;
      el.querySelector('#g6-120-4-info').innerHTML = st === 0
        ? 'Trên đường đua tròn khép kín, chạy cùng chiều gặp lại nhau lần đầu khi người nhanh chạy <b>nhiều hơn người chậm đúng 1 vòng sân (400 m)</b>.'
        : `Hiệu vận tốc <code>6 − 4 = 2 m/s</code> • Tại <code>t = ${t}s</code>, hiệu quãng đường là <code>${diff} m</code>${diff === 400 ? ' ⇒ Vượt đúng 1 vòng sau <b>200 giây</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      t = +sl.value;
      if (st === 0 && t > 0) st = 2;
      if (t === 200) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      t = [0, 50, 100, 150, 200][s] || 0;
      sl.value = String(t);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // ARCHETYPE 121: HÌNH TRÒN, HÌNH QUẠT & DIỆN TÍCH CẮT GHÉP CUNG TRÒN
  // ==========================================================================
  ECAP.g6_circle_sector_lune = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông <code>ABCD</code> cạnh <code>10 cm</code>. Vẽ hai cung tròn <code>1/4</code> đường tròn tâm <code>A</code> và tâm <code>C</code> bán kính <code>10 cm</code> giao nhau tạo miền <b>chiếc lá</b> ở giữa.',
    '👣 <b>Bước 1/4:</b> Diện tích toàn bộ hình vuông nền là <code>S_vuông = 10 × 10 = 100 cm²</code>.',
    '🔎 <b>Bước 2/4:</b> Mỗi hình quạt tâm <code>A</code> (hoặc tâm <code>C</code>) là <code>1/4</code> hình tròn bán kính <code>10 cm</code>: <code>S_quạt = (1/4) × 3.14 × 10² = 78.5 cm²</code>.',
    '📐 <b>Bước 3/4:</b> Khi đặt chồng hai hình quạt tâm <code>A</code> và tâm <code>C</code> lên nhau, chúng phủ kín toàn bộ hình vuông và phần được phủ <b>2 lần</b> chính là miền chiếc lá!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích chiếc lá bằng <code>2 × S_quạt − S_vuông = 2 × 78.5 − 100 = 157 − 100 =</code> <b>57 cm²</b>!'
  ];

  REG.g6_circle_sector_lune = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-121-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🍃 Lớp cắt ghép hình quạt: <b id="g6-121-1-lbl" class="readout-mono">Hình ban đầu</b></span>
          <input type="range" id="g6-121-1-sl" min="0" max="4" value="0" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-121-1-info"></div>
      </div>
    `;
    let st = 0, layer = 0;
    const svg = el.querySelector('#g6-121-1-svg');
    const sl = el.querySelector('#g6-121-1-sl');

    function render() {
      const qA = 'M 54 58 L 214 58 A 160 160 0 0 1 54 218 Z';
      const qC = 'M 214 218 L 54 218 A 160 160 0 0 1 214 58 Z';
      const leaf = 'M 214 58 A 160 160 0 0 1 54 218 A 160 160 0 0 1 214 58 Z';

      const lines = st === 0 ? [
        { text: 'Hình vuông ABCD cạnh 10 cm', color: 'var(--fg)' },
        { text: 'Cung 1: tâm A, R = 10 cm', color: '#0ea5e9' },
        { text: 'Cung 2: tâm C, R = 10 cm', color: '#d97706' },
        { text: 'Lấy hằng số π = 3.14', color: '#7c3aed' },
        { text: 'Tính diện tích chiếc lá giữa', color: 'var(--muted)' }
      ] : [
        { text: 'S_vuông = 10 × 10 = 100 cm²', color: 'var(--fg)' },
        { text: st >= 2 ? '1 quạt 90°: 3.14×100/4 = 78.5' : 'Tính 1/4 hình tròn R = 10', color: '#0ea5e9' },
        { text: st >= 3 ? 'Tổng 2 quạt: 2 × 78.5 = 157' : 'Quạt tâm C cũng bằng 78.5', color: '#d97706' },
        { text: st >= 3 ? 'Phần giao = 2 quạt − Vuông' : 'Ghép 2 quạt phủ kín vuông', color: '#7c3aed' },
        { text: st >= 4 ? 'S_lá = 157 − 100 = 57 cm²!' : 'Hoặc 2 × (78.5 − 50) cm²', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Diện Tích Chiếc Lá Trong Hình Vuông Cạnh 10 cm</text>
        <rect x="54" y="58" width="160" height="160" fill="var(--card)" stroke="var(--border-bright)" stroke-width="2"/>
        ${layer === 1 || layer === 2 || layer === 3 ? `<path d="${qA}" fill="rgba(14,165,233,0.18)"/>` : ''}
        ${layer === 3 ? `<path d="${qC}" fill="rgba(217,119,6,0.18)"/>` : ''}
        ${layer === 0 || layer === 4 ? `<path d="${leaf}" fill="${layer === 4 ? 'rgba(16,185,129,0.30)' : 'rgba(124,58,237,0.18)'}"/>` : ''}
        <path d="M 214 58 A 160 160 0 0 1 54 218" fill="none" stroke="#0ea5e9" stroke-width="2.2"/>
        <path d="M 54 218 A 160 160 0 0 1 214 58" fill="none" stroke="#d97706" stroke-width="2.2"/>
        ${layer >= 3 ? `<line x1="214" y1="58" x2="54" y2="218" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4,3"/>` : ''}
        <text x="41" y="53" text-anchor="middle" font-size="10.6" font-weight="900" fill="#0ea5e9">A</text>
        <text x="227" y="53" text-anchor="middle" font-size="10.6" font-weight="900" fill="var(--fg)">B</text>
        <text x="227" y="231" text-anchor="middle" font-size="10.6" font-weight="900" fill="#d97706">C</text>
        <text x="41" y="231" text-anchor="middle" font-size="10.6" font-weight="900" fill="var(--fg)">D</text>
        <text x="134" y="143" text-anchor="middle" font-size="11.2" font-weight="900" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st >= 4 ? '57 cm²' : 'Chiếc lá'}</text>
        <text x="134" y="250" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--muted)">Cạnh hình vuông = 10 cm</text>
        ${rightPanel('CẮT GHÉP 2 HÌNH QUẠT 90°', '#10b981', lines, st === 0 ? 'Công thức cạnh a: 0.57 × a²' : 'Nửa lá: 78.5 − 50 = 28.5 cm²', st >= 4 ? 'Đáp số: 57 cm²' : (st === 0 ? 'So 2 quạt với hình vuông' : '2 × S_quạt − S_vuông'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      const lNames = ['Chiếc lá cần tính', 'Hình vuông 100 cm²', 'Quạt tâm A (78.5 cm²)', 'Chồng 2 quạt A + C (157)', 'Phần giao = 57 cm²'];
      el.querySelector('#g6-121-1-lbl').textContent = lNames[layer];
      el.querySelector('#g6-121-1-info').innerHTML = st === 0
        ? 'Kéo thanh trượt qua từng lớp để thấy hai hình quạt <code>1/4</code> đường tròn tâm A và tâm C chồng lên nhau như thế nào!'
        : `<code>S_quạt(A) + S_quạt(C) = 78.5 + 78.5 = 157 cm²</code> phủ toàn bộ hình vuông <code>100 cm²</code> và đè đôi miền lá${st >= 4 ? ' ⇒ <b>S_lá = 57 cm²</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      layer = +sl.value;
      st = layer;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      layer = s;
      sl.value = String(layer);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // 121-2: Dê buộc góc ngoài A của kho 8x6, dây 8 m -> 49*pi -> k = 49
  regVar('121-2', 'Dây Thừng Gập Góc Nhà Kho Kín 8 m × 6 m (Quạt 270° Bán Kính 8 + Quạt 90° Bán Kính 2)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chú dê buộc ở góc ngoài <code>A</code> của nhà kho chữ nhật kín <code>ABCD</code> (<code>AB = 8 m, AD = 6 m</code>) bằng sợi dây dài <code>8 m</code>. Diện tích cỏ ăn được là <code>kπ m²</code>.',
    '👣 <b>Bước 1/4:</b> Ở phía ngoài hai bức tường <code>AB</code> và <code>AD</code>, dây <code>8 m</code> tự do quét một hình quạt góc <code>270° = 3/4</code> hình tròn: <code>S₁ = (3/4) × π × 8² = 48π m²</code>.',
    '🔎 <b>Bước 2/4:</b> Khi dây ép sát tường <code>AB = 8 m</code>, đầu dây vừa chạm khít góc <code>B</code> (phần dây thừa <code>8 − 8 = 0 m</code>), không quét thêm được sang cạnh <code>BC</code>.',
    '📐 <b>Bước 3/4:</b> Khi dây ép sát tường <code>AD = 6 m</code>, dây bị gập tại chốt góc <code>D</code> và còn thừa <code>r = 8 − 6 = 2 m</code>, quét thêm <code>1/4</code> hình tròn tâm <code>D</code>: <code>S₂ = (1/4) × π × 2² = 1π m²</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng diện tích cỏ tối đa là <code>48π + 1π = 49π m²</code> ⇒ Số nguyên <b>k = 49</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-121-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🐐 Góc căng dây quanh kho: <b id="g6-121-2-lbl" class="readout-mono">Góc chuẩn</b></span>
          <input type="range" id="g6-121-2-sl" min="0" max="360" step="15" value="45" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-121-2-info"></div>
      </div>
    `;
    let st = 0, sweep = 45;
    const svg = el.querySelector('#g6-121-2-svg');
    const sl = el.querySelector('#g6-121-2-sl');

    function render() {
      const ax = 126, ay = 134, dx = 126, dy = 188;
      let ropeSvg = '';
      if (sweep <= 270) {
        const deg = 90 - sweep;
        const [gx, gy] = polar(ax, ay, 72, deg);
        ropeSvg = `
          <line x1="${ax}" y1="${ay}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#e11d48" stroke-width="2.2"/>
          <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="4.5" fill="#e11d48"/>
        `;
      } else {
        const sub = sweep - 270;
        const degD = 180 - sub;
        const [gx, gy] = polar(dx, dy, 18, degD);
        ropeSvg = `
          <polyline points="${ax},${ay} ${dx},${dy} ${gx.toFixed(1)},${gy.toFixed(1)}" fill="none" stroke="#e11d48" stroke-width="2.2"/>
          <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="4.5" fill="#e11d48"/>
        `;
      }

      const mainSec = `M ${ax} ${ay} L 126 206 A 72 72 0 1 1 198 134 Z`;
      const subSec = sectorPath(dx, dy, 18, 90, 180);

      const lines = st === 0 ? [
        { text: 'Kho kín: AB = 8m, AD = 6m', color: 'var(--fg)' },
        { text: 'Dê buộc ở A, dây L = 8 m', color: '#e11d48' },
        { text: 'Dê ăn cỏ bên ngoài nhà kho', color: 'var(--muted)' },
        { text: 'Chú ý dây vướng góc tường!', color: '#d97706' },
        { text: 'Diện tích = kπ → Tìm k', color: '#7c3aed' }
      ] : [
        { text: 'Quạt lớn 270° (3/4 vòng, R=8):', color: '#10b981' },
        { text: 'S₁ = (3/4) × π × 8² = 48π', color: '#10b981' },
        { text: st >= 2 ? 'Góc B: AB = 8m ⇒ thừa 0m' : 'Kiểm tra đầu dây tại góc B', color: '#0ea5e9' },
        { text: st >= 3 ? 'Góc D: AD = 6m ⇒ thừa r = 2m' : 'Kiểm tra dây gập tại góc D', color: '#d97706' },
        { text: st >= 3 ? 'S₂ = (1/4) × π × 2² = 1π' : 'Cộng quạt nhỏ khi gập góc', color: '#7c3aed' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Vùng Cỏ Dê Ăn Quanh Kho Kín 8 m × 6 m (Dây Dài 8 m)</text>
        <path d="${mainSec}" fill="${st >= 1 ? 'rgba(16,185,129,0.20)' : 'rgba(16,185,129,0.10)'}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="${st === 0 ? '4,3' : 'none'}"/>
        ${st >= 3 || sweep > 270 ? `<path d="${subSec}" fill="rgba(217,119,6,0.32)" stroke="#d97706" stroke-width="1.8"/>` : ''}
        <rect x="126" y="134" width="72" height="54" fill="var(--card-alt)" stroke="var(--border-bright)" stroke-width="2.2"/>
        <text x="162" y="164" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--muted)">KHO 8×6</text>
        ${ropeSvg}
        <circle cx="${ax}" cy="${ay}" r="3.8" fill="var(--fg)"/>
        <text x="115" y="128" text-anchor="middle" font-size="10" font-weight="900" fill="#e11d48">A</text>
        <text x="208" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#0ea5e9">B</text>
        <text x="208" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">C</text>
        <text x="115" y="196" text-anchor="middle" font-size="10" font-weight="900" fill="#d97706">D</text>
        <text x="92" y="96" text-anchor="middle" font-size="10.4" font-weight="900" fill="#10b981">${st >= 1 ? '48π' : 'R=8m'}</text>
        ${st >= 3 ? `<text x="152" y="214" text-anchor="middle" font-size="10" font-weight="900" fill="#d97706">+1π</text>` : ''}
        <text x="136" y="252" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">${sweep <= 270 ? 'Quay quanh A (R = 8 m)' : 'Gập quanh góc D (r = 2 m)!'}</text>
        ${rightPanel('TÁCH HÌNH QUẠT GẬP DÂY', '#10b981', lines, st === 0 ? 'Kéo góc > 270° xem gập tại D!' : 'Tổng S = 48π + 1π = 49π m²', st >= 4 ? 'Đáp số: k = 49' : (st === 0 ? 'Quét dây ngoài nhà kho' : '48π (A) + 1π (D)'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-121-2-lbl').textContent = sweep <= 270 ? `Quạt chính (${sweep}° / 270°)` : `Gập góc D (+${sweep - 270}° / 90°)`;
      el.querySelector('#g6-121-2-info').innerHTML = st === 0
        ? 'Nhiều bạn chỉ tính <code>(3/4) × π × 8² = 48π</code> mà quên mất đoạn dây dài <code>8 m &gt; AD = 6 m</code> sẽ vòng qua góc D!'
        : `Quạt chính tâm A (<code>270°, R=8</code>) = <code>48π</code> + Quạt phụ tâm D (<code>90°, r=2</code>) = <code>1π</code>${st >= 4 ? ' ⇒ Tổng <code>49π</code>, suy ra <b>k = 49</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      sweep = +sl.value;
      if (st === 0) st = sweep > 270 ? 3 : 1;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sweep = [45, 135, 0, 330, 345][s] || 45;
      sl.value = String(sweep);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 121-3: Trăng khuyết Hippocrates tam giác vuông 6-8-10 -> tổng 2 trăng = 24 cm²
  regVar('121-3', 'Trăng Khuyết Hippocrates Trên Tam Giác Vuông 6 – 8 – 10 (Triệt Tiêu Hoàn Toàn π!)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> vuông tại <code>A</code> có <code>AB = 6 cm, AC = 8 cm, BC = 10 cm</code>. Dựng 3 nửa đường tròn đường kính <code>AB, AC, BC</code> tạo thành <b>hai hình trăng khuyết</b>.',
    '👣 <b>Bước 1/4:</b> Diện tích tam giác vuông ở tâm là <code>S(ΔABC) = (1/2) × 6 × 8 = 24 cm²</code>.',
    '🔎 <b>Bước 2/4:</b> Tổng diện tích 2 nửa hình tròn nhỏ trên <code>AB, AC</code> là <code>(π/8)(6² + 8²) = (100/8)π</code> — <b>bằng đúng</b> nửa hình tròn lớn đường kính <code>BC</code> (<code>(π/8) × 10²</code>)!',
    '📐 <b>Bước 3/4:</b> Toàn hình gồm <code>ΔABC + Nửa(AB) + Nửa(AC)</code>; khi khoét bỏ toàn bộ <code>Nửa(BC)</code>, hai phần viên phân trắng bị trừ sạch cùng lúc!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Định lý Hippocrates: Tổng diện tích hai hình trăng khuyết bằng đúng <code>S(ΔABC) =</code> <b>24 cm²</b> (không còn chứa <code>π</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-121-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌙 Phép cắt ghép Hippocrates: <b id="g6-121-3-lbl" class="readout-mono">Hai trăng khuyết</b></span>
          <input type="range" id="g6-121-3-sl" min="0" max="4" value="0" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-121-3-info"></div>
      </div>
    `;
    let st = 0;
    const svg = el.querySelector('#g6-121-3-svg');
    const sl = el.querySelector('#g6-121-3-sl');

    function render() {
      const luneAB = 'M 50 202 A 51 51 0 0 1 111.2 120.4 A 85 85 0 0 0 50 202 Z';
      const luneAC = 'M 111.2 120.4 A 68 68 0 0 1 220 202 A 85 85 0 0 0 111.2 120.4 Z';
      const semiBC = 'M 50 202 A 85 85 0 0 1 220 202 Z';
      const triABC = '50,202 111.2,120.4 220,202';

      const lines = st === 0 ? [
        { text: 'ΔABC vuông ở A: 6, 8, 10 cm', color: 'var(--fg)' },
        { text: 'Nửa tròn đường kính AB = 6', color: '#0ea5e9' },
        { text: 'Nửa tròn đường kính AC = 8', color: '#0ea5e9' },
        { text: 'Nửa tròn đường kính BC = 10', color: '#d97706' },
        { text: 'Tính diện tích 2 trăng khuyết', color: '#10b981' }
      ] : [
        { text: 'S(ΔABC) = 6 × 8 / 2 = 24 cm²', color: '#0ea5e9' },
        { text: st >= 2 ? 'Nửa(AB)+Nửa(AC) = 4.5π+8π = 12.5π' : 'Cộng 2 nửa hình tròn nhỏ', color: '#7c3aed', size: 10 },
        { text: st >= 2 ? 'Nửa(BC) = π × 5² / 2 = 12.5π!' : 'So với nửa hình tròn lớn BC', color: '#d97706' },
        { text: st >= 3 ? '2 Trăng = ΔABC + 12.5π − 12.5π' : 'Cộng cả hình rồi trừ Nửa(BC)', color: 'var(--fg)' },
        { text: st >= 4 ? 'Triệt tiêu π ⇒ S = 24 cm²!' : 'Hai viên phân tự triệt tiêu', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Trăng Khuyết Hippocrates: S(Hai Trăng) = S(ΔABC)</text>
        ${st === 3 ? `<path d="${semiBC}" fill="rgba(217,119,6,0.14)"/>` : ''}
        <polygon points="${triABC}" fill="${st === 1 || st === 4 ? 'rgba(14,165,233,0.22)' : 'var(--card)'}" stroke="#0ea5e9" stroke-width="1.8"/>
        <path d="${luneAB}" fill="${st >= 4 ? 'rgba(16,185,129,0.34)' : 'rgba(124,58,237,0.24)'}" stroke="${st >= 4 ? '#10b981' : '#7c3aed'}" stroke-width="2"/>
        <path d="${luneAC}" fill="${st >= 4 ? 'rgba(16,185,129,0.34)' : 'rgba(124,58,237,0.24)'}" stroke="${st >= 4 ? '#10b981' : '#7c3aed'}" stroke-width="2"/>
        <path d="M 50 202 A 85 85 0 0 1 220 202" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,2"/>
        <text x="111" y="108" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">A</text>
        <text x="38" y="208" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">B</text>
        <text x="232" y="208" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">C</text>
        <text x="128" y="182" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0ea5e9">${st >= 1 ? '24 cm²' : '6 • 8 • 10'}</text>
        <text x="136" y="246" text-anchor="middle" font-size="10.1" font-weight="800" fill="${st >= 4 ? '#10b981' : 'var(--muted)'}">${st >= 4 ? 'Hai trăng = ΔABC = 24 cm²!' : '6² + 8² = 10² (Pythagoras)'}</text>
        ${rightPanel('BÙ TRỪ PYTHAGORAS', '#7c3aed', lines, st === 0 ? 'Định lý diện tích cổ đại Hy Lạp' : '6² + 8² = 10² giúp triệt tiêu π', st >= 4 ? 'Đáp số: 24 cm²' : (st === 0 ? 'Tính diện tích ΔABC' : 'ΔABC + 12.5π − 12.5π'), st >= 4 ? '#10b981' : '#d97706')}
      `;

      const sNames = ['Hình ban đầu', 'Tam giác 24 cm²', 'Hai nửa nhỏ = 12.5π', 'Trừ nửa lớn BC (12.5π)', 'Còn đúng 24 cm²'];
      el.querySelector('#g6-121-3-lbl').textContent = sNames[st];
      el.querySelector('#g6-121-3-info').innerHTML = st === 0
        ? 'Trông có vẻ phải dùng số <code>π ≈ 3.14</code>, nhưng thật kỳ diệu: các phần chứa <code>π</code> tự triệt tiêu sạch sẽ 100%!'
        : `<code>S_2_trăng = S(ΔABC) + S_nửa(AB) + S_nửa(AC) − S_nửa(BC) = 24 + 12.5π − 12.5π</code>${st >= 4 ? ' = <b>24 cm²</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      st = +sl.value;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sl.value = String(s);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 121-4: Đồng xu r = 1 lăn quanh mép ngoài đồng xu R = 3 -> tự quay R/r + 1 = 4 vòng
  regVar('121-4', 'Nghịch Lý Đồng Xu Lăn (r = 1 cm Lăn Quanh R = 3 cm → Tự Quay R/r + 1 = 4 Vòng!)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồng xu nhỏ bán kính <code>r = 1 cm</code> lăn không trượt một vòng khép kín quanh mép ngoài đồng xu lớn cố định bán kính <code>R = 3 cm</code>.',
    '👣 <b>Bước 1/4:</b> Bẫy trực giác kinh điển (từng làm đề SAT phải sửa đáp án!): tỷ số chu vi <code>2πR / 2πr = 3 / 1 = 3</code> chỉ đúng nếu lăn trên đường <i>thẳng</i> dài <code>6π</code>!',
    '🔎 <b>Bước 2/4:</b> Hãy theo dõi <b>tâm I</b> của đồng xu nhỏ: tâm <code>I</code> luôn cách tâm <code>O</code> cố định một đoạn <code>R + r = 3 + 1 = 4 cm</code>!',
    '📐 <b>Bước 3/4:</b> Khi hoàn tất 1 vòng quanh đồng xu lớn, tâm <code>I</code> đã đi được quãng đường tròn chu vi <code>2π(R + r) = 2π × 4 = 8π cm</code> (cứ đi <code>90°</code> quỹ đạo, mũi tên đỏ tự xoay trọn <code>1</code> vòng!).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số vòng tự quay quanh tâm của đồng xu nhỏ là <code>8π ÷ (2π × 1) = R/r + 1 = 3 + 1 =</code> <b>4 vòng</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-121-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪙 Góc lăn quanh tâm O: <b id="g6-121-4-lbl" class="readout-mono">0° (0.00 vòng)</b></span>
          <input type="range" id="g6-121-4-sl" min="0" max="360" step="15" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-121-4-info"></div>
      </div>
    `;
    let st = 0, deg = 0;
    const svg = el.querySelector('#g6-121-4-svg');
    const sl = el.querySelector('#g6-121-4-sl');

    function render() {
      const ox = 136, oy = 148, Rpx = 51, rpx = 17;
      const [ix, iy] = polar(ox, oy, Rpx + rpx, deg);
      const selfRot = (deg * 4) / 360;
      const [ax, ay] = polar(ix, iy, rpx - 2, deg * 4);

      const lines = st === 0 ? [
        { text: 'Đồng xu cố định: R = 3 cm', color: '#0ea5e9' },
        { text: 'Đồng xu lăn ngoài: r = 1 cm', color: '#d97706' },
        { text: 'Lăn không trượt đủ 1 vòng', color: 'var(--fg)' },
        { text: 'Mũi tên đỏ gắn trên xu nhỏ', color: '#e11d48' },
        { text: 'Đếm số vòng mũi tên tự xoay', color: '#7c3aed' }
      ] : [
        { text: 'Bẫy sai: R/r = 3 vòng (thiếu!)', color: '#e11d48' },
        { text: st >= 2 ? 'Quỹ đạo tâm I: R + r = 4 cm' : 'Tính khoảng cách hai tâm O, I', color: '#0ea5e9' },
        { text: st >= 3 ? 'Quãng đường tâm I: 2π×4 = 8π' : 'Chu vi đường tròn nét đứt I', color: '#7c3aed' },
        { text: `Góc ${deg}° → xoay ${selfRot.toFixed(2)} vòng`, color: '#d97706' },
        { text: st >= 4 ? 'Tổng: 8π ÷ 2π = 3 + 1 = 4!' : 'Thêm +1 vòng do lượn quanh O', color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Nghịch Lý Đồng Xu Lăn Ngoài: Quỹ Đạo Tâm R + r = 4 cm</text>
        <circle cx="${ox}" cy="${oy}" r="${Rpx + rpx}" fill="none" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4,3"/>
        <circle cx="${ox}" cy="${oy}" r="${Rpx}" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="2.2"/>
        <text x="${ox}" y="${oy + 4}" text-anchor="middle" font-size="10.6" font-weight="900" fill="#0ea5e9">R = 3</text>
        <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${rpx}" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="2"/>
        <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="2.6" fill="var(--fg)"/>
        <text x="${ox}" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#7c3aed">${st >= 2 ? 'Quỹ đạo tâm I: R + r = 4 cm' : 'Xuất phát tại đỉnh 0°'}</text>
        <text x="${ox}" y="253" text-anchor="middle" font-size="10.1" font-weight="800" fill="${st >= 4 && deg === 360 ? '#10b981' : 'var(--fg)'}">Góc ${deg}° • Tự xoay: ${selfRot.toFixed(2)} vòng</text>
        ${rightPanel('QUỸ ĐẠO TÂM ĐỒNG XU', '#d97706', lines, st === 0 ? 'Kéo tới 90°, 180°, 270°, 360°' : 'Công thức lăn ngoài: R/r + 1', st >= 4 ? 'Đáp số: 4 vòng' : (st === 0 ? 'Quan sát mũi tên đỏ' : `Góc ${deg}° → ${selfRot.toFixed(2)} vòng`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-121-4-lbl').textContent = `${deg}° (${selfRot.toFixed(2)} vòng)`;
      el.querySelector('#g6-121-4-info').innerHTML = st === 0
        ? 'Hãy kéo thanh trượt góc lăn tới <code>90°</code>: mới đi <code>1/4</code> chặng đường nhưng mũi tên đỏ trên đồng xu nhỏ đã xoay trọn <code>1 vòng</code>!'
        : `Tâm đồng xu nhỏ vạch đường tròn bán kính <code>R + r = 4 cm</code> ⇒ Số vòng tự quay = <code>(3 + 1)/1 =</code> ${st >= 4 ? '<b>4 vòng</b>!' : `<code>${selfRot.toFixed(2)}</code> vòng (ở góc ${deg}°).`}`;
    }

    sl.addEventListener('input', () => {
      deg = +sl.value;
      if (st === 0 && deg > 0) st = 3;
      if (deg === 360) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      deg = [0, 90, 180, 270, 360][s] || 0;
      sl.value = String(deg);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // ==========================================================================
  // ARCHETYPE 122: TÌM KIẾM CHIA ĐÔI (BINARY SEARCH) & TRUY VẾT ROBOT LƯỚI
  // ==========================================================================
  ECAP.g6_bsearch_robot = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đoán số tự nhiên bí mật trong đoạn <code>[1..1000]</code> bằng các câu hỏi Đúng/Sai dạng <code>"Số bí mật &gt; M?"</code>. Xét trường hợp xấu nhất.',
    '👣 <b>Bước 1/4:</b> Chiến lược tối ưu luôn chọn điểm cắt đôi <code>M</code> ở chính giữa để nhánh xấu hơn chỉ còn tối đa <code>⌈N / 2⌉</code> số khả dĩ.',
    '🔎 <b>Bước 2/4:</b> Sau <code>5</code> câu hỏi đầu tiên, kích thước miền nghi vấn co lại nhanh chóng: <code>1000 → 500 → 250 → 125 → 63 → 32</code> số.',
    '📐 <b>Bước 3/4:</b> Tại sao <code>9</code> câu hỏi chưa đủ? Vì <code>9</code> câu hỏi Đúng/Sai chỉ tạo được tối đa <code>2⁹ = 512 &lt; 1000</code> lá kết quả (sau câu 9 vẫn có nhánh còn <code>2</code> số)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vì <code>2⁹ = 512 &lt; 1000 ≤ 1024 = 2¹⁰</code>, cần ít nhất <code>⌈log₂(1000)⌉ =</code> <b>10 câu hỏi</b> để chắc chắn khóa đúng 1 số duy nhất!'
  ];

  REG.g6_bsearch_robot = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-122-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔍 Số câu hỏi chia đôi k: <b id="g6-122-1-lbl" class="readout-mono">0 câu (1000 số)</b></span>
          <input type="range" id="g6-122-1-sl" min="0" max="10" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-122-1-info"></div>
      </div>
    `;
    const sizes = [1000, 500, 250, 125, 63, 32, 16, 8, 4, 2, 1];
    let st = 0, k = 0;
    const svg = el.querySelector('#g6-122-1-svg');
    const sl = el.querySelector('#g6-122-1-sl');

    function render() {
      let bars = '';
      for (let i = 0; i <= 10; i++) {
        const y = 44 + i * 17;
        const w = Math.max(4, (sizes[i] / 1000) * 160);
        const active = i <= k;
        const isCur = i === k;
        const clr = i === 10 && k === 10 ? '#10b981' : (isCur ? '#d97706' : (active ? '#0ea5e9' : 'var(--border)'));
        bars += `<rect x="78" y="${y}" width="${w.toFixed(1)}" height="11" rx="3" fill="${active ? clr : 'var(--card-alt)'}"/>`;
      }
      const milestones = [0, 2, 5, 8, 10];
      let labels = '';
      milestones.forEach(m => {
        const y = 53 + m * 17;
        const showRight = st > 0 || m === 0;
        labels += `<text x="20" y="${y}" font-size="9.8" font-weight="800" fill="${m === k ? '#d97706' : 'var(--muted)'}">k=${m}</text>`;
        if (showRight) {
          labels += `<text x="248" y="${y}" text-anchor="end" font-size="9.8" font-weight="800" fill="${m === 10 && st >= 4 ? '#10b981' : 'var(--fg)'}">${sizes[m]} số</text>`;
        }
      });

      const cap2k = Math.pow(2, k);
      const lines = st === 0 ? [
        { text: 'Miền tìm kiếm: 1 đến 1000', color: 'var(--fg)' },
        { text: 'Mỗi câu trả lời Đúng / Sai', color: '#0ea5e9' },
        { text: 'Trường hợp xấu nhất: nhánh lớn', color: '#e11d48' },
        { text: 'Mỗi bước chia đôi miền số', color: '#d97706' },
        { text: 'Cần mấy câu để còn 1 số?', color: '#7c3aed' }
      ] : [
        { text: `Sau k = ${k} câu: còn ${sizes[k]} số`, color: '#0ea5e9' },
        { text: `Số lá nhị phân: 2^${k} = ${cap2k}`, color: '#7c3aed' },
        { text: st >= 3 ? '9 câu: 2⁹ = 512 < 1000 (thiếu)' : 'So sánh 2^k với 1000 số', color: '#e11d48' },
        { text: st >= 4 ? '10 câu: 2¹⁰ = 1024 ≥ 1000 (đủ)' : (cap2k >= 1000 ? 'Đã phân biệt đủ 1000 số!' : 'Chưa phủ đủ 1000 số'), color: '#10b981' },
        { text: '1000→500→250→125→63→32..→1', color: 'var(--muted)', size: 9.8 }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Tháp Chia Đôi Nhị Phân [1..1000]: Trường Hợp Xấu Nhất</text>
        ${bars}
        ${labels}
        <text x="136" y="252" text-anchor="middle" font-size="10.1" font-weight="800" fill="${k === 10 && st >= 4 ? '#10b981' : '#d97706'}">${st === 0 ? 'Kéo thanh trượt k cắt đôi 1000' : `k = ${k}: còn ${sizes[k]} số (2^${k} = ${cap2k})`}</text>
        ${rightPanel('CÂY NHỊ PHÂN & LŨY THỪA 2', '#0ea5e9', lines, st === 0 ? 'Mỗi câu hỏi nhân đôi số lá' : 'Công thức: k = ⌈log₂(N)⌉', st >= 4 ? 'Đáp số: 10 câu hỏi' : (st === 0 ? 'Cắt đôi liên tiếp từ 1000' : `k = ${k} → còn ${sizes[k]} số`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-122-1-lbl').textContent = `${k} câu (còn ${sizes[k]} số)`;
      el.querySelector('#g6-122-1-info').innerHTML = st === 0
        ? 'Với <code>1000</code> số, nếu hỏi tuần tự từng số sẽ mất tới <code>999</code> câu! Chia đôi nhị phân rút ngắn xuống cấp logarit.'
        : `Sau <code>k = ${k}</code> câu hỏi, nhánh xấu nhất còn <b>${sizes[k]}</b> số và cây nhị phân có <code>2^${k} = ${cap2k}</code> lá${st >= 4 ? ' ⇒ Cần đúng <b>10 câu hỏi</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      k = +sl.value;
      if (st === 0 && k > 0) st = 2;
      if (k === 10) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      k = [0, 2, 5, 9, 10][s] || 0;
      sl.value = String(k);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // 122-2: Truy vết Binary Search mảng 11 số tìm 46 -> 4 lần kiểm tra A[mid]
  regVar('122-2', 'Truy Vết Tìm Kiếm Nhị Phân Trên Mảng 11 Số (Tìm Giá Trị 46 → 4 Lần Kiểm Tra)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mảng tăng dần <code>11</code> phần tử <code>A[0..10] = [3, 7, 12, 18, 25, 31, 40, 46, 52, 60, 75]</code>. Khởi tạo <code>L = 0, R = 10</code>, tìm giá trị <code>46</code>.',
    '👣 <b>Bước 1/4:</b> <b>Lần kiểm tra 1:</b> <code>mid = ⌊(0 + 10)/2⌋ = 5</code> ⇒ <code>A[5] = 31 &lt; 46</code>, loại bỏ nửa trái <code>0..5</code>, cập nhật <code>L = 6, R = 10</code>.',
    '🔎 <b>Bước 2/4:</b> <b>Lần kiểm tra 2:</b> <code>mid = ⌊(6 + 10)/2⌋ = 8</code> ⇒ <code>A[8] = 52 &gt; 46</code>, loại bỏ nửa phải <code>8..10</code>, cập nhật <code>L = 6, R = 7</code>.',
    '📐 <b>Bước 3/4:</b> <b>Lần kiểm tra 3:</b> <code>mid = ⌊(6 + 7)/2⌋ = 6</code> ⇒ <code>A[6] = 40 &lt; 46</code>, loại chỉ số <code>6</code>, thu hẹp về <code>L = 7, R = 7</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> <b>Lần kiểm tra 4:</b> <code>mid = ⌊(7 + 7)/2⌋ = 7</code> ⇒ <code>A[7] = 46</code> (Tìm thấy!) ⇒ Tổng cộng kiểm tra <code>A[mid]</code> đúng <b>4 lần</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-122-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔎 Bước lặp kiểm tra A[mid]: <b id="g6-122-2-lbl" class="readout-mono">Khởi tạo [0..10]</b></span>
          <input type="range" id="g6-122-2-sl" min="0" max="4" value="0" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-122-2-info"></div>
      </div>
    `;
    const A = [3, 7, 12, 18, 25, 31, 40, 46, 52, 60, 75];
    const states = [
      { L: 0, R: 10, mid: -1, desc: 'Khởi tạo L = 0, R = 10' },
      { L: 0, R: 10, mid: 5, desc: 'Lần 1: A[5]=31 < 46 ⇒ L=6' },
      { L: 6, R: 10, mid: 8, desc: 'Lần 2: A[8]=52 > 46 ⇒ R=7' },
      { L: 6, R: 7, mid: 6, desc: 'Lần 3: A[6]=40 < 46 ⇒ L=7' },
      { L: 7, R: 7, mid: 7, desc: 'Lần 4: A[7]=46 (Khớp!)' }
    ];
    let st = 0;
    const svg = el.querySelector('#g6-122-2-svg');
    const sl = el.querySelector('#g6-122-2-sl');

    function render() {
      const cur = states[st];
      let cells = '';
      for (let i = 0; i < 11; i++) {
        const row = i < 6 ? 0 : 1;
        const cx = row === 0 ? (38 + i * 39) : (57 + (i - 6) * 39);
        const yIdx = row === 0 ? 54 : 130;
        const yBox = row === 0 ? 62 : 138;
        const inRange = i >= cur.L && i <= cur.R;
        const isMid = i === cur.mid;
        const found = st === 4 && isMid;
        let fill = inRange ? 'rgba(14,165,233,0.14)' : 'var(--card-alt)';
        let stroke = inRange ? '#0ea5e9' : 'var(--border)';
        let tClr = inRange ? 'var(--fg)' : 'var(--muted)';
        if (found) {
          fill = 'rgba(16,185,129,0.28)'; stroke = '#10b981'; tClr = '#10b981';
        } else if (isMid) {
          fill = 'rgba(217,119,6,0.24)'; stroke = '#d97706'; tClr = '#d97706';
        }
        cells += `
          <text x="${cx}" y="${yIdx}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${isMid ? stroke : 'var(--muted)'}">[${i}]</text>
          <rect x="${cx - 16}" y="${yBox}" width="32" height="30" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isMid ? 2.3 : 1.3}"/>
          <text x="${cx}" y="${yBox + 20}" text-anchor="middle" font-size="10.6" font-weight="900" fill="${tClr}">${A[i]}</text>
        `;
      }

      const lines = [
        { text: 'Mục tiêu cần tìm: X = 46', color: '#7c3aed' },
        { text: st >= 1 ? 'Lần 1: [0..10] mid=5 (31<46)' : 'Bước 1: mid = ⌊(0+10)/2⌋', color: st === 1 ? '#d97706' : 'var(--fg)', size: 10.1 },
        { text: st >= 2 ? 'Lần 2: [6..10] mid=8 (52>46)' : 'Dời biên L hoặc R theo A[mid]', color: st === 2 ? '#d97706' : 'var(--muted)', size: 10.1 },
        { text: st >= 3 ? 'Lần 3: [6..7] mid=6 (40<46)' : 'Chia đôi tiếp đoạn hiệu lực', color: st === 3 ? '#d97706' : 'var(--muted)', size: 10.1 },
        { text: st >= 4 ? 'Lần 4: [7..7] mid=7 (A[7]=46)' : 'Dừng ngay khi A[mid] = 46', color: st >= 4 ? '#10b981' : 'var(--muted)', size: 10.1 }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Truy Vết Binary Search Trên Mảng A[0..10] Tìm 46</text>
        ${cells}
        <rect x="22" y="192" width="232" height="58" rx="8" fill="var(--card)" stroke="var(--border-bright)"/>
        <text x="138" y="213" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0ea5e9">Đoạn xét: L = ${cur.L}, R = ${cur.R}</text>
        <text x="138" y="237" text-anchor="middle" font-size="10.2" font-weight="900" fill="${st === 4 ? '#10b981' : '#d97706'}">${escSvg(cur.desc)}</text>
        ${rightPanel('NHẬT KÝ SO SÁNH A[mid]', '#0ea5e9', lines, st === 0 ? 'Quy tắc: mid = ⌊(L + R) / 2⌋' : 'Chuỗi mid: 5 → 8 → 6 → 7', st >= 4 ? 'Đáp số: 4 lần' : (st === 0 ? 'Bắt đầu [L=0, R=10]' : `Đã kiểm tra: ${st} lần`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-122-2-lbl').textContent = st === 0 ? 'Chưa kiểm tra (0 lần)' : `Lần ${st}: mid = ${cur.mid} (A[${cur.mid}] = ${A[cur.mid]})`;
      el.querySelector('#g6-122-2-info').innerHTML = st === 0
        ? 'Hãy lưu ý quy tắc làm tròn xuống <code>mid = ⌊(L+R)/2⌋</code>: chẳng hạn khi <code>L=6, R=7</code> thì <code>mid = 6</code> chứ không phải 7!'
        : `${escSvg(cur.desc)}${st >= 4 ? ' ⇒ Tổng số lần đọc &amp; kiểm tra <code>A[mid]</code> là <b>4 lần</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      st = +sl.value;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sl.value = String(s);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 122-3: Robot (0,0) Bắc, chu trình P = "Tiến 3 -> Phải 90 -> Tiến 1 -> Trái 90", lặp 15 lần -> x + y = 60
  regVar('122-3', 'Truy Vết Robot Chu Trình Bất Biến Hướng (15 Lần Chu Trình P → Đích (15, 45), x + y = 60)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Robot xuất phát tại gốc <code>(0, 0)</code> nhìn hướng <b>Bắc (+y)</b>. Mỗi chu trình <code>P</code> gồm: <i>Tiến 3 → Quay Phải 90° → Tiến 1 → Quay Trái 90°</i>.',
    '👣 <b>Bước 1/4:</b> Chạy thử đúng <b>1 chu trình P</b>: từ <code>(0,0)</code> tiến 3 ô Bắc lên <code>(0,3)</code> → quay Phải nhìn Đông → tiến 1 ô Đông sang <code>(1,3)</code> → quay Trái nhìn lại hướng <b>Bắc</b>!',
    '🔎 <b>Bước 2/4:</b> <b>Bất biến hướng:</b> Vì góc quay <code>+90° − 90° = 0°</code>, đầu mỗi chu trình Robot luôn nhìn hướng Bắc nên mọi chu trình đều tịnh tiến cộng thêm đúng vectơ <code>Δ = (+1, +3)</code>!',
    '📐 <b>Bước 3/4:</b> Sau <code>15</code> chu trình liên tiếp, tọa độ đích là <code>x = 15 × 1 = 15</code> và <code>y = 15 × 3 = 45</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại đích <code>(15, 45)</code>, tổng tọa độ là <code>x + y = 15 + 45 =</code> <b>60</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-122-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🤖 Số chu trình P đã chạy: <b id="g6-122-3-lbl" class="readout-mono">0 / 15 chu trình</b></span>
          <input type="range" id="g6-122-3-sl" min="0" max="15" value="0" style="width:140px">
        </div>
        <div class="readout-box readout-mono" id="g6-122-3-info"></div>
      </div>
    `;
    let st = 0, n = 0;
    const svg = el.querySelector('#g6-122-3-svg');
    const sl = el.querySelector('#g6-122-3-sl');

    function mapPt(x, y) {
      return [40 + x * 12, 222 - y * 3.7];
    }

    function render() {
      let pathPts = '40,222';
      for (let i = 0; i < n; i++) {
        const [ax, ay] = mapPt(i, 3 * (i + 1));
        const [bx, by] = mapPt(i + 1, 3 * (i + 1));
        pathPts += ` ${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
      }
      const rx = n, ry = 3 * n;
      const [px, py] = mapPt(rx, ry);

      const lines = st === 0 ? [
        { text: 'Xuất phát: (0,0) hướng Bắc', color: 'var(--fg)' },
        { text: 'P: Tiến 3 → Phải → Tiến 1 → Trái', color: '#0ea5e9', size: 9.8 },
        { text: 'Lặp lại P đúng 15 lần', color: '#d97706' },
        { text: 'Xét hướng Robot sau 1 lần P', color: '#7c3aed' },
        { text: 'Tìm tổng tọa độ đích x + y', color: 'var(--muted)' }
      ] : [
        { text: 'Hết 1 lần P: (1, 3) hướng Bắc', color: '#0ea5e9' },
        { text: st >= 2 ? 'Góc quay: +90° − 90° = 0°' : 'Phải 90° và Trái 90° khử nhau', color: '#7c3aed' },
        { text: st >= 2 ? 'Mỗi lần P dịch (+1, +3)' : 'Mỗi bậc thang tịnh tiến như nhau', color: '#d97706' },
        { text: `Sau n = ${n} lần: (${rx}, ${ry})`, color: 'var(--fg)' },
        { text: st >= 4 ? 'x + y = 15 + 45 = 60!' : `Tổng tạm x + y = ${rx + ry}`, color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Quỹ Đạo Bậc Thang Của Robot Sau 15 Chu Trình P</text>
        <rect x="20" y="36" width="236" height="224" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <line x1="40" y1="222" x2="240" y2="222" stroke="var(--border-bright)" stroke-width="1.5"/>
        <line x1="40" y1="222" x2="40" y2="46" stroke="var(--border-bright)" stroke-width="1.5"/>
        <text x="238" y="246" text-anchor="end" font-size="9.6" font-weight="800" fill="var(--muted)">+x (Đông)</text>
        <text x="48" y="55" font-size="9.6" font-weight="800" fill="var(--muted)">+y (Bắc)</text>
        ${n > 0 ? `<polyline points="${pathPts}" fill="none" stroke="#0ea5e9" stroke-width="2.2" stroke-linejoin="round"/>` : ''}
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="${n === 15 && st >= 4 ? '#10b981' : '#e11d48'}" stroke="var(--card)" stroke-width="1.5"/>
        <text x="148" y="198" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">Robot: (${rx}, ${ry}) ↑</text>
        ${rightPanel('BẤT BIẾN HƯỚNG & ĐỘ DỜI', '#0ea5e9', lines, st === 0 ? 'Kéo thanh trượt vẽ bậc thang' : 'Mỗi bậc tăng x+y thêm +4', st >= 4 ? 'Đáp số: x + y = 60' : (st === 0 ? 'Chạy thử 1 chu trình P' : `n = ${n} → x+y = ${rx + ry}`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-122-3-lbl').textContent = `${n} / 15 lần → (${rx}, ${ry})`;
      el.querySelector('#g6-122-3-info').innerHTML = st === 0
        ? 'Khi gặp bài toán Robot lặp nhiều lần, bí quyết số 1 là kiểm tra <b>hướng nhìn của Robot</b> sau chu trình đầu tiên!'
        : `Sau mỗi chu trình P, Robot vẫn nhìn hướng Bắc và dịch chuyển <code>(+1, +3)</code> • Sau <code>${n}</code> lần ở <code>(${rx}, ${ry})</code>${st >= 4 && n === 15 ? ' ⇒ <b>x + y = 15 + 45 = 60</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      n = +sl.value;
      if (st === 0 && n > 0) st = 2;
      if (n === 15) st = 4;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      n = [0, 1, 5, 10, 15][s] || 0;
      sl.value = String(n);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });

  // 122-4: Robot (0,0) Bắc, chu trình Q = "Tiến 4 -> Phải 90 -> Tiến 2", lặp 2025 lần -> x² + y² = 20
  regVar('122-4', 'Robot Chu Kỳ Xoay 4 Bước Khép Kín (2025 mod 4 = 1 → Đích (2, 4), x² + y² = 20)', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Robot xuất phát tại <code>(0, 0)</code> hướng <b>Bắc (+y)</b>. Mỗi chu trình <code>Q</code>: <i>Tiến 4 ô → Quay Phải 90° → Tiến 2 ô</i> (lặp <code>2025</code> lần!).',
    '👣 <b>Bước 1/4:</b> Khác bài trước, mỗi chu trình <code>Q</code> chỉ có <b>1 lệnh Quay Phải 90°</b>! Hết <code>Q₁</code>: tới <code>(2, 4)</code> nhìn Đông; hết <code>Q₂</code>: đi <code>(2,4) → (6,4) → (6,2)</code> nhìn Nam.',
    '🔎 <b>Bước 2/4:</b> Hết <code>Q₃</code>: đi <code>(6,2) → (6,−2) → (4,−2)</code> nhìn Tây; hết <code>Q₄</code>: đi <code>(4,−2) → (0,−2) → (0,0)</code> và quay lại nhìn hướng <b>Bắc</b> — khép kín chu kỳ <code>T = 4</code>!',
    '📐 <b>Bước 3/4:</b> Vì cứ <code>4</code> chu trình Robot lại trở về đúng trạng thái xuất phát <code>(0, 0)</code> hướng Bắc, ta lấy <code>2025</code> chia có dư cho <code>4</code>: <code>2025 = 4 × 506 + 1</code> (dư <code>1</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sau <code>2025</code> chu trình, Robot đứng đúng tại vị trí sau <code>Q₁</code> là <code>(2, 4)</code> ⇒ <code>x² + y² = 2² + 4² = 4 + 16 =</code> <b>20</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="g6-122-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Số chu trình Q thử nghiệm: <b id="g6-122-4-lbl" class="readout-mono">Q₀: (0, 0) Bắc</b></span>
          <input type="range" id="g6-122-4-sl" min="0" max="8" value="0" style="width:135px">
        </div>
        <div class="readout-box readout-mono" id="g6-122-4-info"></div>
      </div>
    `;
    const segs = [
      [[0, 0], [0, 4], [2, 4]],
      [[2, 4], [6, 4], [6, 2]],
      [[6, 2], [6, -2], [4, -2]],
      [[4, -2], [0, -2], [0, 0]]
    ];
    const endPos = [[0, 0, 'Bắc'], [2, 4, 'Đông'], [6, 2, 'Nam'], [4, -2, 'Tây']];
    const segClrs = ['#10b981', '#0ea5e9', '#d97706', '#7c3aed'];

    let st = 0, step = 0;
    const svg = el.querySelector('#g6-122-4-svg');
    const sl = el.querySelector('#g6-122-4-sl');

    function toPx(x, y) {
      return [81 + x * 19, 159 - y * 19];
    }

    function render() {
      let paths = '';
      const drawCnt = Math.min(4, step);
      for (let i = 0; i < drawCnt; i++) {
        const p = segs[i].map(([x, y]) => toPx(x, y).map(v => v.toFixed(1)).join(',')).join(' ');
        paths += `<polyline points="${p}" fill="none" stroke="${segClrs[i]}" stroke-width="2.6" stroke-linejoin="round"/>`;
      }
      const modIdx = step % 4;
      const [rx, ry, rDir] = endPos[modIdx];
      const [px, py] = toPx(rx, ry);
      const [ox, oy] = toPx(0, 0);
      const dist2 = rx * rx + ry * ry;

      const lines = st === 0 ? [
        { text: 'Xuất phát: (0,0) hướng Bắc', color: 'var(--fg)' },
        { text: 'Q: Tiến 4 → Phải 90° → Tiến 2', color: '#0ea5e9' },
        { text: 'Lặp lại Q đúng 2025 lần!', color: '#e11d48' },
        { text: 'Mỗi lần Q hướng xoay +90°', color: '#d97706' },
        { text: 'Tìm chu kỳ khép kín!', color: '#7c3aed' }
      ] : [
        { text: 'Q₁→(2,4) Đông • Q₂→(6,2) Nam', color: '#10b981' },
        { text: st >= 2 ? 'Q₃→(4,−2) Tây • Q₄→(0,0) Bắc' : 'Chạy tiếp Q₃, Q₄ khép vòng', color: '#0ea5e9' },
        { text: st >= 2 ? 'Chu kỳ khép kín: T = 4 lần' : '4 × 90° = 360° về hướng cũ', color: '#7c3aed' },
        { text: st >= 3 ? '2025 = 4 × 506 + 1 (dư 1)' : 'Lấy 2025 chia có dư cho 4', color: '#d97706' },
        { text: st >= 4 ? 'Đích = Q₁(2,4) ⇒ 2²+4² = 20' : `Q_${step}: (${rx},${ry}), x²+y²=${dist2}`, color: '#10b981' }
      ];

      svg.innerHTML = `
        <text x="260" y="21" text-anchor="middle" font-size="11.8" font-weight="900" fill="var(--fg)">Quỹ Đạo Chong Chóng Chu Kỳ 4 Của Robot (2025 ≡ 1 mod 4)</text>
        <rect x="20" y="36" width="236" height="224" rx="10" fill="var(--card)" stroke="var(--border)"/>
        <line x1="36" y1="${oy}" x2="236" y2="${oy}" stroke="var(--border)" stroke-dasharray="3,3"/>
        <line x1="${ox}" y1="48" x2="${ox}" y2="220" stroke="var(--border)" stroke-dasharray="3,3"/>
        ${paths}
        ${st >= 4 ? `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${py}" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,2"/>` : ''}
        <circle cx="${ox}" cy="${oy}" r="3.8" fill="var(--muted)"/>
        <circle cx="${px}" cy="${py}" r="5.8" fill="${st >= 4 && modIdx === 1 ? '#10b981' : '#e11d48'}" stroke="var(--card)" stroke-width="1.5"/>
        <text x="64" y="174" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--muted)">O(0,0)</text>
        ${step >= 1 ? `<text x="122" y="74" text-anchor="middle" font-size="9.8" font-weight="900" fill="#10b981">Q₁(2,4)</text>` : ''}
        <text x="138" y="244" text-anchor="middle" font-size="10.1" font-weight="800" fill="${st >= 4 ? '#10b981' : 'var(--fg)'}">${st >= 4 ? 'Q₂₀₂₅ ≡ Q₁(2,4) → x²+y² = 20' : `Sau ${step} lần: (${rx}, ${ry}) ${rDir}`}</text>
        ${rightPanel('ĐỒNG DƯ CHU KỲ (MOD 4)', '#7c3aed', lines, st === 0 ? 'Kéo 0..4 để thấy vòng kín!' : '506 vòng đầu về lại (0, 0)', st >= 4 ? 'Đáp số: x² + y² = 20' : (st === 0 ? 'Truy vết Q₁..Q₄' : `Q_${step} → (${rx}, ${ry})`), st >= 4 ? '#10b981' : '#d97706')}
      `;

      el.querySelector('#g6-122-4-lbl').textContent = st >= 4 && step === 5 ? 'Q₂₀₂₅ ≡ Q₁: (2, 4)' : `Q_${step}: (${rx}, ${ry}) ${rDir}`;
      el.querySelector('#g6-122-4-info').innerHTML = st === 0
        ? 'Mỗi chu trình Q xoay hướng Robot đi <code>90°</code> theo chiều kim đồng hồ, nên tổng 4 vectơ liên tiếp tự triệt tiêu về gốc <code>(0, 0)</code>!'
        : `Chu kỳ <code>T = 4</code> • <code>2025 = 4 × 506 + 1</code> nên vị trí cuối trùng khít <code>Q₁(2, 4)</code>${st >= 4 ? ' ⇒ <code>x² + y² = 2² + 4² =</code> <b>20</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      step = +sl.value;
      if (st === 0 && step > 0) st = step >= 4 ? 2 : 1;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      step = [0, 2, 4, 4, 5][s] || 0;
      sl.value = String(step);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  });
})();
