/* ==========================================================================
   CORE 10 INTERACTIVE GRAPHICAL ENGINES — STEP-BY-STEP PEDAGOGICAL EDITION
   Supports initial clean problem diagram (Stage 0) -> progressive reveal (1..4)
   ========================================================================== */

window.VIZ_CLEANUP = null;
window.VIZ_ACTIVE_SET_STAGE = null;

function clearActiveViz() {
  if (typeof window.VIZ_CLEANUP === 'function') {
    window.VIZ_CLEANUP();
    window.VIZ_CLEANUP = null;
  }
  window.VIZ_ACTIVE_SET_STAGE = null;
}

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  r = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= r; i++) res = (res * (n - r + i)) / i;
  return Math.round(res);
}

// ============================================================================
// 01. 100 TỦ KHÓA & BẮT CẶP ƯỚC SỐ (L6 - Dạng 1)
// ============================================================================
function mountLockers(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v1-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Lượt học sinh: <b id="v1-k-lbl" class="readout-mono">Chưa ai đi (0/100)</b></span>
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button id="v1-step1" class="btn btn-amber">+1 Học sinh</button>
          <button id="v1-play" class="btn btn-primary">▶ Chạy chậm từng lượt</button>
          <button id="v1-rst" class="btn">↺ Đóng hết (0)</button>
        </div>
      </div>
      <input id="v1-slider" type="range" min="0" max="100" value="0" class="ctrl-slider" />
      <div class="readout-box">
        <div class="ctrl-row" style="margin-bottom:6px;">
          <b id="v1-sel-title">Giải phẫu Tủ #9</b>
          <span id="v1-open-total" class="readout-mono" style="color:var(--primary);font-weight:800;">Đang mở: 0 tủ</span>
        </div>
        <div id="v1-pairs" class="readout-mono" style="margin-bottom:6px;"></div>
        <div id="v1-verdict" style="color:var(--muted);font-size:12.5px;"></div>
      </div>
    </div>
  `;

  let curK = 0, selN = 9, timer = null, showPairHint = false;
  const svg = el.querySelector('#v1-svg');
  const slider = el.querySelector('#v1-slider');
  const playBtn = el.querySelector('#v1-play');

  const stop = () => {
    if (timer) { clearInterval(timer); timer = null; }
    playBtn.textContent = '▶ Chạy chậm từng lượt';
  };
  window.VIZ_CLEANUP = stop;

  function render() {
    const open = new Array(101).fill(false);
    for (let k = 1; k <= curK; k++) {
      for (let m = k; m <= 100; m += k) open[m] = !open[m];
    }
    let cnt = 0;
    for (let i = 1; i <= 100; i++) if (open[i]) cnt++;

    el.querySelector('#v1-k-lbl').textContent = curK === 0 ? 'Ban đầu: 100 tủ đều ĐÓNG (0/100)' : `Vừa qua: HS #${curK} / 100`;
    el.querySelector('#v1-open-total').textContent = `Đang mở: ${cnt} tủ`;

    let html = '';
    for (let i = 1; i <= 100; i++) {
      const idx = i - 1, r = Math.floor(idx / 10), c = idx % 10;
      const x = 8 + c * 42.6, y = 7 + r * 25.2;
      const isOpen = open[i];
      const touched = curK > 0 && (i % curK === 0) && curK < 100;
      const isSel = (i === selN);

      let fill = isOpen ? 'rgba(16, 185, 129, 0.28)' : 'var(--card)';
      let stroke = isOpen ? '#10b981' : 'var(--border)';
      let sw = isOpen ? 2 : 1.3;
      if (touched) { stroke = '#f59e0b'; sw = 2.6; }
      if (isSel) { stroke = '#8b5cf6'; sw = 3; }

      html += `
        <g data-n="${i}" style="cursor:pointer" transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
          <rect width="39.5" height="22" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
          <text x="19.7" y="15" text-anchor="middle" font-size="12" font-weight="${isOpen ? '800' : '600'}"
            fill="${isOpen ? 'var(--fg)' : 'var(--muted)'}">${i}</text>
        </g>
      `;
    }
    svg.innerHTML = html;

    el.querySelector('#v1-sel-title').textContent = `Tủ đang chọn #${selN} → Trạng thái: ${open[selN] ? 'MỞ ✓' : 'ĐÓNG'}`;
    if (!showPairHint && curK === 0) {
      el.querySelector('#v1-pairs').innerHTML = `Trạng thái ban đầu của đề bài: Cả 100 chiếc tủ từ 1 đến 100 đều đang đóng kín.`;
      el.querySelector('#v1-verdict').innerHTML = `Hãy bấm <b>"▶ Bước tiếp theo"</b> ở trên (hoặc <b>"+1 Học sinh"</b>) để xem từng học sinh đảo cửa tủ!`;
    } else {
      const pairs = [];
      let divs = 0;
      for (let d = 1; d * d <= selN; d++) {
        if (selN % d === 0) {
          const q = selN / d;
          if (d === q) { pairs.push(`<b style="color:var(--amber)">(${d}×${d})★</b>`); divs += 1; }
          else { pairs.push(`(${d},${q})`); divs += 2; }
        }
      }
      el.querySelector('#v1-pairs').innerHTML = `Các cặp ước của #${selN}: ${pairs.join('  ')}`;
      const sq = Math.round(Math.sqrt(selN)) ** 2 === selN;
      el.querySelector('#v1-verdict').innerHTML = sq
        ? `Tủ #${selN} có <b>${divs} ước (Số LẺ)</b> vì ${Math.sqrt(selN)} đứng lẻ một mình → Kết thúc chắc chắn <b>MỞ</b>!`
        : `Tủ #${selN} có <b>${divs} ước (Số CHẴN)</b> đi đủ từng cặp → Mở rồi lại Đóng triệt tiêu!`;
    }
  }

  window.VIZ_ACTIVE_SET_STAGE = function (stage) {
    stop();
    if (stage === 0) { curK = 0; selN = 9; showPairHint = false; }
    else if (stage === 1) { curK = 1; selN = 9; showPairHint = false; }
    else if (stage === 2) { curK = 10; selN = 9; showPairHint = true; }
    else if (stage === 3) { curK = 36; selN = 24; showPairHint = true; }
    else { curK = 100; selN = 36; showPairHint = true; }
    slider.value = curK;
    render();
  };

  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-n]');
    if (g) { selN = parseInt(g.getAttribute('data-n'), 10); showPairHint = true; render(); }
  });
  slider.addEventListener('input', () => { stop(); curK = parseInt(slider.value, 10); showPairHint = true; render(); });
  el.querySelector('#v1-step1').addEventListener('click', () => {
    stop(); if (curK < 100) curK++; slider.value = curK; showPairHint = true; render();
  });
  el.querySelector('#v1-rst').addEventListener('click', () => {
    stop(); curK = 0; slider.value = 0; showPairHint = false; render();
  });
  playBtn.addEventListener('click', () => {
    if (timer) { stop(); return; }
    if (curK >= 100) curK = 0;
    showPairHint = true;
    playBtn.textContent = '⏸ Tạm dừng';
    render();
    // Deliberate, slow 550ms pace so the student clearly watches each wave of multiples!
    timer = setInterval(() => {
      if (curK < 100) { curK++; slider.value = curK; render(); } else stop();
    }, 520);
  });

  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 02. HAI HÌNH VUÔNG KỀ NHAU & TAM GIÁC BẤT BIẾN (L6 - Dạng 6)
