/* ==========================================================================
   10 INTERACTIVE GRAPHICAL ENGINES (RIGHT-PANE LIVE VISUALIZERS)
   ========================================================================== */

window.VIZ_CLEANUP = null;

function clearActiveViz() {
  if (typeof window.VIZ_CLEANUP === 'function') {
    window.VIZ_CLEANUP();
    window.VIZ_CLEANUP = null;
  }
}

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  r = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= r; i++) res = (res * (n - r + i)) / i;
  return Math.round(res);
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

// ============================================================================
// 01. 100 TỦ KHÓA & BẮT CẶP ƯỚC SỐ
// ============================================================================
function mountLockers(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v1-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Lượt học sinh đi qua: <b id="v1-k-lbl" class="readout-mono">HS #100 / 100</b></span>
        <div style="display:flex; gap:6px;">
          <button id="v1-play" class="btn btn-primary">▶ Chạy HS 1 → 100</button>
          <button id="v1-end" class="btn">Kết quả ⏭</button>
        </div>
      </div>
      <input id="v1-slider" type="range" min="0" max="100" value="100" class="ctrl-slider" />
      <div class="readout-box">
        <div class="ctrl-row" style="margin-bottom:6px;">
          <b id="v1-sel-title">Giải phẫu Tủ #36</b>
          <span id="v1-open-total" class="readout-mono" style="color:var(--primary);font-weight:800;">Đang mở: 10 tủ</span>
        </div>
        <div id="v1-pairs" class="readout-mono" style="margin-bottom:6px;"></div>
        <div id="v1-verdict" style="color:var(--muted);font-size:12.5px;"></div>
      </div>
      <div class="socratic-footer">
        💡 <b>Tương tác:</b> Nhấn trực tiếp vào bất kỳ ô tủ nào từ <code>1..100</code> trên bảng để kiểm tra các cặp ước <code>(d, n/d)</code> của nó!
      </div>
    </div>
  `;

  let curK = 100, selN = 36, timer = null;
  const svg = el.querySelector('#v1-svg');
  const slider = el.querySelector('#v1-slider');
  const playBtn = el.querySelector('#v1-play');

  const stop = () => {
    if (timer) { clearInterval(timer); timer = null; }
    playBtn.textContent = '▶ Chạy HS 1 → 100';
  };
  window.VIZ_CLEANUP = stop;

  function render() {
    const open = new Array(101).fill(false);
    for (let k = 1; k <= curK; k++) {
      for (let m = k; m <= 100; m += k) open[m] = !open[m];
    }
    let cnt = 0;
    for (let i = 1; i <= 100; i++) if (open[i]) cnt++;

    el.querySelector('#v1-k-lbl').textContent = curK === 0 ? 'Chưa ai đi (0/100)' : `HS #${curK} / 100`;
    el.querySelector('#v1-open-total').textContent = `Đang mở: ${cnt} tủ`;

    let html = '';
    for (let i = 1; i <= 100; i++) {
      const idx = i - 1, r = Math.floor(idx / 10), c = idx % 10;
      const x = 8 + c * 42.6, y = 7 + r * 25.2;
      const isOpen = open[i];
      const touched = curK > 0 && curK < 100 && (i % curK === 0);
      const isSel = (i === selN);

      let fill = isOpen ? 'rgba(16, 185, 129, 0.25)' : 'var(--card)';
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

    const pairs = [];
    let divs = 0;
    for (let d = 1; d * d <= selN; d++) {
      if (selN % d === 0) {
        const q = selN / d;
        if (d === q) { pairs.push(`<b style="color:var(--amber)">(${d}×${d})★</b>`); divs += 1; }
        else { pairs.push(`(${d},${q})`); divs += 2; }
      }
    }
    el.querySelector('#v1-sel-title').textContent = `Giải phẫu Tủ #${selN} → Hiện tại: ${open[selN] ? 'MỞ ✓' : 'ĐÓNG'}`;
    el.querySelector('#v1-pairs').innerHTML = `Các cặp ước: ${pairs.join('  ')}`;
    const sq = Math.round(Math.sqrt(selN)) ** 2 === selN;
    el.querySelector('#v1-verdict').innerHTML = sq
      ? `Có <b>${divs} ước (LẺ)</b> vì ${Math.sqrt(selN)} tự nhân với chính nó → Sau lượt 100 chắc chắn <b>MỞ</b>!`
      : `Có <b>${divs} ước (CHẴN)</b> đi thành từng đôi → Mở rồi lại Đóng triệt tiêu hết!`;
  }

  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-n]');
    if (g) { selN = parseInt(g.getAttribute('data-n'), 10); render(); }
  });
  slider.addEventListener('input', () => { stop(); curK = parseInt(slider.value, 10); render(); });
  el.querySelector('#v1-end').addEventListener('click', () => { stop(); curK = 100; slider.value = 100; render(); });
  playBtn.addEventListener('click', () => {
    if (timer) { stop(); return; }
    curK = 0; slider.value = 0; playBtn.textContent = '⏸ Tạm dừng'; render();
    timer = setInterval(() => {
      if (curK < 100) { curK++; slider.value = curK; render(); } else stop();
    }, 85);
  });

  render();
}

