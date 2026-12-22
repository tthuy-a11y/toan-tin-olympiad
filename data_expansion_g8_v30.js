/* ==========================================================================
   V30 — GRADE 8 EXPANSION PROBLEM DATABASE & FORMULA ENCYCLOPEDIA
   7 New Archetypes (IDs 317..323) × 4 Exams = 28 Deep Olympiad Modules
   Domains: Algebra (317, 318), Geometry (319, 320, 321), Computer Science (322, 323)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS || {
    frac: (a, b) => `<span class="m-frac"><span class="num">${a}</span><span class="den">${b}</span></span>`,
    binom: (n, k) => `<span class="m-binom"><span class="num">${n}</span><span class="den">${k}</span></span>`
  };

  window.EXPANSION_GRADE_8 = [
    // ========================================================================
    // ID 317 — ĐỊNH LÝ BÉZOUT, SƠ ĐỒ HORNER & HẰNG ĐẲNG THỨC BẬC 3
    // ========================================================================
    {
      id: 317,
      code: 'L8 • CĐ 17',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'alg',
      domainOrder: 2,
      domainIcon: '②',
      domainShort: 'Đại số & Cực trị',
      domainLabel: 'Trục 2: Đại Số, Dãy Số, Tỉ Lệ & Cực Trị',
      curriculumRank: 4.2,
      stars: 3,
      traditions: ['vn', 'us', 'ru_eu'],
      vizId: 'g8_poly_bezout_horner',
      topic: 'Phân tích đa thức, Định lý Bézout – Horner & a³ + b³ + c³ − 3abc',
      shortTitle: 'Định Lý Bézout, Horner & Hằng Đẳng Thức Bậc 3',
      exam: 'Đề HSG Toán 8 Việt Nam',
      title: 'Lớp 8 – Chuyên đề 17 (Đa thức): Định Lý Bézout, Đa Thức Dư & Sơ Đồ Horner',
      vizTitle: 'Mô Hình Định Lý Bézout: Ghép Hai Điểm Chốt (1; 4) & (3; 10) Thành Đường Thẳng Dư R(x)',
      vizGuideHtml: 'Thay đổi hệ số của đa thức ẩn <code>P(x)</code> trên bảng mô phỏng để thấy dù thương <code>Q(x)</code> biến đổi thế nào, đường thẳng dư <code>R(x) = ax + b</code> vẫn luôn bị khóa cứng qua hai điểm <code>(1; 4)</code> và <code>(3; 10)</code>.',
      statementHtml: `
        <p>Đa thức <code>P(x)</code> khi chia cho <code>x − 1</code> dư <code>4</code>, khi chia cho <code>x − 3</code> dư <code>10</code>. Gọi <code>R(x) = ax + b</code> là đa thức dư khi chia <code>P(x)</code> cho tích <code>(x − 1)(x − 3)</code>.</p>
        <p><b>Câu hỏi:</b> Tính giá trị của đa thức dư tại <code>x = 5</code>, tức tính <b><code>R(5)</code></b>.</p>
      `,
      answerPlaceholder: 'Nhập giá trị của R(5)...',
      acceptedAnswers: ['16'],
      hints: [
        'Theo Định lý Bézout, số dư của phép chia đa thức <code>P(x)</code> cho nhị thức <code>x − c</code> đúng bằng giá trị <code>P(c)</code>. Vậy hai giả thiết đầu bài cho biết <code>P(1)</code> và <code>P(3)</code> bằng bao nhiêu?',
        'Viết đẳng thức phép chia có dư: <code>P(x) = (x − 1)(x − 3)·Q(x) + ax + b</code>. Bạn nên thay những giá trị đặc biệt nào của <code>x</code> để cụm tích chứa đa thức thương <code>Q(x)</code> chưa biết tự động bằng <code>0</code>?',
        'Thay <code>x = 1</code> và <code>x = 3</code> vào đẳng thức trên để thu được hệ hai phương trình bậc nhất là <code>a + b = 4</code> và <code>3a + b = 10</code>, từ đó giải tìm <code>a, b</code> rồi tính <code>R(5) = 5a + b</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Viết <code>P(x) = (x − 1)(x − 3)·Q(x) + ax + b</code> rồi thay <code>x = 1</code> và <code>x = 3</code> để triệt tiêu toàn bộ thương <code>Q(x)</code> chưa biết!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Giống như chia số tự nhiên <code>17 = 5 × 3 + 2</code> (số dư luôn nhỏ hơn số chia), khi chia một đa thức <code>P(x)</code> cho đa thức bậc hai <code>(x − 1)(x − 3)</code>, ta luôn viết được <code>P(x) = (x − 1)(x − 3)·Q(x) + R(x)</code>, trong đó đa thức dư <code>R(x)</code> phải có bậc nhỏ hơn <code>2</code> nên có dạng bậc nhất <code>R(x) = ax + b</code>. Đặc biệt, nếu chia cho bậc nhất <code>x − c</code> thì dư là hằng số <code>r</code>: viết <code>P(x) = (x − c)·H(x) + r</code> rồi thay <code>x = c</code> ta thấy ngay <code>P(c) = 0 + r = r</code> (đó chính là nội dung của <i>Định lý Bézout</i>!).</li>
          <li><b>Câu hỏi mở đường:</b> Đề bài không hề cho công thức cụ thể của <code>P(x)</code> — nó có thể là đa thức bậc <code>2</code>, bậc <code>10</code> hay bậc <code>2026</code>! Nếu không biết <code>P(x)</code> thì làm sao đặt cột dọc chia đa thức để tìm dư?</li>
          <li><b>Chìa khóa mở bài toán:</b> Ta không cần biết thương <code>Q(x)</code> là gì, chỉ cần chọn đúng các "điểm mù" <code>x = 1</code> và <code>x = 3</code> làm cho nhân tử <code>(x − 1)(x − 3) = 0</code>. Ngay khoảnh khắc đó, <code>Q(x)</code> bị nhân với <code>0</code> và biến mất hoàn toàn, để lộ trực tiếp hai phương trình khóa chặt <code>a</code> và <code>b</code>!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định lý Bézout ★',
          title: 'Triệt tiêu đa thức thương Q(x) tại các nghiệm của số chia & Giải hệ hệ số bất định',
          bodyHtml: `
            <p><b>Bước 1 (Khai thác Định lý Bézout từ hai phép chia bậc nhất để chốt giá trị của <code>P(x)</code> tại hai điểm):</b> Trước hết, ta viết tường minh hai phép chia có dư cho nhị thức bậc nhất ở đề bài để hiểu rõ bản chất không cần học vẹt công thức:</p>
            <ul>
              <li>Vì <code>P(x)</code> chia cho <code>x − 1</code> dư <code>4</code>, tồn tại đa thức thương <code>Q<sub>1</sub>(x)</code> sao cho <code>P(x) = (x − 1)·Q<sub>1</sub>(x) + 4</code> với mọi <code>x</code>. Thay <code>x = 1</code> vào hai vế, cụm <code>(1 − 1)·Q<sub>1</sub>(1) = 0</code> biến mất, cho ta <code>P(1) = 4</code>.</li>
              <li>Tương tự, vì <code>P(x)</code> chia cho <code>x − 3</code> dư <code>10</code>, tồn tại đa thức thương <code>Q<sub>2</sub>(x)</code> sao cho <code>P(x) = (x − 3)·Q<sub>2</sub>(x) + 10</code> với mọi <code>x</code>. Thay <code>x = 3</code> vào hai vế, cụm <code>(3 − 3)·Q<sub>2</sub>(3) = 0</code> biến mất, cho ta <code>P(3) = 10</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Mọi đa thức <code>P(x)</code> thỏa mãn giả thiết đều đi qua hai giá trị cố định là <code>P(1) = 4</code> và <code>P(3) = 10</code>.</p>

            <p><b>Bước 2 (Thiết lập đẳng thức phép chia cho tích bậc hai và khử đa thức thương <code>Q(x)</code>):</b> Số chia <code>(x − 1)(x − 3) = x<sup>2</sup> − 4x + 3</code> là một đa thức bậc <code>2</code>, nên theo định lý phép chia có dư cho đa thức, đa thức dư <code>R(x)</code> có bậc tối đa là <code>1</code>, tức viết được dưới dạng <code>R(x) = ax + b</code> (với <code>a, b</code> là hai hằng số thực). Gọi <code>Q(x)</code> là đa thức thương, ta có đồng nhất thức đúng với mọi số thực <code>x</code>:</p>
            <div class="math-block">P(x) = (x − 1)(x − 3)·Q(x) + ax + b</div>
            <ul>
              <li>Thay <code>x = 1</code> vào đồng nhất thức trên: <code>P(1) = (1 − 1)(1 − 3)·Q(1) + a·1 + b = 0 + a + b</code>. Kết hợp với <code>P(1) = 4</code> ở Bước 1, ta thu được phương trình thứ nhất: <code>a + b = 4</code>.</li>
              <li>Thay <code>x = 3</code> vào đồng nhất thức trên: <code>P(3) = (3 − 1)(3 − 3)·Q(3) + a·3 + b = 0 + 3a + b</code>. Kết hợp với <code>P(3) = 10</code> ở Bước 1, ta thu được phương trình thứ hai: <code>3a + b = 10</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hai hệ số chưa biết <code>a, b</code> của đa thức dư bị khóa duy nhất bởi hệ hai phương trình <code>a + b = 4</code> và <code>3a + b = 10</code>.</p>

            <p><b>Bước 3 (Giải hệ phương trình tìm <code>a, b</code> và tính giá trị <code>R(5)</code>):</b> Lấy vế trừ vế của phương trình thứ hai cho phương trình thứ nhất để khử ẩn <code>b</code> từng bước rõ ràng:</p>
            <ul>
              <li>Phép trừ khử <code>b</code>: <code>(3a + b) − (a + b) = 10 − 4 ⇔ 2a = 6 ⇔ a = 6 ÷ 2 = 3</code>.</li>
              <li>Thế <code>a = 3</code> ngược lại phương trình <code>a + b = 4</code>: ta có <code>3 + b = 4 ⇔ b = 4 − 3 = 1</code>.</li>
              <li>Vậy đa thức dư duy nhất khi chia <code>P(x)</code> cho <code>(x − 1)(x − 3)</code> là <code>R(x) = 3x + 1</code>.</li>
              <li>Thay <code>x = 5</code> vào công thức của <code>R(x)</code>: <code>R(5) = 3 × 5 + 1 = 15 + 1 = 16</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Đa thức dư là <code>R(x) = 3x + 1</code> và giá trị cần tìm tại <code>x = 5</code> bằng <code>16</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng độc lập trên một đa thức cụ thể, ta chọn trường hợp thương <code>Q(x) = 1</code>, tức xét đa thức mẫu <code>P(x) = (x − 1)(x − 3) + 3x + 1 = x<sup>2</sup> − x + 4</code>. Kiểm tra trực tiếp phép chia: <code>P(x) = x<sup>2</sup> − x + 4 = (x − 1)x + 4</code> nên chia cho <code>x − 1</code> đúng là dư <code>4</code> ✓; mặt khác <code>P(x) = x<sup>2</sup> − x + 4 = (x − 3)(x + 2) + 10</code> nên chia cho <code>x − 3</code> đúng là dư <code>10</code> ✓; và khi chia cho <code>(x − 1)(x − 3)</code> thì phần dư là <code>R(x) = 3x + 1</code>, tại <code>x = 5</code> cho <code>R(5) = 3 × 5 + 1 = 16</code> ✓. Vậy đáp số chính xác là <b>16</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Nội suy Lagrange',
          title: 'Xây dựng trực tiếp đa thức dư R(x) không cần giải hệ phương trình',
          bodyHtml: `
            <p><b>Bước 1 (Ý tưởng ghép hai "công tắc bật – tắt" cơ sở Lagrange bậc nhất):</b> Ta cần tìm đa thức bậc nhất <code>R(x)</code> nhận giá trị bằng <code>4</code> tại <code>x = 1</code> và nhận giá trị bằng <code>10</code> tại <code>x = 3</code>. Thay vì đặt ẩn <code>a, b</code> rồi giải hệ, ta thiết kế hai phân thức bậc nhất đóng vai trò hai công tắc độc lập:</p>
            <ul>
              <li>Công tắc thứ nhất <code>L<sub>1</sub>(x) = (x − 3) ÷ (1 − 3)</code>: tại <code>x = 1</code> nó bằng <code>1</code>, còn tại <code>x = 3</code> nó tự tắt bằng <code>0</code>.</li>
              <li>Công tắc thứ hai <code>L<sub>2</sub>(x) = (x − 1) ÷ (3 − 1)</code>: tại <code>x = 3</code> nó bằng <code>1</code>, còn tại <code>x = 1</code> nó tự tắt bằng <code>0</code>.</li>
            </ul>
            <p><b>Bước 2 (Lắp công thức nội suy Lagrange cho <code>R(x)</code> và tính ngay tại <code>x = 5</code>):</b> Nhân công tắc thứ nhất với <code>P(1) = 4</code> rồi cộng công tắc thứ hai nhân <code>P(3) = 10</code>, ta thu được ngay đa thức bậc nhất duy nhất khớp cả hai mốc:</p>
            <div class="math-block">R(x) = 4 · ${frac('x − 3', '1 − 3')} + 10 · ${frac('x − 1', '3 − 1')} = −2(x − 3) + 5(x − 1) = 3x + 1</div>
            <p>Thậm chí không cần rút gọn ra <code>3x + 1</code>, ta có thể thay thẳng <code>x = 5</code> vào biểu thức công tắc: <code>R(5) = 4 · (5 − 3)/(−2) + 10 · (5 − 1)/2 = 4 · (−1) + 10 · 2 = −4 + 20 = 16</code>.</p>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử lại hai mốc gốc trên biểu thức <code>R(x) = −2(x − 3) + 5(x − 1)</code>: tại <code>x = 1</code> được <code>−2(−2) + 0 = 4</code>; tại <code>x = 3</code> được <code>0 + 5(2) = 10</code>. Mọi phép tính đều trùng khớp tuyệt đối với Cách 1 và cho kết quả <b>16</b>.</p>
          `
        },
        {
          tab: 'Cách 3: Bước nhảy cách đều',
          title: 'Tư duy cấp số cộng của hàm bậc nhất R(1), R(3), R(5) giải nhẩm trong 5 giây',
          bodyHtml: `
            <p><b>Bước 1 (Phát hiện ba mốc hoành độ <code>x = 1, 3, 5</code> cách đều nhau):</b> Từ đẳng thức <code>P(x) = (x − 1)(x − 3)·Q(x) + R(x)</code>, tại hai điểm <code>x = 1</code> và <code>x = 3</code> ta có <code>R(1) = P(1) = 4</code> và <code>R(3) = P(3) = 10</code>. Quan sát ba hoành độ xuất hiện trong bài là <code>x<sub>1</sub> = 1</code>, <code>x<sub>2</sub> = 3</code> và <code>x<sub>3</sub> = 5</code>: chúng lập thành một dãy cách đều với bước nhảy hoành độ không đổi <code>Δx = 3 − 1 = 5 − 3 = 2</code> đơn vị!</p>
            <p><b>Bước 2 (Áp dụng tính chất độ tăng không đổi của đa thức bậc nhất <code>R(x) = ax + b</code>):</b> Với mọi hàm bậc nhất <code>R(x) = ax + b</code>, khi biến số <code>x</code> tăng thêm một lượng cố định <code>Δx = 2</code> thì giá trị hàm luôn tăng thêm một lượng cố định <code>ΔR = 2a</code> (nói cách khác, <code>R(3)</code> là trung bình cộng của <code>R(1)</code> và <code>R(5)</code>):</p>
            <div class="math-block">R(5) − R(3) = R(3) − R(1) &nbsp;⇒&nbsp; R(5) = 2·R(3) − R(1) = 2 × 10 − 4 = 16</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhìn trực quan trên trục số: khi <code>x</code> bước từ <code>1</code> lên <code>3</code> (tăng <code>2</code> đơn vị), giá trị <code>R(x)</code> bước từ <code>4</code> lên <code>10</code> (tăng thêm <code>+6</code> đơn vị). Vậy khi <code>x</code> bước tiếp từ <code>3</code> lên <code>5</code> (cũng tăng <code>2</code> đơn vị), giá trị <code>R(x)</code> bắt buộc tăng thêm <code>+6</code> đơn vị nữa: <code>10 + 6 = 16</code>. Kiểm chứng chéo cả ba phương pháp đều hội tụ về đáp số <b>16</b>.</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Ngộ nhận P(5) cũng bằng R(5), hoặc giả sử đa thức dư R(x) chỉ là hằng số!</div>Rất nhiều học sinh viết sai <code>P(x) = (x − 1)(x − 3)·Q(x) + r</code> (tưởng số dư là một số thực <code>r</code> không chứa <code>x</code>) dẫn tới hệ vô nghiệm <code>r = 4</code> và <code>r = 10</code>! Hãy nhớ quy tắc bậc: chia cho đa thức bậc <code>2</code> thì dư phải có dạng bậc <code>≤ 1</code> là <code>R(x) = ax + b</code>. Ngược lại, cũng đừng viết nhầm <code>P(5) = 16</code>: tại <code>x = 5</code> thì <code>(5 − 1)(5 − 3) = 8 ≠ 0</code> nên <code>P(5) = 8·Q(5) + 16</code> phụ thuộc vào thương <code>Q(5)</code>, chỉ có riêng đa thức dư <code>R(5) = 16</code> là bất biến!`,
      mindsetHtml: `
        <p>• <b>Tổng quát hóa lên chia cho tích <code>n</code> nhân tử bậc nhất:</b> Nếu biết giá trị của <code>P(x)</code> tại <code>n</code> điểm phân biệt <code>x<sub>1</sub>, x<sub>2</sub>, ..., x<sub>n</sub></code>, thì đa thức dư khi chia <code>P(x)</code> cho tích <code>(x − x<sub>1</sub>)···(x − x<sub>n</sub>)</code> là đa thức nội suy bậc <code>≤ n − 1</code> hoàn toàn xác định duy nhất (chính là phiên bản Đa thức của <i>Định lý Thặng dư Trung Hoa — CRT</i>!).</p>
        <p>• <b>Liên hệ Khoa học Máy tính (Mã sửa lỗi Reed–Solomon &amp; Chia sẻ bí mật Shamir):</b> Chính nguyên lý "<code>k</code> điểm khóa chặt duy nhất một đa thức bậc <code>k − 1</code>" được dùng để tạo mã QR (dù rách mất 30% góc hình vẫn khôi phục nguyên vẹn dữ liệu) và chia khóa mật mã ngân hàng cho nhiều quản trị viên!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>R(5) = 16</b>. Áp dụng Định lý Bézout có <code>P(1) = 4</code> và <code>P(3) = 10</code>; thay vào phép chia <code>P(x) = (x − 1)(x − 3)Q(x) + ax + b</code> thu được hệ <code>a + b = 4</code>, <code>3a + b = 10</code>, giải ra <code>R(x) = 3x + 1</code> nên <code>R(5) = 16</code>.',
      answerCalcHtml: 'Từ <code>P(1) = 4</code> và <code>P(3) = 10</code> suy ra hệ <code>a + b = 4</code> và <code>3a + b = 10</code>; trừ vế tìm được <code>a = 3, b = 1</code>, vậy <code>R(5) = 3 × 5 + 1 =</code> <b>16</b>.',
      answerVerifyHtml: 'Thử lại với đa thức mẫu <code>P(x) = (x − 1)(x − 3) + 3x + 1 = x<sup>2</sup> − x + 4</code>: ta có <code>P(1) = 4</code>, <code>P(3) = 10</code>, phần dư <code>R(x) = 3x + 1</code> tại <code>x = 5</code> bằng <code>16</code> khớp 100%.',

      exam2: {
        title: 'Đề 2 (HSG Toán 8 & AMC 10): Nhẩm Nghiệm Ước Hệ Số Tự Do & Sơ Đồ Horner Bậc 4',
        exam: 'HSG Toán 8 & AMC 10',
        twistSummary: 'Chuyển từ tìm đa thức dư sang phân tích trọn vẹn đa thức bậc 4 bằng Định lý nghiệm hữu tỉ kết hợp Sơ đồ chia nhanh Horner (hoặc đặt ẩn phụ cấu trúc ẩn).',
        statementHtml: `
          <p>Cho phương trình đa thức bậc bốn với hệ số nguyên:</p>
          <div class="math-block">x<sup>4</sup> − 2x<sup>3</sup> − 7x<sup>2</sup> + 8x + 12 = 0</div>
          <p><b>Câu hỏi:</b> Tìm <b>tổng bình phương tất cả các nghiệm</b> của phương trình đã cho.</p>
        `,
        answerPlaceholder: 'Nhập tổng bình phương các nghiệm...',
        acceptedAnswers: ['18'],
        hints: [
          'Với đa thức hệ số nguyên có hệ số bậc cao nhất bằng <code>1</code>, mọi nghiệm nguyên (nếu có) đều phải là <b>ước nguyên của hệ số tự do <code>12</code></b> (gồm <code>±1, ±2, ±3, ±4, ±6, ±12</code>). Hãy thử thay <code>x = −1</code> và <code>x = 2</code> vào vế trái!',
          'Khi biết <code>x = −1</code> là nghiệm, theo Định lý Bézout đa thức chắc chắn chia hết cho nhân tử <code>(x + 1)</code>! Hãy dùng Sơ đồ Horner (nhân ngang cộng chéo) hoặc tách nhóm để hạ từ bậc 4 xuống bậc 3 rồi bậc 2.',
          'Sau khi phân tích hoàn chỉnh thành 4 nhân tử bậc nhất để tìm đủ 4 nghiệm thực, hãy bình phương từng nghiệm rồi cộng lại (và nhớ đối chiếu bằng hệ thức tổng – tích!).'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Thử các ước nguyên nhỏ của <code>12</code> như <code>x = −1</code> và <code>x = 2</code>; mỗi nghiệm <code>x = c</code> tìm được cho phép tách ngay một nhân tử <code>(x − c)</code> bằng sơ đồ Horner!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hệ quả cốt lõi của Định lý Bézout là: đa thức <code>P(x)</code> chia hết cho <code>(x − c)</code> khi và chỉ khi <code>P(c) = 0</code> (tức <code>c</code> là một nghiệm của <code>P(x) = 0</code>). Hơn nữa, nếu phương trình <code>x<sup>4</sup> + ··· + 12 = 0</code> có nghiệm nguyên <code>c</code>, thì khi chuyển vế <code>c(c<sup>3</sup> − 2c<sup>2</sup> − 7c + 8) = −12</code>, ta thấy ngay <code>−12</code> chia hết cho <code>c</code> — nghĩa là chỉ cần dò nghiệm nguyên trong tập các ước của <code>12</code>! Còn <i>Sơ đồ Horner</i> là bảng "nhân ngang – cộng chéo" giúp chia <code>P(x)</code> cho <code>(x − c)</code> chỉ trong một dòng tính nhẩm.</li>
            <li><b>Câu hỏi mở đường:</b> Học sinh lớp 8 chưa có công thức giải tổng quát phương trình bậc 4, và nếu nhóm hạng tử mò mẫm ngẫu nhiên rất dễ rơi vào ngõ cụt. Ngoài ra, liệu có được dùng thẳng công thức Viète bậc 4 để tính tổng bình phương mà không giải nghiệm không? Không nên! Vì nếu phương trình có nghiệm vô nghiệm thực thì sao? Phải phân tích nhân tử để xác nhận toàn bộ 4 nghiệm đều là nghiệm thực!</li>
            <li><b>Chìa khóa mở bài toán:</b> Nhẩm nhanh ước nhỏ của <code>12</code> thấy <code>P(−1) = 0</code> và <code>P(2) = 0</code>, hạ bậc liên tiếp bằng sơ đồ Horner đưa thẳng về tích 4 nhị thức bậc nhất cực gọn!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Dò nghiệm nguyên từ ước của hệ số tự do <code>12</code> và áp dụng Định lý Bézout):</b> Đặt <code>P(x) = x<sup>4</sup> − 2x<sup>3</sup> − 7x<sup>2</sup> + 8x + 12</code>. Vì <code>P(x)</code> có các hệ số đều nguyên và hệ số cao nhất bằng <code>1</code>, mọi nghiệm nguyên của <code>P(x) = 0</code> phải là ước của <code>12</code>, tức thuộc tập <code>{±1, ±2, ±3, ±4, ±6, ±12}</code>. Ta thử từ các giá trị có giá trị tuyệt đối nhỏ nhất:</p>
          <ul>
            <li>Thử tại <code>x = 1</code>: <code>P(1) = 1 − 2 − 7 + 8 + 12 = 12 ≠ 0</code> (loại).</li>
            <li>Thử tại <code>x = −1</code>: <code>P(−1) = (−1)<sup>4</sup> − 2(−1)<sup>3</sup> − 7(−1)<sup>2</sup> + 8(−1) + 12 = 1 + 2 − 7 − 8 + 12 = 0</code> ⇒ <b><code>x = −1</code> là một nghiệm!</b></li>
          </ul>
          <p>Theo hệ quả Định lý Bézout, vì <code>P(−1) = 0</code> nên đa thức <code>P(x)</code> chắc chắn chia hết cho nhị thức <code>x − (−1) = x + 1</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Phát hiện nghiệm đầu tiên <code>x = −1</code>, tách được nhân tử mở khóa <code>(x + 1)</code> để hạ phương trình từ bậc <code>4</code> xuống bậc <code>3</code>.</p>

          <p><b>Bước 2 (Thực hiện Sơ đồ Horner hạ bậc xuống đa thức bậc 3 rồi phân tích trọn vẹn thành 4 nhân tử):</b> Dãy hệ số đầy đủ của <code>P(x)</code> theo bậc giảm dần là <code>[1, −2, −7, 8, 12]</code>. Áp dụng quy tắc Horner "hạ đầu, nhân nghiệm <code>c = −1</code> rồi cộng chéo hệ số kế tiếp":</p>
          <ul>
            <li>Hệ số bậc 3 của thương: hạ thẳng <code>b<sub>3</sub> = 1</code>.</li>
            <li>Hệ số bậc 2 của thương: <code>b<sub>2</sub> = (−1) × 1 + (−2) = −3</code>.</li>
            <li>Hệ số bậc 1 của thương: <code>b<sub>1</sub> = (−1) × (−3) + (−7) = 3 − 7 = −4</code>.</li>
            <li>Hệ số tự do của thương: <code>b<sub>0</sub> = (−1) × (−4) + 8 = 4 + 8 = 12</code>; bước kiểm tra dư cuối: <code>(−1) × 12 + 12 = 0</code> (chia hết khít!).</li>
          </ul>
          <p>Do đó <code>P(x) = (x + 1)(x<sup>3</sup> − 3x<sup>2</sup> − 4x + 12)</code>. Quan sát đa thức thương bậc ba <code>x<sup>3</sup> − 3x<sup>2</sup> − 4x + 12</code>, bốn hệ số có tỉ lệ tuyệt đẹp <code>1 : (−3) = (−4) : 12</code> nên ta đặt nhân tử chung theo hai nhóm đôi và dùng hằng đẳng thức hiệu hai bình phương <code>x<sup>2</sup> − 4 = (x − 2)(x + 2)</code>:</p>
          <div class="math-block">x<sup>3</sup> − 3x<sup>2</sup> − 4x + 12 = x<sup>2</sup>(x − 3) − 4(x − 3) = (x − 3)(x<sup>2</sup> − 4) = (x − 3)(x − 2)(x + 2)</div>
          <p>✅ <b>Chốt Bước 2:</b> Phương trình bậc bốn tương đương hoàn toàn với phương trình tích <code>(x + 1)(x − 3)(x − 2)(x + 2) = 0</code>.</p>

          <p><b>Bước 3 (Liệt kê đầy đủ các nghiệm và tính tổng bình phương):</b> Tích bốn nhị thức bằng <code>0</code> khi và chỉ khi ít nhất một nhân tử bằng <code>0</code>, cho ta đúng <code>4</code> nghiệm thực đôi một phân biệt:</p>
          <ul>
            <li><code>x + 2 = 0 ⇔ x<sub>1</sub> = −2</code> &nbsp;⇒&nbsp; bình phương là <code>(−2)<sup>2</sup> = 4</code>.</li>
            <li><code>x + 1 = 0 ⇔ x<sub>2</sub> = −1</code> &nbsp;⇒&nbsp; bình phương là <code>(−1)<sup>2</sup> = 1</code>.</li>
            <li><code>x − 2 = 0 ⇔ x<sub>3</sub> = 2</code> &nbsp;&nbsp;⇒&nbsp; bình phương là <code>2<sup>2</sup> = 4</code>.</li>
            <li><code>x − 3 = 0 ⇔ x<sub>4</sub> = 3</code> &nbsp;&nbsp;⇒&nbsp; bình phương là <code>3<sup>2</sup> = 9</code>.</li>
          </ul>
          <p>Cộng bốn bình phương lại: <code>S = 4 + 1 + 4 + 9 = 18</code>.</p>
          <p>✅ <b>Chốt Bước 3:</b> Phương trình có đủ <code>4</code> nghiệm thực <code>{−2, −1, 2, 3}</code> với tổng bình phương bằng <code>18</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại các nghiệm chưa thử trực tiếp vào <code>P(x)</code>: tại <code>x = 2</code> có <code>16 − 16 − 28 + 16 + 12 = 0</code> ✓; tại <code>x = −2</code> có <code>16 + 16 − 28 − 16 + 12 = 0</code> ✓; tại <code>x = 3</code> có <code>81 − 54 − 63 + 24 + 12 = 0</code> ✓. Đồng thời kiểm tra tích bốn nghiệm <code>(−2)(−1)(2)(3) = 12</code> khớp hệ số tự do và tổng bốn nghiệm <code>−2 − 1 + 2 + 3 = 2</code> khớp đối số của hệ số bậc ba <code>−(−2) = 2</code>. Vậy tổng bình phương tất cả các nghiệm bằng <b>18</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phát hiện cấu trúc đối xứng ẩn bằng cách hoàn thành bình phương hai hạng tử đầu):</b> Không cần nhẩm bất kỳ nghiệm nào, hãy nhìn vào hai hạng tử bậc cao nhất <code>x<sup>4</sup> − 2x<sup>3</sup></code>: đây chính là hai số hạng đầu của bình phương <code>(x<sup>2</sup> − x)<sup>2</sup> = x<sup>4</sup> − 2x<sup>3</sup> + x<sup>2</sup></code>! Ta tách <code>−7x<sup>2</sup> = +x<sup>2</sup> − 8x<sup>2</sup></code> để làm lộ diện ẩn phụ <code>t = x<sup>2</sup> − x</code>:</p>
          <div class="math-block">(x<sup>4</sup> − 2x<sup>3</sup> + x<sup>2</sup>) − 8(x<sup>2</sup> − x) + 12 = 0 &nbsp;⇔&nbsp; (x<sup>2</sup> − x)<sup>2</sup> − 8(x<sup>2</sup> − x) + 12 = 0</div>
          <p><b>Bước 2 (Giải phương trình bậc hai theo ẩn phụ <code>t = x<sup>2</sup> − x</code>):</b> Đặt <code>t = x<sup>2</sup> − x</code>, phương trình trở thành <code>t<sup>2</sup> − 8t + 12 = 0 ⇔ (t − 2)(t − 6) = 0</code>, tách thành hai nhánh bậc hai rất nhẹ nhàng:</p>
          <ul>
            <li><b>Nhánh 1 (<code>t = 2</code>):</b> <code>x<sup>2</sup> − x − 2 = 0 ⇔ (x − 2)(x + 1) = 0</code>, cho hai nghiệm thực phân biệt <code>x = 2</code> và <code>x = −1</code>.</li>
            <li><b>Nhánh 2 (<code>t = 6</code>):</b> <code>x<sup>2</sup> − x − 6 = 0 ⇔ (x − 3)(x + 2) = 0</code>, cho hai nghiệm thực phân biệt <code>x = 3</code> và <code>x = −2</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng đồng nhất thức Newton – Viète):</b> Vì cả <code>4</code> nghiệm <code>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub></code> của đa thức bậc bốn đều đã được chứng minh là số thực phân biệt, ta còn có thể kiểm chứng nhanh tổng bình phương qua hệ số đa thức gốc <code>x<sup>4</sup> − 2x<sup>3</sup> − 7x<sup>2</sup> + ···</code>: tổng các nghiệm là <code>σ<sub>1</sub> = 2</code> và tổng các tích đôi là <code>σ<sub>2</sub> = −7</code>, suy ra <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + x<sub>3</sub><sup>2</sup> + x<sub>4</sub><sup>2</sup> = σ<sub>1</sub><sup>2</sup> − 2σ<sub>2</sub> = 2<sup>2</sup> − 2(−7) = 4 + 14 = 18</code>, khớp 100% với <code>4 + 1 + 4 + 9 =</code> <b>18</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy dùng tắt công thức Viète σ₁² − 2σ₂ mà không kiểm tra nghiệm thực!</div>Trong các kỳ thi AMC 10 và HSG Toán 8–9, nếu đề hỏi "tổng bình phương các nghiệm <b>thực</b>" của <code>(x² − 2)(x² + 5) = x⁴ + 3x² − 10 = 0</code>, ai bấm máy công thức <code>0² − 2(3) = −6</code> sẽ sập bẫy ngay vì nhân tử <code>x² + 5 = 0</code> vô nghiệm thực! Luôn phải phân tích nhân tử như Cách 1 hoặc Cách 2 để kiểm chứng từng nhân tử bậc hai đều có <code>Δ ≥ 0</code> rồi mới kết luận!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>18</b>. Phân tích đa thức bằng sơ đồ Horner (hoặc đặt ẩn phụ <code>t = x<sup>2</sup> − x</code>) được <code>(x + 2)(x + 1)(x − 2)(x − 3) = 0</code>, cho bốn nghiệm thực <code>−2, −1, 2, 3</code> có tổng bình phương <code>4 + 1 + 4 + 9 = 18</code>.',
        answerCalcHtml: 'Phân tích <code>x<sup>4</sup> − 2x<sup>3</sup> − 7x<sup>2</sup> + 8x + 12 = (x + 2)(x + 1)(x − 2)(x − 3) = 0</code>, thu được tổng bình phương <code>(−2)<sup>2</sup> + (−1)<sup>2</sup> + 2<sup>2</sup> + 3<sup>2</sup> =</code> <b>18</b>.',
        answerVerifyHtml: 'Kiểm chứng chéo qua hệ thức Viète sau khi xác nhận đủ 4 nghiệm thực phân biệt: <code>σ<sub>1</sub><sup>2</sup> − 2σ<sub>2</sub> = 2<sup>2</sup> − 2 × (−7) = 4 + 14 = 18</code> khớp tuyệt đối.'
      },

      exam3: {
        title: 'Đề 3 (HSG Toán 8–9 & AMC 10): Hằng Đẳng Thức Gauss a³ + b³ + c³ = 3abc Khi a + b + c = 0',
        exam: 'HSG Toán 8–9 & AMC 10 (a³+b³+c³ = 3abc)',
        twistSummary: 'Quy đồng mẫu thức đối xứng 3 biến để kích hoạt bổ đề kinh điển bậc ba: khi a + b + c = 0 thì a³ + b³ + c³ = 3abc.',
        statementHtml: `
          <p>Cho ba số thực <b>khác 0</b> là <code>a, b, c</code> thỏa mãn điều kiện tổng bằng không: <code>a + b + c = 0</code>.</p>
          <p><b>Câu hỏi:</b> Tính giá trị của biểu thức phân thức đối xứng:</p>
          <div class="math-block">M = ${frac('a<sup>2</sup>', 'bc')} + ${frac('b<sup>2</sup>', 'ca')} + ${frac('c<sup>2</sup>', 'ab')}</div>
        `,
        answerPlaceholder: 'Nhập giá trị của biểu thức M...',
        acceptedAnswers: ['3'],
        hints: [
          'Nhìn ba mẫu thức <code>bc</code>, <code>ca</code> và <code>ab</code>: mẫu thức chung gọn nhất của cả ba phân thức chính là tích <code>abc</code> (hợp lệ vì <code>a, b, c ≠ 0</code>). Khi quy đồng về mẫu <code>abc</code>, tử thức xuất hiện tổng quen thuộc nào?',
          'Sau khi quy đồng, bạn thu được <code>M = (a³ + b³ + c³) / (abc)</code>. Làm sao dùng giả thiết <code>a + b + c = 0</code> (tức <code>a + b = −c</code>) để biến đổi tổng ba lập phương <code>a³ + b³ + c³</code> thành một tích chứa <code>abc</code>?',
          'Áp dụng <code>a³ + b³ = (a + b)³ − 3ab(a + b)</code> rồi thay <code>a + b = −c</code> vào: bạn sẽ chứng minh được từ gốc đẳng thức vàng <code>a³ + b³ + c³ = 3abc</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Quy đồng ba phân thức về mẫu chung <code>abc</code> để đưa tử thức về <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup></code>, rồi thay <code>a + b = −c</code> vào hằng đẳng thức lập phương của một tổng!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Biểu thức <code>M</code> được gọi là <i>phân thức đối xứng ba biến</i> vì nếu ta đổi chỗ bất kỳ hai chữ nào trong <code>a, b, c</code> thì biểu thức vẫn giữ nguyên không đổi. Hằng đẳng thức lập phương của một tổng ở lớp 8 cho biết <code>(a + b)<sup>3</sup> = a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup> = a<sup>3</sup> + b<sup>3</sup> + 3ab(a + b)</code>, chuyển vế sang ta luôn có công thức gom hai lập phương cực lợi hại: <code>a<sup>3</sup> + b<sup>3</sup> = (a + b)<sup>3</sup> − 3ab(a + b)</code>.</li>
            <li><b>Câu hỏi mở đường:</b> Nhiều bạn thấy có tới <code>3</code> ẩn <code>a, b, c</code> nhưng chỉ có duy nhất <code>1</code> phương trình <code>a + b + c = 0</code> nên hoang mang tưởng không đủ dữ kiện để giải từng ẩn! Thực ra ta không tìm từng số <code>a, b, c</code>, vì khi rút gọn thì tích <code>abc</code> ở tử và mẫu sẽ tự triệt tiêu sạch sẽ!</li>
            <li><b>Chìa khóa mở bài toán:</b> Quy đồng mẫu chung <code>abc</code> sẽ gom ba phân thức rời rạc về đúng tỷ số <code>(a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup>) ÷ (abc)</code>, kích hoạt trực tiếp bổ đề <code>a + b + c = 0 ⇒ a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm tra điều kiện xác định và quy đồng mẫu thức chung <code>abc</code>):</b> Đề bài cho rõ cả ba số thực <code>a, b, c</code> đều khác <code>0</code>, nên các tích ở mẫu <code>bc ≠ 0</code>, <code>ca ≠ 0</code>, <code>ab ≠ 0</code> và mẫu thức chung <code>abc ≠ 0</code> đều hoàn toàn xác định. Ta nhân cả tử và mẫu của phân thức thứ nhất với <code>a</code>, phân thức thứ hai với <code>b</code>, và phân thức thứ ba với <code>c</code>:</p>
          <div class="math-block">M = ${frac('a<sup>2</sup> · a', 'bc · a')} + ${frac('b<sup>2</sup> · b', 'ca · b')} + ${frac('c<sup>2</sup> · c', 'ab · c')} = ${frac('a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup>', 'abc')}</div>
          <p>✅ <b>Chốt Bước 1:</b> Giá trị biểu thức <code>M</code> được thu gọn về thương số đối xứng <code>(a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup>) ÷ (abc)</code>.</p>

          <p><b>Bước 2 (Chứng minh từ gốc bổ đề <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code> khi <code>a + b + c = 0</code>):</b> Trong bài thi tự luận HSG Toán 8, ta không nên áp đặt công thức có sẵn mà cần chứng minh tường minh từng dòng từ hằng đẳng thức SGK. Từ giả thiết <code>a + b + c = 0</code>, chuyển <code>c</code> sang vế phải ta có <code>a + b = −c</code>. Mặt khác, từ khai triển <code>(a + b)<sup>3</sup> = a<sup>3</sup> + b<sup>3</sup> + 3ab(a + b)</code>, suy ra <code>a<sup>3</sup> + b<sup>3</sup> = (a + b)<sup>3</sup> − 3ab(a + b)</code>. Cộng thêm <code>c<sup>3</sup></code> vào hai vế rồi thế <code>a + b = −c</code>:</p>
          <ul>
            <li>Thế vào biểu thức lập phương: <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = [(a + b)<sup>3</sup> − 3ab(a + b)] + c<sup>3</sup> = (−c)<sup>3</sup> − 3ab(−c) + c<sup>3</sup></code>.</li>
            <li>Vì lũy thừa bậc lẻ của số đối bằng đối của lũy thừa: <code>(−c)<sup>3</sup> = −c<sup>3</sup></code>, còn tích hai dấu trừ <code>−3ab(−c) = +3abc</code>.</li>
            <li>Gom các hạng tử đồng dạng: <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = −c<sup>3</sup> + 3abc + c<sup>3</sup> = (−c<sup>3</sup> + c<sup>3</sup>) + 3abc = 3abc</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Với mọi bộ ba số thực thỏa mãn <code>a + b + c = 0</code>, tổng ba lập phương <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup></code> luôn bằng đúng <code>3abc</code>.</p>

          <p><b>Bước 3 (Thay bổ đề vào phân thức và rút gọn tích <code>abc ≠ 0</code>):</b> Đưa kết quả <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code> ở Bước 2 lắp trực tiếp vào tử thức của <code>M</code> ở Bước 1:</p>
          <ul>
            <li>Ta có: <code>M = (3abc) ÷ (abc)</code>.</li>
            <li>Vì <code>a ≠ 0, b ≠ 0, c ≠ 0</code> nên tích <code>abc ≠ 0</code>, phép giản ước cả tử và mẫu cho <code>abc</code> là hoàn toàn hợp lệ và cho ngay hằng số <code>M = 3</code> (không phụ thuộc vào độ lớn cụ thể của <code>a, b, c</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Rút gọn hợp lệ nhân tử chung <code>abc ≠ 0</code> cho kết quả bất biến <code>M = 3</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Chọn hai bộ số thực khác <code>0</code> bất kỳ có tổng bằng <code>0</code> để thử trực tiếp vào đề gốc chưa biến đổi: (1) Với <code>a = 1, b = 2, c = −3</code> (tổng <code>1 + 2 − 3 = 0</code>), ta tính <code>M = 1<sup>2</sup>/(2 × (−3)) + 2<sup>2</sup>/((−3) × 1) + (−3)<sup>2</sup>/(1 × 2) = −1/6 − 4/3 + 9/2 = (−1 − 8 + 27)/6 = 18/6 = 3</code> ✓; (2) Với <code>a = 1, b = 1, c = −2</code>, ta tính <code>M = 1/(−2) + 1/(−2) + 4/1 = −1 + 4 = 3</code> ✓. Vậy giá trị của biểu thức <code>M</code> luôn bằng <b>3</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp khử trực tiếp một biến <code>c = −(a + b)</code> không cần nhớ hằng đẳng thức bậc 3):</b> Nếu trong phòng thi bạn quên mất bổ đề <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code>, bạn vẫn giải trọn vẹn bằng kỹ thuật khử ẩn cơ bản nhất: rút <code>c = −(a + b)</code> từ giả thiết <code>a + b + c = 0</code> rồi thế vào hai phân thức đầu tiên và phân thức cuối cùng.</p>
          <p><b>Bước 2 (Gom hai phân thức đầu có nhân tử <code>c</code> ở mẫu rồi cộng với phân thức thứ ba):</b> Quy đồng riêng hai phân thức đầu <code>a<sup>2</sup>/(bc) + b<sup>2</sup>/(ca) = (a<sup>3</sup> + b<sup>3</sup>)/(abc)</code>, dùng hằng đẳng thức tổng hai lập phương <code>a<sup>3</sup> + b<sup>3</sup> = (a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)</code> rồi thay <code>a + b = −c</code> và <code>c<sup>2</sup> = (a + b)<sup>2</sup></code>:</p>
          <div class="math-block">M = ${frac('(−c)(a<sup>2</sup> − ab + b<sup>2</sup>)', 'abc')} + ${frac('(a + b)<sup>2</sup>', 'ab')} = ${frac('−a<sup>2</sup> + ab − b<sup>2</sup> + a<sup>2</sup> + 2ab + b<sup>2</sup>', 'ab')} = ${frac('3ab', 'ab')} = 3</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo qua Hằng đẳng thức Gauss tổng quát):</b> Hằng đẳng thức Gauss đầy đủ cho mọi <code>a, b, c</code> là <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> − 3abc = (a + b + c)(a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> − ab − bc − ca)</code>. Khi nhân tử <code>a + b + c = 0</code>, toàn bộ vế phải bằng <code>0</code> kéo theo <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code>. Đối chiếu với phép thế trực tiếp ở Bước 2, cả hai hướng đi đều khẳng định chắc chắn <code>M =</code> <b>3</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chiều ngược của hằng đẳng thức Gauss: a³ + b³ + c³ = 3abc KHÔNG suy ra duy nhất a + b + c = 0!</div>Ở bài này đề cho chiều thuận <code>a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc</code> (luôn đúng 100%). Nhưng trong các bài giải phương trình nâng cao có dạng <code>X³ + Y³ + Z³ = 3XYZ</code>, nếu chỉ giải <code>X + Y + Z = 0</code> bạn sẽ <b>bỏ sót một họ nghiệm cực lớn là <code>X = Y = Z</code></b>! Vì <code>a² + b² + c² − ab − bc − ca = [(a − b)² + (b − c)² + (c − a)²] / 2 = 0 ⇔ a = b = c</code>!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>M = 3</b>. Quy đồng mẫu thức chung <code>abc ≠ 0</code> đưa biểu thức về <code>M = (a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup>)/(abc)</code>; từ <code>a + b + c = 0</code> suy ra <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code>, rút gọn cho <code>abc</code> thu được <code>M = 3</code>.',
        answerCalcHtml: 'Quy đồng <code>M = (a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup>)/(abc)</code>; thế <code>c = −(a + b)</code> được <code>a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</code>, giản ước <code>abc ≠ 0</code> ra <b>3</b>.',
        answerVerifyHtml: 'Thử bộ số cụ thể <code>(a, b, c) = (1, 2, −3)</code> thỏa <code>a + b + c = 0</code>: <code>M = 1/(−6) + 4/(−3) + 9/2 = (−1 − 8 + 27)/6 = 18/6 = 3</code> khớp 100%.'
      },

      exam4: {
        title: 'Đề 4 (HSG Toán 8 & AIME): Điều Kiện Chia Hết Hoàn Toàn Của Đa Thức Bậc 4 & Điểm Chốt P(1) = 0',
        exam: 'HSG Toán 8 & AIME',
        twistSummary: 'Phân tích số chia x² − 3x + 2 = (x − 1)(x − 2) để biến phép chia hết đa thức bậc 4 thành điều kiện nghiệm kép P(1) = P(2) = 0, đồng thời phát hiện lối tắt P(1) lộ trực tiếp a + b!',
        statementHtml: `
          <p>Cho đa thức bậc bốn <code>P(x) = x<sup>4</sup> − 3x<sup>3</sup> + ax + b</code> (với <code>a, b</code> là hai hằng số thực). Biết rằng <code>P(x)</code> <b>chia hết hoàn toàn</b> cho đa thức bậc hai <code>x<sup>2</sup> − 3x + 2</code>.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của tổng <b><code>a + b</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tổng a + b...',
        acceptedAnswers: ['2'],
        hints: [
          'Hãy phân tích đa thức chia <code>x² − 3x + 2</code> thành tích hai nhị thức bậc nhất trước! Tách <code>−3x = −x − 2x</code> ta được hai nhân tử nào?',
          'Vì <code>x² − 3x + 2 = (x − 1)(x − 2)</code>, phép chia hết có nghĩa là <code>P(x) = (x − 1)(x − 2)·Q(x)</code> (đa thức dư bằng <code>0</code>!). Vậy khi thay <code>x = 1</code> và <code>x = 2</code> vào <code>P(x)</code>, kết quả phải bằng bao nhiêu?',
          'Để ý điều kỳ diệu khi thay <code>x = 1</code> vào <code>P(x) = x⁴ − 3x³ + ax + b = 0</code>: tổng các hệ số chứa trực tiếp cụm <code>a + b</code>! Nhưng hãy giải nốt <code>P(2) = 0</code> tìm hẳn <code>a, b</code> để kiểm chứng đa thức thực sự tồn tại!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Phân tích số chia <code>x<sup>2</sup> − 3x + 2 = (x − 1)(x − 2)</code>; điều kiện chia hết tương đương <code>P(1) = 0</code> và <code>P(2) = 0</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Đa thức <code>P(x)</code> gọi là <i>chia hết hoàn toàn</i> cho đa thức <code>D(x)</code> nghĩa là phép chia có đa thức dư bằng <code>0</code> tại mọi <code>x</code>, tức tồn tại đa thức thương <code>Q(x)</code> sao cho <code>P(x) = D(x)·Q(x)</code>. Từ đó suy ra một nguyên lý vàng: <i>mọi nghiệm của đa thức chia <code>D(x)</code> bắt buộc cũng phải là nghiệm của đa thức bị chia <code>P(x)</code></i>!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu đặt phép chia đa thức theo cột dọc cho <code>x<sup>4</sup> − 3x<sup>3</sup> + 0x<sup>2</sup> + ax + b</code> (lưu ý hạng tử bậc hai bị khuyết có hệ số bằng <code>0</code>!), rất nhiều bạn quên chừa cột trống cho <code>0x<sup>2</sup></code> dẫn đến trừ lệch bậc và sai dấu toàn bộ phần dư.</li>
            <li><b>Chìa khóa mở bài toán:</b> Tách <code>x<sup>2</sup> − 3x + 2 = (x − 1)(x − 2)</code>. Vì hai nhị thức <code>(x − 1)</code> và <code>(x − 2)</code> không có nghiệm chung, <code>P(x)</code> chia hết cho tích của chúng khi và chỉ khi <code>P(1) = 0</code> và <code>P(2) = 0</code>. Đặc biệt, ngay tại chốt <code>P(1) = 0</code>, tổng <code>a + b</code> đã hiện ra nguyên khối!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích đa thức chia thành nhân tử để chuyển bài toán chia hết về điều kiện nghiệm):</b> Ta xét đa thức chia bậc hai <code>D(x) = x<sup>2</sup> − 3x + 2</code>. Tách hạng tử bậc nhất <code>−3x = −x − 2x</code> rồi nhóm nhân tử chung:</p>
          <div class="math-block">D(x) = x<sup>2</sup> − x − 2x + 2 = x(x − 1) − 2(x − 1) = (x − 1)(x − 2)</div>
          <p>Vì <code>P(x)</code> chia hết hoàn toàn cho <code>D(x)</code>, tồn tại một đa thức thương bậc hai <code>Q(x)</code> sao cho đồng nhất thức <code>P(x) = (x − 1)(x − 2)·Q(x)</code> đúng với mọi số thực <code>x</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Điều kiện <code>P(x)</code> chia hết cho <code>(x − 1)(x − 2)</code> dẫn tới <code>P(1) = 0</code> và <code>P(2) = 0</code> (và ngược lại, vì hai nhân tử bậc nhất có nghiệm phân biệt <code>1 ≠ 2</code> nên hai điều kiện này cũng là điều kiện đủ).</p>

          <p><b>Bước 2 (Thay hai điểm chốt <code>x = 1</code> và <code>x = 2</code> để lập hệ phương trình xác định <code>a, b</code>):</b> Ta thay lần lượt <code>x = 1</code> và <code>x = 2</code> vào biểu thức <code>P(x) = x<sup>4</sup> − 3x<sup>3</sup> + ax + b</code>:</p>
          <ul>
            <li><b>Tại <code>x = 1</code>:</b> <code>P(1) = 1<sup>4</sup> − 3 · 1<sup>3</sup> + a · 1 + b = 1 − 3 + a + b = (a + b) − 2</code>. Cho <code>P(1) = 0</code> ta thu được ngay phương trình thứ nhất: <code>a + b = 2</code>!</li>
            <li><b>Tại <code>x = 2</code>:</b> <code>P(2) = 2<sup>4</sup> − 3 · 2<sup>3</sup> + a · 2 + b = 16 − 3 × 8 + 2a + b = 16 − 24 + 2a + b = 2a + b − 8</code>. Cho <code>P(2) = 0</code> ta thu được phương trình thứ hai: <code>2a + b = 8</code>.</li>
          </ul>
          <p><i>Lưu ý phương pháp học chuẩn mực:</i> Dù phương trình <code>P(1) = 0</code> đã cho ngay <code>a + b = 2</code>, việc lập và giải trọn vẹn cả phương trình thứ hai <code>2a + b = 8</code> là cực kỳ quan trọng để khẳng định hệ có nghiệm thực <code>(a, b)</code> tồn tại và dùng để thử lại phép chia!</p>
          <p>✅ <b>Chốt Bước 2:</b> Hệ điều kiện cần và đủ của bài toán là <code>a + b = 2</code> và <code>2a + b = 8</code>.</p>

          <p><b>Bước 3 (Giải tường minh <code>a, b</code> và tính tổng <code>a + b</code>):</b> Lấy phương trình thứ hai trừ đi phương trình thứ nhất vế theo vế:</p>
          <ul>
            <li><code>(2a + b) − (a + b) = 8 − 2 ⇔ a = 6</code>.</li>
            <li>Thay <code>a = 6</code> vào <code>a + b = 2</code> được <code>6 + b = 2 ⇔ b = 2 − 6 = −4</code>.</li>
            <li>Cộng hai hệ số vừa tìm được: <code>a + b = 6 + (−4) = 2</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Cặp hệ số duy nhất làm phép chia hết xảy ra là <code>a = 6, b = −4</code>, cho tổng <code>a + b = 2</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng phép phân tích nhân tử tường minh &amp; Kết luận):</b> Thay <code>a = 6, b = −4</code> vào đề gốc, ta có <code>P(x) = x<sup>4</sup> − 3x<sup>3</sup> + 6x − 4</code> (chú ý bậc hai khuyết là <code>0x<sup>2</sup></code>). Tách <code>0x<sup>2</sup> = 2x<sup>2</sup> − 2x<sup>2</sup></code> để kiểm tra trực tiếp phép chia cho <code>x<sup>2</sup> − 3x + 2</code>: <code>P(x) = (x<sup>4</sup> − 3x<sup>3</sup> + 2x<sup>2</sup>) − (2x<sup>2</sup> − 6x + 4) = x<sup>2</sup>(x<sup>2</sup> − 3x + 2) − 2(x<sup>2</sup> − 3x + 2) = (x<sup>2</sup> − 3x + 2)(x<sup>2</sup> − 2)</code>. Phép chia cho thương đúng bằng <code>x<sup>2</sup> − 2</code> và dư bằng <code>0</code> tuyệt đối! Vậy tổng <code>a + b</code> bằng <b>2</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Hệ số bất định trên đa thức thương — Giải tổng quát cả khi số chia vô nghiệm thực!):</b> Vì <code>P(x) = x<sup>4</sup> − 3x<sup>3</sup> + 0x<sup>2</sup> + ax + b</code> có bậc <code>4</code> với hệ số đầu bằng <code>1</code> và chia hết cho <code>x<sup>2</sup> − 3x + 2</code> (bậc <code>2</code>, hệ số đầu bằng <code>1</code>), đa thức thương bắt buộc phải là một tam thức bậc hai có hệ số đầu bằng <code>1</code> dạng <code>Q(x) = x<sup>2</sup> + px + q</code>.</p>
          <p><b>Bước 2 (Nhân bung tích hai tam thức và đồng nhất hệ số từng bậc từ cao xuống thấp):</b> Ta khai triển vế phải <code>(x<sup>2</sup> − 3x + 2)(x<sup>2</sup> + px + q)</code> và gom theo từng lũy thừa của <code>x</code> để so sánh với <code>x<sup>4</sup> − 3x<sup>3</sup> + 0x<sup>2</sup> + ax + b</code>:</p>
          <div class="math-block">x<sup>4</sup> + (p − 3)x<sup>3</sup> + (q − 3p + 2)x<sup>2</sup> + (2p − 3q)x + 2q ≡ x<sup>4</sup> − 3x<sup>3</sup> + 0x<sup>2</sup> + ax + b</div>
          <ul>
            <li>Đồng nhất hệ số của <code>x<sup>3</sup></code>: <code>p − 3 = −3 ⇒ p = 0</code>.</li>
            <li>Đồng nhất hệ số của <code>x<sup>2</sup></code> (nhớ hệ số khuyết bên phải bằng <code>0</code>!): <code>q − 3(0) + 2 = 0 ⇒ q = −2</code>.</li>
            <li>Đồng nhất hệ số của <code>x<sup>1</sup></code> và <code>x<sup>0</sup></code>: <code>a = 2p − 3q = 0 − 3(−2) = 6</code> và <code>b = 2q = 2(−2) = −4</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng lại được <code>a + b = 6 + (−4) = 2</code>. Phương pháp hệ số bất định này không chỉ kiểm chứng chéo hoàn hảo kết quả <b>2</b> của Cách 1 mà còn áp dụng được ngay cả khi số chia là <code>x<sup>2</sup> + x + 1</code> (vô nghiệm thực) hoặc <code>(x − 1)<sup>2</sup></code> (nghiệm kép)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy lớn: Quên bậc khuyết 0x² khi chia cột dọc &amp; Bẫy số chia có nghiệm kép (x − 1)²!</div><b>Bẫy 1:</b> Đa thức <code>x⁴ − 3x³ + ax + b</code> bị khuyết <code>x²</code>; nếu chia cột dọc mà kéo nhầm <code>ax</code> vào cột của <code>2x²</code> sẽ sai toàn bộ.<br/><b>Bẫy 2:</b> Nếu đề đổi số chia thành bình phương <code>x² − 2x + 1 = (x − 1)²</code> thì chỉ thay <code>P(1) = 0</code> mới được 1 phương trình, lúc đó bắt buộc phải dùng <b>Hệ số bất định</b> (Cách 2) hoặc chia Horner 2 lần liên tiếp cho <code>(x − 1)</code>!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>a + b = 2</b>. Vì <code>x<sup>2</sup> − 3x + 2 = (x − 1)(x − 2)</code> nên điều kiện chia hết tương đương <code>P(1) = 0</code> và <code>P(2) = 0</code>, cho hệ <code>a + b = 2</code> và <code>2a + b = 8</code> (tức <code>a = 6, b = −4</code>).',
        answerCalcHtml: 'Phân tích số chia <code>(x − 1)(x − 2)</code>; điều kiện chia hết cho <code>P(1) = 1 − 3 + a + b = 0</code> và <code>P(2) = 2a + b − 8 = 0</code>, suy ra <code>a = 6, b = −4</code> và <code>a + b =</code> <b>2</b>.',
        answerVerifyHtml: 'Thay <code>a = 6, b = −4</code> được <code>P(x) = x<sup>4</sup> − 3x<sup>3</sup> + 6x − 4 = (x<sup>2</sup> − 3x + 2)(x<sup>2</sup> − 2)</code> chia hết hoàn toàn với phần dư bằng <code>0</code>.'
      }
    },

    // ========================================================================
    // ID 318 — PHƯƠNG TRÌNH ĐỐI XỨNG BẬC 4, TÍCH 4 NHÂN TỬ & BẪY ĐKXĐ PHÂN THỨC
    // ========================================================================
    {
      id: 318,
      code: 'L8 • CĐ 18',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'alg',
      domainOrder: 2,
      domainIcon: '②',
      domainShort: 'Đại số & Cực trị',
      domainLabel: 'Trục 2: Đại Số, Dãy Số, Tỉ Lệ & Cực Trị',
      curriculumRank: 4.5,
      stars: 3,
      traditions: ['vn', 'us', 'asia'],
      vizId: 'g8_sym_poly_rational_eq',
      topic: 'Phương trình đối xứng bậc cao, Tích 4 nhân tử & Bẫy ĐKXĐ phân thức',
      shortTitle: 'Phương Trình Đối Xứng Bậc 4 & Bẫy ĐKXĐ',
      exam: 'HSG Toán 8–9 (Phương trình hồi quy bậc 4)',
      title: 'Lớp 8 – Chuyên đề 18 (Phương trình nâng cao): Phương Trình Hồi Quy Bậc 4 & Bẫy ĐKXĐ',
      vizTitle: 'Đồ Thị Phương Trình Đối Xứng Bậc 4: Điểm Tiếp Xúc Nghiệm Kép x = 1 & Cặp Nghiệm Nghịch Đảo',
      vizGuideHtml: 'Quan sát đồ thị hàm bậc bốn cắt trục hoành tại hai nghiệm nghịch đảo đối xứng qua <code>x = 1</code> và <b>tiếp xúc</b> trục hoành tại nghiệm kép <code>x = 1</code> — lý do vì sao tổng các nghiệm <i>phân biệt</i> bằng <code>4</code> chứ không phải <code>5</code>!',
      statementHtml: `
        <p>Cho phương trình đa thức bậc bốn có các hệ số đối xứng gương từ hai đầu vào giữa:</p>
        <div class="math-block">x<sup>4</sup> − 5x<sup>3</sup> + 8x<sup>2</sup> − 5x + 1 = 0</div>
        <p><b>Câu hỏi:</b> Tính <b>tổng tất cả các nghiệm thực PHÂN BIỆT</b> của phương trình trên.</p>
      `,
      answerPlaceholder: 'Nhập tổng các nghiệm thực phân biệt...',
      acceptedAnswers: ['4'],
      hints: [
        'Quan sát các hệ số <code>(1, −5, 8, −5, 1)</code> đối xứng hoàn hảo qua hạng tử chính giữa <code>8x²</code>! Trước hết hãy kiểm tra xem <code>x = 0</code> có phải là nghiệm không, rồi chia cả hai vế của phương trình cho <code>x²</code>!',
        'Sau khi chia cho <code>x² ≠ 0</code>, hãy gom thành hai cặp đối xứng <code>(x² + 1/x²) − 5(x + 1/x) + 8 = 0</code>. Nếu đặt ẩn phụ <code>t = x + 1/x</code> thì biểu thức <code>x² + 1/x²</code> biểu diễn theo <code>t</code> như thế nào?',
        'Thay <code>x² + 1/x² = t² − 2</code> để giải phương trình bậc hai <code>t² − 5t + 6 = 0</code> tìm <code>t ∈ {2, 3}</code>. Hãy giải cẩn thận từng nhánh <code>x + 1/x = 2</code> và <code>x + 1/x = 3</code> để đếm đúng các nghiệm <b>PHÂN BIỆT</b> (không cộng trùng nghiệm kép)!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Kiểm tra <code>x = 0</code> không là nghiệm rồi chia hai vế cho <code>x<sup>2</sup></code>, đặt ẩn phụ <code>t = x + 1/x</code> (với <code>x<sup>2</sup> + 1/x<sup>2</sup> = t<sup>2</sup> − 2</code>) và chú ý nghiệm kép ở nhánh <code>t = 2</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một đa thức bậc bốn dạng <code>ax<sup>4</sup> + bx<sup>3</sup> + cx<sup>2</sup> + bx + a = 0</code> (hệ số đọc từ trái sang phải giống hệt đọc từ phải sang trái: <code>1, −5, 8, −5, 1</code>) được gọi là <i>phương trình đối xứng</i> (hay <i>phương trình hồi quy</i>). Nó có tính chất rất đẹp: nếu <code>x<sub>0</sub> ≠ 0</code> là một nghiệm thì số nghịch đảo <code>1/x<sub>0</sub></code> cũng là nghiệm! Còn cụm từ <i>"các nghiệm thực phân biệt"</i> nghĩa là tập hợp các giá trị nghiệm khác nhau: nếu một phương trình như <code>(x − 1)<sup>2</sup> = 0</code> sinh ra nghiệm kép <code>x = 1</code>, thì trong tổng các nghiệm phân biệt ta chỉ được tính số <code>1</code> đúng <b>một lần</b>!</li>
          <li><b>Câu hỏi mở đường:</b> Rất nhiều thí sinh vừa nhìn thấy bậc <code>4</code> có hệ số bậc ba là <code>−5</code> liền vội vàng đáp tổng nghiệm bằng <code>5</code>! Làm vậy mắc tới hai lỗi chí mạng: chưa chứng minh cả 4 nghiệm đều là số thực, và quên mất chữ in hoa <b>PHÂN BIỆT</b> khi có nghiệm kép!</li>
          <li><b>Chìa khóa mở bài toán:</b> Chia cả hai vế cho <code>x<sup>2</sup> ≠ 0</code> để ghép từng bậc xa tâm với nhau thông qua ẩn phụ vàng <code>t = x + 1/x</code>, hạ một mạch từ bậc <code>4</code> xuống bậc <code>2</code>!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Chia x² & Đặt t = x + 1/x ★',
          title: 'Phương pháp chuẩn mực giải mọi phương trình hồi quy bậc 4 và lọc nghiệm kép',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra điều kiện <code>x ≠ 0</code> và chia hai vế cho <code>x<sup>2</sup></code> để gom cặp đối xứng):</b> Trước khi chia hai vế của một phương trình cho biểu thức chứa ẩn, quy tắc bắt buộc của đại số lớp 8 là phải kiểm tra xem biểu thức đó bằng <code>0</code> có phải là nghiệm hay không:</p>
            <ul>
              <li>Thử thay <code>x = 0</code> vào phương trình gốc: vế trái bằng <code>0<sup>4</sup> − 5·0<sup>3</sup> + 8·0<sup>2</sup> − 5·0 + 1 = 1 ≠ 0</code>. Vậy <code>x = 0</code> <b>không phải là nghiệm</b> của phương trình.</li>
              <li>Do mọi nghiệm (nếu có) đều thỏa mãn <code>x ≠ 0</code> nên <code>x<sup>2</sup> ≠ 0</code>. Chia cả hai vế của phương trình cho <code>x<sup>2</sup></code> và ghép các hạng tử có cùng hệ số đối xứng:</li>
            </ul>
            <div class="math-block">x<sup>2</sup> − 5x + 8 − ${frac('5', 'x')} + ${frac('1', 'x<sup>2</sup>')} = 0 &nbsp;⇔&nbsp; (x<sup>2</sup> + ${frac('1', 'x<sup>2</sup>')}) − 5(x + ${frac('1', 'x')}) + 8 = 0</div>
            <p>✅ <b>Chốt Bước 1:</b> Phương trình bậc bốn ban đầu tương đương hoàn toàn với phương trình đối xứng theo hai cụm <code>(x + 1/x)</code> và <code>(x<sup>2</sup> + 1/x<sup>2</sup>)</code> trên miền <code>x ≠ 0</code>.</p>

            <p><b>Bước 2 (Đặt ẩn phụ <code>t = x + 1/x</code> và giải phương trình bậc hai theo <code>t</code>):</b> Đặt <code>t = x + 1/x</code>. Bình phương hai vế của phép đặt để biểu diễn cụm bậc hai theo <code>t</code>:</p>
            <ul>
              <li>Ta có: <code>t<sup>2</sup> = (x + 1/x)<sup>2</sup> = x<sup>2</sup> + 2 · x · (1/x) + 1/x<sup>2</sup> = x<sup>2</sup> + 2 + 1/x<sup>2</sup></code>, chuyển <code>2</code> sang vế trái được <code>x<sup>2</sup> + 1/x<sup>2</sup> = t<sup>2</sup> − 2</code>.</li>
              <li>Thay vào phương trình cuối Bước 1: <code>(t<sup>2</sup> − 2) − 5t + 8 = 0 ⇔ t<sup>2</sup> − 5t + 6 = 0</code>.</li>
              <li>Tách hạng tử giữa <code>−5t = −2t − 3t</code> để phân tích nhân tử: <code>t(t − 2) − 3(t − 2) = (t − 2)(t − 3) = 0</code>, giải ra hai giá trị <code>t = 2</code> hoặc <code>t = 3</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Ẩn phụ <code>t = x + 1/x</code> nhận đúng hai giá trị là <code>t = 2</code> và <code>t = 3</code>.</p>

            <p><b>Bước 3 (Giải ngược từng nhánh tìm <code>x</code>, lọc nghiệm trùng và tính tổng các nghiệm thực phân biệt):</b> Với mỗi giá trị của <code>t</code>, nhân hai vế của <code>x + 1/x = t</code> với <code>x ≠ 0</code> ta đưa về phương trình bậc hai <code>x<sup>2</sup> − tx + 1 = 0</code>:</p>
            <ul>
              <li><b>Nhánh 1 (<code>t = 2</code>):</b> <code>x + 1/x = 2 ⇔ x<sup>2</sup> − 2x + 1 = 0 ⇔ (x − 1)<sup>2</sup> = 0 ⇔ x = 1</code> (thỏa mãn <code>x ≠ 0</code>). Chú ý đây là một <b>nghiệm kép</b> nên chỉ đóng góp đúng <b><code>1</code> giá trị nghiệm phân biệt</b> là <code>x<sub>1</sub> = 1</code>!</li>
              <li><b>Nhánh 2 (<code>t = 3</code>):</b> <code>x + 1/x = 3 ⇔ x<sup>2</sup> − 3x + 1 = 0</code>. Ta biến đổi hoàn thành bình phương kiểu lớp 8 để kiểm tra nghiệm thực: <code>(x − 3/2)<sup>2</sup> − 9/4 + 1 = 0 ⇔ (x − 3/2)<sup>2</sup> = 5/4 &gt; 0</code>. Lấy căn hai vế thu được <b><code>2</code> nghiệm thực phân biệt</b> là <code>x<sub>2</sub> = (3 − √5)/2</code> và <code>x<sub>3</sub> = (3 + √5)/2</code>.</li>
              <li>Kiểm tra xem hai nhánh có nghiệm nào trùng nhau không: tại <code>x = 1</code> thì <code>1<sup>2</sup> − 3(1) + 1 = −1 ≠ 0</code> nên <code>x = 1</code> không trùng với <code>x<sub>2</sub>, x<sub>3</sub></code>.</li>
              <li>Vậy tập hợp tất cả các nghiệm thực <b>phân biệt</b> có đúng <code>3</code> phần tử <code>{1, (3 − √5)/2, (3 + √5)/2}</code>, và tổng của chúng là: <code>1 + (3 − √5)/2 + (3 + √5)/2 = 1 + 6/2 = 1 + 3 = 4</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Ba nghiệm thực phân biệt có tổng chính xác bằng <code>4</code> (cặp căn vô tỉ <code>±√5/2</code> tự triệt tiêu hoàn hảo).</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 1</code> vào phương trình gốc: <code>1 − 5 + 8 − 5 + 1 = 0</code> ✓. Với hai nghiệm của <code>x<sup>2</sup> − 3x + 1 = 0</code>, tại đó <code>x + 1/x = 3</code> và <code>x<sup>2</sup> + 1/x<sup>2</sup> = 3<sup>2</sup> − 2 = 7</code>, nên vế trái bằng <code>x<sup>2</sup>(7 − 5 × 3 + 8) = x<sup>2</sup> × 0 = 0</code> ✓. Vậy tổng tất cả các nghiệm thực phân biệt của phương trình bằng <b>4</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Nhẩm nghiệm kép & Horner',
          title: 'Phát hiện tổng hệ số bằng 0 để tách nhân tử (x − 1)² bằng Sơ đồ Horner hai tầng',
          bodyHtml: `
            <p><b>Bước 1 (Dùng quy tắc tổng hệ số bằng <code>0</code> để bắt ngay nhân tử <code>x − 1</code> lần thứ nhất):</b> Quan sát tổng toàn bộ các hệ số của đa thức <code>P(x) = x<sup>4</sup> − 5x<sup>3</sup> + 8x<sup>2</sup> − 5x + 1</code>: ta có <code>P(1) = 1 − 5 + 8 − 5 + 1 = 0</code>! Theo Định lý Bézout, <code>P(x)</code> chia hết cho <code>(x − 1)</code>. Chạy Sơ đồ Horner tầng 1 với nghiệm <code>c = 1</code> trên dãy hệ số <code>[1, −5, 8, −5, 1]</code>, ta cộng dồn từ trái sang phải được thương bậc ba <code>[1, −4, 4, −1]</code> (dư <code>0</code>), tức <code>P(x) = (x − 1)(x<sup>3</sup> − 4x<sup>2</sup> + 4x − 1)</code>.</p>
            <p><b>Bước 2 (Kiểm tra tiếp tổng hệ số thương bậc ba và hạ tầng Horner thứ hai):</b> Nhìn vào đa thức thương <code>Q(x) = x<sup>3</sup> − 4x<sup>2</sup> + 4x − 1</code>, tổng các hệ số lại bằng <code>1 − 4 + 4 − 1 = 0</code> nên <code>Q(1) = 0</code> lần nữa! Chạy tiếp Sơ đồ Horner tầng 2 với <code>c = 1</code> trên <code>[1, −4, 4, −1]</code> cho ngay thương bậc hai <code>[1, −3, 1]</code> (dư <code>0</code>):</p>
            <div class="math-block">x<sup>4</sup> − 5x<sup>3</sup> + 8x<sup>2</sup> − 5x + 1 = (x − 1)<sup>2</sup>(x<sup>2</sup> − 3x + 1) = 0</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Dạng phân tích <code>(x − 1)<sup>2</sup>(x<sup>2</sup> − 3x + 1) = 0</code> phơi bày rõ như ban ngày vì sao <code>x = 1</code> là nghiệm bội hai (chỉ tính một lần vào tập nghiệm phân biệt), còn nhân tử <code>x<sup>2</sup> − 3x + 1 = 0</code> có <code>Δ = 9 − 4 = 5 &gt; 0</code> cho hai nghiệm thực phân biệt khác <code>1</code> có tổng theo Viète bằng <code>3</code>. Cộng lại <code>1 + 3 =</code> <b>4</b>, khớp 100% với Cách 1!</p>
          `
        },
        {
          tab: 'Cách 3: Hiệu hai bình phương',
          title: 'Kỹ thuật thêm bớt hạng tử bậc hai đưa thẳng về A² − B² = 0 không cần chia x²',
          bodyHtml: `
            <p><b>Bước 1 (Tạo bình phương của một tam thức đối xứng <code>(x<sup>2</sup> + kx + 1)<sup>2</sup></code>):</b> Với mọi đa thức bậc bốn có đầu cuối đều là bình phương <code>x<sup>4</sup></code> và <code>1</code>, ta thử so sánh với bình phương <code>(x<sup>2</sup> − 2.5x + 1)<sup>2</sup></code> sao cho khớp khít hạng tử bậc ba <code>−5x<sup>3</sup></code>. Để giữ toàn bộ phép tính ở số nguyên đẹp mắt, ta nhân <code>4</code> vào cả hai vế của phương trình gốc: <code>4x<sup>4</sup> − 20x<sup>3</sup> + 32x<sup>2</sup> − 20x + 4 = 0</code>.</p>
            <p><b>Bước 2 (Khai triển bình phương tam thức và đưa về hằng đẳng thức <code>A<sup>2</sup> − B<sup>2</sup> = 0</code>):</b> Nhận xét rằng <code>(2x<sup>2</sup> − 5x + 2)<sup>2</sup> = 4x<sup>4</sup> + 25x<sup>2</sup> + 4 − 20x<sup>3</sup> + 8x<sup>2</sup> − 20x = 4x<sup>4</sup> − 20x<sup>3</sup> + 33x<sup>2</sup> − 20x + 4</code>! So với vế trái đã nhân <code>4</code> (có <code>32x<sup>2</sup></code>), biểu thức bình phương này chỉ dư ra đúng <code>1x<sup>2</sup></code>:</p>
            <div class="math-block">(2x<sup>2</sup> − 5x + 2)<sup>2</sup> − x<sup>2</sup> = 0 &nbsp;⇔&nbsp; (2x<sup>2</sup> − 6x + 2)(2x<sup>2</sup> − 4x + 2) = 0 &nbsp;⇔&nbsp; 4(x<sup>2</sup> − 3x + 1)(x − 1)<sup>2</sup> = 0</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tuyệt kỹ tách hiệu hai bình phương không cần chia cho <code>x<sup>2</sup></code> và không cần nhẩm nghiệm vẫn dẫn tới chính xác tích <code>(x − 1)<sup>2</sup>(x<sup>2</sup> − 3x + 1) = 0</code>. Tập nghiệm thực phân biệt gồm nghiệm <code>1</code> và hai nghiệm thực phân biệt của <code>x<sup>2</sup> − 3x + 1 = 0</code> (có tổng bằng <code>3</code>), cho đáp số <code>1 + 3 =</code> <b>4</b>.</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Cộng trùng nghiệm kép x = 1 ra 5, hoặc quên điều kiện |t| ≥ 2 của ẩn phụ t = x + 1/x!</div><b>Bẫy 1 (Đọc lướt chữ PHÂN BIỆT):</b> Nếu lấy tổng hai nhánh <code>2 + 3 = 5</code> hoặc dùng Viète bậc bốn <code>−(−5)/1 = 5</code>, bạn đã cộng nghiệm kép <code>x = 1</code> tới hai lần (<code>1 + 1 + x₂ + x₃ = 5</code>) và mất trắng điểm!<br/><b>Bẫy 2 (Quên miền giá trị của <code>t = x + 1/x</code>):</b> Theo bất đẳng thức Cauchy, với mọi số thực <code>x ≠ 0</code> thì <code>|x + 1/x| ≥ 2</code> (tức <code>t ≥ 2</code> hoặc <code>t ≤ −2</code>). Nếu phương trình ẩn <code>t</code> cho nghiệm như <code>t = 1</code> (ví dụ <code>x + 1/x = 1 ⇔ x² − x + 1 = 0</code> vô nghiệm thực!), bạn phải loại ngay chứ không được cộng <code>1</code> vào tổng nghiệm thực!`,
      mindsetHtml: `
        <p>• <b>Mở rộng sang phương trình phản đối xứng &amp; bậc 5:</b> Nếu các hệ số đan dấu đối xứng dạng <code>ax<sup>4</sup> + bx<sup>3</sup> + cx<sup>2</sup> − bx + a = 0</code>, ta chỉ việc đổi sang ẩn phụ hiệu <code>t = x − 1/x</code> (khi đó <code>x<sup>2</sup> + 1/x<sup>2</sup> = t<sup>2</sup> + 2</code> và <code>t</code> nhận mọi giá trị thực!). Còn với phương trình đối xứng bậc lẻ (bậc 5), chắc chắn <code>x = −1</code> luôn là nghiệm để dùng Horner hạ ngay về bậc 4 đối xứng!</p>
        <p>• <b>Liên hệ Xử lý tín hiệu số (DSP &amp; Bộ lọc FIR pha tuyến tính):</b> Các đa thức có hệ số đối xứng gương như <code>[1, −5, 8, −5, 1]</code> chính là hàm truyền <code>H(z)</code> của bộ lọc số pha tuyến tính trong âm thanh và ảnh y tế, nơi các điểm không luôn đi theo từng cặp nghịch đảo <code>(z<sub>0</sub>, 1/z<sub>0</sub>)</code> quanh vòng tròn đơn vị!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>4</b>. Chia hai vế cho <code>x<sup>2</sup> ≠ 0</code> và đặt <code>t = x + 1/x</code> được <code>t<sup>2</sup> − 5t + 6 = 0</code>, cho <code>t = 2</code> (sinh nghiệm kép <code>x = 1</code>) và <code>t = 3</code> (sinh hai nghiệm thực phân biệt có tổng bằng <code>3</code>); tổng các nghiệm thực phân biệt là <code>1 + 3 = 4</code>.',
      answerCalcHtml: 'Phân tích <code>(x − 1)<sup>2</sup>(x<sup>2</sup> − 3x + 1) = 0</code>: nhân tử đầu cho một nghiệm thực <code>x = 1</code>, nhân tử sau có <code>Δ = 5 &gt; 0</code> cho hai nghiệm thực phân biệt tổng <code>3</code> ⇒ <code>1 + 3 =</code> <b>4</b>.',
      answerVerifyHtml: 'Thử lại trực tiếp: tại <code>x = 1</code> có <code>1 − 5 + 8 − 5 + 1 = 0</code>; hai nghiệm <code>(3 ± √5)/2</code> đều khác <code>1</code> và thỏa <code>x + 1/x = 3</code>, nên tập 3 nghiệm phân biệt có tổng đúng bằng <code>4</code>.',

      exam2: {
        title: 'Đề 2 (HSG Toán 8): Ghép Cặp Cân Xứng Tích 4 Nhân Tử (x + 1)(x + 2)(x + 3)(x + 4) = 24',
        exam: 'HSG Toán 8 (Ghép cặp 4 nhân tử cân xứng)',
        twistSummary: 'Ghép cặp nhân tử ngoài cùng với nhau và trong cùng với nhau để cân bằng hệ số bậc nhất x² + 5x, kết hợp kiểm tra chặt nhánh bậc hai vô nghiệm thực!',
        statementHtml: `
          <p>Cho phương trình tích bốn nhị thức bậc nhất cách đều:</p>
          <div class="math-block">(x + 1)(x + 2)(x + 3)(x + 4) = 24</div>
          <p><b>Câu hỏi:</b> Tính <b>tổng các bình phương tất cả các nghiệm thực</b> của phương trình trên.</p>
        `,
        answerPlaceholder: 'Nhập tổng bình phương các nghiệm thực...',
        acceptedAnswers: ['25'],
        hints: [
          'Đừng nhân bung cả 4 ngoặc ra đa thức bậc 4! Hãy quan sát 4 hằng số <code>1, 2, 3, 4</code>: ghép cặp hai số nào với nhau để có tổng bằng nhau (<code>1 + 4 = 2 + 3 = 5</code>)?',
          'Ghép <code>[(x + 1)(x + 4)] · [(x + 2)(x + 3)] = 24</code> bạn thu được <code>(x² + 5x + 4)(x² + 5x + 6) = 24</code>. Hãy đặt ẩn phụ <code>t = x² + 5x + 5</code> (nằm chính giữa <code>4</code> và <code>6</code>) để đưa về hằng đẳng thức <code>(t − 1)(t + 1) = 24</code>!',
          'Giải ra <code>t = 5</code> và <code>t = −5</code>, đưa về hai phương trình bậc hai <code>x² + 5x = 0</code> và <code>x² + 5x + 10 = 0</code>. Hãy kiểm tra thật kỹ xem nhánh thứ hai có nghiệm <b>THỰC</b> hay không trước khi tính tổng bình phương!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Ghép cặp đầu – cuối <code>(x + 1)(x + 4)</code> và cặp giữa <code>(x + 2)(x + 3)</code> để xuất hiện cụm chung <code>x<sup>2</sup> + 5x</code>, rồi đặt ẩn phụ trung tâm <code>t = x<sup>2</sup> + 5x + 5</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi nhân hai nhị thức <code>(x + a)(x + b)</code>, ta được <code>x<sup>2</sup> + (a + b)x + ab</code>. Vì vậy, với tích 4 nhị thức <code>(x + a)(x + b)(x + c)(x + d) = k</code> mà <code>a + d = b + c</code>, nếu ta khéo léo ghép cặp có cùng tổng hằng số thì cả hai tam thức bậc hai sinh ra sẽ có <b>giống hệt phần chứa ẩn <code>x<sup>2</sup> + (a + d)x</code></b>! Ngoài ra, một phương trình bậc hai chỉ có <i>nghiệm thực</i> khi biểu thức bình phương hoàn chỉnh không âm (không bao giờ có số thực nào bình phương lên ra số âm!).</li>
            <li><b>Câu hỏi mở đường:</b> Nếu nhân bung cả 4 ngoặc ra <code>x<sup>4</sup> + 10x<sup>3</sup> + 35x<sup>2</sup> + 50x = 0</code> thì hệ số tự do <code>24</code> vừa khéo triệt tiêu, nhưng với các hằng số khác không triệt tiêu thì nhân bung sẽ tự đẩy mình vào mê cung bậc 4 rất nặng nề.</li>
            <li><b>Chìa khóa mở bài toán:</b> Ghép <code>(1 + 4)</code> với <code>(2 + 3)</code> rồi đặt ẩn phụ chính tâm <code>t = x<sup>2</sup> + 5x + 5</code> biến tích thành hiệu hai bình phương <code>t<sup>2</sup> − 1 = 24</code> chỉ trong 1 dòng!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Ghép cặp cân xứng theo tổng hằng số <code>1 + 4 = 2 + 3 = 5</code>):</b> Sử dụng tính chất giao hoán và kết hợp của phép nhân, ta ghép nhân tử thứ nhất với nhân tử thứ tư, và nhân tử thứ hai với nhân tử thứ ba, rồi khai triển từng cặp:</p>
          <ul>
            <li>Cặp ngoài cùng: <code>(x + 1)(x + 4) = x<sup>2</sup> + 4x + x + 4 = x<sup>2</sup> + 5x + 4</code>.</li>
            <li>Cặp trong cùng: <code>(x + 2)(x + 3) = x<sup>2</sup> + 3x + 2x + 6 = x<sup>2</sup> + 5x + 6</code>.</li>
          </ul>
          <p>Phương trình đã cho được viết lại dưới dạng đồng bộ hoàn toàn phần chứa <code>x</code>:</p>
          <div class="math-block">(x<sup>2</sup> + 5x + 4)(x<sup>2</sup> + 5x + 6) = 24</div>
          <p>✅ <b>Chốt Bước 1:</b> Tích bốn nhị thức bậc nhất đã quy gọn về tích hai tam thức bậc hai cùng chứa cụm <code>x<sup>2</sup> + 5x</code>.</p>

          <p><b>Bước 2 (Đặt ẩn phụ chính tâm <code>t = x<sup>2</sup> + 5x + 5</code> để kích hoạt hằng đẳng thức hiệu hai bình phương):</b> Nhận thấy số <code>5</code> nằm chính giữa <code>4</code> và <code>6</code>, ta đặt <code>t = x<sup>2</sup> + 5x + 5</code>. Khi đó <code>x<sup>2</sup> + 5x + 4 = t − 1</code> và <code>x<sup>2</sup> + 5x + 6 = t + 1</code>. Thay vào phương trình:</p>
          <ul>
            <li><code>(t − 1)(t + 1) = 24 ⇔ t<sup>2</sup> − 1 = 24 ⇔ t<sup>2</sup> = 24 + 1 = 25</code>.</li>
            <li>Vì <code>25 = 5<sup>2</sup> = (−5)<sup>2</sup></code>, phương trình theo <code>t</code> cho đúng hai trường hợp là <code>t = 5</code> hoặc <code>t = −5</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Ẩn phụ trung tâm <code>t = x<sup>2</sup> + 5x + 5</code> nhận hai giá trị đối nhau là <code>t = 5</code> và <code>t = −5</code>.</p>

          <p><b>Bước 3 (Giải từng nhánh theo <code>x</code>, loại nhánh vô nghiệm thực và tính tổng bình phương):</b> Ta thay lần lượt hai giá trị của <code>t</code> trở lại biểu thức của <code>x</code>:</p>
          <ul>
            <li><b>Trường hợp 1 (<code>t = 5</code>):</b> <code>x<sup>2</sup> + 5x + 5 = 5 ⇔ x<sup>2</sup> + 5x = 0 ⇔ x(x + 5) = 0</code>. Nhánh này cho đúng <b><code>2</code> nghiệm thực</b> là <code>x<sub>1</sub> = 0</code> và <code>x<sub>2</sub> = −5</code>.</li>
            <li><b>Trường hợp 2 (<code>t = −5</code>):</b> <code>x<sup>2</sup> + 5x + 5 = −5 ⇔ x<sup>2</sup> + 5x + 10 = 0</code>. Để xét nghiệm thực bằng kiến thức chuẩn lớp 8, ta tách hằng đẳng thức bình phương của một tổng: <code>x<sup>2</sup> + 2 · x · (5/2) + (5/2)<sup>2</sup> + 10 − 25/4 = 0 ⇔ (x + 5/2)<sup>2</sup> + 15/4 = 0</code>. Vì <code>(x + 5/2)<sup>2</sup> ≥ 0</code> với mọi số thực <code>x</code> nên vế trái luôn <code>≥ 15/4 &gt; 0</code>, suy ra nhánh này <b>vô nghiệm thực</b>!</li>
            <li>Vậy toàn bộ phương trình chỉ có hai nghiệm thực là <code>x<sub>1</sub> = 0</code> và <code>x<sub>2</sub> = −5</code>. Tổng bình phương của chúng bằng: <code>0<sup>2</sup> + (−5)<sup>2</sup> = 0 + 25 = 25</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Lọc sạch nhánh vô nghiệm thực, hai nghiệm thực duy nhất <code>0</code> và <code>−5</code> có tổng bình phương bằng <code>25</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 0</code> vào vế trái đề gốc: <code>(0 + 1)(0 + 2)(0 + 3)(0 + 4) = 1 × 2 × 3 × 4 = 24</code> ✓. Thay <code>x = −5</code> vào vế trái đề gốc: <code>(−5 + 1)(−5 + 2)(−5 + 3)(−5 + 4) = (−4) × (−3) × (−2) × (−1) = 24</code> ✓ (tích bốn số nguyên âm liên tiếp cũng bằng <code>+24</code>!). Vậy tổng các bình phương tất cả các nghiệm thực của phương trình là <b>25</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đặt ẩn phụ đối xứng tâm <code>u = x + 5/2</code> khử hoàn toàn bậc lẻ):</b> Trung điểm của bốn mốc <code>1, 2, 3, 4</code> là <code>(1 + 4)/2 = 5/2</code>. Đặt <code>u = x + 5/2</code> (với <code>x</code> thực thì <code>u</code> thực và <code>u<sup>2</sup> ≥ 0</code>). Khi đó bốn nhân tử biến thành hai cặp hiệu hai bình phương cực kỳ đối xứng: <code>x + 1 = u − 3/2</code>, <code>x + 4 = u + 3/2</code>, <code>x + 2 = u − 1/2</code> và <code>x + 3 = u + 1/2</code>.</p>
          <p><b>Bước 2 (Nhân hai cặp đối xứng và loại nghiệm âm ngay từ bậc nhất của <code>w = 4u<sup>2</sup></code>):</b> Thay vào phương trình rồi nhân cả hai vế với <code>16 = 4 × 4</code> để khử mẫu số:</p>
          <div class="math-block">(u<sup>2</sup> − ${frac('9', '4')})(u<sup>2</sup> − ${frac('1', '4')}) = 24 &nbsp;⇔&nbsp; (4u<sup>2</sup> − 9)(4u<sup>2</sup> − 1) = 384</div>
          <p>Đặt <code>w = 4u<sup>2</sup> ≥ 0</code>, khai triển được <code>w<sup>2</sup> − 10w + 9 = 384 ⇔ w<sup>2</sup> − 10w − 375 = 0 ⇔ (w − 25)(w + 15) = 0</code>. Vì <code>w = 4u<sup>2</sup> ≥ 0</code> với mọi số thực <code>u</code> nên nghiệm âm <code>w = −15</code> bị loại ngay lập tức, chỉ còn duy nhất <code>4u<sup>2</sup> = 25 ⇔ (2u)<sup>2</sup> = 25 ⇔ 2u = ±5</code>.</p>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>2u = 2x + 5 = ±5</code>, ta được <code>2x + 5 = 5 ⇒ x = 0</code> hoặc <code>2x + 5 = −5 ⇒ x = −5</code>. Tính tổng bình phương <code>0<sup>2</sup> + (−5)<sup>2</sup> =</code> <b>25</b>, kiểm chứng chéo trùng khớp 100% với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chết người: Không kiểm tra điều kiện nghiệm thực ở nhánh x² + 5x + 10 = 0!</div>Ở nhánh <code>x² + 5x + 10 = 0</code>, nếu thí sinh máy móc áp dụng công thức Viète tính <code>x₃² + x₄² = (−5)² − 2(10) = 25 − 20 = 5</code> rồi cộng vào ra <code>25 + 5 = 30</code> thì sai hoàn toàn! Hãy nhìn kết quả đó mà cảnh giác: tổng bình phương của hai nghiệm phức ở nhánh đó thậm chí có thể âm nếu hằng số lớn hơn (ví dụ <code>x² + 5x + 20 = 0</code> cho <code>25 − 40 = −15 &lt; 0</code>!). Đề hỏi <b>nghiệm thực</b> thì bắt buộc phải kiểm tra <code>Δ ≥ 0</code> (hoặc bình phương không âm)!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>25</b>. Ghép cặp đưa về <code>(x<sup>2</sup> + 5x + 4)(x<sup>2</sup> + 5x + 6) = 24</code>; đặt <code>t = x<sup>2</sup> + 5x + 5</code> giải ra <code>t = ±5</code>, nhánh <code>t = −5</code> vô nghiệm thực còn <code>t = 5</code> cho hai nghiệm thực <code>0</code> và <code>−5</code> có tổng bình phương <code>25</code>.',
        answerCalcHtml: 'Đặt <code>t = x<sup>2</sup> + 5x + 5</code> được <code>t<sup>2</sup> − 1 = 24 ⇒ t = ±5</code>; loại <code>x<sup>2</sup> + 5x + 10 = 0</code> vô nghiệm thực, còn <code>x(x + 5) = 0</code> cho <code>0<sup>2</sup> + (−5)<sup>2</sup> =</code> <b>25</b>.',
        answerVerifyHtml: 'Thử lại hai nghiệm thực vào đề gốc: <code>x = 0</code> cho <code>1 × 2 × 3 × 4 = 24</code>; <code>x = −5</code> cho <code>(−4)(−3)(−2)(−1) = 24</code> khớp chính xác.'
      },

      exam3: {
        title: 'Đề 3 (HSG Toán 8): Phương Trình Phân Thức Chứa Ẩn Ở Mẫu & Bẫy Nghiệm Ngoại Lai Vi Phạm ĐKXĐ',
        exam: 'HSG Toán 8 (Bẫy nghiệm ngoại lai vi phạm ĐKXĐ)',
        twistSummary: 'Phương trình sau khi khử mẫu sinh ra 2 nghiệm đẹp (x = 1 và x = 2), nhưng x = 2 đâm thẳng vào điểm cấm làm mẫu thức bằng 0 nên bắt buộc phải loại!',
        statementHtml: `
          <p>Cho phương trình chứa ẩn ở mẫu thức:</p>
          <div class="math-block">${frac('x', 'x − 2')} − ${frac('8', 'x<sup>2</sup> − 4')} = ${frac('5', 'x + 2')}</div>
          <p><b>Câu hỏi:</b> Tìm <b>nghiệm thực</b> của phương trình đã cho.</p>
        `,
        answerPlaceholder: 'Nhập giá trị nghiệm thực x...',
        acceptedAnswers: ['1', 'x = 1'],
        hints: [
          'Bước sống còn số 1 của mọi phương trình phân thức: phân tích mẫu giữa <code>x² − 4 = (x − 2)(x + 2)</code> và ghi rõ <b>Điều kiện xác định (ĐKXĐ)</b> xem <code>x</code> bị cấm nhận những giá trị nào!',
          'Trên miền ĐKXĐ <code>x ≠ 2</code> và <code>x ≠ −2</code>, hãy quy đồng mẫu thức chung <code>(x − 2)(x + 2)</code> rồi khử mẫu để đưa về phương trình bậc hai quen thuộc.',
          'Khi giải phương trình bậc hai ra hai giá trị của <code>x</code>, hãy đối chiếu từng giá trị với ĐKXĐ ở Bước 1: giá trị nào làm mẫu số bằng <code>0</code> là <b>nghiệm ngoại lai</b> phải gạch bỏ ngay!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Ghi khóa chốt ĐKXĐ <code>x ≠ 2</code> và <code>x ≠ −2</code> ngay dòng đầu tiên trước khi quy đồng mẫu chung <code>x<sup>2</sup> − 4 = (x − 2)(x + 2)</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong Toán học, phép chia cho số <code>0</code> là <b>vô nghĩa</b> (không tồn tại). Vì vậy, với phương trình có chữ <code>x</code> nằm dưới mẫu phân thức, tập hợp các giá trị của <code>x</code> làm tất cả các mẫu đều khác <code>0</code> gọi là <i>Điều kiện xác định (ĐKXĐ)</i>. Khi ta nhân hai vế với mẫu chung để khử mẫu, nếu nhân trúng số <code>0</code> thì hai vế vô nghĩa cũng bị ép thành <code>0 = 0</code>, làm mọc thêm những nghiệm "giả" không thuộc ĐKXĐ — Toán học gọi đó là <i>nghiệm ngoại lai</i>!</li>
            <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn học sinh giải phương trình bậc hai sau khử mẫu ra <code>x = 1</code> và <code>x = 2</code> rất đẹp, mừng rỡ kết luận cả hai nghiệm mà quên nhìn lại phân thức đầu tiên <code>x/(x − 2)</code> bị nổ mẫu <code>2 − 2 = 0</code> ngay tại <code>x = 2</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Khóa chặt ĐKXĐ <code>x ≠ ±2</code> ở dòng đầu tiên, quy đồng trên mẫu chung <code>(x − 2)(x + 2)</code>, và bắt buộc đối chiếu nghiệm với ĐKXĐ ở dòng cuối cùng!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích các mẫu thức thành nhân tử và khóa chặt Điều kiện xác định — ĐKXĐ):</b> Quan sát ba mẫu thức xuất hiện trong phương trình là <code>x − 2</code>, <code>x<sup>2</sup> − 4</code> và <code>x + 2</code>. Áp dụng hằng đẳng thức hiệu hai bình phương cho mẫu thức thứ hai: <code>x<sup>2</sup> − 4 = (x − 2)(x + 2)</code>. Phương trình xác định khi và chỉ khi toàn bộ các mẫu thức đồng thời khác <code>0</code>:</p>
          <ul>
            <li><code>x − 2 ≠ 0 ⇔ x ≠ 2</code>.</li>
            <li><code>x + 2 ≠ 0 ⇔ x ≠ −2</code> (khi cả hai điều kiện này thỏa mãn thì tích <code>x<sup>2</sup> − 4 = (x − 2)(x + 2)</code> cũng tự động khác <code>0</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Điều kiện xác định (ĐKXĐ) của phương trình là <code>x ≠ 2</code> và <code>x ≠ −2</code>, với mẫu thức chung gọn nhất là <code>(x − 2)(x + 2)</code>.</p>

          <p><b>Bước 2 (Quy đồng mẫu thức chung và khử mẫu trên miền ĐKXĐ):</b> Với điều kiện <code>x ≠ ±2</code>, ta quy đồng cả hai vế về cùng mẫu thức <code>(x − 2)(x + 2)</code> (nhân tử phụ của phân thức đầu là <code>x + 2</code>, của phân thức giữa là <code>1</code>, của phân thức bên phải là <code>x − 2</code>):</p>
          <div class="math-block">${frac('x(x + 2) − 8', '(x − 2)(x + 2)')} = ${frac('5(x − 2)', '(x − 2)(x + 2)')} &nbsp;⇒&nbsp; x(x + 2) − 8 = 5(x − 2)</div>
          <p>Khai triển hai vế và chuyển toàn bộ hạng tử sang vế trái để thu gọn từng bước:</p>
          <ul>
            <li>Khai triển ngoặc: <code>x<sup>2</sup> + 2x − 8 = 5x − 10</code>.</li>
            <li>Chuyển vế đổi dấu: <code>x<sup>2</sup> + 2x − 5x − 8 + 10 = 0 ⇔ x<sup>2</sup> − 3x + 2 = 0</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trên miền ĐKXĐ, phương trình phân thức tương đương với phương trình bậc hai <code>x<sup>2</sup> − 3x + 2 = 0</code>.</p>

          <p><b>Bước 3 (Phân tích nhân tử tìm nghiệm ứng viên và đối chiếu nghiêm ngặt với ĐKXĐ):</b> Ta tách hạng tử bậc nhất <code>−3x = −x − 2x</code> trong phương trình <code>x<sup>2</sup> − 3x + 2 = 0</code>:</p>
          <ul>
            <li><code>x(x − 1) − 2(x − 1) = 0 ⇔ (x − 1)(x − 2) = 0</code>, sinh ra hai nghiệm ứng viên là <code>x = 1</code> hoặc <code>x = 2</code>.</li>
            <li><b>Đối chiếu với ĐKXĐ (<code>x ≠ 2</code> và <code>x ≠ −2</code>):</b> Giá trị <code>x = 2</code> vi phạm trực tiếp điều kiện <code>x ≠ 2</code> (làm hai mẫu thức <code>x − 2</code> và <code>x<sup>2</sup> − 4</code> bằng <code>0</code>), nên <code>x = 2</code> là <b>nghiệm ngoại lai → LOẠI!</b></li>
            <li>Giá trị <code>x = 1</code> khác <code>2</code> và khác <code>−2</code>, thỏa mãn hoàn toàn ĐKXĐ → <b>NHẬN!</b></li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Sau bước sàng lọc ĐKXĐ, phương trình chỉ có duy nhất một nghiệm thực là <code>x = 1</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp <code>x = 1</code> vào từng phân thức của đề bài gốc để kiểm chứng độc lập: Vế trái bằng <code>1/(1 − 2) − 8/(1<sup>2</sup> − 4) = 1/(−1) − 8/(−3) = −1 + 8/3 = 5/3</code>; Vế phải bằng <code>5/(1 + 2) = 5/3</code>. Hai vế bằng nhau hoàn toàn (<code>5/3 = 5/3</code>) và không có mẫu nào bằng <code>0</code>! Vậy nghiệm thực duy nhất của phương trình là <b>x = 1</b> (nhập <b>1</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Gom riêng vế trái và rút gọn nhân tử ẩn để thấy tận mắt vì sao <code>x = 2</code> là nghiệm ngoại lai!):</b> Vẫn đặt ĐKXĐ <code>x ≠ 2</code> và <code>x ≠ −2</code>. Thay vì khử mẫu cả hai vế ngay lập tức, ta chỉ quy đồng hai phân thức ở vế trái trên mẫu chung <code>(x − 2)(x + 2)</code> rồi phân tích tử thức vừa thu được thành nhân tử:</p>
          <div class="math-block">VT = ${frac('x(x + 2) − 8', '(x − 2)(x + 2)')} = ${frac('x<sup>2</sup> + 2x − 8', '(x − 2)(x + 2)')} = ${frac('(x − 2)(x + 4)', '(x − 2)(x + 2)')}</div>
          <p><b>Bước 2 (Giản ước hợp lệ nhân tử <code>(x − 2) ≠ 0</code> đưa trực tiếp về phương trình bậc nhất):</b> Nhìn vào phân thức cuối cùng, ta hiểu ngay bản chất sâu sắc: chính nhân tử <code>(x − 2)</code> nằm sẵn ở cả tử và mẫu của vế trái là thủ phạm đẻ ra nghiệm giả <code>x = 2</code> khi quy đồng chéo! Với <code>x ≠ ±2</code>, ta giản ước sạch <code>(x − 2)</code> ở tử và mẫu vế trái, phương trình giảm ngay xuống bậc nhất cùng mẫu <code>(x + 2)</code>:</p>
          <ul>
            <li><code>(x + 4)/(x + 2) = 5/(x + 2) ⇔ x + 4 = 5 ⇔ x = 5 − 4 = 1</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Giá trị <code>x = 1</code> thỏa mãn <code>1 ≠ ±2</code> nên là nghiệm duy nhất, không hề phát sinh nghiệm thừa <code>x = 2</code>. Cả hai phương pháp đều thống nhất tuyệt đối nghiệm thực của phương trình là <b>1</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy dùng ký hiệu tương đương "⇔" sai bản chất khi bỏ mẫu thức!</div>Trong bài thi tự luận HSG Toán 8, khi bỏ mẫu <code>(x − 2)(x + 2)</code>, nếu bạn chưa khóa ĐKXĐ mà viết dấu tương đương <code>⇔ x(x + 2) − 8 = 5(x − 2)</code> sẽ bị trừ điểm trình bày ngay, vì hai phương trình KHÔNG tương đương tại <code>x = 2</code>! Phải ghi ĐKXĐ trước rồi viết "Với ĐKXĐ trên, phương trình tương đương..." hoặc dùng dấu suy ra <code>⇒</code> rồi thử lại!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>x = 1</b>. Điều kiện xác định là <code>x ≠ 2</code> và <code>x ≠ −2</code>; quy đồng khử mẫu chung <code>(x − 2)(x + 2)</code> thu được <code>x<sup>2</sup> − 3x + 2 = 0</code> cho <code>x = 1</code> hoặc <code>x = 2</code>, loại nghiệm ngoại lai <code>x = 2</code> vi phạm ĐKXĐ nên chỉ còn <code>x = 1</code>.',
        answerCalcHtml: 'ĐKXĐ: <code>x ≠ ±2</code>. Khử mẫu được <code>x(x + 2) − 8 = 5(x − 2) ⇔ (x − 1)(x − 2) = 0</code>; loại <code>x = 2</code> trái ĐKXĐ, nhận nghiệm duy nhất <b>1</b>.',
        answerVerifyHtml: 'Thay <code>x = 1</code> vào đề gốc: vế trái <code>1/(−1) − 8/(−3) = −1 + 8/3 = 5/3</code> bằng khít vế phải <code>5/(1 + 2) = 5/3</code>; còn tại <code>x = 2</code> mẫu bằng <code>0</code> vô nghĩa.'
      },

      exam4: {
        title: 'Đề 4 (Tuyển Sinh Chuyên): Biện Luận Tham Số m Để Phương Trình Phân Thức Vô Nghiệm (2 Cửa Cấm!)',
        exam: 'Tuyển sinh Chuyên (Biện luận tham số m & Điểm cấm ĐKXĐ)',
        twistSummary: 'Câu hỏi phân loại kinh điển thi Chuyên: Phương trình phân thức vô nghiệm không chỉ khi phương trình hệ quả vô nghiệm, mà còn khi nghiệm duy nhất của nó rơi trúng điểm cấm ĐKXĐ x = 2!',
        statementHtml: `
          <p>Cho phương trình phân thức bậc nhất có chứa tham số thực <code>m</code>:</p>
          <div class="math-block">${frac('m·x − 4', 'x − 2')} = 3</div>
          <p><b>Câu hỏi:</b> Tính <b>tổng tất cả các giá trị của tham số <code>m</code></b> để phương trình đã cho <b>vô nghiệm</b> (theo ẩn <code>x</code>).</p>
        `,
        answerPlaceholder: 'Nhập tổng các giá trị của m...',
        acceptedAnswers: ['5'],
        hints: [
          'Điều kiện xác định (ĐKXĐ) của phương trình là <code>x ≠ 2</code>. Khi nhân chéo <code>x − 2 ≠ 0</code> lên vế phải và gom ẩn <code>x</code> về một vế, bạn thu được phương trình bậc nhất dạng <code>A·x = B</code> nào?',
          'Từ phương trình hệ quả <code>(m − 3)x = −2</code>, trường hợp hiển nhiên thứ nhất làm nó vô nghiệm là hệ số của <code>x</code> bằng <code>0</code> (tức <code>m = 3</code>). Nhưng nếu chỉ trả lời <code>3</code> là bạn đã bỏ sót mất 50% đáp án!',
          'Hãy nhớ điểm cấm ĐKXĐ <code>x ≠ 2</code>! Khi <code>m ≠ 3</code>, phương trình hệ quả có nghiệm duy nhất <code>x = −2/(m − 3)</code>. Nếu nghiệm duy nhất này rơi đúng vào điểm cấm <code>x = 2</code> thì sao? Khi đó nó bị ĐKXĐ gạch bỏ và phương trình gốc cũng <b>vô nghiệm</b>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đưa về <code>(m − 3)x = −2</code> với ĐKXĐ <code>x ≠ 2</code>. Đừng chỉ xét <code>m − 3 = 0</code> — hãy xét thêm trường hợp nghiệm duy nhất của phương trình hệ quả rơi trúng điểm cấm <code>x = 2</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một phương trình ẩn <code>x</code> chứa tham số <code>m</code> gọi là <i>vô nghiệm</i> nếu không có bất kỳ số thực <code>x</code> nào thỏa mãn đồng thời cả hai yêu cầu: (1) thuộc Điều kiện xác định (mẫu khác <code>0</code>), và (2) làm hai vế bằng nhau. Khi ta khử mẫu <code>x − 2 ≠ 0</code> để đưa về phương trình hệ quả dạng <code>A·x = B</code>, có tới <b>hai cánh cửa</b> khiến tập nghiệm sau cùng rỗng: hoặc bản thân <code>A·x = B</code> không có nghiệm nào (<code>A = 0, B ≠ 0</code>), hoặc <code>A·x = B</code> chỉ đẻ ra đúng 1 nghiệm duy nhất nhưng nghiệm đó lại vi phạm ĐKXĐ (<code>x = 2</code>) nên bị loại sạch!</li>
            <li><b>Câu hỏi mở đường:</b> Tới 80% học sinh thi thử Chuyên chỉ xét <code>m − 3 = 0 ⇒ m = 3</code> rồi kết luận luôn đáp số là <code>3</code> — đây là cái bẫy kinh điển nhất của chuyên đề phương trình chứa ẩn ở mẫu có tham số!</li>
            <li><b>Chìa khóa mở bài toán:</b> Luôn kiểm tra song song 2 điều kiện làm tập nghiệm rỗng: <i>Hệ quả vô nghiệm</i> HOẶC <i>Nghiệm duy nhất của hệ quả trùng điểm cấm <code>x = 2</code></i>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định điểm cấm ĐKXĐ và biến đổi tương đương về phương trình bậc nhất có điều kiện):</b> Phân thức ở vế trái có mẫu là <code>x − 2</code>, nên điều kiện xác định (ĐKXĐ) của phương trình là <code>x − 2 ≠ 0 ⇔ x ≠ 2</code>. Với mọi <code>x ≠ 2</code>, ta nhân cả hai vế với <code>(x − 2)</code> và thu gọn về dạng chuẩn <code>A·x = B</code>:</p>
          <div class="math-block">m·x − 4 = 3(x − 2) &nbsp;⇔&nbsp; m·x − 4 = 3x − 6 &nbsp;⇔&nbsp; (m − 3)x = −2 &nbsp;&nbsp;(1)</div>
          <p>Như vậy, phương trình phân thức ban đầu vô nghiệm khi và chỉ khi phương trình bậc nhất <code>(1)</code> <b>không có nghiệm nào thỏa mãn điều kiện <code>x ≠ 2</code></b>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Bài toán quy về tìm tất cả các giá trị của <code>m</code> để phương trình <code>(m − 3)x = −2</code> không có nghiệm nào khác <code>2</code>.</p>

          <p><b>Bước 2 (Phân tích đầy đủ hai trường hợp làm tập nghiệm hợp lệ trở thành tập rỗng):</b> Ta biện luận chặt chẽ phương trình <code>(m − 3)x = −2</code> theo hệ số <code>m − 3</code>:</p>
          <ul>
            <li><b>Trường hợp 1 (Phương trình hệ quả <code>(1)</code> tự nó vô nghiệm):</b> Xét khi hệ số của <code>x</code> bằng <code>0</code>, tức <code>m − 3 = 0 ⇔ m = 3</code>. Thay <code>m = 3</code> vào <code>(1)</code> ta được <code>0 · x = −2</code> (luôn vô lý với mọi số thực <code>x</code>). Do phương trình <code>(1)</code> không có nghiệm nào nên phương trình gốc chắc chắn <b>vô nghiệm</b> ⇒ <b>nhận <code>m = 3</code></b>.</li>
            <li><b>Trường hợp 2 (Phương trình hệ quả <code>(1)</code> có nghiệm duy nhất nhưng rơi trúng điểm cấm <code>x = 2</code>):</b> Xét khi <code>m − 3 ≠ 0 ⇔ m ≠ 3</code>. Khi đó phương trình <code>(1)</code> luôn có đúng một nghiệm duy nhất là <code>x = −2 / (m − 3)</code>. Muốn phương trình gốc <b>vô nghiệm</b>, nghiệm duy nhất này bắt buộc phải bị loại bởi ĐKXĐ, tức là nó phải trùng đúng vào điểm cấm <code>x = 2</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Ngoài giá trị <code>m = 3</code>, còn có nhánh thứ hai tương ứng với phương trình <code>−2 / (m − 3) = 2</code> (với <code>m ≠ 3</code>).</p>

          <p><b>Bước 3 (Giải tìm giá trị <code>m</code> ở Trường hợp 2 và tính tổng tất cả các giá trị <code>m</code> thỏa mãn):</b> Giải điều kiện nghiệm trùng điểm cấm ở Trường hợp 2 (với <code>m ≠ 3</code>):</p>
          <ul>
            <li><code>−2 / (m − 3) = 2 ⇔ 2(m − 3) = −2 ⇔ m − 3 = −1 ⇔ m = 3 − 1 = 2</code> (thỏa mãn điều kiện <code>m ≠ 3</code> của nhánh này ⇒ <b>nhận <code>m = 2</code></b>).</li>
            <li>Với mọi giá trị <code>m</code> khác <code>2</code> và khác <code>3</code>, nghiệm <code>x = −2/(m − 3)</code> tồn tại và khác <code>2</code> nên phương trình gốc luôn có đúng <code>1</code> nghiệm hợp lệ.</li>
            <li>Vậy tập hợp tất cả các giá trị của <code>m</code> để phương trình vô nghiệm là <code>{2; 3}</code>, có tổng bằng: <code>2 + 3 = 5</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Có đúng hai giá trị tham số thỏa mãn là <code>m = 2</code> và <code>m = 3</code>, cho tổng <code>2 + 3 = 5</code>.</p>

          <p><b>Bước 4 (Thử lại trực tiếp từng giá trị của <code>m</code> vào đề gốc &amp; Kết luận):</b> (1) Thay <code>m = 3</code> vào đề gốc được <code>(3x − 4)/(x − 2) = 3 ⇔ 3 + 2/(x − 2) = 3 ⇔ 2/(x − 2) = 0</code>, phân thức có tử số <code>2 ≠ 0</code> nên không bao giờ bằng <code>0</code> ⇒ vô nghiệm ✓. (2) Thay <code>m = 2</code> vào đề gốc được <code>(2x − 4)/(x − 2) = 3 ⇔ 2(x − 2)/(x − 2) = 3</code>; trên miền ĐKXĐ <code>x ≠ 2</code>, vế trái rút gọn thành hằng số <code>2</code>, dẫn tới <code>2 = 3</code> (vô lý với mọi <code>x ≠ 2</code>!) ⇒ vô nghiệm ✓. Vậy tổng tất cả các giá trị của <code>m</code> cần tìm bằng <b>5</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tách phần nguyên của phân thức để nhìn xuyên thấu hai trường hợp đối xứng nhau!):</b> Với ĐKXĐ <code>x ≠ 2</code>, ta tách tử thức <code>mx − 4 = m(x − 2) + (2m − 4)</code> để chia cho mẫu <code>(x − 2)</code> rồi chuyển hằng số <code>m</code> sang vế phải:</p>
          <div class="math-block">${frac('m(x − 2) + (2m − 4)', 'x − 2')} = 3 &nbsp;⇔&nbsp; m + ${frac('2m − 4', 'x − 2')} = 3 &nbsp;⇔&nbsp; ${frac('2m − 4', 'x − 2')} = 3 − m</div>
          <p><b>Bước 2 (Biện luận phân thức dạng <code>A / (x − 2) = B</code> không có nghiệm <code>x ≠ 2</code>):</b> Nhìn vào đẳng thức <code>(2m − 4)/(x − 2) = 3 − m</code> (trong đó mẫu <code>x − 2</code> có thể nhận mọi giá trị thực khác <code>0</code> khi <code>x</code> chạy khắp tập số thực khác <code>2</code>), phân thức này vô nghiệm khi và chỉ khi một trong hai tử/vế bằng <code>0</code> còn vế kia khác <code>0</code>:</p>
          <ul>
            <li><b>Khi tử số bên trái bằng <code>0</code>:</b> <code>2m − 4 = 0 ⇔ m = 2</code>. Khi đó vế trái bằng <code>0</code> với mọi <code>x ≠ 2</code>, còn vế phải bằng <code>3 − 2 = 1 ≠ 0</code> (<code>0 = 1</code> vô nghiệm!).</li>
            <li><b>Khi vế bên phải bằng <code>0</code>:</b> <code>3 − m = 0 ⇔ m = 3</code>. Khi đó tử số bên trái bằng <code>2(3) − 4 = 2 ≠ 0</code>, phân thức <code>2/(x − 2)</code> không bao giờ bằng <code>0</code> (vô nghiệm!).</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nếu cả hai cùng khác <code>0</code> (tức <code>m ≠ 2</code> và <code>m ≠ 3</code>), ta nghịch đảo lấy ngay nghiệm hợp lệ <code>x − 2 = (2m − 4)/(3 − m) ≠ 0</code>! Cách tách phần nguyên làm hai giá trị <code>m = 2</code> và <code>m = 3</code> hiện ra cân xứng hoàn hảo, khẳng định tổng bằng <code>2 + 3 =</code> <b>5</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên thử lại khi tử và mẫu cùng triệt tiêu đồng thời (dạng 0 = 0 cho vô số nghiệm)!</div>Nếu đề bài đổi thành <code>(mx − 6)/(x − 2) = 3</code>, khi bạn giải nghiệm trùng điểm cấm <code>x = 2</code> tại <code>m = 3</code>, thay vào phương trình hệ quả <code>(m − 3)x = 0</code> lại biến thành <code>0·x = 0</code> — lúc đó phương trình có <b>vô số nghiệm <code>x ≠ 2</code></b> chứ KHÔNG vô nghiệm! Vì vậy, sau khi tìm ra các ứng viên <code>m</code>, bước thay ngược từng giá trị <code>m</code> vào đề gốc để kiểm tra là chốt bảo hiểm bắt buộc 100%!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>5</b>. Với ĐKXĐ <code>x ≠ 2</code>, phương trình tương đương <code>(m − 3)x = −2</code>; phương trình gốc vô nghiệm khi <code>m − 3 = 0</code> (cho <code>m = 3</code>) hoặc khi nghiệm duy nhất <code>x = −2/(m − 3)</code> trùng điểm cấm <code>x = 2</code> (cho <code>m = 2</code>), tổng là <code>3 + 2 = 5</code>.',
        answerCalcHtml: 'ĐKXĐ: <code>x ≠ 2</code>, thu gọn được <code>(m − 3)x = −2</code>. Vô nghiệm khi <code>m = 3</code> hoặc khi <code>−2/(m − 3) = 2 ⇔ m = 2</code>; cộng hai giá trị được <code>3 + 2 =</code> <b>5</b>.',
        answerVerifyHtml: 'Thử lại trực tiếp: với <code>m = 3</code> được <code>2/(x − 2) = 0</code> (vô nghiệm); với <code>m = 2</code> trên miền <code>x ≠ 2</code> rút gọn thành <code>2 = 3</code> (vô nghiệm), khớp 100%.'
      }
    },

    // ========================================================================
    // ID 319 — ĐƯỜNG THẲNG OXY, ĐIỂM CỐ ĐỊNH & DIỆN TÍCH SHOELACE
    // ========================================================================
    {
      id: 319,
      code: 'L8 • CĐ 19',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'geo',
      domainOrder: 3,
      domainIcon: '③',
      domainShort: 'Hình học',
      domainLabel: 'Trục 3: Hình Học Phẳng, Đường Tròn & Không Gian 3D',
      curriculumRank: 7.2,
      stars: 2,
      traditions: ['vn', 'us', 'asia'],
      vizId: 'g8_linear_coord_oxy',
      topic: 'Hàm số bậc nhất y = ax + b, Điểm cố định & Hình học tọa độ Oxy',
      shortTitle: 'Đường Thẳng Oxy, Điểm Cố Định & Diện Tích Shoelace',
      exam: 'AMC 10 & Toán 8',
      title: 'Lớp 8 – Chuyên đề 19 (Hình học Tọa độ Oxy): Giao Điểm Trục Tọa Độ, Điểm Cố Định & Công Thức Dây Giày',
      vizTitle: 'Mặt Phẳng Tọa Độ Oxy: Đường Thẳng (d) Chắn Tam Giác Vuông OAB Có Hai Cạnh Góc Vuông 8 × 6',
      vizGuideHtml: 'Di chuyển con trỏ dọc đường thẳng <code>(d): y = −(3/4)x + 6</code> để quan sát hai giao điểm chắn trên trục hoành <code>A(8; 0)</code> và trục tung <code>B(0; 6)</code> cùng miền diện tích tam giác vuông <code>OAB</code>.',
      statementHtml: `
        <p>Trên mặt phẳng tọa độ <code>Oxy</code>, cho đường thẳng <code>(d)</code> là đồ thị của hàm số bậc nhất:</p>
        <div class="math-block">y = −${frac('3', '4')}x + 6</div>
        <p>Đường thẳng <code>(d)</code> cắt trục hoành <code>Ox</code> tại điểm <code>A</code> và cắt trục tung <code>Oy</code> tại điểm <code>B</code>.</p>
        <p><b>Câu hỏi:</b> Tính <b>diện tích tam giác vuông <code>OAB</code></b> (theo đơn vị diện tích mặt phẳng tọa độ).</p>
      `,
      answerPlaceholder: 'Nhập diện tích tam giác OAB...',
      acceptedAnswers: ['24'],
      hints: [
        'Mọi điểm nằm trên trục tung <code>Oy</code> đều có hoành độ bằng bao nhiêu? Hãy thay <code>x = 0</code> vào phương trình đường thẳng <code>(d)</code> để tìm tọa độ điểm <code>B</code> và độ dài đoạn <code>OB</code>!',
        'Ngược lại, mọi điểm nằm trên trục hoành <code>Ox</code> đều có tung độ <code>y = 0</code>. Hãy giải phương trình <code>−(3/4)x + 6 = 0</code> để tìm hoành độ điểm <code>A</code> và độ dài đoạn <code>OA</code>!',
        'Vì hai trục tọa độ <code>Ox</code> và <code>Oy</code> vuông góc với nhau tại gốc <code>O(0; 0)</code>, tam giác <code>OAB</code> vuông tại <code>O</code> nên diện tích bằng nửa tích hai cạnh góc vuông <code>(OA × OB) / 2</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Cho <code>x = 0</code> để tìm giao điểm <code>B</code> trên <code>Oy</code>, cho <code>y = 0</code> để tìm giao điểm <code>A</code> trên <code>Ox</code>, rồi tính diện tích tam giác vuông <code>OAB</code> bằng <code>(OA × OB) ÷ 2</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Mặt phẳng tọa độ <code>Oxy</code> được tạo bởi hai trục số vuông góc với nhau tại gốc <code>O(0; 0)</code>: trục nằm ngang gọi là <i>trục hoành <code>Ox</code></i> (mọi điểm trên <code>Ox</code> có tung độ <code>y = 0</code>), trục thẳng đứng gọi là <i>trục tung <code>Oy</code></i> (mọi điểm trên <code>Oy</code> có hoành độ <code>x = 0</code>). Đồ thị của hàm số bậc nhất <code>y = ax + b</code> (với <code>a ≠ 0</code>) luôn là một đường thẳng cắt cả hai trục tọa độ, và khoảng cách từ điểm <code>A(x<sub>A</sub>; 0)</code> tới gốc <code>O</code> luôn bằng giá trị tuyệt đối <code>OA = |x<sub>A</sub>|</code> (vì độ dài đoạn thẳng không bao giờ âm!).</li>
          <li><b>Câu hỏi mở đường:</b> Nhiều học sinh mới học đồ thị hàm số hay nhầm lẫn đặt <code>y = 0</code> để tìm điểm trên <code>Oy</code> và đặt <code>x = 0</code> để tìm điểm trên <code>Ox</code>, hoặc quên chia đôi khi tính diện tích tam giác vuông!</li>
          <li><b>Chìa khóa mở bài toán:</b> Khẩu quyết không bao giờ nhầm là <i>"Cắt <code>Oy</code> thì <code>x = 0</code>; cắt <code>Ox</code> thì <code>y = 0</code>"</i>, sau đó lấy tích độ dài hai đoạn chắn trên hai trục chia cho <code>2</code>!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Giao điểm hai trục ★',
          title: 'Xác định tường minh tọa độ A, B trên hai trục Ox, Oy & Công thức diện tích tam giác vuông',
          bodyHtml: `
            <p><b>Bước 1 (Tìm tọa độ giao điểm <code>B</code> của đường thẳng <code>(d)</code> với trục tung <code>Oy</code>):</b> Vì điểm <code>B</code> nằm trên trục tung <code>Oy</code> nên hoành độ của điểm <code>B</code> bằng <code>0</code> (tức <code>x<sub>B</sub> = 0</code>). Mặt khác, điểm <code>B</code> cũng thuộc đường thẳng <code>(d): y = −(3/4)x + 6</code> nên tọa độ của <code>B</code> thỏa mãn phương trình của <code>(d)</code>:</p>
            <ul>
              <li>Thay <code>x = 0</code> vào công thức hàm số: <code>y<sub>B</sub> = −(3/4) × 0 + 6 = 0 + 6 = 6</code>.</li>
              <li>Suy ra giao điểm trên trục tung có tọa độ là <code>B(0; 6)</code> (chính là tung độ gốc <code>b = 6</code> của hàm bậc nhất!).</li>
              <li>Độ dài đoạn thẳng nối từ gốc tọa độ <code>O(0; 0)</code> đến điểm <code>B(0; 6)</code> là: <code>OB = |y<sub>B</sub>| = |6| = 6</code> (đơn vị dài).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đường thẳng <code>(d)</code> cắt trục tung <code>Oy</code> tại <code>B(0; 6)</code>, tạo cạnh góc vuông thứ nhất <code>OB = 6</code>.</p>

            <p><b>Bước 2 (Tìm tọa độ giao điểm <code>A</code> của đường thẳng <code>(d)</code> với trục hoành <code>Ox</code>):</b> Vì điểm <code>A</code> nằm trên trục hoành <code>Ox</code> nên tung độ của điểm <code>A</code> bằng <code>0</code> (tức <code>y<sub>A</sub> = 0</code>). Thay <code>y = 0</code> vào phương trình đường thẳng <code>(d)</code> để giải tìm hoành độ <code>x<sub>A</sub></code> từng bước:</p>
            <div class="math-block">−${frac('3', '4')}x<sub>A</sub> + 6 = 0 &nbsp;⇔&nbsp; ${frac('3', '4')}x<sub>A</sub> = 6 &nbsp;⇔&nbsp; x<sub>A</sub> = 6 × ${frac('4', '3')} = ${frac('24', '3')} = 8</div>
            <ul>
              <li>Suy ra giao điểm trên trục hoành có tọa độ là <code>A(8; 0)</code>.</li>
              <li>Độ dài đoạn thẳng nối từ gốc tọa độ <code>O(0; 0)</code> đến điểm <code>A(8; 0)</code> là: <code>OA = |x<sub>A</sub>| = |8| = 8</code> (đơn vị dài).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Đường thẳng <code>(d)</code> cắt trục hoành <code>Ox</code> tại <code>A(8; 0)</code>, tạo cạnh góc vuông thứ hai <code>OA = 8</code>.</p>

            <p><b>Bước 3 (Tính diện tích tam giác vuông <code>OAB</code>):</b> Trong hệ trục tọa độ Đề-các vuông góc <code>Oxy</code>, trục hoành <code>Ox</code> luôn vuông góc với trục tung <code>Oy</code> tại gốc tọa độ <code>O</code>. Vì <code>A ∈ Ox</code>, <code>B ∈ Oy</code> và <code>A, B</code> đều khác <code>O</code>, tam giác <code>OAB</code> là một <b>tam giác vuông tại <code>O</code></b> nhận <code>OA</code> và <code>OB</code> làm hai cạnh góc vuông:</p>
            <ul>
              <li>Áp dụng công thức diện tích tam giác vuông bằng nửa tích độ dài hai cạnh góc vuông:</li>
              <li><code>S<sub>OAB</sub> = (1/2) × OA × OB = (1/2) × 8 × 6 = 48 ÷ 2 = 24</code> (đơn vị diện tích).</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác vuông <code>OAB</code> chính xác bằng <code>24</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại xem hai điểm <code>A(8; 0)</code> và <code>B(0; 6)</code> có thực sự cùng nằm trên đường thẳng <code>(d): y = −(3/4)x + 6</code> hay không: tại <code>A(8; 0)</code>, vế phải bằng <code>−(3/4) × 8 + 6 = −6 + 6 = 0 = y<sub>A</sub></code> ✓; tại <code>B(0; 6)</code>, vế phải bằng <code>−(3/4) × 0 + 6 = 6 = y<sub>B</sub></code> ✓. Cả hai giao điểm đều chính xác và diện tích <code>(8 × 6)/2 = 24</code> hoàn toàn hợp lý. Vậy diện tích tam giác vuông <code>OAB</code> bằng <b>24</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Phương trình đoạn chắn',
          title: 'Biến đổi đại số đưa thẳng về dạng chuẩn x/a + y/b = 1 để đọc ngay hai đoạn chắn',
          bodyHtml: `
            <p><b>Bước 1 (Khử mẫu và chuyển toàn bộ biến <code>x, y</code> về vế trái, hằng số sang vế phải):</b> Từ phương trình <code>y = −(3/4)x + 6</code>, ta nhân cả hai vế với <code>4</code> để làm mất phân số: <code>4y = −3x + 24</code>. Chuyển <code>−3x</code> sang vế trái được phương trình tổng quát đẹp mắt <code>3x + 4y = 24</code>.</p>
            <p><b>Bước 2 (Chia cả hai vế cho hằng số <code>24</code> để tạo Phương trình đoạn chắn <code>x/a + y/b = 1</code>):</b> Chia từng hạng tử của <code>3x + 4y = 24</code> cho <code>24</code> và rút gọn từng phân thức:</p>
            <div class="math-block">${frac('3x', '24')} + ${frac('4y', '24')} = ${frac('24', '24')} &nbsp;⇔&nbsp; ${frac('x', '8')} + ${frac('y', '6')} = 1</div>
            <p>Dạng chuẩn <code>x/a + y/b = 1</code> trong Hình học giải tích có tên là <i>Phương trình đoạn chắn</i> vì chỉ cần liếc mắt vào hai mẫu số là đọc được ngay hai giao điểm trục tọa độ: khi <code>y = 0</code> thì <code>x/8 = 1 ⇒ x = 8</code> (tức <code>A(8; 0)</code>); khi <code>x = 0</code> thì <code>y/6 = 1 ⇒ y = 6</code> (tức <code>B(0; 6)</code>)!</p>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Áp dụng công thức diện tích tam giác chắn hai trục tọa độ <code>S = |a × b| ÷ 2 = |8 × 6| ÷ 2 = 48 ÷ 2 = 24</code>. Phương pháp phương trình đoạn chắn kiểm chứng chéo hoàn hảo đáp số <b>24</b> của Cách 1 và cực kỳ hữu hiệu trong các bài trắc nghiệm tốc độ AMC 10!</p>
          `
        },
        {
          tab: 'Cách 3: Đếm ô lưới & Hình chữ nhật bao',
          title: 'Tư duy trực quan chia đôi hình chữ nhật gốc [0; 8] × [0; 6] & Định lý Pick trên lưới nguyên',
          bodyHtml: `
            <p><b>Bước 1 (Dựng hình chữ nhật bao ngoài trên góc phần tư thứ nhất):</b> Vì hai điểm chắn <code>A(8; 0)</code> và <code>B(0; 6)</code> đều có tọa độ không âm, ta dựng điểm thứ tư <code>C(8; 6)</code> trên lưới tọa độ để khép kín hình chữ nhật <code>OACB</code> có chiều dài <code>OA = 8</code> ô lưới dọc theo trục hoành và chiều rộng <code>OB = 6</code> ô lưới dọc theo trục tung.</p>
            <p><b>Bước 2 (Chia đôi diện tích hình chữ nhật qua đường chéo <code>AB</code> và kiểm tra bằng các điểm nguyên trên cạnh huyền):</b> Đường thẳng <code>(d)</code> nối <code>A(8; 0)</code> với <code>B(0; 6)</code> chính là <b>đường chéo</b> của hình chữ nhật <code>OACB</code>, chia hình chữ nhật thành hai tam giác vuông bằng nhau <code>△OAB = △CBA</code> (c.g.c):</p>
            <div class="math-block">S<sub>OAB</sub> = ${frac('1', '2')} · S<sub>OACB</sub> = ${frac('1', '2')} × (8 × 6) = ${frac('48', '2')} = 24</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Định lý Pick trên lưới nguyên):</b> Trên các cạnh của <code>△OAB</code>, đoạn <code>OA</code> có <code>8</code> đoạn đơn vị, đoạn <code>OB</code> có <code>6</code> đoạn đơn vị, còn đoạn chéo <code>AB</code> có <code>ƯCLN(8, 6) = 2</code> đoạn nguyên (đi qua điểm nguyên chính giữa <code>M(4; 3)</code>!), tổng số điểm lưới trên biên là <code>B<sub>biên</sub> = 8 + 6 + 2 = 16</code> điểm; số điểm nguyên nằm hẳn bên trong tam giác là <code>I<sub>trong</sub> = (7 × 5 − 1)/2 = 17</code> điểm. Theo công thức Pick: <code>S = I<sub>trong</sub> + B<sub>biên</sub>/2 − 1 = 17 + 16/2 − 1 =</code> <b>24</b>, khớp tuyệt đối!</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Quên dấu giá trị tuyệt đối khi hoành độ âm, hoặc lấy nhầm hệ số góc làm đoạn chắn!</div><b>Bẫy 1:</b> Không ít học sinh nhìn phương trình <code>y = −(3/4)x + 6</code> liền lấy luôn hai con số nhìn thấy trên mặt giấy là <code>3/4</code> và <code>6</code> nhân nhau chia đôi! Nhớ rằng <code>−3/4</code> là <b>hệ số góc</b> (độ dốc), không phải hoành độ giao điểm <code>A(8; 0)</code>!<br/><b>Bẫy 2:</b> Nếu đề đổi thành <code>y = (3/4)x + 6</code> thì giao điểm trục hoành là <code>A(−8; 0)</code> có hoành độ âm, nhưng độ dài đoạn thẳng vẫn phải dương <code>OA = |−8| = 8</code> nên diện tích luôn là số dương <code>+24</code> (không bao giờ có diện tích <code>−24</code>)!`,
      mindsetHtml: `
        <p>• <b>Công thức tổng quát diện tích tam giác chắn hai trục:</b> Mọi đường thẳng <code>y = ax + b</code> (với <code>a ≠ 0, b ≠ 0</code>) cắt hai trục tại <code>(0; b)</code> và <code>(−b/a; 0)</code>, tạo tam giác vuông có diện tích tổng quát là <code>S = b<sup>2</sup> / (2|a|)</code>. Thử ngay với <code>a = −3/4, b = 6</code>: <code>S = 6<sup>2</sup> / (2 × 3/4) = 36 / 1.5 = 24</code>!</p>
        <p>• <b>Liên hệ Đồ họa Máy tính (Computer Graphics &amp; Rasterization):</b> Phép cắt đoạn thẳng với các biên trục tọa độ và tính diện tích tam giác định hướng là phép toán nền tảng chạy hàng tỷ lần mỗi giây bên trong card đồ họa GPU khi dựng hình 3D trong trò chơi điện tử!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>24</b>. Đường thẳng <code>(d): y = −(3/4)x + 6</code> cắt trục tung <code>Oy</code> tại <code>B(0; 6)</code> nên <code>OB = 6</code>, và cắt trục hoành <code>Ox</code> tại <code>A(8; 0)</code> nên <code>OA = 8</code>; diện tích tam giác vuông <code>OAB</code> bằng <code>(1/2) × 8 × 6 = 24</code>.',
      answerCalcHtml: 'Giao với <code>Oy</code> (<code>x = 0</code>) được <code>B(0; 6) ⇒ OB = 6</code>; giao với <code>Ox</code> (<code>y = 0</code>) được <code>A(8; 0) ⇒ OA = 8</code>; suy ra <code>S = (8 × 6)/2 =</code> <b>24</b>.',
      answerVerifyHtml: 'Đưa về phương trình đoạn chắn <code>3x + 4y = 24 ⇔ x/8 + y/6 = 1</code>, hai đoạn chắn trên hai trục vuông góc là <code>8</code> và <code>6</code> nên <code>S = 48/2 = 24</code> khớp 100%.',

      exam2: {
        title: 'Đề 2 (HSG Toán 8–9): Tìm Điểm Cố Định I(x₀; y₀) Mà Họ Đường Thẳng (dₘ) Luôn Đi Qua',
        exam: 'HSG Toán 8–9 (Điểm cố định họ đường thẳng)',
        twistSummary: 'Đảo vai trò giữa biến và tham số: gom tất cả các hạng tử chứa tham số m về dạng A·m + B = 0 đúng với mọi m để khóa cứng tâm xoay cố định I(x₀; y₀)!',
        statementHtml: `
          <p>Trên mặt phẳng tọa độ <code>Oxy</code>, xét họ đường thẳng <code>(d<sub>m</sub>)</code> phụ thuộc tham số thực <code>m</code>:</p>
          <div class="math-block">y = (m − 2)x + 3m − 1</div>
          <p>Khi tham số <code>m</code> thay đổi tùy ý trên tập số thực, họ đường thẳng <code>(d<sub>m</sub>)</code> luôn xoay quanh một <b>điểm cố định <code>I(x<sub>0</sub>; y<sub>0</sub>)</code></b>.</p>
          <p><b>Câu hỏi:</b> Tính giá trị của tổng tọa độ <b><code>x<sub>0</sub> + y<sub>0</sub></code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tổng x₀ + y₀...',
        acceptedAnswers: ['2'],
        hints: [
          'Điểm <code>I(x₀; y₀)</code> là điểm cố định của họ đường thẳng nghĩa là: dù <code>m</code> nhận bất kỳ giá trị nào (<code>m = 0, 1, 2, 100, ...</code>), đẳng thức <code>y₀ = (m − 2)x₀ + 3m − 1</code> vẫn <b>luôn luôn đúng</b>!',
          'Hãy nhân phá ngoặc rồi coi <code>m</code> là ẩn chính: gom tất cả các số hạng có chứa <code>m</code> vào một ngoặc, các số hạng không chứa <code>m</code> vào ngoặc còn lại để đưa về dạng <code>A·m + B = 0</code> đúng với <b>mọi <code>m</code></b>!',
          'Đẳng thức bậc nhất <code>A·m + B = 0</code> chỉ đúng với mọi số thực <code>m</code> khi và chỉ khi đồng thời cả hai hệ số <code>A = 0</code> và <code>B = 0</code>. Giải hệ đó bạn tìm được ngay <code>x₀</code> và <code>y₀</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Thay <code>(x<sub>0</sub>; y<sub>0</sub>)</code> vào phương trình rồi gom theo tham số <code>m</code> về dạng <code>(x<sub>0</sub> + 3)m + (−2x<sub>0</sub> − 1 − y<sub>0</sub>) = 0</code> đúng với mọi <code>m</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi tham số <code>m</code> thay đổi, mỗi giá trị của <code>m</code> vẽ ra một đường thẳng khác nhau (ví dụ <code>m = 0</code> cho đường <code>y = −2x − 1</code>; <code>m = 2</code> cho đường <code>y = 5</code>; <code>m = 3</code> cho đường <code>y = x + 8</code>). Nếu tất cả vô số đường thẳng đó đều cùng đi qua chung một chiếc "đinh ghim" <code>I(x<sub>0</sub>; y<sub>0</sub>)</code> trên mặt phẳng — giống như các nan quạt xòe ra từ một chốt quạt duy nhất — thì <code>I(x<sub>0</sub>; y<sub>0</sub>)</code> được gọi là <i>điểm cố định</i> của họ đường thẳng!</li>
            <li><b>Câu hỏi mở đường:</b> Bình thường ta coi <code>x</code> là ẩn số còn <code>m</code> là hằng số đã biết; nếu cứ giữ thói quen để <code>(m − 2)x</code> thì không biết làm sao khử được chữ <code>m</code> biến thiên liên tục!</li>
            <li><b>Chìa khóa mở bài toán:</b> Thực hiện cú <b>đảo vai trò</b> ngoạn mục: coi <code>m</code> mới là biến số chạy tự do! Muốn biểu thức <code>A·m + B</code> bằng <code>0</code> với mọi <code>m</code> thì bắt buộc cả phần nhân với <code>m</code> (là <code>A</code>) lẫn phần tự do (là <code>B</code>) đều phải bằng <code>0</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập điều kiện toán học tương đương của điểm cố định <code>I(x<sub>0</sub>; y<sub>0</sub>)</code>):</b> Gọi <code>I(x<sub>0</sub>; y<sub>0</sub>)</code> là điểm cố định mà họ đường thẳng <code>(d<sub>m</sub>)</code> luôn đi qua khi tham số <code>m</code> thay đổi. Điều này xảy ra khi và chỉ khi tọa độ <code>(x<sub>0</sub>; y<sub>0</sub>)</code> thỏa mãn phương trình của <code>(d<sub>m</sub>)</code> với <b>mọi giá trị thực của <code>m</code></b>:</p>
          <div class="math-block">y<sub>0</sub> = (m − 2)x<sub>0</sub> + 3m − 1 &nbsp;&nbsp;(nghiệm đúng với mọi m ∈ ℝ)</div>
          <p>✅ <b>Chốt Bước 1:</b> Tìm điểm cố định chính là tìm cặp số <code>(x<sub>0</sub>; y<sub>0</sub>)</code> làm đẳng thức trên luôn đúng bất chấp <code>m</code> bằng bao nhiêu.</p>

          <p><b>Bước 2 (Khai triển và gom nhóm theo tham số <code>m</code> về dạng chuẩn <code>A·m + B = 0</code>):</b> Ta nhân phân phối <code>(m − 2)x<sub>0</sub> = m·x<sub>0</sub> − 2x<sub>0</sub></code>, chuyển <code>y<sub>0</sub></code> từ vế trái sang vế phải, rồi đặt thừa số chung <code>m</code> ra ngoài:</p>
          <ul>
            <li>Khai triển và chuyển vế: <code>m·x<sub>0</sub> − 2x<sub>0</sub> + 3m − 1 − y<sub>0</sub> = 0</code> (đúng với mọi <code>m</code>).</li>
            <li>Nhóm các hạng tử chứa <code>m</code> và các hạng tử không chứa <code>m</code>: <code>(x<sub>0</sub> + 3)·m + (−2x<sub>0</sub> − y<sub>0</sub> − 1) = 0</code> (đúng với mọi <code>m</code>).</li>
          </ul>
          <p><i>Chứng minh chặt chẽ bổ đề <code>A·m + B = 0</code> với mọi <code>m</code>:</i> Nếu đẳng thức <code>A·m + B = 0</code> đúng với mọi số thực <code>m</code>, thì khi chọn riêng <code>m = 0</code> ta suy ra ngay <code>A·0 + B = 0 ⇒ B = 0</code>; thay <code>B = 0</code> rồi chọn tiếp <code>m = 1</code> ta suy ra <code>A·1 + 0 = 0 ⇒ A = 0</code>. Ngược lại, khi <code>A = 0</code> và <code>B = 0</code> thì hiển nhiên <code>0·m + 0 = 0</code> luôn đúng với mọi <code>m</code>!</p>
          <p>✅ <b>Chốt Bước 2:</b> Điều kiện cần và đủ để đẳng thức đúng với mọi <code>m</code> là hệ hai phương trình <code>x<sub>0</sub> + 3 = 0</code> và <code>−2x<sub>0</sub> − y<sub>0</sub> − 1 = 0</code>.</p>

          <p><b>Bước 3 (Giải hệ phương trình tìm tọa độ <code>I(x<sub>0</sub>; y<sub>0</sub>)</code> và tính tổng <code>x<sub>0</sub> + y<sub>0</sub></code>):</b> Ta giải tuần tự từng phương trình trong hệ vừa lập:</p>
          <ul>
            <li>Từ phương trình thứ nhất: <code>x<sub>0</sub> + 3 = 0 ⇔ x<sub>0</sub> = −3</code>.</li>
            <li>Thay <code>x<sub>0</sub> = −3</code> vào phương trình thứ hai: <code>−2 × (−3) − y<sub>0</sub> − 1 = 0 ⇔ 6 − y<sub>0</sub> − 1 = 0 ⇔ 5 − y<sub>0</sub> = 0 ⇔ y<sub>0</sub> = 5</code>.</li>
            <li>Suy ra điểm cố định duy nhất của họ đường thẳng là <code>I(−3; 5)</code>.</li>
            <li>Tính tổng hoành độ và tung độ của điểm <code>I</code>: <code>x<sub>0</sub> + y<sub>0</sub> = −3 + 5 = 2</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Họ đường thẳng <code>(d<sub>m</sub>)</code> luôn đi qua điểm cố định <code>I(−3; 5)</code>, cho tổng <code>x<sub>0</sub> + y<sub>0</sub> = 2</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp hoành độ <code>x = −3</code> vào vế phải phương trình họ đường thẳng gốc <code>y = (m − 2)x + 3m − 1</code> với tham số <code>m</code> bất kỳ: ta có <code>y = (m − 2) × (−3) + 3m − 1 = −3m + 6 + 3m − 1 = (−3m + 3m) + (6 − 1) = 5 = y<sub>0</sub></code>! Tham số <code>m</code> tự triệt tiêu hoàn toàn <code>100%</code> không còn dấu vết, chứng tỏ mọi đường thẳng trong họ đều đi qua <code>I(−3; 5)</code>. Vậy tổng <code>x<sub>0</sub> + y<sub>0</sub></code> bằng <b>2</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chiến thuật "Bắt giao điểm hai đường thẳng đặc biệt" rồi thử lại tổng quát):</b> Nếu điểm cố định <code>I(x<sub>0</sub>; y<sub>0</sub>)</code> thuộc mọi đường thẳng trong họ <code>(d<sub>m</sub>)</code>, thì chắc chắn <code>I</code> phải là giao điểm của hai đường thẳng ứng với hai giá trị <code>m</code> đẹp nhất do ta tự chọn!</p>
          <ul>
            <li><b>Chọn <code>m = 2</code></b> (để khử sạch hệ số góc <code>m − 2 = 0</code>!): ta được đường thẳng nằm ngang <code>(d<sub>2</sub>): y = 0·x + 3(2) − 1 = 5</code> ⇒ tung độ bắt buộc phải là <code>y<sub>0</sub> = 5</code>!</li>
            <li><b>Chọn <code>m = 0</code>:</b> ta được đường thẳng <code>(d<sub>0</sub>): y = −2x − 1</code>. Thay <code>y<sub>0</sub> = 5</code> vào được <code>5 = −2x<sub>0</sub> − 1 ⇔ 2x<sub>0</sub> = −6 ⇔ x<sub>0</sub> = −3</code>!</li>
          </ul>
          <p><b>Bước 2 (Bước chứng minh điều kiện đủ bắt buộc — Thế ứng viên <code>I(−3; 5)</code> vào <code>(d<sub>m</sub>)</code> tổng quát):</b> Mới thử tại <code>2</code> giá trị <code>m = 2</code> và <code>m = 0</code> mới chỉ là <i>điều kiện cần</i>. Để bài giải chặt chẽ tuyệt đối (tránh trường hợp đề bậc hai theo <code>m</code> không có điểm cố định chung cho mọi <code>m</code>!), ta thay <code>x = −3</code> vào công thức tổng quát của <code>(d<sub>m</sub>)</code>:</p>
          <div class="math-block">y = (m − 2) · (−3) + 3m − 1 = −3m + 6 + 3m − 1 = 5 = y<sub>0</sub> &nbsp;&nbsp;(∀m ∈ ℝ)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép thế xác nhận <code>I(−3; 5)</code> thực sự nằm trên <code>(d<sub>m</sub>)</code> với mọi <code>m</code> (thử thêm <code>m = 10</code>: <code>y = 8(−3) + 29 = 5</code> ✓). Cộng <code>x<sub>0</sub> + y<sub>0</sub> = −3 + 5 =</code> <b>2</b>, trùng khớp hoàn toàn với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tự luận khi dùng Cách 2: Chỉ lấy giao của 2 đường cụ thể mà QUÊN chứng minh ngược lại với mọi m!</div>Nếu đề nâng cao cho họ đường thẳng chứa <code>m²</code> như <code>y = m²x + 3m − 1</code>, bạn chọn <code>m = 0</code> và <code>m = 1</code> vẫn tìm ra một giao điểm cụ thể, nhưng khi thử với <code>m = 2</code> thì đường thẳng thứ ba lại <b>KHÔNG đi qua điểm đó</b> (họ đường đó không hề có điểm cố định)! Vì vậy nếu giải theo Cách 2, bước thay ngược điểm <code>I</code> vào phương trình tổng quát để thấy <code>m</code> triệt tiêu sạch là bước sống còn không bao giờ được bỏ!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>2</b>. Viết điều kiện <code>I(x<sub>0</sub>; y<sub>0</sub>) ∈ (d<sub>m</sub>)</code> với mọi <code>m</code> thành <code>(x<sub>0</sub> + 3)m + (−2x<sub>0</sub> − y<sub>0</sub> − 1) = 0</code>; đồng nhất hai hệ số bằng <code>0</code> giải được điểm cố định <code>I(−3; 5)</code>, nên <code>x<sub>0</sub> + y<sub>0</sub> = −3 + 5 = 2</code>.',
        answerCalcHtml: 'Gom theo <code>m</code>: <code>(x<sub>0</sub> + 3)m − 2x<sub>0</sub> − 1 − y<sub>0</sub> = 0 ∀m</code> ⇒ <code>x<sub>0</sub> = −3</code> và <code>y<sub>0</sub> = 6 − 1 = 5</code>, tổng <code>−3 + 5 =</code> <b>2</b>.',
        answerVerifyHtml: 'Thay <code>x = −3</code> vào họ đường thẳng gốc với mọi <code>m</code>: <code>y = (m − 2)(−3) + 3m − 1 = −3m + 6 + 3m − 1 = 5</code> (không phụ thuộc <code>m</code>), khớp 100%.'
      },

      exam3: {
        title: 'Đề 3 (HSG Toán 8–9): Tính Khoảng Cách (Đường Cao OH) Từ Gốc Tọa Độ O Tới Đường Thẳng 3x + 4y = 24',
        exam: 'HSG Toán 8–9 (Khoảng cách từ O tới đường thẳng)',
        twistSummary: 'Chưa cần công thức khoảng cách lớp 10, kết hợp giao điểm hai trục tọa độ với Định lý Pythagore và phương pháp cân bằng hai cách tính diện tích tam giác vuông OAB!',
        statementHtml: `
          <p>Trên mặt phẳng tọa độ <code>Oxy</code>, cho đường thẳng <code>(d)</code> có phương trình <code>3x + 4y = 24</code>. Gọi <code>H</code> là chân đường vuông góc hạ từ gốc tọa độ <code>O(0; 0)</code> xuống đường thẳng <code>(d)</code>.</p>
          <p><b>Câu hỏi:</b> Tính <b>độ dài đường cao <code>OH</code></b> (nhập phân số tối giản dạng <code>a/b</code> hoặc số thập phân chính xác).</p>
        `,
        answerPlaceholder: 'Nhập độ dài OH (vd: 24/5 hoặc 4.8)...',
        acceptedAnswers: ['24/5', '4.8'],
        hints: [
          'Hãy tìm hai giao điểm <code>A</code> và <code>B</code> của đường thẳng <code>3x + 4y = 24</code> với trục hoành <code>Ox</code> (cho <code>y = 0</code>) và trục tung <code>Oy</code> (cho <code>x = 0</code>) để đưa đoạn <code>OH</code> vào bên trong tam giác vuông <code>OAB</code>!',
          'Tam giác <code>OAB</code> vuông tại <code>O</code> có hai cạnh góc vuông <code>OA = 8</code> và <code>OB = 6</code>. Hãy áp dụng Định lý Pythagore để tính độ dài cạnh huyền <code>AB</code>!',
          'Bây giờ hãy tính <b>hai lần diện tích tam giác <code>OAB</code></b> theo hai cách khác nhau: một cách theo hai cạnh góc vuông <code>OA × OB</code>, một cách theo cạnh đáy <code>AB</code> nhân đường cao tương ứng <code>OH</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Gọi <code>A(8; 0)</code> và <code>B(0; 6)</code> là giao điểm với hai trục; dùng Pythagore tính cạnh huyền <code>AB</code> rồi cân bằng diện tích <code>OA × OB = AB × OH</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Khoảng cách từ một điểm <code>O</code> đến một đường thẳng <code>(d)</code></i> chính là độ dài đoạn vuông góc ngắn nhất <code>OH</code> kẻ từ <code>O</code> tới <code>(d)</code> (với <code>H ∈ (d)</code> và <code>OH ⊥ (d)</code>). Trong một tam giác vuông <code>OAB</code> vuông tại <code>O</code>, ngoài cách tính diện tích bằng nửa tích hai cạnh góc vuông <code>(1/2)·OA·OB</code>, ta còn có thể coi cạnh huyền <code>AB</code> làm đáy và <code>OH</code> làm đường cao tương ứng để tính diện tích bằng <code>(1/2)·AB·OH</code>. Cho hai biểu thức diện tích bằng nhau ta rút ra ngay hệ thức vàng <code>OA · OB = AB · OH</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu đi viết phương trình đường thẳng qua <code>O</code> vuông góc với <code>(d)</code> rồi giải hệ tọa độ điểm <code>H(72/25; 96/25)</code> và lấy căn khoảng cách thì phép tính phân số mẫu <code>625</code> rất dài và dễ nhầm số học!</li>
            <li><b>Chìa khóa mở bài toán:</b> Đưa thẳng vào tam giác vuông Pythagore kinh điển <code>(6, 8, 10)</code> chắn trên hai trục tọa độ rồi dùng cầu nối diện tích <code>OH = (OA × OB) ÷ AB</code> chỉ trong 15 giây!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định hai giao điểm chắn trên hai trục tọa độ để dựng tam giác vuông <code>OAB</code>):</b> Gọi <code>A</code> và <code>B</code> lần lượt là giao điểm của đường thẳng <code>(d): 3x + 4y = 24</code> với trục hoành <code>Ox</code> và trục tung <code>Oy</code>:</p>
          <ul>
            <li>Cho <code>y = 0</code> thay vào phương trình của <code>(d)</code>: <code>3x + 4 × 0 = 24 ⇔ 3x = 24 ⇔ x = 8</code> ⇒ <code>A(8; 0)</code>, suy ra độ dài cạnh góc vuông thứ nhất là <code>OA = |8| = 8</code>.</li>
            <li>Cho <code>x = 0</code> thay vào phương trình của <code>(d)</code>: <code>3 × 0 + 4y = 24 ⇔ 4y = 24 ⇔ y = 6</code> ⇒ <code>B(0; 6)</code>, suy ra độ dài cạnh góc vuông thứ hai là <code>OB = |6| = 6</code>.</li>
          </ul>
          <p>Vì hai điểm <code>A</code> và <code>B</code> đều thuộc đường thẳng <code>(d)</code> và phân biệt nhau, nên đường thẳng <code>(d)</code> chính là đường thẳng <code>AB</code>, còn <code>OH</code> chính là đường cao ứng với cạnh huyền <code>AB</code> của tam giác vuông <code>OAB</code> (vuông tại <code>O</code>).</p>
          <p>✅ <b>Chốt Bước 1:</b> Tam giác <code>OAB</code> vuông tại <code>O</code> có hai cạnh góc vuông <code>OA = 8</code>, <code>OB = 6</code> và đường cao ứng với cạnh huyền là <code>OH</code>.</p>

          <p><b>Bước 2 (Áp dụng Định lý Pythagore tính độ dài cạnh huyền <code>AB</code>):</b> Xét tam giác <code>OAB</code> vuông tại <code>O</code>, theo Định lý Pythagore bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông:</p>
          <div class="math-block">AB<sup>2</sup> = OA<sup>2</sup> + OB<sup>2</sup> = 8<sup>2</sup> + 6<sup>2</sup> = 64 + 36 = 100</div>
          <p>Vì độ dài đoạn thẳng <code>AB &gt; 0</code> nên <code>AB = √100 = 10</code> (bộ ba số Pythagore vàng <code>6 – 8 – 10</code> gấp đôi bộ <code>3 – 4 – 5</code>).</p>
          <p>✅ <b>Chốt Bước 2:</b> Độ dài cạnh huyền của tam giác vuông <code>OAB</code> bằng <code>AB = 10</code>.</p>

          <p><b>Bước 3 (Cân bằng hai cách tính diện tích tam giác <code>OAB</code> để tìm đường cao <code>OH</code>):</b> Ta biểu diễn diện tích <code>S<sub>OAB</sub></code> theo hai cặp đáy – cao vuông góc khác nhau của cùng một tam giác <code>OAB</code>:</p>
          <ul>
            <li><b>Tính theo hai cạnh góc vuông:</b> <code>S<sub>OAB</sub> = (1/2) × OA × OB</code>.</li>
            <li><b>Tính theo cạnh huyền và đường cao tương ứng:</b> <code>S<sub>OAB</sub> = (1/2) × AB × OH</code> (vì <code>OH ⊥ AB</code> tại <code>H</code>).</li>
            <li>Cho hai biểu thức bằng nhau và nhân <code>2</code> hai vế: <code>AB × OH = OA × OB</code>.</li>
            <li>Thay số đã biết vào: <code>10 × OH = 8 × 6 = 48 ⇔ OH = 48 / 10 = 24/5 = 4.8</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Độ dài đường cao <code>OH</code> bằng phân số tối giản <code>24/5</code> (tức <code>4.8</code>).</p>

          <p><b>Bước 4 (Thử lại bằng hệ thức nghịch đảo bình phương &amp; Kết luận):</b> Trong mọi tam giác vuông, ta có hệ thức kiểm tra độc lập <code>1/OH<sup>2</sup> = 1/OA<sup>2</sup> + 1/OB<sup>2</sup></code> (suy ra từ <code>OA<sup>2</sup> + OB<sup>2</sup> = AB<sup>2</sup></code> chia cho <code>OA<sup>2</sup>·OB<sup>2</sup> = AB<sup>2</sup>·OH<sup>2</sup></code>). Thử lại với kết quả vừa tìm: Vế phải <code>1/8<sup>2</sup> + 1/6<sup>2</sup> = 1/64 + 1/36 = (9 + 16)/576 = 25/576</code>; Vế trái <code>1/(24/5)<sup>2</sup> = 25/576</code> — hai vế khớp nhau tuyệt đối từng con số! Đồng thời <code>OH = 4.8 &lt; min(6, 8)</code> đúng tính chất đường vuông góc ngắn hơn mọi đường xiên. Vậy <code>OH</code> bằng <b>24/5</b> (hoặc <b>4.8</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh bằng Tam giác đồng dạng lớp 8 hoặc tìm trực tiếp tọa độ chân đường cao <code>H</code>):</b> Ngoài phương pháp diện tích, ta có thể kiểm chứng bằng cả hai công cụ độc lập của lớp 8: (a) Xét <code>△OHA</code> (vuông tại <code>H</code>) và <code>△BOA</code> (vuông tại <code>O</code>) có chung góc nhọn <code>∠OAH</code> nên <code>△OHA ∼ △BOA</code> (g.g), suy ra tỉ số đồng dạng <code>OH / BO = OA / BA ⇒ OH = (OA × BO) / BA = 48/10 = 24/5</code>; hoặc (b) Giải tích tọa độ thuần túy tìm thẳng điểm <code>H</code>!</p>
          <p><b>Bước 2 (Tìm tường minh tọa độ chân đường cao <code>H</code> bằng điều kiện vuông góc <code>a<sub>1</sub> · a<sub>2</sub> = −1</code>):</b> Đường thẳng <code>(d): y = −(3/4)x + 6</code> có hệ số góc <code>a<sub>1</sub> = −3/4</code>. Vì <code>OH ⊥ (d)</code> và đi qua gốc <code>O(0; 0)</code> nên đường thẳng <code>OH</code> có hệ số góc <code>a<sub>2</sub> = 4/3</code> (thỏa <code>a<sub>1</sub> · a<sub>2</sub> = −1</code>), phương trình là <code>y = (4/3)x</code>. Thế vào <code>3x + 4y = 24</code>:</p>
          <div class="math-block">3x + 4 · (${frac('4', '3')}x) = 24 &nbsp;⇔&nbsp; ${frac('25', '3')}x = 24 &nbsp;⇒&nbsp; H(${frac('72', '25')}; ${frac('96', '25')})</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính khoảng cách từ <code>O(0; 0)</code> tới <code>H(72/25; 96/25)</code> bằng Pythagore (rút nhân tử chung <code>24/25</code> ra ngoài căn để nhẩm cực nhanh!): <code>OH = √[(24 × 3 / 25)<sup>2</sup> + (24 × 4 / 25)<sup>2</sup>] = (24/25) × √(3<sup>2</sup> + 4<sup>2</sup>) = (24/25) × 5 = 24/5 =</code> <b>4.8</b>, khớp 100%!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chia nhầm cho tổng hai hệ số (3 + 4 = 7) thay vì căn bậc hai √(3² + 4²) = 5!</div>Khi tổng quát hóa thành công thức khoảng cách từ gốc <code>O(0; 0)</code> tới đường thẳng <code>Ax + By = C</code> là <code>d = |C| / √(A² + B²)</code> (ở bài này là <code>24 / √(3² + 4²) = 24/5</code>), một lỗi nhầm rất phổ biến là chia cho <code>|A| + |B| = 3 + 4 = 7</code> ra <code>24/7</code>! Hãy nhớ mẫu số xuất phát từ cạnh huyền Pythagore nên luôn phải là căn bậc hai tổng bình phương <code>√(A² + B²)</code>!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>24/5</b> (hoặc <b>4.8</b>). Đường thẳng <code>3x + 4y = 24</code> cắt hai trục tại <code>A(8; 0)</code> và <code>B(0; 6)</code> tạo tam giác vuông <code>OAB</code> có cạnh huyền <code>AB = √(8<sup>2</sup> + 6<sup>2</sup>) = 10</code>; cân bằng diện tích <code>AB · OH = OA · OB</code> cho <code>OH = 48/10 = 24/5</code>.',
        answerCalcHtml: 'Giao hai trục cho <code>OA = 8, OB = 6 ⇒ AB = √(64 + 36) = 10</code>; từ <code>AB × OH = OA × OB</code> suy ra <code>OH = 48/10 =</code> <b>24/5</b> (<code>4.8</code>).',
        answerVerifyHtml: 'Kiểm tra hệ thức đường cao tam giác vuông: <code>1/OH<sup>2</sup> = 25/576</code> bằng đúng <code>1/8<sup>2</sup> + 1/6<sup>2</sup> = (9 + 16)/576 = 25/576</code>, khớp tuyệt đối.'
      },

      exam4: {
        title: 'Đề 4 (AMC 10 & MATHCOUNTS): Diện Tích Tam Giác Có 3 Đỉnh Tọa Độ Bất Kỳ & Công Thức Dây Giày (Shoelace)',
        exam: 'AMC 10 & MATHCOUNTS (Công thức Shoelace)',
        twistSummary: 'Khi cả 3 đỉnh A(1, 2), B(7, 4), C(3, 8) đều nằm lơ lửng không trùng gốc O hay các trục, dùng Khung hình chữ nhật bao ngoài (Bounding Box) hoặc Công thức Dây giày Gauss để giải sạch không cần căn thức!',
        statementHtml: `
          <p>Trên mặt phẳng tọa độ <code>Oxy</code>, cho tam giác <code>ABC</code> biết tọa độ nguyên của cả ba đỉnh là <code>A(1; 2)</code>, <code>B(7; 4)</code> và <code>C(3; 8)</code>.</p>
          <p><b>Câu hỏi:</b> Tính <b>diện tích tam giác <code>ABC</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập diện tích tam giác ABC...',
        acceptedAnswers: ['16'],
        hints: [
          'Đừng dùng Pythagore tính 3 cạnh <code>√40, √40, √32</code> rồi dùng Heron vì chứa rất nhiều căn vô tỉ! Hãy đóng khung cả 3 đỉnh vào trong một <b>hình chữ nhật bao ngoài</b> có các cạnh song song với hai trục tọa độ: <code>x</code> chạy từ <code>1</code> đến <code>7</code>, <code>y</code> chạy từ <code>2</code> đến <code>8</code>!',
          'Hình vuông bao ngoài có kích thước <code>(7 − 1) × (8 − 2) = 6 × 6</code> (diện tích <code>36</code>). Phần nằm bên ngoài tam giác <code>ABC</code> nhưng bên trong hình vuông chính là <b>3 tam giác vuông ở 3 góc</b> có cạnh hoàn toàn nguyên!',
          'Cách 2 cực nhanh trong AMC 10 (Công thức Dây giày — Shoelace): xếp cột dọc tọa độ <code>(1,2) → (7,4) → (3,8) → (1,2)</code>, lấy tổng tích chéo xuống trừ tổng tích chéo lên rồi chia <code>2</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đóng khung tam giác <code>ABC</code> trong hình vuông lưới <code>[1; 7] × [2; 8]</code> diện tích <code>6 × 6 = 36</code> rồi trừ đi diện tích <code>3</code> tam giác vuông ở ba góc!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi một tam giác nằm xiên trên hệ trục tọa độ (không có cạnh nào nằm ngang hay thẳng đứng), ta không thể nhìn trực tiếp đáy và chiều cao trên lưới. Nhưng nếu vẽ một <i>khung hình chữ nhật nhỏ nhất bao trọn ba đỉnh</i> (có các cạnh song song với trục <code>Ox, Oy</code>, trong Tin học gọi là <i>Bounding Box</i>), thì phần thừa xung quanh luôn tách thành các tam giác vuông có cạnh góc vuông chính là hiệu hai hoành độ <code>Δx</code> và hiệu hai tung độ <code>Δy</code>! Tổng quát hóa phép trừ diện tích khung bao đó bằng đại số sẽ sinh ra <i>Công thức Dây giày (Shoelace Formula)</i> của nhà toán học Gauss!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu lao vào tính độ dài <code>AB, BC, CA</code> và viết phương trình đường cao hạ từ <code>A</code> xuống <code>BC</code>, bạn sẽ tốn 10 phút tính phân số và căn bậc hai trong khi bài toán thực chất chỉ dùng toàn phép nhân trừ số tự nhiên một chữ số!</li>
            <li><b>Chìa khóa mở bài toán:</b> Lấy diện tích hình vuông bao <code>6 × 6 = 36</code> trừ đi ba tam giác vuông ở ba góc, rồi kiểm chứng chéo chỉ trong 10 giây bằng bảng nhân chéo Dây giày!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Dựng khung hình vuông bao ngoài song song với hai trục tọa độ — Kỹ thuật Bounding Box):</b> Quan sát hoành độ và tung độ nhỏ nhất – lớn nhất trong ba đỉnh <code>A(1; 2)</code>, <code>B(7; 4)</code> và <code>C(3; 8)</code>:</p>
          <ul>
            <li>Hoành độ <code>x</code> trải từ <code>x<sub>min</sub> = 1</code> (tại <code>A</code>) đến <code>x<sub>max</sub> = 7</code> (tại <code>B</code>) ⇒ bề ngang của khung là <code>7 − 1 = 6</code>.</li>
            <li>Tung độ <code>y</code> trải từ <code>y<sub>min</sub> = 2</code> (tại <code>A</code>) đến <code>y<sub>max</sub> = 8</code> (tại <code>C</code>) ⇒ bề cao của khung là <code>8 − 2 = 6</code>.</li>
          </ul>
          <p>Ta dựng hình vuông bao ngoài <code>AQRS</code> có các cạnh song song với hai trục tọa độ gồm bốn góc: góc dưới-trái trùng đúng đỉnh <code>A(1; 2)</code>, góc dưới-phải <code>Q(7; 2)</code>, góc trên-phải <code>R(7; 8)</code> và góc trên-trái <code>S(1; 8)</code>. Để ý đỉnh <code>B(7; 4)</code> nằm ngay trên cạnh phải <code>QR</code> (vì <code>x<sub>B</sub> = 7</code>) và đỉnh <code>C(3; 8)</code> nằm ngay trên cạnh trên <code>SR</code> (vì <code>y<sub>C</sub> = 8</code>)!</p>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ tam giác <code>ABC</code> nằm khít bên trong hình vuông <code>AQRS</code> có diện tích <code>S<sub>AQRS</sub> = 6 × 6 = 36</code>.</p>

          <p><b>Bước 2 (Tính diện tích ba tam giác vuông phần bù ở ba góc của hình vuông):</b> Phần diện tích bên trong hình vuông <code>AQRS</code> nhưng nằm ngoài tam giác <code>ABC</code> gồm đúng ba tam giác vuông rời nhau tại ba góc <code>Q, R, S</code>:</p>
          <ul>
            <li><b>Tam giác vuông góc dưới-phải <code>△AQB</code> (vuông tại <code>Q(7; 2)</code>):</b> có cạnh ngang <code>AQ = 7 − 1 = 6</code> và cạnh đứng <code>QB = 4 − 2 = 2</code> ⇒ diện tích <code>S<sub>1</sub> = (1/2) × 6 × 2 = 6</code>.</li>
            <li><b>Tam giác vuông góc trên-phải <code>△BRC</code> (vuông tại <code>R(7; 8)</code>):</b> có cạnh đứng <code>BR = 8 − 4 = 4</code> và cạnh ngang <code>RC = 7 − 3 = 4</code> ⇒ diện tích <code>S<sub>2</sub> = (1/2) × 4 × 4 = 8</code>.</li>
            <li><b>Tam giác vuông góc trên-trái <code>△CSA</code> (vuông tại <code>S(1; 8)</code>):</b> có cạnh ngang <code>SC = 3 − 1 = 2</code> và cạnh đứng <code>SA = 8 − 2 = 6</code> ⇒ diện tích <code>S<sub>3</sub> = (1/2) × 2 × 6 = 6</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tổng diện tích ba tam giác vuông bao quanh ở bên ngoài <code>△ABC</code> là <code>S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = 6 + 8 + 6 = 20</code>.</p>

          <p><b>Bước 3 (Trừ phần bù để chốt diện tích tam giác <code>ABC</code>):</b> Vì hình vuông <code>AQRS</code> được ghép khít không chồng lấn bởi tam giác <code>ABC</code> và ba tam giác vuông ở góc, ta thực hiện phép trừ diện tích:</p>
          <div class="math-block">S<sub>ABC</sub> = S<sub>AQRS</sub> − (S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub>) = 36 − (6 + 8 + 6) = 36 − 20 = 16</div>
          <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác <code>ABC</code> bằng đúng <code>16</code> (đơn vị diện tích).</p>

          <p><b>Bước 4 (Thử lại độc lập bằng tính chất tam giác cân &amp; Kết luận):</b> Để kiểm tra trực tiếp trên bản thân tam giác <code>ABC</code>, ta tính bình phương ba cạnh bằng Pythagore: <code>AB<sup>2</sup> = (7 − 1)<sup>2</sup> + (4 − 2)<sup>2</sup> = 36 + 4 = 40</code>; <code>AC<sup>2</sup> = (3 − 1)<sup>2</sup> + (8 − 2)<sup>2</sup> = 4 + 36 = 40</code>; và <code>BC<sup>2</sup> = (3 − 7)<sup>2</sup> + (8 − 4)<sup>2</sup> = 16 + 16 = 32</code>. Hóa ra <code>△ABC</code> cân tại <code>A</code>! Trung điểm của đáy <code>BC</code> là <code>M((7 + 3)/2; (4 + 8)/2) = M(5; 6)</code>, đường trung tuyến cũng là đường cao <code>AM</code> có <code>AM<sup>2</sup> = (5 − 1)<sup>2</sup> + (6 − 2)<sup>2</sup> = 16 + 16 = 32</code>. Suy ra <code>S<sub>ABC</sub> = (1/2) × BC × AM = (1/2) × √32 × √32 = 32 / 2 = 16</code> ✓! Vậy diện tích tam giác <code>ABC</code> là <b>16</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng Công thức Dây giày — Shoelace Formula của Gauss cho mọi đa giác tọa độ):</b> Viết tuần tự tọa độ ba đỉnh theo vòng khép kín <code>A(1; 2) → B(7; 4) → C(3; 8) → A(1; 2)</code> (nhớ lặp lại đỉnh đầu tiên <code>A(1; 2)</code> ở cuối cùng để khóa dây giày!). Ta tính hai tổng tích chéo như buộc dây giày:</p>
          <ul>
            <li><b>Tổng tích chéo xuống <code>S<sub>xuống</sub> = x<sub>A</sub>y<sub>B</sub> + x<sub>B</sub>y<sub>C</sub> + x<sub>C</sub>y<sub>A</sub></code>:</b> <code>1 × 4 + 7 × 8 + 3 × 2 = 4 + 56 + 6 = 66</code>.</li>
            <li><b>Tổng tích chéo lên <code>S<sub>lên</sub> = y<sub>A</sub>x<sub>B</sub> + y<sub>B</sub>x<sub>C</sub> + y<sub>C</sub>x<sub>A</sub></code>:</b> <code>2 × 7 + 4 × 3 + 8 × 1 = 14 + 12 + 8 = 34</code>.</li>
          </ul>
          <p><b>Bước 2 (Lấy nửa trị tuyệt đối hiệu hai đường chéo — Hoặc tịnh tiến đỉnh <code>A</code> về gốc tọa độ <code>O</code>):</b></p>
          <div class="math-block">S<sub>ABC</sub> = ${frac('1', '2')} · |S<sub>xuống</sub> − S<sub>lên</sub>| = ${frac('|66 − 34|', '2')} = ${frac('32', '2')} = 16</div>
          <p><i>Mẹo nhẩm siêu tốc 3 giây:</i> Tịnh tiến cả tam giác sao cho <code>A(1; 2)</code> về gốc <code>O'(0; 0)</code> (diện tích bất biến khi tịnh tiến!): khi đó <code>B' = (7 − 1; 4 − 2) = (6; 2)</code> và <code>C' = (3 − 1; 8 − 2) = (2; 6)</code>, diện tích bằng ngay <code>|6 × 6 − 2 × 2| ÷ 2 = |36 − 4| ÷ 2 = 16</code>!</p>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả ba góc nhìn — Khung hình vuông bao ngoài, Đường cao tam giác cân <code>AM</code>, và Công thức Dây giày Gauss — đều cho chính xác diện tích bằng <b>16</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai lỗi rất dễ mắc khi bấm Công thức Dây giày (Shoelace)!</div><b>Bẫy 1 (Quên lặp lại đỉnh đầu ở dòng cuối):</b> Nhiều bạn chỉ nhân 2 cặp <code>x<sub>A</sub>y<sub>B</sub> + x<sub>B</sub>y<sub>C</sub></code> mà bỏ quên cặp khóa vòng thứ ba <code>x<sub>C</sub>y<sub>A</sub></code>!<br/><b>Bẫy 2 (Quên chia 2 ở cuối):</b> Hiệu tích chéo <code>|66 − 34| = 32</code> thực chất là diện tích của <b>hình bình hành</b> tạo bởi hai vectơ cạnh <code>AB</code> và <code>AC</code>; diện tích tam giác luôn phải chia <code>2</code> ra <code>16</code>! (Với đa giác 4 đỉnh trở lên, còn phải nhớ liệt kê các đỉnh đúng thứ tự đi vòng quanh chu vi chứ không đi chéo chữ X!).`,
        finalAnswerHtml: 'Đáp số chính thức: <b>16</b>. Đóng khung tam giác <code>ABC</code> trong hình vuông <code>[1; 7] × [2; 8]</code> diện tích <code>6 × 6 = 36</code> rồi trừ diện tích ba tam giác vuông ở góc <code>6 + 8 + 6 = 20</code> (hoặc áp dụng Công thức Dây giày <code>|66 − 34|/2</code>) được <code>S = 16</code>.',
        answerCalcHtml: 'Theo Công thức Dây giày (sau khi tịnh tiến <code>A(1; 2)</code> về gốc được <code>(6; 2)</code> và <code>(2; 6)</code>): <code>S = |6 × 6 − 2 × 2| / 2 = 32 / 2 =</code> <b>16</b>.',
        answerVerifyHtml: 'Kiểm chứng bằng khung hình vuông bao ngoài diện tích <code>6 × 6 = 36</code> trừ ba tam giác vuông ở góc: <code>36 − (6 × 2 / 2 + 4 × 4 / 2 + 2 × 6 / 2) = 36 − 20 = 16</code> khớp 100%.'
      }
    },

    // ========================================================================
    // ID 320 — ĐỊNH LÝ TALET, TAM GIÁC ĐỒNG DẠNG & ĐƯỜNG PHÂN GIÁC
    // ========================================================================
    {
      id: 320,
      code: 'L8 • CĐ 20',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'geo',
      domainOrder: 3,
      domainIcon: '③',
      domainShort: 'Hình học',
      domainLabel: 'Trục 3: Hình Học Phẳng, Đường Tròn & Không Gian 3D',
      curriculumRank: 7.5,
      stars: 3,
      traditions: ['vn', 'us', 'ru_eu'],
      vizId: 'g8_thales_similar_bisector',
      topic: 'Định lý Talet, Tam giác đồng dạng & Tính chất đường phân giác',
      shortTitle: 'Định Lý Talet, Đồng Dạng & Đường Phân Giác',
      exam: 'HSG Toán 8 & AMC 10 (Trung bình điều hòa hình thang)',
      title: 'Lớp 8 – Chuyên đề 20 (Hình học Tỉ số): Định Lý Talet, Trung Bình Điều Hòa Hình Thang & Phân Giác',
      vizTitle: 'Hình Thang ABCD: Đồng Hồ Cát Đồng Dạng △OAB ∼ △OCD & Đoạn Trung Bình Điều Hòa MN Qua O',
      vizGuideHtml: 'Kéo thanh trượt thay đổi độ dài hai đáy <code>AB</code> và <code>CD</code> để thấy giao điểm hai đường chéo <code>O</code> luôn là trung điểm của đoạn <code>MN</code> và độ dài <code>MN = 2·AB·CD/(AB + CD)</code> luôn nhỏ hơn đường trung bình cộng!',
      statementHtml: `
        <p>Cho hình thang <code>ABCD</code> có hai đáy song song là <code>AB = 6 cm</code> và <code>CD = 12 cm</code> (<code>AB ∥ CD</code>). Hai đường chéo <code>AC</code> và <code>BD</code> cắt nhau tại điểm <code>O</code>. Đường thẳng đi qua <code>O</code> và song song với hai đáy cắt cạnh bên <code>AD</code> tại <code>M</code> và cắt cạnh bên <code>BC</code> tại <code>N</code>.</p>
        <p><b>Câu hỏi:</b> Tính độ dài đoạn thẳng <b><code>MN</code></b> (theo đơn vị <code>cm</code>).</p>
      `,
      answerPlaceholder: 'Nhập độ dài đoạn MN (cm)...',
      acceptedAnswers: ['8', '8 cm'],
      hints: [
        'Nhìn cặp "đồng hồ cát" tạo bởi hai đáy song song <code>AB ∥ CD</code> và hai đường chéo cắt nhau tại <code>O</code>: theo hệ quả Định lý Talet (hoặc <code>△OAB ∼ △OCD</code>), tỉ số <code>OA / OC</code> bằng tỉ số hai đáy <code>AB / CD = 6 / 12 = 1 / 2</code>!',
        'Khi <code>OA / OC = 1 / 2</code> thì đoạn <code>OA</code> chiếm mấy phần trên tổng cả đường chéo <code>AC = OA + OC</code>? (Trả lời: <code>OA / AC = 1 / (1 + 2) = 1 / 3</code>!).',
        'Bây giờ hãy xét riêng tam giác <code>ACD</code> có <code>OM ∥ CD</code> (<code>O ∈ AC, M ∈ AD</code>): theo hệ quả Talet thì <code>OM / CD = OA / AC = 1 / 3</code> để tính <code>OM</code>; làm tương tự trong tam giác <code>BCD</code> để tính <code>ON</code> rồi cộng <code>MN = OM + ON</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Dùng đồng hồ cát <code>AB ∥ CD</code> suy ra <code>OA / OC = AB / CD = 1 / 2 ⇒ OA / AC = 1 / 3</code>, rồi áp dụng hệ quả Talet cho <code>OM ∥ CD</code> trong <code>△ACD</code> và <code>ON ∥ CD</code> trong <code>△BCD</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Định lý Talet và Hệ quả</i> phát biểu rất trực quan: nếu một đường thẳng cắt hai cạnh của một tam giác và song song với cạnh thứ ba, thì nó tạo ra một tam giác mới có ba cạnh tương ứng tỉ lệ với ba cạnh của tam giác ban đầu (kể cả khi đường thẳng cắt phần kéo dài ở phía bên kia đỉnh — tạo hình <i>chiếc đồng hồ cát</i>!). Trong hình thang <code>ABCD</code> (đọc vòng quanh chu vi <code>A → B → C → D</code>), hai đáy đối diện là <code>AB, CD</code>, hai cạnh bên là <code>AD, BC</code> và hai đường chéo nằm bên trong là <code>AC, BD</code>.</li>
          <li><b>Câu hỏi mở đường:</b> Phản xạ sai lầm phổ biến nhất của học sinh lớp 8 là nhầm đoạn thẳng đi qua giao điểm hai đường chéo <code>O</code> với <i>đường trung bình của hình thang</i> rồi tính <code>(6 + 12) ÷ 2 = 9 cm</code>! Thực tế <code>O</code> nằm gần đáy nhỏ <code>AB = 6</code> hơn đáy lớn <code>CD = 12</code> nên đoạn <code>MN</code> chắc chắn phải ngắn hơn <code>9 cm</code>!</li>
          <li><b>Chìa khóa mở bài toán:</b> Dùng đồng hồ cát <code>△OAB ∼ △OCD</code> để chuyển tỉ số hai đáy <code>1 : 2</code> sang tỉ số trên đường chéo <code>OA : AC = 1 : 3</code>, từ đó tính riêng từng nửa <code>OM</code> và <code>ON</code>!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Đồng hồ cát & Hệ quả Talet ★',
          title: 'Chuyển tỉ số từ cặp đồng hồ cát sang hai tam giác chứa OM và ON từng bước chặt chẽ',
          bodyHtml: `
            <p><b>Bước 1 (Khai thác mô hình "đồng hồ cát" <code>AB ∥ CD</code> để tìm tỉ số chia trên hai đường chéo):</b> Trong hình thang <code>ABCD</code> (<code>AB ∥ CD</code>), hai đường chéo <code>AC</code> và <code>BD</code> cắt nhau tại <code>O</code>. Xét hai tam giác <code>△OAB</code> và <code>△OCD</code> có <code>AB ∥ CD</code>:</p>
            <ul>
              <li>Ta có <code>∠OAB = ∠OCD</code> (hai góc so le trong) và <code>∠OBA = ∠ODC</code> (hai góc so le trong), nên <code>△OAB ∼ △OCD</code> (g.g) — hoặc áp dụng trực tiếp Hệ quả Định lý Talet cho hai đường thẳng song song cắt hai đường chéo.</li>
              <li>Từ đó suy ra dãy tỉ số bằng nhau: <code>OA / OC = OB / OD = AB / CD = 6 / 12 = 1 / 2</code>.</li>
              <li>Vì điểm <code>O</code> nằm giữa <code>A</code> và <code>C</code> nên <code>AC = OA + OC</code>. Do <code>OC = 2 · OA</code> nên <code>AC = OA + 2 · OA = 3 · OA</code>, suy ra tỉ số <code>OA / AC = 1 / 3</code>.</li>
              <li>Hoàn toàn tương tự trên đường chéo <code>BD</code>: vì <code>OD = 2 · OB</code> nên <code>BD = OB + 2 · OB = 3 · OB</code>, suy ra tỉ số <code>OB / BD = 1 / 3</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Giao điểm hai đường chéo <code>O</code> chia mỗi đường chéo theo tỉ số <code>1 : 2</code> tính từ đáy nhỏ, cho <code>OA / AC = OB / BD = 1 / 3</code>.</p>

            <p><b>Bước 2 (Áp dụng Hệ quả Định lý Talet tính độ dài hai đoạn thành phần <code>OM</code> và <code>ON</code>):</b> Theo giả thiết, đường thẳng <code>MN</code> đi qua <code>O</code> và song song với hai đáy <code>AB, CD</code> (với <code>M ∈ AD</code> và <code>N ∈ BC</code>), nên <code>OM ∥ CD</code> và <code>ON ∥ CD</code>:</p>
            <div class="math-block">Trong △ACD (OM ∥ CD): &nbsp; ${frac('OM', 'CD')} = ${frac('OA', 'AC')} = ${frac('1', '3')} &nbsp;⇒&nbsp; OM = ${frac('1', '3')} × 12 = 4 (cm)</div>
            <p>Ta trình bày tường minh từng tam giác:</p>
            <ul>
              <li><b>Trong tam giác <code>ACD</code>:</b> có <code>O ∈ AC</code>, <code>M ∈ AD</code> và <code>OM ∥ CD</code>. Áp dụng Hệ quả Định lý Talet ta có <code>OM / CD = OA / AC = 1 / 3</code>, suy ra <code>OM = CD × (1/3) = 12 ÷ 3 = 4 (cm)</code>.</li>
              <li><b>Trong tam giác <code>BCD</code>:</b> có <code>O ∈ BD</code>, <code>N ∈ BC</code> và <code>ON ∥ CD</code>. Áp dụng Hệ quả Định lý Talet ta có <code>ON / CD = OB / BD = 1 / 3</code>, suy ra <code>ON = CD × (1/3) = 12 ÷ 3 = 4 (cm)</code>.</li>
            </ul>
            <p><i>(Nhận xét thú vị: Ta vừa chứng minh được tính chất hình học cực đẹp là <code>OM = ON = 4 cm</code> — giao điểm hai đường chéo <code>O</code> luôn là trung điểm của đoạn <code>MN</code> trong mọi hình thang!).</i></p>
            <p>✅ <b>Chốt Bước 2:</b> Hai nửa của đoạn thẳng song song qua <code>O</code> bằng nhau và cùng bằng <code>OM = ON = 4 cm</code>.</p>

            <p><b>Bước 3 (Cộng độ dài hai đoạn thẳng thẳng hàng để tìm <code>MN</code>):</b> Vì cả hai đoạn <code>OM</code> và <code>ON</code> cùng đi qua <code>O</code> song song với <code>CD</code> nằm về hai phía của <code>O</code> trong miền trong hình thang lồi <code>ABCD</code>, ba điểm <code>M, O, N</code> thẳng hàng và <code>O</code> nằm giữa <code>M</code> và <code>N</code>:</p>
            <ul>
              <li><code>MN = MO + ON = 4 + 4 = 8 (cm)</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Độ dài đoạn thẳng <code>MN</code> bằng <code>8 cm</code>.</p>

            <p><b>Bước 4 (Thử lại từ phía đáy nhỏ <code>AB = 6 cm</code> &amp; Kết luận):</b> Để kiểm chứng độc lập không dùng đáy lớn <code>CD</code> ở Bước 2, ta xét ngược lên tam giác <code>DAB</code> có <code>OM ∥ AB</code>: vì <code>OB / OD = 1 / 2</code> nên <code>OD / BD = 2 / 3</code>, theo Hệ quả Talet thì <code>OM / AB = OD / BD = 2 / 3 ⇒ OM = (2/3) × 6 = 4 cm</code> ✓! Tương tự trong <code>△CAB</code> có <code>ON / AB = OC / AC = 2 / 3 ⇒ ON = (2/3) × 6 = 4 cm</code> ✓! Hai chiều tính từ đáy trên và đáy dưới khớp nhau 100%, đồng thời <code>6 &lt; 8 &lt; 12</code> hoàn toàn hợp lý. Vậy độ dài đoạn <code>MN</code> là <b>8 cm</b> (nhập <b>8</b>).</p>
          `
        },
        {
          tab: 'Cách 2: Bổ đề Trung bình điều hòa',
          title: 'Chứng minh đẳng thức tổng tỉ số 1/OM = 1/AB + 1/CD & Công thức Trung bình điều hòa 2ab/(a+b)',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập hai tỉ số Talet trên cùng một cạnh bên <code>AD</code> để cộng triệt tiêu tỉ số đoạn thẳng):</b> Không cần đi qua giao điểm <code>O</code> để chia tỉ lệ hai đường chéo trước, ta áp dụng thẳng Hệ quả Định lý Talet cho đoạn <code>OM</code> trong hai tam giác chung cạnh bên <code>AD</code> là <code>△ACD</code> (có <code>OM ∥ CD</code>) và <code>△DBA</code> (có <code>OM ∥ AB</code>):</p>
            <ul>
              <li>Trong <code>△ACD</code>: <code>OM / CD = AM / AD</code>.</li>
              <li>Trong <code>△DBA</code>: <code>OM / AB = DM / AD</code>.</li>
            </ul>
            <p><b>Bước 2 (Cộng vế theo vế hai đẳng thức để xuất hiện bất biến <code>(AM + DM) / AD = 1</code>):</b> Vì <code>M</code> nằm trên cạnh bên <code>AD</code> nên <code>AM + DM = AD</code>. Cộng hai tỉ số lại:</p>
            <div class="math-block">${frac('OM', 'CD')} + ${frac('OM', 'AB')} = ${frac('AM + DM', 'AD')} = 1 &nbsp;⇒&nbsp; ${frac('1', 'OM')} = ${frac('1', 'AB')} + ${frac('1', 'CD')} &nbsp;⇒&nbsp; OM = ${frac('AB · CD', 'AB + CD')}</div>
            <p>Hoàn toàn tương tự trên cạnh bên <code>BC</code> ta cũng có <code>ON = (AB · CD)/(AB + CD)</code>, dẫn tới công thức <b>Trung bình điều hòa</b> nổi tiếng cho mọi hình thang: <code>MN = OM + ON = (2 · AB · CD) / (AB + CD)</code>!</p>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>AB = 6</code> và <code>CD = 12</code> vào công thức Trung bình điều hòa: <code>MN = (2 × 6 × 12) ÷ (6 + 12) = 144 ÷ 18 = 8 (cm)</code>. Kết quả khớp tuyệt đối với Cách 1 là <b>8 cm</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Nội suy theo chiều cao',
          title: 'Góc nhìn biến thiên bậc nhất của bề ngang thiết diện song song theo chiều cao hình thang',
          bodyHtml: `
            <p><b>Bước 1 (Tìm tỉ lệ khoảng cách từ <code>O</code> tới hai đáy <code>AB</code> và <code>CD</code>):</b> Kẻ đường thẳng qua <code>O</code> vuông góc với hai đáy, cắt <code>AB</code> tại <code>H<sub>1</sub></code> và cắt <code>CD</code> tại <code>H<sub>2</sub></code>. Khi đó <code>OH<sub>1</sub></code> và <code>OH<sub>2</sub></code> chính là hai đường cao tương ứng của cặp tam giác đồng dạng <code>△OAB ∼ △OCD</code>. Vì tỉ số hai đường cao tương ứng bằng tỉ số đồng dạng, ta có <code>OH<sub>1</sub> / OH<sub>2</sub> = AB / CD = 6 / 12 = 1 / 2</code>. Vậy đường thẳng <code>MN</code> nằm cách đáy trên <code>AB</code> một khoảng bằng <code>1/3</code> chiều cao hình thang, và cách đáy dưới <code>CD</code> một khoảng bằng <code>2/3</code> chiều cao hình thang!</p>
            <p><b>Bước 2 (Tính bề rộng thiết diện <code>MN</code> bằng trung bình cộng có trọng số theo khoảng cách):</b> Khi một thanh ngang trượt song song từ đáy trên <code>AB = 6</code> xuống đáy dưới <code>CD = 12</code>, độ dài của nó tăng đều (bậc nhất) theo chiều sâu hạ xuống (tổng cộng tăng thêm <code>12 − 6 = 6 cm</code> trên toàn bộ chiều cao <code>H</code>). Vì <code>MN</code> mới đi xuống được <code>1/3</code> chiều cao tính từ <code>AB</code>, độ dài của nó tăng thêm đúng <code>(1/3) × 6 = 2 cm</code> so với <code>AB</code>:</p>
            <div class="math-block">MN = AB + ${frac('1', '3')}(CD − AB) = ${frac('2', '3')}AB + ${frac('1', '3')}CD = ${frac('2', '3')} × 6 + ${frac('1', '3')} × 12 = 4 + 4 = 8 (cm)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách nhìn nội suy tuyến tính giải thích trực quan vì sao đường trung bình (ở <code>1/2</code> chiều cao) dài <code>6 + (1/2)×6 = 9 cm</code>, còn đoạn <code>MN</code> qua <code>O</code> (ở <code>1/3</code> chiều cao, gần đáy nhỏ hơn) dài đúng <b>8 cm</b>!</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Nhầm MN = (AB + CD)/2 = 9 cm (Trung bình cộng) thay vì 2·AB·CD/(AB + CD) = 8 cm (Trung bình điều hòa)!</div>Hãy phân biệt thật sắc nét <b>3 đoạn thẳng đặc biệt song song hai đáy</b> của hình thang có hai đáy <code>a = 6, b = 12</code>:<br/>• Đoạn qua <b>giao điểm hai đường chéo O</b> (Trung bình điều hòa): <code>2ab/(a + b) = 8 cm</code> (nhỏ nhất).<br/>• <b>Đường trung bình</b> nối trung điểm hai cạnh bên (Trung bình cộng): <code>(a + b)/2 = 9 cm</code>.<br/>• Đoạn chia hình thang thành <b>hai phần có diện tích bằng nhau</b> (Căn trung bình bình phương): <code>√[(a² + b²)/2] = √90 ≈ 9.49 cm</code> (lớn nhất)!`,
      mindsetHtml: `
        <p>• <b>Sự thống nhất đáng kinh ngạc giữa Hình học, Vật lý &amp; Chuyển động:</b> Công thức <code>MN = 2ab/(a + b)</code> giống hệt công thức <i>vận tốc trung bình</i> của một chiếc xe đi nửa quãng đường đầu với vận tốc <code>a = 6</code>, về với vận tốc <code>b = 12</code> (<code>v<sub>tb</sub> = 8</code>), và công thức <i>hai điện trở mắc song song</i> (<code>1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub></code>)!</p>
        <p>• <b>Liên hệ Thị giác Máy tính (Phối cảnh 3D &amp; Đường chân trời):</b> Trong phép chiếu phối cảnh của camera xe tự hành, hai vạch kẻ đường song song ngoài đời thực hội tụ trên ảnh phẳng thành hình thang, và giao điểm hai đường chéo <code>O</code> chính là tâm thật (centroid) của ô mặt đường ngoài không gian 3D!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>8 cm</b>. Từ <code>AB ∥ CD</code> có <code>△OAB ∼ △OCD</code> cho <code>OA/OC = OB/OD = 6/12 = 1/2</code> nên <code>OA/AC = OB/BD = 1/3</code>; áp dụng Hệ quả Talet cho <code>OM ∥ CD</code> và <code>ON ∥ CD</code> được <code>OM = ON = 12/3 = 4 cm</code>, vậy <code>MN = 4 + 4 = 8 cm</code>.',
      answerCalcHtml: 'Theo công thức trung bình điều hòa hình thang (từ Hệ quả Talet): <code>MN = 2 × AB × CD / (AB + CD) = (2 × 6 × 12) / (6 + 12) = 144 / 18 =</code> <b>8 cm</b>.',
      answerVerifyHtml: 'Kiểm chứng hai chiều: từ đáy lớn tính được <code>OM = (1/3) × 12 = 4</code>; từ đáy nhỏ tính được <code>OM = (2/3) × 6 = 4</code>; đối xứng <code>ON = 4</code> nên <code>MN = 8 cm</code> khớp 100%.',

      exam2: {
        title: 'Đề 2 (HSG Toán 8 & MATHCOUNTS): Định Lý Đường Phân Giác Trong Tam Giác & Chia Tỉ Lệ Tổng Cạnh Đáy',
        exam: 'HSG Toán 8 & MATHCOUNTS (Đường phân giác)',
        twistSummary: 'Áp dụng Định lý đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề, kết hợp tính chất dãy tỉ số bằng nhau khi biết tổng độ dài cạnh đáy BC = 25 cm.',
        statementHtml: `
          <p>Cho tam giác <code>ABC</code> có độ dài ba cạnh lần lượt là <code>AB = 12 cm</code>, <code>AC = 18 cm</code> và <code>BC = 25 cm</code>. Tia phân giác trong của góc <code>BAC</code> cắt cạnh đối diện <code>BC</code> tại điểm <code>D</code>.</p>
          <p><b>Câu hỏi:</b> Tính độ dài đoạn thẳng <b><code>BD</code></b> (theo đơn vị <code>cm</code>).</p>
        `,
        answerPlaceholder: 'Nhập độ dài đoạn BD (cm)...',
        acceptedAnswers: ['10', '10 cm'],
        hints: [
          'Theo Định lý đường phân giác của tam giác, tia phân giác <code>AD</code> của góc <code>A</code> chia cạnh đối diện <code>BC</code> thành hai đoạn <code>BD</code> và <code>DC</code> tỉ lệ với hai cạnh kề nào? Hãy chú ý ghép đúng cặp kề nhau (<code>BD</code> kề với <code>AB</code>, <code>DC</code> kề với <code>AC</code>)!',
          'Rút gọn tỉ số <code>BD / DC = AB / AC = 12 / 18 = 2 / 3</code>. Nghĩa là nếu coi <code>BD</code> gồm <code>2</code> phần bằng nhau thì <code>DC</code> gồm <code>3</code> phần bằng nhau!',
          'Tổng hai đoạn là cả cạnh <code>BC = BD + DC = 25 cm</code> (tương ứng với <code>2 + 3 = 5</code> phần). Hãy tính giá trị <code>1</code> phần rồi nhân <code>2</code> để tìm <code>BD</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Theo tính chất đường phân giác, <code>BD / DC = AB / AC = 12 / 18 = 2 / 3</code>; kết hợp với tổng <code>BD + DC = BC = 25 cm</code> để giải tìm <code>BD</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Tia phân giác trong</i> <code>AD</code> của góc <code>A</code> là tia nằm giữa hai cạnh <code>AB, AC</code> và chia góc <code>A</code> thành hai góc nhỏ bằng nhau (<code>∠BAD = ∠CAD</code>). <i>Định lý đường phân giác trong tam giác</i> khẳng định: chân đường phân giác <code>D</code> chia cạnh đối diện <code>BC</code> thành hai đoạn thẳng tỉ lệ thuận với hai cạnh kề hai đoạn ấy, tức <code>BD / DC = AB / AC</code> (bản chất vì điểm <code>D</code> trên phân giác cách đều hai cạnh <code>AB</code> và <code>AC</code>, nên tỉ số diện tích hai tam giác <code>△ABD</code> và <code>△ACD</code> vừa bằng <code>AB / AC</code> vừa bằng <code>BD / DC</code>!).</li>
            <li><b>Câu hỏi mở đường:</b> Hai lỗi trượt điểm thường gặp nhất là: (1) Nhầm đường phân giác với đường trung tuyến nên chia đôi <code>BD = 25 ÷ 2 = 12.5 cm</code>; hoặc (2) Lập sai mẫu số <code>BD / BC = AB / AC</code> (tức <code>BD / 25 = 2 / 3</code>)!</li>
            <li><b>Chìa khóa mở bài toán:</b> Rút gọn tỉ số <code>BD : DC = 12 : 18 = 2 : 3</code>, lấy tổng số phần <code>2 + 3 = 5</code> chia vào <code>BC = 25 cm</code> được mỗi phần <code>5 cm</code>, nhân <code>2</code> ra ngay <code>BD = 10 cm</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Áp dụng Định lý đường phân giác trong tam giác <code>ABC</code> để lập tỉ số rút gọn):</b> Xét tam giác <code>ABC</code> có <code>AD</code> là tia phân giác trong của góc <code>BAC</code> (với <code>D ∈ BC</code>). Theo Định lý đường phân giác của tam giác, chân phân giác <code>D</code> chia cạnh đối diện <code>BC</code> thành hai đoạn <code>BD</code> và <code>DC</code> tỉ lệ với hai cạnh kề tương ứng là <code>AB</code> và <code>AC</code>:</p>
          <div class="math-block">${frac('BD', 'DC')} = ${frac('AB', 'AC')} = ${frac('12', '18')} = ${frac('2', '3')}</div>
          <p><i>(Chia cả tử và mẫu của <code>12/18</code> cho <code>ƯCLN(12, 18) = 6</code> ta được phân số tối giản <code>2/3</code>).</i></p>
          <p>✅ <b>Chốt Bước 1:</b> Hai đoạn thẳng trên cạnh đáy có tỉ số tối giản là <code>BD / DC = 2 / 3</code>, tương đương dãy tỉ số <code>BD / 2 = DC / 3</code>.</p>

          <p><b>Bước 2 (Kết hợp điều kiện tổng độ dài cạnh đáy <code>BC = 25 cm</code> và tính chất dãy tỉ số bằng nhau):</b> Vì <code>AD</code> là tia phân giác <i>trong</i> của góc <code>BAC</code> nên giao điểm <code>D</code> nằm giữa hai đỉnh <code>B</code> và <code>C</code> trên đoạn thẳng <code>BC</code>, suy ra:</p>
          <ul>
            <li><code>BD + DC = BC = 25 (cm)</code>.</li>
            <li>Áp dụng tính chất của dãy tỉ số bằng nhau cho <code>BD / 2 = DC / 3</code>:</li>
            <li><code>BD / 2 = DC / 3 = (BD + DC) / (2 + 3) = 25 / 5 = 5</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Giá trị chung của mỗi phần tỉ lệ bằng <code>5 cm</code>.</p>

          <p><b>Bước 3 (Tính tường minh độ dài đoạn <code>BD</code> và đoạn <code>DC</code>):</b> Từ kết quả <code>BD / 2 = DC / 3 = 5</code> ở Bước 2, ta nhân quy đồng tìm độ dài từng đoạn:</p>
          <ul>
            <li>Độ dài đoạn cần tìm: <code>BD = 2 × 5 = 10 (cm)</code>.</li>
            <li>Độ dài đoạn còn lại trên cạnh đáy: <code>DC = 3 × 5 = 15 (cm)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Độ dài đoạn thẳng <code>BD</code> bằng <code>10 cm</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại đồng thời cả ba điều kiện hình học của đề bài: (1) Bất đẳng thức tam giác cho ba cạnh gốc <code>12 + 18 = 30 &gt; 25</code> (tam giác <code>ABC</code> tồn tại hợp lệ ✓); (2) Tổng hai đoạn trên cạnh đáy <code>BD + DC = 10 + 15 = 25 cm = BC</code> ✓; (3) Tỉ số phân giác <code>BD / DC = 10 / 15 = 2 / 3</code> và <code>AB / AC = 12 / 18 = 2 / 3</code> bằng nhau tuyệt đối, đồng thời cạnh kề <code>AB = 12 &lt; AC = 18</code> kéo theo hình chiếu tương ứng <code>BD = 10 &lt; DC = 15</code> đúng chiều lớn nhỏ ✓. Vậy độ dài đoạn <code>BD</code> là <b>10 cm</b> (nhập <b>10</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh và giải trực tiếp bằng Phương pháp Tỉ số diện tích hoặc Kẻ đường phụ Talet — Không cần nhớ công thức phân giác!):</b> Ta có hai cách chứng minh ngay từ gốc: (a) <i>Góc nhìn diện tích:</i> Kẻ <code>DH ⊥ AB</code> và <code>DK ⊥ AC</code>; vì <code>D</code> nằm trên tia phân giác góc <code>A</code> nên cách đều hai cạnh của góc: <code>DH = DK = h</code>. Do đó tỉ số diện tích là <code>S<sub>ABD</sub> / S<sub>ACD</sub> = ((1/2)·AB·h) / ((1/2)·AC·h) = AB / AC = 12 / 18 = 2 / 3</code>. Mặt khác hai tam giác <code>△ABD</code> và <code>△ACD</code> có chung đường cao hạ từ đỉnh <code>A</code> xuống đường thẳng <code>BC</code> nên tỉ số diện tích cũng bằng tỉ số hai đáy <code>BD / DC</code>!</p>
          <p><b>Bước 2 (Góc nhìn kẻ đường thẳng song song Talet trực tiếp ra tổng số phần):</b> Qua đỉnh <code>C</code> kẻ đường thẳng song song với phân giác <code>AD</code>, cắt tia đối của tia <code>AB</code> tại điểm <code>E</code>. Khi đó <code>∠AEC = ∠BAD</code> (đồng vị) và <code>∠ACE = ∠CAD</code> (so le trong); vì <code>∠BAD = ∠CAD</code> nên <code>∠AEC = ∠ACE</code>, tức <code>△ACE</code> cân tại <code>A</code> ⇒ <code>AE = AC = 18 cm</code>! Suy ra cả đoạn thẳng nối dài <code>BE = BA + AE = 12 + 18 = 30 cm</code>. Áp dụng Định lý Talet cho <code>AD ∥ EC</code> trong <code>△BEC</code>:</p>
          <div class="math-block">${frac('BD', 'BC')} = ${frac('BA', 'BE')} = ${frac('AB', 'AB + AC')} = ${frac('12', '12 + 18')} = ${frac('12', '30')} = ${frac('2', '5')}</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhân <code>BC = 25 cm</code> lên vế phải được ngay <code>BD = (2/5) × 25 = 10 (cm)</code>! Cả phương pháp diện tích lẫn phương pháp kẻ đường phụ Talet đều khẳng định đáp số chính xác là <b>10 cm</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy kinh điển: Ghép chéo nhầm cạnh kề (BD đi với AC) &amp; Nhầm phân giác trong với phân giác ngoài!</div><b>Bẫy 1:</b> Nhiều bạn viết ngược thứ tự <code>BD / DC = AC / AB = 3 / 2</code> dẫn tới <code>BD = 15 cm</code>! Mẹo kiểm tra cực nhanh trong 1 giây: cạnh <code>AB = 12</code> <b>ngắn hơn</b> cạnh <code>AC = 18</code>, nên đoạn <code>BD</code> (nằm phía <code>B</code>) bắt buộc phải <b>ngắn hơn</b> đoạn <code>DC</code> (<code>10 &lt; 15</code>)!<br/><b>Bẫy 2:</b> Nếu đề nâng cao hỏi <i>tia phân giác ngoài</i> tại góc <code>A</code> cắt đường thẳng <code>BC</code> tại <code>D'</code>, tỉ số vẫn là <code>D'B / D'C = AB / AC = 2 / 3</code> nhưng lúc đó <code>B</code> nằm giữa <code>D'</code> và <code>C</code> nên phải dùng <b>hiệu</b> <code>D'C − D'B = BC = 25</code> chứ không phải tổng!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>10 cm</b>. Áp dụng Định lý đường phân giác trong tam giác <code>ABC</code> có <code>BD/DC = AB/AC = 12/18 = 2/3</code>; kết hợp với <code>BD + DC = BC = 25 cm</code> thu được <code>BD = 25 × 2 / (2 + 3) = 10 cm</code>.',
        answerCalcHtml: 'Theo tính chất phân giác <code>BD / DC = 12 / 18 = 2 / 3</code> và <code>BD + DC = 25</code>, suy ra <code>BD = (2 / 5) × 25 =</code> <b>10 cm</b>.',
        answerVerifyHtml: 'Kiểm tra lại: với <code>BD = 10 cm</code> thì <code>DC = 25 − 10 = 15 cm</code>; tỉ số <code>BD / DC = 10 / 15 = 2 / 3</code> bằng khít <code>AB / AC = 12 / 18 = 2 / 3</code>.'
      },

      exam3: {
        title: 'Đề 3 (AMC 10 & HSG Toán 8): Hình Vuông Nội Tiếp Tam Giác Vuông — Sức Mạnh Tam Giác Đồng Dạng & Chia Diện Tích',
        exam: 'AMC 10 & HSG Toán 8 (Hình vuông nội tiếp tam giác vuông)',
        twistSummary: 'Đặt cạnh hình vuông là x rồi dùng Tam giác đồng dạng △BDE ∼ △BAC (hoặc nối đường chéo AE tách diện tích) để rút ra công thức trung bình điều hòa một nửa x = ab/(a + b)!',
        statementHtml: `
          <p>Cho tam giác <code>ABC</code> vuông tại <code>A</code> có hai cạnh góc vuông là <code>AB = 10 cm</code> và <code>AC = 15 cm</code>. Dựng hình vuông <code>ADEF</code> nội tiếp trong tam giác <code>ABC</code> sao cho điểm <code>D</code> thuộc cạnh <code>AB</code>, điểm <code>F</code> thuộc cạnh <code>AC</code> và đỉnh <code>E</code> nằm trên cạnh huyền <code>BC</code>.</p>
          <p><b>Câu hỏi:</b> Tính <b>độ dài cạnh của hình vuông <code>ADEF</code></b> (theo đơn vị <code>cm</code>).</p>
        `,
        answerPlaceholder: 'Nhập độ dài cạnh hình vuông (cm)...',
        acceptedAnswers: ['6', '6 cm'],
        hints: [
          'Gọi <code>x</code> (<code>cm</code>, với <code>0 &lt; x &lt; 10</code>) là độ dài cạnh của hình vuông <code>ADEF</code>. Khi đó <code>AD = DE = x</code>, vậy đoạn thẳng còn lại <code>BD</code> trên cạnh <code>AB = 10 cm</code> biểu diễn theo <code>x</code> là gì?',
          'Vì <code>ADEF</code> là hình vuông nên <code>DE ⊥ AB</code>, mà tam giác <code>ABC</code> vuông tại <code>A</code> nên <code>AC ⊥ AB</code>. Suy ra <code>DE ∥ AC</code>! Hãy viết tỉ số đồng dạng giữa tam giác vuông nhỏ <code>△BDE</code> và tam giác vuông lớn <code>△BAC</code>!',
          'Từ phương trình tỉ lệ <code>DE / AC = BD / BA</code>, thay <code>x / 15 = (10 − x) / 10</code> rồi nhân chéo giải phương trình bậc nhất tìm <code>x</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Gọi cạnh hình vuông là <code>x</code> thì <code>DE = x</code> và <code>BD = 10 − x</code>; dùng <code>DE ∥ AC</code> suy ra <code>x / 15 = (10 − x) / 10</code> để giải tìm <code>x</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một hình vuông <code>ADEF</code> gọi là <i>nội tiếp</i> ở góc vuông <code>A</code> của tam giác vuông <code>ABC</code> khi hai cạnh liên tiếp <code>AD, AF</code> nằm ép dọc theo hai cạnh góc vuông <code>AB, AC</code>, còn đỉnh đối diện <code>E</code> chạm khít lên cạnh huyền <code>BC</code>. Nhờ bốn góc của hình vuông đều bằng <code>90°</code> và bốn cạnh bằng nhau (gọi là <code>x</code>), các cạnh <code>DE</code> và <code>EF</code> tự động song song với <code>AC</code> và <code>AB</code>, cắt ra hai tam giác vuông nhỏ ở hai đầu hoàn toàn <i>đồng dạng</i> với tam giác vuông lớn <code>ABC</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Một số bạn mất nhiều thời gian tính cạnh huyền <code>BC = √(10<sup>2</sup> + 15<sup>2</sup>) = √325 = 5√13</code> rồi bị kẹt giữa đống căn bậc hai! Chú ý rằng ta chỉ cần tỉ số của hai cạnh góc vuông chứ không hề đụng tới độ dài cạnh huyền <code>BC</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Đặt ẩn đại số <code>x</code> cho cạnh hình vuông và dùng tỉ số Talet của <code>DE ∥ AC</code> lập phương trình bậc nhất <code>x / 15 = (10 − x) / 10</code> giải gọn trong hai dòng!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Đặt ẩn đại số cho cạnh hình vuông và biểu diễn các đoạn thẳng liên quan):</b> Gọi <code>x</code> (đơn vị: <code>cm</code>) là độ dài cạnh của hình vuông <code>ADEF</code>. Vì điểm <code>D</code> nằm bên trong đoạn thẳng <code>AB = 10 cm</code> (khác <code>A</code> và <code>B</code>) nên điều kiện của ẩn là <code>0 &lt; x &lt; 10</code>. Theo định nghĩa hình vuông, cả bốn cạnh đều bằng nhau và bốn góc đều vuông:</p>
          <ul>
            <li><code>AD = DE = EF = AF = x (cm)</code>.</li>
            <li>Vì điểm <code>D</code> nằm giữa <code>A</code> và <code>B</code> trên cạnh <code>AB = 10 cm</code>, độ dài đoạn thẳng còn lại là: <code>BD = AB − AD = 10 − x (cm)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với ẩn <code>x</code> là cạnh hình vuông (<code>0 &lt; x &lt; 10</code>), ta có <code>DE = x</code> và <code>BD = 10 − x</code>.</p>

          <p><b>Bước 2 (Chứng minh quan hệ song song <code>DE ∥ AC</code> và lập tỉ số đồng dạng):</b> Ta kiểm tra góc vuông để xác lập tính song song chặt chẽ:</p>
          <ul>
            <li>Vì tứ giác <code>ADEF</code> là hình vuông nên <code>∠ADE = 90°</code>, suy ra <code>DE ⊥ AB</code>.</li>
            <li>Vì tam giác <code>ABC</code> vuông tại <code>A</code> nên <code>∠BAC = 90°</code>, suy ra <code>AC ⊥ AB</code>.</li>
            <li>Hai đường thẳng phân biệt <code>DE</code> và <code>AC</code> cùng vuông góc với đường thẳng thứ ba <code>AB</code> nên <code>DE ∥ AC</code>.</li>
          </ul>
          <p>Xét tam giác <code>BAC</code> có <code>D ∈ AB</code>, <code>E ∈ BC</code> và <code>DE ∥ AC</code>. Theo Hệ quả Định lý Talet (tương đương <code>△BDE ∼ △BAC</code> theo trường hợp góc – góc), tỉ số hai cạnh tương ứng bằng nhau:</p>
          <div class="math-block">${frac('DE', 'AC')} = ${frac('BD', 'BA')} &nbsp;⇔&nbsp; ${frac('x', '15')} = ${frac('10 − x', '10')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Độ dài cạnh hình vuông <code>x</code> thỏa mãn phương trình tỉ lệ bậc nhất <code>x / 15 = (10 − x) / 10</code>.</p>

          <p><b>Bước 3 (Giải phương trình bậc nhất tìm độ dài cạnh hình vuông <code>x</code>):</b> Nhân chéo hai mẫu số dương <code>10</code> và <code>15</code> (hoặc rút gọn cả hai mẫu cho <code>5</code> thành <code>x / 3 = (10 − x) / 2</code>) để giải từng bước rõ ràng:</p>
          <ul>
            <li>Nhân chéo sau khi rút gọn mẫu cho <code>5</code>: <code>2x = 3(10 − x)</code>.</li>
            <li>Phá ngoặc vế phải: <code>2x = 30 − 3x</code>.</li>
            <li>Chuyển <code>−3x</code> sang vế trái đổi dấu: <code>2x + 3x = 30 ⇔ 5x = 30 ⇔ x = 30 ÷ 5 = 6 (cm)</code>.</li>
            <li>Đối chiếu điều kiện <code>0 &lt; 6 &lt; 10</code>: hoàn toàn thỏa mãn!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Độ dài cạnh của hình vuông <code>ADEF</code> bằng <code>6 cm</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng tổng diện tích ba mảnh ghép &amp; Kết luận):</b> Với <code>x = 6 cm</code>, ta tính diện tích từng mảnh bên trong tam giác vuông <code>ABC</code>: diện tích hình vuông <code>ADEF</code> là <code>6 × 6 = 36 cm<sup>2</sup></code>; tam giác vuông phía trên <code>△BDE</code> có hai cạnh góc vuông <code>BD = 10 − 6 = 4 cm</code> và <code>DE = 6 cm</code> nên diện tích là <code>(4 × 6)/2 = 12 cm<sup>2</sup></code>; tam giác vuông bên phải <code>△EFC</code> có <code>EF = 6 cm</code> và <code>FC = 15 − 6 = 9 cm</code> nên diện tích là <code>(6 × 9)/2 = 27 cm<sup>2</sup></code>. Cộng ba mảnh lại: <code>36 + 12 + 27 = 75 cm<sup>2</sup></code>, bằng khít 100% diện tích tam giác gốc <code>S<sub>ABC</sub> = (10 × 15)/2 = 75 cm<sup>2</sup></code>! Vậy cạnh hình vuông là <b>6 cm</b> (nhập <b>6</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tuyệt chiêu Nối đường chéo <code>AE</code> chia đôi tam giác <code>ABC</code> — Lời giải 2 dòng đẹp nhất AMC 10!):</b> Hãy nối đoạn thẳng từ đỉnh góc vuông <code>A</code> tới đỉnh đối diện <code>E</code> của hình vuông <code>ADEF</code> (lưu ý thêm: <code>AE</code> tạo góc <code>45°</code> với hai cạnh nên chính là <b>tia phân giác góc vuông <code>A</code></b>!). Đường thẳng <code>AE</code> chia tam giác lớn <code>ABC</code> thành đúng hai tam giác con không chồng lấn là <code>△ABE</code> và <code>△ACE</code>.</p>
          <p><b>Bước 2 (Biểu diễn diện tích <code>△ABE</code> và <code>△ACE</code> theo cùng chiều cao <code>x</code>):</b> Trong <code>△ABE</code>, đoạn <code>ED = x</code> vuông góc với đáy <code>AB = 10</code> nên <code>ED = x</code> chính là đường cao ứng với cạnh <code>AB</code>! Tương tự trong <code>△ACE</code>, đoạn <code>EF = x</code> vuông góc với đáy <code>AC = 15</code> nên <code>EF = x</code> chính là đường cao ứng với cạnh <code>AC</code>! Cân bằng tổng diện tích:</p>
          <div class="math-block">S<sub>ABC</sub> = S<sub>ABE</sub> + S<sub>ACE</sub> &nbsp;⇔&nbsp; ${frac('1', '2')} · 10 · 15 = ${frac('1', '2')} · 10 · x + ${frac('1', '2')} · 15 · x &nbsp;⇔&nbsp; 150 = 25x &nbsp;⇔&nbsp; x = 6</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ lời giải diện tích này ta rút ra luôn công thức tổng quát tuyệt đẹp cho mọi tam giác vuông có hai cạnh góc vuông <code>a, b</code>: cạnh hình vuông nội tiếp ở góc vuông luôn bằng <code>x = (a · b) / (a + b) = (10 × 15) / (10 + 15) = 150 / 25 =</code> <b>6 cm</b>, khớp 100% với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển nâng cao: Đặt hình vuông tựa lên CẠNH HUYỀN BC cho độ dài KHÁC HẲN đặt tựa vào GÓC VUÔNG A!</div>Trong đề thi AMC 10 và HSG Toán 8, có bài toán anh em sinh đôi hỏi: <i>"Trong hai cách đặt hình vuông nội tiếp tam giác vuông (Cách A: hai cạnh nằm trên AB, AC; Cách B: một cạnh nằm trên cạnh huyền BC), hình vuông nào lớn hơn?"</i>. Với bài này, đặt ở góc vuông A cho cạnh <code>x = ab/(a + b) = 6 cm</code>, còn đặt tựa lên cạnh huyền <code>c = √325</code> với đường cao <code>h = ab/c</code> sẽ cho cạnh <code>y = c·h/(c + h) = abc/(a² + b² + ab) = 150√13 / 95 ≈ 5.69 cm &lt; 6 cm</code>! Luôn đọc kỹ các đỉnh hình vuông thuộc cạnh nào trước khi áp công thức!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>6 cm</b>. Gọi cạnh hình vuông <code>ADEF</code> là <code>x</code>; vì <code>DE ∥ AC</code> nên theo Hệ quả Talet có <code>x/15 = (10 − x)/10</code>, giải ra <code>25x = 150</code> hay <code>x = 6 cm</code> (khớp công thức tổng quát <code>ab/(a + b) = 150/25 = 6</code>).',
        answerCalcHtml: 'Từ <code>DE ∥ AC</code> lập tỉ số <code>x / 15 = (10 − x) / 10 ⇔ 10x = 150 − 15x ⇔ 25x = 150 ⇒ x =</code> <b>6 cm</b>.',
        answerVerifyHtml: 'Kiểm chứng bằng chia diện tích qua đường chéo <code>AE</code>: <code>(10 × 6)/2 + (15 × 6)/2 = 30 + 45 = 75 cm<sup>2</sup></code> bằng đúng diện tích <code>△ABC</code> là <code>(10 × 15)/2 = 75 cm<sup>2</sup></code>.'
      },

      exam4: {
        title: 'Đề 4 (HSG Toán 8 & IKMC Kangaroo): Bài Toán Thực Tế Cột Đèn & Độ Dài Bóng Học Sinh Trên Sân Phẳng',
        exam: 'HSG Toán 8 & IKMC Kangaroo',
        twistSummary: 'Mô hình hóa tia sáng thẳng từ đỉnh cột đèn sượt qua đỉnh đầu học sinh chạm mặt sân thành hai tam giác vuông đồng dạng lồng nhau, cẩn thận bẫy mẫu số là tổng (9 + x) chứ không phải 9!',
        statementHtml: `
          <p>Một cột đèn cao <code>6 m</code> được dựng thẳng đứng trên một mặt sân phẳng nằm ngang. Một bạn học sinh cao <code>1.5 m</code> đứng thẳng đứng trên sân và cách chân cột đèn một khoảng <code>9 m</code>.</p>
          <p><b>Câu hỏi:</b> Khi đèn bật sáng, tính <b>độ dài bóng của bạn học sinh</b> in trên mặt sân (theo đơn vị <code>m</code>).</p>
        `,
        answerPlaceholder: 'Nhập độ dài bóng trên mặt sân (m)...',
        acceptedAnswers: ['3', '3 m', '3m'],
        hints: [
          'Hãy vẽ hình mặt cắt phẳng: gọi <code>AB = 6 m</code> là cột đèn (<code>A</code> ở chân cột, <code>B</code> là bóng đèn), <code>CD = 1.5 m</code> là bạn học sinh (<code>C</code> ở chân bạn cách <code>A</code> một đoạn <code>AC = 9 m</code>, <code>D</code> là đỉnh đầu), và <code>S</code> là điểm tận cùng của bóng trên mặt sân!',
          'Tia sáng truyền thẳng từ đèn <code>B</code> qua đỉnh đầu <code>D</code> chạm mặt sân tại <code>S</code>, nên cái bóng của bạn học sinh trên sân chính là đoạn thẳng <code>CS = x (m)</code>! Khi đó khoảng cách từ chân cột đèn <code>A</code> tới mũi bóng <code>S</code> bằng bao nhiêu theo <code>x</code>?',
          'Vì <code>CD ∥ AB</code> (cùng vuông góc với mặt sân <code>AS</code>), tam giác nhỏ <code>△SCD</code> đồng dạng với tam giác lớn <code>△SAB</code>. Hãy lập tỉ số <code>CS / AS = CD / AB</code>, tức <code>x / (9 + x) = 1.5 / 6</code> và giải tìm <code>x</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Gọi độ dài bóng là <code>CS = x (m)</code> thì cả cạnh đáy lớn từ chân cột đèn tới mũi bóng là <code>AS = 9 + x</code>; lập tỉ số đồng dạng <code>x / (9 + x) = 1.5 / 6</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong Vật lý quang học và Hình học thực tế, ánh sáng truyền đi theo <i>đường thẳng</i>. Khi bạn học sinh đứng chắn ánh sáng từ bóng đèn ở trên cao, toàn bộ vùng mặt sân nằm phía sau chân bạn cho tới điểm mà tia sáng sượt qua đỉnh đầu chạm đất sẽ không nhận được ánh sáng trực tiếp — đoạn thẳng tối đó trên mặt đất chính là <i>cái bóng</i> của học sinh! Vì cả cột đèn lẫn người đều đứng thẳng đứng (vuông góc với mặt sân ngang), chúng song song với nhau và lồng vào nhau thành hai tam giác vuông đồng dạng chung góc nhọn ở mũi bóng!</li>
            <li><b>Câu hỏi mở đường:</b> Cái bẫy làm gục ngã gần một nửa thí sinh thi Kangaroo là nhìn thấy ba con số <code>6</code>, <code>1.5</code>, <code>9</code> liền lập ngay tỉ số <code>x / 9 = 1.5 / 6 ⇒ x = 2.25 m</code>! Sai ở đâu? Sai ở chỗ đoạn <code>9 m</code> chỉ là hình thang khuyết ở giữa, KHÔNG phải cạnh đáy của tam giác lớn!</li>
            <li><b>Chìa khóa mở bài toán:</b> Cạnh đáy của tam giác vuông lớn phải tính từ mũi bóng kéo tuột về tận chân cột đèn là <code>9 + x</code>, dẫn tới phương trình chuẩn <code>x / (9 + x) = 1.5 / 6 = 1 / 4</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Dựng mô hình hình học phẳng từ bài toán thực tế):</b> Chọn mặt phẳng thẳng đứng đi qua cột đèn và bạn học sinh, cắt mặt sân nằm ngang theo tia <code>Ax</code>:</p>
          <ul>
            <li>Gọi <code>AB = 6 m</code> là cột đèn dựng thẳng đứng với chân cột <code>A</code> trên mặt sân (<code>AB ⊥ Ax</code>) và bóng đèn tại đỉnh <code>B</code>.</li>
            <li>Gọi <code>CD = 1.5 m</code> là chiều cao bạn học sinh đứng thẳng đứng với vị trí chân <code>C</code> thuộc tia <code>Ax</code> (<code>CD ⊥ Ax</code>), đỉnh đầu tại <code>D</code>, và khoảng cách tới chân cột đèn là <code>AC = 9 m</code>.</li>
            <li>Tia sáng đi thẳng từ bóng đèn <code>B</code> qua đỉnh đầu <code>D</code> cắt mặt sân <code>Ax</code> tại điểm <code>S</code> (thứ tự thẳng hàng trên sân là <code>A – C – S</code>). Khi đó đoạn thẳng <code>CS</code> chính là bóng của bạn học sinh in trên mặt sân.</li>
          </ul>
          <p>Đặt độ dài bóng cần tìm là <code>CS = x (m)</code> với điều kiện <code>x &gt; 0</code>. Khi đó tổng khoảng cách từ chân cột đèn <code>A</code> đến mũi bóng <code>S</code> là: <code>AS = AC + CS = 9 + x (m)</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Bài toán thực tế được chuyển hóa thành hai tam giác vuông lồng nhau <code>△SCD</code> và <code>△SAB</code> với <code>CS = x</code> và <code>AS = 9 + x</code>.</p>

          <p><b>Bước 2 (Chứng minh tam giác đồng dạng và thiết lập phương trình tỉ lệ):</b> Vì cả cột đèn <code>AB</code> và bạn học sinh <code>CD</code> đều vuông góc với mặt sân phẳng <code>AS</code> nên <code>CD ∥ AB</code>. Xét tam giác lớn <code>SAB</code> có <code>C ∈ AS</code>, <code>D ∈ BS</code> và <code>CD ∥ AB</code>; theo Hệ quả Định lý Talet (tương đương <code>△SCD ∼ △SAB</code> theo trường hợp góc – góc vì chung góc nhọn <code>∠S</code> và <code>∠SCD = ∠SAB = 90°</code>), ta có tỉ số các cạnh tương ứng:</p>
          <div class="math-block">${frac('CS', 'AS')} = ${frac('CD', 'AB')} &nbsp;⇔&nbsp; ${frac('x', '9 + x')} = ${frac('1.5', '6')}</div>
          <p>Rút gọn phân số ở vế phải bằng cách nhân cả tử và mẫu với <code>2</code> rồi chia cho <code>3</code>: <code>1.5 / 6 = 3 / 12 = 1 / 4</code>.</p>
          <p>✅ <b>Chốt Bước 2:</b> Phương trình xác định độ dài bóng là <code>x / (9 + x) = 1 / 4</code>.</p>

          <p><b>Bước 3 (Giải phương trình tìm độ dài bóng <code>x</code>):</b> Với <code>x &gt; 0</code> nên mẫu số <code>9 + x &gt; 0</code>, ta nhân chéo hai vế để giải phương trình bậc nhất:</p>
          <ul>
            <li><code>4 · x = 1 · (9 + x) ⇔ 4x = 9 + x</code>.</li>
            <li>Chuyển <code>x</code> sang vế trái đổi dấu: <code>4x − x = 9 ⇔ 3x = 9</code>.</li>
            <li>Chia cả hai vế cho <code>3</code>: <code>x = 9 ÷ 3 = 3 (m)</code> (thỏa mãn điều kiện <code>x &gt; 0</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Độ dài bóng của bạn học sinh in trên mặt sân bằng <code>3 m</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với bóng dài <code>CS = 3 m</code>, khoảng cách từ mũi bóng <code>S</code> tới chân cột đèn <code>A</code> là <code>AS = 9 + 3 = 12 m</code>. Kiểm tra hai tỉ số độc lập của tam giác vuông lớn và nhỏ: tỉ số hai cạnh đáy là <code>CS / AS = 3 / 12 = 1 / 4</code>; tỉ số hai chiều cao thẳng đứng là <code>CD / AB = 1.5 / 6 = 1 / 4</code> — hai tỉ số bằng nhau khít 100%, đảm bảo ba điểm <code>B, D, S</code> thẳng hàng trên cùng một tia sáng! Vậy độ dài bóng của học sinh là <b>3 m</b> (nhập <b>3</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Kẻ đường nằm ngang qua đỉnh đầu <code>D</code> — Tách độ chênh chiều cao để nhẩm trong 5 giây không cần giải phương trình!):</b> Từ đỉnh đầu <code>D</code> của học sinh, kẻ đoạn thẳng <code>DH</code> song song với mặt sân <code>AC</code> cắt thân cột đèn <code>AB</code> tại điểm <code>H</code>. Khi đó tứ giác <code>ACDH</code> là hình chữ nhật nên <code>AH = CD = 1.5 m</code> và khoảng cách ngang <code>HD = AC = 9 m</code>.</p>
          <p><b>Bước 2 (So sánh hai tam giác vuông đồng dạng cùng độ dốc của tia sáng <code>B – D – S</code>):</b> Phần cột đèn nhô cao hơn đỉnh đầu bạn học sinh là <code>BH = AB − AH = 6 − 1.5 = 4.5 m</code>. Nhìn dọc theo tia sáng đi từ <code>B</code> qua <code>D</code> xuống mặt đất <code>S</code>, hai tam giác vuông bậc thang <code>△BHD</code> (vuông tại <code>H</code>) và <code>△DCS</code> (vuông tại <code>C</code>) có góc nghiêng tia sáng bằng nhau (<code>∠BDH = ∠DSC</code> đồng vị) nên đồng dạng <code>△DCS ∼ △BHD</code>:</p>
          <div class="math-block">${frac('CS', 'HD')} = ${frac('CD', 'BH')} &nbsp;⇔&nbsp; ${frac('CS', '9')} = ${frac('1.5', '4.5')} = ${frac('1', '3')} &nbsp;⇒&nbsp; CS = ${frac('9', '3')} = 3 (m)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng ý nghĩa vật lý độ dốc):</b> Ý nghĩa cực kỳ trực quan: đi xa ngang <code>9 m</code> thì tia sáng hạ thấp xuống được <code>4.5 m</code> (tức cứ hạ thấp <code>1.5 m</code> thì tia sáng đi ngang thêm <code>9 ÷ 3 = 3 m</code>!). Vậy để hạ thấp nốt <code>1.5 m</code> cuối cùng từ đỉnh đầu học sinh xuống mặt sân, cái bóng vươn dài đúng <b>3 m</b>, khớp tuyệt đối với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy số 1 của đề thi thực tế Talet: Lập nhầm tỉ số cạnh bên chia cho phần hình thang x / 9 = 1.5 / 6!</div>Định lý Talet dạng tỉ số <b>hai đoạn trên hai cạnh bên</b> cho phép viết <code>SC / CA = SD / DB</code> (tức <code>x / 9 = SD / DB</code>), nhưng <b>TUYỆT ĐỐI KHÔNG BẰNG</b> tỉ số hai đáy song song <code>CD / AB</code>! Muốn liên hệ với hai đoạn song song <code>CD</code> và <code>AB</code>, bắt buộc phải dùng Hệ quả Định lý Talet tính từ đỉnh chung <code>S</code> của hai tam giác: <code>SC / SA = CD / AB</code> (mẫu số là cả cạnh lớn <code>SA = 9 + x</code>, không phải <code>CA = 9</code>!).`,
        finalAnswerHtml: 'Đáp số chính thức: <b>3 m</b>. Gọi độ dài bóng trên sân là <code>x (m)</code> thì khoảng cách từ mũi bóng tới chân cột đèn là <code>9 + x (m)</code>; do học sinh song song với cột đèn nên hai tam giác vuông đồng dạng cho <code>x/(9 + x) = 1.5/6 = 1/4</code>, giải ra <code>x = 3 m</code>.',
        answerCalcHtml: 'Từ hai tam giác vuông đồng dạng lập tỉ số <code>x / (9 + x) = 1.5 / 6 = 1 / 4 ⇔ 4x = 9 + x ⇔ 3x = 9 ⇒ x =</code> <b>3 m</b>.',
        answerVerifyHtml: 'Kiểm chứng qua độ dốc tia sáng: đi ngang <code>9 m</code> tia sáng hạ độ cao <code>6 − 1.5 = 4.5 m</code> (tỉ lệ ngang : dọc là <code>2 : 1</code>), nên hạ nốt <code>1.5 m</code> tạo bóng dài <code>2 × 1.5 = 3 m</code>.'
      }
    },

    // ========================================================================
    // ID 321 — ĐỊNH LÝ MENELAUS, CEVA & TỈ SỐ VAN AUBEL
    // ========================================================================
    {
      id: 321,
      code: 'L8 • CĐ 21',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'geo',
      domainOrder: 3,
      domainIcon: '③',
      domainShort: 'Hình học',
      domainLabel: 'Trục 3: Hình Học Phẳng, Đường Tròn & Không Gian 3D',
      curriculumRank: 7.8,
      stars: 4,
      traditions: ['vn', 'ru_eu', 'asia'],
      vizId: 'g8_menelaus_ceva',
      topic: 'Định lý Menelaus, Ceva & Bài toán Thẳng hàng – Đồng quy',
      shortTitle: 'Định Lý Menelaus, Ceva & Tỉ Số Van Aubel',
      exam: 'HSG Hình học 8–9 & AIME (Định lý Menelaus)',
      title: 'Lớp 8 – Chuyên đề 21 (Hình học Olympiad): Định Lý Menelaus, Ceva, Van Aubel & Tỉ Số Diện Tích',
      vizTitle: 'Tam Giác ABC & Cát Tuyến Menelaus P – N – M: Vòng Đi Khép Kín Đỉnh – Điểm Chia Tích Tỉ Số Bằng 1',
      vizGuideHtml: 'Bấm nút <b>▶ Đi vòng Menelaus A → P → B → M → C → N → A</b> để theo dõi mũi tên nối tiếp từ Đỉnh sang Điểm chia trên cát tuyến <code>P – N – M</code> và đường phụ song song <code>CQ ∥ MN</code> chứng minh định lý!',
      statementHtml: `
        <p>Cho tam giác <code>ABC</code>. Trên tia đối của tia <code>CB</code> (tức kéo dài cạnh <code>BC</code> về phía ngoài đỉnh <code>C</code>) lấy điểm <code>M</code> sao cho <code>MB = 3 · MC</code>. Trên cạnh <code>AC</code> lấy điểm <code>N</code> sao cho tỉ số <code>AN : NC = 1 : 2</code>. Đường thẳng <code>MN</code> cắt cạnh <code>AB</code> tại điểm <code>P</code>.</p>
        <p><b>Câu hỏi:</b> Tính tỉ số <b><code>AP / PB</code></b> (nhập phân số tối giản dạng <code>a/b</code>).</p>
      `,
      answerPlaceholder: 'Nhập phân số tối giản a/b (vd: 1/6)...',
      acceptedAnswers: ['1/6'],
      hints: [
        'Hãy vẽ đúng thứ tự điểm trên đường thẳng <code>BC</code>: vì <code>M</code> thuộc tia đối của tia <code>CB</code> nên <code>C</code> nằm giữa <code>B</code> và <code>M</code> (<code>B — C — M</code>), có <code>MB / MC = 3</code> và <code>BC = MB − MC = 2 · MC</code>!',
        'Cách thuần túy Lớp 8 (kẻ đường song song Talet): từ <code>C</code> kẻ <code>CQ ∥ MN</code> (với <code>Q ∈ AB</code>), rồi dùng Định lý Talet trong hai tam giác <code>△MBP</code> và <code>△AQC</code>! Hoặc dùng <b>Định lý Menelaus</b> cho tam giác <code>ABC</code> với cát tuyến <code>P – N – M</code>!',
        'Nếu đi vòng khép kín Menelaus <code>A → P → B → M → C → N → A</code>: tích ba tỉ số <code>(AP / PB) × (BM / MC) × (CN / NA) = 1</code>. Chú ý chiều đi từ <code>C</code> về <code>A</code> là <code>CN / NA = 2 / 1 = 2</code> (đừng thay nhầm <code>1/2</code>)!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đi đúng vòng khép kín Menelaus <code>(AP / PB) × (BM / MC) × (CN / NA) = 1</code> trên tam giác <code>ABC</code> với cát tuyến <code>P – N – M</code> (hoặc kẻ <code>CQ ∥ MN</code> với <code>Q ∈ AB</code>)!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi một đường thẳng <code>d</code> (gọi là <i>cát tuyến</i>) không đi qua đỉnh nào mà cắt hai cạnh của tam giác <code>ABC</code> và cắt phần kéo dài của cạnh thứ ba tại ba điểm <code>P ∈ AB</code>, <code>M ∈ BC</code>, <code>N ∈ CA</code>, <i>Định lý Menelaus</i> cho ta một quy luật nhân tỉ số kỳ diệu: nếu ta đi một vòng khép kín quanh tam giác theo quy tắc luân phiên <b>Đỉnh → Điểm chia → Đỉnh kế tiếp</b> (<code>A → P → B → M → C → N → A</code>), thì tích của ba tỉ số bước đi luôn đúng bằng <code>1</code>! Đặc biệt, bản chất của Định lý Menelaus chẳng phải phép màu xa lạ nào mà chính là hai lần áp dụng Định lý Talet lớp 8 khi kẻ thêm một đường thẳng song song!</li>
          <li><b>Câu hỏi mở đường:</b> Nếu không kẻ đường song song phụ hoặc không nắm vững quy tắc vòng đi khép kín của Menelaus, học sinh rất dễ loay hoay vì đường thẳng <code>MN</code> cắt chéo tam giác mà không song song với bất kỳ cạnh nào của <code>△ABC</code>.</li>
          <li><b>Chìa khóa mở bài toán:</b> Khóa chặt chiều đi tuần hoàn <code>(AP/PB) · (BM/MC) · (CN/NA) = 1</code> (hoặc kẻ <code>CQ ∥ MN</code> trên cạnh <code>AB</code> làm cầu nối trung gian giữa hai tỉ số Talet)!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Kẻ đường song song Talet ★',
          title: 'Lời giải chuẩn mực SGK Toán 8 (kẻ CQ ∥ MN) — Tự chứng minh và giải trọn vẹn không cần áp đặt định lý',
          bodyHtml: `
            <p><b>Bước 1 (Xác định vị trí điểm <code>M</code> trên đường thẳng <code>BC</code> và tính tỉ số <code>BC / CM</code>):</b> Ta đọc thật kỹ giả thiết hình học để vẽ đúng thứ tự thẳng hàng:</p>
            <ul>
              <li>Tia <code>CB</code> có gốc tại <code>C</code> và hướng về phía <code>B</code>; do đó tia đối của tia <code>CB</code> có gốc tại <code>C</code> và kéo dài vượt qua <code>C</code> ra phía ngoài đoạn <code>BC</code>. Vậy điểm <code>C</code> nằm giữa hai điểm <code>B</code> và <code>M</code> (thứ tự <code>B — C — M</code>).</li>
              <li>Do <code>C</code> nằm giữa <code>B</code> và <code>M</code> nên <code>MB = BC + CM</code>. Kết hợp với giả thiết <code>MB = 3 · MC</code>, ta suy ra: <code>BC = MB − MC = 3 · MC − MC = 2 · MC</code>, hay tỉ số <code>BC / CM = 2 / 1 = 2</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Trên đường thẳng <code>BC</code> có thứ tự <code>B — C — M</code> với <code>BC = 2 · CM</code> (và <code>BM = 3 · CM</code>).</p>

            <p><b>Bước 2 (Kẻ đường phụ <code>CQ ∥ MN</code> làm cầu nối trung gian trên cạnh <code>AB</code> và áp dụng Định lý Talet hai lần):</b> Vì cát tuyến <code>MN</code> chưa song song với cạnh nào của tam giác <code>ABC</code>, qua đỉnh <code>C</code> ta kẻ đường thẳng song song với <code>MN</code>, cắt cạnh <code>AB</code> tại điểm <code>Q</code> (vì <code>C</code> nằm giữa <code>B</code> và <code>M</code> nên <code>Q</code> nằm giữa <code>B</code> và <code>P</code> trên cạnh <code>AB</code>):</p>
            <div class="math-block">Trong △MBP (CQ ∥ MP): &nbsp; ${frac('BQ', 'QP')} = ${frac('BC', 'CM')} = 2 &nbsp;;&nbsp;&nbsp; Trong △AQC (PN ∥ QC): &nbsp; ${frac('AP', 'PQ')} = ${frac('AN', 'NC')} = ${frac('1', '2')}</div>
            <p>Ta kiểm tra từng tam giác một cách tường minh:</p>
            <ul>
              <li><b>Tam giác thứ nhất <code>△MBP</code>:</b> có <code>C ∈ MB</code>, <code>Q ∈ PB</code> và <code>CQ ∥ MP</code> (do <code>P ∈ MN</code>). Theo Định lý Talet, <code>BQ / QP = BC / CM = 2</code>, suy ra <code>BQ = 2 · QP</code>.</li>
              <li><b>Tam giác thứ hai <code>△AQC</code>:</b> có <code>P ∈ AQ</code>, <code>N ∈ AC</code> và <code>PN ∥ QC</code>. Theo Định lý Talet, <code>AP / PQ = AN / NC = 1 / 2</code>, suy ra <code>PQ = 2 · AP</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Đoạn cầu nối trung gian <code>PQ</code> liên kết cả hai đầu theo đơn vị <code>AP</code>: <code>PQ = 2 · AP</code> và <code>BQ = 2 · PQ</code>.</p>

            <p><b>Bước 3 (Quy đổi toàn bộ đoạn <code>PB</code> theo <code>AP</code> để chốt tỉ số <code>AP / PB</code>):</b> Thế <code>PQ = 2 · AP</code> vào biểu thức của <code>BQ</code> và cộng độ dài hai đoạn thành phần trên đoạn thẳng <code>PB</code> (với <code>Q</code> nằm giữa <code>P</code> và <code>B</code>):</p>
            <ul>
              <li>Ta có: <code>BQ = 2 · PQ = 2 × (2 · AP) = 4 · AP</code>.</li>
              <li>Độ dài đoạn <code>PB</code> là: <code>PB = PQ + QB = 2 · AP + 4 · AP = 6 · AP</code>.</li>
              <li>Chia hai vế cho <code>6 · PB</code> (hoặc lập tỉ số trực tiếp): <code>AP / PB = AP / (6 · AP) = 1 / 6</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Tỉ số cần tìm là phân số tối giản <code>AP / PB = 1/6</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc bằng tọa độ Đề-các cụ thể &amp; Kết luận):</b> Đặt hệ tọa độ vuông góc với <code>C(0; 0)</code>, <code>B(2; 0)</code> (khi đó <code>M(−1; 0)</code> nằm trên tia đối của tia <code>CB</code> có <code>MC = 1, MB = 3 = 3·MC</code> ✓) và chọn <code>A(0; 3)</code> (khi đó <code>N(0; 2)</code> nằm trên <code>AC</code> có <code>AN = 1, NC = 2</code> nên <code>AN : NC = 1 : 2</code> ✓). Đường thẳng <code>MN</code> qua <code>M(−1; 0)</code> và <code>N(0; 2)</code> có phương trình <code>y = 2x + 2</code>; đường thẳng <code>AB</code> qua <code>A(0; 3)</code> và <code>B(2; 0)</code> có phương trình <code>3x + 2y = 6</code>. Giải hệ giao điểm <code>3x + 2(2x + 2) = 6 ⇔ 7x = 2 ⇒ x<sub>P</sub> = 2/7</code>. Khi đó theo hoành độ: <code>AP / PB = (x<sub>P</sub> − x<sub>A</sub>) / (x<sub>B</sub> − x<sub>P</sub>) = (2/7 − 0) / (2 − 2/7) = (2/7) / (12/7) = 2 / 12 = 1 / 6</code> ✓! Vậy đáp số chính xác tuyệt đối là <b>1/6</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Định lý Menelaus',
          title: 'Áp dụng trực tiếp Định lý Menelaus theo quy tắc vòng đi khép kín Đỉnh → Điểm chia → Đỉnh',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra cấu hình cát tuyến Menelaus và xác định ba tỉ số có hướng trên vòng tuần hoàn):</b> Xét tam giác <code>ABC</code> và cát tuyến thẳng hàng <code>P – N – M</code> cắt cạnh <code>AB</code> tại <code>P</code>, cắt đường thẳng <code>BC</code> tại <code>M</code>, và cắt cạnh <code>CA</code> tại <code>N</code>. Ta xuất phát từ đỉnh <code>A</code> và đi vòng khép kín quanh ba cạnh tam giác về lại <code>A</code> theo đúng nhịp <i>Đỉnh → Điểm chia → Đỉnh</i>: <code>(A → P → B) × (B → M → C) × (C → N → A)</code>.</p>
            <p><b>Bước 2 (Thay chính xác từng tỉ số đoạn thẳng vào phương trình Menelaus):</b> Theo Định lý Menelaus cho tam giác <code>ABC</code> với ba điểm thẳng hàng <code>P, M, N</code>:</p>
            <div class="math-block">${frac('AP', 'PB')} × ${frac('BM', 'MC')} × ${frac('CN', 'NA')} = 1</div>
            <ul>
              <li>Tỉ số thứ hai trên đường thẳng <code>BC</code>: theo giả thiết <code>MB = 3 · MC</code> nên <code>BM / MC = 3 / 1 = 3</code>.</li>
              <li>Tỉ số thứ ba trên cạnh <code>CA</code> (đi từ <code>C</code> tới <code>N</code> rồi từ <code>N</code> về <code>A</code>!): vì <code>AN : NC = 1 : 2</code> nên <code>CN / NA = 2 / 1 = 2</code>.</li>
              <li>Thay vào đẳng thức Menelaus: <code>(AP / PB) × 3 × 2 = 1 ⇔ 6 × (AP / PB) = 1 ⇔ AP / PB = 1 / 6</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lưu ý trong bài thi tự luận HSG Lớp 8, nếu trường/tỉnh yêu cầu chứng minh Định lý Menelaus trước khi dùng, ta chỉ cần kẻ thêm đường song song từ một đỉnh (như <code>CQ ∥ MN</code> ở Cách 1) là có chứng minh tổng quát trong 3 dòng. Cả hai phương pháp đều cho kết quả <b>1/6</b>.</p>
          `
        },
        {
          tab: 'Cách 3: Tỉ số Diện tích',
          title: 'Phương pháp cầu nối diện tích qua cát tuyến MN không cần vẽ thêm bất kỳ đường phụ nào',
          bodyHtml: `
            <p><b>Bước 1 (Biểu diễn tỉ số <code>AP / PB</code> qua tỉ số khoảng cách từ hai đỉnh <code>A, B</code> tới cát tuyến <code>MN</code>):</b> Hạ <code>h<sub>A</sub>, h<sub>B</sub>, h<sub>C</sub></code> lần lượt là khoảng cách vuông góc từ ba đỉnh <code>A, B, C</code> xuống đường thẳng cát tuyến <code>MN</code> (cũng chính là tỉ số diện tích của các tam giác có chung đáy trên <code>MN</code>!). Vì cát tuyến <code>MN</code> cắt đoạn <code>AB</code> tại <code>P</code> nên hai tam giác vuông chiếu xuống <code>MN</code> đồng dạng, cho <code>AP / PB = h<sub>A</sub> / h<sub>B</sub></code>.</p>
            <p><b>Bước 2 (Nối dây chuyền tỉ số chiều cao qua điểm <code>N</code> và điểm <code>M</code> trên chính cát tuyến <code>MN</code>):</b></p>
            <ul>
              <li>Vì đường thẳng <code>MN</code> đi qua <code>N ∈ AC</code> nên khoảng cách từ <code>A</code> và <code>C</code> tới <code>MN</code> tỉ lệ với <code>AN</code> và <code>CN</code>: <code>h<sub>A</sub> / h<sub>C</sub> = AN / NC = 1 / 2</code>.</li>
              <li>Vì đường thẳng <code>MN</code> đi qua <code>M</code> trên đường thẳng <code>BC</code> nên khoảng cách từ <code>C</code> và <code>B</code> tới <code>MN</code> tỉ lệ với <code>MC</code> và <code>MB</code>: <code>h<sub>C</sub> / h<sub>B</sub> = MC / MB = 1 / 3</code>.</li>
            </ul>
            <div class="math-block">${frac('AP', 'PB')} = ${frac('h<sub>A</sub>', 'h<sub>B</sub>')} = ${frac('h<sub>A</sub>', 'h<sub>C</sub>')} × ${frac('h<sub>C</sub>', 'h<sub>B</sub>')} = ${frac('1', '2')} × ${frac('1', '3')} = ${frac('1', '6')}</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhân hai tỉ số chiều cao <code>h<sub>C</sub></code> tự triệt tiêu sạch sẽ ở tử và mẫu — đây cũng chính là phép chứng minh bằng diện tích/chiều cao ngắn gọn và đẹp nhất của Định lý Menelaus! Đáp số kiểm chứng chéo bằng <b>1/6</b>.</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển của Menelaus: Đảo ngược tỉ số CN/NA thành AN/NC = 1/2, hoặc xác định sai vị trí điểm M trên tia đối!</div><b>Bẫy 1 (Đảo chiều vòng tuần hoàn):</b> Đề cho <code>AN : NC = 1 : 2</code> (đi từ <code>A → C</code>), nhưng trong vòng khép kín <code>A → P → B → M → C → N → A</code> thì chặng thứ ba phải đi từ <code>C → N → A</code>, tức phải thay <code>CN / NA = 2</code>! Ai thay nhầm <code>1/2</code> sẽ tính ra <code>(AP/PB) × 3 × (1/2) = 1 ⇒ AP/PB = 2/3</code> (sai gấp 4 lần!).<br/><b>Bẫy 2 (Đọc ngược tên tia đối):</b> <i>"Tia đối của tia CB"</i> có gốc là chữ cái đứng đầu <b><code>C</code></b> (kéo dài vượt qua <code>C</code>), hoàn toàn khác với <i>"tia đối của tia BC"</i> (có gốc tại <code>B</code>)!`,
      mindsetHtml: `
        <p>• <b>Cặp song kiếm hợp bích Menelaus – Ceva của Hình học phẳng:</b> Cứ gặp bài toán <b>3 điểm thẳng hàng</b> hoặc <b>cát tuyến cắt các cạnh tam giác</b> → gọi tên <b>Định lý Menelaus</b>; cứ gặp bài toán <b>3 đường đồng quy tại một điểm</b> → gọi tên <b>Định lý Ceva &amp; Van Aubel</b>!</p>
        <p>• <b>Liên hệ Đồ họa 3D &amp; Bất biến Xạ ảnh (Projective Geometry):</b> Tích tỉ số Menelaus và tỉ số kép (cross-ratio) là nền tảng để phần mềm hiệu chỉnh ảnh vệ tinh và bàn cờ hiệu chuẩn camera (Camera Calibration trong OpenCV) tái tạo chính xác tọa độ thật từ ảnh chụp nghiêng!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>1/6</b>. Áp dụng Định lý Menelaus cho tam giác <code>ABC</code> với cát tuyến <code>P – N – M</code> (hoặc kẻ <code>CQ ∥ MN</code> dùng Định lý Talet) có <code>(AP/PB) × (BM/MC) × (CN/NA) = 1</code>; thay <code>BM/MC = 3</code> và <code>CN/NA = 2</code> được <code>AP/PB = 1/6</code>.',
      answerCalcHtml: 'Theo vòng khép kín Menelaus: <code>(AP / PB) × (BM / MC) × (CN / NA) = 1 ⇔ (AP / PB) × 3 × 2 = 1 ⇒ AP / PB =</code> <b>1/6</b>.',
      answerVerifyHtml: 'Kiểm chứng bằng kẻ <code>CQ ∥ MN</code> (<code>Q ∈ AB</code>): Talet cho <code>PQ = 2·AP</code> và <code>BQ = 2·PQ = 4·AP</code>, suy ra <code>PB = 6·AP</code> hay <code>AP / PB = 1/6</code> khớp 100%.',

      exam2: {
        title: 'Đề 2 (HSG 8–9 & MATHCOUNTS National): Định Lý Ceva Cho Ba Đường Đồng Quy & Góc Nhìn Tâm Khối Lượng',
        exam: 'HSG 8–9 & MATHCOUNTS National (Định lý Ceva)',
        twistSummary: 'Chuyển từ "3 điểm thẳng hàng" (Menelaus) sang "3 đường Cevian đồng quy tại O" (Ceva), cẩn thận câu hỏi cuối yêu cầu AE/EC là nghịch đảo của chặng CE/EA trong vòng tuần hoàn!',
        statementHtml: `
          <p>Trong tam giác <code>ABC</code>, lấy ba điểm <code>D ∈ BC</code>, <code>E ∈ CA</code> và <code>F ∈ AB</code> sao cho ba đường thẳng <code>AD</code>, <code>BE</code>, <code>CF</code> cùng <b>đồng quy</b> tại một điểm <code>O</code>. Biết rằng <code>AF / FB = 2 / 3</code> và <code>BD / DC = 9 / 4</code>.</p>
          <p><b>Câu hỏi:</b> Tính tỉ số <b><code>AE / EC</code></b> (nhập phân số tối giản dạng <code>a/b</code> hoặc số thập phân chính xác).</p>
        `,
        answerPlaceholder: 'Nhập tỉ số AE/EC (vd: 3/2)...',
        acceptedAnswers: ['3/2', '1.5'],
        hints: [
          'Ba đoạn thẳng <code>AD, BE, CF</code> nối từ ba đỉnh tới cạnh đối diện đồng quy tại <code>O</code> chính là cấu hình chuẩn của <b>Định lý Ceva</b>! Hãy viết vòng tích tuần hoàn quanh chu vi tam giác: <code>A → F → B → D → C → E → A</code>!',
          'Theo Định lý Ceva: <code>(AF / FB) × (BD / DC) × (CE / EA) = 1</code>. Thay <code>AF / FB = 2 / 3</code> và <code>BD / DC = 9 / 4</code> vào để giải tìm tỉ số <code>CE / EA</code> trước!',
          'Cẩn thận chốt cuối cùng: từ đẳng thức Ceva bạn vừa tìm được <code>CE / EA = 2 / 3</code>, nhưng đề bài lại hỏi tỉ số theo chiều từ <code>A</code> đến <code>C</code> là <b><code>AE / EC</code></b> — nhớ lấy nghịch đảo!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Áp dụng Định lý Ceva vòng quanh tam giác <code>(AF / FB) × (BD / DC) × (CE / EA) = 1</code>, sau đó lấy nghịch đảo để ra đúng tỉ số <code>AE / EC</code> đề hỏi!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong hình học tam giác, mọi đoạn thẳng nối một đỉnh với một điểm trên cạnh đối diện (như <code>AD, BE, CF</code>) đều được gọi là <i>đường Cevian</i> (đặt theo tên nhà toán học Ý Giovanni Ceva). Ba đường thẳng gọi là <i>đồng quy</i> nếu chúng cùng đi qua chung một điểm duy nhất <code>O</code> (ví dụ 3 đường trung tuyến, 3 đường phân giác, 3 đường cao). <i>Định lý Ceva</i> phát biểu rằng: khi <code>AD, BE, CF</code> đồng quy tại <code>O</code>, tích ba tỉ số chia cạnh đi theo đúng một chiều vòng quanh chu vi tam giác <code>(AF/FB) · (BD/DC) · (CE/EA)</code> luôn bằng <code>1</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Điều thú vị là công thức nhân ba tỉ số bằng <code>1</code> của Ceva nhìn bề ngoài giống hệt công thức của Menelaus, vậy làm sao chứng minh Ceva chỉ bằng kiến thức diện tích tam giác của học sinh lớp 7–8?</li>
            <li><b>Chìa khóa mở bài toán:</b> Mỗi tỉ số cạnh như <code>AF/FB</code> chính là tỉ số diện tích của hai tam giác con <code>S<sub>AOC</sub> / S<sub>BOC</sub></code>; nhân ba tỉ số diện tích vòng tròn sẽ triệt tiêu sạch sẽ bằng <code>1</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh gọn Định lý Ceva từ gốc bằng Tỉ số diện tích tam giác lớp 8):</b> Để nắm trọn điểm tuyệt đối trong cả kỳ thi tự luận HSG Toán 8 lẫn trắc nghiệm quốc tế, ta chỉ ra vì sao <code>(AF/FB) · (BD/DC) · (CE/EA) = 1</code> ngay từ diện tích ba tam giác con chung đỉnh <code>O</code> là <code>△OAB, △OBC, △OCA</code>:</p>
          <ul>
            <li>Trên cạnh <code>AB</code> có đường Cevian <code>CF</code> đi qua <code>O</code>: hai tam giác <code>△AFC</code> và <code>△BFC</code> chung chiều cao từ <code>C</code> nên <code>S<sub>AFC</sub> / S<sub>BFC</sub> = AF / FB</code>; hai tam giác <code>△AFO</code> và <code>△BFO</code> chung chiều cao từ <code>O</code> nên <code>S<sub>AFO</sub> / S<sub>BFO</sub> = AF / FB</code>. Áp dụng tính chất dãy tỉ số bằng nhau (lấy hiệu tử chia hiệu mẫu): <code>AF / FB = (S<sub>AFC</sub> − S<sub>AFO</sub>) / (S<sub>BFC</sub> − S<sub>BFO</sub>) = S<sub>AOC</sub> / S<sub>BOC</sub></code>!</li>
            <li>Chứng minh hoàn toàn tương tự trên cạnh <code>BC</code> và cạnh <code>CA</code>: ta có <code>BD / DC = S<sub>AOB</sub> / S<sub>AOC</sub></code> và <code>CE / EA = S<sub>BOC</sub> / S<sub>AOB</sub></code>.</li>
            <li>Nhân vế theo vế ba đẳng thức trên, ba diện tích <code>S<sub>AOC</sub>, S<sub>BOC</sub>, S<sub>AOB</sub></code> ở tử và mẫu rút gọn hết cho nhau, cho tích đúng bằng <code>1</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ba đường <code>AD, BE, CF</code> đồng quy tại <code>O</code> nên thỏa mãn đẳng thức Ceva tuần hoàn <code>(AF / FB) × (BD / DC) × (CE / EA) = 1</code>.</p>

          <p><b>Bước 2 (Thay số vào phương trình Ceva và rút gọn phân số tìm <code>CE / EA</code>):</b> Thay hai tỉ số giả thiết <code>AF / FB = 2 / 3</code> và <code>BD / DC = 9 / 4</code> vào đẳng thức Ceva ở Bước 1:</p>
          <div class="math-block">${frac('2', '3')} × ${frac('9', '4')} × ${frac('CE', 'EA')} = 1</div>
          <ul>
            <li>Rút gọn tích hai phân số đầu tiên: chia chéo <code>2</code> với <code>4</code> còn <code>1</code> và <code>2</code>; chia chéo <code>9</code> với <code>3</code> còn <code>3</code> và <code>1</code>, ta được <code>(2/3) × (9/4) = 18 / 12 = 3 / 2</code>.</li>
            <li>Phương trình trở thành: <code>(3 / 2) × (CE / EA) = 1</code>.</li>
            <li>Nhân hai vế với nghịch đảo <code>2 / 3</code>: <code>CE / EA = 2 / 3</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Theo chiều đi từ <code>C</code> về <code>A</code>, tỉ số chia trên cạnh <code>CA</code> là <code>CE / EA = 2 / 3</code>.</p>

          <p><b>Bước 3 (Đảo chiều tỉ số theo đúng yêu cầu câu hỏi để chốt <code>AE / EC</code>):</b> Kiểm tra kỹ ký hiệu trong câu hỏi cuối của đề bài: đề yêu cầu tính tỉ số <b><code>AE / EC</code></b> (tử số là đoạn nối từ <code>A</code> tới <code>E</code>, mẫu số là đoạn nối từ <code>E</code> tới <code>C</code>), chính là số nghịch đảo của <code>CE / EA</code>:</p>
          <ul>
            <li><code>AE / EC = EA / CE = 1 ÷ (CE / EA) = 1 ÷ (2 / 3) = 3 / 2 = 1.5</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tỉ số cần tìm là <code>AE / EC = 3/2</code> (tức <code>1.5</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay bộ ba tỉ số <code>AF / FB = 2 / 3</code>, <code>BD / DC = 9 / 4</code> và <code>CE / EA = 1 / (3/2) = 2 / 3</code> trở lại vế trái của Định lý Ceva: tích bằng <code>(2 × 9 × 2) / (3 × 4 × 3) = 36 / 36 = 1</code> ✓. Đồng thời kiểm tra trên diện tích mẫu: chọn <code>S<sub>AOC</sub> = 4</code>, <code>S<sub>BOC</sub> = 6</code>, <code>S<sub>AOB</sub> = 9</code> thì <code>AF/FB = 4/6 = 2/3</code> ✓, <code>BD/DC = 9/4</code> ✓ và <code>AE/EC = S<sub>AOB</sub> / S<sub>BOC</sub> = 9 / 6 = 3 / 2</code> ✓! Vậy tỉ số <code>AE / EC</code> bằng <b>3/2</b> (hoặc <b>1.5</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Đặt Khối Lượng Ở Đỉnh — Mass Points giải nhẩm trong 10 giây của đội tuyển Mỹ MATHCOUNTS!):</b> Tưởng tượng đặt tại ba đỉnh <code>A, B, C</code> ba quả nặng có khối lượng <code>m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub></code> sao cho điểm đồng quy <code>O</code> chính là trọng tâm cân bằng của cả hệ, khi đó các điểm chia cạnh <code>D, E, F</code> lần lượt là điểm tựa đòn bẩy cân bằng của từng cặp hai đỉnh (theo quy tắc đòn bẩy Archimedes: <i>khối lượng tỉ lệ nghịch với cánh tay đòn</i>)!</p>
          <p><b>Bước 2 (Gán khối lượng đồng bộ qua đỉnh bản lề chung <code>B</code>):</b></p>
          <ul>
            <li>Cạnh <code>BC</code> cân bằng tại <code>D</code> có <code>BD / DC = 9 / 4</code> ⇒ theo luật đòn bẩy <code>m<sub>B</sub> · BD = m<sub>C</sub> · DC</code>, ta chọn ngay <code>m<sub>B</sub> = 4</code> và <code>m<sub>C</sub> = 9</code>!</li>
            <li>Cạnh <code>AB</code> cân bằng tại <code>F</code> có <code>AF / FB = 2 / 3</code> ⇒ theo luật đòn bẩy <code>m<sub>A</sub> · AF = m<sub>B</sub> · FB</code>, tức <code>m<sub>A</sub> × 2 = 4 × 3 = 12 ⇒ m<sub>A</sub> = 6</code>!</li>
          </ul>
          <div class="math-block">m<sub>A</sub> = 6, &nbsp; m<sub>B</sub> = 4, &nbsp; m<sub>C</sub> = 9 &nbsp;⇒&nbsp; Trên đòn bẩy AC cân bằng tại E: &nbsp; ${frac('AE', 'EC')} = ${frac('m<sub>C</sub>', 'm<sub>A</sub>')} = ${frac('9', '6')} = ${frac('3', '2')}</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp Tâm khối lượng không chỉ cho ra ngay <code>AE / EC = 9 / 6 =</code> <b>3/2</b> trùng khớp 100% với Định lý Ceva, mà còn tặng kèm miễn phí luôn tỉ số các đoạn nằm bên trong tam giác như <code>AO / OD = (m<sub>B</sub> + m<sub>C</sub>) / m<sub>A</sub> = (4 + 9) / 6 = 13 / 6</code> (sẽ tỏa sáng ngay ở Đề 3 kế tiếp!)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển mất điểm phút 89: Tính ra CE/EA = 2/3 trong công thức Ceva rồi điền luôn 2/3 thay vì AE/EC = 3/2!</div>Trong công thức Ceva đi theo vòng tròn một chiều <code>A → F → B → D → C → E → A</code>, hai tỉ số đầu đi xuôi <code>AF/FB</code>, <code>BD/DC</code> nên tỉ số thứ ba bắt buộc phải đi từ <code>C</code> về <code>A</code> là <b><code>CE / EA</code></b>! Các đề thi MATHCOUNTS, AMC 10 và HSG rất hay cố tình hỏi ngược lại <b><code>AE / EC</code></b> để bẫy những thí sinh giải đúng 95% bài toán nhưng quên lật phân số ở dòng cuối!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>3/2</b> (hoặc <b>1.5</b>). Theo Định lý Ceva cho ba đường đồng quy <code>AD, BE, CF</code> có <code>(AF/FB) × (BD/DC) × (CE/EA) = 1</code>; thay <code>(2/3) × (9/4) × (CE/EA) = 1</code> được <code>CE/EA = 2/3</code>, lấy nghịch đảo suy ra <code>AE/EC = 3/2</code>.',
        answerCalcHtml: 'Từ <code>(2/3) × (9/4) × (CE / EA) = 1 ⇔ (3/2) × (CE / EA) = 1</code> suy ra <code>CE / EA = 2/3</code>, vậy <code>AE / EC =</code> <b>3/2</b> (<code>1.5</code>).',
        answerVerifyHtml: 'Kiểm chứng bằng Mass Points: chọn <code>m<sub>B</sub> = 4, m<sub>C</sub> = 9</code> (khớp <code>BD/DC = 9/4</code>) và <code>m<sub>A</sub> = 6</code> (khớp <code>AF/FB = 4/6 = 2/3</code>), suy ra <code>AE/EC = m<sub>C</sub>/m<sub>A</sub> = 9/6 = 3/2</code>.'
      },

      exam3: {
        title: 'Đề 3 (AIME & JBMO): Định Lý Van Aubel — Tính Tỉ Số Chia Trên Đường Cevian AO / OD Từ Hai Cạnh Bên',
        exam: 'AIME & JBMO (Định lý Van Aubel)',
        twistSummary: 'Trong khi Ceva liên hệ tỉ số trên 3 cạnh ngoài chu vi, Định lý Van Aubel xuyên thẳng vào tâm đồng quy O bên trong tam giác: AO/OD = AF/FB + AE/EC!',
        statementHtml: `
          <p>Trong tam giác <code>ABC</code>, ba đường Cevian <code>AD</code>, <code>BE</code>, <code>CF</code> đồng quy tại điểm <code>O</code> nằm bên trong tam giác (với <code>D ∈ BC</code>, <code>E ∈ CA</code>, <code>F ∈ AB</code>). Biết <code>AF / FB = 2 / 3</code> và <code>AE / EC = 3 / 2</code>.</p>
          <p><b>Câu hỏi:</b> Tính tỉ số đoạn thẳng <b><code>AO / OD</code></b> (nhập phân số tối giản dạng <code>a/b</code>).</p>
        `,
        answerPlaceholder: 'Nhập phân số tối giản AO/OD (vd: 13/6)...',
        acceptedAnswers: ['13/6'],
        hints: [
          'Hãy chia tam giác <code>ABC</code> thành ba tam giác con chung đỉnh <code>O</code> là <code>S₁ = S(OAB)</code>, <code>S₂ = S(OBC)</code> và <code>S₃ = S(OCA)</code>! Tỉ số <code>AO / OD</code> liên hệ thế nào với diện tích của hai bên đường thẳng <code>AD</code> đối với tam giác đáy <code>△OBC</code>?',
          'Trên đường thẳng <code>A – O – D</code>: ta có <code>AO / OD = S(AOB) / S(DOB) = S(AOC) / S(DOC) = [S(AOB) + S(AOC)] / [S(DOB) + S(DOC)] = [S(AOB) + S(AOC)] / S(BOC)</code>!',
          'Tách thành tổng hai phân số <code>S(AOC) / S(BOC) + S(AOB) / S(BOC)</code>. Theo bổ đề tỉ số diện tích ở Đề 2, <code>S(AOC)/S(BOC) = AF/FB = 2/3</code> và <code>S(AOB)/S(BOC) = AE/EC = 3/2</code> — cộng hai phân số đó lại là ra <code>AO / OD</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Chứng minh bằng diện tích (Định lý Van Aubel) <code>AO / OD = S<sub>AOC</sub>/S<sub>BOC</sub> + S<sub>AOB</sub>/S<sub>BOC</sub> = AF / FB + AE / EC</code>, rồi quy đồng cộng hai phân số!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở lớp 7, học sinh đã biết ba đường trung tuyến cắt nhau tại trọng tâm <code>G</code> với tỉ số vàng <code>AG / GD = 2</code>. Vì sao lại bằng <code>2</code>? Bởi vì trung điểm chia hai cạnh bên theo tỉ số <code>1 : 1</code> và <code>1 + 1 = 2</code>! Tổng quát hóa cho ba đường đồng quy bất kỳ tại <code>O</code>, nhà toán học Bỉ Henricus Van Aubel chứng minh rằng: tỉ số đoạn nối từ đỉnh <code>A</code> tới tâm đồng quy <code>O</code> chia cho đoạn tiếp theo tới cạnh đáy <code>D</code> luôn bằng <b>tổng hai tỉ số chia trên hai cạnh xuất phát từ chính đỉnh <code>A</code> đó</b>: <code>AO / OD = AF / FB + AE / EC</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Nhiều học sinh gặp bài hỏi <code>AO / OD</code> lại chỉ nhớ công thức nhân của Ceva nên đem <i>nhân</i> <code>(2/3) × (3/2) = 1</code>! Nhớ rằng nhân chỉ dùng cho 3 cạnh ngoài chu vi, còn tính đoạn xuyên tâm từ đỉnh <code>A</code> thì hai nhánh hai bên đỉnh <code>A</code> phải <b>cộng hợp lực</b> với nhau!</li>
            <li><b>Chìa khóa mở bài toán:</b> Chứng minh trực tiếp trong 4 dòng bằng tỉ số diện tích 3 miền quanh <code>O</code> để thu được <code>AO / OD = AF / FB + AE / EC = 2/3 + 3/2</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập bổ đề tỉ số diện tích giữa ba tam giác con chung đỉnh <code>O</code>):</b> Vì điểm <code>O</code> nằm bên trong tam giác <code>ABC</code>, ba đoạn <code>OA, OB, OC</code> chia tam giác <code>ABC</code> thành ba tam giác con <code>△OAB, △OBC, △OCA</code>. Ta liên hệ diện tích của chúng với các tỉ số trên cạnh bên:</p>
          <ul>
            <li><b>Xét đường Cevian <code>CF</code> cắt <code>AB</code> tại <code>F</code>:</b> Hai tam giác <code>△AFC</code> và <code>△BFC</code> có chung chiều cao hạ từ <code>C</code> xuống <code>AB</code> nên <code>S<sub>AFC</sub> / S<sub>BFC</sub> = AF / FB</code>. Hai tam giác <code>△AFO</code> và <code>△BFO</code> có chung chiều cao hạ từ <code>O</code> xuống <code>AB</code> nên <code>S<sub>AFO</sub> / S<sub>BFO</sub> = AF / FB</code>. Áp dụng tính chất dãy tỉ số bằng nhau lấy hiệu tương ứng: <code>S<sub>OCA</sub> / S<sub>OBC</sub> = (S<sub>AFC</sub> − S<sub>AFO</sub>) / (S<sub>BFC</sub> − S<sub>BFO</sub>) = AF / FB = 2 / 3</code>.</li>
            <li><b>Xét đường Cevian <code>BE</code> cắt <code>AC</code> tại <code>E</code>:</b> Lập luận hoàn toàn tương tự với hiệu diện tích qua đáy <code>AC</code>, ta có <code>S<sub>OAB</sub> / S<sub>OBC</sub> = (S<sub>ABE</sub> − S<sub>OBE</sub>) / (S<sub>CBE</sub> − S<sub>OBE</sub>) = AE / EC = 3 / 2</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Lấy diện tích đáy <code>S<sub>OBC</sub></code> làm chuẩn so sánh, ta có hai tỉ số diện tích chính xác <code>S<sub>OCA</sub> / S<sub>OBC</sub> = 2 / 3</code> và <code>S<sub>OAB</sub> / S<sub>OBC</sub> = 3 / 2</code>.</p>

          <p><b>Bước 2 (Biểu diễn tỉ số cần tìm <code>AO / OD</code> qua diện tích — Chứng minh Định lý Van Aubel):</b> Bây giờ ta nhìn dọc theo đoạn thẳng <code>A – O – D</code> (với <code>O</code> nằm giữa <code>A</code> và <code>D</code>, còn <code>D</code> nằm giữa <code>B</code> và <code>C</code>):</p>
          <ul>
            <li>Hai tam giác <code>△AOB</code> và <code>△DOB</code> có chung chiều cao hạ từ đỉnh <code>B</code> xuống đường thẳng <code>AD</code>, nên <code>S<sub>OAB</sub> / S<sub>ODB</sub> = AO / OD</code>.</li>
            <li>Hai tam giác <code>△AOC</code> và <code>△DOC</code> có chung chiều cao hạ từ đỉnh <code>C</code> xuống đường thẳng <code>AD</code>, nên <code>S<sub>OCA</sub> / S<sub>ODC</sub> = AO / OD</code>.</li>
            <li>Áp dụng tính chất dãy tỉ số bằng nhau (cộng tử với tử, mẫu với mẫu, lưu ý <code>S<sub>ODB</sub> + S<sub>ODC</sub> = S<sub>OBC</sub></code>):</li>
          </ul>
          <div class="math-block">${frac('AO', 'OD')} = ${frac('S<sub>OCA</sub> + S<sub>OAB</sub>', 'S<sub>ODC</sub> + S<sub>ODB</sub>')} = ${frac('S<sub>OCA</sub> + S<sub>OAB</sub>', 'S<sub>OBC</sub>')} = ${frac('S<sub>OCA</sub>', 'S<sub>OBC</sub>')} + ${frac('S<sub>OAB</sub>', 'S<sub>OBC</sub>')} = ${frac('AF', 'FB')} + ${frac('AE', 'EC')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh hoàn chỉnh Định lý Van Aubel: <code>AO / OD = AF / FB + AE / EC</code>.</p>

          <p><b>Bước 3 (Thay số và quy đồng mẫu số tìm phân số tối giản của <code>AO / OD</code>):</b> Thay hai tỉ số giả thiết <code>AF / FB = 2 / 3</code> và <code>AE / EC = 3 / 2</code> vào công thức vừa chứng minh:</p>
          <ul>
            <li>Quy đồng về mẫu số chung nhỏ nhất <code>BCNN(3, 2) = 6</code>:</li>
            <li><code>AO / OD = 2 / 3 + 3 / 2 = (2 × 2) / 6 + (3 × 3) / 6 = 4 / 6 + 9 / 6 = 13 / 6</code>.</li>
            <li>Vì <code>ƯCLN(13, 6) = 1</code> nên <code>13/6</code> đã là phân số tối giản.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tỉ số đoạn thẳng trên đường Cevian là <code>AO / OD = 13/6</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng trường hợp đặc biệt và Mass Points &amp; Kết luận):</b> Kiểm tra công thức Van Aubel ở trường hợp trung tuyến (<code>AF/FB = AE/EC = 1</code>) cho <code>AO/OD = 1 + 1 = 2</code> đúng tính chất trọng tâm! Kiểm tra trực tiếp bài toán bằng Mass Points từ Đề 2: đặt khối lượng <code>m<sub>A</sub> = 6, m<sub>B</sub> = 4, m<sub>C</sub> = 9</code> thì tại <code>F</code> có <code>AF/FB = m<sub>B</sub>/m<sub>A</sub> = 4/6 = 2/3</code> ✓; tại <code>E</code> có <code>AE/EC = m<sub>C</sub>/m<sub>A</sub> = 9/6 = 3/2</code> ✓; khối lượng gom về điểm tựa <code>D</code> trên <code>BC</code> là <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub> = 4 + 9 = 13</code>, nên trên đòn bẩy <code>A – O – D</code> ta có <code>AO / OD = m<sub>D</sub> / m<sub>A</sub> = 13 / 6</code> ✓! Vậy đáp số là <b>13/6</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Kết hợp Định lý Ceva và Định lý Menelaus — Không cần dùng diện tích!):</b> Trước hết áp dụng Định lý Ceva cho ba đường đồng quy <code>AD, BE, CF</code> trong tam giác <code>ABC</code> để tìm tỉ số trên cạnh đáy <code>BC</code>: từ <code>(AF/FB) · (BD/DC) · (CE/EA) = 1</code>, thay <code>AF/FB = 2/3</code> và <code>CE/EA = 1 / (AE/EC) = 2/3</code> vào được <code>(2/3) · (BD/DC) · (2/3) = 1 ⇒ BD / DC = 9 / 4</code>. Vì <code>D</code> nằm giữa <code>B</code> và <code>C</code> nên nếu <code>BD = 9</code> phần, <code>DC = 4</code> phần thì cả cạnh <code>BC = BD + DC = 9 + 4 = 13</code> phần, suy ra <code>BC / CD = 13 / 4</code>!</p>
          <p><b>Bước 2 (Áp dụng Định lý Menelaus cho tam giác con <code>△ABD</code> với cát tuyến thẳng hàng <code>F – O – C</code>):</b> Tách riêng tam giác <code>ABD</code> và xét đường thẳng <code>CF</code> cắt cạnh <code>AB</code> tại <code>F</code>, cắt phần kéo dài cạnh <code>BD</code> tại <code>C</code>, và cắt cạnh <code>DA</code> tại <code>O</code>! Đi vòng Menelaus <code>A → F → B → C → D → O → A</code> quanh tam giác <code>ABD</code>:</p>
          <div class="math-block">${frac('AF', 'FB')} × ${frac('BC', 'CD')} × ${frac('DO', 'OA')} = 1 &nbsp;⇔&nbsp; ${frac('2', '3')} × ${frac('13', '4')} × ${frac('DO', 'OA')} = 1 &nbsp;⇔&nbsp; ${frac('13', '6')} × ${frac('DO', 'OA')} = 1</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <code>(13/6) × (DO / OA) = 1</code> suy ra ngay <code>AO / OD = OA / DO = 13 / 6</code>! Bạn cũng có thể áp dụng Menelaus bên nửa phải cho <code>△ACD</code> với cát tuyến <code>B – O – E</code>: <code>(AE/EC) · (CB/BD) · (DO/OA) = (3/2) · (13/9) · (DO/OA) = (13/6) · (DO/OA) = 1 ⇒ AO / OD =</code> <b>13/6</b>, cả ba con đường khớp nhau tuyệt đối!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chiều tỉ số trong Van Aubel: Cả hai hạng tử AF/FB và AE/EC đều phải xuất phát TỪ ĐỈNH A đi xuống đáy!</div>Quy tắc nhớ công thức Van Aubel <code>AO / OD = AF / FB + AE / EC</code> không bao giờ nhầm dấu hay lộn đầu đuôi: bên vế trái tử số bắt đầu từ đỉnh <b><code>A</code></b> (<code>AO / OD</code>), thì ở vế phải <b>CẢ HAI</b> phân số đều phải có tử số bắt đầu từ chính đỉnh <b><code>A</code></b> đi xuống điểm chia rồi tới hai đỉnh đáy (<code><b>A</b>F / FB + <b>A</b>E / EC</code>)! Nếu đề cố tình cho <code>CE / EA = 2/3</code> thì bạn phải lật lại thành <code>AE / EC = 3/2</code> rồi mới được cộng!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>13/6</b>. Chứng minh bằng tỉ số diện tích (Định lý Van Aubel) cho ba đường đồng quy tại <code>O</code> trong tam giác <code>ABC</code> ta có <code>AO/OD = AF/FB + AE/EC = 2/3 + 3/2 = (4 + 9)/6 = 13/6</code>.',
        answerCalcHtml: 'Áp dụng Định lý Van Aubel xuất phát từ đỉnh <code>A</code>: <code>AO / OD = AF / FB + AE / EC = 2/3 + 3/2 = 4/6 + 9/6 =</code> <b>13/6</b>.',
        answerVerifyHtml: 'Kiểm chứng bằng Menelaus trên <code>△ABD</code> với cát tuyến <code>F – O – C</code> (sau khi tìm <code>BD/DC = 9/4 ⇒ BC/CD = 13/4</code>): <code>(2/3) × (13/4) × (DO/OA) = 1 ⇒ AO/OD = 13/6</code>.'
      },

      exam4: {
        title: 'Đề 4 (HSG Hình Học 8–9): Định Lý Tổng Ba Tỉ Số Diện Tích Bất Biến OD/AD + OE/BE + OF/CF = 1',
        exam: 'HSG Hình học 8–9 (Tổng tỉ số diện tích bất biến)',
        twistSummary: 'Khám phá hằng đẳng thức bất biến đẹp nhất của mọi điểm O nằm trong tam giác: tổng ba tỉ số chân Cevian chia cả đường Cevian luôn bằng 1, rồi đảo ngược tìm CF/OF!',
        statementHtml: `
          <p>Cho điểm <code>O</code> nằm bên trong tam giác <code>ABC</code>. Các tia <code>AO</code>, <code>BO</code>, <code>CO</code> cắt các cạnh đối diện <code>BC</code>, <code>CA</code>, <code>AB</code> lần lượt tại ba điểm <code>D</code>, <code>E</code>, <code>F</code>. Biết rằng <code>OD / AD = 1 / 4</code> và <code>OE / BE = 5 / 12</code>.</p>
          <p><b>Câu hỏi:</b> Tính giá trị của tỉ số <b><code>CF / OF</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tỉ số CF/OF...',
        acceptedAnswers: ['3', '3/1'],
        hints: [
          'Hãy so sánh tam giác nhỏ <code>△OBC</code> và tam giác lớn <code>△ABC</code>: cả hai tam giác này có <b>chung cạnh đáy <code>BC</code></b>! Vậy tỉ số diện tích <code>S(OBC) / S(ABC)</code> liên hệ như thế nào với tỉ số hai đoạn thẳng <code>OD / AD</code>?',
          'Vì <code>△OBC</code> và <code>△ABC</code> chung đáy <code>BC</code> (và hai đường cao hạ từ <code>O, A</code> xuống <code>BC</code> tỉ lệ thuận với <code>OD, AD</code> theo Talet), ta có <code>OD / AD = S(OBC) / S(ABC)</code>! Viết tương tự cho <code>OE / BE</code> và <code>OF / CF</code> rồi cộng cả ba vế lại!',
          'Tổng diện tích ba mảnh <code>S(OBC) + S(OCA) + S(OAB)</code> ghép khít thành <code>S(ABC)</code>, nên <code>OD/AD + OE/BE + OF/CF = 1</code>! Từ đó tính <code>OF/CF = 1 − 1/4 − 5/12</code> rồi nhớ <b>nghịch đảo</b> lại để ra <code>CF/OF</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Chứng minh bất biến diện tích <code>OD/AD + OE/BE + OF/CF = (S<sub>OBC</sub> + S<sub>OCA</sub> + S<sub>OAB</sub>)/S<sub>ABC</sub> = 1</code>, giải tìm <code>OF/CF</code> rồi lấy nghịch đảo!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi hai tam giác có <i>chung một cạnh đáy</i> (chẳng hạn <code>△OBC</code> và <code>△ABC</code> cùng có đáy là đoạn <code>BC</code>), tỉ số diện tích của chúng bằng đúng tỉ số hai đường cao hạ xuống đáy đó. Hơn nữa, nếu nối đường thẳng xuyên từ đỉnh <code>A</code> qua <code>O</code> cắt đáy <code>BC</code> tại <code>D</code>, hai tam giác vuông tạo bởi hai đường cao hạ từ <code>O</code> và <code>A</code> xuống <code>BC</code> đồng dạng với nhau tại góc nhọn <code>D</code>, nên tỉ số hai đường cao bằng đúng tỉ số hai đường xiên <code>OD / AD</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu thí sinh cố dùng Ceva hay Van Aubel đặt 3 ẩn phụ trên 3 cạnh ngoài <code>x, y, z</code> từ hai giả thiết <code>AO/OD = 3</code> và <code>BO/OE = 7/5</code>, hệ phương trình phi tuyến <code>3</code> ẩn giải rất vất vả; trong khi nhìn qua lăng kính "chia bánh diện tích" thì bài toán sụp đổ chỉ sau một phép trừ phân số!</li>
            <li><b>Chìa khóa mở bài toán:</b> Ba mảnh tam giác <code>△OBC, △OCA, △OAB</code> ghép vừa khít thành chiếc bánh <code>△ABC</code>, biến tổng ba tỉ số <code>OD/AD + OE/BE + OF/CF</code> thành hằng số bất biến <code>1</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh bổ đề tỉ số đường xiên bằng tỉ số diện tích của tam giác con chung đáy):</b> Gọi <code>A'</code> và <code>O'</code> lần lượt là chân đường vuông góc hạ từ <code>A</code> và <code>O</code> xuống đường thẳng chứa cạnh <code>BC</code> (tức <code>AA'</code> là đường cao của <code>△ABC</code> và <code>OO'</code> là đường cao của <code>△OBC</code> ứng với cùng cạnh đáy <code>BC</code>):</p>
          <ul>
            <li>Vì <code>OO' ⊥ BC</code> và <code>AA' ⊥ BC</code> nên <code>OO' ∥ AA'</code>. Xét tam giác vuông <code>△DAA'</code> có <code>O ∈ AD</code> (vì <code>O</code> nằm bên trong tam giác nên <code>O</code> nằm giữa <code>A</code> và <code>D</code>) và <code>OO' ∥ AA'</code>, theo Hệ quả Định lý Talet ta có: <code>OO' / AA' = OD / AD</code>.</li>
            <li>Mặt khác, tỉ số diện tích hai tam giác chung đáy <code>BC</code> là: <code>S<sub>OBC</sub> / S<sub>ABC</sub> = [(1/2) · BC · OO'] / [(1/2) · BC · AA'] = OO' / AA'</code>.</li>
            <li>Bắc cầu hai đẳng thức trên ta thu được hệ thức vàng thứ nhất: <code>OD / AD = S<sub>OBC</sub> / S<sub>ABC</sub></code>.</li>
            <li>Chứng minh hoàn toàn tương tự trên hai đáy <code>CA</code> và <code>AB</code>, ta có: <code>OE / BE = S<sub>OCA</sub> / S<sub>ABC</sub></code> và <code>OF / CF = S<sub>OAB</sub> / S<sub>ABC</sub></code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mỗi tỉ số đoạn ngắn gần cạnh đáy chia cho cả đường Cevian đúng bằng phần trăm diện tích mà tam giác con tương ứng chiếm trong <code>△ABC</code>.</p>

          <p><b>Bước 2 (Cộng ba tỉ số xác lập hằng đẳng thức bất biến bằng <code>1</code> và tính <code>OF / CF</code>):</b> Vì điểm <code>O</code> nằm hoàn toàn bên trong tam giác <code>ABC</code>, ba tam giác con <code>△OBC</code>, <code>△OCA</code> và <code>△OAB</code> không chồng lấn và ghép khít thành tam giác <code>ABC</code>, tức là <code>S<sub>OBC</sub> + S<sub>OCA</sub> + S<sub>OAB</sub> = S<sub>ABC</sub></code>. Cộng vế theo vế ba tỉ số ở Bước 1:</p>
          <div class="math-block">${frac('OD', 'AD')} + ${frac('OE', 'BE')} + ${frac('OF', 'CF')} = ${frac('S<sub>OBC</sub> + S<sub>OCA</sub> + S<sub>OAB</sub>', 'S<sub>ABC</sub>')} = ${frac('S<sub>ABC</sub>', 'S<sub>ABC</sub>')} = 1</div>
          <p>Thay hai giá trị đã cho <code>OD / AD = 1 / 4</code> và <code>OE / BE = 5 / 12</code> vào hằng đẳng thức bất biến:</p>
          <ul>
            <li><code>1 / 4 + 5 / 12 + OF / CF = 1</code>.</li>
            <li>Quy đồng về mẫu số chung <code>12</code>: <code>3 / 12 + 5 / 12 + OF / CF = 1 ⇔ 8 / 12 + OF / CF = 1 ⇔ 2 / 3 + OF / CF = 1</code>.</li>
            <li>Chuyển vế trừ phân số: <code>OF / CF = 1 − 2 / 3 = 1 / 3</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tỉ số đoạn ngắn trên đường Cevian thứ ba là <code>OF / CF = 1 / 3</code>.</p>

          <p><b>Bước 3 (Lấy nghịch đảo để tính đúng tỉ số <code>CF / OF</code> đề bài yêu cầu):</b> Đề bài yêu cầu tính tỉ số <b><code>CF / OF</code></b> (cả đường Cevian <code>CF</code> chia cho đoạn ngắn <code>OF</code>):</p>
          <ul>
            <li><code>CF / OF = 1 ÷ (OF / CF) = 1 ÷ (1 / 3) = 3</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị của tỉ số <code>CF / OF</code> bằng <code>3</code> (lưu ý nếu đề hỏi <code>CO / OF</code> thì mới bằng <code>3 − 1 = 2</code>!).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>CF / OF = 3</code> thì <code>OF / CF = 1 / 3 = 4 / 12</code>; cộng ba tỉ số diện tích <code>OD/AD + OE/BE + OF/CF = 1/4 + 5/12 + 1/3 = 3/12 + 5/12 + 4/12 = 12/12 = 1</code> ✓ (mọi diện tích đều dương nên điểm <code>O</code> thực sự tồn tại nằm hẳn bên trong tam giác <code>ABC</code>, ví dụ ứng với tam giác có ba phần diện tích tỉ lệ <code>3 : 5 : 4</code>!). Vậy giá trị của tỉ số <code>CF / OF</code> là <b>3</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Góc nhìn Tâm khối lượng tổng M = m<sub>A</sub> + m<sub>B</sub> + m<sub>C</sub> — Giải siêu tốc không cần kẻ đường cao!):</b> Đặt tại ba đỉnh <code>A, B, C</code> ba khối lượng dương <code>m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub></code> sao cho điểm đồng quy <code>O</code> là trọng tâm của cả hệ ba chất điểm, có tổng khối lượng là <code>M = m<sub>A</sub> + m<sub>B</sub> + m<sub>C</sub></code>. Trên đòn bẩy <code>A – O – D</code>, đỉnh <code>A</code> mang khối lượng <code>m<sub>A</sub></code> còn điểm tựa đáy <code>D</code> gánh tổng khối lượng hai đỉnh kia là <code>m<sub>B</sub> + m<sub>C</sub> = M − m<sub>A</sub></code>!</p>
          <p><b>Bước 2 (Đọc trực tiếp từng khối lượng đỉnh từ tỉ số <code>OD / AD = m<sub>A</sub> / M</code>):</b> Theo luật đòn bẩy tại <code>O</code>: <code>AO / OD = (M − m<sub>A</sub>) / m<sub>A</sub></code>, cộng <code>1</code> vào hai vế được <code>AD / OD = M / m<sub>A</sub></code> hay <code>OD / AD = m<sub>A</sub> / M</code>! Hoàn toàn tương tự, <code>OE / BE = m<sub>B</sub> / M</code> và <code>OF / CF = m<sub>C</sub> / M</code>. Chọn tổng khối lượng chuẩn hóa đẹp bằng mẫu số chung <code>M = 12</code>:</p>
          <div class="math-block">m<sub>A</sub> = 12 × ${frac('1', '4')} = 3; &nbsp; m<sub>B</sub> = 12 × ${frac('5', '12')} = 5 &nbsp;⇒&nbsp; m<sub>C</sub> = M − m<sub>A</sub> − m<sub>B</sub> = 12 − 3 − 5 = 4</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Có ngay <code>m<sub>C</sub> = 4</code> trên tổng <code>M = 12</code>, suy ra tỉ số <code>CF / OF = M / m<sub>C</sub> = 12 / 4 = 3</code> (và các tỉ số cạnh ngoài tồn tại tường minh là <code>AF/FB = 5/3</code>, <code>BD/DC = 4/5</code>, <code>CE/EA = 3/4</code> có tích Ceva <code>(5/3)(4/5)(3/4) = 1</code>!). Kiểm chứng chéo hoàn hảo đáp số <b>3</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy đọc ký hiệu cực kỳ nguy hiểm: Nhầm CF/OF với CO/OF, và Bẫy điểm O nằm NGOÀI tam giác!</div><b>Bẫy 1:</b> Sau khi tìm được <code>OF / CF = 1 / 3</code> (tức <code>OF</code> chiếm <code>1</code> phần trên cả đoạn <code>CF</code> gồm <code>3</code> phần, nên đoạn <code>CO</code> gồm <code>3 − 1 = 2</code> phần), rất nhiều thí sinh quen tay trả lời tỉ số <code>CO / OF = 2</code> thay vì đề hỏi <b><code>CF / OF = 3</code></b>!<br/><b>Bẫy 2:</b> Hằng đẳng thức dấu cộng hết <code>OD/AD + OE/BE + OF/CF = 1</code> chỉ đúng khi đề cho rõ <b>điểm O nằm BÊN TRONG tam giác ABC</b>; nếu <code>O</code> nằm ngoài tam giác thì tổng diện tích trở thành phép cộng trừ có dấu tùy miền!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>3</b>. Với điểm <code>O</code> nằm trong tam giác <code>ABC</code>, dùng tỉ số diện tích chung đáy chứng minh được bất biến <code>OD/AD + OE/BE + OF/CF = 1</code>; thay <code>1/4 + 5/12 + OF/CF = 1</code> giải ra <code>OF/CF = 1/3</code>, nên <code>CF/OF = 3</code>.',
        answerCalcHtml: 'Từ bất biến diện tích <code>OD/AD + OE/BE + OF/CF = 1</code> có <code>OF/CF = 1 − 1/4 − 5/12 = 1 − 8/12 = 1/3</code>, suy ra <code>CF/OF =</code> <b>3</b>.',
        answerVerifyHtml: 'Kiểm chứng bằng Mass Points với tổng khối lượng <code>M = 12</code>: <code>m<sub>A</sub> = 3</code>, <code>m<sub>B</sub> = 5</code> nên <code>m<sub>C</sub> = 12 − 3 − 5 = 4</code>, cho <code>CF/OF = M/m<sub>C</sub> = 12/4 = 3</code>.'
      }
    },

    // ========================================================================
    // ID 322 — HAI CON TRỎ & CỬA SỔ TRƯỢT (TWO POINTERS / SLIDING WINDOW) O(N)
    // ========================================================================
    {
      id: 322,
      code: 'L8 • CĐ 22',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'cs',
      domainOrder: 6,
      domainIcon: '⑥',
      domainShort: 'KHMT & Thuật toán',
      domainLabel: 'Trục 6: Khoa Học Máy Tính & Tư Duy Thuật Toán',
      curriculumRank: 16.2,
      stars: 3,
      traditions: ['cs_intl', 'vn', 'us'],
      vizId: 'g8_two_pointers_window',
      topic: 'Hai con trỏ & Cửa sổ trượt (Two Pointers / Sliding Window) O(N)',
      shortTitle: 'Hai Con Trỏ & Cửa Sổ Trượt O(N)',
      exam: 'Đề Chuyên Tin & USACO Bronze–Silver',
      title: 'Lớp 8 – Chuyên đề 22 (Thuật toán O(N)): Kỹ Thuật Hai Con Trỏ & Cửa Sổ Trượt Đơn Điệu',
      vizTitle: 'Mô Phỏng Hai Con Trỏ L → ← R Trên Mảng Tăng Dần 8 Phần Tử: Cắt Tỉa O(N²) Xuống Tuyến Tính O(N)',
      vizGuideHtml: 'Bấm <b>▶ Bước Tiếp Theo (Step)</b> để xem hai mũi tên <code>L</code> (đầu trái) và <code>R</code> (đầu phải) hội tụ vào tâm mảng <code>[2, 4, 6, 9, 11, 14, 16, 19]</code>, loại bỏ nguyên cả một hàng hoặc một cột ma trận cặp chỉ trong 1 phép so sánh!',
      statementHtml: `
        <p>Cho mảng gồm <code>8</code> số nguyên đã được sắp xếp <b>tăng dần nghiêm ngặt</b>:</p>
        <div class="math-block">A = [2, 4, 6, 9, 11, 14, 16, 19]</div>
        <p><b>Câu hỏi:</b> Sử dụng kỹ thuật <b>hai con trỏ đầu – cuối</b>, hãy đếm xem có tất cả bao nhiêu cặp chỉ số <code>(i, j)</code> với <code>i &lt; j</code> sao cho <code>A[i] + A[j] = 20</code>.</p>
      `,
      answerPlaceholder: 'Nhập số lượng cặp thỏa mãn...',
      acceptedAnswers: ['3', '3 cặp', '3 cap'],
      hints: [
        'Đặt con trỏ trái <code>L = 1</code> tại phần tử nhỏ nhất đầu mảng (<code>A[1] = 2</code>) và con trỏ phải <code>R = 8</code> tại phần tử lớn nhất cuối mảng (<code>A[8] = 19</code>). Tính tổng đầu tiên <code>A[1] + A[8] = 2 + 19 = 21</code>!',
        'Vì tổng hiện tại <code>21 &gt; 20</code> (quá lớn!) mà mảng lại tăng dần (mọi <code>A[i]</code> với <code>i &gt; 1</code> cộng với <code>19</code> càng lớn hơn <code>21</code>!), nên số <code>19</code> chắc chắn không thể ghép với ai được nữa → ta dịch con trỏ phải lùi vào <code>R = 7</code> (<code>A[7] = 16</code>)!',
        'Ngược lại khi tổng <code>&lt; 20</code> thì dịch con trỏ trái tiến lên (<code>L + 1</code>); khi tổng <code>= 20</code> (vì các số đôi một khác nhau) ta ghi nhận <code>+1</code> cặp rồi đồng thời tiến <code>L + 1</code> và lùi <code>R − 1</code> cho tới khi <code>L ≥ R</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đặt <code>L = 1</code> (giá trị <code>2</code>), <code>R = 8</code> (giá trị <code>19</code>): nếu <code>A[L] + A[R] &gt; 20</code> thì giảm <code>R</code>; nếu <code>&lt; 20</code> thì tăng <code>L</code>; nếu <code>= 20</code> thì đếm 1 cặp rồi tăng <code>L</code>, giảm <code>R</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong Tin học, một <i>con trỏ chỉ số</i> (pointer/index) đơn giản là một biến lưu vị trí thứ mấy trong mảng (đánh số từ <code>1</code> đến <code>8</code>: <code>A[1] = 2, A[2] = 4, ..., A[8] = 19</code>). Nếu dùng hai vòng lặp lồng nhau thử mọi cặp <code>(i, j)</code> (vét cạn <i>Brute Force</i>), với mảng <code>8</code> số phải thử <code>28</code> cặp, còn với mảng <code>N = 100 000</code> số trong đề thi Chuyên Tin thì phải thử tới gần <code>5</code> tỷ cặp — máy tính chạy quá thời gian <code>1</code> giây (<i>Time Limit Exceeded</i>)! Kỹ thuật <i>Hai con trỏ đầu – cuối (Two Pointers)</i> tận dụng thứ tự tăng dần của mảng để cho một ngón tay đi từ đầu trái <code>L</code> sang phải, một ngón tay đi từ đầu phải <code>R</code> sang trái, gặp nhau ở giữa chỉ sau tối đa <code>N</code> bước!</li>
          <li><b>Câu hỏi mở đường:</b> Nhiều bạn thắc mắc: "Mỗi bước nhảy con trỏ bỏ qua hàng loạt cặp chưa từng cộng thử, nhỡ bỏ sót một cặp có tổng bằng <code>20</code> thì sao?"</li>
          <li><b>Chìa khóa mở bài toán:</b> Nhờ tính đơn điệu tăng <code>A[1] &lt; A[2] &lt; ··· &lt; A[8]</code>: hễ <code>A[L] + A[R] &gt; 20</code> thì ngay cả số nhỏ nhất còn lại là <code>A[L]</code> cộng với <code>A[R]</code> cũng đã vượt <code>20</code> rồi, nên <code>A[R]</code> chắc chắn "vô phương cứu chữa" — loại bỏ <code>R</code> là an toàn tuyệt đối 100%!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Mô phỏng Hai con trỏ O(N) ★',
          title: 'Chạy từng nhịp thuật toán Hai con trỏ L – R & Chứng minh bất biến không bỏ sót nghiệm',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập quy tắc dịch chuyển hai con trỏ và chứng minh tính đúng đắn từ tính đơn điệu):</b> Ta đánh chỉ số mảng từ <code>1</code> đến <code>8</code> là <code>A[1..8] = [2, 4, 6, 9, 11, 14, 16, 19]</code>. Khởi tạo con trỏ trái <code>L = 1</code>, con trỏ phải <code>R = 8</code>, biến đếm <code>dem = 0</code>, và lặp chừng nào <code>L &lt; R</code>. Tại mỗi bước xét tổng <code>S = A[L] + A[R]</code> trên đoạn ứng viên còn lại <code>[L..R]</code>:</p>
            <ul>
              <li><b>Nếu <code>S &gt; 20</code>:</b> Vì mảng tăng nghiêm ngặt nên với mọi <code>i</code> trong đoạn <code>L ≤ i &lt; R</code> ta có <code>A[i] + A[R] ≥ A[L] + A[R] &gt; 20</code>. Vậy phần tử <code>A[R]</code> không thể ghép với bất kỳ chỉ số nào trong <code>[L..R]</code> để bằng <code>20</code> ⇒ loại bỏ an toàn cột <code>R</code> bằng cách giảm <code>R ← R − 1</code>.</li>
              <li><b>Nếu <code>S &lt; 20</code>:</b> Với mọi <code>j</code> trong đoạn <code>L &lt; j ≤ R</code> ta có <code>A[L] + A[j] ≤ A[L] + A[R] &lt; 20</code>. Vậy phần tử <code>A[L]</code> không thể ghép với bất kỳ chỉ số nào trong <code>[L..R]</code> để bằng <code>20</code> ⇒ loại bỏ an toàn hàng <code>L</code> bằng cách tăng <code>L ← L + 1</code>.</li>
              <li><b>Nếu <code>S = 20</code>:</b> Vì mảng tăng nghiêm ngặt (các phần tử đôi một khác nhau), <code>A[L]</code> chỉ có duy nhất <code>A[R]</code> bù thành <code>20</code> và ngược lại ⇒ tăng <code>dem ← dem + 1</code>, rồi dịch đồng thời cả hai đầu <code>L ← L + 1</code> và <code>R ← R − 1</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Mỗi phép so sánh loại trực tiếp ít nhất <code>1</code> phần tử biên mà tuyệt đối không bao giờ đánh rơi cặp nghiệm hợp lệ nào.</p>

            <p><b>Bước 2 (Chạy bảng vết thực thi từng bước trên mảng <code>A = [2, 4, 6, 9, 11, 14, 16, 19]</code>):</b> Ta ghi lại đầy đủ từng vòng lặp của hai con trỏ từ ngoài vào trong:</p>
            <div class="math-block">Nhịp 1: (L=1, R=8) → 2 + 19 = 21 &gt; 20 ⇒ lùi R=7 &nbsp;|&nbsp; Nhịp 2: (L=1, R=7) → 2 + 16 = 18 &lt; 20 ⇒ tiến L=2</div>
            <ul>
              <li><b>Nhịp 1 (<code>L = 1, R = 8</code>):</b> <code>A[1] + A[8] = 2 + 19 = 21 &gt; 20</code> (tổng quá lớn) ⇒ giữ <code>L = 1</code>, giảm <code>R</code> xuống <code>7</code>.</li>
              <li><b>Nhịp 2 (<code>L = 1, R = 7</code>):</b> <code>A[1] + A[7] = 2 + 16 = 18 &lt; 20</code> (tổng quá nhỏ) ⇒ tăng <code>L</code> lên <code>2</code>, giữ <code>R = 7</code>.</li>
              <li><b>Nhịp 3 (<code>L = 2, R = 7</code>):</b> <code>A[2] + A[7] = 4 + 16 = 20</code> (<b>Khớp cặp thứ 1:</b> chỉ số <code>(2, 7)</code> ứng với giá trị <code>4 + 16 = 20</code>!) ⇒ <code>dem = 1</code>; dịch đồng thời <code>L</code> lên <code>3</code> và <code>R</code> xuống <code>6</code>.</li>
              <li><b>Nhịp 4 (<code>L = 3, R = 6</code>):</b> <code>A[3] + A[6] = 6 + 14 = 20</code> (<b>Khớp cặp thứ 2:</b> chỉ số <code>(3, 6)</code> ứng với giá trị <code>6 + 14 = 20</code>!) ⇒ <code>dem = 2</code>; dịch đồng thời <code>L</code> lên <code>4</code> và <code>R</code> xuống <code>5</code>.</li>
              <li><b>Nhịp 5 (<code>L = 4, R = 5</code>):</b> <code>A[4] + A[5] = 9 + 11 = 20</code> (<b>Khớp cặp thứ 3:</b> chỉ số <code>(4, 5)</code> ứng với giá trị <code>9 + 11 = 20</code>!) ⇒ <code>dem = 3</code>; dịch đồng thời <code>L</code> lên <code>5</code> và <code>R</code> xuống <code>4</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Tại đầu nhịp kế tiếp có <code>L = 5 ≥ R = 4</code> nên vòng lặp kết thúc gọn ghẽ chỉ sau đúng <code>5</code> phép cộng!</p>

            <p><b>Bước 3 (Tổng hợp danh sách các cặp chỉ số thỏa mãn):</b> Ba cặp chỉ số <code>(i, j)</code> (với <code>1 ≤ i &lt; j ≤ 8</code>; nếu tính theo chỉ số <code>0..7</code> của C++/Python thì tương ứng là <code>(1, 6), (2, 5), (3, 4)</code>) thỏa mãn <code>A[i] + A[j] = 20</code> là:</p>
            <ul>
              <li>Cặp 1: <code>(i = 2, j = 7)</code> với <code>A[2] = 4, A[7] = 16</code> (<code>4 + 16 = 20</code>).</li>
              <li>Cặp 2: <code>(i = 3, j = 6)</code> với <code>A[3] = 6, A[6] = 14</code> (<code>6 + 14 = 20</code>).</li>
              <li>Cặp 3: <code>(i = 4, j = 5)</code> với <code>A[4] = 9, A[5] = 11</code> (<code>9 + 11 = 20</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Có tất cả <code>3</code> cặp chỉ số thỏa mãn yêu cầu đề bài.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc bằng rà soát phần bù toàn bộ 8 phần tử &amp; Kết luận):</b> Vì <code>i &lt; j</code> và mảng tăng nghiêm ngặt nên <code>A[i] &lt; A[j]</code>, kết hợp <code>A[i] + A[j] = 20</code> suy ra số đứng trước bắt buộc phải nhỏ hơn một nửa tổng, tức <code>A[i] &lt; 10</code>! Trong mảng <code>A</code> chỉ có đúng <code>4</code> số nhỏ hơn <code>10</code> là <code>{2, 4, 6, 9}</code>; phần bù tương ứng tới <code>20</code> là <code>{18, 16, 14, 11}</code>. Đối chiếu với mảng <code>A</code>: số <code>18</code> không có trong mảng (loại), còn ba số <code>16, 14, 11</code> đều có mặt trong mảng ✓! Vậy có chính xác <b>3</b> cặp chỉ số thỏa mãn.</p>
          `
        },
        {
          tab: 'Cách 2: Bảng đánh dấu Phần bù',
          title: 'Thuật toán Hash Set / Mảng đánh dấu tần suất O(N) áp dụng được ngay cả khi mảng chưa sắp xếp',
          bodyHtml: `
            <p><b>Bước 1 (Ý tưởng tìm "nửa kia hoàn hảo" <code>20 − A[j]</code> trong tập các số đã đi qua):</b> Khi duyệt một chỉ số <code>j</code> chạy từ trái sang phải (<code>j = 1 → 8</code>), muốn ghép thành cặp <code>(i, j)</code> có <code>i &lt; j</code> và <code>A[i] + A[j] = 20</code>, câu hỏi duy nhất ta cần hỏi là: <i>"Giá trị phần bù <code>bu = 20 − A[j]</code> đã từng xuất hiện ở vị trí <code>i &lt; j</code> nào phía trước chưa?"</i></p>
            <p><b>Bước 2 (Duyệt một lượt từ đầu đến cuối mảng kết hợp tập hợp đánh dấu <code>DaGap</code>):</b> Khởi tạo tập rỗng <code>DaGap = ∅</code> và duyệt tuần tự từng phần tử <code>A[j]</code>:</p>
            <div class="math-block">j=1..4: nạp {2, 4, 6, 9} &nbsp;|&nbsp; j=5 (11): gặp 9 ✓ &nbsp;|&nbsp; j=6 (14): gặp 6 ✓ &nbsp;|&nbsp; j=7 (16): gặp 4 ✓ &nbsp;|&nbsp; j=8 (19): thiếu 1 ✗</div>
            <ul>
              <li>Với bốn số đầu <code>2, 4, 6, 9</code>: các phần bù <code>18, 16, 14, 11</code> đều chưa có trong <code>DaGap</code> ⇒ nạp lần lượt vào được <code>DaGap = {2, 4, 6, 9}</code>.</li>
              <li>Tại <code>A[5] = 11</code>: phần bù <code>20 − 11 = 9 ∈ DaGap</code> ⇒ đếm cặp <code>(9, 11)</code> (<code>+1</code>), nạp <code>11</code>.</li>
              <li>Tại <code>A[6] = 14</code>: phần bù <code>20 − 14 = 6 ∈ DaGap</code> ⇒ đếm cặp <code>(6, 14)</code> (<code>+1</code>), nạp <code>14</code>.</li>
              <li>Tại <code>A[7] = 16</code>: phần bù <code>20 − 16 = 4 ∈ DaGap</code> ⇒ đếm cặp <code>(4, 16)</code> (<code>+1</code>), nạp <code>16</code>.</li>
              <li>Tại <code>A[8] = 19</code>: phần bù <code>20 − 19 = 1 ∉ DaGap</code> ⇒ không khớp.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> So sánh độ phức tạp trong lập trình thi đấu: Mảng đánh dấu/Bảng băm chạy <code>O(N)</code> thời gian nhưng tốn thêm <code>O(N)</code> bộ nhớ phụ, còn <b>Hai con trỏ</b> ở Cách 1 chạy <code>O(N)</code> thời gian mà chỉ tốn <b><code>O(1)</code> bộ nhớ</b>! Cả hai thuật toán đều cho kết quả <b>3</b> cặp.</p>
          `
        },
        {
          tab: 'Cách 3: Chặt nhị phân O(N log N)',
          title: 'Duyệt phần tử nhỏ A[i] < 10 kết hợp Tìm kiếm nhị phân phần bù trên đoạn [i + 1 .. N]',
          bodyHtml: `
            <p><b>Bước 1 (Chặn miền chỉ số trái <code>i</code> bằng bất đẳng thức trung bình cộng):</b> Vì mảng <code>A</code> tăng nghiêm ngặt và <code>i &lt; j</code> nên <code>A[i] &lt; A[j]</code>. Cộng <code>A[i]</code> vào hai vế được <code>2 · A[i] &lt; A[i] + A[j] = 20 ⇔ A[i] &lt; 10</code>. Nhờ nhận xét toán học này, ta chỉ cần xét các chỉ số <code>i</code> ở nửa đầu có <code>A[i] &lt; 10</code> là <code>i ∈ {1, 2, 3, 4}</code>!</p>
            <p><b>Bước 2 (Thực hiện Tìm kiếm nhị phân <code>x = 20 − A[i]</code> trên đoạn con tăng dần <code>A[i + 1 .. 8]</code>):</b> Với mỗi <code>i ∈ {1, 2, 3, 4}</code>, ta tìm nhị phân giá trị <code>20 − A[i]</code> trên đoạn bên phải:</p>
            <div class="math-block">i=1 (cần 18): giữa 14, 16, 19 không có 18 (0 cặp) &nbsp;|&nbsp; i=2 (cần 16 → A[7]) &nbsp;|&nbsp; i=3 (cần 14 → A[6]) &nbsp;|&nbsp; i=4 (cần 11 → A[5])</div>
            <ul>
              <li><code>i = 1 (A[1] = 2)</code>: tìm <code>18</code> trong <code>A[2..8]</code> → rơi vào khe giữa <code>A[7] = 16</code> và <code>A[8] = 19</code> ⇒ thất bại.</li>
              <li><code>i = 2 (A[2] = 4)</code>: tìm <code>16</code> trong <code>A[3..8]</code> → bắt trúng <code>A[7] = 16</code> ⇒ <b>1 cặp</b>.</li>
              <li><code>i = 3 (A[3] = 6)</code>: tìm <code>14</code> trong <code>A[4..8]</code> → bắt trúng <code>A[6] = 14</code> ⇒ <b>1 cặp</b>.</li>
              <li><code>i = 4 (A[4] = 9)</code>: tìm <code>11</code> trong <code>A[5..8]</code> → bắt trúng <code>A[5] = 11</code> ⇒ <b>1 cặp</b>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số lần tìm kiếm nhị phân thành công được <code>0 + 1 + 1 + 1 =</code> <b>3</b> cặp chỉ số, khớp tuyệt đối 100% với Hai con trỏ!</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Hai bẫy lập trình chí mạng của Hai con trỏ: Dùng khi mảng CHƯA sắp xếp &amp; Quên nhân tổ hợp khi mảng CÓ PHẦN TỬ TRÙNG NHAU!</div><b>Bẫy 1:</b> Kỹ thuật Hai con trỏ đầu – cuối CHỈ đúng khi mảng đã được <b>sắp xếp đơn điệu</b>; nếu đề cho mảng lộn xộn thì bắt buộc phải gọi <code>sort</code> (tốn <code>O(N log N)</code>) trước!<br/><b>Bẫy 2 (Bẫy trùng số ở đề Chuyên Tin):</b> Ở bài này các số đôi một khác nhau nên gặp <code>A[L] + A[R] = 20</code> ta chỉ cộng <code>1</code> rồi dịch cả hai con trỏ. Nhưng nếu mảng là <code>[4, 4, 10, 10, 10, 16, 16]</code>: tại hai đầu có <code>2</code> số <code>4</code> và <code>2</code> số <code>16</code> ghép chéo thành <code>2 × 2 = 4</code> cặp; còn ở giữa có <code>3</code> số <code>10</code> tự ghép đôi với nhau thành <code>C(3, 2) = 3 × 2 / 2 = 3</code> cặp! Ai chỉ cộng <code>1</code> sẽ WA (Wrong Answer) ngay!`,
      mindsetHtml: `
        <p>• <b>Bản chất độ phức tạp khấu hao (Amortized <code>O(N)</code>):</b> Hãy nhìn tổng khoảng cách giữa hai con trỏ <code>D = R − L</code>: ban đầu <code>D = N − 1</code>, mỗi bước lặp <code>D</code> luôn giảm đi ít nhất <code>1</code> đơn vị và dừng ngay khi <code>D ≤ 0</code>. Vì vậy dù bên trong có vòng lặp <code>while</code>, tổng số bước dịch chuyển của cả chương trình không bao giờ vượt quá <code>N</code> bước!</p>
        <p>• <b>Liên hệ Hệ quản trị Cơ sở dữ liệu (Merge Join trong SQL):</b> Khi hai bảng dữ liệu ngân hàng hàng trăm triệu dòng đã được đánh chỉ mục sắp xếp sẵn, thuật toán <i>Sort-Merge Join</i> dùng đúng cơ chế hai con trỏ đơn điệu để kết nối hai bảng trong một lượt đọc tuần tự duy nhất trên ổ cứng!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>3 cặp</b> chỉ số. Chạy hai con trỏ đầu – cuối <code>L = 1, R = 8</code> trên mảng tăng dần <code>[2, 4, 6, 9, 11, 14, 16, 19]</code> loại bỏ <code>19</code> và <code>2</code>, sau đó lần lượt bắt trúng ba cặp có tổng bằng <code>20</code> là <code>(4, 16)</code>, <code>(6, 14)</code> và <code>(9, 11)</code>.',
      answerCalcHtml: 'Hai con trỏ từ <code>(1, 8)</code> dịch qua <code>(1, 7)</code> rồi khớp liên tiếp 3 vị trí chỉ số <code>(2, 7)</code>, <code>(3, 6)</code>, <code>(4, 5)</code> ứng với <code>4+16, 6+14, 9+11 = 20</code> ⇒ <b>3 cặp</b>.',
      answerVerifyHtml: 'Kiểm tra hết các số <code>A[i] &lt; 10</code> gồm <code>{2, 4, 6, 9}</code>: phần bù tới <code>20</code> là <code>{18, 16, 14, 11}</code>, trong đó đúng <code>3</code> số <code>16, 14, 11</code> thuộc mảng <code>A</code>.',

      exam2: {
        title: 'Đề 2 (Đề Vào 10 Chuyên Tin): Kỹ Thuật Cửa Sổ Trượt Co Giãn (Variable-Size Sliding Window) Tìm Đoạn Con Dài Nhất',
        exam: 'Đề Vào 10 Chuyên Tin (Cửa sổ trượt co giãn)',
        twistSummary: 'Hai con trỏ cùng chiều L ≤ R đóng vai một "con sâu đo" co giãn từ trái sang phải: hễ tổng vượt quá 8 thì thu đuôi L, hễ tổng ≤ 8 thì cập nhật độ dài cực đại R − L + 1!',
        statementHtml: `
          <p>Cho mảng gồm <code>9</code> số nguyên dương liên tiếp:</p>
          <div class="math-block">A = [3, 1, 2, 1, 3, 1, 1, 2, 6]</div>
          <p><b>Câu hỏi:</b> Tìm <b>độ dài lớn nhất</b> (tức số lượng phần tử nhiều nhất) của một <b>đoạn con liên tiếp</b> có tổng các phần tử <b>không vượt quá <code>8</code></b> (tức tổng <code>≤ 8</code>).</p>
        `,
        answerPlaceholder: 'Nhập độ dài lớn nhất của đoạn con...',
        acceptedAnswers: ['5', '5 phần tử', '5 phan tu'],
        hints: [
          'Vì mọi phần tử của mảng đều là <b>số nguyên dương</b> (<code>A[i] &gt; 0</code>), khi kéo dài đầu phải <code>R</code> thêm phần tử thì tổng chỉ có tăng lên, còn khi rút ngắn đầu trái <code>L</code> bớt phần tử thì tổng chỉ có giảm xuống! Đây là điều kiện vàng của <b>Cửa sổ trượt co giãn</b>!',
          'Hãy cho đầu phải <code>R</code> chạy tuần tự từ vị trí <code>1</code> đến vị trí <code>9</code>: cộng <code>A[R]</code> vào tổng cửa sổ hiện tại <code>tong</code>; chừng nào <code>tong &gt; 8</code> thì trừ bớt <code>A[L]</code> ở đuôi trái và dịch <code>L</code> sang phải (<code>L ← L + 1</code>) cho đến khi <code>tong ≤ 8</code> trở lại!',
          'Tại mỗi vị trí <code>R</code> (sau khi đã thu gọn đuôi trái để <code>tong ≤ 8</code>), số phần tử của cửa sổ <code>A[L..R]</code> là <code>R − L + 1</code>. Hãy theo dõi tại <code>R = 6, 7, 8</code> xem cửa sổ đạt độ dài lớn nhất bằng bao nhiêu!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Dùng cửa sổ trượt cùng chiều <code>[L..R]</code>: mỗi bước mở rộng <code>R</code> cộng <code>A[R]</code>, nếu tổng <code>&gt; 8</code> thì thu hẹp <code>L</code> trừ <code>A[L]</code>, rồi cập nhật cực đại của độ dài <code>R − L + 1</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một <i>đoạn con liên tiếp</i> (contiguous subarray) <code>A[L..R]</code> là một dãy các phần tử đứng sát cạnh nhau trong mảng gốc từ vị trí <code>L</code> đến vị trí <code>R</code> (không được nhảy cóc bỏ bớt phần tử ở giữa!), và số lượng phần tử (độ dài) của đoạn <code>A[L..R]</code> luôn tính bằng công thức <code>R − L + 1</code> (ví dụ từ vị trí <code>2</code> đến vị trí <code>6</code> có <code>6 − 2 + 1 = 5</code> phần tử!). <i>Cửa sổ trượt co giãn</i> là hai con trỏ <code>L</code> và <code>R</code> cùng bò về bên phải như một chú sâu đo: đầu <code>R</code> vươn tới trước ăn thêm số mới, nếu "bụng" chứa tổng vượt quá <code>8</code> thì đuôi <code>L</code> nhả bớt số cũ phía sau ra!</li>
            <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn học sinh nhầm "đoạn con liên tiếp" với "tập con tùy ý" nên nhặt rời rạc sáu số nhỏ nhất <code>{1, 1, 1, 1, 1? không, bốn số 1 và hai số 2}</code> có tổng <code>1 + 1 + 1 + 1 + 2 + 2 = 8</code> rồi đáp <code>6</code>! Nhớ rằng các phần tử bắt buộc phải đứng <b>liền kề nhau</b> trong mảng gốc!</li>
            <li><b>Chìa khóa mở bài toán:</b> Vì mọi <code>A[i] ≥ 1 &gt; 0</code>, khi <code>R</code> tăng thì mốc trái xa nhất <code>L</code> thỏa mãn tổng <code>≤ 8</code> không bao giờ lùi lại phía trái, giúp ta tìm chính xác đoạn dài nhất đối với từng đầu mút <code>R = 1..9</code> chỉ trong 1 lượt trượt!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh tính đơn điệu của biên trái <code>L</code> khi mọi phần tử nguyên dương và thiết lập thuật toán Cửa sổ trượt):</b> Đánh chỉ số mảng từ <code>1</code> đến <code>9</code> là <code>A[1..9] = [3, 1, 2, 1, 3, 1, 1, 2, 6]</code>. Với mỗi đầu phải <code>R</code> cố định, gọi <code>L(R)</code> là chỉ số nhỏ nhất sao cho tổng đoạn <code>A[L(R)..R] ≤ 8</code> (chỉ số <code>L</code> càng nhỏ thì đoạn <code>R − L + 1</code> càng dài!). Vì mọi phần tử <code>A[k] &gt; 0</code>, khi <code>R</code> tiến sang <code>R + 1</code> được cộng thêm <code>A[R + 1] &gt; 0</code>, các vị trí <code>L &lt; L(R)</code> vốn đã làm tổng đến <code>R</code> vượt quá <code>8</code> nay cộng thêm số dương chắc chắn càng vượt quá <code>8</code>! Suy ra <code>L(R + 1) ≥ L(R)</code> — biên trái <code>L</code> chỉ có thể đứng yên hoặc tiến sang phải chứ không bao giờ phải quay lui!</p>
          <p>✅ <b>Chốt Bước 1:</b> Duyệt <code>R = 1 → 9</code>, cộng <code>A[R]</code> vào <code>tong</code>; chừng nào <code>tong &gt; 8</code> thì trừ <code>A[L]</code> và tăng <code>L ← L + 1</code>; sau đó cập nhật độ dài tốt nhất <code>maxLen = max(maxLen, R − L + 1)</code>.</p>

          <p><b>Bước 2 (Mô phỏng bảng vết cửa sổ trượt <code>[L..R]</code> qua toàn bộ <code>9</code> phần tử của mảng):</b> Khởi tạo <code>L = 1, tong = 0, maxLen = 0</code>:</p>
          <div class="math-block">R=1..4: [3, 1, 2, 1] (tổng 7, dài 4) &nbsp;→&nbsp; R=6: A[2..6] = [1, 2, 1, 3, 1] (tổng 8 ≤ 8, đạt cực đại dài 5!)</div>
          <ul>
            <li><b><code>R = 1..4</code> (nạp <code>3, 1, 2, 1</code>):</b> tổng cộng dồn tăng lần lượt <code>3 → 4 → 6 → 7 ≤ 8</code> (không phải thu <code>L</code>). Cửa sổ hiện tại <code>A[1..4] = [3, 1, 2, 1]</code> có tổng <code>7</code>, độ dài <code>4 − 1 + 1 = 4</code>.</li>
            <li><b><code>R = 5</code> (nạp <code>A[5] = 3</code>):</b> <code>tong = 7 + 3 = 10 &gt; 8</code> ⇒ thu <code>L = 1</code> (trừ <code>A[1] = 3</code>) còn <code>tong = 7 ≤ 8</code>, <code>L = 2</code>. Cửa sổ <code>A[2..5] = [1, 2, 1, 3]</code> có độ dài <code>5 − 2 + 1 = 4</code>.</li>
            <li><b><code>R = 6</code> (nạp <code>A[6] = 1</code>):</b> <code>tong = 7 + 1 = 8 ≤ 8</code> (hợp lệ!). Cửa sổ <code>A[2..6] = [1, 2, 1, 3, 1]</code> đạt độ dài <code>6 − 2 + 1 =</code> <b><code>5</code></b>!</li>
            <li><b><code>R = 7</code> (nạp <code>A[7] = 1</code>):</b> <code>tong = 8 + 1 = 9 &gt; 8</code> ⇒ thu <code>L = 2</code> (trừ <code>A[2] = 1</code>) còn <code>tong = 8 ≤ 8</code>, <code>L = 3</code>. Cửa sổ <code>A[3..7] = [2, 1, 3, 1, 1]</code> đạt độ dài <code>7 − 3 + 1 =</code> <b><code>5</code></b>!</li>
            <li><b><code>R = 8</code> (nạp <code>A[8] = 2</code>):</b> <code>tong = 8 + 2 = 10 &gt; 8</code> ⇒ thu <code>L = 3</code> (trừ <code>A[3] = 2</code>) còn <code>tong = 8 ≤ 8</code>, <code>L = 4</code>. Cửa sổ <code>A[4..8] = [1, 3, 1, 1, 2]</code> đạt độ dài <code>8 − 4 + 1 =</code> <b><code>5</code></b>!</li>
            <li><b><code>R = 9</code> (nạp <code>A[9] = 6</code>):</b> <code>tong = 8 + 6 = 14 &gt; 8</code> ⇒ phải thu liên tiếp bốn phần tử <code>A[4]=1, A[5]=3, A[6]=1, A[7]=1</code> (tổng trừ <code>6</code>) mới hạ <code>tong</code> xuống <code>14 − 6 = 8 ≤ 8</code> tại <code>L = 8</code>. Cửa sổ <code>A[8..9] = [2, 6]</code> chỉ dài <code>9 − 8 + 1 = 2</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trong suốt quá trình trượt từ đầu tới cuối mảng, giá trị lớn nhất của <code>R − L + 1</code> bằng <code>5</code>.</p>

          <p><b>Bước 3 (Khẳng định nghiệm tối ưu và chỉ ra đoạn con đạt chuẩn):</b> Độ dài lớn nhất cần tìm là <code>5</code> phần tử, đạt được tại ba đoạn con liên tiếp khác nhau cùng có tổng bằng <code>8</code> là <code>A[2..6] = [1, 2, 1, 3, 1]</code>, <code>A[3..7] = [2, 1, 3, 1, 1]</code> và <code>A[4..8] = [1, 3, 1, 1, 2]</code>.</p>
          <p>✅ <b>Chốt Bước 3:</b> Độ dài cực đại của một đoạn con liên tiếp có tổng <code>≤ 8</code> bằng <code>5</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng cách bác bỏ hoàn toàn mọi đoạn con độ dài <code>6</code> &amp; Kết luận):</b> Trong mảng <code>9</code> phần tử chỉ có tất cả <code>9 − 6 + 1 = 4</code> đoạn con liên tiếp có độ dài <code>6</code>; ta tính trực tiếp tổng của cả <code>4</code> đoạn đó: (1) <code>A[1..6] = 3 + 1 + 2 + 1 + 3 + 1 = 11 &gt; 8</code>; (2) <code>A[2..7] = 1 + 2 + 1 + 3 + 1 + 1 = 9 &gt; 8</code>; (3) <code>A[3..8] = 2 + 1 + 3 + 1 + 1 + 2 = 10 &gt; 8</code>; (4) <code>A[4..9] = 1 + 3 + 1 + 1 + 2 + 6 = 14 &gt; 8</code>. Không có bất kỳ đoạn độ dài <code>6</code> nào tổng <code>≤ 8</code> (và vì mọi số dương nên độ dài <code>≥ 7</code> càng lớn hơn <code>8</code>!), trong khi đoạn độ dài <code>5</code> như <code>[1, 2, 1, 3, 1]</code> có tổng <code>1 + 2 + 1 + 3 + 1 = 8 ≤ 8</code> ✓! Vậy đáp số chắc chắn là <b>5</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Mảng Cộng Dồn — Prefix Sum kết hợp Tìm kiếm nhị phân <code>O(N log N)</code>):</b> Xây dựng mảng tổng tiền tố <code>P[0..9]</code> với <code>P[0] = 0</code> và <code>P[k] = A[1] + A[2] + ··· + A[k]</code>. Tính cộng dồn trên <code>A = [3, 1, 2, 1, 3, 1, 1, 2, 6]</code> ta thu được mảng <code>P</code> tăng nghiêm ngặt:</p>
          <div class="math-block">P[0..9] = [0, 3, 4, 6, 7, 10, 11, 12, 14, 20]</div>
          <p><b>Bước 2 (Biến đổi điều kiện tổng đoạn con thành bất đẳng thức tra cứu trên mảng <code>P</code>):</b> Tổng của đoạn con <code>A[L..R]</code> chính là hiệu <code>P[R] − P[L − 1]</code>. Điều kiện tổng không vượt quá <code>8</code> viết lại thành: <code>P[R] − P[L − 1] ≤ 8 ⇔ P[L − 1] ≥ P[R] − 8</code>. Đặt chỉ số mốc trước là <code>u = L − 1</code> (<code>0 ≤ u &lt; R</code>), độ dài đoạn là <code>R − u</code> đạt lớn nhất khi ta chọn <code>u</code> nhỏ nhất thỏa mãn <code>P[u] ≥ P[R] − 8</code> (chính là hàm <code>lowerBound</code> nhị phân trên mảng tăng <code>P</code>!):</p>
          <ul>
            <li>Tại <code>R = 6</code> (<code>P[6] = 11</code>): cần <code>P[u] ≥ 11 − 8 = 3</code> ⇒ mốc đầu tiên thỏa mãn là <code>u = 1</code> (<code>P[1] = 3</code>), cho độ dài <code>6 − 1 = 5</code>.</li>
            <li>Tại <code>R = 7</code> (<code>P[7] = 12</code>): cần <code>P[u] ≥ 12 − 8 = 4</code> ⇒ mốc đầu tiên là <code>u = 2</code> (<code>P[2] = 4</code>), cho độ dài <code>7 − 2 = 5</code>.</li>
            <li>Tại <code>R = 8</code> (<code>P[8] = 14</code>): cần <code>P[u] ≥ 14 − 8 = 6</code> ⇒ mốc đầu tiên là <code>u = 3</code> (<code>P[3] = 6</code>), cho độ dài <code>8 − 3 = 5</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra hết các mốc <code>R</code> khác đều cho <code>R − u ≤ 4</code> (như <code>R = 9</code> cần <code>P[u] ≥ 12 ⇒ u = 7</code> cho <code>9 − 7 = 2</code>). Vậy mảng cộng dồn khẳng định độ dài lớn nhất bằng <b>5</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy sống còn của Cửa sổ trượt: Lệch +1 trong công thức độ dài (R − L + 1) &amp; Bẫy mảng CÓ SỐ ÂM!</div><b>Bẫy 1 (Lỗi Off-by-one):</b> Từ chỉ số <code>L = 2</code> đến <code>R = 6</code> có <code>6 − 2 + 1 = 5</code> phần tử chứ KHÔNG phải <code>6 − 2 = 4</code> phần tử!<br/><b>Bẫy 2 (Bẫy số âm trong Chuyên Tin):</b> Cửa sổ trượt co giãn <code>O(N)</code> CHỈ đúng khi các phần tử trong mảng <b>không âm</b> (<code>A[i] ≥ 0</code>)! Nếu mảng có chứa <b>số âm</b> (ví dụ <code>[5, 5, −4, 1]</code> với giới hạn <code>≤ 8</code>), khi tổng vừa vượt <code>8</code> ở <code>[5, 5] = 10</code> mà bạn vội thu hẹp <code>L</code> thì sẽ bỏ lỡ số <code>−4</code> phía sau kéo tổng cả 4 số xuống <code>7 ≤ 8</code>! Khi mảng có số âm, phải dùng Hàng đợi đơn điệu (Monotonic Deque) hoặc Prefix Sum + Binary Search Min!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>5</b> (phần tử). Áp dụng thuật toán cửa sổ trượt co giãn <code>[L..R]</code> trên mảng số dương <code>[3, 1, 2, 1, 3, 1, 1, 2, 6]</code> tìm được độ dài cực đại là <code>5</code> (chẳng hạn đoạn <code>A[2..6] = [1, 2, 1, 3, 1]</code> có tổng <code>8 ≤ 8</code>), trong khi mọi đoạn dài <code>6</code> đều có tổng <code>≥ 9 &gt; 8</code>.',
        answerCalcHtml: 'Trượt cửa sổ <code>[L..R]</code> giữ tổng <code>≤ 8</code>: đạt cực đại tại <code>A[2..6] = [1, 2, 1, 3, 1]</code> (tổng <code>8</code>), độ dài <code>6 − 2 + 1 =</code> <b>5</b>.',
        answerVerifyHtml: 'Kiểm tra toàn bộ 4 đoạn con liên tiếp độ dài <code>6</code>: tổng lần lượt là <code>11, 9, 10, 14</code> đều lớn hơn <code>8</code>, nên không thể có đoạn hợp lệ dài từ <code>6</code> trở lên.'
      },

      exam3: {
        title: 'Đề 3 (Tin Học Trẻ Bảng B): Cửa Sổ Trượt Kích Thước Cố Định k = 3 Tìm Tổng Lưu Lượng Mạng Lớn Nhất',
        exam: 'Tin học Trẻ Bảng B (Cửa sổ cố định k = 3)',
        twistSummary: 'Khi khung cửa sổ có bề rộng cố định k = 3 giây, mỗi bước trượt sang phải không cần cộng lại từ đầu mà chỉ cần "+1 gói mới vào bên phải, −1 gói cũ rớt lại bên trái"!',
        statementHtml: `
          <p>Hệ thống giám sát mạng ghi lại số gói tin truyền qua router trong <code>8</code> giây liên tiếp theo mảng:</p>
          <div class="math-block">A = [5, 2, 8, 6, 3, 9, 4, 7]</div>
          <p><b>Câu hỏi:</b> Tìm <b>tổng lưu lượng lớn nhất</b> (tổng số gói tin nhiều nhất) trong <b><code>3</code> giây liên tiếp bất kỳ</b>.</p>
        `,
        answerPlaceholder: 'Nhập tổng lưu lượng lớn nhất trong 3 giây liên tiếp...',
        acceptedAnswers: ['20'],
        hints: [
          'Đầu tiên hãy tính tổng của khung cửa sổ <code>3</code> giây đầu tiên <code>W₁ = A[1] + A[2] + A[3] = 5 + 2 + 8 = 15</code>!',
          'Khi khung cửa sổ trượt sang phải <code>1</code> giây để ôm đoạn <code>A[2..4] = [2, 8, 6]</code>, hai số ở giữa <code>(2, 8)</code> giữ nguyên, chỉ có số đầu <code>5</code> rời khỏi cửa sổ và số mới <code>6</code> bước vào! Vậy công thức cập nhật nhanh là <code>W₂ = W₁ − A[1] + A[4]</code>!',
          'Trượt tiếp lần lượt tới hết cửa sổ cuối cùng <code>W₆ = A[6..8] = [9, 4, 7]</code> và tìm giá trị lớn nhất trong cả <code>6</code> cửa sổ!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Tính cửa sổ đầu <code>W<sub>1</sub> = 5 + 2 + 8 = 15</code>, rồi trượt từng nhịp bằng công thức <code>W<sub>mới</sub> = W<sub>cũ</sub> − A[rời đi] + A[mới vào]</code> qua hết <code>6</code> vị trí!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên một dãy gồm <code>N = 8</code> giây liên tiếp, một khung thời gian dài <code>k = 3</code> giây liên tiếp được gọi là một <i>cửa sổ kích thước cố định <code>k</code></i> (có tất cả <code>N − k + 1 = 8 − 3 + 1 = 6</code> vị trí đặt cửa sổ như vậy, bắt đầu từ giây <code>1, 2, 3, 4, 5, 6</code>). Nếu ở bài thi Tin học Trẻ với <code>N = 1 000 000</code> giây và cửa sổ <code>k = 500 000</code> giây mà mỗi vị trí bạn lại chạy vòng lặp cộng lại <code>500 000</code> con số từ đầu thì tốn <code>5 × 10<sup>11</sup></code> phép tính (treo máy!), trong khi công thức trượt <i>"cộng đầu mới – trừ đuôi cũ"</i> chỉ tốn đúng <code>2</code> phép tính cho mỗi bước trượt!</li>
            <li><b>Câu hỏi mở đường:</b> Rất dễ bỏ sót cửa sổ sát mép cuối cùng <code>A[6..8]</code> nếu viết sai điều kiện dừng vòng lặp (dừng ở <code>N − k</code> thay vì <code>N − k + 1</code> trong đánh số từ <code>1</code>)!</li>
            <li><b>Chìa khóa mở bài toán:</b> Liệt kê đủ <code>8 − 3 + 1 = 6</code> cửa sổ bằng công thức cập nhật <code>W<sub>i + 1</sub> = W<sub>i</sub> − A[i] + A[i + 3]</code> và chọn đỉnh cao nhất!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định số lượng cửa sổ và công thức trượt tuyến tính <code>O(N)</code> cho khung cố định <code>k = 3</code>):</b> Đánh chỉ số mảng theo từng giây từ <code>1</code> đến <code>8</code> là <code>A[1..8] = [5, 2, 8, 6, 3, 9, 4, 7]</code>. Mỗi khoảng <code>3</code> giây liên tiếp bắt đầu tại giây thứ <code>i</code> có dạng <code>A[i .. i + 2]</code>. Để đầu phải không vượt quá <code>8</code>, ta có <code>i + 2 ≤ 8 ⇔ 1 ≤ i ≤ 6</code>, nghĩa là có đúng <code>8 − 3 + 1 = 6</code> cửa sổ cần xét. Gọi <code>W<sub>i</sub> = A[i] + A[i + 1] + A[i + 2]</code> là tổng của cửa sổ thứ <code>i</code>; khi trượt sang cửa sổ kế tiếp <code>W<sub>i + 1</sub></code>, hai phần tử chung <code>A[i + 1] + A[i + 2]</code> được giữ nguyên nên ta có công thức truy hồi <code>O(1)</code> mỗi bước:</p>
          <div class="math-block">W<sub>1</sub> = A[1] + A[2] + A[3] &nbsp;;&nbsp;&nbsp; W<sub>i + 1</sub> = W<sub>i</sub> − A[i] + A[i + 3] &nbsp;&nbsp;(với i = 1, 2, 3, 4, 5)</div>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ bài toán chỉ cần tính tổng <code>1</code> cửa sổ gốc rồi thực hiện <code>5</code> bước trượt cộng – trừ nối tiếp.</p>

          <p><b>Bước 2 (Tính tuần tự giá trị của toàn bộ <code>6</code> cửa sổ trượt từ trái sang phải):</b> Ta thực hiện từng bước không bỏ sót vị trí biên nào:</p>
          <ul>
            <li><b>Cửa sổ 1 (giây <code>1..3</code>, bộ ba <code>[5, 2, 8]</code>):</b> <code>W<sub>1</sub> = 5 + 2 + 8 = 15</code>.</li>
            <li><b>Cửa sổ 2 (giây <code>2..4</code>, bộ ba <code>[2, 8, 6]</code>):</b> bỏ <code>A[1] = 5</code>, thêm <code>A[4] = 6</code> ⇒ <code>W<sub>2</sub> = 15 − 5 + 6 = 16</code>.</li>
            <li><b>Cửa sổ 3 (giây <code>3..5</code>, bộ ba <code>[8, 6, 3]</code>):</b> bỏ <code>A[2] = 2</code>, thêm <code>A[5] = 3</code> ⇒ <code>W<sub>3</sub> = 16 − 2 + 3 = 17</code>.</li>
            <li><b>Cửa sổ 4 (giây <code>4..6</code>, bộ ba <code>[6, 3, 9]</code>):</b> bỏ <code>A[3] = 8</code>, thêm <code>A[6] = 9</code> ⇒ <code>W<sub>4</sub> = 17 − 8 + 9 = 18</code>.</li>
            <li><b>Cửa sổ 5 (giây <code>5..7</code>, bộ ba <code>[3, 9, 4]</code>):</b> bỏ <code>A[4] = 6</code>, thêm <code>A[7] = 4</code> ⇒ <code>W<sub>5</sub> = 18 − 6 + 4 = 16</code>.</li>
            <li><b>Cửa sổ 6 (giây <code>6..8</code>, bộ ba <code>[9, 4, 7]</code>):</b> bỏ <code>A[5] = 3</code>, thêm <code>A[8] = 7</code> ⇒ <code>W<sub>6</sub> = 16 − 3 + 7 = 20</code> ★.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Sáu tổng lưu lượng 3 giây liên tiếp lần lượt là dãy <code>[15, 16, 17, 18, 16, 20]</code>.</p>

          <p><b>Bước 3 (Tìm cực đại trên dãy kết quả của 6 cửa sổ):</b> So sánh tất cả <code>6</code> giá trị vừa tính:</p>
          <ul>
            <li><code>W<sub>max</sub> = max(15, 16, 17, 18, 16, 20) = 20</code>, đạt được tại cửa sổ cuối cùng gồm 3 giây thứ <code>6, 7, 8</code> là <code>[9, 4, 7]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tổng lưu lượng lớn nhất trong 3 giây liên tiếp bất kỳ bằng <code>20</code> gói tin.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng trực tiếp không qua truy hồi tại cửa sổ đạt đỉnh <code>A[6..8]</code>: <code>9 + 4 + 7 = 20</code> ✓. Kiểm tra cả 5 bộ ba còn lại bằng phép cộng độc lập: <code>5+2+8 = 15</code>, <code>2+8+6 = 16</code>, <code>8+6+3 = 17</code>, <code>6+3+9 = 18</code>, <code>3+9+4 = 16</code> — không có sai số cộng dồn ở bất kỳ nhịp trượt nào! Vậy tổng lưu lượng lớn nhất là <b>20</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Mảng Cộng Dồn Tiền Tố — Prefix Sum chống sai số dây chuyền!):</b> Một điểm yếu khi tính tay bằng cửa sổ trượt là nếu lỡ cộng nhầm ở <code>W<sub>2</sub></code> thì các <code>W<sub>3</sub>, W<sub>4</sub>...</code> phía sau cũng lệch theo. Để kiểm chứng độc lập, ta lập mảng tổng cộng dồn <code>P[0..8]</code> với <code>P[0] = 0</code> và <code>P[r] = P[r − 1] + A[r]</code> trên <code>A = [5, 2, 8, 6, 3, 9, 4, 7]</code>:</p>
          <div class="math-block">P[0..8] = [0, 5, 7, 15, 21, 24, 33, 37, 44]</div>
          <p><b>Bước 2 (Tính tổng mọi đoạn độ dài <code>3</code> bằng hiệu cách 3 nhịp <code>P[r] − P[r − 3]</code> với <code>r = 3..8</code>):</b></p>
          <ul>
            <li><code>r = 3: P[3] − P[0] = 15 − 0 = 15</code>; &nbsp; <code>r = 4: P[4] − P[1] = 21 − 5 = 16</code>; &nbsp; <code>r = 5: P[5] − P[2] = 24 − 7 = 17</code>.</li>
            <li><code>r = 6: P[6] − P[3] = 33 − 15 = 18</code>; &nbsp; <code>r = 7: P[7] − P[4] = 37 − 21 = 16</code>; &nbsp; <code>r = 8: P[8] − P[5] = 44 − 24 = 20</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sáu hiệu số <code>15, 16, 17, 18, 16, 20</code> trùng khớp từng con số một với Cách 1, xác nhận giá trị lớn nhất <code>P[8] − P[5] = 44 − 24 =</code> <b>20</b> (lưu ý thêm: khác với cửa sổ co giãn ở Đề 2, cửa sổ kích thước cố định <code>k</code> và mảng cộng dồn hoạt động đúng 100% ngay cả khi mảng có <b>số âm</b>!).</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy phổ biến: Chọn 3 số lớn nhất KHÔNG LIÊN TIẾP (9 + 8 + 7 = 24) &amp; Bẫy tràn số kiểu int 32-bit!</div><b>Bẫy 1:</b> Đọc lướt bỏ qua chữ <b>"3 giây liên tiếp"</b> rồi nhặt 3 đỉnh rời nhau <code>8, 9, 7</code> cộng ra <code>24</code> là sai đề ngay!<br/><b>Bẫy 2 (Bẫy lập trình C++/Pascal trong Tin học Trẻ):</b> Khi đề cho <code>k = 10⁵</code> giây mà mỗi giây có <code>10⁶</code> gói tin, tổng cửa sổ lên tới <code>10¹¹</code> vượt quá giới hạn kiểu <code>int</code> 32-bit (<code>≈ 2.1 × 10⁹</code>) gây tràn số âm — luôn phải khai báo biến tổng cửa sổ kiểu <code>long long</code> (64-bit)!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>20</b>. Trượt cửa sổ cố định độ dài <code>k = 3</code> qua mảng <code>[5, 2, 8, 6, 3, 9, 4, 7]</code> theo công thức <code>W<sub>i+1</sub> = W<sub>i</sub> − A[i] + A[i+3]</code> thu được 6 tổng <code>15, 16, 17, 18, 16, 20</code>, đạt cực đại bằng <code>20</code> tại 3 giây cuối <code>[9, 4, 7]</code>.',
        answerCalcHtml: 'Tính 6 cửa sổ độ dài 3 liên tiếp: <code>15 → 16 → 17 → 18 → 16 → 20</code>; giá trị lớn nhất là <code>9 + 4 + 7 =</code> <b>20</b>.',
        answerVerifyHtml: 'Đối chiếu qua mảng cộng dồn <code>P = [0, 5, 7, 15, 21, 24, 33, 37, 44]</code>: cực đại của <code>P[r] − P[r − 3]</code> là <code>P[8] − P[5] = 44 − 24 = 20</code> khớp 100%.'
      },

      exam4: {
        title: 'Đề 4 (Olympic Tin Học): Bài Toán Hồ Chứa Nước Lớn Nhất (Container With Most Water) Bằng Hai Con Trỏ Tham Lam',
        exam: 'Olympic Tin học (Container With Most Water)',
        twistSummary: 'Mảng chiều cao KHÔNG hề sắp xếp, nhưng hai con trỏ đầu – cuối vẫn giải tối ưu O(N) nhờ bất biến tham lam cực sâu: luôn dịch chuyển vách ngăn THẤP HƠN vào trong!',
        statementHtml: `
          <p>Dọc theo trục số tại <code>6</code> hoành độ <code>x = 1, 2, 3, 4, 5, 6</code> có dựng <code>6</code> vách ngăn thẳng đứng với chiều cao tương ứng cho bởi mảng:</p>
          <div class="math-block">H = [3, 8, 4, 6, 9, 5]</div>
          <p>Ta cần chọn ra đúng <code>2</code> vách ngăn tại hai vị trí <code>i &lt; j</code> để làm hai thành bể chứa nước (các vách nằm giữa được tháo bỏ). Do nước tràn qua mép vách thấp hơn, diện tích mặt cắt nước chứa được tính theo công thức: <code>S = (j − i) × min(H[i], H[j])</code>.</p>
          <p><b>Câu hỏi:</b> Tìm diện tích nước lớn nhất <b><code>S<sub>max</sub></code></b> có thể chứa được.</p>
        `,
        answerPlaceholder: 'Nhập diện tích nước lớn nhất...',
        acceptedAnswers: ['24'],
        hints: [
          'Bắt đầu với khoảng cách đáy rộng nhất có thể: đặt con trỏ trái tại <code>L = 1</code> (<code>H[1] = 3</code>) và con trỏ phải tại <code>R = 6</code> (<code>H[6] = 5</code>). Diện tích ban đầu là <code>(6 − 1) × min(3, 5) = 5 × 3 = 15</code>!',
          'Bây giờ muốn tìm bể lớn hơn khi bề rộng đáy <code>(R − L)</code> buộc phải thu hẹp lại, bạn nên bỏ vách thấp hơn (<code>H[1] = 3</code>) hay bỏ vách cao hơn (<code>H[6] = 5</code>)? Hãy suy nghĩ: nếu giữ lại vách thấp <code>3</code> thì dù vách kia có cao tới <code>100</code>, mực nước tối đa vẫn bị khóa ở mức <code>≤ 3</code> trong khi đáy ngày càng hẹp đi!',
          'Chứng minh tuyệt đẹp! Vậy quy tắc vàng của Hai con trỏ tham lam là: mỗi bước luôn <b>dịch chuyển vách ngăn THẤP HƠN vào phía trong</b> và cập nhật kỷ lục <code>S</code> lớn nhất cho tới khi <code>L = R</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Khởi tạo hai đầu <code>L = 1, R = 6</code> (bề ngang rộng nhất); ở mỗi bước tính <code>(R − L) × min(H[L], H[R])</code> rồi luôn dịch con trỏ đứng ở <b>vách thấp hơn</b> vào trong!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ký hiệu <code>min(a, b)</code> đơn giản là <b>số nhỏ hơn</b> (hoặc bằng) trong hai số <code>a</code> và <code>b</code> (ví dụ <code>min(8, 9) = 8</code>). Giống như một chiếc thùng gỗ ghép từ hai tấm ván cao <code>8 m</code> và <code>9 m</code> cách nhau một bề ngang đáy <code>5 − 2 = 3 m</code>: nếu đổ nước cao quá <code>8 m</code> thì nước sẽ tràn ra ngoài qua mép tấm ván thấp <code>8 m</code>! Vì vậy mực nước tối đa chỉ đạt <code>min(H[i], H[j])</code>, tạo thành hình chữ nhật nước có diện tích <code>Đáy × Cao = (j − i) × min(H[i], H[j])</code>.</li>
            <li><b>Câu hỏi mở đường:</b> Hai cái bẫy tự nhiên nhất là: (1) Ham chọn hai vách cao nhất mảng là <code>8</code> và <code>9</code> chỉ khi chúng đứng cạnh nhau? (Ở bài này may mắn <code>8</code> ở vị trí <code>2</code> và <code>9</code> ở vị trí <code>5</code> cách nhau <code>3</code> ô, nhưng nếu có một vách cao vừa đứng rất xa thì sao?); hoặc (2) Cứ tưởng mảng <code>H</code> không tăng dần thì không dùng được Hai con trỏ <code>O(N)</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Khởi xuất từ bề ngang cực đại <code>L = 1, R = 6</code>: vách thấp hơn chính là "nút thắt cổ chai" không bao giờ tạo được diện tích lớn hơn với bất kỳ vách nào ở bên trong, nên loại bỏ vách thấp hơn ở mỗi bước là tối ưu 100%!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh chặt chẽ bất biến tham lam của thuật toán Hai con trỏ <code>O(N)</code> trên mảng không sắp xếp):</b> Đặt hai con trỏ tại hai biên ngoài cùng <code>L = 1</code> và <code>R = 6</code> (nơi bề rộng đáy <code>R − L</code> đang đạt giá trị lớn nhất). Giả sử tại một bước bất kỳ đang xét đoạn <code>[L..R]</code> mà <code>H[L] ≤ H[R]</code> (vách trái thấp hơn hoặc bằng vách phải, nên diện tích hiện tại là <code>S<sub>hiện tại</sub> = (R − L) × H[L]</code>). Ta chứng minh có thể loại bỏ hoàn toàn vách <code>L</code> mà không bao giờ mất nghiệm tối ưu:</p>
          <ul>
            <li>Xét bất kỳ vách ngăn <code>k</code> nào nằm bên trong đoạn (<code>L &lt; k &lt; R</code>) nếu ghép cặp với vách trái <code>L</code>: bề rộng đáy mới bị thu hẹp còn <code>k − L &lt; R − L</code>, còn mực nước mới là <code>min(H[L], H[k]) ≤ H[L]</code> (vì <code>min</code> của hai số không bao giờ vượt quá <code>H[L]</code>!).</li>
            <li>Nhân hai bất đẳng thức dương cùng chiều: <code>S(L, k) = (k − L) × min(H[L], H[k]) &lt; (R − L) × H[L] = S(L, R)</code>!</li>
            <li>Nghĩa là cặp <code>(L, R)</code> đã là tốt nhất trong mọi cặp dùng vách <code>L</code> trên đoạn <code>[L..R]</code> ⇒ tăng <code>L ← L + 1</code> là an toàn tuyệt đối! Lý luận đối xứng hoàn toàn nếu <code>H[R] &lt; H[L]</code> thì giảm <code>R ← R − 1</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Quy tắc hai con trỏ: tính <code>S = (R − L) × min(H[L], H[R])</code>, cập nhật kỷ lục, rồi luôn dịch chuyển con trỏ có <b>vách thấp hơn</b> vào trong!</p>

          <p><b>Bước 2 (Chạy bảng vết thực thi từng nhịp trên mảng chiều cao <code>H[1..6] = [3, 8, 4, 6, 9, 5]</code>):</b> Ta theo dõi đủ <code>5</code> nhịp hội tụ từ <code>(1, 6)</code> vào giữa:</p>
          <div class="math-block">Nhịp 1: (1,6)→15 &nbsp;|&nbsp; Nhịp 2: (2,6)→20 &nbsp;|&nbsp; Nhịp 3: (2,5) → (5−2)×min(8,9) = 3×8 = 24 ★ &nbsp;|&nbsp; Nhịp 4: (3,5)→8 &nbsp;|&nbsp; Nhịp 5: (4,5)→6</div>
          <ul>
            <li><b>Nhịp 1 (<code>L = 1, R = 6</code>):</b> <code>H[1] = 3, H[6] = 5</code> ⇒ <code>S = (6 − 1) × min(3, 5) = 5 × 3 = 15</code>. Vách trái thấp hơn (<code>3 &lt; 5</code>) ⇒ dịch <code>L</code> lên <code>2</code>.</li>
            <li><b>Nhịp 2 (<code>L = 2, R = 6</code>):</b> <code>H[2] = 8, H[6] = 5</code> ⇒ <code>S = (6 − 2) × min(8, 5) = 4 × 5 = 20</code> (kỷ lục mới <code>20</code>). Vách phải thấp hơn (<code>5 &lt; 8</code>) ⇒ dịch <code>R</code> xuống <code>5</code>.</li>
            <li><b>Nhịp 3 (<code>L = 2, R = 5</code>):</b> <code>H[2] = 8, H[5] = 9</code> ⇒ <code>S = (5 − 2) × min(8, 9) = 3 × 8 = 24</code> (<b>kỷ lục mới <code>24</code>!</b>). Vách trái thấp hơn (<code>8 &lt; 9</code>) ⇒ dịch <code>L</code> lên <code>3</code>.</li>
            <li><b>Nhịp 4 (<code>L = 3, R = 5</code>):</b> <code>H[3] = 4, H[5] = 9</code> ⇒ <code>S = (5 − 3) × min(4, 9) = 2 × 4 = 8</code>. Vách trái thấp hơn (<code>4 &lt; 9</code>) ⇒ dịch <code>L</code> lên <code>4</code>.</li>
            <li><b>Nhịp 5 (<code>L = 4, R = 5</code>):</b> <code>H[4] = 6, H[5] = 9</code> ⇒ <code>S = (5 − 4) × min(6, 9) = 1 × 6 = 6</code>. Dịch <code>L</code> lên <code>5 = R</code> ⇒ kết thúc!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Chỉ qua <code>5</code> bước so sánh tuyến tính (thay vì duyệt hết <code>15</code> cặp), thuật toán tìm được kỷ lục <code>24</code> tại cặp vách <code>(i = 2, j = 5)</code>.</p>

          <p><b>Bước 3 (Xác định giá trị cực đại <code>S<sub>max</sub></code>):</b> So sánh các giá trị diện tích ghi nhận được qua <code>5</code> nhịp: <code>S<sub>max</sub> = max(15, 20, 24, 8, 6) = 24</code> (ứng với hai vách tại <code>x = 2</code> cao <code>8</code> và <code>x = 5</code> cao <code>9</code>, bề rộng đáy <code>5 − 2 = 3</code> và chiều cao mực nước <code>min(8, 9) = 8</code>).</p>
          <p>✅ <b>Chốt Bước 3:</b> Diện tích nước lớn nhất chứa được bằng <code>24</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng bảng vét cạn toàn bộ <code>C(6, 2) = 15</code> cặp vách &amp; Kết luận):</b> Với <code>N = 6</code> nhỏ, ta kiểm tra chéo không sót bất kỳ cặp nào trong toàn bộ <code>15</code> cặp <code>(i, j)</code>: với <code>i = 1</code> (cao <code>3</code>) diện tích tối đa là <code>5 × 3 = 15</code>; với <code>i = 2</code> (cao <code>8</code>) bốn cặp <code>(2,3), (2,4), (2,5), (2,6)</code> cho lần lượt <code>1×4 = 4, 2×6 = 12, 3×8 = 24, 4×5 = 20</code>; với <code>i = 3</code> (cao <code>4</code>) tối đa là <code>3 × 4 = 12</code>; với <code>i = 4</code> (cao <code>6</code>) hai cặp <code>(4,5), (4,6)</code> cho <code>1×6 = 6, 2×5 = 10</code>; với <code>i = 5</code> cặp <code>(5,6)</code> cho <code>1 × 5 = 5</code>. Giá trị lớn nhất trong tất cả <code>15</code> cặp chính xác là <b>24</b>!</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phân tích theo từng "Mực nước đóng vai vách thấp hơn" — Góc nhìn Sắp xếp giảm dần chiều cao):</b> Trong công thức <code>S = (j − i) × min(H[i], H[j])</code>, mỗi cặp <code>(i, j)</code> luôn bị quyết định bởi vách thấp hơn <code>h = min(H[i], H[j])</code>. Vậy với mỗi vách <code>k</code> có chiều cao <code>H[k]</code>, nếu giả sử <code>H[k]</code> là mực nước của bể thì vách kia phải có chiều cao <code>≥ H[k]</code> và <b>nằm cách xa vị trí <code>k</code> nhất có thể</b>!</p>
          <p><b>Bước 2 (Duyệt các vách từ cao nhất xuống thấp nhất để cập nhật biên trái xa nhất <code>minPos</code> và biên phải xa nhất <code>maxPos</code> của các vách đã xét):</b> Sắp xếp các cặp <code>(chiều cao, vị trí)</code> giảm dần theo chiều cao: <code>(9, vt 5) → (8, vt 2) → (6, vt 4) → (5, vt 6) → (4, vt 3) → (3, vt 1)</code>:</p>
          <div class="math-block">Tại h=9: {5} &nbsp;→&nbsp; h=8 (vt 2): xa nhất trong {5} là |5−2|×8 = 24 ★ &nbsp;→&nbsp; h=6 (vt 4): trong {2,5} xa nhất |4−2|×6 = 12</div>
          <ul>
            <li><b>Mực nước <code>h = 8</code> (vị trí <code>2</code>):</b> vách cao <code>≥ 8</code> duy nhất khác nó là vị trí <code>5</code> ⇒ <code>S = |5 − 2| × 8 = 3 × 8 = 24</code> ★. (Tập vị trí đã mở: <code>[minPos = 2, maxPos = 5]</code>).</li>
            <li><b>Mực nước <code>h = 6</code> (vị trí <code>4</code>):</b> nối xa nhất tới hai biên <code>2</code> hoặc <code>5</code> là <code>max(4 − 2, 5 − 4) × 6 = 2 × 6 = 12</code>.</li>
            <li><b>Mực nước <code>h = 5</code> (vị trí <code>6</code>):</b> nối xa nhất tới <code>minPos = 2</code> cho <code>(6 − 2) × 5 = 20</code>. (Cập nhật <code>maxPos = 6</code>).</li>
            <li><b>Mực nước <code>h = 4</code> (vt <code>3</code>) và <code>h = 3</code> (vt <code>1</code>):</b> lần lượt cho <code>(6 − 3) × 4 = 12</code> và <code>(6 − 1) × 3 = 15</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cực đại qua mọi mực nước khả dĩ là <code>max(24, 12, 20, 12, 15) =</code> <b>24</b>, kiểm chứng chéo hoàn hảo thuật toán Hai con trỏ!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy dễ nhầm nhất của bài Container With Most Water!</div><b>Bẫy 1 (Nhầm chiều rộng đáy là j − i + 1 thay vì j − i):</b> Giữa hai vách mảnh dựng tại tọa độ <code>x = 2</code> và <code>x = 5</code> có khoảng cách hình học bằng hiệu tọa độ <code>5 − 2 = 3</code> đơn vị dài (chứ KHÔNG phải đếm số cột <code>5 − 2 + 1 = 4</code>!).<br/><b>Bẫy 2 (Nhầm với bài Trapping Rain Water — Đọng nước mưa):</b> Đề bài này chọn 2 vách làm thùng lớn (bỏ các vách giữa), khác với bài giữ nguyên toàn bộ các vách để tính tổng lượng nước mưa đọng trong từng khe trũng! Luôn đọc rõ mô hình vật lý của đề!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>24</b>. Dùng hai con trỏ đầu – cuối từ <code>(1, 6)</code> trên <code>H = [3, 8, 4, 6, 9, 5]</code> và luôn dịch vách thấp hơn vào trong, ta lần lượt thu được các diện tích <code>15, 20, 24, 8, 6</code>; cực đại đạt <code>S<sub>max</sub> = (5 − 2) × min(8, 9) = 24</code>.',
        answerCalcHtml: 'Chạy hai con trỏ tham lam qua <code>(1, 6) → (2, 6) → (2, 5)</code>: tại <code>(2, 5)</code> có <code>S = (5 − 2) × min(8, 9) = 3 × 8 =</code> <b>24</b>.',
        answerVerifyHtml: 'Kiểm tra vét cạn toàn bộ <code>C(6, 2) = 15</code> cặp vách ngăn: diện tích lớn nhất thứ nhì là cặp <code>(2, 6)</code> bằng <code>4 × 5 = 20 &lt; 24</code>, khẳng định <code>24</code> là cực đại tuyệt đối.'
      }
    },

    // ========================================================================
    // ID 323 — TÌM KIẾM NHỊ PHÂN TRÊN TẬP KẾT QUẢ (BINARY SEARCH ON ANSWER)
    // ========================================================================
    {
      id: 323,
      code: 'L8 • CĐ 23',
      grade: 8,
      gradeLabel: 'Lớp 8',
      domain: 'cs',
      domainOrder: 6,
      domainIcon: '⑥',
      domainShort: 'KHMT & Thuật toán',
      domainLabel: 'Trục 6: Khoa Học Máy Tính & Tư Duy Thuật Toán',
      curriculumRank: 16.6,
      stars: 4,
      traditions: ['cs_intl', 'vn', 'us'],
      vizId: 'g8_bsearch_on_answer',
      topic: 'Tìm kiếm nhị phân trên tập kết quả (Binary Search on Answer)',
      shortTitle: 'Chặt Nhị Phân Trên Tập Kết Quả',
      exam: 'Câu 2–3 Đề Vào 10 Chuyên Tin (Cắt gỗ)',
      title: 'Lớp 8 – Chuyên đề 23 (Tối ưu Thuật toán): Chặt Nhị Phân Trên Tập Kết Quả & Hàm Kiểm Tra Đơn Điệu',
      vizTitle: 'Trục Quyết Định Đơn Điệu [Đúng, Đúng, ..., Đúng | Sai, Sai, ...] Của Bài Toán Cắt Gỗ Lớn Nhất',
      vizGuideHtml: 'Bấm <b>▶ Chặt Đôi Miền [lo .. hi]</b> để xem điểm giữa <code>mid</code> nhảy vào ranh giới chuyển pha giữa vùng <b>Đủ ≥ 7 đoạn (Đúng)</b> và vùng <b>Thiếu &lt; 7 đoạn (Sai)</b> trên 4 thanh gỗ <code>[20, 15, 11, 26]</code>!',
      statementHtml: `
        <p>Trong xưởng mộc có <code>4</code> thanh gỗ nguyên có chiều dài lần lượt là <code>20 cm</code>, <code>15 cm</code>, <code>11 cm</code> và <code>26 cm</code>. Người thợ cần cưa các thanh gỗ này để lấy ra <b>ít nhất <code>7</code> đoạn gỗ bằng nhau</b>, mỗi đoạn có độ dài nguyên dương <code>L</code> (<code>cm</code>). Quy định không được dán hay nối các mẩu gỗ thừa lại với nhau.</p>
        <p><b>Câu hỏi:</b> Tìm <b>giá trị nguyên lớn nhất của <code>L</code></b> (theo đơn vị <code>cm</code>).</p>
      `,
      answerPlaceholder: 'Nhập độ dài nguyên lớn nhất L (cm)...',
      acceptedAnswers: ['8', '8 cm'],
      hints: [
        'Giả sử ta thử đoán trước một độ dài <code>L</code> cụ thể (ví dụ <code>L = 5 cm</code>): thanh <code>20 cm</code> cắt được <code>⌊20/5⌋ = 4</code> đoạn, thanh <code>15 cm</code> được <code>3</code> đoạn, thanh <code>11 cm</code> được <code>⌊11/5⌋ = 2</code> đoạn, thanh <code>26 cm</code> được <code>⌊26/5⌋ = 5</code> đoạn → tổng cộng <code>14 ≥ 7</code> đoạn (ĐỦ!).',
        'Nhận xét tính <b>đơn điệu</b> của hàm tổng số đoạn <code>f(L) = ⌊20/L⌋ + ⌊15/L⌋ + ⌊11/L⌋ + ⌊26/L⌋</code>: khi <code>L</code> càng lớn thì số đoạn cắt được càng ít đi! Tổng chiều dài 4 thanh là <code>72 cm</code> nên chắc chắn <code>L ≤ ⌊72 / 7⌋ = 10 cm</code>!',
        'Hãy thực hiện <b>Chặt nhị phân trên miền đáp số <code>[1 .. 10]</code></b>: thử <code>mid = 5</code> (được <code>14 ≥ 7</code> ⇒ nâng <code>lo = 6</code>), thử tiếp <code>mid = 8</code> và <code>mid = 9</code> để tìm ranh giới cuối cùng mà <code>f(L) ≥ 7</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Lập hàm kiểm tra đơn điệu <code>f(L) = ⌊20/L⌋ + ⌊15/L⌋ + ⌊11/L⌋ + ⌊26/L⌋ ≥ 7</code> và chặt nhị phân trên đoạn đáp số <code>[1 .. 10]</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ký hiệu phần nguyên <code>⌊a / L⌋</code> là <b>thương nguyên</b> khi chia <code>a</code> cho <code>L</code> bỏ phần dư (ví dụ thanh gỗ <code>15 cm</code> cưa mỗi đoạn <code>8 cm</code> thì chỉ lấy được <code>⌊15 / 8⌋ = 1</code> đoạn và dư mẩu vụn <code>7 cm</code> bỏ đi). <i>Tìm kiếm nhị phân trên tập kết quả (Binary Search on Answer)</i> là một bước nhảy tư duy cực lớn của Tin học Olympiad: thay vì mò công thức tính trực tiếp đáp số tối ưu <code>L</code> (rất khó vì vướng dấu phần nguyên <code>⌊·⌋</code>!), ta đảo ngược thành câu hỏi Yes/No cực dễ <i>"Nếu cho trước độ dài <code>L</code>, có cắt đủ <code>≥ 7</code> đoạn không?"</i>, rồi chia đôi khoảng đoán liên tiếp vì câu trả lời luôn xếp thành hai nửa rạch ròi <code>[Đúng, Đúng, ..., Đúng, Sai, Sai, ...]</code>!</li>
          <li><b>Câu hỏi mở đường:</b> Bẫy lớn nhất của học sinh chưa học Tin học là cộng tổng chiều dài <code>20 + 15 + 11 + 26 = 72 cm</code> rồi chia cho <code>7</code> đoạn lấy <code>⌊72 / 7⌋ = 10 cm</code>! Thử cưa <code>L = 10 cm</code> mà xem: <code>2 + 1 + 1 + 2 = 6</code> đoạn (thiếu <code>1</code> đoạn vì các mẩu vụn <code>0 + 5 + 1 + 6 = 12 cm</code> nằm rời trên 3 thanh gỗ không được dán lại!).</li>
          <li><b>Chìa khóa mở bài toán:</b> Dùng cận trên <code>L ≤ 10</code> làm biên phải <code>hi = 10</code>, chặt nhị phân với hàm kiểm tra <code>ok(L): f(L) ≥ 7</code> sẽ bắt trúng điểm chuyển pha <code>L<sub>max</sub></code> chỉ sau 3 phép thử!</li>
        </ul>
      `,
      solutions: [
        {
          tab: 'Cách 1: Chặt nhị phân kết quả ★',
          title: 'Thiết kế hàm kiểm tra đơn điệu ok(L) & Mô phỏng từng bước Binary Search on Answer O(N log M)',
          bodyHtml: `
            <p><b>Bước 1 (Xây dựng hàm kiểm tra <code>ok(L)</code> và chứng minh tính đơn điệu chuyển pha):</b> Với mỗi độ dài nguyên dương <code>L (cm)</code>, thanh gỗ dài <code>A[i]</code> cắt được tối đa <code>⌊A[i] / L⌋</code> đoạn gỗ nguyên vẹn dài <code>L</code> (phần dư <code>A[i] mod L &lt; L</code> không được nối nên bỏ qua). Do đó, tổng số đoạn gỗ dài <code>L</code> thu được từ cả <code>4</code> thanh là:</p>
            <div class="math-block">f(L) = ⌊${frac('20', 'L')}⌋ + ⌊${frac('15', 'L')}⌋ + ⌊${frac('11', 'L')}⌋ + ⌊${frac('26', 'L')}⌋</div>
            <ul>
              <li>Đặt hàm logic <code>ok(L)</code> trả về <b>ĐÚNG</b> nếu <code>f(L) ≥ 7</code>, và trả về <b>SAI</b> nếu <code>f(L) &lt; 7</code>.</li>
              <li><b>Chứng minh tính đơn điệu:</b> Với hai số nguyên dương bất kỳ <code>L<sub>1</sub> &lt; L<sub>2</sub></code>, ta luôn có <code>A[i] / L<sub>1</sub> &gt; A[i] / L<sub>2</sub> ⇒ ⌊A[i] / L<sub>1</sub>⌋ ≥ ⌊A[i] / L<sub>2</sub>⌋</code> với mọi thanh <code>i</code>. Cộng lại suy ra <code>f(L<sub>1</sub>) ≥ f(L<sub>2</sub>)</code> (hàm <code>f(L)</code> đơn điệu giảm!). Vì vậy nếu một độ dài <code>L</code> đã cắt không đủ <code>7</code> đoạn (<code>ok(L) = SAI</code>) thì mọi độ dài lớn hơn <code>L</code> chắc chắn cũng <code>SAI</code>; ngược lại nếu <code>ok(L) = ĐÚNG</code> thì mọi độ dài nhỏ hơn <code>L</code> đều <code>ĐÚNG</code>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Dãy trạng thái <code>ok(L)</code> có cấu trúc đơn điệu chuẩn <code>[Đúng, ..., Đúng, Sai, ..., Sai]</code>, đủ điều kiện hoàn hảo để chặt nhị phân tìm giá trị <code>Đúng</code> cuối cùng!</p>

            <p><b>Bước 2 (Xác định khoảng tìm kiếm ban đầu <code>[lo .. hi]</code> chặt chẽ):</b></p>
            <ul>
              <li><b>Biên dưới <code>lo = 1</code>:</b> tại <code>L = 1 cm</code>, tổng số đoạn cắt được là <code>20 + 15 + 11 + 26 = 72 ≥ 7</code> (luôn <code>ĐÚNG</code>).</li>
              <li><b>Biên trên <code>hi = 10</code>:</b> vì không được nối gỗ, tổng độ dài <code>7</code> đoạn gỗ lấy ra không thể vượt quá tổng chiều dài <code>4</code> thanh ban đầu: <code>7 × L ≤ 20 + 15 + 11 + 26 = 72 ⇒ L ≤ ⌊72 / 7⌋ = 10</code> (trong lập trình tổng quát có thể lấy <code>hi = max(A) = 26</code>, chặt nhị phân chỉ tốn thêm <code>1</code> bước lặp!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Không gian tìm kiếm ban đầu được đóng khung trên đoạn nguyên <code>[lo = 1, hi = 10]</code>.</p>

            <p><b>Bước 3 (Chạy bảng vết Chặt nhị phân tìm cực đại <code>L<sub>max</sub></code>):</b> Khởi tạo <code>lo = 1, hi = 10, ans = 1</code>, lặp chừng nào <code>lo ≤ hi</code> với điểm chia đôi <code>mid = ⌊(lo + hi) / 2⌋</code>:</p>
            <ul>
              <li><b>Lần chặt 1 (<code>lo = 1, hi = 10 → mid = ⌊11/2⌋ = 5</code>):</b> tính <code>f(5) = ⌊20/5⌋ + ⌊15/5⌋ + ⌊11/5⌋ + ⌊26/5⌋ = 4 + 3 + 2 + 5 = 14 ≥ 7</code> (<b>ĐÚNG</b>) ⇒ ghi nhận kỷ lục <code>ans = 5</code>, bỏ toàn bộ nửa dưới và nâng biên trái lên <code>lo = 5 + 1 = 6</code>.</li>
              <li><b>Lần chặt 2 (<code>lo = 6, hi = 10 → mid = ⌊16/2⌋ = 8</code>):</b> tính <code>f(8) = ⌊20/8⌋ + ⌊15/8⌋ + ⌊11/8⌋ + ⌊26/8⌋ = 2 + 1 + 1 + 3 = 7 ≥ 7</code> (<b>ĐÚNG</b> — vừa khít <code>7</code> đoạn!) ⇒ ghi nhận kỷ lục mới <code>ans = 8</code>, nâng biên trái lên <code>lo = 8 + 1 = 9</code>.</li>
              <li><b>Lần chặt 3 (<code>lo = 9, hi = 10 → mid = ⌊19/2⌋ = 9</code>):</b> tính <code>f(9) = ⌊20/9⌋ + ⌊15/9⌋ + ⌊11/9⌋ + ⌊26/9⌋ = 2 + 1 + 1 + 2 = 6 &lt; 7</code> (<b>SAI</b> — thiếu <code>1</code> đoạn!) ⇒ bỏ toàn bộ đoạn từ <code>9</code> trở lên, hạ biên phải xuống <code>hi = 9 − 1 = 8</code>.</li>
              <li>Lúc này <code>lo = 9 &gt; hi = 8</code> ⇒ vòng lặp kết thúc, trả về <code>ans = 8</code>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Chặt nhị phân xác định chính xác điểm chuyển pha cuối cùng là <code>L<sub>max</sub> = 8 cm</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc tại hai bờ ranh giới <code>L = 8</code> và <code>L = 9</code> &amp; Kết luận):</b> Tại <code>L = 8 cm</code>: thanh <code>20 cm</code> cắt <code>2</code> đoạn (dư <code>4 cm</code>), thanh <code>15 cm</code> cắt <code>1</code> đoạn (dư <code>7 cm</code>), thanh <code>11 cm</code> cắt <code>1</code> đoạn (dư <code>3 cm</code>), thanh <code>26 cm</code> cắt <code>3</code> đoạn (dư <code>2 cm</code>) → tổng cộng <code>2 + 1 + 1 + 3 = 7</code> đoạn bằng nhau dài <code>8 cm</code> ✓. Ngay khi tăng lên <code>L = 9 cm</code>: thanh <code>26 cm</code> tụt từ <code>3</code> đoạn xuống còn <code>⌊26/9⌋ = 2</code> đoạn (vì <code>3 × 9 = 27 &gt; 26</code>), làm tổng số đoạn tụt xuống <code>2 + 1 + 1 + 2 = 6 &lt; 7</code> ✗. Vậy giá trị nguyên lớn nhất của <code>L</code> là <b>8 cm</b> (nhập <b>8</b>).</p>
          `
        },
        {
          tab: 'Cách 2: Phân tích Điểm gãy ngưỡng',
          title: 'Xếp hạng các ngưỡng nhảy thương nguyên ⌊A[i] / k⌋ từ trên xuống để tìm đoạn thứ 7 lớn nhất',
          bodyHtml: `
            <p><b>Bước 1 (Ý nghĩa hình học của ngưỡng gãy từng thanh gỗ):</b> Hỏi <i>"Độ dài lớn nhất <code>L</code> để tổng số đoạn <code>≥ 7</code>"</i> thực chất hoàn toàn tương đương với: nếu mỗi thanh gỗ <code>A[i]</code> đóng góp vào một danh sách chung các mốc độ dài <code>A[i]/1, A[i]/2, A[i]/3, ...</code> (mốc <code>A[i]/k</code> là độ dài tối đa để thanh <code>i</code> cắt được ít nhất <code>k</code> đoạn!), thì <code>L<sub>max</sub></code> chính là phần nguyên của <b>giá trị lớn thứ 7</b> trong toàn bộ danh sách các mốc đó!</p>
            <p><b>Bước 2 (Liệt kê các mốc thương nguyên <code>⌊A[i] / k⌋</code> lớn nhất của cả 4 thanh gỗ):</b> Ta liệt kê với <code>k = 1, 2, 3</code> cho bốn thanh <code>26, 20, 15, 11</code>:</p>
            <div class="math-block">Thanh 26: [26, 13, 8, 6...] &nbsp;|&nbsp; Thanh 20: [20, 10, 6...] &nbsp;|&nbsp; Thanh 15: [15, 7...] &nbsp;|&nbsp; Thanh 11: [11, 5...]</div>
            <p>Gộp tất cả các mốc trên và sắp xếp theo thứ tự <b>giảm dần</b> để nhặt ra đúng <code>7</code> mốc đầu tiên lớn nhất:</p>
            <ul>
              <li>Hạng 1: <code>26</code> (đoạn thứ 1 của thanh <code>26</code>); &nbsp; Hạng 2: <code>20</code> (đoạn 1 thanh <code>20</code>); &nbsp; Hạng 3: <code>15</code> (đoạn 1 thanh <code>15</code>).</li>
              <li>Hạng 4: <code>13</code> (đoạn thứ 2 của thanh <code>26</code>); &nbsp; Hạng 5: <code>11</code> (đoạn 1 thanh <code>11</code>); &nbsp; Hạng 6: <code>10</code> (đoạn 2 thanh <code>20</code>).</li>
              <li><b>Hạng 7: <code>⌊26 / 3⌋ = 8</code></b> (đoạn thứ 3 của thanh <code>26</code>!) — còn Hạng 8 kế tiếp chỉ là <code>⌊15 / 2⌋ = 7</code>!</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Giá trị đứng đúng vị trí thứ <code>7</code> từ cao xuống thấp là <b><code>8 cm</code></b> (trong lập trình khi <code>K</code> nhỏ có thể dùng Hàng đợi ưu tiên <i>Max-Heap</i> đẩy <code>K</code> bước, còn khi <code>K = 10<sup>9</sup></code> thì Chặt nhị phân ở Cách 1 thắng tuyệt đối với chỉ <code>30</code> bước!). Cả hai cách đều hội tụ về <b>8 cm</b>.</p>
          `
        },
        {
          tab: 'Cách 3: Cận trên Tổng & Lùi bậc',
          title: 'Phương pháp chặn cận trên toán học L ≤ ⌊∑A[i] / K⌋ dùng giải tay siêu nhanh trong phòng thi',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bất đẳng thức bảo toàn tổng chiều dài để ép chặt cận trên):</b> Gọi <code>c<sub>1</sub>, c<sub>2</sub>, c<sub>3</sub>, c<sub>4</sub></code> là số đoạn gỗ dài <code>L</code> cắt ra từ bốn thanh <code>20, 15, 11, 26</code>, với điều kiện <code>c<sub>1</sub> + c<sub>2</sub> + c<sub>3</sub> + c<sub>4</sub> ≥ 7</code>. Vì trên mỗi thanh luôn có <code>c<sub>i</sub> × L ≤ A[i]</code>, cộng cả bốn bất đẳng thức lại ta được:</p>
            <div class="math-block">7 × L ≤ (c<sub>1</sub> + c<sub>2</sub> + c<sub>3</sub> + c<sub>4</sub>) × L ≤ 20 + 15 + 11 + 26 = 72 &nbsp;⇒&nbsp; L ≤ ⌊${frac('72', '7')}⌋ = 10</div>
            <p><b>Bước 2 (Kiểm tra lùi từ cận trên lý tưởng <code>10</code> xuống thông qua tổng lượng gỗ vụn tối đa cho phép):</b> Muốn đạt <code>7</code> đoạn dài <code>L</code> từ tổng <code>72 cm</code> gỗ, tổng các mẩu gỗ thừa bị bỏ đi trên cả <code>4</code> thanh không được vượt quá <code>72 − 7L</code>:</p>
            <ul>
              <li>Thử <code>L = 10</code>: cho phép dư tối đa <code>72 − 70 = 2 cm</code>, nhưng riêng thanh <code>15 cm</code> đã dư <code>5 cm &gt; 2 cm</code> ⇒ <b>Loại ngay!</b></li>
              <li>Thử <code>L = 9</code>: cho phép dư tối đa <code>72 − 63 = 9 cm</code>, nhưng tổng dư thực tế của 4 thanh là <code>(20 − 18) + (15 − 9) + (11 − 9) + (26 − 18) = 2 + 6 + 2 + 8 = 18 cm &gt; 9 cm</code> ⇒ <b>Loại!</b></li>
              <li>Thử <code>L = 8</code>: cho phép dư tối đa <code>72 − 56 = 16 cm</code>, tổng dư thực tế của 4 thanh là <code>(20 − 16) + (15 − 8) + (11 − 8) + (26 − 24) = 4 + 7 + 3 + 2 = 16 cm ≤ 16 cm</code> ⇒ <b>Khớp vừa khít!</b></li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách phân tích phần gỗ vụn giải thích trọn vẹn bản chất vật lý vì sao <code>10</code> và <code>9</code> thất bại còn <b>8 cm</b> là cực đại tuyệt đối!</p>
          `
        }
      ],
      trapHtml: `<div class="trap-title">⚠ Hai bẫy lập trình chết người khi viết Binary Search tìm CỰC ĐẠI (Last True): Chia cho 0 &amp; Vòng lặp vô tận!</div><b>Bẫy 1 (Lỗi Runtime Error — Division by Zero):</b> Nhiều bạn khởi tạo biên dưới <code>lo = 0</code>! Khi vùng đáp số nhỏ khiến <code>mid = (0 + 1)/2 = 0</code>, phép tính <code>A[i] / mid</code> chia thẳng cho <code>0</code> làm sập chương trình ngay lập tức! Độ dài nguyên dương luôn phải bắt đầu từ <b><code>lo = 1</code></b>!<br/><b>Bẫy 2 (Vòng lặp vô tận Infinite Loop):</b> Nếu viết theo kiểu giữ <code>lo = mid</code> khi đúng mà vẫn lấy <code>mid = (lo + hi) / 2</code> làm tròn xuống, khi <code>lo = 8, hi = 9</code> thì <code>mid = 8</code> đúng mãi → <code>lo = 8</code> lặp vĩnh viễn! Cách an toàn nhất không bao giờ kẹt là lưu biến riêng <code>ans = mid</code> rồi dịch hẳn <code>lo = mid + 1</code> (và khi sai dịch <code>hi = mid − 1</code>) như ở Cách 1!`,
      mindsetHtml: `
        <p>• <b>Khẩu quyết nhận diện "Chặt nhị phân trên tập kết quả" trong mọi kỳ thi Olympic Tin học:</b> Cứ thấy đề bài yêu cầu tìm <b>"Giá trị NHỎ NHẤT của giá trị LỚN NHẤT (Min-Max)"</b> hoặc <b>"Giá trị LỚN NHẤT của giá trị NHỎ NHẤT (Max-Min)"</b> (hay tìm ngưỡng tối đa/tối thiểu thỏa điều kiện tích lũy), 90% đó là bài toán Chặt nhị phân kết quả!</p>
        <p>• <b>Sức mạnh tốc độ <code>O(N log M)</code>:</b> Ngay cả khi có <code>N = 100 000</code> thanh gỗ dài tới <code>M = 10<sup>9</sup> cm</code> (<code>10 000 km</code>!), vì <code>log<sub>2</sub>(10<sup>9</sup>) ≈ 30</code> nên thuật toán chỉ gọi hàm kiểm tra đúng <code>30</code> lần (~<code>3</code> triệu phép chia, chạy xong trong <code>0.01</code> giây)!</p>
      `,
      finalAnswerHtml: 'Đáp số chính thức: <b>8 cm</b>. Chặt nhị phân hàm đơn điệu <code>f(L) = ⌊20/L⌋ + ⌊15/L⌋ + ⌊11/L⌋ + ⌊26/L⌋ ≥ 7</code> trên đoạn <code>[1..10]</code>: tại <code>L = 8</code> cắt được <code>2 + 1 + 1 + 3 = 7</code> đoạn (đủ), còn tại <code>L = 9</code> chỉ được <code>6</code> đoạn (thiếu).',
      answerCalcHtml: 'Chặt nhị phân trên <code>[1..10]</code>: <code>f(8) = ⌊20/8⌋ + ⌊15/8⌋ + ⌊11/8⌋ + ⌊26/8⌋ = 2 + 1 + 1 + 3 = 7 ≥ 7</code>, còn <code>f(9) = 6 &lt; 7</code> ⇒ <code>L<sub>max</sub> =</code> <b>8 cm</b>.',
      answerVerifyHtml: 'Kiểm tra bảo toàn tổng chiều dài tại <code>L = 8</code>: 7 đoạn chiếm <code>56 cm</code> cộng 4 mẩu dư <code>4 + 7 + 3 + 2 = 16 cm</code> bằng đúng tổng <code>72 cm</code>.',

      exam2: {
        title: 'Đề 2 (USACO Silver & Chuyên Tin): Chia Băng Chuyền Thành Tối Đa 3 Chuyến Xe — Bài Toán Min-Max Kinh Điển',
        exam: 'USACO Silver & Chuyên Tin (Chia chuyến xe)',
        twistSummary: 'Tìm tải trọng nhỏ nhất W (First True) để chở hết dãy kiện hàng cố định thứ tự trong ≤ 3 chuyến: biên dưới lo phải là max(A) = 8 chứ không phải 1!',
        statementHtml: `
          <p>Trên băng chuyền nhà máy có <code>6</code> kiện hàng xếp theo <b>thứ tự cố định</b> từ đầu đến cuối với khối lượng lần lượt là:</p>
          <div class="math-block">A = [4, 7, 3, 5, 6, 8] &nbsp;&nbsp;(đơn vị: tấn)</div>
          <p>Cần bốc xếp toàn bộ các kiện hàng này lên xe tải theo đúng thứ tự trên băng chuyền (mỗi chuyến xe lấy một đoạn các kiện hàng liên tiếp) sao cho tổng số chuyến xe <b>không vượt quá <code>3</code> chuyến</b>.</p>
          <p><b>Câu hỏi:</b> Tìm <b>tải trọng nhỏ nhất <code>W</code></b> (tấn) của chiếc xe tải để thực hiện được yêu cầu trên.</p>
        `,
        answerPlaceholder: 'Nhập tải trọng nhỏ nhất W (tấn)...',
        acceptedAnswers: ['14', '14 tấn', '14 tan'],
        hints: [
          'Giả sử xe có tải trọng <code>W</code> cho trước, làm thế nào để dùng <b>ít chuyến xe nhất</b>? Rất tự nhiên (Tham lam — Greedy): cứ chất tiếp kiện hàng kế tiếp lên chuyến xe hiện tại chừng nào tổng khối lượng chưa vượt quá <code>W</code>; hễ kiện kế tiếp làm tràn tải <code>&gt; W</code> thì mới mở sang chuyến xe mới!',
          'Hãy xác định đúng khoảng chặt nhị phân <code>[lo .. hi]</code>: xe bắt buộc phải chở nổi kiện hàng nặng nhất <code>8</code> tấn một mình nên <code>lo ≥ max(A) = 8</code> (thậm chí tổng 6 kiện là <code>33</code> tấn chia 3 chuyến nên theo Dirichlet <code>W ≥ ⌈33/3⌉ = 11</code>!), và <code>hi = 33</code> (1 chuyến chở hết)!',
          'Chặt nhị phân tìm giá trị <b>NHỎ NHẤT</b> thỏa mãn <code>soChuyen(W) ≤ 3</code>: hãy kiểm tra tại <code>W = 13</code> tấn (mất mấy chuyến?) và tại <code>W = 14</code> tấn (mất mấy chuyến?)!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Dùng hàm kiểm tra tham lam <code>soChuyen(W) ≤ 3</code> (chất đầy nhất có thể cho mỗi chuyến từ trái sang phải) và chặt nhị phân tìm <code>W</code> nhỏ nhất trên <code>[11 .. 33]</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở bài toán này, thứ tự băng chuyền <code>[4, 7, 3, 5, 6, 8]</code> bị khóa cố định, nghĩa là chia tối đa <code>3</code> chuyến xe chính là đặt tối đa <code>2</code> vách ngăn chia dãy thành <code>3</code> đoạn liên tiếp sao cho <b>đoạn nặng nhất có tổng càng nhỏ càng tốt</b> (bài toán <i>Cực tiểu hóa cực đại — Min-Max</i>). Khác với Đề 1 có trạng thái <code>[Đúng, ..., Đúng, Sai, ...]</code>, ở Đề 2 tải trọng <code>W</code> càng lớn thì càng dễ chở đủ trong <code>3</code> chuyến, nên dãy trạng thái có dạng ngược lại <code>[Sai, Sai, ..., Sai, Đúng, Đúng, ...]</code> và ta tìm vị trí <b><code>Đúng</code> đầu tiên</b>!</li>
            <li><b>Câu hỏi mở đường:</b> Nhiều học sinh tính trung bình cộng <code>(4 + 7 + 3 + 5 + 6 + 8) ÷ 3 = 33 ÷ 3 = 11</code> tấn rồi điền luôn đáp số <code>11</code>! Nhưng vì các kiện hàng là khối nguyên không được cưa đôi, với <code>W = 11</code> thì chuyến 1 lấy <code>[4, 7] = 11</code>, chuyến 2 lấy <code>[3, 5] = 8</code> (không nhét thêm <code>6</code> được!), chuyến 3 lấy <code>[6]</code> và dư lại <code>[8]</code> sang chuyến thứ 4 — thất bại!</li>
            <li><b>Chìa khóa mở bài toán:</b> Chặt nhị phân kết hợp hàm chất hàng tham lam <code>O(N)</code> sẽ chốt ngay ngưỡng tải trọng nhỏ nhất <code>W<sub>min</sub></code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết kế hàm kiểm tra tham lam <code>ok(W)</code> và chứng minh tính tối ưu của cách chất hàng):</b> Với một tải trọng thử nghiệm <code>W ≥ max(A) = 8</code> cho trước, ta muốn kiểm tra xem có thể chia mảng <code>A = [4, 7, 3, 5, 6, 8]</code> thành tối đa <code>3</code> đoạn liên tiếp có tổng mỗi đoạn <code>≤ W</code> hay không. Chiến thuật tham lam từ trái sang phải là: luôn nhét tối đa số kiện hàng có thể vào chuyến xe thứ 1 (chừng nào tổng chưa vượt <code>W</code>), rồi lặp lại cho chuyến thứ 2, thứ 3... <i>Vì sao tham lam này luôn tối ưu?</i> Bởi vì chuyến xe trước lấy càng nhiều kiện hàng về phía phải thì phần hàng còn lại để dành cho các chuyến xe sau càng ít đi, không bao giờ làm tăng tổng số chuyến xe cần dùng!</p>
          <p>Khi tải trọng <code>W</code> tăng lên, mỗi chuyến xe chở được nhiều hơn hoặc bằng trước nên số chuyến cần dùng <code>soChuyen(W)</code> là hàm đơn điệu giảm; do đó điều kiện <code>ok(W): soChuyen(W) ≤ 3</code> có dạng đơn điệu <code>[Sai, ..., Sai, Đúng, ..., Đúng]</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Hàm tham lam <code>ok(W)</code> chạy trong <code>O(N)</code> và thỏa mãn tính đơn điệu để chặt nhị phân tìm giá trị <code>Đúng</code> đầu tiên.</p>

          <p><b>Bước 2 (Khóa chặt biên dưới <code>lo</code> và biên trên <code>hi</code> của miền tải trọng):</b></p>
          <ul>
            <li>Mỗi kiện hàng phải nằm trọn trên một xe nên <code>W ≥ max(4, 7, 3, 5, 6, 8) = 8</code>. Hơn nữa tổng khối lượng cả <code>6</code> kiện là <code>S = 4 + 7 + 3 + 5 + 6 + 8 = 33</code> tấn; chia vào tối đa <code>3</code> chuyến xe thì theo Nguyên lý Dirichlet có ít nhất một chuyến chở <code>≥ ⌈33 / 3⌉ = 11</code> tấn. Vậy trong lập trình chuẩn ta đặt <code>lo = max(A) = 8</code> (hoặc <code>lo = max(8, 11) = 11</code>).</li>
            <li>Biên trên <code>hi = S = 33</code> tấn (chở hết cả 6 kiện trong đúng <code>1 ≤ 3</code> chuyến, chắc chắn <code>ĐÚNG</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Ta thực hiện chặt nhị phân trên đoạn chuẩn <code>[lo = 8, hi = 33]</code>.</p>

          <p><b>Bước 3 (Mô phỏng chi tiết các bước Chặt nhị phân tìm <code>W<sub>min</sub></code>):</b> Lặp chừng nào <code>lo ≤ hi</code> (khi <code>ok(mid)</code> đúng thì lưu <code>ans = mid</code> và ép xuống nửa trái <code>hi = mid − 1</code>; khi sai thì đẩy lên nửa phải <code>lo = mid + 1</code>):</p>
          <div class="math-block">mid=20 (2 chuyến: Đúng) &nbsp;→&nbsp; mid=14: [4,7,3]=14 | [5,6]=11 | [8]=8 (3 chuyến: Đúng!) &nbsp;→&nbsp; mid=11, 12, 13 (4 chuyến: Sai!)</div>
          <ul>
            <li><b>Lần chặt 1 (<code>lo = 8, hi = 33 → mid = 20</code>):</b> Chuyến 1 lấy <code>[4, 7, 3, 5] = 19 ≤ 20</code>; Chuyến 2 lấy <code>[6, 8] = 14 ≤ 20</code> → mất <code>2 ≤ 3</code> chuyến (<b>ĐÚNG</b>) ⇒ lưu <code>ans = 20</code>, hạ <code>hi = 19</code>.</li>
            <li><b>Lần chặt 2 (<code>lo = 8, hi = 19 → mid = 13</code>):</b> Chuyến 1 lấy <code>[4, 7] = 11</code> (thêm <code>3</code> thành <code>14 &gt; 13</code> tràn!); Chuyến 2 lấy <code>[3, 5] = 8</code> (thêm <code>6</code> thành <code>14 &gt; 13</code> tràn!); Chuyến 3 lấy <code>[6] = 6</code> (thêm <code>8</code> thành <code>14 &gt; 13</code> tràn!); Chuyến 4 lấy <code>[8] = 8</code> → mất <b><code>4 &gt; 3</code> chuyến (SAI!)</b> ⇒ nâng <code>lo = 13 + 1 = 14</code>.</li>
            <li><b>Lần chặt 3 (<code>lo = 14, hi = 19 → mid = 16</code>):</b> Chuyến 1 <code>[4, 7, 3] = 14</code>; Chuyến 2 <code>[5, 6] = 11</code>; Chuyến 3 <code>[8] = 8</code> → mất <code>3 ≤ 3</code> chuyến (<b>ĐÚNG</b>) ⇒ lưu <code>ans = 16</code>, hạ <code>hi = 15</code>.</li>
            <li><b>Lần chặt 4 (<code>lo = 14, hi = 15 → mid = 14</code>):</b> Chuyến 1 lấy <code>[4, 7, 3] = 14 ≤ 14</code>; Chuyến 2 lấy <code>[5, 6] = 11 ≤ 14</code>; Chuyến 3 lấy <code>[8] = 8 ≤ 14</code> → mất đúng <b><code>3 ≤ 3</code> chuyến (ĐÚNG!)</b> ⇒ lưu <code>ans = 14</code>, hạ <code>hi = 13 &lt; lo</code> (dừng!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Điểm chuyển pha <code>Đúng</code> đầu tiên là <code>W<sub>min</sub> = 14</code> tấn.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với tải trọng <code>W = 14</code> tấn, ba chuyến xe liên tiếp là <code>[4, 7, 3]</code> (<code>14</code> tấn), <code>[5, 6]</code> (<code>11</code> tấn) và <code>[8]</code> (<code>8</code> tấn) chở sạch cả <code>6</code> kiện đúng thứ tự băng chuyền với tải cực đại <code>max(14, 11, 8) = 14 ≤ 14</code> ✓. Còn ở ngay mức dưới <code>W = 13</code> tấn, cả ba khe ghép <code>4+7+3 = 14</code>, <code>3+5+6 = 14</code> và <code>6+8 = 14</code> đều đồng loạt đứt gãy bắt buộc tốn <code>4</code> chuyến ✗. Vậy tải trọng nhỏ nhất là <b>14 tấn</b> (nhập <b>14</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh Tổ hợp &amp; Quy hoạch động phân vách — Giải thẳng bằng suy luận Toán học thuần túy không cần mò!):</b> Ta cần đặt <code>2</code> vách ngăn vào <code>5</code> khe giữa của dãy <code>[4, 7, 3, 5, 6, 8]</code> (có tất cả <code>C(5, 2) = 10</code> cách chia) để cực tiểu hóa tổng của đoạn lớn nhất. Hãy xét riêng chuyến xe cuối cùng (Chuyến thứ 3 chứa kiện cuối <code>8</code> tấn):</p>
          <ul>
            <li><b>Trường hợp A (Chuyến 3 chở từ <code>2</code> kiện trở lên):</b> Vì thứ tự cố định, Chuyến 3 phải chứa ít nhất hai kiện cuối <code>6</code> và <code>8</code>, nên tải trọng của riêng Chuyến 3 đã là <code>W ≥ 6 + 8 = 14</code> tấn! (Cụ thể cách chia <code>[4, 7] | [3, 5] | [6, 8]</code> có ba tổng <code>11, 8, 14</code> đạt <code>W = 14</code>).</li>
            <li><b>Trường hợp B (Chuyến 3 chỉ chở một mình kiện cuối <code>[8]</code>):</b> Khi đó <code>5</code> kiện đầu tiên <code>[4, 7, 3, 5, 6]</code> (có tổng bằng <code>4 + 7 + 3 + 5 + 6 = 25</code> tấn) bắt buộc phải chia hết vào đúng <code>2</code> chuyến đầu!</li>
          </ul>
          <p><b>Bước 2 (Tìm điểm cắt cân bằng nhất cho <code>5</code> kiện đầu có tổng <code>25</code>):</b> Các tổng tiền tố cộng dồn của <code>[4, 7, 3, 5, 6]</code> là <code>4, 11, 14, 19</code>. Muốn chia tổng <code>25</code> thành hai phần có số lớn hơn nhỏ nhất (gần <code>25 ÷ 2 = 12.5</code> nhất), hai nhát cắt sát tâm <code>12.5</code> nhất là:</p>
          <div class="math-block">Cắt sau 7: [4, 7]=11 &amp; [3, 5, 6]=14 ⇒ max=14 &nbsp;|&nbsp; Cắt sau 3: [4, 7, 3]=14 &amp; [5, 6]=11 ⇒ max=14</div>
          <p>Hai nhát cắt lệch ra biên cho <code>max(4, 21) = 21</code> và <code>max(19, 6) = 19</code> đều lớn hơn <code>14</code>.</p>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong cả Trường hợp A lẫn Trường hợp B, mọi phương án phân chia hợp lệ đều đòi hỏi tải trọng ít nhất <code>14</code> tấn, và có tới <code>3</code> phương án đạt đúng <code>14</code> tấn! Khẳng định <code>W<sub>min</sub> =</code> <b>14 tấn</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy lập trình số 1 của bài Chia chuyến xe: Đặt biên dưới lo = 1 thay vì lo = max(A)!</div>Nếu bạn đặt <code>lo = 1</code> mà trong hàm kiểm tra <code>ok(mid)</code> viết bất cẩn: gặp kiện hàng <code>A[i] = 8 &gt; mid = 5</code> bạn chỉ tăng biến <code>soChuyen++</code> rồi gán <code>cur = A[i] = 8</code> mà <b>quên trả về <code>false</code> ngay khi một kiện lẻ <code>A[i] &gt; mid</code></b>, hàm <code>ok(5)</code> sẽ báo khống là chở được và trả về đáp số sai hoàn toàn! Hãy luôn tạo thói quen vàng: khởi tạo <code>lo = max(A)</code> ngay từ đầu!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>14 tấn</b>. Chặt nhị phân tải trọng <code>W</code> trên đoạn <code>[8 .. 33]</code> với hàm kiểm tra tham lam <code>soChuyen(W) ≤ 3</code> trên dãy <code>[4, 7, 3, 5, 6, 8]</code>: tại <code>W = 14</code> xếp gọn thành 3 chuyến <code>[4, 7, 3]</code>, <code>[5, 6]</code>, <code>[8]</code>, còn tại <code>W = 13</code> buộc phải mất 4 chuyến.',
        answerCalcHtml: 'Chặt nhị phân với hàm chất hàng tham lam: <code>W = 13</code> tốn <code>4</code> chuyến (<code>[4,7], [3,5], [6], [8]</code> — loại); <code>W = 14</code> tốn đúng <code>3</code> chuyến ⇒ <code>W<sub>min</sub> =</code> <b>14 tấn</b>.',
        answerVerifyHtml: 'Kiểm chứng tổ hợp: nếu chuyến 3 lấy <code>≥ 2</code> kiện thì <code>W ≥ 6 + 8 = 14</code>; nếu chuyến 3 chỉ lấy <code>[8]</code> thì chia đôi <code>[4, 7, 3, 5, 6]</code> (tổng <code>25</code>) gần <code>12.5</code> nhất vẫn cho <code>max(11, 14) = 14</code>.'
      },

      exam3: {
        title: 'Đề 3 (USACO & Chuyên Tin): Đặt 3 Trạm Phát Sóng Xa Nhau Nhất (Aggressive Cows — Bài Toán Max-Min)',
        exam: 'USACO & Chuyên Tin (Đặt trạm phát sóng)',
        twistSummary: 'Mô hình Max-Min huyền thoại "Aggressive Cows": cực đại hóa khoảng cách ngắn nhất D giữa hai trạm bất kỳ bằng Chặt nhị phân kết hợp đặt trạm đầu tiên cố định tại cột mốc cực trái X[1]!',
        statementHtml: `
          <p>Dọc theo một tuyến đường cao tốc thẳng có <code>5</code> cột mốc được lắp sẵn nguồn điện tại các tọa độ tăng dần:</p>
          <div class="math-block">X = [1, 3, 6, 10, 15]</div>
          <p>Kỹ sư viễn thông cần chọn ra đúng <code>3</code> cột mốc trong <code>5</code> cột mốc này để lắp <code>3</code> trạm phát sóng sao cho <b>khoảng cách ngắn nhất <code>D</code> giữa hai trạm bất kỳ là càng lớn càng tốt</b> (nhằm giảm nhiễu sóng giao thoa).</p>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất của khoảng cách tối thiểu <code>D</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị lớn nhất của D...',
        acceptedAnswers: ['5'],
        hints: [
          'Đảo bài toán tối ưu thành câu hỏi kiểm tra <code>ok(D)</code>: <i>"Liệu có thể đặt đủ <code>3</code> trạm sao cho hai trạm liên tiếp bất kỳ đều cách nhau <b>ít nhất <code>D</code> đơn vị</b> không?"</i>',
          'Để đặt được nhiều trạm nhất với khoảng cách tối thiểu <code>D</code>, chiến thuật Tham lam chuẩn xác là: <b>luôn đặt Trạm 1 ngay tại cột mốc đầu tiên bên trái <code>X[1] = 1</code></b> (để chừa tối đa không gian bên phải!), sau đó cứ đi sang phải gặp cột mốc đầu tiên thỏa mãn <code>X[i] − viTriTruoc ≥ D</code> thì đặt ngay Trạm kế tiếp!',
          'Khoảng cách tổng từ đầu đến cuối đường là <code>15 − 1 = 14</code> chia làm <code>2</code> khoảng giữa 3 trạm nên chắc chắn <code>D ≤ ⌊14 / 2⌋ = 7</code>. Hãy chặt nhị phân trên <code>[1 .. 7]</code> (thử <code>D = 4</code>, <code>D = 6</code>, <code>D = 5</code>)!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Chặt nhị phân khoảng cách <code>D</code> trên <code>[1 .. 7]</code>; với mỗi <code>D</code>, đặt Trạm 1 tại <code>X[1] = 1</code> rồi tham lam chọn cột mốc sớm nhất có tọa độ <code>≥ trạmTrước + D</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Nếu ta đặt <code>3</code> trạm tại ba tọa độ <code>x<sub>a</sub> &lt; x<sub>b</sub> &lt; x<sub>c</sub></code>, khoảng cách ngắn nhất giữa hai trạm bất kỳ chính là số nhỏ hơn trong hai khoảng kề nhau: <code>D = min(x<sub>b</sub> − x<sub>a</sub>, x<sub>c</sub> − x<sub>b</sub>)</code> (vì khoảng cách đầu – cuối <code>x<sub>c</sub> − x<sub>a</sub></code> hiển nhiên lớn hơn cả hai khoảng con!). Yêu cầu <i>"khoảng cách ngắn nhất <code>D</code> là lớn nhất"</i> gọi là bài toán <b>Max-Min</b> (cực đại hóa cực tiểu): giống như ba chú bò hung dữ (<i>Aggressive Cows</i> trên USACO) cần được buộc vào 3 cọc xa nhau hết mức để hai chú bò gần nhau nhất cũng không húc tới nhau!</li>
            <li><b>Câu hỏi mở đường:</b> Học sinh hay lấy tổng chiều dài đường <code>15 − 1 = 14</code> chia đôi ra <code>7</code> rồi đoán <code>D = 7</code> (hoặc <code>6</code>)! Nhưng trạm phát sóng chỉ được gắn trên <b>các cột mốc có sẵn <code>[1, 3, 6, 10, 15]</code></b> chứ không được cắm xuống đất trống tại tọa độ <code>8</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Cố định khoảng cách yêu cầu <code>D</code>, đặt trạm đầu ở <code>1</code> rồi nhảy tham lam tìm cọc <code>≥ cọcTrước + D</code>: nếu cắm đủ <code>3</code> trạm thì <code>D</code> hợp lệ!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết kế hàm kiểm tra tham lam <code>ok(D)</code> và chứng minh bằng Lập luận trao đổi — Exchange Argument):</b> Với một ngưỡng khoảng cách nguyên dương <code>D</code> cho trước, ta cần kiểm tra xem có chọn được <code>3</code> cột mốc trong <code>X = [1, 3, 6, 10, 15]</code> sao cho hai cột được chọn liên tiếp cách nhau <code>≥ D</code> hay không. Thuật toán tham lam như sau:</p>
          <ul>
            <li><b>Quyết định 1:</b> Đặt Trạm 1 ngay tại cột mốc cực trái <code>X[1] = 1</code>. <i>Chứng minh không mất nghiệm:</i> Nếu có một cách đặt hợp lệ nào đó bắt đầu ở cột <code>X[i] &gt; 1</code>, ta chỉ việc dời Trạm 1 sang trái về <code>X[1] = 1</code> thì khoảng cách từ Trạm 1 tới Trạm 2 càng <b>tăng thêm</b> (vẫn <code>≥ D</code>!), hoàn toàn không ảnh hưởng tới Trạm 3!</li>
            <li><b>Quyết định 2:</b> Từ trạm vừa đặt ở tọa độ <code>last</code>, duyệt sang phải chọn <b>cột mốc đầu tiên</b> <code>X[j]</code> thỏa mãn <code>X[j] − last ≥ D</code> để đặt trạm tiếp theo (chọn càng sớm về bên trái thì đoạn đường còn lại bên phải càng rộng cho các trạm sau!).</li>
            <li>Khi <code>D</code> càng lớn thì càng khó đặt đủ <code>3</code> trạm, nên hàm <code>ok(D)</code> (đặt được <code>≥ 3</code> trạm) có dạng đơn điệu chuẩn <code>[Đúng, ..., Đúng, Sai, ..., Sai]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hàm tham lam <code>ok(D)</code> chạy trong <code>O(N)</code> và đơn điệu giảm, sẵn sàng cho chặt nhị phân tìm <code>D<sub>max</sub></code>.</p>

          <p><b>Bước 2 (Xác định biên chặt nhị phân <code>[lo .. hi]</code>):</b></p>
          <ul>
            <li><b>Biên dưới <code>lo = 1</code>:</b> các cột mốc đều có tọa độ nguyên phân biệt nên khoảng cách tối thiểu ít nhất là <code>1</code> (tại <code>D = 1</code> chọn <code>1, 3, 6</code> luôn <code>ĐÚNG</code>).</li>
            <li><b>Biên trên <code>hi = 7</code>:</b> với <code>3</code> trạm <code>x<sub>a</sub> &lt; x<sub>b</sub> &lt; x<sub>c</sub></code> nằm trong đoạn <code>[1 .. 15]</code>, tổng hai khoảng cách liên tiếp là <code>(x<sub>b</sub> − x<sub>a</sub>) + (x<sub>c</sub> − x<sub>b</sub>) = x<sub>c</sub> − x<sub>a</sub> ≤ 15 − 1 = 14</code>. Do <code>2D ≤ 14</code> nên chắc chắn <code>D ≤ 14 ÷ 2 = 7</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Đoạn tìm kiếm nhị phân được thu gọn về <code>[lo = 1, hi = 7]</code>.</p>

          <p><b>Bước 3 (Chạy bảng vết Chặt nhị phân từng bước tìm <code>D<sub>max</sub></code>):</b> Khởi tạo <code>lo = 1, hi = 7, ans = 1</code>:</p>
          <div class="math-block">mid=4: đặt {1 → 6 → 10} (3 trạm: Đúng) &nbsp;|&nbsp; mid=6: đặt {1 → 10} (hết cọc ≥ 16, 2 trạm: Sai) &nbsp;|&nbsp; mid=5: đặt {1 → 6 → 15} (3 trạm: Đúng!)</div>
          <ul>
            <li><b>Lần chặt 1 (<code>lo = 1, hi = 7 → mid = 4</code>):</b> Trạm 1 tại <code>1</code>; cần tiếp theo <code>≥ 1 + 4 = 5</code> → bỏ qua <code>3</code>, gặp <code>6</code> đặt Trạm 2 tại <code>6</code>; cần tiếp theo <code>≥ 6 + 4 = 10</code> → gặp ngay <code>10</code> đặt Trạm 3 tại <code>10</code>. Đủ <code>3</code> trạm (<b>ĐÚNG</b>) ⇒ lưu <code>ans = 4</code>, nâng <code>lo = 5</code>.</li>
            <li><b>Lần chặt 2 (<code>lo = 5, hi = 7 → mid = 6</code>):</b> Trạm 1 tại <code>1</code>; cần tiếp theo <code>≥ 1 + 6 = 7</code> → bỏ qua cả <code>3</code> và <code>6</code>, gặp <code>10</code> đặt Trạm 2 tại <code>10</code>; cần tiếp theo <code>≥ 10 + 6 = 16</code> → cột cuối cùng chỉ là <code>15 &lt; 16</code> nên không đặt được Trạm 3! Chỉ được <code>2 &lt; 3</code> trạm (<b>SAI</b>) ⇒ hạ <code>hi = 6 − 1 = 5</code>.</li>
            <li><b>Lần chặt 3 (<code>lo = 5, hi = 5 → mid = 5</code>):</b> Trạm 1 tại <code>1</code>; cần tiếp theo <code>≥ 1 + 5 = 6</code> → gặp <code>6</code> đặt Trạm 2 tại <code>6</code>; cần tiếp theo <code>≥ 6 + 5 = 11</code> → bỏ qua <code>10</code>, gặp <code>15</code> đặt Trạm 3 tại <code>15</code>. Đủ <code>3</code> trạm <code>{1, 6, 15}</code> (<b>ĐÚNG!</b>) ⇒ lưu <code>ans = 5</code>, nâng <code>lo = 6 &gt; hi = 5</code> (dừng!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Khoảng cách ngắn nhất đạt giá trị lớn nhất là <code>D<sub>max</sub> = 5</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bộ <code>3</code> trạm <code>{1, 6, 15}</code> đều thuộc mảng cột mốc <code>X = [1, 3, 6, 10, 15]</code>: ba khoảng cách đôi một là <code>6 − 1 = 5</code>, <code>15 − 6 = 9</code> và <code>15 − 1 = 14</code>, có khoảng cách ngắn nhất <code>min(5, 9, 14) = 5</code> ✓ (ngoài ra bộ <code>{1, 10, 15}</code> cũng cho <code>min(9, 5, 14) = 5</code>!). Và như đã chứng minh ở Lần chặt 2, với <code>D = 6</code> không tồn tại bất kỳ bộ 3 cột mốc nào thỏa mãn. Vậy giá trị lớn nhất của <code>D</code> bằng <b>5</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh hai trạm ngoài cùng luôn có thể kéo ra hai đầu mút <code>X[1] = 1</code> và <code>X[5] = 15</code>):</b> Giả sử ba trạm được chọn có tọa độ <code>x<sub>a</sub> &lt; x<sub>b</sub> &lt; x<sub>c</sub></code> với <code>D = min(x<sub>b</sub> − x<sub>a</sub>, x<sub>c</sub> − x<sub>b</sub>)</code>. Nếu <code>x<sub>a</sub> &gt; 1</code>, ta thay <code>x<sub>a</sub></code> bởi đầu mút trái <code>1</code> thì hiệu <code>x<sub>b</sub> − x<sub>a</sub></code> chỉ tăng lên; nếu <code>x<sub>c</sub> &lt; 15</code>, ta thay <code>x<sub>c</sub></code> bởi đầu mút phải <code>15</code> thì hiệu <code>x<sub>c</sub> − x<sub>b</sub></code> cũng chỉ tăng lên! Do đó cực đại của <code>D</code> chắc chắn đạt được khi hai trạm biên đặt tại <code>1</code> và <code>15</code>!</p>
          <p><b>Bước 2 (Duyệt toàn bộ <code>3</code> lựa chọn cho trạm ở giữa <code>x<sub>b</sub> ∈ {3, 6, 10}</code>):</b> Với hai đầu đã khóa tại <code>1</code> và <code>15</code>, chỉ còn đúng <code>3</code> cột mốc ở giữa làm ứng viên cho trạm thứ hai <code>x<sub>b</sub></code>:</p>
          <div class="math-block">x<sub>b</sub> = 3 ⇒ min(3−1, 15−3) = 2 &nbsp;|&nbsp; x<sub>b</sub> = 6 ⇒ min(6−1, 15−6) = 5 ★ &nbsp;|&nbsp; x<sub>b</sub> = 10 ⇒ min(10−1, 15−10) = 5 ★</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Giá trị lớn nhất trong cả ba lựa chọn của trạm giữa là <code>max(2, 5, 5) = 5</code>! (Lưu ý: cách chọn hai biên rồi tìm điểm giữa gần trung điểm <code>(1 + 15)/2 = 8</code> nhất rất nhanh khi chỉ có <code>K = 3</code> trạm, còn khi đề Chuyên Tin cho <code>K = 50 000</code> trạm trên <code>N = 100 000</code> cột mốc thì thuật toán Chặt nhị phân ở Cách 1 là vũ khí duy nhất giải được trong <code>O(N log M)</code>!). Đáp số kiểm chứng chéo bằng <b>5</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy lập trình kinh điển của bài Đặt trạm phát sóng (Aggressive Cows)!</div><b>Bẫy 1 (Quên sắp xếp mảng tọa độ X trước khi chạy):</b> Ở đề này mảng <code>X = [1, 3, 6, 10, 15]</code> đã cho tăng dần sẵn, nhưng trong đề thi USACO / Chuyên Tin thực tế, các tọa độ cột mốc thường cho <b>thứ tự ngẫu nhiên</b> — nếu quên gọi <code>sort(X)</code> đầu chương trình thì cả hàm tham lam lẫn chặt nhị phân đều sai sạch!<br/><b>Bẫy 2 (Nhầm biên trên hi = N thay vì hi = X[N] − X[1]):</b> Chặt nhị phân ở đây là chặt trên <b>khoảng cách tọa độ</b> (có thể lên tới <code>10⁹</code> mét) chứ không phải chặt trên chỉ số mảng <code>1..N</code>!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>5</b>. Chặt nhị phân khoảng cách tối thiểu <code>D</code> trên đoạn <code>[1 .. 7]</code> với hàm kiểm tra tham lam đặt Trạm 1 tại <code>X[1] = 1</code> trên <code>[1, 3, 6, 10, 15]</code>: tại <code>D = 5</code> đặt được đủ 3 trạm <code>{1, 6, 15}</code>, còn tại <code>D = 6</code> chỉ đặt được tối đa 2 trạm <code>{1, 10}</code>.',
        answerCalcHtml: 'Chặt nhị phân <code>D ∈ [1..7]</code>: với <code>D = 5</code> chọn được <code>{1, 6, 15}</code> (khoảng cách <code>5, 9 ≥ 5</code>); với <code>D = 6</code> chỉ chọn được <code>{1, 10}</code> (thiếu trạm) ⇒ <code>D<sub>max</sub> =</code> <b>5</b>.',
        answerVerifyHtml: 'Khóa hai trạm đầu cuối tại <code>1</code> và <code>15</code>, thử cả 3 cột giữa <code>x<sub>b</sub> ∈ {3, 6, 10}</code> cho <code>min</code> lần lượt là <code>2, 5, 5</code>, cực đại đúng bằng <code>5</code>.'
      },

      exam4: {
        title: 'Đề 4 (CSES & Olympic Tin Học): Ba Máy In 3D Chạy Song Song & Bẫy Làm Tròn Xuống ⌊T / tᵢ⌋ (21 Phút vs 20 Phút!)',
        exam: 'CSES & Olympic Tin học (Máy in song song)',
        twistSummary: 'Khác hẳn bài toán "3 vòi nước chảy chung vào 1 bể" (nơi các phần lẻ cộng dồn được với nhau ra 20 phút!), các chi tiết nhựa dở dang trên 2 máy in 3D khác nhau KHÔNG ghép thành 1 chi tiết hoàn chỉnh, đẩy đáp số lên 21 phút!',
        statementHtml: `
          <p>Trong phòng thí nghiệm Robot có <code>3</code> máy in 3D hoạt động độc lập và song song với nhau: Máy 1 mất đúng <code>2</code> phút để in xong <code>1</code> chi tiết; Máy 2 mất <code>3</code> phút để in xong <code>1</code> chi tiết; và Máy 3 mất <code>6</code> phút để in xong <code>1</code> chi tiết.</p>
          <p><b>Câu hỏi:</b> Nếu cả ba máy bắt đầu chạy cùng một lúc từ phút thứ <code>0</code>, cần <b>ít nhất bao nhiêu phút</b> để cả ba máy tạo ra đủ <b><code>20</code> chi tiết hoàn chỉnh</b>?</p>
        `,
        answerPlaceholder: 'Nhập số phút ít nhất cần dùng...',
        acceptedAnswers: ['21', '21 phút', '21 phut'],
        hints: [
          'CẨN THẬN BẪY LỚN NHẤT: Nếu tính kiểu "vòi nước chảy chung" <code>1/2 + 1/3 + 1/6 = 1</code> chi tiết/phút rồi suy ra <code>20</code> phút là SẬP BẪY NGAY! Hãy kiểm tra trực tiếp tại <code>T = 20</code> phút xem mỗi máy in xong được bao nhiêu chi tiết <b>NGUYÊN VẸN</b>!',
          'Sau <code>T</code> phút chạy liên tục, số chi tiết hoàn chỉnh của từng máy phải lấy phần nguyên dưới: <code>f(T) = ⌊T / 2⌋ + ⌊T / 3⌋ + ⌊T / 6⌋</code>! Tại <code>T = 20</code>: <code>⌊20/2⌋ + ⌊20/3⌋ + ⌊20/6⌋ = 10 + 6 + 3 = 19 &lt; 20</code> (thiếu mất 1 chi tiết vì 2/3 chi tiết dở trên Máy 2 không thể dán với 1/3 chi tiết dở trên Máy 3!).',
          'Hàm sản lượng <code>f(T)</code> đơn điệu tăng theo thời gian <code>T</code>! Hãy chặt nhị phân tìm thời điểm nhỏ nhất <code>T</code> thỏa mãn <code>⌊T / 2⌋ + ⌊T / 3⌋ + ⌊T / 6⌋ ≥ 20</code> (kiểm tra ngay <code>T = 21</code> phút)!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đừng cộng phân số năng suất như vòi nước! Tổng số chi tiết hoàn chỉnh sau <code>T</code> phút là hàm bậc thang <code>f(T) = ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋ ≥ 20</code> — hãy kiểm tra tại <code>T = 20</code> và <code>T = 21</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở toán lớp 8 giải bài toán lập phương trình năng suất (như ba vòi nước cùng chảy vào chung một bể), nước từ ba vòi hòa lẫn liên tục vào nhau nên sau <code>T</code> phút lượng nước là <code>T/2 + T/3 + T/6 = T</code> bể. Nhưng trong sản xuất rời rạc và bài toán <i>Factory Machines</i> nổi tiếng của bộ đề CSES (Phần Lan), mỗi máy in 3D đang đúc riêng một bánh răng nhựa trên bàn nhiệt của nó: tại phút thứ <code>20</code>, Máy 2 in được <code>6</code> chiếc và đang đúc dở chiếc thứ 7 (mới xong <code>2/3</code>), còn Máy 3 in được <code>3</code> chiếc và đang đúc dở chiếc thứ 4 (mới xong <code>1/3</code>) — hai cục nhựa dở dang trên hai máy khác nhau <b>không thể cộng <code>2/3 + 1/3 = 1</code> thành sản phẩm xuất xưởng</b>! Vì vậy sản lượng thật luôn là tổng các phần nguyên <code>f(T) = ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Khi có <code>N = 200 000</code> máy in cần tạo <code>10<sup>9</sup></code> sản phẩm trong đề Olympic Tin học, không thể dùng chu kỳ BCNN vì BCNN của <code>200 000</code> số lớn tới hàng nghìn chữ số!</li>
            <li><b>Chìa khóa mở bài toán:</b> Vì <code>T</code> càng tăng thì <code>f(T)</code> chỉ có tăng hoặc giữ nguyên, ta áp dụng Chặt nhị phân trên trục thời gian <code>T</code> tìm điểm đầu tiên đạt <code>f(T) ≥ 20</code>!</li>
          </ul>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xây dựng hàm tổng sản lượng rời rạc <code>f(T)</code> và xác lập tính đơn điệu tăng):</b> Gọi <code>T</code> (phút, <code>T ≥ 0</code>) là tổng thời gian cả ba máy in 3D cùng hoạt động song song tính từ lúc khởi động. Vì mỗi máy chỉ bàn giao sản phẩm khi đã hoàn tất trọn vẹn chu kỳ in của riêng nó (<code>2</code> phút, <code>3</code> phút, <code>6</code> phút), số chi tiết hoàn chỉnh mà ba máy tạo ra tại thời điểm <code>T</code> lần lượt là <code>⌊T / 2⌋</code>, <code>⌊T / 3⌋</code> và <code>⌊T / 6⌋</code>. Tổng số chi tiết hoàn chỉnh thu được sau <code>T</code> phút là:</p>
          <div class="math-block">f(T) = ⌊${frac('T', '2')}⌋ + ⌊${frac('T', '3')}⌋ + ⌊${frac('T', '6')}⌋</div>
          <p>Khi thời gian tăng <code>T<sub>1</sub> &lt; T<sub>2</sub></code> thì mỗi thương nguyên đều không giảm (<code>⌊T<sub>1</sub> / t<sub>i</sub>⌋ ≤ ⌊T<sub>2</sub> / t<sub>i</sub>⌋</code>), nên <code>f(T)</code> là hàm đơn điệu tăng trên trục thời gian. Do đó điều kiện hoàn thành đơn hàng <code>ok(T): f(T) ≥ 20</code> có cấu trúc đơn điệu chuẩn <code>[Sai, Sai, ..., Sai, Đúng, Đúng, ...]</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Bài toán quy về chặt nhị phân tìm giá trị thời gian <code>T</code> nhỏ nhất (<i>First True</i>) sao cho <code>⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋ ≥ 20</code>.</p>

          <p><b>Bước 2 (Thiết lập khoảng tìm kiếm <code>[lo .. hi]</code> bằng bất đẳng thức kẹp của hàm phần nguyên):</b></p>
          <ul>
            <li><b>Biên dưới toán học chặt (hoặc <code>lo = 1</code> trong code):</b> Vì <code>⌊x⌋ ≤ x</code> với mọi <code>x</code>, ta luôn có <code>f(T) ≤ T/2 + T/3 + T/6 = (3T + 2T + T)/6 = T</code>. Để <code>f(T) ≥ 20</code> thì bắt buộc <code>T ≥ f(T) ≥ 20</code> (trong code tổng quát thường đặt <code>lo = 1</code> cho đơn giản).</li>
            <li><b>Biên trên an toàn trong lập trình <code>hi</code>:</b> Dù hai máy chậm hỏng hết, chỉ cần một mình máy nhanh nhất (Máy 1: <code>2</code> phút/chi tiết) chạy độc lập cũng in đủ <code>20</code> chi tiết trong <code>hi = 2 × 20 = 40</code> phút! Vậy đặt đoạn chặt chuẩn <code>[lo = 1, hi = 40]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Không gian chặt nhị phân chuẩn của thuật toán là <code>[lo = 1, hi = 40]</code>.</p>

          <p><b>Bước 3 (Mô phỏng bảng vết Chặt nhị phân tìm thời điểm sớm nhất <code>T<sub>min</sub></code>):</b> Khởi tạo <code>lo = 1, hi = 40, ans = 40</code>:</p>
          <ul>
            <li><b>Lần chặt 1 (<code>lo = 1, hi = 40 → mid = 20</code>):</b> tính <code>f(20) = ⌊20/2⌋ + ⌊20/3⌋ + ⌊20/6⌋ = 10 + 6 + 3 = 19 &lt; 20</code> (<b>SAI!</b> Mới được <code>19</code> chi tiết, thiếu đúng <code>1</code> chi tiết!) ⇒ nâng biên trái lên <code>lo = 20 + 1 = 21</code>.</li>
            <li><b>Lần chặt 2 (<code>lo = 21, hi = 40 → mid = 30</code>):</b> tính <code>f(30) = ⌊30/2⌋ + ⌊30/3⌋ + ⌊30/6⌋ = 15 + 10 + 5 = 30 ≥ 20</code> (<b>ĐÚNG</b>) ⇒ lưu <code>ans = 30</code>, hạ <code>hi = 29</code>.</li>
            <li><b>Lần chặt 3 (<code>lo = 21, hi = 29 → mid = 25</code>):</b> tính <code>f(25) = 12 + 8 + 4 = 24 ≥ 20</code> (<b>ĐÚNG</b>) ⇒ lưu <code>ans = 25</code>, hạ <code>hi = 24</code>.</li>
            <li><b>Lần chặt 4 (<code>lo = 21, hi = 24 → mid = 22</code>):</b> tính <code>f(22) = 11 + 7 + 3 = 21 ≥ 20</code> (<b>ĐÚNG</b>) ⇒ lưu <code>ans = 22</code>, hạ <code>hi = 21</code>.</li>
            <li><b>Lần chặt 5 (<code>lo = 21, hi = 21 → mid = 21</code>):</b> tính <code>f(21) = ⌊21/2⌋ + ⌊21/3⌋ + ⌊21/6⌋ = 10 + 7 + 3 = 20 ≥ 20</code> (<b>ĐÚNG — vừa chạm mốc 20!</b>) ⇒ lưu <code>ans = 21</code>, hạ <code>hi = 20 &lt; lo</code> (dừng!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Thời gian ngắn nhất để ba máy in đủ <code>20</code> chi tiết hoàn chỉnh là <code>T<sub>min</sub> = 21</code> phút.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc theo dòng thời gian vật lý từng phút &amp; Kết luận):</b> Hãy quan sát khoảnh khắc chuyển giao từ phút <code>20</code> sang phút <code>21</code> tại phòng máy: đúng phút thứ <code>20</code>, Máy 1 vừa nhả chi tiết thứ <code>10</code> (tổng cộng <code>10 + 6 + 3 = 19</code> chi tiết, chưa đủ!). Lúc đó Máy 2 đã bắt đầu in chi tiết thứ <code>7</code> của nó từ phút thứ <code>18</code> và cần <code>3</code> phút để hoàn tất, nên đúng tại giây cuối cùng của <b>phút thứ <code>21</code></b> (<code>18 + 3 = 21</code>), Máy 2 vừa khít bàn giao chi tiết thứ <code>7</code>, nâng tổng sản lượng lên <code>10 + 7 + 3 = 20</code> chi tiết hoàn chỉnh ✓! Vậy cần ít nhất <b>21 phút</b> (nhập <b>21</b>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Chu kỳ Bội chung nhỏ nhất <code>BCNN(2, 3, 6) = 6</code> phút — Giải tay siêu tốc trong 10 giây!):</b> Khi số lượng máy ít và thời gian in nhỏ, ta nhận thấy chu kỳ đồng bộ của cả ba máy là <code>T<sub>chu kỳ</sub> = BCNN(2, 3, 6) = 6</code> phút. Cứ sau mỗi chu kỳ tròn <code>6</code> phút, cả ba máy lại hoàn thành sản phẩm cùng một lúc mà không còn phần nào in dở dang, tạo ra tổng cộng: <code>6/2 + 6/3 + 6/6 = 3 + 2 + 1 = 6</code> chi tiết!</p>
          <p><b>Bước 2 (Tách số chi tiết cần in <code>20</code> theo bội của chu kỳ <code>6</code> chi tiết):</b> Chia có dư <code>20</code> chi tiết cho <code>6</code> chi tiết mỗi chu kỳ: <code>20 = 3 × 6 + 2</code>. Nghĩa là sau <code>3</code> chu kỳ nguyên vẹn (tốn <code>3 × 6 = 18</code> phút), cả ba máy đã tạo ra đúng <code>3 × 6 = 18</code> chi tiết và cùng bắt đầu chu kỳ mới từ trạng thái <code>0%</code> tại mốc phút thứ <code>18</code>! Ta chỉ cần đếm thêm <code>r</code> phút lẻ sau phút <code>18</code> để thu thêm đủ <b><code>2</code> chi tiết cuối cùng</b>:</p>
          <div class="math-block">r = 1 (phút 19): +0 chi tiết &nbsp;|&nbsp; r = 2 (phút 20): Máy 1 xong (+1 → 19) &nbsp;|&nbsp; r = 3 (phút 21): Máy 2 xong (+1 → đủ 20!)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng thời gian <code>3</code> chu kỳ chẵn với <code>3</code> phút lẻ: <code>T = 18 + 3 = 21</code> phút! Cả phương pháp Chu kỳ BCNN của Số học lẫn phương pháp Chặt nhị phân của Khoa học Máy tính đều khẳng định đáp số <b>21 phút</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển ở cả Toán 8 (cộng năng suất phân số ra 20 phút) lẫn Olympic Tin học (tràn số 64-bit trong hàm ok(mid))!</div><b>Bẫy 1 (Bẫy Toán học):</b> Luôn nhớ bất đẳng thức nghiêm ngặt <code>⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋ ≤ T/2 + T/3 + T/6</code>; dấu bằng CHỈ xảy ra khi <code>T</code> chia hết đồng thời cho cả <code>2, 3, 6</code> (tức <code>T</code> là bội của <code>6</code>: <code>6, 12, 18, 24...</code>), còn tại <code>T = 20</code> không chia hết cho <code>6</code> nên bị hụt mất <code>1</code> sản phẩm!<br/><b>Bẫy 2 (Bẫy tràn số <code>long long</code> trên CSES Factory Machines):</b> Trong code C++, khi thử <code>mid = 10¹⁸</code> phút với <code>2 × 10⁵</code> máy cùng có <code>tᵢ = 1</code>, tổng <code>∑(mid / tᵢ)</code> vọt lên <code>2 × 10²³</code> làm <b>tràn cả kiểu <code>long long</code> 64-bit</b>! Chốt bảo hiểm bắt buộc trong vòng lặp tính tổng là: hễ <code>tong ≥ K</code> thì phải <code>break</code> dừng cộng ngay lập tức!`,
        finalAnswerHtml: 'Đáp số chính thức: <b>21 phút</b>. Số chi tiết hoàn chỉnh sau <code>T</code> phút là <code>f(T) = ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋</code>; tại <code>T = 20</code> phút mới xong <code>10 + 6 + 3 = 19 &lt; 20</code> chi tiết (do các phần in dở không ghép lại được), còn tại <code>T = 21</code> phút đạt đúng <code>10 + 7 + 3 = 20</code> chi tiết.',
        answerCalcHtml: 'Chặt nhị phân hàm <code>f(T) = ⌊T/2⌋ + ⌊T/3⌋ + ⌊T/6⌋ ≥ 20</code>: <code>f(20) = 10 + 6 + 3 = 19</code> (thiếu), <code>f(21) = 10 + 7 + 3 = 20</code> (đủ) ⇒ <b>21 phút</b>.',
        answerVerifyHtml: 'Theo chu kỳ <code>BCNN(2, 3, 6) = 6</code> phút tạo ra <code>3 + 2 + 1 = 6</code> chi tiết: sau <code>18</code> phút được <code>18</code> chi tiết, cần thêm <code>2</code> phút cho Máy 1 và phút thứ <code>3</code> cho Máy 2 ⇒ <code>18 + 3 = 21</code> phút.'
      }
    }
  ];

  // ==========================================================================
  // CẨM NANG CÔNG THỨC MỞ RỘNG KHỐI 8 — 7 CHUYÊN ĐỀ (317 .. 323)
  // Spoiler-Free 100%: Không lộ đáp số cụ thể của bất kỳ đề thi nào
  // ==========================================================================
  window.EXPANSION_FORMULAS_G8 = {
    317: {
      name: 'Định Lý Bézout, Sơ Đồ Chia Nhanh Horner & Hằng Đẳng Thức Gauss Bậc Ba',
      formulaHtml: `P(x) = (x − c)·Q(x) + P(c) &nbsp;;&nbsp;&nbsp; a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> − 3abc = (a + b + c)(a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> − ab − bc − ca)`,
      symbolsHtml: `<code>P(x)</code> là đa thức biến <code>x</code>; <code>P(c)</code> là số dư khi chia <code>P(x)</code> cho nhị thức bậc nhất <code>(x − c)</code>; <code>Q(x)</code> là đa thức thương; khi chia cho đa thức bậc hai <code>(x − x<sub>1</sub>)(x − x<sub>2</sub>)</code> thì đa thức dư luôn có bậc tối đa <code>1</code> dạng <code>R(x) = ax + b</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Thay vì phải biết toàn bộ biểu thức <code>P(x)</code> để đặt cột chia dọc, ta chỉ cần thay trực tiếp các nghiệm của số chia vào đẳng thức <code>P(x) = D(x)·Q(x) + R(x)</code> để làm nhân tử <code>D(x) = 0</code>, triệt tiêu hoàn toàn thương <code>Q(x)</code> chưa biết! Khi <code>P(c) = 0</code>, sơ đồ Horner tính các hệ số của thương theo quy tắc truy hồi <code>b<sub>k−1</sub> = c · b<sub>k</sub> + a<sub>k−1</sub></code> ("nhân ngang – cộng chéo") chỉ trong một dòng.`,
      applicationsHtml: `<b>• Mã sửa lỗi QR Code &amp; Truyền thông vũ trụ (Reed–Solomon):</b> Dữ liệu được mã hóa thành giá trị của đa thức tại nhiều điểm; nhờ nội suy đa thức dư, máy quét vẫn khôi phục chính xác 100% mã QR dù bị bẩn hoặc rách mất một góc.<br/><b>• Kiến trúc Vi xử lý (FMA — Fused Multiply-Add):</b> Mọi CPU hiện đại tính hàm đa thức và chuyển đổi hệ đếm bằng sơ đồ Horner <code>((a<sub>n</sub>x + a<sub>n−1</sub>)x + ···)</code> để giảm một nửa số phép nhân phần cứng.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Đa thức dư bậc nhất qua hai mốc):</b> Viết <span class="m-inline">P(x) = (x − x<sub>1</sub>)(x − x<sub>2</sub>)Q(x) + ax + b</span>; thay <span class="m-inline">x = x<sub>1</sub>, x<sub>2</sub></span> giải hệ <span class="m-inline">ax<sub>1</sub> + b = P(x<sub>1</sub>)</span> và <span class="m-inline">ax<sub>2</sub> + b = P(x<sub>2</sub>)</span>.`,
        2: `<b>Công thức Đề 2 (Định lý nghiệm nguyên &amp; Hạ bậc Horner):</b> Nghiệm nguyên của đa thức monic hệ số nguyên phải là ước của hệ số tự do <span class="m-inline">a<sub>0</sub></span>; dùng Horner tách nhân tử <span class="m-inline">(x − c)</span> hoặc đặt ẩn phụ hoàn thành bình phương <span class="m-inline">t = x<sup>2</sup> + kx</span>.`,
        3: `<b>Công thức Đề 3 (Bổ đề lập phương có tổng bằng 0):</b> Với <span class="m-inline">a, b, c ≠ 0</span>, quy đồng mẫu chung <span class="m-inline">abc</span> và áp dụng hệ quả trực tiếp từ hằng đẳng thức Gauss: <span class="m-inline">a + b + c = 0 ⇒ a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc</span>.`,
        4: `<b>Công thức Đề 4 (Điều kiện chia hết cho tích hai nhị thức phân biệt):</b> Với <span class="m-inline">x<sub>1</sub> ≠ x<sub>2</sub></span>, đa thức <span class="m-inline">P(x)</span> chia hết hoàn toàn cho <span class="m-inline">(x − x<sub>1</sub>)(x − x<sub>2</sub>)</span> khi và chỉ khi đồng thời <span class="m-inline">P(x<sub>1</sub>) = 0</span> và <span class="m-inline">P(x<sub>2</sub>) = 0</span>.`
      }
    },

    318: {
      name: 'Phương Trình Đối Xứng Hồi Quy Bậc Bốn, Ghép Nhân Tử Cân Xứng & Bẫy ĐKXĐ Phân Thức',
      formulaHtml: `ax<sup>4</sup> + bx<sup>3</sup> + cx<sup>2</sup> + bx + a = 0 &nbsp;(x ≠ 0) &nbsp;⟺&nbsp; a(t<sup>2</sup> − 2) + bt + c = 0 &nbsp;&nbsp;với&nbsp; t = x + ${frac('1', 'x')}`,
      symbolsHtml: `<code>t = x + 1/x</code> là ẩn phụ đối xứng nghịch đảo (với mọi số thực <code>x ≠ 0</code> luôn có điều kiện miền giá trị <code>|t| ≥ 2</code>); <b>ĐKXĐ</b> (Điều kiện xác định) là tập các giá trị của ẩn làm mọi mẫu thức trong phương trình đều khác <code>0</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Các phương trình bậc bốn trong đề thi HSG luôn ẩn chứa một phép đối xứng giúp hạ bậc xuống bậc hai: đối xứng hệ số hai đầu thì chia cho <code>x<sup>2</sup></code> đặt <code>t = x + 1/x</code> (dùng <code>x<sup>2</sup> + 1/x<sup>2</sup> = t<sup>2</sup> − 2</code>); tích 4 nhị thức <code>(x + a)(x + b)(x + c)(x + d) = k</code> có <code>a + d = b + c</code> thì ghép cặp đầu – cuối và cặp giữa để đồng bộ phần <code>x<sup>2</sup> + (a + d)x</code>. Với phương trình phân thức, mọi bước khử mẫu chỉ tương đương trên miền ĐKXĐ!`,
      applicationsHtml: `<b>• Thiết kế Bộ lọc âm thanh số (Linear-Phase FIR Filters):</b> Đa thức hàm truyền hồi quy có các nghiệm đi theo cặp nghịch đảo <code>(z, 1/z)</code> đảm bảo sóng âm thanh các tần số khác nhau không bị méo pha.<br/><b>• Kiểm chứng phần mềm an toàn (Static Analysis &amp; Guard Clauses):</b> Việc đặt chốt chặn ĐKXĐ trước khi khử mẫu giống hệt cơ chế kiểm tra chia cho <code>0</code> trong hệ thống điều khiển bay tự động.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Hồi quy bậc 4 &amp; Lọc nghiệm bội):</b> Kiểm tra <span class="m-inline">x = 0</span>, chia <span class="m-inline">x<sup>2</sup></span> đặt <span class="m-inline">t = x + 1/x</span>; lưu ý tại <span class="m-inline">t = ±2</span> sinh nghiệm kép <span class="m-inline">x = ±1</span> chỉ được tính một lần khi đề hỏi các nghiệm thực <i>phân biệt</i>.`,
        2: `<b>Công thức Đề 2 (Ghép cặp tích 4 nhị thức cách đều):</b> Khi <span class="m-inline">a + d = b + c = s</span>, ghép <span class="m-inline">[(x + a)(x + d)][(x + b)(x + c)] = (x<sup>2</sup> + sx + ad)(x<sup>2</sup> + sx + bc)</span>, đặt ẩn phụ trung tâm và kiểm tra chặt điều kiện có nghiệm thực <span class="m-inline">Δ ≥ 0</span>.`,
        3: `<b>Công thức Đề 3 (Khử mẫu phân thức &amp; Loại nghiệm ngoại lai):</b> Phân tích mọi mẫu thức thành nhân tử để chốt tập điểm cấm ĐKXĐ trước khi quy đồng; mọi nghiệm của phương trình hệ quả trùng điểm cấm đều phải gạch bỏ.`,
        4: `<b>Công thức Đề 4 (Hai cửa làm phương trình phân thức chứa tham số vô nghiệm):</b> Đưa về <span class="m-inline">A(m)·x = B(m)</span> trên ĐKXĐ <span class="m-inline">x ≠ x<sub>0</sub></span>; phương trình gốc vô nghiệm khi <span class="m-inline">(A(m) = 0, B(m) ≠ 0)</span> HOẶC khi nghiệm duy nhất <span class="m-inline">B(m)/A(m) = x<sub>0</sub></span>.`
      }
    },

    319: {
      name: 'Hình Học Giải Tích Đường Thẳng Oxy, Tâm Xoay Điểm Cố Định & Công Thức Dây Giày (Shoelace)',
      formulaHtml: `${frac('x', 'a')} + ${frac('y', 'b')} = 1 &nbsp;;&nbsp;&nbsp; ${frac('1', 'OH<sup>2</sup>')} = ${frac('1', 'OA<sup>2</sup>')} + ${frac('1', 'OB<sup>2</sup>')} &nbsp;;&nbsp;&nbsp; S<sub>△ABC</sub> = ${frac('1', '2')} |x<sub>A</sub>y<sub>B</sub> + x<sub>B</sub>y<sub>C</sub> + x<sub>C</sub>y<sub>A</sub> − y<sub>A</sub>x<sub>B</sub> − y<sub>B</sub>x<sub>C</sub> − y<sub>C</sub>x<sub>A</sub>|`,
      symbolsHtml: `<code>A(a; 0)</code> và <code>B(0; b)</code> là hai giao điểm chắn trên trục hoành <code>Ox</code> và trục tung <code>Oy</code> (với <code>OA = |a|, OB = |b|</code>); <code>OH</code> là đường cao (khoảng cách) từ gốc <code>O(0; 0)</code> xuống đường thẳng <code>AB</code>; <code>I(x<sub>0</sub>; y<sub>0</sub>)</code> là điểm cố định của họ đường thẳng <code>(d<sub>m</sub>)</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Hệ trục vuông góc <code>Oxy</code> biến mọi đường thẳng cắt hai trục thành một tam giác vuông tại <code>O</code>: diện tích là <code>|ab|/2</code>, cạnh huyền là <code>√(a<sup>2</sup> + b<sup>2</sup>)</code>, và đường cao từ gốc tính ngay bằng cân bằng diện tích <code>OH = |ab| / √(a<sup>2</sup> + b<sup>2</sup>)</code>. Với tam giác bất kỳ không tựa vào trục, ta đóng khung bằng hình chữ nhật bao ngoài (Bounding Box) hoặc nhân chéo bảng tọa độ Dây giày Gauss để tính diện tích hoàn toàn bằng số nguyên không cần căn thức!`,
      applicationsHtml: `<b>• Công nghệ GIS, Bản đồ số &amp; Đo đạc địa chính vệ tinh:</b> Công thức Dây giày (Shoelace) tổng quát cho đa giác <code>N</code> đỉnh là thuật toán chuẩn để tính diện tích thửa đất, hồ nước và rừng từ chuỗi tọa độ GPS.<br/><b>• Đồ họa Game 3D &amp; Ray Casting:</b> Tích có hướng 2D bên trong công thức Dây giày dùng để xác định một điểm click chuột nằm bên trong hay bên ngoài một tam giác trên màn hình.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Tam giác chắn hai trục tọa độ):</b> Cho <span class="m-inline">x = 0</span> tìm tung độ chắn <span class="m-inline">B(0; b)</span>, cho <span class="m-inline">y = 0</span> tìm hoành độ chắn <span class="m-inline">A(a; 0)</span>; diện tích tam giác vuông <span class="m-inline">S<sub>OAB</sub> = |a · b| / 2</span>.`,
        2: `<b>Công thức Đề 2 (Điểm cố định của họ đường thẳng bậc nhất theo m):</b> Đưa phương trình <span class="m-inline">y<sub>0</sub> = f(x<sub>0</sub>, m)</span> về dạng gom tham số <span class="m-inline">U(x<sub>0</sub>, y<sub>0</sub>)·m + V(x<sub>0</sub>, y<sub>0</sub>) = 0</span> đúng với mọi <span class="m-inline">m ⇔ U = 0</span> và <span class="m-inline">V = 0</span>.`,
        3: `<b>Công thức Đề 3 (Khoảng cách từ gốc tọa độ O tới đường thẳng):</b> Tìm hai đoạn chắn <span class="m-inline">OA, OB</span>, tính cạnh huyền <span class="m-inline">AB = √(OA<sup>2</sup> + OB<sup>2</sup>)</span> rồi dùng hệ thức diện tích <span class="m-inline">OH = (OA · OB) / AB</span>.`,
        4: `<b>Công thức Đề 4 (Diện tích tam giác biết tọa độ 3 đỉnh):</b> Trừ 3 tam giác vuông góc khỏi khung hình chữ nhật bao ngoài <span class="m-inline">[x<sub>min</sub>..x<sub>max</sub>] × [y<sub>min</sub>..y<sub>max</sub>]</span>, hoặc tịnh tiến đỉnh <span class="m-inline">A</span> về gốc rồi tính <span class="m-inline">|u<sub>x</sub>v<sub>y</sub> − u<sub>y</sub>v<sub>x</sub>| / 2</span>.`
      }
    },

    320: {
      name: 'Định Lý Talet, Tam Giác Đồng Dạng, Trung Bình Điều Hòa & Tính Chất Đường Phân Giác',
      formulaHtml: `DE ∥ BC ⟹ ${frac('AD', 'AB')} = ${frac('AE', 'AC')} = ${frac('DE', 'BC')} &nbsp;;&nbsp;&nbsp; MN<sub>qua O</sub> = ${frac('2 · AB · CD', 'AB + CD')} &nbsp;;&nbsp;&nbsp; ${frac('BD', 'DC')} = ${frac('AB', 'AC')}`,
      symbolsHtml: `<code>DE ∥ BC</code> cắt hai cạnh (hoặc phần kéo dài) của <code>△ABC</code> tạo tam giác đồng dạng <code>△ADE ∼ △ABC</code>; <code>MN</code> là đoạn song song hai đáy đi qua giao điểm hai đường chéo <code>O</code> của hình thang <code>ABCD</code>; <code>AD</code> là tia phân giác trong góc <code>A</code> của <code>△ABC</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Hai đường thẳng song song đóng vai trò bộ phóng đại/thu nhỏ giữ nguyên mọi tỉ số đoạn thẳng tương ứng xuất phát từ đỉnh chung! Cần phân biệt thật rõ: tỉ số hai đoạn rời trên cạnh bên <code>AD / DB = AE / EC</code> (Định lý Talet thuận), nhưng muốn nối sang <b>độ dài đoạn song song ở đáy</b> <code>DE / BC</code> thì bắt buộc phải lấy <b>cả cạnh tính từ đỉnh chung</b> là <code>AD / AB</code> (Hệ quả Talet)!`,
      applicationsHtml: `<b>• Đo đạc Thiên văn, Trắc địa &amp; Quang học Camera:</b> Từ thời cổ đại Thales đã dùng bóng nắng và tam giác đồng dạng để đo chiều cao Kim tự tháp Ai Cập; ngày nay cùng tỷ lệ tiêu cự <code>f / Z = h<sub>ảnh</sub> / H<sub>vật</sub></code> giúp camera đo khoảng cách vật thể.<br/><b>• Thiết kế Thấu kính &amp; Mạch điện song song:</b> Công thức nghịch đảo <code>1/d + 1/d' = 1/f</code> có cấu trúc toán học đồng nhất 100% với nửa đoạn trung bình điều hòa hình thang và cạnh hình vuông nội tiếp tam giác vuông!`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Đoạn song song hai đáy qua giao điểm hai đường chéo hình thang):</b> Đồng hồ cát cho <span class="m-inline">OA/OC = a/b ⇒ OA/AC = a/(a + b)</span>, dẫn tới trung bình điều hòa <span class="m-inline">MN = 2ab/(a + b)</span> với <span class="m-inline">OM = ON = ab/(a + b)</span>.`,
        2: `<b>Công thức Đề 2 (Đường phân giác chia tổng cạnh đáy):</b> Từ <span class="m-inline">BD / DC = AB / AC</span> và <span class="m-inline">BD + DC = BC</span>, áp dụng dãy tỉ số bằng nhau suy ra <span class="m-inline">BD = BC · AB / (AB + AC)</span>.`,
        3: `<b>Công thức Đề 3 (Hình vuông cạnh x nội tiếp ở góc vuông tam giác vuông hai cạnh a, b):</b> Dùng <span class="m-inline">x / b = (a − x) / a</span> (hoặc tách diện tích <span class="m-inline">ax/2 + bx/2 = ab/2</span>) thu được công thức <span class="m-inline">x = ab / (a + b)</span>.`,
        4: `<b>Công thức Đề 4 (Bài toán bóng nắng cột đèn H và người h cách nhau d):</b> Gọi bóng là <span class="m-inline">x</span> thì đáy tam giác lớn là <span class="m-inline">d + x</span>; lập tỉ số đồng dạng <span class="m-inline">x / (d + x) = h / H</span> (tuyệt đối không chia cho riêng <span class="m-inline">d</span>!).`
      }
    },

    321: {
      name: 'Định Lý Menelaus, Ceva, Van Aubel & Bất Biến Tỉ Số Diện Tích Đường Đồng Quy',
      formulaHtml: `${frac('AP', 'PB')} · ${frac('BM', 'MC')} · ${frac('CN', 'NA')} = 1 &nbsp;;&nbsp;&nbsp; ${frac('AO', 'OD')} = ${frac('AF', 'FB')} + ${frac('AE', 'EC')} &nbsp;;&nbsp;&nbsp; ${frac('OD', 'AD')} + ${frac('OE', 'BE')} + ${frac('OF', 'CF')} = 1`,
      symbolsHtml: `Ở Menelaus: cát tuyến thẳng hàng cắt các đường thẳng <code>AB, BC, CA</code> tại <code>P, M, N</code>; ở Ceva &amp; Van Aubel: ba đường Cevian <code>AD, BE, CF</code> đồng quy tại điểm <code>O</code> (với bất biến tổng diện tích bằng <code>1</code> khi <code>O</code> nằm bên trong tam giác <code>ABC</code>).`,
      operationHtml: `<b>Bản chất phép tính:</b> Mọi định lý tỉ số nâng cao của hình học tam giác đều quy về hai nguyên lý gốc của Lớp 8 là <i>Kẻ đường song song Talet</i> và <i>Tỉ số diện tích tam giác chung đáy/chung chiều cao</i> (hoặc <i>Đòn bẩy Tâm khối lượng Mass Points</i>). Quy tắc sống còn khi viết tích Menelaus và Ceva là <b>đi một vòng khép kín liên tục một chiều</b> <code>Đỉnh 1 → Điểm chia 12 → Đỉnh 2 → Điểm chia 23 → Đỉnh 3 → Điểm chia 31 → Đỉnh 1</code>!`,
      applicationsHtml: `<b>• Nội suy Tọa độ Trọng tâm (Barycentric Coordinates) trong Đồ họa 3D:</b> Ba tỉ số diện tích bất biến <code>(OD/AD, OE/BE, OF/CF)</code> có tổng bằng <code>1</code> chính là bộ tọa độ Barycentric mà mọi card đồ họa dùng để pha màu ánh sáng (Gouraud/Phong Shading) mượt mà bên trong mỗi lưới tam giác 3D.<br/><b>• Cơ học Kết cấu &amp; Cân bằng Trọng tâm Robot:</b> Phương pháp Mass Points tính trực tiếp điểm đặt trọng tâm chịu lực của giàn khung tam giác.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Định lý Menelaus cho cát tuyến thẳng hàng):</b> Đi vòng khép kín <span class="m-inline">(AP/PB) · (BM/MC) · (CN/NA) = 1</span> (hoặc kẻ đường thẳng từ một đỉnh song song với cát tuyến làm cầu nối hai tỉ số Talet).`,
        2: `<b>Công thức Đề 2 (Định lý Ceva cho ba đường đồng quy):</b> Tích tuần hoàn <span class="m-inline">(AF/FB) · (BD/DC) · (CE/EA) = 1</span>; chú ý kiểm tra chiều tỉ số đề hỏi (<span class="m-inline">AE/EC</span> là nghịch đảo của <span class="m-inline">CE/EA</span>!).`,
        3: `<b>Công thức Đề 3 (Định lý Van Aubel tính tỉ số xuyên tâm đồng quy):</b> Hai nhánh xuất phát cùng từ đỉnh <span class="m-inline">A</span> cộng hợp lực: <span class="m-inline">AO / OD = AF / FB + AE / EC</span> (kiểm chứng bằng Mass Points <span class="m-inline">(m<sub>B</sub> + m<sub>C</sub>)/m<sub>A</sub></span>).`,
        4: `<b>Công thức Đề 4 (Tổng tỉ số diện tích bất biến cho điểm O trong tam giác):</b> Vì <span class="m-inline">OD/AD = S<sub>OBC</sub>/S<sub>ABC</sub></span> nên tổng ba tỉ số <span class="m-inline">OD/AD + OE/BE + OF/CF = 1</span>; chú ý phân biệt <span class="m-inline">CF/OF</span> với <span class="m-inline">CO/OF</span>.`
      }
    },

    322: {
      name: 'Kỹ Thuật Hai Con Trỏ (Two Pointers) & Cửa Sổ Trượt Đơn Điệu (Sliding Window) O(N)',
      formulaHtml: `W<sub>i+1</sub> = W<sub>i</sub> − A[i] + A[i + k] &nbsp;;&nbsp;&nbsp; Độ dài đoạn [L..R] = R − L + 1 &nbsp;;&nbsp;&nbsp; Tổng bước dịch L, R ≤ 2N ⇒ O(N)`,
      symbolsHtml: `<code>L, R</code> là hai chỉ số con trỏ biên trái và biên phải; <code>W<sub>i</sub></code> là tổng của cửa sổ cố định kích thước <code>k</code> bắt đầu tại chỉ số <code>i</code>; <code>O(N)</code> là độ phức tạp thời gian tuyến tính (tỉ lệ bậc nhất với kích thước dữ liệu <code>N</code>).`,
      operationHtml: `<b>Bản chất phép tính:</b> Thay vì xét độc lập mọi cặp <code>(L, R)</code> bằng hai vòng lặp lồng nhau tốn <code>N(N − 1)/2 ≈ O(N<sup>2</sup>)</code> bước, ta khai thác <b>tính đơn điệu</b> để không bao giờ phải cho con trỏ quay lui: (1) <i>Hai con trỏ ngược chiều</i> <code>L → ← R</code> khởi phát từ hai đầu mảng, mỗi bước loại bỏ vĩnh viễn 1 biên bất lợi; (2) <i>Cửa sổ trượt cùng chiều</i> <code>L → R →</code> trên mảng số dương mở rộng <code>R</code> và chỉ thu <code>L</code> tiến lên khi vượt ngưỡng; (3) <i>Cửa sổ cố định <code>k</code></i> trượt bằng phép bù trừ 2 đầu <code>+A[mới] − A[cũ]</code>.`,
      applicationsHtml: `<b>• Mạng Máy tính &amp; Giao thức TCP Sliding Window:</b> Mọi gói dữ liệu Internet trên thế giới truyền qua cửa sổ trượt TCP để kiểm soát lưu lượng chống nghẽn mạng theo thời gian thực.<br/><b>• Xử lý luồng dữ liệu lớn (Stream Processing &amp; Tài chính định lượng):</b> Tính trung bình trượt (Moving Average) và phát hiện đột biến lưu lượng tấn công DDoS trên hàng triệu bản ghi mỗi giây với bộ nhớ <code>O(1)</code>.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Hai con trỏ đầu – cuối tìm cặp tổng K trên mảng tăng dần):</b> Nếu <span class="m-inline">A[L] + A[R] &gt; K</span> giảm <span class="m-inline">R</span>; nếu <span class="m-inline">&lt; K</span> tăng <span class="m-inline">L</span>; nếu <span class="m-inline">= K</span> ghi nhận nghiệm và dịch con trỏ theo phân bố phần tử.`,
        2: `<b>Công thức Đề 2 (Cửa sổ trượt co giãn trên mảng nguyên dương):</b> Duyệt <span class="m-inline">R = 1..N</span> cộng <span class="m-inline">A[R]</span>, lặp <code>while (tong &gt; S)</code> trừ <span class="m-inline">A[L]</span> rồi tăng <span class="m-inline">L</span>, cập nhật độ dài cực đại <span class="m-inline">R − L + 1</span>.`,
        3: `<b>Công thức Đề 3 (Cửa sổ trượt kích thước cố định k):</b> Tính tổng <span class="m-inline">k</span> phần tử đầu tiên <span class="m-inline">W<sub>1</sub></span>, sau đó trượt qua <span class="m-inline">N − k</span> nhịp bằng <span class="m-inline">W<sub>i+1</sub> = W<sub>i</sub> − A[i] + A[i+k]</span>.`,
        4: `<b>Công thức Đề 4 (Hai con trỏ tham lam trên bài toán chứa nước):</b> Xuất phát từ đáy rộng nhất <span class="m-inline">(1, N)</span>, tính <span class="m-inline">(R − L) × min(H[L], H[R])</span> và luôn dịch chuyển con trỏ đứng ở vách ngăn thấp hơn vào phía trong.`
      }
    },

    323: {
      name: 'Tìm Kiếm Nhị Phân Trên Tập Kết Quả (Binary Search on Answer) & Mô Hình Min-Max / Max-Min',
      formulaHtml: `mid = ⌊${frac('lo + hi', '2')}⌋ &nbsp;;&nbsp;&nbsp; ok(x) đơn điệu ⟹ Số lần gọi hàm kiểm tra = ⌈log<sub>2</sub>(hi − lo + 1)⌉ ≈ O(log M)`,
      symbolsHtml: `<code>[lo .. hi]</code> là miền giá trị khả dĩ của đáp số cần tìm (có độ rộng <code>M = hi − lo</code>); <code>mid</code> là điểm thử chính giữa; <code>ok(x)</code> là hàm kiểm tra điều kiện khả thi trả về Đúng/Sai và có đúng một điểm chuyển pha đơn điệu.`,
      operationHtml: `<b>Bản chất phép tính:</b> Khi bài toán tối ưu rời rạc chứa hàm phần nguyên <code>⌊·⌋</code> hoặc điều kiện phân nhóm liên tiếp khiến việc giải phương trình trực tiếp là bất khả thi, ta thực hiện phép <b>đảo ngược bài toán tối ưu thành bài toán quyết định</b>: cố định một giá trị thử <code>mid</code> rồi dùng thuật toán Tham lam <code>O(N)</code> kiểm tra xem mức <code>mid</code> có thực hiện được không! Mỗi phép thử tại <code>mid</code> chặt bỏ ngay <code>50%</code> miền đáp số, thu hẹp <code>1</code> tỷ khả năng xuống kết quả chính xác chỉ sau <code>30</code> bước chia đôi.`,
      applicationsHtml: `<b>• Quy hoạch Mạng 5G, Logistics &amp; Điều phối Đám mây (Kubernetes Autoscaling):</b> Tìm số máy chủ/tải trọng xe nhỏ nhất để xử lý hết hàng đợi tác vụ trước hạn chót (SLA deadline) và tối ưu vị trí đặt trạm phủ sóng.<br/><b>• Gỡ lỗi tự động trong Kỹ thuật Phần mềm (<code>git bisect</code>):</b> Chặt nhị phân trên lịch sử hàng chục nghìn bản cập nhật mã nguồn để bắt chính xác commit đầu tiên gây ra lỗi chỉ sau ~14 lần chạy thử.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Tìm cực đại Last True — Cắt thanh rời rạc):</b> Hàm <span class="m-inline">f(L) = ∑⌊A[i] / L⌋ ≥ K</span> đơn điệu giảm trên <span class="m-inline">[1 .. ⌊∑A[i]/K⌋]</span>; nếu <code>ok(mid)</code> đúng thì lưu <code>ans = mid</code> và nâng <code>lo = mid + 1</code>, ngược lại hạ <code>hi = mid − 1</code>.`,
        2: `<b>Công thức Đề 2 (Tìm cực tiểu First True — Chia dãy cố định thành ≤ K chuyến, Min-Max):</b> Đặt biên chuẩn <span class="m-inline">lo = max(A)</span>, <span class="m-inline">hi = ∑A[i]</span>; kiểm tra bằng cách chất hàng tham lam từ trái sang phải đếm số chuyến <span class="m-inline">≤ K</span>.`,
        3: `<b>Công thức Đề 3 (Đặt K trạm xa nhau nhất trên trục tọa độ đã sắp xếp, Max-Min):</b> Sắp xếp mảng tọa độ tăng dần; với mỗi khoảng cách <span class="m-inline">D</span>, luôn đặt Trạm 1 tại <span class="m-inline">X[1]</span> rồi tham lam chọn mốc đầu tiên <span class="m-inline">≥ last + D</span>.`,
        4: `<b>Công thức Đề 4 (Các máy chạy song song thời gian tᵢ tạo đủ K sản phẩm hoàn chỉnh):</b> Sản lượng rời rạc sau <span class="m-inline">T</span> đơn vị thời gian là <span class="m-inline">f(T) = ∑⌊T / t<sub>i</sub>⌋ ≥ K</span> (không được cộng phân số năng suất vì sản phẩm dở dang trên các máy khác nhau không ghép được!).`
      }
    }
  };

  window.FORMULA_ENCYCLOPEDIA_V22 = Object.assign(
    window.FORMULA_ENCYCLOPEDIA_V22 || {},
    window.EXPANSION_FORMULAS_G8
  );
})();
