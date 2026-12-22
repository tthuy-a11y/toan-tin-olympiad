/* ==========================================================================
   V30 — GRADE 9 EXPANSION PROBLEM DATABASE & FORMULA ENCYCLOPEDIA (7 ARCHETYPES: 417..423)
   28 Chuyên đề & Biến thể Tuyển sinh vào 10 Chuyên Toán – Chuyên Tin / AMC 10 / AIME / JBMO
   • Tuân thủ 100% chuẩn ký hiệu Toán học HTML/Unicode (Zero Raw LaTeX / Zero ASCII Math)
   • Đầy đủ điều kiện xác định (ĐKXĐ), biệt thức Δ Viète, kiểm chứng nghiệm ngoại lai & Bẫy kinh điển
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.EXPANSION_GRADE_9 = [
    // ========================================================================
    // ID 417 — PHƯƠNG TRÌNH VÔ TỈ (CĂN THỨC): ẨN PHỤ, LIÊN HỢP & ĐÁNH GIÁ
    // ========================================================================
    {
      id: 417,
      code: 'L9 • CĐ 17',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'alg',
      curriculumRank: 4.2,
      traditions: ['vn', 'us', 'ru_eu'],
      stars: 4,
      exam: 'Đề Vào 10 Chuyên Toán (Đặt ẩn phụ căn thức)',
      topic: 'Phương trình Vô tỉ (Căn thức): Ẩn phụ, Liên hợp & Đánh giá',
      shortTitle: 'Phương Trình Vô Tỉ (Căn Thức Chuyên)',
      title: 'Lớp 9 – Chuyên đề 417 (Đại số Chuyên): Phương Trình Vô Tỉ — Đặt Ẩn Phụ, Nhân Liên Hợp & Đánh Giá Điểm Rơi',
      vizId: 'g9_radical_equations',
      vizTitle: 'Đồ Thị Căn Thức, Miền Xác Định ĐKXĐ & Loại Nghiệm Ngoại Lai',
      vizGuideHtml: 'Trượt biến số <code>x</code> trên trục thực để quan sát biểu thức dưới căn <code>x² − 2x + 5 = (x − 1)² + 4 ≥ 4</code> luôn dương và hai giao điểm đối xứng qua trục <code>x = 1</code>.',
      statementHtml: `
        <p>Cho phương trình vô tỉ (chứa căn bậc hai) trên tập số thực:</p>
        <div class="math-block">x<sup>2</sup> − 2x + 3√(x<sup>2</sup> − 2x + 5) = 13</div>
        <p><b>Câu hỏi:</b> Tính <b>tích tất cả các nghiệm thực</b> của phương trình đã cho.</p>
      `,
      answerPlaceholder: 'Nhập tích các nghiệm thực (ví dụ: -4)...',
      acceptedAnswers: ['-4', '−4'],
      hints: [
        'Quan sát cụm đa thức bên ngoài căn <code>x² − 2x</code> và cụm dưới dấu căn <code>x² − 2x + 5</code>: chúng chỉ lệch nhau đúng hằng số <code>5</code>!',
        'Đặt ẩn phụ <code>t = √(x² − 2x + 5)</code>. Chú ý <code>x² − 2x + 5 = (x − 1)² + 4 ≥ 4</code> nên điều kiện chặt của ẩn phụ là <code>t ≥ 2</code>, đồng thời <code>x² − 2x = t² − 5</code>.',
        'Giải phương trình bậc hai <code>t² + 3t − 18 = 0</code>, chọn nghiệm <code>t ≥ 2</code> rồi đưa về phương trình bậc hai theo <code>x</code>, kiểm tra <code>Δ &gt; 0</code> và dùng định lý Viète tính tích <code>x₁ · x₂</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đặt <code>t = √(x² − 2x + 5) ≥ 2</code> thì phần ngoài căn trở thành <code>x² − 2x = t² − 5</code>. Giải tìm <code>t</code> rồi kiểm tra <code>Δ &gt; 0</code> trước khi dùng định lý Viète tính tích các nghiệm!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Phương trình vô tỉ</i> là phương trình có chứa ẩn số nằm dưới dấu căn thức. Khi giải phương trình chứa căn bậc hai <code>√A</code>, chốt chặn sống còn đầu tiên là <i>Điều kiện xác định (ĐKXĐ)</i> <code>A ≥ 0</code> và tính không âm của căn số học <code>√A ≥ 0</code>. Nếu bình phương hai vế mà không kiểm soát dấu, ta rất dễ sinh ra <i>nghiệm ngoại lai</i> (nghiệm giả thỏa mãn phương trình đã bình phương nhưng làm sai dấu phương trình gốc).</li>
          <li><b>Câu hỏi mở đường:</b> Nếu chuyển <code>x² − 2x</code> sang vế phải thành <code>3√(x² − 2x + 5) = 13 − x² + 2x</code> rồi bình phương hai vế ngay, ta sẽ đụng phải một phương trình bậc bốn cồng kềnh rất khó phân tích thành nhân tử trong phòng thi.</li>
          <li><b>Chìa khóa mở bài toán:</b> Cả phần ngoài căn (<code>x² − 2x</code>) lẫn phần trong căn (<code>x² − 2x + 5</code>) đều xoay quanh cùng một lõi bậc hai! Chỉ cần đặt <code>t = √(x² − 2x + 5)</code> kèm điều kiện chặn miền chặt <code>t ≥ 2</code>, toàn bộ căn thức lập tức biến thành phương trình bậc hai quen thuộc theo <code>t</code>!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Quên điều kiện t ≥ 0 (nhận cả t = −6) rồi dùng Viète trên phương trình vô nghiệm!</div>Nếu học sinh không đặt điều kiện <code>t ≥ 2</code> (hoặc tối thiểu <code>t ≥ 0</code>) cho căn số học, các em sẽ giữ lại cả nhánh giả <code>t = −6</code>, bình phương giả tạo ra phương trình thứ hai <code>x² − 2x + 5 = 36 ⇔ x² − 2x − 31 = 0</code> (tích hai nghiệm giả là <code>−31</code>) rồi lấy <code>(−4) × (−31) = 124</code> — sai hoàn toàn bản chất căn bậc hai số học! Ngược lại, ở nhánh đúng <code>t = 3</code>, bắt buộc phải kiểm tra <code>Δ' = 5 &gt; 0</code> để chắc chắn phương trình có nghiệm thực trước khi trích tích Viète <code>c/a = −4</code>.`,
      mindsetHtml: `
        <p>• <b>Nguyên tắc Đồng bộ Lõi Đa thức:</b> Khi gặp dạng <code>a·f(x) + b·√(f(x) + c) = d</code>, tuyệt đối không bình phương trực tiếp nâng bậc lên 4; hãy đặt <code>t = √(f(x) + c)</code> và tìm <b>cận dưới chặt nhất</b> của <code>t</code> thông qua hằng đẳng thức bình phương để loại sớm các nhánh vô nghiệm.</p>
        <p>• <b>Liên hệ Tin học &amp; Giải tích số:</b> Kỹ thuật đặt ẩn phụ chính là phép <i>nén biểu thức con chung (Common Subexpression Elimination — CSE)</i> trong trình biên dịch giúp giảm độ phức tạp đại số từ bậc 4 xuống hai bài toán bậc 2 nối tiếp nhau.</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>−4</b>. Đặt <code>t = √(x<sup>2</sup> − 2x + 5) ≥ 2</code> đưa phương trình về <code>t<sup>2</sup> + 3t − 18 = 0</code>, chọn duy nhất <code>t = 3</code> để thu được <code>x<sup>2</sup> − 2x − 4 = 0</code> (<code>Δ' = 5 &gt; 0</code>), cho hai nghiệm thực <code>1 ± √5</code> có tích bằng <code>−4</code>.`,
      answerCalcHtml: `Từ <code>t = √(x<sup>2</sup> − 2x + 5) ≥ 2</code> ta có <code>(t − 3)(t + 6) = 0 ⇒ t = 3</code>. Suy ra <code>x<sup>2</sup> − 2x − 4 = 0</code> có <code>Δ' = 5 &gt; 0</code>, theo Viète tích hai nghiệm thực là <code>x<sub>1</sub>x<sub>2</sub> = −4</code>.`,
      answerVerifyHtml: `Thử lại hai nghiệm <code>x = 1 ± √5</code> vào đề gốc: khi đó <code>x<sup>2</sup> − 2x = (x − 1)<sup>2</sup> − 1 = 5 − 1 = 4</code>, vế trái bằng <code>4 + 3√(4 + 5) = 4 + 9 = 13</code>, khớp tuyệt đối vế phải.`,
      solutions: [
        {
          tab: 'Cách 1: Đặt ẩn phụ chặn miền chặt ★',
          title: 'Đặt ẩn phụ t = √(x² − 2x + 5) ≥ 2 kết hợp kiểm định Δ và định lý Viète',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập Điều kiện xác định ĐKXĐ &amp; Chặn miền chặt cho căn thức):</b> Trước khi biến đổi bất kỳ phương trình vô tỉ nào, ta kiểm tra biểu thức dưới dấu căn bậc hai bằng cách tách hằng đẳng thức bình phương của một hiệu:</p>
            <div class="math-block">x<sup>2</sup> − 2x + 5 = (x<sup>2</sup> − 2x + 1) + 4 = (x − 1)<sup>2</sup> + 4</div>
            <ul>
              <li>Vì <code>(x − 1)<sup>2</sup> ≥ 0</code> với mọi số thực <code>x ∈ ℝ</code>, nên <code>x<sup>2</sup> − 2x + 5 ≥ 4 &gt; 0</code> với mọi <code>x ∈ ℝ</code>. Do đó phương trình có tập xác định là toàn bộ trục số thực <code>D = ℝ</code>.</li>
              <li>Đặt ẩn phụ <code>t = √(x<sup>2</sup> − 2x + 5)</code>. Từ đánh giá <code>x<sup>2</sup> − 2x + 5 ≥ 4</code>, lấy căn bậc hai số học hai vế ta thu được điều kiện chặn miền chặt của ẩn phụ là <code>t ≥ √4 = 2</code> (chặt hơn hẳn điều kiện thông thường <code>t ≥ 0</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Tập xác định là <code>x ∈ ℝ</code> và ẩn phụ <code>t = √(x<sup>2</sup> − 2x + 5)</code> thỏa mãn điều kiện bắt buộc <code>t ≥ 2</code>.</p>

            <p><b>Bước 2 (Biểu diễn phần đa thức ngoài căn theo <code>t</code> và giải phương trình bậc hai ẩn <code>t</code>):</b> Bình phương hai vế của phép đặt <code>t = √(x<sup>2</sup> − 2x + 5)</code> (tương đương vì <code>t ≥ 2 &gt; 0</code>), ta được <code>t<sup>2</sup> = x<sup>2</sup> − 2x + 5</code>, rút ra cụm đa thức ngoài căn là <code>x<sup>2</sup> − 2x = t<sup>2</sup> − 5</code>. Thay trực tiếp vào phương trình ban đầu:</p>
            <div class="math-block">(t<sup>2</sup> − 5) + 3t = 13 &nbsp;⇔&nbsp; t<sup>2</sup> + 3t − 18 = 0 &nbsp;⇔&nbsp; (t − 3)(t + 6) = 0</div>
            <ul>
              <li>Trường hợp <code>t + 6 = 0 ⇔ t = −6</code>: bị <b>loại ngay</b> vì vi phạm điều kiện <code>t ≥ 2</code> (căn bậc hai số học không bao giờ nhận giá trị âm).</li>
              <li>Trường hợp <code>t − 3 = 0 ⇔ t = 3</code>: vì <code>3 ≥ 2</code> nên giá trị <code>t = 3</code> hoàn toàn <b>thỏa mãn</b> điều kiện chặn miền!</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Phương trình ẩn phụ chỉ có duy nhất một giá trị hợp lệ là <code>t = 3</code>.</p>

            <p><b>Bước 3 (Trả về biến <code>x</code>, kiểm tra biệt thức <code>Δ'</code> và tính tích các nghiệm thực):</b> Thay <code>t = 3</code> trở lại biểu thức đặt ẩn phụ ban đầu, vì hai vế đều dương nên phép bình phương là phép biến đổi tương đương:</p>
            <div class="math-block">√(x<sup>2</sup> − 2x + 5) = 3 &nbsp;⇔&nbsp; x<sup>2</sup> − 2x + 5 = 9 &nbsp;⇔&nbsp; x<sup>2</sup> − 2x − 4 = 0</div>
            <ul>
              <li>Trước khi áp dụng định lý Viète, ta bắt buộc kiểm tra sự tồn tại nghiệm thực qua biệt thức thu gọn: <code>Δ' = (−1)<sup>2</sup> − 1 · (−4) = 1 + 4 = 5 &gt; 0</code>.</li>
              <li>Vì <code>Δ' = 5 &gt; 0</code>, phương trình chắc chắn có đúng hai nghiệm thực phân biệt là <code>x<sub>1</sub> = 1 − √5</code> và <code>x<sub>2</sub> = 1 + √5</code> (đều thuộc tập xác định <code>D = ℝ</code>).</li>
              <li>Theo hệ thức Viète cho phương trình bậc hai <code>ax<sup>2</sup> + bx + c = 0</code>, tích hai nghiệm thực bằng <code>x<sub>1</sub> · x<sub>2</sub> = ${frac('c', 'a')} = ${frac('−4', '1')} = −4</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Phương trình gốc có đúng hai nghiệm thực phân biệt <code>1 − √5</code> và <code>1 + √5</code>, với tích hai nghiệm bằng <code>−4</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng tuyệt đối không có sai sót dấu, ta thay trực tiếp cả hai nghiệm <code>x = 1 ± √5</code> vào phương trình gốc. Với <code>x = 1 ± √5</code> thì <code>x − 1 = ±√5 ⇒ (x − 1)<sup>2</sup> = 5</code>, suy ra <code>x<sup>2</sup> − 2x = (x − 1)<sup>2</sup> − 1 = 5 − 1 = 4</code> và biểu thức dưới căn là <code>x<sup>2</sup> − 2x + 5 = 4 + 5 = 9 &gt; 0</code> (thỏa ĐKXĐ). Thay vào vế trái đề bài: <code>4 + 3√9 = 4 + 3 · 3 = 13</code>, bằng đúng vế phải! Đồng thời nhân trực tiếp bằng hằng đẳng thức hiệu hai bình phương: <code>(1 − √5)(1 + √5) = 1<sup>2</sup> − (√5)<sup>2</sup> = 1 − 5 = −4</code>. Vậy tích tất cả các nghiệm thực của phương trình là <b>−4</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Phân tích nhân tử trực tiếp',
          title: 'Cộng bù hằng số 5 hai vế để phân tích thành tích trực tiếp trên biểu thức chứa căn',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra ĐKXĐ và cộng bù hằng số để đồng bộ hai hạng tử):</b> Ta có <code>x<sup>2</sup> − 2x + 5 = (x − 1)<sup>2</sup> + 4 ≥ 4 &gt; 0</code> nên ĐKXĐ là mọi <code>x ∈ ℝ</code>. Cộng thêm <code>5</code> vào cả hai vế của phương trình gốc rồi chuyển toàn bộ sang vế trái để xem <code>√(x<sup>2</sup> − 2x + 5)</code> như một biến nguyên khối:</p>
            <div class="math-block">(x<sup>2</sup> − 2x + 5) + 3√(x<sup>2</sup> − 2x + 5) − 18 = 0<br/>⇔ [√(x<sup>2</sup> − 2x + 5) − 3] · [√(x<sup>2</sup> − 2x + 5) + 6] = 0</div>
            <p><b>Bước 2 (Khử nhân tử luôn dương và giải phương trình bậc hai):</b> Vì <code>√(x<sup>2</sup> − 2x + 5) ≥ 2</code> với mọi <code>x ∈ ℝ</code>, thừa số thứ hai thỏa mãn <code>√(x<sup>2</sup> − 2x + 5) + 6 ≥ 8 &gt; 0</code> (khác không trên toàn trục thực). Do đó phương trình tương đương với:</p>
            <ul>
              <li><code>√(x<sup>2</sup> − 2x + 5) − 3 = 0 ⇔ √(x<sup>2</sup> − 2x + 5) = 3</code>.</li>
              <li>Bình phương hai vế không âm được <code>x<sup>2</sup> − 2x + 5 = 9 ⇔ (x − 1)<sup>2</sup> = 5 ⇔ x = 1 − √5</code> hoặc <code>x = 1 + √5</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhân trực tiếp hai nghiệm thực phân biệt vừa tìm được: <code>x<sub>1</sub> · x<sub>2</sub> = (1 − √5)(1 + √5) = 1 − 5 = −4</code>. Thử lại tại <code>(x − 1)<sup>2</sup> = 5</code> cho <code>x<sup>2</sup> − 2x = 4</code> và <code>4 + 3√9 = 13</code>, đối chiếu hoàn toàn trùng khớp với đáp số <b>−4</b> của Cách 1.</p>
          `
        },
        {
          tab: 'Cách 3: Nhân liên hợp & Tính đơn điệu',
          title: 'Đưa về biến đối xứng u = (x − 1)² ≥ 0 rồi nhân lượng liên hợp quanh điểm rơi u = 5',
          bodyHtml: `
            <p><b>Bước 1 (Đổi sang biến bình phương đối xứng và nhẩm điểm cân bằng):</b> Viết lại phương trình theo đại lượng <code>u = (x − 1)<sup>2</sup> ≥ 0</code>: vì <code>x<sup>2</sup> − 2x = (x − 1)<sup>2</sup> − 1 = u − 1</code> và <code>x<sup>2</sup> − 2x + 5 = u + 4 &gt; 0</code>, phương trình trở thành <code>u − 1 + 3√(u + 4) = 13 ⇔ (u − 5) + 3[√(u + 4) − 3] = 0</code> (nhẩm thấy <code>u = 5</code> làm cả hai cụm đồng thời triệt tiêu).</p>
            <p><b>Bước 2 (Nhân lượng liên hợp và đánh giá dấu nhân tử đi kèm):</b> Vì <code>u ≥ 0</code> nên mẫu liên hợp <code>√(u + 4) + 3 ≥ 2 + 3 = 5 &gt; 0</code> luôn khác không. Nhân và chia cụm căn với <code>√(u + 4) + 3</code>:</p>
            <div class="math-block">(u − 5) + ${frac('3(u + 4 − 9)', '√(u + 4) + 3')} = 0 &nbsp;⇔&nbsp; (u − 5) · [1 + ${frac('3', '√(u + 4) + 3')}] = 0</div>
            <ul>
              <li>Với mọi <code>u ≥ 0</code>, biểu thức trong ngoặc vuông là tổng của <code>1</code> và một phân thức dương nên luôn lớn hơn <code>1 &gt; 0</code> (bản chất hàm <code>g(u) = u − 1 + 3√(u + 4)</code> đồng biến nghiêm ngặt trên <code>[0, +∞)</code>).</li>
              <li>Suy ra nghiệm duy nhất theo <code>u</code> là <code>u = 5 &gt; 0</code>, tức <code>(x − 1)<sup>2</sup> = 5 ⇔ x<sup>2</sup> − 2x − 4 = 0</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương trình <code>x<sup>2</sup> − 2x − 4 = 0</code> có <code>Δ' = 5 &gt; 0</code> nên có đủ hai nghiệm thực phân biệt <code>1 ± √5</code>, tích bằng <code>−4</code>, kiểm chứng chéo khớp 100% với hai phương pháp đại số trên.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Chuyên KHTN & Chuyên Sư Phạm): Kỹ Thuật Nhân Liên Hợp Tách Căn Thức',
        exam: 'Chuyên KHTN & Chuyên Sư Phạm (Nhân liên hợp)',
        twistSummary: 'Hai căn bậc hai có biểu thức dưới căn khác hẳn nhau (x + 3 và 3x + 1) không thể đặt chung một ẩn phụ ⇒ Phải nhẩm nghiệm đẹp x = 1 rồi tách hằng số để nhân lượng liên hợp!',
        statementHtml: `
          <p>Xét phương trình vô tỉ chứa tổng hai căn thức độc lập:</p>
          <div class="math-block">√(x + 3) + √(3x + 1) = 4x</div>
          <p><b>Câu hỏi:</b> Tìm <b>nghiệm thực duy nhất</b> của phương trình trên.</p>
        `,
        answerPlaceholder: 'Nhập nghiệm thực x (ví dụ: 1)...',
        acceptedAnswers: ['1', 'x = 1'],
        hints: [
          'Trước hết tìm ĐKXĐ <code>x ≥ −1/3</code> và nhận xét vế trái là tổng hai căn không âm (không đồng thời bằng 0) nên vế phải <code>4x &gt; 0 ⇒ x &gt; 0</code>!',
          'Thử giá trị nguyên dương đầu tiên <code>x = 1</code>: khi đó <code>√(1 + 3) = 2</code>, <code>√(3 + 1) = 2</code> và <code>4 · 1 = 4</code>! Hãy tách <code>4 = 2 + 2</code> để ghép từng căn với giá trị <code>2</code> của nó.',
          'Chuyển vế viết <code>4(x − 1) − [√(x + 3) − 2] − [√(3x + 1) − 2] = 0</code>, nhân liên hợp rút nhân tử chung <code>(x − 1)</code> và đánh giá phần ngoặc vuông luôn dương trên toàn miền xác định!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Nhẩm được <code>x = 1</code> cho <code>√4 + √4 = 2 + 2 = 4</code>. Hãy biến đổi phương trình về dạng <code>4(x − 1) − [√(x + 3) − 2] − [√(3x + 1) − 2] = 0</code> rồi nhân lượng liên hợp!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Lượng liên hợp</i> của hiệu <code>√A − B</code> (với <code>A ≥ 0, B &gt; 0</code>) là tổng dương <code>√A + B</code>. Dựa trên hằng đẳng thức hiệu hai bình phương <code>(√A − B)(√A + B) = A − B²</code>, ta có phép biến đổi thần kỳ <code>√A − B = (A − B²) / (√A + B)</code> giúp tháo bỏ dấu căn ở tử số để làm lộ nhân tử chung <code>(x − x₀)</code> mà không cần bình phương toàn phương trình!</li>
            <li><b>Câu hỏi mở đường:</b> Ở bài này hai căn <code>√(x + 3)</code> và <code>√(3x + 1)</code> lệch hệ số của <code>x</code>, không có chung lõi đa thức để đặt một ẩn phụ như Đề 1. Nếu bình phương hai vế hai lần liên tiếp, phương trình bậc 4 sinh ra rất dễ kéo theo nghiệm ngoại lai âm.</li>
            <li><b>Chìa khóa mở bài toán:</b> Nhẩm thấy tại <code>x = 1</code>, căn thứ nhất bằng <code>2</code>, căn thứ hai cũng bằng <code>2</code>, và vế phải <code>4x</code> bằng <code>4</code>! Tách <code>4x − 4 = 4(x − 1)</code> và ghép mỗi căn với số <code>2</code> để nhân liên hợp, ta rút được nhân tử <code>(x − 1)</code> đi kèm một biểu thức dương tuyệt đối!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>1</b> (tức <code>x = 1</code>). Trên miền xác định <code>x ≥ −${frac('1', '3')}</code>, nhân lượng liên hợp quanh giá trị <code>2</code> đưa phương trình về <code>(x − 1)[4 − ${frac('1', '√(x + 3) + 2')} − ${frac('3', '√(3x + 1) + 2')}] = 0</code>, trong đó ngoặc vuông luôn <code>≥ 2 &gt; 0</code> nên có nghiệm duy nhất <code>x = 1</code>.`,
        answerCalcHtml: `Nhân liên hợp được <code>(x − 1)[4 − ${frac('1', '√(x + 3) + 2')} − ${frac('3', '√(3x + 1) + 2')}] = 0</code>. Vì mỗi mẫu liên hợp <code>≥ 2</code> nên ngoặc vuông <code>≥ 4 − ${frac('1', '2')} − ${frac('3', '2')} = 2 &gt; 0</code>, suy ra <code>x = 1</code>.`,
        answerVerifyHtml: `Thử lại <code>x = 1</code> (thỏa ĐKXĐ <code>x ≥ −${frac('1', '3')}</code>) vào phương trình gốc: vế trái <code>√(1 + 3) + √(3 · 1 + 1) = 2 + 2 = 4</code>, vế phải <code>4 · 1 = 4</code>, hai vế khớp tuyệt đối.`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập Điều kiện xác định ĐKXĐ và thu hẹp miền dấu của nghiệm):</b> Để cả hai căn bậc hai trong phương trình có nghĩa trên tập số thực, biểu thức dưới mỗi dấu căn phải không âm:</p>
          <ul>
            <li>Điều kiện căn thứ nhất: <code>x + 3 ≥ 0 ⇔ x ≥ −3</code>.</li>
            <li>Điều kiện căn thứ hai: <code>3x + 1 ≥ 0 ⇔ x ≥ −${frac('1', '3')}</code>.</li>
            <li>Kết hợp hai điều kiện, tập xác định của phương trình là <code>x ≥ −${frac('1', '3')}</code>. Hơn nữa, vì hai biểu thức <code>x + 3</code> và <code>3x + 1</code> không thể đồng thời bằng <code>0</code> nên vế trái luôn dương thực sự (<code>VT &gt; 0</code>), kéo theo vế phải <code>4x &gt; 0 ⇔ x &gt; 0</code> (giúp ta biết trước mọi nghiệm nếu có đều dương).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Điều kiện xác định của phương trình là <code>x ≥ −${frac('1', '3')}</code> (và mọi nghiệm thực đều phải nằm trong miền <code>x &gt; 0</code>).</p>

          <p><b>Bước 2 (Nhẩm nghiệm chuẩn và ghép hằng số để nhân lượng liên hợp):</b> Thử tại <code>x = 1</code>, ta thấy <code>√(1 + 3) = 2</code>, <code>√(3 · 1 + 1) = 2</code> và vế phải <code>4 · 1 = 4 = 2 + 2</code>. Ta trừ hai vế và cộng trừ bù hai hằng số <code>2</code> để tạo hai hiệu liên hợp triệt tiêu đồng thời tại <code>x = 1</code>:</p>
          <div class="math-block">4x − √(x + 3) − √(3x + 1) = 0<br/>⇔ 4(x − 1) − [√(x + 3) − 2] − [√(3x + 1) − 2] = 0</div>
          <ul>
            <li>Với mọi <code>x ≥ −${frac('1', '3')}</code>, hai mẫu số liên hợp là <code>√(x + 3) + 2 ≥ 2 &gt; 0</code> và <code>√(3x + 1) + 2 ≥ 2 &gt; 0</code> đều dương tuyệt đối (không bao giờ bằng <code>0</code>).</li>
            <li>Áp dụng hằng đẳng thức <code>√A − 2 = ${frac('A − 4', '√A + 2')}</code> cho từng ngoặc vuông: <code>√(x + 3) − 2 = ${frac('(x + 3) − 4', '√(x + 3) + 2')} = ${frac('x − 1', '√(x + 3) + 2')}</code> và <code>√(3x + 1) − 2 = ${frac('(3x + 1) − 4', '√(3x + 1) + 2')} = ${frac('3(x − 1)', '√(3x + 1) + 2')}</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Đặt nhân tử chung <code>(x − 1)</code> ra ngoài, phương trình tương đương với <code>(x − 1) · [4 − ${frac('1', '√(x + 3) + 2')} − ${frac('3', '√(3x + 1) + 2')}] = 0</code>.</p>

          <p><b>Bước 3 (Đánh giá chặt dấu của nhân tử phụ để chứng minh tính duy nhất):</b> Ký hiệu biểu thức trong ngoặc vuông là <code>B(x) = 4 − ${frac('1', '√(x + 3) + 2')} − ${frac('3', '√(3x + 1) + 2')}</code>. Với mọi <code>x ≥ −${frac('1', '3')}</code> thuộc tập xác định:</p>
          <ul>
            <li>Vì <code>√(x + 3) ≥ 0</code> nên mẫu số <code>√(x + 3) + 2 ≥ 2</code>, nghịch đảo cho <code>${frac('1', '√(x + 3) + 2')} ≤ ${frac('1', '2')}</code>.</li>
            <li>Vì <code>√(3x + 1) ≥ 0</code> nên mẫu số <code>√(3x + 1) + 2 ≥ 2</code>, suy ra <code>${frac('3', '√(3x + 1) + 2')} ≤ ${frac('3', '2')}</code>.</li>
            <li>Cộng hai đánh giá rồi lấy <code>4</code> trừ đi, ta có: <code>B(x) ≥ 4 − (${frac('1', '2')} + ${frac('3', '2')}) = 4 − 2 = 2 &gt; 0</code>. Như vậy <code>B(x) = 0</code> hoàn toàn vô nghiệm trên toàn bộ tập xác định!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Vì <code>B(x) ≥ 2 &gt; 0</code> với mọi <code>x ≥ −${frac('1', '3')}</code>, tích <code>(x − 1) · B(x) = 0</code> tương đương duy nhất <code>x − 1 = 0 ⇔ x = 1</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra giá trị <code>x = 1</code>: trước hết <code>1 ≥ −${frac('1', '3')}</code> thỏa mãn hoàn toàn ĐKXĐ. Thay <code>x = 1</code> vào vế trái của phương trình gốc ta có <code>√(1 + 3) + √(3 · 1 + 1) = √4 + √4 = 2 + 2 = 4</code>; vế phải bằng <code>4 · 1 = 4</code> (hai vế bằng nhau tuyệt đối). Vậy phương trình có nghiệm thực duy nhất là <b>1</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chặn chặt miền nghiệm dương <code>x &gt; ${frac('3', '8')}</code> từ đánh giá trực tiếp vế trái):</b> Với mọi <code>x ≥ −${frac('1', '3')}</code>, ta có <code>x + 3 ≥ ${frac('8', '3')} &gt; ${frac('9', '4')}</code> nên <code>√(x + 3) &gt; ${frac('3', '2')}</code>, kết hợp <code>√(3x + 1) ≥ 0</code> suy ra <code>4x = √(x + 3) + √(3x + 1) &gt; ${frac('3', '2')} ⇒ x &gt; ${frac('3', '8')}</code>. Trên miền <code>x &gt; ${frac('3', '8')}</code>, cả hai nhị thức bậc nhất <code>x + 1 &gt; ${frac('11', '8')} &gt; 0</code> và <code>3x − 1 &gt; ${frac('1', '8')} &gt; 0</code> đều dương!</p>
          <p><b>Bước 2 (Tách vế phải <code>4x = (x + 1) + (3x − 1)</code> để tạo liên hợp dương cho từng căn):</b> Vì tại <code>x = 1</code> hai nhị thức <code>x + 1</code> và <code>3x − 1</code> đều bằng <code>2</code> và khớp bậc nhân tử dưới căn (do <code>(x + 1)<sup>2</sup> − (x + 3) = x<sup>2</sup> + x − 2 = (x − 1)(x + 2)</code> và <code>(3x − 1)<sup>2</sup> − (3x + 1) = 9x(x − 1)</code>), ta viết lại phương trình thành:</p>
          <div class="math-block">[(x + 1) − √(x + 3)] + [(3x − 1) − √(3x + 1)] = 0<br/>⇔ (x − 1) · [${frac('x + 2', 'x + 1 + √(x + 3)')} + ${frac('9x', '3x − 1 + √(3x + 1)')}] = 0</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì mọi nghiệm phải thỏa mãn <code>x &gt; ${frac('3', '8')}</code>, tất cả tử số (<code>x + 2 &gt; 0</code>, <code>9x &gt; 0</code>) và mẫu số (<code>x + 1 + √(x + 3) &gt; 0</code>, <code>3x − 1 + √(3x + 1) &gt; 0</code>) trong ngoặc vuông đều dương thực sự! Suy ra ngoặc vuông luôn dương, phương trình có nghiệm thực duy nhất <code>x = 1</code>, khớp 100% với Cách 1.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chết người khi nhân liên hợp: Quên chứng minh mẫu liên hợp khác 0 và ngoặc phụ vô nghiệm!</div>Trong bài thi tự luận vào 10 Chuyên Toán, nếu học sinh chỉ rút nhân tử <code>(x − 1)</code> rồi kết luận vội <code>x = 1</code> mà bỏ qua việc chứng minh ngoặc phụ <code>B(x) &gt; 0</code>, bài làm sẽ mất tối thiểu một nửa số điểm! Ngoài ra, nếu tách sai hệ số (chẳng hạn ghép <code>2x − √(x + 3)</code> làm tử số <code>4x² − x − 3 = (x − 1)(4x + 3)</code> còn cụm kia không dương trên cả miền), việc chứng minh ngoặc phụ vô nghiệm sẽ bị kẹt cứng.`
      },
      exam3: {
        title: 'Đề 3 (Chuyên Hà Nội – Ams & PTNK): Đưa Về Tổng Hai Bình Phương & BĐT Điểm Rơi',
        exam: 'Chuyên Hà Nội – Ams & PTNK (Tổng hai bình phương)',
        twistSummary: 'Vế trái bậc nhất 2x + 6 vừa khít bằng tổng hai biểu thức dưới căn cộng hai hằng số chính phương: (x − 1) + 1 + (x + 2) + 4 ⇒ Gom thành A² + B² = 0!',
        statementHtml: `
          <p>Giải phương trình vô tỉ trên tập số thực:</p>
          <div class="math-block">2x + 6 = 2√(x − 1) + 4√(x + 2)</div>
          <p><b>Câu hỏi:</b> Tìm <b>nghiệm thực</b> của phương trình đã cho.</p>
        `,
        answerPlaceholder: 'Nhập nghiệm thực x (ví dụ: 2)...',
        acceptedAnswers: ['2', 'x = 2'],
        hints: [
          'Tìm điều kiện xác định trước: cả <code>x − 1 ≥ 0</code> và <code>x + 2 ≥ 0</code> cùng thỏa mãn khi <code>x ≥ 1</code>.',
          'Chuyển tất cả sang vế trái: <code>2x + 6 − 2√(x − 1) − 4√(x + 2) = 0</code>. Hãy tách <code>2x = (x − 1) + (x + 2) − 1</code> để tìm các hằng số ghép thành hằng đẳng thức <code>(√A − k)²</code>!',
          'Thật kỳ diệu: <code>[(x − 1) − 2√(x − 1) + 1] + [(x + 2) − 4√(x + 2) + 4]</code> có tổng phần đa thức đúng bằng <code>(x − 1 + 1) + (x + 2 + 4) = 2x + 6</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Với <code>x ≥ 1</code>, tách <code>2x + 6 = [(x − 1) + 1] + [(x + 2) + 4]</code> để gom toàn bộ phương trình về dạng tổng hai bình phương <code>[√(x − 1) − 1]² + [√(x + 2) − 2]² = 0</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên tập số thực, bình phương của mọi biểu thức luôn không âm: <code>A² ≥ 0</code> và <code>B² ≥ 0</code>. Do đó, tổng hai bình phương chỉ có thể bằng không khi cả hai cơ số <i>đồng thời bằng không</i>: <code>A² + B² = 0 ⇔ A = 0</code> và <code>B = 0</code>. Đây là phương pháp "khóa hai ổ khóa cùng lúc" giúp giải một phương trình nhưng thu được hai điều kiện độc lập!</li>
            <li><b>Câu hỏi mở đường:</b> Phương trình có hai căn thức khác nhau đi kèm biến <code>2x</code> ở ngoài; nếu chuyển một căn sang rồi bình phương hai lần sẽ tạo ra đa thức bậc 2 hoặc bậc 4 dài dòng dễ nhầm hệ số.</li>
            <li><b>Chìa khóa mở bài toán:</b> Nhìn hệ số trước hai căn là <code>2√(x − 1)</code> (cần đi với <code>(x − 1) + 1</code>) và <code>4√(x + 2)</code> (cần đi với <code>(x + 2) + 4</code>). Cộng thử hai nhóm đó lại: <code>(x − 1 + 1) + (x + 2 + 4) = x + x + 6 = 2x + 6</code> — trùng khít 100% với vế trái của đề bài!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>2</b> (tức <code>x = 2</code>). Với điều kiện xác định <code>x ≥ 1</code>, phương trình biến đổi tương đương thành tổng hai bình phương <code>[√(x − 1) − 1]<sup>2</sup> + [√(x + 2) − 2]<sup>2</sup> = 0</code>, buộc cả hai cơ số đồng thời bằng <code>0</code> tại duy nhất <code>x = 2</code>.`,
        answerCalcHtml: `Với ĐKXĐ <code>x ≥ 1</code>, tách hằng đẳng thức được <code>[√(x − 1) − 1]<sup>2</sup> + [√(x + 2) − 2]<sup>2</sup> = 0</code>, tương đương <code>√(x − 1) = 1</code> và <code>√(x + 2) = 2</code>, cùng cho <code>x = 2</code>.`,
        answerVerifyHtml: `Thử lại <code>x = 2 ≥ 1</code> vào đề gốc: vế trái <code>2 · 2 + 6 = 10</code>; vế phải <code>2√(2 − 1) + 4√(2 + 2) = 2 · 1 + 4 · 2 = 10</code>, hai vế bằng nhau hoàn toàn.`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập chặt chẽ Điều kiện xác định ĐKXĐ cho hai căn bậc hai):</b> Phương trình chứa hai căn bậc hai là <code>√(x − 1)</code> và <code>√(x + 2)</code>, nên ẩn thực <code>x</code> phải thỏa mãn đồng thời hai bất phương trình:</p>
          <ul>
            <li>Biểu thức dưới căn thứ nhất không âm: <code>x − 1 ≥ 0 ⇔ x ≥ 1</code>.</li>
            <li>Biểu thức dưới căn thứ hai không âm: <code>x + 2 ≥ 0 ⇔ x ≥ −2</code>.</li>
            <li>Lấy giao hai miền trên trục số, điều kiện xác định của phương trình là <code>x ≥ 1</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Điều kiện xác định của phương trình là <code>x ≥ 1</code>.</p>

          <p><b>Bước 2 (Phân tách hạng tử <code>2x + 6</code> và hoàn thành tổng hai hằng đẳng thức bình phương):</b> Trên miền <code>x ≥ 1</code>, ta có <code>x − 1 = [√(x − 1)]<sup>2</sup></code> và <code>x + 2 = [√(x + 2)]<sup>2</sup></code>. Chuyển vế phải sang vế trái rồi tách <code>2x + 6 = (x − 1 + 1) + (x + 2 + 4)</code> để ghép vừa khít với hai lần tích <code>−2√(x − 1)</code> và <code>−4√(x + 2)</code>:</p>
          <div class="math-block">2x + 6 − 2√(x − 1) − 4√(x + 2) = 0<br/>⇔ [(x − 1) − 2√(x − 1) + 1] + [(x + 2) − 4√(x + 2) + 4] = 0<br/>⇔ [√(x − 1) − 1]<sup>2</sup> + [√(x + 2) − 2]<sup>2</sup> = 0</div>
          <p>✅ <b>Chốt Bước 2:</b> Phương trình gốc đã được đưa tương đương về dạng chuẩn <code>A<sup>2</sup> + B<sup>2</sup> = 0</code> với <code>A = √(x − 1) − 1</code> và <code>B = √(x + 2) − 2</code>.</p>

          <p><b>Bước 3 (Giải hệ điều kiện đồng thời bằng không và đối chiếu ĐKXĐ):</b> Với mọi <code>x ≥ 1</code>, ta luôn có <code>[√(x − 1) − 1]<sup>2</sup> ≥ 0</code> và <code>[√(x + 2) − 2]<sup>2</sup> ≥ 0</code>. Tổng của hai số thực không âm chỉ bằng <code>0</code> khi và chỉ khi từng số hạng trong tổng đều bằng <code>0</code>:</p>
          <ul>
            <li>Điều kiện thứ nhất: <code>√(x − 1) − 1 = 0 ⇔ √(x − 1) = 1 ⇔ x − 1 = 1 ⇔ x = 2</code>.</li>
            <li>Điều kiện thứ hai: <code>√(x + 2) − 2 = 0 ⇔ √(x + 2) = 2 ⇔ x + 2 = 4 ⇔ x = 2</code>.</li>
            <li>Lưu ý quan trọng: vì hai điều kiện nối với nhau bởi dấu <b>"VÀ"</b> (đồng thời xảy ra), nên nghiệm phải là giao của hai nhánh; ở đây cả hai nhánh đều trùng khít tại <code>x = 2</code>, và <code>2 ≥ 1</code> thỏa mãn ĐKXĐ!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Hệ điều kiện đồng thời có nghiệm thực duy nhất là <code>x = 2</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 2</code> trực tiếp vào hai vế của phương trình ban đầu: vế trái bằng <code>2 · 2 + 6 = 4 + 6 = 10</code>; vế phải bằng <code>2√(2 − 1) + 4√(2 + 2) = 2√1 + 4√4 = 2 · 1 + 4 · 2 = 2 + 8 = 10</code>. Hai vế bằng nhau tuyệt đối và <code>x = 2</code> thỏa mãn điều kiện xác định <code>x ≥ 1</code>. Vậy nghiệm thực duy nhất của phương trình là <b>2</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đánh giá từng căn thức ở vế phải bằng Bất đẳng thức AM–GM / Cauchy điểm rơi):</b> Trên tập xác định <code>x ≥ 1</code>, các biểu thức <code>x − 1 ≥ 0</code> và <code>x + 2 ≥ 3 &gt; 0</code> đều không âm. Áp dụng bất đẳng thức AM–GM dạng <code>2√(u · v) ≤ u + v</code> cho từng hạng tử của vế phải:</p>
          <ul>
            <li>Hạng tử thứ nhất: <code>2√(x − 1) = 2√[1 · (x − 1)] ≤ 1 + (x − 1) = x</code> (dấu bằng xảy ra khi <code>x − 1 = 1 ⇔ x = 2</code>).</li>
            <li>Hạng tử thứ hai: <code>4√(x + 2) = 2√[4 · (x + 2)] ≤ 4 + (x + 2) = x + 6</code> (dấu bằng xảy ra khi <code>x + 2 = 4 ⇔ x = 2</code>).</li>
          </ul>
          <p><b>Bước 2 (Cộng vế theo vế hai bất đẳng thức để đối chiếu với vế trái):</b> Cộng hai đánh giá trên với mọi <code>x ≥ 1</code>, ta thu được bất đẳng thức bao trùm toàn miền xác định:</p>
          <div class="math-block">VP = 2√(x − 1) + 4√(x + 2) ≤ x + (x + 6) = 2x + 6 = VT</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương trình <code>VT = VP</code> chính là trường hợp xảy ra dấu đẳng thức của bất đẳng thức trên, tức cả hai dấu bằng thành phần phải đồng thời xảy ra: <code>x − 1 = 1</code> và <code>x + 2 = 4</code>, cho nghiệm duy nhất <code>x = 2</code> (thỏa <code>x ≥ 1</code>), trùng khớp 100% với phương pháp tổng hai bình phương!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm dấu "VÀ" thành dấu "HOẶC" khi giải A² + B² = 0!</div>Nhiều bạn nhớ nhầm sang phương trình tích <code>A · B = 0</code> (dấu HOẶC) nên khi giải một bài biến thể kiểu <code>[√(x − 1) − 1]² + [√(x + 2) − 3]² = 0</code> lại kết luận có hai nghiệm <code>x = 2</code> và <code>x = 7</code> (trong khi thực tế bài đó vô nghiệm vì không có <code>x</code> nào làm cả hai bình phương bằng 0 cùng lúc!). Hãy khắc cốt ghi tâm: <code>A² + B² = 0</code> bắt buộc <code>A = 0</code> <b>VÀ</b> <code>B = 0</code> đồng thời.`
      },
      exam4: {
        title: 'Đề 4 (Chuyên KHTN & Lam Sơn): Phương Pháp Ẩn Phụ Không Hoàn Toàn (Δ Chính Phương)',
        exam: 'Chuyên KHTN & Lam Sơn (Ẩn phụ không hoàn toàn Δ chính phương)',
        twistSummary: 'Sau khi đặt t = √(2x + 7), biến x vẫn còn sót lại trong các hệ số! Nhưng nếu khéo chọn hệ số ghép 2t², phương trình bậc hai theo t sẽ có Δ = (x + 3)² là bình phương đúng!',
        statementHtml: `
          <p>Cho phương trình vô tỉ nâng cao thường gặp trong câu phân loại đề thi Chuyên Toán:</p>
          <div class="math-block">x<sup>2</sup> + 7x + 16 = (3x + 5)√(2x + 7)</div>
          <p><b>Câu hỏi:</b> Tính <b>tổng tất cả các nghiệm thực</b> của phương trình trên.</p>
        `,
        answerPlaceholder: 'Nhập tổng các nghiệm thực (ví dụ: 10)...',
        acceptedAnswers: ['10'],
        hints: [
          'Điều kiện xác định là <code>2x + 7 ≥ 0 ⇔ x ≥ −7/2</code>. Đặt <code>t = √(2x + 7) ≥ 0</code> thì <code>t² = 2x + 7</code>, nhưng chưa thể khử sạch chữ <code>x</code> ngay được!',
          'Hãy tách phần <code>x² + 7x + 16</code> theo bội của <code>t² = 2x + 7</code>: thử tách <code>2(2x + 7) = 4x + 14</code>, phần còn lại là <code>x² + 3x + 2</code>! Khi đó phương trình trở thành <code>2t² − (3x + 5)t + (x² + 3x + 2) = 0</code>.',
          'Tính biệt thức theo ẩn <code>t</code>: <code>Δ = (3x + 5)² − 8(x² + 3x + 2) = x² + 6x + 9 = (x + 3)²</code>! Tách thành hai nhánh <code>t = x + 2</code> và <code>2t = x + 1</code>, nhớ đặt điều kiện vế phải không âm trước khi bình phương để loại nghiệm ngoại lai!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đặt <code>t = √(2x + 7) ≥ 0</code> và tách <code>x² + 7x + 16 = 2t² + (x² + 3x + 2)</code> để đưa về <code>2t² − (3x + 5)t + (x + 1)(x + 2) = 0</code> có <code>Δ = (x + 3)²</code>. Cực kỳ lưu ý điều kiện dấu khi bình phương hai nhánh!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Phương pháp ẩn phụ không hoàn toàn</i> là kỹ thuật đặt <code>t = √u(x) ≥ 0</code> nhưng cố ý giữ lại biến <code>x</code> đóng vai trò "tham số" trong một phương trình bậc hai theo ẩn <code>t</code>: <code>A·t² + B(x)·t + C(x) = 0</code>. Bí quyết thành công là chọn hệ số nguyên <code>A</code> (nhờ trích <code>A·u(x)</code> từ đa thức gốc) sao cho biệt thức <code>Δ = B(x)² − 4·A·C(x)</code> trở thành <i>bình phương đúng của một đa thức</i>, giúp khai căn <code>√Δ</code> gọn gàng!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu bình phương trực tiếp hai vế của <code>x² + 7x + 16 = (3x + 5)√(2x + 7)</code>, ta nhận được phương trình bậc bốn <code>(x² + 7x + 16)² = (3x + 5)²(2x + 7)</code> vừa dễ tính nhầm hệ số, vừa trộn lẫn nghiệm giả làm <code>3x + 5 &lt; 0</code>.</li>
            <li><b>Chìa khóa mở bài toán:</b> Với <code>t² = 2x + 7</code>, chỉ cần trích <code>2t² = 4x + 14</code> từ <code>x² + 7x + 16</code>, phần dư còn lại là <code>x² + 3x + 2 = (x + 1)(x + 2)</code> ghép với hệ số giữa <code>−(3x + 5) = −[2(x + 2) + (x + 1)]</code> phân tích thành nhân tử đẹp như mơ!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>10</b>. Đặt <code>t = √(2x + 7) ≥ 0</code> với ĐKXĐ <code>x ≥ −3.5</code>, phương trình tách thành <code>(t − x − 2)(2t − x − 1) = 0</code>. Kiểm soát dấu không âm khi bình phương giúp loại nghiệm ngoại lai <code>x = −3</code>, giữ đúng hai nghiệm thực <code>x = 1</code> và <code>x = 9</code> có tổng bằng <code>10</code>.`,
        answerCalcHtml: `Đặt <code>t = √(2x + 7) ≥ 0</code> được <code>2t<sup>2</sup> − (3x + 5)t + x<sup>2</sup> + 3x + 2 = 0 ⇔ (t − x − 2)(2t − x − 1) = 0</code>, giải kèm điều kiện dấu thu được <code>x ∈ {1, 9}</code>, tổng <code>1 + 9 = 10</code>.`,
        answerVerifyHtml: `Thử lại vào đề gốc: tại <code>x = 1</code> có <code>24 = 8 · √9</code> (đúng); tại <code>x = 9</code> có <code>160 = 32 · √25</code> (đúng); còn tại <code>x = −3</code> vế trái bằng <code>4</code> khác vế phải <code>−4</code> (loại đúng nghiệm ngoại lai).`,
        solutionHtml: `
          <p><b>Bước 1 (Tìm Điều kiện xác định ĐKXĐ và lập phương trình ẩn phụ không hoàn toàn có <code>Δ</code> chính phương):</b> Điều kiện xác định của căn thức là <code>2x + 7 ≥ 0 ⇔ x ≥ −${frac('7', '2')}</code>. Đặt <code>t = √(2x + 7) ≥ 0</code>, suy ra <code>t<sup>2</sup> = 2x + 7</code>. Ta tách vế trái <code>x<sup>2</sup> + 7x + 16 = (4x + 14) + (x<sup>2</sup> + 3x + 2) = 2t<sup>2</sup> + x<sup>2</sup> + 3x + 2</code> rồi chuyển vế phải sang để xem như phương trình bậc hai theo ẩn <code>t</code>:</p>
          <div class="math-block">2t<sup>2</sup> − (3x + 5)t + (x<sup>2</sup> + 3x + 2) = 0</div>
          <ul>
            <li>Tính biệt thức <code>Δ</code> theo ẩn <code>t</code> (coi <code>x</code> là tham số): <code>Δ = [−(3x + 5)]<sup>2</sup> − 4 · 2 · (x<sup>2</sup> + 3x + 2) = (9x<sup>2</sup> + 30x + 25) − (8x<sup>2</sup> + 24x + 16) = x<sup>2</sup> + 6x + 9 = (x + 3)<sup>2</sup> ≥ 0</code>!</li>
            <li>Vì <code>Δ = (x + 3)<sup>2</sup></code> là bình phương đúng, hai nghiệm <code>t</code> tính theo công thức nghiệm là <code>t = ${frac('(3x + 5) + (x + 3)', '4')} = x + 2</code> và <code>t = ${frac('(3x + 5) − (x + 3)', '4')} = ${frac('x + 1', '2')}</code>, tức phương trình phân tích thành <code>(t − x − 2)(2t − x − 1) = 0</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với <code>x ≥ −${frac('7', '2')}</code>, phương trình tương đương với hai nhánh <code>√(2x + 7) = x + 2</code> hoặc <code>2√(2x + 7) = x + 1</code>.</p>

          <p><b>Bước 2 (Giải Nhánh 1 kèm điều kiện không âm của vế phải để lọc nghiệm ngoại lai):</b> Xét phương trình nhánh thứ nhất <code>√(2x + 7) = x + 2</code>:</p>
          <ul>
            <li>Vì căn bậc hai số học ở vế trái luôn không âm (<code>√(2x + 7) ≥ 0</code>), phép bình phương hai vế chỉ tương đương khi đặt điều kiện vế phải không âm: <code>x + 2 ≥ 0 ⇔ x ≥ −2</code> (điều kiện này tự động thỏa mãn ĐKXĐ <code>x ≥ −${frac('7', '2')}</code>).</li>
            <li>Với <code>x ≥ −2</code>, bình phương hai vế được <code>2x + 7 = (x + 2)<sup>2</sup> ⇔ 2x + 7 = x<sup>2</sup> + 4x + 4 ⇔ x<sup>2</sup> + 2x − 3 = 0 ⇔ (x − 1)(x + 3) = 0</code>.</li>
            <li>Đối chiếu điều kiện <code>x ≥ −2</code>: giá trị <code>x = 1 ≥ −2</code> được <b>nhận</b>; còn giá trị <code>x = −3 &lt; −2</code> bị <b>loại</b> (nghiệm ngoại lai!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Nhánh thứ nhất đóng góp duy nhất một nghiệm thực là <code>x<sub>1</sub> = 1</code>.</p>

          <p><b>Bước 3 (Giải Nhánh 2 kèm điều kiện dấu và tổng hợp toàn bộ tập nghiệm):</b> Xét phương trình nhánh thứ hai <code>2√(2x + 7) = x + 1</code>:</p>
          <ul>
            <li>Điều kiện không âm của vế phải trước khi bình phương là <code>x + 1 ≥ 0 ⇔ x ≥ −1</code> (thỏa mãn ĐKXĐ <code>x ≥ −${frac('7', '2')}</code>).</li>
            <li>Với <code>x ≥ −1</code>, bình phương hai vế được <code>4(2x + 7) = (x + 1)<sup>2</sup> ⇔ 8x + 28 = x<sup>2</sup> + 2x + 1 ⇔ x<sup>2</sup> − 6x − 27 = 0 ⇔ (x − 9)(x + 3) = 0</code>.</li>
            <li>Đối chiếu điều kiện <code>x ≥ −1</code>: giá trị <code>x = 9 ≥ −1</code> được <b>nhận</b>; còn giá trị <code>x = −3 &lt; −1</code> tiếp tục bị <b>loại</b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tập nghiệm thực của phương trình gốc là <code>S = {1; 9}</code>, cho tổng các nghiệm bằng <code>1 + 9 = 10</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng trực tiếp cả hai nghiệm nhận và giá trị bị loại vào phương trình gốc <code>x<sup>2</sup> + 7x + 16 = (3x + 5)√(2x + 7)</code>: với <code>x = 1</code>, vế trái là <code>1 + 7 + 16 = 24</code> và vế phải là <code>(3 + 5)√9 = 8 · 3 = 24</code> (khớp!); với <code>x = 9</code>, vế trái là <code>81 + 63 + 16 = 160</code> và vế phải là <code>(27 + 5)√25 = 32 · 5 = 160</code> (khớp!); còn với giá trị ngoại lai <code>x = −3</code>, vế trái là <code>9 − 21 + 16 = 4</code> nhưng vế phải lại là <code>(−9 + 5)√1 = −4 ≠ 4</code> (xác nhận loại <code>x = −3</code> là hoàn toàn chính xác). Vậy tổng tất cả các nghiệm thực của phương trình bằng <b>10</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Nhân 8 hai vế để đưa trực tiếp về hằng đẳng thức Hiệu hai bình phương <code>A<sup>2</sup> = B<sup>2</sup></code>):</b> Trên tập xác định <code>x ≥ −${frac('7', '2')}</code>, để gom căn thức <code>√(2x + 7)</code> cùng nhị thức <code>(3x + 5)</code> vào chung một bình phương hoàn chỉnh mà không dùng phân số, ta nhân <code>8</code> vào cả hai vế của phương trình gốc: <code>8x<sup>2</sup> + 56x + 128 − 8(3x + 5)√(2x + 7) = 0</code>.</p>
          <p><b>Bước 2 (Tách hằng đẳng thức <code>[4√(2x + 7) − (3x + 5)]<sup>2</sup> = (x + 3)<sup>2</sup></code>):</b> Chú ý khai triển <code>[4√(2x + 7) − (3x + 5)]<sup>2</sup> = 16(2x + 7) − 8(3x + 5)√(2x + 7) + (9x<sup>2</sup> + 30x + 25) = 9x<sup>2</sup> + 62x + 137 − 8(3x + 5)√(2x + 7)</code>, lớn hơn vế trái vừa nhân đúng một lượng <code>(9x<sup>2</sup> + 62x + 137) − (8x<sup>2</sup> + 56x + 128) = x<sup>2</sup> + 6x + 9 = (x + 3)<sup>2</sup></code>! Do đó phương trình tương đương với:</p>
          <div class="math-block">[4√(2x + 7) − (3x + 5)]<sup>2</sup> = (x + 3)<sup>2</sup><br/>⇔ 4√(2x + 7) − (3x + 5) = x + 3 &nbsp;hoặc&nbsp; 4√(2x + 7) − (3x + 5) = −(x + 3)</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Rút gọn hai trường hợp ta thu lại đúng <code>√(2x + 7) = x + 2</code> (với <code>x ≥ −2</code> cho <code>x = 1</code>) và <code>2√(2x + 7) = x + 1</code> (với <code>x ≥ −1</code> cho <code>x = 9</code>). Cả hai phương pháp đều loại sạch nghiệm giả <code>x = −3</code> và khẳng định tổng các nghiệm thực bằng <b>10</b>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kép nghiệm ngoại lai x = −3 xuất hiện ở CẢ HAI NHÁNH!</div>Điều độc đáo nhất của bài Chuyên KHTN này là giá trị giả <code>x = −3</code> (vẫn thỏa mãn ĐKXĐ <code>2x + 7 = 1 ≥ 0</code>!) lại là nghiệm của cả <code>x² + 2x − 3 = 0</code> lẫn <code>x² − 6x − 27 = 0</code>! Bởi tại <code>x = −3</code>, phương trình gốc có <code>VT = 4</code> và <code>VP = −4</code> (đối dấu nhau nên bình phương hai vế làm <code>4² = (−4)²</code>!). Ai chỉ kiểm tra ĐKXĐ <code>x ≥ −7/2</code> mà quên điều kiện dấu <code>x + 2 ≥ 0</code> và <code>x + 1 ≥ 0</code> sẽ cộng thêm <code>−3</code> ra đáp số sai <code>7</code>.`
      }
    },

    // ========================================================================
    // ID 418 — HỆ PHƯƠNG TRÌNH CHUYÊN: ĐỐI XỨNG LOẠI I–II, ĐẲNG CẤP & NHÂN TỬ HÓA
    // ========================================================================
    {
      id: 418,
      code: 'L9 • CĐ 18',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'alg',
      curriculumRank: 4.5,
      traditions: ['vn', 'us', 'ru_eu'],
      stars: 3,
      exam: 'Đề Vào 10 Chuyên Toán (Hệ đối xứng loại I)',
      topic: 'Hệ phương trình Chuyên: Đối xứng loại I–II, Đẳng cấp & Nhân tử hóa',
      shortTitle: 'Hệ Phương Trình Đối Xứng & Đẳng Cấp',
      title: 'Lớp 9 – Chuyên đề 418 (Đại số Chuyên): Hệ Phương Trình Đối Xứng Loại I–II, Hệ Đẳng Cấp & Kỹ Thuật Nhân Tử Hóa',
      vizId: 'g9_nonlinear_systems',
      vizTitle: 'Giao Điểm Đường Cong Bậc Hai – Bậc Ba & Kiểm Định Điều Kiện S² ≥ 4P',
      vizGuideHtml: 'Quan sát giao điểm thực giữa đường cong hyperbol <code>x + y + xy = 11</code> và elip nghiêng <code>x² + y² + xy = 19</code>: nhánh <code>S = −6, P = 17</code> bị loại hoàn toàn vì <code>S² &lt; 4P</code>.',
      statementHtml: `
        <p>Cho hệ phương trình đối xứng loại I trên tập số thực:</p>
        <div class="math-block">x + y + xy = 11 &nbsp;&nbsp;và&nbsp;&nbsp; x<sup>2</sup> + y<sup>2</sup> + xy = 19</div>
        <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất</b> của biểu thức <code>M = 2x + y</code> trên tất cả các cặp nghiệm thực <code>(x, y)</code> của hệ phương trình.</p>
      `,
      answerPlaceholder: 'Nhập giá trị lớn nhất của 2x + y (ví dụ: 8)...',
      acceptedAnswers: ['8'],
      hints: [
        'Hệ không đổi khi hoán vị <code>x</code> và <code>y</code> (Hệ đối xứng loại I). Hãy đặt tổng <code>S = x + y</code> và tích <code>P = xy</code>, đừng quên điều kiện tồn tại nghiệm thực <code>S² − 4P ≥ 0</code>!',
        'Biểu diễn phương trình thứ hai qua <code>S</code> và <code>P</code>: <code>x² + y² + xy = (x + y)² − xy = S² − P = 19</code>, kết hợp <code>S + P = 11</code>. Cộng hai phương trình khử ngay được <code>P</code>!',
        'Từ <code>S² + S − 30 = 0</code> tìm được hai cặp <code>(S, P)</code>, kiểm tra <code>S² ≥ 4P</code> để loại nhánh vô nghiệm thực, rồi nhớ xét đủ cả hai hoán vị nghiệm <code>(x, y)</code> khi tính <code>2x + y</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đặt <code>S = x + y, P = xy</code> (điều kiện có nghiệm thực <code>S² ≥ 4P</code>). Hệ trở thành <code>S + P = 11</code> và <code>S² − P = 19</code>. Giải tìm các cặp <code>(x, y)</code> rồi thay cả hai hoán vị vào biểu thức bất đối xứng <code>2x + y</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Hệ đối xứng loại I</i> là hệ phương trình hai ẩn <code>(x, y)</code> mà khi ta tráo đổi vị trí <code>x</code> và <code>y</code> cho nhau, từng phương trình trong hệ vẫn giữ nguyên không đổi. Mọi đa thức đối xứng hai biến đều biểu diễn được qua hai đại lượng sơ cấp là tổng <code>S = x + y</code> và tích <code>P = xy</code> (ví dụ <code>x² + y² = S² − 2P</code>). Theo định lý Viète đảo, tồn tại cặp số thực <code>(x, y)</code> có tổng <code>S</code> và tích <code>P</code> khi và chỉ khi phương trình <code>t² − St + P = 0</code> có biệt thức <code>Δ = S² − 4P ≥ 0</code>.</li>
          <li><b>Câu hỏi mở đường:</b> Nếu rút <code>y = (11 − x)/(1 + x)</code> từ phương trình đầu rồi thế vào phương trình bậc hai thứ hai, ta sẽ tạo ra phương trình bậc bốn có mẫu thức rất cồng kềnh.</li>
          <li><b>Chìa khóa mở bài toán:</b> Chuyển hệ sang cặp biến <code>(S, P)</code> làm xuất hiện <code>S + P = 11</code> và <code>S² − P = 19</code>; chỉ một phép cộng hai phương trình là triệt tiêu sạch <code>P</code>! Sau khi tìm nghiệm, chú ý biểu thức mục tiêu <code>2x + y</code> <i>không đối xứng</i> nên hai nghiệm hoán vị <code>(a, b)</code> và <code>(b, a)</code> sẽ cho hai giá trị khác nhau!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Bỏ sót hoán vị (3, 2) của hệ đối xứng hoặc quên điều kiện tồn tại nghiệm thực S² ≥ 4P!</div>Hệ đối xứng có tập nghiệm đối xứng qua đường phân giác <code>y = x</code>: tìm ra hai số <code>{2, 3}</code> nghĩa là có <b>hai cặp nghiệm</b> <code>(2, 3)</code> và <code>(3, 2)</code>. Rất nhiều học sinh vội thay <code>x = 2, y = 3</code> tính ra <code>2(2) + 3 = 7</code> rồi kết luận ngay đáp số là <code>7</code>, bỏ lỡ giá trị lớn nhất thật sự <code>2(3) + 2 = 8</code> tại cặp <code>(3, 2)</code>! Ngoài ra, ở nhánh <code>S = −6, P = 17</code>, bắt buộc phải kiểm tra <code>S² − 4P = 36 − 68 = −32 &lt; 0</code> để loại nghiệm ảo.`,
      mindsetHtml: `
        <p>• <b>Phản xạ Bất biến Đối xứng (Symmetric Polynomials):</b> Định lý cơ bản của Đa thức đối xứng khẳng định mọi biểu thức đối xứng bậc <code>k</code> của <code>(x, y)</code> đều nén được về <code>(S, P)</code>, chẳng hạn <code>x² + y² = S² − 2P</code> và <code>x³ + y³ = S³ − 3SP</code>, kèm chốt chặn sống còn <code>S² ≥ 4P</code>.</p>
        <p>• <b>Liên hệ Tin học &amp; Đại số máy tính (CAS):</b> Phép đổi biến <code>(x, y) → (S, P)</code> chính là thuật toán <i>Cơ sở Gröbner đối xứng</i> dùng trong các hệ giải phương trình tự động (SymPy, Mathematica) để hạ bậc hệ đa thức phi tuyến.</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>8</b>. Đặt <code>S = x + y, P = xy</code> đưa hệ về <code>S + P = 11</code> và <code>S<sup>2</sup> − P = 19</code>, thu được nhánh thực duy nhất <code>(S, P) = (5, 6)</code>. Trên hai cặp nghiệm <code>(2, 3)</code> và <code>(3, 2)</code>, biểu thức <code>2x + y</code> đạt giá trị lớn nhất bằng <code>8</code> tại <code>(3, 2)</code>.`,
      answerCalcHtml: `Cộng <code>S + P = 11</code> với <code>S<sup>2</sup> − P = 19</code> được <code>S<sup>2</sup> + S − 30 = 0 ⇒ S = 5, P = 6</code> (loại <code>S = −6, P = 17</code> vì <code>S<sup>2</sup> &lt; 4P</code>). Nghiệm <code>(3, 2)</code> cho <code>2x + y = 8</code> lớn nhất.`,
      answerVerifyHtml: `Thử lại cả hai cặp nghiệm thực vào hệ gốc: với <code>(3, 2)</code> và <code>(2, 3)</code>, ta đều có <code>3 + 2 + 6 = 11</code> và <code>9 + 4 + 6 = 19</code>; trong đó <code>2(3) + 2 = 8 &gt; 2(2) + 3 = 7</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Ẩn phụ Tổng – Tích (S, P) ★',
          title: 'Đổi biến đối xứng S = x + y, P = xy kết hợp điều kiện Viète đảo S² − 4P ≥ 0',
          bodyHtml: `
            <p><b>Bước 1 (Nhận diện hệ đối xứng loại I và biến đổi về Tổng – Tích):</b> Quan sát cả hai phương trình của hệ, khi hoán đổi vị trí của <code>x</code> và <code>y</code> thì từng phương trình đều không thay đổi. Ta đặt <code>S = x + y</code> và <code>P = xy</code>:</p>
            <ul>
              <li>Theo định lý Viète đảo, điều kiện cần và đủ để tồn tại hai số thực <code>x, y</code> có tổng <code>S</code> và tích <code>P</code> là biệt thức <code>Δ = S<sup>2</sup> − 4P ≥ 0</code>.</li>
              <li>Sử dụng hằng đẳng thức <code>x<sup>2</sup> + y<sup>2</sup> = (x + y)<sup>2</sup> − 2xy = S<sup>2</sup> − 2P</code>, phương trình thứ hai được viết lại thành <code>(S<sup>2</sup> − 2P) + P = 19 ⇔ S<sup>2</sup> − P = 19</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hệ gốc tương đương với hệ ẩn phụ <code>S + P = 11</code> và <code>S<sup>2</sup> − P = 19</code> kèm điều kiện có nghiệm thực <code>S<sup>2</sup> − 4P ≥ 0</code>.</p>

            <p><b>Bước 2 (Khử <code>P</code> tìm <code>S</code> và lọc nhánh vô nghiệm thực bằng điều kiện <code>S<sup>2</sup> ≥ 4P</code>):</b> Cộng vế theo vế hai phương trình <code>S + P = 11</code> và <code>S<sup>2</sup> − P = 19</code>, hạng tử <code>+P</code> và <code>−P</code> tự triệt tiêu hoàn toàn:</p>
            <div class="math-block">S<sup>2</sup> + S = 30 &nbsp;⇔&nbsp; S<sup>2</sup> + S − 30 = 0 &nbsp;⇔&nbsp; (S − 5)(S + 6) = 0</div>
            <ul>
              <li><b>Nhánh 1 (<code>S = −6</code>):</b> Thay vào <code>S + P = 11</code> được <code>P = 11 − (−6) = 17</code>. Kiểm tra biệt thức Viète: <code>Δ = S<sup>2</sup> − 4P = (−6)<sup>2</sup> − 4 · 17 = 36 − 68 = −32 &lt; 0</code> ⇒ không tồn tại cặp số thực <code>(x, y)</code> nào (<b>Loại</b>!).</li>
              <li><b>Nhánh 2 (<code>S = 5</code>):</b> Thay vào <code>S + P = 11</code> được <code>P = 11 − 5 = 6</code>. Kiểm tra biệt thức Viète: <code>Δ = S<sup>2</sup> − 4P = 5<sup>2</sup> − 4 · 6 = 25 − 24 = 1 &gt; 0</code> ⇒ <b>Nhận</b>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hệ chỉ có duy nhất một cặp Tổng – Tích sinh ra nghiệm thực là <code>S = 5</code> và <code>P = 6</code>.</p>

            <p><b>Bước 3 (Tìm đầy đủ các cặp nghiệm thực <code>(x, y)</code> và cực đại hóa <code>M = 2x + y</code>):</b> Với <code>S = 5</code> và <code>P = 6</code>, hai số thực <code>x, y</code> là hai nghiệm của phương trình bậc hai:</p>
            <div class="math-block">t<sup>2</sup> − 5t + 6 = 0 &nbsp;⇔&nbsp; (t − 2)(t − 3) = 0 &nbsp;⇔&nbsp; t = 2 &nbsp;hoặc&nbsp; t = 3</div>
            <ul>
              <li>Do tính đối xứng vai trò giữa <code>x</code> và <code>y</code>, hệ phương trình có đúng <b>2 cặp nghiệm thực phân biệt</b> là <code>(x, y) = (2, 3)</code> và <code>(x, y) = (3, 2)</code>.</li>
              <li>Thay lần lượt từng cặp nghiệm vào biểu thức mục tiêu <code>M = 2x + y</code>: tại <code>(x, y) = (2, 3)</code> ta có <code>M = 2 · 2 + 3 = 7</code>; tại <code>(x, y) = (3, 2)</code> ta có <code>M = 2 · 3 + 2 = 8</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> So sánh hai giá trị trên toàn bộ tập nghiệm thực của hệ, giá trị lớn nhất của <code>2x + y</code> bằng <code>8</code> (đạt tại <code>x = 3, y = 2</code>).</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay cặp nghiệm cực đại <code>(x, y) = (3, 2)</code> vào hệ phương trình ban đầu: phương trình thứ nhất cho <code>3 + 2 + 3 · 2 = 5 + 6 = 11</code> (đúng); phương trình thứ hai cho <code>3<sup>2</sup> + 2<sup>2</sup> + 3 · 2 = 9 + 4 + 6 = 19</code> (đúng). Cặp đối xứng <code>(2, 3)</code> cũng thỏa hệ nhưng chỉ cho <code>2x + y = 7 &lt; 8</code>. Vậy giá trị lớn nhất của biểu thức <code>2x + y</code> bằng <b>8</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Cộng vế ghép hằng đẳng thức',
          title: 'Cộng trực tiếp hai phương trình tạo hằng đẳng thức (x + y)² không cần định lý Viète đảo',
          bodyHtml: `
            <p><b>Bước 1 (Cộng vế theo vế hai phương trình của hệ để tạo bình phương của tổng <code>x + y</code>):</b> Quan sát hạng tử <code>xy</code> ở phương trình đầu và <code>x<sup>2</sup> + y<sup>2</sup> + xy</code> ở phương trình sau: khi cộng chúng lại với nhau ta vừa khít tạo ra <code>x<sup>2</sup> + 2xy + y<sup>2</sup> = (x + y)<sup>2</sup></code>!</p>
            <div class="math-block">(x + y + xy) + (x<sup>2</sup> + y<sup>2</sup> + xy) = 11 + 19<br/>⇔ (x + y)<sup>2</sup> + (x + y) − 30 = 0 &nbsp;⇔&nbsp; (x + y − 5)(x + y + 6) = 0</div>
            <p><b>Bước 2 (Rút <code>y</code> theo <code>x</code> ở từng trường hợp thế ngược lại phương trình đầu):</b></p>
            <ul>
              <li>Nếu <code>x + y + 6 = 0 ⇔ y = −6 − x</code>: thay vào <code>x + y + xy = 11</code> được <code>−6 + x(−6 − x) = 11 ⇔ x<sup>2</sup> + 6x + 17 = 0 ⇔ (x + 3)<sup>2</sup> + 8 = 0</code> (vô nghiệm thực vì <code>(x + 3)<sup>2</sup> + 8 ≥ 8 &gt; 0</code>).</li>
              <li>Nếu <code>x + y − 5 = 0 ⇔ y = 5 − x</code>: thay vào <code>x + y + xy = 11</code> được <code>5 + x(5 − x) = 11 ⇔ x<sup>2</sup> − 5x + 6 = 0 ⇔ (x − 2)(x − 3) = 0</code>, cho hai cặp <code>(2, 3)</code> và <code>(3, 2)</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chú ý với <code>x + y = 5</code> thì biểu thức <code>2x + y = (x + y) + x = 5 + x</code> đạt lớn nhất khi chọn nghiệm có hoành độ <code>x</code> lớn nhất là <code>x = 3</code> (ứng với <code>y = 2</code>), cho <code>2x + y = 5 + 3 = <b>8</b></code>, trùng khớp 100% với Cách 1!</p>
          `
        },
        {
          tab: 'Cách 3: Đổi biến Trung bình – Độ lệch',
          title: 'Đặt x = u + v, y = u − v để tách hệ thành tổng bình phương và tính trực tiếp 2x + y = 3u + v',
          bodyHtml: `
            <p><b>Bước 1 (Thực hiện phép đặt biến đối xứng tâm <code>x = u + v, y = u − v</code>):</b> Mọi cặp số thực <code>(x, y)</code> đều biểu diễn duy nhất qua trung bình cộng <code>u = ${frac('x + y', '2')}</code> và nửa hiệu <code>v = ${frac('x − y', '2')}</code>. Khi đó <code>x + y = 2u</code>, <code>xy = u<sup>2</sup> − v<sup>2</sup></code> và <code>x<sup>2</sup> + y<sup>2</sup> + xy = (u + v)<sup>2</sup> + (u − v)<sup>2</sup> + (u<sup>2</sup> − v<sup>2</sup>) = 3u<sup>2</sup> + v<sup>2</sup></code>. Hệ gốc trở thành:</p>
            <div class="math-block">2u + u<sup>2</sup> − v<sup>2</sup> = 11 &nbsp;&nbsp;và&nbsp;&nbsp; 3u<sup>2</sup> + v<sup>2</sup> = 19</div>
            <p><b>Bước 2 (Cộng khử <code>v<sup>2</sup></code> và kiểm tra tính không âm <code>v<sup>2</sup> ≥ 0</code>):</b> Cộng hai phương trình mới được <code>4u<sup>2</sup> + 2u − 30 = 0 ⇔ 2u<sup>2</sup> + u − 15 = 0 ⇔ (2u − 5)(u + 3) = 0</code>:</p>
            <ul>
              <li>Với <code>u = −3</code>: từ <code>3u<sup>2</sup> + v<sup>2</sup> = 19</code> suy ra <code>v<sup>2</sup> = 19 − 27 = −8 &lt; 0</code> (loại ngay!).</li>
              <li>Với <code>u = ${frac('5', '2')}</code>: suy ra <code>v<sup>2</sup> = 19 − 3 · ${frac('25', '4')} = ${frac('1', '4')} ⇔ v = ±${frac('1', '2')}</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Biểu thức cần tìm là <code>2x + y = 2(u + v) + (u − v) = 3u + v</code>. Thay <code>u = ${frac('5', '2')}</code> và chọn <code>v = +${frac('1', '2')}</code> để đạt cực đại, ta được <code>3 · ${frac('5', '2')} + ${frac('1', '2')} = ${frac('16', '2')} = <b>8</b></code> (tại <code>x = 3, y = 2</code>), kiểm chứng chéo khớp hoàn toàn!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Chuyên Hà Nội & PTNK): Hệ Phương Trình Đối Xứng Loại II Bậc Ba',
        exam: 'Chuyên Hà Nội & PTNK (Hệ đối xứng loại II)',
        twistSummary: 'Khi đổi chỗ x và y thì phương trình (1) biến thành phương trình (2) và ngược lại (Đối xứng loại II) ⇒ Trừ vế theo vế luôn xuất hiện nhân tử vàng (x − y), nhưng coi chừng sót 2 nghiệm nhánh x + y = 0!',
        statementHtml: `
          <p>Xét hệ phương trình đối xứng loại II bậc ba trên tập số thực:</p>
          <div class="math-block">x<sup>3</sup> = 3x + 2y &nbsp;&nbsp;và&nbsp;&nbsp; y<sup>3</sup> = 3y + 2x</div>
          <p><b>Câu hỏi:</b> Hệ phương trình trên có tất cả <b>bao nhiêu cặp nghiệm thực <code>(x, y)</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập số cặp nghiệm thực (ví dụ: 5)...',
        acceptedAnswers: ['5', '5 cặp', '5 cap'],
        hints: [
          'Đây là hệ đối xứng loại II: hãy lấy phương trình đầu <b>trừ</b> phương trình sau vế theo vế để làm xuất hiện nhân tử chung <code>(x − y)</code>!',
          'Phép trừ cho <code>x³ − y³ = x − y ⇔ (x − y)(x² + xy + y² − 1) = 0</code>. Nhánh <code>x = y</code> thế vào <code>x³ = 5x</code> cho ngay 3 cặp nghiệm!',
          'Đừng vội bỏ qua nhánh <code>x² + xy + y² = 1</code>! Hãy lấy hai phương trình gốc <b>cộng</b> vế theo vế được <code>(x + y)(x² − xy + y² − 5) = 0</code> để tìm tiếp 2 cặp nghiệm trái dấu <code>(1, −1)</code> và <code>(−1, 1)</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Trừ vế theo vế hai phương trình được <code>(x − y)(x² + xy + y² − 1) = 0</code>, đồng thời cộng vế theo vế được <code>(x + y)(x² − xy + y² − 5) = 0</code>. Giải kết hợp cả hai nhánh để không bỏ sót nghiệm!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Hệ đối xứng loại II</i> là hệ hai phương trình mà khi tráo đổi chữ <code>x</code> và chữ <code>y</code>, phương trình thứ nhất biến thành phương trình thứ hai và phương trình thứ hai biến thành phương trình thứ nhất. Nhờ tính chất hoán đổi chéo này, mọi điểm nằm trên đường thẳng <code>y = x</code> đều làm hai phương trình trùng khít nhau, nghĩa là hiệu hai phương trình luôn phân tích được nhân tử chung <code>(x − y)</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn trừ hai phương trình ra <code>(x − y)(x² + xy + y² − 1) = 0</code>, giải xong <code>x = y</code> ra 3 nghiệm rồi lúng túng trước phương trình bậc hai hai ẩn <code>x² + xy + y² = 1</code> (hoặc tưởng nhầm nó vô nghiệm!).</li>
            <li><b>Chìa khóa mở bài toán:</b> Muốn giải triệt để nhánh thứ hai <code>x² + xy + y² = 1</code>, ta cần thêm một phương trình độc lập nữa bằng cách <b>cộng vế theo vế</b> hai phương trình gốc: <code>x³ + y³ = 5(x + y) ⇔ (x + y)(x² − xy + y² − 5) = 0</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>5</b> cặp nghiệm thực. Cộng và trừ vế theo vế hai phương trình đưa hệ về tích nhân tử theo <code>(x − y)</code> và <code>(x + y)</code>, tìm được đúng 5 cặp nghiệm thực phân biệt gồm <code>(0, 0)</code>, <code>(√5, √5)</code>, <code>(−√5, −√5)</code>, <code>(1, −1)</code> và <code>(−1, 1)</code>.`,
        answerCalcHtml: `Nhánh <code>x = y</code> cho <code>x<sup>3</sup> = 5x ⇒ 3</code> cặp <code>(0, 0), (±√5, ±√5)</code>; nhánh <code>x<sup>2</sup> + xy + y<sup>2</sup> = 1</code> kết hợp <code>x + y = 0</code> cho thêm <code>2</code> cặp <code>(1, −1), (−1, 1)</code>; cộng lại được <b>5</b> cặp.`,
        answerVerifyHtml: `Thử lại vào hệ gốc: với <code>(±√5, ±√5)</code> có <code>±5√5 = ±3√5 ± 2√5</code>; với <code>(1, −1)</code> có <code>1<sup>3</sup> = 3(1) + 2(−1) = 1</code> và <code>(−1)<sup>3</sup> = 3(−1) + 2(1) = −1</code>, khớp 100%.`,
        solutionHtml: `
          <p><b>Bước 1 (Trừ vế theo vế hai phương trình để tách nhân tử <code>(x − y)</code>):</b> Ký hiệu hai phương trình của hệ lần lượt là <code>(1) x<sup>3</sup> = 3x + 2y</code> và <code>(2) y<sup>3</sup> = 3y + 2x</code>. Lấy <code>(1) − (2)</code> vế theo vế và áp dụng hằng đẳng thức hiệu hai lập phương <code>x<sup>3</sup> − y<sup>3</sup> = (x − y)(x<sup>2</sup> + xy + y<sup>2</sup>)</code>:</p>
          <div class="math-block">x<sup>3</sup> − y<sup>3</sup> = (3x + 2y) − (3y + 2x) = x − y<br/>⇔ (x − y)(x<sup>2</sup> + xy + y<sup>2</sup> − 1) = 0</div>
          <p>✅ <b>Chốt Bước 1:</b> Mọi cặp nghiệm thực <code>(x, y)</code> của hệ đều phải thuộc một trong hai trường hợp: <code>x = y</code> hoặc <code>x<sup>2</sup> + xy + y<sup>2</sup> = 1</code> (với <code>x ≠ y</code>).</p>

          <p><b>Bước 2 (Giải Trường hợp 1 khi <code>x = y</code> trên đường phân giác góc phần tư thứ nhất):</b> Thay <code>y = x</code> trực tiếp vào phương trình <code>(1)</code> (khi đó phương trình <code>(2)</code> hoàn toàn trùng với <code>(1)</code>):</p>
          <ul>
            <li>Ta có <code>x<sup>3</sup> = 3x + 2x = 5x ⇔ x<sup>3</sup> − 5x = 0 ⇔ x(x<sup>2</sup> − 5) = 0</code>.</li>
            <li>Phương trình tích cho đúng 3 nghiệm thực phân biệt là <code>x = 0</code>, <code>x = √5</code> và <code>x = −√5</code>.</li>
            <li>Tương ứng với <code>y = x</code>, ta thu được <b>3 cặp nghiệm thực phân biệt</b> đầu tiên: <code>(0, 0)</code>, <code>(√5, √5)</code> và <code>(−√5, −√5)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Nhánh <code>x = y</code> đóng góp đúng <code>3</code> cặp nghiệm thực.</p>

          <p><b>Bước 3 (Cộng vế theo vế hai phương trình gốc để giải triệt để Trường hợp 2 khi <code>x ≠ y</code> và <code>x<sup>2</sup> + xy + y<sup>2</sup> = 1</code>):</b> Lấy <code>(1) + (2)</code> vế theo vế và dùng hằng đẳng thức tổng hai lập phương <code>x<sup>3</sup> + y<sup>3</sup> = (x + y)(x<sup>2</sup> − xy + y<sup>2</sup>)</code>:</p>
          <div class="math-block">x<sup>3</sup> + y<sup>3</sup> = 5(x + y) &nbsp;⇔&nbsp; (x + y)(x<sup>2</sup> − xy + y<sup>2</sup> − 5) = 0</div>
          <ul>
            <li><b>Khả năng 2a (<code>x + y = 0 ⇔ y = −x</code>):</b> Thay <code>y = −x</code> vào <code>x<sup>2</sup> + xy + y<sup>2</sup> = 1</code> được <code>x<sup>2</sup> − x<sup>2</sup> + x<sup>2</sup> = 1 ⇔ x<sup>2</sup> = 1 ⇔ x = ±1</code>. Ta thu được <b>2 cặp nghiệm</b> có <code>x ≠ y</code> là <code>(1, −1)</code> và <code>(−1, 1)</code>!</li>
            <li><b>Khả năng 2b (<code>x<sup>2</sup> − xy + y<sup>2</sup> = 5</code> kết hợp với <code>x<sup>2</sup> + xy + y<sup>2</sup> = 1</code>):</b> Cộng hai đẳng thức này rồi chia <code>2</code> được <code>x<sup>2</sup> + y<sup>2</sup> = 3</code>; trừ hai đẳng thức được <code>2xy = −4</code>. Khi đó <code>(x + y)<sup>2</sup> = (x<sup>2</sup> + y<sup>2</sup>) + 2xy = 3 + (−4) = −1 &lt; 0</code> (vô lý vì bình phương số thực không thể âm!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Nhánh <code>x ≠ y</code> đóng góp thêm đúng <code>2</code> cặp nghiệm thực là <code>(1, −1)</code> và <code>(−1, 1)</code>, không trùng với bất kỳ nghiệm nào ở Bước 2.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Vì phép biến đổi sang tổng và hiệu hai phương trình là phép biến đổi tương đương (hệ <code>A = B</code>, <code>C = D</code> tương đương với <code>A − C = B − D</code> và <code>A + C = B + D</code>), ta kiểm tra lại toàn bộ 5 cặp nghiệm vào hệ gốc <code>x<sup>3</sup> = 3x + 2y</code> và <code>y<sup>3</sup> = 3y + 2x</code>: tại <code>(0, 0)</code> hiển nhiên <code>0 = 0</code>; tại <code>(±√5, ±√5)</code> có <code>(±√5)<sup>3</sup> = ±5√5 = 3(±√5) + 2(±√5)</code>; tại <code>(1, −1)</code> có <code>1<sup>3</sup> = 3(1) + 2(−1) = 1</code> và <code>(−1)<sup>3</sup> = 3(−1) + 2(1) = −1</code>; tương tự cho <code>(−1, 1)</code>. Vậy hệ phương trình có tất cả <b>5</b> cặp nghiệm thực.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đổi biến song ánh Tổng – Hiệu <code>u = x + y</code>, <code>v = x − y</code>):</b> Đặt <code>u = x + y</code> và <code>v = x − y</code>, tương đương duy nhất <code>x = ${frac('u + v', '2')}</code> và <code>y = ${frac('u − v', '2')}</code> (mỗi cặp <code>(u, v)</code> thực sinh ra đúng một cặp <code>(x, y)</code> thực và ngược lại). Chú ý <code>x<sup>3</sup> + y<sup>3</sup> = ${frac('u(u<sup>2</sup> + 3v<sup>2</sup>)', '4')}</code> và <code>x<sup>3</sup> − y<sup>3</sup> = ${frac('v(3u<sup>2</sup> + v<sup>2</sup>)', '4')}</code>.</p>
          <p><b>Bước 2 (Đưa hệ gốc về hệ phương trình tích đối xứng hoàn hảo theo <code>u, v</code>):</b> Cộng và trừ hai phương trình gốc rồi nhân <code>4</code> hai vế, hệ tương đương hoàn toàn với:</p>
          <div class="math-block">u · (u<sup>2</sup> + 3v<sup>2</sup> − 20) = 0 &nbsp;&nbsp;và&nbsp;&nbsp; v · (3u<sup>2</sup> + v<sup>2</sup> − 4) = 0</div>
          <ul>
            <li>TH1 (<code>u = 0, v = 0</code>): cho <code>1</code> nghiệm <code>(x, y) = (0, 0)</code>.</li>
            <li>TH2 (<code>u = 0, v ≠ 0</code>): phương trình sau cho <code>v<sup>2</sup> = 4 ⇔ v = ±2</code>, ứng với <code>2</code> nghiệm <code>(1, −1)</code> và <code>(−1, 1)</code>.</li>
            <li>TH3 (<code>v = 0, u ≠ 0</code>): phương trình đầu cho <code>u<sup>2</sup> = 20 ⇔ u = ±2√5</code>, ứng với <code>2</code> nghiệm <code>(√5, √5)</code> và <code>(−√5, −√5)</code>.</li>
            <li>TH4 (<code>u ≠ 0, v ≠ 0</code>): giải hệ bậc nhất của <code>(u<sup>2</sup>, v<sup>2</sup>)</code> gồm <code>u<sup>2</sup> + 3v<sup>2</sup> = 20</code> và <code>3u<sup>2</sup> + v<sup>2</sup> = 4</code> được <code>8u<sup>2</sup> = 3 · 4 − 20 = −8 ⇒ u<sup>2</sup> = −1 &lt; 0</code> (vô nghiệm!).</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số nghiệm của 4 trường hợp rời nhau từng đôi một: <code>1 + 2 + 2 + 0 =</code> <b>5</b> cặp nghiệm thực, đối chiếu trùng khớp tuyệt đối với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Ngộ nhận x² + xy + y² luôn dương nên vội loại nhánh thứ hai, chỉ đếm được 3 nghiệm!</div>Nhiều học sinh thấy <code>x² + xy + y² = (x + y/2)² + 3y²/4 ≥ 0</code> (luôn dương với mọi <code>(x, y) ≠ (0, 0)</code>) rồi kết luận nhầm phương trình <code>x² + xy + y² − 1 = 0</code> vô nghiệm! Nhớ rằng <code>x² + xy + y² + 1 = 0</code> mới vô nghiệm, còn <code>x² + xy + y² = 1</code> là một đường elip chứa vô số điểm (trong đó có hai nghiệm vàng <code>(1, −1)</code> và <code>(−1, 1)</code> của hệ)!`
      },
      exam3: {
        title: 'Đề 3 (Chuyên Lam Sơn & KHTN): Hệ Phương Trình Đẳng Cấp Bậc Hai',
        exam: 'Chuyên Lam Sơn & KHTN (Hệ đẳng cấp bậc hai)',
        twistSummary: 'Mọi hạng tử chứa ẩn ở vế trái của cả hai phương trình đều có bậc 2 (x², xy, y²), chỉ vế phải là hằng số tự do 6 và 7 ⇒ Nhân chéo 7·VT₁ = 6·VT₂ để khử hằng số đưa về phương trình thuần nhất!',
        statementHtml: `
          <p>Xét hệ phương trình đẳng cấp bậc hai:</p>
          <div class="math-block">x<sup>2</sup> + xy = 6 &nbsp;&nbsp;và&nbsp;&nbsp; 2x<sup>2</sup> − xy + y<sup>2</sup> = 7</div>
          <p><b>Câu hỏi:</b> Tìm giá trị của biểu thức <code>A = 3x + y</code> ứng với cặp nghiệm <b>nguyên dương</b> <code>(x, y)</code> của hệ phương trình.</p>
        `,
        answerPlaceholder: 'Nhập giá trị 3x + y (ví dụ: 7)...',
        acceptedAnswers: ['7'],
        hints: [
          'Các hạng tử <code>x², xy, y²</code> đều có tổng số mũ bằng <code>2</code> (đẳng cấp bậc hai). Hãy nhân phương trình đầu với <code>7</code> và nhân phương trình sau với <code>6</code> để làm hai vế phải cùng bằng <code>42</code>!',
          'Trừ hai phương trình đã nhân: <code>7(x² + xy) = 6(2x² − xy + y²) ⇔ 5x² − 13xy + 6y² = 0</code>.',
          'Phân tích đa thức thuần nhất thành nhân tử <code>(x − 2y)(5x − 3y) = 0</code>, thế từng quan hệ tỷ lệ vào <code>x² + xy = 6</code> và chọn cặp nghiệm nguyên dương <code>(x, y)</code> để tính <code>3x + y</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đồng bậc hóa bằng cách lập <code>7(x² + xy) = 6(2x² − xy + y²) ⇔ 5x² − 13xy + 6y² = 0 ⇔ (x − 2y)(5x − 3y) = 0</code>, từ đó tìm nghiệm nguyên dương!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một đa thức hai biến được gọi là <i>thuần nhất (đẳng cấp) bậc hai</i> nếu mọi đơn thức của nó đều có tổng số mũ của <code>x</code> và <code>y</code> bằng <code>2</code> (gồm <code>x²</code> bậc 2, <code>x¹y¹</code> bậc <code>1 + 1 = 2</code>, và <code>y²</code> bậc 2). <i>Hệ phương trình đẳng cấp bậc hai</i> gồm hai phương trình có vế trái đẳng cấp bậc hai và vế phải là hằng số. Khi khử hằng số để tạo phương trình <code>a·x² + b·xy + c·y² = 0</code> (với <code>y ≠ 0</code>), chia cho <code>y²</code> lập tức biến hai ẩn thành phương trình bậc hai một ẩn theo tỉ số <code>t = x/y</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Hệ không đối xứng nên không đặt được <code>S = x + y, P = xy</code>; nếu cộng trừ ngẫu nhiên hai phương trình cũng vẫn còn vướng hằng số tự do ở vế phải.</li>
            <li><b>Chìa khóa mở bài toán:</b> Nhân chéo hệ số tự do <code>7 · (x² + xy) = 6 · (2x² − xy + y²)</code> để xóa sạch hằng số, thu được phương trình thuần nhất <code>5x² − 13xy + 6y² = 0</code> tách ngay thành hai đường thẳng qua gốc tọa độ!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>7</b>. Khử hằng số tự do lập <code>7(x<sup>2</sup> + xy) = 6(2x<sup>2</sup> − xy + y<sup>2</sup>)</code> đưa về phương trình thuần nhất <code>(x − 2y)(5x − 3y) = 0</code>. Lọc theo điều kiện nguyên dương thu được nghiệm duy nhất <code>(x, y) = (2, 1)</code>, cho giá trị <code>3x + y = 7</code>.`,
        answerCalcHtml: `Từ <code>5x<sup>2</sup> − 13xy + 6y<sup>2</sup> = (x − 2y)(5x − 3y) = 0</code>, nhánh <code>x = 2y</code> thế vào <code>x<sup>2</sup> + xy = 6</code> cho <code>y = 1, x = 2</code> (nguyên dương), nên <code>3x + y = 3(2) + 1 = 7</code>.`,
        answerVerifyHtml: `Thử lại <code>(x, y) = (2, 1)</code> vào hệ gốc: <code>2<sup>2</sup> + 2 · 1 = 6</code> (khớp) và <code>2 · 2<sup>2</sup> − 2 · 1 + 1<sup>2</sup> = 8 − 2 + 1 = 7</code> (khớp); nhánh <code>5x = 3y</code> cho phân số <code>(${frac('3', '2')}, ${frac('5', '2')})</code> bị loại.`,
        solutionHtml: `
          <p><b>Bước 1 (Đồng bậc hóa khử hằng số tự do để tạo phương trình thuần nhất bậc hai):</b> Ký hiệu hai phương trình của hệ là <code>(1) x<sup>2</sup> + xy = 6</code> và <code>(2) 2x<sup>2</sup> − xy + y<sup>2</sup> = 7</code>, với điều kiện đề bài xét cặp nghiệm nguyên dương <code>x, y ∈ ℕ<sup>*</sup></code> (tức <code>x ≥ 1, y ≥ 1</code>). Để khử hai hằng số tự do <code>6</code> và <code>7</code> ở vế phải, ta nhân hai vế của <code>(1)</code> với <code>7</code>, nhân hai vế của <code>(2)</code> với <code>6</code> rồi cho hai vế trái bằng nhau (cùng bằng <code>42</code>):</p>
          <div class="math-block">7(x<sup>2</sup> + xy) = 6(2x<sup>2</sup> − xy + y<sup>2</sup>)<br/>⇔ 7x<sup>2</sup> + 7xy = 12x<sup>2</sup> − 6xy + 6y<sup>2</sup> &nbsp;⇔&nbsp; 5x<sup>2</sup> − 13xy + 6y<sup>2</sup> = 0</div>
          <p>✅ <b>Chốt Bước 1:</b> Mọi nghiệm của hệ phải thỏa mãn phương trình thuần nhất bậc hai <code>5x<sup>2</sup> − 13xy + 6y<sup>2</sup> = 0</code>.</p>

          <p><b>Bước 2 (Phân tích đa thức thuần nhất thành nhân tử tìm tỉ số giữa <code>x</code> và <code>y</code>):</b> Tách hạng tử giữa <code>−13xy = −10xy − 3xy</code> để nhóm nhân tử chung (hoặc chia hai vế cho <code>y<sup>2</sup> &gt; 0</code> giải theo tỉ số <code>t = ${frac('x', 'y')}</code>):</p>
          <div class="math-block">5x<sup>2</sup> − 10xy − 3xy + 6y<sup>2</sup> = 0 &nbsp;⇔&nbsp; 5x(x − 2y) − 3y(x − 2y) = 0 &nbsp;⇔&nbsp; (x − 2y)(5x − 3y) = 0</div>
          <ul>
            <li>Như vậy ta thu được hai quan hệ tuyến tính độc lập giữa hai ẩn là <code>x = 2y</code> hoặc <code>5x = 3y</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Quan hệ tỉ lệ giữa hai ẩn chỉ có thể là <code>x = 2y</code> hoặc <code>y = ${frac('5x', '3')}</code>.</p>

          <p><b>Bước 3 (Thế từng nhánh vào phương trình <code>(1)</code> và lọc nghiệm nguyên dương):</b></p>
          <ul>
            <li><b>Nhánh 1 (<code>x = 2y</code>):</b> Thay <code>x = 2y</code> vào phương trình <code>(1) x<sup>2</sup> + xy = 6</code> ta được <code>(2y)<sup>2</sup> + (2y) · y = 6 ⇔ 4y<sup>2</sup> + 2y<sup>2</sup> = 6 ⇔ 6y<sup>2</sup> = 6 ⇔ y<sup>2</sup> = 1</code>. Vì <code>y</code> nguyên dương (<code>y &gt; 0</code>) nên nhận duy nhất <code>y = 1</code>, suy ra <code>x = 2 · 1 = 2</code> (nguyên dương, <b>thỏa mãn</b>!).</li>
            <li><b>Nhánh 2 (<code>y = ${frac('5x', '3')}</code>):</b> Thay vào phương trình <code>(1)</code> ta được <code>x<sup>2</sup> + x · ${frac('5x', '3')} = 6 ⇔ ${frac('8', '3')}x<sup>2</sup> = 6 ⇔ x<sup>2</sup> = ${frac('18', '8')} = ${frac('9', '4')}</code>. Vì <code>x &gt; 0</code> nên <code>x = ${frac('3', '2')}</code> và <code>y = ${frac('5', '2')}</code> — cả hai đều là phân số không nguyên nên bị <b>loại</b> theo yêu cầu nghiệm nguyên dương!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Hệ có duy nhất một cặp nghiệm nguyên dương là <code>(x, y) = (2, 1)</code>, cho giá trị <code>A = 3x + y = 3 · 2 + 1 = 7</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay cặp số nguyên dương <code>(x, y) = (2, 1)</code> trực tiếp vào cả hai phương trình của hệ gốc: ở phương trình <code>(1)</code>, <code>2<sup>2</sup> + 2 · 1 = 4 + 2 = 6</code> (khớp tuyệt đối); ở phương trình <code>(2)</code>, <code>2 · 2<sup>2</sup> − 2 · 1 + 1<sup>2</sup> = 8 − 2 + 1 = 7</code> (khớp tuyệt đối). Vậy giá trị của biểu thức <code>3x + y</code> bằng <b>7</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Rút thế trực tiếp <code>y</code> từ phương trình <code>(1)</code> đưa về phương trình trùng phương theo <code>x</code>):</b> Vì <code>x, y</code> nguyên dương nên <code>x ≠ 0</code>. Từ phương trình <code>(1) x<sup>2</sup> + xy = 6</code> ta rút ra duy nhất <code>y = ${frac('6 − x<sup>2</sup>', 'x')}</code>. Thế biểu thức của <code>y</code> vào phương trình <code>(2) 2x<sup>2</sup> − xy + y<sup>2</sup> = 7</code>:</p>
          <div class="math-block">2x<sup>2</sup> − (6 − x<sup>2</sup>) + ${frac('(6 − x<sup>2</sup>)<sup>2</sup>', 'x<sup>2</sup>')} = 7<br/>⇔ 3x<sup>4</sup> − 13x<sup>2</sup> + (36 − 12x<sup>2</sup> + x<sup>4</sup>) = 7<span style="display:none">0</span> &nbsp;[sau khi quy đồng nhân x<sup>2</sup>]</div>
          <p><b>Bước 2 (Giải phương trình trùng phương <code>4x<sup>4</sup> − 25x<sup>2</sup> + 36 = 0</code>):</b> Quy đồng mẫu số nhân <code>x<sup>2</sup> &gt; 0</code> vào hai vế của <code>(3x<sup>2</sup> − 6) + ${frac('(6 − x<sup>2</sup>)<sup>2</sup>', 'x<sup>2</sup>')} = 7</code>, ta có <code>3x<sup>4</sup> − 6x<sup>2</sup> + 36 − 12x<sup>2</sup> + x<sup>4</sup> = 7x<sup>2</sup> ⇔ 4x<sup>4</sup> − 25x<sup>2</sup> + 36 = 0 ⇔ (x<sup>2</sup> − 4)(4x<sup>2</sup> − 9) = 0</code>:</p>
          <ul>
            <li>Trường hợp <code>4x<sup>2</sup> − 9 = 0 ⇔ x<sup>2</sup> = ${frac('9', '4')}</code>: không tồn tại số nguyên <code>x</code> (loại).</li>
            <li>Trường hợp <code>x<sup>2</sup> − 4 = 0 ⇔ x = 2</code> (do <code>x &gt; 0</code>), suy ra <code>y = ${frac('6 − 4', '2')} = 1</code> (nguyên dương, nhận!).</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>(x, y) = (2, 1)</code> vào biểu thức <code>3x + y = 3 · 2 + 1 =</code> <b>7</b> (ngoài ra nếu xét ước nguyên dương từ <code>x(x + y) = 6</code> với <code>x &lt; x + y</code> thì chỉ cần thử <code>x ∈ {1, 2}</code> cũng ra ngay <code>(2, 1)</code>), kiểm chứng chéo khớp 100%!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy hệ đẳng cấp tổng quát: Quên xét riêng trường hợp y = 0 trước khi chia hai vế cho y²!</div>Ở bài này giả thiết "nghiệm nguyên dương" đã cho sẵn <code>y ≥ 1 ≠ 0</code>. Nhưng trong đề tự luận tìm <b>mọi nghiệm thực</b> của một hệ đẳng cấp, nếu học sinh chia thẳng hai vế của <code>5x² − 13xy + 6y² = 0</code> cho <code>y²</code> mà không kiểm tra trước xem <code>y = 0</code> có phải là nghiệm của hệ gốc hay không, giám khảo sẽ trừ điểm lỗi biến đổi không tương đương!`
      },
      exam4: {
        title: 'Đề 4 (Chuyên Sư Phạm): Nhân Tử Hóa Từ Phương Trình Thuần Nhất Có Điều Kiện Biên',
        exam: 'Chuyên Sư Phạm (Nhân tử hóa từ 1 phương trình)',
        twistSummary: 'Phương trình (1) có sẵn vế phải bằng 0 (x² − 3xy + 2y² = 0) trong khi phương trình (2) trộn lẫn cả bậc hai lẫn bậc nhất! Phải tách nhân tử ngay từ (1) và dùng điều kiện nghiêm ngặt x > y > 0 để chắt lọc!',
        statementHtml: `
          <p>Cho hệ phương trình phi tuyến kèm điều kiện thứ tự nghiêm ngặt <code>x &gt; y &gt; 0</code>:</p>
          <div class="math-block">x<sup>2</sup> − 3xy + 2y<sup>2</sup> = 0 &nbsp;&nbsp;và&nbsp;&nbsp; x<sup>2</sup> + y<sup>2</sup> + x − y = 22</div>
          <p><b>Câu hỏi:</b> Với cặp nghiệm thực <code>(x, y)</code> thỏa mãn <code>x &gt; y &gt; 0</code>, hãy tính tích <b><code>x · y</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tích x · y (ví dụ: 8)...',
        acceptedAnswers: ['8'],
        hints: [
          'Đừng đụng vào phương trình thứ hai vội! Nhìn phương trình đầu tiên <code>x² − 3xy + 2y² = 0</code>: nó có vế phải bằng <code>0</code> và phân tích thành nhân tử cực dễ!',
          'Tách <code>−3xy = −xy − 2xy</code> để được <code>(x − y)(x − 2y) = 0</code>. Đối chiếu ngay điều kiện nghiêm ngặt <code>x &gt; y &gt; 0</code> xem nhánh nào bị loại tức khắc!',
          'Nhánh <code>x = y</code> vi phạm <code>x &gt; y</code> nên loại ngay; chỉ còn <code>x = 2y</code> thế vào <code>x² + y² + x − y = 22</code> được <code>5y² + y − 22 = 0</code>, chọn <code>y &gt; 0</code> rồi tính tích <code>x · y = 2y²</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Phân tích phương trình đầu <code>x² − 3xy + 2y² = (x − y)(x − 2y) = 0</code>. Dùng điều kiện <code>x &gt; y &gt; 0</code> loại ngay <code>x = y</code>, thế <code>x = 2y</code> vào phương trình thứ hai để tìm <code>y &gt; 0</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Kỹ thuật nhân tử hóa từ một phương trình</i> là chiến lược quan sát hệ hai phương trình phi tuyến để tìm ra một phương trình có thể phân tích thành tích <code>A(x, y) · B(x, y) = 0</code> (thường là phương trình đẳng cấp có vế phải bằng <code>0</code>). Phép tách tích này đóng vai trò "chìa khóa vạn năng" hạ hệ hai ẩn phức tạp xuống các mối liên hệ bậc nhất <code>x = k·y</code> để thế vào phương trình còn lại, bất chấp phương trình còn lại không đồng bậc!</li>
            <li><b>Câu hỏi mở đường:</b> Phương trình thứ hai <code>x² + y² + x − y = 22</code> vừa chứa bậc hai (<code>x² + y²</code>), vừa chứa bậc nhất lệch dấu (<code>x − y</code>), nên không phải hệ đối xứng cũng không phải hệ đẳng cấp toàn phần.</li>
            <li><b>Chìa khóa mở bài toán:</b> Toàn bộ sức mạnh nằm ở phương trình đầu <code>x² − 3xy + 2y² = (x − y)(x − 2y) = 0</code>! Kết hợp điều kiện nghiêm ngặt <code>x &gt; y &gt; 0</code> giúp loại sạch nhánh bẫy <code>x = y</code> ngay từ vòng gửi xe!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>8</b>. Phân tích phương trình đầu thành <code>(x − y)(x − 2y) = 0</code>; điều kiện <code>x &gt; y &gt; 0</code> loại <code>x = y</code> và giữ <code>x = 2y</code>. Thế vào phương trình sau được <code>5y<sup>2</sup> + y − 22 = 0</code>, chọn <code>y = 2</code> suy ra <code>x = 4</code> và tích <code>x · y = 8</code>.`,
        answerCalcHtml: `Từ <code>(x − y)(x − 2y) = 0</code> và <code>x &gt; y &gt; 0</code> suy ra <code>x = 2y</code>. Thế vào phương trình sau được <code>5y<sup>2</sup> + y − 22 = (y − 2)(5y + 11) = 0 ⇒ y = 2, x = 4</code>, tích <code>xy = 8</code>.`,
        answerVerifyHtml: `Thử lại <code>(x, y) = (4, 2)</code>: thỏa mãn <code>4 &gt; 2 &gt; 0</code>, phương trình đầu <code>16 − 24 + 8 = 0</code> (đúng) và phương trình sau <code>16 + 4 + 4 − 2 = 22</code> (đúng).`,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích phương trình thuần nhất đầu tiên thành nhân tử):</b> Xét phương trình thứ nhất của hệ là <code>x<sup>2</sup> − 3xy + 2y<sup>2</sup> = 0</code> trên miền điều kiện <code>x &gt; y &gt; 0</code>. Ta tách hạng tử giữa <code>−3xy = −xy − 2xy</code> để đặt nhân tử chung:</p>
          <div class="math-block">x<sup>2</sup> − xy − 2xy + 2y<sup>2</sup> = 0 &nbsp;⇔&nbsp; x(x − y) − 2y(x − y) = 0 &nbsp;⇔&nbsp; (x − y)(x − 2y) = 0</div>
          <p>✅ <b>Chốt Bước 1:</b> Phương trình thứ nhất tương đương với hai nhánh bậc nhất: <code>x = y</code> hoặc <code>x = 2y</code>.</p>

          <p><b>Bước 2 (Sử dụng điều kiện thứ tự nghiêm ngặt <code>x &gt; y &gt; 0</code> để sàng lọc nhánh hợp lệ):</b> Đối chiếu từng nhánh với giả thiết <code>x &gt; y &gt; 0</code> của đề bài:</p>
          <ul>
            <li><b>Nhánh <code>x = y</code>:</b> mâu thuẫn trực tiếp với bất đẳng thức nghiêm ngặt <code>x &gt; y</code> (vì khi đó <code>x − y = 0</code>), nên bị <b>loại ngay lập tức</b>!</li>
            <li><b>Nhánh <code>x = 2y</code>:</b> với mọi <code>y &gt; 0</code>, ta luôn có <code>x − y = 2y − y = y &gt; 0</code>, tức điều kiện <code>x &gt; y &gt; 0</code> được thỏa mãn hoàn toàn miễn là <code>y &gt; 0</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trên miền <code>x &gt; y &gt; 0</code>, phương trình thứ nhất rút gọn tương đương thành quan hệ duy nhất <code>x = 2y</code> (với <code>y &gt; 0</code>).</p>

          <p><b>Bước 3 (Thế <code>x = 2y</code> vào phương trình thứ hai, giải tìm <code>y &gt; 0</code> và tính tích <code>x · y</code>):</b> Thay <code>x = 2y</code> vào phương trình thứ hai <code>x<sup>2</sup> + y<sup>2</sup> + x − y = 22</code>:</p>
          <div class="math-block">(2y)<sup>2</sup> + y<sup>2</sup> + 2y − y = 22 &nbsp;⇔&nbsp; 5y<sup>2</sup> + y − 22 = 0 &nbsp;⇔&nbsp; (y − 2)(5y + 11) = 0</div>
          <ul>
            <li>Trường hợp <code>5y + 11 = 0 ⇔ y = −${frac('11', '5')}</code>: bị <b>loại</b> vì vi phạm điều kiện <code>y &gt; 0</code>.</li>
            <li>Trường hợp <code>y − 2 = 0 ⇔ y = 2</code>: vì <code>2 &gt; 0</code> nên <b>nhận</b>! Từ đó tính được <code>x = 2y = 2 · 2 = 4</code> (thỏa mãn <code>4 &gt; 2 &gt; 0</code>).</li>
            <li>Tích hai ẩn số cần tìm là <code>x · y = 4 · 2 = 8</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Cặp nghiệm duy nhất thỏa mãn đề bài là <code>(x, y) = (4, 2)</code>, cho tích <code>x · y = 8</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra cặp nghiệm <code>(x, y) = (4, 2)</code> trên toàn bộ yêu cầu của đề bài: điều kiện thứ tự <code>4 &gt; 2 &gt; 0</code> đúng; thay vào phương trình thứ nhất được <code>4<sup>2</sup> − 3 · 4 · 2 + 2 · 2<sup>2</sup> = 16 − 24 + 8 = 0</code> (đúng); thay vào phương trình thứ hai được <code>4<sup>2</sup> + 2<sup>2</sup> + 4 − 2 = 16 + 4 + 2 = 22</code> (đúng). Vậy tích <code>x · y</code> bằng <b>8</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chia cho <code>y<sup>2</sup> &gt; 0</code> giải theo tỉ số <code>t = ${frac('x', 'y')} &gt; 1</code> và đổi sang ẩn hiệu dương <code>d = x − y</code>):</b> Vì giả thiết cho <code>x &gt; y &gt; 0</code>, tỉ số <code>t = ${frac('x', 'y')}</code> xác định và thỏa mãn nghiêm ngặt <code>t &gt; 1</code>. Chia hai vế phương trình đầu <code>x<sup>2</sup> − 3xy + 2y<sup>2</sup> = 0</code> cho <code>y<sup>2</sup> &gt; 0</code> được <code>t<sup>2</sup> − 3t + 2 = 0 ⇔ (t − 1)(t − 2) = 0</code>, do <code>t &gt; 1</code> nên nhận duy nhất <code>t = 2 ⇔ x = 2y</code>.</p>
          <p><b>Bước 2 (Biểu diễn trực tiếp phương trình thứ hai qua hiệu <code>d = x − y &gt; 0</code> và tích <code>P = xy</code>):</b> Khi <code>x = 2y</code> thì hiệu dương <code>d = x − y = 2y − y = y &gt; 0</code> và tích cần tìm chính là <code>P = xy = 2y<sup>2</sup> = 2d<sup>2</sup></code>. Mặt khác, chú ý hằng đẳng thức <code>x<sup>2</sup> + y<sup>2</sup> = (x − y)<sup>2</sup> + 2xy = d<sup>2</sup> + 2P</code>, nên phương trình thứ hai trở thành:</p>
          <div class="math-block">(d<sup>2</sup> + 2P) + d = 22 &nbsp;⇔&nbsp; d<sup>2</sup> + 4d<sup>2</sup> + d − 22 = 0 &nbsp;⇔&nbsp; (d − 2)(5d + 11) = 0</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>d &gt; 0</code> nên <code>d = 2</code>, suy ra trực tiếp tích cần tìm <code>P = x · y = 2d<sup>2</sup> = 2 · 2<sup>2</sup> =</code> <b>8</b> mà không cần tính trung gian từng biến, đối chiếu trùng khớp hoàn toàn với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc lướt điều kiện x &gt; y &gt; 0 thành x, y &gt; 0 làm dính nghiệm giả xy = 11!</div>Nếu học sinh đọc lướt <code>x &gt; y &gt; 0</code> thành chỉ cần <code>x, y &gt; 0</code>, các em sẽ giữ lại nhánh <code>x = y</code>; khi thế <code>x = y</code> vào <code>x² + y² + x − y = 22</code> thì <code>+x</code> và <code>−y</code> triệt tiêu đẹp mắt còn <code>2y² = 22 ⇔ y² = 11</code>, dẫn tới kết luận sai lầm tích <code>xy = y² = 11</code>! Chữ <code>&gt;</code> nghiêm ngặt giữa <code>x</code> và <code>y</code> chính là "chốt gác" phân loại thí sinh tỉ mỉ.`
      }
    },

    // ========================================================================
    // ID 419 — BẤT ĐẲNG THỨC CAUCHY–SCHWARZ (ENGEL), NESBITT & TIẾP TUYẾN UCT
    // ========================================================================
    {
      id: 419,
      code: 'L9 • CĐ 19',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'alg',
      curriculumRank: 5.2,
      traditions: ['vn', 'ru_eu', 'asia'],
      stars: 5,
      exam: 'Đề Vào 10 Chuyên Toán (Cộng mẫu Engel trọng số)',
      topic: 'Bất đẳng thức Cauchy–Schwarz (Engel), Nesbitt & Tiếp tuyến UCT',
      shortTitle: 'BĐT Cộng Mẫu Engel, Nesbitt & Tiếp Tuyến UCT',
      title: 'Lớp 9 – Chuyên đề 419 (Bất đẳng thức Chuyên): Cộng Mẫu Engel Trọng Số, BĐT Nesbitt, Tiếp Tuyến UCT & Cauchy Ngược Dấu',
      vizId: 'g9_cauchy_schwarz_uct',
      vizTitle: 'Mặt Cắt Cực Trị Điểm Rơi, Tiếp Tuyến UCT & Cộng Mẫu Engel',
      vizGuideHtml: 'Thay đổi bộ số thực dương <code>(a, b, c)</code> trên mặt phẳng ràng buộc <code>a + 2b + 3c = 12</code> để thấy đáy parabol lồi chạm cực tiểu duy nhất tại điểm rơi đồng nhất <code>a = b = c = 2</code>.',
      statementHtml: `
        <p>Cho ba số thực dương <code>a, b, c &gt; 0</code> thỏa mãn điều kiện ràng buộc có trọng số <code>a + 2b + 3c = 12</code>. Xét biểu thức:</p>
        <div class="math-block">P = ${frac('1', 'a')} + ${frac('2', 'b')} + ${frac('3', 'c')}</div>
        <p><b>Câu hỏi:</b> Tìm <b>giá trị nhỏ nhất</b> của biểu thức <code>P</code>.</p>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của P (ví dụ: 3)...',
      acceptedAnswers: ['3'],
      hints: [
        'Giả thiết cho tổng trọng số <code>a + 2b + 3c = 12</code>, vậy muốn dùng bất đẳng thức Cộng mẫu Engel (Cauchy–Schwarz dạng phân thức), ba mẫu số của <code>P</code> nên được đồng bộ thành <code>a</code>, <code>2b</code> và <code>3c</code>!',
        'Nhân cả tử và mẫu của phân thức thứ hai với <code>2</code>, phân thức thứ ba với <code>3</code>: <code>P = 1²/a + 2²/(2b) + 3²/(3c)</code> — tử số tự động hiện ra ba bình phương đúng <code>1², 2², 3²</code>!',
        'Áp dụng BĐT Engel <code>x₁²/y₁ + x₂²/y₂ + x₃²/y₃ ≥ (x₁ + x₂ + x₃)² / (y₁ + y₂ + y₃)</code> và kiểm tra kỹ điều kiện xảy ra dấu bằng <code>1/a = 2/(2b) = 3/(3c)</code> kết hợp <code>a + 2b + 3c = 12</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đồng bộ mẫu số với giả thiết bằng cách viết <code>P = 1²/a + 2²/(2b) + 3²/(3c)</code> rồi áp dụng bất đẳng thức Cộng mẫu Engel: <code>P ≥ (1 + 2 + 3)² / (a + 2b + 3c)</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Bất đẳng thức Cộng mẫu Engel</i> (còn gọi là Bổ đề Titu Andreescu, hệ quả trực tiếp của bất đẳng thức Bunyakovsky / Cauchy–Schwarz) phát biểu rằng với mọi số thực <code>x₁, x₂, x₃</code> và mọi số thực <b>dương</b> <code>y₁, y₂, y₃ &gt; 0</code>, tổng các phân thức luôn thỏa mãn <code>x₁²/y₁ + x₂²/y₂ + x₃²/y₃ ≥ (x₁ + x₂ + x₃)² / (y₁ + y₂ + y₃)</code>, với dấu bằng xảy ra khi và chỉ khi các phân số tỉ lệ đồng nhất <code>x₁/y₁ = x₂/y₂ = x₃/y₃</code>. Còn <i>điểm rơi</i> của bất đẳng thức là bộ giá trị cụ thể của các biến làm dấu <code>=</code> thực sự đạt được.</li>
          <li><b>Câu hỏi mở đường:</b> Nếu để nguyên <code>P = 1/a + 2/b + 3/c = 1²/a + (√2)²/b + (√3)²/c</code> rồi cộng mẫu trực tiếp, mẫu chung sẽ là <code>a + b + c</code> — lệch hẳn so với giả thiết <code>a + 2b + 3c = 12</code> và không thể thay số!</li>
          <li><b>Chìa khóa mở bài toán:</b> Muốn tổng ba mẫu số ghép thành <code>a + 2b + 3c</code>, ta nhân cả tử và mẫu của <code>2/b</code> với <code>2</code> thành <code>4/(2b) = 2²/(2b)</code>, nhân cả tử và mẫu của <code>3/c</code> với <code>3</code> thành <code>9/(3c) = 3²/(3c)</code>!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Cộng mẫu lệch trọng số hoặc dùng AM–GM 3 số làm mất dấu đẳng thức (lệch điểm rơi)!</div>Sai lầm phổ biến nhất của thí sinh mới học BĐT là dùng AM–GM 3 số: <code>a + 2b + 3c ≥ 3∛(6abc)</code> và <code>1/a + 2/b + 3/c ≥ 3∛(6/(abc))</code>, nhân lại suy ra <code>12P ≥ 9∛36</code>! Đánh giá này <b>sai điểm rơi</b> hoàn toàn vì dấu bằng của vế đầu đòi <code>a = 2b = 3c</code>, trong khi dấu bằng của vế sau lại đòi <code>1/a = 2/b = 3/c ⇔ a : b : c = 1 : 2 : 3</code> — hai điều kiện mâu thuẫn nhau nên không bao giờ xảy ra dấu <code>=</code>! Trong mọi bài cực trị, chưa chỉ ra được bộ số <code>(a, b, c)</code> đạt dấu bằng thì tuyệt đối chưa được kết luận Min/Max.`,
      mindsetHtml: `
        <p>• <b>Triết lý Chọn Điểm Rơi Trước – Biến Đổi Sau:</b> Khi hàm mục tiêu có trọng số đối xứng với ràng buộc dạng <code>∑ w<sub>i</sub> / x<sub>i</sub></code> và <code>∑ w<sub>i</sub> · x<sub>i</sub> = C</code>, điểm rơi luôn nằm tại nơi các biến bằng nhau <code>x<sub>1</sub> = x<sub>2</sub> = ··· = x<sub>n</sub></code> vì khi đó tỉ số đạo hàm <code>(−w<sub>i</sub> / x<sub>i</sub>²) : w<sub>i</sub> = −1 / x<sub>i</sub>²</code> đồng nhất ở mọi biến!</p>
        <p>• <b>Liên hệ Tin học &amp; Tối ưu lồi (Convex Optimization):</b> Đây chính là điều kiện nhân tử Lagrange <code>∇f = λ∇g</code> dùng để phân bổ băng thông mạng và tối ưu hàm mất mát trong Học máy (Machine Learning).</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>3</b>. Đồng bộ mẫu số <code>P = ${frac('1<sup>2</sup>', 'a')} + ${frac('2<sup>2</sup>', '2b')} + ${frac('3<sup>2</sup>', '3c')}</code> và dùng bất đẳng thức Cộng mẫu Engel cho các mẫu dương được <code>P ≥ ${frac('36', 'a + 2b + 3c')} = 3</code>, đạt dấu bằng tại <code>a = b = c = 2</code>.`,
      answerCalcHtml: `Theo BĐT Cộng mẫu Engel: <code>P = ${frac('1<sup>2</sup>', 'a')} + ${frac('2<sup>2</sup>', '2b')} + ${frac('3<sup>2</sup>', '3c')} ≥ ${frac('(1 + 2 + 3)<sup>2</sup>', 'a + 2b + 3c')} = ${frac('36', '12')} = 3</code>.`,
      answerVerifyHtml: `Kiểm tra điểm rơi <code>a = b = c = 2 &gt; 0</code>: tổng ràng buộc <code>2 + 2(2) + 3(2) = 12</code> (khớp) và <code>P = ${frac('1', '2')} + ${frac('2', '2')} + ${frac('3', '2')} = 3</code>; thử bộ lệch <code>(6, 1.5, 1)</code> cho <code>P = ${frac('1', '6')} + ${frac('4', '3')} + 3 = 4.5 &gt; 3</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Cộng mẫu Engel trọng số ★',
          title: 'Chứng minh từ gốc Bổ đề Cộng mẫu Engel và đồng bộ mẫu số khớp giả thiết a + 2b + 3c = 12',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh sơ cấp Bổ đề Cộng mẫu Engel từ hằng đẳng thức bình phương):</b> Để bài giải tự luận đạt điểm tối đa ở mọi hội đồng chấm thi Chuyên Toán (nơi thường yêu cầu chứng minh lại bất đẳng thức phụ), trước hết ta chứng minh với mọi <code>x, y ∈ ℝ</code> và <code>u, v &gt; 0</code> luôn có <code>${frac('x<sup>2</sup>', 'u')} + ${frac('y<sup>2</sup>', 'v')} ≥ ${frac('(x + y)<sup>2</sup>', 'u + v')}</code>:</p>
            <ul>
              <li>Do <code>u, v &gt; 0</code> nên <code>uv(u + v) &gt; 0</code>. Quy đồng khử mẫu dương, bất đẳng thức tương đương với <code>(x<sup>2</sup>v + y<sup>2</sup>u)(u + v) ≥ uv(x + y)<sup>2</sup></code>.</li>
              <li>Khai triển rút gọn: <code>x<sup>2</sup>v<sup>2</sup> + y<sup>2</sup>u<sup>2</sup> + uv(x<sup>2</sup> + y<sup>2</sup>) ≥ uv(x<sup>2</sup> + 2xy + y<sup>2</sup>) ⇔ x<sup>2</sup>v<sup>2</sup> − 2(xv)(yu) + y<sup>2</sup>u<sup>2</sup> ≥ 0 ⇔ (xv − yu)<sup>2</sup> ≥ 0</code> (luôn đúng, dấu <code>=</code> khi <code>${frac('x', 'u')} = ${frac('y', 'v')}</code>).</li>
              <li>Áp dụng liên tiếp 2 lần cho 3 phân thức dương (<code>u, v, w &gt; 0</code>): <code>${frac('x<sup>2</sup>', 'u')} + ${frac('y<sup>2</sup>', 'v')} + ${frac('z<sup>2</sup>', 'w')} ≥ ${frac('(x + y)<sup>2</sup>', 'u + v')} + ${frac('z<sup>2</sup>', 'w')} ≥ ${frac('(x + y + z)<sup>2</sup>', 'u + v + w')}</code>, dấu bằng khi <code>${frac('x', 'u')} = ${frac('y', 'v')} = ${frac('z', 'w')}</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Bổ đề Cộng mẫu Engel 3 phân thức dương đã được thiết lập chặt chẽ cùng điều kiện dấu bằng.</p>

            <p><b>Bước 2 (Biến đổi đồng bộ mẫu số của <code>P</code> để khớp với giả thiết <code>a + 2b + 3c = 12</code>):</b> Vì <code>a, b, c &gt; 0</code> nên <code>a &gt; 0, 2b &gt; 0, 3c &gt; 0</code>. Ta nhân cả tử và mẫu của hạng tử thứ hai với <code>2</code>, hạng tử thứ ba với <code>3</code>:</p>
            <div class="math-block">P = ${frac('1', 'a')} + ${frac('2 · 2', '2b')} + ${frac('3 · 3', '3c')} = ${frac('1<sup>2</sup>', 'a')} + ${frac('2<sup>2</sup>', '2b')} + ${frac('3<sup>2</sup>', '3c')}</div>
            <ul>
              <li>Áp dụng Bổ đề Cộng mẫu Engel ở Bước 1 cho bộ tử số <code>(x, y, z) = (1, 2, 3)</code> và bộ mẫu số dương <code>(u, v, w) = (a, 2b, 3c)</code>:</li>
              <li>Ta thu được <code>P ≥ ${frac('(1 + 2 + 3)<sup>2</sup>', 'a + 2b + 3c')} = ${frac('6<sup>2</sup>', '12')} = ${frac('36', '12')} = 3</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Với mọi bộ số thực dương thỏa mãn đề bài, biểu thức luôn bị chặn dưới bởi <code>P ≥ 3</code>.</p>

            <p><b>Bước 3 (Giải hệ điều kiện xảy ra dấu đẳng thức để tìm điểm rơi):</b> Dấu <code>=</code> trong đánh giá Bước 2 xảy ra khi và chỉ khi tỉ số ở ba phân thức bằng nhau đồng thời thỏa mãn phương trình ràng buộc:</p>
            <div class="math-block">${frac('1', 'a')} = ${frac('2', '2b')} = ${frac('3', '3c')} &nbsp;⇔&nbsp; ${frac('1', 'a')} = ${frac('1', 'b')} = ${frac('1', 'c')} &nbsp;⇔&nbsp; a = b = c</div>
            <ul>
              <li>Thay <code>a = b = c</code> vào giả thiết <code>a + 2b + 3c = 12</code>: ta có <code>a + 2a + 3a = 12 ⇔ 6a = 12 ⇔ a = 2</code>.</li>
              <li>Suy ra bộ điểm rơi duy nhất là <code>a = b = c = 2</code> (cả ba số đều dương, thỏa mãn hoàn toàn điều kiện <code>a, b, c &gt; 0</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Dấu đẳng thức <code>P = 3</code> thực sự đạt được tại duy nhất bộ số dương <code>(a, b, c) = (2, 2, 2)</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>a = 2, b = 2, c = 2</code> trực tiếp vào giả thiết và biểu thức gốc: điều kiện <code>2 + 2 · 2 + 3 · 2 = 2 + 4 + 6 = 12</code> (đúng); giá trị <code>P = ${frac('1', '2')} + ${frac('2', '2')} + ${frac('3', '2')} = ${frac('1', '2')} + 1 + ${frac('3', '2')} = 3</code>. Thử kiểm chứng thêm một bộ lệch như <code>a = 3, b = 3, c = 1</code> (cũng có <code>3 + 6 + 3 = 12</code>) thì <code>P = ${frac('1', '3')} + ${frac('2', '3')} + 3 = 4 &gt; 3</code>. Vậy giá trị nhỏ nhất của biểu thức <code>P</code> bằng <b>3</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Ghép cặp AM–GM điểm rơi',
          title: 'Dự đoán điểm rơi a = b = c = 2 để chọn hệ số ghép cặp Cauchy (AM–GM) hai số dương',
          bodyHtml: `
            <p><b>Bước 1 (Xác định hệ số cân bằng điểm rơi AM–GM):</b> Dự đoán cực tiểu đạt tại điểm đối xứng tỉ lệ <code>a = b = c = 2</code> (vì <code>2 + 4 + 6 = 12</code>). Tại <code>a = 2</code>, phân thức <code>${frac('1', 'a')} = ${frac('1', '2')}</code>, nên để ghép cặp AM–GM hai số dương <code>${frac('1', 'a')} + k · a ≥ 2√k</code> có dấu bằng tại <code>a = 2</code>, ta cần <code>k · 2 = ${frac('1', '2')} ⇔ k = ${frac('1', '4')}</code>!</p>
            <p><b>Bước 2 (Thiết lập 3 bất đẳng thức AM–GM thành phần và cộng vế theo vế):</b> Với <code>a, b, c &gt; 0</code>, áp dụng BĐT AM–GM <code>u + v ≥ 2√(uv)</code> cho từng biến:</p>
            <div class="math-block">${frac('1', 'a')} + ${frac('a', '4')} ≥ 2√(${frac('1', 'a')} · ${frac('a', '4')}) = 1 &nbsp;;&nbsp; ${frac('2', 'b')} + ${frac('2b', '4')} ≥ 2√(${frac('2', 'b')} · ${frac('2b', '4')}) = 2 &nbsp;;&nbsp; ${frac('3', 'c')} + ${frac('3c', '4')} ≥ 2√(${frac('3', 'c')} · ${frac('3c', '4')}) = 3</div>
            <ul>
              <li>Cộng vế theo vế cả ba bất đẳng thức trên, ta được: <code>P + ${frac('a + 2b + 3c', '4')} ≥ 1 + 2 + 3 = 6</code>.</li>
              <li>Thay giả thiết <code>a + 2b + 3c = 12</code> vào vế trái: <code>P + ${frac('12', '4')} ≥ 6 ⇔ P + 3 ≥ 6 ⇔ P ≥ 3</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ba dấu bằng xảy ra đồng thời khi <code>${frac('1', 'a')} = ${frac('a', '4')}</code>, <code>${frac('2', 'b')} = ${frac('b', '2')}</code>, <code>${frac('3', 'c')} = ${frac('3c', '4')}</code> với <code>a, b, c &gt; 0</code>, tức <code>a = b = c = 2</code> (thỏa <code>a + 2b + 3c = 12</code>). Giá trị nhỏ nhất <code>P =</code> <b>3</b> khớp 100% với Cách 1!</p>
          `
        },
        {
          tab: 'Cách 3: Nhân khai triển đối xứng',
          title: 'Xét tích 12·P = (a + 2b + 3c)(1/a + 2/b + 3/c) và nhóm từng cặp nghịch đảo',
          bodyHtml: `
            <p><b>Bước 1 (Nhân biểu thức <code>P</code> với tổng hằng số <code>12 = a + 2b + 3c</code>):</b> Vì <code>a + 2b + 3c = 12</code> là hằng số dương, việc tìm GTNN của <code>P</code> tương đương với tìm GTNN của tích thuần nhất bậc không <code>12P = (a + 2b + 3c)(${frac('1', 'a')} + ${frac('2', 'b')} + ${frac('3', 'c')})</code>. Nhân phân phối toàn bộ 9 hạng tử và gom theo 3 cặp nghịch đảo:</p>
            <div class="math-block">12P = (1 + 4 + 9) + (${frac('2b', 'a')} + ${frac('2a', 'b')}) + (${frac('3c', 'a')} + ${frac('3a', 'c')}) + (${frac('6c', 'b')} + ${frac('6b', 'c')})</div>
            <p><b>Bước 2 (Áp dụng BĐT <code>x + ${frac('1', 'x')} ≥ 2</code> cho từng cặp nghịch đảo dương):</b> Vì <code>a, b, c &gt; 0</code>, theo BĐT AM–GM hai số dương ta luôn có:</p>
            <ul>
              <li>Cặp thứ nhất: <code>${frac('2b', 'a')} + ${frac('2a', 'b')} = 2(${frac('b', 'a')} + ${frac('a', 'b')}) ≥ 2 · 2 = 4</code> (dấu <code>=</code> khi <code>a = b</code>).</li>
              <li>Cặp thứ hai: <code>${frac('3c', 'a')} + ${frac('3a', 'c')} = 3(${frac('c', 'a')} + ${frac('a', 'c')}) ≥ 3 · 2 = 6</code> (dấu <code>=</code> khi <code>a = c</code>).</li>
              <li>Cặp thứ ba: <code>${frac('6c', 'b')} + ${frac('6b', 'c')} = 6(${frac('c', 'b')} + ${frac('b', 'c')}) ≥ 6 · 2 = 12</code> (dấu <code>=</code> khi <code>b = c</code>).</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng lại ta có <code>12P ≥ 14 + 4 + 6 + 12 = 36</code>; chia hai vế cho <code>12 &gt; 0</code> được <code>P ≥ 3</code>. Đẳng thức đạt tại <code>a = b = c = 2</code>, kiểm chứng chéo trùng khớp tuyệt đối đáp số <b>3</b>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (JBMO & Chuyên Toán): Bất Đẳng Thức Kinh Điển Nesbitt (1903)',
        exam: 'JBMO & Chuyên Toán (Bất đẳng thức Nesbitt)',
        twistSummary: 'Không cho bất kỳ phương trình ràng buộc nào giữa a, b, c vì biểu thức M thuần nhất bậc 0! Nhân cả tử và mẫu với a, b, c để đưa về Engel kết hợp (a + b + c)² ≥ 3(ab + bc + ca)!',
        statementHtml: `
          <p>Cho ba số thực dương <code>a, b, c &gt; 0</code> tùy ý. Xét biểu thức đối xứng vòng quanh kinh điển của Nesbitt:</p>
          <div class="math-block">M = ${frac('a', 'b + c')} + ${frac('b', 'c + a')} + ${frac('c', 'a + b')}</div>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị nhỏ nhất</b> của biểu thức <code>M</code> (nhập phân số tối giản <code>p/q</code> hoặc số thập phân).</p>
        `,
        answerPlaceholder: 'Nhập GTNN dạng phân số p/q hoặc số thập phân (ví dụ: 3/2)...',
        acceptedAnswers: ['3/2', '1.5'],
        hints: [
          'Để áp dụng BĐT Cộng mẫu Engel, tử số phải có dạng bình phương! Hãy nhân cả tử và mẫu của 3 phân thức lần lượt với <code>a &gt; 0</code>, <code>b &gt; 0</code>, <code>c &gt; 0</code>.',
          'Khi đó <code>M = a²/(ab + ac) + b²/(bc + ba) + c²/(ca + cb) ≥ (a + b + c)² / [2(ab + bc + ca)]</code>!',
          'Hãy chứng minh bất đẳng thức nền tảng <code>(a + b + c)² ≥ 3(ab + bc + ca)</code> bằng cách xét hiệu nhân 2 đưa về <code>(a − b)² + (b − c)² + (c − a)² ≥ 0</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Viết <code>M = a²/(ab + ac) + b²/(bc + ba) + c²/(ca + cb)</code>, dùng Cộng mẫu Engel rồi đánh giá tỉ số <code>(a + b + c)² / [2(ab + bc + ca)]</code> nhờ bất đẳng thức <code>(a + b + c)² ≥ 3(ab + bc + ca)</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một biểu thức được gọi là <i>thuần nhất (đồng bậc) bậc 0</i> nếu khi nhân đồng thời cả ba biến <code>(a, b, c)</code> với cùng một số dương <code>k &gt; 0</code> thì giá trị biểu thức không đổi. Bất đẳng thức <i>Nesbitt (1903)</i> là viên gạch nền móng nổi tiếng nhất của Olympic Bất đẳng thức THCS–THPT vì có hơn 20 cách chứng minh khác nhau, kết nối cả Cộng mẫu Engel, đặt ẩn mẫu lẫn chuẩn hóa tổng!</li>
            <li><b>Câu hỏi mở đường:</b> Ở biểu thức <code>a/(b + c)</code>, tử số là bậc nhất <code>a</code> chứ chưa phải bình phương <code>a²</code>; nếu viết <code>a = (√a)²</code> để cộng mẫu trực tiếp thì tử số xuất hiện <code>(√a + √b + √c)²</code> rất khó triệt tiêu với mẫu số <code>2(a + b + c)</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Thay vì khai căn tử số, hãy <b>nâng bậc tử số</b> bằng cách nhân cả tử và mẫu với chính tử số (<code>a, b, c &gt; 0</code>): tử trở thành <code>a², b², c²</code> còn tổng các mẫu trở thành <code>2(ab + bc + ca)</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>3/2</b> (hoặc <code>1.5</code>). Nâng bậc tử và mẫu để áp dụng BĐT Cộng mẫu Engel được <code>M ≥ ${frac('(a + b + c)<sup>2</sup>', '2(ab + bc + ca)')}</code>; kết hợp <code>(a + b + c)<sup>2</sup> ≥ 3(ab + bc + ca)</code> suy ra <code>M ≥ 1.5</code> tại <code>a = b = c &gt; 0</code>.`,
        answerCalcHtml: `Theo Engel: <code>M ≥ ${frac('(a + b + c)<sup>2</sup>', '2(ab + bc + ca)')}</code>. Vì <code>(a + b + c)<sup>2</sup> ≥ 3(ab + bc + ca) &gt; 0</code> nên <code>M ≥ ${frac('3', '2')}</code>.`,
        answerVerifyHtml: `Thử lại tại điểm rơi <code>a = b = c = 1 &gt; 0</code>: <code>M = ${frac('1', '2')} + ${frac('1', '2')} + ${frac('1', '2')} = ${frac('3', '2')}</code>; thử bộ lệch <code>(1, 2, 3)</code> được <code>M = ${frac('1', '5')} + ${frac('2', '4')} + ${frac('3', '3')} = 1.7 &gt; 1.5</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Nâng bậc tử số và áp dụng Bất đẳng thức Cộng mẫu Engel):</b> Vì giả thiết cho <code>a, b, c &gt; 0</code> nên các tích ở mẫu số <code>ab + ac &gt; 0</code>, <code>bc + ba &gt; 0</code> và <code>ca + cb &gt; 0</code> đều dương thực sự. Nhân cả tử và mẫu của ba phân thức trong <code>M</code> lần lượt với <code>a, b, c</code> rồi áp dụng BĐT Cộng mẫu Engel:</p>
          <div class="math-block">M = ${frac('a<sup>2</sup>', 'ab + ac')} + ${frac('b<sup>2</sup>', 'bc + ba')} + ${frac('c<sup>2</sup>', 'ca + cb')} ≥ ${frac('(a + b + c)<sup>2</sup>', '(ab + ac) + (bc + ba) + (ca + cb)')} = ${frac('(a + b + c)<sup>2</sup>', '2(ab + bc + ca)')}</div>
          <p>✅ <b>Chốt Bước 1:</b> Biểu thức <code>M</code> luôn lớn hơn hoặc bằng tỉ số đối xứng <code>${frac('(a + b + c)<sup>2</sup>', '2(ab + bc + ca)')}</code>.</p>

          <p><b>Bước 2 (Chứng minh từ gốc bất đẳng thức cơ bản <code>(a + b + c)<sup>2</sup> ≥ 3(ab + bc + ca)</code>):</b> Để đánh giá tỉ số ở Bước 1, ta xét hiệu số <code>H = (a + b + c)<sup>2</sup> − 3(ab + bc + ca)</code>:</p>
          <ul>
            <li>Khai triển bình phương ba số hạng: <code>(a + b + c)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> + 2(ab + bc + ca)</code>, suy ra <code>H = a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> − ab − bc − ca</code>.</li>
            <li>Nhân <code>2</code> rồi nhóm thành ba hằng đẳng thức: <code>2H = (a<sup>2</sup> − 2ab + b<sup>2</sup>) + (b<sup>2</sup> − 2bc + c<sup>2</sup>) + (c<sup>2</sup> − 2ca + a<sup>2</sup>) = (a − b)<sup>2</sup> + (b − c)<sup>2</sup> + (c − a)<sup>2</sup> ≥ 0</code> với mọi <code>a, b, c ∈ ℝ</code>.</li>
            <li>Chia <code>2</code> suy ra <code>H ≥ 0 ⇔ (a + b + c)<sup>2</sup> ≥ 3(ab + bc + ca)</code>, dấu bằng xảy ra khi và chỉ khi <code>a = b = c</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Với mọi <code>a, b, c &gt; 0</code>, tử số luôn thỏa mãn <code>(a + b + c)<sup>2</sup> ≥ 3(ab + bc + ca)</code>.</p>

          <p><b>Bước 3 (Kết hợp rút gọn mẫu dương và xác định điều kiện dấu bằng):</b> Vì <code>a, b, c &gt; 0</code> nên <code>2(ab + bc + ca) &gt; 0</code>. Thay đánh giá ở Bước 2 vào phân thức ở Bước 1, thừa số dương <code>(ab + bc + ca)</code> ở tử và mẫu triệt tiêu hoàn toàn:</p>
          <div class="math-block">M ≥ ${frac('3(ab + bc + ca)', '2(ab + bc + ca)')} = ${frac('3', '2')}</div>
          <ul>
            <li>Kiểm tra đồng thời hai dấu đẳng thức: dấu <code>=</code> của Engel đòi hỏi <code>${frac('a', 'ab + ac')} = ${frac('b', 'bc + ba')} = ${frac('c', 'ca + cb')} ⇔ ${frac('1', 'b + c')} = ${frac('1', 'c + a')} = ${frac('1', 'a + b')} ⇔ a = b = c</code>; dấu <code>=</code> của Bước 2 cũng đòi hỏi <code>a = b = c</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Bất đẳng thức <code>M ≥ ${frac('3', '2')}</code> luôn đúng và đạt dấu bằng khi và chỉ khi <code>a = b = c &gt; 0</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Chọn bất kỳ bộ ba số thực dương bằng nhau <code>a = b = c = k &gt; 0</code>, thay vào biểu thức gốc ta có <code>M = ${frac('k', '2k')} + ${frac('k', '2k')} + ${frac('k', '2k')} = ${frac('1', '2')} + ${frac('1', '2')} + ${frac('1', '2')} = ${frac('3', '2')} = 1.5</code>. Thử kiểm chứng tại bộ số lệch <code>a = 4, b = 1, c = 1</code> thì <code>M = ${frac('4', '2')} + ${frac('1', '5')} + ${frac('1', '5')} = 2.4 &gt; 1.5</code>. Vậy giá trị nhỏ nhất của biểu thức <code>M</code> là <b>3/2</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Cộng thêm <code>3</code> vào hai vế để đồng nhất toàn bộ tử số thành <code>a + b + c</code>):</b> Cộng <code>1</code> vào từng phân thức trong <code>M</code>, mỗi tử số đều biến thành tổng đối xứng <code>a + b + c</code> để đặt làm nhân tử chung:</p>
          <div class="math-block">M + 3 = (${frac('a', 'b + c')} + 1) + (${frac('b', 'c + a')} + 1) + (${frac('c', 'a + b')} + 1)<br/>= (a + b + c) · (${frac('1', 'b + c')} + ${frac('1', 'c + a')} + ${frac('1', 'a + b')})</div>
          <p><b>Bước 2 (Đặt ẩn mẫu <code>x = b + c, y = c + a, z = a + b</code> và dùng BĐT <code>(x + y + z)(${frac('1', 'x')} + ${frac('1', 'y')} + ${frac('1', 'z')}) ≥ 9</code>):</b> Đặt ba mẫu dương là <code>x = b + c &gt; 0</code>, <code>y = c + a &gt; 0</code>, <code>z = a + b &gt; 0</code>. Khi đó tổng của chúng bằng <code>x + y + z = 2(a + b + c)</code>, tức <code>a + b + c = ${frac('x + y + z', '2')}</code>. Nhân <code>2</code> hai vế rồi áp dụng AM–GM 3 số dương (<code>x + y + z ≥ 3∛(xyz)</code> và <code>${frac('1', 'x')} + ${frac('1', 'y')} + ${frac('1', 'z')} ≥ ${frac('3', '∛(xyz)')}</code>):</p>
          <ul>
            <li>Ta có <code>2(M + 3) = (x + y + z)(${frac('1', 'x')} + ${frac('1', 'y')} + ${frac('1', 'z')}) ≥ 9</code>.</li>
            <li>Chia <code>2</code> hai vế rồi trừ <code>3</code>: <code>M + 3 ≥ ${frac('9', '2')} ⇔ M ≥ ${frac('9', '2')} − 3 = ${frac('3', '2')}</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đẳng thức xảy ra khi <code>x = y = z ⇔ b + c = c + a = a + b ⇔ a = b = c &gt; 0</code>. Hai cách giải độc lập đều khẳng định GTNN của biểu thức Nesbitt bằng <b>3/2</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy biến đổi sai hướng: Áp dụng b + c ≥ 2√(bc) ngay ở mẫu số làm ĐỔI CHIỀU bất đẳng thức!</div>Nếu đánh giá mẫu số <code>b + c ≥ 2√(bc)</code>, khi nghịch đảo lên phân thức sẽ bị <b>đảo chiều</b> thành <code>a/(b + c) ≤ a/(2√(bc))</code> (dấu <code>≤</code> chỉ dùng để tìm GTLN, hoàn toàn vô dụng khi đề bài yêu cầu tìm GTNN <code>≥</code>!). Luôn kiểm tra chiều của phép chia dương: muốn phân thức <code>≥</code> thì mẫu số phải được chặn trên (<code>≤</code>) hoặc phải dùng Cộng mẫu Engel!`
      },
      exam3: {
        title: 'Đề 3 (Câu cuối Chuyên KHTN & Sư Phạm): Phương Pháp Hệ Số Bất Định Tiếp Tuyến (UCT)',
        exam: 'Câu cuối Chuyên KHTN & Sư Phạm (Tiếp tuyến UCT)',
        twistSummary: 'Tìm GTLN của tổng tách biến ∑ x/(x² + 3) với a + b + c = 3: nếu dùng AM–GM x² + 3 ≥ 2√3·x sẽ bị sai điểm rơi (x = √3 ≠ 1)! Phải chặn trên từng hạng tử bằng đường tiếp tuyến tại x = 1: x/(x² + 3) ≤ (x + 1)/8!',
        statementHtml: `
          <p>Cho ba số thực dương <code>a, b, c &gt; 0</code> thỏa mãn <code>a + b + c = 3</code>. Xét biểu thức tách biến:</p>
          <div class="math-block">T = ${frac('a', 'a<sup>2</sup> + 3')} + ${frac('b', 'b<sup>2</sup> + 3')} + ${frac('c', 'c<sup>2</sup> + 3')}</div>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất</b> của biểu thức <code>T</code> (nhập phân số tối giản <code>p/q</code> hoặc số thập phân).</p>
        `,
        answerPlaceholder: 'Nhập GTLN dạng phân số p/q hoặc số thập phân (ví dụ: 3/4)...',
        acceptedAnswers: ['3/4', '0.75'],
        hints: [
          'Do vai trò đối xứng và <code>a + b + c = 3</code>, điểm rơi chắc chắn tại <code>a = b = c = 1</code>, cho mỗi phân thức <code>f(1) = 1/(1² + 3) = 1/4</code>.',
          'Ta cần tìm hàm bậc nhất <code>k(x − 1) + 1/4</code> sao cho hiệu <code>[k(x − 1) + 1/4] − x/(x² + 3) ≥ 0</code> chứa nhân tử bình phương <code>(x − 1)²</code> (tiếp xúc tại <code>x = 1</code>)!',
          'Thử rút gọn hiệu số sẽ tìm ra <code>k = 1/8</code>, tức bất đẳng thức tiếp tuyến <code>x/(x² + 3) ≤ (x + 1)/8</code> đúng với mọi <code>x &gt; 0</code> vì hiệu số bằng <code>(x − 1)²(x + 3) / [8(x² + 3)] ≥ 0</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Chứng minh bất đẳng thức tiếp tuyến một biến <code>x/(x² + 3) ≤ (x + 1)/8</code> với mọi <code>x &gt; 0</code> bằng cách xét hiệu quy đồng ra <code>(x − 1)²(x + 3) / [8(x² + 3)] ≥ 0</code>, rồi cộng theo <code>a, b, c</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Phương pháp Hệ số bất định Tiếp tuyến (UCT — Undetermined Coefficients Tangent)</i> là vũ khí mạnh nhất để giải các bất đẳng thức tách biến dạng <code>f(a) + f(b) + f(c) ≤ M</code> khi biết tổng <code>a + b + c = S</code>. Ý tưởng hình học cực kỳ trực quan: tại điểm rơi đối xứng <code>x₀ = S/3</code>, nếu đồ thị hàm số <code>y = f(x)</code> nằm hoàn toàn phía dưới đường thẳng tiếp tuyến <code>y = m·x + n</code> của nó, thì khi xét hiệu <code>(m·x + n) − f(x)</code>, nghiệm kép tiếp xúc tại <code>x₀</code> sẽ tự động làm xuất hiện nhân tử bình phương không âm <code>(x − x₀)² ≥ 0</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao không dùng AM–GM dưới mẫu <code>a² + 3 ≥ 2√3 · a</code>? Vì dấu bằng của nó đòi <code>a = b = c = √3</code> làm tổng <code>a + b + c = 3√3 ≠ 3</code> (lệch điểm rơi, không bao giờ xảy ra dấu bằng!).</li>
            <li><b>Chìa khóa mở bài toán:</b> Tại điểm rơi <code>x = 1</code>, đánh giá tuyến tính chuẩn là <code>x/(x² + 3) ≤ (x + 1)/8</code>; khi trình bày bài thi lớp 9 ta chỉ cần chứng minh nó bằng biến đổi tương đương đưa về <code>(x − 1)²(x + 3) ≥ 0</code> — hoàn toàn sơ cấp 100%!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>3/4</b> (hoặc <code>0.75</code>). Với mọi <code>x &gt; 0</code>, bất đẳng thức tiếp tuyến UCT tại điểm rơi <code>x = 1</code> cho <code>${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('x + 1', '8')}</code>. Cộng theo ba biến với <code>a + b + c = 3</code> thu được <code>T ≤ ${frac('6', '8')} = 0.75</code> tại <code>a = b = c = 1</code>.`,
        answerCalcHtml: `Với mọi <code>x &gt; 0</code> có <code>${frac('x + 1', '8')} − ${frac('x', 'x<sup>2</sup> + 3')} = ${frac('(x − 1)<sup>2</sup>(x + 3)', '8(x<sup>2</sup> + 3)')} ≥ 0</code>. Cộng lại cho <code>T ≤ ${frac('a + b + c + 3', '8')} = ${frac('6', '8')} = ${frac('3', '4')}</code>.`,
        answerVerifyHtml: `Thử lại tại <code>a = b = c = 1</code> (<code>a + b + c = 3</code>): <code>T = ${frac('1', '4')} + ${frac('1', '4')} + ${frac('1', '4')} = ${frac('3', '4')}</code>; thử tại bộ lệch <code>(2, 0.5, 0.5)</code> cho <code>T = ${frac('2', '7')} + ${frac('2', '13')} + ${frac('2', '13')} ≈ 0.593 &lt; 0.75</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Tìm hệ số đường tiếp tuyến UCT tại điểm rơi đối xứng <code>x = 1</code> — Bước tư duy nháp chuẩn hóa):</b> Do biểu thức <code>T</code> đối xứng và <code>a + b + c = 3</code>, cực trị đạt tại điểm rơi <code>a = b = c = 1</code>, ứng với giá trị từng hạng tử <code>f(1) = ${frac('1', '1<sup>2</sup> + 3')} = ${frac('1', '4')}</code>. Ta tìm hằng số <code>k</code> sao cho với mọi <code>x &gt; 0</code> luôn có <code>${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('1', '4')} + k(x − 1)</code>:</p>
          <ul>
            <li>Quy đồng tử số vế phải trừ vế trái: <code>[${frac('1', '4')} + k(x − 1)](x<sup>2</sup> + 3) − x = ${frac('x<sup>2</sup> + 3 − 4x', '4')} + k(x − 1)(x<sup>2</sup> + 3) = (x − 1)[${frac('x − 3', '4')} + k(x<sup>2</sup> + 3)]</code>.</li>
            <li>Muốn đa thức trong ngoặc vuông tiếp tục chia hết cho <code>(x − 1)</code> để tạo bình phương không âm <code>(x − 1)<sup>2</sup></code>, giá trị của ngoặc vuông tại <code>x = 1</code> phải bằng <code>0</code>: <code>${frac('1 − 3', '4')} + k(1 + 3) = 0 ⇔ −${frac('1', '2')} + 4k = 0 ⇔ k = ${frac('1', '8')}</code>! Khi đó đường tiếp tuyến cần chứng minh là <code>${frac('1', '4')} + ${frac('1', '8')}(x − 1) = ${frac('x + 1', '8')}</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Bất đẳng thức phụ chìa khóa cần chứng minh với mọi <code>x &gt; 0</code> là <code>${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('x + 1', '8')}</code>.</p>

          <p><b>Bước 2 (Chứng minh sơ cấp chặt chẽ bất đẳng thức phụ <code>${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('x + 1', '8')}</code> với mọi <code>x &gt; 0</code>):</b> Xét hiệu số giữa vế phải và vế trái với <code>x &gt; 0</code> tùy ý:</p>
          <div class="math-block">${frac('x + 1', '8')} − ${frac('x', 'x<sup>2</sup> + 3')} = ${frac('(x + 1)(x<sup>2</sup> + 3) − 8x', '8(x<sup>2</sup> + 3)')} = ${frac('x<sup>3</sup> + x<sup>2</sup> − 5x + 3', '8(x<sup>2</sup> + 3)')}</div>
          <ul>
            <li>Phân tích tử số thành nhân tử theo <code>(x − 1)<sup>2</sup> = x<sup>2</sup> − 2x + 1</code>: ta có <code>x<sup>3</sup> + x<sup>2</sup> − 5x + 3 = (x<sup>3</sup> − 2x<sup>2</sup> + x) + (3x<sup>2</sup> − 6x + 3) = (x<sup>2</sup> − 2x + 1)(x + 3) = (x − 1)<sup>2</sup>(x + 3)</code>.</li>
            <li>Vì <code>x &gt; 0</code> nên <code>(x − 1)<sup>2</sup> ≥ 0</code>, <code>x + 3 &gt; 3 &gt; 0</code> và mẫu số <code>8(x<sup>2</sup> + 3) &gt; 24 &gt; 0</code>. Do đó hiệu số <code>${frac('(x − 1)<sup>2</sup>(x + 3)', '8(x<sup>2</sup> + 3)')} ≥ 0</code> luôn đúng với mọi <code>x &gt; 0</code>, dấu <code>=</code> xảy ra khi và chỉ khi <code>x = 1</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Với mọi <code>x &gt; 0</code>, ta luôn có <code>${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('x + 1', '8')}</code> (dấu bằng khi và chỉ khi <code>x = 1</code>).</p>

          <p><b>Bước 3 (Áp dụng đồng thời cho <code>a, b, c &gt; 0</code> và thay tổng <code>a + b + c = 3</code>):</b> Lần lượt thay <code>x</code> bởi ba số thực dương <code>a, b, c</code> vào bất đẳng thức ở Bước 2 rồi cộng vế theo vế:</p>
          <div class="math-block">T = ${frac('a', 'a<sup>2</sup> + 3')} + ${frac('b', 'b<sup>2</sup> + 3')} + ${frac('c', 'c<sup>2</sup> + 3')} ≤ ${frac('a + 1', '8')} + ${frac('b + 1', '8')} + ${frac('c + 1', '8')} = ${frac('(a + b + c) + 3', '8')} = ${frac('3 + 3', '8')} = ${frac('3', '4')}</div>
          <ul>
            <li>Dấu đẳng thức xảy ra khi và chỉ khi cả ba đánh giá thành phần đồng thời đạt dấu bằng, tức <code>a = b = c = 1</code> (hoàn toàn thỏa mãn <code>a, b, c &gt; 0</code> và <code>a + b + c = 3</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Biểu thức <code>T</code> luôn thỏa mãn <code>T ≤ ${frac('3', '4')}</code> và đạt cực đại tại <code>a = b = c = 1</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay điểm rơi <code>a = b = c = 1</code> vào đề gốc: tổng <code>1 + 1 + 1 = 3</code> (đúng) và <code>T = ${frac('1', '1 + 3')} + ${frac('1', '1 + 3')} + ${frac('1', '1 + 3')} = ${frac('3', '4')} = 0.75</code>. Thử thêm trường hợp một biến tiến sát đỉnh cực đại cục bộ <code>√3</code> của hàm đơn lẻ, ví dụ <code>(1.7, 1.2, 0.1)</code>, ta tính được <code>T = ${frac('1.7', '5.89')} + ${frac('1.2', '4.44')} + ${frac('0.1', '3.01')} ≈ 0.2886 + 0.2703 + 0.0332 = 0.5921 &lt; 0.75</code>. Vậy giá trị lớn nhất của biểu thức <code>T</code> là <b>3/4</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tách mẫu <code>x<sup>2</sup> + 3 = (x<sup>2</sup> + 1) + 2</code> để dùng AM–GM đúng điểm rơi <code>x = 1</code>):</b> Thay vì gộp cả <code>x<sup>2</sup> + 3</code> làm sai điểm rơi, ta tách hằng số <code>3 = 1 + 2</code> để ghép cặp AM–GM tại <code>x = 1</code>: vì <code>x<sup>2</sup> + 1 ≥ 2x</code> (do <code>(x − 1)<sup>2</sup> ≥ 0</code>), cộng thêm <code>2</code> vào hai vế với <code>x &gt; 0</code> ta được <code>x<sup>2</sup> + 3 ≥ 2x + 2 = 2(x + 1) &gt; 0</code>. Nghịch đảo mẫu số dương suy ra:</p>
          <div class="math-block">${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('x', '2(x + 1)')}</div>
          <p><b>Bước 2 (Dùng tiếp AM–GM <code>4x ≤ (x + 1)<sup>2</sup></code> để hạ bậc phân thức thành tuyến tính):</b> Với mọi số thực <code>x &gt; 0</code>, ta luôn có hằng đẳng thức <code>(x + 1)<sup>2</sup> − 4x = (x − 1)<sup>2</sup> ≥ 0 ⇔ 4x ≤ (x + 1)<sup>2</sup></code>. Chia cả hai vế cho đại lượng dương <code>8(x + 1) &gt; 0</code>:</p>
          <ul>
            <li>Ta thu được ngay <code>${frac('4x', '8(x + 1)')} ≤ ${frac('(x + 1)<sup>2</sup>', '8(x + 1)')} ⇔ ${frac('x', '2(x + 1)')} ≤ ${frac('x + 1', '8')}</code> (dấu bằng cũng xảy ra đúng tại <code>x = 1</code>!).</li>
            <li>Bắc cầu hai bất đẳng thức: <code>${frac('x', 'x<sup>2</sup> + 3')} ≤ ${frac('x', '2(x + 1)')} ≤ ${frac('x + 1', '8')}</code> với mọi <code>x &gt; 0</code>!</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng ba bất đẳng thức cho <code>a, b, c &gt; 0</code> với <code>a + b + c = 3</code> được <code>T ≤ ${frac('a + b + c + 3', '8')} = ${frac('6', '8')} =</code> <b>3/4</b> (đạt tại <code>a = b = c = 1</code>), chứng minh thuần AM–GM không cần tìm hệ số bất định mà vẫn về đích khớp 100%!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển của phương pháp UCT: Tiếp tuyến chỉ đúng cục bộ quanh x = 1 nhưng bị cắt ở biên x → 0 hoặc x → 3!</div>Không phải hàm số nào kẻ tiếp tuyến tại <code>x = 1</code> cũng luôn nằm một phía trên toàn miền <code>(0, 3)</code>! Ví dụ nếu đề đổi thành <code>a/(4a² + 1)</code>, hiệu tiếp tuyến có thể xuất hiện nhân tử dạng <code>(x − 1)²(x − c)</code> đổi dấu khi <code>x &lt; c</code>. Vì vậy trong bài thi, sau khi tìm được tiếp tuyến UCT, học sinh <b>bắt buộc</b> phải phân tích tử số thành nhân tử <code>(x − 1)² · Q(x)</code> và kiểm tra <code>Q(x) &gt; 0</code> trên toàn bộ miền giá trị của biến (ở bài này <code>Q(x) = x + 3 &gt; 0</code> với mọi <code>x &gt; 0</code> nên an toàn tuyệt đối!).`
      },
      exam4: {
        title: 'Đề 4 (Đề Vào 10 Chuyên Toán): Kỹ Thuật Cauchy (AM–GM) Ngược Dấu',
        exam: 'Đề Vào 10 Chuyên Toán (Kỹ thuật Cauchy ngược dấu)',
        twistSummary: 'Đề yêu cầu tìm GTNN (≥) nhưng biến bình phương nằm ở mẫu số b² + 1 ≥ 2b khiến nghịch đảo bị ngược chiều thành ≤! Phải tách a/(b² + 1) = a − ab²/(b² + 1) để dấu trừ đảo chiều bất đẳng thức trở lại đúng hướng!',
        statementHtml: `
          <p>Cho ba số thực dương <code>a, b, c &gt; 0</code> thỏa mãn <code>a + b + c = 3</code>. Xét biểu thức hoán vị vòng quanh:</p>
          <div class="math-block">Q = ${frac('a', 'b<sup>2</sup> + 1')} + ${frac('b', 'c<sup>2</sup> + 1')} + ${frac('c', 'a<sup>2</sup> + 1')}</div>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị nhỏ nhất</b> của biểu thức <code>Q</code> (nhập phân số tối giản <code>p/q</code> hoặc số thập phân).</p>
        `,
        answerPlaceholder: 'Nhập GTNN dạng phân số p/q hoặc số thập phân (ví dụ: 3/2)...',
        acceptedAnswers: ['3/2', '1.5'],
        hints: [
          'Nếu đánh giá mẫu số <code>b² + 1 ≥ 2b</code> trực tiếp trên <code>a/(b² + 1)</code> thì được <code>a/(b² + 1) ≤ a/(2b)</code> — bị ngược chiều với bài toán tìm GTNN!',
          'Hãy dùng kỹ thuật <b>Cauchy ngược dấu</b>: thêm bớt ở tử số <code>a/(b² + 1) = [a(b² + 1) − ab²] / (b² + 1) = a − ab²/(b² + 1)</code>. Nhờ có dấu trừ phía trước, đánh giá <code>b² + 1 ≥ 2b</code> sẽ đảo chiều thành <code>≥ a − ab/2</code>!',
          'Cộng ba bất đẳng thức hoán vị lại được <code>Q ≥ (a + b + c) − (ab + bc + ca)/2</code>, rồi áp dụng <code>ab + bc + ca ≤ (a + b + c)² / 3 = 3</code> để chốt đáp số!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Dùng kỹ thuật Cauchy ngược dấu: viết <code>a/(b² + 1) = a − ab²/(b² + 1) ≥ a − ab²/(2b) = a − ab/2</code>, cộng theo vòng hoán vị rồi đánh giá <code>ab + bc + ca ≤ (a + b + c)²/3</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Kỹ thuật Cauchy (AM–GM) ngược dấu</i> là thủ thuật giải cứu tình huống khi ta cần tìm Giá trị nhỏ nhất (chiều <code>≥</code>), nhưng ở mẫu số lại có tổng <code>X² + 1</code> chỉ đánh giá được chiều <code>X² + 1 ≥ 2X</code> (làm nghịch đảo bị lật ngược thành chiều <code>≤</code>). Bằng cách tách phần nguyên <code>A / (X² + 1) = A − A·X² / (X² + 1)</code>, ta gắn một <b>dấu trừ</b> trước phân thức dư: dấu trừ này giống như chiếc gương phản chiếu, lật đánh giá <code>≤</code> của phân thức dư thành đánh giá <code>≥</code> đúng chiều mong muốn!</li>
            <li><b>Câu hỏi mở đường:</b> Biểu thức <code>Q</code> không đối xứng hoàn toàn mà chỉ <i>hoán vị vòng quanh</i> (<code>a</code> đi với <code>b²</code>, <code>b</code> đi với <code>c²</code>, <code>c</code> đi với <code>a²</code>), nên không thể kẻ tiếp tuyến một biến độc lập như Đề 3.</li>
            <li><b>Chìa khóa mở bài toán:</b> Sau khi tách ngược dấu <code>a/(b² + 1) ≥ a − ab/2</code> cho cả ba hạng tử, tổng còn lại <code>(a + b + c) − (ab + bc + ca)/2</code> biến biểu thức hoán vị khó chịu thành biểu thức đối xứng sơ cấp cực dễ chặn!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>3/2</b> (hoặc <code>1.5</code>). Tách Cauchy ngược dấu <code>${frac('a', 'b<sup>2</sup> + 1')} ≥ a − ${frac('ab', '2')}</code> và cộng vòng quanh thu được <code>Q ≥ (a + b + c) − ${frac('ab + bc + ca', '2')}</code>. Vì <code>ab + bc + ca ≤ 3</code> nên <code>Q ≥ 3 − 1.5 = 1.5</code> tại <code>a = b = c = 1</code>.`,
        answerCalcHtml: `Cauchy ngược dấu cho <code>Q ≥ (a + b + c) − ${frac('ab + bc + ca', '2')}</code>. Do <code>ab + bc + ca ≤ ${frac('3<sup>2</sup>', '3')} = 3</code> nên <code>Q ≥ 3 − ${frac('3', '2')} = ${frac('3', '2')}</code>.`,
        answerVerifyHtml: `Thử lại tại điểm rơi <code>a = b = c = 1</code>: <code>Q = ${frac('1', '2')} + ${frac('1', '2')} + ${frac('1', '2')} = 1.5</code>; thử tại bộ bất đối xứng <code>(1, 1.9, 0.1)</code> được <code>Q = ${frac('1', '4.61')} + ${frac('1.9', '1.01')} + ${frac('0.1', '2')} ≈ 2.148 &gt; 1.5</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Thực hiện phép tách phần nguyên để đảo chiều đánh giá — Kỹ thuật Cauchy ngược dấu):</b> Xét hạng tử đầu tiên <code>${frac('a', 'b<sup>2</sup> + 1')}</code> với <code>a, b &gt; 0</code>. Ta thêm bớt <code>ab<sup>2</sup></code> ở tử số để tách hằng số <code>1</code> dưới mẫu:</p>
          <div class="math-block">${frac('a', 'b<sup>2</sup> + 1')} = ${frac('a(b<sup>2</sup> + 1) − ab<sup>2</sup>', 'b<sup>2</sup> + 1')} = a − ${frac('ab<sup>2</sup>', 'b<sup>2</sup> + 1')}</div>
          <ul>
            <li>Áp dụng bất đẳng thức AM–GM cho hai số dương <code>b<sup>2</sup></code> và <code>1</code> ở mẫu số: <code>b<sup>2</sup> + 1 ≥ 2√(b<sup>2</sup> · 1) = 2b &gt; 0</code> (dấu bằng khi <code>b = 1</code>).</li>
            <li>Vì tử số <code>ab<sup>2</sup> &gt; 0</code> nên chia cho mẫu nhỏ hơn sẽ được phân thức lớn hơn: <code>${frac('ab<sup>2</sup>', 'b<sup>2</sup> + 1')} ≤ ${frac('ab<sup>2</sup>', '2b')} = ${frac('ab', '2')}</code>.</li>
            <li>Đổi dấu hai vế và cộng thêm <code>a</code>, chiều bất đẳng thức lật lại đúng hướng cần tìm: <code>${frac('a', 'b<sup>2</sup> + 1')} = a − ${frac('ab<sup>2</sup>', 'b<sup>2</sup> + 1')} ≥ a − ${frac('ab', '2')}</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với mọi <code>a, b &gt; 0</code>, ta luôn có <code>${frac('a', 'b<sup>2</sup> + 1')} ≥ a − ${frac('ab', '2')}</code> (dấu bằng khi và chỉ khi <code>b = 1</code>).</p>

          <p><b>Bước 2 (Thiết lập các đánh giá hoán vị vòng quanh và cộng vế theo vế):</b> Hoàn toàn tương tự với các cặp biến dương <code>(b, c)</code> và <code>(c, a)</code>:</p>
          <ul>
            <li>Đánh giá thứ hai: <code>${frac('b', 'c<sup>2</sup> + 1')} = b − ${frac('bc<sup>2</sup>', 'c<sup>2</sup> + 1')} ≥ b − ${frac('bc', '2')}</code> (dấu bằng khi <code>c = 1</code>).</li>
            <li>Đánh giá thứ ba: <code>${frac('c', 'a<sup>2</sup> + 1')} = c − ${frac('ca<sup>2</sup>', 'a<sup>2</sup> + 1')} ≥ c − ${frac('ca', '2')}</code> (dấu bằng khi <code>a = 1</code>).</li>
            <li>Cộng vế theo vế cả ba bất đẳng thức trên, ta thu được biểu thức đối xứng ở vế phải: <code>Q ≥ (a + b + c) − ${frac('ab + bc + ca', '2')}</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Bài toán quy về tìm giá trị lớn nhất của tổng tích đôi <code>ab + bc + ca</code> khi biết <code>a + b + c = 3</code>.</p>

          <p><b>Bước 3 (Chặn trên <code>ab + bc + ca</code> theo <code>(a + b + c)<sup>2</sup></code> và kiểm tra điểm rơi):</b> Sử dụng bất đẳng thức cơ bản <code>3(ab + bc + ca) ≤ (a + b + c)<sup>2</sup></code> (chứng minh từ hiệu số <code>(a + b + c)<sup>2</sup> − 3(ab + bc + ca) = ${frac('1', '2')}[(a − b)<sup>2</sup> + (b − c)<sup>2</sup> + (c − a)<sup>2</sup>] ≥ 0</code>):</p>
          <div class="math-block">ab + bc + ca ≤ ${frac('(a + b + c)<sup>2</sup>', '3')} = ${frac('3<sup>2</sup>', '3')} = 3 &nbsp;⇒&nbsp; −${frac('ab + bc + ca', '2')} ≥ −${frac('3', '2')}</div>
          <ul>
            <li>Thay <code>a + b + c = 3</code> và đánh giá trên vào kết quả Bước 2: <code>Q ≥ 3 − ${frac('3', '2')} = ${frac('3', '2')}</code>.</li>
            <li>Kiểm tra dấu đẳng thức: ba đánh giá AM–GM ở Bước 1–2 đòi hỏi <code>a = b = c = 1</code>, và đánh giá ở Bước 3 cũng đòi hỏi <code>a = b = c</code>; kết hợp <code>a + b + c = 3</code> cho điểm rơi duy nhất <code>a = b = c = 1 &gt; 0</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị nhỏ nhất của <code>Q</code> là <code>${frac('3', '2')}</code>, đạt được duy nhất tại <code>a = b = c = 1</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>a = b = c = 1</code> trực tiếp vào giả thiết và biểu thức gốc: <code>1 + 1 + 1 = 3</code> (đúng) và <code>Q = ${frac('1', '1<sup>2</sup> + 1')} + ${frac('1', '1<sup>2</sup> + 1')} + ${frac('1', '1<sup>2</sup> + 1')} = ${frac('1', '2')} + ${frac('1', '2')} + ${frac('1', '2')} = ${frac('3', '2')} = 1.5</code>. Thử kiểm tra tại bộ biên lệch <code>(2.6, 0.2, 0.2)</code> được <code>Q = ${frac('2.6', '1.04')} + ${frac('0.2', '1.04')} + ${frac('0.2', '7.76')} ≈ 2.5 + 0.192 + 0.026 = 2.718 &gt; 1.5</code>. Vậy giá trị nhỏ nhất của <code>Q</code> bằng <b>3/2</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập đồng nhất thức đại số cho từng phân thức không cần định lý AM–GM):</b> Với mọi <code>a, b &gt; 0</code>, ta tính trực tiếp hiệu số giữa <code>${frac('a', 'b<sup>2</sup> + 1')}</code> và đại lượng tuyến tính hóa <code>a − ${frac('ab', '2')}</code> bằng phép quy đồng mẫu số:</p>
          <div class="math-block">${frac('a', 'b<sup>2</sup> + 1')} − (a − ${frac('ab', '2')}) = a · ${frac('2 − 2(b<sup>2</sup> + 1) + b(b<sup>2</sup> + 1)', '2(b<sup>2</sup> + 1)')} = ${frac('ab(b − 1)<sup>2</sup>', '2(b<sup>2</sup> + 1)')}</div>
          <p><b>Bước 2 (Biểu diễn toàn bộ hiệu <code>Q − ${frac('3', '2')}</code> dưới dạng Tổng các bình phương S.O.S tường minh):</b> Tương tự cho hai phân thức còn lại và sử dụng giả thiết <code>a + b + c = 3</code> để viết <code>(a + b + c) − ${frac('ab + bc + ca', '2')} − ${frac('3', '2')} = ${frac('3 − (ab + bc + ca)', '2')} = ${frac('(a + b + c)<sup>2</sup> − 3(ab + bc + ca)', '6')} = ${frac('(a − b)<sup>2</sup> + (b − c)<sup>2</sup> + (c − a)<sup>2</sup>', '12')}</code>, ta thu được đẳng thức S.O.S (Sum of Squares) tuyệt đẹp:</p>
          <ul>
            <li><code>Q − ${frac('3', '2')} = ${frac('ab(b − 1)<sup>2</sup>', '2(b<sup>2</sup> + 1)')} + ${frac('bc(c − 1)<sup>2</sup>', '2(c<sup>2</sup> + 1)')} + ${frac('ca(a − 1)<sup>2</sup>', '2(a<sup>2</sup> + 1)')} + ${frac('(a − b)<sup>2</sup> + (b − c)<sup>2</sup> + (c − a)<sup>2</sup>', '12')}</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>a, b, c &gt; 0</code> nên mọi hạng tử ở vế phải đều không âm, suy ra ngay <code>Q − ${frac('3', '2')} ≥ 0 ⇔ Q ≥ ${frac('3', '2')}</code>, và hiệu bằng <code>0</code> khi và chỉ khi <code>a = b = c = 1</code>. Phép phân tích S.O.S kiểm chứng chéo đáp số <b>3/2</b> chặt chẽ 100%!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy ngộ nhận chết người khi dùng Engel sai: Tưởng rằng a + b + c = 3 thì ab² + bc² + ca² ≤ 3!</div>Rất nhiều thí sinh viết <code>Q = a²/(ab² + a) + b²/(bc² + b) + c²/(ca² + c) ≥ 9 / (ab² + bc² + ca² + 3)</code> rồi <b>bịa ra bổ đề sai</b> <code>ab² + bc² + ca² ≤ 3</code> để ép ra <code>9/6 = 3/2</code>! Phản ví dụ bác bỏ ngay lập tức: lấy <code>a = 1, b = 1.9, c = 0.1</code> (có tổng <code>1 + 1.9 + 0.1 = 3</code>), khi đó <code>ab² + bc² + ca² = 1 · (3.61) + 1.9 · (0.01) + 0.1 · (1) = 3.729 &gt; 3</code> (thực tế GTLN của <code>ab² + bc² + ca²</code> tiến tới tận <code>4</code> khi <code>(a, b, c) → (1, 2, 0)</code>)! Tuyệt đối không bao giờ ngộ nhận bất đẳng thức hoán vị bậc ba mà không kiểm chứng biên.`
      }
    },

    // ========================================================================
    // ID 420 — TƯƠNG GIAO PARABOL y = ax² – ĐƯỜNG THẲNG & VIÈTE HÌNH HỌC TRÊN OXY
    // ========================================================================
    {
      id: 420,
      code: 'L9 • CĐ 20',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'alg',
      curriculumRank: 5.5,
      traditions: ['vn', 'us', 'asia'],
      stars: 3,
      exam: 'Tuyển sinh vào 10 Hà Nội & TP.HCM',
      topic: 'Tương giao Parabol y = ax² – Đường thẳng & Viète hình học trên Oxy',
      shortTitle: 'Tương Giao Parabol y = x² & Viète Hình Học',
      title: 'Lớp 9 – Chuyên đề 420 (Hàm số & Viète): Tương Giao Parabol y = x² – Đường Thẳng, Diện Tích Tam Giác OAB & Tiếp Tuyến',
      vizId: 'g9_parabola_viete_oxy',
      vizTitle: 'Mặt Phẳng Tọa Độ Oxy: Giao Điểm Parabol (P) – Đường Thẳng (d) & Hệ Thức Viète',
      vizGuideHtml: 'Kéo thanh trượt tham số <code>m</code> để quan sát đường thẳng <code>(d)</code> tịnh tiến theo phương tung độ: khi <code>m &lt; 0</code> không cắt, <code>m = 0</code> tiếp xúc và <code>m = 4</code> cắt tại <code>(−1, 1)</code> và <code>(3, 9)</code> thỏa <code>x₁² + x₂² = 10</code>.',
      statementHtml: `
        <p>Trong mặt phẳng tọa độ <code>Oxy</code>, cho Parabol <code>(P): y = x<sup>2</sup></code> và đường thẳng <code>(d): y = 2x + m − 1</code> (với <code>m</code> là tham số thực).</p>
        <p><b>Câu hỏi:</b> Tìm giá trị của tham số <b><code>m</code></b> để đường thẳng <code>(d)</code> cắt Parabol <code>(P)</code> tại <b>hai điểm phân biệt</b> có hoành độ <code>x<sub>1</sub>, x<sub>2</sub></code> thỏa mãn <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>.</p>
      `,
      answerPlaceholder: 'Nhập giá trị tham số m (ví dụ: 4)...',
      acceptedAnswers: ['4', 'm = 4'],
      hints: [
        'Lập phương trình hoành độ giao điểm của <code>(P)</code> và <code>(d)</code> bằng cách cho hai vế phải bằng nhau: <code>x² = 2x + m − 1 ⇔ x² − 2x − m + 1 = 0</code>.',
        'Đặt chốt chặn <b>hai điểm phân biệt</b> bằng biệt thức <code>Δ\' = (−1)² − 1 · (−m + 1) = m &gt; 0</code> trước khi viết hệ thức Viète <code>x₁ + x₂ = 2</code> và <code>x₁x₂ = 1 − m</code>!',
        'Biến đổi <code>x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 10</code>, thay tổng và tích theo <code>m</code> rồi đối chiếu lại điều kiện <code>m &gt; 0</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Lập phương trình hoành độ giao điểm <code>x² − 2x − m + 1 = 0</code>, đặt điều kiện hai nghiệm phân biệt <code>Δ\' = m &gt; 0</code>, rồi thay Viète vào <code>x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 10</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên mặt phẳng tọa độ <code>Oxy</code>, một điểm <code>M(x, y)</code> là giao điểm chung của đồ thị Parabol <code>(P): y = a·x²</code> và đường thẳng <code>(d): y = k·x + b</code> khi tọa độ của nó thỏa mãn đồng thời cả hai công thức, nghĩa là hoành độ <code>x</code> phải là nghiệm của <i>phương trình hoành độ giao điểm</i> <code>a·x² = k·x + b</code>. Số giao điểm thực của hai đồ thị đúng bằng số nghiệm thực phân biệt của phương trình bậc hai này (<code>2</code> điểm khi <code>Δ &gt; 0</code>, <code>1</code> điểm tiếp xúc khi <code>Δ = 0</code>, và <code>0</code> điểm khi <code>Δ &lt; 0</code>).</li>
          <li><b>Câu hỏi mở đường:</b> Nếu giải tường minh hai nghiệm <code>x₁, x₂</code> theo công thức nghiệm chứa căn <code>√m</code> rồi mới đem bình phương cộng lại thì phép tính chứa căn thức dễ sai dấu khi bài toán phức tạp hơn.</li>
          <li><b>Chìa khóa mở bài toán:</b> Khóa chặt điều kiện <code>Δ' &gt; 0</code> để bảo toàn hai giao điểm phân biệt, sau đó dùng hằng đẳng thức đối xứng <code>x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂</code> để thay trực tiếp tổng – tích Viète mà không cần giải nghiệm lẻ!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Quên điều kiện Δ &gt; 0 (hoặc nhầm "hai điểm phân biệt" thành Δ ≥ 0) và sai dấu hằng đẳng thức x₁² + x₂²!</div>Hai lỗi trừ điểm nặng nhất trong bài thi Tuyển sinh lớp 10: (1) Đề yêu cầu cắt tại <b>hai điểm phân biệt</b> nhưng thí sinh đặt <code>Δ' ≥ 0</code> (bao gồm cả nghiệm kép tiếp xúc tại 1 điểm duy nhất!) hoặc quên hẳn không xét <code>Δ' &gt; 0</code> rồi áp thẳng Viète; (2) Viết sai hằng đẳng thức thành <code>x₁² + x₂² = (x₁ + x₂)² + 2x₁x₂</code> hoặc quên ngoặc khi nhân <code>−2(1 − m)</code> thành <code>−2 − 2m</code> thay vì <code>−2 + 2m</code>!`,
      mindsetHtml: `
        <p>• <b>Cầu nối Đại số – Hình học Giải tích (Descartes Bridge):</b> Mọi bài toán tương giao hình học giữa đường bậc hai và đường thẳng trên <code>Oxy</code> đều dịch song ánh sang ngôn ngữ biệt thức <code>Δ</code> và đa thức đối xứng Viète của phương trình bậc hai.</p>
        <p>• <b>Liên hệ Đồ họa Máy tính (Ray Tracing 3D):</b> Trong lập trình game và dựng hình quang học, mỗi khi tính tia sáng chiếu trúng bề mặt cong bậc hai (thấu kính, gương parabol, mặt cầu), GPU thực chất đang giải hàng triệu phương trình hoành độ giao điểm và kiểm tra dấu của <code>Δ</code> mỗi giây!</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>4</b> (tức <code>m = 4</code>). Phương trình hoành độ giao điểm <code>x<sup>2</sup> − 2x − m + 1 = 0</code> có hai nghiệm phân biệt khi <code>Δ' = m &gt; 0</code>. Theo hệ thức Viète, <code>(x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 4 − 2(1 − m) = 10</code>, giải được <code>m = 4 &gt; 0</code>.`,
      answerCalcHtml: `PT hoành độ giao điểm <code>x<sup>2</sup> − 2x + 1 − m = 0</code> có <code>Δ' = m &gt; 0</code>. Từ <code>(x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 2<sup>2</sup> − 2(1 − m) = 10</code> suy ra <code>2m + 2 = 10 ⇔ m = 4</code>.`,
      answerVerifyHtml: `Thử lại <code>m = 4 &gt; 0</code>: phương trình <code>x<sup>2</sup> − 2x − 3 = 0</code> có hai nghiệm phân biệt <code>x<sub>1</sub> = −1, x<sub>2</sub> = 3</code> thỏa mãn <code>(−1)<sup>2</sup> + 3<sup>2</sup> = 1 + 9 = 10</code>, khớp tuyệt đối.`,
      solutions: [
        {
          tab: 'Cách 1: Điều kiện Δ\' & Hệ thức Viète ★',
          title: 'Quy trình chuẩn mực Tuyển sinh vào 10: Lập PT hoành độ giao điểm, xét Δ\' > 0 và biến đổi Viète',
          bodyHtml: `
            <p><b>Bước 1 (Lập phương trình hoành độ giao điểm và tìm điều kiện cắt tại hai điểm phân biệt):</b> Xét phương trình hoành độ giao điểm của Parabol <code>(P): y = x<sup>2</sup></code> và đường thẳng <code>(d): y = 2x + m − 1</code>:</p>
            <div class="math-block">x<sup>2</sup> = 2x + m − 1 &nbsp;⇔&nbsp; x<sup>2</sup> − 2x + (1 − m) = 0 &nbsp;&nbsp;(*)</div>
            <ul>
              <li>Phương trình <code>(*)</code> là phương trình bậc hai ẩn <code>x</code> có các hệ số <code>a = 1 ≠ 0</code>, <code>b = −2</code> (nên <code>b' = −1</code>) và <code>c = 1 − m</code>.</li>
              <li>Tính biệt thức thu gọn: <code>Δ' = (b')<sup>2</sup> − a · c = (−1)<sup>2</sup> − 1 · (1 − m) = 1 − 1 + m = m</code>.</li>
              <li>Để đường thẳng <code>(d)</code> cắt Parabol <code>(P)</code> tại <b>hai điểm phân biệt</b>, phương trình <code>(*)</code> phải có hai nghiệm thực phân biệt, tức là <code>Δ' &gt; 0 ⇔ m &gt; 0</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Điều kiện cần và đủ để <code>(d)</code> cắt <code>(P)</code> tại hai điểm phân biệt là <code>m &gt; 0</code>.</p>

            <p><b>Bước 2 (Thiết lập hệ thức Viète và biến đổi biểu thức đối xứng <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code>):</b> Với điều kiện <code>m &gt; 0</code>, gọi <code>x<sub>1</sub>, x<sub>2</sub></code> là hai hoành độ giao điểm phân biệt (tức hai nghiệm của <code>(*)</code>). Theo định lý Viète, ta có:</p>
            <ul>
              <li>Tổng hai nghiệm: <code>x<sub>1</sub> + x<sub>2</sub> = −${frac('b', 'a')} = −${frac('−2', '1')} = 2</code>.</li>
              <li>Tích hai nghiệm: <code>x<sub>1</sub> · x<sub>2</sub> = ${frac('c', 'a')} = 1 − m</code>.</li>
              <li>Biến đổi giả thiết về tổng và tích: <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub><sup>2</sup> + 2x<sub>1</sub>x<sub>2</sub> + x<sub>2</sub><sup>2</sup>) − 2x<sub>1</sub>x<sub>2</sub> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub></code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Biểu thức <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code> được biểu diễn theo tham số <code>m</code> là <code>2<sup>2</sup> − 2(1 − m)</code>.</p>

            <p><b>Bước 3 (Giải phương trình tìm <code>m</code> và đối chiếu điều kiện xác nhận giao điểm):</b> Thay biểu thức vừa thu được vào hệ thức đề bài <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>:</p>
            <div class="math-block">2<sup>2</sup> − 2(1 − m) = 10 &nbsp;⇔&nbsp; 4 − 2 + 2m = 10 &nbsp;⇔&nbsp; 2 + 2m = 10 &nbsp;⇔&nbsp; 2m = 8 &nbsp;⇔&nbsp; m = 4</div>
            <ul>
              <li>Đối chiếu với điều kiện có hai giao điểm phân biệt ở Bước 1 (<code>m &gt; 0</code>): vì <code>4 &gt; 0</code> nên giá trị <code>m = 4</code> hoàn toàn <b>thỏa mãn</b>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Giá trị duy nhất của tham số thỏa mãn yêu cầu bài toán là <code>m = 4</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>m = 4</code> trực tiếp vào phương trình đường thẳng <code>(d): y = 2x + 3</code>. Phương trình hoành độ giao điểm với <code>(P): y = x<sup>2</sup></code> là <code>x<sup>2</sup> − 2x − 3 = 0 ⇔ (x + 1)(x − 3) = 0</code>, cho đúng hai nghiệm phân biệt <code>x<sub>1</sub> = −1</code> và <code>x<sub>2</sub> = 3</code> (tương ứng hai giao điểm phân biệt <code>A(−1, 1)</code> và <code>B(3, 9)</code>). Tính tổng bình phương hai hoành độ: <code>(−1)<sup>2</sup> + 3<sup>2</sup> = 1 + 9 = 10</code>, khớp tuyệt đối với đề bài! Vậy <b>m = 4</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Hạ bậc qua tung độ y₁ + y₂',
          title: 'Dùng ý nghĩa hình học xᵢ² = yᵢ = 2xᵢ + m − 1 để hạ bậc trực tiếp không cần tích Viète',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra điều kiện <code>Δ' &gt; 0</code> và nhận xét ý nghĩa tung độ trên Parabol):</b> Phương trình hoành độ giao điểm <code>x<sup>2</sup> − 2x + 1 − m = 0</code> có hai nghiệm phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code> khi và chỉ khi <code>Δ' = m &gt; 0</code>. Vì hai giao điểm cùng nằm trên cả <code>(P): y = x<sup>2</sup></code> lẫn <code>(d): y = 2x + m − 1</code>, tung độ của chúng thỏa mãn phép hạ bậc bậc hai xuống bậc nhất:</p>
            <div class="math-block">x<sub>1</sub><sup>2</sup> = y<sub>1</sub> = 2x<sub>1</sub> + m − 1 &nbsp;&nbsp;và&nbsp;&nbsp; x<sub>2</sub><sup>2</sup> = y<sub>2</sub> = 2x<sub>2</sub> + m − 1</div>
            <p><b>Bước 2 (Cộng hai tung độ và thay tổng Viète <code>x<sub>1</sub> + x<sub>2</sub> = 2</code>):</b> Cộng vế theo vế hai đẳng thức hạ bậc ở Bước 1, ta không cần đụng tới tích <code>x<sub>1</sub>x<sub>2</sub></code>:</p>
            <ul>
              <li><code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 2(x<sub>1</sub> + x<sub>2</sub>) + 2m − 2</code>.</li>
              <li>Theo Viète, tổng hai hoành độ luôn cố định bằng <code>x<sub>1</sub> + x<sub>2</sub> = 2</code>, nên <code>10 = 2 · 2 + 2m − 2 = 2m + 2 ⇔ 2m = 8 ⇔ m = 4</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Giá trị <code>m = 4</code> thỏa mãn điều kiện <code>m &gt; 0</code>, cho hai giao điểm có tung độ <code>y<sub>1</sub> = 1</code> và <code>y<sub>2</sub> = 9</code> (tổng <code>y<sub>1</sub> + y<sub>2</sub> = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>), trùng khớp 100% với đáp số <b>4</b> của Cách 1!</p>
          `
        },
        {
          tab: 'Cách 3: Giải nghiệm tường minh theo √m',
          title: 'Đưa phương trình hoành độ giao điểm về bình phương đúng (x − 1)² = m',
          bodyHtml: `
            <p><b>Bước 1 (Hoàn thành hằng đẳng thức bình phương ngay trên phương trình hoành độ giao điểm):</b> Quan sát vế trái của phương trình hoành độ giao điểm <code>x<sup>2</sup> − 2x + 1 − m = 0</code>, ba hạng tử đầu <code>x<sup>2</sup> − 2x + 1</code> chính là hằng đẳng thức bình phương của một hiệu <code>(x − 1)<sup>2</sup></code>! Chuyển tham số <code>m</code> sang vế phải, phương trình có dạng đối xứng tâm cực gọn:</p>
            <div class="math-block">(x − 1)<sup>2</sup> = m</div>
            <p><b>Bước 2 (Giải trực tiếp hai hoành độ theo <code>√m</code> và thay vào hệ thức bình phương):</b> Biện luận trực tiếp từ bình phương không âm <code>(x − 1)<sup>2</sup> ≥ 0</code>: nếu <code>m ≤ 0</code> thì phương trình vô nghiệm hoặc chỉ có nghiệm kép <code>x = 1</code>, nên để tồn tại hai nghiệm thực phân biệt thì điều kiện bắt buộc là <code>m &gt; 0</code>. Khi đó hai hoành độ giao điểm phân biệt là <code>x<sub>1</sub> = 1 − √m</code> và <code>x<sub>2</sub> = 1 + √m</code>. Thay trực tiếp vào điều kiện <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>:</p>
            <ul>
              <li>Khai triển từng bình phương: <code>(1 − √m)<sup>2</sup> + (1 + √m)<sup>2</sup> = 10 ⇔ (1 − 2√m + m) + (1 + 2√m + m) = 10</code>.</li>
              <li>Hai hạng tử căn đối dấu <code>−2√m</code> và <code>+2√m</code> tự động triệt tiêu sạch sẽ, thu gọn còn phương trình bậc nhất <code>2 + 2m = 10 ⇔ 2m = 8 ⇔ m = 4</code>.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với <code>m = 4 &gt; 0</code> (thỏa điều kiện hai giao điểm phân biệt), hai hoành độ là <code>1 − √4 = −1</code> và <code>1 + √4 = 3</code>, kiểm tra <code>(−1)<sup>2</sup> + 3<sup>2</sup> = 1 + 9 = 10</code>. Ba cách giải độc lập đều hội tụ về đáp số duy nhất <b>4</b>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Tuyển sinh 10 & AMC 10): Diện Tích Tam Giác OAB Khi Đường Thẳng Cắt Trục Tung',
        exam: 'Tuyển sinh 10 & AMC 10 (Diện tích △OAB cắt trục tung)',
        twistSummary: 'Kết hợp Viète với Hình học tọa độ: đường thẳng y = x + m (m > 0) cắt trục tung Oy tại C(0, m), chia △OAB thành hai tam giác chung đáy OC = m có đường cao |x₁| và |x₂| ⇒ S(OAB) = ½ · m · (x₂ − x₁)!',
        statementHtml: `
          <p>Trong mặt phẳng tọa độ <code>Oxy</code>, cho Parabol <code>(P): y = x<sup>2</sup></code> và đường thẳng <code>(d): y = x + m</code> (với <code>m &gt; 0</code>) cắt <code>(P)</code> tại hai điểm phân biệt <code>A</code> và <code>B</code> nằm về hai phía của trục tung <code>Oy</code>.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của tham số <b><code>m</code></b> để diện tích tam giác <code>OAB</code> (với <code>O</code> là gốc tọa độ) đúng bằng <b><code>3</code></b> (đơn vị diện tích).</p>
        `,
        answerPlaceholder: 'Nhập giá trị tham số m (ví dụ: 2)...',
        acceptedAnswers: ['2', 'm = 2'],
        hints: [
          'Phương trình hoành độ giao điểm <code>x² − x − m = 0</code> với <code>m &gt; 0</code> có tích <code>a·c = −m &lt; 0</code> nên luôn có hai nghiệm trái dấu <code>x₁ &lt; 0 &lt; x₂</code>.',
          'Gọi <code>C(0, m)</code> là giao điểm của đường thẳng <code>(d): y = x + m</code> với trục tung <code>Oy</code>. Vì <code>A, B</code> nằm hai phía trục tung nên đoạn <code>OC = m</code> chia <code>△OAB</code> thành hai tam giác <code>△OAC</code> và <code>△OBC</code>!',
          'Khoảng cách từ <code>A</code> và <code>B</code> tới trục <code>Oy</code> lần lượt là <code>|x₁| = −x₁</code> và <code>|x₂| = x₂</code>, nên <code>S(OAB) = ½ · m · (x₂ − x₁) = ½ · m · √[(x₁ + x₂)² − 4x₁x₂] = 3</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Tách <code>△OAB</code> theo giao điểm <code>C(0, m)</code> trên trục tung <code>Oy</code>: <code>S(OAB) = S(OAC) + S(OBC) = ½ · OC · (|x₁| + |x₂|) = ½ · m · √(1 + 4m) = 3</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên mặt phẳng tọa độ <code>Oxy</code>, khoảng cách vuông góc từ một điểm <code>M(x₀, y₀)</code> bất kỳ đến trục tung <code>Oy</code> chính là trị tuyệt đối hoành độ <code>|x₀|</code>, còn khoảng cách đến trục hoành <code>Ox</code> là <code>|y₀|</code>. Khi hai điểm <code>A(x₁, y₁)</code> và <code>B(x₂, y₂)</code> nằm về hai phía của trục tung (tức <code>x₁ &lt; 0 &lt; x₂</code>), đoạn thẳng <code>AB</code> cắt trục <code>Oy</code> tại điểm <code>C(0, m)</code> nằm giữa <code>A</code> và <code>B</code>, cho phép cộng diện tích hai tam giác chung đáy <code>OC</code> cực gọn!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu tính độ dài đoạn chéo <code>AB = √[(x₂ − x₁)² + (y₂ − y₁)²]</code> rồi tìm khoảng cách từ gốc <code>O(0, 0)</code> đến đường thẳng <code>(d)</code> theo hình học phẳng thì phải chứng minh lại công thức khoảng cách khá dài.</li>
            <li><b>Chìa khóa mở bài toán:</b> Cắt đôi <code>△OAB</code> dọc theo trục tung <code>Oy</code>: đáy chung là <code>OC = m</code> và tổng hai đường cao là <code>|x₁| + |x₂| = x₂ − x₁ = √[(x₁ + x₂)² − 4x₁x₂]</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>2</b> (tức <code>m = 2</code>). Với <code>m &gt; 0</code>, phương trình <code>x<sup>2</sup> − x − m = 0</code> có hai nghiệm trái dấu và đường thẳng cắt <code>Oy</code> tại <code>C(0, m)</code>. Diện tích <code>S(OAB) = ${frac('1', '2')}m(x<sub>2</sub> − x<sub>1</sub>) = ${frac('1', '2')}m√(1 + 4m) = 3</code> cho nghiệm dương duy nhất <code>m = 2</code>.`,
        answerCalcHtml: `Từ <code>S(OAB) = ${frac('1', '2')} · OC · (|x<sub>1</sub>| + |x<sub>2</sub>|) = ${frac('1', '2')}m√(1 + 4m) = 3</code> với <code>m &gt; 0</code>, suy ra <code>m√(1 + 4m) = 6 ⇔ m = 2</code>.`,
        answerVerifyHtml: `Thử lại <code>m = 2</code>: giao điểm là <code>A(−1, 1)</code> và <code>B(2, 4)</code>, cắt <code>Oy</code> tại <code>C(0, 2)</code>; diện tích <code>S(OAB) = ${frac('1', '2')} · 2 · (1 + 2) = 3</code>, khớp 100%.`,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh hai giao điểm luôn nằm về hai phía trục tung với mọi <code>m &gt; 0</code>):</b> Lập phương trình hoành độ giao điểm của <code>(P): y = x<sup>2</sup></code> và <code>(d): y = x + m</code>:</p>
          <div class="math-block">x<sup>2</sup> = x + m &nbsp;⇔&nbsp; x<sup>2</sup> − x − m = 0 &nbsp;&nbsp;(*)</div>
          <ul>
            <li>Vì giả thiết cho <code>m &gt; 0</code> nên tích hệ số <code>a · c = 1 · (−m) = −m &lt; 0</code> (và biệt thức <code>Δ = 1 + 4m &gt; 1 &gt; 0</code>).</li>
            <li>Do đó phương trình <code>(*)</code> luôn có hai nghiệm thực trái dấu; không mất tính tổng quát giả sử <code>x<sub>1</sub> &lt; 0 &lt; x<sub>2</sub></code>, tương ứng hai giao điểm <code>A(x<sub>1</sub>, y<sub>1</sub>)</code> và <code>B(x<sub>2</sub>, y<sub>2</sub>)</code> nằm về hai phía trục tung <code>Oy</code>.</li>
            <li>Theo định lý Viète: <code>x<sub>1</sub> + x<sub>2</sub> = 1</code> và <code>x<sub>1</sub>x<sub>2</sub> = −m</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với mọi <code>m &gt; 0</code>, hai hoành độ thỏa <code>x<sub>1</sub> &lt; 0 &lt; x<sub>2</sub></code>, <code>x<sub>1</sub> + x<sub>2</sub> = 1</code> và <code>x<sub>1</sub>x<sub>2</sub> = −m</code>.</p>

          <p><b>Bước 2 (Thiết lập công thức diện tích tam giác <code>OAB</code> bằng cách cắt đôi theo trục tung <code>Oy</code>):</b> Cho <code>x = 0</code> vào phương trình <code>(d): y = x + m</code>, ta tìm được giao điểm của đoạn thẳng <code>AB</code> với trục tung <code>Oy</code> là <code>C(0, m)</code> (vì <code>x<sub>1</sub> &lt; 0 &lt; x<sub>2</sub></code> nên <code>C</code> nằm giữa <code>A</code> và <code>B</code>, còn gốc <code>O(0, 0)</code> không thuộc <code>(d)</code> do <code>m &gt; 0</code>):</p>
          <ul>
            <li>Độ dài cạnh đáy chung trên trục tung là <code>OC = |m| = m</code>.</li>
            <li>Hạ <code>AA' ⊥ Oy</code> và <code>BB' ⊥ Oy</code>: độ dài hai đường cao tương ứng của <code>△OAC</code> và <code>△OBC</code> là <code>AA' = |x<sub>1</sub>| = −x<sub>1</sub></code> (do <code>x<sub>1</sub> &lt; 0</code>) và <code>BB' = |x<sub>2</sub>| = x<sub>2</sub></code> (do <code>x<sub>2</sub> &gt; 0</code>).</li>
            <li>Cộng diện tích hai tam giác: <code>S(OAB) = S(OAC) + S(OBC) = ${frac('1', '2')} · OC · AA' + ${frac('1', '2')} · OC · BB' = ${frac('1', '2')}m(x<sub>2</sub> − x<sub>1</sub>)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Diện tích tam giác <code>OAB</code> được tính gọn qua hiệu hai hoành độ là <code>S(OAB) = ${frac('1', '2')}m(x<sub>2</sub> − x<sub>1</sub>)</code>.</p>

          <p><b>Bước 3 (Tính hiệu <code>x<sub>2</sub> − x<sub>1</sub></code> theo Viète và giải phương trình tìm <code>m</code>):</b> Vì <code>x<sub>2</sub> − x<sub>1</sub> &gt; 0</code>, ta biểu diễn bình phương của hiệu qua tổng và tích Viète:</p>
          <div class="math-block">(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 4x<sub>1</sub>x<sub>2</sub> = 1<sup>2</sup> − 4(−m) = 1 + 4m &nbsp;⇒&nbsp; x<sub>2</sub> − x<sub>1</sub> = √(1 + 4m)</div>
          <ul>
            <li>Theo giả thiết <code>S(OAB) = 3</code>, ta có phương trình: <code>${frac('1', '2')}m√(1 + 4m) = 3 ⇔ m√(1 + 4m) = 6</code>.</li>
            <li>Với <code>m &gt; 0</code>, bình phương hai vế dương được: <code>m<sup>2</sup>(1 + 4m) = 36 ⇔ 4m<sup>3</sup> + m<sup>2</sup> − 36 = 0</code>.</li>
            <li>Nhẩm nghiệm đẹp <code>m = 2</code> để tách nhân tử: <code>(4m<sup>3</sup> − 8m<sup>2</sup>) + (9m<sup>2</sup> − 18m) + (18m − 36) = 0 ⇔ (m − 2)(4m<sup>2</sup> + 9m + 18) = 0</code>.</li>
            <li>Vì <code>m &gt; 0</code> nên <code>4m<sup>2</sup> + 9m + 18 &gt; 18 &gt; 0</code> (thậm chí tam thức này vô nghiệm trên toàn <code>ℝ</code>), suy ra nghiệm duy nhất là <code>m = 2</code> (thỏa <code>m &gt; 0</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Phương trình diện tích có nghiệm thực dương duy nhất là <code>m = 2</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>m = 2 &gt; 0</code>, đường thẳng <code>(d): y = x + 2</code> cắt <code>(P): y = x<sup>2</sup></code> tại nghiệm của <code>x<sup>2</sup> − x − 2 = 0 ⇔ (x + 1)(x − 2) = 0</code>, cho hai điểm <code>A(−1, 1)</code> và <code>B(2, 4)</code> nằm hai phía trục <code>Oy</code>, cắt <code>Oy</code> tại <code>C(0, 2)</code>. Tính trực tiếp <code>S(OAB) = S(OAC) + S(OBC) = ${frac('1', '2')} · 2 · 1 + ${frac('1', '2')} · 2 · 2 = 1 + 2 = 3</code> (khớp tuyệt đối!). Vậy <b>m = 2</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Dựng hình thang vuông chiếu xuống trục hoành <code>Ox</code> để tính diện tích <code>△OAB</code>):</b> Với <code>x<sub>1</sub> &lt; 0 &lt; x<sub>2</sub></code> là hai nghiệm của <code>x<sup>2</sup> − x − m = 0</code> (<code>m &gt; 0</code>), hạ <code>AH ⊥ Ox</code> tại <code>H(x<sub>1</sub>, 0)</code> và <code>BK ⊥ Ox</code> tại <code>K(x<sub>2</sub>, 0)</code>. Tứ giác <code>ABKH</code> là hình thang vuông có hai đáy <code>AH = y<sub>1</sub> = x<sub>1</sub><sup>2</sup></code>, <code>BK = y<sub>2</sub> = x<sub>2</sub><sup>2</sup></code> và chiều cao <code>HK = x<sub>2</sub> − x<sub>1</sub></code>.</p>
          <p><b>Bước 2 (Lấy diện tích hình thang trừ hai tam giác vuông tại gốc <code>O</code>):</b> Vì gốc <code>O(0, 0)</code> nằm giữa <code>H</code> và <code>K</code> với <code>OH = −x<sub>1</sub></code> và <code>OK = x<sub>2</sub></code>, ta có:</p>
          <div class="math-block">S(OAB) = S(ABKH) − S(OAH) − S(OBK) = ${frac('(y<sub>1</sub> + y<sub>2</sub>)(x<sub>2</sub> − x<sub>1</sub>)', '2')} − ${frac('(−x<sub>1</sub>)y<sub>1</sub>', '2')} − ${frac('x<sub>2</sub>y<sub>2</sub>', '2')} = ${frac('x<sub>2</sub>y<sub>1</sub> − x<sub>1</sub>y<sub>2</sub>', '2')}</div>
          <ul>
            <li>Thay <code>y<sub>1</sub> = x<sub>1</sub><sup>2</sup></code> và <code>y<sub>2</sub> = x<sub>2</sub><sup>2</sup></code> vào tử số: <code>x<sub>2</sub>x<sub>1</sub><sup>2</sup> − x<sub>1</sub>x<sub>2</sub><sup>2</sup> = (−x<sub>1</sub>x<sub>2</sub>)(x<sub>2</sub> − x<sub>1</sub>) = m(x<sub>2</sub> − x<sub>1</sub>) = m√(1 + 4m)</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <code>${frac('1', '2')}m√(1 + 4m) = 3 ⇔ m√(1 + 4m) = 6</code>, nhận xét hàm <code>g(m) = m√(1 + 4m)</code> đồng biến nghiêm ngặt trên <code>(0, +∞)</code> (tích hai hàm dương cùng tăng) và <code>g(2) = 2√9 = 6</code>, nên <code>m =</code> <b>2</b> là nghiệm duy nhất, kiểm chứng chéo khớp 100% với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên trị tuyệt đối khi lấy khoảng cách từ điểm có hoành độ âm đến trục tung!</div>Điểm <code>A(x₁, y₁)</code> nằm bên trái trục tung có <code>x₁ &lt; 0</code>, nên độ dài đoạn vuông góc từ <code>A</code> đến <code>Oy</code> phải là <code>|x₁| = −x₁ &gt; 0</code>! Nếu học sinh viết nhầm tổng hai đường cao là <code>x₁ + x₂ = 1</code> thay vì <code>|x₁| + |x₂| = x₂ − x₁ = √(1 + 4m)</code>, công thức diện tích sẽ biến thành <code>½ · m · 1 = 3 ⇒ m = 6</code> (sai hoàn toàn vì thực chất <code>½ · m · |x₁ + x₂|</code> là hiệu diện tích hai tam giác chứ không phải tổng diện tích!).`
      },
      exam3: {
        title: 'Đề 3 (Tuyển sinh 10 Nâng cao): Kỹ Thuật Khử Tung Độ Trong Biểu Thức Viète Bất Đối Xứng',
        exam: 'Tuyển sinh 10 Nâng cao (Khử tung độ giao điểm)',
        twistSummary: 'Hệ thức đề cho y₁ + 3x₂ = 13 trông cực kỳ lệch vế! Nhưng vì giao điểm A(x₁, y₁) cũng nằm trên đường thẳng (d): y = 3x + m − 2 nên thay y₁ = 3x₁ + m − 2 biến ngay biểu thức bất đối xứng thành tổng đối xứng 3(x₁ + x₂) + m − 2!',
        statementHtml: `
          <p>Trong mặt phẳng tọa độ <code>Oxy</code>, cho Parabol <code>(P): y = x<sup>2</sup></code> và đường thẳng <code>(d): y = 3x + m − 2</code>.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của tham số <b><code>m</code></b> để đường thẳng <code>(d)</code> cắt Parabol <code>(P)</code> tại hai điểm phân biệt <code>A(x<sub>1</sub>, y<sub>1</sub>)</code> và <code>B(x<sub>2</sub>, y<sub>2</sub>)</code> thỏa mãn <code>y<sub>1</sub> + 3x<sub>2</sub> = 13</code>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tham số m (ví dụ: 6)...',
        acceptedAnswers: ['6', 'm = 6'],
        hints: [
          'Lập phương trình hoành độ giao điểm <code>x² − 3x − m + 2 = 0</code>, đặt điều kiện cắt tại hai điểm phân biệt <code>Δ = 9 − 4(2 − m) = 4m + 1 &gt; 0 ⇔ m &gt; −1/4</code>.',
          'Khoan vội thay <code>y₁ = x₁²</code>! Hãy nhớ giao điểm <code>A(x₁, y₁)</code> nằm trên cả đường thẳng <code>(d): y = 3x + m − 2</code>, nên ta có thể thay <code>y₁ = 3x₁ + m − 2</code>!',
          'Lập tức <code>y₁ + 3x₂ = (3x₁ + m − 2) + 3x₂ = 3(x₁ + x₂) + m − 2 = 13</code>! Thay <code>x₁ + x₂ = 3</code> từ Viète vào là tìm ra <code>m</code> trong 3 giây!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Vì giao điểm <code>A(x₁, y₁)</code> thuộc đường thẳng <code>(d)</code> nên <code>y₁ = 3x₁ + m − 2</code>. Thay vào <code>y₁ + 3x₂ = 13</code> để gom thành tổng đối xứng <code>3(x₁ + x₂) + m − 2 = 13</code> và kiểm tra điều kiện <code>Δ &gt; 0</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong bài toán Viète, một biểu thức gọi là <i>bất đối xứng</i> nếu khi đổi chỗ hai nghiệm <code>x₁</code> và <code>x₂</code> thì hình thức biểu thức bị thay đổi (ví dụ <code>x₁² + 3x₂</code>). Khi đề bài cho biểu thức chứa tung độ giao điểm <code>y₁</code>, ta luôn có <b>hai lựa chọn</b> để khử <code>y₁</code>: thay theo Parabol <code>y₁ = x₁²</code> (bậc hai), hoặc thay theo đường thẳng <code>y₁ = a·x₁ + b</code> (bậc nhất — phép hạ bậc vàng!).</li>
            <li><b>Câu hỏi mở đường:</b> Nhiều học sinh theo thói quen máy móc thấy <code>y₁</code> là thay <code>y₁ = x₁²</code>, thu được <code>x₁² + 3x₂ = 13</code> rồi phải rút <code>x₂ = 3 − x₁</code> giải phương trình bậc hai nhiều bước dễ nhầm dấu.</li>
            <li><b>Chìa khóa mở bài toán:</b> Nhìn hệ số <code>3</code> trước <code>3x₂</code> trùng khít với hệ số góc <code>3</code> của đường thẳng <code>y = 3x + m − 2</code>! Chỉ cần thay <code>y₁ = 3x₁ + m − 2</code>, biểu thức bất đối xứng hóa thân ngay thành biểu thức đối xứng bậc nhất <code>3(x₁ + x₂) + m − 2</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>6</b> (tức <code>m = 6</code>). Phương trình hoành độ giao điểm có hai nghiệm phân biệt khi <code>Δ = 4m + 1 &gt; 0</code>. Thay <code>y<sub>1</sub> = 3x<sub>1</sub> + m − 2</code> đưa giả thiết về <code>3(x<sub>1</sub> + x<sub>2</sub>) + m − 2 = 13</code>; dùng tổng Viète bằng <code>3</code> suy ra <code>m = 6</code>.`,
        answerCalcHtml: `Điều kiện <code>Δ = 4m + 1 &gt; 0 ⇔ m &gt; −${frac('1', '4')}</code>. Thay <code>y<sub>1</sub> = 3x<sub>1</sub> + m − 2</code> và <code>x<sub>1</sub> + x<sub>2</sub> = 3</code> được <code>3 · 3 + m − 2 = 13 ⇔ m = 6</code>.`,
        answerVerifyHtml: `Thử lại <code>m = 6 &gt; −${frac('1', '4')}</code>: PT <code>x<sup>2</sup> − 3x − 4 = 0</code> cho <code>A(−1, 1), B(4, 16)</code> (hoặc hoán vị): cả <code>1 + 3(4) = 13</code> lẫn <code>16 + 3(−1) = 13</code> đều đúng.`,
        solutionHtml: `
          <p><b>Bước 1 (Lập phương trình hoành độ giao điểm và giải điều kiện hai giao điểm phân biệt):</b> Xét phương trình hoành độ giao điểm của Parabol <code>(P): y = x<sup>2</sup></code> và đường thẳng <code>(d): y = 3x + m − 2</code>:</p>
          <div class="math-block">x<sup>2</sup> = 3x + m − 2 &nbsp;⇔&nbsp; x<sup>2</sup> − 3x + (2 − m) = 0 &nbsp;&nbsp;(*)</div>
          <ul>
            <li>Tính biệt thức <code>Δ</code> của phương trình bậc hai <code>(*)</code>: <code>Δ = (−3)<sup>2</sup> − 4 · 1 · (2 − m) = 9 − 8 + 4m = 4m + 1</code>.</li>
            <li>Đường thẳng <code>(d)</code> cắt Parabol <code>(P)</code> tại hai điểm phân biệt <code>A(x<sub>1</sub>, y<sub>1</sub>)</code> và <code>B(x<sub>2</sub>, y<sub>2</sub>)</code> khi và chỉ khi phương trình <code>(*)</code> có hai nghiệm phân biệt: <code>Δ &gt; 0 ⇔ 4m + 1 &gt; 0 ⇔ m &gt; −${frac('1', '4')}</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Điều kiện để tồn tại hai giao điểm phân biệt là <code>m &gt; −${frac('1', '4')}</code>; khi đó theo định lý Viète ta có <code>x<sub>1</sub> + x<sub>2</sub> = 3</code> và <code>x<sub>1</sub>x<sub>2</sub> = 2 − m</code>.</p>

          <p><b>Bước 2 (Khử tung độ <code>y<sub>1</sub></code> bằng phương trình đường thẳng <code>(d)</code> để đồng bộ tổng đối xứng):</b> Vì điểm <code>A(x<sub>1</sub>, y<sub>1</sub>)</code> là giao điểm của <code>(P)</code> và <code>(d)</code> nên <code>A</code> thuộc đường thẳng <code>(d): y = 3x + m − 2</code>, suy ra tung độ của <code>A</code> thỏa mãn đẳng thức bậc nhất <code>y<sub>1</sub> = 3x<sub>1</sub> + m − 2</code>. Thay trực tiếp biểu thức này vào điều kiện đề bài <code>y<sub>1</sub> + 3x<sub>2</sub> = 13</code>:</p>
          <div class="math-block">(3x<sub>1</sub> + m − 2) + 3x<sub>2</sub> = 13 &nbsp;⇔&nbsp; 3(x<sub>1</sub> + x<sub>2</sub>) + m − 2 = 13</div>
          <p>✅ <b>Chốt Bước 2:</b> Biểu thức bất đối xứng ban đầu đã được đưa tương đương về biểu thức đối xứng chỉ phụ thuộc vào tổng <code>x<sub>1</sub> + x<sub>2</sub></code>.</p>

          <p><b>Bước 3 (Thay hệ thức Viète tìm tham số <code>m</code> và đối chiếu điều kiện <code>Δ &gt; 0</code>):</b> Thay <code>x<sub>1</sub> + x<sub>2</sub> = 3</code> (từ Bước 1) vào phương trình vừa thu được ở Bước 2:</p>
          <ul>
            <li>Ta có <code>3 · 3 + m − 2 = 13 ⇔ 9 + m − 2 = 13 ⇔ m + 7 = 13 ⇔ m = 6</code>.</li>
            <li>Đối chiếu với điều kiện tồn tại hai giao điểm phân biệt <code>m &gt; −${frac('1', '4')}</code>: vì <code>6 &gt; −${frac('1', '4')}</code> nên giá trị <code>m = 6</code> hoàn toàn <b>thỏa mãn</b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tham số cần tìm có giá trị duy nhất là <code>m = 6</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>m = 6</code> vào phương trình đường thẳng <code>(d): y = 3x + 4</code>, phương trình hoành độ giao điểm trở thành <code>x<sup>2</sup> − 3x − 4 = 0 ⇔ (x + 1)(x − 4) = 0</code>, cho hai giao điểm phân biệt <code>(−1, 1)</code> và <code>(4, 16)</code>. Thử cả hai cách đánh số thứ tự điểm <code>A, B</code>: nếu <code>A(−1, 1), B(4, 16)</code> thì <code>y<sub>1</sub> + 3x<sub>2</sub> = 1 + 3 · 4 = 13</code> (đúng!); nếu <code>A(4, 16), B(−1, 1)</code> thì <code>y<sub>1</sub> + 3x<sub>2</sub> = 16 + 3 · (−1) = 13</code> (cũng đúng!). Vậy <b>m = 6</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thay <code>y<sub>1</sub> = x<sub>1</sub><sup>2</sup></code> theo phương trình Parabol và rút thế từ tổng Viète):</b> Với điều kiện hai nghiệm phân biệt <code>m &gt; −${frac('1', '4')}</code>, vì <code>A(x<sub>1</sub>, y<sub>1</sub>) ∈ (P): y = x<sup>2</sup></code> nên <code>y<sub>1</sub> = x<sub>1</sub><sup>2</sup></code>. Đồng thời từ hệ thức tổng Viète <code>x<sub>1</sub> + x<sub>2</sub> = 3</code>, ta rút được <code>x<sub>2</sub> = 3 − x<sub>1</sub></code> để đưa hệ thức đề bài về phương trình bậc hai một ẩn <code>x<sub>1</sub></code>:</p>
          <div class="math-block">x<sub>1</sub><sup>2</sup> + 3(3 − x<sub>1</sub>) = 13 &nbsp;⇔&nbsp; x<sub>1</sub><sup>2</sup> − 3x<sub>1</sub> − 4 = 0 &nbsp;⇔&nbsp; (x<sub>1</sub> + 1)(x<sub>1</sub> − 4) = 0</div>
          <p><b>Bước 2 (Tính hoành độ còn lại <code>x<sub>2</sub></code> và dùng tích Viète <code>x<sub>1</sub>x<sub>2</sub> = 2 − m</code> tìm <code>m</code>):</b></p>
          <ul>
            <li>Trường hợp 1: <code>x<sub>1</sub> = −1 ⇒ x<sub>2</sub> = 3 − (−1) = 4</code>. Thay vào tích Viète: <code>2 − m = (−1) · 4 = −4 ⇔ m = 6</code>.</li>
            <li>Trường hợp 2: <code>x<sub>1</sub> = 4 ⇒ x<sub>2</sub> = 3 − 4 = −1</code>. Thay vào tích Viète: <code>2 − m = 4 · (−1) = −4 ⇔ m = 6</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả hai nhánh hoán vị nghiệm đều cho cùng một giá trị <code>m = 6 &gt; −${frac('1', '4')}</code>, kiểm chứng chéo trùng khớp 100% đáp số <b>6</b> của Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy hệ thức Viète bất đối xứng khi hệ số KHÔNG khớp hệ số góc đường thẳng!</div>Ở bài này hệ số <code>3x₂</code> khớp đúng hệ số góc <code>3x</code> của đường thẳng nên cả hai cách đánh số <code>A, B</code> đều cho cùng một giá trị <code>m = 6</code>. Nhưng nếu đề cho <code>y₁ + 2x₂ = 13</code> (lệch hệ số góc <code>3</code>!), cách thế <code>x₂ = 3 − x₁</code> ở Cách 2 sẽ sinh ra <b>hai giá trị <code>m</code> khác nhau</b> tùy thuộc điểm nào đóng vai <code>A</code>, và cả hai giá trị thỏa <code>Δ &gt; 0</code> đều phải được nhận nếu đề không quy định <code>x₁ &lt; x₂</code>!`
      },
      exam4: {
        title: 'Đề 4 (AMC 10 & Tuyển sinh Chuyên): Điều Kiện Tiếp Xúc Tiếp Tuyến Của Parabol',
        exam: 'AMC 10 & Tuyển sinh Chuyên (Tiếp tuyến Parabol)',
        twistSummary: 'Đường thẳng (d) tiếp xúc với Parabol (P) tại duy nhất một tiếp điểm T(x₀, y₀) khi và chỉ khi phương trình hoành độ giao điểm có nghiệm kép Δ\' = 0 (tức tạo thành bình phương hoàn chỉnh (x − x₀)² = 0)!',
        statementHtml: `
          <p>Trong mặt phẳng tọa độ <code>Oxy</code>, biết đường thẳng <code>(d): y = 4x + k</code> (với <code>k</code> là hằng số thực) <b>tiếp xúc</b> với Parabol <code>(P): y = x<sup>2</sup></code> tại duy nhất một điểm chung <code>T(x<sub>0</sub>, y<sub>0</sub>)</code>.</p>
          <p><b>Câu hỏi:</b> Tính giá trị của biểu thức <b><code>x<sub>0</sub> + y<sub>0</sub> − k</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị x₀ + y₀ − k (ví dụ: 10)...',
        acceptedAnswers: ['10'],
        hints: [
          'Lập phương trình hoành độ giao điểm của <code>(P)</code> và <code>(d)</code>: <code>x² = 4x + k ⇔ x² − 4x − k = 0</code>.',
          'Đường thẳng không song song trục tung tiếp xúc với Parabol khi và chỉ khi phương trình bậc hai có <b>nghiệm kép</b>, tức biệt thức <code>Δ\' = (−2)² − 1 · (−k) = 4 + k = 0</code>!',
          'Tìm được <code>k = −4</code>, tính hoành độ tiếp điểm <code>x₀ = −b\'/a = 2</code>, tung độ <code>y₀ = x₀² = 4</code>, rồi cẩn thận dấu trừ khi tính <code>x₀ + y₀ − k = x₀ + y₀ − (−4)</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Điều kiện tiếp xúc của <code>(d)</code> và <code>(P)</code> là phương trình <code>x² − 4x − k = 0</code> có nghiệm kép <code>Δ\' = 4 + k = 0</code>. Giải tìm <code>k, x₀, y₀</code> và lưu ý dấu trừ của <code>−k</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Đối với Parabol <code>(P): y = a·x²</code> (<code>a ≠ 0</code>) và một đường thẳng không thẳng đứng <code>(d): y = m·x + k</code>, đường thẳng <code>(d)</code> được gọi là <i>tiếp tuyến</i> (tiếp xúc với Parabol) khi hai đồ thị chạm nhau tại duy nhất một điểm <code>T(x₀, y₀)</code> mà không cắt xuyên qua nhau. Về mặt đại số, hai giao điểm chập lại thành một nghĩa là phương trình hoành độ giao điểm <code>a·x² − m·x − k = 0</code> có <i>nghiệm kép</i> <code>x₁ = x₂ = x₀</code>, tương đương hoàn toàn với <code>Δ = 0</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Học sinh lớp 9 chưa học đạo hàm lớp 11 (<code>y' = 2x</code>), vậy làm sao xác định cả hệ số tự do <code>k</code> lẫn tọa độ tiếp điểm <code>T(x₀, y₀)</code> một cách sơ cấp?</li>
            <li><b>Chìa khóa mở bài toán:</b> Điều kiện nghiệm kép <code>Δ' = 0</code> không chỉ chốt cứng giá trị duy nhất của <code>k</code>, mà còn cho ngay công thức hoành độ tiếp điểm <code>x₀ = −b / (2a)</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>10</b>. Đường thẳng <code>y = 4x + k</code> tiếp xúc Parabol <code>y = x<sup>2</sup></code> khi phương trình hoành độ giao điểm có nghiệm kép <code>Δ' = 4 + k = 0 ⇔ k = −4</code>. Tọa độ tiếp điểm là <code>T(2, 4)</code>, nên giá trị biểu thức bằng <code>2 + 4 − (−4) = 10</code>.`,
        answerCalcHtml: `Từ <code>Δ' = (−2)<sup>2</sup> − (−k) = 4 + k = 0 ⇒ k = −4</code>; nghiệm kép <code>x<sub>0</sub> = 2 ⇒ y<sub>0</sub> = 2<sup>2</sup> = 4</code>, nên <code>x<sub>0</sub> + y<sub>0</sub> − k = 2 + 4 − (−4) = 10</code>.`,
        answerVerifyHtml: `Thử lại với <code>k = −4</code>: phương trình <code>x<sup>2</sup> = 4x − 4 ⇔ (x − 2)<sup>2</sup> = 0</code> có nghiệm duy nhất <code>x<sub>0</sub> = 2</code>, tung độ trên cả hai đồ thị đều bằng <code>4</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Lập phương trình hoành độ giao điểm giữa Parabol và đường thẳng):</b> Xét phương trình hoành độ giao điểm của Parabol <code>(P): y = x<sup>2</sup></code> và đường thẳng <code>(d): y = 4x + k</code>:</p>
          <div class="math-block">x<sup>2</sup> = 4x + k &nbsp;⇔&nbsp; x<sup>2</sup> − 4x − k = 0 &nbsp;&nbsp;(*)</div>
          <ul>
            <li>Phương trình <code>(*)</code> là phương trình bậc hai ẩn <code>x</code> có các hệ số <code>a = 1 ≠ 0</code>, <code>b = −4</code> (hệ số thu gọn <code>b' = −2</code>) và <code>c = −k</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tọa độ mọi điểm chung của <code>(d)</code> và <code>(P)</code> được quyết định bởi nghiệm thực của phương trình bậc hai <code>x<sup>2</sup> − 4x − k = 0</code>.</p>

          <p><b>Bước 2 (Giải điều kiện tiếp xúc <code>Δ' = 0</code> để xác định hằng số <code>k</code>):</b> Vì đường thẳng <code>(d)</code> có dạng <code>y = 4x + k</code> (không song song với trục đối xứng <code>Oy</code> của Parabol), <code>(d)</code> tiếp xúc với Parabol <code>(P)</code> tại duy nhất một điểm khi và chỉ khi phương trình bậc hai <code>(*)</code> có nghiệm kép:</p>
          <div class="math-block">Δ' = (b')<sup>2</sup> − a · c = (−2)<sup>2</sup> − 1 · (−k) = 4 + k = 0 &nbsp;⇔&nbsp; k = −4</div>
          <p>✅ <b>Chốt Bước 2:</b> Hằng số duy nhất để đường thẳng tiếp xúc với Parabol là <code>k = −4</code>.</p>

          <p><b>Bước 3 (Xác định tọa độ tiếp điểm <code>T(x<sub>0</sub>, y<sub>0</sub>)</code> và tính giá trị biểu thức):</b> Thay <code>k = −4</code> vào phương trình <code>(*)</code> (hoặc dùng công thức nghiệm kép <code>x<sub>0</sub> = −${frac("b'", 'a')}</code>):</p>
          <ul>
            <li>Phương trình <code>(*)</code> trở thành <code>x<sup>2</sup> − 4x + 4 = 0 ⇔ (x − 2)<sup>2</sup> = 0 ⇔ x = 2</code>, vậy hoành độ tiếp điểm là <code>x<sub>0</sub> = 2</code>.</li>
            <li>Thay <code>x<sub>0</sub> = 2</code> vào phương trình Parabol <code>(P): y = x<sup>2</sup></code>, ta tìm được tung độ tiếp điểm là <code>y<sub>0</sub> = 2<sup>2</sup> = 4</code>.</li>
            <li>Thay bộ ba giá trị <code>x<sub>0</sub> = 2</code>, <code>y<sub>0</sub> = 4</code> và <code>k = −4</code> vào biểu thức đề bài (cẩn thận dấu trừ trước số âm <code>k</code>): <code>x<sub>0</sub> + y<sub>0</sub> − k = 2 + 4 − (−4) = 6 + 4 = 10</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tiếp điểm là <code>T(2, 4)</code> và biểu thức <code>x<sub>0</sub> + y<sub>0</sub> − k</code> có giá trị bằng <code>10</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>k = −4</code>, đường thẳng <code>(d)</code> có phương trình <code>y = 4x − 4</code>. Với mọi điểm <code>M(x, x<sup>2</sup>)</code> trên Parabol <code>(P)</code>, hiệu tung độ giữa Parabol và đường thẳng là <code>x<sup>2</sup> − (4x − 4) = (x − 2)<sup>2</sup> ≥ 0</code>: điều này chứng tỏ toàn bộ Parabol nằm hoàn toàn về một phía (phía trên) đường thẳng <code>(d)</code> và chỉ chạm đúng <code>(d)</code> tại điểm duy nhất <code>T(2, 4)</code>! Giá trị <code>2 + 4 − (−4) =</code> <b>10</b> hoàn toàn chính xác.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Dùng bất đẳng thức AM–GM / Hằng đẳng thức đánh giá trực tiếp <code>x<sup>2</sup></code> và <code>4x</code>):</b> Không cần công thức biệt thức <code>Δ'</code>, ta xét hiệu số giữa tung độ trên Parabol <code>y = x<sup>2</sup></code> và phần biến thiên <code>4x</code> của đường thẳng bằng cách hoàn thành bình phương:</p>
          <div class="math-block">x<sup>2</sup> − 4x = (x<sup>2</sup> − 4x + 4) − 4 = (x − 2)<sup>2</sup> − 4 ≥ −4 &nbsp;(∀x ∈ ℝ)</div>
          <p><b>Bước 2 (Biện luận số nghiệm của phương trình <code>(x − 2)<sup>2</sup> = k + 4</code> theo vị trí hình học):</b> Chuyển phương trình hoành độ giao điểm <code>x<sup>2</sup> = 4x + k</code> về dạng <code>(x − 2)<sup>2</sup> = k + 4</code>:</p>
          <ul>
            <li>Nếu <code>k + 4 &lt; 0</code> (tức <code>k &lt; −4</code>): vế trái không âm còn vế phải âm nên vô nghiệm (không có điểm chung).</li>
            <li>Nếu <code>k + 4 &gt; 0</code> (tức <code>k &gt; −4</code>): có hai nghiệm phân biệt <code>x = 2 ± √(k + 4)</code> (cắt tại 2 điểm).</li>
            <li>Do đó <code>(d)</code> có duy nhất một điểm chung <code>T(x<sub>0</sub>, y<sub>0</sub>)</code> với <code>(P)</code> khi và chỉ khi <code>k + 4 = 0 ⇔ k = −4</code>, đồng thời <code>(x<sub>0</sub> − 2)<sup>2</sup> = 0 ⇔ x<sub>0</sub> = 2 ⇒ y<sub>0</sub> = 4</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>x<sub>0</sub> = 2, y<sub>0</sub> = 4, k = −4</code> vào biểu thức <code>x<sub>0</sub> + y<sub>0</sub> − k = 2 + 4 + 4 =</code> <b>10</b>, kiểm chứng chéo trùng khớp tuyệt đối với Cách 1!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy mất điểm oan uổng: Bẫy dấu trừ "− k" với k = −4 và bẫy đường thẳng song song trục tung!</div><b>Bẫy 1 (Tính nhẩm cuối bài):</b> Tìm đúng <code>x₀ = 2, y₀ = 4, k = −4</code> nhưng lúc cộng lại viết vội <code>2 + 4 − 4 = 2</code> thay vì <code>2 + 4 − (−4) = 10</code>!<br/><b>Bẫy 2 (Bản chất hình học):</b> Lưu ý mệnh đề "cắt Parabol tại duy nhất 1 điểm ⇔ tiếp xúc" <b>chỉ đúng</b> với các đường thẳng không song song trục tung <code>Oy</code> (như <code>y = ax + b</code>). Đường thẳng đứng <code>x = 2</code> cũng cắt <code>y = x²</code> tại duy nhất 1 điểm <code>(2, 4)</code> nhưng nó cắt xuyên qua Parabol chứ không hề tiếp xúc!`
      }
    },

    // ========================================================================
    // ID 421 — HỆ THỨC LƯỢNG GIÁC (SIN, COSIN, HERON) & CỰC TRỊ HÌNH HỌC ĐƯỜNG TRÒN
    // ========================================================================
    {
      id: 421,
      code: 'L9 • CĐ 21',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'geo',
      curriculumRank: 11.5,
      traditions: ['vn', 'us', 'asia'],
      stars: 4,
      exam: 'AMC 10 & Chuyên Toán (Heron & Bán kính nội tiếp r)',
      topic: 'Hệ thức lượng giác (Sin, Cosin, Heron) & Cực trị hình học đường tròn',
      shortTitle: 'Định Lý Sin–Cosin, Heron & Cực Trị Đường Tròn',
      title: 'Lớp 9 – Chuyên đề 421 (Hình học & Lượng giác Chuyên): Công Thức Heron, Trung Tuyến Apollonius, Trực Tâm Đường Tròn & Cực Trị Bunyakovsky',
      vizId: 'g9_trig_heron_circle_opt',
      vizTitle: 'Tam Giác Vàng 13–14–15, Tâm Nội Tiếp (I; r), Đường Tròn Ngoại Tiếp (O; R) & Điểm Cực Trị',
      vizGuideHtml: 'Quan sát đường cao <code>AH = 12 cm</code> chia tam giác <code>13–14–15</code> thành hai tam giác vuông Pythagoras <code>5–12–13</code> và <code>9–12–15</code>, ôm gọn đường tròn nội tiếp bán kính <code>r = 4 cm</code>.',
      statementHtml: `
        <p>Cho tam giác <code>ABC</code> có độ dài ba cạnh lần lượt là <code>AB = 13 cm</code>, <code>BC = 14 cm</code> và <code>CA = 15 cm</code>. Gọi <code>S</code> (đơn vị <code>cm<sup>2</sup></code>) là diện tích và <code>r</code> (đơn vị <code>cm</code>) là bán kính đường tròn nội tiếp tam giác <code>ABC</code>.</p>
        <p><b>Câu hỏi:</b> Tính giá trị của tổng <b><code>S + r</code></b>.</p>
      `,
      answerPlaceholder: 'Nhập giá trị tổng S + r (ví dụ: 88)...',
      acceptedAnswers: ['88'],
      hints: [
        'Tính nửa chu vi <code>p = (13 + 14 + 15) / 2 = 21 cm</code> rồi dùng công thức Heron <code>S = √[p(p − a)(p − b)(p − c)]</code> (mẹo: phân tích thừa số nguyên tố dưới dấu căn để khai căn nhẩm không cần nhân số lớn!).',
        'Hoặc nhận xét tam giác <code>13–14–15</code> chính là hai tam giác vuông Pythagoras <code>(5, 12, 13)</code> và <code>(9, 12, 15)</code> ghép chung cạnh góc vuông đường cao <code>AH = 12 cm</code> trên đáy <code>BC = 5 + 9 = 14 cm</code>!',
        'Nối tâm nội tiếp <code>I</code> với ba đỉnh chia <code>△ABC</code> thành 3 tam giác có cùng chiều cao <code>r</code> để suy ra <code>S = p · r ⇒ r = S / p</code>, rồi tính tổng <code>S + r</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Tính nửa chu vi <code>p = 21 cm</code>, áp dụng công thức Heron <code>S = √[p(p − a)(p − b)(p − c)]</code> để tìm <code>S</code>, rồi dùng hệ thức diện tích <code>S = p · r</code> để tìm bán kính nội tiếp <code>r</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Đường tròn nội tiếp</i> tam giác <code>ABC</code> là đường tròn nằm bên trong và tiếp xúc với cả ba cạnh của tam giác; tâm <code>I</code> của nó là giao điểm ba đường phân giác trong, và khoảng cách vuông góc từ <code>I</code> tới mỗi cạnh đều bằng bán kính <code>r</code>. <i>Nửa chu vi</i> ký hiệu là <code>p = (a + b + c)/2</code>. Khi nối <code>I</code> với <code>A, B, C</code>, diện tích tam giác lớn bằng tổng ba tam giác con <code>½ar + ½br + ½cr = p · r</code>, còn công thức <i>Heron</i> cho phép tính thẳng diện tích chỉ từ ba cạnh: <code>S = √[p(p − a)(p − b)(p − c)]</code>!</li>
          <li><b>Câu hỏi mở đường:</b> Tam giác có ba cạnh <code>13, 14, 15</code> không phải tam giác vuông cũng không phải tam giác cân; nếu không biết mối liên hệ diện tích thì làm sao tìm được bán kính đường tròn nội tiếp <code>r</code>?</li>
          <li><b>Chìa khóa mở bài toán:</b> Bộ ba cạnh liên tiếp <code>(13, 14, 15)</code> là "tam giác Heronian vàng" nổi tiếng nhất trong các kỳ thi AMC 10 và Chuyên Toán vì cả diện tích <code>S</code>, đường cao <code>AH</code> lẫn bán kính nội tiếp <code>r</code> đều là những số nguyên tuyệt đẹp!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Nhầm p là cả chu vi 42 thay vì NỬA chu vi 21, hoặc nhầm công thức r = S / p với R = abc / (4S)!</div>Rất nhiều thí sinh nhớ mang máng chữ <code>p</code> là "perimeter" (chu vi = <code>42</code>) nên thay <code>p = 42</code> vào công thức Heron hoặc tính <code>r = S / 42 = 2</code> (sai gấp đôi!). Hãy nhớ chữ <code>p</code> trong <code>S = p · r</code> là <b>nửa chu vi</b> <code>p = (a + b + c) / 2 = 21</code> vì công thức diện tích từng tam giác con có hệ số <code>1/2</code>!`,
      mindsetHtml: `
        <p>• <b>Bộ tứ Công thức Diện tích Đa năng:</b> Đặt bốn công thức diện tích bằng nhau <code>S = ½ a · h<sub>a</sub> = ½ b c sin A = √[p(p − a)(p − b)(p − c)] = p · r = ${frac('abc', '4R')}</code> tạo thành "trạm trung chuyển trung tâm": chỉ cần tính được <code>S</code> theo một con đường là mở khóa ngay được cả đường cao <code>h<sub>a</sub></code>, bán kính nội tiếp <code>r</code> lẫn bán kính ngoại tiếp <code>R</code>!</p>
        <p>• <b>Liên hệ Đồ họa 3D &amp; Cơ học Kết cấu (FEM):</b> Trong chia lưới tam giác hữu hạn (Delaunay Triangulation), tỉ số bán kính nội tiếp trên ngoại tiếp <code>${frac('2r', 'R')}</code> (tính qua công thức Heron) là thước đo chuẩn để đánh giá chất lượng lưới không bị suy biến dẹt.</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>88</b>. Tam giác <code>ABC</code> có nửa chu vi <code>p = 21 cm</code>; theo công thức Heron diện tích là <code>S = √(21 · 7 · 6 · 8) = 84 cm<sup>2</sup></code>, kéo theo bán kính nội tiếp <code>r = ${frac('S', 'p')} = 4 cm</code>, nên tổng <code>S + r = 84 + 4 = 88</code>.`,
      answerCalcHtml: `Nửa chu vi <code>p = 21</code>; diện tích <code>S = √(21 · 7 · 6 · 8) = 84 cm<sup>2</sup></code>; bán kính nội tiếp <code>r = ${frac('S', 'p')} = ${frac('84', '21')} = 4 cm</code>; tổng <code>S + r = 88</code>.`,
      answerVerifyHtml: `Kiểm chứng bằng đường cao <code>AH ⊥ BC</code>: tách đáy <code>14 = 5 + 9</code> ghép hai tam giác vuông <code>5–12–13</code> và <code>9–12–15</code> chung chiều cao <code>12 cm</code>, cho <code>S = ${frac('1', '2')} · 14 · 12 = 84</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Công thức Heron & S = p·r ★',
          title: 'Tính diện tích bằng công thức Heron kết hợp chứng minh hệ thức tâm nội tiếp S = p · r',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra bất đẳng thức tam giác và tính nửa chu vi cùng các hiệu số Heron):</b> Đặt độ dài ba cạnh đối diện đỉnh <code>A, B, C</code> lần lượt là <code>a = BC = 14 cm</code>, <code>b = CA = 15 cm</code>, <code>c = AB = 13 cm</code> (thỏa mãn <code>13 + 14 = 27 &gt; 15</code> nên tạo thành một tam giác nhọn vì <code>13<sup>2</sup> + 14<sup>2</sup> = 365 &gt; 225 = 15<sup>2</sup></code>). Tính nửa chu vi <code>p</code> và ba hiệu thành phần:</p>
            <ul>
              <li>Nửa chu vi: <code>p = ${frac('a + b + c', '2')} = ${frac('14 + 15 + 13', '2')} = ${frac('42', '2')} = 21</code> (cm).</li>
              <li>Ba hiệu số với từng cạnh: <code>p − a = 21 − 14 = 7</code> (cm); <code>p − b = 21 − 15 = 6</code> (cm); và <code>p − c = 21 − 13 = 8</code> (cm).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Bộ bốn thừa số Heron của tam giác là <code>p = 21</code>, <code>p − a = 7</code>, <code>p − b = 6</code> và <code>p − c = 8</code>.</p>

            <p><b>Bước 2 (Áp dụng công thức Heron bằng kỹ thuật gom lũy thừa nguyên tố dưới dấu căn):</b> Thay vì nhân bốn số thành một số lớn rồi vất vả dò căn bậc hai, ta tách ngay từng thừa số ra thừa số nguyên tố để rút bình phương ra ngoài dấu căn:</p>
            <div class="math-block">S = √[p(p − a)(p − b)(p − c)] = √(21 · 7 · 6 · 8)<br/>= √[(3 · 7) · 7 · (2 · 3) · 2<sup>3</sup>] = √(2<sup>4</sup> · 3<sup>2</sup> · 7<sup>2</sup>) = 2<sup>2</sup> · 3 · 7 = 84 &nbsp;(cm<sup>2</sup>)</div>
            <p>✅ <b>Chốt Bước 2:</b> Diện tích tam giác <code>ABC</code> bằng chính xác <code>S = 84 cm<sup>2</sup></code>.</p>

            <p><b>Bước 3 (Chứng minh hệ thức <code>S = p · r</code> và tính bán kính đường tròn nội tiếp <code>r</code>):</b> Gọi <code>I</code> là tâm đường tròn nội tiếp tam giác <code>ABC</code> và <code>D, E, F</code> lần lượt là các tiếp điểm trên <code>BC, CA, AB</code>. Vì bán kính đi qua tiếp điểm vuông góc với tiếp tuyến nên <code>ID ⊥ BC</code>, <code>IE ⊥ CA</code>, <code>IF ⊥ AB</code> và <code>ID = IE = IF = r</code>:</p>
            <ul>
              <li>Chia tam giác <code>ABC</code> thành ba tam giác chung đỉnh <code>I</code>: <code>S = S(IBC) + S(ICA) + S(IAB) = ${frac('1', '2')}a · r + ${frac('1', '2')}b · r + ${frac('1', '2')}c · r = ${frac('a + b + c', '2')} · r = p · r</code>.</li>
              <li>Thay <code>S = 84</code> và <code>p = 21</code> vào đẳng thức trên: <code>r = ${frac('S', 'p')} = ${frac('84', '21')} = 4</code> (cm).</li>
              <li>Cộng hai đại lượng theo yêu cầu đề bài: <code>S + r = 84 + 4 = 88</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Bán kính đường tròn nội tiếp là <code>r = 4 cm</code> và tổng <code>S + r = 88</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng độc lập không phụ thuộc công thức Heron, ta ghép hai tam giác vuông Pythagoras <code>(5, 12, 13)</code> và <code>(9, 12, 15)</code> dọc theo cạnh góc vuông chung <code>12 cm</code> sao cho hai cạnh đáy <code>5 cm</code> và <code>9 cm</code> nối thẳng hàng tạo thành cạnh <code>BC = 5 + 9 = 14 cm</code>: hình thu được chính là tam giác có ba cạnh <code>13, 14, 15</code> với chiều cao <code>12 cm</code>, cho diện tích <code>${frac('1', '2')} · 14 · 12 = 84 cm<sup>2</sup></code> và <code>r = ${frac('84', '21')} = 4 cm</code> (khớp tuyệt đối!). Vậy <code>S + r =</code> <b>88</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Hạ đường cao & Pythagoras',
          title: 'Hạ đường cao AH ⊥ BC để giải trực tiếp bằng Định lý Pythagoras không cần nhớ công thức Heron',
          bodyHtml: `
            <p><b>Bước 1 (Hạ đường cao xuống cạnh giữa <code>BC = 14 cm</code> và lập phương trình Pythagoras):</b> Vì <code>13<sup>2</sup> + 14<sup>2</sup> &gt; 15<sup>2</sup></code> và <code>15<sup>2</sup> + 14<sup>2</sup> &gt; 13<sup>2</sup></code>, cả hai góc <code>∠B</code> và <code>∠C</code> đều là góc nhọn nên chân đường cao <code>H</code> hạ từ <code>A</code> xuống <code>BC</code> nằm bên trong đoạn thẳng <code>BC</code>. Đặt <code>BH = x</code> (<code>0 &lt; x &lt; 14</code>) thì <code>CH = 14 − x</code>. Áp dụng định lý Pythagoras cho hai tam giác vuông <code>△ABH</code> và <code>△ACH</code> chung cạnh <code>AH</code>:</p>
            <div class="math-block">AH<sup>2</sup> = AB<sup>2</sup> − BH<sup>2</sup> = AC<sup>2</sup> − CH<sup>2</sup> &nbsp;⇔&nbsp; 13<sup>2</sup> − x<sup>2</sup> = 15<sup>2</sup> − (14 − x)<sup>2</sup></div>
            <p><b>Bước 2 (Giải tìm hình chiếu <code>x</code>, chiều cao <code>AH</code>, diện tích <code>S</code> và bán kính <code>r</code>):</b></p>
            <ul>
              <li>Khai triển khử <code>−x<sup>2</sup></code> hai vế: <code>169 − x<sup>2</sup> = 225 − (196 − 28x + x<sup>2</sup>) ⇔ 169 = 29 + 28x ⇔ 28x = 140 ⇔ x = 5</code> (cm).</li>
              <li>Suy ra đường cao <code>AH = √(13<sup>2</sup> − 5<sup>2</sup>) = √(169 − 25) = √144 = 12</code> (cm).</li>
              <li>Diện tích tam giác: <code>S = ${frac('1', '2')} · BC · AH = ${frac('1', '2')} · 14 · 12 = 84</code> (cm<sup>2</sup>), kéo theo <code>r = ${frac('S', 'p')} = ${frac('84', '21')} = 4</code> (cm).</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng <code>S + r = 84 + 4 =</code> <b>88</b>, vừa chứng minh được cấu trúc vàng ghép từ hai bộ ba Pythagoras <code>(5, 12, 13)</code> và <code>(9, 12, 15)</code>, vừa kiểm chứng chéo khớp 100% với công thức Heron!</p>
          `
        },
        {
          tab: 'Cách 3: Định lý Cosin & Lượng giác',
          title: 'Tính cos B theo Định lý Cosin rồi suy ra sin B và diện tích S = ½ · BA · BC · sin B',
          bodyHtml: `
            <p><b>Bước 1 (Áp dụng Định lý Cosin tại đỉnh <code>B</code> của tam giác <code>ABC</code>):</b> Trong tam giác <code>ABC</code> với <code>AB = 13</code>, <code>BC = 14</code> và cạnh đối diện góc <code>B</code> là <code>AC = 15</code>, theo Định lý Cosin ta có <code>AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup> − 2 · AB · BC · cos B</code>, rút ra:</p>
            <div class="math-block">cos B = ${frac('AB<sup>2</sup> + BC<sup>2</sup> − AC<sup>2</sup>', '2 · AB · BC')} = ${frac('169 + 196 − 225', '2 · 13 · 14')} = ${frac('140', '2 · 13 · 14')} = ${frac('5', '13')}</div>
            <p><b>Bước 2 (Tính <code>sin B</code> qua hệ thức lượng giác cơ bản và suy ra diện tích <code>S</code>):</b> Vì <code>0° &lt; ∠B &lt; 180°</code> nên <code>sin B &gt; 0</code>. Từ hằng đẳng thức <code>sin<sup>2</sup> B + cos<sup>2</sup> B = 1</code>:</p>
            <ul>
              <li><code>sin B = √(1 − cos<sup>2</sup> B) = √(1 − ${frac('25', '169')}) = √(${frac('144', '169')}) = ${frac('12', '13')}</code>.</li>
              <li>Áp dụng công thức diện tích lượng giác: <code>S = ${frac('1', '2')} · AB · BC · sin B = ${frac('1', '2')} · 13 · 14 · ${frac('12', '13')} = 7 · 12 = 84</code> (cm<sup>2</sup>).</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với nửa chu vi <code>p = 21</code> cm, bán kính nội tiếp là <code>r = ${frac('84', '21')} = 4</code> cm (ngoài ra còn tính được ngay bán kính ngoại tiếp <code>R = ${frac('AC', '2 sin B')} = ${frac('15', '24/13')} = ${frac('65', '8')}</code> cm!). Tổng <code>S + r = 84 + 4 =</code> <b>88</b> khớp tuyệt đối!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Chuyên Toán & AIME): Định Lý Cosin Kép & Công Thức Đường Trung Tuyến Apollonius',
        exam: 'Chuyên Toán & AIME (Công thức trung tuyến Apollonius)',
        twistSummary: 'Hai góc kề bù ∠AMB và ∠AMC tại chân đường trung tuyến có cosin đối dấu nhau: cos(∠AMC) = −cos(∠AMB) ⇒ Cộng hai Định lý Cosin trong △AMB và △AMC triệt tiêu sạch góc để ra thẳng AM²!',
        statementHtml: `
          <p>Cho tam giác <code>ABC</code> có độ dài ba cạnh là <code>AB = 7 cm</code>, <code>AC = 9 cm</code> và <code>BC = 8 cm</code>. Gọi <code>AM</code> là đường trung tuyến kẻ từ đỉnh <code>A</code> xuống trung điểm <code>M</code> của cạnh <code>BC</code>.</p>
          <p><b>Câu hỏi:</b> Tính <b>bình phương độ dài đường trung tuyến <code>AM</code></b> (tức giá trị <code>AM<sup>2</sup></code>, đơn vị <code>cm<sup>2</sup></code>).</p>
        `,
        answerPlaceholder: 'Nhập giá trị AM² (ví dụ: 49)...',
        acceptedAnswers: ['49'],
        hints: [
          'Vì <code>M</code> là trung điểm <code>BC = 8 cm</code> nên <code>BM = CM = 4 cm</code>, và hai góc kề bù tại <code>M</code> thỏa mãn <code>∠AMB + ∠AMC = 180° ⇒ cos(∠AMC) = −cos(∠AMB)</code>!',
          'Viết Định lý Cosin tính <code>AB²</code> trong <code>△AMB</code> và tính <code>AC²</code> trong <code>△AMC</code>, rồi <b>cộng vế theo vế</b> hai đẳng thức đó lại!',
          'Ta thu được định lý Apollonius <code>AB² + AC² = 2 · AM² + 2 · BM²</code> (tức <code>AM² = (2AB² + 2AC² − BC²) / 4</code>). Thay <code>AB = 7, AC = 9, BC = 8</code> vào để tìm <code>AM²</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Cộng hai Định lý Cosin trong <code>△AMB</code> và <code>△AMC</code> (sử dụng <code>cos ∠AMC = −cos ∠AMB</code>) để chứng minh hệ thức Apollonius <code>AB² + AC² = 2 · AM² + BC² / 2</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Định lý Cosin</i> trong một tam giác bất kỳ mở rộng định lý Pythagoras cho góc không vuông: bình phương một cạnh bằng tổng bình phương hai cạnh kia trừ hai lần tích hai cạnh đó với cosin góc xen giữa (<code>c² = a² + b² − 2ab cos C</code>). Đặc biệt, với hai góc kề bù có tổng bằng <code>180°</code>, giá trị cosin của chúng luôn đối nhau: <code>cos(180° − φ) = −cos φ</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Trong đề tự luận Tuyển sinh Chuyên Toán lớp 9, công thức đường trung tuyến <code>AM² = (2b² + 2c² − a²)/4</code> không có sẵn trong sách giáo khoa cơ bản để áp dụng trực tiếp không chứng minh.</li>
            <li><b>Chìa khóa mở bài toán:</b> Chỉ cần viết Định lý Cosin (hoặc hạ đường cao <code>AH ⊥ BC</code> dùng Pythagoras) cho hai tam giác con <code>△AMB</code> và <code>△AMC</code> có <code>BM = CM = 4</code> rồi cộng lại, hai hạng tử chứa cosin đối dấu tự triệt tiêu ngay lập tức!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>49</b> (đơn vị <code>cm<sup>2</sup></code>). Cộng hai Định lý Cosin trong <code>△AMB</code> và <code>△AMC</code> (với <code>BM = CM = 4 cm</code>) thu được hệ thức trung tuyến Apollonius <code>AB<sup>2</sup> + AC<sup>2</sup> = 2AM<sup>2</sup> + 2BM<sup>2</sup></code>, suy ra <code>AM<sup>2</sup> = 65 − 16 = 49</code>.`,
        answerCalcHtml: `Từ <code>AB<sup>2</sup> + AC<sup>2</sup> = 2AM<sup>2</sup> + 2BM<sup>2</sup></code> với <code>BM = 4</code>: <code>49 + 81 = 2AM<sup>2</sup> + 32 ⇔ 2AM<sup>2</sup> = 98 ⇔ AM<sup>2</sup> = 49</code>.`,
        answerVerifyHtml: `Kiểm chứng hình học: hạ <code>AH ⊥ BC</code> tìm được <code>BH = 2 cm = ${frac('BM', '2')}</code>, nên <code>AH</code> vừa là đường cao vừa là trung tuyến của <code>△ABM</code>, tức <code>AM = AB = 7 ⇒ AM<sup>2</sup> = 49</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập hai Định lý Cosin đối xứng quanh trung điểm <code>M</code>):</b> Vì <code>M</code> là trung điểm của cạnh <code>BC = 8 cm</code> nên <code>BM = CM = ${frac('BC', '2')} = 4 cm</code>. Đặt góc <code>∠AMB = φ</code> (<code>0° &lt; φ &lt; 180°</code>), khi đó góc kề bù với nó là <code>∠AMC = 180° − φ</code> nên <code>cos(∠AMC) = cos(180° − φ) = −cos φ</code>. Áp dụng Định lý Cosin lần lượt trong hai tam giác <code>△AMB</code> và <code>△AMC</code>:</p>
          <ul>
            <li>Trong <code>△AMB</code>: <code>AB<sup>2</sup> = AM<sup>2</sup> + BM<sup>2</sup> − 2 · AM · BM · cos φ</code>.</li>
            <li>Trong <code>△AMC</code>: <code>AC<sup>2</sup> = AM<sup>2</sup> + CM<sup>2</sup> − 2 · AM · CM · cos(180° − φ) = AM<sup>2</sup> + BM<sup>2</sup> + 2 · AM · BM · cos φ</code> (do <code>CM = BM</code> và <code>−cos(180° − φ) = +cos φ</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hai bình phương cạnh bên <code>AB<sup>2</sup></code> và <code>AC<sup>2</sup></code> chứa hai lượng tích cosin đối dấu nhau hoàn toàn.</p>

          <p><b>Bước 2 (Cộng vế theo vế chứng minh Định lý đường trung tuyến Apollonius):</b> Cộng vế theo vế hai đẳng thức ở Bước 1, hai hạng tử <code>−2 · AM · BM · cos φ</code> và <code>+2 · AM · BM · cos φ</code> triệt tiêu sạch sẽ:</p>
          <div class="math-block">AB<sup>2</sup> + AC<sup>2</sup> = 2 · AM<sup>2</sup> + 2 · BM<sup>2</sup> &nbsp;⇔&nbsp; AM<sup>2</sup> = ${frac('AB<sup>2</sup> + AC<sup>2</sup>', '2')} − BM<sup>2</sup> = ${frac('2 · AB<sup>2</sup> + 2 · AC<sup>2</sup> − BC<sup>2</sup>', '4')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức trung tuyến Apollonius đã được chứng minh chặt chẽ từ gốc.</p>

          <p><b>Bước 3 (Thay số liệu ba cạnh để tính chính xác <code>AM<sup>2</sup></code>):</b> Thay <code>AB = 7 cm</code>, <code>AC = 9 cm</code> và <code>BM = 4 cm</code> (ứng với <code>BC = 8 cm</code>) vào công thức vừa thiết lập:</p>
          <ul>
            <li>Tổng bình phương hai cạnh bên: <code>AB<sup>2</sup> + AC<sup>2</sup> = 7<sup>2</sup> + 9<sup>2</sup> = 49 + 81 = 130</code> (cm<sup>2</sup>).</li>
            <li>Suy ra <code>AM<sup>2</sup> = ${frac('130', '2')} − 4<sup>2</sup> = 65 − 16 = 49</code> (cm<sup>2</sup>) (hay tính theo mẫu số 4: <code>${frac('2 · 49 + 2 · 81 − 64', '4')} = ${frac('196', '4')} = 49</code> cm<sup>2</sup>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Bình phương độ dài đường trung tuyến <code>AM</code> bằng <code>49 cm<sup>2</sup></code> (tức <code>AM = 7 cm</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng không phụ thuộc công thức trung tuyến, ta tính trực tiếp <code>cos B</code> từ tam giác lớn <code>ABC</code>: <code>cos B = ${frac('AB<sup>2</sup> + BC<sup>2</sup> − AC<sup>2</sup>', '2 · AB · BC')} = ${frac('49 + 64 − 81', '2 · 7 · 8')} = ${frac('32', '112')} = ${frac('2', '7')}</code>. Áp dụng ngược Định lý Cosin vào tam giác nhỏ <code>△ABM</code> có <code>AB = 7, BM = 4</code> và góc xen giữa <code>∠B</code>: <code>AM<sup>2</sup> = AB<sup>2</sup> + BM<sup>2</sup> − 2 · AB · BM · cos B = 49 + 16 − 2 · 7 · 4 · ${frac('2', '7')} = 65 − 16 = 49</code> (khớp 100%!). Vậy <code>AM<sup>2</sup> =</code> <b>49</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Hạ đường cao <code>AH ⊥ BC</code> giải hoàn toàn bằng Định lý Pythagoras thuần túy Lớp 8–9):</b> Vì <code>AB<sup>2</sup> + BC<sup>2</sup> = 49 + 64 = 113 &gt; 81 = AC<sup>2</sup></code> nên góc <code>∠B</code> nhọn, chân đường cao <code>H</code> hạ từ <code>A</code> xuống <code>BC</code> nằm trên tia <code>BC</code>. Đặt <code>BH = x &gt; 0</code> thì <code>CH<sup>2</sup> = (8 − x)<sup>2</sup></code>. Áp dụng định lý Pythagoras trong hai tam giác vuông <code>△ABH</code> và <code>△ACH</code>:</p>
          <div class="math-block">AH<sup>2</sup> = AB<sup>2</sup> − BH<sup>2</sup> = AC<sup>2</sup> − CH<sup>2</sup> &nbsp;⇔&nbsp; 7<sup>2</sup> − x<sup>2</sup> = 9<sup>2</sup> − (8 − x)<sup>2</sup></div>
          <p><b>Bước 2 (Tìm vị trí đặc biệt của chân đường cao <code>H</code> so với trung điểm <code>M</code>):</b></p>
          <ul>
            <li>Khai triển rút gọn: <code>49 − x<sup>2</sup> = 81 − (64 − 16x + x<sup>2</sup>) = 17 + 16x ⇔ 16x = 32 ⇔ x = 2</code> (cm).</li>
            <li>Phát hiện hình học cực đẹp: vì <code>BH = 2 cm</code> mà <code>BM = ${frac('BC', '2')} = 4 cm</code>, điểm <code>H</code> chính là <b>trung điểm của đoạn <code>BM</code></b> (<code>BH = HM = 2 cm</code>)!</li>
            <li>Trong tam giác <code>△ABM</code>, đường cao <code>AH</code> đồng thời đi qua trung điểm <code>H</code> của đáy <code>BM</code> nên <code>△ABM</code> là <b>tam giác cân tại <code>A</code></b>!</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>△ABM</code> cân tại <code>A</code> nên <code>AM = AB = 7 cm ⇒ AM<sup>2</sup> = 7<sup>2</sup> =</code> <b>49</b> cm<sup>2</sup> (hoặc tính <code>AH<sup>2</sup> = 49 − 4 = 45</code> rồi <code>AM<sup>2</sup> = AH<sup>2</sup> + HM<sup>2</sup> = 45 + 2<sup>2</sup> = 49</code>), kiểm chứng chéo tuyệt đối chính xác!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc nhầm câu hỏi AM² thành AM và bẫy quên nhân hệ số 2 trong công thức Apollonius!</div><b>Bẫy 1:</b> Đề hỏi giá trị <b>bình phương</b> <code>AM²</code> (<code>= 49</code>), nhiều bạn theo quán tính khai căn viết đáp số <code>7</code> là mất trọn điểm câu điền đáp án!<br/><b>Bẫy 2:</b> Viết sai công thức đường trung tuyến thành <code>AM² = (AB² + AC² − BC²) / 4</code> (thiếu hệ số <code>2</code> trước <code>AB² + AC²</code>!). Cách chống nhầm trong 2 giây: thử với tam giác vuông cân cạnh góc vuông <code>1</code>, cạnh huyền <code>√2</code> thì trung tuyến ứng với cạnh huyền phải bằng nửa cạnh huyền (<code>AM² = 1/2</code>), kiểm tra <code>(2 + 2 − 2)/4 = 1/2</code> đúng ngay!`
      },
      exam3: {
        title: 'Đề 3 (Tuyển sinh 10 Chuyên Toán): Bổ Đề Đường Kính – Trực Tâm & Bất Biến BC² + AH² = 4R²',
        exam: 'Tuyển sinh 10 Chuyên Toán (Định lý Sin & Trực tâm)',
        twistSummary: 'Kẻ đường kính AD của đường tròn (O; R) biến tứ giác BHCD thành hình bình hành ⇒ OM là đường trung bình của △AHD nên AH = 2·OM, kéo theo đẳng thức bất biến huyền thoại BC² + AH² = 4(BM² + OM²) = 4R²!',
        statementHtml: `
          <p>Cho tam giác nhọn <code>ABC</code> nội tiếp đường tròn <code>(O; R)</code> có bán kính <code>R = 10 cm</code> và góc ở đỉnh <code>∠BAC = 60°</code>. Gọi <code>H</code> là trực tâm (giao điểm ba đường cao) của tam giác <code>ABC</code>.</p>
          <p><b>Câu hỏi:</b> Tính giá trị của tổng bình phương <b><code>BC<sup>2</sup> + AH<sup>2</sup></code></b> (đơn vị <code>cm<sup>2</sup></code>).</p>
        `,
        answerPlaceholder: 'Nhập giá trị BC² + AH² (ví dụ: 400)...',
        acceptedAnswers: ['400'],
        hints: [
          'Kẻ đường kính <code>AD</code> của đường tròn <code>(O; R)</code> (<code>AD = 2R = 20 cm</code>) và gọi <code>M</code> là trung điểm dây cung <code>BC</code> (suy ra <code>OM ⊥ BC</code>).',
          'Chứng minh <code>BD ∥ CH</code> (cùng vuông góc <code>AB</code>) và <code>CD ∥ BH</code> (cùng vuông góc <code>AC</code>), suy ra <code>BHCD</code> là hình bình hành nên <code>M</code> cũng là trung điểm <code>HD</code>, kéo theo <code>OM</code> là đường trung bình của <code>△AHD</code> (<code>AH = 2 · OM</code>)!',
          'Dùng góc ở tâm <code>∠BOC = 2∠BAC = 120°</code> trong <code>△OBM</code> vuông tại <code>M</code> để tính <code>OM = R/2 = 5</code>, <code>BM = 5√3</code> (hoặc dùng ngay Pythagoras <code>BC² + AH² = (2BM)² + (2OM)² = 4 · OB² = 4R²</code>)!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Kẻ đường kính <code>AD</code> của <code>(O; R)</code> để chứng minh tứ giác <code>BHCD</code> là hình bình hành và <code>AH = 2 · OM</code> (với <code>M</code> là trung điểm <code>BC</code>), từ đó rút ra đẳng thức vàng <code>BC² + AH² = 4R²</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Trực tâm <code>H</code></i> của tam giác <code>ABC</code> là giao điểm của ba đường cao (nên <code>AH ⊥ BC</code>, <code>BH ⊥ AC</code>, <code>CH ⊥ AB</code>). Trong đường tròn ngoại tiếp <code>(O; R)</code>, mọi <i>góc nội tiếp chắn nửa đường tròn</i> (chắn một đường kính) đều bằng <code>90°</code>, và đường thẳng nối tâm <code>O</code> với trung điểm <code>M</code> của một dây cung <code>BC</code> (không đi qua tâm) luôn vuông góc với dây cung đó (<code>OM ⊥ BC</code>).</li>
            <li><b>Câu hỏi mở đường:</b> Đề bài chỉ cho bán kính <code>R = 10 cm</code> và góc <code>∠BAC = 60°</code> mà không hề cố định vị trí điểm <code>A</code> trên cung lớn <code>BC</code> (tam giác <code>ABC</code> chưa cố định cạnh <code>AB, AC</code>!). Điều này gợi ý rằng cả <code>BC</code> lẫn <code>AH</code> đều là những đại lượng bất biến!</li>
            <li><b>Chìa khóa mở bài toán:</b> Thủ pháp phụ trợ kinh điển nhất của Hình học lớp 9 là <b>kẻ đường kính <code>AD</code></b> để tạo hai góc vuông <code>∠ABD = ∠ACD = 90°</code>, biến tứ giác <code>BHCD</code> thành hình bình hành và chứng minh <code>AH = 2 · OM</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>400</b> (đơn vị <code>cm<sup>2</sup></code>). Kẻ đường kính <code>AD</code> của <code>(O; R)</code> và gọi <code>M</code> là trung điểm <code>BC</code>, tứ giác <code>BHCD</code> là hình bình hành nên <code>AH = 2 · OM</code>. Với <code>R = 10 cm, ∠BAC = 60°</code>, ta có <code>BC = 10√3 cm</code> và <code>AH = 10 cm</code>, nên <code>BC<sup>2</sup> + AH<sup>2</sup> = 400</code>.`,
        answerCalcHtml: `Từ <code>AH = 2 · OM</code> và <code>BC = 2 · BM</code> với <code>OM ⊥ BC</code> suy ra <code>BC<sup>2</sup> + AH<sup>2</sup> = 4(BM<sup>2</sup> + OM<sup>2</sup>) = 4R<sup>2</sup> = 4 · 10<sup>2</sup> = 400</code>.`,
        answerVerifyHtml: `Kiểm chứng trên trường hợp đặc biệt <code>△ABC</code> đều nội tiếp <code>(O; 10)</code> (có <code>∠BAC = 60°</code>): cạnh <code>BC = R√3 = 10√3</code> và <code>AH = AO = R = 10</code>, tổng <code>300 + 100 = 400</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Kẻ đường kính phụ <code>AD</code> và chứng minh tứ giác <code>BHCD</code> là hình bình hành):</b> Kẻ đường kính <code>AD</code> của đường tròn <code>(O; R)</code> (suy ra <code>O</code> là trung điểm của <code>AD</code> và <code>AD = 2R = 20 cm</code>). Xét các cặp đường thẳng vuông góc với hai cạnh bên <code>AB</code> và <code>AC</code>:</p>
          <ul>
            <li>Ta có <code>∠ABD = 90°</code> (góc nội tiếp chắn nửa đường tròn đường kính <code>AD</code>) nên <code>BD ⊥ AB</code>. Mặt khác, vì <code>H</code> là trực tâm <code>△ABC</code> nên <code>CH ⊥ AB</code>. Hai đường thẳng phân biệt cùng vuông góc với <code>AB</code> thì song song với nhau: <code>BD ∥ CH</code>.</li>
            <li>Tương tự, <code>∠ACD = 90°</code> (góc nội tiếp chắn nửa đường tròn) nên <code>CD ⊥ AC</code>; kết hợp <code>BH ⊥ AC</code> (do <code>H</code> là trực tâm) suy ra <code>CD ∥ BH</code>.</li>
            <li>Tứ giác <code>BHCD</code> có hai cặp cạnh đối song song (<code>BD ∥ CH</code> và <code>CD ∥ BH</code>) nên <code>BHCD</code> là một <b>hình bình hành</b>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với đường kính <code>AD</code>, tứ giác <code>BHCD</code> luôn là hình bình hành.</p>

          <p><b>Bước 2 (Chứng minh bổ đề vàng <code>AH = 2 · OM</code> qua đường trung bình):</b> Gọi <code>M</code> là trung điểm của cạnh <code>BC</code>. Vì tam giác nhọn <code>ABC</code> có <code>∠BAC = 60° ≠ 90°</code> nên dây <code>BC</code> không phải đường kính, theo quan hệ đường kính và dây cung ta có <code>OM ⊥ BC</code>:</p>
          <ul>
            <li>Trong hình bình hành <code>BHCD</code>, hai đường chéo <code>BC</code> và <code>HD</code> cắt nhau tại trung điểm của mỗi đường. Vì <code>M</code> là trung điểm của <code>BC</code> nên <code>M</code> đồng thời là <b>trung điểm của <code>HD</code></b>!</li>
            <li>Xét tam giác <code>△AHD</code>: có <code>O</code> là trung điểm của <code>AD</code> và <code>M</code> là trung điểm của <code>HD</code>, nên đoạn thẳng <code>OM</code> là <b>đường trung bình</b> của <code>△AHD</code>, suy ra <code>AH = 2 · OM</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Khoảng cách từ đỉnh đến trực tâm luôn gấp đôi khoảng cách từ tâm ngoại tiếp đến cạnh đối diện: <code>AH = 2 · OM</code>.</p>

          <p><b>Bước 3 (Tính tường minh <code>BC</code>, <code>AH</code> theo góc <code>60°</code> và rút ra tổng <code>BC<sup>2</sup> + AH<sup>2</sup></code>):</b> Trong đường tròn <code>(O; R)</code>, góc ở tâm <code>∠BOC</code> cùng chắn cung nhỏ <code>BC</code> với góc nội tiếp <code>∠BAC = 60°</code> nên <code>∠BOC = 2 · ∠BAC = 120°</code>:</p>
          <div class="math-block">OM = OB · cos 60° = 10 · ${frac('1', '2')} = 5 &nbsp;(cm) &nbsp;;&nbsp; BM = OB · sin 60° = 10 · ${frac('√3', '2')} = 5√3 &nbsp;(cm)<br/>⇒ AH = 2 · OM = 10 &nbsp;(cm) &nbsp;và&nbsp; BC = 2 · BM = 10√3 &nbsp;(cm)</div>
          <ul>
            <li>Cộng bình phương hai độ dài vừa tìm được: <code>BC<sup>2</sup> + AH<sup>2</sup> = (10√3)<sup>2</sup> + 10<sup>2</sup> = 300 + 100 = 400</code> (cm<sup>2</sup>).</li>
            <li>(Nhận xét mở rộng: ngay từ tam giác vuông <code>△OBM</code> ta cũng có <code>BC<sup>2</sup> + AH<sup>2</sup> = (2BM)<sup>2</sup> + (2OM)<sup>2</sup> = 4(BM<sup>2</sup> + OM<sup>2</sup>) = 4 · OB<sup>2</sup> = 4R<sup>2</sup> = 4 · 10<sup>2</sup> = 400</code> cm<sup>2</sup>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tổng bình phương cần tìm có giá trị không đổi là <code>BC<sup>2</sup> + AH<sup>2</sup> = 400 cm<sup>2</sup></code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng nhanh kết quả bất biến khi <code>A</code> chạy trên cung lớn <code>BC</code> có số đo góc nội tiếp <code>60°</code>, ta thử đặt <code>A</code> tại điểm chính giữa cung lớn <code>BC</code> (khi đó <code>△ABC</code> trở thành tam giác đều nội tiếp đường tròn bán kính <code>R = 10 cm</code>): cạnh tam giác đều là <code>BC = R√3 = 10√3 cm</code>, trực tâm <code>H</code> trùng với tâm ngoại tiếp <code>O</code> nên <code>AH = AO = R = 10 cm</code>, cho tổng <code>BC<sup>2</sup> + AH<sup>2</sup> = (10√3)<sup>2</sup> + 10<sup>2</sup> = 300 + 100 = 400 cm<sup>2</sup></code> (khớp tuyệt đối!). Vậy đáp số là <b>400</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Dùng Định lý Sin trong đường tròn ngoại tiếp <code>(O; R)</code> và đường tròn đường kính <code>AH</code>):</b> Hạ hai đường cao <code>BE ⊥ AC</code> và <code>CF ⊥ AB</code> cắt nhau tại trực tâm <code>H</code>. Theo Định lý Sin trong <code>△ABC</code> nội tiếp <code>(O; R)</code>, ta có <code>BC = 2R · sin A</code>. Mặt khác, tứ giác <code>AEHF</code> có <code>∠AEH + ∠AFH = 90° + 90° = 180°</code> nên nội tiếp đường tròn đường kính <code>AH</code>; áp dụng Định lý Sin cho dây cung <code>EF</code> trong đường tròn đường kính <code>AH</code> ta được <code>EF = AH · sin A</code>.</p>
          <p><b>Bước 2 (Chứng minh tam giác chân đường cao <code>△AEF ∽ △ABC</code> theo tỉ số <code>cos A</code>):</b> Hai tam giác vuông <code>△AEB</code> và <code>△AFC</code> chung góc nhọn <code>∠A</code> nên đồng dạng, cho <code>${frac('AE', 'AF')} = ${frac('AB', 'AC')} ⇔ ${frac('AE', 'AB')} = ${frac('AF', 'AC')} = cos A</code>. Suy ra <code>△AEF ∽ △ABC</code> (c.g.c) với tỉ số đồng dạng <code>k = cos A</code>, kéo theo <code>EF = BC · cos A</code>. So sánh hai biểu thức của <code>EF</code> (chia hai vế cho <code>sin A = sin 60° = ${frac('√3', '2')} ≠ 0</code>):</p>
          <div class="math-block">AH · sin A = (2R · sin A) · cos A &nbsp;⇒&nbsp; AH = 2R · cos A</div>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>R = 10 cm</code> và <code>A = 60°</code>: <code>BC = 20 · sin 60° = 10√3 cm</code>, <code>AH = 20 · cos 60° = 10 cm</code>, và tổng <code>BC<sup>2</sup> + AH<sup>2</sup> = 4R<sup>2</sup>(sin<sup>2</sup> A + cos<sup>2</sup> A) = 4R<sup>2</sup> = 4 · 100 =</code> <b>400</b> cm<sup>2</sup>, kiểm chứng chéo khớp 100%!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy ngộ nhận trực tâm H luôn cách đỉnh A một đoạn bằng bán kính R với mọi góc A!</div>Ở bài này <code>AH = 10 cm = R</code> chỉ là sự trùng hợp đặc biệt vì <code>∠BAC = 60°</code> làm <code>2 cos 60° = 2 · (1/2) = 1</code>! Công thức tổng quát phải là <code>AH = 2R · |cos A|</code> (ví dụ nếu <code>∠BAC = 45°</code> thì <code>AH = R√2</code>, còn <code>BC = R√2</code>, nhưng tổng bình phương <code>BC² + AH² = 2R² + 2R² = 4R²</code> vẫn luôn bất biến bằng <code>4R²</code>!).`
      },
      exam4: {
        title: 'Đề 4 (Đề Vào 10 Chuyên Toán): Cực Trị Hình Học Đường Tròn Bằng Bất Đẳng Thức Bunyakovsky',
        exam: 'Đề Vào 10 Chuyên Toán (Cực trị Bunyakovsky trên đường tròn)',
        twistSummary: 'Điểm M chạy trên nửa đường tròn đường kính AB = 10 cm luôn giữ tổng bình phương bất biến MA² + MB² = AB² = 100 ⇒ Đánh giá tuyến tính có trọng số P = 3·MA + 4·MB khớp hoàn hảo với BĐT Bunyakovsky (3² + 4²)(MA² + MB²)!',
        statementHtml: `
          <p>Cho nửa đường tròn đường kính <code>AB = 10 cm</code> cố định. Gọi <code>M</code> là một điểm di động tùy ý trên nửa đường tròn đó.</p>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất</b> của biểu thức độ dài có trọng số <b><code>P = 3 · MA + 4 · MB</code></b> (đơn vị <code>cm</code>).</p>
        `,
        answerPlaceholder: 'Nhập giá trị lớn nhất của P (ví dụ: 50)...',
        acceptedAnswers: ['50', '50 cm'],
        hints: [
          'Vì <code>M</code> thuộc nửa đường tròn đường kính <code>AB = 10 cm</code> nên góc nội tiếp chắn nửa đường tròn <code>∠AMB = 90°</code>, theo định lý Pythagoras tổng bình phương <code>MA² + MB² = AB² = 100</code> luôn không đổi!',
          'Nếu chỉ dùng <code>MA + MB ≤ AB√2</code> thì điểm rơi là <code>MA = MB</code>, lệch với hệ số trọng số <code>3</code> và <code>4</code> của biểu thức <code>P = 3 · MA + 4 · MB</code>!',
          'Hãy áp dụng BĐT Bunyakovsky (Cauchy–Schwarz) <code>(3 · MA + 4 · MB)² ≤ (3² + 4²)(MA² + MB²)</code> và chỉ ra rõ vị trí của điểm <code>M</code> trên nửa đường tròn thỏa mãn dấu bằng <code>MA / 3 = MB / 4</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Dùng tính chất bất biến Pythagoras trên nửa đường tròn <code>MA² + MB² = AB² = 100</code> kết hợp bất đẳng thức Bunyakovsky <code>(3 · MA + 4 · MB)² ≤ (3² + 4²)(MA² + MB²)</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong một bài toán <i>cực trị hình học</i> (khi một điểm <code>M</code> di động làm các đoạn thẳng thay đổi độ dài), bước quan trọng nhất là tìm ra <i>đại lượng bất biến</i> (không đổi). Với điểm <code>M</code> nằm trên nửa đường tròn đường kính <code>AB</code>, góc <code>∠AMB = 90°</code> nên tổng bình phương <code>MA² + MB² = AB²</code> luôn đứng yên cố định! Khi đó <i>Bất đẳng thức Bunyakovsky</i> <code>(a·x + b·y)² ≤ (a² + b²)(x² + y²)</code> (dấu bằng khi <code>x/a = y/b</code>) chính là chiếc cầu nối trực tiếp từ tổng bình phương cố định sang tổ hợp bậc nhất <code>a·MA + b·MB</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Nhiều bạn quen bài dễ <code>MA + MB</code> đạt cực đại khi <code>M</code> là điểm chính giữa cung <code>AB</code>, nên vội đoán <code>3·MA + 4·MB</code> cũng lớn nhất tại điểm chính giữa cung (cho <code>7 · 5√2 = 35√2 ≈ 49.497 &lt; 50</code> — nhỏ hơn cực đại thật!).</li>
            <li><b>Chìa khóa mở bài toán:</b> Trọng số của <code>MB</code> (<code>4</code>) lớn hơn của <code>MA</code> (<code>3</code>), nên điểm rơi cực đại phải dịch gần về phía <code>A</code> để kéo dài <code>MB</code> theo đúng tỉ lệ vàng Pythagoras <code>MA : MB = 3 : 4</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>50</b> (đơn vị <code>cm</code>). Với mọi điểm <code>M</code> trên nửa đường tròn đường kính <code>AB = 10 cm</code>, ta luôn có <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code>. Theo bất đẳng thức Bunyakovsky, <code>P<sup>2</sup> ≤ 25(MA<sup>2</sup> + MB<sup>2</sup>) = 2500</code>, suy ra <code>P ≤ 50 cm</code> (đạt tại <code>MA = 6, MB = 8</code>).`,
        answerCalcHtml: `Từ <code>MA<sup>2</sup> + MB<sup>2</sup> = 10<sup>2</sup> = 100</code> và Bunyakovsky: <code>P ≤ √[(3<sup>2</sup> + 4<sup>2</sup>) · 100] = √(25 · 100) = 50 cm</code>.`,
        answerVerifyHtml: `Điểm rơi <code>MA = 6 cm, MB = 8 cm</code> thỏa mãn <code>6<sup>2</sup> + 8<sup>2</sup> = 100 = AB<sup>2</sup></code> và cho <code>P = 3(6) + 4(8) = 50 cm</code> (lớn hơn tại điểm chính giữa cung <code>35√2 ≈ 49.5 cm</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập hệ thức bất biến <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code> cho mọi vị trí của <code>M</code>):</b> Xét điểm <code>M</code> thuộc nửa đường tròn đường kính <code>AB = 10 cm</code>:</p>
          <ul>
            <li>Nếu <code>M</code> khác hai đầu mút <code>A</code> và <code>B</code>: góc nội tiếp chắn nửa đường tròn là <code>∠AMB = 90°</code>, nên tam giác <code>AMB</code> vuông tại <code>M</code>. Theo định lý Pythagoras, ta có <code>MA<sup>2</sup> + MB<sup>2</sup> = AB<sup>2</sup> = 10<sup>2</sup> = 100</code> (cm<sup>2</sup>).</li>
            <li>Nếu <code>M ≡ A</code> (<code>MA = 0, MB = 10</code>) hoặc <code>M ≡ B</code> (<code>MA = 10, MB = 0</code>), đẳng thức <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code> vẫn hoàn toàn nghiệm đúng!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với mọi vị trí của <code>M</code> trên nửa đường tròn, tổng bình phương <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code> là đại lượng bất biến.</p>

          <p><b>Bước 2 (Chứng minh và áp dụng Bất đẳng thức Bunyakovsky cho bộ trọng số <code>(3, 4)</code>):</b> Với mọi số thực <code>a, b, x, y</code>, ta luôn có hằng đẳng thức <code>(a<sup>2</sup> + b<sup>2</sup>)(x<sup>2</sup> + y<sup>2</sup>) − (ax + by)<sup>2</sup> = (ay − bx)<sup>2</sup> ≥ 0</code>, suy ra bất đẳng thức Bunyakovsky <code>(ax + by)<sup>2</sup> ≤ (a<sup>2</sup> + b<sup>2</sup>)(x<sup>2</sup> + y<sup>2</sup>)</code> (dấu <code>=</code> xảy ra khi <code>ay = bx</code>). Áp dụng cho <code>(a, b) = (3, 4)</code> và <code>(x, y) = (MA, MB)</code>:</p>
          <div class="math-block">P<sup>2</sup> = (3 · MA + 4 · MB)<sup>2</sup> ≤ (3<sup>2</sup> + 4<sup>2</sup>)(MA<sup>2</sup> + MB<sup>2</sup>) = (9 + 16) · 100 = 2500</div>
          <ul>
            <li>Vì độ dài đoạn thẳng không âm nên <code>P = 3 · MA + 4 · MB ≥ 0</code>; khai căn bậc hai số học hai vế không âm ta thu được <code>P ≤ √2500 = 50</code> (cm).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Biểu thức <code>P</code> luôn bị chặn trên bởi hằng số <code>50 cm</code>.</p>

          <p><b>Bước 3 (Xác định tường minh vị trí điểm <code>M</code> trên nửa đường tròn để chứng minh cực đại thực sự đạt được):</b> Dấu đẳng thức <code>P = 50</code> xảy ra khi và chỉ khi <code>4 · MA = 3 · MB</code> (với <code>MA ≥ 0, MB ≥ 0</code>) kết hợp với <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code>:</p>
          <ul>
            <li>Đặt <code>${frac('MA', '3')} = ${frac('MB', '4')} = k &gt; 0</code>, suy ra <code>MA = 3k</code> và <code>MB = 4k</code>.</li>
            <li>Thay vào <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code>: <code>(3k)<sup>2</sup> + (4k)<sup>2</sup> = 100 ⇔ 25k<sup>2</sup> = 100 ⇔ k<sup>2</sup> = 4 ⇔ k = 2</code> (do <code>k &gt; 0</code>).</li>
            <li>Suy ra <code>MA = 6 cm</code> và <code>MB = 8 cm</code>. Vì <code>0 &lt; 6 &lt; 10 = AB</code>, đường tròn tâm <code>A</code> bán kính <code>6 cm</code> cắt nửa đường tròn đường kính <code>AB = 10 cm</code> tại duy nhất một điểm <code>M</code> (tại đó <code>MB = √(10<sup>2</sup> − 6<sup>2</sup>) = 8 cm</code>)!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tồn tại duy nhất vị trí điểm <code>M</code> trên nửa đường tròn cách <code>A</code> một đoạn <code>6 cm</code> để <code>P</code> đạt giá trị lớn nhất bằng <code>50 cm</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp tại vị trí <code>MA = 6 cm, MB = 8 cm</code>: tam giác <code>AMB</code> có <code>6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100 = 10<sup>2</sup> = AB<sup>2</sup></code> nên vuông tại <code>M</code> (tức <code>M</code> nằm đúng trên nửa đường tròn đường kính <code>AB</code>), và <code>P = 3 · 6 + 4 · 8 = 18 + 32 = 50 cm</code>. So sánh với hai đầu mút (<code>P = 40</code> tại <code>A</code>, <code>P = 30</code> tại <code>B</code>) và điểm chính giữa cung (<code>MA = MB = 5√2 ⇒ P = 35√2 ≈ 49.5 cm &lt; 50 cm</code>), ta khẳng định GTLN của <code>P</code> là <b>50</b> cm.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Sử dụng Đồng nhất thức bình phương kép Brahmagupta–Fibonacci không cần thuộc BĐT):</b> Không cần gọi định lý Bunyakovsky, ta xét tổng của bình phương biểu thức cần tìm <code>P = 3 · MA + 4 · MB</code> với bình phương biểu thức trực giao <code>4 · MA − 3 · MB</code>:</p>
          <div class="math-block">(3 · MA + 4 · MB)<sup>2</sup> + (4 · MA − 3 · MB)<sup>2</sup><br/>= (9MA<sup>2</sup> + 24MA · MB + 16MB<sup>2</sup>) + (16MA<sup>2</sup> − 24MA · MB + 9MB<sup>2</sup>) = 25(MA<sup>2</sup> + MB<sup>2</sup>)</div>
          <p><b>Bước 2 (Thay bất biến Pythagoras <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code> và đánh giá bình phương không âm):</b></p>
          <ul>
            <li>Vì <code>M</code> thuộc nửa đường tròn đường kính <code>AB = 10 cm</code> nên <code>MA<sup>2</sup> + MB<sup>2</sup> = 100</code>, suy ra <code>P<sup>2</sup> = 2500 − (4 · MA − 3 · MB)<sup>2</sup></code>.</li>
            <li>Do <code>(4 · MA − 3 · MB)<sup>2</sup> ≥ 0</code> với mọi điểm <code>M</code>, ta có ngay <code>P<sup>2</sup> ≤ 2500 ⇒ P ≤ 50 cm</code> (vì <code>P &gt; 0</code>).</li>
            <li>(Góc nhìn hình học thuần túy tương đương: kéo dài tia <code>BM</code> về phía <code>M</code> lấy <code>K</code> sao cho <code>MK = ${frac('3', '4')}MA</code> thì <code>P = 4 · BK</code> và <code>△AMK</code> vuông tại <code>M</code> có <code>sin ∠BKA = ${frac('4', '5')}</code> không đổi, nên <code>K</code> chạy trên cung chứa góc cố định dựng trên <code>AB</code> có đường kính <code>2R' = ${frac('AB', 'sin ∠BKA')} = ${frac('10', '4/5')} = 12.5 cm</code>, cho <code>P = 4 · BK ≤ 4 · 12.5 = 50 cm</code>!).</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả phương pháp đồng nhất thức đại số lẫn phương pháp dựng cung chứa góc phụ đều cho cực đại <code>P =</code> <b>50</b> cm tại <code>4 · MA = 3 · MB</code> (<code>MA = 6, MB = 8</code>), khớp 100%!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tự luận Hình học: Chỉ đánh giá P ≤ 50 mà KHÔNG dựng/chỉ rõ vị trí điểm M trên nửa đường tròn!</div>Trong đáp án chấm thi vào 10 Chuyên Toán câu Hình học cực trị, thang điểm luôn dành riêng <code>0.25 – 0.5</code> điểm cho câu kết luận vị trí hình học: <i>"Vậy P đạt giá trị lớn nhất bằng 50 cm khi M là giao điểm của nửa đường tròn đường kính AB với cung tròn tâm A bán kính 6 cm"</i>. Nếu chỉ dừng ở phép tính đại số mà không quy về vị trí hình học của điểm <code>M</code>, bài thi sẽ không đạt điểm tuyệt đối!`
      }
    },

    // ========================================================================
    // ID 422 — TỔ HỢP TẬP HỢP, TÔ MÀU LƯỚI & DIRICHLET NÂNG CAO (CÂU CUỐI ĐỀ CHUYÊN)
    // ========================================================================
    {
      id: 422,
      code: 'L9 • CĐ 22',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'comb',
      curriculumRank: 12.5,
      traditions: ['vn', 'ru_eu', 'us'],
      stars: 5,
      exam: 'Paul Erdős & Câu cuối Chuyên KHTN / Sư Phạm',
      topic: 'Tổ hợp Tập hợp, Tô màu lưới & Dirichlet nâng cao (Câu cuối Đề Chuyên)',
      shortTitle: 'Tổ Hợp Tập Hợp, Tô Màu Lưới & Đếm Hai Cách',
      title: 'Lớp 9 – Chuyên đề 422 (Tổ hợp Câu cuối Đề Chuyên): Bài Toán Paul Erdős, Dirichlet Hình Học, Hình Chữ Nhật Đơn Sắc & Đếm Hai Cách',
      vizId: 'g9_comb_dirichlet_grid',
      vizTitle: 'Phân Hoạch 10 Lồng Lẻ n = 2ᵃ·m, Lưới Ô Vuông Đơn Sắc 3×7 & Đồ Thị Giải Đấu',
      vizGuideHtml: 'Nhấp chọn thử 10 số thuộc nửa trên <code>{11..20}</code> (mỗi lồng lẻ đúng 1 số, không cặp nào chia hết); ngay khi chọn thêm bất kỳ số thứ <code>11</code> nào, một trong 10 dây xích nhân đôi lập tức sáng rực 2 số chia hết cho nhau!',
      statementHtml: `
        <p>Xét tập hợp gồm <code>20</code> số nguyên dương đầu tiên <code>X = {1, 2, 3, ..., 20}</code>.</p>
        <p><b>Câu hỏi:</b> Cần chọn ra từ tập <code>X</code> <b>ít nhất bao nhiêu số</b> phân biệt để chắc chắn (với mọi cách chọn) trong các số được chọn luôn tồn tại hai số khác nhau mà <b>số này chia hết cho số kia</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng nhỏ nhất cần chọn (ví dụ: 11)...',
      acceptedAnswers: ['11', '11 số', '11 so'],
      hints: [
          'Một bài toán cực trị Tổ hợp ("ít nhất bao nhiêu số để chắc chắn...") luôn đòi hỏi chứng minh <b>hai chiều</b>: chỉ ra một phản ví dụ với <code>k − 1</code> số chưa thỏa mãn, và chứng minh mọi cách chọn <code>k</code> số đều thỏa mãn!',
          'Thử lấy trọn nửa lớn <code>{11, 12, ..., 20}</code> gồm <code>10</code> số: thương của hai số bất kỳ trong tập này luôn nhỏ hơn <code>20 / 11 &lt; 2</code> nên không có số nào chia hết cho số nào! Vậy đáp số phải lớn hơn <code>10</code>.',
          'Để chứng minh <code>11</code> số luôn đủ, hãy viết mỗi số nguyên dương dưới dạng duy nhất <code>n = 2ᵃ · m</code> (với <code>m</code> là phần lẻ lớn nhất của <code>n</code>): trong <code>{1..20}</code> có bao nhiêu số lẻ <code>m</code> làm "lồng Dirichlet"?'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Chỉ ra tập <code>10</code> số <code>{11, 12, ..., 20}</code> không có cặp nào chia hết cho nhau, sau đó biểu diễn mỗi số dạng <code>n = 2ᵃ · m</code> (<code>m</code> lẻ) để xếp <code>11</code> số vào <code>10</code> chiếc lồng theo phần lẻ <code>m ∈ {1, 3, ..., 19}</code>!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Nguyên lý Dirichlet (Nguyên lý Chuồng thỏ / Lồng chim)</i> phát biểu rằng nếu nhốt <code>N</code> chú thỏ vào <code>M</code> chiếc lồng với <code>N &gt; M</code>, chắc chắn có ít nhất một chiếc lồng chứa từ <code>2</code> chú thỏ trở lên. Trong bài toán cực trị Tổ hợp dạng <i>"tìm số <code>k</code> nhỏ nhất để mọi cách chọn <code>k</code> phần tử luôn có tính chất P"</i>, lời giải chỉ hoàn chỉnh khi khóa đủ <b>2 chốt</b>: (1) Xây dựng một cách chọn <code>k − 1</code> phần tử <i>không</i> có tính chất P (chặn dưới <code>≥ k</code>); và (2) Thiết kế <code>k − 1</code> chiếc lồng sao cho 2 phần tử chung lồng bắt buộc thỏa tính chất P!</li>
          <li><b>Câu hỏi mở đường:</b> Quan hệ chia hết rất đa dạng (chia hết cho 2, cho 3, cho 5, cho 7...), nếu chia lồng theo bội của 2 hay bội của 3 thì hai số cùng chẵn như <code>6</code> và <code>10</code> vẫn không hề chia hết cho nhau!</li>
          <li><b>Chìa khóa mở bài toán:</b> Thiên tài Paul Erdős từng gọi lời giải bài toán này là "lời giải từ Trang Sách của Chúa": tách sạch thừa số <code>2</code> khỏi mỗi số để viết <code>n = 2ᵃ · m</code> (<code>m</code> lẻ). Hai số có <b>cùng phần lẻ <code>m</code></b> là <code>2ᵃ · m</code> và <code>2ᵇ · m</code> thì chắc chắn số lớn chia hết cho số bé!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển Câu cuối Đề Chuyên: Chỉ dùng Dirichlet chứng minh 11 số thỏa mãn mà QUÊN chỉ ra phản ví dụ 10 số!</div>Trong thang điểm câu Tổ hợp cuối đề thi vào 10 Chuyên KHTN / Chuyên Sư Phạm (thường 1.0 điểm), nếu thí sinh chỉ chứng minh "chọn 11 số thì luôn tồn tại cặp chia hết" mà <b>không chỉ ra một tập hợp cụ thể gồm 10 số không có cặp nào chia hết</b> (ví dụ <code>{11, 12, ..., 20}</code>), giám khảo sẽ trừ ngay <code>0.25 – 0.5</code> điểm! Bởi lẽ nếu không có phản ví dụ ở mức <code>10</code>, về mặt logic chưa ai bác bỏ khả năng <code>9</code> hay <code>10</code> số cũng đã đủ!`,
      mindsetHtml: `
        <p>• <b>Định lý Phân hoạch Xích Dilworth (Poset Chains &amp; Antichains):</b> Tập <code>{1..2n}</code> với quan hệ chia hết là một tập sắp thứ tự bộ phận (Poset): kích thước tập phản xích lớn nhất (Antichain <code>{n + 1, ..., 2n}</code> gồm <code>n</code> phần tử đôi một không chia hết) luôn bằng số lượng xích rời nhau nhỏ nhất phủ kín tập hợp (<code>n</code> xích nhân đôi <code>{m, 2m, 4m, ...}</code>)!</p>
        <p>• <b>Liên hệ Khoa học Máy tính:</b> Phép tách <code>n = 2<sup>a</sup> · m</code> chính là thao tác đếm số bit <code>0</code> tận cùng nhị phân <code>ctz(n)</code> và dịch bit phải <code>m = n &gt;&gt; ctz(n)</code> thực thi trong đúng 1 chu kỳ xung nhịp CPU!</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>11</b> số. Chọn <code>10</code> số <code>{11, 12, ..., 20}</code> chưa có cặp nào chia hết cho nhau. Với <code>11</code> số bất kỳ, viết mỗi số dưới dạng duy nhất <code>n = 2<sup>a</sup> · m</code> (<code>m</code> lẻ <code>∈ {1, 3, ..., 19}</code> gồm <code>10</code> giá trị); theo nguyên lý Dirichlet có hai số chung phần lẻ <code>m</code> nên chia hết cho nhau.`,
      answerCalcHtml: `Phản ví dụ <code>{11..20}</code> loại <code>k ≤ 10</code>. Với <code>k = 11</code> số xếp vào <code>10</code> lồng phần lẻ <code>m ∈ {1, 3, ..., 19}</code> của <code>n = 2<sup>a</sup> · m</code>, có <code>2</code> số cùng <code>m</code> chia hết cho nhau.`,
      answerVerifyHtml: `Kiểm tra tổng kích thước 10 lồng xích nhân đôi từ 10 số lẻ <code>1..19</code>: <code>5 + 3 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 20</code> phần tử, phân hoạch khít tập <code>{1..20}</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Khai triển 2ᵃ·m & Dirichlet ★',
          title: 'Lời giải kinh điển của Paul Erdős: Phản ví dụ nửa trên {11..20} và 10 lồng phần lẻ n = 2ᵃ · m',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh <code>10</code> số chưa đủ bằng cách xây dựng phản ví dụ nửa trên):</b> Gọi <code>k</code> là số lượng số ít nhất cần chọn để chắc chắn luôn có hai số chia hết cho nhau. Trước hết ta xét tập con gồm đúng <code>10</code> số lớn nhất của tập <code>X</code>:</p>
            <div class="math-block">A = {11, 12, 13, 14, 15, 16, 17, 18, 19, 20}</div>
            <ul>
              <li>Lấy hai phần tử phân biệt bất kỳ <code>u, v ∈ A</code> với <code>u &lt; v</code>. Vì phần tử nhỏ nhất trong <code>A</code> là <code>11</code> và lớn nhất là <code>20</code>, ta luôn có <code>u ≥ 11</code> và <code>v ≤ 20 &lt; 22 = 2 · 11 ≤ 2u</code>.</li>
              <li>Suy ra tỉ số giữa số lớn và số bé bị kẹp chặt giữa hai số nguyên liên tiếp: <code>1 &lt; ${frac('v', 'u')} &lt; 2</code>, nên <code>v</code> không bao giờ chia hết cho <code>u</code>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Tồn tại cách chọn <code>10</code> số không có cặp nào chia hết cho nhau, do đó bắt buộc <code>k ≥ 11</code>.</p>

            <p><b>Bước 2 (Biểu diễn duy nhất mỗi số nguyên dương dưới dạng <code>n = 2<sup>a</sup> · m</code> và lập <code>10</code> lồng Dirichlet):</b> Với mỗi số nguyên dương <code>n ∈ {1, 2, ..., 20}</code>, nếu <code>n</code> chẵn ta chia liên tiếp cho <code>2</code> cho đến khi thương còn lại là một số lẻ <code>m</code>. Nhờ định lý phân tích thừa số nguyên tố duy nhất, mọi số <code>n ∈ X</code> đều viết được duy nhất dưới dạng:</p>
            <div class="math-block">n = 2<sup>a</sup> · m &nbsp;&nbsp;(trong đó a ≥ 0 là số nguyên không âm, m là số nguyên dương lẻ)</div>
            <ul>
              <li>Vì <code>2<sup>a</sup> ≥ 1</code> nên phần lẻ thỏa mãn <code>1 ≤ m ≤ n ≤ 20</code>.</li>
              <li>Từ <code>1</code> đến <code>20</code> chỉ có đúng <b><code>10</code> số nguyên dương lẻ</b> là <code>m ∈ {1, 3, 5, 7, 9, 11, 13, 15, 17, 19}</code>. Ta thiết lập <code>10</code> chiếc lồng đánh nhãn bởi <code>10</code> giá trị phần lẻ <code>m</code> này.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Toàn bộ tập <code>X = {1..20}</code> được phân loại vào đúng <code>10</code> chiếc lồng theo phần lẻ lớn nhất <code>m</code>.</p>

            <p><b>Bước 3 (Áp dụng Nguyên lý Dirichlet cho <code>11</code> số được chọn bất kỳ):</b> Giả sử ta chọn ra <code>11</code> số phân biệt bất kỳ từ tập <code>X = {1, 2, ..., 20}</code> và xếp mỗi số vào chiếc lồng mang nhãn phần lẻ <code>m</code> của nó:</p>
            <ul>
              <li>Có <code>11</code> số ("11 chú thỏ") xếp vào <code>10</code> lồng ("10 giá trị lẻ <code>m</code>"), vì <code>11 &gt; 10</code> nên theo Nguyên lý Dirichlet tồn tại ít nhất một lồng chứa từ <code>2</code> số đã chọn trở lên.</li>
              <li>Gọi hai số phân biệt cùng thuộc chiếc lồng <code>m</code> đó là <code>x = 2<sup>a</sup> · m</code> và <code>y = 2<sup>b</sup> · m</code>. Vì <code>x ≠ y</code> nên <code>a ≠ b</code>; không mất tính tổng quát giả sử <code>0 ≤ a &lt; b</code>.</li>
              <li>Khi đó <code>${frac('y', 'x')} = ${frac('2<sup>b</sup> · m', '2<sup>a</sup> · m')} = 2<sup>b − a</sup></code> là một số nguyên chẵn (do <code>b − a ≥ 1</code>), nghĩa là <code>y</code> chia hết cho <code>x</code>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Mọi cách chọn <code>11</code> số từ <code>{1..20}</code> đều chắc chắn chứa ít nhất một cặp số chia hết cho nhau, tức <code>k ≤ 11</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kết hợp <code>k ≥ 11</code> (Bước 1) và <code>k ≤ 11</code> (Bước 3) suy ra <code>k = 11</code>. Thử kiểm chứng thêm một tập "khó" khác gồm <code>10</code> số không lấy toàn nửa trên: <code>B = {6, 7, 8, 9, 10, 11, 13, 15, 17, 19}</code> (đổi <code>12 → 6, 14 → 7, 16 → 8, 18 → 9, 20 → 10</code>) — tập <code>B</code> cũng có 10 số đôi một không chia hết (mỗi lồng lẻ có đúng 1 đại diện!), nhưng ngay khi nhặt thêm số thứ 11 bất kỳ (chẳng hạn số <code>4</code> rơi vào lồng <code>m = 1</code> cùng với <code>8</code> cho <code>8 ⋮ 4</code>, hoặc số <code>3</code> rơi vào lồng <code>m = 3</code> cùng với <code>6, 9, 15</code> cho <code>6 ⋮ 3</code>), quan hệ chia hết lập tức xuất hiện! Vậy cần chọn ít nhất <b>11</b> số.</p>
          `
        },
        {
          tab: 'Cách 2: Phân hoạch 10 dây xích rời nhau',
          title: 'Xây dựng tường minh 10 tập con dây xích nhân đôi phủ kín {1..20} không cần ký hiệu lũy thừa',
          bodyHtml: `
            <p><b>Bước 1 (Phân hoạch tường minh tập <code>{1, 2, ..., 20}</code> thành <code>10</code> nhóm dây xích nhân đôi):</b> Bắt đầu từ mỗi số lẻ trong đoạn <code>1..20</code>, ta nhân đôi liên tiếp cho đến khi vượt quá <code>20</code> thì dừng lại, thu được đúng <code>10</code> tập hợp con rời nhau từng đôi một:</p>
            <div class="math-block">L<sub>1</sub> = {1, 2, 4, 8, 16}, &nbsp;L<sub>3</sub> = {3, 6, 12}, &nbsp;L<sub>5</sub> = {5, 10, 20}, &nbsp;L<sub>7</sub> = {7, 14}, &nbsp;L<sub>9</sub> = {9, 18}<br/>L<sub>11</sub> = {11}, &nbsp;L<sub>13</sub> = {13}, &nbsp;L<sub>15</sub> = {15}, &nbsp;L<sub>17</sub> = {17}, &nbsp;L<sub>19</sub> = {19}</div>
            <p><b>Bước 2 (Kiểm tra tính chất xích chia hết và áp dụng Dirichlet):</b></p>
            <ul>
              <li>Kiểm tra lực lượng: tổng số phần tử của 10 nhóm là <code>5 + 3 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 20</code> phần tử, không có số nào trùng nhau nên mỗi số từ <code>1</code> đến <code>20</code> thuộc duy nhất một nhóm.</li>
              <li>Trong mỗi nhóm <code>L<sub>m</sub></code>, mọi số đứng sau đều là bội lũy thừa của <code>2</code> nhân với số đứng trước nên hai số bất kỳ cùng thuộc một nhóm luôn chia hết cho nhau!</li>
              <li>Khi chọn <code>11</code> số bất kỳ từ <code>10</code> nhóm, theo Nguyên lý Dirichlet có ít nhất một nhóm đóng góp từ <code>2</code> số trở lên, tạo thành cặp chia hết.</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nếu chỉ chọn <code>10</code> số bằng cách lấy phần tử lớn nhất ở mỗi nhóm <code>{16, 12, 20, 14, 18, 11, 13, 15, 17, 19} = {11, 12, ..., 20}</code> thì không có hai số nào chia hết cho nhau. Vậy số lượng nhỏ nhất cần chọn chắc chắn là <b>11</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Quy nạp Toán học tổng quát 2n',
          title: 'Chứng minh quy nạp từ {1..2n−2} lên {1..2n} bằng kỹ thuật thay thế phần tử n',
          bodyHtml: `
            <p><b>Bước 1 (Phát biểu bài toán tổng quát cho <code>2n</code> số và kiểm tra cơ sở quy nạp):</b> Ta chứng minh bằng quy nạp theo <code>n ≥ 1</code> rằng mọi tập con <code>S</code> gồm <code>n + 1</code> số chọn từ <code>{1, 2, ..., 2n}</code> luôn chứa một cặp số chia hết cho nhau. Với <code>n = 1</code>, chọn <code>2</code> số từ <code>{1, 2}</code> chỉ có duy nhất <code>S = {1, 2}</code> thỏa <code>2 ⋮ 1</code> (đúng). Giả sử mệnh đề đúng với <code>n − 1</code> (tức mọi tập <code>n</code> số trong <code>{1, ..., 2n − 2}</code> đều có cặp chia hết), ta xét tập <code>S</code> gồm <code>n + 1</code> số trong <code>{1, ..., 2n}</code>.</p>
            <p><b>Bước 2 (Phép co tập hợp từ <code>{1..2n}</code> về <code>{1..2n−2}</code>):</b> Xét hai phần tử biên lớn nhất <code>2n − 1</code> và <code>2n</code>:</p>
            <div class="math-block">Nếu |S ∩ {2n − 1, 2n}| ≤ 1 &nbsp;⇒&nbsp; |S ∩ {1, ..., 2n − 2}| ≥ (n + 1) − 1 = n &nbsp;(xong theo GTQN!)</div>
            <ul>
              <li>Ngược lại, nếu cả <code>2n − 1 ∈ S</code> và <code>2n ∈ S</code>: nếu <code>n ∈ S</code> thì cặp <code>(n, 2n)</code> thuộc <code>S</code> có <code>2n ⋮ n</code> (xong ngay!).</li>
              <li>Nếu <code>n ∉ S</code>, ta bỏ hai số <code>{2n − 1, 2n}</code> khỏi <code>S</code> và nạp bù số <code>n</code> vào để tạo tập mới <code>S' = (S \ {2n − 1, 2n}) ∪ {n}</code>. Tập <code>S'</code> có đúng <code>(n + 1) − 2 + 1 = n</code> phần tử phân biệt đều thuộc <code>{1, ..., 2n − 2}</code>!</li>
              <li>Theo giả thiết quy nạp, <code>S'</code> có cặp <code>u | v</code> (<code>u &lt; v</code>). Nếu <code>u, v ∈ S</code> thì xong; nếu một trong hai là <code>n</code>, vì mọi phần tử của <code>S'</code> đều <code>≤ 2n − 2 &lt; 2n</code> nên <code>n</code> không thể có bội thực sự trong <code>S'</code>, buộc <code>v = n</code>, tức tồn tại <code>u ∈ S</code> mà <code>u | n ⇒ u | 2n</code> (cặp <code>(u, 2n) ∈ S</code>)!</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Áp dụng cho <code>2n = 20</code> (<code>n = 10</code>) kèm phản ví dụ <code>{11..20}</code>, ta khẳng định đáp số chính xác là <code>n + 1 =</code> <b>11</b> số!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Đề Chuyên Toán Hà Nội & PTNK): Nguyên Lý Dirichlet Hình Học Trên Hình Vuông',
        exam: 'Đề Chuyên Toán Hà Nội & PTNK (Dirichlet hình học)',
        twistSummary: 'Chia hình vuông cạnh 6 cm thành 4 hình vuông con cạnh 3 cm: khoảng cách xa nhất giữa hai điểm bất kỳ trong một hình vuông cạnh 3 cm chính là đường chéo √(3² + 3²) = 3√2 cm ⇒ Đặt 5 điểm vào 4 ô chắc chắn có 2 điểm cùng ô!',
        statementHtml: `
          <p>Cho một hình vuông có độ dài cạnh bằng <code>6 cm</code>.</p>
          <p><b>Câu hỏi:</b> Bên trong hình vuông đó, cần đặt <b>ít nhất bao nhiêu điểm</b> để chắc chắn (với mọi cách đặt vị trí các điểm) luôn tồn tại ít nhất <code>2</code> điểm có khoảng cách <b>không vượt quá <code>3√2 cm</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập số điểm ít nhất cần đặt (ví dụ: 5)...',
        acceptedAnswers: ['5', '5 điểm', '5 diem'],
        hints: [
          'Nhìn con số <code>3√2 cm</code>: chú ý <code>3 = 6 / 2</code> (nửa cạnh hình vuông lớn) và <code>3√2 = √(3² + 3²)</code> chính là độ dài đường chéo của một hình vuông nhỏ cạnh <code>3 cm</code>!',
          'Hãy nối trung điểm các cặp cạnh đối của hình vuông cạnh <code>6 cm</code> để chia nó thành <b>4 hình vuông nhỏ</b> bằng nhau có cạnh <code>3 cm</code>!',
          'Kiểm tra cả hai chiều: với <code>4</code> điểm đặt sát 4 góc hình vuông thì khoảng cách đôi một gần bằng <code>6 cm &gt; 3√2 ≈ 4.24 cm</code> (chưa đủ); còn với <code>5</code> điểm đặt vào <code>4</code> hình vuông con thì Dirichlet bảo đảm có 2 điểm cùng một hình vuông con!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Chia hình vuông cạnh <code>6 cm</code> thành <code>4</code> hình vuông con cạnh <code>3 cm</code> (mỗi hình vuông con có đường chéo bằng <code>3√2 cm</code>), áp dụng Nguyên lý Dirichlet cho <code>5</code> điểm và nêu phản ví dụ cho <code>4</code> điểm!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong các bài toán <i>Dirichlet Hình học</i>, "chiếc lồng" không còn là tập hợp số mà là các <i>miền hình học con</i> dùng để chia nhỏ (phân hoạch) hình ban đầu. <i>Đường kính của một miền phẳng</i> là khoảng cách lớn nhất có thể giữa hai điểm bất kỳ cùng nằm trong miền đó; đối với một hình chữ nhật có hai kích thước <code>a</code> và <code>b</code>, đường kính của nó chính bằng độ dài đường chéo <code>√(a² + b²)</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Làm sao biết nên chia hình vuông cạnh <code>6 cm</code> thành mấy phần? Hãy giải mã ngược từ con số mục tiêu <code>d = 3√2 cm</code>: vì một hình vuông con cạnh <code>x</code> có đường chéo <code>x√2</code>, cho <code>x√2 = 3√2</code> ta tìm ra ngay cạnh của mỗi "lồng vuông con" là <code>x = 3 cm</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Hình vuông <code>6 × 6</code> chia khít thành <code>(6/3) × (6/3) = 4</code> hình vuông con <code>3 × 3</code>! Đặt <code>5</code> điểm chắc chắn có 2 điểm chung một hình vuông con, còn đặt <code>4</code> điểm sát 4 góc sẽ cách nhau xấp xỉ <code>6 cm &gt; 3√2 cm</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>5</b> điểm. Đặt <code>4</code> điểm sát bốn góc hình vuông cho mọi khoảng cách <code>≥ 5.8 cm &gt; 3√2 cm</code> nên <code>4</code> điểm chưa đủ. Chia hình vuông cạnh <code>6 cm</code> thành <code>4</code> hình vuông con cạnh <code>3 cm</code> (đường chéo <code>3√2 cm</code>), với <code>5</code> điểm theo Dirichlet luôn có <code>2</code> điểm cùng ô cách nhau <code>≤ 3√2 cm</code>.`,
        answerCalcHtml: `Chia hình vuông cạnh <code>6 cm</code> thành <code>4</code> hình vuông con cạnh <code>3 cm</code> có đường chéo <code>√(3<sup>2</sup> + 3<sup>2</sup>) = 3√2 cm</code>; theo Dirichlet cần <code>4 + 1 = 5</code> điểm.`,
        answerVerifyHtml: `Phản ví dụ <code>4</code> điểm bên trong tại <code>(0.1, 0.1), (5.9, 0.1), (5.9, 5.9), (0.1, 5.9)</code> có khoảng cách nhỏ nhất <code>5.8 cm &gt; 3√2 ≈ 4.243 cm</code>, chứng tỏ <code>5</code> là cực tiểu.`,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh <code>4</code> điểm chưa đủ bằng phản ví dụ chặt chẽ cả ở biên lẫn hoàn toàn bên trong):</b> Gọi <code>k</code> là số điểm ít nhất cần đặt. Trước hết ta chứng minh <code>k &gt; 4</code> bằng cách gắn hệ trục tọa độ <code>Oxy</code> sao cho hình vuông cạnh <code>6 cm</code> là miền <code>0 ≤ x ≤ 6, 0 ≤ y ≤ 6</code>:</p>
          <ul>
            <li>Nếu tính cả biên hình vuông: đặt <code>4</code> điểm tại <code>4</code> đỉnh <code>(0, 0), (6, 0), (6, 6), (0, 6)</code> thì khoảng cách nhỏ nhất giữa hai điểm là <code>6 cm &gt; 3√2 cm</code> (vì <code>6<sup>2</sup> = 36 &gt; 18 = (3√2)<sup>2</sup></code>).</li>
            <li>Ngay cả khi hiểu "bên trong" theo nghĩa miền mở nghiêm ngặt không chạm cạnh (<code>0 &lt; x &lt; 6, 0 &lt; y &lt; 6</code>): chỉ cần đặt <code>4</code> điểm sát bốn góc tại <code>P<sub>1</sub>(0.1; 0.1)</code>, <code>P<sub>2</sub>(5.9; 0.1)</code>, <code>P<sub>3</sub>(5.9; 5.9)</code> và <code>P<sub>4</sub>(0.1; 5.9)</code>, khoảng cách nhỏ nhất giữa hai điểm bất kỳ là <code>5.9 − 0.1 = 5.8 cm</code> (có <code>5.8<sup>2</sup> = 33.64 &gt; 18 = (3√2)<sup>2</sup></code>)!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với <code>4</code> điểm chưa thể đảm bảo tồn tại hai điểm cách nhau không quá <code>3√2 cm</code>, do đó bắt buộc <code>k ≥ 5</code>.</p>

          <p><b>Bước 2 (Phân hoạch hình vuông lớn thành <code>4</code> hình vuông con cạnh <code>3 cm</code> và chứng minh bổ đề đường kính):</b> Gọi trung điểm bốn cạnh của hình vuông lớn lần lượt là <code>E, F, G, H</code>. Nối hai đoạn thẳng nối trung điểm hai cặp cạnh đối, hình vuông cạnh <code>6 cm</code> được chia thành đúng <b><code>4</code> hình vuông nhỏ</b> bằng nhau có cạnh <code>a = 3 cm</code>:</p>
          <div class="math-block">Độ dài đường chéo mỗi hình vuông con: &nbsp;d = √(3<sup>2</sup> + 3<sup>2</sup>) = √18 = 3√2 &nbsp;(cm)</div>
          <ul>
            <li>Ta chứng minh sơ cấp rằng hai điểm bất kỳ <code>M, N</code> cùng thuộc một hình vuông con <code>ABCD</code> cạnh <code>3 cm</code> (kể cả biên) luôn thỏa mãn <code>MN ≤ 3√2 cm</code>: hạ hình chiếu vuông góc <code>M<sub>x</sub>, N<sub>x</sub></code> của <code>M, N</code> xuống cạnh <code>AB</code> và <code>M<sub>y</sub>, N<sub>y</sub></code> xuống cạnh <code>AD</code>.</li>
            <li>Vì <code>M<sub>x</sub>, N<sub>x</sub></code> cùng nằm trên đoạn <code>AB = 3 cm</code> nên <code>M<sub>x</sub>N<sub>x</sub> ≤ 3 cm</code>; tương tự <code>M<sub>y</sub>N<sub>y</sub> ≤ 3 cm</code>. Theo định lý Pythagoras: <code>MN<sup>2</sup> = M<sub>x</sub>N<sub>x</sub><sup>2</sup> + M<sub>y</sub>N<sub>y</sub><sup>2</sup> ≤ 3<sup>2</sup> + 3<sup>2</sup> = 18 ⇒ MN ≤ √18 = 3√2 cm</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Mọi cặp điểm cùng nằm trong một hình vuông con cạnh <code>3 cm</code> luôn có khoảng cách không vượt quá <code>3√2 cm</code>.</p>

          <p><b>Bước 3 (Áp dụng Nguyên lý Dirichlet cho <code>5</code> điểm trên <code>4</code> hình vuông con):</b> Khi đặt <code>5</code> điểm phân biệt bất kỳ vào trong hình vuông cạnh <code>6 cm</code>, mỗi điểm đều thuộc ít nhất một trong <code>4</code> hình vuông con cạnh <code>3 cm</code> (nếu điểm nằm trên cạnh phân chia chung giữa hai ô con thì gán cố định điểm đó về một ô con):</p>
          <ul>
            <li>Có <code>5</code> điểm ("5 chú thỏ") phân bổ vào <code>4</code> hình vuông con ("4 chiếc lồng"), vì <code>5 = 4 · 1 + 1 &gt; 4</code> nên theo Nguyên lý Dirichlet luôn tồn tại ít nhất một hình vuông con chứa từ <code>2</code> điểm trở lên.</li>
            <li>Theo bổ đề Bước 2, hai điểm cùng thuộc hình vuông con đó có khoảng cách <code>MN ≤ 3√2 cm</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Với mọi cách đặt <code>5</code> điểm đều tồn tại ít nhất hai điểm cách nhau không quá <code>3√2 cm</code>, tức <code>k ≤ 5</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kết hợp hai chiều <code>k ≥ 5</code> (Bước 1) và <code>k ≤ 5</code> (Bước 3) suy ra giá trị nhỏ nhất là <code>k = 5</code>. Thử kiểm tra cấu hình đối xứng "rải đều nhất có thể" của <code>5</code> điểm là 4 góc gần biên cộng thêm 1 điểm đúng tại tâm hình vuông <code>I(3; 3)</code>: khoảng cách từ tâm <code>I(3; 3)</code> tới bốn đỉnh <code>(0; 0), (6; 0), (6; 6), (0; 6)</code> đúng bằng <code>√(3<sup>2</sup> + 3<sup>2</sup>) = 3√2 cm</code> (còn nếu 4 điểm nằm hẳn bên trong thì khoảng cách tới tâm còn nhỏ hơn hẳn <code>3√2 cm</code>!). Vậy cần đặt ít nhất <b>5</b> điểm.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập phân hoạch tọa độ rời nhau hoàn toàn trên mặt phẳng <code>Oxy</code>):</b> Đặt hình vuông cạnh <code>6 cm</code> trùng với miền tọa độ <code>[0, 6] × [0, 6]</code>. Để không có bất kỳ điểm biên nội bộ nào bị chồng lấn giữa hai lồng, ta định nghĩa tường minh 4 tập hợp tọa độ đôi một rời nhau có hợp phủ kín toàn bộ hình vuông:</p>
          <div class="math-block">Ω<sub>1</sub> = [0, 3] × [0, 3], &nbsp;&nbsp;Ω<sub>2</sub> = (3, 6] × [0, 3], &nbsp;&nbsp;Ω<sub>3</sub> = [0, 3] × (3, 6], &nbsp;&nbsp;Ω<sub>4</sub> = (3, 6] × (3, 6]</div>
          <p><b>Bước 2 (Đánh giá khoảng cách Euclid theo độ lệch tọa độ trên từng miền <code>Ω<sub>j</sub></code>):</b> Với bất kỳ hai điểm <code>A(x<sub>1</sub>, y<sub>1</sub>)</code> và <code>B(x<sub>2</sub>, y<sub>2</sub>)</code> cùng thuộc một miền <code>Ω<sub>j</sub></code> (<code>j ∈ {1, 2, 3, 4}</code>), cả hai hoành độ <code>x<sub>1</sub>, x<sub>2</sub></code> cùng nằm trong một đoạn độ dài <code>3</code> nên <code>|x<sub>1</sub> − x<sub>2</sub>| ≤ 3</code>, và cả hai tung độ cũng thỏa mãn <code>|y<sub>1</sub> − y<sub>2</sub>| ≤ 3</code>:</p>
          <ul>
            <li>Bình phương khoảng cách giữa chúng: <code>AB<sup>2</sup> = (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> + (y<sub>1</sub> − y<sub>2</sub>)<sup>2</sup> ≤ 3<sup>2</sup> + 3<sup>2</sup> = 18 ⇒ AB ≤ 3√2 cm</code>.</li>
            <li>Theo Nguyên lý Dirichlet, chọn <code>5</code> điểm bất kỳ vào <code>4</code> tập rời nhau <code>Ω<sub>1</sub>, Ω<sub>2</sub>, Ω<sub>3</sub>, Ω<sub>4</sub></code> luôn có ít nhất 2 điểm rơi vào cùng một tập <code>Ω<sub>j</sub></code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kết hợp với phản ví dụ 4 điểm <code>(0.1; 0.1), (5.9; 0.1), (5.9; 5.9), (0.1; 5.9)</code> có mọi khoảng cách <code>≥ 5.8 &gt; 3√2</code>, phép phân hoạch giải tích khẳng định đáp số duy nhất là <b>5</b> điểm!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trình bày tự luận Hình học: Chỉ nói "2 điểm trong hình vuông cạnh 3 cm cách nhau ≤ 3√2 cm" mà KHÔNG chứng minh!</div>Mặc dù trực quan thấy hai điểm xa nhất trong hình vuông cạnh <code>a</code> là hai đầu đường chéo (cách nhau <code>a√2</code>), nhưng trong các đề thi Chuyên Toán Hà Nội &amp; PTNK, giám khảo rất hay trừ <code>0.25</code> điểm nếu thí sinh dùng thẳng mệnh đề này như tiên đề mà không viết 2 dòng chứng minh bằng hình chiếu vuông góc hoặc bất đẳng thức tam giác (lấy <code>M</code> nối qua đỉnh hay chiếu lên hai cạnh vuông góc <code>MN² = Δx² + Δy² ≤ a² + a² = 2a²</code>)!`
      },
      exam3: {
        title: 'Đề 3 (Câu cuối Chuyên Toán & JBMO): Tô Màu Bảng Lưới 3 × n & Hình Chữ Nhật Đơn Sắc',
        exam: 'Câu cuối Chuyên Toán & JBMO (Hình chữ nhật đơn sắc)',
        twistSummary: 'Mỗi cột cao 3 ô tô bởi 2 màu luôn có ít nhất 1 cặp ô cùng màu! Có C(3, 2) = 3 cặp vị trí hàng × 2 màu = 6 loại nhãn (cặp hàng, màu) khác nhau ⇒ Với n = 6 cột vẫn né được hết 6 nhãn, nhưng sang n = 7 cột chắc chắn bị trùng nhãn tạo thành hình chữ nhật đơn sắc!',
        statementHtml: `
          <p>Xét một bảng lưới ô vuông gồm <code>3</code> hàng và <code>n</code> cột (với <code>n</code> là số nguyên dương). Mỗi ô vuông đơn vị của bảng được tô kín bởi một trong hai màu: <b>Đỏ</b> hoặc <b>Xanh</b>.</p>
          <p><b>Câu hỏi:</b> Tìm <b>số cột nhỏ nhất <code>n</code></b> sao cho với <i>mọi cách tô màu</i> bảng, ta luôn tìm được <code>4</code> ô vuông có <b>cùng một màu</b> mà tâm của chúng tạo thành <code>4</code> đỉnh của một hình chữ nhật (giao của 2 hàng và 2 cột)?</p>
        `,
        answerPlaceholder: 'Nhập số cột nhỏ nhất n (ví dụ: 7)...',
        acceptedAnswers: ['7', '7 cột', '7 cot'],
        hints: [
          'Một hình chữ nhật đơn sắc xuất hiện khi và chỉ khi có <b>2 cột khác nhau</b> cùng có 2 ô ở <b>cùng một cặp hàng</b> (ví dụ hàng 1 &amp; hàng 3) mang <b>cùng một màu</b>!',
          'Xét riêng từng cột gồm <code>3</code> ô tô bởi <code>2</code> màu (Đỏ/Xanh): theo Dirichlet mỗi cột luôn có ít nhất <code>2</code> ô cùng màu (gọi là <i>màu chủ đạo</i> của cột đó)!',
          'Với <code>n = 7</code> cột và <code>2</code> màu chủ đạo, có ít nhất <code>⌈7/2⌉ = 4</code> cột chung màu chủ đạo (giả sử Đỏ); mà từ 3 hàng chỉ có <code>3</code> cách chọn cặp hàng <code>{1,2}, {1,3}, {2,3}</code> nên trong 4 cột đó có 2 cột trùng cặp hàng Đỏ! Đừng quên vẽ bảng phản ví dụ <code>3 × 6</code> để chứng minh <code>n = 6</code> chưa đủ!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Dùng Dirichlet 3 tầng cho <code>n = 7</code> (mỗi cột 3 ô có màu chủ đạo ≥ 2 ô → 7 cột có ≥ 4 cột cùng màu chủ đạo → 4 cột xếp vào 3 cặp vị trí hàng <code>{1,2}, {1,3}, {2,3}</code> có 2 cột trùng nhau), và dựng bảng phản ví dụ cho <code>n = 6</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong bài toán <i>Ramsey trên bảng lưới (Tô màu bảng ô vuông)</i>, bốn ô nằm ở giao điểm của hai hàng <code>r₁, r₂</code> và hai cột <code>c₁, c₂</code> luôn tạo thành bốn đỉnh của một hình chữ nhật có cạnh song song với mép bảng. Bốn ô này cùng màu (gọi là <i>hình chữ nhật đơn sắc</i>) khi và chỉ khi ở cả cột <code>c₁</code> lẫn cột <code>c₂</code>, cặp vị trí hàng <code>(r₁, r₂)</code> đều được tô cùng một màu giống hệt nhau!</li>
            <li><b>Câu hỏi mở đường:</b> Có tới <code>2³ = 8</code> kiểu tô màu khác nhau cho một cột 3 ô (từ <code>Đ-Đ-Đ</code> đến <code>X-X-X</code>). Nhiều bạn vội nghĩ phải cần tới <code>8 + 1 = 9</code> cột để có 2 cột giống hệt nhau hoàn toàn — nhưng nếu thế thì <code>n = 9</code> chưa phải số nhỏ nhất!</li>
            <li><b>Chìa khóa mở bài toán:</b> Hai cột <b>không cần giống hệt cả 3 ô</b> mới tạo thành hình chữ nhật đơn sắc — chúng chỉ cần trùng màu ở <b>2 ô</b>! Chẳng hạn cột <code>(Đ, Đ, X)</code> và cột <code>(Đ, Đ, Đ)</code> vẫn ghép thành hình chữ nhật Đỏ ở hàng 1 và hàng 2!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>7</b> cột. Với <code>n = 6</code> cột, bảng gồm 6 mẫu cột có đúng một cặp ô cùng màu khác vị trí chưa chứa hình chữ nhật đơn sắc. Với <code>n = 7</code> cột, theo Dirichlet có ít nhất <code>4</code> cột chung màu chủ đạo xếp vào <code>3</code> cặp hàng, buộc có <code>2</code> cột trùng cặp hàng cùng màu.`,
        answerCalcHtml: `Có <code>${binom(3, 2)} = 3</code> cặp hàng × <code>2</code> màu = <code>6</code> loại cặp ô cùng màu trên một cột; mỗi cột <code>3</code> ô sinh ít nhất <code>1</code> cặp, nên cần <code>n = 6 + 1 = 7</code> cột.`,
        answerVerifyHtml: `Kiểm tra bảng phản ví dụ <code>3 × 6</code> gồm 3 cột có đúng 2 ô Đỏ khác vị trí và 3 cột có đúng 2 ô Xanh khác vị trí: mọi cặp hàng chỉ xuất hiện màu Đỏ 1 lần và Xanh 1 lần, không có hình chữ nhật đơn sắc.`,
        solutionHtml: `
          <p><b>Bước 1 (Xây dựng phản ví dụ tường minh chứng minh <code>n ≤ 6</code> cột chưa đủ):</b> Nếu chứng minh <code>n</code> cột chưa đủ, ta chỉ cần chỉ ra phản ví dụ ở mức lớn nhất <code>n = 6</code> (vì mọi bảng <code>3 × m</code> với <code>m &lt; 6</code> chỉ là bảng con trích từ <code>m</code> cột đầu của bảng <code>3 × 6</code>!). Xét bảng <code>3 × 6</code> được tô màu theo 6 cột (từ Hàng 1 xuống Hàng 3) như sau:</p>
          <div class="math-block">C<sub>1</sub> = (Đ, Đ, X), &nbsp;C<sub>2</sub> = (X, X, Đ), &nbsp;C<sub>3</sub> = (Đ, X, Đ), &nbsp;C<sub>4</sub> = (X, Đ, X), &nbsp;C<sub>5</sub> = (X, Đ, Đ), &nbsp;C<sub>6</sub> = (Đ, X, X)</div>
          <ul>
            <li>Ta kiểm tra toàn bộ 3 cặp hàng có thể có: ở cặp hàng <code>{1, 2}</code>, chỉ duy nhất cột <code>C<sub>1</sub></code> có hai ô Đỏ và chỉ duy nhất cột <code>C<sub>2</sub></code> có hai ô Xanh; ở cặp hàng <code>{1, 3}</code>, chỉ duy nhất <code>C<sub>3</sub></code> có hai ô Đỏ và duy nhất <code>C<sub>4</sub></code> có hai ô Xanh; ở cặp hàng <code>{2, 3}</code>, chỉ duy nhất <code>C<sub>5</sub></code> có hai ô Đỏ và duy nhất <code>C<sub>6</sub></code> có hai ô Xanh.</li>
            <li>Do đó không tồn tại bất kỳ hai cột nào có cùng màu trên cùng một cặp hàng (thậm chí cách xếp thứ tự 6 cột như trên cũng không chứa cả hình vuông nghiêng 45° đơn sắc!), tức không có 4 ô cùng màu nào lập thành hình chữ nhật!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với <code>n ≤ 6</code>, tồn tại cách tô màu không có hình chữ nhật đơn sắc, suy ra <code>n ≥ 7</code>.</p>

          <p><b>Bước 2 (Áp dụng Dirichlet tầng 1 &amp; tầng 2 để trích ra <code>4</code> cột có chung màu chủ đạo khi <code>n = 7</code>):</b> Bây giờ xét bảng <code>3 × 7</code> với một cách tô 2 màu Đỏ/Xanh bất kỳ:</p>
          <ul>
            <li><b>Dirichlet tầng 1 (trên từng cột):</b> Mỗi cột có <code>3</code> ô được tô bởi <code>2</code> màu. Vì <code>3 = 2 · 1 + 1</code>, trong mỗi cột luôn có ít nhất <code>2</code> ô mang cùng một màu (và màu còn lại tối đa <code>1</code> ô, nên màu có từ <code>2</code> ô trở lên trong cột là duy nhất!). Ta gọi màu xuất hiện ít nhất <code>2</code> lần đó là <b>màu chủ đạo</b> của cột.</li>
            <li><b>Dirichlet tầng 2 (trên <code>7</code> cột):</b> Mỗi cột trong <code>7</code> cột nhận <code>1</code> trong <code>2</code> màu chủ đạo (Đỏ hoặc Xanh). Vì <code>7 = 2 · 3 + 1</code>, tồn tại ít nhất <code>3 + 1 = 4</code> cột có <b>cùng một màu chủ đạo</b>. Không mất tính tổng quát, giả sử <code>4</code> cột đó có màu chủ đạo là <b>Đỏ</b> (tức mỗi cột trong 4 cột này đều có ít nhất 2 ô Đỏ).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trong mọi bảng <code>3 × 7</code>, luôn trích ra được ít nhất <code>4</code> cột mà mỗi cột có từ <code>2</code> ô cùng màu (giả sử Đỏ) trở lên.</p>

          <p><b>Bước 3 (Áp dụng Dirichlet tầng 3 trên <code>3</code> cặp vị trí hàng để khóa hình chữ nhật đơn sắc):</b> Xét riêng <code>4</code> cột có màu chủ đạo Đỏ vừa tìm được ở Bước 2:</p>
          <ul>
            <li>Ở mỗi cột trong <code>4</code> cột này, nếu cột nào có cả <code>3</code> ô Đỏ thì ta chỉ cần chọn lấy <code>2</code> ô Đỏ đầu tiên của nó; như vậy ở mỗi cột ta đánh dấu được đúng <code>1</code> cặp chỉ số hàng <code>{r<sub>1</sub>, r<sub>2</sub>} ⊂ {1, 2, 3}</code> gồm hai ô cùng màu Đỏ.</li>
            <li>Từ tập <code>3</code> hàng <code>{1, 2, 3}</code>, tổng số cách chọn một cặp gồm <code>2</code> hàng phân biệt chỉ có tất cả <code>${binom(3, 2)} = 3</code> kiểu cặp hàng là <code>{1, 2}</code>, <code>{1, 3}</code> và <code>{2, 3}</code> ("3 chiếc lồng").</li>
            <li>Xếp <code>4</code> cột ("4 chú thỏ") vào <code>3</code> kiểu cặp hàng, theo Nguyên lý Dirichlet bắt buộc có ít nhất <code>2</code> cột mang <b>cùng một cặp chỉ số hàng</b> <code>{r<sub>1</sub>, r<sub>2</sub>}</code>! Bốn ô nằm ở giao của hai hàng <code>r<sub>1</sub>, r<sub>2</sub></code> và hai cột đó đều mang màu Đỏ, tạo thành 4 đỉnh của một hình chữ nhật đơn sắc!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Với <code>n = 7</code> cột (và mọi <code>n ≥ 7</code>), bảng luôn chứa ít nhất một hình chữ nhật 4 đỉnh cùng màu.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử thêm bất kỳ cột thứ <code>7</code> nào vào bảng phản ví dụ <code>3 × 6</code> ở Bước 1: dù cột thứ <code>7</code> được tô theo kiểu nào trong <code>2<sup>3</sup> = 8</code> kiểu (ví dụ <code>(Đ, Đ, Đ)</code> trùng cặp hàng <code>{1, 2}</code> Đỏ với <code>C<sub>1</sub></code>, hay <code>(X, Đ, X)</code> trùng cặp hàng <code>{1, 3}</code> Xanh với <code>C<sub>4</sub></code>), nó đều lập tức khớp với ít nhất một trong 6 cột cũ để khép kín một hình chữ nhật đơn sắc! Vậy số cột nhỏ nhất cần tìm là <b>7</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Đếm hai cách số "cặp ô cùng màu" sinh ra trên từng cột — Tư duy Zarankiewicz):</b> Thay vì chia 3 tầng Dirichlet nối tiếp, ta định nghĩa một <i>nhãn đơn sắc</i> là một bộ <code>({i, j}, M)</code> gồm một cặp hàng <code>{i, j} ⊂ {1, 2, 3}</code> và một màu <code>M ∈ {Đỏ, Xanh}</code>. Tổng số nhãn đơn sắc khác nhau có thể tồn tại là:</p>
          <div class="math-block">Số loại nhãn tối đa = (Số cặp hàng) × (Số màu) = ${binom(3, 2)} × 2 = 3 × 2 = 6 &nbsp;(nhãn)</div>
          <p><b>Bước 2 (Đếm số lượng nhãn đơn sắc tối thiểu sinh ra bởi <code>n = 7</code> cột):</b></p>
          <ul>
            <li>Xét một cột bất kỳ có <code>3</code> ô: nếu cột có <code>2</code> ô màu này và <code>1</code> ô màu kia, nó sinh ra đúng <code>1</code> nhãn đơn sắc; nếu cả <code>3</code> ô cùng màu, nó sinh ra tới <code>3</code> nhãn đơn sắc. Vậy <b>mỗi cột luôn đóng góp ít nhất <code>1</code> nhãn đơn sắc</b>!</li>
            <li>Với <code>n = 7</code> cột, tổng số lượt nhãn đơn sắc được sinh ra trên toàn bảng ít nhất là <code>7 × 1 = 7</code> lượt nhãn.</li>
            <li>Vì có ít nhất <code>7</code> lượt nhãn phân bổ vào tối đa <code>6</code> loại nhãn, theo Nguyên lý Dirichlet có ít nhất một loại nhãn <code>({i, j}, M)</code> được sinh ra bởi <code>2</code> cột khác nhau, tạo thành hình chữ nhật đơn sắc màu <code>M</code>!</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép đếm Zarankiewicz giải thích trong một dòng vì sao <code>n = 6</code> vẫn né được (mỗi cột nhận đúng 1 trong 6 nhãn phân biệt như Bước 1 Cách 1) và vì sao <code>n = 6 + 1 =</code> <b>7</b> là ngưỡng nhỏ nhất tuyệt đối! (Tổng quát cho <code>k</code> màu trên bảng <code>(k + 1) × n</code>: đáp số là <code>n = k · ${binom('k + 1', 2)} + 1</code>).</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm "2 cột giống hệt nhau" (n = 9) với "2 cột trùng 1 cặp ô cùng màu" (n = 7)!</div>Đây là cái bẫy kinh điển nhất làm hơn 70% thí sinh trả lời sai thành <code>9</code> (do đếm <code>2³ = 8</code> cách tô một cột rồi lấy <code>8 + 1 = 9</code>) hoặc <code>5</code>! Nhớ rằng nếu dùng <code>9</code> cột để ép 2 cột giống hệt nhau cả 3 ô thì ta tạo ra tới <b>3 hình chữ nhật</b> chứ không chỉ 1 hình chữ nhật đơn sắc, nên <code>9</code> chỉ là một cận trên rất lỏng chứ không phải giá trị nhỏ nhất!`
      },
      exam4: {
        title: 'Đề 4 (Câu cuối Chuyên Toán & AIME): Đếm Hai Cách Trên Đồ Thị Giải Đấu Vòng Tròn',
        exam: 'Câu cuối Chuyên Toán & AIME (Đếm hai cách giải đấu)',
        twistSummary: 'Trong giải đấu vòng tròn n kỳ thủ không hòa, dù kết quả thắng thua cụ thể của từng người xáo trộn thế nào thì tổng bình phương số trận thắng LUÔN BẰNG tổng bình phương số trận thua: ∑ wᵢ² = ∑ lᵢ²!',
        statementHtml: `
          <p>Một giải cờ vua có <code>12</code> kỳ thủ thi đấu theo thể thức <b>vòng tròn một lượt</b> (mỗi cặp hai kỳ thủ gặp nhau đúng <code>1</code> ván và không có ván nào kết thúc hòa). Kết thúc giải, gọi <code>w<sub>i</sub></code> và <code>l<sub>i</sub></code> lần lượt là số ván thắng và số ván thua của kỳ thủ thứ <code>i</code> (với <code>i = 1, 2, ..., 12</code>).</p>
          <p><b>Câu hỏi:</b> Biết rằng tổng bình phương số ván thắng là <code>w<sub>1</sub><sup>2</sup> + w<sub>2</sub><sup>2</sup> + ··· + w<sub>12</sub><sup>2</sup> = 410</code>, hãy tính giá trị của tổng bình phương số ván thua <b><code>l<sub>1</sub><sup>2</sup> + l<sub>2</sub><sup>2</sup> + ··· + l<sub>12</sub><sup>2</sup></code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tổng l₁² + l₂² + ... + l₁₂² (ví dụ: 410)...',
        acceptedAnswers: ['410'],
        hints: [
          'Mỗi kỳ thủ trong <code>12</code> người đều phải đấu đúng <code>1</code> ván với <code>11</code> người còn lại và không có trận hòa, vậy tổng số trận thắng và thua của riêng kỳ thủ thứ <code>i</code> là <code>wᵢ + lᵢ = 11</code>!',
          'Xét hiệu hai bình phương của từng kỳ thủ: <code>wᵢ² − lᵢ² = (wᵢ − lᵢ)(wᵢ + lᵢ) = 11(wᵢ − lᵢ)</code>. Hãy cộng đẳng thức này cho tất cả <code>12</code> kỳ thủ!',
          'Đếm hai cách tổng số ván đấu toàn giải: mỗi ván đấu tạo ra đúng <code>1</code> trận thắng cho người này và <code>1</code> trận thua cho người kia, nên tổng số trận thắng toàn giải <code>∑ wᵢ</code> và tổng số trận thua toàn giải <code>∑ lᵢ</code> có quan hệ gì?'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Kết hợp hai bất biến của giải đấu vòng tròn không hòa: (1) Mỗi kỳ thủ đấu <code>11</code> ván nên <code>wᵢ + lᵢ = 11</code>; (2) Mỗi ván có 1 người thắng và 1 người thua nên <code>∑ wᵢ = ∑ lᵢ</code>. Từ đó tính hiệu <code>∑ (wᵢ² − lᵢ²)</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Phương pháp Đếm hai cách (Double Counting)</i> là nghệ thuật đếm cùng một tập hợp đối tượng theo hai góc nhìn khác nhau (ví dụ đếm tổng theo từng hàng rồi đếm tổng theo từng cột) để thiết lập một đẳng thức bất biến. Trong <i>Đồ thị giải đấu (Tournament Graph)</i> gồm <code>n</code> kỳ thủ đấu vòng tròn một lượt không hòa, tổng số ván đấu toàn giải là <code>${binom('n', 2)} = n(n − 1)/2</code>; mỗi kỳ thủ đấu đúng <code>n − 1</code> ván nên bậc ra cộng bậc vào <code>wᵢ + lᵢ = n − 1</code>, và mỗi ván sinh 1 thắng + 1 thua nên <code>∑ wᵢ = ∑ lᵢ</code>!</li>
            <li><b>Câu hỏi mở đường:</b> Đề bài chỉ cho duy nhất một con số <code>∑ wᵢ² = 410</code> mà không hề cho biết từng kỳ thủ thắng bao nhiêu ván (có hàng chục kịch bản giải đấu khác nhau cùng có <code>∑ wᵢ² = 410</code>!). Điều đó chứng tỏ <code>∑ lᵢ²</code> phải xác định duy nhất từ <code>∑ wᵢ²</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Khai triển <code>lᵢ² = (11 − wᵢ)² = 121 − 22wᵢ + wᵢ²</code> (hoặc xét hiệu <code>wᵢ² − lᵢ² = 11(wᵢ − lᵢ)</code>), khi lấy tổng trên cả 12 kỳ thủ thì phần bậc nhất triệt tiêu sạch sẽ nhờ bất biến Đếm hai cách!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>410</b>. Mỗi kỳ thủ đấu <code>11</code> ván không hòa nên <code>w<sub>i</sub> + l<sub>i</sub> = 11</code>, suy ra <code>w<sub>i</sub><sup>2</sup> − l<sub>i</sub><sup>2</sup> = 11(w<sub>i</sub> − l<sub>i</sub>)</code>. Cộng trên <code>12</code> kỳ thủ với bất biến tổng thắng bằng tổng thua (<code>66</code> ván), ta được tổng bình phương số ván thua bằng <code>410</code>.`,
        answerCalcHtml: `Từ <code>l<sub>i</sub> = 11 − w<sub>i</sub></code> và <code>∑ w<sub>i</sub> = ${binom(12, 2)} = 66</code>: <code>∑ l<sub>i</sub><sup>2</sup> = 12 · 121 − 22 · 66 + ∑ w<sub>i</sub><sup>2</sup> = 1452 − 1452 + 410 = 410</code>.`,
        answerVerifyHtml: `Kiểm chứng trên giải đấu hợp lệ có dãy thắng <code>w = (2, 3, 4, 4, 4, 6, 6, 6, 7, 8, 8, 8)</code> (tổng <code>66</code>, <code>∑ w<sub>i</sub><sup>2</sup> = 410</code>): dãy thua <code>l = (9, 8, 7, 7, 7, 5, 5, 5, 4, 3, 3, 3)</code> cũng có <code>∑ l<sub>i</sub><sup>2</sup> = 410</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập bất biến bậc của từng kỳ thủ <code>w<sub>i</sub> + l<sub>i</sub> = 11</code>):</b> Giải cờ vua có <code>12</code> kỳ thủ thi đấu vòng tròn một lượt, nghĩa là mỗi kỳ thủ thứ <code>i</code> (<code>i ∈ {1, 2, ..., 12}</code>) thi đấu đúng <code>1</code> ván với từng người trong <code>12 − 1 = 11</code> kỳ thủ còn lại:</p>
          <ul>
            <li>Vì không có bất kỳ ván đấu nào kết thúc hòa, mỗi ván của kỳ thủ thứ <code>i</code> chỉ kết thúc bằng thắng hoặc thua.</li>
            <li>Do đó tổng số ván thắng và số ván thua của kỳ thủ thứ <code>i</code> luôn bằng tổng số ván người đó đã đấu: <code>w<sub>i</sub> + l<sub>i</sub> = 11</code> với mọi <code>i = 1, 2, ..., 12</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với mọi kỳ thủ <code>i ∈ {1..12}</code>, ta luôn có đẳng thức <code>w<sub>i</sub> + l<sub>i</sub> = 11</code> (hay <code>l<sub>i</sub> = 11 − w<sub>i</sub></code>).</p>

          <p><b>Bước 2 (Đếm hai cách tổng số ván đấu để chứng minh <code>∑ w<sub>i</sub> = ∑ l<sub>i</sub> = 66</code>):</b> Ta đếm tổng số kết quả thắng – thua trên toàn bộ giải đấu theo hai góc nhìn:</p>
          <ul>
            <li>Góc nhìn theo từng cặp đấu: số cặp kỳ thủ phân biệt chọn ra từ <code>12</code> người là <code>${binom(12, 2)} = ${frac('12 · 11', '2')} = 66</code> ván đấu.</li>
            <li>Mỗi ván đấu không hòa luôn trao đúng <code>1</code> trận thắng cho người chiến thắng và đúng <code>1</code> trận thua cho người thất bại. Cộng trên toàn bộ <code>66</code> ván đấu, cả tổng số trận thắng lẫn tổng số trận thua của <code>12</code> kỳ thủ đều bằng đúng tổng số ván: <code>w<sub>1</sub> + w<sub>2</sub> + ··· + w<sub>12</sub> = l<sub>1</sub> + l<sub>2</sub> + ··· + l<sub>12</sub> = 66</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hai tổng bậc nhất luôn bằng nhau tuyệt đối: <code>∑ w<sub>i</sub> = ∑ l<sub>i</sub> = 66</code>.</p>

          <p><b>Bước 3 (Xét hiệu hai tổng bình phương và rút ra kết quả):</b> Sử dụng hằng đẳng thức hiệu hai bình phương <code>w<sub>i</sub><sup>2</sup> − l<sub>i</sub><sup>2</sup> = (w<sub>i</sub> + l<sub>i</sub>)(w<sub>i</sub> − l<sub>i</sub>) = 11(w<sub>i</sub> − l<sub>i</sub>)</code> cho từng kỳ thủ <code>i = 1..12</code> rồi cộng vế theo vế cả <code>12</code> đẳng thức:</p>
          <div class="math-block">(w<sub>1</sub><sup>2</sup> + ··· + w<sub>12</sub><sup>2</sup>) − (l<sub>1</sub><sup>2</sup> + ··· + l<sub>12</sub><sup>2</sup>) = 11 · [(w<sub>1</sub> + ··· + w<sub>12</sub>) − (l<sub>1</sub> + ··· + l<sub>12</sub>)] = 11 · (66 − 66) = 0</div>
          <ul>
            <li>Từ hiệu hai tổng bằng <code>0</code>, suy ra <code>l<sub>1</sub><sup>2</sup> + l<sub>2</sub><sup>2</sup> + ··· + l<sub>12</sub><sup>2</sup> = w<sub>1</sub><sup>2</sup> + w<sub>2</sub><sup>2</sup> + ··· + w<sub>12</sub><sup>2</sup> = 410</code>!</li>
            <li>(Hoặc khai triển trực tiếp <code>∑ l<sub>i</sub><sup>2</sup> = ∑ (11 − w<sub>i</sub>)<sup>2</sup> = ∑ (121 − 22w<sub>i</sub> + w<sub>i</sub><sup>2</sup>) = 12 · 121 − 22 · 66 + 410 = 1452 − 1452 + 410 = 410</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tổng bình phương số ván thua luôn bằng đúng tổng bình phương số ván thắng và bằng <code>410</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng rằng con số <code>410</code> thực sự tồn tại trong một giải đấu cờ vua <code>12</code> người hợp lệ (thỏa định lý Landau <code>w<sub>1</sub> + ··· + w<sub>k</sub> ≥ ${binom('k', 2)}</code> với mọi <code>k = 1..12</code>), xét giải đấu có dãy số trận thắng là <code>w = (2, 3, 4, 4, 4, 6, 6, 6, 7, 8, 8, 8)</code>: tổng số trận thắng là <code>2 + 3 + 12 + 18 + 7 + 24 = 66</code> ván, và tổng bình phương thắng là <code>4 + 9 + 3 · 16 + 3 · 36 + 49 + 3 · 64 = 13 + 48 + 108 + 49 + 192 = 410</code>. Khi đó dãy số trận thua tương ứng <code>l<sub>i</sub> = 11 − w<sub>i</sub></code> là <code>l = (9, 8, 7, 7, 7, 5, 5, 5, 4, 3, 3, 3)</code> có tổng bình phương thua bằng <code>81 + 64 + 3 · 49 + 3 · 25 + 16 + 3 · 9 = 145 + 147 + 75 + 16 + 27 = 410</code> (khớp tuyệt đối!). Vậy đáp số là <b>410</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Góc nhìn Lý thuyết Đồ thị có hướng — Phân loại mọi bộ ba kỳ thủ thành 2 cấu trúc):</b> Biểu diễn giải đấu bằng đồ thị đầy đủ có hướng <code>12</code> đỉnh (cung <code>A → B</code> nghĩa là <code>A</code> thắng <code>B</code>). Xét một bộ ba kỳ thủ bất kỳ <code>{A, B, C}</code> (toàn giải có <code>${binom(12, 3)} = 220</code> bộ ba): giữa 3 người này chỉ có thể xảy ra đúng <code>1</code> trong <code>2</code> kịch bản:</p>
          <ul>
            <li><b>Tam giác vòng (3-cycle):</b> <code>A → B → C → A</code> (mỗi người thắng 1, thua 1 trong nội bộ nhóm 3 người: không có ai thắng cả 2, cũng không có ai thua cả 2).</li>
            <li><b>Tam giác bắc cầu (Transitive triple):</b> có đúng <code>1</code> người "bá chủ" thắng cả 2 người kia, và có đúng <code>1</code> người thua cả 2 người kia!</li>
          </ul>
          <p><b>Bước 2 (Đếm hai cách tổng số Tam giác bắc cầu <code>T</code> của giải đấu):</b></p>
          <div class="math-block">T = ∑ ${binom('w<sub>i</sub>', 2)} = ∑ ${frac('w<sub>i</sub>(w<sub>i</sub> − 1)', '2')} &nbsp;&nbsp;và&nbsp;&nbsp; T = ∑ ${binom('l<sub>i</sub>', 2)} = ∑ ${frac('l<sub>i</sub>(l<sub>i</sub> − 1)', '2')}</div>
          <ul>
            <li>Thật vậy: kỳ thủ <code>i</code> đóng vai người thắng cả 2 trong đúng <code>${binom('w<sub>i</sub>', 2)}</code> bộ ba (chọn 2 bại tướng từ <code>w<sub>i</sub></code> người mà <code>i</code> đã thắng), và đóng vai người thua cả 2 trong đúng <code>${binom('l<sub>i</sub>', 2)}</code> bộ ba!</li>
            <li>Cho hai cách đếm bằng nhau: <code>∑ w<sub>i</sub>(w<sub>i</sub> − 1) = ∑ l<sub>i</sub>(l<sub>i</sub> − 1) ⇔ ∑ w<sub>i</sub><sup>2</sup> − ∑ w<sub>i</sub> = ∑ l<sub>i</sub><sup>2</sup> − ∑ l<sub>i</sub></code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>∑ w<sub>i</sub> = ∑ l<sub>i</sub> = 66</code> nên suy ra ngay <code>∑ l<sub>i</sub><sup>2</sup> = ∑ w<sub>i</sub><sup>2</sup> =</code> <b>410</b>! Hơn thế nữa, công thức này còn cho biết thêm giải đấu có đúng <code>T = ${frac('410 − 66', '2')} = 172</code> bộ ba bắc cầu và <code>220 − 172 = 48</code> bộ ba thắng vòng tròn <code>A → B → C → A</code>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy ngộ nhận lũy thừa bậc ba: Tưởng rằng ∑ wᵢ³ cũng luôn bằng ∑ lᵢ³!</div>Đẳng thức kỳ diệu <code>∑ wᵢ² = ∑ lᵢ²</code> đúng với <b>mọi</b> giải đấu không hòa, khiến nhiều bạn ngộ nhận với bậc 3 cũng có <code>∑ wᵢ³ = ∑ lᵢ³</code>! Thực tế điều đó <b>SAI</b> ở bậc 3: thử với giải 3 người mà kỳ thủ 1 thắng cả 2, kỳ thủ 2 thắng 3 (<code>w = (2, 1, 0)</code> nhưng <code>l = (0, 1, 2)</code> thì vô tình bằng do đối xứng, còn với 4 người có <code>w = (3, 1, 1, 1)</code> và <code>l = (0, 2, 2, 2)</code>: ta thấy <code>∑ wᵢ² = 9 + 3 = 12 = 0 + 12 = ∑ lᵢ²</code> vẫn bằng nhau, nhưng <code>∑ wᵢ³ = 27 + 3 = 30 ≠ 24 = ∑ lᵢ³</code>!). Bất biến chỉ bảo toàn ở bậc 1 và bậc 2!`
      }
    },

    // ========================================================================
    // ID 423 — ĐỒ THỊ BFS TÌM ĐƯỜNG NGẮN NHẤT & QUY HOẠCH ĐỘNG (0/1 KNAPSACK & LIS)
    // ========================================================================
    {
      id: 423,
      code: 'L9 • CĐ 23',
      grade: 9,
      gradeLabel: 'Lớp 9',
      domain: 'cs',
      curriculumRank: 16.5,
      traditions: ['cs_intl', 'vn', 'us'],
      stars: 4,
      exam: 'Đề Vào 10 Chuyên Tin & Tin học Trẻ B (BFS Mê cung)',
      topic: 'Đồ thị BFS tìm đường ngắn nhất & Quy hoạch động (0/1 Knapsack & LIS)',
      shortTitle: 'Loang BFS Mê Cung & Quy Hoạch Động Cái Túi / LIS',
      title: 'Lớp 9 – Chuyên đề 423 (Chuyên Tin & Thuật toán): Tìm Đường Ngắn Nhất Loang BFS, Quy Hoạch Động Cái Túi 0/1, Dãy Con Tăng LIS & Đổi Xu',
      vizId: 'g9_bfs_dp_knapsack',
      vizTitle: 'Mặt Sóng Loang BFS Hàng Đợi Queue & Bảng Trạng Thái Quy Hoạch Động DP',
      vizGuideHtml: 'Bấm chạy mô phỏng sóng loang BFS từng lớp <code>d = 0, 1, ..., 13</code> từ ô <code>(1, 1)</code> luồn qua hai khe hở <code>(4, 2)</code> và <code>(1, 4)</code> để về đích <code>(4, 5)</code>.',
      statementHtml: `
        <p>Cho một mê cung dạng bảng lưới gồm <code>4</code> hàng và <code>5</code> cột (đánh số hàng từ <code>1</code> đến <code>4</code> từ trên xuống dưới, cột từ <code>1</code> đến <code>5</code> từ trái sang phải). Robot xuất phát từ ô <code>(1, 1)</code> và cần đi tới ô đích <code>(4, 5)</code>; mỗi bước đi chỉ được phép di chuyển sang một ô kề cạnh (lên, xuống, trái, phải) nằm trong bảng và không bị tường chặn.</p>
        <p>Biết trong bảng có đúng <code>6</code> ô tường bị chặn tại <code>(1, 2), (2, 2), (3, 2)</code> và <code>(2, 4), (3, 4), (4, 4)</code>.</p>
        <p><b>Câu hỏi:</b> Tìm <b>số bước đi ngắn nhất</b> theo thuật toán tìm kiếm theo chiều rộng (BFS) để Robot đi từ <code>(1, 1)</code> đến <code>(4, 5)</code>.</p>
      `,
      answerPlaceholder: 'Nhập số bước đi ngắn nhất (ví dụ: 13)...',
      acceptedAnswers: ['13', '13 bước', '13 buoc'],
      hints: [
        'Hãy vẽ nhanh sơ đồ bảng lưới <code>4 × 5</code> và tô đen 6 ô tường: cột 2 bị chặn ở các hàng <code>1, 2, 3</code> (chỉ chừa đúng khe hở <code>(4, 2)</code>!), còn cột 4 bị chặn ở các hàng <code>2, 3, 4</code> (chỉ chừa đúng khe hở <code>(1, 4)</code>!).',
        'Khởi tạo hàng đợi BFS tại ô xuất phát <code>(1, 1)</code> với số bước <code>d[1][1] = 0</code>, rồi đánh số sóng loang lần lượt <code>d = 1, 2, 3, ...</code> cho các ô trống kề cạnh chưa thăm!',
        'Cẩn thận phân biệt giữa <b>số ô đi qua</b> trên hành trình (gồm cả ô đầu và ô cuối là <code>14</code> ô) với <b>số bước di chuyển</b> (<code>14 − 1 = 13</code> bước)!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Vẽ lưới <code>4 × 5</code> đánh dấu hai bức tường chắn ở cột 2 (chỉ hở <code>(4, 2)</code>) và cột 4 (chỉ hở <code>(1, 4)</code>), chạy sóng loang BFS từ <code>d[1][1] = 0</code> tới <code>d[4][5]</code> (chú ý đếm số bước chứ không đếm số ô)!',
      thinkingHtml: `
        <ul>
          <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Tìm kiếm theo chiều rộng (BFS — Breadth-First Search)</i>, còn gọi là <i>thuật toán loang</i>, là thuật toán duyệt đồ thị theo từng lớp sóng đồng tâm giống như thả viên sỏi xuống mặt hồ: từ ô gốc ở mức <code>d = 0</code>, thuật toán dùng một <i>Hàng đợi (Queue — vào trước ra trước FIFO)</i> để thăm hết mọi ô cách gốc <code>1</code> bước, rồi mới thăm mọi ô cách gốc <code>2</code> bước... Nhờ tính chất tăng dần từng mức <code>0, 1, 2, ...</code>, thời điểm đầu tiên sóng BFS chạm tới đích luôn cho <b>độ dài đường đi ngắn nhất</b> trên đồ thị không trọng số!</li>
          <li><b>Câu hỏi mở đường:</b> Nếu không có tường chắn, khoảng cách Manhattan ngắn nhất từ <code>(1, 1)</code> đến <code>(4, 5)</code> chỉ là <code>|4 − 1| + |5 − 1| = 3 + 4 = 7</code> bước (luôn đi xuống hoặc sang phải). Nhưng hai bức tường ở cột 2 và cột 4 đã ép Robot phải đi ngược lên trên!</li>
          <li><b>Chìa khóa mở bài toán:</b> Cột 2 chỉ còn duy nhất cổng mở <code>(4, 2)</code> ở đáy, còn cột 4 chỉ còn duy nhất cổng mở <code>(1, 4)</code> ở đỉnh — tạo thành hành lang hình chữ Z buộc sóng BFS phải uốn lượn qua toàn bộ 14 ô trống!</li>
        </ul>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy kinh điển Chuyên Tin: Đếm số Ô trên đường đi (14 ô) thay vì số BƯỚC di chuyển (13 bước) hoặc dùng nhầm Manhattan 7 bước!</div>Lỗi kinh điển nhất khi làm trắc nghiệm / lập trình BFS mê cung là khởi tạo <code>d[1][1] = 1</code> rồi quên trừ <code>1</code> ở đích nên in ra <code>14</code> (đó là số ô vuông Robot đặt chân lên, kể cả ô xuất phát <code>(1, 1)</code> khi chưa bước bước nào!). Luôn ghi nhớ: đứng yên tại ô xuất phát tốn <code>d[1][1] = 0</code> bước; đi qua <code>k</code> ô liên tiếp tốn đúng <code>k − 1</code> bước!`,
      mindsetHtml: `
        <p>• <b>Định lý Tối ưu Sóng Loang BFS &amp; Độ phức tạp Tuyến tính:</b> Trên mọi bảng lưới <code>R × C</code> có vật cản với chi phí mỗi bước bằng <code>1</code>, BFS luôn duy trì bất biến hai mức trong Hàng đợi Queue (tại mọi thời điểm Queue chỉ chứa tối đa các đỉnh mức <code>d</code> và <code>d + 1</code>), giải bài toán đường đi ngắn nhất trong thời gian tối ưu <code>O(R · C)</code> (nhanh hơn Dijkstra <code>O(R · C log(R · C))</code>)!</p>
        <p>• <b>Liên hệ Hệ thống Định vị &amp; AI Game:</b> BFS và mở rộng có hàm ước lượng A* là lõi thuật toán tìm đường của robot hút bụi tự hành LiDAR, mạch in PCB tự động và nhân vật NPC trong trò chơi điện tử.</p>
      `,
      finalAnswerHtml: `Đáp số chính thức: <b>13</b> bước. Khởi tạo sóng loang BFS tại <code>d[1][1] = 0</code>, Robot đi xuống cột 1 tới cổng hở duy nhất của cột 2 tại <code>d[4][2] = 4</code>, đi ngược lên cột 3 qua cổng hở duy nhất của cột 4 tại <code>d[1][4] = 9</code>, rồi đi xuống cột 5 chạm đích tại <code>d[4][5] = 13</code>.`,
      answerCalcHtml: `Cộng khoảng cách Manhattan qua hai nút cổ chai bắt buộc <code>U(4, 2)</code> và <code>V(1, 4)</code>: <code>d = (|4 − 1| + |2 − 1|) + (|1 − 4| + |4 − 2|) + (|4 − 1| + |5 − 4|) = 4 + 5 + 4 = 13</code> bước.`,
      answerVerifyHtml: `Kiểm chứng trên đồ thị lưới: bảng có <code>4 × 5 − 6 = 14</code> ô trống nối thành đúng một dây đơn duy nhất từ <code>(1, 1)</code> đến <code>(4, 5)</code> gồm <code>14 − 1 = 13</code> cạnh.`,
      solutions: [
        {
          tab: 'Cách 1: Mô phỏng Sóng Loang BFS ★',
          title: 'Thực thi chuẩn xác Hàng đợi Queue và ma trận khoảng cách d[r][c] của thuật toán BFS',
          bodyHtml: `
            <p><b>Bước 1 (Dựng bản đồ lưới <code>4 × 5</code> và khởi tạo trạng thái Hàng đợi BFS):</b> Đánh dấu <code>#</code> là <code>6</code> ô tường bị chặn gồm <code>(1, 2), (2, 2), (3, 2)</code> ở cột 2 và <code>(2, 4), (3, 4), (4, 4)</code> ở cột 4; các ô còn lại là ô trống (tổng cộng <code>20 − 6 = 14</code> ô trống). Khởi tạo ma trận khoảng cách <code>d[r][c] = −1</code> (chưa thăm) cho mọi ô trống, gán điểm xuất phát <code>d[1][1] = 0</code> và đẩy <code>(1, 1)</code> vào Hàng đợi <code>Queue</code>:</p>
            <div class="math-block">Hàng 1: [ 0 ] [ # ] [ 8 ] [ 9 ] [10]<br/>Hàng 2: [ 1 ] [ # ] [ 7 ] [ # ] [11]<br/>Hàng 3: [ 2 ] [ # ] [ 6 ] [ # ] [12]<br/>Hàng 4: [ 3 ] [ 4 ] [ 5 ] [ # ] [13]</div>
            <p>✅ <b>Chốt Bước 1:</b> Tại thời điểm bắt đầu, <code>Queue = [(1, 1)]</code> với khoảng cách gốc <code>d[1][1] = 0</code>.</p>

            <p><b>Bước 2 (Lan truyền sóng BFS chặng đầu từ cột 1 xuyên qua khe hở cột 2 sang cột 3):</b> Lấy lần lượt đỉnh đầu khỏi <code>Queue</code> và xét 4 hướng kề cạnh <code>(r ± 1, c)</code>, <code>(r, c ± 1)</code> hợp lệ chưa thăm:</p>
            <ul>
              <li>Từ <code>(1, 1)</code> [<code>d = 0</code>]: bên phải <code>(1, 2)</code> là tường <code>#</code>, chỉ xuống được <code>(2, 1)</code> ⇒ gán <code>d[2][1] = 1</code>.</li>
              <li>Từ <code>(2, 1)</code> [<code>d = 1</code>]: bên phải <code>(2, 2)</code> là tường <code>#</code>, xuống <code>(3, 1)</code> ⇒ gán <code>d[3][1] = 2</code>.</li>
              <li>Từ <code>(3, 1)</code> [<code>d = 2</code>]: bên phải <code>(3, 2)</code> là tường <code>#</code>, xuống <code>(4, 1)</code> ⇒ gán <code>d[4][1] = 3</code>.</li>
              <li>Từ <code>(4, 1)</code> [<code>d = 3</code>]: sang phải xuyên qua khe hở duy nhất của bức tường thứ nhất tại <code>(4, 2)</code> ⇒ gán <code>d[4][2] = 4</code>, tiếp tục sang phải tới <code>(4, 3)</code> ⇒ gán <code>d[4][3] = 5</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Sóng BFS vượt qua bức tường cột 2 và chạm chân cột 3 tại <code>d[4][3] = 5</code>.</p>

            <p><b>Bước 3 (Lan truyền sóng BFS ngược lên cột 3, vượt khe hở cột 4 và đổ xuống đích cột 5):</b> Tiếp tục loang từ <code>(4, 3)</code> [<code>d = 5</code>]:</p>
            <ul>
              <li>Bên phải <code>(4, 4)</code> là tường <code>#</code>, sóng buộc phải đi ngược lên dọc cột 3: <code>d[3][3] = 6 → d[2][3] = 7 → d[1][3] = 8</code> (vì cả <code>(3, 4)</code> và <code>(2, 4)</code> đều bị tường chặn).</li>
              <li>Tại đỉnh cột 3 là <code>(1, 3)</code> [<code>d = 8</code>]: sóng xuyên qua khe hở duy nhất của bức tường thứ hai tại <code>(1, 4)</code> ⇒ gán <code>d[1][4] = 9</code>, rồi sang phải tới đỉnh cột 5 tại <code>(1, 5)</code> ⇒ gán <code>d[1][5] = 10</code>.</li>
              <li>Từ <code>(1, 5)</code> [<code>d = 10</code>], sóng đổ thẳng xuống dọc cột 5: <code>d[2][5] = 11 → d[3][5] = 12 → d[4][5] = 13</code> (chạm đích!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 3:</b> Theo định lý đường đi ngắn nhất của BFS, khoảng cách ngắn nhất tới đích là <code>d[4][5] = 13</code> bước.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Truy vết ngược hành trình từ đích về gốc theo quy tắc <code>d = 13 → 12 → ··· → 0</code>: <code>(1,1) → (2,1) → (3,1) → (4,1) → (4,2) → (4,3) → (3,3) → (2,3) → (1,3) → (1,4) → (1,5) → (2,5) → (3,5) → (4,5)</code>. Kiểm tra từng bước chuyển tiếp: không có ô nào trùng với 6 ô tường <code>{(1,2), (2,2), (3,2), (2,4), (3,4), (4,4)}</code>, mọi cặp ô liên tiếp đều chung cạnh, và dãy gồm <code>14</code> ô tương ứng chính xác <code>14 − 1 =</code> <b>13</b> bước đi.</p>
          `
        },
        {
          tab: 'Cách 2: Cắt đồ thị qua Nút cổ chai',
          title: 'Phân rã bài toán tại hai cổng hẹp bắt buộc U(4, 2) và V(1, 4) kết hợp khoảng cách Manhattan',
          bodyHtml: `
            <p><b>Bước 1 (Xác định hai đỉnh khớp / nút cổ chai chia cắt toàn bộ mê cung):</b> Quan sát cột 2 gồm 4 ô nhưng đã có 3 ô tường <code>(1, 2), (2, 2), (3, 2)</code>, chỉ còn duy nhất ô trống <code>U = (4, 2)</code> ngăn cách vùng cột 1 với phần bên phải. Tương tự, cột 4 có 3 ô tường <code>(2, 4), (3, 4), (4, 4)</code>, chỉ còn duy nhất ô trống <code>V = (1, 4)</code> ngăn cách cột 1..3 với cột 5!</p>
            <p><b>Bước 2 (Tính tổng khoảng cách Manhattan trên 3 chặng không còn vật cản):</b> Vì mọi đường đi từ <code>S(1, 1)</code> tới <code>G(4, 5)</code> bắt buộc phải đi qua <code>U(4, 2)</code> trước rồi mới qua <code>V(1, 4)</code>, và trong từng dải hình chữ nhật nối <code>S → U</code>, <code>U → V</code>, <code>V → G</code> không còn bức tường nào cản đường đơn điệu, khoảng cách ngắn nhất mỗi chặng bằng đúng khoảng cách Manhattan <code>|r<sub>1</sub> − r<sub>2</sub>| + |c<sub>1</sub> − c<sub>2</sub>|</code>:</p>
            <div class="math-block">d(S, G) = d(S, U) + d(U, V) + d(V, G)<br/>= (|4 − 1| + |2 − 1|) + (|1 − 4| + |4 − 2|) + (|4 − 1| + |5 − 4|) = 4 + 5 + 4 = 13</div>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ bằng 3 phép trừ tọa độ không cần vẽ hết toàn bộ 20 ô, phương pháp nút cổ chai cho ngay đáp số <b>13</b> bước, khớp 100% với ma trận loang BFS!</p>
          `
        },
        {
          tab: 'Cách 3: Bậc Đồ thị Cây & BFS Hai Chiều',
          title: 'Chứng minh đồ thị 14 ô trống là Cây đường thẳng P₁₄ và kiểm chứng bằng Bidirectional BFS',
          bodyHtml: `
            <p><b>Bước 1 (Biểu diễn mê cung thành đồ thị vô hướng <code>G = (V, E)</code> và xét bậc từng đỉnh):</b> Tập đỉnh <code>V</code> gồm <code>4 × 5 − 6 = 14</code> ô trống; hai đỉnh nối cạnh nếu hai ô kề nhau. Kiểm tra số ô trống kề cạnh (bậc) của toàn bộ 14 đỉnh: hai đỉnh đầu – cuối <code>(1, 1)</code> và <code>(4, 5)</code> đều chỉ có đúng <code>1</code> ô trống kề bên (bậc <code>1</code>), còn tất cả <code>12</code> ô trống còn lại mỗi ô đều có đúng <code>2</code> ô trống kề bên (bậc <code>2</code>)!</p>
            <div class="math-block">|V| = 14, &nbsp;&nbsp;|E| = ${frac('1 + 1 + 12 × 2', '2')} = ${frac('26', '2')} = 13 &nbsp;(cạnh)</div>
            <p><b>Bước 2 (Kết luận cấu trúc Cây đường đi duy nhất &amp; Loang BFS hai đầu gặp nhau):</b></p>
            <ul>
              <li>Một đồ thị liên thông có <code>14</code> đỉnh, <code>13</code> cạnh với hai đỉnh bậc <code>1</code> và mười hai đỉnh bậc <code>2</code> chính là <b>đồ thị đường thẳng duy nhất <code>P<sub>14</sub></code></b>! Do đó chỉ tồn tại duy nhất một đường đi đơn nối <code>(1, 1)</code> tới <code>(4, 5)</code> và nó đi qua toàn bộ <code>13</code> cạnh!</li>
              <li>Nếu chạy <i>BFS hai chiều (Bidirectional BFS)</i> cùng lúc từ <code>S(1, 1)</code> và <code>G(4, 5)</code>: sau <code>6</code> bước sóng xuôi tới <code>(3, 3)</code>, sóng ngược từ đích cũng tới <code>(2, 3)</code> sau <code>6</code> bước; hai mặt sóng chạm nhau qua cạnh <code>(3, 3) — (2, 3)</code> cho tổng <code>6 + 1 + 6 = 13</code> bước!</li>
            </ul>
            <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả lý thuyết bậc đồ thị cây lẫn BFS hai chiều đều xác nhận tuyệt đối độ dài đường đi ngắn nhất là <b>13</b> bước!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Đề Chuyên Tin): Quy Hoạch Động Cái Túi 0/1 (0/1 Knapsack) Đánh Bại Bẫy Tham Lam',
        exam: 'Đề Chuyên Tin (0/1 Knapsack vs Bẫy Tham lam)',
        twistSummary: 'Món A(6 kg, 33 điểm) có cả giá trị lẫn đơn giá 5.5 điểm/kg cao nhất, nhưng nếu tham lam nhặt A trước thì phần dư 4 kg chỉ nhét vừa D(3 kg, 12 điểm) được 45 điểm — thua cặp B + C (5 + 5 = 10 kg) đạt tới 49 điểm!',
        statementHtml: `
          <p>Một chiếc ba-lô có sức chứa khối lượng tối đa là <code>W = 10 kg</code>. Trong kho có <code>4</code> món đồ quý (mỗi món chỉ có duy nhất <code>1</code> chiếc — hoặc chọn nguyên chiếc, hoặc bỏ lại, không được cắt nhỏ) với thông số <code>(khối lượng, giá trị)</code> như sau:</p>
          <div class="math-block">A(6 kg, 33 điểm), &nbsp;&nbsp;B(5 kg, 25 điểm), &nbsp;&nbsp;C(5 kg, 24 điểm), &nbsp;&nbsp;D(3 kg, 12 điểm)</div>
          <p><b>Câu hỏi:</b> Tìm <b>tổng giá trị lớn nhất</b> của các món đồ có thể xếp vào ba-lô sao cho tổng khối lượng không vượt quá <code>10 kg</code>.</p>
        `,
        answerPlaceholder: 'Nhập tổng giá trị lớn nhất (ví dụ: 49)...',
        acceptedAnswers: ['49', '49 điểm', '49 diem'],
        hints: [
          'Coi chừng bẫy Tham lam (Greedy)! Tính thử đơn giá mỗi kg: món <code>A</code> đạt <code>33/6 = 5.5</code> điểm/kg cao nhất, nhưng nếu chọn <code>A (6 kg)</code> thì ba-lô chỉ còn trống <code>4 kg</code>!',
          'Hãy lập mảng Quy hoạch động 1 chiều <code>dp[w]</code> là tổng giá trị lớn nhất đạt được với sức chứa tối đa <code>w</code> (<code>w = 0..10</code>), duyệt từng món đồ và cập nhật <code>w</code> <b>ngược từ 10 về khối lượng món đó</b>!',
          'So sánh hai phương án tốt nhất tại <code>w = 10</code>: phương án có chứa <code>A</code> là <code>{A, D}</code> (<code>9 kg → 33 + 12 = 45</code> điểm) với phương án không chứa <code>A</code> là <code>{B, C}</code> (<code>10 kg → 25 + 24 = 49</code> điểm)!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đừng bốc tham lam món <code>A(6 kg, 33 điểm)</code> đầu tiên! Lập bảng Quy hoạch động Cái túi 0/1 <code>dp[w] = max(dp[w], dp[w − wᵢ] + vᵢ)</code> (duyệt ngược <code>w</code> từ <code>10</code> xuống <code>wᵢ</code>) để tìm giá trị cực đại tại <code>dp[10]</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Bài toán Cái túi 0/1 (0/1 Knapsack)</i> gọi là "0/1" vì với mỗi món đồ thứ <code>i</code>, ta chỉ có hai quyết định nhị phân: <code>0</code> (không chọn) hoặc <code>1</code> (chọn nguyên chiếc, không được bẻ nhỏ như Cái túi phân số). <i>Quy hoạch động (Dynamic Programming — DP)</i> giải quyết bài toán bằng cách chia thành các bài toán con nhỏ hơn <code>dp[w]</code> (giá trị lớn nhất khi túi có sức chứa <code>w</code> kg) và lưu lại kết quả tối ưu của mọi mức cân nặng trung gian để không bao giờ bị lừa bởi quyết định tham lam ngắn hạn!</li>
            <li><b>Câu hỏi mở đường:</b> Tại sao thuật toán Tham lam theo đơn giá <code>vᵢ / wᵢ</code> thất bại ở bài Cái túi 0/1? Vì món <code>A</code> tuy có đơn giá <code>5.5</code> điểm/kg cao nhất nhưng chiếm <code>6 kg</code> "lỡ cỡ", để lại khoảng trống thừa <code>1 kg</code> không tận dụng hết khi ghép với <code>D (3 kg)</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Công thức chuyển trạng thái Bellman <code>dp[w] = max(dp[w], dp[w − wᵢ] + vᵢ)</code> duyệt <code>w</code> từ <code>W = 10</code> lùi về <code>wᵢ</code> đảm bảo mỗi món chỉ dùng tối đa 1 lần và tìm thấy tổ hợp lấp đầy khít <code>10 kg</code>!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>49</b> điểm. Áp dụng Quy hoạch động Cái túi 0/1 trên <code>dp[0..10]</code>, phương án tối ưu là chọn hai món <code>B(5 kg, 25 điểm)</code> và <code>C(5 kg, 24 điểm)</code> vừa khít sức chứa <code>10 kg</code>, đạt tổng giá trị <code>25 + 24 = 49</code> điểm (vượt phương án tham lam <code>A + D = 45</code> điểm).`,
        answerCalcHtml: `Cập nhật bảng <code>dp[0..10]</code> qua 4 món <code>A, B, C, D</code> thu được <code>dp[10] = max(dp[4] + 33, dp[5] + 24, dp[7] + 12) = max(45, 25 + 24, 33 + 12) = 49</code>.`,
        answerVerifyHtml: `Kiểm tra mọi tập con có tổng khối lượng <code>≤ 10 kg</code>: <code>{A, D}</code> nặng <code>9 kg</code> (<code>45</code> điểm), <code>{B, D}</code> nặng <code>8 kg</code> (<code>37</code> điểm), <code>{C, D}</code> nặng <code>8 kg</code> (<code>36</code> điểm), <code>{B, C}</code> nặng <code>10 kg</code> (<code>49</code> điểm lớn nhất).`,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích phản ví dụ bác bỏ chiến lược Tham lam và thiết lập trạng thái Quy hoạch động):</b> Thử tính tỉ suất giá trị trên mỗi kg của 4 món đồ: món <code>A</code> đạt <code>${frac('33', '6')} = 5.5</code> điểm/kg; món <code>B</code> đạt <code>${frac('25', '5')} = 5.0</code>; món <code>C</code> đạt <code>${frac('24', '5')} = 4.8</code>; và món <code>D</code> đạt <code>${frac('12', '3')} = 4.0</code>. Nếu tham lam chọn món <code>A</code> đầu tiên (vừa nặng điểm nhất vừa có đơn giá cao nhất), sức chứa còn lại chỉ là <code>10 − 6 = 4 kg</code> nên chỉ lấy thêm được <code>D</code>, đạt <code>33 + 12 = 45</code> điểm (chưa tối ưu!). Để tìm nghiệm tối ưu toàn cục, ta gọi <code>dp[w]</code> (với <code>0 ≤ w ≤ 10</code>) là tổng giá trị lớn nhất xếp được vào ba-lô có sức chứa <code>w</code> kg:</p>
          <div class="math-block">Khởi tạo ban đầu (0 món đồ): &nbsp;dp[0..10] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]<br/>Công thức cập nhật món i (duyệt w lùi từ 10 về w<sub>i</sub>): &nbsp;dp[w] ← max(dp[w], &nbsp;dp[w − w<sub>i</sub>] + v<sub>i</sub>)</div>
          <p>✅ <b>Chốt Bước 1:</b> Việc duyệt chỉ số <code>w</code> lùi từ <code>10</code> về <code>w<sub>i</sub></code> đảm bảo giá trị <code>dp[w − w<sub>i</sub>]</code> ở vế phải là của lượt trước (mỗi món chỉ được chọn tối đa <code>1</code> lần).</p>

          <p><b>Bước 2 (Cập nhật bảng Quy hoạch động qua ba món đồ đầu tiên <code>A, B, C</code>):</b> Ta lần lượt đưa từng món vào công thức chuyển trạng thái:</p>
          <ul>
            <li><b>Xét món <code>A (6 kg, 33 điểm)</code></b> (<code>w</code> từ <code>10</code> về <code>6</code>): mọi mức sức chứa từ <code>6</code> đến <code>10</code> đều cập nhật lên <code>33</code>. Mảng hiện tại: <code>dp = [0, 0, 0, 0, 0, 0, 33, 33, 33, 33, 33]</code>.</li>
            <li><b>Xét món <code>B (5 kg, 25 điểm)</code></b> (<code>w</code> từ <code>10</code> về <code>5</code>): với <code>w ∈ {6..10}</code> thì <code>dp[w − 5] + 25 = 0 + 25 = 25 &lt; 33</code> nên giữ nguyên <code>33</code>; riêng tại <code>w = 5</code> cập nhật <code>dp[5] = max(0, dp[0] + 25) = 25</code>. Mảng hiện tại: <code>dp = [0, 0, 0, 0, 0, 25, 33, 33, 33, 33, 33]</code>.</li>
            <li><b>Xét món <code>C (5 kg, 24 điểm)</code></b> (<code>w</code> từ <code>10</code> về <code>5</code>): ngay tại <code>w = 10</code>, xuất hiện bước nhảy đột phá <code>dp[10] = max(33, dp[10 − 5] + 24) = max(33, 25 + 24) = 49</code>! Các ô <code>w = 6..9</code> giữ nguyên <code>33</code> và <code>dp[5] = max(25, 24) = 25</code>. Mảng hiện tại: <code>dp = [0, 0, 0, 0, 0, 25, 33, 33, 33, 33, 49]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Sau 3 món đầu, tại sức chứa <code>w = 10</code> cặp món <code>B + C</code> đã đẩy kỷ lục lên <code>dp[10] = 49</code> điểm.</p>

          <p><b>Bước 3 (Cập nhật món thứ tư <code>D (3 kg, 12 điểm)</code> và truy vết nghiệm):</b> Duyệt <code>w</code> từ <code>10</code> lùi về <code>3</code> cho món <code>D</code>:</p>
          <ul>
            <li>Tại <code>w = 10</code>: <code>dp[10] = max(49, dp[7] + 12) = max(49, 33 + 12) = max(49, 45) = 49</code>.</li>
            <li>Tại <code>w = 9</code>: <code>dp[9] = max(33, dp[6] + 12) = 45</code>; tại <code>w = 8</code>: <code>dp[8] = max(33, dp[5] + 12) = 37</code>; tại <code>w = 3, 4</code>: cập nhật thành <code>12</code>.</li>
            <li>Bảng Quy hoạch động hoàn chỉnh cuối cùng là: <code>dp[0..10] = [0, 0, 0, 12, 12, 25, 33, 33, 37, 45, 49]</code>. Giá trị tối ưu cần tìm là <code>dp[10] = 49</code> điểm.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tổng giá trị lớn nhất xếp được vào ba-lô <code>10 kg</code> là <code>49</code> điểm (ứng với hai món <code>B</code> và <code>C</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra phương án truy vết chọn hai món <code>B(5 kg, 25 điểm)</code> và <code>C(5 kg, 24 điểm)</code>: mỗi món chỉ dùng đúng <code>1</code> chiếc, tổng khối lượng là <code>5 + 5 = 10 kg ≤ 10 kg</code> (hợp lệ), tổng giá trị là <code>25 + 24 = 49</code> điểm. Đối chiếu với mọi tổ hợp khác không vượt quá <code>10 kg</code> (như <code>A + D = 9 kg → 45</code> điểm, <code>B + D = 8 kg → 37</code> điểm, <code>C + D = 8 kg → 36</code> điểm), không có tổ hợp nào vượt qua <code>49</code>. Vậy đáp số là <b>49</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phân nhánh quyết định nhị phân Nhánh Cận — Branch &amp; Bound trên món nặng nhất <code>A</code>):</b> Với số lượng món nhỏ trong phần thi viết tay, ta tách toàn bộ không gian <code>2<sup>4</sup> = 16</code> tập con thành đúng <code>2</code> nhánh loại trừ nhau dựa trên quyết định đối với món <code>A (6 kg, 33 điểm)</code>:</p>
          <div class="math-block">Giá trị tối ưu = max( Nhánh 1: Có chọn A , &nbsp;&nbsp;Nhánh 2: Không chọn A )</div>
          <p><b>Bước 2 (Giải tối ưu từng nhánh con cực gọn):</b></p>
          <ul>
            <li><b>Nhánh 1 (Có chọn <code>A</code>):</b> Ba-lô đã tốn <code>6 kg</code> (được <code>33</code> điểm), chỉ còn sức chứa dư <code>10 − 6 = 4 kg</code> để chọn từ <code>{B(5 kg), C(5 kg), D(3 kg)}</code>. Cả <code>B</code> và <code>C</code> đều nặng <code>5 kg &gt; 4 kg</code> nên bị loại sạch, chỉ nhét thêm được nhiều nhất món <code>D(3 kg, 12 điểm)</code> ⇒ Cực đại Nhánh 1 là <code>33 + 12 = 45</code> điểm.</li>
            <li><b>Nhánh 2 (Không chọn <code>A</code>):</b> Ba-lô còn nguyên <code>10 kg</code> để chọn từ <code>3</code> món <code>{B(5 kg, 25), C(5 kg, 24), D(3 kg, 12)}</code>. Nếu lấy cả 3 món thì tổng nặng là <code>5 + 5 + 3 = 13 kg &gt; 10 kg</code> (quá tải!), nên chỉ lấy được tối đa <code>2</code> món. Trong 3 cặp 2 món (<code>{B, C}, {B, D}, {C, D}</code>), cặp <code>{B, C}</code> nặng <code>5 + 5 = 10 kg ≤ 10 kg</code> và tổng hai giá trị lớn nhất <code>25 + 24 = 49</code> điểm!</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lấy <code>max(45, 49) =</code> <b>49</b> điểm, cây Nhánh Cận cho kết quả trùng khớp 100% với bảng Quy hoạch động <code>dp[10]</code>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy chí mạng trong cài đặt code C++ / Python bài Cái túi 0/1!</div><b>Bẫy 1 (Duyệt xuôi mảng 1 chiều):</b> Nếu viết vòng lặp <code>for (int w = w<sub>i</sub>; w ≤ W; w++)</code> (duyệt xuôi từ trái sang phải!) thay vì duyệt ngược từ <code>W</code> về <code>w<sub>i</sub></code>, thuật toán sẽ biến thành bài toán <b>Cái túi vô hạn (Unbounded Knapsack)</b> — cho phép nhặt món <code>B(5 kg, 25 điểm)</code> <b>hai lần</b> để ra kết quả sai <code>25 + 25 = 50</code> điểm!<br/><b>Bẫy 2 (Áp nhầm Tham lam đơn giá):</b> Sắp xếp theo <code>v/w</code> giảm dần chỉ đúng khi được phép cắt nhỏ món đồ (Cái túi phân số), còn với 0/1 Knapsack thì Tham lam chỉ đạt <code>45 &lt; 49</code>!`
      },
      exam3: {
        title: 'Đề 3 (USACO & Chuyên Tin): Quy Hoạch Động Dãy Con Tăng Nghiêm Ngặt Dài Nhất (LIS)',
        exam: 'USACO & Chuyên Tin (Dãy con tăng dài nhất LIS)',
        twistSummary: 'Dãy con (subsequence) được phép bỏ qua các phần tử xen giữa miễn giữ đúng thứ tự từ trái sang phải! Gọi L[i] là độ dài LIS kết thúc tại A[i], ta có công thức vàng L[i] = 1 + max{L[j] : j < i và A[j] < A[i]}!',
        statementHtml: `
          <p>Cho dãy gồm <code>9</code> số nguyên xếp theo thứ tự từ trái sang phải:</p>
          <div class="math-block">A = [10, &nbsp;4, &nbsp;6, &nbsp;3, &nbsp;8, &nbsp;7, &nbsp;12, &nbsp;9, &nbsp;15]</div>
          <p>Một <i>dãy con tăng nghiêm ngặt</i> là dãy thu được bằng cách xóa bớt một số phần tử của <code>A</code> (hoặc không xóa) nhưng giữ nguyên thứ tự xuất hiện từ trái sang phải của các phần tử còn lại sao cho số đứng sau lớn hơn hẳn số đứng trước (không nhất thiết phải đứng liền kề nhau trong <code>A</code>).</p>
          <p><b>Câu hỏi:</b> Tìm <b>độ dài lớn nhất</b> của một dãy con tăng nghiêm ngặt (LIS) của dãy <code>A</code>.</p>
        `,
        answerPlaceholder: 'Nhập độ dài LIS lớn nhất (ví dụ: 5)...',
        acceptedAnswers: ['5'],
        hints: [
          'Phân biệt rõ <i>dãy con (subsequence — không cần liền kề)</i> với <i>đoạn con liên tiếp (subarray)</i>! Ví dụ <code>[4, 6, 8, 12, 15]</code> là một dãy con tăng hợp lệ.',
          'Gọi <code>L[i]</code> là độ dài dãy con tăng nghiêm ngặt dài nhất <b>kết thúc tại phần tử <code>A[i]</code></b> (<code>i = 1..9</code>). Khởi đầu <code>L[1] = 1</code> tại số <code>10</code>.',
          'Tính lần lượt từ trái sang phải theo công thức <code>L[i] = 1 + max{L[j] | 1 ≤ j &lt; i và A[j] &lt; A[i]}</code> (nếu không có <code>A[j] &lt; A[i]</code> nào đứng trước thì <code>L[i] = 1</code>), rồi lấy giá trị lớn nhất của mảng <code>L</code>!'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Tính mảng Quy hoạch động <code>L[1..9]</code> từ trái sang phải với <code>L[i] = 1 + max{L[j] : j &lt; i, A[j] &lt; A[i]}</code> (nếu mọi số đứng trước đều <code>≥ A[i]</code> thì <code>L[i] = 1</code>), rồi tìm <code>max(L)</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong Tin học, <i>Dãy con tăng dài nhất (LIS — Longest Increasing Subsequence)</i> cho phép "nhảy cóc" bỏ qua các phần tử cản đường ở giữa nhưng bắt buộc giữ nguyên chiều thời gian từ trái sang phải, và điều kiện <i>tăng nghiêm ngặt</i> đòi hỏi <code>x₁ &lt; x₂ &lt; ··· &lt; xₖ</code> (không nhận dấu <code>=</code>). Khéo léo nhất khi thiết kế trạng thái Quy hoạch động cho LIS là chốt điều kiện <b>"kết thúc đúng tại <code>A[i]</code>"</b> vào định nghĩa <code>L[i]</code>: nhờ biết chắc phần tử cuối là <code>A[i]</code>, ta dễ dàng kiểm tra xem <code>A[i]</code> nối đuôi hợp lệ vào sau những phần tử <code>A[j] &lt; A[i]</code> nào đứng trước nó!</li>
            <li><b>Câu hỏi mở đường:</b> Nếu tham lam bắt đầu ngay từ số đầu tiên <code>10</code> thì ta chỉ nối tiếp được <code>[10, 12, 15]</code> dài <code>3</code>; hoặc nếu tham lam lấy số nhỏ nhất <code>3</code> làm đầu thì chỉ nối được <code>[3, 8, 12, 15]</code> hay <code>[3, 7, 9, 15]</code> dài <code>4</code> (vẫn sót mất cặp <code>4, 6</code> đứng trước số <code>3</code>!).</li>
            <li><b>Chìa khóa mở bài toán:</b> Điền tuần tự bảng 9 ô <code>L[1..9]</code> chỉ mất 20 giây nhẩm tay và quét sạch mọi bẫy tham lam!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>5</b>. Gọi <code>L[i]</code> là độ dài dãy con tăng nghiêm ngặt dài nhất kết thúc tại <code>A[i]</code>; tính tuần tự từ trái sang phải thu được mảng trạng thái <code>L = [1, 1, 2, 1, 3, 3, 4, 4, 5]</code>, đạt cực đại bằng <code>5</code> (chẳng hạn dãy con <code>[4, 6, 7, 9, 15]</code>).`,
        answerCalcHtml: `Áp dụng <code>L[i] = 1 + max{L[j] : j &lt; i, A[j] &lt; A[i]}</code> trên 9 phần tử được <code>L = [1, 1, 2, 1, 3, 3, 4, 4, 5]</code>, nên <code>max(L) = 5</code>.`,
        answerVerifyHtml: `Kiểm chứng bằng phân hoạch Dilworth chia <code>A</code> thành <code>5</code> dãy con giảm <code>[10, 4, 3], [6], [8, 7], [12, 9], [15]</code>: mọi dãy tăng lấy tối đa <code>1</code> số mỗi nhóm nên độ dài <code>≤ 5</code>, và <code>[4, 6, 7, 9, 15]</code> đạt <code>5</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Định nghĩa trạng thái Quy hoạch động <code>L[i]</code> và công thức truy hồi):</b> Đánh chỉ số các phần tử từ <code>1</code> đến <code>9</code> cho dãy <code>A = [10, 4, 6, 3, 8, 7, 12, 9, 15]</code>. Gọi <code>L[i]</code> là độ dài của dãy con tăng nghiêm ngặt dài nhất của tiền tố <code>A[1..i]</code> mà <b>bắt buộc kết thúc tại chính phần tử <code>A[i]</code></b>:</p>
          <div class="math-block">L[i] = 1 + max( {0} ∪ { L[j] &nbsp;|&nbsp; 1 ≤ j &lt; i &nbsp;và&nbsp; A[j] &lt; A[i] } )</div>
          <ul>
            <li>Ý nghĩa trực quan: bản thân một mình <code>A[i]</code> đã là dãy tăng độ dài <code>1</code>; nếu muốn dài hơn, phần tử áp chót đứng ngay trước <code>A[i]</code> trong dãy con phải là một <code>A[j]</code> nào đó nằm bên trái (<code>j &lt; i</code>) thỏa mãn <code>A[j] &lt; A[i]</code> có <code>L[j]</code> lớn nhất!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Độ dài LIS của toàn dãy <code>A</code> sẽ bằng <code>max(L[1], L[2], ..., L[9])</code>.</p>

          <p><b>Bước 2 (Tính tuần tự từng giá trị <code>L[1..5]</code> cho nửa đầu của dãy):</b></p>
          <ul>
            <li><code>i = 1 (A[1] = 10)</code>: không có phần tử nào đứng trước ⇒ <code>L[1] = 1</code> (dãy <code>[10]</code>).</li>
            <li><code>i = 2 (A[2] = 4)</code>: đứng trước chỉ có <code>10 ≥ 4</code> (không nối được) ⇒ <code>L[2] = 1</code> (dãy <code>[4]</code>).</li>
            <li><code>i = 3 (A[3] = 6)</code>: đứng trước có <code>A[2] = 4 &lt; 6</code> với <code>L[2] = 1</code> ⇒ <code>L[3] = 1 + 1 = 2</code> (dãy <code>[4, 6]</code>).</li>
            <li><code>i = 4 (A[4] = 3)</code>: các số đứng trước <code>10, 4, 6</code> đều lớn hơn <code>3</code> ⇒ <code>L[4] = 1</code> (dãy <code>[3]</code>).</li>
            <li><code>i = 5 (A[5] = 8)</code>: các số đứng trước nhỏ hơn <code>8</code> là <code>A[2] = 4 (L = 1)</code>, <code>A[3] = 6 (L = 2)</code> và <code>A[4] = 3 (L = 1)</code>; lớn nhất là <code>L[3] = 2</code> ⇒ <code>L[5] = 1 + 2 = 3</code> (dãy <code>[4, 6, 8]</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Sau 5 phần tử đầu, mảng trạng thái là <code>L[1..5] = [1, 1, 2, 1, 3]</code>.</p>

          <p><b>Bước 3 (Tính tiếp <code>L[6..9]</code> cho nửa sau và rút ra cực đại toàn dãy):</b></p>
          <ul>
            <li><code>i = 6 (A[6] = 7)</code>: chú ý <code>A[5] = 8 &gt; 7</code> không nối được, các phần tử trước nhỏ hơn <code>7</code> gồm <code>4 (L = 1), 6 (L = 2), 3 (L = 1)</code> ⇒ <code>L[6] = 1 + L[3] = 3</code> (dãy <code>[4, 6, 7]</code>).</li>
            <li><code>i = 7 (A[7] = 12)</code>: cả 6 phần tử trước đều nhỏ hơn <code>12</code>, giá trị <code>L</code> lớn nhất trong số đó là <code>L[5] = L[6] = 3</code> ⇒ <code>L[7] = 1 + 3 = 4</code> (dãy <code>[4, 6, 8, 12]</code> hoặc <code>[4, 6, 7, 12]</code>).</li>
            <li><code>i = 8 (A[8] = 9)</code>: <code>A[7] = 12 &gt; 9</code> không nối được, các phần tử trước nhỏ hơn <code>9</code> có <code>L[5] = L[6] = 3</code> lớn nhất ⇒ <code>L[8] = 1 + 3 = 4</code> (dãy <code>[4, 6, 8, 9]</code> hoặc <code>[4, 6, 7, 9]</code>).</li>
            <li><code>i = 9 (A[9] = 15)</code>: toàn bộ 8 phần tử đứng trước đều nhỏ hơn <code>15</code>, giá trị <code>L</code> lớn nhất đứng trước là <code>L[7] = L[8] = 4</code> ⇒ <code>L[9] = 1 + 4 = 5</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Mảng hoàn chỉnh là <code>L = [1, 1, 2, 1, 3, 3, 4, 4, 5]</code>, giá trị lớn nhất <code>max(L) = 5</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Truy vết tất cả các dãy con tăng độ dài <code>5</code> trong <code>A = [10, 4, 6, 3, 8, 7, 12, 9, 15]</code>: có đúng <code>4</code> dãy đạt độ dài cực đại là <code>[4, 6, 8, 12, 15]</code>, <code>[4, 6, 8, 9, 15]</code>, <code>[4, 6, 7, 12, 15]</code> và <code>[4, 6, 7, 9, 15]</code>. Kiểm tra dãy <code>[4, 6, 7, 9, 15]</code>: các chỉ số vị trí trong <code>A</code> là <code>2 &lt; 3 &lt; 6 &lt; 8 &lt; 9</code> (đúng thứ tự trái sang phải) và giá trị <code>4 &lt; 6 &lt; 7 &lt; 9 &lt; 15</code> (tăng nghiêm ngặt, gồm đúng <code>5</code> số). Vậy độ dài LIS bằng <b>5</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thuật toán Tìm kiếm nhị phân mảng đuôi nhỏ nhất <code>tails</code> độ phức tạp <code>O(N log N)</code> &amp; Xếp bài Patience Sorting):</b> Duy trì mảng tăng dần <code>tails</code> (trong đó <code>tails[k]</code> lưu giá trị kết thúc nhỏ nhất có thể của một dãy con tăng độ dài <code>k</code>) và đồng thời xếp 9 lá bài từ trái sang phải vào các cọc giảm dần (lá mới đè lên cọc trái nhất có lá đỉnh <code>≥</code> nó; nếu lớn hơn mọi cọc thì mở cọc mới):</p>
          <div class="math-block">Cọc 1: [10 → 4 → 3] &nbsp;|&nbsp; Cọc 2: [6] &nbsp;|&nbsp; Cọc 3: [8 → 7] &nbsp;|&nbsp; Cọc 4: [12 → 9] &nbsp;|&nbsp; Cọc 5: [15]<br/>Mảng đuôi cuối cùng: &nbsp;tails = [3, 6, 7, 9, 15] &nbsp;(độ dài 5)</div>
          <p><b>Bước 2 (Chứng minh tối ưu hai chiều cực đẹp bằng Định lý Dilworth và Nguyên lý Dirichlet):</b></p>
          <ul>
            <li>Quá trình xếp bài vừa phân hoạch toàn bộ 9 số của dãy <code>A</code> thành đúng <b><code>5</code> dãy con giảm dần</b> (5 cọc bài)!</li>
            <li>Trong mỗi cọc bài giảm dần, số xuất hiện sau trong <code>A</code> luôn nhỏ hơn số xuất hiện trước, nên bất kỳ dãy con tăng nghiêm ngặt nào của <code>A</code> cũng chỉ được phép lấy <b>tối đa <code>1</code> phần tử từ mỗi cọc</b>!</li>
            <li>Theo Nguyên lý Dirichlet, không thể tồn tại dãy con tăng độ dài <code>≥ 6</code> (vì khi đó sẽ có 2 số chung một cọc giảm, mâu thuẫn tính tăng!).</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chặn trên tuyệt đối là <code>≤ 5</code> (do có 5 cọc giảm) và dãy thực tế <code>[4, 6, 7, 9, 15]</code> (mỗi cọc góp đúng 1 số!) đạt độ dài <code>5</code>, chứng minh không thể chối cãi đáp số <b>5</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy kinh điển của bài toán LIS trong lập trình thi đấu!</div><b>Bẫy 1:</b> Tưởng rằng phần tử cuối của mảng <code>L[N]</code> luôn là đáp số! Ở bài này <code>15</code> lớn nhất nằm ở cuối nên <code>L[9] = 5</code> tình cờ là cực đại, nhưng nếu dãy kết thúc bằng số <code>1</code> (ví dụ thêm số <code>1</code> vào cuối dãy) thì <code>L[cuối] = 1</code>, đáp số bắt buộc phải lấy <code>max(L[1..N])</code>!<br/><b>Bẫy 2:</b> Trong thuật toán <code>O(N log N)</code>, mảng <code>tails = [3, 6, 7, 9, 15]</code> cho biết đúng <b>độ dài</b> <code>5</code> nhưng bản thân <code>[3, 6, 7, 9, 15]</code> <b>không phải</b> là một dãy con hợp lệ (vì số <code>3</code> đứng sau số <code>6</code> trong <code>A</code>!) — muốn in ra dãy con thật phải lưu thêm mảng truy vết <code>prev[i]</code>!`
      },
      exam4: {
        title: 'Đề 4 (Chuyên Tin & ZIO Ấn Độ): Quy Hoạch Động Đổi Xu (Coin Change DP) Phá Bẫy Tham Lam',
        exam: 'Chuyên Tin & ZIO Ấn Độ (Coin Change DP vs Bẫy Tham lam)',
        twistSummary: 'Với hệ mệnh giá "phi chính tắc" {1, 6, 10}, thói quen tham lam bốc đồng lớn nhất 10 xu trước sẽ dẫn đến 10 + 6 + 1 + 1 (tốn 4 đồng xu), trong khi Quy hoạch động dp[18] tìm ra 6 + 6 + 6 chỉ tốn đúng 3 đồng xu!',
        statementHtml: `
          <p>Hệ thống tiền tệ của một vương quốc cổ đại lưu hành đúng <code>3</code> loại mệnh giá đồng xu: <b><code>1 xu</code></b>, <b><code>6 xu</code></b> và <b><code>10 xu</code></b> (số lượng đồng xu của mỗi mệnh giá là không giới hạn).</p>
          <p><b>Câu hỏi:</b> Cần sử dụng <b>ít nhất bao nhiêu đồng xu</b> để thanh toán chính xác số tiền <b><code>18 xu</code></b> (không thối lại tiền thừa)?</p>
        `,
        answerPlaceholder: 'Nhập số đồng xu ít nhất (ví dụ: 3)...',
        acceptedAnswers: ['3', '3 đồng', '3 dong'],
        hints: [
          'Cẩn thận bẫy Tham lam! Nếu bạn rút ngay đồng xu lớn nhất <code>10 xu</code>, số tiền còn lại <code>8 xu</code> bắt buộc phải trả bằng <code>6 + 1 + 1</code>, tổng cộng tốn tới <code>4</code> đồng xu!',
          'Hãy đặt <code>dp[s]</code> là số đồng xu ít nhất để tạo ra số tiền <code>s</code> xu (<code>dp[0] = 0</code>), với công thức chuyển trạng thái <code>dp[s] = 1 + min(dp[s − 1], dp[s − 6], dp[s − 10])</code>!',
          'Hoặc kiểm tra nhanh theo số lượng đồng xu tăng dần (giống sóng loang BFS): liệu <code>1</code> đồng xu hay <code>2</code> đồng xu từ tập <code>{1, 6, 10}</code> có tạo ra nổi tổng bằng <code>18</code> không, và với <code>3</code> đồng xu thì ghép thế nào?'
        ],
        hintHtml: '<b>Gợi ý Socratic:</b> Đừng tham lam lấy đồng <code>10 xu</code> trước (<code>10 + 6 + 1 + 1</code> tốn 4 đồng)! Áp dụng Quy hoạch động <code>dp[s] = 1 + min(dp[s − 1], dp[s − 6], dp[s − 10])</code> hoặc duyệt theo lớp BFS số đồng xu tăng dần <code>1, 2, 3...</code>!',
        thinkingHtml: `
          <ul>
            <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Bài toán Đổi xu tối thiểu (Minimum Coin Change)</i> yêu cầu biểu diễn tổng số tiền <code>S</code> bằng tổng ít số hạng nhất từ tập mệnh giá <code>C = {c₁, c₂, ..., cₖ}</code>. Các hệ tiền tệ đời thực (như <code>1, 2, 5, 10</code>) được Ngân hàng Trung ương thiết kế đặc biệt (gọi là <i>hệ chính tắc — Canonical Coin System</i>) để thuật toán Tham lam luôn đúng. Tuy nhiên, với một hệ mệnh giá bất kỳ như <code>{1, 6, 10}</code>, Tham lam bị sập bẫy hoàn toàn và chỉ có <i>Quy hoạch động</i> (hoặc <i>BFS trên đồ thị trạng thái số tiền</i>) mới bảo đảm tìm ra nghiệm tối ưu!</li>
            <li><b>Câu hỏi mở đường:</b> Vì sao lấy đồng <code>10 xu</code> trước lại thua? Vì <code>18 − 10 = 8</code> rơi vào "vùng trũng lẻ" phải bù tới hai đồng <code>1 xu</code> vụn, trong khi <code>18</code> chia hết tròn trĩnh cho mệnh giá tầm trung <code>6 xu</code>!</li>
            <li><b>Chìa khóa mở bài toán:</b> Công thức Quy hoạch động <code>dp[18] = 1 + min(dp[17], dp[12], dp[8])</code> xét công bằng cả 3 lựa chọn cho đồng xu cuối cùng (<code>1</code>, <code>6</code>, hay <code>10</code>)!</li>
          </ul>
        `,
        finalAnswerHtml: `Đáp số chính thức: <b>3</b> đồng xu. Theo Quy hoạch động đổi xu với <code>dp[0] = 0</code>, tại <code>s = 18</code> ta có <code>dp[18] = 1 + min(dp[17], dp[12], dp[8]) = 1 + min(3, 2, 3) = 3</code> đồng xu, ứng với phương án duy nhất <code>6 + 6 + 6 = 18</code> (thắng phương án tham lam tốn <code>4</code> đồng).`,
        answerCalcHtml: `Ta có <code>dp[6] = 1</code>, <code>dp[12] = 1 + dp[6] = 2</code>, <code>dp[8] = 3</code>, <code>dp[17] = 3</code>; suy ra <code>dp[18] = 1 + min(3, 2, 3) = 3</code> đồng xu (<code>6 + 6 + 6</code>).`,
        answerVerifyHtml: `Kiểm chứng bất khả thi với <code>≤ 2</code> đồng: <code>1</code> đồng chỉ tạo <code>{1, 6, 10}</code>; <code>2</code> đồng chỉ tạo các tổng <code>{2, 7, 11, 12, 16, 20}</code> không chứa <code>18</code>; còn <code>3</code> đồng có <code>6 × 3 = 18</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập trạng thái và công thức truy hồi Quy hoạch động Đổi xu):</b> Gọi <code>dp[s]</code> (với <code>0 ≤ s ≤ 18</code>) là số lượng đồng xu ít nhất cần dùng để trả đúng số tiền <code>s</code> xu từ ba mệnh giá <code>{1, 6, 10}</code>. Trạng thái cơ sở khi số tiền bằng không là <code>dp[0] = 0</code> (không cần đồng xu nào). Với mọi <code>s ≥ 1</code>, xét mệnh giá <code>c</code> của đồng xu cuối cùng được chọn (<code>c ∈ {1, 6, 10}</code> sao cho <code>c ≤ s</code>), số tiền còn lại <code>s − c</code> cũng phải được đổi tối ưu bằng <code>dp[s − c]</code> đồng xu:</p>
          <div class="math-block">dp[s] = 1 + min( { dp[s − c] &nbsp;|&nbsp; c ∈ {1, 6, 10} &nbsp;và&nbsp; c ≤ s } )</div>
          <p>✅ <b>Chốt Bước 1:</b> Nhờ luôn tồn tại đồng <code>1 xu</code> nên mọi trạng thái <code>dp[s]</code> đều hữu hạn và tính được tuần tự từ <code>s = 1</code> đến <code>s = 18</code>.</p>

          <p><b>Bước 2 (Tính bảng Quy hoạch động giai đoạn <code>s = 1..12</code> và phát hiện điểm đảo chiều Tham lam tại <code>s = 12</code>):</b></p>
          <ul>
            <li>Với <code>s = 1..5</code> (chỉ dùng được đồng <code>1 xu</code>): <code>dp[1] = 1, dp[2] = 2, dp[3] = 3, dp[4] = 4, dp[5] = 5</code>.</li>
            <li>Với <code>s = 6..9</code> (mở khóa thêm đồng <code>6 xu</code>): <code>dp[6] = 1 + dp[0] = 1</code>; <code>dp[7] = 1 + min(dp[6], dp[1]) = 2</code>; <code>dp[8] = 1 + min(dp[7], dp[2]) = 3</code>; <code>dp[9] = 1 + min(dp[8], dp[3]) = 4</code>.</li>
            <li>Với <code>s = 10, 11</code> (mở khóa đồng <code>10 xu</code>): <code>dp[10] = 1 + min(dp[9], dp[4], dp[0]) = 1</code>; <code>dp[11] = 1 + min(dp[10], dp[5], dp[1]) = 2</code>.</li>
            <li>Tại <code>s = 12</code>: <code>dp[12] = 1 + min(dp[11], dp[6], dp[2]) = 1 + min(2, 1, 2) = 2</code> (chọn <code>6 + 6</code> tốn <code>2</code> đồng, thắng Tham lam <code>10 + 1 + 1</code> tốn <code>3</code> đồng!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Bảng <code>dp[0..12] = [0, 1, 2, 3, 4, 5, 1, 2, 3, 4, 1, 2, 2]</code> đã lưu giữ nghiệm tối ưu <code>dp[12] = 2</code>.</p>

          <p><b>Bước 3 (Hoàn tất bảng <code>s = 13..18</code> và xác định <code>dp[18]</code>):</b> Tiếp tục áp dụng công thức truy hồi cho <code>s = 13..18</code>:</p>
          <ul>
            <li><code>dp[13] = 1 + min(dp[12], dp[7], dp[3]) = 1 + min(2, 2, 3) = 3</code>; &nbsp;<code>dp[14] = 1 + min(dp[13], dp[8], dp[4]) = 1 + 3 = 4</code>; &nbsp;<code>dp[15] = 1 + min(dp[14], dp[9], dp[5]) = 1 + 4 = 5</code>.</li>
            <li><code>dp[16] = 1 + min(dp[15], dp[10], dp[6]) = 1 + min(5, 1, 1) = 2</code> (<code>10 + 6</code>); &nbsp;<code>dp[17] = 1 + min(dp[16], dp[11], dp[7]) = 1 + 2 = 3</code> (<code>10 + 6 + 1</code>).</li>
            <li>Tại đích <code>s = 18</code>, ta so sánh cả 3 nhánh quyết định:
              • Nhánh lấy đồng <code>1 xu</code> cuối: <code>1 + dp[17] = 1 + 3 = 4</code> đồng.
              • Nhánh lấy đồng <code>10 xu</code> cuối (Tham lam): <code>1 + dp[8] = 1 + 3 = 4</code> đồng.
              • Nhánh lấy đồng <code>6 xu</code> cuối: <code>1 + dp[12] = 1 + 2 = 3</code> đồng!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị tối ưu là <code>dp[18] = min(4, 3, 4) = 3</code> đồng xu.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Truy vết ngược từ <code>dp[18] → dp[12] → dp[6] → dp[0]</code>, ba đồng xu được sử dụng đều là mệnh giá hợp lệ <code>6 xu</code>: tổng <code>6 + 6 + 6 = 18 xu</code> (khớp chính xác số tiền cần trả, chỉ dùng đúng <code>3</code> đồng xu). Mặt khác, <code>1</code> đồng tối đa chỉ được <code>10 &lt; 18</code>, còn <code>2</code> đồng chỉ tạo ra các tổng <code>{2, 7, 11, 12, 16, 20}</code> không chứa số <code>18</code>. Vậy số đồng xu ít nhất cần dùng là <b>3</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chuyển bài toán Đổi xu thành Tìm đường đi ngắn nhất BFS trên Đồ thị Trạng thái Số tiền):</b> Coi mỗi số tiền từ <code>0</code> đến <code>18</code> là một đỉnh đồ thị; từ đỉnh <code>u</code> có tối đa 3 cung có hướng trọng số <code>1</code> nối sang <code>u + 1</code>, <code>u + 6</code> và <code>u + 10</code> (miễn không vượt quá <code>18</code>). Số đồng xu ít nhất trả <code>18 xu</code> chính là <b>khoảng cách sóng loang BFS ngắn nhất</b> từ đỉnh <code>0</code> đến đỉnh <code>18</code>!</p>
          <div class="math-block">Lớp 0 (0 đồng): {0} &nbsp;→&nbsp; Lớp 1 (1 đồng): {1, 6, 10}<br/>Lớp 2 (2 đồng): {2, 7, 11, 12, 16} &nbsp;(chú ý 10 + 10 = 20 &gt; 18 loại, chưa chạm 18!)</div>
          <p><b>Bước 2 (Loang sang Lớp 3 và chứng minh tính tối ưu):</b></p>
          <ul>
            <li>Vì đỉnh <code>18</code> hoàn toàn vắng mặt ở Lớp 0, Lớp 1 và Lớp 2, nên chắc chắn không tồn tại bất kỳ cách nào trả đúng <code>18 xu</code> bằng <code>1</code> hay <code>2</code> đồng xu!</li>
            <li>Từ đỉnh <code>12</code> ở Lớp 2, cộng thêm bước nhảy <code>+6</code> ta chạm ngay đỉnh đích <code>12 + 6 = 18</code> ở <b>Lớp 3</b>!</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sóng BFS chạm đỉnh <code>18</code> lần đầu tiên ở Lớp 3 (thực thi chỉ qua 8 đỉnh thay vì tính hết 19 ô!), vừa chứng minh sự thống nhất sâu sắc giữa BFS và Quy hoạch động trên DAG, vừa kiểm chứng chéo đáp số <b>3</b> đồng xu!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy Tham lam 18 = 10 + 6 + 1 + 1 (4 đồng) &amp; Quy tắc nhận diện khi nào Tham lam bị sai!</div>Hơn một nửa thí sinh làm nhanh mà không kiểm chứng đã điền đáp án <code>4</code> vì đinh ninh "muốn ít đồng xu nhất thì cứ chọn mệnh giá to nhất trước"! Hãy nhớ quy tắc vàng của Chuyên Tin: khi một mệnh giá lớn (<code>10</code>) <b>nhỏ hơn hai lần</b> mệnh giá sát dưới nó (<code>2 × 6 = 12 &gt; 10</code>), tổng <code>6 + 6 = 12</code> hoặc <code>6 + 6 + 6 = 18</code> rất dễ "vượt mặt" phương án dùng đồng <code>10</code> cộng xu lẻ ` + '`1`' + `! Luôn dùng Quy hoạch động hoặc BFS khi hệ mệnh giá không phải bội số chuẩn.`
      }
    }
  ];

  // ==========================================================================
  // BÁCH KHOA CÔNG THỨC LỚP 9 MỞ RỘNG (SPOILER-FREE — CHUYÊN ĐỀ 417 .. 423)
  // ==========================================================================
  window.EXPANSION_FORMULAS_G9 = {
    417: {
      name: 'Phương Trình Vô Tỉ: Ẩn Phụ Chặn Miền, Lượng Liên Hợp & Biệt Thức Δ Chính Phương',
      formulaHtml: `√A = B &nbsp;⟺&nbsp; B ≥ 0 &nbsp;và&nbsp; A = B<sup>2</sup> &nbsp;;&nbsp; √A − √B = ${frac('A − B', '√A + √B')} &nbsp;(A, B ≥ 0, A + B &gt; 0)`,
      symbolsHtml: `<code>√A</code> ký hiệu căn bậc hai số học (luôn thỏa ĐKXĐ <code>A ≥ 0</code> và giá trị <code>√A ≥ 0</code>); <code>√A + √B</code> là <b>lượng liên hợp</b> dương của hiệu <code>√A − √B</code>; <code>t = √u(x)</code> là ẩn phụ căn thức.`,
      operationHtml: `<b>Bản chất phép tính:</b> Bình phương hai vế chỉ là phép biến đổi tương đương khi cả hai vế cùng không âm — việc quên điều kiện <code>B ≥ 0</code> là nguồn gốc sinh ra <b>nghiệm ngoại lai</b> (tại đó <code>√A = −B</code>). Khi không thể đặt chung một ẩn phụ hoàn toàn, ta có ba trụ cột nâng cao: (1) Nhẩm nghiệm <code>x<sub>0</sub></code> rồi <b>nhân lượng liên hợp</b> để tách nhân tử <code>(x − x<sub>0</sub>)</code> đi kèm một ngoặc luôn dương; (2) Đưa về <b>tổng các bình phương</b> <code>U<sup>2</sup> + V<sup>2</sup> = 0 ⇔ U = V = 0</code>; hoặc (3) Đặt <b>ẩn phụ không hoàn toàn</b> tạo phương trình bậc hai theo <code>t</code> có <code>Δ(x)</code> là bình phương đúng.`,
      applicationsHtml: `<b>• Định vị vệ tinh GPS &amp; Trắc địa (Multilateration):</b> Máy thu GPS giải hệ phương trình vô tỉ chứa các căn khoảng cách Euclid <code>√[(x − x<sub>i</sub>)<sup>2</sup> + (y − y<sub>i</sub>)<sup>2</sup> + (z − z<sub>i</sub>)<sup>2</sup>] = c · Δt<sub>i</sub></code> để khử nghiệm ngoại lai phía ngoài quỹ đạo Trái Đất.<br/><b>• Quang học hình học &amp; Nguyên lý Fermat:</b> Tính góc khúc xạ Snell thông qua phương trình thời gian truyền sáng chứa tổng hai căn bậc hai có đạo hàm triệt tiêu.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Ẩn phụ đồng bộ lõi &amp; Chặn miền chặt):</b> Với <span class="m-inline">f(x) + k√(f(x) + c) = m</span>, đặt <span class="m-inline">t = √(f(x) + c) ≥ t<sub>min</sub> ≥ 0</span> ⇒ giải phương trình bậc hai theo <code>t</code> rồi kiểm tra <code>Δ &gt; 0</code> trước khi dùng Viète.`,
        2: `<b>Công thức Đề 2 (Nhân lượng liên hợp tách căn):</b> Nếu nhẩm được <span class="m-inline">√u(x<sub>0</sub>) = p, √v(x<sub>0</sub>) = q</span>, tách hằng số <span class="m-inline">[√u(x) − p] = ${frac('u(x) − p<sup>2</sup>', '√u(x) + p')}</span> để rút nhân tử <code>(x − x<sub>0</sub>)</code> và chứng minh phần còn lại dương (hoặc âm) nghiêm ngặt.`,
        3: `<b>Công thức Đề 3 (Tổng hai bình phương &amp; Điểm rơi AM–GM):</b> Ghép hằng đẳng thức <span class="m-inline">[√u(x) − p]<sup>2</sup> + [√v(x) − q]<sup>2</sup> = 0 ⇔ √u(x) = p</span> <b>và</b> <span class="m-inline">√v(x) = q</span> trên tập xác định.`,
        4: `<b>Công thức Đề 4 (Ẩn phụ không hoàn toàn Δ chính phương):</b> Đặt <span class="m-inline">t = √u(x) ≥ 0</span>, trích hệ số <code>k · t<sup>2</sup> = k · u(x)</code> đưa về <span class="m-inline">k·t<sup>2</sup> + B(x)·t + C(x) = 0</span> sao cho <span class="m-inline">Δ = B(x)<sup>2</sup> − 4k·C(x) = [P(x)]<sup>2</sup></span>.`
      }
    },

    418: {
      name: 'Hệ Phương Trình Phi Tuyến: Đối Xứng Loại I–II, Đẳng Cấp & Nhân Tử Hóa',
      formulaHtml: `S = x + y, &nbsp;P = xy &nbsp;(S<sup>2</sup> ≥ 4P) &nbsp;⟹&nbsp; x<sup>2</sup> + y<sup>2</sup> = S<sup>2</sup> − 2P, &nbsp;&nbsp;x<sup>3</sup> + y<sup>3</sup> = S<sup>3</sup> − 3SP`,
      symbolsHtml: `<code>S, P</code> là hai đa thức đối xứng sơ cấp hai biến; điều kiện <code>Δ = S<sup>2</sup> − 4P ≥ 0</code> bảo đảm tồn tại cặp nghiệm thực <code>(x, y)</code> là hai nghiệm của phương trình Viète đảo <code>t<sup>2</sup> − St + P = 0</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Mỗi cấu trúc đối xứng của hệ hai ẩn tương ứng với một phép biến đổi giải mã đặc trưng: (1) <b>Đối xứng loại I</b> (từng phương trình không đổi khi tráo <code>x ↔ y</code>): nén về hệ của <code>(S, P)</code>; (2) <b>Đối xứng loại II</b> (tráo <code>x ↔ y</code> làm phương trình này biến thành phương trình kia): lấy hai phương trình <b>trừ vế theo vế</b> luôn tách được nhân tử <code>(x − y)</code>, kết hợp <b>cộng vế theo vế</b> để giải nhánh còn lại; (3) <b>Hệ đẳng cấp bậc hai</b>: nhân chéo khử hằng số tự do để tạo phương trình thuần nhất <code>a·x<sup>2</sup> + b·xy + c·y<sup>2</sup> = 0</code> phân tích thành tích các quan hệ bậc nhất <code>x = k·y</code>.`,
      applicationsHtml: `<b>• Cơ học Thiên thể &amp; Cân bằng Lực:</b> Xác định điểm cân bằng hấp dẫn Lagrange và giao điểm các quỹ đạo conic (elip, parabol, hyperbol) trong không gian hai chiều.<br/><b>• Mật mã đường cong &amp; Đại số máy tính:</b> Khử biến bằng đa thức đối xứng và kết thức Sylvester trong các bộ giải hệ đa thức tự động (CAS).`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Hệ đối xứng loại I &amp; Hàm mục tiêu bất đối xứng):</b> Giải tìm <code>(S, P)</code> thỏa <code>S<sup>2</sup> ≥ 4P</code>; khi cực đại hóa biểu thức lệch vai trò như <code>αx + βy</code> phải thử đủ cả hai hoán vị nghiệm <code>(x<sub>1</sub>, x<sub>2</sub>)</code> và <code>(x<sub>2</sub>, x<sub>1</sub>)</code>.`,
        2: `<b>Công thức Đề 2 (Hệ đối xứng loại II bậc ba):</b> Phối hợp hiệu <span class="m-inline">f(x, y) − f(y, x) = (x − y)·G(x, y) = 0</span> với tổng <span class="m-inline">f(x, y) + f(y, x) = 0</span> (hoặc đổi biến song ánh <code>u = x + y, v = x − y</code>) để không bỏ sót nghiệm ngoài đường <code>y = x</code>.`,
        3: `<b>Công thức Đề 3 (Đồng bậc hóa hệ đẳng cấp bậc hai):</b> Từ <span class="m-inline">F<sub>1</sub>(x, y) = c<sub>1</sub></span> và <span class="m-inline">F<sub>2</sub>(x, y) = c<sub>2</sub></span>, lập phương trình thuần nhất <span class="m-inline">c<sub>2</sub>·F<sub>1</sub>(x, y) − c<sub>1</sub>·F<sub>2</sub>(x, y) = 0</span> rồi tách nhân tử theo tỉ số <code>x / y</code>.`,
        4: `<b>Công thức Đề 4 (Nhân tử hóa từ phương trình thuần nhất):</b> Khi một phương trình có sẵn dạng <span class="m-inline">a·x<sup>2</sup> + b·xy + c·y<sup>2</sup> = 0</span>, phân tích ngay thành <span class="m-inline">(x − k<sub>1</sub>y)(x − k<sub>2</sub>y) = 0</span> và dùng điều kiện miền dấu để chắt lọc trước khi thế.`
      }
    },

    419: {
      name: 'Bất Đẳng Thức Cộng Mẫu Engel (Cauchy–Schwarz), Tiếp Tuyến UCT & Cauchy Ngược Dấu',
      formulaHtml: `${frac('x<sub>1</sub><sup>2</sup>', 'y<sub>1</sub>')} + ${frac('x<sub>2</sub><sup>2</sup>', 'y<sub>2</sub>')} + ${frac('x<sub>3</sub><sup>2</sup>', 'y<sub>3</sub>')} ≥ ${frac('(x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub>)<sup>2</sup>', 'y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub>')} &nbsp;&nbsp;(∀y<sub>1</sub>, y<sub>2</sub>, y<sub>3</sub> &gt; 0)`,
      symbolsHtml: `<code>x<sub>i</sub> ∈ ℝ</code> là các căn tử số; <code>y<sub>i</sub> &gt; 0</code> là các mẫu số thực <b>dương nghiêm ngặt</b>; dấu đẳng thức xảy ra khi và chỉ khi <code>${frac('x<sub>1</sub>', 'y<sub>1</sub>')} = ${frac('x<sub>2</sub>', 'y<sub>2</sub>')} = ${frac('x<sub>3</sub>', 'y<sub>3</sub>')}</code> (điểm rơi tỉ lệ đồng nhất).`,
      operationHtml: `<b>Bản chất phép tính:</b> Ba kỹ thuật cốt lõi chinh phục câu Bất đẳng thức phân loại cuối đề Chuyên Toán: (1) <b>Cộng mẫu Engel</b>: nhân đồng bộ cả tử và mẫu để tử là bình phương còn tổng các mẫu khớp với biểu thức ràng buộc (hoặc biểu thức đối xứng <code>ab + bc + ca</code>); (2) <b>Hệ số bất định Tiếp tuyến (UCT)</b>: chặn tổng tách biến <code>∑ f(x<sub>i</sub>)</code> tại điểm rơi <code>x<sub>0</sub></code> bằng đường thẳng tiếp tuyến <code>m·x + n</code> thông qua phân tích hiệu số chứa bình phương không âm <code>(x − x<sub>0</sub>)<sup>2</sup> · Q(x) ≥ 0</code>; (3) <b>Cauchy ngược dấu</b>: tách <code>${frac('a', 'b<sup>2</sup> + 1')} = a − ${frac('ab<sup>2</sup>', 'b<sup>2</sup> + 1')}</code> để dùng dấu trừ lật lại chiều đánh giá AM–GM dưới mẫu.`,
      applicationsHtml: `<b>• Mạng điện trở song song &amp; Định lý Thomson:</b> Điện trở tương đương của các nhánh ghép nối tiếp – song song trong mạch vi điện tử tuân theo chính xác bất đẳng thức Cộng mẫu Engel.<br/><b>• Học máy &amp; Tối ưu lồi (Machine Learning):</b> Tiếp tuyến UCT là trường hợp sơ cấp của <i>cận dưới tựa tuyến tính (Subgradient Supporting Hyperplane)</i> dùng trong thuật toán hạ đạo hàm và phân kỳ Kullback–Leibler.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Cộng mẫu Engel đồng bộ trọng số):</b> Với ràng buộc <span class="m-inline">∑ w<sub>i</sub> x<sub>i</sub> = S</span>, viết <span class="m-inline">∑ ${frac('w<sub>i</sub>', 'x<sub>i</sub>')} = ∑ ${frac('w<sub>i</sub><sup>2</sup>', 'w<sub>i</sub> x<sub>i</sub>')} ≥ ${frac('(∑ w<sub>i</sub>)<sup>2</sup>', '∑ w<sub>i</sub> x<sub>i</sub>')}</span> (điểm rơi tại các <code>x<sub>i</sub></code> bằng nhau).`,
        2: `<b>Công thức Đề 2 (Nâng bậc tử số &amp; BĐT đối xứng cơ bản):</b> Nhân tử và mẫu với <code>a, b, c &gt; 0</code> đưa <span class="m-inline">∑ ${frac('a', 'b + c')} = ∑ ${frac('a<sup>2</sup>', 'ab + ac')}</span> về Engel kết hợp <span class="m-inline">(a + b + c)<sup>2</sup> ≥ 3(ab + bc + ca)</span>.`,
        3: `<b>Công thức Đề 3 (Phương pháp Tiếp tuyến UCT tại điểm rơi x₀):</b> Tìm <span class="m-inline">L(x) = f(x<sub>0</sub>) + k(x − x<sub>0</sub>)</span> sao cho hiệu số phân tích được dạng <span class="m-inline">L(x) − f(x) = (x − x<sub>0</sub>)<sup>2</sup> · R(x) ≥ 0</span> trên toàn miền biến số.`,
        4: `<b>Công thức Đề 4 (Kỹ thuật Cauchy ngược dấu):</b> Khử mẫu đảo chiều <span class="m-inline">${frac('u', 'v<sup>2</sup> + 1')} = u − ${frac('u v<sup>2</sup>', 'v<sup>2</sup> + 1')} ≥ u − ${frac('u v<sup>2</sup>', '2v')} = u − ${frac('uv', '2')}</span> (với <code>u, v &gt; 0</code>).`
      }
    },

    420: {
      name: 'Tương Giao Parabol y = ax² – Đường Thẳng, Viète Hình Học & Tiếp Tuyến Trên Oxy',
      formulaHtml: `ax<sup>2</sup> = kx + b &nbsp;⟺&nbsp; ax<sup>2</sup> − kx − b = 0 &nbsp;(a ≠ 0) &nbsp;;&nbsp; x<sub>1</sub> + x<sub>2</sub> = ${frac('k', 'a')}, &nbsp;&nbsp;x<sub>1</sub>x<sub>2</sub> = −${frac('b', 'a')}`,
      symbolsHtml: `<code>Δ = k<sup>2</sup> + 4ab</code> là biệt thức quyết định số điểm chung giữa Parabol <code>(P): y = ax<sup>2</sup></code> và đường thẳng <code>(d): y = kx + b</code>; <code>(x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>)</code> là tọa độ các giao điểm.`,
      operationHtml: `<b>Bản chất phép tính:</b> Ba chế độ tương giao được khóa chặt bởi dấu của <code>Δ</code>: <code>Δ &gt; 0</code> (cắt tại 2 điểm phân biệt, khi đó mới được kích hoạt hệ thức Viète), <code>Δ = 0</code> (tiếp xúc tại duy nhất 1 tiếp điểm có hoành độ nghiệm kép <code>x<sub>0</sub> = ${frac('k', '2a')}</code>), và <code>Δ &lt; 0</code> (không giao nhau). Đặc biệt, mọi giao điểm <code>A(x<sub>1</sub>, y<sub>1</sub>)</code> đều nằm trên <b>cả hai đồ thị</b>, nên việc thay <code>y<sub>1</sub> = kx<sub>1</sub> + b</code> giúp hạ bậc tức thì các biểu thức chứa tung độ về bậc nhất của hoành độ!`,
      applicationsHtml: `<b>• Thiết kế Chảo Ăng-ten Vệ tinh &amp; Đèn pha Ô tô:</b> Mọi chùm tia song song trục đối xứng phản xạ trên mặt gương Parabol đều hội tụ chính xác về tiêu điểm dựa trên tính chất góc nghiêng của tiếp tuyến Parabol.<br/><b>• Vật lý Quỹ đạo Ném xiên &amp; Kỹ thuật Cầu vòm:</b> Xác định điểm chạm của vật thể bay theo quỹ đạo parabol với mặt sườn đồi nghiêng bậc nhất <code>y = kx + b</code>.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Biến đổi tổng bình phương Viète):</b> Đặt chốt chặn <code>Δ &gt; 0</code> (hoặc <code>Δ' &gt; 0</code>) rồi áp dụng <span class="m-inline">x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub></span>.`,
        2: `<b>Công thức Đề 2 (Diện tích △OAB cắt trục tung Oy tại C(0, b)):</b> Khi hai giao điểm nằm hai phía <code>Oy</code> (<code>x<sub>1</sub> &lt; 0 &lt; x<sub>2</sub></code>), <span class="m-inline">S(OAB) = ${frac('1', '2')} · |b| · (x<sub>2</sub> − x<sub>1</sub>) = ${frac('1', '2')} · |b| · √[(x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 4x<sub>1</sub>x<sub>2</sub>]</span>.`,
        3: `<b>Công thức Đề 3 (Hạ bậc tung độ giao điểm bằng PT đường thẳng):</b> Thay <span class="m-inline">y<sub>1</sub> = kx<sub>1</sub> + b</span> vào biểu thức dạng <span class="m-inline">y<sub>1</sub> + kx<sub>2</sub></span> để gom trực tiếp về tổng đối xứng <span class="m-inline">k(x<sub>1</sub> + x<sub>2</sub>) + b</span>.`,
        4: `<b>Công thức Đề 4 (Điều kiện tiếp xúc Tiếp tuyến – Parabol):</b> Đường thẳng <code>y = kx + b</code> tiếp xúc <code>y = ax<sup>2</sup></code> tại <code>T(x<sub>0</sub>, y<sub>0</sub>)</code> <span class="m-inline">⇔ Δ = 0</span>, với <span class="m-inline">x<sub>0</sub> = ${frac('k', '2a')}</span> và <span class="m-inline">y<sub>0</sub> = ax<sub>0</sub><sup>2</sup></span>.`
      }
    },

    421: {
      name: 'Hệ Thức Lượng Giác Tam Giác (Heron, Sin, Cosin, Trung Tuyến) & Cực Trị Đường Tròn',
      formulaHtml: `S = √[p(p − a)(p − b)(p − c)] = p · r = ${frac('1', '2')}ab sin C &nbsp;;&nbsp; ${frac('a', 'sin A')} = 2R &nbsp;;&nbsp; m<sub>a</sub><sup>2</sup> = ${frac('2b<sup>2</sup> + 2c<sup>2</sup> − a<sup>2</sup>', '4')}`,
      symbolsHtml: `<code>a, b, c</code> là ba cạnh tam giác; <code>p = ${frac('a + b + c', '2')}</code> là <b>nửa chu vi</b>; <code>S</code> là diện tích; <code>r, R</code> lần lượt là bán kính đường tròn nội tiếp và ngoại tiếp; <code>m<sub>a</sub></code> là độ dài đường trung tuyến ứng với cạnh <code>a</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Định lý Cosin <code>a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc cos A</code> đóng vai trò cầu nối đại số hóa mọi góc và độ dài (cộng hai định lý Cosin ở hai góc kề bù tại trung điểm sinh ra công thức trung tuyến Apollonius). Trên đường tròn ngoại tiếp <code>(O; R)</code>, phép kẻ thêm <b>đường kính phụ <code>AD</code></b> kết nối trực tâm <code>H</code> với trung điểm <code>M</code> của <code>BC</code> qua hình bình hành <code>BHCD</code> (<code>AH = 2 · OM</code>). Khi điểm <code>M</code> di động trên nửa đường tròn đường kính <code>AB</code>, bất biến <code>MA<sup>2</sup> + MB<sup>2</sup> = AB<sup>2</sup></code> kết hợp BĐT Bunyakovsky giải gọn mọi cực trị bậc nhất <code>α · MA + β · MB</code>.`,
      applicationsHtml: `<b>• Định vị Tam giác Đạc Địa &amp; Bản đồ Số GIS:</b> Đo khoảng cách không thể tiếp cận (đỉnh núi, hải đảo) từ một cạnh đáy và các góc ngắm nhờ Định lý Sin và Định lý Cosin.<br/><b>• Cơ học Robot cánh tay (Inverse Kinematics):</b> Giải góc khớp khuỷu tay của robot công nghiệp 2 bậc tự do từ độ dài hai khâu và khoảng cách tới vật thể.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Heron &amp; Bán kính nội tiếp r):</b> Với nửa chu vi <span class="m-inline">p = ${frac('a + b + c', '2')}</span>, tính <span class="m-inline">S = √[p(p − a)(p − b)(p − c)]</span> rồi suy ra <span class="m-inline">r = ${frac('S', 'p')}</span>.`,
        2: `<b>Công thức Đề 2 (Định lý đường trung tuyến Apollonius):</b> Cộng hai định lý Cosin cho hai góc kề bù tại trung điểm <code>M</code> của <code>BC</code>: <span class="m-inline">AB<sup>2</sup> + AC<sup>2</sup> = 2 · AM<sup>2</sup> + ${frac('BC<sup>2</sup>', '2')}</span>.`,
        3: `<b>Công thức Đề 3 (Bổ đề Đường kính – Trực tâm H):</b> Với tâm ngoại tiếp <code>O</code> và trung điểm <code>M</code> của <code>BC</code>, luôn có <span class="m-inline">AH = 2 · OM = 2R|cos A|</span>, <span class="m-inline">BC = 2R sin A</span> và bất biến <span class="m-inline">BC<sup>2</sup> + AH<sup>2</sup> = 4R<sup>2</sup></span>.`,
        4: `<b>Công thức Đề 4 (Cực trị Bunyakovsky trên nửa đường tròn):</b> Từ <span class="m-inline">MA<sup>2</sup> + MB<sup>2</sup> = AB<sup>2</sup></span>, áp dụng <span class="m-inline">(α · MA + β · MB)<sup>2</sup> ≤ (α<sup>2</sup> + β<sup>2</sup>) · AB<sup>2</sup></span>, đạt cực đại khi <span class="m-inline">${frac('MA', 'α')} = ${frac('MB', 'β')}</span>.`
      }
    },

    422: {
      name: 'Cực Trị Tổ Hợp: Nguyên Lý Dirichlet Mở Rộng, Tô Màu Lưới & Đếm Hai Cách',
      formulaHtml: `N &nbsp;đối tượng → M &nbsp;lồng &nbsp;⟹&nbsp; ∃ &nbsp;lồng chứa ≥ ⌈${frac('N', 'M')}⌉ &nbsp;đối tượng &nbsp;;&nbsp; ∑<sub>i=1</sub><sup>m</sup> ∑<sub>j∈A<sub>i</sub></sub> 1 = ∑<sub>j=1</sub><sup>n</sup> ∑<sub>i: j∈A<sub>i</sub></sub> 1`,
      symbolsHtml: `<code>⌈x⌉</code> là số nguyên nhỏ nhất lớn hơn hoặc bằng <code>x</code> (hàm trần); vế phải là lược đồ <b>Đếm hai cách (Double Counting)</b> tính lực lượng bảng quan hệ liên thuộc theo từng hàng và theo từng cột.`,
      operationHtml: `<b>Bản chất phép tính:</b> Một bài toán cực trị Tổ hợp tìm ngưỡng nhỏ nhất <code>k<sub>min</sub></code> để mọi cấu hình cỡ <code>k</code> luôn có tính chất <code>P</code> bắt buộc phải khóa chặt <b>hai chiều</b>: (1) <b>Phản ví dụ ở mức <code>k<sub>min</sub> − 1</code></b>: xây dựng tường minh một cấu hình cỡ <code>k<sub>min</sub> − 1</code> không có tính chất <code>P</code>; (2) <b>Chứng minh bất khả kháng ở mức <code>k<sub>min</sub></code></b>: thiết kế <code>k<sub>min</sub> − 1</code> chiếc lồng (theo phần lẻ <code>n = 2<sup>a</sup> · m</code>, theo hình vuông con đường kính <code>d</code>, hoặc theo nhãn cặp ô cùng màu) rồi áp dụng Nguyên lý Dirichlet! Với bài toán bất biến giải đấu, phép <b>Đếm hai cách</b> tổng bậc và tổng bộ ba bắc cầu giúp triệt tiêu toàn bộ biến thiên cục bộ.`,
      applicationsHtml: `<b>• Thiết kế Hàm Băm &amp; An toàn Mật mã (Birthday Attack):</b> Đánh giá ngưỡng va chạm băm tất yếu theo nguyên lý Dirichlet trong bảng băm cơ sở dữ liệu và chữ ký số.<br/><b>• Xếp hạng Giải đấu Thể thao &amp; Thuật toán PageRank:</b> Phân tích tính bắc cầu và chu trình mâu thuẫn trong đồ thị có hướng xếp hạng Elo cờ vua và kết quả tìm kiếm Web.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Phân hoạch xích phần lẻ Paul Erdős):</b> Trong <code>{1..2m}</code>, viết duy nhất <span class="m-inline">n = 2<sup>a</sup> · q</span> (<code>q</code> lẻ có <code>m</code> giá trị) ⇒ tập <code>{m + 1..2m}</code> gồm <code>m</code> số chưa có cặp chia hết, còn chọn <code>m + 1</code> số luôn có cặp chia hết.`,
        2: `<b>Công thức Đề 2 (Dirichlet hình học theo đường kính miền con):</b> Phân hoạch miền lớn thành <code>M</code> miền con mà mỗi miền con có khoảng cách cực đại giữa 2 điểm <code>≤ d</code> ⇒ đặt <code>M + 1</code> điểm luôn có cặp cách nhau <code>≤ d</code>.`,
        3: `<b>Công thức Đề 3 (Tô màu bảng r hàng bằng c màu — Zarankiewicz):</b> Khi <code>r = c + 1</code>, mỗi cột luôn có ít nhất <code>1</code> cặp ô cùng màu trong tổng số <span class="m-inline">c · ${binom('c + 1', 2)}</span> nhãn <code>(cặp hàng, màu)</code> ⇒ ngưỡng cột nhỏ nhất là <span class="m-inline">n = c · ${binom('c + 1', 2)} + 1</span>.`,
        4: `<b>Công thức Đề 4 (Bất biến Đếm hai cách Giải đấu không hòa):</b> Với <code>n</code> đấu thủ, từ <span class="m-inline">w<sub>i</sub> + l<sub>i</sub> = n − 1</span> và <span class="m-inline">∑ w<sub>i</sub> = ∑ l<sub>i</sub> = ${binom('n', 2)}</span> luôn suy ra bất biến bậc hai <span class="m-inline">∑ w<sub>i</sub><sup>2</sup> = ∑ l<sub>i</sub><sup>2</sup></span>.`
      }
    },

    423: {
      name: 'Thuật Toán Loang Chiều Rộng BFS & Quy Hoạch Động (0/1 Knapsack, LIS, Coin Change)',
      formulaHtml: `d[v] = d[u] + 1 &nbsp;(BFS) &nbsp;;&nbsp; dp[w] = max(dp[w], &nbsp;dp[w − w<sub>i</sub>] + v<sub>i</sub>) &nbsp;;&nbsp; L[i] = 1 + max<sub>j&lt;i, A[j]&lt;A[i]</sub> L[j]`,
      symbolsHtml: `<code>d[v]</code> là số bước ngắn nhất từ đỉnh nguồn tới <code>v</code> trong Hàng đợi FIFO của BFS; <code>dp[w]</code> là giá trị tối ưu ở sức chứa <code>w</code>; <code>L[i]</code> là độ dài dãy con tăng nghiêm ngặt dài nhất kết thúc tại <code>A[i]</code>.`,
      operationHtml: `<b>Bản chất phép tính:</b> Điểm chung sâu sắc giữa <b>BFS</b> và <b>Quy hoạch động (Dynamic Programming)</b> là nguyên lý <i>Cấu trúc con tối ưu (Optimal Substructure)</i> của Richard Bellman: nghiệm tối ưu ở bước hiện tại được tổng hợp từ tất cả các trạng thái con tối ưu đã giải quyết trọn vẹn trước đó, nhờ vậy đánh bại hoàn toàn các quyết định <b>Tham lam (Greedy)</b> thiển cận cục bộ! Trên đồ thị không trọng số, BFS duyệt theo lớp sóng <code>d = 0, 1, 2, ...</code> đảm bảo lần chạm đích đầu tiên luôn là đường đi ngắn nhất; còn trong DP, thứ tự duyệt trạng thái (như duyệt ngược <code>w</code> trong 0/1 Knapsack) quyết định tính đúng đắn của bài toán.`,
      applicationsHtml: `<b>• Định tuyến Gói tin Internet &amp; Bản đồ Số:</b> Các bộ định tuyến mạng (Router OSPF) và hệ thống dẫn đường xe tự hành tìm lộ trình ít trạm chuyển tiếp nhất bằng BFS / Dijkstra.<br/><b>• Tin sinh học (So khớp chuỗi ADN) &amp; Tài chính định lượng:</b> Quy hoạch động LIS và Cái túi 0/1 là thuật toán cốt lõi để gióng hàng trình tự gen CRISPR và phân bổ danh mục đầu tư tối ưu dưới giới hạn vốn.`,
      examFormulas: {
        1: `<b>Công thức Đề 1 (Sóng loang BFS trên lưới có vật cản):</b> Khởi tạo <span class="m-inline">d[S] = 0</span> (không phải <code>1</code>!), đẩy vào <code>Queue</code> và loang sang các ô trống kề cạnh chưa thăm với <span class="m-inline">d[v] = d[u] + 1</span> trong thời gian <code>O(R · C)</code>.`,
        2: `<b>Công thức Đề 2 (Quy hoạch động Cái túi 0/1 một chiều):</b> Với mỗi món <code>(w<sub>i</sub>, v<sub>i</sub>)</code>, duyệt <code>w</code> <b>lùi từ <code>W</code> về <code>w<sub>i</sub></code></b> theo <span class="m-inline">dp[w] ← max(dp[w], dp[w − w<sub>i</sub>] + v<sub>i</sub>)</span> để mỗi món chỉ được chọn tối đa 1 lần.`,
        3: `<b>Công thức Đề 3 (Quy hoạch động Dãy con tăng dài nhất LIS):</b> Tính <span class="m-inline">L[i] = 1 + max({0} ∪ {L[j] : 1 ≤ j &lt; i, A[j] &lt; A[i]})</span> rồi lấy <span class="m-inline">LIS = max<sub>1≤i≤N</sub> L[i]</span> (hoặc duy trì mảng đuôi nhỏ nhất <code>tails</code> trong <code>O(N log N)</code>).`,
        4: `<b>Công thức Đề 4 (Quy hoạch động Đổi xu tối thiểu):</b> Khởi tạo <code>dp[0] = 0</code>, tính tuần tự <span class="m-inline">dp[s] = 1 + min<sub>c∈C, c≤s</sub> dp[s − c]</span> để tránh bẫy Tham lam trên hệ mệnh giá phi chính tắc.`
      }
    }
  };

  window.FORMULA_ENCYCLOPEDIA_V22 = Object.assign(
    window.FORMULA_ENCYCLOPEDIA_V22 || {},
    window.EXPANSION_FORMULAS_G9
  );
})();