// ============================================================================
// 02. HAI HÌNH VUÔNG KỀ NHAU & TAM GIÁC BẤT BIẾN (SHEARING 32 CM²)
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
          <button id="v2-shear" class="btn btn-primary">🧲 Trượt đỉnh F về B (x → 0)</button>
          <button id="v2-anim" class="btn">▶ Co giãn x</button>
        </div>
      </div>
      <input id="v2-slider" type="range" min="0" max="110" value="50" class="ctrl-slider" />
      <div class="readout-box readout-mono">
        <div class="ctrl-row">
          <span>Diện tích tam giác ACF:</span>
          <b style="font-size:16px; color:var(--primary);">32.00 cm² (Bất biến ★)</b>
        </div>
        <div id="v2-formula" style="color:var(--muted); margin-top:4px; font-size:12px;"></div>
      </div>
      <div class="socratic-footer">
        💡 <b>Quan sát:</b> Dù bạn kéo hình vuông bên phải nhỏ xíu (<code>x = 1</code>) hay khổng lồ (<code>x = 11</code>), đỉnh <code>F</code> luôn trượt trên đường thẳng nét đứt <code>45°</code> song song với đáy <code>AC</code>!
      </div>
    </div>
  `;

  let xSide = 5.0, animId = null;
  const svg = el.querySelector('#v2-svg');
  const slider = el.querySelector('#v2-slider');
  const stop = () => { if (animId) { cancelAnimationFrame(animId); animId = null; } };
  window.VIZ_CLEANUP = stop;

  function animateTo(targetX, dur = 750) {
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
    el.querySelector('#v2-formula').textContent =
      `Cộng-Trừ diện tích: 32 + ${trapArea} − ${trapArea} = 32.00 cm²`;

    // Coordinate mapping: x in [-1..20], y in [-1..12]
    const ox = 42, oy = 228, sc = 17.5;
    const sx = (vx) => ox + vx * sc;
    const sy = (vy) => oy - vy * sc;

    const A = [0,0], B = [8,0], C = [8,8], D = [0,8];
    const G = [8 + xSide, 0], F = [8 + xSide, xSide], E = [8, xSide];

    let html = `
      <!-- Ground line -->
      <line x1="15" y1="${oy}" x2="425" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" />
      <!-- Parallel 45-deg rails AC and BF -->
      <line x1="${sx(-1)}" y1="${sy(-1)}" x2="${sx(12)}" y2="${sy(12)}"
        stroke="#3b82f6" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4,4" />
      <line x1="${sx(7)}" y1="${sy(-1)}" x2="${sx(20)}" y2="${sy(12)}"
        stroke="#f59e0b" stroke-opacity="0.6" stroke-width="1.8" stroke-dasharray="5,4" />

      <!-- Left Square ABCD (8x8) -->
      <rect x="${sx(0)}" y="${sy(8)}" width="${8 * sc}" height="${8 * sc}"
        fill="rgba(59, 130, 246, 0.10)" stroke="#3b82f6" stroke-width="2" />

      <!-- Right Square BEFG (x * x) -->
      ${xSide > 0.05 ? `<rect x="${sx(8)}" y="${sy(xSide)}" width="${xSide * sc}" height="${xSide * sc}"
        fill="rgba(245, 158, 11, 0.10)" stroke="#f59e0b" stroke-width="2" />` : ''}

      <!-- Shaded Triangle ACF -->
      <polygon points="${sx(A[0])},${sy(A[1])} ${sx(C[0])},${sy(C[1])} ${sx(F[0])},${sy(F[1])}"
        fill="rgba(16, 185, 129, 0.30)" stroke="#10b981" stroke-width="2.8" stroke-linejoin="round" />

      <!-- Labels -->
      <circle cx="${sx(0)}" cy="${sy(0)}" r="4.5" fill="#10b981" />
      <text x="${sx(0) - 12}" y="${sy(0) + 15}" font-size="12" font-weight="800" fill="var(--fg)">A</text>

      <circle cx="${sx(8)}" cy="${sy(0)}" r="4.5" fill="var(--fg)" />
      <text x="${sx(8)}" y="${sy(0) + 16}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">B(8,0)</text>

      <circle cx="${sx(8)}" cy="${sy(8)}" r="4.5" fill="#10b981" />
      <text x="${sx(8) - 6}" y="${sy(8) - 8}" font-size="12" font-weight="800" fill="var(--fg)">C(8,8)</text>
      <text x="${sx(0) - 14}" y="${sy(8) + 4}" font-size="12" font-weight="700" fill="var(--muted)">D</text>

      <circle cx="${sx(F[0])}" cy="${sy(F[1])}" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="1.8" />
      <text x="${sx(F[0]) + 9}" y="${sy(F[1]) - 6}" font-size="12" font-weight="800" fill="#f59e0b">F(${(8+xSide).toFixed(1)}, ${xSide.toFixed(1)})</text>

      <text x="${sx(4)}" y="${sy(0) + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">8 cm</text>
      ${xSide >= 1.5 ? `<text x="${sx(8 + xSide/2)}" y="${sy(0) + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">x=${xSide.toFixed(1)}</text>` : ''}
      <text x="315" y="28" font-size="12" font-weight="700" fill="#10b981">BF ∥ AC (cùng góc 45°)</text>
    `;
    svg.innerHTML = html;
  }

  slider.addEventListener('input', () => { stop(); xSide = parseInt(slider.value, 10) / 10; render(); });
  el.querySelector('#v2-shear').addEventListener('click', () => animateTo(xSide < 0.2 ? 5.0 : 0.0, 700));
  el.querySelector('#v2-anim').addEventListener('click', () => animateTo(xSide > 9 ? 1.5 : 10.5, 1100));
  render();
}

// ============================================================================
// 03. LỘ TRÌNH KHU PHỐ CÓ CÔNG TRƯỜNG (6×4 GRID PATHS)
// ============================================================================
function mountGridPaths(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v3-svg" viewBox="0 0 440 266" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Bước sóng cộng dồn: <b id="v3-w-lbl" class="readout-mono">10 / 10</b></span>
        <div style="display:flex; gap:6px;">
          <button id="v3-wave" class="btn btn-primary">▶ Lan truyền từng bước</button>
          <button id="v3-rand" class="btn">🎲 Vẽ 1 đường</button>
          <button id="v3-rst" class="btn">↺ Đề gốc</button>
        </div>
      </div>
      <input id="v3-slider" type="range" min="0" max="10" value="10" class="ctrl-slider" />
      <div class="readout-box readout-mono">
        <div class="ctrl-row">
          <span>Số lộ trình hợp lệ A → B:</span>
          <b id="v3-ans" style="font-size:16px; color:var(--primary);">110</b>
        </div>
        <div id="v3-formula" style="color:var(--muted); margin-top:4px; font-size:12px;"></div>
        <div id="v3-pathstr" class="hidden" style="color:var(--amber); margin-top:5px; font-size:12px;"></div>
      </div>
      <div class="socratic-footer">
        💡 <b>Tương tác:</b> Nhấn vào ngã tư bất kỳ trên lưới để <b>Đặt / Gỡ rào chắn ✕</b> và xem Quy hoạch động cập nhật tức thì!
      </div>
    </div>
  `;

  const GX = 6, GY = 4;
  let blocked = new Set(['3,2']), wave = 10, timer = null, sampleEdges = new Set(), sampleStr = '';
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

  const gx = (x) => 48 + x * 57;
  const gy = (y) => 226 - y * 47;

  function render() {
    const dp = calcDP();
    el.querySelector('#v3-w-lbl').textContent = `${wave} / 10`;
    el.querySelector('#v3-ans').textContent = String(dp[GX][GY]);

    const fEl = el.querySelector('#v3-formula');
    if (blocked.size === 0) fEl.textContent = `Không chặn: C(10, 4) = 210 lộ trình.`;
    else if (blocked.size === 1) {
      const [bx, by] = Array.from(blocked)[0].split(',').map(Number);
      const a = nCr(bx + by, by), b = nCr(10 - bx - by, 4 - by);
      fEl.textContent = `Phần bù qua (${bx},${by}): C(10,4) − C(${bx+by},${by})×C(${10-bx-by},${4-by}) = 210 − ${a}×${b} = ${210 - a*b}`;
    } else {
      fEl.textContent = `Đang chặn ${blocked.size} ngã tư → Quy tắc cộng lưới xử lý trọn vẹn mọi giao thoa!`;
    }

    const pEl = el.querySelector('#v3-pathstr');
    if (sampleStr) { pEl.classList.remove('hidden'); pEl.textContent = sampleStr; }
    else pEl.classList.add('hidden');

    let html = '';
    for (let x = 0; x <= GX; x++) html += `<text x="${gx(x)}" y="253" text-anchor="middle" font-size="12" fill="var(--muted)">x=${x}</text>`;
    for (let y = 0; y <= GY; y++) html += `<text x="20" y="${gy(y)+4}" text-anchor="middle" font-size="12" fill="var(--muted)">y=${y}</text>`;

    for (let x = 0; x <= GX; x++) {
      for (let y = 0; y <= GY; y++) {
        if (x < GX) {
          const on = sampleEdges.has(`${x},${y}->${x+1},${y}`);
          html += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x+1)}" y2="${gy(y)}" stroke="${on ? '#10b981' : 'var(--border)'}" stroke-width="${on ? 4.5 : 2}" />`;
        }
        if (y < GY) {
          const on = sampleEdges.has(`${x},${y}->${x},${y+1}`);
          html += `<line x1="${gx(x)}" y1="${gy(y)}" x2="${gx(x)}" y2="${gy(y+1)}" stroke="${on ? '#10b981' : 'var(--border)'}" stroke-width="${on ? 4.5 : 2}" />`;
        }
      }
    }

    for (let x = 0; x <= GX; x++) {
      for (let y = 0; y <= GY; y++) {
        const key = `${x},${y}`, isBlk = blocked.has(key), vis = (x + y <= wave);
        const isCur = (x + y === wave && wave < 10);
        const isEnd = (x === 0 && y === 0) || (x === GX && y === GY);

        let fill = 'var(--card)', stroke = 'var(--border)', sw = 2;
        if (isBlk) { fill = 'rgba(239,68,68,0.22)'; stroke = '#ef4444'; sw = 2.6; }
        else if (isEnd && vis) { fill = 'rgba(16,185,129,0.25)'; stroke = '#10b981'; sw = 3; }
        else if (isCur) { fill = 'rgba(245,158,11,0.28)'; stroke = '#f59e0b'; sw = 2.8; }
        else if (vis) { fill = 'rgba(59,130,246,0.16)'; stroke = '#3b82f6'; }

        html += `
          <g data-xy="${key}" style="cursor:pointer" transform="translate(${gx(x)}, ${gy(y)})">
            <circle r="15.5" fill="var(--card)" />
            <circle r="15.5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
            <text x="0" y="4" text-anchor="middle" font-size="12" font-weight="800" fill="${isBlk ? '#ef4444' : 'var(--fg)'}">${isBlk ? '✕' : (vis ? dp[x][y] : '')}</text>
            ${x===0 && y===0 ? `<text x="-20" y="-12" font-size="12" font-weight="800" fill="#10b981">A</text>` : ''}
            ${x===GX && y===GY ? `<text x="16" y="-12" font-size="12" font-weight="800" fill="#10b981">B</text>` : ''}
          </g>
        `;
      }
    }
    svg.innerHTML = html;
  }

  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-xy]');
    if (!g) return;
    const key = g.getAttribute('data-xy');
    if (key === '0,0' || key === `${GX},${GY}`) return;
    stop(); sampleEdges.clear(); sampleStr = '';
    if (blocked.has(key)) blocked.delete(key); else blocked.add(key);
    wave = 10; slider.value = 10; render();
  });

  slider.addEventListener('input', () => { stop(); sampleEdges.clear(); sampleStr = ''; wave = parseInt(slider.value, 10); render(); });
  el.querySelector('#v3-rst').addEventListener('click', () => { stop(); blocked = new Set(['3,2']); sampleEdges.clear(); sampleStr = ''; wave = 10; slider.value = 10; render(); });
  el.querySelector('#v3-wave').addEventListener('click', () => {
    stop(); sampleEdges.clear(); sampleStr = ''; wave = 0; slider.value = 0; render();
    timer = setInterval(() => { if (wave < 10) { wave++; slider.value = wave; render(); } else stop(); }, 340);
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
    sampleStr = `Chuỗi mã hóa (6E, 4N): ${moves.join('')}`;
    render();
  });

  render();
}

