/* ==========================================================================
   8 DẠNG BÀI TOÁN MỚI TỪ CÁC GIẢI TOÁN TRẺ GẦN ĐÂY (2024 – 2026)
   Lớp 6 (107, 108) • Lớp 7 (207, 208) • Lớp 8 (307, 308) • Lớp 9 (407, 408)
   Mỗi dạng gồm 3 đề thực tế (Đề 1: 3 cách giải + Đề 2 + Đề 3) = 24 đề mới
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.NEW_ARCHETYPES_2024_2026 = [
    // =========================================================================
    // LỚP 6 — DẠNG 7 (ID: 107)
    // =========================================================================
    {
      id: 107,
      code: 'L6 • Dạng 7',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 2,
      isRecent2026: true,
      contestRegion: 'intl',
      contestYear: 2024,
      exam: 'IKMC Kangaroo 2024 • Benjamin Câu 24',
      topic: 'Dạng 7: Cấu tạo thập phân & Giải mã chữ số',
      shortTitle: 'Ghép Chữ Số Tăng 2024',
      title: 'Lớp 6 – Dạng 7 (Kangaroo 2024 Câu 24): Viết Thêm Một Chữ Số Làm Số Tăng Đúng 2024',
      vizId: 'g6_placevalue',
      vizTitle: 'Mô Hình Dịch Hàng Chục 10N + d − N = 9N + d',
      statementHtml: `
        <p><b>[Đề chính thức IKMC Kangaroo 2024 – Cấp độ Benjamin Câu 24]:</b></p>
        <p>Ava viết một <b>số tự nhiên có 3 chữ số</b> lên bảng trắng. Sau đó, Brandon viết thêm <b>một chữ số thứ tư</b> vào ngay bên phải số của Ava và reo lên: <i>"Nhìn kìa! Con số trên bảng vừa tăng thêm đúng <code>2024</code> đơn vị!"</i></p>
        <p><b>Câu hỏi:</b> Hỏi Brandon đã viết thêm chữ số nào vào bên phải?</p>
      `,
      answerPlaceholder: 'Nhập chữ số Brandon đã viết thêm (0 đến 9)...',
      acceptedAnswers: ['8', 'chu so 8', 'chữ số 8'],
      hintHtml: `<b>Gợi ý Socratic:</b> Khi viết thêm chữ số <code>d</code> vào bên phải số <code>N</code>, giá trị mới không phải là <code>N + d</code> mà là <code>10 × N + d</code>! Vậy hiệu giữa số mới và số cũ bằng bao nhiêu lần <code>N</code> cộng với <code>d</code>?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy nhầm giá trị hàng thập phân</div>Học sinh chưa vững cấu tạo số hay đặt tính nhầm chữ số hàng đơn vị hoặc quên điều kiện chữ số <code>0 ≤ d ≤ 9</code> chính là <b>số dư duy nhất</b> của phép chia cho <code>9</code>!`,
      finalAnswerHtml: `Đáp số: Chữ số <b>8</b> (Số ban đầu của Ava là <code>224</code>; viết thêm <code>8</code> được <code>2248</code>, và <code>2248 − 224 = 2024</code>).`,
      thinkingHtml: `
        <ol>
          <li><b>Mã hóa thao tác "viết thêm chữ số vào bên phải":</b> Mọi chữ số cũ của <code>N</code> đều bị đẩy sang trái 1 hàng (tăng gấp <code>10</code> lần), cộng thêm đơn vị lẻ <code>d</code> ở cuối ⇒ Số mới là <span class="m-inline">10N + d</span>.</li>
          <li><b>Biến độ tăng thành phép chia có dư:</b> Độ tăng <span class="m-inline">(10N + d) − N = 9N + d = 2024</span>. Vì <code>d</code> là một chữ số (<code>0 ≤ d ≤ 8</code> hoặc <code>d = 9</code>), biểu thức <code>9N + d</code> khớp hoàn hảo với phép chia Euclid của <code>2024</code> cho <code>9</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng tức thì cho năm <code>2026</code>:</b> Nếu viết thêm chữ số <code>d</code> làm số tăng thêm <code>2026</code>, vì <span class="m-inline">2 + 0 + 2 + 6 = 10 ≡ 1 (mod 9)</span> nên chữ số viết thêm bắt buộc là <b>d = 1</b> (và <span class="m-inline">N = (2026 − 1)/9 = 225</span>, kiểm tra: <code>2251 − 225 = 2026</code>)!</p>
        <p>• <b>Bẫy duy nhất khi tổng chữ số chia hết cho 9:</b> Nếu độ tăng chia hết cho 9 (ví dụ tăng <code>2025</code>), vì <code>d ∈ {0..9}</code> nên có thể xảy ra <b>2 khả năng</b> là <code>d = 0</code> hoặc <code>d = 9</code> — lúc đó điều kiện "số có 3 chữ số" sẽ giúp chốt nghiệm!</p>
      `,
      vizGuideHtml: `Bấm từng bước từ <b>Bước 0 → Bước 4</b> để xem thanh <code>N</code> nhân lên 10 mảnh, trừ đi 1 mảnh gốc còn đúng <code>9N + d = 2024</code>, hoặc tự kéo thử chữ số <code>d</code> từ 0 đến 9.`,
      solutions: [
        {
          tab: 'Cách 1: Cấu tạo số 9N + d ★',
          title: 'Biểu diễn đại số thập phân & tính duy nhất của phép chia cho 9',
          bodyHtml: `
            <p>Gọi số có 3 chữ số ban đầu của Ava là <code>N</code> (<code>100 ≤ N ≤ 999</code>) và chữ số Brandon viết thêm bên phải là <code>d</code> (<code>0 ≤ d ≤ 9</code>). Số mới có 4 chữ số bằng <span class="m-inline">10N + d</span>. Theo đề bài:</p>
            <div class="math-block">(10N + d) − N = 2024 &nbsp;⇔&nbsp; 9N + d = 2024</div>
            <p>Thực hiện phép chia <code>2024</code> cho <code>9</code>: ta có <span class="m-inline">2024 = 9 × 224 + 8</span>. Vì <code>0 ≤ d ≤ 9</code> (và nếu <code>d = 9</code> thì <code>2024 − 9 = 2015</code> không chia hết cho 9), nên nghiệm duy nhất là <b>N = 224</b> (đúng là số có 3 chữ số) và chữ số viết thêm là <b>d = 8</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồng dư mod 9 (3 giây)',
          title: 'Dùng tổng các chữ số tìm thẳng d mà không cần tìm N',
          bodyHtml: `
            <p>Từ đẳng thức <span class="m-inline">9N + d = 2024</span>, nhận xét <code>9N</code> luôn chia hết cho <code>9</code>. Do đó <code>d</code> và <code>2024</code> phải có cùng số dư khi chia cho <code>9</code>:</p>
            <div class="math-block">d ≡ 2024 ≡ 2 + 0 + 2 + 4 = 8 (mod 9)</div>
            <p>Trong tập các chữ số từ <code>0</code> đến <code>9</code>, chỉ có duy nhất <b>d = 8</b> chia 9 dư 8!</p>
          `
        },
        {
          tab: 'Cách 3: Đặt tính cột dọc',
          title: 'Suy luận từng hàng từ trái sang phải kiểu Tiểu học nâng cao',
          bodyHtml: `
            <p>Đặt phép trừ <span class="m-inline">abcd − abc = 2024</span>. Nhìn từ hàng nghìn: <span class="m-inline">a = 2</span> (vì hiệu là hai nghìn lẻ hai mươi tư, không thể có nhớ từ hàng trăm lên nếu <span class="m-inline">a = 3</span>). Thay <span class="m-inline">a = 2</span> vào hàng trăm: <span class="m-inline">2bc d − 2bc = 2024 ⇒ b = 2</span>. Thay tiếp <span class="m-inline">b = 2</span> vào hàng chục: <span class="m-inline">c − 2 = 2</span> (không mượn) ⇒ <span class="m-inline">c = 4</span>. Cuối cùng ở hàng đơn vị: <span class="m-inline">d − c = 4 ⇒ d − 4 = 4 ⇒ d = 8</span>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2024 AMC 8 • Problem 15): Giải Mã 8 × FLYFLY = BUGBUG',
        exam: '2024 AMC 8 • Problem 15',
        contestRegion: 'us',
        contestYear: 2024,
        statementHtml: `
          <p><b>[Đề chính thức 2024 AMC 8 – Câu 15]:</b></p>
          <p>Cho 6 chữ cái <code>F, L, Y, B, U, G</code> đại diện cho <b>6 chữ số đôi một khác nhau</b> (với <code>F ≠ 0, B ≠ 0</code>). Biết số có 6 chữ số <span class="m-inline">FLYFLY</span> là số <b>lớn nhất</b> thỏa mãn đẳng thức:</p>
          <div class="math-block">8 × FLYFLY = BUGBUG</div>
          <p><b>Câu hỏi:</b> Tính giá trị của tổng hai số có 3 chữ số <span class="m-inline">FLY + BUG</span>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị của FLY + BUG...',
        acceptedAnswers: ['1107'],
        finalAnswerHtml: `Đáp số Đề 2: <b>1107</b> (với <code>FLY = 123</code> và <code>BUG = 984</code>, bộ 6 chữ số <code>{1, 2, 3, 9, 8, 4}</code> đôi một phân biệt).`,
        solutionHtml: `
          <p><b>Bước 1 (Tách thừa số lặp khối 1001):</b> Mọi số có dạng lặp 3 chữ số đều phân tích được thành <span class="m-inline">FLYFLY = 1000 × FLY + FLY = 1001 × FLY</span> và <span class="m-inline">BUGBUG = 1001 × BUG</span>. Chia cả hai vế cho <code>1001</code>, phương trình rút gọn còn:</p>
          <div class="math-block">8 × FLY = BUG</div>
          <p><b>Bước 2 (Chặn trên để BUG vẫn có 3 chữ số):</b> Vì <code>BUG ≤ 999</code> nên <span class="m-inline">FLY ≤ ⌊999 / 8⌋ = 124</span>. Mặt khác <code>F ≥ 1</code> nên bắt buộc <b>F = 1</b> và ta chỉ cần thử lùi từ <code>124</code> xuống để tìm số lớn nhất có đủ 6 chữ số phân biệt:</p>
          <p>• Thử <code>FLY = 124</code>: <span class="m-inline">8 × 124 = 992</span> → Chữ số <code>9</code> bị lặp hai lần (U = B = 9), loại!<br/>
             • Thử <code>FLY = 123</code>: <span class="m-inline">8 × 123 = 984</span> → Sáu chữ số là <code>1, 2, 3, 9, 8, 4</code> <b>hoàn toàn đôi một khác nhau</b>! (Thỏa mãn và lớn nhất!)</p>
          <p><b>Bước 3 (Tính tổng):</b> <span class="m-inline">FLY + BUG = 123 + 984 = 9 × 123 = <b>1107</b></span>.</p>
        `
      },
      exam3: {
        title: 'Đề 3 (2024 AMC 8 • Problem 12): Bốn Bể Cá Bảy Màu Của Rohan',
        exam: '2024 AMC 8 • Problem 12',
        contestRegion: 'us',
        contestYear: 2024,
        statementHtml: `
          <p><b>[Đề chính thức 2024 AMC 8 – Câu 12]:</b></p>
          <p>Rohan nuôi tổng cộng <code>90</code> con cá bảy màu trong 4 bể kính theo quy luật tăng dần:</p>
          <p>• Bể thứ 2 nhiều hơn bể thứ 1 là <code>1</code> con.<br/>
             • Bể thứ 3 nhiều hơn bể thứ 2 là <code>2</code> con.<br/>
             • Bể thứ 4 nhiều hơn bể thứ 3 là <code>3</code> con.</p>
          <p><b>Câu hỏi:</b> Hỏi riêng <b>bể thứ 4</b> có bao nhiêu con cá?</p>
        `,
        answerPlaceholder: 'Nhập số con cá ở bể thứ 4...',
        acceptedAnswers: ['26', '26 con'],
        finalAnswerHtml: `Đáp số Đề 3: <b>26 con cá</b> (4 bể lần lượt có <code>20, 21, 23, 26</code> con; tổng = <code>90</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Quy về ẩn số bể 1):</b> Gọi số cá ở bể 1 là <code>x</code>. Khi đó:<br/>
          • Bể 2 có: <span class="m-inline">x + 1</span><br/>
          • Bể 3 có: <span class="m-inline">(x + 1) + 2 = x + 3</span><br/>
          • Bể 4 có: <span class="m-inline">(x + 3) + 3 = x + 6</span></p>
          <p><b>Bước 2 (Lập tổng &amp; cẩn thận tránh bẫy trả lời nhầm <code>x</code>):</b></p>
          <div class="math-block">x + (x + 1) + (x + 3) + (x + 6) = 90 &nbsp;⇔&nbsp; 4x + 10 = 90 &nbsp;⇒&nbsp; x = 20</div>
          <p>Đề hỏi <b>bể thứ 4</b> nên đáp số là <span class="m-inline">x + 6 = 20 + 6 = <b>26</b></span> con cá.</p>
        `
      }
    },

    // =========================================================================
    // LỚP 6 — DẠNG 8 (ID: 108)
    // =========================================================================
    {
      id: 108,
      code: 'L6 • Dạng 8',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 2,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2026,
      exam: '2026 AMC 8 • Problem 20',
      topic: 'Dạng 8: Tổ hợp xếp chồng & Quy hoạch động bậc nhỏ',
      shortTitle: 'Xếp Chồng Xu Vàng – Bạc',
      title: 'Lớp 6 – Dạng 8 (2026 AMC 8 Câu 20): Xếp Cột Đồng Xu Vàng 1 mm & Bạc 3 mm Cao 8 mm',
      vizId: 'g6_coinstack',
      vizTitle: 'Mô Hình Các Cột Xu 8 mm & Bảng Truy Hồi dp[h] = dp[h−1] + dp[h−3]',
      statementHtml: `
        <p><b>[Đề chính thức 2026 AMC 8 – Câu 20]:</b></p>
        <p>Vương quốc Catania sử dụng hai loại đồng xu: <b>đồng xu Vàng dày <code>1 mm</code></b> và <b>đồng xu Bạc dày <code>3 mm</code></b>. Taylor muốn xếp các đồng xu chồng lên nhau tạo thành một cột cao đúng <b><code>8 mm</code></b>.</p>
        <p><b>Câu hỏi:</b> Hỏi Taylor có bao nhiêu cách xếp cột xu cao <code>8 mm</code> khác nhau, biết rằng thứ tự các đồng xu từ dưới lên trên có phân biệt?</p>
      `,
      answerPlaceholder: 'Nhập tổng số cách xếp cột xu 8 mm...',
      acceptedAnswers: ['13', '13 cach', '13 cách'],
      hintHtml: `<b>Gợi ý Socratic:</b> Gọi <code>g</code> là số xu Vàng (1 mm) và <code>s</code> là số xu Bạc (3 mm), ta cần <code>g + 3s = 8</code>. Có mấy giá trị <code>s</code> có thể chọn (<code>s = 0, 1, 2</code>)? Với mỗi trường hợp, có bao nhiêu vị trí đặt các đồng xu Bạc trong hàng?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên hoán vị thứ tự</div>Nếu chỉ đếm số bộ <code>(g, s) ∈ {(8,0), (5,1), (2,2)}</code> rồi khoanh đáp án <code>3</code> là sai! Vì "thứ tự có phân biệt", cột <code>[Bạc, Bạc, Vàng, Vàng]</code> khác hẳn cột <code>[Vàng, Bạc, Vàng, Bạc]</code>.`,
      finalAnswerHtml: `Đáp số: <b>13 cách xếp</b> (1 cách dùng 0 xu Bạc + 6 cách dùng 1 xu Bạc + 6 cách dùng 2 xu Bạc).`,
      thinkingHtml: `
        <ol>
          <li><b>Góc nhìn Đại số – Tổ hợp:</b> Phương trình độ dày <span class="m-inline">1·g + 3·s = 8</span> bị khống chế bởi hệ số lớn <code>3·s</code> nên chỉ có đúng 3 trường hợp <code>s = 0, 1, 2</code>. Trong một chồng gồm <code>g</code> xu Vàng và <code>s</code> xu Bạc (tổng <code>g + s</code> đồng xu), ta chỉ cần chọn <code>s</code> vị trí cho xu Bạc: <span class="m-inline">${binom('g + s', 's')}</span> cách!</li>
          <li><b>Góc nhìn Thuật toán Quy hoạch động (Chuyên Tin):</b> Một cột xu cao <code>h</code> mm chỉ có thể kết thúc ở đỉnh bằng <b>1 xu Vàng</b> (phần dưới cao <code>h − 1</code>) hoặc <b>1 xu Bạc</b> (phần dưới cao <code>h − 3</code>) ⇒ Công thức truy hồi siêu tốc <span class="m-inline">F(h) = F(h − 1) + F(h − 3)</span>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Dãy số Bò Narayana trong Tin học:</b> Dãy <span class="m-inline">F(h) = F(h−1) + F(h−3)</span> (<code>1, 1, 1, 2, 3, 4, 6, 9, 13, 19, 28...</code>) là anh em họ gần nhất với dãy Fibonacci! Nếu đề hỏi cột cao <code>15 mm</code>, lập bảng cộng 15 số chỉ mất 20 giây ra ngay <code>129</code> cách mà không sợ sót trường hợp.</p>
      `,
      vizGuideHtml: `Bấm <b>▶ Bước tiếp theo</b> để xem mô hình vẽ trực tiếp từng nhóm cột xu (0 xu bạc → 1 xu bạc → 2 xu bạc → đủ 13 cột), hoặc kéo thanh trượt chiều cao <code>H</code> từ <code>1 mm</code> tới <code>9 mm</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Chia theo số xu Bạc ★',
          title: 'Xét s = 0, 1, 2 và đếm vị trí đặt xu Bạc',
          bodyHtml: `
            <p>Gọi <code>g</code> là số xu Vàng (1 mm), <code>s</code> là số xu Bạc (3 mm). Ta có <span class="m-inline">g + 3s = 8</span> với <span class="m-inline">g, s ≥ 0</span>:</p>
            <ul>
              <li><b>TH1 (<code>s = 0, g = 8</code>):</b> Cả 8 đồng đều là xu Vàng → Có <b>1</b> cách duy nhất.</li>
              <li><b>TH2 (<code>s = 1, g = 5</code>):</b> Tổng cộng có <code>6</code> đồng xu; chọn 1 trong 6 vị trí để đặt đồng xu Bạc → Có <span class="m-inline">${binom(6, 1)} = <b>6</b></span> cách.</li>
              <li><b>TH3 (<code>s = 2, g = 2</code>):</b> Tổng cộng có <code>4</code> đồng xu; chọn 2 trong 4 vị trí để đặt 2 đồng xu Bạc → Có <span class="m-inline">${binom(4, 2)} = ${frac('4 × 3', '2')} = <b>6</b></span> cách.</li>
            </ul>
            <p>Cộng ba trường hợp rời nhau: <span class="m-inline">1 + 6 + 6 = <b>13 cách</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Quy hoạch động 1 chiều',
          title: 'Công thức truy hồi F(h) = F(h − 1) + F(h − 3)',
          bodyHtml: `
            <p>Gọi <code>F(h)</code> là số cách xếp cột xu cao <code>h</code> mm. Ta có cơ sở: <code>F(0) = 1</code>, <code>F(1) = 1</code> (V), <code>F(2) = 1</code> (VV). Với mọi <code>h ≥ 3</code>, xét đồng xu nằm trên cùng:</p>
            <div class="math-block">F(h) = F(h − 1) + F(h − 3)</div>
            <p>Tính nhẩm tuần tự: <code>F(3) = 1+1 = 2</code>; <code>F(4) = 2+1 = 3</code>; <code>F(5) = 3+1 = 4</code>; <code>F(6) = 4+2 = 6</code>; <code>F(7) = 6+3 = 9</code>; <code>F(8) = 9+4 = <b>13</b></code>.</p>
          `
        },
        {
          tab: 'Cách 3: Liệt kê trực quan mã hóa',
          title: 'Kiểm chứng không trùng lặp bằng ký hiệu V (1) và B (3)',
          bodyHtml: `
            <p>Viết chuỗi độ dày từ dưới lên trên: <code>11111111</code> (1 chuỗi); 6 vị trí dịch chữ số <code>3</code> trong <code>311111 → 111113</code> (6 chuỗi); và 6 hoán vị của hai số 3, hai số 1: <code>3311, 3131, 3113, 1331, 1313, 1133</code> (6 chuỗi) → Đúng <b>13 cách</b>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2026 AMC 8 • Problem 18): Biểu Diễn 60 Thành Tổng Các Số Lẻ Liên Tiếp',
        exam: '2026 AMC 8 • Problem 18',
        contestRegion: 'us',
        contestYear: 2026,
        statementHtml: `
          <p><b>[Đề chính thức 2026 AMC 8 – Câu 18]:</b></p>
          <p>Có bao nhiêu cách viết số <code>60</code> thành tổng của <b>hai hay nhiều số nguyên dương lẻ liên tiếp</b> được sắp xếp theo thứ tự tăng dần?</p>
        `,
        answerPlaceholder: 'Nhập số cách biểu diễn...',
        acceptedAnswers: ['2', '2 cach', '2 cách'],
        finalAnswerHtml: `Đáp số Đề 2: <b>2 cách</b> — đó là <code>29 + 31 = 60</code> (2 số hạng) và <code>5 + 7 + 9 + 11 + 13 + 15 = 60</code> (6 số hạng).`,
        solutionHtml: `
          <p><b>Bước 1 (Tính chẵn lẻ của số số hạng <code>k</code>):</b> Vì tổng bằng <code>60</code> là số CHẴN, mà mỗi số hạng đều là số LẺ, nên số lượng số hạng <code>k</code> bắt buộc phải là <b>số CHẴN</b> (<code>k ≥ 2</code>).</p>
          <p><b>Bước 2 (Dùng trung bình cộng của dãy cách đều):</b> Trung bình cộng của một số CHẴN các số lẻ liên tiếp luôn là một <b>số nguyên CHẴN</b> <code>m</code> (nằm chính giữa hai số lẻ trung tâm), và tổng dãy bằng <span class="m-inline">k × m = 60</span>. Ngoài ra, số lẻ đầu tiên của dãy là <span class="m-inline">m − (k − 1) ≥ 1 ⇔ m ≥ k</span>.</p>
          <p><b>Bước 3 (Thử các cặp tích chẵn × chẵn = 60 với <code>m ≥ k</code>):</b><br/>
          • <code>k = 2 ⇒ m = 30</code> (chẵn, <code>30 ≥ 2</code> ✓): Dãy là <b>29 + 31 = 60</b>.<br/>
          • <code>k = 4 ⇒ m = 15</code> (15 là số lẻ → 4 số bao quanh 15 sẽ là <code>12, 14, 16, 18</code> toàn số chẵn, loại!).<br/>
          • <code>k = 6 ⇒ m = 10</code> (chẵn, <code>10 ≥ 6</code> ✓): Dãy là <b>5 + 7 + 9 + 11 + 13 + 15 = 60</b>.<br/>
          Vậy có đúng <b>2 cách</b>.</p>
        `
      },
      exam3: {
        title: 'Đề 3 (2025 AMC 8 • Problem 16): Chọn 10 Số Từ Hai Hàng Không Chênh Nhau 10',
        exam: '2025 AMC 8 • Problem 16',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 8 – Câu 16]:</b></p>
          <p>Người ta chọn ra <code>5</code> số nguyên phân biệt từ tập <code>{1, 2, ..., 10}</code> và <code>5</code> số nguyên phân biệt từ tập <code>{11, 12, ..., 20}</code> sao cho <b>không có hai số nào được chọn hơn kém nhau đúng <code>10</code> đơn vị</b>.</p>
          <p><b>Câu hỏi:</b> Tổng của cả <code>10</code> số được chọn bằng bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập tổng của 10 số được chọn...',
        acceptedAnswers: ['105'],
        finalAnswerHtml: `Đáp số Đề 3: <b>105</b> (Bất biến hoàn toàn không phụ thuộc vào việc chọn 5 cột nào!).`,
        solutionHtml: `
          <p><b>Bước 1 (Xếp bảng 2 hàng × 10 cột):</b> Ghép các số hơn kém nhau 10 vào cùng một cột: cột 1 là <code>(1, 11)</code>, cột 2 là <code>(2, 12)</code>, ..., cột 10 là <code>(10, 20)</code>.</p>
          <p><b>Bước 2 (Phát hiện bất biến chọn cột):</b> Vì không được chọn 2 số cùng một cột, mà cần chọn tổng cộng <code>5 + 5 = 10</code> số trên đúng <code>10</code> cột, nên <b>mỗi cột từ 1 đến 10 phải có ĐÚNG 1 số được chọn</b>!</p>
          <p><b>Bước 3 (Tính tổng cực nhanh):</b> Ở cột thứ <code>k</code>, nếu chọn hàng trên ta được <code>k</code>; nếu chọn hàng dưới ta được <code>k + 10</code> (tăng thêm đúng <code>+10</code>). Vì có đúng <code>5</code> cột chọn hàng dưới nên tổng luôn cố định bằng:</p>
          <div class="math-block">S = (1 + 2 + ··· + 10) + 5 × 10 = 55 + 50 = <b>105</b></div>
        `
      }
    },

    // =========================================================================
    // LỚP 7 — DẠNG 7 (ID: 207)
    // =========================================================================
    {
      id: 207,
      code: 'L7 • Dạng 7',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 3,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2024,
      exam: '2024 AMC 8 • Problem 24',
      topic: 'Dạng 7: Hình học Bù trừ & Tự đồng dạng',
      shortTitle: 'Tranh Kính Hai Đỉnh Núi',
      title: 'Lớp 7 – Dạng 7 (2024 AMC 8 Câu 24): Bức Tranh Kính Màu Hai Ngọn Núi Chồng Lấn',
      vizId: 'g7_mountains',
      vizTitle: 'Mô Hình Kéo Trượt Hai Đỉnh Núi 8 ft & 12 ft — Bù Trừ Diện Tích 8² + 12² − h²',
      statementHtml: `
        <p><b>[Đề chính thức 2024 AMC 8 – Câu 24]:</b></p>
        <p>Jean ghép một bức tranh kính màu có hình dáng <b>hai ngọn núi</b> đặt chung trên một đường chân trời nằm ngang. Đỉnh núi thứ nhất cao <code>8 ft</code>, đỉnh núi thứ hai cao <code>12 ft</code>. Mỗi đỉnh núi tạo thành một góc vuông <code>90°</code>, và các sườn núi thẳng đều tạo góc <code>45°</code> so với mặt đất.</p>
        <p>Biết tổng diện tích toàn bộ bức tranh kính là <b><code>183 ft²</code></b>, và hai sườn núi ở giữa giao nhau tại một điểm thung lũng nằm cao <b><code>h ft</code></b> so với mặt đất. <b>Tìm giá trị của <code>h</code>!</b></p>
      `,
      answerPlaceholder: 'Nhập độ cao giao điểm h (theo ft)...',
      acceptedAnswers: ['5', '5 ft'],
      hintHtml: `<b>Gợi ý Socratic:</b> Một tam giác vuông cân có đỉnh 90° ở trên và hai góc đáy 45°, nếu chiều cao là <code>H</code> thì cạnh đáy dưới mặt đất dài bao nhiêu? Diện tích của nó tính theo <code>H</code> đẹp đến bất ngờ như thế nào? Và phần hai ngọn núi đè lên nhau có hình gì?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy tính sai diện tích tam giác vuông cân theo đường cao</div>Nhiều học sinh nhầm diện tích tam giác vuông cân cao <code>H</code> là <span class="m-inline">${frac('1','2')}H²</span>! Thực tế đường cao chia tam giác thành 2 tam giác vuông cân nhỏ cạnh <code>H</code> nên đáy dài <code>2H</code>, diện tích phải bằng đúng <b>H²</b>!`,
      finalAnswerHtml: `Đáp số: <b>h = 5</b> (ft) — vì <code>8² + 12² − h² = 64 + 144 − h² = 183 ⇒ h² = 25 ⇒ h = 5</code>.`,
      thinkingHtml: `
        <ol>
          <li><b>Khám phá công thức vàng <code>S = H²</code>:</b> Hạ đường cao <code>H</code> từ đỉnh vuông 90° xuống mặt đất, ta được hai tam giác vuông cân 45°–45°–90° ghép lưng vào nhau ⇒ Cạnh đáy = <code>2H</code> ⇒ Diện tích = <span class="m-inline">${frac('1','2')} × 2H × H = <b>H²</b></span>!</li>
          <li><b>Nhận diện phần giao nhau (Overlap):</b> Sườn phải của núi 1 dốc xuống 45° và sườn trái của núi 2 dốc lên 45° cắt nhau tại độ cao <code>h</code> cũng tạo thành góc vuông 90° ở đỉnh giao! Vậy miền chồng lấn chính là một "ngọn núi con" đồng dạng cao <code>h</code>, có diện tích đúng bằng <b>h²</b>!</li>
          <li><b>Áp dụng Nguyên lý Bù trừ Diện tích:</b> Diện tích hợp = Núi 1 + Núi 2 − Miền giao!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Tư duy Bù trừ Hình học (Geometric PIE):</b> Công thức tập hợp <span class="m-inline">|A ∪ B| = |A| + |B| − |A ∩ B|</span> không chỉ dùng để đếm học sinh trong CLB mà còn là "chìa khóa vạn năng" giải các câu Hình học câu 20–25 của AMC 8, Kangaroo và SASMO!</p>
      `,
      vizGuideHtml: `Bấm từng bước để thấy 2 ngọn núi tách rời (<code>64 + 144 = 208</code>) rồi trượt lại chồng khít nhau tới khi diện tích hợp đạt <code>183 ft²</code>, hoặc tự kéo thanh trượt khoảng cách giữa hai đỉnh núi.`,
      solutions: [
        {
          tab: 'Cách 1: Bù trừ tự đồng dạng ★',
          title: 'Lời giải 15 giây bằng tính chất diện tích S = H²',
          bodyHtml: `
            <p>Mọi tam giác có góc đỉnh <code>90°</code> và hai góc đáy <code>45°</code> với chiều cao <code>H</code> đều có cạnh đáy bằng <code>2H</code>, nên diện tích bằng <span class="m-inline">S = ${frac('1','2')}(2H)·H = H²</span>.</p>
            <ul>
              <li>Diện tích ngọn núi thứ nhất (cao 8): <span class="m-inline">S₁ = 8² = 64 ft²</span>.</li>
              <li>Diện tích ngọn núi thứ hai (cao 12): <span class="m-inline">S₂ = 12² = 144 ft²</span>.</li>
              <li>Phần chồng lấn của hai ngọn núi cũng là một tam giác vuông cân có góc đáy 45° và đỉnh giao cao <code>h</code>, nên diện tích phần giao là <span class="m-inline">S<sub>giao</sub> = h²</span>.</li>
            </ul>
            <div class="math-block">S<sub>hợp</sub> = S₁ + S₂ − S<sub>giao</sub> &nbsp;⇒&nbsp; 183 = 64 + 144 − h² &nbsp;⇒&nbsp; h² = 208 − 183 = 25 &nbsp;⇒&nbsp; <b>h = 5</b></div>
          `
        },
        {
          tab: 'Cách 2: Tọa độ đường thẳng 45°',
          title: 'Phương pháp giải tích kiểm chứng khoảng cách chân núi',
          bodyHtml: `
            <p>Đặt chân bên trái của núi 1 tại gốc tọa độ <code>x = 0</code>: núi 1 trải từ <code>0</code> đến <code>16</code> (đỉnh tại <code>x = 8</code>), sườn phải có phương trình <span class="m-inline">y = 16 − x</span>. Giả sử chân trái của núi 2 đặt tại <span class="m-inline">x = a</span> (<code>a &lt; 16</code>): sườn trái núi 2 có phương trình <span class="m-inline">y = x − a</span>.</p>
            <p>Giao điểm hai sườn có tung độ <span class="m-inline">h = ${frac('16 − a', '2')}</span>, suy ra độ dài đáy phần chồng lấn là <span class="m-inline">16 − a = 2h</span>, diện tích chồng lấn là <span class="m-inline">${frac('1','2')}(2h)h = h²</span> ⇒ <span class="m-inline">h = 5</span> (ứng với hai chân núi chồng nhau một đoạn <code>2h = 10 ft</code>).</p>
          `
        },
        {
          tab: 'Cách 3: Ghép hình vuông chéo',
          title: 'Lật đối xứng qua mặt đất thành hai hình vuông đặt nghiêng',
          bodyHtml: `
            <p>Nếu lấy đối xứng cả bức tranh qua mặt đất, mỗi ngọn núi cao <code>H</code> hợp với ảnh của nó tạo thành một hình vuông đặt nghiêng có đường chéo <code>2H</code>, tức cạnh <span class="m-inline">H√2</span> và diện tích <span class="m-inline">2H²</span>. Phần giao cũng tạo thành hình vuông nghiêng diện tích <span class="m-inline">2h²</span>. Do đó <span class="m-inline">2(183) = 2(64) + 2(144) − 2h² ⇒ h = 5</span>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2024 AMC 8 • Problem 18): Ba Đường Tròn Đồng Tâm & Góc Ở Tâm Cân Bằng Diện Tích',
        exam: '2024 AMC 8 • Problem 18',
        contestRegion: 'us',
        contestYear: 2024,
        statementHtml: `
          <p><b>[Đề chính thức 2024 AMC 8 – Câu 18]:</b></p>
          <p>Ba đường tròn đồng tâm <code>O</code> có bán kính lần lượt là <code>1</code>, <code>2</code> và <code>3</code>. Hai điểm <code>B, C</code> nằm trên đường tròn lớn nhất. Toàn bộ hình vành khăn nằm giữa hai đường tròn nhỏ (<code>1 ≤ r ≤ 2</code>) được tô đậm, đồng thời phần hình quạt vành khăn giữa hai đường tròn lớn (<code>2 ≤ r ≤ 3</code>) giới hạn bởi góc ở tâm <code>∠BOC</code> (nhỏ hơn 180°) cũng được tô đậm.</p>
          <p><b>Câu hỏi:</b> Biết tổng diện tích phần tô đậm bằng đúng tổng diện tích phần không tô đậm bên trong đường tròn bán kính <code>3</code>, tính số đo góc <code>∠BOC</code> (theo đơn vị độ)!</p>
        `,
        answerPlaceholder: 'Nhập số đo độ của góc BOC (ví dụ: 108)...',
        acceptedAnswers: ['108', '108 do', '108 độ', '108°'],
        finalAnswerHtml: `Đáp số Đề 2: <b>108°</b> (<code>3π + (θ/360°)·5π = 4.5π ⇒ θ = 108°</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Diện tích mục tiêu):</b> Hình tròn lớn bán kính 3 có diện tích <span class="m-inline">9π</span>. Vì phần tô đậm bằng phần trắng nên phần tô đậm chiếm đúng một nửa: <span class="m-inline">S<sub>đậm</sub> = 4.5π</span>.</p>
          <p><b>Bước 2 (Tách 2 miền tô đậm rời nhau):</b><br/>
          • Vành khăn trong (giữa r=1 và r=2): <span class="m-inline">π(2² − 1²) = 3π</span>.<br/>
          • Vành khăn ngoài đầy đủ (giữa r=2 và r=3) có diện tích <span class="m-inline">π(3² − 2²) = 5π</span>; phần hình quạt chắn góc <code>θ = ∠BOC</code> có diện tích <span class="m-inline">${frac('θ', '360°')} × 5π</span>.</p>
          <p><b>Bước 3 (Giải phương trình):</b> <span class="m-inline">3π + ${frac('θ','360°')}·5π = 4.5π ⇒ ${frac('5θ','360°')} = 1.5 ⇒ θ = ${frac('1.5 × 360°','5')} = <b>108°</b></span>.</p>
        `
      },
      exam3: {
        title: 'Đề 3 (2025 AMC 8 • Problem 10): Quay Hình Chữ Nhật 5×3 Quanh Trung Điểm Cạnh Dài',
        exam: '2025 AMC 8 • Problem 10',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 8 – Câu 10]:</b></p>
          <p>Cho hình chữ nhật <code>ABCD</code> có các cạnh <code>AB = 5 inch</code> và <code>AD = 3 inch</code>. Người ta quay hình chữ nhật <code>ABCD</code> một góc <code>90°</code> theo chiều kim đồng hồ quanh <b>trung điểm <code>M</code> của cạnh <code>DC</code></b> để thu được hình chữ nhật thứ hai.</p>
          <p><b>Câu hỏi:</b> Tính tổng diện tích (theo <code>inch²</code>) của miền mặt phẳng được phủ bởi hai hình chữ nhật chồng lên nhau đó!</p>
        `,
        answerPlaceholder: 'Nhập tổng diện tích (ví dụ: 23.75 hoặc 95/4)...',
        acceptedAnswers: ['23.75', '23,75', '95/4'],
        finalAnswerHtml: `Đáp số Đề 3: <b>23.75 inch²</b> (hay <code>95/4</code>: <code>15 + 15 − 2.5² = 30 − 6.25 = 23.75</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Đặt hệ tọa độ tại tâm quay M):</b> Cạnh <code>DC = AB = 5</code> nên đặt trung điểm <code>M(0, 0)</code> làm gốc tọa độ: hình chữ nhật gốc <code>ABCD</code> chiếm miền <span class="m-inline">−2.5 ≤ x ≤ 2.5</span> và <span class="m-inline">0 ≤ y ≤ 3</span> (diện tích <span class="m-inline">5 × 3 = 15</span>).</p>
          <p><b>Bước 2 (Tìm miền hình chữ nhật sau khi quay 90° chiều kim đồng hồ):</b> Phép quay 90° chiều kim đồng hồ biến điểm <span class="m-inline">(x, y) ↦ (y, −x)</span>. Do đó hình chữ nhật thứ hai chiếm miền <span class="m-inline">0 ≤ x' ≤ 3</span> và <span class="m-inline">−2.5 ≤ y' ≤ 2.5</span> (diện tích <code>15</code>).</p>
          <p><b>Bước 3 (Tính phần giao &amp; Bù trừ):</b> Giao của hai miền là <span class="m-inline">x ∈ [0, 2.5]</span> và <span class="m-inline">y ∈ [0, 2.5]</span> — chính là một hình vuông cạnh <code>2.5</code> có diện tích <span class="m-inline">2.5² = 6.25</span>. Vậy tổng diện tích được phủ bằng <span class="m-inline">15 + 15 − 6.25 = <b>23.75</b></span>.</p>
        `
      }
    },

    // =========================================================================
    // LỚP 7 — DẠNG 8 (ID: 208)
    // =========================================================================
    {
      id: 208,
      code: 'L7 • Dạng 8',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 3,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      exam: '2025 AMC 8 • Problem 20',
      topic: 'Dạng 8: Chuỗi tự đồng dạng & Bất biến tỉ lệ',
      shortTitle: 'Chia Tảng Phô Mai Vô Hạn',
      title: 'Lớp 7 – Dạng 8 (2025 AMC 8 Câu 20): Ba Bạn Chia Đôi Phần Phô Mai Còn Lại Tới Vô Hạn',
      vizId: 'g7_infcheese',
      vizTitle: 'Mô Hình Cắt Đôi Khối Phô Mai Tự Đồng Dạng — Tỉ Lệ Bất Biến 4 : 2 : 1 → 4/7',
      statementHtml: `
        <p><b>[Đề chính thức 2025 AMC 8 – Câu 20]:</b></p>
        <p>Sarika, Dev và Rajiv cùng chia nhau một tảng phô mai lớn theo lượt xoay vòng: đầu tiên <b>Sarika</b> cắt ăn một nửa tảng phô mai; tiếp theo <b>Dev</b> cắt ăn một nửa của phần còn lại; rồi <b>Rajiv</b> cắt ăn một nửa của phần còn lại; sau đó lại đến lượt <b>Sarika</b> cắt ăn một nửa phần còn lại, và cứ lặp lại mãi cho tới khi phần thừa nhỏ đến mức không còn gì.</p>
        <p><b>Câu hỏi:</b> Tổng cộng Sarika đã ăn <b>bao nhiêu phần</b> của tảng phô mai ban đầu? <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập phân số tối giản (ví dụ: 4/7)...',
      acceptedAnswers: ['4/7'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đừng vội cộng vô số phân số! Chỉ xét riêng trong <b>vòng đầu tiên</b> gồm 3 lượt (Sarika ăn <code>1/2</code>, Dev ăn <code>1/4</code>, Rajiv ăn <code>1/8</code>): phần ăn của Sarika gấp mấy lần Dev và gấp mấy lần Rajiv? Tỉ lệ này ở vòng thứ 2, thứ 3 có thay đổi không?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy cộng dừng non hoặc nhầm mẫu số</div>Một số bạn chỉ lấy vòng 1 là <code>1/2 + 1/16 ≈ 9/16</code> hoặc chia nhầm cho <code>8</code> thay vì tổng số phần <code>4 + 2 + 1 = 7</code> của cả ba bạn!`,
      finalAnswerHtml: `Đáp số: <b>4/7</b> tảng phô mai (Sarika ăn <code>4/7</code>, Dev ăn <code>2/7</code>, Rajiv ăn <code>1/7</code>; tổng đúng bằng <code>1</code>).`,
      thinkingHtml: `
        <ol>
          <li><b>Tuyệt chiêu Tỉ lệ Bất biến không cần Giải tích:</b> Ở mọi vòng 3 lượt liên tiếp, Sarika luôn nhận gấp đôi Dev, và Dev luôn nhận gấp đôi Rajiv → Tỉ lệ phần ăn luôn là <b>4 : 2 : 1</b>! Khi toàn bộ chiếc bánh (<code>100%</code>) được ăn hết sạch ở giới hạn, Sarika bắt buộc chiếm đúng <code>4</code> phần trên tổng số <code>4 + 2 + 1 = 7</code> phần!</li>
          <li><b>Tư duy Tự đồng dạng (Đệ quy):</b> Sau 3 lượt đầu tiên, mẩu phô mai còn lại đúng bằng <span class="m-inline">${frac('1','8')}</span> tảng ban đầu và trò chơi khởi động lại y hệt từ đầu với Sarika đi trước!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng tức thì cho <code>k</code> người chơi:</b> Nếu có <code>4</code> người xoay vòng cắt một nửa, tỉ lệ là <code>8 : 4 : 2 : 1</code> nên người đầu tiên ăn đúng <span class="m-inline">${frac('8','8+4+2+1')} = ${frac('8','15')}</span>! Tổng quát cho <code>k</code> người, người đi đầu luôn ăn <span class="m-inline">${frac('2<sup>k−1</sup>', '2<sup>k</sup> − 1')}</span> tảng bánh!</p>
      `,
      vizGuideHtml: `Bấm <b>▶ Bước tiếp theo</b> để xem khối vuông phô mai được chia đôi chậm rãi qua từng lượt của Sarika (xanh lá), Dev (xanh dương) và Rajiv (tím), đối chiếu thanh tỉ lệ hội tụ sát nút vào vạch <code>4/7</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Tỉ lệ bất biến 4:2:1 ★',
          title: 'Lời giải chuẩn tư duy Lớp 7 — Không cần công thức chuỗi vô hạn',
          bodyHtml: `
            <p>Trong vòng 1: Sarika ăn <span class="m-inline">${frac('1','2')} = ${frac('4','8')}</span>, Dev ăn <span class="m-inline">${frac('1','4')} = ${frac('2','8')}</span>, Rajiv ăn <span class="m-inline">${frac('1','8')}</span>. Tỉ lệ lượng phô mai 3 bạn ăn trong vòng 1 là <b>4 : 2 : 1</b>.</p>
            <p>Ở vòng 2, vòng 3, ..., quy luật mỗi người ăn một nửa phần trước đó giữ nguyên nên tỉ lệ giữa ba bạn trong mọi vòng luôn là <b>4 : 2 : 1</b>. Khi ăn hết toàn bộ tảng phô mai (tổng bằng 1), phần của Sarika bằng:</p>
            <div class="math-block">S<sub>Sarika</sub> = ${frac('4', '4 + 2 + 1')} = <b>${frac('4', '7')}</b></div>
          `
        },
        {
          tab: 'Cách 2: Phương trình Tự đồng dạng',
          title: 'Đặt ẩn S cho trạng thái lặp lại trên mẩu 1/8 còn lại',
          bodyHtml: `
            <p>Gọi <code>S</code> là phân số tảng phô mai Sarika ăn được khi cô ấy là người cắt đầu tiên. Ở lượt 1, Sarika ăn <span class="m-inline">${frac('1','2')}</span>. Sau lượt Dev (<span class="m-inline">${frac('1','4')}</span>) và Rajiv (<span class="m-inline">${frac('1','8')}</span>), phần phô mai còn lại bằng <span class="m-inline">${frac('1','8')}</span> tảng gốc, và Sarika lại đóng vai người cắt đầu tiên trên mẩu <span class="m-inline">${frac('1','8')}</span> này (cô sẽ ăn được <span class="m-inline">${frac('1','8')}S</span> nữa):</p>
            <div class="math-block">S = ${frac('1','2')} + ${frac('1','8')}S &nbsp;⇔&nbsp; ${frac('7','8')}S = ${frac('1','2')} &nbsp;⇒&nbsp; S = ${frac('1','2')} × ${frac('8','7')} = <b>${frac('4','7')}</b></div>
          `
        },
        {
          tab: 'Cách 3: Cấp số nhân lùi vô hạn',
          title: 'Tổng chuỗi hình học công bội q = 1/8',
          bodyHtml: `
            <p>Các phần Sarika ăn qua từng vòng lập thành cấp số nhân lùi vô hạn với số hạng đầu <span class="m-inline">u₁ = ${frac('1','2')}</span> và công bội <span class="m-inline">q = (${frac('1','2')})³ = ${frac('1','8')}</span>:</p>
            <div class="math-block">S = ${frac('1','2')} + ${frac('1','16')} + ${frac('1','128')} + ··· = ${frac('u₁', '1 − q')} = ${frac('1/2', '1 − 1/8')} = <b>${frac('4','7')}</b></div>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2025 AMC 8 • Problem 18): Tỉ Lệ Đồng Dạng Giữa Đường Tròn & Hình Vuông Nội Tiếp',
        exam: '2025 AMC 8 • Problem 18',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 8 – Câu 18]:</b></p>
          <p>Toàn bộ miền nằm giữa một đường tròn bán kính <code>1</code> và hình vuông nội tiếp của nó được tô đậm. Xét một đường tròn thứ hai có bán kính <code>R</code>; người ta chỉ tô đậm đúng <b>một phần tư (<code>1/4</code>)</b> miền nằm giữa đường tròn thứ hai và hình vuông nội tiếp của nó.</p>
          <p><b>Câu hỏi:</b> Biết hai phần tô đậm ở hai hình có diện tích bằng nhau, tìm bán kính <code>R</code>!</p>
        `,
        answerPlaceholder: 'Nhập giá trị bán kính R...',
        acceptedAnswers: ['2', 'r=2', 'r = 2'],
        finalAnswerHtml: `Đáp số Đề 2: <b>R = 2</b> (Nhờ tỉ số diện tích hai hình đồng dạng bằng bình phương tỉ số đồng dạng <code>R²</code>!).`,
        solutionHtml: `
          <p><b>Cách siêu tốc bằng Tỉ số đồng dạng (không cần tính diện tích hình vuông!):</b> Gọi diện tích miền vành trăng khuyết ở hình tròn bán kính <code>1</code> là <span class="m-inline">S₁</span> (thực tế <span class="m-inline">S₁ = π − 2</span>). Khi phóng to toàn bộ hình lên gấp <code>R</code> lần, mọi diện tích đều nhân lên gấp <b>R²</b> lần!</p>
          <p>Do đó toàn bộ miền giữa đường tròn bán kính <code>R</code> và hình vuông nội tiếp là <span class="m-inline">R²·S₁</span>. Một phần tư miền đó bằng <span class="m-inline">${frac('1','4')}R²·S₁</span>. Cho bằng <span class="m-inline">S₁</span> ta rút gọn ngay: <span class="m-inline">${frac('1','4')}R² = 1 ⇒ R² = 4 ⇒ <b>R = 2</b></span>.</p>
        `
      },
      exam3: {
        title: 'Đề 3 (2025 AMC 8 • Problem 19): Hai Xe Ô Tô Gặp Nhau Trên Đường 3 Chặng Tốc Độ',
        exam: '2025 AMC 8 • Problem 19',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 8 – Câu 19]:</b></p>
          <p>Hai thị trấn <code>A</code> và <code>B</code> nối với nhau bởi con đường thẳng dài <code>15 dặm</code>, chia làm 3 đoạn dài <code>5 dặm</code> có giới hạn tốc độ như sau: từ dặm 0 đến dặm 5 là <code>25 mph</code>; từ dặm 5 đến dặm 10 là <code>40 mph</code>; từ dặm 10 đến dặm 15 là <code>20 mph</code>.</p>
          <p>Hai xe xuất phát cùng một lúc: Xe 1 đi từ <code>A → B</code> và Xe 2 đi từ <code>B → A</code>, luôn chạy đúng tốc độ giới hạn của đoạn đường đang đi. <b>Hỏi hai xe gặp nhau tại vị trí cách <code>A</code> bao nhiêu dặm?</b></p>
        `,
        answerPlaceholder: 'Nhập khoảng cách từ A tới điểm gặp (ví dụ: 8.5)...',
        acceptedAnswers: ['8.5', '8,5', '17/2'],
        finalAnswerHtml: `Đáp số Đề 3: Cách A đúng <b>8.5 dặm</b> (hay <code>17/2</code> dặm).`,
        solutionHtml: `
          <p><b>Bước 1 (Tính mốc thời gian hết đoạn biên 5 dặm đầu của mỗi xe):</b><br/>
          • Xe 1 đi đoạn 0→5 dặm với tốc độ 25 mph hết <span class="m-inline">${frac('5','25')} = ${frac('1','5')} giờ = 12 phút</span>.<br/>
          • Xe 2 đi đoạn 15→10 dặm với tốc độ 20 mph hết <span class="m-inline">${frac('5','20')} = ${frac('1','4')} giờ = 15 phút</span>.</p>
          <p><b>Bước 2 (Đồng bộ hai xe tại thời điểm phút thứ 15):</b> Đúng lúc <code>t = 15 phút</code>, Xe 2 vừa chạm mốc <b>dặm 10</b>. Trong khi đó Xe 1 đã qua mốc dặm 5 từ phút 12 và chạy thêm <code>3 phút</code> (<span class="m-inline">${frac('3','60')} giờ</span>) ở tốc độ 40 mph được <span class="m-inline">40 × ${frac('3','60')} = 2 dặm</span>, nên Xe 1 đang ở <b>dặm 7</b>.</p>
          <p><b>Bước 3 (Đối xứng tốc độ ở đoạn giữa):</b> Từ phút 15 trở đi, cả hai xe đều chạy trong chặng giữa với <b>cùng tốc độ 40 mph</b> ngược chiều nhau từ dặm 7 và dặm 10 ⇒ Chúng gặp nhau chính xác tại trung điểm <span class="m-inline">${frac('7 + 10', '2')} = <b>8.5 dặm</b></span> cách A!</p>
        `
      }
    },

    // =========================================================================
    // LỚP 8 — DẠNG 7 (ID: 307)
    // =========================================================================
    {
      id: 307,
      code: 'L8 • Dạng 7',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      exam: '2025 AMC 10A • Problem 12',
      topic: 'Dạng 7: Đếm phân hoạch giao tập hợp & Phần tử bản lề',
      shortTitle: 'Mật Khẩu 4 Số Chẵn – Nguyên Tố',
      title: 'Lớp 8 – Dạng 7 (2025 AMC 10A Câu 12): Đếm Mật Khẩu 4 Chữ Số Có Đúng 1 Chẵn & 1 Nguyên Tố',
      vizId: 'g8_passcode',
      vizTitle: 'Sơ Đồ Phân Hoạch 9 Chữ Số Qua Bản Lề "2" & Cây Lắp Ghép 464 Mật Khẩu',
      statementHtml: `
        <p><b>[Đề chính thức 2025 AMC 10A – Câu 12]:</b></p>
        <p>Carlos sử dụng mật khẩu gồm <code>4 chữ số</code> để mở khóa máy tính, trong đó <b>không có chữ số <code>0</code></b>. Mật khẩu của anh thỏa mãn đồng thời hai tính chất: có <b>đúng một chữ số là số chẵn</b>, và có <b>đúng một chữ số là số nguyên tố</b> <i>(chữ số chẵn và chữ số nguyên tố này có thể trùng nhau hoặc khác nhau)</i>.</p>
        <p><b>Câu hỏi:</b> Hỏi có tất cả bao nhiêu mật khẩu gồm 4 chữ số thỏa mãn điều kiện trên?</p>
      `,
      answerPlaceholder: 'Nhập tổng số mật khẩu hợp lệ...',
      acceptedAnswers: ['464'],
      hintHtml: `<b>Gợi ý Socratic:</b> Trong tập <code>{1, 2, 3, 4, 5, 6, 7, 8, 9}</code>, chữ số nào vừa là số CHẴN vừa là số NGUYÊN TỐ? Hãy chia bài toán làm 2 trường hợp hoàn toàn rời nhau: (1) Mật khẩu có chứa chữ số <code>2</code>, và (2) Mật khẩu không chứa chữ số <code>2</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên phần tử giao "2" hoặc đếm sót chữ số nền {1, 9}</div>Nhiều thí sinh quên rằng <code>2</code> đóng cả hai vai trò cùng lúc (bỏ sót 32 mã), hoặc nhầm số <code>1</code> là số nguyên tố / số <code>9</code> là số nguyên tố! Tập chữ số "trung lập" (lẻ và không nguyên tố) chỉ có đúng hai số là <b>{1, 9}</b>.`,
      finalAnswerHtml: `Đáp số: <b>464 mật khẩu</b> (<code>32</code> mật khẩu dùng chữ số <code>2</code> + <code>432</code> mật khẩu dùng 1 chẵn hợp số và 1 nguyên tố lẻ).`,
      thinkingHtml: `
        <ol>
          <li><b>Phân hoạch tập chữ số <code>{1..9}</code> thành 4 rổ rời nhau:</b><br/>
          • Vừa Chẵn vừa Nguyên tố: <code>{2}</code> (1 số)<br/>
          • Chỉ Chẵn (không nguyên tố): <code>{4, 6, 8}</code> (3 số)<br/>
          • Chỉ Nguyên tố (lẻ): <code>{3, 5, 7}</code> (3 số)<br/>
          • Trung lập (không chẵn, không nguyên tố): <code>{1, 9}</code> (2 số).</li>
          <li><b>Chia để trị qua phần tử bản lề <code>2</code>:</b> Nếu dùng <code>2</code> thì chỉ được dùng đúng một số <code>2</code> và 3 ô kia bắt buộc lấy từ <code>{1, 9}</code>. Nếu không dùng <code>2</code> thì phải có 1 ô lấy từ <code>{4, 6, 8}</code>, 1 ô lấy từ <code>{3, 5, 7}</code> và 2 ô lấy từ <code>{1, 9}</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Liên hệ Quy hoạch động Chuyên Tin (Digit DP):</b> Bài toán này có thể giải tổng quát cho mật khẩu dài <code>L</code> chữ số bằng bảng trạng thái <code>dp[pos][cntEven][cntPrime]</code> với <code>cntEven, cntPrime ∈ {0, 1, 2+}</code> trong thời gian tuyến tính <b>O(L)</b>!</p>
      `,
      vizGuideHtml: `Bấm từng bước để xem 9 chữ số tự động bay vào 4 khay phân loại Venn, sau đó mở khóa nhánh Trường hợp 1 (<code>32 mã</code>) và nhánh Trường hợp 2 (<code>432 mã</code>) cùng các mã mẫu sinh trực tiếp.`,
      solutions: [
        {
          tab: 'Cách 1: Tách qua bản lề "2" ★',
          title: 'Phân hoạch 4 tập chữ số rời nhau — Không bao giờ đếm trùng',
          bodyHtml: `
            <p>Chia tập <code>{1..9}</code> thành 4 tập rời nhau: <span class="m-inline">A = {2}</span> (1 số), <span class="m-inline">E = {4, 6, 8}</span> (3 số chỉ chẵn), <span class="m-inline">P = {3, 5, 7}</span> (3 số chỉ nguyên tố), và <span class="m-inline">N = {1, 9}</span> (2 số trung lập).</p>
            <ul>
              <li><b>Trường hợp 1 (Có mặt chữ số <code>2</code>):</b> Vì <code>2</code> đã vừa chẵn vừa nguyên tố nên không thể có thêm bất kỳ chữ số nào thuộc <code>A, E, P</code> nữa. Chọn 1 trong 4 vị trí đặt chữ số <code>2</code> (<code>4</code> cách); 3 vị trí còn lại mỗi ô có <code>2</code> lựa chọn từ <code>{1, 9}</code> → Có <span class="m-inline">4 × 2³ = <b>32</b></span> mã.</li>
              <li><b>Trường hợp 2 (Không có chữ số <code>2</code>):</b> Chọn 1 trong 4 vị trí đặt số chỉ chẵn (<code>4</code> vị trí × <code>3</code> số thuộc <code>E</code>); chọn 1 trong 3 vị trí còn lại đặt số chỉ nguyên tố (<code>3</code> vị trí × <code>3</code> số thuộc <code>P</code>); 2 vị trí cuối mỗi ô có <code>2</code> lựa chọn từ <code>{1, 9}</code> → Có <span class="m-inline">(4 × 3) × (3 × 3) × 2² = 12 × 9 × 4 = <b>432</b></span> mã.</li>
            </ul>
            <p>Tổng số mật khẩu hợp lệ là <span class="m-inline">32 + 432 = <b>464</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Hàm sinh đa biến',
          title: 'Tìm hệ số của x¹y¹ trong khai triển (2 + xy + 3x + 3y)⁴',
          bodyHtml: `
            <p>Gán trọng số cho mỗi chữ số: <code>{1,9} → 1</code> (có 2 số); <code>{2} → xy</code> (1 số); <code>{4,6,8} → x</code> (3 số); <code>{3,5,7} → y</code> (3 số). Đa thức cho 1 ô là <span class="m-inline">f(x,y) = 2 + xy + 3x + 3y</span>.</p>
            <p>Trong <span class="m-inline">[f(x,y)]⁴</span>, hạng tử chứa <span class="m-inline">x¹y¹</span> sinh ra từ <span class="m-inline">${binom(4,1)}(xy)·2³ = 32xy</span> cộng với <span class="m-inline">${frac('4!','1!1!2!')}(3x)(3y)·2² = 12 × 9 × 4 xy = 432xy</span> → Hệ số của <span class="m-inline">xy</span> là <b>464</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Quy hoạch động trạng thái',
          title: 'Góc nhìn thuật toán cho bài toán đếm ràng buộc chữ số',
          bodyHtml: `
            <p>Xây dựng mảng <code>dp[k][e][p]</code> (số chuỗi dài <code>k</code> có <code>e</code> số chẵn và <code>p</code> số nguyên tố). Sau <code>k = 1</code>: <code>dp[1][0][0]=2, dp[1][1][0]=3, dp[1][0][1]=3, dp[1][1][1]=1</code>. Nhân chuyển trạng thái 4 bước cho ra chính xác <code>dp[4][1][1] = <b>464</b></code>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2025 AMC 8 • Problem 23): Số 4 Chữ Số Tận Cùng 99 Là Tích Của Hai Số Nguyên Tố',
        exam: '2025 AMC 8 • Problem 23',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 8 – Câu 23]:</b></p>
          <p>Có bao nhiêu số tự nhiên có <code>4 chữ số</code> thỏa mãn đồng thời cả ba tính chất sau?</p>
          <p>(I) Chữ số hàng chục và chữ số hàng đơn vị đều là <code>9</code>.<br/>
             (II) Số đó kém một số chính phương đúng <code>1</code> đơn vị.<br/>
             (III) Số đó là tích của <b>đúng hai số nguyên tố</b>.</p>
        `,
        answerPlaceholder: 'Nhập số lượng số có 4 chữ số thỏa mãn...',
        acceptedAnswers: ['1', '1 so', '1 số'],
        finalAnswerHtml: `Đáp số Đề 2: <b>1 số duy nhất</b> — đó là số <code>3599 = 60² − 1 = 59 × 61</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Kết hợp điều kiện I và II):</b> Số <code>N</code> có 4 chữ số tận cùng bằng <code>99</code> và <span class="m-inline">N = k² − 1 ⇒ k² = N + 1</span> phải có hai chữ số tận cùng là <code>00</code>! Vậy <code>k</code> phải chia hết cho <code>10</code>. Vì <span class="m-inline">1000 ≤ k² − 1 ≤ 9999</span> nên <span class="m-inline">k ∈ {40, 50, 60, 70, 80, 90}</span>.</p>
          <p><b>Bước 2 (Phân tích hiệu hai bình phương <span class="m-inline">N = (k − 1)(k + 1)</span>):</b> Để <code>N</code> là tích của đúng 2 số nguyên tố, cả hai thừa số <span class="m-inline">k − 1</span> và <span class="m-inline">k + 1</span> (đều lớn hơn 1) bắt buộc phải đồng thời là <b>cặp số nguyên tố sinh đôi</b>!<br/>
          • <code>k = 40</code>: <code>39 × 41</code> (39 chia hết cho 3, loại)<br/>
          • <code>k = 50</code>: <code>49 × 51</code> (49 = 7², 51 chia hết cho 3, loại)<br/>
          • <code>k = 60</code>: <code>59 × 61</code> (cả 59 và 61 đều nguyên tố ✓ → <code>N = 3599</code>)<br/>
          • <code>k = 70</code>: <code>69 × 71</code> (69 chia hết cho 3, loại)<br/>
          • <code>k = 80</code>: <code>79 × 81</code> (81 = 3⁴, loại)<br/>
          • <code>k = 90</code>: <code>89 × 91</code> (<b>Bẫy kinh điển:</b> <code>91 = 7 × 13</code> là hợp số, loại!).<br/>
          Vậy chỉ có duy nhất <b>1</b> số thỏa mãn!</p>
        `
      },
      exam3: {
        title: 'Đề 3 (2025 AMC 10A • Problem 3): Đếm Tam Giác Cân Cạnh Nguyên Có Cạnh Dài Nhất 2025',
        exam: '2025 AMC 10A • Problem 3',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 10A – Câu 3]:</b></p>
          <p>Có bao nhiêu tam giác cân (có diện tích dương) mà độ dài ba cạnh đều là các số nguyên dương, và cạnh dài nhất có độ dài đúng bằng <b><code>2025</code></b>? <i>(Hai tam giác có cùng bộ ba độ dài cạnh được tính là một)</i></p>
        `,
        answerPlaceholder: 'Nhập số lượng tam giác cân thỏa mãn...',
        acceptedAnswers: ['3037'],
        finalAnswerHtml: `Đáp số Đề 3: <b>3037 tam giác cân</b> (<code>2025</code> tam giác có hai cạnh bên 2025 + <code>1012</code> tam giác có đáy 2025 và cạnh bên từ 1013 đến 2024).`,
        solutionHtml: `
          <p><b>Bước 1 (Trường hợp hai cạnh bên bằng 2025):</b> Bộ ba cạnh là <code>(2025, 2025, b)</code> với cạnh dài nhất là 2025 nên <code>1 ≤ b ≤ 2025</code>. Mọi giá trị này đều thỏa mãn bất đẳng thức tam giác <span class="m-inline">2025 + 2025 &gt; b</span> ⇒ Có đúng <b>2025</b> tam giác (đã bao gồm tam giác đều <code>2025–2025–2025</code>).</p>
          <p><b>Bước 2 (Trường hợp cạnh đáy duy nhất dài 2025):</b> Bộ ba cạnh là <code>(a, a, 2025)</code> với <code>a &lt; 2025</code> (để không đếm trùng lại tam giác đều!). Điều kiện tạo thành tam giác có diện tích dương là <span class="m-inline">a + a &gt; 2025 ⇔ 2a ≥ 2026 ⇔ a ≥ 1013</span>.</p>
          <p>Vậy <code>a</code> nhận các giá trị nguyên từ <code>1013</code> đến <code>2024</code>, gồm <span class="m-inline">2024 − 1013 + 1 = <b>1012</b></span> tam giác. Cộng hai trường hợp rời nhau: <span class="m-inline">2025 + 1012 = <b>3037</b></span>.</p>
        `
      }
    },

    // =========================================================================
    // LỚP 8 — DẠNG 8 (ID: 308)
    // =========================================================================
    {
      id: 308,
      code: 'L8 • Dạng 8',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2026,
      exam: '2026 AMC 8 • Problem 22',
      topic: 'Dạng 8: Cực trị Tổ hợp & Trung vị của các Trung vị',
      shortTitle: 'Trung Vị Nhỏ Nhất Bảng 5×5',
      title: 'Lớp 8 – Dạng 8 (2026 AMC 8 Câu 22): Giá Trị Nhỏ Nhất Của Trung Vị Của 5 Trung Vị',
      vizId: 'g8_median25',
      vizTitle: 'Ma Trận 5×5 Sắp Thứ Tự & Góc Nén Cực Tiểu 3×3 (Thuật Toán Median of Medians)',
      statementHtml: `
        <p><b>[Đề chính thức 2026 AMC 8 – Câu 22]:</b></p>
        <p>Các số nguyên từ <code>1</code> đến <code>25</code> được chia một cách tùy ý thành <b>5 nhóm</b>, mỗi nhóm gồm đúng <b>5 số</b>. Người ta xác định số <b>trung vị</b> (số đứng thứ 3 khi xếp tăng dần) của từng nhóm. Gọi <code>M</code> là trung vị của 5 số trung vị đó.</p>
        <p><b>Câu hỏi:</b> Giá trị <b>nhỏ nhất có thể</b> của <code>M</code> bằng bao nhiêu?</p>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của M...',
      acceptedAnswers: ['9'],
      hintHtml: `<b>Gợi ý Socratic:</b> Để trung vị <code>M</code> (số đứng thứ 3 trong 5 trung vị) đạt giá trị <code>≤ x</code>, cần có ít nhất <b>bao nhiêu nhóm</b> có trung vị <code>≤ x</code>? Và trong mỗi nhóm 5 số như vậy, cần có ít nhất <b>bao nhiêu số</b> phải <code>≤ x</code>?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy nhầm sang trung vị của cả dãy 1..25 (là 13) hoặc quên chỉ ra cấu hình</div>Nhiều bạn nghĩ chia kiểu gì trung vị cũng quanh 13, hoặc đếm thiếu chính bản thân các số trung vị (tưởng <code>2 × 3 + 1 = 7</code> thay vì <code>3 × 3 = 9</code> số <code>≤ M</code>)!`,
      finalAnswerHtml: `Đáp số: <b>M<sub>min</sub> = 9</b> (Cần ít nhất <code>3 nhóm × 3 số = 9</code> phần tử nhỏ hơn hoặc bằng <code>M</code>).`,
      thinkingHtml: `
        <ol>
          <li><b>Chuẩn mực bài toán Cực trị Tổ hợp (2 bước bắt buộc):</b> Muốn khẳng định <span class="m-inline">M<sub>min</sub> = 9</span>, ta phải: (1) <b>Đánh giá cận dưới</b> chứng minh mọi cách chia đều có <span class="m-inline">M ≥ 9</span>; và (2) <b>Xây dựng ví dụ</b> một cách chia cụ thể đạt đúng <span class="m-inline">M = 9</span>.</li>
          <li><b>Hình dung bằng Ma trận 5×5 đã sắp xếp:</b> Sắp mỗi nhóm tăng dần từ trái sang phải (trung vị nằm ở cột 3), rồi sắp 5 hàng theo thứ tự tăng dần của cột 3 từ trên xuống dưới ⇒ <code>M</code> nằm ở tâm bảng <code>(hàng 3, cột 3)</code>! Toàn bộ <b>9 ô ở góc trên-bên trái 3×3</b> đều <code>≤ M</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Kết nối Thuật toán Kinh điển Khoa học Máy tính (BFPRT – Median of Medians):</b> Ý tưởng chia mảng thành từng nhóm 5 phần tử rồi lấy "trung vị của các trung vị" chính là trái tim của thuật toán <b>Blum–Floyd–Pratt–Rivest–Tarjan (1973)</b> giúp tìm phần tử nhỏ thứ <code>k</code> trong mảng chưa sắp xếp với độ phức tạp trường hợp xấu nhất <b>O(n)</b> tuyệt đối! Lý do chính là góc <code>3×3</code> đảm bảo ít nhất 30% số phần tử luôn nhỏ hơn chốt <code>M</code>!</p>
      `,
      vizGuideHtml: `Bấm từng bước để xem 25 số xếp vào lưới 5×5, tô sáng khối góc 3×3 gồm 9 phần tử <code>≤ M</code>, và bấm nút <b>🎲 Xáo trộn nhóm ngẫu nhiên</b> để kiểm nghiệm rằng không bao giờ <code>M</code> xuống dưới <code>9</code>!`,
      solutions: [
        {
          tab: 'Cách 1: Đếm lực lượng 3×3 ★',
          title: 'Đánh giá cận dưới M ≥ 9 và dựng cấu hình tối ưu',
          bodyHtml: `
            <p><b>Phần 1 (Chứng minh M ≥ 9):</b> Gọi 5 trung vị xếp tăng dần là <span class="m-inline">m₁ ≤ m₂ ≤ m₃ ≤ m₄ ≤ m₅</span>, khi đó <span class="m-inline">M = m₃</span>. Ba nhóm đầu tiên có trung vị lần lượt là <span class="m-inline">m₁, m₂, m₃</span> đều không vượt quá <code>M</code>. Trong một nhóm 5 số có trung vị <code>≤ M</code>, có ít nhất <b>3 số</b> (số thứ 1, thứ 2 và chính trung vị thứ 3) phải <code>≤ M</code>.</p>
            <p>Vì 3 nhóm này rời nhau nên trong tập <code>{1, 2, ..., 25}</code> phải có ít nhất <span class="m-inline">3 × 3 = 9</span> số khác nhau đều <code>≤ M</code>. Mà từ 1 đến 25 chỉ có các số <code>1, 2, ..., M</code> là <code>≤ M</code>, nên bắt buộc <b>M ≥ 9</b>!</p>
            <p><b>Phần 2 (Chỉ ra cách chia đạt M = 9):</b> Dồn đúng 9 số nhỏ nhất <code>{1..9}</code> vào 3 vị trí đầu của 3 nhóm:<br/>
            • Nhóm 1: <code>{1, 2, <b>3</b>, 20, 21}</code> (trung vị = 3)<br/>
            • Nhóm 2: <code>{4, 5, <b>6</b>, 22, 23}</code> (trung vị = 6)<br/>
            • Nhóm 3: <code>{7, 8, <b>9</b>, 24, 25}</code> (trung vị = 9)<br/>
            • Nhóm 4: <code>{10, 11, <b>12</b>, 13, 14}</code> (trung vị = 12)<br/>
            • Nhóm 5: <code>{15, 16, <b>17</b>, 18, 19}</code> (trung vị = 17).<br/>
            Trung vị của <code>{3, 6, 9, 12, 17}</code> bằng đúng <b>9</b>!</p>
          `
        },
        {
          tab: 'Cách 2: Tổng quát bảng (2r+1)²',
          title: 'Công thức tổng quát cho (2r+1) nhóm mỗi nhóm (2r+1) số',
          bodyHtml: `
            <p>Nếu chia các số từ <code>1</code> đến <span class="m-inline">(2r + 1)²</span> thành <code>2r + 1</code> nhóm cỡ <code>2r + 1</code>, khối góc trái-trên chứa <span class="m-inline">(r + 1) × (r + 1) = (r + 1)²</span> ô đều <code>≤ M</code>, nên <span class="m-inline">M<sub>min</sub> = (r + 1)²</span> (và đối xứng <span class="m-inline">M<sub>max</sub> = (2r+1)² − (r+1)² + 1</span>). Thay <code>r = 2</code> (5 nhóm × 5 số) cho ngay <span class="m-inline">M<sub>min</sub> = (2 + 1)² = <b>9</b></span> (và <span class="m-inline">M<sub>max</sub> = 25 − 9 + 1 = 17</span>)!</p>
          `
        },
        {
          tab: 'Cách 3: Phản chứng trực tiếp',
          title: 'Giả sử M ≤ 8 và áp dụng Nguyên lý Dirichlet',
          bodyHtml: `
            <p>Giả sử tồn tại cách chia có <code>M ≤ 8</code>. Khi đó chỉ có tối đa 8 số thuộc tập <code>{1..8}</code> để phân phát cho 3 nhóm có trung vị <code>≤ 8</code>. Theo nguyên lý Dirichlet, lấy 8 vật chia vào 3 nhóm thì chắc chắn tồn tại 1 nhóm nhận <b>nhiều nhất 2 số</b> <code>≤ 8</code> (vì <code>2 + 3 + 3 = 8</code>) ⇒ Số nhỏ thứ 3 (trung vị) của nhóm đó phải <code>≥ 9</code>, mâu thuẫn!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2024 AMC 10B • Problem 12): Tập Con Không Bao Hàm Nhau & Số Ngôn Ngữ Tối Thiểu',
        exam: '2024 AMC 10B • Problem 12',
        contestRegion: 'us',
        contestYear: 2024,
        statementHtml: `
          <p><b>[Đề chính thức 2024 AMC 10B – Câu 12]:</b></p>
          <p>Tại một kỳ thi Toán quốc tế có <code>100</code> học sinh gặp gỡ nhau. Mỗi học sinh nói được đúng <code>k</code> ngôn ngữ, và với mọi cặp hai học sinh bất kỳ, mỗi bạn đều nói được ít nhất một ngôn ngữ mà bạn kia không biết.</p>
          <p><b>Câu hỏi:</b> Tổng số ngôn ngữ <code>n</code> mà cả đoàn học sinh biết có giá trị <b>nhỏ nhất</b> là bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập số ngôn ngữ tối thiểu n...',
        acceptedAnswers: ['9'],
        finalAnswerHtml: `Đáp số Đề 2: <b>n = 9 ngôn ngữ</b> (với <code>k = 4</code> thì <code>C(9, 4) = 126 ≥ 100</code>, còn với <code>n = 8</code> tối đa chỉ có <code>C(8, 4) = 70 &lt; 100</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Mô hình hóa tập con):</b> Mỗi học sinh ứng với một tập con gồm <code>k</code> ngôn ngữ trích từ tập <code>n</code> ngôn ngữ. Vì hai tập cùng kích thước <code>k</code> chỉ cần <b>khác nhau</b> là tự động mỗi tập sẽ có ít nhất 1 phần tử mà tập kia không có, nên điều kiện bài toán tương đương với việc tồn tại <code>100</code> tập con cỡ <code>k</code> phân biệt: <span class="m-inline">${binom('n', 'k')} ≥ 100</span>!</p>
          <p><b>Bước 2 (Tìm n nhỏ nhất qua hệ số nhị thức giữa):</b> Với mỗi <code>n</code>, <span class="m-inline">${binom('n', 'k')}</span> đạt cực đại tại <span class="m-inline">k = ⌊n/2⌋</span>:<br/>
          • Với <code>n = 8</code>: cực đại là <span class="m-inline">${binom(8, 4)} = ${frac('8×7×6×5','24')} = 70 &lt; 100</span> (không đủ cho 100 học sinh!).<br/>
          • Với <code>n = 9</code>: chọn <code>k = 4</code> được <span class="m-inline">${binom(9, 4)} = 126 ≥ 100</span> (đủ chọn ra 100 tập con 4 ngôn ngữ phân biệt!).<br/>
          Vậy giá trị nhỏ nhất của <code>n</code> là <b>9</b>.</p>
        `
      },
      exam3: {
        title: 'Đề 3 (2025 AMC 8 • Problem 14): Chèn Thêm Số N Để Trung Bình Cộng Gấp Đôi Trung Vị',
        exam: '2025 AMC 8 • Problem 14',
        contestRegion: 'us',
        contestYear: 2025,
        statementHtml: `
          <p><b>[Đề chính thức 2025 AMC 8 – Câu 14]:</b></p>
          <p>Người ta chèn thêm một số <code>N</code> vào danh sách gồm 5 số <code>2, 6, 7, 7, 28</code> để tạo thành danh sách mới gồm 6 số. Biết rằng <b>trung bình cộng</b> của danh sách 6 số mới bằng đúng <b>hai lần số trung vị</b> của danh sách đó.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của <code>N</code>!</p>
        `,
        answerPlaceholder: 'Nhập giá trị của N...',
        acceptedAnswers: ['34'],
        finalAnswerHtml: `Đáp số Đề 3: <b>N = 34</b> (Nghiệm thực duy nhất: trung vị bằng <code>7</code>, trung bình cộng bằng <code>14</code>, tổng 6 số bằng <code>84 = 50 + 34</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng ban đầu):</b> <span class="m-inline">2 + 6 + 7 + 7 + 28 = 50</span>. Trung bình cộng mới của 6 số là <span class="m-inline">${frac('50 + N', '6')}</span>. Trung vị của 6 số là trung bình cộng của số đứng thứ 3 và thứ 4 sau khi sắp xếp.</p>
          <p><b>Bước 2 (Xét vị trí của N so với cặp số 7, 7 ở giữa):</b><br/>
          • <b>Nếu <code>N ≥ 7</code>:</b> Dãy sắp xếp có hai phần tử thứ 3 và thứ 4 là <code>7</code> và <code>7</code> ⇒ Trung vị = <code>7</code> ⇒ Trung bình cộng = <code>2 × 7 = 14</code> ⇒ Tổng 6 số = <code>6 × 14 = 84</code> ⇒ <span class="m-inline">N = 84 − 50 = <b>34</b></span> (thỏa mãn <code>34 ≥ 7</code> ✓).<br/>
          • *(Kiểm tra chặt chẽ 2 nhánh còn lại: nếu <code>6 ≤ N &lt; 7</code> thì <span class="m-inline">${frac('50+N','6')} = N + 7 ⇒ N = 1.6</span> loại; nếu <code>N &lt; 6</code> thì trung vị = <code>6.5</code> ⇒ <span class="m-inline">50 + N = 6 × 13 = 78 ⇒ N = 28</span> mâu thuẫn với <code>N &lt; 6</code>!).* Vậy <b>N = 34</b> là nghiệm duy nhất.</p>
        `
      }
    },

    // =========================================================================
    // LỚP 9 — DẠNG 7 (ID: 407)
    // =========================================================================
    {
      id: 407,
      code: 'L9 • Dạng 7',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      exam: '2025 AMC 10A • Problem 10',
      topic: 'Dạng 7: Dây cung tiếp tuyến & Bất biến vành khăn',
      shortTitle: 'Bán Nguyệt Khoét & Dây Cung 16',
      title: 'Lớp 9 – Dạng 7 (2025 AMC 10A Câu 10): Nửa Đường Tròn Có Dây Cung CD = 16 Tiếp Xúc Nửa Đường Tròn Khoét',
      vizId: 'g9_semicircle',
      vizTitle: 'Mô Hình Bất Biến Nửa Vành Khăn: R² − r² = 8² = 64 ⇒ Diện Tích Khóa Cứng 32π',
      statementHtml: `
        <p><b>[Đề chính thức 2025 AMC 10A – Câu 10]:</b></p>
        <p>Cho nửa đường tròn lớn có đường kính <code>AB</code> và một dây cung <code>CD = 16</code> song song với đường kính <code>AB</code>. Một nửa đường tròn nhỏ hơn có đường kính nằm trên đoạn <code>AB</code> và <b>tiếp xúc với dây cung <code>CD</code></b> bị khoét bỏ khỏi nửa đường tròn lớn.</p>
        <p><b>Câu hỏi:</b> Biết diện tích phần hình còn lại (phần tô đậm) bằng <span class="m-inline">k·π</span>, tìm giá trị nguyên của <b><code>k</code></b>!</p>
      `,
      answerPlaceholder: 'Nhập hệ số k trước π (ví dụ: 32)...',
      acceptedAnswers: ['32', '32pi', '32π'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đề bài hoàn toàn KHÔNG cho bán kính lớn <code>R</code> cũng không cho bán kính nhỏ <code>r</code> (thậm chí không bắt hai tâm phải trùng nhau)! Hãy hạ đường vuông góc từ tâm <code>O</code> của nửa đường tròn lớn xuống trung điểm <code>M</code> của dây <code>CD</code>: độ dài <code>OM</code> có quan hệ gì với <code>r</code>, và tam giác vuông <code>OMC</code> cho ta hiệu <span class="m-inline">R² − r²</span> bằng bao nhiêu?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên hệ số 1/2 của NỬA đường tròn hoặc hoang mang vì thiếu dữ kiện</div>Thí sinh làm vội rất dễ nhớ công thức vành khăn cả đường tròn <span class="m-inline">π(R² − r²) = 64π</span> mà quên đây là <b>nửa đường tròn</b> nên phải chia đôi còn <b>32π</b>!`,
      finalAnswerHtml: `Đáp số: <b>k = 32</b> (Diện tích phần còn lại luôn bất biến bằng <code>32π</code> với mọi bán kính <code>R ≥ 8</code> và mọi vị trí tâm nhỏ trên <code>AB</code>!).`,
      thinkingHtml: `
        <ol>
          <li><b>Tại sao thiếu bán kính mà vẫn tính ra số cụ thể?</b> Diện tích cần tìm là <span class="m-inline">S = ${frac('1','2')}πR² − ${frac('1','2')}πr² = ${frac('1','2')}π(R² − r²)</span>. Ta không cần biết rời từng số <code>R</code> và <code>r</code> — ta chỉ cần biết hiệu bình phương <span class="m-inline">R² − r²</span>!</li>
          <li><b>Bất biến kỳ diệu kể cả khi lệch tâm:</b> Vì <code>CD ∥ AB</code> và nửa đường tròn nhỏ (tâm nằm đâu đó trên <code>AB</code>) tiếp xúc với đường ngang <code>CD</code>, nên điểm cao nhất của nửa đường tròn nhỏ chính là tiếp điểm, nghĩa là khoảng cách giữa hai đường thẳng song song <code>CD</code> và <code>AB</code> luôn bằng đúng <b>r</b>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mẹo Suy biến Cực hạn (Extreme-Case Meta-Strategy) trong thi AMC 10 / AIME:</b> Khi đề bài không cố định bán kính <code>r</code> chứng tỏ đáp số không phụ thuộc vào <code>r</code>! Cho nửa đường tròn nhỏ co lại tới không (<span class="m-inline">r → 0</span>): lúc đó dây <code>CD = 16</code> hạ xuống trùng khít với đường kính <code>AB = 16</code> (tức <code>R = 8</code>), hình còn lại là cả nửa hình tròn bán kính 8 có diện tích <span class="m-inline">${frac('1','2')}π(8²) = <b>32π</b></span> trong đúng 5 giây!</p>
      `,
      vizGuideHtml: `Bấm từng bước để hạ đường vuông góc <code>OM = r</code> và dựng tam giác vuông <code>R – r – 8</code>; sau đó kéo thanh trượt bán kính <code>R</code> và thanh dịch tâm nhỏ để thấy diện tích không hề nhúc nhích khỏi <code>32π</code>!`,
      solutions: [
        {
          tab: 'Cách 1: Pythagore tại trung điểm dây ★',
          title: 'Chứng minh hình học chặt chẽ cho mọi vị trí tâm trên AB',
          bodyHtml: `
            <p>Gọi <code>O</code> là tâm nửa đường tròn lớn (bán kính <code>R</code>) và hạ <span class="m-inline">OM ⊥ CD</span> tại <code>M</code>. Theo tính chất đường kính vuông góc dây cung, <code>M</code> là trung điểm của <code>CD</code> nên <span class="m-inline">MC = ${frac('16','2')} = 8</span>.</p>
            <p>Vì <code>CD ∥ AB</code> và nửa đường tròn nhỏ (bán kính <code>r</code>, tâm <code>O'</code> thuộc <code>AB</code>) tiếp xúc với <code>CD</code> tại <code>T</code>, nên <span class="m-inline">O'T ⊥ CD</span> và khoảng cách giữa hai đường song song <code>AB, CD</code> là <span class="m-inline">OM = O'T = r</span>. Áp dụng định lý Pythagore trong tam giác vuông <code>OMC</code>:</p>
            <div class="math-block">OC² = OM² + MC² &nbsp;⇒&nbsp; R² = r² + 8² &nbsp;⇒&nbsp; R² − r² = 64</div>
            <p>Diện tích phần tô đậm là <span class="m-inline">S = ${frac('1','2')}πR² − ${frac('1','2')}πr² = ${frac('1','2')}π(R² − r²) = ${frac('1','2')}π(64) = <b>32π</b></span> ⇒ <b>k = 32</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Đặc biệt hóa r → 0',
          title: 'Kỹ thuật suy biến biên kiểm tra đáp số trắc nghiệm trong 5 giây',
          bodyHtml: `
            <p>Cho bán kính nửa đường tròn khoét thu nhỏ dần về <span class="m-inline">r = 0</span>. Khi đó khoảng cách từ dây <code>CD</code> xuống đường kính <code>AB</code> bằng <code>0</code>, tức dây <code>CD = 16</code> chính là đường kính <code>AB = 2R = 16 ⇒ R = 8</code>. Phần hình còn lại là nửa hình tròn bán kính 8 có diện tích <span class="m-inline">${frac('1','2')}π·8² = <b>32π</b></span>.</p>
          `
        },
        {
          tab: 'Cách 3: Phương tích của trung điểm M',
          title: 'Liên hệ phương tích trong cả đường tròn đầy đủ',
          bodyHtml: `
            <p>Nếu dựng đối xứng cả hai nửa đường tròn qua đường thẳng <code>AB</code> thành hai đường tròn đầy đủ, đường thẳng <code>CD</code> cắt đường tròn ngoài tại <code>C, D</code> và tiếp xúc đường tròn đồng tâm tại <code>M</code>. Phương tích của <code>M</code> đối với đường tròn ngoài là <span class="m-inline">R² − OM² = MC·MD = 8 × 8 = 64</span> ⇒ Nửa vành khăn có diện tích <span class="m-inline">${frac('64π','2')} = <b>32π</b></span>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (2024 MATHCOUNTS State Sprint • Problem 25): Hai Đường Tròn Cắt Nhau Theo Dây Cung Chung 30 cm',
        exam: '2024 MATHCOUNTS State Sprint',
        contestRegion: 'us',
        contestYear: 2024,
        statementHtml: `
          <p><b>[Biến thể chuẩn hóa từ 2024 MATHCOUNTS State Sprint – Câu 25]:</b></p>
          <p>Hai đường tròn <code>(O)</code> và <code>(S)</code> cắt nhau tại hai điểm <code>A, B</code> tạo thành dây cung chung <code>AB = 30 cm</code>. Đường tròn <code>(O)</code> có diện tích <span class="m-inline">625π cm²</span>. Biết tâm <code>S</code> nằm trên đoạn thẳng nối tâm <code>O</code> với trung điểm <code>M</code> của dây <code>AB</code> và cách tâm <code>O</code> đúng <code>10 cm</code>.</p>
          <p><b>Câu hỏi:</b> Diện tích hình tròn <code>(S)</code> bằng <span class="m-inline">k·π cm²</span>. Tìm giá trị của <b><code>k</code></b>!</p>
        `,
        answerPlaceholder: 'Nhập hệ số k trước π (ví dụ: 325)...',
        acceptedAnswers: ['325', '325pi', '325π'],
        finalAnswerHtml: `Đáp số Đề 2: <b>k = 325</b> (Diện tích hình tròn <code>(S)</code> bằng <code>325π cm²</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Tính khoảng cách từ tâm O tới dây AB):</b> Diện tích <code>(O)</code> là <span class="m-inline">πR² = 625π ⇒ OA = R = 25 cm</span>. Trung điểm <code>M</code> của <code>AB</code> có <span class="m-inline">AM = 15 cm</span>. Trong tam giác vuông <code>OAM</code> (tỉ lệ bộ ba Pythagore <code>3–4–5</code> nhân 5): <span class="m-inline">OM = √(25² − 15²) = 20 cm</span>.</p>
          <p><b>Bước 2 (Tính bán kính r của đường tròn S):</b> Vì <code>S</code> nằm trên đoạn <code>OM</code> và <code>OS = 10 cm</code> nên <span class="m-inline">SM = OM − OS = 20 − 10 = 10 cm</span>. Đường nối hai tâm vuông góc với dây chung tại <code>M</code> nên tam giác <code>SAM</code> vuông tại <code>M</code>:</p>
          <div class="math-block">r² = SA² = SM² + AM² = 10² + 15² = 100 + 225 = <b>325</b></div>
          <p>Vậy diện tích đường tròn <code>(S)</code> là <span class="m-inline">πr² = 325π cm² ⇒ <b>k = 325</b></span>.</p>
        `
      },
      exam3: {
        title: 'Đề 3 (Tuyển Sinh Vào 10 Chuyên Toán 2024–2025): Hai Dây Cung Song Song Cách Nhau 2 cm',
        exam: 'Đề Tuyển Sinh Chuyên Toán 2024–2025',
        contestRegion: 'vn',
        contestYear: 2025,
        statementHtml: `
          <p>Trong đường tròn tâm <code>O</code> bán kính <code>R</code>, cho hai dây cung song song <code>AB = 16 cm</code> và <code>CD = 12 cm</code> nằm về <b>cùng một phía</b> đối với tâm <code>O</code>. Biết khoảng cách giữa hai dây cung đó bằng <code>2 cm</code>.</p>
          <p><b>Câu hỏi:</b> Tính bán kính <code>R</code> của đường tròn <code>(O)</code> (theo đơn vị <code>cm</code>)!</p>
        `,
        answerPlaceholder: 'Nhập bán kính R (theo cm)...',
        acceptedAnswers: ['10', '10 cm'],
        finalAnswerHtml: `Đáp số Đề 3: <b>R = 10 cm</b> (Khoảng cách từ <code>O</code> tới hai dây lần lượt là <code>6 cm</code> và <code>8 cm</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Hạ đường vuông góc chung từ O):</b> Kẻ đường thẳng qua <code>O</code> vuông góc với <code>AB</code> tại <code>H</code> và cắt <code>CD</code> tại <code>K</code>. Khi đó <code>H, K</code> là trung điểm hai dây nên <span class="m-inline">AH = 8 cm</span>, <span class="m-inline">CK = 6 cm</span>. Dây <code>CD</code> ngắn hơn nên xa tâm hơn ⇒ <span class="m-inline">OK − OH = HK = 2 cm</span>.</p>
          <p><b>Bước 2 (Giải hệ Pythagore gọn nhẹ):</b> Đặt <span class="m-inline">OH = d ⇒ OK = d + 2</span>. Vì <span class="m-inline">OA² = OC² = R²</span> nên:</p>
          <div class="math-block">d² + 8² = (d + 2)² + 6² &nbsp;⇔&nbsp; d² + 64 = d² + 4d + 40 &nbsp;⇒&nbsp; 4d = 24 &nbsp;⇒&nbsp; d = 6 cm</div>
          <p>Thay <span class="m-inline">d = 6</span> vào <span class="m-inline">R = √(6² + 8²) = √100 = <b>10 cm</b></span>.</p>
        `
      }
    },

    // =========================================================================
    // LỚP 9 — DẠNG 8 (ID: 408)
    // =========================================================================
    {
      id: 408,
      code: 'L9 • Dạng 8',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'vn',
      contestYear: 2025,
      exam: 'Đề Chuyên Toán Hà Nội 2024–2025 (Câu cuối)',
      topic: 'Dạng 8: Bất biến Chu vi & Đồ thị Tổ hợp Chuyên',
      shortTitle: 'Lan Truyền Ô Đỏ Bảng 6×6',
      title: 'Lớp 9 – Dạng 8 (Chuyên Toán Hà Nội 2024–2025): Bất Biến Chu Vi & Trò Chơi Lan Truyền Ô Đỏ 6×6',
      vizId: 'g9_percolation',
      vizTitle: 'Mô Hình Lan Truyền Ô Đỏ 6×6 (Bootstrap Percolation) & Đồng Hồ Bất Biến Chu Vi P ≤ 24',
      statementHtml: `
        <p><b>[Đề thi chính thức vào lớp 10 Chuyên Toán Hà Nội năm học 2024 – 2025 • Câu Tổ hợp phân loại điểm 10]:</b></p>
        <p>Cho bảng ô vuông kích thước <code>6 × 6</code>. Ở bước đầu tiên, bạn Đan tô đỏ <b><code>k</code> ô vuông</b> bất kỳ của bảng. Sau đó, ở mỗi bước tiếp theo, bạn Đan tô đỏ các ô vuông (chưa được tô) mà <b>kề cạnh với ít nhất <code>2</code> ô vuông đã được tô đỏ</b>.</p>
        <p><b>Câu hỏi:</b> Tìm <b>giá trị nhỏ nhất của <code>k</code></b> để tồn tại một cách tô đỏ <code>k</code> ô ban đầu sao cho sau một số hữu hạn bước, bạn Đan tô đỏ được <b>tất cả <code>36</code> ô vuông</b> của bảng!</p>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của k...',
      acceptedAnswers: ['6', 'k=6', 'k = 6'],
      hintHtml: `<b>Gợi ý Socratic (Đột phá điểm 10):</b> Đừng đếm số ô đỏ (vì số ô đỏ tăng lên)! Hãy theo dõi <b>TỔNG CHU VI <code>P</code></b> của toàn bộ vùng màu đỏ! Khi một ô trắng kề cạnh với <code>2, 3</code> hoặc <code>4</code> ô đỏ được tô thành màu đỏ, tổng chu vi <code>P</code> tăng lên hay giảm đi? Và khi cả bảng <code>6 × 6</code> đều đỏ rực thì chu vi cuối cùng bằng bao nhiêu?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy thử mò 5 ô mà không chứng minh được cận dưới</div>Trong phòng thi Chuyên, rất nhiều thí sinh đoán đúng <code>k = 6</code> bằng cách tô 6 ô trên đường chéo chính, nhưng bị mất tới <b>70% số điểm</b> vì không tìm ra đại lượng bất biến (Chu vi <code>P</code>) để chứng minh <code>k = 5</code> tuyệt đối không thể phủ kín bảng!`,
      finalAnswerHtml: `Đáp số: <b>k<sub>min</sub> = 6 ô</b> (Chu vi cuối <code>24 ≤ P₀ ≤ 4k ⇒ k ≥ 6</code>; dấu bằng đạt được khi tô 6 ô trên đường chéo chính!).`,
      thinkingHtml: `
        <ol>
          <li><b>Tìm Đơn biến (Monovariant) kỳ diệu — Chu vi vùng đỏ <code>P</code>:</b> Mỗi ô đơn lẻ có chu vi <code>4</code>. Khi tô đỏ thêm một ô <code>X</code> tiếp xúc với <code>m</code> ô đỏ sẵn có (với <code>m ∈ {2, 3, 4}</code>):<br/>
          • Ta <b>mất đi</b> <code>m</code> đoạn biên cũ (nằm giữa <code>X</code> và <code>m</code> ô đỏ đó).<br/>
          • Ta <b>cộng thêm</b> <code>4 − m</code> đoạn biên mới của <code>X</code>.<br/>
          ⇒ Độ thay đổi chu vi là <span class="m-inline">ΔP = (4 − m) − m = 4 − 2m</span>. Vì <span class="m-inline">m ≥ 2</span> nên <span class="m-inline">ΔP ≤ 4 − 4 = <b>0</b></span>!</li>
          <li><b>Kết luận chấn động:</b> Chu vi vùng đỏ <b>KHÔNG BAO GIỜ TĂNG</b> trong suốt quá trình lan truyền!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mô hình Bootstrap Percolation trong Toán – Tin &amp; Vật lý thống kê:</b> Bài toán câu cuối Chuyên Toán Hà Nội 2024–2025 chính là định lý kinh điển về <i>2-neighbor Bootstrap Percolation</i> trên lưới <span class="m-inline">n × n</span> (luôn có <span class="m-inline">k<sub>min</sub> = n</span> với mọi <code>n</code>!). Trong Chuyên Tin, quá trình lan truyền này được cài đặt bằng thuật toán <b>BFS đa nguồn (Multi-source Breadth-First Search)</b> trong thời gian <b>O(n²)</b>!</p>
      `,
      vizGuideHtml: `Bấm từng bước để xem 6 ô đường chéo lan đỏ kín 36 ô trong khi đồng hồ <b>Chu vi P = 24</b> đứng yên bất biến! Bạn cũng có thể tự nhấp chuột lên các ô trên lưới 6×6 để thử nghiệm cấu hình 5 ô bất kỳ (chu vi tối đa <code>20 &lt; 24</code> nên chắc chắn bị kẹt!).`,
      solutions: [
        {
          tab: 'Cách 1: Bất biến Chu vi P ★',
          title: 'Lời giải chuẩn mực điểm tuyệt đối kỳ thi vào 10 Chuyên Toán',
          bodyHtml: `
            <p><b>Bước 1 (Đánh giá cận dưới k ≥ 6):</b> Gọi <code>P</code> là tổng chu vi của miền hợp bởi các ô đỏ (tổng độ dài các cạnh đơn vị của ô đỏ không kề với ô đỏ khác). Ở bước đầu có <code>k</code> ô đỏ nên chu vi ban đầu tối đa là <span class="m-inline">P₀ ≤ 4k</span>.</p>
            <p>Xét một bước tô đỏ một ô <code>X</code> kề cạnh với <code>m</code> ô đã đỏ (<span class="m-inline">2 ≤ m ≤ 4</span>): <code>m</code> cạnh chung bị biến thành cạnh nội bộ (không còn thuộc biên), đồng thời phát sinh <code>4 − m</code> cạnh biên mới. Chu vi mới là:</p>
            <div class="math-block">P' = P − m + (4 − m) = P + 4 − 2m ≤ P + 4 − 2(2) = P</div>
            <p>Vậy chu vi không bao giờ tăng! Giả sử tô đỏ được hết 36 ô của bảng <code>6 × 6</code>, khi đó miền đỏ là hình vuông cạnh 6 có chu vi <span class="m-inline">P<sub>cuối</sub> = 4 × 6 = 24</span>. Suy ra <span class="m-inline">24 = P<sub>cuối</sub> ≤ P₀ ≤ 4k ⇒ <b>k ≥ 6</b></span>.</p>
            <p><b>Bước 2 (Xây dựng cấu hình k = 6):</b> Tô đỏ 6 ô trên đường chéo chính <code>(1,1), (2,2), ..., (6,6)</code>. Bước 1: các ô <code>(1,2), (2,3), ..., (5,6)</code> và <code>(2,1), ..., (6,5)</code> đều kề 2 ô chéo nên hóa đỏ; cứ thế từng đường chéo phụ lan ra cho tới hai góc <code>(1,6)</code> và <code>(6,1)</code>, phủ đỏ kín cả 36 ô!</p>
          `
        },
        {
          tab: 'Cách 2: Đếm cạnh nội bộ 4V − 2E',
          title: 'Biểu diễn đại số tương đương không dùng khái niệm hình học chu vi',
          bodyHtml: `
            <p>Với đồ thị gồm <code>V</code> ô đỏ và <code>E</code> cặp ô đỏ kề cạnh, xét đại lượng <span class="m-inline">I = 2V − E</span> (bằng một nửa chu vi). Ban đầu <span class="m-inline">V₀ = k, E₀ ≥ 0 ⇒ I₀ ≤ 2k</span>. Mỗi khi thêm 1 đỉnh (<span class="m-inline">ΔV = +1</span>) nối với ít nhất 2 đỉnh đỏ cũ (<span class="m-inline">ΔE ≥ +2</span>), ta có <span class="m-inline">ΔI = 2(1) − ΔE ≤ 0</span>. Khi phủ kín bảng <code>6 × 6</code> có <span class="m-inline">V = 36</span> ô và <span class="m-inline">E = 2 × 6 × 5 = 60</span> cặp cạnh kề ⇒ <span class="m-inline">I<sub>cuối</sub> = 2(36) − 60 = 12 ≤ 2k ⇒ <b>k ≥ 6</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Mở rộng ý 1 của đề Hà Nội',
          title: 'Cách chọn tới 23 ô ban đầu mà vẫn KHÔNG THỂ phủ kín bảng 6×6',
          bodyHtml: `
            <p>Ý (1) trong đề Chuyên Hà Nội 2024–2025 hỏi: <i>"Chỉ ra cách tô 23 ô ban đầu mà không bao giờ phủ kín được bảng"</i>. Rất đơn giản: chừa trắng hoàn toàn <b>hàng 1</b> (6 ô) và <b>cột 1</b> (6 ô, trừ ô góc giao tính 1 lần là tổng <code>6 + 6 − 1 = 11</code> ô trắng), tô đỏ toàn bộ khối <code>5 × 5 = 25</code> ô còn lại (bớt đi 2 ô góc trong khối 5×5 còn <b>23 ô</b> → khối 5×5 tự lấp lên 25 ô, nhưng mọi ô trên hàng 1 và cột 1 chỉ tiếp xúc tối đa <b>1</b> ô của khối 5×5 nên bị đóng băng vĩnh viễn!).</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Chuyên Toán Hà Nội 2025–2026): Đồ Thị Quen Biết Giữa Hai Trường THCS A Và B',
        exam: 'Đề Chuyên Toán Hà Nội 2025–2026',
        contestRegion: 'vn',
        contestYear: 2026,
        statementHtml: `
          <p><b>[Đề thi chính thức vào lớp 10 Chuyên Toán Hà Nội năm học 2025 – 2026 • Câu Tổ hợp]:</b></p>
          <p>Hai trường THCS <code>A</code> và <code>B</code> tổ chức buổi liên hoan chung cho các học sinh tiêu biểu (cả hai trường đều có học sinh tham dự). Biết rằng:</p>
          <p>(i) Mỗi học sinh trường A quen đúng <code>5</code> học sinh khác cũng của trường A;<br/>
             (ii) Mỗi học sinh trường A quen đúng <code>4</code> học sinh trường B;<br/>
             (iii) Mỗi học sinh trường B quen đúng <code>3</code> học sinh trường A;<br/>
             (iv) Tổng số học sinh hai trường tham dự <b>không vượt quá <code>80</code></b>.</p>
          <p><b>Câu hỏi:</b> Tổng số học sinh tham dự buổi liên hoan có thể đạt <b>giá trị lớn nhất</b> là bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập tổng số học sinh lớn nhất...',
        acceptedAnswers: ['70', '70 hoc sinh', '70 học sinh'],
        finalAnswerHtml: `Đáp số Đề 2: <b>70 học sinh</b> (Trường A có <code>30</code> học sinh và Trường B có <code>40</code> học sinh).`,
        solutionHtml: `
          <p><b>Bước 1 (Đếm bằng hai cách số cặp quen nhau giữa A và B):</b> Gọi số học sinh trường A là <code>a</code>, trường B là <code>b</code> (<span class="m-inline">a, b ≥ 1</span>). Số cặp quen khác trường đếm từ phía A là <code>4a</code>, đếm từ phía B là <code>3b</code> ⇒ <span class="m-inline">4a = 3b</span>. Vì <span class="m-inline">ƯCLN(3, 4) = 1</span> nên tồn tại số nguyên dương <code>t</code> sao cho <span class="m-inline">a = 3t, b = 4t</span>.</p>
          <p><b>Bước 2 (Bẫy Bổ đề Bắt tay — Handshaking Lemma bên trong trường A!):</b> Trong nội bộ trường A, mỗi học sinh quen đúng <code>5</code> bạn khác nên tổng bậc trong đồ thị nội bộ A bằng <code>5a</code>. Tổng bậc của mọi đồ thị vô hướng luôn bằng 2 lần số cạnh (là <b>số CHẴN</b>)! Do đó <code>5a</code> chẵn ⇒ <code>a = 3t</code> chẵn ⇒ <b><code>t</code> bắt buộc phải là số CHẴN</b> (<span class="m-inline">t = 2m</span>)!</p>
          <p><i>(Nếu quên điều kiện này và lấy <code>t = 11 ⇒ a+b = 77 ≤ 80</code> là dính bẫy mất điểm vì 33 người không thể mỗi người quen đúng 5 người!)</i></p>
          <p><b>Bước 3 (Tìm cực đại &amp; Chỉ ra cấu hình đồ thị tồn tại thật):</b> Ta có <span class="m-inline">a + b = 7t = 14m ≤ 80 ⇒ m ≤ 5</span>. Với <code>m = 5</code> (<span class="m-inline">a = 30, b = 40</span>, tổng = <b>70</b>): chia 30 học sinh A thành 5 nhóm 6 người đôi một quen hết nhau trong nhóm (5 đồ thị đầy đủ <span class="m-inline">K₆</span>, mỗi người quen đúng 5 bạn trường A); và chia A thành 10 cụm 3 người, B thành 10 cụm 4 người nối tương ứng từng đôi cụm <span class="m-inline">K₃,₄</span> (mỗi bạn A quen 4 bạn B, mỗi bạn B quen 3 bạn A). Hoàn toàn thỏa mãn!</p>
        `
      },
      exam3: {
        title: 'Đề 3 (Chuyên Toán Tuyên Quang 2025–2026): Phép Biến Đổi Đa Thức & Bất Biến Biệt Thức Δ',
        exam: 'Đề Chuyên Toán Tuyên Quang 2025–2026',
        contestRegion: 'vn',
        contestYear: 2026,
        statementHtml: `
          <p><b>[Đề thi chính thức vào lớp 10 Chuyên Toán Tuyên Quang năm học 2025 – 2026]:</b></p>
          <p>Trên bảng viết đa thức bậc hai <span class="m-inline">f(x) = ax² + bx + c</span>. Mỗi bước, ta được phép thay đa thức hiện tại trên bảng bởi một trong hai đa thức mới sau:</p>
          <p>• Phép 1: <span class="m-inline">cx² + bx + a</span><br/>
             • Phép 2: <span class="m-inline">(a + b + c)x² + (2a + b)x + a</span></p>
          <p><b>Câu hỏi:</b> Xuất phát từ <span class="m-inline">f₀(x) = x² + 4x + 3</span>, sau hữu hạn bước có thể thu được đa thức <span class="m-inline">g(x) = x² + 10x + 9</span> hay không? <i>(Nhập <code>co</code> hoặc <code>khong</code>)</i></p>
        `,
        answerPlaceholder: 'Nhập "co" hoặc "khong"...',
        acceptedAnswers: ['khong', 'không', 'no'],
        finalAnswerHtml: `Đáp số Đề 3: <b>Không thể</b> (Vì biệt thức <code>Δ = b² − 4ac</code> là đại lượng bất biến tuyệt đối, mà <code>Δ(f₀) = 4 ≠ Δ(g) = 64</code>!).`,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm tra đại lượng bất biến Biệt thức Δ = b² − 4ac):</b><br/>
          • Qua Phép 1 <span class="m-inline">(a, b, c) ↦ (c, b, a)</span>: Biệt thức mới là <span class="m-inline">Δ₁ = b² − 4ca = b² − 4ac = Δ</span>.<br/>
          • Qua Phép 2 <span class="m-inline">(a, b, c) ↦ (a+b+c, 2a+b, a)</span>: Biệt thức mới là:</p>
          <div class="math-block">Δ₂ = (2a + b)² − 4(a + b + c)a = (4a² + 4ab + b²) − (4a² + 4ab + 4ac) = b² − 4ac = Δ</div>
          <p><b>Bước 2 (Đối chiếu hai trạng thái đầu – cuối):</b> Biệt thức <code>Δ</code> hoàn toàn không đổi sau mọi dãy phép biến đổi! Tính tại đa thức đầu <span class="m-inline">f₀(x) = x² + 4x + 3</span> có <span class="m-inline">Δ(f₀) = 4² − 4(1)(3) = <b>4</b></span>; còn tại đích <span class="m-inline">g(x) = x² + 10x + 9</span> có <span class="m-inline">Δ(g) = 10² − 4(1)(9) = <b>64</b></span>. Vì <code>4 ≠ 64</code> nên khẳng định <b>KHÔNG THỂ</b>!</p>
        `
      }
    }
  ];
})();