// ============================================================================
function mountTwoSquares(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v2-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Cạnh hình vuông phải: <b id="v2-x-lbl" class="readout-mono">x = 5.0 cm</b></span>
        <div style="display:flex; gap:6px;">
          <button id="v2-shear" class="btn btn-primary">🧲 Trượt chậm đỉnh F về B</button>
          <button id="v2-rst" class="btn">↺ Hình gốc (x=5)</button>
        </div>
      </div>
      <input id="v2-slider" type="range" min="0" max="110" value="50" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v2-readout"></div>
    </div>
  `;

  let xSide = 5.0, stage = 0, animId = null;
  const svg = el.querySelector('#v2-svg'), slider = el.querySelector('#v2-slider');
  const stop = () => { if (animId) { cancelAnimationFrame(animId); animId = null; } };
  window.VIZ_CLEANUP = stop;

  function animateTo(targetX, dur = 1600) {
    stop();
    const startX = xSide, t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      xSide = startX + (targetX - startX) * ease;
      slider.value = Math.round(xSide * 10);
      render();
      if (p < 1) animId = requestAnimationFrame(tick); else animId = null;
    };
    animId = requestAnimationFrame(tick);
  }

  function render() {
    el.querySelector('#v2-x-lbl').textContent = `x = ${xSide.toFixed(1)} cm`;
    const trapArea = ((8 + xSide) * xSide / 2).toFixed(2);
    const rd = el.querySelector('#v2-readout');

    if (stage === 0) {
      rd.innerHTML = `<div>Hình gốc của đề bài: Hình vuông trái cạnh <b>8 cm</b>, hình vuông phải cạnh <b>x cm</b> chưa biết. Cần tìm <b>S(ACF) = ?</b></div>`;
    } else if (stage === 1) {
      rd.innerHTML = `<div style="color:var(--blue);font-weight:700;">Dựng đường phụ: Hai đường chéo AC và BF cùng tạo góc 45° với đáy nên <b>AC ∥ BF</b>!</div>`;
    } else if (stage === 2) {
      rd.innerHTML = `<div style="color:var(--amber);font-weight:700;">Khi x thay đổi, đỉnh F trượt dọc đúng đường ray song song 45° → Chiều cao hạ xuống đáy AC không đổi!</div>`;
    } else {
      rd.innerHTML = `
        <div class="ctrl-row"><span>Diện tích tam giác ACF:</span><b style="font-size:15.5px;color:var(--primary);">32.00 cm² (= 8×8 / 2) ★</b></div>
        <div style="color:var(--muted);margin-top:3px;font-size:12px;">Kiểm chứng cộng-trừ: 32 + ${trapArea} − ${trapArea} = 32.00 cm²</div>
      `;
    }

    const ox = 42, oy = 228, sc = 17.5;
    const sx = (vx) => ox + vx * sc, sy = (vy) => oy - vy * sc;
    const F = [8 + xSide, xSide];

    let html = `
      <line x1="15" y1="${oy}" x2="425" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" />
      ${stage >= 1 ? `
        <line x1="${sx(-1)}" y1="${sy(-1)}" x2="${sx(12)}" y2="${sy(12)}" stroke="#3b82f6" stroke-opacity="0.55" stroke-width="1.8" stroke-dasharray="4,4" />
        <line x1="${sx(7)}" y1="${sy(-1)}" x2="${sx(20)}" y2="${sy(12)}" stroke="#f59e0b" stroke-opacity="0.8" stroke-width="2" stroke-dasharray="5,4" />
        <text x="310" y="26" font-size="12" font-weight="800" fill="#f59e0b">Đường phụ: BF ∥ AC (45°)</text>
      ` : ''}

      <rect x="${sx(0)}" y="${sy(8)}" width="${8 * sc}" height="${8 * sc}" fill="rgba(59, 130, 246, 0.10)" stroke="#3b82f6" stroke-width="2" />
      ${xSide > 0.05 ? `<rect x="${sx(8)}" y="${sy(xSide)}" width="${xSide * sc}" height="${xSide * sc}" fill="rgba(245, 158, 11, 0.10)" stroke="#f59e0b" stroke-width="2" />` : ''}

      <polygon points="${sx(0)},${sy(0)} ${sx(8)},${sy(8)} ${sx(F[0])},${sy(F[1])}"
        fill="rgba(16, 185, 129, 0.28)" stroke="#10b981" stroke-width="2.8" stroke-linejoin="round" />

      <circle cx="${sx(0)}" cy="${sy(0)}" r="4.5" fill="#10b981" /><text x="${sx(0)-12}" y="${sy(0)+15}" font-size="12" font-weight="800" fill="var(--fg)">A</text>
      <circle cx="${sx(8)}" cy="${sy(0)}" r="4.5" fill="var(--fg)" /><text x="${sx(8)}" y="${sy(0)+16}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">B</text>
      <circle cx="${sx(8)}" cy="${sy(8)}" r="4.5" fill="#10b981" /><text x="${sx(8)-6}" y="${sy(8)-8}" font-size="12" font-weight="800" fill="var(--fg)">C</text>
      <text x="${sx(0)-14}" y="${sy(8)+4}" font-size="12" font-weight="700" fill="var(--muted)">D</text>

      <circle cx="${sx(F[0])}" cy="${sy(F[1])}" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="1.8" />
      <text x="${sx(F[0])+8}" y="${sy(F[1])-6}" font-size="12" font-weight="800" fill="#f59e0b">F</text>
      <text x="${sx(4)}" y="${sy(0)+16}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">8 cm</text>
      ${xSide >= 1.2 ? `<text x="${sx(8 + xSide/2)}" y="${sy(0)+16}" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">x = ${stage === 0 ? '?' : xSide.toFixed(1)}</text>` : ''}
      ${stage >= 3 ? `<text x="${sx(4.6)}" y="${sy(2.8)}" font-size="13" font-weight="900" fill="#10b981">S = 32 cm²</text>` : ''}
    `;
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stop(); stage = st;
    if (st === 0) { xSide = 5.0; slider.value = 50; render(); }
    else if (st === 1) { xSide = 5.0; slider.value = 50; render(); }
    else if (st === 2) { animateTo(8.5, 1100); }
    else if (st === 3) { animateTo(0.0, 1500); }
    else { animateTo(5.5, 1100); }
  };

  slider.addEventListener('input', () => { stop(); if (stage < 2) stage = 4; xSide = parseInt(slider.value, 10) / 10; render(); });
  el.querySelector('#v2-shear').addEventListener('click', () => { stage = Math.max(stage, 3); animateTo(xSide < 0.2 ? 5.0 : 0.0, 1600); });
  el.querySelector('#v2-rst').addEventListener('click', () => window.VIZ_ACTIVE_SET_STAGE(0));
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 03. LỘ TRÌNH KHU PHỐ CÓ CÔNG TRƯỜNG (L7 - Dạng 2)
// ============================================================================
function mountGridPaths(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v3-svg" viewBox="0 0 440 266" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Làn sóng cộng: <b id="v3-w-lbl" class="readout-mono">Bước 0 / 10 (Hình đề bài)</b></span>
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button id="v3-plus1" class="btn btn-amber">+1 Đường chéo</button>
          <button id="v3-wave" class="btn btn-primary">▶ Lan truyền chậm</button>
          <button id="v3-rand" class="btn">🎲 Vẽ 1 lộ trình</button>
        </div>
      </div>
      <input id="v3-slider" type="range" min="0" max="10" value="0" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v3-box"></div>
    </div>
  `;

  const GX = 6, GY = 4;
  let blocked = new Set(['3,2']), wave = 0, timer = null, sampleEdges = new Set(), sampleStr = '';
  const svg = el.querySelector('#v3-svg'), slider = el.querySelector('#v3-slider');
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  window.VIZ_CLEANUP = stop;

  function calcDP() {
    const dp = Array.from({ length: GX + 1 }, () => new Array(GY + 1).fill(0));
    dp[0][0] = 1;
    for (let s = 1; s <= GX + GY; s++) {
      for (let x = 0; x <= GX; x++) {
        const y = s - x;
        if (y < 0 || y > GY) continue;
        dp[x][y] = blocked.has(`${x},${y}`) ? 0 : (x > 0 ? dp[x-1][y] : 0) + (y > 0 ? dp[x][y-1] : 0);
      }
    }
    return dp;
  }

  const gx = (x) => 48 + x * 57, gy = (y) => 226 - y * 47;

  function render() {
    const dp = calcDP();
    el.querySelector('#v3-w-lbl').textContent = wave === 0 ? 'Bước 0/10 (Bản đồ gốc)' : `Bước chéo ${wave} / 10`;

    const box = el.querySelector('#v3-box');
    if (wave === 0) {
      box.innerHTML = `<div><b>Hình minh họa ban đầu:</b> Xuất phát từ <code>A(0,0)</code>, cần tới <code>B(6,4)</code> (chỉ đi Đông/Bắc), ngã tư <code>X(3,2)</code> bị chặn <span style="color:var(--rose)">✕</span>.</div>`;
    } else if (wave < 10) {
      box.innerHTML = `<div>Đang cộng dồn tới đường chéo <code>x + y = ${wave}</code>: Số cách vào mỗi ngã tư = <b>Số bên trái + Số bên dưới</b> (ô bị chặn = 0).</div>`;
    } else {
      let fTxt = `Đang chặn ${blocked.size} ngã tư → Tổng tại B(6,4) = <b>${dp[GX][GY]} lộ trình</b>.`;
      if (blocked.size === 1) {
        const [bx, by] = Array.from(blocked)[0].split(',').map(Number);
        const a = nCr(bx + by, by), b = nCr(10 - bx - by, 4 - by);
        fTxt = `Đối chiếu Phần bù: C(10,4) − C(${bx+by},${by})×C(${10-bx-by},${4-by}) = 210 − ${a}×${b} = <b>${dp[GX][GY]} lộ trình ★</b>`;
      }
      box.innerHTML = `
        <div style="color:var(--primary);font-weight:800;font-size:14.5px;">✓ Đích B(6,4) nhận: ${dp[GX][GY]} lộ trình hợp lệ!</div>
        <div style="color:var(--muted);margin-top:3px;font-size:12px;">${fTxt}</div>
        ${sampleStr ? `<div style="color:var(--amber);margin-top:4px;font-size:12px;">${sampleStr}</div>` : ''}
      `;
    }

    let html = '';
    for (let x = 0; x <= GX; x++) html += `<text x="${gx(x)}" y="253" text-anchor="middle" font-size="12" fill="var(--muted)">x=${x}</text>`;
    for (let y = 0; y <= GY; y++) html += `<text x="20" y="${gy(y)+4}" text-anchor="middle" font-size="12" fill="var(--muted)">y=${y}</text>`;

    for (let x = 0; x <= GX; x++) {
      for (let y = 0; y <= GY; y++) {
        if (x < GX) {
          const on = sampleEdges.has(`${x},${y}->${x+1},${y}`);
          const activeWave = (x + 1 + y === wave) && wave > 0 && wave < 10 && !blocked.has(`${x+1},${y}`);
          html += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x+1)}" y2="${gy(y)}" stroke="${on ? '#10b981' : (activeWave ? '#f59e0b' : 'var(--border)')}" stroke-width="${on ? 4.5 : (activeWave ? 3 : 2)}" />`;
        }
        if (y < GY) {
          const on = sampleEdges.has(`${x},${y}->${x},${y+1}`);
          const activeWave = (x + y + 1 === wave) && wave > 0 && wave < 10 && !blocked.has(`${x},${y+1}`);
          html += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x)}" y2="${gy(y+1)}" stroke="${on ? '#10b981' : (activeWave ? '#f59e0b' : 'var(--border)')}" stroke-width="${on ? 4.5 : (activeWave ? 3 : 2)}" />`;
        }
      }
    }

    for (let x = 0; x <= GX; x++) {
      for (let y = 0; y <= GY; y++) {
        const key = `${x},${y}`, isBlk = blocked.has(key);
        const vis = (wave > 0 && x + y <= wave) || (x === 0 && y === 0);
        const isCur = (x + y === wave && wave > 0 && wave < 10);
        const isStart = (x === 0 && y === 0), isGoal = (x === GX && y === GY);

        let fill = 'var(--card)', stroke = 'var(--border)', sw = 2;
        if (isBlk) { fill = 'rgba(239,68,68,0.22)'; stroke = '#ef4444'; sw = 2.6; }
        else if (isStart || (isGoal && wave === 10)) { fill = 'rgba(16,185,129,0.28)'; stroke = '#10b981'; sw = 3; }
        else if (isGoal) { fill = 'rgba(59,130,246,0.18)'; stroke = '#3b82f6'; sw = 2.5; }
        else if (isCur) { fill = 'rgba(245,158,11,0.30)'; stroke = '#f59e0b'; sw = 2.8; }
        else if (vis) { fill = 'rgba(59,130,246,0.16)'; stroke = '#3b82f6'; }

        let txt = '';
        if (isBlk) txt = '✕';
        else if (wave === 0) txt = isStart ? 'A' : (isGoal ? '?' : '');
        else if (vis) txt = String(dp[x][y]);

        html += `
          <g data-xy="${key}" style="cursor:pointer" transform="translate(${gx(x)}, ${gy(y)})">
            <circle r="15.5" fill="var(--card)" />
            <circle r="15.5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
            <text x="0" y="4" text-anchor="middle" font-size="12" font-weight="800" fill="${isBlk ? '#ef4444' : 'var(--fg)'}">${txt}</text>
            ${isStart ? `<text x="-20" y="-12" font-size="12" font-weight="800" fill="#10b981">A</text>` : ''}
            ${isGoal ? `<text x="16" y="-12" font-size="12" font-weight="800" fill="#10b981">B</text>` : ''}
          </g>
        `;
      }
    }
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stop(); sampleEdges.clear(); sampleStr = '';
    if (st === 0) { blocked = new Set(['3,2']); wave = 0; }
    else if (st === 1) { wave = 3; }
    else if (st === 2) { wave = 5; }
    else if (st === 3) { wave = 8; }
    else { wave = 10; }
    slider.value = wave; render();
  };

  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-xy]');
    if (!g) return;
    const key = g.getAttribute('data-xy');
    if (key === '0,0' || key === `${GX},${GY}`) return;
    stop(); sampleEdges.clear(); sampleStr = '';
    if (blocked.has(key)) blocked.delete(key); else blocked.add(key);
    render();
  });
  slider.addEventListener('input', () => { stop(); sampleEdges.clear(); sampleStr = ''; wave = parseInt(slider.value, 10); render(); });
  el.querySelector('#v3-plus1').addEventListener('click', () => { stop(); if (wave < 10) wave++; slider.value = wave; render(); });
  el.querySelector('#v3-wave').addEventListener('click', () => {
    if (timer) { stop(); return; }
    sampleEdges.clear(); sampleStr = '';
    if (wave >= 10) wave = 0;
    slider.value = wave; render();
    // Slow 850ms per diagonal wave so student can actually verify the additions by eye!
    timer = setInterval(() => { if (wave < 10) { wave++; slider.value = wave; render(); } else stop(); }, 850);
  });
  el.querySelector('#v3-rand').addEventListener('click', () => {
    stop(); wave = 10; slider.value = 10; sampleEdges.clear();
    const dp = calcDP();
    if (dp[GX][GY] === 0) { sampleStr = 'Không còn đường thông tới B!'; render(); return; }
    let cx = GX, cy = GY; const moves = [];
    while (cx > 0 || cy > 0) {
      const w = cx > 0 ? dp[cx-1][cy] : 0, s = cy > 0 ? dp[cx][cy-1] : 0;
      if (Math.random() * (w + s) < w) { sampleEdges.add(`${cx-1},${cy}->${cx},${cy}`); moves.unshift('E'); cx--; }
      else { sampleEdges.add(`${cx},${cy-1}->${cx},${cy}`); moves.unshift('N'); cy--; }
    }
    sampleStr = `Một lộ trình hợp lệ (6 Đông, 4 Bắc): ${moves.join('-')}`;
    render();
  });

  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 04. CON KIẾN TRÊN HỘP 12 × 5 × 4 (L7 - Dạng 4)