// ============================================================================
// 04. CON KIẾN TRÊN HỘP 12 × 5 × 4 (3D -> 2D UNFOLDING)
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
        <button id="v4-unfold" class="btn btn-amber">▶ Mở phẳng &amp; Kéo thẳng</button>
      </div>
      <div class="ctrl-row">
        <span>Độ mở phẳng hộp (3D → 2D): <b id="v4-u-lbl" class="readout-mono">45%</b></span>
      </div>
      <input id="v4-u" type="range" min="0" max="100" value="45" class="ctrl-slider" />
      <div class="ctrl-row">
        <span>Điểm kiến bò qua cạnh gấp P: <b id="v4-p-lbl" class="readout-mono"></b></span>
      </div>
      <input id="v4-p" type="range" min="5" max="95" value="44" class="ctrl-slider" />
      <div class="readout-box readout-mono">
        <div class="ctrl-row">
          <span>Tổng quãng đường AP + PB:</span>
          <b id="v4-dist" style="font-size:16px;"></b>
        </div>
        <div id="v4-min" style="color:var(--muted); margin-top:4px; font-size:12px;"></div>
      </div>
    </div>
  `;

  const L = 12, H = 4, W = 5;
  const optT = { 1: H / (H + W), 2: H / (H + L), 3: L / (L + W) };
  let route = 1, animId = null;
  const svg = el.querySelector('#v4-svg'), uIn = el.querySelector('#v4-u'), pIn = el.querySelector('#v4-p');
  const stop = () => { if (animId) { cancelAnimationFrame(animId); animId = null; } };
  window.VIZ_CLEANUP = stop;

  function proj(x, y, z, u) {
    const isoX = 95 + x * 16.5 + z * 11.5;
    const isoY = 208 - y * 17.5 - z * 8.5;
    let fx, fy;
    if (route === 1) { fx = 95 + x * 19.5; fy = 224 - y * 20.5; }
    else if (route === 2) { fx = 135 + x * 16.5; fy = 198 - y * 22.0; }
    else { fx = 60 + x * 18.2; fy = 195 - y * 24.0; }
    return { x: isoX * (1 - u) + fx * u, y: isoY * (1 - u) + fy * u };
  }

  function setR(r) {
    stop(); route = r;
    pIn.value = Math.round(optT[r] * 100);
    [1, 2, 3].forEach(i => {
      el.querySelector('#v4-r' + i).className = (i === r) ? 'btn btn-primary' : 'btn';
    });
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
      minTxt = `Cực tiểu Cách 1: √(12² + (4+5)²) = √225 = 15.00 cm ★`;
    } else if (route === 2) {
      const mL = (y, z) => [-(H - y) * u, y * (1 - u) + z * u, z * (1 - u)];
      const mT = (x, z) => [x, H * (1 - u) + z * u, z * (1 - u)];
      f1 = [mL(0,0),mL(H,0),mL(H,W),mL(0,W)];
      f2 = [mT(0,0),mT(L,0),mT(L,W),mT(0,W)];
      const zP = W * t;
      const a3 = mL(0,0), p3 = mT(0,zP), b3 = mT(L,W);
      A2 = proj(a3[0],a3[1],a3[2],u); P2 = proj(p3[0],p3[1],p3[2],u); B2 = proj(b3[0],b3[1],b3[2],u);
      ap = Math.hypot(H, zP); pb = Math.hypot(L, W - zP);
      el.querySelector('#v4-p-lbl').textContent = `z = ${zP.toFixed(2)} / 5 cm`;
      minTxt = `Cực tiểu Cách 2: √((12+4)² + 5²) = √281 ≈ 16.76 cm`;
    } else {
      f1 = [[0,0,0],[L,0,0],[L,H,0],[0,H,0]];
      const rr = (y, z) => [L + z * Math.sin(th), y, z * Math.cos(th)];
      f2 = [[L,0,0],rr(0,W),rr(H,W),[L,H,0]];
      const yP = H * t, bR = rr(H,W);
      A2 = proj(0,0,0,u); P2 = proj(L,yP,0,u); B2 = proj(bR[0],bR[1],bR[2],u);
      ap = Math.hypot(L, yP); pb = Math.hypot(W, H - yP);
      el.querySelector('#v4-p-lbl').textContent = `y = ${yP.toFixed(2)} / 4 cm`;
      minTxt = `Cực tiểu Cách 3: √((12+5)² + 4²) = √305 ≈ 17.46 cm`;
    }

    const tot = ap + pb;
    const isBest = route === 1 && Math.abs(t - optT[1]) < 0.025;
    const dEl = el.querySelector('#v4-dist');
    dEl.textContent = `${tot.toFixed(2)} cm`;
    dEl.style.color = isBest ? 'var(--primary)' : 'var(--amber)';
    el.querySelector('#v4-min').textContent = minTxt;

    let html = '';
    if (u < 0.92) {
      const op = ((1 - u) * 0.5).toFixed(2);
      const cs = [[0,0,0],[L,0,0],[L,H,0],[0,H,0],[0,0,W],[L,0,W],[L,H,W],[0,H,W]].map(c => proj(c[0],c[1],c[2],u));
      [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([i,j]) => {
        html += `<line x1="${cs[i].x.toFixed(1)}" y1="${cs[i].y.toFixed(1)}" x2="${cs[j].x.toFixed(1)}" y2="${cs[j].y.toFixed(1)}"
          stroke="var(--muted)" stroke-opacity="${op}" stroke-width="1.3" stroke-dasharray="4,3" />`;
      });
    }
    const pStr = (arr) => arr.map(c => { const q = proj(c[0],c[1],c[2],u); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(' ');
    html += `<polygon points="${pStr(f1)}" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2" />`;
    html += `<polygon points="${pStr(f2)}" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="2" />`;
    if (u > 0.72) {
      html += `<line x1="${A2.x.toFixed(1)}" y1="${A2.y.toFixed(1)}" x2="${B2.x.toFixed(1)}" y2="${B2.y.toFixed(1)}"
        stroke="#10b981" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5,4" />`;
    }
    html += `
      <polyline points="${A2.x.toFixed(1)},${A2.y.toFixed(1)} ${P2.x.toFixed(1)},${P2.y.toFixed(1)} ${B2.x.toFixed(1)},${B2.y.toFixed(1)}"
        fill="none" stroke="${isBest ? '#10b981' : '#f59e0b'}" stroke-width="3.6" stroke-linecap="round" />
      <circle cx="${A2.x.toFixed(1)}" cy="${A2.y.toFixed(1)}" r="6" fill="#10b981" />
      <text x="${A2.x - 14}" y="${A2.y + 15}" font-size="12" font-weight="800" fill="var(--fg)">A</text>
      <circle cx="${P2.x.toFixed(1)}" cy="${P2.y.toFixed(1)}" r="6" fill="#f59e0b" />
      <text x="${P2.x - 4}" y="${P2.y - 10}" font-size="12" font-weight="800" fill="#f59e0b">P</text>
      <circle cx="${B2.x.toFixed(1)}" cy="${B2.y.toFixed(1)}" r="6" fill="#ef4444" />
      <text x="${B2.x + 9}" y="${B2.y - 6}" font-size="12" font-weight="800" fill="var(--fg)">B</text>
    `;
    svg.innerHTML = html;
  }

  el.querySelector('#v4-r1').onclick = () => setR(1);
  el.querySelector('#v4-r2').onclick = () => setR(2);
  el.querySelector('#v4-r3').onclick = () => setR(3);
  uIn.oninput = () => { stop(); render(); };
  pIn.oninput = () => { stop(); render(); };
  el.querySelector('#v4-unfold').onclick = () => {
    stop();
    const sU = parseFloat(uIn.value), eU = sU > 92 ? 0 : 100;
    const sP = parseFloat(pIn.value), eP = optT[route] * 100, t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / 800), ease = 1 - Math.pow(1 - k, 3);
      uIn.value = (sU + (eU - sU) * ease).toFixed(1);
      pIn.value = (sP + (eP - sP) * ease).toFixed(1);
      render();
      if (k < 1) animId = requestAnimationFrame(tick); else animId = null;
    };
    animId = requestAnimationFrame(tick);
  };
  render();
}

