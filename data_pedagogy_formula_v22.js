/* ==========================================================================
   V22 — TOÀN DIỆN HÓA LỜI GIẢI, ĐỊNH LÝ, CÔNG THỨC HIỂN THỊ & SƯ PHẠM 256 ĐỀ
   • Khắc phục 100% điểm lệch lập luận / ký hiệu / bước tắt qua thẩm định 4 khối 6–9
   • Đảm bảo 256/256 đề đều có khối công thức trung tâm <div class="math-block">
   • Đảm bảo 256/256 lời giải chính đều chia bước tường minh (Bước 1 → Bước 2 → Bước 3)
   • Chuẩn hóa 100% hintHtml, acceptedAnswers và độ dễ hiểu đúng trình độ từng lớp
   ========================================================================== */

(function () {
  const probs = window.PROBLEMS_DATA || [];
  if (!probs.length) return;
  const { frac, binom } = window.MATH_HELPERS;

  const byId = {};
  probs.forEach(p => { byId[p.id] = p; });

  function getTarget(key) {
    const [idStr, exStr] = key.split('-');
    const p = byId[parseInt(idStr, 10)];
    if (!p) return null;
    const ex = parseInt(exStr, 10);
    if (ex === 1) return p;
    return p['exam' + ex] || null;
  }

  function addAccepted(key, arr) {
    const t = getTarget(key);
    if (!t || !Array.isArray(arr)) return;
    const cur = Array.isArray(t.acceptedAnswers) ? t.acceptedAnswers : [];
    t.acceptedAnswers = Array.from(new Set(cur.concat(arr)));
  }

  function findPrimarySolIdx(p) {
    if (!Array.isArray(p.solutions) || !p.solutions.length) return 0;
    const starIdx = p.solutions.findIndex(s => /★/.test(s.tab || ''));
    return starIdx >= 0 ? starIdx : 0;
  }

  // ==========================================================================
  // 1. CHỈNH SỬA SÂU TOÁN HỌC, LẬP LUẬN & SƯ PHẠM KHỐI LỚP 6 (101..116)
  // ==========================================================================

  // 103-1: Mở rộng cả 3 cách giải > 95 từ, chia Bước 1..3 rõ ràng
  if (byId[103]) {
    byId[103].solutions = [
      {
        tab: 'Cách 1: Bao hàm – Loại trừ ★',
        title: 'Tách phần tử đứng ngoài rồi áp dụng công thức hợp hai tập hợp',
        bodyHtml: `
          <p><b>Bước 1 (Tìm số học sinh tham gia ít nhất 1 trong 2 câu lạc bộ):</b> Cả lớp có <code>40</code> học sinh, trong đó có <code>5</code> bạn không đăng ký câu lạc bộ nào, nên tổng số học sinh thuộc hợp hai tập hợp Toán hoặc Tin là:</p>
          <div class="math-block">|A ∪ B| = 40 − 5 = 35 (học sinh)</div>
          <p><b>Bước 2 (Giải thích phần dôi ra khi cộng trực tiếp):</b> Nếu lấy danh sách CLB Toán (<code>25</code> bạn) cộng với danh sách CLB Tin (<code>22</code> bạn), tổng số lượt tên là <code>25 + 22 = 47</code> lượt — nhiều hơn thực tế <code>35</code> bạn bởi vì những học sinh đăng ký <b>cả hai CLB</b> được ghi tên tới <b>2 lần</b>.</p>
          <p><b>Bước 3 (Tính giao hai tập hợp &amp; kiểm tra 4 miền Venn):</b> Số học sinh tham gia đồng thời cả hai CLB chính là phần dôi ra:</p>
          <div class="math-block">|A ∩ B| = (25 + 22) − 35 = 47 − 35 = <b>12 học sinh</b></div>
          <p><i>Thử lại:</i> Chỉ Toán = <code>25 − 12 = 13</code>; Chỉ Tin = <code>22 − 12 = 10</code>; Cả hai = <code>12</code>; Ngoài = <code>5</code> ⇒ Tổng <code>13 + 10 + 12 + 5 = 40</code> học sinh ✓.</p>
        `
      },
      {
        tab: 'Cách 2: Đặt ẩn sơ đồ Venn',
        title: 'Phân hoạch lớp học thành 4 nhóm rời nhau không chồng lấn',
        bodyHtml: `
          <p><b>Bước 1 (Biểu diễn 3 miền trong sơ đồ Venn theo ẩn <code>x</code>):</b> Gọi <code>x</code> là số học sinh tham gia đồng thời cả hai CLB Toán và Tin (<code>0 ≤ x ≤ 22</code>). Khi đó số bạn <b>chỉ học Toán</b> là <code>25 − x</code>, và số bạn <b>chỉ học Tin</b> là <code>22 − x</code>.</p>
          <p><b>Bước 2 (Lập phương trình tổng sĩ số cả lớp):</b> Cộng đủ 4 nhóm học sinh đôi một rời nhau (Chỉ Toán + Cả hai + Chỉ Tin + Không đăng ký) phải bằng sĩ số lớp <code>40</code>:</p>
          <div class="math-block">(25 − x) + x + (22 − x) + 5 = 40 &nbsp;⇔&nbsp; 52 − x = 40</div>
          <p><b>Bước 3 (Giải và kết luận):</b> Từ <code>52 − x = 40</code> suy ra <code>x = 52 − 40 = <b>12 học sinh</b></code> (thỏa mãn mọi miền con <code>13, 12, 10, 5</code> đều không âm).</p>
        `
      },
      {
        tab: 'Cách 3: Tư duy Phần bù',
        title: 'Đếm số bạn không học Toán trong nhóm học Tin',
        bodyHtml: `
          <p><b>Bước 1 (Đếm tổng số học sinh không tham gia CLB Toán):</b> Trong <code>40</code> học sinh cả lớp có <code>25</code> bạn học CLB Toán, nên có tất cả <code>40 − 25 = 15</code> học sinh <b>không học CLB Toán</b>.</p>
          <p><b>Bước 2 (Tách nhóm chỉ học Tin):</b> Trong <code>15</code> bạn không học Toán đó, đề cho biết có <code>5</code> bạn không tham gia bất kỳ CLB nào; vậy toàn bộ <code>15 − 5 = 10</code> bạn còn lại bắt buộc phải là những bạn <b>chỉ học riêng CLB Tin</b>!</p>
          <div class="math-block">Số bạn chỉ học Tin = (40 − 25) − 5 = 10 &nbsp;⇒&nbsp; Cả hai CLB = 22 − 10 = <b>12 học sinh</b></div>
          <p><b>Bước 3 (Kết luận):</b> Lấy tổng số thành viên CLB Tin (<code>22</code> bạn) trừ đi số bạn chỉ học riêng Tin (<code>10</code> bạn), ta thu được đúng <b>12 học sinh</b> học cả hai CLB.</p>
        `
      }
    ];
    if (byId[103].exam2) {
      byId[103].exam2.solutionHtml = byId[103].exam2.solutionHtml
        .replace(/<b>Ý tưởng đột phá[^<]*<\/b>/, '<b>Bước 1 (Đếm phần bù — Số học sinh thiếu từng kỹ năng):</b>')
        + `<div class="math-block">|A ∩ B ∩ C|<sub>min</sub> = 50 − [(50 − 42) + (50 − 38) + (50 − 35)] = 50 − (8 + 12 + 15) = <b>15 học sinh</b></div>`;
    }
    if (byId[103].exam4) {
      byId[103].exam4.solutionHtml += `
        <p><b>Bước 3 (Kiểm tra điều kiện biên không âm của cả 7 miền sơ đồ Venn):</b> Với <code>x = 11</code>, các miền giao đúng 2 CLB lần lượt là <code>15 − 11 = 4 ≥ 0</code>, <code>12 − 11 = 1 ≥ 0</code>, <code>14 − 11 = 3 ≥ 0</code>; các miền chỉ học 1 CLB lần lượt là <code>32 − (11+4+3) = 14 ≥ 0</code>, <code>28 − (11+4+1) = 12 ≥ 0</code>, <code>26 − (11+1+3) = 11 ≥ 0</code> (tổng <code>14+12+11+4+1+3+11 + 4 = 60</code> ✓). Cấu hình tồn tại chặt chẽ!</p>
      `;
    }
  }

  // 104-1..4: Sửa 104-3 (25 m/s - 5 m/s = 20 m/s), 104-2 (Ca-nô A, B), 104-4 (2 lần đi của An, biến N)
  if (byId[104]) {
    byId[104].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Tính vận tốc tiếp cận của hai xe đạp):</b> Hai xe xuất phát từ hai đầu đoạn đường dài <code>30 km</code> đi ngược chiều nhau với vận tốc <code>8 km/h</code> và <code>7 km/h</code>, nên mỗi giờ khoảng cách giữa hai xe thu hẹp được <code>8 + 7 = 15 km</code>.</p>
      <p><b>Bước 2 (Tính tổng thời gian từ lúc xuất phát tới khi hai xe gặp nhau):</b> Thời gian hai xe đạp gặp nhau cũng chính là toàn bộ thời gian chiếc Drone bay liên tục trên không:</p>
      <div class="math-block">t = ${frac('30', '8 + 7')} = 2 giờ &nbsp;⇒&nbsp; S<sub>Drone</sub> = v<sub>Drone</sub> × t = 20 × 2 = <b>40 km</b></div>
      <p><b>Bước 3 (Kết luận):</b> Vì Drone luôn giữ tốc độ không đổi <code>20 km/h</code> trong suốt <code>2 giờ</code> đó (bất kể quay đầu bao nhiêu lần!), tổng quãng đường Drone bay được là <b>40 km</b>.</p>
    `;
    if (byId[104].exam2) {
      byId[104].exam2.solutionHtml = byId[104].exam2.solutionHtml
        .replace(/Ca-nô 1/g, 'Ca-nô A')
        .replace(/Ca-nô 2/g, 'Ca-nô B')
        + `<div class="math-block">t<sub>gặp</sub> = ${frac('50', '(14 + 2.5) + (11 − 2.5)')} = ${frac('50', '25')} = 2 giờ &nbsp;⇒&nbsp; S<sub>hải âu</sub> = 28 × 2 = <b>56 km</b></div>`;
    }
    if (byId[104].exam3) {
      byId[104].exam3.solutionHtml = `
        <p><b>Bước 1 (Xác định quãng đường vượt tương đối):</b> Tính từ thời điểm mũi tàu vừa chạm ngang vận động viên cho đến khi đuôi tàu vừa rời khỏi người đó, trong hệ quy chiếu gắn với người chạy bộ thì đoàn tàu phải tiến thêm một đoạn đúng bằng chiều dài thân tàu <code>L = 180 m</code>.</p>
        <p><b>Bước 2 (Tính hiệu vận tốc chuyển động cùng chiều):</b> Vì đoàn tàu (<code>v<sub>tàu</sub> = 25 m/s</code>) và người chạy bộ (<code>v<sub>người</sub> = 5 m/s</code>) chuyển động <b>cùng chiều</b> trên hai đường song song, mỗi giây tàu chỉ rút ngắn khoảng cách so với người được:</p>
        <div class="math-block">v<sub>hiệu</sub> = v<sub>tàu</sub> − v<sub>người</sub> = 25 − 5 = 20 (m/s) &nbsp;⇒&nbsp; t = ${frac('180', '20')} = <b>9 giây</b></div>
        <p><b>Bước 3 (Kiểm chứng trực tiếp trên mặt đất):</b> Trong <code>9 giây</code>, người chạy thêm được <code>5 × 9 = 45 m</code>, còn mũi tàu đi được <code>25 × 9 = 225 m = 45 m + 180 m</code> (vừa khít để đuôi tàu dài <code>180 m</code> vượt qua người đó!). Đáp số là <b>9 giây</b>.</p>
      `;
    }
    if (byId[104].exam4) {
      byId[104].exam4.thinkingHtml = (byId[104].exam4.thinkingHtml || '').replace(/\bL\b/g, 'N');
      byId[104].exam4.solutionHtml = `
        <p><b>Bước 1 (Biểu diễn tổng số bậc lộ diện theo thang cuốn):</b> Gọi <code>N</code> là số bậc thang cuốn lộ ra khi thang đứng yên và <code>v</code> (bậc/giây) là tốc độ trồi lên đều đặn của thang cuốn. Khi An bước lên cùng chiều thang, tổng số bậc từ đáy lên đỉnh luôn bằng <i>(Số bậc tự chân An bước) + (Số bậc thang tự đẩy giúp trong thời gian đi)</i>:</p>
        <ul>
          <li><b>Lần đi thứ nhất của An</b> (<code>24</code> bậc tự bước, tốc độ <code>2 bậc/giây</code> ⇒ đi mất <code>24 ÷ 2 = 12 giây</code>): <span class="m-inline">N = 24 + 12v</span>.</li>
          <li><b>Lần đi thứ hai của An</b> (<code>18</code> bậc tự bước, tốc độ <code>1 bậc/giây</code> ⇒ đi mất <code>18 ÷ 1 = 18 giây</code>): <span class="m-inline">N = 18 + 18v</span>.</li>
        </ul>
        <p><b>Bước 2 (Khử <code>N</code> tìm vận tốc thang cuốn <code>v</code>):</b> Vì cùng một chiếc thang cuốn nên hai biểu thức của <code>N</code> bằng nhau:</p>
        <div class="math-block">24 + 12v = 18 + 18v &nbsp;⇔&nbsp; 6v = 6 &nbsp;⇔&nbsp; v = 1 (bậc/giây) &nbsp;⇒&nbsp; N = 24 + 12 × 1 = <b>36 bậc</b></div>
        <p><b>Bước 3 (Thử lại ở cả hai lần đi):</b> Với <code>N = 36 bậc</code> và thang đẩy <code>1 bậc/giây</code>: Lần 1 tổng tốc độ <code>2 + 1 = 3 bậc/giây</code> mất <code>12 giây</code> (An bước <code>24</code> bậc ✓); Lần 2 tổng tốc độ <code>1 + 1 = 2 bậc/giây</code> mất <code>18 giây</code> (An bước <code>18</code> bậc ✓).</p>
      `;
    }
  }

  // 105-1..4: Bổ sung math-block & Bước 1..3 cho 105-1..3; sửa chặn cận trên k=5 ở 105-4
  if (byId[105]) {
    byId[105].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Phát hiện điểm chung "cùng thiếu 1"):</b> Khi xếp hàng <code>3</code> dư <code>2</code>, hàng <code>4</code> dư <code>3</code>, hàng <code>5</code> dư <code>4</code>, ta thấy ở cả ba cách xếp số học sinh <code>N</code> đều <b>thiếu đúng 1 em</b> để chia hết tròn hàng! Vậy nếu mượn thêm <code>1</code> học sinh ảo thì <code>N + 1</code> đồng thời chia hết cho cả <code>3, 4</code> và <code>5</code>.</p>
      <p><b>Bước 2 (Tìm Bội chung nhỏ nhất):</b> Vì <code>3, 4, 5</code> đôi một nguyên tố cùng nhau nên <code>BCNN(3, 4, 5) = 3 × 4 × 5 = 60</code>. Suy ra <code>N + 1</code> phải là bội của <code>60</code>:</p>
      <div class="math-block">N + 1 ∈ {60, 120, 180, ...} &nbsp;mà&nbsp; 101 ≤ N + 1 ≤ 151 &nbsp;⇒&nbsp; N + 1 = 120 &nbsp;⇒&nbsp; N = <b>119 học sinh</b></div>
      <p><b>Bước 3 (Thử lại kết quả):</b> <code>119 = 3 × 39 + 2</code> (dư 2 ✓), <code>119 = 4 × 29 + 3</code> (dư 3 ✓), <code>119 = 5 × 23 + 4</code> (dư 4 ✓), và <code>100 ≤ 119 ≤ 150</code> ✓.</p>
    `;
    byId[105].solutions[2].bodyHtml = byId[105].solutions[2].bodyHtml.replace(/Ta dễ thấy/g, 'Vì BCNN(3, 4, 5) = 60 nên');
    if (byId[105].exam2) {
      byId[105].exam2.solutionHtml += `<div class="math-block">N + 2 = 36k &gt; 202 &nbsp;⇒&nbsp; k<sub>min</sub> = 6 &nbsp;⇒&nbsp; N = 36 × 6 − 2 = <b>214</b></div>`;
    }
    if (byId[105].exam3) {
      byId[105].exam3.solutionHtml += `<div class="math-block">T = BCNN(12, 18, 30) = 180 giây = 3 phút &nbsp;⇒&nbsp; Số lần trùng thêm = ${frac('60', '3')} = <b>20 lần</b></div>`;
      byId[105].exam3.secondWayHtml += `<p>Áp dụng công thức đếm số số hạng của dãy cách đều từ phút thứ <code>3</code> đến phút thứ <code>60</code> (khoảng cách <code>3</code> phút): <code>(60 − 3) ÷ 3 + 1 = 19 + 1 = 20 lần</code> (không tính mốc 20:00 ban đầu theo đúng yêu cầu đề bài).</p>`;
    }
    if (byId[105].exam4) {
      byId[105].exam4.solutionHtml = `
        <p><b>Bước 1 (Động cơ nhân đôi <code>2N</code> để đồng bộ phần thiếu):</b> Xét các cặp <i>(số chia, số dư)</i> là <code>(3, 1), (5, 2), (7, 3)</code>: hiệu trực tiếp lần lượt là <code>2, 3, 4</code> chưa bằng nhau, NHƯNG nếu ta <b>nhân đôi số sách lên <code>2N</code></b> thì các số dư lần lượt nhân đôi thành <code>2, 4, 6</code> — lúc này <code>2N</code> chia 3 dư 2 (thiếu 1), chia 5 dư 4 (thiếu 1), chia 7 dư 6 (thiếu 1)!</p>
        <p><b>Bước 2 (Đưa về BCNN của 3, 5, 7):</b> Do đó <code>2N + 1</code> đồng thời chia hết cho <code>3, 5, 7</code> ⇒ chia hết cho <code>BCNN(3, 5, 7) = 3 × 5 × 7 = 105</code>. Vì <code>2N + 1</code> luôn là <b>số lẻ</b> nên hệ số nhân <code>k</code> trong <code>2N + 1 = 105k</code> cũng bắt buộc là số lẻ (<code>k ∈ {1, 3, 5, ...}</code>):</p>
        <div class="math-block">100 ≤ N ≤ 200 &nbsp;⇔&nbsp; 201 ≤ 2N + 1 = 105k ≤ 401 &nbsp;(k lẻ) &nbsp;⇒&nbsp; k = 3 &nbsp;⇒&nbsp; N = ${frac('315 − 1', '2')} = <b>157 quyển</b></div>
        <p><b>Bước 3 (Kiểm tra chặt hai biên &amp; thử lại chiều đủ):</b> Với <code>k = 1 ⇒ N = 52 &lt; 100</code> (loại); với <code>k = 3 ⇒ N = 157 ∈ [100, 200]</code> (nhận); với <code>k = 5 ⇒ 2N + 1 = 525 ⇒ N = 262 &gt; 200</code> (loại). Thử lại: <code>157 = 3×52 + 1 = 5×31 + 2 = 7×22 + 3</code> ✓. Vậy tủ sách có chính xác <b>157 quyển sách</b>.</p>
      `;
      byId[105].exam4.secondWayHtml = `
        <p><b>Cách 2 (Ghép từng cặp điều kiện đồng dư từ lớn xuống nhỏ):</b><br/>
        • Các số chia 7 dư 3 là: <code>3, 10, 17, 24, 31, 38, 45, 52, ...</code> Trong đó số dương đầu tiên đồng thời chia 5 dư 2 là <b><code>52</code></b>. Do <code>BCNN(5, 7) = 35</code> nên các số thỏa hai điều kiện sau có dạng <code>52 + 35m</code>.<br/>
        • Lần lượt thử <code>m = 0, 1, 2</code> cho điều kiện chia 3 dư 1: <code>52</code> chia 3 dư 1 ngay tại <code>m = 0</code>! Vậy họ nghiệm chung của cả 3 phép chia là <code>N = 52 + 105t</code> (<code>t ∈ ℕ</code>).<br/>
        • Chặn hai đầu <code>100 ≤ 52 + 105t ≤ 200 ⇔ 48 ≤ 105t ≤ 148</code> cho nghiệm nguyên duy nhất <code>t = 1 ⇒ N = 52 + 105 = <b>157 quyển sách</b></code>!</p>
      `;
    }
  }

  // 107-1: Sửa câu kết Cách 2 và Cách 3 về đúng chữ số d = 8 (không phải N + d = 232!)
  if (byId[107]) {
    byId[107].thinkingHtml = (byId[107].thinkingHtml || '').replace('0 ≤ d ≤ 8 hoặc d = 9', '0 ≤ d ≤ 9');
    byId[107].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Biểu diễn cấu tạo thập phân khi viết thêm chữ số <code>d</code>):</b> Gọi số có 3 chữ số ban đầu của Ava là <code>N</code> (<code>100 ≤ N ≤ 999</code>) và chữ số Brandon viết thêm vào bên phải là <code>d</code> (<code>0 ≤ d ≤ 9</code>). Khi viết thêm <code>d</code> vào cuối, mỗi chữ số của <code>N</code> dịch sang trái một hàng nên số mới có giá trị là <span class="m-inline">10N + d</span>.</p>
      <p><b>Bước 2 (Đưa hiệu số về phép chia có dư cho 9):</b> Theo đề bài, số mới lớn hơn số cũ <code>2024</code> đơn vị nên:</p>
      <div class="math-block">(10N + d) − N = 2024 &nbsp;⇔&nbsp; 9N + d = 2024</div>
      <p><b>Bước 3 (Xác định thương và số dư duy nhất):</b> Chia <code>2024</code> cho <code>9</code> được thương <code>224</code> và số dư <code>8</code> (<span class="m-inline">2024 = 9 × 224 + 8</span>). Vì <code>0 ≤ d ≤ 9</code> (nếu <code>d = 9</code> thì <code>2024 − 9 = 2015</code> không chia hết cho 9), nên nghiệm duy nhất là <code>N = 224</code> (đúng là số có 3 chữ số) và chữ số viết thêm là <b>d = 8</b>.</p>
    `;
    byId[107].solutions[1].bodyHtml = byId[107].solutions[1].bodyHtml.replace(
      /Vậy <span class="m-inline">N \+ d = 224 \+ 8 = <b>232<\/b><\/span>!/,
      'Vậy chữ số mà Brandon đã viết thêm vào bên phải là <b>d = 8</b>!'
    );
    byId[107].solutions[2].bodyHtml = byId[107].solutions[2].bodyHtml.replace(
      /Vậy <span class="m-inline">N = 224, d = 8 ⇒ N \+ d = 224 \+ 8 = <b>232<\/b><\/span>!/,
      'Vậy số ban đầu của Ava là <code>N = 224</code> và chữ số Brandon viết thêm vào bên phải là <b>d = 8</b>!'
    );
  }

  // 108-1..4: Đồng bộ biến (g, s), mở rộng Cách 3 của 108-1, thêm math-block
  if (byId[108]) {
    byId[108].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Lập phương trình độ dày theo số đồng xu Bạc <code>s</code>):</b> Gọi <code>g</code> là số xu Vàng (dày <code>1 mm</code>) và <code>s</code> là số xu Bạc (dày <code>3 mm</code>). Tổng chiều cao cột xu là <code>g + 3s = 8</code> (với <code>g, s ≥ 0</code>), suy ra chỉ có 3 trường hợp của <code>s ∈ {0, 1, 2}</code>.</p>
      <p><b>Bước 2 (Đếm số cách xếp thứ tự từ dưới lên cho từng trường hợp):</b></p>
      <ul>
        <li><b>TH1 (<code>s = 0, g = 8</code>):</b> Cả 8 đồng đều là xu Vàng ⇒ có <b>1 cách</b>.</li>
        <li><b>TH2 (<code>s = 1, g = 5</code>):</b> Tổng cộng có <code>1 + 5 = 6</code> vị trí trong chồng, chọn 1 vị trí đặt đồng xu Bạc duy nhất ⇒ có <b>6 cách</b>.</li>
        <li><b>TH3 (<code>s = 2, g = 2</code>):</b> Tổng cộng có <code>2 + 2 = 4</code> vị trí, chọn 2 vị trí trong 4 vị trí để đặt 2 xu Bạc: <code>(4 × 3) ÷ 2 =</code> <b>6 cách</b>.</li>
      </ul>
      <p><b>Bước 3 (Cộng tổng theo quy tắc cộng):</b> Ba trường hợp đôi một rời nhau nên tổng số cách xếp chồng là:</p>
      <div class="math-block">g + 3s = 8 &nbsp;(s ∈ {0, 1, 2}) &nbsp;⇒&nbsp; Tổng số cách = 1 + 6 + ${frac('4 × 3', '2')} = <b>13 cách</b></div>
    `;
    byId[108].solutions[2].bodyHtml = `
      <p><b>Bước 1 (Biểu diễn mỗi chồng xu bằng một xâu độ dày <code>1</code> và <code>3</code>):</b> Viết thứ tự các đồng xu từ đáy lên đỉnh thành dãy các số <code>1</code> (Vàng) và <code>3</code> (Bạc) có tổng bằng <code>8</code>, liệt kê có hệ thống theo số lượng số <code>3</code> giảm dần và thứ tự từ điển để tuyệt đối không trùng, không sót:</p>
      <ul>
        <li><b>Nhóm hai chữ số 3 (gồm hai số <code>3</code> và hai số <code>1</code> — 6 xâu):</b> <code>3311, 3131, 3113, 1331, 1313, 1133</code>.</li>
        <li><b>Nhóm một chữ số 3 (gồm một số <code>3</code> và năm số <code>1</code> — 6 xâu):</b> chữ số <code>3</code> lần lượt đứng ở vị trí thứ 1, 2, 3, 4, 5, 6 (từ <code>311111</code> đến <code>111113</code>).</li>
        <li><b>Nhóm không có chữ số 3 (tám số <code>1</code> — 1 xâu):</b> <code>11111111</code>.</li>
      </ul>
      <p><b>Bước 2 (Tổng hợp):</b> Cộng cả ba nhóm rời nhau được <code>6 + 6 + 1 = <b>13 cách xếp chồng</b></code>.</p>
    `;
    if (byId[108].exam2) {
      byId[108].exam2.solutionHtml += `<div class="math-block">k × m = 60 &nbsp;(k ≥ 2, &nbsp;k và m cùng chẵn, &nbsp;m ≥ k) &nbsp;⇒&nbsp; k ∈ {2, 4, 6} &nbsp;⇒&nbsp; <b>3 cách</b></div>`;
    }
    if (byId[108].exam3) {
      byId[108].exam3.secondWayHtml += `<p><i>Mẹo tính nhẩm tổng cực nhanh:</i> Ghép đối xứng 5 cặp đầu–cuối <code>(1 + 20) = (2 + 19) = (3 + 18) = (4 + 17) = (5 + 16) = 21</code> ⇒ tổng nhỏ nhất bằng <code>5 × 21 = 105</code>!</p>`;
    }
    if (byId[108].exam4) {
      byId[108].exam4.solutionHtml = `
        <p><b>Bước 1 (Thiết lập phương trình độ dày <code>g + 3s = 9</code>):</b> Gọi <code>g</code> là số xu Vàng (<code>1 mm</code>) và <code>s</code> là số xu Bạc (<code>3 mm</code>). Từ <code>g + 3s = 9</code> ta có <code>s ∈ {0, 1, 2, 3}</code>:</p>
        <ul>
          <li><b>TH1 (<code>s = 0, g = 9</code>):</b> Toàn xu Vàng ⇒ <b>1 cách</b>.</li>
          <li><b>TH2 (<code>s = 1, g = 6</code>):</b> Có 7 vị trí, chỉ có 1 xu Bạc nên tự động không kề xu Bạc nào khác ⇒ <b>7 cách</b>.</li>
          <li><b>TH4 (<code>s = 3, g = 0</code>):</b> Ba xu Bạc bắt buộc nằm chồng sát lên nhau (vi phạm luật cấm!) ⇒ <b>0 cách</b>.</li>
        </ul>
        <p><b>Bước 2 (Kỹ thuật vách ngăn khe trống cho TH3: <code>s = 2, g = 3</code>):</b> Xếp <code>3</code> đồng xu Vàng ra trước tạo thành <b><code>4</code> vị trí khe hợp lệ</b> (gồm 1 vị trí dưới đáy, 2 khe giữa các xu Vàng và 1 vị trí trên đỉnh: <code>_ V _ V _ V _</code>). Chọn <code>2</code> trong <code>4</code> khe đó để đặt 2 xu Bạc thì chắc chắn giữa chúng luôn có ít nhất 1 xu Vàng ngăn cách: có <code>(4 × 3) ÷ 2 =</code> <b>6 cách</b>.</p>
        <p><b>Bước 3 (Tổng hợp kết quả):</b></p>
        <div class="math-block">Tổng số cách hợp lệ = 1 + 7 + ${frac('4 × 3', '2')} + 0 = 1 + 7 + 6 = <b>14 cách</b></div>
      `;
    }
  }

  // 110-4: Đồng bộ hệ quy chiếu 3D đặt (2,2) làm Mặt Đáy xuyên suốt với gợi ý!
  if (byId[110] && byId[110].exam4) {
    byId[110].exam4.solutionHtml = `
      <p><b>Bước 1 (Cố định ô tâm <code>(2, 2)</code> làm Mặt Đáy để dựng hình hộp hở):</b> Giữ cố định ô trung tâm <code>(2, 2)</code> nằm áp sát mặt bàn làm <b>Mặt Đáy</b>, rồi gập vuông góc <code>90°</code> các ô còn lại của chữ T dựng lên:</p>
      <ul>
        <li>Ô <code>(1, 2)</code> dựng thẳng đứng làm <b>Mặt Sau (Bắc)</b>; hai cánh ngang <code>(1, 1)</code> và <code>(1, 3)</code> gập vuông góc tiếp theo ôm vào làm <b>Mặt Trái (Tây)</b> và <b>Mặt Phải (Đông)</b>.</li>
        <li>Ô <code>(3, 2)</code> ở dưới gập dựng lên làm <b>Mặt Trước (Nam)</b>. Như vậy 5 ô chữ T đã phủ kín Đáy và 4 mặt xung quanh, chỉ còn thiếu duy nhất <b>Mặt Nắp Trên</b>!</li>
      </ul>
      <p><b>Bước 2 (Xét toàn bộ 10 ô trắng kề cạnh khối chữ T):</b> Muốn ô thứ 6 sau khi gập đậy khít lên <b>Mặt Nắp Trên</b>, ô đó phải gắn trực tiếp vào 1 trong 4 cạnh miệng hộp phía trên:</p>
      <ul>
        <li>Gắn vào mép trên của Mặt Trái <code>(1,1)</code>, Mặt Sau <code>(1,2)</code>, Mặt Phải <code>(1,3)</code> cho 3 vị trí hợp lệ ở hàng đầu: <b><code>(0, 1), (0, 2), (0, 3)</code></b>.</li>
        <li>Gắn vào mép trên của Mặt Trước <code>(3,2)</code> (khi trải phẳng hướng xuống dưới) cho vị trí hợp lệ thứ tư: <b><code>(4, 2)</code></b>.</li>
        <li>6 ô kề cạnh còn lại đều bị trùng mặt: <code>(1,0)</code> và <code>(1,4)</code> gập đè lên Mặt Trước <code>(3,2)</code>; <code>(2,1)</code> và <code>(3,1)</code> đè lên Mặt Trái <code>(1,1)</code>; <code>(2,3)</code> và <code>(3,3)</code> đè lên Mặt Phải <code>(1,3)</code> (loại!).</li>
      </ul>
      <p><b>Bước 3 (Kết luận):</b></p>
      <div class="math-block">10 ô kề cạnh = 4 ô đậy Mặt Nắp {(0,1), (0,2), (0,3), (4,2)} + 6 ô trùng mặt &nbsp;⇒&nbsp; <b>4 vị trí</b></div>
    `;
  }

  // 111-2 & 114-2: Sửa chữ "hiển nhiên" và chú thích căn bậc hai cho Lớp 6
  if (byId[111] && byId[111].exam2) {
    byId[111].exam2.solutionHtml = byId[111].exam2.solutionHtml.replace(
      /hiển nhiên[^.]*\./i,
      'hai đĩa bắt buộc phải đặt cùng số lượng <code>k</code> viên ngọc (vì viên ngọc giả chỉ nhẹ hơn một lượng nhỏ nên nếu đặt lệch số viên, đĩa nhiều viên hơn sẽ luôn nặng hơn và không cung cấp thông tin mới).'
    ) + `<div class="math-block">max(k, 25 − 2k) ≤ 3² = 9 &nbsp;⇔&nbsp; 8 ≤ k ≤ 9 &nbsp;⇒&nbsp; k ∈ {8, 9} &nbsp;⇒&nbsp; 8 + 9 = <b>17</b></div>`;
  }
  if (byId[114] && byId[114].exam2) {
    byId[114].exam2.secondWayHtml += `<p><i>Chú thích cho Lớp 6:</i> Ký hiệu <code>√4 = 2</code> và <code>√9 = 3</code> chỉ đơn giản là số tự nhiên mà nhân với chính nó bằng <code>4</code> (<code>2 × 2 = 4</code>) và bằng <code>9</code> (<code>3 × 3 = 9</code>).</p>`;
  }

  // ==========================================================================
  // 2. CHỈNH SỬA SÂU TOÁN HỌC, LẬP LUẬN & SƯ PHẠM KHỐI LỚP 7 (201..216)
  // ==========================================================================

  // 203-1 & 203-4: Mở rộng Cách 2 & Cách 3 của 203-1; làm rõ bước rút gọn nồng độ ở 203-4
  if (byId[203]) {
    byId[203].solutions[1].bodyHtml = `
      <p><b>Bước 1 (Tính khối lượng muối nguyên chất trong từng bình):</b> Trong <code>300 g</code> dung dịch muối <code>15%</code> có sẵn <code>300 × 15% = 45 g</code> muối nguyên chất. Gọi <code>x</code> (gam) là khối lượng dung dịch <code>40%</code> đổ thêm vào, lượng muối mang thêm là <code>0.40x</code> (gam) trên tổng khối lượng hỗn hợp mới là <code>300 + x</code> (gam).</p>
      <p><b>Bước 2 (Thiết lập phương trình bảo toàn khối lượng muối ở nồng độ 25%):</b></p>
      <div class="math-block">45 + 0.40x = 0.25 × (300 + x) &nbsp;⇔&nbsp; 0.15x = 75 − 45 = 30 &nbsp;⇒&nbsp; x = <b>200 g</b></div>
      <p><b>Bước 3 (Thử lại):</b> Tổng muối <code>45 + 80 = 125 g</code> chia tổng dung dịch <code>300 + 200 = 500 g</code> đúng bằng <code>125 / 500 = 25%</code> ✓.</p>
    `;
    byId[203].solutions[2].bodyHtml = `
      <p><b>Bước 1 (Quy tắc Đường chéo Hóa học — Hiệu nồng độ chéo):</b> Đặt hai nồng độ đầu <code>15%</code> và <code>40%</code> ở hai góc trái, nồng độ đích <code>25%</code> ở tâm. Lấy hiệu dương theo hai đường chéo: đường chéo từ <code>40%</code> qua <code>25%</code> cho độ chênh <code>40 − 25 = 15</code> phần; đường chéo từ <code>15%</code> qua <code>25%</code> cho độ chênh <code>25 − 15 = 10</code> phần.</p>
      <p><b>Bước 2 (Lập tỉ lệ khối lượng hai dung dịch):</b></p>
      <div class="math-block">${frac('m<sub>15%</sub>', 'm<sub>40%</sub>')} = ${frac('40 − 25', '25 − 15')} = ${frac('15', '10')} = ${frac('3', '2')} &nbsp;⇒&nbsp; m<sub>40%</sub> = ${frac('2', '3')} × 300 = <b>200 g</b></div>
    `;
    if (byId[203].exam4) {
      byId[203].exam4.solutionHtml = `
        <p><b>Bước 1 (Tính nồng độ sau lần thao tác thứ nhất):</b> Ban đầu bình có <code>400 ml</code> dung dịch muối <code>15%</code>. Khi múc bỏ đi <code>100 ml</code>, phần dung dịch còn lại trong bình là <code>300 ml</code> vẫn được khuấy đều nên <b>giữ nguyên nồng độ <code>15%</code></b>. Rót bù <code>100 ml</code> dung dịch muối <code>35%</code> vào (tỉ lệ thể tích là <code>300 : 100 = 3 : 1</code>), nồng độ mới sau lần 1 là:</p>
        <div class="math-block">c₁ = ${frac('300 × 15% + 100 × 35%', '400')} = ${frac('3 × 15% + 1 × 35%', '3 + 1')} = ${frac('45% + 35%', '4')} = 20%</div>
        <p><b>Bước 2 (Thực hiện tương tự cho lần thao tác thứ hai):</b> Múc bỏ đi <code>100 ml</code> từ bình <code>20%</code> thì <code>300 ml</code> còn lại trong bình vẫn có nồng độ <code>20%</code>. Rót bù tiếp <code>100 ml</code> dung dịch <code>35%</code> vào (vẫn theo tỉ lệ thể tích <code>3 : 1</code>):</p>
        <div class="math-block">c₂ = ${frac('3 × 20% + 1 × 35%', '3 + 1')} = ${frac('60% + 35%', '4')} = ${frac('95%', '4')} = <b>23.75%</b></div>
        <p><b>Bước 3 (Kết luận):</b> Sau hai lượt múc bớt và rót bù, nồng độ muối trong bình đạt chính xác <b>23.75%</b>.</p>
      `;
    }
  }

  // 205-1: Sửa Cách 1 truy vết thật 4 đoạn thẳng 45° trong phòng 6×4 (không trùng lặp BCNN với Cách 2 ★!)
  if (byId[205]) {
    byId[205].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Đặt hệ tọa độ trên căn phòng <code>6 m × 4 m</code>):</b> Gắn gốc tọa độ tại góc xuất phát <code>A(0, 0)</code>, ba góc còn lại là <code>B(6, 0)</code>, <code>C(6, 4)</code>, <code>D(0, 4)</code>. Vì tia laser bắn ra theo góc <code>45°</code> nên trên mỗi chặng đi ngang bao nhiêu mét thì tia cũng đi dọc đúng bấy nhiêu mét (<code>|Δx| = |Δy|</code>).</p>
      <p><b>Bước 2 (Truy vết trực tiếp từng đoạn phản xạ trên 4 bức tường gương):</b></p>
      <ul>
        <li><b>Đoạn 1:</b> Từ <code>A(0, 0)</code> tia tiến theo hướng <code>(+1, +1)</code>, sau <code>4 m</code> ngang chạm gương Bắc trước tại <b><code>M₁(4, 4)</code></b> (<b>Phản xạ lần 1</b>, đổi hướng dọc xuống dưới).</li>
        <li><b>Đoạn 2:</b> Từ <code>M₁(4, 4)</code> tia đi theo hướng <code>(+1, −1)</code> thêm <code>2 m</code> ngang thì chạm gương Đông tại <b><code>M₂(6, 2)</code></b> (<b>Phản xạ lần 2</b>, đổi hướng ngang sang trái).</li>
        <li><b>Đoạn 3:</b> Từ <code>M₂(6, 2)</code> tia đi theo hướng <code>(−1, −1)</code> thêm <code>2 m</code> thì chạm gương Nam tại <b><code>M₃(4, 0)</code></b> (<b>Phản xạ lần 3</b>, đổi hướng dọc lên trên).</li>
        <li><b>Đoạn 4:</b> Từ <code>M₃(4, 0)</code> tia đi theo hướng <code>(−1, +1)</code> suốt <code>4 m</code> tới thẳng cảm biến góc <b><code>D(0, 4)</code></b> và dừng lại!</li>
      </ul>
      <p><b>Bước 3 (Kết luận):</b> Trước khi lọt vào cảm biến ở góc <code>D</code>, tia laser đã chạm gương phản xạ đúng <b>3 lần</b> (tại <code>M₁, M₂, M₃</code>).</p>
    `;
    byId[205].solutions[1].bodyHtml += `<div class="math-block">L = BCNN(6, 4) = 12 &nbsp;⇒&nbsp; N<sub>phản xạ</sub> = (${frac('12', '6')} − 1) + (${frac('12', '4')} − 1) = 1 + 2 = <b>3 lần</b></div>`;
    if (byId[205].exam3) byId[205].exam3.solutionHtml = byId[205].exam3.solutionHtml.replace(/ℤ⁺/g, 'ℕ*');
    if (byId[205].exam4) byId[205].exam4.solutionHtml = byId[205].exam4.solutionHtml.replace(/ℤ⁺/g, 'ℕ*');
  }

  // 208-1: Đồng bộ tên nhân vật Sarika, Dev, Rajiv trong solutions[0] và solutions[2]
  if (byId[208]) {
    byId[208].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Tỉ lệ phần ăn trong vòng chia đầu tiên):</b> Xét vòng chia đầu tiên gồm 3 lượt của <b>Sarika</b>, <b>Dev</b> và <b>Rajiv</b>:</p>
      <ul>
        <li><b>Sarika</b> ăn <span class="m-inline">${frac('1', '2')}</span> tảng phô mai (còn lại <span class="m-inline">${frac('1', '2')}</span>).</li>
        <li><b>Dev</b> ăn một nửa phần còn lại: <span class="m-inline">${frac('1', '4')}</span> tảng (còn lại <span class="m-inline">${frac('1', '4')}</span>).</li>
        <li><b>Rajiv</b> ăn một nửa tiếp theo: <span class="m-inline">${frac('1', '8')}</span> tảng (còn thừa <span class="m-inline">${frac('1', '8')}</span> đưa sang vòng 2).</li>
      </ul>
      <p><b>Bước 2 (Bất biến tỉ lệ <code>4 : 2 : 1</code> ở mọi vòng tiếp theo):</b> Trong vòng 1, tỉ lệ phô mai ba bạn nhận được là <span class="m-inline">${frac('1', '2')} : ${frac('1', '4')} : ${frac('1', '8')} = 4 : 2 : 1</span>. Vì ở vòng 2, vòng 3... quy tắc cắt đôi lặp lại y hệt trên mẩu còn thừa nên ở <b>mọi vòng</b>, Sarika luôn nhận gấp đôi Dev và gấp bốn lần Rajiv!</p>
      <p><b>Bước 3 (Tính phần của Sarika khi chia hết trọn tảng bánh):</b> Tổng số phần bằng nhau là <code>4 + 2 + 1 = 7</code> phần, trong đó Sarika chiếm <code>4</code> phần:</p>
      <div class="math-block">Sarika : Dev : Rajiv = 4 : 2 : 1 &nbsp;⇒&nbsp; Phần của Sarika = ${frac('4', '4 + 2 + 1')} = <b>${frac('4', '7')}</b></div>
    `;
    byId[208].solutions[2].bodyHtml = byId[208].solutions[2].bodyHtml.replace(/\bAn\b/g, 'Sarika');
    if (byId[208].exam2) {
      byId[208].exam2.solutionHtml = `
        <p><b>Bước 1 (Tỉ số diện tích hai hình đồng dạng theo bình phương bán kính):</b> Gọi <code>S₁</code> là diện tích miền tô đậm trong hình tròn đơn vị bán kính <code>r = 1</code>. Hình lớn bán kính <code>R</code> là ảnh phóng to đồng dạng của hình nhỏ theo tỉ số độ dài <code>k = R / 1 = R</code>, nên nếu tô cùng kiểu thì diện tích sẽ bằng <span class="m-inline">R² · S₁</span>.</p>
        <p><b>Bước 2 (Thiết lập phương trình cân bằng diện tích tô đậm):</b> Vì hình lớn được chia đối xứng và chỉ lấy một phần tư số miền tương ứng so với toàn bộ tỉ lệ phóng đại (<span class="m-inline">${frac('1', '4')} R² · S₁</span>), cho hai diện tích bằng nhau (với <code>S₁ &gt; 0</code> và điều kiện hình học <code>R &gt; 0</code>):</p>
        <div class="math-block">${frac('1', '4')} R² · S₁ = S₁ &nbsp;⇔&nbsp; R² = 4 &nbsp;⇒&nbsp; <b>R = 2</b> &nbsp;(do R &gt; 0)</div>
      `;
    }
  }

  // 201-2, 201-4, 204-3, 212-1, 213-1..2, 214-2..3, 215-1, 216-2..3: Sơ cấp hóa & làm rõ từng bước cho Lớp 7
  if (byId[201]) {
    if (byId[201].exam2) {
      byId[201].exam2.secondWayHtml = `
        <p><b>Cách 2 (Áp dụng công thức trường hợp xấu nhất có nhóm cạn nguồn):</b> Để chưa có màu nào chạm mốc <code>m = 6</code> viên, ở mỗi màu có số lượng <code>cᵢ</code> viên ta chỉ có thể rút tối đa <code>min(cᵢ, 5)</code> viên. Riêng màu Vàng chỉ có <code>3 &lt; 5</code> viên nên bị rút cạn sạch cả <code>min(3, 5) = 3</code> viên mà vẫn không thể tạo thành bộ 6; còn ba màu Đỏ, Xanh, Trắng đều có từ 5 viên trở lên nên mỗi màu bị rút tối đa <code>5</code> viên. Tổng số bi rút được mà vẫn thất bại là <code>3 + 5 + 5 + 5 = 18</code> viên; rút thêm <code>+ 1</code> viên thứ <b>19</b> chắc chắn phải rơi vào một trong ba màu Đỏ, Xanh, Trắng đã có sẵn 5 viên, hoàn thành bộ 6 viên cùng màu!</p>
      `;
    }
    if (byId[201].exam4) {
      byId[201].exam4.solutionHtml += `<p><i>Lưu ý trường hợp biên thẳng hàng:</i> Nếu hai điểm <code>M, N</code> cùng nằm trên một đường ngang hoặc cùng một đường dọc trong ô nhỏ <code>3 cm × 4 cm</code> thì <code>Δx = 0</code> hoặc <code>Δy = 0</code>, khi đó khoảng cách <code>MN ≤ max(3, 4) = 4 cm &lt; 5 cm</code> càng thỏa mãn!</p>`;
    }
  }
  if (byId[204] && byId[204].exam3) {
    byId[204].exam3.thinkingHtml = (byId[204].exam3.thinkingHtml || '').replace(/ℤ³/g, 'lưới không gian 3 chiều');
    byId[204].exam3.solutionHtml = (byId[204].exam3.solutionHtml || '').replace(/ℤ³/g, 'lưới không gian 3 chiều');
  }
  if (byId[212]) {
    byId[212].solutions[0].bodyHtml += `<p><i>Giải thích sơ cấp phép tính tổ hợp cho Lớp 7:</i> Chọn lần lượt 3 khe trong 9 khe có <code>9 × 8 × 7</code> cách, nhưng vì 3 thanh vách ngăn giống hệt nhau (đổi chỗ cho nhau không tạo cách chia mới) nên mỗi bộ 3 khe bị đếm lặp <code>3 × 2 × 1 = 6</code> lần ⇒ có <code>(9 × 8 × 7) ÷ 6 = 84</code> cách!</p>`;
  }
  if (byId[213]) {
    byId[213].solutions[2].bodyHtml = `<p><i>Lưu ý phương pháp:</i> Nhờ ở Cách 1 ta đã chứng minh kết quả cuối cùng là <b>bất biến</b> (không phụ thuộc thứ tự chọn cặp xóa), nên khi kiểm tra kết quả ta được quyền chọn thứ tự gộp thuận tiện nhất:</p>` + byId[213].solutions[2].bodyHtml;
    if (byId[213].exam2) {
      byId[213].exam2.altMethodAndTrapHtml = (byId[213].exam2.altMethodAndTrapHtml || '').replace('⚠ hai lưu ý', '⚠ Hai lưu ý');
    }
  }
  if (byId[214]) {
    if (byId[214].exam2) {
      // Đưa cách dựng khung lưới 3×2 thuần tam giác bằng nhau Lớp 7 (c.g.c) lên làm Cách 1 chính!
      byId[214].exam2.solutionHtml = `
        <p><b>Bước 1 (Tách góc <code>45°</code> cố định và quy về tổng hai góc nhọn trên lưới):</b> Trên dải 3 hình vuông đơn vị <code>1 × 1</code> xếp liền nhau (<code>HC = 1, HB = 2, HA = 3</code> trên đáy và đường đứng cao <code>1</code>), góc đường chéo hình vuông đầu tiên đã bằng <code>∠HCD = 45°</code> (do tam giác vuông cân <code>1 × 1</code>). Ta chỉ cần tính tổng hai góc nhọn còn lại ứng với độ dốc <code>1 : 2</code> và <code>1 : 3</code>.</p>
        <p><b>Bước 2 (Dựng tam giác vuông cân trên khung lưới ô vuông <code>3 × 2</code> — Thuần Hình học Lớp 7):</b> Mở rộng thêm một hàng ô vuông đơn vị ngay bên dưới để có lưới <code>3 × 2</code>. Từ đỉnh góc <code>O(0, 0)</code> nối tới <code>P(2, 1)</code> (đi ngang 2, lên 1), rồi từ <code>P(2, 1)</code> rẽ vuông góc đi sang trái 1, lên 2 tới <code>Q(1, 3)</code> (hoặc trong lưới <code>3 × 2</code> nối <code>A(0,0) → M(2,1) → N(1,3)</code>):</p>
        <ul>
          <li>Hai tam giác vuông lưới có hai cạnh góc vuông cùng bằng <code>1</code> và <code>2</code> nên bằng nhau theo trường hợp <b><code>c.g.c</code></b> ⇒ <code>OP = PQ</code> và góc xen giữa <code>∠OPQ = 90°</code>!</li>
          <li>Vậy <code>△OPQ</code> là <b>tam giác vuông cân tại <code>P</code></b> ⇒ <code>∠POQ = 45°</code>. Mà tia <code>OQ</code> đi qua bước lưới ngang <code>3</code>, cao <code>1</code> (hoặc ngược lại) chia góc <code>45°</code> này thành đúng hai góc có độ dốc <code>1 : 2</code> và <code>1 : 3</code> (bằng nhau với hai góc nhọn của đề bài theo <code>c.g.c</code>)!</li>
        </ul>
        <div class="math-block">∠HAD + ∠HBD = 45° &nbsp;⇒&nbsp; ∠HAD + ∠HBD + ∠HCD = 45° + 45° = <b>90°</b></div>
        <p><b>Bước 3 (Kết luận):</b> Không cần dùng bảng lượng giác hay máy tính, tổng ba góc bằng chính xác <b>90°</b>.</p>
      `;
      byId[214].exam2.secondWayHtml = `
        <p><b>Cách 2 (Mở rộng nâng cao lên Lớp 8 — Tam giác đồng dạng tỉ số <code>1 : √2</code>):</b> Xét hai tam giác <code>△HCB</code> và <code>△ACH</code> có chung góc tù <code>135°</code> tại đỉnh kề hình vuông đơn vị, cạnh đường chéo <code>CH = √2</code>, <code>CB = 1</code>, <code>CA = 2</code>. Ta có tỉ số hai cặp cạnh kề góc <code>135°</code> bằng nhau: <span class="m-inline">CB / CH = 1 / √2 = √2 / 2 = CH / CA</span> ⇒ <code>△HCB ∽ △ACH (c.g.c)</code>. Suy ra <code>∠HBC = ∠AHC</code>, rồi dùng góc ngoài tam giác cho ngay tổng hai góc nhọn bằng <code>45°</code>, cộng <code>45°</code> bằng <b>90°</b>!</p>
      `;
    }
    if (byId[214].exam3) {
      byId[214].exam3.solutionHtml = `
        <p><b>Bước 1 (Phân tích cấu trúc đối xứng quay <code>90°</code>):</b> Khi nối 4 đỉnh của hình vuông <code>ABCD</code> (cạnh <code>10 cm</code>, diện tích <code>100 cm²</code>) tới 4 trung điểm cạnh theo cùng chiều kim đồng hồ, phép quay <code>90°</code> quanh tâm hình vuông biến 4 đường cắt thành chính chúng, nên miền tứ giác ở trung tâm là một <b>hình vuông lõi <code>EFGH</code></b> (gọi cạnh là <code>s</code>).</p>
        <p><b>Bước 2 (Cắt – quay <code>180°</code> quanh trung điểm tạo "Chữ thập Thụy Sĩ" 5 hình vuông bằng nhau):</b> Trên mỗi cạnh ngoài (ví dụ cạnh <code>AB</code> có trung điểm <code>M</code>, tức <code>MA = MB = 5 cm</code>), đường cắt tạo ra một tam giác vuông nhỏ ở góc (<code>△AMH</code> vuông tại <code>H</code>) và một hình thang vuông bên cạnh (<code>MBEH</code>). Nếu ta cắt rời <code>△AMH</code> rồi <b>quay <code>180°</code> quanh trung điểm <code>M</code></b>, cạnh <code>MA</code> chập khít lên <code>MB</code> và <code>△AMH</code> ghép vừa vặn vào hình thang <code>MBEH</code> tạo thành đúng <b>1 hình vuông mới có cạnh bằng <code>s</code></b>!</p>
        <p><b>Bước 3 (Tính diện tích hình vuông lõi):</b> Thực hiện phép ghép tương tự ở cả 4 cạnh, toàn bộ hình vuông lớn <code>100 cm²</code> biến thành hình Chữ thập Thụy Sĩ gồm <b>5 hình vuông cạnh <code>s</code> bằng nhau</b> (1 hình vuông lõi + 4 hình vuông cánh) mà không thừa, không thiếu mảnh nào:</p>
        <div class="math-block">5 · s² = S<sub>ABCD</sub> = 10² = 100 &nbsp;⇒&nbsp; S<sub>lõi</sub> = s² = ${frac('100', '5')} = <b>20 cm²</b></div>
      `;
    }
  }
  if (byId[215]) {
    byId[215].solutions[1].bodyHtml = byId[215].solutions[1].bodyHtml.replace(
      /\(n \+ 1\)³ − n³/,
      '(n + 1)³ − n³ [nhân phân phối Lớp 7: (n + 1)(n² + 2n + 1) − n³ = 3n² + 3n + 1]'
    );
  }
  if (byId[216]) {
    if (byId[216].exam2) {
      byId[216].exam2.solutionHtml = `<p><i>Quy tắc cấu trúc Ký pháp Tiền tố (Prefix):</i> Mỗi toán tử hai ngôi <code>(+ − × ÷)</code> luôn tác động lên <b>đúng hai toán hạng (hoặc hai cụm biểu thức con hoàn chỉnh) đứng liền ngay sau nó</b>; khi quét ngược từ phải sang trái bằng Ngăn xếp, phần tử lấy ra đầu tiên từ đỉnh là toán hạng bên trái <code>a</code>, phần tử kế dưới là <code>b</code>.</p>` + byId[216].exam2.solutionHtml;
    }
    if (byId[216].exam3) {
      byId[216].exam3.statementHtml = (byId[216].exam3.statementHtml || '').replace('4! = 24', '4! = 4×3×2×1 = 24');
    }
  }

  // ==========================================================================
  // 3. CHỈNH SỬA SÂU TOÁN HỌC, LẬP LUẬN & SƯ PHẠM KHỐI LỚP 8 (301..316)
  // ==========================================================================

  // 301-1 & 301-2: Sửa "ước của 6", số phép nhân lũy thừa nhị phân (17 phép nhân qua 11 bit), và phản ví dụ 2^2026 mod 9
  if (byId[301]) {
    byId[301].mindsetHtml = (byId[301].mindsetHtml || '').replace('chu kỳ chia hết cho 6', 'độ dài chu kỳ luôn là ước của 6');
    byId[301].solutions[2].bodyHtml = byId[301].solutions[2].bodyHtml.replace(
      /chỉ mất đúng 11 phép nhân[^)]*\)/,
      'chỉ mất đúng 11 bước duyệt bit — tương đương 17 phép nhân lấy dư mod 10 cho mỗi cơ số'
    );
    if (byId[301].exam2) {
      byId[301].exam2.altMethodAndTrapHtml = `<div class="trap-title">⚠ Cái bẫy chết người: Áp dụng nhầm chu kỳ 4 của chữ số tận cùng cho phép chia 9!</div>Rất nhiều học sinh quen tay lấy số mũ <code>2026</code> chia cho <code>4</code> (chu kỳ của <code>mod 10</code>)! Hãy thử xét riêng số hạng <span class="m-inline">2<sup>2026</sup> (mod 9)</span>: nếu chia mũ cho <code>4</code> (dư <code>2</code>) sẽ ra <span class="m-inline">2² = 4</span> — <b>sai hoàn toàn</b> so với số dư thật là <span class="m-inline">(2⁶)<sup>337</sup>·2⁴ ≡ 16 ≡ 7 (mod 9)</span>! (Ở đề này tổng hai số vô tình vẫn ra <code>7 + 4 = 4 + 7 = 11 ≡ 2</code>, nhưng hễ đề hỏi hiệu <span class="m-inline">2<sup>2026</sup> − 5<sup>2026</sup> (mod 9)</span> là người chia 4 mất trắng điểm ngay!). Luôn phải tìm chu kỳ riêng theo mô-đun đang xét (với <code>mod 9</code>, chu kỳ là ước của <code>φ(9) = 6</code>)!`;
    }
  }

  // 305-4: Đồng bộ tư duy hai cụm nghịch biến cùng chiều đạt cực tiểu tại t = xy = 1
  if (byId[305] && byId[305].exam4) {
    byId[305].exam4.twistSummary = 'Đổi toàn bộ biểu thức đối xứng về tích t = xy ∈ (0, 1]: cả hai cụm (4 − 2t) và 5/t đều nghịch biến cùng chiều, đồng thời chạm đáy tại biên t = 1!';
    if (Array.isArray(byId[305].exam4.hints) && byId[305].exam4.hints.length >= 3) {
      byId[305].exam4.hints[2] = 'Với <code>0 &lt; t = xy ≤ 1</code>, khi <code>t</code> tăng về <code>1</code> thì cả <code>4 − 2t</code> lẫn <code>5/t</code> đều <b>cùng giảm xuống giá trị nhỏ nhất</b> tại <code>t = 1</code> (tức <code>x = y = 1</code>)!';
    }
    byId[305].exam4.thinkingHtml = `
      <ol>
        <li><b>Quy đồng biến đối xứng về một ẩn phụ duy nhất <code>t = xy</code>:</b> Từ <code>x + y = 2</code> ta có ngay <span class="m-inline">x² + y² = (x + y)² − 2xy = 4 − 2t</span>, đồng thời theo AM-GM: <span class="m-inline">t = xy ≤ [(x + y)/2]² = 1</span> (với <code>t &gt; 0</code> do <code>x, y &gt; 0</code>).</li>
        <li><b>Phát hiện tính đơn điệu cùng chiều cực đẹp:</b> Biểu thức trở thành <span class="m-inline">P = (4 − 2t) + 5/t</span> trên miền <code>0 &lt; t ≤ 1</code>. Khác với các bài hai hạng tử ngược chiều phải tách hệ số AM-GM, ở đây khi <code>t ≤ 1</code> thì cả <code>4 − 2t ≥ 2</code> VÀ <code>5/t ≥ 5</code> đều <b>cùng đạt giá trị nhỏ nhất tại đúng biên <code>t = 1</code></b> (<code>x = y = 1</code>)!</li>
      </ol>
    `;
  }

  // 307-2: Sửa câu kết ở cả Cách 1 và Cách 2 để chốt đậm "1 số duy nhất" (khớp câu hỏi đếm số lượng, không phải 26!)
  if (byId[307] && byId[307].exam2) {
    byId[307].exam2.solutionHtml = byId[307].exam2.solutionHtml.replace(
      /Tổng các chữ số[^<]*<b>26<\/b>[^<]*/i,
      'Vậy trong cả 6 ứng viên chỉ có duy nhất <b>1 số</b> thỏa mãn tất cả điều kiện đề bài là <code>3599 = 59 × 61</code> (ghi chú mở rộng: nếu đề hỏi tổng các chữ số của nghiệm đó thì bằng <code>3 + 5 + 9 + 9 = 26</code>).'
    );
    byId[307].exam2.secondWayHtml = byId[307].exam2.secondWayHtml.replace(
      /3 \+ 5 \+ 9 \+ 9 = <b>26<\/b>/g,
      'duy nhất <b>1 số</b> hợp lệ là <code>3599 = 59 × 61</code>'
    );
  }

  // 308-1: Sửa tham chiếu "trung vị 7, 8, 9" -> "trung vị 3, 6, 9" ở Cách 3
  if (byId[308] && byId[308].solutions[2]) {
    byId[308].solutions[2].bodyHtml = byId[308].solutions[2].bodyHtml.replace('trung vị <code>7, 8, 9</code>', 'trung vị <code>3, 6, 9</code>');
  }

  // 310-2 & 310-3: Đồng bộ ẩn x = DE = 4.5 cm ở 310-2; thêm chứng minh tổng góc tường minh 3 dòng ở 310-3
  if (byId[310]) {
    if (byId[310].exam2 && Array.isArray(byId[310].exam2.hints)) {
      byId[310].exam2.hints[0] = 'Vì đỉnh <code>C</code> gập trùng vào trung điểm <code>M</code> của <code>AD</code> (<code>MD = 6 cm</code>), nên đoạn giấy gập lên <code>EM</code> có độ dài đúng bằng đoạn gốc <code>EC</code>! Đặt <code>x = DE</code> thì <code>EC = EM = 12 − x</code>.';
      byId[310].exam2.hints[1] = 'Áp dụng Định lý Pythagoras cho tam giác vuông <code>△MDE</code> tại góc vuông <code>D</code> với 3 cạnh <code>MD = 6</code>, <code>DE = x</code> và cạnh huyền <code>ME = 12 − x</code> để giải tìm <code>x = 4.5 cm</code>!';
      byId[310].exam2.hintHtml = '<b>Gợi ý Socratic:</b> ' + byId[310].exam2.hints[0];
    }
    if (byId[310].exam3) {
      byId[310].exam3.secondWayHtml = `
        <p><b>Cách 2 (Cộng tổng góc của 7 tam giác lớn — Thuần Hình học Lớp 8 trong 3 dòng):</b> Xét 7 tam giác nối mỗi dây cung với đỉnh đối diện <code>△A₁A₄A₅, △A₂A₅A₆, ..., △A₇A₃A₄</code>: tổng tất cả các góc trong của 7 tam giác này bằng <code>7 × 180° = 1260°</code>. Mặt khác, nhìn tại từng đỉnh <code>Aᵢ</code> của thất giác lồi bao ngoài (có tổng 7 góc trong thất giác bằng <code>(7 − 2) × 180° = 900°</code>), hai góc đáy của các tam giác gặp nhau tại <code>Aᵢ</code> phủ chồng lên nhau đúng phần góc nhọn ngôi sao <code>αᵢ</code> (tức tổng hai góc đáy tại <code>Aᵢ</code> bằng <code>∠Thất giác<sub>i</sub> + αᵢ</code>)! Cộng trên cả 7 đỉnh: <span class="m-inline">1260° = ∑ αᵢ + ∑ (∠Thất giác<sub>i</sub> + αᵢ) = 900° + 2∑ αᵢ ⇒ 2∑ αᵢ = 360° ⇒ ∑ αᵢ = <b>180°</b></span>!</p>
      `;
    }
  }

  // 313-1 & 313-2: Bổ sung giải thích bắc cầu K₃ → K₂ → Z ở 313-1; xóa câu nháp k(k-1)/2 khỏi Bước 2 của 313-2
  if (byId[313]) {
    byId[313].solutions[0].bodyHtml = byId[313].solutions[0].bodyHtml.replace(
      /(K₃ là Vua của giải con S₂)/,
      '$1 (và với mọi kỳ thủ Z nằm ngoài S₂ ∪ {K₂}, do Z không thắng K₂ nên K₂ thắng Z, tạo đường bắc cầu 2 bước K₃ → K₂ → Z!)'
    );
    if (byId[313].exam2) {
      byId[313].exam2.solutionHtml = `
        <p><b>Bước 1 (Chứng minh không thể tất cả 2025 học sinh đều bị ướt — Nguyên lý Khoảng cách Nhỏ nhất):</b> Vì các khoảng cách đôi một khác nhau nên tập hữu hạn các khoảng cách có <b>khoảng cách nhỏ nhất duy nhất</b>, giả sử là cặp <code>(A, B)</code>. Khi đó <code>A</code> và <code>B</code> bắn súng nước vào nhau (tốn 2 phát bắn chỉ làm ướt 2 người). Nếu có thêm người thứ ba bắn vào <code>A</code> hoặc <code>B</code> thì tổng cộng <code>2025</code> phát bắn rơi vào tối đa <code>2024</code> mục tiêu (vắt kiệt ⇒ phải có ít nhất 1 người không bị ai bắn!); còn nếu không ai ngoài <code>{A, B}</code> bắn vào <code>{A, B}</code> thì bỏ cặp <code>{A, B}</code> ra, bài toán lùi quy nạp từ <code>2025</code> (số lẻ!) xuống <code>2023 → ··· → 1</code> người cuối cùng chắc chắn khô ráo!</p>
        <p><b>Bước 2 (Xây dựng cấu hình tường minh có đúng 1 học sinh khô ráo với tọa độ lũy thừa <code>xₖ = 2ᵏ</code>):</b> Đặt 2025 học sinh trên trục số tại <span class="m-inline">xₖ = 2ᵏ</span> (<code>k = 1, 2, ..., 2025</code>). Mọi khoảng cách <span class="m-inline">xₐ − x<sub>b</sub> = 2ᵇ(2<sup>a−b</sup> − 1)</span> (<code>a &gt; b</code>) đều đôi một phân biệt tuyệt đối (vì phần lũy thừa của 2 là <span class="m-inline">2ᵇ</span> và phần lẻ <span class="m-inline">2<sup>a−b</sup> − 1</span> xác định duy nhất cặp <code>(a, b)</code>!). Hơn nữa, với mỗi <code>k ≥ 2</code>, người lân cận bên trái cách <code>2ᵏ − 2<sup>k−1</sup> = 2<sup>k−1</sup></code> nhỏ hơn hẳn người lân cận bên phải cách <code>2<sup>k+1</sup> − 2ᵏ = 2ᵏ</code>, nên:</p>
        <div class="math-block">x₁ ↔ x₂ (bắn nhau), &nbsp; và mọi xₖ → x<sub>k−1</sub> (∀k = 3..2025) &nbsp;⇒&nbsp; Duy nhất <b>1 học sinh</b> (x₂₀₂₅) khô ráo!</div>
        <p><b>Bước 3 (Kết luận):</b> Các người từ <code>x₁</code> đến <code>x₂₀₂₄</code> đều bị bắn ướt, riêng người đứng cuối cùng <code>x₂₀₂₅</code> không bị bất kỳ ai nhắm bắn ⇒ giá trị nhỏ nhất là <b>1 học sinh</b>.</p>
      `;
    }
  }

  // 316-3: Mở rộng lời giải DFA từ 65 từ lên ~185 từ rõ ràng 3 bước + xóa rác nháp '010? '
  if (byId[316] && byId[316].exam3) {
    byId[316].exam3.solutionHtml = `
      <p><b>Bước 1 (Giải nghĩa hàm chuyển trạng thái <code>δ(Sᵣ, b) = S<sub>(2r + b) mod 3</sub></code>):</b> Khi máy Otomat đọc một xâu nhị phân từ trái sang phải, mỗi lần ghép thêm bit mới <code>b ∈ {0, 1}</code> vào bên phải số hiện tại <code>X</code> thì giá trị thập phân tăng thành <code>2X + b</code>. Do đó nếu số hiện tại chia 3 dư <code>r ∈ {0, 1, 2}</code> (ứng với trạng thái <code>S₀, S₁, S₂</code>), số dư mới là <code>(2r + b) mod 3</code>:</p>
      <ul>
        <li>Từ <b><code>S₀</code></b> (dư 0): gặp bit <code>0 → S₀</code> (<code>2·0+0=0</code>); gặp bit <code>1 → S₁</code> (<code>2·0+1=1</code>).</li>
        <li>Từ <b><code>S₁</code></b> (dư 1): gặp bit <code>0 → S₂</code> (<code>2·1+0=2</code>); gặp bit <code>1 → S₀</code> (<code>(2·1+1) mod 3 = 0</code>).</li>
        <li>Từ <b><code>S₂</code></b> (dư 2): gặp bit <code>0 → S₁</code> (<code>(2·2+0) mod 3 = 1</code>); gặp bit <code>1 → S₂</code> (<code>(2·2+1) mod 3 = 2</code>).</li>
      </ul>
      <p><b>Bước 2 (Lần vết tuần tự 7 bit của xâu <code>1101001</code> từ trái sang phải):</b> Xuất phát tại trạng thái khởi đầu <code>S₀</code>:</p>
      <div class="math-block">S₀ —(1)→ S₁ —(1)→ S₀ —(0)→ S₀ —(1)→ S₁ —(0)→ S₂ —(0)→ S₁ —(1)→ <b>S₀</b></div>
      <p><b>Bước 3 (Kiểm chứng thập phân &amp; Kết luận):</b> Đổi trực tiếp xâu ra hệ thập phân: <code>1101001₂ = 64 + 32 + 8 + 1 = 105 = 3 × 35</code> (chia hết cho 3, dư <code>0</code> ✓). Vậy máy dừng ở trạng thái <code>S₀</code>, chỉ số trạng thái cuối là <b>k = 0</b>.</p>
    `;
    byId[316].exam3.altMethodAndTrapHtml = `<div class="trap-title">⚠ Bẫy đọc ngược chiều bit (LSB trước thay vì MSB trước)!</div>Máy DFA chuẩn của ACSL luôn đọc xâu từ <b>trái sang phải</b> (bit trọng số lớn nhất đi vào trước để nhân đôi <code>2r + b</code>). Ví dụ với xâu ngắn <code>10₂ = 2</code> (chia 3 dư 2): đọc đúng từ trái sang phải <code>S₀ —(1)→ S₁ —(0)→ S₂</code> ra đúng <code>k = 2</code>; nếu đọc ngược từ phải sang trái thành <code>01₂ = 1</code> máy sẽ dừng ở <code>S₁</code> (<code>k = 1</code>) — sai ngay lập tức!`;
  }

  // Giải thích sơ cấp ngắn gọn cho Grundy/XOR ở 306-1, Euclid ở 315-1, đa thức ở 307-1
  if (byId[306] && byId[306].solutions[2]) {
    byId[306].solutions[2].bodyHtml = `<p><i>Giải nghĩa khái niệm Trò chơi Tổ hợp:</i> <b>Chỉ số Sprague–Grundy <code>G(n)</code></b> đánh số chu kỳ trạng thái từ <code>0</code> (trong đó <code>G(n) = 0</code> chính là vị trí Tử huyệt <code>L</code>; còn khi ghép nhiều đống sỏi độc lập thì dùng phép cộng nhị phân không nhớ <code>XOR ⊕</code>).</p>` + byId[306].solutions[2].bodyHtml;
  }
  if (byId[315] && byId[315].solutions[2]) {
    byId[315].solutions[2].bodyHtml += `<p><i>Vì sao phép tách phân số liên tục bảo toàn tính tối giản?</i> Vì theo tính chất Euclid: một số chia hết cả <code>p</code> và <code>k·p + q</code> thì cũng chia hết hiệu <code>(k·p + q) − k·p = q</code>, nên <code>ƯCLN(k·p + q, p) = ƯCLN(p, q) = 1</code> ở mọi tầng!</p>`;
  }

  // ==========================================================================
  // 4. CHỈNH SỬA SÂU TOÁN HỌC, LẬP LUẬN & SƯ PHẠM KHỐI LỚP 9 (401..416)
  // ==========================================================================

  // 405-1: Viết lại từ gốc thật trực quan, dễ hiểu 100% (giải thích rõ khái niệm mod, ≡, vì sao y² chia 3 không dư 2, vì sao 2ˣ chia 3 dư 2 khi x lẻ, và giải hệ ước 57 không bỏ tắt bước nào!)
  if (byId[405]) {
    byId[405].thinkingHtml = `
      <p><b>0. Giải nghĩa nhanh ký hiệu <code>mod</code> (dành cho người mới gặp lần đầu):</b><br/>
      • Chữ <b><code>mod</code></b> chỉ là cách viết gọn quốc tế của <b>"phép chia lấy số dư"</b> ở Tiểu học! Ví dụ: <code>14</code> chia <code>3</code> được thương <code>4</code> <b>dư <code>2</code></b>, ta viết gọn là <code>14 mod 3 = 2</code>.<br/>
      • Dấu 3 gạch <b><code>A ≡ B (mod 3)</code></b> đọc là <i>"A và B có cùng số dư khi chia cho 3"</i>; ký hiệu <b><code>∈ {0, 1}</code></b> đọc là <i>"chỉ nhận giá trị 0 hoặc 1"</i>.</p>
      <ol>
        <li><b>Tại sao chưa thể giải trực tiếp <code>2ˣ + 57 = y²</code>?</b> Nếu chuyển vế thành <code>y² − 2ˣ = 57</code>, vế trái có <code>y²</code> là bình phương nhưng <code>2ˣ</code> chưa chắc là bình phương (ví dụ <code>2¹ = 2, 2³ = 8</code> không phải bình phương; chỉ khi <b><code>x</code> là số chẵn</b> như <code>2² = 4 = 2², 2⁴ = 16 = 4², 2⁶ = 64 = 8²</code> thì <code>2ˣ</code> mới là số chính phương!).</li>
        <li><b>Làm sao chứng minh <code>x</code> bắt buộc là số chẵn?</b> Hãy nhìn con số <code>57 = 3 × 19</code> <b>chia hết cho 3</b>! Nếu đem cả hai vế chia cho <code>3</code> để so sánh số dư:<br/>
        • Mọi số bình phương <code>y²</code> khi chia cho <code>3</code> <b>chỉ có thể dư <code>0</code> hoặc dư <code>1</code></b> (thử <code>0²=0, 1²=1, 2²=4</code> chia 3 dư 1, <code>3²=9</code> dư 0, <code>4²=16</code> dư 1... không bao giờ dư <code>2</code>!).<br/>
        • Trong khi đó, <code>2¹ = 2</code> (chia 3 <b>dư 2</b>), <code>2³ = 8</code> (chia 3 <b>dư 2</b>), <code>2⁵ = 32</code> (chia 3 <b>dư 2</b>)... Mọi số mũ <code>x</code> lẻ đều làm vế trái chia 3 dư <code>2</code> → Không thể bằng vế phải <code>y²</code>!</li>
        <li><b>Mở khóa bài toán:</b> Khi đã ép được <code>x</code> là số chẵn (<code>x = 2k</code>), ta viết <code>2²ᵏ = (2ᵏ)²</code> rồi dùng hằng đẳng thức quen thuộc <b><code>A² − B² = (A − B)(A + B)</code></b> để tách <code>57</code> thành tích hai số nguyên!</li>
      </ol>
    `;
    byId[405].hints = [
      '<b>Hiểu đề &amp; chọn "kính lúp chia 3":</b> Chữ <code>mod 3</code> chỉ đơn giản là <b>xét số dư khi chia cho 3</b>! Nhận xét <code>57 = 3 × 19</code> chia hết cho 3 (dư 0), nên vế trái <code>2ˣ + 57</code> và <code>2ˣ</code> luôn có <b>cùng số dư</b> khi chia cho 3.',
      '<b>So sánh số dư hai vế khi chia cho 3:</b> Thử vài số mũ đầu: <code>2¹=2</code> (chia 3 dư 2), <code>2²=4</code> (dư 1), <code>2³=8</code> (dư 2), <code>2⁴=16</code> (dư 1) ⇒ hễ <code>x</code> lẻ thì vế trái chia 3 <b>dư 2</b>. Nhưng một số bình phương <code>y²</code> chia 3 chỉ bao giờ cũng <b>dư 0 hoặc dư 1</b> (không bao giờ dư 2!). Vậy <code>x</code> bắt buộc phải là <b>số chẵn</b>: đặt <code>x = 2k</code>!',
      '<b>Đưa về Hiệu hai bình phương:</b> Thay <code>x = 2k</code> thì <code>2²ᵏ = (2ᵏ)²</code>. Chuyển vế được <code>y² − (2ᵏ)² = 57 ⇔ (y − 2ᵏ)(y + 2ᵏ) = 57</code>. Vì <code>57</code> chỉ tách được thành <code>1 × 57</code> hoặc <code>3 × 19</code>, bạn hãy thử từng cặp để tìm <code>2ᵏ</code> và <code>y</code>!'
    ];
    byId[405].hintHtml = '<b>Gợi ý Socratic:</b> Chia hai vế cho <code>3</code> để xét số dư: <code>57</code> chia hết cho 3, còn <code>y²</code> chia 3 chỉ dư <code>0</code> hoặc <code>1</code> (không bao giờ dư 2), trong khi <code>2ˣ</code> với <code>x</code> lẻ luôn chia 3 dư <code>2</code> ⇒ ép <code>x = 2k</code> là số chẵn rồi dùng <code>(y − 2ᵏ)(y + 2ᵏ) = 57</code>!';
    byId[405].solutions = [
      {
        tab: 'Cách 1: Xét số dư chia 3 (mod 3) ★',
        title: 'Giải thích từ gốc không bỏ bước: Dùng số dư khi chia cho 3 ép x chẵn rồi tách nhân tử',
        bodyHtml: `
          <p><b>Bước 1 (Chứng minh mọi bình phương <code>y²</code> chia cho 3 không bao giờ dư 2):</b> Khi chia một số nguyên <code>y</code> bất kỳ cho <code>3</code>, chỉ có 3 khả năng về số dư:</p>
          <ul>
            <li>Nếu <code>y</code> chia hết cho 3 (<code>y = 3m</code>) thì <code>y² = 9m² = 3 × (3m²)</code> → chia 3 <b>dư <code>0</code></b>.</li>
            <li>Nếu <code>y</code> chia 3 dư 1 (<code>y = 3m + 1</code>) thì <code>y² = 9m² + 6m + 1 = 3(3m² + 2m) + 1</code> → chia 3 <b>dư <code>1</code></b>.</li>
            <li>Nếu <code>y</code> chia 3 dư 2 (<code>y = 3m + 2</code>) thì <code>y² = 9m² + 12m + 4 = 3(3m² + 4m + 1) + 1</code> → chia 3 cũng <b>dư <code>1</code></b>!</li>
          </ul>
          <p><i>Kết luận nhỏ:</i> Vế phải <code>y²</code> khi chia cho 3 chỉ có thể dư <b><code>0</code> hoặc <code>1</code></b> (viết theo ký hiệu đồng dư là <code>y² mod 3 ∈ {0, 1}</code>).</p>
          <p><b>Bước 2 (Xét số dư của vế trái <code>2ˣ + 57</code> khi chia cho 3 để ép <code>x</code> là số chẵn):</b> Vì <code>57 = 3 × 19</code> chia hết cho 3, nên cộng thêm <code>57</code> không làm đổi số dư khi chia cho 3 (vế trái có cùng số dư với <code>2ˣ</code>). Mặt khác, quy luật số dư của <code>2ˣ</code> khi chia cho 3 lặp lại chu kỳ chẵn – lẻ rất rõ: <code>2⁰ = 1</code> (dư 1), <code>2¹ = 2</code> (dư 2), <code>2² = 4</code> (dư 1), <code>2³ = 8</code> (dư 2), <code>2⁴ = 16</code> (dư 1)...<br/>
          Tổng quát: nếu <code>x</code> là <b>số lẻ</b> (<code>x = 2k + 1</code>) thì <span class="m-inline">2<sup>2k+1</sup> = 2 × 4ᵏ = 2 × (3 + 1)ᵏ</span> luôn chia 3 <b>dư <code>2</code></b>, mâu thuẫn với Bước 1! Vậy <b><code>x</code> bắt buộc phải là số tự nhiên chẵn</b>, đặt <code>x = 2k</code> (với <code>k ∈ {0, 1, 2, ...}</code>).</p>
          <p><b>Bước 3 (Đưa về hằng đẳng thức Hiệu hai bình phương <code>A² − B² = (A − B)(A + B)</code>):</b> Thay <code>x = 2k</code> vào đề bài, chú ý lũy thừa <span class="m-inline">2<sup>2k</sup> = (2ᵏ)²</span> chính là bình phương của <span class="m-inline">2ᵏ</span>:</p>
          <div class="math-block">(2ᵏ)² + 57 = y² &nbsp;⇔&nbsp; y² − (2ᵏ)² = 57 &nbsp;⇔&nbsp; (y − 2ᵏ)(y + 2ᵏ) = 57</div>
          <p><b>Bước 4 (Giải từng cặp ước nguyên dương của <code>57</code>):</b> Vì <code>y ≥ 0</code> và <code>2ᵏ ≥ 1</code> nên thừa số thứ hai <code>(y + 2ᵏ) &gt; 0</code> và lớn hơn thừa số thứ nhất <code>(y − 2ᵏ)</code>; tích bằng <code>57 &gt; 0</code> nên cả hai đều nguyên dương. Số <code>57 = 3 × 19</code> chỉ có đúng <b>2 cách</b> tách thành <code>(Số nhỏ) × (Số lớn)</code> là <code>1 × 57</code> và <code>3 × 19</code>:</p>
          <ul>
            <li><b>Trường hợp 1:</b> <code>y − 2ᵏ = 1</code> và <code>y + 2ᵏ = 57</code>.<br/>
            Lấy phương trình sau trừ phương trình trước để khử <code>y</code>: <code>(y + 2ᵏ) − (y − 2ᵏ) = 57 − 1 ⇒ 2 × 2ᵏ = 56 ⇒ 2ᵏ = 28</code>. Vì các lũy thừa của 2 là <code>1, 2, 4, 8, 16, 32...</code> nên không có số nguyên <code>k</code> nào thỏa <code>2ᵏ = 28</code> → <b>Loại</b>.</li>
            <li><b>Trường hợp 2:</b> <code>y − 2ᵏ = 3</code> và <code>y + 2ᵏ = 19</code>.<br/>
            Lấy phương trình sau trừ phương trình trước: <code>(y + 2ᵏ) − (y − 2ᵏ) = 19 − 3 ⇒ 2 × 2ᵏ = 16 ⇒ 2ᵏ = 8</code>. Vì <code>2³ = 8</code> nên tìm được <b><code>k = 3</code></b> ⇒ số mũ <b><code>x = 2k = 2 × 3 = 6</code></b>, và <b><code>y = 3 + 2³ = 3 + 8 = 11</code></b>!</li>
          </ul>
          <p><b>Bước 5 (Thử lại vào đề gốc &amp; chốt đáp số):</b> Kiểm tra <code>2⁶ + 57 = 64 + 57 = 121 = 11²</code> (đúng tuyệt đối!). Vậy cặp nghiệm nguyên không âm duy nhất là <code>(x, y) = (6, 11)</code> ⇒ Tổng <b><code>x + y = 6 + 11 = 17</code></b>.</p>
        `
      },
      {
        tab: 'Cách 2: Kẹp giữa 2 bình phương liên tiếp',
        title: 'Góc nhìn trực quan độ lớn: Khi k ≥ 5 thì (2ᵏ)² + 57 nằm lọt giữa hai bình phương sát nhau!',
        bodyHtml: `
          <p><b>Bước 1 (Ép số mũ chẵn <code>x = 2k</code>):</b> Giống Bước 1–2 của Cách 1, xét số dư khi chia cho <code>3</code> cho thấy nếu <code>x</code> lẻ thì <code>2ˣ + 57</code> chia 3 dư <code>2</code> (không thể bằng số chính phương <code>y²</code> vốn chỉ chia 3 dư <code>0</code> hoặc <code>1</code>). Do đó <code>x = 2k</code> là số chẵn và <span class="m-inline">y² = (2ᵏ)² + 57</span>.</p>
          <p><b>Bước 2 (Kẹp giữa hai số chính phương liên tiếp khi <code>k ≥ 5</code>):</b> Xét bình phương nguyên ngay liền sau <span class="m-inline">(2ᵏ)²</span> là <span class="m-inline">(2ᵏ + 1)² = (2ᵏ)² + 2·2ᵏ + 1</span>. Khoảng cách giữa hai số chính phương liên tiếp này là <span class="m-inline">2·2ᵏ + 1</span>. Khi <code>k ≥ 5</code> (tức <span class="m-inline">2ᵏ ≥ 32</span>), khoảng cách đó là <span class="m-inline">2 × 32 + 1 = 65 &gt; 57</span>! Khi đó:</p>
          <div class="math-block">(2ᵏ)² &lt; (2ᵏ)² + 57 &lt; (2ᵏ)² + 2·2ᵏ + 1 = (2ᵏ + 1)² &nbsp;&nbsp;(với mọi k ≥ 5)</div>
          <p>Vì giữa hai số chính phương liên tiếp <span class="m-inline">A²</span> và <span class="m-inline">(A + 1)²</span> không thể chứa bất kỳ số chính phương nào khác, nên mọi <code>k ≥ 5</code> đều <b>vô nghiệm</b>!</p>
          <p><b>Bước 3 (Thử trực tiếp 5 giá trị nhỏ <code>k ∈ {0, 1, 2, 3, 4}</code>):</b><br/>
          • <code>k = 0 (x = 0): 1 + 57 = 58</code> (không chính phương);<br/>
          • <code>k = 1 (x = 2): 4 + 57 = 61</code> (không chính phương);<br/>
          • <code>k = 2 (x = 4): 16 + 57 = 73</code> (không chính phương);<br/>
          • <b><code>k = 3 (x = 6): 64 + 57 = 121 = 11²</code> ✓</b> (nhận <code>x = 6, y = 11</code>);<br/>
          • <code>k = 4 (x = 8): 256 + 57 = 313</code> (không chính phương, vì <code>17² = 289 &lt; 313 &lt; 324 = 18²</code>).<br/>
          Vậy phương trình có nghiệm duy nhất <code>(x, y) = (6, 11)</code> ⇒ Tổng <b><code>x + y = 17</code></b>.</p>
        `
      },
      {
        tab: 'Cách 3: Phối hợp số dư chia 3 & chia 8',
        title: 'Mở rộng phương pháp cho mọi bài dạng 2ˣ + C = y² trong đề thi HSG & Chuyên Toán',
        bodyHtml: `
          <p><b>Bước 1 (Thử riêng 3 số mũ nhỏ <code>x ∈ {0, 1, 2}</code>):</b> Thay trực tiếp được <code>y² ∈ {58, 59, 61}</code> đều không phải số chính phương ⇒ suy ra <code>x ≥ 3</code>.</p>
          <p><b>Bước 2 (Xét số dư khi chia cho 8 với <code>x ≥ 3</code>):</b> Khi <code>x ≥ 3</code> thì <span class="m-inline">2ˣ = 8 × 2<sup>x−3</sup></span> chia hết cho <code>8</code>, còn <code>57 = 8 × 7 + 1</code> chia 8 dư <code>1</code>. Vậy <code>y² = 2ˣ + 57</code> chia 8 dư <code>1</code>, khẳng định <code>y</code> bắt buộc là <b>số lẻ</b>.</p>
          <p><b>Bước 3 (Kết hợp chia 3 để khóa mũ chẵn &amp; giải ước):</b> Chia hai vế cho <code>3</code> ép <code>x = 2k</code> chẵn (như Cách 1), đưa về:</p>
          <div class="math-block">(y − 2ᵏ)(y + 2ᵏ) = 57 = 1 × 57 = 3 × 19 &nbsp;⇒&nbsp; 2ᵏ = 8, &nbsp;y = 11 &nbsp;⇒&nbsp; x + y = 6 + 11 = <b>17</b></div>
          <p><i>Mẹo mở rộng:</i> Kỹ thuật xét số dư khi chia cho <code>3, 4, 8</code> giúp giải trọn vẹn cả những bài mà hằng số <code>C</code> không chia hết cho 3 (ví dụ <span class="m-inline">2ˣ + 17 = y²</span> hay <span class="m-inline">3ˣ + 55 = y²</span>).</p>
        `
      }
    ];
  }

  // 407-2: SỬA TRIỆT ĐỂ LỖI HÌNH HỌC "(S) đi qua tâm O, r = SO = SA" (thực tế OS = 10, SM = 10, AM = 15 ⇒ r = √325 ≠ 10!)
  if (byId[407]) {
    if (byId[407].solutions[1]) {
      byId[407].solutions[1].bodyHtml += `<p><i>Lưu ý sư phạm quan trọng:</i> Kỹ thuật cho bán kính trong <code>r → 0</code> là mẹo kiểm chứng đáp số trong 3 giây khi làm bài trắc nghiệm (như AMC 10/AIME) một khi đã biết đáp số không phụ thuộc <code>r</code>; còn khi trình bày bài thi tự luận vào Lớp 10 Chuyên, học sinh bắt buộc phải viết phép chứng minh Pythagoras tổng quát ở Cách 1!</p>`;
    }
    if (byId[407].exam2) {
      byId[407].exam2.solutionHtml = `
        <p><b>Bước 1 (Tính khoảng cách từ tâm <code>O</code> tới dây cung chung <code>AB</code>):</b> Đường tròn lớn <code>(O)</code> có diện tích <code>625π cm²</code> nên bán kính là <code>OA = R = 25 cm</code>. Gọi <code>M</code> là trung điểm của dây cung chung <code>AB = 30 cm</code> ⇒ <code>AM = 15 cm</code> và <code>OM ⊥ AB</code> tại <code>M</code>. Áp dụng định lý Pythagoras trong <code>△OMA</code> vuông tại <code>M</code>:</p>
        <div class="math-block">OM = √(OA² − AM²) = √(25² − 15²) = √(625 − 225) = √400 = 20 cm</div>
        <p><b>Bước 2 (Xác định đoạn <code>SM</code> trên đường nối tâm vuông góc dây chung):</b> Theo đề bài, tâm <code>S</code> của đường tròn thứ hai nằm trên đoạn thẳng <code>OM</code> và cách <code>O</code> một khoảng <code>OS = 10 cm</code>, suy ra <code>S</code> nằm giữa <code>O</code> và <code>M</code> với khoảng cách tới chân đường vuông góc <code>M</code> là <code>SM = OM − OS = 20 − 10 = 10 cm</code> (tức <code>S</code> chính là trung điểm của đoạn <code>OM</code>!). Vì <code>(S)</code> đi qua hai đầu dây chung <code>A, B</code> nên bán kính của <code>(S)</code> là <code>r = SA</code>.</p>
        <p><b>Bước 3 (Tính diện tích hình tròn <code>(S)</code> bằng Pythagoras trong <code>△SMA</code> vuông tại <code>M</code>):</b></p>
        <div class="math-block">r² = SA² = SM² + AM² = 10² + 15² = 100 + 225 = 325 &nbsp;⇒&nbsp; S<sub>(S)</sub> = πr² = <b>325π cm²</b></div>
      `;
      byId[407].exam2.secondWayHtml = `
        <p><b>Cách 2 (Dùng Công thức Đường trung tuyến trong <code>△OAM</code>):</b> Từ Bước 1 ta có tam giác vuông <code>△OAM</code> với ba cạnh <code>OA = 25 cm, AM = 15 cm, OM = 20 cm</code>. Vì tâm <code>S</code> nằm trên đoạn <code>OM</code> và <code>OS = 10 cm = OM / 2</code>, nên <code>S</code> chính là <b>trung điểm của cạnh <code>OM</code></b>! Khi đó bán kính <code>SA = r</code> là đường trung tuyến ứng với cạnh góc vuông <code>OM</code> của <code>△OAM</code>. Theo công thức đường trung tuyến (hoặc Pythagoras trực tiếp với nửa cạnh <code>SM = OM/2 = 10</code>): <span class="m-inline">r² = SA² = ${frac('2·OA² + 2·AM² − OM²', '4')} = ${frac('2(625) + 2(225) − 400', '4')} = ${frac('1300', '4')} = 325</span> ⇒ Diện tích đường tròn <code>(S)</code> bằng <b>325π cm²</b> (hệ số <code>k = 325</code>)!</p>
      `;
    }
    if (byId[407].exam4) {
      byId[407].exam4.solutionHtml += `<p><b>Bước 3 (Liên hệ đẳng thức Archimedes với đoạn dây vuông góc <code>CD</code>):</b> Dựng dây <code>CD ⊥ AB</code> tại điểm tiếp xúc trong (cắt nửa đường tròn lớn tại <code>D</code>): theo hệ thức lượng trong tam giác vuông chắn nửa đường tròn, bình phương đường cao <code>h² = r₁ · (2r₂)...</code> cụ thể với hai đường kính nhỏ <code>2r₁, 2r₂</code> thì <code>h² = (2r₁)(2r₂) = 4r₁r₂</code> ⇒ diện tích hình lưỡi liềm Arbelos <code>π·r₁·r₂ = π·h²/4</code> đúng bằng diện tích hình tròn có đường kính là đoạn vuông góc đó!</p>`;
    }
  }

  // 411-1 & 411-2: Sửa khoảng thời gian C[10,13), A[8,14) trong 411-1.solutions[0] + giải thích đẳng thức Kraft ở 411-2
  if (byId[411]) {
    byId[411].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Sắp xếp toàn bộ 8 nhóm theo giờ KẾT THÚC tăng dần — Earliest Finish Time):</b> Đúng theo dữ kiện đề bài, thứ tự các ca đăng ký xếp theo mốc kết thúc là:</p>
      <div class="math-block">B[9, 11) → C[10, 13) → D[11, 13) → A[8, 14) → F[13, 15) → E[12, 16) → G[15, 17) → H[16, 18)</div>
      <p><b>Bước 2 (Quét tham lam chọn lần lượt ca kết thúc sớm nhất không xung đột):</b></p>
      <ul>
        <li>Chọn <b><code>B[9, 11)</code></b> (kết thúc lúc <code>11h</code>); loại <code>C[10, 13)</code> vì bắt đầu lúc <code>10h &lt; 11h</code>.</li>
        <li>Chọn <b><code>D[11, 13)</code></b> (bắt đầu đúng <code>11h ≥ 11h</code>, kết thúc <code>13h</code>); loại <code>A[8, 14)</code> vì <code>8h &lt; 13h</code>.</li>
        <li>Chọn <b><code>F[13, 15)</code></b> (bắt đầu đúng <code>13h ≥ 13h</code>, kết thúc <code>15h</code>); loại <code>E[12, 16)</code> vì <code>12h &lt; 15h</code>.</li>
        <li>Chọn <b><code>G[15, 17)</code></b> (hoặc <code>H[16, 18)</code>; nếu chọn <code>G</code> kết thúc <code>17h</code> thì loại <code>H[16, 18)</code> vì <code>16h &lt; 17h</code>).</li>
      </ul>
      <p><b>Bước 3 (Chứng minh không thể chọn ≥ 5 nhóm):</b> Bất kỳ lịch hợp lệ nào cũng chỉ chứa tối đa 1 nhóm đi qua mốc <code>10.5h</code>, 1 nhóm qua <code>12.5h</code>, 1 nhóm qua <code>14.5h</code> và 1 nhóm qua <code>16.5h</code> ⇒ số nhóm tối đa là <b>4 nhóm</b>!</p>
    `;
    if (byId[411].exam2) {
      byId[411].exam2.secondWayHtml = byId[411].exam2.secondWayHtml.replace(
        /đẳng thức Kraft[^)]*\)?/,
        'đẳng thức Kraft ∑ 1/2<sup>dᵢ</sup> = 1 (vì mỗi lần tách nhánh nhị phân chia đôi trọng số 1/2 nên tổng tỉ phần các lá luôn bằng 1)'
      );
    }
  }

  // 408-2: Xóa tham chiếu ma "9 - 4 = 5" và "bất đẳng thức đếm cặp ở Cách 1"
  if (byId[408] && byId[408].exam2) {
    byId[408].exam2.secondWayHtml = `
      <p><b>Cách 2 (Phân tích điều kiện chẵn lẻ đồ thị &amp; Dựng cấu hình tường minh đạt đúng <code>70</code> học sinh):</b><br/>
      • Quan hệ quen biết là đồ thị đơn vô hướng (quen hai chiều, không tự quen mình). Từ phương trình số cạnh nối giữa hai trường <span class="m-inline">4a = 3b</span> (với <code>ƯCLN(4, 3) = 1</code>) suy ra <span class="m-inline">a = 3k,\\; b = 4k</span> (<code>k ∈ ℕ*</code>).<br/>
      • Theo giả thiết (i), trong nội bộ Trường A mỗi học sinh quen đúng <code>5</code> bạn cùng trường (bậc lẻ bằng <code>5</code>), nên theo Bổ đề Bắt tay tổng bậc nội bộ <span class="m-inline">5a = 15k</span> bắt buộc phải là <b>số chẵn</b> ⇒ <code>k</code> chẵn (<span class="m-inline">k = 2m</span>), kéo theo tổng số học sinh hai trường <span class="m-inline">a + b = 7k = 14m</span> phải là bội của <code>14</code>! Kết hợp điều kiện <span class="m-inline">a + b ≤ 80 ⇔ 14m ≤ 80 ⇒ m ≤ 5</span> (tức <code>k ≤ 10</code>, tổng tối đa <code>70</code>).<br/>
      • <b>Xây dựng đồ thị tường minh đạt dấu "=" tại <code>m = 5</code> (<code>a = 30, b = 40</code>):</b> Chia thành <code>5</code> cụm rời nhau giống hệt nhau, mỗi cụm gồm <code>6</code> bạn Trường A và <code>8</code> bạn Trường B. Trong mỗi cụm: cho <code>6</code> bạn A đôi một quen hết nhau (đồ thị đầy đủ <span class="m-inline">K₆</span> ⇒ mỗi bạn A quen đúng <code>5</code> bạn trường A); tiếp theo chia 6 bạn A thành hai nhóm 3 người (<span class="m-inline">A₁, A₂</span>) và 8 bạn B thành hai nhóm 4 người (<span class="m-inline">B₁, B₂</span>), nối mỗi bạn <span class="m-inline">A₁</span> với cả 4 bạn <span class="m-inline">B₁</span> và mỗi bạn <span class="m-inline">A₂</span> với cả 4 bạn <span class="m-inline">B₂</code>! Khi đó mọi bạn A quen đúng <code>5</code> bạn A và <code>4</code> bạn B; mọi bạn B quen đúng <code>0</code> bạn B và <code>3</code> bạn A ⇒ Khớp 100% mọi điều kiện đề bài, chốt giá trị lớn nhất là <b>70 học sinh</b>!</p>
    `.replace('B₂</code>', 'B₂</span>');
  }

  // 413-1 (Cách 3): Khép kín trọn vẹn đánh giá Cauchy 15/4 (x+y)² < 14(x+y) ⇒ x + y ≤ 3 rồi mới nêu đòn chốt Δ_y
  if (byId[413] && byId[413].solutions[2]) {
    byId[413].solutions[2].bodyHtml = `
      <p><b>Bước 1 (Khép kín đánh giá bất đẳng thức co hẹp trực tiếp <code>x + y</code>):</b> Với các số nguyên dương <span class="m-inline">x, y ≥ 1</span>, ta luôn có hằng đẳng thức <span class="m-inline">x² + xy + y² = ${frac('3', '4')}(x + y)² + ${frac('1', '4')}(x − y)² ≥ ${frac('3', '4')}(x + y)²</span>. Mặt khác vế phải thỏa <span class="m-inline">7(x + 2y) = 14(x + y) − 7x &lt; 14(x + y)</span> (do <code>x ≥ 1</code>). Ghép hai vế của <span class="m-inline">5(x² + xy + y²) = 7(x + 2y)</span>:</p>
      <div class="math-block">${frac('15', '4')}(x + y)² ≤ 5(x² + xy + y²) &lt; 14(x + y) &nbsp;⇒&nbsp; x + y &lt; ${frac('56', '15')} = 3.73...</div>
      <p>Vì <span class="m-inline">x, y ∈ ℕ*</span> nên <span class="m-inline">2 ≤ x + y ≤ 3</span>! Chỉ cần thử 3 cặp <code>(1, 1), (1, 2), (2, 1)</code> thấy ngay duy nhất cặp <code>(x, y) = (1, 2)</code> thỏa mãn (<code>5 × 7 = 7 × 5 = 35</code>) ⇒ <span class="m-inline">x + y = <b>3</b></span>!</p>
      <p><b>Bước 2 (Đòn chốt đối ngẫu cực nhanh bằng Biệt thức <span class="m-inline">Δ<sub>y</sub></span>):</b> Nếu viết lại thành phương trình bậc hai theo ẩn <code>y</code> là <span class="m-inline">5y² + (5x − 14)y + (5x² − 7x) = 0</span>, các hạng tử bậc nhất tự triệt tiêu sạch trong biệt thức: <span class="m-inline">Δ<sub>y</sub> = (5x − 14)² − 20(5x² − 7x) = −75x² + 196 ≥ 0 ⇒ x² ≤ 196/75 &lt; 3 ⇒ x = 1</span> ngay trong 1 dòng, thay vào cho <code>y = 2 ⇒ x + y = 3</code>!</p>
    `;
  }

  // 410-4: Bổ sung Bước 3 kiểm chứng điều kiện đủ tồn tại hàm f(x) = 24/x − x
  if (byId[410] && byId[410].exam4) {
    byId[410].exam4.solutionHtml += `
      <p><b>Bước 3 (Kiểm chứng điều kiện đủ — Chỉ ra hàm số thỏa mãn đồng nhất thức):</b> Phép thế các giá trị cụ thể ở trên là điều kiện cần để suy ra <code>f(3) = 5</code>. Để bài tự luận chặt chẽ 100%, ta kiểm tra hàm <span class="m-inline">f(x) = ${frac('24', 'x')} − x</span> (xác định với mọi <code>x ≠ 0</code>): thay vào vế trái ta được đồng nhất thức đúng với mọi <code>x ≠ 0</code>, và tại <code>x = 3</code> hàm cho chính xác <span class="m-inline">f(3) = 24/3 − 3 = <b>5</b></span>!</p>
    `;
  }

  // 409-1 (Cách 3 & hints[0]), 401-1 (Cách 1 ★), 412-1 (Cách 3 & mindsetHtml), 414-1 (Cách 3), 412-4, 415-4, 416-3..4
  if (byId[409]) {
    if (Array.isArray(byId[409].hints) && byId[409].hints[0]) {
      byId[409].hints[0] = 'Vì <code>n ≤ 2025</code> nên số 4 chữ số có tổng chữ số tối đa tại <code>1999</code> là <code>S(n) ≤ 1 + 9 + 9 + 9 = 28</code>; và với mọi <code>m = S(n) ≤ 28</code> thì <code>S(m)</code> lớn nhất tại <code>m = 19</code> (hoặc <code>28</code>) bằng <code>10</code>. Vậy <code>n ≥ 2025 − 28 − 10 = 1987</code>!';
      byId[409].hintHtml = '<b>Gợi ý Socratic:</b> ' + byId[409].hints[0];
    }
    byId[409].solutions[2] = {
      tab: 'Cách 3: Tách cấu tạo 19ab & 20cd',
      title: 'Giải đại số trực tiếp trên hai đầu thế kỷ 19ab và 20cd không cần lập bảng thử 12 số',
      bodyHtml: `
        <p><b>Bước 1 (Trường hợp 1 — Số dạng <code>n = 2000 + 10c + d</code> với <code>0 ≤ 10c + d ≤ 25</code>):</b> Khi đó <code>c ∈ {0, 1, 2}</code> và tổng chữ số <code>S(n) = 2 + c + d ≤ 2 + 1 + 9 = 12</code>:</p>
        <ul>
          <li>Nếu <code>S(n) ≤ 9</code> thì <code>S(S(n)) = S(n) = 2 + c + d</code> ⇒ phương trình thành <code>(2000 + 10c + d) + 2(2 + c + d) = 2025 ⇔ 12c + 3d = 21 ⇔ 4c + d = 7</code> ⇒ cho hai cặp <code>(c, d) ∈ {(0, 7), (1, 3)}</code> tức <b><code>2007</code></b> và <b><code>2013</code></b> (đều thỏa <code>S(n) ≤ 9</code> ✓).</li>
          <li>Nếu <code>10 ≤ S(n) ≤ 12</code> thì <code>S(S(n)) = S(n) − 9</code> ⇒ <code>12c + 3d = 30 ⇔ 4c + d = 10</code> ⇒ chỉ có <code>(2, 2)</code> nhưng <code>S(2022) = 6 &lt; 10</code> (loại).</li>
        </ul>
        <p><b>Bước 2 (Trường hợp 2 — Số dạng <code>n = 1900 + 10a + b</code> với <code>a ∈ {8, 9}</code>):</b> Lúc này <code>S(n) = 10 + a + b ∈ [18, 28]</code>:</p>
        <ul>
          <li>Nếu <code>18 ≤ S(n) ≤ 19</code> thì <code>S(S(n)) = S(n) − 9</code> ⇒ <code>1911 + 12a + 3b = 2025 ⇔ 4a + b = 38</code> ⇒ <code>a = 8 ⇒ b = 6</code> (<code>S(1986) = 24 &gt; 19</code>, loại); <code>a = 9 ⇒ b = 2</code> (<code>S(1992) = 21 &gt; 19</code>, loại).</li>
          <li>Nếu <code>20 ≤ S(n) ≤ 28</code> thì <code>S(S(n)) = S(n) − 18</code> ⇒ <code>1902 + 12a + 3b = 2025 ⇔ 4a + b = 41</code> ⇒ cho hai cặp <code>(8, 9)</code> và <code>(9, 5)</code> tức <b><code>1989</code></b> (<code>S = 27</code> ✓) và <b><code>1995</code></b> (<code>S = 24</code> ✓)!</li>
        </ul>
        <p><b>Bước 3 (Kết luận &amp; Hệ quả đồng dư mod 3):</b> Phương trình có đúng <b>4 nghiệm</b> (<code>1989, 1995, 2007, 2013</code>); đặc biệt nếu vế phải không chia hết cho 3 (như <code>2024</code> hay <code>2026</code>) thì do <code>n + S(n) + S(S(n)) ≡ 3n ≡ 0 (mod 3)</code> ta kết luận vô nghiệm ngay trong 2 dòng!</p>
      `
    };
  }

  if (byId[401]) {
    byId[401].solutions[0].bodyHtml = `
      <p><b>Bước 1 (Kiểm tra điều kiện tồn tại nghiệm thực &amp; Áp dụng Định lý Viète):</b> Phương trình bậc hai <span class="m-inline">x² − 4x + 1 = 0</span> có biệt thức <span class="m-inline">Δ = (−4)² − 4(1)(1) = 12 &gt; 0</span> nên có hai nghiệm thực phân biệt <span class="m-inline">x₁, x₂</span>. Theo hệ thức Viète, ta có tổng và tích hai nghiệm là <span class="m-inline">S = x₁ + x₂ = 4</span> và <span class="m-inline">P = x₁x₂ = 1</span>.</p>
      <p><b>Bước 2 (Tính tổng bình phương <span class="m-inline">S₂ = x₁² + x₂²</span>):</b> Thêm bớt <span class="m-inline">2x₁x₂</span> để đưa về tổng và tích:</p>
      <div class="math-block">S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 4² − 2(1) = 14</div>
      <p><b>Bước 3 (Nâng tiếp lên tổng bậc bốn <span class="m-inline">S₄ = x₁⁴ + x₂⁴</span>):</b> Bình phương hai vế của <span class="m-inline">S₂</span> và trừ đi phần tích chéo <span class="m-inline">2x₁²x₂² = 2(x₁x₂)²</span>:</p>
      <div class="math-block">S₄ = (x₁² + x₂²)² − 2(x₁x₂)² = 14² − 2 · 1² = 196 − 2 = <b>194</b></div>
    `;
  }

  if (byId[412]) {
    byId[412].mindsetHtml = (byId[412].mindsetHtml || '').replace('Chuyên đề cuối cùng này', 'Chuyên đề đại số nâng cao này');
    byId[412].solutions[2].bodyHtml = `
      <p><b>Bước 1 (Động cơ phép đổi biến trung điểm <code>u = x − 3</code> thuần Đại số Lớp 9):</b> Vì các cơ số ở tử <code>(10, 22, ..., 58)</code> và ở mẫu <code>(4, 16, ..., 52)</code> lệch nhau các bước nhảy <code>6 = 2 × 3</code>, ta xét tích hai hàm bậc hai dịch chuyển <code>±3</code> quanh biến trung gian: <span class="m-inline">[(x − 3)² + 9] · [(x + 3)² + 9] = (x² − 6x + 18)(x² + 6x + 18) = (x² + 18)² − (6x)² = x⁴ + 36x² + 324 − 36x² = x⁴ + 324</span>! Điều này giải thích trọn vẹn vì sao hằng số đi kèm bước nhảy <code>6</code> bắt buộc phải là <span class="m-inline">4 × 3⁴ = 324</span>.</p>
      <p><b>Bước 2 (Góc nhìn mở rộng lên Số phức bậc THPT):</b> Nếu biết đơn vị số ảo <span class="m-inline">i</span> (định nghĩa bởi <span class="m-inline">i² = −1</span> và bình phương mô-đun <span class="m-inline">|a + bi|² = a² + b²</span>), ta cũng thấy ngay <span class="m-inline">x⁴ + 324 = |x² + 18i|² = |x² − (3 − 3i)²|² = |(x − 3 + 3i)(x + 3 − 3i)|² = [(x − 3)² + 9][(x + 3)² + 9]</span>, rút gọn dây chuyền ra <b>373</b>!</p>
    `;
    if (byId[412].exam4) {
      byId[412].exam4.secondWayHtml = byId[412].exam4.secondWayHtml.replace(
        /∫/,
        '(góc nhìn mở rộng Giải tích THPT — ký hiệu tích phân ∫ biểu diễn diện tích dưới đường cong y = 1/√x): ∫'
      );
    }
  }

  if (byId[414] && byId[414].solutions[2]) {
    byId[414].solutions[2].bodyHtml = `
      <p><b>Bước 1 (Thiết lập hệ đếm vị trí trọng số Fibonacci 10 bit):</b> Xét 10 trọng số Fibonacci từ lớn xuống nhỏ: <span class="m-inline">(F₁₀, F₉, F₈, F₇, F₆, F₅, F₄, F₃, F₂, F₁) = (89, 55, 34, 21, 13, 8, 5, 3, 2, 1)</span>.</p>
      <p><b>Bước 2 (Mã hóa tham lam từ trái sang phải tạo từ mã cấm <code>"11"</code>):</b> Bật bit <code>1</code> tại các trọng số được chọn (<code>89, 8, 3</code>) và bit <code>0</code> tại các vị trí còn lại, số <code>100</code> được mã hóa duy nhất thành xâu 10 bit <code>1000010100<sub>Fib</sub></code> (hoàn toàn không có hai bit <code>1</code> nào đứng sát nhau, và không dùng vị trí <code>F₁ = 1</code>!):</p>
      <div class="math-block">100 = 1·F₁₀ + 1·F₅ + 1·F₃ &nbsp;⇒&nbsp; Các chỉ số bật bit 1 là {10, 5, 3} &nbsp;⇒&nbsp; Tổng = <b>18</b></div>
      <p><b>Bước 3 (Ứng dụng truyền tin tự phân tách):</b> Trong chuẩn nén dữ liệu <i>Fibonacci Coding</i>, người ta viết các bit theo chiều tăng dần rồi gắn thêm đúng một bit <code>1</code> chốt đuôi (thành <code>0010100001<b>1</b></code>) để cặp <code>11</code> duy nhất đóng vai trò dấu phẩy ngăn cách tự động giữa các số!</p>
    `;
  }

  if (byId[415] && byId[415].exam4) {
    byId[415].exam4.finalAnswerHtml = byId[415].exam4.finalAnswerHtml.replace(
      'hàng điểm điều hòa',
      'hàng điểm điều hòa — tức cặp phân giác trong và ngoài chia đoạn CD theo cùng tỉ số IC/ID = MC/MD'
    );
  }
  if (byId[416]) {
    if (byId[416].exam3) {
      byId[416].exam3.secondWayHtml = byId[416].exam3.secondWayHtml.replace(
        'Phép <code>XOR</code> đồng loạt',
        'Phép <code>XOR</code> đồng loạt (cộng nhị phân từng cột không nhớ theo mod 2: hai bit giống nhau ra 0, khác nhau ra 1)'
      );
    }
    if (byId[416].exam4) {
      byId[416].exam4.secondWayHtml += `<p><i>Diễn giải trực quan chiều không gian <code>(4−1)(4−1) = 9</code>:</i> Nếu chọn tự do trạng thái lỗi/không lỗi cho <code>3 × 3 = 9</code> ô ở góc trên-trái, thì trạng thái của 7 ô ở hàng cuối và cột cuối bị ép buộc duy nhất để giữ mọi hàng và mọi cột đều có chẵn lỗi (sinh ra tất cả <code>2⁹ − 1 = 511</code> mẫu lỗi khác rỗng lọt qua bộ kiểm tra!).</p>`;
    }
  }

  // ==========================================================================
  // 5. BỔ SUNG KHỐI CÔNG THỨC TRUNG TÂM <div class="math-block"> CHO TOÀN BỘ
  //    CÁC ĐỀ CÒN THIẾU TRÊN CẢ 4 KHỐI (ĐẢM BẢO 256 / 256 ĐỀ ĐẠT 100%!)
  // ==========================================================================
  const MATH_BLOCKS_BY_EXAM = {
    // --- LỚP 6 ---
    '101-1': `d = ${frac('n', 'd')} &nbsp;⇔&nbsp; n = d² ≤ 100 &nbsp;⇒&nbsp; d ∈ {1, 2, ..., 10} &nbsp;(<b>10 chiếc tủ mở</b>)`,
    '101-2': `τ(n) = 3 &nbsp;⇔&nbsp; n = p² ≤ 100 &nbsp;(p nguyên tố) &nbsp;⇒&nbsp; n ∈ {2², 3², 5², 7²} = {4, 9, 25, 49} &nbsp;(<b>4 tủ</b>)`,
    '101-4': `n = 2<sup>a</sup> · k² ≤ 100 &nbsp;(k lẻ) &nbsp;⇔&nbsp; n ∈ {1²..10²} ∪ {2·1²..2·7²} &nbsp;⇒&nbsp; 10 + 7 = <b>17 chiếc tủ</b>`,
    '106-2': `S₁ − S₂ = (S₁ + S<sub>chung</sub>) − (S₂ + S<sub>chung</sub>) = 60 − 38 = <b>22 cm²</b>`,
    '109-2': `S<sub>mới</sub> = 6 × 3² + ΔS<sub>góc</sub> + ΔS<sub>tâm mặt</sub> = 54 + 0 + 4 = <b>58 cm²</b>`,
    '109-4': `S<sub>toàn phần</sub> = 6 × (4² − 2²) + 6 × (4 × 2 × 1) = 72 + 48 = <b>120 cm²</b>`,
    '110-1': `[3]–[4]–[5] ⇒ c = 5; &nbsp; [1]–[3]–[4] ⇒ a = 4; &nbsp; Còn lại 2 ↔ 6 ⇒ b = 6 &nbsp;⇒&nbsp; <b>abc = 465</b>`,
    '110-2': `(Trên, Trước, Phải): (1, 2, 3) →<sup>2 Đông</sup> (6, 2, 4) →<sup>2 Nam</sup> (1, 5, 4) →<sup>1 Đông</sup> (<b>3</b>, 5, 1)`,
    '111-1': `3² = 9 &lt; 27 ≤ 3³ = 27 &nbsp;⇒&nbsp; Chia 3 nhánh đều: 27 → 9 → 3 → 1 &nbsp;⇒&nbsp; k<sub>min</sub> = <b>3 lần cân</b>`,
    '111-3': `2⁹ = 512 &lt; 1000 ≤ 2¹⁰ = 1024 &nbsp;⇒&nbsp; k<sub>min</sub> = ⌈log₂(1000)⌉ = <b>10 lần đo</b>`,
    '111-4': `2N ≤ 3³ − 3 = 24 &nbsp;⇒&nbsp; N<sub>max</sub> = <b>12 đồng xu</b> &nbsp;(Cân lượt 1: 4 xu đĩa Trái vs 4 xu đĩa Phải)`,
    '112-3': `n = (1...1)₂ ⇒ n lẻ &lt; 100 &nbsp;⇒&nbsp; {1, 3, 5, 7, 9, 33, 99} &nbsp;(5 + 2 = <b>7 số</b>)`,
    '112-4': `50 + 27 + 3 + 1 = 81 &nbsp;⇔&nbsp; 50 = 3⁴ − 3³ − 3¹ − 3⁰ &nbsp;⇒&nbsp; Dùng đúng <b>4 quả cân</b> {81, 27, 3, 1}`,
    '113-1': `Δ(Số mảnh) = +1 / nhát bẻ &nbsp;⇒&nbsp; Số nhát bẻ = 6 × 8 − 1 = 48 − 1 = <b>47 nhát</b>`,
    '113-4': `Trắng₁ → Đen₁ → Trắng₂ → Đen₂ → ··· &nbsp;(|Trắng| = 12, |Đen| = 13) &nbsp;⇒&nbsp; Tối đa 12 + 12 = <b>24 ô</b>`,
    '115-2': `r = ${frac('23 × 9 − 27 × 6', '9 − 6')} = 15 suất/ngày, &nbsp; G₀ = (27 − 15) × 6 = 72 suất &nbsp;⇒&nbsp; t = ${frac('72', '21 − 15')} = <b>12 ngày</b>`,
    '116-1': `Y = (A XOR B) AND (B OR (NOT C)) = 1 &nbsp;⇒&nbsp; {(0,1,0), (0,1,1), (1,0,0)} &nbsp;(<b>3 bộ</b>)`,
    '116-3': `(11010₂ XOR 01110₂) + (11010₂ AND 01110₂) = 10100₂ + 01010₂ = 20 + 10 = <b>30</b>`,

    // --- LỚP 7 ---
    '201-1': `N<sub>xấu nhất</sub> = 5 + 5 + 5 = 15 &nbsp;⇒&nbsp; N<sub>min</sub> = 15 + 1 = <b>16 chiếc tất</b>`,
    '201-2': `N<sub>min</sub> = [min(3, 5) + 5 + 5 + 5] + 1 = 18 + 1 = <b>19 viên bi</b>`,
    '202-2': `W = ${binom('4', '2')} × [${binom('6', '2')} − ${binom('3', '1')} × ${binom('3', '1')}] = 6 × (15 − 9) = <b>36 lộ trình</b>`,
    '202-3': `S(P) + S(P') = 5 × 5 = 25 &nbsp;⇒&nbsp; Tổng diện tích = ${frac('252', '2')} × 25 = 126 × 25 = <b>3150</b>`,
    '202-4': `C₅ = ${frac('1', '5 + 1')}${binom('10', '5')} = ${frac('252', '6')} = <b>42 lộ trình</b>`,
    '204-1': `d<sub>min</sub> = √(12² + (5 + 4)²) = √(144 + 81) = √225 = <b>15 cm</b>`,
    '205-2': `L = BCNN(15, 9) = 45 &nbsp;⇒&nbsp; N<sub>phản xạ</sub> = (${frac('45', '15')} − 1) + (${frac('45', '9')} − 1) = 2 + 4 = <b>6 lần</b>`,
    '206-1': `31 Domino phủ 31 Đen + 31 Trắng &nbsp;≠&nbsp; Bàn khuyết còn 32 màu này + 30 màu kia &nbsp;⇒&nbsp; <b>Không thể</b>`,
    '206-2': `Tô 3 màu (r + c) mod 3: Số ô còn lại = (20, 22, 21) ≠ (21, 21, 21) &nbsp;⇒&nbsp; <b>Không thể lát</b>`,
    '206-3': `r × c ≥ 27 &nbsp;(nếu r + c ≤ 10 thì r × c ≤ 5 × 5 = 25 &lt; 27) &nbsp;⇒&nbsp; (r + c)<sub>min</sub> = 5 + 6 = <b>11</b>`,
    '206-4': `Mỗi bước nhảy Quân Mã đổi màu ô: sau 25 bước (số lẻ) từ Ô Đen (1,1) phải dừng ở Ô Trắng ≠ (1,1)`,
    '207-2': `3π + ${frac('θ', '360°')} · 5π = 4.5π &nbsp;⇔&nbsp; ${frac('5θ', '360°')} = 1.5 &nbsp;⇔&nbsp; θ = <b>108°</b>`,
    '207-3': `S<sub>hợp</sub> = S₁ + S₂ − S<sub>giao</sub> = 15 + 15 − 2.5² = 30 − 6.25 = <b>23.75 inch²</b>`,
    '207-4': `S<sub>chồng 2 lớp</sub> = (5² + 7² + 9²) − (130 − 25) = 155 − 105 = <b>50 m²</b>`,
    '208-3': `Lúc 15 phút: Xe 1 ở mốc 5 + 40 × ${frac('3', '60')} = 7 dặm, Xe 2 ở mốc 10 dặm &nbsp;⇒&nbsp; x<sub>gặp</sub> = ${frac('7 + 10', '2')} = <b>8.5 dặm</b>`,
    '209-4': `N<sub>0 mặt sơn</sub> = 27<sub>(lõi 3×3×3)</sub> − 7<sub>(bị đục mất)</sub> − 12<sub>(dính sơn vách hầm)</sub> = <b>8 khối</b>`,
    '213-1': `I = ∑(xᵢ − 1) = 0 + 1 + ··· + 19 = ${frac('19 × 20', '2')} = 190 = X − 1 &nbsp;⇒&nbsp; X = <b>191</b>`,
    '213-3': `(a + b) − |a − b| = 2·min(a, b) ≡ 0 (mod 2) &nbsp;⇒&nbsp; X ≡ ${frac('2025 × 2026', '2')} ≡ 1 (mod 2) &nbsp;⇒&nbsp; X<sub>min</sub> = <b>1</b>`,
    '215-2': `S<sub>hàng n</sub> = n × ${frac('(n² − n + 1) + (n² + n − 1)', '2')} = n³ &nbsp;⇒&nbsp; S<sub>hàng 10</sub> = 10³ = <b>1000</b>`,
    '216-1': `[15, 7, 1, 1] →(+) [15, 7, 2] →(−) [15, 5] →(/) [3] →(3, ×) [9] →(2, 1, 1, +, +) [9, 4] →(−) <b>5</b>`,
    '216-3': `Số hoán vị qua 1 Stack = 4! − 10<sub>(chứa mẫu c–a–b)</sub> = C₄ = ${frac('1', '5')}${binom('8', '4')} = <b>14</b>`,

    // --- LỚP 8 ---
    '301-1': `2<sup>2026</sup> + 3<sup>2026</sup> + 7<sup>2026</sup> ≡ 2² + 3² + 7² = 4 + 9 + 49 = 62 ≡ <b>2</b> (mod 10)`,
    '301-2': `(2⁶)<sup>337</sup>·2⁴ + (5⁶)<sup>337</sup>·5⁴ ≡ 1·16 + 1·625 ≡ 7 + 4 = 11 ≡ <b>2</b> (mod 9)`,
    '301-3': `2024<sup>2025</sup> + 2025<sup>2026</sup> ≡ 1<sup>2025</sup> + (2³)<sup>675</sup>·2¹ ≡ 1 + 2 = <b>3</b> (mod 7)`,
    '301-4': `v₅(100!) = ⌊${frac('100', '5')}⌋ + ⌊${frac('100', '25')}⌋ = 20 + 4 = <b>24 chữ số 0</b>`,
    '315-4': `Tổng số hình vuông = ∑ qᵢ = (1 + 1 + 1 + 1 + 1 + 1 + 1 + 1) + 2 = <b>10 hình vuông</b>`,
    '303-1': `${frac('AP', 'PD')} = ${frac('m<sub>B</sub> + m<sub>C</sub>', 'm<sub>A</sub>')} = ${frac('6 + 3', '1')} = 9 &nbsp;⇒&nbsp; S<sub>△ABP</sub> = ${frac('9', '10')} × ${frac('120', '3')} = <b>36 cm²</b>`,
    '303-3': `S<sub>△ABP</sub> = ${frac('m<sub>C</sub>', 'm<sub>A</sub> + m<sub>B</sub> + m<sub>C</sub>')} · S<sub>△ABC</sub> = ${frac('2', '1 + 3 + 2')} × 180 = <b>60 cm²</b>`,
    '310-4': `Số tam giác tù = 18 × ${binom('8', '2')} = 18 × 28 = <b>504 tam giác</b>`,
    '307-1': `Số mật khẩu = 4 · 2³ + (4 · 3) · (3 · 3) · 2² = 32 + 432 = <b>464 mật khẩu</b>`,
    '307-3': `Tổng số tam giác cân = 2025<sub>(hai cạnh bên = 2025)</sub> + 1012<sub>(đáy = 2025, 1013 ≤ a ≤ 2024)</sub> = <b>3037</b>`,
    '307-4': `D₄ = 4! · (1 − ${frac('1', '1!')} + ${frac('1', '2!')} − ${frac('1', '3!')} + ${frac('1', '4!')}) = 24 − 24 + 12 − 4 + 1 = <b>9 cách</b>`,
    '308-1': `Số phần tử ≤ M cần tối thiểu (2 + 1) × (2 + 1) = 9 phần tử &nbsp;⇒&nbsp; M<sub>min</sub> = <b>9</b>`,
    '308-2': `${binom('8', '4')} = 70 &lt; 100 ≤ 126 = ${binom('9', '4')} &nbsp;⇒&nbsp; n<sub>min</sub> = <b>9 ngôn ngữ</b>`,
    '308-3': `${frac('50 + N', '6')} = 2 × 7 = 14 &nbsp;⇔&nbsp; 50 + N = 84 &nbsp;⇔&nbsp; N = <b>34</b> &nbsp;(thỏa N ≥ 7)`,
    '308-4': `Số phần tử ≥ M cần tối thiểu 3 × 3 = 9 phần tử &nbsp;⇒&nbsp; 25 − M + 1 ≥ 9 &nbsp;⇔&nbsp; M<sub>max</sub> = <b>17</b>`,
    '306-1': `2026 = 5 × 405 + 1 &nbsp;⇒&nbsp; Bốc k₁ = 2026 mod 5 = <b>1 viên</b> (khóa đối phương vào 2025 ⋮ 5)`,
    '306-2': `(15, 9) —(bốc 15 − 9 = <b>6 viên</b> ở đống 15)→ (9, 9) &nbsp;(tổng XOR: 9 ⊕ 9 = 0)`,
    '306-3': `Δ(Số mảnh) = +1 / lượt &nbsp;⇒&nbsp; Tổng số lượt cố định = 6 × 8 − 1 = <b>47 lượt</b> (lẻ ⇒ người đi đầu thắng)`,
    '306-4': `2027 ≡ 2 (mod 3), &nbsp; mọi 2ᵏ ≢ 0 (mod 3) &nbsp;⇒&nbsp; Nước thắng nhỏ nhất là bốc 2¹ = <b>2 viên</b>`,
    '313-1': `K₃ ∈ S₂ = N⁻(K₂) &nbsp;(K₂ → K₁ ⇒ K₁ ∉ S₂) &nbsp;⇒&nbsp; Tồn tại ít nhất <b>3 Vị Vua</b> {K₁, K₂, K₃}`,
    '304-2': `P(x + y ≥ 4) = 1 − ${frac('½ × 4 × 4', '6 × 6')} = 1 − ${frac('8', '36')} = <b>${frac('7', '9')}</b>`,
    '304-3': `P(a·b chẵn) = 1 − P(cả hai lẻ) = 1 − ${frac('3 × 2', '5 × 5')} = 1 − ${frac('6', '25')} = <b>${frac('19', '25')}</b>`,
    '309-1': `Cấm [T, T] ⇒ T ≤ ⌊5/2⌋ = 2; &nbsp; Cấm [F, F, F] ⇒ T ≥ ⌈5/3⌉ = 2 &nbsp;⇒&nbsp; Đúng <b>2 Hiệp sĩ</b>`,
    '309-2': `Các thẻ đôi một xung đột ⇒ Số thẻ đúng ∈ {0, 1}; &nbsp; 0 thẻ đúng mâu thuẫn Thẻ #100 ⇒ <b>1 thẻ đúng (#99)</b>`,
    '309-3': `Mỗi cặp (#2m−1, #2m) gồm đúng 1 Hiệp sĩ + 1 Kẻ nói dối, riêng #2025 = F &nbsp;⇒&nbsp; <b>1012 Hiệp sĩ</b>`,
    '309-4': `Mỗi câu hỏi loại chắc chắn đúng 1 ứng viên &nbsp;⇒&nbsp; Số câu hỏi tối thiểu = 64 − 1 = <b>63 câu</b>`,
    '311-3': `W<sub>MST</sub> = w(BC) + w(AC) + w(EF) + w(DE) + w(CD) = 2 + 3 + 3 + 4 + 5 = <b>17</b>`,
    '316-2': `Postorder = Post(Nhánh trái: 4, 5, 2) + Post(Nhánh phải: 6, 3) + Gốc(1) = <b>452631</b>`,

    // --- LỚP 9 ---
    '405-3': `Với mọi nguyên tố p &gt; 3: &nbsp; 2<sup>p</sup> + p² ≡ (−1)<sup>p</sup> + (±1)² = −1 + 1 = 0 (mod 3) &nbsp;⇒&nbsp; Duy nhất <b>p = 3</b>`,
    '405-4': `Với n ≥ 4: &nbsp; (n² + n)² &lt; P(n) &lt; (n² + n + 1)² &nbsp;(do (n² + n + 1)² − P(n) = n² − 9 &gt; 0) &nbsp;⇒&nbsp; <b>n = 3</b>`,
    '409-1': `1987 ≤ n ≤ 2023 &nbsp;và&nbsp; n + S(n) + S(S(n)) ≡ 3n ≡ 2025 ≡ 0 (mod 3) &nbsp;⇒&nbsp; {1989, 1995, 2007, 2013} &nbsp;(<b>4 nghiệm</b>)`,
    '409-3': `p<sup>x</sup> ≥ 1 &nbsp;⇒&nbsp; y⁴ = 64 − p<sup>x</sup> ≤ 63 &lt; 3⁴ &nbsp;⇒&nbsp; y ∈ {0, 1, 2} &nbsp;⇒&nbsp; Nghiệm duy nhất (x, y, p) = <b>(6, 0, 2)</b>`,
    '410-3': `(a₁..a₈) mod 7 = (2, 0, 5, 6, 5, 0, 2, 1) &nbsp;⇒&nbsp; aₙ ⋮ 7 ⇔ n ≡ 2 (mod 4) &nbsp;⇒&nbsp; <b>506 số hạng</b>`,
    '414-1': `100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃ &nbsp;(các chỉ số cách nhau ≥ 2) &nbsp;⇒&nbsp; 10 + 5 + 3 = <b>18</b>`,
    '414-2': `Số ô gạch bị đường chéo đi xuyên qua = m + n − ƯCLN(m, n) = 24 + 18 − 6 = <b>36 ô gạch</b>`,
    '404-3': `OM = R · cos 60° = 5 cm &nbsp;⇒&nbsp; Khoảng cách trực tâm = 2 · OM = 2 × 5 = <b>10 cm</b>`,
    '415-1': `MA · BC = MB · AC + MC · AB &nbsp;(AB = BC = CA) &nbsp;⇒&nbsp; MA = MB + MC = 5 + 8 = <b>13 cm</b>`,
    '408-1': `ΔP = (4 − m) − m = 4 − 2m ≤ 0 &nbsp;(∀m ≥ 2) &nbsp;⇒&nbsp; 24 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k &nbsp;⇒&nbsp; k<sub>min</sub> = <b>6 ô</b>`,
    '408-2': `4a = 3b, &nbsp; 5a ⋮ 2 &nbsp;⇒&nbsp; (a, b) = (6m, 8m), &nbsp; a + b = 14m ≤ 80 &nbsp;⇒&nbsp; m<sub>max</sub> = 5 &nbsp;⇒&nbsp; <b>70 học sinh</b>`,
    '403-2': `dp[5] = 0, &nbsp; dp[k] = dp[k − 1] + dp[k − 2] &nbsp;(k ≠ 5) &nbsp;⇒&nbsp; dp[9] = 5 × 3 = <b>15 cách</b>`,
    '403-3': `aₙ = a<sub>n−1</sub> + 2 · a<sub>n−2</sub> &nbsp;(a₁ = 1, &nbsp;a₂ = 3) &nbsp;⇒&nbsp; a₈ = 85 + 2 × 43 = <b>171 cách lát</b>`,
    '403-4': `Tₙ = 2 · (T<sub>n−1</sub> + T<sub>n−2</sub>) &nbsp;(T₁ = 3, &nbsp;T₂ = 8) &nbsp;⇒&nbsp; T₅ = 2 × (60 + 22) = <b>164 chuỗi</b>`,
    '411-2': `C<sub>min</sub> = (3 + 4) + (5 + 6) + (7 + 9) + (11 + 16) = 7 + 11 + 16 + 27 = <b>61 đô-la</b>`,
    '411-4': `T<sub>min</sub> = (1,2)→2 + 1←1 + (5,10)→10 + 2←2 + (1,2)→2 = <b>17 phút</b>`
  };

  Object.keys(MATH_BLOCKS_BY_EXAM).forEach(key => {
    const t = getTarget(key);
    if (!t) return;
    const blockHtml = `<div class="math-block">${MATH_BLOCKS_BY_EXAM[key]}</div>`;
    if (key.endsWith('-1')) {
      const idx = findPrimarySolIdx(t);
      if (t.solutions && t.solutions[idx] && !/class="math-block"/.test(t.solutions[idx].bodyHtml || '')) {
        t.solutions[idx].bodyHtml += '\n' + blockHtml;
      }
    } else {
      if (!/class="math-block"/.test(t.solutionHtml || '')) {
        t.solutionHtml = (t.solutionHtml || '') + '\n' + blockHtml;
      }
    }
  });

  // ==========================================================================
  // 6. CHUẨN HÓA ĐÁNH NHÃN BƯỚC 1 → BƯỚC 2 → BƯỚC 3 CHO MỌI LỜI GIẢI CHƯA CHIA BƯỚC
  // ==========================================================================
  function ensureStepLabelsInHtml(html) {
    if (!html || /Bước\s*1|<ol\b|<li\b/i.test(html)) return html;
    const pMatches = html.match(/<p>/g) || [];
    if (pMatches.length >= 2) {
      let stepNum = 0;
      return html.replace(/<p>(\s*)/g, (m, sp) => {
        stepNum++;
        return `<p>${sp}<b>Bước ${stepNum}:</b> `;
      });
    }
    // Single-<p> secondary solution: split cleanly on <br/> or sentence boundary if needed
    if (/<br\s*\/?>/i.test(html)) {
      let bIdx = 1;
      return html
        .replace(/<p>(\s*)/, '<p>$1<b>Bước 1:</b> ')
        .replace(/<br\s*\/?>\s*(?:•\s*)?/gi, () => {
          bIdx++;
          return `<br/><b>Bước ${bIdx}:</b> `;
        });
    }
    return html.replace(/<p>(\s*)/, '<p>$1<b>Bước 1 (Phân tích &amp; Kết luận):</b> ');
  }

  probs.forEach(p => {
    // Chuẩn hóa hintHtml và cấu trúc bước trên cả 4 đề của mỗi chuyên đề
    if (Array.isArray(p.solutions)) {
      p.solutions.forEach(s => {
        // Đổi 'Phần 1 / Phần 2' (như ở 308-1) hoặc '1. / 2. / 3.' (110-1) thành Bước 1, Bước 2...
        if (s && s.bodyHtml) {
          s.bodyHtml = s.bodyHtml
            .replace(/<b>Phần\s*1\s*[—–:-]/g, '<b>Bước 1 —')
            .replace(/<b>Phần\s*2\s*[—–:-]/g, '<b>Bước 2 —')
            .replace(/<b>([123])\.\s+(?!\d)/g, '<b>Bước $1: ');
          s.bodyHtml = ensureStepLabelsInHtml(s.bodyHtml);
        }
      });
      // Đảm bảo cả lời giải mặc định solutions[0] lẫn lời giải gắn ★ đều có math-block
      const pIdx = findPrimarySolIdx(p);
      [0, pIdx].forEach(idx => {
        if (p.solutions[idx] && !/class="math-block"/.test(p.solutions[idx].bodyHtml || '')) {
          const otherWithMB = p.solutions.find(s => /class="math-block"/.test(s.bodyHtml || ''));
          if (otherWithMB) {
            const m = otherWithMB.bodyHtml.match(/<div class="math-block">[\s\S]*?<\/div>/);
            if (m) p.solutions[idx].bodyHtml += '\n' + m[0];
          }
        }
      });
    }
    if (!p.hintHtml && Array.isArray(p.hints) && p.hints[0]) {
      p.hintHtml = '<b>Gợi ý Socratic:</b> ' + p.hints[0];
    }

    [2, 3, 4].forEach(k => {
      const ex = p['exam' + k];
      if (!ex) return;
      if (!ex.hintHtml && Array.isArray(ex.hints) && ex.hints[0]) {
        ex.hintHtml = '<b>Gợi ý Socratic:</b> ' + ex.hints[0];
      }
      if (ex.solutionHtml) {
        ex.solutionHtml = ensureStepLabelsInHtml(ex.solutionHtml);
      }
    });
  });

  // ==========================================================================
  // 7. ĐỒNG BỘ KÝ HIỆU CHỈ SỐ DƯỚI & BIẾN THỂ ĐÁP SỐ HỢP LỆ (ACCEPTED ANSWERS)
  // ==========================================================================
  function cleanSubscripts(str) {
    if (!str) return str;
    return str
      .replace(/\bm_([ABCDE])\b/g, 'm<sub>$1</sub>')
      .replace(/\bM_(min|max)\b/g, 'M<sub>$1</sub>')
      .replace(/\bE_chung\b/g, 'E<sub>chung</sub>')
      .replace(/\bd_min\b/g, 'd<sub>min</sub>')
      .replace(/\bv_p\(n!\)/g, 'vₚ(n!)')
      .replace(/\bV_B\b/g, 'V<sub>B</sub>')
      .replace(/S_giao/g, 'S<sub>giao</sub>')
      .replace(/F_tất_cả/g, 'F<sub>tất cả</sub>')
      .replace(/\bS_r\b/g, 'S<sub>r</sub>')
      .replace(/\bK_m\b/g, 'Kₘ');
  }

  probs.forEach(p => {
    p.vizTitle = cleanSubscripts(p.vizTitle);
    p.thinkingHtml = cleanSubscripts(p.thinkingHtml);
    p.trapHtml = cleanSubscripts(p.trapHtml);
    p.mindsetHtml = cleanSubscripts(p.mindsetHtml);
    p.finalAnswerHtml = cleanSubscripts(p.finalAnswerHtml);
    if (Array.isArray(p.hints)) p.hints = p.hints.map(cleanSubscripts);
    if (Array.isArray(p.solutions)) {
      p.solutions.forEach(s => {
        s.tab = cleanSubscripts(s.tab);
        s.title = cleanSubscripts(s.title);
        s.bodyHtml = cleanSubscripts(s.bodyHtml);
      });
    }
    [2, 3, 4].forEach(k => {
      const ex = p['exam' + k];
      if (!ex) return;
      ex.twistSummary = cleanSubscripts(ex.twistSummary);
      ex.thinkingHtml = cleanSubscripts(ex.thinkingHtml);
      ex.solutionHtml = cleanSubscripts(ex.solutionHtml);
      ex.secondWayHtml = cleanSubscripts(ex.secondWayHtml);
      ex.altMethodAndTrapHtml = cleanSubscripts(ex.altMethodAndTrapHtml);
      ex.finalAnswerHtml = cleanSubscripts(ex.finalAnswerHtml);
      if (Array.isArray(ex.hints)) ex.hints = ex.hints.map(cleanSubscripts);
      ex.hintHtml = cleanSubscripts(ex.hintHtml);
    });
  });

  addAccepted('103-1', ['12 học sinh', '12 bạn', '12 ban']);
  addAccepted('103-2', ['15 học sinh', '15 bạn']);
  addAccepted('105-1', ['119 học sinh']);
  addAccepted('106-1', ['32 cm²', '32cm2']);
  addAccepted('106-2', ['22 cm²', '22cm2']);
  addAccepted('109-1', ['42 cm²', '42cm2']);
  addAccepted('109-2', ['58 cm²', '58cm2']);
  addAccepted('109-4', ['120 cm²', '120cm2']);
  addAccepted('202-2', ['36 đường', '36 lo trinh']);
  addAccepted('204-4', ['25dm']);
  addAccepted('207-1', ['5ft', 'h=5', 'h = 5']);
  addAccepted('215-4', ['108 que diêm']);
  addAccepted('304-1', ['0,4375', '43.75%', '43,75%']);

  // ==========================================================================
  // 8. KHỬ TOÀN BỘ PLACEHOLDER VÔ TÌNH LỘ ĐÁP SỐ TRONG "(ví dụ: ...)" TRÊN 256 ĐỀ
  // ==========================================================================
  function sanitizeAnswerPlaceholder(obj) {
    if (!obj || !obj.answerPlaceholder || !Array.isArray(obj.acceptedAnswers) || !obj.acceptedAnswers.length) return;
    const acc0 = String(obj.acceptedAnswers[0] || '').trim().toLowerCase();
    if (!acc0 || acc0 === 'co' || acc0 === 'khong' || acc0 === '0' || acc0 === '1') return;
    const ph = String(obj.answerPlaceholder);
    if (ph.toLowerCase().includes(acc0)) {
      // Xóa cụm "(ví dụ...)" hoặc "(8.25 hoặc 33/4)" làm lộ trực tiếp đáp số thật
      let cleaned = ph
        .replace(/\s*\((?:ví dụ|dạng)?[^)]*\)/gi, '')
        .replace(/\s+dưới dạng\s+[^\s.]+(?:\s+hoặc\s+[^\s.]+)?/gi, ' (phân số tối giản hoặc số thập phân)');
      if (!cleaned.trim() || cleaned.toLowerCase().includes(acc0)) {
        cleaned = acc0.includes('/')
          ? 'Nhập phân số tối giản a/b rồi bấm Chấm bài...'
          : 'Nhập đáp số của bạn rồi bấm Chấm bài...';
      }
      obj.answerPlaceholder = cleaned;
    }
  }

  probs.forEach(p => {
    sanitizeAnswerPlaceholder(p);
    [2, 3, 4].forEach(k => sanitizeAnswerPlaceholder(p['exam' + k]));
  });

  // ==========================================================================
  // 9. V24 LÀM GIÀU 8 HỘP CẢNH BÁO BẪY NGẮN & GIẢI NGHĨA "SỐ DƯ" CHO 11 GỢI Ý MOD
  // ==========================================================================
  const richTrapsV24 = {
    101: `<div class="trap-title">⚠ Bẫy kinh điển: Tưởng số nguyên tố ít ước nên để tủ Mở, hoặc bỏ sót tủ số 1!</div>Nhiều bạn nghĩ tủ số <code>7</code> hay tủ số <code>13</code> "đặc biệt" vì là số nguyên tố nên sẽ mở — nhưng thực tế mọi số nguyên tố đều có đúng <b>2 ước</b> là <code>1</code> và chính nó (Học sinh 1 mở ra, rồi học sinh thứ <code>p</code> đóng sập lại → kết thúc là <b>ĐÓNG</b>!). Ngược lại, nhiều bạn lại quên mất <b>tủ số 1 = 1²</b> (chỉ có 1 ước là chính nó → mở mãi không ai đóng!), khiến đếm thiếu còn 9 tủ thay vì đúng <b>10 tủ</b> (<code>1, 4, 9, ..., 100</code>)!`,
    102: `<div class="trap-title">⚠ Bẫy quên chia hệ số khoảng cách mẫu số (d &gt; 1) khi tách phân số khử!</div>Trong bài mẫu này hai thừa số dưới mẫu hơn kém nhau đúng <code>1</code> đơn vị nên <span class="m-inline">${frac('1', 'n(n+1)')} = ${frac('1', 'n')} − ${frac('1', 'n+1')}</span> rất gọn. Nhưng hễ bước nhảy giữa hai thừa số dưới mẫu là <code>d &gt; 1</code> — ví dụ <span class="m-inline">${frac('1', '1×3')} + ${frac('1', '3×5')} + ···</span> — thì quy đồng hiệu <span class="m-inline">${frac('1', '1')} − ${frac('1', '3')} = ${frac('2', '1×3')}</span> bị <b>gấp đôi tử số</b>! Nếu quên đặt thừa số <span class="m-inline">${frac('1', '2')}</span> ra ngoài ngoặc, đáp số của bạn sẽ sai gấp đúng <code>2</code> lần!`,
    106: `<div class="trap-title">⚠ Bẫy bỏ cuộc vì tưởng đề "thiếu cạnh x", hoặc đoán bừa x = 8 rồi không chứng minh!</div>Đề bài cố tình không cho biết cạnh hình vuông lớn <code>x</code> để đánh lừa thí sinh rằng "không đủ dữ kiện tính chiều cao". Sự thật tuyệt đẹp là dù hình vuông lớn có cạnh <code>x = 10 cm</code>, <code>x = 100 cm</code> hay <code>x = 1 km</code>, hai đường chéo cùng nghiêng <code>45°</code> luôn song song nên khi trượt đỉnh, ẩn <code>x</code> <b>triệt tiêu sạch 100%</b>! Khi làm tự luận, bạn chỉ được dùng cách thử <code>x = 8</code> để kiểm tra nháp kết quả <code>32 cm²</code>, chứ tuyệt đối không được lấy 1 giá trị riêng thay cho chứng minh tổng quát!`,
    204: `<div class="trap-title">⚠ Bẫy chỉ trải phẳng 1 cặp mặt ngẫu nhiên mà không so sánh đủ cả 3 phương án!</div>Rất nhiều thí sinh chỉ mở mặt Đáy + mặt Phải thành hình chữ nhật <code>(12 + 5) × 4</code> rồi bấm ngay <code>√(17² + 4²) = √305 ≈ 17.46 cm</code> và tưởng đó là ngắn nhất! Sai lầm chết người: một hình hộp <code>a × b × c</code> luôn có <b>3 cách trải phẳng cặp mặt kề nhau</b> ứng với tổng bình phương <code>a² + (b+c)²</code>, <code>b² + (a+c)²</code>, <code>c² + (a+b)²</code>. Muốn cạnh huyền ngắn nhất, luôn phải giữ cạnh <b>lớn nhất (12 cm)</b> đứng riêng và cộng gộp 2 cạnh nhỏ (<code>4 + 5 = 9 cm</code>) để được <code>√(12² + 9²) = 15 cm</code>!`,
    205: `<div class="trap-title">⚠ Bẫy đếm thừa điểm dừng ở góc đích hoặc quên rút gọn tỉ số bước nhảy!</div>Học sinh hay tính số lần chạm tường bằng <code>L/p + L/q</code> mà quên trừ đi <b>2 điểm ở chính góc đích <code>(12, 12)</code></b>: tại góc đích tia laser kết thúc hành trình chứ không nảy bật tiếp, nên phải trừ <code>1</code> ở vách dọc và trừ <code>1</code> ở vách ngang: <code>(L/p − 1) + (L/q − 1)</code>! Ngoài ra, nếu tỉ số kích thước chiều dài – chiều rộng chưa tối giản (ví dụ hộp <code>12 × 8</code> rút gọn thành <code>3 × 2</code>), quên chia cho <code>ƯCLN(12, 8) = 4</code> sẽ khiến bạn đếm lặp gấp 4 lần số lần phản xạ thật!`,
    206: `<div class="trap-title">⚠ Bẫy ngộ nhận "số ô chia hết cho 2 là lát được Domino"!</div>Nhìn thấy bàn cờ còn <code>64 − 2 = 62</code> ô (là số chẵn, chia hết cho <code>2</code> nên tưởng vừa khít <code>31</code> quân Domino <code>1×2</code>) là cái bẫy kinh điển nhất của Toán Tổ hợp! Chia hết cho diện tích viên gạch chỉ là <b>điều kiện cần rất yếu</b>, hoàn toàn chưa đủ: mỗi viên Domino bắt buộc phủ đúng <b>1 ô Đen + 1 ô Trắng</b>, nhưng cắt 2 góc đối diện theo đường chéo đã lấy đi 2 ô <b>cùng màu</b> (để lại <code>32</code> ô màu này và chỉ <code>30</code> ô màu kia) nên 31 quân Domino vĩnh viễn bất khả thi!`,
    402: `<div class="trap-title">⚠ Bẫy vẽ vội tưởng 3 tâm O₁, O₂, O₃ thẳng hàng hoặc nhầm R + r với R − r!</div>Nếu bạn nhìn thoáng qua hình rồi tưởng tâm viên bi nhỏ <code>O₃</code> nằm trên đoạn nối hai tâm lớn <code>O₁O₂</code>, bạn sẽ tính sai ngay từ dòng đầu tiên vì thực tế <code>O₃</code> tụt hẳn xuống sát mặt đất! Cách dựng chuẩn mực không bao giờ sai là <b>chiếu khoảng cách giữa từng cặp tiếp điểm xuống thẳng đường tiếp tuyến chung (mặt đất)</b> bằng công thức Pythagore <code>d = 2√(R·r)</code>, rồi dùng tính cộng độ dài trên đường thẳng mặt sàn <code>d₁₂ = d₁₃ + d₂₃</code>!`,
    406: `<div class="trap-title">⚠ Bẫy trực giác đoán ngay đáp số 1/3 vì thấy 3 đỉnh A, B, C đối xứng!</div>Rất nhiều bạn nghĩ tam giác <code>ABC</code> đều nên xác suất ở đỉnh <code>A</code> sau 6 bước là <code>1/3</code> — hoàn toàn sai ở bước hữu hạn! Thử ngay kiểm chứng số học cực nhanh: tổng số đường đi sau 6 bước là <code>2⁶ = 64</code>, mà <code>64</code> <b>không chia hết cho 3</b> nên không thể tồn tại số nguyên <code>a₆</code> nào để <code>a₆/64 = 1/3</code>! Giá trị <code>1/3 ≈ 33.33%</code> chỉ là <i>giới hạn dài hạn</i> khi số bước <code>n → ∞</code>, còn tại <code>n = 6</code> xác suất chính xác nhỉnh hơn một chút là <code>22/64 = 11/32 = 34.375%</code>!`
  };
  Object.keys(richTrapsV24).forEach(id => {
    if (byId[id]) byId[id].trapHtml = richTrapsV24[id];
  });

  // Thêm lời nhắc "số dư khi chia cho..." thân thiện người mới cho 11 gợi ý dùng mod/≡
  const modHintFixes = [
    ['206-2', 0, 'Tổng số ô còn lại là <code>64 − 1 = 63</code> ô (chia hết cho 3!). Nhưng chia hết cho 3 mới chỉ là điều kiện sơ bộ! Hãy tô bàn cờ bằng <b>3 màu chu kỳ theo số dư khi chia cho 3: <code>(hàng + cột) mod 3</code></b> (nhắc nhanh: <code>a mod 3</code> là số dư khi chia <code>a</code> cho <code>3</code>!) xuất phát từ ô góc dưới-trái <code>(0, 0)</code> mang Màu 0!'],
    ['301-1', 0, 'Chữ số tận cùng của một tổng phụ thuộc hoàn toàn vào chữ số tận cùng của từng số hạng — tức <b>số dư khi chia cho 10</b> (viết gọn là <span class="m-inline">mod 10</span>). Hãy viết thử 5 lũy thừa đầu tiên (mũ 1, 2, 3, 4, 5) của <code>2</code>, của <code>3</code> và của <code>7</code> để xem chữ số tận cùng lặp lại theo chu kỳ mấy nhịp!'],
    ['301-2', 1, 'Xét <b>số dư khi chia cho 9</b> (<code>mod 9</code>): vì <span class="m-inline">2³ = 8 = 9 − 1 ≡ −1 (mod 9)</span> nên <span class="m-inline">2⁶ = 64 = 9×7 + 1 ≡ 1 (mod 9)</span> (chu kỳ số dư dài <b>6 nhịp</b>!). Tương tự <span class="m-inline">5³ = 125 = 9×14 − 1 ≡ −1 (mod 9)</span> nên <span class="m-inline">5⁶ ≡ 1 (mod 9)</span>!'],
    ['301-3', 2, 'Tìm <b>số dư khi chia cho 7</b> của <span class="m-inline">2<sup>2026</sup></span> (viết gọn <span class="m-inline">mod 7</span>): nhận xét <span class="m-inline">2³ = 8 = 7 + 1 ≡ 1 (mod 7)</span> (số dư lặp theo chu kỳ 3). Chia số mũ <code>2026</code> cho <code>3</code> lấy số dư rồi cộng hai số dư của hai hạng tử lại!'],
    ['316-3', 0, 'Cách 1 (Vết chuyển trạng thái trực tiếp theo <b>số dư khi chia cho 3</b>): mỗi lần ghép bit <code>b</code>, số dư mới là <code>(2r + b) mod 3</code> (số dư khi chia <code>2r + b</code> cho 3). Xuất phát ở <code>S₀</code> → đọc <code>1</code> sang <code>S₁</code> → đọc <code>1</code> sang <code>S<sub>(2×1+1) mod 3</sub> = S₀</code> → đọc <code>0</code> ở lại <code>S₀</code>! Hãy đi nốt 4 bit cuối <code>1, 0, 0, 1</code>!'],
    ['316-3', 2, 'Đổi <code>1101001₂</code> sang thập phân (<code>64 + 32 + 8 + 1 = 105</code>) hoặc dùng dấu hiệu chia hết cho 3 trong hệ nhị phân (tổng đan dấu các bit vì <code>2 = 3 − 1</code> có cùng số dư với <code>−1</code> khi chia cho 3, viết <code>2 ≡ −1 mod 3</code>) để kiểm tra chéo!'],
    ['405-3', 2, 'Xét <b>số dư khi chia cho 3</b> (<code>mod 3</code>): khi <code>p &gt; 3</code> là số nguyên tố thì <code>p</code> lẻ ⇒ <span class="m-inline">2<sup>p</sup> ≡ (−1)<sup>p</sup> = −1 (mod 3)</span> (tức chia 3 dư 2); đồng thời <code>p</code> không chia hết cho 3 nên <span class="m-inline">p² ≡ 1 (mod 3)</span> (chia 3 dư 1). Cộng hai số dư này lại (<code>2 + 1 = 3</code> chia hết cho 3)!'],
    ['409-1', 1, 'Ta có <span class="m-inline">2025 − 28 − 10 = 1987 ≤ n ≤ 2025</span>! Khoảng thử chỉ còn chưa tới 40 số! Bây giờ dùng <b>Vũ khí Đồng dư mod 9 (so sánh số dư khi chia cho 9)</b> để cắt đi 2/3 số ứng viên ngay lập tức: nhớ rằng mọi số đều có <b>cùng số dư khi chia cho 9</b> với tổng các chữ số của nó (<span class="m-inline">S(S(n)) ≡ S(n) ≡ n (mod 9)</span>)!'],
    ['409-1', 2, 'So sánh <b>số dư khi chia cho 9</b> (<code>mod 9</code>) ở hai vế: vế trái <span class="m-inline">n + S(n) + S(S(n)) ≡ 3n (mod 9)</span>, còn vế phải <code>2025</code> chia hết cho 9 (số dư <code>0</code>) ⇒ <span class="m-inline">3n ≡ 0 (mod 9) ⇔ n ⋮ 3</span>! Hãy kiểm tra các số chia hết cho 3 từ <code>1989</code> đến <code>2022</code> (chỉ có đúng 12 số!) để đếm đủ không sót nghiệm nào!'],
    ['410-3', 1, 'Tính thử <b>số dư khi chia cho 7</b> (<code>rₙ = aₙ mod 7</code>): <span class="m-inline">r₂ = 4(2) − 1 = 7 ≡ <b>0</b></span>! Tiếp tục: <span class="m-inline">r₃ ≡ 4(0) − 2 = −2 ≡ 5</span>; <span class="m-inline">r₄ ≡ 4(5) − 0 = 20 ≡ 6 ≡ −1</span>; <span class="m-inline">r₅ ≡ 4(6) − 5 = 19 ≡ 5 ≡ −2</span>! Nhìn cặp <span class="m-inline">(r₄, r₅) = (−1, −2)</span> ngược dấu hệt với <span class="m-inline">(r₀, r₁) = (1, 2)</span>!'],
    ['410-3', 2, 'Vì <span class="m-inline">(r₄, r₅) ≡ −(r₀, r₁) (mod 7)</span> nên cứ sau mỗi <b><code>4</code> chỉ số</b>, dãy <b>số dư khi chia cho 7</b> chỉ đảo dấu (chu kỳ đầy đủ dài <code>8</code>: <code>r₁..r₈ = 2, 0, 5, 6, 5, 0, 2, 1</code>)! Trong mỗi khối 4 số liên tiếp có mấy số chia hết cho 7 (số dư <code>0</code>)? Từ <code>1</code> đến <code>100</code> có bao nhiêu số như vậy?']
  ];
  modHintFixes.forEach(([key, idx, text]) => {
    const [idStr, exStr] = key.split('-');
    const p = byId[idStr];
    if (!p) return;
    const obj = exStr === '1' ? p : p['exam' + exStr];
    if (obj && Array.isArray(obj.hints) && obj.hints[idx] !== undefined) {
      obj.hints[idx] = text;
      if (idx === 0) obj.hintHtml = '<b>Gợi ý Socratic:</b> ' + text;
    }
  });

  // ==========================================================================
  // 10. V25 MỞ RỘNG CHIỀU SÂU TƯ DUY TOÁN – TIN CHO 6 CHUYÊN ĐỀ CONCISE MINDSET
  // ==========================================================================
  const richMindsetsV25 = {
    109: `<p><b>• Liên hệ Đồ họa Máy tính 3D, CAD &amp; Thị giác Robot:</b> Kỹ thuật quy đổi vật thể 3D thành 3 hình chiếu vuông góc 2D chính là chuẩn bản vẽ kỹ thuật <i>Gaspard Monge</i> và phép chiếu <i>Orthographic Camera</i> trong AutoCAD, Blender, Unity. Trong game khối vuông (Voxel như Minecraft), card đồ họa cũng dùng đúng định lý <i>khử mặt khuất (Back-face &amp; Occlusion Culling)</i> này để chỉ vẽ các mặt lộ ra ngoài ánh sáng, giúp tăng tốc độ dựng hình lên gấp hàng chục lần!</p>`,
    112: `<p><b>• Liên hệ Kiến trúc Máy tính &amp; Thao tác Bit (Bitmask / <code>popcount</code>):</b> Phép cân bằng bộ quả cân lũy thừa <code>{1, 2, 4, 8, 16, 32, 64}</code> chính là nền tảng vật lý của thanh ghi nhị phân trong mọi bộ vi xử lý hiện đại! Trong lập trình thi đấu USACO / Chuyên Tin (C++ &amp; Python), số quả cân tối thiểu để cân khối lượng <code>N</code> được CPU tính trong đúng <b>1 chu kỳ xung nhịp</b> bằng lệnh phần cứng đếm bit <code>1</code>: <code>__builtin_popcount(89) == 4</code> (hay <code>bin(89).count('1') == 4</code>), còn hệ cân tam phân đặt hai đĩa <code>{1, 3, 9, 27}</code> mở ra hệ cơ số <i>Tam phân cân bằng (Balanced Ternary)</i> cực kỳ tối ưu!</p>`,
    206: `<p><b>• Liên hệ Lý thuyết Đồ thị &amp; Tối ưu Tổ hợp (Tin học):</b> Bài toán lát Domino trên lưới bị khoét lỗ chính là bài toán tìm <b>Cặp ghép hoàn hảo trên Đồ thị hai phía (Bipartite Perfect Matching)</b>: mỗi ô Đen là một đỉnh bên trái, mỗi ô Trắng là một đỉnh bên phải, và mỗi quân Domino là một cạnh nối hai đỉnh kề nhau! Tô màu bất biến cho ta điều kiện cần để loại nhanh cấu hình vô nghiệm trong 1 giây, còn khi số lượng màu đã cân bằng, máy tính sử dụng <i>Định lý Cưới Hall</i> và thuật toán <i>Hopcroft–Karp</i> <code>O(E√V)</code> để tự động tìm cách lát gạch tối ưu!</p>`,
    307: `<p><b>• Liên hệ Quy hoạch động Chữ số Chuyên Tin (Digit DP) &amp; Phân hoạch Tập hợp:</b> Bí quyết chia tập chữ số <code>{1..9}</code> thành 4 rổ đôi một rời nhau nhờ phát hiện phần tử giao <code>{2}</code> (vừa chẵn vừa nguyên tố) là chuẩn mực của tư duy <i>Phân hoạch trạng thái sạch</i>. Khi độ dài mật khẩu tăng lên <code>L = 1000</code> chữ số trong đề thi HSG Tin học, ta chỉ cần chạy bảng quy hoạch động <code>dp[pos][cntEven][cntPrime]</code> trong thời gian tuyến tính <b><code>O(L)</code></b> là đếm chính xác tuyệt đối mà không bao giờ đếm trùng hay bỏ sót!</p>`,
    309: `<p><b>• Liên hệ Khoa học Máy tính Lý thuyết (Bài toán Thỏa mãn Ràng buộc Boole — SAT):</b> Bài toán xác định danh tính Hiệp sĩ (<code>T</code>) – Kẻ nói dối (<code>F</code>) quanh bàn tròn chính là phiên bản Olympiad của bài toán <b>SAT (Boolean Satisfiability — Định lý Cook–Levin)</b>! Cách ta chuyển câu nói của mỗi người thành các <i>mẫu cấm địa phương</i> (cấm <code>TT</code> và cấm <code>FFF</code>) giống hệt kỹ thuật biến đổi mệnh đề về dạng chuẩn hội <code>CNF</code> trong các bộ giải <i>SAT Solver</i> hiện đại dùng để kiểm chứng thiết kế vi mạch tỷ bóng bán dẫn của Intel/AMD và suy luận AI hình thức!</p>`,
    403: `<p><b>• Mở rộng Tổng quát Chuỗi k-Bậc &amp; Lý thuyết Mã hóa Kênh Truyền thông:</b> Phương pháp phân hoạch theo hậu tố kết thúc (<code>"...0"</code> và <code>"...01"</code>) mở rộng dễ dàng cho mọi bài toán đếm xâu cấm mẫu con: nếu cấm <code>"111"</code> (3 bit 1 liên tiếp), ta phân hoạch theo 3 đuôi <code>"...0"</code>, <code>"...01"</code>, <code>"...011"</code> để thu ngay dãy <b>Tribonacci</b> <span class="m-inline">T(n) = T(n−1) + T(n−2) + T(n−3)</span>! Đây chính là thuật toán cốt lõi tính dung lượng kênh truyền <i>Run-Length Limited (RLL)</i> trên đĩa từ, ổ cứng SSD và mã vạch quang học để ngăn hiện tượng trượt xung đồng hồ khi có quá nhiều bit giống nhau đi liền nhau!</p>`
  };
  Object.keys(richMindsetsV25).forEach(id => {
    if (byId[id]) byId[id].mindsetHtml = richMindsetsV25[id];
  });
})();
