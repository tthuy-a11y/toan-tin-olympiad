/* ==========================================================================
   8 NEW INTERACTIVE GRAPHICAL ENGINES FOR 2024–2026 COMPETITION ARCHETYPES
   All 8 initialize at clean Stage 0 (no spoilers) and expose VIZ_ACTIVE_SET_STAGE(0..4)
   ========================================================================== */

(function () {
  const reg = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});

  // --------------------------------------------------------------------------
  // 1. L6-D7 (107): PLACE-VALUE SHIFT 10N + d - N = 9N + d = 2024 (KANGAROO 2024)
  // --------------------------------------------------------------------------
  reg.g6_placevalue = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vpv-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số 3 chữ số N = <b id="vpv-nl" class="readout-mono">224</b></span>
          <input id="vpv-n" type="range" min="180" max="260" value="224" class="ctrl-slider" style="max-width:190px" />
          <button id="vpv-win" class="btn btn-primary">🎯 Đưa về 224 &amp; d=8</button>
        </div>
        <div class="ctrl-row">
          <span>Chữ số ghép đuôi d = <b id="vpv-dl" class="readout-mono">8</b></span>
          <input id="vpv-d" type="range" min="0" max="9" value="8" class="ctrl-slider" style="max-width:240px" />
        </div>
        <div class="readout-box readout-mono" id="vpv-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vpv-svg'), nIn = el.querySelector('#vpv-n'), dIn = el.querySelector('#vpv-d');

    function render() {
      const N = parseInt(nIn.value, 10), d = parseInt(dIn.value, 10);
      const newNum = 10 * N + d, diff = newNum - N;
      const ok = (diff === 2024);

      el.querySelector('#vpv-nl').textContent = stage < 4 ? '? (ẩn N)' : String(N);
      el.querySelector('#vpv-dl').textContent = stage < 3 ? '? (ẩn d)' : String(d);

      const info = el.querySelector('#vpv-info');
      if (stage === 0) {
        info.innerHTML = `<div><b>Hình đề bài ban đầu:</b> Số 3 chữ số <code>N = [a][b][c]</code> khi viết thêm chữ số <code>[d]</code> vào bên phải thì tăng thêm đúng <b>2024</b> đơn vị.</div>`;
      } else if (stage === 1) {
        info.innerHTML = `<div><b>Bước 1 (Dịch hàng thập phân):</b> Viết thêm <code>d</code> vào bên phải biến <code>N</code> thành <b>10 khối N</b> cộng thêm mẩu đơn vị <b>d</b> (tức <code>10N + d</code>).</div>`;
      } else if (stage === 2) {
        info.innerHTML = `<div><b>Bước 2 (Trừ đi 1 khối N ban đầu):</b> Phần tăng thêm <code>2024</code> chính là <b>9 khối N + chữ số d</b>: <code>9N + d = 2024</code>!</div>`;
      } else if (stage === 3) {
        info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 3 (Chia có dư cho 9):</b> Vì <code>0 ≤ d ≤ 9</code> và <code>2024 = 9 × 224 + 8</code> (tổng chữ số 2+0+2+4 = 8), chữ số ghép đuôi bắt buộc là <b>d = 8</b>!</div>`;
      } else {
        info.innerHTML = `
          <div>Số mới − Số cũ: <code>${newNum} − ${N} = 9×${N} + ${d} = <b>${diff}</b></code></div>
          <div style="color:${ok ? 'var(--primary)' : 'var(--amber)'};font-weight:800;margin-top:3px;">
            ${ok ? '★ KHỚP ĐỀ KANGAROO 2024: N = 224, chữ số Brandon viết thêm là d = 8!' : `Đang thử nghiệm: chênh lệch = ${diff} (cần đúng 2024).`}
          </div>
        `;
      }

      let blocks = '';
      for (let i = 0; i < 10; i++) {
        const bx = 22 + i * 37, by = 114;
        const isOrig = (i === 0);
        const canceled = (stage >= 2 && isOrig);
        blocks += `
          <rect x="${bx}" y="${by}" width="34" height="36" rx="6"
            fill="${canceled ? 'rgba(239,68,68,0.16)' : 'rgba(59,130,246,0.24)'}"
            stroke="${canceled ? '#ef4444' : '#3b82f6'}" stroke-width="1.8" stroke-dasharray="${canceled ? '3,3' : ''}" />
          <text x="${bx + 17}" y="${by + 23}" text-anchor="middle" font-size="12" font-weight="800" fill="${canceled ? '#ef4444' : 'var(--fg)'}">
            ${stage >= 4 ? N : 'N'}
          </text>
          ${canceled ? `<line x1="${bx+4}" y1="${by+4}" x2="${bx+30}" y2="${by+32}" stroke="#ef4444" stroke-width="2" />` : ''}
        `;
      }

      svg.innerHTML = `
        <text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Giải Phẫu Thao Tác Ghép Thêm Chữ Số Vào Bên Phải</text>

        <rect x="46" y="42" width="126" height="40" rx="8" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2" />
        <text x="109" y="67" text-anchor="middle" font-size="15" font-weight="900" fill="var(--fg)">Ava: ${stage >= 4 ? N : 'a b c'}</text>

        <text x="206" y="67" text-anchor="middle" font-size="16" font-weight="900" fill="var(--primary)">+ 2024 ⟶</text>

        <rect x="248" y="42" width="114" height="40" rx="8" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2" />
        <text x="305" y="67" text-anchor="middle" font-size="15" font-weight="900" fill="var(--fg)">${stage >= 4 ? N : 'a b c'}0</text>
        <rect x="366" y="42" width="38" height="40" rx="8" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="2.4" />
        <text x="385" y="67" text-anchor="middle" font-size="16" font-weight="900" fill="#10b981">${stage >= 3 ? d : 'd?'}</text>

        ${stage >= 1 ? `
          <text x="22" y="105" font-size="12" font-weight="700" fill="var(--muted)">Số mới = 10 khối N + mẩu d:</text>
          ${blocks}
          <rect x="394" y="114" width="28" height="36" rx="6" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="2.2" />
          <text x="408" y="137" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${stage >= 3 ? d : 'd'}</text>
        ` : `
          <rect x="54" y="112" width="332" height="68" rx="10" fill="var(--card)" stroke="var(--border)" stroke-dasharray="4,3" />
          <text x="220" y="143" text-anchor="middle" font-size="13" font-weight="700" fill="var(--fg)">(Số 4 chữ số mới) − (Số 3 chữ số cũ) = 2024</text>
          <text x="220" y="165" text-anchor="middle" font-size="12" fill="var(--muted)">Bấm "▶ Bước tiếp theo" để tách cấu tạo thập phân!</text>
        `}

        ${stage >= 2 ? `
          <line x1="59" y1="166" x2="422" y2="166" stroke="#10b981" stroke-width="2.6" />
          <text x="240" y="188" text-anchor="middle" font-size="13.5" font-weight="900" fill="#10b981">
            Độ tăng = 9 × ${stage >= 4 ? N : 'N'} + ${stage >= 3 ? d : 'd'} = ${stage >= 4 ? diff : '2024'}
          </text>
        ` : ''}

        ${stage >= 3 ? `
          <rect x="48" y="204" width="344" height="38" rx="8" fill="var(--card)" stroke="#f59e0b" stroke-width="1.6" />
          <text x="220" y="228" text-anchor="middle" font-size="12.5" font-weight="800" fill="#f59e0b">
            2024 ÷ 9 = thương 224, dư 8  ⟹  N = 224 và chữ số ghép d = 8 ★
          </text>
        ` : ''}
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; nIn.value = 224; dIn.value = 8; render();
    };
    nIn.oninput = () => { stage = 4; render(); };
    dIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vpv-win').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 2. L6-D8 (108): COIN STACKS 1mm & 3mm -> HEIGHT 8mm (2026 AMC 8 P20)
  // --------------------------------------------------------------------------
  reg.g6_coinstack = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vcs-svg" viewBox="0 0 440 258" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Chiều cao cột xu: <b id="vcs-hl" class="readout-mono">H = 8 mm</b></span>
          <button id="vcs-8" class="btn btn-primary">🎯 Đề 2026 AMC 8 (H = 8 mm)</button>
        </div>
        <input id="vcs-h" type="range" min="1" max="9" value="8" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vcs-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vcs-svg'), hIn = el.querySelector('#vcs-h');

    function genStacks(H) {
      const res = [];
      const dfs = (rem, arr) => {
        if (rem === 0) { res.push(arr); return; }
        if (rem >= 1) dfs(rem - 1, arr.concat([1]));
        if (rem >= 3) dfs(rem - 3, arr.concat([3]));
      };
      dfs(H, []);
      // Sort by number of 3mm silver coins
      res.sort((a, b) => a.filter(x => x === 3).length - b.filter(x => x === 3).length);
      return res;
    }

    function render() {
      const H = parseInt(hIn.value, 10);
      el.querySelector('#vcs-hl').textContent = `H = ${H} mm`;
      const all = genStacks(H);

      const dp = [1];
      for (let i = 1; i <= 9; i++) dp[i] = dp[i - 1] + (i >= 3 ? dp[i - 3] : 0);

      let shown = [];
      if (stage === 0) shown = [];
      else if (stage === 1) shown = all.filter(s => s.filter(x => x === 3).length === 0);
      else if (stage === 2) shown = all.filter(s => s.filter(x => x === 3).length <= 1);
      else shown = all;

      const info = el.querySelector('#vcs-info');
      if (stage === 0) info.innerHTML = `<div><b>Hình đề bài (2026 AMC 8):</b> Xu Vàng dày <code>1 mm</code>, xu Bạc dày <code>3 mm</code>. Cần xếp chồng cao đúng <code>${H} mm</code> (có phân biệt thứ tự dưới–trên).</div>`;
      else if (stage === 1) info.innerHTML = `<div><b>Bước 1 (Dùng 0 xu Bạc):</b> Chỉ có <b>1 cách</b> xếp toàn xu Vàng (8 đồng 1 mm).</div>`;
      else if (stage === 2) info.innerHTML = `<div><b>Bước 2 (Thêm nhóm 1 xu Bạc + 5 xu Vàng):</b> Trượt đồng xu Bạc qua 6 vị trí tạo thêm <b>6 cách</b> (tổng tạm thời: <code>1 + 6 = 7</code>).</div>`;
      else if (stage === 3) info.innerHTML = `<div><b>Bước 3 (Thêm nhóm 2 xu Bạc + 2 xu Vàng):</b> Chọn 2 trong 4 vị trí đặt xu Bạc có <code>C(4,2) = 6</code> cách ⇒ Đủ <b>1 + 6 + 6 = 13 cột xu</b>!</div>`;
      else info.innerHTML = `<div style="color:var(--primary);font-weight:800;font-size:14.5px;">★ Với chiều cao H = ${H} mm: Có F(${H}) = ${H>=3?`F(${H-1}) + F(${H-3}) = ${dp[H-1]} + ${dp[H-3]} = `:''}${all.length} cách xếp!</div>`;

      let html = `<text x="220" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Các Cột Xu Hợp Lệ Cao H = ${H} mm (Vàng = 1 mm • Bạc = 3 mm)</text>`;

      const S = window.SVG_SPRITES;
      if (stage === 0) {
        html += `
          ${S.coin3D(120, 62, 16, { color: '#f59e0b', rim: '#fde68a', text: '1' })}
          ${S.coinDisc3D(78, 86, 84, 14, false)}
          <text x="120" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">Xu Vàng (dày 1 mm)</text>
          ${S.coin3D(300, 48, 17, { color: '#64748b', rim: '#e2e8f0', text: '3' })}
          ${S.coinDisc3D(258, 72, 84, 28, true)}
          <text x="300" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Xu Bạc (dày 3 mm)</text>
          <text x="220" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">Bấm "▶ Bước tiếp theo" để dựng từng nhóm cột xu cao 8 mm!</text>
        `;
      } else {
        const maxDraw = Math.min(shown.length, 19);
        const colW = Math.min(24, Math.floor(388 / Math.max(1, maxDraw)) - 4);
        const startX = 220 - (maxDraw * (colW + 4)) / 2;
        const unitH = Math.min(15, Math.floor(132 / H));
        const baseY = 176;

        for (let idx = 0; idx < maxDraw; idx++) {
          const st = shown[idx];
          const x = startX + idx * (colW + 4);
          let curY = baseY;
          st.forEach(c => {
            const hPx = c * unitH - 1.5;
            curY -= c * unitH;
            html += S.coinDisc3D(x, curY + 1, colW, Math.max(3, hPx), c === 3);
          });
          html += `<text x="${(x + colW / 2).toFixed(1)}" y="${baseY + 14}" text-anchor="middle" font-size="12" fill="var(--muted)">#${idx + 1}</text>`;
        }
      }

      // DP Strip at bottom
      html += `<text x="20" y="212" font-size="12" font-weight="800" fill="var(--muted)">Bảng DP F(h):</text>`;
      for (let i = 1; i <= 9; i++) {
        const x = 112 + (i - 1) * 35;
        const vis = (stage >= 4) || (stage >= 1 && i <= 3);
        const hi = (i === H && stage >= 3);
        html += `
          <rect x="${x}" y="198" width="31" height="44" rx="5"
            fill="${hi ? 'rgba(16,185,129,0.32)' : 'var(--card)'}" stroke="${hi ? '#10b981' : 'var(--border)'}" stroke-width="${hi ? 2.4 : 1.2}" />
          <text x="${x + 15.5}" y="214" text-anchor="middle" font-size="12" fill="var(--muted)">h=${i}</text>
          <text x="${x + 15.5}" y="234" text-anchor="middle" font-size="12" font-weight="900" fill="${hi ? '#10b981' : 'var(--fg)'}">${vis || hi ? dp[i] : '·'}</text>
        `;
      }
      svg.innerHTML = html;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; hIn.value = 8; render();
    };
    hIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vcs-8').onclick = () => window.VIZ_ACTIVE_SET_STAGE(4);
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 3. L7-D7 (207): STAINED GLASS TWO MOUNTAINS 8^2 + 12^2 - h^2 = 183 (2024 AMC 8 P24)
  // --------------------------------------------------------------------------
  reg.g7_mountains = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vmt-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Độ cao giao điểm thung lũng: <b id="vmt-hl" class="readout-mono">h = 5.0 ft</b></span>
          <button id="vmt-win" class="btn btn-primary">🎯 Khớp diện tích 183 ft² (h = 5)</button>
        </div>
        <input id="vmt-h" type="range" min="0" max="80" value="50" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vmt-info"></div>
      </div>
    `;
    let stage = 0, anim = null;
    const svg = el.querySelector('#vmt-svg'), hIn = el.querySelector('#vmt-h');
    window.VIZ_CLEANUP = () => { if (anim) cancelAnimationFrame(anim); };

    function animateH(target, dur = 1400) {
      if (anim) cancelAnimationFrame(anim);
      const s = parseFloat(hIn.value), t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur), ease = 1 - Math.pow(1 - p, 3);
        hIn.value = (s + (target - s) * ease).toFixed(1);
        render();
        if (p < 1) anim = requestAnimationFrame(tick); else anim = null;
      };
      anim = requestAnimationFrame(tick);
    }

    function render() {
      const h = parseFloat(hIn.value) / 10;
      const totalArea = 64 + 144 - h * h;
      const ok = Math.abs(h - 5.0) < 0.08;
      el.querySelector('#vmt-hl').textContent = stage === 0 ? 'h = ? ft' : `h = ${h.toFixed(1)} ft`;

      const info = el.querySelector('#vmt-info');
      if (stage === 0) info.innerHTML = `<div><b>Hình đề bài (2024 AMC 8 Câu 24):</b> Hai đỉnh núi vuông góc 90° cao <code>8 ft</code> và <code>12 ft</code> (sườn dốc 45°), tổng diện tích kính màu là <b>183 ft²</b>. Tìm độ cao giao điểm <b>h = ?</b></div>`;
      else if (stage === 1) info.innerHTML = `<div><b>Bước 1 (Tách rời hai ngọn núi):</b> Núi trái đáy <code>16</code> có diện tích <code>8² = 64</code>; núi phải đáy <code>24</code> có diện tích <code>12² = 144</code> (tổng <code>208 ft²</code>).</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 2 (Nhận diện tam giác chồng lấn):</b> Khi hai sườn 45° cắt nhau ở độ cao <code>h</code>, phần đè lên nhau cũng là tam giác vuông cân diện tích <b>h²</b>!</div>`;
      else info.innerHTML = `
        <div>Diện tích hợp = 8² + 12² − h² = 208 − (${h.toFixed(1)})² = <b style="color:${ok?'var(--primary)':'var(--amber)'}">${totalArea.toFixed(2)} ft²</b></div>
        <div style="color:var(--primary);font-weight:800;margin-top:3px;">${ok ? '★ ĐÚNG BẰNG 183 ft² KHI h² = 25 ⟹ h = 5 ft!' : 'Kéo thanh trượt để tổng diện tích đạt đúng 183.00 ft²!'}</div>
      `;

      // Geometry scaling: width = 16 + 24 - 2h = 40 - 2h (max 40 ft)
      const sc = 9.2, gy = 216;
      const totW = (40 - 2 * h) * sc;
      const ox = (440 - totW) / 2;
      const sx = (x) => ox + x * sc, sy = (y) => gy - y * sc;

      // Mountain 1: [0, 16], peak (8, 8). Mountain 2: [16 - 2h, 40 - 2h], peak (28 - 2h, 12).
      // Intersection: x = 16 - h, y = h!
      const m2L = 16 - 2 * h, m2Peak = 28 - 2 * h, m2R = 40 - 2 * h, ix = 16 - h;

      svg.innerHTML = `
        <line x1="16" y1="${gy}" x2="424" y2="${gy}" stroke="var(--fg)" stroke-width="2.2" />

        <polygon points="${sx(0).toFixed(1)},${gy} ${sx(8).toFixed(1)},${sy(8).toFixed(1)} ${sx(16).toFixed(1)},${gy}"
          fill="rgba(59,130,246,0.26)" stroke="#3b82f6" stroke-width="2.4" />
        <polygon points="${sx(m2L).toFixed(1)},${gy} ${sx(m2Peak).toFixed(1)},${sy(12).toFixed(1)} ${sx(m2R).toFixed(1)},${gy}"
          fill="rgba(139,92,246,0.26)" stroke="#8b5cf6" stroke-width="2.4" />

        ${(h > 0.1 && stage >= 2) ? `
          <polygon points="${sx(m2L).toFixed(1)},${gy} ${sx(ix).toFixed(1)},${sy(h).toFixed(1)} ${sx(16).toFixed(1)},${gy}"
            fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="2.4" />
          <text x="${sx(ix).toFixed(1)}" y="${(gy - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">h²=${(h*h).toFixed(0)}</text>
        ` : ''}

        <line x1="${sx(8).toFixed(1)}" y1="${gy}" x2="${sx(8).toFixed(1)}" y2="${sy(8).toFixed(1)}" stroke="#3b82f6" stroke-dasharray="3,3" />
        <text x="${sx(8).toFixed(1)}" y="${(sy(8) - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">Đỉnh 8 ft ${stage>=1?'(S=64)':''}</text>

        <line x1="${sx(m2Peak).toFixed(1)}" y1="${gy}" x2="${sx(m2Peak).toFixed(1)}" y2="${sy(12).toFixed(1)}" stroke="#8b5cf6" stroke-dasharray="3,3" />
        <text x="${sx(m2Peak).toFixed(1)}" y="${(sy(12) - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#8b5cf6">Đỉnh 12 ft ${stage>=1?'(S=144)':''}</text>

        ${h > 0.1 ? `
          <line x1="${sx(ix).toFixed(1)}" y1="${gy}" x2="${sx(ix).toFixed(1)}" y2="${sy(h).toFixed(1)}" stroke="#f59e0b" stroke-width="2.4" />
          <circle cx="${sx(ix).toFixed(1)}" cy="${sy(h).toFixed(1)}" r="5" fill="#f59e0b" stroke="#fff" stroke-width="1.5" />
          <text x="${sx(ix).toFixed(1)}" y="${(h >= 3.5 ? sy(h) + 19 : sy(h) - 9).toFixed(1)}" text-anchor="middle" font-size="12.2" font-weight="900" fill="#f59e0b">
            ${stage === 0 ? 'h = ?' : `h = ${h.toFixed(1)}`}
          </text>
        ` : ''}

        <text x="220" y="242" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">
          ${stage === 0 ? 'Tổng diện tích phần tranh kính = 183 ft²' : `S_hợp = 64 + 144 − h² = ${totalArea.toFixed(1)} ft²`}
        </text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (anim) cancelAnimationFrame(anim);
      stage = st;
      if (st === 0) { hIn.value = 50; render(); }
      else if (st === 1) { hIn.value = 0; render(); }
      else if (st === 2) { animateH(30, 1200); }
      else if (st === 3) { animateH(50, 1300); }
      else { hIn.value = 50; render(); }
    };
    hIn.oninput = () => { if (anim) cancelAnimationFrame(anim); stage = 4; render(); };
    el.querySelector('#vmt-win').onclick = () => { stage = 4; animateH(50, 1000); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 4. L7-D8 (208): INFINITE CHEESE SHARING 4 : 2 : 1 -> 4/7 (2025 AMC 8 P20)
  // --------------------------------------------------------------------------
  reg.g7_infcheese = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vic-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số lượt cắt đã thực hiện: <b id="vic-nl" class="readout-mono">0 lượt</b></span>
          <div style="display:flex;gap:5px;">
            <button id="vic-p1" class="btn btn-amber">+1 Nhát cắt</button>
            <button id="vic-12" class="btn btn-primary">🎯 Hội tụ 4 vòng (4/7)</button>
          </div>
        </div>
        <input id="vic-n" type="range" min="0" max="12" value="0" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vic-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vic-svg'), nIn = el.querySelector('#vic-n');
    const cols = ['#10b981', '#3b82f6', '#8b5cf6'];
    const names = ['Sarika', 'Dev', 'Rajiv'];

    function render() {
      const steps = parseInt(nIn.value, 10);
      el.querySelector('#vic-nl').textContent = `${steps} lượt cắt`;

      let rem = { x: 24, y: 34, w: 168, h: 168 };
      const pieces = [];
      const sums = [0, 0, 0];

      for (let s = 0; s < steps; s++) {
        const who = s % 3;
        const val = Math.pow(0.5, s + 1);
        sums[who] += val;
        if (s % 2 === 0) {
          // Vertical split: take left half
          pieces.push({ x: rem.x, y: rem.y, w: rem.w / 2, h: rem.h, who, s: s + 1 });
          rem = { x: rem.x + rem.w / 2, y: rem.y, w: rem.w / 2, h: rem.h };
        } else {
          // Horizontal split: take top half
          pieces.push({ x: rem.x, y: rem.y, w: rem.w, h: rem.h / 2, who, s: s + 1 });
          rem = { x: rem.x, y: rem.y + rem.h / 2, w: rem.w, h: rem.h / 2 };
        }
      }

      const info = el.querySelector('#vic-info');
      if (steps === 0) {
        info.innerHTML = `<div><b>Hình ban đầu (2025 AMC 8 Câu 20):</b> Tảng phô mai nguyên vẹn <code>100%</code>. Sarika → Dev → Rajiv sẽ luân phiên cắt một nửa phần còn lại.</div>`;
      } else if (steps <= 3) {
        info.innerHTML = `<div><b>Vòng 1 (${steps}/3 lượt):</b> Sarika = <code>${(sums[0]*100).toFixed(1)}%</code> | Dev = <code>${(sums[1]*100).toFixed(1)}%</code> | Rajiv = <code>${(sums[2]*100).toFixed(1)}%</code> ${steps===3?'— Chú ý tỉ lệ vàng <b>4 : 2 : 1</b>!':''}</div>`;
      } else {
        info.innerHTML = `
          <div style="color:var(--primary);font-weight:800;font-size:14.5px;">★ Sarika đã ăn: ${(sums[0]*100).toFixed(3)}% ⟶ Hội tụ về 4 / (4+2+1) = 4/7 (≈ 57.143%)!</div>
          <div style="color:var(--muted);margin-top:2px;">Tỉ lệ bất biến ở mọi chu kỳ: Sarika (4/7) : Dev (2/7) : Rajiv (1/7)</div>
        `;
      }

      let rects = `
        <rect x="24" y="34" width="168" height="168" rx="8" fill="rgba(250,204,21,0.30)" stroke="#f59e0b" stroke-width="2.2" />
        <!-- Swiss Emmental Cheese Holes -->
        <circle cx="58" cy="68" r="10" fill="rgba(180,83,9,0.24)" stroke="#d97706" stroke-opacity="0.45" stroke-width="1.2" />
        <circle cx="146" cy="64" r="12" fill="rgba(180,83,9,0.24)" stroke="#d97706" stroke-opacity="0.45" stroke-width="1.2" />
        <circle cx="104" cy="116" r="8.5" fill="rgba(180,83,9,0.24)" stroke="#d97706" stroke-opacity="0.45" stroke-width="1.2" />
        <circle cx="62" cy="158" r="11" fill="rgba(180,83,9,0.24)" stroke="#d97706" stroke-opacity="0.45" stroke-width="1.2" />
        <circle cx="154" cy="152" r="9" fill="rgba(180,83,9,0.24)" stroke="#d97706" stroke-opacity="0.45" stroke-width="1.2" />
      `;
      pieces.forEach(p => {
        rects += `
          <rect x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${p.w.toFixed(1)}" height="${p.h.toFixed(1)}"
            fill="${cols[p.who]}" fill-opacity="0.38" stroke="${cols[p.who]}" stroke-width="1.6" />
          ${(p.w >= 26 && p.h >= 22) ? `<text x="${(p.x + p.w/2).toFixed(1)}" y="${(p.y + p.h/2 + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">1/${1 << p.s}</text>` : ''}
        `;
      });

      const barW = 196, bx = 222;
      const targetX = bx + (4 / 7) * barW;
      let bars = '';
      names.forEach((nm, i) => {
        const y = 62 + i * 48, w = sums[i] * barW;
        bars += `
          <text x="${bx}" y="${y - 6}" font-size="12" font-weight="800" fill="${cols[i]}">${nm}: ${(sums[i] * 100).toFixed(2)}%</text>
          <rect x="${bx}" y="${y}" width="${barW}" height="18" rx="5" fill="var(--card)" stroke="var(--border)" />
          <rect x="${bx}" y="${y}" width="${w.toFixed(1)}" height="18" rx="5" fill="${cols[i]}" fill-opacity="0.78" />
        `;
      });

      svg.innerHTML = `
        <text x="108" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Tảng Phô Mai Chia Đôi</text>
        <text x="320" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Tỉ Lệ Tích Lũy &amp; Đích 4/7</text>
        ${rects}
        <text x="108" y="224" text-anchor="middle" font-size="12" fill="var(--muted)">Mẩu vàng còn lại: 1/${1 << steps}</text>
        ${bars}
        <line x1="${targetX.toFixed(1)}" y1="48" x2="${targetX.toFixed(1)}" y2="192" stroke="#10b981" stroke-width="2" stroke-dasharray="4,3" />
        <text x="${targetX.toFixed(1)}" y="212" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">Vạch giới hạn 4/7 (57.14%)</text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const mapSteps = [0, 1, 3, 6, 12];
      nIn.value = mapSteps[st] || 0;
      render();
    };
    nIn.oninput = render;
    el.querySelector('#vic-p1').onclick = () => { const v = parseInt(nIn.value, 10); nIn.value = v < 12 ? v + 1 : 0; render(); };
    el.querySelector('#vic-12').onclick = () => { nIn.value = 12; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 5. L8-D7 (307): 4-DIGIT PASSCODE PARTITION VIA HINGE "2" (2025 AMC 10A P12)
  // --------------------------------------------------------------------------
  reg.g8_passcode = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vpc-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Mẫu mật khẩu hợp lệ: <b id="vpc-sample" class="readout-mono" style="color:var(--primary)">—</b></span>
          <button id="vpc-gen" class="btn btn-primary">🎲 Sinh mã hợp lệ ngẫu nhiên</button>
        </div>
        <div class="readout-box readout-mono" id="vpc-info"></div>
      </div>
    `;
    let stage = 0, sample = ['?', '?', '?', '?'], sampleBranch = '';
    const svg = el.querySelector('#vpc-svg');

    function genRandomValid() {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      if (Math.random() < 32 / 464) {
        const pos2 = Math.floor(Math.random() * 4);
        sample = [0, 1, 2, 3].map(i => i === pos2 ? '2' : pick(['1', '9']));
        sampleBranch = 'Nhánh 1 (chứa số 2 vừa chẵn vừa nguyên tố)';
      } else {
        const idx = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
        sample = ['1', '1', '1', '1'];
        sample[idx[0]] = pick(['4', '6', '8']);
        sample[idx[1]] = pick(['3', '5', '7']);
        sample[idx[2]] = pick(['1', '9']);
        sample[idx[3]] = pick(['1', '9']);
        sampleBranch = 'Nhánh 2 (1 chẵn hợp số + 1 nguyên tố lẻ)';
      }
    }

    function render() {
      el.querySelector('#vpc-sample').textContent = sample.join(' - ') + (sampleBranch ? ` (${sampleBranch})` : '');
      const info = el.querySelector('#vpc-info');
      if (stage === 0) info.innerHTML = `<div><b>Hình đề bài (2025 AMC 10A Câu 12):</b> Mật khẩu 4 chữ số từ <code>{1..9}</code> có <b>đúng 1 chữ số chẵn</b> và <b>đúng 1 chữ số nguyên tố</b>.</div>`;
      else if (stage === 1) info.innerHTML = `<div><b>Bước 1 (Phân hoạch 9 chữ số):</b> Phát hiện chữ số bản lề <b>{2}</b> vừa chẵn vừa nguyên tố! Tách thành 4 rổ rời nhau: <code>{2}</code>, <code>{4,6,8}</code>, <code>{3,5,7}</code>, <code>{1,9}</code>.</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 2 (Nhánh 1 — Dùng chữ số 2):</b> Chọn 1/4 ô đặt số <code>2</code>, cả 3 ô còn lại lấy từ <code>{1, 9}</code> ⇒ <code>4 × 2³ = <b>32</b></code> mã!</div>`;
      else if (stage === 3) info.innerHTML = `<div style="color:var(--blue);font-weight:700;"><b>Bước 3 (Nhánh 2 — Không dùng số 2):</b> Chọn vị trí Chẵn &amp; Nguyên tố (<code>4×3 = 12</code>) × (<code>3×3</code> số) × <code>2²</code> ô trung lập = <b>432</b> mã!</div>`;
      else info.innerHTML = `<div style="color:var(--primary);font-weight:800;font-size:15px;">★ Tổng cộng: 32 (Nhánh có số 2) + 432 (Nhánh không có số 2) = 464 mật khẩu!</div>`;

      let slots = '';
      for (let i = 0; i < 4; i++) {
        const x = 122 + i * 52;
        slots += `
          <rect x="${x}" y="26" width="42" height="44" rx="8" fill="var(--card)" stroke="#10b981" stroke-width="2" />
          <text x="${x + 21}" y="54" text-anchor="middle" font-size="18" font-weight="900" fill="var(--fg)">${sample[i]}</text>
        `;
      }

      svg.innerHTML = `
        <text x="64" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">4 Ô KHÓA:</text>
        ${slots}

        ${stage === 0 ? `
          <rect x="34" y="96" width="372" height="132" rx="12" fill="var(--card)" stroke="var(--border)" />
          <text x="220" y="136" text-anchor="middle" font-size="14" font-weight="800" fill="var(--fg)">Tập chữ số cho phép: { 1, 2, 3, 4, 5, 6, 7, 8, 9 }</text>
          <text x="220" y="168" text-anchor="middle" font-size="12.5" fill="var(--muted)">Chữ số nào đóng cùng lúc cả 2 vai trò Chẵn và Nguyên tố?</text>
          <text x="220" y="194" text-anchor="middle" font-size="12" fill="#10b981" font-weight="700">Bấm "▶ Bước tiếp theo" để phân hoạch 4 miền chữ số rời nhau!</text>
        ` : `
          <rect x="16" y="86" width="94" height="62" rx="9" fill="rgba(245,158,11,0.24)" stroke="#f59e0b" stroke-width="2" />
          <text x="63" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">Chẵn &amp; Ng.tố</text>
          <text x="63" y="132" text-anchor="middle" font-size="16" font-weight="900" fill="var(--fg)">{ 2 }</text>

          <rect x="120" y="86" width="102" height="62" rx="9" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="1.8" />
          <text x="171" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">Chỉ Chẵn (3)</text>
          <text x="171" y="132" text-anchor="middle" font-size="14" font-weight="800" fill="var(--fg)">{ 4, 6, 8 }</text>

          <rect x="232" y="86" width="102" height="62" rx="9" fill="rgba(139,92,246,0.20)" stroke="#8b5cf6" stroke-width="1.8" />
          <text x="283" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#8b5cf6">Chỉ Ng.tố (3)</text>
          <text x="283" y="132" text-anchor="middle" font-size="14" font-weight="800" fill="var(--fg)">{ 3, 5, 7 }</text>

          <rect x="344" y="86" width="80" height="62" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.8" />
          <text x="384" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Trung lập</text>
          <text x="384" y="132" text-anchor="middle" font-size="14" font-weight="800" fill="var(--fg)">{ 1, 9 }</text>
        `}

        ${stage >= 2 ? `
          <rect x="16" y="164" width="194" height="76" rx="10" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8" />
          <text x="113" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">NHÁNH 1: Có chữ số "2"</text>
          <text x="113" y="207" text-anchor="middle" font-size="12" fill="var(--fg)">4 vị trí đặt "2" × 2³ ô {1,9}</text>
          <text x="113" y="228" text-anchor="middle" font-size="14" font-weight="900" fill="#f59e0b">= 32 mật khẩu</text>
        ` : ''}

        ${stage >= 3 ? `
          <rect x="222" y="164" width="202" height="76" rx="10" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2" />
          <text x="323" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">NHÁNH 2: Không có "2"</text>
          <text x="323" y="207" text-anchor="middle" font-size="12" fill="var(--fg)">(4×3 vị trí) × (3×3 số) × 2²</text>
          <text x="323" y="228" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">= 432 mật khẩu (Tổng 464 ★)</text>
        ` : ''}
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0 || st === 1) { sample = ['?', '?', '?', '?']; sampleBranch = ''; }
      else if (st === 2) { sample = ['1', '2', '9', '1']; sampleBranch = 'Mẫu Nhánh 1'; }
      else if (st === 3) { sample = ['4', '1', '7', '9']; sampleBranch = 'Mẫu Nhánh 2'; }
      else { sample = ['9', '6', '1', '5']; sampleBranch = 'Tổng 32 + 432 = 464 ★'; }
      render();
    };
    el.querySelector('#vpc-gen').onclick = () => { stage = 4; genRandomValid(); render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 6. L8-D8 (308): MEDIAN OF 5 MEDIANS 5x5 MATRIX -> MIN M = 9 (2026 AMC 8 P22)
  // --------------------------------------------------------------------------
  reg.g8_median25 = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vmd-svg" viewBox="0 0 440 258" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row" style="gap:6px;">
          <button id="vmd-min" class="btn btn-primary">★ Cấu hình nhỏ nhất (M = 9)</button>
          <button id="vmd-rand" class="btn btn-amber">🎲 Chia 5 nhóm ngẫu nhiên</button>
          <button id="vmd-max" class="btn">📈 Cực đại (M = 17)</button>
        </div>
        <div class="readout-box readout-mono" id="vmd-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vmd-svg');

    const naturalRows = [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25]
    ];
    const optMinRows = [
      [1, 2, 3, 20, 21],
      [4, 5, 6, 22, 23],
      [7, 8, 9, 24, 25],
      [10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19]
    ];
    const optMaxRows = [
      [7, 8, 9, 10, 11],
      [12, 13, 14, 15, 16],
      [1, 2, 17, 18, 19],
      [3, 4, 20, 21, 22],
      [5, 6, 23, 24, 25]
    ];
    let rows = naturalRows.map(r => r.slice());

    function sortMatrix(mat) {
      const sortedEach = mat.map(r => r.slice().sort((a, b) => a - b));
      sortedEach.sort((a, b) => a[2] - b[2]);
      return sortedEach;
    }

    function render() {
      const mat = sortMatrix(rows);
      const M = mat[2][2];
      const info = el.querySelector('#vmd-info');

      if (stage === 0) info.innerHTML = `<div><b>Hình đề bài (2026 AMC 8 Câu 22):</b> Chia 25 số <code>1..25</code> thành 5 nhóm (5 hàng). Ví dụ chia tự nhiên đang cho trung vị của 5 trung vị là <code>M = 13</code>. Hỏi <b>M nhỏ nhất</b> bằng bao nhiêu?</div>`;
      else if (stage === 1) info.innerHTML = `<div><b>Bước 1 (Sắp thứ tự từng hàng &amp; cột trung vị):</b> Xếp mỗi hàng tăng dần và xếp 5 cột trung vị (cột giữa) tăng dần từ trên xuống ⇒ <code>M</code> luôn nằm ở <b>ô tâm (Hàng 3, Cột 3)</b>!</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 2 (Khóa khối góc 3×3):</b> Toàn bộ <b>9 ô viền vàng</b> ở góc trên-trái (3 hàng đầu × 3 cột đầu) đều bắt buộc <code>≤ M</code> ⇒ Cần ít nhất 9 số <code>≤ M</code> nên <b>M ≥ 9</b>!</div>`;
      else info.innerHTML = `<div style="color:var(--primary);font-weight:800;font-size:14.5px;">✓ Trung vị 5 nhóm: [${mat.map(r=>r[2]).join(', ')}] ⟹ Trung vị M = ${M} ${M===9?'(Đạt cực tiểu M_min = 9 ★)':''}</div>`;

      let cells = '';
      for (let r = 0; r < 5; r++) {
        cells += `<text x="58" y="${62 + r * 38}" text-anchor="end" font-size="12" font-weight="700" fill="var(--muted)">Nhóm ${r + 1}</text>`;
        for (let c = 0; c < 5; c++) {
          const x = 70 + c * 62, y = 40 + r * 38;
          const isMedCol = (c === 2);
          const isCenter = (r === 2 && c === 2);
          const inTopLeft3x3 = (r <= 2 && c <= 2);

          let fill = 'var(--card)', stroke = 'var(--border)', sw = 1.4;
          if (isCenter && stage >= 1) { fill = 'rgba(16,185,129,0.38)'; stroke = '#10b981'; sw = 2.8; }
          else if (stage >= 2 && inTopLeft3x3) { fill = 'rgba(245,158,11,0.24)'; stroke = '#f59e0b'; sw = 2.2; }
          else if (isMedCol && stage >= 1) { fill = 'rgba(59,130,246,0.20)'; stroke = '#3b82f6'; sw = 1.8; }

          cells += `
            <rect x="${x}" y="${y}" width="54" height="31" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
            <text x="${x + 27}" y="${y + 20}" text-anchor="middle" font-size="13" font-weight="${isCenter || isMedCol ? '900' : '700'}" fill="var(--fg)">${mat[r][c]}</text>
          `;
        }
      }

      svg.innerHTML = `
        <text x="225" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">5 Nhóm (Đã xếp tăng dần) — Cột 3 Là Trung Vị Mỗi Nhóm</text>
        <text x="221" y="246" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">↑ Cột Trung Vị (Ô tâm = M = ${M})</text>
        ${cells}
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st <= 2) rows = naturalRows.map(r => r.slice());
      else rows = optMinRows.map(r => r.slice());
      render();
    };

    el.querySelector('#vmd-min').onclick = () => { stage = 4; rows = optMinRows.map(r => r.slice()); render(); };
    el.querySelector('#vmd-max').onclick = () => { stage = 4; rows = optMaxRows.map(r => r.slice()); render(); };
    el.querySelector('#vmd-rand').onclick = () => {
      stage = 4;
      const arr = Array.from({ length: 25 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
      rows = [0, 1, 2, 3, 4].map(i => arr.slice(i * 5, i * 5 + 5));
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 7. L9-D7 (407): SEMICIRCLE CHORD CD = 16 INVARIANT 32*PI (2025 AMC 10A P10)
  // --------------------------------------------------------------------------
  reg.g9_semicircle = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vsc-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Bán kính lớn R = <b id="vsc-rl" class="readout-mono">10.0</b></span>
          <input id="vsc-r" type="range" min="80" max="145" value="100" class="ctrl-slider" style="max-width:160px" />
          <button id="vsc-ext" class="btn btn-amber">⚡ Suy biến r → 0 (R=8)</button>
        </div>
        <div class="ctrl-row">
          <span>Dịch tâm bán nguyệt nhỏ trên AB:</span>
          <input id="vsc-shift" type="range" min="-100" max="100" value="0" class="ctrl-slider" style="max-width:190px" />
        </div>
        <div class="readout-box readout-mono" id="vsc-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vsc-svg'), rIn = el.querySelector('#vsc-r'), shIn = el.querySelector('#vsc-shift');

    function render() {
      const R = parseInt(rIn.value, 10) / 10;
      const r = Math.sqrt(Math.max(0, R * R - 64));
      // Allow shifting inner center O' within [-maxShift, maxShift] so inner semicircle stays inside outer & touches segment CD!
      const maxShift = Math.min(8, R - r);
      const shift = (parseInt(shIn.value, 10) / 100) * maxShift;

      el.querySelector('#vsc-rl').textContent = stage === 0 ? '? (chưa cho)' : R.toFixed(1);
      const info = el.querySelector('#vsc-info');
      if (stage === 0) info.innerHTML = `<div><b>Hình đề bài (2025 AMC 10A Câu 10):</b> Nửa đường tròn lớn đường kính <code>AB</code>, dây <code>CD = 16 ∥ AB</code> tiếp xúc với nửa đường tròn nhỏ bị khoét đi. Tính diện tích phần tô đậm!</div>`;
      else if (stage === 1) info.innerHTML = `<div><b>Bước 1 (Hạ đường cao OM ⊥ CD):</b> Đường kính vuông góc chia đôi dây cung ⇒ <code>MC = MD = 8</code>, và khoảng cách từ <code>CD</code> xuống <code>AB</code> bằng đúng bán kính nhỏ <b>OM = r</b>!</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 2 (Tam giác vuông OMC):</b> Theo Pythagore: <code>R² = r² + 8² ⟹ R² − r² = 64</code> (không phụ thuộc giá trị riêng của R và r)!</div>`;
      else if (stage === 3) info.innerHTML = `<div style="color:var(--blue);font-weight:700;"><b>Bước 3 (Cực hạn r → 0):</b> Khi bán nguyệt khoét co về 0, dây <code>CD = 16</code> hạ xuống trùng đường kính <code>AB = 16 (R = 8)</code> ⇒ Diện tích = <code>½π(8²) = 32π</code>!</div>`;
      else info.innerHTML = `
        <div>Hiện tại: R = ${R.toFixed(2)}, r = ${r.toFixed(2)} ⟹ R² − r² = ${(R*R - r*r).toFixed(2)}</div>
        <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:2px;">★ Diện tích tô đậm = ½π(R² − r²) = 32π (k = 32 BẤT BIẾN!)</div>
      `;

      const cx = 220, gy = 214, sc = Math.min(182 / R, 16.5);
      const sx = (x) => cx + x * sc, sy = (y) => gy - y * sc;
      const Rp = R * sc, rp = r * sc, oxSmall = sx(shift);

      // Even-odd path for shaded region (outer semicircle minus inner cut semicircle)
      const shadedPath = rp > 0.4
        ? `M ${sx(-R).toFixed(1)} ${gy} A ${Rp.toFixed(1)} ${Rp.toFixed(1)} 0 0 1 ${sx(R).toFixed(1)} ${gy}
           L ${(oxSmall + rp).toFixed(1)} ${gy} A ${rp.toFixed(1)} ${rp.toFixed(1)} 0 0 0 ${(oxSmall - rp).toFixed(1)} ${gy} Z`
        : `M ${sx(-R).toFixed(1)} ${gy} A ${Rp.toFixed(1)} ${Rp.toFixed(1)} 0 0 1 ${sx(R).toFixed(1)} ${gy} Z`;

      svg.innerHTML = `
        <path d="${shadedPath}" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="2.4" />
        <line x1="${sx(-R - 0.8).toFixed(1)}" y1="${gy}" x2="${sx(R + 0.8).toFixed(1)}" y2="${gy}" stroke="var(--fg)" stroke-width="2.2" />

        <line x1="${sx(-8).toFixed(1)}" y1="${sy(r).toFixed(1)}" x2="${sx(8).toFixed(1)}" y2="${sy(r).toFixed(1)}" stroke="#f59e0b" stroke-width="3" />
        <circle cx="${sx(-8).toFixed(1)}" cy="${sy(r).toFixed(1)}" r="4.2" fill="#f59e0b" />
        <text x="${(sx(-8) - 14).toFixed(1)}" y="${(sy(r) + 4).toFixed(1)}" font-size="12" font-weight="800" fill="#f59e0b">C</text>
        <circle cx="${sx(8).toFixed(1)}" cy="${sy(r).toFixed(1)}" r="4.2" fill="#f59e0b" />
        <text x="${(sx(8) + 8).toFixed(1)}" y="${(sy(r) + 4).toFixed(1)}" font-size="12" font-weight="800" fill="#f59e0b">D</text>
        <text x="${cx}" y="${(sy(r) - 9).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#f59e0b">Dây cung CD = 16</text>

        ${stage >= 1 && r > 0.2 ? `
          <line x1="${cx}" y1="${gy}" x2="${cx}" y2="${sy(r).toFixed(1)}" stroke="#3b82f6" stroke-width="2.2" stroke-dasharray="4,3" />
          <text x="${cx - 18}" y="${((gy + sy(r)) / 2 + 4).toFixed(1)}" font-size="12" font-weight="800" fill="#3b82f6">r</text>
          <circle cx="${cx}" cy="${sy(r).toFixed(1)}" r="4" fill="#3b82f6" />
          <text x="${cx + 42}" y="${(sy(r) + 14).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">MD = 8</text>
        ` : ''}

        ${stage >= 2 ? `
          <polygon points="${cx},${gy} ${cx},${sy(r).toFixed(1)} ${sx(8).toFixed(1)},${sy(r).toFixed(1)}"
            fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2.2" />
          <text x="${((cx + sx(8)) / 2 + 6).toFixed(1)}" y="${((gy + sy(r)) / 2 + 12).toFixed(1)}" font-size="12" font-weight="800" fill="#3b82f6">R</text>
        ` : ''}

        <circle cx="${sx(-R).toFixed(1)}" cy="${gy}" r="4" fill="var(--fg)" /><text x="${sx(-R).toFixed(1)}" y="${gy + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">A</text>
        <circle cx="${sx(R).toFixed(1)}" cy="${gy}" r="4" fill="var(--fg)" /><text x="${sx(R).toFixed(1)}" y="${gy + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">B</text>
        <circle cx="${cx}" cy="${gy}" r="4" fill="#3b82f6" /><text x="${cx}" y="${gy + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">O</text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; shIn.value = 0;
      if (st === 0) { rIn.value = 105; shIn.value = 35; }
      else if (st === 1) { rIn.value = 105; shIn.value = 0; }
      else if (st === 2) { rIn.value = 105; shIn.value = 0; }
      else if (st === 3) { rIn.value = 80; shIn.value = 0; }
      else { rIn.value = 100; shIn.value = 0; }
      render();
    };
    rIn.oninput = () => { stage = 4; render(); };
    shIn.oninput = () => { stage = 4; render(); };
    el.querySelector('#vsc-ext').onclick = () => { stage = 3; rIn.value = 80; shIn.value = 0; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // 8. L9-D8 (408): 6x6 BOOTSTRAP PERCOLATION & PERIMETER INVARIANT (CHUYEN HN 24-25)
  // --------------------------------------------------------------------------
  reg.g9_percolation = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vbp-svg" viewBox="0 0 440 262" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row" style="gap:5px;">
          <button id="vbp-step" class="btn btn-amber">+1 Bước lan đỏ</button>
          <button id="vbp-diag6" class="btn btn-primary">★ 6 Ô Đường chéo (Thắng!)</button>
          <button id="vbp-fail5" class="btn">⚠ Thử 5 Ô (Bị kẹt!)</button>
          <button id="vbp-clear" class="btn">↺ Xóa trắng</button>
        </div>
        <div class="readout-box readout-mono" id="vbp-info"></div>
      </div>
    `;
    const N = 6;
    let grid = Array.from({ length: N }, () => new Array(N).fill(0)); // 0=white, 1=initial seed, 2=infected
    let waveCount = 0, initCount = 0, initPerim = 0, stage = 0;
    const svg = el.querySelector('#vbp-svg');

    function calcPerimeter() {
      let p = 0;
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (!grid[r][c]) continue;
          [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= N || nc < 0 || nc >= N || !grid[nr][nc]) p++;
          });
        }
      }
      return p;
    }

    function countRed() {
      let cnt = 0;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (grid[r][c]) cnt++;
      return cnt;
    }

    function stepOneWave() {
      const nextCells = [];
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (grid[r][c]) continue;
          let nb = 0;
          [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < N && nc >= 0 && nc < N && grid[nr][nc]) nb++;
          });
          if (nb >= 2) nextCells.push([r, c]);
        }
      }
      nextCells.forEach(([r, c]) => { grid[r][c] = 2; });
      if (nextCells.length > 0) waveCount++;
      return nextCells.length;
    }

    function setDiagonalSeeds(k) {
      grid = Array.from({ length: N }, () => new Array(N).fill(0));
      for (let i = 0; i < k; i++) grid[i][i] = 1;
      waveCount = 0;
      initCount = k;
      initPerim = calcPerimeter();
    }

    function render() {
      const red = countRed(), perim = calcPerimeter();
      const info = el.querySelector('#vbp-info');

      if (stage === 0 && red === 0) {
        info.innerHTML = `<div><b>Hình đề bài (Chuyên Toán Hà Nội 2024–2025):</b> Bảng <code>6 × 6</code> (36 ô). Mỗi bước, ô trắng kề cạnh <code>≥ 2</code> ô đỏ sẽ hóa đỏ. Cần tô ban đầu ít nhất <b>k = ?</b> ô để phủ kín bảng? *(Nhấp vào ô để tự đặt thử!)*</div>`;
      } else if (stage === 1) {
        info.innerHTML = `<div style="color:var(--rose);font-weight:700;"><b>Thử k = 5 ô chéo:</b> Chu vi ban đầu <code>P₀ = 4×5 = 20 &lt; 24</code> ⇒ Chỉ lan tối đa được khối <code>5 × 5 = 25</code> ô rồi bị đóng băng vĩnh viễn!</div>`;
      } else {
        info.innerHTML = `
          <div>Số ô đỏ: <b style="color:${red===36?'var(--primary)':'var(--amber)'}">${red} / 36 ô</b> (Gốc: ${initCount} ô • Đã lan: ${waveCount} nhịp)</div>
          <div style="color:var(--primary);font-weight:800;margin-top:3px;">★ Bất biến Chu vi hiện tại: P = ${perim} (P₀ = ${initPerim} — Không bao giờ tăng! Đích 6×6 cần P = 24)</div>
        `;
      }

      const ox = 32, oy = 22, sz = 36;
      let cellsHtml = '';
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const x = ox + c * sz, y = oy + r * sz, val = grid[r][c];
          const fill = val === 1 ? 'rgba(239,68,68,0.52)' : (val === 2 ? 'rgba(245,158,11,0.38)' : 'var(--card)');
          cellsHtml += `
            <g data-rc="${r},${c}" style="cursor:pointer">
              <rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${fill}" stroke="var(--border)" stroke-width="1.2" />
              ${val === 1 ? `<text x="${x+18}" y="${y+23}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">★</text>` : ''}
            </g>
          `;
          // Highlight active perimeter edges in bright emerald!
          if (val > 0) {
            if (r === 0 || !grid[r-1][c]) cellsHtml += `<line x1="${x}" y1="${y}" x2="${x+sz}" y2="${y}" stroke="#10b981" stroke-width="3" pointer-events="none" />`;
            if (r === N-1 || !grid[r+1][c]) cellsHtml += `<line x1="${x}" y1="${y+sz}" x2="${x+sz}" y2="${y+sz}" stroke="#10b981" stroke-width="3" pointer-events="none" />`;
            if (c === 0 || !grid[r][c-1]) cellsHtml += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+sz}" stroke="#10b981" stroke-width="3" pointer-events="none" />`;
            if (c === N-1 || !grid[r][c+1]) cellsHtml += `<line x1="${x+sz}" y1="${y}" x2="${x+sz}" y2="${y+sz}" stroke="#10b981" stroke-width="3" pointer-events="none" />`;
          }
        }
      }

      svg.innerHTML = `
        ${cellsHtml}
        <rect x="264" y="22" width="160" height="216" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="344" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Đồng Hồ Bất Biến</text>
        <text x="344" y="82" text-anchor="middle" font-size="12" fill="var(--muted)">Chu vi vùng đỏ (viền xanh):</text>
        <text x="344" y="114" text-anchor="middle" font-size="24" font-weight="900" fill="${perim >= 24 ? '#10b981' : '#ef4444'}">P = ${perim}</text>
        <text x="344" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Đích cả bảng: P = 24</text>
        <line x1="280" y1="156" x2="408" y2="156" stroke="var(--border)" />
        <text x="344" y="178" text-anchor="middle" font-size="12" fill="var(--fg)">★ Ô đỏ gốc: ${initCount}</text>
        <text x="344" y="198" text-anchor="middle" font-size="12" fill="#f59e0b">■ Tổng ô đã đỏ: ${red}/36</text>
        <text x="344" y="222" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">${red===36 ? '✓ PHỦ KÍN 36 Ô!' : 'Nhấp ô lưới để thử!'}</text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) {
        grid = Array.from({ length: N }, () => new Array(N).fill(0));
        waveCount = 0; initCount = 0; initPerim = 0;
      } else if (st === 1) {
        setDiagonalSeeds(5);
        while (stepOneWave() > 0) {}
      } else if (st === 2) {
        setDiagonalSeeds(6);
      } else if (st === 3) {
        setDiagonalSeeds(6);
        stepOneWave();
        stepOneWave();
      } else {
        setDiagonalSeeds(6);
        while (stepOneWave() > 0) {}
      }
      render();
    };

    svg.addEventListener('click', (e) => {
      const g = e.target.closest('[data-rc]');
      if (!g) return;
      const [r, c] = g.getAttribute('data-rc').split(',').map(Number);
      stage = 4;
      // Convert current non-zero cells to seed manipulation if user clicks
      grid[r][c] = grid[r][c] ? 0 : 1;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (grid[i][j] === 2) grid[i][j] = 1;
      waveCount = 0;
      initCount = countRed();
      initPerim = calcPerimeter();
      render();
    });

    el.querySelector('#vbp-step').onclick = () => { stage = 4; stepOneWave(); render(); };
    el.querySelector('#vbp-diag6').onclick = () => { stage = 2; setDiagonalSeeds(6); render(); };
    el.querySelector('#vbp-fail5').onclick = () => window.VIZ_ACTIVE_SET_STAGE(1);
    el.querySelector('#vbp-clear').onclick = () => window.VIZ_ACTIVE_SET_STAGE(0);
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

})();