// ============================================================================
// 05. TIA LASER 45° TRONG PHÒNG GƯƠNG & BCNN(p, q)
// ============================================================================
function mountLaserMirror(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v5-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <div style="display:flex; gap:6px;">
          <button id="v5-m1" class="btn btn-primary">1. Phòng thật (Dội gương)</button>
          <button id="v5-m2" class="btn">2. Nhân bản gương (BCNN)</button>
        </div>
        <button id="v5-rst" class="btn">↺ Phòng 6 × 4</button>
      </div>
      <div class="ctrl-row">
        <span style="flex:1">Dài p = <b id="v5-pl">6</b>m <input id="v5-p" type="range" min="2" max="9" value="6" class="ctrl-slider" /></span>
        <span style="flex:1">Rộng q = <b id="v5-ql">4</b>m <input id="v5-q" type="range" min="2" max="7" value="4" class="ctrl-slider" /></span>
      </div>
      <div class="readout-box readout-mono" id="v5-info"></div>
    </div>
  `;

  let mode = 'bounce';
  const svg = el.querySelector('#v5-svg'), pIn = el.querySelector('#v5-p'), qIn = el.querySelector('#v5-q');
  const fold = (t, len) => (Math.floor(t / len) % 2 === 0) ? (t % len) : (len - (t % len));

  function render() {
    const p = parseInt(pIn.value, 10), q = parseInt(qIn.value, 10);
    el.querySelector('#v5-pl').textContent = p;
    el.querySelector('#v5-ql').textContent = q;
    const g = gcd(p, q), L = (p * q) / g, m = L / p, n = L / q;
    const bounces = (m - 1) + (n - 1);
    let corner = 'C (Trên-Phải)';
    if (m % 2 === 0 && n % 2 === 1) corner = 'D (Trên-Trái)';
    else if (m % 2 === 1 && n % 2 === 0) corner = 'B (Dưới-Phải)';

    el.querySelector('#v5-info').innerHTML = `
      <div>BCNN(${p}, ${q}) = <b>${L}</b> → Lưới ảo <b>${m} ngang × ${n} dọc</b></div>
      <div style="color:var(--amber);font-weight:700;">Số lần phản xạ = (${m}−1) + (${n}−1) = ${bounces} lần</div>
      <div style="color:var(--primary);font-weight:700;">Đích: Góc ${corner} | Quãng đường: ${L}√2 ≈ ${(L*Math.SQRT2).toFixed(2)} m</div>
    `;

    let html = '';
    if (mode === 'bounce') {
      const sc = Math.min(320 / p, 196 / q), rw = p * sc, rh = q * sc;
      const ox = (440 - rw) / 2, oy = (264 + rh) / 2;
      const sx = (x) => ox + x * sc, sy = (y) => oy - y * sc;

      for (let i = 0; i <= p; i++) html += `<line x1="${sx(i)}" y1="${sy(0)}" x2="${sx(i)}" y2="${sy(q)}" stroke="var(--border)" stroke-width="${(i===0||i===p)?2.5:1}" />`;
      for (let j = 0; j <= q; j++) html += `<line x1="${sx(0)}" y1="${sy(j)}" x2="${sx(p)}" y2="${sy(j)}" stroke="var(--border)" stroke-width="${(j===0||j===q)?2.5:1}" />`;

      const pts = [], bps = [];
      for (let t = 0; t <= L; t++) {
        const rx = fold(t, p), ry = fold(t, q);
        pts.push(`${sx(rx).toFixed(1)},${sy(ry).toFixed(1)}`);
        if (t > 0 && t < L && (t % p === 0 || t % q === 0)) bps.push({ x: sx(rx), y: sy(ry), k: bps.length + 1 });
      }
      html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.8" />`;
      bps.forEach(b => {
        html += `<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="5" fill="#f59e0b" />`;
        if (bps.length <= 12) html += `<text x="${b.x+8}" y="${b.y-6}" font-size="12" font-weight="800" fill="#f59e0b">#${b.k}</text>`;
      });
      const ex = fold(L, p), ey = fold(L, q);
      [{l:'A',x:0,y:0,dx:-14,dy:14},{l:'B',x:p,y:0,dx:14,dy:14},{l:'C',x:p,y:q,dx:14,dy:-8},{l:'D',x:0,y:q,dx:-14,dy:-8}].forEach(c => {
        const hit = (c.x === ex && c.y === ey);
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

  el.querySelector('#v5-m1').onclick = () => { mode = 'bounce'; el.querySelector('#v5-m1').className='btn btn-primary'; el.querySelector('#v5-m2').className='btn'; render(); };
  el.querySelector('#v5-m2').onclick = () => { mode = 'unfold'; el.querySelector('#v5-m2').className='btn btn-primary'; el.querySelector('#v5-m1').className='btn'; render(); };
  el.querySelector('#v5-rst').onclick = () => { pIn.value = 6; qIn.value = 4; render(); };
  pIn.oninput = render; qIn.oninput = render;
  render();
}

// ============================================================================
// 06. BÀN CỜ DOMINO 8×8 KHUYẾT GÓC & ĐỊNH LÝ GOMORY
// ============================================================================
function mountDominoGomory(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v6-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button id="v6-opp" class="btn btn-amber">🚫 2 Góc đối diện (Cùng màu)</button>
          <button id="v6-gom" class="btn btn-primary">✨ 1 Sáng + 1 Tối bất kỳ</button>
        </div>
        <label style="font-size:12.5px; cursor:pointer;">
          <input id="v6-cyc" type="checkbox" checked /> Vòng Hamilton
        </label>
      </div>
      <div class="readout-box" id="v6-box"></div>
      <div class="socratic-footer">
        💡 <b>Tương tác:</b> Nhấn vào ô bất kỳ trên bàn cờ để đổi vị trí 2 ô bị cắt bỏ <code>✕</code>!
      </div>
    </div>
  `;

  const cycle = [], posIdx = {};
  for (let c = 0; c <= 7; c++) cycle.push({ r: 0, c });
  for (let c = 7; c >= 0; c--) {
    if ((7 - c) % 2 === 0) { for (let r = 1; r <= 7; r++) cycle.push({ r, c }); }
    else { for (let r = 7; r >= 1; r--) cycle.push({ r, c }); }
  }
  cycle.forEach((p, i) => { posIdx[`${p.r},${p.c}`] = i; });

  let removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }];
  const svg = el.querySelector('#v6-svg'), chk = el.querySelector('#v6-cyc');

  function render() {
    let light = 0, dark = 0;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      if (removed.some(p => p.r === r && p.c === c)) continue;
      if ((r + c) % 2 === 0) light++; else dark++;
    }
    const ok = (light === dark);
    el.querySelector('#v6-box').innerHTML = ok
      ? `<div style="color:var(--primary);font-weight:800;">✓ LÁT KÍN 100% (31 Domino) — Còn ${light} Sáng = ${dark} Tối</div>
         <div style="color:var(--muted);font-size:12.5px;">Vòng Hamilton bị cắt thành 2 đoạn có độ dài CHẴN → xếp khít 31 viên!</div>`
      : `<div style="color:var(--rose);font-weight:800;">✗ KHÔNG THỂ LÁT KÍN — Còn ${light} Sáng ≠ ${dark} Tối</div>
         <div style="color:var(--muted);font-size:12.5px;">Xếp tối đa 30 viên sẽ luôn kẹt lại <b>2 ô lẻ loi cùng màu</b> (viền cam)!</div>`;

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
      const base = (r + c) % 2 === 0 ? 'rgba(148,163,184,0.14)' : 'rgba(100,116,139,0.36)';
      html += `
        <g data-rc="${r},${c}" style="cursor:pointer">
          <rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${isRem ? 'rgba(239,68,68,0.22)' : base}" stroke="var(--border)" />
          ${isRem ? `<text x="${x+15}" y="${y+20}" text-anchor="middle" font-size="15" font-weight="800" fill="#ef4444">✕</text>` : ''}
        </g>
      `;
    }
    doms.forEach(([p1, p2], idx) => {
      const mr = Math.min(p1.r, p2.r), Mr = Math.max(p1.r, p2.r), mc = Math.min(p1.c, p2.c), Mc = Math.max(p1.c, p2.c);
      html += `<rect x="${ox + mc*sz + 3}" y="${oy + mr*sz + 3}" width="${(Mc-mc+1)*sz - 6}" height="${(Mr-mr+1)*sz - 6}" rx="5"
        fill="${ok ? (idx%2===0?'rgba(16,185,129,0.34)':'rgba(59,130,246,0.32)') : 'rgba(148,163,184,0.28)'}"
        stroke="${ok ? (idx%2===0?'#10b981':'#3b82f6') : 'var(--muted)'}" stroke-width="1.7" pointer-events="none" />`;
    });
    strand.forEach(p => {
      html += `<rect x="${ox + p.c*sz + 2.5}" y="${oy + p.r*sz + 2.5}" width="${sz-5}" height="${sz-5}" rx="5"
        fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2.5" pointer-events="none" />`;
    });
    if (chk.checked) {
      const pts = cycle.map(p => `${ox + p.c*sz + 15},${oy + p.r*sz + 15}`); pts.push(pts[0]);
      html += `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--fg)" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="3,3" pointer-events="none" />`;
    }
    svg.innerHTML = html;
  }

  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-rc]');
    if (!g) return;
    const [r, c] = g.getAttribute('data-rc').split(',').map(Number);
    if (removed.some(p => p.r === r && p.c === c)) return;
    removed = [removed[1], { r, c }]; render();
  });
  el.querySelector('#v6-opp').onclick = () => { removed = [{ r: 0, c: 0 }, { r: 7, c: 7 }]; render(); };
  el.querySelector('#v6-gom').onclick = () => {
    const L = [], D = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) ((r+c)%2===0 ? L : D).push({ r, c });
    removed = [L[Math.floor(Math.random()*L.length)], D[Math.floor(Math.random()*D.length)]]; render();
  };
  chk.onchange = render;
  render();
}

