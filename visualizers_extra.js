/* ==========================================================================
   14 ADDITIONAL INTERACTIVE GRAPHICAL ENGINES (FULL 24-PROBLEM COVERAGE)
   ========================================================================== */

(function () {
  const reg = window.VIZ_REGISTRY || (window.VIZ_REGISTRY = {});

  // --------------------------------------------------------------------------
  // L6-D2: TELESCOPING FRACTIONS ON [0, 1] BAR
  // --------------------------------------------------------------------------
  reg.g6_telescope = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vt-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số phân số ghép nối: <b id="vt-nl" class="readout-mono">N = 9</b></span>
          <button id="vt-99" class="btn btn-primary">⚡ Nhảy tới N = 99 (Đề bài)</button>
        </div>
        <input id="vt-n" type="range" min="2" max="99" value="9" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vt-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vt-svg'), nIn = el.querySelector('#vt-n');
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

    function render() {
      const N = parseInt(nIn.value, 10);
      el.querySelector('#vt-nl').textContent = `N = ${N} số hạng`;
      el.querySelector('#vt-info').innerHTML = `
        <div style="color:var(--primary);font-weight:800;font-size:15px;">S(${N}) = 1 − 1/${N + 1} = ${N}/${N + 1} ≈ ${(N / (N + 1)).toFixed(4)}</div>
        <div style="color:var(--muted);margin-top:4px;">Khử dây chuyền: (1 − <s style="color:var(--rose)">1/2</s>) + (<s style="color:var(--rose)">1/2</s> − <s style="color:var(--rose)">1/3</s>) + ··· + (<s style="color:var(--rose)">1/${N}</s> − 1/${N + 1})</div>
      `;

      const ox = 28, oy = 76, W = 384, H = 44;
      const sx = (v) => ox + v * W;
      let html = `
        <text x="220" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Thước đơn vị [0, 1]: Mảnh thứ k có độ dài 1/k − 1/(k+1)</text>
        <rect x="${ox}" y="${oy}" width="${W}" height="${H}" rx="6" fill="var(--card)" stroke="var(--border)" stroke-width="1.8" />
        <!-- Left leftover gap [0, 1/(N+1)] -->
        <rect x="${ox}" y="${oy}" width="${(W / (N + 1)).toFixed(1)}" height="${H}" fill="rgba(239,68,68,0.22)" />
      `;
      const drawMax = Math.min(N, 18);
      for (let k = 1; k <= drawMax; k++) {
        const left = 1 / (k + 1), right = 1 / k;
        const x = sx(left), w = Math.max(1, (right - left) * W);
        html += `<rect x="${x.toFixed(1)}" y="${oy}" width="${w.toFixed(1)}" height="${H}"
          fill="${colors[(k - 1) % colors.length]}" fill-opacity="0.34" stroke="${colors[(k - 1) % colors.length]}" stroke-width="1.4" />`;
        if (w > 28) {
          html += `<text x="${(x + w / 2).toFixed(1)}" y="${oy + 26}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">1/${k * (k + 1)}</text>`;
        }
      }
      if (N > 18) {
        const x19 = sx(1 / (N + 1)), wRest = sx(1 / 19) - x19;
        html += `<rect x="${x19.toFixed(1)}" y="${oy}" width="${Math.max(1, wRest).toFixed(1)}" height="${H}" fill="rgba(16,185,129,0.35)" stroke="#10b981" />`;
      }

      // Tick marks
      html += `
        <text x="${ox}" y="${oy + 64}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">0</text>
        <text x="${sx(1 / (N + 1)).toFixed(1)}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">1/${N + 1}</text>
        <text x="${sx(0.5)}" y="${oy + 64}" text-anchor="middle" font-size="12" fill="var(--muted)">1/2</text>
        <text x="${sx(1)}" y="${oy + 64}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">1</text>

        <!-- Bracket for total sum -->
        <line x1="${sx(1 / (N + 1)).toFixed(1)}" y1="175" x2="${sx(1)}" y2="175" stroke="#10b981" stroke-width="3" />
        <text x="${((sx(1 / (N + 1)) + sx(1)) / 2).toFixed(1)}" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#10b981">
          Tổng độ dài phủ kín = 1 − 1/${N + 1} = ${N}/${N + 1}
        </text>
        <text x="220" y="226" text-anchor="middle" font-size="12" fill="var(--muted)">Phần đỏ bên trái chưa phủ có độ dài đúng bằng 1/${N + 1}</text>
      `;
      svg.innerHTML = html;
    }

    nIn.oninput = render;
    el.querySelector('#vt-99').onclick = () => { nIn.value = 99; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L6-D3: VENN DIAGRAM & INCLUSION-EXCLUSION
  // --------------------------------------------------------------------------
  reg.g6_venn = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vv-svg" viewBox="0 0 440 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>CLB Toán |A| = <b id="vv-al">25</b></span>
          <input id="vv-a" type="range" min="15" max="34" value="25" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="ctrl-row">
          <span>CLB Python |B| = <b id="vv-bl">22</b></span>
          <input id="vv-b" type="range" min="15" max="34" value="22" class="ctrl-slider" style="max-width:220px" />
        </div>
        <div class="ctrl-row">
          <button id="vv-rst" class="btn btn-primary">↺ Đề gốc (Tổng 40, Toán 25, Python 22, Ngoài 5)</button>
        </div>
        <div class="readout-box readout-mono" id="vv-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vv-svg'), aIn = el.querySelector('#vv-a'), bIn = el.querySelector('#vv-b');
    const TOTAL = 40, OUT = 5, UNION = TOTAL - OUT; // 35

    function render() {
      const A = parseInt(aIn.value, 10), B = parseInt(bIn.value, 10);
      el.querySelector('#vv-al').textContent = A;
      el.querySelector('#vv-bl').textContent = B;
      const both = Math.max(0, A + B - UNION);
      const onlyA = A - both, onlyB = B - both;

      el.querySelector('#vv-info').innerHTML = `
        <div>Hợp |A ∪ B| = ${TOTAL} − ${OUT} (ngoài) = <b>${UNION} bạn</b></div>
        <div style="color:var(--primary);font-weight:800;font-size:14.5px;margin-top:3px;">Giao |A ∩ B| = ${A} + ${B} − ${UNION} = ${both} học sinh học cả hai!</div>
      `;

      const sep = Math.max(42, 115 - both * 3.2);
      const cx1 = 220 - sep / 2, cx2 = 220 + sep / 2, cy = 108, r = 68;

      const barX = 45, barW = 350, sc = barW / UNION;
      svg.innerHTML = `
        <rect x="14" y="10" width="412" height="186" rx="10" fill="none" stroke="var(--border)" stroke-dasharray="4,3" />
        <text x="355" y="28" font-size="12" font-weight="700" fill="var(--muted)">Ngoài (Cờ vua): ${OUT}</text>

        <circle cx="${cx1.toFixed(1)}" cy="${cy}" r="${r}" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2.4" />
        <circle cx="${cx2.toFixed(1)}" cy="${cy}" r="${r}" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="2.4" />

        <text x="${(cx1 - 32).toFixed(1)}" y="${cy - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Chỉ Toán</text>
        <text x="${(cx1 - 32).toFixed(1)}" y="${cy + 12}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--fg)">${onlyA}</text>

        <text x="220" y="${cy - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">Cả hai</text>
        <text x="220" y="${cy + 13}" text-anchor="middle" font-size="17" font-weight="900" fill="#10b981">${both}</text>

        <text x="${(cx2 + 32).toFixed(1)}" y="${cy - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">Chỉ Python</text>
        <text x="${(cx2 + 32).toFixed(1)}" y="${cy + 12}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--fg)">${onlyB}</text>

        <!-- 1D Overlapping Tape Bar at bottom -->
        <rect x="${barX}" y="210" width="${(A * sc).toFixed(1)}" height="12" rx="4" fill="#3b82f6" fill-opacity="0.7" />
        <rect x="${(barX + barW - B * sc).toFixed(1)}" y="224" width="${(B * sc).toFixed(1)}" height="12" rx="4" fill="#f59e0b" fill-opacity="0.75" />
        <rect x="${(barX + barW - B * sc).toFixed(1)}" y="208" width="${Math.max(0, both * sc).toFixed(1)}" height="30" rx="4" fill="none" stroke="#10b981" stroke-width="2.2" />
      `;
    }

    aIn.oninput = render; bIn.oninput = render;
    el.querySelector('#vv-rst').onclick = () => { aIn.value = 25; bIn.value = 22; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L6-D4: DRONE ZIG-ZAG BETWEEN TWO CYCLISTS (SPACE-TIME VIEW)
  // --------------------------------------------------------------------------
  reg.g6_drone = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vd-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thời gian trôi qua: <b id="vd-tl" class="readout-mono">t = 2.00 / 2.00 giờ</b></span>
          <button id="vd-play" class="btn btn-primary">▶ Chạy mô phỏng chuyển động</button>
        </div>
        <input id="vd-t" type="range" min="0" max="200" value="200" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vd-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vd-svg'), tIn = el.querySelector('#vd-t'), btn = el.querySelector('#vd-play');
    let anim = null;
    const stop = () => { if (anim) { cancelAnimationFrame(anim); anim = null; } btn.textContent = '▶ Chạy mô phỏng chuyển động'; };
    window.VIZ_CLEANUP = stop;

    // Precompute zig-zag turning timestamps & positions (up to 18 bounces)
    const turns = [{ t: 0, x: 0 }];
    let ct = 0, cx = 0, dir = 1; // dir=1 towards Binh (30 - 7t), dir=-1 towards An (8t)
    for (let i = 0; i < 18; i++) {
      let dt;
      if (dir === 1) {
        const xb = 30 - 7 * ct;
        dt = (xb - cx) / (20 + 7);
      } else {
        const xa = 8 * ct;
        dt = (cx - xa) / (20 + 8);
      }
      ct += dt;
      cx += dir * 20 * dt;
      turns.push({ t: ct, x: cx });
      dir *= -1;
    }
    turns.push({ t: 2.0, x: 16.0 });

    function droneXAt(t) {
      if (t >= 1.999) return 16.0;
      for (let i = 0; i < turns.length - 1; i++) {
        if (t >= turns[i].t && t <= turns[i + 1].t) {
          const r = (t - turns[i].t) / Math.max(1e-9, turns[i + 1].t - turns[i].t);
          return turns[i].x + (turns[i + 1].x - turns[i].x) * r;
        }
      }
      return 16.0;
    }

    function render() {
      const t = parseInt(tIn.value, 10) / 100;
      const xA = 8 * t, xB = 30 - 7 * t, xD = droneXAt(t);
      el.querySelector('#vd-tl').textContent = `t = ${t.toFixed(2)} / 2.00 giờ`;
      el.querySelector('#vd-info').innerHTML = `
        <div>Xe An (8 km/h): x = ${xA.toFixed(2)} km | Xe Bình (7 km/h): x = ${xB.toFixed(2)} km</div>
        <div style="color:var(--primary);font-weight:800;font-size:14.5px;margin-top:3px;">Quãng đường Drone bay = 20 × ${t.toFixed(2)} = ${(20 * t).toFixed(2)} km</div>
      `;

      const ox = 42, W = 366;
      const sx = (x) => ox + (x / 30) * W;
      const syT = (tv) => 228 - (tv / 2.0) * 142;

      const zz = [];
      for (let i = 0; i < turns.length; i++) {
        if (turns[i].t <= t) zz.push(`${sx(turns[i].x).toFixed(1)},${syT(turns[i].t).toFixed(1)}`);
        else { zz.push(`${sx(xD).toFixed(1)},${syT(t).toFixed(1)}`); break; }
      }

      svg.innerHTML = `
        <!-- Top Road Track -->
        <line x1="${ox}" y1="42" x2="${ox + W}" y2="42" stroke="var(--border)" stroke-width="5" stroke-linecap="round" />
        <circle cx="${sx(xA).toFixed(1)}" cy="42" r="8" fill="#3b82f6" />
        <text x="${sx(xA).toFixed(1)}" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">An</text>

        <circle cx="${sx(xB).toFixed(1)}" cy="42" r="8" fill="#8b5cf6" />
        <text x="${sx(xB).toFixed(1)}" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#8b5cf6">Bình</text>

        <circle cx="${sx(xD).toFixed(1)}" cy="42" r="5.5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.8" />
        <text x="${sx(xD).toFixed(1)}" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">Drone</text>

        <!-- Bottom Space-Time Graph (x horizontal, t vertical) -->
        <line x1="${ox}" y1="228" x2="${ox + W}" y2="228" stroke="var(--muted)" stroke-width="1.4" />
        <line x1="${ox}" y1="84" x2="${ox}" y2="228" stroke="var(--muted)" stroke-width="1.4" />
        <text x="${ox - 8}" y="232" text-anchor="end" font-size="12" fill="var(--muted)">0h</text>
        <text x="${ox - 8}" y="90" text-anchor="end" font-size="12" fill="var(--muted)">2h</text>
        <text x="${ox + W / 2}" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Đồ thị Không – Thời gian: Hai xe gặp tại (x=16km, t=2h)</text>

        <line x1="${sx(0)}" y1="${syT(0)}" x2="${sx(16)}" y2="${syT(2)}" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,3" />
        <line x1="${sx(30)}" y1="${syT(0)}" x2="${sx(16)}" y2="${syT(2)}" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="4,3" />
        <polyline points="${zz.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.3" />
        <circle cx="${sx(xD).toFixed(1)}" cy="${syT(t).toFixed(1)}" r="5" fill="#f59e0b" />
      `;
    }

    tIn.oninput = () => { stop(); render(); };
    btn.onclick = () => {
      if (anim) { stop(); return; }
      const t0 = performance.now();
      btn.textContent = '⏸ Đang bay...';
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 2600);
        tIn.value = Math.round(p * 200);
        render();
        if (p < 1) anim = requestAnimationFrame(tick); else stop();
      };
      anim = requestAnimationFrame(tick);
    };
    render();
  };

  // --------------------------------------------------------------------------
  // L6-D5: MODULAR REMAINDERS & VIRTUAL +1 STUDENT (LCM(3,4,5) - 1 = 119)
  // --------------------------------------------------------------------------
  reg.g6_modlcm = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vm-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thử sĩ số <b id="vm-nl" class="readout-mono">N = 119</b></span>
          <div style="display:flex;gap:6px;">
            <button id="vm-ghost" class="btn btn-amber">✨ Bật/Tắt Học sinh ảo (+1)</button>
            <button id="vm-win" class="btn btn-primary">🎯 Đưa về N = 119</button>
          </div>
        </div>
        <input id="vm-n" type="range" min="100" max="150" value="119" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vm-info"></div>
      </div>
    `;
    let ghost = true;
    const svg = el.querySelector('#vm-svg'), nIn = el.querySelector('#vm-n');

    function render() {
      const N = parseInt(nIn.value, 10);
      const r3 = N % 3, r4 = N % 4, r5 = N % 5;
      const ok = (r3 === 2 && r4 === 3 && r5 === 4);
      el.querySelector('#vm-nl').textContent = `N = ${N} học sinh`;
      el.querySelector('#vm-info').innerHTML = `
        <div>Số dư hiện tại: ${N} mod 3 = <b>${r3}</b> | mod 4 = <b>${r4}</b> | mod 5 = <b>${r5}</b></div>
        <div style="color:${ok ? 'var(--primary)' : 'var(--muted)'};font-weight:800;margin-top:3px;">
          ${ok ? `✓ KHỚP TUYỆT ĐỐI! Khi mượn +1 em ảo → N+1 = ${N + 1} chia hết cho cả 3, 4, 5!` : `Chưa khớp (cần dư 2, 3, 4). Khi +1 thì ${N + 1} chưa là bội chung của 60.`}
        </div>
      `;

      const groups = [
        { k: 3, rem: r3, x0: 28, title: 'Xếp hàng 3' },
        { k: 4, rem: r4, x0: 158, title: 'Xếp hàng 4' },
        { k: 5, rem: r5, x0: 300, title: 'Xếp hàng 5' }
      ];
      let html = `<text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Quan sát Hàng Cuối Cùng khi xếp theo nhóm 3, 4 và 5</text>`;

      groups.forEach(g => {
        const fullRows = Math.floor(N / g.k);
        html += `<text x="${g.x0}" y="54" font-size="12" font-weight="800" fill="var(--fg)">${g.title} (${fullRows} hàng đủ)</text>`;
        // Draw 2 sample full rows + the crucial last incomplete row
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < g.k; col++) {
            const cx = g.x0 + 12 + col * 24, cy = 82 + row * 36;
            if (row < 2) {
              html += `<circle cx="${cx}" cy="${cy}" r="9" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" stroke-width="1.6" />`;
            } else {
              // Last row!
              if (col < g.rem) {
                html += `<circle cx="${cx}" cy="${cy}" r="9.5" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="2" />`;
              } else if (col === g.rem && ghost) {
                html += `<circle cx="${cx}" cy="${cy}" r="9.5" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,2" />`;
                html += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">+1</text>`;
              } else {
                html += `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="var(--rose)" stroke-width="1.6" stroke-dasharray="3,3" />`;
              }
            }
          }
        }
        const status = (g.rem === g.k - 1) ? 'Thiếu đúng 1 ✓' : (g.rem === 0 ? 'Đủ chẵn hàng' : `Thiếu ${g.k - g.rem}`);
        html += `<text x="${g.x0}" y="192" font-size="12" font-weight="700" fill="${g.rem === g.k - 1 ? '#10b981' : 'var(--muted)'}">Dư ${g.rem} (${status})</text>`;
      });

      html += `<text x="220" y="232" text-anchor="middle" font-size="12" fill="var(--amber)" font-weight="700">Viên vàng (+1) lấp kín đồng thời cả 3 hàng khi và chỉ khi N + 1 = 120 ⇒ N = 119!</text>`;
      svg.innerHTML = html;
    }

    nIn.oninput = render;
    el.querySelector('#vm-ghost').onclick = () => { ghost = !ghost; render(); };
    el.querySelector('#vm-win').onclick = () => { nIn.value = 119; ghost = true; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L7-D1: PIGEONHOLE PRINCIPLE (3 SOCK BINS ADVERSARIAL DRAW)
  // --------------------------------------------------------------------------
  reg.g7_pigeonhole = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vp-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="vp-adv" class="btn btn-amber">😈 Bốc xấu nhất (+1)</button>
            <button id="vp-max" class="btn btn-primary">⚡ Tới chiếc thứ 16 (Thắng!)</button>
            <button id="vp-rst" class="btn">↺ Làm lại</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="vp-info"></div>
      </div>
    `;
    let counts = [5, 5, 5]; // Start right at the dramatic 15-sock threshold!
    const caps = [10, 14, 18];
    const names = ['Tất Đỏ (có 10)', 'Tất Xanh (có 14)', 'Tất Đen (có 18)'];
    const cols = ['#ef4444', '#3b82f6', '#94a3b8'];
    const svg = el.querySelector('#vp-svg');

    function render() {
      const tot = counts[0] + counts[1] + counts[2];
      const won = counts.some(c => c >= 6);
      el.querySelector('#vp-info').innerHTML = `
        <div>Tổng đã rút: <b>${tot} chiếc</b> → [ Đỏ: ${counts[0]} | Xanh: ${counts[1]} | Đen: ${counts[2]} ]</div>
        <div style="color:${won ? 'var(--primary)' : 'var(--amber)'};font-weight:800;margin-top:3px;">
          ${won ? `★ CHẮC CHẮN ĐỦ 6 CHIẾC CÙNG MÀU (3 ĐÔI) Ở CHIẾC THỨ ${tot}!` : `Chưa màu nào chạm 6! Kẻ đối kháng vẫn cầm cự được tới 15 chiếc (5+5+5).`}
        </div>
      `;

      let html = `<text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Ngưỡng cần đạt: 6 chiếc cùng màu (Vạch đứt xanh)</text>`;
      for (let b = 0; b < 3; b++) {
        const bx = 42 + b * 130, by = 48, bw = 96, bh = 156;
        const winBin = counts[b] >= 6;
        html += `
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10"
            fill="var(--card)" stroke="${winBin ? '#10b981' : 'var(--border)'}" stroke-width="${winBin ? 2.8 : 1.8}" />
          <!-- Target line at 6 items -->
          <line x1="${bx - 6}" y1="${by + 26}" x2="${bx + bw + 6}" y2="${by + 26}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,3" />
          <text x="${bx + bw / 2}" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">${names[b]}</text>
        `;
        for (let i = 0; i < Math.min(counts[b], 6); i++) {
          const sy = by + bh - 22 - i * 23;
          html += `<rect x="${bx + 14}" y="${sy}" width="${bw - 28}" height="17" rx="5"
            fill="${cols[b]}" fill-opacity="${i === 5 ? '0.95' : '0.55'}" stroke="${i === 5 ? '#10b981' : cols[b]}" stroke-width="1.6" />`;
        }
      }
      svg.innerHTML = html;
    }

    el.querySelector('#vp-rst').onclick = () => { counts = [0, 0, 0]; render(); };
    el.querySelector('#vp-max').onclick = () => { counts = [6, 5, 5]; render(); };
    el.querySelector('#vp-adv').onclick = () => {
      if (counts.some(c => c >= 6)) { counts = [0, 0, 0]; }
      // Adversary picks the bin with smallest count (< cap) to delay reaching 6 as long as possible!
      let best = 0;
      for (let i = 1; i < 3; i++) if (counts[i] < counts[best]) best = i;
      counts[best]++;
      render();
    };
    render();
  };

  // --------------------------------------------------------------------------
  // L7-D3: ARCHIMEDES WEIGHTED AVERAGE LEVER (15% + 40% -> 25%)
  // --------------------------------------------------------------------------
  reg.g7_lever = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vl-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thể tích bình B (40%): <b id="vl-vb" class="readout-mono">200 ml</b></span>
          <button id="vl-bal" class="btn btn-primary">⚖ Cân bằng đúng 25% (200 ml)</button>
        </div>
        <input id="vl-in" type="range" min="50" max="450" step="10" value="200" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vl-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vl-svg'), vIn = el.querySelector('#vl-in');
    const VA = 300, CA = 15, CB = 40, TARGET = 25;

    function render() {
      const VB = parseInt(vIn.value, 10);
      const Cmix = (VA * CA + VB * CB) / (VA + VB);
      const bal = Math.abs(Cmix - TARGET) < 0.05;
      el.querySelector('#vl-vb').textContent = `${VB} ml`;
      el.querySelector('#vl-info').innerHTML = `
        <div>Mô-men Trái: 300 × (25−15) = <b>3000</b> | Mô-men Phải: ${VB} × (40−25) = <b>${VB * 15}</b></div>
        <div style="color:${bal ? 'var(--primary)' : 'var(--amber)'};font-weight:800;font-size:14.5px;margin-top:3px;">
          Nồng độ hỗn hợp hiện tại = ${Cmix.toFixed(2)}% ${bal ? '✓ (Thăng bằng tại 25%!)' : ''}
        </div>
      `;

      // Tilt angle proportional to torque imbalance around 25%
      const deg = Math.max(-14, Math.min(14, ((VB * 15 - 3000) / 3000) * 12));
      const px = 204, py = 152; // Fulcrum at 25% (between xA=104 for 15% and xB=354 for 40% -> 10px per 1%)

      svg.innerHTML = `
        <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đòn Bẩy Cân Bằng Nồng Độ: Điểm Tựa Đặt Tại 25%</text>
        <!-- Fulcrum Triangle at 25% -->
        <polygon points="${px},${py} ${px - 18},${py + 38} ${px + 18},${py + 38}" fill="${bal ? '#10b981' : '#f59e0b'}" />
        <text x="${px}" y="${py + 56}" text-anchor="middle" font-size="12" font-weight="800" fill="${bal ? '#10b981' : 'var(--fg)'}">Điểm tựa 25%</text>

        <!-- Tilting Beam rotated around (px, py) -->
        <g transform="rotate(${deg.toFixed(2)}, ${px}, ${py})">
          <line x1="84" y1="${py}" x2="374" y2="${py}" stroke="var(--fg)" stroke-width="5" stroke-linecap="round" />
          <!-- Arm lengths labels -->
          <text x="154" y="${py - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Tay đòn = 10</text>
          <text x="279" y="${py - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#8b5cf6">Tay đòn = 15</text>

          <!-- Beaker A at x=104 (15%) -->
          <rect x="74" y="${py - 64}" width="60" height="58" rx="7" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="2.2" />
          <text x="104" y="${py - 38}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">A: 15%</text>
          <text x="104" y="${py - 20}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">300 ml</text>

          <!-- Beaker B at x=354 (40%) -->
          <rect x="324" y="${py - 26 - Math.round(VB / 10)}" width="60" height="${20 + Math.round(VB / 10)}" rx="7"
            fill="rgba(139,92,246,0.28)" stroke="#8b5cf6" stroke-width="2.2" />
          <text x="354" y="${py + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="#8b5cf6">B (40%): ${VB} ml</text>
        </g>
      `;
    }

    vIn.oninput = render;
    el.querySelector('#vl-bal').onclick = () => { vIn.value = 200; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L8-D1: MODULAR CLOCK mod 10 FOR 2^k + 3^k + 7^k
  // --------------------------------------------------------------------------
  reg.g8_modpower = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vmp-svg" viewBox="0 0 440 254" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số mũ đang xét: <b id="vmp-kl" class="readout-mono">k = 2026</b></span>
          <button id="vmp-2026" class="btn btn-primary">⚡ Đặt k = 2026 (2026 mod 4 = 2)</button>
        </div>
        <input id="vmp-k" type="range" min="1" max="24" value="2" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vmp-info"></div>
      </div>
    `;
    let exact2026 = true;
    const svg = el.querySelector('#vmp-svg'), kIn = el.querySelector('#vmp-k');

    function modPow10(base, exp) {
      const r = ((exp - 1) % 4) + 1;
      return Math.pow(base, r) % 10;
    }

    function render() {
      const k = exact2026 ? 2026 : parseInt(kIn.value, 10);
      const d2 = modPow10(2, k), d3 = modPow10(3, k), d7 = modPow10(7, k);
      const sum = d2 + d3 + d7, last = sum % 10;
      const r4 = k % 4 === 0 ? 4 : (k % 4);

      el.querySelector('#vmp-kl').textContent = `k = ${k} (chu kỳ bậc ${r4})`;
      el.querySelector('#vmp-info').innerHTML = `
        <div>2<sup>${k}</sup> ≡ <b>${d2}</b> &nbsp;|&nbsp; 3<sup>${k}</sup> ≡ <b>${d3}</b> &nbsp;|&nbsp; 7<sup>${k}</sup> ≡ <b>${d7}</b> (mod 10)</div>
        <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">Tổng tận cùng: (${d2} + ${d3} + ${d7}) mod 10 = ${sum} mod 10 = ${last} ★</div>
      `;

      const cx = 140, cy = 130, R = 88;
      let html = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--card)" stroke="var(--border)" stroke-width="2" />`;
      for (let d = 0; d <= 9; d++) {
        const ang = -Math.PI / 2 + (d / 10) * Math.PI * 2;
        const px = cx + R * Math.cos(ang), py = cy + R * Math.sin(ang);
        const isLast = (d === last);
        html += `
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isLast ? 15 : 12}"
            fill="${isLast ? 'rgba(16,185,129,0.32)' : 'var(--card-alt)'}" stroke="${isLast ? '#10b981' : 'var(--border)'}" stroke-width="${isLast ? 2.8 : 1.4}" />
          <text x="${px.toFixed(1)}" y="${(py + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${d}</text>
        `;
      }
      // Cycle table on right side
      const rows = [
        { b: '2ᵏ', cyc: [2, 4, 8, 6], col: '#3b82f6' },
        { b: '3ᵏ', cyc: [3, 9, 7, 1], col: '#f59e0b' },
        { b: '7ᵏ', cyc: [7, 9, 3, 1], col: '#8b5cf6' }
      ];
      html += `<text x="336" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Bảng Chu Kỳ 4 Nhịp (mod 10)</text>`;
      rows.forEach((rw, ri) => {
        const y = 84 + ri * 46;
        html += `<text x="258" y="${y + 5}" font-size="13" font-weight="800" fill="${rw.col}">${rw.b}:</text>`;
        rw.cyc.forEach((v, ci) => {
          const active = (ci + 1 === r4);
          const x = 290 + ci * 34;
          html += `
            <rect x="${x}" y="${y - 14}" width="28" height="28" rx="6"
              fill="${active ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="${active ? '#10b981' : 'var(--border)'}" stroke-width="${active ? 2.4 : 1.2}" />
            <text x="${x + 14}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${v}</text>
          `;
        });
      });
      html += `<text x="348" y="222" text-anchor="middle" font-size="12" fill="#10b981" font-weight="700">Cột đang sáng: k chia 4 dư ${k % 4}</text>`;
      svg.innerHTML = html;
    }

    kIn.oninput = () => { exact2026 = false; render(); };
    el.querySelector('#vmp-2026').onclick = () => { exact2026 = true; kIn.value = 2; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L8-D3: MASS POINTS & CEVIAN AREA RATIOS IN TRIANGLE (TOTAL = 120)
  // --------------------------------------------------------------------------
  reg.g8_masspoints = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vms-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Tỉ số BD : DC = <b id="vms-r1">1 : 2</b></span>
          <input id="vms-p1" type="range" min="1" max="4" value="2" class="ctrl-slider" style="max-width:190px" />
        </div>
        <div class="ctrl-row">
          <span>Tỉ số AE : EC = <b id="vms-r2">3 : 1</b></span>
          <input id="vms-p2" type="range" min="1" max="4" value="3" class="ctrl-slider" style="max-width:190px" />
        </div>
        <div class="ctrl-row"><button id="vms-rst" class="btn btn-primary">↺ Đề gốc (BD:DC = 1:2, AE:EC = 3:1)</button></div>
        <div class="readout-box readout-mono" id="vms-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vms-svg'), p1 = el.querySelector('#vms-p1'), p2 = el.querySelector('#vms-p2');

    function render() {
      const kDC = parseInt(p1.value, 10); // BD:DC = 1 : kDC
      const kAE = parseInt(p2.value, 10); // AE:EC = kAE : 1
      el.querySelector('#vms-r1').textContent = `1 : ${kDC}`;
      el.querySelector('#vms-r2').textContent = `${kAE} : 1`;

      // Mass points: set mC = kAE -> mA = 1, mB = kAE * kDC
      const mC = kAE, mA = 1, mB = kAE * kDC, mD = mB + mC;
      const totMass = mA + mB + mC;
      // Barycentric coordinates of P are proportional to (mA, mB, mC)!
      // Sub-triangle areas opposite A, B, C are proportional to mA, mB, mC:
      // Wait: S(PBC) : S(PCA) : S(PAB) = mA : mB : mC! Let's verify for original (kDC=2, kAE=3):
      // mA=1, mB=6, mC=3 -> tot=10 -> S(PBC)=12, S(PCA)=72, S(PAB)=36! EXACT BARYCENTRIC DUALITY!
      const sPBC = (120 * mA) / totMass;
      const sPCA = (120 * mB) / totMass;
      const sPAB = (120 * mC) / totMass;

      el.querySelector('#vms-info').innerHTML = `
        <div>Quả nặng cân bằng: m<sub>A</sub> = <b>${mA}</b>, m<sub>B</sub> = <b>${mB}</b>, m<sub>C</sub> = <b>${mC}</b> ⇒ AP : PD = ${mD} : ${mA}</div>
        <div style="color:var(--primary);font-weight:800;font-size:14.5px;margin-top:3px;">
          S(ABP) = ${sPAB.toFixed(1)} cm² &nbsp;|&nbsp; S(ACP) = ${sPCA.toFixed(1)} &nbsp;|&nbsp; S(BCP) = ${sPBC.toFixed(1)}
        </div>
      `;

      const A = { x: 185, y: 30 }, B = { x: 56, y: 222 }, C = { x: 382, y: 222 };
      const lerp = (U, V, t) => ({ x: U.x + (V.x - U.x) * t, y: U.y + (V.y - U.y) * t });
      const D = lerp(B, C, 1 / (1 + kDC));
      const E = lerp(A, C, kAE / (kAE + 1));
      const P = {
        x: (mA * A.x + mB * B.x + mC * C.x) / totMass,
        y: (mA * A.y + mB * B.y + mC * C.y) / totMass
      };
      const cent = (U, V, W) => ({ x: (U.x + V.x + W.x) / 3, y: (U.y + V.y + W.y) / 3 });
      const cAB = cent(P, A, B), cAC = cent(P, A, C), cBC = cent(P, B, C);

      svg.innerHTML = `
        <!-- 3 Colored Sub-triangles -->
        <polygon points="${A.x},${A.y} ${B.x},${B.y} ${P.x.toFixed(1)},${P.y.toFixed(1)}" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="2.2" />
        <polygon points="${A.x},${A.y} ${C.x},${C.y} ${P.x.toFixed(1)},${P.y.toFixed(1)}" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8" />
        <polygon points="${B.x},${B.y} ${C.x},${C.y} ${P.x.toFixed(1)},${P.y.toFixed(1)}" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8" />

        <!-- Cevians AD & BE -->
        <line x1="${A.x}" y1="${A.y}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="var(--fg)" stroke-width="1.6" stroke-dasharray="4,3" />
        <line x1="${B.x}" y1="${B.y}" x2="${E.x.toFixed(1)}" y2="${E.y.toFixed(1)}" stroke="var(--fg)" stroke-width="1.6" stroke-dasharray="4,3" />

        <!-- Area Labels -->
        <text x="${cAB.x.toFixed(1)}" y="${cAB.y.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${sPAB.toFixed(1)}</text>
        <text x="${cAC.x.toFixed(1)}" y="${cAC.y.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">${sPCA.toFixed(1)}</text>
        <text x="${cBC.x.toFixed(1)}" y="${(cBC.y + 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">${sPBC.toFixed(1)}</text>

        <!-- Mass Weights at Vertices -->
        <circle cx="${A.x}" cy="${A.y}" r="13" fill="#8b5cf6" /><text x="${A.x}" y="${A.y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">m=${mA}</text>
        <text x="${A.x + 22}" y="${A.y + 4}" font-size="13" font-weight="800" fill="var(--fg)">A</text>

        <circle cx="${B.x}" cy="${B.y}" r="14" fill="#8b5cf6" /><text x="${B.x}" y="${B.y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">m=${mB}</text>
        <text x="${B.x - 22}" y="${B.y + 5}" font-size="13" font-weight="800" fill="var(--fg)">B</text>

        <circle cx="${C.x}" cy="${C.y}" r="14" fill="#8b5cf6" /><text x="${C.x}" y="${C.y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">m=${mC}</text>
        <text x="${C.x + 20}" y="${C.y + 5}" font-size="13" font-weight="800" fill="var(--fg)">C</text>

        <circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="4.5" fill="#f59e0b" />
        <text x="${D.x.toFixed(1)}" y="${D.y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">D</text>
        <circle cx="${E.x.toFixed(1)}" cy="${E.y.toFixed(1)}" r="4.5" fill="#f59e0b" />
        <text x="${E.x + 12}" y="${E.y}" font-size="12" font-weight="700" fill="var(--fg)">E</text>
        <circle cx="${P.x.toFixed(1)}" cy="${P.y.toFixed(1)}" r="5.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />
        <text x="${P.x - 12}" y="${P.y - 8}" font-size="12" font-weight="900" fill="var(--fg)">P</text>
      `;
    }

    p1.oninput = render; p2.oninput = render;
    el.querySelector('#vms-rst').onclick = () => { p1.value = 2; p2.value = 3; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L8-D4: 2D GEOMETRIC PROBABILITY (MEETING IN 60x60 SQUARE)
  // --------------------------------------------------------------------------
  reg.g8_geomprob = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vgp-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thời gian chờ: <b id="vgp-wl" class="readout-mono">w = 15 phút</b></span>
          <div style="display:flex;gap:6px;">
            <button id="vgp-mc" class="btn btn-primary">🎲 Bắn 600 điểm hẹn</button>
            <button id="vgp-rst" class="btn">↺ w = 15p</button>
          </div>
        </div>
        <input id="vgp-w" type="range" min="0" max="60" step="5" value="15" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vgp-info"></div>
      </div>
    `;
    let dots = [];
    const svg = el.querySelector('#vgp-svg'), wIn = el.querySelector('#vgp-w');

    function gcdLoc(a, b) { return b === 0 ? a : gcdLoc(b, a % b); }

    function render() {
      const w = parseInt(wIn.value, 10);
      const missSide = 60 - w;
      const meetArea = 3600 - missSide * missSide;
      const g = gcdLoc(meetArea, 3600);
      const fracStr = meetArea === 0 ? '0' : (meetArea === 3600 ? '1' : `${meetArea / g}/${3600 / g}`);

      let hits = 0;
      dots.forEach(d => { if (Math.abs(d.x - d.y) <= w) hits++; });

      el.querySelector('#vgp-wl').textContent = `w = ${w} phút`;
      el.querySelector('#vgp-info').innerHTML = `
        <div>Diện tích gặp nhau: 60² − (60−${w})² = 3600 − ${missSide * missSide} = <b>${meetArea}</b> / 3600</div>
        <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">
          Xác suất chính xác = ${fracStr} (${((meetArea / 3600) * 100).toFixed(2)}%)
          ${dots.length ? `<span style="color:var(--amber)">| Monte Carlo: ${hits}/${dots.length} (${((hits/dots.length)*100).toFixed(1)}%)</span>` : ''}
        </div>
      `;

      const ox = 122, oy = 224, S = 192;
      const sx = (v) => ox + (v / 60) * S, sy = (v) => oy - (v / 60) * S;

      // Hexagon polygon for |x - y| <= w inside [0,60]^2
      const poly = [
        [0, 0], [w, 0], [60, 60 - w], [60, 60], [60 - w, 60], [0, w]
      ].map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ');

      let dHtml = dots.map(d => {
        const ok = Math.abs(d.x - d.y) <= w;
        return `<circle cx="${sx(d.x).toFixed(1)}" cy="${sy(d.y).toFixed(1)}" r="2.2" fill="${ok ? '#10b981' : '#ef4444'}" fill-opacity="0.85" />`;
      }).join('');

      let gridHtml = '';
      [15, 30, 45, 60].forEach(v => {
        gridHtml += `
          <line x1="${sx(v)}" y1="${sy(0)}" x2="${sx(v)}" y2="${sy(60)}" stroke="var(--border)" stroke-dasharray="3,3" />
          <line x1="${sx(0)}" y1="${sy(v)}" x2="${sx(60)}" y2="${sy(v)}" stroke="var(--border)" stroke-dasharray="3,3" />
          <text x="${sx(v)}" y="${oy + 16}" text-anchor="middle" font-size="12" fill="var(--muted)">${v}</text>
          <text x="${ox - 8}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--muted)">${v}</text>
        `;
      });

      svg.innerHTML = `
        <rect x="${ox}" y="${oy - S}" width="${S}" height="${S}" fill="rgba(239,68,68,0.10)" stroke="var(--fg)" stroke-width="2" />
        <polygon points="${poly}" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="2.2" />
        ${gridHtml}
        ${dHtml}
        <text x="${ox + S / 2}" y="${oy + 30}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">Phút An đến (0..60)</text>
      `;
    }

    wIn.oninput = render;
    el.querySelector('#vgp-rst').onclick = () => { wIn.value = 15; dots = []; render(); };
    el.querySelector('#vgp-mc').onclick = () => {
      dots = Array.from({ length: 600 }, () => ({ x: Math.random() * 60, y: Math.random() * 60 }));
      render();
    };
    render();
  };

  // --------------------------------------------------------------------------
  // L8-D6: NIM SUBTRACTION GAME (1..4 STONES, INVARIANT mod 5)
  // --------------------------------------------------------------------------
  reg.g8_nim = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vn-svg" viewBox="0 0 440 238" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Lượt của bạn (Bốc 1..4 viên):</span>
          <div style="display:flex;gap:6px;">
            <button data-take="1" class="btn btn-primary">Bốc 1 ★</button>
            <button data-take="2" class="btn">Bốc 2</button>
            <button data-take="3" class="btn">Bốc 3</button>
            <button data-take="4" class="btn">Bốc 4</button>
            <button id="vn-rst" class="btn btn-amber">↺ Ván mới (21 viên)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="vn-log"></div>
      </div>
    `;
    // 21 has the exact same remainder (21 ≡ 2026 ≡ 1 mod 5) so student can play full game!
    let stones = 21, logMsg = 'Bàn cờ rút gọn 21 viên (cùng chia 5 dư 1 như 2026). Bạn đi trước: hãy thử đẩy AI vào mốc đỏ chia hết cho 5!';
    let locked = false, timer = null;
    const svg = el.querySelector('#vn-svg');
    window.VIZ_CLEANUP = () => { if (timer) clearTimeout(timer); };

    function render() {
      el.querySelector('#vn-log').innerHTML = `
        <div>Số sỏi còn lại trên bàn: <b style="font-size:16px;color:${stones % 5 === 0 ? 'var(--rose)' : 'var(--primary)'}">${stones} viên</b> (mod 5 = ${stones % 5})</div>
        <div style="color:var(--muted);margin-top:4px;">${logMsg}</div>
      `;

      let html = `<text x="220" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)"> Các mốc ĐỎ (0, 5, 10, 15, 20) là Tử Huyệt (L-Position): Ai bị đẩy vào đó sẽ thua!</text>`;
      for (let i = 0; i <= 21; i++) {
        const col = i % 11, row = Math.floor(i / 11);
        const x = 22 + col * 37.5, y = 52 + row * 72;
        const isL = (i % 5 === 0);
        const active = (i <= stones && i > 0);
        const isCur = (i === stones);

        html += `
          <rect x="${x}" y="${y}" width="32" height="44" rx="7"
            fill="${isCur ? 'rgba(245,158,11,0.34)' : (active ? (isL ? 'rgba(239,68,68,0.22)' : 'rgba(16,185,129,0.20)') : 'var(--card)')}"
            stroke="${isCur ? '#f59e0b' : (isL ? '#ef4444' : 'var(--border)')}" stroke-width="${isCur ? 2.8 : (isL ? 2 : 1.2)}" />
          <text x="${x + 16}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="800" fill="${active || i === 0 ? 'var(--fg)' : 'var(--muted)'}">${i}</text>
          <text x="${x + 16}" y="${y + 36}" text-anchor="middle" font-size="12" font-weight="800" fill="${isL ? '#ef4444' : '#10b981'}">${isL ? 'L' : 'W'}</text>
        `;
      }
      svg.innerHTML = html;
    }

    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-take]');
      if (!b || locked || stones <= 0) return;
      const k = parseInt(b.getAttribute('data-take'), 10);
      if (k > stones) return;
      stones -= k;
      if (stones === 0) {
        logMsg = '🏆 TUYỆT VỜI! Bạn đã bốc viên cuối cùng và CHIẾN THẮNG AI!';
        render(); return;
      }
      locked = true;
      logMsg = `Bạn vừa bốc ${k} viên (còn ${stones}). AI đang suy nghĩ...`;
      render();
      timer = setTimeout(() => {
        const aiTake = (stones % 5 !== 0) ? (stones % 5) : 1;
        stones -= aiTake;
        locked = false;
        logMsg = stones === 0
          ? `🤖 AI bốc ${aiTake} viên cuối cùng và THẮNG! (Mẹo: ở nước đầu tiên hãy bốc 1 viên để chiếm mốc 20!)`
          : `🤖 AI bốc ${aiTake} viên → còn ${stones} viên. Đến lượt bạn!`;
        render();
      }, 480);
    });

    el.querySelector('#vn-rst').onclick = () => {
      if (timer) clearTimeout(timer);
      locked = false; stones = 21;
      logMsg = 'Ván mới (21 viên)! Nước đầu tiên bạn nên bốc mấy viên để ép AI vào mốc 20?';
      render();
    };
    render();
  };

  // --------------------------------------------------------------------------
  // L9-D1: VIETA & NEWTON POWER SUMS (x^2 - 4x + 1 = 0 -> S_n = 4S_{n-1} - S_{n-2})
  // --------------------------------------------------------------------------
  reg.g9_vieta = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vvt-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Chọn bậc lũy thừa: <b id="vvt-nl" class="readout-mono">n = 4</b></span>
          <button id="vvt-4" class="btn btn-primary">🎯 Đưa về bậc n = 4 (S₄ = 194)</button>
        </div>
        <input id="vvt-n" type="range" min="1" max="6" value="4" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vvt-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vvt-svg'), nIn = el.querySelector('#vvt-n');
    const S = [2, 4, 14, 52, 194, 724, 2702];
    const x1 = 2 + Math.sqrt(3), x2 = 2 - Math.sqrt(3);

    function render() {
      const n = parseInt(nIn.value, 10);
      const p1 = Math.pow(x1, n), p2 = Math.pow(x2, n);
      el.querySelector('#vvt-nl').textContent = `n = ${n}`;
      el.querySelector('#vvt-info').innerHTML = `
        <div>x₁<sup>${n}</sup> = (2+√3)<sup>${n}</sup> ≈ <b>${p1.toFixed(5)}</b> &nbsp;|&nbsp; x₂<sup>${n}</sup> = (2−√3)<sup>${n}</sup> ≈ <b>${p2.toFixed(5)}</b></div>
        <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">
          Tổng nguyên tuyệt đối S<sub>${n}</sub> = ${n >= 2 ? `4·S<sub>${n-1}</sub> − S<sub>${n-2}</sub> = 4(${S[n-1]}) − ${S[n-2]} = ` : ''}${S[n]} ★
        </div>
      `;

      // Left: Parabola y = x^2 - 4x + 1 on [-0.3, 4.3]
      const ox = 28, oy = 148, pw = 170, scX = pw / 4.6, scY = 22;
      const sx = (x) => ox + (x + 0.3) * scX, sy = (y) => oy - y * scY;
      const curve = [];
      for (let vx = -0.2; vx <= 4.2; vx += 0.1) curve.push(`${sx(vx).toFixed(1)},${sy(vx*vx - 4*vx + 1).toFixed(1)}`);

      let bars = '';
      for (let k = 1; k <= 5; k++) {
        const y = 44 + (k - 1) * 38;
        const hi = (k === n);
        bars += `
          <rect x="230" y="${y}" width="190" height="30" rx="7"
            fill="${hi ? 'rgba(16,185,129,0.25)' : 'var(--card)'}" stroke="${hi ? '#10b981' : 'var(--border)'}" stroke-width="${hi ? 2.4 : 1.2}" />
          <text x="242" y="${y + 20}" font-size="12.5" font-weight="800" fill="var(--fg)">S${k} = x₁${k} + x₂${k}</text>
          <text x="408" y="${y + 20}" text-anchor="end" font-size="13" font-weight="900" fill="${hi ? '#10b981' : 'var(--muted)'}">${S[k]}</text>
        `;
      }

      svg.innerHTML = `
        <line x1="${ox}" y1="${oy}" x2="${ox + pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
        <polyline points="${curve.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2.6" />
        <circle cx="${sx(x2).toFixed(1)}" cy="${oy}" r="5" fill="#f59e0b" />
        <text x="${sx(x2).toFixed(1)}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">x₂≈0.27</text>
        <circle cx="${sx(x1).toFixed(1)}" cy="${oy}" r="5" fill="#10b981" />
        <text x="${sx(x1).toFixed(1)}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">x₁≈3.73</text>
        <text x="${ox + pw / 2}" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Parabol y = x² − 4x + 1</text>

        <line x1="214" y1="20" x2="214" y2="235" stroke="var(--border)" />
        <text x="325" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Dãy Newton Sₙ = 4Sₙ₋₁ − Sₙ₋₂</text>
        ${bars}
      `;
    }

    nIn.oninput = render;
    el.querySelector('#vvt-4').onclick = () => { nIn.value = 4; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L9-D2: THREE KISSING CIRCLES TANGENT TO GROUND (1/√r = 1/√R1 + 1/√R2)
  // --------------------------------------------------------------------------
  reg.g9_circles = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vc-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>R₁ = <b id="vc-r1l">9</b> cm <input id="vc-r1" type="range" min="3" max="12" value="9" class="ctrl-slider" style="max-width:120px" /></span>
          <span>R₂ = <b id="vc-r2l">4</b> cm <input id="vc-r2" type="range" min="2" max="10" value="4" class="ctrl-slider" style="max-width:120px" /></span>
          <button id="vc-rst" class="btn btn-primary">↺ R₁=9, R₂=4</button>
        </div>
        <div class="readout-box readout-mono" id="vc-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vc-svg'), r1In = el.querySelector('#vc-r1'), r2In = el.querySelector('#vc-r2');

    function render() {
      const R1 = parseInt(r1In.value, 10), R2 = parseInt(r2In.value, 10);
      el.querySelector('#vc-r1l').textContent = R1;
      el.querySelector('#vc-r2l').textContent = R2;

      const invSqrtR = 1 / Math.sqrt(R1) + 1 / Math.sqrt(R2);
      const r = 1 / (invSqrtR * invSqrtR);
      const d1r = 2 * Math.sqrt(R1 * r), d2r = 2 * Math.sqrt(R2 * r), d12 = 2 * Math.sqrt(R1 * R2);

      el.querySelector('#vc-info').innerHTML = `
        <div>Tiếp tuyến ngang: 2√(R₁r) + 2√(R₂r) = ${d1r.toFixed(2)} + ${d2r.toFixed(2)} = <b>${d12.toFixed(2)} cm</b> = 2√(R₁R₂)</div>
        <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">
          1/√r = 1/√${R1} + 1/√${R2} ⇒ Bán kính viên bi r = ${r.toFixed(4)} cm ${(R1===9&&R2===4)?'(= 36/25) ★':''}
        </div>
      `;

      const totW = R1 + d12 + R2, maxH = Math.max(R1, R2) * 2;
      const sc = Math.min(390 / totW, 198 / maxH);
      const groundY = 224;
      const x1 = (440 - totW * sc) / 2 + R1 * sc;
      const xr = x1 + d1r * sc;
      const x2 = x1 + d12 * sc;

      svg.innerHTML = `
        <!-- Ground Line d -->
        <line x1="16" y1="${groundY}" x2="424" y2="${groundY}" stroke="var(--fg)" stroke-width="2.5" />

        <!-- Right Trapezoid between centers O1 and O2 -->
        <polygon points="${x1.toFixed(1)},${groundY} ${x1.toFixed(1)},${(groundY - R1*sc).toFixed(1)} ${x2.toFixed(1)},${(groundY - R2*sc).toFixed(1)} ${x2.toFixed(1)},${groundY}"
          fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3" />

        <!-- Circle 1 (R1) -->
        <circle cx="${x1.toFixed(1)}" cy="${(groundY - R1*sc).toFixed(1)}" r="${(R1*sc).toFixed(1)}"
          fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2.4" />
        <circle cx="${x1.toFixed(1)}" cy="${(groundY - R1*sc).toFixed(1)}" r="3.5" fill="#3b82f6" />
        <text x="${x1.toFixed(1)}" y="${(groundY - R1*sc - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">R₁=${R1}</text>

        <!-- Circle 2 (R2) -->
        <circle cx="${x2.toFixed(1)}" cy="${(groundY - R2*sc).toFixed(1)}" r="${(R2*sc).toFixed(1)}"
          fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="2.4" />
        <circle cx="${x2.toFixed(1)}" cy="${(groundY - R2*sc).toFixed(1)}" r="3.5" fill="#8b5cf6" />
        <text x="${x2.toFixed(1)}" y="${(groundY - R2*sc - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">R₂=${R2}</text>

        <!-- Kissing Small Circle (r) -->
        <circle cx="${xr.toFixed(1)}" cy="${(groundY - r*sc).toFixed(1)}" r="${Math.max(3, r*sc).toFixed(1)}"
          fill="rgba(16,185,129,0.45)" stroke="#10b981" stroke-width="2.4" />
        <text x="${xr.toFixed(1)}" y="${groundY + 18}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">r=${r.toFixed(2)}</text>
      `;
    }

    r1In.oninput = render; r2In.oninput = render;
    el.querySelector('#vc-rst').onclick = () => { r1In.value = 9; r2In.value = 4; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L9-D3: FIBONACCI BINARY STRINGS WITHOUT "11"
  // --------------------------------------------------------------------------
  reg.g9_fibbinary = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vfb-svg" viewBox="0 0 440 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Độ dài mã khóa: <b id="vfb-nl" class="readout-mono">n = 10</b></span>
          <button id="vfb-10" class="btn btn-primary">🎯 Độ dài n = 10 (F₁₀ = 144)</button>
        </div>
        <input id="vfb-n" type="range" min="1" max="10" value="10" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vfb-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vfb-svg'), nIn = el.querySelector('#vfb-n');
    const F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]; // F[0]=1, F[1]=2..F[10]=144

    function nCrLoc(n, r) {
      if (r < 0 || r > n) return 0;
      r = Math.min(r, n - r);
      let v = 1; for (let i = 1; i <= r; i++) v = (v * (n - r + i)) / i;
      return Math.round(v);
    }

    function genSampleStrings(n) {
      const res = [];
      const dfs = (s) => {
        if (res.length >= 12) return;
        if (s.length === n) { res.push(s); return; }
        dfs(s + '0');
        if (!s.endsWith('1')) dfs(s + '1');
      };
      dfs('');
      return res;
    }

    function render() {
      const n = parseInt(nIn.value, 10);
      const end0 = F[n - 1], end01 = n >= 2 ? F[n - 2] : 1;
      const binTerms = [];
      for (let k = 0; 2 * k <= n + 1; k++) {
        if (k <= n + 1 - k) binTerms.push(`C(${n + 1 - k},${k})=${nCrLoc(n + 1 - k, k)}`);
      }
      const samples = genSampleStrings(n);

      el.querySelector('#vfb-nl').textContent = `n = ${n} bit`;
      el.querySelector('#vfb-info').innerHTML = `
        <div style="color:var(--primary);font-weight:800;font-size:15px;">
          F(${n}) = ${n >= 2 ? `Đuôi "0" (${end0}) + Đuôi "01" (${end01}) = ` : ''}${F[n]} mã hợp lệ (trên tổng 2<sup>${n}</sup> = ${1 << n})
        </div>
        <div style="color:var(--muted);margin-top:3px;font-size:12px;">Tổng khe trống: ${binTerms.join(' + ')} = <b>${F[n]}</b></div>
      `;

      let bars = '';
      for (let i = 1; i <= 10; i++) {
        const bx = 24 + (i - 1) * 40, bh = Math.max(10, (F[i] / 144) * 142), by = 186 - bh;
        const hi = (i === n);
        bars += `
          <rect x="${bx}" y="${by.toFixed(1)}" width="30" height="${bh.toFixed(1)}" rx="5"
            fill="${hi ? 'rgba(16,185,129,0.40)' : 'rgba(59,130,246,0.20)'}"
            stroke="${hi ? '#10b981' : '#3b82f6'}" stroke-width="${hi ? 2.5 : 1.3}" />
          <text x="${bx + 15}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="${hi ? '#10b981' : 'var(--fg)'}">${F[i]}</text>
          <text x="${bx + 15}" y="203" text-anchor="middle" font-size="12" fill="var(--muted)">n=${i}</text>
        `;
      }

      svg.innerHTML = `
        <text x="220" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Tăng trưởng Fibonacci F(n) = F(n−1) + F(n−2)</text>
        ${bars}
        <text x="220" y="232" text-anchor="middle" font-size="12" font-family="monospace" fill="#f59e0b">
          Mẫu hợp lệ (n=${n}): ${samples.slice(0, n <= 5 ? 8 : 4).join(', ')}${F[n] > (n <= 5 ? 8 : 4) ? ', ...' : ''}
        </text>
      `;
    }

    nIn.oninput = render;
    el.querySelector('#vfb-10').onclick = () => { nIn.value = 10; render(); };
    render();
  };

  // --------------------------------------------------------------------------
  // L9-D5: EXPONENTIAL DIOPHANTINE 2^x + 57 = y^2 (MOD 3 FILTER & SQUARE SQUEEZE)
  // --------------------------------------------------------------------------
  reg.g9_expdioph = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="ved-svg" viewBox="0 0 440 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Kiểm tra số mũ: <b id="ved-xl" class="readout-mono">x = 6</b></span>
          <button id="ved-6" class="btn btn-primary">★ Đưa về nghiệm duy nhất x = 6, y = 11</button>
        </div>
        <input id="ved-x" type="range" min="0" max="10" value="6" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="ved-info"></div>
      </div>
    `;
    const svg = el.querySelector('#ved-svg'), xIn = el.querySelector('#ved-x');

    function render() {
      const x = parseInt(xIn.value, 10);
      const val = (1 << x) + 57;
      const mod3 = val % 3;
      const sq = Math.floor(Math.sqrt(val));
      const isSquare = (sq * sq === val);

      let reason = '';
      if (x % 2 === 1) {
        reason = `<span style="color:var(--rose)">✗ LOẠI NGAY (mod 3): x lẻ ⇒ 2<sup>${x}</sup> + 57 = ${val} ≡ <b>2 (mod 3)</b> — không thể là số chính phương!</span>`;
      } else if (isSquare) {
        reason = `<span style="color:var(--primary);font-weight:800;">★ NGHIỆM DUY NHẤT: 2⁶ + 57 = 64 + 57 = 121 = 11² ⇒ (x, y) = (6, 11), x + y = 17!</span>`;
      } else if (x >= 10) {
        const half = 1 << (x / 2);
        reason = `<span style="color:var(--amber)">✗ BỊ KẸP CHẶT: (${half})² = ${half*half} &lt; ${val} &lt; ${half+1}² = ${(half+1)*(half+1)} (vô nghiệm với mọi x ≥ 10!)</span>`;
      } else {
        reason = `<span style="color:var(--amber)">✗ x chẵn nhưng ${sq}² (${sq*sq}) &lt; ${val} &lt; ${sq+1}² (${(sq+1)*(sq+1)}) — không phải bình phương.</span>`;
      }

      el.querySelector('#ved-xl').textContent = `x = ${x}`;
      el.querySelector('#ved-info').innerHTML = `
        <div>Giá trị V(x) = 2<sup>${x}</sup> + 57 = ${1 << x} + 57 = <b>${val}</b> (chia 3 dư ${mod3})</div>
        <div style="margin-top:4px;">${reason}</div>
      `;

      let cells = '';
      for (let i = 0; i <= 10; i++) {
        const v = (1 << i) + 57;
        const odd = (i % 2 === 1);
        const hit = (i === 6);
        const sel = (i === x);
        const cx = 14 + i * 38, cy = 48;

        cells += `
          <rect x="${cx}" y="${cy}" width="34" height="58" rx="6"
            fill="${hit ? 'rgba(16,185,129,0.34)' : (odd ? 'rgba(239,68,68,0.16)' : 'var(--card)')}"
            stroke="${sel ? '#f59e0b' : (hit ? '#10b981' : (odd ? '#ef4444' : 'var(--border)'))}"
            stroke-width="${sel ? 2.8 : 1.5}" />
          <text x="${cx + 17}" y="${cy + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">x=${i}</text>
          <text x="${cx + 17}" y="${cy + 36}" text-anchor="middle" font-size="12" font-weight="700" fill="${hit ? '#10b981' : (odd ? '#ef4444' : 'var(--muted)')}">${hit ? '11²★' : (odd ? 'dư 2' : '≠□')}</text>
          <text x="${cx + 17}" y="${cy + 51}" text-anchor="middle" font-size="12" fill="var(--muted)">${i <= 7 ? v : '..'}</text>
        `;
      }

      svg.innerHTML = `
        <text x="220" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Sàng Đồng Dư mod 3 &amp; Kẹp Bình Phương Cho x = 0..10</text>
        ${cells}
        <!-- Geometric difference of squares 11^2 - 8^2 = 57 at bottom -->
        <rect x="42" y="128" width="356" height="104" rx="10" fill="var(--card)" stroke="var(--border)" />
        <text x="220" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#10b981">Tại x = 6 (k = 3): y² − (2³)² = 57 ⇔ (y − 8)(y + 8) = 3 × 19</text>
        <text x="220" y="178" text-anchor="middle" font-size="12.5" fill="var(--fg)">• Mọi x lẻ bị loại ngay lập tức vì 2ˣ + 57 ≡ 2 (mod 3)</text>
        <text x="220" y="200" text-anchor="middle" font-size="12.5" fill="var(--fg)">• Mọi x = 2k ≥ 10 bị kẹp chặt giữa (2ᵏ)² và (2ᵏ + 1)² vì 2·2ᵏ + 1 ≥ 65 &gt; 57!</text>
      `;
    }

    xIn.oninput = render;
    el.querySelector('#ved-6').onclick = () => { xIn.value = 6; render(); };
    render();
  };

})();
