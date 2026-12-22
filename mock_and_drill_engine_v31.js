/* ==========================================================================
   V31 — PHÒNG THI THỬ BẤM GIỜ (5 KỲ THI CHUẨN MỰC), SỔ TAY CÂU CẦN ÔN,
         XUẤT BỘ ĐỀ THI & ĐÁP ÁN A4, VÀ 32 BỘ SINH ĐỀ VÔ HẠN THAM SỐ MỚI
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS || {
    frac: (a, b) => `<span class="m-frac"><span class="num">${a}</span><span class="den">${b}</span></span>`,
    binom: (n, k) => `<span class="m-binom"><span class="num">${n}</span><span class="den">${k}</span></span>`
  };

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function lcm(a, b) {
    return Math.round((a / gcd(a, b)) * b);
  }

  function nCr(n, r) {
    if (r < 0 || r > n) return 0;
    r = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= r; i++) {
      res = Math.round((res * (n - r + i)) / i);
    }
    return res;
  }

  function makeSeededRng(seed) {
    let s = (typeof seed === 'number' && !Number.isNaN(seed))
      ? (seed >>> 0) || 123456789
      : ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0) || 987654321;
    return {
      nextFloat: function () {
        s = (1664525 * s + 1013904223) >>> 0;
        return s / 4294967296;
      },
      nextInt: function (min, max) {
        return min + Math.floor(this.nextFloat() * (max - min + 1));
      },
      pick: function (arr) {
        return arr[Math.floor(this.nextFloat() * arr.length)];
      }
    };
  }

  function redFracStr(num, den) {
    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    const p = num / g, q = den / g;
    return q === 1 ? String(p) : `${p}/${q}`;
  }

  function redFracHtml(num, den) {
    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    const p = num / g, q = den / g;
    return q === 1 ? `<b>${p}</b>` : frac(String(p), String(q));
  }

  // ==========================================================================
  // PHẦN 1: 32 BỘ SINH ĐỀ VÔ HẠN THAM SỐ MỚI (8 KHỐI 6 • 8 KHỐI 7 • 8 KHỐI 8 • 8 KHỐI 9)
  // ==========================================================================
  const GEN = {};

  // --- KHỐI 6 (8 BỘ SINH: 101, 102, 105, 112, 117, 118, 119, 120) ---
  GEN[101] = function (rng) {
    const N = rng.nextInt(130, 1800);
    const k = Math.floor(Math.sqrt(N));
    return {
      id: 101, grade: 6,
      title: 'Đếm Tủ Khóa Mở Sau N Lượt Học Sinh Đi Qua',
      statementHtml: `<p>Dọc hành lang có <b>${N} chiếc tủ khóa</b> đánh số từ <code>1</code> đến <code>${N}</code>, ban đầu đều <b>ĐÓNG</b>. Lần lượt <code>${N}</code> học sinh đi qua: học sinh thứ <code>m</code> đổi trạng thái mọi chiếc tủ mang số chia hết cho <code>m</code>. Hỏi cuối cùng có <b>bao nhiêu chiếc tủ đang MỞ</b>?</p>`,
      acceptedAnswers: [String(k), `${k} tủ`, `${k} tu`],
      answerDisplay: `${k} tủ`,
      hintHtml: `Tủ số <code>n</code> kết thúc ở trạng thái MỞ khi và chỉ khi <code>n</code> có số lẻ ước dương, tức <code>n = d<sup>2</sup> ≤ ${N}</code>.`,
      solutionHtml: `<p><b>Bước 1:</b> Tủ số <code>n</code> bị chạm đúng bằng số ước tự nhiên <code>τ(n)</code>, nên chỉ MỞ khi <code>τ(n)</code> lẻ ⇔ <code>n = d<sup>2</sup></code> là số chính phương.</p><p><b>Bước 2:</b> Tìm số nguyên dương lớn nhất <code>d</code> sao cho <code>d<sup>2</sup> ≤ ${N}</code>: ta có <code>${k}<sup>2</sup> = ${k * k} ≤ ${N} &lt; ${k + 1}<sup>2</sup> = ${(k + 1) * (k + 1)}</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Có đủ các tủ <code>1<sup>2</sup>, 2<sup>2</sup>, ..., ${k}<sup>2</sup></code> đang mở ⇒ Đáp số chính xác là <b>${k}</b> chiếc tủ.</p>`
    };
  };

  GEN[102] = function (rng) {
    const a = rng.nextInt(1, 5);
    const d = rng.nextInt(2, 5);
    const m = rng.nextInt(12, 35);
    const last = a + m * d;
    const prev = last - d;
    const ans = redFracStr(m, a * last);
    return {
      id: 102, grade: 6,
      title: 'Tổng Phân Số Khử Dây Chuyền Bước Nhảy d',
      statementHtml: `<p>Tính tổng gồm <code>${m}</code> phân số nối tiếp (nhập phân số tối giản <code>p/q</code>):</p><div class="math-block">S = ${frac('1', `${a} × ${a + d}`)} + ${frac('1', `${a + d} × ${a + 2 * d}`)} + ··· + ${frac('1', `${prev} × ${last}`)}</div>`,
      acceptedAnswers: [ans],
      answerDisplay: ans,
      hintHtml: `Hiệu hai thừa số dưới mỗi mẫu là <code>d = ${d}</code>. Hãy tách ${frac('1', 'u(u + ' + d + ')')} = ${frac('1', String(d))}(${frac('1', 'u')} − ${frac('1', 'u + ' + d)}).`,
      solutionHtml: `<p><b>Bước 1:</b> Áp dụng công thức tách phân số bước nhảy <code>d = ${d}</code>, đặt thừa số ${frac('1', String(d))} ra ngoài ngoặc.</p><p><b>Bước 2:</b> Các phân số trung gian tự khử từng cặp, chỉ còn Đầu trừ Đuôi: <code>S = ${frac('1', String(d))} × (${frac('1', String(a))} − ${frac('1', String(last))}) = ${frac('1', String(d))} × ${frac(String(m * d), String(a * last))} = ${frac(String(m), String(a * last))}</code>.</p><p><b>Bước 3 (Thử lại &amp; Rút gọn):</b> Chia cả tử và mẫu cho <code>ƯCLN(${m}, ${a * last}) = ${gcd(m, a * last)}</code>, ta được đáp số tối giản <b>${ans}</b>.</p>`
    };
  };

  GEN[105] = function (rng) {
    const triples = [[4, 6, 10], [5, 6, 8], [4, 9, 12], [6, 8, 15], [5, 8, 12], [6, 9, 10]];
    const [m1, m2, m3] = rng.pick(triples);
    const k = rng.nextInt(1, Math.min(m1, m2, m3) - 1);
    const L = lcm(lcm(m1, m2), m3);
    const mult = rng.nextInt(3, 8);
    const floorBound = (mult - 1) * L + 1;
    const N = mult * L - k;
    return {
      id: 105, grade: 6,
      title: 'Đồng Dư Cùng Thiếu k & Bội Chung Nhỏ Nhất',
      statementHtml: `<p>Tìm số tự nhiên <b>nhỏ nhất lớn hơn ${floorBound}</b> biết rằng khi chia số đó cho <code>${m1}</code> dư <code>${m1 - k}</code>, chia cho <code>${m2}</code> dư <code>${m2 - k}</code>, và chia cho <code>${m3}</code> dư <code>${m3 - k}</code>.</p>`,
      acceptedAnswers: [String(N)],
      answerDisplay: String(N),
      hintHtml: `Để ý <code>${m1} − ${m1 - k} = ${m2} − ${m2 - k} = ${m3} − ${m3 - k} = ${k}</code>: cả ba phép chia đều thiếu đúng <code>${k}</code> đơn vị để chia hết!`,
      solutionHtml: `<p><b>Bước 1:</b> Gọi số cần tìm là <code>N</code>. Vì cả ba phép chia đều thiếu <code>${k}</code> nên <code>N + ${k}</code> chia hết đồng thời cho <code>${m1}, ${m2}, ${m3}</code>.</p><p><b>Bước 2:</b> Tính <code>BCNN[${m1}, ${m2}, ${m3}] = ${L}</code> ⇒ <code>N = t × ${L} − ${k}</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Để <code>N &gt; ${floorBound}</code>, chọn bội nhỏ nhất <code>t = ${mult}</code> được <code>N = ${mult} × ${L} − ${k} = ${N}</code> (kiểm tra: <code>${N} ÷ ${m1}</code> dư <code>${N % m1}</code> ✓). Đáp số: <b>${N}</b>.</p>`
    };
  };

  GEN[112] = function (rng) {
    const W = rng.nextInt(45, 509);
    const bin = W.toString(2);
    const ones = bin.split('').filter(c => c === '1').length;
    const powers = [];
    for (let b = 9; b >= 0; b--) if ((W >> b) & 1) powers.push(1 << b);
    return {
      id: 112, grade: 6,
      title: 'Biểu Diễn Nhị Phân & Bộ Quả Cân Lũy Thừa Của 2',
      statementHtml: `<p>Một bộ quả cân chuẩn gồm các quả <code>1 g, 2 g, 4 g, 8 g, 16 g, 32 g, 64 g, 128 g, 256 g</code> (mỗi loại chỉ có 1 quả). Để cân thăng bằng vật nặng <b>${W} g</b> đặt ở đĩa trái (chỉ đặt quả cân ở đĩa phải), cần dùng <b>bao nhiêu quả cân</b>?</p>`,
      acceptedAnswers: [String(ones), `${ones} quả`, `${ones} qua`],
      answerDisplay: `${ones} quả cân`,
      hintHtml: `Mỗi vật nặng phân tích duy nhất thành tổng các lũy thừa phân biệt của 2; số quả cân đúng bằng số chữ số <code>1</code> khi viết <code>${W}</code> sang hệ nhị phân.`,
      solutionHtml: `<p><b>Bước 1:</b> Trừ dần lũy thừa lớn nhất của 2 không vượt quá khối lượng còn lại: <code>${W} = ${powers.join(' + ')}</code>.</p><p><b>Bước 2:</b> Dạng nhị phân của <code>${W}</code> là <code>(${bin})<sub>2</sub></code> có đúng <code>${ones}</code> chữ số <code>1</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Cộng kiểm tra <code>${powers.join(' + ')} = ${W} g</code> khớp hoàn toàn ⇒ Cần dùng đúng <b>${ones}</b> quả cân.</p>`
    };
  };

  GEN[117] = function (rng) {
    const targetMin = rng.nextInt(8, 11);
    let fav = 0;
    for (let d1 = 1; d1 <= 6; d1++) {
      for (let d2 = 1; d2 <= 6; d2++) {
        if (d1 + d2 >= targetMin) fav++;
      }
    }
    const ans = redFracStr(fav, 36);
    return {
      id: 117, grade: 6,
      title: 'Xác Suất Tổng Hai Xúc Xắc Trên Bảng Ô Vuông 6 × 6',
      statementHtml: `<p>Gieo đồng thời hai con xúc xắc cân đối 6 mặt (<code>1..6</code>). Tính xác suất để <b>tổng số chấm xuất hiện từ ${targetMin} trở lên</b> (nhập phân số tối giản <code>a/b</code>).</p>`,
      acceptedAnswers: [ans],
      answerDisplay: ans,
      hintHtml: `Không gian mẫu có <code>6 × 6 = 36</code> cặp đồng khả năng. Đếm số cặp có tổng bằng <code>${targetMin}, ..., 12</code> trên các đường chéo phụ!`,
      solutionHtml: `<p><b>Bước 1:</b> Tổng số kết quả đồng khả năng khi gieo 2 xúc xắc là <code>6 × 6 = 36</code>.</p><p><b>Bước 2:</b> Số cặp <code>(a, b)</code> theo từng tổng <code>S</code> từ <code>${targetMin}</code> đến <code>12</code> lần lượt có <code>13 − S</code> cặp, cộng lại được đúng <code>${fav}</code> cặp thuận lợi.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Rút gọn phân số ${frac(String(fav), '36')} chia cả tử và mẫu cho <code>${gcd(fav, 36)}</code> được xác suất <b>${ans}</b>.</p>`
    };
  };

  GEN[118] = function (rng) {
    const n = rng.nextInt(4, 6);
    const avg1 = rng.nextInt(78, 90);
    const delta = rng.nextInt(2, 3);
    const avg2 = avg1 + delta;
    const score = (n + 1) * avg2 - n * avg1;
    return {
      id: 118, grade: 6,
      title: 'Điểm Số Mục Tiêu Để Nâng Trung Bình Cộng',
      statementHtml: `<p>Qua <code>${n}</code> bài kiểm tra đầu tiên, điểm trung bình của Minh là <b>${avg1} điểm</b>. Hỏi ở bài kiểm tra thứ <code>${n + 1}</code>, Minh cần đạt <b>bao nhiêu điểm</b> để điểm trung bình của cả <code>${n + 1}</code> bài tăng lên đúng <b>${avg2} điểm</b>?</p>`,
      acceptedAnswers: [String(score), `${score} điểm`, `${score} diem`],
      answerDisplay: `${score} điểm`,
      hintHtml: `Hãy chuyển trung bình cộng sang Tổng điểm: <code>Tổng mới − Tổng cũ</code> chính là điểm của bài thứ <code>${n + 1}</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Tổng điểm của <code>${n}</code> bài đầu là <code>${n} × ${avg1} = ${n * avg1}</code> điểm.</p><p><b>Bước 2:</b> Để trung bình <code>${n + 1}</code> bài đạt <code>${avg2}</code>, tổng điểm mới cần đạt <code>${n + 1} × ${avg2} = ${(n + 1) * avg2}</code> điểm.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Điểm bài thứ <code>${n + 1}</code> là <code>${(n + 1) * avg2} − ${n * avg1} = ${score}</code> điểm (cách nhanh bù lệch: <code>${avg1} + ${n + 1} × ${delta} = ${score}</code> ✓). Đáp số: <b>${score}</b>.</p>`
    };
  };

  GEN[119] = function (rng) {
    const pairs = [[6, 12], [10, 15], [12, 24], [8, 24], [12, 18], [9, 18], [15, 30], [14, 21]];
    const [a, b] = rng.pick(pairs);
    const ans = redFracStr(a * b, a + b);
    const L = lcm(a, b);
    return {
      id: 119, grade: 6,
      title: 'Hai Vòi Nước Cùng Chảy Đầy Bể',
      statementHtml: `<p>Vòi thứ nhất chảy riêng đầy bể cạn trong <b>${a} giờ</b>, vòi thứ hai chảy riêng đầy bể trong <b>${b} giờ</b>. Nếu mở cả hai vòi cùng chảy vào bể cạn thì sau <b>bao nhiêu giờ</b> bể sẽ đầy (nhập số nguyên hoặc phân số tối giản <code>p/q</code>)?</p>`,
      acceptedAnswers: ans.includes('/') ? [ans] : [ans, `${ans} giờ`, `${ans} gio`],
      answerDisplay: `${ans} giờ`,
      hintHtml: `Mỗi giờ vòi 1 chảy được ${frac('1', String(a))} bể, vòi 2 chảy được ${frac('1', String(b))} bể. Cộng hai năng suất rồi lấy nghịch đảo!`,
      solutionHtml: `<p><b>Bước 1:</b> Trong 1 giờ cả hai vòi chảy chung được ${frac('1', String(a))} + ${frac('1', String(b))} = ${frac(String(a + b), String(a * b))} (bể).</p><p><b>Bước 2:</b> Thời gian chảy đầy bể là nghịch đảo tổng năng suất: <code>t = 1 ÷ ${frac(String(a + b), String(a * b))} = ${redFracHtml(a * b, a + b)}</code> giờ.</p><p><b>Bước 3 (Thử lại bằng dung tích giả định ${L} lít):</b> Vòi 1 chảy <code>${L / a}</code> lít/giờ, vòi 2 chảy <code>${L / b}</code> lít/giờ ⇒ tổng <code>${L / a + L / b}</code> lít/giờ, đầy sau <b>${ans}</b> giờ ✓.</p>`
    };
  };

  GEN[120] = function (rng) {
    const H = rng.nextInt(1, 11);
    const M = rng.nextInt(1, 27) * 2; // chẵn để 5.5 * M luôn nguyên!
    const rawDiff = Math.abs(30 * H - 5.5 * M);
    const angle = rawDiff > 180 ? 360 - rawDiff : rawDiff;
    const mStr = String(M).padStart(2, '0');
    return {
      id: 120, grade: 6,
      title: 'Góc Giữa Kim Giờ Và Kim Phút Đồng Hồ',
      statementHtml: `<p>Trên mặt đồng hồ kim chạy chuẩn, tính số đo <b>góc nhỏ hơn (≤ 180°)</b> tạo bởi kim giờ và kim phút vào đúng lúc <b>${H} giờ ${mStr} phút</b> (nhập số đo độ).</p>`,
      acceptedAnswers: [String(angle), `${angle}°`, `${angle} độ`, `${angle} do`],
      answerDisplay: `${angle}°`,
      hintHtml: `So với vạch 12 giờ: mỗi phút kim phút quay <code>6°</code>, còn kim giờ ở mốc <code>30° × ${H} + 0.5° × ${M}</code>.`,
      solutionHtml: `<p><b>Bước 1:</b> Góc của kim phút so với vạch 12 giờ là <code>6° × ${M} = ${6 * M}°</code>.</p><p><b>Bước 2:</b> Góc của kim giờ so với vạch 12 giờ là <code>30° × ${H} + 0.5° × ${M} = ${30 * H + 0.5 * M}°</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Hiệu hai góc là <code>|${30 * H + 0.5 * M}° − ${6 * M}°| = ${rawDiff}°</code>${rawDiff > 180 ? `, lấy góc bù <code>360° − ${rawDiff}° = ${angle}°</code>` : ''} ⇒ Đáp số: <b>${angle}°</b>.</p>`
    };
  };

  // --- KHỐI 7 (8 BỘ SINH: 202, 203, 204, 209, 212, 217, 218, 222) ---
  GEN[202] = function (rng) {
    const m = rng.nextInt(4, 7), n = rng.nextInt(3, 6);
    const a = rng.nextInt(1, m - 1), b = rng.nextInt(1, n - 1);
    const w1 = nCr(a + b, a), w2 = nCr((m - a) + (n - b), m - a);
    const total = w1 * w2;
    return {
      id: 202, grade: 7,
      title: 'Đếm Đường Đi Ngắn Nhất Trên Lưới Qua Trạm Trung Chuyển',
      statementHtml: `<p>Trên lưới đường phố hình chữ nhật từ gốc <code>O(0, 0)</code> đến <code>B(${m}, ${n})</code>, mỗi bước chỉ được đi sang Phải <code>(+1, 0)</code> hoặc Lên trên <code>(0, +1)</code>. Có bao nhiêu đường đi ngắn nhất từ <code>O</code> đến <code>B</code> <b>bắt buộc đi qua trạm <code>M(${a}, ${b})</code></b>?</p>`,
      acceptedAnswers: [String(total)],
      answerDisplay: `${total} đường đi`,
      hintHtml: `Tách hành trình thành 2 chặng độc lập <code>O(0,0) → M(${a},${b})</code> và <code>M(${a},${b}) → B(${m},${n})</code> rồi áp dụng quy tắc nhân!`,
      solutionHtml: `<p><b>Bước 1:</b> Chặng 1 từ <code>(0,0)</code> tới <code>(${a},${b})</code> cần <code>${a + b}</code> bước (chọn <code>${a}</code> bước sang phải) nên có <code>C(${a + b}, ${a}) = ${w1}</code> cách.</p><p><b>Bước 2:</b> Chặng 2 từ <code>(${a},${b})</code> tới <code>(${m},${n})</code> gồm <code>${m - a}</code> bước phải và <code>${n - b}</code> bước lên nên có <code>C(${m - a + n - b}, ${m - a}) = ${w2}</code> cách.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Nhân hai chặng độc lập: <code>${w1} × ${w2} = ${total}</code> đường đi ngắn nhất. Đáp số: <b>${total}</b>.</p>`
    };
  };

  GEN[204] = function (rng) {
    const configs = [
      [3, 4, 24, 25], [3, 5, 15, 17], [4, 5, 12, 15],
      [5, 7, 16, 20], [6, 9, 20, 25], [4, 8, 35, 37], [2, 4, 8, 10]
    ];
    const [b, a, c, ans] = rng.pick(configs);
    return {
      id: 204, grade: 7,
      title: 'Trải Phẳng 3D Tìm Đường Kiến Bò Ngắn Nhất Trên Hình Hộp',
      statementHtml: `<p>Một khối hộp chữ nhật đặc có ba kích thước <code>${b} cm × ${a} cm × ${c} cm</code>. Một chú kiến bò trên bề mặt ngoài từ một đỉnh góc đáy tới đỉnh đối diện xa nhất ở mặt trên. Tính <b>quãng đường ngắn nhất</b> chú kiến phải bò (đơn vị <code>cm</code>).</p>`,
      acceptedAnswers: [String(ans), `${ans} cm`],
      answerDisplay: `${ans} cm`,
      hintHtml: `Khi trải phẳng hai mặt kề nhau lên mặt phẳng, để cạnh huyền <code>√((u + v)<sup>2</sup> + w<sup>2</sup>)</code> nhỏ nhất thì nên giữ nguyên cạnh lớn nhất <code>c = ${c}</code> làm một cạnh góc vuông và cộng hai cạnh nhỏ hơn!`,
      solutionHtml: `<p><b>Bước 1:</b> Trong 3 cách trải phẳng 2 mặt hộp, tổng bình phương hai cạnh góc vuông là <code>x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> + 2xy</code>, đạt nhỏ nhất khi tích <code>xy</code> nhỏ nhất (tức ghép hai cạnh ngắn nhất <code>${b}</code> và <code>${a}</code>).</p><p><b>Bước 2:</b> Áp dụng định lý Pythagore cho tam giác vuông hai cạnh <code>${b} + ${a} = ${a + b} cm</code> và <code>${c} cm</code>: <code>d<sub>min</sub> = √(${a + b}<sup>2</sup> + ${c}<sup>2</sup>) = √(${(a + b) ** 2} + ${c * c}) = √${ans * ans} = ${ans} cm</code>.</p><p><b>Bước 3 (Thử lại):</b> Hai cách trải khác cho <code>√(${(b + c) ** 2 + a * a})</code> và <code>√(${(a + c) ** 2 + b * b})</code> đều lớn hơn <code>${ans}</code> ⇒ Đáp số: <b>${ans}</b>.</p>`
    };
  };

  GEN[203] = function (rng) {
    const k1 = rng.nextInt(1, 4), k2 = rng.nextInt(1, 4);
    const unit = rng.pick([50, 100]);
    const m1 = k1 * unit, m2 = k2 * unit;
    const step = k1 + k2;
    const p1 = rng.nextInt(2, 6) * 5;
    const p2 = p1 + step * rng.nextInt(2, 5);
    const pMix = (k1 * p1 + k2 * p2) / step;
    return {
      id: 203, grade: 7,
      title: 'Đòn Bẩy Nồng Độ Khi Pha Trộn Hai Dung Dịch',
      statementHtml: `<p>Pha trộn <b>${m1} g</b> dung dịch muối nồng độ <b>${p1}%</b> với <b>${m2} g</b> dung dịch muối nồng độ <b>${p2}%</b>. Hỏi dung dịch thu được có nồng độ muối bằng <b>bao nhiêu phần trăm</b> (nhập số nguyên)?</p>`,
      acceptedAnswers: [String(pMix), `${pMix}%`],
      answerDisplay: `${pMix}%`,
      hintHtml: `Bảo toàn khối lượng chất tan (hoặc quy tắc đòn bẩy tỉ lệ nghịch khối lượng <code>${k1} : ${k2}</code>)!`,
      solutionHtml: `<p><b>Bước 1:</b> Tổng khối lượng dung dịch sau khi trộn là <code>${m1} + ${m2} = ${m1 + m2} g</code>.</p><p><b>Bước 2:</b> Tổng lượng muối nguyên chất là <code>${m1} × ${p1}% + ${m2} × ${p2}% = ${(m1 * p1 + m2 * p2) / 100} g</code>.</p><p><b>Bước 3 (Thử lại bằng đòn bẩy &amp; Kết luận):</b> Nồng độ mới là <code>${p1}% + ${frac(String(k2), String(step))} × (${p2}% − ${p1}%) = ${pMix}%</code> ✓. Đáp số: <b>${pMix}%</b>.</p>`
    };
  };

  GEN[209] = function (rng) {
    const A = rng.nextInt(4, 9), B = rng.nextInt(4, 8), C = rng.nextInt(4, 7);
    const ans = 2 * ((A - 2) * (B - 2) + (B - 2) * (C - 2) + (C - 2) * (A - 2));
    return {
      id: 209, grade: 7,
      title: 'Khối Hộp Sơn 6 Mặt — Đếm Khối Lập Phương Đơn Vị Sơn Đúng 1 Mặt',
      statementHtml: `<p>Một khối hộp chữ nhật kích thước <code>${A} × ${B} × ${C}</code> được sơn kín cả 6 mặt ngoài rồi cưa thành <code>${A * B * C}</code> khối lập phương nhỏ <code>1 × 1 × 1</code>. Hỏi có <b>bao nhiêu khối lập phương nhỏ được sơn ĐÚNG 1 MẶT</b>?</p>`,
      acceptedAnswers: [String(ans), `${ans} khối`, `${ans} khoi`],
      answerDisplay: `${ans} khối`,
      hintHtml: `Các khối sơn đúng 1 mặt nằm ở phần lõi phẳng bên trong 6 mặt chữ nhật sau khi bóc bỏ viền cạnh dày 1 ô: <code>(u − 2)(v − 2)</code>.`,
      solutionHtml: `<p><b>Bước 1:</b> Bóc viền 1 đơn vị quanh mỗi cặp mặt đối diện kích thước <code>u × v</code> còn lõi phẳng <code>(u − 2)(v − 2)</code>.</p><p><b>Bước 2:</b> Cộng 3 cặp mặt đối diện: <code>2 × [(${A}−2)(${B}−2) + (${B}−2)(${C}−2) + (${C}−2)(${A}−2)] = 2 × [${(A - 2) * (B - 2)} + ${(B - 2) * (C - 2)} + ${(C - 2) * (A - 2)}] = ${ans}</code>.</p><p><b>Bước 3 (Thử lại tổng bảo toàn):</b> <code>8</code> góc (3 mặt) + <code>${4 * (A + B + C - 6)}</code> cạnh (2 mặt) + <code>${ans}</code> (1 mặt) + <code>${(A - 2) * (B - 2) * (C - 2)}</code> lõi (0 mặt) = <code>${A * B * C}</code> khối ✓. Đáp số: <b>${ans}</b>.</p>`
    };
  };

  GEN[212] = function (rng) {
    const k = rng.nextInt(3, 5);
    const N = rng.nextInt(k + 4, 15);
    const ans = nCr(N - 1, k - 1);
    return {
      id: 212, grade: 7,
      title: 'Bài Toán Chia Kẹo Euler (Stars and Bars)',
      statementHtml: `<p>Có bao nhiêu cách chia <b>${N} tấm vé thưởng giống hệt nhau</b> cho <b>${k} câu lạc bộ</b> khác nhau sao cho câu lạc bộ nào cũng nhận được <b>ít nhất 1 tấm vé</b>?</p>`,
      acceptedAnswers: [String(ans), `${ans} cách`, `${ans} cach`],
      answerDisplay: `${ans} cách`,
      hintHtml: `Xếp <code>${N}</code> ngôi sao thành 1 hàng tạo ra <code>${N - 1}</code> khe ở giữa; đặt <code>${k - 1}</code> thanh vách ngăn vào các khe khác nhau!`,
      solutionHtml: `<p><b>Bước 1:</b> Giữa <code>${N}</code> tấm vé xếp thẳng hàng có đúng <code>${N} − 1 = ${N - 1}</code> khe trống bên trong.</p><p><b>Bước 2:</b> Mỗi cách đặt <code>${k} − 1 = ${k - 1}</code> vách ngăn vào <code>${N - 1}</code> khe tương ứng 1–1 với một nghiệm nguyên dương <code>x<sub>1</sub> + ··· + x<sub>${k}</sub> = ${N}</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Số cách chia là ${binom(String(N - 1), String(k - 1))} = <b>${ans}</b> cách.</p>`
    };
  };

  GEN[217] = function (rng) {
    const r = rng.nextInt(1, 36);
    const block = String(r * 27).padStart(3, '0'); // r/37 = (27r)/999 = 0.(d1 d2 d3)
    const K = rng.nextInt(2025, 2099);
    const rem = K % 3;
    const idx = rem === 0 ? 2 : rem - 1;
    const digit = block[idx];
    return {
      id: 217, grade: 7,
      title: 'Chu Kỳ Số Thập Phân Vô Hạn Tuần Hoàn r / 37',
      statementHtml: `<p>Khi viết phân số ${frac(String(r), '37')} dưới dạng số thập phân vô hạn tuần hoàn, hỏi <b>chữ số thứ ${K} ở sau dấu phẩy</b> là chữ số nào?</p>`,
      acceptedAnswers: [String(digit)],
      answerDisplay: String(digit),
      hintHtml: `Nhân cả tử và mẫu của ${frac(String(r), '37')} với <code>27</code> vì <code>37 × 27 = 999</code> để tìm ngay chu kỳ 3 chữ số!`,
      solutionHtml: `<p><b>Bước 1:</b> Vì <code>37 × 27 = 999</code>, ta có ${frac(String(r), '37')} = ${frac(String(r * 27), '999')} = <code>0.(${block})</code> tuần hoàn với chu kỳ độ dài <code>3</code> gồm 3 chữ số <code>${block[0]}, ${block[1]}, ${block[2]}</code>.</p><p><b>Bước 2:</b> Chia vị trí <code>${K}</code> cho độ dài chu kỳ <code>3</code>: <code>${K} = 3 × ${Math.floor(K / 3)} + ${rem}</code> (số dư bằng <code>${rem}</code>).</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Dư <code>${rem}</code> ứng với chữ số thứ <code>${idx + 1}</code> trong chu kỳ <code>(${block})</code> là chữ số <b>${digit}</b>.</p>`
    };
  };

  GEN[218] = function (rng) {
    const a1 = rng.nextInt(1, 5);
    const a2 = a1 + rng.nextInt(2, 5);
    const a3 = a2 + rng.nextInt(2, 5);
    const a4 = a3 + rng.nextInt(2, 5);
    const a5 = a4 + rng.nextInt(2, 6);
    const minVal = (a5 - a1) + (a4 - a2);
    return {
      id: 218, grade: 7,
      title: 'Cực Tiểu Tổng Khoảng Cách Giá Trị Tuyệt Đối Theo Trung Vị',
      statementHtml: `<p>Tìm <b>giá trị nhỏ nhất</b> của biểu thức tổng khoảng cách trên trục số với mọi số thực <code>x</code>:</p><div class="math-block">A(x) = |x − ${a1}| + |x − ${a2}| + |x − ${a3}| + |x − ${a4}| + |x − ${a5}|</div>`,
      acceptedAnswers: [String(minVal)],
      answerDisplay: String(minVal),
      hintHtml: `Ghép từng cặp đối xứng hai đầu <code>(|x − ${a1}| + |x − ${a5}|)</code>, <code>(|x − ${a2}| + |x − ${a4}|)</code> và chọn <code>x</code> tại đúng điểm trung vị ở giữa!`,
      solutionHtml: `<p><b>Bước 1:</b> Áp dụng BĐT <code>|u| + |v| ≥ |u + v|</code> cho hai cặp đối xứng: <code>|x − ${a1}| + |${a5} − x| ≥ ${a5 - a1}</code> và <code>|x − ${a2}| + |${a4} − x| ≥ ${a4 - a2}</code>, còn <code>|x − ${a3}| ≥ 0</code>.</p><p><b>Bước 2:</b> Cộng ba đánh giá cùng chiều được <code>A(x) ≥ ${a5 - a1} + ${a4 - a2} + 0 = ${minVal}</code>.</p><p><b>Bước 3 (Kiểm tra dấu bằng tại trung vị <code>x = ${a3}</code>):</b> Vì <code>${a1} &lt; ${a2} &lt; ${a3} &lt; ${a4} &lt; ${a5}</code>, thay <code>x = ${a3}</code> trực tiếp cho <code>A(${a3}) = ${a3 - a1} + ${a3 - a2} + 0 + ${a4 - a3} + ${a5 - a3} = ${minVal}</code> ✓. Đáp số: <b>${minVal}</b>.</p>`
    };
  };

  GEN[222] = function (rng) {
    const arr = Array.from({ length: 8 }, () => rng.nextInt(3, 19));
    const L = rng.nextInt(2, 4), R = rng.nextInt(6, 8);
    const P = [0];
    arr.forEach(v => P.push(P[P.length - 1] + v));
    const ans = P[R] - P[L - 1];
    return {
      id: 222, grade: 7,
      title: 'Mảng Cộng Dồn 1D (Prefix Sum) Truy Vấn Tổng Đoạn [L, R]',
      statementHtml: `<p>Cho mảng 8 số đánh chỉ số từ <code>1</code> đến <code>8</code> là <code>A = [${arr.join(', ')}]</code>. Gọi mảng cộng dồn <code>P[0] = 0, P[i] = A[1] + ··· + A[i]</code>. Hãy tính giá trị hiệu <b><code>P[${R}] − P[${L - 1}]</code></b> (tổng đoạn từ vị trí <code>${L}</code> đến <code>${R}</code>).</p>`,
      acceptedAnswers: [String(ans)],
      answerDisplay: String(ans),
      hintHtml: `<code>P[${R}] − P[${L - 1}]</code> triệt tiêu sạch <code>A[1..${L - 1}]</code>, còn lại đúng tổng các phần tử <code>A[${L}] + ··· + A[${R}]</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Lập mảng cộng dồn <code>P[0..8] = [${P.join(', ')}]</code>.</p><p><b>Bước 2:</b> Truy vấn nhanh trong <code>O(1)</code>: <code>P[${R}] − P[${L - 1}] = ${P[R]} − ${P[L - 1]} = ${ans}</code>.</p><p><b>Bước 3 (Thử lại trực tiếp):</b> Cộng các phần tử đoạn <code>[${L}..${R}]</code>: <code>${arr.slice(L - 1, R).join(' + ')} = ${ans}</code> khớp 100% ⇒ Đáp số: <b>${ans}</b>.</p>`
    };
  };

  // --- KHỐI 8 (8 BỘ SINH: 302, 305, 314, 315, 317, 318, 320, 321) ---
  GEN[302] = function (rng) {
    const a = rng.nextInt(2, 6), b = rng.nextInt(2, 6);
    const c = rng.nextInt(4, 24);
    const M = a * b + c;
    let cnt = 0;
    for (let d = 1; d <= M; d++) {
      if (M % d === 0) {
        const x = b + d, y = a + M / d;
        if (x > 0 && y > 0) cnt++;
      }
      // d âm: (x - b) = -d > -b => d < b và (y - a) = -M/d > -a => M/d < a
      if (M % d === 0) {
        const xNeg = b - d, yNeg = a - M / d;
        if (xNeg > 0 && yNeg > 0) cnt++;
      }
    }
    return {
      id: 302, grade: 8,
      title: 'Thủ Thuật Phân Tích SFFT Giải Phương Trình Nghiệm Nguyên Dương',
      statementHtml: `<p>Có tất cả bao nhiêu cặp <b>số nguyên dương <code>(x, y)</code></b> thỏa mãn phương trình: <code>xy − ${a}x − ${b}y = ${c}</code>?</p>`,
      acceptedAnswers: [String(cnt), `${cnt} cặp`, `${cnt} cap`],
      answerDisplay: `${cnt} cặp`,
      hintHtml: `Cộng thêm hằng số <code>${a} × ${b} = ${a * b}</code> vào cả hai vế để phân tích vế trái thành tích <code>(x − ${b})(y − ${a}) = ${M}</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Cộng <code>${a * b}</code> vào hai vế: <code>xy − ${a}x − ${b}y + ${a * b} = ${c} + ${a * b} ⇔ (x − ${b})(y − ${a}) = ${M}</code>.</p><p><b>Bước 2:</b> Nếu hai ngoặc cùng âm thì tích của chúng nhiều nhất là <code>(${b - 1})(${a - 1}) = ${(a - 1) * (b - 1)} &lt; ${M}</code> (vô nghiệm âm!), nên mọi ước nguyên dương <code>d</code> của <code>${M}</code> đều cho <code>x = ${b} + d &gt; 0</code> và <code>y = ${a} + ${M}/d &gt; 0</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Số cặp nghiệm nguyên dương đúng bằng số ước dương của <code>${M}</code> là <b>${cnt}</b> cặp.</p>`
    };
  };

  GEN[305] = function (rng) {
    const x0 = rng.nextInt(3, 6);
    const k = rng.nextInt(1, 3);
    const b = k * x0; // để b/x0 = k nguyên!
    const a = rng.nextInt(2, 4); // chú ý tại x0: a*x0^2 > b vì a>=2, x0>=3 => a*x0 >= 6 > k<=3 => x0 > sqrt(b/a)!
    const minVal = a * x0 + k;
    return {
      id: 305, grade: 8,
      title: 'Tách Điểm Rơi Bất Đẳng Thức AM–GM Trên Miền Bị Chặn',
      statementHtml: `<p>Cho số thực <code>x ≥ ${x0}</code>. Tìm <b>giá trị nhỏ nhất</b> của biểu thức: <code>P = ${a}x + ${frac(String(b), 'x')}</code>.</p>`,
      acceptedAnswers: [String(minVal)],
      answerDisplay: String(minVal),
      hintHtml: `Cẩn thận bẫy AM–GM trực tiếp rơi tại <code>x = √(${b}/${a}) &lt; ${x0}</code> nằm ngoài miền! Hãy chọn hệ số <code>α</code> sao cho <code>αx = ${b}/x</code> tại đúng biên <code>x = ${x0}</code>.`,
      solutionHtml: `<p><b>Bước 1:</b> Chọn điểm rơi tại biên <code>x = ${x0}</code>: tách <code>${a}x = ${frac(String(k), String(x0))}x + (${a} − ${frac(String(k), String(x0))})x</code>.</p><p><b>Bước 2:</b> Áp dụng AM–GM cho cụm đầu: <code>${frac(String(k), String(x0))}x + ${frac(String(b), 'x')} ≥ 2√${k * k} = ${2 * k}</code>; cụm sau do <code>x ≥ ${x0}</code> nên <code>(${a} − ${frac(String(k), String(x0))})x ≥ ${a * x0 - k}</code>.</p><p><b>Bước 3 (Cộng lại &amp; Kiểm tra dấu bằng):</b> <code>P ≥ ${2 * k} + ${a * x0 - k} = ${minVal}</code>, đạt được khi <code>x = ${x0}</code> (thử lại: <code>${a}×${x0} + ${b}/${x0} = ${minVal}</code> ✓). Đáp số: <b>${minVal}</b>.</p>`
    };
  };

  GEN[314] = function (rng) {
    const V = rng.nextInt(5, 12) * 2;
    const deg = rng.nextInt(3, 4);
    const E = (V * deg) / 2;
    const F = 2 + E - V;
    return {
      id: 314, grade: 8,
      title: 'Công Thức Đa Diện & Đồ Thị Phẳng Euler V − E + F = 2',
      statementHtml: `<p>Một đồ thị phẳng liên thông vẽ không có hai cạnh nào cắt nhau gồm <b>${V} đỉnh</b>, trong đó mỗi đỉnh đều nối với đúng <b>${deg} cạnh</b>. Hỏi đồ thị chia mặt phẳng thành tất cả <b>bao nhiêu miền</b> (tính cả miền vô hạn bên ngoài)?</p>`,
      acceptedAnswers: [String(F), `${F} miền`, `${F} mien`],
      answerDisplay: `${F} miền`,
      hintHtml: `Dùng bổ đề bắt tay <code>2E = ∑ deg(v) = ${V} × ${deg}</code> để tìm số cạnh <code>E</code>, sau đó thay vào công thức Euler <code>V − E + F = 2</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Theo bổ đề bắt tay, tổng bậc các đỉnh bằng <code>2E</code> ⇒ <code>E = (${V} × ${deg}) ÷ 2 = ${E}</code> cạnh.</p><p><b>Bước 2:</b> Áp dụng đặc trưng Euler cho đồ thị phẳng liên thông: <code>V − E + F = 2 ⇒ F = 2 − ${V} + ${E} = ${F}</code>.</p><p><b>Bước 3 (Thử lại):</b> Kiểm chứng <code>${V} − ${E} + ${F} = 2</code> khớp hoàn toàn ⇒ Đáp số: <b>${F}</b> miền.</p>`
    };
  };

  GEN[315] = function (rng) {
    const g = rng.nextInt(3, 9);
    const pairs = [[2, 3], [3, 5], [4, 7], [3, 7], [5, 8], [2, 5]];
    const [u, v] = rng.pick(pairs);
    const a = g * u, b = g * v;
    const ans = (1 << g) - 1;
    return {
      id: 315, grade: 8,
      title: 'Thuật Toán Euclid Trên Lũy Thừa Nhị Phân ƯCLN(2ᵃ − 1, 2ᵇ − 1)',
      statementHtml: `<p>Tính ước chung lớn nhất của hai số nguyên lớn: <b><code>ƯCLN(2<sup>${a}</sup> − 1, 2<sup>${b}</sup> − 1)</code></b> (nhập giá trị số tự nhiên thập phân).</p>`,
      acceptedAnswers: [String(ans)],
      answerDisplay: String(ans),
      hintHtml: `Định lý Euclid cho lũy thừa khẳng định <code>ƯCLN(2<sup>a</sup> − 1, 2<sup>b</sup> − 1) = 2<sup>ƯCLN(a, b)</sup> − 1</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Áp dụng phép chia Euclid trên hai số mũ <code>a = ${a}</code> và <code>b = ${b}</code>: vì <code>ƯCLN(${u}, ${v}) = 1</code> nên <code>ƯCLN(${a}, ${b}) = ${g}</code>.</p><p><b>Bước 2:</b> Theo bổ đề <code>(2<sup>m</sup> − 1) mod (2<sup>n</sup> − 1) = 2<sup>m mod n</sup> − 1</code>, suy ra <code>ƯCLN(2<sup>${a}</sup> − 1, 2<sup>${b}</sup> − 1) = 2<sup>${g}</sup> − 1</code>.</p><p><b>Bước 3 (Thử lại &amp; Tính giá trị):</b> <code>2<sup>${g}</sup> − 1 = ${1 << g} − 1 = ${ans}</code> ⇒ Đáp số: <b>${ans}</b>.</p>`
    };
  };

  GEN[317] = function (rng) {
    const a = rng.nextInt(1, 3), b = a + rng.nextInt(1, 3);
    const m = rng.nextInt(2, 7), n = rng.nextInt(-5, 9);
    const r1 = m * a + n, r2 = m * b + n;
    const c = b + rng.nextInt(2, 5);
    const rc = m * c + n;
    return {
      id: 317, grade: 8,
      title: 'Định Lý Phần Dư Bézout & Chia Đa Thức Bậc Hai',
      statementHtml: `<p>Đa thức <code>P(x)</code> khi chia cho <code>(x − ${a})</code> dư <b>${r1}</b>, khi chia cho <code>(x − ${b})</code> dư <b>${r2}</b>. Gọi <code>R(x)</code> là đa thức dư khi chia <code>P(x)</code> cho tích <code>(x − ${a})(x − ${b})</code>. Hãy tính giá trị <b><code>R(${c})</code></b>.</p>`,
      acceptedAnswers: [String(rc)],
      answerDisplay: String(rc),
      hintHtml: `Chia cho đa thức bậc 2 thì số dư có dạng bậc nhất <code>R(x) = mx + k</code>; dùng định lý Bézout <code>R(${a}) = P(${a}) = ${r1}</code> và <code>R(${b}) = P(${b}) = ${r2}</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Viết <code>P(x) = (x − ${a})(x − ${b})Q(x) + mx + k</code>. Thay <code>x = ${a}</code> và <code>x = ${b}</code> được hệ: <code>${a}m + k = ${r1}</code> và <code>${b}m + k = ${r2}</code>.</p><p><b>Bước 2:</b> Trừ vế với vế: <code>(${b} − ${a})m = ${r2 - r1} ⇒ m = ${m}</code>, suy ra <code>k = ${r1} − ${a}×${m} = ${n}</code> ⇒ <code>R(x) = ${m}x ${n >= 0 ? '+ ' + n : '− ' + Math.abs(n)}</code>.</p><p><b>Bước 3 (Thử lại &amp; Tính <code>R(${c})</code>):</b> Thay <code>x = ${c}</code> được <code>R(${c}) = ${m} × ${c} + (${n}) = ${rc}</code>. Đáp số: <b>${rc}</b>.</p>`
    };
  };

  GEN[318] = function (rng) {
    const s = rng.nextInt(4, 8);
    const q = rng.nextInt(3, 9);
    const r = rng.nextInt(1, 6);
    const ans = s * (s * s - 3 * q) + 3 * r;
    return {
      id: 318, grade: 8,
      title: 'Đồng Nhất Thức Đa Thức Đối Xứng Gauss a³ + b³ + c³',
      statementHtml: `<p>Cho ba số thực <code>a, b, c</code> thỏa mãn <code>a + b + c = ${s}</code>, <code>ab + bc + ca = ${q}</code> và <code>abc = ${r}</code>. Tính giá trị của tổng lập phương <b><code>S = a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup></code></b>.</p>`,
      acceptedAnswers: [String(ans)],
      answerDisplay: String(ans),
      hintHtml: `Áp dụng hằng đẳng thức Gauss <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> − 3abc = (a + b + c)(a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> − ab − bc − ca)</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Tính tổng bình phương <code>a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> = (a + b + c)<sup>2</sup> − 2(ab + bc + ca) = ${s * s} − ${2 * q} = ${s * s - 2 * q}</code>.</p><p><b>Bước 2:</b> Thay vào hằng đẳng thức Gauss: <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> − 3(${r}) = ${s} × (${s * s - 2 * q} − ${q}) = ${s * (s * s - 3 * q)}</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> Cộng thêm <code>3abc = ${3 * r}</code> được <code>S = ${s * (s * s - 3 * q)} + ${3 * r} = ${ans}</code>. Đáp số: <b>${ans}</b>.</p>`
    };
  };

  GEN[320] = function (rng) {
    const u = rng.nextInt(2, 5), v = u + rng.nextInt(1, 3);
    const scaleSide = rng.nextInt(2, 4);
    const c = u * scaleSide, b = v * scaleSide; // AB = c, AC = b
    const bcMult = rng.nextInt(1, 3);
    const a = (u + v) * bcMult; // đảm bảo a < b + c vì bcMult <= 3 < 2*scaleSide? Kiểm tra BĐT tam giác!
    // Đảm bảo |b - c| < a < b + c: |v-u|*scaleSide < (u+v)*bcMult < (u+v)*scaleSide
    const safeScale = Math.max(bcMult + 1, 3);
    const AB = u * safeScale, AC = v * safeScale, BC = (u + v) * bcMult;
    const BD = u * bcMult;
    return {
      id: 320, grade: 8,
      title: 'Định Lý Đường Phân Giác Trong Tam Giác',
      statementHtml: `<p>Cho tam giác <code>ABC</code> có <code>AB = ${AB} cm</code>, <code>AC = ${AC} cm</code> và cạnh đáy <code>BC = ${BC} cm</code>. Tia phân giác trong của góc <code>A</code> cắt cạnh <code>BC</code> tại <code>D</code>. Tính độ dài đoạn thẳng <b><code>BD</code></b> (đơn vị <code>cm</code>).</p>`,
      acceptedAnswers: [String(BD), `${BD} cm`],
      answerDisplay: `${BD} cm`,
      hintHtml: `Theo định lý đường phân giác trong: ${frac('BD', 'DC')} = ${frac('AB', 'AC')} = ${frac(String(u), String(v))}, tổng hai đoạn là <code>BD + DC = ${BC}</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Theo tính chất đường phân giác <code>AD</code> của <code>△ABC</code>, ta có tỉ số ${frac('BD', 'DC')} = ${frac('AB', 'AC')} = ${frac(String(AB), String(AC))} = ${frac(String(u), String(v))}.</p><p><b>Bước 2:</b> Áp dụng dãy tỉ số bằng nhau với <code>BD + DC = BC = ${BC}</code>: ${frac('BD', String(u))} = ${frac('BD + DC', `${u} + ${v}`)} = ${frac(String(BC), String(u + v))} = <code>${bcMult}</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> <code>BD = ${u} × ${bcMult} = ${BD} cm</code> và <code>DC = ${v * bcMult} cm</code> (tổng <code>${BD + v * bcMult} = ${BC} cm</code> ✓). Đáp số: <b>${BD}</b>.</p>`
    };
  };

  GEN[321] = function (rng) {
    const p = rng.nextInt(1, 3), q = p + rng.nextInt(1, 3); // BM/MC = p/q (M trên tia đối CB hoặc kéo dài BC: M ngoài BC có MB/MC = p/q)
    const u = rng.nextInt(1, 4), v = rng.nextInt(1, 4); // CE/EA = u/v
    // Menelaus cho đường thẳng M-F-E cắt BC tại M, AB tại F, CA tại E: (AF/FB)*(BM/MC)*(CE/EA) = 1 => AF/FB = (MC*EA)/(BM*CE) = (q*v)/(p*u)
    const ans = redFracStr(q * v, p * u);
    return {
      id: 321, grade: 8,
      title: 'Định Lý Menelaus Tính Tỉ Số Cắt Cạnh Tam Giác',
      statementHtml: `<p>Trên tia đối của tia <code>BC</code> lấy điểm <code>M</code> sao cho ${frac('MB', 'MC')} = ${frac(String(p), String(q))}. Trên cạnh <code>AC</code> của <code>△ABC</code> lấy điểm <code>E</code> sao cho ${frac('CE', 'EA')} = ${frac(String(u), String(v))}. Đường thẳng <code>ME</code> cắt cạnh <code>AB</code> tại <code>F</code>. Tính tỉ số <b>${frac('AF', 'FB')}</b> (nhập số nguyên hoặc phân số tối giản).</p>`,
      acceptedAnswers: [ans],
      answerDisplay: ans,
      hintHtml: `Áp dụng định lý Menelaus cho tam giác <code>ABC</code> với cát tuyến thẳng hàng <code>M – F – E</code>: ${frac('AF', 'FB')} × ${frac('BM', 'MC')} × ${frac('CE', 'EA')} = 1!`,
      solutionHtml: `<p><b>Bước 1:</b> Đường thẳng <code>MFE</code> cắt 3 đường chứa cạnh của <code>△ABC</code> tại <code>F ∈ AB</code>, <code>M</code> trên đường <code>BC</code> và <code>E ∈ CA</code>.</p><p><b>Bước 2:</b> Theo định lý Menelaus: ${frac('AF', 'FB')} × ${frac(String(p), String(q))} × ${frac(String(u), String(v))} = <code>1</code> ⇒ ${frac('AF', 'FB')} = ${frac(`${q} × ${v}`, `${p} × ${u}`)} = ${frac(String(q * v), String(p * u))}.</p><p><b>Bước 3 (Rút gọn &amp; Thử lại):</b> Rút gọn cho <code>ƯCLN(${q * v}, ${p * u}) = ${gcd(q * v, p * u)}</code> thu được <b>${ans}</b>.</p>`
    };
  };

  // --- KHỐI 9 (8 BỘ SINH: 406, 407, 410, 417, 418, 419, 420, 423) ---
  GEN[407] = function (rng) {
    const halfChord = rng.nextInt(4, 15);
    const chord = 2 * halfChord;
    const k = halfChord * halfChord;
    return {
      id: 407, grade: 9,
      title: 'Bất Biến Diện Tích Hình Vành Khuyên Qua Dây Cung Tiếp Tuyến',
      statementHtml: `<p>Cho hai đường tròn đồng tâm <code>(O; R)</code> và <code>(O; r)</code> với <code>R &gt; r</code>. Một dây cung <code>AB = ${chord} cm</code> của đường tròn lớn tiếp xúc với đường tròn nhỏ tại <code>M</code>. Biết diện tích hình vành khuyên giới hạn bởi hai đường tròn bằng <code>kπ (cm<sup>2</sup>)</code>, hãy tìm hằng số <b><code>k</code></b>.</p>`,
      acceptedAnswers: [String(k), `${k}π`, `${k}pi`],
      answerDisplay: String(k),
      hintHtml: `Hạ <code>OM ⊥ AB</code> thì <code>OM = r</code> và <code>MA = ${halfChord}</code>; áp dụng Pythagore tìm ngay hiệu <code>R<sup>2</sup> − r<sup>2</sup></code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Vì <code>AB</code> tiếp xúc đường tròn nhỏ tại <code>M</code> nên <code>OM ⊥ AB</code> và <code>OM = r</code>, đồng thời <code>M</code> là trung điểm dây <code>AB</code> nên <code>MA = ${chord} ÷ 2 = ${halfChord} cm</code>.</p><p><b>Bước 2:</b> Trong tam giác vuông <code>OMA</code>: <code>R<sup>2</sup> − r<sup>2</sup> = OA<sup>2</sup> − OM<sup>2</sup> = MA<sup>2</sup> = ${halfChord}<sup>2</sup> = ${k}</code>.</p><p><b>Bước 3 (Thử lại suy biến <code>r → 0</code>):</b> Diện tích vành khuyên <code>S = π(R<sup>2</sup> − r<sup>2</sup>) = ${k}π</code> ⇒ <b>k = ${k}</b>.</p>`
    };
  };

  GEN[410] = function (rng) {
    const c = rng.nextInt(2, 9);
    const ans = 24 + 5 * c;
    return {
      id: 410, grade: 9,
      title: 'Đặt Đa Thức Phụ Q(x) = P(x) − cx Cho Đa Thức Bậc Bốn',
      statementHtml: `<p>Cho đa thức bậc bốn hệ số cao nhất bằng <code>1</code> là <code>P(x) = x<sup>4</sup> + ax<sup>3</sup> + bx<sup>2</sup> + dx + e</code> thỏa mãn <code>P(1) = ${c}</code>, <code>P(2) = ${2 * c}</code>, <code>P(3) = ${3 * c}</code> và <code>P(4) = ${4 * c}</code>. Tính giá trị <b><code>P(5)</code></b>.</p>`,
      acceptedAnswers: [String(ans)],
      answerDisplay: String(ans),
      hintHtml: `Đừng đoán nhầm <code>P(5) = ${5 * c}</code>! Xét đa thức bậc bốn <code>Q(x) = P(x) − ${c}x</code> có đủ 4 nghiệm <code>1, 2, 3, 4</code>.`,
      solutionHtml: `<p><b>Bước 1:</b> Đặt <code>Q(x) = P(x) − ${c}x</code>. Khi đó <code>Q(x)</code> vẫn là đa thức bậc 4 có hệ số bậc cao nhất bằng <code>1</code> và <code>Q(1) = Q(2) = Q(3) = Q(4) = 0</code>.</p><p><b>Bước 2:</b> Theo định lý Bézout, <code>Q(x) = (x − 1)(x − 2)(x − 3)(x − 4) ⇒ P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + ${c}x</code>.</p><p><b>Bước 3 (Thử lại &amp; Tính <code>P(5)</code>):</b> Thay <code>x = 5</code>: <code>P(5) = 4 × 3 × 2 × 1 + ${c} × 5 = 24 + ${5 * c} = ${ans}</code>. Đáp số: <b>${ans}</b>.</p>`
    };
  };

  GEN[406] = function (rng) {
    const n = rng.nextInt(4, 7);
    const pow2 = 1 << n;
    const sign = n % 2 === 0 ? 1 : -1;
    const num = (pow2 + 2 * sign) / 3; // luôn chia hết cho 3!
    const den = pow2;
    const ans = redFracStr(num, den);
    return {
      id: 406, grade: 9,
      title: 'Truy Hồi Xác Suất Xích Markov Trên Tam Giác Đều',
      statementHtml: `<p>Một chú ếch xuất phát ở đỉnh <code>A</code> của tam giác <code>ABC</code>. Mỗi giây chú nhảy sang một trong hai đỉnh kề nó với xác suất đều <code>1/2</code>. Tính xác suất để sau đúng <b>${n} bước nhảy</b>, chú ếch quay trở lại đỉnh <code>A</code> (nhập phân số tối giản <code>p/q</code>).</p>`,
      acceptedAnswers: [ans],
      answerDisplay: ans,
      hintHtml: `Gọi <code>p<sub>k</sub></code> là xác suất ở tại <code>A</code> sau <code>k</code> bước. Để bước <code>k</code> ở tại <code>A</code> thì bước <code>k − 1</code> phải ở ngoài <code>A</code> (xác suất <code>1 − p<sub>k−1</sub></code>) rồi nhảy về <code>A</code> với xác suất <code>1/2</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Thiết lập hệ thức truy hồi <code>p<sub>k</sub> = ${frac('1', '2')}(1 − p<sub>k−1</sub>)</code> với <code>p<sub>0</sub> = 1</code>, hay <code>p<sub>k</sub> − ${frac('1', '3')} = −${frac('1', '2')}(p<sub>k−1</sub> − ${frac('1', '3')})</code>.</p><p><b>Bước 2:</b> Công thức tổng quát: <code>p<sub>n</sub> = ${frac('1', '3')} + ${frac('2', '3')}(−${frac('1', '2')})<sup>n</sup></code>.</p><p><b>Bước 3 (Thay <code>n = ${n}</code> &amp; Rút gọn):</b> <code>p<sub>${n}</sub> = ${frac(String(pow2 + 2 * sign), String(3 * pow2))} = ${redFracHtml(num, den)}</code> ⇒ Đáp số tối giản: <b>${ans}</b>.</p>`
    };
  };

  GEN[417] = function (rng) {
    const x0 = rng.nextInt(2, 12);
    const v = rng.nextInt(1, 4);
    const u = v + rng.nextInt(2, 4);
    const a = u * u - x0, b = v * v - x0;
    const s = u + v;
    const fmtShift = val => val === 0 ? 'x' : (val > 0 ? `x + ${val}` : `x − ${Math.abs(val)}`);
    return {
      id: 417, grade: 9,
      title: 'Phương Trình Vô Tỉ Nhân Liên Hợp & Tính Đơn Điệu',
      statementHtml: `<p>Giải phương trình vô tỉ trên tập số thực (nhập nghiệm <code>x</code>):</p><div class="math-block">√(${fmtShift(a)}) + √(${fmtShift(b)}) = ${s}</div>`,
      acceptedAnswers: [String(x0), `x = ${x0}`, `x=${x0}`],
      answerDisplay: `x = ${x0}`,
      hintHtml: `Hàm số vế trái đồng biến nghiêm ngặt trên miền xác định; nhân lượng liên hợp lấy hiệu dưới căn <code>(${fmtShift(a)}) − (${fmtShift(b)}) = ${a - b}</code> chia cho <code>${s}</code>!`,
      solutionHtml: `<p><b>Bước 1 (ĐKXĐ):</b> <code>x ≥ ${Math.max(-a, -b)}</code>. Đặt <code>U = √(${fmtShift(a)}) ≥ 0</code>, <code>V = √(${fmtShift(b)}) ≥ 0</code> thì <code>U + V = ${s}</code> và <code>U<sup>2</sup> − V<sup>2</sup> = ${a - b}</code>.</p><p><b>Bước 2:</b> Chia hai đẳng thức được <code>U − V = ${frac(String(a - b), String(s))} = ${u - v}</code>. Cộng với <code>U + V = ${s}</code> cho <code>2U = ${2 * u} ⇒ U = ${u} ⇒ ${fmtShift(a)} = ${u * u} ⇒ x = ${x0}</code>.</p><p><b>Bước 3 (Thử lại vào phương trình gốc):</b> <code>√(${x0 + a}) + √(${x0 + b}) = ${u} + ${v} = ${s}</code> thỏa mãn ĐKXĐ ✓ ⇒ Đáp số: <b>${x0}</b>.</p>`
    };
  };

  GEN[418] = function (rng) {
    const x0 = rng.nextInt(1, 5);
    const y0 = x0 + rng.nextInt(1, 5);
    const S = x0 + y0, M = x0 * x0 + y0 * y0, P = x0 * y0;
    const cubes = x0 ** 3 + y0 ** 3;
    return {
      id: 418, grade: 9,
      title: 'Hệ Phương Trình Đối Xứng Loại I & Định Lý Viète Đảo',
      statementHtml: `<p>Cho hai số thực <code>x, y</code> thỏa mãn hệ <code>x + y = ${S}</code> và <code>x<sup>2</sup> + y<sup>2</sup> = ${M}</code>. Không cần tách lẻ từng trường hợp hoán vị, hãy tính giá trị biểu thức <b><code>T = x<sup>3</sup> + y<sup>3</sup></code></b>.</p>`,
      acceptedAnswers: [String(cubes)],
      answerDisplay: String(cubes),
      hintHtml: `Từ <code>S = x + y = ${S}</code> và <code>x<sup>2</sup> + y<sup>2</sup> = S<sup>2</sup> − 2P = ${M}</code>, tìm tích <code>P = xy</code> rồi thay vào <code>x<sup>3</sup> + y<sup>3</sup> = S<sup>3</sup> − 3SP</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Tính tích <code>P = xy = ${frac(`(${S})<sup>2</sup> − ${M}`, '2')} = ${frac(String(S * S - M), '2')} = ${P}</code> (kiểm tra <code>Δ = S<sup>2</sup> − 4P = ${S * S - 4 * P} ≥ 0</code> có nghiệm thực).</p><p><b>Bước 2:</b> Thay vào hằng đẳng thức bậc ba: <code>T = x<sup>3</sup> + y<sup>3</sup> = S<sup>3</sup> − 3SP = ${S}<sup>3</sup> − 3 × ${S} × ${P} = ${S ** 3} − ${3 * S * P} = ${cubes}</code>.</p><p><b>Bước 3 (Thử lại bằng nghiệm cụ thể):</b> Hai nghiệm của <code>t<sup>2</sup> − ${S}t + ${P} = 0</code> là <code>{${x0}, ${y0}}</code>, kiểm tra <code>${x0}<sup>3</sup> + ${y0}<sup>3</sup> = ${x0 ** 3} + ${y0 ** 3} = ${cubes}</code> ✓. Đáp số: <b>${cubes}</b>.</p>`
    };
  };

  GEN[419] = function (rng) {
    const a = rng.nextInt(2, 6), b = rng.nextInt(3, 7);
    const sumAB = a + b;
    const S = rng.nextInt(2, 9);
    const ans = redFracStr(sumAB * sumAB, S);
    return {
      id: 419, grade: 9,
      title: 'Bất Đẳng Thức Cauchy–Schwarz Dạng Cộng Mẫu Engel (Titu)',
      statementHtml: `<p>Cho hai số thực dương <code>x, y &gt; 0</code> thỏa mãn <code>x + y = ${S}</code>. Tìm <b>giá trị nhỏ nhất</b> của biểu thức (nhập số nguyên hoặc phân số tối giản):</p><div class="math-block">P = ${frac(String(a * a), 'x')} + ${frac(String(b * b), 'y')}</div>`,
      acceptedAnswers: [ans],
      answerDisplay: ans,
      hintHtml: `Áp dụng BĐT cộng mẫu Cauchy–Schwarz (Bổ đề Titu): ${frac('a<sup>2</sup>', 'x')} + ${frac('b<sup>2</sup>', 'y')} ≥ ${frac('(a + b)<sup>2</sup>', 'x + y')}!`,
      solutionHtml: `<p><b>Bước 1:</b> Với <code>x, y &gt; 0</code>, theo BĐT Cauchy–Schwarz dạng Engel: <code>P = ${frac(`${a}<sup>2</sup>`, 'x')} + ${frac(`${b}<sup>2</sup>`, 'y')} ≥ ${frac(`(${a} + ${b})<sup>2</sup>`, 'x + y')} = ${frac(String(sumAB * sumAB), String(S))}</code>.</p><p><b>Bước 2:</b> Dấu đẳng thức xảy ra khi và chỉ khi ${frac(String(a), 'x')} = ${frac(String(b), 'y')} = ${frac(String(sumAB), String(S))}, tức <code>x = ${redFracStr(a * S, sumAB)} &gt; 0</code> và <code>y = ${redFracStr(b * S, sumAB)} &gt; 0</code>.</p><p><b>Bước 3 (Rút gọn &amp; Kết luận):</b> Rút gọn ${frac(String(sumAB * sumAB), String(S))} được giá trị nhỏ nhất <b>${ans}</b>.</p>`
    };
  };

  GEN[420] = function (rng) {
    const m = rng.nextInt(-5, 6);
    const n = rng.nextInt(2, 9); // n > 0 => -n < 0 nên phương trình x^2 - mx - n = 0 luôn có ac = -n < 0 => 2 nghiệm trái dấu!
    const ans = m * m + 2 * n;
    return {
      id: 420, grade: 9,
      title: 'Tương Giao Parabol – Đường Thẳng & Hệ Thức Viète',
      statementHtml: `<p>Trong mặt phẳng tọa độ <code>Oxy</code>, đường thẳng <code>(d): y = ${m === 0 ? '' : (m === 1 ? 'x + ' : (m === -1 ? '−x + ' : m + 'x + '))}${n}</code> cắt Parabol <code>(P): y = x<sup>2</sup></code> tại hai điểm phân biệt có hoành độ <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính giá trị biểu thức <b><code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code></b>.</p>`,
      acceptedAnswers: [String(ans)],
      answerDisplay: String(ans),
      hintHtml: `Lập phương trình hoành độ giao điểm <code>x<sup>2</sup> − (${m})x − ${n} = 0</code> (có <code>a·c = −${n} &lt; 0</code> luôn có 2 nghiệm phân biệt), rồi dùng Viète <code>x<sub>1</sub> + x<sub>2</sub> = ${m}</code> và <code>x<sub>1</sub>x<sub>2</sub> = −${n}</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Phương trình hoành độ giao điểm là <code>x<sup>2</sup> − (${m})x − ${n} = 0</code>. Vì <code>1 × (−${n}) = −${n} &lt; 0</code> nên luôn có 2 nghiệm trái dấu <code>x<sub>1</sub>, x<sub>2</sub></code>.</p><p><b>Bước 2:</b> Theo định lý Viète: <code>x<sub>1</sub> + x<sub>2</sub> = ${m}</code> và <code>x<sub>1</sub>x<sub>2</sub> = −${n}</code>.</p><p><b>Bước 3 (Thử lại &amp; Kết luận):</b> <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = (${m})<sup>2</sup> − 2(−${n}) = ${m * m} + ${2 * n} = ${ans}</code> (cũng chính là tổng hai tung độ <code>y<sub>1</sub> + y<sub>2</sub></code> ✓). Đáp số: <b>${ans}</b>.</p>`
    };
  };

  GEN[423] = function (rng) {
    const W = rng.nextInt(7, 11);
    const items = [
      { w: 2, v: rng.nextInt(3, 6) },
      { w: 3, v: rng.nextInt(5, 9) },
      { w: 4, v: rng.nextInt(7, 12) },
      { w: 5, v: rng.nextInt(9, 15) }
    ];
    const dp = new Array(W + 1).fill(0);
    items.forEach(it => {
      for (let cap = W; cap >= it.w; cap--) {
        if (dp[cap - it.w] + it.v > dp[cap]) dp[cap] = dp[cap - it.w] + it.v;
      }
    });
    const ans = dp[W];
    const desc = items.map((it, i) => `Món ${i + 1} (nặng <code>${it.w} kg</code>, giá trị <code>${it.v}</code>)`).join('; ');
    return {
      id: 423, grade: 9,
      title: 'Quy Hoạch Động Cái Túi 0/1 (0/1 Knapsack DP)',
      statementHtml: `<p>Một ba lô chịu tải tối đa <b>${W} kg</b>. Có 4 món đồ (mỗi món chỉ được chọn tối đa 1 lần): ${desc}. Tìm <b>tổng giá trị lớn nhất</b> có thể xếp vào ba lô mà không vượt quá <code>${W} kg</code>.</p>`,
      acceptedAnswers: [String(ans)],
      answerDisplay: String(ans),
      hintHtml: `Lập mảng quy hoạch động <code>dp[0..${W}]</code> và duyệt từng món cập nhật ngược từ <code>c = ${W}</code> về <code>w<sub>i</sub></code>: <code>dp[c] = max(dp[c], dp[c − w<sub>i</sub>] + v<sub>i</sub>)</code>!`,
      solutionHtml: `<p><b>Bước 1:</b> Khởi tạo mảng <code>dp[0..${W}] = 0</code>, trong đó <code>dp[c]</code> là tổng giá trị lớn nhất với tải trọng tối đa <code>c</code>.</p><p><b>Bước 2:</b> Sau khi cập nhật tuần tự cả 4 món đồ theo công thức chuyển trạng thái 0/1 Knapsack, bảng trạng thái cuối cùng là <code>dp = [${dp.join(', ')}]</code>.</p><p><b>Bước 3 (Đối chiếu tổ hợp con tối ưu &amp; Kết luận):</b> Giá trị tối ưu tại tải trọng <code>W = ${W}</code> là <code>dp[${W}] =</code> <b>${ans}</b>.</p>`
    };
  };

  window.PARAMETRIC_DRILL_GENERATORS_V31 = GEN;

  // Deterministic self-test helper used by our verification gate (32 generators × N seeds)
  window.runParametricGeneratorsSelfAudit = function (seedsPerGen) {
    const count = seedsPerGen || 100;
    const ids = Object.keys(GEN).map(Number);
    const failures = [];
    const runtime = window.OLYMPIAD_RUNTIME;
    ids.forEach(id => {
      for (let s = 1; s <= count; s++) {
        const rng = makeSeededRng(id * 10007 + s * 7919);
        const inst = GEN[id](rng);
        if (!inst || !inst.statementHtml || !Array.isArray(inst.acceptedAnswers) || !inst.acceptedAnswers.length) {
          failures.push(`Gen ${id} seed ${s}: empty output`);
          continue;
        }
        if (runtime && typeof runtime.gradeAnswer === 'function') {
          const res = runtime.gradeAnswer(inst.acceptedAnswers[0], inst.acceptedAnswers);
          if (res.status !== 'correct') {
            failures.push(`Gen ${id} seed ${s}: self-answer "${inst.acceptedAnswers[0]}" failed gradeAnswer`);
          }
        }
        const stripped = (inst.statementHtml + ' ' + inst.hintHtml + ' ' + inst.solutionHtml).replace(/<[^>]+>/g, ' ');
        if (/(<=|>=|!=|->|\^[0-9a-zA-Z]|\\[a-zA-Z]+)/.test(stripped)) {
          failures.push(`Gen ${id} seed ${s}: raw ASCII/LaTeX leak in HTML`);
        }
      }
    });
    return { generatorCount: ids.length, totalRuns: ids.length * count, failures };
  };

  // ==========================================================================
  // PHẦN 2: GIAO DIỆN NGĂN LUYỆN BIẾN SỐ MỚI VÔ HẠN (#parametric-drill-drawer)
  // ==========================================================================
  let drillOpen = false;
  let activeDrillInst = null;
  let drillHintShown = false;
  let drillSolShown = false;
  let drillStreak = 0;

  try {
    drillStreak = parseInt(localStorage.getItem('olympiad_drill_streak_v31') || '0', 10) || 0;
  } catch (_) {}

  function saveDrillStreak() {
    try { localStorage.setItem('olympiad_drill_streak_v31', String(drillStreak)); } catch (_) {}
  }

  function syncVizBanner() {
    const banner = document.getElementById('viz-param-sync-banner');
    if (banner) banner.classList.toggle('hidden', !drillOpen);
  }

  window.syncParametricDrillForProblem = function (probId) {
    const btn = document.getElementById('btn-param-drill');
    const drawer = document.getElementById('parametric-drill-drawer');
    const hasGen = Boolean(GEN[probId]);
    if (btn) btn.classList.toggle('hidden', !hasGen);
    if (!hasGen || (activeDrillInst && activeDrillInst.id !== probId)) {
      drillOpen = false;
      activeDrillInst = null;
      if (drawer) drawer.classList.add('hidden');
      syncVizBanner();
    }
  };

  function renderDrillDrawer() {
    const drawer = document.getElementById('parametric-drill-drawer');
    if (!drawer) return;
    if (!drillOpen || !activeDrillInst) {
      drawer.classList.add('hidden');
      syncVizBanner();
      return;
    }
    drawer.classList.remove('hidden');
    syncVizBanner();

    drawer.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--border);">
        <div>
          <span class="badge" style="background:rgba(139,92,246,0.18);color:var(--fg);border:1px solid rgba(139,92,246,0.55);font-weight:850;">🎲 ĐỀ SINH TỰ ĐỘNG — THAM SỐ MỚI</span>
          <span style="font-size:13.8px;font-weight:850;color:var(--fg);margin-left:6px;">${activeDrillInst.title}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:12.2px;font-weight:800;color:var(--amber);">🔥 Chuỗi đúng: ${drillStreak}</span>
          <button type="button" class="btn-strip-action btn-strip-drill" onclick="rerollParametricDrill()">🎲 Đổi bộ số khác</button>
          <button type="button" class="btn-strip-action" onclick="toggleParametricDrill(false)">✕ Đóng</button>
        </div>
      </div>

      <div class="statement-flat" style="margin-bottom:11px;">${activeDrillInst.statementHtml}</div>

      <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;">
        <input id="param-drill-input" type="text" class="ans-input" style="flex:1 1 180px;" autocomplete="off" placeholder="Nhập đáp số cho bộ tham số mới này..." onkeydown="if(event.key==='Enter')checkParametricDrillAnswer()" />
        <button type="button" class="btn btn-primary stepper-btn" onclick="checkParametricDrillAnswer()">✓ Chấm số mới</button>
        <button type="button" class="btn btn-amber stepper-btn" onclick="toggleParametricDrillHint()">💡 Gợi ý</button>
        <button type="button" class="btn stepper-btn" onclick="revealParametricDrillSolution()">📖 Lời giải theo tham số</button>
      </div>

      <div id="param-drill-feedback" class="feedback-msg hidden" style="margin-top:9px;"></div>

      <div id="param-drill-hint" class="hint-box ${drillHintShown ? '' : 'hidden'}" style="margin-top:9px;">
        <b>💡 Gợi ý theo bộ số này:</b> ${activeDrillInst.hintHtml}
      </div>

      <div id="param-drill-sol" class="${drillSolShown ? '' : 'hidden'}" style="margin-top:10px;padding:12px 14px;border-radius:10px;background:var(--card);border:1px solid var(--border-bright);font-size:13.8px;line-height:1.62;">
        <div style="font-weight:900;color:var(--primary);margin-bottom:6px;">📐 Lời giải tự động thay tham số — Đáp số: ${activeDrillInst.answerDisplay}</div>
        ${activeDrillInst.solutionHtml}
      </div>
    `;
    if (window.OLYMPIAD_RUNTIME && typeof window.OLYMPIAD_RUNTIME.enhanceMath === 'function') {
      window.OLYMPIAD_RUNTIME.enhanceMath();
    }
  }

  window.toggleParametricDrill = function (forceState) {
    const rt = window.OLYMPIAD_RUNTIME;
    const pid = rt ? rt.getCurrentProblemId() : null;
    if (!pid || !GEN[pid]) return;
    drillOpen = typeof forceState === 'boolean' ? forceState : !drillOpen;
    if (drillOpen && (!activeDrillInst || activeDrillInst.id !== pid)) {
      activeDrillInst = GEN[pid](makeSeededRng());
      drillHintShown = false;
      drillSolShown = false;
    }
    renderDrillDrawer();
  };

  window.rerollParametricDrill = function () {
    const rt = window.OLYMPIAD_RUNTIME;
    const pid = rt ? rt.getCurrentProblemId() : (activeDrillInst && activeDrillInst.id);
    if (!pid || !GEN[pid]) return;
    drillOpen = true;
    activeDrillInst = GEN[pid](makeSeededRng());
    drillHintShown = false;
    drillSolShown = false;
    renderDrillDrawer();
  };

  window.toggleParametricDrillHint = function () {
    drillHintShown = !drillHintShown;
    const el = document.getElementById('param-drill-hint');
    if (el) el.classList.toggle('hidden', !drillHintShown);
  };

  window.revealParametricDrillSolution = function () {
    drillSolShown = true;
    const el = document.getElementById('param-drill-sol');
    if (el) el.classList.remove('hidden');
  };

  window.checkParametricDrillAnswer = function () {
    if (!activeDrillInst || !window.OLYMPIAD_RUNTIME) return;
    const inp = document.getElementById('param-drill-input');
    const fb = document.getElementById('param-drill-feedback');
    if (!inp || !fb) return;
    const res = window.OLYMPIAD_RUNTIME.gradeAnswer(inp.value, activeDrillInst.acceptedAnswers);
    fb.classList.remove('hidden');
    if (res.status === 'empty') {
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = 'Hãy nhập đáp số trước khi bấm Chấm số mới.';
      return;
    }
    if (res.status === 'unsimplified') {
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = `Giá trị phân số "${res.raw}" đã đúng nhưng chưa tối giản! Hãy rút gọn tử và mẫu nhé.`;
      return;
    }
    if (res.status === 'correct') {
      if (!drillSolShown) {
        drillStreak++;
        saveDrillStreak();
      }
      drillSolShown = true;
      window.OLYMPIAD_RUNTIME.playSuccessChime();
      renderDrillDrawer();
      const inpAfter = document.getElementById('param-drill-input');
      const fbAfter = document.getElementById('param-drill-feedback');
      if (inpAfter) {
        inpAfter.value = res.raw;
        inpAfter.classList.add('input-correct');
      }
      if (fbAfter) {
        fbAfter.classList.remove('hidden');
        fbAfter.style.background = 'var(--primary-soft)';
        fbAfter.style.color = 'var(--primary)';
        fbAfter.innerHTML = `<span>★ <b>Chính xác tuyệt đối (${activeDrillInst.answerDisplay})!</b> Bạn đã nắm vững bản chất bất kể đề đổi số.</span><button type="button" class="btn btn-primary stepper-btn" onclick="rerollParametricDrill()">🎲 Thử bộ số mới tiếp →</button>`;
      }
      return;
    }
    drillStreak = 0;
    saveDrillStreak();
    fb.style.background = 'var(--rose-soft)';
    fb.style.color = 'var(--rose)';
    fb.textContent = 'Chưa khớp đáp số — hãy kiểm tra lại phép tính hoặc bấm Gợi ý nhé!';
  };

  // ==========================================================================
  // PHẦN 3: 5 THỂ THỨC PHÒNG THI THỬ BẤM GIỜ + SỔ TAY CÂU CẦN ÔN + IN BỘ ĐỀ A4
  // ==========================================================================
  const MOCK_FORMATS = [
    {
      key: 'ams6',
      badge: 'Việt Nam • Đầu cấp Lớp 6 • 45 Phút',
      title: 'Đề Thi Thử Tuyển Sinh Lớp 6 Chuyên Hà Nội – Amsterdam & Trần Đại Nghĩa',
      count: 10,
      minutes: 45,
      grades: [6],
      desc: '10 bài toán điền đáp số chọn lọc đủ 6 trục: Số học đồng dư, Công việc & Chuyển động, Tỉ số diện tích & Khối 3D, Xác suất – Thống kê, Bất biến & Tìm kiếm nhị phân.',
      domainQuota: { num: 2, alg: 2, geo: 2, comb: 2, prob: 1, cs: 1 }
    },
    {
      key: 'amc8',
      badge: 'Quốc tế MAA • Chuẩn 25 Câu • 40 Phút',
      title: 'Đề Thi Thử Quốc Tế MAA AMC 8 (Full 25 Câu Phân Hóa Tăng Dần)',
      count: 25,
      minutes: 40,
      grades: [6, 7, 8],
      desc: 'Đúng chuẩn 25 câu / 40 phút của Hiệp hội Toán học Hoa Kỳ: Câu 1–10 khởi động nhanh, Câu 11–18 vận dụng liên môn, Câu 19–25 phân hóa Huy chương Vàng.',
      domainQuota: { num: 5, alg: 4, geo: 5, comb: 4, prob: 4, cs: 3 }
    },
    {
      key: 'hsg78',
      badge: 'HSG Quận/Tỉnh & UKMT/BAMO • 120 Phút',
      title: 'Đề Thi Chọn Học Sinh Giỏi Toán THCS Khối Lớp 7 – Lớp 8',
      count: 6,
      minutes: 120,
      grades: [7, 8],
      desc: '6 bài trọng tâm trải đều 6 trục chuyên môn: Số học Euclid/Chu kỳ, Đa thức Bézout & Tỉ lệ thức, Hình học Đồng dạng – Menelaus, Cực hạn/Đồ thị Euler, Kỳ vọng & Thuật toán.',
      domainQuota: { num: 1, alg: 1, geo: 1, comb: 1, prob: 1, cs: 1 }
    },
    {
      key: 'chuyen10',
      badge: 'Tuyển sinh Lớp 10 Chuyên • 150 Phút',
      title: 'Đề Thi Thử Vào Lớp 10 Chuyên Toán (Cấu Trúc KHTN • ĐHSP • Ams • PTNK)',
      count: 5,
      minutes: 150,
      grades: [9],
      desc: 'Đúng cấu trúc 5 bài kinh điển 150 phút: Bài 1 Phương trình vô tỉ/Hệ PT & Viète • Bài 2 Số học nghiệm nguyên • Bài 3 BĐT Cauchy–Schwarz/UCT • Bài 4 Hình đường tròn • Bài 5 Tổ hợp Dirichlet.',
      customBuilder: function (pool, rng) {
        const g9 = pool.filter(x => x.grade === 9);
        const pickFrom = (pred, used) => {
          const cands = g9.filter(x => !used.has(x.key) && pred(x));
          if (!cands.length) return null;
          const chosen = rng.pick(cands);
          used.add(chosen.key);
          return chosen;
        };
        const used = new Set();
        const items = [
          pickFrom(x => [401, 410, 412, 417, 418, 420].includes(x.prob.id), used) || pickFrom(x => x.prob.domain === 'alg', used),
          pickFrom(x => x.prob.domain === 'num', used),
          pickFrom(x => [414, 419].includes(x.prob.id), used) || pickFrom(x => x.prob.domain === 'alg', used),
          pickFrom(x => x.prob.domain === 'geo', used),
          pickFrom(x => x.prob.domain === 'comb' || x.prob.domain === 'prob', used)
        ].filter(Boolean);
        while (items.length < 5) {
          const extra = pickFrom(() => true, used);
          if (!extra) break;
          items.push(extra);
        }
        return items;
      }
    },
    {
      key: 'chuyentin',
      badge: 'Chuyên Tin & Tin Học Trẻ Bảng B • 90 Phút',
      title: 'Đề Thi Thử Vào 10 Chuyên Tin & Tin Học Trẻ THCS (Tư Duy Thuật Toán)',
      count: 6,
      minutes: 90,
      grades: [6, 7, 8, 9],
      desc: '6 bài thuật toán cốt lõi giải trên mô hình Toán – Tin: Tìm kiếm nhị phân, Mảng cộng dồn & Stack RPN, Hai con trỏ O(N), Chặt nhị phân kết quả, Cây BST/DFA/Hamming, BFS & Quy hoạch động DP.',
      customBuilder: function (pool, rng) {
        const csPool = pool.filter(x => x.prob.domain === 'cs');
        const usedArch = new Set();
        const picked = [];
        // Chọn phân tầng từ Lớp 6 -> Lớp 9 không trùng chuyên đề
        [6, 7, 8, 8, 9, 9].forEach(g => {
          const cands = csPool.filter(x => x.grade === g && !usedArch.has(x.prob.id));
          const fallback = csPool.filter(x => !usedArch.has(x.prob.id));
          const src = cands.length ? cands : fallback;
          if (src.length) {
            const it = rng.pick(src);
            usedArch.add(it.prob.id);
            picked.push(it);
          }
        });
        return picked;
      }
    }
  ];

  window.MOCK_EXAM_TEMPLATES_V31 = MOCK_FORMATS;

  let vaultMode = 'catalog'; // 'catalog' | 'mock' | 'review'
  let mockState = null;      // null (lobby) | { format, items, idx, answers, flags, remainingSec, totalSec, paused, submitted, result }
  let mockTimerHandle = null;
  let mockHistory = [];

  try {
    const savedHist = JSON.parse(localStorage.getItem('olympiad_mock_history_v31') || '[]');
    if (Array.isArray(savedHist)) mockHistory = savedHist.slice(0, 20);
  } catch (_) {}

  function saveMockHistory() {
    try { localStorage.setItem('olympiad_mock_history_v31', JSON.stringify(mockHistory.slice(0, 20))); } catch (_) {}
  }

  function flattenExamPool() {
    const probs = window.PROBLEMS_DATA || [];
    const out = [];
    probs.forEach(p => {
      out.push({
        key: `${p.id}-1`,
        probId: p.id,
        examIdx: 1,
        grade: p.grade,
        stars: p.stars || 2,
        prob: p,
        title: p.title,
        examSource: p.exam,
        statementHtml: p.statementHtml,
        answerPlaceholder: p.answerPlaceholder,
        acceptedAnswers: p.acceptedAnswers,
        answerCalcHtml: p.answerCalcHtml || p.finalAnswerHtml || ''
      });
      [2, 3, 4].forEach(exIdx => {
        const sub = p[`exam${exIdx}`];
        if (!sub) return;
        out.push({
          key: `${p.id}-${exIdx}`,
          probId: p.id,
          examIdx: exIdx,
          grade: p.grade,
          stars: exIdx === 4 ? 3 : (p.stars || 2),
          prob: p,
          title: sub.title || `${p.shortTitle} (Đề ${exIdx})`,
          examSource: sub.exam || p.exam,
          statementHtml: sub.statementHtml,
          answerPlaceholder: sub.answerPlaceholder || p.answerPlaceholder,
          acceptedAnswers: sub.acceptedAnswers,
          answerCalcHtml: sub.answerCalcHtml || sub.finalAnswerHtml || ''
        });
      });
    });
    return out;
  }

  function buildExamPaper(format, seed) {
    const rng = makeSeededRng(seed);
    const all = flattenExamPool();
    if (typeof format.customBuilder === 'function') {
      return format.customBuilder(all, rng);
    }
    const eligible = all.filter(x => format.grades.includes(x.grade));
    const usedArch = new Set();
    const chosen = [];
    const quotas = format.domainQuota || {};

    Object.keys(quotas).forEach(dom => {
      const need = quotas[dom];
      for (let i = 0; i < need; i++) {
        let cands = eligible.filter(x => x.prob.domain === dom && !usedArch.has(x.probId));
        if (!cands.length) {
          cands = eligible.filter(x => x.prob.domain === dom && !chosen.some(c => c.key === x.key));
        }
        if (cands.length) {
          const it = rng.pick(cands);
          usedArch.add(it.probId);
          chosen.push(it);
        }
      }
    });

    while (chosen.length < format.count) {
      const rem = eligible.filter(x => !chosen.some(c => c.key === x.key));
      if (!rem.length) break;
      chosen.push(rng.pick(rem));
    }

    // Sắp xếp độ khó tăng dần như đề thi thật (Lớp nhỏ -> lớn, Đề 1..3 -> Đề 4)
    chosen.sort((a, b) => (a.stars - b.stars) || (a.grade - b.grade) || (a.examIdx - b.examIdx));
    return chosen.slice(0, format.count);
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopMockTimer() {
    if (mockTimerHandle) {
      clearInterval(mockTimerHandle);
      mockTimerHandle = null;
    }
  }

  function startMockTimerLoop() {
    stopMockTimer();
    mockTimerHandle = setInterval(() => {
      if (!mockState || mockState.submitted || mockState.paused) return;
      mockState.remainingSec--;
      const pill = document.getElementById('mock-live-clock');
      if (pill) {
        pill.textContent = `⏱ ${fmtClock(mockState.remainingSec)}`;
        pill.classList.toggle('warn', mockState.remainingSec <= 300 && mockState.remainingSec > 60);
        pill.classList.toggle('danger', mockState.remainingSec <= 60);
      }
      if (mockState.remainingSec <= 0) {
        window.submitMockExam(true);
      }
    }, 1000);
  }

  window.switchVaultMode = function (mode) {
    vaultMode = (mode === 'mock' || mode === 'review') ? mode : 'catalog';
    const catP = document.getElementById('catalog-panel');
    const mockP = document.getElementById('mock-exam-panel');
    const revP = document.getElementById('review-notebook-panel');
    if (catP) catP.classList.toggle('hidden', vaultMode !== 'catalog');
    if (mockP) mockP.classList.toggle('hidden', vaultMode !== 'mock');
    if (revP) revP.classList.toggle('hidden', vaultMode !== 'review');

    document.querySelectorAll('[data-vmode]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-vmode') === vaultMode);
    });

    window.syncVaultExtendedPanels();
  };

  window.syncVaultExtendedPanels = function () {
    const rt = window.OLYMPIAD_RUNTIME;
    const revKeys = rt ? rt.getReviewKeys() : [];
    const badge = document.getElementById('vault-review-badge');
    if (badge) badge.textContent = String(revKeys.length);

    if (vaultMode === 'mock') renderMockPanel();
    else if (vaultMode === 'review') renderReviewNotebookPanel();
  };

  window.startMockExam = function (formatKey) {
    const fmt = MOCK_FORMATS.find(f => f.key === formatKey) || MOCK_FORMATS[0];
    const items = buildExamPaper(fmt);
    mockState = {
      format: fmt,
      items,
      idx: 0,
      answers: {},
      flags: {},
      totalSec: fmt.minutes * 60,
      remainingSec: fmt.minutes * 60,
      paused: false,
      submitted: false,
      result: null
    };
    startMockTimerLoop();
    window.switchVaultMode('mock');
  };

  window.resetMockToLobby = function () {
    stopMockTimer();
    mockState = null;
    renderMockPanel();
  };

  window.saveMockCurrentInput = function (val) {
    if (!mockState || mockState.submitted) return;
    const item = mockState.items[mockState.idx];
    if (item) {
      mockState.answers[item.key] = val;
      const pill = document.getElementById(`mock-qpill-${mockState.idx}`);
      if (pill) pill.classList.toggle('answered', String(val || '').trim().length > 0);
    }
  };

  window.jumpMockQuestion = function (newIdx) {
    if (!mockState) return;
    const inp = document.getElementById('mock-ans-input');
    if (inp && !mockState.submitted) {
      const curItem = mockState.items[mockState.idx];
      if (curItem) mockState.answers[curItem.key] = inp.value;
    }
    mockState.idx = Math.max(0, Math.min(mockState.items.length - 1, newIdx));
    renderMockPanel();
  };

  window.toggleMockFlag = function () {
    if (!mockState || mockState.submitted) return;
    const item = mockState.items[mockState.idx];
    if (!item) return;
    mockState.flags[item.key] = !mockState.flags[item.key];
    renderMockPanel();
  };

  window.toggleMockPause = function () {
    if (!mockState || mockState.submitted) return;
    mockState.paused = !mockState.paused;
    renderMockPanel();
  };

  window.insertMockSymbol = function (tok) {
    const inp = document.getElementById('mock-ans-input');
    if (!inp) return;
    if (tok === 'CLEAR') inp.value = '';
    else inp.value += tok;
    window.saveMockCurrentInput(inp.value);
    inp.focus();
  };

  window.submitMockExam = function (autoTimeUp) {
    if (!mockState || mockState.submitted) return;
    const inp = document.getElementById('mock-ans-input');
    if (inp) {
      const curItem = mockState.items[mockState.idx];
      if (curItem) mockState.answers[curItem.key] = inp.value;
    }
    stopMockTimer();
    mockState.submitted = true;

    const rt = window.OLYMPIAD_RUNTIME;
    const domStats = {};
    (window.DOMAIN_CATALOG_V15 || []).forEach(d => {
      domStats[d.key] = { label: d.short || d.label, icon: d.icon || '📘', total: 0, correct: 0 };
    });

    let correctCnt = 0;
    const details = mockState.items.map((it, i) => {
      const userRaw = String(mockState.answers[it.key] || '').trim();
      const gRes = rt ? rt.gradeAnswer(userRaw, it.acceptedAnswers) : { status: 'wrong' };
      const ok = gRes.status === 'correct';
      if (ok) correctCnt++;
      if (rt) rt.recordExamOutcome(it.key, ok);
      const dk = it.prob.domain || 'comb';
      if (!domStats[dk]) domStats[dk] = { label: dk, icon: '📘', total: 0, correct: 0 };
      domStats[dk].total++;
      if (ok) domStats[dk].correct++;
      return {
        num: i + 1,
        item: it,
        userRaw: userRaw || '(Bỏ trống)',
        status: gRes.status,
        ok,
        official: (it.acceptedAnswers && it.acceptedAnswers[0]) || ''
      };
    });

    const elapsedSec = Math.max(1, mockState.totalSec - Math.max(0, mockState.remainingSec));
    const score10 = ((correctCnt / mockState.items.length) * 10).toFixed(1);
    mockState.result = {
      autoTimeUp: Boolean(autoTimeUp),
      correctCnt,
      totalCnt: mockState.items.length,
      score10,
      elapsedSec,
      domStats,
      details
    };

    mockHistory.unshift({
      date: new Date().toLocaleString('vi-VN'),
      formatKey: mockState.format.key,
      title: mockState.format.title,
      correct: correctCnt,
      total: mockState.items.length,
      score10,
      timeStr: fmtClock(elapsedSec)
    });
    mockHistory = mockHistory.slice(0, 20);
    saveMockHistory();

    if (rt && correctCnt > 0) rt.playSuccessChime();
    window.syncVaultExtendedPanels();
  };

  // Xuất Bộ Đề Thi A4 Nhiều Câu (Bản Đề Học Sinh Làm hoặc Bản Hướng Dẫn Chấm)
  // Đặt @media print bên trong cửa sổ tài liệu in để styles.css giữ nguyên đúng 3 @media!
  window.printMockExamPacket = function (includeAnswers, optionalFormatKey) {
    let fmt, items;
    if (mockState && (!optionalFormatKey || mockState.format.key === optionalFormatKey)) {
      fmt = mockState.format;
      items = mockState.items;
    } else {
      fmt = MOCK_FORMATS.find(f => f.key === optionalFormatKey) || MOCK_FORMATS[0];
      items = buildExamPaper(fmt);
    }

    const qBlocks = items.map((it, idx) => `
      <div class="q-box">
        <div class="q-head">
          <b>Câu ${idx + 1} (${it.prob.code} • ${it.prob.domainShort || ''}):</b>
          <span class="q-src">[${it.examSource}]</span>
        </div>
        <div class="q-stmt">${it.statementHtml}</div>
        <div class="q-ansline">Đáp số Câu ${idx + 1}: ............................................................</div>
      </div>
    `).join('');

    const ansBlocks = includeAnswers ? `
      <div class="ans-section">
        <h2>ĐÁP ÁN CHÍNH THỨC &amp; TÓM TẮT PHÉP TÍNH CHẤM</h2>
        <table>
          <thead><tr><th style="width:68px;">Câu</th><th style="width:125px;">Đáp số chuẩn</th><th>Tóm tắt phép tính &amp; Phương pháp chốt</th></tr></thead>
          <tbody>
            ${items.map((it, idx) => `
              <tr>
                <td><b>Câu ${idx + 1}</b><br/><small>${it.prob.code}</small></td>
                <td><b>${(it.acceptedAnswers && it.acceptedAnswers[0]) || ''}</b></td>
                <td>${it.answerCalcHtml || ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    const docHtml = [
      '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/>',
      `<title>${fmt.title} — ${includeAnswers ? 'Đề & Đáp Án Chấm' : 'Phiếu Đề Thi A4'}</title>`,
      '<style>',
      'body{font-family:"Segoe UI",Arial,sans-serif;color:#0f172a;max-width:820px;margin:20px auto;padding:0 18px;line-height:1.58;font-size:13.8px;}',
      'h1{font-size:19px;margin:0 0 4px;text-transform:uppercase;}',
      '.sub{font-size:12.5px;color:#475569;margin-bottom:12px;}',
      '.student-box{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;padding:10px 12px;border:1.5px solid #334155;border-radius:8px;margin-bottom:16px;font-weight:600;}',
      '.q-box{padding:11px 0;border-bottom:1px dashed #cbd5e1;break-inside:avoid;}',
      '.q-head{margin-bottom:4px;font-size:14px;}',
      '.q-src{color:#475569;font-size:12px;margin-left:6px;}',
      '.q-stmt p{margin:5px 0;}',
      '.math-block{padding:7px 11px;margin:6px 0;background:#f8fafc;border-left:3px solid #0f766e;font-weight:700;}',
      '.m-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:0.9em;padding:0 3px;}',
      '.m-frac .num{border-bottom:1px solid #0f172a;padding:0 2px;}',
      '.q-ansline{margin-top:8px;font-weight:700;color:#0f766e;}',
      '.ans-section{margin-top:24px;page-break-before:always;}',
      'table{width:100%;border-collapse:collapse;font-size:12.8px;}',
      'th,td{border:1px solid #94a3b8;padding:7px 9px;text-align:left;vertical-align:top;}',
      'th{background:#f1f5f9;}',
      '.no-print{display:flex;gap:8px;margin-bottom:14px;}',
      '@media print{.no-print{display:none!important;}body{margin:0;max-width:100%;}}',
      '</style></head><body>',
      '<div class="no-print">',
      '<button onclick="window.print()" style="padding:8px 16px;font-weight:800;cursor:pointer;">🖨️ In hoặc Lưu PDF A4</button>',
      '<button onclick="window.close()" style="padding:8px 14px;cursor:pointer;">Đóng cửa sổ</button>',
      '</div>',
      `<h1>${fmt.title}</h1>`,
      `<div class="sub">Thời gian làm bài: <b>${fmt.minutes} phút</b> • Số lượng: <b>${items.length} câu</b> • Toán – Tin Olympiad Studio</div>`,
      '<div class="student-box"><div>Họ và tên thí sinh: ...............................................</div><div>Lớp: .................</div><div>Điểm: ....... / ' + items.length + '</div></div>',
      qBlocks,
      ansBlocks,
      '<' + '/body><' + '/html>'
    ].join('');

    const w = window.open('', '_blank');
    if (w && w.document) {
      w.document.open();
      w.document.write(docHtml);
      w.document.close();
    } else {
      // Fallback tải trực tiếp file HTML A4 nếu trình duyệt chặn popup
      const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `De_Thi_${fmt.key}_${includeAnswers ? 'Kem_Dap_An' : 'Ban_De'}_A4.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
    return docHtml.length;
  };

  function renderMockPanel() {
    const el = document.getElementById('mock-exam-panel');
    if (!el) return;

    // 1. Màn hình Sảnh chọn 5 Kỳ Thi Chuẩn Mực
    if (!mockState) {
      const histHtml = mockHistory.length ? `
        <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--border);">
          <h4 style="margin:0 0 8px;font-size:14.5px;font-weight:900;color:var(--fg);">📊 Lịch Sử Thi Thử Gần Nhất (${mockHistory.length} lần)</h4>
          <div style="overflow-x:auto;">
            <table class="catalog-table" style="width:100%;font-size:12.6px;">
              <thead><tr><th>Thời điểm</th><th>Kỳ thi</th><th>Kết quả</th><th>Điểm hệ 10</th><th>Thời gian</th></tr></thead>
              <tbody>
                ${mockHistory.map(h => `
                  <tr>
                    <td>${h.date}</td>
                    <td><b>${h.title}</b></td>
                    <td><b>${h.correct} / ${h.total}</b> câu</td>
                    <td style="color:var(--primary);font-weight:850;">${h.score10} / 10</td>
                    <td>${h.timeStr}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : '';

      el.innerHTML = `
        <div>
          <h3 class="vault-main-title">⏱️ Phòng Thi Thử Bấm Giờ Theo 5 Thể Thức Kỳ Thi Chuẩn Quốc Tế &amp; Chuyên Việt Nam</h3>
          <div class="vault-sub-note">Đề thi được rút ngẫu nhiên phân tầng độ khó cân bằng đủ 6 trục chuyên môn, khóa hoàn toàn gợi ý &amp; lời giải trong lúc làm bài, tự động chấm điểm đa dạng thức và phân tích năng lực theo từng trục ngay khi nộp bài.</div>

          <div class="mock-lobby-grid">
            ${MOCK_FORMATS.map(f => `
              <div class="mock-format-card">
                <div>
                  <div style="font-size:11.3px;font-weight:850;color:var(--primary);text-transform:uppercase;letter-spacing:0.03em;margin-bottom:4px;">${f.badge}</div>
                  <div style="font-size:15.5px;font-weight:900;color:var(--fg);line-height:1.35;">${f.title}</div>
                  <div style="font-size:12.6px;color:var(--muted);margin-top:7px;line-height:1.52;">${f.desc}</div>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:7px;padding-top:10px;border-top:1px solid var(--border);">
                  <button type="button" class="btn btn-primary stepper-btn" style="flex:1;" onclick="startMockExam('${f.key}')">▶ Bắt đầu thi (${f.count} câu • ${f.minutes}p)</button>
                  <button type="button" class="btn stepper-btn" onclick="printMockExamPacket(false, '${f.key}')" title="Xuất phiếu đề thi A4 sạch chưa lộ đáp án">🖨️ Đề A4</button>
                  <button type="button" class="btn stepper-btn" onclick="printMockExamPacket(true, '${f.key}')" title="Xuất bộ đề kèm biểu điểm đáp án A4 cho giáo viên/phụ huynh">🖨️ Đề + Đáp án</button>
                </div>
              </div>
            `).join('')}
          </div>
          ${histHtml}
        </div>
      `;
      return;
    }

    // 2. Màn hình Báo Cáo Điểm & Phân Tích 6 Trục Sau Khi Nộp Bài
    if (mockState.submitted && mockState.result) {
      const R = mockState.result;
      const pct = Math.round((R.correctCnt / R.totalCnt) * 100);
      const medal = pct >= 85 ? '🏆 Huy chương Vàng / Đạt chuẩn Chuyên xuất sắc!'
        : (pct >= 65 ? '🥈 Khá Giỏi — Nền tảng vững, rà lại các câu bẫy!' : '📘 Cần củng cố — Đã lưu các câu sai vào Sổ Tay Câu Cần Ôn!');

      const axisCards = Object.keys(R.domStats).filter(k => R.domStats[k].total > 0).map(k => {
        const st = R.domStats[k];
        const ap = Math.round((st.correct / st.total) * 100);
        return `
          <div class="mock-axis-item">
            <div style="display:flex;justify-content:space-between;font-size:12.6px;font-weight:850;margin-bottom:5px;">
              <span>${st.icon} ${st.label}</span>
              <span style="color:${ap >= 75 ? 'var(--primary)' : (ap >= 45 ? 'var(--amber)' : 'var(--rose)')};">${st.correct}/${st.total} (${ap}%)</span>
            </div>
            <div style="height:7px;border-radius:99px;background:var(--card);overflow:hidden;">
              <div style="height:100%;width:${ap}%;background:${ap >= 75 ? '#10b981' : (ap >= 45 ? '#f59e0b' : '#f43f5e')};"></div>
            </div>
          </div>
        `;
      }).join('');

      el.innerHTML = `
        <div>
          <div class="mock-active-topbar">
            <div>
              <div style="font-size:12px;font-weight:850;color:var(--primary);text-transform:uppercase;">${R.autoTimeUp ? '⏰ Hết giờ tự động thu bài' : '✓ Đã nộp bài & chấm tự động'}</div>
              <div style="font-size:17px;font-weight:900;color:var(--fg);">${mockState.format.title}</div>
              <div style="font-size:13px;color:var(--muted);margin-top:2px;">${medal} • Thời gian làm bài: <b>${fmtClock(R.elapsedSec)}</b></div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="mock-timer-pill">Điểm: ${R.correctCnt} / ${R.totalCnt} (${R.score10}/10)</span>
              <button type="button" class="btn stepper-btn" onclick="printMockExamPacket(true)">🖨️ In Đề + Đáp Án A4</button>
              <button type="button" class="btn btn-amber stepper-btn" onclick="startMockExam('${mockState.format.key}')">🔄 Thi đề mới cùng kỳ thi</button>
              <button type="button" class="btn btn-primary stepper-btn" onclick="resetMockToLobby()">← Về danh sách 5 kỳ thi</button>
            </div>
          </div>

          <h4 style="margin:8px 0 6px;font-size:14.2px;font-weight:900;color:var(--fg);">🧭 Phân Tích Năng Lực Theo 6 Trục Chuyên Môn Trong Đề Này</h4>
          <div class="mock-axis-bars">${axisCards}</div>

          <h4 style="margin:14px 0 8px;font-size:14.2px;font-weight:900;color:var(--fg);">📋 Bảng Đối Chiếu Từng Câu &amp; Mở Lời Giải 4 Mục</h4>
          <div style="overflow-x:auto;">
            <table class="catalog-table" style="width:100%;font-size:13px;">
              <thead>
                <tr>
                  <th>Câu</th>
                  <th>Chuyên đề &amp; Nguồn đề</th>
                  <th>Bài làm của bạn</th>
                  <th>Đáp số chuẩn</th>
                  <th>Hành động học sâu</th>
                </tr>
              </thead>
              <tbody>
                ${R.details.map(d => `
                  <tr>
                    <td><b>Câu ${d.num}</b></td>
                    <td>
                      <b>${d.item.prob.code}: ${d.item.prob.shortTitle}</b>
                      <div style="font-size:11.6px;color:var(--muted);">Đề ${d.item.examIdx} • ${d.item.examSource}</div>
                    </td>
                    <td style="font-weight:850;color:${d.ok ? 'var(--primary)' : 'var(--rose)'};">
                      ${d.ok ? '✓ ' : '✗ '}${d.userRaw}
                    </td>
                    <td>
                      <b>${d.official}</b>
                    </td>
                    <td>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-primary stepper-btn" onclick="window.OLYMPIAD_RUNTIME.openExamWithFullSolution(${d.item.probId}, ${d.item.examIdx})">📖 Lời giải 4 Mục</button>
                        ${!d.ok ? `<button type="button" class="btn stepper-btn" onclick="window.OLYMPIAD_RUNTIME.openExamCleanPractice(${d.item.probId}, ${d.item.examIdx})">🎯 Tự giải lại</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    // 3. Màn hình Đang Làm Bài Thi Bấm Giờ (Khóa Spoiler 100%)
    const cur = mockState.items[mockState.idx];
    const curAns = mockState.answers[cur.key] || '';
    const isFlagged = Boolean(mockState.flags[cur.key]);
    const answeredCount = mockState.items.filter(it => String(mockState.answers[it.key] || '').trim().length > 0).length;
    const warnCls = mockState.remainingSec <= 60 ? 'danger' : (mockState.remainingSec <= 300 ? 'warn' : '');

    el.innerHTML = `
      <div>
        <div class="mock-active-topbar">
          <div>
            <div style="font-size:11.6px;font-weight:850;color:var(--primary);text-transform:uppercase;">🔒 Chế độ Phòng Thi Chuẩn (Đã khóa Gợi ý &amp; Lời giải) • Đã điền ${answeredCount}/${mockState.items.length} câu</div>
            <div style="font-size:16px;font-weight:900;color:var(--fg);">${mockState.format.title}</div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
            <span id="mock-live-clock" class="mock-timer-pill ${warnCls}">⏱ ${fmtClock(mockState.remainingSec)}</span>
            <button type="button" class="btn stepper-btn" onclick="toggleMockPause()">${mockState.paused ? '▶ Tiếp tục giờ' : '⏸ Tạm dừng'}</button>
            <button type="button" class="btn stepper-btn" onclick="printMockExamPacket(false)" title="In bộ đề này ra giấy A4">🖨️ In Đề A4</button>
            <button type="button" class="btn btn-primary stepper-btn" onclick="submitMockExam(false)">✓ Nộp bài &amp; Chấm điểm</button>
            <button type="button" class="btn stepper-btn" onclick="resetMockToLobby()">✕ Hủy</button>
          </div>
        </div>

        <div class="mock-qnav-grid" role="navigation" aria-label="Danh sách câu hỏi trong đề thi">
          ${mockState.items.map((it, i) => {
            const hasA = String(mockState.answers[it.key] || '').trim().length > 0;
            const flg = Boolean(mockState.flags[it.key]);
            const cls = [
              'mock-qpill',
              i === mockState.idx ? 'current' : '',
              flg ? 'flagged' : (hasA ? 'answered' : '')
            ].filter(Boolean).join(' ');
            return `<button type="button" id="mock-qpill-${i}" class="${cls}" onclick="jumpMockQuestion(${i})">${flg ? '⚑ ' : ''}${i + 1}</button>`;
          }).join('')}
        </div>

        ${mockState.paused ? `
          <div class="mock-question-card" style="text-align:center;padding:34px 20px;">
            <div style="font-size:18px;font-weight:900;color:var(--amber);margin-bottom:8px;">⏸ Đồng hồ đang tạm dừng</div>
            <div style="font-size:13.5px;color:var(--muted);margin-bottom:14px;">Nội dung câu hỏi tạm ẩn để đảm bảo công bằng thời gian thi.</div>
            <button type="button" class="btn btn-primary" onclick="toggleMockPause()">▶ Tiếp tục làm bài</button>
          </div>
        ` : `
          <div class="mock-question-card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <div>
                <span class="badge badge-grade">Câu ${mockState.idx + 1} / ${mockState.items.length}</span>
                <span class="badge badge-topic">${cur.prob.domainIcon || ''} ${cur.prob.domainShort || ''} • Lớp ${cur.grade}</span>
                <span class="badge badge-exam">${cur.examSource}</span>
              </div>
              <button type="button" class="btn ${isFlagged ? 'btn-amber' : ''} stepper-btn" onclick="toggleMockFlag()">
                ${isFlagged ? '⚑ Đã đánh dấu xem lại' : '⚐ Đánh dấu xem lại'}
              </button>
            </div>

            <div class="statement-flat" style="margin-bottom:14px;">${cur.statementHtml}</div>

            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <input id="mock-ans-input" type="text" class="ans-input" style="flex:1 1 240px;" autocomplete="off"
                value="${curAns.replace(/"/g, '&quot;')}"
                placeholder="${(cur.answerPlaceholder || 'Nhập đáp số câu này...').replace(/"/g, '&quot;')}"
                oninput="saveMockCurrentInput(this.value)"
                onkeydown="if(event.key==='Enter'){jumpMockQuestion(${Math.min(mockState.items.length - 1, mockState.idx + 1)});}" />
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="mkey-btn" onclick="insertMockSymbol('/')">a/b</button>
                <button type="button" class="mkey-btn" onclick="insertMockSymbol('-')">−</button>
                <button type="button" class="mkey-btn" onclick="insertMockSymbol('√(')">√</button>
                <button type="button" class="mkey-btn" onclick="insertMockSymbol('π')">π</button>
                <button type="button" class="mkey-btn mkey-clear" onclick="insertMockSymbol('CLEAR')">⌫</button>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:12px;border-top:1px solid var(--border);">
              <button type="button" class="btn stepper-btn" ${mockState.idx === 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="jumpMockQuestion(${mockState.idx - 1})">← Câu trước</button>
              <span style="font-size:12.4px;color:var(--muted);">Tự động lưu đáp số ngay khi gõ</span>
              ${mockState.idx < mockState.items.length - 1
                ? `<button type="button" class="btn btn-primary stepper-btn" onclick="jumpMockQuestion(${mockState.idx + 1})">Câu tiếp theo →</button>`
                : `<button type="button" class="btn btn-primary stepper-btn" onclick="submitMockExam(false)">✓ Hoàn tất &amp; Nộp bài</button>`}
            </div>
          </div>
        `}
      </div>
    `;
    if (window.OLYMPIAD_RUNTIME && typeof window.OLYMPIAD_RUNTIME.enhanceMath === 'function') {
      window.OLYMPIAD_RUNTIME.enhanceMath();
    }
  }

  function renderReviewNotebookPanel() {
    const el = document.getElementById('review-notebook-panel');
    if (!el) return;
    const rt = window.OLYMPIAD_RUNTIME;
    const revKeys = rt ? rt.getReviewKeys() : [];
    const pool = flattenExamPool();
    const revItems = revKeys.map(k => pool.find(x => x.key === k)).filter(Boolean);

    if (!revItems.length) {
      el.innerHTML = `
        <div style="padding:28px 18px;text-align:center;background:var(--card-alt);border-radius:13px;border:1.5px dashed var(--border-bright);">
          <div style="font-size:17px;font-weight:900;color:var(--primary);margin-bottom:6px;">✓ Sổ Tay Câu Cần Ôn hiện đang trống!</div>
          <div style="font-size:13.3px;color:var(--muted);max-width:580px;margin:0 auto 14px;">Khi bạn làm sai trong Phòng Thi Thử Bấm Giờ, thử đáp số chưa đúng từ 2 lần trở lên hoặc mở xem lời giải trước khi tự giải, hệ thống sẽ tự động lưu bài toán vào đây để bạn ôn tập dứt điểm.</div>
          <button type="button" class="btn btn-primary stepper-btn" onclick="switchVaultMode('mock')">⏱️ Vào Phòng Thi Thử Bấm Giờ →</button>
        </div>
      `;
      return;
    }

    el.innerHTML = `
      <div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <div>
            <h3 class="vault-main-title">↺ Sổ Tay Câu Cần Ôn Lại (${revItems.length} Đề Đang Đánh Dấu)</h3>
            <div class="vault-sub-note">Giải lại độc lập không xem gợi ý để chuyển trạng thái từ Cần ôn sang Đã làm chủ, hoặc bấm Xóa nhãn sau khi đã nắm chắc.</div>
          </div>
          <button type="button" class="btn btn-amber stepper-btn" onclick="startReviewSprint()">⚡ Mở phiên luyện 4 câu từ Sổ tay →</button>
        </div>

        <div style="overflow-x:auto;">
          <table class="catalog-table" style="width:100%;font-size:13px;">
            <thead>
              <tr>
                <th>Mã CĐ</th>
                <th>Khối &amp; Trục</th>
                <th>Tên đề cần ôn</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${revItems.map(it => `
                <tr>
                  <td><b>${it.prob.code}</b> • Đề ${it.examIdx}</td>
                  <td>Lớp ${it.grade} • ${it.prob.domainShort || ''}</td>
                  <td><b>${it.title}</b><div style="font-size:11.6px;color:var(--muted);">${it.examSource}</div></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="btn btn-primary stepper-btn" onclick="window.OLYMPIAD_RUNTIME.openExamCleanPractice(${it.probId}, ${it.examIdx})">🎯 Tự giải lại</button>
                      <button type="button" class="btn stepper-btn" onclick="window.OLYMPIAD_RUNTIME.openExamWithFullSolution(${it.probId}, ${it.examIdx})">📖 Xem giải 4 Mục</button>
                      <button type="button" class="btn stepper-btn" onclick="window.OLYMPIAD_RUNTIME.clearReviewKey('${it.key}');syncVaultExtendedPanels();">✓ Đã nắm vững</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Khởi tạo đồng bộ ngay khi DOM sẵn sàng
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      const rt = window.OLYMPIAD_RUNTIME;
      if (rt && rt.getCurrentProblemId()) window.syncParametricDrillForProblem(rt.getCurrentProblemId());
      window.syncVaultExtendedPanels();
    });
  } else {
    const rt = window.OLYMPIAD_RUNTIME;
    if (rt && rt.getCurrentProblemId()) window.syncParametricDrillForProblem(rt.getCurrentProblemId());
    window.syncVaultExtendedPanels();
  }
})();