// ============================================================================
// 07. PHƯƠNG TRÌNH NGHIỆM NGUYÊN SFFT: 1/x + 1/y = 1/6 ⇔ (x-6)(y-6) = 36
// ============================================================================
function mountSfft(el) {
  const divisors = [1, 2, 3, 4, 6, 9, 12, 18, 36];
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v7-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Chọn ước <code>d = x − 6</code> của <code>36</code>:</span>
        <div id="v7-btns" style="display:flex; gap:4px; flex-wrap:wrap;"></div>
      </div>
      <div class="readout-box readout-mono" id="v7-info"></div>
      <div class="socratic-footer">
        💡 <b>Trực giác diện tích:</b> Dù hình chữ nhật <code>x × y</code> co giãn thế nào qua 9 nghiệm, phần lõi xanh lá <code>(x−6)×(y−6)</code> luôn có diện tích <b>bằng đúng ô góc vàng 6×6 = 36</b>!
      </div>
    </div>
  `;

  let selIdx = 3; // d = 4 -> x = 10, y = 15
  const svg = el.querySelector('#v7-svg'), btnWrap = el.querySelector('#v7-btns');

  function render() {
    const d = divisors[selIdx], q = 36 / d;
    const x = 6 + d, y = 6 + q;

    btnWrap.innerHTML = divisors.map((dv, idx) => `
      <button data-idx="${idx}" class="btn ${idx === selIdx ? 'btn-primary' : ''}" style="padding:4px 8px;font-size:12px;">
        (${6+dv},${6+36/dv})
      </button>
    `).join('');

    el.querySelector('#v7-info').innerHTML = `
      <div style="color:var(--primary);font-weight:800;">Nghiệm #${selIdx + 1}/9: (x, y) = (${x}, ${y}) &nbsp;|&nbsp; Tổng x + y = ${x + y}</div>
      <div>Kiểm tra: 1/${x} + 1/${y} = (${y} + ${x}) / ${x*y} = ${x+y} / ${6*(x+y)} = <b>1/6 ✓</b></div>
      <div style="color:var(--muted);">Nhân tử SFFT: (x − 6)(y − 6) = ${d} × ${q} = <b>36</b></div>
    `;

    let html = '';
    // LEFT: Hyperbola y = 6x/(x-6) with 9 integer lattice points
    const ox = 32, oy = 232, pw = 175, ph = 200, maxCoord = 45;
    const sx = (v) => ox + (v / maxCoord) * pw;
    const sy = (v) => oy - (v / maxCoord) * ph;

    html += `
      <line x1="${ox}" y1="${oy}" x2="${ox+pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${oy-ph}" x2="${ox}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <!-- Asymptotes x=6, y=6 -->
      <line x1="${sx(6)}" y1="${oy-ph}" x2="${sx(6)}" y2="${oy}" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,3" />
      <line x1="${ox}" y1="${sy(6)}" x2="${ox+pw}" y2="${sy(6)}" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,3" />
      <text x="${ox+pw/2}" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">9 Điểm nguyên trên Hyperbol</text>
    `;
    const curve = [];
    for (let vx = 6.85; vx <= 44; vx += 0.5) {
      const vy = (6 * vx) / (vx - 6);
      if (vy <= 44.5) curve.push(`${sx(vx).toFixed(1)},${sy(vy).toFixed(1)}`);
    }
    html += `<polyline points="${curve.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2" />`;

    divisors.forEach((dv, idx) => {
      const px = 6 + dv, py = 6 + 36 / dv, active = (idx === selIdx);
      html += `
        <circle data-idx="${idx}" style="cursor:pointer" cx="${sx(px).toFixed(1)}" cy="${sy(py).toFixed(1)}"
          r="${active ? 6 : 4}" fill="${active ? '#10b981' : '#3b82f6'}" stroke="#ffffff" stroke-width="${active ? 1.8 : 1}" />
      `;
    });

    html += `<line x1="222" y1="18" x2="222" y2="246" stroke="var(--border)" />`;

    // RIGHT: Area Decomposition of x * y rectangle
    const maxDim = Math.max(x, y);
    const rScale = 175 / maxDim;
    const rx0 = 242, ry0 = 32;
    const w6 = 6 * rScale, wd = d * rScale, h6 = 6 * rScale, hq = q * rScale;

    html += `
      <!-- 6 x 6 overlap corner (= 36) -->
      <rect x="${rx0}" y="${ry0}" width="${w6}" height="${h6}" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="1.8" />
      <!-- 6 x (y-6) strip -->
      <rect x="${rx0}" y="${ry0 + h6}" width="${w6}" height="${hq}" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4" />
      <!-- (x-6) x 6 strip -->
      <rect x="${rx0 + w6}" y="${ry0}" width="${wd}" height="${h6}" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4" />
      <!-- Core (x-6) x (y-6) (= 36!) -->
      <rect x="${rx0 + w6}" y="${ry0 + h6}" width="${wd}" height="${hq}" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="2.2" />

      <text x="${rx0 + (w6+wd)/2}" y="${ry0 - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">x = 6 + ${d} = ${x}</text>
      <text x="${rx0 + w6 + wd + 8}" y="${ry0 + (h6+hq)/2 + 4}" font-size="12" font-weight="800" fill="var(--fg)">y=${y}</text>
      <text x="332" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">Lõi xanh (${d}×${q}=36) = Ô góc (6×6=36)</text>
    `;
    svg.innerHTML = html;
  }

  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-idx]');
    if (t) { selIdx = parseInt(t.getAttribute('data-idx'), 10); render(); }
  });
  render();
}

// ============================================================================
// 08. BẤT ĐẲNG THỨC CHỌN ĐIỂM RƠI: P = 4/x + 9/(5-x)
// ============================================================================
function mountCauchyTrap(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v8-svg" viewBox="0 0 440 264" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Biến <b id="v8-xy" class="readout-mono">x = 2.00, y = 3.00</b></span>
        <div style="display:flex; gap:6px;">
          <button id="v8-bad" class="btn btn-amber">⚠ Thử x = y = 2.5</button>
          <button id="v8-opt" class="btn btn-primary">★ Điểm rơi (2, 3)</button>
        </div>
      </div>
      <input id="v8-x" type="range" min="45" max="455" value="200" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v8-info"></div>
    </div>
  `;

  const svg = el.querySelector('#v8-svg'), xIn = el.querySelector('#v8-x');
  const P = (x) => 4 / x + 9 / (5 - x);

  function render() {
    const x = parseInt(xIn.value, 10) / 100, y = 5 - x, pv = P(x);
    const opt = Math.abs(x - 2.0) < 0.03;
    el.querySelector('#v8-xy').textContent = `x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`;
    el.querySelector('#v8-info').innerHTML = `
      <div class="ctrl-row">
        <span>P(x, y) = 4/x + 9/y:</span>
        <b style="font-size:16px;color:${opt ? 'var(--primary)' : 'var(--amber)'}">${pv.toFixed(3)}</b>
      </div>
      <div style="color:var(--muted);margin-top:3px;">Tỉ lệ dấu bằng Titu: 2/x = ${(2/x).toFixed(2)} | 3/y = ${(3/y).toFixed(2)}</div>
      <div style="margin-top:3px;">${opt
        ? '<b style="color:var(--primary)">✓ 2/x = 3/y = 1 → Chạm đúng tiếp tuyến cực tiểu P = 5.000!</b>'
        : `Hiệu bình phương P − 5 = 5(x−2)²/[x(5−x)] = <b>+${(pv - 5).toFixed(3)}</b>`}</div>
    `;

    const ox = 46, oy = 228, pw = 368, ph = 198, yMin = 4.0, yMax = 13.5;
    const sx = (vx) => ox + (vx / 5) * pw;
    const sy = (vy) => oy - ((vy - yMin) / (yMax - yMin)) * ph;

    let html = '';
    [5, 7, 9, 11, 13].forEach(g => {
      html += `<line x1="${ox}" y1="${sy(g)}" x2="${ox+pw}" y2="${sy(g)}" stroke="var(--border)" />`;
      html += `<text x="${ox-8}" y="${sy(g)+4}" text-anchor="end" font-size="12" fill="var(--muted)">${g}</text>`;
    });
    [0, 1, 2, 2.5, 3, 4, 5].forEach(gx => {
      html += `<text x="${sx(gx)}" y="${oy+18}" text-anchor="middle" font-size="12" fill="var(--muted)">${gx}</text>`;
    });
    html += `
      <line x1="${ox}" y1="${oy}" x2="${ox+pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${oy-ph}" x2="${ox}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${sy(4.8)}" x2="${ox+pw}" y2="${sy(4.8)}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4" />
      <text x="${ox+pw-6}" y="${sy(4.8)+14}" text-anchor="end" font-size="12" font-weight="700" fill="#ef4444">Bẫy Cauchy lệch dấu bằng = 4.80</text>
      <line x1="${ox}" y1="${sy(5.0)}" x2="${ox+pw}" y2="${sy(5.0)}" stroke="#10b981" stroke-width="2" stroke-dasharray="3,3" />
      <text x="${ox+8}" y="${sy(5.0)-6}" font-size="12" font-weight="800" fill="#10b981">GTNN thật = 5.00</text>
    `;
    const pts = [];
    for (let vx = 0.42; vx <= 4.58; vx += 0.04) pts.push(`${sx(vx).toFixed(1)},${sy(Math.min(yMax+0.2, P(vx))).toFixed(1)}`);
    html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="3" />`;
    const cy = Math.min(yMax + 0.2, pv);
    html += `
      <line x1="${sx(x)}" y1="${oy}" x2="${sx(x)}" y2="${sy(cy)}" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,3" />
      <circle cx="${sx(x)}" cy="${sy(cy)}" r="6.5" fill="${opt ? '#10b981' : '#f59e0b'}" stroke="#ffffff" stroke-width="2" />
    `;
    svg.innerHTML = html;
  }

  xIn.oninput = render;
  el.querySelector('#v8-bad').onclick = () => { xIn.value = 250; render(); };
  el.querySelector('#v8-opt').onclick = () => { xIn.value = 200; render(); };
  render();
}

// ============================================================================
// 09. ĐƯỜNG TRÒN NGOẠI TIẾP (O), PHƯƠNG TÍCH & BẤT BIẾN AH = 2·OM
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
          <input id="v9-chk" type="checkbox" checked /> Đường kính BK &amp; Hình bình hành AHCK
        </label>
      </div>
      <input id="v9-xa" type="range" min="-580" max="580" value="-200" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v9-info"></div>
      <div class="socratic-footer">
        💡 <b>Tương tác:</b> Nhấn giữ chuột <b>kéo trực tiếp đỉnh A</b> trên đường tròn <code>(O)</code> — mọi cạnh đều đổi nhưng đoạn xanh lá <code>AH = 8.25</code> đứng yên tuyệt đối!
      </div>
    </div>
  `;

  const R = 65 / 8, YM = -33 / 8;
  const B = { x: -7, y: YM }, C = { x: 7, y: YM }, M = { x: 0, y: YM }, K = { x: 7, y: -YM };
  const CX = 220, CY = 133, SC = 13.7;
  const sx = (x) => CX + x * SC, sy = (y) => CY - y * SC;

  let xA = -2.0, dragging = false;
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

    el.querySelector('#v9-info').innerHTML = `
      <div style="color:var(--muted);">AB = ${cAB.toFixed(2)} | BC = 14.00 | CA = ${cAC.toFixed(2)}</div>
      <div style="color:var(--blue);font-weight:700;">Phương tích: AD·DH' = BD·DC = ${(BD*DC).toFixed(2)} (AD=${AD.toFixed(2)}, DH=DH'=${DH.toFixed(2)})</div>
      <div style="color:var(--primary);font-weight:800;font-size:14.5px;margin-top:3px;">★ Bất biến AH = 2·OM = ${AH.toFixed(2)} (= 33/4)</div>
    `;

    let html = `<circle cx="${CX}" cy="${CY}" r="${(R*SC).toFixed(1)}" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="2" />`;
    if (chk.checked) {
      html += `
        <line x1="${sx(B.x)}" y1="${sy(B.y)}" x2="${sx(K.x)}" y2="${sy(K.y)}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4,3" />
        <polygon points="${sx(A.x)},${sy(A.y)} ${sx(H.x)},${sy(H.y)} ${sx(C.x)},${sy(C.y)} ${sx(K.x)},${sy(K.y)}"
          fill="rgba(16,185,129,0.09)" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4,3" />
        <circle cx="${sx(K.x)}" cy="${sy(K.y)}" r="4.5" fill="#10b981" />
        <text x="${sx(K.x)+8}" y="${sy(K.y)-4}" font-size="12" font-weight="700" fill="#10b981">K</text>
      `;
    }
    html += `
      <line x1="${CX}" y1="${CY}" x2="${sx(M.x)}" y2="${sy(M.y)}" stroke="#10b981" stroke-width="2.6" />
      <circle cx="${CX}" cy="${CY}" r="3.8" fill="var(--fg)" />
      <text x="${CX+6}" y="${CY-4}" font-size="12" font-weight="700" fill="var(--fg)">O</text>
      <circle cx="${sx(M.x)}" cy="${sy(M.y)}" r="3.8" fill="#10b981" />
      <text x="${sx(M.x)+5}" y="${sy(M.y)+14}" font-size="12" font-weight="700" fill="#10b981">M</text>

      <polygon points="${sx(A.x)},${sy(A.y)} ${sx(B.x)},${sy(B.y)} ${sx(C.x)},${sy(C.y)}" fill="rgba(59,130,246,0.10)" stroke="var(--fg)" stroke-width="2.1" />
      <line x1="${sx(B.x)}" y1="${sy(B.y)}" x2="${sx(E.x)}" y2="${sy(E.y)}" stroke="var(--muted)" stroke-width="1.2" />
      <line x1="${sx(C.x)}" y1="${sy(C.y)}" x2="${sx(F.x)}" y2="${sy(F.y)}" stroke="var(--muted)" stroke-width="1.2" />
      <line x1="${sx(H.x)}" y1="${sy(H.y)}" x2="${sx(Hp.x)}" y2="${sy(Hp.y)}" stroke="#f59e0b" stroke-width="2.1" stroke-dasharray="4,3" />
      <line x1="${sx(A.x)}" y1="${sy(A.y)}" x2="${sx(H.x)}" y2="${sy(H.y)}" stroke="#10b981" stroke-width="3.6" />

      <circle cx="${sx(B.x)}" cy="${sy(B.y)}" r="4.8" fill="var(--fg)" /><text x="${sx(B.x)-14}" y="${sy(B.y)+14}" font-size="12" font-weight="800" fill="var(--fg)">B</text>
      <circle cx="${sx(C.x)}" cy="${sy(C.y)}" r="4.8" fill="var(--fg)" /><text x="${sx(C.x)+7}" y="${sy(C.y)+14}" font-size="12" font-weight="800" fill="var(--fg)">C</text>
      <circle cx="${sx(D.x)}" cy="${sy(D.y)}" r="4" fill="#f59e0b" /><text x="${sx(D.x)-13}" y="${sy(D.y)+14}" font-size="12" font-weight="700" fill="#f59e0b">D</text>
      <circle cx="${sx(H.x)}" cy="${sy(H.y)}" r="5.2" fill="#f59e0b" /><text x="${sx(H.x)-15}" y="${sy(H.y)-4}" font-size="12" font-weight="800" fill="#f59e0b">H</text>
      <circle cx="${sx(Hp.x)}" cy="${sy(Hp.y)}" r="5.2" fill="#8b5cf6" /><text x="${sx(Hp.x)+8}" y="${sy(Hp.y)+12}" font-size="12" font-weight="800" fill="#8b5cf6">H'</text>

      <g style="cursor:grab" transform="translate(${sx(A.x).toFixed(1)}, ${sy(A.y).toFixed(1)})">
        <circle r="13" fill="rgba(59,130,246,0.22)" />
        <circle r="7" fill="#3b82f6" stroke="#ffffff" stroke-width="2" />
        <text x="-8" y="-12" font-size="12" font-weight="800" fill="var(--fg)">A (kéo)</text>
      </g>
    `;
    svg.innerHTML = html;
  }

  const getMathX = (e) => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const ctm = svg.getScreenCTM(); if (!ctm) return xA;
    return (pt.matrixTransform(ctm.inverse()).x - CX) / SC;
  };
  svg.addEventListener('pointerdown', (e) => { dragging = true; svg.setPointerCapture(e.pointerId); xA = Math.max(-5.8, Math.min(5.8, getMathX(e))); sIn.value = Math.round(xA*100); render(); });
  svg.addEventListener('pointermove', (e) => { if (!dragging) return; xA = Math.max(-5.8, Math.min(5.8, getMathX(e))); sIn.value = Math.round(xA*100); render(); });
  svg.addEventListener('pointerup', () => { dragging = false; });
  sIn.oninput = () => { xA = parseInt(sIn.value, 10) / 100; render(); };
  chk.onchange = render;
  el.querySelector('#v9-gold').onclick = () => { xA = -2.0; sIn.value = -200; render(); };
  render();
}

