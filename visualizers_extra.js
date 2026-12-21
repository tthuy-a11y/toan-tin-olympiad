/* ==========================================================================
   14 ADDITIONAL INTERACTIVE GRAPHICAL ENGINES — STEP-BY-STEP EDITION
   Supports Stage 0 (Initial Problem Setup) -> Stage 1..4 (Progressive Proof)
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
          <span>Số phân số ghép nối: <b id="vt-nl" class="readout-mono">N = 1</b></span>
          <div style="display:flex;gap:5px;">
            <button id="vt-p1" class="btn btn-amber">+1 Phân số</button>
            <button id="vt-99" class="btn btn-primary">⚡ Tới N = 99 (Đáp án)</button>
          </div>
        </div>
        <input id="vt-n" type="range" min="1" max="99" value="1" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vt-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vt-svg'), nIn = el.querySelector('#vt-n');
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

    function render() {
      const N = parseInt(nIn.value, 10);
      el.querySelector('#vt-nl').textContent = `N = ${N} số hạng`;

      if (stage === 0) {
        el.querySelector('#vt-info').innerHTML = `<div><b>Hình ban đầu:</b> Số hạng đầu tiên <code>1/(1×2) = 1 − 1/2</code> chiếm đúng nửa bên phải <code>[1/2, 1]</code> của thanh đơn vị <code>[0, 1]</code>.</div>`;
      } else {
        el.querySelector('#vt-info').innerHTML = `
          <div style="color:var(--primary);font-weight:800;font-size:15px;">S(${N}) = 1 − 1/${N + 1} = ${N}/${N + 1} ≈ ${(N / (N + 1)).toFixed(4)} ${N===99?'★':''}</div>
          <div style="color:var(--muted);margin-top:4px;">Triệt tiêu dây chuyền: (1 − <s style="color:var(--rose)">1/2</s>)${N>=2?` + (<s style="color:var(--rose)">1/2</s> − ${N>2?'<s style="color:var(--rose)">1/3</s>':'1/3'})`:''}${N>3?` + ··· + (<s style="color:var(--rose)">1/${N}</s> − 1/${N + 1})`:(N===3?` + (<s style="color:var(--rose)">1/3</s> − 1/4)`:'')}</div>
        `;
      }

      const ox = 28, oy = 76, W = 384, H = 44;
      const sx = (v) => ox + v * W;
      let html = `
        <text x="220" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Thước đơn vị [0, 1]: Mảnh thứ k nối tiếp từ 1/(k+1) đến 1/k</text>
        <rect x="${ox}" y="${oy}" width="${W}" height="${H}" rx="6" fill="var(--card)" stroke="var(--border)" stroke-width="1.8" />
        <rect x="${ox}" y="${oy}" width="${(W / (N + 1)).toFixed(1)}" height="${H}" fill="rgba(239,68,68,0.22)" />
      `;
      const drawMax = Math.min(N, 18);
      for (let k = 1; k <= drawMax; k++) {
        const left = 1 / (k + 1), right = 1 / k;
        const x = sx(left), w = Math.max(1, (right - left) * W);
        html += `<rect x="${x.toFixed(1)}" y="${oy}" width="${w.toFixed(1)}" height="${H}"
          fill="${colors[(k - 1) % colors.length]}" fill-opacity="0.36" stroke="${colors[(k - 1) % colors.length]}" stroke-width="1.5" />`;
        if (w > 28) html += `<text x="${(x + w / 2).toFixed(1)}" y="${oy + 26}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">1/${k * (k + 1)}</text>`;
      }
      if (N > 18) {
        const x19 = sx(1 / (N + 1)), wRest = sx(1 / 19) - x19;
        html += `<rect x="${x19.toFixed(1)}" y="${oy}" width="${Math.max(1, wRest).toFixed(1)}" height="${H}" fill="rgba(16,185,129,0.35)" stroke="#10b981" />`;
      }
      html += `
        <text x="${ox}" y="${oy + 64}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">0</text>
        <text x="${sx(1 / (N + 1)).toFixed(1)}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">1/${N + 1}</text>
        <text x="${sx(1)}" y="${oy + 64}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">1</text>
        <line x1="${sx(1 / (N + 1)).toFixed(1)}" y1="175" x2="${sx(1)}" y2="175" stroke="#10b981" stroke-width="3" />
        <text x="220" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#10b981">
          Tổng độ dài đã ghép = 1 − 1/${N + 1} = ${N}/${N + 1}
        </text>
        <text x="220" y="224" text-anchor="middle" font-size="12" fill="var(--muted)">Phần đỏ còn trống bên trái dài đúng 1/${N + 1}</text>
      `;
      svg.innerHTML = html;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      const mapN = [1, 2, 4, 15, 99];
      nIn.value = mapN[st] || 1;
      render();
    };

    nIn.oninput = () => { stage = Math.max(stage, 1); render(); };
    el.querySelector('#vt-p1').onclick = () => { stage = Math.max(stage, 1); const v = parseInt(nIn.value, 10); nIn.value = Math.min(99, v + 1); render(); };
    el.querySelector('#vt-99').onclick = () => { stage = 4; nIn.value = 99; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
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
          <input id="vv-a" type="range" min="15" max="34" value="25" class="ctrl-slider" style="max-width:210px" />
        </div>
        <div class="ctrl-row">
          <span>CLB Python |B| = <b id="vv-bl">22</b></span>
          <input id="vv-b" type="range" min="15" max="34" value="22" class="ctrl-slider" style="max-width:210px" />
        </div>
        <div class="readout-box readout-mono" id="vv-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vv-svg'), aIn = el.querySelector('#vv-a'), bIn = el.querySelector('#vv-b');
    const TOTAL = 40, OUT = 5, UNION = TOTAL - OUT;

    function render() {
      const A = parseInt(aIn.value, 10), B = parseInt(bIn.value, 10);
      el.querySelector('#vv-al').textContent = A;
      el.querySelector('#vv-bl').textContent = B;
      const both = Math.max(0, A + B - UNION);
      const onlyA = A - both, onlyB = B - both;

      const info = el.querySelector('#vv-info');
      if (stage === 0) {
        info.innerHTML = `<div><b>Hình đề bài ban đầu:</b> Tổng 40 bạn (Toán = ${A}, Python = ${B}, Ngoài = ${OUT}). Phần giao nhau ở giữa bằng bao nhiêu?</div>`;
      } else if (stage === 1) {
        info.innerHTML = `<div><b>Bước 1 (Tách 5 bạn Cờ vua ra ngoài):</b> Vùng hợp hai vòng tròn |A ∪ B| chỉ còn <b>40 − 5 = 35 bạn</b>.</div>`;
      } else if (stage === 2) {
        info.innerHTML = `<div><b>Bước 2 (Phát hiện đếm thừa):</b> Tổng hai vòng ${A} + ${B} = <b>${A + B}</b> lớn hơn 35 là do phần giao bị cộng 2 lần!</div>`;
      } else {
        info.innerHTML = `
          <div style="color:var(--primary);font-weight:800;font-size:14.5px;">✓ Giao |A ∩ B| = ${A} + ${B} − 35 = ${both} học sinh học cả hai!</div>
          <div style="color:var(--muted);margin-top:2px;">Kiểm tra tổng 4 miền rời nhau: ${onlyA} + ${both} + ${onlyB} + ${OUT} = 40 bạn ✓</div>
        `;
      }

      const sep = stage === 0 ? 112 : Math.max(42, 115 - both * 3.2);
      const cx1 = 220 - sep / 2, cx2 = 220 + sep / 2, cy = 104, r = 66;
      const barX = 45, barW = 350, sc = barW / UNION;

      svg.innerHTML = `
        <rect x="14" y="10" width="412" height="180" rx="10" fill="none" stroke="var(--border)" stroke-dasharray="4,3" />
        <text x="348" y="28" font-size="12" font-weight="700" fill="${stage===1?'#f59e0b':'var(--muted)'}">Ngoài (Cờ vua): ${OUT}</text>

        <circle cx="${cx1.toFixed(1)}" cy="${cy}" r="${r}" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2.4" />
        <circle cx="${cx2.toFixed(1)}" cy="${cy}" r="${r}" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="2.4" />

        <text x="${(cx1 - 32).toFixed(1)}" y="${cy - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">${stage>=3?'Chỉ Toán':'Toán'}</text>
        <text x="${(cx1 - 32).toFixed(1)}" y="${cy + 12}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--fg)">${stage>=3 ? onlyA : A}</text>

        <text x="220" y="${cy - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">Cả hai</text>
        <text x="220" y="${cy + 13}" text-anchor="middle" font-size="17" font-weight="900" fill="#10b981">${stage>=3 ? both : '?'}</text>

        <text x="${(cx2 + 32).toFixed(1)}" y="${cy - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">${stage>=3?'Chỉ Python':'Python'}</text>
        <text x="${(cx2 + 32).toFixed(1)}" y="${cy + 12}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--fg)">${stage>=3 ? onlyB : B}</text>

        ${stage >= 2 ? `
          <rect x="${barX}" y="206" width="${(A * sc).toFixed(1)}" height="12" rx="4" fill="#3b82f6" fill-opacity="0.7" />
          <rect x="${(barX + barW - B * sc).toFixed(1)}" y="220" width="${(B * sc).toFixed(1)}" height="12" rx="4" fill="#f59e0b" fill-opacity="0.75" />
          <rect x="${(barX + barW - B * sc).toFixed(1)}" y="204" width="${Math.max(0, both * sc).toFixed(1)}" height="30" rx="4" fill="none" stroke="#10b981" stroke-width="2.2" />
        ` : `<text x="220" y="224" text-anchor="middle" font-size="12" fill="var(--muted)">Hộp tổng số lớp = 40 học sinh</text>`}
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; aIn.value = 25; bIn.value = 22; render();
    };
    aIn.oninput = () => { stage = 4; render(); };
    bIn.oninput = () => { stage = 4; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L6-D4: DRONE ZIG-ZAG BETWEEN TWO CYCLISTS (SLOW & CLEAR)
  // --------------------------------------------------------------------------
  reg.g6_drone = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vd-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thời gian: <b id="vd-tl" class="readout-mono">t = 0.00 / 2.00 giờ</b></span>
          <button id="vd-play" class="btn btn-primary">▶ Chạy chậm (5 giây)</button>
        </div>
        <input id="vd-t" type="range" min="0" max="200" value="0" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vd-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vd-svg'), tIn = el.querySelector('#vd-t'), btn = el.querySelector('#vd-play');
    let anim = null;
    const stop = () => { if (anim) { cancelAnimationFrame(anim); anim = null; } btn.textContent = '▶ Chạy chậm (5 giây)'; };
    window.VIZ_CLEANUP = stop;

    const turns = [{ t: 0, x: 0 }];
    let ct = 0, cx = 0, dir = 1;
    for (let i = 0; i < 18; i++) {
      let dt = dir === 1 ? ((30 - 7 * ct) - cx) / 27 : (cx - 8 * ct) / 28;
      ct += dt; cx += dir * 20 * dt;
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

    function animateToT(targetVal, dur = 1800) {
      stop();
      const sV = parseFloat(tIn.value), t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        tIn.value = Math.round(sV + (targetVal - sV) * p);
        render();
        if (p < 1) anim = requestAnimationFrame(tick); else stop();
      };
      anim = requestAnimationFrame(tick);
    }

    function render() {
      const t = parseInt(tIn.value, 10) / 100;
      const xA = 8 * t, xB = 30 - 7 * t, xD = droneXAt(t);
      el.querySelector('#vd-tl').textContent = `t = ${t.toFixed(2)} / 2.00 giờ`;
      el.querySelector('#vd-info').innerHTML = t === 0
        ? `<div><b>Vị trí xuất phát (t = 0):</b> An ở vạch 0 km (8 km/h), Bình ở vạch 30 km (7 km/h) cách nhau 30 km. Drone (20 km/h) bắt đầu cất cánh từ xe An!</div>`
        : `<div>Khoảng cách hai xe còn: <b>${Math.max(0, xB - xA).toFixed(2)} km</b> (Vận tốc khép lại = 8 + 7 = 15 km/h)</div>
           <div style="color:var(--primary);font-weight:800;font-size:14.5px;margin-top:3px;">Quãng đường Drone đã bay = 20 × ${t.toFixed(2)}h = ${(20 * t).toFixed(2)} km ${t>=1.99?'★':''}</div>`;

      const ox = 42, W = 366;
      const sx = (x) => ox + (x / 30) * W, syT = (tv) => 232 - (tv / 2.0) * 124;
      let dDir = 1;
      for (let i = 0; i < turns.length - 1; i++) {
        if (t >= turns[i].t && t <= turns[i + 1].t) { dDir = turns[i + 1].x >= turns[i].x ? 1 : -1; break; }
      }

      const zz = [];
      for (let i = 0; i < turns.length; i++) {
        if (turns[i].t <= t) zz.push(`${sx(turns[i].x).toFixed(1)},${syT(turns[i].t).toFixed(1)}`);
        else { zz.push(`${sx(xD).toFixed(1)},${syT(t).toFixed(1)}`); break; }
      }
      const S = window.SVG_SPRITES;
      const mov = t > 0.005 && t < 1.995;

      const closeGap = Math.abs(sx(xB) - sx(xA)) < 98;
      const lblAx = closeGap ? Math.max(48, sx(xA) - 48) : Math.max(42, sx(xA) - 8);
      const lblBx = closeGap ? Math.min(392, sx(xB) + 48) : Math.min(398, sx(xB) + 8);

      svg.innerHTML = `
        ${S.clouds([[118, 22, 0.56], [336, 20, 0.52]])}
        ${S.asphaltRoad(ox - 12, 65, ox + W + 12, 17)}
        ${S.bicycle(sx(xA), 58, { scale: 0.86, dir: 1, color: '#3b82f6', moving: mov })}
        <text x="${lblAx.toFixed(1)}" y="87" text-anchor="middle" font-size="11.4" font-weight="800" fill="#3b82f6">An (${xA.toFixed(1)} km)</text>

        ${S.bicycle(sx(xB), 58, { scale: 0.86, dir: -1, color: '#8b5cf6', moving: mov })}
        <text x="${lblBx.toFixed(1)}" y="87" text-anchor="middle" font-size="11.4" font-weight="800" fill="#8b5cf6">Bình (${xB.toFixed(1)} km)</text>

        ${S.drone(sx(xD), 24, { scale: 0.84, dir: dDir, moving: t < 1.995 })}
        <text x="${sx(xD).toFixed(1)}" y="11" text-anchor="middle" font-size="11" font-weight="800" fill="#f59e0b">Drone 20 km/h</text>

        <line x1="${ox}" y1="232" x2="${ox + W}" y2="232" stroke="var(--muted)" stroke-width="1.4" />
        <line x1="${ox}" y1="106" x2="${ox}" y2="232" stroke="var(--muted)" stroke-width="1.4" />
        <text x="${ox - 8}" y="235" text-anchor="end" font-size="11.5" fill="var(--muted)">0h</text>
        <text x="${ox - 8}" y="112" text-anchor="end" font-size="11.5" fill="var(--muted)">2h</text>
        <text x="${ox + W / 2}" y="249" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--muted)">Đồ thị Không – Thời gian x(t)</text>

        <line x1="${sx(0)}" y1="${syT(0)}" x2="${sx(16)}" y2="${syT(2)}" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="4,3" />
        <line x1="${sx(30)}" y1="${syT(0)}" x2="${sx(16)}" y2="${syT(2)}" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="4,3" />
        ${zz.length > 1 ? `<polyline points="${zz.join(' ')}" fill="none" stroke="#10b981" stroke-width="2.4" />` : ''}
        <circle cx="${sx(xD).toFixed(1)}" cy="${syT(t).toFixed(1)}" r="4.8" fill="#f59e0b" stroke="#fff" stroke-width="1.2" />
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stop();
      if (st === 0) { tIn.value = 0; render(); }
      else if (st === 1) { animateToT(111, 1400); } // First encounter at t = 10/9 = 1.11h
      else if (st === 2) { animateToT(159, 1200); } // Return encounter at An
      else if (st === 3) { animateToT(188, 1200); }
      else { animateToT(200, 1200); }
    };

    tIn.oninput = () => { stop(); render(); };
    btn.onclick = () => {
      if (anim) { stop(); return; }
      tIn.value = 0;
      const t0 = performance.now();
      btn.textContent = '⏸ Tạm dừng';
      // Calm 5.2-second flight!
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 5200);
        tIn.value = Math.round(p * 200);
        render();
        if (p < 1) anim = requestAnimationFrame(tick); else stop();
      };
      anim = requestAnimationFrame(tick);
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L6-D5: MODULAR REMAINDERS & VIRTUAL +1 STUDENT
  // --------------------------------------------------------------------------
  reg.g6_modlcm = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vm-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Đang thử sĩ số: <b id="vm-nl" class="readout-mono">N = 104</b></span>
          <div style="display:flex;gap:6px;">
            <button id="vm-ghost" class="btn btn-amber">✨ Bật/Tắt Học sinh ảo (+1)</button>
            <button id="vm-win" class="btn btn-primary">🎯 Đưa về N = 119</button>
          </div>
        </div>
        <input id="vm-n" type="range" min="100" max="150" value="104" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vm-info"></div>
      </div>
    `;
    let ghost = false;
    const svg = el.querySelector('#vm-svg'), nIn = el.querySelector('#vm-n');

    function render() {
      const N = parseInt(nIn.value, 10);
      const r3 = N % 3, r4 = N % 4, r5 = N % 5;
      const ok = (r3 === 2 && r4 === 3 && r5 === 4);
      el.querySelector('#vm-nl').textContent = `N = ${N} học sinh`;
      el.querySelector('#vm-info').innerHTML = `
        <div>Số dư của ${N}: chia 3 dư <b>${r3}</b> | chia 4 dư <b>${r4}</b> | chia 5 dư <b>${r5}</b></div>
        <div style="color:${ok ? 'var(--primary)' : 'var(--muted)'};font-weight:800;margin-top:3px;">
          ${ok ? `✓ KHỚP ĐÁP ÁN! ${N} thiếu đúng 1 ở cả 3 hàng (${N} + 1 = 120 chia hết cho 3, 4, 5)!` : `Chưa thỏa đề bài (cần dư lần lượt là 2, 3 và 4).`}
        </div>
      `;

      const groups = [
        { k: 3, rem: r3, x0: 26, title: 'Hàng 3' },
        { k: 4, rem: r4, x0: 152, title: 'Hàng 4' },
        { k: 5, rem: r5, x0: 294, title: 'Hàng 5' }
      ];
      const S = window.SVG_SPRITES;
      let html = `<text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Hàng Cuối Cùng khi xếp theo nhóm 3, 4 và 5 (với N = ${N})</text>`;

      groups.forEach(g => {
        const fullRows = Math.floor(N / g.k);
        html += `<text x="${g.x0}" y="49" font-size="11.4" font-weight="800" fill="var(--fg)">${g.title} (${fullRows} hàng đủ)</text>`;
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < g.k; col++) {
            const cx = g.x0 + 11 + col * 24, cy = 88 + row * 40;
            if (row < 2) {
              html += S.person(cx, cy, { role: 'student', scale: 0.72, color: '#3b82f6' });
            } else {
              if (col < g.rem) {
                html += S.person(cx, cy, { role: 'sprinter', scale: 0.74, color: '#10b981' });
              } else if (col === g.rem && ghost) {
                html += `<g opacity="0.92">
                  <circle cx="${cx}" cy="${cy - 14}" r="12" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,2" />
                  ${S.person(cx, cy, { role: 'adult', scale: 0.72, color: '#f59e0b' })}
                  <text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fbbf24">+1 ảo</text>
                </g>`;
              } else {
                html += `<ellipse cx="${cx}" cy="${cy - 1}" rx="7.5" ry="2.6" fill="none" stroke="var(--rose)" stroke-width="1.5" stroke-dasharray="2.5,2" />
                         <circle cx="${cx}" cy="${cy - 15}" r="7.5" fill="none" stroke="var(--rose)" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="2.5,2.5" />
                         <text x="${cx}" y="${cy - 12}" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--rose)">?</text>`;
              }
            }
          }
        }
        const status = (g.rem === g.k - 1) ? 'Thiếu đúng 1 ✓' : (g.rem === 0 ? 'Không dư' : `Thiếu ${g.k - g.rem}`);
        html += `<text x="${g.x0}" y="198" font-size="12" font-weight="700" fill="${g.rem === g.k - 1 ? '#10b981' : 'var(--muted)'}">Dư ${g.rem} (${status})</text>`;
      });
      if (ghost) {
        html += `<text x="220" y="232" text-anchor="middle" font-size="12" fill="var(--amber)" font-weight="700">Khi mượn +1 học sinh ảo: N + 1 phải là BCNN(3,4,5) = 60 → 120!</text>`;
      }
      svg.innerHTML = html;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st === 0) { nIn.value = 104; ghost = false; }
      else if (st === 1) { nIn.value = 104; ghost = true; }
      else if (st === 2) { nIn.value = 114; ghost = true; }
      else { nIn.value = 119; ghost = true; }
      render();
    };

    nIn.oninput = render;
    el.querySelector('#vm-ghost').onclick = () => { ghost = !ghost; render(); };
    el.querySelector('#vm-win').onclick = () => { nIn.value = 119; ghost = true; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L7-D1: PIGEONHOLE PRINCIPLE (START AT 0 SOCKS!)
  // --------------------------------------------------------------------------
  reg.g7_pigeonhole = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vp-svg" viewBox="0 0 440 248" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="vp-adv" class="btn btn-amber">😈 Bốc xấu nhất (+1 chiếc)</button>
            <button id="vp-15" class="btn">Ngưỡng 15 chiếc</button>
            <button id="vp-max" class="btn btn-primary">⚡ Chiếc thứ 16 (Thắng!)</button>
            <button id="vp-rst" class="btn">↺ Làm trống (0)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="vp-info"></div>
      </div>
    `;
    let counts = [0, 0, 0];
    const names = ['Tất Đỏ (có 10)', 'Tất Xanh (có 14)', 'Tất Đen (có 18)'];
    const cols = ['#ef4444', '#3b82f6', '#94a3b8'];
    const svg = el.querySelector('#vp-svg');

    function render() {
      const tot = counts[0] + counts[1] + counts[2];
      const won = counts.some(c => c >= 6);
      el.querySelector('#vp-info').innerHTML = tot === 0
        ? `<div><b>Hình ban đầu:</b> 3 ngăn phân loại đang trống (0 chiếc). Cần rút bao nhiêu chiếc từ tủ tối để chắc chắn có 1 cột chạm vạch đứt xanh (6 chiếc)?</div>`
        : `<div>Đã rút: <b>${tot} chiếc</b> → [ Đỏ: ${counts[0]} | Xanh: ${counts[1]} | Đen: ${counts[2]} ]</div>
           <div style="color:${won ? 'var(--primary)' : 'var(--amber)'};font-weight:800;margin-top:3px;">
             ${won ? `★ ĐẠT ĐÁP ÁN TẠI CHIẾC THỨ ${tot}: Chắc chắn có 6 chiếc cùng màu (3 đôi)!` : `Vẫn chưa cột nào chạm 6! Kẻ đối kháng luôn chia đều sang cột thấp nhất.`}
           </div>`;

      const S = window.SVG_SPRITES;
      let html = `<text x="220" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Mục tiêu: Đạt 6 chiếc tất cùng 1 ngăn (3 đôi cùng màu)</text>`;
      for (let b = 0; b < 3; b++) {
        const bx = 42 + b * 130, by = 46, bw = 96, bh = 158;
        const winBin = counts[b] >= 6;
        html += `
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10"
            fill="var(--card)" stroke="${winBin ? '#10b981' : 'var(--border-bright)'}" stroke-width="${winBin ? 2.8 : 1.8}" />
          <rect x="${bx + 28}" y="${by + 5}" width="40" height="5" rx="2.5" fill="var(--border-bright)" />
          <line x1="${bx - 6}" y1="${by + 24}" x2="${bx + bw + 6}" y2="${by + 24}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,3" />
          <text x="${bx + bw / 2}" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">${names[b]}</text>
        `;
        for (let i = 0; i < Math.min(counts[b], 6); i++) {
          const colSlot = i % 2, rowSlot = Math.floor(i / 2);
          const sxPos = bx + 26 + colSlot * 38;
          const syPos = by + bh - 26 - rowSlot * 46;
          html += S.sock(sxPos, syPos, cols[b], 1.15);
          if (i === 5) {
            html += `<circle cx="${bx + bw - 13}" cy="${by + 15}" r="7" fill="#10b981" /><text x="${bx + bw - 13}" y="${by + 19}" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">★</text>`;
          }
        }
      }
      svg.innerHTML = html;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (st === 0) counts = [0, 0, 0];
      else if (st === 1) counts = [1, 1, 1];
      else if (st === 2) counts = [3, 3, 3];
      else if (st === 3) counts = [5, 5, 5];
      else counts = [6, 5, 5];
      render();
    };

    el.querySelector('#vp-rst').onclick = () => { counts = [0, 0, 0]; render(); };
    el.querySelector('#vp-15').onclick = () => { counts = [5, 5, 5]; render(); };
    el.querySelector('#vp-max').onclick = () => { counts = [6, 5, 5]; render(); };
    el.querySelector('#vp-adv').onclick = () => {
      if (counts.some(c => c >= 6)) counts = [0, 0, 0];
      let best = 0;
      for (let i = 1; i < 3; i++) if (counts[i] < counts[best]) best = i;
      counts[best]++;
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L7-D3: ARCHIMEDES WEIGHTED AVERAGE LEVER (START UNBALANCED!)
  // --------------------------------------------------------------------------
  reg.g7_lever = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vl-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thể tích bình B (40%): <b id="vl-vb" class="readout-mono">50 ml</b></span>
          <button id="vl-bal" class="btn btn-primary">⚖ Rót tới điểm cân bằng (200 ml)</button>
        </div>
        <input id="vl-in" type="range" min="50" max="450" step="10" value="50" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vl-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vl-svg'), vIn = el.querySelector('#vl-in');
    const VA = 300, CA = 15, CB = 40, TARGET = 25;

    function render() {
      const VB = parseInt(vIn.value, 10);
      const Cmix = (VA * CA + VB * CB) / (VA + VB);
      const bal = Math.abs(Cmix - TARGET) < 0.05;
      el.querySelector('#vl-vb').textContent = stage === 0 ? '? ml (Đang thử 50 ml)' : `${VB} ml`;

      if (stage === 0) {
        el.querySelector('#vl-info').innerHTML = `<div><b>Hình đề bài:</b> Có sẵn <b>300 ml dung dịch A (15%)</b>. Cần rót bao nhiêu ml dung dịch B (40%) để thanh đòn bẩy cân bằng đúng ở điểm tựa <b>25%</b>?</div>`;
      } else {
        el.querySelector('#vl-info').innerHTML = `
          <div>Mô-men Trái: 300 × (25−15) = <b>3000</b> | Mô-men Phải: ${VB} × (40−25) = <b>${VB * 15}</b></div>
          <div style="color:${bal ? 'var(--primary)' : 'var(--amber)'};font-weight:800;font-size:14.5px;margin-top:3px;">
            Nồng độ hiện tại = ${Cmix.toFixed(2)}% ${bal ? '✓ (Thăng bằng tại V<sub>B</sub> = 200 ml!)' : '(Chưa cân bằng)'}
          </div>
        `;
      }

      const deg = Math.max(-14, Math.min(14, ((VB * 15 - 3000) / 3000) * 12));
      const px = 204, py = 160;
      const S = window.SVG_SPRITES;

      svg.innerHTML = `
        <text x="220" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--fg)">Đòn Bẩy Nồng Độ: Điểm Tựa Đặt Tại Mục Tiêu 25%</text>
        <polygon points="${px},${py} ${px - 18},${py + 38} ${px + 18},${py + 38}" fill="${bal ? '#10b981' : '#f59e0b'}" stroke="#ffffff" stroke-width="1.2" />
        <text x="${px}" y="${py + 56}" text-anchor="middle" font-size="12" font-weight="800" fill="${bal ? '#10b981' : 'var(--fg)'}">Điểm tựa 25%</text>

        <g transform="rotate(${deg.toFixed(2)}, ${px}, ${py})">
          <line x1="68" y1="${py}" x2="386" y2="${py}" stroke="var(--fg)" stroke-width="5" stroke-linecap="round" />
          ${stage >= 1 ? `
            <text x="154" y="${py + 18}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3b82f6">Tay đòn = 10</text>
            <text x="279" y="${py + 18}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8b5cf6">Tay đòn = 15</text>
          ` : ''}

          ${S.beaker(74, py - 74, 58, 70, 0.68, { color: '#3b82f6', fillOpacity: 0.40 })}
          <text x="103" y="${py - 82}" text-anchor="middle" font-size="11.8" font-weight="900" fill="#3b82f6">A (15%): 300 ml</text>

          ${S.beaker(324, py - 74, 58, 70, Math.min(0.92, VB / 460), { color: '#8b5cf6', fillOpacity: 0.46 })}
          <text x="353" y="${py - 82}" text-anchor="middle" font-size="11.8" font-weight="900" fill="#8b5cf6">B (40%): ${stage===0 ? '? ml' : VB + ' ml'}</text>
        </g>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) vIn.value = 60;
      else if (st === 1) vIn.value = 60;
      else if (st === 2) vIn.value = 130;
      else if (st === 3) vIn.value = 300;
      else vIn.value = 200;
      render();
    };

    vIn.oninput = () => { stage = Math.max(stage, 2); render(); };
    el.querySelector('#vl-bal').onclick = () => { stage = 4; vIn.value = 200; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L8-D1: MODULAR CLOCK mod 10 FOR 2^k + 3^k + 7^k
  // --------------------------------------------------------------------------
  reg.g8_modpower = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vmp-svg" viewBox="0 0 440 254" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Số mũ đang thử: <b id="vmp-kl" class="readout-mono">k = 1</b></span>
          <div style="display:flex;gap:5px;">
            <button id="vmp-p1" class="btn btn-amber">+1 Bậc mũ</button>
            <button id="vmp-2026" class="btn btn-primary">⚡ Áp dụng k = 2026</button>
          </div>
        </div>
        <input id="vmp-k" type="range" min="1" max="16" value="1" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vmp-info"></div>
      </div>
    `;
    let exact2026 = false, stage = 0;
    const svg = el.querySelector('#vmp-svg'), kIn = el.querySelector('#vmp-k');
    const modPow10 = (base, exp) => Math.pow(base, ((exp - 1) % 4) + 1) % 10;

    function render() {
      const k = exact2026 ? 2026 : parseInt(kIn.value, 10);
      const d2 = modPow10(2, k), d3 = modPow10(3, k), d7 = modPow10(7, k);
      const sum = d2 + d3 + d7, last = sum % 10;
      const r4 = k % 4 === 0 ? 4 : (k % 4);

      el.querySelector('#vmp-kl').textContent = `k = ${k} (k chia 4 dư ${k % 4})`;
      el.querySelector('#vmp-info').innerHTML = stage === 0
        ? `<div><b>Khởi động từ mũ nhỏ (k = 1):</b> 2¹ + 3¹ + 7¹ = 12 (tận cùng là 2). Hãy bấm <b>"+1 Bậc mũ"</b> hoặc <b>"▶ Bước tiếp theo"</b> để phát hiện chu kỳ 4 nhịp!</div>`
        : `<div>2<sup>${k}</sup> ≡ <b>${d2}</b> &nbsp;|&nbsp; 3<sup>${k}</sup> ≡ <b>${d3}</b> &nbsp;|&nbsp; 7<sup>${k}</sup> ≡ <b>${d7}</b> (mod 10)</div>
           <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">Chữ số tận cùng: (${d2} + ${d3} + ${d7}) mod 10 = ${sum} mod 10 = ${last} ${exact2026?'★':''}</div>`;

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
          const revealed = stage >= 2 || (ci + 1 <= k);
          const active = (ci + 1 === r4);
          const x = 290 + ci * 34;
          html += `
            <rect x="${x}" y="${y - 14}" width="28" height="28" rx="6"
              fill="${active ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="${active ? '#10b981' : 'var(--border)'}" stroke-width="${active ? 2.4 : 1.2}" />
            <text x="${x + 14}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">${revealed ? v : '·'}</text>
          `;
        });
      });
      html += `<text x="348" y="222" text-anchor="middle" font-size="12" fill="#10b981" font-weight="700">Đang ở nhịp thứ ${r4} trong chu kỳ 4</text>`;
      svg.innerHTML = html;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) { exact2026 = false; kIn.value = 1; }
      else if (st === 1) { exact2026 = false; kIn.value = 2; }
      else if (st === 2) { exact2026 = false; kIn.value = 4; }
      else if (st === 3) { exact2026 = false; kIn.value = 6; } // 6 ≡ 2 mod 4!
      else { exact2026 = true; kIn.value = 2; }
      render();
    };

    kIn.oninput = () => { exact2026 = false; stage = Math.max(stage, 2); render(); };
    el.querySelector('#vmp-p1').onclick = () => { exact2026 = false; stage = Math.max(stage, 1); const v = parseInt(kIn.value, 10); kIn.value = v < 16 ? v + 1 : 1; render(); };
    el.querySelector('#vmp-2026').onclick = () => { exact2026 = true; stage = 4; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L8-D3: MASS POINTS & CEVIAN AREA RATIOS (PROGRESSIVE CONSTRUCTION!)
  // --------------------------------------------------------------------------
  reg.g8_masspoints = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vms-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>BD : DC = <b id="vms-r1">1 : 2</b> <input id="vms-p1" type="range" min="1" max="4" value="2" class="ctrl-slider" style="max-width:110px" /></span>
          <span>AE : EC = <b id="vms-r2">3 : 1</b> <input id="vms-p2" type="range" min="1" max="4" value="3" class="ctrl-slider" style="max-width:110px" /></span>
          <button id="vms-rst" class="btn">↺ Đề gốc</button>
        </div>
        <div class="readout-box readout-mono" id="vms-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vms-svg'), p1 = el.querySelector('#vms-p1'), p2 = el.querySelector('#vms-p2');

    function render() {
      const kDC = parseInt(p1.value, 10), kAE = parseInt(p2.value, 10);
      el.querySelector('#vms-r1').textContent = `1 : ${kDC}`;
      el.querySelector('#vms-r2').textContent = `${kAE} : 1`;

      const mC = kAE, mA = 1, mB = kAE * kDC, mD = mB + mC;
      const totMass = mA + mB + mC;
      const sPBC = (120 * mA) / totMass, sPCA = (120 * mB) / totMass, sPAB = (120 * mC) / totMass;

      const info = el.querySelector('#vms-info');
      if (stage === 0) info.innerHTML = `<div><b>Hình vẽ đề bài ban đầu:</b> Tam giác <code>ABC</code> diện tích <b>120 cm²</b>, <code>BD:DC = 1:${kDC}</code>, <code>AE:EC = ${kAE}:1</code>, hai đường cắt nhau tại <code>P</code>. Tìm <b>S(ABP) = ?</b></div>`;
      else if (stage === 1) info.innerHTML = `<div style="color:var(--violet);font-weight:700;"><b>Bước 1:</b> Đặt quả nặng <code>m_C = ${mC}</code> → Cân bằng đòn bẩy BC tại D suy ra <code>m_B = ${mB}</code> (tổng dồn về D là <code>m_D = ${mD}</code>).</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 2:</b> Cân bằng cạnh AC tại E suy ra <code>m_A = ${mA}</code> → Trên thanh AD có tỉ số <b>AP : PD = m_D : m_A = ${mD} : ${mA}</b>!</div>`;
      else if (stage === 3) info.innerHTML = `<div style="color:var(--blue);font-weight:700;"><b>Bước 3:</b> S(ABD) = 1/${1+kDC} × 120 = ${(120/(1+kDC)).toFixed(1)} cm² ⇒ S(ABP) = ${mD}/${mD+mA} × S(ABD) = <b>${sPAB.toFixed(1)} cm²</b>!</div>`;
      else info.innerHTML = `<div style="color:var(--primary);font-weight:800;">✓ Đáp án hoàn chỉnh: S(ABP) = ${sPAB.toFixed(1)} cm² | S(ACP) = ${sPCA.toFixed(1)} cm² | S(BCP) = ${sPBC.toFixed(1)} cm²</div>`;

      const A = { x: 185, y: 30 }, B = { x: 56, y: 222 }, C = { x: 382, y: 222 };
      const lerp = (U, V, t) => ({ x: U.x + (V.x - U.x) * t, y: U.y + (V.y - U.y) * t });
      const D = lerp(B, C, 1 / (1 + kDC)), E = lerp(A, C, kAE / (kAE + 1));
      const P = { x: (mA * A.x + mB * B.x + mC * C.x) / totMass, y: (mA * A.y + mB * B.y + mC * C.y) / totMass };
      const cent = (U, V, W) => ({ x: (U.x + V.x + W.x) / 3, y: (U.y + V.y + W.y) / 3 });
      const cAB = cent(P, A, B), cAC = cent(P, A, C), cBC = cent(P, B, C);

      svg.innerHTML = `
        <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="rgba(59,130,246,0.06)" stroke="var(--fg)" stroke-width="2" />
        <polygon points="${A.x},${A.y} ${B.x},${B.y} ${P.x.toFixed(1)},${P.y.toFixed(1)}" fill="rgba(16,185,129,${stage>=3?'0.34':'0.16'})" stroke="#10b981" stroke-width="2.2" />
        ${stage >= 4 ? `
          <polygon points="${A.x},${A.y} ${C.x},${C.y} ${P.x.toFixed(1)},${P.y.toFixed(1)}" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.6" />
          <polygon points="${B.x},${B.y} ${C.x},${C.y} ${P.x.toFixed(1)},${P.y.toFixed(1)}" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.6" />
        ` : ''}

        <line x1="${A.x}" y1="${A.y}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="var(--fg)" stroke-width="1.8" stroke-dasharray="${stage>=2?'':'4,3'}" />
        <line x1="${B.x}" y1="${B.y}" x2="${E.x.toFixed(1)}" y2="${E.y.toFixed(1)}" stroke="var(--fg)" stroke-width="1.8" stroke-dasharray="4,3" />

        <text x="${cAB.x.toFixed(1)}" y="${cAB.y.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="900" fill="#10b981">${stage>=3 ? sPAB.toFixed(1) : '?'}</text>
        ${stage >= 4 ? `
          <text x="${cAC.x.toFixed(1)}" y="${cAC.y.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#3b82f6">${sPCA.toFixed(1)}</text>
          <text x="${cBC.x.toFixed(1)}" y="${(cBC.y+5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">${sPBC.toFixed(1)}</text>
        ` : ''}

        ${stage >= 2 ? `<circle cx="${A.x}" cy="${A.y}" r="13" fill="#8b5cf6" /><text x="${A.x}" y="${A.y+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">m=${mA}</text>` : `<circle cx="${A.x}" cy="${A.y}" r="5" fill="var(--fg)" />`}
        <text x="${A.x + 20}" y="${A.y + 4}" font-size="13" font-weight="800" fill="var(--fg)">A</text>

        ${stage >= 1 ? `<circle cx="${B.x}" cy="${B.y}" r="14" fill="#8b5cf6" /><text x="${B.x}" y="${B.y+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">m=${mB}</text>` : `<circle cx="${B.x}" cy="${B.y}" r="5" fill="var(--fg)" />`}
        <text x="${B.x - 22}" y="${B.y + 5}" font-size="13" font-weight="800" fill="var(--fg)">B</text>

        ${stage >= 1 ? `<circle cx="${C.x}" cy="${C.y}" r="14" fill="#8b5cf6" /><text x="${C.x}" y="${C.y+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">m=${mC}</text>` : `<circle cx="${C.x}" cy="${C.y}" r="5" fill="var(--fg)" />`}
        <text x="${C.x + 20}" y="${C.y + 5}" font-size="13" font-weight="800" fill="var(--fg)">C</text>

        <circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="5" fill="#f59e0b" />
        <text x="${D.x.toFixed(1)}" y="${D.y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">D${stage>=1?` (m=${mD})`:''}</text>
        <circle cx="${E.x.toFixed(1)}" cy="${E.y.toFixed(1)}" r="5" fill="#f59e0b" />
        <text x="${E.x + 12}" y="${E.y}" font-size="12" font-weight="700" fill="var(--fg)">E</text>
        <circle cx="${P.x.toFixed(1)}" cy="${P.y.toFixed(1)}" r="5.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />
        <text x="${P.x - 14}" y="${P.y - 8}" font-size="12" font-weight="900" fill="var(--fg)">P</text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; p1.value = 2; p2.value = 3; render();
    };
    p1.oninput = () => { stage = 4; render(); };
    p2.oninput = () => { stage = 4; render(); };
    el.querySelector('#vms-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(0);
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L8-D4: 2D GEOMETRIC PROBABILITY (PROGRESSIVE REGION CONSTRUCTION)
  // --------------------------------------------------------------------------
  reg.g8_geomprob = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vgp-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Thời gian chờ: <b id="vgp-wl" class="readout-mono">w = 15 phút</b></span>
          <button id="vgp-mc" class="btn btn-primary">🎲 Bắn 500 điểm thử nghiệm</button>
        </div>
        <input id="vgp-w" type="range" min="0" max="60" step="5" value="15" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vgp-info"></div>
      </div>
    `;
    let dots = [], stage = 0;
    const svg = el.querySelector('#vgp-svg'), wIn = el.querySelector('#vgp-w');

    function render() {
      const w = parseInt(wIn.value, 10), missSide = 60 - w;
      const meetArea = 3600 - missSide * missSide;
      const g = gcd(meetArea, 3600);
      const fracStr = meetArea === 0 ? '0' : (meetArea === 3600 ? '1' : `${meetArea / g}/${3600 / g}`);
      let hits = 0;
      dots.forEach(d => { if (Math.abs(d.x - d.y) <= w) hits++; });

      el.querySelector('#vgp-wl').textContent = `w = ${w} phút`;
      const info = el.querySelector('#vgp-info');
      if (stage === 0) info.innerHTML = `<div><b>Không gian mẫu ban đầu:</b> Mỗi điểm <code>(x, y)</code> trong hình vuông <code>60 × 60 = 3600</code> biểu diễn phút đến của An và Bình.</div>`;
      else if (stage === 1) info.innerHTML = `<div><b>Bước 1:</b> Đường chéo <code>y = x</code> là nơi hai bạn đến đúng cùng 1 thời điểm (chênh lệch = 0 phút).</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--primary);font-weight:700;"><b>Bước 2:</b> Mở rộng hai bên đường chéo ±${w} phút được dải lục giác xanh <code>|x − y| ≤ ${w}</code>!</div>`;
      else info.innerHTML = `
        <div>Trừ 2 tam giác góc ngoài: 60² − (60−${w})² = 3600 − ${missSide*missSide} = <b>${meetArea}</b></div>
        <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">
          Xác suất gặp nhau = ${fracStr} (${((meetArea/3600)*100).toFixed(2)}%)
          ${dots.length ? `<span style="color:var(--amber)">| Thử nghiệm: ${hits}/${dots.length} (${((hits/dots.length)*100).toFixed(1)}%)</span>` : ''}
        </div>
      `;

      const ox = 122, oy = 224, S = 192;
      const sx = (v) => ox + (v / 60) * S, sy = (v) => oy - (v / 60) * S;
      const poly = [[0,0],[w,0],[60,60-w],[60,60],[60-w,60],[0,w]].map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ');
      let dHtml = dots.map(d => `<circle cx="${sx(d.x).toFixed(1)}" cy="${sy(d.y).toFixed(1)}" r="2.3" fill="${Math.abs(d.x-d.y)<=w?'#10b981':'#ef4444'}" />`).join('');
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
        <rect x="${ox}" y="${oy - S}" width="${S}" height="${S}" fill="${stage>=3?'rgba(239,68,68,0.14)':'var(--card)'}" stroke="var(--fg)" stroke-width="2" />
        ${stage >= 2 ? `<polygon points="${poly}" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="2.2" />` : ''}
        ${stage >= 1 ? `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(60)}" y2="${sy(60)}" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,3" />` : ''}
        ${gridHtml}
        ${dHtml}
        ${stage >= 3 ? `
          <text x="${sx(14)}" y="${sy(48)}" font-size="12" font-weight="800" fill="#ef4444">45×45/2</text>
          <text x="${sx(40)}" y="${sy(12)}" font-size="12" font-weight="800" fill="#ef4444">45×45/2</text>
        ` : ''}
        <text x="${ox + S / 2}" y="${oy + 30}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">Phút An đến x ∈ [0, 60]</text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; wIn.value = 15;
      dots = st === 4 ? Array.from({ length: 500 }, () => ({ x: Math.random() * 60, y: Math.random() * 60 })) : [];
      render();
    };

    wIn.oninput = () => { stage = Math.max(stage, 3); render(); };
    el.querySelector('#vgp-mc').onclick = () => {
      stage = 4;
      dots = Array.from({ length: 500 }, () => ({ x: Math.random() * 60, y: Math.random() * 60 }));
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L8-D6: NIM SUBTRACTION GAME (BACKWARD INDUCTION STEP REVEAL)
  // --------------------------------------------------------------------------
  reg.g8_nim = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vn-svg" viewBox="0 0 440 238" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Đấu thử với AI:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button data-take="1" class="btn btn-primary">Bốc 1</button>
            <button data-take="2" class="btn">Bốc 2</button>
            <button data-take="3" class="btn">Bốc 3</button>
            <button data-take="4" class="btn">Bốc 4</button>
            <button id="vn-rst" class="btn btn-amber">↺ Ván mới (21)</button>
          </div>
        </div>
        <div class="readout-box readout-mono" id="vn-log"></div>
      </div>
    `;
    let stones = 21, labelLimit = -1, logMsg = '', locked = false, timer = null;
    const svg = el.querySelector('#vn-svg');
    window.VIZ_CLEANUP = () => { if (timer) clearTimeout(timer); };

    function render() {
      el.querySelector('#vn-log').innerHTML = `
        <div>Số sỏi trên bàn: <b style="font-size:15.5px;color:var(--primary)">${stones} viên</b> (cùng dư 1 khi chia 5 giống 2026)</div>
        <div style="color:var(--muted);margin-top:4px;">${logMsg}</div>
      `;
      let html = `<text x="220" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Quy nạp ngược từ 0 lên 21: Tìm các mốc Tử Huyệt (L)</text>`;
      const S = window.SVG_SPRITES;
      for (let i = 0; i <= 21; i++) {
        const col = i % 11, row = Math.floor(i / 11);
        const x = 22 + col * 37.5, y = 44 + row * 82;
        const revealed = i <= labelLimit;
        const isL = (i % 5 === 0);
        const active = (i <= stones && i > 0);
        const isCur = (i === stones);

        html += `
          <rect x="${x}" y="${y}" width="32" height="54" rx="7"
            fill="${isCur ? 'rgba(245,158,11,0.34)' : (revealed && active ? (isL ? 'rgba(239,68,68,0.22)' : 'rgba(16,185,129,0.20)') : 'var(--card)')}"
            stroke="${isCur ? '#f59e0b' : (revealed && isL ? '#ef4444' : 'var(--border)')}" stroke-width="${isCur ? 2.8 : (revealed && isL ? 2 : 1.2)}" />
          ${active ? S.pebble(x + 16, y + 11, 7.5, 4.4, isCur ? '#fbbf24' : (isL && revealed ? '#f87171' : '#94a3b8')) : ''}
          <text x="${x + 16}" y="${y + 30}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--fg)">${i}</text>
          <text x="${x + 16}" y="${y + 47}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${!revealed ? 'var(--muted)' : (isL ? '#ef4444' : '#10b981')}">${!revealed ? '?' : (isL ? 'L' : 'W')}</text>
        `;
      }
      svg.innerHTML = html;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      if (timer) clearTimeout(timer);
      locked = false; stones = 21;
      if (st === 0) { labelLimit = -1; logMsg = 'Ban đầu: Có 21 viên sỏi (tương tự 2026 viên), mỗi lượt bốc 1..4 viên. Chưa biết ô nào Thắng (W) hay Thua (L).'; }
      else if (st === 1) { labelLimit = 4; logMsg = 'Bước 1 (Xét từ cuối): 0 là đã Thua (L); từ 1, 2, 3, 4 đều bốc hết về 0 trong 1 lượt nên đều là Thắng (W)!'; }
      else if (st === 2) { labelLimit = 5; logMsg = 'Bước 2 (Phát hiện tử huyệt 5): Từ 5 dù bốc 1..4 đều dẫn đối thủ vào {4,3,2,1} toàn W ⇒ 5 là Tử Huyệt (L)!'; }
      else if (st === 3) { labelLimit = 21; logMsg = 'Bước 3: Chu kỳ lặp lại mỗi 5 ô → Mọi bội của 5 (0, 5, 10, 15, 20) đều là Tử Huyệt (L)!'; }
      else { labelLimit = 21; stones = 20; logMsg = '✓ Nước đầu tất thắng: An bốc đúng 1 viên đưa 21 → 20 (tương tự 2026 → 2025)! Hãy thử bấm đấu tiếp với AI!'; }
      render();
    };

    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-take]');
      if (!b || locked || stones <= 0) return;
      const k = parseInt(b.getAttribute('data-take'), 10);
      if (k > stones) return;
      labelLimit = 21;
      stones -= k;
      if (stones === 0) { logMsg = '🏆 CHÍNH XÁC! Bạn bốc viên cuối cùng và CHIẾN THẮNG!'; render(); return; }
      locked = true;
      logMsg = `Bạn bốc ${k} viên → còn ${stones}. AI đang tính nước đáp trả...`;
      render();
      // Slow 900ms response so student follows the 5-k complement clearly!
      timer = setTimeout(() => {
        const aiTake = (stones % 5 !== 0) ? (stones % 5) : 1;
        stones -= aiTake;
        locked = false;
        logMsg = stones === 0
          ? `🤖 AI bốc ${aiTake} viên cuối và thắng! Hãy bấm "↺ Ván mới" và bốc 1 viên ở nước đầu!`
          : `🤖 AI bốc ${aiTake} viên (bù cho tròn 5) → còn ${stones} viên. Lượt của bạn!`;
        render();
      }, 900);
    });
    el.querySelector('#vn-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(3);
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L9-D1: VIETA & NEWTON POWER SUMS (STEP-BY-STEP DEGREE 0 -> 4)
  // --------------------------------------------------------------------------
  reg.g9_vieta = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vvt-svg" viewBox="0 0 440 250" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Bậc đang tính: <b id="vvt-nl" class="readout-mono">Khởi tạo</b></span>
          <button id="vvt-4" class="btn btn-primary">🎯 Tính tới bậc n = 4 (S₄ = 194)</button>
        </div>
        <input id="vvt-n" type="range" min="0" max="5" value="0" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vvt-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vvt-svg'), nIn = el.querySelector('#vvt-n');
    const S = [2, 4, 14, 52, 194, 724];
    const x1 = 2 + Math.sqrt(3), x2 = 2 - Math.sqrt(3);

    function render() {
      const n = parseInt(nIn.value, 10);
      el.querySelector('#vvt-nl').textContent = n === 0 ? 'Bước 0: Hai nghiệm trên Parabol' : `Bậc n = ${n}`;
      if (n === 0) {
        el.querySelector('#vvt-info').innerHTML = `<div><b>Hình ban đầu:</b> Parabol <code>y = x² − 4x + 1</code> cắt trục hoành tại hai nghiệm vô tỉ <code>x₁, x₂</code>. Theo Viète: <b>x₁ + x₂ = 4</b> và <b>x₁x₂ = 1</b>.</div>`;
      } else {
        el.querySelector('#vvt-info').innerHTML = `
          <div>x₁<sup>${n}</sup> ≈ ${Math.pow(x1, n).toFixed(4)} &nbsp;+&nbsp; x₂<sup>${n}</sup> ≈ ${Math.pow(x2, n).toFixed(4)}</div>
          <div style="color:var(--primary);font-weight:800;font-size:15px;margin-top:3px;">
            S<sub>${n}</sub> = ${n >= 2 ? `4·S<sub>${n-1}</sub> − S<sub>${n-2}</sub> = 4(${S[n-1]}) − ${S[n-2]} = ` : ''}${S[n]} ${n===4?'★':''}
          </div>
        `;
      }

      const ox = 28, oy = 148, pw = 170, scX = pw / 4.6, scY = 22;
      const sx = (x) => ox + (x + 0.3) * scX, sy = (y) => oy - y * scY;
      const curve = [];
      for (let vx = -0.2; vx <= 4.2; vx += 0.1) curve.push(`${sx(vx).toFixed(1)},${sy(vx*vx - 4*vx + 1).toFixed(1)}`);

      let bars = '';
      for (let k = 1; k <= 5; k++) {
        const y = 44 + (k - 1) * 38, vis = (k <= n), hi = (k === n);
        bars += `
          <rect x="230" y="${y}" width="190" height="30" rx="7"
            fill="${hi ? 'rgba(16,185,129,0.28)' : 'var(--card)'}" stroke="${hi ? '#10b981' : 'var(--border)'}" stroke-width="${hi ? 2.4 : 1.2}" />
          <text x="242" y="${y + 20}" font-size="12.5" font-weight="800" fill="var(--fg)">S${k} = x₁${k} + x₂${k}</text>
          <text x="408" y="${y + 20}" text-anchor="end" font-size="13" font-weight="900" fill="${hi ? '#10b981' : 'var(--muted)'}">${vis ? S[k] : '?'}</text>
        `;
      }

      svg.innerHTML = `
        <line x1="${ox}" y1="${oy}" x2="${ox + pw}" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" />
        <polyline points="${curve.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2.6" />
        <circle cx="${sx(x2).toFixed(1)}" cy="${oy}" r="5" fill="#f59e0b" />
        <text x="${sx(x2).toFixed(1)}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#f59e0b">x₂</text>
        <circle cx="${sx(x1).toFixed(1)}" cy="${oy}" r="5" fill="#10b981" />
        <text x="${sx(x1).toFixed(1)}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#10b981">x₁</text>
        <text x="${ox + pw / 2}" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">y = x² − 4x + 1</text>

        <line x1="214" y1="20" x2="214" y2="235" stroke="var(--border)" />
        <text x="325" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">Mở dần dãy Sₙ từng bậc</text>
        ${bars}
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      nIn.value = st; render();
    };
    nIn.oninput = render;
    el.querySelector('#vvt-4').onclick = () => { nIn.value = 4; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L9-D2: THREE KISSING CIRCLES (PROGRESSIVE AUXILIARY TRAPEZOIDS!)
  // --------------------------------------------------------------------------
  reg.g9_circles = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vc-svg" viewBox="0 0 440 256" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>R₁ = <b id="vc-r1l">9</b> <input id="vc-r1" type="range" min="3" max="12" value="9" class="ctrl-slider" style="max-width:110px" /></span>
          <span>R₂ = <b id="vc-r2l">4</b> <input id="vc-r2" type="range" min="2" max="10" value="4" class="ctrl-slider" style="max-width:110px" /></span>
          <button id="vc-rst" class="btn">↺ Đề gốc (9 &amp; 4)</button>
        </div>
        <div class="readout-box readout-mono" id="vc-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#vc-svg'), r1In = el.querySelector('#vc-r1'), r2In = el.querySelector('#vc-r2');

    function render() {
      const R1 = parseInt(r1In.value, 10), R2 = parseInt(r2In.value, 10);
      el.querySelector('#vc-r1l').textContent = R1;
      el.querySelector('#vc-r2l').textContent = R2;

      const invSqrtR = 1 / Math.sqrt(R1) + 1 / Math.sqrt(R2);
      const r = 1 / (invSqrtR * invSqrtR);
      const d1r = 2 * Math.sqrt(R1 * r), d2r = 2 * Math.sqrt(R2 * r), d12 = 2 * Math.sqrt(R1 * R2);

      const info = el.querySelector('#vc-info');
      if (stage === 0) info.innerHTML = `<div><b>Hình vẽ đề bài ban đầu:</b> Hai đường tròn bán kính <code>R₁ = ${R1}</code>, <code>R₂ = ${R2}</code> tiếp xúc nhau trên mặt đất <code>d</code>. Tìm bán kính viên bi nhỏ <b>r = ?</b></div>`;
      else if (stage === 1) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 1 (Dựng hình thang vuông lớn O₁O₂):</b> Cạnh huyền = ${R1}+${R2} = ${R1+R2}, hiệu cao = ${Math.abs(R1-R2)} ⇒ Đoạn tiếp điểm lớn = <b>2√(${R1}·${R2}) = ${d12.toFixed(2)} cm</b>!</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--blue);font-weight:700;"><b>Bước 2 (Hai hình thang vuông nhỏ với bi r):</b> Hai đoạn tiếp điểm con trên mặt đất là <b>2√(${R1}r)</b> và <b>2√(${R2}r)</b>!</div>`;
      else if (stage === 3) info.innerHTML = `<div><b>Bước 3 (Cộng đoạn thẳng):</b> 2√(${R1}r) + 2√(${R2}r) = 2√(${R1}·${R2}) ⇔ <b>1/√r = 1/√${R1} + 1/√${R2}</b></div>`;
      else info.innerHTML = `<div style="color:var(--primary);font-weight:800;font-size:15px;">✓ Đáp án cuối: r = ${r.toFixed(4)} cm ${(R1===9&&R2===4)?'(= 36/25 cm) ★':''}</div>`;

      const totW = R1 + d12 + R2, maxH = Math.max(R1, R2) * 2;
      const sc = Math.min(390 / totW, 194 / maxH), groundY = 220;
      const x1 = (440 - totW * sc) / 2 + R1 * sc, xr = x1 + d1r * sc, x2 = x1 + d12 * sc;
      const S = window.SVG_SPRITES;

      svg.innerHTML = `
        <rect x="16" y="${groundY}" width="408" height="6" rx="3" fill="#475569" />
        <line x1="16" y1="${groundY}" x2="424" y2="${groundY}" stroke="var(--fg)" stroke-width="2.2" />

        ${S.spokedWheel(x1, groundY - R1 * sc, R1 * sc, '#3b82f6')}
        ${S.spokedWheel(x2, groundY - R2 * sc, R2 * sc, '#8b5cf6')}
        ${S.steelBall(xr, groundY - r * sc, Math.max(3.5, r * sc), '#10b981')}

        ${stage >= 1 ? `
          <polygon points="${x1.toFixed(1)},${groundY} ${x1.toFixed(1)},${(groundY - R1*sc).toFixed(1)} ${x2.toFixed(1)},${(groundY - R2*sc).toFixed(1)} ${x2.toFixed(1)},${groundY}"
            fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,3" />
        ` : ''}
        ${stage >= 2 ? `
          <line x1="${x1.toFixed(1)}" y1="${(groundY - R1*sc).toFixed(1)}" x2="${xr.toFixed(1)}" y2="${(groundY - r*sc).toFixed(1)}" stroke="#10b981" stroke-width="1.8" />
          <line x1="${x2.toFixed(1)}" y1="${(groundY - R2*sc).toFixed(1)}" x2="${xr.toFixed(1)}" y2="${(groundY - r*sc).toFixed(1)}" stroke="#10b981" stroke-width="1.8" />
        ` : ''}

        <text x="${x1.toFixed(1)}" y="${(groundY - R1*sc - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">R₁=${R1}</text>
        <text x="${x2.toFixed(1)}" y="${(groundY - R2*sc - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--fg)">R₂=${R2}</text>
        <text x="${xr.toFixed(1)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="900" fill="#10b981">${stage >= 4 ? `r = ${r.toFixed(2)}` : 'r = ?'}</text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st; r1In.value = 9; r2In.value = 4; render();
    };
    r1In.oninput = () => { stage = 4; render(); };
    r2In.oninput = () => { stage = 4; render(); };
    el.querySelector('#vc-rst').onclick = () => window.VIZ_ACTIVE_SET_STAGE(0);
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L9-D3: FIBONACCI BINARY STRINGS WITHOUT "11" (BUILD n = 1 -> 10)
  // --------------------------------------------------------------------------
  reg.g9_fibbinary = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="vfb-svg" viewBox="0 0 440 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Độ dài đang xét: <b id="vfb-nl" class="readout-mono">n = 2</b></span>
          <div style="display:flex;gap:5px;">
            <button id="vfb-p1" class="btn btn-amber">+1 Độ dài</button>
            <button id="vfb-10" class="btn btn-primary">🎯 Tới n = 10 (144 mã)</button>
          </div>
        </div>
        <input id="vfb-n" type="range" min="1" max="10" value="2" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="vfb-info"></div>
      </div>
    `;
    const svg = el.querySelector('#vfb-svg'), nIn = el.querySelector('#vfb-n');
    const F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

    function genSampleStrings(n) {
      const res = [];
      const dfs = (s) => {
        if (res.length >= 8) return;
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
      const samples = genSampleStrings(n);

      el.querySelector('#vfb-nl').textContent = `n = ${n} bit`;
      el.querySelector('#vfb-info').innerHTML = n <= 2
        ? `<div><b>Khảo sát cơ sở (n = ${n}):</b> Có <b>F(${n}) = ${F[n]}</b> chuỗi hợp lệ (${samples.join(', ')}) — chuỗi <code>"11"</code> bị loại!</div>`
        : `<div style="color:var(--primary);font-weight:800;font-size:15px;">
             F(${n}) = Nhánh đuôi "0" [F(${n-1})=${end0}] + Nhánh đuôi "01" [F(${n-2})=${end01}] = ${F[n]} ${n===10?'★':''}
           </div>`;

      let bars = '';
      for (let i = 1; i <= 10; i++) {
        const vis = (i <= n);
        const bx = 24 + (i - 1) * 40, bh = vis ? Math.max(12, (F[i] / 144) * 142) : 10, by = 186 - bh;
        const hi = (i === n);
        bars += `
          <rect x="${bx}" y="${by.toFixed(1)}" width="30" height="${bh.toFixed(1)}" rx="5"
            fill="${hi ? 'rgba(16,185,129,0.42)' : (vis ? 'rgba(59,130,246,0.22)' : 'var(--card)')}"
            stroke="${hi ? '#10b981' : (vis ? '#3b82f6' : 'var(--border)')}" stroke-width="${hi ? 2.5 : 1.3}" />
          <text x="${bx + 15}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="${hi ? '#10b981' : 'var(--fg)'}">${vis ? F[i] : '?'}</text>
          <text x="${bx + 15}" y="203" text-anchor="middle" font-size="12" fill="var(--muted)">n=${i}</text>
        `;
      }

      svg.innerHTML = `
        <text x="220" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--fg)">Xây Dần Dãy Truy Hồi F(n) = F(n−1) + F(n−2) Từng Bước</text>
        ${bars}
        <text x="220" y="232" text-anchor="middle" font-size="12" font-family="monospace" fill="#f59e0b">
          Mẫu hợp lệ (n=${n}): ${samples.slice(0, n <= 4 ? 8 : 5).join(', ')}${F[n] > 5 ? ', ...' : ''}
        </text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      const mapN = [2, 3, 5, 8, 10];
      nIn.value = mapN[st] || 2; render();
    };
    nIn.oninput = render;
    el.querySelector('#vfb-p1').onclick = () => { const v = parseInt(nIn.value, 10); nIn.value = v < 10 ? v + 1 : 1; render(); };
    el.querySelector('#vfb-10').onclick = () => { nIn.value = 10; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

  // --------------------------------------------------------------------------
  // L9-D5: EXPONENTIAL DIOPHANTINE 2^x + 57 = y^2 (PROGRESSIVE SIEVE!)
  // --------------------------------------------------------------------------
  reg.g9_expdioph = function (el) {
    el.innerHTML = `
      <div class="viz-svg-wrap"><svg id="ved-svg" viewBox="0 0 440 252" class="viz-svg"></svg></div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>Kiểm tra số mũ: <b id="ved-xl" class="readout-mono">x = 0</b></span>
          <button id="ved-6" class="btn btn-primary">★ Xét nghiệm x = 6, y = 11</button>
        </div>
        <input id="ved-x" type="range" min="0" max="10" value="0" class="ctrl-slider" />
        <div class="readout-box readout-mono" id="ved-info"></div>
      </div>
    `;
    let stage = 0;
    const svg = el.querySelector('#ved-svg'), xIn = el.querySelector('#ved-x');

    function render() {
      const x = parseInt(xIn.value, 10);
      const val = (1 << x) + 57, mod3 = val % 3;
      const sq = Math.floor(Math.sqrt(val)), isSquare = (sq * sq === val);

      el.querySelector('#ved-xl').textContent = `x = ${x}`;
      const info = el.querySelector('#ved-info');
      if (stage === 0) info.innerHTML = `<div><b>Bảng giá trị ban đầu:</b> Thử lần lượt <code>x = 0, 1, 2...</code> vào <code>2ˣ + 57</code>. Làm sao chứng minh chặt chẽ không bị sót nghiệm lớn?</div>`;
      else if (stage === 1) info.innerHTML = `<div style="color:var(--rose);font-weight:700;"><b>Bước 1 (Sàng mod 3):</b> Mọi cột <code>x LẺ</code> đều có <code>2ˣ + 57 ≡ 2 (mod 3)</code> → Bị gạch đỏ loại sạch vì bình phương không bao giờ chia 3 dư 2!</div>`;
      else if (stage === 2) info.innerHTML = `<div style="color:var(--blue);font-weight:700;"><b>Bước 2 (Ép mũ chẵn x = 2k):</b> Đưa về hiệu hai bình phương <code>(y − 2ᵏ)(y + 2ᵏ) = 57 = 1×57 = 3×19</code>!</div>`;
      else if (stage === 3) info.innerHTML = `<div style="color:var(--amber);font-weight:700;"><b>Bước 3 (Kẹp bình phương):</b> Với mọi <code>x = 2k ≥ 10</code>, giá trị bị kẹp chặt giữa <code>(2ᵏ)²</code> và <code>(2ᵏ + 1)²</code> nên vô nghiệm tới vô cùng!</div>`;
      else info.innerHTML = `<div style="color:var(--primary);font-weight:800;">★ Đáp án duy nhất tại x = 6: 2⁶ + 57 = 64 + 57 = 121 = 11² ⇒ (x, y) = (6, 11), tổng x + y = 17!</div>`;

      const toSup = n => String(n).replace(/[0-9]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
      let cells = '';
      for (let i = 0; i <= 10; i++) {
        const v = (1 << i) + 57, odd = (i % 2 === 1), hit = (i === 6), sel = (i === x);
        const cx = 14 + i * 38, cy = 48;
        const showOddFilter = stage >= 1 && odd;
        const showHit = stage >= 4 && hit;

        cells += `
          ${showHit ? `<rect x="${cx - 3}" y="${cy - 3}" width="40" height="64" rx="8" fill="none" stroke="#10b981" stroke-width="2.2" class="fx-target-pulse" />` : ''}
          <rect x="${cx}" y="${cy}" width="34" height="58" rx="6"
            fill="${showHit ? 'rgba(16,185,129,0.34)' : (showOddFilter ? 'rgba(239,68,68,0.16)' : 'var(--card)')}"
            stroke="${sel ? '#f59e0b' : (showHit ? '#10b981' : (showOddFilter ? '#ef4444' : 'var(--border)'))}"
            stroke-width="${sel ? 2.6 : (showHit ? 2.2 : 1.4)}" />
          ${showOddFilter ? `<line x1="${cx + 4}" y1="${cy + 54}" x2="${cx + 30}" y2="${cy + 4}" stroke="#ef4444" stroke-opacity="0.34" stroke-width="1.6" stroke-linecap="round" />` : ''}
          <text x="${cx + 17}" y="${cy + 18}" text-anchor="middle" font-size="11.6" font-weight="850" fill="var(--fg)">x=${i}</text>
          <text x="${cx + 17}" y="${cy + 36}" text-anchor="middle" font-size="11.2" font-weight="800"
            fill="${showHit ? '#10b981' : (showOddFilter ? '#ef4444' : 'var(--muted)')}">${showHit ? '11²★' : (showOddFilter ? 'dư 2' : (stage>=3&&i>=8?'kẹp':'?'))}</text>
          <text x="${cx + 17}" y="${cy + 51}" text-anchor="middle" font-size="11.2" fill="var(--muted)">${i <= 7 ? v : '..'}</text>
        `;
      }

      svg.innerHTML = `
        <text x="220" y="27" text-anchor="middle" font-size="12.8" font-weight="900" fill="var(--fg)">Sàng Nghiệm Nguyên Từng Bước Cho 2ˣ + 57 = y²</text>
        ${cells}
        ${stage >= 4 ? `<line x1="${14 + 6 * 38 + 17}" y1="108" x2="${14 + 6 * 38 + 17}" y2="124" stroke="#10b981" stroke-width="2" stroke-dasharray="3,2" class="fx-aux-flow" />` : ''}
        <rect x="26" y="124" width="388" height="108" rx="11" fill="var(--card)" stroke="${stage >= 4 ? '#10b981' : 'var(--border-bright)'}" stroke-width="${stage >= 4 ? 2 : 1.3}" />
        <rect x="26" y="124" width="388" height="4" rx="2" fill="${stage >= 4 ? '#10b981' : (stage >= 2 ? '#38bdf8' : '#f59e0b')}" opacity="0.82" />
        <text x="220" y="151" text-anchor="middle" font-size="12.4" font-weight="900" fill="${stage>=2?'#10b981':'#38bdf8'}">
          ${stage >= 2 ? 'Hằng đẳng thức: y² − (2ᵏ)² = 57 ⇔ (y − 2ᵏ)(y + 2ᵏ) = 3 × 19' : 'Đang thử x = ' + x + ':  2' + toSup(x) + ' + 57 = ' + val}
        </text>
        <text x="220" y="177" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--fg)">
          ${stage >= 1 ? '✓ Bước 1 (mod 3): Loại sạch x lẻ vì y² chia 3 chỉ dư 0 hoặc 1' : '• Bấm "▶ Bước tiếp" để bật bộ lọc số dư chia 3 (mod 3)'}
        </text>
        <text x="220" y="203" text-anchor="middle" font-size="12" font-weight="850" fill="${stage >= 4 ? '#10b981' : 'var(--fg)'}">
          ${stage >= 4 ? '★ Bước 4: 2·2ᵏ = 19 − 3 = 16 ⇒ 2ᵏ = 8 ⇒ k = 3 ⇒ x = 6, y = 11!' : (stage >= 3 ? '✓ Bước 3: Mọi x ≥ 10 bị kẹp giữa (2ᵏ)² và (2ᵏ + 1)² → Vô nghiệm' : '')}
        </text>
      `;
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = st;
      if (st === 0) xIn.value = 0;
      else if (st === 1) xIn.value = 3;
      else if (st === 2) xIn.value = 4;
      else if (st === 3) xIn.value = 10;
      else xIn.value = 6;
      render();
    };

    xIn.oninput = () => { stage = Math.max(stage, 1); render(); };
    el.querySelector('#ved-6').onclick = () => { stage = 4; xIn.value = 6; render(); };
    window.VIZ_ACTIVE_SET_STAGE(0);
  };

})();
