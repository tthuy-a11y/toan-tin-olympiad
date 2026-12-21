/* V23 — LỜI GIẢI & Ý TƯỞNG DẠY TỪ GỐC KHỐI LỚP 9 (64 ĐỀ: 401-1 .. 416-4) */
(function () {
  const probs = window.PROBLEMS_DATA || [];
  if (!probs.length) return;
  const { frac, binom } = window.MATH_HELPERS;
  const byId = {};
  probs.forEach(p => { byId[p.id] = p; });

  function upgradeExam(key, data) {
    const [idStr, exStr] = key.split('-');
    const p = byId[parseInt(idStr, 10)];
    if (!p) return;
    const ex = parseInt(exStr, 10);
    if (ex === 1) {
      if (data.thinkingHtml) p.thinkingHtml = data.thinkingHtml;
      if (data.solutionHtml && p.solutions && p.solutions[0]) p.solutions[0].bodyHtml = data.solutionHtml;
      if (data.sol1Html && p.solutions && p.solutions[1]) p.solutions[1].bodyHtml = data.sol1Html;
      if (data.sol2Html && p.solutions && p.solutions[2]) p.solutions[2].bodyHtml = data.sol2Html;
    } else {
      const sub = p['exam' + ex];
      if (!sub) return;
      if (data.thinkingHtml) sub.thinkingHtml = data.thinkingHtml;
      if (data.solutionHtml) sub.solutionHtml = data.solutionHtml;
      if (data.secondWayHtml) sub.secondWayHtml = data.secondWayHtml;
    }
  }

  /* ==========================================================================
     ĐỢT 1: CHUYÊN ĐỀ 401, 402, 403, 404 (16 ĐỀ: 401-1 .. 404-4)
     ========================================================================== */

  upgradeExam('401-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Định lý Viète &amp; Tổng lũy thừa <code>Sₙ</code> (cho người mới gặp lần đầu):</b><br/>
      • Khi phương trình bậc hai <code>ax² + bx + c = 0</code> có nghiệm thực (nhờ biệt thức <code>Δ = b² − 4ac ≥ 0</code>), <b>Định lý Viète</b> cho biết ngay <b>tổng hai nghiệm</b> <code>x₁ + x₂ = −b/a</code> và <b>tích hai nghiệm</b> <code>x₁x₂ = c/a</code> trực tiếp từ hệ số mà <i>không cần tính căn thức</i>! Ví dụ với <code>x² − 4x + 1 = 0</code> (<code>a = 1, b = −4, c = 1</code>), ta biết ngay <code>x₁ + x₂ = 4</code> và <code>x₁x₂ = 1</code>.<br/>
      • Ký hiệu <b><code>Sₙ = x₁ⁿ + x₂ⁿ</code></b> chỉ là cách viết gọn cho tổng lũy thừa bậc <code>n</code> của hai nghiệm (ở đây cần tính <code>S₄ = x₁⁴ + x₂⁴</code>).</p>
      <ol>
        <li><b>Tại sao không giải thẳng nghiệm lẻ rồi mũ 4 lên?</b> Nghiệm của đề là <code>2 ± √3</code>; nếu tự mũ 4 từng ngoặc rất dễ nhân nhầm hệ số căn, và cách đó sẽ tắc hoàn toàn nếu đề hỏi bậc 6, bậc 7 hoặc cho phương trình bậc ba!</li>
        <li><b>Chìa khóa mở bài toán:</b> Từ hằng đẳng thức <code>(A + B)² = A² + B² + 2AB</code>, chuyển vế được quy tắc vàng <b><code>A² + B² = (A + B)² − 2AB</code></b>. Chỉ cần áp dụng quy tắc này đúng <b>2 nhịp</b>: từ bậc 1 nhảy lên bậc 2 (<code>S₂</code>), rồi từ bậc 2 nhảy thẳng lên bậc 4 (<code>S₄</code>)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện có nghiệm thực &amp; đọc tổng, tích theo Viète):</b> Xét phương trình <code>x² − 4x + 1 = 0</code> có các hệ số <code>a = 1, b = −4, c = 1</code>. Ta tính biệt thức <code>Δ</code>:</p>
      <div class="math-block">Δ = b² − 4ac = (−4)² − 4 × 1 × 1 = 16 − 4 = 12 &gt; 0</div>
      <p>Vì <code>Δ &gt; 0</code> nên phương trình chắc chắn có hai nghiệm thực phân biệt <code>x₁, x₂</code>. Theo Định lý Viète, ta có tổng <code>S₁ = x₁ + x₂ = −(−4)/1 = 4</code> và tích <code>P = x₁x₂ = 1/1 = 1</code>.</p>
      <p><b>Bước 2 (Tính tổng bình phương <code>S₂ = x₁² + x₂²</code> từ tổng và tích):</b> Khai triển hằng đẳng thức <code>(x₁ + x₂)² = x₁² + 2x₁x₂ + x₂²</code>, sau đó trừ <code>2x₁x₂</code> ở cả hai vế:</p>
      <div class="math-block">S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 4² − 2 × 1 = 16 − 2 = 14</div>
      <p><b>Bước 3 (Bình phương nhịp thứ hai nâng từ bậc 2 lên bậc 4):</b> Áp dụng lại đúng quy tắc trên với <code>A = x₁²</code> và <code>B = x₂²</code>. Chú ý tích của chúng là <code>A · B = x₁²x₂² = (x₁x₂)²</code>:</p>
      <div class="math-block">S₄ = (x₁²)² + (x₂²)² = (x₁² + x₂²)² − 2(x₁x₂)² = 14² − 2 × 1² = 196 − 2 = 194</div>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Giải trực tiếp phương trình gốc được <code>x₁ = 2 + √3</code> và <code>x₂ = 2 − √3</code>. Bình phương được <code>x₁² = 7 + 4√3</code>, bình phương lần nữa <code>x₁⁴ = 49 + 56√3 + 48 = 97 + 56√3</code>; tương tự <code>x₂⁴ = 97 − 56√3</code>. Cộng lại phần căn triệt tiêu sạch: <code>(97 + 56√3) + (97 − 56√3) = 194</code> (khớp 100%!). Vậy <b><code>S₄ = 194</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Xây dựng công thức Truy hồi Newton trực tiếp từ phương trình gốc):</b> Ý tưởng của Newton cực kỳ tự nhiên: vì <code>x₁, x₂</code> là nghiệm của <code>x² − 4x + 1 = 0</code> (với <code>Δ = 12 &gt; 0</code> và tích <code>x₁x₂ = 1 ≠ 0</code> nên cả hai nghiệm đều khác 0), mỗi nghiệm đều thỏa mãn <code>x² = 4x − 1</code>. Nhân cả hai vế của đẳng thức này với <code>x<sup>n−2</sup></code> (với <code>n ≥ 2</code>), ta được <code>xⁿ = 4x<sup>n−1</sup> − x<sup>n−2</sup></code>.</p>
      <p><b>Bước 2 (Cộng hai nghiệm để tạo dây chuyền tính <code>Sₙ</code>):</b> Viết đẳng thức trên cho <code>x₁</code> và cho <code>x₂</code> rồi cộng vế theo vế, ta thu được công thức truy hồi bậc hai:</p>
      <div class="math-block">Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub> &nbsp;&nbsp;(với cơ sở S₀ = x₁⁰ + x₂⁰ = 1 + 1 = 2, &nbsp;S₁ = x₁ + x₂ = 4)</div>
      <p><b>Bước 3 (Tính tuần tự từng bậc từ 2 đến 4 không cần khai căn):</b><br/>
      • Với <code>n = 2</code>: <code>S₂ = 4 × S₁ − S₀ = 4 × 4 − 2 = 16 − 2 = 14</code>.<br/>
      • Với <code>n = 3</code>: <code>S₃ = 4 × S₂ − S₁ = 4 × 14 − 4 = 56 − 4 = 52</code>.<br/>
      • Với <code>n = 4</code>: <code>S₄ = 4 × S₃ − S₂ = 4 × 52 − 14 = 208 − 14 = <b>194</b></code>!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Giải nghiệm căn thức liên hợp &amp; bình phương từng nấc):</b> Từ <code>x² − 4x + 1 = 0 ⇔ (x − 2)² = 3</code>, ta tìm được hai nghiệm liên hợp <code>x₁ = 2 + √3</code> và <code>x₂ = 2 − √3</code>. Tính bình phương từng nghiệm: <code>x₁² = 4 + 4√3 + 3 = 7 + 4√3</code> và <code>x₂² = 7 − 4√3</code>.</p>
      <p><b>Bước 2 (Nâng lên bậc 4 &amp; cộng khử phần vô tỉ):</b> Bình phương tiếp lần thứ hai: <code>x₁⁴ = (7 + 4√3)² = 49 + 56√3 + 16 × 3 = 97 + 56√3</code>, và tương tự <code>x₂⁴ = (7 − 4√3)² = 97 − 56√3</code>. Khi cộng lại, hai hạng tử chứa căn <code>+56√3</code> và <code>−56√3</code> tự triệt tiêu hoàn toàn:</p>
      <div class="math-block">S₄ = (97 + 56√3) + (97 − 56√3) = 97 + 97 = <b>194</b></div>
      <p><b>Bước 3 (Giải mã hiện tượng số học thú vị trên máy tính cầm tay):</b> Vì <code>√3 ≈ 1.732</code> nên nghiệm nhỏ <code>x₂ = 2 − √3 ≈ 0.268</code> nằm giữa <code>0</code> và <code>1</code>, kéo theo <code>x₂⁴ ≈ 0.0052</code> cực nhỏ! Do đó <code>(2 + √3)⁴ = 194 − x₂⁴ ≈ 193.9948</code> sát nút số nguyên <code>194</code> (phần nguyên của <code>(2 + √3)⁴</code> bằng <code>193</code>).</p>
    `
  });

  upgradeExam('401-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Tổng lũy thừa bậc lẻ <code>S₅</code> &amp; Truy hồi Newton:</b><br/>
      • Nhắc lại từ <b>Định lý Viète</b> cho <code>x² − 4x + 1 = 0</code>: không cần giải căn thức, ta đọc ngay tổng hai nghiệm <code>S₁ = x₁ + x₂ = 4</code> và tích hai nghiệm <code>P = x₁x₂ = 1</code>.<br/>
      • Khác với bậc chẵn <code>S₄</code> (chỉ cần bình phương từ <code>S₂</code>), số mũ <b><code>5</code> là số lẻ</b> nên không thể là bình phương của một bậc nguyên nào cả!</p>
      <ol>
        <li><b>Làm sao chạm tới số mũ lẻ <code>5</code> bằng phép nhân đại số quen thuộc?</b> Hãy tách <code>5 = 2 + 3</code>! Nếu lấy tổng bậc hai <code>(x₁² + x₂²)</code> nhân với tổng bậc ba <code>(x₁³ + x₂³)</code>, hai tích chính sẽ sinh ra đúng <code>x₁⁵ + x₂⁵</code>, còn hai tích chéo dư ra là <code>x₁²x₂³ + x₂²x₁³</code> đều rút gọn được đẹp mắt theo tích <code>x₁x₂</code>!</li>
        <li><b>Vì sao ghép <code>2 + 3</code> tối ưu hơn ghép <code>1 + 4</code>?</b> Vì chỉ cần tính <code>S₂</code> và <code>S₃</code> (không tốn công tính <code>S₄</code>), đồng thời hai tích chéo có chung nhân tử <code>(x₁x₂)²</code> nên phần dư chỉ còn lại <code>(x₁x₂)²(x₁ + x₂)</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện có nghiệm thực &amp; tính tổng bậc hai <code>S₂</code>):</b> Phương trình <code>x² − 4x + 1 = 0</code> có <code>Δ = (−4)² − 4(1)(1) = 12 &gt; 0</code> nên có hai nghiệm thực phân biệt <code>x₁, x₂</code>. Theo Định lý Viète: <code>S₁ = x₁ + x₂ = 4</code> và <code>P = x₁x₂ = 1</code>. Ta tính tổng bình phương:</p>
      <div class="math-block">S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 4² − 2 × 1 = 16 − 2 = 14</div>
      <p><b>Bước 2 (Chứng minh công thức bậc ba &amp; tính <code>S₃ = x₁³ + x₂³</code>):</b> Từ hằng đẳng thức lập phương <code>(x₁ + x₂)³ = x₁³ + x₂³ + 3x₁x₂(x₁ + x₂)</code>, chuyển cụm <code>3x₁x₂(x₁ + x₂)</code> sang vế trái được:</p>
      <div class="math-block">S₃ = x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) = 4³ − 3 × 1 × 4 = 64 − 12 = 52</div>
      <p><b>Bước 3 (Nhân ghép bậc 2 với bậc 3 để rút <code>S₅</code> không bỏ bước):</b> Nhân phân phối từng hạng tử của tích <code>S₂ · S₃</code>:</p>
      <div class="math-block">(x₁² + x₂²)(x₁³ + x₂³) = x₁⁵ + x₁²x₂³ + x₂²x₁³ + x₂⁵ = (x₁⁵ + x₂⁵) + x₁²x₂²(x₁ + x₂)</div>
      <p>Chuyển phần dư <code>(x₁x₂)²(x₁ + x₂) = P² · S₁</code> sang vế kia rồi thay số: <code>S₅ = S₂ · S₃ − P² · S₁ = 14 × 52 − 1² × 4 = 728 − 4 = 724</code>.</p>
      <p><b>Bước 4 (Thử lại bằng Truy hồi Newton &amp; Kết luận):</b> Vì mỗi nghiệm thỏa <code>x² = 4x − 1</code> nên <code>Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub></code>: từ <code>S₂ = 14, S₃ = 52</code> suy ra <code>S₄ = 4(52) − 14 = 194</code> và <code>S₅ = 4(194) − 52 = 776 − 52 = 724</code> (khớp tuyệt đối!). Vậy <b><code>S₅ = 724</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dây chuyền Truy hồi Newton &amp; Kiểm chứng bằng Nhị thức Pascal bậc 5):</b><br/>
      • <b>Con đường Truy hồi Newton (Nhanh nhất cho phòng thi AIME):</b> Từ phương trình gốc <code>x² − 4x + 1 = 0</code> (có <code>Δ = 12 &gt; 0</code> và <code>x₁x₂ = 1 ≠ 0</code>), nhân hai vế của <code>x² = 4x − 1</code> với <code>x<sup>n−2</sup></code> rồi cộng theo hai nghiệm được <code>Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub></code>. Xuất phát từ <code>S₀ = 1 + 1 = 2</code> và <code>S₁ = 4</code>, ta tính một mạch:<br/>
      <code>S₂ = 4(4) − 2 = 14</code> → <code>S₃ = 4(14) − 4 = 52</code> → <code>S₄ = 4(52) − 14 = 194</code> → <code>S₅ = 4(194) − 52 = 776 − 52 = <b>724</b></code>.<br/>
      • <b>Kiểm chứng độc lập bằng khai triển bậc 5:</b> Khai triển <code>(x₁ + x₂)⁵ = (x₁⁵ + x₂⁵) + 5x₁x₂(x₁³ + x₂³) + 10(x₁x₂)²(x₁ + x₂)</code>. Thay <code>x₁ + x₂ = 4, x₁x₂ = 1, S₃ = 52</code> vào được <code>4⁵ = S₅ + 5(1)(52) + 10(1²)(4) ⇒ 1024 = S₅ + 260 + 40 ⇒ S₅ = 1024 − 300 = <b>724</b></code>!</p>
    `
  });

  upgradeExam('401-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Biểu thức Đối xứng vs Bất đối xứng trong Viète:</b><br/>
      • Một biểu thức gọi là <b>đối xứng</b> nếu ta đổi chỗ <code>x₁</code> và <code>x₂</code> cho nhau mà biểu thức vẫn y nguyên (ví dụ <code>x₁ + x₂</code>, <code>x₁x₂</code>, hay <code>x₁⁴ + x₂⁴</code>). Mọi biểu thức đối xứng đều tính được ngay từ tổng và tích của Định lý Viète.<br/>
      • Ngược lại, biểu thức <code>M = x₁⁴ + 5x₂³ − 2x₂²</code> bị <b>"lệch vai" (bất đối xứng)</b>: <code>x₁</code> mang mũ 4, còn <code>x₂</code> lại mang mũ 3 và mũ 2!</p>
      <ol>
        <li><b>Tại sao tính trực tiếp bị kẹt?</b> Định lý Viète không phân biệt ai là <code>x₁</code>, ai là <code>x₂</code>, nên hễ biểu thức còn lệch vai giữa hai nghiệm thì chưa thể thay tổng <code>x₁ + x₂ = 5</code> và tích <code>x₁x₂ = 2</code> vào được!</li>
        <li><b>Dấu hiệu mở khóa trên đề bài:</b> Nhìn kỹ cụm lệch <code>5x₂³ − 2x₂² = x₂²(5x₂ − 2)</code> — hai con số <code>5</code> và <code>2</code> trùng khít với phương trình gốc <code>x² − 5x + 2 = 0</code>! Vì <code>x₂</code> là nghiệm nên <code>x₂² − 5x₂ + 2 = 0 ⇔ 5x₂ − 2 = x₂²</code>, biến toàn bộ cụm lệch thành đúng <code>x₂⁴</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện có nghiệm phân biệt &amp; áp dụng Định lý Viète):</b> Phương trình <code>x² − 5x + 2 = 0</code> có biệt thức <code>Δ = (−5)² − 4 × 1 × 2 = 25 − 8 = 17 &gt; 0</code>, nên có hai nghiệm thực phân biệt <code>x₁, x₂</code>. Theo hệ thức Viète, ta có:</p>
      <div class="math-block">x₁ + x₂ = 5 &nbsp;&nbsp;và&nbsp;&nbsp; x₁x₂ = 2</div>
      <p><b>Bước 2 (Dùng định nghĩa nghiệm trên phương trình gốc để khử tính bất đối xứng):</b> Vì <code>x₂</code> là một nghiệm của phương trình <code>x² − 5x + 2 = 0</code>, khi thay <code>x = x₂</code> vào phương trình gốc ta luôn có đẳng thức đúng: <code>x₂² − 5x₂ + 2 = 0</code>. Chuyển <code>−5x₂ + 2</code> sang vế phải được <code>x₂² = 5x₂ − 2</code>. Bây giờ đặt nhân tử chung <code>x₂²</code> cho hai hạng tử sau của <code>M</code>:</p>
      <div class="math-block">5x₂³ − 2x₂² = x₂²(5x₂ − 2) = x₂² · x₂² = x₂⁴</div>
      <p>Thay kết quả này vào đề bài, biểu thức lệch biến thành tổng đối xứng quen thuộc: <code>M = x₁⁴ + x₂⁴</code>.</p>
      <p><b>Bước 3 (Bình phương hai nhịp tính <code>x₁⁴ + x₂⁴</code> không bỏ bước):</b><br/>
      • Nhịp 1 (tổng bình phương): <code>S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 5² − 2 × 2 = 25 − 4 = 21</code>.<br/>
      • Nhịp 2 (tổng bậc bốn): <code>M = (x₁² + x₂²)² − 2(x₁x₂)² = 21² − 2 × 2² = 441 − 8 = 433</code>.</p>
      <p><b>Bước 4 (Thử lại bằng quy tắc hạ bậc tuyến tính &amp; Kết luận):</b> Với mọi nghiệm <code>x</code> thỏa <code>x² = 5x − 2</code>, ta có <code>x⁴ = (5x − 2)² = 25x² − 20x + 4 = 25(5x − 2) − 20x + 4 = 105x − 46</code>. Cộng cho hai nghiệm: <code>M = (105x₁ − 46) + (105x₂ − 46) = 105 × 5 − 92 = 525 − 92 = 433</code> (khớp 100%!). Vậy <b><code>M = 433</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Kỹ thuật Hạ bậc toàn bộ xuống bậc nhất <code>ax + b</code> — Giải mọi biểu thức đa thức bất kỳ):</b><br/>
      • Với <code>Δ = 17 &gt; 0</code>, cả hai nghiệm <code>x₁, x₂</code> đều tuân theo quy tắc hạ bậc <code>x² = 5x − 2</code> (cứ hễ thấy <code>x²</code> là thay bằng <code>5x − 2</code> để giảm bậc xuống):<br/>
      &nbsp;&nbsp;– Hạ bậc phần của <code>x₁</code>: <code>x₁⁴ = (x₁²)² = (5x₁ − 2)² = 25x₁² − 20x₁ + 4 = 25(5x₁ − 2) − 20x₁ + 4 = 125x₁ − 50 − 20x₁ + 4 = 105x₁ − 46</code>.<br/>
      &nbsp;&nbsp;– Hạ bậc phần của <code>x₂</code>: <code>5x₂³ − 2x₂² = 5x₂(5x₂ − 2) − 2(5x₂ − 2) = 25x₂² − 20x₂ + 4 = 25(5x₂ − 2) − 20x₂ + 4 = 105x₂ − 46</code>.<br/>
      • Cộng hai phần lại và thay tổng Viète <code>x₁ + x₂ = 5</code>: <code>M = 105(x₁ + x₂) − 92 = 105 × 5 − 92 = 525 − 92 = <b>433</b></code>!</p>
    `
  });

  upgradeExam('401-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Phân thức đối xứng Viète &amp; Quy tắc kiểm tra mẫu số:</b><br/>
      • Theo <b>Định lý Viète</b> cho <code>x² − 6x + 2 = 0</code>, tổng hai nghiệm là <code>x₁ + x₂ = 6</code> và tích hai nghiệm là <code>x₁x₂ = 2</code> mà không cần giải căn thức.<br/>
      • Trước khi quy đồng hai phân số <code>A/B + C/D = (A·D + B·C)/(B·D)</code>, trong bài tự luận Toán Lớp 9 luôn phải có 1 dòng kiểm tra <b>mẫu số khác 0</b>: vì tích <code>x₁x₂ = 2 ≠ 0</code> nên chắc chắn cả <code>x₁</code> lẫn <code>x₂</code> đều khác <code>0</code>!</p>
      <ol>
        <li><b>Tại sao quy đồng mẫu chung là chìa khóa duy nhất?</b> Để rời từng phân số <code>x₁³/x₂</code> thì tử và mẫu là hai nghiệm khác nhau không rút gọn được; nhưng vừa quy đồng mẫu chung <code>x₁x₂</code>, tử số trở thành <code>x₁³ · x₁ + x₂³ · x₂ = x₁⁴ + x₂⁴</code> đối xứng hoàn hảo!</li>
        <li><b>Bẫy dấu dễ sai nhất phòng thi:</b> Khi tính <code>x₁⁴ + x₂⁴ = (x₁² + x₂²)² − 2(x₁x₂)²</code>, tích hai nghiệm ở đây là <code>P = 2</code> (chứ không phải <code>1</code>!), nên phải trừ đi <code>2 × 2² = 8</code> chứ không được trừ <code>2 × 2 = 4</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện nghiệm thực &amp; điều kiện mẫu khác 0):</b> Phương trình <code>x² − 6x + 2 = 0</code> có biệt thức <code>Δ = (−6)² − 4 × 1 × 2 = 36 − 8 = 28 &gt; 0</code> nên có hai nghiệm thực phân biệt <code>x₁, x₂</code>. Theo Định lý Viète: <code>S₁ = x₁ + x₂ = 6</code> và <code>P = x₁x₂ = 2</code>. Vì tích <code>x₁x₂ = 2 ≠ 0</code> nên chắc chắn <code>x₁ ≠ 0</code> và <code>x₂ ≠ 0</code>, do đó biểu thức phân thức <code>K</code> hoàn toàn xác định.</p>
      <p><b>Bước 2 (Quy đồng mẫu thức chung đưa về tổng lũy thừa bậc bốn):</b> Quy đồng hai phân thức với mẫu chung <code>x₁x₂</code>:</p>
      <div class="math-block">K = ${frac('x₁³', 'x₂')} + ${frac('x₂³', 'x₁')} = ${frac('x₁³ · x₁ + x₂³ · x₂', 'x₁x₂')} = ${frac('x₁⁴ + x₂⁴', 'x₁x₂')}</div>
      <p><b>Bước 3 (Tính tuần tự <code>S₂</code> rồi <code>S₄</code> và chia cho tích nghiệm):</b><br/>
      • Tính tổng bình phương: <code>S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 6² − 2 × 2 = 36 − 4 = 32</code>.<br/>
      • Tính tổng bậc bốn (cẩn thận bình phương tích <code>P² = 2² = 4</code>): <code>S₄ = x₁⁴ + x₂⁴ = (x₁² + x₂²)² − 2(x₁x₂)² = 32² − 2 × 2² = 1024 − 8 = 1016</code>.<br/>
      • Thay vào phân thức: <code>K = 1016 ÷ 2 = 508</code>.</p>
      <p><b>Bước 4 (Thử lại bằng Truy hồi Newton &amp; Kết luận):</b> Mỗi nghiệm thỏa <code>x² = 6x − 2</code> nên <code>Sₙ = 6S<sub>n−1</sub> − 2S<sub>n−2</sub></code> với <code>S₀ = 2, S₁ = 6</code>: tính được <code>S₂ = 36 − 4 = 32</code>, <code>S₃ = 6(32) − 2(6) = 180</code>, <code>S₄ = 6(180) − 2(32) = 1080 − 64 = 1016 ⇒ K = 1016 / 2 = 508</code> (khớp 100%!). Vậy <b><code>K = 508</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dùng Truy hồi Newton không sợ nhầm mũ <code>P²</code> &amp; Kiểm chứng bằng nghiệm căn thức):</b><br/>
      • <b>Truy hồi Newton từng bậc:</b> Từ <code>x² − 6x + 2 = 0 ⇒ xⁿ = 6x<sup>n−1</sup> − 2x<sup>n−2</sup></code>, cộng theo hai nghiệm được <code>Sₙ = 6S<sub>n−1</sub> − 2S<sub>n−2</sub></code> với <code>S₀ = 2, S₁ = 6</code>:<br/>
      <code>S₂ = 6(6) − 2(2) = 32</code> → <code>S₃ = 6(32) − 2(6) = 192 − 12 = 180</code> → <code>S₄ = 6(180) − 2(32) = 1080 − 64 = 1016</code>.<br/>
      Chia cho mẫu <code>x₁x₂ = 2</code> được ngay <code>K = 1016 ÷ 2 = <b>508</b></code>.<br/>
      • <b>Kiểm chứng trực tiếp bằng căn thức:</b> Hai nghiệm là <code>x = 3 ± √7</code>, có <code>1/x₂ = x₁ / 2</code> và <code>1/x₁ = x₂ / 2</code>, nên <code>K = (x₁⁴ + x₂⁴)/2</code>. Tính <code>(3 ± √7)² = 16 ± 6√7 ⇒ (3 ± √7)⁴ = 256 + 252 ± 192√7 = 508 ± 192√7</code>, trung bình cộng đúng bằng <b><code>508</code></b>!</p>
    `
  });

  upgradeExam('402-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Tiếp xúc ngoài &amp; Tiếp tuyến vuông góc (hình ảnh hai bánh xe trên mặt đường):</b><br/>
      • Khi hai hình tròn bán kính <code>A</code> và <code>B</code> chạm khít vào nhau từ bên ngoài (gọi là <b>tiếp xúc ngoài</b>), đoạn thẳng nối hai tâm đi thẳng qua điểm chạm nên có độ dài đúng bằng <b>tổng hai bán kính <code>A + B</code></b>.<br/>
      • Khi bánh xe chạm mặt đường phẳng <code>d</code> tại điểm <code>T</code> (gọi là <b>tiếp điểm</b>), bán kính nối từ tâm bánh xe xuống <code>T</code> luôn dựng thẳng đứng <b>vuông góc <code>90°</code></b> với mặt đất <code>d</code>!</p>
      <ol>
        <li><b>Tại sao chưa tính ngay được bán kính viên bi nhỏ <code>r</code>?</b> Vì ba tâm <code>O₁, O, O₂</code> nằm lơ lửng ở ba độ cao khác nhau (<code>9 cm</code>, <code>r cm</code>, <code>4 cm</code>); nếu nối tam giác ba tâm sẽ ra tam giác thường rất khó tính!</li>
        <li><b>Chìa khóa mở bài toán:</b> Chiếu cả ba tâm thẳng góc xuống mặt đất <code>d</code> tại ba tiếp điểm <code>T₁, T, T₂</code>! Kẻ một đường ngang từ tâm nhỏ sang bán kính lớn sẽ cắt hình thang vuông thành một <b>tam giác vuông</b> có cạnh huyền <code>A + B</code> và cạnh đứng <code>A − B</code>, tính ra ngay đoạn mặt đất bằng Pythagoras: <b><code>2√(A·B)</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh bổ đề khoảng cách hai tiếp điểm trên mặt đất bằng <code>2√(AB)</code>):</b> Xét hai đường tròn bất kỳ tâm <code>I₁</code> (bán kính <code>A</code>) và <code>I₂</code> (bán kính <code>B</code>, giả sử <code>A ≥ B</code>) nằm cùng phía mặt đất <code>d</code>, tiếp xúc ngoài với nhau và tiếp xúc với <code>d</code> tại <code>M₁, M₂</code>. Khi đó <code>I₁I₂ = A + B</code>, còn <code>I₁M₁ = A</code> và <code>I₂M₂ = B</code> cùng vuông góc với <code>d</code>. Từ <code>I₂</code> kẻ <code>I₂H ⊥ I₁M₁</code> tại <code>H</code>: tứ giác <code>HM₁M₂I₂</code> có 3 góc vuông nên là hình chữ nhật, suy ra <code>I₂H = M₁M₂</code> và <code>I₁H = A − B</code>. Áp dụng định lý Pythagoras trong tam giác vuông <code>△I₁HI₂</code>:</p>
      <div class="math-block">M₁M₂ = I₂H = √((A + B)² − (A − B)²) = √((A² + 2AB + B²) − (A² − 2AB + B²)) = √(4AB) = 2√(AB)</div>
      <p><b>Bước 2 (Áp dụng bổ đề 3 lần và ghép đoạn thẳng trên mặt đất <code>d</code>):</b> Gọi <code>T₁, T, T₂</code> lần lượt là điểm chạm mặt đất của bánh xe lớn <code>(R₁ = 9)</code>, viên bi nhỏ <code>(r)</code> và bánh xe vừa <code>(R₂ = 4)</code>. Theo bổ đề Bước 1: <code>T₁T = 2√(9r) = 6√r</code>, <code>TT₂ = 2√(4r) = 4√r</code>, và khoảng cách tổng giữa hai bánh xe lớn là <code>T₁T₂ = 2√(9 × 4) = 2 × 6 = 12 cm</code>. Vì viên bi <code>(r)</code> nằm lọt ở khe dưới giữa hai bánh xe nên <code>T</code> nằm giữa <code>T₁</code> và <code>T₂</code>:</p>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 6√r + 4√r = 12</div>
      <p><b>Bước 3 (Giải phương trình căn thức tìm <code>r</code>):</b> Cộng hai hạng tử đồng dạng <code>10√r = 12 ⇒ √r = 12/10 = 6/5</code>. Bình phương hai vế dương được: <code>r = (6/5)² = 36/25 = 1.44 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>r = 1.44</code> (<code>√r = 1.2</code>) vào hai đoạn con: <code>T₁T = 6 × 1.2 = 7.2 cm</code> và <code>TT₂ = 4 × 1.2 = 4.8 cm</code>; cộng lại <code>7.2 + 4.8 = 12 cm = T₁T₂</code> (khớp tuyệt đối!). Vậy bán kính viên bi nhỏ là <b><code>r = ${frac('36', '25')} = 1.44 cm</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Dẫn xuất Công thức Nghịch đảo Căn từ đẳng thức cộng tiếp điểm):</b> Với ba đường tròn bán kính <code>R₁, R₂, r</code> cùng nằm một phía mặt đất <code>d</code>, đôi một tiếp xúc ngoài và <code>(r)</code> nằm lọt ở khe giữa, đẳng thức cộng ba tiếp điểm trên <code>d</code> cho ta <code>2√(R₁r) + 2√(R₂r) = 2√(R₁R₂)</code>.</p>
      <p><b>Bước 2 (Chia hai vế cho <code>2√(R₁R₂r) &gt; 0</code> để tách riêng từng bán kính):</b> Thực hiện phép chia từng số hạng ở cả hai vế cho tích căn <code>2√R₁ · √R₂ · √r</code>, các căn ở tử và mẫu triệt tiêu gọn gàng thành <b>Hệ thức Nghịch đảo Căn</b> nổi tiếng:</p>
      <div class="math-block">${frac('1', '√r')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')} = ${frac('1', '√9')} + ${frac('1', '√4')} = ${frac('1', '3')} + ${frac('1', '2')} = ${frac('5', '6')}</div>
      <p><b>Bước 3 (Nghịch đảo &amp; bình phương chốt đáp số):</b> Từ <code>1/√r = 5/6</code> lấy nghịch đảo được <code>√r = 6/5 = 1.2</code>, bình phương hai vế thu được <code>r = ${frac('36', '25')} = <b>1.44 cm</b></code>!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Khái niệm Độ cong Descartes <code>k = 1/R</code> từ gốc):</b> Nhà toán học René Descartes (1643) định nghĩa <b>độ cong</b> của đường tròn bán kính <code>R</code> là <code>k = 1/R</code> (đường tròn càng nhỏ càng cong gắt nên <code>k</code> càng lớn; riêng đường thẳng mặt đất <code>d</code> coi như đường tròn bán kính vô cùng lớn nên có độ cong <code>k₄ = 0</code>).</p>
      <p><b>Bước 2 (Áp dụng Định lý 4 đường tròn tiếp xúc Descartes):</b> Khi 3 đường tròn có độ cong <code>k₁ = 1/9</code>, <code>k₂ = 1/4</code>, <code>k₃ = 1/r</code> cùng tiếp xúc ngoài với nhau và tiếp xúc mặt đất (<code>k₄ = 0</code>), định lý Descartes cho <code>(k₁ + k₂ + k₃)² = 2(k₁² + k₂² + k₃²)</code>, biến đổi tương đương thành:</p>
      <div class="math-block">(k₃ − k₁ − k₂)² = 4k₁k₂ &nbsp;⇔&nbsp; k₃ = (√k₁ ± √k₂)²</div>
      <p><b>Bước 3 (Chọn dấu đúng theo vị trí hình học):</b> Vì viên bi <code>(r)</code> nằm lọt ở khe hẹp giữa hai bánh xe nên <code>r &lt; 4 ⇒ k₃ &gt; k₂ &gt; k₁</code>, bắt buộc chọn dấu cộng: <code>√k₃ = √k₁ + √k₂ = 1/3 + 1/2 = 5/6 ⇒ k₃ = 25/36 ⇒ r = 1/k₃ = ${frac('36', '25')} = <b>1.44 cm</b></code>. <i>(Dấu trừ cho <code>√k₃ = 1/6 ⇒ r = 36 cm</code> ứng với bánh xe khổng lồ chạm ngoài cả hai bánh xe!).</i></p>
    `
  });

  upgradeExam('402-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hình thang vuông tiếp tuyến &amp; Phân số tối giản <code>a/b</code>:</b><br/>
      • Khi hai đường tròn bán kính <code>A</code> và <code>B</code> tiếp xúc ngoài với nhau trên cùng mặt đất phẳng <code>d</code>, nối hai tâm được cạnh xiên dài <code>A + B</code>, và hai bán kính hạ xuống hai điểm chạm đất <code>T₁, T₂</code> đều vuông góc <code>90°</code> với mặt đất <code>d</code> (tạo thành một <b>hình thang vuông</b>).<br/>
      • Yêu cầu nhập <b>phân số tối giản <code>a/b</code></b> nghĩa là tử số <code>a</code> và mẫu số <code>b</code> đã rút gọn hết mọi ước chung lớn hơn 1 (<code>ƯCLN(a, b) = 1</code>).</p>
      <ol>
        <li><b>Tại sao không thể cộng trực tiếp các bán kính theo phương ngang?</b> Vì tâm viên bi nhỏ <code>r</code> nằm thấp sát mặt đất, còn tâm hai bánh xe lớn nằm cao ở mức <code>16 cm</code> và <code>9 cm</code>, nên đường nối ba tâm bị gấp khúc!</li>
        <li><b>Chìa khóa mở bài toán:</b> Các tiếp điểm <code>T₁, T, T₂</code> đều nằm thẳng hàng trên mặt đất <code>d</code>! Nhờ Pythagoras trên hình thang vuông, khoảng cách ngang giữa hai điểm chạm đất luôn bằng <code>2√(A·B)</code>, và hai số <code>16 = 4²</code>, <code>9 = 3²</code> đều khai căn ra số nguyên cực đẹp!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh bổ đề đoạn tiếp tuyến chung trên mặt đất <code>2√(AB)</code>):</b> Với hai đường tròn bất kỳ tâm <code>I₁</code> (bán kính <code>A</code>) và <code>I₂</code> (bán kính <code>B</code>, <code>A ≥ B</code>) nằm cùng phía bờ <code>d</code>, tiếp xúc ngoài nhau (<code>I₁I₂ = A + B</code>) và chạm đất tại <code>M₁, M₂</code> (<code>I₁M₁ ⊥ d, I₂M₂ ⊥ d</code>), hạ <code>I₂H ⊥ I₁M₁</code> tạo hình chữ nhật <code>HM₁M₂I₂</code> và tam giác vuông <code>△I₁HI₂</code> có cạnh huyền <code>A + B</code>, cạnh đứng <code>A − B</code>. Theo định lý Pythagoras:</p>
      <div class="math-block">M₁M₂ = √((A + B)² − (A − B)²) = √(4AB) = 2√(AB)</div>
      <p><b>Bước 2 (Thiết lập phương trình cộng đoạn thẳng trên mặt đất <code>d</code>):</b> Gọi <code>T₁, T, T₂</code> lần lượt là điểm chạm mặt đất của <code>(R₁ = 16)</code>, viên bi nhỏ <code>(r)</code> và <code>(R₂ = 9)</code>. Áp dụng bổ đề Bước 1 cho từng cặp tiếp xúc ngoài: <code>T₁T = 2√(16r) = 8√r</code>, <code>TT₂ = 2√(9r) = 6√r</code> và <code>T₁T₂ = 2√(16 × 9) = 2 × 4 × 3 = 24 cm</code>. Vì viên bi nhỏ nằm lọt ở khe dưới giữa hai bánh xe (<code>r &lt; 9 &lt; 16</code>) nên tiếp điểm <code>T</code> nằm giữa <code>T₁</code> và <code>T₂</code>:</p>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 8√r + 6√r = 24</div>
      <p><b>Bước 3 (Giải tìm <code>r</code> và kiểm tra phân số tối giản):</b> Thu gọn vế trái được <code>14√r = 24</code>. Chia cả hai vế cho <code>2</code>: <code>7√r = 12 ⇔ √r = 12/7</code>. Bình phương hai vế dương thu được <code>r = (12/7)² = ${frac('144', '49')} cm</code>. Vì <code>12 = 2² × 3</code> không chia hết cho số nguyên tố <code>7</code> nên <code>ƯCLN(144, 49) = 1</code> (đã tối giản).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>√r = 12/7</code>, ta có <code>T₁T = 8 × (12/7) = 96/7 cm</code> và <code>TT₂ = 6 × (12/7) = 72/7 cm</code>; cộng lại <code>96/7 + 72/7 = 168/7 = 24 cm = T₁T₂</code> (khớp 100%!). Vậy bán kính cần tìm là <code>r = ${frac('144', '49')} cm</code> (đáp số phân số tối giản: <b><code>144/49</code></b>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Sử dụng Hệ thức Nghịch đảo Căn <code>1/√r = 1/√R₁ + 1/√R₂</code> giải trong 15 giây):</b><br/>
      • Từ đẳng thức cộng tiếp điểm <code>2√(R₁r) + 2√(R₂r) = 2√(R₁R₂)</code>, chia cả hai vế cho tích dương <code>2√(R₁R₂r)</code> ta thu được công thức tổng quát cho viên bi nằm ở khe giữa hai bánh xe:<br/>
      <code>1/√r = 1/√R₁ + 1/√R₂</code>.<br/>
      • Thay <code>√R₁ = √16 = 4</code> và <code>√R₂ = √9 = 3</code> vào công thức rồi quy đồng mẫu số chung <code>12</code>:<br/>
      <code>1/√r = 1/4 + 1/3 = 3/12 + 4/12 = 7/12</code>.<br/>
      • Nghịch đảo hai vế được <code>√r = 12/7</code>, sau đó bình phương hai vế cho ngay <code>r = ${frac('144', '49')} cm</code> (phân số tối giản <b><code>144/49</code></b>)!</p>
    `
  });

  upgradeExam('402-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Bài toán ngược 3 đường tròn tiếp xúc:</b><br/>
      • Nhắc lại tính chất hình học cơ bản: khi hai đường tròn bán kính <code>A, B</code> cùng tiếp xúc mặt đất <code>d</code> và chạm ngoài vào nhau, khoảng cách giữa hai điểm chạm đất của chúng luôn bằng <b><code>2√(A·B)</code></b> (nhờ định lý Pythagoras trên tam giác vuông có cạnh huyền <code>A + B</code> và cạnh đứng <code>|A − B|</code>).<br/>
      • Ở bài này đề <b>đảo ngược câu hỏi</b>: cho biết trước viên bi nhỏ nhất nằm ở khe giữa (<code>r = 4 cm</code>) và một bánh xe bên cạnh (<code>R₁ = 9 cm</code>), yêu cầu tìm bán kính bánh xe lớn còn lại (<code>R₂</code>)!</p>
      <ol>
        <li><b>Cạm bẫy dễ nhầm nhất khi đảo chiều bài toán:</b> Nhiều bạn quen tay lấy <code>1/√R₂ = 1/√9 + 1/√4</code> là <b>sai ngay</b>! Vì đường tròn nào nằm ở <i>khe giữa</i> thì tiếp điểm của nó mới nằm giữa hai tiếp điểm kia!</li>
        <li><b>Chìa khóa xác định đúng thứ tự trên mặt đất <code>d</code>:</b> Đề nêu rõ đường tròn nhỏ nhất <code>r = 4 cm</code> nằm ở khe giữa hai đường tròn kia, nên tiếp điểm <code>T</code> của <code>(4)</code> nằm giữa <code>T₁</code> của <code>(9)</code> và <code>T₂</code> của <code>(R₂)</code> ⇒ <code>T₁T + TT₂ = T₁T₂</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập công thức khoảng cách tiếp điểm từ hình thang vuông):</b> Gọi <code>(O₁; 9)</code>, <code>(O; 4)</code>, <code>(O₂; R₂)</code> là ba đường tròn cùng nằm một phía đường thẳng <code>d</code>, tiếp xúc với <code>d</code> lần lượt tại <code>T₁, T, T₂</code>. Hạ vuông góc từ tâm nhỏ hơn sang bán kính lớn hơn của mỗi cặp đường tròn tiếp xúc ngoài, định lý Pythagoras cho khoảng cách giữa hai tiếp điểm của cặp bán kính <code>(A, B)</code> là <code>√((A + B)² − (A − B)²) = 2√(AB)</code>.</p>
      <p><b>Bước 2 (Xác định vị trí điểm nằm giữa &amp; lập phương trình theo <code>√R₂</code>):</b> Vì đường tròn nhỏ nhất <code>(O; 4)</code> nằm ở khe giữa hai đường tròn lớn nên trên đường thẳng <code>d</code>, điểm <code>T</code> nằm giữa <code>T₁</code> và <code>T₂</code>. Thay công thức <code>2√(AB)</code> vào ba đoạn thẳng <code>T₁T</code>, <code>TT₂</code> và <code>T₁T₂</code>:</p>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 2√(9 × 4) + 2√(4 × R₂) = 2√(9 × R₂)</div>
      <p><b>Bước 3 (Khai căn từng hạng tử &amp; giải phương trình bậc nhất theo ẩn <code>t = √R₂</code>):</b> Đặt <code>t = √R₂ &gt; 0</code>. Vì <code>√(9 × 4) = √36 = 6</code>, <code>√(4 × R₂) = 2t</code> và <code>√(9 × R₂) = 3t</code>, phương trình trở thành:</p>
      <div class="math-block">2 × 6 + 2 × (2t) = 2 × (3t) &nbsp;⇔&nbsp; 12 + 4t = 6t &nbsp;⇔&nbsp; 2t = 12 &nbsp;⇔&nbsp; t = 6</div>
      <p>Từ <code>√R₂ = t = 6</code>, bình phương hai vế ta tìm được <code>R₂ = 6² = 36 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra với <code>R₁ = 9, r = 4, R₂ = 36</code>: ba đoạn trên đường thẳng <code>d</code> là <code>T₁T = 2√36 = 12 cm</code>, <code>TT₂ = 2√144 = 24 cm</code> và <code>T₁T₂ = 2√324 = 36 cm</code> ⇒ <code>12 + 24 = 36</code> (đúng tuyệt đối, đồng thời ba đoạn nối tâm <code>13, 40, 45</code> thỏa bất đẳng thức tam giác <code>13 + 40 &gt; 45</code>!). Vậy <b><code>R₂ = 36 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Giải ngược từ Hệ thức Nghịch đảo Căn trong 10 giây):</b><br/>
      • Vì đường tròn nhỏ nhất <code>r = 4 cm</code> nằm lọt ở khe giữa hai đường tròn lớn <code>R₁ = 9 cm</code> và <code>R₂</code>, hệ thức nghịch đảo căn bậc hai luôn có <code>1/√r</code> đóng vai trò là <b>tổng</b> của hai nghịch đảo kia:<br/>
      <code>1/√r = 1/√R₁ + 1/√R₂</code>.<br/>
      • Thay <code>√r = √4 = 2</code> và <code>√R₁ = √9 = 3</code> vào đẳng thức rồi chuyển vế trừ hai phân số:<br/>
      <code>1/√R₂ = 1/2 − 1/3 = 3/6 − 2/6 = 1/6</code>.<br/>
      • Lấy nghịch đảo được <code>√R₂ = 6</code>, bình phương hai vế thu được ngay <code>R₂ = 6² = <b>36 cm</b></code>!</p>
    `
  });

  upgradeExam('402-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Cấu trúc lặp "Thế hệ 2" &amp; Phân số tối giản <code>p/q</code>:</b><br/>
      • Hãy hình dung bạn phóng kính lúp vào khe hở bên trái giữa bánh xe lớn <code>R₁ = 9 cm</code>, viên bi thứ nhất <code>r₁ = 36/25 cm</code> và mặt đất phẳng <code>d</code>: hình dáng cái khe mới này <b>giống hệt 100%</b> cái khe ban đầu giữa hai bánh xe <code>R₁, R₂</code> và mặt đất!<br/>
      • Phân số <code>p/q</code> gọi là <b>tối giản</b> khi tử số <code>p</code> và mẫu số <code>q</code> là hai số nguyên dương không còn ước chung nào lớn hơn 1 (<code>ƯCLN(p, q) = 1</code>).</p>
      <ol>
        <li><b>Tại sao không nên giải lại hình thang vuông từ đầu với số thập phân?</b> Vì <code>r₁ = 36/25</code> là phân số; nếu đổi ra số thập phân rồi bình phương, cộng trừ sẽ rất rối!</li>
        <li><b>Chìa khóa mở bài toán:</b> Khi đặt đại lượng <code>u = 1/√R</code> (nghịch đảo căn bán kính), quy luật nhét viên bi mới vào khe giữa hai hình tròn tiếp xúc biến thành một <b>phép cộng phân số lớp 6</b> siêu gọn: <b><code>1/√r₂ = 1/√R₁ + 1/√r₁</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập hệ thức cho bộ ba đường tròn tiếp xúc tại khe mới):</b> Xét ba đường tròn gồm bánh xe lớn <code>(R₁ = 9)</code>, viên bi thứ nhất <code>(r₁ = 36/25)</code> và viên bi siêu nhỏ thứ hai <code>(r₂)</code>. Cả ba cùng nằm một phía mặt đất <code>d</code>, đôi một tiếp xúc ngoài với nhau và cùng chạm đất <code>d</code> lần lượt tại <code>T₁, T₀, T₂'</code>, trong đó <code>(r₂)</code> nằm lọt ở khe giữa nên <code>T₂'</code> nằm giữa <code>T₁</code> và <code>T₀</code>. Theo bổ đề đoạn tiếp tuyến chung <code>2√(AB)</code>:</p>
      <div class="math-block">T₁T₂' + T₂'T₀ = T₁T₀ &nbsp;⇔&nbsp; 2√(R₁r₂) + 2√(r₁r₂) = 2√(R₁r₁)</div>
      <p><b>Bước 2 (Chia hai vế cho <code>2√(R₁r₁r₂) &gt; 0</code> đưa về tổng nghịch đảo căn):</b> Chia từng hạng tử cho <code>2√R₁ · √r₁ · √r₂</code>, ta thu được công thức cộng tuyến tính:</p>
      <div class="math-block">${frac('1', '√r₂')} = ${frac('1', '√R₁')} + ${frac('1', '√r₁')}</div>
      <p><b>Bước 3 (Tính từng căn bậc hai &amp; cộng phân số không bỏ bước):</b><br/>
      • Với <code>R₁ = 9</code> thì <code>√R₁ = 3 ⇒ 1/√R₁ = 1/3 = 2/6</code>.<br/>
      • Với <code>r₁ = 36/25</code> thì <code>√r₁ = √(36/25) = 6/5 ⇒ 1/√r₁ = 5/6</code>.<br/>
      • Cộng hai phân số cùng mẫu <code>6</code>: <code>1/√r₂ = 2/6 + 5/6 = 7/6</code>. Nghịch đảo được <code>√r₂ = 6/7</code>, bình phương hai vế cho <code>r₂ = (6/7)² = ${frac('36', '49')} cm</code>.</p>
      <p><b>Bước 4 (Kiểm tra tối giản, kiểm tra hình học &amp; Kết luận):</b> Kiểm tra đoạn mặt đất: <code>T₁T₂' = 2√(9 × 36/49) = 36/7 cm</code> và <code>T₂'T₀ = 2√(36/25 × 36/49) = 72/35 cm</code>; tổng <code>36/7 + 72/35 = (180 + 72)/35 = 252/35 = 36/5 cm = 2√(9 × 36/25) = T₁T₀</code> (khớp 100%, và viên bi mới nằm hẳn bên trái <code>T₀ = 7.2 cm</code> nên không hề chạm bánh xe <code>R₂ = 4</code> ở <code>T₂ = 12 cm</code>!). Vì <code>36 = 2² × 3²</code> và <code>49 = 7²</code> có <code>ƯCLN(36, 49) = 1</code> nên <code>p = 36, q = 49</code> ⇒ Tổng <b><code>p + q = 36 + 49 = 85</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Giải trực tiếp phương trình khoảng cách tiếp điểm trên mặt đất không cần chia nghịch đảo):</b><br/>
      • Gọi <code>T₁</code> là điểm chạm đất của bánh xe <code>R₁ = 9</code>, <code>T₀</code> là điểm chạm đất của viên bi thứ nhất <code>r₁ = 36/25</code>, và <code>T'</code> là điểm chạm đất của viên bi mới <code>r₂</code> (<code>T'</code> nằm giữa <code>T₁</code> và <code>T₀</code>).<br/>
      • Theo bổ đề khoảng cách hai tiếp điểm <code>2√(AB)</code>:<br/>
      &nbsp;&nbsp;– Khoảng cách tổng: <code>T₁T₀ = 2 × √9 × √(36/25) = 2 × 3 × (6/5) = 36/5 cm</code>.<br/>
      &nbsp;&nbsp;– Hai đoạn con: <code>T₁T' = 2√(9r₂) = 6√r₂</code> và <code>T'T₀ = 2√((36/25)r₂) = (12/5)√r₂</code>.<br/>
      • Cộng hai đoạn con bằng đoạn tổng: <code>(6 + 12/5)√r₂ = 36/5 ⇔ (42/5)√r₂ = 36/5 ⇔ 42√r₂ = 36 ⇔ √r₂ = 6/7</code>.<br/>
      • Bình phương được <code>r₂ = ${frac('36', '49')} cm</code> (tối giản) ⇒ <code>p + q = 36 + 49 = <b>85</b></code>!</p>
    `
  });

  upgradeExam('403-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Chuỗi nhị phân, Truy hồi <code>F(n)</code> &amp; Dãy Fibonacci:</b><br/>
      • <b>Chuỗi nhị phân độ dài <code>n</code></b> chỉ là một dãy gồm <code>n</code> ô nối tiếp nhau, mỗi ô điền chữ số <code>0</code> hoặc <code>1</code> (ví dụ độ dài 3 có <code>010</code> là an toàn, còn <code>110</code> bị loại vì có hai số <code>1</code> đứng sát nhau tạo cụm <code>"11"</code>).<br/>
      • <b>Tư duy Truy hồi (Đệ quy)</b> là thay vì đếm thẳng ở cỡ lớn <code>n = 10</code>, ta gọi <code>F(n)</code> là đáp số cho độ dài <code>n</code> rồi tìm quy luật tính <code>F(n)</code> từ các cỡ nhỏ hơn <code>F(n − 1)</code> và <code>F(n − 2)</code>!</p>
      <ol>
        <li><b>Tại sao liệt kê thủ công ở <code>n = 10</code> chắc chắn thất bại?</b> Vì tổng cộng có tới <code>2¹⁰ = 1024</code> chuỗi nhị phân dài 10 ký tự — ngồi viết tay vừa mất cả giờ vừa dễ bỏ sót!</li>
        <li><b>Chìa khóa phân loại không trùng không sót:</b> Hãy nhìn vào <b>ký tự cuối cùng</b> (ô thứ <code>n</code>) của một mã khóa an toàn! Nó chỉ có thể là <code>0</code> (khi đó <code>n − 1</code> ô trước tự do miễn an toàn) hoặc là <code>1</code> (khi đó ô áp chót thứ <code>n − 1</code> <b>bắt buộc phải là <code>0</code></b> để chặn cụm <code>"11"</code>, còn <code>n − 2</code> ô đầu tự do miễn an toàn)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập bài toán tổng quát &amp; đếm trực tiếp 2 giá trị cơ sở nhỏ nhất):</b> Gọi <code>F(n)</code> là số mã khóa nhị phân an toàn (không chứa hai số <code>1</code> kề nhau) có độ dài <code>n</code>:<br/>
      • Với <code>n = 1</code>: cả hai chuỗi <code>0</code> và <code>1</code> đều hợp lệ ⇒ <code>F(1) = 2</code>.<br/>
      • Với <code>n = 2</code>: trong 4 chuỗi <code>00, 01, 10, 11</code> chỉ loại duy nhất <code>11</code> ⇒ <code>F(2) = 3</code>.</p>
      <p><b>Bước 2 (Phân hoạch theo chữ số cuối cùng để lập công thức truy hồi với <code>n ≥ 3</code>):</b> Mọi chuỗi an toàn độ dài <code>n</code> đều thuộc đúng một trong hai nhóm rời nhau sau:<br/>
      • <i>Nhóm 1 (Kết thúc bằng chữ số <code>0</code>, dạng <code>[chuỗi dài n−1]0</code>):</i> Bỏ số <code>0</code> cuối đi được một chuỗi an toàn dài <code>n − 1</code>; ngược lại ghép thêm số <code>0</code> vào đuôi bất kỳ chuỗi an toàn dài <code>n − 1</code> nào cũng không bao giờ sinh ra <code>"11"</code> ⇒ Nhóm 1 có đúng <code>F(n − 1)</code> chuỗi.<br/>
      • <i>Nhóm 2 (Kết thúc bằng chữ số <code>1</code>):</i> Để không tạo thành <code>"11"</code> ở hai ô cuối, ô thứ <code>n − 1</code> <b>bắt buộc phải là <code>0</code></b> (tức chuỗi có đuôi <code>[chuỗi dài n−2]01</code>). Vì chữ số <code>0</code> ở vị trí <code>n − 1</code> làm "vách cách ly" an toàn với số <code>1</code> ở cuối, phần đầu dài <code>n − 2</code> chỉ cần là chuỗi an toàn bất kỳ ⇒ Nhóm 2 có đúng <code>F(n − 2)</code> chuỗi.</p>
      <div class="math-block">F(n) = F(n − 1) + F(n − 2) &nbsp;&nbsp;(với mọi n ≥ 3; &nbsp;F(1) = 2, &nbsp;F(2) = 3)</div>
      <p><b>Bước 3 (Tính cộng dồn tuần tự từng bậc từ <code>n = 3</code> lên <code>n = 10</code>):</b><br/>
      • <code>F(3) = 3 + 2 = 5</code>; &nbsp; <code>F(4) = 5 + 3 = 8</code>; &nbsp; <code>F(5) = 8 + 5 = 13</code>; &nbsp; <code>F(6) = 13 + 8 = 21</code>;<br/>
      • <code>F(7) = 21 + 13 = 34</code>; &nbsp; <code>F(8) = 34 + 21 = 55</code>; &nbsp; <code>F(9) = 55 + 34 = 89</code>;<br/>
      • <code>F(10) = F(9) + F(8) = 89 + 55 = 144</code>.</p>
      <p><b>Bước 4 (Thử lại ở cỡ nhỏ &amp; Kết luận):</b> Kiểm tra ở <code>n = 3</code> công thức cho <code>F(3) = 5</code> khớp đúng 5 chuỗi thật <code>{000, 001, 010, 100, 101}</code>; kiểm tra bằng tổ hợp chèn khe ở <code>n = 10</code> cũng cho <code>1 + 10 + 36 + 56 + 35 + 6 = 144</code>. Vậy có tất cả <b><code>144</code></b> mã khóa an toàn.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Ý tưởng Vách ngăn — Đếm trực tiếp theo số lượng chữ số <code>1</code> xuất hiện):</b> Nhắc lại ký hiệu tổ hợp ${binom('m', 'k')} là số cách chọn <code>k</code> vị trí trong <code>m</code> vị trí (tính bằng <code>m × (m−1) × ... ÷ k!</code>). Giả sử trong chuỗi dài 10 có đúng <code>k</code> chữ số <code>1</code> và <code>10 − k</code> chữ số <code>0</code>.</p>
      <p><b>Bước 2 (Xếp các chữ số <code>0</code> trước để tạo khe xen kẽ):</b> Viết <code>10 − k</code> chữ số <code>0</code> lên hàng ngang sẽ tạo ra đúng <code>(10 − k) + 1 = 11 − k</code> khoảng trống (gồm các khe giữa hai số <code>0</code> và hai đầu mút ngoài cùng). Để không có hai số <code>1</code> nào đứng sát nhau, mỗi khoảng trống chỉ được nhận <b>tối đa một</b> chữ số <code>1</code> (đòi hỏi <code>k ≤ 11 − k ⇔ 2k ≤ 11 ⇔ k ∈ {0, 1, 2, 3, 4, 5}</code>).</p>
      <p><b>Bước 3 (Cộng tất cả các trường hợp <code>k = 0..5</code>):</b> Với mỗi <code>k</code>, số cách chọn <code>k</code> khe trong <code>11 − k</code> khe là ${binom('11 − k', 'k')}:</p>
      <div class="math-block">${binom('11', '0')} + ${binom('10', '1')} + ${binom('9', '2')} + ${binom('8', '3')} + ${binom('7', '4')} + ${binom('6', '5')} = 1 + 10 + 36 + 56 + 35 + 6 = <b>144</b></div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Góc nhìn Thuật toán Chuyên Tin — Gộp bước nhảy đôi tính siêu tốc):</b> Khi <code>n</code> rất lớn (ví dụ <code>n = 10⁹</code> trong đề thi lập trình), ta không cộng từng bước mà dùng quy tắc nhảy gộp bậc của dãy Fibonacci chuẩn <code>f₁ = 1, f₂ = 1, f₃ = 2, f₄ = 3, f₅ = 5, f₆ = 8...</code> (chú ý <code>F(n) = f<sub>n+2</sub></code> vì <code>F(1) = 2 = f₃</code> và <code>F(2) = 3 = f₄</code>).</p>
      <p><b>Bước 2 (Áp dụng đẳng thức nhân đôi chỉ số <code>f<sub>2m</sub> = fₘ(f<sub>m+1</sub> + f<sub>m−1</sub>)</code>):</b> Ta cần tính <code>F(10) = f₁₂</code>, tức <code>2m = 12 ⇒ m = 6</code>. Chỉ cần biết 3 số Fibonacci nhỏ tại mốc 6 là <code>f₅ = 5, f₆ = 8, f₇ = 13</code>:</p>
      <div class="math-block">F(10) = f₁₂ = f₆ × (f₇ + f₅) = 8 × (13 + 5) = 8 × 18 = <b>144</b></div>
      <p><b>Bước 3 (Ý nghĩa):</b> Nhờ phép nhảy nhân đôi chỉ số (bản chất của phép lũy thừa nhanh ma trận <code>2 × 2</code>), máy tính giải được bài toán ở <code>n = 10¹⁸</code> chỉ trong chưa đầy 60 phép nhân!</p>
    `
  });

  upgradeExam('403-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Quy hoạch động <code>W(k)</code> trên cầu thang có bậc hỏng:</b><br/>
      • <b>Quy hoạch động (Dynamic Programming)</b> nghe tên rất kêu nhưng thực chất chỉ là <i>"tính từ bậc thấp ghi sổ lên bậc cao"</i>: gọi <code>W(k)</code> là số cách leo từ mặt đất (bậc <code>0</code>) lên tới bậc thứ <code>k</code>.<br/>
      • Vì mỗi bước chân chỉ bước được <b>1 bậc</b> hoặc <b>2 bậc</b>, muốn đặt chân xuống bậc <code>k</code> thì bước ngay trước đó bạn chỉ có thể đứng ở bậc <code>k − 1</code> (bước lên 1 bậc) hoặc đứng ở bậc <code>k − 2</code> (bước gộp 2 bậc) ⇒ <b><code>W(k) = W(k − 1) + W(k − 2)</code></b>!</p>
      <ol>
        <li><b>Xử lý bậc thứ 5 bị gãy như thế nào cho không bao giờ nhầm?</b> Vì cấm tuyệt đối đặt chân lên bậc 5 nên số cách đứng hợp lệ tại bậc 5 bằng <b><code>0</code></b> (ta ghi thẳng vào sổ <b><code>W(5) = 0</code></b> rồi cứ thế cộng tiếp cho bậc 6, 7, 8, 9 như bình thường)!</li>
        <li><b>Góc nhìn trực quan kiểm tra chéo:</b> Để vượt qua bậc 5 bị gãy bằng bước tối đa 2 bậc, mọi hành trình bắt buộc phải dẫm vào bậc <code>4</code> rồi nhảy bước đôi <code>4 → 6</code> qua đầu bậc 5!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập trạng thái xuất phát &amp; quy tắc cộng leo thang):</b> Gọi <code>W(k)</code> là số cách hợp lệ để leo từ sàn nhà (bậc <code>0</code>) lên đến bậc thứ <code>k</code>. Quy ước tại vạch xuất phát <code>W(0) = 1</code> (1 trạng thái đứng sẵn ở sàn), và lên bậc 1 chỉ có 1 cách bước đơn <code>0 → 1</code> nên <code>W(1) = 1</code>. Với mọi bậc nguyên lành <code>k ≥ 2</code>, phân loại theo bước chân cuối cùng (từ <code>k − 1</code> bước 1 bậc lên, hoặc từ <code>k − 2</code> bước đôi 2 bậc lên), ta luôn có <code>W(k) = W(k − 1) + W(k − 2)</code>.</p>
      <p><b>Bước 2 (Tính từ bậc 2 tới bậc 4 và khóa cứng bậc gãy <code>W(5) = 0</code>):</b><br/>
      • Bậc 2: <code>W(2) = W(1) + W(0) = 1 + 1 = 2</code> cách (<code>0→1→2</code> hoặc <code>0→2</code>).<br/>
      • Bậc 3: <code>W(3) = W(2) + W(1) = 2 + 1 = 3</code> cách.<br/>
      • Bậc 4: <code>W(4) = W(3) + W(2) = 3 + 2 = 5</code> cách.<br/>
      • Bậc 5 (bị gãy, cấm đặt chân lên): không có hành trình hợp lệ nào được đứng ở bậc 5 nên khóa cứng:</p>
      <div class="math-block">W(5) = 0 &nbsp;&nbsp;và&nbsp;&nbsp; W(k) = W(k − 1) + W(k − 2) &nbsp;(với mọi k ≠ 5)</div>
      <p><b>Bước 3 (Tính tiếp đoạn phía trên bậc gãy từ bậc 6 đến bậc 9):</b><br/>
      • Bậc 6: <code>W(6) = W(5) + W(4) = 0 + 5 = 5</code> cách.<br/>
      • Bậc 7: <code>W(7) = W(6) + W(5) = 5 + 0 = 5</code> cách.<br/>
      • Bậc 8: <code>W(8) = W(7) + W(6) = 5 + 5 = 10</code> cách.<br/>
      • Bậc 9: <code>W(9) = W(8) + W(7) = 10 + 5 = 15</code> cách.</p>
      <p><b>Bước 4 (Thử lại bằng quy tắc nhân qua "cổ chai <code>4 → 6</code>" &amp; Kết luận):</b> Vì không thể nhảy 3 bậc từ 3 lên 6, mọi đường đi hợp lệ phải qua 3 chặng độc lập: leo <code>0 → 4</code> (<code>5</code> cách) × nhảy đôi <code>4 → 6</code> (<code>1</code> cách duy nhất) × leo <code>6 → 9</code> tương đương leo 3 bậc (<code>W(3) = 3</code> cách) ⇒ <code>5 × 1 × 3 = 15</code> cách (khớp 100%!). Vậy có tất cả <b><code>15</code></b> cách leo lên bậc 9.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích "Điểm thắt cổ chai" <code>4 → 6</code> &amp; Đếm Phần bù độc lập):</b><br/>
      • <b>Cách 2A — Quy tắc nhân tại khe nhảy bắt buộc:</b> Do mỗi bước tối đa chỉ vượt được 2 bậc mà bậc 5 bị gãy, không ai có thể nhảy từ bậc 3 thẳng lên bậc 6 (cách nhau 3 bậc!). Vậy 100% lộ trình sống sót lên bậc 9 bắt buộc phải đặt chân xuống bậc <code>4</code>, rồi tung cú nhảy đôi duy nhất <code>4 → 6</code> đáp xuống bậc <code>6</code>:<br/>
      &nbsp;&nbsp;– Chặng 1 (<code>0 → 4</code>): có <code>W(4) = 5</code> cách.<br/>
      &nbsp;&nbsp;– Chặng 2 (<code>4 → 6</code>): có đúng <code>1</code> cách nhảy bước đôi.<br/>
      &nbsp;&nbsp;– Chặng 3 (<code>6 → 9</code>, leo thêm <code>9 − 6 = 3</code> bậc nguyên lành): có <code>W(3) = 3</code> cách.<br/>
      Nhân ba chặng: <code>5 × 1 × 3 = <b>15 cách</b></code>.<br/>
      • <b>Cách 2B — Đếm Phần bù:</b> Nếu bậc 5 không gãy, tổng số cách leo 9 bậc là <code>1, 2, 3, 5, 8, 13, 21, 34, 55</code> (<code>55</code> cách). Số cách vi phạm (có dẫm lên bậc 5) bằng <code>(số cách 0 → 5) × (số cách 5 → 9) = 8 × 5 = 40</code> cách ⇒ Còn lại <code>55 − 40 = <b>15 cách</b></code>!</p>
    `
  });

  upgradeExam('403-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Đệ quy Lát gạch hành lang <code>2 × n</code>:</b><br/>
      • Hành lang kích thước <code>2 × 8</code> là một lưới gồm <code>2</code> hàng và <code>8</code> cột (tổng cộng <code>16</code> ô vuông đơn vị). Viên gạch <code>1 × 2</code> phủ khít 2 ô kề nhau (đặt đứng phủ 1 cột, hoặc đặt nằm ngang phủ 2 cột trên 1 hàng); viên gạch vuông <code>2 × 2</code> phủ khít cả khối 4 ô của 2 cột liên tiếp.<br/>
      • <b>Phương pháp Truy hồi <code>aₙ</code>:</b> Gọi <code>aₙ</code> là số cách lát kín hành lang <code>2 × n</code>, rồi chỉ tập trung quan sát xem <b>cột cuối cùng bên phải (cột thứ <code>n</code>)</b> được lấp kín bởi những kiểu gạch nào!</p>
      <ol>
        <li><b>Cạm bẫy kinh điển khiến 70% thí sinh viết nhầm <code>aₙ = a<sub>n−1</sub> + 3a<sub>n−2</sub></code>:</b> Nhiều bạn thấy khối <code>2 × 2</code> ở cuối có 3 cách lát (2 viên dọc, 2 viên ngang, 1 viên vuông <code>2×2</code>) nên nhân <code>3</code> — đó là <b>đếm trùng</b>!</li>
        <li><b>Vì sao chỉ nhân <code>2</code> ở <code>a<sub>n−2</sub></code>?</b> Vì kiểu "2 viên dọc đứng cạnh nhau ở 2 cột cuối" thực chất đã có 1 viên dọc đứng ở cột cuối thứ <code>n</code>, tức <b>đã được đếm trọn vẹn trong nhóm <code>a<sub>n−1</sub></code> rồi</b>! Nhóm thứ hai chỉ gồm những cách <i>không có viên dọc ở cột cuối</i> (chỉ còn đúng <b>2 kiểu</b>: 1 viên vuông <code>2×2</code> hoặc 2 viên ngang <code>1×2</code> chồng lên nhau)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm trực tiếp hai kích thước cơ sở nhỏ nhất <code>n = 1</code> và <code>n = 2</code>):</b> Gọi <code>aₙ</code> là số cách lát kín hành lang hình chữ nhật <code>2 × n</code>:<br/>
      • Với <code>n = 1</code> (khung <code>2 × 1</code>): chỉ vừa khít đúng 1 viên <code>1 × 2</code> dựng dọc ⇒ <code>a₁ = 1</code>.<br/>
      • Với <code>n = 2</code> (khung vuông <code>2 × 2</code>): có đúng <code>3</code> cách lát là (i) 2 viên <code>1 × 2</code> dựng dọc song song, (ii) 2 viên <code>1 × 2</code> đặt nằm ngang chồng nhau, hoặc (iii) 1 viên vuông lớn <code>2 × 2</code> ⇒ <code>a₂ = 3</code>.</p>
      <p><b>Bước 2 (Phân hoạch vét cạn cột cuối cùng thứ <code>n</code> với <code>n ≥ 3</code>):</b> Xét hai ô vuông ở cột tận cùng bên phải (cột thứ <code>n</code>):<br/>
      • <i>Trường hợp 1 (Cột <code>n</code> được phủ bởi 1 viên <code>1 × 2</code> dựng dọc):</i> Phần chưa lát còn lại bên trái là hành lang phẳng <code>2 × (n − 1)</code> ⇒ có đúng <code>a<sub>n−1</sub></code> cách lát.<br/>
      • <i>Trường hợp 2 (Cột <code>n</code> không có viên dựng dọc):</i> Khi đó cả 2 ô của cột <code>n</code> phải thò sang cột <code>n − 1</code>: hoặc chúng cùng thuộc <b>1 viên vuông <code>2 × 2</code></b>, hoặc ô trên thuộc 1 viên <code>1 × 2</code> nằm ngang — ép buộc ô ngay dưới nó cũng phải thuộc <b>1 viên <code>1 × 2</code> nằm ngang</b> (vì cột <code>n − 1</code> chỉ còn trống đúng 1 ô dưới, không nhét vừa gạch dọc hay gạch <code>2×2</code>!). Cả 2 kiểu này đều lấp khít trọn khối <code>2 × 2</code> cuối và để lại hành lang phẳng <code>2 × (n − 2)</code> ⇒ có <code>2 · a<sub>n−2</sub></code> cách lát.</p>
      <div class="math-block">aₙ = a<sub>n−1</sub> + 2 · a<sub>n−2</sub> &nbsp;&nbsp;(với mọi n ≥ 3; &nbsp;a₁ = 1, &nbsp;a₂ = 3)</div>
      <p><b>Bước 3 (Tính tuần tự từng bước từ <code>a₃</code> lên <code>a₈</code>):</b><br/>
      • <code>a₃ = 3 + 2 × 1 = 5</code>; &nbsp;&nbsp; <code>a₄ = 5 + 2 × 3 = 11</code>; &nbsp;&nbsp; <code>a₅ = 11 + 2 × 5 = 21</code>;<br/>
      • <code>a₆ = 21 + 2 × 11 = 43</code>; &nbsp;&nbsp; <code>a₇ = 43 + 2 × 21 = 85</code>;<br/>
      • <code>a₈ = a₇ + 2 × a₆ = 85 + 2 × 43 = 85 + 86 = 171</code>.</p>
      <p><b>Bước 4 (Thử lại bằng quy luật chẵn – lẻ dãy Jacobsthal &amp; Kết luận):</b> Nhận thấy quy luật cực đẹp <code>aₙ = 2a<sub>n−1</sub> + (−1)ⁿ</code>: <code>1 → 2(1)+1=3 → 2(3)−1=5 → 2(5)+1=11 → 2(11)−1=21 → 2(21)+1=43 → 2(43)−1=85 → 2(85)+1 = 171</code> (khớp 100%!). Vậy có tất cả <b><code>171</code></b> cách lát kín lối đi <code>2 × 8</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dẫn xuất Công thức đóng Dãy Jacobsthal thuần Đại số Lớp 9 không cần đoán mò):</b><br/>
      • Từ hệ thức truy hồi <code>aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></code> (<code>n ≥ 3</code>) với <code>a₁ = 1, a₂ = 3</code>, ta ghép thành hai cấp số nhân cực kỳ sơ cấp:<br/>
      &nbsp;&nbsp;– <i>Biến đổi 1 (Cộng <code>a<sub>n−1</sub></code> vào hai vế):</i> <code>aₙ + a<sub>n−1</sub> = 2(a<sub>n−1</sub> + a<sub>n−2</sub>)</code>. Nhân lùi liên tiếp xuống đáy được <code>aₙ + a<sub>n−1</sub> = 2<sup>n−2</sup>(a₂ + a₁) = 2<sup>n−2</sup> × 4 = 2ⁿ</code> &nbsp;<code>(1)</code>.<br/>
      &nbsp;&nbsp;– <i>Biến đổi 2 (Trừ <code>2a<sub>n−1</sub></code> ở hai vế):</i> <code>aₙ − 2a<sub>n−1</sub> = −(a<sub>n−1</sub> − 2a<sub>n−2</sub>)</code>. Đổi dấu liên tiếp xuống đáy được <code>aₙ − 2a<sub>n−1</sub> = (−1)<sup>n−2</sup>(a₂ − 2a₁) = (−1)<sup>n−2</sup> × 1 = (−1)ⁿ</code> &nbsp;<code>(2)</code>.<br/>
      • Lấy <code>2 × (1) + (2)</code> để khử sạch <code>a<sub>n−1</sub></code>: <code>3aₙ = 2<sup>n+1</sup> + (−1)ⁿ ⇒ aₙ = ${frac('2<sup>n+1</sup> + (−1)ⁿ', '3')}</code>.<br/>
      • Thay <code>n = 8</code>: <code>a₈ = (2⁹ + 1) ÷ 3 = (512 + 1) ÷ 3 = 513 ÷ 3 = <b>171 cách</b></code>!</p>
    `
  });

  upgradeExam('403-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Chuỗi tam phân <code>{0, 1, 2}</code> &amp; Không gian mẫu <code>3ⁿ</code>:</b><br/>
      • Khác với chuỗi nhị phân chỉ có 2 chữ số <code>{0, 1}</code>, <b>chuỗi tam phân</b> được dùng cả <b>3 chữ số <code>{0, 1, 2}</code></b> ở mỗi ô (nên tổng số chuỗi độ dài <code>n</code> khi chưa có điều kiện cấm là <code>3 × 3 × ... × 3 = 3ⁿ</code>; ví dụ <code>n = 2</code> có <code>3² = 9</code> chuỗi, <code>n = 5</code> có <code>3⁵ = 243</code> chuỗi).<br/>
      • Điều kiện <i>an toàn</i> ở đây chỉ cấm hai chữ số <b><code>0</code></b> đứng sát nhau (cấm <code>"00"</code>), còn hai chữ số <code>1</code> hoặc <code>2</code> đứng sát nhau (như <code>11, 22, 12</code>) đều hoàn toàn hợp lệ!</p>
      <ol>
        <li><b>Tại sao công thức truy hồi không còn là <code>T<sub>n−1</sub> + T<sub>n−2</sub></code> như bài nhị phân?</b> Vì ở đây có tới <b><code>2</code> chữ số tự do khác 0</b> là <code>1</code> và <code>2</code>! Mỗi khi chọn một chữ số "khác 0", ta luôn có <b>2 lựa chọn</b> làm nhân đôi số nhánh!</li>
        <li><b>Chìa khóa phân loại theo chữ số cuối cùng:</b> Nếu ô cuối khác <code>0</code> (chọn <code>1</code> hoặc <code>2</code> → 2 cách), <code>n − 1</code> ô trước là chuỗi an toàn bất kỳ. Nếu ô cuối bằng <code>0</code> (1 cách), ô áp chót bắt buộc khác <code>0</code> (chọn <code>1</code> hoặc <code>2</code> → 2 cách), còn <code>n − 2</code> ô đầu là chuỗi an toàn bất kỳ!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm trực tiếp hai giá trị cơ sở <code>n = 1</code> và <code>n = 2</code>):</b> Gọi <code>Tₙ</code> là số chuỗi mã tam phân an toàn (từ <code>{0, 1, 2}</code>, không chứa cụm <code>"00"</code>) có độ dài <code>n</code>:<br/>
      • Với <code>n = 1</code>: cả 3 chuỗi một chữ số <code>0, 1, 2</code> đều an toàn ⇒ <code>T₁ = 3</code>.<br/>
      • Với <code>n = 2</code>: trong tổng số <code>3² = 9</code> chuỗi hai chữ số, chỉ có duy nhất 1 chuỗi vi phạm là <code>00</code> ⇒ <code>T₂ = 9 − 1 = 8</code>.</p>
      <p><b>Bước 2 (Phân hoạch theo chữ số thứ <code>n</code> để lập hệ thức truy hồi với <code>n ≥ 3</code>):</b> Chia tập hợp <code>Tₙ</code> chuỗi an toàn độ dài <code>n</code> thành hai nhóm rời nhau:<br/>
      • <i>Nhóm 1 (Chữ số cuối cùng khác <code>0</code>):</i> Chữ số cuối có <code>2</code> cách chọn (<code>1</code> hoặc <code>2</code>); vì nó khác <code>0</code> nên không thể tạo <code>"00"</code> với phần đứng trước, do đó <code>n − 1</code> vị trí đầu là chuỗi an toàn bất kỳ độ dài <code>n − 1</code> ⇒ có <code>2 · T<sub>n−1</sub></code> chuỗi.<br/>
      • <i>Nhóm 2 (Chữ số cuối cùng là <code>0</code>):</i> Để không tạo thành <code>"00"</code> ở cuối, chữ số áp chót thứ <code>n − 1</code> bắt buộc phải khác <code>0</code>, tức có <code>2</code> cách chọn đuôi (<code>10</code> hoặc <code>20</code>). Phần đầu dài <code>n − 2</code> bị ngăn cách bởi chữ số khác 0 nên chỉ cần là chuỗi an toàn bất kỳ độ dài <code>n − 2</code> ⇒ có <code>2 · T<sub>n−2</sub></code> chuỗi.</p>
      <div class="math-block">Tₙ = 2 · T<sub>n−1</sub> + 2 · T<sub>n−2</sub> = 2(T<sub>n−1</sub> + T<sub>n−2</sub>) &nbsp;&nbsp;(với T₁ = 3, &nbsp;T₂ = 8)</div>
      <p><b>Bước 3 (Tính tuần tự từng bước lên <code>n = 5</code>):</b><br/>
      • <code>T₃ = 2 × (T₂ + T₁) = 2 × (8 + 3) = 2 × 11 = 22</code>.<br/>
      • <code>T₄ = 2 × (T₃ + T₂) = 2 × (22 + 8) = 2 × 30 = 60</code>.<br/>
      • <code>T₅ = 2 × (T₄ + T₃) = 2 × (60 + 22) = 2 × 82 = 164</code>.</p>
      <p><b>Bước 4 (Thử lại bằng đếm tổ hợp theo số chữ số <code>0</code> &amp; Kết luận):</b> Xét số chữ số <code>0</code> trong 5 ô là <code>k ∈ {0, 1, 2, 3}</code>: <code>k=0</code> có <code>2⁵ = 32</code> chuỗi; <code>k=1</code> có <code>5 × 2⁴ = 80</code> chuỗi; <code>k=2</code> (4 khe quanh 3 số khác 0) có <code>6 × 2³ = 48</code> chuỗi; <code>k=3</code> (dạng <code>0X0X0</code>) có <code>1 × 2² = 4</code> chuỗi. Tổng cộng <code>32 + 80 + 48 + 4 = 164</code> chuỗi (khớp 100%!). Vậy có <b><code>164</code></b> chuỗi mã an toàn.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phương pháp Vách ngăn — Đếm trực tiếp theo số lượng chữ số <code>0</code> trong chuỗi 5 ô):</b><br/>
      • Gọi <code>k</code> là số chữ số <code>0</code> xuất hiện trong chuỗi dài 5. Vì không có hai số <code>0</code> nào kề nhau nên tối đa chỉ đặt được <code>3</code> số <code>0</code> (ở các ô lẻ 1, 3, 5), tức <code>k ∈ {0, 1, 2, 3}</code>. Với mỗi trường hợp, ta xếp <code>5 − k</code> chữ số "khác 0" trước (mỗi chữ số khác 0 có <code>2</code> lựa chọn là <code>1</code> hoặc <code>2</code>, tức nhân với <code>2<sup>5−k</sup></code>), chúng tạo ra <code>(5 − k) + 1 = 6 − k</code> khe trống để chèn <code>k</code> số <code>0</code> vào các khe phân biệt:<br/>
      &nbsp;&nbsp;– <code>k = 0</code> (không có số 0 nào): <code>1 × 2⁵ = 32</code> chuỗi.<br/>
      &nbsp;&nbsp;– <code>k = 1</code> (chọn 1 trong 5 khe): ${binom('5', '1')} <code>× 2⁴ = 5 × 16 = 80</code> chuỗi.<br/>
      &nbsp;&nbsp;– <code>k = 2</code> (chọn 2 trong 4 khe quanh 3 chữ số khác 0): ${binom('4', '2')} <code>× 2³ = 6 × 8 = 48</code> chuỗi.<br/>
      &nbsp;&nbsp;– <code>k = 3</code> (chọn 3 trong 3 khe quanh 2 chữ số khác 0, dạng <code>0X0X0</code>): ${binom('3', '3')} <code>× 2² = 1 × 4 = 4</code> chuỗi.<br/>
      • Cộng đủ 4 trường hợp rời nhau: <code>32 + 80 + 48 + 4 = <b>164 chuỗi</b></code>!</p>
    `
  });

  upgradeExam('404-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Trực tâm <code>H</code>, Tam giác đồng dạng &amp; Bất biến <code>AH = 2·OM</code>:</b><br/>
      • <b>Trực tâm <code>H</code></b> là giao điểm của 3 đường cao trong tam giác <code>ABC</code> (tức <code>AD ⊥ BC</code>, <code>BE ⊥ AC</code>, <code>CF ⊥ AB</code> cùng đi qua <code>H</code>).<br/>
      • Hai tam giác gọi là <b>đồng dạng</b> (ký hiệu <code>~</code>) khi chúng có hình dáng giống hệt nhau (2 cặp góc tương ứng bằng nhau), kéo theo tỉ số các cặp cạnh tương ứng bằng nhau.<br/>
      • Trong đường tròn ngoại tiếp <code>(O)</code>, gọi <code>M</code> là trung điểm dây <code>BC</code> thì <code>OM ⊥ BC</code> và có một tính chất vàng: <b><code>AH = 2 · OM</code></b> (chỉ phụ thuộc vị trí dây <code>BC</code>, nên kéo <code>A</code> chạy trên cung lớn <code>BC</code> thì độ dài <code>AH</code> giữ nguyên không đổi!).</p>
      <ol>
        <li><b>Làm sao tìm chân đường cao <code>D</code> khi chỉ biết 3 cạnh <code>13, 14, 15</code>?</b> Đặt <code>BD = x</code> thì <code>DC = 14 − x</code>. Dùng Pythagoras cho hai tam giác vuông chung đường cao <code>AD</code> là <code>13² − x² = AD² = 15² − (14 − x)²</code> sẽ khử sạch <code>x²</code> ngay lập tức!</li>
        <li><b>Từ <code>AD = 12</code> làm sao tách riêng đoạn <code>DH</code> để tìm <code>AH = AD − DH</code>?</b> Chỉ cần ghép cặp tam giác vuông đồng dạng <code>△BDH ~ △ADC</code> nhờ cặp góc nhọn cùng phụ với góc <code>∠HBD</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra tam giác nhọn &amp; dùng Pythagoras tìm chân đường cao <code>D</code>):</b> Ta có <code>13² + 14² = 169 + 196 = 365 &gt; 225 = 15²</code> (cạnh lớn nhất bình phương nhỏ hơn tổng bình phương hai cạnh kia), nên <code>△ABC</code> là tam giác nhọn ⇒ Chân đường cao <code>D</code> nằm giữa <code>B, C</code> và trực tâm <code>H</code> nằm giữa <code>A, D</code>. Đặt <code>BD = x</code> (<code>0 &lt; x &lt; 14</code>) thì <code>DC = 14 − x</code>. Áp dụng định lý Pythagoras trong <code>△ABD</code> và <code>△ACD</code> vuông tại <code>D</code>:</p>
      <div class="math-block">13² − x² = AD² = 15² − (14 − x)² &nbsp;⇔&nbsp; 169 − x² = 225 − (196 − 28x + x²)</div>
      <p>Phá ngoặc vế phải được <code>169 − x² = 29 + 28x − x²</code>; triệt tiêu <code>−x²</code> hai vế cho <code>28x = 169 − 29 = 140 ⇒ x = 140 ÷ 28 = 5</code>. Suy ra <code>BD = 5</code>, <code>DC = 14 − 5 = 9</code> và đường cao <code>AD = √(13² − 5²) = √(169 − 25) = √144 = 12</code>.</p>
      <p><b>Bước 2 (Chứng minh hai tam giác vuông đồng dạng <code>△BDH ~ △ADC</code>):</b> Kẻ đường cao thứ hai <code>BE ⊥ AC</code> tại <code>E</code> cắt <code>AD</code> tại trực tâm <code>H</code>. Trong tam giác vuông <code>△BDH</code> có <code>∠HBD + ∠BHD = 90°</code>; mặt khác trong tam giác vuông <code>△BEC</code> cũng có <code>∠HBD + ∠ACD = 90°</code> (vì tia <code>BD</code> là tia <code>BC</code>). Vậy <code>∠BHD = ∠ACD</code>. Kết hợp <code>∠BDH = ∠ADC = 90°</code> suy ra <code>△BDH ~ △ADC (g.g)</code>:</p>
      <div class="math-block">${frac('DH', 'BD')} = ${frac('DC', 'AD')} &nbsp;⇒&nbsp; DH = ${frac('BD × DC', 'AD')} = ${frac('5 × 9', '12')} = ${frac('45', '12')} = ${frac('15', '4')} = 3.75</div>
      <p><b>Bước 3 (Tính độ dài đoạn thẳng <code>AH</code>):</b> Vì trực tâm <code>H</code> nằm trong đoạn đường cao <code>AD</code> nên <code>AH = AD − DH = 12 − 15/4 = 33/4 = 8.25</code>.</p>
      <p><b>Bước 4 (Thử lại bằng Bất biến đường kính phụ <code>AH = 2·OM</code> &amp; Kết luận):</b> Diện tích <code>S = (14 × 12)/2 = 84 ⇒ R = (13 × 14 × 15)/(4 × 84) = 65/8</code>. Khoảng cách từ tâm <code>O</code> tới dây <code>BC = 14</code> (<code>BM = 7</code>) là <code>OM = √((65/8)² − 7²) = √(4225/64 − 3136/64) = √(1089/64) = 33/8</code> ⇒ <code>AH = 2 · OM = 33/4 = 8.25</code> (khớp 100% và không đổi khi <code>A</code> di chuyển trên cung lớn <code>BC</code>!). Vậy <b><code>AH = ${frac('33', '4')} = 8.25</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh Bổ đề Đối xứng trực tâm qua cạnh tam giác <code>DH = DH'</code>):</b> Gọi <code>H'</code> là giao điểm thứ hai của tia <code>AD</code> với đường tròn ngoại tiếp <code>(O)</code>. Nối <code>BH'</code>: vì 4 điểm <code>A, B, H', C</code> cùng thuộc <code>(O)</code> nên hai góc nội tiếp cùng chắn cung <code>CH'</code> bằng nhau: <code>∠H'BC = ∠H'AC = ∠DAC</code>. Mặt khác kẻ đường cao <code>BE ⊥ AC</code> thì <code>∠DAC</code> và <code>∠HBC</code> cùng phụ với góc <code>∠ACB</code> nên <code>∠DAC = ∠HBC</code>. Bắc cầu được <code>∠H'BC = ∠HBC</code> ⇒ Tam giác <code>△HBH'</code> có <code>BD</code> vừa là đường cao vừa là phân giác nên cân tại <code>B</code>, suy ra <code>D</code> là trung điểm <code>HH'</code> (<b><code>DH = DH'</code></b>)!</p>
      <p><b>Bước 2 (Dùng Phương tích hai dây cắt nhau <code>AD · DH' = BD · DC</code>):</b> Xét hai dây cung <code>AH'</code> và <code>BC</code> cắt nhau tại <code>D</code>: hai tam giác <code>△ADB</code> và <code>△CDH'</code> có <code>∠ADB = ∠CDH' = 90°</code> và <code>∠DAB = ∠DCH'</code> (cùng chắn cung <code>BH'</code>) nên đồng dạng <code>(g.g)</code>, cho <code>AD · DH' = BD · DC</code>.</p>
      <p><b>Bước 3 (Thay số tìm <code>AH</code>):</b> Từ Pythagoras (như Cách 1) có <code>BD = 5, DC = 9, AD = 12</code>:</p>
      <div class="math-block">12 × DH' = 5 × 9 = 45 &nbsp;⇒&nbsp; DH = DH' = ${frac('45', '12')} = ${frac('15', '4')} &nbsp;⇒&nbsp; AH = 12 − ${frac('15', '4')} = ${frac('33', '4')} = <b>8.25</b></div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Kẻ đường kính phụ <code>BK</code> chứng minh Bổ đề vàng <code>AH = 2 · OM</code>):</b> Kẻ đường kính <code>BK</code> của đường tròn <code>(O)</code>. Vì góc nội tiếp chắn nửa đường tròn luôn bằng <code>90°</code> nên <code>∠BCK = 90° ⇒ CK ⊥ BC</code>; mà đường cao <code>AH ⊥ BC</code> nên <code>AH ∥ CK</code>. Hoàn toàn tương tự, <code>∠BAK = 90° ⇒ AK ⊥ AB</code>; mà đường cao <code>CH ⊥ AB</code> nên <code>AK ∥ CH</code>. Tứ giác <code>AHCK</code> có hai cặp cạnh đối song song nên là <b>hình bình hành</b> ⇒ <code>AH = CK</code>. Gọi <code>M</code> là trung điểm <code>BC</code>, trong <code>△BCK</code> đoạn <code>OM</code> nối trung điểm hai cạnh <code>BK, BC</code> nên là đường trung bình ⇒ <b><code>AH = CK = 2 · OM</code></b>!</p>
      <p><b>Bước 2 (Tính <code>R</code> và <code>OM</code> cho cấu hình <code>13 – 14 – 15</code>):</b> Với đường cao <code>AD = 12</code> và đáy <code>BC = 14</code>, diện tích tam giác là <code>S = (14 × 12)/2 = 84</code>, bán kính ngoại tiếp <code>R = (13 × 14 × 15)/(4 × 84) = 65/8</code>. Trong tam giác vuông <code>△OMB</code> (<code>OB = 65/8, BM = 7</code>):</p>
      <div class="math-block">OM = √((${frac('65', '8')})² − 7²) = √(${frac('4225 − 3136', '64')}) = √(${frac('1089', '64')}) = ${frac('33', '8')} &nbsp;⇒&nbsp; AH = 2 · OM = ${frac('33', '4')} = <b>8.25</b></div>
      <p><i>Ý nghĩa bất biến:</i> Khi cố định dây <code>BC = 14</code> trên <code>(O)</code> và kéo đỉnh <code>A</code> trượt tự do trên cung lớn <code>BC</code>, khoảng cách <code>OM = 33/8</code> không hề thay đổi nên độ dài <code>AH</code> giữ nguyên hằng số <code>8.25</code>!</p>
    `
  });

  upgradeExam('404-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Đường tròn ngoại tiếp <code>(O; R)</code> &amp; Góc nội tiếp chắn nửa đường tròn:</b><br/>
      • <b>Đường tròn ngoại tiếp <code>(O; R)</code></b> của tam giác <code>ABC</code> là đường tròn duy nhất đi qua cả 3 đỉnh <code>A, B, C</code> (nên <code>OA = OB = OC = R</code>).<br/>
      • Hai định lý hình học SGK Lớp 9 dùng trực tiếp ở đây: (1) Mọi <b>góc nội tiếp chắn nửa đường tròn</b> (nhìn một đường kính) đều là <b>góc vuông <code>90°</code></b>; (2) Hai góc nội tiếp <b>cùng chắn một cung</b> của đường tròn thì luôn <b>bằng nhau</b>!</p>
      <ol>
        <li><b>Tại sao biết đủ 3 cạnh <code>13, 14, 15</code> mà chưa thấy ngay bán kính <code>R</code>?</b> Vì tâm <code>O</code> nằm lơ lửng bên trong tam giác thường, chưa gắn vào tam giác vuông nào đã biết hai cạnh!</li>
        <li><b>Thủ pháp "Kẻ đường kính phụ <code>AK = 2R</code>":</b> Hạ đường cao <code>AD ⊥ BC</code> trước để tìm được <code>AD = 12</code>; sau đó kẻ đường kính <code>AK = 2R</code> của <code>(O)</code> và nối <code>KC</code>. Lập tức xuất hiện tam giác vuông <code>△AKC</code> đồng dạng với <code>△ABD</code>, rút thẳng ra <code>2R</code> chỉ bằng 1 phép nhân chia!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Hạ đường cao <code>AD ⊥ BC</code> và dùng Pythagoras tính <code>AD = 12</code>):</b> Vì <code>13² + 14² = 365 &gt; 225 = 15²</code> nên <code>△ABC</code> là tam giác nhọn, chân đường cao <code>D</code> nằm trên đoạn <code>BC = 14</code>. Đặt <code>BD = x</code> thì <code>DC = 14 − x</code>. Áp dụng định lý Pythagoras cho hai tam giác vuông <code>△ABD</code> và <code>△ACD</code>:</p>
      <div class="math-block">13² − x² = AD² = 15² − (14 − x)² &nbsp;⇔&nbsp; 169 − x² = 225 − (196 − 28x + x²) &nbsp;⇔&nbsp; 28x = 140 &nbsp;⇔&nbsp; x = 5</div>
      <p>Thay <code>x = 5</code> vào được chiều cao <code>AD = √(13² − 5²) = √(169 − 25) = √144 = 12</code>.</p>
      <p><b>Bước 2 (Kẻ đường kính phụ <code>AK = 2R</code> &amp; chứng minh <code>△ABD ~ △AKC</code>):</b> Vẽ đường kính <code>AK = 2R</code> của đường tròn ngoại tiếp <code>(O)</code> và nối đoạn <code>KC</code>. Xét hai tam giác <code>△ABD</code> và <code>△AKC</code>:<br/>
      • Ta có <code>∠ADB = 90°</code> (do <code>AD ⊥ BC</code>) và <code>∠ACK = 90°</code> (góc nội tiếp chắn nửa đường tròn đường kính <code>AK</code>) ⇒ <code>∠ADB = ∠ACK = 90°</code>.<br/>
      • Hai góc nội tiếp <code>∠ABD</code> (tức <code>∠ABC</code>) và <code>∠AKC</code> cùng chắn cung <code>AC</code> của <code>(O)</code> nên <code>∠ABD = ∠AKC</code>.<br/>
      Do đó <code>△ABD ~ △AKC (g.g)</code>, kéo theo tỉ số đồng dạng giữa cạnh huyền và cạnh góc vuông:</p>
      <div class="math-block">${frac('AB', 'AK')} = ${frac('AD', 'AC')} &nbsp;⇒&nbsp; 2R = AK = ${frac('AB × AC', 'AD')}</div>
      <p><b>Bước 3 (Thay số và rút gọn về phân số tối giản):</b> Thay <code>AB = 13, AC = 15, AD = 12</code> vào công thức: <code>2R = (13 × 15)/12 = 195/12</code>. Chia cả tử và mẫu cho <code>3</code> được <code>2R = 65/4</code>, suy ra <code>R = ${frac('65', '8')} = 8.125</code> (phân số <code>65/8</code> đã tối giản vì <code>ƯCLN(65, 8) = 1</code>).</p>
      <p><b>Bước 4 (Thử lại bằng công thức Heron &amp; Kết luận):</b> Nửa chu vi tam giác là <code>p = (13 + 14 + 15)/2 = 21</code>; diện tích Heron <code>S = √(21 × 8 × 7 × 6) = √7056 = 84</code> (khớp <code>(14 × 12)/2 = 84</code>), và <code>R = abc / (4S) = (13 × 14 × 15)/(4 × 84) = 2730/336 = 65/8</code> (khớp 100%!). Vậy bán kính ngoại tiếp là <code>R = ${frac('65', '8')}</code> (đáp số phân số tối giản: <b><code>65/8</code></b>, hay <code>8.125</code>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Diện tích Heron &amp; Hệ thức <code>R = abc / (4S)</code> — Chuẩn Olympic &amp; AIME):</b><br/>
      • <b>Chứng minh 1 dòng cho <code>R = abc / (4S)</code>:</b> Từ đẳng thức tam giác đồng dạng <code>AB · AC = 2R · AD</code>, nhân cả hai vế với cạnh đáy <code>BC</code> được <code>AB · BC · CA = 2R · (BC · AD) = 2R · (2S) = 4R · S ⇒ R = ${frac('abc', '4S')}</code>.<br/>
      • <b>Tính diện tích tam giác <code>13 – 14 – 15</code> bằng công thức Heron:</b> Nửa chu vi <code>p = (13 + 14 + 15) ÷ 2 = 21</code>. Thay vào căn Heron và tách thừa số nguyên tố để khai căn nhẩm không cần máy tính:<br/>
      <code>S = √(21 × (21 − 13) × (21 − 14) × (21 − 15)) = √(21 × 8 × 7 × 6) = √((3 × 7) × 8 × 7 × 6) = √(7² × 3² × 16) = 7 × 3 × 4 = 84</code>.<br/>
      • <b>Tính bán kính <code>R</code>:</b> <code>R = ${frac('13 × 14 × 15', '4 × 84')} = ${frac('13 × 15', '4 × 6')} = ${frac('13 × 5', '4 × 2')} = ${frac('65', '8')}</code> (phân số tối giản <b><code>65/8</code></b> = <code>8.125</code>)!</p>
    `
  });

  upgradeExam('404-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Góc ở tâm, Đường trung bình &amp; Bất biến trực tâm <code>AH = 2·OM</code>:</b><br/>
      • Trong đường tròn <code>(O)</code>, <b>góc ở tâm <code>∠BOC</code></b> luôn bằng <b>gấp đôi góc nội tiếp <code>∠BAC</code></b> cùng chắn cung nhỏ <code>BC</code> (nên <code>∠BAC = 60° ⇒ ∠BOC = 120°</code>).<br/>
      • <b>Đường trung bình của tam giác</b> là đoạn thẳng nối trung điểm hai cạnh của tam giác: nó luôn song song với cạnh thứ ba và có độ dài bằng đúng <b>một nửa</b> cạnh thứ ba đó!</p>
      <ol>
        <li><b>Tại sao đề không cho độ dài bất kỳ cạnh nào của <code>△ABC</code> mà vẫn bắt tính chính xác số đo <code>AH</code>?</b> Đó là dấu hiệu chắc chắn 100% rằng độ dài <code>AH</code> là một <b>đại lượng bất biến</b> (không phụ thuộc hình dáng lệch trái hay phải của tam giác nhọn <code>ABC</code>, miễn <code>R = 10 cm</code> và <code>∠BAC = 60°</code>)!</li>
        <li><b>Chìa khóa nối trực tâm <code>H</code> với tâm ngoại tiếp <code>O</code>:</b> Kẻ đường kính phụ <code>BK</code> sẽ biến tứ giác <code>AHCK</code> thành hình bình hành (<code>AH = CK</code>), đồng thời biến <code>OM</code> (khoảng cách từ <code>O</code> tới dây <code>BC</code>) thành đường trung bình của <code>△BCK</code> ⇒ <b><code>AH = 2 · OM</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính khoảng cách <code>OM</code> từ tâm <code>O</code> đến dây cung <code>BC</code>):</b> Gọi <code>M</code> là trung điểm của dây <code>BC</code>. Vì <code>△OBC</code> cân tại <code>O</code> (<code>OB = OC = R = 10 cm</code>) nên đường trung tuyến <code>OM</code> đồng thời là đường cao (<code>OM ⊥ BC</code>) và là tia phân giác của góc ở tâm <code>∠BOC</code>. Do góc nội tiếp <code>∠BAC = 60°</code> chắn cung nhỏ <code>BC</code> nên góc ở tâm <code>∠BOC = 2 × 60° = 120°</code>, suy ra <code>∠BOM = 120° ÷ 2 = 60°</code>. Trong tam giác vuông <code>△OMB</code> vuông tại <code>M</code> có <code>∠OBM = 90° − 60° = 30°</code> (nửa tam giác đều cạnh <code>OB = 10 cm</code>), cạnh góc vuông đối diện góc <code>30°</code> bằng một nửa cạnh huyền:</p>
      <div class="math-block">OM = ${frac('OB', '2')} = ${frac('R', '2')} = ${frac('10', '2')} = 5 cm</div>
      <p><b>Bước 2 (Kẻ đường kính phụ <code>BK</code> chứng minh tứ giác <code>AHCK</code> là hình bình hành):</b> Kẻ đường kính <code>BK</code> của đường tròn <code>(O)</code>:<br/>
      • Vì <code>BK</code> là đường kính nên góc nội tiếp chắn nửa đường tròn <code>∠BCK = 90° ⇒ CK ⊥ BC</code>. Mà <code>H</code> là trực tâm nên đường cao <code>AH ⊥ BC</code> ⇒ Suy ra <code>AH ∥ CK</code> &nbsp;<code>(1)</code>.<br/>
      • Tương tự, <code>∠BAK = 90° ⇒ AK ⊥ AB</code>. Mà đường cao từ <code>C</code> qua <code>H</code> cũng thỏa <code>CH ⊥ AB</code> ⇒ Suy ra <code>AK ∥ CH</code> &nbsp;<code>(2)</code>.<br/>
      Từ <code>(1)</code> và <code>(2)</code>, tứ giác <code>AHCK</code> có hai cặp cạnh đối song song nên là hình bình hành ⇒ <code>AH = CK</code>.</p>
      <p><b>Bước 3 (Dùng đường trung bình suy ra <code>AH = 2 · OM</code>):</b> Xét tam giác <code>△BCK</code> có <code>O</code> là trung điểm của đường kính <code>BK</code> và <code>M</code> là trung điểm của cạnh <code>BC</code>, nên <code>OM</code> là đường trung bình của <code>△BCK ⇒ CK = 2 · OM</code>. Kết hợp với Bước 2:</p>
      <div class="math-block">AH = CK = 2 · OM = 2 × 5 = 10 cm</div>
      <p><b>Bước 4 (Thử lại bằng trường hợp biên tam giác đều &amp; Kết luận):</b> Xét trường hợp đặc biệt <code>△ABC</code> là tam giác đều nội tiếp <code>(O; 10 cm)</code> (thỏa mãn nhọn và <code>∠BAC = 60°</code>): khi đó trực tâm <code>H</code> trùng khít với tâm ngoại tiếp <code>O</code>, nên <code>AH = AO = R = 10 cm</code> (khớp 100%!). Vậy <b><code>AH = 10 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tam giác chân đường cao <code>△AEF ~ △ABC</code> &amp; Đường tròn đường kính <code>AH</code>):</b><br/>
      • Kẻ hai đường cao <code>BE ⊥ AC</code> tại <code>E</code> và <code>CF ⊥ AB</code> tại <code>F</code> cắt nhau tại trực tâm <code>H</code>. Trong hai tam giác vuông <code>△AEB</code> và <code>△AFC</code> có chung góc nhọn <code>∠A = 60°</code> nên <code>AE / AB = cos 60° = 1/2</code> và <code>AF / AC = cos 60° = 1/2</code>.<br/>
      • Xét <code>△AEF</code> và <code>△ABC</code> có <code>AE / AB = AF / AC = 1/2</code> và góc <code>∠BAC</code> chung ⇒ <code>△AEF ~ △ABC (c.g.c)</code> với tỉ số đồng dạng <code>k = 1/2</code>. Do đó tỉ số bán kính đường tròn ngoại tiếp của hai tam giác cũng bằng <code>1/2</code>: <code>R<sub>AEF</sub> / R<sub>ABC</sub> = 1/2</code>.<br/>
      • Mặt khác, tứ giác <code>AEHF</code> có <code>∠AEH + ∠AFH = 90° + 90° = 180°</code> nên nội tiếp trong đường tròn có <b>đường kính chính là <code>AH</code></b> (vì hai góc vuông cùng nhìn cạnh huyền <code>AH</code>)! Vì đường tròn này đi qua cả 3 đỉnh <code>A, E, F</code> nên <code>R<sub>AEF</sub> = AH / 2</code>.<br/>
      • Thay vào tỉ số đồng dạng: <code>(AH / 2) ÷ R = 1/2 ⇒ AH = R = <b>10 cm</b></code>!</p>
    `
  });

  upgradeExam('404-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Kỹ thuật Chiếu vuông góc ngang – dọc tính đoạn xiên <code>OH</code>:</b><br/>
      • Khi hai điểm <code>O</code> (tâm đường tròn ngoại tiếp — giao 3 đường trung trực) và <code>H</code> (trực tâm — giao 3 đường cao) nằm chéo nhau bên trong tam giác, đừng cố nối trực tiếp <code>OH</code> vào một tam giác lơ lửng!<br/>
      • Hãy dùng nguyên lý <b>"đi theo cạnh viên gạch vuông"</b>: vì cả đường trung trực <code>OM</code> lẫn đường cao <code>AD</code> đều dựng thẳng đứng <b>vuông góc <code>90°</code> với đáy <code>BC</code></b>, nên <code>OM ∥ HD</code>! Hạ vuông góc ngang từ <code>H</code> sang <code>OM</code> lập tức tạo ra tam giác vuông có <code>OH² = (độ lệch ngang)² + (độ lệch cao)²</code>!</p>
      <ol>
        <li><b>Độ lệch ngang giữa <code>O</code> và <code>H</code> lấy từ đâu?</b> Chính là khoảng cách trên cạnh đáy <code>BC = 14</code> giữa trung điểm <code>M</code> (<code>BM = 7</code>) và chân đường cao <code>D</code> (<code>BD = 5</code>), tức chỉ dài đúng <code>7 − 5 = 2</code> đơn vị!</li>
        <li><b>Độ lệch cao giữa <code>O</code> và <code>H</code> lấy từ đâu?</b> Trong tam giác nhọn, cả <code>O</code> và <code>H</code> đều nằm phía trên cạnh <code>BC</code>: chiều cao của <code>H</code> là <code>DH</code>, còn chiều cao của <code>O</code> là <code>OM = AH / 2</code> (nhờ bổ đề <code>AH = 2·OM</code>)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra tam giác nhọn &amp; tính độ lệch ngang <code>MD</code> trên đáy <code>BC = 14</code>):</b> Vì <code>13² + 14² = 365 &gt; 225 = 15²</code> nên <code>△ABC</code> có cả ba góc nhọn ⇒ cả tâm ngoại tiếp <code>O</code> lẫn trực tâm <code>H</code> đều nằm hẳn bên trong tam giác (cùng phía với đỉnh <code>A</code> so với đường thẳng <code>BC</code>). Hạ đường cao <code>AD ⊥ BC</code> tại <code>D</code>, đặt <code>BD = x</code> thì <code>13² − x² = AD² = 15² − (14 − x)² ⇒ 28x = 140 ⇒ BD = 5</code>, <code>DC = 9</code> và <code>AD = √(169 − 25) = 12</code>. Gọi <code>M</code> là trung điểm <code>BC</code> thì <code>BM = 14/2 = 7</code>, suy ra khoảng cách ngang giữa hai đường thẳng song song <code>OM</code> và <code>HD</code> (cùng vuông góc với <code>BC</code>) là:</p>
      <div class="math-block">MD = BM − BD = 7 − 5 = 2</div>
      <p><b>Bước 2 (Tính chiều cao <code>DH</code> của trực tâm <code>H</code> và chiều cao <code>OM</code> của tâm <code>O</code>):</b><br/>
      • Kẻ đường cao <code>BE ⊥ AC</code> cắt <code>AD</code> tại <code>H</code>. Hai tam giác vuông <code>△BDH</code> và <code>△ADC</code> có <code>∠BHD = ∠ACD</code> (cùng phụ <code>∠HBD</code>) nên <code>△BDH ~ △ADC (g.g) ⇒ DH / BD = DC / AD ⇒ DH = (5 × 9)/12 = 15/4 = 30/8</code>.<br/>
      • Suy ra <code>AH = AD − DH = 12 − 15/4 = 33/4</code>. Theo bổ đề đường kính phụ <code>AH = 2 · OM</code> (kẻ đường kính <code>BK</code> tạo hình bình hành <code>AHCK</code> có <code>OM</code> là đường trung bình <code>△BCK</code>), ta có <code>OM = AH ÷ 2 = (33/4) ÷ 2 = 33/8</code>.</p>
      <p><b>Bước 3 (Dựng hình chữ nhật chiếu vuông góc tính <code>64 · OH²</code>):</b> Hạ <code>HK ⊥ OM</code> tại <code>K</code>. Tứ giác <code>MDHK</code> có 3 góc vuông (<code>∠OMD = ∠HDM = ∠HKM = 90°</code>) nên là hình chữ nhật ⇒ <code>HK = MD = 2</code> và <code>KM = DH = 30/8</code>. Vì cả <code>O</code> và <code>K</code> đều thuộc tia <code>MO</code> (phía trên <code>BC</code>) nên <code>OK = OM − KM = 33/8 − 30/8 = 3/8</code>. Áp dụng Pythagoras trong <code>△OKH</code> vuông tại <code>K</code>:</p>
      <div class="math-block">OH² = HK² + OK² = 2² + (${frac('3', '8')})² = 4 + ${frac('9', '64')} = ${frac('256 + 9', '64')} = ${frac('265', '64')} &nbsp;⇒&nbsp; 64 · OH² = 265</div>
      <p><b>Bước 4 (Thử lại bằng Hệ thức Euler – Sylvester &amp; Kết luận):</b> Với bán kính ngoại tiếp <code>R = (13 × 14 × 15)/(4 × 84) = 65/8</code>, công thức Euler cho <code>OH² = 9R² − (a² + b² + c²)</code> ⇒ <code>64 · OH² = 9 × 65² − 64 × (13² + 14² + 15²) = 9 × 4225 − 64 × 590 = 38025 − 37760 = 265</code> (khớp tuyệt đối 100%!). Vậy <b><code>64 · OH² = 265</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dùng Công thức Kinh điển Euler – Sylvester <code>OH² = 9R² − (a² + b² + c²)</code> trong 20 giây):</b><br/>
      • <b>Nguồn gốc công thức véc-tơ Sylvester:</b> Với tâm ngoại tiếp <code>O</code> và trực tâm <code>H</code>, từ hình bình hành đường kính phụ ta luôn có đẳng thức véc-tơ <span class="m-vec">AH</span> <code>= 2</code><span class="m-vec">OM</span> <code>=</code> <span class="m-vec">OB</span> <code>+</code> <span class="m-vec">OC</span>, cộng thêm <span class="m-vec">OA</span> vào hai vế được hệ thức Sylvester <span class="m-vec">OH</span> <code>=</code> <span class="m-vec">OA</span> <code>+</code> <span class="m-vec">OB</span> <code>+</code> <span class="m-vec">OC</span>. Bình phương vô hướng hai vế và thay <code>2</code><span class="m-vec">OA</span><code>·</code><span class="m-vec">OB</span> <code>= 2R² − c²</code> (từ định lý cosin trong <code>△OAB</code>) thu được ngay:<br/>
      <code>OH² = 3R² + (2R² − a²) + (2R² − b²) + (2R² − c²) = 9R² − (a² + b² + c²)</code>.<br/>
      • <b>Thay số cho tam giác <code>(13, 14, 15)</code>:</b> Đã biết <code>S = 84 ⇒ R = abc/(4S) = 65/8 ⇒ 64R² = 65² = 4225</code>, và <code>a² + b² + c² = 169 + 196 + 225 = 590</code>:<br/>
      <code>64 · OH² = 9 × (64R²) − 64 × 590 = 9 × 4225 − 37760 = 38025 − 37760 = <b>265</b></code>!</p>
    `
  });

  /* ==========================================================================
     ĐỢT 2: CHUYÊN ĐỀ 405, 406, 407, 408 (16 ĐỀ: 405-1 .. 408-4)
     ========================================================================== */

  upgradeExam('405-1', {
    thinkingHtml: `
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
    `,
    solutionHtml: `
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
      <p><b>Bước 4 (Giải từng cặp ước nguyên dương của <code>57</code> &amp; Thử lại vào đề gốc):</b> Vì <code>y ≥ 0</code> và <code>2ᵏ ≥ 1</code> nên thừa số thứ hai <code>(y + 2ᵏ) &gt; 0</code> và lớn hơn thừa số thứ nhất <code>(y − 2ᵏ)</code>; tích bằng <code>57 &gt; 0</code> nên cả hai đều nguyên dương. Số <code>57 = 3 × 19</code> chỉ có đúng <b>2 cách</b> tách thành <code>(Số nhỏ) × (Số lớn)</code> là <code>1 × 57</code> và <code>3 × 19</code>:</p>
      <ul>
        <li><b>Trường hợp 1:</b> <code>y − 2ᵏ = 1</code> và <code>y + 2ᵏ = 57</code>.<br/>
        Lấy phương trình sau trừ phương trình trước để khử <code>y</code>: <code>(y + 2ᵏ) − (y − 2ᵏ) = 57 − 1 ⇒ 2 × 2ᵏ = 56 ⇒ 2ᵏ = 28</code>. Vì các lũy thừa của 2 là <code>1, 2, 4, 8, 16, 32...</code> nên không có số nguyên <code>k</code> nào thỏa <code>2ᵏ = 28</code> → <b>Loại</b>.</li>
        <li><b>Trường hợp 2:</b> <code>y − 2ᵏ = 3</code> và <code>y + 2ᵏ = 19</code>.<br/>
        Lấy phương trình sau trừ phương trình trước: <code>(y + 2ᵏ) − (y − 2ᵏ) = 19 − 3 ⇒ 2 × 2ᵏ = 16 ⇒ 2ᵏ = 8</code>. Vì <code>2³ = 8</code> nên tìm được <b><code>k = 3</code></b> ⇒ số mũ <b><code>x = 2k = 2 × 3 = 6</code></b>, và <b><code>y = 3 + 2³ = 3 + 8 = 11</code></b>!</li>
      </ul>
      <p><i>Thử lại vào đề gốc:</i> <code>2⁶ + 57 = 64 + 57 = 121 = 11²</code> (đúng tuyệt đối!). Vậy cặp nghiệm nguyên không âm duy nhất là <code>(x, y) = (6, 11)</code> ⇒ Tổng <b><code>x + y = 6 + 11 = 17</code></b>.</p>
    `,
    sol1Html: `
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
    `,
    sol2Html: `
      <p><b>Bước 1 (Thử riêng 3 số mũ nhỏ <code>x ∈ {0, 1, 2}</code>):</b> Thay trực tiếp vào <code>2ˣ + 57</code> được <code>y² ∈ {58, 59, 61}</code> đều nằm giữa <code>7² = 49</code> và <code>8² = 64</code> nên không phải số chính phương ⇒ suy ra <code>x ≥ 3</code>.</p>
      <p><b>Bước 2 (Xét số dư khi chia cho 8 với <code>x ≥ 3</code> để biết tính chẵn lẻ của <code>y</code>):</b> Khi <code>x ≥ 3</code> thì <span class="m-inline">2ˣ = 8 × 2<sup>x−3</sup></span> luôn chia hết cho <code>8</code>, còn <code>57 = 8 × 7 + 1</code> chia 8 dư <code>1</code>. Vậy <code>y² = 2ˣ + 57</code> chia 8 dư <code>1</code>, khẳng định <code>y</code> bắt buộc là <b>số lẻ</b>.</p>
      <p><b>Bước 3 (Kết hợp chia 3 khóa mũ chẵn &amp; giải ước):</b> Chia hai vế cho <code>3</code> ép <code>x = 2k</code> chẵn (như Cách 1), đưa về tích hai số nguyên cùng lẻ:</p>
      <div class="math-block">(y − 2ᵏ)(y + 2ᵏ) = 57 = 1 × 57 = 3 × 19 &nbsp;⇒&nbsp; 2ᵏ = 8, &nbsp;y = 11 &nbsp;⇒&nbsp; x + y = 6 + 11 = <b>17</b></div>
      <p><i>Mẹo mở rộng cho đề thi Chuyên:</i> Kỹ thuật phối hợp số dư khi chia cho <code>3, 4, 8</code> giúp giải trọn vẹn cả những phương trình mà hằng số cộng thêm không chia hết cho 3 (ví dụ <code>2ˣ + 17 = y²</code> dùng chia 8 và chia 3, hay <code>3ˣ + 55 = y²</code> dùng chia 4 để ép mũ chẵn!).</p>
    `
  });

  upgradeExam('405-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Số chính phương &amp; Kỹ thuật Hoàn thành bình phương:</b><br/>
      • <b>Số chính phương</b> là số bằng bình phương của một số nguyên (như <code>0² = 0, 1² = 1, 2² = 4, 3² = 9, ..., 6² = 36</code>). Khi đề yêu cầu <code>A = n² + 2n + 12</code> là số chính phương, ta đặt ngay <code>n² + 2n + 12 = k²</code> (với <code>k</code> là số nguyên dương).<br/>
      • <b>Hoàn thành bình phương</b> là khéo léo tách số tự do <code>12 = 1 + 11</code> để gom <code>n² + 2n + 1</code> thành đúng hằng đẳng thức <code>(n + 1)²</code>!</p>
      <ol>
        <li><b>Tại sao gom về <code>(n + 1)² + 11 = k²</code> lại giải ra ngay lập tức?</b> Vì khi chuyển <code>(n + 1)²</code> sang vế phải, ta thu được <b>Hiệu hai bình phương</b> <code>k² − (n + 1)² = 11</code>, tách thành tích hai số nguyên <code>(k − n − 1)(k + n + 1) = 11</code>!</li>
        <li><b>Điều gì làm bài toán trở nên siêu gọn?</b> Con số <code>11</code> là một <b>số nguyên tố</b> (chỉ có đúng 1 cách tách thành tích hai số nguyên dương nhỏ × lớn là <code>1 × 11</code>)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đặt ẩn số chính phương &amp; Hoàn thành bình phương):</b> Giả sử với số nguyên dương <code>n ≥ 1</code>, giá trị <code>A = n² + 2n + 12</code> là một số chính phương. Vì <code>A &gt; 0</code> nên tồn tại số nguyên dương <code>k ≥ 1</code> sao cho <code>n² + 2n + 12 = k²</code>. Tách <code>12 = 1 + 11</code> để ghép ba hạng tử đầu thành bình phương của <code>(n + 1)</code>:</p>
      <div class="math-block">(n² + 2n + 1) + 11 = k² &nbsp;⇔&nbsp; (n + 1)² + 11 = k²</div>
      <p><b>Bước 2 (Đưa về tích bằng hằng đẳng thức <code>k² − m² = (k − m)(k + m)</code>):</b> Chuyển <code>(n + 1)²</code> sang vế phải rồi phân tích thành nhân tử:</p>
      <div class="math-block">k² − (n + 1)² = 11 &nbsp;⇔&nbsp; (k − n − 1)(k + n + 1) = 11</div>
      <p><b>Bước 3 (Xét dấu, so sánh thứ tự hai ước của <code>11</code> &amp; khử ẩn tìm <code>n</code>):</b><br/>
      • Vì <code>k ≥ 1</code> và <code>n ≥ 1</code> đều nguyên dương nên thừa số thứ hai <code>k + n + 1 ≥ 1 + 1 + 1 = 3 &gt; 0</code>.<br/>
      • Vì tích hai thừa số bằng <code>11 &gt; 0</code> mà thừa số thứ hai dương, nên thừa số thứ nhất <code>k − n − 1</code> cũng phải nguyên dương; hơn nữa do <code>n + 1 ≥ 2 &gt; 0</code> nên chắc chắn <code>0 &lt; k − n − 1 &lt; k + n + 1</code>.<br/>
      • Số nguyên tố <code>11</code> chỉ có duy nhất một cách tách thành tích <code>(ước dương nhỏ) × (ước dương lớn)</code> là <code>1 × 11</code>, suy ra hệ hai phương trình: <code>k − n − 1 = 1</code> và <code>k + n + 1 = 11</code>.<br/>
      • Lấy phương trình sau trừ phương trình trước để khử <code>k</code>: <code>(k + n + 1) − (k − n − 1) = 11 − 1 ⇒ 2(n + 1) = 10 ⇒ n + 1 = 5 ⇒ n = 4</code> (và <code>k = 1 + 4 + 1 = 6</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>n = 4</code> vào biểu thức đề bài: <code>A = 4² + 2 × 4 + 12 = 16 + 8 + 12 = 36 = 6²</code> (là số chính phương đúng 100%!). Vậy số nguyên dương duy nhất cần tìm là <b><code>n = 4</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phương pháp Kẹp giữa hai số chính phương liên tiếp — Vũ khí vạn năng mở rộng lên bậc 3, bậc 4):</b><br/>
      • Nguyên lý gốc: Giữa hai số chính phương liên tiếp <code>m²</code> và <code>(m + 1)²</code> không bao giờ tồn tại số chính phương nào khác.<br/>
      • Viết lại <code>A = (n + 1)² + 11</code>. Với mọi <code>n ≥ 1</code>, ta luôn có chặn dưới hiển nhiên: <code>A &gt; (n + 1)²</code>.<br/>
      • Xét số chính phương nằm ngay liền sau <code>(n + 1)²</code> là <code>(n + 2)² = n² + 4n + 4</code>, rồi lấy hiệu của nó trừ đi <code>A</code>:<br/>
      <code>(n + 2)² − A = (n² + 4n + 4) − (n² + 2n + 12) = 2n − 8</code>.<br/>
      &nbsp;&nbsp;– Với mọi <code>n ≥ 5</code>: hiệu <code>2n − 8 ≥ 2(5) − 8 = 2 &gt; 0 ⇒ (n + 1)² &lt; A &lt; (n + 2)²</code> (bị kẹp chặt giữa hai bình phương liên tiếp nên vô nghiệm!).<br/>
      &nbsp;&nbsp;– Với <code>n = 4</code>: hiệu <code>2(4) − 8 = 0 ⇒ A = (4 + 2)² = 6² = 36</code> (là số chính phương ✓!).<br/>
      &nbsp;&nbsp;– Thử nốt 3 số nhỏ <code>n ∈ {1, 2, 3}</code>: cho <code>A ∈ {15, 20, 27}</code> đều không chính phương.<br/>
      • Vậy có duy nhất nghiệm nguyên dương <b><code>n = 4</code></b>!</p>
    `
  });

  upgradeExam('405-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Số nguyên tố &amp; Phép xét số dư khi chia cho 3 (<code>mod 3</code>):</b><br/>
      • <b>Số nguyên tố</b> là số tự nhiên lớn hơn <code>1</code> chỉ chia hết cho <code>1</code> và chính nó (dãy các số nguyên tố đầu tiên: <code>2, 3, 5, 7, 11, 13, 17...</code>). Lưu ý hai "nhân vật đặc biệt": <code>2</code> là số nguyên tố chẵn duy nhất, còn <code>3</code> là số nguyên tố duy nhất chia hết cho <code>3</code>!<br/>
      • Ký hiệu <b><code>A ≡ B (mod 3)</code></b> nghĩa là <i>"A và B có cùng số dư khi chia cho 3"</i>; dấu 3 chấm dọc <b><code>⋮ 3</code></b> nghĩa là <i>"chia hết cho 3"</i>.</p>
      <ol>
        <li><b>Thử vài số nhỏ để bắt mạch quy luật ngầm:</b><br/>
        • <code>p = 2</code>: <code>2² + 2² = 4 + 4 = 8</code> (chia hết cho 2 → hợp số, loại).<br/>
        • <code>p = 3</code>: <code>2³ + 3² = 8 + 9 = 17</code> (số nguyên tố → nhận!).<br/>
        • <code>p = 5</code>: <code>2⁵ + 5² = 32 + 25 = 57 = 3 × 19</code> (chia hết cho 3!); <code>p = 7</code>: <code>128 + 49 = 177 = 3 × 59</code> (cũng chia hết cho 3!).</li>
        <li><b>Tại sao mọi số nguyên tố <code>p &gt; 3</code> đều làm <code>2ᵖ + p²</code> chia hết cho 3?</b> Vì <code>p &gt; 3</code> nguyên tố luôn vừa là <b>số lẻ</b> (làm <code>2ᵖ</code> chia 3 dư <code>2</code>), vừa <b>không chia hết cho 3</b> (làm <code>p²</code> chia 3 dư <code>1</code>), cộng hai số dư lại được <code>2 + 1 = 3</code> chia hết cho 3!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra trực tiếp hai số nguyên tố đầu tiên <code>p = 2</code> và <code>p = 3</code>):</b><br/>
      • Với <code>p = 2</code>: ta có <code>2² + 2² = 4 + 4 = 8 = 2 × 4</code> là hợp số (loại).<br/>
      • Với <code>p = 3</code>: ta có <code>2³ + 3² = 8 + 9 = 17</code> là số nguyên tố (thỏa mãn!).</p>
      <p><b>Bước 2 (Phân tích hai đặc tính bắt buộc của mọi số nguyên tố <code>p &gt; 3</code>):</b> Xét bất kỳ số nguyên tố nào thỏa <code>p &gt; 3</code>:<br/>
      • Thứ nhất, <code>p</code> không thể chia hết cho <code>2</code> (vì <code>p &gt; 2</code>), nên <code>p</code> bắt buộc là <b>số lẻ</b>: đặt <code>p = 2k + 1</code> (với <code>k ≥ 2</code> nguyên).<br/>
      • Thứ hai, <code>p</code> không thể chia hết cho <code>3</code> (vì <code>p &gt; 3</code>), nên khi chia <code>p</code> cho <code>3</code> chỉ có thể dư <code>1</code> hoặc dư <code>2</code>: viết gộp là <code>p = 3m ± 1</code> (với <code>m ≥ 1</code> nguyên).</p>
      <p><b>Bước 3 (Tính số dư của <code>2ᵖ</code> và <code>p²</code> khi chia cho 3 để chứng minh tổng chia hết cho 3):</b><br/>
      • Xét <code>p²</code>: ta có <code>p² = (3m ± 1)² = 9m² ± 6m + 1 = 3(3m² ± 2m) + 1</code> ⇒ <code>p²</code> luôn chia cho 3 <b>dư <code>1</code></b>.<br/>
      • Xét <code>2ᵖ</code> với <code>p = 2k + 1</code>: ta có <code>2ᵖ = 2<sup>2k+1</sup> = 2 × (2²)ᵏ = 2 × 4ᵏ</code>. Vì <code>4 ≡ 1 (mod 3)</code> nên <code>4ᵏ ≡ 1ᵏ = 1 (mod 3)</code>, nhân thêm <code>2</code> suy ra <code>2ᵖ = 2 × 4ᵏ ≡ 2 × 1 = 2 (mod 3)</code> ⇒ <code>2ᵖ</code> luôn chia cho 3 <b>dư <code>2</code></b>.<br/>
      • Cộng hai vế lại theo số dư khi chia cho 3:</p>
      <div class="math-block">2<sup>p</sup> + p² ≡ 2 + 1 = 3 ≡ 0 (mod 3) &nbsp;⇒&nbsp; (2<sup>p</sup> + p²) ⋮ 3 &nbsp;&nbsp;(với mọi nguyên tố p &gt; 3)</div>
      <p>Mặt khác, khi <code>p &gt; 3</code> thì <code>2ᵖ + p² &gt; 2³ + 3² = 17 &gt; 3</code>. Một số lớn hơn <code>3</code> mà chia hết cho <code>3</code> thì chắc chắn là <b>hợp số</b> (loại toàn bộ <code>p &gt; 3</code>!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>p = 3</code> nguyên tố thì <code>2³ + 3² = 17</code> nguyên tố; thử <code>p = 5</code> ra <code>57 = 3 × 19</code> hợp số. Vậy số nguyên tố duy nhất cần tìm là <b><code>p = 3</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích nhân tử thuần Đại số Lớp 8–9 không cần dùng ký hiệu đồng dư <code>mod</code>):</b><br/>
      • Thử riêng <code>p = 2</code> cho <code>2² + 2² = 8</code> (hợp số, loại) và <code>p = 3</code> cho <code>2³ + 3² = 17</code> (số nguyên tố, nhận!).<br/>
      • Với mọi số nguyên tố <code>p &gt; 3</code>, ta biết <code>p</code> là <b>số lẻ</b> và <code>p</code> <b>không chia hết cho 3</b>. Khéo léo cộng <code>1</code> vào <code>2ᵖ</code> và trừ <code>1</code> khỏi <code>p²</code>:<br/>
      <code>2<sup>p</sup> + p² = (2<sup>p</sup> + 1) + (p² − 1)</code>.<br/>
      &nbsp;&nbsp;– Vì <code>p</code> là số lẻ, áp dụng hằng đẳng thức tổng hai lũy thừa bậc lẻ <code>aᵖ + bᵖ</code> (với <code>a = 2, b = 1</code>):<br/>
      <code>2<sup>p</sup> + 1 = (2 + 1)(2<sup>p−1</sup> − 2<sup>p−2</sup> + 2<sup>p−3</sup> − ··· − 2 + 1) = 3 × M</code> ⇒ luôn <b>chia hết cho 3</b>.<br/>
      &nbsp;&nbsp;– Mặt khác <code>p² − 1 = (p − 1)(p + 1)</code>. Trong 3 số nguyên liên tiếp <code>(p − 1), p, (p + 1)</code> luôn có đúng 1 số chia hết cho <code>3</code>; vì <code>p</code> không chia hết cho 3 nên một trong hai số <code>(p − 1)</code> hoặc <code>(p + 1)</code> phải chia hết cho 3 ⇒ tích <code>(p − 1)(p + 1)</code> luôn <b>chia hết cho 3</b>.<br/>
      • Tổng của hai số cùng chia hết cho 3 nên <code>2ᵖ + p²</code> chia hết cho 3 và lớn hơn 3 (hợp số). Vậy chỉ có duy nhất <b><code>p = 3</code></b>!</p>
    `
  });

  upgradeExam('405-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Nguyên lý Kẹp giữa hai số chính phương liên tiếp":</b><br/>
      • Hai số chính phương liên tiếp có dạng <code>A²</code> và <code>(A + 1)²</code> (ví dụ <code>12² = 144</code> và <code>13² = 169</code>). Vì giữa hai số nguyên liên tiếp <code>12</code> và <code>13</code> không còn số nguyên nào khác, nên bất kỳ số nguyên <code>M</code> nào bị kẹp nghiêm ngặt <b><code>A² &lt; M &lt; (A + 1)²</code></b> chắc chắn <b>không thể là số chính phương</b>!<br/>
      • Đây là vũ khí số 1 của đề thi Chuyên KHTN &amp; Chuyên Sư Phạm để xử lý đa thức bậc bốn!</p>
      <ol>
        <li><b>Làm sao đoán ra biểu thức <code>A</code> để đem ra so sánh với <code>P(n) = n⁴ + 2n³ + 2n² + 2n + 10</code>?</b> Hãy nhìn hai bậc to nhất ở đầu là <code>n⁴ + 2n³</code>: nếu lấy <code>A = n² + n</code> thì khi bình phương lên <code>(n² + n)² = n⁴ + 2n³ + n²</code> sẽ khớp và triệt tiêu sạch cả <code>n⁴</code> lẫn <code>2n³</code>!</li>
        <li><b>Mở khóa bài toán:</b> Ta thấy ngay <code>P(n)</code> luôn lớn hơn <code>(n² + n)²</code>, còn bình phương kế tiếp <code>(n² + n + 1)²</code> lại lớn hơn <code>P(n)</code> ngay khi <code>n ≥ 4</code> (vì hiệu của chúng bằng đúng <code>n² − 9</code>)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chọn bình phương cơ sở <code>(n² + n)²</code> để thiết lập chặn dưới với mọi <code>n ≥ 1</code>):</b> Khai triển hằng đẳng thức <code>(n² + n)² = (n²)² + 2 · n² · n + n² = n⁴ + 2n³ + n²</code>. Lấy đa thức đề bài <code>P(n) = n⁴ + 2n³ + 2n² + 2n + 10</code> trừ đi <code>(n² + n)²</code>:</p>
      <div class="math-block">P(n) − (n² + n)² = (n⁴ + 2n³ + 2n² + 2n + 10) − (n⁴ + 2n³ + n²) = n² + 2n + 10</div>
      <p>Vì <code>n ≥ 1</code> là số nguyên dương nên <code>n² + 2n + 10 ≥ 1 + 2 + 10 = 13 &gt; 0</code>. Vậy ta luôn có chặn dưới nghiêm ngặt <code>P(n) &gt; (n² + n)²</code> với mọi <code>n ≥ 1</code>.</p>
      <p><b>Bước 2 (So sánh <code>P(n)</code> với số chính phương liền kề ngay sau <code>(n² + n + 1)²</code>):</b> Khai triển đầy đủ bình phương kế tiếp bằng hằng đẳng thức <code>(A + 1)² = A² + 2A + 1</code> với <code>A = n² + n</code>:</p>
      <div class="math-block">(n² + n + 1)² = (n⁴ + 2n³ + n²) + 2(n² + n) + 1 = n⁴ + 2n³ + 3n² + 2n + 1</div>
      <p>Lấy biểu thức này trừ đi <code>P(n)</code>, bốn hạng tử <code>n⁴, 2n³, 2n</code> triệt tiêu gọn gàng: <code>(n² + n + 1)² − P(n) = (3n² − 2n²) + (1 − 10) = n² − 9</code>.</p>
      <p><b>Bước 3 (Biện luận kẹp loại mọi <code>n ≥ 4</code> &amp; kiểm tra trực tiếp <code>n ∈ {1, 2, 3}</code>):</b><br/>
      • Với mọi số nguyên dương <b><code>n ≥ 4</code></b>: ta có <code>n² − 9 ≥ 4² − 9 = 7 &gt; 0</code>, suy ra <code>P(n) &lt; (n² + n + 1)²</code>. Kết hợp với Bước 1 được <code>(n² + n)² &lt; P(n) &lt; (n² + n + 1)²</code>: vì <code>P(n)</code> nằm lọt nghiêm ngặt giữa hai số chính phương liên tiếp nên <b>không thể</b> là số chính phương!<br/>
      • Chỉ còn lại đúng 3 giá trị nguyên dương nhỏ cần thử là <code>n ∈ {1, 2, 3}</code>:<br/>
      &nbsp;&nbsp;– Với <code>n = 1</code>: <code>P(1) = 1 + 2 + 2 + 2 + 10 = 17</code> (không chính phương, loại).<br/>
      &nbsp;&nbsp;– Với <code>n = 2</code>: <code>P(2) = 16 + 16 + 8 + 4 + 10 = 54</code> (không chính phương vì <code>7² = 49 &lt; 54 &lt; 64 = 8²</code>, loại).<br/>
      &nbsp;&nbsp;– Với <code>n = 3</code>: hiệu <code>n² − 9 = 3² − 9 = 0</code> nên <code>P(3) = (3² + 3 + 1)² = 13² = 169</code> (nhận!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Tính trực tiếp <code>P(3) = 3⁴ + 2 × 3³ + 2 × 3² + 2 × 3 + 10 = 81 + 54 + 18 + 6 + 10 = 169 = 13²</code> (khớp 100%!). Vậy giá trị nguyên dương duy nhất là <b><code>n = 3</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đặt ẩn phụ <code>t = n² + n</code> hạ bậc 4 về bài toán bậc 2 quen thuộc):</b><br/>
      • Tách khéo các hạng tử của <code>P(n)</code> để gom toàn bộ phần bậc cao theo biến phụ <code>t = n² + n</code> (với <code>n ≥ 1</code> thì <code>t ≥ 2</code> là số nguyên dương):<br/>
      <code>P(n) = (n⁴ + 2n³ + n²) + (n² + n) + (n + 10) = t² + t + n + 10</code>.<br/>
      • Vì <code>t + n + 10 &gt; 0</code> nên hiển nhiên <code>P(n) &gt; t²</code>. Để số nguyên <code>P(n)</code> là một số chính phương, nó bắt buộc phải lớn hơn hoặc bằng số chính phương liền sau <code>t²</code> là <code>(t + 1)² = t² + 2t + 1</code>:<br/>
      <code>P(n) ≥ (t + 1)² ⇔ t² + t + n + 10 ≥ t² + 2t + 1 ⇔ n + 9 ≥ t</code>.<br/>
      • Thay lại <code>t = n² + n</code> vào bất phương trình trên, chữ <code>n</code> ở hai vế tự triệt tiêu sạch: <code>n + 9 ≥ n² + n ⇔ n² ≤ 9 ⇔ n ∈ {1, 2, 3}</code>!<br/>
      • Đặc biệt dấu bằng <code>P(n) = (t + 1)²</code> đạt tại <code>n² = 9 ⇒ n = 3</code> (cho <code>P(3) = 13² = 169</code>), còn <code>n = 1</code> (<code>P = 17</code>) và <code>n = 2</code> (<code>P = 54</code>) đều không chính phương ⇒ Duy nhất <b><code>n = 3</code></b>!</p>
    `
  });

  upgradeExam('406-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Bước nhảy ngẫu nhiên (Chuỗi Markov) &amp; Đếm lộ trình:</b><br/>
      • Ở mỗi giây, đứng tại bất kỳ đỉnh nào của tam giác <code>ABC</code> con bọ cũng có đúng <b><code>2</code> ngả rẽ</b> với cơ hội ngang nhau (<code>1/2</code> và <code>1/2</code>). Vì vậy sau <code>6</code> giây, tổng số lộ trình có thể xảy ra (gọi là <i>không gian mẫu</i>) là <code>2 × 2 × 2 × 2 × 2 × 2 = 2⁶ = 64</code> lộ trình đồng khả năng.<br/>
      • Xác suất sau 6 giây đứng ở <code>A</code> đơn giản là phân số: <b><code>(Số lộ trình kết thúc tại A) ÷ 64</code></b>!</p>
      <ol>
        <li><b>Tại sao không cần lập bảng 3 cột riêng cho cả 3 đỉnh <code>A, B, C</code>?</b> Hãy nhìn từ góc nhìn của đỉnh xuất phát <code>A</code>: hai đỉnh <code>B</code> và <code>C</code> nằm hai bên hoàn toàn <b>đối xứng gương</b> với nhau! Ta có thể gộp chung <code>{B, C}</code> thành một nhóm duy nhất gọi là <i>"Đang không ở A"</i>!</li>
        <li><b>Chìa khóa chuyển giây siêu gọn:</b> Con bọ không được đứng yên tại chỗ! Nên muốn giây thứ <code>k</code> có mặt ở <code>A</code>, tại giây <code>k − 1</code> nó <b>bắt buộc phải đang ở <code>B</code> hoặc <code>C</code></b>, và từ mỗi lộ trình ở <code>B</code> (hay <code>C</code>) chỉ có đúng <b><code>1</code></b> nhánh nhảy về <code>A</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đặt số lộ trình trạng thái sau <code>k</code> giây):</b> Sau <code>k</code> giây (mỗi giây có 2 lựa chọn đồng khả năng), tổng số lộ trình đi được là <code>2ᵏ</code>. Gọi <code>aₖ</code> là số lộ trình kết thúc tại đỉnh <code>A</code> sau <code>k</code> giây, và <code>bₖ</code> là tổng số lộ trình kết thúc tại <code>B</code> hoặc <code>C</code> sau <code>k</code> giây. Vì sau <code>k</code> giây con bọ chắc chắn đứng ở một trong 3 đỉnh <code>A, B, C</code> nên ta luôn có <code>aₖ + bₖ = 2ᵏ ⇔ bₖ = 2ᵏ − aₖ</code> (tại lúc đầu <code>k = 0</code> đứng sẵn ở <code>A</code> nên <code>a₀ = 1</code>).</p>
      <p><b>Bước 2 (Thiết lập công thức truy hồi giữa giây <code>k − 1</code> và giây <code>k</code>):</b> Xét bước nhảy ở giây thứ <code>k</code>:<br/>
      • Nếu ở giây <code>k − 1</code> con bọ đang đứng tại <code>A</code>: nó bắt buộc phải nhảy sang <code>B</code> hoặc <code>C</code>, nên đóng góp <code>0</code> lộ trình về <code>A</code> ở giây <code>k</code>.<br/>
      • Nếu ở giây <code>k − 1</code> con bọ đang đứng tại <code>B</code> (hoặc <code>C</code>): trong 2 hướng nhảy tiếp theo của nó (ví dụ từ <code>B</code> nhảy sang <code>A</code> hoặc sang <code>C</code>), có đúng <b><code>1</code> hướng</b> nhảy trúng về <code>A</code>! Do đó mỗi lộ trình trong số <code>b<sub>k−1</sub></code> lộ trình ở <code>{B, C}</code> sinh ra đúng 1 lộ trình về <code>A</code> tại giây <code>k</code>:</p>
      <div class="math-block">aₖ = b<sub>k−1</sub> = 2<sup>k−1</sup> − a<sub>k−1</sub> &nbsp;&nbsp;(với mọi k ≥ 1; &nbsp;a₀ = 1)</div>
      <p><b>Bước 3 (Tính tuần tự từng giây từ <code>k = 1</code> đến <code>k = 6</code> &amp; rút gọn phân số):</b><br/>
      • Giây 1: <code>a₁ = 2⁰ − a₀ = 1 − 1 = 0</code>; &nbsp;&nbsp; • Giây 2: <code>a₂ = 2¹ − a₁ = 2 − 0 = 2</code>;<br/>
      • Giây 3: <code>a₃ = 2² − a₂ = 4 − 2 = 2</code>; &nbsp;&nbsp; • Giây 4: <code>a₄ = 2³ − a₃ = 8 − 2 = 6</code>;<br/>
      • Giây 5: <code>a₅ = 2⁴ − a₄ = 16 − 6 = 10</code>; &nbsp;&nbsp; • Giây 6: <code>a₆ = 2⁵ − a₅ = 32 − 10 = 22</code>.<br/>
      Chia cho tổng số lộ trình <code>2⁶ = 64</code> và rút gọn cho <code>2</code>: <code>P₆ = ${frac('22', '64')} = ${frac('11', '32')}</code>.</p>
      <p><b>Bước 4 (Thử lại tổng xác suất 3 đỉnh &amp; Kết luận):</b> Sau 6 giây có <code>a₆ = 22</code> lộ trình ở <code>A</code> và <code>b₆ = 64 − 22 = 42</code> lộ trình chia đều cho <code>B</code> (<code>21</code> lộ trình) và <code>C</code> (<code>21</code> lộ trình); tổng <code>22 + 21 + 21 = 64</code> khớp 100% và <code>11/32 ≈ 0.34375</code> hội tụ rất sát về <code>1/3</code>! Vậy xác suất cần tìm là <code>${frac('11', '32')}</code> (đáp số phân số tối giản: <b><code>11/32</code></b>).</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Mã hóa vòng tròn 3 đỉnh <code>A, B, C</code> bằng số dư chia cho 3):</b> Đánh số đỉnh <code>A = 0</code>, <code>B = 1</code>, <code>C = 2</code> theo chiều kim đồng hồ. Mỗi giây nhảy thuận chiều kim đồng hồ tương ứng cộng <code>+1</code>, nhảy ngược chiều kim đồng hồ tương ứng trừ <code>−1</code> (tính theo số dư khi chia cho 3).</p>
      <p><b>Bước 2 (Tìm điều kiện số bước thuận để quay đúng về đỉnh <code>A = 0</code>):</b> Giả sử trong <code>6</code> bước nhảy có <code>x</code> bước thuận <code>(+1)</code> và <code>6 − x</code> bước ngược <code>(−1)</code> (với <code>0 ≤ x ≤ 6</code>). Tổng độ dịch chuyển sau 6 giây là <code>x × (+1) + (6 − x) × (−1) = 2x − 6</code>. Con bọ quay về đúng <code>A</code> khi và chỉ khi <code>2x − 6</code> chia hết cho <code>3</code>. Vì <code>6</code> đã chia hết cho 3 nên điều này tương đương <code>2x</code> chia hết cho <code>3</code> ⇒ <code>x</code> phải chia hết cho <code>3</code>, tức <code>x ∈ {0, 3, 6}</code>!</p>
      <p><b>Bước 3 (Đếm tổ hợp chọn vị trí bước thuận &amp; chia cho <code>64</code>):</b> Với mỗi giá trị <code>x</code>, có ${binom('6', 'x')} cách chọn <code>x</code> giây nhảy thuận trong 6 giây:</p>
      <div class="math-block">a₆ = ${binom('6', '0')} + ${binom('6', '3')} + ${binom('6', '6')} = 1 + 20 + 1 = 22 &nbsp;⇒&nbsp; P₆ = ${frac('22', '64')} = ${frac('11', '32')} &nbsp;(đáp số <b>11/32</b>)</div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tìm công thức đóng Xác suất Markov cho số giây <code>k</code> bất kỳ):</b> Gọi <code>Pₖ</code> là xác suất ở <code>A</code> sau <code>k</code> giây (<code>P₀ = 1</code>). Vì xác suất không ở <code>A</code> tại giây <code>k − 1</code> là <code>1 − P<sub>k−1</sub></code> và từ đó có cơ hội <code>1/2</code> nhảy về <code>A</code>, ta có <code>Pₖ = (1 − P<sub>k−1</sub>)/2 = −(1/2)P<sub>k−1</sub> + 1/2</code>.</p>
      <p><b>Bước 2 (Đưa về Cấp số nhân quanh mức cân bằng <code>1/3</code>):</b> Khi nhảy rất lâu, 3 đỉnh bình đẳng nên xác suất hội tụ về <code>1/3</code>. Lấy cả hai vế trừ đi <code>1/3</code>:</p>
      <div class="math-block">Pₖ − ${frac('1', '3')} = (−${frac('1', '2')}P<sub>k−1</sub> + ${frac('1', '2')}) − ${frac('1', '3')} = −${frac('1', '2')}P<sub>k−1</sub> + ${frac('1', '6')} = −${frac('1', '2')}(P<sub>k−1</sub> − ${frac('1', '3')})</div>
      <p><b>Bước 3 (Thay <code>k = 6</code> chốt đáp số):</b> Hiệu <code>uₖ = Pₖ − 1/3</code> lập thành cấp số nhân công bội <code>−1/2</code> với số hạng đầu <code>u₀ = 1 − 1/3 = 2/3</code>, nên <code>Pₖ = 1/3 + (2/3) × (−1/2)ᵏ</code>. Tại <code>k = 6</code>: <code>P₆ = 1/3 + (2/3) × (1/64) = 1/3 + 1/96 = 32/96 + 1/96 = 33/96 = ${frac('11', '32')}</code> (phân số tối giản <b><code>11/32</code></b>)!</p>
    `
  });

  upgradeExam('406-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Kỳ vọng toán học" (Thời gian trung bình) cho người mới học:</b><br/>
      • Con bọ có thể gặp may quay về <code>A</code> ngay sau <code>2</code> giây (như <code>A → B → A</code>), nhưng cũng có thể loanh quanh <code>B ↔ C</code> rồi mới về ở giây thứ <code>3, 4, 5...</code>! <b>Kỳ vọng toán học</b> chính là <b>số giây trung bình</b> nếu ta cho con bọ thực hiện thí nghiệm này lặp đi lặp lại hàng triệu lần.<br/>
      • Quy tắc tính trung bình có trọng số xác suất: nếu kịch bản 1 (xác suất <code>1/2</code>) tốn <code>T₁</code> giây và kịch bản 2 (xác suất <code>1/2</code>) tốn <code>T₂</code> giây, thì trung bình tốn <code>(1/2)·T₁ + (1/2)·T₂</code> giây!</p>
      <ol>
        <li><b>Tại sao tính tổng vô hạn các trường hợp 2 giây, 3 giây, 4 giây... dễ bị ngợp?</b> Vì con bọ có thể bật qua bật lại giữa <code>B</code> và <code>C</code> dài tùy ý trước khi chịu nhảy về <code>A</code>!</li>
        <li><b>Chìa khóa "Phân tích Bước Đầu Tiên" (First-Step Analysis):</b> Vì hai đỉnh <code>B</code> và <code>C</code> đối xứng hoàn toàn đối với đích <code>A</code>, số giây trung bình còn lại để đi từ <code>B</code> về <code>A</code> bằng hệt số giây trung bình từ <code>C</code> về <code>A</code> (cùng đặt là một ẩn <code>x</code> duy nhất)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách giây đầu tiên rời khỏi <code>A</code> &amp; đặt ẩn đối xứng <code>x</code>):</b> Xuất phát từ đỉnh <code>A</code>, ở giây thứ 1 con bọ chắc chắn phải nhảy sang <code>B</code> hoặc <code>C</code> (tốn trước <code>1</code> giây). Quan sát hình tam giác <code>ABC</code>: hai đỉnh <code>B</code> và <code>C</code> có vai trò đối xứng tuyệt đối so với đích <code>A</code>. Gọi <code>x</code> (giây) là thời gian trung bình (kỳ vọng) cần đi thêm tính từ lúc đang đứng ở <code>B</code> (hoặc tương đương đang đứng ở <code>C</code>) cho tới khi chạm đỉnh <code>A</code> lần đầu tiên. Khi đó thời gian trung bình cần tìm của cả hành trình là <code>E = 1 + x</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình trạng thái cho một bước nhảy từ đỉnh <code>B</code>):</b> Khi đang đứng tại <code>B</code>, con bọ tiêu tốn <code>1</code> giây tiếp theo để nhảy sang một trong hai đỉnh kề với xác suất bằng nhau là <code>1/2</code>:<br/>
      • <i>Nhánh 1 (xác suất <code>1/2</code> — nhảy thẳng về <code>A</code>):</i> Đã chạm đích <code>A</code> ngay lập tức, nên thời gian cần đi thêm sau cú nhảy này bằng <code>0</code> giây.<br/>
      • <i>Nhánh 2 (xác suất <code>1/2</code> — nhảy sang <code>C</code>):</i> Khi đặt chân sang <code>C</code>, bài toán "tìm đường về <code>A</code> từ <code>C</code>" giống hệt như lúc mới đứng ở <code>B</code>, nên thời gian trung bình cần đi thêm từ đó lại đúng bằng <code>x</code> giây!<br/>
      Gộp <code>1</code> giây vừa bước với trung bình hai nhánh, ta thu được phương trình bậc nhất:</p>
      <div class="math-block">x = 1 + ${frac('1', '2')} × 0 + ${frac('1', '2')} × x</div>
      <p><b>Bước 3 (Giải phương trình bậc nhất tìm <code>x</code> và tính <code>E</code>):</b> Từ <code>x = 1 + x/2</code>, trừ <code>x/2</code> ở cả hai vế được <code>x − x/2 = 1 ⇔ x/2 = 1 ⇔ x = 2</code> (giây). Thay vào biểu thức ở Bước 1: <code>E = 1 + x = 1 + 2 = 3</code> (giây).</p>
      <p><b>Bước 4 (Thử lại bằng tổng xác suất thực tế các lượt đầu &amp; Kết luận):</b> Thử cộng vài số hạng đầu của kỳ vọng: về ở giây 2 (<code>2 × 1/2 = 1</code>) + giây 3 (<code>3 × 1/4 = 0.75</code>) + giây 4 (<code>4 × 1/8 = 0.5</code>) + giây 5 (<code>5 × 1/16 = 0.3125</code>) + giây 6 (<code>6 × 1/32 = 0.1875</code>)... tổng tiến nhanh và hội tụ chính xác về <code>3</code> (khớp Định lý Kac: kỳ vọng thời gian quay lại đỉnh trên đồ thị đối xứng 3 đỉnh bằng <code>3</code>!). Vậy trung bình mất đúng <b><code>3</code></b> giây.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tính trực tiếp Tổng Chuỗi Vô Hạn <code>S = ∑ k / 2<sup>k−1</sup></code> bằng mẹo Nhân đôi trừ lùi):</b><br/>
      • Để chạm lại đỉnh <code>A</code> <b>lần đầu tiên</b> đúng vào giây thứ <code>k</code> (với <code>k ≥ 2</code>):<br/>
      &nbsp;&nbsp;– Bước 1 (từ <code>A</code>): nhảy sang <code>B</code> hoặc <code>C</code> đều được → xác suất <code>1</code>.<br/>
      &nbsp;&nbsp;– Các bước giữa từ giây <code>2</code> đến giây <code>k − 1</code> (có <code>k − 2</code> bước): mỗi bước <b>bắt buộc phải né đỉnh <code>A</code></b> (tức nhảy qua lại <code>B ↔ C</code>, xác suất <code>1/2</code> mỗi bước) → xác suất <code>(1/2)<sup>k−2</sup></code>.<br/>
      &nbsp;&nbsp;– Bước thứ <code>k</code> cuối cùng: nhảy thẳng vào <code>A</code> → xác suất <code>1/2</code>.<br/>
      Nhân lại, xác suất về <code>A</code> lần đầu ở đúng giây thứ <code>k</code> là <code>pₖ = (1/2)<sup>k−1</sup></code> (kiểm tra tổng xác suất: <code>1/2 + 1/4 + 1/8 + ··· = 1</code> ✓).<br/>
      • Thời gian trung bình là tổng: <code>E = 2·(1/2) + 3·(1/4) + 4·(1/8) + 5·(1/16) + ···</code> &nbsp;<code>(1)</code>.<br/>
      • Nhân cả hai vế của <code>(1)</code> với <code>2</code>: <code>2E = 2 + 3·(1/2) + 4·(1/4) + 5·(1/8) + ···</code> &nbsp;<code>(2)</code>.<br/>
      • Lấy <code>(2) − (1)</code> theo từng cột có cùng mẫu số: <code>E = 2 + (1/2 + 1/4 + 1/8 + 1/16 + ···) = 2 + 1 = <b>3 giây</b></code>!</p>
    `
  });

  upgradeExam('406-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Tô màu Đen – Trắng trên Hình vuông (Đồ thị hai phía):</b><br/>
      • Vẽ hình vuông <code>ABCD</code> theo vòng tròn 4 đỉnh: đỉnh <code>A</code> nối cạnh với <code>B</code> và <code>D</code>; đỉnh <code>C</code> cũng nối cạnh với <code>B</code> và <code>D</code> (không có đường chéo!).<br/>
      • Nếu ta tô hai đỉnh đối diện <b><code>A, C</code> màu Trắng</b> và hai đỉnh đối diện <b><code>B, D</code> màu Đen</b>, bạn sẽ thấy một hiện tượng cực đẹp: mọi cạnh của hình vuông đều nối 1 ô Trắng với 1 ô Đen! Nghĩa là <b>cứ mỗi giây nhảy 1 bước, con ếch bắt buộc phải đổi màu ô đang đứng (<code>Trắng ↔ Đen</code>)</b>!</p>
      <ol>
        <li><b>Tại sao bài toán trên hình vuông lại dễ đến bất ngờ so với trên tam giác?</b> Trên tam giác có 3 đỉnh (số lẻ) nên từ <code>B</code> có thể nhảy sang <code>C</code> mà không đổi nhóm; còn trên hình vuông 4 đỉnh, ở các giây lẻ (<code>1, 3, 5</code>) con ếch <b>100% chỉ có thể đứng ở <code>B</code> hoặc <code>D</code></b>!</li>
        <li><b>Đòn kết liễu ở giây thứ 6:</b> Dù ở giây thứ 5 con ếch đang đứng ở <code>B</code> hay ở <code>D</code>, nhìn sang hai bên nó đều chỉ thấy đúng <code>A</code> và <code>C</code> với cơ hội <code>1/2</code> nhảy về <code>A</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tô màu hai nhóm đỉnh đối diện để khóa vị trí ở giây lẻ thứ 5):</b> Chia 4 đỉnh của hình vuông <code>ABCD</code> thành hai nhóm đỉnh không kề nhau: Nhóm Trắng <code>{A, C}</code> và Nhóm Đen <code>{B, D}</code>. Vì hai đỉnh kề cạnh trên hình vuông luôn khác màu nhau, mỗi cú nhảy của con ếch luôn làm đổi màu vị trí đứng: <code>Trắng → Đen → Trắng → Đen...</code><br/>
      Do lúc <code>t = 0</code> con ếch xuất phát tại <code>A</code> (Nhóm Trắng), nên ở mọi thời điểm <b>lẻ</b> (<code>t = 1, 3, 5</code>) con ếch chắc chắn phải đứng ở Nhóm Đen <code>{B, D}</code> (xác suất đứng ở <code>A</code> hay <code>C</code> lúc <code>t = 5</code> bằng <code>0</code>). Suy ra tổng xác suất ở hai đỉnh <code>B</code> và <code>D</code> tại giây thứ 5 luôn bằng <code>1</code>:</p>
      <div class="math-block">P(giây 5 ở B) + P(giây 5 ở D) = 1</div>
      <p><b>Bước 2 (Xét xác suất nhảy về <code>A</code> ở giây thứ 6 từ từng vị trí):</b><br/>
      • Nếu giây thứ 5 ếch đang đứng tại <code>B</code>: hai đỉnh kề cạnh với <code>B</code> là <code>A</code> và <code>C</code>, nên xác suất giây thứ 6 nó nhảy vào <code>A</code> bằng <code>1/2</code>.<br/>
      • Nếu giây thứ 5 ếch đang đứng tại <code>D</code>: hai đỉnh kề cạnh với <code>D</code> cũng là <code>A</code> và <code>C</code>, nên xác suất giây thứ 6 nó nhảy vào <code>A</code> cũng đúng bằng <code>1/2</code>!</p>
      <p><b>Bước 3 (Cộng xác suất hai trường hợp rời nhau để tìm đáp số):</b> Đặt nhân tử chung <code>1/2</code> ra ngoài:</p>
      <div class="math-block">P(giây 6 ở A) = P(giây 5 ở B) × ${frac('1', '2')} + P(giây 5 ở D) × ${frac('1', '2')} = ${frac('1', '2')} × [P(giây 5 ở B) + P(giây 5 ở D)] = ${frac('1', '2')} × 1 = ${frac('1', '2')}</div>
      <p><b>Bước 4 (Thử lại bằng quy luật đối xứng &amp; Kết luận):</b> Thử ở <code>t = 2</code> giây: 4 lộ trình <code>A→B→A, A→B→C, A→D→A, A→D→C</code> có đúng <code>2/4 = 1/2</code> về <code>A</code> (và <code>2/4 = 1/2</code> sang <code>C</code>), chứng tỏ từ giây chẵn thứ 2 trở đi vai trò của <code>A</code> và <code>C</code> đã cân bằng 50%–50% vĩnh viễn! Vậy xác suất sau 6 giây đứng ở <code>A</code> bằng <code>${frac('1', '2')}</code> (đáp số phân số tối giản: <b><code>1/2</code></b>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đếm trực tiếp số lộ trình trên không gian mẫu <code>2⁶ = 64</code> qua từng chặng 2 giây):</b><br/>
      • Sau 6 giây, mỗi giây có 2 lựa chọn (rẽ trái hoặc rẽ phải dọc cạnh hình vuông) nên có tổng cộng <code>2⁶ = 64</code> lộ trình đồng khả năng.<br/>
      • Hãy gộp cứ <b>2 giây liên tiếp làm 1 chặng đôi</b> (6 giây gồm 3 chặng đôi). Xét một con ếch đang đứng ở một đỉnh thuộc cặp <code>{A, C}</code>:<br/>
      &nbsp;&nbsp;– Nếu đầu chặng đôi đứng ở <code>A</code>: sau 2 giây có 4 nhánh đi là <code>A→B→A</code>, <code>A→D→A</code> (<code>2</code> nhánh về <code>A</code>) và <code>A→B→C</code>, <code>A→D→C</code> (<code>2</code> nhánh sang <code>C</code>).<br/>
      &nbsp;&nbsp;– Nếu đầu chặng đôi đứng ở <code>C</code>: sau 2 giây cũng có đúng <code>2</code> nhánh sang <code>A</code> (<code>C→B→A, C→D→A</code>) và <code>2</code> nhánh về <code>C</code> (<code>C→B→C, C→D→C</code>)!<br/>
      • Như vậy, bất kể đầu chặng đôi có bao nhiêu lộ trình ở <code>A</code> và bao nhiêu lộ trình ở <code>C</code>, cuối chặng đôi số lộ trình luôn chia đôi bằng khít nhau giữa <code>A</code> và <code>C</code>:<br/>
      &nbsp;&nbsp;– Sau 2 giây: <code>2</code> lộ trình ở <code>A</code>, <code>2</code> lộ trình ở <code>C</code>.<br/>
      &nbsp;&nbsp;– Sau 4 giây: <code>8</code> lộ trình ở <code>A</code>, <code>8</code> lộ trình ở <code>C</code>.<br/>
      &nbsp;&nbsp;– Sau 6 giây: <code>32</code> lộ trình ở <code>A</code>, <code>32</code> lộ trình ở <code>C</code> ⇒ Xác suất = <code>${frac('32', '64')} = ${frac('1', '2')}</code> (đáp số <b><code>1/2</code></b>)!</p>
    `
  });

  upgradeExam('406-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hình tứ diện đều <code>ABCD</code> trong không gian 3D:</b><br/>
      • <b>Tứ diện đều <code>ABCD</code></b> là hình chóp tam giác có cả 4 mặt đều là các tam giác đều bằng nhau (như kim tự tháp đáy tam giác). Điểm đặc biệt nhất của nó là: có tất cả <code>4</code> đỉnh <code>A, B, C, D</code> và <b>bất kỳ hai đỉnh nào cũng có một cạnh nối trực tiếp với nhau</b>!<br/>
      • Vì từ mỗi đỉnh có đúng <b><code>3</code> cạnh</b> tỏa sang 3 đỉnh còn lại, mỗi giây con bọ có <code>3</code> ngả đi đồng khả năng (xác suất <code>1/3</code> mỗi ngả; sau 4 giây có <code>3⁴ = 81</code> hành trình).</p>
      <ol>
        <li><b>Làm sao giải bài không gian 3D này nhanh như bài tam giác phẳng?</b> Nhờ tính đối xứng hoàn hảo của tứ diện đều: đứng từ đỉnh xuất phát <code>A</code> nhìn xuống đáy, ba đỉnh <code>B, C, D</code> có vai trò <b>bình đẳng 100%</b>!</li>
        <li><b>Gộp 4 đỉnh không gian về chỉ còn 2 trạng thái:</b> Gọi <code>pₙ</code> là xác suất đang ở <code>A</code> sau <code>n</code> giây, thì xác suất đang ở một trong 3 đỉnh đáy <code>{B, C, D}</code> chính là phần bù <code>1 − pₙ</code>; và từ bất kỳ đỉnh đáy nào cũng có đúng <code>1</code> trong <code>3</code> cạnh bò thẳng lên <code>A</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Gộp trạng thái đối xứng trên tứ diện đều):</b> Gọi <code>pₙ</code> là xác suất con bọ đang đứng tại đỉnh <code>A</code> sau <code>n</code> giây. Tại thời điểm xuất phát <code>n = 0</code>, con bọ ở sẵn tại <code>A</code> nên <code>p₀ = 1</code>. Ở mọi thời điểm <code>n − 1</code>, tổng xác suất con bọ đứng ở 4 đỉnh bằng <code>1</code>, nên xác suất con bọ đang đứng ở một trong 3 đỉnh còn lại <code>{B, C, D}</code> là <code>1 − p<sub>n−1</sub></code>.</p>
      <p><b>Bước 2 (Thiết lập công thức truy hồi xác suất giữa giây <code>n − 1</code> và giây <code>n</code>):</b><br/>
      • Nếu ở giây <code>n − 1</code> con bọ đang ở <code>A</code>: sang giây <code>n</code> nó bắt buộc phải bò dọc một cạnh sang <code>B, C</code> hoặc <code>D</code> (không được đứng yên), nên xác suất tiếp tục ở <code>A</code> là <code>0</code>.<br/>
      • Nếu ở giây <code>n − 1</code> con bọ đang ở <code>B</code>, <code>C</code> hoặc <code>D</code> (tổng xác suất xảy ra là <code>1 − p<sub>n−1</sub></code>): từ mỗi đỉnh đó có đúng <code>3</code> cạnh đi tiếp đồng khả năng, trong đó chỉ có <b><code>1</code> cạnh</b> dẫn thẳng về <code>A</code> (xác suất <code>1/3</code>). Suy ra công thức truy hồi cho mọi <code>n ≥ 1</code>:</p>
      <div class="math-block">pₙ = ${frac('1', '3')} × (1 − p<sub>n−1</sub>) &nbsp;&nbsp;(với p₀ = 1)</div>
      <p><b>Bước 3 (Tính tuần tự từng giây từ <code>n = 1</code> đến <code>n = 4</code> không bỏ bước quy đồng):</b><br/>
      • Sau <code>1</code> giây: <code>p₁ = (1/3) × (1 − 1) = (1/3) × 0 = 0</code>.<br/>
      • Sau <code>2</code> giây: <code>p₂ = (1/3) × (1 − 0) = 1/3</code>.<br/>
      • Sau <code>3</code> giây: <code>p₃ = (1/3) × (1 − 1/3) = (1/3) × (2/3) = 2/9</code>.<br/>
      • Sau <code>4</code> giây: <code>p₄ = (1/3) × (1 − 2/9) = (1/3) × (7/9) = ${frac('7', '27')}</code> (phân số đã tối giản vì <code>ƯCLN(7, 27) = 1</code>).</p>
      <p><b>Bước 4 (Thử lại bằng tổng xác suất 4 đỉnh &amp; Kết luận):</b> Sau 4 giây, xác suất ở <code>A</code> là <code>7/27 = 21/81</code>; phần còn lại <code>1 − 7/27 = 20/27 = 60/81</code> chia đều cho 3 đỉnh đối xứng <code>B, C, D</code> (mỗi đỉnh <code>20/81</code>); tổng <code>21/81 + 20/81 + 20/81 + 20/81 = 81/81 = 1</code> (khớp 100% và xấp xỉ <code>7/27 ≈ 0.259</code> tiến sát về <code>1/4 = 0.25</code>!). Vậy xác suất cần tìm là <code>${frac('7', '27')}</code> (đáp số phân số tối giản: <b><code>7/27</code></b>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đếm trực tiếp số chu trình 4 bước <code>A → v₁ → v₂ → v₃ → A</code> trên không gian mẫu <code>3⁴ = 81</code>):</b><br/>
      • Mỗi giây có <code>3</code> hướng bò nên sau 4 giây có tất cả <code>3 × 3 × 3 × 3 = 81</code> lộ trình đồng khả năng. Ta cần đếm số lộ trình dạng <code>A → v₁ → v₂ → v₃ → A</code> (trong đó hai đỉnh liên tiếp không bao giờ trùng nhau). Hãy chia thành 2 trường hợp theo đỉnh đứng ở giữa <code>v₂</code> (tại giây thứ 2):<br/>
      &nbsp;&nbsp;– <b>Trường hợp 1 (<code>v₂ = A</code>, dạng <code>A → v₁ → A → v₃ → A</code>):</b> Đỉnh <code>v₁</code> chọn bất kỳ trong <code>{B, C, D}</code> (<code>3</code> cách); đỉnh <code>v₃</code> cũng chọn bất kỳ trong <code>{B, C, D}</code> (<code>3</code> cách) ⇒ có <code>3 × 3 = 9</code> lộ trình.<br/>
      &nbsp;&nbsp;– <b>Trường hợp 2 (<code>v₂ ≠ A</code>, tức <code>v₂ ∈ {B, C, D}</code>):</b><br/>
      &nbsp;&nbsp;&nbsp;&nbsp;• Bước 1 chọn <code>v₁ ∈ {B, C, D}</code>: có <code>3</code> cách.<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;• Bước 2 chọn <code>v₂ ∈ {B, C, D}</code> nhưng phải khác <code>v₁</code>: có <code>2</code> cách.<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;• Bước 3 chọn <code>v₃</code>: vừa phải khác <code>v₂</code> (nơi đang đứng), vừa phải <b>khác <code>A</code></b> (để giây thứ 4 còn từ <code>v₃</code> bò về <code>A</code> được!): trong 4 đỉnh bỏ đi <code>v₂</code> và <code>A</code> còn đúng <code>2</code> cách.<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;⇒ Trường hợp 2 có <code>3 × 2 × 2 = 12</code> lộ trình.<br/>
      • Cộng hai trường hợp được <code>9 + 12 = 21</code> lộ trình hợp lệ ⇒ Xác suất = <code>${frac('21', '81')} = ${frac('7', '27')}</code> (đáp số <b><code>7/27</code></b>)!</p>
    `
  });

  upgradeExam('407-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Diện tích nửa hình tròn &amp; Đường kính vuông góc dây cung:</b><br/>
      • Hình tròn bán kính <code>R</code> có diện tích <code>πR²</code>, nên <b>nửa hình tròn</b> có diện tích bằng một nửa là <b><code>(1/2)πR²</code></b>. Khi khoét bỏ nửa hình tròn nhỏ bán kính <code>r</code> khỏi nửa hình tròn lớn bán kính <code>R</code>, diện tích phần còn lại là <code>S = (1/2)πR² − (1/2)πr² = (1/2)π(R² − r²)</code>.<br/>
      • Định lý SGK Lớp 9: Đường thẳng từ tâm <code>O</code> hạ vuông góc xuống dây cung <code>CD = 16</code> tại <code>M</code> luôn đi qua <b>trung điểm</b> của dây đó (nên <code>MC = MD = 16 ÷ 2 = 8</code>)!</p>
      <ol>
        <li><b>Tại sao đề bài không cho <code>R</code> và cũng không cho <code>r</code> mà vẫn tìm ra một con số cố định?</b> Bởi vì công thức diện tích chỉ cần biết duy nhất <b>hiệu hai bình phương <code>R² − r²</code></b> chứ không cần biết riêng từng bán kính!</li>
        <li><b>Chìa khóa nối hai bán kính vào cùng một tam giác vuông:</b> Dây <code>CD</code> song song với đường kính <code>AB</code> và tiếp xúc với đỉnh cao nhất của nửa đường tròn nhỏ, nên khoảng cách giữa hai đường thẳng song song <code>CD</code> và <code>AB</code> chính bằng bán kính nhỏ <b><code>r</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kẻ hai bán kính vuông góc với dây <code>CD</code> để tìm mối liên hệ với <code>r</code>):</b> Gọi <code>O</code> và <code>R</code> là tâm và bán kính nửa đường tròn lớn (<code>R &gt; 8</code>); gọi <code>O'</code> và <code>r</code> là tâm và bán kính nửa đường tròn nhỏ bị khoét (với <code>O'</code> nằm trên đoạn <code>AB</code> sao cho nửa đường tròn nhỏ nằm trọn trong nửa đường tròn lớn, tức <code>OO' ≤ R − r</code>).<br/>
      • Từ tâm <code>O</code> hạ <code>OM ⊥ CD</code> tại <code>M</code>. Theo định lý đường kính vuông góc với dây cung, <code>M</code> là trung điểm của <code>CD = 16</code> ⇒ <code>MC = MD = 16 ÷ 2 = 8</code>.<br/>
      • Gọi <code>T</code> là tiếp điểm của dây <code>CD</code> với nửa đường tròn nhỏ, theo tính chất tiếp tuyến ta có <code>O'T = r</code> và <code>O'T ⊥ CD</code>.</p>
      <p><b>Bước 2 (Chứng minh <code>OM = r</code> và dùng Pythagoras tính hiệu bất biến <code>R² − r²</code>):</b> Vì <code>CD ∥ AB</code> (hai đường thẳng song song) mà cả hai đoạn <code>OM</code> và <code>O'T</code> đều vuông góc với <code>CD</code> (và <code>O, O'</code> cùng thuộc <code>AB</code>), nên khoảng cách <code>OM</code> bằng đúng <code>O'T</code>: <code>OM = O'T = r</code>! Xét tam giác vuông <code>△OMC</code> vuông tại <code>M</code> có cạnh huyền <code>OC = R</code>, hai cạnh góc vuông <code>OM = r</code> và <code>MC = 8</code>. Theo định lý Pythagoras:</p>
      <div class="math-block">OM² + MC² = OC² &nbsp;⇔&nbsp; r² + 8² = R² &nbsp;⇔&nbsp; R² − r² = 64</div>
      <p><i>(Kiểm tra điều kiện tồn tại tiếp điểm <code>T</code> trên đoạn dây <code>CD</code>: vì <code>OO' ≤ R − r = (R² − r²)/(R + r) = 64/(R + r) &lt; 64/8 = 8 = MC</code> nên <code>MT = OO' &lt; MC</code>, tiếp điểm <code>T</code> luôn nằm hẳn bên trong đoạn <code>CD</code>!).</i></p>
      <p><b>Bước 3 (Tính diện tích phần tô đậm còn lại):</b> Lấy diện tích nửa hình tròn lớn trừ diện tích nửa hình tròn nhỏ bị khoét:</p>
      <div class="math-block">S = ${frac('1', '2')}πR² − ${frac('1', '2')}πr² = ${frac('1', '2')}π(R² − r²) = ${frac('1', '2')}π × 64 = 32π &nbsp;⇒&nbsp; k = 32</div>
      <p><b>Bước 4 (Thử lại bằng một cặp bán kính cụ thể &amp; Kết luận):</b> Thử chọn <code>R = 10</code> (và đặt đồng tâm <code>O' ≡ O</code>): khi đó <code>r = OM = √(10² − 8²) = 6</code>, diện tích còn lại là <code>(1/2)π(10² − 6²) = (1/2)π(100 − 36) = 32π</code> (khớp 100%!). Vậy giá trị nguyên cần tìm là <b><code>k = 32</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Kỹ thuật Đặc biệt hóa / Xét trường hợp biên trong phòng thi trắc nghiệm AMC 10):</b> Khi đề thi trắc nghiệm quốc tế không cho số đo cụ thể của <code>R</code> và <code>r</code> mà hỏi một đáp số duy nhất, điều đó gợi ý diện tích <code>S</code> không phụ thuộc vào kích thước của nửa đường tròn khoét <code>r</code>.</p>
      <p><b>Bước 2 (Cho bán kính khoét thu nhỏ tới giới hạn <code>r → 0</code>):</b> Hãy tưởng tượng ta thu nhỏ dần nửa đường tròn bị khoét về một chấm duy nhất (<code>r = 0</code>). Khi đó khoảng cách từ dây <code>CD</code> xuống đáy <code>AB</code> giảm về <code>0</code>, tức dây cung <code>CD = 16</code> hạ xuống trùng khít với đường kính <code>AB = 2R = 16 ⇒ R = 8</code>, và không còn gì bị khoét mất:</p>
      <div class="math-block">S = ${frac('1', '2')}π × 8² − 0 = ${frac('1', '2')}π × 64 = 32π &nbsp;⇒&nbsp; k = <b>32</b></div>
      <p><b>Bước 3 (Lưu ý quan trọng khi trình bày tự luận):</b> Cách cho <code>r = 0</code> giúp tìm và kiểm tra đáp số trong 5 giây ở bài trắc nghiệm, nhưng khi làm bài tự luận thi vào Lớp 10 Chuyên, bạn bắt buộc phải trình bày phép chứng minh Pythagoras <code>R² − r² = 8² = 64</code> ở Cách 1 để chứng minh diện tích thực sự bất biến!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tịnh tiến đồng tâm &amp; Lật đối xứng thành Hình vành khăn tròn đầy đủ):</b> Như đã thấy ở Cách 1, dù tâm <code>O'</code> dịch trái hay phải trên <code>AB</code> (trong phạm vi hợp lệ <code>OO' ≤ R − r</code>), chiều cao từ <code>AB</code> lên dây tiếp tuyến <code>CD</code> vẫn không đổi và luôn bằng <code>r = OM</code>. Do đó ta có thể dịch <code>O'</code> về trùng khít với <code>O</code> mà không làm thay đổi <code>R</code>, <code>r</code> cũng như diện tích phần còn lại.</p>
      <p><b>Bước 2 (Áp dụng Phương tích hai dây cắt nhau trên vành khăn tròn):</b> Lật đối xứng cả hình qua đường kính <code>AB</code>, ta được hai đường tròn đồng tâm <code>(O; R)</code> và <code>(O; r)</code> tạo thành một chiếc nhẫn (hình vành khăn) có diện tích gấp đôi diện tích cần tìm (<code>2S</code>). Kẻ đường kính của <code>(O; R)</code> đi qua trung điểm tiếp xúc <code>M</code> của dây <code>CD</code>: đường kính này bị điểm <code>M</code> chia thành hai đoạn có độ dài <code>R − r</code> và <code>R + r</code>. Theo hệ thức hai dây cắt nhau tại <code>M</code>:</p>
      <div class="math-block">(R − r)(R + r) = MC · MD = 8 × 8 = 64 &nbsp;⇒&nbsp; 2S = π(R² − r²) = 64π &nbsp;⇒&nbsp; S = 32π &nbsp;(k = <b>32</b>)</div>
    `
  });

  upgradeExam('407-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Dây cung chung của hai đường tròn cắt nhau &amp; Công thức diện tích:</b><br/>
      • Diện tích hình tròn bán kính <code>R</code> là <code>πR²</code>. Nên biết diện tích đường tròn <code>(O)</code> bằng <code>625π cm²</code>, ta suy ra ngay <code>R² = 625 ⇒ R = 25 cm</code>; và muốn tìm diện tích <code>k·π</code> của đường tròn <code>(S)</code> bán kính <code>r</code>, ta chỉ cần tìm chính xác <b><code>r²</code></b> (vì <code>k = r²</code>)!<br/>
      • Định lý cốt lõi Lớp 9: Khi hai đường tròn <code>(O)</code> và <code>(S)</code> cắt nhau tại hai điểm <code>A, B</code>, <b>đường nối hai tâm <code>OS</code> chính là đường trung trực của dây cung chung <code>AB</code></b> (tức <code>O, S</code> và trung điểm <code>M</code> của <code>AB</code> thẳng hàng, đồng thời <code>OM ⊥ AB</code> tại <code>M</code>)!</p>
      <ol>
        <li><b>Cạm bẫy đọc đề cực nguy hiểm:</b> Đề cho <code>OS = 10 cm</code> (tâm <code>S</code> cách tâm <code>O</code> một đoạn <code>10 cm</code>) chứ <b>không phải</b> đường tròn <code>(S)</code> đi qua <code>O</code>! Bán kính thật của đường tròn <code>(S)</code> phải là khoảng cách từ tâm <code>S</code> tới điểm nằm trên vành tròn là <b><code>r = SA</code></b>!</li>
        <li><b>Chìa khóa hai tam giác vuông chung cạnh <code>AM = 15</code>:</b> Dùng <code>△OMA</code> tính <code>OM = 20</code>, lấy <code>OM − OS = 20 − 10 = 10</code> ra <code>SM</code>, rồi dùng <code>△SMA</code> tính thẳng <code>r² = SM² + AM²</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm bán kính <code>OA</code> và tính khoảng cách <code>OM</code> từ tâm <code>O</code> tới dây chung <code>AB</code>):</b> Vì đường tròn <code>(O; R)</code> có diện tích <code>πR² = 625π cm²</code> nên <code>R² = 625 ⇒ OA = R = 25 cm</code>. Gọi <code>M</code> là trung điểm của dây cung chung <code>AB = 30 cm</code> ⇒ <code>AM = MB = 30 ÷ 2 = 15 cm</code> và <code>OM ⊥ AB</code> tại <code>M</code>. Áp dụng định lý Pythagoras trong tam giác vuông <code>△OMA</code> vuông tại <code>M</code>:</p>
      <div class="math-block">OM = √(OA² − AM²) = √(25² − 15²) = √(625 − 225) = √400 = 20 cm</div>
      <p><b>Bước 2 (Xác định vị trí điểm <code>S</code> và tính độ dài đoạn <code>SM</code>):</b> Theo giả thiết, tâm <code>S</code> nằm trên đoạn thẳng <code>OM</code> và cách tâm <code>O</code> một đoạn <code>OS = 10 cm</code>. Vì <code>10 cm &lt; 20 cm = OM</code> nên điểm <code>S</code> nằm giữa <code>O</code> và <code>M</code>, suy ra khoảng cách từ tâm <code>S</code> đến trung điểm <code>M</code> là:</p>
      <div class="math-block">SM = OM − OS = 20 − 10 = 10 cm</div>
      <p><i>(Lưu ý: Đường tròn <code>(S)</code> đi qua hai giao điểm <code>A, B</code> chứ không đi qua tâm <code>O</code>! Bán kính của đường tròn <code>(S)</code> chính là đoạn <code>r = SA = SB</code>).</i></p>
      <p><b>Bước 3 (Dùng Pythagoras trong <code>△SMA</code> tính <code>r²</code> và diện tích đường tròn <code>(S)</code>):</b> Vì <code>S</code> thuộc đường thẳng <code>OM ⊥ AB</code> nên tam giác <code>△SMA</code> cũng vuông tại <code>M</code>. Áp dụng định lý Pythagoras:</p>
      <div class="math-block">r² = SA² = SM² + AM² = 10² + 15² = 100 + 225 = 325 &nbsp;⇒&nbsp; S<sub>(S)</sub> = πr² = 325π cm²</div>
      <p><b>Bước 4 (Thử lại điều kiện hai đường tròn cắt nhau &amp; Kết luận):</b> Với <code>R = 25 cm</code> và <code>r = √325 ≈ 18.03 cm</code>, khoảng cách hai tâm <code>OS = 10 cm</code> thỏa mãn nghiêm ngặt <code>R − r ≈ 6.97 &lt; 10 &lt; 43.03 ≈ R + r</code> nên hai đường tròn thực sự cắt nhau tại <code>A, B</code> với dây chung <code>2√(325 − 100) = 30 cm</code> (khớp 100%!). Vậy hệ số cần tìm là <b><code>k = 325</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Nhận diện <code>S</code> là Trung điểm <code>OM</code> &amp; Dùng Công thức Đường trung tuyến trong <code>△OAM</code>):</b><br/>
      • Từ Bước 1, tam giác vuông <code>△OAM</code> vuông tại <code>M</code> có ba cạnh là bộ ba Pythagoras nhân 5: <code>AM = 15 cm</code>, <code>OM = 20 cm</code>, <code>OA = 25 cm</code>.<br/>
      • Vì tâm <code>S</code> nằm trên đoạn thẳng <code>OM = 20 cm</code> và <code>OS = 10 cm = OM ÷ 2</code>, nên <code>S</code> chính là <b>trung điểm của cạnh góc vuông <code>OM</code></b> (cho <code>SM = 20 − 10 = 10 cm</code>)!<br/>
      • Khi đó bán kính <code>r = SA</code> đóng vai trò là đường trung tuyến kẻ từ đỉnh <code>A</code> xuống cạnh đối diện <code>OM</code> của tam giác <code>△OAM</code>. Theo công thức đường trung tuyến (hoặc Pythagoras <code>SM² + AM² = 10² + 15²</code>):<br/>
      <code>r² = SA² = ${frac('2 · OA² + 2 · AM² − OM²', '4')} = ${frac('2 × 625 + 2 × 225 − 400', '4')} = ${frac('1250 + 450 − 400', '4')} = ${frac('1300', '4')} = 325</code>.<br/>
      • Diện tích hình tròn <code>(S)</code> là <code>πr² = 325π cm²</code> ⇒ <b><code>k = 325</code></b>!</p>
    `
  });

  upgradeExam('407-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Định lý "Dây lớn hơn thì gần tâm hơn" trong Đường tròn:</b><br/>
      • Trong cùng một đường tròn <code>(O; R)</code>, dây cung nào <b>dài hơn</b> thì nằm <b>gần tâm <code>O</code> hơn</b>; dây cung nào <b>ngắn hơn</b> thì bị đẩy ra <b>xa tâm <code>O</code> hơn</b>!<br/>
      • Khi hạ một tia từ tâm <code>O</code> vuông góc với hai dây song song <code>AB = 16 cm</code> và <code>CD = 12 cm</code> tại <code>H</code> và <code>K</code>, tia đó đi qua trung điểm mỗi dây nên chia đôi chúng thành các nửa dây <code>AH = 8 cm</code> và <code>CK = 6 cm</code>.</p>
      <ol>
        <li><b>Tại sao chữ "nằm về cùng một phía đối với tâm O" trong đề bài lại quyết định sống còn đáp số?</b> Vì hai dây nằm cùng một bên của tâm <code>O</code>, và dây <code>AB = 16</code> dài hơn <code>CD = 12</code> nên <code>H</code> nằm gần <code>O</code> hơn <code>K</code> (thứ tự thẳng hàng <code>O → H → K</code>), suy ra khoảng cách giữa hai dây là hiệu <b><code>OK − OH = HK = 2 cm</code></b>! (Nếu khác phía tâm thì <code>OK + OH = 2</code> là chuyện khác hẳn!).</li>
        <li><b>Chìa khóa khử bậc hai:</b> Đặt <code>OH = x</code> thì <code>OK = x + 2</code>. Cả hai tam giác vuông <code>△OHA</code> và <code>△OKC</code> đều có chung cạnh huyền bằng bán kính <code>R</code>, nên cho <code>x² + 8² = (x + 2)² + 6²</code> sẽ khử sạch <code>x²</code> ngay lập tức!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Hạ đường vuông góc chung từ tâm <code>O</code> chia đôi hai dây cung):</b> Từ tâm <code>O</code> kẻ đường thẳng vuông góc với dây <code>AB</code> tại <code>H</code>. Vì hai dây <code>AB</code> và <code>CD</code> song song với nhau nên đường thẳng <code>OH</code> cũng vuông góc với dây <code>CD</code> tại một điểm <code>K</code>. Theo định lý đường kính vuông góc với dây cung thì đi qua trung điểm của dây ấy, <code>H</code> là trung điểm của <code>AB = 16 cm</code> và <code>K</code> là trung điểm của <code>CD = 12 cm</code>:</p>
      <div class="math-block">AH = ${frac('16', '2')} = 8 cm &nbsp;&nbsp;và&nbsp;&nbsp; CK = ${frac('12', '2')} = 6 cm</div>
      <p><b>Bước 2 (Xác định thứ tự ba điểm <code>O, H, K</code> &amp; lập phương trình Pythagoras):</b> Trong đường tròn <code>(O; R)</code>, vì hai dây nằm về <b>cùng một phía</b> đối với tâm <code>O</code> nên <code>H</code> và <code>K</code> cùng thuộc một tia gốc <code>O</code>. Mặt khác dây <code>AB = 16 cm &gt; 12 cm = CD</code> nên <code>AB</code> gần tâm <code>O</code> hơn <code>CD</code> (<code>OH &lt; OK</code>), tức điểm <code>H</code> nằm giữa <code>O</code> và <code>K</code>. Do khoảng cách giữa hai dây song song là <code>HK = 2 cm</code>, đặt <code>OH = x</code> (<code>x &gt; 0</code>) thì <code>OK = x + 2</code>. Áp dụng định lý Pythagoras trong hai tam giác vuông <code>△OHA</code> (vuông tại <code>H</code>, cạnh huyền <code>OA = R</code>) và <code>△OKC</code> (vuông tại <code>K</code>, cạnh huyền <code>OC = R</code>):</p>
      <div class="math-block">OH² + AH² = R² = OK² + CK² &nbsp;⇔&nbsp; x² + 8² = (x + 2)² + 6²</div>
      <p><b>Bước 3 (Giải phương trình tìm <code>x</code> rồi tính bán kính <code>R</code>):</b> Khai triển hằng đẳng thức <code>(x + 2)² = x² + 4x + 4</code> ở vế phải:<br/>
      <code>x² + 64 = x² + 4x + 4 + 36 ⇔ x² + 64 = x² + 4x + 40</code>.<br/>
      Trừ <code>x²</code> ở cả hai vế được phương trình bậc nhất: <code>4x + 40 = 64 ⇔ 4x = 24 ⇔ x = 6 cm</code>.<br/>
      Thay <code>x = 6</code> ngược vào biểu thức của <code>R²</code>: <code>R² = 6² + 8² = 36 + 64 = 100 ⇒ R = √100 = 10 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Trong đường tròn bán kính <code>R = 10 cm</code>, dây dài <code>16 cm</code> cách tâm <code>√(10² − 8²) = 6 cm</code>, dây dài <code>12 cm</code> cùng phía cách tâm <code>√(10² − 6²) = 8 cm</code>, khoảng cách giữa hai dây là <code>8 − 6 = 2 cm</code> (khớp 100%!). Vậy <b><code>R = 10 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phát hiện Bộ ba Pythagoras <code>6 – 8 – 10</code> &amp; Chứng minh nghiệm duy nhất bằng Trục căn thức):</b><br/>
      • Với bán kính <code>R</code> (điều kiện tồn tại dây dài 16 là <code>R ≥ 8</code>), khoảng cách từ tâm <code>O</code> tới dây <code>CD = 12</code> là <code>OK = √(R² − 36)</code> và tới dây <code>AB = 16</code> là <code>OH = √(R² − 64)</code>. Vì hai dây nằm cùng phía tâm <code>O</code> nên ta cần giải phương trình:<br/>
      <code>f(R) = √(R² − 36) − √(R² − 64) = 2</code>.<br/>
      • Quan sát hai nửa dây cung là <code>6</code> và <code>8</code> — đây chính là hai cạnh góc vuông của tam giác vuông nổi tiếng <code>6 – 8 – 10</code>! Thử ngay <code>R = 10</code> được <code>f(10) = √(100 − 36) − √(100 − 64) = 8 − 6 = 2</code> (thỏa mãn!).<br/>
      • <b>Chứng minh không còn bán kính nào khác:</b> Nhân và chia biểu thức <code>f(R)</code> với lượng liên hợp <code>√(R² − 36) + √(R² − 64)</code>:<br/>
      <code>f(R) = ${frac('(R² − 36) − (R² − 64)', '√(R² − 36) + √(R² − 64)')} = ${frac('28', '√(R² − 36) + √(R² − 64)')}</code>.<br/>
      Khi <code>R</code> tăng lớn hơn <code>10</code> thì mẫu số tăng lớn hơn <code>8 + 6 = 14</code> nên <code>f(R) &lt; 28/14 = 2</code>; khi <code>8 ≤ R &lt; 10</code> thì mẫu số nhỏ hơn <code>14</code> nên <code>f(R) &gt; 2</code>. Vậy phương trình có nghiệm duy nhất <b><code>R = 10 cm</code></b>!</p>
    `
  });

  upgradeExam('407-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hình "Con dao thợ giày" (Arbelos) của Archimedes:</b><br/>
      • Hơn 2200 năm trước, nhà bác học Archimedes đặt tên miền cong hình lưỡi liềm này là <b>Arbelos</b> vì hình dáng của nó giống hệt lưỡi dao bán nguyệt mà những người thợ đóng giày Hy Lạp cổ đại dùng để cắt da!<br/>
      • Công thức diện tích duy nhất cần dùng là diện tích <b>nửa hình tròn bán kính <code>R</code></b>: <b><code>S<sub>nửa tròn</sub> = (1/2)πR²</code></b>.</p>
      <ol>
        <li><b>Cạm bẫy sai số phổ biến nhất trong phòng thi:</b> Đề bài cho <code>AB = 14 cm</code>, <code>AC = 10 cm</code>, <code>CB = 4 cm</code> đều là các <b>đường kính</b> chứ không phải bán kính! Nếu quên chia đôi (lấy nhầm <code>14², 10², 4²</code>) thì đáp số sẽ sai gấp 4 lần!</li>
        <li><b>Điều kỳ diệu sau phép trừ ba nửa hình tròn:</b> Hai nửa hình tròn nhỏ đường kính <code>AC</code> và <code>CB</code> chỉ chạm ngoài nhau tại đúng điểm <code>C</code> và nằm lọt hoàn toàn bên trong nửa hình tròn lớn đường kính <code>AB</code>, nên diện tích Arbelos chỉ đơn giản là <b>lấy diện tích nửa hình tròn lớn trừ đi tổng diện tích hai nửa hình tròn nhỏ</b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đổi độ dài 3 đường kính sang 3 bán kính tương ứng):</b> Từ các đường kính đã cho <code>AB = 14 cm</code>, <code>AC = 10 cm</code> và <code>CB = 4 cm</code> (thỏa mãn <code>AC + CB = 10 + 4 = 14 = AB</code> nên <code>C</code> nằm trên đoạn <code>AB</code>), ta chia đôi từng đoạn để được bán kính của 3 nửa đường tròn:</p>
      <div class="math-block">R = ${frac('AB', '2')} = ${frac('14', '2')} = 7 cm, &nbsp;&nbsp; r₁ = ${frac('AC', '2')} = ${frac('10', '2')} = 5 cm, &nbsp;&nbsp; r₂ = ${frac('CB', '2')} = ${frac('4', '2')} = 2 cm</div>
      <p><b>Bước 2 (Thiết lập công thức hiệu diện tích cho miền lưỡi liềm Arbelos):</b> Vì hai nửa hình tròn nhỏ đường kính <code>AC</code> và <code>CB</code> nằm cùng phía bờ <code>AB</code>, chỉ tiếp xúc ngoài nhau tại điểm <code>C</code> (không đè lên nhau) và nằm trọn bên trong nửa hình tròn lớn đường kính <code>AB</code>, diện tích miền Arbelos còn lại là:</p>
      <div class="math-block">S = ${frac('1', '2')}πR² − ${frac('1', '2')}πr₁² − ${frac('1', '2')}πr₂² = ${frac('1', '2')}π(R² − r₁² − r₂²)</div>
      <p><b>Bước 3 (Thay số và thực hiện phép tính bình phương tuần tự):</b> Thay <code>R = 7, r₁ = 5, r₂ = 2</code> vào biểu thức trong ngoặc:<br/>
      • <code>7² − 5² − 2² = 49 − 25 − 4 = 24 − 4 = 20</code>.<br/>
      • Nhân với <code>(1/2)π</code>: <code>S = (1/2)π × 20 = 10π cm²</code>. Đối chiếu với dạng <code>k · π cm²</code> của đề bài, ta tìm được <code>k = 10</code>.</p>
      <p><b>Bước 4 (Thử lại bằng Định lý tổng quát của Archimedes &amp; Kết luận):</b> Với mọi <code>r₁, r₂</code> thì <code>R = r₁ + r₂ ⇒ S = (1/2)π[(r₁ + r₂)² − r₁² − r₂²] = (1/2)π(2r₁r₂) = π · r₁ · r₂</code>! Thay <code>r₁ = 5, r₂ = 2</code> cho ngay <code>S = π × 5 × 2 = 10π cm²</code> (khớp 100%!). Vậy giá trị nguyên cần tìm là <b><code>k = 10</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh Định lý Hình tròn tương đương của Archimedes — Vẻ đẹp kinh điển của Hình học Lớp 9):</b><br/>
      • Từ điểm chia <code>C</code> trên đường kính <code>AB</code>, dựng tia vuông góc với <code>AB</code> cắt nửa đường tròn lớn tại <code>D</code> (tạo đoạn thẳng đứng <code>CD ⊥ AB</code> chia đôi miền Arbelos).<br/>
      • Nối <code>DA</code> và <code>DB</code>: vì góc nội tiếp <code>∠ADB</code> chắn nửa đường tròn lớn đường kính <code>AB</code> nên tam giác <code>△ADB</code> vuông tại <code>D</code> và có đường cao ứng với cạnh huyền là <code>CD</code>.<br/>
      • Theo hệ thức lượng trong tam giác vuông (SGK Lớp 9): bình phương đường cao bằng tích hai hình chiếu của hai cạnh góc vuông trên cạnh huyền, tức là <code>CD² = AC × CB = 10 × 4 = 40</code>.<br/>
      • Mặt khác, theo khai triển đại số tổng quát (với <code>AC = 2r₁, CB = 2r₂, AB = 2(r₁ + r₂)</code>), diện tích Arbelos luôn bằng:<br/>
      <code>S = ${frac('1', '2')}π(r₁ + r₂)² − ${frac('1', '2')}πr₁² − ${frac('1', '2')}πr₂² = π · r₁r₂ = ${frac('π · (2r₁)(2r₂)', '4')} = ${frac('π · AC · CB', '4')} = π · (${frac('CD', '2')})²</code>!<br/>
      • Nghĩa là diện tích miền lưỡi liềm cong Arbelos <b>luôn bằng đúng diện tích hình tròn có đường kính là đoạn <code>CD</code></b>: <code>S = (π × 40) ÷ 4 = 10π cm²</code> ⇒ <b><code>k = 10</code></b>!</p>
    `
  });

  upgradeExam('408-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Ô kề cạnh", "Chu vi vùng đỏ <code>P</code>" &amp; "Đại lượng không tăng":</b><br/>
      • Hai ô vuông gọi là <b>kề cạnh</b> khi chúng có chung nhau một cạnh dài <code>1</code> đơn vị (chỉ chạm ở trên, dưới, trái, phải; hai ô chỉ chạm góc chéo nhau thì <i>không</i> tính là kề cạnh!).<br/>
      • <b>Chu vi vùng đỏ <code>P</code></b> là tổng độ dài các đoạn ranh giới bao quanh các ô màu đỏ (mỗi ô đỏ đứng lẻ một mình có 4 cạnh nên chu vi là <code>4</code>; hai ô đỏ đứng sát cạnh nhau bị mất đi cạnh chung ở giữa nên chu vi chung chỉ còn <code>4 + 4 − 2 = 6</code>).</p>
      <ol>
        <li><b>Tại sao nếu thử mò mẫm vẽ trên bảng <code>6 × 6</code> ta không bao giờ chứng minh được <code>k = 5</code> là bất khả thi?</b> Vì có tới hàng trăm nghìn cách đặt 5 ô ban đầu trên 36 ô! Muốn chứng minh <code>k &lt; 6</code> không bao giờ phủ kín được bảng, bắt buộc phải tìm một "thước đo bất biến"!</li>
        <li><b>Phát hiện chấn động về Chu vi <code>P</code>:</b> Mỗi khi một ô trắng hóa đỏ, theo luật nó phải chạm vào <b>ít nhất <code>2</code> cạnh đỏ cũ</b> (làm biến mất <code>≥ 2</code> đoạn biên cũ) và chỉ đóng góp thêm <b>tối đa <code>2</code> cạnh biên mới</b> ⇒ <b>Chu vi <code>P</code> không bao giờ tăng lên được</b>! Mà lúc cuối cả bảng <code>6 × 6</code> đỏ hết có chu vi <code>4 × 6 = 24</code>, nên lúc đầu <code>k</code> ô phải có chu vi <code>4k ≥ 24 ⇒ k ≥ 6</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Chu vi vùng đỏ <code>P</code> không bao giờ tăng sau mỗi bước tô):</b> Coi mỗi ô vuông của bảng <code>6 × 6</code> có cạnh dài <code>1</code>. Gọi <code>P</code> là chu vi của vùng gồm tất cả các ô đã được tô đỏ (tức tổng số cạnh đơn vị của các ô đỏ mà không kề với ô đỏ nào khác). Xét một bước bất kỳ khi một ô trắng <code>X</code> được tô đỏ: theo đề bài, <code>X</code> phải kề cạnh với <code>m</code> ô đã đỏ trước đó, với <code>m ∈ {2, 3, 4}</code>.<br/>
      • Khi <code>X</code> hóa đỏ, <code>m</code> cạnh chung giữa <code>X</code> và <code>m</code> ô đỏ kia nằm lọt vào bên trong vùng đỏ nên <b>bị xóa khỏi chu vi</b> (làm chu vi giảm <code>m</code>).<br/>
      • Ngược lại, <code>4 − m</code> cạnh còn lại của <code>X</code> tiếp giáp với ô trắng hoặc mép ngoài bảng nên <b>trở thành biên mới</b> (làm chu vi tăng <code>4 − m</code>).<br/>
      Vậy độ thay đổi chu vi sau mỗi lần tô thêm 1 ô là:</p>
      <div class="math-block">ΔP = (4 − m) − m = 4 − 2m</div>
      <p>Vì điều kiện tô đòi hỏi <code>m ≥ 2</code> nên <code>2m ≥ 4 ⇒ ΔP = 4 − 2m ≤ 0</code> (cụ thể: nếu <code>m = 2</code> thì <code>ΔP = 0</code>; nếu <code>m = 3</code> thì <code>ΔP = −2</code>; nếu <code>m = 4</code> thì <code>ΔP = −4</code>). Do đó chu vi vùng đỏ <b>không bao giờ tăng</b> trong suốt quá trình lan truyền!</p>
      <p><b>Bước 2 (Đánh giá chặn dưới <code>k ≥ 6</code>):</b> Ở bước đầu tiên có <code>k</code> ô đỏ, mỗi ô có tối đa 4 cạnh biên nên chu vi ban đầu thỏa <code>P<sub>đầu</sub> ≤ 4k</code>. Giả sử sau hữu hạn bước cả <code>36</code> ô của hình vuông <code>6 × 6</code> đều hóa đỏ, khi đó vùng đỏ là toàn bộ hình vuông cạnh <code>6</code> có chu vi cuối <code>P<sub>cuối</sub> = 4 × 6 = 24</code>. Vì chu vi không tăng nên:</p>
      <div class="math-block">24 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k &nbsp;⇒&nbsp; 4k ≥ 24 &nbsp;⇔&nbsp; k ≥ 6</div>
      <p><b>Bước 3 (Chỉ ra một cách tô đúng <code>k = 6</code> ô ban đầu lan kín được cả 36 ô):</b> Đánh tọa độ các ô là <code>(hàng i, cột j)</code> với <code>1 ≤ i, j ≤ 6</code>. Ban đầu ta tô đỏ đúng <b><code>6</code> ô nằm trên đường chéo chính</b>: <code>(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)</code>.<br/>
      • <i>Đợt lan 1:</i> Mọi ô nằm sát hai bên đường chéo (có hiệu <code>|i − j| = 1</code>, gồm 10 ô như <code>(1,2), (2,1), (2,3)...</code>) đều kề cạnh với 2 ô chéo (ví dụ <code>(1,2)</code> kề cạnh dưới với <code>(2,2)</code> và cạnh trái với <code>(1,1)</code>) nên đồng loạt hóa đỏ!<br/>
      • <i>Các đợt lan 2, 3, 4, 5:</i> Lần lượt các đường chéo song song có <code>|i − j| = 2</code> (8 ô), <code>|i − j| = 3</code> (6 ô), <code>|i − j| = 4</code> (4 ô) và cuối cùng hai góc <code>(1,6), (6,1)</code> (<code>|i − j| = 5</code>) đều kề 2 ô vừa đỏ ở đợt trước nên hóa đỏ sạch sẽ đủ <code>36</code> ô!</p>
      <p><b>Bước 4 (Kiểm chứng hai chiều Cần – Đủ &amp; Kết luận):</b> Vừa chứng minh mọi <code>k ≤ 5</code> đều bất khả thi (vì <code>P<sub>đầu</sub> ≤ 20 &lt; 24</code>), vừa chỉ ra cấu hình <code>k = 6</code> đường chéo có <code>P<sub>đầu</sub> = 24</code> giữ nguyên <code>ΔP = 0</code> ở cả 30 bước tô để phủ kín bảng! Vậy giá trị nhỏ nhất của <code>k</code> là <b><code>6</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Biểu diễn bài toán bằng Đỉnh và Cạnh kề mà không cần vẽ chu vi):</b> Tại mỗi thời điểm, gọi <code>V</code> là tổng số ô đã đỏ, và gọi <code>E</code> là số cặp hai ô đỏ đứng kề cạnh nhau. Xét đại lượng kết hợp <code>I = 2V − E</code> (thực chất chính là một nửa chu vi vùng đỏ).</p>
      <p><b>Bước 2 (Chứng minh <code>I = 2V − E</code> không bao giờ tăng):</b><br/>
      • Lúc xuất phát có <code>V₀ = k</code> ô đỏ và <code>E₀ ≥ 0</code> cặp kề nhau, nên <code>I<sub>đầu</sub> = 2k − E₀ ≤ 2k</code>.<br/>
      • Mỗi khi tô đỏ thêm <code>1</code> ô mới, số ô đỏ tăng thêm <code>ΔV = +1</code>, nhưng vì ô mới phải kề cạnh với ít nhất <code>2</code> ô đỏ cũ nên số cặp ô đỏ kề cạnh tăng thêm <code>ΔE ≥ +2</code>. Suy ra <code>ΔI = 2·ΔV − ΔE ≤ 2(1) − 2 = 0</code> (không tăng!).</p>
      <p><b>Bước 3 (Tính <code>I<sub>cuối</sub></code> trên bảng đầy <code>6 × 6</code> để chốt <code>k = 6</code>):</b> Khi cả <code>V = 36</code> ô đều đỏ, mỗi hàng trong 6 hàng có <code>5</code> cặp ô kề ngang (<code>6 × 5 = 30</code>) và mỗi cột trong 6 cột có <code>5</code> cặp ô kề dọc (<code>6 × 5 = 30</code>), tổng cộng <code>E = 30 + 30 = 60</code> cặp cạnh kề:</p>
      <div class="math-block">I<sub>cuối</sub> = 2 × 36 − 60 = 12 ≤ I<sub>đầu</sub> ≤ 2k &nbsp;⇒&nbsp; k ≥ 6 &nbsp;(đạt dấu bằng tại 6 ô đường chéo ⇒ <b>k = 6</b>)</div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Cảnh báo bẫy logic cực lớn trong phòng thi Chuyên Toán — Phân biệt Điều kiện cần và Điều kiện đủ):</b> Rất nhiều thí sinh chỉ chứng minh được <code>4k ≥ 24 ⇒ k ≥ 6</code> rồi vội vàng kết luận ngay đáp số là <code>6</code> mà quên chỉ ra cấu hình 6 ô cụ thể — làm như vậy bị trừ tới một nửa số điểm!</p>
      <p><b>Bước 2 (Phản ví dụ chứng tỏ "Chu vi ≥ 24" chưa chắc đã lan kín được bảng):</b> Giả sử ban đầu bạn hào phóng tô đỏ sẵn tới <b><code>30</code> ô</b> của cả 5 hàng dưới (từ hàng 2 đến hàng 6, có chu vi <code>2 × (5 + 6) = 22</code>, hoặc khoét thêm vài ô bên trong để chu vi lên tới <code>28 &gt; 24</code>), nhưng bỏ trắng hoàn toàn hàng trên cùng (hàng 1). Khi đó mỗi ô trắng ở hàng 1 chỉ kề cạnh với <b>đúng <code>1</code> ô đỏ</b> ngay dưới chân nó (không có ô trắng nào kề 2 ô đỏ!), nên quá trình lan truyền bị "đóng băng" ngay từ giây đầu tiên và không bao giờ chạm được lên hàng 1!</p>
      <p><b>Bước 3 (Quy tắc khung bao chữ nhật):</b> Một tập ô đỏ chỉ phủ kín được bảng <code>6 × 6</code> khi khung chữ nhật nhỏ nhất bao quanh nó trải rộng hết cả 6 hàng và 6 cột, tiêu biểu nhất là <b><code>6</code> ô trên đường chéo chính</b> (hoặc đường chéo phụ), chốt <code>k<sub>min</sub> = <b>6</b></code>!</p>
    `
  });

  upgradeExam('408-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Đếm bằng hai cách" &amp; "Bổ đề Bắt tay" bằng ngôn ngữ đời thường:</b><br/>
      • <b>Đếm bằng hai cách:</b> Hãy tưởng tượng cứ mỗi cặp bạn quen nhau <i>khác trường</i> (1 bạn Trường A quen 1 bạn Trường B), ta căng 1 sợi ruy-băng nối giữa hai bạn. Khi đó tổng số đầu dây cầm bên phía Trường A bắt buộc phải <b>bằng khít</b> tổng số đầu dây cầm bên phía Trường B!<br/>
      • <b>Bổ đề Bắt tay:</b> Trong nội bộ Trường A, hai bạn quen nhau giống như bắt tay nhau một cái. Mỗi cái bắt tay luôn cần đúng <b><code>2</code> bàn tay</b>, nên tổng số lượt quen cộng lại của tất cả học sinh Trường A bắt buộc phải là một <b>số CHẴN</b>!</p>
      <ol>
        <li><b>Cạm bẫy "sát thủ" đánh lừa thí sinh chọn nhầm đáp số <code>77</code>:</b> Gọi Trường A có <code>a</code> bạn, Trường B có <code>b</code> bạn. Đếm sợi dây nối hai trường cho ngay <code>4a = 3b ⇒ a = 3t, b = 4t ⇒ a + b = 7t ≤ 80</code>. Nếu vội lấy <code>t = 11</code> ra <code>77</code> là <b>sập bẫy 100%</b>!</li>
        <li><b>Tại sao <code>t = 11</code> (tức <code>a = 33</code> học sinh Trường A) lại vô lý?</b> Vì mỗi bạn Trường A quen đúng <code>5</code> bạn cùng Trường A! Nếu có <code>33</code> bạn thì tổng số lượt quen nội bộ là <code>33 × 5 = 165</code> (số lẻ, không chia hết cho 2!) — vi phạm Bổ đề Bắt tay! Vậy <code>a</code> phải chẵn, kéo theo <b><code>t</code> bắt buộc là số chẵn</b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm bằng hai cách số cặp quen nhau giữa Trường A và Trường B):</b> Gọi <code>a</code> là số học sinh Trường A và <code>b</code> là số học sinh Trường B tham dự buổi liên hoan (theo đề bài cả hai trường đều có học sinh dự nên <code>a, b</code> là các số nguyên dương, và quan hệ quen biết là hai chiều). Xét tổng số cặp quen nhau gồm 1 học sinh Trường A và 1 học sinh Trường B:<br/>
      • Đếm từ phía Trường A: có <code>a</code> học sinh, mỗi bạn quen đúng <code>4</code> bạn Trường B ⇒ có <code>4a</code> cặp.<br/>
      • Đếm từ phía Trường B: có <code>b</code> học sinh, mỗi bạn quen đúng <code>3</code> bạn Trường A ⇒ có <code>3b</code> cặp.<br/>
      Hai cách đếm cùng một tập cặp quen nên phải bằng nhau:</p>
      <div class="math-block">4a = 3b</div>
      <p>Vì <code>3</code> và <code>4</code> nguyên tố cùng nhau (<code>ƯCLN(3, 4) = 1</code>), nên <code>a</code> phải chia hết cho <code>3</code>: đặt <code>a = 3t</code> (với <code>t ≥ 1</code> nguyên dương), thay vào được <code>4(3t) = 3b ⇒ b = 4t</code>.</p>
      <p><b>Bước 2 (Áp dụng Bổ đề Bắt tay trong nội bộ Trường A để ép <code>t</code> chẵn):</b> Chỉ xét riêng các mối quen biết bên trong Trường A: mỗi bạn trong số <code>a</code> học sinh Trường A quen đúng <code>5</code> bạn khác cũng thuộc Trường A. Nếu cộng số bạn quen cùng trường của tất cả <code>a</code> học sinh lại được tổng <code>5a</code>, trong đó mỗi cặp hai bạn quen nhau đã được tính <b><code>2</code> lần</b> (từ cả hai phía). Vậy số cặp quen nội bộ Trường A là <code>(5a) ÷ 2</code>, buộc <code>5a</code> phải là <b>số chẵn</b>! Vì <code>5</code> lẻ nên <code>a = 3t</code> phải chẵn, và vì <code>3</code> cũng lẻ nên <b><code>t</code> bắt buộc phải là số chẵn</b>: đặt <code>t = 2m</code> (<code>m ≥ 1</code> nguyên dương).</p>
      <p><b>Bước 3 (Giải bất phương trình tìm giá trị lớn nhất của tổng <code>a + b</code>):</b> Thay <code>t = 2m</code> vào <code>a = 6m</code> và <code>b = 8m</code>, tổng số học sinh hai trường là:</p>
      <div class="math-block">a + b = 6m + 8m = 14m ≤ 80 &nbsp;⇒&nbsp; m ≤ ${frac('80', '14')} = 5${frac('5', '7')}</div>
      <p>Vì <code>m</code> là số nguyên dương nên <code>m ≤ 5</code>, suy ra <code>a + b = 14m ≤ 14 × 5 = 70</code>.</p>
      <p><b>Bước 4 (Kiểm chứng cấu hình thực tế đạt <code>70</code> học sinh &amp; Kết luận):</b> Với <code>m = 5</code> (<code>a = 30</code> bạn Trường A, <code>b = 40</code> bạn Trường B):<br/>
      • Nội bộ Trường A: xếp <code>30</code> bạn A vào <code>5</code> bàn tròn, mỗi bàn <code>6</code> bạn đôi một quen hết nhau trong bàn ⇒ mỗi bạn A quen đúng <code>6 − 1 = 5</code> bạn cùng trường A (thỏa điều kiện i).<br/>
      • Giữa hai trường: chia <code>30</code> bạn A thành <code>10</code> nhóm nhỏ (mỗi nhóm <code>3</code> bạn) và chia <code>40</code> bạn B thành <code>10</code> nhóm nhỏ (mỗi nhóm <code>4</code> bạn), ghép từng đôi 1 nhóm A với 1 nhóm B cho quen chéo tất cả giữa hai nhóm đó ⇒ mỗi bạn A quen đúng <code>4</code> bạn B, mỗi bạn B quen đúng <code>3</code> bạn A (thỏa ii, iii, iv 100%!). Vậy tổng số học sinh lớn nhất là <b><code>70</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Mô hình hóa Đồ thị hai khối &amp; Nhân bản từ Cấu hình Hạt nhân nhỏ nhất <code>m = 1</code>):</b><br/>
      • Trong Lý thuyết Đồ thị, mỗi học sinh là 1 đỉnh và mỗi mối quen biết là 1 cạnh nối hai đỉnh. Từ số cạnh nối giữa khối đỉnh A và khối đỉnh B bằng <code>4a = 3b</code> (với <code>ƯCLN(4, 3) = 1</code>) suy ra <code>a = 3t</code> và <code>b = 4t</code>.<br/>
      • Xét đồ thị con chỉ gồm <code>a</code> đỉnh Trường A: đây là đồ thị đều bậc <code>5</code> (mỗi đỉnh nối đúng 5 cạnh). Vì tổng bậc của mọi đồ thị bằng <code>2</code> lần số cạnh nên <code>5a = 15t</code> phải chia hết cho <code>2</code> ⇒ <code>t</code> chia hết cho <code>2</code> (<code>t = 2m</code>), tức mọi nghiệm hợp lệ phải là bội nguyên dương của <b>cấu hình hạt nhân nhỏ nhất <code>m = 1</code> (gồm <code>6</code> bạn A + <code>8</code> bạn B = <code>14</code> học sinh)</b>!<br/>
      • Kiểm tra hạt nhân <code>14</code> học sinh tồn tại thật: cho cả <code>6</code> bạn A quen hết nhau (mỗi người quen 5 bạn A); tách 6 bạn A thành hai bộ ba <code>A₁(3), A₂(3)</code> và tách 8 bạn B thành hai bộ bốn <code>B₁(4), B₂(4)</code>, nối đầy đủ <code>A₁ ↔ B₁</code> và <code>A₂ ↔ B₂</code> (mỗi A quen 4 B, mỗi B quen 3 A)!<br/>
      • Nhân bản lên nhiều cụm hạt nhân rời nhau sao cho tổng không vượt quá <code>80</code>: lấy <code>⌊80 ÷ 14⌋ = 5</code> cụm hạt nhân độc lập thu được giá trị cực đại là <code>5 × 14 = <b>70 học sinh</b></code>!</p>
    `
  });

  upgradeExam('408-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Đại lượng Bất biến" &amp; Biệt thức <code>Δ = b² − 4ac</code>:</b><br/>
      • Trong các bài toán "cho phép biến đổi lặp đi lặp lại hỏi có tới được đích không", nếu đáp số là <i>Không thể</i> thì 99% là nhờ một <b>Đại lượng Bất biến (Invariant)</b> — giống như dấu vân tay không bao giờ đổi dù bạn biến hình hàng vạn bước!<br/>
      • Với tam thức bậc hai <code>f(x) = ax² + bx + c</code>, con số đặc trưng quen thuộc nhất trong SGK Lớp 9 chính là <b>biệt thức <code>Δ = b² − 4ac</code></b>!</p>
      <ol>
        <li><b>Thử kiểm tra nhanh dấu vân tay <code>Δ</code> trên hai phép biến đổi của đề bài:</b><br/>
        • Phép 1 chỉ tráo chỗ <code>a</code> và <code>c</code> thành <code>cx² + bx + a</code>: tích <code>c × a</code> vẫn bằng <code>a × c</code> nên <code>b² − 4ca = b² − 4ac</code> giữ nguyên 100%!<br/>
        • Phép 2 đổi <code>(a, b, c)</code> thành <code>(a + b + c, 2a + b, a)</code>: khi tính <code>(2a + b)² − 4(a + b + c)a</code>, hai cụm <code>4a² + 4ab</code> tự triệt tiêu sạch sẽ, cũng trả về đúng <code>b² − 4ac</code>!</li>
        <li><b>Kết liễu bài toán trong 5 giây:</b> Chỉ cần tính <code>Δ</code> ở vạch xuất phát <code>x² + 4x + 3</code> và <code>Δ</code> ở vạch đích <code>x² + 10x + 9</code>; hễ khác nhau là khẳng định ngay <b><code>khong</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Biệt thức <code>Δ = b² − 4ac</code> không đổi qua Phép biến đổi 1):</b> Xét đa thức bậc hai bất kỳ hiện có trên bảng là <code>f(x) = ax² + bx + c</code> với biệt thức <code>Δ = b² − 4ac</code>. Khi áp dụng Phép 1, đa thức mới là <code>f₁(x) = cx² + bx + a</code> (hệ số bậc hai mới là <code>a' = c</code>, hệ số bậc nhất mới là <code>b' = b</code>, hệ số tự do mới là <code>c' = a</code>). Biệt thức mới bằng:</p>
      <div class="math-block">Δ₁ = (b')² − 4a'c' = b² − 4 × c × a = b² − 4ac = Δ</div>
      <p><b>Bước 2 (Chứng minh Biệt thức <code>Δ = b² − 4ac</code> cũng không đổi qua Phép biến đổi 2):</b> Khi áp dụng Phép 2, đa thức mới là <code>f₂(x) = (a + b + c)x² + (2a + b)x + a</code> (với <code>a'' = a + b + c</code>, <code>b'' = 2a + b</code>, <code>c'' = a</code>). Ta khai triển chi tiết biệt thức mới <code>Δ₂ = (b'')² − 4a''c''</code> không bỏ bước nào:</p>
      <div class="math-block">Δ₂ = (2a + b)² − 4(a + b + c)a = (4a² + 4ab + b²) − (4a² + 4ab + 4ac) = b² − 4ac = Δ</div>
      <p>Như vậy, cả Phép 1 lẫn Phép 2 đều bảo toàn tuyệt đối giá trị của biệt thức <code>Δ</code>! Suy ra sau bất kỳ số hữu hạn bước biến đổi nào từ đa thức ban đầu <code>f₀(x)</code>, mọi đa thức xuất hiện trên bảng đều bắt buộc phải có cùng biệt thức với <code>f₀(x)</code>.</p>
      <p><b>Bước 3 (Tính và so sánh biệt thức tại trạng thái đầu <code>f₀(x)</code> và trạng thái đích <code>g(x)</code>):</b><br/>
      • Tại đa thức xuất phát <code>f₀(x) = x² + 4x + 3</code> (<code>a = 1, b = 4, c = 3</code>): <code>Δ(f₀) = 4² − 4 × 1 × 3 = 16 − 12 = 4</code>.<br/>
      • Tại đa thức đích <code>g(x) = x² + 10x + 9</code> (<code>a = 1, b = 10, c = 9</code>): <code>Δ(g) = 10² − 4 × 1 × 9 = 100 − 36 = 64</code>.</p>
      <p><b>Bước 4 (Thử kiểm chứng 1 bước cụ thể &amp; Kết luận):</b> Thử áp dụng Phép 2 lên <code>x² + 4x + 3</code> được <code>8x² + 6x + 1</code> có <code>Δ = 6² − 4 × 8 × 1 = 36 − 32 = 4</code> (vẫn khóa cứng ở <code>4</code>!). Vì <code>Δ(f₀) = 4 ≠ 64 = Δ(g)</code>, nên sau hữu hạn bước <b>Không thể</b> thu được <code>g(x)</code> (nhập đáp số chuẩn: <b><code>khong</code></b>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Giải mã Bí mật của Người ra đề — Vì sao nhìn vào Phép 2 biết ngay Bất biến là <code>Δ</code>?):</b><br/>
      • Nhiều bạn thắc mắc: <i>"Làm sao người giải nghĩ ra được <code>Δ = b² − 4ac</code> nhanh thế?"</i> Hãy viết hai phép biến đổi dưới ngôn ngữ hàm số (với <code>x ≠ 0</code>):<br/>
      &nbsp;&nbsp;– <b>Phép 1</b> đảo ngược thứ tự hệ số <code>cx² + bx + a</code> chính là phép nghịch đảo biến <code>f₁(x) = x² · f(${frac('1', 'x')})</code>.<br/>
      &nbsp;&nbsp;– Còn trong <b>Phép 2</b>, hãy nhìn ba hệ số <code>(a + b + c)</code>, <code>(2a + b)</code> và <code>a</code>: nếu ta tịnh tiến biến số sang trái 1 đơn vị thành <code>h(x) = f(x + 1) = a(x + 1)² + b(x + 1) + c = ax² + (2a + b)x + (a + b + c)</code>, rồi áp dụng Phép 1 đảo ngược thứ tự 3 hệ số của <code>h(x)</code> thì ra đúng y hệt Phép 2: <code>f₂(x) = (a + b + c)x² + (2a + b)x + a</code>!<br/>
      • Phép tịnh tiến đồ thị parabol <code>f(x + 1)</code> chỉ trượt ngang parabol sang trái 1 đơn vị mà không làm co giãn hình dáng hay khoảng cách hai nghiệm <code>|x₁ − x₂|</code>, nên biệt thức <code>Δ = a²(x₁ − x₂)² = b² − 4ac</code> được giữ nguyên hoàn toàn!<br/>
      • Đối chiếu <code>Δ(f₀) = 4² − 12 = 4</code> và <code>Δ(g) = 10² − 36 = 64</code>: do <code>4 ≠ 64</code> nên khẳng định <b>Không thể</b> (đáp số: <b><code>khong</code></b>)!</p>
    `
  });

  upgradeExam('408-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Bất biến Chu vi trên bảng chữ nhật lệch <code>5 × 8</code> &amp; Ký hiệu làm tròn lên <code>⌈x⌉</code>:</b><br/>
      • Giống hệt bảng vuông, trên bảng hình chữ nhật <code>5</code> hàng × <code>8</code> cột (gồm <code>40</code> ô vuông đơn vị), mỗi ô trắng chỉ hóa đỏ khi chạm cạnh vào <b>ít nhất <code>2</code> ô đã đỏ</b>. Khi đó nó xóa đi <code>m ≥ 2</code> cạnh biên cũ và mở ra <code>4 − m ≤ 2</code> cạnh biên mới ⇒ <b>Chu vi vùng đỏ <code>P</code> không bao giờ tăng</b> (<code>ΔP = 4 − 2m ≤ 0</code>)!<br/>
      • Ký hiệu <b><code>⌈6.5⌉ = 7</code></b> đọc là <i>"số nguyên nhỏ nhất không bé hơn 6.5"</i> (vì số ô <code>k</code> là số nguyên nên <code>k ≥ 6.5</code> bắt buộc kéo theo <code>k ≥ 7</code>).</p>
      <ol>
        <li><b>Từ chu vi hình chữ nhật <code>5 × 8</code> rút ra chặn dưới bao nhiêu ô?</b> Khi cả <code>40</code> ô đều đỏ, vùng đỏ là hình chữ nhật <code>5 × 8</code> có chu vi <code>P<sub>cuối</sub> = 2 × (5 + 8) = 26</code>. Vì <code>k</code> ô ban đầu có chu vi tối đa <code>4k</code> nên <code>4k ≥ 26 ⇒ k ≥ 6.5 ⇒ k ≥ 7</code>!</li>
        <li><b>Làm sao chỉ dùng đúng <code>7</code> ô mà phủ kín tới <code>8</code> cột?</b> Bí quyết là <b>"nhảy cóc 1 cột"</b>: 5 ô chéo đầu lấp đầy khối vuông <code>5 × 5</code>; đặt ô thứ 6 nhảy cách sang cột 7 tại <code>(1, 7)</code> sẽ kẹp chặt ô <code>(1, 6)</code> ở giữa làm sập toàn bộ cột 6 lẫn cột 7!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Chu vi vùng đỏ <code>P</code> không tăng &amp; tìm chặn dưới <code>k ≥ 7</code>):</b> Gọi <code>P</code> là tổng độ dài đường biên bao quanh các ô màu đỏ (mỗi cạnh ô vuông dài <code>1</code>). Mỗi khi một ô trắng hóa đỏ do kề cạnh với <code>m</code> ô đỏ sẵn có (<code>m ∈ {2, 3, 4}</code>), có <code>m</code> đoạn biên cũ bị lấp mất và thêm <code>4 − m</code> đoạn biên mới, nên <code>ΔP = (4 − m) − m = 4 − 2m ≤ 4 − 2 × 2 = 0</code> (chu vi <code>P</code> không bao giờ tăng!).<br/>
      Ban đầu có <code>k</code> ô đỏ nên chu vi đầu thỏa <code>P<sub>đầu</sub> ≤ 4k</code>. Khi toàn bộ <code>40</code> ô của bảng chữ nhật <code>5 × 8</code> hóa đỏ, chu vi cuối cùng là chu vi hình chữ nhật cạnh <code>5</code> và <code>8</code>: <code>P<sub>cuối</sub> = 2 × (5 + 8) = 26</code>. Vì chu vi không tăng nên:</p>
      <div class="math-block">26 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k &nbsp;⇒&nbsp; k ≥ ${frac('26', '4')} = 6.5</div>
      <p>Vì số lượng ô <code>k</code> phải là một số nguyên dương nên suy ra chặn dưới chặt <b><code>k ≥ 7</code></b>.</p>
      <p><b>Bước 2 (Xây dựng cấu hình tường minh gồm đúng <code>7</code> ô ban đầu):</b> Ký hiệu <code>(i, j)</code> là ô ở hàng <code>i</code> (<code>1 ≤ i ≤ 5</code>), cột <code>j</code> (<code>1 ≤ j ≤ 8</code>). Ta tô đỏ <code>7</code> ô ban đầu sau đây:</p>
      <div class="math-block">{ (1, 1), &nbsp;(2, 2), &nbsp;(3, 3), &nbsp;(4, 4), &nbsp;(5, 5), &nbsp;(1, 7), &nbsp;(5, 8) }</div>
      <p><b>Bước 3 (Theo dõi dây chuyền lan truyền phủ kín 100% cả 40 ô không sót bước nào):</b><br/>
      • <i>Chặng 1 (5 ô đường chéo đầu <code>(1,1)..(5,5)</code>):</i> Giống bài bảng vuông, 5 ô chéo này tự lan theo từng lớp đường chéo phủ đỏ kín toàn bộ khối vuông <code>5 × 5</code> bên trái (tất cả các cột từ <code>1</code> đến <code>5</code> đều đỏ kín!).<br/>
      • <i>Chặng 2 (Ô hạt giống nhảy cóc <code>(1,7)</code> kéo sập cả cột 6 và cột 7):</i> Khi cột 5 đã đỏ hết, nhìn vào ô <code>(1,6)</code>: bên trái nó kề <code>(1,5)</code> đã đỏ, bên phải nó kề <code>(1,7)</code> đã đỏ sẵn từ đầu (đủ 2 ô đỏ!) ⇒ <code>(1,6)</code> hóa đỏ! Ngay sau đó <code>(2,6)</code> kề <code>(2,5)</code> và <code>(1,6)</code> nên hóa đỏ, dây chuyền trượt xuống làm đỏ hết cột 6 (<code>(3,6) → (4,6) → (5,6)</code>). Khi cột 6 đã đỏ và có sẵn <code>(1,7)</code> đỏ, ô <code>(2,7)</code> kề <code>(2,6)</code> và <code>(1,7)</code> nên hóa đỏ, trượt tiếp xuống <code>(3,7) → (4,7) → (5,7)</code> phủ đỏ kín toàn bộ khối <code>5 × 7</code>!<br/>
      • <i>Chặng 3 (Ô chốt góc <code>(5,8)</code> cuốn nốt cột 8):</i> Khi cột 7 đã đỏ hết và <code>(5,8)</code> đỏ sẵn, ô <code>(4,8)</code> kề <code>(4,7)</code> và <code>(5,8)</code> nên hóa đỏ, leo ngược lên <code>(3,8) → (2,8) → (1,8)</code> phủ đỏ trọn vẹn cả <code>40/40</code> ô!</p>
      <p><b>Bước 4 (Kiểm chứng sự khớp chu vi &amp; Kết luận):</b> 7 ô ban đầu không có cặp nào chung cạnh nên <code>P<sub>đầu</sub> = 7 × 4 = 28</code>; trong Chặng 2 có đúng 1 ô bị kề 3 phía (<code>m = 3 ⇒ ΔP = −2</code>) hạ chu vi từ <code>28</code> xuống đúng <code>26 = P<sub>cuối</sub></code>! Vậy giá trị nhỏ nhất của <code>k</code> là <b><code>7</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Định lý Tổng quát cho mọi Bảng hình chữ nhật <code>m × n</code> bằng Quy nạp Mở rộng cột):</b><br/>
      • Gọi <code>f(m, n)</code> là số ô đỏ ban đầu nhỏ nhất để lan kín bảng <code>m × n</code>. Từ bất biến chu vi <code>4 · f(m, n) ≥ P<sub>cuối</sub> = 2(m + n)</code>, ta luôn có chặn dưới cho mọi bảng <code>m × n</code>:<br/>
      <code>f(m, n) ≥ ⌈${frac('m + n', '2')}⌉</code> (với <code>m = 5, n = 8</code> cho <code>f(5, 8) ≥ ⌈13/2⌉ = 7</code>).<br/>
      • <b>Bổ đề mở rộng thêm 2 cột chỉ tốn 1 ô (<code>f(m, s + 2) ≤ f(m, s) + 1</code>):</b> Giả sử ta đã có cách đặt <code>f(m, s)</code> ô làm đỏ kín bảng con <code>m × s</code> bên trái. Để mở rộng sang bảng <code>m × (s + 2)</code>, chỉ cần đặt thêm <b><code>1</code> ô duy nhất</b> ở <code>(1, s + 2)</code>: ô trống <code>(1, s + 1)</code> nằm kẹp giữa <code>(1, s)</code> và <code>(1, s + 2)</code> sẽ hóa đỏ, kéo toàn bộ cột <code>s + 1</code> đỏ từ trên xuống dưới, rồi kéo tiếp toàn bộ cột <code>s + 2</code> đỏ từ hàng 2 xuống hàng <code>m</code>! (Và hiển nhiên mở rộng thêm 1 cột <code>m × (s + 1)</code> cũng chỉ tốn thêm <code>1</code> ô tại <code>(1, s + 1)</code>).<br/>
      • Áp dụng dây chuyền từ bảng vuông cơ sở <code>5 × 5</code> (<code>f(5, 5) = 5</code> ô đường chéo):<br/>
      <code>5 × 5 (5 ô) → 5 × 7 (5 + 1 = 6 ô) → 5 × 8 (6 + 1 = 7 ô)</code> ⇒ <code>f(5, 8) ≤ 7</code>. Kết hợp hai chiều chốt chặt <b><code>k = 7</code></b>!</p>
    `
  });

  /* ==========================================================================
     ĐỢT 3: CHUYÊN ĐỀ 409, 410, 411, 412 (16 ĐỀ: 409-1 .. 412-4)
     ========================================================================== */

  upgradeExam('409-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hàm tổng chữ số <code>S(m)</code> &amp; Tính chất chia cho 9 (<code>mod 9</code>):</b><br/>
      • Ký hiệu <b><code>S(m)</code></b> chỉ là đem các chữ số của <code>m</code> cộng lại với nhau, còn <b><code>S(S(m))</code></b> là lấy kết quả vừa cộng đem cộng các chữ số thêm một lần nữa! Ví dụ: với <code>n = 1989</code> thì <code>S(1989) = 1 + 9 + 8 + 9 = 27</code>, và <code>S(S(1989)) = S(27) = 2 + 7 = 9</code>.<br/>
      • <b>Quy tắc Tiểu học viết bằng đồng dư:</b> Mọi số tự nhiên <code>m</code> và tổng các chữ số <code>S(m)</code> của nó <b>luôn có cùng số dư khi chia cho 9</b> (ký hiệu <code>S(m) ≡ m (mod 9)</code>, vì <code>1000 = 999 + 1</code>, <code>100 = 99 + 1</code>, <code>10 = 9 + 1</code> đều chia 9 dư 1!).</p>
      <ol>
        <li><b>Tại sao không thể thử bừa từ <code>1</code> đến <code>2025</code>?</b> Có hơn hai nghìn số, nhưng thực ra <code>S(n)</code> rất bé so với <code>n</code>! Một số nhỏ hơn <code>2025</code> có tổng chữ số căng nhất ở số <code>1999</code> cũng chỉ bằng <code>1 + 9 + 9 + 9 = 28</code>, và số từ <code>1..28</code> có tổng chữ số căng nhất ở <code>19</code> hoặc <code>28</code> chỉ bằng <code>10</code>!</li>
        <li><b>Hai màng lọc khóa chặt nghiệm trong 1 phút:</b><br/>
        • <i>Màng lọc 1 (Chặn khoảng):</i> <code>n = 2025 − S(n) − S(S(n)) ≥ 2025 − 28 − 10 = 1987</code> ⇒ <code>n</code> chỉ nằm trong đoạn ngắn ngủi <code>1987..2023</code>!<br/>
        • <i>Màng lọc 2 (Chia hết cho 3):</i> Vì <code>n</code>, <code>S(n)</code>, <code>S(S(n))</code> cùng số dư khi chia 9 nên tổng của chúng có cùng số dư với <code>3n</code> khi chia 9; mà <code>2025</code> chia hết cho 9 ⇒ <code>3n</code> chia hết cho 9 ⇒ <b><code>n</code> bắt buộc chia hết cho 3</b> (chỉ còn đúng 12 số để thử)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đánh giá chặn trên &amp; chặn dưới thu hẹp khoảng chứa <code>n</code>):</b> Vì <code>n</code> nguyên dương nên <code>S(n) ≥ 1</code> và <code>S(S(n)) ≥ 1</code>, suy ra <code>n = 2025 − S(n) − S(S(n)) ≤ 2025 − 1 − 1 = 2023</code>.<br/>
      • Xét mọi số <code>1 ≤ n ≤ 2023</code>: nếu <code>n ≤ 1999</code> thì tổng chữ số lớn nhất đạt tại <code>1999</code> là <code>1 + 9 + 9 + 9 = 28</code>; nếu <code>2000 ≤ n ≤ 2023</code> thì tổng chữ số lớn nhất đạt tại <code>2019</code> là <code>2 + 0 + 1 + 9 = 12 &lt; 28</code>. Vậy luôn có <code>1 ≤ S(n) ≤ 28</code>.<br/>
      • Đặt <code>k = S(n)</code> (<code>1 ≤ k ≤ 28</code>): trong các số từ <code>1</code> đến <code>28</code>, tổng chữ số lớn nhất đạt tại <code>19</code> (<code>1 + 9 = 10</code>) hoặc <code>28</code> (<code>2 + 8 = 10</code>), nên luôn có <code>1 ≤ S(S(n)) ≤ 10</code>.<br/>
      Thay hai cận trên này vào phương trình gốc: <code>n = 2025 − S(n) − S(S(n)) ≥ 2025 − 28 − 10 = 1987</code>. Vậy <code>1987 ≤ n ≤ 2023</code>.</p>
      <p><b>Bước 2 (Sàng số dư <code>mod 9</code> để ép <code>n</code> chia hết cho 3):</b> Vì một số tự nhiên và tổng các chữ số của nó luôn có cùng số dư khi chia cho 9 nên <code>S(n) ≡ n (mod 9)</code> và <code>S(S(n)) ≡ S(n) ≡ n (mod 9)</code>. Cộng vế theo vế:</p>
      <div class="math-block">n + S(n) + S(S(n)) ≡ n + n + n = 3n (mod 9)</div>
      <p>Mà vế phải <code>2025</code> có <code>2 + 0 + 2 + 5 = 9</code> chia hết cho <code>9</code>, nên <code>3n</code> phải chia hết cho <code>9</code> ⇒ Chia cả hai cho <code>3</code> suy ra <b><code>n</code> bắt buộc phải chia hết cho <code>3</code></b>!</p>
      <p><b>Bước 3 (Kiểm tra trực tiếp toàn bộ 12 bội số của 3 trong đoạn <code>[1987, 2023]</code>):</b><br/>
      • <i>4 ứng viên đầu <code>19xx</code>:</i><br/>
      &nbsp;&nbsp;– <b><code>n = 1989</code></b>: <code>S = 27, S(S) = 9 ⇒ 1989 + 27 + 9 = 2025</code> (<b>Nhận!</b>); &nbsp; <code>n = 1992</code>: <code>1992 + 21 + 3 = 2016</code> (Loại);<br/>
      &nbsp;&nbsp;– <b><code>n = 1995</code></b>: <code>S = 24, S(S) = 6 ⇒ 1995 + 24 + 6 = 2025</code> (<b>Nhận!</b>); &nbsp; <code>n = 1998</code>: <code>1998 + 27 + 9 = 2034</code> (Loại).<br/>
      • <i>8 ứng viên đầu <code>20xx</code>:</i><br/>
      &nbsp;&nbsp;– <code>n = 2001</code>: <code>2001 + 3 + 3 = 2007</code> (Loại); &nbsp; <code>n = 2004</code>: <code>2004 + 6 + 6 = 2016</code> (Loại);<br/>
      &nbsp;&nbsp;– <b><code>n = 2007</code></b>: <code>S = 9, S(S) = 9 ⇒ 2007 + 9 + 9 = 2025</code> (<b>Nhận!</b>); &nbsp; <code>n = 2010</code>: <code>2010 + 3 + 3 = 2016</code> (Loại);<br/>
      &nbsp;&nbsp;– <b><code>n = 2013</code></b>: <code>S = 6, S(S) = 6 ⇒ 2013 + 6 + 6 = 2025</code> (<b>Nhận!</b>); &nbsp; <code>n = 2016</code>: <code>2016 + 9 + 9 = 2034</code> (Loại);<br/>
      &nbsp;&nbsp;– <code>n = 2019</code>: <code>2019 + 12 + 3 = 2034</code> (Loại); &nbsp; <code>n = 2022</code>: <code>2022 + 6 + 6 = 2034</code> (Loại).</p>
      <p><b>Bước 4 (Tổng hợp &amp; Kết luận):</b> Tập nghiệm đầy đủ là <code>{1989, 1995, 2007, 2013}</code> (cả 4 số thử lại vào đề gốc đều cho tổng bằng đúng <code>2025</code>). Vậy phương trình có tất cả <b><code>4</code></b> nghiệm nguyên dương.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Đặt ẩn phụ ở biến nhỏ <code>k = S(n)</code> để chỉ phải thử 9 lần thay vì 12 lần!):</b> Từ đánh giá ở Cách 1, ta biết tổng các chữ số <code>k = S(n)</code> nằm trong đoạn <code>1 ≤ k ≤ 28</code>, và vì <code>n</code> chia hết cho <code>3</code> nên <code>k = S(n)</code> cũng phải <b>chia hết cho <code>3</code></b>! Vậy <code>k</code> chỉ có thể nhận đúng 9 giá trị: <code>k ∈ {3, 6, 9, 12, 15, 18, 21, 24, 27}</code>.</p>
      <p><b>Bước 2 (Từ mỗi <code>k</code> rút thẳng <code>n = 2025 − k − S(k)</code> rồi đối chiếu lại <code>S(n) = k</code>):</b></p>
      <div class="math-block">n = 2025 − k − S(k) &nbsp;&nbsp;(nhận nghiệm khi và chỉ khi tổng chữ số thật của n bằng đúng k)</div>
      <p>• <code>k = 3 ⇒ n = 2025 − 3 − 3 = 2019</code> (nhưng <code>S(2019) = 12 ≠ 3</code> → loại);<br/>
      • <b><code>k = 6 ⇒ n = 2025 − 6 − 6 = 2013</code></b> (kiểm tra <code>S(2013) = 2+0+1+3 = 6</code> ✓ → <b>nhận 2013</b>);<br/>
      • <b><code>k = 9 ⇒ n = 2025 − 9 − 9 = 2007</code></b> (kiểm tra <code>S(2007) = 2+0+0+7 = 9</code> ✓ → <b>nhận 2007</b>);<br/>
      • <code>k = 12 ⇒ n = 2025 − 12 − 3 = 2010</code> (<code>S = 3 ≠ 12</code>); &nbsp; <code>k = 15 ⇒ n = 2004</code> (<code>S = 6 ≠ 15</code>); &nbsp; <code>k = 18 ⇒ n = 1998</code> (<code>S = 27 ≠ 18</code>); &nbsp; <code>k = 21 ⇒ n = 2001</code> (<code>S = 3 ≠ 21</code>);<br/>
      • <b><code>k = 24 ⇒ n = 2025 − 24 − 6 = 1995</code></b> (kiểm tra <code>S(1995) = 24</code> ✓ → <b>nhận 1995</b>);<br/>
      • <b><code>k = 27 ⇒ n = 2025 − 27 − 9 = 1989</code></b> (kiểm tra <code>S(1989) = 27</code> ✓ → <b>nhận 1989</b>).<br/>
      Thu được chính xác <b><code>4</code></b> nghiệm!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Giải thuần Đại số cấu tạo số thập phân không cần lập bảng thử):</b> Vì <code>1987 ≤ n ≤ 2023</code> nên <code>n</code> chỉ có hai dạng thập phân là <span class="m-bar">20cd</span> hoặc <span class="m-bar">19ab</span>.</p>
      <p><b>Bước 2 (Trường hợp <code>n = 2000 + 10c + d</code> với <code>c ∈ {0, 1, 2}</code>):</b> Khi đó <code>S(n) = 2 + c + d ≤ 12</code>.<br/>
      • Nếu <code>S(n) ≤ 9</code> thì <code>S(S(n)) = S(n) = 2 + c + d</code> ⇒ phương trình thành <code>(2000 + 10c + d) + 2(2 + c + d) = 2025 ⇔ 12c + 3d = 21 ⇔ 4c + d = 7</code> ⇒ cho đúng 2 cặp chữ số <code>(c, d) = (0, 7)</code> và <code>(1, 3)</code> tức <b><code>2007</code></b> và <b><code>2013</code></b> (đều thỏa <code>S(n) ≤ 9</code> ✓).<br/>
      • Nếu <code>10 ≤ S(n) ≤ 12</code> thì <code>S(S(n)) = S(n) − 9</code> ⇒ <code>4c + d = 10</code> ⇒ chỉ có <code>(2, 2)</code> nhưng <code>S(2022) = 6 &lt; 10</code> (loại).</p>
      <p><b>Bước 3 (Trường hợp <code>n = 1900 + 10a + b</code> với <code>a ∈ {8, 9}</code>):</b> Khi đó <code>S(n) = 10 + a + b ∈ [18, 28]</code>.<br/>
      • Nếu <code>S(n) ∈ {18, 19}</code> thì <code>S(S(n)) = S(n) − 9 ⇒ 4a + b = 38</code> cho <code>1986</code> (<code>S = 24</code>) và <code>1992</code> (<code>S = 21</code>) đều vượt 19 (loại).<br/>
      • Nếu <code>20 ≤ S(n) ≤ 28</code> thì <code>S(S(n)) = S(n) − 18 ⇒ 4a + b = 41</code> cho đúng 2 cặp <code>(8, 9)</code> và <code>(9, 5)</code> tức <b><code>1989</code></b> và <b><code>1995</code></b> (đều thỏa ✓). Vậy có đúng <b><code>4</code></b> nghiệm!</p>
    `
  });

  upgradeExam('409-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Bẫy Phần trăm nghịch đảo &amp; Công thức đếm số ước dương:</b><br/>
      • Tại sao Vàng cao hơn Bạc <code>25%</code> thì Bạc lại chỉ thấp hơn Vàng có <code>20%</code>? Ví dụ Bạc giá <code>100</code> đồng, Vàng cao hơn <code>25%</code> của Bạc nên Vàng giá <code>125</code> đồng; nhưng khi so ngược lại thì mức chênh lệch <code>25</code> đồng chia cho giá Vàng <code>125</code> đồng chỉ bằng <code>25 ÷ 125 = 20%</code>! Vì gốc so sánh đổi từ Bạc sang Vàng nên <code>x</code> và <code>y</code> luôn khác nhau!<br/>
      • <b>Công thức đếm số ước nguyên dương:</b> Nếu một số phân tích ra thừa số nguyên tố là <code>pᵃ × qᵇ</code>, thì tổng số ước nguyên dương của nó là <b><code>(a + 1) × (b + 1)</code></b> (vì mũ của <code>p</code> có <code>a + 1</code> cách chọn từ <code>0..a</code>, mũ của <code>q</code> có <code>b + 1</code> cách chọn từ <code>0..b</code>).</p>
      <ol>
        <li><b>Làm sao khử sạch giá tiền chưa biết của hai đồng xu?</b> Gọi giá xu Vàng là <code>G</code>, giá xu Bạc là <code>S</code>. Viết <code>G = S × (100 + x)/100</code> và <code>S = G × (100 − y)/100</code> rồi nhân hai vế lại với nhau: tích <code>G × S</code> tự triệt tiêu sạch sẽ, để lại phương trình ước số siêu đẹp <b><code>(100 + x)(100 − y) = 10000</code></b>!</li>
        <li><b>Mẹo đếm đối xứng không cần liệt kê thủ công:</b> Số <code>10000 = 2⁴ × 5⁴</code> có <code>(4 + 1)(4 + 1) = 25</code> ước dương; bỏ đi ước ở chính giữa là <code>100</code> (ứng với <code>x = y = 0</code> không nguyên dương), <code>24</code> ước còn lại chia thành đúng <code>12</code> cặp nhỏ – lớn!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn hai giả thiết phần trăm thành hai đẳng thức đại số):</b> Gọi <code>G &gt; 0</code> là giá trị của đồng xu Vàng và <code>S &gt; 0</code> là giá trị của đồng xu Bạc:<br/>
      • Đồng xu Vàng cao hơn <code>x%</code> so với đồng xu Bạc nghĩa là: <code>G = S + (x/100)S = S · (100 + x)/100</code>.<br/>
      • Đồng xu Bạc thấp hơn <code>y%</code> so với đồng xu Vàng nghĩa là: <code>S = G − (y/100)G = G · (100 − y)/100</code> (lưu ý vì <code>S &gt; 0</code> và <code>G &gt; 0</code> nên bắt buộc <code>100 − y &gt; 0 ⇔ y &lt; 100</code>).</p>
      <p><b>Bước 2 (Nhân hai phương trình để khử <code>G, S</code> và đưa về tích ước số):</b> Nhân vế trái với vế trái, vế phải với vế phải của hai đẳng thức trên:</p>
      <div class="math-block">G · S = (G · S) · ${frac('100 + x', '100')} · ${frac('100 − y', '100')}</div>
      <p>Chia cả hai vế cho tích dương <code>G · S &gt; 0</code> rồi nhân quy đồng <code>100 × 100 = 10000</code> lên vế trái:</p>
      <div class="math-block">(100 + x)(100 − y) = 10000 = 10⁴ = 2⁴ × 5⁴</div>
      <p><b>Bước 3 (Thiết lập tương ứng <code>1 – 1</code> và đếm số ước dương nhỏ hơn <code>100</code>):</b> Đặt <code>d = 100 − y</code>.<br/>
      • Vì <code>y</code> nguyên dương và <code>100 − y &gt; 0</code> nên <code>d</code> phải là một ước nguyên dương của <code>10000</code> thỏa mãn <code>1 ≤ d ≤ 99</code> (tức <code>d &lt; 100</code>).<br/>
      • Ngược lại, với <b>bất kỳ</b> ước nguyên dương <code>d</code> nào của <code>10000</code> thỏa <code>1 ≤ d &lt; 100</code>, ta đều tìm được duy nhất một số nguyên dương <code>y = 100 − d ∈ {1, ..., 99}</code> và duy nhất một số nguyên dương <code>x = (10000 ÷ d) − 100 &gt; (10000 ÷ 100) − 100 = 0</code>!<br/>
      Số <code>10000 = 2⁴ × 5⁴</code> có tất cả <code>(4 + 1) × (4 + 1) = 25</code> ước nguyên dương. Trong 25 ước này có 1 ước bằng đúng <code>√10000 = 100</code>; còn lại <code>25 − 1 = 24</code> ước ghép thành <code>12</code> cặp ước liên hợp <code>(d, 10000/d)</code> mà trong mỗi cặp luôn có đúng 1 số nhỏ hơn <code>100</code> và 1 số lớn hơn <code>100</code>. Vậy có đúng <code>12</code> ước <code>d &lt; 100</code>, tương ứng với đúng <code>12</code> giá trị có thể có của <code>x</code>.</p>
      <p><b>Bước 4 (Thử lại bằng các cặp số thực tế &amp; Kết luận):</b> Thử <code>d = 80</code> cho <code>y = 20%</code> và <code>x = 125 − 100 = 25%</code> (Vàng = <code>1.25</code> Bạc, Bạc = <code>0.80</code> Vàng ✓); thử <code>d = 50</code> cho <code>y = 50%</code> và <code>x = 200 − 100 = 100%</code> (Vàng gấp đôi Bạc, Bạc thấp hơn Vàng 50% ✓). Vậy có tất cả <b><code>12</code></b> giá trị của <code>x</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Liệt kê tường minh toàn bộ 12 ước <code>d &lt; 100</code> của <code>2⁴ × 5⁴</code> để kiểm chứng không sót một số nào):</b><br/>
      • Mọi ước nguyên dương của <code>10000 = 2⁴ × 5⁴</code> đều có dạng <code>d = 2ᵃ × 5ᵇ</code> với <code>a ∈ {0, 1, 2, 3, 4}</code> và <code>b ∈ {0, 1, 2, 3, 4}</code>. Ta xét lần lượt theo số mũ <code>b</code> của 5 để liệt kê hết các ước <code>d &lt; 100</code>:<br/>
      &nbsp;&nbsp;– Với <code>b = 0</code> (<code>5⁰ = 1</code>): <code>d ∈ {1, 2, 4, 8, 16}</code> → có <b>5</b> ước.<br/>
      &nbsp;&nbsp;– Với <code>b = 1</code> (<code>5¹ = 5</code>): <code>d ∈ {5, 10, 20, 40, 80}</code> → có <b>5</b> ước.<br/>
      &nbsp;&nbsp;– Với <code>b = 2</code> (<code>5² = 25</code>): <code>d ∈ {25, 50}</code> (vì <code>25 × 4 = 100</code> đã chạm 100 nên dừng!) → có <b>2</b> ước.<br/>
      &nbsp;&nbsp;– Với <code>b ≥ 3</code> (<code>5³ = 125 &gt; 100</code>): không có ước nào nhỏ hơn 100 → có <b>0</b> ước.<br/>
      • Cộng lại: <code>5 + 5 + 2 = <b>12</b></code> giá trị của <code>d</code>, sinh ra đúng <b><code>12</code></b> giá trị nguyên dương của <code>x</code> (từ nhỏ nhất <code>x = 25</code> ứng với <code>d = 80</code> tới lớn nhất <code>x = 9900</code> ứng với <code>d = 1</code>)!</p>
    `
  });

  upgradeExam('409-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Tập số tự nhiên <code>ℕ</code> &amp; Lũy thừa của một số nguyên tố <code>pˣ</code>:</b><br/>
      • Trong chương trình Toán Việt Nam (như đề thi Chuyên Sư Phạm Hà Nội), <b>số tự nhiên</b> là tập <code>ℕ = {0, 1, 2, 3, ...}</code> — nghĩa là <code>x</code> và <code>y</code> <b>được phép bằng <code>0</code></b>! (Nếu quên xét <code>y = 0</code> là bạn đánh rơi luôn nghiệm duy nhất của bài toán!).<br/>
      • Khi <code>p</code> là một <b>số nguyên tố</b> (<code>2, 3, 5, 7...</code>), lũy thừa <code>pˣ</code> với <code>x ≥ 1</code> chỉ là tích các con số <code>p</code> nhân với nhau (<code>p × p × ... × p</code>), nên khi phân tích ra thừa số nguyên tố nó <b>không bao giờ được chứa hai ước nguyên tố khác nhau</b>!</p>
      <ol>
        <li><b>Trong ba chữ <code>(x, y, p)</code>, chữ nào bị "khóa cựa" chặt nhất?</b> Chính là chữ <b><code>y</code></b> vì nó bị mũ bậc bốn <code>y⁴</code> và tổng không vượt quá <code>64</code>! Thử nhẩm <code>3⁴ = 81</code> đã vọt quá <code>64</code> rồi, nên <code>y</code> chỉ còn lọt vào tập tí hon <b><code>{0, 1, 2}</code></b>!</li>
        <li><b>Mở khóa bài toán trong 30 giây:</b> Thay lần lượt <code>y = 0, 1, 2</code> vào tính <code>64 − y⁴</code> rồi phân tích ra thừa số nguyên tố xem kết quả nào là lũy thừa thuần khiết của đúng một số nguyên tố <code>p</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đánh giá chặn miền giá trị cho số tự nhiên <code>y</code>):</b> Vì <code>p</code> là số nguyên tố (<code>p ≥ 2</code>) và <code>x</code> là số tự nhiên (<code>x ≥ 0</code>) nên ta luôn có <code>pˣ ≥ p⁰ = 1</code>. Chuyển vế phương trình <code>pˣ + y⁴ = 64</code> được:</p>
      <div class="math-block">y⁴ = 64 − p<sup>x</sup> ≤ 64 − 1 = 63</div>
      <p>Mặt khác <code>y</code> là số tự nhiên (<code>y ∈ {0, 1, 2, ...}</code>): với mọi <code>y ≥ 3</code> thì <code>y⁴ ≥ 3⁴ = 81 &gt; 63</code> (vô lý!). Trong khi đó <code>0⁴ = 0 ≤ 63</code>, <code>1⁴ = 1 ≤ 63</code> và <code>2⁴ = 16 ≤ 63</code>. Vậy <code>y</code> chỉ có thể nhận một trong 3 giá trị: <code>y ∈ {0, 1, 2}</code>.</p>
      <p><b>Bước 2 (Phân tích thừa số nguyên tố của <code>pˣ = 64 − y⁴</code> cho từng trường hợp):</b> Lưu ý rằng vì <code>y⁴ ≤ 16</code> nên <code>pˣ = 64 − y⁴ ≥ 48 &gt; 1</code>, suy ra số mũ <code>x</code> chắc chắn phải thỏa <code>x ≥ 1</code>, và do đó <code>64 − y⁴</code> chỉ được phép chứa duy nhất một thừa số nguyên tố là <code>p</code>.</p>
      <p><b>Bước 3 (Kiểm tra chi tiết cả 3 trường hợp của <code>y</code>):</b><br/>
      • <i>Trường hợp 1 (<code>y = 0</code>):</i> Thay vào được <code>pˣ = 64 − 0⁴ = 64 = 2⁶</code>. Theo định lý phân tích ra thừa số nguyên tố duy nhất, số <code>64</code> chỉ có một ước nguyên tố duy nhất là <code>2</code>! Vì đề bài cho <code>p</code> là <b>số nguyên tố</b> (loại các cách viết hợp số như <code>4³, 8², 64¹</code>), nên bắt buộc <b><code>p = 2</code></b> và <b><code>x = 6</code></b> (nhận!).<br/>
      • <i>Trường hợp 2 (<code>y = 1</code>):</i> Thay vào được <code>pˣ = 64 − 1⁴ = 63 = 9 × 7 = 3² × 7</code>. Vì <code>63</code> chia hết cho hai số nguyên tố khác nhau là <code>3</code> và <code>7</code> nên không thể là lũy thừa của một số nguyên tố <code>p</code> ⇒ <b>Loại</b>.<br/>
      • <i>Trường hợp 3 (<code>y = 2</code>):</i> Thay vào được <code>pˣ = 64 − 2⁴ = 64 − 16 = 48 = 16 × 3 = 2⁴ × 3</code>. Vì <code>48</code> chia hết cho hai số nguyên tố khác nhau là <code>2</code> và <code>3</code> nên cũng không thể là lũy thừa của một số nguyên tố <code>p</code> ⇒ <b>Loại</b>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Bộ nghiệm duy nhất là <code>(x, y, p) = (6, 0, 2)</code>; kiểm tra: <code>x = 6, y = 0</code> là số tự nhiên, <code>p = 2</code> là số nguyên tố, và <code>2⁶ + 0⁴ = 64 + 0 = 64</code> (đúng tuyệt đối!). Tổng cần tính là <code>x + y + p = 6 + 0 + 2 = <b>8</b></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích Hiệu hai bình phương <code>pˣ = (8 − y²)(8 + y²)</code> — Giải được cả khi thay <code>64</code> bằng lũy thừa lớn <code>2²⁰²⁶</code>!):</b><br/>
      • Chuyển <code>y⁴ = (y²)²</code> sang vế phải và dùng hằng đẳng thức <code>A² − B² = (A − B)(A + B)</code>:<br/>
      <code>p<sup>x</sup> = 64 − y⁴ = 8² − (y²)² = (8 − y²)(8 + y²)</code>.<br/>
      • <b>Nếu <code>y = 0</code>:</b> <code>pˣ = 64 = 2⁶</code>, do <code>p</code> nguyên tố nên duy nhất <code>p = 2, x = 6</code>.<br/>
      • <b>Nếu <code>y ≥ 1</code>:</b> Vì <code>pˣ ≥ 1</code> và <code>8 + y² ≥ 9 &gt; 0</code> nên thừa số nhỏ phải dương: <code>8 − y² ≥ 1</code>. Mọi ước nguyên dương của <code>pˣ</code> đều là lũy thừa của cùng số nguyên tố <code>p</code>:<br/>
      &nbsp;&nbsp;– <i>Khả năng A (Thừa số nhỏ bằng <code>1</code>):</i> <code>8 − y² = 1 ⇔ y² = 7</code> (không có số tự nhiên <code>y</code> nào bình phương bằng 7 → loại).<br/>
      &nbsp;&nbsp;– <i>Khả năng B (Thừa số nhỏ lớn hơn <code>1</code>):</i> Khi đó cả hai thừa số <code>(8 − y²)</code> và <code>(8 + y²)</code> đều là các lũy thừa dương của <code>p</code> nên <b>cả hai cùng chia hết cho <code>p</code></b>! Cộng chúng lại suy ra <code>(8 − y²) + (8 + y²) = 16 = 2⁴</code> phải chia hết cho <code>p</code> ⇒ bắt buộc <code>p = 2</code>! Khi đó <code>8 + y²</code> phải là một lũy thừa của <code>2</code>, nhưng <code>1 ≤ y² ≤ 7 ⇒ 9 ≤ 8 + y² ≤ 15</code>, mà giữa <code>2³ = 8</code> và <code>2⁴ = 16</code> không có lũy thừa nào của 2 (vô lý!).<br/>
      • Vậy chỉ có duy nhất bộ <code>(x, y, p) = (6, 0, 2) ⇒ x + y + p = <b>8</b></code>!</p>
    `
  });

  upgradeExam('409-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Giai thừa <code>2025!</code>, Số mũ nguyên tố <code>v₅</code> &amp; Phần nguyên <code>⌊x⌋</code>:</b><br/>
      • <b><code>2025! = 1 × 2 × 3 × ... × 2025</code></b> (đọc là <i>"2025 giai thừa"</i>) chỉ là phép nhân nối đuôi tất cả các số tự nhiên từ <code>1</code> đến <code>2025</code>.<br/>
      • <b><code>v₅(2025!)</code></b> là cách ký hiệu cho câu hỏi cực kỳ bình dân: <i>"Nếu tách hết các thừa số từ <code>1</code> đến <code>2025</code> ra thừa số nguyên tố, thì đếm được tổng cộng bao nhiêu con số <code>5</code> nhân bên trong đó?"</i><br/>
      • <b><code>⌊x⌋</code></b> là <b>phép chia lấy thương nguyên bỏ phần dư</b> ở Tiểu học! Ví dụ <code>16</code> chia <code>5</code> được thương <code>3</code> dư <code>1</code> thì <code>⌊16 / 5⌋ = 3</code>.</p>
      <ol>
        <li><b>Mỗi chữ số <code>0</code> ở tận cùng bên phải sinh ra từ đâu?</b> Cứ nhân một lần với <code>10</code> thì đuôi số gắn thêm một chữ số <code>0</code>, mà <code>10 = 2 × 5</code>! Trong tích <code>1 × 2 × ... × 2025</code>, cứ cách 1 số lại có 1 số chẵn cung cấp thừa số <code>2</code> (rất dư dả!), còn cứ cách 5 số mới có 1 số chia hết cho <code>5</code> (khan hiếm hơn nhiều). Vậy số cặp <code>2 × 5</code> ghép được bằng đúng <b>tổng số thừa số <code>5</code></b>!</li>
        <li><b>Tại sao không chỉ lấy <code>2025 ÷ 5 = 405</code> là xong?</b> Vì những số như <code>25 = 5 × 5</code> mang trong mình tới <b>2 thừa số 5</b>, số <code>125 = 5 × 5 × 5</code> mang <b>3 thừa số 5</b>, và <code>625 = 5⁴</code> mang <b>4 thừa số 5</b>! Công thức Legendre đếm chồng từng tầng để không sót một thừa số 5 nào!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Quy bài toán đếm chữ số <code>0</code> tận cùng về đếm số thừa số <code>5</code>):</b> Giả sử số <code>2025!</code> tận cùng bên phải bởi <code>k</code> chữ số <code>0</code> liên tiếp, tức <code>2025!</code> chia hết cho <code>10ᵏ = 2ᵏ × 5ᵏ</code> nhưng không chia hết cho <code>10<sup>k+1</sup></code>. Do đó <code>k</code> chính bằng số nhỏ hơn giữa tổng số thừa số nguyên tố <code>2</code> (<code>v₂(2025!)</code>) và tổng số thừa số nguyên tố <code>5</code> (<code>v₅(2025!)</code>). Chỉ tính riêng các số chẵn từ <code>1</code> đến <code>2025</code> đã có <code>⌊2025 / 2⌋ = 1012</code> số, nên <code>v₂(2025!) ≥ 1012</code> (lớn hơn hẳn số thừa số <code>5</code>). Vậy số chữ số <code>0</code> tận cùng bằng đúng <code>v₅(2025!)</code>.</p>
      <p><b>Bước 2 (Đếm chồng tầng các thừa số <code>5</code> theo Định lý Legendre):</b> Xét các số từ <code>1</code> đến <code>2025</code>:<br/>
      • <i>Tầng 1:</i> Các số chia hết cho <code>5¹ = 5</code> có <code>⌊2025 / 5⌋</code> số — mỗi số đóng góp 1 thừa số <code>5</code> đầu tiên.<br/>
      • <i>Tầng 2:</i> Các số chia hết cho <code>5² = 25</code> có <code>⌊2025 / 25⌋</code> số — mỗi số đóng góp <i>thêm 1</i> thừa số <code>5</code> thứ hai.<br/>
      • <i>Tầng 3:</i> Các số chia hết cho <code>5³ = 125</code> có <code>⌊2025 / 125⌋</code> số — mỗi số đóng góp <i>thêm 1</i> thừa số <code>5</code> thứ ba.<br/>
      • <i>Tầng 4:</i> Các số chia hết cho <code>5⁴ = 625</code> có <code>⌊2025 / 625⌋</code> số — mỗi số đóng góp <i>thêm 1</i> thừa số <code>5</code> thứ tư.<br/>
      (Vì <code>5⁵ = 3125 &gt; 2025</code> nên từ tầng 5 trở đi không còn số nào chia hết cho <code>3125</code>, các thương đều bằng <code>0</code>):</p>
      <div class="math-block">v₅(2025!) = ⌊${frac('2025', '5')}⌋ + ⌊${frac('2025', '25')}⌋ + ⌊${frac('2025', '125')}⌋ + ⌊${frac('2025', '625')}⌋</div>
      <p><b>Bước 3 (Thực hiện từng phép chia lấy thương nguyên bỏ dư):</b><br/>
      • <code>2025 ÷ 5 = 405</code> (dư <code>0</code>) ⇒ <code>⌊2025 / 5⌋ = 405</code>.<br/>
      • <code>2025 ÷ 25 = 81</code> (dư <code>0</code>, vì <code>25 × 80 = 2000</code>) ⇒ <code>⌊2025 / 25⌋ = 81</code>.<br/>
      • <code>2025 ÷ 125</code>: ta có <code>125 × 16 = 2000</code> (dư <code>25</code>) ⇒ <code>⌊2025 / 125⌋ = 16</code>.<br/>
      • <code>2025 ÷ 625</code>: ta có <code>625 × 3 = 1875</code> (dư <code>150</code>) ⇒ <code>⌊2025 / 625⌋ = 3</code>.<br/>
      Cộng cả 4 tầng: <code>v₅(2025!) = 405 + 81 + 16 + 3 = 505</code> (nhỏ hơn nhiều so với <code>v₂ ≥ 1012</code>, xác nhận Bước 1 đúng!).</p>
      <p><b>Bước 4 (Thử lại bằng mẹo chia 5 nối tiếp phần thương &amp; Kết luận):</b> Lấy thương trước chia tiếp cho 5 lấy phần nguyên: <code>405 → ⌊405/5⌋ = 81 → ⌊81/5⌋ = 16 → ⌊16/5⌋ = 3 → ⌊3/5⌋ = 0</code>, cộng lại <code>405 + 81 + 16 + 3 = 505</code> (khớp 100%!). Vậy <code>2025!</code> tận cùng bởi đúng <b><code>505</code></b> chữ số <code>0</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Tổng chữ số Hệ cơ số 5 của Legendre — Tuyệt chiêu tính nhẩm trong 15 giây!):</b><br/>
      • Nhà toán học Legendre còn chứng minh được dạng thu gọn tuyệt đẹp từ tổng các phần nguyên trên: với mọi số nguyên tố <code>p</code>, số mũ của <code>p</code> trong <code>n!</code> luôn bằng:<br/>
      <code>v<sub>p</sub>(n!) = ${frac('n − S<sub>p</sub>(n)', 'p − 1')}</code>, trong đó <code>S<sub>p</sub>(n)</code> là tổng các chữ số của <code>n</code> khi viết trong <b>hệ đếm cơ số <code>p</code></b>!<br/>
      • <b>Cách đổi <code>2025</code> sang hệ cơ số 5 từ gốc:</b> Tách <code>2025</code> theo các lũy thừa giảm dần của 5 là <code>625, 125, 25, 5, 1</code>:<br/>
      &nbsp;&nbsp;– <code>2025 = 3 × 625 + 150</code>;<br/>
      &nbsp;&nbsp;– <code>150 = 1 × 125 + 25</code>;<br/>
      &nbsp;&nbsp;– <code>25 = 1 × 25 + 0 × 5 + 0 × 1</code>.<br/>
      Vậy <code>2025 = 3×5⁴ + 1×5³ + 1×5² + 0×5¹ + 0×5⁰ = (31100)₅</code>, có tổng các chữ số hệ 5 là <code>S₅(2025) = 3 + 1 + 1 + 0 + 0 = 5</code>.<br/>
      • Thay vào công thức rút gọn với <code>p = 5</code>: <code>v₅(2025!) = ${frac('2025 − 5', '5 − 1')} = ${frac('2020', '4')} = <b>505 chữ số 0</b></code>!</p>
    `
  });

  upgradeExam('410-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Định lý Nhân tử Bézout &amp; Kỹ thuật Đặt Đa thức phụ:</b><br/>
      • Trong Đại số Lớp 8–9, hễ thay <code>x = r</code> vào một đa thức <code>Q(x)</code> mà kết quả bằng <code>0</code> (tức <code>Q(r) = 0</code>), thì <code>r</code> gọi là một <b>nghiệm</b> của <code>Q(x)</code>, và <code>Q(x)</code> chắc chắn tách ra được thừa số <b><code>(x − r)</code></b>!<br/>
      • Đặc biệt: một đa thức <b>bậc 4</b> có hệ số đầu tiên bằng <code>1</code> (dạng <code>x⁴ + ···</code>) mà biết đủ 4 nghiệm phân biệt <code>1, 2, 3, 4</code> thì nó chỉ có thể bằng đúng tích 4 ngoặc <b><code>(x − 1)(x − 2)(x − 3)(x − 4)</code></b>!</p>
      <ol>
        <li><b>Cạm bẫy "nhìn quy luật đoán bừa":</b> Thấy <code>P(1)=1, P(2)=2, P(3)=3, P(4)=4</code>, rất nhiều bạn sập bẫy trả lời <code>P(5) = 5</code>! Không thể nào, vì nếu <code>P(x) = x</code> ở cả 5 điểm thì <code>P(x) − x</code> có tới 5 nghiệm trong khi đề cho <code>P(x) = x⁴ + ···</code> bắt buộc là bậc 4!</li>
        <li><b>Tại sao không lập hệ 4 phương trình tìm <code>a, b, c, d</code>?</b> Giải hệ 4 ẩn vừa mất 15 phút vừa dễ sai dấu! Chỉ cần đặt đa thức phụ <b><code>Q(x) = P(x) − x</code></b> là gom cả 4 dòng giả thiết về 4 số <code>0</code> chỉ trong 1 dòng duy nhất!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xây dựng đa thức phụ <code>Q(x) = P(x) − x</code> và xác định bậc, hệ số đầu):</b> Xét đa thức hiệu:</p>
      <div class="math-block">Q(x) = P(x) − x = x⁴ + ax³ + bx² + (c − 1)x + d</div>
      <p>Vì phép trừ đi <code>x</code> chỉ tác động vào hạng tử bậc nhất mà không đụng tới hạng tử bậc cao nhất <code>x⁴</code>, nên <code>Q(x)</code> vẫn là một <b>đa thức bậc bốn có hệ số cao nhất bằng <code>1</code></b>.</p>
      <p><b>Bước 2 (Chứng minh <code>1, 2, 3, 4</code> là đủ 4 nghiệm của <code>Q(x)</code> để viết dạng tích):</b> Thay lần lượt các giả thiết <code>P(1) = 1, P(2) = 2, P(3) = 3, P(4) = 4</code> vào định nghĩa của <code>Q(x)</code>:<br/>
      • <code>Q(1) = P(1) − 1 = 1 − 1 = 0</code>; &nbsp;&nbsp; • <code>Q(2) = P(2) − 2 = 2 − 2 = 0</code>;<br/>
      • <code>Q(3) = P(3) − 3 = 3 − 3 = 0</code>; &nbsp;&nbsp; • <code>Q(4) = P(4) − 4 = 4 − 4 = 0</code>.<br/>
      Theo định lý nhân tử Bézout, một đa thức bậc bốn có hệ số cao nhất bằng <code>1</code> và nhận đủ 4 số phân biệt <code>1, 2, 3, 4</code> làm nghiệm được biểu diễn duy nhất dưới dạng tích:</p>
      <div class="math-block">Q(x) = (x − 1)(x − 2)(x − 3)(x − 4) &nbsp;⇒&nbsp; P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</div>
      <p><b>Bước 3 (Thay <code>x = 5</code> vào công thức của <code>P(x)</code> để tính đáp số):</b> Không cần nhân tung ra tìm <code>a, b, c, d</code>, ta thay trực tiếp <code>x = 5</code>:</p>
      <div class="math-block">P(5) = (5 − 1)(5 − 2)(5 − 3)(5 − 4) + 5 = 4 × 3 × 2 × 1 + 5 = 24 + 5 = 29</div>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</code>, hệ số bậc cao nhất là <code>x·x·x·x = x⁴</code> (khớp hệ số <code>1</code>), và khi thay <code>x = 1, 2, 3, 4</code> cụm tích 4 ngoặc đều bằng <code>0</code> cho ra <code>P(1)=1, P(2)=2, P(3)=3, P(4)=4</code> đúng 100%! Vậy <b><code>P(5) = 29</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Bảng Sai phân Hữu hạn 4 tầng — Giải thích từ gốc vì sao hiệu tầng 4 bằng <code>24</code>):</b> Khi lấy một đa thức bậc <code>m</code> có hệ số đầu <code>1</code> đem tính hiệu liên tiếp <code>f(x + 1) − f(x)</code>, hạng tử bậc cao nhất <code>xᵐ</code> bị triệt tiêu và nhường chỗ cho <code>m · x<sup>m−1</sup></code> (bậc giảm 1 và hệ số đầu nhân với <code>m</code>). Do <code>P(x)</code> là đa thức bậc <code>4</code> có hệ số đầu bằng <code>1</code>, sau đúng 4 tầng lấy hiệu liên tiếp ta luôn thu được hằng số không đổi bằng <code>1 × 4 × 3 × 2 × 1 = 24</code>!</p>
      <p><b>Bước 2 (Lập bảng hiệu từng dòng cho 5 mốc <code>x = 1, 2, 3, 4, 5</code>):</b><br/>
      • Dòng 0 — Giá trị <code>P(x)</code>: &nbsp; <code>1, &nbsp;&nbsp; 2, &nbsp;&nbsp; 3, &nbsp;&nbsp; 4, &nbsp;&nbsp; P(5)</code><br/>
      • Dòng 1 — Hiệu cấp 1 (lấy số sau trừ số trước): &nbsp; <code>1, &nbsp;&nbsp; 1, &nbsp;&nbsp; 1, &nbsp;&nbsp; P(5) − 4</code><br/>
      • Dòng 2 — Hiệu cấp 2: &nbsp; <code>0, &nbsp;&nbsp; 0, &nbsp;&nbsp; P(5) − 5</code><br/>
      • Dòng 3 — Hiệu cấp 3: &nbsp; <code>0, &nbsp;&nbsp; P(5) − 5</code></p>
      <p><b>Bước 3 (Chốt hiệu tầng 4 tìm <code>P(5)</code>):</b></p>
      <div class="math-block">Hiệu cấp 4 = (P(5) − 5) − 0 = 24 &nbsp;⇒&nbsp; P(5) = 24 + 5 = <b>29</b></div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Khai triển tường minh tìm hẳn cả 4 hệ số <code>a, b, c, d</code> bằng phép ghép cặp đối xứng):</b> Nếu bạn muốn thấy tận mắt bốn hệ số <code>a, b, c, d</code> của <code>P(x)</code> mà vẫn không phải giải hệ phương trình, hãy ghép ngoặc đầu với ngoặc cuối, ngoặc thứ hai với ngoặc thứ ba trong <code>P(x) = [(x − 1)(x − 4)] · [(x − 2)(x − 3)] + x</code>:</p>
      <div class="math-block">P(x) = (x² − 5x + 4)(x² − 5x + 6) + x</div>
      <p><b>Bước 2 (Đặt <code>t = x² − 5x</code> để bung đa thức trong 10 giây):</b> Ta có <code>(t + 4)(t + 6) + x = t² + 10t + 24 + x = (x⁴ − 10x³ + 25x²) + (10x² − 50x) + 24 + x = x⁴ − 10x³ + 35x² − 49x + 24</code> (tức <code>a = −10, b = 35, c = −49, d = 24</code>).</p>
      <p><b>Bước 3 (Tính siêu nhanh tại <code>x = 5</code>):</b> Đặc biệt tại <code>x = 5</code> thì <code>t = 5² − 5 × 5 = 0</code>! Thay vào biểu thức <code>(t + 4)(t + 6) + x</code> với <code>t = 0, x = 5</code> ta được ngay <code>4 × 6 + 5 = 24 + 5 = <b>29</b></code>!</p>
    `
  });

  upgradeExam('410-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Sự khác biệt giữa "Đa thức" và "Phân thức" &amp; Hệ số đầu chưa biết <code>c</code>:</b><br/>
      • Một <b>đa thức</b> chỉ được chứa biến <code>x</code> với số mũ tự nhiên trên tử số (như <code>P(x) = ax³ + bx² + dx + e</code>); còn biểu thức <code>1/x</code> có biến <code>x</code> nằm ở dưới mẫu nên <b>không phải là đa thức</b>!<br/>
      • Khác với Đề 1, ở Đề 2 này đề chỉ nói <i>"đa thức bậc ba <code>P(x)</code>"</i> mà <b>chưa cho hệ số cao nhất bằng 1</b>, nên khi phân tích nhân tử bắt buộc phải gắn thêm một hằng số nhân <b><code>c ≠ 0</code></b> ở đầu!</p>
      <ol>
        <li><b>Tại sao không thể đặt <code>Q(x) = P(x) − 1/x</code>?</b> Vì dính phân thức <code>1/x</code> thì <code>Q(x)</code> không phải là đa thức, không thể tách thành tích các ngoặc <code>(x − k)</code>!</li>
        <li><b>Phép biến đổi quy đồng khử mẫu thần diệu:</b> Đổi <code>P(k) = 1/k</code> thành <b><code>k · P(k) − 1 = 0</code></b>! Đặt <code>Q(x) = x · P(x) − 1</code>: vì <code>P(x)</code> bậc 3 nên <code>x · P(x) − 1</code> là một <b>đa thức bậc 4 chân chính</b> nhận đủ 4 nghiệm <code>1, 2, 3, 4</code>; và muốn tìm hệ số <code>c</code>, chỉ cần thay <b><code>x = 0</code></b> làm cụm <code>0 · P(0)</code> biến mất ngay tức khắc!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Nhân khử mẫu xây dựng đa thức phụ bậc bốn <code>Q(x) = x · P(x) − 1</code>):</b> Vì <code>P(x)</code> là một đa thức bậc ba (gọi hệ số bậc ba khác 0 của <code>P(x)</code> là <code>c ≠ 0</code>), khi nhân <code>P(x)</code> với <code>x</code> rồi trừ đi <code>1</code>, ta thu được một <b>đa thức bậc bốn</b> <code>Q(x) = x · P(x) − 1</code> có hệ số cao nhất cũng chính là <code>c</code>. Từ giả thiết <code>P(k) = 1/k</code> với <code>k ∈ {1, 2, 3, 4}</code>, nhân hai vế với <code>k</code> rồi trừ <code>1</code> ta có:<br/>
      <code>Q(1) = 1·P(1) − 1 = 0</code>, &nbsp; <code>Q(2) = 2·P(2) − 1 = 0</code>, &nbsp; <code>Q(3) = 3·P(3) − 1 = 0</code>, &nbsp; <code>Q(4) = 4·P(4) − 1 = 0</code>.</p>
      <p><b>Bước 2 (Phân tích nhân tử đa thức bậc bốn <code>Q(x)</code> với hệ số đầu <code>c</code>):</b> Đa thức bậc bốn <code>Q(x)</code> nhận đủ 4 số phân biệt <code>1, 2, 3, 4</code> làm nghiệm nên viết được duy nhất dưới dạng:</p>
      <div class="math-block">x · P(x) − 1 = c(x − 1)(x − 2)(x − 3)(x − 4)</div>
      <p><b>Bước 3 (Thay điểm vàng <code>x = 0</code> tìm hệ số <code>c</code>, rồi thay <code>x = 5</code> tìm <code>P(5)</code>):</b><br/>
      • Vì đẳng thức giữa hai đa thức trên đúng với mọi số thực <code>x</code>, ta thay <b><code>x = 0</code></b> vào cả hai vế (khi đó vì <code>P(0)</code> là một số thực hữu hạn nên <code>0 · P(0) = 0</code>):</p>
      <div class="math-block">0 − 1 = c(−1)(−2)(−3)(−4) &nbsp;⇔&nbsp; −1 = 24c &nbsp;⇔&nbsp; c = −${frac('1', '24')}</div>
      <p>• Bây giờ thay <b><code>x = 5</code></b> và <code>c = −1/24</code> vào đẳng thức ở Bước 2:<br/>
      <code>5 · P(5) − 1 = (−1/24) × (5 − 1)(5 − 2)(5 − 3)(5 − 4) = (−1/24) × (4 × 3 × 2 × 1) = (−1/24) × 24 = −1</code>.<br/>
      Cộng <code>1</code> vào cả hai vế được <code>5 · P(5) = −1 + 1 = 0 ⇒ P(5) = 0 ÷ 5 = 0</code>.</p>
      <p><b>Bước 4 (Kiểm chứng sự tồn tại của đa thức <code>P(x)</code> &amp; Kết luận):</b> Khai triển <code>1 − (1/24)(x − 1)(x − 2)(x − 3)(x − 4) = 1 − (1/24)(x⁴ − 10x³ + 35x² − 50x + 24) = x(−x³ + 10x² − 35x + 50)/24</code> chia hết cho <code>x</code>, cho đa thức bậc ba thực sự <code>P(x) = (−x³ + 10x² − 35x + 50)/24</code>. Thử lại: <code>P(1) = 24/24 = 1</code>, <code>P(2) = 12/24 = 1/2</code>, và <code>P(5) = (−125 + 250 − 175 + 50)/24 = 0</code> (khớp 100%!). Vậy <b><code>P(5) = 0</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Bảng Sai phân trên đa thức bậc bốn <code>A(x) = x · P(x)</code> &amp; Quy luật tổng quát AIME cho bậc <code>n</code> bất kỳ!):</b><br/>
      • Đặt <code>A(x) = x · P(x)</code> là một đa thức bậc 4. Ta biết giá trị của <code>A(x)</code> tại <b>5 điểm liên tiếp</b> <code>x = 0, 1, 2, 3, 4</code> là: <code>A(0) = 0 · P(0) = 0</code>, và <code>A(1) = A(2) = A(3) = A(4) = 1</code>!<br/>
      • Vì <code>A(x)</code> là đa thức bậc 4 nên hiệu sai phân cấp 5 trên 6 điểm liên tiếp <code>x = 0, 1, 2, 3, 4, 5</code> (hoặc tổ hợp nhị thức đan dấu Pascal bậc 5: <code>1, −5, 10, −10, 5, −1</code>) bắt buộc bằng <code>0</code>:<br/>
      <code>A(5) − 5A(4) + 10A(3) − 10A(2) + 5A(1) − A(0) = 0</code>.<br/>
      • Thay <code>A(0) = 0</code> và <code>A(1)=A(2)=A(3)=A(4)=1</code> vào:<br/>
      <code>5 · P(5) − 5(1) + 10(1) − 10(1) + 5(1) − 0 = 0 ⇔ 5 · P(5) + 0 = 0 ⇔ P(5) = <b>0</b></code>!<br/>
      • <i>Mẹo nhớ tổng quát cho AIME:</i> Nếu đa thức bậc <code>n</code> thỏa <code>P(k) = 1/k</code> với <code>k = 1..n+1</code> thì khi <code>n</code> lẻ luôn có <code>P(n + 2) = 0</code>, còn khi <code>n</code> chẵn luôn có <code>P(n + 2) = 2/(n + 2)</code>!</p>
    `
  });

  upgradeExam('410-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Phép lấy số dư <code>mod 7</code> (với cả số âm) &amp; Chu kỳ dãy truy hồi:</b><br/>
      • Muốn biết một số hạng khổng lồ <code>aₙ</code> có <b>chia hết cho <code>7</code></b> hay không, ta <i>tuyệt đối không cần tính giá trị thật</i> của nó, mà chỉ cần ghi lại <b>số dư khi chia cho 7</b> (ký hiệu <code>rₙ = aₙ mod 7 ∈ {0, 1, 2, 3, 4, 5, 6}</code>; số hạng chia hết cho 7 chính là lúc <code>rₙ = 0</code>!).<br/>
      • <i>Mẹo xử lý phép trừ ra số âm khi tìm số dư cho 7:</i> Nếu lấy <code>0 − 2 = −2</code>, bạn chỉ cần <b>cộng thêm <code>7</code></b> vào là ra ngay số dư chuẩn <code>−2 + 7 = 5</code> (vì <code>−2 = 7 × (−1) + 5</code>)!</p>
      <ol>
        <li><b>Tại sao tính trực tiếp <code>a₁..a₁₀₀</code> là bất khả thi?</b> Dãy <code>aₙ = 4a<sub>n−1</sub> − a<sub>n−2</sub></code> tăng vọt cấp số nhân (<code>1, 2, 7, 26, 97, 362, 1351...</code>), tới <code>a₁₀₀</code> nó dài tới gần 60 chữ số!</li>
        <li><b>Vì sao dãy số dư <code>rₙ</code> bắt buộc lặp lại thành vòng tuần hoàn?</b> Vì mỗi số hạng mới chỉ được quyết định bởi <b>cặp 2 số dư đứng sát ngay trước nó</b>! Ngay khoảnh khắc một cặp 2 số dư liên tiếp lặp lại đúng cặp xuất phát <code>(1, 2)</code>, toàn bộ dãy phía sau sẽ sao chép y nguyên vòng lặp đó vĩnh viễn!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển dãy số gốc sang dãy số dư <code>rₙ</code> khi chia cho 7):</b> Gọi <code>rₙ ∈ {0, 1, 2, 3, 4, 5, 6}</code> là số dư của <code>aₙ</code> khi chia cho <code>7</code> (<code>aₙ</code> chia hết cho 7 khi và chỉ khi <code>rₙ = 0</code>). Từ <code>a₀ = 1, a₁ = 2</code> và <code>aₙ = 4a<sub>n−1</sub> − a<sub>n−2</sub></code>, ta có <code>r₀ = 1, r₁ = 2</code> và công thức tính số dư kế tiếp: <code>rₙ ≡ 4r<sub>n−1</sub> − r<sub>n−2</sub> (mod 7)</code>.</p>
      <p><b>Bước 2 (Tính tuần tự từng số dư để phát hiện chu kỳ lặp lại):</b><br/>
      • <code>n = 2</code>: <code>4 × 2 − 1 = 7</code> chia 7 dư <b><code>r₂ = 0</code></b>.<br/>
      • <code>n = 3</code>: <code>4 × 0 − 2 = −2</code>, cộng 7 được <code>r₃ = 5</code>.<br/>
      • <code>n = 4</code>: <code>4 × 5 − 0 = 20 = 7 × 2 + 6 ⇒ r₄ = 6</code>.<br/>
      • <code>n = 5</code>: <code>4 × 6 − 5 = 19 = 7 × 2 + 5 ⇒ r₅ = 5</code>.<br/>
      • <code>n = 6</code>: <code>4 × 5 − 6 = 14 = 7 × 2 + 0 ⇒</code> <b><code>r₆ = 0</code></b>.<br/>
      • <code>n = 7</code>: <code>4 × 0 − 5 = −5</code>, cộng 7 được <code>r₇ = 2</code>.<br/>
      • <code>n = 8</code>: <code>4 × 2 − 0 = 8 = 7 × 1 + 1 ⇒ r₈ = 1</code>.<br/>
      • <code>n = 9</code>: <code>4 × 1 − 2 = 2 ⇒ r₉ = 2</code>.<br/>
      Nhận thấy cặp hai số dư liên tiếp <code>(r₈, r₉) = (1, 2)</code> trùng khít với cặp xuất phát <code>(r₀, r₁) = (1, 2)</code>! Vì dãy truy hồi bậc hai hoàn toàn xác định từ 2 số hạng liền trước, nên dãy số dư tuần hoàn với <b>chu kỳ dài <code>8</code></b>:</p>
      <div class="math-block">(r₁, r₂, r₃, r₄, r₅, r₆, r₇, r₈) = (2, 0, 5, 6, 5, 0, 2, 1) &nbsp;⇒&nbsp; aₙ ⋮ 7 ⇔ n = 4k + 2 &nbsp;(k ≥ 0)</div>
      <p><b>Bước 3 (Đếm số hạng chia hết cho 7 trong <code>100</code> số hạng <code>a₁, a₂, ..., a₁₀₀</code>):</b> Trong mỗi khối 8 số hạng liên tiếp có đúng <code>2</code> số chia hết cho 7 (ở vị trí chia 4 dư 2, tức dãy chỉ số cách đều 4 đơn vị: <code>2, 6, 10, 14, ..., 98</code>). Từ <code>1</code> đến <code>100</code> có đúng <code>100 ÷ 4 = 25</code> nhóm 4 số liên tiếp, mỗi nhóm chứa đúng 1 chỉ số chia 4 dư 2 (hoặc tính theo công thức số số hạng cấp số cộng: <code>(98 − 2) ÷ 4 + 1 = 96 ÷ 4 + 1 = 25</code>).</p>
      <p><b>Bước 4 (Thử lại bằng giá trị thật của các số đầu &amp; Kết luận):</b> Tính trực tiếp: <code>a₁ = 2</code>, <b><code>a₂ = 7 = 7 × 1</code></b> ✓, <code>a₃ = 26</code>, <code>a₄ = 97</code>, <code>a₅ = 362</code>, <b><code>a₆ = 1351 = 7 × 193</code></b> ✓ (đúng chỉ tại <code>n = 2, 6...</code> mới chia hết cho 7!). Vậy trong 100 số hạng đầu tiên có đúng <b><code>25</code></b> số hạng chia hết cho 7.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phát hiện Nửa Chu Kỳ Đối Dấu <code>a<sub>n+4</sub> ≡ −aₙ (mod 7)</code> bằng Đại số không cần chạy hết 9 bước!):</b><br/>
      • Dùng thẳng công thức truy hồi <code>aₙ = 4a<sub>n−1</sub> − a<sub>n−2</sub></code> để biểu diễn <code>a<sub>n+4</sub></code> lùi dần về <code>a<sub>n+1</sub></code> và <code>aₙ</code>:<br/>
      &nbsp;&nbsp;– <code>a<sub>n+2</sub> = 4a<sub>n+1</sub> − aₙ</code>;<br/>
      &nbsp;&nbsp;– <code>a<sub>n+3</sub> = 4a<sub>n+2</sub> − a<sub>n+1</sub> = 4(4a<sub>n+1</sub> − aₙ) − a<sub>n+1</sub> = 15a<sub>n+1</sub> − 4aₙ</code>;<br/>
      &nbsp;&nbsp;– <code>a<sub>n+4</sub> = 4a<sub>n+3</sub> − a<sub>n+2</sub> = 4(15a<sub>n+1</sub> − 4aₙ) − (4a<sub>n+1</sub> − aₙ) = 56a<sub>n+1</sub> − 15aₙ</code>!<br/>
      • Nhìn hệ số <code>56 = 7 × 8</code> chia hết cho <code>7</code>, và <code>−15 = 7 × (−2) − 1 ≡ −1 (mod 7)</code>! Do đó với <b>mọi <code>n ≥ 0</code></b> ta luôn có đồng nhất thức tuyệt đẹp:<br/>
      <code>a<sub>n+4</sub> = 56a<sub>n+1</sub> − 14aₙ − aₙ ≡ −aₙ (mod 7)</code>!<br/>
      • Hệ quả: <code>a<sub>n+4</sub></code> chia hết cho 7 khi và chỉ khi <code>aₙ</code> chia hết cho 7! Kiểm tra 4 số hạng đầu <code>a₁ = 2, a₂ = 7, a₃ = 26, a₄ = 97</code> thấy chỉ duy nhất <code>a₂ = 7</code> chia hết cho 7 ⇒ Trong mỗi cụm 4 số liên tiếp từ <code>a₁</code> đến <code>a₁₀₀</code> (gồm <code>100 ÷ 4 = 25</code> cụm) có đúng 1 số chia hết cho 7 ⇒ Tổng cộng có <b><code>25</code></b> số hạng!</p>
    `
  });

  upgradeExam('410-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Phương trình hàm" (cho người mới gặp lần đầu):</b><br/>
      • Trong phương trình số bình thường ta đi tìm một con số <code>x</code>; còn ở đây <code>f(x) + 2 · f(12/x) = 3x</code> là một <b>đồng nhất thức đúng với mọi số thực <code>x ≠ 0</code></b> — nghĩa là chữ <code>x</code> đóng vai trò "ô trống tự do": bạn thay <code>x</code> bằng bất kỳ con số khác 0 nào (như <code>x = 3</code>, <code>x = 4</code>...) thì đẳng thức đều luôn luôn đúng!<br/>
      • Mục tiêu của ta chỉ là tính một giá trị cụ thể <b><code>f(3)</code></b>!</p>
      <ol>
        <li><b>Tại sao mới thay thử <code>x = 3</code> một lần lại bị kẹt?</b> Khi thay <code>x = 3</code> vào đề bài, ta được <code>f(3) + 2 · f(12/3) = 3 × 3 ⇔ f(3) + 2f(4) = 9</code> — vướng thêm người lạ mặt <b><code>f(4)</code></b> nên 1 phương trình có tới 2 ẩn chưa giải được!</li>
        <li><b>Phép thế thứ hai đóng sập chiếc bẫy:</b> Hãy thay ngay <b><code>x = 4</code></b>! Vì <code>12 ÷ 4</code> quay ngược trở về đúng số <b><code>3</code></b>, phương trình thứ hai chỉ chứa lại đúng hai nhân vật cũ là <code>f(4)</code> và <code>f(3)</code>, tạo thành hệ bậc nhất 2 ẩn giải ra ngay trong 10 giây!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thay cặp giá trị liên hợp <code>x = 3</code> và <code>x = 4</code> lập hệ hai phương trình bậc nhất):</b> Vì đẳng thức <code>f(x) + 2 · f(12/x) = 3x</code> đúng với mọi <code>x ≠ 0</code>, ta lần lượt chọn hai giá trị khác 0 là <code>x = 3</code> và <code>x = 4</code>:<br/>
      • Thay <code>x = 3</code> (chú ý <code>12 / 3 = 4</code>): <code>f(3) + 2 · f(4) = 3 × 3 = 9</code> &nbsp;&nbsp;<code>(1)</code>.<br/>
      • Thay <code>x = 4</code> (chú ý <code>12 / 4 = 3</code>): <code>f(4) + 2 · f(3) = 3 × 4 = 12</code> &nbsp;&nbsp;<code>(2)</code>.</p>
      <p><b>Bước 2 (Khử ẩn phụ <code>f(4)</code> để giải trực tiếp tìm <code>f(3)</code>):</b> Nhân cả hai vế của phương trình <code>(2)</code> với <code>2</code> để hệ số của <code>f(4)</code> khớp bằng <code>2</code> giống phương trình <code>(1)</code>:<br/>
      <code>2 · [f(4) + 2f(3)] = 2 × 12 ⇔ 2f(4) + 4f(3) = 24</code> &nbsp;&nbsp;<code>(3)</code>.<br/>
      Lấy phương trình <code>(3)</code> trừ đi phương trình <code>(1)</code> vế theo vế để triệt tiêu <code>2f(4)</code>:</p>
      <div class="math-block">[4f(3) + 2f(4)] − [f(3) + 2f(4)] = 24 − 9 &nbsp;⇔&nbsp; 3f(3) = 15 &nbsp;⇔&nbsp; f(3) = 15 ÷ 3 = 5</div>
      <p><i>(Từ <code>(1)</code> tính luôn được <code>2f(4) = 9 − 5 = 4 ⇒ f(4) = 2</code>).</i></p>
      <p><b>Bước 3 (Tìm hàm tổng quát <code>f(x)</code> để chứng minh điều kiện đủ tồn tại hàm số):</b> Trong tự luận Chuyên Toán, để chắc chắn phương trình hàm không tự mâu thuẫn ở các giá trị <code>x</code> khác, ta thay <code>x</code> bởi <code>12/x</code> (với mọi <code>x ≠ 0</code>) vào đề gốc được <code>f(12/x) + 2f(x) = 36/x</code>. Nhân 2 rồi trừ phương trình đầu: <code>3f(x) = 72/x − 3x ⇒ f(x) = ${frac('24', 'x')} − x</code>.</p>
      <p><b>Bước 4 (Thử lại hàm số vào đề gốc &amp; Kết luận):</b> Với hàm <code>f(x) = 24/x − x</code> (xác định với mọi <code>x ≠ 0</code>), ta có <code>f(12/x) = 24 ÷ (12/x) − 12/x = 2x − 12/x</code>, thay vào vế trái: <code>(24/x − x) + 2(2x − 12/x) = 24/x − x + 4x − 24/x = 3x</code> (đúng tuyệt đối với mọi <code>x ≠ 0</code>!), và tại <code>x = 3</code> cho <code>f(3) = 24/3 − 3 = 8 − 3 = 5</code>. Vậy <b><code>f(3) = 5</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Giải ra Công thức Tổng quát <code>f(x)</code> trước rồi mới thay <code>x = 3</code> — Chuẩn tự luận 10/10 điểm Chuyên Toán!):</b><br/>
      • Với mọi số thực <code>x ≠ 0</code>, ta có phương trình gốc: <code>f(x) + 2 · f(${frac('12', 'x')}) = 3x</code> &nbsp;<code>(I)</code>.<br/>
      • Vì khi <code>x ≠ 0</code> thì số <code>t = 12/x</code> cũng là một số thực khác <code>0</code> (và <code>12 / t = 12 / (12/x) = x</code>), ta được phép thay <code>t = 12/x</code> vào vị trí của biến trong <code>(I)</code>:<br/>
      <code>f(${frac('12', 'x')}) + 2 · f(x) = 3 · (${frac('12', 'x')}) = ${frac('36', 'x')}</code> &nbsp;<code>(II)</code>.<br/>
      • Lấy <code>2 × (II) − (I)</code> để khử hoàn toàn <code>2 · f(12/x)</code>:<br/>
      <code>[4f(x) + 2f(${frac('12', 'x')})] − [f(x) + 2f(${frac('12', 'x')})] = ${frac('72', 'x')} − 3x ⇔ 3f(x) = ${frac('72', 'x')} − 3x ⇔ f(x) = ${frac('24', 'x')} − x</code>.<br/>
      • Thử lại thấy <code>f(x) = 24/x − x</code> thỏa mãn đồng nhất thức đề bài với mọi <code>x ≠ 0</code>. Thay <code>x = 3</code> được ngay <code>f(3) = ${frac('24', '3')} − 3 = 8 − 3 = <b>5</b></code>!</p>
    `
  });

  upgradeExam('411-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Khung giờ nửa mở <code>[a, b)</code> &amp; "Thuật toán Tham lam" (Greedy):</b><br/>
      • Ký hiệu khung giờ <b><code>[9, 11)</code></b> (ngoặc vuông ở đầu, ngoặc tròn ở cuối) nghĩa là nhóm sử dụng phòng từ đúng <code>9</code> giờ đến sát <code>11</code> giờ rồi trả phòng ngay lúc <code>11</code> giờ — vì vậy nhóm khác đăng ký <code>[11, 13)</code> được vào nối tiếp ngay lúc <code>11</code> giờ mà <b>không bị tính là trùng giờ</b>!<br/>
      • <b>Thuật toán Tham lam (Greedy)</b> là cách chọn từng bước theo một quy tắc ưu tiên cố định mà vẫn đạt kết quả tốt nhất toàn cục.</p>
      <ol>
        <li><b>Ba ý tưởng tự nhiên nhưng có tới 2 ý tưởng bị SẬP BẪY:</b><br/>
        • <i>Ý tưởng 1 (Ai đến sớm xếp trước):</i> Chọn ngay <code>A[8, 14)</code> chiếm lì phòng suốt 6 tiếng đồng hồ làm văng mất 4 nhóm khác → <b>SAI</b>!<br/>
        • <i>Ý tưởng 2 (Ai họp ngắn xếp trước):</i> Tổng quát một ca họp ngắn nằm ngáng ngang giữa hai ca (như <code>[10.5, 11.5)</code> ngáng cả <code>[9, 11)</code> lẫn <code>[11, 13)</code>) cũng làm hỏng lịch → <b>SAI</b>!</li>
        <li><b>Quy tắc vàng ĐÚNG 100% mọi bài lập lịch phòng họp:</b> Luôn ưu tiên chọn nhóm <b>TRẢ PHÒNG (KẾT THÚC) SỚM NHẤT</b> trong số các nhóm không bị đụng giờ với nhóm vừa chọn — vì trả phòng càng sớm thì phần thời gian trống còn lại cho phần còn lại của ngày càng rộng nhất!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Sắp xếp toàn bộ 8 nhóm theo Giờ Kết Thúc tăng dần):</b> Kiểm tra mốc giờ kết thúc của từng nhóm trong đề bài và xếp từ kết thúc sớm nhất tới muộn nhất:</p>
      <div class="math-block">B[9, 11) → C[10, 13) → D[11, 13) → A[8, 14) → F[13, 15) → E[12, 16) → G[15, 17) → H[16, 18)</div>
      <p><i>(Vì sao chọn nhóm kết thúc sớm nhất luôn tối ưu? Giả sử có bất kỳ lịch tối ưu nào chọn ca đầu tiên kết thúc lúc <code>e₁</code>; vì nhóm <code>B[9, 11)</code> kết thúc sớm nhất toàn danh sách nên <code>11 ≤ e₁</code>, ta luôn thay được ca đầu của lịch kia bằng <code>B[9, 11)</code> mà không hề đụng vào bất kỳ ca nào phía sau <code>e₁</code>!).</i></p>
      <p><b>Bước 2 (Quét chọn tuần tự từng ca không xung đột từ trái sang phải):</b><br/>
      • <b>Lượt 1:</b> Chọn <b><code>B[9, 11)</code></b> (phòng bận đến <code>11h</code>). Xét tiếp <code>C[10, 13)</code> bắt đầu lúc <code>10h &lt; 11h</code> bị trùng giờ ⇒ Loại <code>C</code>.<br/>
      • <b>Lượt 2:</b> Xét <code>D[11, 13)</code> bắt đầu đúng lúc <code>11h ≥ 11h</code> (hợp lệ!) ⇒ Chọn <b><code>D[11, 13)</code></b> (phòng bận đến <code>13h</code>). Xét tiếp <code>A[8, 14)</code> bắt đầu lúc <code>8h &lt; 13h</code> ⇒ Loại <code>A</code>.<br/>
      • <b>Lượt 3:</b> Xét <code>F[13, 15)</code> bắt đầu đúng lúc <code>13h ≥ 13h</code> (hợp lệ!) ⇒ Chọn <b><code>F[13, 15)</code></b> (phòng bận đến <code>15h</code>). Xét tiếp <code>E[12, 16)</code> bắt đầu lúc <code>12h &lt; 15h</code> ⇒ Loại <code>E</code>.<br/>
      • <b>Lượt 4:</b> Xét <code>G[15, 17)</code> bắt đầu đúng lúc <code>15h ≥ 15h</code> (hợp lệ!) ⇒ Chọn <b><code>G[15, 17)</code></b> (phòng bận đến <code>17h</code>). Cuối cùng <code>H[16, 18)</code> bắt đầu lúc <code>16h &lt; 17h</code> ⇒ Loại <code>H</code>.<br/>
      Ta thu được lịch trình hợp lệ gồm <code>4</code> nhóm: <code>B[9, 11), D[11, 13), F[13, 15), G[15, 17)</code>.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ kiểu Toán học không thể chọn được <code>5</code> nhóm):</b> Xét <b>4 thời điểm chốt</b> cố định trong ngày là <code>10.5h</code>, <code>12.5h</code>, <code>14.5h</code> và <code>16.5h</code>:<br/>
      • Lúc <code>10.5h</code>: nằm trong khung của <code>A, B, C</code>; &nbsp; • Lúc <code>12.5h</code>: nằm trong khung của <code>A, C, D, E</code>;<br/>
      • Lúc <code>14.5h</code>: nằm trong khung của <code>E, F</code>; &nbsp;&nbsp;&nbsp;&nbsp; • Lúc <code>16.5h</code>: nằm trong khung của <code>G, H</code>.<br/>
      Cả 8 nhóm <code>A..H</code> đều có mặt ở ít nhất 1 trong 4 thời điểm này! Vì tại mỗi thời điểm phòng chỉ chứa tối đa <code>1</code> nhóm, nên tổng số nhóm không trùng giờ không thể vượt quá <code>4</code>!</p>
      <p><b>Bước 4 (Kiểm tra lại lịch chọn &amp; Kết luận):</b> Bốn khung giờ <code>[9, 11)</code>, <code>[11, 13)</code>, <code>[13, 15)</code>, <code>[15, 17)</code> nối đuôi khít nhau không chồng lấn một giây nào. Vậy phòng máy phục vụ được tối đa <b><code>4</code></b> nhóm.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh Đối ngẫu bằng Nguyên lý Chuồng bồ câu Dirichlet trên 4 mốc thời gian):</b> Trong Toán Tổ hợp, để chứng minh không thể chọn quá <code>4</code> đoạn thẳng rời nhau từ một họ đoạn thẳng, cách thanh lịch nhất là phân hoạch cả 8 nhóm vào <b>4 cái "lồng" (4 nhóm xung đột đôi một)</b> sao cho các nhóm trong cùng một lồng đều đè lên nhau tại một thời điểm chung!</p>
      <p><b>Bước 2 (Phân chia 8 nhóm vào 4 lồng xung đột):</b><br/>
      • <i>Lồng 1 (cùng họp lúc <code>10.5h</code>):</i> gồm <code>{A[8, 14), B[9, 11), C[10, 13)}</code> — chỉ chọn được tối đa <code>1</code> nhóm.<br/>
      • <i>Lồng 2 (cùng họp lúc <code>12.5h</code>):</i> gồm <code>{D[11, 13)}</code> (và cả A, C, E) — chỉ chọn được tối đa <code>1</code> nhóm.<br/>
      • <i>Lồng 3 (cùng họp lúc <code>14.5h</code>):</i> gồm <code>{E[12, 16), F[13, 15)}</code> — chỉ chọn được tối đa <code>1</code> nhóm.<br/>
      • <i>Lồng 4 (cùng họp lúc <code>16.5h</code>):</i> gồm <code>{G[15, 17), H[16, 18)}</code> — chỉ chọn được tối đa <code>1</code> nhóm.</p>
      <div class="math-block">{A, B, C} ∪ {D} ∪ {E, F} ∪ {G, H} = Đủ 8 nhóm &nbsp;⇒&nbsp; Số nhóm rời nhau ≤ 1 + 1 + 1 + 1 = <b>4 nhóm</b></div>
      <p><b>Bước 3 (Chỉ ra nghiệm đạt dấu bằng):</b> Lấy mỗi lồng 1 đại diện không va chạm nhau: <code>B</code> (Lồng 1), <code>D</code> (Lồng 2), <code>F</code> (Lồng 3) và <code>G</code> hoặc <code>H</code> (Lồng 4), đạt chính xác <b><code>4</code></b> nhóm!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Giải bằng Quy hoạch động theo trục giờ <code>dp[t]</code> — Mở rộng được cả khi mỗi nhóm trả tiền thuê phòng khác nhau!):</b> Với mỗi mốc giờ nguyên <code>t</code> từ <code>8</code> đến <code>18</code>, gọi <code>dp[t]</code> là số nhóm tối đa có thể phục vụ xong xuôi từ đầu ngày cho tới trước hoặc đúng <code>t</code> giờ.</p>
      <p><b>Bước 2 (Quy tắc chuyển trạng thái tại mốc <code>t</code> giờ):</b> Tại <code>t</code> giờ, hoặc phòng để trống từ <code>t − 1</code> sang <code>t</code> (được <code>dp[t − 1]</code> nhóm), hoặc vừa kết thúc một ca <code>[s, t)</code> nào đó kết thúc đúng lúc <code>t</code> giờ (được <code>1 + dp[s]</code> nhóm). Ta lấy giá trị lớn nhất trong các lựa chọn đó:</p>
      <div class="math-block">dp[t] = max( dp[t − 1], &nbsp; max<sub>ca [s, t)</sub>(1 + dp[s]) )</div>
      <p><b>Bước 3 (Tính nhẩm bảng <code>dp[8..18]</code> từ trái qua phải):</b><br/>
      • <code>dp[8] = dp[9] = dp[10] = 0</code> (chưa có nhóm nào kết thúc);<br/>
      • <code>dp[11] = max(dp[10], 1 + dp[9] nhờ B) = 1</code>; &nbsp; <code>dp[12] = dp[11] = 1</code>;<br/>
      • <code>dp[13] = max(dp[12], 1 + dp[10] nhờ C, 1 + dp[11] nhờ D) = max(1, 1, 2) = 2</code>;<br/>
      • <code>dp[14] = max(dp[13], 1 + dp[8] nhờ A) = max(2, 1) = 2</code>;<br/>
      • <code>dp[15] = max(dp[14], 1 + dp[13] nhờ F) = max(2, 3) = 3</code>;<br/>
      • <code>dp[16] = max(dp[15], 1 + dp[12] nhờ E) = max(3, 2) = 3</code>;<br/>
      • <code>dp[17] = max(dp[16], 1 + dp[15] nhờ G) = max(3, 4) = 4</code>; &nbsp; <code>dp[18] = max(dp[17], 1 + dp[16] nhờ H) = <b>4</b></code>!</p>
    `
  });

  upgradeExam('411-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Bài toán Hàn cáp &amp; Ý tưởng "Cây ghép nối Huffman":</b><br/>
      • Mỗi lần hàn 2 cuộn cáp thành 1 cuộn dài hơn thì số lượng cuộn trên bàn giảm đi <code>1</code>; nên từ <code>5</code> cuộn ban đầu để gom về <code>1</code> sợi duy nhất, bất kể bạn hàn theo thứ tự nào cũng đều có đúng <b><code>4</code> lần hàn</b>!<br/>
      • Hãy để ý xem <b>tổng tiền 4 lần hàn thực chất là gì</b>: nếu cuộn cáp gốc dài <code>L</code> được đưa vào máy hàn ở bước 1, rồi đoạn nối chứa nó lại bị đưa vào máy hàn ở bước 2, bước 3... (tổng cộng tham gia <code>d</code> mối hàn), thì con số <code>L</code> bị cộng lặp lại đúng <b><code>d</code> lần</b> vào hóa đơn cuối cùng!</p>
      <ol>
        <li><b>Tại sao cách hàn nối đuôi một mạch <code>(((3 + 4) + 5) + 6) + 9</code> lại tốn tới <code>64</code> đô-la (chưa tối ưu)?</b> Vì sau khi hàn <code>3 + 4 = 7</code>, trên bàn đang có 4 cuộn là <code>[5, 6, 7, 9]</code>! Hai cuộn ngắn nhất lúc này là <b><code>5</code> và <code>6</code></b> chứ không còn là cuộn <code>7</code> vừa hàn nữa!</li>
        <li><b>Quy tắc Tham lam Huffman (1952) đúng tuyệt đối 100%:</b> Ở <b>mọi bước</b>, hãy nhìn toàn bộ các cuộn cáp <i>đang nằm trên bàn lúc đó</i> và luôn bốc đúng <b><code>2</code> cuộn có độ dài NHỎ NHẤT</b> đem hàn với nhau!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh vì sao mỗi bước phải hàn 2 cuộn ngắn nhất hiện có):</b> Gọi độ dài 5 cuộn cáp là <code>L₁..L₅</code> và gọi <code>d₁..d₅</code> lần lượt là số lần mỗi cuộn cáp gốc nằm trong một mối hàn. Tổng chi phí của cả 4 mối hàn chính bằng tổng <code>L₁d₁ + L₂d₂ + L₃d₃ + L₄d₄ + L₅d₅</code>. Hai cuộn được đem hàn với nhau ngay ở mối hàn đầu tiên là hai cuộn phải đi qua nhiều mối hàn về sau nhất (có hệ số nhân <code>d</code> lớn nhất). Để tổng tiền nhỏ nhất, hệ số nhân <code>d</code> lớn nhất bắt buộc phải ghép với <b>2 cuộn có độ dài nhỏ nhất</b> (nếu gán cho cuộn dài hơn thì đổi chỗ cuộn dài với cuộn ngắn sẽ làm tổng giảm đi ngay!). Sau khi hàn xong chúng thành 1 cuộn mới, bài toán quy về 4 cuộn trên bàn và quy tắc lại lặp lại y hệt.</p>
      <p><b>Bước 2 (Thực hiện tuần tự 4 mối hàn bằng cách luôn chọn 2 số nhỏ nhất đang có):</b> Xuất phát với 5 cuộn trên bàn đã xếp tăng dần: <code>[3, 4, 5, 6, 9]</code>.<br/>
      • <b>Mối hàn 1:</b> Hai cuộn ngắn nhất là <code>3</code> và <code>4</code> ⇒ Hàn <code>3 + 4 = 7</code> (chi phí <b><code>7</code></b> đô-la). Bỏ <code>3, 4</code> và đặt cuộn <code>7</code> lên bàn, sắp xếp lại còn 4 cuộn: <code>[5, 6, 7, 9]</code>.<br/>
      • <b>Mối hàn 2:</b> Trên bàn <code>[5, 6, 7, 9]</code>, hai cuộn ngắn nhất là <code>5</code> và <code>6</code> ⇒ Hàn <code>5 + 6 = 11</code> (chi phí <b><code>11</code></b> đô-la). Bỏ <code>5, 6</code> và đặt cuộn <code>11</code> lên bàn, sắp xếp lại còn 3 cuộn: <code>[7, 9, 11]</code>.<br/>
      • <b>Mối hàn 3:</b> Trên bàn <code>[7, 9, 11]</code>, hai cuộn ngắn nhất là <code>7</code> và <code>9</code> ⇒ Hàn <code>7 + 9 = 16</code> (chi phí <b><code>16</code></b> đô-la). Trên bàn còn 2 cuộn: <code>[11, 16]</code>.<br/>
      • <b>Mối hàn 4:</b> Hàn nốt hai cuộn cuối <code>11 + 16 = 27</code> (chi phí <b><code>27</code></b> đô-la), thu được 1 sợi cáp dài <code>27 m</code>.</p>
      <p><b>Bước 3 (Tính tổng chi phí nhỏ nhất):</b> Cộng chi phí của cả 4 mối hàn:</p>
      <div class="math-block">C<sub>min</sub> = 7 + 11 + 16 + 27 = 61 (đô-la)</div>
      <p><b>Bước 4 (Kiểm chứng theo số lần chịu hàn của từng cuộn gốc &amp; Kết luận):</b> Trong sơ đồ trên, hai cuộn <code>3, 4</code> qua <code>3</code> lần hàn, còn ba cuộn <code>5, 6, 9</code> mỗi cuộn chỉ qua <code>2</code> lần hàn: <code>(3 + 4) × 3 + (5 + 6 + 9) × 2 = 21 + 40 = 61</code> đô-la (nhỏ hơn hẳn cách hàn nối đuôi <code>64</code> đô-la và cách hàn <code>((3+4)+(5+6))+9</code> tốn <code>63</code> đô-la!). Vậy tổng chi phí nhỏ nhất là <b><code>61</code></b> đô-la.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân loại Vét cạn Đủ cả 3 Sơ đồ Cây ghép nối 5 cuộn cáp — Chứng minh Sơ cấp Tuyệt đối 100%):</b><br/>
      • Với 5 cuộn cáp rời, mọi quy trình 4 lần hàn thành 1 sợi duy nhất chỉ có thể rơi vào đúng <b><code>3</code> hình dáng sơ đồ ghép nối</b> khác nhau. Ở mỗi hình dáng, để tổng <code>∑ Lᵢ · dᵢ</code> nhỏ nhất, ta luôn xếp cuộn ngắn hơn vào vị trí có số lần hàn <code>dᵢ</code> lớn hơn (<code>3 ≤ 4 ≤ 5 ≤ 6 ≤ 9</code> đi với <code>d₁ ≥ d₂ ≥ d₃ ≥ d₄ ≥ d₅</code>):<br/>
      &nbsp;&nbsp;– <b>Sơ đồ 1 — Cây nối đuôi từng sợi một <code>((((a+b)+c)+d)+e)</code></b> (số lần hàn của 5 sợi là <code>4, 4, 3, 2, 1</code>):<br/>
      Chi phí nhỏ nhất của Sơ đồ 1 = <code>3×4 + 4×4 + 5×3 + 6×2 + 9×1 = 12 + 16 + 15 + 12 + 9 = 64</code> đô-la.<br/>
      &nbsp;&nbsp;– <b>Sơ đồ 2 — Hàn 2 cặp đôi trước, ghép 2 cặp đôi với nhau rồi mới hàn sợi thứ 5 <code>(((a+b)+(c+d))+e)</code></b> (số lần hàn là <code>3, 3, 3, 3, 1</code>):<br/>
      Chi phí nhỏ nhất của Sơ đồ 2 = <code>(3 + 4 + 5 + 6)×3 + 9×1 = 18×3 + 9 = 54 + 9 = 63</code> đô-la.<br/>
      &nbsp;&nbsp;– <b>Sơ đồ 3 — Cây cân bằng Huffman: hàn 1 cặp đôi rồi ghép với sợi thứ 5, đồng thời hàn cặp đôi còn lại, cuối cùng nối hai nhánh <code>(((a+b)+e) + (c+d))</code></b> (số lần hàn là <code>3, 3, 2, 2, 2</code>):<br/>
      Chi phí nhỏ nhất của Sơ đồ 3 = <code>(3 + 4)×3 + (5 + 6 + 9)×2 = 7×3 + 20×2 = 21 + 40 = <b>61</b></code> đô-la!<br/>
      • Đã vét cạn 100% mọi sơ đồ có thể: <code>min(64, 63, 61) = <b>61 đô-la</b></code>!</p>
    `
  });

  upgradeExam('411-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Khi nào "Tham lam" thất bại và phải dùng "Quy hoạch động"?</b><br/>
      • Ngoài đời thực, các tờ tiền Việt Nam hay USD (<code>1, 2, 5, 10</code>) được Ngân hàng Trung ương thiết kế rất khéo để người thu ngân cứ nhặt tờ to nhất trước (<b>Tham lam</b>) là luôn ra ít tờ nhất.<br/>
      • Nhưng ở các trạm máy có bộ mệnh giá khác thường như <b><code>{1, 6, 10}</code></b>, thói quen nhặt đồng to nhất trước sẽ dẫn bạn đi thẳng vào bẫy!</p>
      <ol>
        <li><b>Thử nhìn cú sập bẫy của Thuật toán Tham lam trên số tiền <code>28</code> đồng:</b> Nếu tham lam nhặt tối đa đồng <code>10</code> trước, bạn lấy hai đồng <code>10</code> (còn thiếu <code>28 − 20 = 8</code> đồng), sau đó lấy một đồng <code>6</code> và phải bù tới hai đồng lẻ <code>1 + 1</code> ⇒ Tổng cộng tốn <code>10 + 10 + 6 + 1 + 1</code> gồm <b><code>5</code> đồng xu</b>!</li>
        <li><b>Tư duy toàn cục (Quy hoạch động / Xét số lượng đồng 10):</b> Tại sao lại bị kẹt ở số dư lẻ <code>8</code>? Vì lấy tới 2 đồng 10! Nếu lùi lại chỉ lấy <b><code>1</code> đồng <code>10</code></b>, số tiền còn lại là <code>28 − 10 = 18</code> đồng — chia hết đẹp như mơ cho <code>6</code> (<code>18 = 6 + 6 + 6</code>)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chỉ ra phương án đổi tiền đạt đúng <code>4</code> đồng xu):</b> Từ ba mệnh giá <code>{1, 6, 10}</code>, xét cách dùng <code>1</code> đồng xu mệnh giá <code>10</code> và <code>3</code> đồng xu mệnh giá <code>6</code>:</p>
      <div class="math-block">10 + 6 + 6 + 6 = 28 &nbsp;&nbsp;(gồm đúng 4 đồng xu)</div>
      <p>Như vậy, số đồng xu ít nhất cần tìm chắc chắn thỏa mãn <code>k<sub>min</sub> ≤ 4</code>.</p>
      <p><b>Bước 2 (Chứng minh không thể trả <code>28</code> đồng bằng <code>1</code> hoặc <code>2</code> đồng xu):</b> Vì mệnh giá lớn nhất của máy là <code>10</code> đồng, nên:<br/>
      • Với <code>1</code> đồng xu: số tiền lớn nhất trả được chỉ là <code>10 &lt; 28</code> (vô nghiệm).<br/>
      • Với <code>2</code> đồng xu: số tiền lớn nhất trả được chỉ là <code>10 + 10 = 20 &lt; 28</code> (vô nghiệm).</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ không thể trả <code>28</code> đồng bằng <code>3</code> đồng xu):</b> Giả sử máy chỉ nhả ra đúng <code>3</code> đồng xu từ tập <code>{1, 6, 10}</code>. Ta xét theo số lượng đồng <code>10</code> có mặt trong 3 đồng xu đó:<br/>
      • Nếu có <code>0</code> hoặc <code>1</code> đồng <code>10</code>: hai đồng còn lại tối đa là mệnh giá <code>6</code>, nên tổng của cả 3 đồng tối đa chỉ đạt <code>10 + 6 + 6 = 22 &lt; 28</code> (không thể tới được 28!).<br/>
      • Nếu có <code>2</code> đồng <code>10</code> (tổng đã là <code>20</code>): đồng xu thứ ba chỉ có 3 khả năng là <code>1, 6</code> hoặc <code>10</code>, tạo ra tổng <code>20 + 1 = 21</code>, <code>20 + 6 = 26</code> hoặc <code>20 + 10 = 30</code> — cả ba kết quả đều <b>khác <code>28</code></b>! (Trường hợp cả <code>3</code> đồng <code>10</code> đã chính là tổng <code>30 ≠ 28</code> ở trên).<br/>
      Vậy hoàn toàn không tồn tại cách chọn <code>≤ 3</code> đồng xu có tổng bằng <code>28</code>, suy ra <code>k<sub>min</sub> ≥ 4</code>.</p>
      <p><b>Bước 4 (Kiểm chứng kết hợp hai chiều &amp; Kết luận):</b> Vừa chứng minh mọi cách đổi hợp lệ cần ít nhất <code>4</code> đồng xu, vừa chỉ ra nghiệm thực tế <code>10 + 6 + 6 + 6 = 28</code> dùng đúng <code>4</code> đồng xu (tiết kiệm hơn cách tham lam <code>10 + 10 + 6 + 1 + 1</code> tốn 5 xu). Vậy máy cần nhả ra ít nhất <b><code>4</code></b> đồng xu.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Thuật toán Quy hoạch động Đổi tiền <code>dp[s]</code> chuẩn Khoa học Máy tính):</b><br/>
      • Gọi <code>dp[s]</code> là số đồng xu ít nhất từ hệ mệnh giá <code>{1, 6, 10}</code> để tạo ra tổng số tiền <code>s</code> (quy ước <code>dp[0] = 0</code>). Để tạo ra số tiền <code>s</code>, đồng xu cuối cùng được nhả ra phải là <code>1</code>, <code>6</code> hoặc <code>10</code>, nên ta luôn có công thức truy hồi:<br/>
      <code>dp[s] = 1 + min( dp[s − 1], &nbsp; dp[s − 6], &nbsp; dp[s − 10] )</code>.<br/>
      • Áp dụng tại đích <code>s = 28</code>: <code>dp[28] = 1 + min( dp[27], &nbsp; dp[22], &nbsp; dp[18] )</code>.<br/>
      • Hãy tính chính xác 3 giá trị con này:<br/>
      &nbsp;&nbsp;– Với <code>s = 18</code>: không thể dùng <code>≤ 2</code> xu (vì 2 xu tối đa là <code>10+10=20</code>, tiếp theo là <code>10+6=16</code>, không có 18!), trong khi <code>6 + 6 + 6 = 18</code> dùng 3 xu ⇒ <code>dp[18] = 3</code>.<br/>
      &nbsp;&nbsp;– Với <code>s = 22</code>: không thể dùng <code>≤ 2</code> xu (vì 2 xu tối đa chỉ đạt <code>20 &lt; 22</code>), trong khi <code>10 + 6 + 6 = 22</code> dùng 3 xu ⇒ <code>dp[22] = 3</code>.<br/>
      &nbsp;&nbsp;– Với <code>s = 27</code>: 2 xu tối đa chỉ đạt <code>20 &lt; 27</code> nên chắc chắn <code>dp[27] ≥ 3</code> (thực tế <code>10+10+6+1=27</code> có <code>dp[27] = 4</code>).<br/>
      • Thay cả ba vào công thức: <code>dp[28] = 1 + min(4, 3, 3) = 1 + 3 = <b>4 đồng xu</b></code>!</p>
    `
  });

  upgradeExam('411-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Luật qua cầu đêm với 1 đèn pin duy nhất:</b><br/>
      • Có 4 người tốc độ <code>1, 2, 5, 10</code> phút đang đứng ở <b>Bờ Xuất Phát</b>, tất cả cần sang hết <b>Bờ Đích</b>.<br/>
      • Khi hai người tốc độ <code>a</code> và <code>b</code> cầm đèn đi cùng nhau sang bờ đích, người nhanh phải chờ người chậm nên thời gian chuyến đó là <b>số lớn hơn <code>max(a, b)</code></b> (ví dụ <code>1</code> đi cùng <code>10</code> mất <code>10</code> phút).<br/>
      • Hễ ở bờ xuất phát vẫn còn người chưa sang, bắt buộc phải cử <code>1</code> người đang ở bờ đích cầm chiếc đèn pin duy nhất chạy ngược về đón!</p>
      <ol>
        <li><b>Tại sao cách "người nhanh nhất <code>1</code> phút cầm đèn dắt từng người sang" lại bị chậm (<code>19</code> phút)?</b> Nếu người <code>1</code> dắt <code>10</code> sang (10p) rồi chạy về (1p), dắt <code>5</code> sang (5p) rồi chạy về (1p), cuối cùng dắt <code>2</code> sang (2p), bạn đã bắt đoàn phải gánh <b>cả hai con số to nhất riêng rẽ: <code>10 + 5 = 15</code> phút</b>!</li>
        <li><b>Đột phá tư duy "Giấu số 5 vào bóng của số 10":</b> Cho hai người chậm nhất <b><code>(5, 10)</code> đi qua cầu CÙNG MỘT CHUYẾN</b> thì cả hai sang đích chỉ tốn tổng cộng <b><code>10</code> phút</b> (tiết kiệm ngay 5 phút)! Muốn làm được vậy mà không bắt <code>5</code> hay <code>10</code> phải cầm đèn chạy ngược về, ta cử cặp nhanh <code>(1, 2)</code> sang trước từ lượt đầu để cài sẵn "người tiếp ứng <code>2</code> phút" đứng đợi ở bờ đích!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết kế lịch trình 5 chặng đưa cả 4 người qua cầu trong đúng <code>17</code> phút):</b><br/>
      • <i>Chặng 1 (Đi sang):</i> Hai người nhanh nhất <b><code>(1, 2)</code></b> cầm đèn sang Bờ Đích → tốn <code>max(1, 2) = 2</code> phút. <i>(Bờ Đích có: <code>1, 2</code>).</i><br/>
      • <i>Chặng 2 (Quay về):</i> Người <b><code>1</code></b> cầm đèn chạy về Bờ Xuất Phát (để người <code>2</code> đứng đợi sẵn ở Bờ Đích!) → tốn <code>1</code> phút.<br/>
      • <i>Chặng 3 (Đi sang):</i> Hai người chậm nhất <b><code>(5, 10)</code></b> cầm đèn đi chung qua cầu sang Bờ Đích → chỉ tốn <code>max(5, 10) = 10</code> phút! <i>(Bờ Đích lúc này có: <code>2, 5, 10</code>).</i><br/>
      • <i>Chặng 4 (Quay về):</i> Người <b><code>2</code></b> (đang đợi sẵn ở Bờ Đích) cầm đèn chạy về đón người <code>1</code> → tốn <code>2</code> phút.<br/>
      • <i>Chặng 5 (Đi sang):</i> Hai người <b><code>(1, 2)</code></b> cùng cầm đèn sang Bờ Đích → tốn <code>max(1, 2) = 2</code> phút. <i>(Đủ cả 4 người <code>1, 2, 5, 10</code> ở Bờ Đích!).</i></p>
      <div class="math-block">Tổng thời gian = 2 + 1 + 10 + 2 + 2 = 17 (phút)</div>
      <p><b>Bước 2 (Xác định số lượt đi – về tối thiểu để chứng minh không thể nhanh hơn <code>17</code> phút):</b> Trong một lịch trình tối ưu, không có chuyến đi sang nào chỉ đi 1 người (vì 1 người sang rồi ngay sau đó phải có 1 người về, không làm tăng số người ở Bờ Đích mà chỉ tốn thêm giờ). Mỗi chuyến đi sang chở 2 người (<code>+2</code> người ở đích), mỗi chuyến quay về đi 1 người (<code>−1</code> người ở đích). Để số người ở đích tăng từ <code>0</code> lên <code>4</code> (<code>+2 − 1 + 2 − 1 + 2 = 4</code>), bắt buộc phải có ít nhất <b><code>3</code> chuyến đi sang (mỗi chuyến 2 người) và <code>2</code> chuyến quay về (mỗi chuyến 1 người)</b>.</p>
      <p><b>Bước 3 (Chứng minh chặn dưới <code>T ≥ 17</code> phút trên mọi phương án):</b> Xét hai người chậm nhất là <code>5</code> và <code>10</code>:<br/>
      • <i>Trường hợp A (<code>5</code> và <code>10</code> đi sang ở 2 chuyến đi khác nhau):</i> Chuyến có <code>10</code> tốn <code>10</code> phút, chuyến có <code>5</code> tốn <code>≥ 5</code> phút, chuyến đi sang thứ ba (chở 2 người) tốn <code>≥ 2</code> phút; cộng thêm 2 chuyến quay về mỗi chuyến tốn <code>≥ 1</code> phút ⇒ Tổng thời gian <code>T ≥ (10 + 5 + 2) + (1 + 1) = 19 &gt; 17</code> phút.<br/>
      • <i>Trường hợp B (<code>5</code> và <code>10</code> đi chung trong cùng 1 chuyến đi sang):</i> Ba chuyến đi sang (mỗi chuyến 2 người) tốn ít nhất <code>10 + 2 + 2 = 14</code> phút. Bây giờ xét 2 chuyến cầm đèn quay về: <b>liệu người <code>1</code> phút có thể tự mình chạy về cả 2 chuyến không?</b> Nếu người <code>1</code> quay về <code>2</code> lần mà cuối cùng vẫn có mặt ở Bờ Đích, thì người <code>1</code> bắt buộc phải đi sang ở <b>cả <code>3</code> chuyến đi sang</b> (<code>3 lần sang − 2 lần về = 1</code>)! Nhưng nếu chuyến đi nào cũng có mặt người <code>1</code> thì không còn chuyến đi 2 người nào cho cặp <code>(5, 10)</code> đi riêng với nhau (mâu thuẫn!). Vậy ít nhất 1 trong 2 chuyến quay về phải do người có tốc độ <code>≥ 2</code> phút thực hiện ⇒ Hai chuyến về tốn ít nhất <code>1 + 2 = 3</code> phút ⇒ Tổng thời gian <code>T ≥ 14 + 3 = 17</code> phút!</p>
      <p><b>Bước 4 (Kiểm chứng lại lịch trình <code>2 + 1 + 10 + 2 + 2 = 17</code> &amp; Kết luận):</b> Kết hợp lịch trình thực tế <code>17</code> phút ở Bước 1 và chứng minh chặn dưới <code>T ≥ 17</code> phút ở Bước 3, thời gian ngắn nhất để cả đoàn qua cầu là <b><code>17</code></b> phút.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Quy hoạch động Qua cầu Tổng quát <code>dp[n]</code> cho <code>n</code> người trong Olympic Tin học USACO):</b><br/>
      • Giả sử đoàn có <code>n</code> người đã sắp xếp thời gian qua cầu tăng dần: <code>t₁ ≤ t₂ ≤ ··· ≤ t<sub>n−1</sub> ≤ tₙ</code>. Với <code>n = 1</code> tốn <code>t₁</code>; với <code>n = 2</code> hai người đi chung tốn <code>dp[2] = t₂</code>; với <code>n = 3</code> tốn <code>dp[3] = t₁ + t₂ + t₃</code>.<br/>
      • Với <code>n ≥ 4</code>, để đưa hai người chậm nhất <code>(t<sub>n−1</sub>, tₙ)</code> sang hẳn Bờ Đích và trả đèn pin về lại Bờ Xuất Phát cho <code>n − 2</code> người còn lại tự giải quyết (tốn thêm <code>dp[n − 2]</code>), chỉ có đúng <b>2 chiến thuật tối ưu</b> cạnh tranh nhau:<br/>
      &nbsp;&nbsp;– <b>Chiến thuật 1 (Người nhanh nhất <code>t₁</code> làm "tài xế" dắt từng người chậm):</b> <code>(t₁, tₙ)</code> sang (<code>tₙ</code>) + <code>t₁</code> về (<code>t₁</code>) + <code>(t₁, t<sub>n−1</sub>)</code> sang (<code>t<sub>n−1</sub></code>) + <code>t₁</code> về (<code>t₁</code>) ⇒ Chi phí = <code>2t₁ + t<sub>n−1</sub> + tₙ</code>.<br/>
      &nbsp;&nbsp;– <b>Chiến thuật 2 (Cặp nhanh <code>(t₁, t₂)</code> làm trạm tiếp ứng để cặp chậm đi chung):</b> <code>(t₁, t₂)</code> sang (<code>t₂</code>) + <code>t₁</code> về (<code>t₁</code>) + <code>(t<sub>n−1</sub>, tₙ)</code> sang (<code>tₙ</code>) + <code>t₂</code> về (<code>t₂</code>) ⇒ Chi phí = <code>t₁ + 2t₂ + tₙ</code>.<br/>
      • Công thức Quy hoạch động tổng quát: <code>dp[n] = dp[n − 2] + min(2t₁ + t<sub>n−1</sub> + tₙ, &nbsp; t₁ + 2t₂ + tₙ)</code>.<br/>
      • Thay số cho bộ 4 người <code>[1, 2, 5, 10]</code> (<code>t₁ = 1, t₂ = 2, t₃ = 5, t₄ = 10</code>, với <code>dp[2] = t₂ = 2</code>):<br/>
      <code>dp[4] = 2 + min(2×1 + 5 + 10, &nbsp; 1 + 2×2 + 10) = 2 + min(17, 15) = 2 + 15 = <b>17 phút</b></code>!</p>
    `
  });

  upgradeExam('412-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Đồng nhất thức Sophie Germain" &amp; "Rút gọn Dây chuyền":</b><br/>
      • Ở Lớp 8, ta biết hiệu hai bình phương <code>A² − B² = (A − B)(A + B)</code> tách được nhân tử, còn tổng hai bình phương thì chịu chết. Thế nhưng nữ toán học gia Pháp <b>Sophie Germain</b> phát hiện ra rằng tổng bậc bốn dạng <b><code>x⁴ + 4b⁴</code></b> lại luôn tách được thành tích 2 ngoặc bậc hai chỉ bằng mẹo <i>"cộng thêm rồi trừ đi <code>4x²b²</code>"</i>:<br/>
      <code>x⁴ + 4b⁴ = (x⁴ + 4x²b² + 4b⁴) − 4x²b² = (x² + 2b²)² − (2xb)²</code>!<br/>
      • <b>Rút gọn dây chuyền (Telescoping):</b> Giống như chuỗi phân số <code>(2/1) × (3/2) × (4/3)</code> mà số trên tử của phân số trước gạch chéo triệt tiêu sạch số dưới mẫu của phân số sau, chỉ để lại hai đầu mút!</p>
      <ol>
        <li><b>Con số <code>324</code> ẩn giấu mật mã gì?</b> Chia cho <code>4</code> thử xem: <code>324 = 4 × 81 = 4 × 3⁴</code>! Nó khớp 100% dạng <code>x⁴ + 4b⁴</code> với <b><code>b = 3</code></b>!</li>
        <li><b>Làm sao thấy ngay sự gạch chéo domino từ <code>4 → 10 → 16 → 22 → ... → 58</code>?</b> Khi viết hai nhân tử bậc hai dưới dạng bình phương cộng 9: <code>x⁴ + 324 = [(x − 3)² + 9] · [(x + 3)² + 9]</code>, mỗi con số <code>x</code> tách thành cặp <b>lùi 3 và tiến 3</b> (ví dụ <code>10</code> tách thành <code>7</code> và <code>13</code>; còn <code>4</code> ở mẫu tách thành <code>1</code> và <code>7</code>; <code>16</code> ở mẫu tách thành <code>13</code> và <code>19</code>...) — trùng khít lên nhau từng đôi một!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích nhân tử biểu thức tổng quát <code>x⁴ + 324</code> bằng Sophie Germain):</b> Nhận xét <code>324 = 4 × 81 = 4 × 3⁴</code>. Để biến <code>x⁴ + 324</code> thành hiệu hai bình phương, ta cộng thêm <code>36x²</code> và trừ đi <code>36x²</code>:</p>
      <div class="math-block">x⁴ + 324 = (x⁴ + 36x² + 324) − 36x² = (x² + 18)² − (6x)² = (x² − 6x + 18)(x² + 6x + 18)</div>
      <p><b>Bước 2 (Đưa hai nhân tử về cùng một hàm bình phương dịch chuyển <code>f(t) = t² + 9</code>):</b> Tách số <code>18 = 9 + 9</code> trong cả hai ngoặc bậc hai:<br/>
      • Ngoặc thứ nhất: <code>x² − 6x + 18 = (x² − 6x + 9) + 9 = (x − 3)² + 9</code>.<br/>
      • Ngoặc thứ hai: <code>x² + 6x + 18 = (x² + 6x + 9) + 9 = (x + 3)² + 9</code>.<br/>
      Đặt ký hiệu gọn <code>f(t) = t² + 9</code> (vì <code>t² ≥ 0</code> nên <code>f(t) ≥ 9 &gt; 0</code> với mọi <code>t</code>, bảo đảm mọi mẫu số đều khác 0). Khi đó ta luôn có quy tắc vàng: <b><code>x⁴ + 324 = f(x − 3) · f(x + 3)</code></b>.</p>
      <p><b>Bước 3 (Thay vào cả 5 thừa số trên tử và 5 thừa số dưới mẫu để khử dây chuyền):</b><br/>
      • Trên tử (<code>x = 10, 22, 34, 46, 58</code>): <code>10 → f(7)f(13)</code>; <code>22 → f(19)f(25)</code>; <code>34 → f(31)f(37)</code>; <code>46 → f(43)f(49)</code>; <code>58 → f(55)f(61)</code>.<br/>
      • Dưới mẫu (<code>x = 4, 16, 28, 40, 52</code>): <code>4 → f(1)f(7)</code>; <code>16 → f(13)f(19)</code>; <code>28 → f(25)f(31)</code>; <code>40 → f(37)f(43)</code>; <code>52 → f(49)f(55)</code>.</p>
      <div class="math-block">A = ${frac('[f(7)f(13)] · [f(19)f(25)] · [f(31)f(37)] · [f(43)f(49)] · [f(55)f(61)]', '[f(1)f(7)] · [f(13)f(19)] · [f(25)f(31)] · [f(37)f(43)] · [f(49)f(55)]')} = ${frac('f(61)', 'f(1)')}</div>
      <p>Chín thừa số trung gian <code>f(7), f(13), f(19), f(25), f(31), f(37), f(43), f(49), f(55)</code> xuất hiện y hệt nhau ở cả tử và mẫu nên giản ước sạch sẽ! Chỉ còn lại đầu cuối: <code>f(61) = 61² + 9 = 3721 + 9 = 3730</code> chia cho <code>f(1) = 1² + 9 = 10</code>, được <code>A = 3730 ÷ 10 = 373</code>.</p>
      <p><b>Bước 4 (Thử lại ở phân số đầu tiên &amp; Kết luận):</b> Kiểm tra riêng cặp đầu <code>(10⁴ + 324) / (4⁴ + 324) = 10324 / 580</code>; chia cả tử và mẫu cho <code>f(7) = 7² + 9 = 58</code> được đúng <code>178 / 10 = f(13) / f(1)</code> (khớp 100%!). Vậy giá trị chính xác của biểu thức là <b><code>A = 373</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chiến thuật Thu nhỏ quy mô khám phá quy luật khi thi điền đáp số AIME):</b> Nếu trong phòng thi trắc nghiệm bạn nhất thời quên mất hằng đẳng thức Sophie Germain, hãy thử tính biểu thức rút gọn chỉ gồm <b><code>1</code> cặp đầu</b> rồi <b><code>2</code> cặp đầu</b> để xem con số biến đổi thế nào:</p>
      <p><b>Bước 2 (Tính thử 2 bước đầu tiên):</b><br/>
      • Với <code>1</code> cặp đầu: <code>A₁ = (10⁴ + 324) ÷ (4⁴ + 324) = 10324 ÷ 580</code>. Chia cả tử và mẫu cho <code>58</code> được <code>A₁ = 178 / 10 = (13² + 9) / 10</code>.<br/>
      • Với <code>2</code> cặp đầu: lấy <code>A₁</code> nhân tiếp với cặp thứ hai <code>(22⁴ + 324) ÷ (16⁴ + 324) = 234580 ÷ 65860</code>. Cực đẹp: <code>65860 = 178 × 370</code> và <code>234580 = 634 × 370</code>, nên <code>178</code> triệt tiêu sạch sẽ cho <code>A₂ = 634 / 10 = (25² + 9) / 10</code>!</p>
      <div class="math-block">Quy luật sau k cặp: &nbsp; Aₖ = ${frac('(12k + 1)² + 9', '10')} &nbsp;⇒&nbsp; Với k = 5: &nbsp; A₅ = ${frac('61² + 9', '10')} = ${frac('3730', '10')} = <b>373</b></div>
      <p><i>Lưu ý sư phạm:</i> Đoán quy luật giúp kiểm tra đáp số cực nhanh, còn để chứng minh chặt chẽ 100% quy luật <code>Aₖ</code> đúng ở mọi bước <code>k</code>, ta dùng chính phép tách <code>x⁴ + 324 = [(x−3)² + 9][(x+3)² + 9]</code> ở Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Giải thích từ gốc phép đổi biến trung điểm — Vì sao đề bài lại nhảy bước <code>6</code> đơn vị?):</b> Nhìn dãy số trên tử <code>10, 22, 34, 46, 58</code> và dưới mẫu <code>4, 16, 28, 40, 52</code>, xen kẽ chúng tạo thành cấp số cộng công sai <code>6</code>: <code>4, 10, 16, 22, ..., 58</code>. Điểm chính giữa của <code>4</code> và <code>10</code> là <code>7</code> (cách mỗi đầu <code>3</code> đơn vị).</p>
      <p><b>Bước 2 (Đặt biến lệch tại điểm giữa <code>u = x − 3</code>):</b> Nếu thay <code>x = u + 3</code> vào một ngoặc trên tử (ví dụ <code>x = 10 ⇒ u = 7</code>) và thay <code>x' = u − 3</code> vào ngoặc dưới mẫu ngay trước nó (<code>x' = 4 ⇒ u = 7</code>), ta tính trực tiếp theo <code>u</code>:</p>
      <div class="math-block">${frac('(u + 3)⁴ + 324', '(u − 3)⁴ + 324')} = ${frac('(u² + 9)[(u + 6)² + 9]', '[(u − 6)² + 9](u² + 9)')} = ${frac('(u + 6)² + 9', '(u − 6)² + 9')}</div>
      <p><b>Bước 3 (Nhân 5 phân số tại <code>u = 7, 19, 31, 43, 55</code>):</b> Các cụm <code>13² + 9</code>, <code>25² + 9</code>, <code>37² + 9</code>, <code>49² + 9</code> tự rút gọn chéo hết, chỉ còn lại tử số cuối <code>(55 + 6)² + 9 = 61² + 9 = 3730</code> chia cho mẫu số đầu <code>(7 − 6)² + 9 = 1² + 9 = 10</code>, bằng <b><code>373</code></b>!</p>
    `
  });

  upgradeExam('412-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Số nguyên tố vs Hợp số &amp; Đồng nhất thức Sophie Germain:</b><br/>
      • Một số nguyên dương lớn hơn <code>1</code> là <b>số nguyên tố</b> nếu nó không thể viết thành tích hai số nguyên dương nhỏ hơn nó; ngược lại, nếu ta tách được <code>P(n) = A × B</code> mà <b>cả hai nhân tử đều là số nguyên lớn hơn <code>1</code></b> (<code>A ≥ 2</code> và <code>B ≥ 2</code>), thì <code>P(n)</code> chắc chắn là <b>hợp số</b>!<br/>
      • <b>Đồng nhất thức Sophie Germain:</b> Với mọi <code>a, b</code>, biểu thức <code>a⁴ + 4b⁴</code> luôn tách được thành tích hai ngoặc nhờ thêm bớt <code>4a²b²</code>: <code>a⁴ + 4b⁴ = (a² + 2b²)² − (2ab)² = (a² − 2ab + 2b²)(a² + 2ab + 2b²)</code>.</p>
      <ol>
        <li><b>Thử vài số đầu để thấy sự thật bất ngờ:</b><br/>
        • <code>n = 1</code>: <code>1⁴ + 4¹ = 1 + 4 = 5</code> (là <b>số nguyên tố</b> ✓).<br/>
        • <code>n = 2</code>: <code>2⁴ + 4² = 16 + 16 = 32</code> (chẵn, hợp số); <code>n = 3</code>: <code>3⁴ + 4³ = 81 + 64 = 145 = 5 × 29</code> (hợp số!).</li>
        <li><b>Tại sao mọi <code>n</code> lẻ (<code>n = 2k + 1</code> với <code>k ≥ 1</code>) đều rơi trúng bẫy Sophie Germain?</b> Vì khi <code>n = 2k + 1</code>, lũy thừa <code>4ⁿ = 4<sup>2k+1</sup> = 4 × 4<sup>2k</sup> = 4 × (2ᵏ)⁴</code> làm xuất hiện con số <code>4</code> đứng nhân trước một lũy thừa mũ 4: <b><code>n⁴ + 4 · (2ᵏ)⁴</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xét giá trị <code>n = 1</code> và toàn bộ trường hợp <code>n</code> là số chẵn):</b><br/>
      • Với <b><code>n = 1</code></b>: ta có <code>P(1) = 1⁴ + 4¹ = 1 + 4 = 5</code> là một số nguyên tố ⇒ <code>n = 1</code> thỏa mãn.<br/>
      • Với mọi số nguyên dương <b><code>n ≥ 2</code> là số chẵn</b>: khi đó <code>n⁴</code> là số chẵn và <code>4ⁿ</code> cũng là số chẵn, nên tổng <code>P(n) = n⁴ + 4ⁿ</code> là một số chẵn; đồng thời <code>P(n) ≥ 2⁴ + 4² = 32 &gt; 2</code>. Mọi số chẵn lớn hơn <code>2</code> đều chia hết cho <code>2</code> nên đều là <b>hợp số</b> (loại tất cả <code>n</code> chẵn!).</p>
      <p><b>Bước 2 (Biến đổi <code>P(n)</code> về dạng tích hai nhân tử khi <code>n ≥ 3</code> là số lẻ):</b> Mọi số nguyên dương lẻ <code>n ≥ 3</code> đều viết được dưới dạng <code>n = 2k + 1</code> với <code>k ≥ 1</code> là số nguyên dương. Khi đó ta tách một thừa số <code>4</code> khỏi <code>4ⁿ</code>: <code>4ⁿ = 4<sup>2k+1</sup> = 4 × 4<sup>2k</sup> = 4 × (2ᵏ)⁴</code>. Áp dụng phép thêm bớt bình phương Sophie Germain (cộng và trừ <code>4 · n² · 2<sup>2k</sup> = (2 · n · 2ᵏ)²</code>):</p>
      <div class="math-block">n⁴ + 4<sup>n</sup> = (n² + 2 · 2<sup>2k</sup>)² − (2 · n · 2<sup>k</sup>)² = (n² − 2n · 2<sup>k</sup> + 2 · 2<sup>2k</sup>)(n² + 2n · 2<sup>k</sup> + 2 · 2<sup>2k</sup>)</div>
      <p><b>Bước 3 (Chứng minh cả hai nhân tử đều lớn hơn <code>1</code> để kết luận hợp số):</b> Tách hạng tử cuối <code>2 · 2<sup>2k</sup> = (2ᵏ)² + (2ᵏ)²</code> trong mỗi ngoặc để gom thành tổng hai bình phương:<br/>
      • Nhân tử thứ nhất: <code>A = (n − 2ᵏ)² + (2ᵏ)²</code>.<br/>
      • Nhân tử thứ hai: <code>B = (n + 2ᵏ)² + (2ᵏ)²</code>.<br/>
      Vì <code>k ≥ 1</code> nguyên dương nên <code>2ᵏ ≥ 2¹ = 2 ⇒ (2ᵏ)² ≥ 4</code>, còn các bình phương <code>(n − 2ᵏ)² ≥ 0</code> và <code>(n + 2ᵏ)² &gt; 0</code>. Do đó cả hai số nguyên <code>A</code> và <code>B</code> đều thỏa mãn <code>B &gt; A ≥ 0 + 4 = 4 &gt; 1</code>! Vậy <code>P(n) = A × B</code> luôn là <b>hợp số</b> với mọi <code>n ≥ 3</code> lẻ.</p>
      <p><b>Bước 4 (Thử lại ở các số lẻ nhỏ &amp; Kết luận):</b> Thử <code>n = 3</code> (<code>k = 1</code>): <code>P(3) = 81 + 64 = 145 = [(3 − 2)² + 4][(3 + 2)² + 4] = 5 × 29</code> (hợp số ✓); thử <code>n = 5</code> (<code>k = 2</code>): <code>P(5) = 625 + 1024 = 1649 = [(5 − 4)² + 16][(5 + 4)² + 16] = 17 × 97</code> (hợp số ✓). Vậy chỉ có duy nhất <b><code>1</code></b> số nguyên dương <code>n</code> (đó là <code>n = 1</code>) thỏa mãn đề bài.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tự Dẫn Xuất từ số mũ của <code>2</code> mà không cần nhớ trước dạng <code>a⁴ + 4b⁴</code>):</b><br/>
      • Với <code>n = 1</code> được <code>1⁴ + 4¹ = 5</code> nguyên tố; với <code>n</code> chẵn (<code>n ≥ 2</code>) được số chẵn <code>≥ 32</code> là hợp số.<br/>
      • Với <code>n = 2k + 1</code> lẻ (<code>k ≥ 1</code>), hãy đổi cơ số <code>4</code> về cơ số <code>2</code>: <code>4<sup>2k+1</sup> = (2²)<sup>2k+1</sup> = 2<sup>4k+2</sup> = (2<sup>2k+1</sup>)²</code>.<br/>
      • Lúc này <code>P(n) = (n²)² + (2<sup>2k+1</sup>)²</code> là tổng của hai bình phương <code>U² + V²</code> (với <code>U = n²</code> và <code>V = 2<sup>2k+1</sup></code>). Ta biết <code>U² + V² = (U + V)² − 2UV</code>. Hãy nhìn thật kỹ tích <code>2UV</code>:<br/>
      <code>2UV = 2 · n² · 2<sup>2k+1</sup> = n² · 2<sup>2k+2</sup> = (n · 2<sup>k+1</sup>)²</code> — chính nó lại là một <b>bình phương hoàn hảo</b> nhờ số mũ của 2 vừa cộng thêm 1 thành mũ chẵn <code>2k + 2</code>!<br/>
      • Do đó <code>P(n) = (n² + 2<sup>2k+1</sup>)² − (n · 2<sup>k+1</sup>)² = (n² − n·2<sup>k+1</sup> + 2<sup>2k+1</sup>)(n² + n·2<sup>k+1</sup> + 2<sup>2k+1</sup>)</code>.<br/>
      • Ngoặc nhỏ viết lại là <code>(n − 2ᵏ)² + 4ᵏ ≥ 0 + 4¹ = 4 &gt; 1</code> (với mọi <code>k ≥ 1</code>), nên <code>P(n)</code> luôn phân tích thành tích hai số nguyên <code>≥ 4</code> (hợp số). Vậy có đúng <b><code>1</code></b> giá trị của <code>n</code>!</p>
    `
  });

  upgradeExam('412-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Thể thức Tiếp sức ARML Relay &amp; Ba hằng đẳng thức móc xích:</b><br/>
      • Ở vòng thi <b>ARML Relay</b> nổi tiếng của học sinh Mỹ, một đội 3 bạn ngồi thành hàng dọc: Bạn #1 giải xong ghi con số <code>T₁</code> vào giấy chuyền ra sau cho Bạn #2; Bạn #2 lắp <code>T₁</code> vào đề của mình tính ra <code>T₂</code> rồi chuyền cho Bạn #3 tính đáp số cuối <code>T₃</code> nộp trọng tài!<br/>
      • <i>Bí quyết thi đấu thực chiến:</i> Bạn #2 và Bạn #3 không bao giờ ngồi khoanh tay chờ số! Họ rút gọn biểu thức của mình thành công thức siêu ngắn theo chữ <code>T₁</code> và <code>T₂</code> trước, vừa nhận giấy là nhẩm ra đáp số trong 2 giây!</p>
      <ol>
        <li><b>Móc xích 1 (Căn lồng Ramanujan ở Bàn #1):</b> Hễ thấy tích hai số cách nhau 2 đơn vị cộng thêm 1 (như <code>1 + 24 × 26</code>), hãy đặt số ở giữa <code>25</code> làm tâm: <code>1 + (25 − 1)(25 + 1) = 1 + (25² − 1) = 25²</code> khai căn bay sạch dấu căn!</li>
        <li><b>Móc xích 2 &amp; 3 (Hằng đẳng thức bậc ba &amp; Sophie Germain):</b> Ở Bàn #2, khi tổng ba số <code>a + b + c = 0</code> thì <b><code>a³ + b³ + c³ = 3abc</code></b>; ở Bàn #3, tử số <b><code>T₂⁴ + 4 = (T₂² − 2T₂ + 2)(T₂² + 2T₂ + 2)</code></b> gạch chéo bay sạch mẫu số!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Giải Vị trí #1 — Phá hai lớp căn bằng hằng đẳng thức <code>1 + (m − 1)(m + 1) = m²</code>):</b> Với mọi số <code>m</code>, ta có <code>(m − 1)(m + 1) = m² − 1 ⇒ 1 + (m − 1)(m + 1) = m²</code>.<br/>
      • Lớp căn bên trong (với <code>m = 25</code>): <code>√(1 + 24 × 26) = √(1 + (25 − 1)(25 + 1)) = √(25²) = 25</code>.<br/>
      • Thay <code>25</code> ra lớp căn bên ngoài (với <code>m = 24</code>):</p>
      <div class="math-block">T₁ = √(1 + 23 × 25) = √(1 + (24 − 1)(24 + 1)) = √(24²) = 24</div>
      <p><b>Bước 2 (Giải Vị trí #2 — Chứng minh <code>a³ + b³ + c³ = 3abc</code> khi <code>a + b + c = 0</code> để tìm <code>T₂</code>):</b> Từ giả thiết <code>a + b + c = 0</code>, chuyển <code>c</code> sang vế phải được <code>a + b = −c</code>. Lập phương cả hai vế bằng hằng đẳng thức <code>(a + b)³ = a³ + b³ + 3ab(a + b)</code>:<br/>
      <code>a³ + b³ + 3ab(a + b) = (−c)³ = −c³</code>.<br/>
      Thay <code>a + b = −c</code> vào cụm giữa được <code>a³ + b³ − 3abc = −c³ ⇔ a³ + b³ + c³ = 3abc</code>. Vì <code>abc = T₁ = 24</code> (tồn tại bộ ba số thực, ví dụ chọn <code>c = 6 ⇒ a + b = −6, ab = 4</code> có <code>Δ = 36 − 16 = 20 &gt; 0</code> cho hai số thực <code>−3 ± √5</code>), ta tính được:</p>
      <div class="math-block">T₂ = ${frac('a³ + b³ + c³', '6')} = ${frac('3abc', '6')} = ${frac('T₁', '2')} = ${frac('24', '2')} = 12</div>
      <p><b>Bước 3 (Giải Vị trí #3 — Phân tích Sophie Germain <code>T₂⁴ + 4</code> khử mẫu tìm <code>T₃</code>):</b> Xét tử số <code>T₂⁴ + 4</code> bằng cách thêm bớt <code>4T₂²</code>: <code>T₂⁴ + 4 = (T₂⁴ + 4T₂² + 4) − 4T₂² = (T₂² + 2)² − (2T₂)² = (T₂² − 2T₂ + 2)(T₂² + 2T₂ + 2)</code>. Vì mẫu số <code>T₂² − 2T₂ + 2 = (T₂ − 1)² + 1 ≥ 1 &gt; 0</code> luôn khác 0, giản ước cả tử và mẫu cho <code>(T₂² − 2T₂ + 2)</code> rồi thay <code>T₂ = 12</code>:</p>
      <div class="math-block">T₃ = T₂² + 2T₂ + 2 = (T₂ + 1)² + 1 = (12 + 1)² + 1 = 13² + 1 = 169 + 1 = 170</div>
      <p><b>Bước 4 (Thử lại trực tiếp bằng số học &amp; Kết luận):</b> Kiểm tra Bàn #1: <code>24 × 26 + 1 = 625 = 25²</code>, <code>23 × 25 + 1 = 576 = 24²</code> ✓; kiểm tra Bàn #3: tử số <code>12⁴ + 4 = 20736 + 4 = 20740</code>, mẫu số <code>144 − 24 + 2 = 122</code>, chia trực tiếp <code>20740 ÷ 122 = 170</code> ✓! Vậy đáp số chốt đích là <b><code>T₃ = 170</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tuyệt chiêu Chọn Bộ Số Thực Đặc Biệt ở Bàn #2 &amp; Chia Đa thức Trực tiếp ở Bàn #3):</b><br/>
      • <b>Ở Vị trí #1:</b> Nhẩm trực tiếp <code>24 × 26 = 624 ⇒ √(1 + 624) = √625 = 25</code>; rồi <code>23 × 25 = 575 ⇒ √(1 + 575) = √576 = 24 ⇒ T₁ = 24</code>.<br/>
      • <b>Ở Vị trí #2 (Chọn bộ số thực đối xứng <code>a = b = −t, c = 2t</code>):</b> Đề cho <code>a, b, c</code> là ba số thực bất kỳ thỏa <code>a + b + c = 0</code> và <code>abc = 24</code>. Chọn ngay <code>a = −t, b = −t, c = 2t</code> (hiển nhiên tổng bằng <code>−t − t + 2t = 0</code>!). Từ tích <code>(−t)(−t)(2t) = 2t³ = 24 ⇒ t³ = 12</code> (với <code>t = ∛12</code> là một số thực duy nhất hoàn toàn tồn tại!). Khi đó không cần nhớ hằng đẳng thức Gauss, thay thẳng:<br/>
      <code>a³ + b³ + c³ = (−t)³ + (−t)³ + (2t)³ = −t³ − t³ + 8t³ = 6t³ = 6 × 12 = 72 ⇒ T₂ = 72 ÷ 6 = 12</code>!<br/>
      • <b>Ở Vị trí #3 (Tính số học trực tiếp tại <code>T₂ = 12</code>):</b> Ta có <code>12² = 144 ⇒ 12⁴ = 144² = 20736</code>. Tử số bằng <code>20736 + 4 = 20740</code>; mẫu số bằng <code>144 − 2(12) + 2 = 122</code>. Thực hiện phép chia: <code>20740 ÷ 122 = <b>170</b></code>!</p>
    `
  });

  upgradeExam('412-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Phần nguyên <code>⌊S⌋</code> &amp; Phép trục căn thức tạo hiệu khử dây chuyền:</b><br/>
      • <b>Phần nguyên <code>⌊S⌋</code></b> là số nguyên lớn nhất không vượt quá <code>S</code> (hiểu nôm na là phần đứng trước dấu phẩy thập phân của số dương <code>S</code>: nếu bạn kẹp được <b><code>18 &lt; S &lt; 19</code></b> thì <code>S = 18,...</code> nên chắc chắn 100% <code>⌊S⌋ = 18</code>!).<br/>
      • <b>Hiệu hai căn bậc hai liên tiếp:</b> Nhớ hằng đẳng thức <code>(√(k + 1) + √k)(√(k + 1) − √k) = (k + 1) − k = 1</code>, nên chia sang ta có: <b><code>1 / (√(k + 1) + √k) = √(k + 1) − √k</code></b>!</p>
      <ol>
        <li><b>Làm sao biến mỗi phân số <code>1/√k</code> lẻ loi thành hiệu hai căn liên tiếp để chúng tự trừ khử nhau?</b> Phân số <code>1/√k</code> chỉ có <b>một</b> căn dưới mẫu, còn công thức liên hợp cần tổng <b>hai</b> căn dưới mẫu! Rất dễ: nhân cả tử và mẫu với <code>2</code> thành <b><code>2 / (√k + √k)</code></b>, rồi thay bớt một chữ <code>√k</code> dưới mẫu bằng <code>√(k + 1)</code> (để chặn dưới) hoặc bằng <code>√(k − 1)</code> (để chặn trên)!</li>
        <li><b>Bí quyết vàng tránh bẫy khoảng kẹp quá rộng:</b> Khi chặn trên, nếu bạn dùng luôn công thức từ <code>k = 1</code> sẽ ra <code>S &lt; 20</code> (từ 18 đến 20 vướng số 19 ở giữa nên chưa biết phần nguyên là 18 hay 19!). Chỉ cần <b>giữ nguyên số hạng đầu tiên <code>1/√1 = 1</code></b> và kẹp từ <code>k = 2</code> đến <code>100</code>, cận trên lập tức co gọn từ <code>20</code> xuống đúng <b><code>19</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập cặp bất đẳng thức kẹp từng số hạng <code>1/√k</code> từ hai phía):</b> Với mọi số nguyên dương <code>k</code>, nhân cả tử và mẫu của <code>1/√k</code> với <code>2</code> được <code>2 / (√k + √k)</code>:<br/>
      • <i>Chặn dưới (đúng với mọi <code>k ≥ 1</code>):</i> Vì <code>√(k + 1) &gt; √k</code> nên mẫu số <code>√(k + 1) + √k &gt; √k + √k</code> (mẫu lớn hơn thì phân số dương nhỏ hơn), nhân lượng liên hợp <code>√(k + 1) − √k</code> lên tử và mẫu:</p>
      <div class="math-block">${frac('1', '√k')} = ${frac('2', '√k + √k')} &gt; ${frac('2', '√(k + 1) + √k')} = ${frac('2(√(k + 1) − √k)', '(k + 1) − k')} = 2(√(k + 1) − √k)</div>
      <p>• <i>Chặn trên (đúng với mọi <code>k ≥ 2</code>):</i> Vì <code>√(k − 1) &lt; √k</code> nên mẫu số <code>√k + √(k − 1) &lt; √k + √k</code> (mẫu nhỏ hơn thì phân số dương lớn hơn):</p>
      <div class="math-block">${frac('1', '√k')} = ${frac('2', '√k + √k')} &lt; ${frac('2', '√k + √(k − 1)')} = ${frac('2(√k − √(k − 1))', 'k − (k − 1)')} = 2(√k − √(k − 1))</div>
      <p><b>Bước 2 (Cộng khử dây chuyền từ <code>k = 1</code> đến <code>100</code> để chứng minh <code>S &gt; 18</code>):</b> Áp dụng bất đẳng thức chặn dưới cho toàn bộ <code>100</code> số hạng <code>k = 1, 2, ..., 100</code>:<br/>
      <code>S &gt; 2[(√2 − √1) + (√3 − √2) + (√4 − √3) + ··· + (√101 − √100)]</code>.<br/>
      Các cặp <code>+√2 − √2</code>, <code>+√3 − √3</code>, ..., <code>+√100 − √100</code> triệt tiêu hết, chỉ còn lại <code>S &gt; 2(√101 − √1) = 2(√101 − 1)</code>. Vì <code>√101 &gt; √100 = 10</code> nên <code>S &gt; 2(10 − 1) = 18</code>.</p>
      <p><b>Bước 3 (Tách riêng số hạng đầu <code>1/√1 = 1</code> và cộng chặn trên từ <code>k = 2</code> đến <code>100</code> để chứng minh <code>S &lt; 19</code>):</b> Giữ nguyên số hạng đầu bằng <code>1</code> và áp dụng bất đẳng thức chặn trên cho 99 số hạng <code>k = 2, 3, ..., 100</code>:<br/>
      <code>S = 1 + (1/√2 + 1/√3 + ··· + 1/√100) &lt; 1 + 2[(√2 − √1) + (√3 − √2) + ··· + (√100 − √99)]</code>.<br/>
      Tất cả các căn từ <code>√2</code> đến <code>√99</code> lại triệt tiêu hết, chỉ còn: <code>S &lt; 1 + 2(√100 − √1) = 1 + 2(10 − 1) = 1 + 18 = 19</code>.</p>
      <p><b>Bước 4 (Kiểm chứng ở cỡ nhỏ <code>n = 4</code> &amp; Kết luận):</b> Thử phương pháp trên ở tổng 4 số đầu <code>S₄ = 1 + 1/√2 + 1/√3 + 1/2 ≈ 2.784</code>: công thức cho <code>2(√5 − 1) ≈ 2.47 &lt; S₄ &lt; 1 + 2(√4 − 1) = 3</code> chốt đúng phần nguyên <code>2</code>! Với đề bài, từ <b><code>18 &lt; S &lt; 19</code></b> suy ra phần nguyên của <code>S</code> bằng <b><code>18</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Làm mịn thêm một số hạng <code>k = 2</code> để thấy rõ giá trị thật <code>S ≈ 18.59</code> nằm chính giữa <code>18</code> và <code>19</code>!):</b><br/>
      • Nhiều bạn hỏi: <i>"Nếu muốn ước lượng sát hơn nữa đến tận chữ số thập phân đầu tiên của <code>S</code> mà vẫn chỉ tính tay thì làm thế nào?"</i> Rất đơn giản: hãy tách riêng hẳn <b>2 số hạng đầu tiên</b> là <code>1 + 1/√2 ≈ 1 + 0.707 = 1.707</code>, rồi áp dụng cặp kẹp dây chuyền ở Cách 1 cho đoạn từ <b><code>k = 3</code> đến <code>100</code></b>!<br/>
      • <i>Cận dưới mới từ <code>k = 3..100</code>:</i><br/>
      <code>S &gt; 1 + ${frac('1', '√2')} + 2(√101 − √3) &gt; 1.707 + 2(10.049 − 1.733) = 1.707 + 16.632 = 18.339 &gt; 18</code>.<br/>
      • <i>Cận trên mới từ <code>k = 3..100</code>:</i><br/>
      <code>S &lt; 1 + ${frac('1', '√2')} + 2(√100 − √2) &lt; 1.708 + 2(10 − 1.414) = 1.708 + 17.172 = 18.880 &lt; 19</code>.<br/>
      • Khoảng kẹp co hẹp vào tận <code>18.339 &lt; S &lt; 18.880</code> (giá trị thực tế là <code>18.5896...</code>), khẳng định không chút nghi ngờ phần nguyên <code>⌊S⌋ = <b>18</b></code>!</p>
    `
  });

  /* ==========================================================================
     ĐỢT 4: CHUYÊN ĐỀ 413, 414, 415, 416 (16 ĐỀ: 413-1 .. 416-4)
     ========================================================================== */

  upgradeExam('413-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Kỹ thuật "Biệt thức <code>Δ</code> chặn miền &amp; Chính phương" cho phương trình nghiệm nguyên:</b><br/>
      • Khi gặp phương trình hai ẩn nguyên <code>(x, y)</code> bậc hai không tách ngay được thành tích, ta giữ nguyên một chữ (ví dụ coi <code>y</code> là số đã biết) để xếp lại thành phương trình bậc hai quen thuộc theo ẩn <code>x</code>: <code>Ax² + Bx + C = 0</code>.<br/>
      • Muốn tồn tại nghiệm <b>nguyên</b> <code>x</code>, biệt thức <code>Δ = B² − 4AC</code> phải vượt qua <b>2 cửa ải liên tiếp</b>: (1) <b><code>Δ ≥ 0</code></b> (để có nghiệm thực), và (2) <b><code>Δ</code> phải là một số chính phương <code>k²</code></b> (vì trong công thức nghiệm <code>x = (−B ± √Δ)/(2A)</code>, nếu <code>√Δ</code> lẻ căn vô tỉ thì <code>x</code> không bao giờ là số nguyên được!).</p>
      <ol>
        <li><b>Tại sao phương trình <code>5(x² + xy + y²) = 7(x + 2y)</code> chắc chắn chỉ có vài nghiệm nhỏ?</b> Vì vế trái là bậc hai <code>x² + xy + y²</code> luôn dương và phình to rất nhanh theo bình phương, trong khi vế phải <code>7(x + 2y)</code> chỉ là bậc nhất tăng chậm — vừa quá ngưỡng 3 là vế trái vượt đứt vế phải!</li>
        <li><b>Chìa khóa mở bài toán:</b> Viết thành <code>5x² + (5y − 7)x + (5y² − 14y) = 0</code>, tính <code>Δₓ = −75y² + 210y + 49 ≥ 0</code> sẽ khóa chặt <code>y</code> chỉ còn 3 giá trị <code>{1, 2, 3}</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Khai triển và sắp xếp thành phương trình bậc hai theo ẩn <code>x</code>):</b> Nhân phân phối hai vế của phương trình <code>5(x² + xy + y²) = 7(x + 2y)</code> được <code>5x² + 5xy + 5y² = 7x + 14y</code>. Chuyển tất cả sang vế trái và gom theo lũy thừa giảm dần của <code>x</code> (xem <code>y</code> là tham số):</p>
      <div class="math-block">5x² + (5y − 7)x + (5y² − 14y) = 0</div>
      <p><b>Bước 2 (Tính biệt thức <code>Δₓ</code> và dùng điều kiện <code>Δₓ ≥ 0</code> để chặn miền <code>y</code>):</b> Với các hệ số <code>A = 5</code>, <code>B = 5y − 7</code>, <code>C = 5y² − 14y</code>, ta tính biệt thức <code>Δₓ = B² − 4AC</code>:</p>
      <div class="math-block">Δₓ = (5y − 7)² − 4 × 5 × (5y² − 14y) = (25y² − 70y + 49) − (100y² − 280y) = −75y² + 210y + 49</div>
      <p>Để phương trình có nghiệm thực <code>x</code> thì bắt buộc <code>Δₓ ≥ 0</code>. Xét mọi số nguyên dương <code>y ≥ 4</code>: ta tách <code>−75y² + 210y + 49 = −15y(5y − 14) + 49</code>; vì <code>y ≥ 4</code> nên <code>15y ≥ 60</code> và <code>5y − 14 ≥ 20 − 14 = 6</code>, suy ra <code>Δₓ ≤ −60 × 6 + 49 = −311 &lt; 0</code> (vô nghiệm!). Kết hợp giả thiết <code>y</code> nguyên dương, chỉ còn lại đúng 3 ứng viên: <code>y ∈ {1, 2, 3}</code>.</p>
      <p><b>Bước 3 (Kiểm tra điều kiện <code>Δₓ</code> chính phương và tìm <code>x</code> nguyên dương cho từng <code>y ∈ {1, 2, 3}</code>):</b><br/>
      • Với <code>y = 1</code>: <code>Δₓ = −75(1²) + 210(1) + 49 = 184</code>. Vì <code>13² = 169 &lt; 184 &lt; 196 = 14²</code> nên <code>184</code> không phải số chính phương ⇒ <code>x</code> vô tỉ (<b>Loại</b>).<br/>
      • Với <code>y = 2</code>: <code>Δₓ = −75(2²) + 210(2) + 49 = −300 + 420 + 49 = 169 = 13²</code> (số chính phương!). Thay vào công thức nghiệm của phương trình <code>5x² + 3x − 8 = 0</code>: <code>x = (−3 ± 13) ÷ (2 × 5)</code>, cho hai nghiệm là <code>x = 10/10 = 1</code> (nguyên dương → <b>Nhận cặp <code>(1, 2)</code></b>!) và <code>x = −16/10 = −8/5</code> (loại).<br/>
      • Với <code>y = 3</code>: <code>Δₓ = −75(3²) + 210(3) + 49 = −675 + 630 + 49 = 4 = 2²</code>. Công thức nghiệm cho <code>x = (−(15 − 7) ± 2) ÷ 10 = (−8 ± 2) ÷ 10 ∈ {−6/10, −1}</code> đều là số âm, không nguyên dương (<b>Loại</b>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>(x, y) = (1, 2)</code> vào đề bài: vế trái <code>5(1² + 1×2 + 2²) = 5 × 7 = 35</code>; vế phải <code>7(1 + 2×2) = 7 × 5 = 35</code> (khớp tuyệt đối!). Vậy tổng cần tìm là <code>x + y = 1 + 2 = <b>3</b></code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Đổi vai trò xem <code>x</code> là tham số, giải phương trình bậc hai theo <code>y</code> — Phép tính ngắn kỷ lục 3 dòng!):</b> Nếu bạn tinh mắt sắp xếp phương trình <code>5x² + 5xy + 5y² − 7x − 14y = 0</code> theo ẩn <code>y</code> thay vì ẩn <code>x</code>, một điều kỳ diệu sẽ xảy ra ở hạng tử bậc nhất của biệt thức:</p>
      <div class="math-block">5y² + (5x − 14)y + (5x² − 7x) = 0</div>
      <p><b>Bước 2 (Tính biệt thức <code>Δᵧ</code> — Hạng tử bậc nhất <code>140x</code> tự triệt tiêu hoàn toàn!):</b><br/>
      <code>Δᵧ = (5x − 14)² − 4 × 5 × (5x² − 7x) = (25x² − 140x + 196) − (100x² − 140x) = 196 − 75x²</code>.<br/>
      Điều kiện có nghiệm thực <code>Δᵧ ≥ 0 ⇔ 75x² ≤ 196 ⇔ x² ≤ 196 / 75 ≈ 2.61</code>!</p>
      <p><b>Bước 3 (Chốt nghiệm duy nhất <code>x = 1</code> ngay tức khắc):</b> Vì <code>x</code> là số nguyên dương và <code>x² ≤ 2.61</code> nên chỉ có <b>duy nhất <code>1</code> giá trị <code>x = 1</code></b>! Thay <code>x = 1</code> vào phương trình: <code>5y² − 9y − 2 = 0 ⇔ (y − 2)(5y + 1) = 0</code>, với <code>y</code> nguyên dương cho duy nhất <code>y = 2</code> ⇒ Tổng <code>x + y = 1 + 2 = <b>3</b></code>!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phương pháp Đánh giá Bất đẳng thức trực tiếp tổng <code>x + y</code>):</b> Với mọi số thực <code>x, y</code>, ta luôn có hằng đẳng thức tách tổng – hiệu: <code>4(x² + xy + y²) = 3(x + y)² + (x − y)² ≥ 3(x + y)²</code>, chia 4 được <code>x² + xy + y² ≥ (3/4)(x + y)²</code>.</p>
      <p><b>Bước 2 (Đánh giá vế phải và thu gọn bất phương trình cho <code>x + y</code>):</b> Vì <code>x, y</code> nguyên dương (<code>x ≥ 1</code>) nên vế phải thỏa mãn <code>7(x + 2y) = 14(x + y) − 7x &lt; 14(x + y)</code>. Nối hai vế của phương trình đề bài:</p>
      <div class="math-block">${frac('15', '4')}(x + y)² ≤ 5(x² + xy + y²) = 7(x + 2y) &lt; 14(x + y) &nbsp;⇒&nbsp; x + y &lt; ${frac('56', '15')} ≈ 3.73</div>
      <p><b>Bước 3 (Thử 3 cặp nguyên dương nhỏ nhất):</b> Vì <code>x ≥ 1, y ≥ 1</code> nên <code>2 ≤ x + y ≤ 3</code>, chỉ có 3 cặp <code>(1, 1)</code>, <code>(2, 1)</code>, <code>(1, 2)</code>; thay trực tiếp thấy duy nhất <code>(1, 2)</code> thỏa <code>35 = 35</code> ⇒ <code>x + y = <b>3</b></code>!</p>
    `
  });

  upgradeExam('413-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Phép đổi "Ước số <code>d</code>" sang "Thương số <code>k</code>" &amp; Số chính phương:</b><br/>
      • Khi đề nói <code>d</code> là một <b>ước nguyên dương</b> của <code>3n² = 432</code>, điều đó có nghĩa là khi lấy <code>3n²</code> chia cho <code>d</code> ta được một <b>thương số nguyên dương <code>k ≥ 1</code></b> vừa khít không dư, tức là <b><code>3n² = k · d</code></b> (hay <code>d = 3n² / k</code>).<br/>
      • Thay vì đi liệt kê hết <code>20</code> ước số của <code>432</code> rồi cộng <code>144</code> thử từng cái, phép đặt thương số <code>k</code> làm con số <code>n = 12</code> tự giản ước biến mất, đưa bài toán về phương trình 1 ẩn siêu nhỏ!</p>
      <ol>
        <li><b>Làm sao làm biến mất <code>n²</code> trong <code>n² + d = m²</code>?</b> Nhân cả hai vế với <code>k²</code> được <code>k²n² + k(kd) = (km)²</code>; thay <code>kd = 3n²</code> vào được <code>n²(k² + 3k) = (km)²</code>! Vì cả <code>n²</code> và <code>(km)²</code> đều là bình phương nguyên nên <b><code>k² + 3k</code> bắt buộc phải là một số chính phương <code>t²</code></b>!</li>
        <li><b>Vì sao <code>k² + 3k</code> hầu như không bao giờ chính phương?</b> Vì với mọi <code>k ≥ 2</code>, biểu thức <code>k² + 3k</code> luôn bị <b>kẹp chặt ở khe giữa</b> hai số chính phương liên tiếp <code>(k + 1)² = k² + 2k + 1</code> và <code>(k + 2)² = k² + 4k + 4</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đổi từ ước số <code>d</code> sang thương số nguyên dương <code>k</code> và khử <code>n²</code>):</b> Ta giải tổng quát cho mọi <code>n</code> nguyên dương (ở đây <code>n = 12</code>). Vì <code>d</code> là ước nguyên dương của <code>3n²</code> nên tồn tại số nguyên dương <code>k ≥ 1</code> sao cho <code>k · d = 3n²</code>. Giả sử <code>n² + d</code> là số chính phương, tức <code>n² + d = m²</code> với <code>m ≥ 1</code> nguyên dương. Nhân cả hai vế của đẳng thức này với <code>k²</code> rồi thế <code>k · d = 3n²</code>:</p>
      <div class="math-block">k²n² + k(k · d) = (km)² &nbsp;⇔&nbsp; k²n² + 3kn² = (km)² &nbsp;⇔&nbsp; n²(k² + 3k) = (km)²</div>
      <p>Chia hai vế cho <code>n² &gt; 0</code> được <code>k² + 3k = (km / n)²</code>. Vì vế trái <code>k² + 3k</code> là số nguyên dương nên bình phương của số hữu tỉ dương <code>t = km / n</code> là số nguyên, kéo theo <code>t</code> bắt buộc phải là số nguyên dương (tức <code>km</code> chia hết cho <code>n</code>) và <b><code>k² + 3k = t²</code></b>.</p>
      <p><b>Bước 2 (Kẹp <code>k² + 3k</code> giữa hai bình phương liên tiếp để loại toàn bộ <code>k ≥ 2</code>):</b> Xét hai số chính phương liên tiếp là <code>(k + 1)² = k² + 2k + 1</code> và <code>(k + 2)² = k² + 4k + 4</code>:<br/>
      • Với mọi <code>k ≥ 1</code>: hiệu <code>(k² + 3k) − (k + 1)² = k − 1</code>; khi <b><code>k ≥ 2</code></b> thì <code>k − 1 ≥ 1 &gt; 0 ⇒ k² + 3k &gt; (k + 1)²</code>.<br/>
      • Với mọi <code>k ≥ 1</code>: hiệu <code>(k + 2)² − (k² + 3k) = k + 4 &gt; 0 ⇒ k² + 3k &lt; (k + 2)²</code>.<br/>
      Vậy với mọi số nguyên <b><code>k ≥ 2</code></b>, ta luôn có bất đẳng thức kẹp nghiêm ngặt:</p>
      <div class="math-block">(k + 1)² &lt; k² + 3k &lt; (k + 2)² &nbsp;&nbsp;(vô nghiệm chính phương với mọi k ≥ 2!)</div>
      <p><b>Bước 3 (Kiểm tra giá trị duy nhất <code>k = 1</code> và tính <code>d</code> với <code>n = 12</code>):</b> Chỉ còn lại duy nhất trường hợp <code>k = 1</code> (khi đó <code>k − 1 = 0</code> làm chạm biên dưới: <code>1² + 3 × 1 = 4 = 2²</code> là số chính phương!). Thay <code>k = 1</code> và <code>n = 12</code> vào <code>k · d = 3n²</code>, ta được <code>d = 3 × 12² = 3 × 144 = 432</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Số <code>d = 432</code> là ước nguyên dương của <code>432</code> (<code>432 ÷ 432 = 1</code>), và tổng <code>n² + d = 144 + 432 = 576 = 24²</code> đúng là số chính phương! <i>(Bonus: Đây cũng là lời giải cho đề gốc Chuyên Lam Sơn: nếu <code>d</code> là ước của <code>2n²</code> thì ra <code>k² + 2k</code> bị kẹp <code>k² &lt; k² + 2k &lt; (k + 1)²</code> với mọi <code>k ≥ 1</code> nên vô nghiệm hoàn toàn!).</i> Vậy giá trị duy nhất của <code>d</code> là <b><code>432</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Nhân 4 Hoàn thành bình phương đưa <code>k² + 3k = t²</code> về Hiệu hai bình phương <code>= 9</code>):</b><br/>
      • Giống Bước 1 của Cách 1, đặt <code>3n² = k · d</code> và <code>n² + d = m²</code> (với <code>k, m</code> nguyên dương), nhân hai vế với <code>k²</code> rồi chia cho <code>n²</code> ta thu được <code>k² + 3k = t²</code> (trong đó <code>t = km / n</code> là số nguyên dương).<br/>
      • Để làm mất hệ số lẻ <code>3</code> trước chữ <code>k</code> khi hoàn thành bình phương, ta nhân cả hai vế của <code>k² + 3k = t²</code> với <code>4</code> rồi cộng thêm <code>9</code> vào cả hai vế:<br/>
      <code>4k² + 12k + 9 = 4t² + 9 ⇔ (2k + 3)² − (2t)² = 9 ⇔ (2k + 3 − 2t)(2k + 3 + 2t) = 9</code>.<br/>
      • Vì <code>k ≥ 1</code> và <code>t ≥ 1</code> nguyên dương nên thừa số lớn <code>2k + 3 + 2t ≥ 2 + 3 + 2 = 7</code>, và tích bằng <code>9 &gt; 0</code> nên <code>0 &lt; 2k + 3 − 2t &lt; 2k + 3 + 2t</code>. Số <code>9</code> có các cặp ước dương <code>1 × 9</code> và <code>3 × 3</code>, chỉ có cặp <code>1 × 9</code> thỏa thừa số lớn <code>≥ 7</code>:<br/>
      <code>2k + 3 − 2t = 1</code> và <code>2k + 3 + 2t = 9</code>.<br/>
      • Cộng vế theo vế hai phương trình để khử <code>2t</code>: <code>2(2k + 3) = 10 ⇒ 2k + 3 = 5 ⇒ k = 1</code>.<br/>
      • Thay <code>k = 1</code> với <code>n = 12</code> được ước số duy nhất <code>d = 3 × 12² ÷ 1 = <b>432</b></code>!</p>
    `
  });

  upgradeExam('413-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Tập số nguyên <code>ℤ</code>, Giá trị tuyệt đối <code>|A|</code> &amp; "Nhân tử đồng bậc bậc ba":</b><br/>
      • Khác với "số nguyên dương", đề bài hỏi các cặp <b>số nguyên <code>(x, y)</code></b> — tức bao gồm <b>cả số nguyên âm, số <code>0</code> và số nguyên dương</b> (<code>..., −2, −1, 0, 1, 2, ...</code>)! Khi làm việc với số âm, muốn so sánh độ lớn của tích hai số khác 0 ta phải gắn <b>giá trị tuyệt đối <code>|A| ≥ 0</code></b> (ví dụ <code>u</code> là số nguyên khác <code>0</code> thì <code>|u| ≥ 1</code>).<br/>
      • Ba hạng tử bậc cao nhất <code>x³ − x²y − 4y³</code> đều có bậc 3 (gọi là <b>đồng bậc</b>): nếu thử thay <code>x = 2y</code> thấy <code>(2y)³ − (2y)²y − 4y³ = 8y³ − 4y³ − 4y³ = 0</code>, nghĩa là cụm này chắc chắn chia hết cho nhân tử <b><code>(x − 2y)</code></b>!</p>
      <ol>
        <li><b>Tại sao tách được <code>(x − 2y)(x² + xy + 2y²) = y + 1</code> là bài toán ngã ngũ 90%?</b> Vì vế trái là tích của một số nguyên khác 0 với một bậc hai <b>luôn dương và lớn cỡ <code>(7/4)y²</code></b>, trong khi vế phải <code>y + 1</code> chỉ là bậc nhất bé tí hon!</li>
        <li><b>Lưu ý không bỏ sót trường hợp đặc biệt <code>y + 1 = 0</code>:</b> Trước khi dùng đánh giá <code>|x − 2y| ≥ 1</code>, phải xét riêng trường hợp vế phải bằng <code>0</code> (tức <code>y = −1</code>), vì chính nơi đó ẩn giấu cặp nghiệm âm <code>(−2, −1)</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển các hạng tử bậc ba sang vế trái &amp; phân tích thành nhân tử không bỏ bước):</b> Từ phương trình <code>x³ = 4y³ + x²y + y + 1</code>, chuyển <code>x²y + 4y³</code> sang vế trái được <code>x³ − x²y − 4y³ = y + 1</code>. Tách <code>−x²y = −2x²y + x²y</code> và thêm bớt <code>2xy²</code> để đặt nhân tử chung <code>(x − 2y)</code>:</p>
      <div class="math-block">(x³ − 2x²y) + (x²y − 2xy²) + (2xy² − 4y³) = y + 1 &nbsp;⇔&nbsp; (x − 2y)(x² + xy + 2y²) = y + 1 &nbsp;&nbsp;(1)</div>
      <p><b>Bước 2 (Xét trường hợp vế phải bằng <code>0</code>, tức <code>y + 1 = 0 ⇔ y = −1</code>):</b> Thay <code>y = −1</code> vào <code>(1)</code> ta được <code>(x + 2)(x² − x + 2) = 0</code>. Vì <code>x² − x + 2 = (x − 1/2)² + 7/4 ≥ 7/4 &gt; 0</code> (luôn khác 0 với mọi <code>x</code>) nên bắt buộc <code>x + 2 = 0 ⇔ x = −2</code>. Ta thu được cặp nghiệm nguyên thứ nhất là <b><code>(−2, −1)</code></b>.</p>
      <p><b>Bước 3 (Đánh giá giá trị tuyệt đối chặn chặt <code>y</code> khi <code>y ≠ −1</code>):</b> Khi <code>y ≠ −1</code> thì vế phải <code>y + 1 ≠ 0</code>, nên thừa số nguyên <code>x − 2y</code> cũng phải khác <code>0</code> ⇒ <code>|x − 2y| ≥ 1</code>. Mặt khác, hoàn thành bình phương thừa số bậc hai theo <code>x</code>: <code>x² + xy + 2y² = (x² + xy + y²/4) + (7/4)y² = (x + y/2)² + (7/4)y² ≥ (7/4)y²</code>. Lấy giá trị tuyệt đối hai vế của <code>(1)</code>:</p>
      <div class="math-block">|y + 1| = |x − 2y| · (x² + xy + 2y²) ≥ 1 · ${frac('7', '4')}y² &nbsp;⇔&nbsp; 7y² ≤ 4|y + 1|</div>
      <p>• Nếu <code>y ≥ 2</code>: <code>|y + 1| = y + 1</code>, bất phương trình thành <code>7y² ≤ 4y + 4 ⇔ y(7y − 4) ≤ 4</code>, vô lý vì với <code>y ≥ 2</code> thì <code>y(7y − 4) ≥ 2 × 10 = 20 &gt; 4</code>!<br/>
      • Nếu <code>y ≤ −2</code>: <code>|y + 1| = −y − 1</code>, bất phương trình thành <code>7y² ≤ −4y − 4 ⇔ 6y² + (y + 2)² ≤ 0</code>, vô lý vì <code>6y² ≥ 24 &gt; 0</code>!<br/>
      Do đó khi <code>y ≠ −1</code> chỉ còn lại đúng 2 giá trị nguyên là <code>y = 0</code> và <code>y = 1</code>:<br/>
      &nbsp;&nbsp;– Với <b><code>y = 0</code></b>: thay vào <code>(1)</code> được <code>x³ = 1 ⇔ x = 1</code> ⇒ Thu được cặp nghiệm nguyên thứ hai là <b><code>(1, 0)</code></b>.<br/>
      &nbsp;&nbsp;– Với <b><code>y = 1</code></b>: thay vào <code>(1)</code> được <code>(x − 2)(x² + x + 2) = 2</code>. Vì <code>x² + x + 2 = (x + 1/2)² + 7/4 ≥ 2</code> với mọi <code>x</code> nguyên và vế phải <code>= 2 &gt; 0</code>, nên bắt buộc <code>x² + x + 2 = 2</code> và <code>x − 2 = 1</code>; nhưng <code>x − 2 = 1 ⇒ x = 3</code> làm <code>3² + 3 + 2 = 14 ≠ 2</code> (mâu thuẫn → Loại!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>(1, 0)</code>: <code>1³ = 0 + 0 + 0 + 1</code> ✓; thay <code>(−2, −1)</code>: <code>(−2)³ = −8</code> và <code>4(−1)³ + (−2)²(−1) + (−1) + 1 = −4 − 4 − 1 + 1 = −8</code> ✓. Vậy phương trình có tất cả <b><code>2</code></b> cặp nghiệm nguyên.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đặt Độ lệch nguyên <code>d = x − 2y</code> rồi dùng Biệt thức <code>Δᵧ</code> khóa cứng toàn mặt phẳng):</b><br/>
      • Từ dạng phân tích <code>(x − 2y)(x² + xy + 2y²) = y + 1</code>, đặt số nguyên <code>d = x − 2y ⇔ x = 2y + d</code>. Thay <code>x = 2y + d</code> vào ngoặc bậc hai:<br/>
      <code>(2y + d)² + y(2y + d) + 2y² = (4y² + 4dy + d²) + (2y² + dy) + 2y² = 8y² + 5dy + d²</code>.<br/>
      Phương trình biến thành phương trình bậc hai theo ẩn <code>y</code>: <code>8d · y² + (5d² − 1)y + (d³ − 1) = 0</code>.<br/>
      • <b>Nếu <code>d = 0</code>:</b> Phương trình suy biến thành <code>−y − 1 = 0 ⇒ y = −1 ⇒ x = 2(−1) + 0 = −2</code> (nhận cặp <code>(−2, −1)</code>).<br/>
      • <b>Nếu <code>d = 1</code>:</b> Phương trình trở thành <code>8y² + 4y + 0 = 0 ⇔ 4y(2y + 1) = 0</code>; vì <code>y</code> nguyên nên <code>y = 0 ⇒ x = 2(0) + 1 = 1</code> (nhận cặp <code>(1, 0)</code>).<br/>
      • <b>Nếu <code>d ≠ 0</code> và <code>d ≠ 1</code> (tức <code>d ≤ −1</code> hoặc <code>d ≥ 2</code>):</b> Tính biệt thức bậc hai theo <code>y</code>:<br/>
      <code>Δᵧ = (5d² − 1)² − 4(8d)(d³ − 1) = (25d⁴ − 10d² + 1) − (32d⁴ − 32d) = −7d⁴ − 10d² + 32d + 1</code>.<br/>
      &nbsp;&nbsp;– Với mọi <code>d ≤ −1</code>: <code>32d ≤ −32</code> nên <code>Δᵧ ≤ −7 − 10 − 32 + 1 = −48 &lt; 0</code> (vô nghiệm!).<br/>
      &nbsp;&nbsp;– Với <code>d = 2</code>: <code>Δᵧ = −7(16) − 10(4) + 64 + 1 = −112 − 40 + 65 = −87 &lt; 0</code>; và với mọi <code>d ≥ 3</code> thì <code>7d⁴ = 7d³ · d ≥ 189d &gt; 32d + 1 ⇒ Δᵧ &lt; 0</code> (vô nghiệm!).<br/>
      • Vậy phương trình có đúng <b><code>2</code></b> cặp nghiệm nguyên là <code>(−2, −1)</code> và <code>(1, 0)</code>!</p>
    `
  });

  upgradeExam('413-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Nguyên lý Kẹp giữa hai Lập phương liên tiếp" trên toàn tập <code>ℤ</code>:</b><br/>
      • Ở bài kẹp bình phương <code>A² &lt; y² &lt; (A + 1)²</code>, ta phải cẩn thận khi <code>A</code> là số âm (vì bình phương làm mất dấu âm: <code>(−3)² = 9 &gt; 4 = (−2)²</code>).<br/>
      • Ngược lại, phép <b>lập phương (mũ 3)</b> giữ nguyên dấu và thứ tự lớn bé trên <b>toàn bộ trục số (cả âm, 0 lẫn dương)</b>: <code>a³ &lt; b³ ⇔ a &lt; b</code> luôn đúng với mọi <code>a, b</code>! Nên hễ với hai số nguyên <code>x, y</code> mà bạn kẹp được <b><code>x³ &lt; y³ &lt; (x + 1)³</code></b>, bạn suy ra ngay <code>x &lt; y &lt; x + 1</code> — vô nghiệm nguyên ngay lập tức mà không cần chia trường hợp <code>x</code> âm hay dương!</p>
      <ol>
        <li><b>Tại sao đem so sánh <code>y³ = x³ + 2x² + 3x + 2</code> với <code>x³</code> và <code>(x + 1)³</code>?</b> Vì lập phương liền sau <code>x³</code> là <code>(x + 1)³ = x³ + 3x² + 3x + 1</code> có phần đuôi bậc hai <code>3x² + 3x + 1</code> gần sát với <code>2x² + 3x + 2</code> của đề bài!</li>
        <li><b>Hiệu số kỳ diệu mở toang đáp số:</b> Lấy <code>y³ − x³</code> được <code>2x² + 3x + 2</code> <b>luôn dương với mọi <code>x</code></b>; còn lấy <code>(x + 1)³ − y³</code> thì cả <code>x³</code> lẫn <code>3x</code> đều tự triệt tiêu sạch sẽ, chỉ còn lại đúng <b><code>x² − 1</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh chặn dưới <code>y³ &gt; x³</code> đúng với mọi số nguyên <code>x ∈ ℤ</code>, kể cả số âm):</b> Xét hiệu giữa vế phải <code>y³</code> và <code>x³</code> rồi biến đổi về bình phương cộng số dương (bằng cách nhân với 8 hoặc tách bình phương trực tiếp):</p>
      <div class="math-block">y³ − x³ = 2x² + 3x + 2 = 2(x² + ${frac('3', '2')}x + ${frac('9', '16')}) + 2 − ${frac('9', '8')} = 2(x + ${frac('3', '4')})² + ${frac('7', '8')} &gt; 0 &nbsp;&nbsp;(với mọi x)</div>
      <p>Vì <code>y³ − x³ &gt; 0</code> với mọi <code>x</code>, nên ta luôn có chặn dưới nghiêm ngặt <b><code>y³ &gt; x³</code></b> trên toàn bộ tập số nguyên <code>ℤ</code>.</p>
      <p><b>Bước 2 (So sánh <code>y³</code> với lập phương liền kề ngay sau <code>(x + 1)³</code>):</b> Khai triển hằng đẳng thức lập phương của một tổng <code>(x + 1)³ = x³ + 3x² + 3x + 1</code>, rồi lấy biểu thức này trừ đi <code>y³ = x³ + 2x² + 3x + 2</code>:</p>
      <div class="math-block">(x + 1)³ − y³ = (x³ + 3x² + 3x + 1) − (x³ + 2x² + 3x + 2) = x² − 1</div>
      <p><b>Bước 3 (Biện luận kẹp loại toàn bộ <code>|x| ≥ 2</code> và giải trên 3 số nguyên <code>x ∈ {−1, 0, 1}</code>):</b><br/>
      • Với mọi số nguyên <code>x</code> thỏa mãn <b><code>|x| ≥ 2</code></b> (tức <code>x ∈ {..., −3, −2}</code> hoặc <code>x ∈ {2, 3, ...}</code>): ta luôn có <code>x² ≥ 4 ⇒ x² − 1 ≥ 3 &gt; 0 ⇒ y³ &lt; (x + 1)³</code>. Ghép với Bước 1 thu được <code>x³ &lt; y³ &lt; (x + 1)³ ⇔ x &lt; y &lt; x + 1</code>. Vì giữa hai số nguyên liên tiếp <code>x</code> và <code>x + 1</code> không có số nguyên nào, mọi <code>|x| ≥ 2</code> đều <b>vô nghiệm</b>!<br/>
      • Chỉ còn đúng 3 giá trị nguyên <code>x ∈ {−1, 0, 1}</code> để kiểm tra trực tiếp:<br/>
      &nbsp;&nbsp;– Với <b><code>x = −1</code></b>: <code>y³ = (−1)³ + 2(−1)² + 3(−1) + 2 = −1 + 2 − 3 + 2 = 0 = 0³ ⇒ y = 0</code> (nhận cặp <b><code>(−1, 0)</code></b>!).<br/>
      &nbsp;&nbsp;– Với <code>x = 0</code>: <code>y³ = 0 + 0 + 0 + 2 = 2</code> (<code>1³ = 1 &lt; 2 &lt; 8 = 2³</code>, không có <code>y</code> nguyên → Loại).<br/>
      &nbsp;&nbsp;– Với <b><code>x = 1</code></b>: <code>y³ = 1³ + 2(1²) + 3(1) + 2 = 1 + 2 + 3 + 2 = 8 = 2³ ⇒ y = 2</code> (nhận cặp <b><code>(1, 2)</code></b>!).</p>
      <p><b>Bước 4 (Tính tổng các giá trị của <code>y</code> &amp; Kết luận):</b> Phương trình có đúng hai cặp nghiệm nguyên là <code>(−1, 0)</code> và <code>(1, 2)</code> (thử lại: <code>0 = 0</code> ✓ và <code>8 = 8</code> ✓). Tổng tất cả các giá trị của <code>y</code> là <code>0 + 2 = <b>2</b></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Rút thẳng bất phương trình <code>x² − 1 ≤ 0</code> bằng tính rời rạc của số nguyên — Gọn gàng tuyệt đối!):</b><br/>
      • Ở Bước 1 ta đã chứng minh với mọi số thực <code>x</code>: <code>y³ − x³ = 2(x + 3/4)² + 7/8 &gt; 0 ⇒ y³ &gt; x³ ⇔ y &gt; x</code>.<br/>
      • Hãy dùng tính chất sắc bén nhất của hai số nguyên: vì cả <code>x</code> và <code>y</code> đều là các <b>số nguyên</b>, từ bất đẳng thức nghiêm ngặt <code>y &gt; x</code> suy ra ngay <code>y</code> phải lớn hơn <code>x</code> ít nhất 1 đơn vị, tức là <b><code>y ≥ x + 1</code></b>!<br/>
      • Lập phương hai vế của <code>y ≥ x + 1</code> được <code>y³ ≥ (x + 1)³ ⇔ (x + 1)³ − y³ ≤ 0</code>.<br/>
      • Thay biểu thức hiệu vừa khai triển <code>(x + 1)³ − y³ = x² − 1</code> vào bất phương trình trên:<br/>
      <code>x² − 1 ≤ 0 ⇔ x² ≤ 1</code>. Với <code>x ∈ ℤ</code> suy ra ngay <code>x ∈ {−1, 0, 1}</code>!<br/>
      • Hơn nữa, dấu bằng <code>y = x + 1</code> xảy ra chính xác khi <code>x² − 1 = 0 ⇔ x = −1</code> (cho <code>y = −1 + 1 = 0</code>) và <code>x = 1</code> (cho <code>y = 1 + 1 = 2</code>); còn khi <code>x = 0</code> thì <code>y³ = 2</code> vô nghiệm! Tổng các giá trị của <code>y</code> bằng <code>0 + 2 = <b>2</b></code>!</p>
    `
  });

  upgradeExam('414-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Dãy Fibonacci chuẩn &amp; "Biểu diễn Zeckendorf" (như đổi tiền không kề mệnh giá):</b><br/>
      • Dãy Fibonacci ở đề bài bắt đầu từ <code>F₁ = 1, F₂ = 2</code> rồi cứ cộng hai số liền trước ra số tiếp theo: <code>1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144...</code><br/>
      • Hãy tưởng tượng bạn có các tờ tiền mệnh giá đúng bằng dãy số trên (mỗi mệnh giá chỉ có <code>1</code> tờ) để ghép thành tổng <code>100</code> đồng, nhưng có một luật cấm thú vị: <b>cấm chọn hai tờ tiền đứng sát cạnh nhau trong dãy</b> (ví dụ cấm chọn cả <code>5</code> lẫn <code>8</code>, vì <code>5 + 8</code> chính là tờ <code>13</code> rồi!).</p>
      <ol>
        <li><b>Làm sao tìm ra cách tách số <code>100</code> ngay trong 10 giây?</b> Cứ dùng quy tắc <b>Tham lam bốc tờ lớn nhất không vượt quá số tiền còn lại</b>: <code>100</code> bốc tờ lớn nhất <code>89 = F₁₀</code> (dư <code>11</code>) → <code>11</code> bốc tờ lớn nhất <code>8 = F₅</code> (dư <code>3</code>) → <code>3</code> chính là <code>3 = F₃</code>!</li>
        <li><b>Nhưng vì sao bài tự luận Waterloo Fryer khẳng định cách viết <code>89 + 8 + 3</code> là DUY NHẤT (không thể có cách chọn thứ hai)?</b> Bí mật nằm ở bổ đề: nếu bạn bỏ qua tờ <code>F₁₀ = 89</code>, thì dù bạn nhặt tối đa các tờ không kề nhau phía dưới (<code>55 + 21 + 8 + 3 + 1</code>), tổng của chúng cũng chỉ đạt tối đa <b><code>88 &lt; 89</code></b> — không tài nào gom đủ <code>100</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Bổ đề Chặn trên giải thích tính duy nhất của Định lý Zeckendorf):</b> Ta chứng minh rằng: tổng của bất kỳ tập con các số Fibonacci <b>không có hai số nào kề nhau</b> chọn từ <code>{F₁, F₂, ..., F<sub>k−1</sub>}</code> luôn nhỏ hơn nghiêm ngặt <code>Fₖ</code> (tối đa chỉ bằng <code>Fₖ − 1</code>). Thật vậy, muốn tổng không kề trong <code>{F₁..F<sub>k−1</sub>}</code> lớn nhất, ta phải lấy số to nhất <code>F<sub>k−1</sub></code> rồi nhảy lùi cách 2 chỉ số liên tiếp; nhờ quy tắc <code>Fₘ = F<sub>m+1</sub> − F<sub>m−1</sub></code>, tổng đó tự khử dây chuyền! Cụ thể tại <code>k = 10</code> (<code>F₁₀ = 89</code>), tổng không kề lớn nhất lấy từ <code>{F₁..F₉}</code> là:</p>
      <div class="math-block">F₉ + F₇ + F₅ + F₃ + F₁ = (F₁₀ − F₈) + (F₈ − F₆) + (F₆ − F₄) + (F₄ − F₂) + F₁ = F₁₀ − F₂ + F₁ = 89 − 2 + 1 = 88 &lt; 89</div>
      <p><b>Bước 2 (Chứng minh biểu diễn của <code>N = 100</code> bắt buộc phải chứa <code>F₁₀ = 89</code>):</b><br/>
      • Vì <code>F₁₁ = 144 &gt; 100</code> và các số hạng đều nguyên dương, nên biểu diễn của <code>100</code> không thể chứa bất kỳ <code>Fₖ</code> nào với <code>k ≥ 11</code>.<br/>
      • Nếu biểu diễn không chứa <code>F₁₀ = 89</code>, mọi số hạng đều thuộc <code>{F₁..F₉}</code> và đôi một không kề nhau, nên theo Bước 1 tổng của chúng tối đa chỉ đạt <code>88 &lt; 100</code> (mâu thuẫn!). Vậy số hạng lớn nhất <b>bắt buộc duy nhất là <code>F₁₀ = 89</code></b> (đồng thời cấm dùng <code>F₉ = 55</code>). Phần còn lại cần biểu diễn từ <code>{F₁..F₈}</code> là <code>100 − 89 = 11</code>.</p>
      <p><b>Bước 3 (Xác định duy nhất các số hạng tiếp theo cho phần dư <code>11</code>):</b><br/>
      • Với số <code>11</code>: vì <code>F₆ = 13 &gt; 11</code> nên chỉ xét trong <code>{F₁..F₅}</code>. Nếu không dùng <code>F₅ = 8</code>, tổng không kề lớn nhất lấy từ <code>{F₁..F₄}</code> chỉ là <code>F₄ + F₂ = 5 + 2 = 7 &lt; 11</code>! Vậy số hạng thứ hai <b>bắt buộc duy nhất là <code>F₅ = 8</code></b> (cấm dùng <code>F₄ = 5</code>), phần dư còn lại là <code>11 − 8 = 3</code>.<br/>
      • Với số <code>3</code> (xét trong <code>{F₁, F₂, F₃}</code>): nếu không dùng <code>F₃ = 3</code> thì từ hai số kề nhau <code>{F₁ = 1, F₂ = 2}</code> chỉ được chọn tối đa 1 số nên tổng <code>≤ 2 &lt; 3</code>! Vậy số hạng cuối cùng <b>bắt buộc là <code>F₃ = 3</code></b>.</p>
      <div class="math-block">100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃ &nbsp;&nbsp;(biểu diễn Zeckendorf duy nhất)</div>
      <p><b>Bước 4 (Kiểm tra khoảng cách chỉ số &amp; Kết luận):</b> Ba chỉ số là <code>i₁ = 10, i₂ = 5, i₃ = 3</code> thỏa mãn <code>10 − 5 = 5 ≥ 2</code> và <code>5 − 3 = 2 ≥ 2</code> (không có hai số nào kề nhau) và <code>89 + 8 + 3 = 100</code> (khớp 100%!). Tổng các chỉ số là <code>10 + 5 + 3 = <b>18</b></code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Góc nhìn "Phép cộng có nhớ trên bàn tính Fibonacci" — Xuất phát từ tổng bất kỳ đều hội tụ về cùng 1 kết quả!):</b> Giả sử ban đầu bạn chưa biết thuật toán tham lam mà tách đại <code>100</code> thành hai nửa <code>50 + 50 = (34 + 13 + 3) + (34 + 13 + 3)</code>, bạn vẫn biến đổi về dạng chuẩn Zeckendorf nhờ hai quy tắc bảo toàn tổng: (1) <i>Gộp hai số kề nhau:</i> <code>Fₖ + F<sub>k+1</sub> = F<sub>k+2</sub></code>; (2) <i>Khử hai số trùng nhau:</i> <code>2 · Fₖ = Fₖ + (F<sub>k−1</sub> + F<sub>k−2</sub>) = (Fₖ + F<sub>k−1</sub>) + F<sub>k−2</sub> = F<sub>k+1</sub> + F<sub>k−2</sub></code> (với <code>2 · F₂ = 4 = 3 + 1 = F₃ + F₁</code>).</p>
      <p><b>Bước 2 (Thực hành khử trùng &amp; gộp kề cho <code>100</code>):</b><br/>
      • Khử cặp trùng <code>34 + 34 = 2 · F₈ = F₉ + F₆ = 55 + 13</code> → tổng thành <code>55 + 13 + 13 + 13 + 3 + 3</code>.<br/>
      • Khử cặp trùng <code>13 + 13 = 2 · F₆ = F₇ + F₄ = 21 + 5</code> → tổng thành <code>55 + 21 + 13 + 5 + (3 + 3)</code>.<br/>
      • Gộp kề <code>21 + 13 = 34</code> rồi gộp tiếp <code>55 + 34 = 89 = F₁₀</code>; bên đuôi thay <code>3 + 3 = 2 · F₃ = F₄ + F₁ = 5 + 1</code> → tổng thành <code>89 + (5 + 5) + 1</code>; thay <code>5 + 5 = 2 · F₄ = F₅ + F₂ = 8 + 2</code> rồi gộp <code>2 + 1 = 3 = F₃</code>!</p>
      <div class="math-block">Dừng tại trạng thái bất biến không còn số trùng hay kề: &nbsp; 100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃ &nbsp;⇒&nbsp; 10 + 5 + 3 = <b>18</b></div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Ứng dụng thực tế trong Khoa học Máy tính — Hệ đếm Nhị phân Fibonacci cấm <code>"11"</code>):</b> Viết bảng 10 trọng số Fibonacci giảm dần từ <code>F₁₀</code> xuống <code>F₁</code> là <code>(89, 55, 34, 21, 13, 8, 5, 3, 2, 1)</code>. Mỗi số nguyên dương <code>N &lt; 144</code> tương ứng với một dãy 10 bit <code>0/1</code> (bật bit <code>1</code> nếu chọn số Fibonacci đó, bit <code>0</code> nếu không chọn) không chứa cụm <code>"11"</code>!</p>
      <p><b>Bước 2 (Chuyển đổi <code>N = 100</code> sang mã Fibonacci từng cột từ trái sang phải):</b><br/>
      • Cột <code>F₁₀ = 89 ≤ 100</code> → bật bit <b><code>1</code></b> tại chỉ số <b><code>10</code></b> (còn <code>11</code>); các cột <code>55, 34, 21, 13 &gt; 11</code> → ghi bit <code>0, 0, 0, 0</code>.<br/>
      • Cột <code>F₅ = 8 ≤ 11</code> → bật bit <b><code>1</code></b> tại chỉ số <b><code>5</code></b> (còn <code>3</code>); cột <code>F₄ = 5 &gt; 3</code> → ghi bit <code>0</code>.<br/>
      • Cột <code>F₃ = 3 ≤ 3</code> → bật bit <b><code>1</code></b> tại chỉ số <b><code>3</code></b> (còn <code>0</code>); hai cột cuối <code>2, 1</code> → ghi bit <code>0, 0</code>.</p>
      <div class="math-block">Mã Zeckendorf của 100: &nbsp; (1000010100)<sub>Fib</sub> &nbsp;⇒&nbsp; Tổng các vị trí bật bit 1 là 10 + 5 + 3 = <b>18</b></div>
      <p><i>Ý nghĩa nén dữ liệu:</i> Vì trong mã Zeckendorf không bao giờ có hai chữ số <code>1</code> đứng liền nhau, các phần mềm nén file chỉ cần viết thêm một số <code>1</code> đánh dấu kết thúc từ mã (tạo cặp <code>"11"</code> duy nhất đóng vai trò dấu cách tự động giữa các con số)!</p>
    `
  });

  upgradeExam('414-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hình ảnh "Sợi dây cắt vạch gạch lát sàn" &amp; Ước chung lớn nhất <code>ƯCLN</code>:</b><br/>
      • Sàn nhà <code>24 × 18</code> trên hệ trục tọa độ là khung <code>0 ≤ x ≤ 24</code> và <code>0 ≤ y ≤ 18</code>, được chia thành các ô vuông <code>1 × 1</code> bởi <code>23</code> đường mạch vữa kẻ dọc ở giữa (<code>x = 1, 2, ..., 23</code>) và <code>17</code> đường mạch vữa kẻ ngang ở giữa (<code>y = 1, 2, ..., 17</code>).<br/>
      • <b><code>ƯCLN(24, 18) = 6</code></b> là số nguyên dương lớn nhất mà cả <code>24</code> và <code>18</code> cùng chia hết (<code>24 = 6 × 4</code>, <code>18 = 6 × 3</code>, trong đó <code>4</code> và <code>3</code> không còn ước chung nào lớn hơn 1).</p>
      <ol>
        <li><b>Quy luật đếm ô cực kỳ đời thường:</b> Hãy đi dọc theo sợi dây từ góc xuất phát <code>(0, 0)</code>! Ngay khi vừa rời góc <code>(0, 0)</code>, bạn đang đứng bên trong <b><code>1</code> ô gạch đầu tiên</b>. Sau đó, <b>cứ mỗi lần sợi dây cắt qua một đường mạch vữa để bước sang bên kia, bạn lại bước vào đúng <code>1</code> ô gạch mới</b>!</li>
        <li><b>Khi nào cần cẩn thận không đếm thừa?</b> Khi sợi dây đâm trúng ngay một <b>"ngã tư mạch vữa"</b> (nơi đường dọc <code>x</code> nguyên và đường ngang <code>y</code> nguyên giao nhau)! Ở ngã tư đó, sợi dây cắt qua cả đường dọc lẫn đường ngang <i>cùng một lúc</i> chỉ để chui chéo sang <b>1</b> ô gạch mới (nếu cộng riêng số đường dọc và đường ngang sẽ bị tính đôi ngã tư đó)!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm tất cả các "ngã tư nút lưới" nằm trên sợi dây bằng <code>ƯCLN(24, 18) = 6</code>):</b> Đặt góc dưới-trái là gốc tọa độ <code>(0, 0)</code> và góc trên-phải là <code>(24, 18)</code>. Sợi dây căng thẳng giữa hai góc nằm trên đường thẳng có phương trình:</p>
      <div class="math-block">y = ${frac('18', '24')}x = ${frac('3', '4')}x &nbsp;&nbsp;(với 0 ≤ x ≤ 24)</div>
      <p>Một ngã tư nút lưới nằm ở phần bên trong sàn nhà là điểm có cả <code>x</code> và <code>y</code> đều là số nguyên với <code>0 &lt; x &lt; 24</code>. Vì <code>ƯCLN(3, 4) = 1</code>, muốn <code>y = (3x)/4</code> là số nguyên thì <code>x</code> bắt buộc phải chia hết cho <code>4</code>, tức <code>x ∈ {4, 8, 12, 16, 20}</code>! Điều này cho đúng <b><code>5</code> nút lưới nội bộ</b> là <code>(4, 3), (8, 6), (12, 9), (16, 12), (20, 15)</code>, chia sợi dây thành <b><code>6</code> đoạn chéo bằng nhau</b> — mỗi đoạn chính là đường chéo của một hình chữ nhật con kích thước <code>4 × 3</code>!</p>
      <p><b>Bước 2 (Đếm số viên gạch bị đi xuyên qua trong <code>1</code> khối con <code>4 × 3</code>):</b> Xét khối hình chữ nhật con đầu tiên từ <code>(0, 0)</code> đến <code>(4, 3)</code>:<br/>
      • Bên trong khoảng <code>0 &lt; x &lt; 4</code> không có số nguyên nào chia hết cho 4, nên sợi dây <b>tuyệt đối không đi qua bất kỳ ngã tư nút lưới nào</b> ở giữa khối <code>4 × 3</code>!<br/>
      • Để đi từ <code>x = 0</code> tới <code>x = 4</code>, sợi dây phải cắt qua <code>4 − 1 = 3</code> vạch kẻ dọc nội bộ (<code>x = 1, 2, 3</code>); và để đi từ <code>y = 0</code> tới <code>y = 3</code>, nó phải cắt qua <code>3 − 1 = 2</code> vạch kẻ ngang nội bộ (<code>y = 1, 2</code>). Vì không đi qua ngã tư nào nên <code>3 + 2 = 5</code> giao điểm này hoàn toàn tách rời nhau!<br/>
      • Vừa rời <code>(0, 0)</code> sợi dây vào <code>1</code> viên gạch đầu tiên; sau đó cứ mỗi lần vượt qua 1 trong 5 giao điểm vạch kẻ trên, nó lại tiến vào phần trong của đúng <code>1</code> viên gạch mới ⇒ Trong mỗi khối <code>4 × 3</code>, sợi dây đi xuyên qua <code>1 + 3 + 2 = 6</code> viên gạch.</p>
      <p><b>Bước 3 (Nhân lên cho cả <code>6</code> khối con <code>4 × 3</code> rời nhau):</b> Sáu khối hình chữ nhật con <code>4 × 3</code> nối đuôi nhau tại các góc <code>(4, 3), (8, 6), ..., (20, 15)</code> chứa các viên gạch hoàn toàn phân biệt nhau:</p>
      <div class="math-block">Tổng số viên gạch bị xuyên qua = 6 × (4 + 3 − 1) = 6 × 6 = 36 (viên gạch)</div>
      <p><b>Bước 4 (Kiểm chứng bằng công thức tổng quát ở cỡ nhỏ &amp; Kết luận):</b> Công thức tổng quát cho bảng <code>m × n</code> là <code>m + n − ƯCLN(m, n)</code>; thử ở bảng <code>2 × 2</code> cho <code>2 + 2 − 2 = 2</code> ô chéo (đúng!), thử ở bảng <code>4 × 3</code> vẽ hình đếm tay thấy đi qua đúng 6 ô <code>(1,1) → (2,1) → (2,2) → (3,2) → (3,3) → (4,3)</code> (đúng 100%!), và với <code>24 × 18</code> cho <code>24 + 18 − 6 = 36</code>. Vậy sợi dây đi xuyên qua <b><code>36</code></b> viên gạch.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đếm Trực tiếp một mạch trên cả bảng lớn <code>24 × 18</code> bằng Bao hàm – Loại trừ):</b><br/>
      • Không cần cắt bảng thành 6 khối nhỏ, ta đi một mạch từ <code>(0, 0)</code> tới <code>(24, 18)</code> trên toàn sàn nhà:<br/>
      &nbsp;&nbsp;– Xuất phát khỏi góc <code>(0, 0)</code>, sợi dây nằm trong <b><code>1</code></b> viên gạch đầu tiên.<br/>
      &nbsp;&nbsp;– Trên suốt hành trình ngang từ <code>0</code> đến <code>24</code>, nó cắt qua <code>24 − 1 = 23</code> đường mạch dọc nội bộ (<code>x = 1..23</code>).<br/>
      &nbsp;&nbsp;– Trên suốt hành trình cao từ <code>0</code> đến <code>18</code>, nó cắt qua <code>18 − 1 = 17</code> đường mạch ngang nội bộ (<code>y = 1..17</code>).<br/>
      • Có bao nhiêu lần đường cắt dọc và đường cắt ngang trùng vào cùng một điểm (ngã tư nội bộ)? Trên phương trình <code>3x = 4y</code> với <code>1 ≤ x ≤ 23</code>, các nghiệm nguyên xảy ra tại <code>x = 4, 8, 12, 16, 20</code> — có đúng <code>ƯCLN(24, 18) − 1 = 6 − 1 = 5</code> ngã tư nội bộ!<br/>
      • Tổng số điểm rời rạc trên sợi dây mà nó bước sang một viên gạch mới bằng tổng số lần cắt vạch dọc cộng số lần cắt vạch ngang <b>trừ đi 5 ngã tư bị tính hai lần</b>: <code>23 + 17 − 5 = 35</code> lần chuyển sang viên gạch mới!<br/>
      • Cộng với <code>1</code> viên gạch xuất phát ban đầu: <code>1 + 35 = <b>36 viên gạch</b></code>!</p>
    `
  });

  upgradeExam('414-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Dãy phân số Ai Cập Sylvester &amp; Phép tách hiệu phân số Lớp 6:</b><br/>
      • Người Ai Cập cổ đại rất thích viết mọi phân số thành tổng các phân số có tử số bằng <code>1</code> (như <code>1/2 + 1/3 + 1/7 + 1/43</code>). Nếu bạn cố quy đồng mẫu số trực tiếp cả 4 phân số này từ đầu sẽ phải nhân chia những con số hàng nghìn khá mệt!<br/>
      • Hãy nhớ lại phép trừ hai phân số quen thuộc từ Lớp 6: với mọi số <code>a &gt; 1</code>, ta luôn có <b><code>1/(a − 1) − 1/a = [a − (a − 1)] / [a(a − 1)] = 1 / [a(a − 1)]</code></b>!</p>
      <ol>
        <li><b>Dấu hiệu mở khóa nằm ngay trên công thức truy hồi <code>u<sub>k+1</sub> = uₖ² − uₖ + 1</code>:</b> Chỉ cần chuyển con số <code>+1</code> sang vế trái, vế phải lập tức xuất hiện tích <code>a(a − 1)</code>: <b><code>u<sub>k+1</sub> − 1 = uₖ² − uₖ = uₖ(uₖ − 1)</code></b>!</li>
        <li><b>Biến hóa thành tổng khử dây chuyền domino:</b> Lấy nghịch đảo <code>1 / (u<sub>k+1</sub> − 1) = 1 / [uₖ(uₖ − 1)] = 1/(uₖ − 1) − 1/uₖ</code>, chuyển vế rút ra được ngay <b><code>1/uₖ = 1/(uₖ − 1) − 1/(u<sub>k+1</sub> − 1)</code></b> — cộng 4 phân số lại thì các số ở giữa tự xóa sổ sạch sẽ!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Biến đổi hệ thức truy hồi về dạng tích <code>u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</code>):</b> Từ công thức xác định dãy Sylvester <code>u₁ = 2</code> và <code>u<sub>k+1</sub> = uₖ² − uₖ + 1</code> với mọi <code>k ≥ 1</code>, ta trừ <code>1</code> ở cả hai vế và đặt nhân tử chung <code>uₖ</code>:</p>
      <div class="math-block">u<sub>k+1</sub> − 1 = uₖ² − uₖ = uₖ(uₖ − 1)</div>
      <p>Vì <code>u₁ = 2</code> và từ công thức trên dãy tăng nghiêm ngặt (<code>u₂ = 3, u₃ = 7, u₄ = 43...</code>), nên mọi số hạng đều thỏa <code>uₖ ≥ 2 ⇒ uₖ − 1 ≥ 1 &gt; 0</code>, bảo đảm tất cả các mẫu số dưới đây đều dương và khác <code>0</code>.</p>
      <p><b>Bước 2 (Chứng minh đồng nhất thức tách <code>1/uₖ</code> thành hiệu hai phân số liên tiếp):</b> Lấy nghịch đảo đẳng thức ở Bước 1 rồi tách tử số <code>1 = uₖ − (uₖ − 1)</code> (hoặc quy đồng hiệu <code>1/(uₖ − 1) − 1/(u<sub>k+1</sub> − 1)</code>):</p>
      <div class="math-block">${frac('1', 'uₖ − 1')} − ${frac('1', 'u<sub>k+1</sub> − 1')} = ${frac('1', 'uₖ − 1')} − ${frac('1', 'uₖ(uₖ − 1)')} = ${frac('uₖ − 1', 'uₖ(uₖ − 1)')} = ${frac('1', 'uₖ')}</div>
      <p><b>Bước 3 (Áp dụng khử dây chuyền từ <code>k = 1</code> đến <code>k = 4</code> để tìm mẫu số <code>M</code>):</b> Trước hết tính giá trị mốc cuối tại <code>k = 4</code> (với <code>u₄ = 43</code>): <code>u₅ − 1 = u₄(u₄ − 1) = 43 × 42 = 1806</code>. Viết đẳng thức Bước 2 cho <code>k = 1, 2, 3, 4</code> (chú ý <code>u₁−1 = 1, u₂−1 = 2, u₃−1 = 6, u₄−1 = 42, u₅−1 = 1806</code>) rồi cộng lại:</p>
      <div class="math-block">${frac('1', '2')} + ${frac('1', '3')} + ${frac('1', '7')} + ${frac('1', '43')} = (${frac('1', '1')} − ${frac('1', '2')}) + (${frac('1', '2')} − ${frac('1', '6')}) + (${frac('1', '6')} − ${frac('1', '42')}) + (${frac('1', '42')} − ${frac('1', '1806')}) = 1 − ${frac('1', '1806')} = ${frac('1805', '1806')}</div>
      <p><b>Bước 4 (Kiểm tra tính tối giản, thử lại trực tiếp &amp; Kết luận):</b> Hai số tự nhiên liên tiếp <code>1805</code> và <code>1806</code> luôn nguyên tố cùng nhau (<code>ƯCLN(1805, 1806) = 1</code>), nên <code>1805 / 1806</code> là phân số tối giản khớp đúng dạng <code>(M − 1) / M</code>. Thử lại bằng quy đồng mẫu chung <code>1806 = 2 × 3 × 7 × 43</code>: tử số là <code>903 + 602 + 258 + 42 = 1805</code> (khớp 100%!). Vậy <b><code>M = 1806</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tính nhẩm theo "Phần còn thiếu để chạm tới 1" — Giải thích bản chất Tham lam của Dãy Sylvester!):</b><br/>
      • Thay vì cộng dồn từ <code>0</code> lên, bạn hãy bắt đầu từ chiếc bánh nguyên vẹn bằng <b><code>1</code></b> và trừ dần từng miếng bánh <code>1/2</code>, <code>1/3</code>, <code>1/7</code>, <code>1/43</code> để xem chiếc bánh còn thừa lại mẩu tí hon bao nhiêu:<br/>
      &nbsp;&nbsp;– Bớt miếng thứ nhất <code>1/2</code>: còn lại <code>1 − ${frac('1', '2')} = ${frac('1', '2')}</code>.<br/>
      &nbsp;&nbsp;– Bớt tiếp miếng thứ hai <code>1/3</code>: còn lại <code>${frac('1', '2')} − ${frac('1', '3')} = ${frac('3 − 2', '2 × 3')} = ${frac('1', '6')}</code>.<br/>
      &nbsp;&nbsp;– Bớt tiếp miếng thứ ba <code>1/7</code>: còn lại <code>${frac('1', '6')} − ${frac('1', '7')} = ${frac('7 − 6', '6 × 7')} = ${frac('1', '42')}</code>.<br/>
      &nbsp;&nbsp;– Bớt tiếp miếng thứ tư <code>1/43</code>: còn lại <code>${frac('1', '42')} − ${frac('1', '43')} = ${frac('43 − 42', '42 × 43')} = ${frac('1', '1806')}</code>!<br/>
      • Như vậy, sau khi lấy đi cả 4 phân số thì chỉ còn thiếu đúng <code>1/1806</code> nữa là đầy <code>1</code>, nghĩa là tổng của 4 phân số bằng:<br/>
      <code>1 − ${frac('1', '1806')} = ${frac('1805', '1806')}</code> (tối giản) ⇒ <b><code>M = 1806</code></b>!<br/>
      • <i>(Định lý Curtiss nổi tiếng khẳng định: muốn cộng 4 phân số dạng <code>1/a + 1/b + 1/c + 1/d &lt; 1</code> sao cho gần sát số <code>1</code> nhất có thể, cách chọn tham lam <code>2, 3 = 2+1, 7 = 6+1, 43 = 42+1</code> của Sylvester cho kết quả lớn nhất tuyệt đối là <code>1805/1806</code>!).</i></p>
    `
  });

  upgradeExam('414-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Ước lẻ lớn nhất <code>f(k)</code>" &amp; Công thức tổng các số lẻ liên tiếp:</b><br/>
      • Làm sao tìm <b>ước nguyên dương lẻ lớn nhất <code>f(k)</code></b> của một số <code>k</code>? Cực kỳ đơn giản: nếu <code>k</code> còn chẵn thì bạn cứ <b>chia đôi liên tiếp cho đến khi nào chạm phải một số lẻ thì dừng lại</b> — số lẻ đó chính là <code>f(k)</code>! Ví dụ: <code>12 → 6 → 3</code> nên <code>f(12) = 3</code>; <code>32 → 16 → 8 → 4 → 2 → 1</code> nên <code>f(32) = 1</code>; còn số lẻ <code>15</code> dừng ngay tại chỗ nên <code>f(15) = 15</code>!<br/>
      • <b>Công thức đẹp từ Lớp 6:</b> Tổng của <code>n</code> số lẻ dương đầu tiên luôn bằng đúng <b><code>n²</code></b>! (Ví dụ: <code>1 = 1²</code>; <code>1 + 3 = 4 = 2²</code>; <code>1 + 3 + 5 = 9 = 3²</code>; tổng quát <code>1 + 3 + 5 + ... + (2n − 1) = n²</code>).</p>
      <ol>
        <li><b>Tại sao không tính lẻ tẻ từng số từ <code>f(1)</code> đến <code>f(64)</code> rồi cộng tay 64 con số?</b> Cộng 64 số rời rạc rất dễ nhầm! Hãy chia <code>64</code> số thành hai nửa đẹp như tranh: <b><code>32</code> số lẻ</b> và <b><code>32</code> số chẵn</b>!</li>
        <li><b>Phép màu "Chia đôi thu gọn":</b> 32 số lẻ có <code>f(k) = k</code> nên tổng của chúng gom ngay thành <code>1 + 3 + ... + 63 = 32² = 1024</code>; còn 32 số chẵn có <code>f(2j) = f(j)</code> (vì chia đôi một lần không đổi ước lẻ lớn nhất!), nên tổng <code>f(2) + f(4) + ... + f(64)</code> thu nhỏ biến về đúng <b><code>f(1) + f(2) + ... + f(32) = S(32)</code></b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh hai tính chất cơ bản của hàm ước lẻ lớn nhất <code>f(k)</code>):</b><br/>
      • <i>Tính chất 1 (Với số lẻ):</i> Nếu <code>k</code> là số nguyên dương lẻ thì bản thân <code>k</code> vừa là ước lớn nhất của <code>k</code>, vừa là số lẻ, nên <b><code>f(k) = k</code></b>.<br/>
      • <i>Tính chất 2 (Với số chẵn):</i> Nếu <code>k = 2j</code> (<code>j ≥ 1</code> nguyên dương), mọi ước số lẻ của <code>2j</code> đều không chia hết cho 2 nên phải là ước lẻ của <code>j</code> (và ngược lại mọi ước lẻ của <code>j</code> cũng là ước lẻ của <code>2j</code>). Do tập các ước lẻ của <code>2j</code> và của <code>j</code> trùng khít nhau, ước lẻ lớn nhất của chúng bằng nhau: <b><code>f(2j) = f(j)</code></b>.</p>
      <p><b>Bước 2 (Thiết lập hệ thức truy hồi chia đôi <code>S(2n) = n² + S(n)</code>):</b> Với mọi <code>n ≥ 1</code>, đặt <code>S(m) = f(1) + f(2) + ··· + f(m)</code>. Tách tổng <code>S(2n)</code> gồm <code>2n</code> số hạng thành tổng của <code>n</code> số hạng có chỉ số lẻ và <code>n</code> số hạng có chỉ số chẵn:<br/>
      • <i>Nhóm <code>n</code> số lẻ:</i> <code>f(1) + f(3) + f(5) + ··· + f(2n − 1) = 1 + 3 + 5 + ··· + (2n − 1)</code>. Đây là tổng cấp số cộng có <code>n</code> số hạng, số đầu <code>1</code>, số cuối <code>2n − 1</code>, bằng <code>[(1 + 2n − 1) × n] ÷ 2 = (2n × n) ÷ 2 = n²</code>.<br/>
      • <i>Nhóm <code>n</code> số chẵn:</i> <code>f(2) + f(4) + f(6) + ··· + f(2n) = f(1) + f(2) + f(3) + ··· + f(n) = S(n)</code> (theo Tính chất 2).<br/>
      Cộng hai nhóm lại ta được công thức thu gọn với mọi <code>n ≥ 1</code>:</p>
      <div class="math-block">S(2n) = n² + S(n)</div>
      <p><b>Bước 3 (Triển khai liên tiếp 6 tầng từ <code>S(64)</code> xuống đáy <code>S(1) = f(1) = 1</code>):</b><br/>
      • <code>S(64) = 32² + S(32)</code>;<br/>
      • <code>S(32) = 16² + S(16)</code>; &nbsp; <code>S(16) = 8² + S(8)</code>; &nbsp; <code>S(8) = 4² + S(4)</code>; &nbsp; <code>S(4) = 2² + S(2)</code>; &nbsp; <code>S(2) = 1² + S(1)</code> (với <code>S(1) = f(1) = 1</code>).<br/>
      Thay nối tiếp tất cả các tầng và cộng từng bình phương:</p>
      <div class="math-block">S(64) = 32² + 16² + 8² + 4² + 2² + 1² + 1 = 1024 + 256 + 64 + 16 + 4 + 1 + 1 = 1366</div>
      <p><b>Bước 4 (Thử lại ở cỡ nhỏ <code>S(4)</code>, <code>S(8)</code> &amp; Kết luận):</b> Thử trực tiếp <code>S(4) = f(1)+f(2)+f(3)+f(4) = 1 + 1 + 3 + 1 = 6</code> khớp <code>2² + 1² + 1 = 6</code> ✓; <code>S(8) = 6 + f(5)+f(6)+f(7)+f(8) = 6 + 5 + 3 + 7 + 1 = 22</code> khớp <code>4² + 6 = 22</code> ✓! Vậy <b><code>S(64) = 1366</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân loại các số từ <code>1</code> đến <code>64</code> theo Số lần chia hết cho 2 &amp; Công thức Cấp số nhân <code>(4⁶ + 2)/3</code>):</b><br/>
      • Mọi số nguyên dương <code>k ∈ {1, 2, ..., 64}</code> đều phân tích được duy nhất thành <code>k = 2ᵃ × m</code>, trong đó <code>a ≥ 0</code> là số mũ cao nhất của 2 chia hết <code>k</code> và <code>m</code> là một số lẻ — khi đó theo định nghĩa <b><code>f(k) = m</code></b>! Hãy gom các số có cùng số mũ <code>a</code> vào một lớp:<br/>
      &nbsp;&nbsp;– Lớp <code>a = 0</code> (<code>k = m ≤ 64</code> lẻ): <code>m ∈ {1, 3, 5, ..., 63}</code> (32 số lẻ đầu tiên) → Tổng bằng <code>32² = 1024</code>.<br/>
      &nbsp;&nbsp;– Lớp <code>a = 1</code> (<code>k = 2m ≤ 64 ⇔ m ≤ 32</code> lẻ): <code>m ∈ {1, 3, ..., 31}</code> (16 số lẻ đầu tiên) → Tổng bằng <code>16² = 256</code>.<br/>
      &nbsp;&nbsp;– Lớp <code>a = 2</code> (<code>k = 4m ≤ 64 ⇔ m ≤ 16</code> lẻ): 8 số lẻ đầu tiên → Tổng bằng <code>8² = 64</code>.<br/>
      &nbsp;&nbsp;– Lớp <code>a = 3</code> (<code>m ≤ 8</code> lẻ): 4 số lẻ → <code>4² = 16</code>; &nbsp; Lớp <code>a = 4</code> (<code>m ≤ 4</code> lẻ): 2 số lẻ → <code>2² = 4</code>.<br/>
      &nbsp;&nbsp;– Lớp <code>a = 5</code> (<code>k = 32m ≤ 64</code>): chỉ có <code>m = 1</code> → <code>1² = 1</code>.<br/>
      &nbsp;&nbsp;– Lớp <code>a = 6</code> (<code>k = 64m ≤ 64</code>): chỉ có <code>k = 64</code> với <code>m = 1</code> → đóng góp thêm <code>1</code>!<br/>
      • Dùng công thức cấp số nhân công bội 4: <code>1 + 4 + 16 + 64 + 256 + 1024 = (4⁶ − 1) ÷ (4 − 1) = 4095 ÷ 3 = 1365</code>, cộng thêm <code>1</code> ở lớp cuối được <code>1365 + 1 = <b>1366</b></code> (tổng quát <code>S(2ⁿ) = (4ⁿ + 2)/3</code>)!</p>
    `
  });

  upgradeExam('415-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Tứ giác nội tiếp, Phép dựng Tam giác đều phụ &amp; Định lý Ptolemy:</b><br/>
      • Bốn điểm <code>A, B, M, C</code> cùng nằm trên đường tròn <code>(O)</code> tạo thành một <b>tứ giác nội tiếp <code>ABMC</code></b>. Trong đường tròn, hai góc nội tiếp cùng nhìn một cung thì luôn bằng nhau (ví dụ <code>∠BMA = ∠BCA = 60°</code> vì cùng nhìn cung nhỏ <code>AB</code>), và tổng hai góc đối diện của tứ giác nội tiếp luôn bằng <code>180°</code> (<code>∠BMC = 180° − ∠BAC = 120°</code>).<br/>
      • <b>Định lý Ptolemy</b> phát biểu rằng trong tứ giác nội tiếp, tích hai đường chéo bằng tổng tích hai cặp cạnh đối (<code>MA · BC = MB · AC + MC · AB</code>); nhưng ở kỳ thi vào Lớp 10 tại Việt Nam, nếu không muốn phải chứng minh lại Ptolemy, ta có một tuyệt chiêu 100% SGK Lớp 9: <b>cắt trên <code>MA</code> một đoạn <code>MD = MB = 5 cm</code></b>!</p>
      <ol>
        <li><b>Tại sao lấy điểm <code>D</code> trên tia <code>MA</code> sao cho <code>MD = MB</code> lại tạo ra phép màu?</b> Vì tam giác cân <code>△MBD</code> có sẵn góc ở đỉnh <code>∠BMD = 60°</code> nên lập tức hóa thành <b>tam giác đều</b> (<code>BD = MB = 5</code> và <code>∠MBD = 60°</code>)!</li>
        <li><b>Mở khóa phần còn lại <code>DA</code>:</b> Có chung đỉnh <code>B</code> của hai tam giác đều <code>△ABC</code> và <code>△MBD</code>, hai tam giác <code>△ABD</code> và <code>△CBM</code> bằng khít nhau theo trường hợp <code>(c.g.c)</code>, biến đoạn <code>DA</code> thành đúng <code>MC = 8 cm</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dựng tam giác đều phụ <code>△MBD</code> trên tia <code>MA</code>):</b> Vì <code>△ABC</code> là tam giác đều nội tiếp <code>(O)</code> nên <code>AB = BC = CA</code> và ba góc bằng <code>60°</code>. Do điểm <code>M</code> nằm trên cung nhỏ <code>BC</code> (không trùng <code>B, C</code>), hai góc nội tiếp <code>∠BMA</code> và <code>∠BCA</code> cùng chắn cung nhỏ <code>AB</code> nên <code>∠BMA = ∠BCA = 60°</code>.<br/>
      Trên tia <code>MA</code> lấy điểm <code>D</code> sao cho <code>MD = MB = 5 cm</code>. Tam giác <code>△MBD</code> cân tại <code>M</code> (<code>MD = MB</code>) lại có góc <code>∠BMD = 60°</code> nên <b><code>△MBD</code> là tam giác đều</b> ⇒ <code>BD = MB = 5 cm</code>, <code>∠MBD = 60°</code> và <code>∠MDB = 60°</code>.</p>
      <p><b>Bước 2 (Chứng minh hai tam giác bằng nhau <code>△ABD = △CBM</code>):</b> Vì <code>M</code> thuộc cung nhỏ <code>BC</code> nên tia <code>BC</code> nằm giữa hai tia <code>BA</code> và <code>BM</code>, cho <code>∠ABM = ∠ABC + ∠CBM = 60° + ∠CBM</code>. Mặt khác <code>∠ABM &gt; 60° = ∠MBD</code> nên tia <code>BD</code> nằm giữa hai tia <code>BM</code> và <code>BA</code>, suy ra <code>∠ABD = ∠ABM − ∠MBD = (60° + ∠CBM) − 60° = ∠CBM</code>. Xét <code>△ABD</code> và <code>△CBM</code> có:<br/>
      • <code>AB = CB</code> (hai cạnh của tam giác đều <code>△ABC</code>);<br/>
      • <code>∠ABD = ∠CBM</code> (chứng minh trên);<br/>
      • <code>BD = BM</code> (hai cạnh của tam giác đều <code>△MBD</code>).<br/>
      Vậy <b><code>△ABD = △CBM (c.g.c)</code></b>, suy ra hai cạnh tương ứng bằng nhau: <code>AD = MC = 8 cm</code>.</p>
      <p><b>Bước 3 (Chứng minh điểm <code>D</code> nằm trên đoạn thẳng <code>MA</code> và tính <code>MA</code>):</b> Vì tứ giác <code>ABMC</code> nội tiếp <code>(O)</code> nên <code>∠CMB = 180° − ∠BAC = 180° − 60° = 120°</code>. Từ <code>△ABD = △CBM</code> suy ra góc tương ứng <code>∠ADB = ∠CMB = 120°</code>, kiểm tra thấy <code>∠MDB + ∠ADB = 60° + 120° = 180°</code> (tức <code>D</code> thực sự nằm giữa <code>M</code> và <code>A</code>!). Cộng hai đoạn thẳng:</p>
      <div class="math-block">MA = MD + DA = MB + MC = 5 + 8 = 13 cm</div>
      <p><b>Bước 4 (Thử lại bằng Định lý Cosin / Ptolemy &amp; Kết luận):</b> Trong <code>△BMC</code> có <code>∠BMC = 120°</code>: <code>BC² = 5² + 8² − 2·5·8·(−1/2) = 129</code>; trong <code>△AMC</code> có <code>∠AMC = 60°</code> với <code>MA = 13</code>: <code>AC² = 13² + 8² − 2·13·8·(1/2) = 169 + 64 − 104 = 129 = BC²</code> (khớp 100%!). Vậy <b><code>MA = 13 cm</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh nhanh Định lý Ptolemy <code>MA · BC = MB · AC + MC · AB</code> bằng tam giác đồng dạng):</b> Trên đường chéo <code>MA</code> của tứ giác lồi nội tiếp <code>ABMC</code>, kẻ tia <code>BE</code> (<code>E</code> thuộc đoạn <code>MA</code>) sao cho <code>∠ABE = ∠MBC</code>:<br/>
      • Xét <code>△ABE</code> và <code>△MBC</code> có <code>∠ABE = ∠MBC</code> và <code>∠BAE = ∠BMC</code> (cùng chắn cung <code>BC</code>) ⇒ <code>△ABE ~ △MBC (g.g) ⇒ AE · BC = MB · AC</code> &nbsp;<code>(1)</code>.<br/>
      • Cộng góc <code>∠EBC</code> vào <code>∠ABE = ∠MBC</code> được <code>∠ABC = ∠EBM</code>; kết hợp <code>∠ACB = ∠EMB</code> (cùng chắn cung <code>AB</code>) ⇒ <code>△ABC ~ △EBM (g.g) ⇒ EM · BC = MC · AB</code> &nbsp;<code>(2)</code>.</p>
      <p><b>Bước 2 (Cộng <code>(1) + (2)</code> và rút gọn cạnh tam giác đều <code>a</code>):</b> Cộng hai đẳng thức được Định lý Ptolemy <code>(AE + EM) · BC = MA · BC = MB · AC + MC · AB</code>. Vì <code>AB = BC = AC = a &gt; 0</code>, chia hai vế cho <code>a</code>:</p>
      <div class="math-block">MA · a = 5a + 8a &nbsp;⇒&nbsp; MA = 5 + 8 = <b>13 cm</b></div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Giải thuần Đại số bằng Định lý hàm số Cosin trong hai tam giác chung cạnh tam giác đều):</b> Gọi độ dài cạnh của tam giác đều <code>△ABC</code> là <code>a &gt; 0</code>, và đặt độ dài cần tìm <code>MA = x &gt; 0</code>. Tứ giác <code>ABMC</code> nội tiếp nên góc đối diện với <code>∠BAC = 60°</code> là <code>∠BMC = 180° − 60° = 120°</code> (có <code>cos 120° = −1/2</code>), còn góc nội tiếp <code>∠AMC = ∠ABC = 60°</code> (cùng chắn cung <code>AC</code>, có <code>cos 60° = 1/2</code>).</p>
      <p><b>Bước 2 (Biểu diễn <code>a²</code> theo hai tam giác <code>△BMC</code> và <code>△AMC</code>):</b><br/>
      • Trong <code>△BMC</code>: <code>a² = BC² = MB² + MC² − 2 · MB · MC · cos 120° = 5² + 8² − 2 × 5 × 8 × (−1/2) = 25 + 64 + 40 = 129</code>.<br/>
      • Trong <code>△AMC</code>: <code>a² = AC² = MA² + MC² − 2 · MA · MC · cos 60° = x² + 8² − 2 × x × 8 × (1/2) = x² − 8x + 64</code>.</p>
      <p><b>Bước 3 (Giải phương trình bậc hai chốt <code>x</code>):</b></p>
      <div class="math-block">x² − 8x + 64 = 129 &nbsp;⇔&nbsp; x² − 8x − 65 = 0 &nbsp;⇔&nbsp; (x − 13)(x + 5) = 0 &nbsp;⇒&nbsp; MA = x = <b>13 cm</b> &nbsp;(do x &gt; 0)</div>
    `
  });

  upgradeExam('415-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Phương tích hai dây cắt nhau" từ Tam giác đồng dạng Lớp 9:</b><br/>
      • Nghe cụm từ <i>"Phương tích"</i> có vẻ cao siêu, nhưng thực chất chỉ là 2 dòng tam giác đồng dạng: khi hai dây <code>AB</code> và <code>CD</code> cắt nhau tại <code>P</code> bên trong đường tròn, nối <code>AC</code> và <code>BD</code> sẽ được hai tam giác <code>△PAC</code> và <code>△PDB</code> có góc tại <code>P</code> bằng nhau và góc nội tiếp <code>∠CAP = ∠BDP</code> (cùng nhìn cung <code>BC</code>) ⇒ <code>△PAC ~ △PDB</code> ⇒ tỉ số <code>PA / PD = PC / PB</code>, nhân chéo ra ngay <b><code>PA · PB = PC · PD</code></b>!<br/>
      • Nhờ đó từ 3 đoạn đã biết <code>PA = 3, PB = 8, PC = 4</code>, ta tìm ngay được đoạn thứ tư <b><code>PD = (3 × 8) ÷ 4 = 6 cm</code></b>!</p>
      <ol>
        <li><b>Tại sao biết đủ cả 4 đoạn <code>3, 8, 4, 6</code> mà chưa tính ngay được bán kính <code>R</code>?</b> Vì giao điểm vuông góc <code>P</code> không phải là tâm <code>O</code> của đường tròn! Tâm <code>O</code> nằm lệch ra ngoài cả hai dây <code>AB</code> và <code>CD</code>!</li>
        <li><b>Chìa khóa nối tâm <code>O</code> với điểm <code>P</code>:</b> Từ tâm <code>O</code> hạ hai đường vuông góc <code>OM ⊥ AB</code> và <code>ON ⊥ CD</code> xuống trung điểm mỗi dây! Vì bản thân hai dây cũng vuông góc với nhau (<code>AB ⊥ CD</code> tại <code>P</code>), tứ giác <code>OMPN</code> có đủ 3 góc vuông nên là một <b>hình chữ nhật</b>, cho ngay <code>OM = PN</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh <code>PA · PB = PC · PD</code> bằng tam giác đồng dạng để tìm đoạn <code>PD</code>):</b> Nối <code>AC</code> và <code>BD</code>. Xét hai tam giác vuông <code>△PAC</code> và <code>△PDB</code> có <code>∠APC = ∠DPB = 90°</code> (do <code>AB ⊥ CD</code> tại <code>P</code>) và <code>∠CAP = ∠BDP</code> (hai góc nội tiếp cùng chắn cung <code>BC</code> của đường tròn <code>(O)</code>). Suy ra <code>△PAC ~ △PDB (g.g)</code>:</p>
      <div class="math-block">${frac('PA', 'PD')} = ${frac('PC', 'PB')} &nbsp;⇔&nbsp; PA · PB = PC · PD &nbsp;⇒&nbsp; 3 × 8 = 4 × PD &nbsp;⇒&nbsp; PD = ${frac('24', '4')} = 6 cm</div>
      <p>Từ đó ta tính được tổng độ dài của cả hai dây cung: <code>AB = PA + PB = 3 + 8 = 11 cm</code> và <code>CD = PC + PD = 4 + 6 = 10 cm</code>.</p>
      <p><b>Bước 2 (Dựng hình chữ nhật trung điểm <code>OMPN</code> để tìm khoảng cách <code>OM</code>):</b> Gọi <code>M</code> là trung điểm của dây <code>AB</code> và <code>N</code> là trung điểm của dây <code>CD</code>. Khi đó nửa độ dài mỗi dây là <code>AM = MB = 11/2 = 5.5 cm</code> và <code>CN = ND = 10/2 = 5 cm</code>.<br/>
      • Trên dây <code>CD</code>: vì <code>PC = 4 cm &lt; 5 cm = CN</code> nên <code>P</code> nằm giữa <code>C</code> và <code>N</code>, khoảng cách <code>PN = CN − PC = 5 − 4 = 1 cm</code> (khác 0 nên <code>CD</code> không đi qua tâm, suy ra <code>ON ⊥ CD</code> tại <code>N</code>).<br/>
      • Trên dây <code>AB</code>: vì <code>PA = 3 cm &lt; 5.5 cm = AM</code> nên <code>PM = AM − PA = 5.5 − 3 = 2.5 cm</code> (khác 0 nên <code>OM ⊥ AB</code> tại <code>M</code>).<br/>
      Tứ giác <code>OMPN</code> có ba góc vuông (<code>∠OMP = ∠MPN = ∠PNO = 90°</code>) nên là <b>hình chữ nhật</b> ⇒ <code>OM = PN = 1 cm</code>.</p>
      <p><b>Bước 3 (Áp dụng định lý Pythagoras trong <code>△OMA</code> tính <code>4R²</code>):</b> Tam giác <code>△OMA</code> vuông tại <code>M</code> có cạnh huyền <code>OA = R</code>, hai cạnh góc vuông <code>OM = 1 cm</code> và <code>AM = 11/2 cm</code>:</p>
      <div class="math-block">R² = OA² = OM² + AM² = 1² + (${frac('11', '2')})² = 1 + ${frac('121', '4')} = ${frac('4 + 121', '4')} = ${frac('125', '4')} &nbsp;⇒&nbsp; 4R² = 125</div>
      <p><b>Bước 4 (Thử lại trên dây thứ hai <code>CD</code> &amp; Kết luận):</b> Kiểm tra chéo trong tam giác vuông <code>△ONC</code> (có <code>ON = PM = 5/2 cm</code> và <code>CN = 5 cm</code>): <code>R² = OC² = (5/2)² + 5² = 25/4 + 100/4 = 125/4 ⇒ 4R² = 125</code>, và cũng khớp Bổ đề Archimedes <code>3² + 8² + 4² + 6² = 9 + 64 + 16 + 36 = 125</code> (100% chính xác!). Vậy <b><code>4R² = 125</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Kẻ Đường kính phụ <code>AK = 2R</code> chứng minh trực tiếp Bổ đề Archimedes <code>4R² = PA² + PB² + PC² + PD²</code>):</b><br/>
      • Giống Bước 1 ở Cách 1, từ <code>△PAC ~ △PDB (g.g)</code> ta có <code>PA · PB = PC · PD ⇒ PD = (3 × 8)/4 = 6 cm</code>.<br/>
      • Kẻ đường kính <b><code>AK = 2R</code></b> của đường tròn <code>(O)</code>, nối <code>BK</code> và <code>CK</code>:<br/>
      &nbsp;&nbsp;– Góc nội tiếp <code>∠ABK</code> chắn nửa đường tròn đường kính <code>AK</code> nên <code>∠ABK = 90°</code>, tức là <code>BK ⊥ AB</code>.<br/>
      &nbsp;&nbsp;– Mà theo giả thiết dây <code>CD ⊥ AB</code>; hai đường thẳng <code>BK</code> và <code>CD</code> cùng vuông góc với <code>AB</code> nên <b><code>BK ∥ CD</code></b>!<br/>
      &nbsp;&nbsp;– Trong một đường tròn, hai dây song song <code>BK</code> và <code>CD</code> chắn ở hai bên hai cung bằng nhau (cung <code>BC</code> bằng cung <code>KD</code>, hoặc hình thang nội tiếp <code>BCDK</code> luôn là hình thang cân), suy ra hai cạnh bên/đường chéo tương ứng bằng nhau: <b><code>CK = BD</code></b>!<br/>
      • Bây giờ xét tam giác <code>△ACK</code> vuông tại <code>C</code> (vì <code>∠ACK</code> chắn nửa đường tròn đường kính <code>AK = 2R</code>), kết hợp hai tam giác vuông tại <code>P</code> là <code>△PAC</code> (<code>AC² = PA² + PC²</code>) và <code>△PBD</code> (<code>BD² = PB² + PD²</code>):<br/>
      <code>4R² = AK² = AC² + CK² = AC² + BD² = (PA² + PC²) + (PB² + PD²) = 3² + 4² + 8² + 6² = 9 + 16 + 64 + 36 = <b>125</b></code>!</p>
    `
  });

  upgradeExam('415-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Hệ thức hai cát tuyến từ điểm ngoài" &amp; "Tâm đẳng phương" từ gốc:</b><br/>
      • Khi từ một điểm <code>P</code> nằm ngoài một đường tròn, ta kẻ hai đường thẳng (gọi là 2 <i>cát tuyến</i>) cắt đường tròn đó tại <code>A, B</code> và tại <code>C, D</code>: tứ giác <code>ABDC</code> nội tiếp có tổng hai góc đối bằng <code>180°</code> nên góc ngoài bằng góc đối trong (<code>∠PCA = ∠PBD</code>), kéo theo hai tam giác <code>△PAC ~ △PDB (g.g)</code> và cho ngay tích không đổi <b><code>PA · PB = PC · PD</code></b>!<br/>
      • Đại lượng tích này gọi là <i>phương tích</i> của điểm <code>P</code> đối với đường tròn, và điểm <code>P</code> có phương tích bằng nhau đối với cả 3 đường tròn được gọi là <b>Tâm đẳng phương</b>!</p>
      <ol>
        <li><b>Đường tròn nào đóng vai trò "chiếc cầu bắc ngang" nối dữ kiện <code>PA = 4, PB = 9</code> sang các đường tròn kia?</b> Hãy nhìn đường tròn ở giữa <b><code>(O₂)</code></b>: nó vừa đi qua cặp giao điểm <code>A, B</code> (với <code>O₁</code>), vừa đi qua cặp giao điểm <code>C, D</code> (với <code>O₃</code>)! Nên trên <code>(O₂)</code> ta có ngay <code>PC · PD = PA · PB = 4 × 9 = 36</code>!</li>
        <li><b>Làm sao chứng minh chặt chẽ <code>P, E, F</code> thẳng hàng mà không được ngộ nhận trước?</b> Dùng kỹ thuật <b>"Điểm trùng"</b> cực kỳ chuẩn mực của tự luận Lớp 9: kẻ tia <code>PE</code> cắt <code>(O₁)</code> tại <code>F₁</code> và cắt <code>(O₃)</code> tại <code>F₃</code>, tính ra cả <code>PF₁</code> lẫn <code>PF₃</code> đều bằng <code>36 ÷ 3 = 12 cm</code> trên cùng một tia ⇒ <code>F₁</code> và <code>F₃</code> buộc phải là cùng một điểm <code>F</code>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh hệ thức hai cát tuyến trên đường tròn cầu nối <code>(O₂)</code>):</b> Vì <code>(O₁)</code> cắt <code>(O₂)</code> tại <code>A, B</code> và <code>(O₂)</code> cắt <code>(O₃)</code> tại <code>C, D</code>, nên cả 4 điểm <code>A, B, C, D</code> cùng nằm trên đường tròn <code>(O₂)</code>. Không mất tổng quát giả sử trên hai tia xuất phát từ điểm <code>P</code> (nằm ngoài <code>(O₂)</code>), <code>A</code> nằm giữa <code>P, B</code> (do <code>PA = 4 &lt; 9 = PB</code>) và <code>C</code> nằm giữa <code>P, D</code>. Tứ giác <code>ABDC</code> nội tiếp <code>(O₂)</code> nên <code>∠ACD + ∠ABD = 180°</code>; mà <code>∠PCA + ∠ACD = 180°</code> (kề bù) ⇒ <code>∠PCA = ∠PBD</code>. Kết hợp góc <code>∠P</code> chung suy ra <code>△PAC ~ △PDB (g.g)</code>:</p>
      <div class="math-block">${frac('PA', 'PD')} = ${frac('PC', 'PB')} &nbsp;⇔&nbsp; PC · PD = PA · PB = 4 × 9 = 36</div>
      <p><b>Bước 2 (Dùng kỹ thuật "Hai giao điểm trùng nhau" trên tia <code>PE</code>):</b> Vì <code>P</code> nằm ngoài cả <code>(O₁)</code> và <code>(O₃)</code> còn <code>E</code> là một điểm chung của <code>(O₁)</code> và <code>(O₃)</code>, ta kẻ tia <code>PE</code>:<br/>
      • Trong đường tròn <code>(O₁)</code> (đi qua <code>A, B</code> và <code>E</code>): vì <code>PA · PB = 36 &gt; 9 = PE²</code> nên <code>PE</code> không phải tiếp tuyến của <code>(O₁)</code>, tức tia <code>PE</code> cắt <code>(O₁)</code> tại một điểm thứ hai gọi là <code>F₁</code> (với <code>E</code> nằm giữa <code>P</code> và <code>F₁</code>). Áp dụng chứng minh hai cát tuyến y hệt Bước 1 trên <code>(O₁)</code>: <code>PE · PF₁ = PA · PB = 36</code>.<br/>
      • Trong đường tròn <code>(O₃)</code> (đi qua <code>C, D</code> và <code>E</code>): vì <code>PC · PD = 36 &gt; 9 = PE²</code> nên chính tia <code>PE</code> đó cũng cắt <code>(O₃)</code> tại một điểm thứ hai gọi là <code>F₃</code>, thỏa mãn <code>PE · PF₃ = PC · PD = 36</code>.</p>
      <p><b>Bước 3 (Tính độ dài <code>PF₁, PF₃</code> để suy ra <code>F₁ ≡ F₃ ≡ F</code> và chốt <code>PF</code>):</b> Thay <code>PE = 3 cm</code> vào hai đẳng thức ở Bước 2:</p>
      <div class="math-block">PF₁ = ${frac('36', '3')} = 12 cm &nbsp;&nbsp;và&nbsp;&nbsp; PF₃ = ${frac('36', '3')} = 12 cm</div>
      <p>Trên cùng một tia <code>PE</code> chỉ tồn tại duy nhất một điểm cách gốc <code>P</code> một khoảng <code>12 cm</code>, do đó <code>F₁</code> và <code>F₃</code> trùng khít lên nhau (và khác <code>E</code> vì <code>12 cm ≠ 3 cm</code>). Điểm trùng đó vừa thuộc <code>(O₁)</code> vừa thuộc <code>(O₃)</code> nên chính là giao điểm chung thứ hai <code>F</code> của <code>(O₁)</code> và <code>(O₃)</code>! Vậy đường thẳng <code>EF</code> đi qua <code>P</code> và <code>PF = 12 cm</code>.</p>
      <p><b>Bước 4 (Kiểm chứng tính nhất quán &amp; Kết luận):</b> Ba tích trên ba dây chung qua <code>P</code> đều bằng nhau: <code>PA · PB = 4 × 9 = 36</code>, <code>PC · PD = 36</code>, <code>PE · PF = 3 × 12 = 36</code> (khớp tuyệt đối Định lý Tâm đẳng phương!). Vậy <b><code>PF = 12 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh Công thức Đại số <code>PX · PY = PO² − R²</code> bằng Pythagoras — Hiểu trọn bản chất Trục đẳng phương!):</b><br/>
      • Xét một đường tròn <code>(O; R)</code> bất kỳ và một điểm <code>P</code> nằm ngoài nó. Kẻ cát tuyến bất kỳ từ <code>P</code> cắt đường tròn tại <code>X, Y</code> (<code>X</code> giữa <code>P, Y</code>) và hạ <code>OM ⊥ XY</code> tại trung điểm <code>M</code> (<code>MX = MY</code>). Khi đó <code>PX = PM − MX</code> và <code>PY = PM + MX</code>. Dùng hằng đẳng thức hiệu hai bình phương và định lý Pythagoras cho hai tam giác vuông <code>△OMP</code>, <code>△OMX</code>:<br/>
      <code>PX · PY = (PM − MX)(PM + MX) = PM² − MX² = (PO² − OM²) − (R² − OM²) = PO² − R²</code>!<br/>
      (Công thức tuyệt đẹp này cho thấy tích <code>PX · PY</code> chỉ phụ thuộc vào khoảng cách từ <code>P</code> tới tâm <code>O</code> và bán kính <code>R</code>!).<br/>
      • Áp dụng cho bài toán:<br/>
      &nbsp;&nbsp;– Vì cát tuyến <code>PAB</code> cắt cả <code>(O₁)</code> và <code>(O₂)</code> tại <code>A, B</code> nên: <code>PO₁² − R₁² = PO₂² − R₂² = PA · PB = 4 × 9 = 36</code>.<br/>
      &nbsp;&nbsp;– Vì cát tuyến <code>PCD</code> cắt cả <code>(O₂)</code> và <code>(O₃)</code> tại <code>C, D</code> nên: <code>PO₂² − R₂² = PO₃² − R₃² = 36</code>.<br/>
      • Bắc cầu suy ra <code>PO₁² − R₁² = PO₃² − R₃² = 36</code>! Vì tập hợp mọi điểm <code>Q</code> thỏa <code>QO₁² − R₁² = QO₃² − R₃²</code> chính là đường thẳng <code>EF</code> (vuông góc với <code>O₁O₃</code>), nên <code>P</code> bắt buộc nằm trên đường thẳng <code>EF</code> và <code>PE · PF = 36 ⇒ PF = 36 ÷ 3 = <b>12 cm</b></code>!</p>
    `
  });

  upgradeExam('415-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hai công cụ SGK Lớp 9 kết hợp giải Câu Hình cuối Chuyên Toán:</b><br/>
      • <b>Công cụ 1 (Tiếp tuyến &amp; Cát tuyến <code>MC · MD = MA²</code>):</b> Góc tạo bởi tia tiếp tuyến <code>MA</code> và dây cung <code>AC</code> (<code>∠MAC</code>) bằng góc nội tiếp <code>∠MDA</code> cùng chắn cung <code>AC</code>, làm hai tam giác <code>△MAC ~ △MDA (g.g)</code> ⇒ <code>MC / MA = MA / MD ⇒ MC · MD = MA²</code>!<br/>
      • <b>Công cụ 2 (Hệ thức lượng trong tam giác vuông <code>△MAO</code>):</b> Tiếp tuyến <code>MA</code> vuông góc với bán kính <code>OA</code> tại <code>A</code>, còn đường nối tâm <code>MO</code> vuông góc với dây tiếp điểm <code>AB</code> tại <code>H</code>, nên trong tam giác vuông <code>△MAO</code> đường cao <code>AH</code> ta có <b><code>MH · MO = MA²</code></b>!</p>
      <ol>
        <li><b>Tại sao chưa thể tính trực tiếp độ dài <code>HC</code> và <code>HD</code> bằng Pythagoras?</b> Vì cát tuyến <code>MCD</code> đi xiên một góc bất kỳ chứ không song song hay vuông góc với <code>MO</code>!</li>
        <li><b>Cầu nối kỳ diệu <code>MC · MD = MH · MO</code>:</b> Vì cả hai tích đều bằng <code>MA²</code>, cho chúng bằng nhau lập tức biến thành tỉ lệ cạnh tạo ra <b>cặp tam giác đồng dạng <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC</code></b>! Và vì hai bán kính <code>OC = OD = R</code> bằng nhau, khi chia tỉ số <code>HC / HD</code> thì cả <code>R</code> lẫn <code>MO</code> đều bay màu sạch sẽ!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính tiếp tuyến <code>MA</code> và đoạn cát tuyến <code>MD</code>, kiểm tra điều kiện tồn tại hình):</b> Vì <code>MA</code> là tiếp tuyến của <code>(O; R = 9 cm)</code> tại <code>A</code> nên <code>OA ⊥ MA</code>. Áp dụng định lý Pythagoras trong tam giác vuông <code>△MAO</code> vuông tại <code>A</code> (<code>MO = 15 cm, OA = 9 cm</code>):</p>
      <div class="math-block">MA² = MO² − OA² = 15² − 9² = 225 − 81 = 144 &nbsp;⇒&nbsp; MA = 12 cm</div>
      <p><i>(Kiểm tra tồn tại cát tuyến: điểm gần <code>M</code> nhất trên <code>(O)</code> cách <code>M</code> một khoảng <code>MO − R = 15 − 9 = 6 cm</code>; vì <code>6 &lt; MC = 8 &lt; 12 = MA</code> nên cát tuyến <code>MCD</code> hoàn toàn tồn tại và không đi qua tâm <code>O</code>!).</i><br/>
      Xét <code>△MAC</code> và <code>△MDA</code> có góc <code>∠AMC</code> chung và <code>∠MAC = ∠MDA</code> (góc tạo bởi tia tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn cung nhỏ <code>AC</code>) ⇒ <code>△MAC ~ △MDA (g.g) ⇒ MC / MA = MA / MD ⇒ MC · MD = MA² = 144</code>. Thay <code>MC = 8 cm</code> được <code>MD = 144 ÷ 8 = 18 cm</code>.</p>
      <p><b>Bước 2 (Chứng minh cặp tam giác đồng dạng kép <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC</code>):</b> Theo tính chất hai tiếp tuyến cắt nhau tại <code>M</code> ta có <code>MA = MB</code>, kết hợp <code>OA = OB = R</code> suy ra <code>MO</code> là đường trung trực của đoạn <code>AB</code> ⇒ <code>AH ⊥ MO</code> tại <code>H</code>. Áp dụng hệ thức lượng (bình phương cạnh góc vuông bằng tích cạnh huyền với hình chiếu) trong <code>△MAO</code> vuông tại <code>A</code> có đường cao <code>AH</code>: <code>MH · MO = MA²</code>. Bắc cầu với Bước 1 ta thu được đẳng thức trung tâm:</p>
      <div class="math-block">MC · MD = MH · MO &nbsp;(= MA² = 144)</div>
      <p>• Viết đẳng thức tích trên thành tỉ lệ thức <code>MC / MO = MH / MD</code>; xét <code>△MCH</code> và <code>△MOD</code> có <code>MC / MO = MH / MD</code> và góc xen giữa <code>∠CMO</code> chung ⇒ <b><code>△MCH ~ △MOD (c.g.c)</code></b>.<br/>
      • Viết lại chính đẳng thức tích đó theo thứ tự đảo <code>MD / MO = MH / MC</code>; xét <code>△MDH</code> và <code>△MOC</code> có <code>MD / MO = MH / MC</code> và góc xen giữa <code>∠DMO</code> chung ⇒ <b><code>△MDH ~ △MOC (c.g.c)</code></b>.</p>
      <p><b>Bước 3 (Rút <code>HC</code>, <code>HD</code> và chia tỉ số khử sạch <code>R</code> cùng <code>MO</code>):</b><br/>
      • Từ <code>△MCH ~ △MOD</code> ta có tỉ số cặp cạnh thứ ba: <code>HC / OD = MC / MO ⇒ HC = (MC · OD) / MO = (MC · R) / MO</code>.<br/>
      • Từ <code>△MDH ~ △MOC</code> ta có tỉ số cặp cạnh thứ ba: <code>HD / OC = MD / MO ⇒ HD = (MD · OC) / MO = (MD · R) / MO</code>.<br/>
      Lấy biểu thức của <code>HC</code> chia cho biểu thức của <code>HD</code> (<code>R = 9 &gt; 0</code> và <code>MO = 15 &gt; 0</code> triệt tiêu sạch sẽ):</p>
      <div class="math-block">${frac('HC', 'HD')} = ${frac('(MC · R) / MO', '(MD · R) / MO')} = ${frac('MC', 'MD')} = ${frac('8', '18')} = ${frac('4', '9')}</div>
      <p><b>Bước 4 (Thử lại bằng số đo cụ thể từng đoạn &amp; Kết luận):</b> Tính hẳn độ dài: <code>HC = (8 × 9)/15 = 24/5 = 4.8 cm</code> và <code>HD = (18 × 9)/15 = 54/5 = 10.8 cm</code> (thỏa bất đẳng thức tam giác với <code>CD = 18 − 8 = 10 cm</code> vì <code>4.8 + 10 = 14.8 &gt; 10.8</code> ✓), tỉ số <code>4.8 ÷ 10.8 = 4/9</code> tối giản vì <code>ƯCLN(4, 9) = 1</code>. Vậy tỉ số cần tìm là <code>${frac('4', '9')}</code> (đáp số phân số tối giản: <b><code>4/9</code></b>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Bổ đề Tứ giác nội tiếp <code>CHOD</code> &amp; Định lý Đường phân giác của <code>△HCD</code> — Tuyệt kỹ Điểm 10 Chuyên Toán!):</b><br/>
      • Từ Bước 1 và Bước 2 đã có <code>MD = 144 ÷ 8 = 18 cm</code> và <code>MC · MD = MH · MO ⇒ △MCH ~ △MOD (c.g.c)</code>.<br/>
      • Từ <code>△MCH ~ △MOD</code> suy ra hai góc tương ứng bằng nhau: <code>∠MHC = ∠MDO</code> (tức <code>∠MHC = ∠CDO</code>). Xét tứ giác <code>CHOD</code>: góc ngoài tại đỉnh <code>H</code> (<code>∠MHC</code>) bằng góc trong tại đỉnh đối diện <code>D</code> (<code>∠CDO</code>), nên <b>tứ giác <code>CHOD</code> nội tiếp</b>!<br/>
      • Trong đường tròn ngoại tiếp tứ giác <code>CHOD</code>, hai góc nội tiếp cùng chắn cung <code>OC</code> bằng nhau: <code>∠OHD = ∠OCD</code>. Mặt khác tam giác <code>△OCD</code> cân tại tâm <code>O</code> (<code>OC = OD = R</code>) nên <code>∠OCD = ∠ODC = ∠MDO</code>. Bắc cầu ba góc bằng nhau ta thu được kết quả vàng: <b><code>∠MHC = ∠OHD</code></b>!<br/>
      • Gọi tia <code>HB</code> (trên đường thẳng <code>AB ⊥ MO</code> tại <code>H</code>) cắt đoạn <code>CD</code> tại <code>I</code>: vì <code>∠MHI = ∠OHI = 90°</code> nên trừ đi hai góc bằng nhau <code>∠MHC = ∠OHD</code> ta được <b><code>∠IHC = ∠IHD</code></b>! Nghĩa là tại đỉnh <code>H</code> của tam giác <code>△HCD</code>: <b><code>HI</code> là tia phân giác trong</b> và đường vuông góc với nó <b><code>HM</code> chính là tia phân giác ngoài</b>!<br/>
      • Áp dụng Định lý đường phân giác ngoài <code>HM</code> trong <code>△HCD</code>: <code>${frac('HC', 'HD')} = ${frac('MC', 'MD')} = ${frac('8', '18')} = ${frac('4', '9')}</code> (tỉ số tối giản <b><code>4/9</code></b>)!</p>
    `
  });

  upgradeExam('416-1', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Hệ nhị phân 4-bit &amp; "Mã chẩn đoán lỗi Syndrome" cho người chưa từng học Chuyên Tin:</b><br/>
      • <b>Đổi số nhị phân 4-bit <code>(d₁d₂d₃d₄)₂</code> sang thập phân:</b> 4 chữ số từ trái sang phải mang trọng số lần lượt là <code>2³ = 8</code>, <code>2² = 4</code>, <code>2¹ = 2</code>, <code>2⁰ = 1</code>! Ví dụ <code>(1101)₂ = 1×8 + 1×4 + 0×2 + 1×1 = 13</code>.<br/>
      • <b>Ý tưởng trò chơi thám tử của Mã Hamming(7, 4):</b> Tàu vũ trụ gửi 7 bit <code>b₁..b₇</code> sao cho tổng của cả 3 nhóm đều là <b>số chẵn</b> (chia 2 dư <code>0</code>). Khi có <code>1</code> bit bị tia vũ trụ bắn đảo ngược (<code>0 → 1</code> hoặc <code>1 → 0</code>), giá trị của bit đó lệch đi <code>±1</code> nên nó sẽ làm <b>tổng của đúng những nhóm nào có chứa nó bị biến từ CHẴN thành LẺ (chia 2 dư <code>1</code>)</b>!</p>
      <ol>
        <li><b>Tại sao thiết kế 3 nhóm của Hamming lại thông minh đến kinh ngạc?</b> Hãy đổi số thứ tự vị trí từ <code>1</code> đến <code>7</code> sang nhị phân 3-bit <code>(hàng 4, hàng 2, hàng 1)</code>: <code>1=001₂, 2=010₂, 3=011₂, 4=100₂, 5=101₂, 6=110₂, 7=111₂</code>:<br/>
        • Nhóm 1 (<code>1, 3, 5, 7</code>) gom đúng các vị trí có <b>chữ số hàng <code>1</code> bằng <code>1</code></b>;<br/>
        • Nhóm 2 (<code>2, 3, 6, 7</code>) gom đúng các vị trí có <b>chữ số hàng <code>2</code> bằng <code>1</code></b>;<br/>
        • Nhóm 4 (<code>4, 5, 6, 7</code>) gom đúng các vị trí có <b>chữ số hàng <code>4</code> bằng <code>1</code></b>!</li>
        <li><b>Chìa khóa 10 giây:</b> Gọi <code>s₁, s₂, s₄ ∈ {0, 1}</code> là kết quả kiểm tra số dư chia 2 của Nhóm 1, Nhóm 2, Nhóm 4 (<code>0</code> là chẵn/sạch, <code>1</code> là lẻ/báo lỗi). Ghép thành số nhị phân <code>(s₄s₂s₁)₂ = 4·s₄ + 2·s₂ + 1·s₁</code>, con số hiện ra chính là <b>số thứ tự của đúng bit bị hỏng</b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Ghi vị trí từng bit và kiểm tra tính chẵn lẻ của cả 3 nhóm trên chuỗi nhận được):</b> Trạm mặt đất thu được chuỗi 7 bit <code>1 0 1 0 0 0 1</code>, tương ứng với:<br/>
      <code>b₁ = 1, &nbsp; b₂ = 0, &nbsp; b₃ = 1, &nbsp; b₄ = 0, &nbsp; b₅ = 0, &nbsp; b₆ = 0, &nbsp; b₇ = 1</code>.<br/>
      Ta tính tổng và số dư khi chia cho <code>2</code> (ký hiệu <code>s₁, s₂, s₄</code>) cho từng nhóm kiểm tra:<br/>
      • <b>Nhóm 1 <code>{1, 3, 5, 7}</code>:</b> <code>b₁ + b₃ + b₅ + b₇ = 1 + 1 + 0 + 1 = 3</code> (số <b>lẻ</b>, chia 2 dư <code>1</code>) ⇒ <b><code>s₁ = 1</code></b> (có lỗi trong <code>{1, 3, 5, 7}</code>!).<br/>
      • <b>Nhóm 2 <code>{2, 3, 6, 7}</code>:</b> <code>b₂ + b₃ + b₆ + b₇ = 0 + 1 + 0 + 1 = 2</code> (số <b>chẵn</b>, chia 2 dư <code>0</code>) ⇒ <b><code>s₂ = 0</code></b> (không có lỗi trong <code>{2, 3, 6, 7}</code>!).<br/>
      • <b>Nhóm 4 <code>{4, 5, 6, 7}</code>:</b> <code>b₄ + b₅ + b₆ + b₇ = 0 + 0 + 0 + 1 = 1</code> (số <b>lẻ</b>, chia 2 dư <code>1</code>) ⇒ <b><code>s₄ = 1</code></b> (có lỗi trong <code>{4, 5, 6, 7}</code>!).</p>
      <p><b>Bước 2 (Xác định chính xác vị trí bit lỗi và khôi phục khung 7-bit sạch):</b> Vì có nhóm bị lẻ và đề cho tối đa <code>1</code> bit bị đảo, nên chắc chắn có đúng 1 bit tại vị trí <code>j</code> bị lỗi. Vị trí <code>j</code> phải đồng thời thuộc Nhóm 4 (<code>s₄ = 1</code>), không thuộc Nhóm 2 (<code>s₂ = 0</code>) và thuộc Nhóm 1 (<code>s₁ = 1</code>), tức biểu diễn nhị phân của <code>j</code> là <code>(s₄s₂s₁)₂ = (101)₂</code>:</p>
      <div class="math-block">j = 4 · s₄ + 2 · s₂ + 1 · s₁ = 4 × 1 + 2 × 0 + 1 × 1 = 5 &nbsp;⇒&nbsp; Bit b₅ bị đảo!</div>
      <p>Đảo ngược lại giá trị của bit thứ 5 từ <code>b₅ = 0</code> thành <code>b₅ = 1</code> (giữ nguyên 6 bit còn lại), ta khôi phục được khung 7 bit gốc mà tàu đã gửi là: <b><code>1 0 1 0 1 0 1</code></b>.</p>
      <p><b>Bước 3 (Trích xuất 4 bit dữ liệu <code>D = (b₃b₅b₆b₇)₂</code> và đổi sang hệ thập phân):</b> Lấy giá trị tại 4 vị trí dữ liệu trên khung đã sửa (<code>b₃ = 1, b₅ = 1, b₆ = 0, b₇ = 1</code>):</p>
      <div class="math-block">D = (1101)₂ = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰ = 8 + 4 + 0 + 1 = 13</div>
      <p><b>Bước 4 (Thử lại vào cả 3 điều kiện của đề gốc &amp; Kết luận):</b> Kiểm tra khung đã sửa <code>1 0 1 0 1 0 1</code>: Nhóm 1 có <code>1 + 1 + 1 + 1 = 4</code> (chẵn ✓); Nhóm 2 có <code>0 + 1 + 0 + 1 = 2</code> (chẵn ✓); Nhóm 4 có <code>0 + 1 + 0 + 1 = 2</code> (chẵn ✓), và chỉ khác chuỗi thu được <code>1 0 1 0 0 0 1</code> tại duy nhất 1 vị trí <code>b₅</code>! Vậy giá trị thập phân của dữ liệu gốc là <b><code>13</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Loại trừ Tập hợp 3 Vòng tròn Venn cực kỳ trực quan — Lớp 6 đọc cũng hiểu ngay!):</b> Không cần nhớ công thức đổi địa chỉ nhị phân <code>4·s₄ + 2·s₂ + s₁</code>, ta chỉ cần tìm xem con số nào từ <code>1..7</code> thỏa mãn cả 3 manh mối chẵn – lẻ vừa kiểm tra trên chuỗi <code>b₁..b₇ = 1 0 1 0 0 0 1</code>:</p>
      <p><b>Bước 2 (Lọc giao và hiệu của 3 tập hợp vị trí):</b><br/>
      • Manh mối 1: Tổng Nhóm 1 là <code>1 + 1 + 0 + 1 = 3</code> (bị lẻ) ⇒ Bit lỗi phải nằm trong tập <code>A = {1, 3, 5, 7}</code>.<br/>
      • Manh mối 2: Tổng Nhóm 4 là <code>0 + 0 + 0 + 1 = 1</code> (bị lẻ) ⇒ Bit lỗi cũng phải nằm trong tập <code>C = {4, 5, 6, 7}</code>.<br/>
      Lấy phần chung (giao) của hai tập <code>A</code> và <code>C</code>: chỉ còn lại 2 nghi phạm là <code>{1, 3, 5, 7} ∩ {4, 5, 6, 7} = {5, 7}</code>!<br/>
      • Manh mối 3: Tổng Nhóm 2 là <code>0 + 1 + 0 + 1 = 2</code> (vẫn chẵn — hoàn toàn trong sạch!) ⇒ Mọi vị trí trong <code>B = {2, 3, 6, 7}</code> đều vô tội, lập tức <b>loại nghi phạm số <code>7</code></b>!</p>
      <div class="math-block">({1, 3, 5, 7} ∩ {4, 5, 6, 7}) ∖ {2, 3, 6, 7} = {5} &nbsp;⇒&nbsp; Sửa b₅: 0 → 1 &nbsp;⇒&nbsp; D = (1101)₂ = <b>13</b></div>
    `,
    sol2Html: `
      <p><b>Bước 1 (Chứng minh vì sao nghiệm khôi phục chắc chắn là DUY NHẤT — Không bao giờ sửa nhầm sang từ mã khác!):</b> Nhiều bạn hỏi: <i>"Lỡ có một thông điệp hợp lệ khác cũng biến thành <code>1010001</code> sau 1 lỗi bit thì sao?"</i> Ta chứng minh điều đó không bao giờ xảy ra nhờ tính chất: <b>hai từ mã hợp lệ khác nhau bất kỳ của <code>Hamming(7, 4)</code> luôn khác nhau ở ít nhất <code>3</code> vị trí bit</b>!</p>
      <p><b>Bước 2 (Chứng minh khoảng cách tối thiểu bằng 3):</b> Nếu hai từ mã hợp lệ chỉ khác nhau ở <code>1</code> vị trí <code>j</code> thì các nhóm chứa <code>j</code> sẽ đổi tính chẵn lẻ (vô lý!); nếu chúng khác nhau ở <code>2</code> vị trí phân biệt <code>i ≠ j</code> thì vì biểu diễn nhị phân 3-bit của <code>i</code> và <code>j</code> khác nhau ở ít nhất 1 hàng (1, 2 hoặc 4), nhóm tương ứng với hàng đó chỉ chứa một trong hai vị trí <code>i, j</code> nên tổng nhóm đó bị lẻ (cũng vô lý!). Vậy hai từ mã hợp lệ luôn cách nhau <code>≥ 3</code> bit.</p>
      <p><b>Bước 3 (Áp dụng Bất đẳng thức Tam giác chốt đáp số):</b> Nếu có từ mã hợp lệ <code>c'</code> cũng cách chuỗi nhận <code>y = 1010001</code> tối đa <code>1</code> bit như <code>c = 1010101</code>, thì khoảng cách giữa <code>c</code> và <code>c'</code> không vượt quá <code>1 + 1 = 2 &lt; 3</code> ⇒ bắt buộc <code>c' ≡ c = 1010101</code>, cho dữ liệu duy nhất <code>D = (1101)₂ = <b>13</b></code>!</p>
    `
  });

  upgradeExam('416-2', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Từ mã 15-bit", "Số thông điệp <code>2ᵏ</code>" &amp; "Quả cầu sửa lỗi bán kính 1":</b><br/>
      • Bạn muốn truyền một thông điệp gốc dài <b><code>k</code> bit</b> (mỗi bit là <code>0</code> hoặc <code>1</code>, nên có tất cả <code>2 × 2 × ... × 2 = 2ᵏ</code> thông điệp gốc khác nhau). Để chống nhiễu, mỗi thông điệp được gắn thêm các bit kiểm tra thành một xâu dài <b><code>15</code> bit</b> gọi là một <b>từ mã</b> (vậy bộ mã có đúng <code>2ᵏ</code> từ mã phân biệt).<br/>
      • Toàn bộ thế giới các xâu nhị phân dài <code>15</code> bit (gồm cả từ mã đúng lẫn các xâu bị lỗi) có tổng cộng <b><code>2¹⁵ = 32768</code> xâu</b>.<br/>
      • <b>"Quả cầu bán kính 1" quanh một từ mã <code>c</code></b> chỉ đơn giản là danh sách tất cả các xâu 15-bit mà trạm thu có thể nhận được khi tàu gửi từ mã <code>c</code> đi với tối đa 1 bit lỗi: gồm <b><code>1</code> xâu nguyên vẹn (0 lỗi) + <code>15</code> xâu bị lật 1 trong 15 vị trí = <code>16</code> xâu</b>!</p>
      <ol>
        <li><b>Tại sao các "quả cầu 16 xâu" của <code>2ᵏ</code> từ mã tuyệt đối không được đè lên nhau?</b> Vì nếu có một xâu nhận được <code>y</code> vừa nằm trong quả cầu của từ mã <code>A</code>, vừa nằm trong quả cầu của từ mã <code>B</code>, khi máy thu nhận được <code>y</code> nó sẽ bó tay không biết tàu đã gửi <code>A</code> hay gửi <code>B</code>!</li>
        <li><b>Phép chia lũy thừa tìm ngay trần tối đa:</b> Tổng số xâu trong <code>2ᵏ</code> quả cầu rời nhau là <code>2ᵏ × 16</code> không thể vượt quá tổng kho <code>2¹⁵</code> xâu ⇒ <code>2ᵏ × 2⁴ ≤ 2¹⁵ ⇒ k ≤ 11</code>! Và nhớ phải chỉ ra cách đặt 4 bit kiểm tra để chứng minh <code>k = 11</code> thực sự lập được!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm kích thước "vùng phủ giải mã" của mỗi từ mã để thiết lập điều kiện rời nhau):</b> Không gian tất cả các xâu nhị phân có độ dài <code>n = 15</code> bit chứa tổng cộng <code>2¹⁵</code> xâu khác nhau. Bộ mã cần truyền <code>k</code> bit dữ liệu nên gồm <code>2ᵏ</code> từ mã hợp lệ <code>c₁, c₂, ..., c<sub>2ᵏ</sub></code>.<br/>
      Khi gửi đi một từ mã hợp lệ <code>c</code> và có tối đa <code>1</code> bit bị đảo trên đường truyền, xâu thu được ở đầu nhận rơi vào đúng một trong các trường hợp sau:<br/>
      • Không có bit nào bị lỗi: thu được chính xâu <code>c</code> (<code>1</code> xâu);<br/>
      • Có đúng 1 bit tại vị trí thứ <code>j</code> (<code>j ∈ {1, 2, ..., 15}</code>) bị đảo: thu được <code>15</code> xâu khác <code>c</code> ở đúng 1 vị trí.<br/>
      Gọi <code>B(c)</code> là tập hợp gồm <code>1 + 15 = 16</code> xâu này (quả cầu Hamming bán kính 1 tâm <code>c</code>). Để bộ giải mã luôn khôi phục chính xác từ mã gốc cho mọi trường hợp không lỗi hoặc lỗi 1 bit, mọi xâu thuộc <code>B(c)</code> đều phải được giải mã duy nhất về <code>c</code> — nghĩa là hai tập hợp <code>B(cᵢ)</code> và <code>B(cₘ)</code> của hai từ mã khác nhau bất kỳ <b>phải hoàn toàn rời nhau</b> (không có phần tử chung)!</p>
      <p><b>Bước 2 (Chứng minh chặn trên <code>k ≤ 11</code> bằng Bất đẳng thức Đóng gói Cầu):</b> Vì <code>2ᵏ</code> tập hợp rời nhau, mỗi tập hợp có đúng <code>16 = 2⁴</code> xâu và tất cả đều nằm trong không gian <code>2¹⁵</code> xâu, nên tổng số phần tử của chúng không vượt quá <code>2¹⁵</code>:</p>
      <div class="math-block">2<sup>k</sup> × 16 ≤ 2¹⁵ &nbsp;⇔&nbsp; 2<sup>k</sup> × 2⁴ ≤ 2¹⁵ &nbsp;⇔&nbsp; 2<sup>k+4</sup> ≤ 2¹⁵ &nbsp;⇔&nbsp; k + 4 ≤ 15 &nbsp;⇔&nbsp; k ≤ 11</div>
      <p><b>Bước 3 (Xây dựng tường minh bộ mã <code>Hamming(15, 11)</code> chứng minh <code>k = 11</code> tồn tại thật):</b> Ta chỉ ra giao thức đạt đúng <code>k = 11</code> bit dữ liệu và <code>4</code> bit kiểm tra trên khung 15 bit <code>(b₁, b₂, ..., b₁₅)</code>:<br/>
      • Đặt <code>11</code> bit dữ liệu tự do (có <code>2¹¹</code> cách chọn) vào 11 vị trí không phải lũy thừa của 2: <code>{3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15}</code>.<br/>
      • Đặt <code>4</code> bit kiểm tra chẵn ở 4 vị trí lũy thừa của 2 là <code>b₁, b₂, b₄, b₈</code>: viết mỗi chỉ số vị trí <code>j ∈ {1..15}</code> dưới dạng nhị phân 4-bit <code>(j₈j₄j₂j₁)₂</code> (từ <code>0001₂</code> đến <code>1111₂</code>), rồi chọn duy nhất:<br/>
      &nbsp;&nbsp;– <code>b₁</code> sao cho tổng các <code>bⱼ</code> có <code>j₁ = 1</code> (tức <code>{1,3,5,7,9,11,13,15}</code>) là số chẵn;<br/>
      &nbsp;&nbsp;– <code>b₂</code> sao cho tổng các <code>bⱼ</code> có <code>j₂ = 1</code> (tức <code>{2,3,6,7,10,11,14,15}</code>) là số chẵn;<br/>
      &nbsp;&nbsp;– <code>b₄</code> sao cho tổng các <code>bⱼ</code> có <code>j₄ = 1</code> (tức <code>{4,5,6,7,12,13,14,15}</code>) là số chẵn;<br/>
      &nbsp;&nbsp;– <code>b₈</code> sao cho tổng các <code>bⱼ</code> có <code>j₈ = 1</code> (tức <code>{8,9,10,11,12,13,14,15}</code>) là số chẵn.<br/>
      Khi thu chuỗi 15-bit, tính 4 số dư chia 2 của 4 nhóm được <code>(s₈s₄s₂s₁)₂</code>: nếu bằng <code>0000₂ = 0</code> là không có lỗi; nếu khác 0 thì giá trị thập phân <code>8s₈ + 4s₄ + 2s₂ + s₁ ∈ {1..15}</code> chỉ ra chính xác vị trí duy nhất bị đảo để sửa lại 100%!</p>
      <p><b>Bước 4 (Kiểm tra độ khớp hoàn hảo &amp; Kết luận):</b> Với <code>k = 11</code>, ta có <code>2¹¹ × 16 = 2048 × 16 = 32768 = 2¹⁵</code> (2048 quả cầu lát kín khít 100% không gian 32768 xâu không dư một khe hở nào!). Vậy giá trị nguyên lớn nhất của <code>k</code> là <b><code>11</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Nguyên lý Chuồng bồ câu Dirichlet trên Số bit kiểm tra chẩn đoán lỗi <code>r = 15 − k</code>):</b><br/>
      • Trên khung dài <code>15</code> bit có <code>k</code> bit mang dữ liệu gốc, vậy số bit dư ra dùng để kiểm tra lỗi là <code>r = 15 − k</code> bit.<br/>
      • Hãy đứng ở góc nhìn của chiếc máy thu dưới mặt đất: từ <code>r</code> phương trình kiểm tra tính nhất quán giữa dữ liệu và <code>r</code> bit kiểm tra, máy thu rút ra một "phiếu xét nghiệm chẩn đoán lỗi" (Syndrome) gồm <code>r</code> kết quả Đúng/Sai (<code>0</code> hoặc <code>1</code>). Với <code>r</code> bit kết quả nhị phân, tối đa chỉ có thể tạo ra <b><code>2ʳ</code> mã chẩn đoán phân biệt</b>!<br/>
      • Trong khi đó, có bao nhiêu "tình trạng bệnh" khác nhau của gói tin 15-bit mà máy thu bắt buộc phải phân biệt rạch ròi không được nhầm lẫn?<br/>
      &nbsp;&nbsp;– <code>1</code> tình trạng "Khỏe mạnh hoàn toàn (không có bit nào lỗi)";<br/>
      &nbsp;&nbsp;– Cộng với <code>15</code> tình trạng "Bit ở vị trí số <code>1</code> bị hỏng", "Bit ở vị trí số <code>2</code> bị hỏng", ..., "Bit ở vị trí số <code>15</code> bị hỏng".<br/>
      Tổng cộng có đúng <b><code>1 + 15 = 16</code> tình trạng</b> khác nhau!<br/>
      • Theo Nguyên lý Chuồng bồ câu Dirichlet: muốn 16 tình trạng không có hai tình trạng nào nhận chung một mã chẩn đoán, số mã chẩn đoán phải lớn hơn hoặc bằng 16: <code>2ʳ ≥ 16 = 2⁴ ⇔ r ≥ 4 ⇔ 15 − k ≥ 4 ⇔ k ≤ 11</code>. Kết hợp cách dựng mã <code>Hamming(15, 11)</code> dùng 4 bit kiểm tra ở vị trí <code>1, 2, 4, 8</code>, chốt giá trị lớn nhất <b><code>k = 11</code></b>!</p>
    `
  });

  upgradeExam('416-3', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh "Khoảng cách Hamming" &amp; Cú lừa của phép chia <code>32 ÷ 6 = 5</code>:</b><br/>
      • <b>Khoảng cách Hamming <code>d(u, v)</code></b> giữa hai xâu nhị phân 5-bit chỉ là đặt hai xâu nằm chồng thẳng cột lên nhau rồi <b>đếm xem có bao nhiêu cột mà chữ số trên khác chữ số dưới</b> (ví dụ <code>00000</code> và <code>00111</code> giống nhau ở 2 cột đầu, khác nhau ở 3 cột cuối nên khoảng cách bằng <code>3</code>).<br/>
      • Ký hiệu tổ hợp ${binom('5', '2')} <code>= (5 × 4) ÷ 2 = 10</code> là số cặp xâu khác nhau lấy từ một nhóm <code>5</code> xâu.</p>
      <ol>
        <li><b>Tại sao bài toán này nổi tiếng vì đánh gục 80% thí sinh áp dụng máy móc "Cận đóng gói cầu"?</b> Hai xâu cách nhau <code>≥ 3</code> bit thì hai quả cầu bán kính 1 (mỗi quả gồm <code>1 + 5 = 6</code> xâu) không giao nhau; tổng cộng có <code>2⁵ = 32</code> xâu, lấy <code>32 ÷ 6 = 5</code> dư 2 chỉ chứng minh được <code>Số xâu ≤ 5</code> — rất nhiều bạn vội điền <code>5</code> và <b>sai ngay lập tức</b>! (Giống như hộp diện tích 32 cm² chưa chắc xếp vừa 5 hình chữ thập 6 cm² mà không đè lên nhau!).</li>
        <li><b>Làm sao chứng minh <code>5</code> xâu là bất khả thi?</b> Giả sử xếp được <code>5</code> xâu thành bảng <code>5 × 5</code>: tổng khoảng cách 10 cặp hàng một mặt phải <code>≥ 10 × 3 = 30</code>, mặt khác đếm theo 5 cột tối đa chỉ đạt <code>5 × (2 × 3) = 30</code>! Dấu bằng ép <b>mọi cặp xâu đều cách nhau ĐÚNG 3 bit</b>, dẫn tới 3 xâu bất kỳ có tổng khoảng cách <code>3 + 3 + 3 = 9</code> (số lẻ) — vô lý vì tổng khoảng cách của 3 xâu nhị phân luôn là <b>số CHẴN</b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chỉ ra một tập hợp gồm đúng <code>4</code> xâu thỏa mãn để khẳng định đáp số <code>≥ 4</code>):</b> Xét tập hợp gồm <code>4</code> xâu nhị phân độ dài 5 bit sau:</p>
      <div class="math-block">C₄ = { 00000, &nbsp; 00111, &nbsp; 11001, &nbsp; 11110 }</div>
      <p>Kiểm tra trực tiếp tất cả <code>(4 × 3)/2 = 6</code> cặp xâu trong <code>C₄</code>:<br/>
      • <code>d(00000, 00111) = 3</code>; &nbsp; <code>d(00000, 11001) = 3</code>; &nbsp; <code>d(00000, 11110) = 4</code>;<br/>
      • <code>d(00111, 11001) = 4</code> (khác ở cột 1, 2, 3, 4); &nbsp; <code>d(00111, 11110) = 3</code> (khác ở cột 1, 2, 5);<br/>
      • <code>d(11001, 11110) = 3</code> (khác ở cột 3, 4, 5).<br/>
      Cả 6 cặp đều có khoảng cách Hamming từ <code>3</code> trở lên (thỏa mãn 100%!).</p>
      <p><b>Bước 2 (Giả sử phản chứng chọn được <code>5</code> xâu và đếm tổng khoảng cách <code>T</code> bằng hai cách):</b> Giả sử tồn tại tập <code>C</code> gồm <code>5</code> xâu 5-bit đôi một có khoảng cách <code>≥ 3</code>. Viết 5 xâu thành một bảng gồm <code>5</code> hàng và <code>5</code> cột, rồi tính tổng khoảng cách <code>T</code> của tất cả ${binom('5', '2')} <code>= (5 × 4)/2 = 10</code> cặp hàng:<br/>
      • <i>Đếm theo từng cặp hàng:</i> Mỗi cặp trong 10 cặp có khoảng cách <code>≥ 3</code> nên <code>T ≥ 10 × 3 = 30</code>.<br/>
      • <i>Đếm theo từng cột dọc:</i> Giả sử cột thứ <code>j</code> có <code>a</code> chữ số <code>0</code> và <code>5 − a</code> chữ số <code>1</code> (với <code>a ∈ {0, 1, 2, 3, 4, 5}</code>). Hai hàng khác nhau ở cột <code>j</code> khi một hàng mang số <code>0</code> và hàng kia mang số <code>1</code>, nên số cặp hàng khác nhau tại cột <code>j</code> là tích <code>a × (5 − a)</code>. Thử <code>a = 0..5</code> thì <code>a(5 − a) ∈ {0, 4, 6, 6, 4, 0}</code> luôn <code>≤ 6</code>! Cộng trên cả 5 cột suy ra:</p>
      <div class="math-block">30 ≤ T ≤ 5 × 6 = 30 &nbsp;⇒&nbsp; T = 30</div>
      <p><b>Bước 3 (Rút ra mâu thuẫn Chẵn – Lẻ trên tam giác 3 xâu bất kỳ):</b> Để dấu bằng <code>T = 30</code> xảy ra, tất cả 10 cặp xâu trong <code>C</code> đều không được vượt quá 3, tức <b>mọi cặp hai xâu bất kỳ đều phải có khoảng cách đúng bằng <code>3</code></b>! Chọn 3 xâu bất kỳ <code>u, v, w ∈ C</code> và xét tổng <code>S = d(u, v) + d(v, w) + d(w, u)</code>:<br/>
      • Theo trên, <code>S = 3 + 3 + 3 = 9</code> (là một <b>số LẺ</b>).<br/>
      • Mặt khác, nhìn vào từng cột dọc thứ <code>j</code> của 3 xâu <code>(uⱼ, vⱼ, wⱼ)</code>: nếu cả 3 bit giống nhau (<code>000</code> hoặc <code>111</code>) thì cột đó đóng góp <code>0 + 0 + 0 = 0</code> vào <code>S</code>; nếu có 2 bit giống nhau và 1 bit khác (như <code>001</code> hay <code>110</code>) thì bit khác tạo ra đúng 2 cặp lệch nên cột đó đóng góp <code>0 + 1 + 1 = 2</code> vào <code>S</code>. Ở mọi cột, mức đóng góp vào <code>S</code> luôn là số chẵn (<code>0</code> hoặc <code>2</code>), nên cộng cả 5 cột lại thì <b><code>S</code> bắt buộc phải là một số CHẴN</b> — mâu thuẫn trực tiếp với <code>S = 9</code>! Vậy không thể chọn được 5 xâu.</p>
      <p><b>Bước 4 (Kết luận):</b> Đã chỉ ra tập <code>4</code> xâu hợp lệ và chứng minh <code>5</code> xâu bất khả thi, vậy số xâu nhiều nhất chọn được là <b><code>4</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phép Đảo cột đưa 1 xâu về <code>00000</code> &amp; Đếm số bit <code>1</code> — Ngắn gọn chỉ trong 6 dòng!):</b><br/>
      • <i>Nhận xét bất biến cực hay:</i> Nếu trên bảng các xâu đã chọn, bạn chọn một cột bất kỳ rồi đảo ngược toàn bộ bit ở cột đó (<code>0 ↔ 1</code> cho tất cả các xâu cùng lúc), thì ở cột đó hai xâu vốn giống nhau vẫn giống nhau, hai xâu vốn khác nhau vẫn khác nhau ⇒ <b>Khoảng cách Hamming giữa mọi cặp xâu không hề thay đổi</b>!<br/>
      • Nhờ vậy, lấy một xâu đầu tiên <code>c₁</code> trong tập đã chọn: ở những cột nào mà <code>c₁</code> đang có bit <code>1</code>, ta đảo cột đó để biến xâu thứ nhất thành <b><code>c₁ = 00000</code></b>!<br/>
      • Lúc này, mọi xâu còn lại trong tập phải cách <code>00000</code> ít nhất <code>3</code> bit — nghĩa là mỗi xâu còn lại phải chứa <b>ít nhất <code>3</code> chữ số <code>1</code></b> (chia vào hai nhóm: nhóm có <code>4</code> hoặc <code>5</code> số 1, và nhóm có đúng <code>3</code> số 1):<br/>
      &nbsp;&nbsp;– <b>Nhóm có <code>≥ 4</code> chữ số 1 (chứa tối đa <code>0</code> hoặc <code>1</code> chữ số 0):</b> Chỉ chọn được <b>tối đa <code>1</code> xâu</b>! Vì hai xâu thuộc nhóm này có tổng cộng tối đa <code>1 + 1 = 2</code> chữ số 0 trên 5 vị trí, nên ít nhất <code>3</code> vị trí còn lại cả hai đều cùng mang số 1 (chúng chỉ khác nhau tối đa <code>2 &lt; 3</code> vị trí!).<br/>
      &nbsp;&nbsp;– <b>Nhóm có đúng <code>3</code> chữ số 1 (tức có đúng <code>2</code> chữ số 0):</b> Hai xâu cùng có 3 số 1 luôn có khoảng cách chẵn, nên muốn cách nhau <code>≥ 3</code> thì phải cách nhau <code>4</code> bit — điều này đòi hỏi <b>2 vị trí mang số 0 của xâu này phải hoàn toàn rời với 2 vị trí mang số 0 của xâu kia</b>! Trên 5 cột chỉ xếp được tối đa <code>⌊5 ÷ 2⌋ = 2</code> cặp vị trí rời nhau (ví dụ cặp cột <code>{1, 2}</code> và cặp cột <code>{3, 4}</code>), nên nhóm này chọn được <b>tối đa <code>2</code> xâu</b>!<br/>
      • Cộng tối đa cả tập: <code>1 (xâu 00000) + 1 (nhóm ≥ 4 số 1) + 2 (nhóm 3 số 1) = <b>4 xâu</b></code> (khớp đúng bộ <code>00000, 11110, 00111, 11001</code>)!</p>
    `
  });

  upgradeExam('416-4', {
    thinkingHtml: `
      <p><b>0. Giải nghĩa nhanh Lưới kiểm tra chẵn lẻ 2 chiều <code>4 × 4</code> &amp; Ký hiệu tổ hợp ${binom('4', '2')}:</b><br/>
      • Trên bảng <code>4</code> hàng × <code>4</code> cột gồm <code>16</code> ô bit (<code>0</code> hoặc <code>1</code>), ban đầu tổng các số <code>1</code> trên mỗi hàng và trên mỗi cột đều là <b>số CHẴN</b>.<br/>
      • Mỗi khi một ô <code>(hàng i, cột j)</code> bị nhiễu đảo bit (<code>0 → 1</code> tăng tổng thêm <code>+1</code>, hoặc <code>1 → 0</code> giảm tổng đi <code>−1</code>), nó làm thay đổi tính chẵn lẻ (từ chẵn sang lẻ, hoặc từ lẻ về lại chẵn) của đúng <b>hàng <code>i</code></b> và <b>cột <code>j</code></b>!<br/>
      • Ký hiệu <b>${binom('4', '2')} <code>= (4 × 3) ÷ 2 = 6</code></b> là số cách chọn ra một cặp <code>2</code> hàng khác nhau từ <code>4</code> hàng (cụ thể 6 cặp là: <code>{1,2}, {1,3}, {1,4}, {2,3}, {2,4}, {3,4}</code>).</p>
      <ol>
        <li><b>Khi nào máy thu bị "qua mặt" hoàn toàn (mẫu lỗi lọt lưới không bị phát hiện)?</b> Khi và chỉ khi sau khi các ô lỗi bị đảo bit, <b>tất cả 4 hàng và tất cả 4 cột đều bị đảo một SỐ CHẴN lần</b> (tức mỗi hàng chỉ được chứa <code>0, 2</code> hoặc <code>4</code> ô lỗi; mỗi cột cũng chỉ được chứa <code>0, 2</code> hoặc <code>4</code> ô lỗi)!</li>
        <li><b>Hình dáng bắt buộc của <code>4</code> ô lỗi lọt lưới:</b> Không thể nhét cả <code>4</code> ô lỗi vào chung 1 hàng (vì khi đó 4 cột mỗi cột bị dính lẻ <code>1</code> ô lỗi — còi báo động kêu ngay!). Vậy phải có đúng <b><code>2</code> hàng</b> mỗi hàng chứa <code>2</code> ô lỗi, và hai ô ở hàng dưới phải nằm thẳng ngay dưới hai ô ở hàng trên tạo thành <b>4 đỉnh góc của một Hình chữ nhật</b>!</li>
      </ol>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển điều kiện "lọt lưới" về tính chẵn của số ô lỗi trên mỗi hàng và mỗi cột):</b> Gọi <code>E</code> là tập hợp gồm đúng <code>4</code> ô bị đảo bit trên bảng <code>4 × 4</code>. Mỗi ô bị đảo bit làm tổng các bit của hàng chứa nó và cột chứa nó thay đổi <code>+1</code> hoặc <code>−1</code>. Do ban đầu mọi hàng và mọi cột đều có tổng chẵn, nên sau khi đảo các ô trong <code>E</code>, một hàng (hoặc một cột) vẫn giữ tổng chẵn khi và chỉ khi nó bị thay đổi một <b>số chẵn lần</b> — nghĩa là mỗi hàng trong 4 hàng và mỗi cột trong 4 cột đều phải chứa <b><code>0</code>, <code>2</code> hoặc <code>4</code> ô</b> của tập <code>E</code>.</p>
      <p><b>Bước 2 (Chứng minh <code>E</code> lọt lưới khi và chỉ khi 4 ô của <code>E</code> là 4 góc của một hình chữ nhật):</b><br/>
      • <i>Loại khả năng có 1 hàng chứa cả 4 ô lỗi:</i> Nếu có một hàng chứa cả <code>4</code> ô của <code>E</code> (và 3 hàng kia chứa <code>0</code> ô), thì cả 4 cột từ cột 1 đến cột 4 đều có mặt đúng <code>1</code> ô của <code>E</code> (số lẻ!) ⇒ Cả 4 cột đều biến thành tổng lẻ và bị phát hiện lỗi ngay lập tức!<br/>
      • <i>Suy ra phân bố theo hàng:</i> Mỗi hàng chỉ có thể chứa <code>0</code> hoặc <code>2</code> ô của <code>E</code>. Vì tổng số ô lỗi là <code>|E| = 4</code>, bắt buộc phải có đúng <b><code>2</code> hàng</b> phân biệt (gọi là hàng <code>r₁</code> và hàng <code>r₂</code>) mà mỗi hàng chứa đúng <code>2</code> ô lỗi, còn hai hàng kia chứa <code>0</code> ô lỗi.<br/>
      • <i>Khớp cột giữa hai hàng <code>r₁</code> và <code>r₂</code>:</i> Giả sử 2 ô lỗi trên hàng <code>r₁</code> nằm ở hai cột <code>c₁</code> và <code>c₂</code>. Để cột <code>c₁</code> và cột <code>c₂</code> không bị lẻ (chỉ có 1 ô lỗi), mỗi cột này cần nhận thêm ít nhất 1 ô lỗi nữa từ hàng <code>r₂</code>; mà hàng <code>r₂</code> chỉ có vỏn vẹn <code>2</code> ô lỗi nên cả 2 ô lỗi của hàng <code>r₂</code> <b>bắt buộc phải đặt đúng vào hai cột <code>c₁</code> và <code>c₂</code></b>! Khi đó <code>E = {(r₁, c₁), (r₁, c₂), (r₂, c₁), (r₂, c₂)}</code> chính là 4 góc của một hình chữ nhật (ngược lại mọi bộ 4 góc như vậy đều có 2 ô trên <code>r₁, r₂</code>, 2 ô trên <code>c₁, c₂</code> và 0 ô trên các hàng/cột khác nên lọt lưới 100%!).</p>
      <p><b>Bước 3 (Đếm số hình chữ nhật 4 góc trên lưới <code>4 × 4</code> bằng quy tắc nhân):</b> Mỗi mẫu lỗi 4-bit lọt lưới được xác định duy nhất bởi việc chọn <code>2</code> hàng bất kỳ trong <code>4</code> hàng và chọn độc lập <code>2</code> cột bất kỳ trong <code>4</code> cột:</p>
      <div class="math-block">Số mẫu lỗi = ${binom('4', '2')} × ${binom('4', '2')} = ${frac('4 × 3', '2')} × ${frac('4 × 3', '2')} = 6 × 6 = 36 (mẫu lỗi)</div>
      <p><b>Bước 4 (Thử lại bằng một mẫu lỗi thực tế &amp; Kết luận):</b> Giả sử tàu gửi bảng <code>4 × 4</code> toàn chữ số <code>0</code> (mọi hàng, cột tổng bằng 0 chẵn) và 4 góc <code>(1,1), (1,4), (3,1), (3,4)</code> bị nhiễu thành <code>1</code>: khi đó hàng 1 và hàng 3 có tổng <code>1 + 0 + 0 + 1 = 2</code> (chẵn ✓), hàng 2 và 4 tổng <code>0</code> (chẵn ✓), cột 1 và cột 4 tổng <code>2</code> (chẵn ✓), cột 2 và 3 tổng <code>0</code> (chẵn ✓) — máy thu hoàn toàn không phát hiện được! Vậy có tất cả <b><code>36</code></b> mẫu lỗi gồm 4 ô bit lọt lưới.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Liệt kê Quy tắc Nhân 3 bước từ Hàng trên xuống Hàng dưới không cần công thức Tổ hợp):</b><br/>
      • Ta xây dựng một mẫu lỗi 4-bit lọt lưới theo đúng 3 bước chọn tuần tự:<br/>
      &nbsp;&nbsp;– <b>Bước chọn 1 (Chọn 2 hàng có lỗi trong 4 hàng đánh số 1, 2, 3, 4):</b> Liệt kê trực tiếp toàn bộ các cặp hàng <code>(hàng trên, hàng dưới)</code> là <code>(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)</code> → có đúng <b><code>6</code> cách</b>.<br/>
      &nbsp;&nbsp;– <b>Bước chọn 2 (Đặt 2 ô lỗi lên hàng trên):</b> Trong 4 ô của hàng trên (cột 1, 2, 3, 4), liệt kê các cặp cột đặt lỗi là <code>(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)</code> → có đúng <b><code>6</code> cách</b>.<br/>
      &nbsp;&nbsp;– <b>Bước chọn 3 (Đặt 2 ô lỗi còn lại xuống hàng dưới):</b> Lúc này hai cột vừa chọn ở hàng trên đang bị lẻ (mỗi cột có 1 lỗi). Để "chữa cháy" làm chẵn lại cả hai cột đó bằng đúng 2 ô lỗi còn lại của hàng dưới, ta bị <b>ép buộc chỉ có duy nhất <code>1</code> cách</b> là đặt 2 ô lỗi thẳng cột ngay bên dưới 2 ô của hàng trên!<br/>
      • Nhân số cách của cả 3 bước: <code>6 × 6 × 1 = <b>36 mẫu lỗi</b></code>!<br/>
      • <i>(Mở rộng thú vị trong Khoa học Máy tính: Trên bảng tổng quát <code>m × n</code>, số mẫu lỗi 4-bit nhỏ nhất lọt lưới luôn bằng ${binom('m', '2')} × ${binom('n', '2')}; chính vì 3 lỗi trở xuống không thể tạo thành 4 góc hình chữ nhật nên mã chẵn lẻ 2 chiều luôn phát hiện được 100% mọi chùm lỗi từ <code>1, 2</code> đến <code>3</code> bit!).</i></p>
    `
  });
})();