// ============================================================================
// 10. ĐỆ QUY TRẠNG THÁI & HỘI TỤ CHUỖI MARKOV TRÊN TAM GIÁC
// ============================================================================
function mountMarkov(el) {
  el.innerHTML = `
    <div class="viz-svg-wrap">
      <svg id="v10-svg" viewBox="0 0 440 262" class="viz-svg"></svg>
    </div>
    <div class="viz-controls">
      <div class="ctrl-row">
        <span>Số bước nhảy: <b id="v10-nl" class="readout-mono">n = 6 giây</b></span>
        <button id="v10-mc" class="btn btn-primary">🎲 Mô phỏng 2.000 con bọ</button>
      </div>
      <input id="v10-n" type="range" min="1" max="10" value="6" class="ctrl-slider" />
      <div class="readout-box readout-mono" id="v10-info"></div>
    </div>
  `;

  let mc = null;
  const svg = el.querySelector('#v10-svg'), nIn = el.querySelector('#v10-n');
  const waysA = (n) => { let a = 1; for (let k = 1; k <= n; k++) a = (1 << (k - 1)) - a; return a; };

  function render() {
    const n = parseInt(nIn.value, 10), tot = 1 << n, wA = waysA(n);
    const g = gcd(wA, tot), fracStr = wA === 0 ? '0' : `${wA/g}/${tot/g}`;
    el.querySelector('#v10-nl').textContent = `n = ${n} giây`;

    const terms = [];
    for (let x = 0; x <= n; x++) if (((2*x - n) % 3 + 3) % 3 === 0) terms.push(`C(${n},${x})=${nCr(n,x)}`);

    el.querySelector('#v10-info').innerHTML = `
      <div class="ctrl-row">
        <span>Xác suất P(ở đỉnh A):</span>
        <b style="font-size:16px;color:var(--primary)">${fracStr} (${((wA/tot)*100).toFixed(2)}%)</b>
      </div>
      <div style="color:var(--muted);margin-top:3px;">Số đường về A: ${terms.join(' + ')} = <b>${wA}</b> / ${tot}</div>
      ${mc ? `<div style="color:var(--amber);font-weight:700;margin-top:4px;">Thực nghiệm Monte Carlo: ${mc.hits}/2000 = ${mc.pct}%</div>` : ''}
    `;

    const pA = wA / tot, pBC = (1 - pA) / 2;
    const A = { x: 92, y: 58 }, B = { x: 38, y: 178 }, C = { x: 146, y: 178 };
    let html = `
      <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--border)" stroke-width="2.5" />
      <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--border)" stroke-width="2.5" />
      <line x1="${B.x}" y1="${B.y}" x2="${C.x}" y2="${C.y}" stroke="var(--border)" stroke-width="2.5" />
      <text x="92" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Trạng thái tại n=${n}</text>
    `;
    const node = (pt, nm, p, hi) => `
      <circle cx="${pt.x}" cy="${pt.y}" r="22" fill="${hi?'rgba(16,185,129,0.25)':'rgba(59,130,246,0.16)'}" stroke="${hi?'#10b981':'#3b82f6'}" stroke-width="${hi?3:2}" />
      <text x="${pt.x}" y="${pt.y-3}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">${nm}</text>
      <text x="${pt.x}" y="${pt.y+12}" text-anchor="middle" font-size="12" fill="var(--muted)">${(p*100).toFixed(0)}%</text>
    `;
    html += node(A, 'A', pA, true) + node(B, 'B', pBC, false) + node(C, 'C', pBC, false);
    html += `<line x1="180" y1="20" x2="180" y2="244" stroke="var(--border)" />`;

    const ox = 216, oy = 210, pw = 202, ph = 172;
    const sx = (k) => ox + (k / 10) * pw, sy = (p) => oy - p * ph;
    html += `
      <line x1="${ox}" y1="${oy}" x2="${ox+pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${oy-ph}" x2="${ox}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
      <line x1="${ox}" y1="${sy(1/3)}" x2="${ox+pw}" y2="${sy(1/3)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,3" />
      <text x="${ox+pw}" y="${sy(1/3)-6}" text-anchor="end" font-size="12" font-weight="700" fill="#10b981">1/3 (33.3%)</text>
      <text x="${ox+pw/2}" y="242" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Hội tụ Markov P(k)</text>
    `;
    const pts = [];
    for (let k = 0; k <= 10; k++) pts.push(`${sx(k).toFixed(1)},${sy(waysA(k)/(1<<k)).toFixed(1)}`);
    html += `<polyline points="${pts.join(' ')}" fill="none" stroke="#8b5cf6" stroke-width="2.2" />`;
    for (let k = 0; k <= 10; k++) {
      const pk = waysA(k) / (1 << k), cur = (k === n);
      html += `<circle cx="${sx(k).toFixed(1)}" cy="${sy(pk).toFixed(1)}" r="${cur?5.8:3.3}" fill="${cur?'#f59e0b':'#8b5cf6'}" />`;
      if (k % 2 === 0) html += `<text x="${sx(k)}" y="${oy+15}" text-anchor="middle" font-size="12" fill="var(--muted)">${k}</text>`;
    }
    svg.innerHTML = html;
  }

  nIn.oninput = () => { mc = null; render(); };
  el.querySelector('#v10-mc').onclick = () => {
    const n = parseInt(nIn.value, 10); let hits = 0;
    for (let t = 0; t < 2000; t++) {
      let pos = 0;
      for (let s = 0; s < n; s++) pos = (pos + (Math.random() < 0.5 ? 1 : 2)) % 3;
      if (pos === 0) hits++;
    }
    mc = { hits, pct: ((hits / 2000) * 100).toFixed(2) }; render();
  };
  render();
}
