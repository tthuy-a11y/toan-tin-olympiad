/* ==========================================================================
   V33 — BATCH 3 (GRADE 8): 21 INTERACTIVE 5-STAGE SVG VISUALIZER UPGRADES
   Covers:
   • Primary: 302-1 (g8_sfft: 1/x + 1/y = 1/6 ⇔ (x−6)(y−6) = 36)
   • 20 Variants: 310-2, 311-2, 315-3, 315-4, 314-2, 314-4, 313-2, 316-2, 316-4,
     303-2, 303-3, 303-4, 307-2, 307-3, 307-4, 308-2, 308-4, 306-4, 304-3, 304-4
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

  function escSvg(str) {
    return String(str || '')
      .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+);)/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fitFs(rawText, maxFs, maxPx) {
    const len = Math.max(1, String(rawText || '').length);
    return Math.max(8.2, Math.min(maxFs, Math.floor((maxPx / (len * 0.56)) * 100) / 100));
  }

  function svgTxt(x, y, text, opts) {
    const o = opts || {};
    const fs = fitFs(text, o.size || 10.4, o.maxPx || 210);
    const anchor = o.anchor || 'middle';
    const weight = o.weight || 800;
    const fill = o.fill || 'var(--fg)';
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${fs}" font-weight="${weight}" fill="${fill}">${escSvg(text)}</text>`;
  }

  function svgTitle(titleText) {
    return svgTxt(260, 21, titleText, { size: 12, maxPx: 484, weight: 900, fill: 'var(--fg)' });
  }

  function leftPanelBg() {
    return `<rect x="14" y="34" width="246" height="230" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>`;
  }

  function renderInfoCard(header, lines, verdict, isFinal) {
    const ys = [77, 98, 119, 140, 173, 194, 215];
    let body = '';
    for (let i = 0; i < lines.length && i < 7; i++) {
      const row = lines[i];
      if (!row || !row.text) continue;
      body += svgTxt(389, ys[i], row.text, {
        size: row.size || 10.6,
        maxPx: 216,
        weight: row.weight || 800,
        fill: row.fill || 'var(--fg)'
      });
    }
    return `
      <rect x="272" y="34" width="234" height="230" rx="10" fill="var(--card)" stroke="var(--border)"/>
      ${svgTxt(389, 54, header, { size: 11.2, maxPx: 216, weight: 900, fill: '#d97706' })}
      ${body}
      <line x1="286" y1="155" x2="492" y2="155" stroke="var(--border)"/>
      ${svgTxt(389, 246, verdict, { size: 12.2, maxPx: 216, weight: 900, fill: isFinal ? '#10b981' : '#7c3aed' })}
    `;
  }

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function nCr(n, r) {
    if (r < 0 || r > n) return 0;
    const k = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= k; i++) res = (res * (n - k + i)) / i;
    return Math.round(res);
  }

  // ==========================================================================
  // 01. 302-1 (PRIMARY vizId: g8_sfft) — SIMON'S FAVORITE FACTORING TRICK
  //     1/x + 1/y = 1/6  <=>  (x - 6)(y - 6) = 36
  // ==========================================================================
  ECAP.g8_sfft = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhánh đường cong thực <code>1/x + 1/y = 1/6</code> (hay <code>xy − 6x − 6y = 0</code>), cần lọc các điểm tọa độ nguyên dương.',
    '👣 <b>Bước 1/4:</b> Kẻ hai đường tiệm cận <code>x = 6</code> và <code>y = 6</code> — vì <code>1/x &lt; 1/6</code> nên mọi nghiệm nguyên dương đều có <code>x &gt; 6, y &gt; 6</code>.',
    '🔎 <b>Bước 2/4:</b> Thủ thuật nhân tử Simon (SFFT) — cộng bù ô góc vuông <b>6 × 6 = 36</b> vào hai vế để đóng thành tích <code>(x − 6)(y − 6) = 36</code>!',
    '📐 <b>Bước 3/4:</b> Số <code>36 = 2² × 3²</code> có <code>(2+1)(2+1) = 9</code> ước dương ⇒ Xuất hiện các điểm lưới nguyên trên nhánh hyperbol!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phương trình có đúng <b>9 cặp nghiệm nguyên dương</b> (kéo thanh trượt để duyệt từng hình chữ nhật diện tích 36)!'
  ];

  REG.g8_sfft = function (el) {
    const pairs = [
      [1, 36], [2, 18], [3, 12], [4, 9], [6, 6],
      [9, 4], [12, 3], [18, 2], [36, 1]
    ];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-302-1-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔍 Cặp ước của 36: <b id="v33-302-1-lbl" class="readout-mono">(d₁, d₂) = (6, 6)</b></span>
          <input id="v33-302-1-sl" type="range" min="0" max="8" value="4" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-302-1-info"></div>
      </div>
    `;
    let st = 0, idx = 4;
    const svg = el.querySelector('#v33-302-1-svg'), sl = el.querySelector('#v33-302-1-sl');
    const sx = u => 36 + u * 4.7;
    const sy = v => 238 - v * 4.25;

    function render() {
      const [d1, d2] = pairs[idx];
      const xv = 6 + d1, yv = 6 + d2;

      let curveD = '';
      for (let i = 0; i <= 76; i++) {
        const u = 6.85 + i * 0.48;
        const v = (6 * u) / (u - 6);
        if (v > 43.2) continue;
        curveD += `${curveD ? 'L' : 'M'} ${sx(u).toFixed(1)} ${sy(v).toFixed(1)} `;
      }

      let grid = '';
      [0, 12, 24, 36].forEach(g => {
        grid += `<line x1="${sx(g)}" y1="50" x2="${sx(g)}" y2="238" stroke="var(--border)" stroke-width="0.7"/>`;
        grid += svgTxt(sx(g), 253, String(g), { size: 9.2, maxPx: 26, fill: 'var(--muted)' });
        if (g > 0) {
          grid += `<line x1="36" y1="${sy(g)}" x2="246" y2="${sy(g)}" stroke="var(--border)" stroke-width="0.7"/>`;
          grid += svgTxt(31, sy(g) + 3, String(g), { size: 9.2, maxPx: 20, anchor: 'end', fill: 'var(--muted)' });
        }
      });

      const asym = st >= 1 ? `
        <line x1="${sx(6)}" y1="48" x2="${sx(6)}" y2="238" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="36" y1="${sy(6)}" x2="246" y2="${sy(6)}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>
        ${svgTxt(sx(6) + 18, 56, 'x = 6', { size: 9.4, maxPx: 40, fill: '#d97706' })}
      ` : '';

      const sfftRects = st >= 2 ? `
        <rect x="${sx(0)}" y="${sy(6)}" width="${(sx(6) - sx(0)).toFixed(1)}" height="${(sy(0) - sy(6)).toFixed(1)}" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.4"/>
        <rect x="${sx(6)}" y="${sy(yv)}" width="${(sx(xv) - sx(6)).toFixed(1)}" height="${(sy(6) - sy(yv)).toFixed(1)}" fill="rgba(14,165,233,0.20)" stroke="#0ea5e9" stroke-width="1.7"/>
      ` : '';

      let pts = '';
      if (st >= 3) {
        pairs.forEach(([a, b], k) => {
          const px = sx(6 + a), py = sy(6 + b);
          const act = k === idx;
          pts += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${act ? 5.5 : 3.4}" fill="${act ? '#e11d48' : '#10b981'}" stroke="var(--card)" stroke-width="1.2"/>`;
        });
      } else {
        pts = `<circle cx="${sx(xv).toFixed(1)}" cy="${sy(yv).toFixed(1)}" r="4.8" fill="#7c3aed" stroke="var(--card)" stroke-width="1.3"/>`;
      }

      const tagX = xv > 26 ? sx(xv) - 8 : sx(xv) + 8;
      const tagAnchor = xv > 26 ? 'end' : 'start';
      const tagY = Math.max(70, Math.min(204, sy(yv) - 6));

      const card = renderInfoCard(
        'PHÂN TÍCH NHÂN TỬ SIMON (SFFT)',
        [
          { text: 'Phương trình: 1/x + 1/y = 1/6', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Quy đồng: xy − 6x − 6y = 0 (x,y > 6)' : 'Điều kiện nghiệm nguyên dương: x, y ≥ 1', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Cộng bù +36: (x − 6)(y − 6) = 36' : 'Tách nhân tử bằng cách cộng hằng số bù', fill: '#d97706' },
          { text: st >= 3 ? '36 = 2²·3² có (2+1)(2+1) ước dương' : 'Mỗi cặp ước của 36 ứng với 1 nghiệm', fill: 'var(--muted)' },
          { text: `Đang chọn: d₁ = ${d1}, d₂ = ${d2} (d₁·d₂ = 36)`, fill: '#7c3aed' },
          { text: `Nghiệm: (x, y) = (${xv}, ${yv})`, fill: '#10b981' },
          { text: `Thử lại: 1/${xv} + 1/${yv} = ${xv + yv}/${xv * yv} = 1/6 ✓`, fill: 'var(--fg)' }
        ],
        st === 4 ? '🎯 Đáp số: 9 cặp nghiệm nguyên dương!' : (st === 0 ? 'Khảo sát điểm nguyên trên hyperbol' : `Đang kiểm tra cặp #${idx + 1}: (${xv}, ${yv})`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Mô Hình Diện Tích SFFT (x − 6)(y − 6) = 36 & Lưới Điểm Hyperbol')}
        ${leftPanelBg()}
        ${grid}
        ${sfftRects}
        ${asym}
        <line x1="36" y1="238" x2="248" y2="238" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="36" y1="46" x2="36" y2="238" stroke="var(--fg)" stroke-width="1.3"/>
        <path d="${curveD}" fill="none" stroke="#0ea5e9" stroke-width="2.1"/>
        ${pts}
        ${svgTxt(tagX, tagY, `(${xv},${yv})`, { size: 9.8, maxPx: 68, anchor: tagAnchor, fill: st >= 3 ? '#e11d48' : '#7c3aed' })}
        ${st === 4 ? svgTxt(154, 88, 'Đủ 9 nút lưới nguyên!', { size: 10.2, maxPx: 140, fill: '#10b981' }) : ''}
        ${card}
      `;

      el.querySelector('#v33-302-1-lbl').textContent = `(${d1}, ${d2}) → (${xv}, ${yv})`;
      el.querySelector('#v33-302-1-info').innerHTML = st === 4
        ? `Cặp ước <code>#${idx + 1}/9</code>: <code>(x−6, y−6) = (${d1}, ${d2})</code> ⇒ <code>(x, y) = (${xv}, ${yv})</code> • Tổng cộng có đúng <b>9 cặp nghiệm</b>.`
        : `Đang thử <code>(x−6, y−6) = (${d1}, ${d2})</code> có diện tích <code>${d1} × ${d2} = 36</code> ⇒ <code>(x, y) = (${xv}, ${yv})</code>, kiểm tra <code>1/${xv} + 1/${yv} = 1/6</code>.`;
    }

    sl.addEventListener('input', () => {
      idx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      const preset = [4, 4, 3, 2, 1][s] ?? 4;
      idx = preset;
      sl.value = String(idx);
      render();
    };
    render();
  };

  // ==========================================================================
  // 02. 310-2 — HAGA'S ORIGAMI THEOREM ON 12x12 SQUARE
  // ==========================================================================
  regVar('310-2', 'Định Lý Haga Origami Trên Hình Vuông 12×12 Gấp Đỉnh C Chạm Cạnh Trên', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tờ giấy hình vuông <code>ABCD</code> cạnh <code>12 cm</code>; <code>M</code> là trung điểm cạnh trên <code>AD</code> (<code>AM = MD = 6</code>).',
    '👣 <b>Bước 1/4:</b> Gấp đỉnh dưới-phải <code>C</code> chạm khít vào <code>M</code> — trên cạnh phải xuất hiện <code>CE = ME = x</code> và <code>DE = 12 − x</code>!',
    '🔎 <b>Bước 2/4:</b> Giải Pythagore <code>6² + (12−x)² = x² ⇒ x = 7.5</code>: tam giác phải <code>△MDE</code> có 3 cạnh <code>(4.5, 6, 7.5) = 1.5×(3,4,5)</code>!',
    '📐 <b>Bước 3/4:</b> Góc vuông giấy tại <code>M</code> truyền tỉ lệ <code>3–4–5</code> sang tam giác trái <code>△MAF</code>: <code>AM = 6 ⇒ AF = 8, MF = 10</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chu vi tam giác <code>△MAF</code> là <b>6 + 8 + 10 = 24 cm</b> (bất biến Haga kỳ diệu trên mọi điểm chạm cạnh trên)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-310-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📐 Điểm chạm M trên AD: <b id="v33-310-2-lbl" class="readout-mono">AM = 6.0 cm</b></span>
          <input id="v33-310-2-sl" type="range" min="4" max="20" value="12" class="ctrl-slider" style="max-width:200px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-310-2-info"></div>
      </div>
    `;
    let st = 0, t = 6.0;
    const svg = el.querySelector('#v33-310-2-svg'), sl = el.querySelector('#v33-310-2-sl');
    const ox = 52, oy = 56, sc = 13.8;
    const px = u => ox + u * sc;
    const py = v => oy + v * sc;

    function render() {
      const md = 12 - t;
      const x = 6 + (md * md) / 24;
      const de = 12 - x;
      const af = (t * md) / de;
      const mf = Math.sqrt(t * t + af * af);
      const perim = t + af + mf;

      // Fold reflection of B(0,12) across perpendicular bisector of C(12,12) and M(t,0)
      const mx = (12 + t) / 2, my = 6;
      const nx = t - 12, ny = -12;
      const n2 = nx * nx + ny * ny;
      function reflectPt(ux, uy) {
        const dot = (ux - mx) * nx + (uy - my) * ny;
        return [ux - (2 * dot * nx) / n2, uy - (2 * dot * ny) / n2];
      }
      const Bp = reflectPt(0, 12);
      // Crease intersection G with bottom edge BC (v=12): (u - mx)*nx + (12 - my)*ny = 0
      const gu = Math.max(0, mx - ((12 - my) * ny) / nx);

      const flap = st >= 1 ? `
        <polygon points="${px(gu).toFixed(1)},${py(12)} ${px(12)},${py(12)} ${px(12)},${py(de).toFixed(1)}" fill="rgba(148,163,184,0.14)" stroke="var(--muted)" stroke-dasharray="3 3" stroke-width="1.2"/>
        <polygon points="${px(t).toFixed(1)},${py(0)} ${px(12)},${py(de).toFixed(1)} ${px(gu).toFixed(1)},${py(12)} ${px(Bp[0]).toFixed(1)},${py(Bp[1]).toFixed(1)}" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9" stroke-width="1.8"/>
        <line x1="${px(12)}" y1="${py(de).toFixed(1)}" x2="${px(gu).toFixed(1)}" y2="${py(12)}" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
      ` : '';

      const triR = st >= 2 ? `
        <polygon points="${px(t).toFixed(1)},${py(0)} ${px(12)},${py(0)} ${px(12)},${py(de).toFixed(1)}" fill="rgba(217,119,6,0.24)" stroke="#d97706" stroke-width="2"/>
      ` : '';

      const triL = st >= 3 ? `
        <polygon points="${px(0)},${py(0)} ${px(t).toFixed(1)},${py(0)} ${px(0)},${py(af).toFixed(1)}" fill="${st === 4 ? 'rgba(16,185,129,0.28)' : 'rgba(124,58,237,0.22)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="2.4"/>
      ` : '';

      const card = renderInfoCard(
        'ĐỊNH LÝ HAGA GẤP GIẤY ORIGAMI',
        [
          { text: `Hình vuông ABCD cạnh 12, AM = ${t.toFixed(1)}`, fill: 'var(--fg)' },
          { text: st >= 1 ? `Gấp C ≡ M ⇒ CE = ME = x, DE = 12−x` : `Trung điểm M chia AD: MD = ${md.toFixed(1)} cm`, fill: '#0ea5e9' },
          { text: st >= 2 ? `△MDE: (${de.toFixed(2)}, ${md.toFixed(1)}, ${x.toFixed(2)})` : 'Áp dụng Pythagore cho tam giác góc D', fill: '#d97706' },
          { text: st >= 3 ? '∠EMF = 90° ⇒ △MAF ∼ △EDM' : 'Góc giấy C gập lên tạo góc vuông tại M', fill: '#7c3aed' },
          { text: st >= 3 ? `Cạnh AF = ${af.toFixed(2)}, cạnh huyền MF = ${mf.toFixed(2)}` : 'Tỉ số đồng dạng truyền từ phải sang trái', fill: '#10b981' },
          { text: st >= 3 ? `Ba cạnh △MAF: (${t.toFixed(1)}, ${af.toFixed(1)}, ${mf.toFixed(1)})` : 'Đang dựng đường nếp gấp trung trực CM', fill: 'var(--fg)' },
          { text: st === 4 ? `Bất biến Haga: AM + AF + MF = ${perim.toFixed(1)} cm` : 'Quan sát hai tam giác vuông kề đỉnh M', fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: Chu vi △MAF = 24 cm!' : (st === 0 ? 'Thiết lập tờ giấy vuông cạnh 12 cm' : 'Tính ba cạnh của tam giác vuông △MAF'),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Định Lý Haga Origami Trên Hình Vuông 12 × 12 & Cặp Tam Giác Đồng Dạng')}
        ${leftPanelBg()}
        <rect x="${px(0)}" y="${py(0)}" width="${12 * sc}" height="${12 * sc}" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>
        ${flap}
        ${triR}
        ${triL}
        <circle cx="${px(t).toFixed(1)}" cy="${py(0)}" r="4.5" fill="#e11d48"/>
        ${svgTxt(px(0) - 10, py(0) - 4, 'A', { size: 10, maxPx: 20, fill: 'var(--fg)' })}
        ${svgTxt(px(12) + 10, py(0) - 4, 'D', { size: 10, maxPx: 20, fill: 'var(--fg)' })}
        ${svgTxt(px(0) - 10, py(12) + 12, 'B', { size: 10, maxPx: 20, fill: 'var(--fg)' })}
        ${svgTxt(px(12) + 10, py(12) + 12, 'C', { size: 10, maxPx: 20, fill: 'var(--fg)' })}
        ${svgTxt(px(t), py(0) - 7, 'M', { size: 10.2, maxPx: 24, fill: '#e11d48' })}
        ${st >= 1 ? `<circle cx="${px(12)}" cy="${py(de).toFixed(1)}" r="4" fill="#d97706"/>${svgTxt(px(12) + 11, py(de) + 4, 'E', { size: 9.8, maxPx: 20, fill: '#d97706' })}` : ''}
        ${st >= 3 ? `<circle cx="${px(0)}" cy="${py(af).toFixed(1)}" r="4.2" fill="#10b981"/>${svgTxt(px(0) - 11, py(af) + 4, 'F', { size: 9.8, maxPx: 20, fill: '#10b981' })}` : ''}
        ${svgTxt(135, 248, st >= 3 ? `△MAF: ${t.toFixed(1)} + ${af.toFixed(1)} + ${mf.toFixed(1)} cm` : `AM = ${t.toFixed(1)} cm, MD = ${md.toFixed(1)} cm`, { size: 10, maxPx: 220, fill: st === 4 ? '#10b981' : '#0ea5e9' })}
        ${card}
      `;

      el.querySelector('#v33-310-2-lbl').textContent = `AM = ${t.toFixed(1)} cm`;
      el.querySelector('#v33-310-2-info').innerHTML = st >= 3
        ? `Tại <code>AM = ${t.toFixed(1)} cm</code>: <code>DE = ${de.toFixed(2)}</code>, <code>AF = ${af.toFixed(2)}</code>, <code>MF = ${mf.toFixed(2)}</code>${st === 4 ? ` ⇒ Chu vi <code>P(△MAF) =</code> <b>${perim.toFixed(1)} cm</b>!` : '.'}`
        : `Đang đặt điểm chạm <code>M</code> cách <code>A</code> đoạn <code>${t.toFixed(1)} cm</code> (<code>MD = ${md.toFixed(1)} cm</code>). Bấm từng bước để giải nếp gấp Origami!`;
    }

    sl.addEventListener('input', () => {
      t = parseInt(sl.value, 10) * 0.5;
      if (st < 1) st = 1;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      t = 6.0;
      sl.value = '12';
      render();
    };
    render();
  });

  // ==========================================================================
  // 03. 311-2 — KENDALL'S 3-CYCLE FORMULA IN 7-PLAYER TOURNAMENT [5,4,4,3,2,2,1]
  // ==========================================================================
  regVar('311-2', 'Định Lý Kendall Đếm Bộ Ba Thắng Vòng Tròn Trong Giải Đấu 7 Người', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giải đấu 7 người (<code>C(7,3) = 35</code> bộ ba) có số trận thắng lần lượt là <code>[5, 4, 4, 3, 2, 2, 1]</code>.',
    '👣 <b>Bước 1/4:</b> Mọi bộ 3 người chỉ rơi vào 2 loại: <b>Bắc cầu</b> (có 1 người thắng cả 2) hoặc <b>Vòng tròn</b> (<code>X → Y → Z → X</code>)!',
    '🔎 <b>Bước 2/4:</b> Người thắng <code>w</code> trận đứng đầu đúng <code>C(w, 2)</code> bộ ba Bắc cầu: <code>10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</code> bộ!',
    '📐 <b>Bước 3/4:</b> Lấy tổng không gian mẫu <code>C(7, 3) = 35</code> trừ đi <code>27</code> bộ ba Bắc cầu!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có chính xác <b>35 − 27 = 8 bộ ba thắng vòng tròn</b>!'
  ], function (el) {
    // Exact 7-player tournament matrix with wins [5, 4, 4, 3, 2, 2, 1]
    const winsList = [5, 4, 4, 3, 2, 2, 1];
    const adj = Array.from({ length: 7 }, (_, i) =>
      Array.from({ length: 7 }, (__, j) => (i !== j && i < j ? 1 : 0))
    );
    adj[0][6] = 0; adj[6][0] = 1;
    adj[1][5] = 0; adj[5][1] = 1;

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-311-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🏸 Soi vận động viên: <b id="v33-311-2-lbl" class="readout-mono">VĐV #1 (5 thắng)</b></span>
          <input id="v33-311-2-sl" type="range" min="0" max="6" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-311-2-info"></div>
      </div>
    `;
    let st = 0, pIdx = 0;
    const svg = el.querySelector('#v33-311-2-svg'), sl = el.querySelector('#v33-311-2-sl');

    const cx = 136, cy = 142, rad = 74;
    const pts = Array.from({ length: 7 }, (_, k) => {
      const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 7;
      return [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
    });

    function render() {
      const w = winsList[pIdx];
      const transP = nCr(w, 2);

      let edges = '';
      for (let i = 0; i < 7; i++) {
        for (let j = i + 1; j < 7; j++) {
          edges += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="var(--border)" stroke-width="0.9"/>`;
        }
      }

      let highlight = '';
      if (st === 1) {
        // Show sample cycle 0 -> 2 -> 6 -> 0
        [[0, 2], [2, 6], [6, 0]].forEach(([u, v]) => {
          highlight += `<line x1="${pts[u][0].toFixed(1)}" y1="${pts[u][1].toFixed(1)}" x2="${pts[v][0].toFixed(1)}" y2="${pts[v][1].toFixed(1)}" stroke="#e11d48" stroke-width="2.4"/>`;
        });
      } else if (st === 2 || st === 3) {
        for (let j = 0; j < 7; j++) {
          if (adj[pIdx][j]) {
            highlight += `<line x1="${pts[pIdx][0].toFixed(1)}" y1="${pts[pIdx][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="#0ea5e9" stroke-width="2.3"/>`;
          }
        }
      } else if (st === 4) {
        // Highlight two representative cyclic triangles {0,2,6} and {1,3,5}
        highlight += `<polygon points="${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} ${pts[2][0].toFixed(1)},${pts[2][1].toFixed(1)} ${pts[6][0].toFixed(1)},${pts[6][1].toFixed(1)}" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2.2"/>`;
        highlight += `<polygon points="${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)} ${pts[3][0].toFixed(1)},${pts[3][1].toFixed(1)} ${pts[5][0].toFixed(1)},${pts[5][1].toFixed(1)}" fill="rgba(225,29,72,0.16)" stroke="#e11d48" stroke-width="2"/>`;
      }

      let nodes = '';
      for (let k = 0; k < 7; k++) {
        const isSel = (st === 2 || st === 3) && k === pIdx;
        const fill = isSel ? '#d97706' : (st === 4 ? '#10b981' : '#0ea5e9');
        nodes += `<circle cx="${pts[k][0].toFixed(1)}" cy="${pts[k][1].toFixed(1)}" r="${isSel ? 15 : 13}" fill="var(--card)" stroke="${fill}" stroke-width="2.3"/>`;
        nodes += svgTxt(pts[k][0], pts[k][1] + 3.5, `${k + 1}:${winsList[k]}`, { size: 8.8, maxPx: 24, fill: 'var(--fg)' });
      }

      const card = renderInfoCard(
        'PHÂN LOẠI BỘ BA ĐỊNH LÝ KENDALL',
        [
          { text: '7 VĐV đấu vòng tròn: C(7,2) = 21 trận', fill: 'var(--fg)' },
          { text: 'Tổng số bộ ba: C(7,3) = 35 bộ ba', fill: '#0ea5e9' },
          { text: st >= 1 ? 'Bộ Bắc cầu: có đúng 1 người thắng cả 2' : ' dãy thắng w = [5, 4, 4, 3, 2, 2, 1]', fill: '#7c3aed' },
          { text: st >= 2 ? `VĐV #${pIdx + 1} (w=${w}) tạo C(${w},2) = ${transP} bộ Bắc cầu` : 'Người thắng w trận cầm đầu C(w,2) bộ', fill: '#d97706' },
          { text: st >= 2 ? '∑C(wᵢ,2) = 10 + 6 + 6 + 3 + 1 + 1 + 0' : 'Đếm theo đỉnh thống trị không trùng lặp', fill: 'var(--fg)' },
          { text: st >= 3 ? 'Tổng bộ ba Bắc cầu = 27 bộ' : 'Mỗi bộ Bắc cầu được đếm đúng 1 lần', fill: '#0ea5e9' },
          { text: st === 4 ? 'Số vòng thắng 3 = 35 − 27 = 8 vòng' : 'Phần bù trong 35 bộ là vòng X→Y→Z→X', fill: st === 4 ? '#10b981' : 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: 8 bộ ba thắng vòng tròn!' : (st === 0 ? 'Đồ thị giải đấu 7 người (nhãn VĐV:thắng)' : `VĐV #${pIdx + 1} cầm đầu ${transP} bộ ba Bắc cầu`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Định Lý Kendall Trên Đồ Thị Giải Đấu 7 Người [5, 4, 4, 3, 2, 2, 1]')}
        ${leftPanelBg()}
        ${edges}
        ${highlight}
        ${nodes}
        ${svgTxt(136, 249, st >= 3 ? 'Tổng Bắc cầu: 10+6+6+3+1+1+0 = 27 / 35' : `Đang soi VĐV #${pIdx + 1}: thắng ${w} trận → C(${w},2) = ${transP}`, { size: 9.6, maxPx: 226, fill: st === 4 ? '#10b981' : '#d97706' })}
        ${card}
      `;

      el.querySelector('#v33-311-2-lbl').textContent = `VĐV #${pIdx + 1} (${w} thắng → C(${w},2)=${transP})`;
      el.querySelector('#v33-311-2-info').innerHTML = `VĐV <code>#${pIdx + 1}</code> thắng <code>${w}</code> người nên đứng đầu đúng <code>C(${w}, 2) = ${transP}</code> bộ ba Bắc cầu${st === 4 ? ` • Toàn giải có <code>35 − 27 =</code> <b>8 bộ ba vòng tròn</b>!` : '.'}`;
    }

    sl.addEventListener('input', () => {
      pIdx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      pIdx = [0, 0, 0, 1, 0][s] || 0;
      sl.value = String(pIdx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 04. 315-3 — GCD OF MERSENNE NUMBERS: GCD(2^30 - 1, 2^18 - 1)
  // ==========================================================================
  regVar('315-3', 'Thuật Toán Euclid Trên Dãy Bit Nhị Phân Của Hai Số Mersenne', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ở hệ nhị phân, <code>2³⁰ − 1</code> là dãy <b>30 chữ số 1</b>, còn <code>2¹⁸ − 1</code> là dãy <b>18 chữ số 1</b>!',
    '👣 <b>Bước 1/4:</b> Cắt bớt khối 18 chữ số 1 ở đầu của dãy 30 chữ số 1: <code>(2³⁰ − 1) − 2¹²(2¹⁸ − 1) = 2¹² − 1</code> (còn lại <b>12 chữ số 1</b>)!',
    '🔎 <b>Bước 2/4:</b> Lặp tiếp phép trừ dãy bit 1: từ <code>(18 chữ số 1, 12 chữ số 1)</code> rút xuống còn <code>(12 chữ số 1, 6 chữ số 1)</code>!',
    '📐 <b>Bước 3/4:</b> Dãy <code>12 chữ số 1</code> chia hết chẵn cho dãy <code>6 chữ số 1</code> (<code>111111111111₂ = 111111₂ × 1000001₂</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thuật toán Euclid diễn ra song song trên số mũ <code>ƯCLN(30, 18) = 6</code> ⇒ Đáp số <b>2⁶ − 1 = 63</b> (<code>111111₂</code>)!'
  ], function (el) {
    const bOpts = [6, 10, 12, 15, 18, 20, 24];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-315-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>💻 Chọn số mũ thứ hai b (với a = 30): <b id="v33-315-3-lbl" class="readout-mono">b = 18</b></span>
          <input id="v33-315-3-sl" type="range" min="0" max="6" value="4" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-315-3-info"></div>
      </div>
    `;
    let st = 0, bIdx = 4;
    const svg = el.querySelector('#v33-315-3-svg'), sl = el.querySelector('#v33-315-3-sl');

    function drawBitRow(x0, y0, len, g, activeLen, paletteMode) {
      const cw = 7.2, ch = 16;
      let out = '';
      const cols = ['#0ea5e9', '#10b981', '#d97706', '#7c3aed', '#e11d48'];
      for (let i = 0; i < len; i++) {
        const blk = Math.floor(i / g);
        let fill = 'rgba(14,165,233,0.22)', stroke = '#0ea5e9';
        if (paletteMode === 'peel' && i < len - activeLen) {
          fill = 'rgba(148,163,184,0.14)';
          stroke = 'var(--border)';
        } else if (paletteMode === 'blocks') {
          const c = cols[blk % cols.length];
          fill = c === '#10b981' ? 'rgba(16,185,129,0.26)' : (c === '#d97706' ? 'rgba(217,119,6,0.24)' : 'rgba(14,165,233,0.24)');
          stroke = c;
        }
        out += `<rect x="${(x0 + i * cw).toFixed(1)}" y="${y0}" width="${cw - 1}" height="${ch}" rx="1.8" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
      }
      return out;
    }

    function render() {
      const a = 30, b = bOpts[bIdx];
      const g = gcd(a, b);
      const ans = Math.pow(2, g) - 1;
      const r1 = a % b;

      const mode = st >= 3 ? 'blocks' : (st >= 1 ? 'peel' : 'plain');
      const remA = st === 0 ? a : (st === 1 ? (r1 || g) : g);
      const remB = st <= 1 ? b : g;

      const rowA = drawBitRow(24, 68, a, g, remA, mode);
      const rowB = drawBitRow(24, 114, b, g, remB, mode);
      const rowG = st >= 2 ? drawBitRow(24, 166, g, g, g, 'blocks') : '';

      const card = renderInfoCard(
        'EUCLID TRÊN SỐ MERSENNE 2ⁿ − 1',
        [
          { text: `A = 2³⁰ − 1 (dãy 30 bit 1 nhị phân)`, fill: 'var(--fg)' },
          { text: `B = 2^${b} − 1 (dãy ${b} bit 1 nhị phân)`, fill: '#0ea5e9' },
          { text: st >= 1 ? `(2³⁰−1) − 2^${a - b}(2^${b}−1) = 2^${a - b} − 1` : 'Trừ dịch trái bit khử khối bit 1 ở đầu', fill: '#d97706' },
          { text: st >= 2 ? `Hạ bậc Euclid: (30, ${b}) → (${b}, ${r1}) → ${g}` : 'Mỗi bước chia dãy bit = chia có dư số mũ', fill: '#7c3aed' },
          { text: st >= 3 ? `Cả 30 và ${b} đều lát khít bởi khối ${g} bit 1` : 'Tìm khối bit 1 dài nhất lát kín cả A, B', fill: '#10b981' },
          { text: st >= 3 ? `ƯCLN(30, ${b}) = ${g} chữ số 1 liên tiếp` : `Đang xét cặp độ dài bit (30, ${b})`, fill: 'var(--fg)' },
          { text: st === 4 ? `Giá trị thập phân: 2^${g} − 1 = ${ans}` : 'Định lý: ƯCLN(2ᵃ−1, 2ᵇ−1) = 2^{ƯCLN(a,b)}−1', fill: st === 4 ? '#10b981' : 'var(--muted)' }
        ],
        st === 4 ? `🎯 Đáp số: 2^${g} − 1 = ${ans}!` : (st === 0 ? `So sánh hai băng bit 1 độ dài 30 và ${b}` : `Khối ước chung cơ sở dài ${g} bit 1`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Thuật Toán Euclid Nhị Phân Cho Hai Số Dạng Mersenne 2ᵃ − 1')}
        ${leftPanelBg()}
        ${svgTxt(26, 60, `A = 2³⁰ − 1 (30 chữ số 1)`, { size: 9.6, maxPx: 210, anchor: 'start', fill: 'var(--fg)' })}
        ${rowA}
        ${svgTxt(26, 106, `B = 2^${b} − 1 (${b} chữ số 1)`, { size: 9.6, maxPx: 210, anchor: 'start', fill: '#0ea5e9' })}
        ${rowB}
        ${st >= 2 ? svgTxt(26, 158, `Khối ƯCLN: ${g} chữ số 1 = 2^${g} − 1`, { size: 9.8, maxPx: 216, anchor: 'start', fill: '#10b981' }) : ''}
        ${rowG}
        <rect x="24" y="202" width="224" height="48" rx="8" fill="var(--card)" stroke="var(--border)"/>
        ${svgTxt(136, 221, st >= 1 ? `Euclid mũ: ƯCLN(30, ${b}) = ${g}` : 'Mỗi số 2ⁿ − 1 gồm đúng n bit 1', { size: 10, maxPx: 210, fill: '#d97706' })}
        ${svgTxt(136, 241, st === 4 ? `Khối chung: ${'1'.repeat(Math.min(12, g))}₂ = ${ans}` : (st >= 2 ? `Chia khít: 30 = ${30 / g}×${g} và ${b} = ${b / g}×${g}` : 'Chuẩn bị cắt bớt khối bit 1 đầu tiên'), { size: 9.8, maxPx: 210, fill: st === 4 ? '#10b981' : '#7c3aed' })}
        ${card}
      `;

      el.querySelector('#v33-315-3-lbl').textContent = `b = ${b} (ƯCLN(30,${b}) = ${g})`;
      el.querySelector('#v33-315-3-info').innerHTML = st === 4
        ? `Với <code>a = 30, b = ${b}</code>: <code>ƯCLN(30, ${b}) = ${g}</code> ⇒ <code>ƯCLN(2³⁰−1, 2^${b}−1) = 2^${g} − 1 =</code> <b>${ans}</b>.`
        : `Đang đối chiếu dãy <code>30</code> bit 1 và dãy <code>${b}</code> bit 1 (ước chung độ dài khối là <code>ƯCLN(30, ${b}) = ${g}</code> bit).`;
    }

    sl.addEventListener('input', () => {
      bIdx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      bIdx = 4;
      sl.value = '4';
      render();
    };
    render();
  });

  // ==========================================================================
  // 05. 315-4 — FIBONACCI 89 x 55 GREEDY SQUARE TILING (EUCLIDEAN SPIRAL)
  // ==========================================================================
  regVar('315-4', 'Cắt Lát Tham Lam Hình Chữ Nhật Fibonacci 89 × 55 Theo Xoắn Ốc Euclid', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình chữ nhật Fibonacci <code>89 × 55</code> (<code>F₁₁ × F₁₀</code>); mỗi bước cắt ra hình vuông lớn nhất có thể bằng cạnh ngắn hiện tại!',
    '👣 <b>Bước 1/4:</b> Nhát #1 &amp; #2: cắt vuông <code>55 × 55</code> (còn <code>55 × 34</code>), cắt tiếp vuông <code>34 × 34</code> (còn <code>34 × 21</code>)!',
    '🔎 <b>Bước 2/4:</b> Nhát #3, #4, #5: chuỗi Fibonacci lùi đều mỗi nhịp 1 thương số <code>q = 1</code>: cắt các vuông cạnh <code>21</code>, <code>13</code>, <code>8</code>!',
    '📐 <b>Bước 3/4:</b> Nhát #6, #7, #8: xoắn ốc thu vào tâm với các hình vuông cạnh <code>5</code>, <code>3</code>, <code>2</code> (còn mảnh cuối <code>2 × 1</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mảnh <code>2 × 1</code> tách nốt thành <b>2 hình vuông 1 × 1</b> (do <code>2 ÷ 1 = 2</code>!) ⇒ Tổng cộng <code>8 + 2 =</code> <b>10 hình vuông</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-315-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>✂️ Số mảnh hình vuông đã cắt: <b id="v33-315-4-lbl" class="readout-mono">0 mảnh</b></span>
          <input id="v33-315-4-sl" type="range" min="0" max="10" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-315-4-info"></div>
      </div>
    `;
    let st = 0, cutK = 0;
    const svg = el.querySelector('#v33-315-4-svg'), sl = el.querySelector('#v33-315-4-sl');

    // Precompute exact 10 spiral squares inside [0..89] x [0..55]
    const squares = [];
    (function buildSpiral() {
      let x = 0, y = 0, w = 89, h = 55, dir = 0;
      while (w > 0 && h > 0) {
        const s = Math.min(w, h);
        squares.push({ x, y, s });
        if (w >= h) {
          if (dir % 4 === 0) x += s;
          w -= s;
        } else {
          if (dir % 4 === 1) y += s;
          h -= s;
        }
        dir++;
      }
    })();

    const remAfter = [
      '89 × 55', '55 × 34', '34 × 21', '21 × 13', '13 × 8',
      '8 × 5', '5 × 3', '3 × 2', '2 × 1', '1 × 1', '0 (Đã cắt hết!)'
    ];

    function render() {
      const ox = 26, oy = 56, sc = 2.46;
      const strokes = ['#0ea5e9', '#d97706', '#10b981', '#7c3aed', '#e11d48'];
      const fills = [
        'rgba(14,165,233,0.22)', 'rgba(217,119,6,0.22)', 'rgba(16,185,129,0.24)',
        'rgba(124,58,237,0.22)', 'rgba(225,29,72,0.22)'
      ];

      let sqSvg = '';
      for (let i = 0; i < cutK; i++) {
        const q = squares[i];
        const rx = ox + q.x * sc, ry = oy + q.y * sc, rw = q.s * sc;
        sqSvg += `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rw.toFixed(1)}" fill="${fills[i % 5]}" stroke="${strokes[i % 5]}" stroke-width="1.4"/>`;
        if (q.s >= 13) {
          sqSvg += svgTxt(rx + rw / 2, ry + rw / 2 + 3.5, `${q.s}²`, { size: q.s >= 34 ? 10.5 : 8.8, maxPx: rw - 4, fill: strokes[i % 5] });
        }
      }

      const cutSizes = squares.slice(0, cutK).map(q => q.s).join(', ') || 'Chưa cắt';

      const card = renderInfoCard(
        'XOẮN ỐC EUCLID — HÌNH CHỮ NHẬT VÀNG',
        [
          { text: 'Tấm kính gốc: F₁₁ × F₁₀ = 89 × 55 cm', fill: 'var(--fg)' },
          { text: st >= 1 ? '89 = 1·55 + 34 ; 55 = 1·34 + 21' : 'Quy tắc: luôn cắt vuông theo cạnh ngắn', fill: '#0ea5e9' },
          { text: st >= 2 ? '34=1·21+13 ; 21=1·13+8 ; 13=1·8+5' : 'Tổng các thương Euclid = tổng số hình vuông', fill: '#d97706' },
          { text: st >= 3 ? '8 = 1·5 + 3 ; 5 = 1·3 + 2 ; 3 = 1·2 + 1' : '8 bước đầu mỗi bước chỉ ra đúng 1 vuông', fill: '#7c3aed' },
          { text: st === 4 ? 'Bước cuối: 2 = 2·1 + 0 (ra 2 vuông 1×1!)' : `Đã cắt ${cutK} mảnh: [${cutSizes}]`, fill: '#10b981' },
          { text: `Phần kính còn lại: ${remAfter[cutK]}`, fill: 'var(--fg)' },
          { text: st === 4 ? 'Tổng thương: 1+1+1+1+1+1+1+1 + 2 = 10' : 'Kéo thanh trượt để xem xoắn ốc thu nhỏ', fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: 10 mảnh hình vuông!' : (st === 0 ? 'Tấm kính Fibonacci 89 × 55 ban đầu' : `Đã tách ${cutK} hình vuông trên xoắn ốc`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Cắt Lát Tham Lam Hình Chữ Nhật Fibonacci 89 × 55 Theo Thuật Toán Euclid')}
        ${leftPanelBg()}
        <rect x="${ox}" y="${oy}" width="${(89 * sc).toFixed(1)}" height="${(55 * sc).toFixed(1)}" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>
        ${sqSvg}
        ${svgTxt(136, 49, 'Chiều dài 89 cm (F₁₁)', { size: 9.6, maxPx: 180, fill: 'var(--fg)' })}
        <rect x="24" y="206" width="224" height="46" rx="8" fill="var(--card)" stroke="var(--border)"/>
        ${svgTxt(136, 224, `Đã cắt: ${cutK} hình vuông`, { size: 10, maxPx: 206, fill: '#0ea5e9' })}
        ${svgTxt(136, 243, `Mảnh dư hiện tại: ${remAfter[cutK]}`, { size: 9.8, maxPx: 206, fill: cutK === 10 ? '#10b981' : '#d97706' })}
        ${card}
      `;

      el.querySelector('#v33-315-4-lbl').textContent = `${cutK} mảnh (dư: ${remAfter[cutK]})`;
      el.querySelector('#v33-315-4-info').innerHTML = `Đã cắt <code>${cutK}</code> hình vuông: <code>[${cutSizes}]</code> • Phần còn lại: <code>${remAfter[cutK]}</code>${st === 4 ? ' • Bẫy bước cuối <code>2 ÷ 1 = 2</code> cho tổng <b>10 hình vuông</b>!' : '.'}`;
    }

    sl.addEventListener('input', () => {
      cutK = parseInt(sl.value, 10);
      if (st === 0 && cutK > 0) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      cutK = [0, 2, 5, 8, 10][s] ?? 0;
      sl.value = String(cutK);
      render();
    };
    render();
  });

  // ==========================================================================
  // 06. 314-2 — MAXIMAL PLANAR GRAPH ON V = 12 STATIONS (E <= 3V - 6)
  // ==========================================================================
  regVar('314-2', 'Đồ Thị Phẳng Cực Đại & Tam Giác Hóa Tuyến Cáp Giữa 12 Trạm', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên mặt phẳng có <code>V = 12</code> trạm nghiên cứu; cần xây nhiều tuyến cáp nối đôi một nhất mà không có hai tuyến nào cắt nhau!',
    '👣 <b>Bước 1/4:</b> Khi số cạnh đạt cực đại, mọi miền mặt phẳng <code>F</code> (kể cả miền vô hạn bên ngoài) đều phải bị chia kín thành các <b>tam giác (3 cạnh)</b>!',
    '🔎 <b>Bước 2/4:</b> Đếm đôi cặp (Mặt, Cạnh): mỗi mặt có <code>≥ 3</code> cạnh biên và mỗi cạnh ngăn cách đúng <code>2</code> mặt ⇒ <b>3F ≤ 2E ⇔ F ≤ 2E/3</b>!',
    '📐 <b>Bước 3/4:</b> Thay <code>F ≤ 2E/3</code> vào Euler <code>2 = V − E + F ≤ V − E/3</code> ⇒ <b>E ≤ 3V − 6 = 3(12) − 6 = 30</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dựng thực tế đồ thị bánh xe kép (2 trạm cực nối 10 trạm xích đạo: <code>10 + 10 + 10 = 30</code>) ⇒ Tối đa <b>30 tuyến</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-314-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🛰️ Số trạm nghiên cứu V: <b id="v33-314-2-lbl" class="readout-mono">V = 12</b></span>
          <input id="v33-314-2-sl" type="range" min="4" max="12" value="12" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-314-2-info"></div>
      </div>
    `;
    let st = 0, V = 12;
    const svg = el.querySelector('#v33-314-2-svg'), sl = el.querySelector('#v33-314-2-sl');

    function render() {
      const m = V - 2; // equatorial stations
      const eMax = 3 * V - 6;
      const fMax = 2 * V - 4;
      const north = [136, 56], south = [136, 206];
      const eq = Array.from({ length: m }, (_, i) => [
        34 + (i * 204) / Math.max(1, m - 1),
        131
      ]);

      let faces = '', lines = '';
      if (st >= 1) {
        for (let i = 0; i < m - 1; i++) {
          if (st >= 2 || i < 3) {
            faces += `<polygon points="${north[0]},${north[1]} ${eq[i][0].toFixed(1)},${eq[i][1]} ${eq[i + 1][0].toFixed(1)},${eq[i + 1][1]}" fill="rgba(14,165,233,0.13)"/>`;
            faces += `<polygon points="${south[0]},${south[1]} ${eq[i][0].toFixed(1)},${eq[i][1]} ${eq[i + 1][0].toFixed(1)},${eq[i + 1][1]}" fill="rgba(16,185,129,0.12)"/>`;
          }
          lines += `<line x1="${eq[i][0].toFixed(1)}" y1="${eq[i][1]}" x2="${eq[i + 1][0].toFixed(1)}" y2="${eq[i + 1][1]}" stroke="#0ea5e9" stroke-width="1.8"/>`;
        }
        for (let i = 0; i < m; i++) {
          if (st >= 2 || i <= 3) {
            lines += `<line x1="${north[0]}" y1="${north[1]}" x2="${eq[i][0].toFixed(1)}" y2="${eq[i][1]}" stroke="#7c3aed" stroke-width="1.3"/>`;
            lines += `<line x1="${south[0]}" y1="${south[1]}" x2="${eq[i][0].toFixed(1)}" y2="${eq[i][1]}" stroke="#10b981" stroke-width="1.3"/>`;
          }
        }
        if (st >= 3) {
          // Outer closing equatorial arc around South so all 2m faces (including outer) are triangles
          lines += `<path d="M ${eq[0][0].toFixed(1)} ${eq[0][1]} Q 136 254 ${eq[m - 1][0].toFixed(1)} ${eq[m - 1][1]}" fill="none" stroke="#d97706" stroke-width="1.8"/>`;
        }
      }

      let dots = `
        <circle cx="${north[0]}" cy="${north[1]}" r="5.5" fill="#e11d48"/>
        <circle cx="${south[0]}" cy="${south[1]}" r="5.5" fill="#e11d48"/>
      `;
      eq.forEach(p => {
        dots += `<circle cx="${p[0].toFixed(1)}" cy="${p[1]}" r="4.2" fill="#0ea5e9" stroke="var(--card)" stroke-width="1"/>`;
      });

      const card = renderInfoCard(
        'CẬN TRÊN ĐỒ THỊ PHẲNG E ≤ 3V − 6',
        [
          { text: `Số đỉnh hiện tại: V = ${V} trạm`, fill: 'var(--fg)' },
          { text: st >= 1 ? 'Cực đại cạnh ⇔ mọi miền đều là tam giác' : 'Yêu cầu: cáp nối thẳng/cong không cắt nhau', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Đếm cạnh-mặt: 3F ≤ 2E ⇔ F ≤ 2E/3' : 'Nếu còn đa giác ≥ 4 cạnh thì nối thêm chéo', fill: '#d97706' },
          { text: st >= 3 ? 'Euler: 2 = V − E + F ≤ V − E/3' : 'Mỗi cạnh kề đúng 2 miền mặt phẳng', fill: '#7c3aed' },
          { text: st >= 3 ? `Suy ra: E ≤ 3V − 6 = 3(${V}) − 6 = ${eMax}` : 'Kết hợp bất đẳng thức mặt với Euler', fill: '#10b981' },
          { text: st >= 3 ? `Số miền tam giác: F = 2V − 4 = ${fMax}` : `Hai cực nối vành xích đạo ${m} trạm`, fill: 'var(--fg)' },
          { text: st === 4 ? `Kiểm tra Euler: ${V} − ${eMax} + ${fMax} = 2 ✓` : 'Thử kéo thanh trượt V từ 4 đến 12 trạm', fill: 'var(--muted)' }
        ],
        st === 4 ? `🎯 Đáp số: Tối đa ${eMax} tuyến cáp!` : (st === 0 ? `${V} trạm độc lập trước khi nối cáp` : `Tam giác hóa phẳng cho V = ${V} trạm`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Tam Giác Hóa Đồ Thị Phẳng Cực Đại & Định Lý Euler V − E + F = 2')}
        ${leftPanelBg()}
        ${faces}
        ${lines}
        ${dots}
        ${svgTxt(136, 46, 'Cực Bắc', { size: 9.2, maxPx: 80, fill: '#e11d48' })}
        ${svgTxt(136, 253, st >= 3 ? `Bánh xe kép: ${m} + ${m} + ${m} = ${eMax} cạnh` : `V = ${V} trạm (2 cực + ${m} trạm xích đạo)`, { size: 9.6, maxPx: 226, fill: st === 4 ? '#10b981' : 'var(--fg)' })}
        ${card}
      `;

      el.querySelector('#v33-314-2-lbl').textContent = `V = ${V}`;
      el.querySelector('#v33-314-2-info').innerHTML = st >= 3
        ? `Với <code>V = ${V}</code> trạm: tam giác hóa cực đại có <code>F = ${fMax}</code> mặt tam giác và <code>E_max = 3(${V}) − 6 =</code> <b>${eMax} tuyến cáp</b>.`
        : `Đang khảo sát mạng phẳng gồm <code>V = ${V}</code> trạm nghiên cứu (2 cực và ${m} trạm trên đường xích đạo).`;
    }

    sl.addEventListener('input', () => {
      V = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      V = 12;
      sl.value = '12';
      render();
    };
    render();
  });

  // ==========================================================================
  // 07. 314-4 — TRUNCATED CUBE (8 CORNERS CUT): V + E + F & EULER INVARIANT
  // ==========================================================================
  regVar('314-4', 'Khối Lập Phương Cụt Chặt Phẳng 8 Đỉnh & Bất Biến Đặc Trưng Euler', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khối lập phương gốc có <code>V₀ = 8</code> đỉnh, <code>E₀ = 12</code> cạnh, <code>F₀ = 6</code> mặt vuông (<code>8 − 12 + 6 = 2</code>).',
    '👣 <b>Bước 1/4:</b> Cắt vát mỗi đỉnh (nhát cắt nhỏ chưa chạm trung điểm cạnh): mỗi đỉnh cũ biến thành <b>1 mặt tam giác mới</b> có <b>3 đỉnh mới</b> ⇒ <code>V = 8 × 3 = 24</code>!',
    '🔎 <b>Bước 2/4:</b> Đếm số mặt <code>F</code>: giữ nguyên <code>6</code> mặt cũ (nay thành 6 hình bát giác) cộng thêm <code>8</code> mặt tam giác ở 8 góc ⇒ <code>F = 6 + 8 = 14</code>!',
    '📐 <b>Bước 3/4:</b> Đếm số cạnh <code>E</code>: <code>12</code> cạnh gốc bị xén hai đầu vẫn còn nguyên 12 đoạn giữa, cộng <code>8 × 3 = 24</code> cạnh tam giác mới ⇒ <code>E = 12 + 24 = 36</code> (<code>24 − 36 + 14 = 2</code> ✓)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng đặc trưng tổ hợp của khối đa diện cụt là <b>V + E + F = 24 + 36 + 14 = 74</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-314-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪚 Số góc lập phương đã cưa vát: <b id="v33-314-4-lbl" class="readout-mono">0 / 8 góc</b></span>
          <input id="v33-314-4-sl" type="range" min="0" max="8" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-314-4-info"></div>
      </div>
    `;
    let st = 0, cutCorners = 0;
    const svg = el.querySelector('#v33-314-4-svg'), sl = el.querySelector('#v33-314-4-sl');

    const corners = [
      [1, 1, 1], [-1, 1, 1], [-1, -1, 1], [1, -1, 1],
      [1, 1, -1], [-1, 1, -1], [-1, -1, -1], [1, -1, -1]
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    const proj = (x, y, z) => [136 + x * 52 + z * 22, 142 - y * 50 - z * 18];

    function render() {
      const k = cutCorners;
      const V = 8 + 2 * k, E = 12 + 3 * k, F = 6 + k;
      const sumVEF = V + E + F;
      const t = 0.30; // < 0.5 so cuts stay strictly disjoint

      let edgeSvg = '', triSvg = '';
      cubeEdges.forEach(([i, j]) => {
        const ci = corners[i], cj = corners[j];
        const ti = i < k ? t : 0;
        const tj = j < k ? t : 0;
        const p1 = proj(
          ci[0] + (cj[0] - ci[0]) * ti,
          ci[1] + (cj[1] - ci[1]) * ti,
          ci[2] + (cj[2] - ci[2]) * ti
        );
        const p2 = proj(
          cj[0] + (ci[0] - cj[0]) * tj,
          cj[1] + (ci[1] - cj[1]) * tj,
          cj[2] + (ci[2] - cj[2]) * tj
        );
        const isBack = ci[2] < 0 && cj[2] < 0;
        edgeSvg += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#0ea5e9" stroke-width="${isBack ? 1.3 : 2}" ${isBack ? 'stroke-dasharray="3 2"' : ''}/>`;
      });

      for (let i = 0; i < k; i++) {
        const [sx, sy, sz] = corners[i];
        const a = proj(sx * (1 - 2 * t), sy, sz);
        const b = proj(sx, sy * (1 - 2 * t), sz);
        const c = proj(sx, sy, sz * (1 - 2 * t));
        const front = sz > 0;
        triSvg += `<polygon points="${a[0].toFixed(1)},${a[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}" fill="${front ? 'rgba(16,185,129,0.32)' : 'rgba(217,119,6,0.22)'}" stroke="${front ? '#10b981' : '#d97706'}" stroke-width="1.6"/>`;
      }

      const card = renderInfoCard(
        'ĐẾM ĐỈNH – CẠNH – MẶT LẬP PHƯƠNG CỤT',
        [
          { text: 'Khối gốc: V₀ = 8, E₀ = 12, F₀ = 6', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Mỗi nhát cắt góc: +2 đỉnh, +3 cạnh, +1 mặt' : 'Nhát cắt rời nhau (chưa chạm trung điểm)', fill: '#0ea5e9' },
          { text: `Sau ${k} góc: V = 8 + 2·${k} = ${V} đỉnh`, fill: '#d97706' },
          { text: `Số mặt: F = 6 + ${k} = ${F} mặt`, fill: '#7c3aed' },
          { text: `Số cạnh: E = 12 + 3·${k} = ${E} cạnh`, fill: '#10b981' },
          { text: `Bất biến Euler: ${V} − ${E} + ${F} = ${V - E + F} ✓`, fill: 'var(--fg)' },
          { text: st === 4 ? 'Tổng V + E + F = 24 + 36 + 14 = 74' : `Tổng hiện tại (${k} góc): V+E+F = ${sumVEF}`, fill: st === 4 ? '#10b981' : 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: V + E + F = 74!' : (st === 0 ? 'Khối lập phương đặc trước khi cắt góc' : `Đã cưa vát ${k}/8 góc (Euler = 2)`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Cắt Vát Phẳng 8 Đỉnh Khối Lập Phương & Kiểm Chứng Đặc Trưng Euler')}
        ${leftPanelBg()}
        ${edgeSvg}
        ${triSvg}
        ${svgTxt(136, 249, `Đã cắt ${k}/8 góc → (V, E, F) = (${V}, ${E}, ${F})`, { size: 9.8, maxPx: 226, fill: k === 8 && st === 4 ? '#10b981' : '#0ea5e9' })}
        ${card}
      `;

      el.querySelector('#v33-314-4-lbl').textContent = `${k} / 8 góc (V=${V}, E=${E}, F=${F})`;
      el.querySelector('#v33-314-4-info').innerHTML = `Sau <code>${k}</code> nhát cắt góc: <code>V = ${V}</code>, <code>E = ${E}</code>, <code>F = ${F}</code> (Euler <code>${V} − ${E} + ${F} = 2</code> ✓)${st === 4 ? ` ⇒ <code>V + E + F =</code> <b>${sumVEF}</b>!` : '.'}`;
    }

    sl.addEventListener('input', () => {
      cutCorners = parseInt(sl.value, 10);
      if (st === 0 && cutCorners > 0) st = 1;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      cutCorners = [0, 1, 4, 7, 8][s] ?? 0;
      sl.value = String(cutCorners);
      render();
    };
    render();
  });

  // ==========================================================================
  // 08. 313-2 — 2025 STUDENTS WATER BALLOON NEAREST-NEIGHBOR EXTREMAL PRINCIPLE
  // ==========================================================================
  regVar('313-2', 'Nguyên Lý Cực Hạn Cặp Gần Nhất Trong Trò Chơi Ném Bóng Nước Số Lẻ', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Số lẻ <code>2N + 1</code> học sinh (<code>2025</code> người) với mọi khoảng cách đôi một khác nhau; mỗi người ném 1 quả bóng vào người gần mình nhất.',
    '👣 <b>Bước 1/4:</b> Xét cặp cực hạn <code>(A, B)</code> có khoảng cách <b>nhỏ nhất toàn sân</b> ⇒ <code>A</code> và <code>B</code> bắt buộc ném bóng vào nhau (<code>A ⇄ B</code>, tốn 2 quả bóng)!',
    '🔎 <b>Bước 2/4:</b> TH1 — Nếu có thêm <code>≥ 1</code> người ngoài ném vào <code>{A, B}</code>: tổng bóng bay vào <code>{A, B} ≥ 3</code>, nên phần còn lại nhận ít bóng hơn số người ⇒ Dirichlet ép <b>≥ 1 người khô</b>!',
    '📐 <b>Bước 3/4:</b> TH2 — Nếu KHÔNG ai khác ném vào <code>{A, B}</code>: bóc bỏ <code>{A, B}</code>, bài toán hạ bậc quy nạp <code>2025 → 2023 → 2021 → ... → 3 → 1</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dựng trục tọa độ lũy thừa <code>xₖ = 2ᵏ⁻¹ − 1</code> (<code>P₁ ⇄ P₂ ← P₃ ← ··· ← P₂₀₂₅</code>) làm đúng một mình <code>P₂₀₂₅</code> khô ⇒ Cực tiểu <b>1 học sinh khô</b>!'
  ], function (el) {
    const oddCounts = [3, 5, 7, 9];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-313-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎈 Mô phỏng nhóm số lẻ (2m + 1): <b id="v33-313-2-lbl" class="readout-mono">5 học sinh</b></span>
          <input id="v33-313-2-sl" type="range" min="0" max="3" value="1" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-313-2-info"></div>
      </div>
    `;
    let st = 0, cIdx = 1;
    const svg = el.querySelector('#v33-313-2-svg'), sl = el.querySelector('#v33-313-2-sl');

    function render() {
      const n = oddCounts[cIdx];
      // Layout n students nicely inside left canvas [34..238, 70..196]
      const pos = [];
      if (st === 4) {
        // 1D exponential spacing visual chain along y = 136
        for (let i = 0; i < n; i++) {
          const frac = i === 0 ? 0 : Math.pow(i / (n - 1), 1.38);
          pos.push([38 + frac * 198, 136]);
        }
      } else {
        // 2D field with P1, P2 closest near center-left, others spiraling outward with strictly increasing nearest distance
        pos.push([74, 134], [104, 134]); // closest pair A=P1, B=P2 (dist 30)
        const extra = [
          [66, 86], [156, 98], [166, 174], [216, 122], [218, 186], [122, 194], [224, 68]
        ];
        for (let i = 2; i < n; i++) pos.push(extra[i - 2]);
      }

      // Compute nearest neighbor targets:
      // In st === 2 (Case 1 demo), P3 throws to P1; in st === 3 (Case 2 demo), P3..Pn form subproblem not hitting {P1,P2}
      const target = new Array(n).fill(-1);
      target[0] = 1; target[1] = 0;
      if (st === 4) {
        for (let i = 2; i < n; i++) target[i] = i - 1;
      } else if (st === 2) {
        target[2] = 0;
        for (let i = 3; i < n; i++) target[i] = i - 1;
      } else if (st === 3) {
        if (n >= 5) { target[2] = 3; target[3] = 2; for (let i = 4; i < n; i++) target[i] = i - 1; }
        else { target[2] = 1; }
      }

      const inDeg = new Array(n).fill(0);
      if (st >= 1) {
        for (let i = 0; i < n; i++) {
          if (st === 1 && i >= 2) continue;
          if (target[i] >= 0) inDeg[target[i]]++;
        }
      }

      let arrows = '';
      if (st >= 1) {
        for (let i = 0; i < n; i++) {
          if (st === 1 && i >= 2) continue;
          const j = target[i];
          if (j < 0) continue;
          const [x1, y1] = pos[i], [x2, y2] = pos[j];
          const off = (i === 0 && j === 1) ? -4 : ((i === 1 && j === 0) ? 4 : 0);
          const col = (i < 2 && j < 2) ? '#e11d48' : '#0ea5e9';
          arrows += `<line x1="${x1.toFixed(1)}" y1="${(y1 + off).toFixed(1)}" x2="${x2.toFixed(1)}" y2="${(y2 + off).toFixed(1)}" stroke="${col}" stroke-width="2"/>`;
        }
      }

      let peelBox = '';
      if (st >= 1 && st <= 3) {
        peelBox = `<rect x="56" y="114" width="66" height="40" rx="14" fill="none" stroke="#e11d48" stroke-dasharray="4 2" stroke-width="1.4"/>`;
      }

      let nodes = '';
      for (let i = 0; i < n; i++) {
        const dry = st >= 2 && inDeg[i] === 0;
        const isPair = i < 2;
        const fill = dry ? '#10b981' : (isPair && st >= 1 ? '#e11d48' : '#0ea5e9');
        nodes += `<circle cx="${pos[i][0].toFixed(1)}" cy="${pos[i][1].toFixed(1)}" r="10.5" fill="var(--card)" stroke="${fill}" stroke-width="2.2"/>`;
        nodes += svgTxt(pos[i][0], pos[i][1] + 3.5, `P${i + 1}`, { size: 8.4, maxPx: 18, fill });
      }

      const dryCnt = inDeg.filter(d => d === 0).length;

      const card = renderInfoCard(
        'CỰC HẠN KHOẢNG CÁCH NHỎ NHẤT',
        [
          { text: '2025 là số LẺ, mọi khoảng cách khác nhau', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Cặp gần nhất (P₁, P₂) ném đôi vào nhau' : 'Mỗi học sinh ném đúng 1 quả bóng nước', fill: '#e11d48' },
          { text: st >= 2 ? 'TH1: Có người thứ 3 ném vào {P₁, P₂}' : 'Cặp cực hạn thu về ít nhất 2 quả bóng', fill: '#0ea5e9' },
          { text: st >= 2 ? '⇒ 2023 người kia nhận ≤ 2022 bóng (Dirichlet!)' : 'Chia hai trường hợp quanh cặp {P₁, P₂}', fill: '#d97706' },
          { text: st >= 3 ? 'TH2: Không ai ném vào {P₁,P₂} ⇒ bóc bỏ cặp' : 'Xét tiếp trường hợp cặp cực hạn cô lập', fill: '#7c3aed' },
          { text: st >= 3 ? 'Hạ bậc lẻ: 2025 → 2023 → ... → 3 → 1' : `Đang mô phỏng sân mẫu ${n} học sinh`, fill: 'var(--fg)' },
          { text: st === 4 ? 'Cấu hình xₖ = 2^{k−1}−1 chỉ có P_cuối khô!' : 'Người viền xanh lá không bị ai ném trúng', fill: '#10b981' }
        ],
        st === 4 ? '🎯 Đáp số: Ít nhất 1 học sinh khô!' : (st === 0 ? `Sân mẫu ${n} học sinh (khoảng cách phân biệt)` : `Mô phỏng ${n} người: có ${dryCnt} người khô`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Nguyên Lý Cực Hạn Min-Distance & Quy Nạp Số Lẻ 2025 Học Sinh')}
        ${leftPanelBg()}
        ${peelBox}
        ${arrows}
        ${nodes}
        ${svgTxt(136, 54, st === 4 ? `Dây chuyền xₖ = 2^{k−1}−1: chỉ P${n} khô` : 'Cặp P1 ⇄ P2 có khoảng cách nhỏ nhất sân', { size: 9.5, maxPx: 224, fill: st === 4 ? '#10b981' : '#e11d48' })}
        ${svgTxt(136, 248, st >= 2 ? `Nhóm ${n} người lẻ → số người khô = ${dryCnt} (≥ 1)` : 'Mỗi mũi tên biểu diễn đường bay 1 quả bóng', { size: 9.6, maxPx: 226, fill: 'var(--fg)' })}
        ${card}
      `;

      el.querySelector('#v33-313-2-lbl').textContent = `${n} học sinh (${st >= 2 ? dryCnt + ' người khô' : 'số lẻ'})`;
      el.querySelector('#v33-313-2-info').innerHTML = st === 4
        ? `Trên trục lũy thừa <code>xₖ = 2^{k−1} − 1</code> với <code>${n}</code> học sinh: <code>P₁ ⇄ P₂ ← P₃ ← ... ← P_${n}</code>, chỉ đúng <b>1 học sinh cuối cùng</b> khô ráo!`
        : `Đang mô phỏng nhóm số lẻ <code>${n}</code> học sinh: cặp cực hạn <code>(P₁, P₂)</code> luôn tự khóa nhau <code>P₁ ⇄ P₂</code>.`;
    }

    sl.addEventListener('input', () => {
      cIdx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      cIdx = [1, 1, 1, 2, 2][s] ?? 1;
      sl.value = String(cIdx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 09. 316-2 — RECOVER POSTORDER FROM PREORDER [1,2,4,5,3,6] & INORDER [4,2,5,1,6,3]
  // ==========================================================================
  regVar('316-2', 'Khôi Phục Cây Nhị Phân & Duyệt Hậu Tự Từ Tiền Tự Và Trung Tự', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đề cho Tiền tự <code>Pre = [1, 2, 4, 5, 3, 6]</code> (Gốc–Trái–Phải) và Trung tự <code>In = [4, 2, 5, 1, 6, 3]</code> (Trái–Gốc–Phải).',
    '👣 <b>Bước 1/4:</b> Phần tử đầu của <code>Pre</code> là <b>Gốc = 1</b>! Tìm <code>1</code> trong <code>In</code> chia đôi thành Cây con Trái <code>[4, 2, 5]</code> và Cây con Phải <code>[6, 3]</code>!',
    '🔎 <b>Bước 2/4:</b> Đệ quy nhánh Trái (<code>Pre=[2,4,5], In=[4,2,5]</code>): Gốc là <code>2</code>, con trái <code>4</code>, con phải <code>5</code> ⇒ Hậu tự nhánh Trái là <b>4 → 5 → 2</b>!',
    '📐 <b>Bước 3/4:</b> Đệ quy nhánh Phải (<code>Pre=[3,6], In=[6,3]</code>): Gốc là <code>3</code>, còn <code>6</code> đứng bên TRÁI của <code>3</code> trong <code>In</code> nên <code>6</code> là con Trái của <code>3</code> ⇒ Hậu tự nhánh Phải là <b>6 → 3</b>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ghép Hậu tự toàn cây (<code>Trái → Phải → Gốc</code>): <b>4 → 5 → 2 → 6 → 3 → 1</b> (chuỗi <b>452631</b>)!'
  ], function (el) {
    const postOrder = [4, 5, 2, 6, 3, 1];
    const nodePos = {
      1: [136, 98],
      2: [80, 152],
      3: [192, 152],
      4: [52, 208],
      5: [108, 208],
      6: [164, 208]
    };

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-316-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌲 Bước duyệt Hậu tự (Trái→Phải→Gốc): <b id="v33-316-2-lbl" class="readout-mono">0 / 6 nút</b></span>
          <input id="v33-316-2-sl" type="range" min="0" max="6" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-316-2-info"></div>
      </div>
    `;
    let st = 0, stepK = 0;
    const svg = el.querySelector('#v33-316-2-svg'), sl = el.querySelector('#v33-316-2-sl');

    function render() {
      const visited = postOrder.slice(0, stepK);
      const curNode = stepK > 0 ? postOrder[stepK - 1] : null;

      // Which tree edges/nodes are revealed by stage?
      const showRoot = st >= 1 || stepK > 0;
      const showLeft = st >= 2 || stepK > 0;
      const showRight = st >= 3 || stepK > 3;

      let treeEdges = '', treeNodes = '';
      if (showLeft) {
        [[1, 2], [2, 4], [2, 5]].forEach(([u, v]) => {
          treeEdges += `<line x1="${nodePos[u][0]}" y1="${nodePos[u][1]}" x2="${nodePos[v][0]}" y2="${nodePos[v][1]}" stroke="#0ea5e9" stroke-width="2"/>`;
        });
      }
      if (showRight) {
        [[1, 3], [3, 6]].forEach(([u, v]) => {
          treeEdges += `<line x1="${nodePos[u][0]}" y1="${nodePos[u][1]}" x2="${nodePos[v][0]}" y2="${nodePos[v][1]}" stroke="#7c3aed" stroke-width="2"/>`;
        });
        // Dashed ghost right child of 3 to highlight that 6 is LEFT child of 3!
        treeEdges += `<line x1="192" y1="152" x2="220" y2="208" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1.4"/>`;
        treeNodes += `<circle cx="220" cy="208" r="10" fill="none" stroke="var(--border)" stroke-dasharray="3 2"/>`;
      }

      [1, 2, 3, 4, 5, 6].forEach(id => {
        const visible = (id === 1 && showRoot) || ((id === 2 || id === 4 || id === 5) && showLeft) || ((id === 3 || id === 6) && showRight);
        if (!visible) return;
        const isDone = visited.includes(id);
        const isCur = curNode === id;
        const col = isCur ? '#e11d48' : (isDone ? '#10b981' : (id === 1 ? '#d97706' : '#0ea5e9'));
        treeNodes += `<circle cx="${nodePos[id][0]}" cy="${nodePos[id][1]}" r="13.5" fill="var(--card)" stroke="${col}" stroke-width="2.4"/>`;
        treeNodes += svgTxt(nodePos[id][0], nodePos[id][1] + 4, String(id), { size: 10.6, maxPx: 18, fill: col });
      });

      if (!showRoot) {
        treeNodes += `<circle cx="136" cy="148" r="22" fill="var(--card)" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.8"/>`;
        treeNodes += svgTxt(136, 152, 'Cây ?', { size: 10, maxPx: 36, fill: '#d97706' });
      }

      const prefixStr = visited.length ? visited.join(' → ') : '(Chưa duyệt)';

      const card = renderInfoCard(
        'KHÔI PHỤC CÂY TỪ PREORDER & INORDER',
        [
          { text: 'Pre (Gốc-T-P): [1, 2, 4, 5, 3, 6]', fill: 'var(--fg)' },
          { text: 'In  (T-Gốc-P): [4, 2, 5, 1, 6, 3]', fill: '#0ea5e9' },
          { text: st >= 1 ? 'Gốc = Pre[0] = 1 ⇒ T:[4,2,5] | P:[6,3]' : 'Quy tắc: Pre[0] luôn là nút Gốc toàn cây', fill: '#d97706' },
          { text: st >= 2 ? 'Nhánh Trái gốc 2: con trái 4, con phải 5' : 'Tìm vị trí Gốc trong In để tách Trái/Phải', fill: '#0ea5e9' },
          { text: st >= 3 ? 'Nhánh Phải gốc 3: 6 ở TRÁI 3 trong In!' : 'Đệ quy tương tự cho từng cây con', fill: '#7c3aed' },
          { text: `Duyệt Post (${stepK}/6): ${prefixStr}`, fill: '#10b981' },
          { text: st === 4 ? 'Ghép chuỗi liền: 452631' : 'Hậu tự: thăm xong Trái → Phải mới thăm Gốc', fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: 452631!' : (st === 0 ? 'Hai dãy duyệt đầu vào cần khôi phục cây' : `Đang dựng & duyệt Hậu tự (${stepK}/6 nút)`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Khôi Phục Cấu Trúc Cây Nhị Phân 6 Nút & Thứ Tự Duyệt Hậu Tự')}
        ${leftPanelBg()}
        ${svgTxt(136, 52, 'Pre: 1 2 4 5 3 6  |  In: 4 2 5 [1] 6 3', { size: 9.4, maxPx: 228, fill: 'var(--fg)' })}
        ${st === 1 ? `
          <rect x="34" y="138" width="84" height="32" rx="7" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9"/>
          ${svgTxt(76, 158, 'Trái [4,2,5]', { size: 9.6, maxPx: 76, fill: '#0ea5e9' })}
          <rect x="154" y="138" width="84" height="32" rx="7" fill="rgba(124,58,237,0.16)" stroke="#7c3aed"/>
          ${svgTxt(196, 158, 'Phải [6,3]', { size: 9.6, maxPx: 76, fill: '#7c3aed' })}
          <line x1="136" y1="111" x2="76" y2="138" stroke="#0ea5e9" stroke-width="1.6"/>
          <line x1="136" y1="111" x2="196" y2="138" stroke="#7c3aed" stroke-width="1.6"/>
        ` : ''}
        ${treeEdges}
        ${treeNodes}
        ${svgTxt(136, 249, stepK > 0 ? `Postorder (${stepK}/6): ${visited.join('')}` : 'Kéo thanh trượt để bước theo thứ tự Hậu tự', { size: 9.8, maxPx: 226, fill: st === 4 ? '#10b981' : '#d97706' })}
        ${card}
      `;

      el.querySelector('#v33-316-2-lbl').textContent = `${stepK} / 6 nút (${visited.join('') || 'trống'})`;
      el.querySelector('#v33-316-2-info').innerHTML = stepK > 0
        ? `Bước <code>#${stepK}/6</code> Hậu tự vừa thăm nút <b>${curNode}</b> → Chuỗi tích lũy: <code>${visited.join('')}</code>.`
        : `Từ <code>Pre[0] = 1</code> làm gốc, đối chiếu với <code>In = [4, 2, 5, 1, 6, 3]</code> để dựng hai cây con Trái – Phải.`;
    }

    sl.addEventListener('input', () => {
      stepK = parseInt(sl.value, 10);
      if (st < 3 && stepK > 0) st = 3;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      stepK = [0, 0, 3, 5, 6][s] ?? 0;
      sl.value = String(stepK);
      render();
    };
    render();
  });

  // ==========================================================================
  // 10. 316-4 — 3-STATE DFA TRAP STATE C ON "11" FOR 6-BIT STRINGS
  // ==========================================================================
  regVar('316-4', 'Máy Trạng Thái Hữu Hạn DFA 3 Đỉnh & Quy Hoạch Động Xâu Nhị Phân 6-Bit', [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Máy <code>DFA</code> 3 đỉnh <code>A</code> (khởi đầu), <code>B</code> (vừa gặp bit 1), và <code>C</code> (<b>Hố bẫy từ chối</b> khóa chặt mọi xâu có <code>"11"</code>)!',
    '👣 <b>Bước 1/4:</b> Quy hoạch động số xâu độ dài <code>k</code> tại <code>(A, B, C)</code>: <code>k=1 → (1,1,0)</code>; <code>k=2 → (2,1,1)</code> (xâu <code>11</code> đầu tiên sập bẫy C)!',
    '🔎 <b>Bước 2/4:</b> Mở tới <code>k = 4</code>: <code>aₖ = a_{k−1} + b_{k−1}</code>, <code>bₖ = a_{k−1}</code>, <code>cₖ = b_{k−1} + 2c_{k−1}</code> cho <code>k=3:(3,2,3) → k=4:(5,3,8)</code>!',
    '📐 <b>Bước 3/4:</b> Tại <code>k = 5</code>: <code>(8, 5, 19)</code> (tổng <code>8 + 5 + 19 = 32 = 2⁵</code>)!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>k = 6</code>: <code>(13, 8, 43)</code> — có <code>13 + 8 = 21</code> xâu Fibonacci thoát bẫy và đúng <b>64 − 21 = 43 xâu bị từ chối</b>!'
  ], function (el) {
    const dp = [
      [1, 0, 0],
      [1, 1, 0],
      [2, 1, 1],
      [3, 2, 3],
      [5, 3, 8],
      [8, 5, 19],
      [13, 8, 43]
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-316-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚙️ Độ dài xâu nhị phân đang quét: <b id="v33-316-4-lbl" class="readout-mono">k = 0 bit</b></span>
          <input id="v33-316-4-sl" type="range" min="0" max="6" value="0" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-316-4-info"></div>
      </div>
    `;
    let st = 0, k = 0;
    const svg = el.querySelector('#v33-316-4-svg'), sl = el.querySelector('#v33-316-4-sl');

    function render() {
      const [a, b, c] = dp[k];
      const tot = a + b + c;
      const safePct = tot > 0 ? ((a + b) / tot) * 212 : 212;
      const trapPct = 212 - safePct;

      let rowsSvg = '';
      for (let r = 1; r <= 6; r++) {
        const active = r <= k;
        const [ra, rb, rc] = dp[r];
        const y = 152 + r * 14.5;
        if (active) {
          rowsSvg += svgTxt(136, y, `k=${r}: A=${ra}, B=${rb}, Bẫy C=${rc} (tổng ${ra + rb + rc})`, {
            size: 8.8, maxPx: 224, fill: r === k ? (r === 6 && st === 4 ? '#10b981' : '#e11d48') : 'var(--muted)'
          });
        }
      }

      const card = renderInfoCard(
        'QUY HOẠCH ĐỘNG MÁY OTOMAT DFA',
        [
          { text: 'Luật A: 0→A, 1→B | B: 0→A, 1→C', fill: 'var(--fg)' },
          { text: 'Hố bẫy C: 0→C, 1→C (khóa vĩnh viễn!)', fill: '#e11d48' },
          { text: st >= 1 ? 'Truy hồi: aₖ = a_{k−1} + b_{k−1}, bₖ = a_{k−1}' : 'Mọi xâu chứa "11" đều rơi vào trạng thái C', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Hố bẫy: cₖ = b_{k−1} + 2·c_{k−1}' : 'Đếm phân bố (aₖ, bₖ, cₖ) theo từng bit k', fill: '#d97706' },
          { text: `Tại k = ${k} bit (tổng 2^${k} = ${tot} xâu):`, fill: '#7c3aed' },
          { text: `Hợp lệ (A+B) = ${a} + ${b} = ${a + b} xâu`, fill: '#10b981' },
          { text: `Bị từ chối tại C = ${c} xâu`, fill: '#e11d48' }
        ],
        st === 4 ? '🎯 Đáp số: 43 xâu 6-bit bị từ chối!' : (st === 0 ? 'Sơ đồ chuyển trạng thái DFA 3 đỉnh' : `Sau ${k} bit: ${c}/${tot} xâu rơi vào bẫy C`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Máy Kiểm Duyệt DFA 3 Trạng Thái & Hố Bẫy Từ Chối Chuỗi Con "11"')}
        ${leftPanelBg()}
        <!-- Self-loops & transitions -->
        <path d="M 46 84 C 32 54, 72 54, 62 84" fill="none" stroke="#10b981" stroke-width="1.5"/>
        ${svgTxt(53, 55, '0', { size: 9, maxPx: 16, fill: '#10b981' })}
        <path d="M 73 92 Q 105 74 121 92" fill="none" stroke="#0ea5e9" stroke-width="1.7"/>
        ${svgTxt(97, 79, '1', { size: 9, maxPx: 16, fill: '#0ea5e9' })}
        <path d="M 121 106 Q 105 124 73 106" fill="none" stroke="#10b981" stroke-width="1.6"/>
        ${svgTxt(97, 125, '0', { size: 9, maxPx: 16, fill: '#10b981' })}
        <line x1="155" y1="99" x2="199" y2="99" stroke="#e11d48" stroke-width="2"/>
        ${svgTxt(177, 92, '1', { size: 9.2, maxPx: 16, fill: '#e11d48' })}
        <path d="M 210 84 C 198 54, 240 54, 226 84" fill="none" stroke="#e11d48" stroke-width="1.5"/>
        ${svgTxt(219, 55, '0,1', { size: 8.8, maxPx: 26, fill: '#e11d48' })}

        <!-- Nodes A, B, C -->
        <circle cx="55" cy="99" r="18" fill="var(--card)" stroke="#10b981" stroke-width="2.3"/>
        ${svgTxt(55, 97, 'A', { size: 10.2, maxPx: 20, fill: '#10b981' })}
        ${svgTxt(55, 110, String(a), { size: 9, maxPx: 26, fill: 'var(--fg)' })}

        <circle cx="137" cy="99" r="18" fill="var(--card)" stroke="#0ea5e9" stroke-width="2.3"/>
        ${svgTxt(137, 97, 'B', { size: 10.2, maxPx: 20, fill: '#0ea5e9' })}
        ${svgTxt(137, 110, String(b), { size: 9, maxPx: 26, fill: 'var(--fg)' })}

        <circle cx="218" cy="99" r="19" fill="rgba(225,29,72,0.13)" stroke="#e11d48" stroke-width="2.5"/>
        ${svgTxt(218, 97, 'C!', { size: 10.2, maxPx: 24, fill: '#e11d48' })}
        ${svgTxt(218, 110, String(c), { size: 9, maxPx: 26, fill: '#e11d48' })}

        <!-- Safe vs Trap ratio bar -->
        <rect x="30" y="136" width="${safePct.toFixed(1)}" height="9" rx="3" fill="#10b981"/>
        ${trapPct > 0.5 ? `<rect x="${(30 + safePct).toFixed(1)}" y="136" width="${trapPct.toFixed(1)}" height="9" rx="3" fill="#e11d48"/>` : ''}
        ${k === 0 ? svgTxt(136, 204, 'Bắt đầu tại A (1 xâu rỗng ε)', { size: 9.8, maxPx: 216, fill: 'var(--muted)' }) : rowsSvg}
        ${card}
      `;

      el.querySelector('#v33-316-4-lbl').textContent = `k = ${k} bit (A=${a}, B=${b}, C=${c})`;
      el.querySelector('#v33-316-4-info').innerHTML = `Độ dài <code>k = ${k}</code>: có <code>${a + b}</code> xâu hợp lệ tại <code>{A, B}</code> và <b>${c}</b> / <code>${tot}</code> xâu rơi vào hố bẫy từ chối <code>C</code>.`;
    }

    sl.addEventListener('input', () => {
      k = parseInt(sl.value, 10);
      if (st === 0 && k > 0) st = 1;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      k = [0, 2, 4, 5, 6][s] ?? 0;
      sl.value = String(k);
      render();
    };
    render();
  });

  // ==========================================================================
  // 11. 303-2 — THIRD CONCURRENT CEVIAN CP: MASS POINTS & CEVA'S THEOREM
  // ==========================================================================
  regVar('303-2', 'Tia Đồng Quy Thứ Ba CP — Phương Pháp Trọng Tâm Khối Lượng & Định Lý Ceva', [
    '🖼️ <b>Hình gốc Đề 2:</b> Tam giác <code>ABC</code> có <code>BD:DC = 1:2</code> và <code>AE:EC = 3:1</code>, hai đường cắt nhau tại <code>P</code>.',
    '👣 <b>Bước 1/4:</b> Đặt khối lượng <code>m_C = 3</code> ⇒ Cân trên <code>BC</code> cho <code>m_B = 6</code>; cân trên <code>AC</code> cho <code>m_A = 1</code>!',
    '🔎 <b>Bước 2/4:</b> Nối tia thứ ba <code>CP</code> cắt cạnh <code>AB</code> tại điểm tựa cân bằng <code>F</code>!',
    '📐 <b>Bước 3/4:</b> Cân đòn bẩy trên thanh <code>AB</code>: <code>m_A · AF = m_B · FB ⇔ 1 · AF = 6 · FB</code>!',
    '🎯 <b>Đáp án Đề 2:</b> Tỉ số <b>AF / FB = 6</b> (khớp Định lý Ceva <code>(1/2)·(1/3)·(AF/FB) = 1</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-303-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚖️ Thay đổi tỉ số AE : EC = r : 1: <b id="v33-303-2-lbl" class="readout-mono">r = 3 (AE:EC = 3:1)</b></span>
          <input id="v33-303-2-sl" type="range" min="1" max="5" value="3" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-303-2-info"></div>
      </div>
    `;
    let st = 0, r = 3;
    const svg = el.querySelector('#v33-303-2-svg'), sl = el.querySelector('#v33-303-2-sl');

    const A = [132, 54], B = [36, 224], C = [238, 224];

    function render() {
      const mC = r, mB = 2 * r, mA = 1;
      const D = [(2 * B[0] + C[0]) / 3, (2 * B[1] + C[1]) / 3];
      const E = [(A[0] + r * C[0]) / (1 + r), (A[1] + r * C[1]) / (1 + r)];
      const sumM = mA + mB + mC;
      const P = [
        (mA * A[0] + mB * B[0] + mC * C[0]) / sumM,
        (mA * A[1] + mB * B[1] + mC * C[1]) / sumM
      ];
      const F = [
        (mA * A[0] + mB * B[0]) / (mA + mB),
        (mA * A[1] + mB * B[1]) / (mA + mB)
      ];
      const ratioAF = 2 * r;

      const thirdRay = st >= 2 ? `
        <line x1="${C[0]}" y1="${C[1]}" x2="${F[0].toFixed(1)}" y2="${F[1].toFixed(1)}" stroke="${st === 4 ? '#10b981' : '#e11d48'}" stroke-width="2.3" ${st === 2 ? 'stroke-dasharray="5 3"' : ''}/>
        <circle cx="${F[0].toFixed(1)}" cy="${F[1].toFixed(1)}" r="4.8" fill="${st === 4 ? '#10b981' : '#e11d48'}"/>
        ${svgTxt(F[0] - 12, F[1] - 4, 'F', { size: 10.2, maxPx: 20, fill: st === 4 ? '#10b981' : '#e11d48' })}
      ` : '';

      const leverHighlight = st >= 3 ? `
        <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#d97706" stroke-width="3.2"/>
      ` : '';

      const masses = st >= 1 ? `
        ${svgTxt(A[0], A[1] - 9, `A (m=${mA})`, { size: 9.8, maxPx: 80, fill: '#d97706' })}
        ${svgTxt(B[0] + 18, B[1] + 17, `B (m=${mB})`, { size: 9.6, maxPx: 84, fill: '#d97706' })}
        ${svgTxt(C[0] - 18, C[1] + 17, `C (m=${mC})`, { size: 9.6, maxPx: 84, fill: '#d97706' })}
      ` : `
        ${svgTxt(A[0], A[1] - 9, 'A', { size: 10.2, maxPx: 24 })}
        ${svgTxt(B[0], B[1] + 16, 'B', { size: 10.2, maxPx: 24 })}
        ${svgTxt(C[0], C[1] + 16, 'C', { size: 10.2, maxPx: 24 })}
      `;

      const card = renderInfoCard(
        'TIA ĐỒNG QUY CP & ĐÒN BẨY KHỐI LƯỢNG',
        [
          { text: `Giả thiết: BD : DC = 1 : 2, AE : EC = ${r} : 1`, fill: 'var(--fg)' },
          { text: st >= 1 ? `Đặt m_C = ${mC} ⇒ cân BC cho m_B = ${mB}` : 'Hai đường AD và BE cắt nhau tại trọng tâm P', fill: '#0ea5e9' },
          { text: st >= 1 ? `Cân AC (${mC}·1 = m_A·${r}) ⇒ m_A = ${mA}` : 'Chọn khối lượng ở 3 đỉnh để P là trọng tâm', fill: '#d97706' },
          { text: st >= 2 ? 'Tia CP đi qua P nên cắt AB tại điểm tựa F' : 'Chuẩn bị kéo dài tia đồng quy thứ ba CP', fill: '#e11d48' },
          { text: st >= 3 ? `Đòn bẩy AB: m_A·AF = m_B·FB (${mA}·AF = ${mB}·FB)` : 'Trọng tâm của A và B bắt buộc rơi đúng vào F', fill: '#7c3aed' },
          { text: st >= 3 ? `Suy ra tỉ số: AF / FB = m_B / m_A = ${ratioAF}` : `Khối lượng tổng tại P: m_P = ${sumM}`, fill: '#10b981' },
          { text: st === 4 ? `Ceva: (1/2)·(1/${r})·${ratioAF} = 1 ✓` : 'Kéo thanh trượt r để xem F trượt dọc cạnh AB', fill: 'var(--muted)' }
        ],
        st === 4 ? `🎯 Đáp số: AF / FB = ${ratioAF}!` : (st === 0 ? 'Hai đường Cevian AD, BE cắt nhau tại P' : `Cân bằng khối lượng cho AF : FB = ${ratioAF} : 1`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Tia Đồng Quy Thứ Ba CP — Cân Bằng Đòn Bẩy Mass Points & Định Lý Ceva')}
        ${leftPanelBg()}
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,0.08)" stroke="var(--fg)" stroke-width="1.7"/>
        ${leverHighlight}
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#0ea5e9" stroke-width="1.8"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#7c3aed" stroke-width="1.8"/>
        ${thirdRay}
        <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="4" fill="#0ea5e9"/>
        ${svgTxt(D[0], D[1] + 16, 'D', { size: 9.6, maxPx: 20, fill: '#0ea5e9' })}
        <circle cx="${E[0].toFixed(1)}" cy="${E[1].toFixed(1)}" r="4" fill="#7c3aed"/>
        ${svgTxt(E[0] + 11, E[1] - 3, 'E', { size: 9.6, maxPx: 20, fill: '#7c3aed' })}
        <circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="4.6" fill="#d97706"/>
        ${svgTxt(P[0] + 11, P[1] - 5, 'P', { size: 9.8, maxPx: 22, fill: '#d97706' })}
        ${masses}
        ${svgTxt(136, 255, st >= 3 ? `Đòn bẩy AB: ${mA}·AF = ${mB}·FB` : `BD:DC = 1:2 | AE:EC = ${r}:1`, { size: 9.5, maxPx: 224, fill: st === 4 ? '#10b981' : 'var(--muted)' })}
        ${card}
      `;

      el.querySelector('#v33-303-2-lbl').textContent = `r = ${r} (AE:EC = ${r}:1)`;
      el.querySelector('#v33-303-2-info').innerHTML = st >= 3
        ? `Với <code>BD:DC = 1:2</code> và <code>AE:EC = ${r}:1</code>: đặt <code>(m_A, m_B, m_C) = (${mA}, ${mB}, ${mC})</code> ⇒ <code>AF / FB = m_B / m_A =</code> <b>${ratioAF}</b>.`
        : `Đang khảo sát cấu hình đồng quy với <code>BD:DC = 1:2</code> và <code>AE:EC = ${r}:1</code>.`;
    }

    sl.addEventListener('input', () => {
      r = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      r = 3;
      sl.value = '3';
      render();
    };
    render();
  });

  // ==========================================================================
  // 12. 303-3 — ASYMMETRIC MASS POINTS: BD:DC = 2:3, CE:EA = 1:2, S(ABC) = 180
  // ==========================================================================
  regVar('303-3', 'Phương Pháp Trọng Tâm Khối Lượng Với Tỉ Số Cạnh Không Đối Xứng', [
    '🖼️ <b>Hình gốc Đề 3:</b> <code>S(ABC) = 180 cm²</code>, <code>BD:DC = 2:3</code>, <code>CE:EA = 1:2</code>, giao tại <code>P</code>.',
    '👣 <b>Bước 1/4:</b> Đặt <code>m_C = 2</code> ⇒ Cân cạnh <code>BC</code> (<code>2·BD = 3·DC</code>) cho <code>m_B = 3</code> (tổng <code>m_D = 5</code>)!',
    '🔎 <b>Bước 2/4:</b> Cân cạnh <code>CA</code> (<code>2·1 = m_A·2</code>) cho <code>m_A = 1</code> ⇒ Trên thanh <code>AD</code>: <code>AP : PD = m_D : m_A = 5 : 1</code>!',
    '📐 <b>Bước 3/4:</b> Diện tích <code>S(ABD) = (2/5) × 180 = 72 cm²</code>, và <code>S(ABP) = (5/6) × 72 = 60 cm²</code>!',
    '🎯 <b>Đáp án Đề 3:</b> <b>S(ABP) = 60 cm²</b> (công thức khối lượng: <code>m_C / (m_A + m_B + m_C) × 180 = 2/6 × 180 = 60</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-303-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>⚖️ Thử tỉ số BD : DC = p : 3: <b id="v33-303-3-lbl" class="readout-mono">p = 2 (BD:DC = 2:3)</b></span>
          <input id="v33-303-3-sl" type="range" min="1" max="5" value="2" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-303-3-info"></div>
      </div>
    `;
    let st = 0, p = 2;
    const svg = el.querySelector('#v33-303-3-svg'), sl = el.querySelector('#v33-303-3-sl');
    const A = [122, 54], B = [34, 224], C = [238, 224];

    function render() {
      const g = gcd(p, gcd(6, 2 * p));
      const mA = p / g, mB = 6 / g, mC = (2 * p) / g;
      const mD = mB + mC, sumM = mA + mB + mC;

      const D = [(3 * B[0] + p * C[0]) / (p + 3), (3 * B[1] + p * C[1]) / (p + 3)];
      const E = [(A[0] + 2 * C[0]) / 3, (A[1] + 2 * C[1]) / 3];
      const P = [
        (mA * A[0] + mB * B[0] + mC * C[0]) / sumM,
        (mA * A[1] + mB * B[1] + mC * C[1]) / sumM
      ];

      const sABD = (p / (p + 3)) * 180;
      const sABP = (mC / sumM) * 180;
      const sBCP = (mA / sumM) * 180;
      const sCAP = (mB / sumM) * 180;

      let shades = '';
      if (st === 3) {
        shades += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${D[0].toFixed(1)},${D[1].toFixed(1)}" fill="rgba(14,165,233,0.16)"/>`;
        shades += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${P[0].toFixed(1)},${P[1].toFixed(1)}" fill="rgba(124,58,237,0.24)" stroke="#7c3aed" stroke-width="2"/>`;
      } else if (st === 4) {
        shades += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${P[0].toFixed(1)},${P[1].toFixed(1)}" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="2.2"/>`;
        shades += `<polygon points="${B[0]},${B[1]} ${C[0]},${C[1]} ${P[0].toFixed(1)},${P[1].toFixed(1)}" fill="rgba(217,119,6,0.16)"/>`;
        shades += `<polygon points="${C[0]},${C[1]} ${A[0]},${A[1]} ${P[0].toFixed(1)},${P[1].toFixed(1)}" fill="rgba(14,165,233,0.15)"/>`;
      }

      const card = renderInfoCard(
        'TỈ SỐ DIỆN TÍCH QUA KHỐI LƯỢNG ĐỈNH',
        [
          { text: `S(ABC) = 180, BD:DC = ${p}:3, CE:EA = 1:2`, fill: 'var(--fg)' },
          { text: st >= 1 ? `Cân BC: m_B=${mB}, m_C=${mC} ⇒ m_D = ${mD}` : 'Dựng giao điểm P của hai đoạn AD và BE', fill: '#0ea5e9' },
          { text: st >= 2 ? `Cân CA: m_A = ${mA} ⇒ AP : PD = ${mD} : ${mA}` : 'Tìm khối lượng m_A để cân bằng thanh CA', fill: '#d97706' },
          { text: st >= 3 ? `S(ABD) = (${p}/${p + 3})·180 = ${sABD.toFixed(1).replace('.0', '')} cm²` : 'Tính diện tích mảnh cầu nối △ABD', fill: '#7c3aed' },
          { text: st >= 3 ? `S(ABP) = (${mD}/${sumM})·S(ABD) = ${sABP.toFixed(1).replace('.0', '')} cm²` : 'Tỉ lệ chiều cao/đáy trên đoạn thẳng AD', fill: '#10b981' },
          { text: st === 4 ? `Ba mảnh: ${sABP.toFixed(0)} + ${sBCP.toFixed(0)} + ${sCAP.toFixed(0)} = 180 cm²` : `Tổng khối lượng hệ: m_A+m_B+m_C = ${sumM}`, fill: 'var(--fg)' },
          { text: st === 4 ? `Công thức nhanh: m_C/∑m = ${mC}/${sumM} S(ABC)` : 'Kéo thanh trượt p để kiểm tra công thức tổng quát', fill: 'var(--muted)' }
        ],
        st === 4 ? `🎯 Đáp số: S(ABP) = ${sABP.toFixed(1).replace('.0', '')} cm²!` : (st === 0 ? 'Tam giác ABC diện tích 180 cm²' : `Tỉ số đoạn AP : PD = ${mD} : ${mA}`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Phương Pháp Trọng Tâm Khối Lượng Không Đối Xứng Tính Diện Tích △ABP')}
        ${leftPanelBg()}
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,0.06)" stroke="var(--fg)" stroke-width="1.7"/>
        ${shades}
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#0ea5e9" stroke-width="1.9"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#d97706" stroke-width="1.9"/>
        ${st === 4 ? `<line x1="${C[0]}" y1="${C[1]}" x2="${P[0].toFixed(1)}" y2="${P[1].toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 2" stroke-width="1.3"/>` : ''}
        <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="4" fill="#0ea5e9"/>
        ${svgTxt(D[0], D[1] + 16, st >= 1 ? `D(${mD})` : 'D', { size: 9.4, maxPx: 46, fill: '#0ea5e9' })}
        <circle cx="${E[0].toFixed(1)}" cy="${E[1].toFixed(1)}" r="4" fill="#d97706"/>
        ${svgTxt(E[0] + 13, E[1] - 2, 'E', { size: 9.6, maxPx: 20, fill: '#d97706' })}
        <circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="4.6" fill="#e11d48"/>
        ${svgTxt(P[0] + 11, P[1] - 4, 'P', { size: 9.8, maxPx: 20, fill: '#e11d48' })}
        ${svgTxt(A[0], A[1] - 9, st >= 2 ? `A(${mA})` : 'A', { size: 9.8, maxPx: 50, fill: 'var(--fg)' })}
        ${svgTxt(B[0] + 10, B[1] + 16, st >= 1 ? `B(${mB})` : 'B', { size: 9.6, maxPx: 50, fill: 'var(--fg)' })}
        ${svgTxt(C[0] - 10, C[1] + 16, st >= 1 ? `C(${mC})` : 'C', { size: 9.6, maxPx: 50, fill: 'var(--fg)' })}
        ${st >= 3 ? svgTxt((A[0] + B[0] + P[0]) / 3 - 4, (A[1] + B[1] + P[1]) / 3, `${sABP.toFixed(0)}`, { size: 10.6, maxPx: 44, fill: st === 4 ? '#10b981' : '#7c3aed' }) : ''}
        ${svgTxt(136, 255, st >= 2 ? `AP : PD = ${mD} : ${mA}` : `S(ABC) = 180 cm² | BD:DC = ${p}:3`, { size: 9.5, maxPx: 224, fill: st === 4 ? '#10b981' : 'var(--muted)' })}
        ${card}
      `;

      el.querySelector('#v33-303-3-lbl').textContent = `p = ${p} (BD:DC = ${p}:3)`;
      el.querySelector('#v33-303-3-info').innerHTML = st >= 3
        ? `Khối lượng <code>(m_A, m_B, m_C) = (${mA}, ${mB}, ${mC})</code> ⇒ <code>AP:PD = ${mD}:${mA}</code> và <code>S(ABP) =</code> <b>${sABP.toFixed(1).replace('.0', '')} cm²</b>.`
        : `Đang đặt <code>BD : DC = ${p} : 3</code> và <code>CE : EA = 1 : 2</code> trên tam giác diện tích <code>180 cm²</code>.`;
    }

    sl.addEventListener('input', () => {
      p = parseInt(sl.value, 10);
      if (st < 3) st = 3;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      p = 2;
      sl.value = '2';
      render();
    };
    render();
  });

  // ==========================================================================
  // 13. 303-4 — ROUTH'S THEOREM & FEYNMAN'S 1/7 CENTRAL TRIANGLE (S = 140)
  // ==========================================================================
  regVar('303-4', 'Định Lý Routh & Tam Giác Lõi Trung Tâm Tỉ Lệ Xoay Vòng Trên Ba Cạnh', [
    '🖼️ <b>Hình gốc Đề 4:</b> Ba đường <code>AD, BE, CF</code> chia ba cạnh theo cùng tỉ lệ vòng <code>1 : 2</code> trên tam giác <code>140 cm²</code>.',
    '👣 <b>Bước 1/4:</b> Dùng Mass Points cho <code>P = AD ∩ BE</code>: đặt <code>m_C = 2 ⇒ m_A = 1, m_B = 4</code> ⇒ <code>AP : PD = 6 : 1</code>!',
    '🔎 <b>Bước 2/4:</b> Suy ra mảnh viền <code>S(ABP) = (6/7)·S(ABD) = (6/7)·(1/3)·140 = (2/7)·140 = 40 cm²</code>!',
    '📐 <b>Bước 3/4:</b> Do đối xứng xoay vòng, 3 tam giác phủ ngoài <code>△ABP, △BCQ, △CAR</code> rời nhau và mỗi mảnh rộng đúng <code>(2/7)·140 = 40 cm²</code>!',
    '🎯 <b>Đáp án Đề 4:</b> Tam giác lõi ở giữa <code>S(PQR) = 140 − 3 × 40 = <b>20 cm²</b></code> (đúng bằng <code>1/7 S_ABC</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-303-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔄 Tỉ số chia cạnh xoay vòng 1 : k: <b id="v33-303-4-lbl" class="readout-mono">1 : 2 (Feynman 1/7)</b></span>
          <input id="v33-303-4-sl" type="range" min="1" max="5" value="2" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-303-4-info"></div>
      </div>
    `;
    let st = 0, k = 2;
    const svg = el.querySelector('#v33-303-4-svg'), sl = el.querySelector('#v33-303-4-sl');
    const A = [136, 52], B = [36, 224], C = [236, 224];

    function render() {
      const denom = k * k + k + 1;
      const D = [(k * B[0] + C[0]) / (k + 1), (k * B[1] + C[1]) / (k + 1)];
      const E = [(k * C[0] + A[0]) / (k + 1), (k * C[1] + A[1]) / (k + 1)];
      const F = [(k * A[0] + B[0]) / (k + 1), (k * A[1] + B[1]) / (k + 1)];

      const P = [(A[0] + k * k * B[0] + k * C[0]) / denom, (A[1] + k * k * B[1] + k * C[1]) / denom];
      const Q = [(k * A[0] + B[0] + k * k * C[0]) / denom, (k * A[1] + B[1] + k * k * C[1]) / denom];
      const R = [(k * k * A[0] + k * B[0] + C[0]) / denom, (k * k * A[1] + k * B[1] + C[1]) / denom];

      const numCore = (k - 1) * (k - 1);
      const sFlap = (k / denom) * 140;
      const sCore = (numCore / denom) * 140;

      let flaps = '';
      if (st >= 2) {
        flaps += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${P[0].toFixed(1)},${P[1].toFixed(1)}" fill="rgba(14,165,233,0.22)"/>`;
      }
      if (st >= 3) {
        flaps += `<polygon points="${B[0]},${B[1]} ${C[0]},${C[1]} ${Q[0].toFixed(1)},${Q[1].toFixed(1)}" fill="rgba(217,119,6,0.22)"/>`;
        flaps += `<polygon points="${C[0]},${C[1]} ${A[0]},${A[1]} ${R[0].toFixed(1)},${R[1].toFixed(1)}" fill="rgba(124,58,237,0.20)"/>`;
      }

      const corePoly = k > 1 ? `
        <polygon points="${P[0].toFixed(1)},${P[1].toFixed(1)} ${Q[0].toFixed(1)},${Q[1].toFixed(1)} ${R[0].toFixed(1)},${R[1].toFixed(1)}"
          fill="${st === 4 ? 'rgba(16,185,129,0.42)' : 'rgba(225,29,72,0.18)'}"
          stroke="${st === 4 ? '#10b981' : '#e11d48'}" stroke-width="2.2"/>
      ` : `<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="5" fill="#e11d48"/>`;

      const card = renderInfoCard(
        'TAM GIÁC TRUNG TÂM ROUTH — FEYNMAN',
        [
          { text: `S(ABC) = 140 cm², tỉ số vòng 1 : ${k}`, fill: 'var(--fg)' },
          { text: st >= 1 ? `Giao P=AD∩BE: (m_A,m_B,m_C)=(1,${k * k},${k})` : 'Ba đường AD, BE, CF tạo tam giác lõi PQR', fill: '#0ea5e9' },
          { text: st >= 1 ? `Tỉ số trên AD: AP : PD = ${k * k + k} : 1` : 'Tính tỉ số AP : PD bằng Mass Points', fill: '#d97706' },
          { text: st >= 2 ? `Mảnh viền S(ABP) = (${k}/${denom})·140 = ${sFlap.toFixed(1).replace('.0', '')}` : 'Tính diện tích mảnh viền ngoài △ABP', fill: '#7c3aed' },
          { text: st >= 3 ? `3 mảnh viền rời nhau = 3 × (${k}/${denom}) S` : 'Đối xứng xoay vòng A → B → C → A', fill: '#0ea5e9' },
          { text: st >= 3 ? `Tỉ phần lõi: (k−1)²/(k²+k+1) = ${numCore}/${denom}` : `Tổng mẫu số Routh: k² + k + 1 = ${denom}`, fill: '#10b981' },
          { text: st === 4 ? `S(PQR) = (${numCore}/${denom}) × 140 = ${sCore.toFixed(1).replace('.0', '')} cm²` : 'Thử k = 1 (trọng tâm: lõi thu về 0!)', fill: 'var(--muted)' }
        ],
        st === 4 ? `🎯 Đáp số: S(PQR) = ${sCore.toFixed(1).replace('.0', '')} cm²!` : (st === 0 ? 'Ba đường chia cạnh xoay vòng trên △ABC' : `Tỉ số lõi trung tâm = ${numCore}/${denom} S(ABC)`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Định Lý Routh & Tam Giác Lõi Trung Tâm 1/7 Của Feynman')}
        ${leftPanelBg()}
        <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(14,165,233,0.05)" stroke="var(--fg)" stroke-width="1.7"/>
        ${flaps}
        <line x1="${A[0]}" y1="${A[1]}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#0ea5e9" stroke-width="1.5"/>
        <line x1="${B[0]}" y1="${B[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#d97706" stroke-width="1.5"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${F[0].toFixed(1)}" y2="${F[1].toFixed(1)}" stroke="#7c3aed" stroke-width="1.5"/>
        ${corePoly}
        ${svgTxt(A[0], A[1] - 8, 'A', { size: 10, maxPx: 20 })}
        ${svgTxt(B[0] - 8, B[1] + 13, 'B', { size: 10, maxPx: 20 })}
        ${svgTxt(C[0] + 8, C[1] + 13, 'C', { size: 10, maxPx: 20 })}
        ${svgTxt(D[0], D[1] + 15, 'D', { size: 9.2, maxPx: 20, fill: '#0ea5e9' })}
        ${svgTxt(E[0] + 10, E[1], 'E', { size: 9.2, maxPx: 20, fill: '#d97706' })}
        ${svgTxt(F[0] - 10, F[1], 'F', { size: 9.2, maxPx: 20, fill: '#7c3aed' })}
        ${svgTxt(136, 255, st >= 3 ? `Lõi PQR chiếm ${numCore}/${denom} diện tích ABC` : `Tỉ lệ chia 3 cạnh: BD/DC = CE/EA = AF/FB = 1/${k}`, { size: 9.3, maxPx: 226, fill: st === 4 ? '#10b981' : 'var(--muted)' })}
        ${card}
      `;

      el.querySelector('#v33-303-4-lbl').textContent = `1 : ${k} (S_lõi / S = ${numCore}/${denom})`;
      el.querySelector('#v33-303-4-info').innerHTML = `Với tỉ số xoay vòng <code>1 : ${k}</code>: mỗi mảnh viền rộng <code>${k}/${denom} S</code>, tam giác lõi ở giữa chiếm <code>${numCore}/${denom} × 140 =</code> <b>${sCore.toFixed(1).replace('.0', '')} cm²</b>.`;
    }

    sl.addEventListener('input', () => {
      k = parseInt(sl.value, 10);
      if (st < 3) st = 3;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      k = 2;
      sl.value = '2';
      render();
    };
    render();
  });

  // ==========================================================================
  // 14. 307-2 — 2025 AMC 8 P23: 4-DIGIT ENDING IN 99, N = k^2 - 1 = p * q
  // ==========================================================================
  regVar('307-2', 'Sàng Ứng Viên N = k² − 1 Tận Cùng 99 & Kiểm Định Cặp Nguyên Tố Sinh Đôi', [
    '🖼️ <b>Hình gốc Đề 2 (2025 AMC 8 Câu 23):</b> Tìm số 4 chữ số tận cùng <code>99</code>, dạng <code>k² − 1</code> và là tích 2 số nguyên tố.',
    '👣 <b>Bước 1/4:</b> <code>N = k² − 1</code> tận cùng <code>99 ⇒ k²</code> tận cùng <code>00 ⇒ k ∈ {40, 50, 60, 70, 80, 90}</code> (chỉ có 6 ứng viên!).',
    '🔎 <b>Bước 2/4:</b> Viết <code>N = (k − 1)(k + 1)</code>: cả <code>k − 1</code> và <code>k + 1</code> phải là <b>cặp số nguyên tố sinh đôi</b>!',
    '⚠️ <b>Bước 3/4:</b> Cẩn thận bẫy <code>k = 90 → 89 × 91</code>: số <code>91 = 7 × 13</code> là HỢP SỐ nên 8099 có 3 thừa số nguyên tố (Loại)!',
    '🎯 <b>Đáp án Đề 2:</b> Duy nhất <b>1 số</b> thỏa mãn là <code>k = 60 ⇒ 3599 = 59 × 61</code>!'
  ], function (el) {
    const cands = [
      { k: 40, n: 1599, f1: '39 = 3×13', f2: '41 (NT)', ok: false, trap: false, reason: '39 chia hết cho 3 (3 thừa số NT)' },
      { k: 50, n: 2499, f1: '49 = 7²', f2: '51 = 3×17', ok: false, trap: false, reason: 'Cả 49 và 51 đều là hợp số' },
      { k: 60, n: 3599, f1: '59 (NT)', f2: '61 (NT)', ok: true, trap: false, reason: '59 và 61 đều nguyên tố ⇒ Đạt!' },
      { k: 70, n: 4899, f1: '69 = 3×23', f2: '71 (NT)', ok: false, trap: false, reason: '69 chia hết cho 3 (3 thừa số NT)' },
      { k: 80, n: 6399, f1: '79 (NT)', f2: '81 = 3⁴', ok: false, trap: false, reason: '81 = 3⁴ là hợp số' },
      { k: 90, n: 8099, f1: '89 (NT)', f2: '91 = 7×13!', ok: false, trap: true, reason: 'BẪY KINH ĐIỂN: 91 = 7 × 13 là hợp số!' }
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-307-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🔬 Kiểm định ứng viên k = 10m: <b id="v33-307-2-lbl" class="readout-mono">k = 60 (N = 3599)</b></span>
          <input id="v33-307-2-sl" type="range" min="0" max="5" value="2" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-307-2-info"></div>
      </div>
    `;
    let st = 0, idx = 2;
    const svg = el.querySelector('#v33-307-2-svg'), sl = el.querySelector('#v33-307-2-sl');

    function render() {
      const cur = cands[idx];
      let rows = '';
      cands.forEach((c, i) => {
        const y = 50 + i * 33;
        const isSel = i === idx;
        let stroke = 'var(--border)', bg = 'var(--card)', txtCol = 'var(--fg)', label = `k=${c.k} → N=${c.n}`;
        if (st === 0) {
          label = `Ứng viên #${i + 1}: N = ____99`;
          txtCol = 'var(--muted)';
        } else if (st === 1) {
          label = `k = ${c.k} → N = ${c.n}`;
          txtCol = '#0ea5e9';
        } else if (st === 2) {
          const mult3 = c.k !== 60 && c.k !== 90;
          label = `${c.n} = ${c.k - 1} × ${c.k + 1}${mult3 ? ' (⋮3 Loại)' : ' (?)'}`;
          txtCol = mult3 ? 'var(--muted)' : '#d97706';
          if (!mult3) stroke = '#d97706';
        } else if (st === 3) {
          if (c.trap) { stroke = '#e11d48'; bg = 'rgba(225,29,72,0.13)'; txtCol = '#e11d48'; label = '8099 = 89 × (7×13) — BẪY 91!'; }
          else if (c.ok) { stroke = '#0ea5e9'; txtCol = '#0ea5e9'; label = '3599 = 59 × 61 (Cả 2 nguyên tố)'; }
          else { txtCol = 'var(--muted)'; label = `${c.n} = ${c.k - 1} × ${c.k + 1} (Loại)`; }
        } else {
          if (c.ok) { stroke = '#10b981'; bg = 'rgba(16,185,129,0.18)'; txtCol = '#10b981'; label = '✓ 3599 = 59 × 61 (DUY NHẤT)'; }
          else { txtCol = 'var(--muted)'; label = `✗ ${c.n} = ${c.f1} × ${c.f2}`; }
        }
        if (isSel && st >= 1) stroke = c.ok && st === 4 ? '#10b981' : '#7c3aed';
        rows += `<rect x="24" y="${y}" width="224" height="27" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${isSel ? 2.1 : 1.1}"/>`;
        rows += svgTxt(136, y + 17.5, label, { size: 9.4, maxPx: 210, fill: txtCol });
      });

      const card = renderInfoCard(
        'SÀNG ỨNG VIÊN 2025 AMC 8 — CÂU 23',
        [
          { text: 'Điều kiện: 1000 ≤ N ≤ 9999, tận cùng 99', fill: 'var(--fg)' },
          { text: st >= 1 ? 'N + 1 = k² tận cùng 00 ⇒ 10 | k' : 'N kém số chính phương k² đúng 1 đơn vị', fill: '#0ea5e9' },
          { text: st >= 1 ? 'k ∈ {40, 50, 60, 70, 80, 90} (6 số)' : 'Khoanh vùng k để N có đúng 4 chữ số', fill: '#d97706' },
          { text: st >= 2 ? 'N = (k−1)(k+1) là tích 2 số nguyên tố' : 'Hằng đẳng thức hiệu hai bình phương', fill: '#7c3aed' },
          { text: st >= 1 ? `Soi k=${cur.k}: ${cur.n} = (${cur.f1})·(${cur.f2})` : 'Cả hai nhân tử phải đồng thời nguyên tố', fill: cur.ok ? '#10b981' : '#e11d48' },
          { text: st >= 2 ? cur.reason : 'Loại các cặp có nhân tử chia hết cho 3, 7', fill: 'var(--fg)' },
          { text: st === 4 ? 'Chỉ có k = 60 ⇒ N = 3599 thỏa mãn!' : 'Cảnh giác các hợp số giả dạng nguyên tố!', fill: st === 4 ? '#10b981' : 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: Duy nhất 1 số (3599)!' : (st === 0 ? 'Ba màng lọc số học cho số 4 chữ số' : `Kiểm tra k = ${cur.k} → N = ${cur.n}`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Sàng 6 Ứng Viên N = k² − 1 Tận Cùng 99 & Bẫy Hợp Số 91 = 7 × 13')}
        ${leftPanelBg()}
        ${rows}
        ${card}
      `;

      el.querySelector('#v33-307-2-lbl').textContent = `k = ${cur.k} (N = ${cur.n})`;
      el.querySelector('#v33-307-2-info').innerHTML = `Ứng viên <code>k = ${cur.k}</code>: <code>N = ${cur.n} = (${cur.f1}) × (${cur.f2})</code> → <b>${cur.reason}</b>`;
    }

    sl.addEventListener('input', () => {
      idx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [2, 0, 1, 5, 2][s] ?? 2;
      sl.value = String(idx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 15. 307-3 — 2025 AMC 10A P3: ISOSCELES TRIANGLES WITH LONGEST SIDE 2025
  // ==========================================================================
  regVar('307-3', 'Phân Hoạch Hai Nhánh Đếm Tam Giác Cân Cạnh Nguyên Có Cạnh Dài Nhất 2025', [
    '🖼️ <b>Hình gốc Đề 3 (2025 AMC 10A Câu 3):</b> Đếm tam giác cân cạnh nguyên dương có cạnh dài nhất bằng <code>2025</code>.',
    '👣 <b>Bước 1/4:</b> Nhánh 1 — Hai cạnh bên cùng bằng <code>2025</code>: bộ <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code> ⇒ Có đủ <b>2025</b> tam giác (gồm cả tam giác đều)!',
    '🔎 <b>Bước 2/4:</b> Nhánh 2 — Đáy duy nhất dài <code>2025</code>: bộ <code>(a, a, 2025)</code> với <code>a &lt; 2025</code> (tách riêng để không đếm trùng tam giác đều!).',
    '📐 <b>Bước 3/4:</b> Bất đẳng thức tam giác <code>a + a &gt; 2025 ⇔ a ≥ 1013</code> ⇒ <code>a ∈ {1013..2024}</code> có <code>2024 − 1013 + 1 = 1012</code> tam giác!',
    '🎯 <b>Đáp án Đề 3:</b> Tổng hai nhánh rời nhau = <code>2025 + 1012 = <b>3037 tam giác</b></code>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-307-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>📏 Thử độ dài cạnh biến thiên x: <b id="v33-307-3-lbl" class="readout-mono">x = 1400</b></span>
          <input id="v33-307-3-sl" type="range" min="300" max="2025" step="25" value="1400" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-307-3-info"></div>
      </div>
    `;
    let st = 0, xVal = 1400;
    const svg = el.querySelector('#v33-307-3-svg'), sl = el.querySelector('#v33-307-3-sl');

    function render() {
      // Branch 1 visual: legs 2025, base xVal (always valid 1..2025)
      const b1Half = (xVal / 2025) * 44;
      const b1H = Math.sqrt(Math.max(64, 88 * 88 - b1Half * b1Half)) * 0.72;
      const b1BaseY = 122, b1Cx = 136;

      // Branch 2 visual: base 2025 (width 128px, half=64), legs a = xVal
      const validB2 = xVal >= 1013 && xVal < 2025;
      const eqB2 = xVal === 2025;
      const armPx = (xVal / 2025) * 128;
      const b2BaseY = 224, b2L = 72, b2R = 200;

      let branch2Shape = '';
      if (st >= 2) {
        if (xVal >= 1013) {
          const h2 = Math.sqrt(Math.max(4, armPx * armPx - 64 * 64)) * 0.55;
          const col = eqB2 ? '#d97706' : '#10b981';
          branch2Shape = `
            <polygon points="${b2L},${b2BaseY} ${b2R},${b2BaseY} 136,${(b2BaseY - h2).toFixed(1)}" fill="${eqB2 ? 'rgba(217,119,6,0.18)' : 'rgba(16,185,129,0.22)'}" stroke="${col}" stroke-width="2"/>
          `;
        } else {
          // Broken collapsed arms failing triangle inequality 2a <= 2025!
          branch2Shape = `
            <line x1="${b2L}" y1="${b2BaseY}" x2="${b2R}" y2="${b2BaseY}" stroke="var(--fg)" stroke-width="2"/>
            <line x1="${b2L}" y1="${b2BaseY}" x2="${(b2L + armPx * 0.96).toFixed(1)}" y2="${b2BaseY - 12}" stroke="#e11d48" stroke-width="2.2"/>
            <line x1="${b2R}" y1="${b2BaseY}" x2="${(b2R - armPx * 0.96).toFixed(1)}" y2="${b2BaseY - 12}" stroke="#e11d48" stroke-width="2.2"/>
          `;
        }
      }

      const card = renderInfoCard(
        'PHÂN HOẠCH RỜI NHAU 2 NHÁNH TAM GIÁC',
        [
          { text: 'Cạnh nguyên dương, max(3 cạnh) = 2025', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Nhánh 1: (2025, 2025, b), 1 ≤ b ≤ 2025' : 'Tách theo số lượng cạnh đạt cực đại 2025', fill: '#0ea5e9' },
          { text: st >= 1 ? '⇒ Luôn khép kín! Có đủ 2025 tam giác' : 'Kiểm tra bất đẳng thức tam giác từng nhánh', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Nhánh 2: (a, a, 2025) với a < 2025' : 'Tránh đếm lặp tam giác đều (2025,2025,2025)', fill: '#d97706' },
          { text: st >= 3 ? 'Điều kiện khép kín: 2a > 2025 ⇔ a ≥ 1013' : `Thử x = ${xVal}: 2x = ${2 * xVal} vs 2025`, fill: '#7c3aed' },
          { text: st >= 3 ? 'a ∈ {1013..2024} ⇒ 2024−1013+1 = 1012' : 'Nếu a ≤ 1012 hai cạnh bên gãy sập, hở đỉnh!', fill: '#10b981' },
          { text: st === 4 ? 'Cộng 2 nhánh: 2025 + 1012 = 3037' : `Tại x=${xVal}: Nhánh 2 ${validB2 ? 'HỢP LỆ ✓' : (eqB2 ? 'thuộc Nhánh 1' : 'HỞ ĐỈNH ✗')}`, fill: st === 4 ? '#10b981' : 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: 3037 tam giác cân!' : (st === 0 ? 'Bài toán đếm tam giác cân 2025 AMC 10A' : `Thử cạnh x = ${xVal} trên cả hai nhánh`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Phân Hoạch 2 Nhánh Tam Giác Cân Có Cạnh Dài Nhất Bằng 2025')}
        ${leftPanelBg()}
        ${svgTxt(136, 51, `Nhánh 1: (2025, 2025, b=${xVal}) — Luôn khép kín`, { size: 9.2, maxPx: 226, fill: '#0ea5e9' })}
        <polygon points="${(b1Cx - b1Half).toFixed(1)},${b1BaseY} ${(b1Cx + b1Half).toFixed(1)},${b1BaseY} ${b1Cx},${(b1BaseY - b1H).toFixed(1)}"
          fill="rgba(14,165,233,0.20)" stroke="#0ea5e9" stroke-width="2"/>
        <line x1="28" y1="138" x2="244" y2="138" stroke="var(--border)" stroke-dasharray="3 3"/>
        ${st >= 2 ? svgTxt(136, 155, `Nhánh 2: (a=${xVal}, a=${xVal}, đáy 2025)`, { size: 9.2, maxPx: 226, fill: validB2 ? '#10b981' : '#e11d48' }) : svgTxt(136, 184, 'Bấm bước tiếp để mở Nhánh 2 (đáy 2025)', { size: 9.4, maxPx: 218, fill: 'var(--muted)' })}
        ${branch2Shape}
        ${svgTxt(136, 250, st === 4 ? 'Tổng: 2025 (Nhánh 1) + 1012 (Nhánh 2) = 3037' : (st >= 2 ? (validB2 ? `2a = ${2 * xVal} > 2025 → Khép kín ✓` : (eqB2 ? 'a = 2025 đã tính ở Nhánh 1!' : `2a = ${2 * xVal} ≤ 2025 → Không khép kín ✗`)) : 'Nhánh 1 gồm b ∈ {1, 2, ..., 2025}'), { size: 9.4, maxPx: 226, fill: st === 4 ? '#10b981' : 'var(--fg)' })}
        ${card}
      `;

      el.querySelector('#v33-307-3-lbl').textContent = `x = ${xVal}`;
      el.querySelector('#v33-307-3-info').innerHTML = `Với <code>x = ${xVal}</code>: Nhánh 1 <code>(2025, 2025, ${xVal})</code> hợp lệ ✓ • Nhánh 2 <code>(${xVal}, ${xVal}, 2025)</code>: ${validB2 ? '<b>Khép kín hợp lệ ✓</b>' : (eqB2 ? '<b>Tam giác đều (đã đếm ở Nhánh 1)</b>' : '<b>Gãy hở đỉnh (2x ≤ 2025) ✗</b>')}.`;
    }

    sl.addEventListener('input', () => {
      xVal = parseInt(sl.value, 10);
      if (st < 3) st = 3;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      xVal = [1400, 1400, 800, 1500, 1600][s] ?? 1400;
      sl.value = String(xVal);
      render();
    };
    render();
  });

  // ==========================================================================
  // 16. 307-4 — DERANGEMENTS D_4 OF 4 HATS AMONG 24 PERMUTATIONS
  // ==========================================================================
  regVar('307-4', 'Ma Trận 24 Hoán Vị Của 4 Chiếc Mũ & Sàng Bù Trừ Hoán Vị Mất Trật Tự', [
    '🖼️ <b>Hình gốc Đề 4:</b> 4 bạn nhận ngẫu nhiên 4 chiếc mũ <code>(1, 2, 3, 4)</code> (tổng cộng <code>4! = 24</code> hoán vị).',
    '👣 <b>Bước 1/4:</b> Gạch bỏ mọi hoán vị có điểm bất động (<code>pᵢ = i</code>, tức có người nhận đúng mũ của mình)!',
    '🔎 <b>Bước 2/4:</b> Theo Bù trừ PIE: <code>24 − 4×6 + 6×2 − 4×1 + 1 = 24 − 24 + 12 − 4 + 1 = 9</code>!',
    '📐 <b>Bước 3/4:</b> Xét cấu trúc chu trình: <code>6</code> chu trình dài 4 + <code>3</code> cặp hoán đổi đôi <code>(ab)(cd)</code> = <b>9 cấu hình hợp lệ</b>!',
    '🎯 <b>Đáp án Đề 4:</b> Có đúng <b>D₄ = 9 cách phát mũ</b> không ai trùng mũ của mình!'
  ], function (el) {
    const perms = [
      '1234', '1243', '1324', '1342',
      '1423', '1432', '2134', '2143',
      '2314', '2341', '2413', '2431',
      '3124', '3142', '3214', '3241',
      '3412', '3421', '4123', '4132',
      '4213', '4231', '4312', '4321'
    ];
    function fixedPts(s) {
      const fp = [];
      for (let i = 0; i < 4; i++) if (Number(s[i]) === i + 1) fp.push(i + 1);
      return fp;
    }
    function isDoubleSwap(s) {
      return fixedPts(s).length === 0 && Number(s[Number(s[0]) - 1]) === 1;
    }

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-307-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎩 Soi hoán vị thứ #k / 24: <b id="v33-307-4-lbl" class="readout-mono">#8: (2,1,4,3)</b></span>
          <input id="v33-307-4-sl" type="range" min="0" max="23" value="7" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-307-4-info"></div>
      </div>
    `;
    let st = 0, idx = 7;
    const svg = el.querySelector('#v33-307-4-svg'), sl = el.querySelector('#v33-307-4-sl');

    function render() {
      const cur = perms[idx];
      const curFp = fixedPts(cur);

      let grid = '';
      perms.forEach((s, i) => {
        const r = Math.floor(i / 4), c = i % 4;
        const x = 22 + c * 57, y = 48 + r * 30;
        const fp = fixedPts(s);
        const der = fp.length === 0;
        const dbl = isDoubleSwap(s);
        let bg = 'var(--card)', stroke = 'var(--border)', col = 'var(--fg)';

        if (st >= 1 && !der) {
          bg = 'rgba(225,29,72,0.10)';
          col = 'var(--muted)';
          stroke = 'rgba(225,29,72,0.35)';
        } else if (st === 3 && der) {
          bg = dbl ? 'rgba(124,58,237,0.22)' : 'rgba(14,165,233,0.22)';
          stroke = dbl ? '#7c3aed' : '#0ea5e9';
          col = stroke;
        } else if (st === 4 && der) {
          bg = 'rgba(16,185,129,0.24)';
          stroke = '#10b981';
          col = '#10b981';
        }
        if (i === idx) stroke = '#d97706';

        grid += `<rect x="${x}" y="${y}" width="51" height="24" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="${i === idx ? 2.2 : 1.1}"/>`;
        grid += svgTxt(x + 25.5, y + 15.5, s, { size: 9.6, maxPx: 44, fill: col });
      });

      const card = renderInfoCard(
        'HOÁN VỊ MẤT TRẬT TỰ (DERANGEMENT D₄)',
        [
          { text: 'Không gian mẫu: 4! = 24 cách phát mũ', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Loại cấu hình có pᵢ = i (15 ô bị trùng)' : 'Mất trật tự: p₁≠1, p₂≠2, p₃≠3, p₄≠4', fill: '#e11d48' },
          { text: st >= 2 ? 'PIE: 4! − C(4,1)3! + C(4,2)2! − C(4,3)1! + 1' : 'Dùng Nguyên lý Bù trừ (PIE) trên 4 tập', fill: '#0ea5e9' },
          { text: st >= 2 ? '= 24 − 24 + 12 − 4 + 1' : 'Trừ số cách có ≥1, cộng lại ≥2, trừ ≥3...', fill: '#d97706' },
          { text: st >= 3 ? 'Chu trình: 6 vòng 4 + 3 cặp đôi (ab)(cd)' : 'Hoặc phân tích theo độ dài chu trình rời', fill: '#7c3aed' },
          { text: `Đang chọn #${idx + 1}: (${cur.split('').join(',')})`, fill: '#d97706' },
          { text: curFp.length === 0 ? '⇒ Hợp lệ! Không ai trùng mũ ✓' : `⇒ Trùng mũ tại vị trí: ${curFp.join(', ')} ✗`, fill: curFp.length === 0 ? '#10b981' : '#e11d48' }
        ],
        st === 4 ? '🎯 Đáp số: D₄ = 9 cách phát mũ!' : (st === 0 ? 'Bảng 24 hoán vị của 4 chiếc mũ' : `Hoán vị (${cur}) ${curFp.length === 0 ? 'mất trật tự ✓' : 'có điểm bất động ✗'}`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Ma Trận 24 Hoán Vị Của 4 Chiếc Mũ & Nguyên Lý Bù Trừ Derangement')}
        ${leftPanelBg()}
        ${grid}
        ${svgTxt(136, 248, st >= 3 ? '6 chu trình bậc 4 + 3 tích đôi (ab)(cd)' : `Đang soi: (${cur.split('').join(',')})`, { size: 9.5, maxPx: 226, fill: st === 4 ? '#10b981' : '#d97706' })}
        ${card}
      `;

      el.querySelector('#v33-307-4-lbl').textContent = `#${idx + 1}: (${cur.split('').join(',')})`;
      el.querySelector('#v33-307-4-info').innerHTML = curFp.length === 0
        ? `Hoán vị <code>(${cur.split('').join(',')})</code>: <b>Không ai đội đúng mũ của mình ✓</b> (${isDoubleSwap(cur) ? 'Cặp hoán đổi đôi (ab)(cd)' : 'Chu trình đơn dài 4'}).`
        : `Hoán vị <code>(${cur.split('').join(',')})</code> bị loại vì học sinh vị trí <b>${curFp.join(', ')}</b> nhận đúng mũ của mình.`;
    }

    sl.addEventListener('input', () => {
      idx = parseInt(sl.value, 10);
      if (st < 1) st = 1;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [0, 0, 7, 9, 7][s] ?? 7;
      sl.value = String(idx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 17. 308-2 — 2024 AMC 10B P12: SPERNER ANTICHAIN C(n, floor(n/2)) >= 100
  // ==========================================================================
  regVar('308-2', 'Định Lý Sperner Về Họ Tập Con Không Bao Hàm Nhau & Hệ Số Nhị Thức Giữa', [
    '🖼️ <b>Hình gốc Đề 2:</b> Cần tạo ra <code>100</code> tập con cỡ <code>k</code> đôi một không bao hàm nhau từ <code>n</code> ngôn ngữ.',
    '👣 <b>Bước 1/4:</b> Hai tập con cùng cỡ <code>k</code> hễ khác nhau là tự khắc mỗi tập có 1 ngôn ngữ tập kia không biết ⇒ Cần <code>C(n, k) ≥ 100</code>!',
    '🔎 <b>Bước 2/4:</b> Với mỗi <code>n</code>, số tập con đạt đỉnh cao nhất tại <code>k = ⌊n/2⌋</code>. Tại <code>n = 8</code>: <code>C(8, 4) = 70 &lt; 100</code> (chưa chạm vạch 100)!',
    '📐 <b>Bước 3/4:</b> Tăng lên <code>n = 9</code> (với <code>k = 4</code> hoặc <code>5</code>): <code>C(9, 4) = 126 ≥ 100</code> vượt qua vạch mục tiêu!',
    '🎯 <b>Đáp án Đề 2:</b> Số ngôn ngữ tối thiểu là <b>n = 9</b>!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-308-2-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🌐 Tổng số ngôn ngữ thử nghiệm n: <b id="v33-308-2-lbl" class="readout-mono">n = 9 → C(9,4) = 126</b></span>
          <input id="v33-308-2-sl" type="range" min="4" max="10" value="9" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-308-2-info"></div>
      </div>
    `;
    let st = 0, nVal = 9;
    const svg = el.querySelector('#v33-308-2-svg'), sl = el.querySelector('#v33-308-2-sl');
    const ns = [4, 5, 6, 7, 8, 9, 10];

    function render() {
      const kHalf = Math.floor(nVal / 2);
      const cap = nCr(nVal, kHalf);
      const yBase = 224;
      const sy = v => yBase - Math.min(260, v) * 0.61;
      const y100 = sy(100);

      let bars = '';
      const maxRevealN = st === 0 ? 0 : (st === 1 ? 6 : (st === 2 ? 8 : 10));
      ns.forEach((n, i) => {
        const x = 32 + i * 31;
        const val = nCr(n, Math.floor(n / 2));
        const top = sy(val);
        const h = yBase - top;
        const shown = n <= maxRevealN || i === ns.indexOf(nVal);
        const pass = val >= 100;
        const isSel = n === nVal;
        const col = !shown ? 'var(--border)' : (pass ? '#10b981' : '#e11d48');
        const fill = !shown ? 'rgba(148,163,184,0.10)' : (pass ? 'rgba(16,185,129,0.28)' : 'rgba(225,29,72,0.20)');
        bars += `<rect x="${x}" y="${shown ? top.toFixed(1) : yBase - 8}" width="21" height="${shown ? h.toFixed(1) : 8}" rx="3" fill="${fill}" stroke="${isSel ? '#d97706' : col}" stroke-width="${isSel ? 2.2 : 1.2}"/>`;
        bars += svgTxt(x + 10.5, 240, `n=${n}`, { size: 8.2, maxPx: 28, fill: isSel ? '#d97706' : 'var(--muted)' });
        if (shown) {
          bars += svgTxt(x + 10.5, top - 5, String(val), { size: 8.4, maxPx: 28, fill: col });
        }
      });

      const card = renderInfoCard(
        'HỌ TẬP CON SPERNER & NHỊ THỨC GIỮA',
        [
          { text: '100 học sinh, mỗi bạn nói đúng k ngôn ngữ', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Cùng cỡ k: A ≠ B ⇒ A ⊄ B và B ⊄ A!' : 'Đôi một không tập ngôn ngữ nào chứa tập kia', fill: '#0ea5e9' },
          { text: st >= 1 ? 'Cực đại hóa số tập con: chọn k = ⌊n/2⌋' : 'Định lý Sperner: Antichain lớn nhất = C(n,⌊n/2⌋)', fill: '#7c3aed' },
          { text: st >= 2 ? 'Tại n = 8: C(8, 4) = 70 < 100 (Thiếu 30!)' : 'So sánh đỉnh tam giác Pascal với mốc 100', fill: '#e11d48' },
          { text: st >= 3 ? 'Tại n = 9: C(9, 4) = 126 ≥ 100 (Đủ!)' : `Đang thử n = ${nVal}, k = ${kHalf}`, fill: '#10b981' },
          { text: `Sức chứa tại n=${nVal}: C(${nVal},${kHalf}) = ${cap}`, fill: cap >= 100 ? '#10b981' : '#d97706' },
          { text: st === 4 ? 'Giá trị nhỏ nhất thỏa mãn: n_min = 9' : (cap >= 100 ? '⇒ Đủ phân cho 100 học sinh ✓' : '⇒ Chưa đủ cho 100 học sinh ✗'), fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: Tối thiểu n = 9 ngôn ngữ!' : (st === 0 ? 'Vạch mục tiêu 100 tập con không bao hàm' : `Thử n = ${nVal}: tối đa ${cap} học sinh`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Biểu Đồ Hệ Số Nhị Thức Giữa C(n, ⌊n/2⌋) So Với Ngưỡng 100 Học Sinh')}
        ${leftPanelBg()}
        <line x1="26" y1="${yBase}" x2="250" y2="${yBase}" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="26" y1="${y100.toFixed(1)}" x2="250" y2="${y100.toFixed(1)}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.6"/>
        ${svgTxt(78, y100 - 5, 'Mốc 100 HS', { size: 8.8, maxPx: 82, fill: '#d97706' })}
        ${bars}
        ${svgTxt(136, 256, `Đang chọn n = ${nVal} → C(${nVal}, ${kHalf}) = ${cap}`, { size: 9.4, maxPx: 224, fill: cap >= 100 ? '#10b981' : '#e11d48' })}
        ${card}
      `;

      el.querySelector('#v33-308-2-lbl').textContent = `n = ${nVal} → C(${nVal},${kHalf}) = ${cap}`;
      el.querySelector('#v33-308-2-info').innerHTML = `Với <code>n = ${nVal}</code> ngôn ngữ (mỗi bạn học <code>k = ${kHalf}</code> ngôn ngữ): tạo được tối đa <code>C(${nVal}, ${kHalf}) = ${cap}</code> tập con (${cap >= 100 ? '<b>Đạt ≥ 100 ✓</b>' : '<b>Chưa đủ 100 ✗</b>'}).`;
    }

    sl.addEventListener('input', () => {
      nVal = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      nVal = [7, 6, 8, 9, 9][s] ?? 9;
      sl.value = String(nVal);
      render();
    };
    render();
  });

  // ==========================================================================
  // 18. 308-4 — MAXIMUM MEDIAN OF 5 MEDIANS FROM {1..25} ON 5x5 GRID
  // ==========================================================================
  regVar('308-4', 'Cực Đại Hóa Trung Vị Của 5 Trung Vị Trên Bảng Sắp Thứ Tự 5 × 5', [
    '🖼️ <b>Hình gốc Đề 4:</b> Tìm giá trị <b>LỚN NHẤT</b> của trung vị <code>M</code> của 5 trung vị từ tập <code>{1..25}</code>.',
    '👣 <b>Bước 1/4:</b> Sắp mỗi hàng tăng dần và cột trung vị (cột 3) tăng dần ⇒ <code>M</code> nằm ở tâm <code>(3, 3)</code>.',
    '🔎 <b>Bước 2/4:</b> Khóa khối góc <b>dưới-bên phải 3 × 3</b> (9 ô): mọi phần tử trong khối 9 ô này đều bắt buộc <code>≥ M</code>!',
    '📐 <b>Bước 3/4:</b> Để tồn tại 9 số phân biệt từ <code>{1..25}</code> đều <code>≥ M</code>, giá trị <code>M</code> tối đa không vượt quá <code>25 − 9 + 1 = 17</code> (tập <code>{17..25}</code>)!',
    '🎯 <b>Đáp án Đề 4:</b> <b>M<sub>max</sub> = 17</b> (cấu hình thực tế đạt 17 với khối góc dưới-phải <code>{17..25}</code>)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-308-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🎯 Thử đặt trung vị tâm M: <b id="v33-308-4-lbl" class="readout-mono">M = 17 (Hợp lệ ✓)</b></span>
          <input id="v33-308-4-sl" type="range" min="9" max="20" value="17" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-308-4-info"></div>
      </div>
    `;
    let st = 0, M = 17;
    const svg = el.querySelector('#v33-308-4-svg'), sl = el.querySelector('#v33-308-4-sl');

    function buildGrid(targetM) {
      if (targetM <= 17) {
        // Exact valid construction for ANY M in 9..17
        const used = new Set([1, 2, 3, 4, 5, 6, 7, 8, targetM, 18, 19, 20, 21, 22, 23, 24, 25]);
        const rem = [];
        for (let v = 1; v <= 25; v++) if (!used.has(v)) rem.push(v);
        return [
          [1, 2, 3, rem[0], rem[1]],
          [4, 5, 6, rem[2], rem[3]],
          [7, 8, targetM, 18, 19],
          [rem[4], rem[5], 20, 21, 22],
          [rem[6], rem[7], 23, 24, 25]
        ];
      }
      // Overflow demo when targetM > 17: bottom-right 3x3 demands targetM .. targetM+8 (> 25!)
      return [
        [1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10],
        [11, 12, targetM, targetM + 1, targetM + 2],
        [13, 14, targetM + 3, targetM + 4, targetM + 5],
        [15, 16, targetM + 6, targetM + 7, targetM + 8]
      ];
    }

    function render() {
      const mat = buildGrid(M);
      const valid = M <= 17;
      let cells = '';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const x = 31 + c * 42, y = 48 + r * 36;
          const val = mat[r][c];
          const inBlock = r >= 2 && c >= 2;
          const isCenter = r === 2 && c === 2;
          const isMedCol = c === 2;
          const over = val > 25;

          let bg = 'var(--card)', stroke = 'var(--border)', col = 'var(--fg)';
          if (st >= 1 && isMedCol) {
            stroke = '#0ea5e9';
            bg = 'rgba(14,165,233,0.12)';
          }
          if (st >= 2 && inBlock) {
            bg = over ? 'rgba(225,29,72,0.22)' : 'rgba(16,185,129,0.20)';
            stroke = over ? '#e11d48' : '#10b981';
            col = stroke;
          }
          if (isCenter && st >= 1) {
            stroke = valid ? (st === 4 ? '#10b981' : '#d97706') : '#e11d48';
            bg = valid ? 'rgba(217,119,6,0.22)' : 'rgba(225,29,72,0.26)';
            col = stroke;
          }

          const disp = st === 0 ? String(r * 5 + c + 1) : (over ? `${val}!` : String(val));
          cells += `<rect x="${x}" y="${y}" width="38" height="31" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="${isCenter ? 2.3 : 1.2}"/>`;
          cells += svgTxt(x + 19, y + 19.5, disp, { size: 9.8, maxPx: 34, fill: col });
        }
      }

      const availGeM = Math.max(0, 25 - M + 1);

      const card = renderInfoCard(
        'KHỐI KHÓA 3 × 3 TRUNG VỊ CỰC ĐẠI',
        [
          { text: 'Chia {1..25} thành 5 hàng, mỗi hàng 5 số', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Sắp tăng từng hàng & cột 3 ⇒ tâm (3,3)=M' : 'Lấy trung vị mỗi nhóm rồi lấy trung vị M', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Khối góc dưới-phải 3×3 có đúng 9 ô ≥ M' : 'Xét các phần tử bị ép lớn hơn hoặc bằng M', fill: '#10b981' },
          { text: st >= 3 ? 'Trong {1..25} cần có ít nhất 9 số ≥ M' : 'Đếm số phần tử khả dụng từ M đến 25', fill: '#d97706' },
          { text: st >= 3 ? '⇒ 25 − M + 1 ≥ 9 ⇔ M ≤ 17!' : `Đang thử M = ${M}: có ${availGeM} số trong [M..25]`, fill: '#7c3aed' },
          { text: valid ? `M = ${M}: đủ ${availGeM} ≥ 9 số (Hợp lệ ✓)` : `M = ${M}: thiếu số, tràn tới ${M + 8} > 25 ✗`, fill: valid ? '#10b981' : '#e11d48' },
          { text: st === 4 ? 'Đạt cực đại M_max = 17 (khối {17..25})' : 'Kéo thanh trượt M lên 18..20 để thấy tràn số!', fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: M lớn nhất bằng 17!' : (st === 0 ? 'Ma trận 25 số trước khi phân nhóm tối ưu' : `Thử tâm M = ${M}: ${valid ? 'Đủ 9 số ≥ M ✓' : 'Vượt quá 25 ✗'}`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Cực Đại Trung Vị Của 5 Trung Vị — Rào Chắn Khối 3 × 3 Góc Dưới Phải')}
        ${leftPanelBg()}
        ${cells}
        ${svgTxt(136, 248, st === 0 ? 'Tập nguồn 25 số nguyên {1, 2, ..., 25}' : (valid ? `Cột trung vị: [${mat.map(r => r[2]).join(', ')}] → M = ${M}` : `M = ${M} đòi số ${M + 8} > 25 (Bất khả thi!)`), { size: 9.4, maxPx: 226, fill: valid ? (st === 4 ? '#10b981' : '#0ea5e9') : '#e11d48' })}
        ${card}
      `;

      el.querySelector('#v33-308-4-lbl').textContent = `M = ${M} (${valid ? 'Hợp lệ ✓' : 'Tràn > 25 ✗'})`;
      el.querySelector('#v33-308-4-info').innerHTML = valid
        ? `Tại <code>M = ${M}</code>: tập <code>{${M}..25}</code> có <code>${availGeM} ≥ 9</code> số, dựng được ngay cấu hình 5 trung vị <code>[${mat.map(r => r[2]).join(', ')}]</code>!`
        : `Tại <code>M = ${M}</code>: khối <code>3 × 3</code> góc dưới-phải cần 9 số phân biệt <code>≥ ${M}</code> (lên tới <code>${M + 8} &gt; 25</code>) ⇒ <b>Bất khả thi!</b>`;
    }

    sl.addEventListener('input', () => {
      M = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      M = [17, 15, 17, 18, 17][s] ?? 17;
      sl.value = String(M);
      render();
    };
    render();
  });

  // ==========================================================================
  // 19. 306-4 — POWER-OF-2 STONE GAME ON 2027 STONES (MOD 3 INVARIANT)
  // ==========================================================================
  regVar('306-4', 'Trò Chơi Bốc Sỏi Lũy Thừa Của 2 & Bất Biến Đồng Dư Theo Modulo 3', [
    '🖼️ <b>Hình gốc Đề 4:</b> Có <code>2027</code> viên sỏi; mỗi lượt chỉ được bốc <code>2ᵏ ∈ {1, 2, 4, 8, 16, ...}</code> viên.',
    '👣 <b>Bước 1/4:</b> Kiểm tra các số nhỏ: <code>0 (L)</code>, <code>1 (W)</code>, <code>2 (W)</code>, nhưng tại <b>3</b> chỉ bốc được 1 hoặc 2 (đều dẫn tới W) ⇒ <b>3 là Tử huyệt (L)</b>!',
    '🔎 <b>Bước 2/4:</b> Mọi lũy thừa <code>2ᵏ</code> đều <b>không chia hết cho 3</b> (<code>2ᵏ mod 3 ∈ {1, 2}</code>)!',
    '📐 <b>Bước 3/4:</b> Do đó các bội số của 3 (<code>0, 3, 6, 9, ..., 2025</code>) chính là toàn bộ các chốt Tử huyệt (L)!',
    '🎯 <b>Đáp án Đề 4:</b> Vì <code>2027 ≡ 2 (mod 3)</code>, nước đi thắng nhỏ nhất của An là bốc <b>2 viên</b> (ép về <code>2025 ⋮ 3</code>; bốc 8, 32... cũng thắng nhưng <b>2</b> là nhỏ nhất)!'
  ], function (el) {
    const moves = [1, 2, 4, 8, 16, 32];
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-306-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪨 Thử nước đi đầu của An (2ᵏ viên): <b id="v33-306-4-lbl" class="readout-mono">Bốc 2 viên → còn 2025</b></span>
          <input id="v33-306-4-sl" type="range" min="0" max="5" value="1" class="ctrl-slider" style="max-width:185px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-306-4-info"></div>
      </div>
    `;
    let st = 0, mIdx = 1;
    const svg = el.querySelector('#v33-306-4-svg'), sl = el.querySelector('#v33-306-4-sl');

    function render() {
      const take = moves[mIdx];
      const rem = 2027 - take;
      const remMod = rem % 3;
      const winMove = remMod === 0;

      // 4 rows x 3 cols showing states 0..11 grouped by mod 3!
      let track = '';
      for (let n = 0; n < 12; n++) {
        const r = Math.floor(n / 3), c = n % 3;
        const x = 28 + c * 74, y = 62 + r * 31;
        const isL = c === 0;
        const revealed = st >= 2 || (st === 1 && n <= 3);
        const bg = !revealed ? 'var(--card)' : (isL ? 'rgba(225,29,72,0.18)' : 'rgba(16,185,129,0.16)');
        const stroke = !revealed ? 'var(--border)' : (isL ? '#e11d48' : '#10b981');
        const lbl = !revealed ? `n = ${n}` : `${n} (${isL ? 'L' : 'W'})`;
        track += `<rect x="${x}" y="${y}" width="66" height="24" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="1.3"/>`;
        track += svgTxt(x + 33, y + 15.5, lbl, { size: 9.2, maxPx: 58, fill: !revealed ? 'var(--muted)' : stroke });
      }

      const card = renderInfoCard(
        'PHÂN TÍCH TRẠNG THÁI THẮNG (W) / THUA (L)',
        [
          { text: 'Ban đầu: 2027 viên | Nước bốc: 2ᵏ viên', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Cơ sở: 0(L), 1(W), 2(W) ⇒ 3 là chốt Thua (L)' : 'Trạng thái L: mọi nước đi đều dẫn sang W', fill: '#e11d48' },
          { text: st >= 2 ? 'Vì 2ᵏ ≡ 1 hoặc 2 (mod 3), không bao giờ ⋮ 3' : 'Tìm quy luật chu kỳ của các chốt Tử huyệt L', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Từ bội của 3 (L) luôn bị bật sang không ⋮ 3' : 'Cột bên trái ứng với các số chia hết cho 3', fill: '#d97706' },
          { text: st >= 3 ? 'Từ n ≢ 0 (mod 3): luôn bốc được 1 hoặc 2 về L!' : 'Ngược lại từ W luôn ép đối thủ về lại L', fill: '#7c3aed' },
          { text: `Thử bốc 2^${mIdx} = ${take} ⇒ còn ${rem} (dư ${remMod})`, fill: winMove ? '#10b981' : '#e11d48' },
          { text: st === 4 ? 'Nhỏ nhất đẩy về ⋮3 là bốc 2¹ = 2 viên!' : (winMove ? '⇒ Bình nhận chốt L (An THẮNG ✓)' : '⇒ Bình nhận trạng thái W (An mất lợi thế ✗)'), fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: Bốc ít nhất 2 viên sỏi!' : (st === 0 ? 'Bàn cờ trạng thái trò chơi bốc sỏi 2ᵏ' : `Bốc ${take} viên → còn ${rem} (${winMove ? 'Chốt L ✓' : 'Chốt W ✗'})`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Trò Chơi Bốc Sỏi Lũy Thừa Của 2 Trên 2027 Viên & Chu Kỳ Tử Huyệt Mod 3')}
        ${leftPanelBg()}
        ${svgTxt(61, 53, '≡ 0 (mod 3)', { size: 8.8, maxPx: 66, fill: st >= 2 ? '#e11d48' : 'var(--muted)' })}
        ${svgTxt(135, 53, '≡ 1 (mod 3)', { size: 8.8, maxPx: 66, fill: st >= 2 ? '#10b981' : 'var(--muted)' })}
        ${svgTxt(209, 53, '≡ 2 (mod 3)', { size: 8.8, maxPx: 66, fill: st >= 2 ? '#10b981' : 'var(--muted)' })}
        ${track}
        <rect x="24" y="196" width="224" height="54" rx="8" fill="var(--card)" stroke="${winMove && st >= 3 ? '#10b981' : 'var(--border)'}" stroke-width="1.5"/>
        ${svgTxt(136, 215, `2027 − ${take} = ${rem} (mod 3 dư ${remMod})`, { size: 9.8, maxPx: 210, fill: winMove ? '#10b981' : '#d97706' })}
        ${svgTxt(136, 236, st === 0 ? 'An đi trước từ N = 2027 viên sỏi' : (winMove ? (take === 2 ? 'Nước thắng NHỎ NHẤT của An ✓' : `Thắng nhưng ${take} > 2 (chưa nhỏ nhất)`) : 'Sai lầm! Bình sẽ ép An về bội của 3'), { size: 9.4, maxPx: 212, fill: winMove ? '#10b981' : '#e11d48' })}
        ${card}
      `;

      el.querySelector('#v33-306-4-lbl').textContent = `Bốc ${take} viên → còn ${rem} (mod 3 = ${remMod})`;
      el.querySelector('#v33-306-4-info').innerHTML = winMove
        ? `An bốc <code>${take} = 2^${mIdx}</code> viên → đẩy Bình vào <code>${rem} ⋮ 3</code> (<b>Tử huyệt L</b>) ⇒ <b>An chắc chắn thắng!</b>${take === 2 ? ' (Và <b>2</b> là số viên nhỏ nhất!)' : ''}`
        : `An bốc <code>${take} = 2^${mIdx}</code> viên → còn <code>${rem} ≡ ${remMod} (mod 3)</code> ⇒ Bình bốc trả <code>${remMod}</code> viên để ép ngược An vào bội của 3!`;
    }

    sl.addEventListener('input', () => {
      mIdx = parseInt(sl.value, 10);
      if (st < 3) st = 3;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      mIdx = [0, 0, 2, 3, 1][s] ?? 1;
      sl.value = String(mIdx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 20. 304-3 — TWO CARD BOXES {1..5} x {6..10}: EVEN PRODUCT PROBABILITY
  // ==========================================================================
  regVar('304-3', 'Không Gian Mẫu 5 × 5 Hai Hộp Thẻ & Biến Cố Đối Tích Hai Số Chẵn Lẻ', [
    '🖼️ <b>Hình gốc Đề 3 (Chuyên Tuyên Quang 2025–2026):</b> Hộp I <code>{1,2,3,4,5}</code> × Hộp II <code>{6,7,8,9,10}</code> tạo thành lưới <code>25</code> ô đồng khả năng.',
    '👣 <b>Bước 1/4:</b> Tích hai số là LẺ khi và chỉ khi <b>cả hai thẻ đều LẺ</b>!',
    '🔎 <b>Bước 2/4:</b> Hộp I có <code>3</code> thẻ lẻ <code>{1,3,5}</code>; Hộp II có <code>2</code> thẻ lẻ <code>{7,9}</code> ⇒ Chỉ có đúng <code>3 × 2 = 6</code> ô tích lẻ!',
    '📐 <b>Bước 3/4:</b> Mọi ô còn lại trên bảng 25 ô đều cho tích CHẴN: <code>25 − 6 = 19</code> ô hợp lệ!',
    '🎯 <b>Đáp án Đề 3:</b> Xác suất tích chẵn = <code>1 − 6/25 = <b>19/25</b></code> (= 0.76)!'
  ], function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-304-3-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🃏 Rút thử cặp thẻ (Hộp I, Hộp II): <b id="v33-304-3-lbl" class="readout-mono">(2, 7) → Tích = 14</b></span>
          <input id="v33-304-3-sl" type="range" min="0" max="24" value="6" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-304-3-info"></div>
      </div>
    `;
    let st = 0, idx = 6;
    const svg = el.querySelector('#v33-304-3-svg'), sl = el.querySelector('#v33-304-3-sl');

    function render() {
      const rSel = Math.floor(idx / 5), cSel = idx % 5;
      const aSel = rSel + 1, bSel = cSel + 6, prodSel = aSel * bSel;
      const evenSel = prodSel % 2 === 0;

      let headers = '';
      for (let c = 0; c < 5; c++) {
        const b = c + 6;
        const oddB = b % 2 === 1;
        headers += svgTxt(73 + c * 36, 62, String(b), {
          size: 9.6, maxPx: 26, fill: st >= 1 && oddB ? '#e11d48' : 'var(--muted)'
        });
      }
      for (let r = 0; r < 5; r++) {
        const a = r + 1;
        const oddA = a % 2 === 1;
        headers += svgTxt(40, 88 + r * 31, String(a), {
          size: 9.6, maxPx: 24, fill: st >= 1 && oddA ? '#e11d48' : 'var(--muted)'
        });
      }

      let grid = '';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const a = r + 1, b = c + 6, prod = a * b;
          const isOdd = prod % 2 === 1;
          const isSel = r === rSel && c === cSel;
          const x = 56 + c * 36, y = 71 + r * 31;

          let bg = 'var(--card)', stroke = 'var(--border)', col = 'var(--fg)';
          if (st >= 2 && isOdd) {
            bg = 'rgba(225,29,72,0.20)';
            stroke = '#e11d48';
            col = '#e11d48';
          } else if (st >= 3 && !isOdd) {
            bg = 'rgba(16,185,129,0.22)';
            stroke = '#10b981';
            col = '#10b981';
          }
          if (isSel) stroke = '#d97706';

          grid += `<rect x="${x}" y="${y}" width="32" height="26" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="${isSel ? 2.3 : 1.1}"/>`;
          grid += svgTxt(x + 16, y + 16.5, String(prod), { size: 9.4, maxPx: 28, fill: col });
        }
      }

      const card = renderInfoCard(
        'BIẾN CỐ ĐỐI TRÊN LƯỚI 5 × 5 = 25 Ô',
        [
          { text: 'Hộp I: {1,2,3,4,5} | Hộp II: {6,7,8,9,10}', fill: 'var(--fg)' },
          { text: 'Không gian mẫu đồng khả năng: |Ω| = 5×5 = 25', fill: '#0ea5e9' },
          { text: st >= 1 ? 'Tích a·b LẺ ⇔ a lẻ VÀ b lẻ' : 'Xét tính chẵn lẻ của tích hai thẻ a × b', fill: '#d97706' },
          { text: st >= 2 ? 'Hộp I có 3 lẻ {1,3,5}; Hộp II có 2 lẻ {7,9}' : 'Đếm số thẻ lẻ độc lập ở từng hộp', fill: '#e11d48' },
          { text: st >= 2 ? '⇒ Biến cố đối (tích lẻ): 3 × 2 = 6 ô' : 'Nhân quy tắc đếm cho biến cố tích lẻ', fill: '#e11d48' },
          { text: st >= 3 ? 'Số ô tích CHẴN: 25 − 6 = 19 ô' : `Đang rút (${aSel}, ${bSel}) → tích ${prodSel} (${evenSel ? 'Chẵn' : 'Lẻ'})`, fill: '#10b981' },
          { text: st === 4 ? 'P(chẵn) = 1 − 6/25 = 19/25 = 0.76' : 'Dùng phần bù nhanh hơn cộng 3 trường hợp chẵn!', fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: P = 19/25!' : (st === 0 ? 'Ma trận 25 tích số đồng khả năng' : `Ô (${aSel}, ${bSel}) có tích ${prodSel} là số ${evenSel ? 'CHẴN ✓' : 'LẺ ✗'}`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Lưới Xác Suất 5 × 5 Hai Hộp Thẻ & Phương Pháp Phần Bù Tích Chẵn – Lẻ')}
        ${leftPanelBg()}
        ${headers}
        ${grid}
        ${svgTxt(140, 248, st >= 3 ? '19 ô tích Chẵn / 25 ô (6 ô tích Lẻ)' : `Đang chọn: Hộp I thẻ ${aSel} × Hộp II thẻ ${bSel} = ${prodSel}`, { size: 9.4, maxPx: 224, fill: st === 4 ? '#10b981' : '#d97706' })}
        ${card}
      `;

      el.querySelector('#v33-304-3-lbl').textContent = `(${aSel}, ${bSel}) → ${prodSel} (${evenSel ? 'Chẵn' : 'Lẻ'})`;
      el.querySelector('#v33-304-3-info').innerHTML = `Rút thẻ <code>${aSel}</code> (Hộp I) và <code>${bSel}</code> (Hộp II) được tích <code>${aSel} × ${bSel} = ${prodSel}</code> (${evenSel ? '<b>Số CHẴN ✓</b>' : '<b>Số LẺ — thuộc 6 ô biến cố đối ✗</b>'}).`;
    }

    sl.addEventListener('input', () => {
      idx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      idx = [6, 1, 11, 7, 12][s] ?? 6;
      sl.value = String(idx);
      render();
    };
    render();
  });

  // ==========================================================================
  // 21. 304-4 — GEOMETRIC PROBABILITY: BREAKING 1M STICK INTO TRIANGLE
  // ==========================================================================
  regVar('304-4', 'Xác Suất Hình Học Trên Hình Vuông Đơn Vị Khi Bẻ Thanh Gỗ Thành Tam Giác', [
    '🖼️ <b>Hình gốc Đề 4:</b> Chọn 2 điểm bẻ <code>x, y ∈ (0, 1)</code> độc lập trên hình vuông đơn vị <code>[0, 1]²</code>.',
    '👣 <b>Bước 1/4:</b> Xét nửa trên <code>x &lt; y</code> (diện tích <code>1/2</code>): ba đoạn gậy thu được là <code>x</code>, <code>y − x</code> và <code>1 − y</code>.',
    '🔎 <b>Bước 2/4:</b> Ba đoạn lập thành tam giác ⇔ mỗi đoạn <code>&lt; 1/2</code> ⇔ <code>x &lt; 1/2</code>, <code>y &gt; 1/2</code> và <code>y − x &lt; 1/2</code>!',
    '📐 <b>Bước 3/4:</b> Ba đường trung bình chia nửa hình vuông thành 4 tam giác bằng nhau — chỉ đúng <b>1 tam giác ở tâm</b> thỏa mãn (diện tích <code>1/8</code>)!',
    '🎯 <b>Đáp án Đề 4:</b> Gộp đối xứng cả hai nửa <code>x &lt; y</code> và <code>x &gt; y</code>: <code>2 × 1/8 = <b>1/4</b></code> (25%)!'
  ], function (el) {
    const samples = [
      [0.20, 0.42], [0.30, 0.68], [0.16, 0.82], [0.38, 0.72],
      [0.44, 0.58], [0.62, 0.88], [0.68, 0.30], [0.74, 0.36],
      [0.82, 0.20], [0.26, 0.62]
    ];

    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="v33-304-4-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>🪵 Thử cặp vị trí bẻ gậy (x, y): <b id="v33-304-4-lbl" class="readout-mono">(0.30, 0.68)</b></span>
          <input id="v33-304-4-sl" type="range" min="0" max="9" value="1" class="ctrl-slider" style="max-width:190px"/>
        </div>
        <div class="readout-box readout-mono" id="v33-304-4-info"></div>
      </div>
    `;
    let st = 0, sIdx = 1;
    const svg = el.querySelector('#v33-304-4-svg'), sl = el.querySelector('#v33-304-4-sl');
    const ox = 56, oy = 198, sz = 144;
    const sx = u => ox + u * sz;
    const sy = v => oy - v * sz;

    function render() {
      const [xv, yv] = samples[sIdx];
      const u1 = Math.min(xv, yv), u2 = Math.max(xv, yv);
      const s1 = u1, s2 = u2 - u1, s3 = 1 - u2;
      const ok = s1 < 0.5 && s2 < 0.5 && s3 < 0.5;

      let regions = '';
      if (st >= 1) {
        // Upper-left half x < y
        regions += `<polygon points="${sx(0)},${sy(0)} ${sx(0)},${sy(1)} ${sx(1)},${sy(1)}" fill="rgba(14,165,233,0.08)"/>`;
        regions += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(1)}" y2="${sy(1)}" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.3"/>`;
      }
      if (st >= 2) {
        // Midlines x = 0.5, y = 0.5, y - x = 0.5
        regions += `
          <line x1="${sx(0.5)}" y1="${sy(0)}" x2="${sx(0.5)}" y2="${sy(1)}" stroke="#d97706" stroke-dasharray="3 2" stroke-width="1.2"/>
          <line x1="${sx(0)}" y1="${sy(0.5)}" x2="${sx(1)}" y2="${sy(0.5)}" stroke="#d97706" stroke-dasharray="3 2" stroke-width="1.2"/>
          <line x1="${sx(0)}" y1="${sy(0.5)}" x2="${sx(0.5)}" y2="${sy(1)}" stroke="#7c3aed" stroke-width="1.4"/>
        `;
      }
      if (st >= 3) {
        // Valid upper-left central triangle: (0,0.5) - (0.5,0.5) - (0.5,1)
        regions += `<polygon points="${sx(0)},${sy(0.5)} ${sx(0.5)},${sy(0.5)} ${sx(0.5)},${sy(1)}" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="2"/>`;
      }
      if (st === 4) {
        // Symmetric lower-right central triangle: (0.5,0) - (0.5,0.5) - (1,0.5)
        regions += `<polygon points="${sx(0.5)},${sy(0)} ${sx(0.5)},${sy(0.5)} ${sx(1)},${sy(0.5)}" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="2"/>`;
      }

      // Broken stick bar at y = 224
      const bx = 34, bw = 204;
      const b1 = u1 * bw, b2 = (u2 - u1) * bw, b3 = (1 - u2) * bw;

      const card = renderInfoCard(
        'XÁC SUẤT HÌNH HỌC BẺ GẬY [0, 1]²',
        [
          { text: 'Không gian mẫu: hình vuông [0,1]² diện tích 1', fill: 'var(--fg)' },
          { text: st >= 1 ? 'Nửa x < y (S = 1/2): 3 đoạn x, y−x, 1−y' : 'Hai điểm bẻ độc lập x, y ∈ (0, 1)', fill: '#0ea5e9' },
          { text: st >= 2 ? 'Ghép được △ ⇔ mỗi đoạn đều < 1/2 mét' : 'Bất đẳng thức tam giác: đoạn dài nhất < tổng 2 đoạn kia', fill: '#d97706' },
          { text: st >= 2 ? '⇔ x < 1/2,  y > 1/2  và  y − x < 1/2' : 'Vì tổng 3 đoạn = 1 nên mỗi đoạn < 1/2', fill: '#7c3aed' },
          { text: st >= 3 ? 'Nửa x < y có 1/4 miền đạt ⇒ S₁ = 1/8' : '3 đường trung bình chia nửa vuông làm 4 phần', fill: '#10b981' },
          { text: `Mẫu thử (${xv.toFixed(2)}, ${yv.toFixed(2)}) → (${s1.toFixed(2)}, ${s2.toFixed(2)}, ${s3.toFixed(2)})`, fill: ok ? '#10b981' : '#e11d48' },
          { text: st === 4 ? 'Đối xứng 2 nửa: S = 1/8 + 1/8 = 1/4' : (ok ? '⇒ Mọi đoạn < 0.50: Ghép được tam giác ✓' : '⇒ Có đoạn ≥ 0.50: Không ghép được ✗'), fill: 'var(--muted)' }
        ],
        st === 4 ? '🎯 Đáp số: Xác suất = 1/4!' : (st === 0 ? 'Miền tọa độ điểm bẻ (x, y) và 3 đoạn gỗ' : `Thử (${xv.toFixed(2)}, ${yv.toFixed(2)}): ${ok ? 'Lập thành △ ✓' : 'Gãy lệch ✗'}`),
        st === 4
      );

      svg.innerHTML = `
        ${svgTitle('Xác Suất Hình Học Bẻ Thanh Gỗ 1 Mét Thành Ba Đoạn Ghép Được Tam Giác')}
        ${leftPanelBg()}
        <rect x="${ox}" y="${sy(1)}" width="${sz}" height="${sz}" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5"/>
        ${regions}
        <circle cx="${sx(xv).toFixed(1)}" cy="${sy(yv).toFixed(1)}" r="4.8" fill="${ok ? '#10b981' : '#e11d48'}" stroke="var(--card)" stroke-width="1.3"/>
        ${svgTxt(ox - 10, sy(1) + 4, '1', { size: 9, maxPx: 18, fill: 'var(--muted)' })}
        ${svgTxt(ox - 12, sy(0.5) + 3, '0.5', { size: 8.6, maxPx: 24, fill: 'var(--muted)' })}
        ${svgTxt(sx(0.5), oy + 14, '0.5', { size: 8.6, maxPx: 26, fill: 'var(--muted)' })}
        ${svgTxt(sx(1), oy + 14, '1', { size: 9, maxPx: 18, fill: 'var(--muted)' })}

        <!-- 3-segment stick preview -->
        <rect x="${bx}" y="224" width="${Math.max(2, b1 - 1.5).toFixed(1)}" height="9" rx="2" fill="#0ea5e9"/>
        <rect x="${(bx + b1 + 0.8).toFixed(1)}" y="224" width="${Math.max(2, b2 - 1.5).toFixed(1)}" height="9" rx="2" fill="#d97706"/>
        <rect x="${(bx + b1 + b2 + 1.6).toFixed(1)}" y="224" width="${Math.max(2, b3 - 1.6).toFixed(1)}" height="9" rx="2" fill="#7c3aed"/>
        ${svgTxt(136, 250, `3 đoạn: ${s1.toFixed(2)}m | ${s2.toFixed(2)}m | ${s3.toFixed(2)}m (${ok ? 'Ghép △ ✓' : 'Hỏng ✗'})`, { size: 9.2, maxPx: 226, fill: ok ? '#10b981' : '#e11d48' })}
        ${card}
      `;

      el.querySelector('#v33-304-4-lbl').textContent = `(${xv.toFixed(2)}, ${yv.toFixed(2)})`;
      el.querySelector('#v33-304-4-info').innerHTML = `Bẻ tại <code>x = ${xv.toFixed(2)}, y = ${yv.toFixed(2)}</code> thu được 3 đoạn <code>(${s1.toFixed(2)}, ${s2.toFixed(2)}, ${s3.toFixed(2)})</code> → ${ok ? '<b>Đều &lt; 0.5m ⇒ Ghép khép kín thành tam giác ✓</b>' : '<b>Có đoạn ≥ 0.5m ⇒ Không thỏa mãn BĐT tam giác ✗</b>'}.`;
    }

    sl.addEventListener('input', () => {
      sIdx = parseInt(sl.value, 10);
      if (st < 2) st = 2;
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (s) {
      st = s;
      sIdx = [0, 1, 2, 3, 6][s] ?? 1;
      sl.value = String(sIdx);
      render();
    };
    render();
  });

})();