// ============================================================================
function mountAntBox(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v4-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button id="v4-r1" class="btn btn-primary">Cách 1 ★ (12 &amp; 4+5)</button>
          <button id="v4-r2" class="btn">Cách 2 (12+4 &amp; 5)</button>
          <button id="v4-r3" class="btn">Cách 3 (12+5 &amp; 4)</button>
        </div>
        <button id="v4-unfold" class="btn btn-amber">▶ Mở phẳng chậm</button>
      </div>
      <div class="ctrl-row">
        <span>Độ mở phẳng hộp (3D → 2D): <b id="v4-u-lbl" class="readout-mono">0%</b></span>
      </div>
      <input id="v4-u" type="range" min="0" max="100" value="0" class="ctrl-slider" />
      <div class="ctrl-row">
        <span>Điểm kiến vượt cạnh gấp P: <b id="v4-p-lbl" class="readout-mono"></b></span>
      </div>
      <input id="v4-p" type="range" min="5" max="95" value="72" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v4-box"></div>
    </div>
  `;

  const L = 12, H = 4, W = 5;
  const optT = { 1: H / (H + W), 2: H / (H + L), 3: L / (L + W) };
  let route = 1, stage = 0, animId = null;
  const svg = el.querySelector('#v4-svg'), uIn = el.querySelector('#v4-u'), pIn = el.querySelector('#v4-p');
  const stop = () => { if (animId) { cancelAnimationFrame(animId); animId = null; } };
  window.VIZ_CLEANUP = stop;

  function proj(x, y, z, u) {
    const isoX = 95 + x * 16.5 + z * 11.5, isoY = 208 - y * 17.5 - z * 8.5;
    let fx, fy;
    if (route === 1) { fx = 95 + x * 19.5; fy = 224 - y * 20.5; }
    else if (route === 2) { fx = 135 + x * 16.5; fy = 198 - y * 22.0; }
    else { fx = 60 + x * 18.2; fy = 195 - y * 24.0; }
    return { x: isoX * (1 - u) + fx * u, y: isoY * (1 - u) + fy * u };
  }

  function smoothTo(targetU, targetP, dur = 1500) {
    stop();
    const sU = parseFloat(uIn.value), sP = parseFloat(pIn.value), t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
      uIn.value = (sU + (targetU - sU) * ease).toFixed(1);
      pIn.value = (sP + (targetP - sP) * ease).toFixed(1);
      render();
      if (k < 1) animId = requestAnimationFrame(tick); else animId = null;
    };
    animId = requestAnimationFrame(tick);
  }

  function setR(r) {
    stop(); route = r; stage = Math.max(stage, 3);
    pIn.value = Math.round(optT[r] * 100);
    [1, 2, 3].forEach(i => { el.querySelector('#v4-r' + i).className = (i === r) ? 'btn btn-primary' : 'btn'; });
    render();
  }

  function render() {
    const u = parseFloat(uIn.value) / 100, t = parseFloat(pIn.value) / 100;
    el.querySelector('#v4-u-lbl').textContent = `${Math.round(u * 100)}%`;
    const th = u * (Math.PI / 2);
    let f1, f2, A2, P2, B2, ap, pb, minTxt;

    if (route === 1) {
      f1 = [[0,0,0],[L,0,0],[L,H,0],[0,H,0]];
      const rt = (x, z) => [x, H + z * Math.sin(th), z * Math.cos(th)];
      f2 = [[0,H,0],[L,H,0],rt(L,W),rt(0,W)];
      const xP = L * t, bR = rt(L,W);
      A2 = proj(0,0,0,u); P2 = proj(xP,H,0,u); B2 = proj(bR[0],bR[1],bR[2],u);
      ap = Math.hypot(xP, H); pb = Math.hypot(L - xP, W);
      el.querySelector('#v4-p-lbl').textContent = `x = ${xP.toFixed(2)} / 12 cm`;
      minTxt = `Đường thẳng Pythagore Cách 1: √(12² + (4+5)²) = √225 = 15.00 cm ★`;
    } else if (route === 2) {
      const mL = (y, z) => [-(H - y) * u, y * (1 - u) + z * u, z * (1 - u)];
      const mT = (x, z) => [x, H * (1 - u) + z * u, z * (1 - u)];
      f1 = [mL(0,0),mL(H,0),mL(H,W),mL(0,W)];
      f2 = [mT(0,0),mT(L,0),mT(L,W),mT(0,W)];
      const zP = W * t, a3 = mL(0,0), p3 = mT(0,zP), b3 = mT(L,W);
      A2 = proj(a3[0],a3[1],a3[2],u); P2 = proj(p3[0],p3[1],p3[2],u); B2 = proj(b3[0],b3[1],b3[2],u);
      ap = Math.hypot(H, zP); pb = Math.hypot(L, W - zP);
      el.querySelector('#v4-p-lbl').textContent = `z = ${zP.toFixed(2)} / 5 cm`;
      minTxt = `Cách 2: √((12+4)² + 5²) = √281 ≈ 16.76 cm (Dài hơn Cách 1)`;
    } else {
      f1 = [[0,0,0],[L,0,0],[L,H,0],[0,H,0]];
      const rr = (y, z) => [L + z * Math.sin(th), y, z * Math.cos(th)];
      f2 = [[L,0,0],rr(0,W),rr(H,W),[L,H,0]];
      const yP = H * t, bR = rr(H,W);
      A2 = proj(0,0,0,u); P2 = proj(L,yP,0,u); B2 = proj(bR[0],bR[1],bR[2],u);
      ap = Math.hypot(L, yP); pb = Math.hypot(W, H - yP);
      el.querySelector('#v4-p-lbl').textContent = `y = ${yP.toFixed(2)} / 4 cm`;
      minTxt = `Cách 3: √((12+5)² + 4²) = √305 ≈ 17.46 cm (Dài nhất)`;
    }

    const tot = ap + pb;
    const isBest = route === 1 && Math.abs(t - optT[1]) < 0.025 && u > 0.85;
    const box = el.querySelector('#v4-box');
    if (stage === 0 && u < 0.05) {
      box.innerHTML = `<div><b>Hình 3D ban đầu:</b> Hộp chữ nhật <code>12 × 5 × 4 cm</code>. Con kiến cần bò trên mặt ngoài từ góc <code>A</code> tới góc đối diện <code>B</code>.</div>`;
    } else {
      box.innerHTML = `
        <div class="ctrl-row"><span>Độ dài đường bò AP + PB:</span><b style="font-size:15.5px;color:${isBest?'var(--primary)':'var(--amber)'}">${tot.toFixed(2)} cm</b></div>
        ${stage >= 3 ? `<div style="color:var(--muted);margin-top:3px;font-size:12px;">${minTxt}</div>` : `<div style="color:var(--muted);margin-top:3px;font-size:12px;">Dây vẫn đang bị gấp khúc tại P — hãy bấm Bước tiếp theo để duỗi thẳng!</div>`}
      `;
    }

    let html = '';
    if (u < 0.94) {
      const op = ((1 - u) * 0.65).toFixed(2);
      const cs = [[0,0,0],[L,0,0],[L,H,0],[0,H,0],[0,0,W],[L,0,W],[L,H,W],[0,H,W]].map(c => proj(c[0],c[1],c[2],u));
      [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([i,j]) => {
        html += `<line x1="${cs[i].x.toFixed(1)}" y1="${cs[i].y.toFixed(1)}" x2="${cs[j].x.toFixed(1)}" y2="${cs[j].y.toFixed(1)}"
          stroke="var(--muted)" stroke-opacity="${op}" stroke-width="1.5" stroke-dasharray="${stage===0?'':'4,3'}" />`;
      });
    }
    const pStr = (arr) => arr.map(c => { const q = proj(c[0],c[1],c[2],u); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(' ');
    html += `<polygon points="${pStr(f1)}" fill="rgba(59,130,246,${stage===0?'0.10':'0.18'})" stroke="#3b82f6" stroke-width="2" />`;
    html += `<polygon points="${pStr(f2)}" fill="rgba(139,92,246,${stage===0?'0.10':'0.18'})" stroke="#8b5cf6" stroke-width="2" />`;

    if (u < 0.3) {
      const p0 = proj(0,0,0,u), pL = proj(L,0,0,u), pH = proj(0,H,0,u), pW = proj(L,0,W,u);
      html += `
        <text x="${((p0.x+pL.x)/2).toFixed(1)}" y="${(p0.y+18).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">12 cm</text>
        <text x="${(pW.x+16).toFixed(1)}" y="${((pL.y+pW.y)/2+4).toFixed(1)}" font-size="12" font-weight="800" fill="var(--fg)">5 cm</text>
        <text x="${(p0.x-22).toFixed(1)}" y="${((p0.y+pH.y)/2).toFixed(1)}" font-size="12" font-weight="800" fill="var(--fg)">4 cm</text>
      `;
    } else if (u > 0.85 && route === 1) {
      html += `
        <text x="${((A2.x+B2.x)/2).toFixed(1)}" y="${(A2.y+18).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Đáy = 12 cm</text>
        <text x="${(B2.x+32).toFixed(1)}" y="${((A2.y+B2.y)/2).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">4 + 5 = 9 cm</text>
      `;
    }

    if (stage >= 1 || u > 0.05) {
      if (u > 0.8 && stage >= 3) {
        html += `<line x1="${A2.x.toFixed(1)}" y1="${A2.y.toFixed(1)}" x2="${B2.x.toFixed(1)}" y2="${B2.y.toFixed(1)}" stroke="#10b981" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5,4" />`;
      }
      html += `
        <polyline points="${A2.x.toFixed(1)},${A2.y.toFixed(1)} ${P2.x.toFixed(1)},${P2.y.toFixed(1)} ${B2.x.toFixed(1)},${B2.y.toFixed(1)}"
          fill="none" stroke="${isBest ? '#10b981' : '#f59e0b'}" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="${P2.x.toFixed(1)}" cy="${P2.y.toFixed(1)}" r="5.8" fill="#f59e0b" />
        <text x="${P2.x - 4}" y="${P2.y - 10}" font-size="12" font-weight="800" fill="#f59e0b">P</text>
      `;
    }

    html += `
      <circle cx="${A2.x.toFixed(1)}" cy="${A2.y.toFixed(1)}" r="6.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />
      <text x="${A2.x - 14}" y="${A2.y + 15}" font-size="13" font-weight="800" fill="var(--fg)">A</text>
      <circle cx="${B2.x.toFixed(1)}" cy="${B2.y.toFixed(1)}" r="6.5" fill="#ef4444" stroke="#fff" stroke-width="1.5" />
      <text x="${B2.x + 9}" y="${B2.y - 6}" font-size="13" font-weight="800" fill="var(--fg)">B</text>
    `;
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stop(); stage = st; route = 1;
    [1, 2, 3].forEach(i => { el.querySelector('#v4-r' + i).className = (i === 1) ? 'btn btn-primary' : 'btn'; });
    if (st === 0) { uIn.value = 0; pIn.value = 72; render(); }
    else if (st === 1) { uIn.value = 0; pIn.value = 72; render(); }
    else if (st === 2) { smoothTo(100, 72, 1400); }
    else if (st === 3) { uIn.value = 100; smoothTo(100, optT[1] * 100, 1100); }
    else { uIn.value = 100; pIn.value = (optT[1] * 100).toFixed(1); render(); }
  };

  el.querySelector('#v4-r1').onclick = () => setR(1);
  el.querySelector('#v4-r2').onclick = () => setR(2);
  el.querySelector('#v4-r3').onclick = () => setR(3);
  uIn.oninput = () => { stop(); stage = Math.max(stage, 2); render(); };
  pIn.oninput = () => { stop(); stage = Math.max(stage, 2); render(); };
  el.querySelector('#v4-unfold').onclick = () => {
    stage = 4;
    const curU = parseFloat(uIn.value);
    smoothTo(curU > 90 ? 0 : 100, optT[route] * 100, 1600);
  };
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 05. TIA LASER 45° TRONG PHÒNG GƯƠNG (L7 - Dạng 5)
// ============================================================================
function mountLaserMirror(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v5-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button id="v5-seg" class="btn btn-amber">+1 Nhịp phản xạ</button>
          <button id="v5-m1" class="btn btn-primary">1. Phòng thật</button>
          <button id="v5-m2" class="btn">2. Nhân bản gương (BCNN)</button>
        </div>
        <button id="v5-rst" class="btn">↺ Ban đầu</button>
      </div>
      <div class="ctrl-row">
        <span style="flex:1">Dài p = <b id="v5-pl">6</b>m <input id="v5-p" type="range" min="2" max="9" value="6" class="ctrl-slider" /></span>
        <span style="flex:1">Rộng q = <b id="v5-ql">4</b>m <input id="v5-q" type="range" min="2" max="7" value="4" class="ctrl-slider" /></span>
      </div>
      <div class="readout-box readout-mono" id="v5-info"></div>
    </div>
  `;

  let mode = 'bounce', tLimit = 1; // tLimit in [1..L] so at Stage 0 only the initial short launch arrow appears!
  const svg = el.querySelector('#v5-svg'), pIn = el.querySelector('#v5-p'), qIn = el.querySelector('#v5-q');
  const fold = (t, len) => (Math.floor(t / len) % 2 === 0) ? (t % len) : (len - (t % len));

  function getLegStops(p, q, L) {
    const stops = [];
    for (let t = 1; t <= L; t++) {
      if (t % p === 0 || t % q === 0 || t === L) stops.push(t);
    }
    return stops;
  }

  function render() {
    const p = parseInt(pIn.value, 10), q = parseInt(qIn.value, 10);
    el.querySelector('#v5-pl').textContent = p;
    el.querySelector('#v5-ql').textContent = q;
    const g = gcd(p, q), L = (p * q) / g, m = L / p, n = L / q;
    const curT = Math.min(tLimit, L);

    let corner = 'C (Trên-Phải)';
    if (m % 2 === 0 && n % 2 === 1) corner = 'D (Trên-Trái)';
    else if (m % 2 === 1 && n % 2 === 0) corner = 'B (Dưới-Phải)';

    let bouncesSoFar = 0;
    for (let t = 1; t < curT; t++) if (t % p === 0 || t % q === 0) bouncesSoFar++;
    if (curT < L && (curT % p === 0 || curT % q === 0)) bouncesSoFar++;

    if (mode === 'bounce' && curT <= 1) {
      el.querySelector('#v5-info').innerHTML = `
        <div><b>Hình đề bài ban đầu:</b> Phòng gương chữ nhật <code>${p} m × ${q} m</code>, 4 cảm biến tại A, B, C, D. Tia laser bắt đầu bắn góc <code>45°</code> từ A(0,0).</div>
      `;
    } else if (mode === 'bounce' && curT < L) {
      el.querySelector('#v5-info').innerHTML = `
        <div>Đang bay tới tọa độ thực <code>(${fold(curT, p)}, ${fold(curT, q)})</code> — Số lần chạm gương hiện tại: <b style="color:var(--amber)">${bouncesSoFar} lần</b></div>
      `;
    } else {
      el.querySelector('#v5-info').innerHTML = `
        <div>BCNN(${p}, ${q}) = <b>${L}</b> → Lưới phòng gương ảo: <b>${m} ngang × ${n} dọc</b></div>
        <div style="color:var(--primary);font-weight:800;">✓ Kết thúc tại Góc ${corner} sau (${m}−1)+(${n}−1) = ${(m-1)+(n-1)} lần phản xạ!</div>
      `;
    }

    let html = '';
    if (mode === 'bounce') {
      const sc = Math.min(320 / p, 196 / q), rw = p * sc, rh = q * sc;
      const ox = (440 - rw) / 2, oy = (264 + rh) / 2;
      const sx = (x) => ox + x * sc, sy = (y) => oy - y * sc;

      for (let i = 0; i <= p; i++) html += `<line x1="${sx(i)}" y1="${sy(0)}" x2="${sx(i)}" y2="${sy(q)}" stroke="var(--border)" stroke-width="${(i===0||i===p)?2.5:1}" />`;
      for (let j = 0; j <= q; j++) html += `<line x1="${sx(0)}" y1="${sy(j)}" x2="${sx(p)}" y2="${sy(j)}" stroke="var(--border)" stroke-width="${(j===0||j===q)?2.5:1}" />`;

      const pts = [], bps = [];
      for (let t = 0; t <= curT; t++) {
        const rx = fold(t, p), ry = fold(t, q);
        pts.push(`${sx(rx).toFixed(1)},${sy(ry).toFixed(1)}`);
        if (t > 0 && t < L && (t % p === 0 || t % q === 0)) bps.push({ x: sx(rx), y: sy(ry), k: bps.length + 1 });
      }
      html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#10b981" stroke-width="3" />`;
      // Laser head dot
      const hx = sx(fold(curT, p)), hy = sy(fold(curT, q));
      html += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="5" fill="${curT===L?'#ef4444':'#10b981'}" />`;

      bps.forEach(b => {
        html += `<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="5.2" fill="#f59e0b" />`;
        if (bps.length <= 12) html += `<text x="${b.x+8}" y="${b.y-6}" font-size="12" font-weight="800" fill="#f59e0b">#${b.k}</text>`;
      });

      const ex = fold(L, p), ey = fold(L, q);
      [{l:'A',x:0,y:0,dx:-14,dy:14},{l:'B',x:p,y:0,dx:14,dy:14},{l:'C',x:p,y:q,dx:14,dy:-8},{l:'D',x:0,y:q,dx:-14,dy:-8}].forEach(c => {
        const hit = (curT === L && c.x === ex && c.y === ey);
        html += `<circle cx="${sx(c.x)}" cy="${sy(c.y)}" r="${hit?6.5:4.5}" fill="${hit?'#ef4444':(c.l==='A'?'#10b981':'var(--muted)')}" />`;
        html += `<text x="${sx(c.x)+c.dx}" y="${sy(c.y)+c.dy}" text-anchor="middle" font-size="12" font-weight="800" fill="${hit?'#ef4444':'var(--fg)'}">${c.l}</text>`;
      });
    } else {
      const sz = 200, sc = sz / L, ox = (440 - sz) / 2, oy = (264 + sz) / 2;
      const sx = (x) => ox + x * sc, sy = (y) => oy - y * sc;
      html += `<rect x="${sx(0)}" y="${sy(q)}" width="${p*sc}" height="${q*sc}" fill="rgba(59,130,246,0.18)" />`;
      for (let i = 0; i <= m; i++) html += `<line x1="${sx(i*p)}" y1="${sy(0)}" x2="${sx(i*p)}" y2="${sy(L)}" stroke="var(--border)" stroke-width="${(i===0||i===m)?2.4:1.5}" stroke-dasharray="${(i>0&&i<m)?'4,3':''}" />`;
      for (let j = 0; j <= n; j++) html += `<line x1="${sx(0)}" y1="${sy(j*q)}" x2="${sx(L)}" y2="${sy(j*q)}" stroke="var(--border)" stroke-width="${(j===0||j===n)?2.4:1.5}" stroke-dasharray="${(j>0&&j<n)?'4,3':''}" />`;
      html += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(L)}" y2="${sy(L)}" stroke="#10b981" stroke-width="3" />`;
      for (let i = 1; i < m; i++) html += `<circle cx="${sx(i*p)}" cy="${sy(i*p)}" r="4.8" fill="#f59e0b" />`;
      for (let j = 1; j < n; j++) html += `<circle cx="${sx(j*q)}" cy="${sy(j*q)}" r="4.8" fill="#f59e0b" />`;
      html += `
        <circle cx="${sx(0)}" cy="${sy(0)}" r="5.5" fill="#10b981" />
        <text x="${sx(0)-22}" y="${sy(0)+14}" font-size="12" font-weight="800" fill="var(--fg)">A(0,0)</text>
        <circle cx="${sx(L)}" cy="${sy(L)}" r="6" fill="#ef4444" />
        <text x="${sx(L)+28}" y="${sy(L)-4}" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">(${L},${L}) → ${corner.split(' ')[0]}</text>
      `;
    }
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    pIn.value = 6; qIn.value = 4;
    if (st === 0) { mode = 'bounce'; tLimit = 1; }
    else if (st === 1) { mode = 'bounce'; tLimit = 4; }  // Bounce #1 at (4,4)
    else if (st === 2) { mode = 'bounce'; tLimit = 8; }  // Bounce #2 (6,2) & #3 (4,0)
    else if (st === 3) { mode = 'bounce'; tLimit = 12; } // Hit corner D(0,4)
    else { mode = 'unfold'; tLimit = 12; }               // Mirror Unfolding BCNN(6,4)=12!
    el.querySelector('#v5-m1').className = mode === 'bounce' ? 'btn btn-primary' : 'btn';
    el.querySelector('#v5-m2').className = mode === 'unfold' ? 'btn btn-primary' : 'btn';
    render();
  };

  el.querySelector('#v5-seg').onclick = () => {
    mode = 'bounce';
    el.querySelector('#v5-m1').className = 'btn btn-primary';
    el.querySelector('#v5-m2').className = 'btn';
    const p = parseInt(pIn.value, 10), q = parseInt(qIn.value, 10);
    const L = (p * q) / gcd(p, q);
    const stops = getLegStops(p, q, L);
    const nxt = stops.find(s => s > tLimit);
    tLimit = nxt !== undefined ? nxt : 1;
    render();
  };
  el.querySelector('#v5-m1').onclick = () => { mode = 'bounce'; tLimit = 999; el.querySelector('#v5-m1').className='btn btn-primary'; el.querySelector('#v5-m2').className='btn'; render(); };
  el.querySelector('#v5-m2').onclick = () => { mode = 'unfold'; tLimit = 999; el.querySelector('#v5-m2').className='btn btn-primary'; el.querySelector('#v5-m1').className='btn'; render(); };
  el.querySelector('#v5-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(0);
  pIn.oninput = () => { tLimit = 999; render(); };
  qIn.oninput = () => { tLimit = 999; render(); };
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 06. BÀN CỜ DOMINO 8×8 KHUYẾT GÓC & ĐỊNH LÝ GOMORY (L7 - Dạng 6)
// ============================================================================
function mountDominoGomory(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v6-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button id="v6-opp" class="btn btn-amber">🚫 2 Góc đối diện</button>
          <button id="v6-gom" class="btn btn-primary">✨ 1 Sáng + 1 Tối bất kỳ</button>
        </div>
        <label style="font-size:12.5px; cursor:pointer;">
          <input id="v6-cyc" type="checkbox" /> Hiện Vòng Hamilton
        </label>
      </div>
      <div class="readout-box" id="v6-box"></div>
    </div>
  `;

  const cycle = [], posIdx = {};
  for (let c = 0; c <= 7; c++) cycle.push({ r: 0, c });
  for (let c = 7; c >= 0; c--) {
    if ((7 - c) % 2 === 0) { for (let r = 1; r <= 7; r++) cycle.push({ r, c }); }
    else { for (let r = 7; r >= 1; r--) cycle.push({ r, c }); }
  }
  cycle.forEach((p, i) => { posIdx[`${p.r},${p.c}`] = i; });

  let removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }], stage = 0;
  const svg = el.querySelector('#v6-svg'), chk = el.querySelector('#v6-cyc');

  function render() {
    let light = 0, dark = 0;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      if (removed.some(p => p.r === r && p.c === c)) continue;
      if ((r + c) % 2 === 0) light++; else dark++;
    }
    const ok = (light === dark);
    const box = el.querySelector('#v6-box');

    if (stage === 0) {
      box.innerHTML = `<div><b>Hình đề bài ban đầu:</b> Bàn cờ vua <code>8 × 8</code> bị cắt bỏ 2 ô ở hai góc đối diện <code>(0,0)</code> và <code>(7,7)</code> (còn lại 62 ô trống).</div>`;
    } else if (stage === 1) {
      box.innerHTML = `<div style="color:var(--amber);font-weight:800;">Bước đếm màu: Hai góc bị cắt đều là ô SÁNG! Bàn cờ còn lại <b>${light} ô Sáng</b> nhưng có tới <b>${dark} ô Tối</b>.</div>`;
    } else if (!ok) {
      box.innerHTML = `<div style="color:var(--rose);font-weight:800;">✗ KHÔNG THỂ LÁT KÍN (${light} Sáng ≠ ${dark} Tối): Xếp tối đa 30 viên Domino luôn kẹt lại <b>2 ô Tối lẻ loi</b> (viền cam)!</div>`;
    } else {
      box.innerHTML = `<div style="color:var(--primary);font-weight:800;">✓ ĐỊNH LÝ GOMORY (${light} Sáng = ${dark} Tối): Cắt vòng Hamilton thành 2 đoạn chẵn → Lát kín <b>31 viên Domino</b>!</div>`;
    }

    const i1 = posIdx[`${removed[0].r},${removed[0].c}`], i2 = posIdx[`${removed[1].r},${removed[1].c}`];
    const a = Math.min(i1, i2), b = Math.max(i1, i2);
    const doms = [], strand = [];
    let i = a + 1; while (i + 1 < b) { doms.push([cycle[i], cycle[i+1]]); i += 2; } if (i < b) strand.push(cycle[i]);
    let j = b + 1; while (j + 1 < a + 64) { doms.push([cycle[j%64], cycle[(j+1)%64]]); j += 2; } if (j < a + 64) strand.push(cycle[j%64]);

    const ox = 100, oy = 12, sz = 30;
    let html = '';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const isRem = removed.some(p => p.r === r && p.c === c);
      const x = ox + c * sz, y = oy + r * sz;
      const isL = (r + c) % 2 === 0;
      const base = isL ? 'rgba(148,163,184,0.14)' : 'rgba(100,116,139,0.38)';
      html += `
        <g data-rc="${r},${c}" style="cursor:pointer">
          <rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${isRem ? 'rgba(239,68,68,0.22)' : base}" stroke="var(--border)" />
          ${isRem ? `<text x="${x+15}" y="${y+20}" text-anchor="middle" font-size="15" font-weight="800" fill="#ef4444">✕</text>` : ''}
          ${(stage === 1 && !isRem) ? `<text x="${x+15}" y="${y+19}" text-anchor="middle" font-size="12" font-weight="700" fill="${isL?'#3b82f6':'#f59e0b'}">${isL?'S':'T'}</text>` : ''}
        </g>
      `;
    }

    if (stage >= 2 && !(stage === 3 && ok)) {
      doms.forEach(([p1, p2], idx) => {
        const mr = Math.min(p1.r, p2.r), Mr = Math.max(p1.r, p2.r), mc = Math.min(p1.c, p2.c), Mc = Math.max(p1.c, p2.c);
        html += `<rect x="${ox + mc*sz + 3}" y="${oy + mr*sz + 3}" width="${(Mc-mc+1)*sz - 6}" height="${(Mr-mr+1)*sz - 6}" rx="5"
          fill="${ok ? (idx%2===0?'rgba(16,185,129,0.34)':'rgba(59,130,246,0.32)') : 'rgba(148,163,184,0.28)'}"
          stroke="${ok ? (idx%2===0?'#10b981':'#3b82f6') : 'var(--muted)'}" stroke-width="1.7" pointer-events="none" />`;
      });
      strand.forEach(p => {
        html += `<rect x="${ox + p.c*sz + 2.5}" y="${oy + p.r*sz + 2.5}" width="${sz-5}" height="${sz-5}" rx="5"
          fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="2.6" pointer-events="none" />`;
      });
    }

    if (chk.checked) {
      const pts = cycle.map(p => `${ox + p.c*sz + 15},${oy + p.r*sz + 15}`); pts.push(pts[0]);
      html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#10b981" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="4,3" pointer-events="none" />`;
    }
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stage = st;
    if (st === 0) { removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }]; chk.checked = false; }
    else if (st === 1) { removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }]; chk.checked = false; }
    else if (st === 2) { removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }]; chk.checked = false; }
    else if (st === 3) { removed = [{ r: 0, c: 0 }, { r: 7, c: 6 }]; chk.checked = true; }
    else { removed = [{ r: 0, c: 0 }, { r: 7, c: 6 }]; chk.checked = true; }
    render();
  };

  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-rc]');
    if (!g) return;
    const [r, c] = g.getAttribute('data-rc').split(',').map(Number);
    if (removed.some(p => p.r === r && p.c === c)) return;
    stage = 4; removed = [removed[1], { r, c }]; render();
  });
  el.querySelector('#v6-opp').onclick = () => { stage = 2; removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }]; chk.checked = false; render(); };
  el.querySelector('#v6-gom').onclick = () => {
    stage = 4; chk.checked = true;
    const L = [], D = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) ((r+c)%2===0 ? L : D).push({ r, c });
    removed = [L[Math.floor(Math.random()*L.length)], D[Math.floor(Math.random()*D.length)]]; render();
  };
  chk.onchange = render;
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 07. PHƯƠNG TRÌNH NGHIỆM NGUYÊN SFFT (L8 - Dạng 2)
// ============================================================================
function mountSfft(el) {
  const divisors = [1, 2, 3, 4, 6, 9, 12, 18, 36];
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v7-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Chọn cặp nghiệm:</span>
        <div id="v7-btns" style="display:flex; gap:4px; flex-wrap:wrap;"></div>
      </div>
      <div class="readout-box readout-mono" id="v7-info"></div>
    </div>
  `;

  let selIdx = 3, stage = 0;
  const svg = el.querySelector('#v7-svg'), btnWrap = el.querySelector('#v7-btns');

  function render() {
    const d = divisors[selIdx], q = 36 / d, x = 6 + d, y = 6 + q;

    btnWrap.innerHTML = stage >= 3 ? divisors.map((dv, idx) => `
      <button data-idx="${idx}" class="btn ${idx === selIdx ? 'btn-primary' : ''}" style="padding:4px 8px;font-size:12px;">
        (${6+dv},${6+36/dv})
      </button>
    `).join('') : `<span style="font-size:12px;color:var(--muted);">Bấm "▶ Bước tiếp theo" để tìm dần các ước của 36...</span>`;

    const info = el.querySelector('#v7-info');
    if (stage === 0) info.innerHTML = `<div><b>Đồ thị ban đầu:</b> Đường cong thực <code>1/x + 1/y = 1/6</code> có vô số điểm thực, cần lọc ra các điểm có tọa độ <b>nguyên dương</b>.</div>`;
    else if (stage === 1) info.innerHTML = `<div><b>Bước 1:</b> Vẽ hai đường tiệm cận <code>x = 6</code> và <code>y = 6</code> (vì <code>1/x &lt; 1/6 ⇒ x &gt; 6, y &gt; 6</code>), gợi ý đổi biến <code>x − 6</code> và <code>y − 6</code>!</div>`;
    else if (stage === 2) info.innerHTML = `<div><b>Bước 2 (Cộng 36 hai vế):</b> Hình chữ nhật <code>xy = 6x + 6y</code> tách phần lõi xanh <code>(x − 6)(y − 6)</code> bằng đúng ô góc vàng <b>6 × 6 = 36</b>!</div>`;
    else info.innerHTML = `
      <div style="color:var(--primary);font-weight:800;">✓ Nghiệm #${selIdx + 1}/9: (x, y) = (${x}, ${y}) &nbsp;|&nbsp; 1/${x} + 1/${y} = 1/6</div>
      <div style="color:var(--muted);">Nhân tử SFFT: (x − 6)(y − 6) = ${d} × ${q} = 36 (Tổng x + y = ${x + y})</div>
    `;

    let html = '';
    const ox = 32, oy = 232, pw = 175, ph = 200, maxCoord = 45;
    const sx = (v) => ox + (v / maxCoord) * pw, sy = (v) => oy - (v / maxCoord) * ph;

    html += `
      <line x1="${ox}" y1="${oy}" x2="${ox+pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${oy-ph}" x2="${ox}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      ${stage >= 1 ? `
        <line x1="${sx(6)}" y1="${oy-ph}" x2="${sx(6)}" y2="${oy}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,3" />
        <line x1="${ox}" y1="${sy(6)}" x2="${ox+pw}" y2="${sy(6)}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,3" />
        <text x="${sx(6)+4}" y="${oy-ph+12}" font-size="12" font-weight="700" fill="#f59e0b">x=6</text>
      ` : ''}
      <text x="${ox+pw/2}" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Đường cong 1/x + 1/y = 1/6</text>
    `;
    const curve = [];
    for (let vx = 6.85; vx <= 44; vx += 0.5) {
      const vy = (6 * vx) / (vx - 6);
      if (vy <= 44.5) curve.push(`${sx(vx).toFixed(1)},${sy(vy).toFixed(1)}`);
    }
    html += `<polyline points="${curve.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2.2" />`;

    if (stage >= 3) {
      divisors.forEach((dv, idx) => {
        const px = 6 + dv, py = 6 + 36 / dv, active = (idx === selIdx);
        html += `<circle data-idx="${idx}" style="cursor:pointer" cx="${sx(px).toFixed(1)}" cy="${sy(py).toFixed(1)}"
          r="${active ? 6.5 : 4.2}" fill="${active ? '#10b981' : '#3b82f6'}" stroke="#ffffff" stroke-width="${active ? 1.8 : 1}" />`;
      });
    }

    html += `<line x1="222" y1="18" x2="222" y2="246" stroke="var(--border)" />`;

    if (stage < 2) {
      html += `
        <text x="332" y="122" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">xy − 6x − 6y = 0</text>
        <text x="332" y="148" text-anchor="middle" font-size="12" fill="var(--muted)">Cộng thêm bao nhiêu vào 2 vế</text>
        <text x="332" y="166" text-anchor="middle" font-size="12" fill="var(--muted)">để ghép thành nhân tử?</text>
      `;
    } else {
      const rScale = 175 / Math.max(x, y), rx0 = 242, ry0 = 32;
      const w6 = 6 * rScale, wd = d * rScale, h6 = 6 * rScale, hq = q * rScale;
      html += `
        <rect x="${rx0}" y="${ry0}" width="${w6}" height="${h6}" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="1.8" />
        <rect x="${rx0}" y="${ry0 + h6}" width="${w6}" height="${hq}" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4" />
        <rect x="${rx0 + w6}" y="${ry0}" width="${wd}" height="${h6}" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4" />
        <rect x="${rx0 + w6}" y="${ry0 + h6}" width="${wd}" height="${hq}" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="2.2" />
        <text x="${rx0 + (w6+wd)/2}" y="${ry0 - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">x = 6 + ${d} = ${x}</text>
        <text x="${rx0 + w6 + wd + 6}" y="${ry0 + (h6+hq)/2 + 4}" font-size="12" font-weight="800" fill="var(--fg)">y=${y}</text>
        <text x="332" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">Lõi (${d}×${q}=36) = Ô góc (6×6=36)</text>
      `;
    }
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stage = st;
    if (st <= 3) selIdx = 3; // (10, 15)
    else selIdx = 4;         // (12, 12) symmetric center
    render();
  };

  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-idx]');
    if (t) { stage = 4; selIdx = parseInt(t.getAttribute('data-idx'), 10); render(); }
  });
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 08. BẤT ĐẲNG THỨC CHỌN ĐIỂM RƠI (L8 - Dạng 5)
// ============================================================================
function mountCauchyTrap(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v8-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Thử giá trị: <b id="v8-xy" class="readout-mono">x = 1.20, y = 3.80</b></span>
        <div style="display:flex; gap:6px;">
          <button id="v8-bad" class="btn btn-amber">⚠ Thử x = y = 2.5</button>
          <button id="v8-opt" class="btn btn-primary">★ Điểm rơi (2, 3)</button>
        </div>
      </div>
      <input id="v8-x" type="range" min="45" max="455" value="120" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v8-info"></div>
    </div>
  `;

  let stage = 0;
  const svg = el.querySelector('#v8-svg'), xIn = el.querySelector('#v8-x');
  const P = (x) => 4 / x + 9 / (5 - x);

  function render() {
    const x = parseInt(xIn.value, 10) / 100, y = 5 - x, pv = P(x);
    const opt = Math.abs(x - 2.0) < 0.03;
    el.querySelector('#v8-xy').textContent = `x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`;

    const info = el.querySelector('#v8-info');
    if (stage === 0) {
      info.innerHTML = `<div><b>Khảo sát ban đầu:</b> Tại <code>x = ${x.toFixed(2)}, y = ${y.toFixed(2)}</code> thì <code>P = ${pv.toFixed(3)}</code>. Đáy thấp nhất của đường cong nằm ở đâu?</div>`;
    } else if (stage === 1) {
      info.innerHTML = `<div style="color:var(--amber);"><b>Thử đoán x = y = 2.5:</b> Thu được <code>P = 5.200</code> — nhìn trên đồ thị vẫn chưa phải điểm đáy thấp nhất!</div>`;
    } else if (stage === 2) {
      info.innerHTML = `<div style="color:var(--rose);"><b>Bẫy Cauchy ngây thơ (4.80):</b> Đường đứt đỏ <code>4.80</code> nằm lơ lửng phía dưới, đồ thị <b>không bao giờ chạm xuống được</b> vì lệch dấu bằng!</div>`;
    } else {
      info.innerHTML = `
        <div class="ctrl-row"><span>Giá trị P(x, y):</span><b style="font-size:15.5px;color:${opt?'var(--primary)':'var(--amber)'}">${pv.toFixed(3)}</b></div>
        <div style="margin-top:3px;">${opt ? '<b style="color:var(--primary)">✓ Khớp tỉ lệ Titu 2/x = 3/y = 1 → Tiếp xúc đúng đáy GTNN = 5.000!</b>' : `Độ chênh so với đáy 5: 5(x−2)²/[x(5−x)] = +${(pv-5).toFixed(3)}`}</div>
      `;
    }

    const ox = 46, oy = 228, pw = 368, ph = 198, yMin = 4.0, yMax = 13.5;
    const sx = (vx) => ox + (vx / 5) * pw, sy = (vy) => oy - ((vy - yMin) / (yMax - yMin)) * ph;

    let html = '';
    [5, 7, 9, 11, 13].forEach(g => {
      html += `<line x1="${ox}" y1="${sy(g)}" x2="${ox+pw}" y2="${sy(g)}" stroke="var(--border)" />`;
      html += `<text x="${ox-8}" y="${sy(g)+4}" text-anchor="end" font-size="12" fill="var(--muted)">${g}</text>`;
    });
    [0, 1, 2, 2.5, 3, 4, 5].forEach(gx => html += `<text x="${sx(gx)}" y="${oy+18}" text-anchor="middle" font-size="12" fill="var(--muted)">${gx}</text>`);
    html += `
      <line x1="${ox}" y1="${oy}" x2="${ox+pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${oy-ph}" x2="${ox}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      ${stage >= 2 ? `
        <line x1="${ox}" y1="${sy(4.8)}" x2="${ox+pw}" y2="${sy(4.8)}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4" />
        <text x="${ox+pw-6}" y="${sy(4.8)+14}" text-anchor="end" font-size="12" font-weight="700" fill="#ef4444">Bẫy Cauchy sai = 4.80</text>
      ` : ''}
      ${stage >= 3 ? `
        <line x1="${ox}" y1="${sy(5.0)}" x2="${ox+pw}" y2="${sy(5.0)}" stroke="#10b981" stroke-width="2.2" stroke-dasharray="3,3" />
        <text x="${ox+8}" y="${sy(5.0)-6}" font-size="12" font-weight="800" fill="#10b981">GTNN thật = 5.00 (tại x=2)</text>
      ` : ''}
    `;
    const pts = [];
    for (let vx = 0.42; vx <= 4.58; vx += 0.04) pts.push(`${sx(vx).toFixed(1)},${sy(Math.min(yMax+0.2, P(vx))).toFixed(1)}`);
    html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="3" />`;
    const cy = Math.min(yMax + 0.2, pv);
    html += `
      <line x1="${sx(x)}" y1="${oy}" x2="${sx(x)}" y2="${sy(cy)}" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,3" />
      <circle class="viz-drag-halo" cx="${sx(x)}" cy="${sy(cy)}" r="12" fill="none" stroke="${(opt && stage>=3) ? '#10b981' : '#f59e0b'}" stroke-width="2" />
      <circle class="viz-drag-handle" cx="${sx(x)}" cy="${sy(cy)}" r="6.8" fill="${(opt && stage>=3) ? '#10b981' : '#f59e0b'}" stroke="#ffffff" stroke-width="2" />
    `;
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stage = st;
    if (st === 0) xIn.value = 120;
    else if (st === 1) xIn.value = 250;
    else if (st === 2) xIn.value = 250;
    else xIn.value = 200;
    render();
  };

  let draggingCauchy = false;
  function updateCauchyFromPtr(e) {
    const rect = svg.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * 440;
    const vx = Math.max(0.45, Math.min(4.55, ((svgX - 46) / 368) * 5));
    xIn.value = String(Math.round(vx * 100));
    stage = Math.max(stage, 3);
    render();
  }
  svg.addEventListener('pointerdown', (e) => {
    draggingCauchy = true;
    svg.setPointerCapture(e.pointerId);
    updateCauchyFromPtr(e);
    e.preventDefault();
  });
  svg.addEventListener('pointermove', (e) => { if (draggingCauchy) updateCauchyFromPtr(e); });
  svg.addEventListener('pointerup', () => { draggingCauchy = false; });
  svg.addEventListener('pointercancel', () => { draggingCauchy = false; });

  xIn.oninput = () => { stage = Math.max(stage, 3); render(); };
  el.querySelector('#v8-bad').onclick = () => { stage = Math.max(stage, 2); xIn.value = 250; render(); };
  el.querySelector('#v8-opt').onclick = () => { stage = 4; xIn.value = 200; render(); };
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 09. ĐƯỜNG TRÒN NGOẠI TIẾP (O) & BẤT BIẾN AH = 2·OM (L9 - Dạng 4)
// ============================================================================
function mountOrthocenter(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v9-svg" viewBox="0 0 440 266" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <button id="v9-gold" class="btn btn-primary">🎯 Tam giác 13–14–15</button>
        <label style="font-size:12.5px;cursor:pointer;">
          <input id="v9-chk" type="checkbox" /> Đường kính phụ BK &amp; Hình bình hành AHCK
        </label>
      </div>
      <input id="v9-xa" type="range" min="-580" max="580" value="-200" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v9-info"></div>
    </div>
  `;

  const R = 65 / 8, YM = -33 / 8;
  const B = { x: -7, y: YM }, C = { x: 7, y: YM }, M = { x: 0, y: YM }, K = { x: 7, y: -YM };
  const CX = 220, CY = 133, SC = 13.7;
  const sx = (x) => CX + x * SC, sy = (y) => CY - y * SC;

  let xA = -2.0, stage = 0, dragging = false;
  const svg = el.querySelector('#v9-svg'), sIn = el.querySelector('#v9-xa'), chk = el.querySelector('#v9-chk');

  const foot = (P, U, V) => {
    const dx = V.x - U.x, dy = V.y - U.y, t = ((P.x - U.x)*dx + (P.y - U.y)*dy) / (dx*dx + dy*dy);
    return { x: U.x + t*dx, y: U.y + t*dy };
  };

  function render() {
    const yA = Math.sqrt(Math.max(0, R*R - xA*xA));
    const A = { x: xA, y: yA }, D = { x: xA, y: YM }, H = { x: xA, y: yA + 2*YM }, Hp = { x: xA, y: -yA };
    const E = foot(B, A, C), F = foot(C, A, B);

    const cAB = Math.hypot(A.x - B.x, A.y - B.y), cAC = Math.hypot(A.x - C.x, A.y - C.y);
    const BD = xA - B.x, DC = C.x - xA, AD = yA - YM, DH = H.y - YM, AH = A.y - H.y;

    const info = el.querySelector('#v9-info');
    if (stage === 0) {
      info.innerHTML = `<div><b>Hình vẽ đề bài ban đầu:</b> Tam giác nhọn <code>ABC</code> nội tiếp <code>(O)</code>, dây <code>BC = 14</code> cố định, 3 đường cao cắt nhau tại trực tâm <code>H</code>. Cần tìm <b>AH = ?</b></div>`;
    } else if (stage === 1) {
      info.innerHTML = `<div style="color:var(--violet);font-weight:700;"><b>Bước 1 (Đối xứng trực tâm):</b> Kéo dài đường cao AD cắt (O) tại H' → Chứng minh được <b>H' đối xứng với H qua cạnh BC</b> (DH = DH')!</div>`;
    } else if (stage === 2) {
      info.innerHTML = `<div style="color:var(--blue);font-weight:700;"><b>Bước 2 (Phương tích tại D):</b> AD · DH' = BD · DC = ${BD.toFixed(1)} × ${DC.toFixed(1)} = ${(BD*DC).toFixed(1)} ⇒ DH = ${DH.toFixed(2)} ⇒ <b>AH = ${AH.toFixed(2)}</b>!</div>`;
    } else {
      info.innerHTML = `
        <div style="color:var(--muted);">Cạnh hiện tại: AB = ${cAB.toFixed(2)} | BC = 14.00 | CA = ${cAC.toFixed(2)}</div>
        <div style="color:var(--primary);font-weight:800;font-size:14.5px;margin-top:3px;">★ Đường kính BK tạo hình bình hành AHCK ⇒ AH = 2·OM = ${AH.toFixed(2)} (= 33/4) BẤT BIẾN!</div>
      `;
    }

    let html = `<circle cx="${CX}" cy="${CY}" r="${(R*SC).toFixed(1)}" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="2" />`;
    if (chk.checked) {
      html += `
        <line x1="${sx(B.x)}" y1="${sy(B.y)}" x2="${sx(K.x)}" y2="${sy(K.y)}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4,3" />
        <polygon points="${sx(A.x)},${sy(A.y)} ${sx(H.x)},${sy(H.y)} ${sx(C.x)},${sy(C.y)} ${sx(K.x)},${sy(K.y)}"
          fill="rgba(16,185,129,0.11)" stroke="#10b981" stroke-width="1.7" stroke-dasharray="4,3" />
        <circle cx="${sx(K.x)}" cy="${sy(K.y)}" r="4.8" fill="#10b981" />
        <text x="${sx(K.x)+8}" y="${sy(K.y)-4}" font-size="12" font-weight="800" fill="#10b981">K</text>
        <line x1="${CX}" y1="${CY}" x2="${sx(M.x)}" y2="${sy(M.y)}" stroke="#10b981" stroke-width="2.6" />
        <circle cx="${sx(M.x)}" cy="${sy(M.y)}" r="3.8" fill="#10b981" />
        <text x="${sx(M.x)+5}" y="${sy(M.y)+14}" font-size="12" font-weight="700" fill="#10b981">M</text>
      `;
    }
    html += `
      <circle cx="${CX}" cy="${CY}" r="3.8" fill="var(--fg)" />
      <text x="${CX+6}" y="${CY-4}" font-size="12" font-weight="700" fill="var(--fg)">O</text>

      <polygon points="${sx(A.x)},${sy(A.y)} ${sx(B.x)},${sy(B.y)} ${sx(C.x)},${sy(C.y)}" fill="rgba(59,130,246,0.10)" stroke="var(--fg)" stroke-width="2.1" />
      <line x1="${sx(B.x)}" y1="${sy(B.y)}" x2="${sx(E.x)}" y2="${sy(E.y)}" stroke="var(--muted)" stroke-width="1.2" />
      <line x1="${sx(C.x)}" y1="${sy(C.y)}" x2="${sx(F.x)}" y2="${sy(F.y)}" stroke="var(--muted)" stroke-width="1.2" />
      <line x1="${sx(A.x)}" y1="${sy(A.y)}" x2="${sx(D.x)}" y2="${sy(D.y)}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${sx(A.x)}" y1="${sy(A.y)}" x2="${sx(H.x)}" y2="${sy(H.y)}" stroke="#10b981" stroke-width="3.6" />

      ${stage >= 1 ? `
        <line x1="${sx(D.x)}" y1="${sy(D.y)}" x2="${sx(Hp.x)}" y2="${sy(Hp.y)}" stroke="#8b5cf6" stroke-width="2.2" stroke-dasharray="4,3" />
        <circle cx="${sx(Hp.x)}" cy="${sy(Hp.y)}" r="5.5" fill="#8b5cf6" />
        <text x="${sx(Hp.x)+8}" y="${sy(Hp.y)+12}" font-size="12" font-weight="800" fill="#8b5cf6">H'</text>
      ` : ''}

      <circle cx="${sx(B.x)}" cy="${sy(B.y)}" r="4.8" fill="var(--fg)" /><text x="${sx(B.x)-14}" y="${sy(B.y)+14}" font-size="12" font-weight="800" fill="var(--fg)">B</text>
      <circle cx="${sx(C.x)}" cy="${sy(C.y)}" r="4.8" fill="var(--fg)" /><text x="${sx(C.x)+7}" y="${sy(C.y)+14}" font-size="12" font-weight="800" fill="var(--fg)">C</text>
      <circle cx="${sx(D.x)}" cy="${sy(D.y)}" r="4" fill="#f59e0b" /><text x="${sx(D.x)-13}" y="${sy(D.y)+14}" font-size="12" font-weight="700" fill="#f59e0b">D</text>
      <circle cx="${sx(H.x)}" cy="${sy(H.y)}" r="5.2" fill="#f59e0b" /><text x="${sx(H.x)-15}" y="${sy(H.y)-4}" font-size="12" font-weight="800" fill="#f59e0b">H</text>

      <g style="cursor:grab" transform="translate(${sx(A.x).toFixed(1)}, ${sy(A.y).toFixed(1)})">
        <circle r="13" fill="rgba(59,130,246,0.22)" />
        <circle r="7" fill="#3b82f6" stroke="#ffffff" stroke-width="2" />
        <text x="-8" y="-12" font-size="12" font-weight="800" fill="var(--fg)">A (kéo)</text>
      </g>
    `;
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    stage = st;
    if (st === 0) { xA = -2.0; chk.checked = false; }
    else if (st === 1) { xA = -2.0; chk.checked = false; }
    else if (st === 2) { xA = -2.0; chk.checked = false; }
    else if (st === 3) { xA = -2.0; chk.checked = true; }
    else { xA = 2.6; chk.checked = true; } // Shift A on Stage 4 to visually prove AH stayed 8.25!
    sIn.value = Math.round(xA * 100);
    render();
  };

  const getMathX = (e) => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const ctm = svg.getScreenCTM(); if (!ctm) return xA;
    return (pt.matrixTransform(ctm.inverse()).x - CX) / SC;
  };
  svg.addEventListener('pointerdown', (e) => { dragging = true; stage = Math.max(stage, 3); svg.setPointerCapture(e.pointerId); xA = Math.max(-5.8, Math.min(5.8, getMathX(e))); sIn.value = Math.round(xA*100); render(); });
  svg.addEventListener('pointermove', (e) => { if (!dragging) return; xA = Math.max(-5.8, Math.min(5.8, getMathX(e))); sIn.value = Math.round(xA*100); render(); });
  svg.addEventListener('pointerup', () => { dragging = false; });
  sIn.oninput = () => { stage = Math.max(stage, 3); xA = parseInt(sIn.value, 10) / 100; render(); };
  chk.onchange = () => { if (chk.checked) stage = Math.max(stage, 3); render(); };
  el.querySelector('#v9-gold').onclick = () => { xA = -2.0; sIn.value = -200; render(); };
  window.VIZ_ACTIVE_SET_STAGE(0);
}

