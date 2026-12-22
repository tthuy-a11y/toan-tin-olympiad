/* V26 — ĐÁP ÁN & LỜI GIẢI SIÊU CHI TIẾT TỪNG DÒNG KHỐI LỚP 9 (64 ĐỀ) */
(function () {
  const probs = window.PROBLEMS_DATA || [];
  if (!probs.length) return;
  const { frac, binom } = window.MATH_HELPERS;
  const byId = {};
  probs.forEach(p => { byId[p.id] = p; });

  function upgradeDetailedV26(key, data) {
    const [idStr, exStr] = key.split('-');
    const p = byId[parseInt(idStr, 10)];
    if (!p) return;
    const ex = parseInt(exStr, 10);
    const target = ex === 1 ? p : p['exam' + ex];
    if (!target) return;

    if (data.finalAnswerHtml) target.finalAnswerHtml = data.finalAnswerHtml;
    if (data.answerCalcHtml) target.answerCalcHtml = data.answerCalcHtml;
    if (data.answerVerifyHtml) target.answerVerifyHtml = data.answerVerifyHtml;
    if (data.thinkingHtml) target.thinkingHtml = data.thinkingHtml;

    if (ex === 1) {
      if (data.solutionHtml && p.solutions && p.solutions[0]) p.solutions[0].bodyHtml = data.solutionHtml;
      if (data.sol1Html && p.solutions && p.solutions[1]) p.solutions[1].bodyHtml = data.sol1Html;
      if (data.sol2Html && p.solutions && p.solutions[2]) p.solutions[2].bodyHtml = data.sol2Html;
    } else {
      if (data.solutionHtml) target.solutionHtml = data.solutionHtml;
      if (data.secondWayHtml) target.secondWayHtml = data.secondWayHtml;
    }
  }

  upgradeDetailedV26('405-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>17</b> (cặp nghiệm nguyên không âm duy nhất <b>(x, y) = (6, 11)</b>). Xét đồng dư mod 3 ép mũ chẵn <code>x = 2k</code>, tách tích ước số <code>(y − 2ᵏ)(y + 2ᵏ) = 57 = 3 × 19</code> tìm được <code>x = 6, y = 11</code> nên tổng <code>x + y = 17</code>.`,
    answerCalcHtml: `Xét mod 3 suy ra <code>x = 2k</code>. Giải hệ ước dương <code>(y − 2ᵏ)(y + 2ᵏ) = 57</code> ứng với cặp <code>(3, 19)</code> được <code>2ᵏ = 8 ⇒ k = 3</code>, nên <code>x = 6, y = 11</code> và tổng <code><b>17</b></code>.`,
    answerVerifyHtml: `Thử lại cặp số nguyên không âm <code>(6, 11)</code> vào đề gốc: Vế trái <code>= 2⁶ + 57 = 64 + 57 = 121</code>, Vế phải <code>= 11² = 121</code> (khớp tuyệt đối, tổng bằng <code>17</code>).`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh mọi số chính phương <code>y²</code> chia cho 3 không bao giờ dư 2):</b> Để biết vì sao vế trái bị ràng buộc về số mũ, trước hết ta khảo sát số dư của bình phương một số nguyên <code>y</code> bất kỳ khi chia cho <code>3</code>. Mọi số nguyên <code>y</code> chỉ thuộc đúng một trong ba dạng số dư sau:</p>
      <ul>
        <li>Nếu <code>y</code> chia hết cho <code>3</code> (đặt <code>y = 3m</code> với <code>m ∈ ℤ</code>) thì <code>y² = (3m)² = 9m² = 3 × (3m²)</code> ⇒ chia cho <code>3</code> <b>dư <code>0</code></b>.</li>
        <li>Nếu <code>y</code> chia cho <code>3</code> dư <code>1</code> (đặt <code>y = 3m + 1</code>) thì <code>y² = 9m² + 6m + 1 = 3(3m² + 2m) + 1</code> ⇒ chia cho <code>3</code> <b>dư <code>1</code></b>.</li>
        <li>Nếu <code>y</code> chia cho <code>3</code> dư <code>2</code> (đặt <code>y = 3m + 2</code>) thì <code>y² = 9m² + 12m + 4 = 3(3m² + 4m + 1) + 1</code> ⇒ chia cho <code>3</code> cũng <b>dư <code>1</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi số chính phương <code>y²</code> khi chia cho <code>3</code> chỉ có thể nhận số dư <code>0</code> hoặc <code>1</code>, tức <code>y² mod 3 ∈ {0, 1}</code>.</p>
      <p><b>Bước 2 (Xét số dư vế trái <code>2ˣ + 57</code> khi chia cho 3 để ép <code>x</code> là số chẵn):</b> Ta chọn chia cho <code>3</code> vì hằng số <code>57 = 3 × 19</code> chia hết cho <code>3</code>, nên cộng thêm <code>57</code> không làm thay đổi số dư của <code>2ˣ</code> khi chia cho <code>3</code>. Quan sát chu kỳ số dư của <code>2ˣ</code> theo chẵn – lẻ:</p>
      <ul>
        <li>Các số mũ chẵn: <code>2⁰ = 1</code> (chia 3 dư <code>1</code>), <code>2² = 4</code> (chia 3 dư <code>1</code>), <code>2⁴ = 16</code> (chia 3 dư <code>1</code>). Tổng quát với <code>x = 2k</code>: <code>2²ᵏ = 4ᵏ ≡ 1ᵏ = 1 (mod 3)</code>.</li>
        <li>Các số mũ lẻ: <code>2¹ = 2</code> (chia 3 dư <code>2</code>), <code>2³ = 8</code> (chia 3 dư <code>2</code>), <code>2⁵ = 32</code> (chia 3 dư <code>2</code>). Tổng quát với <code>x = 2k + 1</code>: <code>2<sup>2k+1</sup> = 2 × 4ᵏ ≡ 2 × 1 = 2 (mod 3)</code>.</li>
        <li>Nếu <code>x</code> lẻ thì vế trái <code>2ˣ + 57</code> chia cho <code>3</code> dư <code>2</code>, mâu thuẫn hoàn toàn với kết quả Bước 1 của vế phải <code>y²</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Số mũ <code>x</code> bắt buộc phải là số tự nhiên chẵn: đặt <code>x = 2k</code> với <code>k ∈ {0, 1, 2, ...}</code>.</p>
      <p><b>Bước 3 (Đưa về hằng đẳng thức Hiệu hai bình phương và phân tích ước của <code>57</code>):</b> Thay <code>x = 2k</code> vào phương trình gốc, chú ý lũy thừa mũ chẵn <code>2²ᵏ = (2ᵏ)²</code> trở thành một bình phương đúng nên ta chuyển sang vế phải để ghép với <code>y²</code>:</p>
      <div class="math-block">(2ᵏ)² + 57 = y² &nbsp;⇔&nbsp; y² − (2ᵏ)² = 57 &nbsp;⇔&nbsp; (y − 2ᵏ)(y + 2ᵏ) = 57</div>
      <ul>
        <li>Vì đề bài yêu cầu <code>y ≥ 0</code> nguyên và ta luôn có <code>2ᵏ ≥ 1</code> với mọi <code>k ≥ 0</code>, nên thừa số thứ hai thỏa mãn <code>y + 2ᵏ ≥ 1 &gt; 0</code>.</li>
        <li>Vì tích hai thừa số nguyên bằng <code>57 &gt; 0</code> và <code>y + 2ᵏ &gt; 0</code>, thừa số thứ nhất <code>y − 2ᵏ</code> cũng phải nguyên dương; đồng thời <code>y + 2ᵏ − (y − 2ᵏ) = 2 · 2ᵏ &gt; 0</code> nên <code>0 &lt; y − 2ᵏ &lt; y + 2ᵏ</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Hai biểu thức <code>(y − 2ᵏ)</code> và <code>(y + 2ᵏ)</code> phải là một cặp ước nguyên dương <code>(d₁, d₂)</code> của <code>57 = 3 × 19</code> với <code>d₁ &lt; d₂</code>, chỉ có đúng 2 cặp là <code>(1, 57)</code> và <code>(3, 19)</code>.</p>
      <p><b>Bước 4 (Giải chi tiết từng cặp ước để tìm <code>k, x, y</code>):</b> Với mỗi cặp ước, ta lấy thừa số lớn trừ thừa số nhỏ để khử <code>y</code> và cô lập lũy thừa <code>2ᵏ</code>:</p>
      <ul>
        <li><b>Trường hợp 1:</b> <code>y − 2ᵏ = 1</code> và <code>y + 2ᵏ = 57</code>. Trừ vế theo vế: <code>(y + 2ᵏ) − (y − 2ᵏ) = 57 − 1 ⇒ 2 · 2ᵏ = 56 ⇒ 2ᵏ = 28</code>. Vì dãy lũy thừa của <code>2</code> là <code>1, 2, 4, 8, 16, 32, ...</code> không chứa số <code>28</code> nên không tồn tại số tự nhiên <code>k</code> (Loại).</li>
        <li><b>Trường hợp 2:</b> <code>y − 2ᵏ = 3</code> và <code>y + 2ᵏ = 19</code>. Trừ vế theo vế: <code>(y + 2ᵏ) − (y − 2ᵏ) = 19 − 3 ⇒ 2 · 2ᵏ = 16 ⇒ 2ᵏ = 8 = 2³</code>. Từ đây suy ra duy nhất <code>k = 3</code>, kéo theo <code>x = 2k = 2 × 3 = 6</code> và <code>y = 3 + 2³ = 3 + 8 = 11</code> (Nhận).</li>
      </ul>
      <p>✅ <b>Chốt Bước 4:</b> Tìm được cặp nghiệm nguyên không âm duy nhất là <code>(x, y) = (6, 11)</code>.</p>
      <p><b>Bước 5 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 6</code> và <code>y = 11</code> trực tiếp vào phương trình ban đầu: vế trái <code>2⁶ + 57 = 64 + 57 = 121</code>; vế phải <code>11² = 121</code> (khớp tuyệt đối và <code>6 ≥ 0, 11 ≥ 0</code>). Vậy tổng cần tìm là <code>x + y = 6 + 11 = <b>17</b></code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Ép số mũ chẵn <code>x = 2k</code> bằng số dư khi chia cho 3):</b> Tương tự Cách 1, do <code>57 = 3 × 19 ⋮ 3</code> và mọi số chính phương <code>y²</code> chia cho <code>3</code> chỉ dư <code>0</code> hoặc <code>1</code>, nếu <code>x</code> lẻ thì <code>2ˣ + 57 ≡ 2 (mod 3)</code> vô nghiệm. Vậy <code>x = 2k</code> (với <code>k ≥ 0</code> nguyên) và phương trình trở thành <code>y² = (2ᵏ)² + 57</code>.</p>
      <p><b>Bước 2 (Dùng kỹ thuật Kẹp giữa hai số chính phương liên tiếp để khóa chặt miền <code>k</code>):</b> Xét bình phương nguyên ngay liền sau <code>(2ᵏ)²</code> là <code>(2ᵏ + 1)² = (2ᵏ)² + 2 · 2ᵏ + 1</code>. Hiệu giữa nó và <code>(2ᵏ)²</code> bằng <code>2 · 2ᵏ + 1</code>. Khi <code>k ≥ 5</code> thì <code>2ᵏ ≥ 2⁵ = 32</code>, kéo theo <code>2 · 2ᵏ + 1 ≥ 65 &gt; 57</code>. Khi đó với mọi <code>k ≥ 5</code>:</p>
      <div class="math-block">(2ᵏ)² &lt; (2ᵏ)² + 57 &lt; (2ᵏ)² + 2 · 2ᵏ + 1 = (2ᵏ + 1)²</div>
      <p>Vì giữa hai số chính phương liên tiếp <code>A²</code> và <code>(A + 1)²</code> không tồn tại bất kỳ số chính phương nào khác, toàn bộ miền vô hạn <code>k ≥ 5</code> bị loại sạch!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo trên 5 giá trị <code>k ∈ {0, 1, 2, 3, 4}</code>):</b> Ta kiểm tra trực tiếp từng giá trị còn lại:</p>
      <ul>
        <li><code>k = 0 (x = 0)</code>: <code>y² = 1 + 57 = 58</code> (không chính phương); <code>k = 1 (x = 2)</code>: <code>y² = 4 + 57 = 61</code> (không chính phương).</li>
        <li><code>k = 2 (x = 4)</code>: <code>y² = 16 + 57 = 73</code> (không chính phương); <code>k = 4 (x = 8)</code>: <code>y² = 256 + 57 = 313</code> (<code>17² = 289 &lt; 313 &lt; 324 = 18²</code>, loại).</li>
        <li><code>k = 3 (x = 6)</code>: <code>y² = 64 + 57 = 121 = 11² ⇒ y = 11</code> (Nhận duy nhất!).</li>
      </ul>
      <p>Đối chiếu hoàn toàn khớp với Cách 1: nghiệm duy nhất <code>(x, y) = (6, 11)</code> cho tổng <code>x + y = <b>17</b></code>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Khảo sát riêng ba số mũ nhỏ <code>x ∈ {0, 1, 2}</code> để đẩy lên miền <code>x ≥ 3</code>):</b> Thay lần lượt các giá trị <code>x = 0, 1, 2</code> vào biểu thức <code>2ˣ + 57</code>:</p>
      <ul>
        <li>Với <code>x = 0</code>: <code>2⁰ + 57 = 58</code>; với <code>x = 1</code>: <code>2¹ + 57 = 59</code>; với <code>x = 2</code>: <code>2² + 57 = 61</code>.</li>
        <li>Cả ba số <code>58, 59, 61</code> đều nằm lọt giữa hai bình phương liên tiếp <code>7² = 49</code> và <code>8² = 64</code> nên đều vô nghiệm. Suy ra bắt buộc <code>x ≥ 3</code>.</li>
      </ul>
      <p><b>Bước 2 (Phối hợp đồng dư <code>mod 8</code> và <code>mod 3</code> để định dạng tính chẵn lẻ và số mũ):</b> Khi <code>x ≥ 3</code>, lũy thừa <code>2ˣ = 8 · 2<sup>x−3</sup></code> chia hết cho <code>8</code>, còn <code>57 = 8 × 7 + 1 ≡ 1 (mod 8)</code>. Do đó <code>y² = 2ˣ + 57 ≡ 1 (mod 8)</code> (xác nhận <code>y</code> bắt buộc là số lẻ). Đồng thời xét theo <code>mod 3</code>, từ <code>y² ≡ 1, 0 (mod 3)</code> và <code>57 ≡ 0 (mod 3)</code> suy ra <code>2ˣ ≡ 1 (mod 3)</code>, ép <code>x = 2k</code> chẵn (với <code>k ≥ 2</code> do <code>x ≥ 3</code>).</p>
      <div class="math-block">(y − 2ᵏ)(y + 2ᵏ) = 57 = 3 × 19 &nbsp;⇒&nbsp; y − 2ᵏ = 3, &nbsp;y + 2ᵏ = 19</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lưu ý với <code>k ≥ 2</code> thì <code>2ᵏ ≥ 4</code>, do đó nếu chọn cặp ước <code>(1, 57)</code> sẽ cho <code>2ᵏ = (57 − 1) ÷ 2 = 28</code> không là lũy thừa của <code>2</code>; chỉ cặp ước <code>(3, 19)</code> cho <code>2ᵏ = (19 − 3) ÷ 2 = 8 = 2³ ⇒ k = 3 ⇒ x = 6</code> và <code>y = 11</code> (thỏa <code>11² = 121 ≡ 1 (mod 8)</code>). Tổng <code>x + y = 6 + 11 = <b>17</b></code> khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('405-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>n = 4</b>. Hoàn thành bình phương <code>A = (n + 1)² + 11 = k²</code> đưa về tích hai ước nguyên dương <code>(k − n − 1)(k + n + 1) = 11 = 1 × 11</code>, giải hệ bậc nhất thu được duy nhất <code>n = 4</code> (khi đó <code>A = 36 = 6²</code>).`,
    answerCalcHtml: `Đặt <code>n² + 2n + 12 = k² (k ∈ ℕ*)</code> đưa về <code>(k − n − 1)(k + n + 1) = 11</code>. Cặp ước dương duy nhất <code>(1, 11)</code> cho <code>2(n + 1) = 10 ⇒ <b>n = 4</b></code>.`,
    answerVerifyHtml: `Thử lại <code>n = 4 ∈ ℕ*</code> vào biểu thức đề gốc: <code>A = 4² + 2(4) + 12 = 36 = 6²</code> là số chính phương; mọi <code>n ≥ 5</code> đều bị kẹp giữa hai bình phương liên tiếp.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập phương trình chính phương &amp; Hoàn thành bình phương phần ẩn <code>n</code>):</b> Yêu cầu tìm số nguyên dương <code>n ≥ 1</code> để <code>A = n² + 2n + 12</code> là một số chính phương tương đương với việc tồn tại số nguyên dương <code>k ≥ 1</code> (do <code>A &gt; 0</code>) sao cho <code>n² + 2n + 12 = k²</code>. Ta tách hằng số <code>12 = 1 + 11</code> vì hai hạng tử đầu <code>n² + 2n</code> chỉ cần bù thêm đúng <code>1</code> là khớp hằng đẳng thức bình phương của một tổng:</p>
      <ul>
        <li>Nhóm ba hạng tử đầu: <code>(n² + 2n + 1) + 11 = k²</code>.</li>
        <li>Thu gọn hằng đẳng thức: <code>(n + 1)² + 11 = k²</code>.</li>
      </ul>
      <div class="math-block">n² + 2n + 12 = k² &nbsp;⇔&nbsp; (n + 1)² + 11 = k² &nbsp;⇔&nbsp; k² − (n + 1)² = 11</div>
      <p>✅ <b>Chốt Bước 1:</b> Phương trình bậc hai theo <code>n</code> đã chuyển hoàn toàn về hiệu hai bình phương bằng số nguyên tố <code>11</code>.</p>
      <p><b>Bước 2 (Phân tích thành nhân tử &amp; Đánh giá dấu, thứ tự lớn nhỏ của hai ước số):</b> Áp dụng hằng đẳng thức <code>X² − Y² = (X − Y)(X + Y)</code> với <code>X = k</code> và <code>Y = n + 1</code>, phương trình viết thành:</p>
      <div class="math-block">(k − (n + 1))(k + (n + 1)) = 11 &nbsp;⇔&nbsp; (k − n − 1)(k + n + 1) = 11</div>
      <p>Để tránh phải xét các cặp ước âm hoặc hoán vị thừa thãi, ta đánh giá chặt dấu và độ lớn của hai thừa số nguyên này:</p>
      <ul>
        <li>Vì <code>k ≥ 1</code> và <code>n ≥ 1</code> là hai số nguyên dương, thừa số thứ hai thỏa mãn <code>k + n + 1 ≥ 1 + 1 + 1 = 3 &gt; 0</code>.</li>
        <li>Vì tích của hai thừa số bằng <code>11 &gt; 0</code> mà thừa số thứ hai dương, thừa số thứ nhất <code>k − n − 1</code> bắt buộc cũng phải nguyên dương (<code>k − n − 1 ≥ 1</code>).</li>
        <li>So sánh hiệu giữa thừa số thứ hai và thừa số thứ nhất: <code>(k + n + 1) − (k − n − 1) = 2(n + 1) ≥ 4 &gt; 0</code>, suy ra nghiêm ngặt <code>0 &lt; k − n − 1 &lt; k + n + 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Hai nhân tử là cặp ước nguyên dương <code>(ước nhỏ, ước lớn)</code> của số nguyên tố <code>11</code>, do đó chỉ có duy nhất một khả năng là <code>1 × 11</code>.</p>
      <p><b>Bước 3 (Giải hệ hai phương trình bậc nhất tìm <code>n</code> và <code>k</code>):</b> Từ phân tích duy nhất của số nguyên tố <code>11 = 1 × 11</code>, ta lập hệ phương trình tương đương:</p>
      <ul>
        <li>Phương trình ước nhỏ: <code>k − n − 1 = 1</code> &nbsp;(1).</li>
        <li>Phương trình ước lớn: <code>k + n + 1 = 11</code> &nbsp;(2).</li>
        <li>Lấy phương trình (2) trừ đi phương trình (1) vế theo vế để triệt tiêu hoàn toàn ẩn phụ <code>k</code>: <code>(k + n + 1) − (k − n − 1) = 11 − 1 ⇒ 2(n + 1) = 10 ⇒ n + 1 = 5 ⇒ n = 4</code>.</li>
        <li>Thay ngược <code>n = 4</code> vào (1) để kiểm tra tính nguyên dương của <code>k</code>: <code>k = 1 + n + 1 = 1 + 4 + 1 = 6 ∈ ℕ*</code> (thỏa mãn mọi điều kiện!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Hệ ước số cho nghiệm nguyên dương duy nhất <code>n = 4</code> (ứng với căn bậc hai <code>k = 6</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>n = 4</code> trực tiếp vào biểu thức ban đầu: <code>A = 4² + 2 × 4 + 12 = 16 + 8 + 12 = 36 = 6²</code> (đúng là một số chính phương!). Vậy số nguyên dương duy nhất cần tìm là <b><code>n = 4</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập chặn dưới tự nhiên từ dạng hoàn thành bình phương):</b> Ta sử dụng Nguyên lý Kẹp giữa hai số chính phương liên tiếp (giữa <code>m²</code> và <code>(m + 1)²</code> không có bất kỳ số chính phương nào). Viết lại biểu thức đề bài dưới dạng <code>A = n² + 2n + 12 = (n + 1)² + 11</code>. Vì cộng thêm <code>11 &gt; 0</code> nên với mọi số nguyên dương <code>n ≥ 1</code>, ta luôn có chặn dưới nghiêm ngặt <code>A &gt; (n + 1)²</code>.</p>
      <p><b>Bước 2 (So sánh <code>A</code> với bình phương liền kề <code>(n + 2)²</code> để chặn trên miền <code>n</code>):</b> Khai triển bình phương nguyên ngay tiếp theo sau <code>(n + 1)²</code> là <code>(n + 2)² = n² + 4n + 4</code>, rồi xét hiệu số giữa <code>(n + 2)²</code> và <code>A</code>:</p>
      <div class="math-block">(n + 2)² − A = (n² + 4n + 4) − (n² + 2n + 12) = 2n − 8 = 2(n − 4)</div>
      <ul>
        <li>Với mọi <code>n ≥ 5</code>: hiệu <code>2(n − 4) ≥ 2 &gt; 0 ⇒ A &lt; (n + 2)²</code>. Kết hợp Bước 1 ta được <code>(n + 1)² &lt; A &lt; (n + 2)²</code>, nên <code>A</code> bị kẹp chặt giữa hai bình phương liên tiếp và không thể là số chính phương!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo trên tập hữu hạn <code>n ∈ {1, 2, 3, 4}</code>):</b> Chỉ còn đúng 4 số nguyên dương nhỏ cần kiểm tra trực tiếp:</p>
      <ul>
        <li><code>n = 1 ⇒ A = 1 + 2 + 12 = 15</code> (loại); &nbsp;<code>n = 2 ⇒ A = 4 + 4 + 12 = 20</code> (loại); &nbsp;<code>n = 3 ⇒ A = 9 + 6 + 12 = 27</code> (loại).</li>
        <li><code>n = 4 ⇒</code> hiệu <code>2(4 − 4) = 0</code> nên <code>A</code> chạm khít bình phương <code>(4 + 2)² = 6² = 36</code> (Nhận!).</li>
      </ul>
      <p>Đối chiếu khớp hoàn toàn với Cách 1: giá trị nguyên dương duy nhất là <b><code>n = 4</code></b>.</p>
    `
  });

  upgradeDetailedV26('405-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>p = 3</b> (hoặc <b>3</b>). Thử <code>p = 2</code> cho <code>8</code> là hợp số, thử <code>p = 3</code> cho <code>2³ + 3² = 17</code> là số nguyên tố; còn mọi số nguyên tố <code>p &gt; 3</code> đều lẻ và không chia hết cho <code>3</code> nên tổng luôn chia hết cho <code>3</code>.`,
    answerCalcHtml: `Thử <code>p = 2 ⇒ 8</code> (loại), <code>p = 3 ⇒ 17</code> (nhận). Với mọi nguyên tố <code>p &gt; 3</code>: <code>2ᵖ ≡ 2 (mod 3)</code> và <code>p² ≡ 1 (mod 3) ⇒ (2ᵖ + p²) ⋮ 3</code> nên duy nhất <b><code>p = 3</code></b>.`,
    answerVerifyHtml: `Thử lại <code>p = 3</code>: cả <code>3</code> và <code>2³ + 3² = 17</code> đều nguyên tố. Kiểm chứng thêm <code>p = 5</code> ra <code>57 = 3 × 19</code> và <code>p = 7</code> ra <code>177 = 3 × 59</code> đều là hợp số.`,
    solutionHtml: `
      <p><b>Bước 1 (Khảo sát thực nghiệm các số nguyên tố nhỏ để phát hiện quy luật chia hết cho 3):</b> Trong các bài toán số nguyên tố chứa lũy thừa mũ <code>2ᵖ</code>, các số nguyên tố nhỏ <code>p = 2</code> và <code>p = 3</code> thường có tính chất chẵn lẻ hoặc chia hết đặc biệt khác hẳn phần còn lại, nên ta luôn tính trực tiếp để quan sát quy luật:</p>
      <ul>
        <li>Với <code>p = 2</code> (số nguyên tố chẵn duy nhất): <code>2² + 2² = 4 + 4 = 8 = 2 × 4</code>. Vì <code>8 &gt; 2</code> và chia hết cho <code>2</code> nên <code>8</code> là hợp số ⇒ <b>Loại <code>p = 2</code></b>.</li>
        <li>Với <code>p = 3</code>: <code>2³ + 3² = 8 + 9 = 17</code>. Kiểm tra các ước nguyên tố không vượt quá <code>√17 ≈ 4.12</code> là <code>2</code> và <code>3</code> đều thấy <code>17</code> không chia hết ⇒ <code>17</code> là số nguyên tố ⇒ <b>Nhận <code>p = 3</code></b>.</li>
        <li>Thử nháp thêm <code>p = 5</code> được <code>2⁵ + 5² = 32 + 25 = 57 = 3 × 19</code> (chia hết cho <code>3</code>!); <code>p = 7</code> được <code>128 + 49 = 177 = 3 × 59</code> (cũng chia hết cho <code>3</code>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Phát hiện <code>p = 3</code> thỏa mãn đề bài, đồng thời dự đoán mọi số nguyên tố <code>p &gt; 3</code> đều làm cho <code>2ᵖ + p²</code> chia hết cho <code>3</code>.</p>
      <p><b>Bước 2 (Xác lập hai tính chất bất biến của mọi số nguyên tố <code>p &gt; 3</code>):</b> Bây giờ ta chứng minh dự đoán trên một cách chặt chẽ cho mọi số nguyên tố <code>p &gt; 3</code>. Vì <code>p</code> là số nguyên tố lớn hơn <code>3</code> nên <code>p</code> đồng thời mang hai đặc tính số học bắt buộc:</p>
      <ul>
        <li><b>Tính lẻ của số mũ:</b> Vì <code>p &gt; 2</code> và <code>p</code> nguyên tố nên <code>p</code> không thể chia hết cho <code>2</code> ⇒ <code>p</code> luôn là số nguyên dương lẻ, đặt <code>p = 2k + 1</code> với <code>k ∈ ℕ, k ≥ 2</code>.</li>
        <li><b>Không chia hết cho 3:</b> Vì <code>p &gt; 3</code> và <code>p</code> nguyên tố nên <code>p</code> không thể chia hết cho <code>3</code> ⇒ khi chia <code>p</code> cho <code>3</code> chỉ có hai khả năng về số dư là dư <code>1</code> hoặc dư <code>2</code>, viết gọn là <code>p = 3m ± 1</code> với <code>m ∈ ℕ*</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Mọi nguyên tố <code>p &gt; 3</code> đều có dạng mũ lẻ <code>p = 2k + 1</code> và đồng thời có dạng <code>p = 3m ± 1</code> theo mô-đun <code>3</code>.</p>
      <p><b>Bước 3 (Tính riêng số dư của <code>p²</code> và <code>2ᵖ</code> khi chia cho 3 rồi cộng ghép):</b> Ta tách biểu thức <code>2ᵖ + p²</code> thành hai hạng tử và tìm số dư khi chia cho <code>3</code> của từng hạng tử không bỏ bước:</p>
      <ul>
        <li>Xét hạng tử bình phương <code>p²</code>: thay <code>p = 3m ± 1</code> vào được <code>p² = (3m ± 1)² = 9m² ± 6m + 1 = 3(3m² ± 2m) + 1</code> ⇒ <code>p²</code> luôn chia cho <code>3</code> <b>dư <code>1</code></b>, tức <code>p² ≡ 1 (mod 3)</code>.</li>
        <li>Xét hạng tử lũy thừa <code>2ᵖ</code>: thay <code>p = 2k + 1</code> vào được <code>2ᵖ = 2<sup>2k+1</sup> = 2 × (2²)ᵏ = 2 × 4ᵏ</code>. Vì <code>4 = 3 + 1 ≡ 1 (mod 3)</code> nên nâng lên lũy thừa bậc <code>k</code> ta có <code>4ᵏ ≡ 1ᵏ = 1 (mod 3)</code>; nhân hai vế với <code>2</code> suy ra <code>2ᵖ = 2 × 4ᵏ ≡ 2 × 1 = 2 (mod 3)</code> ⇒ <code>2ᵖ</code> luôn chia cho <code>3</code> <b>dư <code>2</code></b>.</li>
      </ul>
      <div class="math-block">2<sup>p</sup> + p² ≡ 2 + 1 = 3 ≡ 0 (mod 3) &nbsp;⇒&nbsp; (2<sup>p</sup> + p²) ⋮ 3 &nbsp;&nbsp;(với mọi số nguyên tố p &gt; 3)</div>
      <p>Mặt khác, với mọi <code>p &gt; 3</code> thì <code>2ᵖ + p² &gt; 2³ + 3² = 17 &gt; 3</code>. Một số tự nhiên lớn hơn <code>3</code> mà lại chia hết cho <code>3</code> thì có ít nhất ba ước dương khác nhau là <code>1, 3</code> và chính nó, nên chắc chắn là <b>hợp số</b>!</p>
      <p>✅ <b>Chốt Bước 3:</b> Toàn bộ các số nguyên tố <code>p &gt; 3</code> đều bị loại hoàn toàn vì làm biểu thức nhận giá trị hợp số.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu cả ba miền <code>p = 2</code> (ra <code>8</code> hợp số), <code>p = 3</code> (ra <code>17</code> nguyên tố) và <code>p &gt; 3</code> (ra hợp số chia hết cho <code>3</code>), ta khẳng định có duy nhất một số nguyên tố thỏa mãn bài toán là <b><code>p = 3</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kiểm tra hai giá trị biên <code>p = 2, p = 3</code> và tách thêm bớt hằng số <code>1</code>):</b> Thay trực tiếp <code>p = 2</code> được <code>2² + 2² = 8</code> (hợp số, loại); thay <code>p = 3</code> được <code>2³ + 3² = 17</code> (số nguyên tố, nhận). Với mọi số nguyên tố <code>p &gt; 3</code>, ta biết <code>p</code> là số lẻ và <code>p</code> không chia hết cho <code>3</code>. Không cần dùng ký hiệu đồng dư <code>mod</code>, ta cộng thêm <code>1</code> vào <code>2ᵖ</code> và trừ <code>1</code> ở <code>p²</code>:</p>
      <div class="math-block">2<sup>p</sup> + p² = (2<sup>p</sup> + 1) + (p² − 1) = (2<sup>p</sup> + 1<sup>p</sup>) + (p − 1)(p + 1)</div>
      <p><b>Bước 2 (Phân tích nhân tử thuần Đại số chứng minh từng ngoặc đều chia hết cho 3):</b></p>
      <ul>
        <li>Ở ngoặc thứ nhất, vì <code>p</code> là số nguyên dương lẻ nên áp dụng hằng đẳng thức tổng hai lũy thừa bậc lẻ <code>aᵖ + bᵖ</code> với <code>a = 2, b = 1</code>: <code>2ᵖ + 1 = (2 + 1)(2<sup>p−1</sup> − 2<sup>p−2</sup> + ··· − 2 + 1) = 3 · M</code> (với <code>M ∈ ℤ</code>) ⇒ luôn chia hết cho <code>3</code>.</li>
        <li>Ở ngoặc thứ hai, ba số <code>(p − 1), p, (p + 1)</code> là ba số nguyên liên tiếp nên chắc chắn có đúng một số chia hết cho <code>3</code>. Vì <code>p &gt; 3</code> nguyên tố nên <code>p</code> không chia hết cho <code>3</code>, buộc một trong hai thừa số <code>(p − 1)</code> hoặc <code>(p + 1)</code> phải chia hết cho <code>3</code> ⇒ tích <code>(p − 1)(p + 1)</code> luôn chia hết cho <code>3</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tổng của hai số nguyên cùng chia hết cho <code>3</code> là <code>(2ᵖ + 1) + (p − 1)(p + 1)</code> bắt buộc chia hết cho <code>3</code>; mà với <code>p &gt; 3</code> thì <code>2ᵖ + p² &gt; 17 &gt; 3</code> nên luôn là hợp số. Đối chiếu hai phương pháp đều khẳng định nghiệm duy nhất là <b><code>p = 3</code></b>.</p>
    `
  });

  upgradeDetailedV26('405-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>n = 3</b>. Kẹp đa thức bậc bốn <code>P(n) = n⁴ + 2n³ + 2n² + 2n + 10</code> giữa hai số chính phương liên tiếp <code>(n² + n)²</code> và <code>(n² + n + 1)²</code> loại mọi <code>n ≥ 4</code>, còn trong <code>{1, 2, 3}</code> chỉ <code>n = 3</code> thỏa mãn.`,
    answerCalcHtml: `Vì <code>P(n) &gt; (n² + n)²</code> với mọi <code>n ≥ 1</code> và <code>(n² + n + 1)² − P(n) = n² − 9 &gt; 0</code> với mọi <code>n ≥ 4</code>, thử <code>{1, 2, 3}</code> được duy nhất <b><code>n = 3</code></b>.`,
    answerVerifyHtml: `Thử lại <code>n = 3 ∈ ℕ*</code> vào đề gốc: <code>P(3) = 81 + 54 + 18 + 6 + 10 = 169 = 13²</code> (chính phương); trong khi <code>P(1) = 17</code>, <code>P(2) = 54</code>, <code>P(4) = 426</code> đều không chính phương.`,
    solutionHtml: `
      <p><b>Bước 1 (Tìm bình phương cơ sở <code>(n² + n)²</code> để khóa chặn dưới với mọi <code>n ≥ 1</code>):</b> Đa thức <code>P(n) = n⁴ + 2n³ + 2n² + 2n + 10</code> có bậc bốn với hai hạng tử dẫn đầu là <code>n⁴ + 2n³</code>. Nhớ hằng đẳng thức <code>(n² + an)² = n⁴ + 2an³ + a²n²</code>, để khớp hệ số <code>2n³</code> ta chọn ngay <code>a = 1</code>, tức lấy bình phương cơ sở là <code>(n² + n)² = n⁴ + 2n³ + n²</code>. Xét hiệu giữa <code>P(n)</code> và <code>(n² + n)²</code>:</p>
      <div class="math-block">P(n) − (n² + n)² = (n⁴ + 2n³ + 2n² + 2n + 10) − (n⁴ + 2n³ + n²) = n² + 2n + 10</div>
      <ul>
        <li>Vì <code>n ≥ 1</code> là số nguyên dương nên mỗi hạng tử của phần hiệu đều dương: <code>n² + 2n + 10 ≥ 1² + 2(1) + 10 = 13 &gt; 0</code>.</li>
        <li>Từ <code>P(n) − (n² + n)² &gt; 0</code> suy ra bất đẳng thức chặn dưới nghiêm ngặt <code>P(n) &gt; (n² + n)²</code> đúng với mọi <code>n ∈ ℕ*</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với mọi số nguyên dương <code>n ≥ 1</code>, đa thức <code>P(n)</code> luôn lớn hơn hẳn số chính phương <code>(n² + n)²</code>.</p>
      <p><b>Bước 2 (Khai triển số chính phương liền kề ngay sau <code>(n² + n + 1)²</code> để tạo chặn trên):</b> Vì phần dư <code>n² + 2n + 10</code> chỉ có bậc hai với hệ số đầu bằng <code>1</code> (nhỏ hơn bước nhảy bậc hai <code>2(n² + n) + 1</code> sang bình phương kế tiếp khi <code>n</code> đủ lớn), ta đem <code>P(n)</code> so sánh trực tiếp với bình phương nguyên sát ngay sau <code>(n² + n)²</code> là <code>(n² + n + 1)²</code>:</p>
      <ul>
        <li>Áp dụng <code>(A + 1)² = A² + 2A + 1</code> với <code>A = n² + n</code>: <code>(n² + n + 1)² = (n⁴ + 2n³ + n²) + 2(n² + n) + 1 = n⁴ + 2n³ + 3n² + 2n + 1</code>.</li>
        <li>Lấy <code>(n² + n + 1)²</code> trừ đi <code>P(n)</code> để khử sạch cả ba bậc <code>n⁴, 2n³, 2n</code>:</li>
      </ul>
      <div class="math-block">(n² + n + 1)² − P(n) = (n⁴ + 2n³ + 3n² + 2n + 1) − (n⁴ + 2n³ + 2n² + 2n + 10) = n² − 9</div>
      <p>✅ <b>Chốt Bước 2:</b> Khoảng cách từ <code>P(n)</code> tới bình phương kế tiếp <code>(n² + n + 1)²</code> thu gọn tuyệt đẹp thành hiệu <code>n² − 9</code>.</p>
      <p><b>Bước 3 (Biện luận kẹp loại toàn bộ miền vô hạn <code>n ≥ 4</code> và thử trực tiếp <code>n ∈ {1, 2, 3}</code>):</b> Dựa vào dấu của <code>n² − 9</code>, ta chia tập các số nguyên dương thành hai miền rõ rệt:</p>
      <ul>
        <li><b>Miền <code>n ≥ 4</code>:</b> Khi đó <code>n² ≥ 16 ⇒ n² − 9 ≥ 7 &gt; 0 ⇒ P(n) &lt; (n² + n + 1)²</code>. Ghép với kết quả Bước 1 ta được <code>(n² + n)² &lt; P(n) &lt; (n² + n + 1)²</code>. Vì <code>(n² + n)</code> và <code>(n² + n + 1)</code> là hai số nguyên liên tiếp nên giữa bình phương của chúng không thể tồn tại số chính phương nào ⇒ <b>Loại toàn bộ <code>n ≥ 4</code></b>!</li>
        <li><b>Với <code>n = 1</code>:</b> <code>P(1) = 1 + 2 + 2 + 2 + 10 = 17</code> (<code>4² = 16 &lt; 17 &lt; 25 = 5²</code>, không chính phương ⇒ Loại).</li>
        <li><b>Với <code>n = 2</code>:</b> <code>P(2) = 16 + 16 + 8 + 4 + 10 = 54</code> (<code>7² = 49 &lt; 54 &lt; 64 = 8²</code>, không chính phương ⇒ Loại).</li>
        <li><b>Với <code>n = 3</code>:</b> Hiệu <code>n² − 9 = 3² − 9 = 0</code>, tức <code>P(3) = (3² + 3 + 1)² = 13² = 169</code> là số chính phương ⇒ <b>Nhận <code>n = 3</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Duy nhất giá trị <code>n = 3</code> làm cho <code>P(n)</code> thoát khỏi bẫy kẹp và chạm đúng số chính phương <code>13²</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>n = 3</code> vào biểu thức gốc: <code>P(3) = 3⁴ + 2 × 3³ + 2 × 3² + 2 × 3 + 10 = 81 + 54 + 18 + 6 + 10 = 169 = 13²</code> (khớp 100%!). Vậy số nguyên dương duy nhất cần tìm là <b><code>n = 3</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đặt ẩn phụ <code>t = n² + n</code> để hạ đa thức bậc 4 về tam thức bậc 2 theo <code>t</code>):</b> Quan sát cụm <code>n⁴ + 2n³ + n² = (n² + n)²</code>, ta đặt biến nguyên dương <code>t = n² + n</code> (với <code>n ≥ 1</code> thì <code>t ≥ 2</code>). Khi đó tách phần còn lại <code>n² + 2n + 10 = (n² + n) + (n + 10) = t + n + 10</code>, giúp viết lại <code>P(n)</code> cực gọn:</p>
      <div class="math-block">P(n) = t² + t + n + 10 &nbsp;&nbsp;(với t = n² + n ∈ ℕ*)</div>
      <p><b>Bước 2 (Sử dụng tính rời rạc của số chính phương để rút bất phương trình bậc hai gọn nhẹ):</b> Vì <code>t + n + 10 &gt; 0</code> nên <code>P(n) &gt; t²</code>. Muốn số nguyên <code>P(n)</code> là một số chính phương, nó bắt buộc phải lớn hơn hoặc bằng số chính phương nhỏ nhất đứng sau <code>t²</code> là <code>(t + 1)² = t² + 2t + 1</code>:</p>
      <ul>
        <li>Thiết lập điều kiện cần: <code>P(n) ≥ (t + 1)² ⇔ t² + t + n + 10 ≥ t² + 2t + 1</code>.</li>
        <li>Thu gọn hai vế: <code>n + 9 ≥ t</code>. Thay trả lại <code>t = n² + n</code> vào được <code>n + 9 ≥ n² + n ⇔ n² ≤ 9</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>n</code> nguyên dương và <code>n² ≤ 9</code> nên <code>n</code> chỉ có thể thuộc <code>{1, 2, 3}</code>. Tại <code>n = 3</code> thì <code>n² = 9</code> đạt dấu bằng <code>P(3) = (t + 1)² = (12 + 1)² = 13² = 169</code> (nhận); còn tại <code>n = 1</code> (<code>P(1) = 17</code>) và <code>n = 2</code> (<code>P(2) = 54</code>) đều không chính phương. Đối chiếu với Cách 1 khẳng định nghiệm duy nhất là <b><code>n = 3</code></b>.</p>
    `
  });

  upgradeDetailedV26('409-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 nghiệm</b> (gồm các số nguyên dương <code>n ∈ {1989, 1995, 2007, 2013}</code>). Đánh giá tổng chữ số chặn miền <code>1987 ≤ n ≤ 2023</code>, kết hợp đồng dư <code>3n ≡ 2025 ≡ 0 (mod 9) ⇒ n ⋮ 3</code> lọc ra đúng 4 nghiệm thỏa mãn.`,
    answerCalcHtml: `Từ <code>1 ≤ S(n) ≤ 28</code> và <code>1 ≤ S(S(n)) ≤ 10</code> suy ra <code>1987 ≤ n ≤ 2023</code>. Vì <code>n + S(n) + S(S(n)) ≡ 3n ≡ 0 (mod 9) ⇒ n ⋮ 3</code>, thử 12 bội số được <b>4</b> nghiệm.`,
    answerVerifyHtml: `Thử lại trực tiếp cả 4 số vào phương trình gốc: <code>1989 + 27 + 9 = 2025</code>, <code>1995 + 24 + 6 = 2025</code>, <code>2007 + 9 + 9 = 2025</code>, <code>2013 + 6 + 6 = 2025</code> (khớp 100%).`,
    solutionHtml: `
      <p><b>Bước 1 (Đánh giá cận trên và cận dưới để khoanh vùng chặt miền chứa <code>n</code>):</b> Trong phương trình <code>n + S(n) + S(S(n)) = 2025</code>, bản thân số <code>n</code> đóng góp phần lớn giá trị còn tổng các chữ số <code>S(n)</code> và <code>S(S(n))</code> rất nhỏ. Ta tìm chặn trên và chặn dưới của chúng không bỏ bước:</p>
      <ul>
        <li>Vì <code>n ≥ 1</code> nguyên dương nên <code>S(n) ≥ 1</code> và <code>S(S(n)) ≥ 1</code>, suy ra chặn trên ngay lập tức: <code>n = 2025 − S(n) − S(S(n)) ≤ 2025 − 1 − 1 = 2023</code>.</li>
        <li>Xét mọi số nguyên dương <code>1 ≤ n ≤ 2023</code>: nếu <code>1 ≤ n ≤ 1999</code> thì tổng chữ số lớn nhất đạt tại <code>n = 1999</code> với <code>S(1999) = 1 + 9 + 9 + 9 = 28</code>; còn nếu <code>2000 ≤ n ≤ 2023</code> thì tổng chữ số lớn nhất đạt tại <code>2019</code> với <code>S(2019) = 12 &lt; 28</code>. Do đó luôn có <code>1 ≤ S(n) ≤ 28</code>.</li>
        <li>Đặt <code>k = S(n) ∈ [1, 28]</code>: trong các số tự nhiên từ <code>1</code> đến <code>28</code>, tổng chữ số đạt giá trị lớn nhất tại <code>k = 19</code> hoặc <code>k = 28</code> đều bằng <code>10</code>, nên luôn có <code>1 ≤ S(S(n)) ≤ 10</code>.</li>
        <li>Thay hai giá trị lớn nhất này vào phương trình: <code>n = 2025 − S(n) − S(S(n)) ≥ 2025 − 28 − 10 = 1987</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi nghiệm nguyên dương <code>n</code> nếu tồn tại đều phải nằm trong đoạn hẹp <code>1987 ≤ n ≤ 2023</code> (chỉ gồm 37 số tự nhiên).</p>
      <p><b>Bước 2 (Sử dụng tính chất đồng dư <code>mod 9</code> của tổng chữ số để sàng bội số của 3):</b> Để không phải thử cả 37 số, ta áp dụng bổ đề nền tảng của hệ thập phân: mọi số tự nhiên <code>m</code> và tổng các chữ số <code>S(m)</code> của nó luôn có cùng số dư khi chia cho <code>9</code> (tức <code>m − S(m) ⋮ 9</code>):</p>
      <ul>
        <li>Áp dụng lần thứ nhất cho <code>n</code>: <code>S(n) ≡ n (mod 9)</code>.</li>
        <li>Áp dụng lần thứ hai cho số <code>S(n)</code>: <code>S(S(n)) ≡ S(n) ≡ n (mod 9)</code>.</li>
      </ul>
      <div class="math-block">n + S(n) + S(S(n)) ≡ n + n + n = 3n (mod 9) &nbsp;⇒&nbsp; 3n ≡ 2025 (mod 9)</div>
      <p>Vì <code>2025</code> có tổng chữ số <code>2 + 0 + 2 + 5 = 9</code> chia hết cho <code>9</code>, nên <code>3n</code> bắt buộc phải chia hết cho <code>9</code>, nghĩa là tồn tại số nguyên <code>q</code> sao cho <code>3n = 9q ⇔ n = 3q</code>.</p>
      <p>✅ <b>Chốt Bước 2:</b> Ẩn số <code>n</code> bắt buộc phải chia hết cho <code>3</code>, rút gọn danh sách từ 37 số xuống chỉ còn đúng <code>12</code> bội số của <code>3</code> thuộc đoạn <code>[1987, 2023]</code>.</p>
      <p><b>Bước 3 (Kiểm tra tường minh toàn bộ 12 bội số của 3 trong đoạn <code>[1987, 2023]</code>):</b> Bội nhỏ nhất của <code>3</code> từ <code>1987</code> trở lên là <code>1989</code> (vì <code>1 + 9 + 8 + 9 = 27 ⋮ 3</code>) và lớn nhất không quá <code>2023</code> là <code>2022</code>:</p>
      <ul>
        <li><b>Nhóm 4 ứng viên đầu <code>19xx</code>:</b><br/>
        • <code>n = 1989</code>: <code>S(1989) = 27, S(27) = 9 ⇒ 1989 + 27 + 9 = 2025</code> (<b>Nhận #1</b>).<br/>
        • <code>n = 1992</code>: <code>S(1992) = 21, S(21) = 3 ⇒ 1992 + 21 + 3 = 2016 ≠ 2025</code> (Loại).<br/>
        • <code>n = 1995</code>: <code>S(1995) = 24, S(24) = 6 ⇒ 1995 + 24 + 6 = 2025</code> (<b>Nhận #2</b>).<br/>
        • <code>n = 1998</code>: <code>S(1998) = 27, S(27) = 9 ⇒ 1998 + 27 + 9 = 2034 ≠ 2025</code> (Loại).</li>
        <li><b>Nhóm 8 ứng viên đầu <code>20xx</code>:</b><br/>
        • <code>n = 2001 ⇒ 2001 + 3 + 3 = 2007</code> (Loại); &nbsp;<code>n = 2004 ⇒ 2004 + 6 + 6 = 2016</code> (Loại).<br/>
        • <code>n = 2007</code>: <code>S(2007) = 9, S(9) = 9 ⇒ 2007 + 9 + 9 = 2025</code> (<b>Nhận #3</b>); &nbsp;<code>n = 2010 ⇒ 2010 + 3 + 3 = 2016</code> (Loại).<br/>
        • <code>n = 2013</code>: <code>S(2013) = 6, S(6) = 6 ⇒ 2013 + 6 + 6 = 2025</code> (<b>Nhận #4</b>); &nbsp;<code>n = 2016 ⇒ 2016 + 9 + 9 = 2034</code> (Loại).<br/>
        • <code>n = 2019 ⇒ 2019 + 12 + 3 = 2034</code> (Loại); &nbsp;<code>n = 2022 ⇒ 2022 + 6 + 6 = 2034</code> (Loại).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Lọc chính xác được 4 nghiệm thỏa mãn là <code>1989, 1995, 2007, 2013</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại cả 4 số đều nguyên dương, đôi một phân biệt và khi cộng với <code>S(n) + S(S(n))</code> đều bằng đúng <code>2025</code> (<code>1989 + 36 = 1995 + 30 = 2007 + 18 = 2013 + 12 = 2025</code>). Vậy phương trình có tất cả <b><code>4</code></b> số nguyên dương <code>n</code> thỏa mãn.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Đổi biến điều khiển sang tổng chữ số <code>k = S(n)</code> để giảm số phép thử):</b> Thay vì duyệt theo <code>n</code>, ta đặt <code>k = S(n)</code>. Từ đánh giá <code>n ≤ 2023</code> ta biết <code>1 ≤ k ≤ 28</code>. Mặt khác, vì <code>3n ≡ 2025 ≡ 0 (mod 9) ⇒ n ⋮ 3</code>, nên tổng các chữ số <code>k = S(n)</code> cũng bắt buộc phải chia hết cho <code>3</code>, tức chỉ có 9 ứng viên <code>k ∈ {3, 6, 9, 12, 15, 18, 21, 24, 27}</code>.</p>
      <p><b>Bước 2 (Tính trực tiếp <code>n</code> theo từng giá trị <code>k</code> rồi kiểm tra điều kiện tự khớp <code>S(n) = k</code>):</b> Với mỗi giá trị <code>k</code>, phương trình xác định duy nhất một ứng viên <code>n</code> theo công thức tường minh:</p>
      <div class="math-block">n = 2025 − k − S(k) &nbsp;&nbsp;(hợp lệ khi và chỉ khi tổng chữ số thực tế S(n) = k)</div>
      <ul>
        <li><code>k = 3 ⇒ n = 2025 − 3 − 3 = 2019</code> (nhưng <code>S(2019) = 12 ≠ 3</code>, loại); <code>k = 12 ⇒ n = 2010</code> (<code>S = 3 ≠ 12</code>, loại); <code>k = 15 ⇒ n = 2004</code> (<code>S = 6 ≠ 15</code>, loại).</li>
        <li><code>k = 18 ⇒ n = 2025 − 18 − 9 = 1998</code> (<code>S = 27 ≠ 18</code>, loại); <code>k = 21 ⇒ n = 2025 − 21 − 3 = 2001</code> (<code>S = 3 ≠ 21</code>, loại).</li>
        <li>Bốn giá trị khớp tuyệt đối: <code>k = 6 ⇒ n = 2013</code> (<code>S(2013) = 6</code> ✓); <code>k = 9 ⇒ n = 2007</code> (<code>S(2007) = 9</code> ✓); <code>k = 24 ⇒ n = 1995</code> (<code>S(1995) = 24</code> ✓); <code>k = 27 ⇒ n = 1989</code> (<code>S(1989) = 27</code> ✓).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả 4 giá trị <code>k ∈ {6, 9, 24, 27}</code> sinh ra đúng 4 nghiệm <code>{2013, 2007, 1995, 1989}</code> trùng khít 100% với tập nghiệm của Cách 1. Vậy có tất cả <b><code>4</code></b> nghiệm nguyên dương.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tách cấu tạo thập phân trên hai miền <code>20cd</code> và <code>19ab</code> không cần lập bảng thử):</b> Từ chặn <code>1987 ≤ n ≤ 2023</code>, mọi nghiệm <code>n</code> chỉ có thể bắt đầu bằng <code>20..</code> hoặc <code>19..</code>. Nhớ rằng với số tự nhiên <code>m ≤ 28</code>, ta luôn có <code>S(m) = m</code> (nếu <code>m ≤ 9</code>), <code>S(m) = m − 9</code> (nếu <code>10 ≤ m ≤ 19</code>), hoặc <code>S(m) = m − 18</code> (nếu <code>20 ≤ m ≤ 28</code>).</p>
      <p><b>Bước 2 (Giải đại số trường hợp <code>n = 2000 + 10c + d</code> với <code>c ∈ {0, 1, 2}</code> và <code>n = 1900 + 10a + b</code> với <code>a ∈ {8, 9}</code>):</b></p>
      <div class="math-block">n = 2000 + 10c + d, &nbsp;S(n) = 2 + c + d ≤ 9 &nbsp;⇒&nbsp; (2000 + 10c + d) + 2(2 + c + d) = 2025 &nbsp;⇔&nbsp; 4c + d = 7</div>
      <ul>
        <li>Ở miền <code>20cd</code>: nếu <code>S(n) ≤ 9</code> thì <code>4c + d = 7</code> cho đúng 2 cặp chữ số <code>(c, d) ∈ {(0, 7), (1, 3)}</code> tức <code>2007</code> và <code>2013</code> (đều thỏa <code>S ≤ 9</code> ✓). Nếu <code>10 ≤ S(n) ≤ 12</code> thì <code>S(S(n)) = S(n) − 9 ⇒ 4c + d = 10 ⇒ (c, d) = (2, 2)</code> nhưng <code>S(2022) = 6 &lt; 10</code> (loại).</li>
        <li>Ở miền <code>19ab</code> (<code>a ∈ {8, 9}</code>, <code>S(n) = 10 + a + b ∈ [18, 28]</code>): nếu <code>S(n) ∈ {18, 19}</code> thì <code>4a + b = 38</code> cho <code>1986</code> (<code>S = 24</code>) và <code>1992</code> (<code>S = 21</code>) đều vượt 19 (loại); nếu <code>20 ≤ S(n) ≤ 28</code> thì <code>S(S(n)) = S(n) − 18 ⇒ 4a + b = 41</code> cho đúng 2 cặp <code>(8, 9)</code> và <code>(9, 5)</code> tức <code>1989</code> và <code>1995</code> (đều có <code>S ≥ 20</code> ✓).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng gộp hai miền được <code>2 + 2 = <b>4</b></code> nghiệm <code>{1989, 1995, 2007, 2013}</code>, hoàn toàn khớp với hai cách giải trên.</p>
    `
  });

  upgradeDetailedV26('409-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>12 giá trị</b> của <code>x</code>. Nhân hai hệ thức phần trăm giữa đồng Vàng và đồng Bạc thu được phương trình ước số <code>(100 + x)(100 − y) = 10000 = 2⁴ × 5⁴</code>, có đúng 12 ước nguyên dương <code>d = 100 − y</code> nhỏ hơn <code>100</code>.`,
    answerCalcHtml: `Nhân hai hệ thức tỉ lệ rút ra <code>(100 + x)(100 − y) = 10000 = 2⁴ × 5⁴</code> (có <code>5 × 5 = 25</code> ước dương). Bỏ ước <code>100</code> rồi chia đôi đối xứng được <code>(25 − 1) ÷ 2 = <b>12</b></code> giá trị.`,
    answerVerifyHtml: `Kiểm chứng hai cặp biên trong 12 nghiệm nguyên dương: <code>(x, y) = (25, 20)</code> thỏa <code>1.25 × 0.80 = 1</code> và <code>(x, y) = (9900, 99)</code> thỏa <code>100 × 0.01 = 1</code>, xác nhận đủ 12 giá trị.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển ngữ hai giả thiết phần trăm ngược chiều sang phương trình đại số):</b> Điểm dễ nhầm nhất của bài toán phần trăm là hai mốc so sánh khác nhau: câu đầu lấy đồng Bạc làm gốc <code>100%</code>, câu sau lấy đồng Vàng làm gốc <code>100%</code>. Gọi <code>G &gt; 0</code> là giá trị một đồng xu Vàng và <code>S &gt; 0</code> là giá trị một đồng xu Bạc, ta dịch từng câu ra công thức:</p>
      <ul>
        <li>Đồng Vàng cao hơn đồng Bạc <code>x%</code> (lấy <code>S</code> làm chuẩn): <code>G = S + ${frac('x', '100')} · S = S · ${frac('100 + x', '100')}</code> &nbsp;(1).</li>
        <li>Đồng Bạc thấp hơn đồng Vàng <code>y%</code> (lấy <code>G</code> làm chuẩn): <code>S = G − ${frac('y', '100')} · G = G · ${frac('100 − y', '100')}</code> &nbsp;(2).</li>
        <li>Điều kiện tồn tại giá trị dương: vì <code>S &gt; 0</code> và <code>G &gt; 0</code> nên từ (2) bắt buộc <code>100 − y &gt; 0 ⇔ y &lt; 100</code>. Kết hợp giả thiết <code>x, y ∈ ℕ*</code>, ta có điều kiện xác định <code>x ≥ 1</code> và <code>1 ≤ y ≤ 99</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thiết lập được hệ hai đẳng thức tỉ lệ (1), (2) kèm miền ràng buộc nghiêm ngặt <code>x ∈ ℕ*</code> và <code>y ∈ {1, 2, ..., 99}</code>.</p>
      <p><b>Bước 2 (Khử hoàn toàn hai đại lượng <code>G, S</code> để đưa về phương trình tích ước số):</b> Vì ta không biết giá trị cụ thể của <code>G</code> và <code>S</code> mà chỉ cần mối quan hệ giữa <code>x</code> và <code>y</code>, ta nhân vế trái với vế trái, vế phải với vế phải của (1) và (2):</p>
      <div class="math-block">G · S = (S · G) · ${frac('100 + x', '100')} · ${frac('100 − y', '100')}</div>
      <ul>
        <li>Vì <code>G &gt; 0</code> và <code>S &gt; 0</code> nên tích <code>G · S ≠ 0</code>; chia cả hai vế cho <code>G · S</code> được <code>1 = ${frac('(100 + x)(100 − y)', '10000')}</code>.</li>
        <li>Nhân quy đồng <code>10000 = 10⁴ = (2 × 5)⁴ = 2⁴ × 5⁴</code> lên vế trái:</li>
      </ul>
      <div class="math-block">(100 + x)(100 − y) = 10000 = 2⁴ × 5⁴</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai biểu thức nguyên dương <code>(100 + x)</code> và <code>(100 − y)</code> phải là một cặp ước nguyên dương liên hợp có tích bằng <code>10000</code>.</p>
      <p><b>Bước 3 (Thiết lập song ánh <code>1 – 1</code> và đếm chính xác số ước bằng tính đối xứng quanh <code>√10000</code>):</b> Đặt <code>d = 100 − y</code>. Ta chứng minh mỗi ước nguyên dương <code>d</code> của <code>10000</code> thỏa mãn <code>1 ≤ d &lt; 100</code> tương ứng <code>1 – 1</code> với đúng một giá trị nguyên dương hợp lệ của <code>x</code>:</p>
      <ul>
        <li>Chiều thuận: nếu <code>(x, y)</code> là cặp số nguyên dương thỏa bài toán thì <code>1 ≤ y ≤ 99 ⇒ d = 100 − y ∈ {1, 2, ..., 99}</code> là ước dương của <code>10000</code> nhỏ hơn <code>100</code>.</li>
        <li>Chiều đảo: ngược lại, với bất kỳ ước nguyên dương <code>d</code> nào của <code>10000</code> thỏa <code>1 ≤ d &lt; 100</code>, ta tính được <code>y = 100 − d ∈ {1, ..., 99}</code> (nguyên dương) và <code>100 + x = ${frac('10000', 'd')} &gt; ${frac('10000', '100')} = 100 ⇒ x = ${frac('10000', 'd')} − 100 ≥ 1</code> (cũng nguyên dương, và chọn <code>S = 100, G = 100 + x</code> thỏa ngay đề bài!).</li>
        <li>Đếm số ước <code>d &lt; 100</code>: theo công thức số ước từ phân tích nguyên tố <code>10000 = 2⁴ × 5⁴</code>, tổng số ước nguyên dương của <code>10000</code> là <code>(4 + 1)(4 + 1) = 5 × 5 = 25</code> ước.</li>
        <li>Trong <code>25</code> ước đó có đúng <code>1</code> ước ở chính giữa bằng căn bậc hai <code>√10000 = 100</code> (ứng với <code>y = 0, x = 0</code> không nguyên dương nên bỏ). Còn lại <code>25 − 1 = 24</code> ước chia đều thành <code>12</code> cặp <code>(d, ${frac('10000', 'd')})</code>, mỗi cặp có đúng <code>1</code> ước nhỏ hơn <code>100</code> và <code>1</code> ước lớn hơn <code>100</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Có chính xác <code>24 ÷ 2 = 12</code> ước nguyên dương <code>d &lt; 100</code>, sinh ra đúng <code>12</code> giá trị khác nhau của <code>x</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử với <code>d = 80</code>: <code>y = 20, x = ${frac('10000', '80')} − 100 = 25</code> (đồng Vàng hơn Bạc <code>25%</code>, đồng Bạc kém Vàng <code>20%</code> vì <code>1.25 × 0.80 = 1</code> ✓); thử với <code>d = 50</code>: <code>y = 50, x = 100</code> (Vàng gấp đôi Bạc tức hơn <code>100%</code>, Bạc bằng nửa Vàng tức kém <code>50%</code> ✓). Vậy có tất cả <b><code>12</code></b> giá trị có thể có của <code>x</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biểu diễn dạng tổng quát mọi ước số của <code>10000 = 2⁴ × 5⁴</code>):</b> Từ đẳng thức <code>(100 + x)(100 − y) = 10000 = 2⁴ × 5⁴</code>, đặt <code>d = 100 − y</code>. Vì <code>x, y ∈ ℕ*</code> nên điều kiện cần và đủ là <code>d</code> là ước dương của <code>2⁴ × 5⁴</code> thỏa mãn <code>d &lt; 100</code>. Mọi ước dương của <code>2⁴ × 5⁴</code> đều viết duy nhất dưới dạng:</p>
      <div class="math-block">d = 2ᵃ × 5ᵇ &lt; 100 &nbsp;&nbsp;(với a ∈ {0, 1, 2, 3, 4} và b ∈ {0, 1, 2, 3, 4})</div>
      <p><b>Bước 2 (Quét trực tiếp từng tầng lũy thừa <code>5ᵇ</code> để liệt kê không sót một ước nào):</b> Ta cố định lần lượt số mũ <code>b</code> của thừa số lớn <code>5</code>:</p>
      <ul>
        <li><b>Tầng <code>b = 0</code> (<code>5⁰ = 1</code>):</b> <code>d = 2ᵃ ∈ {1, 2, 4, 8, 16}</code> đều nhỏ hơn <code>100</code> ⇒ thu được <b><code>5</code></b> ước.</li>
        <li><b>Tầng <code>b = 1</code> (<code>5¹ = 5</code>):</b> <code>d = 5 × 2ᵃ ∈ {5, 10, 20, 40, 80}</code> đều nhỏ hơn <code>100</code> ⇒ thu được <b><code>5</code></b> ước.</li>
        <li><b>Tầng <code>b = 2</code> (<code>5² = 25</code>):</b> <code>a = 0</code> cho <code>25</code>; <code>a = 1</code> cho <code>50</code>; còn từ <code>a = 2</code> trở đi <code>25 × 4 = 100 ≥ 100</code> bị loại ⇒ thu được <b><code>2</code></b> ước.</li>
        <li><b>Tầng <code>b ∈ {3, 4}</code>:</b> Ngay cả khi <code>a = 0</code> ta đã có <code>5³ = 125 &gt; 100</code> và <code>5⁴ = 625 &gt; 100</code> ⇒ thu được <b><code>0</code></b> ước.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số lượng qua cả các tầng được <code>5 + 5 + 2 + 0 = <b>12</b></code> ước <code>d ∈ {1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80}</code>, tương ứng 12 giá trị <code>x = ${frac('10000', 'd')} − 100</code> từ nhỏ nhất <code>x = 25</code> đến lớn nhất <code>x = 9900</code>, khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('409-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>8</b> (ứng với bộ nghiệm duy nhất <code>x = 6, y = 0, p = 2</code> cho tổng <code>x + y + p = 8</code>). Từ <code>pˣ ≥ 1</code> chặn được <code>y⁴ ≤ 63 ⇒ y ∈ {0, 1, 2}</code>, chỉ <code>y = 0</code> cho lũy thừa nguyên tố <code>2⁶ = 64</code>.`,
    answerCalcHtml: `Vì <code>pˣ ≥ 1</code> nên <code>y⁴ ≤ 63 ⇒ y ∈ {0, 1, 2}</code>. Giá trị <code>y = 1, 2</code> cho <code>63, 48</code> đều không là lũy thừa nguyên tố; chỉ <code>y = 0</code> cho <code>2⁶ = 64</code>, tổng <code><b>8</b></code>.`,
    answerVerifyHtml: `Thử lại bộ <code>(x, y, p) = (6, 0, 2)</code> vào đề gốc: <code>6, 0 ∈ ℕ</code>, <code>p = 2</code> nguyên tố và Vế trái <code>= 2⁶ + 0⁴ = 64 =</code> Vế phải, tổng ba số bằng <code>8</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Đánh giá chặn trên chặt chẽ để khoanh vùng số tự nhiên <code>y</code>):</b> Trong phương trình <code>pˣ + y⁴ = 64</code>, ẩn <code>y</code> mang số mũ bậc bốn tăng cực nhanh (<code>0, 1, 16, 81, ...</code>), nên việc chặn <code>y</code> sẽ ngay lập tức biến bài toán vô hạn thành hữu hạn vài trường hợp:</p>
      <ul>
        <li>Vì <code>p</code> là số nguyên tố nên <code>p ≥ 2</code>; đồng thời đề bài cho <code>x</code> là số tự nhiên (<code>x ∈ ℕ = {0, 1, 2, ...}</code>) nên lũy thừa <code>pˣ</code> luôn thỏa mãn <code>pˣ ≥ p⁰ = 1</code>.</li>
        <li>Chuyển <code>pˣ</code> sang vế phải, ta thu được bất đẳng thức chặn trên cho <code>y⁴</code>:</li>
      </ul>
      <div class="math-block">y⁴ = 64 − p<sup>x</sup> ≤ 64 − 1 = 63</div>
      <ul>
        <li>Vì <code>y</code> là số tự nhiên (<code>y ∈ {0, 1, 2, ...}</code>): nếu <code>y ≥ 3</code> thì <code>y⁴ ≥ 3⁴ = 81 &gt; 63</code> (mâu thuẫn!). Kiểm tra các số tự nhiên nhỏ hơn <code>3</code> thấy <code>0⁴ = 0 ≤ 63</code>, <code>1⁴ = 1 ≤ 63</code>, <code>2⁴ = 16 ≤ 63</code> đều hợp lệ.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số tự nhiên <code>y</code> chỉ có thể nhận đúng <code>3</code> giá trị là <code>y ∈ {0, 1, 2}</code>.</p>
      <p><b>Bước 2 (Thiết lập tiêu chuẩn nhận diện lũy thừa của một số nguyên tố <code>pˣ</code>):</b> Trước khi thay từng giá trị của <code>y</code>, ta làm rõ điều kiện để một số nguyên dương <code>M = 64 − y⁴</code> viết được dưới dạng <code>pˣ</code> với <code>p</code> nguyên tố và <code>x ∈ ℕ</code>:</p>
      <ul>
        <li>Với cả ba trường hợp <code>y ∈ {0, 1, 2}</code>, ta đều có <code>y⁴ ≤ 16</code> nên <code>pˣ = 64 − y⁴ ≥ 64 − 16 = 48 &gt; 1</code>. Vì <code>pˣ &gt; 1</code> nên số mũ <code>x</code> không thể bằng <code>0</code>, tức bắt buộc <code>x ≥ 1</code>.</li>
        <li>Theo Định lý cơ bản của Số học (phân tích thừa số nguyên tố duy nhất), một số lớn hơn <code>1</code> là lũy thừa nguyên dương <code>pˣ</code> của số nguyên tố <code>p</code> khi và chỉ khi trong phân tích ra thừa số nguyên tố của nó <b>chỉ xuất hiện duy nhất một ước nguyên tố</b> (chính là <code>p</code>)! Nếu nó chia hết cho từ hai số nguyên tố khác nhau trở lên thì lập tức vô nghiệm.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Với mỗi <code>y ∈ {0, 1, 2}</code>, ta chỉ cần phân tích <code>64 − y⁴</code> ra thừa số nguyên tố để kiểm tra xem có đúng 1 ước nguyên tố hay không.</p>
      <p><b>Bước 3 (Phân tích thừa số nguyên tố chi tiết cho từng trường hợp <code>y = 0, 1, 2</code>):</b></p>
      <ul>
        <li><b>Trường hợp 1 (<code>y = 0</code>):</b> Thay vào phương trình được <code>pˣ = 64 − 0⁴ = 64 = 2⁶</code>. Số <code>64</code> chỉ chứa duy nhất ước nguyên tố là <code>2</code>. Vì đề bài bắt buộc <code>p</code> là <b>số nguyên tố</b> (tuyệt đối không nhận các cơ số hợp số như <code>4³, 8², 64¹</code>!), nên chỉ có duy nhất <code>p = 2</code> và số mũ <code>x = 6</code> ⇒ <b>Nhận bộ <code>(x, y, p) = (6, 0, 2)</code></b>.</li>
        <li><b>Trường hợp 2 (<code>y = 1</code>):</b> Thay vào phương trình được <code>pˣ = 64 − 1⁴ = 63 = 9 × 7 = 3² × 7</code>. Vì <code>63</code> chứa hai thừa số nguyên tố phân biệt là <code>3</code> và <code>7</code> nên không thể có dạng <code>pˣ</code> ⇒ <b>Loại</b>.</li>
        <li><b>Trường hợp 3 (<code>y = 2</code>):</b> Thay vào phương trình được <code>pˣ = 64 − 2⁴ = 64 − 16 = 48 = 16 × 3 = 2⁴ × 3</code>. Vì <code>48</code> chứa hai thừa số nguyên tố phân biệt là <code>2</code> và <code>3</code> nên cũng không thể có dạng <code>pˣ</code> ⇒ <b>Loại</b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phương trình có duy nhất một bộ nghiệm thỏa mãn là <code>(x, y, p) = (6, 0, 2)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại bộ <code>(x, y, p) = (6, 0, 2)</code>: cả <code>x = 6</code> và <code>y = 0</code> đều là số tự nhiên (chú ý trong chương trình Toán Việt Nam tập số tự nhiên <code>ℕ = {0, 1, 2, ...}</code> chứa số <code>0</code>!), <code>p = 2</code> là số nguyên tố, và <code>2⁶ + 0⁴ = 64 + 0 = 64</code> khớp tuyệt đối. Vậy tổng cần tìm là <code>x + y + p = 6 + 0 + 2 = <b>8</b></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đưa về hằng đẳng thức Hiệu hai bình phương — Giải được cả bài toán tổng quát mũ lớn):</b> Ta viết <code>64 = 8²</code> và <code>y⁴ = (y²)²</code>, sau đó chuyển <code>y⁴</code> sang vế phải để phân tích thành tích hai nhân tử nguyên:</p>
      <div class="math-block">p<sup>x</sup> = 64 − y⁴ = 8² − (y²)² = (8 − y²)(8 + y²)</div>
      <p>Vì <code>pˣ ≥ 1</code> và <code>8 + y² ≥ 8 &gt; 0</code> nên nhân tử nhỏ <code>8 − y²</code> bắt buộc phải nguyên dương (<code>8 − y² ≥ 1 ⇔ y² ≤ 7</code>).</p>
      <p><b>Bước 2 (Biện luận ước của lũy thừa nguyên tố <code>pˣ</code>):</b> Mọi ước nguyên dương của <code>pˣ</code> đều chỉ có thể bằng <code>1</code> hoặc là một lũy thừa dương của <code>p</code>:</p>
      <ul>
        <li><b>Nếu <code>y = 0</code>:</b> <code>pˣ = 8 × 8 = 64 = 2⁶</code>; do <code>p</code> nguyên tố nên suy ra duy nhất <code>p = 2, x = 6</code>.</li>
        <li><b>Nếu <code>y ≥ 1</code> và nhân tử nhỏ <code>8 − y² = 1</code>:</b> Suy ra <code>y² = 7</code>, vô nghiệm vì <code>7</code> không phải số chính phương.</li>
        <li><b>Nếu <code>y ≥ 1</code> và nhân tử nhỏ <code>8 − y² &gt; 1</code>:</b> Khi đó cả hai nhân tử <code>(8 − y²)</code> và <code>(8 + y²)</code> đều là các lũy thừa dương của cùng số nguyên tố <code>p</code>, nên cả hai đều chia hết cho <code>p</code>! Cộng chúng lại được <code>(8 − y²) + (8 + y²) = 16 = 2⁴</code> phải chia hết cho <code>p</code> ⇒ ép buộc <code>p = 2</code>. Khi đó <code>8 + y²</code> phải là một lũy thừa của <code>2</code>; nhưng từ <code>1 ≤ y² ≤ 7</code> ta có <code>9 ≤ 8 + y² ≤ 15</code>, mà trong đoạn <code>[9, 15]</code> không có bất kỳ lũy thừa nào của <code>2</code> (giữa <code>2³ = 8</code> và <code>2⁴ = 16</code> trống rỗng) ⇒ Vô nghiệm!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp đại số hóa ước nguyên tố loại sạch mọi <code>y ≥ 1</code> mà không cần tính <code>64 − y⁴</code> cụ thể, cho kết quả duy nhất <code>(x, y, p) = (6, 0, 2) ⇒ x + y + p = <b>8</b></code> khớp hoàn toàn với Cách 1.</p>
    `
  });

  upgradeDetailedV26('409-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>505 chữ số 0</b> liên tiếp ở tận cùng bên phải của <code>2025!</code>. Theo Định lý Legendre, số chữ số <code>0</code> tận cùng bằng tổng số mũ thừa số nguyên tố <code>5</code> trong <code>2025!</code>, cộng qua 4 tầng chia nguyên được <code>405 + 81 + 16 + 3 = 505</code>.`,
    answerCalcHtml: `Số chữ số <code>0</code> tận cùng bằng <code>v₅(2025!) = ⌊${frac('2025', '5')}⌋ + ⌊${frac('2025', '25')}⌋ + ⌊${frac('2025', '125')}⌋ + ⌊${frac('2025', '625')}⌋ = 405 + 81 + 16 + 3 = <b>505</b></code> (nhỏ hơn <code>v₂ ≥ 1012</code>).`,
    answerVerifyHtml: `Kiểm chứng chéo bằng hệ cơ số 5: số <code>2025 = (31100)₅</code> có tổng các chữ số <code>S₅(2025) = 3 + 1 + 1 = 5</code>, suy ra <code>v₅(2025!) = ${frac('2025 − 5', '4')} = 505</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Quy bài toán đếm chữ số <code>0</code> tận cùng về đếm số mũ nguyên tố <code>v₅(2025!)</code>):</b> Mỗi chữ số <code>0</code> đứng liên tiếp ở tận cùng bên phải của một số nguyên dương tương ứng với một lần chia hết cho <code>10 = 2 × 5</code>. Cụ thể, nếu <code>2025!</code> tận cùng bởi đúng <code>k</code> chữ số <code>0</code> thì <code>k</code> chính là số cặp thừa số <code>(2 × 5)</code> tối đa ghép được từ phân tích thừa số nguyên tố của <code>2025! = 1 × 2 × 3 × ··· × 2025</code>:</p>
      <ul>
        <li>Gọi <code>v₂(2025!)</code> và <code>v₅(2025!)</code> lần lượt là tổng số mũ của thừa số nguyên tố <code>2</code> và thừa số nguyên tố <code>5</code> trong phân tích của <code>2025!</code>, khi đó <code>k = min(v₂(2025!), v₅(2025!))</code>.</li>
        <li>So sánh độ dồi dào: chỉ tính riêng các số chẵn từ <code>1</code> đến <code>2025</code> đã có <code>⌊${frac('2025', '2')}⌋ = 1012</code> số, nên <code>v₂(2025!) ≥ 1012</code>; trong khi cứ cách 5 số mới có một bội của <code>5</code> nên số thừa số <code>5</code> ít hơn hẳn số thừa số <code>2</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thừa số <code>2</code> luôn dư thừa để ghép cặp, nên số chữ số <code>0</code> tận cùng của <code>2025!</code> bằng chính xác <code>v₅(2025!)</code>.</p>
      <p><b>Bước 2 (Thiết lập tổng chồng tầng theo Định lý Legendre để không đếm thiếu các lũy thừa của 5):</b> Sai lầm phổ biến nhất là chỉ lấy <code>2025 ÷ 5 = 405</code>, vì những số như <code>25 = 5²</code> đóng góp <code>2</code> thừa số <code>5</code>, số <code>125 = 5³</code> đóng góp <code>3</code> thừa số <code>5</code>, và <code>625 = 5⁴</code> đóng góp tới <code>4</code> thừa số <code>5</code>! Thay vì đếm rời rạc, Định lý Legendre gom theo từng tầng lũy thừa:</p>
      <ul>
        <li><b>Tầng 1 (bội của <code>5¹ = 5</code>):</b> Có <code>⌊${frac('2025', '5')}⌋</code> số — ta thu gom thừa số <code>5</code> thứ nhất của mỗi bội số của <code>5</code>.</li>
        <li><b>Tầng 2 (bội của <code>5² = 25</code>):</b> Có <code>⌊${frac('2025', '25')}⌋</code> số — mỗi số này được cộng bù thêm <code>1</code> thừa số <code>5</code> thứ hai.</li>
        <li><b>Tầng 3 (bội của <code>5³ = 125</code>):</b> Có <code>⌊${frac('2025', '125')}⌋</code> số — mỗi số này được cộng bù thêm <code>1</code> thừa số <code>5</code> thứ ba.</li>
        <li><b>Tầng 4 (bội của <code>5⁴ = 625</code>):</b> Có <code>⌊${frac('2025', '625')}⌋</code> số — mỗi số này được cộng bù thêm <code>1</code> thừa số <code>5</code> thứ tư.</li>
        <li>Từ tầng 5 trở đi: vì <code>5⁵ = 3125 &gt; 2025</code> nên trong đoạn <code>[1, 2025]</code> không có số nào chia hết cho <code>3125</code>, mọi thương phần nguyên phía sau đều bằng <code>0</code>.</li>
      </ul>
      <div class="math-block">v₅(2025!) = ⌊${frac('2025', '5')}⌋ + ⌊${frac('2025', '25')}⌋ + ⌊${frac('2025', '125')}⌋ + ⌊${frac('2025', '625')}⌋</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi số chia hết cho đúng <code>5ᵐ</code> (<code>1 ≤ m ≤ 4</code>) xuất hiện ở đúng <code>m</code> tầng đầu tiên nên được đếm chính xác <code>m</code> lần không thừa không thiếu.</p>
      <p><b>Bước 3 (Thực hiện chi tiết từng phép chia lấy phần nguyên và cộng tổng):</b> Chú ý ký hiệu phần nguyên <code>⌊x⌋</code> lấy thương nguyên và bỏ phần dư dương:</p>
      <ul>
        <li>Tầng 1: <code>2025 = 5 × 405 + 0 ⇒ ⌊${frac('2025', '5')}⌋ = 405</code>.</li>
        <li>Tầng 2: <code>2025 = 25 × 81 + 0 ⇒ ⌊${frac('2025', '25')}⌋ = 81</code>.</li>
        <li>Tầng 3: <code>2025 = 125 × 16 + 25</code> (vì <code>125 × 16 = 2000</code>, dư <code>25 &lt; 125</code>) <code>⇒ ⌊${frac('2025', '125')}⌋ = 16</code>.</li>
        <li>Tầng 4: <code>2025 = 625 × 3 + 150</code> (vì <code>625 × 3 = 1875</code>, dư <code>150 &lt; 625</code>) <code>⇒ ⌊${frac('2025', '625')}⌋ = 3</code>.</li>
        <li>Cộng cả 4 tầng lại: <code>v₅(2025!) = 405 + 81 + 16 + 3 = 486 + 19 = 505</code> (kiểm tra lại <code>505 &lt; 1012 ≤ v₂(2025!)</code> hoàn toàn hợp lệ!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng số mũ của thừa số <code>5</code> trong <code>2025!</code> bằng đúng <code>505</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng quy tắc chia 5 liên tiếp phần thương &amp; Kết luận):</b> Vì <code>⌊${frac('⌊N/a⌋', 'b')}⌋ = ⌊${frac('N', 'ab')}⌋</code> nên ta kiểm tra nhanh dây chuyền chia <code>5</code> liên tiếp: <code>2025 → 405 → ⌊${frac('405', '5')}⌋ = 81 → ⌊${frac('81', '5')}⌋ = 16 → ⌊${frac('16', '5')}⌋ = 3 → ⌊${frac('3', '5')}⌋ = 0</code>; tổng <code>405 + 81 + 16 + 3 = 505</code> không sai một đơn vị nào. Vậy <code>2025!</code> có đúng <b><code>505</code></b> chữ số <code>0</code> liên tiếp ở tận cùng.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Áp dụng dạng đóng của Định lý Legendre theo tổng chữ số trong hệ cơ số 5):</b> Một hệ quả đại số nổi tiếng của Định lý Legendre phát biểu rằng với mọi số nguyên dương <code>n</code> và số nguyên tố <code>p</code>, nếu viết <code>n</code> trong hệ đếm cơ số <code>p</code> có tổng các chữ số là <code>Sₚ(n)</code> thì số mũ của <code>p</code> trong <code>n!</code> được tính trực tiếp không cần phần nguyên:</p>
      <div class="math-block">vₚ(n!) = ${frac('n − Sₚ(n)', 'p − 1')} &nbsp;&nbsp;⇒&nbsp;&nbsp; v₅(2025!) = ${frac('2025 − S₅(2025)', '5 − 1')} = ${frac('2025 − S₅(2025)', '4')}</div>
      <p><b>Bước 2 (Đổi số <code>2025</code> sang hệ đếm cơ số <code>5</code> từng nấc theo lũy thừa giảm dần):</b> Các lũy thừa của <code>5</code> không vượt quá <code>2025</code> là <code>5⁴ = 625</code>, <code>5³ = 125</code>, <code>5² = 25</code>, <code>5¹ = 5</code> và <code>5⁰ = 1</code>:</p>
      <ul>
        <li>Chia <code>2025</code> cho <code>625</code> được thương <code>3</code> dư <code>2025 − 1875 = 150</code>.</li>
        <li>Chia phần dư <code>150</code> cho <code>125</code> được thương <code>1</code> dư <code>150 − 125 = 25</code>.</li>
        <li>Phần dư <code>25</code> bằng đúng <code>1 × 25 + 0 × 5 + 0 × 1</code>.</li>
        <li>Do đó <code>2025 = 3 · 5⁴ + 1 · 5³ + 1 · 5² + 0 · 5¹ + 0 · 5⁰ = (31100)₅</code>, có tổng các chữ số cơ số 5 là <code>S₅(2025) = 3 + 1 + 1 + 0 + 0 = 5</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>S₅(2025) = 5</code> vào công thức rút gọn ở Bước 1 được <code>v₅(2025!) = ${frac('2025 − 5', '4')} = ${frac('2020', '4')} = <b>505</b></code> chữ số <code>0</code>, trùng khít 100% với tổng 4 phần nguyên ở Cách 1!</p>
    `
  });

  upgradeDetailedV26('413-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>3</b> (cặp nghiệm nguyên dương duy nhất <b>(x, y) = (1, 2)</b> nên tổng <b>x + y = 3</b>). Đưa phương trình về bậc hai theo <code>x</code>, điều kiện biệt thức <code>Δₓ = −75y² + 210y + 49 ≥ 0</code> khóa <code>y ∈ {1, 2, 3}</code> và chỉ <code>y = 2</code> thỏa mãn.`,
    answerCalcHtml: `Phương trình <code>5x² + (5y − 7)x + (5y² − 14y) = 0</code> có biệt thức <code>Δₓ = −75y² + 210y + 49 ≥ 0 ⇒ y ∈ {1, 2, 3}</code>; chỉ <code>y = 2</code> cho <code>x = 1</code>, tổng <code><b>3</b></code>.`,
    answerVerifyHtml: `Thử lại cặp số nguyên dương <code>(x, y) = (1, 2)</code> vào đề gốc: Vế trái <code>= 5(1 + 2 + 4) = 35</code>, Vế phải <code>= 7(1 + 4) = 35</code> (khớp tuyệt đối, tổng bằng <code>3</code>).`,
    solutionHtml: `
      <p><b>Bước 1 (Khai triển và sắp xếp thành phương trình bậc hai theo ẩn <code>x</code> với tham số <code>y</code>):</b> Phương trình đề bài <code>5(x² + xy + y²) = 7(x + 2y)</code> là phương trình bậc hai hai ẩn không đối xứng ở vế phải nên chưa thể phân tích nhân tử ngay. Chiến thuật chuẩn mực của kỳ thi Chuyên Toán là chọn một biến làm ẩn chính (ở đây chọn <code>x</code>) và coi biến còn lại (<code>y</code>) là tham số:</p>
      <ul>
        <li>Nhân phân phối hai vế: <code>5x² + 5xy + 5y² = 7x + 14y</code>.</li>
        <li>Chuyển toàn bộ sang vế trái và nhóm theo lũy thừa giảm dần của <code>x</code>:</li>
      </ul>
      <div class="math-block">5x² + (5y − 7)x + (5y² − 14y) = 0</div>
      <p>✅ <b>Chốt Bước 1:</b> Đưa về phương trình bậc hai <code>Ax² + Bx + C = 0</code> với các hệ số nguyên <code>A = 5</code>, <code>B = 5y − 7</code> và <code>C = 5y² − 14y</code>.</p>
      <p><b>Bước 2 (Tính biệt thức <code>Δₓ</code> và dùng điều kiện có nghiệm thực <code>Δₓ ≥ 0</code> để khóa chặt miền <code>y</code>):</b> Muốn tồn tại số nguyên dương <code>x</code>, trước hết phương trình bậc hai theo <code>x</code> phải có nghiệm thực, tức biệt thức <code>Δₓ = B² − 4AC</code> bắt buộc không âm:</p>
      <ul>
        <li>Khai triển bình phương <code>B² = (5y − 7)² = 25y² − 70y + 49</code> và tích <code>4AC = 4 × 5 × (5y² − 14y) = 100y² − 280y</code>.</li>
        <li>Trừ từng hạng tử đồng dạng để rút gọn <code>Δₓ</code>:</li>
      </ul>
      <div class="math-block">Δₓ = (25y² − 70y + 49) − (100y² − 280y) = −75y² + 210y + 49</div>
      <ul>
        <li>Đánh giá dấu khi <code>y ≥ 4</code>: đặt nhân tử chung hai hạng tử đầu <code>Δₓ = −15y(5y − 14) + 49</code>. Với mọi số nguyên <code>y ≥ 4</code> thì <code>15y ≥ 60</code> và <code>5y − 14 ≥ 20 − 14 = 6</code>, suy ra <code>Δₓ ≤ −60 × 6 + 49 = −311 &lt; 0</code> (phương trình vô nghiệm thực!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Kết hợp điều kiện đề bài <code>y</code> nguyên dương (<code>y ≥ 1</code>) và chặn trên <code>y ≤ 3</code>, ta khóa cứng <code>y</code> chỉ còn đúng <code>3</code> ứng viên <code>y ∈ {1, 2, 3}</code>.</p>
      <p><b>Bước 3 (Sàng điều kiện <code>Δₓ</code> là số chính phương và giải tìm <code>x</code> nguyên dương cho từng <code>y</code>):</b> Vì <code>x = ${frac('−B ± √Δₓ', '2A')}</code> phải là số nguyên dương nên <code>Δₓ</code> bắt buộc phải là một số chính phương. Ta kiểm tra tường minh từng giá trị <code>y ∈ {1, 2, 3}</code>:</p>
      <ul>
        <li><b>Với <code>y = 1</code>:</b> <code>Δₓ = −75(1²) + 210(1) + 49 = 184</code>. Vì <code>13² = 169 &lt; 184 &lt; 196 = 14²</code> nên <code>184</code> không phải số chính phương ⇒ <code>x</code> là số vô tỉ (<b>Loại</b>).</li>
        <li><b>Với <code>y = 2</code>:</b> <code>Δₓ = −75(2²) + 210(2) + 49 = −300 + 420 + 49 = 169 = 13²</code> (chính phương!). Khi đó <code>B = 5(2) − 7 = 3</code>, thay vào công thức nghiệm được <code>x = ${frac('−3 ± 13', '10')}</code>, cho hai nghiệm là <code>x₁ = ${frac('10', '10')} = 1 ∈ ℕ*</code> (<b>Nhận cặp <code>(1, 2)</code></b>) và <code>x₂ = −${frac('16', '10')} = −${frac('8', '5')}</code> (loại vì không nguyên dương).</li>
        <li><b>Với <code>y = 3</code>:</b> <code>Δₓ = −75(3²) + 210(3) + 49 = −675 + 630 + 49 = 4 = 2²</code> (chính phương!). Khi đó <code>B = 5(3) − 7 = 8</code>, công thức nghiệm cho <code>x = ${frac('−8 ± 2', '10')} ∈ {−${frac('3', '5')}, −1}</code> đều là số âm, trái giả thiết nguyên dương (<b>Loại</b>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Duy nhất cặp số nguyên dương <code>(x, y) = (1, 2)</code> vượt qua cả hai điều kiện chính phương và nguyên dương.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 1, y = 2</code> vào phương trình ban đầu: vế trái <code>5(1² + 1 × 2 + 2²) = 5 × 7 = 35</code>; vế phải <code>7(1 + 2 × 2) = 7 × 5 = 35</code> (khớp 100%!). Vậy tổng cần tính của cặp nghiệm nguyên dương duy nhất là <code>x + y = 1 + 2 = <b>3</b></code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Nhân 20 hoàn thành tổng hai bình phương không cần công thức nghiệm bậc hai):</b> Từ phương trình thu gọn <code>5x² + 5xy + 5y² − 7x − 14y = 0</code>, để khử mẫu số khi hoàn thành bình phương theo <code>x</code>, ta nhân cả hai vế với <code>4 × 5 = 20</code> rồi cộng thêm hằng số <code>196 = 14²</code> vào hai vế:</p>
      <div class="math-block">100x² + 100xy + 100y² − 140x − 280y + 196 = 196 &nbsp;⇔&nbsp; (10x + 5y − 7)² + 3(5y − 7)² = 196</div>
      <p><i>(Kiểm tra khai triển: <code>(10x + 5y − 7)² = 100x² + 100xy + 25y² − 140x − 70y + 49</code> cộng với <code>3(25y² − 70y + 49) = 75y² − 210y + 147</code> khớp từng hạng tử!)</i></p>
      <p><b>Bước 2 (Đánh giá bất đẳng thức tổng bình phương để khóa cứng <code>y</code> và <code>x</code>):</b> Vì bình phương thứ nhất <code>(10x + 5y − 7)² ≥ 0</code> với mọi <code>x, y</code>, nên hạng tử thứ hai phải thỏa mãn <code>3(5y − 7)² ≤ 196 ⇒ (5y − 7)² ≤ ${frac('196', '3')} ≈ 65.33</code>:</p>
      <ul>
        <li>Lấy căn hai vế với <code>y ∈ ℕ*</code>: <code>|5y − 7| ≤ 8 ⇔ −8 ≤ 5y − 7 ≤ 8 ⇔ −1 ≤ 5y ≤ 15 ⇒ y ∈ {1, 2, 3}</code>.</li>
        <li>Thậm chí nếu đổi vai trò ghép bình phương theo <code>y</code> trước, ta được đẳng thức song song còn sắc hơn: <code>(10y + 5x − 14)² + 75x² = 196 ⇒ 75x² ≤ 196 ⇒ x² ≤ 2.61</code>, với <code>x ∈ ℕ*</code> chốt ngay lập tức <b>duy nhất <code>x = 1</code></b>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>x = 1</code> vào <code>(10 + 5y − 7)² + 3(5y − 7)² = 196</code> (hoặc vào <code>5y² − 9y − 2 = 0 ⇔ (y − 2)(5y + 1) = 0</code>), với <code>y ∈ ℕ*</code> cho duy nhất <code>y = 2</code> (kiểm tra <code>13² + 3 · 3² = 169 + 27 = 196</code> ✓). Tổng <code>x + y = 1 + 2 = <b>3</b></code> khớp tuyệt đối với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập bất đẳng thức đánh giá đại lượng đối xứng <code>x² + xy + y²</code> theo tổng <code>x + y</code>):</b> Với mọi số thực <code>x, y</code>, ta luôn có đồng nhất thức tách tổng và hiệu bình phương <code>4(x² + xy + y²) = 3(x + y)² + (x − y)²</code>. Vì <code>(x − y)² ≥ 0</code> nên chia hai vế cho <code>4</code> ta thu được chặn dưới cổ điển:</p>
      <div class="math-block">x² + xy + y² ≥ ${frac('3', '4')}(x + y)² &nbsp;⇒&nbsp; 5(x² + xy + y²) ≥ ${frac('15', '4')}(x + y)²</div>
      <p><b>Bước 2 (Đánh giá chặn trên vế phải trên miền nguyên dương <code>x, y ≥ 1</code> để co hẹp tổng <code>S = x + y</code>):</b></p>
      <ul>
        <li>Vì <code>x ≥ 1</code> nguyên dương nên vế phải thỏa mãn nghiêm ngặt <code>7(x + 2y) = 14(x + y) − 7x ≤ 14(x + y) − 7 &lt; 14(x + y)</code>.</li>
        <li>Nối chuỗi bất đẳng thức qua phương trình đề bài với <code>S = x + y ≥ 2 &gt; 0</code>: <code>${frac('15', '4')}S² &lt; 14S ⇒ S &lt; ${frac('56', '15')} ≈ 3.73</code>.</li>
        <li>Vì <code>S = x + y</code> là tổng hai số nguyên dương nên <code>2 ≤ x + y ≤ 3</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong dải <code>2 ≤ x + y ≤ 3</code> với <code>x, y ∈ ℕ*</code> chỉ tồn tại vỏn vẹn <code>3</code> cặp số để thử: <code>(1, 1)</code> cho <code>15 ≠ 21</code> (loại); <code>(2, 1)</code> cho <code>35 ≠ 28</code> (loại); <code>(1, 2)</code> cho <code>5 × 7 = 35 = 7 × 5</code> (Nhận!). Đối chiếu cả 3 cách giải đều dẫn tới tổng duy nhất <code>x + y = <b>3</b></code>.</p>
    `
  });

  upgradeDetailedV26('413-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>d = 432</b> (hoặc <b>432</b>). Đặt thương số <code>3n² = k · d</code> và <code>n² + d = m²</code> rút ra <code>k² + 3k = t²</code>; bất đẳng thức kẹp <code>(k + 1)² &lt; k² + 3k &lt; (k + 2)²</code> loại mọi <code>k ≥ 2</code>, chỉ còn <code>k = 1 ⇒ d = 432</code>.`,
    answerCalcHtml: `Đặt <code>3n² = kd</code> và <code>n² + d = m²</code> suy ra <code>k² + 3k = t² (t ∈ ℕ*)</code>. Mọi <code>k ≥ 2</code> bị kẹp vô nghiệm nên <code>k = 1 ⇒ d = 3 × 144 = <b>432</b></code>.`,
    answerVerifyHtml: `Thử lại với <code>n = 12, d = 432</code>: số <code>432</code> là ước nguyên dương của <code>3n² = 432</code> và tổng <code>n² + d = 144 + 432 = 576 = 24²</code> đúng là số chính phương.`,
    solutionHtml: `
      <p><b>Bước 1 (Đổi từ biến ước số <code>d</code> sang biến thương số <code>k</code> để khử hoàn toàn <code>n²</code>):</b> Số <code>3n² = 3 × 12² = 432 = 2⁴ × 3³</code> có tới <code>(4 + 1)(3 + 1) = 20</code> ước nguyên dương, nên thử thủ công 20 ước rất mất thời gian và không thấy bản chất tổng quát của đề Chuyên Lam Sơn. Ta đặt ẩn thương số nguyên dương <code>k</code>:</p>
      <ul>
        <li>Vì <code>d</code> là ước nguyên dương của <code>3n²</code> nên tồn tại duy nhất số nguyên dương <code>k ≥ 1</code> sao cho <code>k · d = 3n²</code>.</li>
        <li>Giả sử <code>n² + d</code> là một số chính phương, nghĩa là tồn tại số nguyên dương <code>m ≥ 1</code> sao cho <code>n² + d = m²</code>.</li>
        <li>Nhân cả hai vế của <code>n² + d = m²</code> với <code>k²</code> để xuất hiện cụm <code>k · d</code> rồi thế <code>k · d = 3n²</code> vào:</li>
      </ul>
      <div class="math-block">k²n² + k(k · d) = (km)² &nbsp;⇔&nbsp; k²n² + 3kn² = (km)² &nbsp;⇔&nbsp; n²(k² + 3k) = (km)²</div>
      <ul>
        <li>Chia cả hai vế cho <code>n² &gt; 0</code> ta được <code>k² + 3k = (${frac('km', 'n')})²</code>. Vì vế trái <code>k² + 3k</code> là một số nguyên dương, nên số hữu tỉ dương <code>t = ${frac('km', 'n')}</code> có bình phương nguyên, bắt buộc bản thân <code>t</code> phải là số nguyên dương (<code>t ∈ ℕ*</code>) và thỏa mãn <code>k² + 3k = t²</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi thương số hợp lệ <code>k</code> đều phải làm cho biểu thức <code>k² + 3k</code> trở thành số chính phương <code>t²</code> (độc lập với giá trị của <code>n</code>!).</p>
      <p><b>Bước 2 (Kẹp <code>k² + 3k</code> giữa hai bình phương liên tiếp để loại sạch mọi <code>k ≥ 2</code>):</b> Ta so sánh <code>k² + 3k</code> với hai số chính phương liên tiếp <code>(k + 1)² = k² + 2k + 1</code> và <code>(k + 2)² = k² + 4k + 4</code>:</p>
      <ul>
        <li>Xét chặn trên với mọi <code>k ≥ 1</code>: hiệu <code>(k + 2)² − (k² + 3k) = (k² + 4k + 4) − (k² + 3k) = k + 4 &gt; 0</code>, suy ra luôn có <code>k² + 3k &lt; (k + 2)²</code>.</li>
        <li>Xét chặn dưới khi <code>k ≥ 2</code>: hiệu <code>(k² + 3k) − (k + 1)² = (k² + 3k) − (k² + 2k + 1) = k − 1 ≥ 2 − 1 = 1 &gt; 0</code>, suy ra <code>k² + 3k &gt; (k + 1)²</code>.</li>
      </ul>
      <div class="math-block">(k + 1)² &lt; k² + 3k &lt; (k + 2)² &nbsp;&nbsp;(đúng với mọi số nguyên k ≥ 2)</div>
      <p>Vì nằm lọt nghiêm ngặt giữa hai số chính phương liên tiếp nên với mọi <code>k ≥ 2</code>, biểu thức <code>k² + 3k</code> tuyệt đối không thể là số chính phương!</p>
      <p>✅ <b>Chốt Bước 2:</b> Loại toàn bộ miền <code>k ≥ 2</code>, thương số chỉ còn duy nhất một ứng viên sống sót là <code>k = 1</code>.</p>
      <p><b>Bước 3 (Kiểm tra giá trị biên <code>k = 1</code> và tính ước số <code>d</code> ứng với <code>n = 12</code>):</b></p>
      <ul>
        <li>Tại <code>k = 1</code>: hiệu <code>k − 1 = 0</code> làm biểu thức chạm đúng biên dưới: <code>k² + 3k = 1² + 3(1) = 4 = 2²</code> (chính phương với <code>t = 2</code>!).</li>
        <li>Thay <code>k = 1</code> và <code>n = 12</code> vào hệ thức <code>k · d = 3n²</code>: ta tính được <code>d = ${frac('3 × 12²', '1')} = 3 × 144 = 432</code>.</li>
        <li><i>Liên hệ đề gốc Chuyên Lam Sơn:</i> Nếu đề cho <code>d ∣ 2n²</code> thì phương trình thương số là <code>k² + 2k = t²</code>, bị kẹp chặt <code>k² &lt; k² + 2k &lt; (k + 1)²</code> ngay từ <code>k ≥ 1</code> nên vô nghiệm hoàn toàn!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Với <code>n = 12</code>, chỉ có duy nhất một ước dương thỏa mãn là <code>d = 432</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp <code>d = 432</code>: rõ ràng <code>432</code> là ước nguyên dương của <code>3 × 12² = 432</code>, và tổng <code>n² + d = 12² + 432 = 144 + 432 = 576 = 24²</code> là số chính phương đúng 100%. Vậy giá trị duy nhất cần tìm là <b><code>d = 432</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập phương trình chính phương theo thương số <code>k</code> và nhân 4 hoàn thành bình phương):</b> Giống Bước 1 của Cách 1, đặt <code>3n² = k · d</code> và <code>n² + d = m²</code> (<code>k, m ∈ ℕ*</code>), nhân hai vế với <code>k²</code> rồi chia cho <code>n²</code> cho ta phương trình <code>k² + 3k = t²</code> với <code>t = ${frac('km', 'n')} ∈ ℕ*</code>. Vì hệ số <code>3</code> trước <code>k</code> là số lẻ, ta nhân cả hai vế với <code>4</code> rồi cộng thêm <code>9</code> để hoàn thành bình phương chẵn:</p>
      <div class="math-block">4k² + 12k + 9 = 4t² + 9 &nbsp;⇔&nbsp; (2k + 3)² − (2t)² = 9 &nbsp;⇔&nbsp; (2k + 3 − 2t)(2k + 3 + 2t) = 9</div>
      <p><b>Bước 2 (Phân tích các cặp ước nguyên dương của <code>9</code> bằng đánh giá chặn dưới thừa số lớn):</b></p>
      <ul>
        <li>Vì <code>k ≥ 1</code> và <code>t ≥ 1</code> nguyên dương nên thừa số lớn thỏa mãn <code>2k + 3 + 2t ≥ 2(1) + 3 + 2(1) = 7</code>.</li>
        <li>Vì tích bằng <code>9 &gt; 0</code> nên thừa số nhỏ cũng nguyên dương; mà số <code>9</code> chỉ có hai cách tách thành tích hai số nguyên dương không giảm là <code>1 × 9</code> và <code>3 × 3</code>. Do thừa số lớn phải <code>≥ 7</code> nên cặp <code>3 × 3</code> bị loại ngay, chỉ còn duy nhất <code>2k + 3 − 2t = 1</code> và <code>2k + 3 + 2t = 9</code>.</li>
        <li>Cộng vế theo vế hai phương trình để khử <code>2t</code>: <code>2(2k + 3) = 10 ⇒ 2k + 3 = 5 ⇒ k = 1</code> (và <code>t = 2</code>).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>k = 1</code> và <code>n = 12</code> vào <code>d = ${frac('3n²', 'k')}</code> ta nhận được <code>d = 3 × 144 = <b>432</b></code> (kiểm tra <code>144 + 432 = 576 = 24²</code> ✓), khớp hoàn toàn với phương pháp kẹp ở Cách 1.</p>
    `
  });

  upgradeDetailedV26('413-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>2 cặp nghiệm nguyên</b> là <code>(1, 0)</code> và <code>(−2, −1)</code>. Phân tích khối đồng bậc ba thành <code>(x − 2y)(x² + xy + 2y²) = y + 1</code>, xét <code>y = −1</code> ra <code>(−2, −1)</code> và đánh giá <code>7y² ≤ 4|y + 1|</code> tìm nốt <code>(1, 0)</code>.`,
    answerCalcHtml: `Phân tích <code>(x − 2y)(x² + xy + 2y²) = y + 1</code>. Tại <code>y = −1</code> được <code>(−2, −1)</code>; với <code>y ≠ −1</code> thì <code>7y² ≤ 4|y + 1| ⇒ y ∈ {0, 1}</code> ra thêm <code>(1, 0)</code> ⇒ <b>2</b> nghiệm.`,
    answerVerifyHtml: `Thử lại cả 2 cặp vào <code>x³ = 4y³ + x²y + y + 1</code>: cặp <code>(1, 0)</code> cho <code>1 = 0 + 0 + 0 + 1</code> ✓; cặp <code>(−2, −1)</code> cho <code>−8 = −4 − 4 − 1 + 1</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Gom nhóm khối đồng bậc ba sang vế trái và phân tích thành nhân tử):</b> Quan sát phương trình đề Chuyên Phan Bội Châu <code>x³ = 4y³ + x²y + y + 1</code>, ba hạng tử <code>x³, −x²y, −4y³</code> đều có tổng bậc bằng <code>3</code> (khối đồng bậc), còn <code>y + 1</code> chỉ có bậc nhất. Nhẩm nghiệm tỉ lệ của đa thức đồng bậc <code>t³ − t² − 4 = 0</code> thấy ngay <code>t = 2</code> là nghiệm (<code>8 − 4 − 4 = 0</code>), nghĩa là khối bậc ba chắc chắn chia hết cho nhân tử <code>(x − 2y)</code>! Ta tách từng hạng tử không bỏ bước:</p>
      <ul>
        <li>Chuyển khối bậc ba về vế trái: <code>x³ − x²y − 4y³ = y + 1</code>.</li>
        <li>Tách <code>−x²y = −2x²y + x²y</code> và thêm bớt <code>2xy²</code> để xuất hiện nhân tử chung <code>(x − 2y)</code> ở cả ba ngoặc:</li>
      </ul>
      <div class="math-block">(x³ − 2x²y) + (x²y − 2xy²) + (2xy² − 4y³) = y + 1 &nbsp;⇔&nbsp; (x − 2y)(x² + xy + 2y²) = y + 1 &nbsp;&nbsp;(1)</div>
      <p>✅ <b>Chốt Bước 1:</b> Phương trình bậc ba ban đầu đã biến đổi tương đương thành phương trình tích <code>(1)</code> giữa một nhân tử bậc nhất và một nhân tử bậc hai dương định.</p>
      <p><b>Bước 2 (Xét trường hợp đặc biệt vế phải bằng <code>0</code> và hoàn thành bình phương nhân tử bậc hai):</b> Trước khi đánh giá bất đẳng thức giá trị tuyệt đối, ta phải tách riêng trường hợp vế phải bằng <code>0</code> (vì khi tích bằng <code>0</code> thì <code>x − 2y</code> có thể bằng <code>0</code>):</p>
      <ul>
        <li>Khi <code>y + 1 = 0 ⇔ y = −1</code>: thay vào <code>(1)</code> ta được <code>(x + 2)(x² − x + 2) = 0</code>.</li>
        <li>Vì <code>x² − x + 2 = (x − ${frac('1', '2')})² + ${frac('7', '4')} ≥ ${frac('7', '4')} &gt; 0</code> với mọi <code>x</code> nên ngoặc bậc hai luôn khác <code>0</code>, buộc <code>x + 2 = 0 ⇔ x = −2</code> ⇒ thu được cặp nghiệm nguyên thứ nhất <b><code>(−2, −1)</code></b>.</li>
        <li>Tổng quát cho nhân tử bậc hai với mọi <code>x, y</code>: hoàn thành bình phương theo <code>x</code> được <code>x² + xy + 2y² = (x² + xy + ${frac('y²', '4')}) + ${frac('7', '4')}y² = (x + ${frac('y', '2')})² + ${frac('7', '4')}y² ≥ ${frac('7', '4')}y² ≥ 0</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Tìm được nghiệm <code>(−2, −1)</code> tại <code>y = −1</code>, đồng thời chứng minh được chặn dưới <code>x² + xy + 2y² ≥ ${frac('7', '4')}y²</code>.</p>
      <p><b>Bước 3 (Đánh giá giá trị tuyệt đối trên miền <code>y ≠ −1</code> để khóa chặt <code>y ∈ {0, 1}</code>):</b> Xét mọi số nguyên <code>y ≠ −1</code>:</p>
      <ul>
        <li>Vì <code>y ≠ −1</code> nên vế phải <code>y + 1 ≠ 0</code>, kéo theo nhân tử nguyên <code>x − 2y</code> ở vế trái phải khác <code>0</code>; mà <code>x − 2y ∈ ℤ</code> nên giá trị tuyệt đối thỏa mãn <code>|x − 2y| ≥ 1</code>.</li>
        <li>Lấy giá trị tuyệt đối hai vế của <code>(1)</code> và áp dụng chặn dưới ở Bước 2:</li>
      </ul>
      <div class="math-block">|y + 1| = |x − 2y| · (x² + xy + 2y²) ≥ 1 · ${frac('7', '4')}y² &nbsp;⇔&nbsp; 7y² ≤ 4|y + 1|</div>
      <ul>
        <li>Nếu <code>y ≥ 2</code>: <code>|y + 1| = y + 1 ⇒ 7y² ≤ 4y + 4 ⇔ y(7y − 4) ≤ 4</code>, vô lý vì với <code>y ≥ 2</code> thì <code>y(7y − 4) ≥ 2 × 10 = 20 &gt; 4</code>!</li>
        <li>Nếu <code>y ≤ −2</code>: <code>|y + 1| = −y − 1 ⇒ 7y² ≤ −4y − 4 ⇔ 6y² + (y + 2)² ≤ 0</code>, vô lý vì với <code>y ≤ −2</code> thì <code>6y² ≥ 24 &gt; 0</code>!</li>
        <li>Vậy khi <code>y ≠ −1</code> chỉ còn lại đúng 2 ứng viên nguyên là <code>y = 0</code> và <code>y = 1</code>:<br/>
        • Với <b><code>y = 0</code></b>: thay vào <code>(1)</code> được <code>x · x² = 1 ⇔ x³ = 1 ⇔ x = 1</code> ⇒ thu được nghiệm nguyên thứ hai <b><code>(1, 0)</code></b>.<br/>
        • Với <b><code>y = 1</code></b>: thay vào <code>(1)</code> được <code>(x − 2)(x² + x + 2) = 2</code>. Vì <code>x² + x + 2 ≥ 2</code> với mọi <code>x ∈ ℤ</code> và vế phải bằng <code>2 &gt; 0</code>, nên buộc <code>x − 2 = 1</code> và <code>x² + x + 2 = 2</code>; nhưng <code>x = 3</code> làm <code>3² + 3 + 2 = 14 ≠ 2</code> (mâu thuẫn ⇒ Loại!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Quét sạch toàn bộ tập số nguyên <code>ℤ</code>, phương trình có đúng 2 cặp nghiệm nguyên là <code>(−2, −1)</code> và <code>(1, 0)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>(1, 0)</code> vào đề gốc: <code>1³ = 4(0³) + 1²(0) + 0 + 1 ⇔ 1 = 1</code> ✓. Thay <code>(−2, −1)</code> vào đề gốc: <code>(−2)³ = −8</code> và <code>4(−1)³ + (−2)²(−1) + (−1) + 1 = −4 − 4 − 1 + 1 = −8</code> ✓. Vậy phương trình có tất cả <b><code>2</code></b> cặp nghiệm nguyên.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đặt ẩn phụ độ lệch nguyên <code>d = x − 2y</code> để hạ phương trình bậc ba về bậc hai theo <code>y</code>):</b> Từ dạng phân tích <code>(x − 2y)(x² + xy + 2y²) = y + 1</code>, đặt số nguyên <code>d = x − 2y ⇔ x = 2y + d</code>. Thay <code>x = 2y + d</code> vào ngoặc bậc hai <code>(2y + d)² + y(2y + d) + 2y² = 8y² + 5dy + d²</code>, phương trình chuyển thành tam thức theo <code>y</code>:</p>
      <div class="math-block">8d · y² + (5d² − 1)y + (d³ − 1) = 0 &nbsp;&nbsp;(với d = x − 2y ∈ ℤ)</div>
      <p><b>Bước 2 (Giải riêng hai giá trị suy biến <code>d ∈ {0, 1}</code> và khóa biệt thức <code>Δᵧ &lt; 0</code> trên phần còn lại):</b></p>
      <ul>
        <li><b>Tại <code>d = 0</code>:</b> Phương trình thành <code>−y − 1 = 0 ⇒ y = −1 ⇒ x = 2(−1) + 0 = −2</code>, nhận cặp <code>(−2, −1)</code>.</li>
        <li><b>Tại <code>d = 1</code>:</b> Phương trình thành <code>8y² + 4y = 0 ⇔ 4y(2y + 1) = 0</code>; do <code>y ∈ ℤ</code> nên <code>y = 0 ⇒ x = 2(0) + 1 = 1</code>, nhận cặp <code>(1, 0)</code>.</li>
        <li><b>Với mọi <code>d ∈ ℤ  {0, 1}</code> (tức <code>d ≤ −1</code> hoặc <code>d ≥ 2</code>):</b> Phương trình là bậc hai thật sự theo <code>y</code> có biệt thức <code>Δᵧ = (5d² − 1)² − 32d(d³ − 1) = −7d⁴ − 10d² + 32d + 1</code>. Khi <code>d ≤ −1</code> thì <code>32d ≤ −32 ⇒ Δᵧ ≤ −7 − 10 − 32 + 1 = −48 &lt; 0</code>; khi <code>d = 2</code> thì <code>Δᵧ = −112 − 40 + 64 + 1 = −87 &lt; 0</code>; và khi <code>d ≥ 3</code> thì <code>7d⁴ ≥ 189d &gt; 32d + 1 ⇒ Δᵧ &lt; 0</code> (vô nghiệm thực hoàn toàn!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách đặt tham số độ lệch <code>d</code> dùng biệt thức <code>Δᵧ</code> quét sạch cả miền âm lẫn miền dương mà không cần chia trường hợp dấu giá trị tuyệt đối, khẳng định phương trình có đúng <b><code>2</code></b> cặp nghiệm nguyên là <code>(−2, −1)</code> và <code>(1, 0)</code>.</p>
    `
  });

  upgradeDetailedV26('413-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>2</b> (tổng các giá trị của <code>y</code> từ hai nghiệm nguyên <code>(−1, 0)</code> và <code>(1, 2)</code> bằng <code>0 + 2 = 2</code>). Kẹp giữa hai lập phương liên tiếp <code>x³ &lt; y³ &lt; (x + 1)³</code> loại mọi <code>|x| ≥ 2</code>, chỉ còn <code>x ∈ {−1, 1}</code>.`,
    answerCalcHtml: `Vì <code>y³ − x³ = 2(x + ${frac('3', '4')})² + ${frac('7', '8')} &gt; 0</code> và <code>(x + 1)³ − y³ = x² − 1</code>, mọi <code>|x| ≥ 2</code> vô nghiệm; thử <code>x ∈ {−1, 0, 1}</code> được <code>y ∈ {0, 2}</code> có tổng <code><b>2</b></code>.`,
    answerVerifyHtml: `Thử lại hai cặp nghiệm trên <code>ℤ²</code> vào <code>x³ + 2x² + 3x + 2 = y³</code>: tại <code>(−1, 0)</code> được <code>0 = 0³</code> ✓; tại <code>(1, 2)</code> được <code>8 = 2³</code> ✓, tổng các giá trị <code>y</code> bằng <code>2</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh chặn dưới toàn cục <code>y³ &gt; x³</code> đúng với mọi số nguyên âm, 0 và dương):</b> Khác với kẹp bình phương trên <code>ℕ*</code>, bài toán này yêu cầu giải trên toàn tập số nguyên <code>ℤ</code> (nơi <code>x</code> có thể âm), và hàm lập phương <code>t ↦ t³</code> có ưu điểm tuyệt vời là đồng biến nghiêm ngặt trên toàn trục số thực (<code>a³ &lt; b³ ⇔ a &lt; b</code> bất kể âm dương!). Ta xét hiệu <code>y³ − x³</code> và hoàn thành bình phương không bỏ bước:</p>
      <ul>
        <li>Rút từ phương trình gốc: <code>y³ − x³ = 2x² + 3x + 2</code>.</li>
        <li>Đặt thừa số <code>2</code> ra ngoài hai hạng tử đầu và thêm bớt <code>${frac('9', '16')}</code> trong ngoặc:</li>
      </ul>
      <div class="math-block">y³ − x³ = 2(x² + ${frac('3', '2')}x + ${frac('9', '16')}) + 2 − ${frac('9', '8')} = 2(x + ${frac('3', '4')})² + ${frac('7', '8')} ≥ ${frac('7', '8')} &gt; 0 &nbsp;&nbsp;(với mọi x ∈ ℝ)</div>
      <p>✅ <b>Chốt Bước 1:</b> Với mọi số nguyên <code>x ∈ ℤ</code> (dù âm hay dương), ta luôn có bất đẳng thức nghiêm ngặt <code>y³ &gt; x³</code>, tương đương <code>y &gt; x</code>.</p>
      <p><b>Bước 2 (So sánh <code>y³</code> với lập phương nguyên kế tiếp <code>(x + 1)³</code>):</b> Vì <code>y³</code> đã lớn hơn <code>x³</code>, ta đem nó so sánh ngay với lập phương của số nguyên liền sau <code>x</code> là <code>(x + 1)³</code>:</p>
      <ul>
        <li>Khai triển hằng đẳng thức bậc ba: <code>(x + 1)³ = x³ + 3x² + 3x + 1</code>.</li>
        <li>Lấy <code>(x + 1)³</code> trừ đi <code>y³ = x³ + 2x² + 3x + 2</code>, hai hạng tử <code>x³</code> và <code>3x</code> tự triệt tiêu hoàn toàn:</li>
      </ul>
      <div class="math-block">(x + 1)³ − y³ = (x³ + 3x² + 3x + 1) − (x³ + 2x² + 3x + 2) = x² − 1</div>
      <p>✅ <b>Chốt Bước 2:</b> Khoảng cách từ <code>y³</code> đến lập phương kế tiếp <code>(x + 1)³</code> bằng đúng biểu thức bậc hai gọn gàng <code>x² − 1</code>.</p>
      <p><b>Bước 3 (Biện luận kẹp loại sạch hai nhánh vô hạn <code>|x| ≥ 2</code> và thử trực tiếp <code>x ∈ {−1, 0, 1}</code>):</b></p>
      <ul>
        <li><b>Trên toàn bộ miền <code>|x| ≥ 2</code> (tức <code>x ≤ −2</code> hoặc <code>x ≥ 2</code>):</b> Ta luôn có <code>x² ≥ 4 ⇒ x² − 1 ≥ 3 &gt; 0 ⇒ y³ &lt; (x + 1)³</code>. Kết hợp với Bước 1 thu được dây chuyền kẹp lập phương: <code>x³ &lt; y³ &lt; (x + 1)³ ⇔ x &lt; y &lt; x + 1</code>. Vì giữa hai số nguyên liên tiếp <code>x</code> và <code>x + 1</code> không tồn tại bất kỳ số nguyên <code>y</code> nào nên toàn bộ <code>|x| ≥ 2</code> đều <b>vô nghiệm</b>!</li>
        <li><b>Kiểm tra trực tiếp 3 số nguyên còn lại <code>x ∈ {−1, 0, 1}</code>:</b><br/>
        • Với <b><code>x = −1</code></b>: <code>y³ = (−1)³ + 2(−1)² + 3(−1) + 2 = −1 + 2 − 3 + 2 = 0 = 0³ ⇒ y = 0</code> ⇒ <b>Nhận cặp <code>(−1, 0)</code></b>.<br/>
        • Với <b><code>x = 0</code></b>: <code>y³ = 0 + 0 + 0 + 2 = 2</code>. Vì <code>1³ = 1 &lt; 2 &lt; 8 = 2³</code> nên không tồn tại số nguyên <code>y</code> ⇒ <b>Loại</b>.<br/>
        • Với <b><code>x = 1</code></b>: <code>y³ = 1³ + 2(1²) + 3(1) + 2 = 1 + 2 + 3 + 2 = 8 = 2³ ⇒ y = 2</code> ⇒ <b>Nhận cặp <code>(1, 2)</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trên toàn mặt phẳng nguyên <code>ℤ²</code>, phương trình có đúng hai cặp nghiệm là <code>(−1, 0)</code> và <code>(1, 2)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử lại cặp <code>(−1, 0)</code> được <code>0 = 0</code> ✓; thử lại cặp <code>(1, 2)</code> được <code>8 = 8</code> ✓. Đề bài yêu cầu tính tổng tất cả các giá trị của <code>y</code> trong các cặp nghiệm nguyên tìm được, vậy kết quả là <code>0 + 2 = <b>2</b></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Khai thác tính rời rạc của tập số nguyên <code>ℤ</code> từ đánh giá <code>y &gt; x</code>):</b> Nhân <code>8</code> vào hiệu <code>y³ − x³ = 2x² + 3x + 2</code> ta có <code>8(y³ − x³) = 16x² + 24x + 16 = (4x + 3)² + 7 ≥ 7 &gt; 0</code> với mọi <code>x</code>. Vì <code>y³ &gt; x³</code> nên hàm lập phương đồng biến kéo theo <code>y &gt; x</code>. Do cả <code>x</code> và <code>y</code> đều là các <b>số nguyên</b>, bất đẳng thức nghiêm ngặt <code>y &gt; x</code> tương đương trực tiếp với <code>y ≥ x + 1</code>!</p>
      <p><b>Bước 2 (Lập phương hai vế rút gọn trực tiếp thành bất phương trình <code>x² ≤ 1</code>):</b> Nâng hai vế của <code>y ≥ x + 1</code> lên bậc ba ta có <code>y³ ≥ (x + 1)³</code>. Thay biểu thức của <code>y³</code> từ đề bài vào vế trái:</p>
      <div class="math-block">x³ + 2x² + 3x + 2 ≥ x³ + 3x² + 3x + 1 &nbsp;⇔&nbsp; 1 ≥ x² &nbsp;⇔&nbsp; x² ≤ 1</div>
      <ul>
        <li>Với <code>x ∈ ℤ</code>, bất phương trình <code>x² ≤ 1</code> giải ra ngay lập tức <code>x ∈ {−1, 0, 1}</code> mà không cần chia miền âm dương!</li>
        <li>Hơn nữa, dấu bằng <code>y = x + 1</code> xảy ra chính xác khi <code>x² = 1 ⇔ x = ±1</code>: tại <code>x = −1</code> cho <code>y = −1 + 1 = 0</code>; tại <code>x = 1</code> cho <code>y = 1 + 1 = 2</code>; còn tại <code>x = 0</code> thì <code>y³ = 2</code> không có căn bậc ba nguyên.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hai cặp nghiệm nguyên <code>(−1, 0)</code> và <code>(1, 2)</code> trùng khớp 100% với Cách 1, cho tổng tất cả các giá trị của <code>y</code> bằng <code>0 + 2 = <b>2</b></code>.</p>
    `
  });

  upgradeDetailedV26('401-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>194</b> (giá trị nguyên chính xác của <code>S₄ = x₁⁴ + x₂⁴</code>). Phương trình <code>x² − 4x + 1 = 0</code> có <code>Δ = 12 &gt; 0</code>, theo Viète <code>x₁ + x₂ = 4, x₁x₂ = 1</code>, bình phương hai nhịp liên tiếp thu được <code>S₂ = 14</code> và <code>S₄ = 194</code>.`,
    answerCalcHtml: `Với <code>Δ = 12 &gt; 0</code>, hệ thức Viète cho <code>S₁ = 4, P = 1</code>. Tính <code>S₂ = S₁² − 2P = 14</code>, rồi nâng lên bậc bốn <code>S₄ = S₂² − 2P² = 14² − 2 = <b>194</b></code>.`,
    answerVerifyHtml: `Thử lại bằng hai nghiệm căn thức <code>x₁,₂ = 2 ± √3</code>: ta có <code>x₁,₂² = 7 ± 4√3</code> và <code>x₁,₂⁴ = 97 ± 56√3</code>, cộng hai nghiệm khử căn được <code>97 + 97 = 194</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện tồn tại nghiệm thực bằng biệt thức <code>Δ</code> và lập hệ thức Viète):</b> Trong mọi bài toán sử dụng Định lý Viète ở kỳ thi tuyển sinh vào 10 và Chuyên Toán, bước bắt buộc đầu tiên để không mất điểm trình bày là chứng minh phương trình thật sự có nghiệm thực! Xét phương trình <code>x² − 4x + 1 = 0</code> với các hệ số <code>a = 1, b = −4, c = 1</code>:</p>
      <div class="math-block">Δ = b² − 4ac = (−4)² − 4 × 1 × 1 = 16 − 4 = 12 &gt; 0</div>
      <ul>
        <li>Vì <code>Δ = 12 &gt; 0</code> nên phương trình chắc chắn có hai nghiệm thực phân biệt <code>x₁</code> và <code>x₂</code>.</li>
        <li>Áp dụng Định lý Viète, ta đọc ngay hai đại lượng đối xứng sơ cấp: tổng hai nghiệm <code>S₁ = x₁ + x₂ = −${frac('b', 'a')} = −${frac('−4', '1')} = 4</code> và tích hai nghiệm <code>P = x₁x₂ = ${frac('c', 'a')} = ${frac('1', '1')} = 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Phương trình có hai nghiệm thực phân biệt thỏa mãn <code>S₁ = x₁ + x₂ = 4</code> và <code>P = x₁x₂ = 1</code>.</p>
      <p><b>Bước 2 (Biến đổi hằng đẳng thức nhịp thứ nhất để tính tổng bình phương <code>S₂ = x₁² + x₂²</code>):</b> Thay vì giải căn bậc hai <code>√12 = 2√3</code> rồi nâng lũy thừa bậc bốn rất dễ nhầm dấu, ta dùng hằng đẳng thức bình phương của một tổng để nhảy từ bậc <code>1</code> lên bậc <code>2</code>:</p>
      <ul>
        <li>Xuất phát từ khai triển gốc: <code>(x₁ + x₂)² = x₁² + 2x₁x₂ + x₂²</code>.</li>
        <li>Chuyển hạng tử tích ở giữa <code>2x₁x₂</code> sang vế trái để cô lập tổng hai bình phương: <code>x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂</code>.</li>
        <li>Thay số từ Bước 1 vào công thức:</li>
      </ul>
      <div class="math-block">S₂ = x₁² + x₂² = S₁² − 2P = 4² − 2 × 1 = 16 − 2 = 14</div>
      <p>✅ <b>Chốt Bước 2:</b> Tổng bình phương hai nghiệm nhận giá trị nguyên tròn trịa <code>S₂ = 14</code>.</p>
      <p><b>Bước 3 (Bình phương nhịp thứ hai nâng từ bậc 2 lên thẳng bậc 4 không bỏ bước):</b> Tư duy bắc cầu tương tự Bước 2: coi <code>A = x₁²</code> và <code>B = x₂²</code> là hai số hạng mới, khi đó tổng của chúng đã biết là <code>A + B = S₂ = 14</code>, còn tích của chúng là <code>A · B = x₁² · x₂² = (x₁x₂)² = P²</code> (lưu ý phải bình phương cả tích <code>P</code>!):</p>
      <ul>
        <li>Áp dụng hằng đẳng thức <code>A² + B² = (A + B)² − 2AB</code> với <code>A = x₁², B = x₂²</code>: <code>(x₁²)² + (x₂²)² = (x₁² + x₂²)² − 2x₁²x₂²</code>.</li>
        <li>Viết lại theo luỹ thừa bậc bốn và thay <code>S₂ = 14, P = 1</code> vào:</li>
      </ul>
      <div class="math-block">S₄ = x₁⁴ + x₂⁴ = S₂² − 2P² = 14² − 2 × 1² = 196 − 2 = 194</div>
      <p>✅ <b>Chốt Bước 3:</b> Tổng lũy thừa bậc bốn của hai nghiệm bằng đúng <code>S₄ = 194</code> mà không cần đụng tới một dấu căn nào.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng nghiệm căn thức tường minh &amp; Kết luận):</b> Giải trực tiếp <code>(x − 2)² = 3</code> được <code>x₁ = 2 + √3</code> và <code>x₂ = 2 − √3</code>. Bình phương lần 1: <code>x₁² = 4 + 4√3 + 3 = 7 + 4√3</code> và <code>x₂² = 7 − 4√3</code> (tổng <code>= 14</code> ✓). Bình phương lần 2: <code>x₁⁴ = 49 + 56√3 + 48 = 97 + 56√3</code> và <code>x₂⁴ = 97 − 56√3</code>; cộng lại hai phần vô tỉ <code>±56√3</code> tự triệt tiêu sạch cho <code>97 + 97 = 194</code> (khớp 100%!). Vậy giá trị chính xác cần tìm là <b><code>S₄ = 194</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Thiết lập hệ thức Truy hồi Newton–Girard trực tiếp từ phương trình bậc hai):</b> Vì <code>x₁, x₂</code> là hai nghiệm thực của <code>x² − 4x + 1 = 0</code> (với <code>Δ = 12 &gt; 0</code> và <code>x₁x₂ = 1 ≠ 0</code>), mỗi nghiệm đều thỏa mãn đẳng thức hạ bậc <code>x² = 4x − 1</code>. Nhân cả hai vế với <code>x<sup>n−2</sup></code> (với mọi <code>n ≥ 2</code>), ta có <code>x₁ⁿ = 4x₁<sup>n−1</sup> − x₁<sup>n−2</sup></code> và <code>x₂ⁿ = 4x₂<sup>n−1</sup> − x₂<sup>n−2</sup></code>.</p>
      <p><b>Bước 2 (Cộng hai đẳng thức theo hai nghiệm và tính dây chuyền từ <code>S₀</code> lên <code>S₄</code>):</b> Đặt <code>Sₙ = x₁ⁿ + x₂ⁿ</code>, cộng vế theo vế hai đẳng thức ở Bước 1 ta thu được quy luật truy hồi tuyến tính:</p>
      <div class="math-block">Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub> &nbsp;&nbsp;(với hai mốc đầu S₀ = x₁⁰ + x₂⁰ = 1 + 1 = 2 và S₁ = x₁ + x₂ = 4)</div>
      <ul>
        <li>Tại <code>n = 2</code>: <code>S₂ = 4S₁ − S₀ = 4 × 4 − 2 = 16 − 2 = 14</code>.</li>
        <li>Tại <code>n = 3</code>: <code>S₃ = 4S₂ − S₁ = 4 × 14 − 4 = 56 − 4 = 52</code>.</li>
        <li>Tại <code>n = 4</code>: <code>S₄ = 4S₃ − S₂ = 4 × 52 − 14 = 208 − 14 = 194</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp Truy hồi Newton–Girard vừa cho kết quả <code>S₄ = <b>194</b></code> trùng khít với Cách 1, vừa tặng kèm sẵn giá trị bậc lẻ trung gian <code>S₃ = 52</code> để tính tiếp <code>S₅, S₆, ...</code> chỉ bằng phép nhân trừ số nguyên đơn giản.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Giải hai nghiệm liên hợp vô tỉ và bình phương từng tầng):</b> Viết phương trình gốc dưới dạng hoàn thành bình phương <code>(x − 2)² − 3 = 0 ⇔ x = 2 ± √3</code>. Đặt <code>x₁ = 2 + √3</code> và <code>x₂ = 2 − √3</code> là cặp số vô tỉ liên hợp. Tính bình phương từng nghiệm:</p>
      <ul>
        <li><code>x₁² = (2 + √3)² = 2² + 2 · 2 · √3 + (√3)² = 4 + 4√3 + 3 = 7 + 4√3</code>.</li>
        <li>Tương tự do tính đối xứng dấu trước <code>√3</code>: <code>x₂² = (2 − √3)² = 7 − 4√3</code>.</li>
      </ul>
      <p><b>Bước 2 (Nâng lên bậc bốn và cộng khử hoàn toàn phần căn thức <code>√3</code>):</b> Bình phương thêm một nhịp nữa cho cả hai biểu thức liên hợp:</p>
      <div class="math-block">x₁⁴ + x₂⁴ = (7 + 4√3)² + (7 − 4√3)² = (97 + 56√3) + (97 − 56√3) = 194</div>
      <p><i>(Trong đó <code>7² + (4√3)² = 49 + 16 × 3 = 49 + 48 = 97</code> và hạng tử chéo <code>2 × 7 × 4√3 = 56√3</code> triệt tiêu sạch với <code>−56√3</code>!)</i></p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo hiện tượng xấp xỉ nguyên):</b> Vì <code>√3 ≈ 1.73205</code> nên nghiệm nhỏ <code>x₂ = 2 − √3 ≈ 0.26795 ∈ (0, 1)</code>, kéo theo <code>x₂⁴ ≈ 0.00515</code> cực nhỏ! Điều này giải thích vì sao trên máy tính cầm tay <code>(2 + √3)⁴ = 194 − (2 − √3)⁴ ≈ 193.99485</code> sát nút số nguyên <code>194</code>, đồng thời xác nhận <code>S₄ = <b>194</b></code> đúng tuyệt đối.</p>
    `
  });

  upgradeDetailedV26('401-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>724</b> (giá trị chính xác của tổng lũy thừa bậc lẻ <code>S₅ = x₁⁵ + x₂⁵</code>). Từ hệ thức Viète <code>x₁ + x₂ = 4, x₁x₂ = 1</code>, tính hai bậc trung gian <code>S₂ = 14</code> và <code>S₃ = 52</code> rồi ghép tích <code>S₅ = S₂S₃ − P²S₁ = 724</code>.`,
    answerCalcHtml: `Với <code>Δ = 12 &gt; 0</code>, từ <code>S₁ = 4, P = 1</code> tính được <code>S₂ = 14</code> và <code>S₃ = 52</code>. Thay vào đồng nhất thức ghép bậc <code>S₅ = S₂S₃ − P²S₁ = 14 × 52 − 4 = <b>724</b></code>.`,
    answerVerifyHtml: `Kiểm chứng độc lập bằng Truy hồi Newton <code>Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub></code>: từ <code>S₃ = 52</code> và <code>S₄ = 194</code> tính được <code>S₅ = 4 × 194 − 52 = 776 − 52 = 724</code> khớp tuyệt đối.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện tồn tại nghiệm thực và tính tổng bình phương <code>S₂</code>):</b> Bậc <code>5</code> là bậc lẻ nên không thể chỉ bình phương liên tiếp như bậc <code>4</code>, mà chiến lược tối ưu là chuẩn bị hai viên gạch bậc <code>2</code> và bậc <code>3</code> rồi nhân ghép chúng lại (<code>2 + 3 = 5</code>)! Trước hết, xét phương trình <code>x² − 4x + 1 = 0</code>:</p>
      <ul>
        <li>Biệt thức <code>Δ = (−4)² − 4 × 1 × 1 = 16 − 4 = 12 &gt; 0</code> ⇒ phương trình có hai nghiệm thực phân biệt <code>x₁, x₂</code>.</li>
        <li>Theo Định lý Viète: <code>S₁ = x₁ + x₂ = 4</code> và <code>P = x₁x₂ = 1</code>.</li>
        <li>Tính viên gạch thứ nhất (tổng bậc hai <code>S₂</code>):</li>
      </ul>
      <div class="math-block">S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 4² − 2 × 1 = 16 − 2 = 14</div>
      <p>✅ <b>Chốt Bước 1:</b> Có hai nghiệm thực phân biệt với <code>S₁ = 4</code>, <code>P = 1</code> và tổng bậc hai <code>S₂ = 14</code>.</p>
      <p><b>Bước 2 (Chứng minh từ gốc hằng đẳng thức tổng hai lập phương và tính <code>S₃</code>):</b> Để tính viên gạch thứ hai <code>S₃ = x₁³ + x₂³</code> theo tổng và tích mà không nhầm hệ số, ta xuất phát từ khai triển lập phương của một tổng:</p>
      <ul>
        <li>Ta có hằng đẳng thức: <code>(x₁ + x₂)³ = x₁³ + 3x₁²x₂ + 3x₁x₂² + x₂³ = (x₁³ + x₂³) + 3x₁x₂(x₁ + x₂)</code>.</li>
        <li>Chuyển cụm <code>3x₁x₂(x₁ + x₂)</code> sang vế kia để cô lập <code>x₁³ + x₂³</code> và thay số:</li>
      </ul>
      <div class="math-block">S₃ = x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) = 4³ − 3 × 1 × 4 = 64 − 12 = 52</div>
      <p>✅ <b>Chốt Bước 2:</b> Viên gạch tổng bậc ba nhận giá trị chính xác <code>S₃ = 52</code>.</p>
      <p><b>Bước 3 (Nhân phân phối <code>S₂ · S₃</code> để tách phần dư chéo và rút gọn <code>S₅</code>):</b> Một lỗi sai kinh điển của học sinh là tưởng nhầm <code>x₁⁵ + x₂⁵ = (x₁² + x₂²)(x₁³ + x₂³)</code>! Hãy nhân phân phối đủ <code>4</code> hạng tử của tích <code>(x₁² + x₂²)(x₁³ + x₂³)</code> để thấy rõ hai hạng tử chéo phát sinh:</p>
      <ul>
        <li>Khai triển từng cặp: <code>(x₁² + x₂²)(x₁³ + x₂³) = x₁² · x₁³ + x₁² · x₂³ + x₂² · x₁³ + x₂² · x₂³</code>.</li>
        <li>Gom hai đầu thành <code>(x₁⁵ + x₂⁵)</code> và đặt nhân tử chung <code>x₁²x₂² = (x₁x₂)²</code> cho hai hạng tử chéo ở giữa:</li>
      </ul>
      <div class="math-block">(x₁² + x₂²)(x₁³ + x₂³) = (x₁⁵ + x₂⁵) + (x₁x₂)²(x₁ + x₂) &nbsp;⇔&nbsp; S₅ = S₂ · S₃ − P² · S₁</div>
      <ul>
        <li>Thay các giá trị đã chốt (<code>S₂ = 14, S₃ = 52, P = 1, S₁ = 4</code>) vào: <code>S₅ = 14 × 52 − 1² × 4 = 728 − 4 = 724</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trừ đi phần dư chéo <code>P² · S₁ = 4</code>, ta thu được <code>S₅ = 724</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng dây chuyền Truy hồi Newton &amp; Kết luận):</b> Vì mỗi nghiệm của <code>x² − 4x + 1 = 0</code> thỏa <code>xⁿ = 4x<sup>n−1</sup> − x<sup>n−2</sup></code> nên <code>Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub></code>. Với <code>S₂ = 14, S₃ = 52</code> ta tính được <code>S₄ = 4(52) − 14 = 194</code> và <code>S₅ = 4(194) − 52 = 776 − 52 = 724</code> (trùng khớp 100%!). Vậy giá trị chính xác của biểu thức là <b><code>S₅ = 724</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Khai triển Nhị thức Newton – Tam giác Pascal bậc 5 của tổng <code>(x₁ + x₂)⁵</code>):</b> Hàng thứ <code>5</code> của Tam giác Pascal có các hệ số đối xứng <code>1, 5, 10, 10, 5, 1</code>. Khai triển đầy đủ <code>(x₁ + x₂)⁵</code> và nhóm các cặp hạng tử đối xứng đầu – cuối theo từng tầng:</p>
      <div class="math-block">(x₁ + x₂)⁵ = (x₁⁵ + x₂⁵) + 5x₁x₂(x₁³ + x₂³) + 10(x₁x₂)²(x₁ + x₂)</div>
      <p><b>Bước 2 (Tính <code>S₃</code> và thay trực tiếp các đại lượng Viète vào đồng nhất thức bậc 5):</b></p>
      <ul>
        <li>Từ <code>x² − 4x + 1 = 0</code> (có <code>Δ = 12 &gt; 0</code>), theo Viète ta có <code>S₁ = x₁ + x₂ = 4</code> và <code>P = x₁x₂ = 1</code>.</li>
        <li>Tính tổng bậc ba: <code>S₃ = x₁³ + x₂³ = S₁³ − 3P · S₁ = 4³ − 3 × 1 × 4 = 64 − 12 = 52</code>.</li>
        <li>Thay <code>S₁ = 4, P = 1, S₃ = 52</code> vào đẳng thức ở Bước 1: <code>4⁵ = S₅ + 5 × 1 × 52 + 10 × 1² × 4 ⇒ 1024 = S₅ + 260 + 40 = S₅ + 300 ⇒ S₅ = 1024 − 300 = 724</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Truy hồi Newton):</b> Dùng thêm công thức truy hồi <code>Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub></code> xuất phát từ <code>S₀ = 2, S₁ = 4</code> cho dãy <code>2 → 4 → 14 → 52 → 194 → 724</code>. Cả ba con đường độc lập đều hội tụ chính xác tại <b><code>S₅ = 724</code></b>!</p>
    `
  });

  upgradeDetailedV26('401-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>M = 433</b> (hoặc <b>433</b>). Dùng định nghĩa nghiệm <code>x₂² − 5x₂ + 2 = 0 ⇒ 5x₂ − 2 = x₂²</code> biến cụm lệch <code>5x₂³ − 2x₂² = x₂⁴</code> về tổng đối xứng <code>M = x₁⁴ + x₂⁴</code>, rồi tính theo Viète được <code>21² − 8 = 433</code>.`,
    answerCalcHtml: `Với <code>Δ = 17 &gt; 0</code>, có <code>S₁ = 5, P = 2</code> và <code>5x₂³ − 2x₂² = x₂²(5x₂ − 2) = x₂⁴ ⇒ M = x₁⁴ + x₂⁴</code>. Tính <code>S₂ = 21 ⇒ M = 21² − 2(2²) = <b>433</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng hạ bậc tuyến tính (<code>x² = 5x − 2</code>): cả <code>x₁⁴</code> và <code>5x₂³ − 2x₂²</code> đều hạ về <code>105xᵢ − 46</code>, cộng lại được <code>M = 105(5) − 92 = 433</code> đúng 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện tồn tại hai nghiệm phân biệt và ghi nhận hệ thức Viète):</b> Xét phương trình bậc hai <code>x² − 5x + 2 = 0</code> có các hệ số <code>a = 1, b = −5, c = 2</code>:</p>
      <ul>
        <li>Tính biệt thức: <code>Δ = (−5)² − 4 × 1 × 2 = 25 − 8 = 17 &gt; 0</code> ⇒ phương trình luôn có hai nghiệm thực phân biệt <code>x₁, x₂</code>.</li>
        <li>Áp dụng Định lý Viète, ta có tổng và tích hai nghiệm:</li>
      </ul>
      <div class="math-block">S₁ = x₁ + x₂ = 5 &nbsp;&nbsp;và&nbsp;&nbsp; P = x₁x₂ = 2</div>
      <p>✅ <b>Chốt Bước 1:</b> Phương trình có hai nghiệm thực phân biệt với <code>x₁ + x₂ = 5</code> và <code>x₁x₂ = 2</code>.</p>
      <p><b>Bước 2 (Khử tính bất đối xứng của <code>M = x₁⁴ + 5x₂³ − 2x₂²</code> bằng định nghĩa nghiệm trên phương trình gốc):</b> Tại sao ta chưa thể thay trực tiếp Viète vào <code>M</code>? Bởi vì <code>x₁</code> có bậc <code>4</code> trong khi <code>x₂</code> lại xuất hiện ở cụm bậc <code>3</code> và bậc <code>2</code> là <code>5x₂³ − 2x₂²</code> (biểu thức lệch vai trò!). Bí quyết vàng để xử lý mọi biểu thức Viète bất đối xứng là quay về <b>định nghĩa nghiệm</b>:</p>
      <ul>
        <li>Vì <code>x₂</code> là một nghiệm của phương trình <code>x² − 5x + 2 = 0</code>, khi thay <code>x = x₂</code> vào phương trình ta có đẳng thức luôn đúng: <code>x₂² − 5x₂ + 2 = 0</code>.</li>
        <li>Chuyển <code>−5x₂ + 2</code> sang vế phải, ta phát hiện <code>5x₂ − 2 = x₂²</code> (chính là các hệ số <code>5</code> và <code>−2</code> đang nằm trong đề bài!).</li>
        <li>Đặt nhân tử chung <code>x₂²</code> ở cụm chứa <code>x₂</code> của biểu thức <code>M</code> rồi thế <code>5x₂ − 2 = x₂²</code> vào:</li>
      </ul>
      <div class="math-block">5x₂³ − 2x₂² = x₂²(5x₂ − 2) = x₂² · x₂² = x₂⁴ &nbsp;⇒&nbsp; M = x₁⁴ + x₂⁴</div>
      <p>✅ <b>Chốt Bước 2:</b> Biểu thức bất đối xứng cồng kềnh đã thu gọn hoàn hảo thành tổng lũy thừa đối xứng chuẩn mực <code>M = x₁⁴ + x₂⁴</code>.</p>
      <p><b>Bước 3 (Bình phương hai nhịp tính chính xác <code>x₁⁴ + x₂⁴</code> theo tổng <code>5</code> và tích <code>2</code>):</b> Ta thực hiện tuần tự hai bước nâng bậc từ <code>1 → 2 → 4</code>, đặc biệt chú ý ở nhịp thứ hai tích <code>P = 2 ≠ 1</code> nên phải bình phương thành <code>P² = 4</code>:</p>
      <ul>
        <li><b>Nhịp 1 (tính <code>S₂ = x₁² + x₂²</code>):</b> <code>S₂ = (x₁ + x₂)² − 2x₁x₂ = 5² − 2 × 2 = 25 − 4 = 21</code>.</li>
        <li><b>Nhịp 2 (tính <code>M = x₁⁴ + x₂⁴</code>):</b> <code>M = (x₁²)² + (x₂²)² = (x₁² + x₂²)² − 2(x₁x₂)² = 21² − 2 × 2² = 441 − 2 × 4 = 441 − 8 = 433</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Thu được giá trị nguyên chính xác <code>M = 433</code> (tránh được bẫy hay gặp là quên bình phương <code>P</code> tính nhầm <code>441 − 2 × 2 = 437</code>!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng kỹ thuật hạ bậc tuyến tính &amp; Kết luận):</b> Với mọi nghiệm <code>x</code> thỏa <code>x² = 5x − 2</code>, ta hạ bậc trực tiếp: <code>x₁⁴ = (5x₁ − 2)² = 25x₁² − 20x₁ + 4 = 25(5x₁ − 2) − 20x₁ + 4 = 105x₁ − 46</code>; và <code>5x₂³ − 2x₂² = 5x₂(5x₂ − 2) − 2(5x₂ − 2) = 25x₂² − 20x₂ + 4 = 105x₂ − 46</code>. Cộng lại được <code>M = 105(x₁ + x₂) − 92 = 105 × 5 − 92 = 525 − 92 = 433</code> (khớp tuyệt đối!). Vậy <b><code>M = 433</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kỹ thuật Hạ bậc vạn năng đưa mọi đa thức của nghiệm về dạng bậc nhất <code>ax + b</code>):</b> Ngay cả khi học sinh không nhìn ra mẹo gom nhân tử <code>x₂²(5x₂ − 2) = x₂⁴</code>, ta vẫn luôn giải được mọi biểu thức đa thức bất kỳ nhờ quy tắc thế liên tiếp <code>x² = 5x − 2</code> (do <code>x₁, x₂</code> là nghiệm của <code>x² − 5x + 2 = 0</code> với <code>Δ = 17 &gt; 0</code>):</p>
      <ul>
        <li>Hạ bậc hạng tử của <code>x₁</code>: <code>x₁⁴ = (x₁²)² = (5x₁ − 2)² = 25x₁² − 20x₁ + 4 = 25(5x₁ − 2) − 20x₁ + 4 = 125x₁ − 50 − 20x₁ + 4 = 105x₁ − 46</code>.</li>
        <li>Hạ bậc cụm của <code>x₂</code>: vì <code>x₂³ = x₂ · x₂² = x₂(5x₂ − 2) = 5x₂² − 2x₂</code>, thay vào được <code>5x₂³ − 2x₂² = 5(5x₂² − 2x₂) − 2x₂² = 23x₂² − 10x₂ = 23(5x₂ − 2) − 10x₂ = 115x₂ − 46 − 10x₂ = 105x₂ − 46</code>!</li>
      </ul>
      <p><b>Bước 2 (Cộng ghép hai biểu thức bậc nhất và thay tổng Viète <code>x₁ + x₂ = 5</code>):</b></p>
      <div class="math-block">M = (105x₁ − 46) + (105x₂ − 46) = 105(x₁ + x₂) − 92 = 105 × 5 − 92 = 525 − 92 = 433</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Truy hồi Newton):</b> Tính thêm qua dây chuyền Newton <code>Sₙ = 5S<sub>n−1</sub> − 2S<sub>n−2</sub></code> (<code>S₀ = 2, S₁ = 5</code>): <code>S₂ = 21 → S₃ = 5(21) − 2(5) = 95 → S₄ = 5(95) − 2(21) = 475 − 42 = <b>433</b></code>. Cả ba phương pháp đều cho cùng kết quả <code>M = 433</code>!</p>
    `
  });

  upgradeDetailedV26('401-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>K = 508</b> (hoặc <b>508</b>). Phương trình <code>x² − 6x + 2 = 0</code> có <code>Δ = 28 &gt; 0</code>, <code>x₁ + x₂ = 6</code> và <code>x₁x₂ = 2 ≠ 0</code>; quy đồng mẫu chung đưa về <code>K = S₄ ÷ P = 1016 ÷ 2 = 508</code>.`,
    answerCalcHtml: `Từ <code>S₁ = 6, P = 2 ≠ 0</code>, quy đồng <code>K = ${frac('x₁⁴ + x₂⁴', 'x₁x₂')}</code>. Tính <code>S₂ = 6² − 4 = 32</code>, rồi <code>S₄ = 32² − 2(2²) = 1016 ⇒ K = 1016 ÷ 2 = <b>508</b></code>.`,
    answerVerifyHtml: `Thử lại bằng nghiệm căn thức <code>x₁,₂ = 3 ± √7</code>: do <code>${frac('1', 'x₂')} = ${frac('x₁', '2')}</code> và <code>(3 ± √7)⁴ = 508 ± 192√7</code> nên trung bình cộng hai lũy thừa bậc bốn bằng đúng <code>508</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện nghiệm thực và điều kiện xác định mẫu thức khác 0):</b> Biểu thức <code>K = ${frac('x₁³', 'x₂')} + ${frac('x₂³', 'x₁')}</code> chứa ẩn nghiệm ở dưới mẫu số, nên ngoài việc kiểm tra biệt thức <code>Δ &gt; 0</code>, bài giải chuẩn mực phải chỉ rõ cả hai nghiệm đều khác <code>0</code>! Xét phương trình <code>x² − 6x + 2 = 0</code>:</p>
      <ul>
        <li>Biệt thức <code>Δ = (−6)² − 4 × 1 × 2 = 36 − 8 = 28 &gt; 0</code> ⇒ phương trình có hai nghiệm thực phân biệt <code>x₁, x₂</code>.</li>
        <li>Theo Định lý Viète: tổng hai nghiệm <code>S₁ = x₁ + x₂ = 6</code> và tích hai nghiệm <code>P = x₁x₂ = 2</code>.</li>
        <li>Vì tích <code>x₁x₂ = 2 ≠ 0</code> nên chắc chắn <code>x₁ ≠ 0</code> và <code>x₂ ≠ 0</code>, đảm bảo cả hai phân thức trong <code>K</code> hoàn toàn xác định.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Phương trình có hai nghiệm thực khác <code>0</code> thỏa mãn <code>S₁ = 6</code>, <code>P = 2</code> và biểu thức <code>K</code> xác định hợp lệ.</p>
      <p><b>Bước 2 (Quy đồng mẫu thức chung để chuyển tổng nghịch đảo lệch về tổng lũy thừa bậc bốn):</b> Để gom hai phân thức <code>${frac('x₁³', 'x₂')}</code> và <code>${frac('x₂³', 'x₁')}</code> về các đại lượng đối xứng quen thuộc, ta quy đồng với mẫu thức chung chính là tích hai nghiệm <code>x₁x₂</code>:</p>
      <ul>
        <li>Nhân cả tử và mẫu phân thức thứ nhất với <code>x₁</code>: <code>${frac('x₁³', 'x₂')} = ${frac('x₁³ · x₁', 'x₁x₂')} = ${frac('x₁⁴', 'x₁x₂')}</code>.</li>
        <li>Nhân cả tử và mẫu phân thức thứ hai với <code>x₂</code>: <code>${frac('x₂³', 'x₁')} = ${frac('x₂³ · x₂', 'x₁x₂')} = ${frac('x₂⁴', 'x₁x₂')}</code>.</li>
      </ul>
      <div class="math-block">K = ${frac('x₁³', 'x₂')} + ${frac('x₂³', 'x₁')} = ${frac('x₁⁴ + x₂⁴', 'x₁x₂')} = ${frac('S₄', 'P')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Bài toán rút gọn hoàn toàn về việc tính tử số <code>S₄ = x₁⁴ + x₂⁴</code> rồi chia cho mẫu số <code>P = 2</code>.</p>
      <p><b>Bước 3 (Tính tuần tự <code>S₂</code>, <code>S₄</code> không bỏ bước và chia cho mẫu số <code>P</code>):</b> Ta thực hiện từng nấc nâng bậc cẩn thận với <code>S₁ = 6</code> và <code>P = 2</code>:</p>
      <ul>
        <li><b>Tính tổng bình phương <code>S₂</code>:</b> <code>S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 6² − 2 × 2 = 36 − 4 = 32</code>.</li>
        <li><b>Tính tổng bậc bốn <code>S₄</code>:</b> Áp dụng <code>(x₁²)² + (x₂²)² = (x₁² + x₂²)² − 2(x₁x₂)²</code>. Lưu ý bình phương tích là <code>P² = 2² = 4</code> và <code>32² = (30 + 2)² = 900 + 120 + 4 = 1024</code>, suy ra <code>S₄ = 1024 − 2 × 4 = 1024 − 8 = 1016</code>.</li>
        <li><b>Thay vào biểu thức <code>K</code>:</b> <code>K = ${frac('S₄', 'P')} = ${frac('1016', '2')} = 508</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tử số bằng <code>1016</code> chia cho mẫu số <code>2</code> cho kết quả nguyên chính xác <code>K = 508</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng Truy hồi Newton &amp; Kết luận):</b> Từ <code>x² − 6x + 2 = 0 ⇒ x² = 6x − 2</code>, ta có hệ thức truy hồi <code>Sₙ = 6S<sub>n−1</sub> − 2S<sub>n−2</sub></code> với <code>S₀ = 2, S₁ = 6</code>: tính lần lượt <code>S₂ = 6(6) − 2(2) = 32</code>, <code>S₃ = 6(32) − 2(6) = 192 − 12 = 180</code>, <code>S₄ = 6(180) − 2(32) = 1080 − 64 = 1016</code>, chia cho <code>P = 2</code> được <code>K = 508</code> (khớp 100%!). Vậy <b><code>K = 508</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Dùng hệ thức tích <code>x₁x₂ = 2</code> để khử mẫu ngay từ đầu mà không cần quy đồng bậc bốn):</b> Vì <code>Δ = 28 &gt; 0</code> và <code>x₁x₂ = 2 ≠ 0</code>, ta rút trực tiếp nghịch đảo từng nghiệm: <code>${frac('1', 'x₂')} = ${frac('x₁', '2')}</code> và <code>${frac('1', 'x₁')} = ${frac('x₂', '2')}</code>, từ đó <code>K = ${frac('1', '2')}(x₁⁴ + x₂⁴) = ${frac('1', '2')}S₄</code>. Để tránh hoàn toàn nguy cơ quên bình phương <code>P²</code> ở công thức bậc 4, ta dùng dây chuyền Truy hồi Newton từ phương trình <code>x² = 6x − 2</code>:</p>
      <div class="math-block">Sₙ = 6S<sub>n−1</sub> − 2S<sub>n−2</sub> &nbsp;&nbsp;(với S₀ = 2, &nbsp;S₁ = 6)</div>
      <p><b>Bước 2 (Chạy dây chuyền tuyến tính từ bậc 2 lên bậc 4):</b></p>
      <ul>
        <li>Bậc 2: <code>S₂ = 6S₁ − 2S₀ = 6 × 6 − 2 × 2 = 36 − 4 = 32</code>.</li>
        <li>Bậc 3: <code>S₃ = 6S₂ − 2S₁ = 6 × 32 − 2 × 6 = 192 − 12 = 180</code>.</li>
        <li>Bậc 4: <code>S₄ = 6S₃ − 2S₂ = 6 × 180 − 2 × 32 = 1080 − 64 = 1016 ⇒ K = ${frac('1016', '2')} = 508</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng nghiệm căn thức liên hợp):</b> Giải trực tiếp <code>(x − 3)² = 7 ⇒ x₁,₂ = 3 ± √7</code>. Ta có <code>x₁,₂² = 9 + 7 ± 6√7 = 16 ± 6√7</code>, bình phương tiếp <code>x₁,₂⁴ = 256 + 36 × 7 ± 192√7 = 256 + 252 ± 192√7 = 508 ± 192√7</code>. Do đó <code>K = ${frac('(508 + 192√7) + (508 − 192√7)', '2')} = <b>508</b></code>, khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('410-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>P(5) = 29</b> (hoặc <b>29</b>). Xét đa thức phụ bậc bốn hệ số đầu bằng <code>1</code> là <code>Q(x) = P(x) − x</code> có đủ 4 nghiệm <code>1, 2, 3, 4</code> nên <code>P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</code>, thay <code>x = 5</code> được <code>24 + 5 = 29</code>.`,
    answerCalcHtml: `Đặt <code>Q(x) = P(x) − x</code> (bậc 4, hệ số đầu <code>1</code>) có 4 nghiệm <code>1, 2, 3, 4</code>. Theo Bézout: <code>P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x ⇒ P(5) = 24 + 5 = <b>29</b></code>.`,
    answerVerifyHtml: `Thử lại <code>P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</code>: hệ số bậc 4 bằng <code>1</code>, tại <code>x ∈ {1, 2, 3, 4}</code> tích bằng <code>0</code> cho <code>P(x) = x</code>, tại <code>x = 5</code> cho <code>29</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện quy luật giá trị biên và lập đa thức phụ <code>Q(x) = P(x) − x</code>):</b> Nếu thay trực tiếp <code>x = 1, 2, 3, 4</code> vào <code>P(x) = x⁴ + ax³ + bx² + cx + d</code> để giải hệ 4 phương trình 4 ẩn <code>a, b, c, d</code> thì khối lượng tính toán rất lớn và dễ nhầm dấu. Thay vào đó, quan sát bốn giả thiết <code>P(1) = 1, P(2) = 2, P(3) = 3, P(4) = 4</code> đều có chung cấu trúc <code>P(k) = k ⇔ P(k) − k = 0</code>! Vì vậy ta định nghĩa đa thức hiệu:</p>
      <div class="math-block">Q(x) = P(x) − x = x⁴ + ax³ + bx² + (c − 1)x + d</div>
      <ul>
        <li>Phép trừ đi biểu thức bậc nhất <code>x</code> chỉ làm thay đổi hệ số bậc nhất từ <code>c</code> sang <code>c − 1</code>, hoàn toàn không ảnh hưởng tới hạng tử bậc cao nhất <code>x⁴</code>.</li>
        <li>Do đó <code>Q(x)</code> chắc chắn vẫn là một <b>đa thức bậc bốn có hệ số cao nhất bằng <code>1</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đa thức phụ <code>Q(x) = P(x) − x</code> có bậc <code>4</code> và hệ số bậc cao nhất bằng <code>1</code>.</p>
      <p><b>Bước 2 (Áp dụng Định lý Bézout phân tích <code>Q(x)</code> thành tích 4 nhân tử bậc nhất):</b> Ta kiểm tra giá trị của <code>Q(x)</code> tại bốn điểm nguyên dương đầu tiên:</p>
      <ul>
        <li><code>Q(1) = P(1) − 1 = 1 − 1 = 0</code>; &nbsp;<code>Q(2) = P(2) − 2 = 2 − 2 = 0</code>.</li>
        <li><code>Q(3) = P(3) − 3 = 3 − 3 = 0</code>; &nbsp;<code>Q(4) = P(4) − 4 = 4 − 4 = 0</code>.</li>
        <li>Theo Định lý nhân tử Bézout, vì <code>Q(x)</code> chia hết cho từng nhị thức <code>(x − 1), (x − 2), (x − 3), (x − 4)</code> đôi một nguyên tố cùng nhau nên <code>Q(x)</code> chia hết cho tích của chúng. Mà <code>Q(x)</code> có bậc đúng bằng <code>4</code> và hệ số cao nhất bằng <code>1</code>, nên thương số phải là hằng số <code>1</code>:</li>
      </ul>
      <div class="math-block">Q(x) = (x − 1)(x − 2)(x − 3)(x − 4) &nbsp;⇒&nbsp; P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</div>
      <p>✅ <b>Chốt Bước 2:</b> Xác định được biểu thức tường minh duy nhất của <code>P(x)</code> mà không cần giải hệ phương trình tìm <code>a, b, c, d</code>.</p>
      <p><b>Bước 3 (Thay trực tiếp <code>x = 5</code> để tính giá trị <code>P(5)</code> và tránh bẫy quán tính):</b> Nhiều học sinh nhìn dãy <code>1, 2, 3, 4</code> dễ vội vàng đoán <code>P(5) = 5</code> — đó chính là cái bẫy lớn nhất! Khi thay <code>x = 5</code> vào công thức vừa chứng minh, cụm tích 4 ngoặc không còn bằng <code>0</code> nữa mà nhảy vọt thành <code>4! = 24</code>:</p>
      <ul>
        <li>Tính từng nhân tử tại <code>x = 5</code>: <code>5 − 1 = 4</code>, <code>5 − 2 = 3</code>, <code>5 − 3 = 2</code>, <code>5 − 4 = 1</code>.</li>
        <li>Nhân bốn nhân tử rồi cộng thêm <code>5</code>:</li>
      </ul>
      <div class="math-block">P(5) = (5 − 1)(5 − 2)(5 − 3)(5 − 4) + 5 = 4 × 3 × 2 × 1 + 5 = 24 + 5 = 29</div>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị chính xác tại <code>x = 5</code> là <code>P(5) = 29</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Khai triển kiểm chứng <code>P(x) = (x² − 5x + 4)(x² − 5x + 6) + x = x⁴ − 10x³ + 35x² − 49x + 24</code> có đúng hệ số đầu bằng <code>1</code>; thử lại <code>P(1) = 1 − 10 + 35 − 49 + 24 = 1</code> ✓, <code>P(2) = 16 − 80 + 140 − 98 + 24 = 2</code> ✓, và <code>P(5) = 625 − 1250 + 875 − 245 + 24 = 29</code> ✓. Vậy <b><code>P(5) = 29</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Cơ sở lý thuyết của Bảng Sai phân Hữu hạn cấp 4):</b> Với mọi đa thức bậc <code>m</code> có hệ số bậc cao nhất bằng <code>a</code>, mỗi lần lấy hiệu sai phân tiến <code>Δf(x) = f(x + 1) − f(x)</code> sẽ làm bậc đa thức giảm đi <code>1</code> đơn vị và nhân hệ số đầu với bậc hiện tại. Do <code>P(x)</code> là đa thức bậc <code>4</code> có hệ số cao nhất <code>a = 1</code>, hiệu sai phân cấp 4 của nó luôn là hằng số không đổi bằng <code>1 × 4! = 24</code> trên mọi dãy điểm cách đều 1 đơn vị!</p>
      <p><b>Bước 2 (Thiết lập bảng sai phân từng dòng cho 5 mốc liên tiếp <code>x = 1, 2, 3, 4, 5</code>):</b></p>
      <ul>
        <li><b>Dòng 0 (Giá trị <code>P(x)</code>):</b> <code>1, &nbsp;2, &nbsp;3, &nbsp;4, &nbsp;P(5)</code>.</li>
        <li><b>Dòng 1 (Hiệu cấp 1 — lấy số sau trừ số trước):</b> <code>1, &nbsp;1, &nbsp;1, &nbsp;P(5) − 4</code>.</li>
        <li><b>Dòng 2 (Hiệu cấp 2):</b> <code>0, &nbsp;0, &nbsp;P(5) − 5</code>.</li>
        <li><b>Dòng 3 (Hiệu cấp 3):</b> <code>0, &nbsp;P(5) − 5</code>.</li>
      </ul>
      <div class="math-block">Δ⁴P(1) = (P(5) − 5) − 0 = 4! = 24 &nbsp;⇒&nbsp; P(5) = 24 + 5 = 29</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng tổ hợp nhị thức Pascal):</b> Công thức sai phân cấp 4 viết gộp theo hàng thứ 4 của Tam giác Pascal <code>(1, −4, 6, −4, 1)</code> là <code>P(5) − 4P(4) + 6P(3) − 4P(2) + P(1) = 24 ⇒ P(5) − 16 + 18 − 8 + 1 = 24 ⇔ P(5) − 5 = 24 ⇒ P(5) = <b>29</b></code>, khớp 100% với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Khai triển tường minh 4 hệ số <code>a, b, c, d</code> bằng phép ghép cặp đối xứng):</b> Từ biểu thức tích <code>P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</code>, để tìm hẳn các hệ số <code>a, b, c, d</code> của đa thức gốc mà không phải nhân phân phối lộn xộn, ta ghép ngoặc đầu với ngoặc cuối và hai ngoặc giữa với nhau (vì <code>1 + 4 = 2 + 3 = 5</code>):</p>
      <div class="math-block">P(x) = [(x − 1)(x − 4)] · [(x − 2)(x − 3)] + x = (x² − 5x + 4)(x² − 5x + 6) + x</div>
      <p><b>Bước 2 (Đặt ẩn phụ <code>t = x² − 5x</code> để bung đa thức bậc bốn trong hai dòng):</b></p>
      <ul>
        <li>Theo biến <code>t</code>: <code>P(x) = (t + 4)(t + 6) + x = t² + 10t + 24 + x</code>.</li>
        <li>Thay <code>t = x² − 5x</code>: <code>P(x) = (x⁴ − 10x³ + 25x²) + (10x² − 50x) + 24 + x = x⁴ − 10x³ + 35x² − 49x + 24</code>, chỉ rõ duy nhất bộ hệ số <code>(a, b, c, d) = (−10, 35, −49, 24)</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo tại <code>x = 5</code>):</b> Điểm thú vị nhất là ngay tại <code>x = 5</code>, biến phụ nhận giá trị <code>t = 5² − 5 × 5 = 0</code>! Thay <code>t = 0</code> và <code>x = 5</code> vào <code>(t + 4)(t + 6) + x</code> cho ngay <code>4 × 6 + 5 = 24 + 5 = <b>29</b></code>, đối chiếu hoàn toàn trùng khớp!</p>
    `
  });

  upgradeDetailedV26('410-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>P(5) = 0</b> (hoặc <b>0</b>). Lập đa thức bậc bốn <code>Q(x) = xP(x) − 1 = c(x − 1)(x − 2)(x − 3)(x − 4)</code>; thay <code>x = 0</code> tìm được <code>c = −${frac('1', '24')}</code>, rồi thay <code>x = 5</code> thu được <code>P(5) = 0</code>.`,
    answerCalcHtml: `Từ <code>xP(x) − 1 = c(x − 1)(x − 2)(x − 3)(x − 4)</code>, thay <code>x = 0</code> được <code>c = −${frac('1', '24')}</code>; thay <code>x = 5</code> được <code>5P(5) − 1 = −1 ⇒ <b>P(5) = 0</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng đa thức bậc ba <code>P(x) = ${frac('−x³ + 10x² − 35x + 50', '24')}</code>: thay <code>x = 1, 2, 3, 4</code> cho đúng <code>1, ${frac('1', '2')}, ${frac('1', '3')}, ${frac('1', '4')}</code> và tại <code>x = 5</code> tử số bằng <code>0</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Khử mẫu phân thức để kiến tạo đa thức phụ bậc bốn <code>Q(x) = x · P(x) − 1</code>):</b> Khác với Đề 1, ở đây các giá trị <code>P(k) = ${frac('1', 'k')}</code> (<code>k = 1, 2, 3, 4</code>) không phải đa thức mà là phân thức chứa <code>k</code> dưới mẫu, đồng thời đề bài <b>chưa cho biết hệ số cao nhất</b> của đa thức bậc ba <code>P(x)</code>! Tuyệt đối không được đặt <code>P(x) − ${frac('1', 'x')}</code> vì <code>${frac('1', 'x')}</code> không phải đa thức. Thay vào đó, ta nhân quy đồng <code>k</code> lên vế trái: <code>k · P(k) = 1 ⇔ k · P(k) − 1 = 0</code>:</p>
      <ul>
        <li>Xét biểu thức <code>Q(x) = x · P(x) − 1</code>. Vì <code>P(x)</code> là đa thức bậc <code>3</code> (gọi hệ số bậc ba của <code>P(x)</code> là <code>c</code>), khi nhân thêm <code>x</code> thì <code>x · P(x)</code> có bậc <code>4</code> với hệ số bậc bốn bằng <code>c</code>; trừ đi hằng số <code>1</code> vẫn giữ nguyên dạng đa thức bậc <code>4</code>!</li>
        <li>Kiểm tra tại 4 mốc đề cho: <code>Q(1) = 1 · 1 − 1 = 0</code>, <code>Q(2) = 2 · ${frac('1', '2')} − 1 = 0</code>, <code>Q(3) = 3 · ${frac('1', '3')} − 1 = 0</code>, <code>Q(4) = 4 · ${frac('1', '4')} − 1 = 0</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đa thức phụ <code>Q(x) = x · P(x) − 1</code> có bậc tối đa bằng <code>4</code> và nhận đủ bốn số phân biệt <code>1, 2, 3, 4</code> làm nghiệm.</p>
      <p><b>Bước 2 (Biểu diễn nhân tử theo Định lý Bézout và thay "điểm vàng" <code>x = 0</code> để tìm hệ số đầu <code>c</code>):</b> Vì đa thức <code>Q(x)</code> bậc không quá 4 có 4 nghiệm phân biệt <code>1, 2, 3, 4</code>, nó bắt buộc có dạng tích với hằng số dẫn đầu <code>c</code>:</p>
      <div class="math-block">x · P(x) − 1 = c(x − 1)(x − 2)(x − 3)(x − 4)</div>
      <p>Làm sao tìm hằng số chưa biết <code>c</code> khi chưa biết bất kỳ hệ số nào của <code>P(x)</code>? Hãy nhìn cụm <code>x · P(x)</code> ở vế trái: nếu chọn thay <b><code>x = 0</code></b> thì dù <code>P(0)</code> bằng bao nhiêu đi nữa, tích <code>0 · P(0)</code> cũng tự triệt tiêu bằng <code>0</code>!</p>
      <ul>
        <li>Thay <code>x = 0</code> vào cả hai vế của đồng nhất thức đa thức trên: <code>0 · P(0) − 1 = c(0 − 1)(0 − 2)(0 − 3)(0 − 4)</code>.</li>
        <li>Chú ý tích 4 số âm mang dấu dương: <code>(−1)(−2)(−3)(−4) = +24</code>, suy ra <code>−1 = 24c ⇔ c = −${frac('1', '24')}</code> (khác 0, xác nhận <code>P(x)</code> đúng là bậc ba!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Tìm được hằng số dẫn đầu <code>c = −${frac('1', '24')}</code>, xác lập hoàn chỉnh <code>x · P(x) − 1 = −${frac('1', '24')}(x − 1)(x − 2)(x − 3)(x − 4)</code>.</p>
      <p><b>Bước 3 (Thay <code>x = 5</code> để tính chính xác giá trị <code>P(5)</code>):</b> Thay trực tiếp <code>x = 5</code> vào đẳng thức vừa chốt:</p>
      <ul>
        <li>Vế phải tại <code>x = 5</code>: <code>−${frac('1', '24')} × (5 − 1)(5 − 2)(5 − 3)(5 − 4) = −${frac('1', '24')} × (4 × 3 × 2 × 1) = −${frac('24', '24')} = −1</code>.</li>
        <li>Đối chiếu với vế trái:</li>
      </ul>
      <div class="math-block">5 · P(5) − 1 = −1 &nbsp;⇔&nbsp; 5 · P(5) = 0 &nbsp;⇔&nbsp; P(5) = 0</div>
      <p>✅ <b>Chốt Bước 3:</b> Hai hằng số <code>−1</code> ở hai vế triệt tiêu hoàn toàn, cho kết quả bất ngờ <code>P(5) = 0</code>.</p>
      <p><b>Bước 4 (Thử lại điều kiện chia hết cho <code>x</code> &amp; Kết luận):</b> Để khẳng định chắc chắn tồn tại đa thức <code>P(x)</code> thỏa mãn, ta rút <code>x · P(x) = 1 − ${frac('1', '24')}(x⁴ − 10x³ + 35x² − 50x + 24) = ${frac('−x⁴ + 10x³ − 35x² + 50x', '24')}</code> (số hạng tự do <code>1 − ${frac('24', '24')} = 0</code> triệt tiêu sạch!), chia hai vế cho <code>x</code> thu được đa thức bậc ba <code>P(x) = ${frac('−x³ + 10x² − 35x + 50', '24')}</code>. Thử lại <code>P(1) = 1, P(2) = ${frac('1', '2')}, P(3) = ${frac('1', '3')}, P(4) = ${frac('1', '4')}</code> và <code>P(5) = ${frac('−125 + 250 − 175 + 50', '24')} = 0</code> (đúng 100%!). Vậy <b><code>P(5) = 0</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Áp dụng Sai phân Hữu hạn cấp 5 trực tiếp trên đa thức bậc bốn <code>A(x) = x · P(x)</code>):</b> Đặt <code>A(x) = x · P(x)</code>. Vì <code>P(x)</code> có bậc <code>3</code> nên <code>A(x)</code> là đa thức bậc <code>4</code>, kéo theo hiệu sai phân cấp <code>5</code> của <code>A(x)</code> trên bất kỳ <code>6</code> điểm nguyên liên tiếp nào cũng bắt buộc bằng <code>0</code>! Đồng thời ta đã biết sẵn giá trị của <code>A(x)</code> tại <code>5</code> điểm nguyên liên tiếp từ <code>0</code> đến <code>4</code>: <code>A(0) = 0 · P(0) = 0</code> và <code>A(1) = A(2) = A(3) = A(4) = 1</code>.</p>
      <p><b>Bước 2 (Viết phương trình sai phân cấp 5 theo hệ số nhị thức đan dấu Pascal bậc 5):</b> Hệ số hàng thứ 5 của Tam giác Pascal đan dấu là <code>(1, −5, 10, −10, 5, −1)</code>:</p>
      <div class="math-block">Δ⁵A(0) = A(5) − 5A(4) + 10A(3) − 10A(2) + 5A(1) − A(0) = 0</div>
      <ul>
        <li>Thay <code>A(5) = 5 · P(5)</code>, <code>A(0) = 0</code> và <code>A(1) = A(2) = A(3) = A(4) = 1</code> vào đẳng thức:</li>
        <li><code>5 · P(5) − 5(1) + 10(1) − 10(1) + 5(1) − 0 = 0 ⇔ 5 · P(5) + (−5 + 10 − 10 + 5) = 0 ⇔ 5 · P(5) = 0 ⇒ P(5) = 0</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo quy luật tổng quát AIME):</b> Với bài toán tổng quát bậc <code>n</code> thỏa <code>P(k) = ${frac('1', 'k')}</code> (<code>k = 1..n+1</code>), tổng hệ số đan dấu cho <code>(n + 2)P(n + 2) = 1 + (−1)ⁿ</code>: khi <code>n</code> lẻ (như <code>n = 3</code> ở đây) luôn có <code>P(n + 2) = 0</code>, còn khi <code>n</code> chẵn luôn có <code>P(n + 2) = ${frac('2', 'n + 2')}</code>. Kết quả <b><code>P(5) = 0</code></b> khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('410-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>25 số hạng</b> chia hết cho <code>7</code> trong <code>100</code> số hạng <code>a₁..a₁₀₀</code>. Dãy số dư <code>rₙ = aₙ mod 7</code> lặp theo chu kỳ 8 là <code>(2, 0, 5, 6, 5, 0, 2, 1)</code>, chỉ chia hết cho <code>7</code> tại các vị trí <code>n = 4k + 2</code>.`,
    answerCalcHtml: `Dãy số dư <code>aₙ mod 7</code> tuần hoàn chu kỳ 8 với <code>rₙ = 0 ⇔ n = 4k + 2</code>. Trên <code>1..100</code> có dãy chỉ số <code>2, 6, ..., 98</code> gồm <code>(98 − 2) ÷ 4 + 1 = <b>25</b></code> số hạng.`,
    answerVerifyHtml: `Kiểm chứng trên 6 số hạng đầu tiên của dãy gốc: <code>a₁ = 2, a₂ = 7, a₃ = 26, a₄ = 97, a₅ = 362, a₆ = 1351 = 7 × 193</code>; mỗi cụm 4 số có đúng 1 bội của <code>7</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển bài toán chia hết trên dãy tăng mũ sang dãy số dư hữu hạn theo <code>mod 7</code>):</b> Dãy số <code>aₙ = 4a<sub>n−1</sub> − a<sub>n−2</sub></code> tăng nhanh cấp số nhân (chỉ tới <code>a₁₀</code> đã vượt nửa triệu, tới <code>a₁₀₀</code> dài hàng chục chữ số) nên tuyệt đối không thể tính giá trị thật rồi đem chia cho <code>7</code>. Thay vào đó, gọi <code>rₙ ∈ {0, 1, 2, 3, 4, 5, 6}</code> là số dư của <code>aₙ</code> khi chia cho <code>7</code>:</p>
      <ul>
        <li>Một số hạng <code>aₙ</code> chia hết cho <code>7</code> khi và chỉ khi <code>rₙ = 0</code>.</li>
        <li>Vì phép nhân và phép trừ bảo toàn đồng dư nên từ <code>a₀ = 1, a₁ = 2</code> và <code>aₙ = 4a<sub>n−1</sub> − a<sub>n−2</sub></code>, dãy số dư được xác định hoàn toàn bởi <code>r₀ = 1, r₁ = 2</code> và quy tắc <code>rₙ ≡ 4r<sub>n−1</sub> − r<sub>n−2</sub> (mod 7)</code> với mọi <code>n ≥ 2</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Quy hoàn toàn bài toán về việc tìm các vị trí <code>n ∈ {1, ..., 100}</code> có số dư <code>rₙ = 0</code>.</p>
      <p><b>Bước 2 (Tính tuần tự từng bước số dư để phát hiện chu kỳ Pisano lặp lại cặp trạng thái đầu):</b> Vì mỗi số dư mới chỉ phụ thuộc vào <b>cặp 2 số dư liền trước</b> <code>(r<sub>n−2</sub>, r<sub>n−1</sub>)</code>, ngay khi cặp <code>(1, 2)</code> xuất hiện trở lại thì toàn bộ dãy phía sau bắt buộc lặp lại y hệt từ đầu! Ta tính cẩn thận từng chỉ số:</p>
      <ul>
        <li><code>n = 2</code>: <code>4r₁ − r₀ = 4(2) − 1 = 7 ≡ <b>0</b> (mod 7) ⇒ r₂ = 0</code> (vị trí chia hết đầu tiên!).</li>
        <li><code>n = 3</code>: <code>4r₂ − r₁ = 4(0) − 2 = −2 ≡ 5 (mod 7) ⇒ r₃ = 5</code> (vì <code>−2 + 7 = 5</code>).</li>
        <li><code>n = 4</code>: <code>4r₃ − r₂ = 4(5) − 0 = 20 = 7 × 2 + 6 ⇒ r₄ = 6</code>.</li>
        <li><code>n = 5</code>: <code>4r₄ − r₃ = 4(6) − 5 = 19 = 7 × 2 + 5 ⇒ r₅ = 5</code>.</li>
        <li><code>n = 6</code>: <code>4r₅ − r₄ = 4(5) − 6 = 14 = 7 × 2 + 0 ⇒ r₆ = <b>0</b></code> (vị trí chia hết thứ hai!).</li>
        <li><code>n = 7</code>: <code>4r₆ − r₅ = 4(0) − 5 = −5 ≡ 2 (mod 7) ⇒ r₇ = 2</code>.</li>
        <li><code>n = 8</code>: <code>4r₇ − r₆ = 4(2) − 0 = 8 ≡ 1 (mod 7) ⇒ r₈ = 1</code>.</li>
        <li><code>n = 9</code>: <code>4r₈ − r₇ = 4(1) − 2 = 2 ⇒ r₉ = 2</code>.</li>
      </ul>
      <div class="math-block">(r₈, r₉) = (1, 2) = (r₀, r₁) &nbsp;⇒&nbsp; Chu kỳ T = 8: &nbsp;(r₁..r₈) = (2, 0, 5, 6, 5, 0, 2, 1)</div>
      <p>✅ <b>Chốt Bước 2:</b> Dãy số dư tuần hoàn với chu kỳ cơ sở <code>T = 8</code>; trong mỗi chu kỳ 8 số hạng có đúng <code>2</code> vị trí bằng <code>0</code> là <code>n ≡ 2 (mod 8)</code> và <code>n ≡ 6 (mod 8)</code>, gộp chung lại chính là quy luật cách đều <code>n = 4k + 2</code> (<code>k ∈ ℕ</code>).</p>
      <p><b>Bước 3 (Đếm chính xác số chỉ số <code>n ∈ {1, 2, ..., 100}</code> thỏa mãn <code>n = 4k + 2</code>):</b> Chú ý đề bài hỏi trên <code>100</code> số hạng tính từ <code>a₁</code> đến <code>a₁₀₀</code> (không tính <code>a₀</code>, dù <code>a₀ = 1</code> cũng không chia hết cho 7):</p>
      <ul>
        <li>Các chỉ số thỏa mãn lập thành cấp số cộng công sai <code>4</code>: <code>2, 6, 10, 14, ..., 98</code>.</li>
        <li>Tính số số hạng của cấp số cộng: <code>${frac('98 − 2', '4')} + 1 = ${frac('96', '4')} + 1 = 24 + 1 = 25</code> số hạng (hoặc chia <code>100</code> số hạng liên tiếp thành <code>100 ÷ 4 = 25</code> khối 4 số, mỗi khối chứa đúng 1 chỉ số chia 4 dư 2).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Có chính xác <code>25</code> số hạng chia hết cho <code>7</code> trong đoạn từ <code>a₁</code> đến <code>a₁₀₀</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng các số hạng thật &amp; Kết luận):</b> Tính giá trị thật 6 số đầu: <code>a₁ = 2</code>, <code>a₂ = 4(2) − 1 = 7 ⋮ 7</code> ✓, <code>a₃ = 4(7) − 2 = 26</code>, <code>a₄ = 4(26) − 7 = 97</code>, <code>a₅ = 4(97) − 26 = 362</code>, <code>a₆ = 4(362) − 97 = 1351 = 7 × 193 ⋮ 7</code> ✓ (khớp 100% với bảng số dư!). Vậy đáp số là <b><code>25</code></b> số hạng.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biến đổi đại số truy hồi 4 nhịp để chứng minh tính chất Nửa Chu Kỳ Đối Dấu):</b> Không cần liệt kê tới <code>r₉</code>, ta biểu diễn trực tiếp <code>a<sub>n+4</sub></code> lùi về hai số hạng gốc <code>a<sub>n+1</sub></code> và <code>aₙ</code> bằng cách thế liên tiếp công thức <code>aₖ = 4a<sub>k−1</sub> − a<sub>k−2</sub></code>:</p>
      <ul>
        <li>Nhịp 2: <code>a<sub>n+2</sub> = 4a<sub>n+1</sub> − aₙ</code>.</li>
        <li>Nhịp 3: <code>a<sub>n+3</sub> = 4a<sub>n+2</sub> − a<sub>n+1</sub> = 4(4a<sub>n+1</sub> − aₙ) − a<sub>n+1</sub> = 15a<sub>n+1</sub> − 4aₙ</code>.</li>
        <li>Nhịp 4: <code>a<sub>n+4</sub> = 4a<sub>n+3</sub> − a<sub>n+2</sub> = 4(15a<sub>n+1</sub> − 4aₙ) − (4a<sub>n+1</sub> − aₙ) = 56a<sub>n+1</sub> − 15aₙ</code>.</li>
      </ul>
      <div class="math-block">a<sub>n+4</sub> = 56a<sub>n+1</sub> − 14aₙ − aₙ = 7(8a<sub>n+1</sub> − 2aₙ) − aₙ &nbsp;⇒&nbsp; a<sub>n+4</sub> ≡ −aₙ (mod 7)</div>
      <p><b>Bước 2 (Suy ra tính bất biến chia hết sau mỗi bước nhảy 4 chỉ số):</b> Từ <code>a<sub>n+4</sub> ≡ −aₙ (mod 7)</code>, ta thấy ngay <code>a<sub>n+4</sub> ⋮ 7 ⇔ aₙ ⋮ 7</code> với mọi <code>n ≥ 1</code>! Như vậy tính chất chia hết cho <code>7</code> lặp lại tuần hoàn chỉ với <b>chu kỳ <code>4</code></b>.</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ cần kiểm tra đúng <code>4</code> số hạng đầu tiên <code>a₁ = 2</code> (dư 2), <code>a₂ = 7</code> (dư 0 ✓), <code>a₃ = 26</code> (dư 5), <code>a₄ = 97</code> (dư 6) thấy có duy nhất <code>1</code> số chia hết cho <code>7</code>. Chia <code>100</code> số hạng <code>a₁..a₁₀₀</code> thành <code>100 ÷ 4 = 25</code> cụm 4 số liên tiếp, ta thu được <code>25 × 1 = <b>25</b></code> số hạng chia hết cho <code>7</code>, khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('410-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>f(3) = 5</b> (hoặc <b>5</b>). Thay cặp điểm tự nghịch đảo <code>x = 3</code> và <code>x = 4</code> vào phương trình hàm lập hệ hai ẩn <code>f(3) + 2f(4) = 9</code> và <code>f(4) + 2f(3) = 12</code>, khử <code>f(4)</code> thu được <code>f(3) = 5</code>.`,
    answerCalcHtml: `Thay <code>x = 3</code> và <code>x = 4</code> vào đề bài được hệ: <code>f(3) + 2f(4) = 9</code> và <code>f(4) + 2f(3) = 12</code>. Lấy <code>2 × (PT2) − (PT1)</code> cho <code>3f(3) = 24 − 9 = 15 ⇒ <b>f(3) = 5</b></code>.`,
    answerVerifyHtml: `Thử lại bằng hàm tổng quát duy nhất <code>f(x) = ${frac('24', 'x')} − x</code> (<code>∀x ≠ 0</code>): vế trái <code>(${frac('24', 'x')} − x) + 2(2x − ${frac('12', 'x')}) = 3x</code> khớp vế phải, và <code>f(3) = 8 − 3 = 5</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Khai thác tính tự nghịch đảo của phép thế <code>x ↔ ${frac('12', 'x')}</code> để tạo hệ phương trình đóng):</b> Trong phương trình hàm <code>f(x) + 2f(${frac('12', 'x')}) = 3x</code> (đúng với mọi <code>x ≠ 0</code>), biểu thức bên trong dấu ngoặc thứ hai là <code>g(x) = ${frac('12', 'x')}</code> có tính chất đối hợp tuyệt đẹp: nếu tác động hai lần liên tiếp thì <code>g(g(x)) = ${frac('12', '12/x')} = x</code> quay trở về điểm xuất phát! Khi cần tìm <code>f(3)</code>, điểm liên hợp đi cặp với <code>x = 3</code> chính là <code>x = ${frac('12', '3')} = 4</code>:</p>
      <ul>
        <li>Thay <code>x = 3 ≠ 0</code> vào đồng nhất thức đề bài: <code>f(3) + 2f(${frac('12', '3')}) = 3 × 3 ⇔ f(3) + 2f(4) = 9</code> &nbsp;(1).</li>
        <li>Thay <code>x = 4 ≠ 0</code> vào đồng nhất thức đề bài: <code>f(4) + 2f(${frac('12', '4')}) = 3 × 4 ⇔ f(4) + 2f(3) = 12</code> &nbsp;(2).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Khóa chặt hai giá trị chưa biết <code>f(3)</code> và <code>f(4)</code> vào hệ hai phương trình bậc nhất hai ẩn (1) và (2).</p>
      <p><b>Bước 2 (Khử ẩn phụ <code>f(4)</code> tìm giá trị duy nhất có thể có của <code>f(3)</code>):</b> Ta giải hệ phương trình tuyến tính (1) và (2) bằng phương pháp cộng đại số từng dòng rõ ràng:</p>
      <ul>
        <li>Nhân cả hai vế của phương trình (2) với <code>2</code> để hệ số trước <code>f(4)</code> bằng <code>2</code> khớp với phương trình (1): <code>2f(4) + 4f(3) = 24</code> &nbsp;(3).</li>
        <li>Lấy phương trình (3) trừ đi phương trình (1) vế theo vế để triệt tiêu sạch <code>2f(4)</code>:</li>
      </ul>
      <div class="math-block">[4f(3) + 2f(4)] − [f(3) + 2f(4)] = 24 − 9 &nbsp;⇔&nbsp; 3f(3) = 15 &nbsp;⇔&nbsp; f(3) = 5</div>
      <p><i>(Thế ngược lại vào (1) ta cũng biết thêm <code>2f(4) = 9 − 5 = 4 ⇒ f(4) = 2</code>).</i></p>
      <p>✅ <b>Chốt Bước 2:</b> Nếu hàm số <code>f</code> tồn tại thì bắt buộc tại <code>x = 3</code> nó phải nhận giá trị <code>f(3) = 5</code>.</p>
      <p><b>Bước 3 (Xác định hàm số tổng quát <code>f(x)</code> để chứng minh điều kiện đủ tồn tại hàm số):</b> Trong một bài thi tự luận Chuyên Toán chuẩn mực, mới tính ra <code>f(3) = 5</code> chỉ là <i>điều kiện cần</i> (lỡ phương trình hàm tự mâu thuẫn tại một điểm <code>x</code> khác dẫn tới không tồn tại hàm <code>f</code> thì sao?). Vì vậy ta giải luôn công thức tổng quát với mọi <code>x ≠ 0</code>:</p>
      <ul>
        <li>Với mọi <code>x ≠ 0</code>, đặt <code>t = ${frac('12', 'x')} ≠ 0</code> rồi thay vào phương trình gốc: <code>f(${frac('12', 'x')}) + 2f(x) = 3 · ${frac('12', 'x')} = ${frac('36', 'x')}</code>.</li>
        <li>Nhân hai vế đẳng thức vừa nhận được với <code>2</code> rồi trừ đi phương trình gốc <code>f(x) + 2f(${frac('12', 'x')}) = 3x</code>:</li>
      </ul>
      <div class="math-block">3f(x) = ${frac('72', 'x')} − 3x &nbsp;⇔&nbsp; f(x) = ${frac('24', 'x')} − x &nbsp;&nbsp;(∀x ≠ 0)</div>
      <p>✅ <b>Chốt Bước 3:</b> Hàm ứng viên duy nhất trên toàn miền <code>ℝ  {0}</code> là <code>f(x) = ${frac('24', 'x')} − x</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>f(x) = ${frac('24', 'x')} − x</code> (xác định với mọi <code>x ≠ 0</code>), ta tính <code>f(${frac('12', 'x')}) = ${frac('24', '12/x')} − ${frac('12', 'x')} = 2x − ${frac('12', 'x')}</code>. Thay vào vế trái đề bài: <code>(${frac('24', 'x')} − x) + 2(2x − ${frac('12', 'x')}) = ${frac('24', 'x')} − x + 4x − ${frac('24', 'x')} = 3x</code> (bằng vế phải với mọi <code>x ≠ 0</code>!), và <code>f(3) = ${frac('24', '3')} − 3 = 8 − 3 = 5</code>. Vậy <b><code>f(3) = 5</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải trực tiếp công thức hàm tổng quát <code>f(x)</code> trên toàn miền <code>x ≠ 0</code> ngay từ đầu):</b> Thay vì gán số cụ thể trước, ta giải phương trình hàm theo biến tổng quát <code>x ≠ 0</code>. Từ đồng nhất thức đã cho <code>f(x) + 2f(${frac('12', 'x')}) = 3x</code> &nbsp;(I), vì với mọi số thực <code>x ≠ 0</code> thì đại lượng nghịch đảo tỉ lệ <code>u = ${frac('12', 'x')}</code> cũng khác <code>0</code>, ta được phép thay <code>x</code> bởi <code>${frac('12', 'x')}</code> vào (I) (chú ý phép thế lặp lại <code>${frac('12', '12/x')} = x</code>) để thu được phương trình đối ngẫu <code>f(${frac('12', 'x')}) + 2f(x) = ${frac('36', 'x')}</code> &nbsp;(II).</p>
      <p><b>Bước 2 (Khử hoàn toàn hàm hợp <code>f(${frac('12', 'x')})</code> bằng tổ hợp tuyến tính <code>2 × (II) − (I)</code>):</b> Nhân hai vế của (II) với <code>2</code> rồi trừ đi (I) vế theo vế:</p>
      <div class="math-block">[4f(x) + 2f(${frac('12', 'x')})] − [f(x) + 2f(${frac('12', 'x')})] = ${frac('72', 'x')} − 3x &nbsp;⇒&nbsp; 3f(x) = ${frac('72', 'x')} − 3x &nbsp;⇒&nbsp; f(x) = ${frac('24', 'x')} − x</div>
      <ul>
        <li>Thử lại hàm vừa tìm vào vế trái của (I) thấy thỏa mãn đồng nhất với mọi <code>x ≠ 0</code> (kể cả tại điểm bất động <code>x = √12 = 2√3</code> nơi <code>3f(2√3) = 6√3 ⇒ f(2√3) = 2√3 = ${frac('24', '2√3')} − 2√3</code> ✓).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo tại <code>x = 3</code>):</b> Thay <code>x = 3</code> trực tiếp vào công thức tổng quát được <code>f(3) = ${frac('24', '3')} − 3 = 8 − 3 = <b>5</b></code> (đồng thời <code>f(4) = ${frac('24', '4')} − 4 = 2</code>, kiểm tra lại hệ số <code>5 + 2 × 2 = 9</code> và <code>2 + 2 × 5 = 12</code> đúng tuyệt đối), trùng khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('412-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>373</b>. Nhận diện <code>324 = 4 × 3⁴</code>, phân tích Sophie Germain biến mỗi nhân tử <code>x⁴ + 324 = [(x − 3)² + 9][(x + 3)² + 9] = f(x − 3)f(x + 3)</code>; cả 9 mắt xích trung gian từ <code>f(7)</code> đến <code>f(55)</code> triệt tiêu sạch, chỉ còn <code>${frac('f(61)', 'f(1)')} = ${frac('3730', '10')} = 373</code>.`,
    answerCalcHtml: `Phân tích Sophie Germain <code>x⁴ + 324 = [(x − 3)² + 9][(x + 3)² + 9]</code>. Thay vào tử và mẫu, giản ước 9 cặp nhân tử chung, còn lại <code>A = ${frac('61² + 9', '1² + 9')} = ${frac('3730', '10')} = <b>373</b></code>.`,
    answerVerifyHtml: `Kiểm chứng trực tiếp ở cặp phân số đầu tiên: <code>${frac('10⁴ + 324', '4⁴ + 324')} = ${frac('10324', '580')}</code>; chia cả tử và mẫu cho <code>7² + 9 = 58</code> được đúng <code>${frac('178', '10')} = ${frac('13² + 9', '1² + 9')}</code> khớp quy luật.`,
    solutionHtml: `
      <p><b>Bước 1 (Nhận diện cấu trúc <code>x⁴ + 4b⁴</code> và phân tích nhân tử bằng Đồng nhất thức Sophie Germain):</b> Nhìn hằng số <code>324</code> lặp đi lặp lại trong cả <code>10</code> ngoặc bậc bốn của đề AIME, chìa khóa mở khóa bài toán là phân tích <code>324 = 4 × 81 = 4 × 3⁴</code>! Khi đó mọi ngoặc <code>x⁴ + 324</code> đều có dạng chuẩn Sophie Germain <code>x⁴ + 4 · 3⁴</code>. Thay vì dùng hằng đẳng thức hiệu bình phương thông thường, ta thêm và bớt hạng tử trung gian <code>2 · x² · (2 · 3²) = 36x²</code> để tạo hiệu hai bình phương:</p>
      <ul>
        <li>Cộng và trừ <code>36x²</code>: <code>x⁴ + 324 = (x⁴ + 36x² + 324) − 36x²</code>.</li>
        <li>Gom ba hạng tử đầu thành <code>(x² + 18)²</code> và viết <code>36x² = (6x)²</code>, sau đó áp dụng <code>U² − V² = (U − V)(U + V)</code>:</li>
      </ul>
      <div class="math-block">x⁴ + 324 = (x² + 18)² − (6x)² = (x² − 6x + 18)(x² + 6x + 18)</div>
      <p>✅ <b>Chốt Bước 1:</b> Mọi thừa số bậc bốn <code>x⁴ + 324</code> đều tách được thành tích hai tam thức bậc hai <code>(x² − 6x + 18)(x² + 6x + 18)</code>.</p>
      <p><b>Bước 2 (Đưa hai nhân tử bậc hai về cùng một hàm dịch chuyển <code>f(t) = t² + 9</code>):</b> Để nhìn thấy ngay hiện tượng triệt tiêu dây chuyền giữa tử và mẫu, ta hoàn thành bình phương bên trong từng ngoặc bậc hai bằng cách tách <code>18 = 9 + 9</code>:</p>
      <ul>
        <li>Ngoặc thứ nhất: <code>x² − 6x + 18 = (x² − 6x + 9) + 9 = (x − 3)² + 9</code>.</li>
        <li>Ngoặc thứ hai: <code>x² + 6x + 18 = (x² + 6x + 9) + 9 = (x + 3)² + 9</code>.</li>
        <li>Đặt hàm phụ <code>f(t) = t² + 9</code>. Vì <code>t² ≥ 0</code> nên <code>f(t) ≥ 9 &gt; 0</code> với mọi <code>t</code> (bảo đảm tuyệt đối không có phép chia cho <code>0</code>!). Khi đó ta có quy tắc dịch chuyển đối xứng trái – phải <code>3</code> đơn vị: <b><code>x⁴ + 324 = f(x − 3) · f(x + 3)</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Mỗi thừa số tại mốc <code>x</code> sinh ra cặp mắt xích cách nhau <code>6</code> đơn vị là <code>f(x − 3)</code> và <code>f(x + 3)</code>.</p>
      <p><b>Bước 3 (Thay toàn bộ 5 mốc trên tử, 5 mốc dưới mẫu và giản ước dây chuyền):</b> Áp dụng quy tắc <code>x⁴ + 324 = f(x − 3)f(x + 3)</code> cho tất cả 10 ngoặc:</p>
      <ul>
        <li><b>Tử số</b> (<code>x = 10, 22, 34, 46, 58</code>): lần lượt thành <code>[f(7)f(13)] · [f(19)f(25)] · [f(31)f(37)] · [f(43)f(49)] · [f(55)f(61)]</code> (đủ 10 mắt xích lẻ từ <code>7</code> đến <code>61</code> bước nhảy 6!).</li>
        <li><b>Mẫu số</b> (<code>x = 4, 16, 28, 40, 52</code>): lần lượt thành <code>[f(1)f(7)] · [f(13)f(19)] · [f(25)f(31)] · [f(37)f(43)] · [f(49)f(55)]</code> (đủ 10 mắt xích lẻ từ <code>1</code> đến <code>55</code> bước nhảy 6!).</li>
      </ul>
      <div class="math-block">A = ${frac('f(7) · f(13) · f(19) · f(25) · f(31) · f(37) · f(43) · f(49) · f(55) · f(61)', 'f(1) · f(7) · f(13) · f(19) · f(25) · f(31) · f(37) · f(43) · f(49) · f(55)')} = ${frac('f(61)', 'f(1)')}</div>
      <ul>
        <li>Chín thừa số dương chung từ <code>f(7)</code> tới <code>f(55)</code> triệt tiêu sạch sẽ, chỉ còn lại mắt xích cuối trên tử chia cho mắt xích đầu dưới mẫu: <code>f(61) = 61² + 9 = 3721 + 9 = 3730</code> và <code>f(1) = 1² + 9 = 10</code>, suy ra <code>A = ${frac('3730', '10')} = 373</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Toàn bộ biểu thức bậc bốn khổng lồ thu gọn về phép chia <code>3730 ÷ 10 = 373</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc trên phân thức con đầu tiên &amp; Kết luận):</b> Thử trực tiếp cặp đầu <code>${frac('10⁴ + 324', '4⁴ + 324')} = ${frac('10000 + 324', '256 + 324')} = ${frac('10324', '580')}</code>; theo công thức khử <code>f(7) = 58</code> nó phải bằng <code>${frac('f(13)', 'f(1)')} = ${frac('178', '10')}</code>, kiểm tra <code>58 × 178 = 10324</code> và <code>58 × 10 = 580</code> (khớp 100%!). Vậy giá trị chính xác là <b><code>A = 373</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chiến thuật Thu nhỏ quy mô xuống 1 cặp và 2 cặp đầu để khám phá quy luật):</b> Trong phòng thi điền đáp số như AIME, nếu nhất thời chưa nhớ cách thêm bớt <code>36x²</code>, ta có thể khảo sát dãy tích riêng phần <code>Aₖ</code> gồm <code>k</code> cặp phân số đầu tiên (<code>k = 1, 2</code>) để tìm cấu trúc bất biến:</p>
      <ul>
        <li><b>Tại <code>k = 1</code>:</b> <code>A₁ = ${frac('10⁴ + 324', '4⁴ + 324')} = ${frac('10324', '580')}</code>. Rút gọn ước chung <code>58</code> được <code>A₁ = ${frac('178', '10')} = ${frac('13² + 9', '10')}</code>.</li>
        <li><b>Tại <code>k = 2</code>:</b> Nhân tiếp với cặp thứ hai <code>${frac('22⁴ + 324', '16⁴ + 324')} = ${frac('234256 + 324', '65536 + 324')} = ${frac('234580', '65860')}</code>. Chia tử và mẫu cặp thứ hai cho <code>370</code> được <code>${frac('634', '178')}</code>, nên khi nhân với <code>A₁ = ${frac('178', '10')}</code> thì số <code>178</code> triệt tiêu sạch cho <code>A₂ = ${frac('634', '10')} = ${frac('25² + 9', '10')}</code>!</li>
      </ul>
      <p><b>Bước 2 (Tổng quát hóa quy nạp quy luật <code>Aₖ</code> tới <code>k = 5</code>):</b> Quan sát cơ số bình phương trên tử nhảy đều <code>12</code> đơn vị theo cấp số cộng <code>13, 25, 37, 49, 61</code> (tức <code>12k + 1</code>):</p>
      <div class="math-block">Aₖ = ${frac('(12k + 1)² + 9', '10')} &nbsp;&nbsp;⇒&nbsp;&nbsp; A₅ = ${frac('(12 × 5 + 1)² + 9', '10')} = ${frac('61² + 9', '10')} = ${frac('3730', '10')} = 373</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng quy nạp):</b> Phép chứng minh quy nạp từ <code>A<sub>k−1</sub></code> sang <code>Aₖ</code> chính là kiểm tra đẳng thức đa thức bậc bốn <code>[(12k − 11)² + 9][(12k − 2)⁴ + 324] = [(12k − 8)⁴ + 324][(12k + 1)² + 9]</code> luôn đúng nhờ phân tích Sophie Germain ở Cách 1, khẳng định <code>A₅ = <b>373</b></code> đúng 100%.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Đổi biến đối xứng tại trung điểm của mỗi cặp Tử – Mẫu):</b> Ghép thẳng từng ngoặc trên tử với ngoặc tương ứng ngay dưới nó ở mẫu thành 5 phân số: <code>(10, 4)</code>, <code>(22, 16)</code>, <code>(34, 28)</code>, <code>(46, 40)</code>, <code>(58, 52)</code>. Trung điểm của mỗi cặp lần lượt là <code>u ∈ {7, 19, 31, 43, 55}</code>, trong đó số trên tử là <code>u + 3</code> và số dưới mẫu là <code>u − 3</code>.</p>
      <p><b>Bước 2 (Khai triển trực tiếp tỉ số <code>${frac('(u + 3)⁴ + 324', '(u − 3)⁴ + 324')}</code> để thấy thừa số chung <code>u² + 9</code> lộ diện):</b></p>
      <ul>
        <li>Khai triển nhị thức: <code>(u ± 3)⁴ + 324 = u⁴ ± 12u³ + 54u² ± 108u + 81 + 324 = u⁴ ± 12u³ + 54u² ± 108u + 405</code>.</li>
        <li>Chia đa thức trên cho <code>(u² + 9)</code> (rất tự nhiên vì <code>54 = 9 + 45</code> và <code>405 = 9 × 45</code>!): được thương chính xác là <code>u² ± 12u + 45 = (u ± 6)² + 9</code>!</li>
      </ul>
      <div class="math-block">${frac('(u + 3)⁴ + 324', '(u − 3)⁴ + 324')} = ${frac('(u² + 9)[(u + 6)² + 9]', '(u² + 9)[(u − 6)² + 9]')} = ${frac('(u + 6)² + 9', '(u − 6)² + 9')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo qua 5 trung điểm):</b> Nhân 5 tỉ số ứng với <code>u = 7, 19, 31, 43, 55</code> (bước nhảy của <code>u</code> bằng <code>12 = 6 + 6</code> nên tử của phân số trước là <code>(u + 6)² + 9</code> bằng hệt mẫu của phân số kế tiếp!): tất cả khử chéo còn <code>${frac('(55 + 6)² + 9', '(7 − 6)² + 9')} = ${frac('61² + 9', '1² + 9')} = <b>373</b></code>!</p>
    `
  });

  upgradeDetailedV26('412-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>1 giá trị duy nhất</b> (đó là <code>n = 1</code> cho <code>1⁴ + 4¹ = 5</code> nguyên tố). Mọi <code>n ≥ 2</code> chẵn cho số chẵn lớn hơn <code>2</code>; mọi <code>n = 2k + 1 ≥ 3</code> lẻ qua phân tích Sophie Germain đều tách thành tích hai số nguyên lớn hơn <code>1</code>.`,
    answerCalcHtml: `Thử <code>n = 1</code> cho <code>5</code> nguyên tố; mọi <code>n ≥ 2</code> chẵn cho hợp số chẵn; mọi <code>n = 2k + 1 ≥ 3</code> tách thành tích hai nhân tử lớn hơn <code>1</code> ⇒ có đúng <b>1</b> giá trị.`,
    answerVerifyHtml: `Kiểm chứng trực tiếp tại các giá trị nhỏ: <code>n = 1 ⇒ 5</code> (nguyên tố ✓), <code>n = 2 ⇒ 32</code> (hợp số), <code>n = 3 ⇒ 145 = 5 × 29</code> (hợp số), <code>n = 5 ⇒ 1649 = 17 × 97</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra <code>n = 1</code> và loại bỏ toàn bộ nhánh <code>n</code> chẵn bằng tính chẵn lẻ):</b> Xét biểu thức <code>P(n) = n⁴ + 4ⁿ</code> với <code>n ∈ ℕ*</code>. Trước hết ta xử lý giá trị đầu tiên và toàn bộ các số chẵn:</p>
      <ul>
        <li><b>Tại <code>n = 1</code>:</b> Ta có <code>P(1) = 1⁴ + 4¹ = 1 + 4 = 5</code>. Số <code>5</code> là số nguyên tố ⇒ <b>Nhận <code>n = 1</code></b>.</li>
        <li><b>Với mọi số nguyên dương chẵn <code>n ≥ 2</code>:</b> Khi đó <code>n</code> chia hết cho <code>2</code> nên <code>n⁴</code> chẵn, đồng thời <code>4ⁿ = 2²ⁿ</code> cũng là số chẵn ⇒ tổng <code>P(n) = n⁴ + 4ⁿ</code> là một số chẵn.</li>
        <li>Hơn nữa với <code>n ≥ 2</code> thì <code>P(n) ≥ 2⁴ + 4² = 16 + 16 = 32 &gt; 2</code>. Mọi số chẵn lớn hơn <code>2</code> đều có ước thực sự là <code>2</code> nên chắc chắn là <b>hợp số</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tìm được nghiệm <code>n = 1</code> và loại sạch mọi số chẵn <code>n ≥ 2</code>; chỉ còn cần xét các số nguyên dương lẻ <code>n ≥ 3</code>.</p>
      <p><b>Bước 2 (Đưa <code>P(n)</code> với <code>n = 2k + 1</code> lẻ về dạng chuẩn Sophie Germain <code>a⁴ + 4b⁴</code>):</b> Mọi số nguyên dương lẻ <code>n ≥ 3</code> đều biểu diễn được dưới dạng <code>n = 2k + 1</code> với <code>k ∈ ℕ*</code> (<code>k ≥ 1</code>). Hãy quan sát điều kỳ diệu xảy ra ở hạng tử mũ <code>4ⁿ</code> khi tách riêng <code>1</code> mũ của <code>4</code>:</p>
      <ul>
        <li>Ta viết: <code>4ⁿ = 4<sup>2k+1</sup> = 4¹ × 4²ᵏ = 4 × (2²)²ᵏ = 4 × (2ᵏ)⁴</code>.</li>
        <li>Đặt <code>a = n</code> và <code>b = 2ᵏ</code>, biểu thức <code>P(n) = n⁴ + 4ⁿ</code> khớp chính xác với dạng <code>a⁴ + 4b⁴</code>! Ta thêm và bớt hạng tử <code>4a²b² = 4n² · 2²ᵏ = (2n · 2ᵏ)²</code> để phân tích thành nhân tử:</li>
      </ul>
      <div class="math-block">n⁴ + 4<sup>n</sup> = (n² + 2 · 2<sup>2k</sup>)² − (2n · 2<sup>k</sup>)² = (n² − 2n · 2<sup>k</sup> + 2 · 2<sup>2k</sup>)(n² + 2n · 2<sup>k</sup> + 2 · 2<sup>2k</sup>)</div>
      <p>✅ <b>Chốt Bước 2:</b> Với mọi <code>n = 2k + 1</code> lẻ, <code>P(n)</code> luôn phân tích được thành tích của hai số nguyên <code>A × B</code>.</p>
      <p><b>Bước 3 (Chứng minh cả hai nhân tử nguyên đều lớn hơn <code>1</code> khi <code>k ≥ 1</code>):</b> Lưu ý cực kỳ quan trọng trong Số học Olympiad: phân tích được thành tích <code>A × B</code> <b>chưa đủ</b> để kết luận hợp số nếu một trong hai nhân tử có thể bằng <code>1</code> (chẳng hạn tại <code>n = 1 ⇔ k = 0</code>, nhân tử nhỏ đúng bằng <code>(1 − 1)² + 1² = 1</code> nên <code>P(1) = 1 × 5 = 5</code> vẫn là số nguyên tố!). Vì vậy ta phải hoàn thành bình phương để chặn dưới nhân tử nhỏ khi <code>k ≥ 1</code>:</p>
      <ul>
        <li>Tách <code>2 · 2²ᵏ = (2ᵏ)² + (2ᵏ)²</code> trong từng ngoặc:</li>
        <li>Nhân tử nhỏ: <code>A = (n² − 2n · 2ᵏ + (2ᵏ)²) + (2ᵏ)² = (n − 2ᵏ)² + (2ᵏ)²</code>.</li>
        <li>Nhân tử lớn: <code>B = (n² + 2n · 2ᵏ + (2ᵏ)²) + (2ᵏ)² = (n + 2ᵏ)² + (2ᵏ)²</code>.</li>
        <li>Vì <code>k ≥ 1</code> nên <code>2ᵏ ≥ 2¹ = 2 ⇒ (2ᵏ)² ≥ 4</code>, còn bình phương <code>(n − 2ᵏ)² ≥ 0</code>. Suy ra <code>B &gt; A ≥ 0 + 4 = 4 &gt; 1</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Với mọi <code>n ≥ 3</code> lẻ, <code>P(n)</code> là tích của hai số nguyên đều lớn hơn hoặc bằng <code>4</code> nên luôn là hợp số.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra công thức phân tích tại <code>n = 3 (k = 1)</code>: <code>P(3) = 81 + 64 = 145</code> và <code>A × B = [(3 − 2)² + 4][(3 + 2)² + 4] = 5 × 29 = 145</code> ✓; tại <code>n = 5 (k = 2)</code>: <code>P(5) = 625 + 1024 = 1649 = [(5 − 4)² + 16][(5 + 4)² + 16] = 17 × 97</code> ✓. Vậy chỉ có duy nhất <b><code>1</code></b> giá trị nguyên dương của <code>n</code> (là <code>n = 1</code>) để <code>n⁴ + 4ⁿ</code> là số nguyên tố.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tự dẫn xuất phép phân tích nhân tử từ cơ số 2 mà không cần thuộc lòng Sophie Germain):</b> Kiểm tra <code>n = 1</code> cho <code>1⁴ + 4¹ = 5</code> nguyên tố, và mọi <code>n ≥ 2</code> chẵn cho <code>n⁴ + 4ⁿ ≥ 32</code> chẵn (hợp số). Với số lẻ <code>n = 2k + 1</code> (<code>k ≥ 1</code>), ta đổi hạng tử mũ <code>4ⁿ</code> về cơ số <code>2</code>: <code>4<sup>2k+1</sup> = 2<sup>4k+2</sup> = (2<sup>2k+1</sup>)²</code>. Khi đó biểu thức là tổng hai bình phương <code>U² + V² = (U + V)² − 2UV</code> với <code>U = n²</code> và <code>V = 2<sup>2k+1</sup></code>.</p>
      <p><b>Bước 2 (Phát hiện hạng tử bù <code>2UV</code> tự trở thành số chính phương nhờ số mũ chẵn của 2):</b></p>
      <div class="math-block">2UV = 2 · n² · 2<sup>2k+1</sup> = n² · 2<sup>2k+2</sup> = (n · 2<sup>k+1</sup>)² &nbsp;⇒&nbsp; P(n) = (n² + 2<sup>2k+1</sup>)² − (n · 2<sup>k+1</sup>)²</div>
      <ul>
        <li>Phân tích hiệu hai bình phương được <code>P(n) = (n² − n · 2<sup>k+1</sup> + 2<sup>2k+1</sup>)(n² + n · 2<sup>k+1</sup> + 2<sup>2k+1</sup>)</code>.</li>
        <li>Nhân tử nhỏ hơn viết thành tổng hai bình phương <code>(n − 2ᵏ)² + 4ᵏ</code>. Vì <code>k ≥ 1</code> nên <code>4ᵏ ≥ 4</code> và <code>(n − 2ᵏ)² ≥ 0</code>, kéo theo cả hai nhân tử đều <code>≥ 4 &gt; 1</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mọi số lẻ <code>n ≥ 3</code> đều sinh ra hợp số và mọi số chẵn <code>n ≥ 2</code> cũng là hợp số; chỉ riêng <code>n = 1</code> (<code>k = 0</code> làm <code>(1 − 1)² + 4⁰ = 1</code>) cho số nguyên tố <code>5</code>. Vậy có đúng <b><code>1</code></b> số nguyên dương <code>n</code> thỏa mãn!</p>
    `
  });

  upgradeDetailedV26('412-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>T₃ = 170</b> (hoặc <b>170</b>). Chuỗi tiếp sức 3 chặng: Chặng 1 phá hai lớp căn đối xứng thu được <code>T₁ = 24</code>; Chặng 2 dùng hằng đẳng thức <code>a³ + b³ + c³ = 3abc</code> cho <code>T₂ = 12</code>; Chặng 3 rút gọn Sophie Germain cho <code>T₃ = 170</code>.`,
    answerCalcHtml: `Chặng 1: <code>√(1 + 24 × 26) = 25 ⇒ T₁ = √(1 + 23 × 25) = 24</code>. Chặng 2: <code>T₂ = ${frac('3T₁', '6')} = 12</code>. Chặng 3: <code>T₃ = T₂² + 2T₂ + 2 = 144 + 26 = <b>170</b></code>.`,
    answerVerifyHtml: `Thử lại bằng số học trực tiếp: <code>1 + 24 × 26 = 25²</code>, <code>1 + 23 × 25 = 24²</code>; tại <code>T₂ = 12</code> có <code>T₃ = ${frac('12⁴ + 4', '12² − 24 + 2')} = ${frac('20740', '122')} = 170</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Giải Chặng 1 — Phá căn lồng Ramanujan bằng hằng đẳng thức <code>1 + (m − 1)(m + 1) = m²</code>):</b> Ở Vị trí #1, học sinh cần tính nhanh <code>T₁ = √(1 + 23 × √(1 + 24 × 26))</code> không dùng máy tính. Thay vì đặt phép nhân tay hai chữ số, ta nhận thấy hai thừa số <code>24</code> và <code>26</code> đối xứng quanh <code>25</code>, mà với mọi số <code>m</code> ta luôn có <code>1 + (m − 1)(m + 1) = 1 + (m² − 1) = m²</code>:</p>
      <ul>
        <li>Áp dụng cho lớp căn trong cùng với tâm đối xứng <code>m = 25</code>: <code>√(1 + 24 × 26) = √(1 + (25 − 1)(25 + 1)) = √(25²) = 25</code>.</li>
        <li>Thay kết quả <code>25</code> ra lớp căn ngoài, lập tức xuất hiện cặp đối xứng mới <code>23 × 25</code> quanh tâm <code>m = 24</code>:</li>
      </ul>
      <div class="math-block">T₁ = √(1 + 23 × 25) = √(1 + (24 − 1)(24 + 1)) = √(24²) = 24</div>
      <p>✅ <b>Chốt Bước 1:</b> Vị trí #1 tính xong trong 10 giây và chuyền con số <code>T₁ = 24</code> sang cho Vị trí #2.</p>
      <p><b>Bước 2 (Giải Chặng 2 — Chứng minh đồng nhất thức bậc ba có điều kiện <code>a + b + c = 0</code> để rút gọn <code>T₂</code>):</b> Trong lúc chờ giấy chuyền từ đồng đội, học sinh Vị trí #2 rút gọn sẵn biểu thức <code>T₂ = ${frac('a³ + b³ + c³', '6')}</code> theo tham số <code>T₁ = abc</code> từ giả thiết <code>a + b + c = 0</code>:</p>
      <ul>
        <li>Từ <code>a + b + c = 0</code>, chuyển <code>c</code> sang vế phải được <code>a + b = −c</code>, sau đó nâng cả hai vế lên lũy thừa bậc ba: <code>(a + b)³ = (−c)³ ⇔ a³ + b³ + 3ab(a + b) = −c³</code>.</li>
        <li>Thay lại <code>a + b = −c</code> vào tích <code>3ab(a + b)</code> được <code>a³ + b³ − 3abc = −c³ ⇔ a³ + b³ + c³ = 3abc</code>.</li>
        <li><i>Kiểm tra điều kiện tồn tại bộ ba số thực <code>(a, b, c)</code> với <code>abc = 24</code>:</i> Chọn <code>c = 6</code> thì <code>a + b = −6</code> và <code>ab = 4</code> có <code>Δ = (−6)² − 4(4) = 20 &gt; 0</code> nên tồn tại các nghiệm thực hoàn toàn hợp lệ!</li>
      </ul>
      <div class="math-block">T₂ = ${frac('a³ + b³ + c³', '6')} = ${frac('3abc', '6')} = ${frac('T₁', '2')} = ${frac('24', '2')} = 12</div>
      <p>✅ <b>Chốt Bước 2:</b> Ngay khi nhận giấy <code>T₁ = 24</code>, Vị trí #2 chia đôi được ngay <code>T₂ = 12</code> chuyền cho Vị trí #3.</p>
      <p><b>Bước 3 (Giải Chặng 3 — Phân tích Sophie Germain tử số <code>T₂⁴ + 4</code> để khử mẫu tìm <code>T₃</code>):</b> Học sinh chốt đích Vị trí #3 cũng chuẩn bị sẵn phép rút gọn đại số cho phân thức <code>T₃ = ${frac('T₂⁴ + 4', 'T₂² − 2T₂ + 2')}</code> trước khi nhận số <code>T₂</code>:</p>
      <ul>
        <li>Xét tử số <code>T₂⁴ + 4 = T₂⁴ + 4 · 1⁴</code>: thêm và bớt <code>4T₂²</code> được <code>(T₂⁴ + 4T₂² + 4) − 4T₂² = (T₂² + 2)² − (2T₂)² = (T₂² − 2T₂ + 2)(T₂² + 2T₂ + 2)</code>.</li>
        <li>Vì mẫu số <code>T₂² − 2T₂ + 2 = (T₂ − 1)² + 1 ≥ 1 &gt; 0</code> luôn khác <code>0</code> với mọi số thực <code>T₂</code>, giản ước nhân tử chung rồi thay <code>T₂ = 12</code>:</li>
      </ul>
      <div class="math-block">T₃ = T₂² + 2T₂ + 2 = (T₂ + 1)² + 1 = (12 + 1)² + 1 = 13² + 1 = 169 + 1 = 170</div>
      <p>✅ <b>Chốt Bước 3:</b> Đáp số cuối cùng nộp cho ban giám khảo tại Chặng 3 là <code>T₃ = 170</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng phép tính số học trực tiếp &amp; Kết luận):</b> Kiểm tra lại không qua rút gọn: Chặng 1 có <code>1 + 24 × 26 = 625 = 25²</code> và <code>1 + 23 × 25 = 576 = 24²</code> ✓; Chặng 3 tại <code>T₂ = 12</code> có tử số <code>12⁴ + 4 = 20736 + 4 = 20740</code>, mẫu số <code>144 − 24 + 2 = 122</code>, thực hiện phép chia <code>20740 ÷ 122 = 170</code> khớp tuyệt đối! Vậy <b><code>T₃ = 170</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tính Chặng 1 và dùng kỹ thuật Đặc biệt hóa bộ số thực đối xứng cho Chặng 2):</b> Ở Chặng 1, nhẩm nhanh <code>24 × 26 = 624 ⇒ √625 = 25</code> và <code>23 × 25 = 575 ⇒ √576 = 24 ⇒ T₁ = 24</code>. Ở Chặng 2, vì đề bài khẳng định biểu thức <code>T₂</code> xác định duy nhất cho mọi bộ số thực <code>(a, b, c)</code> thỏa <code>a + b + c = 0</code> và <code>abc = 24</code>, ta chọn bộ số thực đối xứng hai biến <code>a = −t, b = −t, c = 2t</code>:</p>
      <ul>
        <li>Tổng hiển nhiên thỏa mãn: <code>(−t) + (−t) + 2t = 0</code>.</li>
        <li>Tích cho phương trình: <code>(−t)(−t)(2t) = 2t³ = 24 ⇔ t³ = 12</code> (tồn tại duy nhất số thực <code>t = ∛12</code>!).</li>
      </ul>
      <p><b>Bước 2 (Thay trực tiếp <code>t³ = 12</code> vào <code>T₂</code> rồi chia đa thức trực tiếp tìm <code>T₃</code>):</b></p>
      <div class="math-block">T₂ = ${frac('(−t)³ + (−t)³ + (2t)³', '6')} = ${frac('−t³ − t³ + 8t³', '6')} = ${frac('6t³', '6')} = t³ = 12</div>
      <ul>
        <li>Tại Chặng 3 với <code>T₂ = 12</code>: tính trực tiếp <code>12² = 144 ⇒ 12⁴ = 144² = (140 + 4)² = 19600 + 1120 + 16 = 20736</code>.</li>
        <li>Khi đó tử số là <code>20736 + 4 = 20740</code> và mẫu số là <code>144 − 24 + 2 = 122</code>; chia trực tiếp <code>20740 ÷ 122 = 170</code> (vì <code>122 × 170 = 122 × 100 + 122 × 70 = 12200 + 8540 = 20740</code>).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách đặc biệt hóa nghiệm thực và tính số học trực tiếp kiểm chứng độc lập cả 3 mắt xích <code>24 → 12 → <b>170</b></code> hoàn toàn khớp với Cách 1!</p>
    `
  });

  upgradeDetailedV26('412-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>18</b> (phần nguyên <code>⌊S⌋ = 18</code>). Kẹp mỗi nghịch đảo căn bằng <code>2(√(k + 1) − √k) &lt; ${frac('1', '√k')} &lt; 2(√k − √(k − 1))</code>, cộng khử dây chuyền từ <code>1</code> đến <code>100</code> cho <code>S &gt; 2(√101 − 1) &gt; 18</code> và tách riêng số hạng đầu <code>1</code> cho <code>S &lt; 1 + 2(√100 − 1) = 19</code>.`,
    answerCalcHtml: `Cộng chặn dưới <code>2(√(k + 1) − √k)</code> từ <code>k = 1..100</code> cho <code>S &gt; 2(√101 − 1) &gt; 18</code>. Giữ <code>1</code> rồi cộng chặn trên <code>2(√k − √(k − 1))</code> từ <code>2..100</code> cho <code>S &lt; 19 ⇒ ⌊S⌋ = <b>18</b></code>.`,
    answerVerifyHtml: `Tách riêng 2 số hạng đầu <code>1 + ${frac('1', '√2')} ≈ 1.707</code> rồi kẹp từ <code>k = 3..100</code> cho khoảng hẹp <code>18.339 &lt; S &lt; 18.880</code> (giá trị thực <code>18.5896</code>), xác nhận chắc chắn <code>⌊S⌋ = 18</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Xây dựng cặp bất đẳng thức kẹp liên hợp khử dây chuyền cho từng số hạng <code>${frac('1', '√k')}</code>):</b> Để tìm phần nguyên <code>⌊S⌋</code> của tổng <code>100</code> căn vô tỉ <code>S = ${frac('1', '√1')} + ${frac('1', '√2')} + ··· + ${frac('1', '√100')}</code>, ta cần kẹp <code>S</code> nằm lọt giữa hai số nguyên liên tiếp <code>M &lt; S &lt; M + 1</code>. Ý tưởng cốt lõi đến từ phép trục căn hiệu hai căn liên tiếp <code>${frac('1', '√(k + 1) + √k')} = √(k + 1) − √k</code>! Nhân cả tử và mẫu của <code>${frac('1', '√k')}</code> với <code>2</code> để tạo tổng <code>√k + √k</code> dưới mẫu:</p>
      <ul>
        <li><b>Chặn dưới (đúng với mọi <code>k ≥ 1</code>):</b> Thay một chữ <code>√k</code> dưới mẫu bằng số lớn hơn là <code>√(k + 1)</code> làm phân số nhỏ đi, rồi nhân liên hợp tử và mẫu với <code>√(k + 1) − √k</code>:</li>
      </ul>
      <div class="math-block">${frac('1', '√k')} = ${frac('2', '√k + √k')} &gt; ${frac('2', '√(k + 1) + √k')} = ${frac('2(√(k + 1) − √k)', '(k + 1) − k')} = 2(√(k + 1) − √k)</div>
      <ul>
        <li><b>Chặn trên (đúng với mọi <code>k ≥ 2</code>):</b> Thay một chữ <code>√k</code> dưới mẫu bằng số nhỏ hơn là <code>√(k − 1)</code> làm phân số lớn lên, rồi nhân liên hợp với <code>√k − √(k − 1)</code>:</li>
      </ul>
      <div class="math-block">${frac('1', '√k')} = ${frac('2', '√k + √k')} &lt; ${frac('2', '√k + √(k − 1)')} = ${frac('2(√k − √(k − 1))', 'k − (k − 1)')} = 2(√k − √(k − 1))</div>
      <p>✅ <b>Chốt Bước 1:</b> Mỗi số hạng <code>${frac('1', '√k')}</code> đã được kẹp chặt giữa hai hiệu căn liên tiếp có hệ số <code>2</code>.</p>
      <p><b>Bước 2 (Cộng chặn dưới cho cả 100 số hạng từ <code>k = 1</code> đến <code>k = 100</code> để chứng minh <code>S &gt; 18</code>):</b> Áp dụng bất đẳng thức chặn dưới <code>${frac('1', '√k')} &gt; 2(√(k + 1) − √k)</code> lần lượt cho <code>k = 1, 2, 3, ..., 100</code> rồi cộng vế theo vế:</p>
      <ul>
        <li>Tổng vế phải: <code>2[(√2 − √1) + (√3 − √2) + (√4 − √3) + ··· + (√101 − √100)]</code>.</li>
        <li>Toàn bộ 99 căn trung gian <code>√2, √3, ..., √100</code> xuất hiện một lần mang dấu cộng và một lần mang dấu trừ nên triệt tiêu sạch sẽ:</li>
        <li><code>S &gt; 2(√101 − √1) = 2(√101 − 1)</code>. Vì <code>101 &gt; 100 ⇒ √101 &gt; √100 = 10</code>, suy ra <code>S &gt; 2(10 − 1) = 18</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Chứng minh được chặn dưới nguyên chặt chẽ <code>S &gt; 18</code>.</p>
      <p><b>Bước 3 (Giữ riêng số hạng đầu <code>${frac('1', '√1')} = 1</code> và cộng chặn trên từ <code>k = 2</code> đến <code>100</code> để chứng minh <code>S &lt; 19</code>):</b> Lưu ý cực kỳ tinh tế: nếu áp dụng chặn trên ngay từ <code>k = 1</code> thì sẽ vướng <code>2(√1 − √0) = 2</code> quá thô (cho <code>S &lt; 20</code> chưa đủ chốt phần nguyên!). Bí quyết là <b>giữ nguyên giá trị chính xác của số hạng đầu tiên <code>${frac('1', '√1')} = 1</code></b>, và chỉ áp dụng chặn trên cho <code>99</code> số hạng từ <code>k = 2</code> đến <code>k = 100</code>:</p>
      <ul>
        <li>Viết tách: <code>S = 1 + (${frac('1', '√2')} + ${frac('1', '√3')} + ··· + ${frac('1', '√100')})</code>.</li>
        <li>Thay chặn trên cho <code>k = 2..100</code>: <code>S &lt; 1 + 2[(√2 − √1) + (√3 − √2) + ··· + (√100 − √99)]</code>.</li>
        <li>Tất cả các căn từ <code>√2</code> đến <code>√99</code> lại khử dây chuyền hoàn toàn, chỉ còn lại: <code>S &lt; 1 + 2(√100 − √1) = 1 + 2(10 − 1) = 1 + 18 = 19</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ghép Bước 2 và Bước 3 ta thu được bất đẳng thức kẹp hoàn hảo giữa hai số nguyên liên tiếp: <code>18 &lt; S &lt; 19</code>.</p>
      <p><b>Bước 4 (Thử lại phương pháp ở quy mô nhỏ <code>n = 4</code> &amp; Kết luận):</b> Kiểm chứng công thức kẹp <code>2(√(n + 1) − 1) &lt; Sₙ &lt; 1 + 2(√n − 1)</code> tại <code>n = 4</code>: giá trị thật <code>S₄ = 1 + ${frac('1', '√2')} + ${frac('1', '√3')} + ${frac('1', '2')} ≈ 1 + 0.707 + 0.577 + 0.5 = 2.784</code>, còn hai cận cho <code>2(√5 − 1) ≈ 2.472 &lt; S₄ &lt; 1 + 2(2 − 1) = 3</code> (chốt đúng phần nguyên bằng <code>2</code>!). Với <code>n = 100</code>, từ <code>18 &lt; S &lt; 19</code> suy ra phần nguyên cần tìm là <b><code>⌊S⌋ = 18</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Góc nhìn Hình học Diện tích bậc thang dưới đồ thị hàm giảm <code>y = ${frac('1', '√x')}</code> &amp; Kỹ thuật tách 2 số hạng đầu):</b> Trên trục số dương, hàm <code>g(x) = ${frac('1', '√x')}</code> nghịch biến nghiêm ngặt và có nguyên hàm là <code>2√x</code>. Để ước lượng chính xác hơn nữa tới tận chữ số thập phân thứ nhất bằng tay, ta giữ nguyên chính xác <b>2 số hạng đầu</b> là <code>1 + ${frac('1', '√2')}</code> và chỉ áp dụng kẹp dây chuyền từ <code>k = 3</code> đến <code>k = 100</code>:</p>
      <div class="math-block">1 + ${frac('1', '√2')} + 2(√101 − √3) &lt; S &lt; 1 + ${frac('1', '√2')} + 2(√100 − √2)</div>
      <p><b>Bước 2 (Thay các xấp xỉ hữu tỉ hai chiều của <code>√2, √3, √101</code> để kẹp chặt phần thập phân):</b></p>
      <ul>
        <li>Ta biết <code>1.414 &lt; √2 &lt; 1.415</code> (nên <code>0.707 &lt; ${frac('1', '√2')} &lt; 0.708</code>), <code>√3 &lt; 1.733</code> (vì <code>1.733² = 3.003289 &gt; 3</code>) và <code>√101 &gt; 10.049</code> (vì <code>10.049² = 100.982401 &lt; 101</code>).</li>
        <li>Cận dưới mịn: <code>S &gt; 1.707 + 2(10.049 − 1.733) = 1.707 + 2 × 8.316 = 1.707 + 16.632 = 18.339</code>.</li>
        <li>Cận trên mịn: <code>S &lt; 1.708 + 2(10 − 1.414) = 1.708 + 2 × 8.586 = 1.708 + 17.172 = 18.880</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Khoảng kẹp <code>18.339 &lt; S &lt; 18.880</code> đặt tổng <code>S</code> (giá trị thực <code>≈ 18.5896</code>) nằm an toàn ở chính giữa khoảng <code>(18, 19)</code>, cách xa cả hai biên nguyên hơn <code>0.33</code> đơn vị, kiểm chứng 100% đáp số <b><code>⌊S⌋ = 18</code></b>!</p>
    `
  });

  upgradeDetailedV26('414-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>18</b> (tổng chỉ số trong biểu diễn Zeckendorf duy nhất <code>100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃</code> bằng <code>10 + 5 + 3 = 18</code>). Thuật toán tham lam chọn liên tiếp số Fibonacci lớn nhất không vượt quá phần dư và chứng minh duy nhất bằng bổ đề tổng không kề.`,
    answerCalcHtml: `Trừ tham lam trên dãy Fibonacci: <code>100 − F₁₀ = 100 − 89 = 11</code>, <code>11 − F₅ = 11 − 8 = 3</code>, <code>3 − F₃ = 0</code>. Tổng ba chỉ số <code>10 + 5 + 3 = <b>18</b></code>.`,
    answerVerifyHtml: `Kiểm chứng biểu diễn <code>F₁₀ + F₅ + F₃ = 89 + 8 + 3 = 100</code>: hiệu chỉ số <code>10 − 5 = 5 ≥ 2</code> và <code>5 − 3 = 2 ≥ 2</code> đều không liền kề, đúng chuẩn Zeckendorf.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Bổ đề Chặn trên của tổng các số Fibonacci không liền kề):</b> Để giải một bài tự luận chuẩn Waterloo Fryer / USAMTS, không chỉ tìm ra bộ số mà ta phải chứng minh vì sao biểu diễn đó là <b>duy nhất</b>! Với dãy <code>F₁ = 1, F₂ = 2, F₃ = 3, F₄ = 5, F₅ = 8, F₆ = 13, F₇ = 21, F₈ = 34, F₉ = 55, F₁₀ = 89, F₁₁ = 144</code>, ta chứng minh tổng của mọi tập con không chứa hai số kề nhau lấy từ <code>{F₁, ..., F<sub>k−1</sub>}</code> luôn nhỏ hơn nghiêm ngặt <code>Fₖ</code>:</p>
      <ul>
        <li>Muốn tổng không kề trong <code>{F₁, ..., F<sub>k−1</sub>}</code> đạt cực đại, ta phải chọn số lớn nhất <code>F<sub>k−1</sub></code> rồi lùi cách 2 bậc liên tiếp (<code>F<sub>k−1</sub> + F<sub>k−3</sub> + ···</code>).</li>
        <li>Dùng đẳng thức truy hồi viết ngược <code>Fₘ = F<sub>m+1</sub> − F<sub>m−1</sub></code>, tổng cực đại này tự khử dây chuyền! Cụ thể tại <code>k = 10</code> (<code>F₁₀ = 89</code>):</li>
      </ul>
      <div class="math-block">F₉ + F₇ + F₅ + F₃ + F₁ = (F₁₀ − F₈) + (F₈ − F₆) + (F₆ − F₄) + (F₄ − F₂) + F₁ = F₁₀ − 2 + 1 = 88 &lt; 89</div>
      <p>✅ <b>Chốt Bước 1:</b> Mọi tổng gồm các số Fibonacci không kề nhau lấy từ <code>{F₁, ..., F<sub>k−1</sub>}</code> tối đa chỉ bằng <code>Fₖ − 1 &lt; Fₖ</code>.</p>
      <p><b>Bước 2 (Chứng minh biểu diễn Zeckendorf của <code>N = 100</code> bắt buộc chứa <code>F₁₀ = 89</code>):</b> Áp dụng Bổ đề Bước 1 để khóa cứng số hạng lớn nhất <code>F<sub>i₁</sub></code> của <code>N = 100</code>:</p>
      <ul>
        <li>Vì <code>F₁₁ = 144 &gt; 100</code> và mọi số hạng đều nguyên dương, nên chỉ số lớn nhất phải thỏa mãn <code>i₁ ≤ 10</code>.</li>
        <li>Giả sử phản chứng <code>i₁ ≤ 9</code>, tức toàn bộ các số hạng đều lấy từ <code>{F₁, ..., F₉}</code> và đôi một không kề nhau. Theo Bước 1, tổng của chúng tối đa chỉ bằng <code>88 &lt; 100</code> (vô lý!).</li>
        <li>Do đó số hạng đầu tiên <b>bắt buộc duy nhất là <code>F₁₀ = 89</code></b> (tức <code>i₁ = 10</code>, đồng thời cấm chọn <code>F₉ = 55</code> vì kề với <code>F₁₀</code>). Phần dư còn lại cần biểu diễn từ <code>{F₁, ..., F₈}</code> là <code>100 − 89 = 11</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Khóa cứng chỉ số đầu tiên <code>i₁ = 10</code> (<code>F₁₀ = 89</code>) và hạ bài toán về phần dư <code>N₂ = 11</code>.</p>
      <p><b>Bước 3 (Lặp lại lập luận khóa duy nhất cho phần dư <code>11</code> và phần dư <code>3</code>):</b></p>
      <ul>
        <li><b>Xét phần dư <code>N₂ = 11</code>:</b> Vì <code>F₆ = 13 &gt; 11</code> nên các số hạng tiếp theo phải thuộc <code>{F₁, ..., F₅}</code>. Nếu không chọn <code>F₅ = 8</code>, tổng không kề lớn nhất trong <code>{F₁, F₂, F₃, F₄}</code> chỉ là <code>F₄ + F₂ = 5 + 2 = 7 &lt; 11</code> (mâu thuẫn!). Vậy số hạng thứ hai <b>bắt buộc duy nhất là <code>F₅ = 8</code></b> (<code>i₂ = 5</code>), còn dư <code>11 − 8 = 3</code>.</li>
        <li><b>Xét phần dư <code>N₃ = 3</code>:</b> Vì cấm dùng <code>F₄ = 5</code> (và <code>5 &gt; 3</code>), chỉ còn xét trong <code>{F₁ = 1, F₂ = 2, F₃ = 3}</code>. Nếu không chọn <code>F₃ = 3</code> thì hai số <code>F₁, F₂</code> đứng kề nhau chỉ được lấy tối đa 1 số nên tổng <code>≤ 2 &lt; 3</code>. Vậy số hạng cuối cùng <b>bắt buộc duy nhất là <code>F₃ = 3</code></b> (<code>i₃ = 3</code>).</li>
      </ul>
      <div class="math-block">100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃ &nbsp;&nbsp;(biểu diễn Zeckendorf duy nhất của 100)</div>
      <p>✅ <b>Chốt Bước 3:</b> Bộ chỉ số Zeckendorf duy nhất là <code>(i₁, i₂, i₃) = (10, 5, 3)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng giá trị: <code>F₁₀ + F₅ + F₃ = 89 + 8 + 3 = 100</code> ✓; kiểm tra điều kiện không liền kề: <code>10 − 5 = 5 ≥ 2</code> và <code>5 − 3 = 2 ≥ 2</code> ✓. Vậy tổng các chỉ số xuất hiện trong biểu diễn là <code>10 + 5 + 3 = <b>18</b></code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Quy tắc "Phép cộng có nhớ" trên hệ đếm Fibonacci xuất phát từ mọi tổng tùy ý):</b> Ngay cả khi ban đầu ta tách <code>100</code> một cách ngẫu nhiên thành các số Fibonacci có trùng lặp hoặc liền kề — ví dụ chia đôi <code>100 = 50 + 50 = (34 + 13 + 3) + (34 + 13 + 3)</code> — ta vẫn luôn chuẩn hóa được về biểu diễn Zeckendorf nhờ hai phép biến đổi bảo toàn tổng:</p>
      <ul>
        <li><b>Luật gộp hai số kề nhau:</b> <code>Fₖ + F<sub>k+1</sub> = F<sub>k+2</sub></code>.</li>
        <li><b>Luật tách hai số trùng nhau:</b> <code>2Fₖ = Fₖ + (F<sub>k−1</sub> + F<sub>k−2</sub>) = (Fₖ + F<sub>k−1</sub>) + F<sub>k−2</sub> = F<sub>k+1</sub> + F<sub>k−2</sub></code> (với <code>k ≥ 3</code>).</li>
      </ul>
      <p><b>Bước 2 (Thực hiện dây chuyền khử trùng và gộp kề cho tổng <code>100</code>):</b></p>
      <ul>
        <li>Khử cặp trùng lớn nhất <code>34 + 34 = 2F₈ = F₉ + F₆ = 55 + 13</code> ⇒ tổng thành <code>55 + 13 + 13 + 13 + 3 + 3</code>.</li>
        <li>Khử cặp trùng <code>13 + 13 = 2F₆ = F₇ + F₄ = 21 + 5</code> ⇒ tổng thành <code>55 + 21 + 13 + 5 + (3 + 3)</code>.</li>
        <li>Gộp dây chuyền phần đầu: <code>21 + 13 = 34</code>, rồi <code>55 + 34 = 89 = F₁₀</code>. Ở phần đuôi: <code>3 + 3 = 2F₃ = F₄ + F₁ = 5 + 1</code>, tiếp tục khử <code>5 + 5 = 2F₄ = F₅ + F₂ = 8 + 2</code>, rồi gộp kề <code>2 + 1 = 3 = F₃</code>!</li>
      </ul>
      <div class="math-block">Trạng thái dừng bất biến: &nbsp; 100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃ &nbsp;⇒&nbsp; i₁ + i₂ + i₃ = 10 + 5 + 3 = 18</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Quá trình gộp có nhớ dừng lại khi không còn cặp trùng hay cặp kề nào và hội tụ về đúng <code>F₁₀ + F₅ + F₃</code>, kiểm chứng độc lập tổng chỉ số bằng <b><code>18</code></b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Mã hóa nhị phân Zeckendorf 10-bit trong Khoa học Máy tính):</b> Lập thanh trọng số gồm 10 số Fibonacci đầu tiên xếp giảm dần từ trái sang phải: <code>(F₁₀, F₉, F₈, F₇, F₆, F₅, F₄, F₃, F₂, F₁) = (89, 55, 34, 21, 13, 8, 5, 3, 2, 1)</code>. Mọi số nguyên dương <code>N &lt; F₁₁ = 144</code> được mã hóa duy nhất thành xâu 10 bit <code>0/1</code> không chứa hai bit <code>1</code> đứng cạnh nhau (cấm mẫu <code>"11"</code>).</p>
      <p><b>Bước 2 (Quét từ trọng số lớn nhất xuống nhỏ nhất cho <code>N = 100</code>):</b></p>
      <ul>
        <li>Tại vị trí <code>10</code> (<code>89 ≤ 100</code>): bật bit <code>1</code>, số dư còn <code>100 − 89 = 11</code>; các vị trí <code>9, 8, 7, 6</code> có trọng số <code>55, 34, 21, 13 &gt; 11</code> đều nhận bit <code>0</code>.</li>
        <li>Tại vị trí <code>5</code> (<code>8 ≤ 11</code>): bật bit <code>1</code>, số dư còn <code>11 − 8 = 3</code>; vị trí <code>4</code> (<code>5 &gt; 3</code>) nhận bit <code>0</code>.</li>
        <li>Tại vị trí <code>3</code> (<code>3 ≤ 3</code>): bật bit <code>1</code>, số dư còn <code>3 − 3 = 0</code>; hai vị trí cuối <code>2, 1</code> nhận bit <code>0</code>.</li>
      </ul>
      <div class="math-block">(100)₁₀ = (1000010100)<sub>Fib</sub> &nbsp;⇒&nbsp; Các bit 1 bật tại vị trí {10, 5, 3}, tổng = 18</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Xâu nhị phân <code>1000010100</code> hoàn toàn không chứa cặp <code>"11"</code> nào, giải mã ngược <code>1×89 + 1×8 + 1×3 = 100</code> khớp tuyệt đối, cho tổng các vị trí bật bit bằng <b><code>18</code></b>.</p>
    `
  });

  upgradeDetailedV26('414-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>36 viên gạch</b> (hoặc <b>36</b>). Vì <code>ƯCLN(24, 18) = 6</code> nên đường chéo chia thành <code>6</code> đoạn chéo qua <code>6</code> khối chữ nhật con <code>4 × 3</code>; mỗi khối không chứa nút lưới nội bộ nên xuyên qua <code>4 + 3 − 1 = 6</code> viên, tổng cộng <code>36</code> viên.`,
    answerCalcHtml: `Ta có <code>ƯCLN(24, 18) = 6</code> chia đường chéo thành <code>6</code> khối sơ cấp <code>4 × 3</code> (với <code>ƯCLN(4, 3) = 1</code>). Số ô vuông bị xuyên qua bằng <code>24 + 18 − ƯCLN(24, 18) = 42 − 6 = <b>36</b></code> viên.`,
    answerVerifyHtml: `Kiểm chứng trên 1 khối sơ cấp <code>4 × 3</code>: đường thẳng <code>y = 0.75x</code> lần lượt đi xuyên qua phần trong của 6 ô vuông đơn vị; nhân cho 6 khối rời nhau nối tiếp được đúng <code>6 × 6 = 36</code> viên.`,
    solutionHtml: `
      <p><b>Bước 1 (Gắn hệ trục tọa độ Descartes và xác định các "ngã tư nút lưới" trên đường chéo):</b> Chọn đỉnh góc dưới-trái làm gốc tọa độ <code>O(0, 0)</code>, cạnh đáy dài <code>24 m</code> nằm trên trục hoành <code>Ox</code> và cạnh đứng cao <code>18 m</code> nằm trên trục tung <code>Oy</code>. Khi đó các đường mạch gạch chính là lưới đường thẳng nguyên <code>x = 0, 1, ..., 24</code> và <code>y = 0, 1, ..., 18</code>, còn sợi dây nối <code>(0, 0)</code> tới <code>(24, 18)</code> có phương trình:</p>
      <div class="math-block">y = ${frac('18', '24')}x = ${frac('3', '4')}x &nbsp;&nbsp;(với 0 ≤ x ≤ 24)</div>
      <ul>
        <li>Khi nào sợi dây đi xuyên đúng qua một <b>đỉnh góc chung (ngã tư nút lưới)</b> của các viên gạch? Đó là khi cả hoành độ <code>x</code> và tung độ <code>y = ${frac('3x', '4')}</code> đều là số nguyên!</li>
        <li>Vì phân số <code>${frac('3', '4')}</code> tối giản (<code>ƯCLN(3, 4) = 1</code>), điều kiện <code>y ∈ ℤ</code> tương đương <code>x</code> phải là bội của <code>4</code>, tức <code>x ∈ {0, 4, 8, 12, 16, 20, 24}</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Các nút lưới nguyên trên đường chéo là <code>(0,0), (4,3), (8,6), (12,9), (16,12), (20,15), (24,18)</code>, chia sợi dây thành đúng <code>ƯCLN(24, 18) = 6</code> đoạn chéo giống hệt nhau của <code>6</code> hình chữ nhật con kích thước <code>4 × 3</code>.</p>
      <p><b>Bước 2 (Đếm chính xác số viên gạch bị xuyên qua trong một khối sơ cấp <code>4 × 3</code>):</b> Xét khối chữ nhật con đầu tiên từ <code>(0, 0)</code> đến <code>(4, 3)</code> với <code>ƯCLN(4, 3) = 1</code>:</p>
      <ul>
        <li>Trong khoảng mở <code>0 &lt; x &lt; 4</code> không có bội số nào của <code>4</code>, nên bên trong khối <code>4 × 3</code> sợi dây <b>không đi qua bất kỳ ngã tư nút lưới nào</b>.</li>
        <li>Từ <code>x = 0</code> đến <code>x = 4</code>, sợi dây cắt qua <code>4 − 1 = 3</code> vạch kẻ dọc nội bộ (<code>x = 1, 2, 3</code>). Từ <code>y = 0</code> đến <code>y = 3</code>, sợi dây cắt qua <code>3 − 1 = 2</code> vạch kẻ ngang nội bộ (<code>y = 1, 2</code>).</li>
        <li>Vì không có giao điểm nào trùng nhau tại ngã tư, trên đoạn từ <code>(0, 0)</code> đến <code>(4, 3)</code> có đúng <code>3 + 2 = 5</code> điểm cắt vạch lưới phân biệt!</li>
        <li>Ngay khi rời gốc <code>(0, 0)</code>, sợi dây đi vào <b><code>1</code></b> viên gạch đầu tiên; sau đó cứ mỗi lần vượt qua <code>1</code> điểm cắt vạch lưới, nó lại bước sang phần trong của <b><code>1</code></b> viên gạch mới ⇒ tổng số viên gạch bị xuyên qua trong một khối <code>4 × 3</code> là <code>1 + (4 − 1) + (3 − 1) = 4 + 3 − 1 = 6</code> viên!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Mỗi khối chữ nhật nguyên tố cùng nhau <code>a × b</code> (với <code>ƯCLN(a, b) = 1</code>) luôn có đúng <code>a + b − 1</code> ô vuông bị đường chéo đi xuyên qua; với <code>4 × 3</code> là <code>6</code> viên.</p>
      <p><b>Bước 3 (Nhân tổng hợp trên toàn bộ <code>6</code> khối chữ nhật con rời nhau):</b> Sáu khối <code>4 × 3</code> nằm ở các dải hoành độ và tung độ hoàn toàn tách biệt <code>[0..4]×[0..3]</code>, <code>[4..8]×[3..6]</code>, ..., <code>[20..24]×[15..18]</code> (chỉ chạm nhau ở đỉnh góc, không chung bất kỳ viên gạch nào):</p>
      <div class="math-block">N = 6 × (4 + 3 − 1) = 24 + 18 − 6 = 24 + 18 − ƯCLN(24, 18) = 36 &nbsp;(viên gạch)</div>
      <p>✅ <b>Chốt Bước 3:</b> Toàn sàn nhà <code>24 × 18</code> có đúng <code>36</code> viên gạch bị sợi dây đi xuyên qua phần bên trong.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng liệt kê tọa độ ô trên khối <code>4 × 3</code> &amp; Kết luận):</b> Trên đoạn <code>x ∈ [0, 4]</code> của đường <code>y = 0.75x</code>: tại <code>x ∈ (0, 1)</code> thì <code>y ∈ (0, 0.75)</code> thuộc ô <code>#1</code>; tại <code>x ∈ (1, ${frac('4', '3')})</code> thì <code>y ∈ (0.75, 1)</code> thuộc ô <code>#2</code>; tại <code>x ∈ (${frac('4', '3')}, 2)</code> thuộc ô <code>#3</code>; tại <code>x ∈ (2, ${frac('8', '3')})</code> thuộc ô <code>#4</code>; tại <code>x ∈ (${frac('8', '3')}, 3)</code> thuộc ô <code>#5</code>; tại <code>x ∈ (3, 4)</code> thuộc ô <code>#6</code> (đếm tận tay đúng <code>6</code> ô!). Nhân <code>6</code> đoạn được <b><code>36</code></b> viên gạch.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đếm trực tiếp trên toàn sàn nhà <code>24 × 18</code> bằng Nguyên lý Bao hàm – Loại trừ các điểm cắt vạch):</b> Không cần chia nhỏ thành 6 khối <code>4 × 3</code>, ta theo dõi hành trình liên tục của một chất điểm chạy dọc sợi dây từ <code>(0, 0)</code> đến <code>(24, 18)</code>. Số viên gạch bị đi xuyên qua bằng <code>1</code> (viên xuất phát góc dưới-trái) cộng với tổng số lần chất điểm bước qua ranh giới mạch gạch để vào một viên gạch mới.</p>
      <p><b>Bước 2 (Tính số lần cắt mạch dọc, mạch ngang và trừ số ngã tư bị đếm trùng):</b></p>
      <ul>
        <li>Số đường mạch dọc nội bộ <code>x = 1, 2, ..., 23</code> bị cắt qua là <code>24 − 1 = 23</code> lần.</li>
        <li>Số đường mạch ngang nội bộ <code>y = 1, 2, ..., 17</code> bị cắt qua là <code>18 − 1 = 17</code> lần.</li>
        <li>Tại mỗi ngã tư nút lưới nội bộ thỏa <code>${frac('x', '24')} = ${frac('y', '18')} ⇔ 3x = 4y</code> (tức <code>x ∈ {4, 8, 12, 16, 20}</code>, gồm <code>ƯCLN(24, 18) − 1 = 6 − 1 = 5</code> ngã tư), sợi dây đồng thời cắt cả mạch dọc lẫn mạch ngang tại <b>cùng một điểm duy nhất</b> để chui chéo sang 1 viên gạch mới, nên nếu lấy <code>23 + 17</code> thì 5 ngã tư này đã bị đếm hai lần!</li>
      </ul>
      <div class="math-block">Số viên gạch = 1 + [(24 − 1) + (18 − 1) − (6 − 1)] = 1 + (23 + 17 − 5) = 1 + 35 = 36</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Rút gọn biểu thức bao hàm – loại trừ với bảng tổng quát <code>m × n</code> có <code>d = ƯCLN(m, n)</code> luôn cho <code>1 + (m − 1) + (n − 1) − (d − 1) = m + n − d</code>; thay <code>m = 24, n = 18, d = 6</code> cho đúng <b><code>36</code></b> viên gạch khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('414-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>M = 1806</b> (hoặc <b>1806</b>). Từ hệ thức truy hồi Sylvester <code>u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</code> suy ra đồng nhất thức khử dây chuyền <code>${frac('1', 'uₖ')} = ${frac('1', 'uₖ − 1')} − ${frac('1', 'u<sub>k+1</sub> − 1')}</code>; cộng 4 số hạng đầu được <code>1 − ${frac('1', 'u₅ − 1')} = 1 − ${frac('1', '43 × 42')} = ${frac('1805', '1806')}</code> tối giản.`,
    answerCalcHtml: `Từ <code>u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</code> tách <code>${frac('1', 'uₖ')} = ${frac('1', 'uₖ − 1')} − ${frac('1', 'u<sub>k+1</sub> − 1')}</code>. Cộng từ <code>k = 1..4</code> còn <code>1 − ${frac('1', '43 × 42')} = ${frac('1805', '1806')} ⇒ <b>M = 1806</b></code>.`,
    answerVerifyHtml: `Quy đồng trực tiếp mẫu chung <code>2 × 3 × 7 × 43 = 1806</code>: tử số bằng <code>903 + 602 + 258 + 42 = 1805</code>, và <code>ƯCLN(1805, 1806) = 1</code> nên phân số tối giản có mẫu <code>M = 1806</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Biến đổi hệ thức truy hồi dãy Sylvester về dạng nhân tử <code>u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</code>):</b> Dãy Sylvester cho bởi <code>u₁ = 2</code> và <code>u<sub>k+1</sub> = uₖ² − uₖ + 1</code> (sinh ra <code>u₁ = 2, u₂ = 3, u₃ = 7, u₄ = 43, ...</code>). Nếu quy đồng thủ công 4 phân số có thể vẫn nhân nổi, nhưng nếu đề hỏi tới 6 hay 10 số hạng thì mẫu số lên tới hàng chục chữ số! Hãy nhìn cấu trúc đại số khi chuyển hằng số <code>+1</code> từ vế phải sang vế trái:</p>
      <div class="math-block">u<sub>k+1</sub> = uₖ² − uₖ + 1 &nbsp;⇔&nbsp; u<sub>k+1</sub> − 1 = uₖ² − uₖ = uₖ(uₖ − 1)</div>
      <ul>
        <li>Vì <code>u₁ = 2</code> và khi <code>uₖ ≥ 2</code> thì <code>u<sub>k+1</sub> − 1 = uₖ(uₖ − 1) ≥ 2 × 1 = 2 ⇒ u<sub>k+1</sub> ≥ 3 &gt; uₖ</code>, nên bằng quy nạp mọi số hạng của dãy đều thỏa mãn <code>uₖ ≥ 2</code> và <code>uₖ − 1 ≥ 1 &gt; 0</code>.</li>
        <li>Điều này bảo đảm mọi phép chia cho <code>uₖ</code> và <code>(uₖ − 1)</code> ở bước sau đều hoàn toàn hợp lệ (mẫu dương khác <code>0</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với mọi <code>k ≥ 1</code>, ta luôn có đẳng thức tích <code>u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</code>.</p>
      <p><b>Bước 2 (Tách nghịch đảo <code>${frac('1', 'uₖ')}</code> thành hiệu hai phân số liên tiếp để khử dây chuyền):</b> Chia cả hai vế của đẳng thức <code>1 = uₖ − (uₖ − 1)</code> cho tích <code>uₖ(uₖ − 1)</code>, rồi thế <code>uₖ(uₖ − 1) = u<sub>k+1</sub> − 1</code> vào mẫu số thứ hai:</p>
      <ul>
        <li>Tách phân thức sơ cấp: <code>${frac('1', 'uₖ(uₖ − 1)')} = ${frac('uₖ − (uₖ − 1)', 'uₖ(uₖ − 1)')} = ${frac('1', 'uₖ − 1')} − ${frac('1', 'uₖ')}</code>.</li>
        <li>Chuyển <code>−${frac('1', 'uₖ')}</code> sang vế trái và thay <code>uₖ(uₖ − 1) = u<sub>k+1</sub> − 1</code> sang vế phải:</li>
      </ul>
      <div class="math-block">${frac('1', 'uₖ')} = ${frac('1', 'uₖ − 1')} − ${frac('1', 'uₖ(uₖ − 1)')} = ${frac('1', 'uₖ − 1')} − ${frac('1', 'u<sub>k+1</sub> − 1')} &nbsp;&nbsp;(∀k ≥ 1)</div>
      <p>✅ <b>Chốt Bước 2:</b> Mỗi phân số Ai Cập <code>${frac('1', 'uₖ')}</code> chính là hiệu của hai đại lượng cùng dạng <code>g(k) − g(k + 1)</code> với <code>g(k) = ${frac('1', 'uₖ − 1')}</code>.</p>
      <p><b>Bước 3 (Cộng khử dây chuyền từ <code>k = 1</code> đến <code>k = 4</code> và tính mẫu số <code>M</code>):</b> Trước hết ta ghi rõ các mốc <code>uₖ − 1</code> từ <code>k = 1</code> đến <code>k = 5</code>:</p>
      <ul>
        <li><code>u₁ − 1 = 2 − 1 = 1</code>; &nbsp;<code>u₂ − 1 = 3 − 1 = 2</code>; &nbsp;<code>u₃ − 1 = 7 − 1 = 6</code>; &nbsp;<code>u₄ − 1 = 43 − 1 = 42</code>.</li>
        <li>Đặc biệt tại <code>k = 5</code>: theo Bước 1, <code>u₅ − 1 = u₄(u₄ − 1) = 43 × 42 = 43 × (40 + 2) = 1720 + 86 = 1806</code>.</li>
        <li>Áp dụng công thức Bước 2 cho <code>k = 1, 2, 3, 4</code> rồi cộng vế theo vế:</li>
      </ul>
      <div class="math-block">${frac('1', '2')} + ${frac('1', '3')} + ${frac('1', '7')} + ${frac('1', '43')} = (${frac('1', '1')} − ${frac('1', '2')}) + (${frac('1', '2')} − ${frac('1', '6')}) + (${frac('1', '6')} − ${frac('1', '42')}) + (${frac('1', '42')} − ${frac('1', '1806')}) = 1 − ${frac('1', '1806')} = ${frac('1805', '1806')}</div>
      <p>✅ <b>Chốt Bước 3:</b> Ba cặp phân số trung gian <code>±${frac('1', '2')}, ±${frac('1', '6')}, ±${frac('1', '42')}</code> tự triệt tiêu sạch, thu được kết quả <code>${frac('1805', '1806')}</code>.</p>
      <p><b>Bước 4 (Kiểm tra tính tối giản, thử lại vào đề gốc &amp; Kết luận):</b> Vì tử số <code>1805</code> và mẫu số <code>1806</code> là hai số nguyên liên tiếp nên <code>ƯCLN(1805, 1806) = 1</code>, khẳng định <code>${frac('1805', '1806')}</code> đã là phân số tối giản đúng dạng <code>${frac('M − 1', 'M')}</code>. Thử lại bằng quy đồng mẫu chung <code>1806 = 2 × 3 × 7 × 43</code>: tử số là <code>903 + 602 + 258 + 42 = 1505 + 300 = 1805</code> (khớp 100%!). Vậy mẫu số cần tìm là <b><code>M = 1806</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tư duy phần bù tới <code>1</code> — Bóc trần bản chất Tham lam Phân số Ai Cập của dãy Sylvester):</b> Thay vì cộng dồn 4 phân số từ <code>0</code>, ta xét phần bù còn thiếu để tổng chạm tới <code>1</code>, tức đặt <code>Rₘ = 1 − (${frac('1', 'u₁')} + ··· + ${frac('1', 'uₘ')})</code> và trừ lần lượt từng phân số khỏi số <code>1</code>.</p>
      <p><b>Bước 2 (Thực hiện 4 phép trừ phân số đơn vị nối tiếp siêu gọn):</b></p>
      <ul>
        <li>Sau số hạng thứ nhất: <code>R₁ = 1 − ${frac('1', '2')} = ${frac('1', '2')}</code>.</li>
        <li>Sau số hạng thứ hai: <code>R₂ = ${frac('1', '2')} − ${frac('1', '3')} = ${frac('3 − 2', '2 × 3')} = ${frac('1', '6')}</code>.</li>
        <li>Sau số hạng thứ ba: <code>R₃ = ${frac('1', '6')} − ${frac('1', '7')} = ${frac('7 − 6', '6 × 7')} = ${frac('1', '42')}</code>.</li>
        <li>Sau số hạng thứ tư: <code>R₄ = ${frac('1', '42')} − ${frac('1', '43')} = ${frac('43 − 42', '42 × 43')} = ${frac('1', '1806')}</code>!</li>
      </ul>
      <div class="math-block">${frac('1', '2')} + ${frac('1', '3')} + ${frac('1', '7')} + ${frac('1', '43')} = 1 − R₄ = 1 − ${frac('1', '1806')} = ${frac('1805', '1806')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy rõ vì sao dãy Sylvester chọn <code>3 = 2 + 1</code>, <code>7 = 6 + 1</code>, <code>43 = 42 + 1</code>: ở mỗi bước, nó chọn mẫu số nhỏ nhất lớn hơn nghịch đảo phần dư để tử số phần dư mới luôn bằng <code>1</code>! Vì <code>ƯCLN(1805, 1806) = 1</code>, đối chiếu với dạng <code>${frac('M − 1', 'M')}</code> cho ngay <b><code>M = 1806</code></b>.</p>
    `
  });

  upgradeDetailedV26('414-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>1366</b> (giá trị của tổng <code>S(64) = f(1) + f(2) + ··· + f(64)</code>). Chia nhóm chỉ số lẻ – chẵn chứng minh hệ thức đệ quy <code>S(2n) = n² + S(n)</code>, triển khai 6 tầng liên tiếp thu được <code>32² + 16² + 8² + 4² + 2² + 1² + 1 = 1366</code>.`,
    answerCalcHtml: `Từ <code>f(2j − 1) = 2j − 1</code> và <code>f(2j) = f(j)</code> có <code>S(2n) = n² + S(n)</code>. Hạ 6 tầng được <code>S(64) = 1024 + 256 + 64 + 16 + 4 + 1 + 1 = <b>1366</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng công thức cấp số nhân <code>S(2ᵐ) = ${frac('4ᵐ + 2', '3')}</code>: tại <code>m = 2</code> cho <code>S(4) = 6 = 1 + 1 + 3 + 1</code> ✓; tại <code>m = 6</code> cho <code>S(64) = ${frac('4098', '3')} = 1366</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh hai tính chất nền tảng của hàm ước nguyên dương lẻ lớn nhất <code>f(k)</code>):</b> Nếu ngồi tính tay từng số <code>f(1), f(2), ..., f(64)</code> rồi cộng 64 con số lại thì cực kỳ dễ nhầm lẫn. Chìa khóa của bài toán Waterloo Fryer nằm ở cách hàm <code>f(k)</code> ứng xử với phép nhân đôi:</p>
      <ul>
        <li><b>Tính chất 1 (Tại các số lẻ):</b> Nếu <code>k = 2j − 1</code> là số nguyên dương lẻ thì bản thân <code>k</code> vừa là ước dương lớn nhất của <code>k</code> vừa là số lẻ, nên luôn có <b><code>f(2j − 1) = 2j − 1</code></b>.</li>
        <li><b>Tính chất 2 (Tại các số chẵn):</b> Nếu <code>k = 2j</code> (<code>j ∈ ℕ*</code>), vì thừa số <code>2</code> là số nguyên tố chẵn nên mọi ước số lẻ <code>d</code> của <code>2j</code> đều nguyên tố cùng nhau với <code>2</code> (<code>ƯCLN(d, 2) = 1</code>), suy ra <code>d ∣ 2j ⇔ d ∣ j</code>. Hai số <code>2j</code> và <code>j</code> có cùng tập hợp các ước lẻ nên ước lẻ lớn nhất của chúng bằng nhau: <b><code>f(2j) = f(j)</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Xác lập được cặp quy tắc <code>f(2j − 1) = 2j − 1</code> và <code>f(2j) = f(j)</code> đúng với mọi <code>j ≥ 1</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình đệ quy chia để trị <code>S(2n) = n² + S(n)</code>):</b> Đặt <code>S(m) = f(1) + f(2) + ··· + f(m)</code>. Với mọi số nguyên dương <code>n ≥ 1</code>, ta chia tổng <code>S(2n)</code> gồm <code>2n</code> số hạng thành hai nhóm chẵn – lẻ riêng biệt, mỗi nhóm có đúng <code>n</code> số hạng:</p>
      <ul>
        <li><b>Tổng nhóm <code>n</code> số lẻ đầu tiên:</b> <code>f(1) + f(3) + f(5) + ··· + f(2n − 1) = 1 + 3 + 5 + ··· + (2n − 1)</code>. Đây là tổng cấp số cộng gồm <code>n</code> số hạng có đầu cộng cuối bằng <code>1 + (2n − 1) = 2n</code>, nên tổng bằng <code>${frac('2n × n', '2')} = n²</code>!</li>
        <li><b>Tổng nhóm <code>n</code> số chẵn đầu tiên:</b> Áp dụng <code>f(2j) = f(j)</code> cho từng số hạng: <code>f(2) + f(4) + f(6) + ··· + f(2n) = f(1) + f(2) + f(3) + ··· + f(n) = S(n)</code>!</li>
      </ul>
      <div class="math-block">S(2n) = [f(1) + f(3) + ··· + f(2n − 1)] + [f(2) + f(4) + ··· + f(2n)] = n² + S(n)</div>
      <p>✅ <b>Chốt Bước 2:</b> Mỗi lần hạ một nửa quy mô từ <code>2n</code> xuống <code>n</code>, tổng nhả ra đúng một bình phương hoàn hảo <code>n²</code>.</p>
      <p><b>Bước 3 (Triển khai dây chuyền đệ quy 6 tầng từ <code>S(64)</code> xuống đáy cơ sở <code>S(1) = 1</code>):</b> Vì <code>64 = 2⁶</code> là lũy thừa của <code>2</code>, ta áp dụng liên tiếp công thức <code>S(2n) = n² + S(n)</code> cho <code>n = 32, 16, 8, 4, 2, 1</code>:</p>
      <ul>
        <li>Tầng 1 → 2 → 3: <code>S(64) = 32² + S(32) = 32² + 16² + S(16) = 32² + 16² + 8² + S(8)</code>.</li>
        <li>Tầng 4 → 5 → 6: <code>S(8) = 4² + S(4) = 4² + 2² + S(2) = 4² + 2² + 1² + S(1)</code>, trong đó đáy cơ sở <code>S(1) = f(1) = 1</code> (đừng quên cộng số <code>S(1) = 1</code> cuối cùng này!).</li>
      </ul>
      <div class="math-block">S(64) = 32² + 16² + 8² + 4² + 2² + 1² + 1 = 1024 + 256 + 64 + 16 + 4 + 1 + 1 = 1366</div>
      <p><i>(Nhẩm cộng theo cặp tròn đẹp: <code>(1024 + 256) + (64 + 16) + (4 + 2) = 1280 + 80 + 6 = 1366</code>).</i></p>
      <p>✅ <b>Chốt Bước 3:</b> Tổng của 64 ước lẻ lớn nhất bằng chính xác <code>S(64) = 1366</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc ở quy mô nhỏ <code>S(4), S(8)</code> &amp; Kết luận):</b> Thử trực tiếp 4 số đầu: <code>f(1..4) = 1, 1, 3, 1</code> có tổng <code>S(4) = 6</code>, khớp với <code>2² + 1² + 1 = 6</code> ✓. Thử 8 số đầu: <code>S(8) = 6 + f(5) + f(6) + f(7) + f(8) = 6 + 5 + 3 + 7 + 1 = 22</code>, khớp với <code>4² + 6 = 22</code> ✓. Vậy <b><code>S(64) = 1366</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phân hoạch tập hợp <code>{1, 2, ..., 64}</code> theo bậc lũy thừa của 2 là <code>v₂(k)</code>):</b> Theo Định lý cơ bản của Số học, mọi số nguyên dương <code>k ∈ {1, ..., 64}</code> đều viết duy nhất dưới dạng <code>k = 2ᵃ · m</code> với <code>a ∈ {0, 1, 2, 3, 4, 5, 6}</code> và <code>m</code> là số nguyên dương lẻ. Khi đó phần lẻ <code>m</code> chính là ước lẻ lớn nhất của <code>k</code>, tức <code>f(k) = m</code>!</p>
      <p><b>Bước 2 (Tính tổng phần lẻ <code>m</code> trên từng lớp cố định số mũ <code>a</code> và rút gọn cấp số nhân):</b></p>
      <ul>
        <li>Lớp <code>a = 0</code> (<code>m ≤ 64</code> lẻ): gồm 32 số lẻ <code>1, 3, ..., 63</code> có tổng <code>32²</code>. Lớp <code>a = 1</code> (<code>2m ≤ 64 ⇔ m ≤ 32</code> lẻ): gồm 16 số lẻ <code>1, 3, ..., 31</code> có tổng <code>16²</code>.</li>
        <li>Tương tự: lớp <code>a = 2</code> có tổng <code>8²</code>; lớp <code>a = 3</code> có tổng <code>4²</code>; lớp <code>a = 4</code> có tổng <code>2²</code>; lớp <code>a = 5</code> (<code>32m ≤ 64</code>) chỉ có <code>m = 1</code> (tổng <code>1²</code>); và lớp <code>a = 6</code> (<code>64m ≤ 64</code>) chỉ có <code>k = 64</code> với <code>m = 1</code>.</li>
        <li>Sáu số hạng <code>1 + 4 + 16 + 64 + 256 + 1024</code> lập thành cấp số nhân công bội <code>q = 4</code>:</li>
      </ul>
      <div class="math-block">S(64) = (1 + 4 + 4² + 4³ + 4⁴ + 4⁵) + 1 = ${frac('4⁶ − 1', '4 − 1')} + 1 = ${frac('4095', '3')} + 1 = 1365 + 1 = 1366</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Công thức tổng quát <code>S(2ⁿ) = ${frac('4ⁿ + 2', '3')}</code> luôn chia hết cho <code>3</code> (vì <code>4ⁿ + 2 ≡ 1ⁿ + 2 ≡ 0 (mod 3)</code>) và tại <code>n = 6</code> cho <code>${frac('4098', '3')} = <b>1366</b></code>, trùng khớp hoàn toàn với Cách 1!</p>
    `
  });

  upgradeDetailedV26('402-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>r = 36/25 = 1.44 cm</b> (nhập <b>1.44</b> hoặc <b>36/25</b>). Chứng minh bổ đề đoạn tiếp tuyến chung giữa hai đường tròn tiếp xúc ngoài bán kính <code>A, B</code> trên mặt đất bằng <code>2√(AB)</code>; cộng hai đoạn tiếp điểm <code>2√(9r) + 2√(4r) = 2√(9 × 4)</code> giải ra <code>10√r = 12 ⇒ r = 1.44 cm</code>.`,
    answerCalcHtml: `Áp dụng bổ đề khoảng cách tiếp điểm <code>d = 2√(AB)</code> trên mặt đất: <code>2√(9r) + 2√(4r) = 2√(9 × 4) ⇔ 6√r + 4√r = 12 ⇔ √r = ${frac('6', '5')} ⇒ r = ${frac('36', '25')} = <b>1.44</b></code> cm.`,
    answerVerifyHtml: `Thử lại với <code>r = 1.44 cm</code> (<code>√r = 1.2</code>): hai đoạn tiếp điểm con là <code>7.2 cm</code> và <code>4.8 cm</code>, cộng lại bằng <code>12 cm = 2√(9 × 4)</code> khớp đề gốc 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề đoạn tiếp tuyến chung ngoài <code>M₁M₂ = 2√(AB)</code> bằng hình thang vuông):</b> Trong Hình học đường tròn lớp 9, tuyệt đối không áp đặt công thức tắt mà chưa chứng minh! Xét hai đường tròn bất kỳ tâm <code>I₁</code> (bán kính <code>A</code>) và <code>I₂</code> (bán kính <code>B</code>, giả sử <code>A ≥ B</code>) nằm cùng phía bờ mặt đất <code>d</code>, tiếp xúc ngoài với nhau và tiếp xúc với <code>d</code> tại hai tiếp điểm <code>M₁, M₂</code>:</p>
      <ul>
        <li>Vì hai đường tròn tiếp xúc ngoài nên khoảng cách hai tâm bằng tổng hai bán kính: <code>I₁I₂ = A + B</code>.</li>
        <li>Theo tính chất tiếp tuyến vuông góc với bán kính tại tiếp điểm: <code>I₁M₁ ⊥ d</code> và <code>I₂M₂ ⊥ d</code> (với <code>I₁M₁ = A, I₂M₂ = B</code>), nên tứ giác <code>I₁M₁M₂I₂</code> là hình thang vuông tại <code>M₁</code> và <code>M₂</code>.</li>
        <li>Từ tâm thấp hơn <code>I₂</code>, kẻ đường thẳng <code>I₂H ⊥ I₁M₁</code> tại <code>H</code>. Tứ giác <code>HM₁M₂I₂</code> có ba góc vuông nên là hình chữ nhật, suy ra <code>I₂H = M₁M₂</code> và <code>HM₁ = I₂M₂ = B ⇒ I₁H = I₁M₁ − HM₁ = A − B</code>.</li>
        <li>Áp dụng Định lý Pythagoras trong tam giác vuông <code>△I₁HI₂</code> vuông tại <code>H</code>:</li>
      </ul>
      <div class="math-block">M₁M₂ = I₂H = √(I₁I₂² − I₁H²) = √((A + B)² − (A − B)²) = √(4AB) = 2√(AB)</div>
      <p>✅ <b>Chốt Bước 1:</b> Khoảng cách giữa hai điểm chạm đất của hai đường tròn tiếp xúc ngoài bán kính <code>A</code> và <code>B</code> luôn bằng <code>2√(AB)</code>.</p>
      <p><b>Bước 2 (Áp dụng bổ đề 3 lần cho ba cặp đường tròn tiếp xúc ngoài trên mặt đất <code>d</code>):</b> Gọi <code>T₁, T, T₂</code> lần lượt là các tiếp điểm trên mặt đất <code>d</code> của bánh xe lớn <code>(O₁; R₁ = 9)</code>, viên bi nhỏ <code>(O; r)</code> và bánh xe vừa <code>(O₂; R₂ = 4)</code>:</p>
      <ul>
        <li>Cặp <code>(O₁; 9)</code> và <code>(O; r)</code> tiếp xúc ngoài ⇒ <code>T₁T = 2√(9r) = 2 × 3√r = 6√r</code>.</li>
        <li>Cặp <code>(O; r)</code> và <code>(O₂; 4)</code> tiếp xúc ngoài ⇒ <code>TT₂ = 2√(4r) = 2 × 2√r = 4√r</code>.</li>
        <li>Cặp hai bánh xe lớn <code>(O₁; 9)</code> và <code>(O₂; 4)</code> tiếp xúc ngoài ⇒ <code>T₁T₂ = 2√(9 × 4) = 2 × 6 = 12</code> (cm).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Biểu diễn toàn bộ ba đoạn thẳng trên đường thẳng mặt đất <code>d</code> theo duy nhất một ẩn <code>√r</code>.</p>
      <p><b>Bước 3 (Thiết lập phương trình cộng đoạn thẳng và giải tìm <code>r</code>):</b> Vì viên bi nhỏ nằm lọt ở khe hở phía dưới giữa hai bánh xe lớn nên hình chiếu tiếp điểm <code>T</code> của nó trên mặt đất nằm giữa hai điểm <code>T₁</code> và <code>T₂</code>:</p>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 6√r + 4√r = 12 &nbsp;⇔&nbsp; 10√r = 12</div>
      <ul>
        <li>Chia hai vế cho <code>10</code> và rút gọn cho <code>2</code>: <code>√r = ${frac('12', '10')} = ${frac('6', '5')} = 1.2</code> (thỏa mãn <code>√r &gt; 0</code>).</li>
        <li>Bình phương cả hai vế không âm: <code>r = (${frac('6', '5')})² = ${frac('36', '25')} = 1.44</code> (cm).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bán kính viên bi nhỏ nhận giá trị duy nhất <code>r = ${frac('36', '25')} = 1.44 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tam giác nối ba tâm <code>O₁, O₂, O</code> với <code>r = 1.44</code>: tọa độ tâm <code>O₁(0, 9)</code>, <code>O₂(12, 4)</code>, <code>O(7.2, 1.44)</code> cho <code>O₁O² = 7.2² + (9 − 1.44)² = 51.84 + 57.1536 = 108.9936 = 10.44² = (9 + 1.44)²</code> ✓ và <code>O₂O² = 4.8² + (4 − 1.44)² = 23.04 + 6.5536 = 29.5936 = 5.44² = (4 + 1.44)²</code> ✓! Vậy <b><code>r = ${frac('36', '25')} = 1.44 cm</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Dẫn xuất Hệ thức Nghịch đảo Căn tổng quát của đường tròn tiếp xúc Ford):</b> Xét cấu hình tổng quát gồm hai đường tròn bán kính <code>R₁, R₂</code> tiếp xúc ngoài nhau trên cùng một phía của đường thẳng mặt đất <code>d</code>, và viên bi nhỏ bán kính <code>r</code> nằm lọt ở khe hở phía dưới tiếp xúc ngoài với cả hai bánh xe lẫn mặt đất <code>d</code>. Theo bổ đề hình thang vuông nối hai tâm, phương trình cộng độ dài ba đoạn tiếp điểm thẳng hàng trên mặt đất luôn có dạng đối xứng <code>2√(R₁r) + 2√(R₂r) = 2√(R₁R₂)</code>.</p>
      <p><b>Bước 2 (Chia hai vế cho tích căn dương <code>2√(R₁R₂r)</code> và thay số tính toán):</b> Vì cả ba bán kính <code>R₁, R₂, r</code> đều dương nên tích <code>2√R₁ · √R₂ · √r &gt; 0</code>; chia từng hạng tử ở cả hai vế cho tích này giúp tách rời hoàn toàn ba bán kính về dạng tổng nghịch đảo căn tuyến tính:</p>
      <div class="math-block">${frac('1', '√r')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')} = ${frac('1', '√9')} + ${frac('1', '√4')} = ${frac('1', '3')} + ${frac('1', '2')} = ${frac('2 + 3', '6')} = ${frac('5', '6')}</div>
      <ul>
        <li>Nghịch đảo hai phân số dương: <code>√r = ${frac('6', '5')} = 1.2</code>.</li>
        <li>Bình phương cả hai vế không âm: <code>r = (${frac('6', '5')})² = ${frac('36', '25')} = 1.44</code> (cm).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hệ thức <code>${frac('1', '√r')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')}</code> là công cụ thực chiến nhanh nhất trong các kỳ thi AMC 10 / AIME, cho thẳng đáp số phân số tối giản <b><code>36/25</code></b> (tức <b><code>1.44 cm</code></b>) trùng khớp 100% với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Định nghĩa Độ cong Descartes <code>k = ${frac('1', 'R')}</code> cho bốn vật thể đôi một tiếp xúc):</b> Theo Định lý 4 đường tròn tiếp xúc của René Descartes (1643), nếu bốn đường tròn có độ cong <code>kᵢ = ${frac('1', 'Rᵢ')}</code> đôi một tiếp xúc ngoài thì <code>(k₁ + k₂ + k₃ + k₄)² = 2(k₁² + k₂² + k₃² + k₄²)</code>. Đặc biệt, đường thẳng mặt đất <code>d</code> được xem là đường tròn có bán kính vô cực (<code>R₄ = ∞</code>) nên có độ cong bằng <code>k₄ = 0</code>!</p>
      <p><b>Bước 2 (Giải phương trình độ cong Descartes khi <code>k₄ = 0</code>):</b> Thay <code>k₄ = 0</code> vào công thức Descartes được <code>(k₁ + k₂ + k₃)² = 2(k₁² + k₂² + k₃²) ⇔ k₃² − 2(k₁ + k₂)k₃ + (k₁ − k₂)² = 0</code>, giải ra hai nghiệm độ cong:</p>
      <div class="math-block">k₃ = (k₁ + k₂) ± 2√(k₁k₂) = (√k₁ ± √k₂)² &nbsp;&nbsp;(với k₁ = ${frac('1', '9')}, &nbsp;k₂ = ${frac('1', '4')})</div>
      <ul>
        <li>Vì viên bi <code>(r)</code> nằm lọt ở khe nhỏ giữa hai bánh xe nên <code>r &lt; 4 ⇒ k₃ = ${frac('1', 'r')} &gt; ${frac('1', '4')}</code>, bắt buộc chọn dấu cộng: <code>√k₃ = √k₁ + √k₂ = ${frac('1', '3')} + ${frac('1', '2')} = ${frac('5', '6')} ⇒ k₃ = ${frac('25', '36')}</code>.</li>
        <li><i>(Ý nghĩa hình học của nghiệm dấu trừ: <code>√k₃ = ${frac('1', '2')} − ${frac('1', '3')} = ${frac('1', '6')} ⇒ R = 36 cm</code> chính là bánh xe lớn thứ tư tiếp xúc ngoài ở sườn bên phải của bánh xe <code>R₂ = 4 cm</code> — xuất hiện ngay ở Đề 3!).</i></li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nghịch đảo độ cong <code>k₃ = ${frac('25', '36')}</code> cho bán kính <code>r = ${frac('1', 'k₃')} = ${frac('36', '25')} = <b>1.44 cm</b></code>, hoàn toàn khớp với hai cách giải sơ cấp!</p>
    `
  });

  upgradeDetailedV26('402-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>144/49</b> (bán kính viên bi nhỏ là <code>r = ${frac('144', '49')} cm</code> ở dạng phân số tối giản). Áp dụng bổ đề khoảng cách hai tiếp điểm trên mặt đất <code>2√(AB)</code> cho ba cặp tiếp xúc ngoài được <code>8√r + 6√r = 24 ⇒ √r = ${frac('12', '7')} ⇒ r = ${frac('144', '49')} cm</code>.`,
    answerCalcHtml: `Cộng hai đoạn tiếp điểm trên mặt đất: <code>2√(16r) + 2√(9r) = 2√(16 × 9) ⇔ 8√r + 6√r = 24 ⇔ 14√r = 24 ⇔ √r = ${frac('12', '7')} ⇒ r = <b>144/49</b></code> cm.`,
    answerVerifyHtml: `Thử lại <code>r = ${frac('144', '49')}</code> (<code>√r = ${frac('12', '7')}</code>): hai đoạn tiếp điểm con là <code>${frac('96', '7')} cm</code> và <code>${frac('72', '7')} cm</code>, cộng lại bằng <code>${frac('168', '7')} = 24 cm = 2√(16 × 9)</code> và <code>ƯCLN(144, 49) = 1</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dựng hình thang vuông giữa hai tâm và chứng minh bổ đề khoảng cách tiếp điểm <code>2√(AB)</code>):</b> Xét hai đường tròn bất kỳ tâm <code>I₁</code> (bán kính <code>A</code>) và <code>I₂</code> (bán kính <code>B</code>, với <code>A ≥ B</code>) nằm về cùng một phía của đường thẳng mặt đất <code>d</code>, tiếp xúc ngoài với nhau và tiếp xúc với <code>d</code> tại <code>M₁, M₂</code>:</p>
      <ul>
        <li>Khoảng cách nối hai tâm tiếp xúc ngoài là <code>I₁I₂ = A + B</code>; hai bán kính tới tiếp điểm cùng vuông góc mặt đất: <code>I₁M₁ ⊥ d</code>, <code>I₂M₂ ⊥ d</code>.</li>
        <li>Kẻ <code>I₂H ⊥ I₁M₁</code> tại <code>H</code> tạo hình chữ nhật <code>HM₁M₂I₂</code>, suy ra <code>I₂H = M₁M₂</code> và cạnh góc vuông đứng của <code>△I₁HI₂</code> bằng hiệu bán kính <code>I₁H = A − B</code>.</li>
        <li>Theo Định lý Pythagoras trong tam giác vuông <code>△I₁HI₂</code>:</li>
      </ul>
      <div class="math-block">M₁M₂ = √((A + B)² − (A − B)²) = √((A² + 2AB + B²) − (A² − 2AB + B²)) = √(4AB) = 2√(AB)</div>
      <p>✅ <b>Chốt Bước 1:</b> Mọi cặp đường tròn tiếp xúc ngoài bán kính <code>A, B</code> trên mặt đất đều có hai điểm chạm đất cách nhau đúng <code>2√(AB)</code>.</p>
      <p><b>Bước 2 (Tính ba đoạn thẳng tiếp điểm trên mặt đất cho cấu hình <code>R₁ = 16, R₂ = 9</code> và <code>r</code>):</b> Gọi <code>T₁, T, T₂</code> lần lượt là tiếp điểm chạm mặt đất <code>d</code> của bánh xe lớn <code>(O₁; 16)</code>, viên bi nhỏ <code>(O; r)</code> và bánh xe vừa <code>(O₂; 9)</code>:</p>
      <ul>
        <li>Giữa bánh xe <code>R₁ = 16</code> và viên bi <code>r</code>: <code>T₁T = 2√(16r) = 2 × 4√r = 8√r</code>.</li>
        <li>Giữa viên bi <code>r</code> và bánh xe <code>R₂ = 9</code>: <code>TT₂ = 2√(9r) = 2 × 3√r = 6√r</code>.</li>
        <li>Giữa hai bánh xe lớn <code>R₁ = 16</code> và <code>R₂ = 9</code>: <code>T₁T₂ = 2√(16 × 9) = 2 × 4 × 3 = 24</code> (cm).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Ba đoạn thẳng trên đường thẳng <code>d</code> lần lượt bằng <code>8√r</code>, <code>6√r</code> và <code>24 cm</code>.</p>
      <p><b>Bước 3 (Cộng đoạn thẳng giải phương trình căn thức và kiểm tra phân số tối giản):</b> Vì viên bi nhỏ nằm lọt ở khe dưới giữa hai bánh xe (<code>r &lt; 9 &lt; 16</code>) nên điểm chạm đất <code>T</code> nằm giữa hai điểm <code>T₁</code> và <code>T₂</code>:</p>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 8√r + 6√r = 24 &nbsp;⇔&nbsp; 14√r = 24</div>
      <ul>
        <li>Chia cả hai vế cho <code>2</code>: <code>7√r = 12 ⇔ √r = ${frac('12', '7')}</code> (thỏa mãn <code>√r &gt; 0</code>).</li>
        <li>Bình phương cả hai vế dương: <code>r = (${frac('12', '7')})² = ${frac('144', '49')}</code> (cm).</li>
        <li>Kiểm tra điều kiện tối giản: tử số <code>144 = 12² = 2⁴ × 3²</code> chỉ có ước nguyên tố <code>2, 3</code>, còn mẫu số <code>49 = 7²</code> chỉ có ước nguyên tố <code>7</code> ⇒ <code>ƯCLN(144, 49) = 1</code> (phân số đã tối giản hoàn toàn!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bán kính viên bi nhỏ dưới dạng phân số tối giản là <code>r = ${frac('144', '49')} cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>√r = ${frac('12', '7')}</code> vào từng đoạn con trên mặt đất: <code>T₁T = 8 × ${frac('12', '7')} = ${frac('96', '7')} cm</code> và <code>TT₂ = 6 × ${frac('12', '7')} = ${frac('72', '7')} cm</code>; cộng lại <code>${frac('96 + 72', '7')} = ${frac('168', '7')} = 24 cm = T₁T₂</code> (khớp 100%, và <code>${frac('144', '49')} ≈ 2.94 cm &lt; 9 cm</code> hoàn toàn lọt khe dưới!). Vậy đáp số cần nhập là <b><code>144/49</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập Hệ thức Nghịch đảo Căn cho ba đường tròn cùng tiếp xúc mặt đất):</b> Từ phương trình cộng đoạn tiếp tuyến chung trên mặt đất <code>2√(R₁r) + 2√(R₂r) = 2√(R₁R₂)</code> cho viên bi nhỏ <code>r</code> nằm ở khe giữa hai bánh xe lớn <code>R₁, R₂</code>, ta chia cả hai vế cho tích căn dương <code>2√(R₁R₂r) &gt; 0</code> để đưa về công thức cộng tuyến tính:</p>
      <div class="math-block">${frac('1', '√r')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')}</div>
      <p><b>Bước 2 (Thay hai bán kính chính phương <code>R₁ = 16 cm, R₂ = 9 cm</code> và quy đồng mẫu số):</b></p>
      <ul>
        <li>Khai căn hai bán kính lớn: <code>√R₁ = √16 = 4</code> và <code>√R₂ = √9 = 3</code>.</li>
        <li>Quy đồng cộng hai phân số đơn vị với mẫu số chung <code>12</code>: <code>${frac('1', '√r')} = ${frac('1', '4')} + ${frac('1', '3')} = ${frac('3 + 4', '12')} = ${frac('7', '12')}</code>.</li>
        <li>Lấy nghịch đảo hai vế dương được <code>√r = ${frac('12', '7')}</code>, sau đó bình phương hai vế thu được <code>r = (${frac('12', '7')})² = ${frac('144', '49')}</code> (cm).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Định lý Độ cong Descartes):</b> Gán độ cong <code>k₁ = ${frac('1', '16')}, k₂ = ${frac('1', '9')}</code> và mặt đất phẳng <code>k₄ = 0</code>, công thức Descartes cho độ cong khe giữa <code>k₃ = (√k₁ + √k₂)² = (${frac('1', '4')} + ${frac('1', '3')})² = ${frac('49', '144')} ⇒ r = ${frac('1', 'k₃')} = ${frac('144', '49')}</code>. Vì <code>ƯCLN(12, 7) = 1 ⇒ ƯCLN(144, 49) = 1</code> nên đáp số tối giản <b><code>144/49</code></b> khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('402-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>R₂ = 36 cm</b> (hoặc <b>36</b>). Vì đường tròn nhỏ nhất <code>r = 4 cm</code> nằm ở khe giữa hai đường tròn lớn <code>R₁ = 9 cm</code> và <code>R₂</code>, phương trình cộng tiếp điểm <code>12 + 4√R₂ = 6√R₂</code> giải ra <code>√R₂ = 6 ⇒ R₂ = 36 cm</code>.`,
    answerCalcHtml: `Vì viên bi <code>r = 4</code> nằm ở khe giữa <code>R₁ = 9</code> và <code>R₂</code> nên <code>${frac('1', '√4')} = ${frac('1', '√9')} + ${frac('1', '√R₂')} ⇔ ${frac('1', '√R₂')} = ${frac('1', '2')} − ${frac('1', '3')} = ${frac('1', '6')} ⇒ √R₂ = 6 ⇒ <b>R₂ = 36</b></code> cm.`,
    answerVerifyHtml: `Thử lại với <code>R₁ = 9, r = 4, R₂ = 36</code>: ba đoạn tiếp điểm trên đường thẳng <code>d</code> là <code>12 cm</code>, <code>24 cm</code> và <code>36 cm</code>, thỏa mãn <code>12 + 24 = 36</code> đúng tuyệt đối.`,
    solutionHtml: `
      <p><b>Bước 1 (Nhận diện đúng cấu hình hình học của bài toán ngược tránh sập bẫy vai trò):</b> Đọc thật kỹ đề bài AMC 10 / AIME: ở đây hai bán kính cho trước <code>4 cm</code> và <code>9 cm</code> <b>không phải</b> là hai bánh xe lớn ở hai đầu, mà <code>r = 4 cm</code> là <b>đường tròn nhỏ nhất nằm ở khe giữa</b>, còn <code>R₁ = 9 cm</code> và <code>R₂</code> mới là hai đường tròn lớn ở hai bên! Nếu học sinh máy móc cộng <code>${frac('1', '2')} + ${frac('1', '3')} = ${frac('5', '6')}</code> sẽ ra lại viên bi siêu nhỏ chứ không phải bánh xe lớn <code>R₂</code>!</p>
      <ul>
        <li>Gọi <code>T₁, T, T₂</code> lần lượt là các tiếp điểm trên đường thẳng <code>d</code> của <code>(O₁; 9)</code>, <code>(O; 4)</code> và <code>(O₂; R₂)</code>.</li>
        <li>Vì <code>(O; 4)</code> nằm lọt ở khe giữa hai đường tròn kia nên trên đường thẳng <code>d</code>, điểm <code>T</code> nằm chính giữa đoạn <code>T₁T₂</code>, tức <code>T₁T + TT₂ = T₁T₂</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Xác lập đúng thứ tự thẳng hàng của ba tiếp điểm trên <code>d</code> là <code>T₁ — T — T₂</code> với <code>T₁T + TT₂ = T₁T₂</code>.</p>
      <p><b>Bước 2 (Chứng minh và áp dụng công thức đoạn tiếp tuyến chung <code>2√(AB)</code> cho từng cặp):</b> Hạ đường vuông góc từ tâm nhỏ sang bán kính vuông góc mặt đất của tâm lớn trong mỗi cặp tiếp xúc ngoài bán kính <code>(A, B)</code>, Định lý Pythagoras trên tam giác vuông có cạnh huyền <code>A + B</code> và cạnh đứng <code>|A − B|</code> cho độ dài đoạn nối hai tiếp điểm bằng <code>√((A + B)² − (A − B)²) = 2√(AB)</code>:</p>
      <ul>
        <li>Khoảng cách tiếp điểm giữa <code>(O₁; 9)</code> và <code>(O; 4)</code>: <code>T₁T = 2√(9 × 4) = 2 × 6 = 12</code> (cm).</li>
        <li>Khoảng cách tiếp điểm giữa <code>(O; 4)</code> và <code>(O₂; R₂)</code>: <code>TT₂ = 2√(4R₂) = 4√R₂</code>.</li>
        <li>Khoảng cách tiếp điểm giữa hai đường tròn lớn <code>(O₁; 9)</code> và <code>(O₂; R₂)</code>: <code>T₁T₂ = 2√(9R₂) = 6√R₂</code>.</li>
      </ul>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 12 + 4√R₂ = 6√R₂</div>
      <p>✅ <b>Chốt Bước 2:</b> Thiết lập được phương trình bậc nhất một ẩn theo đại lượng dương <code>t = √R₂ &gt; 0</code>.</p>
      <p><b>Bước 3 (Giải phương trình theo <code>t = √R₂</code> để tìm bán kính <code>R₂</code>):</b></p>
      <ul>
        <li>Chuyển <code>4√R₂</code> sang vế phải: <code>12 = 6√R₂ − 4√R₂ ⇔ 2√R₂ = 12</code>.</li>
        <li>Chia hai vế cho <code>2</code>: <code>√R₂ = 6</code> (dương, hoàn toàn hợp lệ và thỏa mãn <code>R₂ &gt; 4</code>).</li>
        <li>Bình phương hai vế dương: <code>R₂ = 6² = 36</code> (cm).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đường tròn lớn còn lại có bán kính chính xác <code>R₂ = 36 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>R₁ = 9 cm, r = 4 cm, R₂ = 36 cm</code>: kiểm tra <code>r = 4 cm</code> đúng là đường tròn nhỏ nhất trong ba đường tròn; kiểm tra các đoạn trên <code>d</code>: <code>T₁T = 2√(9 × 4) = 12 cm</code>, <code>TT₂ = 2√(4 × 36) = 24 cm</code>, <code>T₁T₂ = 2√(9 × 36) = 36 cm</code> thỏa mãn <code>12 + 24 = 36</code> ✓ (và ba khoảng cách nối tâm <code>13, 40, 45</code> thỏa bất đẳng thức tam giác <code>13 + 40 = 53 &gt; 45</code>!). Vậy <b><code>R₂ = 36 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải ngược trực tiếp từ Hệ thức Nghịch đảo Căn bằng phép trừ phân số):</b> Trong hệ thức ba đường tròn tiếp xúc mặt đất, đường tròn nhỏ nhất nằm ở khe giữa luôn đứng một mình ở vế tổng nghịch đảo căn! Ở bài toán này <code>r = 4 cm</code> là đường tròn ở khe giữa của <code>R₁ = 9 cm</code> và <code>R₂</code>, nên ta có phương trình:</p>
      <div class="math-block">${frac('1', '√r')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')} &nbsp;⇔&nbsp; ${frac('1', '√R₂')} = ${frac('1', '√r')} − ${frac('1', '√R₁')}</div>
      <p><b>Bước 2 (Thay số và quy đồng trừ hai phân số đơn vị):</b></p>
      <ul>
        <li>Thay <code>√r = √4 = 2</code> và <code>√R₁ = √9 = 3</code> vào vế phải: <code>${frac('1', '√R₂')} = ${frac('1', '2')} − ${frac('1', '3')} = ${frac('3 − 2', '6')} = ${frac('1', '6')}</code>.</li>
        <li>Lưu ý rằng hiệu <code>${frac('1', '2')} − ${frac('1', '3')} = ${frac('1', '6')} &gt; 0</code> dương chứng tỏ thật sự tồn tại đường tròn <code>R₂</code> nằm cùng phía đường thẳng <code>d</code>! (Nếu hiệu bằng <code>0</code> thì vật thể thứ ba suy biến thành đường thẳng thứ hai song song với <code>d</code>).</li>
        <li>Lấy nghịch đảo được <code>√R₂ = 6</code>, bình phương hai vế cho <code>R₂ = 6² = 36</code> (cm).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể nhận ra bộ ba <code>(36, 9, 4)</code> chính là phép phóng đồng dạng tỉ số <code>k = ${frac('25', '9')}</code> từ bộ ba Đề 1 <code>(9, 4, ${frac('36', '25')})</code> (nhân mọi bán kính của Đề 1 với <code>${frac('25', '9')}</code> biến <code>${frac('36', '25')} → 4</code>, <code>9 → 25</code>... hoặc nhân với <code>4</code> từ bộ <code>(9, ${frac('9', '4')}, 1)</code>!). Đáp số <b><code>R₂ = 36 cm</code></b> khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('402-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>p + q = 85</b> (hoặc nhập <b>85</b>, vì bán kính viên bi thế hệ hai là <code>r₂ = ${frac('36', '49')} cm</code> tối giản). Áp dụng hệ thức nghịch đảo căn cho khe hở giữa bánh xe <code>R₁ = 9</code> và viên bi thứ nhất <code>r₁ = ${frac('36', '25')}</code> được <code>${frac('1', '√r₂')} = ${frac('1', '3')} + ${frac('5', '6')} = ${frac('7', '6')} ⇒ r₂ = ${frac('36', '49')}</code>.`,
    answerCalcHtml: `Áp dụng công thức nghịch đảo căn cho bộ ba <code>(R₁, r₁, r₂)</code>: <code>${frac('1', '√r₂')} = ${frac('1', '√9')} + ${frac('1', '√(36/25)')} = ${frac('1', '3')} + ${frac('5', '6')} = ${frac('7', '6')} ⇒ r₂ = ${frac('36', '49')}</code> (tối giản) ⇒ <code>36 + 49 = <b>85</b></code>.`,
    answerVerifyHtml: `Thử lại trên mặt đất với <code>r₂ = ${frac('36', '49')}</code> (<code>√r₂ = ${frac('6', '7')}</code>): hai đoạn tiếp điểm con là <code>2√(9 · ${frac('36', '49')}) = ${frac('36', '7')}</code> và <code>2√(${frac('36', '25')} · ${frac('36', '49')}) = ${frac('72', '35')}</code>, cộng lại bằng <code>${frac('252', '35')} = ${frac('36', '5')} = 2√(9 · ${frac('36', '25')})</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích cấu hình Lưới đường tròn Ford – Apollonius thế hệ 2 và thiết lập hệ thức tiếp điểm):</b> Ở thế hệ thứ nhất, hai bánh xe <code>R₁ = 9 cm</code> và <code>R₂ = 4 cm</code> sinh ra viên bi <code>r₁ = ${frac('36', '25')} cm</code> chạm mặt đất tại <code>T₀</code>. Sang thế hệ thứ hai, viên bi siêu nhỏ <code>r₂</code> chỉ tiếp xúc với <b>bánh xe lớn <code>R₁ = 9 cm</code>, viên bi thứ nhất <code>r₁ = ${frac('36', '25')} cm</code> và mặt đất <code>d</code></b> (hoàn toàn không chạm tới bánh xe <code>R₂ = 4 cm</code> ở xa bên phải!). Gọi <code>T₁, M, T₀</code> lần lượt là điểm chạm đất của <code>(R₁)</code>, <code>(r₂)</code> và <code>(r₁)</code>:</p>
      <ul>
        <li>Vì <code>(r₂)</code> nằm lọt ở khe hẹp giữa <code>(R₁)</code> và <code>(r₁)</code> nên trên mặt đất <code>d</code>, điểm <code>M</code> nằm giữa <code>T₁</code> và <code>T₀</code>, tức <code>T₁M + MT₀ = T₁T₀</code>.</li>
        <li>Theo bổ đề khoảng cách tiếp điểm <code>2√(AB)</code> (chứng minh bằng hình thang vuông nối hai tâm):</li>
      </ul>
      <div class="math-block">2√(R₁r₂) + 2√(r₁r₂) = 2√(R₁r₁)</div>
      <p>✅ <b>Chốt Bước 1:</b> Khóa chặt bán kính thế hệ hai <code>r₂</code> vào phương trình tiếp xúc ngoài của bộ ba <code>(R₁, r₁, r₂)</code>.</p>
      <p><b>Bước 2 (Đưa về dạng cộng tuyến tính Nghịch đảo căn và tính toán phân số):</b> Chia cả hai vế của phương trình trên cho tích căn dương <code>2√(R₁r₁r₂) &gt; 0</code>, ta thu được công thức cộng nghịch đảo căn bậc hai:</p>
      <div class="math-block">${frac('1', '√r₂')} = ${frac('1', '√R₁')} + ${frac('1', '√r₁')}</div>
      <ul>
        <li>Với <code>R₁ = 9</code>: ta có <code>√R₁ = √9 = 3 ⇒ ${frac('1', '√R₁')} = ${frac('1', '3')} = ${frac('2', '6')}</code>.</li>
        <li>Với <code>r₁ = ${frac('36', '25')}</code>: ta có <code>√r₁ = ${frac('√36', '√25')} = ${frac('6', '5')} ⇒ ${frac('1', '√r₁')} = ${frac('5', '6')}</code>.</li>
        <li>Cộng hai phân số cùng mẫu số <code>6</code>: <code>${frac('1', '√r₂')} = ${frac('2', '6')} + ${frac('5', '6')} = ${frac('7', '6')}</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Nghịch đảo căn của viên bi thế hệ hai bằng đúng <code>${frac('1', '√r₂')} = ${frac('7', '6')}</code> (nhận xét đẹp: tử số <code>7 = 2 + 5</code> chính là phép cộng Farey của các căn nghịch đảo <code>${frac('2', '6')}</code> và <code>${frac('5', '6')}</code>!).</p>
      <p><b>Bước 3 (Tìm bán kính <code>r₂ = ${frac('p', 'q')}</code>, chứng minh tính tối giản và tính <code>p + q</code>):</b></p>
      <ul>
        <li>Lấy nghịch đảo hai vế dương: <code>√r₂ = ${frac('6', '7')}</code>.</li>
        <li>Bình phương cả hai vế: <code>r₂ = (${frac('6', '7')})² = ${frac('36', '49')}</code> (cm).</li>
        <li>Kiểm tra phân số tối giản: tử số <code>p = 36 = 2² × 3²</code> và mẫu số <code>q = 49 = 7²</code> không có bất kỳ ước nguyên tố chung nào nên <code>ƯCLN(36, 49) = 1</code>. Do đó <code>p = 36, q = 49</code> và tổng <code>p + q = 36 + 49 = 85</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phân số tối giản của bán kính là <code>${frac('36', '49')}</code>, cho tổng tử và mẫu bằng <code>85</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra độ dài các đoạn trên mặt đất: <code>T₁M = 2√(9 × ${frac('36', '49')}) = ${frac('36', '7')} cm</code>, <code>MT₀ = 2√(${frac('36', '25')} × ${frac('36', '49')}) = ${frac('72', '35')} cm</code>; tổng <code>${frac('180 + 72', '35')} = ${frac('252', '35')} = ${frac('36', '5')} cm = 2√(9 × ${frac('36', '25')}) = T₁T₀</code> khớp tuyệt đối! Đồng thời kiểm tra không chồng lấn với bánh xe <code>R₂ = 4</code> (tâm ở <code>(12, 4)</code>): tâm của <code>r₂</code> ở <code>(${frac('36', '7')}, ${frac('36', '49')}) ≈ (5.14, 0.73)</code> cách tâm <code>R₂</code> một khoảng <code>≈ 7.60 cm &gt; 4 + 0.73 = 4.73 cm</code> (nằm tách biệt hoàn toàn!). Vậy <b><code>p + q = 85</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải trực tiếp phương trình cộng độ dài trên trục mặt đất không qua phép chia nghịch đảo):</b> Đặt tiếp điểm chạm đất của bánh xe <code>R₁ = 9</code> tại gốc <code>x₁ = 0</code>. Khi đó tiếp điểm của viên bi thế hệ nhất <code>r₁ = ${frac('36', '25')}</code> nằm tại hoành độ <code>x₀ = 2√(9 × ${frac('36', '25')}) = 2 × 3 × ${frac('6', '5')} = ${frac('36', '5')}</code> (cm), còn tiếp điểm <code>x₂</code> của viên bi thế hệ hai <code>r₂</code> nằm trong khoảng <code>(0, ${frac('36', '5')})</code>.</p>
      <p><b>Bước 2 (Biểu diễn hai khoảng cách con theo <code>t = √r₂</code> và giải phương trình bậc nhất):</b></p>
      <ul>
        <li>Đoạn từ tiếp điểm <code>R₁</code> tới <code>r₂</code>: <code>x₂ − 0 = 2√(9r₂) = 6t</code>.</li>
        <li>Đoạn từ tiếp điểm <code>r₂</code> tới <code>r₁</code>: <code>${frac('36', '5')} − x₂ = 2√(${frac('36', '25')}r₂) = 2 × ${frac('6', '5')}t = ${frac('12', '5')}t</code>.</li>
      </ul>
      <div class="math-block">6t + ${frac('12', '5')}t = ${frac('36', '5')} &nbsp;⇔&nbsp; ${frac('42', '5')}t = ${frac('36', '5')} &nbsp;⇔&nbsp; t = ${frac('36', '42')} = ${frac('6', '7')} &nbsp;⇒&nbsp; r₂ = t² = ${frac('36', '49')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng quy luật Cây Stern–Brocot / Đường tròn Ford):</b> Trong lý thuyết đường tròn Ford, nếu gán cho <code>R₁ = 9 = ${frac('36', '2²')}</code> phân số <code>${frac('a₁', 'b₁')} = ${frac('0', '2')}</code> và cho <code>R₂ = 4 = ${frac('36', '3²')}</code> phân số <code>${frac('1', '3')}</code> thì <code>r₁</code> ứng với tổng trung gian <code>${frac('0 + 1', '2 + 3')} = ${frac('1', '5')}</code> (bán kính <code>${frac('36', '5²')} = ${frac('36', '25')}</code>), và thế hệ tiếp theo giữa <code>R₁</code> với <code>r₁</code> có mẫu số <code>2 + 5 = 7</code> cho bán kính <code>${frac('36', '7²')} = ${frac('36', '49')}</code> tối giản ⇒ <code>p + q = 36 + 49 = <b>85</b></code>!</p>
    `
  });

  upgradeDetailedV26('407-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>k = 32</b> (diện tích phần tô đậm luôn bất biến bằng <b>32π</b> với mọi cấu hình hợp lệ). Hạ vuông góc từ hai tâm lên dây tiếp tuyến <code>CD = 16</code> chứng minh <code>OM = r</code>, theo Pythagoras <code>R² − r² = 8² = 64 ⇒ S = 32π</code>.`,
    answerCalcHtml: `Hạ <code>OM ⊥ CD</code> (<code>MC = 8</code>) và bán kính tiếp điểm <code>IT ⊥ CD</code>. Vì <code>CD ∥ AB</code> nên <code>OM = r</code>; Pythagoras cho <code>R² − r² = 64 ⇒ S = 32π ⇒ <b>k = 32</b></code>.`,
    answerVerifyHtml: `Thử lại với hai cấu hình cụ thể: khi <code>R = 10</code> đồng tâm thì <code>r = 6 ⇒ S = ${frac('1', '2')}π(100 − 36) = 32π</code>; khi suy biến <code>r → 0</code> thì <code>R = 8 ⇒ S = 32π</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Kẻ đường vuông góc từ hai tâm tới dây tiếp tuyến <code>CD</code> để khai thác tính chất đối xứng và tiếp xúc):</b> Thoạt nhìn đề thi AMC 10A năm 2025 chỉ cho duy nhất một con số <code>CD = 16</code> mà không cho bán kính lớn <code>R</code>, bán kính khoét <code>r</code> hay vị trí tâm của nửa đường tròn khoét! Gọi <code>O</code> (bán kính <code>R &gt; 8</code>) là tâm nửa đường tròn lớn đường kính <code>AB</code>, và gọi <code>I</code> (bán kính <code>r</code>) là tâm nửa đường tròn nhỏ nằm trên đoạn <code>AB</code>:</p>
      <ul>
        <li>Từ tâm lớn <code>O</code>, hạ <code>OM ⊥ CD</code> tại <code>M</code>. Theo định lý đường kính vuông góc với dây cung thì đi qua trung điểm của dây ấy, <code>M</code> là trung điểm của <code>CD = 16</code> nên <code>MC = MD = ${frac('16', '2')} = 8</code>.</li>
        <li>Gọi <code>T</code> là tiếp điểm của dây cung <code>CD</code> với nửa đường tròn nhỏ <code>(I; r)</code>. Theo tính chất tiếp tuyến của đường tròn, bán kính nối tới tiếp điểm vuông góc với tiếp tuyến: <code>IT ⊥ CD</code> và <code>IT = r</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Dựng được hai đoạn vuông góc với dây <code>CD</code> là <code>OM</code> (với <code>MC = 8</code>) và <code>IT = r</code>.</p>
      <p><b>Bước 2 (Chứng minh đẳng thức khoảng cách song song <code>OM = r</code> và tính bất biến <code>R² − r²</code>):</b> Ta nối kết hai đoạn vuông góc vừa dựng nhờ giả thiết <code>CD ∥ AB</code>:</p>
      <ul>
        <li>Vì cả hai tâm <code>O</code> và <code>I</code> đều nằm trên đường thẳng <code>AB</code>, mà <code>CD ∥ AB</code> đồng thời <code>OM ⊥ CD</code> và <code>IT ⊥ CD</code>, nên <code>OM</code> và <code>IT</code> cùng bằng khoảng cách giữa hai đường thẳng song song <code>AB</code> và <code>CD</code> ⇒ <b><code>OM = IT = r</code></b>!</li>
        <li>Xét tam giác vuông <code>△OMC</code> vuông tại <code>M</code> có cạnh huyền là bán kính lớn <code>OC = R</code> và hai cạnh góc vuông là <code>OM = r</code>, <code>MC = 8</code>. Áp dụng Định lý Pythagoras:</li>
      </ul>
      <div class="math-block">OM² + MC² = OC² &nbsp;⇔&nbsp; r² + 8² = R² &nbsp;⇔&nbsp; R² − r² = 64</div>
      <ul>
        <li><i>Kiểm tra điều kiện tiếp điểm <code>T</code> nằm thực sự trên đoạn dây <code>CD</code>:</i> Để nửa đường tròn nhỏ nằm trọn trong nửa đường tròn lớn, khoảng cách hai tâm phải thỏa <code>OI ≤ R − r = ${frac('R² − r²', 'R + r')} = ${frac('64', 'R + r')} &lt; ${frac('64', '8')} = 8 = MC</code>. Vì <code>MT = OI &lt; MC</code> nên tiếp điểm <code>T</code> luôn nằm hẳn bên trong dây cung <code>CD</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Bất kể <code>R, r</code> và vị trí tâm <code>I</code> thay đổi thế nào trong miền hợp lệ, hiệu bình phương hai bán kính luôn khóa cứng ở hằng số <code>R² − r² = 64</code>.</p>
      <p><b>Bước 3 (Tính diện tích miền còn lại và xác định hệ số nguyên <code>k</code>):</b> Vì nửa hình tròn nhỏ <code>(I; r)</code> nằm trọn bên trong nửa hình tròn lớn <code>(O; R)</code>, diện tích phần hình tô đậm còn lại bằng hiệu diện tích của hai nửa hình tròn:</p>
      <div class="math-block">S = ${frac('1', '2')}πR² − ${frac('1', '2')}πr² = ${frac('1', '2')}π(R² − r²) = ${frac('1', '2')}π × 64 = 32π &nbsp;⇒&nbsp; k = 32</div>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích phần còn lại luôn bằng <code>32π</code>, ứng với <code>k = 32</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng cặp bán kính số nguyên cụ thể &amp; Kết luận):</b> Chọn cấu hình Pythagoras quen thuộc <code>R = 10</code> và đặt tâm trùng nhau <code>I ≡ O</code>: khi đó dây <code>CD = 16</code> cách tâm <code>OM = √(10² − 8²) = 6 = r</code> (tiếp xúc đúng nửa đường tròn khoét bán kính <code>6</code>!), diện tích còn lại là <code>${frac('1', '2')}π(10² − 6²) = ${frac('1', '2')}π × 64 = 32π</code> (khớp 100%!). Vậy giá trị nguyên cần tìm là <b><code>k = 32</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tư duy Bất biến Hình học &amp; Chiến thuật Suy biến biên trong kỳ thi trắc nghiệm AMC 10):</b> Trong một bài toán có dữ kiện "thiếu bậc tự do" (chỉ cho <code>CD = 16</code> mà không cố định <code>R</code> hay <code>r</code>) nhưng vẫn hỏi một giá trị duy nhất <code>k</code>, đại lượng diện tích <code>S</code> bắt buộc là một bất biến độc lập với bán kính khoét <code>r</code>.</p>
      <p><b>Bước 2 (Cho bán kính nửa đường tròn khoét co dần về giới hạn suy biến <code>r → 0</code>):</b></p>
      <ul>
        <li>Khi thu nhỏ bán kính khoét <code>r → 0</code>, khoảng cách từ dây tiếp tuyến <code>CD</code> xuống đường kính <code>AB</code> cũng tiến về <code>0</code>.</li>
        <li>Tại giới hạn <code>r = 0</code>, nửa đường tròn bị khoét co lại thành một điểm duy nhất không tốn diện tích, còn dây cung <code>CD = 16</code> hạ xuống trùng khít với đường kính <code>AB = 2R</code>, suy ra <code>2R = 16 ⇒ R = 8</code>!</li>
      </ul>
      <div class="math-block">S = ${frac('1', '2')}πR² − ${frac('1', '2')}πr² = ${frac('1', '2')}π × 8² − 0 = 32π &nbsp;⇒&nbsp; k = 32</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo với trường hợp lệch tâm tối đa):</b> Ngược lại, thử ở một cấu hình không suy biến lệch tâm tối đa với <code>R = 17</code>: khi đó <code>r = √(17² − 8²) = √225 = 15</code> (tâm <code>I</code> có thể dịch sang phải tới <code>OI = 17 − 15 = 2 &lt; 8</code>), diện tích vẫn bằng <code>${frac('1', '2')}π(289 − 225) = 32π</code>, khẳng định <b><code>k = 32</code></b> đúng 100%!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tịnh tiến đồng tâm bảo toàn diện tích và lấy đối xứng gương qua đường kính <code>AB</code>):</b> Vì khoảng cách từ đường thẳng <code>AB</code> tới dây song song <code>CD</code> luôn không đổi bằng <code>r = OM</code>, việc trượt ngang tâm <code>I</code> dọc trên đoạn <code>AB</code> (trong phạm vi <code>OI ≤ R − r</code>) giữ nguyên cả <code>R</code> lẫn <code>r</code> nên giữ nguyên hoàn toàn diện tích <code>S</code>. Đặt <code>I ≡ O</code> rồi lật đối xứng toàn bộ nửa hình tròn qua trục <code>AB</code>, ta thu được hình vành khăn (chiếc nhẫn đồng tâm) tạo bởi <code>(O; R)</code> và <code>(O; r)</code> có diện tích bằng <code>2S</code>.</p>
      <p><b>Bước 2 (Áp dụng Phương tích của trung điểm tiếp xúc <code>M</code> trong đường tròn lớn <code>(O; R)</code>):</b></p>
      <ul>
        <li>Khi <code>I ≡ O</code>, tiếp điểm <code>T</code> trùng với trung điểm <code>M</code> của dây <code>CD = 16</code> (<code>MC = MD = 8</code>).</li>
        <li>Kẻ đường kính <code>PQ</code> của đường tròn lớn <code>(O; R)</code> đi qua <code>M</code>: điểm <code>M</code> cách tâm <code>O</code> một đoạn <code>OM = r</code> nên chia đường kính <code>PQ</code> thành hai đoạn <code>MP = R − r</code> và <code>MQ = R + r</code>.</li>
        <li>Theo định lý hai dây cung <code>CD</code> và <code>PQ</code> cắt nhau tại <code>M</code> trong <code>(O; R)</code>:</li>
      </ul>
      <div class="math-block">MP · MQ = MC · MD &nbsp;⇔&nbsp; (R − r)(R + r) = 8 × 8 = 64 &nbsp;⇒&nbsp; R² − r² = 64</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Diện tích cả vành khăn tròn là <code>2S = π(R² − r²) = 64π</code>, chia đôi lấy nửa trên trục <code>AB</code> được ngay <code>S = 32π ⇒ <b>k = 32</b></code>, khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('407-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>k = 325</b> (diện tích hình tròn <code>(S)</code> bằng <b>325π cm²</b>). Từ diện tích <code>625π</code> suy ra <code>OA = 25 cm</code>; hạ vuông góc tới trung điểm <code>M</code> của dây <code>AB = 30 cm</code> được <code>OM = 20 cm ⇒ SM = 10 cm</code> và <code>r² = 10² + 15² = 325</code>.`,
    answerCalcHtml: `Từ <code>OA = 25, AM = 15</code> suy ra <code>OM = √(25² − 15²) = 20 cm</code>. Vì <code>S</code> thuộc đoạn <code>OM</code> và <code>OS = 10</code> nên <code>SM = 10 cm ⇒ r² = 10² + 15² = <b>325</b></code>.`,
    answerVerifyHtml: `Kiểm chứng với <code>R = 25, r = √325 ≈ 18.03</code> và <code>OS = 10</code>: thỏa mãn điều kiện cắt nhau <code>R − r &lt; OS &lt; R + r</code> và độ dài dây chung <code>2√(325 − 100) = 30 cm</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính bán kính <code>OA = R</code> và khoảng cách <code>OM</code> từ tâm <code>O</code> tới dây cung chung <code>AB</code>):</b> Trong bài toán hai đường tròn cắt nhau tại <code>A</code> và <code>B</code>, trục đối xứng nối hai tâm luôn vuông góc với dây cung chung <code>AB</code> tại trung điểm <code>M</code> của nó. Ta khai thác dữ kiện của đường tròn thứ nhất <code>(O; R)</code>:</p>
      <ul>
        <li>Đường tròn <code>(O)</code> có diện tích <code>πR² = 625π cm² ⇒ R² = 625 ⇒ OA = R = 25 cm</code> (vì <code>R &gt; 0</code>).</li>
        <li>Vì <code>M</code> là trung điểm của dây cung <code>AB = 30 cm</code> nên <code>AM = MB = ${frac('30', '2')} = 15 cm</code> và <code>OM ⊥ AB</code> tại <code>M</code>.</li>
        <li>Áp dụng Định lý Pythagoras trong tam giác vuông <code>△OMA</code> vuông tại <code>M</code>:</li>
      </ul>
      <div class="math-block">OM = √(OA² − AM²) = √(25² − 15²) = √(625 − 225) = √400 = 20 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 1:</b> Tam giác vuông <code>△OMA</code> có ba cạnh <code>(15, 20, 25)</code> và khoảng cách từ tâm <code>O</code> tới dây <code>AB</code> bằng <code>OM = 20 cm</code>.</p>
      <p><b>Bước 2 (Xác định vị trí chính xác của tâm <code>S</code> trên đoạn <code>OM</code> và tránh bẫy nhận nhầm bán kính):</b> Đọc kỹ giả thiết của đề MATHCOUNTS State Sprint: tâm <code>S</code> nằm <b>trên đoạn thẳng <code>OM</code></b> và cách tâm <code>O</code> đúng <code>10 cm</code>:</p>
      <ul>
        <li>Vì <code>S</code> thuộc đoạn <code>OM = 20 cm</code> và <code>OS = 10 cm &lt; 20 cm</code>, nên điểm <code>S</code> nằm chính giữa <code>O</code> và <code>M</code>!</li>
        <li>Từ đó tính được khoảng cách từ tâm <code>S</code> tới dây cung chung <code>AB</code>: <code>SM = OM − OS = 20 − 10 = 10 cm</code>.</li>
        <li><i>Cảnh báo bẫy sai lầm:</i> Rất nhiều thí sinh nhầm tưởng <code>OS = 10 cm</code> hoặc <code>SM = 10 cm</code> là bán kính của <code>(S)</code>! Không phải: đường tròn <code>(S)</code> cắt <code>(O)</code> tại <code>A</code> và <code>B</code> nghĩa là <code>A, B</code> nằm trên đường tròn <code>(S)</code>, nên bán kính thực sự của <code>(S)</code> phải là đoạn nối tâm tới giao điểm: <b><code>r = SA = SB</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Khoảng cách vuông góc từ tâm <code>S</code> tới trung điểm <code>M</code> của dây <code>AB</code> là <code>SM = 10 cm</code>.</p>
      <p><b>Bước 3 (Áp dụng Định lý Pythagoras trong <code>△SMA</code> để tính <code>r²</code> và diện tích hình tròn <code>(S)</code>):</b> Vì <code>S</code> nằm trên đoạn <code>OM</code> mà <code>OM ⊥ AB</code> tại <code>M</code>, nên <code>SM ⊥ AB</code> tại <code>M</code>, tức tam giác <code>△SMA</code> vuông tại <code>M</code> với hai cạnh góc vuông <code>SM = 10 cm</code> và <code>AM = 15 cm</code>:</p>
      <div class="math-block">r² = SA² = SM² + AM² = 10² + 15² = 100 + 225 = 325 &nbsp;⇒&nbsp; S<sub>hình tròn (S)</sub> = πr² = 325π &nbsp;(cm²)</div>
      <p>✅ <b>Chốt Bước 3:</b> Không cần khai căn xấp xỉ <code>r = 5√13</code>, ta có thẳng <code>r² = 325</code> nên diện tích là <code>325π cm²</code>, ứng với <code>k = 325</code>.</p>
      <p><b>Bước 4 (Thử lại điều kiện giao cắt hình học vào đề gốc &amp; Kết luận):</b> Với <code>R = 25 cm</code>, <code>r = √325 = 5√13 ≈ 18.028 cm</code> và khoảng cách tâm <code>OS = 10 cm</code>, bất đẳng thức hai đường tròn cắt nhau <code>|R − r| ≈ 6.972 &lt; 10 &lt; 43.028 ≈ R + r</code> thỏa mãn tuyệt đối, và dây cung chung của <code>(S)</code> cách tâm <code>10 cm</code> có độ dài <code>2√(325 − 100) = 2 × 15 = 30 cm</code> khớp 100%. Vậy <b><code>k = 325</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Nhận diện <code>S</code> là trung điểm cạnh góc vuông <code>OM</code> và dùng Công thức Đường trung tuyến):</b> Từ <code>πR² = 625π ⇒ OA = 25 cm</code> và nửa dây chung <code>AM = 15 cm</code>, tam giác vuông <code>△OAM</code> vuông tại <code>M</code> có cạnh góc vuông <code>OM = √(25² − 15²) = 20 cm</code>. Vì điểm <code>S</code> thuộc đoạn <code>OM = 20 cm</code> và <code>OS = 10 cm = ${frac('OM', '2')}</code>, nên <code>S</code> chính là <b>trung điểm của cạnh <code>OM</code></b>!</p>
      <p><b>Bước 2 (Tính bình phương bán kính <code>SA²</code> bằng định lý đường trung tuyến trong <code>△OAM</code>):</b> Trong tam giác <code>△OAM</code>, đoạn thẳng nối đỉnh <code>A</code> tới trung điểm <code>S</code> của cạnh đối diện <code>OM</code> là đường trung tuyến ứng với cạnh <code>OM</code>:</p>
      <div class="math-block">r² = SA² = ${frac('2 · OA² + 2 · AM² − OM²', '4')} = ${frac('2 × 625 + 2 × 225 − 400', '4')} = ${frac('1300', '4')} = 325</div>
      <ul>
        <li>Bạn cũng có thể kiểm chứng bằng tọa độ Descartes đặt <code>M(0, 0)</code>, <code>A(0, 15)</code>, <code>O(−20, 0)</code> thì tâm <code>S(−10, 0)</code> cho <code>r² = SA² = (−10 − 0)² + (0 − 15)² = 100 + 225 = 325</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhân <code>r² = 325</code> với <code>π</code> thu được diện tích hình tròn <code>(S)</code> bằng <code>325π cm²</code>, đối chiếu với dạng <code>k · π cm²</code> khẳng định <b><code>k = 325</code></b> khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('407-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>R = 10 cm</b> (hoặc <b>10</b>). Kẻ đường thẳng qua tâm <code>O</code> vuông góc với hai dây song song <code>AB = 16 cm, CD = 12 cm</code> tại trung điểm <code>H, K</code>; vì cùng phía tâm nên <code>OK = OH + 2</code>, giải Pythagoras tìm được <code>R = 10 cm</code>.`,
    answerCalcHtml: `Đặt <code>OH = x ⇒ OK = x + 2</code> (với <code>AH = 8, CK = 6</code>). Theo Pythagoras: <code>x² + 8² = (x + 2)² + 6² ⇒ 4x = 24 ⇒ x = 6 ⇒ R = <b>10</b></code> cm.`,
    answerVerifyHtml: `Thử lại với <code>R = 10 cm</code>: dây <code>16 cm</code> cách tâm <code>6 cm</code>, dây <code>12 cm</code> cùng phía cách tâm <code>8 cm</code>, khoảng cách giữa hai dây đúng bằng <code>8 − 6 = 2 cm</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dựng đường vuông góc chung qua tâm <code>O</code> chia đôi cả hai dây cung song song):</b> Trong mọi bài toán về hai dây cung song song của đường tròn, đường phụ chuẩn mực đầu tiên luôn là đường thẳng đi qua tâm <code>O</code> và vuông góc với hai dây ấy:</p>
      <ul>
        <li>Từ tâm <code>O</code>, hạ <code>OH ⊥ AB</code> tại <code>H</code>. Vì giả thiết cho <code>AB ∥ CD</code> nên đường thẳng <code>OH</code> cũng vuông góc với dây <code>CD</code> tại điểm <code>K</code>.</li>
        <li>Theo định lý đường kính vuông góc với một dây cung thì đi qua trung điểm của dây ấy, <code>H</code> là trung điểm của <code>AB = 16 cm</code> và <code>K</code> là trung điểm của <code>CD = 12 cm</code>:</li>
      </ul>
      <div class="math-block">AH = HB = ${frac('16', '2')} = 8 &nbsp;(cm) &nbsp;&nbsp;và&nbsp;&nbsp; CK = KD = ${frac('12', '2')} = 6 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 1:</b> Kẻ được trục vuông góc chung <code>O – H – K</code> với hai nửa dây cung <code>AH = 8 cm</code> và <code>CK = 6 cm</code>.</p>
      <p><b>Bước 2 (Xác định đúng thứ tự thẳng hàng của <code>O, H, K</code> và thiết lập phương trình Pythagoras):</b> Đề bài nhấn mạnh hai dây <code>AB</code> và <code>CD</code> nằm về <b>cùng một phía</b> đối với tâm <code>O</code> (nếu nằm khác phía tâm <code>O</code> thì <code>O</code> sẽ nằm giữa <code>H</code> và <code>K</code>!):</p>
      <ul>
        <li>Vì hai dây nằm cùng một phía đối với tâm <code>O</code> nên hai chân đường vuông góc <code>H</code> và <code>K</code> cùng nằm trên một tia gốc <code>O</code>.</li>
        <li>Theo định lý liên hệ giữa dây và khoảng cách từ tâm đến dây: trong một đường tròn, dây nào lớn hơn thì gần tâm hơn. Vì <code>AB = 16 cm &gt; 12 cm = CD</code> nên <code>OH &lt; OK</code>, chứng tỏ điểm <code>H</code> nằm giữa <code>O</code> và <code>K</code>!</li>
        <li>Do khoảng cách giữa hai dây song song là <code>HK = 2 cm</code>, đặt <code>OH = x &gt; 0</code> (cm) thì <code>OK = OH + HK = x + 2</code> (cm). Áp dụng Định lý Pythagoras cho hai tam giác vuông <code>△OHA</code> và <code>△OKC</code> có cùng cạnh huyền <code>OA = OC = R</code>:</li>
      </ul>
      <div class="math-block">OH² + AH² = R² = OK² + CK² &nbsp;⇔&nbsp; x² + 8² = (x + 2)² + 6²</div>
      <p>✅ <b>Chốt Bước 2:</b> Ghép hai biểu thức của <code>R²</code> thu được phương trình đại số một ẩn <code>x² + 64 = (x + 2)² + 36</code>.</p>
      <p><b>Bước 3 (Giải phương trình tìm khoảng cách <code>x</code> và tính bán kính <code>R</code>):</b></p>
      <ul>
        <li>Khai triển bình phương ở vế phải: <code>x² + 64 = (x² + 4x + 4) + 36 ⇔ x² + 64 = x² + 4x + 40</code>.</li>
        <li>Trừ <code>x²</code> ở cả hai vế, phương trình bậc hai tự triệt tiêu về bậc nhất: <code>64 = 4x + 40 ⇔ 4x = 24 ⇔ x = 6</code> (cm, thỏa mãn <code>x &gt; 0</code>).</li>
        <li>Thay <code>x = 6</code> ngược trở lại biểu thức của <code>R²</code>: <code>R² = x² + 8² = 6² + 8² = 36 + 64 = 100 ⇒ R = √100 = 10</code> (cm).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Khoảng cách tới hai dây là <code>OH = 6 cm, OK = 8 cm</code> và bán kính đường tròn là <code>R = 10 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>R = 10 cm</code>: kiểm tra trong <code>△OHA</code> có <code>6² + 8² = 100 = 10²</code> ✓; kiểm tra trong <code>△OKC</code> có <code>8² + 6² = 100 = 10²</code> ✓; hai dây cùng phía tâm cách nhau <code>OK − OH = 8 − 6 = 2 cm</code> ✓. Vậy bán kính cần tìm là <b><code>R = 10 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biểu diễn trực tiếp phương trình khoảng cách theo ẩn bán kính <code>R</code>):</b> Để trong đường tròn <code>(O; R)</code> tồn tại dây cung dài <code>AB = 16 cm</code>, đường kính phải lớn hơn hoặc bằng dây cung, tức <code>2R ≥ 16 ⇔ R ≥ 8 cm</code>. Khi đó khoảng cách từ tâm <code>O</code> tới dây ngắn <code>CD = 12</code> (nửa dây bằng <code>6</code>) là <code>OK = √(R² − 36)</code>, và tới dây dài <code>AB = 16</code> (nửa dây bằng <code>8</code>) là <code>OH = √(R² − 64)</code>. Vì hai dây nằm cùng phía đối với tâm <code>O</code> nên hiệu hai khoảng cách bằng <code>2 cm</code>:</p>
      <div class="math-block">g(R) = √(R² − 36) − √(R² − 64) = 2 &nbsp;&nbsp;(với R ≥ 8)</div>
      <p><b>Bước 2 (Trục căn thức bằng lượng liên hợp để chứng minh tính đơn điệu và tìm nghiệm duy nhất):</b></p>
      <ul>
        <li>Nhân và chia vế trái với tổng liên hợp dương <code>√(R² − 36) + √(R² − 64)</code>: <code>g(R) = ${frac('(R² − 36) − (R² − 64)', '√(R² − 36) + √(R² − 64)')} = ${frac('28', '√(R² − 36) + √(R² − 64)')}</code>.</li>
        <li>Từ <code>g(R) = 2</code> suy ra tổng hai căn bằng <code>√(R² − 36) + √(R² − 64) = ${frac('28', '2')} = 14</code>!</li>
        <li>Cộng với phương trình gốc <code>√(R² − 36) − √(R² − 64) = 2</code> vế theo vế: <code>2√(R² − 36) = 16 ⇒ √(R² − 36) = 8 ⇒ R² − 36 = 64 ⇒ R² = 100 ⇒ R = 10</code> (cm).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách cộng – trừ cặp phương trình liên hợp khử căn cực kỳ thanh thoát (không cần đặt ẩn phụ <code>x</code>),同时 cho thấy khi <code>R</code> tăng trên <code>[8, +∞)</code> thì mẫu số tăng nghiêm ngặt nên <code>g(R)</code> nghịch biến nghiêm ngặt, khẳng định <b><code>R = 10 cm</code></b> là nghiệm duy nhất!</p>
    `
  });

  upgradeDetailedV26('407-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>k = 10</b> (diện tích miền lưỡi liềm Arbelos bằng <b>10π cm²</b>). Từ các đường kính <code>14, 10, 4</code> suy ra ba bán kính <code>R = 7, r₁ = 5, r₂ = 2</code>; trừ diện tích ba nửa hình tròn được <code>${frac('1', '2')}π(49 − 25 − 4) = 10π cm²</code>.`,
    answerCalcHtml: `Tính ba bán kính: <code>R = ${frac('14', '2')} = 7 cm</code>, <code>r₁ = ${frac('10', '2')} = 5 cm</code>, <code>r₂ = ${frac('4', '2')} = 2 cm</code>. Diện tích Arbelos bằng <code>${frac('1', '2')}π(7² − 5² − 2²) = ${frac('1', '2')}π(20) = 10π cm² ⇒ <b>k = 10</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng Định lý Archimedes <code>S = πr₁r₂ = ${frac('π · CD²', '4')}</code>: tích bán kính cho <code>π × 5 × 2 = 10π cm²</code>, và đường cao <code>CD² = 10 × 4 = 40 ⇒ ${frac('40π', '4')} = 10π cm²</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra cấu hình điểm chia trên đường kính và xác định ba bán kính):</b> Miền hình lưỡi liềm "Con dao thợ giày" (<i>Arbelos</i>) do nhà bác học Archimedes nghiên cứu cách đây hơn 2200 năm được tạo bởi ba nửa đường tròn dựng về cùng một phía của đường thẳng <code>AB</code>:</p>
      <ul>
        <li>Kiểm tra vị trí điểm <code>C</code>: vì <code>AC + CB = 10 + 4 = 14 cm = AB</code> nên điểm <code>C</code> nằm chính xác trên đoạn thẳng <code>AB</code>, hai nửa đường tròn nhỏ đường kính <code>AC</code> và <code>CB</code> tiếp xúc ngoài với nhau tại <code>C</code> (không giao chồng lên nhau) và nằm trọn bên trong nửa đường tròn lớn đường kính <code>AB</code>.</li>
        <li>Chia đôi mỗi đường kính để xác định bán kính của cả ba nửa đường tròn:</li>
      </ul>
      <div class="math-block">R = ${frac('AB', '2')} = ${frac('14', '2')} = 7 &nbsp;(cm), &nbsp;&nbsp;r₁ = ${frac('AC', '2')} = ${frac('10', '2')} = 5 &nbsp;(cm), &nbsp;&nbsp;r₂ = ${frac('CB', '2')} = ${frac('4', '2')} = 2 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 1:</b> Ba nửa hình tròn có bán kính lần lượt là <code>R = 7 cm</code>, <code>r₁ = 5 cm</code> và <code>r₂ = 2 cm</code> (thỏa mãn <code>R = r₁ + r₂</code>).</p>
      <p><b>Bước 2 (Thiết lập công thức hiệu diện tích của miền Arbelos từ diện tích nửa hình tròn):</b> Nhớ lại diện tích của một hình tròn đầy đủ bán kính <code>r</code> là <code>πr²</code>, do đó diện tích của <b>một nửa hình tròn</b> bán kính <code>r</code> bằng <code>${frac('1', '2')}πr²</code> (cẩn thận tránh bẫy quên hệ số <code>${frac('1', '2')}</code>!):</p>
      <ul>
        <li>Diện tích nửa hình tròn lớn đường kính <code>AB</code> là: <code>S₀ = ${frac('1', '2')}πR²</code>.</li>
        <li>Diện tích hai nửa hình tròn nhỏ bị khoét bỏ là: <code>S₁ = ${frac('1', '2')}πr₁²</code> và <code>S₂ = ${frac('1', '2')}πr₂²</code>.</li>
        <li>Đặt nhân tử chung <code>${frac('1', '2')}π</code> ra ngoài khi lấy <code>S₀ − S₁ − S₂</code>:</li>
      </ul>
      <div class="math-block">S<sub>Arbelos</sub> = ${frac('1', '2')}πR² − ${frac('1', '2')}πr₁² − ${frac('1', '2')}πr₂² = ${frac('1', '2')}π(R² − r₁² − r₂²)</div>
      <p>✅ <b>Chốt Bước 2:</b> Diện tích miền Arbelos thu gọn về biểu thức <code>${frac('1', '2')}π(R² − r₁² − r₂²)</code>.</p>
      <p><b>Bước 3 (Thay số cụ thể tính từng bình phương và rút gọn công thức tổng quát <code>πr₁r₂</code>):</b></p>
      <ul>
        <li>Thay <code>R = 7, r₁ = 5, r₂ = 2</code> vào ngoặc: <code>7² − 5² − 2² = 49 − 25 − 4 = 24 − 4 = 20</code>.</li>
        <li>Nhân với <code>${frac('1', '2')}π</code>: <code>S<sub>Arbelos</sub> = ${frac('1', '2')}π × 20 = 10π</code> (cm²).</li>
        <li><i>Chứng minh đồng nhất thức tổng quát:</i> Vì <code>R = r₁ + r₂</code> nên với mọi kích thước, <code>(r₁ + r₂)² − r₁² − r₂² = (r₁² + 2r₁r₂ + r₂²) − r₁² − r₂² = 2r₁r₂</code>, chia đôi luôn cho công thức vàng <b><code>S<sub>Arbelos</sub> = π · r₁ · r₂</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích miền Arbelos bằng <code>10π cm²</code>, đối chiếu với <code>k · π cm²</code> thu được <code>k = 10</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng công thức tích bán kính &amp; Kết luận):</b> Thay trực tiếp <code>r₁ = 5 cm, r₂ = 2 cm</code> vào <code>S = π · r₁ · r₂ = π × 5 × 2 = 10π cm²</code> khớp tuyệt đối với phép trừ từng phần <code>24.5π − 12.5π − 2π = 10π</code>! Vậy giá trị nguyên cần tìm là <b><code>k = 10</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Dựng dây vuông góc <code>CD ⊥ AB</code> tại tiếp điểm chung <code>C</code> theo Định lý Archimedes):</b> Trong cuốn <i>Sách các Bổ đề (Book of Lemmas)</i>, Archimedes đã chứng minh một định lý tuyệt đẹp nối diện tích Arbelos với hệ thức lượng trong tam giác vuông. Từ điểm <code>C</code> trên đoạn <code>AB</code>, dựng tia vuông góc với <code>AB</code> cắt nửa đường tròn lớn đường kính <code>AB</code> tại điểm <code>D</code>.</p>
      <p><b>Bước 2 (Áp dụng hệ thức lượng <code>CD² = AC · CB</code> trong tam giác vuông <code>△ADB</code>):</b></p>
      <ul>
        <li>Nối <code>DA</code> và <code>DB</code>: góc nội tiếp <code>∠ADB</code> chắn nửa đường tròn đường kính <code>AB</code> nên <code>∠ADB = 90°</code>, tức tam giác <code>△ADB</code> vuông tại <code>D</code> có đường cao ứng với cạnh huyền là <code>CD</code>.</li>
        <li>Theo hệ thức lượng giữa đường cao và hai hình chiếu trong tam giác vuông: <code>CD² = AC · CB = 10 × 4 = 40</code> (cm²).</li>
        <li>Mặt khác, biểu diễn hiệu ba nửa hình tròn theo đường kính <code>AB = AC + CB</code>:</li>
      </ul>
      <div class="math-block">S<sub>Arbelos</sub> = ${frac('π', '8')}[(AC + CB)² − AC² − CB²] = ${frac('π', '8')} · (2 · AC · CB) = ${frac('π · AC · CB', '4')} = π · (${frac('CD', '2')})²</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đẳng thức trên khẳng định diện tích hình lưỡi liềm cong Arbelos <b>bằng đúng diện tích của hình tròn có đường kính là đoạn <code>CD</code></b>! Thay <code>CD² = 40</code> vào được ngay <code>S<sub>Arbelos</sub> = ${frac('40π', '4')} = 10π cm² ⇒ <b>k = 10</b></code>, khớp 100% với Cách 1.</p>
    `
  });

  upgradeDetailedV26('404-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>AH = 33/4 = 8.25</b> (nhập <b>8.25</b> hoặc <b>33/4</b>). Hạ đường cao <code>AD ⊥ BC</code> dùng Pythagoras tìm được <code>BD = 5, DC = 9, AD = 12</code>; chứng minh <code>△BDH ~ △ADC</code> cho <code>DH = ${frac('5 × 9', '12')} = ${frac('15', '4')}</code>, suy ra <code>AH = 12 − ${frac('15', '4')} = ${frac('33', '4')} = 8.25</code>.`,
    answerCalcHtml: `Trong <code>△ABC</code> nhọn (<code>13, 14, 15</code>), hạ <code>AD ⊥ BC</code> tìm được <code>BD = 5, DC = 9, AD = 12</code>. Từ <code>△BDH ~ △ADC</code> có <code>DH = ${frac('5 × 9', '12')} = ${frac('15', '4')} ⇒ AH = 12 − ${frac('15', '4')} = <b>33/4</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng bất biến <code>AH = 2 · OM</code>: với <code>R = ${frac('65', '8')}</code> và <code>BM = 7</code>, ta có <code>OM = √((${frac('65', '8')})² − 7²) = ${frac('33', '8')} ⇒ AH = 2 · OM = ${frac('33', '4')} = 8.25</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện tam giác nhọn và dùng Định lý Pythagoras xác định chân đường cao <code>D</code>):</b> Trước khi tính độ dài liên quan đến trực tâm <code>H</code>, ta kiểm tra tính nhọn của tam giác <code>ABC</code> (<code>AB = 13, BC = 14, CA = 15</code>) để biết chắc chắn <code>D</code> nằm trên cạnh <code>BC</code> và <code>H</code> nằm bên trong đoạn <code>AD</code>:</p>
      <ul>
        <li>So sánh bình phương cạnh lớn nhất với tổng bình phương hai cạnh kia: <code>13² + 14² = 169 + 196 = 365 &gt; 225 = 15²</code> ⇒ cả ba góc của <code>△ABC</code> đều nhọn, trực tâm <code>H</code> nằm hẳn bên trong tam giác!</li>
        <li>Đặt <code>BD = x</code> (<code>0 &lt; x &lt; 14</code>) thì <code>DC = 14 − x</code>. Áp dụng Định lý Pythagoras cho hai tam giác vuông <code>△ABD</code> và <code>△ACD</code> chung cạnh góc vuông <code>AD</code>:</li>
      </ul>
      <div class="math-block">13² − x² = AD² = 15² − (14 − x)² &nbsp;⇔&nbsp; 169 − x² = 225 − (196 − 28x + x²)</div>
      <ul>
        <li>Khử <code>−x²</code> ở hai vế: <code>169 = 29 + 28x ⇔ 28x = 140 ⇔ x = 5</code>. Từ đó suy ra <code>BD = 5</code>, <code>DC = 14 − 5 = 9</code> và chiều cao <code>AD = √(13² − 5²) = √144 = 12</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đường cao <code>AD = 12</code> chia cạnh đáy <code>BC = 14</code> thành hai hình chiếu <code>BD = 5</code> và <code>DC = 9</code>.</p>
      <p><b>Bước 2 (Chứng minh cặp tam giác vuông đồng dạng <code>△BDH ~ △ADC</code> để tính đoạn dưới <code>DH</code>):</b> Kẻ thêm đường cao thứ hai <code>BE ⊥ AC</code> tại <code>E</code>, cắt <code>AD</code> tại trực tâm <code>H</code>. Ta so sánh góc của hai tam giác vuông tại <code>D</code> là <code>△BDH</code> và <code>△ADC</code>:</p>
      <ul>
        <li>Trong tam giác vuông <code>△BDH</code>: <code>∠BHD + ∠HBD = 90°</code>.</li>
        <li>Trong tam giác vuông <code>△BEC</code> (vuông tại <code>E</code>): <code>∠ACD + ∠EBC = 90°</code>. Vì <code>H</code> thuộc <code>BE</code> và <code>D</code> thuộc <code>BC</code> nên <code>∠HBD</code> chính là <code>∠EBC</code>, bắc cầu suy ra <code>∠BHD = ∠ACD</code>.</li>
        <li>Kết hợp <code>∠BDH = ∠ADC = 90°</code>, ta có <code>△BDH ~ △ADC (g.g)</code>, lập tỉ số cặp cạnh góc vuông tương ứng:</li>
      </ul>
      <div class="math-block">${frac('DH', 'BD')} = ${frac('DC', 'AD')} &nbsp;⇒&nbsp; DH = ${frac('BD × DC', 'AD')} = ${frac('5 × 9', '12')} = ${frac('45', '12')} = ${frac('15', '4')} = 3.75</div>
      <p>✅ <b>Chốt Bước 2:</b> Khoảng cách từ trực tâm <code>H</code> xuống cạnh đáy <code>BC</code> bằng <code>DH = ${frac('15', '4')}</code>.</p>
      <p><b>Bước 3 (Tính đoạn thẳng <code>AH</code> và giải thích vì sao <code>AH</code> bất biến khi kéo <code>A</code> trên cung lớn <code>BC</code>):</b></p>
      <ul>
        <li>Vì <code>△ABC</code> nhọn nên trực tâm <code>H</code> nằm giữa <code>A</code> và <code>D</code>: <code>AH = AD − DH = 12 − ${frac('15', '4')} = ${frac('48 − 15', '4')} = ${frac('33', '4')} = 8.25</code>.</li>
        <li><i>Chứng minh bất biến khi đỉnh <code>A</code> di động:</i> Kẻ đường kính <code>BK</code> của <code>(O)</code> thì <code>CK ⊥ BC</code> (<code>∥ AH</code>) và <code>AK ⊥ AB</code> (<code>∥ CH</code>) tạo hình bình hành <code>AHCK</code>, nên <code>AH = CK = 2 · OM</code> (với <code>M</code> là trung điểm dây <code>BC</code> cố định). Khi <code>A</code> chạy trên cung lớn <code>BC</code> giữ tam giác nhọn, dây <code>BC</code> và tâm <code>O</code> đứng yên nên <code>OM</code> không đổi, kéo theo <code>AH = 8.25</code> bất biến tuyệt đối!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Độ dài cần tìm là <code>AH = ${frac('33', '4')} = 8.25</code> (và là đại lượng bất biến của dây <code>BC</code> trên <code>(O)</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng tính trực tiếp <code>2 · OM</code> &amp; Kết luận):</b> Diện tích <code>S = ${frac('14 × 12', '2')} = 84 ⇒ R = ${frac('13 × 14 × 15', '4 × 84')} = ${frac('65', '8')}</code>. Trong <code>△OMB</code> vuông tại <code>M</code> (<code>BM = 7</code>): <code>OM = √((${frac('65', '8')})² − 7²) = √(${frac('4225 − 3136', '64')}) = √(${frac('1089', '64')}) = ${frac('33', '8')} ⇒ 2 · OM = ${frac('33', '4')} = 8.25</code> (khớp 100%!). Vậy <b><code>AH = ${frac('33', '4')} = 8.25</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh Bổ đề Đối xứng trực tâm <code>DH = DH'</code> qua cạnh đáy <code>BC</code>):</b> Gọi <code>H'</code> là giao điểm thứ hai của đường cao <code>AD</code> với đường tròn ngoại tiếp <code>(O)</code>. Nối <code>BH'</code> và kẻ đường cao <code>BE ⊥ AC</code>:</p>
      <ul>
        <li>Hai góc nội tiếp <code>∠H'BC</code> và <code>∠H'AC</code> (tức <code>∠DAC</code>) cùng chắn cung <code>CH'</code> của <code>(O)</code> nên <code>∠H'BC = ∠DAC</code>.</li>
        <li>Mặt khác, cả hai góc nhọn <code>∠DAC</code> (trong <code>△ADC</code>) và <code>∠HBC</code> (trong <code>△BEC</code>) đều phụ với góc <code>∠ACB</code> nên <code>∠DAC = ∠HBC</code>.</li>
        <li>Suy ra <code>∠H'BC = ∠HBC</code> ⇒ tam giác <code>△HBH'</code> có <code>BD</code> vừa là đường cao vừa là phân giác nên cân tại <code>B</code>, kéo theo <code>D</code> là trung điểm <code>HH'</code>: <b><code>DH = DH'</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Áp dụng Phương tích hai dây cung <code>AH'</code> và <code>BC</code> cắt nhau tại <code>D</code>):</b> Như Cách 1, Pythagoras cho <code>BD = 5, DC = 9, AD = 12</code>. Hai dây <code>AH'</code> và <code>BC</code> của <code>(O)</code> cắt nhau tại <code>D</code> tạo <code>△ADB ~ △CDH' (g.g)</code> nên <code>AD · DH' = BD · DC</code>:</p>
      <div class="math-block">12 · DH' = 5 × 9 = 45 &nbsp;⇒&nbsp; DH = DH' = ${frac('45', '12')} = ${frac('15', '4')} &nbsp;⇒&nbsp; AH = 12 − ${frac('15', '4')} = ${frac('33', '4')} = 8.25</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép đối xứng trực tâm qua cạnh tam giác nằm trên đường tròn ngoại tiếp là bổ đề xương sống của mọi đề Hình học Chuyên Toán, cho kết quả <code>AH = <b>33/4</b> = <b>8.25</b></code> trùng khớp hoàn toàn với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Kẻ đường kính phụ <code>BK</code> chứng minh trọn vẹn Bổ đề vàng <code>AH = 2 · OM</code>):</b> Kẻ đường kính <code>BK</code> của đường tròn ngoại tiếp <code>(O)</code> và gọi <code>M</code> là trung điểm dây <code>BC</code>:</p>
      <ul>
        <li>Các góc nội tiếp chắn nửa đường tròn đường kính <code>BK</code> đều vuông: <code>∠BCK = 90° ⇒ CK ⊥ BC</code> (mà <code>AH ⊥ BC</code> nên <code>AH ∥ CK</code>); và <code>∠BAK = 90° ⇒ AK ⊥ AB</code> (mà <code>CH ⊥ AB</code> nên <code>AK ∥ CH</code>).</li>
        <li>Tứ giác <code>AHCK</code> có hai cặp cạnh đối song song nên là hình bình hành ⇒ <code>AH = CK</code>. Mặt khác trong <code>△BCK</code>, đoạn <code>OM</code> nối trung điểm <code>O</code> của <code>BK</code> với trung điểm <code>M</code> của <code>BC</code> là đường trung bình nên <code>CK = 2 · OM ⇒ <b>AH = 2 · OM</b></code>!</li>
      </ul>
      <p><b>Bước 2 (Tính bán kính ngoại tiếp <code>R</code> theo Heron và tìm <code>OM</code> trong <code>△OMB</code>):</b> Nửa chu vi <code>p = ${frac('13 + 14 + 15', '2')} = 21</code>, diện tích Heron <code>S = √(21 × 8 × 7 × 6) = 84</code>, suy ra <code>R = ${frac('abc', '4S')} = ${frac('13 × 14 × 15', '4 × 84')} = ${frac('65', '8')}</code>. Với <code>BM = ${frac('14', '2')} = 7</code>:</p>
      <div class="math-block">OM = √(OB² − BM²) = √((${frac('65', '8')})² − 7²) = √(${frac('4225 − 3136', '64')}) = ${frac('33', '8')} &nbsp;⇒&nbsp; AH = 2 · OM = ${frac('33', '4')} = 8.25</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách giải qua tâm ngoại tiếp <code>O</code> không chỉ khẳng định <code>AH = <b>8.25</b></code> khớp 100% với hai cách trên, mà còn chứng minh trực tiếp vì sao khi cố định <code>B, C</code> trên <code>(O)</code> và di chuyển <code>A</code> trên cung lớn <code>BC</code> thì <code>AH = 2 · OM</code> luôn giữ nguyên không đổi!</p>
    `
  });

  upgradeDetailedV26('404-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>R = 65/8 = 8.125</b> (nhập <b>65/8</b> hoặc <b>8.125</b>). Hạ đường cao <code>AD ⊥ BC</code> tìm được <code>AD = 12</code>; kẻ đường kính phụ <code>AK = 2R</code> của đường tròn <code>(O)</code> tạo cặp tam giác đồng dạng <code>△ABD ~ △AKC</code>, suy ra <code>2R = ${frac('AB · AC', 'AD')} = ${frac('13 × 15', '12')} = ${frac('65', '4')} ⇒ R = ${frac('65', '8')}</code>.`,
    answerCalcHtml: `Hạ <code>AD ⊥ BC</code> dùng Pythagoras tính được <code>BD = 5, AD = 12</code>. Kẻ đường kính <code>AK = 2R</code> được <code>△ABD ~ △AKC ⇒ 2R = ${frac('13 × 15', '12')} = ${frac('65', '4')} ⇒ R = <b>65/8</b></code> (<code>= 8.125</code>).`,
    answerVerifyHtml: `Kiểm chứng bằng công thức Heron: nửa chu vi <code>p = 21 ⇒ S = √(21 × 8 × 7 × 6) = 84</code>, suy ra <code>R = ${frac('13 × 14 × 15', '4 × 84')} = ${frac('65', '8')} = 8.125</code> tối giản khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Hạ đường cao <code>AD ⊥ BC</code> và dùng Định lý Pythagoras giải tìm chiều cao <code>AD = 12</code>):</b> Tam giác <code>13 – 14 – 15</code> là tam giác "vàng" xuất hiện dày đặc nhất trong đề thi AIME và Chuyên Toán vì nó được ghép khít từ hai tam giác vuông nguyên <code>(5, 12, 13)</code> và <code>(9, 12, 15)</code>! Ta chứng minh điều này từ gốc không bỏ bước:</p>
      <ul>
        <li>Vì <code>13² + 14² = 365 &gt; 225 = 15²</code> nên <code>△ABC</code> nhọn, chân đường cao <code>D</code> hạ từ <code>A</code> nằm bên trong đoạn <code>BC = 14</code>.</li>
        <li>Đặt <code>BD = x</code> (<code>0 &lt; x &lt; 14</code>) thì <code>DC = 14 − x</code>. Áp dụng Định lý Pythagoras trong hai tam giác vuông <code>△ABD</code> và <code>△ACD</code>:</li>
      </ul>
      <div class="math-block">AB² − BD² = AD² = AC² − DC² &nbsp;⇔&nbsp; 13² − x² = 15² − (14 − x)²</div>
      <ul>
        <li>Khai triển <code>169 − x² = 225 − (196 − 28x + x²) = 29 + 28x − x² ⇒ 28x = 140 ⇒ x = 5</code>. Thay <code>x = 5</code> tìm được đường cao <code>AD = √(13² − 5²) = √(169 − 25) = √144 = 12</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Xác định được chiều cao chính xác <code>AD = 12</code> ứng với cạnh đáy <code>BC = 14</code>.</p>
      <p><b>Bước 2 (Kẻ đường kính phụ <code>AK = 2R</code> và chứng minh tam giác đồng dạng <code>△ABD ~ △AKC</code>):</b> Trong chương trình Lớp 9 (khi chưa cần dùng Định lý Sin của Lớp 10), cách thanh lịch nhất để đưa đường kính ngoại tiếp <code>2R</code> vào tam giác thường là vẽ đường kính <code>AK = 2R</code> của <code>(O)</code> và nối <code>KC</code>:</p>
      <ul>
        <li>Góc nội tiếp <code>∠ACK</code> chắn nửa đường tròn đường kính <code>AK</code> nên <code>∠ACK = 90°</code>; mặt khác <code>AD ⊥ BC</code> nên <code>∠ADB = 90° ⇒ ∠ADB = ∠ACK</code>.</li>
        <li>Hai góc nội tiếp <code>∠ABD</code> (chính là <code>∠ABC</code>) và <code>∠AKC</code> cùng chắn cung <code>AC</code> của đường tròn <code>(O)</code> nên <code>∠ABD = ∠AKC</code>.</li>
        <li>Do đó <code>△ABD ~ △AKC (g.g)</code>, lập tỉ lệ cạnh huyền và cạnh góc vuông đối diện góc bằng nhau:</li>
      </ul>
      <div class="math-block">${frac('AB', 'AK')} = ${frac('AD', 'AC')} &nbsp;⇔&nbsp; AB · AC = AK · AD = 2R · AD &nbsp;⇒&nbsp; R = ${frac('AB · AC', '2 · AD')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Chứng minh được công thức nền tảng liên kết tích hai cạnh bên, đường cao và bán kính ngoại tiếp: <code>AB · AC = 2R · AD</code>.</p>
      <p><b>Bước 3 (Thay số và rút gọn về phân số tối giản cùng dạng thập phân):</b></p>
      <ul>
        <li>Thay <code>AB = 13</code>, <code>AC = 15</code> và <code>AD = 12</code> vào công thức Bước 2: <code>R = ${frac('13 × 15', '2 × 12')} = ${frac('195', '24')}</code>.</li>
        <li>Chia cả tử và mẫu cho ước chung lớn nhất là <code>3</code> (vì <code>15 ÷ 3 = 5</code> và <code>12 ÷ 3 = 4</code>): <code>R = ${frac('13 × 5', '2 × 4')} = ${frac('65', '8')} = 8.125</code>.</li>
        <li>Kiểm tra tối giản: <code>65 = 5 × 13</code> lẻ và không chia hết cho <code>2</code>, còn <code>8 = 2³</code> nên <code>ƯCLN(65, 8) = 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bán kính đường tròn ngoại tiếp bằng <code>R = ${frac('65', '8')} = 8.125</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng khoảng cách tâm <code>OM</code> &amp; Kết luận):</b> Với <code>R = ${frac('65', '8')}</code> và dây <code>BC = 14</code> (<code>BM = 7</code>), khoảng cách từ tâm <code>O</code> đến <code>BC</code> là <code>OM = √((${frac('65', '8')})² − 7²) = ${frac('33', '8')}</code>; tương tự với dây <code>AC = 15</code> và <code>AB = 13</code> các góc ở tâm cộng lại đúng <code>360°</code>, đồng thời khớp với <code>R = ${frac('abc', '4S')} = ${frac('2730', '336')} = ${frac('65', '8')}</code>! Vậy <b><code>R = ${frac('65', '8')} = 8.125</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh hệ thức đối xứng <code>R = ${frac('abc', '4S')}</code> và tính diện tích bằng Công thức Heron):</b> Nhân cả hai vế của bổ đề <code>AB · AC = 2R · AD</code> với cạnh thứ ba <code>BC</code>, chú ý diện tích tam giác là <code>S = ${frac('1', '2')}BC · AD ⇔ BC · AD = 2S</code>, ta thu được công thức đối xứng cả ba cạnh <code>a · b · c = 2R · (2S) = 4RS ⇒ R = ${frac('abc', '4S')}</code>.</p>
      <p><b>Bước 2 (Tách nhân tử nguyên tố dưới căn Heron không cần máy tính và rút gọn <code>R</code>):</b></p>
      <ul>
        <li>Tính nửa chu vi: <code>p = ${frac('13 + 14 + 15', '2')} = ${frac('42', '2')} = 21</code>; các hiệu số là <code>p − a = 21 − 14 = 7</code>, <code>p − b = 21 − 15 = 6</code>, <code>p − c = 21 − 13 = 8</code>.</li>
        <li>Khai căn Heron bằng cách gom bình phương: <code>S = √(21 × 7 × 6 × 8) = √((3 × 7) × 7 × (3 × 2) × 8) = √(7² × 3² × 16) = 7 × 3 × 4 = 84</code>.</li>
      </ul>
      <div class="math-block">R = ${frac('a · b · c', '4S')} = ${frac('14 × 15 × 13', '4 × 84')} = ${frac('15 × 13', '4 × 6')} = ${frac('5 × 13', '4 × 2')} = ${frac('65', '8')} = 8.125</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Định lý Sin):</b> Trong <code>△ABD</code> vuông tại <code>D</code> có <code>sin B = ${frac('AD', 'AB')} = ${frac('12', '13')}</code>; theo Định lý Sin <code>2R = ${frac('AC', 'sin B')} = ${frac('15', '12/13')} = ${frac('195', '12')} = ${frac('65', '4')} ⇒ R = ${frac('65', '8')}</code>. Cả ba phương pháp đều hội tụ chính xác tại <b><code>65/8</code></b> (hay <b><code>8.125</code></b>)!</p>
    `
  });

  upgradeDetailedV26('404-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>AH = 10 cm</b> (hoặc <b>10</b>). Từ góc nội tiếp <code>∠BAC = 60°</code> suy ra góc ở tâm <code>∠BOC = 120°</code>; hạ <code>OM ⊥ BC</code> trong <code>△OBC</code> cân (<code>OB = 10 cm</code>) được <code>OM = 5 cm</code>, áp dụng bổ đề <code>AH = 2 · OM = 10 cm</code>.`,
    answerCalcHtml: `Góc ở tâm <code>∠BOC = 2 · 60° = 120° ⇒ ∠BOM = 60°</code>. Trong <code>△OMB</code> vuông: <code>OM = R · cos 60° = 5 cm</code>, theo bổ đề đường kính phụ <code>AH = 2 · OM = <b>10</b></code> cm.`,
    answerVerifyHtml: `Kiểm chứng tại cấu hình đặc biệt <code>△ABC</code> đều nội tiếp <code>(O; 10 cm)</code> (nhọn và có <code>∠BAC = 60°</code>): trực tâm <code>H</code> trùng tâm ngoại tiếp <code>O</code> nên <code>AH = AO = R = 10 cm</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Sử dụng mối liên hệ góc nội tiếp – góc ở tâm để tính khoảng cách <code>OM</code> từ tâm <code>O</code> tới dây <code>BC</code>):</b> Đề bài chỉ cho bán kính <code>R = 10 cm</code> và góc nhọn <code>∠BAC = 60°</code> mà cho phép hai cạnh <code>AB, AC</code> thay đổi tự do, gợi ý <code>AH</code> là một đại lượng bất biến chỉ phụ thuộc vào <code>R</code> và <code>∠A</code>! Trước hết ta tính khoảng cách từ tâm <code>O</code> đến cạnh <code>BC</code>:</p>
      <ul>
        <li>Gọi <code>M</code> là trung điểm của dây cung <code>BC</code>. Vì <code>△OBC</code> cân tại <code>O</code> (<code>OB = OC = R = 10 cm</code>) nên trung tuyến <code>OM</code> đồng thời là đường cao (<code>OM ⊥ BC</code>) và là đường phân giác của góc ở tâm <code>∠BOC</code>.</li>
        <li>Trong đường tròn <code>(O)</code>, góc nội tiếp nhọn <code>∠BAC = 60°</code> và góc ở tâm <code>∠BOC</code> cùng chắn cung nhỏ <code>BC</code>, nên <code>∠BOC = 2 · ∠BAC = 2 × 60° = 120°</code>.</li>
        <li>Do <code>OM</code> là tia phân giác của <code>∠BOC</code> nên <code>∠BOM = ${frac('120°', '2')} = 60°</code>. Xét tam giác vuông <code>△OMB</code> vuông tại <code>M</code> có <code>∠OBM = 90° − 60° = 30°</code> (nửa tam giác đều cạnh huyền <code>OB = 10 cm</code>):</li>
      </ul>
      <div class="math-block">OM = OB · cos 60° = ${frac('OB', '2')} = ${frac('R', '2')} = ${frac('10', '2')} = 5 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 1:</b> Với mọi vị trí của <code>A, B, C</code> giữ <code>∠BAC = 60°</code>, khoảng cách từ tâm <code>O</code> tới dây <code>BC</code> luôn bằng <code>OM = 5 cm</code>.</p>
      <p><b>Bước 2 (Kẻ đường kính phụ <code>BK</code> chứng minh tứ giác <code>AHCK</code> là hình bình hành):</b> Để nối đoạn <code>OM</code> vừa tính được với đoạn trực tâm <code>AH</code>, ta kẻ đường kính <code>BK</code> của đường tròn <code>(O)</code> và nối <code>KC, KA</code>:</p>
      <ul>
        <li>Vì <code>BK</code> là đường kính của <code>(O)</code> nên góc nội tiếp chắn nửa đường tròn <code>∠BCK = 90° ⇒ CK ⊥ BC</code>. Mặt khác <code>H</code> là trực tâm <code>△ABC</code> nên đường cao <code>AH ⊥ BC</code> ⇒ hai đường thẳng cùng vuông góc với <code>BC</code> thì song song: <code>AH ∥ CK</code> &nbsp;(1).</li>
        <li>Hoàn toàn tương tự, góc nội tiếp <code>∠BAK = 90° ⇒ AK ⊥ AB</code>; mà đường cao thứ ba từ <code>C</code> qua trực tâm <code>H</code> cũng thỏa <code>CH ⊥ AB</code> ⇒ suy ra <code>AK ∥ CH</code> &nbsp;(2).</li>
        <li>Từ (1) và (2), tứ giác <code>AHCK</code> có hai cặp cạnh đối song song nên là <b>hình bình hành</b>, kéo theo hai cạnh đối bằng nhau: <code>AH = CK</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Dựng được hình bình hành <code>AHCK</code> giúp chuyển đoạn <code>AH</code> về dây cung <code>CK</code>.</p>
      <p><b>Bước 3 (Áp dụng tính chất đường trung bình của tam giác <code>△BCK</code> để chốt độ dài <code>AH</code>):</b></p>
      <ul>
        <li>Xét tam giác <code>△BCK</code>: <code>O</code> là trung điểm của đường kính <code>BK</code> và <code>M</code> là trung điểm của cạnh <code>BC</code>, nên <code>OM</code> là đường trung bình của <code>△BCK</code> ⇒ <code>CK = 2 · OM</code>.</li>
        <li>Bắc cầu với <code>AH = CK</code> ở Bước 2 và thay <code>OM = 5 cm</code> từ Bước 1:</li>
      </ul>
      <div class="math-block">AH = CK = 2 · OM = 2 × 5 = 10 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 3:</b> Tổng quát trong mọi tam giác nhọn luôn có <code>AH = 2R cos A</code>; tại <code>∠A = 60°</code> thì <code>cos 60° = ${frac('1', '2')}</code> nên <code>AH = R = 10 cm</code>!</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng trường hợp tam giác đều &amp; Kết luận):</b> Thử đặt <code>△ABC</code> là tam giác đều nội tiếp <code>(O; 10 cm)</code> (đảm bảo nhọn và <code>∠BAC = 60°</code>): khi đó trực tâm <code>H</code> trùng khít với tâm đường tròn ngoại tiếp <code>O</code>, nên độ dài <code>AH = AO = R = 10 cm</code> (khớp 100%!). Vậy <b><code>AH = 10 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Dựng tam giác chân đường cao <code>△AEF</code> đồng dạng với <code>△ABC</code> theo tỉ số <code>cos 60° = ${frac('1', '2')}</code>):</b> Kẻ hai đường cao <code>BE ⊥ AC</code> tại <code>E</code> và <code>CF ⊥ AB</code> tại <code>F</code> cắt nhau tại trực tâm <code>H</code> (vì <code>△ABC</code> nhọn nên <code>E, F</code> nằm trên hai cạnh <code>AC, AB</code>):</p>
      <ul>
        <li>Trong tam giác vuông <code>△AEB</code> vuông tại <code>E</code> có <code>∠BAE = 60°</code> nên <code>${frac('AE', 'AB')} = cos 60° = ${frac('1', '2')}</code>.</li>
        <li>Trong tam giác vuông <code>△AFC</code> vuông tại <code>F</code> có <code>∠CAF = 60°</code> nên <code>${frac('AF', 'AC')} = cos 60° = ${frac('1', '2')}</code>.</li>
        <li>Xét <code>△AEF</code> và <code>△ABC</code> có <code>${frac('AE', 'AB')} = ${frac('AF', 'AC')} = ${frac('1', '2')}</code> và góc <code>∠EAF</code> chung ⇒ <code>△AEF ~ △ABC (c.g.c)</code> với tỉ số đồng dạng <code>k = ${frac('1', '2')}</code>!</li>
      </ul>
      <p><b>Bước 2 (So sánh bán kính đường tròn ngoại tiếp của <code>△AEF</code> và <code>△ABC</code>):</b></p>
      <ul>
        <li>Tứ giác <code>AEHF</code> có <code>∠AEH = ∠AFH = 90°</code> nên cả 4 điểm <code>A, E, H, F</code> cùng nằm trên đường tròn có <b>đường kính chính là đoạn <code>AH</code></b>!</li>
        <li>Vì đường tròn đường kính <code>AH</code> đi qua cả ba đỉnh của <code>△AEF</code> nên nó chính là đường tròn ngoại tiếp <code>△AEF</code>, có bán kính <code>R<sub>AEF</sub> = ${frac('AH', '2')}</code>.</li>
        <li>Hai tam giác đồng dạng theo tỉ số <code>k = ${frac('1', '2')}</code> thì tỉ số hai bán kính ngoại tiếp cũng bằng <code>${frac('1', '2')}</code>:</li>
      </ul>
      <div class="math-block">${frac('R<sub>AEF</sub>', 'R')} = ${frac('1', '2')} &nbsp;⇔&nbsp; ${frac('AH / 2', 'R')} = ${frac('1', '2')} &nbsp;⇔&nbsp; AH = R = 10 &nbsp;(cm)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép chứng minh qua đường tròn ngoại tiếp tứ giác <code>AEHF</code> dẫn thẳng tới công thức tổng quát <code>AH = 2R cos A</code> mà không cần kẻ thêm đường kính phụ, xác nhận <b><code>AH = 10 cm</code></b> khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('404-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>64 · OH² = 265</b> (hoặc <b>265</b>). Trên đáy <code>BC = 14</code> của tam giác <code>(13, 14, 15)</code>, hai hình chiếu cách nhau <code>MD = 7 − 5 = 2</code>, còn độ cao của <code>O</code> và <code>H</code> là <code>${frac('33', '8')}</code> và <code>${frac('30', '8')}</code>, nên <code>OH² = 2² + (${frac('3', '8')})² = ${frac('265', '64')}</code>.`,
    answerCalcHtml: `Độ lệch ngang <code>MD = 7 − 5 = 2</code>; độ chênh cao <code>OM − DH = ${frac('33', '8')} − ${frac('30', '8')} = ${frac('3', '8')}</code>. Pythagoras cho <code>OH² = 4 + ${frac('9', '64')} = ${frac('265', '64')} ⇒ 64 · OH² = <b>265</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng Hệ thức Euler – Sylvester <code>OH² = 9R² − (a² + b² + c²)</code> với <code>R = ${frac('65', '8')}</code>: <code>64 · OH² = 9 × 65² − 64(13² + 14² + 15²) = 38025 − 37760 = 265</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính khoảng cách lệch ngang <code>MD</code> giữa chân đường cao <code>D</code> và trung điểm <code>M</code> trên đáy <code>BC</code>):</b> Để tính khoảng cách giữa tâm ngoại tiếp <code>O</code> và trực tâm <code>H</code> bằng Hình học Lớp 9 thuần túy (không cần dùng véc-tơ Lớp 10), chiến thuật trực quan nhất là chiếu cả <code>O</code> và <code>H</code> xuống cạnh đáy <code>BC = 14</code> để tạo một hình thang vuông! Xét tam giác <code>ABC</code> có <code>AB = 13, BC = 14, CA = 15</code>:</p>
      <ul>
        <li>Vì <code>13² + 14² = 365 &gt; 225 = 15²</code> nên <code>△ABC</code> nhọn ⇒ cả tâm <code>O</code> lẫn trực tâm <code>H</code> đều nằm cùng phía với đỉnh <code>A</code> so với đường thẳng <code>BC</code>.</li>
        <li>Hạ đường cao <code>AD ⊥ BC</code> tại <code>D</code>; đặt <code>BD = x</code> thì <code>13² − x² = 15² − (14 − x)² ⇒ 28x = 140 ⇒ BD = 5</code>, <code>DC = 9</code> và <code>AD = √(13² − 5²) = 12</code>.</li>
        <li>Gọi <code>M</code> là trung điểm của dây <code>BC = 14</code> thì <code>BM = ${frac('14', '2')} = 7</code> và <code>OM ⊥ BC</code>. Độ lệch ngang giữa hai đường vuông góc <code>OM</code> và <code>HD</code> là:</li>
      </ul>
      <div class="math-block">MD = BM − BD = 7 − 5 = 2</div>
      <p>✅ <b>Chốt Bước 1:</b> Hình chiếu vuông góc của <code>O</code> và <code>H</code> trên cạnh <code>BC</code> cách nhau đoạn ngang <code>MD = 2</code>.</p>
      <p><b>Bước 2 (Tính hai độ cao thẳng đứng <code>DH</code> của trực tâm <code>H</code> và <code>OM</code> của tâm <code>O</code> so với đáy <code>BC</code>):</b></p>
      <ul>
        <li>Kẻ đường cao <code>BE ⊥ AC</code> cắt <code>AD</code> tại trực tâm <code>H</code>. Hai tam giác vuông <code>△BDH</code> và <code>△ADC</code> có <code>∠BHD = ∠ACD</code> (cùng phụ với <code>∠HBD</code>) nên <code>△BDH ~ △ADC (g.g) ⇒ DH = ${frac('BD · DC', 'AD')} = ${frac('5 × 9', '12')} = ${frac('15', '4')} = ${frac('30', '8')}</code>.</li>
        <li>Từ đó suy ra đoạn trên <code>AH = AD − DH = 12 − ${frac('15', '4')} = ${frac('33', '4')}</code>.</li>
        <li>Theo bổ đề đường kính phụ <code>AH = 2 · OM</code> (kẻ đường kính <code>BK</code> tạo hình bình hành <code>AHCK</code> có <code>OM</code> là đường trung bình của <code>△BCK</code>), độ cao của tâm <code>O</code> so với <code>BC</code> là <code>OM = ${frac('AH', '2')} = ${frac('33', '8')}</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> So với đường thẳng <code>BC</code>, tâm <code>O</code> có độ cao <code>OM = ${frac('33', '8')}</code> và trực tâm <code>H</code> có độ cao <code>DH = ${frac('30', '8')}</code>.</p>
      <p><b>Bước 3 (Dựng hình chữ nhật chiếu vuông góc từ <code>H</code> sang <code>OM</code> và tính <code>64 · OH²</code>):</b> Từ trực tâm <code>H</code>, hạ <code>HK ⊥ OM</code> tại <code>K</code>:</p>
      <ul>
        <li>Tứ giác <code>MDHK</code> có ba góc vuông (<code>∠OMD = ∠HDM = ∠HKM = 90°</code>) nên là hình chữ nhật, suy ra cạnh ngang <code>HK = MD = 2</code> và <code>MK = DH = ${frac('30', '8')}</code>.</li>
        <li>Vì cả <code>O</code> và <code>H</code> đều nằm cùng phía trên bờ <code>BC</code> nên <code>O, K</code> cùng thuộc tia <code>MO</code>, cho độ chênh cao <code>OK = |OM − MK| = ${frac('33', '8')} − ${frac('30', '8')} = ${frac('3', '8')}</code>.</li>
        <li>Áp dụng Định lý Pythagoras trong tam giác vuông <code>△OKH</code> vuông tại <code>K</code>:</li>
      </ul>
      <div class="math-block">OH² = HK² + OK² = 2² + (${frac('3', '8')})² = 4 + ${frac('9', '64')} = ${frac('256 + 9', '64')} = ${frac('265', '64')} &nbsp;⇒&nbsp; 64 · OH² = 265</div>
      <p>✅ <b>Chốt Bước 3:</b> Bình phương khoảng cách tâm ngoại tiếp – trực tâm bằng <code>${frac('265', '64')}</code>, nhân <code>64</code> được số nguyên <code>265</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng Hệ thức Euler – Sylvester &amp; Kết luận):</b> Với <code>R = ${frac('65', '8')}</code> (Đề 2), công thức nổi tiếng <code>OH² = 9R² − (a² + b² + c²)</code> cho <code>64 · OH² = 9(64R²) − 64(13² + 14² + 15²) = 9 × 4225 − 64 × 590 = 38025 − 37760 = 265</code> (trùng khít 100%!). Vậy <b><code>64 · OH² = 265</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Áp dụng Công thức Euler – Sylvester <code>OH² = 9R² − (a² + b² + c²)</code> qua Đường thẳng Euler):</b> Một trong những định lý đẹp nhất của Hình học phẳng khẳng định trọng tâm <code>G</code> nằm trên đoạn <code>OH</code> với <code>GH = 2 · GO</code> (Đường thẳng Euler). Từ công thức đường trung tuyến và hệ thức véc-tơ Sylvester, bình phương khoảng cách <code>OH</code> biểu diễn thuần túy theo bán kính ngoại tiếp <code>R</code> và ba cạnh <code>a, b, c</code>:</p>
      <div class="math-block">OH² = 9R² − (a² + b² + c²) &nbsp;⇔&nbsp; 64 · OH² = 9 · (64R²) − 64 · (a² + b² + c²)</div>
      <p><b>Bước 2 (Tính <code>R</code> theo Heron và thay số nguyên không vướng phân số):</b></p>
      <ul>
        <li>Nửa chu vi <code>p = ${frac('13 + 14 + 15', '2')} = 21</code>, diện tích Heron <code>S = √(21 × 8 × 7 × 6) = 84</code>, suy ra <code>R = ${frac('abc', '4S')} = ${frac('13 × 14 × 15', '336')} = ${frac('65', '8')}</code> ⇒ <code>64R² = 65² = 4225</code>.</li>
        <li>Tổng bình phương ba cạnh: <code>a² + b² + c² = 14² + 15² + 13² = 196 + 225 + 169 = 590</code>.</li>
        <li>Thay trực tiếp vào biểu thức đã nhân <code>64</code>: <code>64 · OH² = 9 × 4225 − 64 × 590 = 38025 − 37760 = 265</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo qua trọng tâm <code>G</code>):</b> Đặt hệ tọa độ gốc <code>D(0, 0)</code> với <code>B(−5, 0), C(9, 0), A(0, 12)</code> thì trọng tâm <code>G(${frac('−5 + 9 + 0', '3')}, ${frac('0 + 0 + 12', '3')}) = (${frac('4', '3')}, 4)</code> và tâm <code>O(2, ${frac('33', '8')})</code> cho <code>OG² = (${frac('2', '3')})² + (${frac('1', '8')})² = ${frac('265', '576')} ⇒ OH² = (3 · OG)² = 9 × ${frac('265', '576')} = ${frac('265', '64')}</code>, khẳng định <b><code>64 · OH² = 265</code></b> đúng tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('415-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>MA = 13 cm</b> (hoặc nhập <b>13</b>). Lấy điểm <code>D</code> trên đoạn <code>MA</code> sao cho <code>MD = MB = 5 cm</code> tạo tam giác đều <code>△MBD</code>, chứng minh <code>△ABD = △CBM (c.g.c)</code> suy ra <code>AD = MC = 8 cm</code>, nên <code>MA = MD + DA = 5 + 8 = 13 cm</code>.`,
    answerCalcHtml: `Theo hệ quả Schooten – Ptolemy cho tam giác đều <code>△ABC</code> nội tiếp và <code>M</code> thuộc cung nhỏ <code>BC</code>: <code>MA = MB + MC = 5 + 8 = <b>13</b></code> cm.`,
    answerVerifyHtml: `Kiểm chứng bằng Định lý Cosin: trong <code>△BMC</code> (<code>120°</code>) có <code>BC² = 25 + 64 + 40 = 129</code>; trong <code>△AMC</code> (<code>60°, MA = 13</code>) có <code>AC² = 169 + 64 − 104 = 129 = BC²</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Dựng tam giác đều phụ <code>△MBD</code> trên tia <code>MA</code> nhờ góc nội tiếp <code>60°</code>):</b> Trong các đề thi HSG Lớp 9 khi chưa được dùng sẵn Định lý Ptolemy mà không chứng minh, phép dựng tam giác đều phụ của Van Schooten là lời giải thuần hình học đẹp nhất! Vì <code>△ABC</code> là tam giác đều nội tiếp <code>(O)</code> nên <code>AB = BC = CA</code> và <code>∠BAC = ∠ABC = ∠BCA = 60°</code>:</p>
      <ul>
        <li>Do điểm <code>M</code> nằm trên cung nhỏ <code>BC</code> (khác <code>B, C</code>), hai góc nội tiếp <code>∠BMA</code> và <code>∠BCA</code> cùng chắn cung nhỏ <code>AB</code> của đường tròn <code>(O)</code> nên <code>∠BMA = ∠BCA = 60°</code>.</li>
        <li>Trên tia <code>MA</code>, lấy điểm <code>D</code> sao cho <code>MD = MB = 5 cm</code>. Xét tam giác <code>△MBD</code> có <code>MD = MB</code> (cân tại <code>M</code>) và góc ở đỉnh <code>∠BMD = 60°</code> ⇒ <b><code>△MBD</code> là tam giác đều</b>!</li>
        <li>Suy ra ba cạnh bằng nhau <code>BD = MD = MB = 5 cm</code> và các góc <code>∠MBD = ∠MDB = 60°</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Dựng được tam giác đều <code>△MBD</code> cạnh <code>5 cm</code>, chuyển đoạn <code>MB</code> lên nằm ngay trên tia <code>MA</code> thành đoạn <code>MD = 5 cm</code>.</p>
      <p><b>Bước 2 (Chứng minh hai tam giác bằng nhau <code>△ABD = △CBM</code> bằng phép quay góc <code>60°</code>):</b> Mục tiêu tiếp theo là chứng minh phần còn lại <code>DA</code> bằng đúng đoạn <code>MC = 8 cm</code> bằng cách ghép chúng vào hai tam giác bằng nhau có chung đỉnh xoay <code>B</code>:</p>
      <ul>
        <li>Vì <code>M</code> nằm trên cung nhỏ <code>BC</code> nên tia <code>BC</code> nằm giữa hai tia <code>BA</code> và <code>BM</code>, cho <code>∠ABM = ∠ABC + ∠CBM = 60° + ∠CBM &gt; 60°</code>.</li>
        <li>Do <code>∠MBD = 60° &lt; ∠ABM</code> nên tia <code>BD</code> nằm giữa hai tia <code>BM</code> và <code>BA</code>, trừ góc ta được: <code>∠ABD = ∠ABM − ∠MBD = (60° + ∠CBM) − 60° = ∠CBM</code>!</li>
        <li>Xét <code>△ABD</code> và <code>△CBM</code> có: <code>AB = CB</code> (cạnh tam giác đều <code>△ABC</code>), <code>∠ABD = ∠CBM</code> (chứng minh trên) và <code>BD = BM</code> (cạnh tam giác đều <code>△MBD</code>) ⇒ <b><code>△ABD = △CBM (c.g.c)</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Từ <code>△ABD = △CBM</code> suy ra hai cạnh tương ứng bằng nhau: <code>AD = MC = 8 cm</code>.</p>
      <p><b>Bước 3 (Khẳng định điểm <code>D</code> nằm giữa <code>M</code> và <code>A</code> rồi cộng độ dài tính <code>MA</code>):</b> Để bài tự luận đạt điểm tuyệt đối không hở logic, ta kiểm tra chắc chắn điểm <code>D</code> nằm trên đoạn thẳng <code>MA</code> (chứ không vượt quá điểm <code>A</code>):</p>
      <ul>
        <li>Tứ giác <code>ABMC</code> nội tiếp đường tròn <code>(O)</code> nên hai góc đối bù nhau: <code>∠CMB = 180° − ∠BAC = 180° − 60° = 120°</code>.</li>
        <li>Từ <code>△ABD = △CBM</code> có góc tương ứng <code>∠ADB = ∠CMB = 120°</code>. Kiểm tra tổng hai góc kề tại <code>D</code> là <code>∠MDB + ∠ADB = 60° + 120° = 180°</code>, khẳng định <code>M, D, A</code> thẳng hàng theo đúng thứ tự <code>D</code> nằm giữa <code>M</code> và <code>A</code>!</li>
      </ul>
      <div class="math-block">MA = MD + DA = MB + MC = 5 + 8 = 13 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 3:</b> Chứng minh trọn vẹn Định lý Schooten <code>MA = MB + MC</code> và tìm được <code>MA = 13 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng Định lý Cosin &amp; Kết luận):</b> Trong <code>△BMC</code> (<code>∠BMC = 120°, cos 120° = −${frac('1', '2')}</code>): <code>BC² = 5² + 8² − 2(5)(8)(−${frac('1', '2')}) = 25 + 64 + 40 = 129</code>. Thay <code>MA = 13</code> vào <code>△AMC</code> (<code>∠AMC = ∠ABC = 60°, cos 60° = ${frac('1', '2')}</code>): <code>AC² = 13² + 8² − 2(13)(8)(${frac('1', '2')}) = 169 + 64 − 104 = 129 = BC²</code> (khớp tuyệt đối!). Vậy <b><code>MA = 13 cm</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh Định lý Ptolemy cho tứ giác nội tiếp lồi <code>ABMC</code> bằng tam giác đồng dạng):</b> Vì <code>M</code> thuộc cung nhỏ <code>BC</code> nên 4 điểm <code>A, B, M, C</code> lập thành tứ giác lồi nội tiếp có hai đường chéo <code>MA</code> và <code>BC</code>. Trên đường chéo <code>MA</code> lấy điểm <code>E</code> sao cho <code>∠ABE = ∠MBC</code>:</p>
      <ul>
        <li>Xét <code>△ABE</code> và <code>△MBC</code> có <code>∠ABE = ∠MBC</code> và <code>∠BAE = ∠BMC</code> (cùng chắn cung <code>BC</code>) ⇒ <code>△ABE ~ △MBC (g.g) ⇒ AE · BC = MB · AC</code> &nbsp;(1).</li>
        <li>Cộng góc <code>∠EBC</code> vào <code>∠ABE = ∠MBC</code> được <code>∠ABC = ∠EBM</code>; kết hợp <code>∠ACB = ∠EMB</code> (cùng chắn cung <code>AB</code>) ⇒ <code>△ABC ~ △EBM (g.g) ⇒ EM · BC = MC · AB</code> &nbsp;(2).</li>
      </ul>
      <p><b>Bước 2 (Cộng hai hệ thức tích và giản ước cạnh tam giác đều <code>a</code>):</b> Cộng (1) và (2) vế theo vế với <code>AE + EM = MA</code> cho đẳng thức Ptolemy <code>MA · BC = MB · AC + MC · AB</code>. Đặt cạnh tam giác đều <code>AB = BC = AC = a &gt; 0</code>:</p>
      <div class="math-block">MA · a = MB · a + MC · a &nbsp;⇒&nbsp; MA = MB + MC = 5 + 8 = 13 &nbsp;(cm)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Định lý Ptolemy rút ngắn bài toán xuống phép chia cho <code>a &gt; 0</code> trong một dòng duy nhất, cho kết quả <b><code>MA = 13 cm</code></b> trùng khớp 100% với phép dựng hình của Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập hai phương trình Định lý Cosin thông qua cạnh chung của tam giác đều):</b> Gọi <code>a &gt; 0</code> là độ dài cạnh của tam giác đều <code>△ABC</code> và đặt ẩn <code>MA = x &gt; 0</code>. Vì tứ giác <code>ABMC</code> nội tiếp đường tròn <code>(O)</code>:</p>
      <ul>
        <li>Góc đối diện với <code>∠BAC = 60°</code> là <code>∠BMC = 180° − 60° = 120°</code> (có <code>cos 120° = −${frac('1', '2')}</code>).</li>
        <li>Góc nội tiếp <code>∠AMC</code> cùng chắn cung nhỏ <code>AC</code> với góc <code>∠ABC = 60°</code> nên <code>∠AMC = 60°</code> (có <code>cos 60° = ${frac('1', '2')}</code>).</li>
      </ul>
      <p><b>Bước 2 (Tính <code>a²</code> trong <code>△BMC</code> và lập phương trình bậc hai theo <code>x</code> trong <code>△AMC</code>):</b></p>
      <ul>
        <li>Áp dụng Định lý Cosin trong <code>△BMC</code>: <code>a² = BC² = 5² + 8² − 2 · 5 · 8 · (−${frac('1', '2')}) = 25 + 64 + 40 = 129</code>.</li>
        <li>Áp dụng Định lý Cosin trong <code>△AMC</code>: <code>a² = AC² = x² + 8² − 2 · x · 8 · ${frac('1', '2')} = x² − 8x + 64</code>.</li>
      </ul>
      <div class="math-block">x² − 8x + 64 = 129 &nbsp;⇔&nbsp; x² − 8x − 65 = 0 &nbsp;⇔&nbsp; (x − 13)(x + 5) = 0</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì độ dài đoạn thẳng <code>x &gt; 0</code> nên loại nghiệm âm <code>x = −5</code>, nhận nghiệm duy nhất <code>x = 13</code> (kiểm tra tương tự trong <code>△AMB</code> với <code>∠AMB = 60°</code>: <code>13² + 5² − 13 × 5 = 169 + 25 − 65 = 129 = a²</code> ✓). Vậy <b><code>MA = 13 cm</code></b>!</p>
    `
  });

  upgradeDetailedV26('415-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>4R² = 125</b> (hoặc <b>125</b>). Phương tích hai dây cắt nhau <code>PA · PB = PC · PD</code> cho <code>PD = ${frac('3 × 8', '4')} = 6 cm</code>; áp dụng Bổ đề Archimedes cho hai dây vuông góc được <code>4R² = 3² + 8² + 4² + 6² = 125</code>.`,
    answerCalcHtml: `Từ <code>△PAC ~ △PDB</code> có <code>PA · PB = PC · PD ⇒ PD = ${frac('3 × 8', '4')} = 6 cm</code>. Áp dụng Bổ đề Archimedes cho <code>AB ⊥ CD</code>: <code>4R² = 3² + 8² + 4² + 6² = <b>125</b></code> cm².`,
    answerVerifyHtml: `Kiểm chứng bằng khoảng cách tâm tới hai dây <code>AB = 11</code> (<code>AM = 5.5</code>) và <code>CD = 10</code> (<code>OM = PN = 5 − 4 = 1</code>): <code>R² = 1² + 5.5² = 31.25 ⇒ 4R² = 125</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh phương tích hai dây cắt nhau <code>PA · PB = PC · PD</code> để tìm đoạn <code>PD</code>):</b> Trước khi tính bán kính <code>R</code>, ta cần biết đủ cả 4 nhánh của hai dây cung vuông góc <code>AB</code> và <code>CD</code> cắt nhau tại <code>P</code>. Nối <code>AC</code> và <code>BD</code>, xét hai tam giác vuông <code>△PAC</code> và <code>△PDB</code>:</p>
      <ul>
        <li>Do <code>AB ⊥ CD</code> tại <code>P</code> nên <code>∠APC = ∠DPB = 90°</code>.</li>
        <li>Hai góc nội tiếp <code>∠CAP</code> (tức <code>∠CAB</code>) và <code>∠BDP</code> (tức <code>∠BDC</code>) cùng chắn cung <code>BC</code> của đường tròn <code>(O)</code> nên <code>∠CAP = ∠BDP</code>.</li>
        <li>Suy ra <code>△PAC ~ △PDB (g.g)</code>, cho tỉ lệ thức giữa các cạnh góc vuông tương ứng:</li>
      </ul>
      <div class="math-block">${frac('PA', 'PD')} = ${frac('PC', 'PB')} &nbsp;⇔&nbsp; PA · PB = PC · PD &nbsp;⇒&nbsp; PD = ${frac('3 × 8', '4')} = 6 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 1:</b> Nhánh thứ tư dài <code>PD = 6 cm</code>, kéo theo tổng độ dài hai dây cung là <code>AB = 3 + 8 = 11 cm</code> và <code>CD = 4 + 6 = 10 cm</code>.</p>
      <p><b>Bước 2 (Dựng hình chữ nhật nối tâm với hai trung điểm dây cung để tìm khoảng cách <code>OM</code>):</b> Gọi <code>M</code> là trung điểm của dây <code>AB = 11 cm</code> và <code>N</code> là trung điểm của dây <code>CD = 10 cm</code>:</p>
      <ul>
        <li>Nửa độ dài mỗi dây cung lần lượt là: <code>AM = MB = ${frac('11', '2')} = 5.5 cm</code> và <code>CN = ND = ${frac('10', '2')} = 5 cm</code>.</li>
        <li>Trên dây <code>CD</code>: vì <code>PC = 4 cm &lt; 5 cm = CN</code> nên <code>P</code> nằm giữa <code>C</code> và <code>N</code>, cho <code>PN = CN − PC = 5 − 4 = 1 cm</code> (khác 0 nên <code>CD</code> không đi qua tâm, do đó <code>ON ⊥ CD</code> tại <code>N</code>).</li>
        <li>Trên dây <code>AB</code>: vì <code>PA = 3 cm &lt; 5.5 cm = AM</code> nên <code>P</code> nằm giữa <code>A</code> và <code>M</code>, cho <code>PM = AM − PA = 5.5 − 3 = 2.5 cm</code> (khác 0 nên <code>OM ⊥ AB</code> tại <code>M</code>).</li>
        <li>Tứ giác <code>OMPN</code> có ba góc vuông (<code>∠OMP = ∠MPN = ∠PNO = 90°</code>) nên là <b>hình chữ nhật</b>, suy ra hai cặp cạnh đối bằng nhau: <code>OM = PN = 1 cm</code> và <code>ON = PM = ${frac('5', '2')} cm</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Nhờ hình chữ nhật <code>OMPN</code>, khoảng cách từ tâm <code>O</code> tới dây <code>AB</code> bằng đúng độ lệch <code>OM = PN = 1 cm</code> trên dây kia.</p>
      <p><b>Bước 3 (Áp dụng Định lý Pythagoras trong tam giác vuông <code>△OMA</code> để tính <code>4R²</code>):</b> Xét tam giác vuông <code>△OMA</code> vuông tại <code>M</code> có cạnh huyền là bán kính <code>OA = R</code>, hai cạnh góc vuông <code>OM = 1 cm</code> và <code>AM = ${frac('11', '2')} cm</code>:</p>
      <div class="math-block">R² = OA² = OM² + AM² = 1² + (${frac('11', '2')})² = 1 + ${frac('121', '4')} = ${frac('125', '4')} &nbsp;⇒&nbsp; 4R² = 125 &nbsp;(cm²)</div>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị bình phương đường kính cần tìm là <code>4R² = 125 cm²</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc trên cả dây <code>CD</code> lẫn Bổ đề Archimedes &amp; Kết luận):</b> Kiểm tra trong tam giác vuông thứ hai <code>△ONC</code> (<code>ON = ${frac('5', '2')}, CN = 5</code>): <code>R² = (${frac('5', '2')})² + 5² = ${frac('25 + 100', '4')} = ${frac('125', '4')} ⇒ 4R² = 125</code> ✓; đồng thời tổng bốn bình phương <code>PA² + PB² + PC² + PD² = 3² + 8² + 4² + 6² = 9 + 64 + 16 + 36 = 125</code> khớp tuyệt đối! Vậy <b><code>4R² = 125</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kẻ đường kính phụ <code>AK = 2R</code> chứng minh trực tiếp Bổ đề Archimedes <code>4R² = PA² + PB² + PC² + PD²</code>):</b> Từ phương tích hai dây cắt nhau <code>PA · PB = PC · PD</code> (do <code>△PAC ~ △PDB</code>), ta tính được ngay <code>PD = ${frac('3 × 8', '4')} = 6 cm</code>. Bây giờ kẻ đường kính <code>AK = 2R</code> của đường tròn <code>(O)</code> và nối <code>BK, CK</code>:</p>
      <ul>
        <li>Góc nội tiếp <code>∠ABK</code> chắn nửa đường tròn đường kính <code>AK</code> nên <code>∠ABK = 90° ⇒ BK ⊥ AB</code>.</li>
        <li>Mà theo giả thiết <code>CD ⊥ AB</code>; hai đường thẳng <code>BK</code> và <code>CD</code> cùng vuông góc với <code>AB</code> nên <b><code>BK ∥ CD</code></b>!</li>
        <li>Trong đường tròn <code>(O)</code>, hình thang nội tiếp có hai đáy song song <code>BK ∥ CD</code> luôn chắn hai cung bên bằng nhau (cung <code>BC</code> bằng cung <code>KD</code>), suy ra hai dây căng hai cung tổng tương ứng bằng nhau: <b><code>CK = BD</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Cộng bình phương Pythagoras trên ba tam giác vuông <code>△ACK, △PAC, △PBD</code>):</b> Vì <code>∠ACK = 90°</code> (chắn nửa đường tròn đường kính <code>AK = 2R</code>) và <code>AB ⊥ CD</code> tại <code>P</code>:</p>
      <div class="math-block">4R² = AK² = AC² + CK² = AC² + BD² = (PA² + PC²) + (PB² + PD²)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay bốn độ dài <code>PA = 3, PC = 4, PB = 8, PD = 6</code> vào đẳng thức Archimedes vừa chứng minh được <code>4R² = (3² + 4²) + (8² + 6²) = 25 + 100 = <b>125</b></code> (cm²), trùng khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('415-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>PF = 12 cm</b> (hoặc <b>12</b>). Trên <code>(O₂)</code> có <code>PC · PD = PA · PB = 4 × 9 = 36</code>; tia <code>PE</code> cắt lại <code>(O₁)</code> và <code>(O₃)</code> tại <code>F₁, F₃</code> cùng thỏa <code>PF₁ = PF₃ = ${frac('36', '3')} = 12 cm</code> nên <code>F₁ ≡ F₃ ≡ F</code>.`,
    answerCalcHtml: `Trong <code>(O₂)</code>: <code>PC · PD = PA · PB = 36</code>. Tia <code>PE</code> cắt <code>(O₁), (O₃)</code> tại <code>F₁, F₃</code> cho <code>3 · PF₁ = 3 · PF₃ = 36 ⇒ PF = <b>12</b></code> cm.`,
    answerVerifyHtml: `Kiểm chứng phương tích đồng nhất của tâm đẳng phương <code>P</code> tới cả ba đường tròn: <code>PA · PB = 4 × 9 = 36</code>, <code>PC · PD = 36</code> và <code>PE · PF = 3 × 12 = 36</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh hệ thức hai cát tuyến trên đường tròn trung gian <code>(O₂)</code>):</b> Bài toán này chính là Định lý Tâm đẳng phương nổi tiếng của ba đường tròn đôi một cắt nhau! Trước hết, vì <code>(O₁)</code> cắt <code>(O₂)</code> tại <code>A, B</code> và <code>(O₂)</code> cắt <code>(O₃)</code> tại <code>C, D</code>, nên cả bốn điểm <code>A, B, C, D</code> cùng thuộc đường tròn <code>(O₂)</code>:</p>
      <ul>
        <li>Điểm <code>P</code> nằm ngoài cả ba đường tròn; trên cát tuyến <code>PAB</code> có <code>PA = 4 cm &lt; 9 cm = PB</code> nên <code>A</code> nằm giữa <code>P</code> và <code>B</code>; không mất tổng quát gọi <code>C</code> là điểm nằm giữa <code>P</code> và <code>D</code> trên cát tuyến <code>PCD</code>.</li>
        <li>Vì tứ giác <code>ABDC</code> nội tiếp <code>(O₂)</code> nên <code>∠ACD + ∠ABD = 180°</code>; kết hợp <code>∠PCA + ∠ACD = 180°</code> (hai góc kề bù) suy ra <code>∠PCA = ∠PBD</code>.</li>
        <li>Xét <code>△PAC</code> và <code>△PDB</code> có góc <code>∠P</code> chung và <code>∠PCA = ∠PBD</code> ⇒ <code>△PAC ~ △PDB (g.g)</code>:</li>
      </ul>
      <div class="math-block">${frac('PA', 'PD')} = ${frac('PC', 'PB')} &nbsp;⇔&nbsp; PC · PD = PA · PB = 4 × 9 = 36</div>
      <p>✅ <b>Chốt Bước 1:</b> Tích hai đoạn cát tuyến từ <code>P</code> tới đường tròn <code>(O₂)</code> trên cả hai nhánh đều bằng <code>36</code>.</p>
      <p><b>Bước 2 (Sử dụng kỹ thuật "Điểm trùng điểm" trên tia <code>PE</code> đối với hai đường tròn <code>(O₁)</code> và <code>(O₃)</code>):</b> Sai lầm phổ biến nhất của học sinh là ngộ nhận thẳng <code>P, E, F</code> thẳng hàng rồi mới viết <code>PE · PF = PA · PB</code> (trong khi đề bài bắt <b>chứng minh</b> đường thẳng <code>EF</code> đi qua <code>P</code>!). Kỹ thuật chuẩn mực tuyệt đối là dựng tia <code>PE</code> và gọi riêng giao điểm thứ hai trên từng đường tròn:</p>
      <ul>
        <li>Xét tia <code>PE</code> đối với đường tròn <code>(O₁)</code> (chứa <code>A, B, E</code>): vì <code>P</code> nằm ngoài <code>(O₁)</code> và <code>PE² = 3² = 9 ≠ 36 = PA · PB</code> nên <code>PE</code> không phải tiếp tuyến của <code>(O₁)</code>, do đó tia <code>PE</code> cắt <code>(O₁)</code> tại điểm thứ hai <code>F₁</code> (khác <code>E</code>). Áp dụng hệ thức hai cát tuyến <code>PAB</code> và <code>PEF₁</code> trong <code>(O₁)</code>: <code>PE · PF₁ = PA · PB = 36</code>.</li>
        <li>Xét chính tia <code>PE</code> đó đối với đường tròn <code>(O₃)</code> (chứa <code>C, D, E</code>): tương tự, vì <code>PE² = 9 ≠ 36 = PC · PD</code> nên tia <code>PE</code> cắt <code>(O₃)</code> tại điểm thứ hai <code>F₃</code> (khác <code>E</code>), thỏa mãn hệ thức hai cát tuyến trong <code>(O₃)</code>: <code>PE · PF₃ = PC · PD = 36</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Cả hai điểm <code>F₁</code> và <code>F₃</code> đều nằm trên cùng một tia <code>PE</code> và cùng thỏa mãn tích với <code>PE = 3 cm</code> bằng <code>36</code>.</p>
      <p><b>Bước 3 (Chứng minh <code>F₁ ≡ F₃ ≡ F</code> khẳng định <code>P, E, F</code> thẳng hàng và tính <code>PF</code>):</b></p>
      <div class="math-block">PF₁ = ${frac('36', 'PE')} = ${frac('36', '3')} = 12 &nbsp;(cm) &nbsp;&nbsp;và&nbsp;&nbsp; PF₃ = ${frac('36', 'PE')} = ${frac('36', '3')} = 12 &nbsp;(cm)</div>
      <ul>
        <li>Trên cùng một tia gốc <code>P</code> (tia <code>PE</code>), có duy nhất một điểm cách gốc <code>P</code> một khoảng bằng <code>12 cm</code> ⇒ bắt buộc hai điểm <code>F₁</code> và <code>F₃</code> phải <b>trùng khít nhau</b> (<code>F₁ ≡ F₃</code>), đồng thời khác điểm <code>E</code> (vì <code>12 cm ≠ 3 cm</code>)!</li>
        <li>Điểm chung <code>F₁ ≡ F₃</code> này vừa nằm trên <code>(O₁)</code> vừa nằm trên <code>(O₃)</code> và khác <code>E</code>, trong khi hai đường tròn <code>(O₁), (O₃)</code> chỉ cắt nhau tại hai điểm <code>E</code> và <code>F</code> ⇒ suy ra <code>F₁ ≡ F₃ ≡ F</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Điểm <code>F</code> thuộc tia <code>PE</code> (nghĩa là đường thẳng <code>EF</code> đi qua <code>P</code>) và độ dài <code>PF = 12 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu cả ba dây chung đi qua tâm đẳng phương <code>P</code>: <code>PA · PB = 4 × 9 = 36</code>, <code>PC · PD = 36</code>, <code>PE · PF = 3 × 12 = 36</code> (nhất quán tuyệt đối!). Vậy <b><code>PF = 12 cm</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh công thức Phương tích đại số <code>PX · PY = PO² − R²</code> bằng Định lý Pythagoras):</b> Với một đường tròn <code>(O; R)</code> bất kỳ và cát tuyến từ điểm <code>P</code> ở ngoài cắt đường tròn tại <code>X, Y</code> (<code>X</code> giữa <code>P, Y</code>), hạ <code>OM ⊥ XY</code> tại trung điểm <code>M</code> (<code>MX = MY</code>). Khi đó <code>PX = PM − MX</code>, <code>PY = PM + MX</code>, áp dụng hiệu hai bình phương và Pythagoras trong <code>△OMP, △OMX</code>:</p>
      <div class="math-block">PX · PY = PM² − MX² = (PO² − OM²) − (R² − OM²) = PO² − R²</div>
      <p><b>Bước 2 (Bắc cầu đẳng thức qua ba đường tròn để chứng minh <code>P</code> thuộc Trục đẳng phương <code>EF</code>):</b></p>
      <ul>
        <li>Vì cát tuyến <code>PAB</code> chung cho <code>(O₁; R₁)</code> và <code>(O₂; R₂)</code> nên: <code>PO₁² − R₁² = PO₂² − R₂² = PA · PB = 4 × 9 = 36</code>.</li>
        <li>Vì cát tuyến <code>PCD</code> chung cho <code>(O₂; R₂)</code> và <code>(O₃; R₃)</code> nên: <code>PO₂² − R₂² = PO₃² − R₃² = 36</code>.</li>
        <li>Bắc cầu suy ra <code>PO₁² − R₁² = PO₃² − R₃² = 36</code>! Mặt khác, tập hợp mọi điểm <code>Q</code> trên mặt phẳng thỏa <code>QO₁² − R₁² = QO₃² − R₃²</code> là một đường thẳng duy nhất vuông góc với <code>O₁O₃</code>; vì <code>E</code> và <code>F</code> đều nằm trên cả hai đường tròn (cho hiệu bằng <code>0 = 0</code>) nên đường thẳng quỹ tích đó chính là <b>đường thẳng <code>EF</code></b>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Do <code>P</code> thỏa mãn phương trình quỹ tích của đường thẳng <code>EF</code> nên <code>EF</code> chắc chắn đi qua <code>P</code>, và áp dụng lại công thức phương tích trên cát tuyến <code>PEF</code> cho <code>PE · PF = PO₁² − R₁² = 36 ⇒ PF = ${frac('36', '3')} = <b>12 cm</b></code>, khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('415-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>4/9</b> (tỉ số tối giản <code>${frac('HC', 'HD')} = ${frac('4', '9')}</code>). Trong <code>△MAO</code> vuông có <code>MA² = 15² − 9² = 144 = MH · MO = MC · MD ⇒ MD = 18 cm</code>; hai cặp đồng dạng <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC</code> cho <code>${frac('HC', 'HD')} = ${frac('MC', 'MD')} = ${frac('4', '9')}</code>.`,
    answerCalcHtml: `Tính <code>MA² = 15² − 9² = 144 ⇒ MD = ${frac('144', '8')} = 18 cm</code>. Từ <code>MC · MD = MH · MO</code> có <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC ⇒ ${frac('HC', 'HD')} = ${frac('8', '18')} = <b>4/9</b></code>.`,
    answerVerifyHtml: `Kiểm chứng độ dài thực tế: <code>HC = ${frac('8 × 9', '15')} = 4.8 cm</code> và <code>HD = ${frac('18 × 9', '15')} = 10.8 cm</code> (thỏa bất đẳng thức tam giác với <code>CD = 10 cm</code>), tỉ số <code>${frac('4.8', '10.8')} = ${frac('4', '9')}</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính bình phương tiếp tuyến <code>MA²</code>, đoạn cát tuyến <code>MD</code> và kiểm tra sự tồn tại cấu hình):</b> Xét tiếp tuyến <code>MA</code> kẻ từ <code>M</code> tới đường tròn <code>(O; R = 9 cm)</code> với <code>MO = 15 cm</code>:</p>
      <ul>
        <li>Vì <code>MA</code> tiếp xúc với <code>(O)</code> tại <code>A</code> nên <code>OA ⊥ MA</code>. Theo Định lý Pythagoras trong tam giác vuông <code>△MAO</code> vuông tại <code>A</code>: <code>MA² = MO² − OA² = 15² − 9² = 225 − 81 = 144 ⇒ MA = 12 cm</code>.</li>
        <li><i>Kiểm tra điều kiện cát tuyến hợp lệ:</i> Khoảng cách ngắn nhất từ <code>M</code> tới <code>(O)</code> là <code>MO − R = 15 − 9 = 6 cm</code>; vì <code>6 &lt; MC = 8 &lt; 12 = MA</code> nên cát tuyến <code>MCD</code> hoàn toàn tồn tại và không đi qua tâm <code>O</code>!</li>
        <li>Xét <code>△MAC</code> và <code>△MDA</code> có góc <code>∠AMC</code> chung và <code>∠MAC = ∠MDA</code> (góc tạo bởi tia tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn cung nhỏ <code>AC</code>) ⇒ <code>△MAC ~ △MDA (g.g)</code>:</li>
      </ul>
      <div class="math-block">${frac('MC', 'MA')} = ${frac('MA', 'MD')} &nbsp;⇔&nbsp; MC · MD = MA² = 144 &nbsp;⇒&nbsp; MD = ${frac('144', '8')} = 18 &nbsp;(cm)</div>
      <p>✅ <b>Chốt Bước 1:</b> Xác định được <code>MA² = 144</code> và hai đoạn cát tuyến từ <code>M</code> là <code>MC = 8 cm</code>, <code>MD = 18 cm</code>.</p>
      <p><b>Bước 2 (Thiết lập đẳng thức cầu nối <code>MC · MD = MH · MO</code> và chứng minh cặp tam giác đồng dạng kép):</b> Đây là bước bản lề kinh điển nhất của mọi câu hình cuối thi vào 10 Chuyên Toán:</p>
      <ul>
        <li>Theo tính chất hai tiếp tuyến cắt nhau có <code>MA = MB</code>, kết hợp <code>OA = OB = R</code> suy ra <code>MO</code> là đường trung trực của dây tiếp điểm <code>AB</code> ⇒ <code>AB ⊥ MO</code> tại <code>H</code>.</li>
        <li>Áp dụng hệ thức lượng trong tam giác vuông <code>△MAO</code> vuông tại <code>A</code> có đường cao <code>AH</code>: <code>MH · MO = MA²</code>. Bắc cầu với Bước 1 thu được đẳng thức trung tâm: <b><code>MC · MD = MH · MO</code></b> (<code>= 144</code>)!</li>
        <li>Từ <code>MC · MD = MH · MO</code> lập tỉ lệ thức thứ nhất <code>${frac('MC', 'MO')} = ${frac('MH', 'MD')}</code>; kết hợp góc xen giữa <code>∠CMO</code> chung ⇒ <b><code>△MCH ~ △MOD (c.g.c)</code></b>.</li>
        <li>Cũng từ <code>MC · MD = MH · MO</code> lập tỉ lệ thức đảo <code>${frac('MD', 'MO')} = ${frac('MH', 'MC')}</code>; kết hợp góc xen giữa <code>∠DMO</code> chung ⇒ <b><code>△MDH ~ △MOC (c.g.c)</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Chứng minh được hai cặp tam giác đồng dạng đối xứng <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC</code>.</p>
      <p><b>Bước 3 (Rút <code>HC, HD</code> theo bán kính <code>R = OC = OD</code> và lập tỉ số tối giản):</b></p>
      <ul>
        <li>Từ <code>△MCH ~ △MOD</code> suy ra tỉ số cặp cạnh tương ứng thứ ba: <code>${frac('HC', 'OD')} = ${frac('MC', 'MO')} ⇒ HC = ${frac('MC · R', 'MO')}</code> (vì <code>OD = R</code>).</li>
        <li>Từ <code>△MDH ~ △MOC</code> suy ra tỉ số cặp cạnh tương ứng thứ ba: <code>${frac('HD', 'OC')} = ${frac('MD', 'MO')} ⇒ HD = ${frac('MD · R', 'MO')}</code> (vì <code>OC = R</code>).</li>
        <li>Chia vế theo vế hai biểu thức dương của <code>HC</code> và <code>HD</code>, thừa số <code>${frac('R', 'MO')}</code> ở tử và mẫu tự giản ước sạch sẽ:</li>
      </ul>
      <div class="math-block">${frac('HC', 'HD')} = ${frac('(MC · R) / MO', '(MD · R) / MO')} = ${frac('MC', 'MD')} = ${frac('8', '18')} = ${frac('4', '9')}</div>
      <p>✅ <b>Chốt Bước 3:</b> Tỉ số <code>${frac('HC', 'HD')}</code> bằng đúng phân số tối giản <code>${frac('4', '9')}</code> (vì <code>ƯCLN(4, 9) = 1</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng độ dài tường minh &amp; Kết luận):</b> Thay <code>R = 9, MO = 15</code> vào công thức Bước 3 tính được <code>HC = ${frac('8 × 9', '15')} = ${frac('24', '5')} = 4.8 cm</code> và <code>HD = ${frac('18 × 9', '15')} = ${frac('54', '5')} = 10.8 cm</code>; kiểm tra với dây <code>CD = 18 − 8 = 10 cm</code> thỏa mãn bất đẳng thức tam giác <code>4.8 + 10 = 14.8 &gt; 10.8</code> và tỉ số <code>${frac('24/5', '54/5')} = ${frac('4', '9')}</code> khớp 100%! Vậy đáp số là <b><code>4/9</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh tứ giác <code>CHOD</code> nội tiếp từ hệ thức <code>MC · MD = MH · MO</code>):</b> Giống Bước 1–2 của Cách 1, ta có <code>MA² = 15² − 9² = 144 ⇒ MD = ${frac('144', '8')} = 18 cm</code>, và từ <code>MC · MD = MH · MO</code> suy ra <code>△MCH ~ △MOD (c.g.c)</code>. Từ cặp đồng dạng này ta thu được hai góc tương ứng bằng nhau: <code>∠MHC = ∠MDO</code> (chính là <code>∠CDO</code>). Xét tứ giác <code>CHOD</code> có góc ngoài tại đỉnh <code>H</code> bằng góc trong tại đỉnh đối diện <code>D</code> nên <b>tứ giác <code>CHOD</code> nội tiếp</b>!</p>
      <p><b>Bước 2 (Chứng minh dây tiếp điểm <code>AB</code> là phân giác trong và <code>HM</code> là phân giác ngoài của <code>∠CHD</code>):</b></p>
      <ul>
        <li>Trong đường tròn ngoại tiếp tứ giác <code>CHOD</code>, hai góc nội tiếp cùng chắn cung <code>OC</code> bằng nhau: <code>∠OHD = ∠OCD</code>.</li>
        <li>Mặt khác tam giác <code>△OCD</code> cân tại tâm <code>O</code> (<code>OC = OD = R</code>) nên <code>∠OCD = ∠CDO</code>. Bắc cầu suy ra <b><code>∠MHC = ∠OHD</code></b>!</li>
        <li>Gọi <code>I</code> là giao điểm của dây <code>AB</code> với đoạn <code>CD</code>: vì <code>AB ⊥ MO</code> tại <code>H</code> nên <code>∠MHI = ∠OHI = 90°</code>; trừ hai góc bằng nhau <code>∠MHC = ∠OHD</code> được <code>∠IHC = ∠IHD</code> ⇒ trong <code>△HCD</code>, <code>HI</code> là <b>phân giác trong</b> còn đường vuông góc <code>HM</code> chính là <b>phân giác ngoài</b> tại đỉnh <code>H</code>!</li>
      </ul>
      <div class="math-block">Định lý đường phân giác ngoài HM trong △HCD: &nbsp; ${frac('HC', 'HD')} = ${frac('MC', 'MD')} = ${frac('8', '18')} = ${frac('4', '9')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính chất phân giác của tứ giác nội tiếp <code>CHOD</code> giải thích bản chất hình học sâu sắc vì sao <code>${frac('HC', 'HD')}</code> luôn bằng <code>${frac('MC', 'MD')}</code>, xác nhận phân số tối giản <b><code>4/9</code></b> khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('408-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>k<sub>min</sub> = 6</b> (hoặc <b>6</b>). Mỗi bước tô ô kề <code>m ≥ 2</code> ô đỏ làm chu vi vùng đỏ biến thiên <code>ΔP = 4 − 2m ≤ 0</code> (không tăng), nên <code>24 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k ⇒ k ≥ 6</code>; đạt dấu bằng khi tô 6 ô đường chéo chính.`,
    answerCalcHtml: `Mỗi bước tô có <code>m ≥ 2</code> nên <code>ΔP = 4 − 2m ≤ 0</code>. Khi phủ kín bảng <code>6 × 6</code>: <code>24 ≤ 4k ⇒ k ≥ 6</code>; chọn 6 ô đường chéo đạt <b><code>k = 6</code></b>.`,
    answerVerifyHtml: `Kiểm chứng hai chiều: mọi <code>k ≤ 5</code> có <code>P<sub>đầu</sub> ≤ 20 &lt; 24</code> bất khả thi; với 6 ô chéo <code>(1,1)..(6,6)</code>, các lớp đường chéo <code>|i − j| = 1..5</code> lần lượt hóa đỏ đủ <code>36/36</code> ô.`,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện đại lượng đơn biến — Chứng minh Chu vi vùng đỏ <code>P</code> không bao giờ tăng):</b> Đây là bài toán Cực trị Tổ hợp điểm 10 đề Chuyên Toán Hà Nội. Trong các bài toán cực trị rời rạc ("tìm giá trị nhỏ nhất của <code>k</code>"), một lời giải hoàn chỉnh bắt buộc phải gồm đủ <b>2 phần</b>: (1) Dùng bất biến/đơn biến chứng minh chặn dưới <code>k ≥ k₀</code>, và (2) Chỉ ra một cấu hình <code>k₀</code> ô cụ thể thực sự phủ kín được bảng! Ta coi mỗi ô vuông của bảng <code>6 × 6</code> có cạnh bằng <code>1</code> và gọi <code>P</code> là <b>chu vi của vùng các ô đỏ</b> (tổng độ dài các cạnh đơn vị nằm trên ranh giới giữa ô đỏ với ô trắng hoặc mép ngoài bảng):</p>
      <ul>
        <li>Xét một bước tô bất kỳ khi một ô trắng <code>X</code> chuyển sang màu đỏ. Theo luật của đề bài, lúc đó <code>X</code> phải kề cạnh với <code>m</code> ô đã đỏ từ trước, với <code>m ∈ {2, 3, 4}</code>.</li>
        <li>Khi <code>X</code> hóa đỏ, <code>m</code> cạnh chung giữa <code>X</code> và <code>m</code> ô đỏ láng giềng chìm vào nội bộ vùng đỏ nên <b>bị mất đi khỏi chu vi</b> (làm giảm <code>m</code> đơn vị).</li>
        <li>Đồng thời, <code>4 − m</code> cạnh còn lại của <code>X</code> chưa kề ô đỏ nào trở thành <b>đường biên mới</b> của vùng đỏ (làm tăng <code>4 − m</code> đơn vị).</li>
      </ul>
      <div class="math-block">ΔP = (4 − m) − m = 4 − 2m ≤ 4 − 2 × 2 = 0 &nbsp;&nbsp;(vì m ≥ 2)</div>
      <p>✅ <b>Chốt Bước 1:</b> Sau mỗi bước lan truyền, chu vi vùng đỏ chỉ có thể giữ nguyên (<code>m = 2 ⇒ ΔP = 0</code>) hoặc giảm xuống (<code>m ∈ {3, 4} ⇒ ΔP &lt; 0</code>), tuyệt đối không bao giờ tăng!</p>
      <p><b>Bước 2 (So sánh chu vi trạng thái đầu và trạng thái cuối để thiết lập chặn dưới <code>k ≥ 6</code>):</b></p>
      <ul>
        <li><b>Trạng thái đầu:</b> Có <code>k</code> ô vuông đơn vị được tô đỏ. Mỗi ô vuông có <code>4</code> cạnh nên tổng chu vi ban đầu tối đa bằng <code>4k</code> (đạt <code>4k</code> khi không có hai ô đỏ ban đầu nào chung cạnh): <code>P<sub>đầu</sub> ≤ 4k</code>.</li>
        <li><b>Trạng thái cuối:</b> Giả sử sau hữu hạn bước toàn bộ <code>36</code> ô của bảng <code>6 × 6</code> đều hóa đỏ. Lúc này vùng đỏ chính là hình vuông lớn kích thước <code>6 × 6</code>, có chu vi bằng <code>P<sub>cuối</sub> = 4 × 6 = 24</code>.</li>
        <li>Áp dụng tính không tăng của chu vi xuyên suốt quá trình:</li>
      </ul>
      <div class="math-block">24 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k &nbsp;⇒&nbsp; 4k ≥ 24 &nbsp;⇔&nbsp; k ≥ 6</div>
      <p>✅ <b>Chốt Bước 2:</b> Với mọi <code>k ≤ 5</code> thì <code>P<sub>đầu</sub> ≤ 20 &lt; 24</code> nên chắc chắn không tồn tại cách tô nào phủ kín được bảng; vậy điều kiện cần là <code>k ≥ 6</code>.</p>
      <p><b>Bước 3 (Xây dựng cấu hình tường minh <code>k = 6</code> ô trên đường chéo chính chứng minh điều kiện đủ):</b> Đánh tọa độ các ô theo <code>(hàng i, cột j)</code> với <code>1 ≤ i, j ≤ 6</code>. Ban đầu ta tô đỏ đúng <b><code>6</code> ô trên đường chéo chính</b>: <code>(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)</code>. Theo dõi quá trình lan truyền theo từng lớp khoảng cách <code>d = |i − j|</code>:</p>
      <ul>
        <li><b>Đợt 1 (lớp <code>|i − j| = 1</code>, gồm 10 ô):</b> Mọi ô dạng <code>(i, i + 1)</code> đều kề cạnh trái với <code>(i, i)</code> và cạnh dưới với <code>(i + 1, i + 1)</code>; mọi ô dạng <code>(i + 1, i)</code> kề cạnh trên với <code>(i, i)</code> và cạnh phải với <code>(i + 1, i + 1)</code> (đều kề 2 ô đỏ!) ⇒ cả 10 ô này hóa đỏ.</li>
        <li><b>Quy nạp các đợt <code>d = 2, 3, 4, 5</code>:</b> Khi mọi ô có <code>|i − j| ≤ d − 1</code> đã đỏ, mỗi ô <code>(i, j)</code> có <code>j − i = d</code> đều kề cạnh trái với <code>(i, j − 1)</code> và cạnh dưới với <code>(i + 1, j)</code> (cả hai đều có hiệu tọa độ bằng <code>d − 1</code> nên đã đỏ!), và đối xứng cho <code>i − j = d</code> ⇒ lần lượt các lớp <code>d = 2</code> (8 ô), <code>d = 3</code> (6 ô), <code>d = 4</code> (4 ô), <code>d = 5</code> (2 ô góc <code>(1,6), (6,1)</code>) hóa đỏ phủ kín đủ <code>6 + 10 + 8 + 6 + 4 + 2 = 36</code> ô!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Chỉ ra tường minh cách tô <code>k = 6</code> ô phủ kín 100% bảng <code>6 × 6</code> sau 5 đợt lan truyền.</p>
      <p><b>Bước 4 (Thử lại tính bảo toàn chu vi trên cấu hình đường chéo &amp; Kết luận):</b> Sáu ô đường chéo chỉ chạm nhau ở đỉnh góc (không chung cạnh) nên <code>P<sub>đầu</sub> = 6 × 4 = 24</code>; ở mỗi bước trong 30 bước tô tiếp theo mỗi ô mới đều kề đúng <code>m = 2</code> ô đỏ nên <code>ΔP = 0</code> giữ nguyên chu vi <code>24 = P<sub>cuối</sub></code> từ đầu đến cuối! Vậy giá trị nhỏ nhất cần tìm là <b><code>k = 6</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Thiết lập đơn biến Đồ thị <code>I = 2V − E</code> không cần sử dụng khái niệm hình học chu vi):</b> Ta mô hình hóa quá trình tô màu bằng hai số đếm thuần đại số: tại mỗi thời điểm, gọi <code>V</code> là tổng số ô đã được tô đỏ và <code>E</code> là số cặp hai ô đỏ kề cạnh nhau. Xét đại lượng <code>I = 2V − E</code>.</p>
      <p><b>Bước 2 (Chứng minh <code>I</code> không tăng và đối chiếu giá trị đầu – cuối):</b></p>
      <ul>
        <li>Ở thời điểm đầu có <code>V₀ = k</code> ô đỏ và <code>E₀ ≥ 0</code> cặp cạnh kề, nên <code>I<sub>đầu</sub> = 2k − E₀ ≤ 2k</code>.</li>
        <li>Mỗi khi tô đỏ thêm <code>1</code> ô mới (<code>ΔV = +1</code>), ô đó phải kề cạnh với ít nhất <code>2</code> ô đã đỏ nên tạo thêm ít nhất <code>2</code> cặp cạnh kề đỏ mới (<code>ΔE ≥ +2</code>). Độ biến thiên là <code>ΔI = 2ΔV − ΔE ≤ 2(1) − 2 = 0</code> ⇒ <code>I</code> không bao giờ tăng!</li>
        <li>Khi phủ kín toàn bộ bảng <code>6 × 6</code>: tổng số ô đỏ là <code>V<sub>cuối</sub> = 36</code>; tổng số cặp ô kề cạnh ngang (6 hàng × 5 cặp) cộng dọc (6 cột × 5 cặp) là <code>E<sub>cuối</sub> = 30 + 30 = 60</code>:</li>
      </ul>
      <div class="math-block">I<sub>cuối</sub> = 2 × 36 − 60 = 12 ≤ I<sub>đầu</sub> ≤ 2k &nbsp;⇒&nbsp; 2k ≥ 12 &nbsp;⇔&nbsp; k ≥ 6</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kết hợp với cấu hình 6 ô trên đường chéo chính <code>(1,1)..(6,6)</code> (có <code>V₀ = 6, E₀ = 0 ⇒ I<sub>đầu</sub> = 12</code> và mỗi bước thêm đúng <code>ΔE = 2</code>), hai chiều cần – đủ chốt chặt <b><code>k = 6</code></b> khớp 100% với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phân tích Bất biến Khung chữ nhật bao ngoài và cảnh báo bẫy "Chỉ có chu vi ≥ 24 là đủ"):</b> Một tính chất bất biến cực hay khác của quy tắc "kề ≥ 2 ô đỏ" là: nếu ở một thời điểm nào đó tồn tại một hàng trống (hoặc một cột trống) ở rìa ngoài hoàn toàn chưa có ô đỏ nào, thì hàng/cột đó <b>vĩnh viễn không bao giờ có ô nào được tô đỏ</b>!</p>
      <p><b>Bước 2 (Chứng minh bất biến rìa trống và xây dựng phản ví dụ 30 ô vẫn thất bại):</b></p>
      <ul>
        <li>Giả sử hàng 1 trên cùng đang trắng hoàn toàn (tất cả ô đỏ đều nằm trong 5 hàng dưới từ hàng 2 đến hàng 6, kể cả khi bạn tô đỏ kín cả <code>5 × 6 = 30</code> ô dưới!).</li>
        <li>Khi đó mọi ô ở hàng 1 chỉ có tối đa <code>1</code> láng giềng thuộc vùng hàng 2..6 (là ô ngay dưới chân nó), còn hai ô trái – phải cùng nằm trên hàng 1 đều đang trắng ⇒ không có bất kỳ ô nào ở hàng 1 đạt ngưỡng <code>≥ 2</code> láng giềng đỏ, quá trình đóng băng ngay lập tức!</li>
      </ul>
      <div class="math-block">Điều kiện cần kép: &nbsp; P<sub>đầu</sub> ≥ 24 &nbsp;&nbsp;VÀ&nbsp;&nbsp; Khung bao nhỏ nhất của tập ô đầu phải phủ đủ 6 hàng × 6 cột</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Hoán vị Rooks):</b> Tập <code>6</code> ô trên đường chéo chính (hoặc tổng quát hơn: một số cấu hình 6 quân xe không ăn nhau thỏa mãn tính liên thông chéo bậc thang như đường chéo chính / đường chéo phụ) vừa đảm bảo mỗi hàng và mỗi cột đều có mặt đúng 1 ô ban đầu, vừa đạt chu vi tối đa <code>6 × 4 = 24</code>, khẳng định <b><code>k = 6</code></b> là giá trị nhỏ nhất tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('408-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>70 học sinh</b> (hoặc <b>70</b>; khi Trường A có <code>30</code> và Trường B có <code>40</code> học sinh). Đếm hai chiều cặp quen chéo cho <code>4a = 3b ⇒ a = 3t, b = 4t</code>; bổ đề bắt tay nội bộ Trường A ép <code>t = 2m</code> chẵn nên <code>14m ≤ 80 ⇒ max = 70</code>.`,
    answerCalcHtml: `Đếm cặp quen A–B: <code>4a = 3b ⇒ a = 3t, b = 4t</code>. Nội bộ A có tổng bậc <code>5a = 15t</code> chẵn nên <code>t = 2m ⇒ a + b = 14m ≤ 80 ⇒ max = <b>70</b></code>.`,
    answerVerifyHtml: `Kiểm chứng mô hình <code>a = 30, b = 40</code> (tổng <code>70 ≤ 80</code>): xếp 30 bạn A thành 5 nhóm <code>K₆</code> quen đủ, và ghép 10 cặp nhóm <code>(3 bạn A, 4 bạn B)</code> quen chéo hoàn toàn.`,
    solutionHtml: `
      <p><b>Bước 1 (Đếm bằng hai cách số mối quen biết chéo giữa hai trường để tìm tỉ lệ <code>a : b</code>):</b> Gọi <code>a</code> và <code>b</code> lần lượt là số học sinh của Trường A và Trường B tham dự buổi liên hoan. Vì đề bài cho cả hai trường đều có học sinh tham dự nên <code>a, b ∈ ℕ*</code>, và quan hệ quen biết luôn có tính đối xứng hai chiều (bạn X quen bạn Y thì bạn Y cũng quen bạn X). Ta đếm tổng số cặp quen nhau <code>E<sub>AB</sub></code> gồm 1 học sinh Trường A và 1 học sinh Trường B bằng hai cách:</p>
      <ul>
        <li><b>Đếm từ phía Trường A:</b> Có <code>a</code> học sinh Trường A, theo giả thiết (ii) mỗi học sinh này quen đúng <code>4</code> học sinh Trường B ⇒ tổng số cặp là <code>E<sub>AB</sub> = 4a</code>.</li>
        <li><b>Đếm từ phía Trường B:</b> Có <code>b</code> học sinh Trường B, theo giả thiết (iii) mỗi học sinh này quen đúng <code>3</code> học sinh Trường A ⇒ tổng số cặp là <code>E<sub>AB</sub> = 3b</code>.</li>
      </ul>
      <div class="math-block">4a = 3b &nbsp;&nbsp;(với a, b ∈ ℕ* và ƯCLN(4, 3) = 1)</div>
      <ul>
        <li>Vì <code>3</code> và <code>4</code> nguyên tố cùng nhau nên từ <code>4a = 3b</code> suy ra <code>a</code> phải chia hết cho <code>3</code>: đặt <code>a = 3t</code> (<code>t ∈ ℕ*</code>), thay vào được <code>4(3t) = 3b ⇒ b = 4t</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Quân số hai trường luôn phải tuân theo tỉ lệ <code>a = 3t</code> và <code>b = 4t</code> (tổng <code>a + b = 7t</code>).</p>
      <p><b>Bước 2 (Khai thác Bổ đề Bắt tay trong nội bộ Trường A để phát hiện bẫy chẵn – lẻ của <code>t</code>):</b> Nếu dừng ở Bước 1 và lấy bội lớn nhất của <code>7</code> không quá <code>80</code> là <code>7 × 11 = 77</code> thì sẽ <b>sai hoàn toàn</b> vì chưa dùng giả thiết (i)! Hãy xét riêng các mối quen biết chỉ giữa các học sinh Trường A với nhau:</p>
      <ul>
        <li>Theo giả thiết (i), mỗi bạn trong số <code>a</code> học sinh Trường A quen đúng <code>5</code> học sinh khác cũng của Trường A.</li>
        <li>Nếu cộng số người quen cùng trường của tất cả <code>a</code> học sinh Trường A lại ta được tổng <code>5a</code>. Trong tổng này, mỗi cặp quen nhau <code>{u, v}</code> bên trong Trường A được đếm đúng <b><code>2</code> lần</b> (1 lần từ <code>u</code>, 1 lần từ <code>v</code>).</li>
        <li>Do đó số cặp quen nội bộ Trường A là <code>${frac('5a', '2')}</code>, bắt buộc tích <code>5a</code> phải là một <b>số chẵn</b>! Vì <code>5</code> lẻ nên <code>a = 3t</code> phải chẵn, và vì <code>3</code> lẻ nên <b><code>t</code> bắt buộc là số nguyên dương chẵn</b>: đặt <code>t = 2m</code> (<code>m ∈ ℕ*</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Tham số <code>t = 2m</code> phải chẵn, nên <code>a = 6m</code>, <code>b = 8m</code> và tổng quân số bắt buộc là bội của <code>14</code>: <code>a + b = 14m</code>!</p>
      <p><b>Bước 3 (Giải điều kiện chặn trên <code>≤ 80</code> và xây dựng mô hình thực tế cho <code>m = 5</code>):</b></p>
      <div class="math-block">a + b = 14m ≤ 80 &nbsp;⇒&nbsp; m ≤ ${frac('80', '14')} = ${frac('40', '7')} = 5 + ${frac('5', '7')} &nbsp;⇒&nbsp; m ≤ 5 &nbsp;⇒&nbsp; a + b ≤ 14 × 5 = 70</div>
      <p>Để khẳng định giá trị lớn nhất thật sự bằng <code>70</code> (chứ không nhỏ hơn!), ta chỉ rõ một cấu hình quen biết hợp lệ cho <code>m = 5</code> (gồm <code>a = 30</code> học sinh A và <code>b = 40</code> học sinh B):</p>
      <ul>
        <li><b>Thỏa điều kiện (i) trong nội bộ Trường A:</b> Chia <code>30</code> học sinh A thành <code>5</code> nhóm rời nhau, mỗi nhóm <code>6</code> bạn, và cho 6 bạn trong cùng một nhóm đôi một quen nhau hết (không quen sang nhóm A khác) ⇒ mỗi bạn A quen đúng <code>6 − 1 = 5</code> bạn cùng trường A!</li>
        <li><b>Thỏa điều kiện (ii) và (iii) giữa hai trường:</b> Chia <code>30</code> học sinh A thành <code>10</code> tổ <code>A₁, ..., A₁₀</code> (mỗi tổ <code>3</code> bạn) và chia <code>40</code> học sinh B thành <code>10</code> tổ <code>B₁, ..., B₁₀</code> (mỗi tổ <code>4</code> bạn). Với mỗi <code>i = 1..10</code>, cho mọi bạn thuộc tổ <code>Aᵢ</code> quen tất cả các bạn thuộc tổ <code>Bᵢ</code> (không quen tổ chỉ số khác) ⇒ mỗi bạn A quen đúng <code>4</code> bạn B, mỗi bạn B quen đúng <code>3</code> bạn A!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cấu hình <code>30 + 40 = 70</code> học sinh tồn tại hoàn hảo và đạt đúng cận trên <code>70</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên cấu hình <code>(30, 40)</code>: tổng <code>70 ≤ 80</code> (iv ✓), số cặp quen nội bộ A là <code>5 × ${frac('6 × 5', '2')} = 75 = ${frac('30 × 5', '2')}</code> (i ✓), số cặp quen chéo là <code>10 × (3 × 4) = 120 = 30 × 4 = 40 × 3</code> (ii, iii ✓). Vậy tổng số học sinh lớn nhất có thể là <b><code>70</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Mô hình hóa bằng Lý thuyết Đồ thị và tìm Cấu hình Hạt nhân tối tiểu):</b> Biểu diễn mỗi học sinh là một đỉnh và mỗi mối quen biết là một cạnh vô hướng. Đồ thị gồm hai tập đỉnh rời nhau <code>V<sub>A</sub></code> (<code>|V<sub>A</sub>| = a</code>) và <code>V<sub>B</sub></code> (<code>|V<sub>B</sub>| = b</code>):</p>
      <ul>
        <li>Đồ thị con hai phía nối giữa <code>V<sub>A</sub></code> và <code>V<sub>B</sub></code> có bậc các đỉnh bên A đều bằng <code>4</code> và bên B đều bằng <code>3</code>, nên số cạnh hai phía là <code>4a = 3b ⇒ (a, b) = (3t, 4t)</code>.</li>
        <li>Đồ thị con cảm sinh trên <code>V<sub>A</sub></code> là một đồ thị đều bậc <code>5</code> gồm <code>a = 3t</code> đỉnh. Theo Định lý tổng bậc Euler <code>∑ deg = 2|E|</code>, một đồ thị đều bậc lẻ chỉ tồn tại khi số đỉnh là số chẵn (và <code>≥ 6</code>): <code>3t</code> chẵn <code>⇒ t = 2m (m ≥ 1)</code>.</li>
      </ul>
      <div class="math-block">(a, b) = m · (6, 8) &nbsp;⇒&nbsp; Tổng số đỉnh N = 14m ≤ 80 &nbsp;⇒&nbsp; m<sub>max</sub> = ⌊${frac('80', '14')}⌋ = 5</div>
      <p><b>Bước 2 (Kiến tạo 1 cụm Hạt nhân <code>m = 1</code> gồm 14 đỉnh rồi nhân bản 5 lần độc lập):</b> Tại <code>m = 1</code> (<code>6</code> đỉnh A, <code>8</code> đỉnh B), lấy đồ thị đầy đủ <code>K₆</code> cho 6 đỉnh A (mỗi đỉnh bậc 5); sau đó tách 6 đỉnh A thành <code>2</code> nhóm 3 đỉnh và tách 8 đỉnh B thành <code>2</code> nhóm 4 đỉnh, dựng hai đồ thị hai phía đầy đủ <code>K₃,₄</code> rời nhau!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đặt <code>5</code> bản sao hoàn toàn độc lập của cụm hạt nhân 14 đỉnh cạnh nhau (không nối cạnh nào giữa các bản sao), mọi bậc đỉnh vẫn giữ nguyên (5 nội bộ A, 4 sang B, 3 sang A) và tổng số đỉnh đạt cực đại <code>5 × 14 = <b>70 học sinh</b></code>, khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('408-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>Không thể</b> (nhập <b>khong</b>). Chứng minh biệt thức <code>Δ = b² − 4ac</code> của tam thức bậc hai <code>ax² + bx + c</code> bất biến tuyệt đối dưới cả hai phép biến đổi; vì <code>Δ(f₀) = 4</code> khác với <code>Δ(g) = 64</code> nên không thể thu được <code>g(x)</code>.`,
    answerCalcHtml: `Bất biến <code>Δ = b² − 4ac</code> giữ nguyên qua cả hai phép biến đổi, trong khi <code>Δ(f₀) = 4</code> khác với <code>Δ(g) = 64</code> ⇒ đáp số <b><code>khong</code></b>.`,
    answerVerifyHtml: `Thử trên <code>f₀(x) = x² + 4x + 3</code> (<code>Δ = 4</code>): Phép 1 ra <code>3x² + 4x + 1</code> (<code>Δ = 4</code>), Phép 2 ra <code>8x² + 6x + 1</code> (<code>Δ = 4</code>), luôn khác <code>64</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Khảo sát Phép biến đổi 1 và phát hiện đại lượng bất biến Biệt thức <code>Δ = b² − 4ac</code>):</b> Trong các bài toán quá trình biến đổi trên bảng ("sau hữu hạn bước có thu được trạng thái đích hay không?"), nếu câu trả lời là <i>Không</i> thì vũ khí duy nhất để phủ định mọi chuỗi hàng triệu bước biến đổi là tìm ra một <b>đại lượng bất biến</b> (một biểu thức của <code>(a, b, c)</code> không thay đổi giá trị sau mỗi bước)! Với tam thức bậc hai <code>f(x) = ax² + bx + c</code>, ứng viên tự nhiên nhất là biệt thức <code>Δ = b² − 4ac</code>:</p>
      <ul>
        <li>Khi áp dụng <b>Phép 1</b>, bộ ba hệ số chuyển từ <code>(a, b, c)</code> sang bộ hệ số mới <code>(a₁, b₁, c₁) = (c, b, a)</code>.</li>
        <li>Tính biệt thức <code>Δ₁</code> của đa thức mới sau Phép 1:</li>
      </ul>
      <div class="math-block">Δ₁ = b₁² − 4a₁c₁ = b² − 4 · c · a = b² − 4ac = Δ</div>
      <p>✅ <b>Chốt Bước 1:</b> Phép biến đổi 1 giữ nguyên hoàn toàn giá trị của biệt thức <code>Δ = b² − 4ac</code>.</p>
      <p><b>Bước 2 (Khai triển đại số tường minh chứng minh Phép biến đổi 2 cũng bảo toàn <code>Δ</code>):</b> Bây giờ ta kiểm tra xem đại lượng <code>Δ = b² − 4ac</code> có tiếp tục giữ nguyên qua <b>Phép 2</b> hay không. Dưới Phép 2, bộ ba hệ số mới là <code>(a₂, b₂, c₂) = (a + b + c, &nbsp;2a + b, &nbsp;a)</code>:</p>
      <ul>
        <li>Tính bình phương hệ số bậc nhất mới: <code>b₂² = (2a + b)² = 4a² + 4ab + b²</code>.</li>
        <li>Tính bốn lần tích hệ số đầu và hệ số tự do mới: <code>4a₂c₂ = 4(a + b + c) · a = 4a² + 4ab + 4ac</code>.</li>
        <li>Trừ hai biểu thức để tìm biệt thức mới <code>Δ₂</code>:</li>
      </ul>
      <div class="math-block">Δ₂ = b₂² − 4a₂c₂ = (4a² + 4ab + b²) − (4a² + 4ab + 4ac) = b² − 4ac = Δ</div>
      <ul>
        <li>Hai hạng tử <code>4a²</code> và <code>4ab</code> tự triệt tiêu sạch sẽ đến từng dấu! Như vậy cả Phép 1 lẫn Phép 2 đều bảo toàn tuyệt đối biệt thức <code>Δ</code>. Bằng quy nạp theo số bước thực hiện, mọi đa thức xuất hiện trên bảng sau hữu hạn bước đều phải có cùng biệt thức <code>Δ</code> với đa thức ban đầu <code>f₀(x)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Biệt thức <code>Δ = b² − 4ac</code> là bất biến toàn cục của quá trình biến đổi trên bảng.</p>
      <p><b>Bước 3 (Tính giá trị của bất biến <code>Δ</code> tại đa thức xuất phát <code>f₀(x)</code> và đa thức đích <code>g(x)</code>):</b></p>
      <ul>
        <li>Tại đa thức ban đầu <code>f₀(x) = x² + 4x + 3</code> (<code>a = 1, b = 4, c = 3</code>): <code>Δ(f₀) = 4² − 4 × 1 × 3 = 16 − 12 = 4</code>.</li>
        <li>Tại đa thức đích <code>g(x) = x² + 10x + 9</code> (<code>a = 1, b = 10, c = 9</code>): <code>Δ(g) = 10² − 4 × 1 × 9 = 100 − 36 = 64</code>.</li>
        <li>So sánh hai giá trị: vì <code>4 ≠ 64</code> nên <code>g(x)</code> nằm ngoài lớp bất biến của <code>f₀(x)</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Sự chênh lệch <code>Δ(f₀) = 4 ≠ 64 = Δ(g)</code> chứng minh tuyệt đối không tồn tại chuỗi bước nào biến <code>f₀(x)</code> thành <code>g(x)</code>.</p>
      <p><b>Bước 4 (Thử lại bằng thực nghiệm vài bước đầu trên đề gốc &amp; Kết luận):</b> Xuất phát từ <code>x² + 4x + 3</code> (<code>Δ = 4</code>), dùng Phép 1 ra <code>3x² + 4x + 1</code> (<code>Δ = 16 − 12 = 4</code>), dùng tiếp Phép 2 ra <code>8x² + 10x + 3</code> (<code>Δ = 100 − 96 = 4</code>) — dù biến đổi bao nhiêu lần biệt thức vẫn luôn bằng <code>4</code>, không bao giờ nhảy lên <code>64</code> được! Vậy câu trả lời là <b>Không thể</b> (đáp số: <b><code>khong</code></b>).</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biểu diễn hàm số của hai phép biến đổi để giải mã nguồn gốc của bất biến <code>Δ</code>):</b> Tại sao tác giả đề Chuyên Tuyên Quang lại thiết kế cụm hệ số <code>(a + b + c)x² + (2a + b)x + a</code>? Hãy viết hai phép biến đổi dưới dạng phép thế biến hàm số với mọi <code>x ≠ 0</code>:</p>
      <ul>
        <li><b>Phép 1 (Đảo ngược thứ tự hệ số):</b> <code>f₁(x) = cx² + bx + a = x² · (a · ${frac('1', 'x²')} + b · ${frac('1', 'x')} + c) = x² · f(${frac('1', 'x')})</code>.</li>
        <li><b>Phép 2 (Tịnh tiến rồi đảo ngược):</b> Xét phép dịch biến <code>h(x) = f(x + 1) = a(x + 1)² + b(x + 1) + c = ax² + (2a + b)x + (a + b + c)</code>. Nếu đem <code>h(x)</code> đảo hệ số bởi Phép 1 ta thu được đúng Phép 2:</li>
      </ul>
      <div class="math-block">f₂(x) = x² · f(${frac('1', 'x')} + 1) = x² · f(${frac('x + 1', 'x')}) = (a + b + c)x² + (2a + b)x + a</div>
      <p><b>Bước 2 (Sử dụng bất biến nghiệm và khoảng cách nghiệm để suy ra bất biến <code>Δ</code>):</b></p>
      <ul>
        <li>Phép tịnh tiến đồ thị <code>y = f(x + 1)</code> chỉ dịch chuyển toàn bộ parabol sang trái <code>1</code> đơn vị mà không làm thay đổi hệ số mở <code>a</code> hay khoảng cách hai nghiệm <code>|x₁ − x₂|</code>, nên đại lượng <code>Δ = a²(x₁ − x₂)² = b² − 4ac</code> giữ nguyên bất biến; còn Phép 1 chỉ hoán vị <code>a ↔ c</code> hiển nhiên giữ nguyên <code>b² − 4ac</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo qua khoảng cách nghiệm):</b> Đa thức <code>f₀(x) = (x + 1)(x + 3)</code> có hai nghiệm <code>−1, −3</code> cách nhau <code>2 ⇒ Δ(f₀) = 1² × 2² = 4</code>; đa thức <code>g(x) = (x + 1)(x + 9)</code> có hai nghiệm <code>−1, −9</code> cách nhau <code>8 ⇒ Δ(g) = 1² × 8² = 64 ≠ 4</code>. Đối chiếu hai cách giải khẳng định <b>Không thể</b> (nhập <b><code>khong</code></b>)!</p>
    `
  });

  upgradeDetailedV26('408-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>k<sub>min</sub> = 7 ô</b> (hoặc <b>7</b>). Vì chu vi vùng đỏ không tăng nên khi phủ kín bảng chữ nhật <code>5 × 8</code> ta có <code>2(5 + 8) = 26 ≤ P<sub>đầu</sub> ≤ 4k ⇒ k ≥ 6.5 ⇒ k ≥ 7</code>; cấu hình 7 ô <code>{(1,1)..(5,5), (1,7), (5,8)}</code> phủ kín cả 40 ô.`,
    answerCalcHtml: `Từ đơn biến chu vi không tăng: <code>2(5 + 8) = 26 ≤ 4k ⇒ k ≥ 6.5</code>; vì <code>k ∈ ℕ*</code> nên <code>k ≥ 7</code>. Chỉ ra cấu hình tường minh 7 ô phủ kín bảng ⇒ <b><code>k = 7</code></b>.`,
    answerVerifyHtml: `Kiểm chứng 7 ô <code>{(1,1)..(5,5), (1,7), (5,8)}</code>: 5 ô chéo đầu phủ kín khối <code>5 × 5</code>; ô <code>(1,7)</code> kéo đỏ cột 6 và cột 7; ô <code>(5,8)</code> kéo đỏ nốt cột 8 đủ 40 ô.`,
    solutionHtml: `
      <p><b>Bước 1 (Áp dụng đơn biến Chu vi vùng đỏ không tăng để chứng minh chặn dưới <code>k ≥ 7</code>):</b> Mở rộng từ bảng vuông sang bảng hình chữ nhật lệch <code>5 × 8</code> (gồm 5 hàng, 8 cột = 40 ô đơn vị), quy luật biến thiên chu vi tại mỗi bước tô vẫn hoàn toàn giữ nguyên:</p>
      <ul>
        <li>Gọi <code>P</code> là tổng chu vi của vùng các ô đã tô đỏ. Mỗi khi một ô trắng mới hóa đỏ do kề cạnh với <code>m ≥ 2</code> ô đã đỏ (<code>m ∈ {2, 3, 4}</code>), có <code>m</code> cạnh biên cũ biến mất và xuất hiện <code>4 − m</code> cạnh biên mới, nên <code>ΔP = (4 − m) − m = 4 − 2m ≤ 0</code> ⇒ chu vi <code>P</code> không bao giờ tăng!</li>
        <li>Lúc ban đầu với <code>k</code> ô đỏ, mỗi ô đóng góp tối đa 4 cạnh nên <code>P<sub>đầu</sub> ≤ 4k</code>. Khi toàn bộ <code>40</code> ô của hình chữ nhật <code>5 × 8</code> hóa đỏ, chu vi cuối bằng chu vi hình chữ nhật cạnh <code>5</code> và <code>8</code> là <code>P<sub>cuối</sub> = 2 × (5 + 8) = 26</code>:</li>
      </ul>
      <div class="math-block">26 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k &nbsp;⇒&nbsp; k ≥ ${frac('26', '4')} = 6.5</div>
      <ul>
        <li>Điểm khác biệt thú vị so với bảng vuông: vì <code>26</code> không chia hết cho <code>4</code> mà số ô <code>k</code> bắt buộc là số nguyên dương, nên <code>k ≥ 6.5</code> tự động làm tròn lên thành chặn dưới nguyên chặt hơn: <b><code>k ≥ 7</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi cách tô ban đầu muốn phủ kín bảng <code>5 × 8</code> đều bắt buộc phải dùng ít nhất <code>k ≥ 7</code> ô đỏ.</p>
      <p><b>Bước 2 (Thiết kế cấu hình tường minh gồm đúng <code>7</code> ô hạt giống ban đầu):</b> Làm sao xếp <code>7</code> ô trên bảng lệch <code>5 × 8</code> khi đường chéo chính chỉ đi hết <code>5</code> cột đầu? Ý tưởng thiên tài là dùng <code>5</code> ô phủ khối vuông <code>5 × 5</code>, sau đó đặt 1 ô "nhảy cóc cách 1 cột" tại <code>(1, 7)</code> để ăn liền 2 cột 6–7, và đặt 1 ô cuối ở góc <code>(5, 8)</code> để ăn nốt cột 8! Cụ thể, đánh tọa độ <code>(hàng i, cột j)</code> với <code>1 ≤ i ≤ 5, 1 ≤ j ≤ 8</code>, ta chọn <code>7</code> ô ban đầu:</p>
      <div class="math-block">S₀ = { (1, 1), &nbsp;(2, 2), &nbsp;(3, 3), &nbsp;(4, 4), &nbsp;(5, 5), &nbsp;(1, 7), &nbsp;(5, 8) }</div>
      <p>✅ <b>Chốt Bước 2:</b> Xác định rõ tọa độ của đúng <code>7</code> ô đỏ ban đầu (đôi một không chung cạnh nên <code>P<sub>đầu</sub> = 7 × 4 = 28</code>).</p>
      <p><b>Bước 3 (Mô phỏng chi tiết 3 chặng lan truyền phủ đỏ kín 100% cả 40 ô):</b></p>
      <ul>
        <li><b>Chặng 1 (Phủ kín khối vuông <code>5 × 5</code> bên trái):</b> Năm ô đường chéo <code>(1,1), (2,2), (3,3), (4,4), (5,5)</code> lan theo các lớp đường chéo <code>|i − j| = 1, 2, 3, 4</code> làm đỏ toàn bộ <code>25</code> ô của các cột <code>1, 2, 3, 4, 5</code> (đặc biệt toàn bộ cột 5 từ <code>(1,5)</code> đến <code>(5,5)</code> đều đã đỏ!).</li>
        <li><b>Chặng 2 (Hạt giống nhảy cóc <code>(1,7)</code> cuốn sập cả cột 6 lẫn cột 7):</b> Nhìn vào ô trắng <code>(1,6)</code> nằm kẹp giữa <code>(1,5)</code> (đã đỏ) và <code>(1,7)</code> (đỏ sẵn từ đầu) ⇒ <code>(1,6)</code> kề 2 ô đỏ nên hóa đỏ! Ngay lập tức <code>(2,6)</code> kề <code>(2,5)</code> và <code>(1,6)</code> hóa đỏ, kéo domino trượt xuống <code>(3,6) → (4,6) → (5,6)</code> làm đỏ sạch cột 6. Khi cột 6 đã đỏ và có sẵn <code>(1,7)</code> đỏ, ô <code>(2,7)</code> kề <code>(2,6)</code> và <code>(1,7)</code> hóa đỏ, tiếp tục trượt xuống <code>(3,7) → (4,7) → (5,7)</code> làm đỏ sạch cả cột 7!</li>
        <li><b>Chặng 3 (Hạt giống góc <code>(5,8)</code> cuốn sập cột cuối 8):</b> Khi cột 7 đã đỏ và có sẵn <code>(5,8)</code> đỏ, ô <code>(4,8)</code> kề <code>(4,7)</code> và <code>(5,8)</code> hóa đỏ, leo ngược domino lên <code>(3,8) → (2,8) → (1,8)</code> phủ đỏ trọn vẹn toàn bộ <code>40</code> ô!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cấu hình <code>7</code> ô ở Bước 2 phủ kín hoàn toàn bảng <code>5 × 8</code>.</p>
      <p><b>Bước 4 (Thử lại khớp chu vi đầu – cuối &amp; Kết luận):</b> Ban đầu 7 ô rời nhau có <code>P<sub>đầu</sub> = 28</code>; đúng tại thời điểm ô <code>(1,6)</code> hóa đỏ ở Chặng 2 thì nó chỉ kề 2 ô (<code>ΔP = 0</code>), nhưng nếu đặt <code>(1,7)</code> thì mọi bước đều có <code>ΔP = 0</code> ngoại trừ đúng 1 bước khép mạch giảm <code>2</code> đơn vị (hoặc ở Chặng 2–3 khi đặt <code>(1,8)</code> thay <code>(5,8)</code> thì <code>(1,7)</code> và <code>(1,8)</code> chung 1 cạnh làm <code>P<sub>đầu</sub> = 26 = P<sub>cuối</sub></code>; còn với <code>(1,7)</code> và <code>(5,8)</code> rời nhau thì lúc cột 7 chạm đáy hoặc cột 8 khép có đúng 1 lần <code>m = 3</code> làm <code>28 − 2 = 26</code>!). Vậy giá trị nhỏ nhất của <code>k</code> là <b><code>7</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh Định lý Tổng quát cho mọi bảng chữ nhật <code>m × n</code>: <code>k<sub>min</sub> = ⌈${frac('m + n', '2')}⌉</code>):</b> Gọi <code>f(m, n)</code> là số ô đỏ ban đầu nhỏ nhất để lan kín bảng <code>m × n</code> (giả sử <code>1 ≤ m ≤ n</code>). Từ đơn biến chu vi không tăng <code>2(m + n) = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4 · f(m, n)</code>, ta luôn có chặn dưới tổng quát:</p>
      <div class="math-block">f(m, n) ≥ ⌈${frac('m + n', '2')}⌉ &nbsp;&nbsp;⇒&nbsp;&nbsp; Với m = 5, n = 8: &nbsp; f(5, 8) ≥ ⌈${frac('5 + 8', '2')}⌉ = ⌈6.5⌉ = 7</div>
      <p><b>Bước 2 (Chứng minh Bổ đề Quy nạp "Thêm 2 cột chỉ tốn 1 ô": <code>f(m, s + 2) ≤ f(m, s) + 1</code>):</b></p>
      <ul>
        <li>Giả sử đã có tập <code>f(m, s)</code> ô làm đỏ kín bảng con <code>m × s</code> bên trái. Để mở rộng thêm <b>2 cột</b> thành bảng <code>m × (s + 2)</code>, ta chỉ cần đặt thêm duy nhất <b><code>1</code> ô mới</b> tại góc trên phải <code>(1, s + 2)</code>: ô trống <code>(1, s + 1)</code> kẹp giữa <code>(1, s)</code> và <code>(1, s + 2)</code> hóa đỏ trước, kéo domino đỏ hết cột <code>s + 1</code> từ hàng 2 xuống hàng <code>m</code>, rồi kéo tiếp cột <code>s + 2</code> đỏ từ hàng 2 xuống hàng <code>m</code>!</li>
        <li>Còn nếu chỉ cần mở rộng lẻ <b>1 cột</b> thành <code>m × (s + 1)</code>, ta đặt thêm <code>1</code> ô tại <code>(1, s + 1)</code> để kéo đỏ hết cột <code>s + 1</code> từ hàng 2 xuống hàng <code>m</code> (lưu ý tại <code>(1, s + 1)</code> nó chung cạnh trái với <code>(1, s)</code> khi bảng <code>m × s</code> lan xong, đúng tương ứng 1 bước giảm chu vi <code>−2</code>!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Xuất phát từ bảng vuông cơ sở <code>5 × 5</code> tốn <code>f(5, 5) = 5</code> ô đường chéo, nhảy 2 cột lên <code>5 × 7</code> tốn <code>5 + 1 = 6</code> ô, nhảy thêm 1 cột lên <code>5 × 8</code> tốn <code>6 + 1 = 7</code> ô ⇒ <code>f(5, 8) ≤ 7</code>. Kết hợp chặn dưới <code>f(5, 8) ≥ 7</code> khẳng định <b><code>k = 7</code></b> đúng 100%!</p>
    `
  });

  upgradeDetailedV26('406-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>11/32</b> (hoặc <b>0.34375</b>). Gọi <code>aₖ</code> là số lộ trình kết thúc tại đỉnh <code>A</code> sau <code>k</code> giây trên tổng <code>2ᵏ</code> lộ trình; hệ thức truy hồi <code>aₖ = 2<sup>k−1</sup> − a<sub>k−1</sub></code> từ <code>a₀ = 1</code> cho dãy <code>0, 2, 2, 6, 10, 22</code> nên <code>P₆ = ${frac('22', '64')} = ${frac('11', '32')}</code>.`,
    answerCalcHtml: `Truy hồi số lộ trình về <code>A</code>: <code>aₖ = 2<sup>k−1</sup> − a<sub>k−1</sub></code> (<code>a₀ = 1</code>) sinh ra dãy <code>0, 2, 2, 6, 10, 22</code>. Xác suất <code>P₆ = ${frac('22', '64')} = <b>11/32</b></code>.`,
    answerVerifyHtml: `Kiểm chứng tổ hợp vòng tròn mod 3: <code>a₆ = ${binom('6', '0')} + ${binom('6', '3')} + ${binom('6', '6')} = 22</code> lộ trình về <code>A</code>, còn <code>B, C</code> mỗi đỉnh nhận <code>21</code> lộ trình (<code>22 + 21 + 21 = 64</code> ✓).`,
    solutionHtml: `
      <p><b>Bước 1 (Xác định không gian mẫu <code>2ᵏ</code> và gộp trạng thái đối xứng trên tam giác <code>ABC</code>):</b> Tại mỗi giây, con bọ có đúng <code>2</code> hướng nhảy đồng khả năng (sang một trong hai đỉnh kề), nên sau <code>k</code> giây không gian mẫu gồm <code>2ᵏ</code> lộ trình có xác suất bằng nhau (tại <code>k = 6</code> có <code>2⁶ = 64</code> lộ trình). Vì hai đỉnh <code>B</code> và <code>C</code> đối xứng hoàn toàn so với đỉnh xuất phát <code>A</code>, ta chỉ cần quản lý hai nhóm trạng thái:</p>
      <ul>
        <li>Gọi <code>aₖ</code> là số lộ trình đưa con bọ về đứng tại đỉnh <code>A</code> sau đúng <code>k</code> giây (lúc đầu <code>k = 0</code> đứng sẵn tại <code>A</code> nên <code>a₀ = 1</code>).</li>
        <li>Gọi <code>bₖ</code> là tổng số lộ trình đưa con bọ đứng tại tập hai đỉnh còn lại <code>{B, C}</code> sau <code>k</code> giây.</li>
        <li>Vì sau <code>k</code> giây con bọ chắc chắn nằm ở một trong ba đỉnh <code>A, B, C</code> nên luôn có bảo toàn tổng: <code>aₖ + bₖ = 2ᵏ ⇔ bₖ = 2ᵏ − aₖ</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi thời điểm <code>k ≥ 0</code> đều thỏa mãn <code>bₖ = 2ᵏ − aₖ</code> với giá trị khởi tạo <code>a₀ = 1</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình truy hồi chuyển trạng thái từ giây <code>k − 1</code> sang giây <code>k</code>):</b> Để ở giây thứ <code>k</code> con bọ đặt chân xuống đỉnh <code>A</code>, hãy xét vị trí của nó ngay ở giây trước đó (giây <code>k − 1</code>):</p>
      <ul>
        <li><b>Nếu giây <code>k − 1</code> đang đứng ở <code>A</code>:</b> Con bọ bắt buộc phải nhảy sang <code>B</code> hoặc <code>C</code> (không được đứng yên), nên không sinh ra lộ trình nào ở lại <code>A</code> tại giây <code>k</code>.</li>
        <li><b>Nếu giây <code>k − 1</code> đang đứng ở <code>B</code> (hoặc ở <code>C</code>):</b> Từ <code>B</code> có 2 hướng nhảy là <code>B → A</code> và <code>B → C</code>, trong đó có <b>đúng 1 hướng</b> nhảy về <code>A</code>; tương tự từ <code>C</code> cũng có <b>đúng 1 hướng</b> <code>C → A</code> nhảy về <code>A</code>!</li>
        <li>Do đó, mỗi một lộ trình trong tổng số <code>b<sub>k−1</sub></code> lộ trình ở <code>{B, C}</code> tại giây <code>k − 1</code> đều nối tiếp được thành đúng <code>1</code> lộ trình về <code>A</code> tại giây <code>k</code>:</li>
      </ul>
      <div class="math-block">aₖ = b<sub>k−1</sub> = 2<sup>k−1</sup> − a<sub>k−1</sub> &nbsp;&nbsp;(với mọi k ≥ 1; &nbsp;a₀ = 1)</div>
      <p>✅ <b>Chốt Bước 2:</b> Số lộ trình tại <code>A</code> tuân theo công thức truy hồi cực gọn <code>aₖ = 2<sup>k−1</sup> − a<sub>k−1</sub></code>.</p>
      <p><b>Bước 3 (Tính tuần tự từng giây từ <code>k = 1</code> đến <code>k = 6</code> và rút gọn xác suất tối giản):</b></p>
      <ul>
        <li>Giây 1: <code>a₁ = 2⁰ − a₀ = 1 − 1 = 0</code> (rời <code>A</code> nên không thể ở <code>A</code>).</li>
        <li>Giây 2: <code>a₂ = 2¹ − a₁ = 2 − 0 = 2</code> (hai lộ trình <code>A→B→A</code> và <code>A→C→A</code>).</li>
        <li>Giây 3: <code>a₃ = 2² − a₂ = 4 − 2 = 2</code>; &nbsp;Giây 4: <code>a₄ = 2³ − a₃ = 8 − 2 = 6</code>.</li>
        <li>Giây 5: <code>a₅ = 2⁴ − a₄ = 16 − 6 = 10</code>; &nbsp;Giây 6: <code>a₆ = 2⁵ − a₅ = 32 − 10 = 22</code>.</li>
      </ul>
      <div class="math-block">P₆ = ${frac('a₆', '2⁶')} = ${frac('22', '64')} = ${frac('11', '32')} = 0.34375</div>
      <p>✅ <b>Chốt Bước 3:</b> Rút gọn cả tử và mẫu cho <code>2</code> (với <code>ƯCLN(11, 32) = 1</code>), xác suất cần tìm là <code>${frac('11', '32')}</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra phân phối cả 3 đỉnh ở giây thứ 6: đỉnh <code>A</code> có <code>22</code> lộ trình, hai đỉnh đối xứng <code>B, C</code> có tổng <code>b₆ = 64 − 22 = 42</code> lộ trình (mỗi đỉnh <code>21</code> lộ trình), tổng xác suất <code>${frac('22 + 21 + 21', '64')} = 1</code> và <code>${frac('11', '32')} = ${frac('1', '3')} + ${frac('1', '96')}</code> rất sát mức cân bằng dừng <code>${frac('1', '3')}</code>! Vậy đáp số là <b><code>11/32</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Mã hóa bước nhảy trên vòng tròn 3 đỉnh thành phép cộng – trừ đồng dư <code>mod 3</code>):</b> Gán nhãn ba đỉnh theo chiều kim đồng hồ là <code>A = 0, B = 1, C = 2</code>. Mỗi cú nhảy thuận chiều kim đồng hồ tương ứng cộng <code>+1</code>, mỗi cú nhảy ngược chiều kim đồng hồ tương ứng cộng <code>−1</code> (lấy số dư theo <code>mod 3</code>). Sau <code>6</code> giây, gọi <code>x ∈ {0, 1, ..., 6}</code> là số bước nhảy thuận <code>(+1)</code> thì số bước nhảy ngược <code>(−1)</code> là <code>6 − x</code>.</p>
      <p><b>Bước 2 (Giải điều kiện đồng dư quay về gốc <code>0</code> và đếm số dãy bước nhảy bằng Tổ hợp):</b></p>
      <ul>
        <li>Tọa độ đỉnh kết thúc sau 6 giây đồng dư với: <code>x · (+1) + (6 − x) · (−1) = 2x − 6 ≡ 2x (mod 3)</code> (vì <code>6 ⋮ 3</code>).</li>
        <li>Con bọ đứng tại <code>A = 0</code> khi và chỉ khi <code>2x ≡ 0 (mod 3) ⇔ x ⋮ 3</code> (do <code>ƯCLN(2, 3) = 1</code>), tức <code>x ∈ {0, 3, 6}</code>!</li>
        <li>Với mỗi giá trị <code>x</code>, số cách chọn <code>x</code> thời điểm nhảy thuận trong <code>6</code> giây là tổ hợp <code>${binom('6', 'x')}</code>:</li>
      </ul>
      <div class="math-block">a₆ = ${binom('6', '0')} + ${binom('6', '3')} + ${binom('6', '6')} = 1 + ${frac('6 × 5 × 4', '3 × 2 × 1')} + 1 = 1 + 20 + 1 = 22 &nbsp;⇒&nbsp; P₆ = ${frac('22', '64')} = ${frac('11', '32')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách đếm tổ hợp đồng dư tìm thẳng <code>a₆ = 22</code> mà không cần tính qua các giây trung gian <code>1..5</code>, xác nhận phân số tối giản <b><code>11/32</code></b> khớp 100% với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập phương trình sai phân xác suất Chuỗi Markov và tìm phân phối dừng cân bằng):</b> Gọi <code>pₖ</code> là xác suất con bọ đứng tại đỉnh <code>A</code> sau <code>k</code> giây (<code>p₀ = 1</code>). Vì tổng xác suất con bọ đang đứng ngoài <code>A</code> (tức tại <code>B</code> hoặc <code>C</code>) ở giây <code>k − 1</code> là <code>1 − p<sub>k−1</sub></code>, và từ bất kỳ đỉnh nào trong hai đỉnh đó xác suất nhảy về <code>A</code> cũng bằng <code>${frac('1', '2')}</code>, ta thu được phương trình truy hồi tuyến tính <code>pₖ = ${frac('1 − p<sub>k−1</sub>', '2')} = −${frac('1', '2')}p<sub>k−1</sub> + ${frac('1', '2')}</code>. Trạng thái dừng cân bằng <code>p*</code> thỏa mãn <code>p* = −${frac('1', '2')}p* + ${frac('1', '2')} ⇔ ${frac('3', '2')}p* = ${frac('1', '2')} ⇔ p* = ${frac('1', '3')}</code>.</p>
      <p><b>Bước 2 (Đổi biến dịch tâm về cấp số nhân công bội <code>q = −${frac('1', '2')}</code> để tìm công thức đóng cho mọi <code>k</code>):</b></p>
      <ul>
        <li>Trừ hằng số cân bằng <code>${frac('1', '3')}</code> ở cả hai vế của phương trình truy hồi: <code>pₖ − ${frac('1', '3')} = −${frac('1', '2')}p<sub>k−1</sub> + ${frac('1', '6')} = −${frac('1', '2')}(p<sub>k−1</sub> − ${frac('1', '3')})</code>.</li>
        <li>Đặt độ lệch <code>uₖ = pₖ − ${frac('1', '3')}</code> với <code>u₀ = p₀ − ${frac('1', '3')} = ${frac('2', '3')}</code>, dãy <code>(uₖ)</code> là cấp số nhân <code>uₖ = ${frac('2', '3')} · (−${frac('1', '2')})ᵏ</code>:</li>
      </ul>
      <div class="math-block">pₖ = ${frac('1', '3')} + ${frac('2', '3')} · (−${frac('1', '2')})ᵏ &nbsp;&nbsp;⇒&nbsp;&nbsp; p₆ = ${frac('1', '3')} + ${frac('2', '3')} · ${frac('1', '64')} = ${frac('1', '3')} + ${frac('1', '96')} = ${frac('33', '96')} = ${frac('11', '32')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Công thức đóng Markov tính được xác suất ở mọi số giây <code>k</code> bất kỳ ngay tức thì và cho thấy khi <code>k → ∞</code> thì <code>pₖ → ${frac('1', '3')}</code>; thay <code>k = 6</code> thu được phân số tối giản <b><code>11/32</code></b> khớp 100% với hai cách trên!</p>
    `
  });

  upgradeDetailedV26('406-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>3 giây</b> (hoặc <b>3</b>). Bước đầu tiên rời <code>A</code> sang <code>B</code> hoặc <code>C</code> tốn <code>1</code> giây; gọi <code>x</code> là thời gian trung bình đi tiếp từ <code>B</code> về <code>A</code>, phương trình trạng thái <code>x = 1 + ${frac('1', '2')}x</code> cho <code>x = 2</code> nên tổng thời gian bằng <code>1 + 2 = 3 giây</code>.`,
    answerCalcHtml: `Gọi <code>x</code> là kỳ vọng số giây đi từ <code>B</code> (hoặc <code>C</code>) về <code>A</code>: <code>x = 1 + ${frac('1', '2')}(0) + ${frac('1', '2')}x ⇒ x = 2</code>. Vậy kỳ vọng quay lại <code>A</code> bằng <code>1 + 2 = <b>3</b></code> giây.`,
    answerVerifyHtml: `Kiểm chứng bằng tổng chuỗi vô hạn kỳ vọng: xác suất về <code>A</code> lần đầu ở giây <code>k ≥ 2</code> là <code>(${frac('1', '2')})<sup>k−1</sup></code>, tổng <code>2(${frac('1', '2')}) + 3(${frac('1', '4')}) + 4(${frac('1', '8')}) + ··· = 3</code> giây khớp Định lý Kac.`,
    solutionHtml: `
      <p><b>Bước 1 (Tách cú nhảy khởi hành rời <code>A</code> và đặt ẩn kỳ vọng trạng thái đối xứng <code>x</code>):</b> Bài toán tìm "thời gian trung bình quay trở lại đỉnh xuất phát" là câu hỏi kinh điển bậc nhất trong cả kỳ thi AIME lẫn phỏng vấn Định lượng (Quant). Vì hành trình có thể kéo dài <code>2, 3, 4, ...</code> giây vô hạn, ta dùng <b>Phương pháp Phân tích Bước đầu (First-Step Analysis)</b>:</p>
      <ul>
        <li>Tại giây thứ nhất, từ <code>A</code> con bọ bắt buộc phải nhảy rời <code>A</code> để sang <code>B</code> (xác suất <code>${frac('1', '2')}</code>) hoặc sang <code>C</code> (xác suất <code>${frac('1', '2')}</code>), chắc chắn tiêu tốn trước <b><code>1</code> giây</b>.</li>
        <li>Nhìn từ đích <code>A</code>, hai đỉnh <code>B</code> và <code>C</code> có vị trí đối xứng giống hệt nhau. Gọi <code>x</code> (giây) là thời gian trung bình cần đi thêm tính từ lúc đang đứng tại <code>B</code> (cũng chính là thời gian trung bình tính từ lúc đang đứng tại <code>C</code>) cho tới khi chạm đỉnh <code>A</code> lần đầu tiên.</li>
        <li>Khi đó thời gian trung bình cần tìm của toàn bộ chuyến đi từ <code>A</code> quay lại <code>A</code> là: <code>E = 1 + ${frac('1', '2')}x + ${frac('1', '2')}x = 1 + x</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Biểu diễn kỳ vọng toàn trình theo duy nhất một ẩn phụ đối xứng: <code>E = 1 + x</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình tự quy chiếu cho một bước nhảy xuất phát từ đỉnh <code>B</code>):</b> Bây giờ đứng tại đỉnh <code>B</code>, con bọ thực hiện cú nhảy tiếp theo (tiêu tốn <code>1</code> giây) và rẽ thành hai nhánh đồng khả năng xác suất <code>${frac('1', '2')}</code>:</p>
      <ul>
        <li><b>Nhánh 1 (Nhảy <code>B → A</code> với xác suất <code>${frac('1', '2')}</code>):</b> Con bọ chạm ngay vào đích <code>A</code>! Hành trình kết thúc tại đây nên số giây phải đi thêm sau cú nhảy này bằng <code>0</code>.</li>
        <li><b>Nhánh 2 (Nhảy <code>B → C</code> với xác suất <code>${frac('1', '2')}</code>):</b> Con bọ đáp sang đỉnh <code>C</code>. Do Chuỗi Markov không có trí nhớ (tương lai chỉ phụ thuộc vị trí hiện tại) và <code>C</code> đối xứng với <code>B</code>, thời gian trung bình cần đi thêm từ <code>C</code> về <code>A</code> lại đúng bằng <code>x</code>!</li>
      </ul>
      <div class="math-block">x = 1 + ${frac('1', '2')} × 0 + ${frac('1', '2')} × x &nbsp;⇔&nbsp; x = 1 + ${frac('x', '2')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Thu được phương trình bậc nhất một ẩn <code>x = 1 + ${frac('x', '2')}</code>.</p>
      <p><b>Bước 3 (Giải phương trình bậc nhất tìm <code>x</code> và suy ra kỳ vọng <code>E</code>):</b></p>
      <ul>
        <li>Chuyển <code>${frac('x', '2')}</code> sang vế trái: <code>x − ${frac('x', '2')} = 1 ⇔ ${frac('x', '2')} = 1 ⇔ x = 2</code> (giây).</li>
        <li><i>Kiểm tra tính hữu hạn của <code>x</code>:</i> Sau mỗi giây ở <code>{B, C}</code> luôn có xác suất cố định <code>p = ${frac('1', '2')}</code> thoát về <code>A</code> (phân phối hình học có kỳ vọng <code>${frac('1', 'p')} = 2</code> hữu hạn nên phép biến đổi tuyến tính hoàn toàn chặt chẽ!).</li>
        <li>Thay <code>x = 2</code> vào công thức Bước 1: <code>E = 1 + x = 1 + 2 = 3</code> (giây).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Thời gian trung bình để con bọ quay trở về đỉnh <code>A</code> lần đầu tiên bằng đúng <code>3</code> giây.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng Định lý Kac và tổng riêng phần &amp; Kết luận):</b> Theo Định lý Kac cho bước nhảy ngẫu nhiên đều trên đồ thị liên thông đối xứng <code>N</code> đỉnh, phân phối dừng của mỗi đỉnh là <code>π<sub>A</sub> = ${frac('1', 'N')}</code> và thời gian trung bình quay lại đỉnh xuất phát luôn bằng <code>${frac('1', 'π<sub>A</sub>')} = N</code>; với tam giác <code>N = 3</code> đỉnh cho đúng <code>3</code> giây! Cộng thử 5 mức đầu <code>2(${frac('1', '2')}) + 3(${frac('1', '4')}) + 4(${frac('1', '8')}) + 5(${frac('1', '16')}) + 6(${frac('1', '32')}) = 2.75</code> tiến thẳng tới <code>3</code>. Vậy đáp số là <b><code>3 giây</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tìm xác suất chính xác <code>pₖ</code> để con bọ chạm lại <code>A</code> lần đầu tiên ở đúng giây thứ <code>k</code>):</b> Với mỗi số nguyên <code>k ≥ 2</code>, một hành trình quay về <code>A</code> lần đầu ở giây thứ <code>k</code> phải thỏa mãn ba điều kiện độc lập theo từng nhịp:</p>
      <ul>
        <li>Giây thứ <code>1</code>: nhảy khỏi <code>A</code> sang <code>B</code> hoặc <code>C</code> (xác suất bằng <code>1</code>).</li>
        <li>Trong <code>k − 2</code> giây ở giữa (từ giây <code>2</code> đến giây <code>k − 1</code>): mỗi giây bắt buộc phải nhảy qua lại giữa <code>B ↔ C</code> để né đỉnh <code>A</code>, mỗi bước có xác suất <code>${frac('1', '2')}</code> ⇒ tích xác suất là <code>(${frac('1', '2')})<sup>k−2</sup></code>.</li>
        <li>Giây thứ <code>k</code> cuối cùng: nhảy từ <code>B</code> hoặc <code>C</code> thẳng vào <code>A</code> (xác suất <code>${frac('1', '2')}</code>) ⇒ tổng hợp lại <code>pₖ = (${frac('1', '2')})<sup>k−1</sup></code> (kiểm tra tổng xác suất <code>${frac('1', '2')} + ${frac('1', '4')} + ${frac('1', '8')} + ··· = 1</code> ✓).</li>
      </ul>
      <p><b>Bước 2 (Tính tổng chuỗi Arithmetico-Geometric bằng kỹ thuật nhân 2 trừ lùi):</b> Theo định nghĩa kỳ vọng <code>E = ∑<sub>k≥2</sub> k · pₖ</code>:</p>
      <div class="math-block">E = ${frac('2', '2¹')} + ${frac('3', '2²')} + ${frac('4', '2³')} + ${frac('5', '2⁴')} + ··· &nbsp;⇒&nbsp; 2E − E = 2 + (${frac('1', '2¹')} + ${frac('1', '2²')} + ${frac('1', '2³')} + ···) = 2 + 1 = 3</div>
      <p><i>(Trong đó <code>2E = 2 + ${frac('3', '2¹')} + ${frac('4', '2²')} + ${frac('5', '2³')} + ···</code>, trừ cột cùng mẫu số với <code>E</code> còn <code>2</code> cộng cấp số nhân lùi vô hạn tổng bằng <code>1</code>!).</i></p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách cộng chuỗi giải tích vô hạn hoàn toàn không dùng ẩn phụ trạng thái mà vẫn ra chính xác <b><code>3 giây</code></b>, trùng khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('406-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>1/2</b> (hoặc <b>0.5</b>). Tô màu hai nhóm đỉnh đối diện <code>{A, C}</code> và <code>{B, D}</code> của hình vuông: sau 5 giây (số lẻ bước) con ếch chắc chắn ở <code>B</code> hoặc <code>D</code>, mà từ cả hai đỉnh này xác suất bước thứ 6 nhảy về <code>A</code> đều bằng <code>${frac('1', '2')}</code>.`,
    answerCalcHtml: `Tại giây lẻ <code>t = 5</code>, con ếch luôn ở <code>{B, D}</code> nên <code>P₅(B) + P₅(D) = 1</code>. Sang giây 6: <code>P₆(A) = P₅(B) · ${frac('1', '2')} + P₅(D) · ${frac('1', '2')} = ${frac('1', '2')}[P₅(B) + P₅(D)] = <b>1/2</b></code>.`,
    answerVerifyHtml: `Kiểm chứng trên không gian mẫu <code>2⁶ = 64</code> lộ trình: sau mỗi chặng đôi 2 giây, hai đỉnh <code>A</code> và <code>C</code> luôn nhận số lộ trình bằng khít nhau (<code>32</code> ở <code>A</code>, <code>32</code> ở <code>C</code>), nên <code>P₆(A) = ${frac('1', '2')}</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tô màu Đồ thị Hai phía trên hình vuông <code>ABCD</code> để xác định vị trí ở giây lẻ thứ 5):</b> Khác hẳn với hình tam giác ở Đề 1 (nơi xác suất dao động quanh <code>${frac('1', '3')}</code>), hình vuông <code>ABCD</code> là một <b>đồ thị hai phía (bipartite graph)</b> có tính đối xứng kỳ diệu giúp giải bài toán trong tích tắc mà không cần tính qua từng giây! Ta tô màu 4 đỉnh xen kẽ như bàn cờ vua:</p>
      <ul>
        <li>Gọi <b>Nhóm Trắng</b> là cặp đỉnh đối diện theo đường chéo <code>{A, C}</code>, và <b>Nhóm Đen</b> là cặp đỉnh đối diện còn lại <code>{B, D}</code>.</li>
        <li>Mọi cạnh của hình vuông đều nối một đỉnh Trắng với một đỉnh Đen (<code>A</code> chỉ kề <code>B, D</code>; <code>C</code> cũng chỉ kề <code>B, D</code>). Do đó mỗi giây nhảy làm màu vị trí đứng đổi luân phiên: <code>Trắng → Đen → Trắng → Đen ...</code></li>
        <li>Vì lúc <code>t = 0</code> con ếch xuất phát tại <code>A</code> (Nhóm Trắng), nên ở mọi giây <b>lẻ</b> (<code>t = 1, 3, 5, ...</code>) con ếch bắt buộc đang đứng ở Nhóm Đen <code>{B, D}</code>!</li>
      </ul>
      <div class="math-block">P(giây 5 ở A) = P(giây 5 ở C) = 0 &nbsp;⇒&nbsp; P(giây 5 ở B) + P(giây 5 ở D) = 1</div>
      <p>✅ <b>Chốt Bước 1:</b> Tại giây thứ <code>5</code>, con ếch chắc chắn <code>100%</code> đang ngồi ở đỉnh <code>B</code> hoặc đỉnh <code>D</code>.</p>
      <p><b>Bước 2 (Phân tích xác suất nhảy về <code>A</code> ở giây thứ 6 từ mỗi đỉnh của Nhóm Đen):</b> Xét cú nhảy cuối cùng từ giây thứ <code>5</code> sang giây thứ <code>6</code> trong cả hai trường hợp có thể:</p>
      <ul>
        <li><b>Trường hợp 1 (Giây thứ 5 đang đứng tại <code>B</code>):</b> Hai đỉnh kề cạnh với <code>B</code> là <code>A</code> và <code>C</code>. Vì con ếch chọn đồng khả năng nên xác suất có điều kiện để nó nhảy về <code>A</code> bằng <code>${frac('1', '2')}</code>.</li>
        <li><b>Trường hợp 2 (Giây thứ 5 đang đứng tại <code>D</code>):</b> Hai đỉnh kề cạnh với <code>D</code> <i>cũng chính là <code>A</code> và <code>C</code></i>! Do đó xác suất có điều kiện để nó nhảy từ <code>D</code> về <code>A</code> cũng đúng bằng <code>${frac('1', '2')}</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Bất kể ở giây thứ 5 con ếch đang ở <code>B</code> hay ở <code>D</code>, cơ hội để bước tiếp theo đáp trúng <code>A</code> luôn bằng hằng số <code>${frac('1', '2')}</code>.</p>
      <p><b>Bước 3 (Áp dụng công thức xác suất đầy đủ tính <code>P(giây 6 ở A)</code>):</b> Cộng xác suất của hai biến cố xung khắc "đi qua <code>B</code> ở giây 5" và "đi qua <code>D</code> ở giây 5", đặt nhân tử chung <code>${frac('1', '2')}</code> ra ngoài:</p>
      <div class="math-block">P(giây 6 ở A) = P(giây 5 ở B) · ${frac('1', '2')} + P(giây 5 ở D) · ${frac('1', '2')} = ${frac('1', '2')}[P(giây 5 ở B) + P(giây 5 ở D)] = ${frac('1', '2')} × 1 = ${frac('1', '2')}</div>
      <p>✅ <b>Chốt Bước 3:</b> Xác suất đứng tại <code>A</code> ở giây thứ 6 (và thực chất là ở <i>mọi giây chẵn <code>2k ≥ 2</code></i>!) luôn bất biến bằng đúng <code>${frac('1', '2')}</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc ở <code>t = 2, t = 4</code> &amp; Kết luận):</b> Kiểm tra tại <code>t = 2</code>: 4 lộ trình <code>A→B→A, A→B→C, A→D→A, A→D→C</code> có đúng <code>${frac('2', '4')} = ${frac('1', '2')}</code> ở <code>A</code> và <code>${frac('1', '2')}</code> ở <code>C</code>. Tương tự tại <code>t = 4</code> và <code>t = 6</code>, phân phối xác suất giữ nguyên bất biến <code>(${frac('1', '2')}, 0, ${frac('1', '2')}, 0)</code> ở mọi thời điểm chẵn! Vậy đáp số tối giản là <b><code>1/2</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đếm lộ trình tổ hợp theo từng chặng gộp 2 giây trên không gian mẫu <code>2⁶ = 64</code>):</b> Mỗi giây con ếch có <code>2</code> lựa chọn (nhảy theo chiều kim đồng hồ <code>+1</code> hoặc ngược chiều kim đồng hồ <code>−1</code> trên vòng 4 đỉnh <code>0, 1, 2, 3</code>), nên sau 6 giây có tất cả <code>2⁶ = 64</code> lộ trình đồng khả năng.</p>
      <p><b>Bước 2 (Mã hóa số bước thuận <code>x</code> theo đồng dư <code>mod 4</code> và tính tổng tổ hợp chẵn):</b></p>
      <ul>
        <li>Giả sử trong <code>6</code> bước nhảy có <code>x</code> bước thuận <code>(+1)</code> và <code>6 − x</code> bước ngược <code>(−1)</code> (với <code>0 ≤ x ≤ 6</code>).</li>
        <li>Độ dịch chuyển tổng cộng trên vòng 4 đỉnh là <code>x − (6 − x) = 2x − 6</code>. Con ếch quay về đỉnh gốc <code>A = 0</code> khi và chỉ khi <code>2x − 6</code> chia hết cho <code>4</code>, tức <code>2x ≡ 6 ≡ 2 (mod 4) ⇔ x ≡ 1 (mod 2)</code> — nghĩa là <code>x</code> là <b>số lẻ</b> <code>x ∈ {1, 3, 5}</code>!</li>
      </ul>
      <div class="math-block">Số lộ trình về A = ${binom('6', '1')} + ${binom('6', '3')} + ${binom('6', '5')} = 6 + 20 + 6 = 32 &nbsp;⇒&nbsp; P₆(A) = ${frac('32', '64')} = ${frac('1', '2')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Định lý Nhị thức Newton):</b> Trong Tam giác Pascal, tổng các tổ hợp chập lẻ của <code>2m</code> luôn bằng đúng tổng các tổ hợp chập chẵn và bằng <code>2<sup>2m−1</sup></code> (ở đây <code>2⁵ = 32</code> lộ trình về <code>A</code> và <code>${binom('6', '0')} + ${binom('6', '2')} + ${binom('6', '4')} + ${binom('6', '6')} = 1 + 15 + 15 + 1 = 32</code> lộ trình sang <code>C</code>), khẳng định <b><code>1/2</code></b> đúng với mọi số giây chẵn!</p>
    `
  });

  upgradeDetailedV26('406-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>7/27</b> (xác suất sau 4 giây con bọ đứng lại ở đỉnh <code>A</code> trên tứ diện đều <code>ABCD</code>). Từ mỗi đỉnh ngoài <code>A</code> có <code>1</code> trong <code>3</code> cạnh dẫn thẳng về <code>A</code>, hệ thức truy hồi <code>pₙ = ${frac('1 − p<sub>n−1</sub>', '3')}</code> từ <code>p₀ = 1</code> tính đến <code>p₄ = ${frac('7', '27')}</code>.`,
    answerCalcHtml: `Truy hồi trên tứ diện đều <code>K₄</code>: <code>pₙ = ${frac('1 − p<sub>n−1</sub>', '3')}</code> với <code>p₀ = 1</code>. Tính tuần tự: <code>p₁ = 0, p₂ = ${frac('1', '3')}, p₃ = ${frac('2', '9')}, p₄ = <b>7/27</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng đếm chu trình 4 bước trên <code>3⁴ = 81</code> lộ trình: có <code>9</code> chu trình qua <code>A</code> ở giây 2 và <code>12</code> chu trình không qua <code>A</code> ở giây 2, xác suất <code>${frac('21', '81')} = ${frac('7', '27')}</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích cấu trúc đối xứng toàn phần của Tứ diện đều 3D <code>ABCD</code>):</b> Trong không gian 3 chiều, tứ diện đều <code>ABCD</code> có <code>4</code> đỉnh và <code>6</code> cạnh mà <b>mọi cặp đỉnh đều được nối trực tiếp với nhau bằng một cạnh</b> (đồ thị đầy đủ <code>K₄</code>, mỗi đỉnh có bậc <code>d = 3</code>). Nhờ tính đối xứng tuyệt đối giữa ba đỉnh đáy <code>B, C, D</code> so với đỉnh xuất phát <code>A</code>, ta gộp gọn không gian trạng thái chỉ còn 2 biến:</p>
      <ul>
        <li>Gọi <code>pₙ</code> là xác suất con bọ đứng tại đỉnh <code>A</code> sau <code>n</code> giây (tại <code>n = 0</code> xuất phát ở <code>A</code> nên <code>p₀ = 1</code>).</li>
        <li>Vì tổng xác suất trên cả 4 đỉnh luôn bằng <code>1</code>, xác suất để sau <code>n − 1</code> giây con bọ đang đứng tại một trong ba đỉnh còn lại <code>{B, C, D}</code> chính là <code>1 − p<sub>n−1</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi thời điểm đều được mô tả trọn vẹn qua xác suất tại <code>A</code> là <code>pₙ</code> và xác suất ngoài <code>A</code> là <code>1 − pₙ</code>.</p>
      <p><b>Bước 2 (Xây dựng công thức truy hồi xác suất từ giây <code>n − 1</code> sang giây <code>n</code>):</b> Xét bước bò ở giây thứ <code>n</code> (với <code>n ≥ 1</code>):</p>
      <ul>
        <li><b>Nếu ở giây <code>n − 1</code> con bọ đang đứng tại <code>A</code>:</b> Nó bắt buộc phải bò dọc một trong 3 cạnh <code>AB, AC, AD</code> để rời khỏi <code>A</code>, nên đóng góp xác suất <code>0</code> cho việc ở lại <code>A</code> tại giây <code>n</code>.</li>
        <li><b>Nếu ở giây <code>n − 1</code> con bọ đang đứng ở <code>B</code>, <code>C</code> hoặc <code>D</code> (tổng xác suất <code>1 − p<sub>n−1</sub></code>):</b> Từ bất kỳ đỉnh nào trong ba đỉnh này, có đúng <code>3</code> cạnh tỏa ra đồng khả năng (ví dụ từ <code>B</code> có <code>BA, BC, BD</code>), trong đó có <b>đúng <code>1</code> cạnh</b> dẫn thẳng về <code>A</code> (xác suất chuyển tiếp bằng <code>${frac('1', '3')}</code>)!</li>
      </ul>
      <div class="math-block">pₙ = ${frac('1', '3')} · (1 − p<sub>n−1</sub>) &nbsp;&nbsp;(với mọi n ≥ 1; &nbsp;p₀ = 1)</div>
      <p>✅ <b>Chốt Bước 2:</b> Thiết lập được phương trình truy hồi Markov bậc nhất <code>pₙ = ${frac('1 − p<sub>n−1</sub>', '3')}</code>.</p>
      <p><b>Bước 3 (Tính tuần tự từng nấc từ <code>n = 1</code> đến <code>n = 4</code> và kiểm tra phân số tối giản):</b></p>
      <ul>
        <li><b>Sau 1 giây (<code>n = 1</code>):</b> <code>p₁ = ${frac('1', '3')} × (1 − p₀) = ${frac('1', '3')} × (1 − 1) = 0</code>.</li>
        <li><b>Sau 2 giây (<code>n = 2</code>):</b> <code>p₂ = ${frac('1', '3')} × (1 − p₁) = ${frac('1', '3')} × (1 − 0) = ${frac('1', '3')}</code>.</li>
        <li><b>Sau 3 giây (<code>n = 3</code>):</b> <code>p₃ = ${frac('1', '3')} × (1 − ${frac('1', '3')}) = ${frac('1', '3')} × ${frac('2', '3')} = ${frac('2', '9')}</code>.</li>
        <li><b>Sau 4 giây (<code>n = 4</code>):</b> <code>p₄ = ${frac('1', '3')} × (1 − ${frac('2', '9')}) = ${frac('1', '3')} × ${frac('7', '9')} = ${frac('7', '27')}</code>.</li>
        <li>Vì <code>7</code> là số nguyên tố và <code>27 = 3³</code> không chia hết cho <code>7</code> nên <code>ƯCLN(7, 27) = 1</code>, phân số <code>${frac('7', '27')}</code> đã tối giản hoàn toàn.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Xác suất con bọ đứng tại đỉnh <code>A</code> sau 4 giây bằng <code>${frac('7', '27')}</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng phân phối 4 đỉnh và công thức nghiệm đóng &amp; Kết luận):</b> Ở giây thứ 4, xác suất tại <code>A</code> là <code>${frac('7', '27')} = ${frac('21', '81')}</code>, còn 3 đỉnh đối xứng <code>B, C, D</code> mỗi đỉnh có xác suất <code>${frac('1 − 7/27', '3')} = ${frac('20', '81')}</code> (tổng <code>${frac('21 + 20 + 20 + 20', '81')} = 1</code> ✓); đồng thời khớp công thức đóng <code>pₙ = ${frac('1', '4')} + ${frac('3', '4')}(−${frac('1', '3')})ⁿ</code> tại <code>n = 4</code>: <code>${frac('1', '4')} + ${frac('3', '4')} · ${frac('1', '81')} = ${frac('1', '4')} + ${frac('1', '108')} = ${frac('28', '108')} = ${frac('7', '27')}</code> ✓! Vậy đáp số là <b><code>7/27</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đếm tổ hợp trực tiếp số chu trình 4 cạnh <code>A → v₁ → v₂ → v₃ → A</code> trên không gian mẫu <code>3⁴ = 81</code>):</b> Mỗi giây con bọ có <code>3</code> lựa chọn cạnh kề nên sau 4 giây có tổng cộng <code>3⁴ = 81</code> lộ trình đồng khả năng. Một lộ trình hợp lệ có dạng <code>A → v₁ → v₂ → v₃ → A</code> sao cho hai đỉnh đứng cạnh nhau trong chuỗi luôn khác nhau. Ta phân hoạch theo vị trí trung gian <code>v₂</code> tại giây thứ 2:</p>
      <p><b>Bước 2 (Đếm số lộ trình trong hai trường hợp rời nhau <code>v₂ = A</code> và <code>v₂ ≠ A</code>):</b></p>
      <ul>
        <li><b>Trường hợp 1 (<code>v₂ = A</code>, lộ trình 2 vòng khứ hồi <code>A → v₁ → A → v₃ → A</code>):</b> Chọn <code>v₁ ∈ {B, C, D}</code> có <code>3</code> cách; chọn <code>v₃ ∈ {B, C, D}</code> độc lập có <code>3</code> cách ⇒ có <code>3 × 3 = 9</code> lộ trình.</li>
        <li><b>Trường hợp 2 (<code>v₂ ≠ A</code>, tức <code>v₂ ∈ {B, C, D}</code>):</b> Chọn <code>v₁ ∈ {B, C, D}</code> có <code>3</code> cách; chọn <code>v₂ ∈ {B, C, D}  {v₁}</code> có <code>2</code> cách; cuối cùng chọn <code>v₃</code> vừa phải khác <code>v₂</code> (không đứng yên ở giây 3) vừa phải <b>khác <code>A</code></b> (để giây 4 còn bò từ <code>v₃</code> về <code>A</code> được!), tức <code>v₃ ∈ {B, C, D}  {v₂}</code> có đúng <code>2</code> cách ⇒ có <code>3 × 2 × 2 = 12</code> lộ trình.</li>
      </ul>
      <div class="math-block">P₄(A) = ${frac('9 + 12', '3⁴')} = ${frac('21', '81')} = ${frac('7', '27')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép đếm chu trình trực tiếp trên đồ thị <code>K₄</code> cho ra đúng <code>21</code> lộ trình trên <code>81</code>, rút gọn cho <code>3</code> được phân số tối giản <b><code>7/27</code></b> khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('403-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>144 mã khóa</b> (hoặc <b>144</b>). Phân hoạch chuỗi nhị phân an toàn độ dài <code>n</code> theo đuôi <code>0</code> (còn <code>F(n − 1)</code> chuỗi) hoặc đuôi <code>01</code> (còn <code>F(n − 2)</code> chuỗi) cho truy hồi Fibonacci <code>F(n) = F(n − 1) + F(n − 2)</code> từ <code>F(1) = 2, F(2) = 3</code> tới <code>F(10) = 144</code>.`,
    answerCalcHtml: `Dãy truy hồi <code>F(1) = 2, F(2) = 3</code> và <code>F(n) = F(n − 1) + F(n − 2)</code> cho dãy giá trị từ <code>n = 1..10</code>: <code>2, 3, 5, 8, 13, 21, 34, 55, 89, <b>144</b></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng tổng tổ hợp chèn khe theo số lượng bit 1 (<code>k = 0..5</code>): <code>1 + 10 + 36 + 56 + 35 + 6 = 144</code> mã khóa an toàn khớp 100% với dãy truy hồi.`,
    solutionHtml: `
      <p><b>Bước 1 (Đặt hàm đếm theo độ dài tổng quát <code>n</code> và xác định hai mốc cơ sở <code>n = 1, n = 2</code>):</b> Để đếm số xâu nhị phân độ dài <code>10</code> không chứa hai chữ số <code>1</code> kề nhau mà không bị bỏ sót hay đếm trùng, chiến lược Quy hoạch động chuẩn mực của Toán – Tin là giải cho độ dài tổng quát <code>n</code>. Gọi <code>F(n)</code> là số mã khóa an toàn độ dài <code>n</code>:</p>
      <ul>
        <li><b>Tại <code>n = 1</code>:</b> Có 2 mã khóa độ dài 1 là <code>"0"</code> và <code>"1"</code>, cả hai đều không có cặp <code>"11"</code> nào ⇒ <code>F(1) = 2</code>.</li>
        <li><b>Tại <code>n = 2</code>:</b> Trong <code>2² = 4</code> chuỗi nhị phân (<code>00, 01, 10, 11</code>), chỉ loại duy nhất chuỗi <code>11</code>, còn lại 3 chuỗi hợp lệ <code>{00, 01, 10}</code> ⇒ <code>F(2) = 3</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Khởi tạo chính xác hai giá trị đáy <code>F(1) = 2</code> và <code>F(2) = 3</code>.</p>
      <p><b>Bước 2 (Phân hoạch song ánh theo ký tự tận cùng bên phải để lập công thức truy hồi với <code>n ≥ 3</code>):</b> Xét bất kỳ một mã khóa an toàn nào có độ dài <code>n</code> (<code>n ≥ 3</code>). Ký tự cuối cùng (ở vị trí thứ <code>n</code>) chỉ có thể là <code>0</code> hoặc <code>1</code>, chia tập hợp thành hai nhóm rời nhau hoàn toàn:</p>
      <ul>
        <li><b>Nhóm 1 (Kết thúc bằng chữ số <code>0</code> — dạng <code>[X]0</code>):</b> Vì chữ số <code>0</code> ở cuối không bao giờ gây ra lỗi <code>"11"</code> với chữ số đứng trước nó, nên chuỗi dài <code>n</code> an toàn khi và chỉ khi tiền tố <code>[X]</code> độ dài <code>n − 1</code> là một chuỗi an toàn! Do đó Nhóm 1 có đúng <code>F(n − 1)</code> mã khóa.</li>
        <li><b>Nhóm 2 (Kết thúc bằng chữ số <code>1</code>):</b> Để không vi phạm luật cấm <code>"11"</code> ở hai vị trí cuối, chữ số áp chót (vị trí <code>n − 1</code>) <b>bắt buộc phải là chữ số <code>0</code></b> — tức mọi chuỗi Nhóm 2 đều phải có đuôi cố định <code>[Y]01</code>! Lúc này chữ số <code>0</code> ở vị trí <code>n − 1</code> đóng vai trò vách ngăn cách ly hoàn toàn số <code>1</code> cuối với tiền tố <code>[Y]</code>, nên chuỗi hợp lệ khi và chỉ khi <code>[Y]</code> là chuỗi an toàn bất kỳ độ dài <code>n − 2</code> ⇒ Nhóm 2 có đúng <code>F(n − 2)</code> mã khóa.</li>
      </ul>
      <div class="math-block">F(n) = F(n − 1) + F(n − 2) &nbsp;&nbsp;(với mọi n ≥ 3; &nbsp;F(1) = 2, &nbsp;F(2) = 3)</div>
      <p>✅ <b>Chốt Bước 2:</b> Số mã khóa an toàn tuân theo đúng quy luật cộng hai số hạng liền trước của dãy số Fibonacci dịch chỉ số (<code>F(n) = f<sub>n+2</sub></code>).</p>
      <p><b>Bước 3 (Tính cộng dồn tuần tự từng nấc từ <code>n = 3</code> lên <code>n = 10</code>):</b></p>
      <ul>
        <li><code>F(3) = F(2) + F(1) = 3 + 2 = 5</code>; &nbsp;<code>F(4) = F(3) + F(2) = 5 + 3 = 8</code>; &nbsp;<code>F(5) = 8 + 5 = 13</code>.</li>
        <li><code>F(6) = 13 + 8 = 21</code>; &nbsp;<code>F(7) = 21 + 13 = 34</code>; &nbsp;<code>F(8) = 34 + 21 = 55</code>.</li>
        <li><code>F(9) = 55 + 34 = 89</code>; &nbsp;<code>F(10) = F(9) + F(8) = 89 + 55 = 144</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ở độ dài <code>n = 10</code>, có chính xác <code>F(10) = 144</code> mã khóa an toàn.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc ở cỡ nhỏ <code>n = 3, n = 4</code> &amp; Kết luận):</b> Liệt kê tận tay tại <code>n = 3</code> gồm <code>{000, 001, 010, 100, 101}</code> (đúng <code>5 = F(3)</code> chuỗi ✓); tại <code>n = 4</code> gồm <code>{0000, 0001, 0010, 0100, 1000, 0101, 1010, 1001}</code> (đúng <code>8 = F(4)</code> chuỗi ✓), và tổng tổ hợp khe trống tại <code>n = 10</code> cũng bằng <code>144</code>. Vậy đáp số là <b><code>144</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Vách ngăn Tổ hợp — Phân loại trực tiếp theo số lượng chữ số <code>1</code>):</b> Gọi <code>k</code> là tổng số chữ số <code>1</code> xuất hiện trong mã khóa dài <code>10</code> ký tự, khi đó số chữ số <code>0</code> là <code>10 − k</code>. Xếp trước <code>10 − k</code> chữ số <code>0</code> thành một hàng ngang sẽ tạo ra đúng <code>(10 − k) + 1 = 11 − k</code> khe trống (gồm các khe nằm giữa hai số <code>0</code> và 2 vị trí ở hai đầu mút).</p>
      <p><b>Bước 2 (Xác định miền giá trị của <code>k</code> và tính tổ hợp chọn khe <code>${binom('11 − k', 'k')}</code>):</b></p>
      <ul>
        <li>Không có hai chữ số <code>1</code> nào đứng sát nhau khi và chỉ khi mỗi khe trống chứa tối đa <code>1</code> chữ số <code>1</code>, đòi hỏi <code>k ≤ 11 − k ⇔ 2k ≤ 11 ⇔ k ∈ {0, 1, 2, 3, 4, 5}</code>.</li>
        <li>Với mỗi <code>k ∈ {0..5}</code>, số cách chọn <code>k</code> khe trong <code>11 − k</code> khe là <code>${binom('11 − k', 'k')}</code>:</li>
      </ul>
      <div class="math-block">F(10) = ${binom('11', '0')} + ${binom('10', '1')} + ${binom('9', '2')} + ${binom('8', '3')} + ${binom('7', '4')} + ${binom('6', '5')} = 1 + 10 + 36 + 56 + 35 + 6 = 144</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Tam giác Pascal):</b> Tổng các đường chéo nông trên Tam giác Pascal <code>∑ ${binom('n + 1 − k', 'k')}</code> luôn hội tụ thành số Fibonacci <code>f<sub>n+2</sub></code>; tại <code>n = 10</code> tổng 6 tổ hợp bằng đúng <b><code>144</code></b>, khớp 100% với phương pháp đệ quy!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Biểu diễn Ma trận Chuyển trạng thái <code>2 × 2</code> cho bài toán Chuyên Tin khi <code>n</code> lên tới <code>10¹⁸</code>):</b> Trong thi lập trình Chuyên Tin, nếu đề hỏi số mã khóa độ dài <code>n = 10¹⁸</code> (lấy dư <code>mod 10⁹ + 7</code>), vòng lặp cộng <code>O(n)</code> sẽ bị quá thời gian. Ta gọi <code>Aₙ</code> là số chuỗi hợp lệ dài <code>n</code> kết thúc bằng <code>0</code> và <code>Bₙ</code> là số chuỗi kết thúc bằng <code>1</code>: khi đó <code>Aₙ = A<sub>n−1</sub> + B<sub>n−1</sub></code> và <code>Bₙ = A<sub>n−1</sub></code>, tương ứng phép nhân ma trận <code>M = [[1, 1], [1, 0]]</code>.</p>
      <p><b>Bước 2 (Áp dụng hằng đẳng thức Nhân đôi chỉ số Fibonacci từ lũy thừa nhanh ma trận):</b> Đối chiếu với dãy Fibonacci chuẩn (<code>f₁ = f₂ = 1, f₃ = 2, f₄ = 3, f₅ = 5, f₆ = 8, f₇ = 13</code>), ta có <code>F(n) = f<sub>n+2</sub></code> nên cần tính <code>F(10) = f₁₂</code>. Từ đồng nhất thức <code>M²ᵐ = Mᵐ · Mᵐ</code> rút ra công thức nhảy bậc đôi <code>f<sub>2m</sub> = fₘ(f<sub>m+1</sub> + f<sub>m−1</sub>)</code>. Thay <code>m = 6</code>:</p>
      <div class="math-block">F(10) = f₁₂ = f₆ · (f₇ + f₅) = 8 × (13 + 5) = 8 × 18 = 144</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ từ các giá trị nhỏ ở bậc <code>5, 6, 7</code>, phép nhân đôi chỉ số nhảy thẳng tới bậc <code>12</code> ra ngay <b><code>144</code></b> (và giải thích thuật toán lũy thừa nhị phân <code>O(log n)</code> trong Tin học), trùng khớp tuyệt đối với hai cách trên!</p>
    `
  });

  upgradeDetailedV26('403-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>15 cách</b> (hoặc <b>15</b>). Áp dụng quy hoạch động leo thang với ràng buộc bậc gãy <code>W(5) = 0</code> và <code>W(k) = W(k − 1) + W(k − 2)</code> tại các bậc lành: từ <code>W(0) = W(1) = 1</code> tính tới <code>W(4) = 5, W(6) = 5, W(7) = 5, W(8) = 10, W(9) = 15</code>.`,
    answerCalcHtml: `Tính mảng quy hoạch động <code>W(0..9)</code> với <code>W(5) = 0</code>: <code>1, 1, 2, 3, 5, 0, 5, 5, 10, <b>15</b></code> (hoặc nhân qua khe nhảy bắt buộc <code>4 → 6</code>: <code>W(4) × 1 × W(3) = 5 × 3 = 15</code>).`,
    answerVerifyHtml: `Kiểm chứng chéo bằng đếm phần bù: tổng số cách leo 9 bậc không hỏng là <code>55</code> cách; số lộ trình dẫm vào bậc 5 là <code>8 × 5 = 40</code> cách; trừ phần bù được <code>55 − 40 = 15</code> cách khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Mô hình hóa Quy hoạch động mảng 1 chiều cho bài toán leo thang có chướng ngại vật):</b> Gọi <code>W(k)</code> là số cách leo hợp lệ từ sàn nhà (bậc <code>0</code>) lên đến đúng bậc thứ <code>k</code> mà không dẫm vào bậc gãy. Trước hết ta thiết lập trạng thái cơ sở và công thức chuyển trạng thái tại các bậc nguyên lành:</p>
      <ul>
        <li>Tại sàn xuất phát <code>k = 0</code>: có đúng <code>1</code> trạng thái ban đầu (đứng yên ở vạch xuất phát) ⇒ <code>W(0) = 1</code>.</li>
        <li>Tại bậc <code>k = 1</code>: chỉ có <code>1</code> cách duy nhất là bước đơn <code>0 → 1</code> ⇒ <code>W(1) = 1</code>.</li>
        <li>Tại mọi bậc nguyên lành <code>k ≥ 2</code>: bước chân cuối cùng đặt lên bậc <code>k</code> chỉ có thể xuất phát từ bậc <code>k − 1</code> (bước 1 bậc) hoặc từ bậc <code>k − 2</code> (bước đôi 2 bậc). Hai nhóm hành trình này rời nhau và vét cạn mọi khả năng nên <code>W(k) = W(k − 1) + W(k − 2)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thiết lập công thức cộng trạng thái <code>W(k) = W(k − 1) + W(k − 2)</code> trên mọi bậc lành với <code>W(0) = W(1) = 1</code>.</p>
      <p><b>Bước 2 (Tính đoạn dưới bậc gãy <code>k = 2..4</code> và gán trạng thái cấm <code>W(5) = 0</code>):</b> Đây là kỹ thuật quan trọng nhất của Quy hoạch động trên lưới/cầu thang có ô cấm: tại ô bị cấm, thay vì phải viết lại công thức phức tạp cho các ô phía sau, ta chỉ cần <b>khóa cứng số cách tại ô cấm bằng <code>0</code></b>!</p>
      <ul>
        <li>Bậc 2: <code>W(2) = W(1) + W(0) = 1 + 1 = 2</code> cách (gồm <code>0→1→2</code> và <code>0→2</code>).</li>
        <li>Bậc 3: <code>W(3) = W(2) + W(1) = 2 + 1 = 3</code> cách; &nbsp;Bậc 4: <code>W(4) = W(3) + W(2) = 3 + 2 = 5</code> cách.</li>
        <li>Bậc 5 bị gãy cấm đặt chân lên ⇒ không tồn tại hành trình hợp lệ nào kết thúc hay đi qua bậc 5:</li>
      </ul>
      <div class="math-block">W(5) = 0 &nbsp;&nbsp;và&nbsp;&nbsp; W(k) = W(k − 1) + W(k − 2) &nbsp;&nbsp;(∀k ∈ {2, 3, 4, 6, 7, 8, 9})</div>
      <p>✅ <b>Chốt Bước 2:</b> Tính được <code>W(4) = 5</code> và đặt tường chắn quy hoạch động <code>W(5) = 0</code>.</p>
      <p><b>Bước 3 (Lan truyền công thức cộng vượt qua bậc gãy lên tới đích <code>k = 9</code>):</b> Áp dụng tiếp đúng quy tắc cộng hai bậc liền trước từ bậc 6 đến bậc 9 (nhờ <code>W(5) = 0</code>, mọi nhánh đi từ bậc 5 tự động bị nhân/cộng 0 loại bỏ!):</p>
      <ul>
        <li><b>Bậc 6:</b> <code>W(6) = W(5) + W(4) = 0 + 5 = 5</code> cách (phản ánh đúng việc muốn lên 6 chỉ có thể nhảy đôi từ 4!).</li>
        <li><b>Bậc 7:</b> <code>W(7) = W(6) + W(5) = 5 + 0 = 5</code> cách (muốn lên 7 chỉ có thể bước đơn từ 6, không thể nhảy đôi từ 5!).</li>
        <li><b>Bậc 8:</b> <code>W(8) = W(7) + W(6) = 5 + 5 = 10</code> cách.</li>
        <li><b>Bậc 9 (Đích):</b> <code>W(9) = W(8) + W(7) = 10 + 5 = 15</code> cách.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng số cách hợp lệ leo từ sàn nhà lên tới bậc thứ 9 là <code>W(9) = 15</code> cách.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc bằng liệt kê phân rã hai nửa &amp; Kết luận):</b> Để lên bậc 4 có 5 cách <code>{1111, 112, 121, 211, 22}</code>, bắt buộc nối bước <code>+2</code> sang bậc 6, rồi từ bậc 6 lên bậc 9 (cách 3 bậc) có 3 cách <code>{111, 12, 21}</code>; ghép mọi cặp đầu – đuôi tạo thành đúng <code>5 × 3 = 15</code> dãy bước chân hợp lệ không hề chạm bậc 5! Vậy đáp số là <b><code>15 cách</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phân tích "Cổ chai bắt buộc <code>4 → 6</code>" chia bài toán thành hai nửa độc lập):</b> Vì mỗi bước chân chỉ vượt tối đa <code>2</code> bậc mà bậc <code>5</code> bị gãy, không ai có thể nhảy một bước từ bậc <code>3</code> vọt thẳng lên bậc <code>6</code> (khoảng cách 3 bậc!). Điều đó ép buộc <b>100% lộ trình hợp lệ</b> đều phải đặt chân xuống bậc <code>4</code>, thực hiện cú nhảy đôi duy nhất <code>4 → 6</code> để vượt qua bậc 5, rồi mới leo tiếp từ bậc <code>6</code> lên bậc <code>9</code>!</p>
      <p><b>Bước 2 (Áp dụng Quy tắc Nhân Tổ hợp cho 3 chặng nối tiếp):</b> Gọi <code>g(m)</code> là số cách leo <code>m</code> bậc nguyên lành liên tiếp (<code>g(1) = 1, g(2) = 2, g(3) = 3, g(4) = 5, g(5) = 8, ..., g(9) = 55</code>):</p>
      <ul>
        <li>Chặng 1 (từ bậc <code>0</code> lên bậc <code>4</code> — leo 4 bậc lành): có <code>g(4) = 5</code> cách.</li>
        <li>Chặng 2 (nhảy qua bậc gãy từ <code>4</code> lên <code>6</code>): có duy nhất <code>1</code> cách (bước đôi).</li>
        <li>Chặng 3 (từ bậc <code>6</code> lên bậc <code>9</code> — tương đương leo <code>9 − 6 = 3</code> bậc lành): có <code>g(3) = 3</code> cách.</li>
      </ul>
      <div class="math-block">Tổng số cách = g(4) × 1 × g(9 − 6) = 5 × 1 × 3 = 15 &nbsp;(cách)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Đếm Phần bù):</b> Nếu bậc 5 không gãy, tổng số cách leo 9 bậc là <code>g(9) = 55</code>. Số cách vi phạm (có đặt chân lên bậc 5) bằng số cách đi <code>0 → 5</code> nhân số cách đi <code>5 → 9</code>, tức <code>g(5) × g(4) = 8 × 5 = 40</code> cách. Lấy tổng trừ phần vi phạm được <code>55 − 40 = <b>15 cách</b></code>, cả ba cách giải khớp nhau 100%!</p>
    `
  });

  upgradeDetailedV26('403-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>171 cách lát</b> (hoặc <b>171</b>). Phân hoạch cột cuối của hành lang <code>2 × n</code> theo 1 viên dọc (còn <code>a<sub>n−1</sub></code>) hoặc khối <code>2 × 2</code> gồm 2 viên ngang / 1 viên vuông (còn <code>2a<sub>n−2</sub></code>), cho dãy Jacobsthal <code>aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></code> đạt <code>a₈ = 171</code>.`,
    answerCalcHtml: `Từ <code>a₁ = 1, a₂ = 3</code> và <code>aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></code>, tính tuần tự dãy <code>a₁..a₈</code>: <code>1, 3, 5, 11, 21, 43, 85, <b>171</b></code> cách lát.`,
    answerVerifyHtml: `Kiểm chứng bằng công thức đóng của dãy Jacobsthal <code>aₙ = ${frac('2<sup>n+1</sup> + (−1)ⁿ', '3')}</code>: tại <code>n = 2</code> cho <code>${frac('8 + 1', '3')} = 3</code> ✓; tại <code>n = 8</code> cho <code>${frac('512 + 1', '3')} = ${frac('513', '3')} = 171</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập bài toán tổng quát <code>2 × n</code> và đếm trực tiếp hai trạng thái cơ sở <code>n = 1, n = 2</code>):</b> Gọi <code>aₙ</code> là số cách lát kín hành lang hình chữ nhật kích thước <code>2 × n</code> (cao 2 hàng, dài <code>n</code> cột) bằng hai loại gạch <code>1 × 2</code> và <code>2 × 2</code>:</p>
      <ul>
        <li><b>Tại <code>n = 1</code> (hành lang <code>2 × 1</code>):</b> Diện tích chỉ gồm 2 ô xếp dọc, không nhét vừa gạch <code>2 × 2</code> hay gạch ngang, nên chỉ có duy nhất <code>1</code> cách đặt 1 viên <code>1 × 2</code> dựng dọc ⇒ <code>a₁ = 1</code>.</li>
        <li><b>Tại <code>n = 2</code> (khung vuông <code>2 × 2</code>):</b> Có đúng <code>3</code> cách lát phân biệt: (1) dùng 2 viên <code>1 × 2</code> dựng dọc cạnh nhau; (2) dùng 2 viên <code>1 × 2</code> đặt nằm ngang chồng lên nhau; hoặc (3) dùng đúng 1 viên gạch vuông lớn <code>2 × 2</code> ⇒ <code>a₂ = 3</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hai mốc khởi đầu của dãy là <code>a₁ = 1</code> và <code>a₂ = 3</code> (lưu ý <code>a₂ = 3</code> chứ không phải <code>2</code> như bài chỉ có gạch domino!).</p>
      <p><b>Bước 2 (Phân hoạch vét cạn và rời nhau theo cách phủ cột cuối cùng thứ <code>n</code> với <code>n ≥ 3</code>):</b> Nhìn vào cột thứ <code>n</code> ở đầu tận cùng bên phải của hành lang <code>2 × n</code>, mọi cách lát hợp lệ đều thuộc đúng một trong ba kiểu phủ mép phải sau đây:</p>
      <ul>
        <li><b>Kiểu 1 (Cột <code>n</code> được phủ bởi 1 viên <code>1 × 2</code> dựng dọc):</b> Bỏ viên dọc này ra, phần còn lại bên trái là hành lang phẳng phiu <code>2 × (n − 1)</code> ⇒ có đúng <code>a<sub>n−1</sub></code> cách.</li>
        <li><b>Kiểu 2 (Hai cột cuối <code>n − 1</code> và <code>n</code> được phủ bởi 1 viên vuông <code>2 × 2</code>):</b> Bỏ viên vuông này ra, phần còn lại bên trái là hành lang phẳng <code>2 × (n − 2)</code> ⇒ có đúng <code>a<sub>n−2</sub></code> cách.</li>
        <li><b>Kiểu 3 (Ô trên của cột <code>n</code> được phủ bởi 1 viên <code>1 × 2</code> nằm ngang):</b> Viên ngang này chiếm ô trên của cột <code>n − 1</code> và cột <code>n</code>. Lúc đó ô dưới cùng của cột <code>n</code> không thể đặt gạch dọc hay gạch <code>2 × 2</code> (vì sẽ đè lên viên ngang vừa đặt!), nên <b>bắt buộc</b> cũng phải phủ bởi 1 viên <code>1 × 2</code> nằm ngang thứ hai! Bỏ cặp 2 viên ngang này ra cũng để lại hành lang phẳng <code>2 × (n − 2)</code> ⇒ có thêm <code>a<sub>n−2</sub></code> cách.</li>
      </ul>
      <div class="math-block">aₙ = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−2</sub> = a<sub>n−1</sub> + 2 · a<sub>n−2</sub> &nbsp;&nbsp;(∀n ≥ 3; &nbsp;a₁ = 1, &nbsp;a₂ = 3)</div>
      <p>✅ <b>Chốt Bước 2:</b> Thiết lập được hệ thức truy hồi dãy số Jacobsthal nổi tiếng <code>aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></code>.</p>
      <p><b>Bước 3 (Tính tuần tự từng cột từ <code>n = 3</code> lên đến <code>n = 8</code>):</b></p>
      <ul>
        <li><code>a₃ = a₂ + 2a₁ = 3 + 2(1) = 5</code>; &nbsp;<code>a₄ = a₃ + 2a₂ = 5 + 2(3) = 11</code>.</li>
        <li><code>a₅ = a₄ + 2a₃ = 11 + 2(5) = 21</code>; &nbsp;<code>a₆ = a₅ + 2a₄ = 21 + 2(11) = 43</code>.</li>
        <li><code>a₇ = a₆ + 2a₅ = 43 + 2(21) = 85</code>; &nbsp;<code>a₈ = a₇ + 2a₆ = 85 + 2(43) = 85 + 86 = 171</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số cách lát kín hành lang <code>2 × 8</code> bằng đúng <code>a₈ = 171</code> cách.</p>
      <p><b>Bước 4 (Thử lại bằng đếm tổ hợp trực tiếp theo số khối rộng 2 cột &amp; Kết luận):</b> Mỗi cách lát gồm <code>k</code> khối rộng 2 cột (<code>k ∈ {0..4}</code>, mỗi khối có <code>2</code> kiểu chọn: 1 viên <code>2×2</code> hoặc 2 viên <code>1×2</code> ngang) và <code>8 − 2k</code> khối dọc rộng 1 cột; tổng cộng <code>∑ ${binom('8 − k', 'k')} · 2ᵏ = ${binom('8', '0')}·1 + ${binom('7', '1')}·2 + ${binom('6', '2')}·4 + ${binom('5', '3')}·8 + ${binom('4', '4')}·16 = 1 + 14 + 60 + 80 + 16 = 171</code> (khớp 100%!). Vậy có <b><code>171 cách lát</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Dẫn xuất Công thức đóng <code>aₙ = ${frac('2<sup>n+1</sup> + (−1)ⁿ', '3')}</code> bằng hai cấp số nhân sơ cấp):</b> Từ hệ thức truy hồi <code>aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></code> (<code>a₁ = 1, a₂ = 3</code>), ta biến đổi tương đương thành hai cấp số nhân song song để khử đệ quy:</p>
      <ul>
        <li><b>Cấp số nhân thứ nhất (công bội <code>2</code>):</b> Cộng <code>a<sub>n−1</sub></code> vào hai vế được <code>aₙ + a<sub>n−1</sub> = 2(a<sub>n−1</sub> + a<sub>n−2</sub>)</code>. Nhân lùi xuống đáy: <code>aₙ + a<sub>n−1</sub> = 2<sup>n−2</sup>(a₂ + a₁) = 2<sup>n−2</sup> × 4 = 2ⁿ</code> &nbsp;(1).</li>
        <li><b>Cấp số nhân thứ hai (công bội <code>−1</code>):</b> Trừ <code>2a<sub>n−1</sub></code> ở hai vế được <code>aₙ − 2a<sub>n−1</sub> = −(a<sub>n−1</sub> − 2a<sub>n−2</sub>)</code>. Nhân lùi xuống đáy: <code>aₙ − 2a<sub>n−1</sub> = (−1)<sup>n−2</sup>(a₂ − 2a₁) = (−1)<sup>n−2</sup> × 1 = (−1)ⁿ</code> &nbsp;(2).</li>
      </ul>
      <p><b>Bước 2 (Khử <code>a<sub>n−1</sub></code> tìm nghiệm tổng quát và thay <code>n = 8</code>):</b> Lấy <code>2 × (1) + (2)</code> vế theo vế:</p>
      <div class="math-block">3aₙ = 2<sup>n+1</sup> + (−1)ⁿ &nbsp;⇒&nbsp; aₙ = ${frac('2<sup>n+1</sup> + (−1)ⁿ', '3')} &nbsp;⇒&nbsp; a₈ = ${frac('2⁹ + (−1)⁸', '3')} = ${frac('512 + 1', '3')} = 171</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lưu ý từ (2) ta cũng có quy luật nhân đôi đan dấu siêu tốc <code>aₙ = 2a<sub>n−1</sub> + (−1)ⁿ</code> (<code>1 → 3 → 5 → 11 → 21 → 43 → 85 → 171</code>). Mọi con đường đại số và tổ hợp đều cho đúng <b><code>171 cách</code></b>!</p>
    `
  });

  upgradeDetailedV26('403-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>164 chuỗi</b> (hoặc <b>164</b>). Gọi <code>Tₙ</code> là số chuỗi tam phân độ dài <code>n</code> không chứa <code>"00"</code>: đuôi khác <code>0</code> có <code>2T<sub>n−1</sub></code> chuỗi, đuôi <code>10</code> hoặc <code>20</code> có <code>2T<sub>n−2</sub></code> chuỗi; truy hồi <code>Tₙ = 2(T<sub>n−1</sub> + T<sub>n−2</sub>)</code> từ <code>T₁ = 3, T₂ = 8</code> cho <code>T₅ = 164</code>.`,
    answerCalcHtml: `Từ <code>T₁ = 3, T₂ = 8</code> và <code>Tₙ = 2(T<sub>n−1</sub> + T<sub>n−2</sub>)</code>, tính tuần tự: <code>T₃ = 22</code>, <code>T₄ = 60</code>, <code>T₅ = 2(60 + 22) = <b>164</b></code> chuỗi.`,
    answerVerifyHtml: `Kiểm chứng chéo bằng đếm tổ hợp theo số lượng chữ số 0 (<code>k = 0..3</code>): <code>2⁵ + ${binom('5', '1')}·2⁴ + ${binom('4', '2')}·2³ + ${binom('3', '3')}·2² = 32 + 80 + 48 + 4 = 164</code> chuỗi khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Mở rộng từ nhị phân lên hệ tam phân <code>{0, 1, 2}</code> và tính hai giá trị cơ sở <code>T₁, T₂</code>):</b> Khác với Đề 1 (nơi khác chữ số bị cấm chỉ có <code>1</code> lựa chọn duy nhất), trong bảng chữ cái tam phân <code>{0, 1, 2}</code> có tới <b><code>2</code> chữ số khác <code>0</code></b> là <code>1</code> và <code>2</code>! Gọi <code>Tₙ</code> là số chuỗi tam phân độ dài <code>n</code> không có hai chữ số <code>0</code> nào đứng liền kề nhau:</p>
      <ul>
        <li><b>Tại <code>n = 1</code>:</b> Cả 3 chuỗi một ký tự <code>"0", "1", "2"</code> đều hợp lệ ⇒ <code>T₁ = 3</code>.</li>
        <li><b>Tại <code>n = 2</code>:</b> Tổng số chuỗi tam phân độ dài 2 là <code>3 × 3 = 9</code> chuỗi, trong đó chỉ có duy nhất <code>1</code> chuỗi vi phạm là <code>"00"</code> ⇒ <code>T₂ = 9 − 1 = 8</code> chuỗi.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Xác định hai mốc đáy cơ sở <code>T₁ = 3</code> và <code>T₂ = 8</code>.</p>
      <p><b>Bước 2 (Phân hoạch theo ký tự cuối cùng để thiết lập công thức truy hồi với <code>n ≥ 3</code>):</b> Xét một chuỗi tam phân an toàn bất kỳ độ dài <code>n</code> (<code>n ≥ 3</code>). Ta chia thành hai nhóm rời nhau tùy theo chữ số cuối cùng khác <code>0</code> hay bằng <code>0</code>:</p>
      <ul>
        <li><b>Nhóm 1 (Chữ số cuối cùng khác <code>0</code>):</b> Chữ số ở vị trí thứ <code>n</code> có <b><code>2</code> cách chọn</b> (là <code>1</code> hoặc <code>2</code>). Vì chữ số này khác <code>0</code> nên nó không thể tạo thành cặp <code>"00"</code> với phần đứng trước; do đó <code>n − 1</code> vị trí đầu chỉ cần là một chuỗi an toàn bất kỳ độ dài <code>n − 1</code> (có <code>T<sub>n−1</sub></code> cách) ⇒ theo quy tắc nhân, Nhóm 1 có <code>2 · T<sub>n−1</sub></code> chuỗi.</li>
        <li><b>Nhóm 2 (Chữ số cuối cùng bằng <code>0</code>):</b> Để không tạo ra <code>"00"</code> ở hai vị trí cuối, chữ số áp chót ở vị trí <code>n − 1</code> bắt buộc phải khác <code>0</code> — tức cặp 2 chữ số cuối có <b><code>2</code> cách chọn</b> (là <code>"10"</code> hoặc <code>"20"</code>). Chữ số khác <code>0</code> ở vị trí <code>n − 1</code> đã khóa an toàn cho số <code>0</code> cuối, nên phần tiền tố dài <code>n − 2</code> có <code>T<sub>n−2</sub></code> cách chọn ⇒ Nhóm 2 có <code>2 · T<sub>n−2</sub></code> chuỗi.</li>
      </ul>
      <div class="math-block">Tₙ = 2 · T<sub>n−1</sub> + 2 · T<sub>n−2</sub> = 2(T<sub>n−1</sub> + T<sub>n−2</sub>) &nbsp;&nbsp;(∀n ≥ 3; &nbsp;T₁ = 3, &nbsp;T₂ = 8)</div>
      <p>✅ <b>Chốt Bước 2:</b> Thiết lập được hệ thức truy hồi tổng quát có hệ số nhân 2: <code>Tₙ = 2(T<sub>n−1</sub> + T<sub>n−2</sub>)</code>.</p>
      <p><b>Bước 3 (Tính tuần tự từng bậc từ <code>n = 3</code> lên đến <code>n = 5</code>):</b></p>
      <ul>
        <li>Tại <code>n = 3</code>: <code>T₃ = 2 × (T₂ + T₁) = 2 × (8 + 3) = 2 × 11 = 22</code> chuỗi.</li>
        <li>Tại <code>n = 4</code>: <code>T₄ = 2 × (T₃ + T₂) = 2 × (22 + 8) = 2 × 30 = 60</code> chuỗi.</li>
        <li>Tại <code>n = 5</code>: <code>T₅ = 2 × (T₄ + T₃) = 2 × (60 + 22) = 2 × 82 = 164</code> chuỗi.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Có chính xác <code>T₅ = 164</code> chuỗi tam phân độ dài 5 không chứa hai số <code>0</code> kề nhau.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc ở <code>n = 3</code> bằng phần bù &amp; Kết luận):</b> Tại <code>n = 3</code>, tổng số chuỗi là <code>3³ = 27</code>; các chuỗi vi phạm chứa <code>"00"</code> chỉ gồm <code>{000, 001, 002, 100, 200}</code> (đúng <code>5</code> chuỗi) ⇒ còn lại <code>27 − 5 = 22 = T₃</code> khớp 100%; tại <code>n = 5</code> tổng tổ hợp khe trống cho <code>32 + 80 + 48 + 4 = 164</code> chuỗi. Vậy đáp số là <b><code>164 chuỗi</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Vách ngăn Tổ hợp có trọng số <code>2<sup>5−k</sup></code> theo số chữ số <code>0</code>):</b> Gọi <code>k</code> là số chữ số <code>0</code> xuất hiện trong chuỗi 5 ô. Vì không có hai số <code>0</code> nào kề nhau trên 5 ô nên tối đa chỉ đặt được <code>3</code> số <code>0</code> (ở vị trí 1, 3, 5), tức <code>k ∈ {0, 1, 2, 3}</code>. Với mỗi <code>k</code>, ta viết trước <code>5 − k</code> chữ số "khác 0" (mỗi vị trí có <code>2</code> cách chọn là <code>1</code> hoặc <code>2</code>, sinh hệ số <code>2<sup>5−k</sup></code>), rồi chọn <code>k</code> khe trong <code>(5 − k) + 1 = 6 − k</code> khe xen kẽ để đặt <code>k</code> số <code>0</code>.</p>
      <p><b>Bước 2 (Tính số chuỗi cho từng giá trị <code>k = 0, 1, 2, 3</code> và cộng tổng):</b></p>
      <ul>
        <li><code>k = 0</code> (không có số 0 nào): <code>${binom('6', '0')} × 2⁵ = 1 × 32 = 32</code> chuỗi.</li>
        <li><code>k = 1</code> (chọn 1 trong 5 khe quanh 4 chữ số khác 0): <code>${binom('5', '1')} × 2⁴ = 5 × 16 = 80</code> chuỗi.</li>
        <li><code>k = 2</code> (chọn 2 trong 4 khe quanh 3 chữ số khác 0): <code>${binom('4', '2')} × 2³ = 6 × 8 = 48</code> chuỗi.</li>
        <li><code>k = 3</code> (chọn 3 trong 3 khe quanh 2 chữ số khác 0, dạng <code>0X0Y0</code>): <code>${binom('3', '3')} × 2² = 1 × 4 = 4</code> chuỗi.</li>
      </ul>
      <div class="math-block">T₅ = 32 + 80 + 48 + 4 = 164 &nbsp;(chuỗi mã an toàn)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Hệ Quy hoạch động 2 trạng thái):</b> Bạn cũng có thể tách <code>Aₙ</code> (kết thúc bằng 0) và <code>Bₙ</code> (kết thúc khác 0) với <code>Aₙ = B<sub>n−1</sub>, Bₙ = 2(A<sub>n−1</sub> + B<sub>n−1</sub>)</code>: <code>(1, 2) → (2, 6) → (6, 16) → (16, 44) → (44, 120)</code>, tổng <code>44 + 120 = <b>164 chuỗi</b></code> khớp 100%!</p>
    `
  });

  upgradeDetailedV26('411-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 nhóm</b> (hoặc nhập <b>4</b>). Sắp xếp 8 nhóm tăng dần theo giờ kết thúc rồi chọn tham lam không xung đột được chuỗi 4 nhóm <code>B[9, 11) → D[11, 13) → F[13, 15) → G[15, 17)</code>; đồng thời dùng 4 mốc giờ chốt chứng minh không thể chọn 5 nhóm.`,
    answerCalcHtml: `Xếp theo giờ kết thúc: <code>B[9,11), C[10,13), D[11,13), A[8,14), F[13,15), E[12,16), G[15,17), H[16,18)</code>. Quét chọn lần lượt <code>B → D → F → G</code> thu được tối đa <b><code>4</code></b> nhóm.`,
    answerVerifyHtml: `Kiểm chứng hai chiều: bốn ca <code>[9,11), [11,13), [13,15), [15,17)</code> đôi một không giao nhau; và cả 8 nhóm đều chứa ít nhất 1 trong 4 thời điểm <code>{10.5, 12.5, 14.5, 16.5}</code> nên tối đa chỉ có 4 nhóm.`,
    solutionHtml: `
      <p><b>Bước 1 (Sắp xếp toàn bộ 8 nhóm theo Giờ Kết Thúc tăng dần và giải thích bản chất Tham lam):</b> Trong bài toán Lập lịch Đoạn thẳng (<i>Interval Scheduling</i>), hai bẫy trực giác phổ biến nhất đều dẫn tới sai lầm: nếu chọn nhóm "bắt đầu sớm nhất" sẽ vướng ngay <code>A[8, 14)</code> chiếm phòng suốt 6 tiếng; nếu chọn nhóm "ngắn nhất" cũng có thể chắn ngang hai nhóm hai bên. Tiêu chuẩn Tham lam đúng duy nhất là ưu tiên nhóm <b>trả phòng sớm nhất (Giờ kết thúc nhỏ nhất)</b> để dành tối đa quỹ thời gian phía sau! Ta xếp lại 8 nhóm theo giờ kết thúc tăng dần:</p>
      <div class="math-block">B[9, 11) → C[10, 13) → D[11, 13) → A[8, 14) → F[13, 15) → E[12, 16) → G[15, 17) → H[16, 18)</div>
      <ul>
        <li><i>Chứng minh bổ đề đổi chỗ (Exchange Argument):</i> Giả sử một lịch tối ưu bất kỳ có ca đầu tiên kết thúc lúc <code>e₁</code>. Vì <code>B[9, 11)</code> kết thúc sớm nhất toàn danh sách nên <code>11 ≤ e₁</code>; do mọi ca thứ hai trở đi của lịch kia đều bắt đầu <code>≥ e₁ ≥ 11</code>, ta thay ca đầu đó bằng <code>B[9, 11)</code> vẫn hoàn toàn hợp lệ và không giảm số lượng ca!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Danh sách đã chuẩn hóa theo giờ kết thúc tăng dần <code>11 ≤ 13 ≤ 13 ≤ 14 ≤ 15 ≤ 16 ≤ 17 ≤ 18</code>.</p>
      <p><b>Bước 2 (Thực thi thuật toán quét tuyến tính từ trái sang phải để chọn chuỗi ca cực đại):</b></p>
      <ul>
        <li><b>Lượt 1:</b> Chọn ca đầu tiên <b><code>B[9, 11)</code></b> (mốc giải phóng phòng <code>T = 11h</code>). Xét <code>C[10, 13)</code> có giờ bắt đầu <code>10 &lt; 11</code> bị trùng giờ ⇒ Loại <code>C</code>.</li>
        <li><b>Lượt 2:</b> Xét <code>D[11, 13)</code> có giờ bắt đầu <code>11 ≥ 11</code> (vừa khít!) ⇒ Chọn <b><code>D[11, 13)</code></b> (cập nhật <code>T = 13h</code>). Xét <code>A[8, 14)</code> bắt đầu <code>8 &lt; 13</code> ⇒ Loại <code>A</code>.</li>
        <li><b>Lượt 3:</b> Xét <code>F[13, 15)</code> có giờ bắt đầu <code>13 ≥ 13</code> ⇒ Chọn <b><code>F[13, 15)</code></b> (cập nhật <code>T = 15h</code>). Xét <code>E[12, 16)</code> bắt đầu <code>12 &lt; 15</code> ⇒ Loại <code>E</code>.</li>
        <li><b>Lượt 4:</b> Xét <code>G[15, 17)</code> có giờ bắt đầu <code>15 ≥ 15</code> ⇒ Chọn <b><code>G[15, 17)</code></b> (cập nhật <code>T = 17h</code>). Xét <code>H[16, 18)</code> bắt đầu <code>16 &lt; 17</code> ⇒ Loại <code>H</code> (lưu ý ở Lượt 4 nếu chọn <code>H[16, 18)</code> thay cho <code>G</code> cũng vẫn được đúng 4 ca).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Xây dựng được phương án hợp lệ phục vụ <code>4</code> nhóm: <code>B[9, 11), D[11, 13), F[13, 15), G[15, 17)</code>.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ chặn trên <code>≤ 4</code> bằng 4 thời điểm đinh ghim Dirichlet):</b> Để bài làm tự luận Toán rời rạc thuyết phục tuyệt đối không cần dẫn lại định lý Tham lam tổng quát, ta chỉ ra <b>4 thời điểm chốt</b> trong ngày phủ sạch cả 8 nhóm:</p>
      <ul>
        <li>Thời điểm <code>t₁ = 10.5h</code> nằm bên trong 3 nhóm: <code>A[8, 14), B[9, 11), C[10, 13)</code>.</li>
        <li>Thời điểm <code>t₂ = 12.5h</code> nằm bên trong nhóm: <code>D[11, 13)</code> (cùng <code>A, C, E</code>).</li>
        <li>Thời điểm <code>t₃ = 14.5h</code> nằm bên trong 2 nhóm: <code>E[12, 16), F[13, 15)</code>.</li>
        <li>Thời điểm <code>t₄ = 16.5h</code> nằm bên trong 2 nhóm: <code>G[15, 17), H[16, 18)</code>.</li>
        <li>Mọi nhóm trong 8 nhóm <code>A..H</code> đều hoạt động tại ít nhất một trong 4 thời điểm <code>{10.5, 12.5, 14.5, 16.5}</code>. Nếu chọn được <code>≥ 5</code> nhóm, theo Nguyên lý Dirichlet phải có ít nhất 2 nhóm cùng hoạt động tại 1 trong 4 thời điểm trên (trùng giờ, vô lý!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Chứng minh được bất đẳng thức chặn trên số nhóm không trùng giờ tối đa là <code>4</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu 4 khung nửa mở <code>[9, 11), [11, 13), [13, 15), [15, 17)</code> hoàn toàn rời nhau từng đôi một và khớp với cận trên đối ngẫu bằng <code>4</code>. Vậy phòng máy phục vụ tối đa <b><code>4 nhóm</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Thiết lập Bài toán Đối ngẫu Phân hoạch Clique trên Đồ thị Đoạn thẳng):</b> Trong Lý thuyết Đồ thị Đoạn thẳng (<i>Interval Graphs</i>), số đoạn rời nhau lớn nhất luôn không vượt quá số cụm xung đột (clique) nhỏ nhất phủ kín toàn bộ tập đỉnh. Hai đoạn xung đột khi chúng cùng chứa một thời điểm thực <code>t</code>.</p>
      <p><b>Bước 2 (Phân hoạch toàn bộ 8 nhóm vào 4 lồng xung đột đôi một rời nhau):</b></p>
      <ul>
        <li><b>Lồng 1 (xung đột tại <code>10.5h</code>):</b> <code>S₁ = {A[8, 14), B[9, 11), C[10, 13)}</code> ⇒ mọi lịch hợp lệ lấy từ <code>S₁</code> tối đa <code>1</code> nhóm.</li>
        <li><b>Lồng 2 (xung đột tại <code>12.5h</code>):</b> <code>S₂ = {D[11, 13)}</code> ⇒ lấy từ <code>S₂</code> tối đa <code>1</code> nhóm.</li>
        <li><b>Lồng 3 (xung đột tại <code>14.5h</code>):</b> <code>S₃ = {E[12, 16), F[13, 15)}</code> ⇒ lấy từ <code>S₃</code> tối đa <code>1</code> nhóm.</li>
        <li><b>Lồng 4 (xung đột tại <code>16.5h</code>):</b> <code>S₄ = {G[15, 17), H[16, 18)}</code> ⇒ lấy từ <code>S₄</code> tối đa <code>1</code> nhóm.</li>
      </ul>
      <div class="math-block">S₁ ∪ S₂ ∪ S₃ ∪ S₄ = {A, B, C, D, E, F, G, H} &nbsp;⇒&nbsp; Số nhóm tối đa ≤ 1 + 1 + 1 + 1 = 4</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chọn đại diện <code>B ∈ S₁, D ∈ S₂, F ∈ S₃, G ∈ S₄</code> (hoặc <code>H ∈ S₄</code>) tạo thành bộ 4 đoạn nối tiếp không va chạm, khẳng định giá trị cực đại là <b><code>4 nhóm</code></b>!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập Quy hoạch động theo trục thời gian <code>dp[t]</code> cho bài toán tổng quát có trọng số):</b> Với mỗi mốc giờ nguyên <code>t ∈ {8, 9, ..., 18}</code>, gọi <code>dp[t]</code> là số nhóm tối đa được phục vụ trọn vẹn trong khoảng thời gian từ đầu ngày tới thời điểm <code>t</code>. Khởi tạo trước khi có ca nào kết thúc: <code>dp[8] = dp[9] = dp[10] = 0</code>.</p>
      <p><b>Bước 2 (Tính tuần tự mảng <code>dp[11..18]</code> theo phương trình Bellman):</b> Tại mốc <code>t</code>, hoặc không có ca nào kết thúc lúc <code>t</code> (giữ <code>dp[t − 1]</code>), hoặc chọn một ca <code>[s, t)</code> kết thúc đúng lúc <code>t</code> cộng với nghiệm tối ưu <code>dp[s]</code> trước lúc <code>s</code>:</p>
      <div class="math-block">dp[t] = max( dp[t − 1], &nbsp; max<sub>[s, t)</sub>(1 + dp[s]) )</div>
      <ul>
        <li><code>dp[11] = max(dp[10], 1 + dp[9] qua B) = 1</code>; &nbsp;<code>dp[12] = dp[11] = 1</code>.</li>
        <li><code>dp[13] = max(dp[12], 1 + dp[10] qua C, 1 + dp[11] qua D) = max(1, 1, 2) = 2</code>; &nbsp;<code>dp[14] = max(dp[13], 1 + dp[8] qua A) = 2</code>.</li>
        <li><code>dp[15] = max(dp[14], 1 + dp[13] qua F) = 3</code>; &nbsp;<code>dp[16] = max(dp[15], 1 + dp[12] qua E) = 3</code>.</li>
        <li><code>dp[17] = max(dp[16], 1 + dp[15] qua G) = 4</code>; &nbsp;<code>dp[18] = max(dp[17], 1 + dp[16] qua H) = max(4, 4) = 4</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Truy vết ngược từ <code>dp[18] = 4</code> cho cả hai lịch tối ưu <code>(B, D, F, G)</code> và <code>(B, D, F, H)</code>, khớp 100% đáp số <b><code>4 nhóm</code></b>!</p>
    `
  });

  upgradeDetailedV26('411-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>61 đô-la</b> (hoặc <b>61</b>). Áp dụng Thuật toán Cây Huffman luôn hàn nối 2 cuộn cáp ngắn nhất đang có trên bàn: lần lượt hàn <code>3 + 4 = 7</code>, <code>5 + 6 = 11</code>, <code>7 + 9 = 16</code> và <code>11 + 16 = 27</code>, cho tổng chi phí tối thiểu <code>61 đô-la</code>.`,
    answerCalcHtml: `Hàn 2 cuộn nhỏ nhất trên <code>[3, 4, 5, 6, 9]</code>: hàn <code>3+4=7</code>, hàn <code>5+6=11</code>, hàn <code>7+9=16</code>, hàn <code>11+16=27</code>. Tổng chi phí: <code>7 + 11 + 16 + 27 = <b>61</b></code> đô-la.`,
    answerVerifyHtml: `Kiểm chứng theo độ sâu lá trên cây ghép nối: hai cuộn <code>3, 4</code> qua 3 lần hàn và ba cuộn <code>5, 6, 9</code> qua 2 lần hàn cho <code>7 × 3 + 20 × 2 = 61</code> đô-la (tối ưu hơn <code>63, 64</code>).`,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn tổng chi phí theo Cây Nhị phân Ghép nối và chứng minh Quy tắc Huffman):</b> Nhiều học sinh dễ mắc bẫy hàn nối đuôi tuần tự từ ngắn đến dài: <code>3 + 4 = 7</code>, rồi <code>7 + 5 = 12</code>, rồi <code>12 + 6 = 18</code>, rồi <code>18 + 9 = 27</code> tốn tổng cộng <code>7 + 12 + 18 + 27 = 64</code> đô-la — cách đó <b>chưa tối ưu</b> vì cuộn ghép <code>7 m</code> đã lớn hơn cặp <code>(5 m, 6 m)</code> mà lại bị mang đi hàn tiếp quá sớm! Hãy nhìn bản chất toán học:</p>
      <ul>
        <li>Mọi quy trình 4 mối hàn gom 5 cuộn cáp <code>L₁..L₅</code> thành 1 sợi đều tạo thành một cây nhị phân có 5 lá, trong đó mỗi cuộn gốc <code>Lᵢ</code> đi qua <code>dᵢ</code> mối hàn (chiều sâu của lá <code>i</code>), nên tổng chi phí bằng <code>C = L₁d₁ + L₂d₂ + L₃d₃ + L₄d₄ + L₅d₅</code>.</li>
        <li>Hai cuộn được đem hàn ở mức sâu nhất <code>d<sub>max</sub></code> chịu hệ số nhân lớn nhất, nên theo bất đẳng thức hoán vị (Rearrangement Inequality), hai vị trí sâu nhất đó <b>bắt buộc phải gán cho 2 cuộn ngắn nhất hiện có</b>! Sau khi gộp chúng thành 1 cuộn mới có độ dài bằng tổng, bài toán thu gọn về 4 cuộn cáp và quy tắc lặp lại đệ quy.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Chiến thuật tối ưu toàn cục (Thuật toán Huffman) là ở <b>mỗi bước luôn rút đúng 2 cuộn ngắn nhất đang có trên bàn</b> để hàn với nhau, rồi trả cuộn mới vào danh sách và sắp xếp lại.</p>
      <p><b>Bước 2 (Mô phỏng chi tiết từng mối hàn trên tập <code>[3, 4, 5, 6, 9]</code> không nhảy bước):</b></p>
      <ul>
        <li><b>Mối hàn 1:</b> Trong <code>[3, 4, 5, 6, 9]</code>, hai cuộn ngắn nhất là <code>3</code> và <code>4</code> ⇒ hàn thành cuộn <code>3 + 4 = 7 m</code> (chi phí <b><code>7</code></b> đô-la). Đưa cuộn <code>7</code> vào bàn và xếp lại thứ tự tăng dần: <code>[5, 6, 7, 9]</code>.</li>
        <li><b>Mối hàn 2:</b> Trong <code>[5, 6, 7, 9]</code>, hai cuộn ngắn nhất lúc này là <b><code>5</code> và <code>6</code></b> (chứ không phải <code>7</code>!) ⇒ hàn thành cuộn <code>5 + 6 = 11 m</code> (chi phí <b><code>11</code></b> đô-la). Đưa cuộn <code>11</code> vào bàn và xếp lại: <code>[7, 9, 11]</code>.</li>
        <li><b>Mối hàn 3:</b> Trong <code>[7, 9, 11]</code>, hai cuộn ngắn nhất là <code>7</code> và <code>9</code> ⇒ hàn thành cuộn <code>7 + 9 = 16 m</code> (chi phí <b><code>16</code></b> đô-la). Trên bàn còn hai cuộn: <code>[11, 16]</code>.</li>
        <li><b>Mối hàn 4:</b> Hàn nốt hai cuộn cuối cùng <code>11</code> và <code>16</code> thành sợi cáp hoàn chỉnh <code>11 + 16 = 27 m</code> (chi phí <b><code>27</code></b> đô-la).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Bốn mối hàn tối ưu có chi phí lần lượt là <code>7, 11, 16</code> và <code>27</code> đô-la.</p>
      <p><b>Bước 3 (Cộng tổng chi phí của cả 4 mối hàn):</b></p>
      <div class="math-block">C<sub>min</sub> = 7 + 11 + 16 + 27 = 18 + 43 = 61 &nbsp;(đô-la)</div>
      <p>✅ <b>Chốt Bước 3:</b> Tổng chi phí nhỏ nhất để hàn nối cả 5 cuộn cáp là <code>61</code> đô-la.</p>
      <p><b>Bước 4 (Thử lại bằng tổng trọng số độ sâu lá &amp; Kết luận):</b> Trên cây hàn vừa dựng <code>(((3 + 4) + 9) + (5 + 6))</code>, hai cuộn <code>3, 4</code> qua <code>3</code> mối hàn, còn ba cuộn <code>5, 6, 9</code> mỗi cuộn qua <code>2</code> mối hàn: <code>3×3 + 4×3 + 5×2 + 6×2 + 9×2 = 9 + 12 + 10 + 12 + 18 = 61</code> đô-la (tiết kiệm <code>3</code> đô-la so với hàn nối đuôi <code>64</code> đô-la!). Vậy đáp số là <b><code>61 đô-la</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phân loại Vét cạn toàn bộ các hình dáng Cây Nhị phân Đầy đủ có 5 lá):</b> Không cần dùng định lý chứng minh thuật toán Tham lam Huffman, với <code>N = 5</code> lá ta có thể liệt kê vét cạn 100% mọi cấu trúc cây nhị phân có 4 nút trong (4 mối hàn)! Xét bộ độ sâu của 5 lá <code>(d₁ ≥ d₂ ≥ d₃ ≥ d₄ ≥ d₅ ≥ 1)</code> thỏa điều kiện bất đẳng thức Kraft đẳng thức <code>∑ 2<sup>−dᵢ</sup> = 1</code>:</p>
      <ul>
        <li><b>Hình dáng 1 — Cây lệch nối đuôi <code>(4, 4, 3, 2, 1)</code>:</b> Kiểm tra <code>${frac('1', '16')} + ${frac('1', '16')} + ${frac('1', '8')} + ${frac('1', '4')} + ${frac('1', '2')} = 1</code>.</li>
        <li><b>Hình dáng 2 — Cây ghép hai cặp ở tầng sâu rồi nối lá lẻ ở gốc <code>(3, 3, 3, 3, 1)</code>:</b> Kiểm tra <code>4 × ${frac('1', '8')} + ${frac('1', '2')} = 1</code>.</li>
        <li><b>Hình dáng 3 — Cây cân bằng độ sâu 2–3 <code>(3, 3, 2, 2, 2)</code>:</b> Kiểm tra <code>2 × ${frac('1', '8')} + 3 × ${frac('1', '4')} = ${frac('1', '4')} + ${frac('3', '4')} = 1</code> (không còn bộ 5 số nguyên dương nào khác có tổng lũy thừa âm 2 bằng 1!).</li>
      </ul>
      <p><b>Bước 2 (Áp dụng Bất đẳng thức Hoán vị tính chi phí cực tiểu cho từng hình dáng cây):</b> Với dãy độ dài tăng dần <code>(3, 4, 5, 6, 9)</code>, để <code>∑ Lᵢdᵢ</code> nhỏ nhất ta luôn ghép số nhỏ với độ sâu lớn:</p>
      <ul>
        <li>Cực tiểu Hình dáng 1: <code>3×4 + 4×4 + 5×3 + 6×2 + 9×1 = 12 + 16 + 15 + 12 + 9 = 64</code> đô-la.</li>
        <li>Cực tiểu Hình dáng 2: <code>(3 + 4 + 5 + 6)×3 + 9×1 = 18×3 + 9 = 63</code> đô-la.</li>
        <li>Cực tiểu Hình dáng 3: <code>(3 + 4)×3 + (5 + 6 + 9)×2 = 21 + 40 = 61</code> đô-la.</li>
      </ul>
      <div class="math-block">C<sub>min</sub> = min(64, &nbsp;63, &nbsp;61) = 61 &nbsp;(đô-la, đạt tại cây (((3 + 4) + 9) + (5 + 6)))</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép chứng minh vét cạn bằng đẳng thức Kraft <code>∑ 2<sup>−dᵢ</sup> = 1</code> loại trừ mọi nghi ngờ, khẳng định chi phí nhỏ nhất tuyệt đối là <b><code>61 đô-la</code></b>!</p>
    `
  });

  upgradeDetailedV26('411-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 đồng xu</b> (hoặc <b>4</b>; đạt tại <code>10 + 6 + 6 + 6 = 28 đồng</code>). Phương án tham lam tốn 5 xu (<code>10+10+6+1+1</code>), trong khi chứng minh vét cạn khẳng định không tồn tại tổng nào gồm 1, 2 hoặc 3 đồng xu từ <code>{1, 6, 10}</code> bằng <code>28</code>.`,
    answerCalcHtml: `Tổ hợp <code>10 + 6 + 6 + 6 = 28</code> dùng <code>4</code> xu. Với <code>≤ 2</code> xu tổng tối đa <code>20</code>; với <code>3</code> xu mọi tổng chỉ đạt <code>≤ 22</code> hoặc <code>∈ {21, 26, 30} ≠ 28</code> ⇒ tối thiểu <b><code>4</code></b> xu.`,
    answerVerifyHtml: `Kiểm chứng bằng Quy hoạch động <code>dp[28] = 1 + min(dp[27], dp[22], dp[18])</code>: vì <code>dp[18] = 3</code>, <code>dp[22] = 3</code>, <code>dp[27] = 4</code> nên <code>dp[28] = 1 + 3 = 4</code> đồng xu khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện cái bẫy của Thuật toán Tham lam và chỉ ra cấu hình <code>4</code> đồng xu):</b> Trong hệ tiền tệ thông thường (như <code>{1, 5, 10}</code>), cách chọn tham lam "cứ lấy mệnh giá lớn nhất còn chưa vượt số tiền" luôn tối ưu. Nhưng với hệ mệnh giá không chuẩn <code>{1, 6, 10}</code> của đề thi Waterloo CCC / Chuyên Tin:</p>
      <ul>
        <li>Nếu máy chạy <b>Tham lam</b> cho <code>28</code> đồng: lấy hai đồng <code>10</code> (còn <code>8</code>), lấy một đồng <code>6</code> (còn <code>2</code>), phải bù hai đồng lẻ <code>1 + 1</code> ⇒ tốn <code>10 + 10 + 6 + 1 + 1</code> gồm tới <b><code>5</code> đồng xu</b>!</li>
        <li>Ngược lại, nếu chỉ dùng <b>một</b> đồng <code>10</code> để chừa lại phần dư <code>18</code> chia hết tròn trĩnh cho <code>6</code>:</li>
      </ul>
      <div class="math-block">28 = 10 + 6 + 6 + 6 &nbsp;&nbsp;(hợp lệ và chỉ dùng đúng 4 đồng xu!)</div>
      <p>✅ <b>Chốt Bước 1:</b> Nhờ cấu hình tường minh <code>(10, 6, 6, 6)</code>, số đồng xu tối thiểu chắc chắn thỏa mãn chặn trên <code>k<sub>min</sub> ≤ 4</code>.</p>
      <p><b>Bước 2 (Chứng minh không thể tạo ra <code>28</code> đồng bằng <code>1</code> hoặc <code>2</code> đồng xu):</b> Để khẳng định <code>k<sub>min</sub> = 4</code>, ta phải chứng minh chặt chẽ không tồn tại bất kỳ cách chọn <code>1, 2</code> hay <code>3</code> đồng xu nào từ <code>{1, 6, 10}</code> có tổng bằng <code>28</code>:</p>
      <ul>
        <li><b>Với <code>1</code> đồng xu:</b> Mệnh giá lớn nhất là <code>10</code> nên tổng tối đa chỉ bằng <code>10 &lt; 28</code> ⇒ Vô nghiệm.</li>
        <li><b>Với <code>2</code> đồng xu:</b> Ngay cả khi lấy cả hai đồng mệnh giá lớn nhất <code>10 + 10 = 20</code> vẫn nhỏ hơn <code>28</code> ⇒ Vô nghiệm.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Mọi phương án dùng <code>1</code> hoặc <code>2</code> đồng xu đều có tổng không vượt quá <code>20 &lt; 28</code> nên bị loại hoàn toàn.</p>
      <p><b>Bước 3 (Phân trường hợp theo số đồng <code>10</code> chứng minh <code>3</code> đồng xu cũng bất khả thi):</b> Giả sử phản chứng có thể trả <code>28</code> đồng bằng đúng <code>3</code> đồng xu. Gọi <code>m ∈ {0, 1, 2, 3}</code> là số lượng đồng mệnh giá <code>10</code> trong 3 đồng xu đó:</p>
      <ul>
        <li><b>Trường hợp <code>m = 0</code> (không có đồng 10 nào):</b> Cả 3 đồng đều <code>≤ 6</code> nên tổng tối đa là <code>6 + 6 + 6 = 18 &lt; 28</code> (Loại).</li>
        <li><b>Trường hợp <code>m = 1</code> (có đúng 1 đồng 10):</b> Hai đồng còn lại đều <code>≤ 6</code> nên tổng tối đa là <code>10 + 6 + 6 = 22 &lt; 28</code> (Loại).</li>
        <li><b>Trường hợp <code>m = 2</code> (có đúng 2 đồng 10, tổng riêng là <code>20</code>):</b> Đồng thứ ba không phải đồng 10 nên chỉ có thể là <code>1</code> hoặc <code>6</code>, cho tổng bằng <code>20 + 1 = 21 ≠ 28</code> hoặc <code>20 + 6 = 26 ≠ 28</code> (Loại).</li>
        <li><b>Trường hợp <code>m = 3</code> (cả 3 đồng đều là 10):</b> Tổng bằng <code>10 + 10 + 10 = 30 ≠ 28</code> (Loại).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ba đồng xu từ <code>{1, 6, 10}</code> tuyệt đối không thể tạo ra tổng <code>28</code>, suy ra chặn dưới chặt <code>k<sub>min</sub> ≥ 4</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kết hợp <code>k<sub>min</sub> ≤ 4</code> (Bước 1: <code>10 + 6 + 6 + 6 = 28</code>) và <code>k<sub>min</sub> ≥ 4</code> (Bước 2–3), giá trị nhỏ nhất duy nhất là <b><code>4 đồng xu</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập Công thức Truy hồi Quy hoạch động Đổi tiền <code>dp[s]</code> chuẩn Tin học):</b> Gọi <code>dp[s]</code> là số đồng xu ít nhất từ bộ mệnh giá <code>{1, 6, 10}</code> để trả đúng số tiền <code>s</code> (<code>dp[0] = 0</code>). Xét mệnh giá <code>c ∈ {1, 6, 10}</code> của đồng xu cuối cùng trong một phương án tối ưu cho số tiền <code>s</code>, phần tiền còn lại <code>s − c</code> cũng phải được đổi tối ưu bằng <code>dp[s − c]</code> đồng xu:</p>
      <div class="math-block">dp[s] = 1 + min( dp[s − 1], &nbsp;dp[s − 6], &nbsp;dp[s − 10] ) &nbsp;&nbsp;⇒&nbsp;&nbsp; dp[28] = 1 + min(dp[27], dp[22], dp[18])</div>
      <p><b>Bước 2 (Tính chính xác ba bài toán con <code>dp[18], dp[22], dp[27]</code> từ dưới lên):</b></p>
      <ul>
        <li>Tính <code>dp[18]</code>: mọi tổng 2 xu chỉ thuộc <code>{2, 7, 11, 12, 16, 20}</code> không chứa <code>18</code> nên <code>dp[18] ≥ 3</code>; mà <code>6 + 6 + 6 = 18</code> dùng 3 xu ⇒ <code>dp[18] = 3</code>.</li>
        <li>Tính <code>dp[22]</code>: 2 xu tối đa bằng <code>20 &lt; 22</code> nên <code>dp[22] ≥ 3</code>; mà <code>10 + 6 + 6 = 22</code> dùng 3 xu ⇒ <code>dp[22] = 3</code>.</li>
        <li>Tính <code>dp[27]</code>: 3 xu tối đa dưới 30 chỉ đạt <code>10 + 10 + 6 = 26 &lt; 27</code> nên <code>dp[27] ≥ 4</code> (cụ thể <code>10 + 10 + 6 + 1 = 27</code> cho <code>dp[27] = 4</code>).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay ba trạng thái con vào công thức tại <code>s = 28</code>: <code>dp[28] = 1 + min(4, 3, 3) = 1 + 3 = <b>4 đồng xu</b></code> (đạt dấu bằng tại cả hai hướng rẽ <code>28 − 10 = 18</code> lẫn <code>28 − 6 = 22</code> đều dẫn về cùng bộ <code>{10, 6, 6, 6}</code>!), khớp 100% với Cách 1.</p>
    `
  });

  upgradeDetailedV26('411-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>17 phút</b> (hoặc <b>17</b>). Cử cặp nhanh <code>(1, 2)</code> sang trước làm trạm trung chuyển để cặp chậm <code>(5, 10)</code> đi chung một lượt: <code>(1,2) sang [2p] → 1 về [1p] → (5,10) sang [10p] → 2 về [2p] → (1,2) sang [2p]</code>, tổng cộng <code>17 phút</code>.`,
    answerCalcHtml: `Lịch 5 chặng tối ưu: <code>(1,2)</code> sang (<code>2p</code>) + <code>1</code> về (<code>1p</code>) + <code>(5,10)</code> sang (<code>10p</code>) + <code>2</code> về (<code>2p</code>) + <code>(1,2)</code> sang (<code>2p</code>) = <code><b>17</b></code> phút.`,
    answerVerifyHtml: `Kiểm chứng chặn dưới (ít nhất 3 lượt sang, 2 lượt về): nếu <code>5, 10</code> đi riêng tốn <code>≥ 19p</code>; nếu <code>5, 10</code> đi chung thì <code>1</code> không thể về cả 2 lần nên tốn <code>≥ 17p</code> ✓.`,
    solutionHtml: `
      <p><b>Bước 1 (Phá vỡ lối mòn trực giác 19 phút để thiết kế lịch trình trung chuyển <code>17</code> phút):</b> Hầu hết mọi người lần đầu giải câu đố Microsoft / USACO này đều cử người nhanh nhất (<code>1</code> phút) làm "tài xế" cầm đèn dắt lần lượt từng người sang cầu: dắt <code>10</code> (10p) + <code>1</code> về (1p) + dắt <code>5</code> (5p) + <code>1</code> về (1p) + dắt <code>2</code> (2p) = <code>19</code> phút. Nhược điểm chí mạng của cách 19 phút là bắt cả <code>10</code> và <code>5</code> đi riêng khiến cầu bị chậm hai lần (<code>10 + 5 = 15</code> phút)! Để khắc phục, ta cho <b><code>5</code> và <code>10</code> đi chung một chuyến</b> (gộp hai gánh nặng vào đúng <code>10</code> phút), bằng cách cử <code>(1, 2)</code> sang trước để cài sẵn người <code>2</code> đứng trực đèn ở Bờ Đích:</p>
      <ul>
        <li><b>Lượt 1 (Đi sang):</b> Cặp nhanh <code>(1, 2)</code> cùng cầm đèn qua cầu → tốn <code>max(1, 2) = 2</code> phút. <i>(Bờ Đích: <code>{1, 2}</code>).</i></li>
        <li><b>Lượt 2 (Quay về):</b> Người <code>1</code> cầm đèn chạy về Bờ Xuất Phát, để người <code>2</code> đứng đợi ở Bờ Đích → tốn <code>1</code> phút. <i>(Bờ Đích: <code>{2}</code>).</i></li>
        <li><b>Lượt 3 (Đi sang):</b> Cặp chậm <code>(5, 10)</code> cùng cầm đèn qua cầu → chỉ tốn <code>max(5, 10) = 10</code> phút! <i>(Bờ Đích: <code>{2, 5, 10}</code>).</i></li>
        <li><b>Lượt 4 (Quay về):</b> Người <code>2</code> (đang trực sẵn ở Bờ Đích!) cầm đèn chạy về đón người <code>1</code> → tốn <code>2</code> phút. <i>(Bờ Đích: <code>{5, 10}</code>).</i></li>
        <li><b>Lượt 5 (Đi sang):</b> Cặp nhanh <code>(1, 2)</code> cùng cầm đèn qua cầu lần cuối → tốn <code>max(1, 2) = 2</code> phút. <i>(Bờ Đích đủ <code>{1, 2, 5, 10}</code>!).</i></li>
      </ul>
      <div class="math-block">T<sub>lịch trình</sub> = 2 + 1 + 10 + 2 + 2 = 17 &nbsp;(phút)</div>
      <p>✅ <b>Chốt Bước 1:</b> Lịch trình 5 lượt hợp lệ 100% đưa cả 4 người qua cầu trong <code>17</code> phút, thiết lập chặn trên <code>T<sub>min</sub> ≤ 17</code>.</p>
      <p><b>Bước 2 (Chứng minh số lượt qua cầu tối thiểu phải gồm ít nhất 3 chuyến sang và 2 chuyến về):</b> Trong mọi lịch trình tối ưu, không bao giờ có chuyến đi sang nào chỉ đi 1 người (vì 1 người sang rồi phải có 1 người cầm đèn về không giúp tăng số người ở Bờ Đích). Mỗi chuyến đi sang chở tối đa <code>2</code> người (<code>+2</code> ở đích) và mỗi chuyến cầm đèn quay về tốn ít nhất <code>1</code> người (<code>−1</code> ở đích) ngoại trừ chuyến đi sang cuối cùng:</p>
      <ul>
        <li>Sau 1 chuyến sang: tối đa <code>2 &lt; 4</code> người ở đích. Sau 2 chuyến sang (kèm 1 chuyến về ở giữa): tối đa <code>2 − 1 + 2 = 3 &lt; 4</code> người ở đích.</li>
        <li>Do đó bắt buộc phải có ít nhất <b><code>3</code> chuyến đi sang (mỗi chuyến 2 người)</b> xen kẽ với ít nhất <b><code>2</code> chuyến quay về (mỗi chuyến ≥ 1 người)</b>! (Nếu dùng từ 4 chuyến sang và 3 chuyến về trở lên thì riêng 4 chuyến sang ≥ 2 người và 3 chuyến về đã tốn <code>≥ (10 + 2 + 2 + 2) + (1 + 1 + 1) = 19 &gt; 17</code> phút).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Mọi phương án muốn đạt <code>≤ 17</code> phút bắt buộc gồm đúng <code>3</code> chuyến đi sang (2 người/chuyến) và <code>2</code> chuyến quay về (1 người/chuyến).</p>
      <p><b>Bước 3 (Phân tích hai trường hợp của cặp chậm <code>(5, 10)</code> để chứng minh chặt chẽ <code>T ≥ 17</code>):</b></p>
      <ul>
        <li><b>Trường hợp A (Hai người <code>5</code> và <code>10</code> đi sang ở hai chuyến khác nhau):</b> Khi đó chuyến đi sang chứa người <code>10</code> tốn <code>10</code> phút; chuyến đi sang chứa người <code>5</code> tốn <code>≥ 5</code> phút; chuyến đi sang thứ ba (chở 2 người nên có ít nhất một người <code>≥ 2</code> phút) tốn <code>≥ 2</code> phút. Cộng với 2 chuyến quay về (mỗi chuyến tốn <code>≥ 1</code> phút): <code>T ≥ (10 + 5 + 2) + (1 + 1) = 19 &gt; 17</code> phút!</li>
        <li><b>Trường hợp B (Hai người <code>5</code> và <code>10</code> đi sang cùng nhau trong 1 chuyến):</b> Ba chuyến đi sang (mỗi chuyến 2 người) có 1 chuyến <code>(5, 10)</code> tốn <code>10</code> phút và 2 chuyến còn lại mỗi chuyến tốn <code>≥ 2</code> phút ⇒ tổng 3 chuyến sang tốn <code>≥ 10 + 2 + 2 = 14</code> phút. Bây giờ xét 2 chuyến quay về: giả sử cả 2 chuyến quay về đều do người <code>1</code> thực hiện; vì cuối cùng người <code>1</code> phải có mặt ở Bờ Đích nên số lần người <code>1</code> đi sang trừ số lần quay về phải bằng <code>1</code>, tức người <code>1</code> phải đi sang <code>1 + 2 = 3</code> lần (có mặt ở <b>cả 3 chuyến đi sang</b>!). Nhưng chuyến đi sang của cặp <code>(5, 10)</code> đã đủ 2 người, không có mặt người <code>1</code> — mâu thuẫn! Vậy ít nhất 1 chuyến quay về phải do người chậm hơn (<code>≥ 2</code> phút) đi, nên 2 chuyến về tốn <code>≥ 1 + 2 = 3</code> phút ⇒ <code>T ≥ 14 + 3 = 17</code> phút!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Chứng minh hoàn chỉnh chặn dưới toán học <code>T<sub>min</sub> ≥ 17</code> phút.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại từng ràng buộc đèn pin và sĩ số trên lịch 5 bước ở Bước 1 đều hợp lệ và đạt đúng cận dưới <code>17</code> phút. Vậy thời gian ngắn nhất là <b><code>17 phút</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập Công thức Quy hoạch động Qua cầu Tổng quát <code>dp[n]</code> cho đoàn <code>n</code> người):</b> Trong các kỳ thi lập trình Olympic Tin học (USACO / IOI), bài toán qua cầu đêm với mảng thời gian đã sắp xếp <code>t₁ ≤ t₂ ≤ ··· ≤ tₙ</code> được giải tổng quát bằng Quy hoạch động từ dưới lên: cơ sở <code>dp[1] = t₁</code>, <code>dp[2] = t₂</code>, và <code>dp[3] = t₁ + t₂ + t₃</code>.</p>
      <p><b>Bước 2 (So sánh hai Chiến lược chuẩn đưa cặp chậm nhất <code>(t<sub>n−1</sub>, tₙ)</code> qua sông với <code>n ≥ 4</code>):</b> Để đưa hẳn hai người chậm nhất sang Bờ Đích và trả đèn pin về lại Bờ Xuất Phát (giữ nguyên trạng thái <code>n − 2</code> người đầu ở Bờ Xuất Phát để gọi đệ quy <code>dp[n − 2]</code>), chỉ có hai cơ chế tối ưu:</p>
      <ul>
        <li><b>Cơ chế 1 (Người nhanh nhất <code>t₁</code> làm tài xế riêng):</b> <code>(t₁, tₙ)</code> sang (<code>tₙ</code>) + <code>t₁</code> về (<code>t₁</code>) + <code>(t₁, t<sub>n−1</sub>)</code> sang (<code>t<sub>n−1</sub></code>) + <code>t₁</code> về (<code>t₁</code>) ⇒ tốn <code>2t₁ + t<sub>n−1</sub> + tₙ</code>.</li>
        <li><b>Cơ chế 2 (Cặp nhanh <code>(t₁, t₂)</code> làm trạm tiếp sức cho cặp chậm đi chung):</b> <code>(t₁, t₂)</code> sang (<code>t₂</code>) + <code>t₁</code> về (<code>t₁</code>) + <code>(t<sub>n−1</sub>, tₙ)</code> sang (<code>tₙ</code>) + <code>t₂</code> về (<code>t₂</code>) ⇒ tốn <code>t₁ + 2t₂ + tₙ</code>.</li>
      </ul>
      <div class="math-block">dp[n] = dp[n − 2] + min( 2t₁ + t<sub>n−1</sub> + tₙ, &nbsp;t₁ + 2t₂ + tₙ )</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo trên mảng <code>[1, 2, 5, 10]</code>):</b> Thay <code>n = 4</code> với <code>t₁ = 1, t₂ = 2, t₃ = 5, t₄ = 10</code> và <code>dp[2] = t₂ = 2</code>: ta có <code>dp[4] = 2 + min(2(1) + 5 + 10, &nbsp;1 + 2(2) + 10) = 2 + min(17, 15) = 2 + 15 = <b>17 phút</b></code> (Cơ chế 2 thắng Cơ chế 1 đúng <code>17 − 15 = 2</code> phút bởi vì <code>2t₂ = 4 &lt; 6 = t₁ + t₃</code>!), khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('416-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>13</b> (giá trị thập phân của dữ liệu gốc <code>D = (1101)₂ = 13</code>). Kiểm tra chẵn lẻ 3 nhóm trên chuỗi nhận được <code>1 0 1 0 0 0 1</code> cho Syndrome <code>(s₄, s₂, s₁) = (1, 0, 1)</code> chỉ ra vị trí lỗi <code>j = 5</code>; sửa <code>b₅ → 1</code> thu được <code>D = 13</code>.`,
    answerCalcHtml: `Trên <code>1010001</code> có <code>s₁ = 1, s₂ = 0, s₄ = 1 ⇒</code> lỗi tại bit <code>j = 4(1) + 2(0) + 1 = 5</code>. Đảo <code>b₅: 0 → 1</code> được khung sạch <code>1010101</code>, dữ liệu <code>(b₃b₅b₆b₇)₂ = (1101)₂ = <b>13</b></code>.`,
    answerVerifyHtml: `Thử lại khung <code>1010101</code>: cả 3 nhóm kiểm tra có tổng lần lượt bằng <code>4, 2, 2</code> đều chẵn, chỉ khác chuỗi thu đúng 1 bit tại <code>b₅</code> và dữ liệu <code>8 + 4 + 0 + 1 = 13</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Đánh chỉ số vị trí và tính Syndrome chẵn lẻ của 3 nhóm kiểm tra trên chuỗi thu được):</b> Trạm mặt đất thu được chuỗi 7 bit <code>1 0 1 0 0 0 1</code>, ta gán chính xác theo thứ tự từ <code>b₁</code> đến <code>b₇</code>: <code>b₁ = 1, b₂ = 0, b₃ = 1, b₄ = 0, b₅ = 0, b₆ = 0, b₇ = 1</code>. Để phát hiện xem có lỗi xảy ra hay không và khoanh vùng vị trí lỗi, ta kiểm tra tổng số dư khi chia cho <code>2</code> (các bit chẩn đoán <code>s₁, s₂, s₄</code>) của từng nhóm theo đúng quy ước đề bài:</p>
      <ul>
        <li><b>Nhóm 1 — Các vị trí <code>{1, 3, 5, 7}</code> (địa chỉ nhị phân có bit hàng đơn vị bằng 1):</b><br/>
        <code>b₁ + b₃ + b₅ + b₇ = 1 + 1 + 0 + 1 = 3 ≡ 1 (mod 2) ⇒ <b>s₁ = 1</b></code> (Tổng bị lẻ → phát hiện có lỗi nằm trong <code>{1, 3, 5, 7}</code>!).</li>
        <li><b>Nhóm 2 — Các vị trí <code>{2, 3, 6, 7}</code> (địa chỉ nhị phân có bit hàng hai bằng 1):</b><br/>
        <code>b₂ + b₃ + b₆ + b₇ = 0 + 1 + 0 + 1 = 2 ≡ 0 (mod 2) ⇒ <b>s₂ = 0</b></code> (Tổng vẫn chẵn → không có lỗi trong <code>{2, 3, 6, 7}</code>!).</li>
        <li><b>Nhóm 4 — Các vị trí <code>{4, 5, 6, 7}</code> (địa chỉ nhị phân có bit hàng bốn bằng 1):</b><br/>
        <code>b₄ + b₅ + b₆ + b₇ = 0 + 0 + 0 + 1 = 1 ≡ 1 (mod 2) ⇒ <b>s₄ = 1</b></code> (Tổng bị lẻ → phát hiện có lỗi nằm trong <code>{4, 5, 6, 7}</code>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bộ ba bit chẩn đoán (Syndrome) thu được là <code>(s₄, s₂, s₁) = (1, 0, 1) ≠ (0, 0, 0)</code>, khẳng định chắc chắn có đúng <code>1</code> bit đã bị tia vũ trụ làm đảo ngược.</p>
      <p><b>Bước 2 (Giải mã địa chỉ vị trí lỗi từ Syndrome nhị phân và khôi phục khung 7-bit gốc):</b> Thiên tài của Richard Hamming (1950) nằm ở chỗ: mỗi vị trí <code>j ∈ {1, ..., 7}</code> xuất hiện trong một nhóm kiểm tra khi và chỉ khi chữ số nhị phân tương ứng của <code>j = (j₄j₂j₁)₂</code> bằng <code>1</code>! Do đó khi duy nhất bit <code>bⱼ</code> bị đảo, nó làm sai lệch đúng những nhóm có <code>jₘ = 1</code>, khiến <code>(s₄s₂s₁)₂</code> chỉ thẳng ra địa chỉ nhị phân của <code>j</code>:</p>
      <div class="math-block">j = (s₄s₂s₁)₂ = (101)₂ = 4 · s₄ + 2 · s₂ + 1 · s₁ = 4 × 1 + 2 × 0 + 1 × 1 = 5</div>
      <ul>
        <li>Như vậy chính xác bit thứ 5 (<code>b₅</code>) đã bị đảo! Ta sửa lại bằng cách lật <code>b₅</code> từ <code>0</code> thành <code>1</code> (giữ nguyên cả 6 bit còn lại).</li>
        <li>Khung mã 7-bit nguyên bản trước khi bị nhiễu là: <code>(b₁, b₂, b₃, b₄, b₅, b₆, b₇) = <b>(1, 0, 1, 0, 1, 0, 1)</b></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Định vị và sửa chính xác lỗi tại <code>b₅</code>, khôi phục khung mã sạch <code>1 0 1 0 1 0 1</code>.</p>
      <p><b>Bước 3 (Trích xuất 4 bit dữ liệu tại các vị trí không phải lũy thừa của 2 và đổi sang hệ thập phân):</b> Cẩn thận đọc đúng thứ tự trích dữ liệu của đề bài: loại bỏ 3 bit kiểm tra ở vị trí lũy thừa của 2 (<code>b₁, b₂, b₄</code>), giữ lại 4 bit dữ liệu tại <code>(b₃, b₅, b₆, b₇)</code>:</p>
      <ul>
        <li>Trên khung đã sửa <code>1 0 <b>1</b> 0 <b>1 0 1</b></code>: ta có <code>d₁ = b₃ = 1</code>, <code>d₂ = b₅ = 1</code>, <code>d₃ = b₆ = 0</code>, <code>d₄ = b₇ = 1</code>.</li>
        <li>Chuyển số nhị phân 4-bit <code>D = (1101)₂</code> sang giá trị hệ thập phân:</li>
      </ul>
      <div class="math-block">D = (1101)₂ = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰ = 8 + 4 + 0 + 1 = 13</div>
      <p>✅ <b>Chốt Bước 3:</b> Số tự nhiên dữ liệu gốc mà tàu Sao Hỏa đã truyền đi là <code>D = 13</code>.</p>
      <p><b>Bước 4 (Thử lại bằng quy trình mã hóa xuôi từ <code>D = 13</code> &amp; Kết luận):</b> Giả sử tàu muốn gửi <code>D = 13 = (1101)₂</code>: đặt <code>(b₃, b₅, b₆, b₇) = (1, 1, 0, 1)</code>; tính 3 bit kiểm tra chẵn được <code>b₁ ≡ 1 + 1 + 1 ≡ 1</code>, <code>b₂ ≡ 1 + 0 + 1 ≡ 0</code>, <code>b₄ ≡ 1 + 0 + 1 ≡ 0</code> ⇒ tàu phát đi <code>1 0 1 0 1 0 1</code>; bị nhiễu tại <code>b₅</code> biến thành đúng <code>1 0 1 0 0 0 1</code> như đề bài! Vậy đáp số là <b><code>13</code></b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Giao – Hiệu của 3 Vòng tròn Sơ đồ Venn không cần công thức địa chỉ nhị phân):</b> Ta xem 3 nhóm kiểm tra như 3 vòng tròn Venn chứa các vị trí từ <code>1</code> đến <code>7</code>: vòng <code>A = {1, 3, 5, 7}</code>, vòng <code>B = {2, 3, 6, 7}</code> và vòng <code>C = {4, 5, 6, 7}</code>. Vì chỉ có tối đa <code>1</code> bit bị đảo nên vòng nào có tổng lẻ là vòng đó chứa kẻ gây lỗi, vòng nào có tổng chẵn là toàn bộ vị trí trong vòng đó hoàn toàn vô tội!</p>
      <p><b>Bước 2 (Khoanh vùng nghi phạm qua 3 phép lọc tập hợp từ chuỗi <code>1 0 1 0 0 0 1</code>):</b></p>
      <ul>
        <li><b>Lọc 1:</b> Tổng trên vòng <code>A</code> là <code>b₁ + b₃ + b₅ + b₇ = 1 + 1 + 0 + 1 = 3</code> (lẻ) ⇒ vị trí lỗi thuộc <code>A = {1, 3, 5, 7}</code>.</li>
        <li><b>Lọc 2:</b> Tổng trên vòng <code>C</code> là <code>b₄ + b₅ + b₆ + b₇ = 0 + 0 + 0 + 1 = 1</code> (lẻ) ⇒ vị trí lỗi đồng thời thuộc <code>C = {4, 5, 6, 7}</code>. Lấy giao hai tập hợp: <code>A ∩ C = {5, 7}</code> (chỉ còn 2 nghi phạm!).</li>
        <li><b>Lọc 3:</b> Tổng trên vòng <code>B</code> là <code>b₂ + b₃ + b₆ + b₇ = 0 + 1 + 0 + 1 = 2</code> (chẵn) ⇒ mọi phần tử của <code>B = {2, 3, 6, 7}</code> đều đúng, loại ngay vị trí <code>7</code>!</li>
      </ul>
      <div class="math-block">(A ∩ C) ∖ B = {5, 7} ∖ {2, 3, 6, 7} = {5} &nbsp;⇒&nbsp; Đảo b₅: 0 → 1</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sửa <code>b₅ = 1</code> khôi phục khung sạch <code>1 0 1 0 1 0 1</code>, lấy bốn vị trí dữ liệu <code>(b₃, b₅, b₆, b₇) = (1, 1, 0, 1)₂ = 8 + 4 + 0 + 1 = <b>13</b></code>, khớp 100% với Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Chứng minh Khoảng cách Hamming tối thiểu <code>d<sub>min</sub> = 3</code> đảm bảo nghiệm sửa lỗi là duy nhất):</b> Một câu hỏi lý thuyết cốt lõi trong Power Round HMMT là: <i>"Vì sao không thể tồn tại hai từ mã hợp lệ khác nhau cùng cách chuỗi nhận được <code>y = 1010001</code> đúng 1 bit?"</i> Ta chứng minh hai từ mã hợp lệ phân biệt <code>c ≠ c'</code> bất kỳ của <code>Hamming(7, 4)</code> luôn khác nhau ở ít nhất <code>3</code> vị trí:</p>
      <ul>
        <li>Xét xâu hiệu <code>e = c ⊕ c' ≠ 0000000</code> (mang số <code>1</code> tại những vị trí mà <code>c</code> và <code>c'</code> khác nhau). Do cả <code>c</code> và <code>c'</code> đều có tổng chẵn trên cả 3 nhóm nên <code>e</code> cũng phải có tổng chẵn trên cả 3 nhóm!</li>
        <li>Nếu <code>e</code> chỉ có <code>1</code> bit 1 tại vị trí <code>j</code>: ít nhất một chữ số nhị phân của <code>j ∈ {1..7}</code> bằng 1 nên nhóm đó có tổng bằng 1 (lẻ, vô lý!). Nếu <code>e</code> có <code>2</code> bit 1 tại <code>i ≠ j</code>: vì <code>i ≠ j</code> nên biểu diễn nhị phân 3-bit của <code>i</code> và <code>j</code> khác nhau ở ít nhất một hàng (1, 2 hoặc 4), nhóm ứng với hàng đó chỉ chứa 1 trong 2 vị trí nên có tổng bằng 1 (lẻ, vô lý!). Vậy <code>d(c, c') ≥ 3</code>!</li>
      </ul>
      <p><b>Bước 2 (Áp dụng Bất đẳng thức Tam giác Hamming khẳng định từ mã duy nhất):</b></p>
      <div class="math-block">Nếu d(c, y) ≤ 1 và d(c', y) ≤ 1 &nbsp;⇒&nbsp; d(c, c') ≤ d(c, y) + d(y, c') ≤ 1 + 1 = 2 &lt; 3 &nbsp;⇒&nbsp; c' ≡ c</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì từ mã <code>c = 1010101</code> thỏa mãn cả 3 phương trình chẵn và có <code>d(c, 1010001) = 1</code>, theo Bất đẳng thức Tam giác nó là từ mã hợp lệ <b>duy nhất</b> trong toàn bộ <code>2⁴ = 16</code> từ mã nằm trong bán kính 1 của <code>y</code>, chốt dữ liệu <code>D = (1101)₂ = <b>13</b></code>!</p>
    `
  });

  upgradeDetailedV26('416-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>k = 11 bit dữ liệu</b> (hoặc <b>11</b>). Mỗi từ mã cần một quả cầu giải mã rời nhau gồm <code>1 + 15 = 16 = 2⁴</code> xâu; Bất đẳng thức Đóng gói Cầu Hamming cho <code>2ᵏ × 2⁴ ≤ 2¹⁵ ⇒ k ≤ 11</code>, đạt dấu bằng tại mã hoàn hảo <code>Hamming(15, 11)</code>.`,
    answerCalcHtml: `Mỗi quả cầu bán kính 1 trên khung 15 bit chứa <code>1 + 15 = 2⁴</code> xâu rời nhau. Theo cận đóng gói cầu: <code>2ᵏ · 2⁴ ≤ 2¹⁵ ⇒ k ≤ 11</code>; dựng được <code>Hamming(15, 11) ⇒ <b>k = 11</b></code>.`,
    answerVerifyHtml: `Kiểm chứng mã hoàn hảo <code>Hamming(15, 11)</code>: dùng <code>r = 4</code> bit kiểm tra tại vị trí <code>1, 2, 4, 8</code>, tổng dung lượng <code>2¹¹ × 16 = 2048 × 16 = 32768 = 2¹⁵</code> lát kín 100% không gian.`,
    solutionHtml: `
      <p><b>Bước 1 (Định nghĩa Quả cầu Hamming bán kính 1 và thiết lập điều kiện rời nhau để sửa mọi lỗi đơn):</b> Không gian toàn bộ các xâu nhị phân độ dài <code>n = 15</code> bit có tổng cộng <code>2¹⁵ = 32768</code> xâu phân biệt. Để truyền <code>k</code> bit dữ liệu gốc, giao thức phải chọn ra một tập gồm đúng <code>M = 2ᵏ</code> từ mã hợp lệ <code>c₁, c₂, ..., c<sub>M</sub></code> trong không gian đó:</p>
      <ul>
        <li>Khi một từ mã hợp lệ <code>c</code> được phát đi và chịu tối đa <code>1</code> lỗi đảo bit trên đường truyền, xâu <code>y</code> thu được ở máy nhận có thể là: chính xâu <code>c</code> không lỗi (<code>1</code> khả năng), hoặc một xâu khác <code>c</code> tại đúng <code>1</code> vị trí <code>j ∈ {1, 2, ..., 15}</code> (<code>15</code> khả năng phân biệt).</li>
        <li>Gọi <code>B₁(c)</code> là tập hợp gồm <code>1 + 15 = 16</code> xâu nằm cách <code>c</code> không quá <code>1</code> bit (quả cầu Hamming tâm <code>c</code> bán kính <code>1</code>).</li>
        <li>Muốn máy nhận <b>luôn sửa chính xác mọi lỗi 1 bit</b>, không được phép có bất kỳ xâu nhận <code>y</code> nào vừa nằm trong <code>B₁(cᵢ)</code> vừa nằm trong <code>B₁(cₘ)</code> với <code>i ≠ m</code> (nếu có xâu chung <code>y</code>, khi nhận được <code>y</code> máy thu không thể biết gốc là <code>cᵢ</code> hay <code>cₘ</code>!). Vậy tất cả <code>2ᵏ</code> quả cầu <code>B₁(c₁), ..., B₁(c<sub>M</sub>)</code> <b>bắt buộc phải đôi một rời nhau</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Điều kiện cần để tự sửa mọi lỗi 1 bit là tồn tại <code>2ᵏ</code> quả cầu đôi một rời nhau, mỗi quả cầu chứa đúng <code>16</code> xâu 15-bit.</p>
      <p><b>Bước 2 (Áp dụng Bất đẳng thức Đóng gói Cầu Hamming chứng minh chặn trên <code>k ≤ 11</code>):</b> Vì <code>2ᵏ</code> tập con rời nhau (mỗi tập có lực lượng bằng <code>16 = 2⁴</code>) đều nằm gọn bên trong vũ trụ gồm <code>2¹⁵</code> xâu nhị phân 15-bit, tổng số xâu trong hợp của chúng không thể vượt quá tổng số xâu của toàn không gian:</p>
      <div class="math-block">2<sup>k</sup> × (1 + 15) ≤ 2¹⁵ &nbsp;⇔&nbsp; 2<sup>k</sup> × 2⁴ ≤ 2¹⁵ &nbsp;⇔&nbsp; 2<sup>k+4</sup> ≤ 2¹⁵ &nbsp;⇔&nbsp; k + 4 ≤ 15 &nbsp;⇔&nbsp; k ≤ 11</div>
      <p>✅ <b>Chốt Bước 2:</b> Bất kỳ giao thức sửa 1 lỗi nào trên khung 15 bit cũng không thể truyền quá <code>11</code> bit dữ liệu (<code>k ≤ 11</code>).</p>
      <p><b>Bước 3 (Kiến tạo tường minh giao thức <code>Hamming(15, 11)</code> chứng minh <code>k = 11</code> đạt được thực tế):</b> Trong Toán – Tin Tổ hợp, cận đóng gói cầu chỉ là điều kiện cần (ở Đề 3 ta sẽ thấy có những kích thước <code>n</code> không đạt được dấu bằng!). Tại <code>n = 15 = 2⁴ − 1</code>, dấu bằng <code>k = 11</code> đạt được hoàn hảo bằng cách mở rộng trực tiếp mã Hamming từ 3 lên <b><code>4</code> bit kiểm tra chẵn</b> trên khung <code>(b₁, b₂, ..., b₁₅)</code>:</p>
      <ul>
        <li>Đặt <code>11</code> bit dữ liệu tự do (sinh đủ <code>2¹¹</code> thông điệp) vào <code>11</code> vị trí không phải lũy thừa của 2: <code>{3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15}</code>.</li>
        <li>Đặt <code>4</code> bit kiểm tra tại 4 vị trí lũy thừa của 2 là <code>b₁, b₂, b₄, b₈</code>. Viết mỗi chỉ số <code>j ∈ {1..15}</code> dưới dạng nhị phân 4-bit <code>(j₈j₄j₂j₁)₂</code> (từ <code>0001₂</code> đến <code>1111₂</code>), rồi xác định duy nhất <code>b₁, b₂, b₄, b₈</code> sao cho tổng các bit thuộc nhóm có <code>j₁ = 1</code>, nhóm <code>j₂ = 1</code>, nhóm <code>j₄ = 1</code> và nhóm <code>j₈ = 1</code> đều là số chẵn!</li>
        <li>Khi thu gói tin, 4 số dư <code>(s₈s₄s₂s₁)₂</code> bằng <code>0000₂</code> nếu không lỗi, và bằng đúng địa chỉ nhị phân <code>j ∈ {1..15}</code> nếu bit <code>bⱼ</code> bị đảo ⇒ sửa chính xác 100% mọi lỗi đơn!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bộ mã hoàn hảo <code>Hamming(15, 11)</code> tồn tại tường minh và truyền được đúng <code>k = 11</code> bit dữ liệu.</p>
      <p><b>Bước 4 (Thử lại tính lát kín không gian &amp; Kết luận):</b> Thay <code>k = 11</code> vào vế trái bất đẳng thức đóng gói cầu: <code>2¹¹ × (1 + 15) = 2048 × 16 = 32768 = 2¹⁵</code> (2048 quả cầu bán kính 1 lát khít 100% không gian 15-bit không thừa một xâu nào!). Vậy giá trị nguyên lớn nhất của <code>k</code> là <b><code>11</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Góc nhìn Lý thuyết Thông tin — Nguyên lý Dirichlet trên Số bit kiểm tra <code>r = 15 − k</code>):</b> Thay vì đếm xâu trong không gian <code>2¹⁵</code>, ta đếm từ góc nhìn của bộ giải mã Syndrome. Trên khung dài <code>15</code> bit có <code>k</code> bit dữ liệu thì còn lại đúng <code>r = 15 − k</code> bit dư thừa (bit kiểm tra) dùng để chẩn đoán lỗi.</p>
      <p><b>Bước 2 (So sánh số mã chẩn đoán khả dĩ <code>2ʳ</code> với số tình huống lỗi cần phân biệt):</b></p>
      <ul>
        <li>Đếm số tình huống lỗi có thể xảy ra trên khung 15 bit khi có tối đa 1 bit lỗi: gồm <code>1</code> tình huống "Không có bit nào lỗi" cộng với <code>15</code> tình huống "Lỗi xảy ra tại vị trí thứ <code>j</code>" (với <code>j = 1, 2, ..., 15</code>) ⇒ có tất cả <code>1 + 15 = 16</code> tình huống đôi một khác nhau cần chỉ điểm chính xác!</li>
        <li>Mặt khác, <code>r</code> phương trình kiểm tra nhị phân chỉ sinh ra tối đa <code>2ʳ</code> kết quả Syndrome <code>0/1</code> khác nhau. Theo Nguyên lý Chuồng bồ câu Dirichlet, để không có 2 tình huống nào bị trùng Syndrome:</li>
      </ul>
      <div class="math-block">2<sup>r</sup> ≥ 1 + 15 = 16 = 2⁴ &nbsp;⇔&nbsp; r ≥ 4 &nbsp;⇔&nbsp; 15 − k ≥ 4 &nbsp;⇔&nbsp; k ≤ 11</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với <code>r = 4</code> bit kiểm tra đặt tại <code>b₁, b₂, b₄, b₈</code>, 16 giá trị nhị phân 4-bit từ <code>0000₂</code> (không lỗi) tới <code>1111₂ = 15</code> (lỗi ở bit 15) tạo song ánh <code>1 – 1</code> hoàn hảo với 16 tình huống, khẳng định <b><code>k = 11</code></b> khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('416-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 xâu</b> (hoặc <b>4</b>; đạt tại <code>{00000, 00111, 11001, 11110}</code>). Nếu chọn 5 xâu, đếm hai chiều tổng khoảng cách của 10 cặp ép mọi cặp phải cách nhau đúng <code>3</code> bit, dẫn tới mâu thuẫn chẵn – lẻ trên tổng khoảng cách của tam giác 3 xâu.`,
    answerCalcHtml: `Bộ 4 xâu <code>{00000, 00111, 11001, 11110}</code> thỏa mãn đôi một cách <code>≥ 3</code> bit. Giả sử có 5 xâu thì tổng khoảng cách <code>30 ≤ T ≤ 30</code> ép mọi cặp cách đúng <code>3</code> bit, mâu thuẫn chẵn lẻ ⇒ tối đa <b><code>4</code></b> xâu.`,
    answerVerifyHtml: `Kiểm chứng trực tiếp tất cả <code>${binom('4', '2')} = 6</code> cặp khoảng cách của <code>{00000, 00111, 11001, 11110}</code>: các khoảng cách lần lượt là <code>3, 3, 4, 4, 3, 3</code> đều <code>≥ 3</code> bit, hoàn toàn hợp lệ 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Cảnh báo bẫy Cận Đóng gói Cầu và chỉ ra cấu hình thực tế đạt <code>4</code> xâu):</b> Đây là bài toán kinh điển từng khiến hàng loạt thí sinh Olympic Tin học sập bẫy! Nếu bạn áp dụng máy móc Bất đẳng thức Đóng gói Cầu (khoảng cách <code>≥ 3</code> sửa được 1 lỗi, mỗi quả cầu bán kính 1 trên 5 bit chứa <code>1 + 5 = 6</code> xâu) thì <code>M × 6 ≤ 2⁵ = 32 ⇒ M ≤ 5</code> rồi vội điền đáp số <code>5</code> là <b>sai ngay</b> — vì 5 quả cầu kích thước 6 không thể xếp vào không gian 5-bit mà không va nhau! Trước hết, ta xây dựng tường minh một tập gồm <b><code>4</code> xâu</b> thỏa mãn:</p>
      <div class="math-block">C₄ = { 00000, &nbsp;00111, &nbsp;11001, &nbsp;11110 }</div>
      <ul>
        <li>Kiểm tra đủ <code>${binom('4', '2')} = 6</code> cặp khoảng cách Hamming trong <code>C₄</code>: <code>d(00000, 00111) = 3</code>; <code>d(00000, 11001) = 3</code>; <code>d(00000, 11110) = 4</code>; <code>d(00111, 11001) = 4</code> (khác ở cột 1, 2, 3, 4); <code>d(00111, 11110) = 3</code> (khác ở cột 1, 2, 5); và <code>d(11001, 11110) = 3</code> (khác ở cột 3, 4, 5). Cả 6 cặp đều <code>≥ 3</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tồn tại tập 4 xâu hợp lệ nên số lượng lớn nhất cần tìm thỏa mãn <code>M<sub>max</sub> ≥ 4</code>.</p>
      <p><b>Bước 2 (Giả sử phản chứng chọn được <code>5</code> xâu và Đếm hai chiều tổng khoảng cách Plotkin <code>T</code>):</b> Giả sử tồn tại một tập <code>C</code> gồm <code>5</code> xâu 5-bit sao cho mọi cặp xâu đều có khoảng cách Hamming <code>≥ 3</code>. Xếp 5 xâu thành bảng ma trận <code>5</code> hàng × <code>5</code> cột, gọi <code>T</code> là tổng khoảng cách Hamming của tất cả <code>${binom('5', '2')} = 10</code> cặp hàng:</p>
      <ul>
        <li><b>Đếm theo cặp hàng (Chặn dưới):</b> Có <code>10</code> cặp xâu, mỗi cặp có khoảng cách <code>≥ 3</code> nên <code>T ≥ 10 × 3 = 30</code>.</li>
        <li><b>Đếm theo từng cột dọc (Chặn trên):</b> Trên cột thứ <code>j</code> (<code>1 ≤ j ≤ 5</code>), giả sử có <code>a</code> bit <code>0</code> và <code>5 − a</code> bit <code>1</code> (<code>0 ≤ a ≤ 5</code>). Số cặp hàng khác bit nhau tại cột <code>j</code> đúng bằng số cặp ghép một số <code>0</code> với một số <code>1</code> là tích <code>a(5 − a)</code>. Vì <code>a</code> nguyên nên tích <code>a(5 − a)</code> đạt cực đại tại <code>a = 2</code> hoặc <code>a = 3</code> bằng <code>2 × 3 = 6</code>! Cộng trên cả 5 cột suy ra <code>T ≤ 5 × 6 = 30</code>.</li>
      </ul>
      <div class="math-block">30 ≤ T ≤ 30 &nbsp;⇒&nbsp; T = 30 &nbsp;⇒&nbsp; Mọi cặp xâu trong 5 xâu đều phải cách nhau ĐÚNG 3 bit!</div>
      <p>✅ <b>Chốt Bước 2:</b> Nếu tồn tại 5 xâu thì không một cặp nào được cách 4 hay 5 bit, tất cả 10 cặp đều bị ép <code>d(u, v) = 3</code>.</p>
      <p><b>Bước 3 (Bác bỏ trường hợp 5 xâu bằng Bất biến Chẵn – Lẻ trên tam giác 3 xâu):</b> Lấy bất kỳ <code>3</code> xâu <code>u, v, w</code> trong tập 5 xâu đó và xét tổng chu vi khoảng cách <code>S = d(u, v) + d(v, w) + d(w, u)</code>:</p>
      <ul>
        <li>Một mặt, theo kết luận Bước 2 thì <code>S = 3 + 3 + 3 = 9</code> là một <b>số nguyên LẺ</b>.</li>
        <li>Mặt khác, xét đóng góp vào <code>S</code> của từng cột dọc thứ <code>j</code> trên bộ ba bit <code>(uⱼ, vⱼ, wⱼ)</code>: nếu cả 3 bit bằng nhau (<code>000</code> hoặc <code>111</code>) thì cột <code>j</code> đóng góp <code>0 + 0 + 0 = 0</code>; nếu có 2 bit giống nhau và 1 bit khác (<code>001, 010, 100, 110, 101, 011</code>) thì bit lẻ loi khác với 2 bit kia nên cột <code>j</code> đóng góp <code>1 + 1 + 0 = 2</code>!</li>
        <li>Như vậy mỗi cột luôn đóng góp một <b>số chẵn</b> (<code>0</code> hoặc <code>2</code>) vào <code>S</code> ⇒ cộng 5 cột lại thì <code>S</code> bắt buộc là <b>số CHẴN</b>, mâu thuẫn trực diện với <code>S = 9</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giả thiết có 5 xâu dẫn tới mâu thuẫn nên <code>M<sub>max</sub> ≤ 4</code> (suy rộng ra mọi <code>M ≥ 5</code> cũng bất khả thi vì sẽ chứa tập con 5 xâu!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kết hợp cấu hình 4 xâu ở Bước 1 và chứng minh bất khả thi cho 5 xâu ở Bước 2–3, số xâu tối đa chọn được là <b><code>4 xâu</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Dùng phép bất biến Đảo cột chuẩn hóa xâu đầu tiên về <code>c₁ = 00000</code>):</b> Nhận xét nền tảng của Lý thuyết Mã: nếu chọn một cột bất kỳ và đảo đồng loạt bit <code>0 ↔ 1</code> của tất cả các xâu tại cột đó thì hai xâu vốn khác bit nhau ở cột đó vẫn khác nhau, vốn giống nhau vẫn giống nhau — tức <b>khoảng cách Hamming giữa mọi cặp xâu bất biến tuyệt đối</b>! Nhờ vậy, không mất tổng quát ta đảo các cột mang bit <code>1</code> của xâu thứ nhất để biến nó thành <code>c₁ = 00000</code>.</p>
      <p><b>Bước 2 (Phân loại các xâu còn lại theo Trọng số Hamming — số lượng bit <code>1</code>):</b> Vì mọi xâu khác trong tập đã chọn phải cách <code>c₁ = 00000</code> ít nhất <code>3</code> bit, mỗi xâu còn lại phải chứa <b>ít nhất <code>3</code> chữ số <code>1</code></b>:</p>
      <ul>
        <li><b>Nhóm A (Các xâu có <code>4</code> hoặc <code>5</code> chữ số 1, tức có tối đa <code>1</code> chữ số 0):</b> Chỉ chọn được <b>tối đa <code>1</code> xâu</b>! Thật vậy, nếu chọn hai xâu thuộc Nhóm A thì tổng số chữ số <code>0</code> của cả hai xâu gộp lại không quá <code>1 + 1 = 2</code> vị trí, nên ít nhất <code>5 − 2 = 3</code> cột còn lại cả hai xâu đều cùng bằng <code>1</code> ⇒ chúng khác nhau tối đa <code>2 &lt; 3</code> vị trí (vi phạm!).</li>
        <li><b>Nhóm B (Các xâu có đúng <code>3</code> chữ số 1, tức có đúng <code>2</code> chữ số 0):</b> Hai xâu cùng có ba bit <code>1</code> luôn có khoảng cách là số chẵn (<code>2</code> hoặc <code>4</code>); muốn khoảng cách <code>≥ 3</code> thì phải bằng <code>4</code>, xảy ra khi và chỉ khi <b>cặp 2 vị trí mang số <code>0</code> của xâu này rời nhau hoàn toàn với cặp 2 vị trí mang số <code>0</code> của xâu kia</b>! Trên 5 cột chỉ chứa được tối đa <code>⌊5 ÷ 2⌋ = 2</code> cặp vị trí rời nhau ⇒ Nhóm B chọn được <b>tối đa <code>2</code> xâu</b>!</li>
      </ul>
      <div class="math-block">M<sub>max</sub> ≤ 1 (xâu 00000) + 1 (Nhóm A) + 2 (Nhóm B) = 4 &nbsp;(xâu)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách phân tích trọng số không chỉ chứng minh <code>M<sub>max</sub> ≤ 4</code> trong vài dòng mà còn chỉ thẳng cách dựng bộ nghiệm tối ưu: <code>00000</code> + <code>11110</code> (Nhóm A) + <code>00111, 11001</code> (Nhóm B, hai cặp số 0 ở cột <code>{1,2}</code> và <code>{3,4}</code> rời nhau!), chốt đáp số <b><code>4 xâu</code></b>!</p>
    `
  });

  upgradeDetailedV26('416-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>36 mẫu lỗi</b> (hoặc <b>36</b>). Một mẫu lỗi 4-bit lọt lưới kiểm tra chẵn lẻ 2 chiều khi và chỉ khi 4 ô lỗi là 4 đỉnh góc của một hình chữ nhật con; trên bảng <code>4 × 4</code> số cách chọn 2 hàng và 2 cột là <code>${binom('4', '2')} × ${binom('4', '2')} = 36</code>.`,
    answerCalcHtml: `Mỗi mẫu 4-bit lọt lưới phải có đúng 2 hàng (mỗi hàng 2 ô) nằm thẳng trên cùng 2 cột, ứng với 1 hình chữ nhật con: số mẫu bằng <code>${binom('4', '2')} × ${binom('4', '2')} = 6 × 6 = <b>36</b></code> mẫu lỗi.`,
    answerVerifyHtml: `Kiểm chứng trên mẫu hình chữ nhật 4 góc bất kỳ <code>{(r₁,c₁), (r₁,c₂), (r₂,c₁), (r₂,c₂)}</code>: hai hàng <code>r₁, r₂</code> và hai cột <code>c₁, c₂</code> đều bị đảo đúng 2 bit nên vẫn giữ nguyên tổng chẵn 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Dịch điều kiện "lọt lưới không bị phát hiện" sang bậc chẵn trên từng hàng và từng cột):</b> Gọi <code>E</code> là tập hợp gồm đúng <code>4</code> ô vị trí bị đảo bit (<code>0 ↔ 1</code>) trên bảng nhị phân <code>4 × 4</code>. Hãy xét tác động của tập lỗi <code>E</code> lên tổng các bit của một hàng (hoặc một cột) bất kỳ:</p>
      <ul>
        <li>Mỗi khi 1 ô bị đảo bit (từ <code>0 → 1</code> làm tổng tăng <code>+1</code>, hoặc từ <code>1 → 0</code> làm tổng giảm <code>−1</code>), tính chẵn – lẻ của tổng hàng chứa nó và tổng cột chứa nó đều bị lật ngược (chẵn ↔ lẻ).</li>
        <li>Vì bảng gốc trước khi truyền có tất cả 4 hàng và 4 cột đều mang tổng <b>chẵn</b>, nên sau khi xảy ra mẫu lỗi <code>E</code>, một hàng (hay một cột) vẫn giữ được tổng chẵn khi và chỉ khi trên hàng (hay cột) đó có một <b>số chẵn các ô thuộc <code>E</code></b> — tức là chứa <code>0</code>, <code>2</code> hoặc <code>4</code> ô lỗi!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tập 4 ô <code>E</code> lọt lưới khi và chỉ khi mỗi hàng trong 4 hàng và mỗi cột trong 4 cột đều chứa <code>0, 2</code> hoặc <code>4</code> ô của <code>E</code>.</p>
      <p><b>Bước 2 (Chứng minh định lý cấu trúc: <code>E</code> lọt lưới khi và chỉ khi <code>E</code> là 4 đỉnh góc của một hình chữ nhật):</b> Với tổng số ô lỗi cố định <code>|E| = 4</code>, ta phân tích sự phân bố số ô lỗi trên 4 hàng:</p>
      <ul>
        <li><b>Loại trường hợp có 1 hàng chứa cả 4 ô lỗi:</b> Giả sử có một hàng chứa đủ <code>4</code> ô của <code>E</code> (ba hàng kia chứa <code>0</code> ô). Khi đó 4 ô lỗi này trải đều mỗi cột 1 ô từ cột 1 đến cột 4 ⇒ mỗi cột trong cả 4 cột đều chứa đúng <b><code>1</code> ô lỗi (số lẻ!)</b> nên cả 4 cột đồng loạt báo lỗi!</li>
        <li><b>Khóa phân bố hàng:</b> Vậy không hàng nào chứa 4 ô lỗi; mỗi hàng chỉ được chứa <code>0</code> hoặc <code>2</code> ô của <code>E</code>. Để tổng bằng <code>4</code>, bắt buộc phải có đúng <b><code>2</code> hàng phân biệt</b> <code>r₁ &lt; r₂</code> mà mỗi hàng chứa đúng <code>2</code> ô lỗi (hai hàng còn lại chứa <code>0</code> ô lỗi).</li>
        <li><b>Khóa khớp cột:</b> Gọi hai cột chứa 2 ô lỗi trên hàng <code>r₁</code> là <code>c₁ &lt; c₂</code>. Vì mỗi cột <code>c₁</code> và <code>c₂</code> đã chứa 1 ô lỗi ở hàng <code>r₁</code>, muốn tổng ô lỗi trên cột <code>c₁</code> và cột <code>c₂</code> là số chẵn thì mỗi cột này bắt buộc phải nhận thêm ít nhất 1 ô lỗi nữa; mà chỉ còn đúng 2 ô lỗi nằm ở hàng <code>r₂</code> nên cả 2 ô lỗi ở hàng <code>r₂</code> <b>bắt buộc phải nằm đúng tại hai cột <code>c₁</code> và <code>c₂</code></b>!</li>
      </ul>
      <div class="math-block">E = { (r₁, c₁), &nbsp;(r₁, c₂), &nbsp;(r₂, c₁), &nbsp;(r₂, c₂) } &nbsp;&nbsp;(với 1 ≤ r₁ &lt; r₂ ≤ 4 và 1 ≤ c₁ &lt; c₂ ≤ 4)</div>
      <p>✅ <b>Chốt Bước 2:</b> Thiết lập được tương ứng song ánh <code>1 – 1</code> giữa tập các mẫu lỗi 4-bit lọt lưới và tập các hình chữ nhật con (xác định bởi 2 hàng và 2 cột) của lưới <code>4 × 4</code>.</p>
      <p><b>Bước 3 (Áp dụng Quy tắc Nhân Tổ hợp đếm số mẫu lỗi 4-bit lọt lưới):</b></p>
      <ul>
        <li>Số cách chọn cặp 2 hàng <code>{r₁, r₂}</code> từ 4 hàng của bảng là: <code>${binom('4', '2')} = ${frac('4 × 3', '2 × 1')} = 6</code> cách.</li>
        <li>Ứng với mỗi cặp hàng, số cách chọn độc lập cặp 2 cột <code>{c₁, c₂}</code> từ 4 cột của bảng là: <code>${binom('4', '2')} = ${frac('4 × 3', '2 × 1')} = 6</code> cách.</li>
        <li>Theo quy tắc nhân: tổng số mẫu lỗi 4-bit lọt lưới là <code>6 × 6 = 36</code> mẫu.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trên bảng <code>4 × 4</code> có chính xác <code>36</code> mẫu lỗi 4-bit không bị phát hiện.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng rằng mọi mẫu 1, 2 hay 3 lỗi đều không bao giờ lọt lưới (vì muốn có ≥ 1 hàng khác rỗng chứa chẵn lỗi cần ≥ 2 ô trên hàng đó, và muốn 2 cột đó chẵn lỗi cần ≥ 2 ô nữa ở hàng khác ⇒ tối thiểu <code>2 × 2 = 4</code> ô!), và với bất kỳ mẫu nào trong <code>36</code> hình chữ nhật 4 góc, các hàng <code>r₁, r₂</code> cùng các cột <code>c₁, c₂</code> đều đổi 2 bit nên giữ nguyên tính chẵn 100%. Vậy đáp số là <b><code>36 mẫu lỗi</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Xây dựng trực tiếp mẫu lỗi từ trên xuống dưới bằng Quy tắc Nhân 3 chặng sơ cấp):</b> Không cần dùng ký hiệu tổ hợp <code>${binom('n', 'k')}</code>, ta đếm số cách đặt 4 dấu nhân lỗi vào bảng <code>4 × 4</code> sao cho mọi hàng và mọi cột đều có số chẵn dấu nhân (chỉ có thể là 2 hàng, mỗi hàng 2 dấu nhân).</p>
      <p><b>Bước 2 (Đếm tường minh số lựa chọn ở từng chặng):</b></p>
      <ul>
        <li><b>Chặng 1 (Chọn bộ đôi hàng mang lỗi <code>(hàng trên, hàng dưới)</code> từ 4 hàng <code>1, 2, 3, 4</code>):</b> Liệt kê trực tiếp toàn bộ các cặp tăng dần là <code>(1,2), (1,3), (1,4), (2,3), (2,4), (3,4)</code> ⇒ có đúng <b><code>6</code> cách</b>.</li>
        <li><b>Chặng 2 (Đặt 2 ô lỗi vào hàng trên):</b> Chọn 2 ô trong 4 ô của hàng trên, liệt kê tương tự các cặp cột <code>(1,2), (1,3), (1,4), (2,3), (2,4), (3,4)</code> ⇒ có đúng <b><code>6</code> cách</b>.</li>
        <li><b>Chặng 3 (Đặt 2 ô lỗi cuối cùng vào hàng dưới để cân bằng cột):</b> Lúc này hai cột vừa đặt ở Chặng 2 đang bị lẻ (mỗi cột có 1 lỗi), còn hai cột kia đang chẵn (0 lỗi). Để tất cả 4 cột đều chẵn khi chỉ còn đúng 2 ô lỗi cho hàng dưới, ta bị <b>khóa cứng chỉ có duy nhất <code>1</code> cách</b> là gióng thẳng 2 ô lỗi hàng dưới nằm ngay dưới chân 2 ô lỗi của hàng trên!</li>
      </ul>
      <div class="math-block">Tổng số mẫu lỗi 4-bit tàng hình = 6 × 6 × 1 = 36 &nbsp;(mẫu lỗi)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo bằng Lý thuyết Đồ thị Hai phía):</b> Nếu coi 4 hàng là 4 đỉnh bên trái và 4 cột là 4 đỉnh bên phải thì mỗi ô lỗi <code>(r, c)</code> là một cạnh nối <code>r — c</code>; mẫu lỗi 4 cạnh lọt lưới tương ứng đồ thị con mọi đỉnh có bậc chẵn gồm 4 cạnh — trên đồ thị hai phía đơn <code>K₄,₄</code> chính là chu trình độ dài 4 (<code>C₄</code>), có số lượng đúng bằng <code>6 × 6 = <b>36 mẫu lỗi</b></code>, khớp 100%!</p>
    `
  });
})();
