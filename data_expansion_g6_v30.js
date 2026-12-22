/* ==========================================================================
   V30 — GRADE 6 EXPANSION PROBLEM DATABASE & FORMULA ENCYCLOPEDIA (IDs 117..122)
   6 Archetypes × 4 Exams = 24 Olympiad Problems + 6 Spoiler-Free Formula Entries
   ========================================================================== */
(function () {
  const helpers = window.MATH_HELPERS || {
    frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
    binom: (n, k) => `<span class="m-binom"><span class="m-binom-inner"><span>${n}</span><span>${k}</span></span></span>`
  };
  const { frac, binom } = helpers;

  const EXPANSION_GRADE_6 = [
    {
      "id": 117,
      "code": "L6 • CĐ 17",
      "grade": 6,
      "gradeLabel": "Lớp 6",
      "domain": "prob",
      "domainOrder": 5,
      "domainIcon": "⑤",
      "domainShort": "Xác suất & TK",
      "domainLabel": "Trục 5: Xác Suất, Thống Kê & Kỳ Vọng",
      "curriculumRank": 14.2,
      "stars": 2,
      "traditions": [
        "us",
        "ru_eu",
        "vn"
      ],
      "vizId": "g6_prob_dice_tree",
      "topic": "Xác suất Cổ điển, Sơ đồ Cây & Bảng Tần số 2×2",
      "shortTitle": "Xác Suất 2 Xúc Xắc & Sơ Đồ Cây",
      "exam": "AMC 8 & Chương trình GDPT 2018",
      "title": "Lớp 6 – CĐ 17 (Xác Suất Cổ Điển): Gieo Hai Xúc Xắc Có Tổng Số Chấm Chia Hết Cho 4",
      "vizTitle": "Bảng Lưới 6×6 Hai Xúc Xắc & Sơ Đồ Cây Phân Nhánh Đồng Khả Năng",
      "vizGuideHtml": "Nhấp vào các đường chéo tổng bằng <b>4, 8, 12</b> trên lưới <code>6 × 6 = 36</code> ô để thấy vì sao <code>(1, 3)</code> và <code>(3, 1)</code> là hai kết quả phân biệt đồng khả năng.",
      "statementHtml": `
        <p>Gieo đồng thời <b>2 con xúc xắc cân đối và đồng chất 6 mặt</b> (các mặt đánh số chấm từ <code>1</code> đến <code>6</code>).</p>
        <p><b>Câu hỏi:</b> Tính xác suất để <b>tổng số chấm xuất hiện trên hai mặt chia hết cho <code>4</code></b> (nhập đáp số dưới dạng phân số tối giản <code>a/b</code>).</p>
      `,
      "answerPlaceholder": "Nhập phân số tối giản a/b (ví dụ 1/4)...",
      "acceptedAnswers": [
        "1/4",
        "0.25",
        "25%"
      ],
      "hints": [
        "Để mọi kết quả đều có cơ hội xuất hiện ngang nhau, hãy tưởng tượng một viên màu Đỏ và một viên màu Xanh: tổng cộng có <code>6 × 6 = 36</code> cặp có thứ tự <code>(a, b)</code>!",
        "Tổng số chấm <code>S = a + b</code> nhỏ nhất là <code>1 + 1 = 2</code> và lớn nhất là <code>6 + 6 = 12</code>. Trong đoạn từ <code>2</code> đến <code>12</code> có những số nào chia hết cho <code>4</code>?",
        "Hãy liệt kê từng cặp <code>(a, b)</code> cho mỗi tổng <code>S ∈ {4, 8, 12}</code> (nhớ tính cả <code>(1, 3)</code> lẫn <code>(3, 1)</code>!), rồi lấy tổng số cặp thuận lợi chia cho <code>36</code> và rút gọn phân số!"
      ],
      "hintHtml": "<b>Gợi ý Socratic:</b> Để mọi kết quả đều có cơ hội xuất hiện ngang nhau, hãy tưởng tượng một viên màu Đỏ và một viên màu Xanh: tổng cộng có <code>6 × 6 = 36</code> cặp có thứ tự <code>(a, b)</code>!",
      "thinkingHtml": `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một con xúc xắc cân đối <code>6</code> mặt có các mặt từ <code>1</code> đến <code>6</code> chấm với cơ hội ngửa lên bằng hệt nhau (gọi là <i>đồng khả năng</i>). <i>Xác suất</i> của một sự kiện trong mô hình đồng khả năng đơn giản là thương số giữa <b>số kết quả thuận lợi</b> chia cho <b>tổng số kết quả có thể xảy ra</b>. Đặc biệt, dù gieo hai xúc xắc cùng lúc, ta vẫn phải phân biệt Viên thứ nhất và Viên thứ hai (ví dụ tưởng tượng 1 viên Đỏ, 1 viên Xanh) để mọi ô trong bảng <code>6 × 6</code> đều có cơ hội ngang nhau!</li>
          <li><b>Câu hỏi mở đường:</b> Nếu chỉ nhìn vào các giá trị tổng có thể xuất hiện là <code>2, 3, 4, ..., 12</code> (gồm <code>11</code> con số) rồi lấy <code>3</code> số chia hết cho <code>4</code> chia cho <code>11</code> thành <code>3/11</code> thì đúng hay sai? Sai ngay từ gốc, vì tổng <code>8</code> có rất nhiều cách tạo thành còn tổng <code>12</code> chỉ xuất hiện khi cả hai viên cùng ngửa mặt <code>6</code>!</li>
          <li><b>Chìa khóa mở bài toán:</b> Đặt kết quả của hai viên thành cặp có thứ tự <code>(a, b)</code> với <code>1 ≤ a, b ≤ 6</code> tạo ra đúng <code>36</code> ô đồng khả năng, sau đó đếm trọn vẹn số ô nằm trên ba đường chéo <code>a + b = 4</code>, <code>a + b = 8</code> và <code>a + b = 12</code>!</li>
        </ul>
      `,
      "solutions": [
        {
          "tab": "Cách 1: Bảng lưới 6×6 ★",
          "title": "Xây dựng không gian mẫu 36 cặp có thứ tự & đếm theo đường chéo tổng",
          "bodyHtml": `
            <p><b>Bước 1 (Thiết lập không gian mẫu đồng khả năng bằng bảng lưới <code>6 × 6</code>):</b> Để không rơi vào bẫy đánh đồng cơ hội của các cặp số, ta ký hiệu <code>a</code> là số chấm xuất hiện trên xúc xắc thứ nhất (có <code>6</code> khả năng đồng đều từ <code>1</code> đến <code>6</code>) và <code>b</code> là số chấm xuất hiện trên xúc xắc thứ hai (cũng có <code>6</code> khả năng độc lập từ <code>1</code> đến <code>6</code>):</p>
            <ul>
              <li>Mỗi kết quả gieo hai xúc xắc tương ứng duy nhất với một cặp có thứ tự <code>(a, b)</code>, tức một ô vuông trong bảng lưới gồm <code>6</code> hàng và <code>6</code> cột.</li>
              <li>Ứng với mỗi giá trị của <code>a</code> luôn đi kèm <code>6</code> giá trị của <code>b</code>, nên tổng số kết quả đồng khả năng của phép thử là <code>n(Ω) = 6 × 6 = 36</code> cặp.</li>
              <li>Lưu ý quan trọng: cặp <code>(1, 3)</code> (viên một ra <code>1</code>, viên hai ra <code>3</code>) và cặp <code>(3, 1)</code> (viên một ra <code>3</code>, viên hai ra <code>1</code>) là <b>hai ô hoàn toàn khác nhau</b> trên bảng lưới, còn cặp <code>(2, 2)</code> chỉ chiếm đúng <b>một ô</b> duy nhất.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu gồm chính xác <code>36</code> cặp kết quả <code>(a, b)</code> có khả năng xuất hiện bằng nhau.</p>

            <p><b>Bước 2 (Chặn miền giá trị của tổng số chấm và lọc các bội của <code>4</code>):</b> Gọi <code>S = a + b</code> là tổng số chấm trên hai mặt ngửa:</p>
            <ul>
              <li>Giá trị nhỏ nhất của <code>S</code> đạt được khi cả hai mặt cùng hiện <code>1</code> chấm: <code>S<sub>min</sub> = 1 + 1 = 2</code>.</li>
              <li>Giá trị lớn nhất của <code>S</code> đạt được khi cả hai mặt cùng hiện <code>6</code> chấm: <code>S<sub>max</sub> = 6 + 6 = 12</code>.</li>
              <li>Trong phạm vi các số tự nhiên từ <code>2</code> đến <code>12</code>, ta lần lượt thử các bội dương của <code>4</code>: <code>4 × 1 = 4</code> (nhận); <code>4 × 2 = 8</code> (nhận); <code>4 × 3 = 12</code> (nhận); còn <code>4 × 4 = 16 &gt; 12</code> vượt khỏi miền giá trị nên dừng lại.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Tổng số chấm <code>S</code> chia hết cho <code>4</code> khi và chỉ khi <code>S</code> nhận một trong ba giá trị rời nhau là <code>4</code>, <code>8</code> hoặc <code>12</code>.</p>

            <p><b>Bước 3 (Liệt kê tuần tự không trùng, không sót các cặp <code>(a, b)</code> cho từng tổng và rút gọn phân số):</b> Với mỗi mức tổng, ta cho <code>a</code> tăng dần từ <code>1</code> đến <code>6</code> rồi tính <code>b = S − a</code> (chỉ nhận khi <code>1 ≤ b ≤ 6</code>):</p>
            <ul>
              <li><b>Trường hợp 1 (<code>a + b = 4</code>):</b> Cho <code>a</code> chạy từ <code>1</code> đến <code>3</code> (vì <code>a ≥ 4</code> làm <code>b ≤ 0</code> loại), ta được các cặp <code>(1, 3)</code>, <code>(2, 2)</code>, <code>(3, 1)</code> ⇒ có <b><code>3</code> cặp</b>.</li>
              <li><b>Trường hợp 2 (<code>a + b = 8</code>):</b> Nếu <code>a = 1</code> thì <code>b = 8 − 1 = 7 &gt; 6</code> (loại vì xúc xắc không có mặt <code>7</code>!). Bắt đầu từ <code>a = 2</code> đến <code>a = 6</code>, ta được các cặp <code>(2, 6)</code>, <code>(3, 5)</code>, <code>(4, 4)</code>, <code>(5, 3)</code>, <code>(6, 2)</code> ⇒ có <b><code>5</code> cặp</b>.</li>
              <li><b>Trường hợp 3 (<code>a + b = 12</code>):</b> Vì mỗi mặt tối đa là <code>6</code> chấm nên chỉ khi cả hai mặt cùng đạt cực đại <code>a = 6, b = 6</code> mới có tổng <code>12</code>, tức cặp duy nhất <code>(6, 6)</code> ⇒ có <b><code>1</code> cặp</b>.</li>
            </ul>
            <p>Cộng ba trường hợp đôi một rời nhau, tổng số kết quả thuận lợi là <code>3 + 5 + 1 = 9</code> cặp. Chia cả tử và mẫu cho ước chung lớn nhất <code>ƯCLN(9, 36) = 9</code>, ta thu được xác suất cần tìm:</p>
            <div class="math-block">P = ${frac('3 + 5 + 1', '6 × 6')} = ${frac('9', '36')} = ${frac('9 ÷ 9', '36 ÷ 9')} = ${frac('1', '4')}</div>
            <p>✅ <b>Chốt Bước 3:</b> Xác suất để tổng số chấm chia hết cho <code>4</code> dưới dạng phân số tối giản là <code>1/4</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng toàn bộ phân phối số cặp của tất cả <code>11</code> tổng từ <code>2</code> đến <code>12</code> theo quy luật tháp đối xứng: số cặp lần lượt là <code>1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1</code> (tổng cộng <code>1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36</code> ô, khớp khít <code>36</code>!). Lấy đúng các vị trí ứng với tổng <code>4</code> (<code>3</code> ô), tổng <code>8</code> (<code>5</code> ô) và tổng <code>12</code> (<code>1</code> ô) cho đúng <code>9</code> ô trên <code>36</code> ô, tức <code>9/36 = 1/4</code>. Vậy đáp số chính xác là <b>1/4</b>.</p>
          `
        },
        {
          "tab": "Cách 2: Sơ đồ cây 2 tầng",
          "title": "Duyệt sơ đồ cây theo kết quả của xúc xắc thứ nhất để ghép mặt bù",
          "bodyHtml": `
            <p><b>Bước 1 (Phân nhánh tầng 1 theo kết quả của xúc xắc thứ nhất):</b> Ta vẽ sơ đồ cây gồm <code>2</code> tầng: tầng 1 biểu diễn kết quả <code>a</code> của xúc xắc thứ nhất gồm <code>6</code> nhánh đồng khả năng (mỗi nhánh có xác suất <code>1/6</code>); từ mỗi nhánh <code>a</code> lại tỏa ra <code>6</code> nhánh con ở tầng 2 biểu diễn kết quả <code>b</code> của xúc xắc thứ hai, tạo thành tổng cộng <code>6 × 6 = 36</code> nhánh lá đồng khả năng.</p>
            <p><b>Bước 2 (Đếm số nhánh lá thuận lợi ở từng nhánh con <code>a = 1..6</code> sao cho <code>a + b</code> chia hết cho <code>4</code>):</b> Ở mỗi nhánh <code>a</code> cố định, ta tìm tất cả các mặt <code>b ∈ {1, 2, 3, 4, 5, 6}</code> để <code>a + b</code> là bội của <code>4</code>:</p>
            <ul>
              <li>Nhánh <code>a = 1</code>: cần <code>1 + b ∈ {4, 8}</code> ⇒ chỉ nhận <code>b = 3</code> (vì <code>b = 7 &gt; 6</code> loại) ⇒ có <code>1</code> nhánh lá.</li>
              <li>Nhánh <code>a = 2</code>: cần <code>2 + b ∈ {4, 8}</code> ⇒ nhận <code>b = 2</code> và <code>b = 6</code> ⇒ có <code>2</code> nhánh lá.</li>
              <li>Nhánh <code>a = 3</code>: cần <code>3 + b ∈ {4, 8}</code> ⇒ nhận <code>b = 1</code> và <code>b = 5</code> ⇒ có <code>2</code> nhánh lá.</li>
              <li>Nhánh <code>a = 4</code>: cần <code>4 + b ∈ {8}</code> ⇒ chỉ nhận <code>b = 4</code> ⇒ có <code>1</code> nhánh lá.</li>
              <li>Nhánh <code>a = 5</code>: cần <code>5 + b ∈ {8}</code> ⇒ chỉ nhận <code>b = 3</code> ⇒ có <code>1</code> nhánh lá.</li>
              <li>Nhánh <code>a = 6</code>: cần <code>6 + b ∈ {8, 12}</code> ⇒ nhận <code>b = 2</code> và <code>b = 6</code> ⇒ có <code>2</code> nhánh lá.</li>
            </ul>
            <div class="math-block">Tổng số nhánh lá thuận lợi = 1 + 2 + 2 + 1 + 1 + 2 = 9 &nbsp;⇒&nbsp; P = ${frac('9', '36')} = ${frac('1', '4')}</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy vẻ đẹp cân bằng kỳ diệu không: cứ mỗi cụm 4 mặt liên tiếp <code>{1, 2, 3, 4}</code> có <code>1 + 2 + 2 + 1 = 6</code> nhánh thuận lợi, hai mặt dư <code>{5, 6}</code> góp thêm <code>1 + 2 = 3</code> nhánh, tổng cộng <code>6 + 3 = 9</code> nhánh trên <code>36</code> nhánh, đối chiếu trùng khớp 100% đáp số <b>1/4</b> của Cách 1!</p>
          `
        },
        {
          "tab": "Cách 3: Đồng dư mod 4",
          "title": "Gom nhóm 6 mặt xúc xắc theo số dư khi chia cho 4 — Tư duy Số học kết hợp Xác suất",
          "bodyHtml": `
            <p><b>Bước 1 (Phân loại <code>6</code> mặt xúc xắc theo số dư khi chia cho <code>4</code>):</b> Thay vì cộng từng cặp số chấm cụ thể, ta nhận xét rằng tổng <code>a + b</code> chia hết cho <code>4</code> khi và chỉ khi tổng hai số dư của <code>a</code> và <code>b</code> khi chia cho <code>4</code> là <code>0</code> hoặc <code>4</code>. Chia tập <code>{1, 2, 3, 4, 5, 6}</code> thành <code>4</code> giỏ số dư modulo <code>4</code>:</p>
            <ul>
              <li><b>Giỏ dư <code>0</code>:</b> gồm <code>{4}</code> ⇒ có <code>1</code> mặt.</li>
              <li><b>Giỏ dư <code>1</code>:</b> gồm <code>{1, 5}</code> ⇒ có <code>2</code> mặt.</li>
              <li><b>Giỏ dư <code>2</code>:</b> gồm <code>{2, 6}</code> ⇒ có <code>2</code> mặt.</li>
              <li><b>Giỏ dư <code>3</code>:</b> gồm <code>{3}</code> ⇒ có <code>1</code> mặt (tổng kiểm tra: <code>1 + 2 + 2 + 1 = 6</code> mặt ✓).</li>
            </ul>
            <p><b>Bước 2 (Ghép cặp các giỏ số dư bù nhau thành bội của <code>4</code> theo quy tắc nhân):</b> Có đúng <code>4</code> kiểu ghép cặp số dư <code>(r<sub>1</sub>, r<sub>2</sub>)</code> của hai viên xúc xắc để <code>r<sub>1</sub> + r<sub>2</sub></code> chia hết cho <code>4</code> là <code>(0, 0)</code>, <code>(1, 3)</code>, <code>(2, 2)</code> và <code>(3, 1)</code>:</p>
            <div class="math-block">Số cặp thuận lợi = (1 × 1) + (2 × 1) + (2 × 2) + (1 × 2) = 1 + 2 + 4 + 2 = 9<br/>⇒ P = ${frac('9', '6 × 6')} = ${frac('9', '36')} = ${frac('1', '4')}</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp gom giỏ đồng dư cực mạnh khi mở rộng lên xúc xắc <code>20</code> mặt (icosahedron) hoặc <code>100</code> mặt mà không cần kẻ bảng! Với xúc xắc <code>6</code> mặt chuẩn, cả ba phương pháp độc lập đều dẫn tới phân số tối giản duy nhất là <b>1/4</b>.</p>
          `
        }
      ],
      "trapHtml": `<div class="trap-title">⚠ Bẫy kinh điển: Đánh đồng 11 giá trị tổng (3/11) hoặc gộp nhầm cặp không kể thứ tự (6/21)!</div><b>Sai lầm 1:</b> Thấy tổng số chấm chạy từ <code>2</code> đến <code>12</code> có <code>11</code> số, trong đó có <code>3</code> số chia hết cho <code>4</code> là <code>{4, 8, 12}</code> nên kết luận vội xác suất là <code>3/11</code> — sai vì tổng <code>8</code> xuất hiện gấp <code>5</code> lần tổng <code>12</code>!<br/><b>Sai lầm 2:</b> Không phân biệt hai viên xúc xắc nên đếm chỉ có <code>21</code> cặp không thứ tự và <code>6</code> cặp thuận lợi <code>{1,3}, {2,2}, {2,6}, {3,5}, {4,4}, {6,6}</code> rồi trả lời <code>6/21 = 2/7</code> — sai vì cặp lệch <code>{1, 3}</code> gồm <code>2</code> ô <code>(1,3), (3,1)</code> dễ xảy ra gấp đôi cặp kép <code>(2,2)</code>!`,
      "mindsetHtml": `
        <p>• <b>Nguyên lý bất biến Không gian mẫu Đồng khả năng:</b> Trong mọi bài toán xác suất cổ điển nhiều vật giống nhau (2 đồng xu, 2 xúc xắc, 3 viên bi cùng màu), hãy luôn <b>dán nhãn phân biệt từng vật</b> (Viên 1 – Viên 2, Thẻ Đ₁ – Đ₂ – Đ₃) để mỗi phần tử sơ cấp đều có trọng số bằng hệt nhau!</p>
        <p>• <b>Liên hệ Khoa học Máy tính &amp; Lý thuyết Trò chơi:</b> Phân phối tổng hai xúc xắc tạo thành hình tam giác đối xứng (đỉnh cao nhất tại tổng <code>7</code> với xác suất <code>6/36 = 1/6</code>) là nền tảng tính kỳ vọng trong trò chơi Catan, mô phỏng Monte Carlo và thuật toán tích chập rời rạc (Discrete Convolution) trong xử lý tín hiệu số.</p>
      `,
      "finalAnswerHtml": `Đáp số chính thức: <b>1/4</b> (tương đương <code>0.25</code> hay <code>25%</code>). Trên bảng lưới <code>6 × 6 = 36</code> cặp kết quả có thứ tự đồng khả năng <code>(a, b)</code>, tổng <code>a + b</code> chia hết cho <code>4</code> gồm <code>3</code> cặp tổng <code>4</code>, <code>5</code> cặp tổng <code>8</code> và <code>1</code> cặp tổng <code>12</code>, cho xác suất <code>9/36 = 1/4</code>.`,
      "answerCalcHtml": `Không gian mẫu có <code>6 × 6 = 36</code> cặp có thứ tự. Số cặp có tổng thuộc <code>{4, 8, 12}</code> lần lượt là <code>3 + 5 + 1 = 9</code> cặp, suy ra xác suất <code>9/36 =</code> <b>1/4</b>.`,
      "answerVerifyHtml": `Kiểm chứng bằng đồng dư modulo <code>4</code>: số mặt dư <code>0, 1, 2, 3</code> lần lượt là <code>1, 2, 2, 1</code>; ghép cặp bù nhau cho <code>1×1 + 2×1 + 2×2 + 1×2 = 9</code> cặp trên <code>36</code>, khớp 100%.`,
      "exam2": {
        "title": "Đề 2 (IKMC Kangaroo & AMC 8): Rút Liên Tiếp 2 Thẻ Không Hoàn Lại Khác Màu",
        "exam": "IKMC Kangaroo & AMC 8",
        "twistSummary": "Chuyển từ hai phép thử độc lập sang rút liên tiếp KHÔNG hoàn lại (số thẻ giảm từ 5 xuống 4 làm thay đổi mẫu số tầng 2 của sơ đồ cây).",
        "statementHtml": `
          <p>Một chiếc hộp kín có <b>3 tấm thẻ màu Đỏ</b> và <b>2 tấm thẻ màu Xanh</b> có kích thước giống hệt nhau. Bạn Bình rút ngẫu nhiên liên tiếp <b>2 tấm thẻ không hoàn lại</b> (thẻ rút ra ở lần đầu không bỏ lại vào hộp).</p>
          <p><b>Câu hỏi:</b> Tính xác suất để <b>hai tấm thẻ rút ra khác màu nhau</b> (nhập đáp số dưới dạng phân số tối giản <code>a/b</code>).</p>
        `,
        "answerPlaceholder": "Nhập phân số tối giản a/b (ví dụ 3/5)...",
        "acceptedAnswers": [
          "3/5",
          "0.6",
          "60%"
        ],
        "hints": [
          "Hãy đánh số riêng từng thẻ là <code>Đ<sub>1</sub>, Đ<sub>2</sub>, Đ<sub>3</sub>, X<sub>1</sub>, X<sub>2</sub></code>! Lần đầu có <code>5</code> cách rút, vì không hoàn lại nên lần hai chỉ còn <code>4</code> thẻ để rút!",
          "Hai thẻ rút ra khác màu xảy ra theo ĐÚNG HAI NHÁNH trên sơ đồ cây: (Lần 1 Đỏ rồi Lần 2 Xanh) HOẶC (Lần 1 Xanh rồi Lần 2 Đỏ)!",
          "Đếm số cặp có thứ tự cho từng nhánh: Nhánh Đỏ–Xanh có <code>3 × 2</code> cặp, nhánh Xanh–Đỏ có <code>2 × 3</code> cặp, rồi chia cho tổng số cặp <code>5 × 4 = 20</code>!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Hãy đánh số riêng từng thẻ là <code>Đ<sub>1</sub>, Đ<sub>2</sub>, Đ<sub>3</sub>, X<sub>1</sub>, X<sub>2</sub></code>! Lần đầu có <code>5</code> cách rút, vì không hoàn lại nên lần hai chỉ còn <code>4</code> thẻ để rút!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Rút không hoàn lại</i> nghĩa là rút thẻ thứ nhất ra rồi cầm luôn trên tay, không bỏ trả vào hộp trước khi rút thẻ thứ hai. Vì vậy lúc rút lần đầu hộp có đủ <code>3 + 2 = 5</code> thẻ, nhưng tới lúc rút lần hai trong hộp chỉ còn lại <code>5 − 1 = 4</code> thẻ!</li>
            <li><b>Câu hỏi mở đường:</b> Nhiều bạn lấy xác suất rút Đỏ là <code>3/5</code> nhân với xác suất rút Xanh là <code>2/4</code> được <code>6/20 = 3/10</code> rồi dừng lại — tại sao kết quả đó mới chỉ đúng một nửa sự thật?</li>
            <li><b>Chìa khóa mở bài toán:</b> Đề bài chỉ yêu cầu "hai thẻ khác màu nhau" chứ không bắt buộc thẻ Đỏ phải ra trước! Ta phải cộng đủ <b>cả hai chiều thứ tự rời nhau</b> trên sơ đồ cây: <code>(Đỏ trước, Xanh sau)</code> và <code>(Xanh trước, Đỏ sau)</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Đánh số phân biệt <code>5</code> tấm thẻ để lập không gian mẫu đồng khả năng không hoàn lại):</b> Giống bài toán hai xúc xắc ở Đề 1, để mọi kết quả đều có cơ hội ngang nhau, ta dán nhãn ngầm cho <code>3</code> thẻ Đỏ là <code>Đ<sub>1</sub>, Đ<sub>2</sub>, Đ<sub>3</sub></code> và <code>2</code> thẻ Xanh là <code>X<sub>1</sub>, X<sub>2</sub></code>:</p>
          <ul>
            <li>Ở lần rút thứ nhất, hộp có đủ <code>3 + 2 = 5</code> tấm thẻ nên có <code>5</code> lựa chọn đồng khả năng.</li>
            <li>Vì rút <b>không hoàn lại</b>, tấm thẻ vừa rút không được bỏ lại vào hộp, nên ở lần rút thứ hai trong hộp chỉ còn đúng <code>5 − 1 = 4</code> tấm thẻ để chọn.</li>
            <li>Theo quy tắc nhân trên sơ đồ cây hai tầng, tổng số cặp kết quả có thứ tự <code>(thẻ 1, thẻ 2)</code> đồng khả năng là <code>5 × 4 = 20</code> cặp.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu của phép rút liên tiếp 2 thẻ không hoàn lại gồm chính xác <code>20</code> cặp có thứ tự.</p>

          <p><b>Bước 2 (Phân tách sự kiện "hai thẻ khác màu" thành hai nhánh thứ tự rời nhau trên sơ đồ cây):</b> Để hai tấm thẻ rút ra khác màu nhau, bắt buộc phải có một thẻ Đỏ và một thẻ Xanh. Theo thứ tự rút trước – sau, chỉ có đúng hai trường hợp không chồng lấn:</p>
          <ul>
            <li><b>Nhánh A (Lần 1 rút được thẻ Đỏ, Lần 2 rút được thẻ Xanh):</b> Lần 1 có <code>3</code> cách chọn thẻ Đỏ từ <code>{Đ<sub>1</sub>, Đ<sub>2</sub>, Đ<sub>3</sub>}</code>. Khi đã cầm 1 thẻ Đỏ ra ngoài, trong hộp vẫn còn nguyên vẹn cả <code>2</code> thẻ Xanh <code>{X<sub>1</sub>, X<sub>2</sub>}</code> cho lần 2 chọn. Số cặp thuận lợi của nhánh A là <code>3 × 2 = 6</code> cặp: <code>(Đ<sub>1</sub>, X<sub>1</sub>), (Đ<sub>1</sub>, X<sub>2</sub>), (Đ<sub>2</sub>, X<sub>1</sub>), (Đ<sub>2</sub>, X<sub>2</sub>), (Đ<sub>3</sub>, X<sub>1</sub>), (Đ<sub>3</sub>, X<sub>2</sub>)</code>.</li>
            <li><b>Nhánh B (Lần 1 rút được thẻ Xanh, Lần 2 rút được thẻ Đỏ):</b> Lần 1 có <code>2</code> cách chọn thẻ Xanh từ <code>{X<sub>1</sub>, X<sub>2</sub>}</code>. Khi đã cầm 1 thẻ Xanh ra ngoài, trong hộp vẫn còn đủ cả <code>3</code> thẻ Đỏ cho lần 2 chọn. Số cặp thuận lợi của nhánh B là <code>2 × 3 = 6</code> cặp.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tổng số cặp kết quả thuận lợi để hai thẻ khác màu là <code>6 + 6 = 12</code> cặp.</p>

          <p><b>Bước 3 (Tính tỉ số xác suất và rút gọn về phân số tối giản):</b> Lấy tổng số cặp thuận lợi chia cho tổng số cặp của không gian mẫu, sau đó chia cả tử và mẫu cho <code>ƯCLN(12, 20) = 4</code>:</p>
          <div class="math-block">P(khác màu) = ${frac('3 × 2 + 2 × 3', '5 × 4')} = ${frac('6 + 6', '20')} = ${frac('12', '20')} = ${frac('12 ÷ 4', '20 ÷ 4')} = ${frac('3', '5')}</div>
          <p>✅ <b>Chốt Bước 3:</b> Xác suất hai thẻ rút ra khác màu nhau là <code>3/5</code> (hay <code>0.6</code>, tức <code>60%</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng biến cố đối &amp; Kết luận):</b> Ta kiểm tra tổng toàn bộ <code>20</code> cặp trong hộp bằng cách đếm nốt phần còn lại (hai thẻ <i>cùng màu</i>): cùng màu Đỏ có <code>3 × 2 = 6</code> cặp (vì rút 1 thẻ Đỏ rồi chỉ còn 2 thẻ Đỏ); cùng màu Xanh có <code>2 × 1 = 2</code> cặp (vì rút 1 thẻ Xanh rồi chỉ còn 1 thẻ Xanh). Cộng cả 4 nhánh của sơ đồ cây: <code>6 + 6 + 6 + 2 = 20</code> cặp khớp tuyệt đối không sót nhánh nào, đồng thời <code>1 − (6 + 2)/20 = 1 − 8/20 = 12/20 = 3/5</code>! Vậy đáp số chính xác là <b>3/5</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Quy đổi về rút đồng thời một cặp 2 thẻ không phân biệt thứ tự):</b> Rút liên tiếp <code>2</code> thẻ không hoàn lại mà chỉ quan tâm bộ hai màu cuối cùng trên tay hoàn toàn tương đương với việc thò tay bốc đồng thời một cặp <code>2</code> thẻ từ <code>5</code> thẻ <code>{Đ<sub>1</sub>, Đ<sub>2</sub>, Đ<sub>3</sub>, X<sub>1</sub>, X<sub>2</sub>}</code>. Vì mỗi bộ 2 thẻ không thứ tự sinh ra đúng <code>2</code> cách xếp trước – sau, nên tổng số cặp 2 thẻ không kể thứ tự là <code>(5 × 4) ÷ 2 = 10</code> cặp đồng khả năng.</p>
          <p><b>Bước 2 (Ghép trực tiếp 1 thẻ Đỏ với 1 thẻ Xanh):</b> Muốn bộ 2 thẻ trên tay khác màu, ta chỉ việc chọn <code>1</code> thẻ Đỏ trong <code>3</code> thẻ Đỏ (<code>3</code> cách) ghép đôi với <code>1</code> thẻ Xanh trong <code>2</code> thẻ Xanh (<code>2</code> cách), thu được đúng <code>3 × 2 = 6</code> cặp khác màu:</p>
          <div class="math-block">Tổng số cặp đôi không thứ tự = ${frac('5 × 4', '2')} = 10 &nbsp;;&nbsp; Số cặp khác màu = 3 × 2 = 6<br/>⇒ P(khác màu) = ${frac('6', '10')} = ${frac('3', '5')}</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra <code>10 − 6 = 4</code> cặp cùng màu còn lại gồm <code>3</code> cặp Đỏ–Đỏ (<code>{Đ<sub>1</sub>,Đ<sub>2</sub>}, {Đ<sub>1</sub>,Đ<sub>3</sub>}, {Đ<sub>2</sub>,Đ<sub>3</sub>}</code>) và <code>1</code> cặp Xanh–Xanh (<code>{X<sub>1</sub>,X<sub>2</sub>}</code>), tổng <code>3 + 1 + 6 = 10</code> cặp khớp 100%, khẳng định chắc chắn đáp số <b>3/5</b>.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Hai cái bẫy chí mạng của bài toán Rút Không Hoàn Lại</div><b>Bẫy 1 (Quên giảm mẫu số):</b> Giữ nguyên mẫu số <code>5</code> ở lần rút thứ hai như rút có hoàn lại, tính sai thành <code>(3/5)×(2/5) + (2/5)×(3/5) = 12/25</code>!<br/><b>Bẫy 2 (Thiếu chiều đảo thứ tự):</b> Chỉ tính nhánh "Đỏ trước – Xanh sau" được <code>(3/5)×(2/4) = 3/10</code> mà quên cộng nhánh "Xanh trước – Đỏ sau" cũng bằng <code>(2/5)×(3/4) = 3/10</code>!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>3/5</b> (tương đương <code>0.6</code> hay <code>60%</code>). Rút liên tiếp <code>2</code> thẻ không hoàn lại từ <code>5</code> thẻ tạo ra <code>5 × 4 = 20</code> cặp có thứ tự đồng khả năng; hai nhánh khác màu (Đỏ–Xanh và Xanh–Đỏ) có <code>3 × 2 + 2 × 3 = 12</code> cặp, rút gọn <code>12/20 = 3/5</code>.`,
        "answerCalcHtml": `Tổng số cặp rút có thứ tự không hoàn lại là <code>5 × 4 = 20</code>. Hai nhánh Đỏ–Xanh (<code>3 × 2 = 6</code>) và Xanh–Đỏ (<code>2 × 3 = 6</code>) cho <code>12/20 =</code> <b>3/5</b>.`,
        "answerVerifyHtml": `Kiểm chứng qua biến cố đối (cùng màu): cùng Đỏ có <code>3 × 2 = 6</code> cặp, cùng Xanh có <code>2 × 1 = 2</code> cặp; xác suất khác màu là <code>1 − (6 + 2)/20 = 12/20 = 3/5</code>, khớp 100%.`
      },
      "exam3": {
        "title": "Đề 3 (SASMO & MATHCOUNTS Sprint): Vòng Quay Hình Quạt Lệch Góc & Biến Cố Đối",
        "exam": "SASMO & MATHCOUNTS Sprint",
        "twistSummary": "Các ô màu trên vòng quay có góc ở tâm KHÔNG bằng nhau (120°, 90°, 90°, 60°); kết hợp kỹ thuật Biến cố đối cho cụm từ khóa \"ít nhất một lần\".",
        "statementHtml": `
          <p>Một vòng quay trúng thưởng hình tròn cân đối được chia thành <b>4 hình quạt màu</b> với số đo góc ở tâm lần lượt là: <b>Vàng <code>120°</code></b>, <b>Xanh <code>90°</code></b>, <b>Đỏ <code>90°</code></b> và <b>Tím <code>60°</code></b>. Bạn An quay vòng quay <b>2 lần độc lập</b> (giả sử kim không dừng đúng trên vạch kẻ ranh giới).</p>
          <p><b>Câu hỏi:</b> Tính xác suất để <b>có ít nhất một lần kim dừng ở ô màu Vàng</b> (nhập phân số tối giản <code>a/b</code>).</p>
        `,
        "answerPlaceholder": "Nhập phân số tối giản a/b (ví dụ 5/9)...",
        "acceptedAnswers": [
          "5/9"
        ],
        "hints": [
          "Cẩn thận! Bốn ô màu KHÔNG rộng bằng nhau nên xác suất vào ô Vàng không phải <code>1/4</code>! Hãy lấy góc của ô Vàng <code>120°</code> chia cho cả vòng tròn <code>360°</code> trước!",
          "Cụm từ \"ít nhất một lần vào ô Vàng\" gồm tới 3 trường hợp (Vàng–Khác, Khác–Vàng, Vàng–Vàng). Mặt trái ngược hoàn toàn (biến cố đối) của nó chỉ là 1 trường hợp duy nhất nào?",
          "Mỗi lần quay, xác suất vào Vàng là <code>1/3</code> nên xác suất KHÔNG vào Vàng là <code>1 − 1/3 = 2/3</code>. Tính xác suất cả 2 lần đều không vào Vàng rồi lấy <code>1</code> trừ đi kết quả đó!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Cẩn thận! Bốn ô màu KHÔNG rộng bằng nhau nên xác suất vào ô Vàng không phải <code>1/4</code>! Hãy lấy góc của ô Vàng <code>120°</code> chia cho cả vòng tròn <code>360°</code> trước!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Cả một vòng tròn khép kín có tổng số đo góc ở tâm là <code>360°</code>. Khi quay một vòng quay cân đối, cơ hội kim dừng ở một hình quạt tỉ lệ thuận với độ mở góc của hình quạt đó (gọi là <i>xác suất hình học theo góc</i>). Còn <i>biến cố đối</i> của sự kiện A là phần ngược lại hoàn toàn với A: tổng xác suất của A và biến cố đối luôn bằng <code>1</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Thấy vòng quay chia làm <code>4</code> màu, nếu nhắm mắt viết xác suất vào ô Vàng là <code>1/4</code> thì sập bẫy ngay, vì ô Vàng rộng tới <code>120°</code> — gấp đôi ô Tím <code>60°</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Chia cả vòng tròn <code>360°</code> thành <code>3</code> múi đều nhau <code>120°</code> thì ô Vàng chiếm đúng <code>1</code> múi (<code>1/3</code>), còn miền Không-Vàng chiếm <code>2</code> múi (<code>2/3</code>). Sau đó dùng biến cố đối: <code>P(ít nhất 1 lần Vàng) = 1 − P(cả 2 lần đều Không-Vàng)</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Kiểm tra tổng góc vòng tròn và quy đổi về các múi đồng khả năng <code>120°</code>):</b> Trước tiên ta kiểm tra tổng số đo góc ở tâm của bốn hình quạt trên vòng quay: <code>120° + 90° + 90° + 60° = 360°</code> (khép kín đúng một đường tròn):</p>
          <ul>
            <li>Hình quạt màu Vàng có góc ở tâm <code>120°</code>, chiếm tỉ lệ diện tích vòng quay là <code>120° ÷ 360° = 1/3</code>.</li>
            <li>Ba hình quạt còn lại (Xanh <code>90°</code>, Đỏ <code>90°</code>, Tím <code>60°</code>) hợp thành miền <b>Không-Vàng</b> có tổng góc là <code>90° + 90° + 60° = 240°</code>, chiếm tỉ lệ <code>240° ÷ 360° = 2/3</code>.</li>
            <li>Để đưa về mô hình đếm ô cực kỳ trực quan cho học sinh Lớp 6, ta chia vòng tròn <code>360°</code> thành <b><code>3</code> múi bằng hệt nhau</b>, mỗi múi rộng <code>120°</code>: Múi <code>V</code> (ô Vàng <code>120°</code>), Múi <code>K<sub>1</sub></code> (<code>120°</code> Không-Vàng thứ nhất) và Múi <code>K<sub>2</sub></code> (<code>120°</code> Không-Vàng thứ hai). Khi đó mỗi lần quay có đúng <code>3</code> kết quả đồng khả năng <code>{V, K<sub>1</sub>, K<sub>2</sub>}</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trong một lần quay, xác suất trúng ô Vàng là <code>1/3</code> và xác suất không trúng ô Vàng là <code>2/3</code>.</p>

          <p><b>Bước 2 (Sử dụng chiến thuật Biến cố đối cho hai lần quay độc lập):</b> Khi quay <code>2</code> lần độc lập trên vòng quay <code>3</code> múi đều nhau <code>{V, K<sub>1</sub>, K<sub>2</sub>}</code>, không gian mẫu tạo thành bảng lưới <code>3 × 3 = 9</code> cặp kết quả đồng khả năng:</p>
          <ul>
            <li>Sự kiện đề bài hỏi là <b>"có ít nhất một lần kim dừng ở ô Vàng"</b> (tức dừng ở Vàng đúng <code>1</code> lần hoặc cả <code>2</code> lần).</li>
            <li>Sự kiện trái ngược hoàn toàn (biến cố đối) là <b>"cả hai lần quay đều KHÔNG dừng ở ô Vàng"</b>: lần 1 phải rơi vào một trong <code>2</code> múi <code>{K<sub>1</sub>, K<sub>2</sub>}</code> (<code>2</code> cách), và lần 2 độc lập cũng phải rơi vào một trong <code>2</code> múi <code>{K<sub>1</sub>, K<sub>2</sub>}</code> (<code>2</code> cách).</li>
            <li>Theo quy tắc nhân, số ô mà cả hai lần đều trượt khỏi màu Vàng là <code>2 × 2 = 4</code> ô (gồm <code>(K<sub>1</sub>, K<sub>1</sub>), (K<sub>1</sub>, K<sub>2</sub>), (K<sub>2</sub>, K<sub>1</sub>), (K<sub>2</sub>, K<sub>2</sub>)</code>), ứng với xác suất biến cố đối là <code>4/9</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Xác suất để không có lần nào kim dừng ở ô Vàng là <code>(2/3) × (2/3) = 4/9</code>.</p>

          <p><b>Bước 3 (Lấy tổng xác suất <code>1</code> trừ đi xác suất biến cố đối):</b> Loại bỏ <code>4</code> ô trượt cả hai lần ra khỏi tổng số <code>9</code> ô đồng khả năng, toàn bộ <code>9 − 4 = 5</code> ô còn lại đều có ít nhất một lần kim chỉ vào ô Vàng:</p>
          <div class="math-block">P(ít nhất 1 lần Vàng) = 1 − P(0 lần Vàng) = 1 − (${frac('2', '3')} × ${frac('2', '3')}) = 1 − ${frac('4', '9')} = ${frac('5', '9')}</div>
          <p>Vì <code>ƯCLN(5, 9) = 1</code> nên phân số <code>5/9</code> đã tối giản.</p>
          <p>✅ <b>Chốt Bước 3:</b> Xác suất cần tìm dưới dạng phân số tối giản là <code>5/9</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc bằng cách liệt kê đủ 9 ô của lưới <code>3 × 3</code> &amp; Kết luận):</b> Trong <code>9</code> cặp kết quả đồng khả năng của <code>{V, K<sub>1</sub>, K<sub>2</sub>} × {V, K<sub>1</sub>, K<sub>2</sub>}</code>, các cặp có mặt chữ <code>V</code> gồm: hàng đầu <code>(V, V), (V, K<sub>1</sub>), (V, K<sub>2</sub>)</code> là <code>3</code> ô; cột đầu trừ góc trùng còn thêm <code>(K<sub>1</sub>, V)</code> và <code>(K<sub>2</sub>, V)</code> là <code>2</code> ô; tổng cộng <code>3 + 2 = 5</code> ô thuận lợi trên <code>9</code> ô! Vậy xác suất chính xác là <b>5/9</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Chia trực tiếp thành 3 trường hợp thuận lợi đôi một xung khắc trên Sơ đồ Cây):</b> Không dùng biến cố đối, ta có thể liệt kê trực tiếp các nhánh thỏa mãn "ít nhất một lần dừng ở ô Vàng" dựa trên xác suất từng lần <code>P(V) = 120°/360° = 1/3</code> và <code>P(K) = 240°/360° = 2/3</code>:</p>
          <ul>
            <li><b>Trường hợp 1 (Lần 1 trúng Vàng, Lần 2 Không-Vàng):</b> xác suất là <code>(1/3) × (2/3) = 2/9</code>.</li>
            <li><b>Trường hợp 2 (Lần 1 Không-Vàng, Lần 2 trúng Vàng):</b> xác suất là <code>(2/3) × (1/3) = 2/9</code>.</li>
            <li><b>Trường hợp 3 (Cả hai lần cùng trúng Vàng):</b> xác suất là <code>(1/3) × (1/3) = 1/9</code>.</li>
          </ul>
          <p><b>Bước 2 (Cộng xác suất của ba nhánh rời nhau):</b> Vì ba trường hợp trên không thể đồng thời xảy ra trong cùng một lượt chơi 2 lần quay, ta cộng ba phân số cùng mẫu số <code>9</code>:</p>
          <div class="math-block">P = ${frac('2', '9')} + ${frac('2', '9')} + ${frac('1', '9')} = ${frac('2 + 2 + 1', '9')} = ${frac('5', '9')}</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể áp dụng công thức bù trừ xác suất hợp hai sự kiện: <code>P(Lần 1 Vàng ∪ Lần 2 Vàng) = 1/3 + 1/3 − (1/3 × 1/3) = 2/3 − 1/9 = 6/9 − 1/9 = 5/9</code>. Khi cộng thêm nhánh trượt cả hai lần (<code>(2/3) × (2/3) = 4/9</code>) vào <code>5/9</code> ta thu được tổng toàn bộ sơ đồ cây bằng đúng <code>9/9 = 1</code> không thừa không thiếu nhánh nào. Cả ba con đường đều hội tụ về đáp số duy nhất <b>5/9</b>!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Hai cái bẫy kinh điển của Vòng Quay Hình Quạt</div><b>Bẫy 1 (Đếm số màu thay vì đo góc):</b> Thấy có 4 màu Vàng, Xanh, Đỏ, Tím nên gán bừa xác suất vào Vàng là <code>1/4</code>, tính ra <code>1 − (3/4)<sup>2</sup> = 7/16</code> (sai hoàn toàn vì góc các quạt khác nhau!).<br/><b>Bẫy 2 (Cộng trùng phần giao):</b> Lấy <code>1/3 + 1/3 = 2/3</code> mà quên trừ đi <code>1/9</code> trường hợp cả hai lần cùng vào ô Vàng bị đếm 2 lần!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>5/9</b>. Ô Vàng rộng <code>120°</code> trên vòng tròn <code>360°</code> nên mỗi lần quay có xác suất trúng Vàng là <code>1/3</code> và trượt Vàng là <code>2/3</code>; qua <code>2</code> lần quay độc lập, xác suất ít nhất một lần trúng Vàng là <code>1 − (2/3)<sup>2</sup> = 5/9</code>.`,
        "answerCalcHtml": `Xác suất vào Vàng mỗi lần là <code>120°/360° = 1/3</code>, không vào Vàng là <code>2/3</code>. Dùng biến cố đối cho 2 lần độc lập: <code>1 − (2/3) × (2/3) = 1 − 4/9 =</code> <b>5/9</b>.`,
        "answerVerifyHtml": `Kiểm chứng trực tiếp bằng tổng 3 nhánh rời nhau (Vàng–Khác, Khác–Vàng, Vàng–Vàng): <code>2/9 + 2/9 + 1/9 = 5/9</code>, cộng nhánh Khác–Khác <code>4/9</code> vừa tròn <code>1</code>, khớp 100%.`
      },
      "exam4": {
        "title": "Đề 4 (AMC 8 Câu 21 & Khảo Sát 2×2): Xác Suất Trên Không Gian Mẫu Thu Hẹp",
        "exam": "AMC 8 Câu 21 & Khảo sát 2×2",
        "twistSummary": "Kết hợp Bảng tần số 2×2 / Sơ đồ Venn tìm phần giao với câu hỏi Xác suất có điều kiện (chỉ chọn ngẫu nhiên TRONG SỐ các bạn có nuôi Chó!).",
        "statementHtml": `
          <p>Khảo sát <b>40 học sinh</b> của lớp 6A về thú cưng ở nhà thu được kết quả: có <b>18 bạn nuôi Chó</b>, <b>16 bạn nuôi Mèo</b>, và <b>12 bạn không nuôi con nào</b> trong hai loài trên.</p>
          <p><b>Câu hỏi:</b> Cô giáo gọi ngẫu nhiên <b>1 bạn trong số các bạn có nuôi Chó</b>. Tính xác suất để bạn được gọi <b>cũng nuôi cả Mèo</b> (nhập phân số tối giản <code>a/b</code>).</p>
        `,
        "answerPlaceholder": "Nhập phân số tối giản a/b (ví dụ 1/3)...",
        "acceptedAnswers": [
          "1/3"
        ],
        "hints": [
          "Cả lớp có <code>40</code> bạn, trừ đi <code>12</code> bạn không nuôi con nào thì còn bao nhiêu bạn nuôi ÍT NHẤT một trong hai loài (Chó hoặc Mèo)?",
          "Tổng số lượt đăng ký nuôi Chó và nuôi Mèo là <code>18 + 16 = 34</code>, nhiều hơn số bạn thực tế có nuôi thú cưng! Phần dôi ra đó chính là số bạn nuôi CẢ HAI loài!",
          "Đọc thật kỹ mẫu số của câu hỏi: cô giáo chọn ngẫu nhiên 1 bạn TRONG SỐ CÁC BẠN CÓ NUÔI CHÓ (tức mẫu số là <code>18</code> chứ không phải <code>40</code>!)!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Cả lớp có <code>40</code> bạn, trừ đi <code>12</code> bạn không nuôi con nào thì còn bao nhiêu bạn nuôi ÍT NHẤT một trong hai loài (Chó hoặc Mèo)?",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong bài toán khảo sát hai nhóm có chồng lấn (vừa nuôi Chó vừa nuôi Mèo), khi cộng số bạn nuôi Chó với số bạn nuôi Mèo thì những bạn nuôi <i>cả hai con</i> được đếm tới <code>2</code> lần! Đặc biệt, khi đề bài nói <b>"chọn ngẫu nhiên 1 bạn trong số các bạn có nuôi Chó"</b>, nghĩa là phạm vi chọn (mẫu số xác suất) đã thu hẹp lại chỉ gồm <code>18</code> bạn nuôi Chó chứ không còn là <code>40</code> bạn cả lớp nữa!</li>
            <li><b>Câu hỏi mở đường:</b> Rất nhiều thí sinh AMC 8 tìm ra đúng <code>6</code> bạn nuôi cả Chó lẫn Mèo nhưng tới bước cuối lại quen tay lấy <code>6 ÷ 40 = 3/20</code> và mất điểm đáng tiếc nhất bài thi!</li>
            <li><b>Chìa khóa mở bài toán:</b> Bước đầu dùng nguyên lý bù trừ (hoặc bảng chéo <code>2 × 2</code>) tìm số bạn nuôi cả hai loài; bước sau đặt đúng mẫu số là nhóm <code>18</code> bạn nuôi Chó!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Tìm số học sinh nuôi ít nhất một trong hai loài Chó hoặc Mèo):</b> Cả lớp 6A có tất cả <code>40</code> học sinh được chia thành hai bộ phận hoàn toàn tách biệt: nhóm có nuôi thú cưng (Chó, Mèo hoặc cả hai) và nhóm không nuôi con nào trong hai loài:</p>
          <ul>
            <li>Đề bài cho biết có <code>12</code> bạn không nuôi con nào.</li>
            <li>Lấy sĩ số cả lớp trừ đi nhóm không nuôi con nào, ta tìm được số học sinh nuôi <b>ít nhất một con</b> (phần hợp của hai vòng tròn Chó và Mèo trên Sơ đồ Venn): <code>40 − 12 = 28</code> (bạn).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Có đúng <code>28</code> học sinh trong lớp nuôi Chó hoặc nuôi Mèo (hoặc nuôi cả hai).</p>

          <p><b>Bước 2 (Áp dụng nguyên lý bù trừ tìm số học sinh nuôi đồng thời cả Chó và Mèo):</b> Bây giờ ta đối chiếu tổng số lượt báo cáo nuôi Chó và nuôi Mèo với <code>28</code> học sinh thực tế vừa tìm được:</p>
          <ul>
            <li>Cộng số bạn nuôi Chó (<code>18</code> bạn) với số bạn nuôi Mèo (<code>16</code> bạn) ta được <code>18 + 16 = 34</code> lượt.</li>
            <li>Vì sao chỉ có <code>28</code> học sinh có nuôi thú cưng mà tổng số lượt lại lên tới <code>34</code>? Bởi vì mỗi bạn nuôi <b>cả Chó lẫn Mèo</b> đã giơ tay điểm danh <code>2</code> lần (một lần ở nhóm Chó, một lần ở nhóm Mèo), làm tổng dôi ra đúng bằng số bạn nuôi cả hai loài!</li>
            <li>Do đó, số học sinh vừa nuôi Chó vừa nuôi Mèo là: <code>34 − 28 = 6</code> (bạn).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trong lớp 6A có chính xác <code>6</code> bạn nuôi cả Chó và Mèo.</p>

          <p><b>Bước 3 (Xác định đúng không gian mẫu thu hẹp và tính xác suất tối giản):</b> Đọc thật kỹ phép chọn ngẫu nhiên của cô giáo: cô gọi ngẫu nhiên <code>1</code> bạn <b>trong số các bạn có nuôi Chó</b> (nghĩa là <code>22</code> bạn không nuôi Chó ngồi yên không tham gia bốc thăm!):</p>
          <ul>
            <li>Tổng số kết quả đồng khả năng của phép chọn (không gian mẫu thu hẹp) chính là tổng số bạn có nuôi Chó: <code>18</code> bạn.</li>
            <li>Trong nhóm <code>18</code> bạn nuôi Chó đó, những bạn thỏa mãn yêu cầu "cũng nuôi cả Mèo" chính là <code>6</code> bạn thuộc phần giao vừa tìm ở Bước 2 (còn lại <code>18 − 6 = 12</code> bạn chỉ nuôi riêng Chó).</li>
          </ul>
          <p>Chia cả tử và mẫu cho ước chung lớn nhất <code>ƯCLN(6, 18) = 6</code>, ta có:</p>
          <div class="math-block">P(nuôi Mèo | biết có nuôi Chó) = ${frac('Số bạn nuôi cả Chó và Mèo', 'Tổng số bạn có nuôi Chó')} = ${frac('6', '18')} = ${frac('6 ÷ 6', '18 ÷ 6')} = ${frac('1', '3')}</div>
          <p>✅ <b>Chốt Bước 3:</b> Xác suất bạn được gọi cũng nuôi cả Mèo là <code>1/3</code>.</p>

          <p><b>Bước 4 (Thử lại toàn bộ 4 nhóm học sinh vào đề gốc &amp; Kết luận):</b> Kiểm tra đủ <code>4</code> nhóm rời nhau của lớp 6A: (1) Chỉ nuôi Chó: <code>18 − 6 = 12</code> bạn; (2) Chỉ nuôi Mèo: <code>16 − 6 = 10</code> bạn; (3) Nuôi cả Chó và Mèo: <code>6</code> bạn; (4) Không nuôi con nào: <code>12</code> bạn. Cộng sĩ số 4 nhóm: <code>12 + 10 + 6 + 12 = 40</code> học sinh ✓; tổng nuôi Chó <code>12 + 6 = 18</code> bạn ✓; tổng nuôi Mèo <code>10 + 6 = 16</code> bạn ✓. Trong <code>18</code> bạn nuôi Chó có đúng <code>6</code> bạn nuôi cả Mèo, cho tỉ số <code>6/18 = 1/3</code>. Vậy đáp số là <b>1/3</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Thiết lập Bảng Tần Số Chéo <code>2 × 2</code> — Công cụ chuẩn mực của Thống kê &amp; Khoa học Dữ liệu):</b> Ta kẻ bảng <code>2</code> hàng (Hàng 1: Có nuôi Chó = <code>18</code> bạn; Hàng 2: Không nuôi Chó = <code>40 − 18 = 22</code> bạn) giao với <code>2</code> cột (Cột 1: Có nuôi Mèo = <code>16</code> bạn; Cột 2: Không nuôi Mèo = <code>40 − 16 = 24</code> bạn).</p>
          <p><b>Bước 2 (Điền số liệu dây chuyền không cần công thức Sơ đồ Venn):</b></p>
          <ul>
            <li>Nhìn vào Hàng 2 ("Không nuôi Chó", tổng <code>22</code> bạn): đề bài đã cho ô <code>(Không Chó, Không Mèo) = 12</code> bạn, suy ra ngay ô còn lại trên Hàng 2 là <code>(Không Chó, Có Mèo) = 22 − 12 = 10</code> bạn!</li>
            <li>Nhìn vào Cột 1 ("Có nuôi Mèo", tổng <code>16</code> bạn): trừ đi <code>10</code> bạn ở ô <code>(Không Chó, Có Mèo)</code> vừa tìm, ta thu được ngay ô <code>(Có Chó, Có Mèo) = 16 − 10 = 6</code> bạn!</li>
          </ul>
          <div class="math-block">Hàng "Có nuôi Chó" gồm 18 bạn = 6 bạn (Có Mèo) + 12 bạn (Không Mèo)<br/>⇒ Xác suất cần tìm trên Hàng 1 = ${frac('6', '18')} = ${frac('1', '3')}</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bảng tần số chéo <code>2 × 2</code> giúp mắt ta khóa chặt vào riêng Hàng 1 ("Có nuôi Chó": tử số <code>6</code> trên tổng hàng <code>18</code>), miễn nhiễm hoàn toàn với sai lầm chia nhầm cho tổng cả bảng <code>40</code> hay tổng cột <code>16</code>! Đáp số khớp tuyệt đối là <b>1/3</b>.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Bẫy mẫu số kinh điển nhất trong đề AMC 8 Câu 21!</div><b>90% thí sinh mất điểm ở bước cuối cùng:</b> Tìm ra rất đúng <code>6</code> bạn nuôi cả Chó và Mèo, nhưng lại chia cho sĩ số cả lớp <code>6/40 = 3/20</code> (tức tính xác suất chọn ngẫu nhiên từ cả lớp) hoặc chia nhầm cho nhóm nuôi Mèo <code>6/16 = 3/8</code>! Luôn gạch chân cụm từ sau chữ <b>"chọn ngẫu nhiên 1 bạn TRONG SỐ..."</b> để chốt đúng mẫu số!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>1/3</b>. Có <code>40 − 12 = 28</code> học sinh nuôi ít nhất một loài, nên số bạn nuôi cả Chó và Mèo là <code>18 + 16 − 28 = 6</code> bạn; khi chọn ngẫu nhiên trong nhóm <code>18</code> bạn có nuôi Chó, xác suất bạn đó nuôi cả Mèo là <code>6/18 = 1/3</code>.`,
        "answerCalcHtml": `Số bạn nuôi ít nhất 1 con là <code>40 − 12 = 28</code>; số bạn nuôi cả hai con là <code>18 + 16 − 28 = 6</code>. Chia cho mẫu số nhóm nuôi Chó được <code>6/18 =</code> <b>1/3</b>.`,
        "answerVerifyHtml": `Kiểm chứng bằng bảng <code>2 × 2</code>: 4 ô rời nhau gồm <code>6</code> (cả hai), <code>12</code> (chỉ Chó), <code>10</code> (chỉ Mèo), <code>12</code> (không nuôi) có tổng <code>40</code>; trên hàng nuôi Chó (<code>6 + 12 = 18</code>), tỉ lệ là <code>6/18 = 1/3</code>.`
      }
    },
    {
      "id": 118,
      "code": "L6 • CĐ 18",
      "grade": 6,
      "gradeLabel": "Lớp 6",
      "domain": "prob",
      "domainOrder": 5,
      "domainIcon": "⑤",
      "domainShort": "Xác suất & TK",
      "domainLabel": "Trục 5: Xác Suất, Thống Kê & Kỳ Vọng",
      "curriculumRank": 14.5,
      "stars": 2,
      "traditions": [
        "us",
        "asia",
        "vn"
      ],
      "vizId": "g6_stat_mean_median",
      "topic": "Trung bình cộng, Trung vị, Mốt & Cực trị Thống kê",
      "shortTitle": "Trung Bình, Trung Vị & Mốt Dữ Liệu",
      "exam": "AMC 8 & GDPT 2018",
      "title": "Lớp 6 – CĐ 18 (Thống Kê Dữ Liệu): Bù Đắp Trung Bình Cộng & Cực Trị Trung Vị – Mốt",
      "vizTitle": "Mô Hình Cân Bằng Cột Điểm Trung Bình, Trục Trung Vị & Tần Suất Mốt",
      "vizGuideHtml": "Quan sát vạch ngang trung bình <b>87 điểm</b>: phần điểm vượt lên của bài thứ 5 chính là lượng nước tràn sang lấp đầy đúng 4 phần hụt <code>87 − 84 = 3</code> điểm của 4 bài đầu!",
      "statementHtml": `
        <p>Qua <b>4 bài kiểm tra Toán</b> đầu tiên trong học kỳ, bạn An đạt điểm trung bình cộng là <b><code>84</code> điểm</b>.</p>
        <p><b>Câu hỏi:</b> Hỏi ở <b>bài kiểm tra thứ <code>5</code></b>, An cần đạt chính xác <b>bao nhiêu điểm</b> để điểm trung bình cộng của cả <code>5</code> bài kiểm tra tăng lên đúng <b><code>87</code> điểm</b>?</p>
      `,
      "answerPlaceholder": "Nhập số điểm bài thứ 5...",
      "acceptedAnswers": [
        "99",
        "99 điểm",
        "99 diem"
      ],
      "hints": [
        "Đừng bao giờ lấy <code>(84 + x) ÷ 2 = 87</code>! Hãy nhớ công thức gốc quan trọng nhất của trung bình cộng: <b>Tổng điểm = (Số bài) × (Điểm trung bình)</b>!",
        "Qua 4 bài đầu trung bình <code>84</code> điểm thì tổng điểm 4 bài đầu của An là bao nhiêu? Muốn cả 5 bài đạt trung bình <code>87</code> điểm thì tổng điểm cả 5 bài phải là bao nhiêu?",
        "Lấy tổng điểm mục tiêu của cả <code>5</code> bài trừ đi tổng điểm đã có của <code>4</code> bài đầu sẽ ra ngay điểm số chính xác của bài thứ <code>5</code>!"
      ],
      "hintHtml": "<b>Gợi ý Socratic:</b> Đừng bao giờ lấy <code>(84 + x) ÷ 2 = 87</code>! Hãy nhớ công thức gốc quan trọng nhất của trung bình cộng: <b>Tổng điểm = (Số bài) × (Điểm trung bình)</b>!",
      "thinkingHtml": `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Trung bình cộng</i> của <code>n</code> con số là kết quả khi ta gom tổng tất cả <code>n</code> số đó lại rồi chia đều cho <code>n</code> phần bằng nhau. Đảo ngược phép chia thành phép nhân, ta luôn có chìa khóa vàng: <b>Tổng của <code>n</code> số = <code>n × (Trung bình cộng)</code></b>! Ví dụ <code>4</code> bài có trung bình <code>84</code> điểm thì dù ta không biết từng bài lẻ được mấy điểm, ta vẫn biết chắc chắn tổng điểm <code>4</code> bài đó bằng <code>4 × 84</code>!</li>
          <li><b>Câu hỏi mở đường:</b> Tại sao lấy trung bình cũ <code>84</code> cộng với điểm bài mới rồi chia đôi bằng <code>87</code> (ra <code>90</code> điểm) lại sai hoàn toàn? Vì con số <code>84</code> đại diện cho sức nặng của cả <b>4 bài thi</b> chứ không phải chỉ 1 bài!</li>
          <li><b>Chìa khóa mở bài toán:</b> Chuyển mọi thông tin "điểm trung bình" về <b>Tổng điểm tích lũy</b> (hoặc dùng tư duy san bằng bù thiếu quanh vạch đích <code>87</code> điểm): bài thứ <code>5</code> vừa phải tự đạt <code>87</code> điểm cho mình, vừa phải bù thêm mỗi bài <code>3</code> điểm cho cả <code>4</code> bài đi trước!</li>
        </ul>
      `,
      "solutions": [
        {
          "tab": "Cách 1: Bảo toàn Tổng điểm ★",
          "title": "Quy đổi Trung bình cộng về Tổng điểm trước và sau bài kiểm tra thứ 5",
          "bodyHtml": `
            <p><b>Bước 1 (Khôi phục tổng số điểm thực tế của <code>4</code> bài kiểm tra đầu tiên):</b> Theo định nghĩa trung bình cộng, điểm trung bình của <code>4</code> bài đầu được tính bằng cách lấy tổng điểm của <code>4</code> bài đó chia cho <code>4</code>:</p>
            <ul>
              <li>Đề bài cho điểm trung bình <code>4</code> bài đầu bằng <code>84</code> điểm, nghĩa là <code>S<sub>4</sub> ÷ 4 = 84</code>.</li>
              <li>Thực hiện phép nhân ngược lại để tìm tổng điểm <code>S<sub>4</sub></code> mà An đang nắm giữ trong tay sau <code>4</code> bài đầu: <code>S<sub>4</sub> = 4 × 84 = 4 × (80 + 4) = 320 + 16 = 336</code> (điểm).</li>
              <li>Lưu ý hay: ta không cần biết điểm từng bài thứ 1, 2, 3, 4 cụ thể là bao nhiêu, bởi tổng <code>S<sub>4</sub> = 336</code> điểm là hằng số bất biến duy nhất quyết định trung bình cộng!</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Tổng điểm <code>4</code> bài kiểm tra đầu tiên của An là <code>336</code> điểm.</p>

            <p><b>Bước 2 (Tính tổng số điểm mục tiêu cần đạt của cả <code>5</code> bài kiểm tra):</b> Sau khi làm thêm bài kiểm tra thứ <code>5</code>, tổng số bài kiểm tra của An là <code>5</code> bài và mức điểm trung bình mong muốn của cả <code>5</code> bài là <code>87</code> điểm:</p>
            <ul>
              <li>Muốn <code>S<sub>5</sub> ÷ 5 = 87</code>, tổng số điểm của cả <code>5</code> bài cộng lại bắt buộc phải bằng <code>5</code> lần con số <code>87</code>.</li>
              <li>Ta tính cụ thể: <code>S<sub>5</sub> = 5 × 87 = 5 × (80 + 7) = 400 + 35 = 435</code> (điểm).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Tổng điểm cả <code>5</code> bài kiểm tra phải đạt đúng <code>435</code> điểm.</p>

            <p><b>Bước 3 (Tìm số điểm của riêng bài kiểm tra thứ <code>5</code> bằng phép trừ hai tổng):</b> Tổng điểm <code>5</code> bài <code>S<sub>5</sub></code> chính là tổng điểm <code>4</code> bài đầu <code>S<sub>4</sub></code> cộng thêm điểm số <code>x<sub>5</sub></code> của bài kiểm tra thứ <code>5</code> (<code>S<sub>4</sub> + x<sub>5</sub> = S<sub>5</sub></code>):</p>
            <div class="math-block">x<sub>5</sub> = S<sub>5</sub> − S<sub>4</sub> = (5 × 87) − (4 × 84) = 435 − 336 = 99 (điểm)</div>
            <p>Ta kiểm tra nhanh phép trừ theo cách tách số tròn trăm: từ <code>336</code> lên <code>400</code> là <code>64</code> đơn vị, từ <code>400</code> lên <code>435</code> là <code>35</code> đơn vị, cộng lại <code>64 + 35 = 99</code> đơn vị không thể sai sót!</p>
            <p>✅ <b>Chốt Bước 3:</b> Bài kiểm tra thứ <code>5</code> An cần đạt đúng <code>99</code> điểm.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Giả sử <code>4</code> bài đầu An đều được <code>84</code> điểm (trung bình <code>(84 + 84 + 84 + 84) ÷ 4 = 84</code> điểm ✓) và bài thứ <code>5</code> An đạt <code>99</code> điểm. Khi đó tổng điểm cả <code>5</code> bài là <code>336 + 99 = 435</code> điểm, đem chia đều cho <code>5</code> bài được <code>435 ÷ 5 = 87</code> điểm (tăng đúng <code>87 − 84 = 3</code> điểm trung bình như đề bài yêu cầu ✓). Vậy bài thứ <code>5</code> An cần đạt <b>99</b> điểm.</p>
          `
        },
        {
          "tab": "Cách 2: San bằng cột nước",
          "title": "Tư duy bù đắp phần thiếu quanh mốc chuẩn 87 điểm — Tính nhẩm 3 giây không nhân số lớn!",
          "bodyHtml": `
            <p><b>Bước 1 (Đặt vạch chuẩn mục tiêu <code>87</code> điểm cho tất cả <code>5</code> cột điểm):</b> Hãy hình dung trung bình cộng bằng <code>87</code> điểm giống như việc san phẳng mực nước ở cả <code>5</code> chiếc bình về cùng độ cao <code>87</code> điểm. Muốn vậy, bản thân chiếc bình thứ <code>5</code> trước hết phải có sẵn <code>87</code> điểm cho riêng chính nó.</p>
            <p><b>Bước 2 (Tính tổng lượng điểm còn thiếu của <code>4</code> bài đầu để bài thứ <code>5</code> gánh bù):</b> Xét <code>4</code> bài kiểm tra đầu tiên đang có mức trung bình <code>84</code> điểm:</p>
            <ul>
              <li>So với vạch đích <code>87</code> điểm, trung bình mỗi bài trong <code>4</code> bài đầu đang bị <b>thiếu hụt</b> một lượng là <code>87 − 84 = 3</code> (điểm).</li>
              <li>Tính trên cả <code>4</code> bài đầu, tổng số điểm thiếu hụt cần được rót bù thêm là <code>4 × 3 = 12</code> (điểm).</li>
              <li>Toàn bộ <code>12</code> điểm bù này bắt buộc phải trích ra từ phần điểm vượt mức <code>87</code> của bài kiểm tra thứ <code>5</code>!</li>
            </ul>
            <div class="math-block">x<sub>5</sub> = 87 + 4 × (87 − 84) = 87 + 4 × 3 = 87 + 12 = 99 (điểm)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kể cả khi đề thi AMC 8 hay SASMO nâng lên thành "<code>19</code> bài đầu trung bình <code>84</code>, cần bài thứ <code>20</code> để trung bình lên <code>87</code>", cách san bằng này vẫn nhẩm ra ngay <code>87 + 19 × 3 = 87 + 57 = 144</code> mà không hề phải đặt tính nhân 3 chữ số! Với <code>5</code> bài, đáp số khớp 100% là <b>99</b> điểm.</p>
          `
        },
        {
          "tab": "Cách 3: Độ tăng trung bình",
          "title": "Công thức đóng góp biên Δx̄ = (x₅ − x̄₄) ÷ 5 tính từ mốc trung bình cũ 84",
          "bodyHtml": `
            <p><b>Bước 1 (Đo phần điểm vượt lên so với mốc trung bình cũ <code>84</code> điểm):</b> Thay vì lấy mốc <code>87</code>, ta lấy mốc trung bình hiện tại <code>84</code> điểm làm nền. Nếu bài thứ <code>5</code> An cũng chỉ đạt đúng <code>84</code> điểm, thì điểm trung bình của cả <code>5</code> bài sẽ đứng yên ở <code>84</code> điểm (không tăng, không giảm).</p>
            <p><b>Bước 2 (Tính tổng điểm vượt cần có để kéo cả <code>5</code> bài nhích thêm <code>+3</code> điểm):</b> Đề bài muốn điểm trung bình của cả <code>5</code> bài tăng từ <code>84</code> lên <code>87</code>, tức mỗi bài trong <b>tất cả <code>5</code> bài</b> (gồm <code>4</code> bài cũ và cả chính bài thứ <code>5</code>!) đều phải được nâng cao thêm <code>Δx̄ = 87 − 84 = 3</code> điểm:</p>
            <div class="math-block">Phần vượt trên mốc 84 cần có = 5 × (87 − 84) = 5 × 3 = 15 (điểm)<br/>⇒ x<sub>5</sub> = 84 + 15 = 99 (điểm)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hai công thức <code>87 + 4 × 3 = 99</code> (Cách 2) và <code>84 + 5 × 3 = 99</code> (Cách 3) thực chất là hai biến đổi đại số tuyệt đẹp của hằng đẳng thức <code>5 × 87 − 4 × 84 = 87 + 4(87 − 84) = 84 + 5(87 − 84)</code>. Nếu thử lấy phần vượt <code>99 − 84 = 15</code> điểm đem chia đều cho cả <code>5</code> bài kiểm tra thì mỗi bài được cộng thêm đúng <code>15 ÷ 5 = 3</code> điểm, đưa trung bình từ <code>84</code> lên <code>87</code>. Cả ba phương pháp đều xác nhận kết quả duy nhất <b>99</b> điểm.</p>
          `
        }
      ],
      "trapHtml": `<div class="trap-title">⚠ Bẫy kinh điển: Lấy trung bình của trung bình (84 + x) ÷ 2 = 87 ra đáp số sai 90!</div>Sai lầm phổ biến nhất của học sinh Lớp 6 là coi điểm trung bình cũ <code>84</code> ngang hàng với điểm bài mới <code>x</code>, rồi giải <code>(84 + x) ÷ 2 = 87 ⇒ x = 90</code>! Nếu An chỉ được <code>90</code> điểm ở bài 5 thì tổng điểm 5 bài chỉ là <code>336 + 90 = 426</code>, chia <code>5</code> chỉ đạt trung bình <code>85.2</code> điểm chứ không bao giờ vươn tới <code>87</code> điểm được! Hãy luôn nhớ: <b>Trung bình cộng có trọng số theo số lượng phần tử!</b>`,
      "mindsetHtml": `
        <p>• <b>Công thức cập nhật Trung bình trực tuyến (Online Streaming Mean):</b> Khi thêm phần tử mới <span class="m-inline">x<sub>n</sub></span> vào tập đã có trung bình <span class="m-inline">μ<sub>n−1</sub></span>, độ dịch chuyển trung bình luôn là <span class="m-inline">μ<sub>n</sub> = μ<sub>n−1</sub> + (x<sub>n</sub> − μ<sub>n−1</sub>) / n</span>.</p>
        <p>• <b>Liên hệ Trí tuệ Nhân tạo &amp; Xử lý Dữ liệu Lớn (Big Data):</b> Công thức cập nhật gia số này giúp các hệ thống AI và cảm biến vệ tinh cập nhật giá trị trung bình của hàng tỷ mẫu dữ liệu theo thời gian thực chỉ với <b>O(1) bộ nhớ</b> mà không cần lưu lại hay cộng lại toàn bộ lịch sử từ đầu!</p>
      `,
      "finalAnswerHtml": `Đáp số chính thức: <b>99 điểm</b>. Bốn bài kiểm tra đầu có tổng điểm là <code>4 × 84 = 336</code> điểm, còn mục tiêu trung bình <code>87</code> điểm qua cả <code>5</code> bài đòi hỏi tổng điểm <code>5 × 87 = 435</code> điểm; vì vậy bài kiểm tra thứ <code>5</code> cần đạt đúng <code>435 − 336 = 99</code> điểm.`,
      "answerCalcHtml": `Tổng điểm <code>4</code> bài đầu là <code>4 × 84 = 336</code>; tổng điểm cần đạt của <code>5</code> bài là <code>5 × 87 = 435</code>. Suy ra điểm bài thứ <code>5</code> là <code>435 − 336 =</code> <b>99</b>.`,
      "answerVerifyHtml": `Kiểm chứng bằng bù điểm quanh mốc <code>87</code>: bài <code>5</code> tự cần <code>87</code> điểm và bù cho <code>4</code> bài đầu thêm <code>4 × (87 − 84) = 12</code> điểm; tổng <code>87 + 12 = 99</code> và <code>(336 + 99) ÷ 5 = 87</code>.`,
      "exam2": {
        "title": "Đề 2 (MATHCOUNTS Sprint): Cực Đại Hóa Số Lớn Nhất Khi Biết Trung Bình, Trung Vị & Mốt Duy Nhất",
        "exam": "MATHCOUNTS Sprint",
        "twistSummary": "Phối hợp cả 3 đặc trưng thống kê (Trung bình = 10, Trung vị = 9, Mốt duy nhất = 4) trên 5 số nguyên dương để tìm giá trị lớn nhất của phần tử cực đại.",
        "statementHtml": `
          <p>Một danh sách gồm <b>5 số nguyên dương</b> có <b>trung bình cộng bằng <code>10</code></b>, <b>trung vị bằng <code>9</code></b> và có <b>mốt duy nhất bằng <code>4</code></b>.</p>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất có thể</b> của số lớn nhất trong danh sách <code>5</code> số đó.</p>
        `,
        "answerPlaceholder": "Nhập giá trị lớn nhất có thể...",
        "acceptedAnswers": [
          "23"
        ],
        "hints": [
          "Xếp 5 số theo thứ tự không giảm: <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ a<sub>3</sub> ≤ a<sub>4</sub> ≤ a<sub>5</sub></code>. Tổng 5 số là <code>5 × 10 = 50</code>, còn trung vị đứng chính giữa cho biết ngay <code>a<sub>3</sub> = 9</code>!",
          "Vì <code>4 &lt; 9</code> và <code>4</code> là mốt (xuất hiện ít nhất 2 lần), nên số <code>4</code> chỉ có thể đứng ở đâu bên trái <code>a<sub>3</sub> = 9</code>?",
          "Cẩn thận bẫy \"mốt DUY NHẤT bằng 4\": hai số <code>a<sub>1</sub> = 4, a<sub>2</sub> = 4</code> mới xuất hiện 2 lần, nên không số nào khác được lặp lại 2 lần! Vậy <code>a<sub>4</sub></code> nhỏ nhất là <code>9</code> hay phải là <code>10</code>?"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Xếp 5 số theo thứ tự không giảm: <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ a<sub>3</sub> ≤ a<sub>4</sub> ≤ a<sub>5</sub></code>. Tổng 5 số là <code>5 × 10 = 50</code>, còn trung vị đứng chính giữa cho biết ngay <code>a<sub>3</sub> = 9</code>!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi xếp một dãy số theo thứ tự từ bé đến lớn: <i>Trung vị</i> (Median) là con số đứng ở <b>chính giữa</b> dãy (với <code>5</code> số thì trung vị là số đứng thứ <code>3</code>); còn <i>Mốt</i> (Mode) là giá trị <b>xuất hiện nhiều lần nhất</b> trong dãy. Cụm từ <i>"mốt duy nhất bằng 4"</i> đòi hỏi số <code>4</code> phải xuất hiện nhiều lần hơn hẳn mọi con số khác trong danh sách!</li>
            <li><b>Câu hỏi mở đường:</b> Khi tổng của <code>5</code> số cố định bằng <code>5 × 10 = 50</code>, muốn số đứng cuối cùng lớn hết mức có thể thì <code>4</code> số đứng trước nó phải như thế nào? Chúng phải được ép xuống <b>nhỏ nhất có thể</b> mà không vi phạm điều kiện trung vị và mốt duy nhất!</li>
            <li><b>Chìa khóa mở bài toán:</b> Khóa chặt ba vị trí đầu là <code>4, 4, 9</code>, rồi chú ý rằng vị trí thứ tư không được phép bằng <code>9</code> (nếu bằng <code>9</code> thì số <code>9</code> cũng xuất hiện <code>2</code> lần ngang với số <code>4</code>!), nên vị trí thứ tư tối thiểu phải là <code>10</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Sắp xếp thứ tự và giải mã hai dữ kiện Trung bình cộng &amp; Trung vị):</b> Gọi <code>5</code> số nguyên dương trong danh sách sau khi sắp xếp theo thứ tự không giảm từ bé đến lớn là <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ a<sub>3</sub> ≤ a<sub>4</sub> ≤ a<sub>5</sub></code> (trong đó <code>a<sub>5</sub></code> là số lớn nhất cần cực đại hóa):</p>
          <ul>
            <li><b>Từ dữ kiện Trung bình cộng bằng <code>10</code>:</b> Tổng của cả <code>5</code> số luôn cố định bằng <code>a<sub>1</sub> + a<sub>2</sub> + a<sub>3</sub> + a<sub>4</sub> + a<sub>5</sub> = 5 × 10 = 50</code>.</li>
            <li><b>Từ dữ kiện Trung vị bằng <code>9</code>:</b> Dãy có <code>5</code> số (số lẻ phần tử) đã xếp tăng dần nên trung vị chính là phần tử đứng chính giữa ở vị trí thứ <code>(5 + 1) ÷ 2 = 3</code>. Suy ra ngay <code>a<sub>3</sub> = 9</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ta có <code>a<sub>3</sub> = 9</code> và tổng bốn số còn lại phải thỏa mãn <code>a<sub>1</sub> + a<sub>2</sub> + 9 + a<sub>4</sub> + a<sub>5</sub> = 50</code>.</p>

          <p><b>Bước 2 (Khai thác điều kiện "mốt duy nhất bằng <code>4</code>" để khóa cứng <code>a<sub>1</sub></code> và <code>a<sub>2</sub></code>):</b> Vì dãy đã xếp thứ tự <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ 9 ≤ a<sub>4</sub> ≤ a<sub>5</sub></code> và số <code>4</code> nhỏ hơn hẳn <code>9</code>:</p>
          <ul>
            <li>Số <code>4</code> không thể xuất hiện ở các vị trí từ thứ <code>3</code> trở đi (vì <code>9 ≤ a<sub>4</sub> ≤ a<sub>5</sub></code> đều lớn hơn hoặc bằng <code>9</code>). Vậy số <code>4</code> chỉ có thể nằm ở hai vị trí đầu tiên là <code>a<sub>1</sub></code> và <code>a<sub>2</sub></code>.</li>
            <li>Để <code>4</code> là <b>mốt duy nhất</b>, tần suất xuất hiện của số <code>4</code> phải lớn hơn mọi số khác (vốn xuất hiện ít nhất <code>1</code> lần như số <code>9</code>). Nghĩa là số <code>4</code> bắt buộc phải xuất hiện ít nhất <code>2</code> lần!</li>
            <li>Vì bên trái <code>a<sub>3</sub> = 9</code> chỉ có đúng <code>2</code> chỗ trống là <code>a<sub>1</sub></code> và <code>a<sub>2</sub></code>, nên cả hai chỗ đó đều phải nhận giá trị <code>4</code>: <code>a<sub>1</sub> = 4</code> và <code>a<sub>2</sub> = 4</code> (số <code>4</code> xuất hiện đúng <code>2</code> lần).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Ba số đầu tiên của danh sách được xác định duy nhất là <code>a<sub>1</sub> = 4</code>, <code>a<sub>2</sub> = 4</code>, <code>a<sub>3</sub> = 9</code>.</p>

          <p><b>Bước 3 (Ép <code>a<sub>4</sub></code> xuống giá trị nguyên nhỏ nhất hợp lệ để cực đại hóa <code>a<sub>5</sub></code>):</b> Thay <code>a<sub>1</sub> = 4, a<sub>2</sub> = 4, a<sub>3</sub> = 9</code> vào tổng <code>50</code>, ta có <code>4 + 4 + 9 + a<sub>4</sub> + a<sub>5</sub> = 50</code>, hay <code>a<sub>4</sub> + a<sub>5</sub> = 50 − 17 = 33</code>. Muốn <code>a<sub>5</sub> = 33 − a<sub>4</sub></code> lớn nhất, ta phải chọn số nguyên <code>a<sub>4</sub></code> <b>nhỏ nhất có thể</b>:</p>
          <ul>
            <li>Theo thứ tự sắp xếp, ta phải có <code>a<sub>4</sub> ≥ a<sub>3</sub> = 9</code>.</li>
            <li>Tuy nhiên, nếu ta chọn <code>a<sub>4</sub> = 9</code> thì số <code>9</code> cũng xuất hiện <code>2</code> lần (<code>a<sub>3</sub> = a<sub>4</sub> = 9</code>), ngang bằng với <code>2</code> lần xuất hiện của số <code>4</code>! Khi đó danh sách có tới hai mốt là <code>4</code> và <code>9</code>, vi phạm giả thiết <b>mốt duy nhất bằng <code>4</code></b>!</li>
            <li>Do đó <code>a<sub>4</sub> ≠ 9</code>, suy ra <code>a<sub>4</sub> ≥ 10</code>. Chọn giá trị nguyên nhỏ nhất <code>a<sub>4</sub> = 10</code>, ta thu được giá trị lớn nhất của <code>a<sub>5</sub></code>:</li>
          </ul>
          <div class="math-block">a<sub>5, max</sub> = 50 − (4 + 4 + 9 + 10) = 50 − 27 = 23</div>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị lớn nhất có thể của số lớn nhất trong danh sách là <code>23</code> (ứng với danh sách <code>4, 4, 9, 10, 23</code>).</p>

          <p><b>Bước 4 (Thử lại toàn bộ 3 tiêu chí vào đề gốc &amp; Kết luận):</b> Xét danh sách <code>5</code> số nguyên dương <code>(4, 4, 9, 10, 23)</code>: (1) Trung bình cộng: <code>(4 + 4 + 9 + 10 + 23) ÷ 5 = 50 ÷ 5 = 10</code> ✓; (2) Trung vị đứng thứ 3 của dãy tăng dần là <code>9</code> ✓; (3) Số <code>4</code> xuất hiện <code>2</code> lần, còn các số <code>9, 10, 23</code> mỗi số chỉ xuất hiện <code>1</code> lần nên mốt duy nhất đúng bằng <code>4</code> ✓! Vậy đáp số chính xác là <b>23</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Xuất phát từ cấu hình biên chưa lọc trùng rồi tinh chỉnh bảo toàn tổng):</b> Với tổng <code>5</code> số bằng <code>50</code>, trung vị đứng giữa là <code>9</code> và hai vị trí bên trái buộc phải là <code>(4, 4)</code> để số <code>4</code> có thể làm mốt, nếu tạm thời chỉ xét bất đẳng thức thứ tự không giảm <code>4 ≤ 4 ≤ 9 ≤ a<sub>4</sub> ≤ a<sub>5</sub></code> thì cấu hình đẩy <code>a<sub>4</sub></code> xuống sát <code>9</code> nhất là bộ <code>(4, 4, 9, 9, 24)</code>.</p>
          <p><b>Bước 2 (Phát hiện xung đột tần suất mốt và thực hiện phép dịch chuyển <code>±1</code>):</b> Kiểm tra bộ thử <code>(4, 4, 9, 9, 24)</code>, ta thấy cả số <code>4</code> lẫn số <code>9</code> đều có tần suất bằng <code>2</code> (đa mốt!). Để phá vỡ thế đồng mốt của số <code>9</code> mà giữ nguyên tổng <code>50</code> và trung vị <code>a<sub>3</sub> = 9</code>, ta phải tăng <code>a<sub>4</sub></code> thêm ít nhất <code>+1</code> đơn vị và giảm tương ứng <code>a<sub>5</sub></code> đi <code>−1</code> đơn vị:</p>
          <div class="math-block">(4, 4, 9, 9 + 1, 24 − 1) = (4, 4, 9, 10, 23) &nbsp;⇒&nbsp; Mốt duy nhất = 4, &nbsp; a<sub>5, max</sub> = 23</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mọi cách tăng <code>a<sub>4</sub></code> nhiều hơn (như <code>a<sub>4</sub> = 11 ⇒ a<sub>5</sub> = 22</code>) chỉ làm <code>a<sub>5</sub></code> nhỏ đi, và cũng không thể tăng tần suất của <code>4</code> lên <code>3</code> lần vì <code>a<sub>3</sub> = 9 ≠ 4</code>. Đối chiếu với Cách 1, giá trị cực đại chắc chắn bằng <b>23</b>.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Cái bẫy "24" đánh gục hơn một nửa thí sinh MATHCOUNTS!</div>Rất nhiều bạn lập đúng <code>a<sub>1</sub> = 4, a<sub>2</sub> = 4, a<sub>3</sub> = 9</code> rồi vội vàng chọn luôn <code>a<sub>4</sub> = 9</code> để tính ra <code>50 − (4 + 4 + 9 + 9) = 24</code>! Các bạn quên mất rằng trong dãy <code>(4, 4, 9, 9, 24)</code> thì số <code>9</code> cũng xuất hiện <b>2 lần</b> ngang ngửa số <code>4</code>, làm số <code>4</code> không còn là <b>mốt duy nhất</b> nữa!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>23</b> (đạt được với danh sách <code>4, 4, 9, 10, 23</code>). Tổng <code>5</code> số bằng <code>5 × 10 = 50</code>, trung vị đứng giữa là <code>9</code> và mốt duy nhất bằng <code>4</code> buộc hai số đầu là <code>4, 4</code> và các số còn lại phân biệt, nên số thứ tư nhỏ nhất là <code>10</code>, cho <code>50 − 27 = 23</code>.`,
        "answerCalcHtml": `Tổng <code>5</code> số là <code>50</code>, ba số đầu là <code>4, 4, 9</code> (tổng <code>17</code>). Vì <code>4</code> là mốt duy nhất (<code>2</code> lần) nên <code>a<sub>4</sub> ≠ 9 ⇒ a<sub>4, min</sub> = 10</code>, suy ra <code>a<sub>5, max</sub> = 50 − 27 =</code> <b>23</b>.`,
        "answerVerifyHtml": `Thử lại bộ <code>(4, 4, 9, 10, 23)</code>: tổng <code>50</code> cho trung bình <code>50 ÷ 5 = 10</code>; số chính giữa là <code>9</code>; chỉ mình số <code>4</code> lặp <code>2</code> lần nên mốt duy nhất là <code>4</code>, khớp 100%.`
      },
      "exam3": {
        "title": "Đề 3 (AMC 8 & Toán Thực Tế): Hiệu Chỉnh Sai Số Nhập Liệu Đảo Chữ Số 85 Thành 58",
        "exam": "AMC 8 & Toán Thực Tế",
        "twistSummary": "Biến đổi sang bài toán sửa sai dữ liệu thực tế: dùng công thức hiệu chỉnh độ lệch Δx̄ = ΔS / n giải gọn không cần biết điểm của 8 học sinh còn lại.",
        "statementHtml": `
          <p>Khi nhập điểm kiểm tra của một nhóm gồm <b>9 học sinh</b> vào máy tính, thầy giáo đã gõ nhầm điểm của một bạn từ <b><code>85</code> điểm thành <code>58</code> điểm</b>, làm máy tính báo điểm trung bình cộng của cả nhóm là <b><code>79</code> điểm</b>.</p>
          <p><b>Câu hỏi:</b> Hãy tính <b>điểm trung bình cộng thực tế đúng</b> của nhóm <code>9</code> bạn học sinh đó.</p>
        `,
        "answerPlaceholder": "Nhập điểm trung bình đúng...",
        "acceptedAnswers": [
          "82",
          "82 điểm",
          "82 diem"
        ],
        "hints": [
          "Điểm thật của bạn đó là <code>85</code> nhưng thầy gõ nhầm thành <code>58</code>: vậy tổng điểm của cả nhóm trên máy tính đang bị THẤP HƠN hay CAO HƠN thực tế bao nhiêu điểm?",
          "Khi sửa lại từ <code>58</code> lên <code>85</code>, tổng điểm cả nhóm được cộng trả lại thêm <code>85 − 58 = 27</code> điểm!",
          "Chia đều <code>27</code> điểm vừa được cộng trả lại đó cho <code>9</code> bạn trong nhóm thì điểm trung bình của nhóm sẽ tăng thêm mấy điểm so với <code>79</code>?"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Điểm thật của bạn đó là <code>85</code> nhưng thầy gõ nhầm thành <code>58</code>: vậy tổng điểm của cả nhóm trên máy tính đang bị THẤP HƠN hay CAO HƠN thực tế bao nhiêu điểm?",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong một bảng dữ liệu gồm <code>n</code> con số mà <code>n − 1</code> số còn lại được giữ nguyên hoàn toàn, nếu chỉ có <code>1</code> con số tăng thêm một lượng <code>ΔS</code> thì tổng của cả nhóm cũng tăng đúng <code>ΔS</code>, kéo theo <b>trung bình cộng của cả nhóm tăng đúng <code>ΔS ÷ n</code></b>!</li>
            <li><b>Câu hỏi mở đường:</b> Không biết điểm cụ thể của <code>8</code> học sinh còn lại thì làm sao tính được trung bình đúng? Bí mật nằm ở chỗ <code>8</code> con điểm kia không hề bị gõ sai nên tổng của chúng giữ nguyên bất biến trước và sau khi sửa!</li>
            <li><b>Chìa khóa mở bài toán:</b> Thay vì phải nhân tìm tổng lớn rồi chia lại, chỉ cần tính lượng điểm bị hụt khi gõ nhầm <code>85 → 58</code> là <code>85 − 58 = 27</code> điểm, chia đều cho <code>9</code> bạn là ra ngay phần trung bình được cộng bù thêm!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Xác định chiều sai lệch và độ chênh lệch điểm do gõ đảo chữ số):</b> Ta so sánh con điểm thực tế đúng của học sinh bị nhập nhầm với con điểm sai trên máy tính:</p>
          <ul>
            <li>Điểm thực tế đúng của bạn đó là <code>85</code> điểm, còn điểm bị gõ nhầm trên bảng tính là <code>58</code> điểm (nhỏ hơn điểm thật).</li>
            <li>Vì nhập số nhỏ hơn thực tế (<code>58 &lt; 85</code>), tổng điểm của nhóm trên máy tính đã bị <b>thiếu hụt</b> so với tổng điểm thật.</li>
            <li>Khi thầy giáo sửa lại con điểm từ <code>58</code> về đúng <code>85</code>, tổng điểm của cả nhóm <code>9</code> bạn sẽ <b>tăng thêm</b> một lượng chính xác là: <code>ΔS = 85 − 58 = 27</code> (điểm).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khi sửa lỗi nhập liệu, tổng điểm thực tế của nhóm <code>9</code> bạn cao hơn tổng điểm máy tính đã tính đúng <code>27</code> điểm.</p>

          <p><b>Bước 2 (Tính độ tăng của điểm trung bình cộng khi chia đều phần điểm bù cho <code>9</code> học sinh):</b> Điểm của <code>8</code> bạn còn lại trong nhóm không thay đổi và tổng số học sinh của nhóm vẫn giữ nguyên là <code>n = 9</code> bạn:</p>
          <ul>
            <li>Theo tính chất tuyến tính của phép chia trung bình cộng, khi tổng số điểm của <code>9</code> bạn tăng thêm <code>27</code> điểm thì phần điểm tăng thêm này được san đều cho cả <code>9</code> bạn.</li>
            <li>Mỗi bạn trong nhóm được nâng mức trung bình lên thêm: <code>Δx̄ = 27 ÷ 9 = 3</code> (điểm).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Điểm trung bình thực tế của nhóm cao hơn điểm trung bình lúc nhập sai đúng <code>3</code> điểm.</p>

          <p><b>Bước 3 (Cộng độ lệch vào trung bình sai để thu được điểm trung bình thực tế đúng):</b> Máy tính đang báo mức trung bình khi chưa sửa lỗi là <code>79</code> điểm, ta cộng thêm phần bù <code>3</code> điểm vừa tìm được:</p>
          <div class="math-block">x̄<sub>đúng</sub> = x̄<sub>sai</sub> + ${frac('85 − 58', '9')} = 79 + ${frac('27', '9')} = 79 + 3 = 82 (điểm)</div>
          <p><i>Mẹo số học thú vị:</i> Hai số có 2 chữ số đảo ngược nhau <code>ab</code> và <code>ba</code> luôn có hiệu bằng <code>(10a + b) − (10b + a) = 9 × (a − b)</code> luôn chia hết cho <code>9</code>! Ở đây <code>85 − 58 = 9 × (8 − 5) = 9 × 3 = 27</code>, nên chia cho <code>9</code> học sinh ra ngay số nguyên <code>8 − 5 = 3</code> cực đẹp!</p>
          <p>✅ <b>Chốt Bước 3:</b> Điểm trung bình thực tế đúng của nhóm <code>9</code> bạn là <code>82</code> điểm.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc qua Tổng điểm toàn nhóm &amp; Kết luận):</b> Với mức trung bình lúc nhập sai là <code>79</code> điểm, tổng điểm trên máy của <code>9</code> bạn là <code>9 × 79 = 711</code> điểm (trong đó tổng điểm của <code>8</code> bạn không bị gõ sai là <code>711 − 58 = 653</code> điểm). Ghép tổng <code>653</code> điểm của <code>8</code> bạn kia với điểm thật <code>85</code> của bạn thứ <code>9</code> được tổng điểm thực tế <code>653 + 85 = 738</code> điểm; chia cho <code>9</code> bạn ta có <code>738 ÷ 9 = 82</code> điểm, khớp 100%! Vậy điểm trung bình thực tế đúng là <b>82</b> điểm.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Khôi phục Tổng điểm lúc nhập nhầm và tách tổng điểm của <code>8</code> học sinh nhập đúng):</b> Vì trung bình cộng trên máy tính của <code>9</code> học sinh là <code>79</code> điểm, nên tổng số điểm đang lưu trong máy tính là <code>S<sub>sai</sub> = 9 × 79 = 9 × (80 − 1) = 720 − 9 = 711</code> điểm. Trừ bỏ con điểm gõ nhầm <code>58</code> ra khỏi tổng này, ta tìm được tổng điểm chính xác của <code>8</code> học sinh còn lại là <code>711 − 58 = 653</code> điểm.</p>
          <p><b>Bước 2 (Cộng trả lại con điểm đúng <code>85</code> và chia cho <code>9</code>):</b> Đưa con điểm thật <code>85</code> vào cùng tổng điểm <code>653</code> của <code>8</code> bạn còn lại, ta tìm được tổng điểm thực tế đúng của cả nhóm rồi chia đều cho <code>9</code> bạn:</p>
          <div class="math-block">S<sub>đúng</sub> = 711 − 58 + 85 = 653 + 85 = 738 (điểm)<br/>⇒ x̄<sub>đúng</sub> = ${frac('738', '9')} = 82 (điểm)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thực hiện phép chia <code>738 ÷ 9</code> bằng cách tách số tròn chục chia hết cho <code>9</code>: <code>738 = 720 + 18</code>, đem chia cho <code>9</code> được <code>(720 ÷ 9) + (18 ÷ 9) = 80 + 2 = 82</code> (phép chia hết dư <code>0</code>, đồng thời tổng các chữ số của <code>738</code> là <code>7 + 3 + 8 = 18</code> chia hết cho <code>9</code>!). Như vậy dù ta dùng phương pháp hiệu chỉnh độ lệch gia số <code>79 + 27/9</code> ở Cách 1 hay khôi phục toàn bộ tổng điểm ở Cách 2, cả hai đều khẳng định đáp số chính xác là <b>82</b> điểm.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Bẫy ngược dấu cộng – trừ khi sửa sai số liệu!</div>Sai lầm đáng tiếc nhất ở dạng toán sửa lỗi nhập liệu là tính đúng độ lệch trung bình <code>27 ÷ 9 = 3</code> nhưng lại hấp tấp lấy <code>79 − 3 = 76</code>! Hãy luôn tự hỏi 1 câu kiểm tra trực giác: <i>"Điểm thật (<code>85</code>) cao hơn điểm gõ nhầm (<code>58</code>), vậy khi sửa về điểm thật thì trung bình cả lớp phải TĂNG LÊN hay GIẢM ĐI?"</i> — Chắc chắn phải <b>tăng lên</b> (<code>79 + 3 = 82</code>)!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>82 điểm</b>. Việc gõ nhầm từ <code>85</code> xuống <code>58</code> làm tổng điểm của nhóm <code>9</code> học sinh bị hụt mất <code>85 − 58 = 27</code> điểm; khi cộng bù lại <code>27</code> điểm cho cả <code>9</code> bạn, điểm trung bình thực tế tăng thêm <code>27 ÷ 9 = 3</code> điểm, đạt <code>79 + 3 = 82</code> điểm.`,
        "answerCalcHtml": `Tổng điểm cần cộng bù khi sửa <code>58</code> thành <code>85</code> là <code>85 − 58 = 27</code> điểm. Điểm trung bình đúng của <code>9</code> bạn là <code>79 + 27 ÷ 9 = 79 + 3 =</code> <b>82</b>.`,
        "answerVerifyHtml": `Kiểm chứng qua tổng điểm: tổng sai là <code>9 × 79 = 711</code>; tổng thực tế đúng là <code>711 − 58 + 85 = 738</code>; chia đều cho <code>9</code> học sinh được <code>738 ÷ 9 = 82</code> điểm, khớp 100%.`
      },
      "exam4": {
        "title": "Đề 4 (SASMO Gold & AMC 8 Câu 23): Cực Đại Hóa Trên Dãy 7 Số Nguyên Dương Đôi Một Phân Biệt",
        "exam": "SASMO Gold & AMC 8 Câu 23",
        "twistSummary": "Nâng lên 7 số nguyên dương ĐÔI MỘT PHÂN BIỆT có trung bình 11 và trung vị 10: phải ép đồng thời 3 số bên trái về {1, 2, 3} và 2 số kế sau trung vị về {11, 12}!",
        "statementHtml": `
          <p>Xét <b>7 số nguyên dương đôi một phân biệt</b> (không có hai số nào bằng nhau) có <b>trung bình cộng bằng <code>11</code></b> và <b>trung vị bằng <code>10</code></b>.</p>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất có thể</b> của số lớn nhất trong <code>7</code> số đó.</p>
        `,
        "answerPlaceholder": "Nhập giá trị lớn nhất của số thứ 7...",
        "acceptedAnswers": [
          "38"
        ],
        "hints": [
          "Xếp 7 số nguyên dương phân biệt theo thứ tự tăng ngặt: <code>1 ≤ x<sub>1</sub> &lt; x<sub>2</sub> &lt; x<sub>3</sub> &lt; x<sub>4</sub> &lt; x<sub>5</sub> &lt; x<sub>6</sub> &lt; x<sub>7</sub></code>. Tổng 7 số là <code>7 × 11 = 77</code> và trung vị đứng thứ 4 là <code>x<sub>4</sub> = 10</code>!",
          "Muốn <code>x<sub>7</sub></code> lớn nhất khi tổng bằng <code>77</code>, ta phải ép cả 5 số <code>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>5</sub>, x<sub>6</sub></code> xuống NHỎ NHẤT CÓ THỂ!",
          "Đừng ép nhầm <code>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub></code> thành <code>7, 8, 9</code>! Ba số nguyên dương phân biệt nhỏ nhất có thể đứng trước <code>10</code> là ba số nào bắt đầu từ <code>1</code>? Còn hai số đứng ngay sau <code>10</code> là hai số nào?"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Xếp 7 số nguyên dương phân biệt theo thứ tự tăng ngặt: <code>1 ≤ x<sub>1</sub> &lt; x<sub>2</sub> &lt; x<sub>3</sub> &lt; x<sub>4</sub> &lt; x<sub>5</sub> &lt; x<sub>6</sub> &lt; x<sub>7</sub></code>. Tổng 7 số là <code>7 × 11 = 77</code> và trung vị đứng thứ 4 là <code>x<sub>4</sub> = 10</code>!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Số nguyên dương</i> là các số tự nhiên lớn hơn <code>0</code>, tức bắt đầu từ <code>1, 2, 3, ...</code> (lưu ý số <code>0</code> <b>không phải</b> là số nguyên dương!). <i>Đôi một phân biệt</i> nghĩa là bất kỳ hai số nào lấy ra từ <code>7</code> số đó cũng khác nhau hoàn toàn, nên khi xếp từ bé đến lớn ta có dấu nhỏ hơn ngặt <code>&lt;</code> ở mọi vị trí!</li>
            <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn học sinh giỏi bị lừa bởi thói quen xếp liền kề quanh trung vị <code>10</code> nên chọn ba số bên trái là <code>7, 8, 9</code>! Tại sao không đẩy ba số bên trái đó tụt hẳn xuống đáy nhỏ nhất của tập số nguyên dương là <code>1, 2, 3</code> để dồn thêm cả chục đơn vị sang cho số lớn nhất?</li>
            <li><b>Chìa khóa mở bài toán:</b> Với <code>x<sub>4</sub> = 10</code> cố định và tổng <code>7 × 11 = 77</code>, ba số bên trái ép kịch sàn về <code>{1, 2, 3}</code>, còn hai số <code>x<sub>5</sub>, x<sub>6</sub></code> bị chặn dưới bởi <code>x<sub>4</sub> = 10</code> nên ép kịch sàn về <code>{11, 12}</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Thiết lập dãy tăng ngặt <code>7</code> số và khai thác dữ kiện Trung bình cộng – Trung vị):</b> Vì cả <code>7</code> số đều là số nguyên dương và đôi một phân biệt, ta sắp xếp chúng theo thứ tự tăng dần ngặt:</p>
          <p><code>1 ≤ x<sub>1</sub> &lt; x<sub>2</sub> &lt; x<sub>3</sub> &lt; x<sub>4</sub> &lt; x<sub>5</sub> &lt; x<sub>6</sub> &lt; x<sub>7</sub></code></p>
          <ul>
            <li><b>Tổng của <code>7</code> số:</b> Vì trung bình cộng của <code>7</code> số bằng <code>11</code>, tổng của chúng cố định bằng <code>S = 7 × 11 = 77</code>.</li>
            <li><b>Vị trí trung vị:</b> Với <code>7</code> phần tử xếp tăng dần, trung vị là phần tử đứng chính giữa ở vị trí thứ <code>(7 + 1) ÷ 2 = 4</code> (có <code>3</code> số đứng bên trái và <code>3</code> số đứng bên phải). Đề bài cho trung vị bằng <code>10</code>, suy ra <code>x<sub>4</sub> = 10</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ta có <code>x<sub>4</sub> = 10</code> cố định và <code>x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + 10 + x<sub>5</sub> + x<sub>6</sub> + x<sub>7</sub> = 77</code>.</p>

          <p><b>Bước 2 (Ép cực tiểu từng nhóm biến độc lập ở hai phía của trung vị <code>x<sub>4</sub> = 10</code>):</b> Từ đẳng thức tổng, ta rút ra <code>x<sub>7</sub> = 77 − (x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + 10 + x<sub>5</sub> + x<sub>6</sub>)</code>. Muốn <code>x<sub>7</sub></code> đạt giá trị <b>lớn nhất có thể</b>, tổng của các số còn lại phải đạt giá trị <b>nhỏ nhất có thể</b>. Ta xét riêng hai nhóm bị chặn dưới bởi hai mốc khác nhau:</p>
          <ul>
            <li><b>Nhóm 1 — Ba số đứng trước trung vị (<code>1 ≤ x<sub>1</sub> &lt; x<sub>2</sub> &lt; x<sub>3</sub> &lt; 10</code>):</b> Chặn dưới duy nhất của nhóm này là điều kiện nguyên dương <code>x<sub>1</sub> ≥ 1</code> và tính phân biệt! Do đó, ba số nguyên dương phân biệt nhỏ nhất có thể là:
              <br/><code>x<sub>1</sub> = 1</code>, &nbsp; <code>x<sub>2</sub> = 2</code>, &nbsp; <code>x<sub>3</sub> = 3</code> (đều nhỏ hơn <code>10</code> nên hoàn toàn hợp lệ!).</li>
            <li><b>Nhóm 2 — Hai số đứng ngay sau trung vị (<code>10 &lt; x<sub>5</sub> &lt; x<sub>6</sub> &lt; x<sub>7</sub></code>):</b> Hai số này bị chặn dưới trực tiếp bởi trung vị <code>x<sub>4</sub> = 10</code>! Vì là các số nguyên lớn hơn hẳn <code>10</code> và phân biệt nhau, nên giá trị nhỏ nhất của <code>x<sub>5</sub></code> là <code>10 + 1 = 11</code>, kéo theo giá trị nhỏ nhất của <code>x<sub>6</sub></code> là <code>11 + 1 = 12</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Cấu hình cực tiểu duy nhất của <code>6</code> số đầu tiên là <code>(1, 2, 3, 10, 11, 12)</code>.</p>

          <p><b>Bước 3 (Tính giá trị lớn nhất của <code>x<sub>7</sub></code> và kiểm tra điều kiện thứ tự cuối):</b> Cộng tổng nhỏ nhất của <code>6</code> số đầu tiên: <code>(1 + 2 + 3) + 10 + (11 + 12) = 6 + 10 + 23 = 39</code>. Lấy tổng cố định <code>77</code> trừ đi <code>39</code>:</p>
          <div class="math-block">x<sub>7, max</sub> = 7 × 11 − (1 + 2 + 3 + 10 + 11 + 12) = 77 − 39 = 38</div>
          <p>Kiểm tra điều kiện biên cuối cùng: <code>x<sub>7</sub> = 38 &gt; x<sub>6</sub> = 12</code> thỏa mãn nghiêm ngặt tính đôi một phân biệt và là số lớn nhất của dãy!</p>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị lớn nhất có thể của số lớn nhất trong <code>7</code> số đó là <code>38</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Xét bộ <code>7</code> số <code>{1, 2, 3, 10, 11, 12, 38}</code>: cả <code>7</code> số đều là số nguyên dương đôi một phân biệt xếp tăng ngặt ✓; số đứng chính giữa vị trí thứ 4 đúng bằng <code>10</code> (trung vị = <code>10</code>) ✓; tổng cả <code>7</code> số là <code>1 + 2 + 3 + 10 + 11 + 12 + 38 = 77</code>, cho trung bình cộng <code>77 ÷ 7 = 11</code> ✓. Không thể tăng <code>38</code> lên <code>39</code> vì không còn số nào trong <code>6</code> số trước có thể giảm thêm <code>1</code> đơn vị mà vẫn nguyên dương phân biệt và giữ trung vị bằng <code>10</code>. Vậy đáp số chính xác là <b>38</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Phương pháp cân bằng độ lệch quanh trung bình cộng <code>11</code>):</b> Một bộ số có trung bình cộng bằng <code>11</code> khi và chỉ khi tổng độ lệch dương (phần vượt trên <code>11</code>) bằng đúng tổng độ lệch âm (phần thấp hơn <code>11</code>), tức tổng các hiệu có dấu <code>(x<sub>i</sub> − 11)</code> bằng <code>0</code>.</p>
          <p><b>Bước 2 (Tối đa hóa tổng độ âm của các số nhỏ để đẩy độ dương của <code>x<sub>7</sub></code> lên kịch trần):</b> Với <code>x<sub>4</sub> = 10</code> (độ lệch <code>10 − 11 = −1</code>), muốn độ dương <code>(x<sub>7</sub> − 11)</code> lớn nhất thì <code>5</code> số còn lại phải có độ lệch nhỏ nhất (âm nhiều nhất hoặc dương ít nhất):</p>
          <ul>
            <li>Ba số <code>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub></code> nhỏ nhất là <code>1, 2, 3</code> tạo ra các độ lệch âm cực đại: <code>(1 − 11) = −10</code>, <code>(2 − 11) = −9</code>, <code>(3 − 11) = −8</code>.</li>
            <li>Hai số <code>x<sub>5</sub>, x<sub>6</sub> &gt; 10</code> nhỏ nhất là <code>11</code> (độ lệch <code>0</code>) và <code>12</code> (độ lệch <code>+1</code>).</li>
          </ul>
          <div class="math-block">(−10) + (−9) + (−8) + (−1) + 0 + (+1) + (x<sub>7</sub> − 11) = 0<br/>⇔ −27 + (x<sub>7</sub> − 11) = 0 &nbsp;⇔&nbsp; x<sub>7</sub> = 11 + 27 = 38</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy độ lệch <code>−1</code> của <code>x<sub>4</sub> = 10</code> vừa khéo triệt tiêu với độ lệch <code>+1</code> của <code>x<sub>6</sub> = 12</code> chưa? Còn lại trọn vẹn <code>10 + 9 + 8 = 27</code> điểm âm của ba số đầu dồn hết sang nâng <code>x<sub>7</sub></code> từ <code>11</code> vọt lên <code>11 + 27 =</code> <b>38</b>, khớp tuyệt đối với Cách 1!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Ba cái bẫy liên hoàn trong đề SASMO Gold &amp; AMC 8 Câu 23</div><b>Bẫy 1 (Đưa số 0 vào dãy):</b> Quên chữ "nguyên <b>dương</b>" nên chọn <code>x<sub>1</sub> = 0, x<sub>2</sub> = 1, x<sub>3</sub> = 2</code>, ra đáp số sai <code>41</code>!<br/><b>Bẫy 2 (Xếp liền sát trung vị):</b> Chọn nhầm ba số đầu là <code>7, 8, 9</code> thay vì <code>1, 2, 3</code>, chỉ thu được <code>20</code> thay vì <code>38</code>!<br/><b>Bẫy 3 (Quên đôi một phân biệt):</b> Cho <code>x<sub>5</sub> = x<sub>6</sub> = 10</code> hoặc <code>x<sub>1</sub> = x<sub>2</sub> = x<sub>3</sub> = 1</code> làm sai cấu trúc dãy tăng ngặt!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>38</b> (đạt được với bộ <code>7</code> số <code>1, 2, 3, 10, 11, 12, 38</code>). Tổng <code>7</code> số bằng <code>7 × 11 = 77</code> và trung vị đứng thứ tư là <code>10</code>; ép ba số nguyên dương phân biệt bên trái về <code>1, 2, 3</code> và hai số kế sau trung vị về <code>11, 12</code> cho cực đại <code>77 − 39 = 38</code>.`,
        "answerCalcHtml": `Tổng <code>7</code> số là <code>7 × 11 = 77</code>, trung vị <code>x<sub>4</sub> = 10</code>. Ép nhỏ nhất <code>(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = (1, 2, 3)</code> và <code>(x<sub>5</sub>, x<sub>6</sub>) = (11, 12)</code> được <code>x<sub>7, max</sub> = 77 − 39 =</code> <b>38</b>.`,
        "answerVerifyHtml": `Kiểm chứng dãy <code>(1, 2, 3, 10, 11, 12, 38)</code>: <code>7</code> số nguyên dương tăng ngặt, trung vị vị trí thứ 4 là <code>10</code>, tổng <code>6 + 10 + 23 + 38 = 77</code> cho trung bình <code>77 ÷ 7 = 11</code>, khớp 100%.`
      }
    },
    {
      "id": 119,
      "code": "L6 • CĐ 19",
      "grade": 6,
      "gradeLabel": "Lớp 6",
      "domain": "alg",
      "domainOrder": 2,
      "domainIcon": "②",
      "domainShort": "Đại số & Cực trị",
      "domainLabel": "Trục 2: Đại Số, Dãy Số, Tỉ Lệ & Cực Trị",
      "curriculumRank": 7.2,
      "stars": 2,
      "traditions": [
        "vn",
        "asia",
        "us"
      ],
      "vizId": "g6_work_pipes",
      "topic": "Công việc chung, Vòi nước chảy & Năng suất thay đổi",
      "shortTitle": "Công Việc Chung & Hệ Vòi Nước",
      "exam": "Tuyển sinh Lớp 6 Hà Nội – Amsterdam & Trần Đại Nghĩa",
      "title": "Lớp 6 – CĐ 19 (Công Việc Chung): Quy Ước Đơn Vị Năng Suất & Hệ Vòi Nước Cấp – Xả",
      "vizTitle": "Mô Hình Bể Nước 12 Phần BCNN & Cộng Hưởng Lưu Lượng Năng Suất",
      "vizGuideHtml": "Chia bể cạn thành <b>12 phần bằng nhau</b>: mỗi giờ vòi A rót vào <b>2 phần</b>, vòi B rót vào <b>1 phần</b>; cả hai vòi hợp sức rót <code>2 + 1 = 3</code> phần mỗi giờ nên đầy bể đúng sau <code>12 ÷ 3 = 4</code> giờ!",
      "statementHtml": `
        <p>Một bể nước đang cạn không có nước. Nếu chỉ mở riêng <b>vòi A</b> thì chảy đầy bể trong <b><code>6</code> giờ</b>; nếu chỉ mở riêng <b>vòi B</b> thì chảy đầy bể trong <b><code>12</code> giờ</b>.</p>
        <p><b>Câu hỏi:</b> Nếu mở đồng thời <b>cả hai vòi A và B</b> cùng chảy vào bể cạn thì sau <b>bao nhiêu giờ</b> bể sẽ đầy?</p>
      `,
      "answerPlaceholder": "Nhập số giờ chảy đầy bể...",
      "acceptedAnswers": [
        "4",
        "4 giờ",
        "4 gio",
        "4h"
      ],
      "hints": [
        "Kiểm tra trực giác ngay lập tức: một mình vòi A đã chỉ mất <code>6</code> giờ để đầy bể, vậy khi có thêm vòi B phụ sức thì thời gian chắc chắn phải ÍT HƠN <code>6</code> giờ (đừng bao giờ cộng <code>6 + 12 = 18</code> hay lấy trung bình <code>9</code> giờ!)!",
        "Coi dung tích cả bể nước là <code>1</code> đơn vị công việc. Trong <code>1</code> giờ, mỗi vòi chảy riêng được một phần mấy của bể?",
        "Cộng phần bể hai vòi cùng chảy được trong <code>1</code> giờ (<code>1/6 + 1/12</code>), rồi lấy <code>1</code> chia cho tổng năng suất đó sẽ ra ngay số giờ đầy bể!"
      ],
      "hintHtml": "<b>Gợi ý Socratic:</b> Kiểm tra trực giác ngay lập tức: một mình vòi A đã chỉ mất <code>6</code> giờ để đầy bể, vậy khi có thêm vòi B phụ sức thì thời gian chắc chắn phải ÍT HƠN <code>6</code> giờ (đừng bao giờ cộng <code>6 + 12 = 18</code> hay lấy trung bình <code>9</code> giờ!)!",
      "thinkingHtml": `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong toán học thực tế, <i>năng suất</i> (hay lưu lượng vòi nước) là <b>lượng công việc làm được trong đúng <code>1</code> đơn vị thời gian</b> (<code>1</code> giờ, <code>1</code> ngày, <code>1</code> phút). Dù đề bài không cho biết chiếc bể chứa bao nhiêu lít nước, ta luôn có quyền coi toàn bộ dung tích chiếc bể là <b><code>1</code> đơn vị trọn vẹn</b> (hoặc đặt bằng một con số chia hết cho cả <code>6</code> và <code>12</code> như <code>12</code> lít): nếu mất <code>6</code> giờ mới đầy <code>1</code> bể thì mỗi <code>1</code> giờ chảy được đúng <code>1/6</code> bể!</li>
          <li><b>Câu hỏi mở đường:</b> Tại sao ta không được cộng trực tiếp số giờ <code>6 + 12 = 18</code> giờ, mà bắt buộc phải quy đổi sang lượng nước chảy được trong <code>1</code> giờ rồi mới cộng? Vì khi hai vòi cùng mở, cái cộng hưởng với nhau là <b>lượng nước rót vào bể mỗi giờ</b> chứ không phải thời gian!</li>
          <li><b>Chìa khóa mở bài toán:</b> Chuyển thời gian hoàn thành riêng lẻ <code>T</code> sang năng suất đơn vị <code>1/T</code>, áp dụng định luật cộng năng suất <code>1/T<sub>chung</sub> = 1/T<sub>A</sub> + 1/T<sub>B</sub></code> rồi nghịch đảo kết quả!</li>
        </ul>
      `,
      "solutions": [
        {
          "tab": "Cách 1: Đơn vị công việc ★",
          "title": "Quy ước toàn bộ bể nước là 1 đơn vị & cộng phân số năng suất trong 1 giờ",
          "bodyHtml": `
            <p><b>Bước 1 (Quy ước toàn bộ bể nước là <code>1</code> đơn vị và tính năng suất riêng của từng vòi trong <code>1</code> giờ):</b> Đề bài không nêu thể tích bể bằng bao nhiêu lít vì kết quả hoàn toàn độc lập với độ lớn của bể. Ta quy ước dung tích toàn bộ bể nước là <code>1</code> đơn vị:</p>
            <ul>
              <li>Vòi A chảy một mình mất <code>6</code> giờ thì đầy <code>1</code> bể; do tốc độ chảy đều đặn nên trong mỗi <code>1</code> giờ, vòi A chảy được <code>1 ÷ 6 = 1/6</code> (bể).</li>
              <li>Vòi B chảy một mình mất <code>12</code> giờ thì đầy <code>1</code> bể; suy ra trong mỗi <code>1</code> giờ, vòi B chảy được <code>1 ÷ 12 = 1/12</code> (bể).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Năng suất chảy trong <code>1</code> giờ của vòi A là <code>1/6</code> bể và của vòi B là <code>1/12</code> bể.</p>

            <p><b>Bước 2 (Tính tổng lượng nước cả hai vòi cùng chảy được vào bể trong <code>1</code> giờ):</b> Khi mở đồng thời cả hai vòi A và B cùng chảy vào bể cạn, lượng nước dâng lên trong mỗi giờ đúng bằng tổng lượng nước do vòi A và vòi B rót vào trong <code>1</code> giờ đó. Ta quy đồng hai phân số với mẫu số chung nhỏ nhất là <code>12</code>:</p>
            <ul>
              <li>Đổi phân số thứ nhất: <code>1/6 = (1 × 2)/(6 × 2) = 2/12</code> (bể).</li>
              <li>Cộng với phân số thứ hai: <code>2/12 + 1/12 = (2 + 1)/12 = 3/12</code> (bể).</li>
              <li>Rút gọn cả tử và mẫu cho <code>3</code>: <code>3/12 = (3 ÷ 3)/(12 ÷ 3) = 1/4</code> (bể).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Trong mỗi <code>1</code> giờ mở chung, hai vòi A và B chảy được tổng cộng <code>1/4</code> bể nước.</p>

            <p><b>Bước 3 (Tìm tổng thời gian để hai vòi chảy đầy toàn bộ <code>1</code> bể nước):</b> Biết cứ mỗi <code>1</code> giờ hai vòi chảy được <code>1/4</code> bể, muốn biết chảy đầy cả <code>1</code> bể cần bao nhiêu giờ, ta lấy tổng lượng công việc (<code>1</code> bể) chia cho năng suất chung trong <code>1</code> giờ (<code>1/4</code> bể/giờ):</p>
            <div class="math-block">Thời gian đầy bể = 1 ÷ (${frac('1', '6')} + ${frac('1', '12')}) = 1 ÷ ${frac('3', '12')} = 1 ÷ ${frac('1', '4')} = 1 × ${frac('4', '1')} = 4 (giờ)</div>
            <p>Kết quả <code>4</code> giờ nhỏ hơn hẳn thời gian chảy một mình của vòi nhanh hơn (<code>4 &lt; 6</code>), hoàn toàn phù hợp với quy luật thực tế!</p>
            <p>✅ <b>Chốt Bước 3:</b> Mở cả hai vòi cùng lúc vào bể cạn thì sau đúng <code>4</code> giờ bể sẽ đầy.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra riêng lượng nước mỗi vòi đóng góp trong suốt <code>4</code> giờ mở chung: vòi A chảy được <code>4 × (1/6) = 4/6 = 2/3</code> bể; vòi B chảy được <code>4 × (1/12) = 4/12 = 1/3</code> bể. Cộng hai phần nước này lại được <code>2/3 + 1/3 = 3/3 = 1</code> bể đầy tràn miệng khít 100%! Vậy thời gian cần tìm là <b>4</b> giờ.</p>
          `
        },
        {
          "tab": "Cách 2: Giả định bể BCNN",
          "title": "Chọn dung tích bể bằng BCNN(6, 12) = 12 lít — Giải siêu tốc toàn số nguyên không phân số!",
          "bodyHtml": `
            <p><b>Bước 1 (Chọn dung tích bể giả định khéo léo bằng Bội chung nhỏ nhất):</b> Vì thời gian đầy bể không phụ thuộc vào việc bể to hay nhỏ (bể to gấp đôi thì lưu lượng mỗi vòi cũng tự động gấp đôi theo định nghĩa "6 giờ đầy bể"!), ta chọn dung tích bể là <code>BCNN(6, 12) = 12</code> (lít nước, hoặc chia thành <code>12</code> vạch đều nhau).</p>
            <p><b>Bước 2 (Tính lưu lượng số nguyên mỗi giờ và thời gian chảy chung):</b></p>
            <ul>
              <li>Vòi A chảy <code>6</code> giờ được <code>12</code> lít ⇒ mỗi giờ vòi A rót vào đúng <code>12 ÷ 6 = 2</code> (lít/giờ).</li>
              <li>Vòi B chảy <code>12</code> giờ được <code>12</code> lít ⇒ mỗi giờ vòi B rót vào đúng <code>12 ÷ 12 = 1</code> (lít/giờ).</li>
              <li>Mở cả hai vòi cùng lúc thì mỗi giờ bể nhận được <code>2 + 1 = 3</code> (lít/giờ).</li>
            </ul>
            <div class="math-block">Thời gian chảy đầy bể 12 lít = ${frac('12', '2 + 1')} = ${frac('12', '3')} = 4 (giờ)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn có thể thử chọn bất kỳ dung tích bể giả định nào là bội chung của <code>6</code> và <code>12</code> để tự kiểm tra tính độc lập của kết quả: ví dụ chọn bể <code>24</code> lít thì vòi A chảy <code>24 ÷ 6 = 4</code> lít/giờ, vòi B chảy <code>24 ÷ 12 = 2</code> lít/giờ, cả hai vòi mất <code>24 ÷ (4 + 2) = 4</code> giờ; hay chọn bể <code>60</code> lít thì mất <code>60 ÷ (10 + 5) = 4</code> giờ! Con số dung tích giả định luôn tự giản ước sạch ở tử và mẫu để cho ra cùng đáp số bất biến là <b>4</b> giờ!</p>
          `
        },
        {
          "tab": "Cách 3: Tỉ số năng suất",
          "title": "Quy đổi 1 vòi A thành 2 vòi B tương đương dựa trên tỉ lệ nghịch giữa thời gian và năng suất",
          "bodyHtml": `
            <p><b>Bước 1 (So sánh tỉ số sức chảy của vòi A và vòi B trên cùng một bể nước):</b> Cùng làm đầy một chiếc bể như nhau, vòi A chỉ mất <code>6</code> giờ trong khi vòi B phải mất tới <code>12</code> giờ (thời gian của vòi B dài gấp <code>12 ÷ 6 = 2</code> lần thời gian của vòi A). Trên cùng một khối lượng công việc, năng suất tỉ lệ nghịch với thời gian, nên vòi A chảy khỏe gấp <code>2</code> lần vòi B — nói cách khác, <b><code>1</code> chiếc vòi A tương đương đúng bằng <code>2</code> chiếc vòi B</b> cùng mở!</p>
            <p><b>Bước 2 (Quy đổi hệ hai vòi A + B về các vòi B đồng nhất):</b></p>
            <ul>
              <li>Mở đồng thời <code>1</code> vòi A và <code>1</code> vòi B chính là mở đồng thời <code>2 + 1 = 3</code> chiếc vòi B giống hệt nhau!</li>
              <li>Một chiếc vòi B chảy một mình cần <code>12</code> giờ mới đầy bể, vậy <code>3</code> chiếc vòi B hợp sức cùng chảy sẽ giảm thời gian đi <code>3</code> lần:</li>
            </ul>
            <div class="math-block">Thời gian cần tìm = ${frac('Thời gian 1 vòi B', '3')} = ${frac('12', '3')} = 4 (giờ)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hoặc quy đổi ngược sang vòi A: vòi B bằng nửa vòi A nên cả hai vòi tương đương <code>1.5 = 3/2</code> vòi A, mất <code>6 ÷ (3/2) = 4</code> giờ! Cả ba góc nhìn số học, đại số và tỉ lệ nghịch đều khớp 100% đáp số <b>4</b> giờ.</p>
          `
        }
      ],
      "trapHtml": `<div class="trap-title">⚠ Bẫy kinh điển: Lấy trung bình cộng thời gian (6 + 12) ÷ 2 = 9 giờ!</div>Một phản xạ sai lầm rất hay gặp là thấy <code>6</code> giờ và <code>12</code> giờ liền lấy trung bình cộng <code>(6 + 12) ÷ 2 = 9</code> giờ (hoặc cộng thẳng <code>6 + 12 = 18</code> giờ)! Hãy dùng bài kiểm tra thực tế 1 giây để tự chặn đứng lỗi này: một mình vòi A chảy đã chỉ tốn <code>6</code> giờ là đầy bể, nay mở thêm vòi B chảy phụ vào mà lại tốn tới <code>9</code> giờ (lâu hơn cả một mình vòi A!) thì vô lý hoàn toàn! Công thức đúng cho hai vòi là <b>nửa trung bình điều hòa</b>: <code>(T<sub>A</sub> × T<sub>B</sub>) ÷ (T<sub>A</sub> + T<sub>B</sub>) = (6 × 12) ÷ (6 + 12) = 72 ÷ 18 = 4</code> giờ!`,
      "mindsetHtml": `
        <p>• <b>Cấu trúc Trung bình điều hòa (Harmonic Mean) xuyên các lĩnh vực STEM:</b> Bài toán hai vòi nước <span class="m-inline">1/T = 1/T<sub>1</sub> + 1/T<sub>2</sub></span> có cấu trúc toán học đồng nhất 100% với công thức ghép song song hai điện trở <span class="m-inline">1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub></span> trong Vật lý và công thức tổng thông lượng băng thông của các lõi xử lý song song!</p>
        <p>• <b>Liên hệ Tin học &amp; Điện toán Đám mây (Load Balancing):</b> Khi phân phối một lô tác vụ lớn cho nhiều máy chủ có tốc độ xử lý khác nhau (Server A, B, C), bộ cân bằng tải luôn cộng <b>tốc độ xử lý mỗi giây (throughput)</b> thay vì cộng thời gian chạy riêng lẻ.</p>
      `,
      "finalAnswerHtml": `Đáp số chính thức: <b>4 giờ</b>. Trong mỗi giờ, vòi A chảy được <code>1/6</code> bể và vòi B chảy được <code>1/12</code> bể, nên khi mở đồng thời cả hai vòi cùng chảy được <code>1/6 + 1/12 = 3/12 = 1/4</code> bể; vì vậy thời gian chảy đầy bể cạn là <code>1 ÷ (1/4) = 4</code> giờ.`,
      "answerCalcHtml": `Mỗi giờ hai vòi chảy chung được <code>1/6 + 1/12 = 2/12 + 1/12 = 1/4</code> bể. Thời gian để đầy cả bể cạn là <code>1 ÷ (1/4) =</code> <b>4 giờ</b>.`,
      "answerVerifyHtml": `Thử lại trong <code>4</code> giờ mở chung: vòi A chảy được <code>4/6 = 2/3</code> bể, vòi B chảy được <code>4/12 = 1/3</code> bể; cộng lại <code>2/3 + 1/3 = 1</code> bể đầy khít 100%.`,
      "exam2": {
        "title": "Đề 2 (Tuyển Sinh Lớp 6 Hà Nội – Amsterdam): Làm Chung Giữa Chừng Rồi Một Đội Nghỉ",
        "exam": "Đề vào Lớp 6 Chuyên Hà Nội – Amsterdam",
        "twistSummary": "Năng suất thay đổi theo hai giai đoạn: tách 8 ngày làm chung để tìm phần đường còn lại (1/3 công việc) do riêng đội II hoàn thành trong 10 ngày.",
        "statementHtml": `
          <p>Theo kế hoạch, <b>hai đội thợ I và II cùng sửa chung</b> một đoạn đường thì sẽ hoàn thành trong <b><code>12</code> ngày</b>. Trên thực tế, hai đội chỉ làm chung được <b><code>8</code> ngày</b> thì đội I được điều đi nơi khác, một mình <b>đội II phải làm tiếp <code>10</code> ngày nữa</b> mới sửa xong đoạn đường.</p>
          <p><b>Câu hỏi:</b> Nếu để một mình <b>đội II làm riêng từ đầu</b> thì phải mất <b>bao nhiêu ngày</b> mới sửa xong toàn bộ đoạn đường đó?</p>
        `,
        "answerPlaceholder": "Nhập số ngày đội II làm một mình...",
        "acceptedAnswers": [
          "30",
          "30 ngày",
          "30 ngay"
        ],
        "hints": [
          "Hai đội làm chung <code>12</code> ngày thì xong cả đoạn đường (<code>1</code> công việc), vậy mỗi ngày hai đội làm chung được <code>1/12</code> đoạn đường. Trong <code>8</code> ngày đầu làm chung, hai đội đã sửa xong mấy phần đoạn đường?",
          "Lấy <code>1</code> trừ đi phần đường đã sửa trong <code>8</code> ngày đầu, ta tìm được phần đường CÒN LẠI dành cho riêng đội II!",
          "Một mình đội II sửa phần đường còn lại đó mất <code>10</code> ngày ⇒ chia cho <code>10</code> để tìm năng suất <code>1</code> ngày của đội II rồi suy ra số ngày đội II làm riêng cả đoạn đường!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Hai đội làm chung <code>12</code> ngày thì xong cả đoạn đường (<code>1</code> công việc), vậy mỗi ngày hai đội làm chung được <code>1/12</code> đoạn đường. Trong <code>8</code> ngày đầu làm chung, hai đội đã sửa xong mấy phần đoạn đường?",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong các bài toán làm việc theo nhiều chặng (lúc làm chung, lúc làm riêng), chìa khóa để không bị rối là <b>tách bạch từng chặng thời gian</b>: tính xem chặng làm chung đã giải quyết được bao nhiêu phần công việc, từ đó suy ra phần công việc còn dư lại ở chặng làm riêng!</li>
            <li><b>Câu hỏi mở đường:</b> Đề bài chỉ cho số ngày làm chung dự kiến (<code>12</code> ngày) mà không cho riêng đội I hay đội II, làm sao tách được năng suất riêng của đội II? Nhờ chính sự kiện đội I nghỉ sau <code>8</code> ngày để lại chặng cuối thuần túy chỉ có một mình đội II làm việc trong <code>10</code> ngày!</li>
            <li><b>Chìa khóa mở bài toán:</b> Chặng 1 (<code>8</code> ngày chung) hoàn thành <code>8 × (1/12) = 2/3</code> đoạn đường, để lại đúng <code>1 − 2/3 = 1/3</code> đoạn đường cho đội II làm trong <code>10</code> ngày!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Tính khối lượng đoạn đường hai đội đã sửa được trong <code>8</code> ngày đầu làm chung):</b> Quy ước toàn bộ đoạn đường cần sửa là <code>1</code> đơn vị công việc trọn vẹn:</p>
          <ul>
            <li>Theo kế hoạch, hai đội cùng sửa chung trong <code>12</code> ngày thì xong toàn bộ đoạn đường, nên trong mỗi <code>1</code> ngày làm chung, hai đội sửa được <code>1/12</code> (đoạn đường).</li>
            <li>Thực tế ở giai đoạn đầu, cả hai đội đã phối hợp làm chung suốt <code>8</code> ngày với đúng năng suất tổng đó, nên khối lượng đoạn đường đã hoàn thành sau <code>8</code> ngày đầu là:
              <br/><code>8 × (1/12) = 8/12 = (8 ÷ 4)/(12 ÷ 4) = 2/3</code> (đoạn đường).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Sau <code>8</code> ngày đầu làm chung, hai đội đã sửa xong <code>2/3</code> đoạn đường.</p>

          <p><b>Bước 2 (Tìm phần đoạn đường còn lại chưa sửa khi đội I nghỉ):</b> Toàn bộ đoạn đường là <code>1</code> đơn vị (tức <code>3/3</code> đoạn đường), đã sửa xong <code>2/3</code> đoạn đường ở giai đoạn đầu, nên phần đoạn đường còn dang dở dành cho một mình đội II ở giai đoạn hai là:</p>
          <p><code>1 − 2/3 = 3/3 − 2/3 = 1/3</code> (đoạn đường).</p>
          <p>✅ <b>Chốt Bước 2:</b> Một mình đội II đã sửa nốt đúng <code>1/3</code> đoạn đường trong <code>10</code> ngày tiếp theo.</p>

          <p><b>Bước 3 (Tính năng suất <code>1</code> ngày và tổng thời gian làm riêng từ đầu của đội II):</b> Vì đội II làm một mình trong <code>10</code> ngày thì hoàn thành được <code>1/3</code> đoạn đường:</p>
          <ul>
            <li>Trong mỗi <code>1</code> ngày, một mình đội II sửa được: <code>(1/3) ÷ 10 = 1/(3 × 10) = 1/30</code> (đoạn đường).</li>
            <li>Nếu đội II phải đảm nhận sửa một mình từ đầu đến cuối cả <code>1</code> đoạn đường (gấp <code>3</code> lần phần việc <code>1/3</code> đoạn đường!), số ngày cần thiết là:</li>
          </ul>
          <div class="math-block">Thời gian đội II làm riêng cả đoạn đường = 1 ÷ ${frac('1', '30')} = 10 × 3 = 30 (ngày)</div>
          <p><i>Mở rộng tìm luôn đội I để hiểu trọn vẹn hệ thống:</i> mỗi ngày đội I sửa riêng được <code>1/12 − 1/30 = 5/60 − 2/60 = 3/60 = 1/20</code> đoạn đường (tức đội I làm một mình mất <code>20</code> ngày).</p>
          <p>✅ <b>Chốt Bước 3:</b> Nếu đội II làm một mình từ đầu thì mất đúng <code>30</code> ngày.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với đội I làm riêng <code>20</code> ngày (năng suất <code>1/20</code>) và đội II làm riêng <code>30</code> ngày (năng suất <code>1/30</code>): (1) Làm chung mỗi ngày được <code>1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12</code> đoạn đường, nên làm chung mất đúng <code>12</code> ngày ✓; (2) Làm chung <code>8</code> ngày được <code>8/12 = 2/3</code> đoạn đường, rồi đội II làm riêng <code>10</code> ngày được thêm <code>10 × (1/30) = 1/3</code> đoạn đường; tổng <code>2/3 + 1/3 = 1</code> đoạn đường hoàn thành khít 100% ✓! Vậy đáp số chính xác là <b>30</b> ngày.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Tư duy đối chiếu phần việc còn thiếu của kế hoạch <code>12</code> ngày — Không dùng phân số!):</b> Theo kế hoạch, cả đoạn đường bằng <b><code>12</code> ngày Đội I + <code>12</code> ngày Đội II</b>. Thực tế hai đội đã làm chung <code>8</code> ngày, tức phần việc còn lại chưa làm của kế hoạch chính là <b><code>4</code> ngày Đội I + <code>4</code> ngày Đội II</b> (vì <code>12 − 8 = 4</code>).</p>
          <p><b>Bước 2 (Quy đổi ngày công của Đội I sang ngày công tương đương của Đội II):</b> Toàn bộ phần việc còn lại đó (<code>4</code> ngày Đội I + <code>4</code> ngày Đội II) trên thực tế đã được giải quyết gọn bởi <b><code>10</code> ngày Đội II</b>:</p>
          <ul>
            <li>Trừ bỏ <code>4</code> ngày Đội II ở cả hai bên, ta suy ra ngay quy tắc quy đổi vàng: <b>cứ <code>4</code> ngày làm của Đội I đúng bằng <code>10 − 4 = 6</code> ngày làm của Đội II</b>!</li>
            <li>Trong kế hoạch <code>12</code> ngày chung có <code>12</code> ngày của Đội I (gấp <code>12 ÷ 4 = 3</code> lần <code>4</code> ngày), quy đổi sang Đội II sẽ tương đương <code>3 × 6 = 18</code> ngày của Đội II!</li>
          </ul>
          <div class="math-block">Tổng số ngày Đội II làm một mình = 18 (thay phần Đội I) + 12 (phần vốn có của Đội II) = 30 (ngày)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể đặt cả đoạn đường là <code>60</code> mét: làm chung <code>12</code> ngày ⇒ <code>5</code> m/ngày; <code>8</code> ngày đầu xong <code>40</code> m; còn <code>20</code> m Đội II làm <code>10</code> ngày ⇒ Đội II làm <code>2</code> m/ngày ⇒ cả <code>60</code> m mất <code>60 ÷ 2 =</code> <b>30</b> ngày, khớp 100%!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Cái bẫy quy đổi thiếu ngày công bản thân trong đề Chuyên Ams!</div>Khi thấy hai đội còn thiếu <code>12 − 8 = 4</code> ngày làm chung mà Đội II phải làm một mình <code>10</code> ngày, nhiều bạn kết luận nhầm <i>"4 ngày của Đội I bằng 10 ngày của Đội II"</i> (quên mất rằng trong 4 ngày làm chung còn thiếu đó đã bao gồm sẵn 4 ngày của chính Đội II rồi, nên 4 ngày Đội I chỉ bằng <code>10 − 4 = 6</code> ngày Đội II thôi!).`,
        "finalAnswerHtml": `Đáp số chính thức: <b>30 ngày</b>. Trong <code>8</code> ngày làm chung đầu tiên, hai đội đã sửa được <code>8/12 = 2/3</code> đoạn đường; phần đường còn lại <code>1 − 2/3 = 1/3</code> do riêng đội II hoàn thành trong <code>10</code> ngày, nên để sửa riêng cả đoạn đường từ đầu đội II cần <code>10 ÷ (1/3) = 30</code> ngày.`,
        "answerCalcHtml": `Làm chung <code>8</code> ngày được <code>8/12 = 2/3</code> đường, còn lại <code>1/3</code> đường đội II làm trong <code>10</code> ngày. Vậy cả đoạn đường đội II cần <code>10 × 3 =</code> <b>30 ngày</b>.`,
        "answerVerifyHtml": `Kiểm chứng: năng suất đội II là <code>1/30</code>, đội I là <code>1/12 − 1/30 = 1/20</code>; thử lại <code>8 × (1/12) + 10 × (1/30) = 2/3 + 1/3 = 1</code> công việc, khớp 100%.`
      },
      "exam3": {
        "title": "Đề 3 (APMOPS Singapore & Toán Tuổi Thơ): Bể Nước Vừa Mở 2 Vòi Cấp Vừa Mở Vòi Xả Đáy",
        "exam": "APMOPS Singapore & Toán Tuổi Thơ",
        "twistSummary": "Xuất hiện vòi xả đáy C mang năng suất ÂM (−1/12 bể/giờ) ngược chiều với hai vòi cấp A (+1/4) và B (+1/6).",
        "statementHtml": `
          <p>Một bể nước có hai vòi cấp nước phía trên và một vòi xả cặn ở sát đáy bể: mở riêng <b>vòi cấp A</b> thì sau <b><code>4</code> giờ</b> đầy bể; mở riêng <b>vòi cấp B</b> thì sau <b><code>6</code> giờ</b> đầy bể; còn khi bể đang đầy mà mở riêng <b>vòi xả đáy C</b> thì sau <b><code>12</code> giờ</b> sẽ tháo cạn sạch bể.</p>
          <p><b>Câu hỏi:</b> Hiện tại bể đang cạn sạch, nếu người ta quên đóng vòi xả mà <b>mở đồng thời cả 3 vòi A, B và C</b> cùng lúc thì sau <b>bao nhiêu giờ</b> bể vẫn sẽ đầy?</p>
        `,
        "answerPlaceholder": "Nhập số giờ để bể đầy...",
        "acceptedAnswers": [
          "3",
          "3 giờ",
          "3 gio",
          "3h"
        ],
        "hints": [
          "Phân biệt thật rõ chiều dòng chảy: vòi A và vòi B chảy VÀO làm tăng nước (dấu <code>+</code>), còn vòi C chảy RA ở đáy làm hao nước (dấu <code>−</code>)!",
          "Trong <code>1</code> giờ: vòi A cấp vào <code>1/4</code> bể, vòi B cấp vào <code>1/6</code> bể, còn vòi C xả mất <code>1/12</code> bể!",
          "Tính lượng nước thực tế giữ lại được trong bể sau mỗi giờ bằng phép tính <code>1/4 + 1/6 − 1/12</code>, rồi lấy <code>1</code> chia cho lưu lượng ròng đó!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Phân biệt thật rõ chiều dòng chảy: vòi A và vòi B chảy VÀO làm tăng nước (dấu <code>+</code>), còn vòi C chảy RA ở đáy làm hao nước (dấu <code>−</code>)!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi trong cùng một bể nước có cả vòi bơm nước vào lẫn vòi tháo nước ra, lượng nước thực sự tích lại trong bể sau <code>1</code> giờ gọi là <i>năng suất ròng (lưu lượng thực)</i>: <b>Lưu lượng thực = (Tổng nước chảy vào) − (Tổng nước thoát ra)</b>! Chỉ khi lưu lượng chảy vào lớn hơn lưu lượng thoát ra thì mực nước mới dâng lên và làm đầy bể được!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu đọc lướt qua con số <code>4, 6, 12</code> rồi theo quán tính cộng cả ba phân số <code>1/4 + 1/6 + 1/12 = 1/2</code> để trả lời <code>2</code> giờ thì sai ở đâu? Sai ở chỗ đã biến chiếc vòi xả đáy thành vòi bơm nước vào bể!</li>
            <li><b>Chìa khóa mở bài toán:</b> Đặt dấu cộng cho hai vòi cấp A, B và dấu trừ cho vòi xả đáy C: mỗi giờ bể tích được <code>1/4 + 1/6 − 1/12</code> bể (hoặc giả định bể chứa <code>12</code> lít nước để nhẩm trong 5 giây)!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Xác định năng suất có hướng của từng vòi trong <code>1</code> giờ):</b> Quy ước toàn bộ dung tích chiếc bể là <code>1</code> đơn vị. Ta gắn dấu rõ ràng theo tác dụng làm tăng hay làm giảm lượng nước trong bể của mỗi vòi:</p>
          <ul>
            <li><b>Vòi cấp A (bơm vào <code>+</code>):</b> chảy riêng <code>4</code> giờ đầy bể ⇒ mỗi <code>1</code> giờ cấp vào bể <code>+1/4</code> (bể).</li>
            <li><b>Vòi cấp B (bơm vào <code>+</code>):</b> chảy riêng <code>6</code> giờ đầy bể ⇒ mỗi <code>1</code> giờ cấp vào bể <code>+1/6</code> (bể).</li>
            <li><b>Vòi xả đáy C (tháo ra <code>−</code>):</b> xả riêng <code>12</code> giờ cạn sạch bể đầy ⇒ mỗi <code>1</code> giờ làm hao hụt khỏi bể <code>−1/12</code> (bể).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trong <code>1</code> giờ, hai vòi cấp đưa vào <code>1/4</code> và <code>1/6</code> bể, trong khi vòi xả tháo đi <code>1/12</code> bể.</p>

          <p><b>Bước 2 (Tính lượng nước thực tế tích lũy trong bể sau mỗi <code>1</code> giờ mở cả 3 vòi):</b> Khi mở đồng thời cả 3 vòi A, B, C, lượng nước thực sự dâng thêm trong bể sau <code>1</code> giờ bằng tổng lượng cấp vào trừ đi lượng xả ra. Chọn mẫu số chung nhỏ nhất của <code>4, 6, 12</code> là <code>12</code>:</p>
          <ul>
            <li>Quy đồng các phân số về mẫu <code>12</code>: <code>1/4 = 3/12</code>; <code>1/6 = 2/12</code>; và <code>1/12</code> giữ nguyên.</li>
            <li>Thực hiện phép cộng trừ trên tử số: <code>3/12 + 2/12 − 1/12 = (3 + 2 − 1)/12 = 4/12</code> (bể).</li>
            <li>Rút gọn phân số cho <code>4</code>: <code>4/12 = (4 ÷ 4)/(12 ÷ 4) = 1/3</code> (bể).</li>
          </ul>
          <p>Vì <code>1/3 &gt; 0</code> nên lượng nước bơm vào mạnh gấp nhiều lần lượng nước thoát ra ở đáy, mực nước trong bể dâng đều đặn thêm <code>1/3</code> bể sau mỗi giờ!</p>
          <p>✅ <b>Chốt Bước 2:</b> Lưu lượng ròng giữ lại trong bể khi mở cả 3 vòi là <code>1/3</code> bể mỗi giờ.</p>

          <p><b>Bước 3 (Tính thời gian để bể cạn tích đầy <code>1</code> bể nước):</b> Lấy dung tích cần làm đầy (<code>1</code> bể) chia cho lượng nước thực tích được trong mỗi giờ (<code>1/3</code> bể/giờ):</p>
          <div class="math-block">Thời gian đầy bể = 1 ÷ (${frac('1', '4')} + ${frac('1', '6')} − ${frac('1', '12')}) = 1 ÷ ${frac('4', '12')} = 1 ÷ ${frac('1', '3')} = 3 (giờ)</div>
          <p>✅ <b>Chốt Bước 3:</b> Mở đồng thời cả 3 vòi A, B, C khi bể cạn thì đúng sau <code>3</code> giờ bể sẽ đầy.</p>

          <p><b>Bước 4 (Thử lại cán cân nước vào – ra sau <code>3</code> giờ vào đề gốc &amp; Kết luận):</b> Trong suốt <code>3</code> giờ mở đồng thời: vòi A bơm vào <code>3 × (1/4) = 3/4</code> bể; vòi B bơm vào <code>3 × (1/6) = 3/6 = 2/4</code> bể (tổng bơm vào là <code>3/4 + 2/4 = 5/4</code> bể); cùng lúc đó vòi xả đáy C tháo ra ngoài <code>3 × (1/12) = 3/12 = 1/4</code> bể. Lượng nước nằm lại trong bể là <code>5/4 − 1/4 = 4/4 = 1</code> bể đầy khít 100%! Vậy đáp số chính xác là <b>3</b> giờ.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Giả định dung tích bể bằng <code>BCNN(4, 6, 12) = 12</code> lít để loại bỏ hoàn toàn phân số):</b> Chọn dung tích của chiếc bể là <code>12</code> lít nước (chia hết cho cả <code>4</code>, <code>6</code> và <code>12</code>). Ta tính lưu lượng thực tế theo lít mỗi giờ của từng chiếc vòi:</p>
          <ul>
            <li>Vòi cấp A (<code>4</code> giờ đầy <code>12</code> lít): bơm vào <code>12 ÷ 4 = +3</code> (lít/giờ).</li>
            <li>Vòi cấp B (<code>6</code> giờ đầy <code>12</code> lít): bơm vào <code>12 ÷ 6 = +2</code> (lít/giờ).</li>
            <li>Vòi xả C (<code>12</code> giờ cạn <code>12</code> lít): tháo ra <code>12 ÷ 12 = −1</code> (lít/giờ).</li>
          </ul>
          <p><b>Bước 2 (Tính lưu lượng nước tăng ròng mỗi giờ và thời gian đầy bể <code>12</code> lít):</b></p>
          <div class="math-block">Lưu lượng tăng ròng mỗi giờ = 3 + 2 − 1 = 4 (lít/giờ)<br/>⇒ Thời gian đầy bể 12 lít = ${frac('12', '4')} = 3 (giờ)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể ghép cặp khử trước trên mô hình <code>12</code> lít này: riêng vòi cấp B (<code>+2</code> lít/giờ) đã dư sức gánh trọn phần nước thất thoát của vòi xả đáy C (<code>−1</code> lít/giờ) và còn đóng góp thêm <code>2 − 1 = +1</code> lít/giờ (tương đương một vòi cấp phụ chảy <code>12</code> giờ đầy bể!). Khi ghép vòi phụ <code>+1</code> lít/giờ đó với vòi cấp A (<code>+3</code> lít/giờ), tổng lưu lượng đạt <code>1 + 3 = 4</code> lít/giờ, làm đầy bể <code>12</code> lít sau đúng <code>12 ÷ 4 =</code> <b>3</b> giờ, khớp tuyệt đối với Cách 1!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Bẫy quán tính cộng nhầm vòi xả đáy thành vòi bơm!</div>Trong phòng thi APMOPS, rất nhiều thí sinh nhìn thoáng ba con số <code>4, 6, 12</code> là lập tức viết theo thói quen <code>1/4 + 1/6 + 1/12 = 6/12 = 1/2</code> rồi điền đáp số sai <b>2 giờ</b>! Hãy tập thói quen khoanh tròn chữ <b>"vòi xả / tháo cạn"</b> và ghi ngay dấu trừ <code>(−)</code> bên cạnh trước khi đặt bút tính!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>3 giờ</b>. Trong mỗi giờ, hai vòi cấp A và B chảy vào được <code>1/4 + 1/6 = 5/12</code> bể, trong khi vòi xả đáy C tháo ra mất <code>1/12</code> bể, nên lượng nước thực tế tăng thêm mỗi giờ là <code>5/12 − 1/12 = 4/12 = 1/3</code> bể, mất <code>3</code> giờ để đầy bể.`,
        "answerCalcHtml": `Lưu lượng ròng tích vào bể trong <code>1</code> giờ là <code>1/4 + 1/6 − 1/12 = (3 + 2 − 1)/12 = 4/12 = 1/3</code> bể. Thời gian đầy bể là <code>1 ÷ (1/3) =</code> <b>3 giờ</b>.`,
        "answerVerifyHtml": `Kiểm chứng sau <code>3</code> giờ: vòi A cấp <code>3/4</code> bể, vòi B cấp <code>3/6 = 2/4</code> bể, vòi C xả <code>3/12 = 1/4</code> bể; còn lại trong bể đúng <code>3/4 + 2/4 − 1/4 = 1</code> bể đầy.`
      },
      "exam4": {
        "title": "Đề 4 (MATHCOUNTS Target & Chuyên Ams Nâng Cao): Hệ Đối Xứng Vòng Tròn 3 Máy In Theo Từng Cặp",
        "exam": "MATHCOUNTS Target & Tuyển sinh Ams Nâng cao",
        "twistSummary": "Cho thời gian hoàn thành của 3 cặp đối xứng (A+B = 6h, B+C = 4h, C+A = 3h) và hỏi thời gian cả 3 máy làm chung tính bằng PHÚT (phải chia 2 tổng vòng tròn và đổi giờ sang phút!).",
        "statementHtml": `
          <p>Một xưởng in có <b>ba máy in A, B, C</b> dùng để in một lô tài liệu lớn. Nếu cho chạy theo từng cặp hai máy thì thời gian hoàn thành cả lô tài liệu lần lượt là: cặp <b>A và B mất <code>6</code> giờ</b>; cặp <b>B và C mất <code>4</code> giờ</b>; cặp <b>C và A mất <code>3</code> giờ</b>.</p>
          <p><b>Câu hỏi:</b> Nếu bật đồng thời <b>cả 3 máy A, B, C</b> cùng in lô tài liệu đó từ đầu thì hoàn thành xong trong <b>bao nhiêu phút</b>?</p>
        `,
        "answerPlaceholder": "Nhập tổng số phút cả 3 máy cùng in...",
        "acceptedAnswers": [
          "160",
          "160 phút",
          "160 phut"
        ],
        "hints": [
          "Gọi năng suất trong 1 giờ của từng máy là <code>a, b, c</code>. Ta có 3 tổng cặp: <code>a + b = 1/6</code>, <code>b + c = 1/4</code>, và <code>c + a = 1/3</code>!",
          "Đừng tìm lẻ từng máy vội! Hãy CỘNG CẢ 3 ĐẲNG THỨC vế theo vế: mỗi máy A, B, C xuất hiện mấy lần trong tổng đó? Nhớ CHIA ĐÔI để ra tổng năng suất thật <code>a + b + c</code>!",
          "Sau khi tìm được số GIỜ cả 3 máy cùng in (<code>1 ÷ (a + b + c)</code>), đọc thật kỹ từ cuối cùng của câu hỏi: đề hỏi bao nhiêu PHÚT (nhân với <code>60</code> phút/giờ)!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Gọi năng suất trong 1 giờ của từng máy là <code>a, b, c</code>. Ta có 3 tổng cặp: <code>a + b = 1/6</code>, <code>b + c = 1/4</code>, và <code>c + a = 1/3</code>!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một <i>hệ tổng đối xứng vòng quanh</i> là bài toán cho biết tổng của từng cặp vòng tròn: <code>(A + B)</code>, <code>(B + C)</code> và <code>(C + A)</code>. Khi ta đem cộng cả ba cặp này lại với nhau: <code>(A + B) + (B + C) + (C + A) = 2 × (A + B + C)</code>, mỗi đại lượng đều góp mặt đúng <b><code>2</code> lần</b>! Vì vậy chỉ cần lấy tổng ba cặp chia cho <code>2</code> là tìm được ngay tổng thật <code>A + B + C</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao đề bài này là "sát thủ điểm số" ở vòng MATHCOUNTS Target? Vì nó gài liên tiếp hai cái bẫy: quên chia đôi tổng ba cặp năng suất, và ở dòng cuối cùng lặng lẽ đổi đơn vị dữ kiện từ <b>giờ</b> sang câu hỏi bằng <b>phút</b>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Cộng ba năng suất cặp <code>1/6 + 1/4 + 1/3 = 3/4</code>, chia đôi được năng suất 3 máy là <code>3/8</code> lô/giờ, suy ra thời gian <code>8/3</code> giờ rồi nhân <code>60</code> đổi ra phút!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Biểu diễn năng suất <code>1</code> giờ của từng cặp hai máy in):</b> Coi toàn bộ lô tài liệu cần in là <code>1</code> đơn vị công việc. Gọi <code>a, b, c</code> lần lượt là phần lô tài liệu mà riêng máy A, máy B, máy C in được trong mỗi <code>1</code> giờ:</p>
          <ul>
            <li>Cặp máy A và B cùng in mất <code>6</code> giờ xong lô tài liệu ⇒ trong <code>1</code> giờ hai máy in được: <code>a + b = 1/6</code> (lô).</li>
            <li>Cặp máy B và C cùng in mất <code>4</code> giờ xong lô tài liệu ⇒ trong <code>1</code> giờ hai máy in được: <code>b + c = 1/4</code> (lô).</li>
            <li>Cặp máy C và A cùng in mất <code>3</code> giờ xong lô tài liệu ⇒ trong <code>1</code> giờ hai máy in được: <code>c + a = 1/3</code> (lô).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ta thiết lập được hệ ba đẳng thức năng suất đối xứng vòng quanh của ba cặp máy in.</p>

          <p><b>Bước 2 (Cộng vòng quanh cả ba đẳng thức và chia đôi để tìm tổng năng suất <code>3</code> máy):</b> Cộng vế trái với vế trái, vế phải với vế phải của cả ba đẳng thức ở Bước 1 (chọn mẫu số chung nhỏ nhất của <code>6, 4, 3</code> là <code>12</code>):</p>
          <ul>
            <li>Ở vế trái: <code>(a + b) + (b + c) + (c + a) = 2 × a + 2 × b + 2 × c = 2 × (a + b + c)</code> (tức tương đương <code>6</code> chiếc máy gồm 2 máy A, 2 máy B và 2 máy C cùng chạy!).</li>
            <li>Ở vế phải: <code>1/6 + 1/4 + 1/3 = 2/12 + 3/12 + 4/12 = (2 + 3 + 4)/12 = 9/12 = 3/4</code> (lô tài liệu/giờ).</li>
            <li>Chia cả hai vế cho <code>2</code> để đưa về đúng <code>1</code> bộ ba máy A, B, C thực tế:
              <br/><code>a + b + c = (3/4) ÷ 2 = 3/(4 × 2) = 3/8</code> (lô tài liệu/giờ).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Khi cả <code>3</code> máy A, B, C cùng hoạt động đồng thời, mỗi <code>1</code> giờ chúng in được đúng <code>3/8</code> lô tài liệu.</p>

          <p><b>Bước 3 (Tính thời gian hoàn thành theo giờ và đổi chuẩn xác sang đơn vị phút):</b> Lấy toàn bộ khối lượng công việc (<code>1</code> lô tài liệu) chia cho tổng năng suất <code>1</code> giờ của cả 3 máy (<code>3/8</code> lô/giờ) để tìm số giờ, sau đó nhân với <code>60</code> phút/giờ theo đúng yêu cầu câu hỏi:</p>
          <div class="math-block">Thời gian tính theo giờ = 1 ÷ ${frac('3', '8')} = ${frac('8', '3')} (giờ)<br/>⇒ Thời gian tính theo phút = ${frac('8', '3')} × 60 = 8 × ${frac('60', '3')} = 8 × 20 = 160 (phút)</div>
          <p>✅ <b>Chốt Bước 3:</b> Cả <code>3</code> máy A, B, C cùng in đồng thời sẽ hoàn thành lô tài liệu trong đúng <code>160</code> phút (tức <code>2</code> giờ <code>40</code> phút).</p>

          <p><b>Bước 4 (Thử lại từng máy riêng lẻ vào đề gốc &amp; Kết luận):</b> Kiểm tra tính tồn tại dương của từng máy (tránh đề ảo có máy năng suất âm!): lấy <code>a + b + c = 3/8 = 9/24</code> trừ lần lượt từng cặp: <code>c = 9/24 − 4/24 = 5/24</code>; <code>a = 9/24 − 6/24 = 3/24</code>; <code>b = 9/24 − 8/24 = 1/24</code> (cả ba đều dương hợp lệ ✓). Kiểm tra các cặp: <code>a + b = 4/24 = 1/6</code> (6 giờ ✓), <code>b + c = 6/24 = 1/4</code> (4 giờ ✓), <code>c + a = 8/24 = 1/3</code> (3 giờ ✓); tổng cả ba máy <code>(3 + 1 + 5)/24 = 9/24 = 3/8</code> lô/giờ, nhân <code>8/3</code> giờ (<code>160</code> phút) bằng đúng <code>1</code> lô tài liệu! Vậy đáp số chính xác là <b>160</b> phút.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Giả định lô tài liệu gồm <code>24</code> tập hồ sơ để giải bằng số nguyên):</b> Vì <code>BCNN(6, 4, 3) = 12</code> và lát nữa cần chia đôi tổng đối xứng, ta đặt luôn cả lô tài liệu gồm <code>12 × 2 = 24</code> tập hồ sơ. Khi đó tốc độ in mỗi giờ của từng cặp hai máy toàn là số nguyên đẹp:</p>
          <ul>
            <li>Cặp <code>A + B</code> in trong <code>6</code> giờ hết <code>24</code> tập ⇒ mỗi giờ in <code>24 ÷ 6 = 4</code> (tập/giờ).</li>
            <li>Cặp <code>B + C</code> in trong <code>4</code> giờ hết <code>24</code> tập ⇒ mỗi giờ in <code>24 ÷ 4 = 6</code> (tập/giờ).</li>
            <li>Cặp <code>C + A</code> in trong <code>3</code> giờ hết <code>24</code> tập ⇒ mỗi giờ in <code>24 ÷ 3 = 8</code> (tập/giờ).</li>
          </ul>
          <p><b>Bước 2 (Tìm tốc độ in của bộ ba máy <code>A + B + C</code> và đổi thời gian ra phút):</b> Cộng ba dòng trên được <code>2 × (A + B + C) = 4 + 6 + 8 = 18</code> tập/giờ, chia đôi suy ra cả ba máy <code>A + B + C</code> mỗi giờ in được <code>18 ÷ 2 = 9</code> tập/giờ (tức mỗi <code>60</code> phút in được <code>9</code> tập, hay cứ <code>20</code> phút in được <code>3</code> tập):</p>
          <div class="math-block">Thời gian in hết 24 tập = ${frac('24', '9')} × 60 (phút) = ${frac('8', '3')} × 60 = 160 (phút)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ tổng <code>9</code> tập/giờ dễ dàng nhẩm ra ngay máy A in <code>9 − 6 = 3</code> tập/giờ, máy B in <code>9 − 8 = 1</code> tập/giờ, máy C in <code>9 − 4 = 5</code> tập/giờ. Cả hai phương pháp đều dẫn tới đáp số duy nhất <b>160</b> phút.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Cặp bẫy kép "80 phút" và "8/3" trong đề MATHCOUNTS Target!</div><b>Bẫy 1 (Quên chia 2 tổng vòng tròn):</b> Lấy thẳng <code>1/6 + 1/4 + 1/3 = 3/4</code> làm năng suất của 3 máy (thực ra đó là của <b>6 máy</b>!), tính ra <code>(4/3) × 60 = 80</code> phút — lệch mất một nửa!<br/><b>Bẫy 2 (Bẫy đơn vị cuối câu):</b> Tính rất đúng <code>8/3</code> giờ nhưng không đọc chữ <b>"bao nhiêu phút"</b> ở cuối câu hỏi!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>160 phút</b>. Cộng ba năng suất cặp trong <code>1</code> giờ được <code>2(a + b + c) = 1/6 + 1/4 + 1/3 = 3/4</code> lô tài liệu, chia đôi suy ra cả ba máy mỗi giờ in được <code>3/8</code> lô, nên cần <code>8/3</code> giờ tức <code>(8/3) × 60 = 160</code> phút để hoàn thành.`,
        "answerCalcHtml": `Ta có <code>2(a + b + c) = 1/6 + 1/4 + 1/3 = 9/12 = 3/4</code> ⇒ <code>a + b + c = 3/8</code> lô/giờ. Thời gian hoàn thành là <code>(8/3) × 60 =</code> <b>160 phút</b>.`,
        "answerVerifyHtml": `Kiểm chứng năng suất riêng: <code>a = 3/24, b = 1/24, c = 5/24</code> (đều dương); trong <code>160</code> phút (<code>8/3</code> giờ), ba máy in được <code>(8/3) × (9/24) = 1</code> lô tài liệu, khớp 100%.`
      }
    },
    {
      "id": 120,
      "code": "L6 • CĐ 20",
      "grade": 6,
      "gradeLabel": "Lớp 6",
      "domain": "alg",
      "domainOrder": 2,
      "domainIcon": "②",
      "domainShort": "Đại số & Cực trị",
      "domainLabel": "Trục 2: Đại Số, Dãy Số, Tỉ Lệ & Cực Trị",
      "curriculumRank": 7.5,
      "stars": 3,
      "traditions": [
        "vn",
        "us",
        "ru_eu"
      ],
      "vizId": "g6_clock_circle_chase",
      "topic": "Chuyển động vòng tròn khép kín & Bài toán Hai kim đồng hồ",
      "shortTitle": "Hai Kim Đồng Hồ & Đuổi Kịp Vòng Tròn",
      "exam": "AMC 8 & Tuyển sinh Lớp 6 Trần Đại Nghĩa",
      "title": "Lớp 6 – CĐ 20 (Chuyển Động Vòng Tròn): Góc Giữa Hai Kim Đồng Hồ & Đuổi Kịp Khép Kín",
      "vizTitle": "Mô Hình Vận Tốc Góc Hai Kim Đồng Hồ (6°/phút vs 0.5°/phút) & Vòng Tròn Đuổi Nhau",
      "vizGuideHtml": "Kéo thanh trượt thời gian tới <b>03:20</b>: kim phút chỉ đúng số <code>4</code> (<code>120°</code>), còn kim giờ đã trôi khỏi số <code>3</code> thêm <code>20 × 0.5° = 10°</code> tới <code>100°</code>, tạo góc <code>20°</code>!",
      "statementHtml": `
        <p>Trên một chiếc đồng hồ kim tiêu chuẩn chạy đều đặn, xét thời điểm đúng lúc <b><code>3</code> giờ <code>20</code> phút</b>.</p>
        <p><b>Câu hỏi:</b> Tính số đo <b>góc nhỏ hơn</b> (theo đơn vị độ) tạo bởi <b>kim giờ và kim phút</b> đúng vào lúc <code>3</code> giờ <code>20</code> phút.</p>
      `,
      "answerPlaceholder": "Nhập số đo góc (ví dụ 20)...",
      "acceptedAnswers": [
        "20",
        "20°",
        "20 độ",
        "20 do"
      ],
      "hints": [
        "Cả mặt đồng hồ tròn <code>360°</code> được chia đều thành <code>12</code> khoảng số lớn, vậy mỗi khoảng giữa hai số liền kề (như từ số <code>3</code> đến số <code>4</code>) rộng bao nhiêu độ?",
        "Lúc <code>3</code> giờ <code>20</code> phút, kim phút chỉ đúng vào vạch số <code>4</code> (<code>120°</code> tính từ số <code>12</code>). Nhưng cẩn thận: lúc đó kim giờ có còn đứng yên ở đúng vạch số <code>3</code> không?",
        "Trong <code>60</code> phút kim giờ đi được <code>30°</code> (tức <code>0.5°</code> mỗi phút)! Hãy tính góc kim giờ đã nhích thêm trong <code>20</code> phút rồi lấy góc của kim phút trừ đi góc của kim giờ!"
      ],
      "hintHtml": "<b>Gợi ý Socratic:</b> Cả mặt đồng hồ tròn <code>360°</code> được chia đều thành <code>12</code> khoảng số lớn, vậy mỗi khoảng giữa hai số liền kề (như từ số <code>3</code> đến số <code>4</code>) rộng bao nhiêu độ?",
      "thinkingHtml": `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Mặt đồng hồ là một đường tròn <code>360°</code> chia làm <code>12</code> khoảng giờ đều nhau, nên mỗi khoảng giờ mở góc <code>360° ÷ 12 = 30°</code>. Hai chiếc kim thực chất là <b>hai vận động viên chạy đua liên tục cùng chiều quanh tâm đồng hồ</b>: <i>kim phút</i> đi hết <code>360°</code> trong <code>60</code> phút nên có vận tốc góc <code>360° ÷ 60 = 6°/phút</code>; còn <i>kim giờ</i> đi hết <code>1</code> khoảng giờ (<code>30°</code>) trong <code>60</code> phút nên có vận tốc góc <code>30° ÷ 60 = 0.5°/phút</code>!</li>
          <li><b>Câu hỏi mở đường:</b> Vì sao câu trả lời <code>30°</code> ("kim giờ ở số 3, kim phút ở số 4 cách nhau 1 khoảng") lại là cái bẫy nổi tiếng nhất mọi kỳ thi Lớp 6? Vì kim giờ không nhảy cóc từng tiếng mà trôi liên tục từng phút!</li>
          <li><b>Chìa khóa mở bài toán:</b> Chọn vạch số <code>12</code> làm mốc <code>0°</code> theo chiều kim đồng hồ: lúc <code>H</code> giờ <code>M</code> phút, tọa độ góc kim phút là <code>6° × M</code>, tọa độ góc kim giờ là <code>30° × H + 0.5° × M</code>, rồi lấy hiệu hai tọa độ góc!</li>
        </ul>
      `,
      "solutions": [
        {
          "tab": "Cách 1: Tọa độ góc từ số 12 ★",
          "title": "Xác định vị trí góc tuyệt đối của từng kim so với vạch mốc 12 giờ",
          "bodyHtml": `
            <p><b>Bước 1 (Thiết lập hệ tọa độ góc trên mặt đồng hồ <code>360°</code> và tìm vận tốc góc mỗi kim):</b> Cả vòng tròn mặt đồng hồ có tổng số đo góc ở tâm là <code>360°</code>, được chia đều bởi <code>12</code> vạch số từ <code>1</code> đến <code>12</code>:</p>
            <ul>
              <li>Góc ở tâm ứng với mỗi khoảng giữa hai chữ số liên tiếp là: <code>360° ÷ 12 = 30°</code>.</li>
              <li><b>Tốc độ quay của kim phút:</b> Trong <code>60</code> phút, kim phút quay trọn <code>1</code> vòng (<code>360°</code>), nên mỗi <code>1</code> phút kim phút quay được góc <code>360° ÷ 60 = 6°</code>.</li>
              <li><b>Tốc độ quay của kim giờ:</b> Trong <code>60</code> phút (<code>1</code> giờ), kim giờ chỉ di chuyển từ một vạch số sang vạch số kế tiếp (<code>30°</code>), nên mỗi <code>1</code> phút kim giờ quay được góc <code>30° ÷ 60 = 0.5°</code> (tức <code>1/2</code> độ mỗi phút).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Mỗi khoảng số rộng <code>30°</code>; mỗi phút kim phút quay <code>6°</code> còn kim giờ quay <code>0.5°</code>.</p>

            <p><b>Bước 2 (Tính góc quay của từng kim tính từ vạch mốc số <code>12</code> lúc <code>3</code> giờ <code>20</code> phút):</b> Ta lấy tia nối tâm đồng hồ với vạch số <code>12</code> làm mốc <code>0°</code> và đo góc thuận theo chiều quay kim đồng hồ:</p>
            <ul>
              <li><b>Vị trí của kim phút ở phút thứ <code>20</code>:</b> Sau <code>20</code> phút kể từ vạch số <code>12</code>, kim phút đã quay một góc là <code>20 × 6° = 120°</code> (chỉ chính xác vào vạch số <code>4</code>, vì <code>4 × 30° = 120°</code>).</li>
              <li><b>Vị trí của kim giờ lúc <code>3</code> giờ <code>20</code> phút:</b> Lúc <code>3</code> giờ đúng, kim giờ xuất phát tại vạch số <code>3</code> tương ứng với góc <code>3 × 30° = 90°</code>. Trong suốt <code>20</code> phút tiếp theo, kim giờ không đứng yên mà đã âm thầm quay thêm một góc là <code>20 × 0.5° = 10°</code> về phía vạch số <code>4</code>. Vậy tọa độ góc thực sự của kim giờ là: <code>90° + 10° = 100°</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> So với mốc số <code>12</code>, kim phút đang ở góc <code>120°</code> và kim giờ đang ở góc <code>100°</code>.</p>

            <p><b>Bước 3 (Tính góc lệch giữa hai kim và kiểm tra điều kiện góc nhỏ hơn):</b> Góc tạo bởi hai tia xuất phát từ tâm đồng hồ bằng giá trị tuyệt đối hiệu hai tọa độ góc của chúng:</p>
            <div class="math-block">α = |Góc kim phút − Góc kim giờ| = |120° − 100°| = 20°</div>
            <p>Vì hai tia trên mặt đồng hồ luôn tạo thành hai góc bù tới <code>360°</code> là <code>20°</code> và <code>360° − 20° = 340°</code>, trong đó <code>20° &lt; 180°</code> nên góc nhỏ hơn chắc chắn bằng <code>20°</code>.</p>
            <p>✅ <b>Chốt Bước 3:</b> Góc nhỏ hơn tạo bởi kim giờ và kim phút lúc <code>3</code> giờ <code>20</code> phút bằng <code>20°</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc bằng tỉ lệ thời gian trong giờ &amp; Kết luận):</b> Thời lượng <code>20</code> phút chiếm đúng <code>20 ÷ 60 = 1/3</code> của một giờ đồng hồ. Do đó lúc <code>3</code> giờ <code>20</code> phút, kim giờ đã đi được đúng <code>1/3</code> quãng đường từ số <code>3</code> sang số <code>4</code> (tức đi được <code>(1/3) × 30° = 10°</code>), phần đường còn lại từ kim giờ tới vạch số <code>4</code> (nơi kim phút đang đứng) chiếm <code>1 − 1/3 = 2/3</code> khoảng số, bằng <code>(2/3) × 30° = 20°</code> khớp 100%! Vậy đáp số chính xác là <b>20</b> độ.</p>
          `
        },
        {
          "tab": "Cách 2: Hiệu vận tốc 5.5°/phút",
          "title": "Giải như bài toán chuyển động đuổi nhau từ mốc 3 giờ đúng với hiệu vận tốc 5.5°/phút",
          "bodyHtml": `
            <p><b>Bước 1 (Xác định khoảng cách góc ban đầu lúc <code>3</code> giờ đúng và hiệu vận tốc góc):</b> Đúng lúc <code>3:00</code>, kim phút chỉ số <code>12</code> còn kim giờ chỉ số <code>3</code>, nghĩa là kim giờ đang đứng trước kim phút một góc <code>3 × 30° = 90°</code> theo chiều kim đồng hồ. Khi hai kim cùng chuyển động, mỗi phút kim phút đi <code>6°</code> và kim giờ đi <code>0.5°</code>, nên hiệu vận tốc góc (tốc độ kim phút thu hẹp khoảng cách mỗi phút) là <code>v<sub>hiệu</sub> = 6° − 0.5° = 5.5°/phút</code>.</p>
            <p><b>Bước 2 (Tính tổng góc tương đối kim phút rút ngắn và vượt qua sau <code>20</code> phút):</b></p>
            <ul>
              <li>Trong <code>20</code> phút kể từ lúc <code>3:00</code>, tổng góc mà kim phút đuổi thêm được so với kim giờ là: <code>20 × 5.5° = 20 × (11/2)° = 110°</code>.</li>
              <li>Ban đầu kim phút chỉ kém kim giờ <code>90°</code>, nay nó đuổi thêm tới <code>110°</code> (lớn hơn <code>90°</code>!), chứng tỏ kim phút đã bắt kịp kim giờ và <b>vượt lên dẫn trước</b> kim giờ một góc là:</li>
            </ul>
            <div class="math-block">α = (20 × 5.5°) − 90° = 110° − 90° = 20°</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đây chính là công thức tổng quát nổi tiếng cho mọi thời điểm <code>H</code> giờ <code>M</code> phút: <code>α = |30° × H − 5.5° × M| = |30° × 3 − 5.5° × 20| = |90° − 110°| =</code> <b>20°</b>, khớp tuyệt đối với Cách 1!</p>
          `
        },
        {
          "tab": "Cách 3: Đơn vị Khoảng số",
          "title": "Tính nhẩm trực quan trên đơn vị Khoảng số (1 khoảng = 30°) không cần nhớ vận tốc độ",
          "bodyHtml": `
            <p><b>Bước 1 (Định vị hai kim ngay trên cung tròn từ vạch số <code>3</code> đến vạch số <code>4</code>):</b> Lúc <code>3</code> giờ <code>20</code> phút, vì <code>20 ÷ 5 = 4</code> nên đầu kim phút chỉ chính xác vào vạch số <code>4</code>. Trong khi đó, kim giờ đang nằm ở lưng chừng giữa vạch số <code>3</code> và vạch số <code>4</code>.</p>
            <p><b>Bước 2 (Tính phân số khoảng cách còn lại giữa kim giờ và vạch số <code>4</code>):</b></p>
            <ul>
              <li>Đổi <code>20</code> phút ra giờ: <code>20</code> phút bằng <code>20/60 = 1/3</code> giờ.</li>
              <li>Trong <code>1</code> giờ kim giờ đi trọn <code>1</code> khoảng số (từ số <code>3</code> sang số <code>4</code>), nên trong <code>1/3</code> giờ kim giờ đã rời khỏi số <code>3</code> được <code>1/3</code> khoảng số.</li>
              <li>Khoảng cách từ chỗ kim giờ đang đứng tới vạch số <code>4</code> (nơi kim phút đang đứng) bằng phần còn lại của khoảng số đó: <code>1 − 1/3 = 2/3</code> (khoảng số).</li>
            </ul>
            <div class="math-block">Góc giữa hai kim = ${frac('2', '3')} × 30° = 2 × 10° = 20°</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp tính theo đơn vị "Khoảng số <code>30°</code>" này không cần thuộc lòng con số <code>5.5°/phút</code> hay <code>0.5°/phút</code> mà chỉ dùng trực tiếp hai tỉ lệ quen thuộc trên mặt đồng hồ hàng ngày: <code>1</code> giờ có <code>60</code> phút và <code>1</code> vòng tròn <code>360°</code> chia làm <code>12</code> khoảng số mỗi khoảng <code>30°</code>! Kiểm tra lại tổng hai phần trên khoảng từ số <code>3</code> đến số <code>4</code>: phần kim giờ đã đi <code>(1/3) × 30° = 10°</code> cộng phần còn cách kim phút <code>(2/3) × 30° = 20°</code> vừa tròn <code>10° + 20° = 30°</code>, khẳng định góc giữa hai kim bằng <b>20°</b>!</p>
          `
        }
      ],
      "trapHtml": `<div class="trap-title">⚠ Bẫy kinh điển: "Đóng băng" kim giờ tại số 3 nên trả lời sai 30°!</div>Sai lầm kinh điển nhất là nghĩ rằng suốt từ <code>3:00</code> đến <code>3:59</code> kim giờ đều chỉ đứng yên tại số <code>3</code>! Nếu kim giờ đứng yên rồi đến <code>4:00</code> mới giật cục nhảy sang số <code>4</code> thì góc lúc <code>3:20</code> mới là <code>30°</code>; nhưng trên mọi đồng hồ kim chuẩn, bánh răng kim giờ luôn quay liên tục với tốc độ <code>0.5°/phút</code>! Ngoài ra với các giờ lớn (như <code>10:10</code> ra hiệu <code>245° &gt; 180°</code>), nhớ phải lấy <code>360° − 245° = 115°</code> khi đề hỏi <b>góc nhỏ hơn</b>!`,
      "mindsetHtml": `
        <p>• <b>Công thức vạn năng Góc đồng hồ &amp; Định lý Đuổi nhau trên Đường tròn:</b> Mọi bài toán hai kim đồng hồ đều quy về chuyển động tương đối với hiệu vận tốc góc <span class="m-inline">ω<sub>rel</sub> = 6° − 0.5° = 5.5° = (11/2)°/phút</span> (hoặc <span class="m-inline">11/12</span> vạch phút mỗi phút).</p>
        <p>• <b>Liên hệ Thiên văn học &amp; Cơ học Quỹ đạo:</b> Cách tính thời gian kim phút bắt kịp kim giờ (<span class="m-inline">T = 360° / (ω<sub>1</sub> − ω<sub>2</sub>)</span>) chính là công thức <b>Chu kỳ giao hội (Synodic Period)</b> của Copernicus dùng để tính thời gian Trái Đất bắt kịp Sao Hỏa trên quỹ đạo quanh Mặt Trời!</p>
      `,
      "finalAnswerHtml": `Đáp số chính thức: <b>20°</b> (<code>20</code> độ). Tính từ vạch mốc số <code>12</code> theo chiều kim đồng hồ lúc <code>3</code> giờ <code>20</code> phút, kim phút chỉ đúng số <code>4</code> ở góc <code>20 × 6° = 120°</code>, còn kim giờ đã đi khỏi số <code>3</code> thêm <code>20 × 0.5° = 10°</code> tới góc <code>90° + 10° = 100°</code>, tạo góc <code>120° − 100° = 20°</code>.`,
      "answerCalcHtml": `Tính từ vạch <code>12</code>: góc kim phút là <code>20 × 6° = 120°</code>; góc kim giờ là <code>3 × 30° + 20 × 0.5° = 100°</code>. Hiệu hai góc là <code>120° − 100° =</code> <b>20°</b>.`,
      "answerVerifyHtml": `Kiểm chứng theo công thức hiệu vận tốc: <code>|30° × 3 − 5.5° × 20| = |90° − 110°| = 20° &lt; 180°</code> (hoặc <code>(2/3) × 30° = 20°</code>), khớp 100%.`,
      "exam2": {
        "title": "Đề 2 (Tuyển Sinh Lớp 6 Hà Nội – Amsterdam & MOEMS): Thời Điểm Kim Phút Đuổi Kịp Trùng Khít Kim Giờ Sau 4 Giờ",
        "exam": "Tuyển sinh Lớp 6 Hà Nội – Amsterdam & MOEMS",
        "twistSummary": "Bài toán ngược tìm thời gian đuổi kịp chính xác dưới dạng phân số tối giản m/11: san lấp khoảng cách ban đầu 120° bằng hiệu vận tốc 11/2 độ/phút.",
        "statementHtml": `
          <p>Đúng lúc <b><code>4</code> giờ <code>00</code> phút</b>, kim phút chỉ vạch số <code>12</code> và kim giờ chỉ vạch số <code>4</code>, tạo với nhau một góc <b><code>120°</code></b> theo chiều quay kim đồng hồ.</p>
          <p><b>Câu hỏi:</b> Hỏi sau <b>ít nhất bao nhiêu phút</b> kể từ lúc <code>4</code> giờ đúng thì kim phút sẽ đuổi kịp và <b>trùng khít lên kim giờ</b>? (Nhập đáp số dưới dạng phân số tối giản <code>a/b</code>).</p>
        `,
        "answerPlaceholder": "Nhập phân số tối giản a/b (ví dụ 240/11)...",
        "acceptedAnswers": [
          "240/11"
        ],
        "hints": [
          "Đừng trả lời vội là <code>20</code> phút! Lúc <code>4</code> giờ <code>20</code> phút khi kim phút chạy tới số <code>4</code> thì kim giờ đã chạy trốn sang phía số <code>5</code> mất <code>10°</code> rồi!",
          "Đây chính là bài toán chuyển động đuổi nhau cùng chiều: khoảng cách góc ban đầu kim giờ dẫn trước kim phút là <code>120°</code>!",
          "Mỗi phút kim phút đi <code>6°</code>, kim giờ đi <code>0.5° = (1/2)°</code>, nên mỗi phút kim phút rút ngắn được <code>6 − 1/2 = 11/2</code> độ. Hãy lấy khoảng cách <code>120°</code> chia cho hiệu vận tốc <code>11/2</code>!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Đừng trả lời vội là <code>20</code> phút! Lúc <code>4</code> giờ <code>20</code> phút khi kim phút chạy tới số <code>4</code> thì kim giờ đã chạy trốn sang phía số <code>5</code> mất <code>10°</code> rồi!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong bài toán <i>hai vật chuyển động cùng chiều đuổi nhau</i>, nếu ban đầu vật đi chậm đứng trước vật đi nhanh một khoảng cách <code>d</code>, thì mỗi đơn vị thời gian khoảng cách giữa chúng rút ngắn đúng bằng <b>hiệu hai vận tốc</b> (<code>v<sub>nhanh</sub> − v<sub>chậm</sub></code>). Do đó thời gian để bắt kịp trùng khít nhau luôn bằng <b><code>Khoảng cách ban đầu ÷ Hiệu hai vận tốc</code></b>!</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao đáp số thời điểm trùng nhau của hai kim đồng hồ hầu như luôn có mẫu số là số nguyên tố <code>11</code> kì lạ? Bởi vì hiệu vận tốc của hai kim là <code>6 − 1/2 = 11/2</code> độ/phút (hoặc <code>1 − 1/12 = 11/12</code> vạch phút/phút) chứa thừa số <code>11</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Lấy độ lệch góc ban đầu <code>120°</code> lúc <code>4</code> giờ đúng chia thẳng cho hiệu vận tốc góc <code>(11/2)°/phút</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Xác định khoảng cách góc ban đầu giữa hai kim lúc <code>4</code> giờ đúng):</b> Xét tại thời điểm xuất phát lúc <code>4</code> giờ <code>00</code> phút:</p>
          <ul>
            <li>Kim phút đang đứng tại vạch số <code>12</code> (tọa độ góc <code>0°</code>).</li>
            <li>Kim giờ đang đứng tại vạch số <code>4</code>, cách vạch số <code>12</code> theo chiều quay kim đồng hồ đúng <code>4</code> khoảng số lớn, ứng với góc dẫn trước ban đầu là <code>Δα = 4 × 30° = 120°</code>.</li>
            <li>Cả hai kim bắt đầu quay đều đặn <b>cùng chiều kim đồng hồ</b> kể từ mốc thời gian này.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Để trùng khít lên kim giờ lần đầu tiên, kim phút phải chạy nhiều hơn kim giờ đúng một góc <code>120°</code>.</p>

          <p><b>Bước 2 (Tính hiệu vận tốc góc mỗi phút của kim phút so với kim giờ):</b> Ta đối chiếu tốc độ quay trong <code>1</code> phút của hai kim dưới dạng phân số chính xác (tránh làm tròn số thập phân vô hạn):</p>
          <ul>
            <li>Trong <code>1</code> phút, kim phút quay được: <code>v<sub>phút</sub> = 360° ÷ 60 = 6°/phút</code>.</li>
            <li>Trong <code>1</code> phút, kim giờ quay được: <code>v<sub>giờ</sub> = 30° ÷ 60 = (1/2)°/phút</code>.</li>
            <li>Vì hai kim chuyển động cùng chiều, mỗi phút trôi qua kim phút rút ngắn khoảng cách góc tới kim giờ một lượng không đổi bằng hiệu hai vận tốc:
              <br/><code>v<sub>đuổi</sub> = 6 − 1/2 = 12/2 − 1/2 = 11/2</code> (độ/phút).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hiệu vận tốc góc của kim phút so với kim giờ là <code>11/2</code> độ/phút.</p>

          <p><b>Bước 3 (Tính thời gian đuổi kịp ngắn nhất và kiểm tra tính tối giản của phân số):</b> Áp dụng công thức chuyển động đuổi kịp <code>t = Khoảng cách ban đầu ÷ Hiệu vận tốc</code>:</p>
          <div class="math-block">t = 120 ÷ ${frac('11', '2')} = 120 × ${frac('2', '11')} = ${frac('240', '11')} (phút)</div>
          <p>Kiểm tra phân số tối giản: mẫu số <code>11</code> là số nguyên tố, còn tử số <code>240 = 11 × 21 + 9</code> không chia hết cho <code>11</code>, nên <code>ƯCLN(240, 11) = 1</code>. Phân số <code>240/11</code> (tức <code>21</code> và <code>9/11</code> phút, khoảng <code>4</code> giờ <code>21</code> phút <code>49.09</code> giây) đã hoàn toàn tối giản!</p>
          <p>✅ <b>Chốt Bước 3:</b> Sau ít nhất <code>240/11</code> phút kể từ lúc <code>4</code> giờ đúng thì kim phút đuổi kịp trùng khít lên kim giờ.</p>

          <p><b>Bước 4 (Thử lại tọa độ của cả hai kim tại <code>t = 240/11</code> phút vào đề gốc &amp; Kết luận):</b> Tại thời điểm <code>t = 240/11</code> phút: tọa độ góc của kim phút tính từ vạch số <code>12</code> là <code>(240/11) × 6° = 1440°/11</code>; trong khi đó tọa độ góc của kim giờ tính từ vạch số <code>12</code> là <code>120° + (240/11) × (1/2)° = 120° + 120°/11 = (1320° + 120°)/11 = 1440°/11</code>. Hai tọa độ góc bằng nhau tuyệt đối tới từng phần mười một của độ! Vậy đáp số chính xác là <b>240/11</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Phương pháp truyền thống Chuyên Ams — Đếm theo đơn vị "Vạch chia phút"):</b> Trên vành ngoài mặt đồng hồ được chia thành <code>60</code> vạch phút đều nhau. Đúng lúc <code>4</code> giờ, kim phút ở vạch <code>0</code> (số <code>12</code>) còn kim giờ ở số <code>4</code> tức đang đứng trước kim phút đúng <code>4 × 5 = 20</code> (vạch phút).</p>
          <p><b>Bước 2 (Tính hiệu vận tốc theo vạch phút/phút và chia khoảng cách <code>20</code> vạch):</b></p>
          <ul>
            <li>Mỗi <code>1</code> phút, kim phút đi được đúng <code>1</code> vạch phút.</li>
            <li>Trong <code>60</code> phút (<code>1</code> giờ), kim giờ chỉ đi từ số <code>4</code> sang số <code>5</code> gồm <code>5</code> vạch phút, nên mỗi <code>1</code> phút kim giờ đi được <code>5 ÷ 60 = 1/12</code> (vạch phút).</li>
            <li>Mỗi phút kim phút đuổi gần lại kim giờ được <code>1 − 1/12 = 11/12</code> (vạch phút).</li>
          </ul>
          <div class="math-block">Thời gian đuổi kịp 20 vạch phút = 20 ÷ ${frac('11', '12')} = 20 × ${frac('12', '11')} = ${frac('240', '11')} (phút)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra lại bằng vạch chia phút tại thời điểm <code>t = 240/11</code> phút: kim phút đi được đúng <code>240/11</code> vạch phút kể từ số <code>12</code>; còn kim giờ xuất phát từ vạch thứ <code>20</code> (số <code>4</code>) đi thêm được <code>(240/11) × (1/12) = 20/11</code> vạch phút, đến vạch <code>20 + 20/11 = (220 + 20)/11 = 240/11</code>! Hai kim gặp nhau chính xác tại vạch <code>240/11</code>. Từ đây bạn nhớ luôn quy tắc vàng cho mọi mốc <code>H</code> giờ đúng (<code>1 ≤ H ≤ 11</code>): thời gian đuổi kịp luôn là <code>(60 × H)/11</code> phút — với <code>H = 4</code> ra ngay <b>240/11</b> phút!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Hai cái bẫy kinh điển: Trả lời "20 phút" hoặc làm tròn thập phân 21.8!</div><b>Bẫy 1:</b> Tưởng lúc <code>4:20</code> hai kim trùng nhau ở số <code>4</code> (trả lời <code>20</code> phút) — thực tế lúc <code>4:20</code> kim giờ đã bỏ chạy được thêm gần 2 vạch phút, phải đuổi thêm <code>1</code> và <code>9/11</code> phút nữa mới bắt kịp!<br/><b>Bẫy 2:</b> Bấm máy hoặc chia tay làm tròn thành <code>21.8</code> hoặc <code>21.82</code> — trong toán Olympiad, số thập phân vô hạn tuần hoàn khi đề yêu cầu <code>a/b</code> bắt buộc phải để nguyên phân số tối giản <b>240/11</b>!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>240/11</b> (phút, tức <code>21</code> và <code>9/11</code> phút). Lúc <code>4</code> giờ đúng kim giờ dẫn trước kim phút <code>120°</code>; mỗi phút kim phút rút ngắn khoảng cách được <code>6° − 0.5° = (11/2)°</code>, nên thời gian ngắn nhất để đuổi kịp trùng khít là <code>120 ÷ (11/2) = 240/11</code> phút.`,
        "answerCalcHtml": `Khoảng cách góc ban đầu là <code>4 × 30° = 120°</code>; hiệu vận tốc góc là <code>6 − 1/2 = 11/2</code> độ/phút. Thời gian đuổi kịp là <code>120 ÷ (11/2) =</code> <b>240/11</b> phút.`,
        "answerVerifyHtml": `Thử lại lúc <code>t = 240/11</code> phút: kim phút ở góc <code>6 × (240/11) = 1440°/11</code>; kim giờ ở góc <code>120 + 0.5 × (240/11) = 1440°/11</code>, trùng khít 100%.`
      },
      "exam3": {
        "title": "Đề 3 (IKMC Kangaroo & Kvantik Nga): Trong Một Ngày Đêm (24 Giờ) Hai Kim Vuông Góc Bao Nhiêu Lần?",
        "exam": "IKMC Kangaroo & Kvantik Nga",
        "twistSummary": "Đếm tổng số sự kiện vuông góc 90° trong suốt 24 giờ dựa trên số vòng quay tương đối (24 − 2 = 22 vòng tương đối × 2 lần/vòng = 44 lần, thay vì bẫy 48 lần!).",
        "statementHtml": `
          <p>Xét một chiếc đồng hồ kim chạy chuẩn xác liên tục trong đúng <b>một ngày đêm trọn vẹn (<code>24</code> giờ, tính từ <code>00:00</code> đến <code>24:00</code>)</b>.</p>
          <p><b>Câu hỏi:</b> Trong suốt <code>24</code> giờ đó, kim giờ và kim phút tạo với nhau một <b>góc vuông (<code>90°</code>)</b> tất cả <b>bao nhiêu lần</b>?</p>
        `,
        "answerPlaceholder": "Nhập tổng số lần hai kim vuông góc...",
        "acceptedAnswers": [
          "44",
          "44 lần",
          "44 lan"
        ],
        "hints": [
          "Bẫy lớn nhất: nhiều bạn nghĩ mỗi giờ kim phút quay 1 vòng nên vuông góc với kim giờ 2 lần, vậy 24 giờ có <code>24 × 2 = 48</code> lần — SAI! Tại sao lại ít hơn 48 lần?",
          "Trong <code>24</code> giờ, kim phút quay được <code>24</code> vòng quanh mặt đồng hồ, nhưng bản thân kim giờ cũng quay cùng chiều đi mất mấy vòng?",
          "Số vòng mà kim phút thực sự VƯỢT QUA kim giờ (số vòng quay tương đối) chỉ là <code>24 − 2 = 22</code> vòng! Trong mỗi 1 vòng quay tương đối từ <code>0°</code> đến <code>360°</code>, hai kim tạo góc <code>90°</code> đúng mấy lần?"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Bẫy lớn nhất: nhiều bạn nghĩ mỗi giờ kim phút quay 1 vòng nên vuông góc với kim giờ 2 lần, vậy 24 giờ có <code>24 × 2 = 48</code> lần — SAI! Tại sao lại ít hơn 48 lần?",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hai kim đồng hồ <i>vuông góc (<code>90°</code>)</i> nghĩa là góc nhỏ hơn giữa chúng bằng <code>90°</code> — điều này xảy ra khi kim phút vượt trước kim giờ <code>90°</code> <b>hoặc</b> vượt trước kim giờ <code>270°</code> (tức còn cách <code>90°</code> ở phía bên kia trước khi trùng lại!). Còn <i>số vòng quay tương đối</i> đơn giản là hiệu số vòng quay giữa kim nhanh và kim chậm khi chúng quay cùng chiều!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu kim giờ bị đinh ghim chết đứng tại số <code>12</code> suốt <code>24</code> giờ, thì kim phút quay <code>24</code> vòng đúng là sẽ vuông góc với kim giờ <code>24 × 2 = 48</code> lần (ở số <code>3</code> và số <code>9</code> mỗi giờ). Nhưng vì kim giờ tự trôi cùng chiều mất <code>2</code> vòng, nó đã "nuốt mất" của kim phút bao nhiêu vòng gặp gỡ?</li>
            <li><b>Chìa khóa mở bài toán:</b> Đứng trên hệ quy chiếu gắn với kim giờ: trong <code>24</code> giờ, kim phút chỉ quay quanh kim giờ đúng <code>24 − 2 = 22</code> vòng khép kín, mỗi vòng đi qua hai vị trí vuông góc <code>90°</code> và <code>270°</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Đếm số vòng quay tuyệt đối của từng kim và tìm số vòng quay tương đối trong <code>24</code> giờ):</b> Trong khoảng thời gian một ngày đêm kéo dài đúng <code>24</code> giờ (từ <code>00:00</code> đến <code>24:00</code>):</p>
          <ul>
            <li><b>Kim phút:</b> Cứ mỗi <code>1</code> giờ quay trọn <code>1</code> vòng quanh tâm đồng hồ, nên trong <code>24</code> giờ kim phút quay được đúng <code>24</code> vòng.</li>
            <li><b>Kim giờ:</b> Cứ <code>12</code> giờ quay trọn <code>1</code> vòng quanh tâm đồng hồ, nên trong <code>24</code> giờ kim giờ quay cùng chiều được đúng <code>24 ÷ 12 = 2</code> vòng.</li>
            <li>Do hai kim quay đều đặn <b>cùng chiều</b>, nếu ta gắn camera đứng yên trên kim giờ để nhìn kim phút, số vòng trọn vẹn mà kim phút quay vượt qua kim giờ (gọi là <i>số vòng quay tương đối</i>) đúng bằng hiệu số vòng quay của hai kim: <code>24 − 2 = 22</code> (vòng tương đối).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trong <code>24</code> giờ, góc lệch tương đối của kim phút so với kim giờ quét trọn đúng <code>22</code> chu kỳ <code>360°</code> liên tiếp.</p>

          <p><b>Bước 2 (Đếm số lần hai kim vuông góc trong mỗi chu kỳ tương đối <code>360°</code>):</b> Xét một chu kỳ tương đối bất kỳ, bắt đầu từ lúc hai kim trùng khít nhau (góc lệch tương đối bằng <code>0°</code>) cho đến lần trùng khít kế tiếp (góc lệch tương đối tăng đều đặn liên tục lên tới <code>360°</code>):</p>
          <ul>
            <li>Khi góc lệch tương đối tăng qua mốc <b><code>90°</code></b> (kim phút dẫn trước kim giờ một góc vuông), hai kim vuông góc lần thứ nhất trong chu kỳ.</li>
            <li>Khi góc lệch tương đối tăng tiếp qua mốc <b><code>270°</code></b> (kim phút còn cách kim giờ <code>360° − 270° = 90°</code> từ phía sau), hai kim vuông góc lần thứ hai trong chu kỳ.</li>
            <li>Ngoài hai mốc <code>90°</code> và <code>270°</code>, không còn mốc nào trong khoảng từ <code>0°</code> đến <code>360°</code> tạo góc vuông giữa hai kim.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Cứ mỗi <code>1</code> vòng quay tương đối có chính xác <code>2</code> lần hai kim vuông góc với nhau.</p>

          <p><b>Bước 3 (Kiểm tra hai đầu mút thời gian <code>00:00</code> và <code>24:00</code> rồi tính tổng số lần):</b> Trong các bài toán đếm sự kiện trên đoạn thời gian đóng, ta luôn phải kiểm tra xem hai đầu mút có rơi đúng vào sự kiện đang đếm hay không (tránh đếm trùng hoặc thiếu 1 ở đầu mút):</p>
          <ul>
            <li>Đúng lúc <code>00:00</code> (bắt đầu ngày) và <code>24:00</code> (kết thúc ngày), cả hai kim đều chập khít nhau tại vạch số <code>12</code> tạo góc <code>0°</code> (hoàn toàn <b>không phải</b> góc vuông <code>90°</code>!).</li>
            <li>Do đó mọi thời điểm vuông góc đều nằm hẳn ở bên trong <code>22</code> chu kỳ tương đối, không hề bị trùng mút đầu – cuối:</li>
          </ul>
          <div class="math-block">Tổng số lần vuông góc trong 24 giờ = (24 − 2) × 2 = 22 × 2 = 44 (lần)</div>
          <p>✅ <b>Chốt Bước 3:</b> Trong đúng một ngày đêm <code>24</code> giờ, kim giờ và kim phút vuông góc với nhau tất cả <code>44</code> lần.</p>

          <p><b>Bước 4 (Thử lại bằng cách chỉ ra đích danh <code>4</code> lần "bị hụt" so với con số <code>48</code> vào đề gốc &amp; Kết luận):</b> Vì sao lấy <code>24 × 2 = 48</code> lại thừa đúng <code>4</code> lần? Xét trong <code>12</code> giờ đầu (<code>00:00</code> đến <code>12:00</code>): ở khung từ <code>2:00</code> đến <code>4:00</code> (kéo dài <code>2</code> tiếng), hai kim chỉ vuông góc tại <code>3</code> thời điểm là <code>2</code> giờ <code>300/11</code> phút, đúng <b><code>3:00</code></b>, và <code>3</code> giờ <code>360/11</code> phút (thời điểm đúng <code>3:00</code> nằm ngay vạch ranh giới nên dùng chung cho cả hai giờ, làm mất <code>1</code> lần!); tương tự khung <code>8:00</code> đến <code>10:00</code> dùng chung thời điểm đúng <b><code>9:00</code></b> làm mất thêm <code>1</code> lần nữa! Mỗi nửa ngày <code>12</code> giờ mất <code>2</code> lần còn <code>24 − 2 = 22</code> lần; cả ngày đêm <code>24</code> giờ có <code>22 × 2 = 44</code> lần khớp tuyệt đối! Vậy đáp số là <b>44</b> lần.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Giải bằng phương trình đại số thời gian tính từ mốc <code>00:00</code>):</b> Kể từ lúc <code>00:00</code> (khi hai kim trùng nhau tại số <code>12</code>), sau <code>t</code> phút (<code>0 ≤ t ≤ 24 × 60 = 1440</code> phút), hiệu góc mà kim phút đã quay nhiều hơn kim giờ là <code>Δα(t) = 5.5° × t = (11/2) × t</code> (độ). Khi <code>t</code> chạy từ <code>0</code> đến <code>1440</code> phút, đại lượng <code>Δα(t)</code> tăng liên tục từ <code>0°</code> đến <code>(11/2) × 1440° = 11 × 720° = 7920°</code>.</p>
          <p><b>Bước 2 (Đếm số bội lẻ của <code>90°</code> nằm trong đoạn từ <code>0°</code> đến <code>7920°</code>):</b> Hai kim vuông góc với nhau khi và chỉ khi hiệu góc <code>Δα(t)</code> là một <b>số lẻ lần góc vuông <code>90°</code></b> (tức <code>90°, 270°, 450°, 630°, ...</code> dạng <code>(2k − 1) × 90°</code> với số nguyên dương <code>k ≥ 1</code>; vì các bội chẵn <code>180°, 360°</code> ứng với hai kim thẳng hàng <code>180°</code> hoặc trùng nhau <code>0°</code>!):</p>
          <div class="math-block">0° ≤ (2k − 1) × 90° ≤ 7920° &nbsp;⇔&nbsp; 1 ≤ 2k − 1 ≤ ${frac('7920', '90')} = 88<br/>⇒ 2k − 1 ∈ {1, 3, 5, ..., 87} &nbsp;⇔&nbsp; k ∈ {1, 2, 3, ..., 44}</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <code>1</code> đến <code>88</code> có đúng <code>88 ÷ 2 = 44</code> số lẻ, tương ứng với <code>44</code> giá trị thời điểm <code>t</code> phân biệt hoàn toàn nằm trong khoảng <code>(0, 1440)</code>. Cả phép đếm vòng tương đối của Nga (Kvantik) lẫn bất phương trình đại số đều xác nhận có đúng <b>44</b> lần!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Cái bẫy kinh điển "48 lần" và bảng tra nhanh cho cả ngày 24 giờ!</div>Đừng bao giờ nhân máy móc <code>24 giờ × 2 = 48</code> lần! Hãy khắc cốt ghi tâm quy luật <b>22 vòng quay tương đối trong 24 giờ</b>:<br/>• Số lần <b>trùng nhau (0°)</b> trong khoảng mở (hoặc nửa đóng <code>[00:00, 24:00)</code>) là <code>22</code> lần (nếu tính gộp cả hai đầu mút <code>00:00</code> và <code>24:00</code> là <code>23</code> thời điểm).<br/>• Số lần <b>thẳng hàng đối diện (180°)</b> là <code>22</code> lần.<br/>• Số lần <b>vuông góc (90°)</b> là <code>22 × 2 =</code> <b>44 lần</b>!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>44 lần</b>. Trong <code>24</code> giờ, kim phút quay <code>24</code> vòng còn kim giờ quay cùng chiều <code>2</code> vòng, tạo ra đúng <code>24 − 2 = 22</code> vòng quay tương đối; trong mỗi vòng tương đối hai kim vuông góc đúng <code>2</code> lần (lệch <code>90°</code> và <code>270°</code>) và không rơi vào mút <code>00:00</code>, cho <code>22 × 2 = 44</code> lần.`,
        "answerCalcHtml": `Số vòng kim phút vượt kim giờ trong <code>24</code> giờ là <code>24 − 2 = 22</code> vòng. Mỗi vòng tương đối vuông góc <code>2</code> lần, tổng cộng <code>22 × 2 =</code> <b>44 lần</b>.`,
        "answerVerifyHtml": `Kiểm chứng đại số: hiệu góc tối đa sau <code>1440</code> phút là <code>5.5° × 1440 = 7920° = 88 × 90°</code>, chứa đúng <code>44</code> bội lẻ của <code>90°</code> (từ <code>1 × 90°</code> đến <code>87 × 90°</code>).`
      },
      "exam4": {
        "title": "Đề 4 (APMOPS & MATHCOUNTS State): Hai Vận Động Viên Chạy Cùng Chiều Vượt Hơn 1 Vòng Sân 400 m",
        "exam": "APMOPS & MATHCOUNTS State",
        "twistSummary": "Mở rộng mô hình hai kim đồng hồ ra đường đua điền kinh hình tròn dài 400 m: xuất phát cùng chỗ chạy cùng chiều thì gặp lại lần đầu khi hiệu quãng đường bằng đúng 1 chu vi vòng đua!",
        "statementHtml": `
          <p>Hai vận động viên điền kinh xuất phát <b>cùng một lúc tại cùng vạch xuất phát A</b> và chạy <b>cùng chiều</b> trên một đường đua hình tròn khép kín có chu vi dài <b><code>400</code> m</b>. Vận tốc không đổi của người chạy nhanh là <b><code>6</code> m/s</b> và của người chạy chậm là <b><code>4</code> m/s</b>.</p>
          <p><b>Câu hỏi:</b> Hỏi sau <b>bao nhiêu giây</b> kể từ lúc xuất phát thì người chạy nhanh <b>vượt hơn người chạy chậm đúng <code>1</code> vòng sân</b> lần đầu tiên?</p>
        `,
        "answerPlaceholder": "Nhập số giây (ví dụ 200)...",
        "acceptedAnswers": [
          "200",
          "200 giây",
          "200 giay",
          "200s"
        ],
        "hints": [
          "Hai người xuất phát cùng một chỗ và chạy CÙNG CHIỀU quanh đường tròn <code>400</code> m: muốn người nhanh vượt hơn người chậm đúng <code>1</code> vòng sân, người nhanh phải chạy được nhiều hơn người chậm bao nhiêu mét?",
          "Mỗi giây người nhanh chạy <code>6</code> m, người chậm chạy <code>4</code> m ⇒ cứ mỗi giây khoảng cách dẫn trước của người nhanh tăng thêm mấy mét?",
          "Lấy độ chênh lệch quãng đường cần thiết (<code>400</code> m) chia cho hiệu vận tốc mỗi giây (<code>6 − 4</code> m/s) là ra ngay thời gian!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Hai người xuất phát cùng một chỗ và chạy CÙNG CHIỀU quanh đường tròn <code>400</code> m: muốn người nhanh vượt hơn người chậm đúng <code>1</code> vòng sân, người nhanh phải chạy được nhiều hơn người chậm bao nhiêu mét?",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên một đường đua vòng tròn khép kín chu vi <code>C</code>, khi hai người cùng xuất phát tại một điểm và chạy <i>cùng chiều</i>, ngay từ giây đầu tiên người nhanh đã tách ra chạy lên trước. Vì đường đua uốn tròn khép kín, việc người nhanh chạy vòng từ phía sau tới <b>bắt kịp gặp lại</b> người chậm lần đầu tiên cũng đồng nghĩa với việc người nhanh đã <b>chạy nhiều hơn người chậm đúng <code>1</code> vòng sân (<code>C = 400</code> m)</b>!</li>
            <li><b>Câu hỏi mở đường:</b> Khi nào ta lấy chu vi chia cho <b>tổng hai vận tốc</b> (<code>6 + 4</code>), còn khi nào phải chia cho <b>hiệu hai vận tốc</b> (<code>6 − 4</code>)? Chia tổng chỉ dùng khi hai người chạy <i>ngược chiều</i> lao vào nhau; còn chạy <i>cùng chiều</i> bắt buộc phải dùng hiệu vận tốc!</li>
            <li><b>Chìa khóa mở bài toán:</b> Thời gian vượt hơn <code>1</code> vòng lần đầu = <code>Chu vi vòng sân ÷ (v<sub>nhanh</sub> − v<sub>chậm</sub>) = 400 ÷ (6 − 4)</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Thiết lập điều kiện hình học trên vòng tròn để vượt hơn đúng <code>1</code> vòng sân):</b> Gọi <code>t</code> (giây, <code>t &gt; 0</code>) là thời gian kể từ lúc xuất phát cho tới khi người chạy nhanh vượt hơn người chạy chậm đúng <code>1</code> vòng sân lần đầu tiên:</p>
          <ul>
            <li>Đường đua hình tròn có chu vi <code>C = 400</code> m, nghĩa là <code>1</code> vòng sân tương ứng với quãng đường dài đúng <code>400</code> m.</li>
            <li>Vì cả hai vận động viên cùng xuất phát tại vạch A vào thời điểm <code>t = 0</code> và chạy cùng chiều, nên người nhanh vượt hơn người chậm đúng <code>1</code> vòng sân lần đầu tiên khi và chỉ khi quãng đường của người nhanh dài hơn quãng đường của người chậm đúng <code>400</code> m: <code>S<sub>1</sub> − S<sub>2</sub> = 400</code> (m).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Điều kiện vượt hơn <code>1</code> vòng lần đầu tiên là hiệu quãng đường hai người chạy được bằng đúng chu vi <code>400</code> m.</p>

          <p><b>Bước 2 (Tính hiệu vận tốc — độ chênh lệch quãng đường tạo ra trong mỗi giây):</b> Ta xét quãng đường mỗi vận động viên chạy được trong mỗi <code>1</code> giây:</p>
          <ul>
            <li>Trong <code>1</code> giây, người chạy nhanh đi được <code>v<sub>1</sub> = 6</code> m.</li>
            <li>Trong <code>1</code> giây, người chạy chậm đi được <code>v<sub>2</sub> = 4</code> m.</li>
            <li>Do chạy cùng chiều, cứ mỗi <code>1</code> giây trôi qua, người chạy nhanh nới rộng khoảng cách dẫn trước so với người chạy chậm thêm một đoạn không đổi bằng hiệu hai vận tốc:
              <br/><code>Δv = v<sub>1</sub> − v<sub>2</sub> = 6 − 4 = 2</code> (m/s).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Mỗi giây người chạy nhanh hơn tạo ra độ chênh lệch quãng đường là <code>2</code> mét.</p>

          <p><b>Bước 3 (Tính thời gian tích lũy đủ độ chênh lệch <code>400</code> m):</b> Biết mỗi giây chênh lệch tăng thêm <code>2</code> m, muốn độ chênh lệch tích lũy đạt đúng <code>400</code> m, ta thực hiện phép chia:</p>
          <div class="math-block">t = ${frac('C', 'v<sub>1</sub> − v<sub>2</sub>')} = ${frac('400', '6 − 4')} = ${frac('400', '2')} = 200 (giây)</div>
          <p>✅ <b>Chốt Bước 3:</b> Sau đúng <code>200</code> giây (tức <code>3</code> phút <code>20</code> giây), người chạy nhanh vượt hơn người chạy chậm đúng <code>1</code> vòng sân lần đầu tiên.</p>

          <p><b>Bước 4 (Thử lại quãng đường và vị trí thực tế trên sân sau <code>200</code> giây vào đề gốc &amp; Kết luận):</b> Sau <code>200</code> giây: người nhanh chạy được quãng đường <code>S<sub>1</sub> = 6 × 200 = 1200</code> m, tương ứng với <code>1200 ÷ 400 = 3</code> vòng sân trọn vẹn (vừa cán đúng vạch xuất phát A); cùng lúc đó người chậm chạy được <code>S<sub>2</sub> = 4 × 200 = 800</code> m, tương ứng với <code>800 ÷ 400 = 2</code> vòng sân trọn vẹn (cũng vừa cán đúng vạch xuất phát A!). Hai người gặp lại nhau ngay tại vạch A và người nhanh hơn đúng <code>3 − 2 = 1</code> vòng sân! Vậy đáp số chính xác là <b>200</b> giây.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Phương pháp Tỉ số số vòng chạy — Bài toán Hiệu–Tỉ cổ điển của Lớp 6):</b> Trong cùng một khoảng thời gian chạy <code>t</code> như nhau, quãng đường (và do đó là số vòng sân chạy được) của hai vận động viên tỉ lệ thuận với vận tốc của họ:</p>
          <ul>
            <li>Tỉ số vận tốc giữa người nhanh và người chậm là <code>6 : 4 = 3 : 2</code>.</li>
            <li>Suy ra tại mọi thời điểm, nếu số vòng người nhanh chạy được gồm <code>3</code> phần bằng nhau thì số vòng người chậm chạy được gồm <code>2</code> phần như thế!</li>
          </ul>
          <p><b>Bước 2 (Giải bài toán Hiệu–Tỉ để tìm trực tiếp số vòng mỗi người đã chạy):</b> Hiệu số phần bằng nhau là <code>3 − 2 = 1</code> (phần), ứng với hiệu số vòng đề bài yêu cầu là đúng <code>1</code> vòng sân! Vậy tại thời điểm vượt hơn <code>1</code> vòng lần đầu tiên, người nhanh đã chạy được <code>1 × 3 = 3</code> vòng sân (tức <code>3 × 400 = 1200</code> m):</p>
          <div class="math-block">Thời gian người nhanh chạy 3 vòng sân = ${frac('3 × 400', '6')} = ${frac('1200', '6')} = 200 (giây)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính theo người chậm chạy <code>2</code> vòng sân cũng cho <code>(2 × 400) ÷ 4 = 800 ÷ 4 =</code> <b>200</b> giây! Phương pháp tỉ số còn cho ta thấy ngay vị trí gặp lại nằm chính xác tại vạch xuất phát A, khớp 100% với Cách 1!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Bẫy nhầm "Cùng chiều" với "Ngược chiều" (ra đáp số sai 40 giây)!</div>Rất nhiều bạn đọc thấy chữ "đường đua tròn <code>400</code> m, vận tốc <code>6</code> m/s và <code>4</code> m/s" là phản xạ cộng ngay <code>6 + 4 = 10</code> m/s rồi lấy <code>400 ÷ 10 = 40</code> giây! Hãy nhớ kỹ: <code>40</code> giây là thời gian hai người gặp nhau nếu họ chạy <b>ngược chiều</b> (tổng quãng đường bằng 1 vòng); còn khi chạy <b>cùng chiều</b> để vượt hơn 1 vòng thì phải là <b>hiệu quãng đường bằng 1 vòng</b> (<code>400 ÷ (6 − 4) = 200</code> giây)!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>200 giây</b>. Vì hai vận động viên xuất phát cùng vạch chạy cùng chiều với hiệu vận tốc <code>6 − 4 = 2</code> m/s, để người nhanh vượt hơn người chậm đúng <code>1</code> vòng đường đua tròn dài <code>400</code> m lần đầu tiên cần thời gian <code>400 ÷ 2 = 200</code> giây.`,
        "answerCalcHtml": `Hiệu vận tốc khi chạy cùng chiều là <code>6 − 4 = 2</code> m/s. Thời gian để hiệu quãng đường bằng <code>1</code> vòng (<code>400</code> m) là <code>400 ÷ 2 =</code> <b>200 giây</b>.`,
        "answerVerifyHtml": `Thử lại sau <code>200</code> giây: người nhanh chạy <code>6 × 200 = 1200</code> m (<code>3</code> vòng), người chậm chạy <code>4 × 200 = 800</code> m (<code>2</code> vòng); hiệu đúng <code>3 − 2 = 1</code> vòng.`
      }
    },
    {
      "id": 121,
      "code": "L6 • CĐ 21",
      "grade": 6,
      "gradeLabel": "Lớp 6",
      "domain": "geo",
      "domainOrder": 3,
      "domainIcon": "③",
      "domainShort": "Hình học 2D/3D",
      "domainLabel": "Trục 3: Hình Học Phẳng, Đường Tròn & Không Gian 3D",
      "curriculumRank": 9.5,
      "stars": 3,
      "traditions": [
        "asia",
        "us",
        "vn"
      ],
      "vizId": "g6_circle_sector_lune",
      "topic": "Hình tròn, Hình quạt & Diện tích cắt ghép cung tròn",
      "shortTitle": "Cắt Ghép Cung Tròn & Trăng Hippocrates",
      "exam": "Tuyển sinh Lớp 6 Hà Nội – Ams & APMOPS",
      "title": "Lớp 6 – CĐ 21 (Hình Tròn & Hình Quạt): Diện Tích Chiếc Lá, Dê Ăn Cỏ & Trăng Hippocrates",
      "vizTitle": "Mô Hình Cắt Ghép Hai Quạt Tròn 90°, Quỹ Tích Dây Buộc & Trăng Khuyết Hippocrates",
      "vizGuideHtml": "Bật lớp phủ <b>Quạt tâm A</b> và <b>Quạt tâm C</b> trên hình vuông cạnh <code>10</code> cm: miền <b>chiếc lá</b> ở giữa chính là phần được tô chồng 2 lần, có diện tích <code>78.5 + 78.5 − 100 = 57</code> cm²!",
      "statementHtml": `
        <p>Cho <b>hình vuông <code>ABCD</code></b> có độ dài cạnh bằng <b><code>10</code> cm</b>. Vẽ hai cung tròn nằm bên trong hình vuông: một cung tròn có <b>tâm <code>A</code> bán kính <code>10</code> cm</b> (nối từ <code>B</code> đến <code>D</code>) và một cung tròn có <b>tâm <code>C</code> bán kính <code>10</code> cm</b> (cũng nối từ <code>B</code> đến <code>D</code>), giao nhau tạo thành miền <b>"chiếc lá"</b> ở chính giữa hình vuông.</p>
        <p><b>Câu hỏi:</b> Lấy <b><code>π = 3.14</code></b>, hãy tính diện tích của miền chiếc lá đó (theo đơn vị <code>cm²</code>).</p>
      `,
      "answerPlaceholder": "Nhập diện tích chiếc lá (cm²)...",
      "acceptedAnswers": [
        "57",
        "57 cm²",
        "57 cm2"
      ],
      "hints": [
        "Vì góc A và góc C của hình vuông đều là góc vuông <code>90°</code> (<code>1/4</code> của <code>360°</code>), nên mỗi cung tròn hợp với hai cạnh hình vuông tạo thành đúng <b>một phần tư hình tròn</b> bán kính <code>R = 10</code> cm!",
        "Hãy tính diện tích hình vuông <code>ABCD</code> (<code>10 × 10</code>) và diện tích của một hình quạt <code>1/4</code> hình tròn (<code>(3.14 × 10 × 10) ÷ 4</code>)!",
        "Khi úp cả hai miếng quạt <code>1/4</code> hình tròn lên hình vuông <code>ABCD</code>, chúng phủ kín cả hình vuông và đè chồng lên nhau đúng ở miền <b>chiếc lá</b>! Vậy <code>S<sub>quạt A</sub> + S<sub>quạt C</sub> − S<sub>vuông</sub></code> bằng gì?"
      ],
      "hintHtml": "<b>Gợi ý Socratic:</b> Vì góc A và góc C của hình vuông đều là góc vuông <code>90°</code> (<code>1/4</code> của <code>360°</code>), nên mỗi cung tròn hợp với hai cạnh hình vuông tạo thành đúng <b>một phần tư hình tròn</b> bán kính <code>R = 10</code> cm!",
      "thinkingHtml": `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hình tròn bán kính <code>R</code> có chu vi <code>C = 2 × π × R</code> và diện tích <code>S = π × R × R = πR<sup>2</sup></code> (với hằng số <code>π ≈ 3.14</code>). Một <i>hình quạt tròn</i> giống như một miếng bánh pizza cắt ra từ tâm hình tròn: nếu góc ở tâm là <code>90°</code> thì vì <code>90° ÷ 360° = 1/4</code>, diện tích miếng quạt bằng đúng <b>một phần tư diện tích hình tròn</b> (<code>πR<sup>2</sup> ÷ 4</code>)!</li>
          <li><b>Câu hỏi mở đường:</b> Miền "chiếc lá" cong cong ở giữa không phải là hình tam giác, không phải hình vuông, cũng chẳng phải hình tròn trọn vẹn — không hề có công thức tính trực tiếp! Làm sao người ta tính được diện tích của một hình cong lạ lẫm như vậy?</li>
          <li><b>Chìa khóa mở bài toán:</b> Tư duy vàng của Hình học Olympiad Châu Á (APMOPS / Chuyên Ams) là <b>Cắt ghép &amp; Bù trừ diện tích</b>: biểu diễn hình cong phức tạp thành tổng và hiệu của các hình cơ bản đã có công thức là <b>hình quạt tròn</b> và <b>hình vuông / tam giác vuông</b>!</li>
        </ul>
      `,
      "solutions": [
        {
          "tab": "Cách 1: Bù trừ chồng lớp ★",
          "title": "Nguyên lý Bù trừ Diện tích (Sơ đồ Venn hình học): Hai quạt 1/4 hình tròn trừ hình vuông",
          "bodyHtml": `
            <p><b>Bước 1 (Tính diện tích hình vuông nền <code>ABCD</code> và nhận diện hai hình quạt góc tư):</b> Quan sát hình vuông <code>ABCD</code> có cạnh <code>a = 10</code> cm và bốn góc vuông <code>90°</code>:</p>
            <ul>
              <li>Diện tích của toàn bộ hình vuông <code>ABCD</code> là: <code>S<sub>ABCD</sub> = 10 × 10 = 100</code> (<code>cm²</code>).</li>
              <li>Cung tròn thứ nhất có tâm tại đỉnh <code>A</code>, bán kính <code>R = AB = AD = 10</code> cm và góc ở tâm <code>∠BAD = 90°</code>. Vì <code>90° ÷ 360° = 1/4</code>, miền giới hạn bởi hai cạnh <code>AB, AD</code> và cung <code>BD</code> là một hình quạt bằng đúng <b><code>1/4</code> hình tròn</b> bán kính <code>10</code> cm.</li>
              <li>Hoàn toàn tương tự, miền giới hạn bởi hai cạnh <code>CB, CD</code> và cung <code>BD</code> tâm <code>C</code> cũng là một hình quạt bằng đúng <b><code>1/4</code> hình tròn</b> bán kính <code>10</code> cm.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hình vuông có diện tích <code>100</code> cm², chứa bên trong hai hình quạt tròn bằng nhau mỗi quạt là <code>1/4</code> hình tròn bán kính <code>10</code> cm.</p>

            <p><b>Bước 2 (Tính diện tích của một hình quạt <code>1/4</code> hình tròn và tổng diện tích hai hình quạt):</b> Áp dụng công thức diện tích hình tròn bán kính <code>R = 10</code> cm với <code>π = 3.14</code>:</p>
            <ul>
              <li>Diện tích cả hình tròn bán kính <code>10</code> cm là: <code>S<sub>tròn</sub> = 3.14 × 10 × 10 = 3.14 × 100 = 314</code> (<code>cm²</code>).</li>
              <li>Diện tích một hình quạt góc vuông (tâm <code>A</code> hoặc tâm <code>C</code>) là: <code>S<sub>quạt</sub> = 314 ÷ 4 = 78.5</code> (<code>cm²</code>).</li>
              <li>Tổng diện tích của cả hai hình quạt tâm <code>A</code> và tâm <code>C</code> cộng lại là: <code>78.5 + 78.5 = 157</code> (<code>cm²</code>) — dễ thấy hai góc tư <code>1/4</code> ghép lại chính là <code>1/2</code> hình tròn: <code>314 ÷ 2 = 157</code> (<code>cm²</code>)!</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Tổng diện tích hai miếng quạt tròn tâm <code>A</code> và tâm <code>C</code> bằng <code>157</code> cm².</p>

            <p><b>Bước 3 (Áp dụng nguyên lý chồng lớp giấy màu để tách diện tích chiếc lá):</b> Hãy tưởng tượng cắt hai miếng giấy màu hình quạt (một miếng quạt tâm <code>A</code>, một miếng quạt tâm <code>C</code>) rồi đặt áp khít vào trong khung hình vuông <code>ABCD</code>:</p>
            <ul>
              <li>Hai miếng giấy quạt này che phủ kín mít không chừa một khe hở nào trên toàn bộ mặt hình vuông <code>ABCD</code> (phần hợp bằng đúng diện tích hình vuông <code>100</code> cm²).</li>
              <li>Riêng miền <b>chiếc lá</b> nằm ở chính giữa bị cả hai miếng giấy đè chồng lên nhau nên được tính <b><code>2</code> lần</b> trong tổng <code>157</code> cm², còn hai góc nhọn ở <code>A</code> và <code>C</code> chỉ có <code>1</code> lớp giấy.</li>
              <li>Lấy tổng diện tích hai miếng quạt trừ đi một lớp nền hình vuông <code>ABCD</code>, phần dư còn lại chính là lớp giấy thứ hai của miền chiếc lá:</li>
            </ul>
            <div class="math-block">S<sub>chiếc lá</sub> = S<sub>quạt A</sub> + S<sub>quạt C</sub> − S<sub>ABCD</sub> = 78.5 + 78.5 − 100 = 157 − 100 = 57 (cm²)</div>
            <p>✅ <b>Chốt Bước 3:</b> Diện tích miền chiếc lá ở giữa hình vuông bằng <code>57</code> cm².</p>

            <p><b>Bước 4 (Thử lại tổng 3 miền rời nhau của hình vuông vào đề gốc &amp; Kết luận):</b> Hình vuông <code>ABCD</code> được chia thành <code>3</code> mảnh rời nhau: chiếc lá ở giữa (<code>57</code> cm²), góc trắng phía đỉnh <code>C</code> nằm ngoài quạt tâm <code>A</code> (<code>100 − 78.5 = 21.5</code> cm²), và góc trắng đối xứng phía đỉnh <code>A</code> nằm ngoài quạt tâm <code>C</code> (<code>21.5</code> cm²). Cộng diện tích 3 mảnh rời nhau: <code>57 + 21.5 + 21.5 = 57 + 43 = 100</code> cm² khớp khít diện tích hình vuông! Vậy diện tích chiếc lá là <b>57</b> cm².</p>
          `
        },
        {
          "tab": "Cách 2: Chia đôi theo BD",
          "title": "Kẻ đường chéo BD chia chiếc lá thành hai nửa đối xứng (hai hình viên phân bằng nhau)",
          "bodyHtml": `
            <p><b>Bước 1 (Kẻ đường chéo <code>BD</code> tách chiếc lá thành hai nửa bằng hệt nhau):</b> Nối hai đầu nhọn <code>B</code> và <code>D</code> của chiếc lá bằng đoạn thẳng đường chéo <code>BD</code>. Theo tính chất đối xứng gương của hình vuông qua đường chéo <code>BD</code>, miền chiếc lá được chia thành <b><code>2</code> nửa chiếc lá bằng nhau</b> (trong hình học gọi là hai <i>hình viên phân</i>).</p>
            <p><b>Bước 2 (Tính diện tích một nửa chiếc lá nằm trong hình quạt tâm <code>A</code>):</b> Xét riêng hình quạt <code>ABD</code> tâm <code>A</code> bán kính <code>10</code> cm (góc vuông <code>90°</code>):</p>
            <ul>
              <li>Diện tích toàn bộ hình quạt <code>ABD</code> tâm <code>A</code> là: <code>(3.14 × 10 × 10) ÷ 4 = 314 ÷ 4 = 78.5</code> (<code>cm²</code>).</li>
              <li>Diện tích tam giác vuông cân <code>ABD</code> (vuông tại <code>A</code> có hai cạnh góc vuông <code>AB = AD = 10</code> cm) là: <code>(10 × 10) ÷ 2 = 50</code> (<code>cm²</code>).</li>
              <li>Lấy hình quạt <code>ABD</code> cắt bỏ tam giác vuông <code>ABD</code>, phần cong còn lại chính là <b>một nửa chiếc lá</b>: <code>78.5 − 50 = 28.5</code> (<code>cm²</code>).</li>
            </ul>
            <div class="math-block">S<sub>chiếc lá</sub> = 2 × S<sub>nửa lá</sub> = 2 × (78.5 − 50) = 2 × 28.5 = 57 (cm²)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách chia đôi theo đường chéo <code>BD</code> là chìa khóa vạn năng giải được cả bài toán "bông hoa 4 cánh" trong hình vuông (gồm <code>4</code> chiếc lá nhỏ hay <code>8</code> nửa chiếc lá)! Với bài toán 1 chiếc lá lớn cạnh <code>10</code> cm, đáp số khớp 100% là <b>57</b> cm².</p>
          `
        },
        {
          "tab": "Cách 3: Trừ 2 góc ngoài",
          "title": "Tính diện tích hai mảnh góc nhọn nằm ngoài chiếc lá rồi lấy hình vuông trừ đi",
          "bodyHtml": `
            <p><b>Bước 1 (Tính diện tích một mảnh góc lõm nằm bên ngoài chiếc lá):</b> Nhìn vào bên trong hình vuông <code>ABCD</code> (diện tích <code>10 × 10 = 100</code> cm²), ngoài miền chiếc lá ở giữa thì chỉ còn đúng <b>hai mảnh góc lõm bằng nhau</b>: một mảnh ôm quanh đỉnh <code>C</code> và một mảnh ôm quanh đỉnh <code>A</code>.</p>
            <p><b>Bước 2 (Tìm diện tích mảnh góc quanh đỉnh <code>C</code> và trừ cả hai mảnh khỏi hình vuông):</b></p>
            <ul>
              <li>Mảnh góc quanh đỉnh <code>C</code> chính là phần còn lại của hình vuông <code>ABCD</code> sau khi khoét bỏ hình quạt <code>1/4</code> hình tròn tâm <code>A</code> (diện tích <code>314 ÷ 4 = 78.5</code> cm²):
                <br/><code>S<sub>góc C</sub> = 100 − 78.5 = 21.5</code> (<code>cm²</code>).</li>
              <li>Do tính đối xứng, mảnh góc quanh đỉnh <code>A</code> (phần hình vuông ngoài quạt tâm <code>C</code>) cũng có diện tích <code>S<sub>góc A</sub> = 21.5</code> (<code>cm²</code>), và hai mảnh góc này hoàn toàn rời nhau!</li>
            </ul>
            <div class="math-block">S<sub>chiếc lá</sub> = S<sub>ABCD</sub> − 2 × 21.5 = 100 − 43 = 57 (cm²)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ đây ta rút ra tỉ lệ vàng cực đẹp cho mọi hình vuông cạnh <code>a</code> (khi lấy <code>π = 3.14</code>): diện tích chiếc lá luôn bằng <code>(π/2 − 1) × a<sup>2</sup> = 0.57 × a<sup>2</sup></code> (chiếm đúng <code>57%</code> diện tích hình vuông!). Thay <code>a = 10</code> cm được <code>0.57 × 100 =</code> <b>57</b> cm².</p>
          `
        }
      ],
      "trapHtml": `<div class="trap-title">⚠ Bẫy kinh điển: Quên nhân đôi nửa chiếc lá (28.5 cm²) hoặc trừ thiếu 1 góc trắng (78.5 cm²)!</div>Hai lỗi mất điểm nhiều nhất ở bài toán Chiếc lá tuyển sinh Lớp 6 Hà Nội – Amsterdam:<br/><b>Lỗi 1:</b> Chia đường chéo tính ra đúng diện tích một nửa chiếc lá <code>78.5 − 50 = 28.5</code> cm² rồi mừng quá ghi luôn <code>28.5</code> mà quên nhân <code>2</code> cho nửa đối xứng bên kia!<br/><b>Lỗi 2:</b> Tính được 1 góc trắng <code>100 − 78.5 = 21.5</code> cm² rồi chỉ trừ 1 lần <code>100 − 21.5 = 78.5</code> cm² (đó mới chỉ là diện tích của hình quạt chứ chưa gọt bỏ góc trắng thứ hai ở đỉnh đối diện!).`,
      "mindsetHtml": `
        <p>• <b>Nguyên lý Bảo toàn &amp; Bù trừ Diện tích (Geometric Inclusion–Exclusion):</b> Công thức <span class="m-inline">S(A ∩ B) = S(A) + S(B) − S(A ∪ B)</span> biến mọi miền giao cong phức tạp (chiếc lá, cánh hoa 4 cánh, mắt trăng) thành phép cộng trừ sơ cấp của quạt tròn và đa giác!</p>
        <p>• <b>Liên hệ Đồ họa Máy tính (Constructive Solid Geometry – CSG):</b> Trong các phần mềm thiết kế 3D CAD, game engine và cắt laser CNC, mọi chi tiết cơ khí uốn lượn phức tạp đều được máy tính dựng bằng chính 3 phép toán tập hợp này: Hợp (<code>Union</code>), Giao (<code>Intersection</code>) và Hiệu (<code>Difference</code>) của các khối hình học cơ sở!</p>
      `,
      "finalAnswerHtml": `Đáp số chính thức: <b>57 cm²</b>. Hình vuông <code>ABCD</code> cạnh <code>10</code> cm có diện tích <code>100</code> cm², còn hai cung tròn tâm <code>A</code> và tâm <code>C</code> tạo thành hai hình quạt góc vuông mỗi quạt rộng <code>(3.14 × 10<sup>2</sup>) ÷ 4 = 78.5</code> cm²; phần chồng lấn tạo nên chiếc lá có diện tích <code>78.5 + 78.5 − 100 = 57</code> cm².`,
      "answerCalcHtml": `Diện tích một quạt <code>1/4</code> hình tròn là <code>(3.14 × 100) ÷ 4 = 78.5</code> cm². Diện tích chiếc lá là <code>2 × 78.5 − 10 × 10 = 157 − 100 =</code> <b>57 cm²</b>.`,
      "answerVerifyHtml": `Kiểm chứng qua hai nửa chiếc lá chia bởi đường chéo <code>BD</code>: mỗi nửa bằng <code>78.5 − (10 × 10 ÷ 2) = 28.5</code> cm²; nhân đôi được <code>2 × 28.5 = 57</code> cm², khớp 100%.`,
      "exam2": {
        "title": "Đề 2 (AMC 8 & MATHCOUNTS): Diện Tích Cỏ Chú Dê Ăn Quanh Góc Ngoài Nhà Kho Kín",
        "exam": "AMC 8 & MATHCOUNTS",
        "twistSummary": "Sợi dây thừng dài 8 m bị gập khúc khi quấn quanh góc tường ngắn AD = 6 m của nhà kho kín, sinh thêm một quạt tròn phụ tâm D bán kính 8 − 6 = 2 m!",
        "statementHtml": `
          <p>Một chú dê được buộc ở <b>góc ngoài đỉnh <code>A</code></b> của một nhà kho hình chữ nhật xây kín <code>ABCD</code> (có chiều dài <b><code>AB = 8</code> m</b> và chiều rộng <b><code>AD = 6</code> m</b>) bằng một sợi dây thừng dài <b><code>8</code> m</b>. Chú dê chỉ có thể đi lại gặm cỏ ở bãi cỏ trống trải bên ngoài và không thể đi xuyên vào bên trong nhà kho.</p>
          <p><b>Câu hỏi:</b> Biết diện tích vùng cỏ tối đa mà chú dê có thể ăn tới được viết dưới dạng <b><code>k × π</code></b> (<code>m²</code>). Hãy tìm số nguyên <b><code>k</code></b>.</p>
        `,
        "answerPlaceholder": "Nhập hệ số nguyên k (ví dụ 49)...",
        "acceptedAnswers": [
          "49"
        ],
        "hints": [
          "Góc bên trong nhà kho tại đỉnh <code>A</code> chiếm mất <code>90°</code>, vậy vùng không gian mở tự do bên ngoài đỉnh <code>A</code> rộng bao nhiêu độ (chiếm mấy phần tư hình tròn bán kính <code>8</code> m)?",
          "Đừng dừng lại ở quạt lớn <code>3/4</code> hình tròn! Hãy kéo căng sợi dây <code>8</code> m áp sát dọc theo hai bức tường <code>AB</code> (<code>8</code> m) và <code>AD</code> (<code>6</code> m) xem đầu dây có vòng gập qua góc tường nào được không!",
          "Dọc tường <code>AB = 8</code> m dây vừa hết sạch (<code>8 − 8 = 0</code>), nhưng dọc tường ngắn <code>AD = 6</code> m thì khi tới góc <code>D</code> dây vẫn còn thừa <code>8 − 6 = 2</code> m để quét thêm <code>1/4</code> hình tròn tâm <code>D</code> bán kính <code>2</code> m!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Góc bên trong nhà kho tại đỉnh <code>A</code> chiếm mất <code>90°</code>, vậy vùng không gian mở tự do bên ngoài đỉnh <code>A</code> rộng bao nhiêu độ (chiếm mấy phần tư hình tròn bán kính <code>8</code> m)?",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi một sợi dây dài <code>L</code> buộc cố định ở cọc <code>A</code> được kéo căng trên bãi cỏ trống không vật cản, nó quét thành một hình tròn bán kính <code>L</code>. Nhưng khi gặp một góc tường chắn ngang ở khoảng cách <code>d &lt; L</code>, đoạn dây dài <code>d</code> đầu tiên bị chặn nằm ép dọc theo mặt tường, khiến <b>đỉnh góc tường trở thành chiếc cọc xoay mới</b> cho phần dây thừa còn lại dài <code>L − d</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao hơn một nửa thí sinh AMC 8 điền <code>k = 48</code> (tức <code>(3/4) × 8<sup>2</sup> = 48</code>) và bị gạch sai? Vì các bạn quên mất sợi dây mềm biết <b>uốn vòng qua góc tường ngắn <code>D</code></b>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Chia vùng cỏ thành hai hình quạt tròn hoàn toàn không chồng lấn: quạt chính <code>3/4</code> hình tròn tâm <code>A</code> bán kính <code>8</code> m, cộng thêm quạt phụ <code>1/4</code> hình tròn tâm <code>D</code> bán kính <code>8 − 6 = 2</code> m!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Tính diện tích quạt cỏ chính khi sợi dây căng thẳng trực tiếp từ đỉnh <code>A</code>):</b> Xét không gian xung quanh đỉnh góc vuông <code>A</code> của nhà kho hình chữ nhật kín <code>ABCD</code>:</p>
          <ul>
            <li>Toàn bộ vòng tròn quanh điểm <code>A</code> có tổng góc <code>360°</code>, nhưng bên trong nhà kho đã chiếm mất góc vuông <code>∠BAD = 90°</code> mà dê không vào được.</li>
            <li>Phần không gian mở bên ngoài hai bức tường <code>AB</code> và <code>AD</code> (giới hạn bởi tia đối của tia <code>AB</code>, góc bẹt phía ngoài và tia đối của tia <code>AD</code> — hay nói gọn là toàn bộ góc ngoài <code>360° − 90° = 270°</code> khi dây chưa chạm tường) chiếm tỉ lệ <code>270° ÷ 360° = 3/4</code> hình tròn bán kính <code>R<sub>1</sub> = 8</code> m.</li>
            <li>Diện tích vùng quạt lớn này là: <code>S<sub>1</sub> = (3/4) × π × 8<sup>2</sup> = (3/4) × 64π = 3 × 16π = 48π</code> (<code>m²</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khi sợi dây chưa bị gập qua các góc tường <code>B</code> hay <code>D</code>, chú dê ăn được miền quạt lớn rộng <code>48π</code> m².</p>

          <p><b>Bước 2 (Kiểm tra khả năng sợi dây quấn gập qua hai góc tường <code>B</code> và <code>D</code>):</b> Bây giờ ta cho chú dê đi men sát theo hai bức tường xuất phát từ cột buộc <code>A</code>:</p>
          <ul>
            <li><b>Hướng đi dọc theo bức tường dài <code>AB = 8</code> m:</b> Vì chiều dài sợi dây thừng bằng đúng <code>8</code> m bằng chiều dài bức tường <code>AB = 8</code> m, nên khi chú dê vừa đi tới chạm góc tường <code>B</code> thì sợi dây đã căng hết sạch (phần dây thừa bằng <code>8 − 8 = 0</code> m). Do đó dê <b>không thể</b> ngoặt sang phía sau góc <code>B</code> được nữa.</li>
            <li><b>Hướng đi dọc theo bức tường ngắn <code>AD = 6</code> m:</b> Vì bức tường <code>AD</code> chỉ dài <code>6</code> m (ngắn hơn sợi dây <code>8</code> m!), nên khi đoạn đầu <code>6</code> m của sợi dây ép sát dọc theo tường <code>AD</code> từ <code>A</code> tới góc <code>D</code>, chú dê vẫn còn <b>thừa ra một đoạn dây dài <code>R<sub>2</sub> = 8 − 6 = 2</code> m</b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Góc tường <code>D</code> đóng vai trò tâm quay mới với bán kính dây thừa <code>R<sub>2</sub> = 2</code> m (còn tại góc <code>B</code> không có vùng cỏ phụ).</p>

          <p><b>Bước 3 (Tính diện tích quạt cỏ phụ quanh góc <code>D</code> và tìm số nguyên <code>k</code>):</b> Từ đỉnh góc vuông <code>D</code>, đoạn dây thừa <code>R<sub>2</sub> = 2</code> m có thể xoay từ vị trí thẳng hàng với tia <code>AD</code> kéo dài cho tới khi áp sát vào bức tường <code>DC</code>:</p>
          <ul>
            <li>Góc quét mới tại tâm <code>D</code> từ tia kéo dài của <code>AD</code> gập vuông góc vào cạnh <code>DC</code> đúng bằng <code>90°</code> (tức <code>1/4</code> hình tròn tâm <code>D</code>).</li>
            <li>Kiểm tra xem đầu dây <code>2</code> m có quấn tiếp qua được góc <code>C</code> hay không: vì cạnh <code>DC = AB = 8</code> m lớn hơn hẳn <code>2</code> m, nên dây dừng lại trên tường <code>DC</code> cách <code>D</code> chỉ <code>2</code> m (chưa tới gần góc <code>C</code>), đồng thời miền quạt phụ này nằm phía bên kia tia kéo dài của <code>AD</code> nên <b>hoàn toàn rời nhau</b> với miền quạt lớn <code>S<sub>1</sub></code>!</li>
            <li>Diện tích quạt phụ tâm <code>D</code> bán kính <code>2</code> m là: <code>S<sub>2</sub> = (1/4) × π × 2<sup>2</sup> = (1/4) × 4π = 1π = π</code> (<code>m²</code>).</li>
          </ul>
          <div class="math-block">S<sub>tổng</sub> = S<sub>1</sub> + S<sub>2</sub> = 48π + 1π = 49π (m²) &nbsp;⇒&nbsp; k = 49</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng diện tích cỏ tối đa chú dê ăn tới là <code>49π</code> m², suy ra <code>k = 49</code>.</p>

          <p><b>Bước 4 (Thử lại tính không giao nhau của các miền vào đề gốc &amp; Kết luận):</b> Ranh giới ngăn cách giữa quạt lớn <code>S<sub>1</sub></code> (tâm <code>A</code>, bán kính <code>8</code> m) và quạt nhỏ <code>S<sub>2</sub></code> (tâm <code>D</code>, bán kính <code>2</code> m) là đoạn thẳng dài <code>2</code> m nằm trên tia <code>AD</code> kéo dài vượt quá <code>D</code>: trên tia đó, điểm xa nhất tính từ <code>A</code> cách <code>A</code> đúng <code>8</code> m cũng chính là điểm cách <code>D</code> đúng <code>8 − 6 = 2</code> m, nên hai cung tròn nối tiếp nhau trơn tru không trùng và không hở một xăng-ti-mét vuông nào! Cộng hai miền rời nhau <code>48π + π = 49π</code> khớp tuyệt đối, vậy số nguyên <code>k</code> bằng <b>49</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Gắn hệ trục tọa độ vuông góc gốc <code>A(0, 0)</code> chia mặt phẳng thành <code>4</code> góc phần tư):</b> Đặt đỉnh buộc dây tại gốc <code>A(0, 0)</code> sao cho nhà kho hình chữ nhật kín <code>ABCD</code> nằm gọn trong góc phần tư thứ nhất (<code>0 ≤ x ≤ 8</code> và <code>0 ≤ y ≤ 6</code>). Bãi cỏ bên ngoài nhà kho được phân hoạch rõ ràng theo các góc phần tư:</p>
          <ul>
            <li><b>Ba góc phần tư II (<code>x ≤ 0, y ≥ 0</code>), III (<code>x ≤ 0, y ≤ 0</code>) và IV (<code>x ≥ 0, y ≤ 0</code>):</b> không hề có tường chắn nên dây dài <code>8</code> m vươn thẳng từ <code>A(0, 0)</code>, mỗi góc phần tư là một quạt <code>1/4</code> hình tròn bán kính <code>8</code> m có diện tích <code>(1/4) × 64π = 16π</code> (<code>m²</code>).</li>
          </ul>
          <p><b>Bước 2 (Xét phần bãi cỏ còn sót lại bên trong góc phần tư thứ nhất <code>x &gt; 0, y &gt; 0</code> ngoài nhà kho):</b></p>
          <ul>
            <li>Phía bên phải tường <code>BC</code> (<code>x &gt; 8</code>): mọi điểm đều cách <code>A(0, 0)</code> lớn hơn <code>8</code> m nên dây <code>8</code> m không vươn tới được (diện tích bằng <code>0</code>).</li>
            <li>Phía trên tường <code>DC</code> (<code>x &gt; 0, y &gt; 6</code>): đường đi ngắn nhất của sợi dây từ <code>A(0, 0)</code> không xuyên qua kho bắt buộc phải đi vòng qua đỉnh <code>D(0, 6)</code> mất <code>6</code> m, nên tập hợp các điểm <code>(x, y)</code> với <code>x ≥ 0, y ≥ 6</code> cách <code>D(0, 6)</code> không quá <code>8 − 6 = 2</code> m tạo thành đúng <code>1/4</code> hình tròn bán kính <code>2</code> m!</li>
          </ul>
          <div class="math-block">S<sub>tổng</sub> = 3 × 16π + ${frac('1', '4')} × π × 2<sup>2</sup> = 48π + π = 49π &nbsp;⇒&nbsp; k = 49</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp chia 4 góc phần tư giúp kiểm chứng chắc chắn không thể có hiện tượng hai quạt phụ chồng lấn lên nhau ở phía sau nhà kho (chỉ khi dây rất dài làm hai đầu dây từ hai ngả B và D gặp nhau sau lưng góc C mới có chồng lấn!). Đáp số chuẩn xác là <b>49</b>.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Cái bẫy "k = 48" bỏ quên khúc dây gập qua góc tường D!</div>Trong các đề AMC 8 và MATHCOUNTS về "Chú dê buộc dây ngoài nhà kho", con số <code>48</code> luôn đứng ở phương án A để bẫy những thí sinh tưởng sợi dây thừng cứng như thanh sắt! Hãy luôn kiểm tra hiệu số <b><code>(Chiều dài dây L) − (Cạnh tường)</code></b> ở CẢ HAI cạnh xuất phát từ cọc buộc; nếu dây dài hơn cả tổng hai cạnh thì dây còn gập tiếp lần thứ hai qua góc đối diện <code>C</code> nữa!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>49</b> (diện tích <code>49π</code> m²). Quanh góc mở <code>270°</code> ngoài đỉnh <code>A</code>, dây dài <code>8</code> m quét được <code>(3/4) × π × 8<sup>2</sup> = 48π</code> m²; dọc tường ngắn <code>AD = 6</code> m, đoạn dây thừa <code>8 − 6 = 2</code> m gập quanh góc <code>D</code> quét thêm <code>(1/4) × π × 2<sup>2</sup> = π</code> m², cộng lại được <code>49π</code> m².`,
        "answerCalcHtml": `Quạt chính <code>270°</code> tâm <code>A</code> rộng <code>(3/4) × 64π = 48π</code>; quạt phụ <code>90°</code> tâm <code>D</code> bán kính <code>8 − 6 = 2</code> rộng <code>(1/4) × 4π = π</code>. Cộng lại <code>48π + π = 49π ⇒ k =</code> <b>49</b>.`,
        "answerVerifyHtml": `Kiểm chứng hai cạnh: dọc <code>AB = 8</code> m dây thừa <code>8 − 8 = 0</code> m (không có quạt phụ tại <code>B</code>); dọc <code>AD = 6</code> m dây thừa <code>2 &lt; DC = 8</code> m (không chồng lấn), tổng hệ số đúng bằng <code>49</code>.`
      },
      "exam3": {
        "title": "Đề 3 (IKMC Kangaroo & AMC 8): Hai Hình Trăng Khuyết Hippocrates Trên Tam Giác Vuông 6–8–10",
        "exam": "IKMC Kangaroo & AMC 8 (Trăng khuyết Hippocrates)",
        "twistSummary": "Định lý cổ đại tuyệt đẹp của Hippocrates: các hạng tử chứa số vô tỉ π tự triệt tiêu hoàn toàn nhờ đẳng thức 3² + 4² = 5², làm tổng diện tích hai hình trăng cong bằng đúng diện tích tam giác vuông!",
        "statementHtml": `
          <p>Cho <b>tam giác <code>ABC</code> vuông tại <code>A</code></b> có độ dài hai cạnh góc vuông là <b><code>AB = 6</code> cm</b>, <b><code>AC = 8</code> cm</b> và cạnh huyền <b><code>BC = 10</code> cm</b>. Dựng về phía ngoài tam giác hai nửa đường tròn có đường kính lần lượt là <code>AB</code> và <code>AC</code>. Sau đó vẽ tiếp nửa đường tròn lớn đường kính <code>BC</code> đi qua đỉnh <code>A</code>, cắt tạo thành <b>hai miền hình trăng khuyết</b> ở phía ngoài.</p>
          <p><b>Câu hỏi:</b> Tính <b>tổng diện tích của hai hình trăng khuyết</b> đó (theo đơn vị <code>cm²</code>).</p>
        `,
        "answerPlaceholder": "Nhập tổng diện tích hai trăng khuyết (cm²)...",
        "acceptedAnswers": [
          "24",
          "24 cm²",
          "24 cm2"
        ],
        "hints": [
          "Đừng bối rối vì đề bài không cho <code>π ≈ 3.14</code>! Hãy cứ giữ nguyên ký hiệu <code>π</code> khi viết diện tích của 3 nửa hình tròn — một phép màu triệt tiêu sắp xảy ra!",
          "Tính diện tích cả tổ hợp hình lớn theo CÁCH GHÉP: (Tam giác vuông <code>ABC</code>) + (Nửa hình tròn bán kính <code>3</code>) + (Nửa hình tròn bán kính <code>4</code>)!",
          "Bây giờ lấy toàn bộ tổ hợp hình lớn đó KHOÉT BỎ đi nửa hình tròn lớn đường kính <code>BC = 10</code> (bán kính <code>5</code>, đi qua <code>A</code>): phần còn sót lại trên bàn chính là HAI HÌNH TRĂNG KHUYẾT!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Đừng bối rối vì đề bài không cho <code>π ≈ 3.14</code>! Hãy cứ giữ nguyên ký hiệu <code>π</code> khi viết diện tích của 3 nửa hình tròn — một phép màu triệt tiêu sắp xảy ra!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một <i>nửa hình tròn</i> có đường kính <code>d</code> thì có bán kính <code>r = d ÷ 2</code> và diện tích bằng một nửa diện tích hình tròn, tức <code>(1/2) × π × r<sup>2</sup></code>. Còn diện tích <i>tam giác vuông</i> bằng nửa tích hai cạnh góc vuông: <code>(AB × AC) ÷ 2</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Hai hình trăng khuyết hoàn toàn được bao bọc bởi các đường cung tròn cong vút, tại sao đề bài lại không hề cho giá trị xấp xỉ <code>π = 3.14</code> mà vẫn ra một đáp số nguyên tròn trĩnh?</li>
            <li><b>Chìa khóa mở bài toán:</b> Đây là kiệt tác 2500 năm tuổi của nhà toán học Hy Lạp <b>Hippocrates xứ Chios</b>: tính diện tích <b>toàn bộ hình vẽ tổng hợp</b> rồi trừ đi <b>nửa đường tròn lớn đường kính <code>BC</code></b>, nhờ <code>3<sup>2</sup> + 4<sup>2</sup> = 9 + 16 = 25 = 5<sup>2</sup></code> mà toàn bộ các số hạng chứa <code>π</code> tự triệt tiêu bằng <code>0</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Tính diện tích tam giác vuông <code>ABC</code> và diện tích ba nửa hình tròn theo <code>π</code>):</b> Từ độ dài ba cạnh của tam giác vuông <code>ABC</code> (vuông tại <code>A</code>), ta xác định bán kính của từng nửa đường tròn bằng một nửa đường kính tương ứng:</p>
          <ul>
            <li><b>Tam giác vuông <code>ABC</code>:</b> vuông tại <code>A</code> với hai cạnh góc vuông <code>AB = 6</code> cm và <code>AC = 8</code> cm, có diện tích:
              <br/><code>S<sub>ABC</sub> = (6 × 8) ÷ 2 = 48 ÷ 2 = 24</code> (<code>cm²</code>).</li>
            <li><b>Nửa hình tròn nhỏ thứ nhất (đường kính <code>AB = 6</code> cm):</b> có bán kính <code>r<sub>1</sub> = 6 ÷ 2 = 3</code> cm, diện tích là:
              <br/><code>S<sub>1</sub> = (1/2) × π × 3<sup>2</sup> = (9/2)π = 4.5π</code> (<code>cm²</code>).</li>
            <li><b>Nửa hình tròn nhỏ thứ hai (đường kính <code>AC = 8</code> cm):</b> có bán kính <code>r<sub>2</sub> = 8 ÷ 2 = 4</code> cm, diện tích là:
              <br/><code>S<sub>2</sub> = (1/2) × π × 4<sup>2</sup> = (16/2)π = 8π</code> (<code>cm²</code>).</li>
            <li><b>Nửa hình tròn lớn (đường kính <code>BC = 10</code> cm đi qua <code>A</code>):</b> có bán kính <code>R = 10 ÷ 2 = 5</code> cm, diện tích là:
              <br/><code>S<sub>3</sub> = (1/2) × π × 5<sup>2</sup> = (25/2)π = 12.5π</code> (<code>cm²</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ta có <code>S<sub>ABC</sub> = 24</code> cm², hai nửa tròn nhỏ là <code>4.5π</code> và <code>8π</code> cm², nửa tròn lớn là <code>12.5π</code> cm².</p>

          <p><b>Bước 2 (Biểu diễn diện tích của Toàn Bộ Tổ Hợp Hình Vẽ theo hai cách ghép rời nhau):</b> Hãy nhìn vào toàn bộ bóng dáng phủ kín của cả hình vẽ trên mặt giấy:</p>
          <ul>
            <li><b>Cách ghép thứ nhất (từ cốt tam giác dựng ra):</b> Toàn bộ hình vẽ được tạo thành bằng cách lấy tam giác vuông <code>ABC</code> ghép thêm hai nửa hình tròn nhỏ dựng ra ngoài trên hai cạnh <code>AB</code> và <code>AC</code> (ba mảnh này chỉ chạm nhau ở cạnh <code>AB, AC</code> chứ không chồng lấn):
              <br/><code>S<sub>toàn hình</sub> = S<sub>ABC</sub> + S<sub>1</sub> + S<sub>2</sub> = 24 + 4.5π + 8π = 24 + 12.5π</code> (<code>cm²</code>).</li>
            <li><b>Cách ghép thứ hai (theo đường cung lớn đi qua <code>A</code>):</b> Nửa hình tròn lớn đường kính <code>BC</code> đi qua đỉnh góc vuông <code>A</code> nên nó trùm kín trọn vẹn tam giác vuông <code>ABC</code> cùng hai mảnh viên phân trắng nằm lấn vào hai nửa tròn nhỏ; phần còn dư ra ngoài vòng cung lớn đó chính là <b>hai hình trăng khuyết tô đậm</b>! Do đó:
              <br/><code>S<sub>toàn hình</sub> = S<sub>hai trăng khuyết</sub> + S<sub>3</sub> = S<sub>hai trăng khuyết</sub> + 12.5π</code> (<code>cm²</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Toàn bộ hình vẽ vừa bằng <code>24 + 12.5π</code>, vừa bằng <code>S<sub>hai trăng khuyết</sub> + 12.5π</code>.</p>

          <p><b>Bước 3 (Khử sạch hằng số <code>π</code> để tìm tổng diện tích hai hình trăng khuyết):</b> Lấy diện tích toàn bộ hình vẽ trừ bỏ đi diện tích nửa hình tròn lớn đường kính <code>BC</code>:</p>
          <div class="math-block">S<sub>hai trăng khuyết</sub> = (S<sub>ABC</sub> + S<sub>1</sub> + S<sub>2</sub>) − S<sub>3</sub> = 24 + (4.5π + 8π) − 12.5π = 24 + 12.5π − 12.5π = 24 (cm²)</div>
          <p>Hạng tử <code>12.5π</code> bị triệt tiêu chính xác tuyệt đối về <code>0</code> mà không cần dùng bất kỳ phép làm tròn số thập phân nào của <code>π</code>!</p>
          <p>✅ <b>Chốt Bước 3:</b> Tổng diện tích hai hình trăng khuyết Hippocrates bằng đúng diện tích tam giác vuông <code>ABC</code>, tức bằng <code>24</code> cm².</p>

          <p><b>Bước 4 (Thử lại vào đề gốc qua diện tích hai mảnh viên phân trắng &amp; Kết luận):</b> Gọi tổng diện tích hai mảnh viên phân trắng (nằm ngoài tam giác <code>ABC</code> nhưng nằm trong nửa hình tròn lớn <code>BC</code>) là <code>W</code>. Ta có <code>W = S<sub>3</sub> − S<sub>ABC</sub> = 12.5π − 24</code> (khoảng <code>15.25</code> cm²). Hai hình trăng khuyết chính là hai nửa hình tròn nhỏ khoét bỏ phần trắng <code>W</code>: <code>(4.5π + 8π) − (12.5π − 24) = 12.5π − 12.5π + 24 = 24</code> cm² khớp 100%! Vậy tổng diện tích hai hình trăng khuyết là <b>24</b> cm².</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Tách trực tiếp theo 2 mảnh viên phân trắng <code>V<sub>1</sub></code> và <code>V<sub>2</sub></code>):</b> Ký hiệu <code>V<sub>1</sub></code> là diện tích mảnh viên phân trắng giới hạn bởi dây cung <code>AB</code> và cung nhỏ <code>AB</code> của nửa đường tròn lớn; <code>V<sub>2</sub></code> là diện tích mảnh viên phân trắng giới hạn bởi dây cung <code>AC</code> và cung nhỏ <code>AC</code> của nửa đường tròn lớn.</p>
          <p><b>Bước 2 (Thiết lập hai đẳng thức cộng – trừ và khử tổng <code>V<sub>1</sub> + V<sub>2</sub></code>):</b></p>
          <ul>
            <li>Nhìn vào hai nửa đường tròn nhỏ: Trăng khuyết nhỏ bằng <code>S<sub>1</sub> − V<sub>1</sub></code>, trăng khuyết lớn bằng <code>S<sub>2</sub> − V<sub>2</sub></code>, nên tổng hai trăng khuyết bằng <code>(S<sub>1</sub> + S<sub>2</sub>) − (V<sub>1</sub> + V<sub>2</sub>)</code>.</li>
            <li>Nhìn vào nửa đường tròn lớn đường kính <code>BC</code>: nó được ghép khít từ tam giác vuông <code>ABC</code> và hai viên phân trắng <code>V<sub>1</sub>, V<sub>2</sub></code>, nên <code>V<sub>1</sub> + V<sub>2</sub> = S<sub>3</sub> − S<sub>ABC</sub></code>.</li>
          </ul>
          <div class="math-block">S<sub>hai trăng</sub> = (S<sub>1</sub> + S<sub>2</sub>) − (S<sub>3</sub> − S<sub>ABC</sub>) = (${frac('9π', '2')} + ${frac('16π', '2')} − ${frac('25π', '2')}) + ${frac('6 × 8', '2')} = 0 + 24 = 24 (cm²)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ định lý tổng bình phương <code>3<sup>2</sup> + 4<sup>2</sup> = 5<sup>2</sup></code>, với <b>mọi tam giác vuông bất kỳ</b> có hai cạnh góc vuông <code>a, b</code>, tổng diện tích hai hình trăng khuyết Hippocrates luôn bằng đúng <code>(a × b) ÷ 2</code>! Với <code>a = 6, b = 8</code>, kết quả chắc chắn là <b>24</b> cm².</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Bẫy tự ý lấy π ≈ 3.14 tính lẻ từng bước hoặc quên chia 2 bán kính!</div><b>Bẫy 1 (Quên chia đôi đường kính thành bán kính):</b> Lấy luôn đường kính <code>6, 8, 10</code> thay vào <code>πR<sup>2</sup></code> (dù phần <code>π</code> vẫn triệt tiêu vì <code>6<sup>2</sup> + 8<sup>2</sup> = 10<sup>2</sup></code>, nhưng nếu bài khác không triệt tiêu hết là sai gấp 4 lần!).<br/><b>Bẫy 2 (Quên chia 2 diện tích tam giác):</b> Nhớ mang máng "diện tích trăng khuyết bằng tam giác" nhưng lại tính diện tích tam giác vuông thành <code>6 × 8 = 48</code> cm² thay vì <code>(6 × 8) ÷ 2 = 24</code> cm²!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>24 cm²</b>. Toàn bộ hình vẽ gồm tam giác vuông <code>ABC</code> (diện tích <code>(6 × 8) ÷ 2 = 24</code> cm²) ghép với hai nửa tròn nhỏ bán kính <code>3</code> cm và <code>4</code> cm (tổng <code>4.5π + 8π = 12.5π</code> cm²); trừ đi nửa tròn lớn bán kính <code>5</code> cm (<code>12.5π</code> cm²) còn đúng <code>24</code> cm².`,
        "answerCalcHtml": `Tổng hai nửa tròn nhỏ là <code>0.5π(3<sup>2</sup> + 4<sup>2</sup>) = 12.5π</code>, bằng đúng nửa tròn lớn <code>0.5π × 5<sup>2</sup> = 12.5π</code>. Hiệu số bù trừ còn đúng <code>S<sub>ABC</sub> = (6 × 8) ÷ 2 =</code> <b>24 cm²</b>.`,
        "answerVerifyHtml": `Kiểm chứng qua hai viên phân trắng <code>W = 12.5π − 24</code>: tổng hai trăng khuyết bằng <code>(4.5π + 8π) − W = 12.5π − (12.5π − 24) = 24</code> cm², khớp 100%.`
      },
      "exam4": {
        "title": "Đề 4 (AMC 8 / SAT Classic): Nghịch Lý Đồng Xu Nhỏ (r = 1) Lăn Quanh Đồng Xu Lớn (R = 3)",
        "exam": "AMC 8 / SAT Classic Coin Rotation",
        "twistSummary": "Nghịch lý quay đồng xu nổi tiếng nhất lịch sử kỳ thi SAT Mỹ: tâm đồng xu lăn vạch ra đường tròn bán kính R + r = 4 cm, tạo ra (R/r) + 1 = 4 vòng tự quay chứ không phải 3 vòng!",
        "statementHtml": `
          <p>Đặt một <b>đồng xu lớn bán kính <code>R = 3</code> cm</b> nằm cố định trên mặt bàn phẳng. Cho một <b>đồng xu nhỏ bán kính <code>r = 1</code> cm</b> tiếp xúc với mép ngoài của đồng xu lớn và <b>lăn không trượt một vòng khép kín</b> quanh chu vi đồng xu lớn cho tới khi quay trở về đúng điểm xuất phát ban đầu.</p>
          <p><b>Câu hỏi:</b> Trong suốt hành trình đó, đồng xu nhỏ đã <b>tự quay quanh tâm của chính nó bao nhiêu vòng</b>?</p>
        `,
        "answerPlaceholder": "Nhập số vòng tự quay của đồng xu nhỏ...",
        "acceptedAnswers": [
          "4",
          "4 vòng",
          "4 vong"
        ],
        "hints": [
          "CẢNH BÁO BẪY LỊCH SỬ: Nếu bạn lấy chu vi đồng xu lớn chia cho chu vi đồng xu nhỏ (<code>6π ÷ 2π = 3</code> vòng) thì bạn vừa sập đúng cái bẫy từng khiến hội đồng ra đề SAT Mỹ năm 1982 phải hủy câu hỏi!",
          "Hãy thử thí nghiệm ngay với 2 đồng xu BẰNG NHAU (<code>R = 1, r = 1</code>): khi lăn đồng xu ngoài đi hết 1 vòng quanh đồng xu cố định ở giữa, hình in trên mặt đồng xu ngoài quay mấy vòng? Là <code>2</code> vòng chứ không phải <code>1</code> vòng!",
          "Chìa khóa chính xác tuyệt đối: Hãy theo dõi QUÃNG ĐƯỜNG ĐI CỦA TÂM đồng xu nhỏ! Tâm đồng xu nhỏ luôn cách tâm đồng xu lớn một khoảng <code>R + r = 3 + 1 = 4</code> cm, vậy tâm của nó đi được đường tròn chu vi bao nhiêu?"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> CẢNH BÁO BẪY LỊCH SỬ: Nếu bạn lấy chu vi đồng xu lớn chia cho chu vi đồng xu nhỏ (<code>6π ÷ 2π = 3</code> vòng) thì bạn vừa sập đúng cái bẫy từng khiến hội đồng ra đề SAT Mỹ năm 1982 phải hủy câu hỏi!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi một bánh xe bán kính <code>r</code> (có chu vi vành ngoài là <code>2πr</code>) <i>lăn không trượt</i>, số vòng mà bánh xe tự xoay quanh trục tâm của nó (quan sát từ mặt bàn cố định) luôn được quyết định bởi <b>quãng đường thực tế mà TÂM bánh xe đã di chuyển</b> chia cho chu vi <code>2πr</code> của bánh xe!</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao khi lăn trên thước kẻ thẳng dài <code>6π</code> cm thì đồng xu nhỏ (chu vi <code>2π</code> cm) quay đúng <code>6π ÷ 2π = 3</code> vòng, nhưng khi uốn cong chiếc thước <code>6π</code> cm đó thành vòng tròn khép kín bán kính <code>3</code> cm và lăn ở mép ngoài thì đồng xu nhỏ lại quay tới <code>4</code> vòng?</li>
            <li><b>Chìa khóa mở bài toán:</b> Khi lăn ở mép ngoài đồng xu lớn bán kính <code>R = 3</code> cm, tâm của đồng xu nhỏ bán kính <code>r = 1</code> cm không đi trên đường tròn bán kính <code>3</code> cm mà vạch ra một đường tròn đồng tâm lớn hơn có bán kính <code>R + r = 3 + 1 = 4</code> cm!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Xác định quỹ đạo di chuyển thực sự của tâm đồng xu nhỏ):</b> Gọi <code>O</code> là tâm của đồng xu lớn đứng yên cố định (bán kính <code>R = 3</code> cm) và <code>O'</code> là tâm của đồng xu nhỏ đang lăn ở mép ngoài (bán kính <code>r = 1</code> cm):</p>
          <ul>
            <li>Tại mọi thời điểm trong suốt quá trình lăn, hai đường tròn luôn tiếp xúc ngoài với nhau, nên đoạn nối tâm <code>OO'</code> luôn đi qua tiếp điểm và có độ dài không đổi bằng tổng hai bán kính:
              <br/><code>OO' = R + r = 3 + 1 = 4</code> (cm).</li>
            <li>Vì điểm <code>O</code> cố định còn đồng xu nhỏ đi trọn một vòng khép kín quanh đồng xu lớn để về lại đúng điểm xuất phát, nên tâm <code>O'</code> đã vạch ra đúng <b>một đường tròn khép kín tâm <code>O</code> có bán kính <code>R<sub>tâm</sub> = 4</code> cm</b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Quỹ đạo của tâm <code>O'</code> là đường tròn bán kính <code>R + r = 4</code> cm (chứ không phải <code>3</code> cm).</p>

          <p><b>Bước 2 (Tính quãng đường tâm đồng xu nhỏ đã đi và chu vi của chính đồng xu nhỏ):</b> Ta áp dụng công thức chu vi đường tròn <code>C = 2 × π × bán kính</code>:</p>
          <ul>
            <li>Tổng quãng đường mà tâm <code>O'</code> của đồng xu nhỏ đã dịch chuyển trong không gian là chu vi đường tròn bán kính <code>4</code> cm:
              <br/><code>L<sub>tâm</sub> = 2 × π × (R + r) = 2 × π × 4 = 8π</code> (cm).</li>
            <li>Chu vi vành ngoài của chính đồng xu nhỏ (bán kính <code>r = 1</code> cm) là:
              <br/><code>c<sub>nhỏ</sub> = 2 × π × r = 2 × π × 1 = 2π</code> (cm).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tâm đồng xu nhỏ di chuyển quãng đường <code>8π</code> cm, trong khi chu vi đồng xu nhỏ là <code>2π</code> cm.</p>

          <p><b>Bước 3 (Áp dụng định lý động học lăn không trượt để tìm tổng số vòng tự quay):</b> Khi một hình tròn bán kính <code>r</code> lăn không trượt trên bất kỳ đường cong trơn nào, tốc độ dài của tâm <code>v<sub>tâm</sub></code> luôn liên hệ với vận tốc góc tự quay <code>ω</code> trong mặt phẳng cố định bởi <code>v<sub>tâm</sub> = ω × r</code>; do đó tổng góc tự quay quanh tâm luôn bằng quãng đường tâm đi được chia cho bán kính <code>r</code> (hay số vòng quay bằng quãng đường tâm đi được chia cho chu vi <code>2πr</code>):</p>
          <div class="math-block">Số vòng tự quay = ${frac('L<sub>tâm</sub>', 'c<sub>nhỏ</sub>')} = ${frac('2π × (R + r)', '2π × r')} = ${frac('8π', '2π')} = ${frac('R', 'r')} + 1 = 3 + 1 = 4 (vòng)</div>
          <p>✅ <b>Chốt Bước 3:</b> Đồng xu nhỏ đã tự quay quanh tâm của chính nó đúng <code>4</code> vòng trọn vẹn.</p>

          <p><b>Bước 4 (Thử lại trực quan bằng cách tách 3 vòng lăn + 1 vòng uốn đường ray vào đề gốc &amp; Kết luận):</b> Hãy vẽ một mũi tên hướng thẳng lên Bắc trên mặt đồng xu nhỏ ở đỉnh cao nhất (vị trí 12 giờ của đồng xu lớn). Vì chu vi đồng xu lớn là <code>6π</code> gấp <code>3</code> lần chu vi <code>2π</code> của đồng xu nhỏ, cứ đi hết <code>1/3</code> vòng quanh đồng xu lớn (góc <code>120°</code> tại tâm <code>O</code>) là điểm tiếp xúc trên vành đồng xu nhỏ lại quay về chạm vào đồng xu lớn. Nhưng tại vị trí <code>120°</code> đó, bản thân pháp tuyến của đồng xu lớn cũng đã nghiêng đi thêm <code>120°</code> cùng chiều quay! Vậy chỉ mới đi <code>1/3</code> chặng đường mà mũi tên trên đồng xu nhỏ đã xoay được <code>360° + 120° = 480°</code> (tức <code>4/3</code> vòng)! Nhân <code>3</code> chặng <code>120°</code> để về lại vị trí 12 giờ, đồng xu nhỏ xoay đúng <code>3 × (4/3) = 4</code> vòng! Vậy đáp số chính xác là <b>4</b> vòng.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Phân tách chuyển động thành "Lăn trên đường thẳng" + "Xoay hệ quy chiếu đường cong"):</b> Nếu ta cắt mép ngoài của đồng xu lớn (chu vi <code>C = 2πR = 6π</code> cm) rồi duỗi thẳng ra thành một thanh ray nằm ngang dài <code>6π</code> cm, thì khi đồng xu nhỏ (chu vi <code>c = 2πr = 2π</code> cm) lăn hết thanh ray thẳng đó, nó quay đúng <code>6π ÷ 2π = R ÷ r = 3</code> vòng so với mặt thanh ray.</p>
          <p><b>Bước 2 (Cộng thêm đúng <code>+1</code> vòng do bản thân thanh ray uốn cong khép kín <code>360°</code> ra phía ngoài):</b> Để thấy rõ vòng quay cộng thêm này, hãy tưởng tượng ta <b>nhỏ keo khóa cứng</b> không cho đồng xu nhỏ lăn một chút nào trên mép đồng xu lớn, rồi bê cả điểm dính đó trượt đi một vòng quanh đồng xu lớn: lúc ở đỉnh Bắc đầu đồng xu hướng lên Bắc, sang bên phải hướng sang Đông, xuống đáy hướng xuống Nam, sang trái hướng sang Tây, về đỉnh lại hướng lên Bắc — chỉ riêng việc đi vòng quanh bên ngoài một đường cong khép kín đã tự cộng thêm đúng <b><code>+1</code> vòng xoay cùng chiều</b>!</p>
          <div class="math-block">N<sub>lăn ngoài</sub> = ${frac('Chu vi lớn', 'Chu vi nhỏ')} + 1 = ${frac('R', 'r')} + 1 = ${frac('3', '1')} + 1 = 4 (vòng)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mở rộng cực hay cho Olympic: nếu đồng xu nhỏ lăn ở <b>mép bên trong</b> một vòng tròn rỗng bán kính <code>R = 3</code> cm thì chiều uốn đường cong ngược với chiều lăn (tâm đi trên đường tròn bán kính <code>R − r = 2</code> cm), khi đó số vòng tự quay là <code>(R/r) − 1 = 3 − 1 = 2</code> vòng! Ở bài này lăn <b>mép ngoài</b> nên đáp số bất biến là <b>4</b> vòng.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Câu chuyện lịch sử có thật: Cái bẫy "3 vòng" làm rúng động kỳ thi SAT Mỹ 1982!</div>Ngày 1/5/1982, trong đề thi đại học SAT toàn nước Mỹ có câu hỏi y hệt bài toán này (<code>R = 3r</code>) với 5 đáp án trắc nghiệm <code>A) 3/2, B) 3, C) 6, D) 9, E) 9π</code> — người ra đề SAT đã lấy <code>3 ÷ 1 = 3</code> mà quên hẳn vòng quay cộng thêm <code>+1</code>! Ba thí sinh xuất sắc đã viết thư chứng minh đáp án đúng phải là <b>4 vòng</b>, buộc Hội đồng Khảo thí Mỹ (College Board) phải công khai xin lỗi trên báo <i>New York Times</i> và hủy điểm câu hỏi đó trên toàn quốc!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>4 vòng</b>. Khi đồng xu nhỏ bán kính <code>r = 1</code> cm lăn không trượt khép kín quanh mép ngoài đồng xu lớn cố định bán kính <code>R = 3</code> cm, tâm đồng xu nhỏ vạch ra đường tròn bán kính <code>R + r = 4</code> cm dài <code>8π</code> cm; chia cho chu vi <code>2π</code> cm của nó được <code>8π ÷ 2π = 4</code> vòng.`,
        "answerCalcHtml": `Quãng đường tâm đồng xu nhỏ đi được là <code>2π(R + r) = 2π(3 + 1) = 8π</code> cm. Chia cho chu vi đồng xu nhỏ <code>2π × 1 = 2π</code> cm được <code>8π ÷ 2π =</code> <b>4 vòng</b>.`,
        "answerVerifyHtml": `Kiểm chứng theo công thức tách góc: <code>R/r = 3/1 = 3</code> vòng lăn tương đối trên bề mặt cộng thêm <code>+1</code> vòng xoay của pháp tuyến mép ngoài đường tròn kín, tổng cộng <code>3 + 1 = 4</code> vòng.`
      }
    },
    {
      "id": 122,
      "code": "L6 • CĐ 22",
      "grade": 6,
      "gradeLabel": "Lớp 6",
      "domain": "cs",
      "domainOrder": 6,
      "domainIcon": "⑥",
      "domainShort": "KHMT & Thuật toán",
      "domainLabel": "Trục 6: Khoa Học Máy Tính & Tư Duy Thuật Toán",
      "curriculumRank": 16.5,
      "stars": 2,
      "traditions": [
        "cs_intl",
        "ru_eu",
        "vn"
      ],
      "vizId": "g6_bsearch_robot",
      "topic": "Tìm kiếm chia đôi (Binary Search) & Truy vết Robot lưới",
      "shortTitle": "Chia Đôi Tìm Kiếm & Robot Chu Kỳ",
      "exam": "Bebras Quốc Tế & Tin học Trẻ Bảng A",
      "title": "Lớp 6 – CĐ 22 (Tư Duy Thuật Toán): Tìm Kiếm Nhị Phân Chia Đôi & Truy Vết Chu Kỳ Robot",
      "vizTitle": "Cây Quyết Định Chia Đôi Tìm Kiếm (Binary Search) & Mô Phỏng Chu Kỳ Hướng Robot Lưới",
      "vizGuideHtml": "Thử đặt câu hỏi ở <b>chính giữa miền</b> (<code>500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1</code>): dù số bí mật trốn ở đâu trong <code>1000</code> số, tối đa <b>10 câu hỏi</b> là bắt gọn!",
      "statementHtml": `
        <p>Trong trò chơi giải mã, máy tính chọn sẵn một <b>số tự nhiên bí mật nằm trong đoạn từ <code>1</code> đến <code>1000</code></b>. Ở mỗi lượt, bạn được đặt một câu hỏi dạng <code>"Số bí mật &gt; M?"</code> và máy tính chỉ trả lời trung thực là <b>Đúng</b> hoặc <b>Sai</b>.</p>
        <p><b>Câu hỏi:</b> Nếu bạn sử dụng chiến thuật đặt câu hỏi tối ưu nhất, thì trong <b>trường hợp xấu nhất</b> cần <b>ít nhất bao nhiêu câu hỏi</b> để chắc chắn xác định đúng số bí mật?</p>
      `,
      "answerPlaceholder": "Nhập số câu hỏi ít nhất...",
      "acceptedAnswers": [
        "10",
        "10 câu",
        "10 cau"
      ],
      "hints": [
        "Nếu hỏi mò lần lượt \"Số bí mật &gt; 1?\", \"Số bí mật &gt; 2?\"... thì trường hợp xấu nhất phải tốn tới <code>999</code> câu hỏi! Muốn loại bỏ được nhiều số sai nhất dù máy trả lời Đúng hay Sai, bạn nên chọn mốc <code>M</code> ở vị trí nào của đoạn <code>1..1000</code>?",
        "Hãy chọn <code>M = 500</code> để CHIA ĐÔI <code>1000</code> số thành hai nửa <code>500</code> và <code>500</code>! Cứ mỗi câu hỏi lại cắt đôi tập số còn lại cho tới khi chỉ còn đúng <code>1</code> số duy nhất!",
        "Mặt khác, mỗi câu hỏi chỉ có <code>2</code> câu trả lời (Đúng/Sai), nên <code>k</code> câu hỏi chỉ tạo ra tối đa <code>2<sup>k</sup></code> dãy câu trả lời khác nhau. Lũy thừa <code>2<sup>k</sup></code> nhỏ nhất lớn hơn hoặc bằng <code>1000</code> là số mũ <code>k</code> nào?"
      ],
      "hintHtml": "<b>Gợi ý Socratic:</b> Nếu hỏi mò lần lượt \"Số bí mật &gt; 1?\", \"Số bí mật &gt; 2?\"... thì trường hợp xấu nhất phải tốn tới <code>999</code> câu hỏi! Muốn loại bỏ được nhiều số sai nhất dù máy trả lời Đúng hay Sai, bạn nên chọn mốc <code>M</code> ở vị trí nào của đoạn <code>1..1000</code>?",
      "thinkingHtml": `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong Tin học, <i>trường hợp xấu nhất (Worst-Case)</i> nghĩa là ta phải giả định số bí mật luôn nằm ở nhánh đông ứng viên hơn sau mỗi câu trả lời, sao cho dù số bí mật là bất kỳ số nào từ <code>1</code> đến <code>1000</code> thì cam kết số câu hỏi của ta vẫn <b>luôn chắc chắn tìm ra đúng nó</b>! Còn <i>Tìm kiếm chia đôi (Binary Search)</i> là thuật toán luôn đặt mốc hỏi ngay <b>chính giữa</b> đoạn đang xét để một nhát cắt loại bỏ ngay một nửa số ứng viên!</li>
          <li><b>Câu hỏi mở đường:</b> Làm sao vừa chỉ ra được một cách hỏi tốn đúng <code>10</code> câu, lại vừa <b>chứng minh chặt chẽ không một thiên tài nào trên thế giới có thể đảm bảo đoán trúng trong <code>9</code> câu</b>?</li>
          <li><b>Chìa khóa mở bài toán:</b> Kết hợp hai vế "Đủ" và "Cần": (1) Chia đôi liên tiếp từ <code>1000</code> về <code>1</code> mất <code>10</code> bước; (2) Với <code>k</code> câu hỏi Đúng/Sai chỉ có tối đa <code>2<sup>k</sup></code> nhánh kết quả, nên bắt buộc <code>2<sup>k</sup> ≥ 1000</code> (mà <code>2<sup>9</sup> = 512 &lt; 1000 ≤ 1024 = 2<sup>10</sup></code>)!</li>
        </ul>
      `,
      "solutions": [
        {
          "tab": "Cách 1: Chặn lũy thừa 2ᵏ ★",
          "title": "Chứng minh hai chiều bằng Cây quyết định nhị phân 2ᵏ ≥ 1000 & Chiến thuật chia đôi chính giữa",
          "bodyHtml": `
            <p><b>Bước 1 (Chứng minh chặn dưới — Tại sao <code>9</code> câu hỏi không bao giờ đủ trong trường hợp xấu nhất):</b> Xét một chiến thuật đặt <code>k</code> câu hỏi Đúng/Sai bất kỳ:</p>
            <ul>
              <li>Câu hỏi thứ nhất chỉ có <code>2</code> khả năng trả lời (<code>Đúng</code> hoặc <code>Sai</code>); ứng với mỗi nhánh đó, câu hỏi thứ hai lại tách tối đa thành <code>2</code> nhánh con...</li>
              <li>Theo quy tắc nhân, sau <code>k</code> câu hỏi liên tiếp, toàn bộ sơ đồ cây quyết định có tối đa <code>2 × 2 × ··· × 2 = 2<sup>k</sup></code> nhánh lá kết thúc khác nhau.</li>
              <li>Để chắc chắn phân biệt được từng con số trong tất cả <code>1000</code> số tự nhiên từ <code>1</code> đến <code>1000</code>, mỗi con số phải dẫn tới một nhánh lá riêng biệt (nếu hai số cùng rơi vào một nhánh lá thì khi gặp nhánh đó ta không biết số bí mật là số nào trong hai số!). Do đó bắt buộc số nhánh lá phải không nhỏ hơn <code>1000</code>: <code>2<sup>k</sup> ≥ 1000</code>.</li>
              <li>Kiểm tra các lũy thừa của <code>2</code>: <code>2<sup>8</sup> = 256</code>; <code>2<sup>9</sup> = 512 &lt; 1000</code> (với <code>9</code> câu hỏi chỉ có tối đa <code>512</code> nhánh lá cho <code>1000</code> số, theo Nguyên lý Dirichlet chắc chắn có ít nhất 2 số bị nhốt chung một nhánh ⇒ <code>9</code> câu không đủ!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Mọi thuật toán đúng trong trường hợp xấu nhất đều bắt buộc cần ít nhất <code>k ≥ 10</code> câu hỏi (vì <code>2<sup>10</sup> = 1024 ≥ 1000</code>).</p>

            <p><b>Bước 2 (Xây dựng tường minh chiến thuật Chia Đôi Tìm Kiếm chỉ tốn tối đa <code>10</code> câu hỏi):</b> Để đạt được đúng con số tối thiểu <code>10</code> câu hỏi, ở mỗi bước khi tập ứng viên còn lại là đoạn gồm <code>N</code> số liên tiếp <code>[L..R]</code>, ta luôn chọn mốc hỏi <code>M</code> chia đoạn thành hai nửa cân bằng nhất (nếu <code>N</code> lẻ thì một nửa có <code>(N − 1) ÷ 2</code> số và nửa lớn hơn có <code>(N + 1) ÷ 2</code> số). Trong trường hợp xấu nhất, câu trả lời luôn đẩy ta vào nửa lớn hơn:</p>
            <ul>
              <li><b>Ban đầu (<code>0</code> câu):</b> đoạn <code>[1..1000]</code> có <code>1000</code> số.</li>
              <li><b>Sau câu 1</b> (hỏi <code>&gt; 500?</code>): tách thành <code>500</code> và <code>500</code> ⇒ còn tối đa <code>500</code> số.</li>
              <li><b>Sau câu 2:</b> tách <code>500</code> thành <code>250</code> và <code>250</code> ⇒ còn tối đa <code>250</code> số.</li>
              <li><b>Sau câu 3:</b> tách <code>250</code> thành <code>125</code> và <code>125</code> ⇒ còn tối đa <code>125</code> số.</li>
              <li><b>Sau câu 4:</b> tách số lẻ <code>125</code> thành <code>62</code> và <code>63</code> ⇒ xấu nhất còn tối đa <code>63</code> số.</li>
              <li><b>Sau câu 5:</b> tách <code>63</code> thành <code>31</code> và <code>32</code> ⇒ xấu nhất còn tối đa <code>32</code> số.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Chỉ sau <code>5</code> câu hỏi đầu tiên, miền nghi vấn từ <code>1000</code> số đã thu hẹp xuống chỉ còn tối đa <code>32 = 2<sup>5</sup></code> số!</p>

            <p><b>Bước 3 (Truy vết <code>5</code> câu hỏi cuối cùng từ <code>32</code> số về đúng <code>1</code> số duy nhất):</b> Vì <code>32 = 2<sup>5</sup></code> là lũy thừa hoàn hảo của <code>2</code>, năm nhát cắt đôi tiếp theo đều chia chẵn tuyệt đối:</p>
            <ul>
              <li><b>Sau câu 6:</b> <code>32 ÷ 2 = 16</code> số; &nbsp; <b>Sau câu 7:</b> <code>16 ÷ 2 = 8</code> số; &nbsp; <b>Sau câu 8:</b> <code>8 ÷ 2 = 4</code> số; &nbsp; <b>Sau câu 9:</b> <code>4 ÷ 2 = 2</code> số; &nbsp; <b>Sau câu 10:</b> <code>2 ÷ 2 = 1</code> số duy nhất!</li>
            </ul>
            <div class="math-block">2<sup>9</sup> = 512 &lt; 1000 ≤ 1024 = 2<sup>10</sup> &nbsp;⇒&nbsp; k<sub>min</sub> = ⌈log<sub>2</sub>(1000)⌉ = 10 (câu hỏi)</div>
            <p>Khi tập ứng viên chỉ còn đúng <code>1</code> con số thì không còn bất kỳ sự nghi ngờ nào nữa — đó chính là số bí mật!</p>
            <p>✅ <b>Chốt Bước 3:</b> Chiến thuật chia đôi đảm bảo 100% tìm ra số bí mật sau không quá <code>10</code> câu hỏi.</p>

            <p><b>Bước 4 (Thử lại bằng một ví dụ cụ thể trên đề gốc &amp; Kết luận):</b> Giả sử số bí mật là <code>625</code>: Câu 1 (<code>&gt; 500?</code> Đúng → <code>[501..1000]</code>); Câu 2 (<code>&gt; 750?</code> Sai → <code>[501..750]</code>); Câu 3 (<code>&gt; 625?</code> Sai → <code>[501..625]</code>); Câu 4 (<code>&gt; 563?</code> Đúng → <code>[564..625]</code> gồm 62 số); Câu 5..10 cắt tiếp từ 62 → 31 → 16 → 8 → 4 → 2 → 1 chốt hạ đúng số <code>625</code> ở câu thứ 10! Kết hợp Bước 1 (không thể ≤ 9) và Bước 3 (10 câu luôn đủ), đáp số chính xác là <b>10</b> câu hỏi.</p>
          `
        },
        {
          "tab": "Cách 2: Nhân đôi ngược từ 1",
          "title": "Tư duy lùi từ đích (Backward Induction): Với k câu hỏi phân biệt được tối đa bao nhiêu số?",
          "bodyHtml": `
            <p><b>Bước 1 (Xét bài toán ngược cực dễ từ số câu hỏi nhỏ <code>k = 0, 1, 2, ...</code>):</b> Thay vì chia <code>1000</code> cho <code>2</code> nhiều lần dễ nhầm lẫn khi gặp số lẻ <code>125</code> hay <code>63</code>, ta đặt câu hỏi ngược lại: <i>"Nếu được phép hỏi tối đa <code>k</code> câu Đúng/Sai dạng <code>&gt; M?</code>, ta có thể tìm ra chắc chắn số bí mật trong một dãy dài tối đa bao nhiêu số?"</i></p>
            <ul>
              <li>Với <code>0</code> câu hỏi: chỉ biết chắc khi dãy có <code>1 = 2<sup>0</sup></code> số.</li>
              <li>Với <code>1</code> câu hỏi (<code>&gt; 1?</code>): tách được tối đa dãy <code>2 = 2<sup>1</sup></code> số (Đúng là <code>2</code>, Sai là <code>1</code>).</li>
              <li>Với <code>2</code> câu hỏi: câu đầu đặt ở giữa tách dãy <code>4 = 2<sup>2</sup></code> số thành hai nửa <code>2</code> số, mỗi nửa giải quyết bằng <code>1</code> câu còn lại!</li>
            </ul>
            <p><b>Bước 2 (Nhân đôi liên tiếp tìm cột mốc vượt qua <code>1000</code>):</b> Cứ thêm <code>1</code> câu hỏi thì độ dài dãy tối đa giải quyết được tăng gấp đôi hoàn toàn chính xác không có số lẻ:</p>
            <div class="math-block">1 → 2 → 4 → 8 → 16 → 32 → 64 → 128 → 256 → 512 (9 câu) → 1024 (10 câu)</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>9</code> câu chỉ bao phủ được tối đa dãy <code>512</code> số (thiếu mất <code>488</code> số so với <code>1000</code>!), trong khi <code>10</code> câu bao phủ trọn dãy <code>1024</code> số (chứa dư dả đoạn <code>1..1000</code>!), nên số câu hỏi ít nhất trong trường hợp xấu nhất chắc chắn bằng <b>10</b>.</p>
          `
        },
        {
          "tab": "Cách 3: Mã hóa 10 bit nhị phân",
          "title": "Dịch đoạn 1..1000 về 0..999 và hỏi trực tiếp từng chữ số nhị phân trong 10 bit",
          "bodyHtml": `
            <p><b>Bước 1 (Biểu diễn mọi số bí mật thành một mã nhị phân cố định <code>10</code> bit):</b> Trừ đi <code>1</code> ở mỗi số, việc tìm số bí mật <code>X ∈ {1, 2, ..., 1000}</code> tương đương 1–1 với việc tìm số <code>Y = X − 1 ∈ {0, 1, ..., 999}</code>. Vì <code>999 &lt; 1024 = 2<sup>10</sup></code>, mọi số <code>Y</code> đều viết được duy nhất dưới dạng dãy <code>10</code> chữ số nhị phân <code>b<sub>9</sub>b<sub>8</sub>b<sub>7</sub>b<sub>6</sub>b<sub>5</sub>b<sub>4</sub>b<sub>3</sub>b<sub>2</sub>b<sub>1</sub>b<sub>0</sub></code> ứng với các trọng số <code>512, 256, 128, 64, 32, 16, 8, 4, 2, 1</code>.</p>
            <p><b>Bước 2 (Mỗi câu hỏi <code>&gt; M?</code> mở khóa chính xác <code>1</code> bit từ trái sang phải):</b></p>
            <ul>
              <li>Câu 1 hỏi <code>"Y ≥ 512?"</code> (tức <code>"X &gt; 512?"</code>): Đúng thì chốt <code>b<sub>9</sub> = 1</code>, Sai thì chốt <code>b<sub>9</sub> = 0</code>!</li>
              <li>Câu 2 hỏi tiếp ngưỡng cộng thêm <code>256</code> vào phần đầu đã biết để mở khóa bit <code>b<sub>8</sub></code>; cứ thế mỗi câu hỏi tìm ra chính xác <code>1</code> bit từ <code>b<sub>9</sub></code> xuống tận <code>b<sub>0</sub></code>!</li>
            </ul>
            <div class="math-block">10 bit nhị phân (b<sub>9</sub>..b<sub>0</sub>) ⇔ Đúng 10 câu hỏi mở khóa hoàn toàn số bí mật X!</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách hỏi theo trọng số <code>512, 256, ...</code> thậm chí còn biến những nhánh cuối (khi <code>X &gt; 512</code> chỉ còn <code>488 &lt; 512</code> số) cần <code>9</code> hoặc <code>10</code> câu, và trong trường hợp xấu nhất không bao giờ vượt quá <b>10</b> câu hỏi, khớp 100% với Cách 1 và Cách 2!</p>
          `
        }
      ],
      "trapHtml": `<div class="trap-title">⚠ Bẫy kinh điển: Làm tròn xuống khi chia số lẻ (125 → 62) hoặc nhầm 2¹⁰ = 1000!</div><b>Bẫy 1:</b> Khi chia đôi <code>125</code> số, nhiều bạn viết <code>125 ÷ 2 ≈ 62</code> thay vì lấy nửa lớn hơn là <code>63</code>! Hãy nhớ: trong <b>trường hợp xấu nhất</b>, đối thủ luôn dồn số bí mật vào nửa đông hơn (phép chia lấy trần <code>⌈N/2⌉</code>)!<br/><b>Bẫy 2:</b> Nếu đề thi đổi nhẹ từ <code>1000</code> số lên thành <b><code>1025</code> số</b>, đừng nhắm mắt điền <code>10</code> nhé: vì <code>2<sup>10</sup> = 1024 &lt; 1025</code>, chỉ dư đúng 1 con số thôi cũng bắt buộc phải tăng lên <b><code>11</code> câu hỏi</b>!`,
      "mindsetHtml": `
        <p>• <b>Sức mạnh thần tốc của Độ phức tạp Logarit <code>O(log₂ N)</code>:</b> Với <code>1000</code> số chỉ cần <code>10</code> câu hỏi; với <code>1</code> triệu số chỉ cần <code>20</code> câu hỏi; và với danh bạ <b>8 tỷ người trên toàn Trái Đất</b> đã sắp xếp theo tên, thuật toán Tìm kiếm nhị phân (Binary Search) chỉ cần tối đa <b>33 phép so sánh</b> (<code>2³³ ≈ 8.59 × 10⁹</code>) là tìm ra bất kỳ ai!</p>
        <p>• <b>Liên hệ Kỹ thuật Phần mềm (<code>git bisect</code>):</b> Khi một dự án phần mềm gồm <code>1000</code> phiên bản cập nhật bị phát sinh lỗi (bug), các kỹ sư Google dùng lệnh <code>git bisect</code> (chính là Binary Search!) chỉ cần kiểm tra đúng <code>10</code> phiên bản là bắt tận tay dòng code gây lỗi!</p>
      `,
      "finalAnswerHtml": `Đáp số chính thức: <b>10 câu</b> (<code>10</code> câu hỏi). Mỗi câu hỏi Đúng/Sai chỉ chia nhánh tối đa làm <code>2</code>, nên để phân biệt chắc chắn <code>1000</code> số trong trường hợp xấu nhất cần số câu hỏi <code>k</code> thỏa mãn <code>2<sup>k</sup> ≥ 1000</code>; vì <code>2<sup>9</sup> = 512 &lt; 1000 ≤ 1024 = 2<sup>10</sup></code>, chiến thuật chia đôi cần ít nhất <code>10</code> câu.`,
      "answerCalcHtml": `Điều kiện đủ nhánh lá phân biệt <code>1000</code> số là <code>2<sup>k</sup> ≥ 1000</code>. Vì <code>2<sup>9</sup> = 512 &lt; 1000</code> và <code>2<sup>10</sup> = 1024 ≥ 1000</code> nên <code>k<sub>min</sub> =</code> <b>10 câu</b>.`,
      "answerVerifyHtml": `Truy vết kích thước tập ứng viên lớn nhất còn lại khi chia đôi: <code>1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1</code> gồm đúng <code>10</code> bước cắt đôi.`,
      "exam2": {
        "title": "Đề 2 (Bebras & ACSL Junior): Truy Vết Từng Bước Mảng Tìm Kiếm Nhị Phân Chỉ Số 0..10",
        "exam": "Bebras & ACSL Junior",
        "twistSummary": "Truy vết chính xác con trỏ L, R và mid = ⌊(L + R) / 2⌋ trên mảng cụ thể 11 phần tử (chỉ số 0..10) — kiểm tra kỷ luật thực thi thuật toán không lệch 1 chỉ số!",
        "statementHtml": `
          <p>Cho mảng gồm <b>11 số nguyên đã sắp xếp tăng dần</b>: <code>A = [3, 7, 12, 18, 25, 31, 40, 46, 52, 60, 75]</code> được đánh chỉ số từ <code>0</code> đến <code>10</code> (tức <code>A[0] = 3</code>, ..., <code>A[10] = 75</code>).</p>
          <p>Thuật toán <b>Tìm kiếm nhị phân</b> tìm giá trị <b><code>46</code></b> khởi tạo <code>L = 0, R = 10</code> và lặp các bước: tính chỉ số giữa <code>mid = ⌊(L + R) / 2⌋</code> (lấy phần nguyên dưới) rồi kiểm tra <code>A[mid]</code>; nếu <code>A[mid] == 46</code> thì dừng ngay, nếu <code>A[mid] &lt; 46</code> thì gán <code>L = mid + 1</code>, còn nếu <code>A[mid] &gt; 46</code> thì gán <code>R = mid − 1</code>.</p>
          <p><b>Câu hỏi:</b> Thuật toán phải <b>kiểm tra giá trị <code>A[mid]</code> tất cả bao nhiêu lần</b> mới gặp được số <code>46</code>?</p>
        `,
        "answerPlaceholder": "Nhập số lần kiểm tra A[mid]...",
        "acceptedAnswers": [
          "4",
          "4 lần",
          "4 lan"
        ],
        "hints": [
          "Bước đầu tiên quan trọng nhất: Hãy viết dãy chỉ số <code>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code> ngay dưới từng phần tử của mảng <code>A</code> để không bao giờ đếm nhầm chỉ số bắt đầu từ <code>1</code>!",
          "Lần 1 với <code>L = 0, R = 10</code>: <code>mid = ⌊10/2⌋ = 5</code>, kiểm tra <code>A[5] = 31 &lt; 46</code> nên cập nhật <code>L = 5 + 1 = 6, R = 10</code>. Hãy tính tiếp Lần 2 với <code>L = 6, R = 10</code>!",
          "Chú ý ở Lần 3 khi <code>L = 6, R = 7</code>: <code>mid = ⌊(6 + 7)/2⌋ = ⌊6.5⌋ = 6</code> (phần nguyên dưới là <code>6</code> chứ không phải <code>7</code>!), kiểm tra <code>A[6] = 40 &lt; 46</code> rồi mới sang Lần 4!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Bước đầu tiên quan trọng nhất: Hãy viết dãy chỉ số <code>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code> ngay dưới từng phần tử của mảng <code>A</code> để không bao giờ đếm nhầm chỉ số bắt đầu từ <code>1</code>!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong hầu hết các ngôn ngữ lập trình (Python, C++, Java, JavaScript), phần tử đầu tiên của mảng luôn mang <i>chỉ số <code>0</code></i> (Zero-based indexing) chứ không phải chỉ số <code>1</code>! Ký hiệu <i>phần nguyên dưới</i> <code>⌊x⌋</code> nghĩa là bỏ đi phần lẻ thập phân để lấy số nguyên lớn nhất không vượt quá <code>x</code> (ví dụ <code>⌊13 ÷ 2⌋ = ⌊6.5⌋ = 6</code>).</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao khi đã biết <code>A[mid] &lt; 46</code> ta lại gán <code>L = mid + 1</code> thay vì <code>L = mid</code>? Vì bản thân ô <code>mid</code> đã được kiểm tra là nhỏ hơn <code>46</code> rồi, loại bỏ luôn cả ô <code>mid</code> giúp đoạn tìm kiếm co hẹp nhanh hơn và không bao giờ bị lặp vô hạn!</li>
            <li><b>Chìa khóa mở bài toán:</b> Lập bảng ánh xạ <code>Chỉ số ↔ Giá trị</code> cho 11 phần tử <code>0..10</code>, sau đó kẻ bảng truy vết từng dòng <code>(Lần, L, R, mid, A[mid], Hành động)</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Lập bảng ánh xạ chỉ số chuẩn <code>0..10</code> cho toàn bộ <code>11</code> phần tử của mảng <code>A</code>):</b> Để tránh tuyệt đối lỗi đếm lệch 1 vị trí (off-by-one error), ta ghi rõ từng cặp <code>chỉ số : giá trị</code> của mảng <code>A</code>:</p>
          <ul>
            <li>Nửa đầu (<code>0..4</code>): <code>A[0] = 3</code>, &nbsp; <code>A[1] = 7</code>, &nbsp; <code>A[2] = 12</code>, &nbsp; <code>A[3] = 18</code>, &nbsp; <code>A[4] = 25</code>.</li>
            <li>Phần tử chính giữa (<code>5</code>): <code>A[5] = 31</code>.</li>
            <li>Nửa cuối (<code>6..10</code>): <code>A[6] = 40</code>, &nbsp; <b><code>A[7] = 46</code></b> (đích cần tìm!), &nbsp; <code>A[8] = 52</code>, &nbsp; <code>A[9] = 60</code>, &nbsp; <code>A[10] = 75</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Giá trị cần tìm <code>46</code> nằm ở ô chỉ số <code>7</code>, thuật toán khởi đầu với hai biên <code>L = 0</code> và <code>R = 10</code>.</p>

          <p><b>Bước 2 (Truy vết chi tiết Lần kiểm tra thứ <code>1</code> và Lần kiểm tra thứ <code>2</code>):</b> Ta thực thi tuần tự từng vòng lặp theo đúng công thức của đề bài:</p>
          <ul>
            <li><b>Lần kiểm tra thứ <code>1</code> (đoạn hiện tại <code>L = 0, R = 10</code>):</b>
              <br/>– Tính chỉ số giữa: <code>mid = ⌊(0 + 10) ÷ 2⌋ = ⌊10 ÷ 2⌋ = 5</code>.
              <br/>– Đọc và kiểm tra phần tử: <code>A[5] = 31</code>.
              <br/>– So sánh với <code>46</code>: vì <code>31 &lt; 46</code> nên mọi phần tử từ chỉ số <code>0</code> đến <code>5</code> đều nhỏ hơn <code>46</code>. Ta loại bỏ nửa trái, cập nhật biên trái <code>L = mid + 1 = 5 + 1 = 6</code>, giữ nguyên <code>R = 10</code>.</li>
            <li><b>Lần kiểm tra thứ <code>2</code> (đoạn hiện tại <code>L = 6, R = 10</code>):</b>
              <br/>– Tính chỉ số giữa: <code>mid = ⌊(6 + 10) ÷ 2⌋ = ⌊16 ÷ 2⌋ = 8</code>.
              <br/>– Đọc và kiểm tra phần tử: <code>A[8] = 52</code>.
              <br/>– So sánh với <code>46</code>: vì <code>52 &gt; 46</code> nên mọi phần tử từ chỉ số <code>8</code> đến <code>10</code> đều lớn hơn <code>46</code>. Ta loại bỏ nửa phải, giữ nguyên <code>L = 6</code>, cập nhật biên phải <code>R = mid − 1 = 8 − 1 = 7</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Sau <code>2</code> lần kiểm tra (<code>A[5] = 31</code> và <code>A[8] = 52</code>), đoạn tìm kiếm đã thu hẹp về hai ô sát nhau <code>[6..7]</code>.</p>

          <p><b>Bước 3 (Truy vết Lần kiểm tra thứ <code>3</code> và Lần kiểm tra thứ <code>4</code> để chạm đích):</b> Tiếp tục vòng lặp trên đoạn <code>[6..7]</code>:</p>
          <ul>
            <li><b>Lần kiểm tra thứ <code>3</code> (đoạn hiện tại <code>L = 6, R = 7</code>):</b>
              <br/>– Tính chỉ số giữa: <code>mid = ⌊(6 + 7) ÷ 2⌋ = ⌊13 ÷ 2⌋ = ⌊6.5⌋ = 6</code> (lấy phần nguyên dưới nên <code>mid = 6</code>).
              <br/>– Đọc và kiểm tra phần tử: <code>A[6] = 40</code>.
              <br/>– So sánh với <code>46</code>: vì <code>40 &lt; 46</code> nên ta cập nhật <code>L = mid + 1 = 6 + 1 = 7</code>, giữ nguyên <code>R = 7</code>.</li>
            <li><b>Lần kiểm tra thứ <code>4</code> (đoạn hiện tại <code>L = 7, R = 7</code>):</b>
              <br/>– Tính chỉ số giữa: <code>mid = ⌊(7 + 7) ÷ 2⌋ = ⌊14 ÷ 2⌋ = 7</code>.
              <br/>– Đọc và kiểm tra phần tử: <code>A[7] = 46</code>. Khớp chính xác giá trị mục tiêu <code>46</code> ⇒ Thuật toán dừng lại thành công!</li>
          </ul>
          <div class="math-block">Chuỗi chỉ số mid được kiểm tra: 5 (31) → 8 (52) → 6 (40) → 7 (46) &nbsp;⇒&nbsp; Đúng 4 lần!</div>
          <p>✅ <b>Chốt Bước 3:</b> Thuật toán phải kiểm tra giá trị <code>A[mid]</code> đúng <code>4</code> lần mới gặp số <code>46</code>.</p>

          <p><b>Bước 4 (Thử lại tính hợp lệ của số bước tối đa trên mảng 11 phần tử vào đề gốc &amp; Kết luận):</b> Với mảng có <code>N = 11</code> phần tử, độ sâu tối đa của cây tìm kiếm nhị phân là <code>⌊log<sub>2</sub>(11)⌋ + 1 = 3 + 1 = 4</code> lần kiểm tra (vì <code>2<sup>3</sup> = 8 ≤ 11 &lt; 16 = 2<sup>4</sup></code>). Ô chỉ số <code>7</code> nằm đúng ở tầng lá sâu nhất (tầng <code>4</code>) của cây tìm kiếm, đồng thời chuỗi thu hẹp biên <code>[0, 10] → [6, 10] → [6, 7] → [7, 7]</code> luôn chứa chỉ số <code>7</code> ở mọi bước! Vậy đáp số chính xác là <b>4</b> lần.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Dựng Cây Tìm Kiếm Nhị Phân Tĩnh cho các chỉ số từ <code>0</code> đến <code>10</code>):</b> Thay vì theo dõi giá trị mảng, ta có thể vẽ trực tiếp cấu trúc cây phân chia chỉ số của đoạn <code>[0..10]</code> theo quy tắc gốc là <code>mid = ⌊(L + R) / 2⌋</code>, nhánh con trái là <code>[L..mid−1]</code> và nhánh con phải là <code>[mid+1..R]</code>:</p>
          <ul>
              <li><b>Tầng 1 (Gốc của đoạn <code>[0..10]</code>):</b> nút chỉ số <code>5</code> (chia thành con trái <code>[0..4]</code> và con phải <code>[6..10]</code>).</li>
              <li><b>Tầng 2 (Gốc của nhánh phải <code>[6..10]</code>):</b> nút chỉ số <code>8</code> (chia thành con trái <code>[6..7]</code> và con phải <code>[9..10]</code>).</li>
              <li><b>Tầng 3 (Gốc của nhánh <code>[6..7]</code>):</b> vì <code>⌊(6 + 7)/2⌋ = 6</code> nên nút gốc ở tầng 3 là chỉ số <code>6</code> (con trái rỗng, con phải là <code>[7..7]</code>).</li>
              <li><b>Tầng 4 (Nút lá <code>[7..7]</code>):</b> nút chỉ số <code>7</code>!</li>
          </ul>
          <p><b>Bước 2 (Đo độ sâu của phần tử cần tìm <code>46 = A[7]</code> trên cây):</b> Số lần kiểm tra <code>A[mid]</code> để tìm một phần tử có mặt trong mảng luôn bằng đúng <b>số tầng (độ sâu tính từ tầng 1)</b> từ nút gốc đi xuống nút mang chỉ số của phần tử đó:</p>
          <div class="math-block">Đường đi từ gốc tới chỉ số 7: Nút 5 (Tầng 1) → Nút 8 (Tầng 2) → Nút 6 (Tầng 3) → Nút 7 (Tầng 4)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sơ đồ cây cho thấy nếu tìm <code>31</code> chỉ mất <code>1</code> lần, tìm <code>52</code> mất <code>2</code> lần, tìm <code>40</code> mất <code>3</code> lần, còn tìm <code>46</code> ở nút chỉ số <code>7</code> mất chính xác <b>4</b> lần, khớp 100% với bảng truy vết Cách 1!</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Ba cái bẫy lập trình viên hay mắc nhất trong đề ACSL Junior!</div><b>Bẫy 1 (Đếm chỉ số từ 1..11):</b> Nếu đếm nhầm từ 1 làm <code>46</code> mang chỉ số <code>8</code>, thì ngay ở lần 2 (<code>mid = 8</code>) đã tưởng gặp đích và trả lời sai <code>2</code> lần!<br/><b>Bẫy 2 (Làm tròn lên 6.5 thành 7):</b> Ở bước <code>L = 6, R = 7</code>, nếu làm tròn <code>13 ÷ 2 = 6.5</code> lên <code>7</code> thay vì lấy phần nguyên dưới <code>⌊6.5⌋ = 6</code> thì nhảy thẳng vào <code>A[7]</code> ở lần <code>3</code> (sai chuẩn <code>⌊(L+R)/2⌋</code>)!<br/><b>Bẫy 3 (Quên đếm lần kiểm tra cuối):</b> Khi thu hẹp về <code>L = 7, R = 7</code>, máy tính vẫn phải thực hiện lần kiểm tra thứ <code>4</code> (<code>A[7] == 46</code>) mới biết phần tử đó bằng <code>46</code> (vì nhỡ mảng không chứa 46 mà chứa 45 thì sao!)!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>4 lần</b>. Trên mảng <code>11</code> số đánh chỉ số <code>0..10</code> có <code>A[7] = 46</code>, thuật toán kiểm tra lần lượt <code>4</code> vị trí giữa là <code>mid = 5</code> (giá trị <code>31</code>), <code>mid = 8</code> (giá trị <code>52</code>), <code>mid = 6</code> (giá trị <code>40</code>), rồi đến lần thứ tư tại <code>mid = 7</code> gặp đúng số <code>46</code>.`,
        "answerCalcHtml": `Truy vết <code>(L, R) → mid</code>: lần 1 <code>(0, 10) → 5</code>; lần 2 <code>(6, 10) → 8</code>; lần 3 <code>(6, 7) → 6</code>; lần 4 <code>(7, 7) → 7</code> gặp <code>A[7] = 46</code>. Tổng cộng <b>4 lần</b>.`,
        "answerVerifyHtml": `Kiểm chứng: tại mỗi bước <code>A[5] = 31 &lt; 46</code>, <code>A[8] = 52 &gt; 46</code>, <code>A[6] = 40 &lt; 46</code>, <code>A[7] = 46</code> đều đúng thứ tự mảng và đúng quy tắc lấy sàn <code>⌊13/2⌋ = 6</code>.`
      },
      "exam3": {
        "title": "Đề 3 (Bebras & Tin Học Trẻ): Robot Lặp 15 Chu Trình Bảo Toàn Hướng Bắc (+y)",
        "exam": "Bebras Computational Thinking & Tin học Trẻ",
        "twistSummary": "Trong mỗi chu trình P có 1 lệnh Quay Phải 90° và 1 lệnh Quay Trái 90° tự triệt tiêu góc quay về 0°, giúp hướng kết thúc của Robot luôn bảo toàn là hướng Bắc (+y) để nhân tuyến tính 15 lần!",
        "statementHtml": `
          <p>Trên mặt phẳng lưới ô vuông tọa độ, một chú Robot xuất phát tại gốc <b><code>(0, 0)</code></b> và mặt đang nhìn về <b>hướng Bắc (chiều dương trục <code>+y</code>)</b>; quy ước bên phải của hướng Bắc là hướng Đông (chiều dương trục <code>+x</code>). Mỗi chu trình lệnh <code>P</code> của Robot gồm 4 thao tác liên tiếp:</p>
          <p><b><code>P</code>: "Tiến <code>3</code> ô → Quay Phải <code>90°</code> → Tiến <code>1</code> ô → Quay Trái <code>90°</code>"</b></p>
          <p><b>Câu hỏi:</b> Sau khi Robot thực hiện lặp đi lặp lại chu trình <code>P</code> đúng <b><code>15</code> lần liên tiếp</b>, gọi tọa độ đích mà Robot đứng là <code>(x, y)</code>. Hãy tính tổng <b><code>x + y</code></b>.</p>
        `,
        "answerPlaceholder": "Nhập giá trị tổng x + y...",
        "acceptedAnswers": [
          "60"
        ],
        "hints": [
          "Đừng vội chạy cả 15 lần! Hãy đóng vai Robot thực hiện thật cẩn thận ĐÚNG 1 CHU TRÌNH P ĐẦU TIÊN xuất phát từ <code>(0, 0)</code> hướng Bắc để xem Robot dừng ở tọa độ nào!",
          "Điều quan trọng nhất sau khi xong 1 chu trình P: mặt của Robot đang nhìn về HƯỚNG NÀO? (Chú ý lệnh cuối cùng \"Quay Trái 90°\" sau khi đã \"Quay Phải 90°\"!)",
          "Vì kết thúc chu trình 1 Robot lại nhìn thẳng về hướng Bắc y hệt lúc xuất phát, nên cả 15 chu trình đều dịch chuyển tọa độ một lượng <code>(Δx, Δy)</code> giống hệt nhau! Hãy nhân với <code>15</code>!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> Đừng vội chạy cả 15 lần! Hãy đóng vai Robot thực hiện thật cẩn thận ĐÚNG 1 CHU TRÌNH P ĐẦU TIÊN xuất phát từ <code>(0, 0)</code> hướng Bắc để xem Robot dừng ở tọa độ nào!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên bản đồ tọa độ <code>(x, y)</code> chuẩn: <i>hướng Bắc</i> đi thẳng lên trên làm <code>y</code> tăng (<code>+y</code>); từ hướng Bắc <i>quay phải <code>90°</code></i> sẽ nhìn sang <i>hướng Đông</i> (bên phải bản đồ) làm <code>x</code> tăng (<code>+x</code>); còn từ hướng Đông <i>quay trái <code>90°</code></i> lại xoay ngược trở về nhìn lên <i>hướng Bắc</i>! Trong Tin học, trạng thái đầy đủ của Robot trên lưới luôn gồm <b>hai thành phần</b>: <code>(Tọa độ hiện tại, Hướng đang nhìn)</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Khi nào ta được phép lấy độ dời của 1 chu trình nhân thẳng với <code>15</code> lần, còn khi nào nhân thẳng là sai bét? Ta <b>chỉ được nhân thẳng</b> khi hướng nhìn ở cuối chu trình quay trở về <b>trùng khít với hướng nhìn ở đầu chu trình</b>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Tổng góc quay trong 1 chu trình <code>P</code> là <code>+90° − 90° = 0°</code> (hướng Bắc bất biến!), mỗi chu trình dịch chuyển <code>(+1, +3)</code> giống như bước lên một bậc cầu thang, nên <code>15</code> chu trình chỉ việc nhân <code>15</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Truy vết từng lệnh của chu trình <code>P</code> đầu tiên cả về Tọa độ lẫn Hướng nhìn):</b> Ban đầu trước khi chạy, Robot đứng tại tọa độ <code>(0, 0)</code> và hướng mặt về <b>Bắc (<code>+y</code>)</b>. Ta thực hiện tuần tự 4 thao tác của chu trình <code>P</code> lần thứ nhất:</p>
          <ul>
            <li><b>Thao tác 1 ("Tiến <code>3</code> ô"):</b> Đang nhìn hướng Bắc (<code>+y</code>), Robot tiến <code>3</code> ô làm tung độ <code>y</code> tăng thêm <code>3</code>: tọa độ mới là <code>(0, 3)</code>, hướng nhìn vẫn là <b>Bắc</b>.</li>
            <li><b>Thao tác 2 ("Quay Phải <code>90°</code>"):</b> Robot đứng tại chỗ <code>(0, 3)</code> và xoay mặt từ hướng Bắc sang bên phải <code>90°</code>, chuyển sang nhìn về <b>hướng Đông (<code>+x</code>)</b>.</li>
            <li><b>Thao tác 3 ("Tiến <code>1</code> ô"):</b> Đang nhìn hướng Đông (<code>+x</code>), Robot tiến <code>1</code> ô làm hoành độ <code>x</code> tăng thêm <code>1</code>: tọa độ mới là <code>(1, 3)</code>, hướng nhìn vẫn là <b>Đông</b>.</li>
            <li><b>Thao tác 4 ("Quay Trái <code>90°</code>"):</b> Robot đứng tại chỗ <code>(1, 3)</code> và xoay mặt từ hướng Đông sang bên trái <code>90°</code>, quay trở lại nhìn thẳng về <b>hướng Bắc (<code>+y</code>)</b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Kết thúc <code>1</code> chu trình <code>P</code> đầu tiên, Robot đến tọa độ <code>(1, 3)</code> và mặt lại nhìn về đúng <b>hướng Bắc</b> như lúc xuất phát.</p>

          <p><b>Bước 2 (Chứng minh tính bất biến của độ dịch chuyển qua mọi chu trình tiếp theo):</b> Vì góc quay phải <code>+90°</code> và góc quay trái <code>−90°</code> trong mỗi chu trình <code>P</code> tự triệt tiêu hoàn toàn (<code>90° − 90° = 0°</code>):</p>
          <ul>
            <li>Đầu chu trình thứ <code>2</code>, Robot cũng đang nhìn về hướng Bắc giống hệt đầu chu trình thứ <code>1</code>, nên sau chu trình thứ <code>2</code> hoành độ <code>x</code> lại tăng thêm <code>+1</code> (lên <code>2</code>), tung độ <code>y</code> lại tăng thêm <code>+3</code> (lên <code>6</code>) và kết thúc vẫn nhìn về hướng Bắc!</li>
            <li>Quy luật tịnh tiến bậc thang này lặp lại y hệt cho mọi chu trình: cứ mỗi <code>1</code> lần thực hiện chu trình <code>P</code>, hoành độ luôn tăng <code>Δx = +1</code> và tung độ luôn tăng <code>Δy = +3</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Mỗi chu trình <code>P</code> cộng thêm một vectơ dịch chuyển không đổi <code>(Δx, Δy) = (+1, +3)</code>.</p>

          <p><b>Bước 3 (Tính tọa độ đích <code>(x, y)</code> và tổng <code>x + y</code> sau <code>15</code> chu trình liên tiếp):</b> Sau <code>15</code> lần lặp lại chu trình <code>P</code> kể từ gốc <code>(0, 0)</code>:</p>
          <ul>
            <li>Hoành độ đích là: <code>x = 0 + 15 × 1 = 15</code>.</li>
            <li>Tung độ đích là: <code>y = 0 + 15 × 3 = 45</code>.</li>
          </ul>
          <p>Cộng hoành độ và tung độ của điểm đích <code>(15, 45)</code>:</p>
          <div class="math-block">(x, y) = (15 × 1, 15 × 3) = (15, 45) &nbsp;⇒&nbsp; x + y = 15 + 45 = 60</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng <code>x + y</code> của tọa độ đích sau <code>15</code> lần lặp là <code>60</code>.</p>

          <p><b>Bước 4 (Thử lại trên số chu trình nhỏ <code>n = 2, 3</code> vào đề gốc &amp; Kết luận):</b> Thử chạy tay chu trình 2 từ <code>(1, 3)</code> hướng Bắc: tiến 3 lên <code>(1, 6)</code> → quay phải sang Đông → tiến 1 sang <code>(2, 6)</code> → quay trái về Bắc (tổng <code>2 + 6 = 8 = 2 × 4</code> ✓). Chạy tiếp chu trình 3 từ <code>(2, 6)</code> hướng Bắc: lên <code>(2, 9)</code> → sang <code>(3, 9)</code> hướng Bắc (tổng <code>3 + 9 = 12 = 3 × 4</code> ✓). Vậy sau <code>15</code> chu trình tọa độ là <code>(15, 45)</code> có tổng <code>15 + 45 = 60</code> khớp 100%! Đáp số là <b>60</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Theo dõi trực tiếp đại lượng bất biến gia số <code>S = x + y</code> sau mỗi chu trình):</b> Vì đề bài chỉ hỏi giá trị của tổng <code>S = x + y</code> chứ không bắt nhập riêng từng tọa độ, ta kiểm tra xem sau mỗi chu trình <code>P</code> bắt đầu từ hướng Bắc thì đại lượng <code>S = x + y</code> thay đổi bao nhiêu đơn vị:</p>
          <ul>
            <li>Khi Robot hướng Bắc: lệnh <code>"Tiến 3 ô"</code> đi theo chiều dương trục <code>+y</code> làm tổng <code>S = x + y</code> tăng thêm <code>+3</code>.</li>
            <li>Sau khi quay phải <code>90°</code> sang hướng Đông: lệnh <code>"Tiến 1 ô"</code> đi theo chiều dương trục <code>+x</code> làm tổng <code>S = x + y</code> tăng thêm <code>+1</code>.</li>
            <li>Lệnh cuối <code>"Quay Trái 90°"</code> không đổi tọa độ nhưng khôi phục lại nguyên vẹn hướng Bắc cho chu trình kế tiếp!</li>
          </ul>
          <p><b>Bước 2 (Tính cấp số cộng của tổng <code>S</code> sau <code>15</code> lần lặp):</b> Tại vạch xuất phát <code>(0, 0)</code> ta có <code>S<sub>0</sub> = 0 + 0 = 0</code>; mỗi chu trình <code>P</code> làm tổng <code>S</code> tăng đúng <code>ΔS = 3 + 1 = 4</code> đơn vị:</p>
          <div class="math-block">S<sub>15</sub> = S<sub>0</sub> + 15 × ΔS = 0 + 15 × (3 + 1) = 15 × 4 = 60</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lưu ý tinh tế: khoảng cách Manhattan dọc lưới từ gốc <code>(0, 0)</code> tới Robot cũng chính là <code>|x| + |y| = 15 × 4 =</code> <b>60</b> ô vì Robot chỉ toàn đi theo hai chiều dương Bắc (<code>+y</code>) và Đông (<code>+x</code>) không lùi một bước nào! Đáp số khớp tuyệt đối với Cách 1.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Hai cái bẫy đổi hướng trên mặt phẳng tọa độ trong đề Bebras!</div><b>Bẫy 1 (Nhầm trái – phải trên bản đồ):</b> Đang nhìn lên hướng Bắc (<code>+y</code>), quay <b>Phải</b> phải là hướng Đông (<code>+x</code>)! Bạn nào nhầm sang hướng Tây (<code>−x</code>) sẽ tính ra <code>x = −15, y = 45</code> và cộng thành <code>−15 + 45 = 30</code> (sai một nửa!).<br/><b>Bẫy 2 (Bỏ sót lệnh quay cuối):</b> Quên mất lệnh <code>Quay Trái 90°</code> ở cuối chu trình P sẽ tưởng Robot đi vòng tròn giống Đề 4!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>60</b>. Trong mỗi chu trình <code>P</code> bắt đầu từ hướng Bắc (<code>+y</code>), Robot tiến <code>3</code> ô lên Bắc, quay phải sang Đông (<code>+x</code>) tiến <code>1</code> ô, rồi quay trái trở lại đúng hướng Bắc; vì hướng nhìn được bảo toàn nên sau <code>15</code> lần lặp Robot ở <code>(15, 45)</code>, cho <code>x + y = 60</code>.`,
        "answerCalcHtml": `Một chu trình <code>P</code> dịch chuyển <code>(Δx, Δy) = (+1, +3)</code> và trả lại đúng hướng Bắc. Sau <code>15</code> lần lặp: <code>(x, y) = (15, 45) ⇒ x + y = 15 + 45 =</code> <b>60</b>.`,
        "answerVerifyHtml": `Kiểm chứng: tổng góc quay mỗi chu trình là <code>+90° − 90° = 0°</code> (bất biến hướng Bắc); mỗi chu trình tổng <code>x + y</code> tăng <code>3 + 1 = 4</code>, sau <code>15</code> chu trình là <code>15 × 4 = 60</code>.`
      },
      "exam4": {
        "title": "Đề 4 (ACSL & Olympic Tin Học THCS): Robot Lặp 2025 Chu Trình Xoay Vòng Khép Kín Chu Kỳ 4",
        "exam": "ACSL & Olympic Tin học THCS",
        "twistSummary": "Bỏ lệnh quay trả ở cuối làm mỗi chu trình Q xoay hướng ròng +90°! Phải truy vết 4 chu trình liên tiếp để phát hiện quỹ đạo khép kín về đúng (0, 0) sau mỗi 4 lần (2025 chia 4 dư 1)!",
        "statementHtml": `
          <p>Trên mặt phẳng lưới ô vuông tọa độ, Robot xuất phát tại gốc <b><code>(0, 0)</code></b> và mặt đang nhìn về <b>hướng Bắc (<code>+y</code>)</b>; bên phải của hướng Bắc là hướng Đông (<code>+x</code>). Lần này mỗi chu trình lệnh <code>Q</code> chỉ gồm 3 thao tác:</p>
          <p><b><code>Q</code>: "Tiến <code>4</code> ô → Quay Phải <code>90°</code> → Tiến <code>2</code> ô"</b></p>
          <p><b>Câu hỏi:</b> Sau khi Robot lặp lại chu trình <code>Q</code> đúng <b><code>2025</code> lần liên tiếp</b>, gọi tọa độ đích của Robot là <code>(x, y)</code>. Hãy tính giá trị bình phương khoảng cách <b><code>x<sup>2</sup> + y<sup>2</sup></code></b> từ Robot tới gốc tọa độ <code>(0, 0)</code>.</p>
        `,
        "answerPlaceholder": "Nhập giá trị x² + y² (ví dụ 20)...",
        "acceptedAnswers": [
          "20"
        ],
        "hints": [
          "KHÁC HẲN ĐỀ 3: Kết thúc chu trình Q lần 1 tại <code>(2, 4)</code>, mặt của Robot đang nhìn về hướng ĐÔNG chứ KHÔNG còn nhìn về hướng Bắc nữa! Nên ở đầu lần 2 lệnh \"Tiến 4 ô\" sẽ đi sang hướng Đông!",
          "Vì mỗi chu trình Q chỉ có 1 lệnh Quay Phải <code>90°</code>, cần mấy chu trình Q liên tiếp để hướng của Robot quay đủ <code>4 × 90° = 360°</code> trở về hướng Bắc? Hãy chịu khó truy vết tọa độ hết <code>4</code> chu trình đầu tiên!",
          "Bất ngờ cực lớn sau chu trình thứ 4: Robot quay về ĐÚNG GỐC <code>(0, 0)</code> và nhìn hướng Bắc! Vậy chỉ cần lấy <code>2025</code> chia cho chu kỳ <code>4</code> xem số dư là mấy!"
        ],
        "hintHtml": "<b>Gợi ý Socratic:</b> KHÁC HẲN ĐỀ 3: Kết thúc chu trình Q lần 1 tại <code>(2, 4)</code>, mặt của Robot đang nhìn về hướng ĐÔNG chứ KHÔNG còn nhìn về hướng Bắc nữa! Nên ở đầu lần 2 lệnh \"Tiến 4 ô\" sẽ đi sang hướng Đông!",
        "thinkingHtml": `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên mặt phẳng tọa độ, nếu một điểm có tọa độ <code>(x, y)</code> thì tổng bình phương hai tọa độ <code>x<sup>2</sup> + y<sup>2</sup> = x × x + y × y</code> chính là bình phương khoảng cách thẳng từ điểm đó tới gốc <code>(0, 0)</code> (ví dụ tại điểm <code>(2, 4)</code> thì <code>x<sup>2</sup> + y<sup>2</sup> = 2 × 2 + 4 × 4 = 4 + 16 = 20</code>). Còn bốn hướng la bàn khi quay phải <code>90°</code> liên tiếp luôn xoay vòng tuần hoàn: <b>Bắc (<code>+y</code>) → Đông (<code>+x</code>) → Nam (<code>−y</code>) → Tây (<code>−x</code>) → Bắc (<code>+y</code>)</b>!</li>
            <li><b>Câu hỏi mở đường:</b> Đề bài bắt lặp tới <code>2025</code> lần — không ai có thể ngồi vẽ tay <code>2025</code> bước trên giấy nháp! Trong mọi bài toán Tin học &amp; Toán rời rạc có số bước khổng lồ như <code>2025</code> hay <code>10<sup>9</sup></code>, bí mật chắc chắn phải nằm ở <b>tính tuần hoàn (chu kỳ lặp lại trạng thái)</b>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Mỗi chu trình <code>Q</code> làm hướng nhìn xoay phải <code>90°</code>, nên sau <code>4</code> chu trình tổng góc quay là <code>360°</code> và tổng dịch chuyển Bắc–Nam, Đông–Tây tự triệt tiêu sạch sẽ đưa Robot về đúng <code>(0, 0)</code> hướng Bắc! Sau đó dùng phép chia có dư <code>2025 = 4 × 506 + 1</code>!</li>
          </ul>
        `,
        "solutionHtml": `
          <p><b>Bước 1 (Truy vết chính xác cả Tọa độ và Hướng nhìn qua <code>4</code> chu trình <code>Q</code> đầu tiên):</b> Khác với Đề 3, mỗi chu trình <code>Q</code> ("Tiến <code>4</code> ô → Quay Phải <code>90°</code> → Tiến <code>2</code> ô") chỉ xoay mặt Robot sang phải đúng một góc <code>90°</code>. Ta theo dõi trọn vẹn một vòng xoay <code>4</code> hướng la bàn kể từ trạng thái ban đầu <code>(0, 0)</code> hướng <b>Bắc (<code>+y</code>)</b>:</p>
          <ul>
            <li><b>Chu trình <code>Q</code> lần <code>1</code> (bắt đầu tại <code>(0, 0)</code>, hướng Bắc <code>+y</code>):</b>
              <br/>Tiến <code>4</code> ô hướng Bắc tới <code>(0, 4)</code> → Quay Phải <code>90°</code> sang hướng <b>Đông (<code>+x</code>)</b> → Tiến <code>2</code> ô hướng Đông tới <b><code>(2, 4)</code></b> (kết thúc lần 1: ở <code>(2, 4)</code>, đang hướng <b>Đông</b>).</li>
            <li><b>Chu trình <code>Q</code> lần <code>2</code> (bắt đầu tại <code>(2, 4)</code>, hướng Đông <code>+x</code>):</b>
              <br/>Tiến <code>4</code> ô hướng Đông tới <code>(2 + 4, 4) = (6, 4)</code> → Quay Phải <code>90°</code> sang hướng <b>Nam (<code>−y</code>)</b> → Tiến <code>2</code> ô hướng Nam tới <code>(6, 4 − 2) =</code> <b><code>(6, 2)</code></b> (kết thúc lần 2: ở <code>(6, 2)</code>, đang hướng <b>Nam</b>).</li>
            <li><b>Chu trình <code>Q</code> lần <code>3</code> (bắt đầu tại <code>(6, 2)</code>, hướng Nam <code>−y</code>):</b>
              <br/>Tiến <code>4</code> ô hướng Nam tới <code>(6, 2 − 4) = (6, −2)</code> → Quay Phải <code>90°</code> sang hướng <b>Tây (<code>−x</code>)</b> → Tiến <code>2</code> ô hướng Tây tới <code>(6 − 2, −2) =</code> <b><code>(4, −2)</code></b> (kết thúc lần 3: ở <code>(4, −2)</code>, đang hướng <b>Tây</b>).</li>
            <li><b>Chu trình <code>Q</code> lần <code>4</code> (bắt đầu tại <code>(4, −2)</code>, hướng Tây <code>−x</code>):</b>
              <br/>Tiến <code>4</code> ô hướng Tây tới <code>(4 − 4, −2) = (0, −2)</code> → Quay Phải <code>90°</code> về lại hướng <b>Bắc (<code>+y</code>)</b> → Tiến <code>2</code> ô hướng Bắc tới <code>(0, −2 + 2) =</code> <b><code>(0, 0)</code></b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Sau đúng <code>4</code> chu trình <code>Q</code> liên tiếp, Robot trở về đúng gốc tọa độ <code>(0, 0)</code> VÀ mặt nhìn về đúng hướng <b>Bắc (<code>+y</code>)</b> như lúc chưa xuất phát!</p>

          <p><b>Bước 2 (Sử dụng phép chia có dư cho chu kỳ <code>T = 4</code> để rút gọn <code>2025</code> lần lặp):</b> Vì toàn bộ trạng thái <code>(tọa độ, hướng nhìn)</code> sau lần thứ <code>4</code> trùng khít 100% với trạng thái ban đầu lúc <code>0</code> lần, nên chuyển động của Robot lặp lại tuần hoàn với chu kỳ <code>T = 4</code> chu trình (sau các lần thứ <code>4, 8, 12, ..., 4k</code> Robot đều đứng ở <code>(0, 0)</code> hướng Bắc!):</p>
          <ul>
            <li>Ta thực hiện phép chia số lần lặp <code>2025</code> cho chu kỳ <code>4</code>: vì hai chữ số tận cùng là <code>25 = 4 × 6 + 1</code>, nên <code>2025 = 2000 + 24 + 1 = 4 × 506 + 1</code> (chia <code>4</code> được thương <code>506</code>, <b>dư <code>1</code></b>).</li>
            <li>Sau <code>506</code> vòng chu kỳ trọn vẹn đầu tiên (tức sau <code>4 × 506 = 2024</code> chu trình <code>Q</code>), Robot quay về đứng ngay tại gốc <code>(0, 0)</code> và nhìn thẳng lên hướng Bắc!</li>
            <li>Chu trình thứ <code>2025</code> cuối cùng chỉ đơn giản là chạy thêm <b>đúng <code>1</code> chu trình <code>Q</code></b> từ gốc <code>(0, 0)</code> hướng Bắc, nên Robot dừng lại tại đúng vị trí kết thúc của lần <code>1</code> là <code>(x, y) = (2, 4)</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tọa độ đích của Robot sau <code>2025</code> chu trình <code>Q</code> là <code>(x, y) = (2, 4)</code>.</p>

          <p><b>Bước 3 (Tính giá trị bình phương khoảng cách <code>x<sup>2</sup> + y<sup>2</sup></code>):</b> Thay <code>x = 2</code> và <code>y = 4</code> vào biểu thức đề bài yêu cầu:</p>
          <div class="math-block">2025 = 4 × 506 + 1 &nbsp;⇒&nbsp; (x, y) = (2, 4) &nbsp;⇒&nbsp; x<sup>2</sup> + y<sup>2</sup> = 2<sup>2</sup> + 4<sup>2</sup> = 4 + 16 = 20</div>
          <p>✅ <b>Chốt Bước 3:</b> Bình phương khoảng cách từ Robot tới gốc <code>(0, 0)</code> sau <code>2025</code> lần lặp bằng <code>20</code>.</p>

          <p><b>Bước 4 (Thử lại bằng bảng cán cân Đông–Tây, Bắc–Nam vào đề gốc &amp; Kết luận):</b> Trong 4 chu trình liên tiếp, các bước đi theo 4 hướng lần lượt là: hướng Bắc gồm <code>+4</code> (đầu lần 1) và <code>+2</code> (cuối lần 4) tổng <code>+6</code>, hướng Nam gồm <code>−2</code> (cuối lần 2) và <code>−4</code> (đầu lần 3) tổng <code>−6</code> ⇒ Bắc + Nam = <code>0</code> ✓; hướng Đông gồm <code>+2</code> (cuối lần 1) và <code>+4</code> (đầu lần 2) tổng <code>+6</code>, hướng Tây gồm <code>−4</code> (đầu lần 4) và <code>−2</code> (cuối lần 3) tổng <code>−6</code> ⇒ Đông + Tây = <code>0</code> ✓! Dư <code>1</code> lần cuối từ <code>(0, 0)</code> đi Bắc <code>4</code>, Đông <code>2</code> cho <code>(2, 4)</code> và <code>2<sup>2</sup> + 4<sup>2</sup> = 20</code>. Vậy đáp số chính xác là <b>20</b>.</p>
        `,
        "secondWayHtml": `
          <p><b>Bước 1 (Chứng minh tổng quát bằng sự triệt tiêu cặp vectơ đối nhau cách nhau <code>2</code> chu trình):</b> Gọi độ dời của Robot ở chu trình <code>Q</code> lần thứ nhất là <code>v<sub>1</sub> = (+2, +4)</code>. Vì kết thúc mỗi chu trình mặt của Robot xoay sang phải <code>90°</code>, nên sau <code>2</code> chu trình (tức từ lần <code>1</code> sang lần <code>3</code>, và từ lần <code>2</code> sang lần <code>4</code>), mặt của Robot đã xoay đúng <code>2 × 90° = 180°</code> (ngược hướng hoàn toàn!):</p>
          <ul>
            <li>Chu trình lần <code>3</code> đi ngược hướng hoàn toàn với chu trình lần <code>1</code>, nên độ dời lần <code>3</code> là <code>v<sub>3</sub> = (−2, −4) = −v<sub>1</sub></code> (cộng <code>v<sub>1</sub> + v<sub>3</sub> = (0, 0)</code>!).</li>
            <li>Tương tự, chu trình lần <code>2</code> có độ dời <code>v<sub>2</sub> = (+4, −2)</code> thì chu trình lần <code>4</code> đi ngược hướng <code>180°</code> có độ dời <code>v<sub>4</sub> = (−4, +2) = −v<sub>2</sub></code> (cộng <code>v<sub>2</sub> + v<sub>4</sub> = (0, 0)</code>!).</li>
          </ul>
          <p><b>Bước 2 (Ghép nhóm từng cụm <code>4</code> số hạng liên tiếp trong tổng <code>2025</code> vectơ):</b> Tách <code>2025</code> lần lặp thành <code>1</code> lần đầu tiên cộng với <code>506</code> cụm 4 lần liên tiếp (hoặc <code>506</code> cụm 4 lần đầu cộng <code>1</code> lần cuối, kết quả như nhau):</p>
          <div class="math-block">Tổng 2025 độ dời = 506 × (v<sub>1</sub> + v<sub>2</sub> + v<sub>3</sub> + v<sub>4</sub>) + v<sub>1</sub> = 506 × (0, 0) + (2, 4) = (2, 4)<br/>⇒ x<sup>2</sup> + y<sup>2</sup> = 2<sup>2</sup> + 4<sup>2</sup> = 20</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Định lý tuyệt đẹp này đúng với <b>mọi chu trình bất kỳ có tổng góc quay ròng bằng <code>±90°</code></b> (hoặc <code>180°</code> với chu kỳ 2): Robot không bao giờ đi ra xa vô tận mà luôn bị khóa trong một quỹ đạo đa giác hữu hạn tuần hoàn chu kỳ <code>4</code>! Đáp số chắc chắn là <b>20</b>.</p>
        `,
        "altMethodAndTrapHtml": `<div class="trap-title">⚠ Hai cái bẫy hủy diệt điểm số trong đề Olympic Tin học Robot Lưới!</div><b>Bẫy 1 (Nhân thẳng 2025 như Đề 3):</b> Tưởng nhầm mỗi lần Q đều cộng thêm <code>(2, 4)</code> nên lấy <code>(2025 × 2)<sup>2</sup> + (2025 × 4)<sup>2</sup></code> — sai hoàn toàn vì quên mất Robot đã đổi hướng sau mỗi lần!<br/><b>Bẫy 2 (Truy vết sai đầu lần 2):</b> Kết thúc lần 1 ở <code>(2, 4)</code> đang nhìn sang <b>Đông</b>, nhưng sang đầu lần 2 lại cho "Tiến 4 ô" đi lên Bắc thành <code>(2, 8)</code>! Luôn ghi cặp trạng thái <code>(x, y, Hướng)</code> ở cuối mỗi lần!`,
        "finalAnswerHtml": `Đáp số chính thức: <b>20</b>. Mỗi chu trình <code>Q</code> xoay hướng nhìn sang phải <code>90°</code>, nên sau <code>4</code> chu trình Robot đi khép kín về lại gốc <code>(0, 0)</code> và hướng Bắc ban đầu; vì <code>2025</code> chia <code>4</code> dư <code>1</code>, tọa độ đích trùng lần đầu là <code>(2, 4)</code>, cho <code>2<sup>2</sup> + 4<sup>2</sup> = 20</code>.`,
        "answerCalcHtml": `Quỹ đạo lặp lại về <code>(0, 0)</code> hướng Bắc với chu kỳ <code>4</code>. Vì <code>2025 = 4 × 506 + 1</code> (dư <code>1</code>), đích đến trùng lần 1 là <code>(2, 4)</code>, nên <code>x<sup>2</sup> + y<sup>2</sup> = 4 + 16 =</code> <b>20</b>.`,
        "answerVerifyHtml": `Kiểm chứng 4 lần đầu: <code>v<sub>1</sub> = (2, 4)</code>, <code>v<sub>2</sub> = (4, −2)</code>, <code>v<sub>3</sub> = (−2, −4)</code>, <code>v<sub>4</sub> = (−4, 2)</code> có tổng <code>(0, 0)</code> và tổng góc quay <code>360°</code>, khớp 100%.`
      }
    }
  ];

  // ==========================================================================
  // CẨM NANG CÔNG THỨC MỞ RỘNG KHỐI LỚP 6 — 6 CHUYÊN ĐỀ (117 .. 122)
  // Hoàn toàn không lộ đáp số cụ thể (Spoiler-Free) khi tra cứu ở Bước 0
  // ==========================================================================
  const EXPANSION_FORMULAS_G6 = {
    117: {
      name: 'Xác Suất Cổ Điển Đồng Khả Năng, Sơ Đồ Cây & Xác Suất Thu Hẹp Không Gian Mẫu',
      formulaHtml: `P(A) = ${frac('n(A)', 'n(Ω)')} &nbsp;;&nbsp; P(A) = 1 − P(Ā) &nbsp;;&nbsp; P(B | A) = ${frac('n(A ∩ B)', 'n(A)')}`,
      symbolsHtml: `<code>Ω</code> là không gian mẫu gồm <code>n(Ω)</code> kết quả sơ cấp <b>đồng khả năng</b>; <code>n(A)</code> là số kết quả thuận lợi cho biến cố <code>A</code>; <code>Ā</code> là biến cố đối (ngược lại hoàn toàn với <code>A</code>); <code>P(B | A)</code> là xác suất xảy ra <code>B</code> khi đã thu hẹp phạm vi chọn vào riêng nhóm <code>A</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Để dùng được công thức tỉ số <code>n(A) / n(Ω)</code>, mọi phần tử trong <code>Ω</code> bắt buộc phải có cơ hội xuất hiện ngang nhau (do đó khi gieo nhiều xúc xắc hay rút nhiều thẻ giống màu, ta luôn dán nhãn phân biệt thứ tự <code>Vật 1, Vật 2...</code>). Với biến cố chứa cụm từ <i>"ít nhất một lần"</i>, hãy tính xác suất biến cố đối <i>"không lần nào"</i> rồi lấy <code>1</code> trừ đi!`,
      applicationsHtml: `<b>• Y sinh học &amp; Chẩn đoán Xét nghiệm:</b> Bảng tần số chéo <code>2 × 2</code> và công thức không gian mẫu thu hẹp <code>P(B | A)</code> là nền tảng tính độ nhạy, độ đặc hiệu và giá trị dự báo dương tính của xét nghiệm y khoa.<br/><b>• Trí tuệ Nhân tạo &amp; Phân tích Rủi ro:</b> Sơ đồ cây xác suất (Decision Tree) là thuật toán cốt lõi giúp xe tự lái và hệ thống tài chính ước lượng xác suất va chạm hay gian lận theo thời gian thực.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Bảng lưới hai phép thử độc lập):</b> Hai vật độc lập có <code>m</code> và <code>n</code> mặt cân đối tạo ra <code>n(Ω) = m × n</code> cặp có thứ tự <code>(a, b)</code> đồng khả năng (lưu ý <code>(u, v) ≠ (v, u)</code> khi <code>u ≠ v</code>).`,
        2: `<b>Công thức Đề 2 (Rút 2 vật liên tiếp không hoàn lại):</b> Từ <code>r</code> vật loại I và <code>g</code> vật loại II (<code>N = r + g</code>), xác suất 2 vật khác loại gồm đủ 2 nhánh thứ tự: <span class="m-inline">P = ${frac('r × g + g × r', 'N × (N − 1)')} = ${frac('2rg', 'N(N − 1)')}</span>.`,
        3: `<b>Công thức Đề 3 (Xác suất hình học góc quạt &amp; Biến cố đối):</b> Quạt góc <code>α°</code> có xác suất <code>p = α° / 360°</code>; qua <code>k</code> lần quay độc lập, <span class="m-inline">P(ít nhất 1 lần trúng) = 1 − (1 − p)<sup>k</sup></span>.`,
        4: `<b>Công thức Đề 4 (Bảng 2×2 &amp; Không gian mẫu thu hẹp):</b> Tìm giao <span class="m-inline">|A ∩ B| = |A| + |B| − (N − |không A, không B|)</span>; khi chọn ngẫu nhiên <i>trong nhóm A</i>, xác suất cũng thuộc <code>B</code> là <span class="m-inline">${frac('|A ∩ B|', '|A|')}</span>.`
      }
    },

    118: {
      name: 'Bảo Toàn Tổng Trung Bình Cộng, Trung Vị, Mốt & Cực Trị Dãy Thống Kê',
      formulaHtml: `x̄ = ${frac('x<sub>1</sub> + x<sub>2</sub> + ··· + x<sub>n</sub>', 'n')} &nbsp;⟺&nbsp; S<sub>n</sub> = n × x̄ &nbsp;;&nbsp; Δx̄ = ${frac('ΔS', 'n')}`,
      symbolsHtml: `<code>x̄</code> là số trung bình cộng của <code>n</code> số liệu; <code>S<sub>n</sub></code> là tổng giá trị của cả <code>n</code> số liệu; <code>ΔS</code> là lượng thay đổi của tổng khi sửa đổi số liệu. Khi xếp dãy không giảm <span class="m-inline">x<sub>1</sub> ≤ x<sub>2</sub> ≤ ··· ≤ x<sub>n</sub></span> (với <code>n = 2m + 1</code> lẻ), <b>Trung vị</b> là số chính giữa <span class="m-inline">x<sub>m+1</sub></span>, còn <b>Mốt</b> là giá trị có tần suất xuất hiện lớn nhất.`,
      operationHtml: `<b>Bản chất phép tính:</b> Trung bình cộng chính là mức "san phẳng các cột dữ liệu", nên mọi bài toán thêm bài kiểm tra mới hoặc sửa lỗi nhập điểm đều quy về <b>Tổng bảo toàn <code>S = n × x̄</code></b>. Trong bài toán cực trị thống kê (tìm giá trị lớn nhất của <span class="m-inline">x<sub>n</sub></span> khi biết tổng <code>S</code> và trung vị), ta khóa cứng vị trí trung vị rồi <b>ép tất cả các phần tử còn lại xuống giá trị nguyên nhỏ nhất hợp lệ</b>!`,
      applicationsHtml: `<b>• Kinh tế học &amp; Thống kê Thu nhập Quốc gia:</b> Kết hợp cả Trung bình cộng và Trung vị giúp phát hiện sự chênh lệch giàu nghèo (khi vài tỷ phú kéo trung bình thu nhập vọt cao nhưng trung vị của người dân vẫn ổn định).<br/><b>• Lọc nhiễu ảnh vệ tinh &amp; Cảm biến IoT:</b> Bộ lọc Trung vị (Median Filter) giúp xóa sạch các điểm nhiễu đột biến trên ảnh chụp y tế và camera robot mà không làm mờ biên vật thể.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Điểm mục tiêu ở lần thứ n):</b> Muốn nâng trung bình từ <span class="m-inline">x̄<sub>n−1</sub></span> lên <span class="m-inline">x̄<sub>n</sub></span>, phần tử thứ <code>n</code> cần đạt <span class="m-inline">x<sub>n</sub> = n × x̄<sub>n</sub> − (n − 1) × x̄<sub>n−1</sub> = x̄<sub>n</sub> + (n − 1)(x̄<sub>n</sub> − x̄<sub>n−1</sub>)</span>.`,
        2: `<b>Công thức Đề 2 (Ràng buộc Mốt duy nhất):</b> Nếu giá trị <code>M</code> là <b>mốt duy nhất</b> xuất hiện <code>f</code> lần, thì mọi giá trị khác trong dãy đã sắp xếp chỉ được phép xuất hiện tối đa <code>f − 1</code> lần (khi <code>f = 2</code> thì các số khác <code>M</code> phải đôi một phân biệt!).`,
        3: `<b>Công thức Đề 3 (Hiệu chỉnh sai số nhập liệu):</b> Khi sửa một giá trị sai <span class="m-inline">x<sub>sai</sub></span> về giá trị đúng <span class="m-inline">x<sub>đúng</sub></span> trên tập <code>n</code> phần tử, trung bình đúng là <span class="m-inline">x̄<sub>đúng</sub> = x̄<sub>sai</sub> + ${frac('x<sub>đúng</sub> − x<sub>sai</sub>', 'n')}</span>.`,
        4: `<b>Công thức Đề 4 (Cực đại hóa trên dãy nguyên dương phân biệt):</b> Với <span class="m-inline">1 ≤ x<sub>1</sub> &lt; ··· &lt; x<sub>m+1</sub> = Med &lt; ··· &lt; x<sub>2m+1</sub></span>, ép cực tiểu nhóm trái về <code>1, 2, ..., m</code> và nhóm ngay sau trung vị về <code>Med + 1, ..., Med + m − 1</code>.`
      }
    },

    119: {
      name: 'Định Luật Cộng Năng Suất Công Việc Chung, Vòi Cấp – Xả & Hệ Tổng Vòng Tròn',
      formulaHtml: `${frac('1', 'T<sub>chung</sub>')} = ${frac('1', 'T<sub>1</sub>')} + ${frac('1', 'T<sub>2</sub>')} &nbsp;;&nbsp; r<sub>ròng</sub> = ∑ r<sub>cấp</sub> − ∑ r<sub>xả</sub> &nbsp;;&nbsp; ∑<sub>vòng</sub> (r<sub>i</sub> + r<sub>j</sub>) = 2 ∑ r<sub>i</sub>`,
      symbolsHtml: `<code>T<sub>1</sub>, T<sub>2</sub></code> là thời gian từng vòi (hoặc từng đội) làm riêng xong toàn bộ <code>1</code> đơn vị công việc; <span class="m-inline">r<sub>i</sub> = 1 / T<sub>i</sub></span> là <b>năng suất</b> (phần công việc hoàn thành trong <code>1</code> đơn vị thời gian); <span class="m-inline">r<sub>cấp</sub> &gt; 0</span> làm đầy bể và <span class="m-inline">r<sub>xả</sub> &gt; 0</span> tháo nước khỏi bể.`,
      operationHtml: `<b>Bản chất phép tính:</b> Thời gian hoàn thành riêng lẻ <b>không có tính cộng</b>, nhưng năng suất trong cùng <code>1</code> đơn vị thời gian lại <b>cộng trừ tuyến tính hoàn hảo</b>! Ngoài cách quy ước cả công việc bằng <code>1</code>, ta luôn có thể chọn khối lượng công việc giả định bằng <code>BCNN</code> của các thời gian đã cho để biến toàn bộ phép cộng phân số thành phép tính số nguyên cực nhanh.`,
      applicationsHtml: `<b>• Kỹ thuật Thủy lợi &amp; Điều tiết Hồ chứa Thủy điện:</b> Tính toán chính xác thời gian dâng mực nước an toàn khi đồng thời có dòng lũ đổ về hồ (vòi cấp) và mở các cửa đập tràn phát điện (vòi xả).<br/><b>• Kiến trúc Vi xử lý Đa nhân &amp; Điện toán Phân tán:</b> Tính tốc độ hoàn thành lô dữ liệu khi phân chia luồng công việc song song trên các cụm GPU/CPU khác tốc độ xung nhịp.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Hai vòi cùng cấp vào bể cạn):</b> <span class="m-inline">T<sub>chung</sub> = 1 ÷ (${frac('1', 'T<sub>A</sub>')} + ${frac('1', 'T<sub>B</sub>')}) = ${frac('T<sub>A</sub> × T<sub>B</sub>', 'T<sub>A</sub> + T<sub>B</sub>')}</span> (luôn nhỏ hơn thời gian của vòi nhanh nhất!).`,
        2: `<b>Công thức Đề 2 (Làm chung k ngày rồi một đội làm riêng d ngày):</b> Phần việc còn lại sau chặng chung là <span class="m-inline">1 − ${frac('k', 'T<sub>chung</sub>')}</span>; năng suất riêng đội ở lại là <span class="m-inline">r<sub>II</sub> = (1 − ${frac('k', 'T<sub>chung</sub>')}) ÷ d</span>.`,
        3: `<b>Công thức Đề 3 (Hệ kết hợp vòi bơm và vòi xả đáy):</b> Lưu lượng tích lũy ròng mỗi giờ <span class="m-inline">r = ${frac('1', 'T<sub>A</sub>')} + ${frac('1', 'T<sub>B</sub>')} − ${frac('1', 'T<sub>xả</sub>')}</span> (khi <code>r &gt; 0</code> thì thời gian đầy bể là <code>1 / r</code>).`,
        4: `<b>Công thức Đề 4 (Hệ đối xứng 3 cặp A+B, B+C, C+A):</b> Cộng 3 năng suất cặp rồi <b>chia đôi</b>: <span class="m-inline">r<sub>A</sub> + r<sub>B</sub> + r<sub>C</sub> = ${frac('1', '2')} × (${frac('1', 'T<sub>AB</sub>')} + ${frac('1', 'T<sub>BC</sub>')} + ${frac('1', 'T<sub>CA</sub>')})</span> (chú ý đổi đơn vị giờ ↔ phút!).`
      }
    },

    120: {
      name: 'Động Học Hai Kim Đồng Hồ & Chuyển Động Đuổi Nhau Trên Đường Tròn Khép Kín',
      formulaHtml: `α = |30° × H − 5.5° × M| &nbsp;;&nbsp; t<sub>đuổi kịp</sub> = ${frac('ΔS<sub>0</sub>', 'v<sub>1</sub> − v<sub>2</sub>')} &nbsp;;&nbsp; T<sub>1 vòng</sub> = ${frac('C', 'v<sub>1</sub> − v<sub>2</sub>')}`,
      symbolsHtml: `<code>H</code> là số giờ (<code>0 ≤ H &lt; 12</code>), <code>M</code> là số phút; vận tốc góc kim phút là <code>6°/phút</code>, kim giờ là <code>0.5°/phút</code>, hiệu vận tốc góc là <code>5.5° = (11/2)°/phút</code>; <code>C</code> là chu vi đường đua tròn; <span class="m-inline">v<sub>1</sub> &gt; v<sub>2</sub></span> là hai vận tốc chạy cùng chiều.`,
      operationHtml: `<b>Bản chất phép tính:</b> Mặt đồng hồ và sân vận động hình tròn đều là mô hình <b>chuyển động tương đối trên vòng khép kín</b>. Nếu đứng trên hệ quy chiếu gắn với vật đi chậm (<span class="m-inline">v<sub>2</sub></span>), vật đi nhanh (<span class="m-inline">v<sub>1</sub></span>) chuyển động với vận tốc tương đối <span class="m-inline">v<sub>1</sub> − v<sub>2</sub></span> (khi cùng chiều) hoặc <span class="m-inline">v<sub>1</sub> + v<sub>2</sub></span> (khi ngược chiều). Lưu ý: nếu hiệu góc <code>α &gt; 180°</code> thì góc nhỏ hơn giữa hai kim là <code>360° − α</code>!`,
      applicationsHtml: `<b>• Định vị Vệ tinh GPS &amp; Cơ học Thiên thể:</b> Dự báo chính xác chu kỳ giao hội của các vệ tinh quỹ đạo tầm thấp (LEO) và thời điểm phóng tàu vũ trụ đón đầu hành tinh.<br/><b>• Cơ khí Bánh răng Hộp số &amp; Đồng hồ Cơ học:</b> Thiết kế tỉ số truyền bánh răng <code>12 : 1</code> đồng trục và tính toán tần suất trùng pha trong động cơ quay tốc độ cao.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Góc nhỏ hơn lúc H giờ M phút):</b> Tính <span class="m-inline">Δ = |30° × H − 5.5° × M|</span>; góc nhỏ hơn tạo bởi hai kim là <span class="m-inline">min(Δ, 360° − Δ)</span>.`,
        2: `<b>Công thức Đề 2 (Thời gian đuổi kịp trùng khít từ H giờ đúng):</b> Khoảng cách góc ban đầu <code>30° × H</code> chia cho hiệu vận tốc <code>(11/2)°/phút</code> cho <span class="m-inline">t = ${frac('60 × H', '11')}</span> (phút).`,
        3: `<b>Công thức Đề 3 (Đếm sự kiện góc trên khoảng thời gian lớn):</b> Số vòng quay tương đối bằng hiệu số vòng hai kim <span class="m-inline">N<sub>rel</sub> = N<sub>phút</sub> − N<sub>giờ</sub></span>; mỗi vòng tương đối đi qua góc vuông <code>90°</code> đúng <code>2</code> lần (tại <code>90°</code> và <code>270°</code>).`,
        4: `<b>Công thức Đề 4 (Vượt hơn 1 vòng trên đường đua tròn cùng vạch xuất phát):</b> Chạy cùng chiều vượt hơn đúng <code>1</code> vòng lần đầu khi <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = C ⇔ t = ${frac('C', 'v<sub>1</sub> − v<sub>2</sub>')}</span>.`
      }
    },

    121: {
      name: 'Diện Tích Hình Quạt, Cắt Ghép Bù Trừ Cung Tròn, Trăng Hippocrates & Lăn Đường Tròn',
      formulaHtml: `S<sub>quạt</sub> = ${frac('α°', '360°')} × πR<sup>2</sup> &nbsp;;&nbsp; S(A ∩ B) = S(A) + S(B) − S(A ∪ B) &nbsp;;&nbsp; N<sub>lăn ngoài</sub> = ${frac('R + r', 'r')} = ${frac('R', 'r')} + 1`,
      symbolsHtml: `<code>R, r</code> là bán kính đường tròn; <code>α°</code> là số đo góc ở tâm của hình quạt; <code>π ≈ 3.14</code> là hằng số tỉ số chu vi trên đường kính; <span class="m-inline">N<sub>lăn ngoài</sub></span> là số vòng tự quay quanh tâm của hình tròn bán kính <code>r</code> khi lăn không trượt một vòng khép kín quanh mép ngoài hình tròn cố định bán kính <code>R</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Các miền phẳng giới hạn bởi cung tròn (chiếc lá, cánh hoa, trăng khuyết) không tính trực tiếp mà luôn tách thành <b>tổ hợp cộng – trừ của các hình quạt tròn và tam giác / tứ giác</b>. Với bài toán hình tròn nhỏ lăn quanh hình tròn lớn, tuyệt đối không lấy tỉ số hai chu vi mà phải tính <b>chu vi quỹ đạo của TÂM hình tròn lăn</b> (<code>2π(R + r)</code> khi lăn ngoài, hoặc <code>2π(R − r)</code> khi lăn trong) chia cho <code>2πr</code>!`,
      applicationsHtml: `<b>• Cơ khí Bánh răng Hành tinh (Planetary Gearboxes):</b> Công thức quay cộng thêm <code>(R / r) ± 1</code> là định luật nền tảng thiết kế hộp số tự động ô tô, tua-bin gió và khớp tay robot công nghiệp.<br/><b>• Kiến trúc Vòm &amp; Đồ họa Vector (SVG / CAD):</b> Phép toán bù trừ các cung tròn (Boolean Path Operations) dùng để dựng logo chuẩn tỷ lệ vàng, cửa sổ hoa hồng Gothic và bản vẽ quy hoạch vùng phủ sóng trạm phát.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Miền chiếc lá trong hình vuông cạnh a):</b> Giao của hai quạt góc <code>90°</code> đối đỉnh có diện tích <span class="m-inline">S<sub>lá</sub> = 2 × (${frac('1', '4')}πa<sup>2</sup>) − a<sup>2</sup> = (${frac('π', '2')} − 1)a<sup>2</sup></span>.`,
        2: `<b>Công thức Đề 2 (Dây buộc dài L gập quanh góc ngoài đa giác kín):</b> Cộng quạt chính góc ngoài với các quạt phụ góc <code>90°</code> có bán kính bằng phần dây thừa <span class="m-inline">R<sub>phụ</sub> = L − cạnh tường</span> (chỉ xuất hiện khi <code>L &gt; cạnh tường</code>).`,
        3: `<b>Công thức Đề 3 (Định lý hai trăng khuyết Hippocrates):</b> Trên mọi tam giác vuông hai cạnh góc vuông <code>a, b</code> cạnh huyền <code>c</code>, nhờ <span class="m-inline">a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></span> nên tổng hai nửa tròn nhỏ bằng đúng nửa tròn lớn, suy ra <span class="m-inline">S<sub>hai trăng</sub> = S<sub>tam giác</sub> = ${frac('a × b', '2')}</span>.`,
        4: `<b>Công thức Đề 4 (Định lý lăn không trượt quanh đường tròn cố định):</b> Tâm đồng xu nhỏ cách tâm đồng xu lớn <code>R + r</code> nên đi quãng đường <code>2π(R + r)</code>, tự quay <span class="m-inline">${frac('2π(R + r)', '2πr')} = ${frac('R', 'r')} + 1</span> vòng.`
      }
    },

    122: {
      name: 'Tìm Kiếm Nhị Phân Chia Đôi (Binary Search) & Bất Biến Chu Kỳ Trạng Thái Robot Lưới',
      formulaHtml: `2<sup>k−1</sup> &lt; N ≤ 2<sup>k</sup> ⟺ k<sub>min</sub> = ⌈log<sub>2</sub> N⌉ &nbsp;;&nbsp; mid = ⌊${frac('L + R', '2')}⌋ &nbsp;;&nbsp; Trạng thái(n) = Trạng thái(n mod T)`,
      symbolsHtml: `<code>N</code> là số lượng phần tử trong miền tìm kiếm đã sắp xếp thứ tự; <code>k<sub>min</sub></code> là số câu hỏi Đúng/Sai ít nhất cần dùng trong trường hợp xấu nhất; <code>L, R</code> là chỉ số biên trái và biên phải hiện tại; <code>⌊x⌋</code> là phần nguyên dưới, <code>⌈x⌉</code> là phần nguyên trên; <code>T</code> là chu kỳ lặp lại cả tọa độ lẫn hướng nhìn của Robot.`,
      operationHtml: `<b>Bản chất phép tính:</b> Mỗi câu hỏi nhị phân (Đúng/Sai) chỉ cung cấp tối đa <code>1</code> bit thông tin (chia đôi số nhánh lá), nên để tách rời <code>N</code> khả năng trong trường hợp xấu nhất bắt buộc phải có <span class="m-inline">2<sup>k</sup> ≥ N</span>. Còn khi mô phỏng Robot lặp lại một chuỗi lệnh hàng nghìn lần trên lưới tọa độ, hãy luôn ghi nhận cặp trạng thái <code>(x, y, Hướng)</code>: nếu góc quay ròng mỗi chu trình là <code>0°</code> thì độ dời nhân tuyến tính; nếu góc quay ròng là <code>±90°</code> thì sau đúng <code>T = 4</code> chu trình Robot sẽ khép kín quỹ đạo về lại gốc <code>(0, 0)</code>!`,
      applicationsHtml: `<b>• Cơ sở Dữ liệu &amp; Máy tìm kiếm (Google / SQL B-Tree Index):</b> Tìm kiếm chia đôi giúp tra cứu một bản ghi trong hàng tỷ dòng dữ liệu chỉ mất khoảng <code>30</code> phép so sánh thay vì quét tuần tự hàng tỷ bước.<br/><b>• Điều hướng Robot Tự hành &amp; Đồ họa Rùa (Logo / Scratch):</b> Phân tích bất biến hướng và chu kỳ ma trận xoay giúp dự báo chính xác vùng hoạt động và phát hiện kẹt vòng lặp của robot hút bụi, drone tự hành.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Số câu hỏi Đúng/Sai tối ưu trường hợp xấu nhất):</b> Tìm số mũ nguyên nhỏ nhất <code>k</code> thỏa mãn <span class="m-inline">2<sup>k</sup> ≥ N</span> (vì <span class="m-inline">2<sup>k−1</sup> &lt; N</span> không đủ nhánh lá theo Nguyên lý Dirichlet!).`,
        2: `<b>Công thức Đề 2 (Truy vết chuẩn Tìm kiếm nhị phân mảng 0..N−1):</b> Lặp với <span class="m-inline">mid = ⌊(L + R) / 2⌋</span>: nếu <code>A[mid] &lt; X</code> gán <code>L = mid + 1</code>; nếu <code>A[mid] &gt; X</code> gán <code>R = mid − 1</code>; đếm cả lần so sánh cuối khi <code>A[mid] == X</code>.`,
        3: `<b>Công thức Đề 3 (Robot bảo toàn hướng nhìn Δθ ≡ 0° mod 360°):</b> Khi hướng cuối chu trình trùng hướng đầu chu trình, độ dời mỗi lần lặp <code>(Δx, Δy)</code> là hằng số ⇒ sau <code>n</code> lần lặp: <span class="m-inline">(x<sub>n</sub>, y<sub>n</sub>) = (x<sub>0</sub> + n·Δx, y<sub>0</sub> + n·Δy)</span>.`,
        4: `<b>Công thức Đề 4 (Robot xoay ròng ±90° sau mỗi chu trình):</b> Bốn vectơ độ dời liên tiếp xoay <code>90°</code> luôn tự triệt tiêu <span class="m-inline">v<sub>1</sub> + v<sub>2</sub> + v<sub>3</sub> + v<sub>4</sub> = (0, 0)</span> (chu kỳ <code>T = 4</code>) ⇒ chỉ cần xét số dư <code>r = n mod 4</code>!`
      }
    }
  };

  window.EXPANSION_GRADE_6 = EXPANSION_GRADE_6;
  window.EXPANSION_FORMULAS_G6 = EXPANSION_FORMULAS_G6;
  window.FORMULA_ENCYCLOPEDIA_V22 = window.FORMULA_ENCYCLOPEDIA_V22 || {};
  Object.assign(window.FORMULA_ENCYCLOPEDIA_V22, EXPANSION_FORMULAS_G6);
})();