// ============================================================================
// 10. ĐỆ QUY TRẠNG THÁI & CHUỖI MARKOV TRÊN TAM GIÁC (L9 - Dạng 6)
// ============================================================================
function mountMarkov(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v10-svg" viewBox="0 0 440 262" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Thời điểm: <b id="v10-nl" class="readout-mono">n = 0 giây (Ban đầu)</b></span>
        <div style="display:flex;gap:5px;">
          <button id="v10-p1" class="btn btn-amber">+1 Giây</button>
          <button id="v10-mc" class="btn btn-primary">🎲 Thả 2.000 con bọ</button>
        </div>
      </div>
      <input id="v10-n" type="range" min="0" max="10" value="0" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v10-info"></div>
    </div>
  `;

  let mc = null;
  const svg = el.querySelector('#v10-svg'), nIn = el.querySelector('#v10-n');
  const waysA = (n) => { let a = 1; for (let k = 1; k <= n; k++) a = (1 << (k - 1)) - a; return a; };

  function render() {
    const n = parseInt(nIn.value, 10), tot = 1 << n, wA = waysA(n);
    const g = gcd(wA, tot), fracStr = wA === 0 ? '0' : (wA === tot ? '1' : `${wA/g}/${tot/g}`);
    el.querySelector('#v10-nl').textContent = n === 0 ? 'n = 0 giây (Xuất phát ở A)' : `n = ${n} giây`;

    if (n === 0) {
      el.querySelector('#v10-info').innerHTML = `<div><b>Trạng thái ban đầu (n = 0):</b> Con bọ đang đứng tại đỉnh <code>A</code> (xác suất 100%). Mỗi giây tiếp theo nó nhảy sang 1 trong 2 đỉnh kề với xác suất 1/2.</div>`;
    } else {
      el.querySelector('#v10-info').innerHTML = `
        <div class="ctrl-row">
          <span>Sau n = ${n} giây → P(ở đỉnh A):</span>
          <b style="font-size:15.5px;color:var(--primary)">${fracStr} (${((wA/tot)*100).toFixed(2)}%) ${n===6?'★':''}</b>
        </div>
        <div style="color:var(--muted);margin-top:3px;">Truy hồi: a<sub>${n}</sub> = 2<sup>${n-1}</sup> − a<sub>${n-1}</sub> = ${1<<(n-1)} − ${waysA(n-1)} = <b>${wA} đường</b> (trên 2<sup>${n}</sup> = ${tot})</div>
        ${mc ? `<div style="color:var(--amber);font-weight:700;margin-top:4px;">Thực nghiệm 2.000 lượt: ${mc.hits}/2000 = ${mc.pct}%</div>` : ''}
      `;
    }

    const pA = wA / tot, pBC = (1 - pA) / 2;
    const A = { x: 92, y: 58 }, B = { x: 38, y: 178 }, C = { x: 146, y: 178 };
    let html = `
      <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--border)" stroke-width="2.5" />
      <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--border)" stroke-width="2.5" />
      <line x1="${B.x}" y1="${B.y}" x2="${C.x}" y2="${C.y}" stroke="var(--border)" stroke-width="2.5" />
      <text x="92" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Phân bố tại n = ${n}</text>
    `;
    const node = (pt, nm, p, hi) => `
      <circle cx="${pt.x}" cy="${pt.y}" r="22" fill="${hi?'rgba(16,185,129,0.28)':'rgba(59,130,246,0.16)'}" stroke="${hi?'#10b981':'#3b82f6'}" stroke-width="${hi?3:2}" />
      <text x="${pt.x}" y="${pt.y-3}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${nm}</text>
      <text x="${pt.x}" y="${pt.y+12}" text-anchor="middle" font-size="12" fill="var(--muted)">${(p*100).toFixed(0)}%</text>
    `;
    html += node(A, 'A', pA, pA > 0) + node(B, 'B', pBC, false) + node(C, 'C', pBC, false);
    html += `<line x1="180" y1="20" x2="180" y2="244" stroke="var(--border)" />`;

    const ox = 216, oy = 210, pw = 202, ph = 172;
    const sx = (k) => ox + (k / 10) * pw, sy = (p) => oy - p * ph;
    html += `
      <line x1="${ox}" y1="${oy}" x2="${ox+pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${oy-ph}" x2="${ox}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      ${n >= 4 ? `
        <line x1="${ox}" y1="${sy(1/3)}" x2="${ox+pw}" y2="${sy(1/3)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,3" />
        <text x="${ox+pw}" y="${sy(1/3)-6}" text-anchor="end" font-size="12" font-weight="700" fill="#10b981">Tiệm cận 1/3</text>
      ` : ''}
      <text x="${ox+pw/2}" y="242" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Quỹ đạo P(k) từ bước 0 → ${n}</text>
    `;
    const pts = [];
    for (let k = 0; k <= n; k++) pts.push(`${sx(k).toFixed(1)},${sy(waysA(k)/(1<<k)).toFixed(1)}`);
    if (pts.length > 1) html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#8b5cf6" stroke-width="2.4" />`;
    for (let k = 0; k <= n; k++) {
      const pk = waysA(k) / (1 << k), cur = (k === n);
      html += `<circle cx="${sx(k).toFixed(1)}" cy="${sy(pk).toFixed(1)}" r="${cur?6:3.5}" fill="${cur?'#f59e0b':'#8b5cf6'}" />`;
      if (k % 2 === 0 || k === n) html += `<text x="${sx(k)}" y="${oy+15}" text-anchor="middle" font-size="12" fill="var(--muted)">${k}</text>`;
    }
    svg.innerHTML = html;
  }

  window.VIZ_ACTIVE_SET_STAGE = function (st) {
    mc = null;
    if (st === 0) nIn.value = 0;
    else if (st === 1) nIn.value = 1;
    else if (st === 2) nIn.value = 3;
    else if (st === 3) nIn.value = 6;
    else nIn.value = 10;
    render();
  };

  nIn.oninput = () => { mc = null; render(); };
  el.querySelector('#v10-p1').onclick = () => { mc = null; const v = parseInt(nIn.value, 10); nIn.value = v < 10 ? v + 1 : 0; render(); };
  el.querySelector('#v10-mc').onclick = () => {
    let n = parseInt(nIn.value, 10);
    if (n === 0) { n = 6; nIn.value = 6; }
    let hits = 0;
    for (let t = 0; t < 2000; t++) {
      let pos = 0;
      for (let s = 0; s < n; s++) pos = (pos + (Math.random() < 0.5 ? 1 : 2)) % 3;
      if (pos === 0) hits++;
    }
    mc = { hits, pct: ((hits / 2000) * 100).toFixed(2) }; render();
  };
  window.VIZ_ACTIVE_SET_STAGE(0);
}

window.VIZ_REGISTRY = {
  g6_lockers: mountLockers,
  g6_twosquares: mountTwoSquares,
  g7_gridpaths: mountGridPaths,
  g7_antbox: mountAntBox,
  g7_laser: mountLaserMirror,
  g7_domino: mountDominoGomory,
  g8_sfft: mountSfft,
  g8_cauchy: mountCauchyTrap,
  g9_orthocenter: mountOrthocenter,
  g9_markov: mountMarkov
};

window.mountVisualizer = function (vizId, mountEl) {
  clearActiveViz();
  mountEl.innerHTML = '';
  const fn = window.VIZ_REGISTRY[vizId];
  if (fn) fn(mountEl);
};
