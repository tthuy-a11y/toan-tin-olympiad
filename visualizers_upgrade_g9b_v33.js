/* ==========================================================================
   V33 — BATCH 5 (GRADE 9 PART B — 15 ENGINES) INTERACTIVE 5-STAGE VISUALIZERS
   Covers 15 Specialized Grade 9 Olympiad Variant Problems:
   • 415-4: Cyclic Quadrilateral CHOD & Tangent-Chord Exterior Bisector
   • 416-2..3: Hamming(15,11) Sphere-Packing & 5-Bit Code Distance A(5,3) = 4
   • 412-2: Sophie Germain Factorization for P(n) = n⁴ + 4ⁿ
   • 405-2..4: Square Sandwiching & Mod 3 Sieve for 2ᵖ + p²
   • 402-2..4: Mutually Tangent Circles (Descartes / Ford Circles)
   • 407-2, 407-4: Intersecting Circles Common Chord & Archimedes Arbelos
   • 404-2, 404-4: 13–14–15 Circumradius & Euler–Sylvester 64·OH²
   • 408-2: Two-School Acquaintance Graph & Handshaking Parity Trap
   ========================================================================== */

(function () {
  const VREG = window.VARIANT_VIZ_REGISTRY || (window.VARIANT_VIZ_REGISTRY = {});
  const VCAP = window.VARIANT_STAGE_CAPTIONS || (window.VARIANT_STAGE_CAPTIONS = {});

  const clamp = (v, lo, hi) => (v < lo ? lo : (v > hi ? hi : v));
  const gcd = (a, b) => {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  };
  const isPrime = (n) => {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
    return true;
  };

  function regVar(key, title, caps, mountFn) {
    VCAP[key] = { title, caps };
    VREG[key] = mountFn;
  }

  // Standardized right-side reasoning card (x in 272..506, centered at 389, Δy ≥ 23px)
  function cardSvg(hdr, r1, r2, r3, r4, b1, b2, ans, done) {
    const badgeFill = done ? 'rgba(16,185,129,0.15)' : 'rgba(217,119,6,0.13)';
    const badgeStroke = done ? '#10b981' : '#d97706';
    const ansColor = done ? '#10b981' : '#d97706';
    return `
      <rect x="272" y="36" width="234" height="226" rx="11" fill="var(--card)" stroke="var(--border)"/>
      <text x="389" y="56" text-anchor="middle" font-size="10.2" font-weight="900" fill="#d97706">${hdr}</text>
      <text x="389" y="79" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r1.c || 'var(--fg)'}">${r1.t}</text>
      <text x="389" y="102" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r2.c || 'var(--fg)'}">${r2.t}</text>
      <text x="389" y="125" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r3.c || 'var(--muted)'}">${r3.t}</text>
      <text x="389" y="148" text-anchor="middle" font-size="9.3" font-weight="800" fill="${r4.c || 'var(--fg)'}">${r4.t}</text>
      <line x1="286" y1="163" x2="492" y2="163" stroke="var(--border)"/>
      <text x="389" y="184" text-anchor="middle" font-size="9.3" font-weight="800" fill="${b1.c || 'var(--muted)'}">${b1.t}</text>
      <text x="389" y="207" text-anchor="middle" font-size="9.3" font-weight="800" fill="${b2.c || 'var(--fg)'}">${b2.t}</text>
      <rect x="284" y="222" width="210" height="29" rx="7" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="1.3"/>
      <text x="389" y="241" text-anchor="middle" font-size="10.5" font-weight="900" fill="${ansColor}">${ans}</text>
    `;
  }

  // ==========================================================================
  // 1. 415-4: TỨ GIÁC NỘI TIẾP CHOD & PHÂN GIÁC DÂY TIẾP ĐIỂM AB
  // ==========================================================================
  regVar(
    '415-4',
    'Mô Hình Tứ Giác Nội Tiếp CHOD & Phân Giác Dây Tiếp Điểm AB',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Từ <code>M</code> ngoài <code>(O, R=9)</code> với <code>MO = 15</code> kẻ hai tiếp tuyến <code>MA, MB</code> (<code>AB ∩ MO = H</code>) và cát tuyến <code>MCD</code> có <code>MC = 8</code>. Khảo sát tỉ số <code>HC / HD</code>.',
      '👣 <b>Bước 1/4:</b> Trong <code>△MAO</code> vuông tại <code>A</code>: <code>MA² = MO² − R² = 225 − 81 = 144</code>; phương tích <code>MC · MD = MA² = 144 ⇒ MD = 144 ÷ 8 = 18</code>.',
      '🔎 <b>Bước 2/4:</b> Hệ thức lượng <code>MA² = MH · MO</code> kéo theo <code>MC · MD = MH · MO ⇔ MC / MO = MH / MD</code> ⇒ <code>△MCH ~ △MOD (c.g.c)</code> ⇒ <b>Tứ giác CHOD nội tiếp</b>!',
      '📐 <b>Bước 3/4:</b> Tứ giác nội tiếp <code>CHOD</code> có <code>OC = OD = 9</code> ⇒ <code>HA</code> là phân giác trong và <code>HM</code> là <b>phân giác ngoài</b> tại đỉnh <code>H</code> của <code>△CHD</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Định lý phân giác ngoài <code>HM</code> của <code>△CHD</code> cắt <code>CD</code> tại <code>M</code> cho <b>HC / HD = MC / MD = 8 / 18 = 4 / 9</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-415d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Độ dài đoạn cát tuyến MC: <b id="v33-415d-lbl" class="readout-mono">MC = 8.0 cm</b></span>
            <input id="v33-415d-sl" type="range" min="65" max="115" step="5" value="80" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-415d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-415d-svg');
      const sl = el.querySelector('#v33-415d-sl');
      let st = 0, mc = 8.0;

      // Exact Euclidean geometry: R=9, MO=15, scale = 6.8 px/cm
      const sc = 6.8;
      const Mx = 38, My = 154;
      const Ox = Mx + 15 * sc, Oy = 154; // (140, 154)... wait: 38 + 102 = 140, circle right = 140 + 61.2 = 201.2
      const Rpx = 9 * sc;
      const Hx = Ox - 5.4 * sc, Hy = 154;
      const Ay = 154 + 7.2 * sc, By = 154 - 7.2 * sc; // Put A below, B above, secant MCD above

      function circumcircle(x1, y1, x2, y2, x3, y3) {
        const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
        if (Math.abs(d) < 1e-6) return null;
        const s1 = x1 * x1 + y1 * y1, s2 = x2 * x2 + y2 * y2, s3 = x3 * x3 + y3 * y3;
        const ux = (s1 * (y2 - y3) + s2 * (y3 - y1) + s3 * (y1 - y2)) / d;
        const uy = (s1 * (x3 - x2) + s2 * (x1 - x3) + s3 * (x2 - x1)) / d;
        return { cx: ux, cy: uy, r: Math.hypot(ux - x1, uy - y1) };
      }

      function render() {
        const md = 144 / mc;
        const halfChord = (md - mc) / 2;
        const dSec = Math.sqrt(Math.max(0.01, 81 - halfChord * halfChord));
        const sinA = clamp(dSec / 15, 0.05, 0.595);
        const cosA = Math.sqrt(1 - sinA * sinA);

        const Cx = Mx + mc * sc * cosA, Cy = My - mc * sc * sinA;
        const Dx = Mx + md * sc * cosA, Dy = My - md * sc * sinA;
        const hcLen = Math.hypot(Cx - Hx, Cy - Hy) / sc;
        const hdLen = Math.hypot(Dx - Hx, Dy - Hy) / sc;
        const ratioVal = hcLen / hdLen;

        el.querySelector('#v33-415d-lbl').textContent = `MC = ${mc.toFixed(1)} cm`;

        let extra = '';
        if (st >= 1) {
          extra += `<polygon points="${Mx},${My} ${Hx.toFixed(1)},${Ay.toFixed(1)} ${Ox.toFixed(1)},${Oy}" fill="rgba(217,119,6,0.11)" stroke="#d97706" stroke-width="1.3"/>`;
        }
        if (st >= 2) {
          const cc = circumcircle(Cx, Cy, Hx, Hy, Ox, Oy);
          if (cc && cc.r < 120) {
            extra += `<circle cx="${cc.cx.toFixed(1)}" cy="${cc.cy.toFixed(1)}" r="${cc.r.toFixed(1)}" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.5"/>`;
          }
          extra += `<polygon points="${Cx.toFixed(1)},${Cy.toFixed(1)} ${Hx.toFixed(1)},${Hy} ${Ox.toFixed(1)},${Oy} ${Dx.toFixed(1)},${Dy.toFixed(1)}" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.5"/>`;
        }
        if (st >= 3) {
          extra += `<line x1="${Hx.toFixed(1)}" y1="${Hy}" x2="${Cx.toFixed(1)}" y2="${Cy.toFixed(1)}" stroke="#10b981" stroke-width="2.1"/>`;
          extra += `<line x1="${Hx.toFixed(1)}" y1="${Hy}" x2="${Dx.toFixed(1)}" y2="${Dy.toFixed(1)}" stroke="#e11d48" stroke-width="2.1"/>`;
          extra += `<line x1="${Ox.toFixed(1)}" y1="${Oy}" x2="${Cx.toFixed(1)}" y2="${Cy.toFixed(1)}" stroke="#0ea5e9" stroke-dasharray="3 2" stroke-width="1.2"/>`;
          extra += `<line x1="${Ox.toFixed(1)}" y1="${Oy}" x2="${Dx.toFixed(1)}" y2="${Dy.toFixed(1)}" stroke="#0ea5e9" stroke-dasharray="3 2" stroke-width="1.2"/>`;
        }

        const m2 = Math.round(mc * 2), d2 = Math.round(md * 2);
        const isExact8 = Math.abs(mc - 8.0) < 0.05;
        const g = gcd(Math.round(mc * 10), Math.round(md * 10));
        const fracStr = isExact8 ? '4 / 9' : `${Math.round(mc * 10) / g}/${Math.round(md * 10) / g}`;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Tứ Giác Nội Tiếp CHOD &amp; Phân Giác Cát Tuyến Từ Điểm M</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">(O, R=9), MO=15, Tiếp tuyến MA, MB</text>

          <circle cx="${Ox.toFixed(1)}" cy="${Oy}" r="${Rpx.toFixed(1)}" fill="rgba(14,165,233,0.07)" stroke="#0ea5e9" stroke-width="1.8"/>
          ${extra}
          <line x1="${Mx}" y1="${My}" x2="${Ox + 48}" y2="${Oy}" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="${Mx}" y1="${My}" x2="${Hx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="var(--muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <line x1="${Mx}" y1="${My}" x2="${Hx.toFixed(1)}" y2="${Ay.toFixed(1)}" stroke="#d97706" stroke-width="1.6"/>
          <line x1="${Hx.toFixed(1)}" y1="${By.toFixed(1)}" x2="${Hx.toFixed(1)}" y2="${Ay.toFixed(1)}" stroke="#0ea5e9" stroke-width="1.5"/>
          <line x1="${Mx}" y1="${My}" x2="${Dx.toFixed(1)}" y2="${Dy.toFixed(1)}" stroke="var(--fg)" stroke-width="1.8"/>

          <circle cx="${Mx}" cy="${My}" r="3.4" fill="var(--fg)"/>
          <circle cx="${Ox.toFixed(1)}" cy="${Oy}" r="3.4" fill="#0ea5e9"/>
          <circle cx="${Hx.toFixed(1)}" cy="${Hy}" r="3.4" fill="#7c3aed"/>
          <circle cx="${Hx.toFixed(1)}" cy="${Ay.toFixed(1)}" r="3.2" fill="#d97706"/>
          <circle cx="${Hx.toFixed(1)}" cy="${By.toFixed(1)}" r="3.0" fill="var(--muted)"/>
          <circle cx="${Cx.toFixed(1)}" cy="${Cy.toFixed(1)}" r="3.6" fill="#10b981"/>
          <circle cx="${Dx.toFixed(1)}" cy="${Dy.toFixed(1)}" r="3.6" fill="#e11d48"/>

          <text x="${Mx - 8}" y="${My + 4}" text-anchor="end" font-size="9.6" font-weight="900" fill="var(--fg)">M</text>
          <text x="${Ox + 9}" y="${Oy + 13}" text-anchor="start" font-size="9.6" font-weight="900" fill="#0ea5e9">O</text>
          <text x="${Hx - 4}" y="${Hy + 14}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#7c3aed">H</text>
          <text x="${Hx}" y="${Ay + 14}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">A</text>
          <text x="${Hx - 12}" y="${By - 4}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">B</text>
          <text x="${(Cx - 11).toFixed(1)}" y="${(Cy - 6).toFixed(1)}" text-anchor="end" font-size="9.6" font-weight="900" fill="#10b981">C</text>
          <text x="${(Dx + 9).toFixed(1)}" y="${(Dy - 4).toFixed(1)}" text-anchor="start" font-size="9.6" font-weight="900" fill="#e11d48">D</text>

          <text x="139" y="253" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">MC=${mc.toFixed(1)}, MD=${md.toFixed(2)} | HC/HD=${ratioVal.toFixed(3)}</text>

          ${cardSvg(
            'PHƯƠNG TÍCH & TỨ GIÁC CHOD',
            { t: 'MO = 15, R = 9 ⇒ MA² = 144', c: '#0ea5e9' },
            { t: st >= 1 ? `MC·MD = 144 ⇒ MD = ${md.toFixed(2)}` : 'Phương tích: MC · MD = MA²', c: '#d97706' },
            { t: st >= 2 ? 'MC·MD = MH·MO ⇒ CHOD nội tiếp' : 'So sánh tích MC·MD và MH·MO', c: '#7c3aed' },
            { t: st >= 3 ? 'OC = OD ⇒ HM là phân giác ngoài' : 'Quan hệ góc nội tiếp chắn OC, OD', c: '#10b981' },
            { t: st >= 3 ? 'Định lý phân giác: HC/HD = MC/MD' : 'Liên hệ tỉ số HC/HD theo C, D, M', c: 'var(--fg)' },
            { t: st >= 4 ? `Tại MC = 8: 8 / 18 = ${fracStr}` : `Thăm dò hiện tại: MC = ${mc.toFixed(1)}`, c: st >= 4 ? '#10b981' : 'var(--muted)' },
            st >= 4 ? 'Tỉ số chuẩn: HC / HD = 4/9' : `Bước ${st}/4: Khảo sát hình học CHOD`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-415d-info').innerHTML = st === 0
          ? `<div><b>Khởi tạo:</b> <code>MA = √(15² − 9²) = 12 cm</code>, <code>MH = 9.6 cm</code>, <code>OH = 5.4 cm</code>. Kéo thanh trượt <code>MC</code> để quan sát tính bất biến <code>HC/HD = MC/MD</code>!</div>`
          : `<div>Với <code>MC = ${mc.toFixed(1)}</code> ⇒ <code>MD = 144/${mc.toFixed(1)} = ${md.toFixed(2)}</code> | Đo trực tiếp: <code>HC ≈ ${hcLen.toFixed(2)}</code>, <code>HD ≈ ${hdLen.toFixed(2)}</code> ⇒ <b>HC/HD = ${ratioVal.toFixed(4)} = MC/MD</b>!</div>`;
      }

      sl.oninput = function () { mc = parseInt(sl.value, 10) / 10; render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        if (st === 0 || st === 4) { mc = 8.0; sl.value = 80; }
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 2. 416-2: ĐÓNG GÓI QUẢ CẦU HAMMING VỚI n = 15 BIT
  // ==========================================================================
  regVar(
    '416-2',
    'Mô Hình Đóng Gói Quả Cầu Hamming Sửa Lỗi Đơn Khung 15 Bit',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Không gian các xâu nhị phân độ dài <code>n = 15</code> có <code>2¹⁵ = 32,768</code> điểm; cần chọn <code>2ᵏ</code> từ mã tự sửa mọi lỗi đơn 1 bit.',
      '👣 <b>Bước 1/4):</b> Quanh mỗi từ mã tâm <code>c</code>, quả cầu Hamming bán kính 1 chứa đúng <b>1 + 15 = 16 = 2⁴</b> xâu (tâm <code>c</code> + 15 xâu sai đúng 1 vị trí).',
      '🔎 <b>Bước 2/4:</b> Để giải mã duy nhất mọi lỗi đơn, tất cả <code>2ᵏ</code> quả cầu dung tích <code>16</code> phải <b>đôi một rời nhau</b> trong không gian <code>{0,1}¹⁵</code>.',
      '📐 <b>Bước 3/4:</b> Bất đẳng thức đóng gói cầu: <code>2ᵏ × 16 ≤ 2¹⁵ ⇔ 2^{k + 4} ≤ 2¹⁵ ⇔ k + 4 ≤ 15</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đẳng thức đạt khít 100% tại mã hoàn hảo <code>Hamming(15, 11)</code> (4 bit kiểm tra, 11 bit dữ liệu) ⇒ <b>k_max = 11</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-416b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử số bit dữ liệu k: <b id="v33-416b-lbl" class="readout-mono">k = 9 bit</b></span>
            <input id="v33-416b-sl" type="range" min="7" max="13" step="1" value="9" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-416b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-416b-svg');
      const sl = el.querySelector('#v33-416b-sl');
      let st = 0, kv = 9;

      function render() {
        const totalSpace = 32768;
        const numWords = Math.pow(2, kv);
        const usedPts = numWords * 16;
        const pct = (usedPts / totalSpace) * 100;
        const valid = usedPts <= totalSpace;
        el.querySelector('#v33-416b-lbl').textContent = `k = ${kv} bit (2^${kv} = ${numWords} từ mã)`;

        // Left visual: Stage-evolving Hamming ball + 15-bit frame + packing gauge
        let rays = '';
        const cx = 86, cy = 128, rad = 42;
        for (let i = 0; i < 15; i++) {
          const ang = (-Math.PI / 2) + (2 * Math.PI * i) / 15;
          const x2 = cx + rad * Math.cos(ang), y2 = cy + rad * Math.sin(ang);
          const col = st >= 1 ? '#0ea5e9' : 'var(--border-bright)';
          rays += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="1.2"/>`;
          rays += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.1" fill="${st >= 1 ? '#0ea5e9' : 'var(--muted)'}"/>`;
        }

        // Mini neighboring balls on the right half of left panel
        let neighborSvg = '';
        const nbCenters = [[196, 98], [196, 158]];
        nbCenters.forEach((p, idx) => {
          const overlapShift = !valid ? -18 : 0;
          const bx = p[0], by = p[1] + (idx === 1 ? overlapShift : 0);
          const bCol = !valid ? '#e11d48' : (kv === 11 && st >= 4 ? '#10b981' : '#7c3aed');
          neighborSvg += `<circle cx="${bx}" cy="${by}" r="25" fill="${!valid ? 'rgba(225,29,72,0.13)' : 'rgba(124,58,237,0.10)'}" stroke="${bCol}" stroke-width="1.5" ${st >= 2 ? '' : 'stroke-dasharray="3 2"'}/>`;
          neighborSvg += `<circle cx="${bx}" cy="${by}" r="3.5" fill="${bCol}"/>`;
        });

        // Packing bar at y=200..216
        const fillW = clamp((pct / 100) * 212, 6, 212);
        const barCol = !valid ? '#e11d48' : (kv === 11 ? '#10b981' : '#0ea5e9');

        // 15-bit Hamming frame preview at st >= 4
        let frame15 = '';
        if (st >= 3) {
          for (let b = 1; b <= 15; b++) {
            const isParity = (b & (b - 1)) === 0;
            const fx = 31 + (b - 1) * 14.4;
            const fCol = isParity ? '#d97706' : '#10b981';
            frame15 += `<rect x="${fx.toFixed(1)}" y="191" width="12.6" height="12" rx="2" fill="${isParity ? 'rgba(217,119,6,0.18)' : 'rgba(16,185,129,0.16)'}" stroke="${fCol}" stroke-width="1"/>`;
          }
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đóng Gói Quả Cầu Hamming Bán Kính 1 Khung 15-Bit</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0ea5e9">Không gian {0,1}¹⁵ gồm 2¹⁵ = 32,768 xâu</text>

          <circle cx="${cx}" cy="${cy}" r="50" fill="rgba(14,165,233,0.07)" stroke="#0ea5e9" stroke-dasharray="4 3" stroke-width="1.3"/>
          ${rays}
          <circle cx="${cx}" cy="${cy}" r="5.2" fill="#d97706"/>
          <text x="${cx}" y="185" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">${st >= 1 ? '|B(c,1)| = 1+15 = 16' : 'Quả cầu tâm c'}</text>

          ${neighborSvg}
          <text x="196" y="185" text-anchor="middle" font-size="8.9" font-weight="800" fill="${!valid ? '#e11d48' : '#7c3aed'}">${!valid ? 'Tràn &amp; Đè cầu!' : '2ᵏ cầu rời nhau'}</text>

          ${frame15}
          <rect x="33" y="211" width="212" height="14" rx="5" fill="var(--card)" stroke="var(--border)"/>
          <rect x="33" y="211" width="${fillW.toFixed(1)}" height="14" rx="5" fill="${barCol}" opacity="0.82"/>
          <text x="139" y="252" text-anchor="middle" font-size="9.3" font-weight="800" fill="${barCol}">2^${kv}×16 = ${usedPts} / 32768 (${pct.toFixed(1)}%)</text>

          ${cardSvg(
            'GIỚI HẠN ĐÓNG GÓI CẦU HAMMING',
            { t: 'Tổng số xâu 15-bit: 2¹⁵ = 32,768', c: '#0ea5e9' },
            { t: st >= 1 ? 'Mỗi cầu r=1 chứa: 1 + 15 = 16 = 2⁴' : 'Đếm số xâu cách tâm c ≤ 1 bit', c: '#d97706' },
            { t: st >= 2 ? 'Sửa 1 lỗi ⇔ 2ᵏ quả cầu rời nhau' : 'Điều kiện giải mã không nhầm lẫn', c: '#7c3aed' },
            { t: st >= 3 ? '2ᵏ · 2⁴ ≤ 2¹⁵ ⇔ k + 4 ≤ 15' : 'Lập bất đẳng thức tổng dung tích', c: 'var(--fg)' },
            { t: valid ? `Thử k=${kv}: hợp lệ (${pct.toFixed(1)}% dung lượng)` : `Thử k=${kv}: VƯỢT TRẦN (${pct.toFixed(0)}% > 100%)`, c: valid ? '#10b981' : '#e11d48' },
            { t: st >= 4 ? '4 bit kiểm tra (1,2,4,8) + 11 dữ liệu' : 'Kiểm tra dấu bằng mã hoàn hảo', c: st >= 4 ? '#10b981' : 'var(--muted)' },
            st >= 4 ? 'Số bit dữ liệu tối đa: k = 11' : `Bước ${st}/4: Phân tích cận cầu`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-416b-info').innerHTML = valid
          ? `<div><b>k = ${kv}:</b> Cần <code>2^${kv} × 16 = ${usedPts.toLocaleString('en-US')}</code> điểm ≤ <code>32,768</code> (${kv === 11 ? '<b>Khớp khít 100% — Mã hoàn hảo Hamming(15,11)!</b>' : 'Còn dư không gian, có thể tăng thêm k'}).</div>`
          : `<div><b>k = ${kv}:</b> Cần tới <code>${usedPts.toLocaleString('en-US')} &gt; 32,768</code> điểm ⇒ Theo nguyên lý Dirichlet, chắc chắn có hai quả cầu giao nhau (không thể sửa mọi lỗi 1-bit)!</div>`;
      }

      sl.oninput = function () { kv = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const stageK = [9, 10, 12, 10, 11];
        kv = stageK[st];
        sl.value = kv;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 3. 416-3: BẪY CẬN CẦU TRONG 32 XÂU 5-BIT — A(5, 3) = 4
  // ==========================================================================
  regVar(
    '416-3',
    'Không Gian Xâu Nhị Phân 5-Bit & Khoảng Cách Hamming Tối Thiểu',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Từ <code>2⁵ = 32</code> xâu nhị phân 5-bit, tìm số lượng tối đa <code>M = A(5, 3)</code> các xâu đôi một có khoảng cách Hamming <code>d ≥ 3</code>.',
      '👣 <b>Bước 1/4:</b> Cận đóng gói cầu chỉ cho <code>M × (1 + 5) ≤ 32 ⇒ M ≤ ⌊32/6⌋ = 5</code> — cận trên thô rất dễ gài bẫy!',
      '🔎 <b>Bước 2/4:</b> Phản chứng <code>M = 5</code>: chuẩn hóa <code>c₀ = 00000</code> ⇒ 4 xâu kia có trọng số <code>w ≥ 3</code>; nếu có <code>11111</code> thì các xâu còn lại có <code>w ≤ 2</code> (mâu thuẫn), nên cả 4 xâu thuộc <code>w ∈ {3, 4}</code>.',
      '📐 <b>Bước 3/4:</b> Bốn xâu có <code>≥ 12</code> bit <code>1</code> trên 5 cột ⇒ theo Dirichlet có 1 cột chứa <code>≥ 3</code> bit <code>1</code>; 3 xâu đó chỉ còn 4 cột để đôi một cách nhau <code>≥ 3</code> (tổng khoảng cách cần <code>≥ 9 &gt; 8</code>, vô lý!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dựng tường minh bộ mã tuyến tính 4 xâu <code>{00000, 00111, 11001, 11110}</code> thỏa <code>d ≥ 3</code> ⇒ <b>A(5, 3) = 4</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-416c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Quét thử xâu 5-bit thứ 5: <b id="v33-416c-lbl" class="readout-mono">00000 (#0)</b></span>
            <input id="v33-416c-sl" type="range" min="0" max="31" step="1" value="15" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-416c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-416c-svg');
      const sl = el.querySelector('#v33-416c-sl');
      let st = 0, probe = 15;
      const code4 = [0, 7, 25, 30]; // 00000, 00111, 11001, 11110
      const ballCols = ['#0ea5e9', '#10b981', '#d97706', '#7c3aed'];

      const toBin5 = (v) => v.toString(2).padStart(5, '0');
      const pop5 = (v) => {
        let c = 0;
        for (let i = 0; i < 5; i++) if ((v >> i) & 1) c++;
        return c;
      };
      const hDist = (a, b) => pop5(a ^ b);

      function render() {
        const pStr = toBin5(probe);
        el.querySelector('#v33-416c-lbl').textContent = `${pStr} (#${probe})`;

        const activeCount = st === 0 ? 0 : (st === 1 ? 1 : (st < 4 ? 2 : 4));
        const activeCodes = code4.slice(0, activeCount);

        let cells = '';
        for (let v = 0; v < 32; v++) {
          const r = Math.floor(v / 4), c = v % 4;
          const x = 27 + c * 56.5, y = 62 + r * 21.5;
          let owner = -1, isCenter = false;
          for (let k = 0; k < activeCodes.length; k++) {
            const d = hDist(v, activeCodes[k]);
            if (d === 0) { owner = k; isCenter = true; break; }
            if (d === 1) { owner = k; break; }
          }
          const isBad31 = (st === 2 && v === 31);
          const isProbe = (v === probe);
          let fill = 'var(--card)';
          let stroke = 'var(--border)';
          let txtCol = 'var(--muted)';
          if (owner >= 0) {
            fill = isCenter ? 'rgba(16,185,129,0.20)' : 'rgba(14,165,233,0.10)';
            stroke = ballCols[owner];
            txtCol = isCenter ? ballCols[owner] : 'var(--fg)';
          }
          if (isBad31) {
            fill = 'rgba(225,29,72,0.16)';
            stroke = '#e11d48';
            txtCol = '#e11d48';
          }
          if (isProbe) {
            stroke = '#e11d48';
          }
          cells += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="52" height="18" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${isCenter || isProbe ? '1.8' : '1'}"/>`;
          cells += `<text x="${(x + 26).toFixed(1)}" y="${(y + 12.6).toFixed(1)}" text-anchor="middle" font-size="8.7" font-weight="${isCenter || isProbe ? '900' : '700'}" fill="${txtCol}">${toBin5(v)}</text>`;
        }

        const dists = code4.map(c => hDist(probe, c));
        const minD = Math.min(...dists);

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bản Đồ 32 Xâu Nhị Phân 5-Bit &amp; Cận Đóng Gói Cầu d ≥ 3</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">${st === 4 ? '4 cầu rời nhau phủ 24/32 ô (8 ô dư d=2)' : 'Không gian {0,1}⁵ = 32 xâu nhị phân'}</text>
          ${cells}
          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Soi ${pStr}: min d tới 4 mã = ${minD} (≤ 2)</text>

          ${cardSvg(
            'PHẢN VÍ DỤ CẬN CẦU HAMMING',
            { t: '32 xâu 5-bit; mỗi cầu r=1 chứa 6 xâu', c: '#0ea5e9' },
            { t: st >= 1 ? 'Cận cầu thô: 6M ≤ 32 ⇒ M ≤ 5' : 'Ước lượng cận đóng gói ban đầu', c: '#d97706' },
            { t: st >= 2 ? 'Loại 11111: 4 xâu còn lại có w ∈ {3,4}' : 'Chuẩn hóa c₀ = 00000 để xét trọng số', c: '#e11d48' },
            { t: st >= 3 ? 'Dirichlet 12 bit 1 / 5 cột ⇒ M < 5!' : 'Đếm tổng bit 1 trên 5 cột nhị phân', c: '#7c3aed' },
            { t: st >= 4 ? 'Bộ 4 mã: 00000, 00111, 11001, 11110' : `Thử xâu ${pStr}: cách mã gần nhất ${minD} bit`, c: st >= 4 ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'Mọi xâu trong 32 xâu đều có min d ≤ 2' : 'Kiểm tra khả năng thêm từ mã mới', c: 'var(--muted)' },
            st >= 4 ? 'Số từ mã tối đa: A(5, 3) = 4' : `Bước ${st}/4: Sàng không gian 5-bit`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-416c-info').innerHTML = `<div>Xâu đang quét <b>${pStr}</b> (trọng số <code>w = ${pop5(probe)}</code>) có khoảng cách tới <code>{00000, 00111, 11001, 11110}</code> lần lượt là <code>[${dists.join(', ')}]</code> ⇒ <b>min d = ${minD} &lt; 3</b> (không thể thêm xâu thứ 5!).</div>`;
      }

      sl.oninput = function () { probe = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const stageP = [15, 0, 31, 14, 21];
        probe = stageP[st];
        sl.value = probe;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 4. 412-2: SOPHIE GERMAIN CHO P(n) = n⁴ + 4ⁿ NGUYÊN TỐ
  // ==========================================================================
  regVar(
    '412-2',
    'Đồng Nhất Thức Sophie Germain Cho Biểu Thức Mũ Đa Thức n⁴ + 4ⁿ',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát tính nguyên tố của biểu thức hỗn hợp <code>P(n) = n⁴ + 4ⁿ</code> khi <code>n</code> chạy qua các số nguyên dương.',
      '👣 <b>Bước 1/4:</b> Với mọi <b>n chẵn</b> (<code>n = 2, 4, 6, ...</code>), cả <code>n⁴</code> và <code>4ⁿ</code> đều chẵn dương nên <code>P(n)</code> chẵn <code>&gt; 2</code> ⇒ Hợp số!',
      '🔎 <b>Bước 2/4:</b> Với <b>n = 2k + 1 lẻ</b>: viết <code>4²ᵏ⁺¹ = 4·(2ᵏ)⁴</code>, thêm bớt <code>4n²·2²ᵏ</code> để tách Sophie Germain <code>P(n) = [(n − 2ᵏ)² + 4ᵏ]·[(n + 2ᵏ)² + 4ᵏ]</code>!',
      '📐 <b>Bước 3/4:</b> Khi <code>k ≥ 1 (n ≥ 3)</code>, nhân tử nhỏ <code>(n − 2ᵏ)² + 4ᵏ ≥ 4 &gt; 1</code> nên <code>P(n)</code> luôn là tích hai số tự nhiên lớn hơn 1 ⇒ Hợp số!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Duy nhất tại <b>n = 1 (k = 0)</b> nhân tử nhỏ bằng <code>1</code> cho <code>P(1) = 1 × 5 = 5</code> nguyên tố ⇒ Có đúng <b>1</b> giá trị!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-412b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Chọn số nguyên dương n: <b id="v33-412b-lbl" class="readout-mono">n = 3</b></span>
            <input id="v33-412b-sl" type="range" min="1" max="7" step="1" value="3" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-412b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-412b-svg');
      const sl = el.querySelector('#v33-412b-sl');
      let st = 0, nv = 3;

      function factorInfo(n) {
        const val = Math.pow(n, 4) + Math.pow(4, n);
        if (n % 2 === 0) return { val, f1: 2, f2: val / 2, prime: false, mode: 'even' };
        const k = (n - 1) / 2;
        const p2 = Math.pow(2, k), p4 = Math.pow(4, k);
        const f1 = (n - p2) * (n - p2) + p4;
        const f2 = (n + p2) * (n + p2) + p4;
        return { val, f1, f2, prime: f1 === 1, mode: 'odd', k };
      }

      function render() {
        const cur = factorInfo(nv);
        el.querySelector('#v33-412b-lbl').textContent = `n = ${nv} ⇒ P(${nv}) = ${cur.val}`;

        let rows = '';
        for (let n = 1; n <= 6; n++) {
          const inf = factorInfo(n);
          const ry = 63 + (n - 1) * 28.5;
          const isSel = (n === nv);
          let tag = `P(${n}) = ${inf.val}`;
          let col = 'var(--fg)';
          let bg = isSel ? 'rgba(14,165,233,0.12)' : 'var(--card)';
          let brd = isSel ? '#0ea5e9' : 'var(--border)';

          if (st >= 1 && n % 2 === 0) {
            tag = `n=${n} chẵn: 2 × ${inf.f2} (Hợp số)`;
            col = '#e11d48';
          } else if (st >= 3 && n % 2 === 1 && n >= 3) {
            tag = `n=${n}: ${inf.f1} × ${inf.f2} (Hợp số)`;
            col = '#d97706';
          } else if (st >= 4 && n === 1) {
            tag = 'n=1: 1 × 5 = 5 (NGUYÊN TỐ ★)';
            col = '#10b981';
            bg = 'rgba(16,185,129,0.16)';
            brd = '#10b981';
          } else {
            tag = `n=${n}: ${n}⁴ + 4^${n} = ${inf.val}`;
          }

          rows += `<rect x="28" y="${ry.toFixed(1)}" width="222" height="23" rx="5" fill="${bg}" stroke="${brd}" stroke-width="${isSel ? '1.7' : '1'}"/>`;
          rows += `<text x="139" y="${(ry + 15.2).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="${col}">${tag}</text>`;
        }

        const decompTxt = cur.mode === 'even'
          ? `n=${nv} chẵn ⇒ chia hết cho 2`
          : `n=${nv} (k=${cur.k}): F₁=${cur.f1}, F₂=${cur.f2}`;

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Sàng Nhân Tử Sophie Germain Cho Dãy P(n) = n⁴ + 4ⁿ</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Bảng phân tích P(n) với n = 1 .. 6</text>
          ${rows}
          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${decompTxt}</text>

          ${cardSvg(
            'TÁCH BÌNH PHƯƠNG SOPHIE GERMAIN',
            { t: 'Xét P(n) = n⁴ + 4ⁿ với n ∈ ℤ⁺', c: '#0ea5e9' },
            { t: st >= 1 ? 'n chẵn: P(n) chẵn > 2 ⇒ Hợp số' : 'Chia hai trường hợp chẵn / lẻ của n', c: '#e11d48' },
            { t: st >= 2 ? 'n=2k+1: (n²+2·4ᵏ)² − (2ᵏ⁺¹n)²' : 'Thêm bớt 2·n²·2²ᵏ⁺¹ cho n lẻ', c: '#7c3aed' },
            { t: st >= 2 ? 'F₁=(n−2ᵏ)²+4ᵏ, F₂=(n+2ᵏ)²+4ᵏ' : 'Đưa về hiệu hai bình phương A² − B²', c: '#d97706' },
            { t: st >= 3 ? 'Với k ≥ 1 (n ≥ 3): F₁ ≥ 4 > 1' : `Đang soi n = ${nv}: P(${nv}) = ${cur.val}`, c: 'var(--fg)' },
            { t: st >= 4 ? 'Chỉ n = 1 (k = 0) cho F₁ = 1, P(1) = 5' : 'Điều kiện nguyên tố: nhân tử nhỏ = 1', c: st >= 4 ? '#10b981' : 'var(--muted)' },
            st >= 4 ? 'Số giá trị n thỏa mãn: 1 (n = 1)' : `Bước ${st}/4: Khảo sát nhân tử P(n)`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-412b-info').innerHTML = cur.mode === 'even'
          ? `<div><b>n = ${nv} (chẵn):</b> <code>P(${nv}) = ${cur.val} = 2 × ${cur.f2}</code> là hợp số chẵn lớn hơn 2.</div>`
          : `<div><b>n = ${nv} (lẻ, k = ${cur.k}):</b> Sophie Germain tách thành <code>[(${nv} − ${Math.pow(2, cur.k)})² + ${Math.pow(4, cur.k)}] × [(${nv} + ${Math.pow(2, cur.k)})² + ${Math.pow(4, cur.k)}] = ${cur.f1} × ${cur.f2} = ${cur.val}</code> ${cur.prime ? '<b>(Nguyên tố duy nhất!)</b>' : '(Hợp số vì cả 2 nhân tử > 1)'}.</div>`;
      }

      sl.oninput = function () { nv = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const mapN = [3, 2, 3, 5, 1];
        nv = mapN[st];
        sl.value = nv;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 5. 405-2: SỐ CHÍNH PHƯƠNG A(n) = n² + 2n + 12
  // ==========================================================================
  regVar(
    '405-2',
    'Kẹp Bình Phương Liên Tiếp & Phân Tích Ước Số Cho n² + 2n + 12',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm số nguyên dương <code>n</code> sao cho biểu thức <code>A(n) = n² + 2n + 12</code> là một số chính phương.',
      '👣 <b>Bước 1/4:</b> Đóng bình phương <code>A(n) = (n + 1)² + 11 = k² ⇔ (k − n − 1)(k + n + 1) = 11</code> (với <code>k ∈ ℤ⁺</code>).',
      '🔎 <b>Bước 2/4:</b> Vì <code>11</code> nguyên tố và <code>0 &lt; k − n − 1 &lt; k + n + 1</code> nên cặp ước duy nhất là <code>k − n − 1 = 1</code> và <code>k + n + 1 = 11</code>.',
      '📐 <b>Bước 3/4:</b> Góc nhìn kẹp bình phương: với mọi <code>n ≥ 5</code> ta luôn có <code>(n + 1)² &lt; n² + 2n + 12 &lt; (n + 2)²</code> (do <code>11 &lt; 2n + 3</code>), bị kẹp chặt giữa hai bình phương liên tiếp!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trừ hai vế hệ ước cho <code>2(n + 1) = 10 ⇒</code> nghiệm nguyên dương duy nhất là <b>n = 4</b> (<code>A(4) = 36 = 6²</code>)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-405b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử số nguyên dương n: <b id="v33-405b-lbl" class="readout-mono">n = 2</b></span>
            <input id="v33-405b-sl" type="range" min="1" max="10" step="1" value="2" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-405b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-405b-svg');
      const sl = el.querySelector('#v33-405b-sl');
      let st = 0, nv = 2;

      function render() {
        const A = nv * nv + 2 * nv + 12;
        const loRoot = Math.floor(Math.sqrt(A));
        const isSq = loRoot * loRoot === A;
        const loSq = (nv + 1) * (nv + 1);
        const hiSq = (nv + 2) * (nv + 2);
        const gapNeed = hiSq - loSq; // 2n + 3
        el.querySelector('#v33-405b-lbl').textContent = `n = ${nv} ⇒ A(${nv}) = ${A}`;

        // Bar comparison: fixed remainder +11 vs step to next square (2n+3)
        const maxBar = 24;
        const w11 = (11 / maxBar) * 190;
        const wGap = clamp((gapNeed / maxBar) * 190, 20, 190);

        let miniGrid = '';
        for (let i = 1; i <= 7; i++) {
          const ai = i * i + 2 * i + 12;
          const hit = (i === 4 && st >= 4);
          const trapped = (i >= 5 && st >= 3);
          const gx = 27 + (i - 1) * 31.8;
          const col = hit ? '#10b981' : (trapped ? '#e11d48' : (i === nv ? '#0ea5e9' : 'var(--muted)'));
          miniGrid += `<rect x="${gx.toFixed(1)}" y="182" width="28.5" height="44" rx="5" fill="${hit ? 'rgba(16,185,129,0.16)' : 'var(--card)'}" stroke="${i === nv || hit ? col : 'var(--border)'}" stroke-width="${i === nv || hit ? '1.7' : '1'}"/>`;
          miniGrid += `<text x="${(gx + 14.2).toFixed(1)}" y="198" text-anchor="middle" font-size="8.6" font-weight="800" fill="${col}">n=${i}</text>`;
          miniGrid += `<text x="${(gx + 14.2).toFixed(1)}" y="218" text-anchor="middle" font-size="8.8" font-weight="900" fill="${col}">${ai}</text>`;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Kẹp Bình Phương &amp; Hiệu Hai Bình Phương: (n + 1)² + 11</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Đối chiếu phần dư +11 với bước nhảy 2n + 3</text>

          <text x="32" y="78" font-size="9.1" font-weight="800" fill="#d97706">Phần bù cố định: A(n) − (n+1)² = 11</text>
          <rect x="32" y="86" width="196" height="15" rx="4" fill="var(--card)" stroke="var(--border)"/>
          <rect x="32" y="86" width="${w11.toFixed(1)}" height="15" rx="4" fill="#d97706" opacity="0.85"/>

          <text x="32" y="123" font-size="9.1" font-weight="800" fill="${isSq ? '#10b981' : '#0ea5e9'}">Bước nhảy tới (n+2)²: 2n + 3 = ${gapNeed}</text>
          <rect x="32" y="131" width="196" height="15" rx="4" fill="var(--card)" stroke="var(--border)"/>
          <rect x="32" y="131" width="${wGap.toFixed(1)}" height="15" rx="4" fill="${isSq ? '#10b981' : (nv >= 5 ? '#e11d48' : '#0ea5e9')}" opacity="0.85"/>

          <text x="139" y="169" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${nv >= 5 ? `11 < ${gapNeed} ⇒ Kẹp chặt giữa ${nv + 1}² và ${nv + 2}²!` : (isSq ? `Khớp chính phương: 25 + 11 = 36 = 6²` : `11 > ${gapNeed} ⇒ Vượt qua (n+2)² = ${hiSq}`)}</text>
          ${miniGrid}
          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="${isSq ? '#10b981' : 'var(--fg)'}">n=${nv}: A=${A} (${isSq ? 'Chính phương 6²' : `${loRoot}² < ${A} < ${loRoot + 1}²`})</text>

          ${cardSvg(
            'PHÂN TÍCH ƯỚC & KẸP BÌNH PHƯƠNG',
            { t: 'A(n) = n² + 2n + 12 = (n + 1)² + 11', c: '#0ea5e9' },
            { t: st >= 1 ? 'k² − (n+1)² = 11 ⇔ (k−n−1)(k+n+1)=11' : 'Đặt A(n) = k² (k > n + 1)', c: '#d97706' },
            { t: st >= 2 ? '11 nguyên tố ⇒ k−n−1 = 1, k+n+1 = 11' : 'Xét các cặp ước dương của 11', c: '#7c3aed' },
            { t: st >= 3 ? 'Với n ≥ 5: (n+1)² < A(n) < (n+2)²' : 'Kiểm tra miền n lớn bằng kẹp bậc hai', c: '#e11d48' },
            { t: st >= 4 ? 'Hệ ước ⇒ 2(n + 1) = 10 ⇒ n = 4' : `Thử n = ${nv}: √A ≈ ${Math.sqrt(A).toFixed(3)}`, c: st >= 4 ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'Thử lại: 4² + 2·4 + 12 = 36 = 6² ✓' : 'Đối chiếu điều kiện n nguyên dương', c: 'var(--muted)' },
            st >= 4 ? 'Nghiệm duy nhất: n = 4' : `Bước ${st}/4: Khảo sát A(n) = k²`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-405b-info').innerHTML = isSq
          ? `<div><b>n = 4:</b> <code>(4 + 1)² + 11 = 25 + 11 = 36 = 6²</code> — vừa khít bình phương <code>(n + 2)²</code> vì <code>11 = 2n + 3</code> tại <code>n = 4</code>!</div>`
          : `<div><b>n = ${nv}:</b> <code>A(${nv}) = ${A}</code> nằm lơ lửng giữa <code>${loRoot}² = ${loRoot * loRoot}</code> và <code>${loRoot + 1}² = ${(loRoot + 1) * (loRoot + 1)}</code> (không chính phương).</div>`;
      }

      sl.oninput = function () { nv = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const mapN = [2, 3, 1, 6, 4];
        nv = mapN[st];
        sl.value = nv;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 6. 405-3: SÀNG ĐỒNG DƯ MOD 3 CHO 2ᵖ + p² NGUYÊN TỐ
  // ==========================================================================
  regVar(
    '405-3',
    'Sàng Đồng Dư Modulo 3 Cho Biểu Thức Số Nguyên Tố 2ᵖ + p²',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm tất cả các số nguyên tố <code>p</code> sao cho giá trị của <code>Q(p) = 2ᵖ + p²</code> cũng là một số nguyên tố.',
      '👣 <b>Bước 1/4:</b> Kiểm tra các nguyên tố nhỏ: <code>p = 2 ⇒ 2² + 2² = 8</code> (hợp số chẵn); <code>p = 3 ⇒ 2³ + 3² = 17</code> (số nguyên tố!).',
      '🔎 <b>Bước 2/4:</b> Với mọi nguyên tố <code>p &gt; 3</code>: vì <code>p</code> lẻ nên <code>2ᵖ ≡ (−1)ᵖ = −1 (mod 3)</code>, đồng thời <code>3 ∤ p</code> nên <code>p² ≡ 1 (mod 3)</code>.',
      '📐 <b>Bước 3/4:</b> Cộng vế theo vế: <code>2ᵖ + p² ≡ (−1) + 1 = 0 (mod 3)</code>; do <code>2ᵖ + p² &gt; 3</code> nên mọi <code>p &gt; 3</code> đều cho hợp số chia hết cho 3!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số nguyên tố duy nhất thỏa mãn đề bài là <b>p = 3</b> (<code>Q(3) = 17</code>)!'
    ],
    function (el) {
      const primes = [2, 3, 5, 7, 11, 13];
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-405c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Chọn số nguyên tố p: <b id="v33-405c-lbl" class="readout-mono">p = 5</b></span>
            <input id="v33-405c-sl" type="range" min="0" max="5" step="1" value="2" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-405c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-405c-svg');
      const sl = el.querySelector('#v33-405c-sl');
      let st = 0, idx = 2;

      function render() {
        const p = primes[idx];
        const twoP = Math.pow(2, p);
        const pSq = p * p;
        const Q = twoP + pSq;
        const r1 = twoP % 3, r2 = pSq % 3, rSum = Q % 3;
        const ok = isPrime(Q);
        el.querySelector('#v33-405c-lbl').textContent = `p = ${p} ⇒ 2^${p} + ${p}² = ${Q}`;

        let rows = '';
        primes.forEach((pr, i) => {
          const qv = Math.pow(2, pr) + pr * pr;
          const ry = 63 + i * 28.5;
          const sel = (i === idx);
          let txt = `p=${pr}: 2^${pr}+${pr}² = ${qv}`;
          let col = 'var(--fg)';
          let bg = sel ? 'rgba(14,165,233,0.12)' : 'var(--card)';
          let brd = sel ? '#0ea5e9' : 'var(--border)';

          if (st >= 1 && pr === 2) {
            txt = 'p=2: 4 + 4 = 8 = 2×4 (Chẵn, loại)';
            col = '#e11d48';
          } else if (st >= 1 && pr === 3) {
            txt = st >= 4 ? 'p=3: 8 + 9 = 17 (NGUYÊN TỐ ★)' : 'p=3: 8 + 9 = 17 (Nguyên tố ✓)';
            col = '#10b981';
            if (st >= 4) { bg = 'rgba(16,185,129,0.16)'; brd = '#10b981'; }
          } else if (st >= 3 && pr > 3) {
            txt = `p=${pr}: ${qv} = 3 × ${qv / 3} (⋮ 3, loại)`;
            col = '#d97706';
          }

          rows += `<rect x="28" y="${ry.toFixed(1)}" width="222" height="23" rx="5" fill="${bg}" stroke="${brd}" stroke-width="${sel ? '1.7' : '1'}"/>`;
          rows += `<text x="139" y="${(ry + 15.2).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="${col}">${txt}</text>`;
        });

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Sàng Đồng Dư Modulo 3 Cho Biểu Thức Q(p) = 2ᵖ + p²</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Đối chiếu số dư mod 3 trên dãy nguyên tố</text>
          ${rows}
          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">p=${p}: 2^p≡${r1}, p²≡${r2} ⇒ Tổng ≡ ${rSum} (mod 3)</text>

          ${cardSvg(
            ' BẤT BIẾN ĐỒNG DƯ MODULO 3',
            { t: 'Cần tìm p nguyên tố để 2ᵖ + p² nguyên tố', c: '#0ea5e9' },
            { t: st >= 1 ? 'p = 2 → 8 (loại); p = 3 → 17 (nhận)' : 'Thử trực tiếp tại biên p = 2 và p = 3', c: '#10b981' },
            { t: st >= 2 ? 'Với p > 3 lẻ: 2ᵖ ≡ (−1)ᵖ = −1 (mod 3)' : 'Xét số dư của lũy thừa 2ᵖ theo mod 3', c: '#7c3aed' },
            { t: st >= 2 ? 'Do 3 ∤ p ⇒ p ≡ ±1 ⇒ p² ≡ +1 (mod 3)' : 'Xét số dư bình phương p² theo mod 3', c: '#d97706' },
            { t: st >= 3 ? '2ᵖ + p² ≡ (−1) + 1 = 0 (mod 3) ∀p > 3' : `Đang soi p = ${p}: Q(${p}) = ${Q}`, c: st >= 3 ? '#e11d48' : 'var(--fg)' },
            { t: st >= 3 ? 'Vì 2ᵖ + p² > 3 nên luôn là hợp số!' : 'Tổng hai số dư triệt tiêu khi p > 3', c: 'var(--muted)' },
            st >= 4 ? 'Số nguyên tố duy nhất: p = 3' : `Bước ${st}/4: Phân tích mod 3`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-405c-info').innerHTML = ok
          ? `<div><b>p = 3:</b> <code>2³ + 3² = 8 + 9 = 17</code> (<code>p² ≡ 0 mod 3</code> nên thoát khỏi bẫy chia hết cho 3 ⇒ <b>Nguyên tố duy nhất!</b>).</div>`
          : `<div><b>p = ${p}:</b> <code>2^${p} = ${twoP} ≡ ${r1} (mod 3)</code>, <code>${p}² = ${pSq} ≡ ${r2} (mod 3)</code> ⇒ <code>Q(${p}) = ${Q} ${p === 2 ? '= 2 × 4' : `= 3 × ${Q / 3}`}</code> (Hợp số).</div>`;
      }

      sl.oninput = function () { idx = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const mapI = [2, 0, 3, 4, 1];
        idx = mapI[st];
        sl.value = idx;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 7. 405-4: KẸP ĐA THỨC BẬC BỐN P(n) = n⁴ + 2n³ + 2n² + 2n + 10
  // ==========================================================================
  regVar(
    '405-4',
    'Kẹp Đa Thức Bậc Bốn Giữa Hai Số Chính Phương Liên Tiếp',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tìm số nguyên dương <code>n</code> sao cho đa thức bậc bốn <code>P(n) = n⁴ + 2n³ + 2n² + 2n + 10</code> là một số chính phương.',
      '👣 <b>Bước 1/4:</b> Tách bình phương bậc hai dẫn đầu: <code>(n² + n)² = n⁴ + 2n³ + n²</code> ⇒ <code>P(n) = (n² + n)² + (n² + 2n + 10) &gt; (n² + n)²</code>.',
      '🔎 <b>Bước 2/4:</b> Đối chiếu bình phương kế tiếp: <code>(n² + n + 1)² = (n² + n)² + (2n² + 2n + 1)</code>.',
      '📐 <b>Bước 3/4:</b> Khi <code>n² + 2n + 10 &lt; 2n² + 2n + 1 ⇔ n² &gt; 9 ⇔ n ≥ 4</code>, <code>P(n)</code> bị kẹp chặt giữa <code>(n² + n)²</code> và <code>(n² + n + 1)²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử hữu hạn <code>n ∈ {1, 2, 3}</code> cho <code>P = {17, 54, 169}</code> ⇒ Duy nhất <b>n = 3</b> thỏa mãn (<code>P(3) = 169 = 13²</code>)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-405d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Chọn số nguyên dương n: <b id="v33-405d-lbl" class="readout-mono">n = 2</b></span>
            <input id="v33-405d-sl" type="range" min="1" max="8" step="1" value="2" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-405d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-405d-svg');
      const sl = el.querySelector('#v33-405d-sl');
      let st = 0, nv = 2;

      function render() {
        const M = nv * nv + nv;
        const d1 = nv * nv + 2 * nv + 10;
        const d2 = 2 * nv * nv + 2 * nv + 1;
        const P = M * M + d1;
        const rt = Math.round(Math.sqrt(P));
        const isSq = rt * rt === P;
        el.querySelector('#v33-405d-lbl').textContent = `n = ${nv} ⇒ P(${nv}) = ${P}`;

        const maxD = Math.max(d1, d2, 20);
        const w1 = (d1 / maxD) * 192;
        const w2 = (d2 / maxD) * 192;

        let cards = '';
        for (let i = 1; i <= 6; i++) {
          const mi = i * i + i;
          const pi = mi * mi + i * i + 2 * i + 10;
          const hit = (i === 3 && st >= 4);
          const trap = (i >= 4 && st >= 3);
          const gx = 26 + (i - 1) * 37.5;
          const col = hit ? '#10b981' : (trap ? '#e11d48' : (i === nv ? '#0ea5e9' : 'var(--muted)'));
          cards += `<rect x="${gx.toFixed(1)}" y="182" width="34" height="44" rx="5" fill="${hit ? 'rgba(16,185,129,0.16)' : 'var(--card)'}" stroke="${i === nv || hit ? col : 'var(--border)'}" stroke-width="${i === nv || hit ? '1.7' : '1'}"/>`;
          cards += `<text x="${(gx + 17).toFixed(1)}" y="198" text-anchor="middle" font-size="8.6" font-weight="800" fill="${col}">n=${i}</text>`;
          cards += `<text x="${(gx + 17).toFixed(1)}" y="218" text-anchor="middle" font-size="8.4" font-weight="900" fill="${col}">${pi}</text>`;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Kẹp Đa Thức Bậc Bốn P(n) Quanh Lõi Bình Phương (n² + n)²</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Đặt M = n² + n = ${M} (M² = ${M * M})</text>

          <text x="32" y="78" font-size="9.1" font-weight="800" fill="#d97706">Phần dư Δ₁ = n² + 2n + 10 = ${d1}</text>
          <rect x="32" y="86" width="196" height="15" rx="4" fill="var(--card)" stroke="var(--border)"/>
          <rect x="32" y="86" width="${w1.toFixed(1)}" height="15" rx="4" fill="#d97706" opacity="0.86"/>

          <text x="32" y="123" font-size="9.1" font-weight="800" fill="${isSq ? '#10b981' : '#7c3aed'}">Bước nhảy (M+1)² − M² = 2n²+2n+1 = ${d2}</text>
          <rect x="32" y="131" width="196" height="15" rx="4" fill="var(--card)" stroke="var(--border)"/>
          <rect x="32" y="131" width="${w2.toFixed(1)}" height="15" rx="4" fill="${isSq ? '#10b981' : (nv >= 4 ? '#e11d48' : '#7c3aed')}" opacity="0.86"/>

          <text x="139" y="169" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${nv >= 4 ? `Δ₁ < Δ₂ ⇒ ${M}² < P(${nv}) < ${M + 1}² (Loại!)` : (isSq ? `Δ₁ = Δ₂ = 25 ⇒ P(3) = (12+1)² = 169!` : `Δ₁ > Δ₂ ⇒ Kiểm tra trực tiếp P(${nv}) = ${P}`)}</text>
          ${cards}
          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="${isSq ? '#10b981' : 'var(--fg)'}">P(${nv}) = ${P} (${isSq ? '13² — Chính phương!' : 'Không chính phương'})</text>

          ${cardSvg(
            'KẸP BẬC BỐN GIỮA M² VÀ (M+1)²',
            { t: 'Đặt M = n² + n ⇒ M² = n⁴ + 2n³ + n²', c: '#0ea5e9' },
            { t: st >= 1 ? 'P(n) = M² + (n² + 2n + 10) > M²' : 'Tách phần dư bậc hai sau khi trừ M²', c: '#d97706' },
            { t: st >= 2 ? '(M + 1)² = M² + (2n² + 2n + 1)' : 'Khai triển bình phương kế tiếp (M+1)²', c: '#7c3aed' },
            { t: st >= 3 ? 'n²+2n+10 < 2n²+2n+1 ⇔ n² > 9 (n ≥ 4)' : 'So sánh phần dư Δ₁ với bước nhảy Δ₂', c: '#e11d48' },
            { t: st >= 4 ? 'Thử n=1→17, n=2→54, n=3→169=13²' : `Đang soi n = ${nv}: Δ₁ = ${d1}, Δ₂ = ${d2}`, c: st >= 4 ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'Tại n = 3: n² = 9 ⇒ P(3) = (M+1)² = 13²' : 'Chỉ cần xét các giá trị n ≤ 3', c: 'var(--muted)' },
            st >= 4 ? 'Nghiệm duy nhất: n = 3' : `Bước ${st}/4: Kẹp đa thức bậc bốn`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-405d-info').innerHTML = isSq
          ? `<div><b>n = 3:</b> <code>M = 12</code>, <code>Δ₁ = 25 = Δ₂</code> nên <code>P(3) = 12² + 25 = 169 = 13²</code> (chạm đúng biên trên <code>(M + 1)²</code>!).</div>`
          : `<div><b>n = ${nv}:</b> <code>M = ${M}</code>, <code>P(${nv}) = ${P}</code>, <code>√P ≈ ${Math.sqrt(P).toFixed(3)}</code> ${nv >= 4 ? `(bị kẹp chặt giữa <code>${M}² = ${M * M}</code> và <code>${M + 1}² = ${(M + 1) * (M + 1)}</code>)` : '(vượt qua <code>(M+1)²</code> nhưng thử trực tiếp không chính phương)'}.</div>`;
      }

      sl.oninput = function () { nv = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const mapN = [2, 1, 4, 5, 3];
        nv = mapN[st];
        sl.value = nv;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 8. 402-2: HAI BÁNH XE R₁ = 16, R₂ = 9 & VIÊN BI KHE GIỮA r = 144/49
  // ==========================================================================
  regVar(
    '402-2',
    'Mô Hình Ba Đường Tròn Tiếp Xúc Ngoài Cùng Tựa Trên Mặt Phẳng',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai đường tròn <code>R₁ = 16 cm</code>, <code>R₂ = 9 cm</code> tiếp xúc ngoài và cùng tiếp xúc mặt đất <code>d</code>; viên bi <code>r</code> tiếp xúc ngoài với cả hai và với <code>d</code>.',
      '👣 <b>Bước 1/4:</b> Trong hình thang vuông nối tâm <code>O₁O₂</code> (<code>O₁O₂ = 25</code>, hiệu bán kính <code>7</code>), đoạn tiếp tuyến chung trên mặt đất dài <code>AB = 2√(16 × 9) = 24 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Cộng đoạn tiếp điểm qua điểm tiếp xúc <code>C</code> của bi nhỏ: <code>2√(R₁r) + 2√(R₂r) = 2√(R₁R₂) ⇔ 1/√r = 1/√R₁ + 1/√R₂</code>!',
      '📐 <b>Bước 3/4:</b> Thay <code>R₁ = 16, R₂ = 9</code>: <code>1/√r = 1/4 + 1/3 = 7/12 ⇒ √r = 12/7</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bình phương hai vế thu được phân số tối giản <b>r = 144/49 cm</b> (<code>≈ 2.939 cm</code>)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-402b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Bán kính bánh xe phải R₂: <b id="v33-402b-lbl" class="readout-mono">R₂ = 9 cm</b></span>
            <input id="v33-402b-sl" type="range" min="4" max="25" step="1" value="9" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-402b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-402b-svg');
      const sl = el.querySelector('#v33-402b-sl');
      let st = 0, R2 = 9;
      const R1 = 16;

      function render() {
        const s1 = Math.sqrt(R1), s2 = Math.sqrt(R2);
        const sr = (s1 * s2) / (s1 + s2);
        const rv = sr * sr;
        const AB = 2 * s1 * s2;
        el.querySelector('#v33-402b-lbl').textContent = `R₂ = ${R2} cm`;

        const wReal = (s1 + s2) * (s1 + s2);
        const hReal = 2 * Math.max(R1, R2);
        const sc = Math.min(206 / wReal, 136 / hReal);
        const yd = 214;
        const leftX = 139 - (wReal * sc) / 2;
        const xA = leftX + R1 * sc;
        const xB = xA + AB * sc;
        const xC = xA + 2 * s1 * sr * sc;
        const r1p = R1 * sc, r2p = R2 * sc, rp = rv * sc;
        const y1 = yd - r1p, y2 = yd - r2p, yr = yd - rp;

        let guides = '';
        if (st >= 1) {
          guides += `<line x1="${xA.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${xB.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#d97706" stroke-width="1.6"/>`;
          guides += `<line x1="${xA.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${xB.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#d97706" stroke-dasharray="3 2" stroke-width="1.2"/>`;
          guides += `<line x1="${xA.toFixed(1)}" y1="${yd}" x2="${xA.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#0ea5e9" stroke-dasharray="3 2" stroke-width="1.1"/>`;
          guides += `<line x1="${xB.toFixed(1)}" y1="${yd}" x2="${xB.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.1"/>`;
        }
        if (st >= 2) {
          guides += `<line x1="${xA.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yr.toFixed(1)}" stroke="#10b981" stroke-width="1.3"/>`;
          guides += `<line x1="${xB.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yr.toFixed(1)}" stroke="#10b981" stroke-width="1.3"/>`;
        }

        const is9 = (R2 === 9);

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Ba Đường Tròn Đôi Một Tiếp Xúc Ngoài Trên Đường Thẳng d</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">R₁ = 16 cm, R₂ = ${R2} cm, AB = ${AB.toFixed(2)} cm</text>

          <line x1="26" y1="${yd}" x2="252" y2="${yd}" stroke="var(--fg)" stroke-width="1.8"/>
          <circle cx="${xA.toFixed(1)}" cy="${y1.toFixed(1)}" r="${r1p.toFixed(1)}" fill="rgba(14,165,233,0.09)" stroke="#0ea5e9" stroke-width="1.8"/>
          <circle cx="${xB.toFixed(1)}" cy="${y2.toFixed(1)}" r="${r2p.toFixed(1)}" fill="rgba(124,58,237,0.09)" stroke="#7c3aed" stroke-width="1.8"/>
          <circle cx="${xC.toFixed(1)}" cy="${yr.toFixed(1)}" r="${Math.max(rp, 3.2).toFixed(1)}" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/>
          ${guides}

          <circle cx="${xA.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.8" fill="#0ea5e9"/>
          <circle cx="${xB.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.8" fill="#7c3aed"/>
          <text x="${xA.toFixed(1)}" y="${(y1 - 6).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0ea5e9">O₁(16)</text>
          <text x="${xB.toFixed(1)}" y="${(y2 - 6).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#7c3aed">O₂(${R2})</text>

          <text x="${xA.toFixed(1)}" y="229" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0ea5e9">A</text>
          <text x="${xC.toFixed(1)}" y="229" text-anchor="middle" font-size="9.0" font-weight="900" fill="#10b981">C</text>
          <text x="${xB.toFixed(1)}" y="229" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">B</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${st === 0 ? `AB = 2√(R₁R₂) = ${AB.toFixed(2)} cm` : `r = ${is9 ? '144/49 ≈ 2.94' : rv.toFixed(3)} cm`}</text>

          ${cardSvg(
            'HỆ THỨC NGHỊCH ĐẢO CĂN DESCARTES',
            { t: 'Hai bánh xe: R₁ = 16 cm, R₂ = 9 cm', c: '#0ea5e9' },
            { t: st >= 1 ? 'Tiếp tuyến chung: AB = 2√(16·9) = 24' : 'Pythagoras trên hình thang vuông O₁ABO₂', c: '#d97706' },
            { t: st >= 2 ? 'AC + CB = AB ⇒ 1/√r = 1/√R₁ + 1/√R₂' : 'Tách tiếp điểm mặt đất AB = AC + CB', c: '#7c3aed' },
            { t: st >= 3 ? '1/√r = 1/4 + 1/3 = 7/12 ⇒ √r = 12/7' : 'Thay căn bậc hai √16 = 4 và √9 = 3', c: '#10b981' },
            { t: is9 ? 'Đang khóa chuẩn đề: R₁=16, R₂=9' : `Thăm dò R₂=${R2} ⇒ r ≈ ${rv.toFixed(3)} cm`, c: 'var(--fg)' },
            { t: st >= 4 ? 'Bình phương: r = (12/7)² = 144/49' : 'ƯCLN(144, 49) = 1 (phân số tối giản)', c: 'var(--muted)' },
            st >= 4 ? 'Bán kính bi nhỏ: r = 144/49' : `Bước ${st}/4: Giải bán kính khe giữa`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-402b-info').innerHTML = `<div><b>R₁ = 16, R₂ = ${R2}:</b> Đoạn tiếp điểm <code>AB = 2√(${R1}×${R2}) = ${AB.toFixed(2)} cm</code> | <code>1/√r = 1/4 + 1/√${R2}</code> ⇒ <b>r = ${is9 ? '144/49 ≈ 2.9388 cm' : `${rv.toFixed(4)} cm`}</b>.</div>`;
      }

      sl.oninput = function () { R2 = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        R2 = 9;
        sl.value = 9;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 9. 402-3: BÀI TOÁN NGƯỢC BIẾT r = 4, R₁ = 9 → TÌM BÁNH XE LỚN R₂ = 36
  // ==========================================================================
  regVar(
    '402-3',
    'Bài Toán Ngược Ba Đường Tròn Tiếp Xúc Từ Bán Kính Khe Giữa',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba đường tròn cùng phía đường thẳng <code>d</code>, đôi một tiếp xúc ngoài và cùng tiếp xúc <code>d</code>; biết bi nhỏ khe giữa <code>r = 4 cm</code> và bánh xe trái <code>R₁ = 9 cm</code>.',
      '👣 <b>Bước 1/4:</b> Từ hệ thức tiếp tuyến chung <code>1/√r = 1/√R₁ + 1/√R₂</code>, chuyển vế giải ngược: <code>1/√R₂ = 1/√r − 1/√R₁</code>.',
      '🔎 <b>Bước 2/4:</b> Thay các căn chính phương <code>√r = √4 = 2</code> và <code>√R₁ = √9 = 3</code>: <code>1/√R₂ = 1/2 − 1/3 = 1/6</code>!',
      '📐 <b>Bước 3/4:</b> Nghịch đảo hai vế thu được <code>√R₂ = 6</code> (kiểm tra tiếp đoạn mặt đất: <code>AC + CB = 12 + 24 = 36 = AB</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bình phương hai vế chốt bán kính bánh xe lớn còn lại là <b>R₂ = 36 cm</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-402c-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Dò thử bán kính lớn R₂: <b id="v33-402c-lbl" class="readout-mono">R₂ = 25 cm</b></span>
            <input id="v33-402c-sl" type="range" min="12" max="48" step="1" value="25" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-402c-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-402c-svg');
      const sl = el.querySelector('#v33-402c-sl');
      let st = 0, R2 = 25;
      const R1 = 9, targetR = 4;

      function render() {
        const s1 = 3, s2 = Math.sqrt(R2);
        const sr = (s1 * s2) / (s1 + s2);
        const rCalc = sr * sr;
        const hit = (R2 === 36);
        el.querySelector('#v33-402c-lbl').textContent = `R₂ = ${R2} cm ⇒ r = ${rCalc.toFixed(2)} cm`;

        const wReal = (s1 + s2) * (s1 + s2);
        const hReal = 2 * Math.max(R1, R2);
        const sc = Math.min(204 / wReal, 134 / hReal);
        const yd = 212;
        const leftX = 139 - (wReal * sc) / 2;
        const xA = leftX + R1 * sc;
        const xB = xA + 2 * s1 * s2 * sc;
        const xC = xA + 2 * s1 * sr * sc;
        const r1p = R1 * sc, r2p = R2 * sc, rp = rCalc * sc;
        const y1 = yd - r1p, y2 = yd - r2p, yr = yd - rp;

        let lines = '';
        if (st >= 1) {
          lines += `<line x1="${xA.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${xB.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#d97706" stroke-dasharray="4 2" stroke-width="1.4"/>`;
        }
        if (st >= 2) {
          lines += `<line x1="${xA.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yr.toFixed(1)}" stroke="#10b981" stroke-width="1.4"/>`;
          lines += `<line x1="${xB.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yr.toFixed(1)}" stroke="#10b981" stroke-width="1.4"/>`;
        }
        if (st >= 3) {
          lines += `<line x1="${xA.toFixed(1)}" y1="${yd + 4}" x2="${xB.toFixed(1)}" y2="${yd + 4}" stroke="#10b981" stroke-width="2"/>`;
        }

        const c2Col = hit ? '#10b981' : '#7c3aed';

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Giải Ngược Bán Kính Bánh Xe Lớn R₂ Từ Viên Bi Khe Giữa</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Cho R₁ = 9 cm, mục tiêu bi khe giữa r = 4 cm</text>

          <line x1="26" y1="${yd}" x2="252" y2="${yd}" stroke="var(--fg)" stroke-width="1.8"/>
          <circle cx="${xA.toFixed(1)}" cy="${y1.toFixed(1)}" r="${r1p.toFixed(1)}" fill="rgba(14,165,233,0.10)" stroke="#0ea5e9" stroke-width="1.8"/>
          <circle cx="${xB.toFixed(1)}" cy="${y2.toFixed(1)}" r="${r2p.toFixed(1)}" fill="${hit ? 'rgba(16,185,129,0.11)' : 'rgba(124,58,237,0.09)'}" stroke="${c2Col}" stroke-width="1.9"/>
          <circle cx="${xC.toFixed(1)}" cy="${yr.toFixed(1)}" r="${Math.max(rp, 3.2).toFixed(1)}" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.7"/>
          ${lines}

          <circle cx="${xA.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.6" fill="#0ea5e9"/>
          <circle cx="${xB.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.8" fill="${c2Col}"/>
          <text x="${xA.toFixed(1)}" y="${(y1 - r1p - 5).toFixed(1)}" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0ea5e9">O₁(9)</text>
          <text x="${xB.toFixed(1)}" y="${(y2 - 5).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="${c2Col}">O₂(${R2})</text>

          <text x="${xA.toFixed(1)}" y="229" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0ea5e9">A</text>
          <text x="${xC.toFixed(1)}" y="229" text-anchor="middle" font-size="9.0" font-weight="900" fill="#d97706">C</text>
          <text x="${xB.toFixed(1)}" y="229" text-anchor="middle" font-size="9.0" font-weight="800" fill="${c2Col}">B</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="${hit ? '#10b981' : 'var(--fg)'}">Thử R₂=${R2} ⇒ r=${rCalc.toFixed(2)} cm ${hit ? '(Khớp r = 4!)' : `(lệch ${(rCalc - targetR).toFixed(2)})`}</text>

          ${cardSvg(
            'GIẢI NGƯỢC PHƯƠNG TRÌNH CĂN',
            { t: 'Biết viên bi khe r = 4, bánh trái R₁ = 9', c: '#0ea5e9' },
            { t: st >= 1 ? 'Chuyển vế: 1/√R₂ = 1/√r − 1/√R₁' : 'Xuất phát từ 1/√r = 1/√R₁ + 1/√R₂', c: '#d97706' },
            { t: st >= 2 ? '1/√R₂ = 1/√4 − 1/√9 = 1/2 − 1/3 = 1/6' : 'Thế √4 = 2 và √9 = 3 vào vế phải', c: '#7c3aed' },
            { t: st >= 3 ? 'Nghịch đảo: √R₂ = 6 (AC=12, CB=24)' : 'Quy đồng mẫu số chung 2 × 3 = 6', c: '#10b981' },
            { t: hit ? 'Khớp tuyệt đối: r_khe = 4.00 cm ✓' : `Đang dò R₂ = ${R2} ⇒ r_khe = ${rCalc.toFixed(2)} cm`, c: hit ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'Bình phương: R₂ = 6² = 36 cm' : 'Kéo thanh trượt R₂ để r chạm mốc 4.00', c: 'var(--muted)' },
            st >= 4 ? 'Bán kính cần tìm: R₂ = 36 cm' : `Bước ${st}/4: Truy ngược bán kính R₂`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-402c-info').innerHTML = hit
          ? `<div><b>Khớp chuẩn R₂ = 36 cm:</b> <code>1/√9 + 1/√36 = 1/3 + 1/6 = 1/2 = 1/√4</code> ⇒ Viên bi khe giữa vừa khít <b>r = 4 cm</b>!</div>`
          : `<div>Với <code>R₁ = 9, R₂ = ${R2}</code> thì viên bi lọt khe có bán kính <code>r = ${rCalc.toFixed(3)} cm ≠ 4 cm</code> (${R2 < 36 ? 'cần tăng R₂ lớn hơn' : 'cần giảm R₂ nhỏ hơn'}).</div>`;
      }

      sl.oninput = function () { R2 = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const mapR = [25, 20, 30, 36, 36];
        R2 = mapR[st];
        sl.value = R2;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 10. 402-4: CHUỖI ĐƯỜNG TRÒN FORD THẾ HỆ 2 — r₂ = 36/49 (p + q = 85)
  // ==========================================================================
  regVar(
    '402-4',
    'Chuỗi Đường Tròn Tiếp Xúc Đệ Quy Apollonius – Ford Thế Hệ Hai',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai bánh xe <code>R₁ = 9 cm, R₂ = 4 cm</code> trên mặt đất <code>d</code> tạo khe chứa viên bi thế hệ 1 là <code>r₁ = 36/25 cm</code>.',
      '👣 <b>Bước 1/4:</b> Đặt tiếp viên bi thế hệ 2 (<code>r₂ = p/q</code>) lọt vào khe hẹp giữa bánh xe <code>R₁ = 9</code>, viên bi <code>r₁ = 36/25</code> và mặt đất <code>d</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng lặp lại hệ thức nghịch đảo căn cho cặp tiếp xúc <code>(R₁, r₁)</code>: <code>1/√r₂ = 1/√R₁ + 1/√r₁ = 1/√9 + 1/√(36/25)</code>!',
      '📐 <b>Bước 3/4:</b> Khai căn phân số gọn đẹp: <code>1/√r₂ = 1/3 + 5/6 = 7/6 ⇒ √r₂ = 6/7 ⇒ r₂ = 36/49 cm</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phân số <code>36/49</code> tối giản (<code>ƯCLN(36, 49) = 1</code>) ⇒ Tổng tử và mẫu <b>p + q = 36 + 49 = 85</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-402d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Độ phóng đại kính lúp khe hẹp: <b id="v33-402d-lbl" class="readout-mono">Zoom ×3.0</b></span>
            <input id="v33-402d-sl" type="range" min="20" max="55" step="5" value="30" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-402d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-402d-svg');
      const sl = el.querySelector('#v33-402d-sl');
      let st = 0, zoom = 3.0;

      function render() {
        el.querySelector('#v33-402d-lbl').textContent = `Zoom ×${zoom.toFixed(1)}`;

        // Top overview (y = 58..136): R1=9, R2=4, r1=36/25=1.44, r2=36/49=0.7347
        const scTop = 4.0; // H_max = 18*4 = 72 px
        const yTopD = 133;
        const xA1 = 78; // R1=9 => r=36 px, left=42
        const xB1 = xA1 + 12 * scTop; // AB = 2*3*2 = 12 => xB1 = 126... wait let's use scTop = 4.1, xA1 = 84 => left=47, xB1 = 84 + 49.2 = 133.2? Even wider: scTop = 4.15, xA1 = 92, xB1 = 92 + 49.8 = 141.8, right = 141.8 + 16.6 = 158.4
        const sc1 = 4.1;
        const x1 = 95, x2 = x1 + 12 * sc1; // 95 and 144.2
        const xR1 = x1 + (36 / 5) * sc1; // AC1 = 2*3*(6/5) = 7.2 => 95 + 29.52 = 124.5
        const xR2 = x1 + (36 / 7) * sc1; // AC2 = 2*3*(6/7) = 36/7 => 95 + 21.09 = 116.1

        // Bottom Magnifier Inset (x=28..250, y=146..234), ground at y=224
        const zSc = 4.1 * zoom;
        const yInD = 224;
        const inAx = 58; // anchor contact A at x=58 inside inset
        const inR1 = 9 * zSc;
        const inr1 = 1.44 * zSc, inx1 = inAx + 7.2 * zSc;
        const inr2 = (36 / 49) * zSc, inx2 = inAx + (36 / 7) * zSc;

        let r2SvgTop = '';
        let r2SvgIn = '';
        if (st >= 1) {
          r2SvgTop = `<circle cx="${xR2.toFixed(1)}" cy="${(yTopD - (36 / 49) * sc1).toFixed(1)}" r="${Math.max((36 / 49) * sc1, 2.6).toFixed(1)}" fill="#e11d48"/>`;
          r2SvgIn = `<circle cx="${inx2.toFixed(1)}" cy="${(yInD - inr2).toFixed(1)}" r="${inr2.toFixed(1)}" fill="rgba(225,29,72,0.24)" stroke="#e11d48" stroke-width="1.8"/>`;
        }
        if (st >= 2) {
          r2SvgIn += `<line x1="${inAx.toFixed(1)}" y1="${(yInD - inR1).toFixed(1)}" x2="${inx2.toFixed(1)}" y2="${(yInD - inr2).toFixed(1)}" stroke="#e11d48" stroke-dasharray="3 2" stroke-width="1.2"/>`;
          r2SvgIn += `<line x1="${inx1.toFixed(1)}" y1="${(yInD - inr1).toFixed(1)}" x2="${inx2.toFixed(1)}" y2="${(yInD - inr2).toFixed(1)}" stroke="#e11d48" stroke-width="1.3"/>`;
        }

        svg.innerHTML = `
          <defs>
            <clipPath id="v33-402d-clip"><rect x="28" y="147" width="222" height="86" rx="7"/></clipPath>
          </defs>
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đệ Quy Chuỗi Đường Tròn Ford – Apollonius Thế Hệ 2</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Toàn cảnh R₁=9, R₂=4, r₁=36/25 &amp; Khe r₂</text>

          <line x1="34" y1="${yTopD}" x2="244" y2="${yTopD}" stroke="var(--fg)" stroke-width="1.4"/>
          <circle cx="${x1}" cy="${(yTopD - 9 * sc1).toFixed(1)}" r="${(9 * sc1).toFixed(1)}" fill="rgba(14,165,233,0.09)" stroke="#0ea5e9" stroke-width="1.6"/>
          <circle cx="${x2.toFixed(1)}" cy="${(yTopD - 4 * sc1).toFixed(1)}" r="${(4 * sc1).toFixed(1)}" fill="rgba(124,58,237,0.09)" stroke="#7c3aed" stroke-width="1.6"/>
          <circle cx="${xR1.toFixed(1)}" cy="${(yTopD - 1.44 * sc1).toFixed(1)}" r="${(1.44 * sc1).toFixed(1)}" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.5"/>
          ${r2SvgTop}
          <circle cx="${xR2.toFixed(1)}" cy="${(yTopD - 4).toFixed(1)}" r="12" fill="none" stroke="#d97706" stroke-dasharray="3 2" stroke-width="1.3"/>
          <text x="48" y="98" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0ea5e9">R₁=9</text>
          <text x="184" y="114" text-anchor="middle" font-size="8.9" font-weight="800" fill="#7c3aed">R₂=4</text>

          <rect x="28" y="147" width="222" height="86" rx="7" fill="var(--card)" stroke="#d97706" stroke-width="1.3"/>
          <g clip-path="url(#v33-402d-clip)">
            <line x1="28" y1="${yInD}" x2="250" y2="${yInD}" stroke="var(--fg)" stroke-width="1.7"/>
            <circle cx="${inAx}" cy="${(yInD - inR1).toFixed(1)}" r="${inR1.toFixed(1)}" fill="rgba(14,165,233,0.08)" stroke="#0ea5e9" stroke-width="1.8"/>
            <circle cx="${inx1.toFixed(1)}" cy="${(yInD - inr1).toFixed(1)}" r="${inr1.toFixed(1)}" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
            ${r2SvgIn}
          </g>
          <text x="139" y="161" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">Kính lúp ×${zoom.toFixed(1)} tại khe (R₁ = 9, r₁ = 36/25)</text>
          <text x="206" y="184" text-anchor="middle" font-size="8.7" font-weight="800" fill="#10b981">r₁=36/25</text>
          <text x="86" y="184" text-anchor="middle" font-size="8.7" font-weight="900" fill="#e11d48">${st >= 3 ? 'r₂=36/49' : (st >= 1 ? 'Bi r₂' : 'Khe trống')}</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${st >= 3 ? '1/√r₂ = 1/3 + 5/6 = 7/6 ⇒ r₂ = 36/49' : '1/√r₁ = 1/3 + 1/2 = 5/6 ⇒ r₁ = 36/25'}</text>

          ${cardSvg(
            'ĐỆ QUY LƯỚI ĐƯỜNG TRÒN FORD',
            { t: 'Thế hệ 1: R₁=9, R₂=4 ⇒ r₁ = 36/25', c: '#0ea5e9' },
            { t: st >= 1 ? 'Thả bi r₂ vào khe giữa R₁ và r₁' : 'Xét khe hẹp bên trái viên bi r₁', c: '#e11d48' },
            { t: st >= 2 ? '1/√r₂ = 1/√R₁ + 1/√r₁' : 'Áp dụng lặp định lý nghịch đảo căn', c: '#d97706' },
            { t: st >= 3 ? '1/√r₂ = 1/3 + 5/6 = 7/6 ⇒ √r₂ = 6/7' : 'Thay √9 = 3 và √(36/25) = 6/5', c: '#7c3aed' },
            { t: st >= 3 ? 'Bình phương: r₂ = 36/49 (tối giản)' : `Đang soi kính lúp độ phóng ×${zoom.toFixed(1)}`, c: st >= 3 ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'p = 36, q = 49 (ƯCLN=1) ⇒ p+q = 85' : 'Đối chiếu điều kiện phân số tối giản p/q', c: st >= 4 ? '#10b981' : 'var(--muted)' },
            st >= 4 ? 'Tổng tử và mẫu: p + q = 85' : `Bước ${st}/4: Đệ quy viên bi thế hệ 2`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-402d-info').innerHTML = st === 0
          ? `<div><b>Thế hệ 1:</b> <code>r₁ = 36/25 = 1.44 cm</code>. Kéo thanh trượt <b>Zoom</b> để phóng đại khe hẹp giữa bánh xe <code>R₁ = 9</code> và viên bi <code>r₁</code>!</div>`
          : `<div><b>Thế hệ 2:</b> <code>1/√r₂ = 1/3 + 5/6 = 7/6 ⇒ r₂ = 36/49 ≈ 0.7347 cm</code> (tiếp điểm cách A đúng <code>2·3·(6/7) = 36/7 ≈ 5.14 cm</code>) ${st >= 4 ? '⇒ <b>p + q = 85</b>!' : ''}.</div>`;
      }

      sl.oninput = function () { zoom = parseInt(sl.value, 10) / 10; render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const zMap = [2.5, 3.0, 3.5, 4.0, 4.5];
        zoom = zMap[st];
        sl.value = Math.round(zoom * 10);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 11. 407-2: HAI ĐƯỜNG TRÒN CẮT NHAU THEO DÂY CHUNG AB = 30 — k = 325
  // ==========================================================================
  regVar(
    '407-2',
    'Hai Đường Tròn Cắt Nhau Theo Dây Cung Chung & Đường Nối Tâm',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đường tròn <code>(O)</code> diện tích <code>625π cm²</code> cắt đường tròn <code>(S)</code> tại <code>A, B</code> với dây chung <code>AB = 30 cm</code>; tâm <code>S</code> thuộc đoạn <code>OM</code> và <code>OS = 10 cm</code>.',
      '👣 <b>Bước 1/4:</b> Từ <code>πR² = 625π</code> suy ra <code>OA = R = 25 cm</code>; đường nối tâm vuông góc dây chung tại trung điểm <code>M</code> nên <code>AM = 15 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Trong tam giác vuông <code>△OAM</code> (bộ Pythagoras <code>15–20–25</code>): <code>OM = √(25² − 15²) = 20 cm</code>.',
      '📐 <b>Bước 3/4:</b> Vì <code>S</code> nằm trên đoạn thẳng <code>OM</code> và <code>OS = 10 cm</code> nên <code>SM = OM − OS = 20 − 10 = 10 cm</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong <code>△SAM</code> vuông tại <code>M</code>: <code>r² = SM² + AM² = 10² + 15² = 325 ⇒ S_(S) = 325π</code> (<b>k = 325</b>)!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-407b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Khoảng cách hai tâm OS: <b id="v33-407b-lbl" class="readout-mono">OS = 10 cm</b></span>
            <input id="v33-407b-sl" type="range" min="4" max="17" step="1" value="10" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-407b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-407b-svg');
      const sl = el.querySelector('#v33-407b-sl');
      let st = 0, osVal = 10;

      // Exact scale: sc = 2.45 px/cm, O=(90, 146), R=25 => 61.25px, M=(139, 146), A=(139, 109.25), B=(139, 182.75)
      const sc = 2.45;
      const Ox = 90, Oy = 146;
      const Mx = Ox + 20 * sc, My = 146;
      const Ax = Mx, Ay = My - 15 * sc;
      const Bx = Mx, By = My + 15 * sc;
      const Rpx = 25 * sc;

      function render() {
        const smVal = 20 - osVal;
        const rSq = smVal * smVal + 225;
        const rPx = Math.sqrt(rSq) * sc;
        const Sx = Ox + osVal * sc, Sy = 146;
        const is10 = (osVal === 10);
        el.querySelector('#v33-407b-lbl').textContent = `OS = ${osVal} cm`;

        let tri = '';
        if (st >= 1) {
          tri += `<line x1="${Ox}" y1="${Oy}" x2="${Ax.toFixed(1)}" y2="${Ay.toFixed(1)}" stroke="#0ea5e9" stroke-width="1.6"/>`;
          tri += `<rect x="${(Mx - 6).toFixed(1)}" y="${(My - 6).toFixed(1)}" width="6" height="6" fill="none" stroke="var(--muted)" stroke-width="1"/>`;
        }
        if (st >= 2) {
          tri += `<polygon points="${Ox},${Oy} ${Mx.toFixed(1)},${My} ${Ax.toFixed(1)},${Ay.toFixed(1)}" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" stroke-width="1.4"/>`;
        }
        if (st >= 3) {
          tri += `<line x1="${Sx.toFixed(1)}" y1="${Sy}" x2="${Mx.toFixed(1)}" y2="${My}" stroke="#d97706" stroke-width="2.4"/>`;
        }
        if (st >= 4) {
          tri += `<polygon points="${Sx.toFixed(1)},${Sy} ${Mx.toFixed(1)},${My} ${Ax.toFixed(1)},${Ay.toFixed(1)}" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.8"/>`;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Hai Đường Tròn (O) &amp; (S) Cắt Nhau Theo Dây AB = 30</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">S_(O) = 625π (R = 25), AB = 30, OS = ${osVal}</text>

          <circle cx="${Ox}" cy="${Oy}" r="${Rpx.toFixed(1)}" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="1.8"/>
          <circle cx="${Sx.toFixed(1)}" cy="${Sy}" r="${rPx.toFixed(1)}" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="1.8"/>
          ${tri}
          <line x1="${Ox}" y1="${Oy}" x2="${Mx.toFixed(1)}" y2="${My}" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="${Ax.toFixed(1)}" y1="${Ay.toFixed(1)}" x2="${Bx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="#e11d48" stroke-width="2.0"/>

          <circle cx="${Ox}" cy="${Oy}" r="3.2" fill="#0ea5e9"/>
          <circle cx="${Sx.toFixed(1)}" cy="${Sy}" r="3.4" fill="#7c3aed"/>
          <circle cx="${Mx.toFixed(1)}" cy="${My}" r="3.0" fill="var(--fg)"/>
          <circle cx="${Ax.toFixed(1)}" cy="${Ay.toFixed(1)}" r="3.3" fill="#e11d48"/>
          <circle cx="${Bx.toFixed(1)}" cy="${By.toFixed(1)}" r="3.3" fill="#e11d48"/>

          <text x="${Ox - 8}" y="${Oy + 4}" text-anchor="end" font-size="9.5" font-weight="900" fill="#0ea5e9">O</text>
          <text x="${Sx.toFixed(1)}" y="${Sy + 18}" text-anchor="middle" font-size="9.4" font-weight="900" fill="#7c3aed">S</text>
          <text x="${(Mx + 8).toFixed(1)}" y="${My + 4}" text-anchor="start" font-size="9.4" font-weight="800" fill="var(--fg)">M</text>
          <text x="${Ax.toFixed(1)}" y="${(Ay - 9).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#e11d48">A</text>
          <text x="${Bx.toFixed(1)}" y="${(By + 16).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#e11d48">B</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${st === 0 ? `Dây chung AB = 30 cm, OS = ${osVal} cm` : `SM = ${smVal} cm ⇒ r² = ${smVal}² + 15² = ${rSq}`}</text>

          ${cardSvg(
            'TRUNG TRỰC DÂY CUNG CHUNG',
            { t: 'S_(O) = 625π ⇒ Bán kính OA = R = 25', c: '#0ea5e9' },
            { t: st >= 1 ? 'OM ⊥ AB tại trung điểm M ⇒ AM = 15' : 'Tính nửa dây chung AM = AB / 2', c: '#e11d48' },
            { t: st >= 2 ? '△OAM vuông: OM = √(25²−15²) = 20' : 'Áp dụng Pythagoras trong △OAM', c: '#0ea5e9' },
            { t: st >= 3 ? `S ∈ OM ⇒ SM = 20 − ${osVal} = ${smVal} cm` : 'Xác định khoảng cách từ tâm S tới dây', c: '#d97706' },
            { t: st >= 4 ? '△SAM vuông: r² = 10² + 15² = 325' : (st >= 1 ? `Với OS = ${osVal}: SM = ${smVal} cm` : 'Thay đổi OS để quan sát bán kính (S)'), c: st >= 4 ? '#10b981' : 'var(--fg)' },
            { t: is10 ? 'Khóa chuẩn đề MATHCOUNTS: OS = 10' : 'Kéo OS về 10 cm để khớp giả thiết đề', c: 'var(--muted)' },
            st >= 4 ? 'Hệ số diện tích: k = 325' : `Bước ${st}/4: Giải tam giác vuông nối tâm`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-407b-info').innerHTML = st === 0
          ? `<div><b>Khởi tạo:</b> <code>AB = 30 cm</code>, <code>S_(O) = 625π cm²</code>, tâm <code>S</code> nằm trên đoạn <code>OM</code> cách <code>O</code> một đoạn <code>OS = ${osVal} cm</code>.</div>`
          : `<div><b>OS = ${osVal} cm:</b> Vì <code>OM = 20 cm</code> nên <code>SM = 20 − ${osVal} = ${smVal} cm</code> ⇒ <code>S_(S) = (${smVal}² + 15²)π = <b>${rSq}π cm²</b></code>.</div>`;
      }

      sl.oninput = function () { osVal = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        osVal = 10;
        sl.value = 10;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 12. 407-4: CON DAO THỢ GIÀY ARBELOS CỦA ARCHIMEDES — S = 10π (k = 10)
  // ==========================================================================
  regVar(
    '407-4',
    'Hình Lưỡi Liềm Arbelos Của Archimedes & Đường Tròn Đẳng Diện',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trên đoạn <code>AB = 14 cm</code> lấy <code>C</code> với <code>AC = 10 cm, CB = 4 cm</code>; dựng nửa đường tròn đường kính <code>AB</code> khoét hai nửa đường tròn đường kính <code>AC, CB</code>.',
      '👣 <b>Bước 1/4:</b> Ba bán kính tương ứng là <code>R = 7 cm</code>, <code>r₁ = 5 cm</code>, <code>r₂ = 2 cm</code> (luôn thỏa mãn bất biến cộng tuyến <code>R = r₁ + r₂</code>).',
      '🔎 <b>Bước 2/4:</b> Khai triển hiệu bình phương: <code>R² − r₁² − r₂² = (r₁ + r₂)² − r₁² − r₂² = 2·r₁·r₂</code>!',
      '📐 <b>Bước 3/4:</b> Diện tích miền Arbelos: <code>S = ½π(2·r₁·r₂) = π·r₁·r₂</code> — đúng bằng diện tích hình tròn đường kính <code>CD ⊥ AB</code> của Archimedes!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thay <code>r₁ = 5, r₂ = 2</code> thu được <code>S = π × 5 × 2 = 10π cm²</code> ⇒ <b>k = 10</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-407d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Dịch điểm chia C (đoạn AC): <b id="v33-407d-lbl" class="readout-mono">AC = 10 cm, CB = 4 cm</b></span>
            <input id="v33-407d-sl" type="range" min="2" max="12" step="1" value="10" class="ctrl-slider" style="max-width:185px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-407d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-407d-svg');
      const sl = el.querySelector('#v33-407d-sl');
      let st = 0, ac = 10;

      // AB = 14 cm => 210 px (15 px/cm), xA=34, xB=244, y0=198
      const sc = 15, xA = 34, xB = 244, y0 = 198, Rpx = 105;

      function render() {
        const cb = 14 - ac;
        const r1 = ac / 2, r2 = cb / 2;
        const kVal = r1 * r2;
        const xC = xA + ac * sc;
        const r1p = r1 * sc, r2p = r2 * sc;
        const cdLen = Math.sqrt(ac * cb);
        const cdPx = cdLen * sc;
        const yD = y0 - cdPx;
        const is10 = (ac === 10);

        el.querySelector('#v33-407d-lbl').textContent = `AC = ${ac} cm, CB = ${cb} cm`;

        const arbPath = `M ${xA} ${y0} A ${Rpx} ${Rpx} 0 0 1 ${xB} ${y0} A ${r2p.toFixed(1)} ${r2p.toFixed(1)} 0 0 0 ${xC.toFixed(1)} ${y0} A ${r1p.toFixed(1)} ${r1p.toFixed(1)} 0 0 0 ${xA} ${y0} Z`;

        let archExtra = '';
        if (st >= 1) {
          const o1 = (xA + xC) / 2, o2 = (xC + xB) / 2;
          archExtra += `<circle cx="${o1.toFixed(1)}" cy="${y0}" r="2.6" fill="#d97706"/>`;
          archExtra += `<circle cx="${o2.toFixed(1)}" cy="${y0}" r="2.6" fill="#7c3aed"/>`;
        }
        if (st >= 3) {
          const cyArch = (y0 + yD) / 2, rArch = cdPx / 2;
          archExtra += `<circle cx="${xC.toFixed(1)}" cy="${cyArch.toFixed(1)}" r="${rArch.toFixed(1)}" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-dasharray="4 2" stroke-width="1.8"/>`;
          archExtra += `<line x1="${xC.toFixed(1)}" y1="${y0}" x2="${xC.toFixed(1)}" y2="${yD.toFixed(1)}" stroke="#10b981" stroke-width="2.0"/>`;
          archExtra += `<circle cx="${xC.toFixed(1)}" cy="${yD.toFixed(1)}" r="3.3" fill="#10b981"/>`;
          archExtra += `<text x="${xC.toFixed(1)}" y="${(yD - 7).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="900" fill="#10b981">D</text>`;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Con Dao Thợ Giày Arbelos Archimedes (Đường Kính 14)</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">AB = 14 cm, AC = ${ac} cm, CB = ${cb} cm</text>

          <path d="${arbPath}" fill="${st >= 4 ? 'rgba(16,185,129,0.22)' : 'rgba(14,165,233,0.18)'}" stroke="#0ea5e9" stroke-width="1.9"/>
          <line x1="${xA}" y1="${y0}" x2="${xC.toFixed(1)}" y2="${y0}" stroke="#d97706" stroke-width="2.0"/>
          <line x1="${xC.toFixed(1)}" y1="${y0}" x2="${xB}" y2="${y0}" stroke="#7c3aed" stroke-width="2.0"/>
          ${archExtra}

          <circle cx="${xA}" cy="${y0}" r="3.2" fill="var(--fg)"/>
          <circle cx="${xC.toFixed(1)}" cy="${y0}" r="3.4" fill="#e11d48"/>
          <circle cx="${xB}" cy="${y0}" r="3.2" fill="var(--fg)"/>

          <text x="${xA}" y="216" text-anchor="middle" font-size="9.4" font-weight="900" fill="var(--fg)">A</text>
          <text x="${xC.toFixed(1)}" y="216" text-anchor="middle" font-size="9.4" font-weight="900" fill="#e11d48">C</text>
          <text x="${xB}" y="216" text-anchor="middle" font-size="9.4" font-weight="900" fill="var(--fg)">B</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${st === 0 ? `R = 7, r₁ = ${r1}, r₂ = ${r2} (R = r₁ + r₂)` : `S_Arbelos = π·r₁·r₂ = ${kVal}π cm²`}</text>

          ${cardSvg(
            'ĐỊNH LÝ ARBELOS ARCHIMEDES',
            { t: 'AB = 14, AC = 10, CB = 4 (cùng phía)', c: '#0ea5e9' },
            { t: st >= 1 ? 'Bán kính: R = 7, r₁ = 5, r₂ = 2' : 'Tính bán kính 3 nửa hình tròn R, r₁, r₂', c: '#d97706' },
            { t: st >= 2 ? 'R²−r₁²−r₂² = (r₁+r₂)²−r₁²−r₂² = 2r₁r₂' : 'Rút gọn hiệu diện tích ½π(R² − r₁² − r₂²)', c: '#7c3aed' },
            { t: st >= 3 ? 'S_Arbelos = π·r₁·r₂ = S_(đường kính CD)' : 'Kẻ dây CD ⊥ AB (CD² = AC · CB = 4r₁r₂)', c: '#10b981' },
            { t: is10 ? 'Đang khóa chuẩn đề: r₁ = 5, r₂ = 2' : `Thăm dò AC=${ac}, CB=${cb} ⇒ S = ${kVal}π`, c: 'var(--fg)' },
            { t: st >= 4 ? 'S = π × 5 × 2 = 10π cm² ⇒ k = 10' : 'Cực đại đạt 12.25π khi C là trung điểm AB', c: st >= 4 ? '#10b981' : 'var(--muted)' },
            st >= 4 ? 'Giá trị nguyên cần tìm: k = 10' : `Bước ${st}/4: Biến đổi diện tích Arbelos`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-407d-info').innerHTML = st === 0
          ? `<div><b>Khởi tạo:</b> Miền lưỡi liềm Arbelos giới hạn bởi 3 nửa đường tròn đường kính <code>AB = 14</code>, <code>AC = ${ac}</code>, <code>CB = ${cb}</code>.</div>`
          : `<div><b>AC = ${ac}, CB = ${cb}:</b> <code>r₁ = ${r1}, r₂ = ${r2}</code>, dây vuông góc <code>CD = √(${ac}×${cb}) ≈ ${cdLen.toFixed(2)} cm</code> ⇒ <b>S_Arbelos = π·(CD/2)² = ${kVal}π cm²</b>!</div>`;
      }

      sl.oninput = function () { ac = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        ac = 10;
        sl.value = 10;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 13. 404-2: BÁN KÍNH NGOẠI TIẾP TAM GIÁC 13–14–15 — R = 65/8
  // ==========================================================================
  regVar(
    '404-2',
    'Đường Tròn Ngoại Tiếp Tam Giác 13–14–15 & Đường Kính Đồng Dạng',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> có ba cạnh <code>AB = 13, BC = 14, CA = 15</code> nội tiếp đường tròn <code>(O, R)</code>.',
      '👣 <b>Bước 1/4:</b> Nửa chu vi <code>p = 21</code> ⇒ Công thức Heron <code>S = √(21·8·7·6) = 84</code> ⇒ Đường cao <code>AD = 2S / 14 = 12</code> (ghép hai tam giác vuông <code>5–12–13</code> và <code>9–12–15</code>).',
      '🔎 <b>Bước 2/4:</b> Kẻ đường kính <code>AK = 2R</code> của <code>(O)</code>: hai tam giác vuông <code>△ABD</code> (vuông tại <code>D</code>) và <code>△AKC</code> (vuông tại <code>C</code>) đồng dạng vì <code>∠ABD = ∠AKC</code>!',
      '📐 <b>Bước 3/4:</b> Tỉ số đồng dạng vàng: <code>AB / AK = AD / AC ⇔ 2R = (AB · AC) / AD = (13 × 15) / 12 = 65/4</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chia đôi đường kính thu được bán kính ngoại tiếp <b>R = 65/8 = 8.125</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-404b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử đường cao AD = h (đáy 5+9=14): <b id="v33-404b-lbl" class="readout-mono">h = 12</b></span>
            <input id="v33-404b-sl" type="range" min="8" max="15" step="1" value="12" class="ctrl-slider" style="max-width:190px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-404b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-404b-svg');
      const sl = el.querySelector('#v33-404b-sl');
      let st = 0, hv = 12;

      // D(0,0), B(-5,0), C(9,0), A(0,hv) => X(x) = 122 + 6.4*x, Y(y) = 176 - 6.4*y
      const sc = 6.4;
      const X = x => 122 + x * sc;
      const Y = y => 176 - y * sc;

      function render() {
        const ab = Math.hypot(5, hv), ac = Math.hypot(9, hv);
        const xO = 2, yO = (hv * hv - 45) / (2 * hv);
        const Rval = (ab * ac) / (2 * hv);
        const xK = 4, yK = -45 / hv;
        const is12 = (hv === 12);

        el.querySelector('#v33-404b-lbl').textContent = `h = ${hv} (AB=${is12 ? '13' : ab.toFixed(2)}, AC=${is12 ? '15' : ac.toFixed(2)})`;

        let overlay = '';
        if (st >= 1) {
          overlay += `<line x1="${X(0).toFixed(1)}" y1="${Y(hv).toFixed(1)}" x2="${X(0).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="#d97706" stroke-width="1.8"/>`;
          overlay += `<rect x="${X(0).toFixed(1)}" y="${(Y(0) - 6).toFixed(1)}" width="6" height="6" fill="none" stroke="#d97706" stroke-width="1"/>`;
        }
        if (st >= 2) {
          overlay += `<polygon points="${X(-5).toFixed(1)},${Y(0).toFixed(1)} ${X(0).toFixed(1)},${Y(0).toFixed(1)} ${X(0).toFixed(1)},${Y(hv).toFixed(1)}" fill="rgba(217,119,6,0.13)"/>`;
          overlay += `<polygon points="${X(0).toFixed(1)},${Y(hv).toFixed(1)} ${X(xK).toFixed(1)},${Y(yK).toFixed(1)} ${X(9).toFixed(1)},${Y(0).toFixed(1)}" fill="rgba(124,58,237,0.11)" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.3"/>`;
          overlay += `<line x1="${X(0).toFixed(1)}" y1="${Y(hv).toFixed(1)}" x2="${X(xK).toFixed(1)}" y2="${Y(yK).toFixed(1)}" stroke="#e11d48" stroke-width="1.8"/>`;
          overlay += `<circle cx="${X(xK).toFixed(1)}" cy="${Y(yK).toFixed(1)}" r="3.2" fill="#e11d48"/>`;
          overlay += `<text x="${(X(xK) + 8).toFixed(1)}" y="${(Y(yK) + 11).toFixed(1)}" text-anchor="start" font-size="9.2" font-weight="900" fill="#e11d48">K</text>`;
        }
        if (st >= 3) {
          overlay += `<line x1="${X(xO).toFixed(1)}" y1="${Y(yO).toFixed(1)}" x2="${X(-5).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="#10b981" stroke-dasharray="3 2" stroke-width="1.4"/>`;
        }

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Bán Kính Đường Tròn Ngoại Tiếp Tam Giác 13–14–15</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">BC = 14, AB = ${is12 ? '13' : ab.toFixed(1)}, CA = ${is12 ? '15' : ac.toFixed(1)}</text>

          <circle cx="${X(xO).toFixed(1)}" cy="${Y(yO).toFixed(1)}" r="${(Rval * sc).toFixed(1)}" fill="rgba(14,165,233,0.07)" stroke="#0ea5e9" stroke-width="1.8"/>
          ${overlay}
          <polygon points="${X(0).toFixed(1)},${Y(hv).toFixed(1)} ${X(-5).toFixed(1)},${Y(0).toFixed(1)} ${X(9).toFixed(1)},${Y(0).toFixed(1)}" fill="none" stroke="var(--fg)" stroke-width="1.8"/>

          <circle cx="${X(0).toFixed(1)}" cy="${Y(hv).toFixed(1)}" r="3.3" fill="var(--fg)"/>
          <circle cx="${X(-5).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="3.3" fill="var(--fg)"/>
          <circle cx="${X(9).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="3.3" fill="var(--fg)"/>
          <circle cx="${X(xO).toFixed(1)}" cy="${Y(yO).toFixed(1)}" r="3.3" fill="#0ea5e9"/>

          <text x="${X(0).toFixed(1)}" y="${(Y(hv) - 7).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="var(--fg)">A</text>
          <text x="${(X(-5) - 7).toFixed(1)}" y="${(Y(0) + 12).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="900" fill="var(--fg)">B</text>
          <text x="${(X(9) + 7).toFixed(1)}" y="${(Y(0) + 12).toFixed(1)}" text-anchor="start" font-size="9.5" font-weight="900" fill="var(--fg)">C</text>
          ${st >= 1 ? `<text x="${(X(0) - 4).toFixed(1)}" y="${(Y(0) + 13).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">D</text>` : ''}
          <text x="${(X(xO) + 8).toFixed(1)}" y="${(Y(yO) + 3).toFixed(1)}" text-anchor="start" font-size="9.4" font-weight="900" fill="#0ea5e9">O</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${st === 0 ? 'Tam giác ABC nội tiếp đường tròn (O, R)' : `2R = AB·AC / AD ⇒ R = ${is12 && st >= 3 ? '65/8 = 8.125' : Rval.toFixed(3)}`}</text>

          ${cardSvg(
            'HERON & ĐƯỜNG KÍNH ĐỒNG DẠNG',
            { t: 'Ba cạnh: AB = 13, BC = 14, CA = 15', c: '#0ea5e9' },
            { t: st >= 1 ? 'p = 21 ⇒ S = 84 ⇒ Đường cao AD = 12' : 'Tính diện tích S và đường cao hạ từ A', c: '#d97706' },
            { t: st >= 2 ? 'Kẻ đường kính AK = 2R ⇒ △ABD ~ △AKC' : 'Dựng đường kính AK tạo góc vuông ∠ACK', c: '#7c3aed' },
            { t: st >= 3 ? '2R = (AB · AC) / AD = 195 / 12 = 65/4' : 'Lập tỉ số đồng dạng AB / AK = AD / AC', c: '#e11d48' },
            { t: is12 ? 'Khớp tam giác nguyên 13–14–15 (h=12)' : `Thăm dò h = ${hv} ⇒ R ≈ ${Rval.toFixed(3)}`, c: 'var(--fg)' },
            { t: st >= 4 ? 'Đối chiếu: abc/(4S) = 2730/336 = 65/8' : 'Kiểm chứng chéo bằng công thức abc/(4S)', c: st >= 4 ? '#10b981' : 'var(--muted)' },
            st >= 4 ? 'Bán kính ngoại tiếp: R = 65/8' : `Bước ${st}/4: Xác định bán kính (O)`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-404b-info').innerHTML = st === 0
          ? `<div><b>Khởi tạo:</b> Tam giác <code>13–14–15</code> là tam giác Heron mẫu mực nhất trong đề thi Chuyên Toán &amp; AIME (ghép khít <code>5–12–13</code> và <code>9–12–15</code>).</div>`
          : `<div>Với <code>BD = 5, DC = 9, AD = ${hv}</code>: <code>AB = ${is12 ? '13' : ab.toFixed(2)}, AC = ${is12 ? '15' : ac.toFixed(2)}</code> ⇒ <b>R = AB·AC / (2·AD) = ${is12 ? '65/8 = 8.125' : Rval.toFixed(4)}</b>.</div>`;
      }

      sl.oninput = function () { hv = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        hv = 12;
        sl.value = 12;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 14. 404-4: KHOẢNG CÁCH EULER–SYLVESTER TRÊN TAM GIÁC 13–14–15 — 64·OH² = 265
  // ==========================================================================
  regVar(
    '404-4',
    'Đường Thẳng Euler & Khoảng Cách Tâm Ngoại Tiếp – Trực Tâm OH',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác nhọn <code>ABC</code> có <code>AB = 13, BC = 14, CA = 15</code> nội tiếp đường tròn tâm <code>O</code> và có trực tâm <code>H</code>; cần tính <code>64 · OH²</code>.',
      '👣 <b>Bước 1/4:</b> Đặt gốc tọa độ Descartes tại chân đường cao <code>D(0, 0)</code> trên <code>BC</code>: suy ra <code>B(−5, 0), C(9, 0)</code> và đỉnh <code>A(0, 12)</code>.',
      '🔎 <b>Bước 2/4:</b> Hệ thức trực tâm <code>DH · DA = DB · DC ⇒ y_H = 45/12 = 15/4</code> (<code>H(0, 15/4)</code>); tâm <code>O</code> thuộc trung trực <code>x = 2</code> với <code>y_O = ½AH = 33/8</code>!',
      '📐 <b>Bước 3/4:</b> Bình phương khoảng cách trên đường thẳng Euler: <code>OH² = (2 − 0)² + (33/8 − 30/8)² = 4 + 9/64 = 265/64</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân hai vế với 64 (khớp định lý Sylvester <code>9R² − (a²+b²+c²)</code>) ⇒ <b>64 · OH² = 265</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-404d-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Trượt đỉnh A ngang (x_A, y_A = 12): <b id="v33-404d-lbl" class="readout-mono">x_A = 0.0 (13–14–15)</b></span>
            <input id="v33-404d-sl" type="range" min="-30" max="40" step="5" value="0" class="ctrl-slider" style="max-width:175px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-404d-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-404d-svg');
      const sl = el.querySelector('#v33-404d-sl');
      let st = 0, xA = 0.0;

      // B(-5,0), C(9,0), A(xA, 12) => always acute on [-3..4]
      const sc = 6.7;
      const X = x => 122 + x * sc;
      const Y = y => 188 - y * sc;

      function render() {
        const yA = 12;
        const yH = ((xA + 5) * (9 - xA)) / 12;
        const xH = xA;
        const xO = 2;
        const yO = ((xA - 2) * (xA - 2) + 95) / 24;
        const Rval = Math.hypot(xO + 5, yO);
        const xG = (xA + 4) / 3, yG = 4;
        const ohSq = (xO - xH) * (xO - xH) + (yO - yH) * (yO - yH);
        const val64 = 64 * ohSq;
        const isZero = Math.abs(xA) < 0.05;

        el.querySelector('#v33-404d-lbl').textContent = isZero ? 'x_A = 0.0 (13–14–15)' : `x_A = ${xA.toFixed(1)}`;

        let extra = '';
        if (st >= 1) {
          extra += `<line x1="28" y1="${Y(0).toFixed(1)}" x2="250" y2="${Y(0).toFixed(1)}" stroke="var(--border-bright)" stroke-dasharray="3 2" stroke-width="1.1"/>`;
          extra += `<line x1="${X(xA).toFixed(1)}" y1="62" x2="${X(xA).toFixed(1)}" y2="210" stroke="rgba(217,119,6,0.45)" stroke-dasharray="3 2" stroke-width="1.2"/>`;
        }
        if (st >= 2) {
          extra += `<line x1="${X(2).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(2).toFixed(1)}" y2="${Y(yO).toFixed(1)}" stroke="#0ea5e9" stroke-width="1.6"/>`;
          extra += `<circle cx="${X(2).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="2.6" fill="#0ea5e9"/>`;
        }
        if (st >= 3) {
          // Extended Euler line segment through H, G, O
          const dx = xO - xH, dy = yO - yH;
          const xL = xH - 1.2 * dx, yL = yH - 1.2 * dy;
          const xR = xO + 1.2 * dx, yR = yO + 1.2 * dy;
          extra += `<line x1="${X(xL).toFixed(1)}" y1="${Y(yL).toFixed(1)}" x2="${X(xR).toFixed(1)}" y2="${Y(yR).toFixed(1)}" stroke="#10b981" stroke-dasharray="3 2" stroke-width="1.3"/>`;
          extra += `<line x1="${X(xH).toFixed(1)}" y1="${Y(yH).toFixed(1)}" x2="${X(xO).toFixed(1)}" y2="${Y(yO).toFixed(1)}" stroke="#e11d48" stroke-width="2.5"/>`;
          extra += `<circle cx="${X(xG).toFixed(1)}" cy="${Y(yG).toFixed(1)}" r="2.7" fill="#10b981"/>`;
        }

        // Altitude B -> AC foot for visual completeness
        const acDx = 9 - xA, acDy = -12;
        const tB = ((-5 - xA) * acDx + (0 - 12) * acDy) / (acDx * acDx + acDy * acDy);
        const fxB = xA + tB * acDx, fyB = 12 + tB * acDy;

        const leftLblX = Math.min(X(xH), X(xO)) - 9;
        const rightLblX = Math.max(X(xH), X(xO)) + 9;
        const hIsLeft = X(xH) <= X(xO);

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đường Thẳng Euler O–G–H &amp; Hệ Thức Khoảng Cách 64 · OH²</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">${isZero ? 'Tam giác 13–14–15: H(0, 15/4), O(2, 33/8)' : `Tọa độ động: x_A = ${xA.toFixed(1)}, y_A = 12`}</text>

          <circle cx="${X(xO).toFixed(1)}" cy="${Y(yO).toFixed(1)}" r="${(Rval * sc).toFixed(1)}" fill="rgba(14,165,233,0.06)" stroke="#0ea5e9" stroke-width="1.6"/>
          ${extra}
          <line x1="${X(xA).toFixed(1)}" y1="${Y(12).toFixed(1)}" x2="${X(xA).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="#7c3aed" stroke-width="1.3"/>
          <line x1="${X(-5).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(fxB).toFixed(1)}" y2="${Y(fyB).toFixed(1)}" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.1"/>
          <polygon points="${X(xA).toFixed(1)},${Y(12).toFixed(1)} ${X(-5).toFixed(1)},${Y(0).toFixed(1)} ${X(9).toFixed(1)},${Y(0).toFixed(1)}" fill="none" stroke="var(--fg)" stroke-width="1.8"/>

          <circle cx="${X(xA).toFixed(1)}" cy="${Y(12).toFixed(1)}" r="3.2" fill="var(--fg)"/>
          <circle cx="${X(-5).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="3.2" fill="var(--fg)"/>
          <circle cx="${X(9).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="3.2" fill="var(--fg)"/>
          <circle cx="${X(xH).toFixed(1)}" cy="${Y(yH).toFixed(1)}" r="3.6" fill="#7c3aed"/>
          <circle cx="${X(xO).toFixed(1)}" cy="${Y(yO).toFixed(1)}" r="3.6" fill="#0ea5e9"/>

          <text x="${X(xA).toFixed(1)}" y="${(Y(12) - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="var(--fg)">A</text>
          <text x="${(X(-5) - 6).toFixed(1)}" y="${(Y(0) + 14).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="900" fill="var(--fg)">B</text>
          <text x="${(X(9) + 6).toFixed(1)}" y="${(Y(0) + 14).toFixed(1)}" text-anchor="start" font-size="9.5" font-weight="900" fill="var(--fg)">C</text>
          <text x="${leftLblX.toFixed(1)}" y="${(Y(hIsLeft ? yH : yO) + 3).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="900" fill="${hIsLeft ? '#7c3aed' : '#0ea5e9'}">${hIsLeft ? 'H' : 'O'}</text>
          <text x="${rightLblX.toFixed(1)}" y="${(Y(hIsLeft ? yO : yH) + 3).toFixed(1)}" text-anchor="start" font-size="9.4" font-weight="900" fill="${hIsLeft ? '#0ea5e9' : '#7c3aed'}">${hIsLeft ? 'O' : 'H'}</text>

          <text x="139" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${st === 0 ? 'Tâm ngoại tiếp O &amp; trực tâm H trong △ABC' : `OH² = ${ohSq.toFixed(4)} ⇒ 64·OH² = ${isZero ? '265' : val64.toFixed(1)}`}</text>

          ${cardSvg(
            'TỌA ĐỘ HÓA & ĐƯỜNG THẲNG EULER',
            { t: 'Tam giác 13–14–15: AD = 12, BD = 5, DC = 9', c: '#0ea5e9' },
            { t: st >= 1 ? 'Đặt D(0,0) ⇒ B(−5,0), C(9,0), A(0,12)' : 'Chọn hệ trục vuông góc tại chân đường cao D', c: '#d97706' },
            { t: st >= 2 ? 'H(0, 15/4) và O(2, 33/8) (do OM = ½AH)' : 'Tính tung độ trực tâm H và tâm ngoại tiếp O', c: '#7c3aed' },
            { t: st >= 3 ? 'OH² = 2² + (33/8 − 30/8)² = 4 + 9/64' : 'Áp dụng khoảng cách Euclid giữa O và H', c: '#e11d48' },
            { t: st >= 3 ? 'Quy đồng: OH² = (256 + 9)/64 = 265/64' : (st >= 1 ? `Đang đặt x_A = ${xA.toFixed(1)}, y_A = 12` : 'Trượt đỉnh A để quan sát đoạn Euler OH'), c: st >= 3 ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'Sylvester: 9R²−(a²+b²+c²) = 265/64 ✓' : 'Trọng tâm G chia đoạn OH theo tỉ lệ 1 : 2', c: 'var(--muted)' },
            st >= 4 ? 'Giá trị biểu thức: 64·OH² = 265' : `Bước ${st}/4: Định vị tâm O & trực tâm H`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-404d-info').innerHTML = st === 0
          ? `<div><b>Khởi tạo:</b> Trên tam giác nhọn <code>13–14–15</code>, tâm ngoại tiếp <code>O</code>, trọng tâm <code>G</code> và trực tâm <code>H</code> thẳng hàng trên đường thẳng Euler.</div>`
          : `<div><b>x_A = ${xA.toFixed(1)}:</b> <code>H(${xH.toFixed(1)}, ${yH.toFixed(3)})</code>, <code>O(2, ${yO.toFixed(3)})</code> ⇒ <code>64 · OH² = <b>${isZero ? '265 (chính xác!)' : val64.toFixed(2)}</b></code>.</div>`;
      }

      sl.oninput = function () { xA = parseInt(sl.value, 10) / 10; render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        xA = 0.0;
        sl.value = 0;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );

  // ==========================================================================
  // 15. 408-2: ĐỒ THỊ QUEN BIẾT HAI TRƯỜNG A – B (CHUYÊN HÀ NỘI 2025–2026)
  // ==========================================================================
  regVar(
    '408-2',
    'Đồ Thị Quen Biết Hai Trường A – B & Bổ Đề Bắt Tay Bậc Lẻ',
    [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trường A (<code>a</code> HS) và Trường B (<code>b</code> HS) có <code>a + b ≤ 80</code>; mỗi HS A quen 5 bạn A và 4 bạn B; mỗi HS B quen 3 bạn A.',
      '👣 <b>Bước 1/4:</b> Đếm bằng hai cách số cạnh nối giữa hai trường A và B: <code>4a = 3b ⇒ a = 3t, b = 4t</code> (<code>t ∈ ℤ⁺</code>) ⇒ tổng sĩ số <code>a + b = 7t ≤ 80 (t ≤ 11)</code>.',
      '⚠️ <b>Bước 2/4:</b> Kiểm tra bẫy <code>t = 11 (a + b = 77)</code>: khi đó <code>a = 33</code>, tổng bậc đồ thị nội bộ trường A là <code>5 × 33 = 165</code> (LẺ — trái <b>Bổ đề Bắt tay</b>, bất khả thi!).',
      '📐 <b>Bước 3/4:</b> Để tổng bậc nội bộ <code>5a = 15t</code> chẵn thì <code>t</code> bắt buộc phải <b>CHẴN</b> (<code>t ≥ 2</code> để <code>a = 3t ≥ 6</code> đủ quen 5 bạn cùng trường).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị <code>t</code> chẵn lớn nhất thỏa <code>7t ≤ 80</code> là <code>t = 10</code> (dựng được bằng 5 cụm <code>K₆</code> và 10 cụm <code>K₃,₄</code>) ⇒ <b>max(a + b) = 70</b>!'
    ],
    function (el) {
      el.innerHTML = `
        <div class="viz-svg-wrap"><svg id="v33-408b-svg" viewBox="0 0 520 276" class="viz-svg"></svg></div>
        <div class="viz-controls">
          <div class="ctrl-row">
            <span>🎚️ Thử hệ số tỉ lệ t (a=3t, b=4t): <b id="v33-408b-lbl" class="readout-mono">t = 6 ⇒ a+b = 42</b></span>
            <input id="v33-408b-sl" type="range" min="2" max="12" step="1" value="6" class="ctrl-slider" style="max-width:180px"/>
          </div>
          <div class="readout-box readout-mono" id="v33-408b-info"></div>
        </div>
      `;
      const svg = el.querySelector('#v33-408b-svg');
      const sl = el.querySelector('#v33-408b-sl');
      let st = 0, tv = 6;

      function render() {
        const a = 3 * tv, b = 4 * tv, sumAB = 7 * tv;
        const degSumA = 5 * a; // 15t
        const crossEdges = 12 * tv;
        const parityOk = (degSumA % 2 === 0);
        const capOk = (sumAB <= 80);
        const allOk = parityOk && capOk;

        el.querySelector('#v33-408b-lbl').textContent = `t = ${tv} ⇒ a+b = ${sumAB}`;

        // Bipartite K_{3,4} module + K_6 internal ring preview in upper left box
        let bipLines = '';
        const ayList = [88, 114, 140];
        const byList = [80, 103, 126, 149];
        ayList.forEach(ay => {
          byList.forEach(by => {
            bipLines += `<line x1="98" y1="${ay}" x2="180" y2="${by}" stroke="rgba(14,165,233,0.34)" stroke-width="1.1"/>`;
          });
        });

        let aNodes = '', bNodes = '';
        ayList.forEach(ay => {
          aNodes += `<circle cx="98" cy="${ay}" r="4.2" fill="${parityOk ? '#10b981' : '#e11d48'}"/>`;
        });
        byList.forEach(by => {
          bNodes += `<circle cx="180" cy="${by}" r="4.2" fill="#0ea5e9"/>`;
        });

        // Bottom strip: t = 2..12
        let pills = '';
        for (let t = 2; t <= 12; t++) {
          const px = 25 + (t - 2) * 20.6;
          const okT = (t % 2 === 0) && (7 * t <= 80);
          const isTrap11 = (t === 11);
          const sel = (t === tv);
          let col = 'var(--muted)';
          let bg = 'var(--card)';
          if (st >= 2 && (t % 2 === 1 || 7 * t > 80)) {
            col = '#e11d48';
            if (isTrap11) bg = 'rgba(225,29,72,0.14)';
          } else if (st >= 3 && okT) {
            col = (t === 10 && st >= 4) ? '#10b981' : '#0ea5e9';
            if (t === 10 && st >= 4) bg = 'rgba(16,185,129,0.18)';
          }
          pills += `<rect x="${px.toFixed(1)}" y="188" width="18.6" height="39" rx="4" fill="${bg}" stroke="${sel ? col : 'var(--border)'}" stroke-width="${sel ? '1.8' : '1'}"/>`;
          pills += `<text x="${(px + 9.3).toFixed(1)}" y="203" text-anchor="middle" font-size="8.2" font-weight="800" fill="${col}">${t}</text>`;
          pills += `<text x="${(px + 9.3).toFixed(1)}" y="221" text-anchor="middle" font-size="8.2" font-weight="900" fill="${col}">${7 * t}</text>`;
        }

        const statusCol = allOk ? '#10b981' : '#e11d48';
        const statusMsg = !capOk
          ? `t=${tv}: 7t=${sumAB} > 80 (Vượt trần sĩ số!)`
          : (!parityOk
            ? `t=${tv}: Tổng bậc A = ${degSumA} LẺ (Bất khả thi!)`
            : `t=${tv}: Hợp lệ! a=${a}, b=${b}, ∑deg(A)=${degSumA} chẵn`);

        svg.innerHTML = `
          <text x="260" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="var(--fg)">Đồ Thị Quen Biết Hai Trường A – B &amp; Bẫy Bổ Đề Bắt Tay</text>
          <rect x="18" y="36" width="242" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="139" y="52" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0ea5e9">Đếm 2 cách cạnh chéo &amp; Kiểm tra bậc nội bộ A</text>

          <rect x="28" y="64" width="84" height="104" rx="8" fill="var(--card)" stroke="${parityOk ? '#10b981' : '#e11d48'}" stroke-width="1.4"/>
          <text x="64" y="81" text-anchor="middle" font-size="8.8" font-weight="900" fill="${parityOk ? '#10b981' : '#e11d48'}">Trường A</text>
          <text x="60" y="106" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--fg)">a = ${a}</text>
          <text x="60" y="128" text-anchor="middle" font-size="8.3" font-weight="800" fill="var(--muted)">bậc A: 5</text>
          <text x="64" y="154" text-anchor="middle" font-size="8.2" font-weight="900" fill="${parityOk ? '#10b981' : '#e11d48'}">∑=${degSumA}</text>

          <rect x="166" y="64" width="84" height="104" rx="8" fill="var(--card)" stroke="#0ea5e9" stroke-width="1.4"/>
          <text x="213" y="81" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0ea5e9">Trường B</text>
          <text x="215" y="106" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--fg)">b = ${b}</text>
          <text x="215" y="128" text-anchor="middle" font-size="8.3" font-weight="800" fill="var(--muted)">bậc chéo: 3</text>
          <text x="213" y="154" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0ea5e9">E=${crossEdges}</text>

          ${bipLines}
          ${aNodes}
          ${bNodes}

          ${pills}
          <text x="139" y="252" text-anchor="middle" font-size="9.0" font-weight="800" fill="${statusCol}">${statusMsg}</text>

          ${cardSvg(
            'ĐẾM HAI CÁCH & BỔ ĐỀ BẮT TAY',
            { t: 'a + b ≤ 80; bậc(AA)=5, bậc(AB)=4, bậc(BA)=3', c: '#0ea5e9' },
            { t: st >= 1 ? 'Cạnh giữa A, B: 4a = 3b ⇒ a=3t, b=4t' : 'Đếm số cặp quen khác trường từ hai phía', c: '#d97706' },
            { t: st >= 2 ? 'Bẫy t=11 (77 HS): ∑deg_A = 165 (LẺ, loại!)' : 'Tổng sĩ số a + b = 7t ≤ 80 ⇒ t ≤ 11', c: '#e11d48' },
            { t: st >= 3 ? 'Bổ đề bắt tay: 5a = 15t chẵn ⇔ t CHẴN' : 'Xét tổng bậc đồ thị con nội bộ trường A', c: '#7c3aed' },
            { t: st >= 4 ? 't = 10: 5 cụm K₆ (A) + 10 cụm K₃,₄ (A–B)' : `Đang thử t = ${tv}: a+b = ${sumAB}`, c: st >= 4 ? '#10b981' : 'var(--fg)' },
            { t: st >= 4 ? 'Tồn tại tường minh với a = 30, b = 40 ✓' : 'Cần dựng đồ thị thực tế để chứng minh đủ', c: 'var(--muted)' },
            st >= 4 ? 'Tổng học sinh tối đa: 70' : `Bước ${st}/4: Lọc điều kiện đồ thị`,
            st >= 4
          )}
        `;

        el.querySelector('#v33-408b-info').innerHTML = allOk
          ? `<div><b>t = ${tv} (Hợp lệ ✓):</b> <code>a = ${a}, b = ${b}, a + b = ${sumAB} ≤ 80</code>. Nội bộ trường A dựng bằng <code>${tv / 2}</code> đồ thị đầy đủ <code>K₆</code> (mỗi bạn quen đúng 5 bạn); giữa A và B dựng bằng <code>${tv}</code> cụm <code>K₃,₄</code> rời nhau!</div>`
          : (!capOk
            ? `<div><b>t = ${tv} (Loại ✗):</b> Tổng số học sinh <code>7 × ${tv} = ${sumAB} &gt; 80</code> vượt giới hạn đề bài.</div>`
            : `<div><b>t = ${tv} (Bẫy bậc lẻ ✗):</b> Tuy <code>a + b = ${sumAB} ≤ 80</code> nhưng <code>a = ${a}</code> cho tổng bậc nội bộ trường A là <code>5 × ${a} = ${degSumA}</code> (số lẻ, không tồn tại đồ thị vô hướng nào có tổng bậc lẻ!).</div>`);
      }

      sl.oninput = function () { tv = parseInt(sl.value, 10); render(); };
      window.VIZ_ACTIVE_SET_STAGE = function (s) {
        st = clamp(s, 0, 4);
        const mapT = [6, 8, 11, 8, 10];
        tv = mapT[st];
        sl.value = tv;
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
  );
})();
