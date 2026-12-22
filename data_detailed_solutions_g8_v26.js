/* V26 — ĐÁP ÁN & LỜI GIẢI SIÊU CHI TIẾT TỪNG DÒNG KHỐI LỚP 8 (64 ĐỀ) */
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

  /* [301-1] L8 • CĐ 01 — Chữ Số Tận Cùng Lũy Thừa 2026 */
  upgradeDetailedV26('301-1', {
    finalAnswerHtml: `Đáp số chính thức: Chữ số tận cùng là <b>2</b>. Vì số mũ <code>2026 = 4 × 506 + 2</code> chia <code>4</code> dư <code>2</code> nên ba lũy thừa có chữ số tận cùng lần lượt bằng <code>4</code>, <code>9</code>, <code>9</code>; cộng lại được <code>4 + 9 + 9 = 22 ≡ 2 (mod 10)</code>.`,
    answerCalcHtml: `Ta tách mũ <code>2026 = 4 × 506 + 2</code>, suy ra <code>A ≡ 2<sup>2</sup> + 3<sup>2</sup> + 7<sup>2</sup> = 4 + 9 + 49 = 62 ≡ 2 (mod 10)</code>, chốt chữ số hàng đơn vị bằng <b>2</b>.`,
    answerVerifyHtml: `Thử trực tiếp hai số mũ nhỏ cùng chia <code>4</code> dư <code>2</code>: tại <code>n = 2</code> được <code>4 + 9 + 49 = 62</code>; tại <code>n = 6</code> được <code>64 + 729 + 117649 = 118442</code>, đều tận cùng là <b>2</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Khám phá từ gốc quy luật lặp 4 nhịp của chữ số tận cùng):</b> Chữ số tận cùng của một số tự nhiên chính là số dư của nó khi chia cho <code>10</code>, và chữ số tận cùng của một tích chỉ phụ thuộc vào chữ số tận cùng của các thừa số. Ta nhân lần lượt từng nấc mũ nhỏ cho ba cơ số <code>2, 3, 7</code> để quan sát chu kỳ lặp lại:</p>
      <ul>
        <li><b>Cơ số <code>2</code>:</b> <code>2<sup>1</sup> = 2</code>; <code>2<sup>2</sup> = 4</code>; <code>2<sup>3</sup> = 8</code>; <code>2<sup>4</sup> = 16</code> (tận cùng <code>6</code>); <code>2<sup>5</sup> = 32</code> (nhân <code>6 × 2 = 12</code> quay lại tận cùng <code>2</code>!). Chu kỳ <code>4</code> chữ số tận cùng lặp mãi là <code>(2, 4, 8, 6)</code>.</li>
        <li><b>Cơ số <code>3</code>:</b> <code>3<sup>1</sup> = 3</code>; <code>3<sup>2</sup> = 9</code>; <code>3<sup>3</sup> = 27</code> (tận cùng <code>7</code>); <code>3<sup>4</sup> = 81</code> (tận cùng <code>1</code>); <code>3<sup>5</sup> = 243</code> (quay lại <code>3</code>). Chu kỳ <code>4</code> nhịp là <code>(3, 9, 7, 1)</code>.</li>
        <li><b>Cơ số <code>7</code>:</b> <code>7<sup>1</sup> = 7</code>; <code>7<sup>2</sup> = 49</code> (tận cùng <code>9</code>); <code>7<sup>3</sup> = 343</code> (vì <code>9 × 7 = 63</code> tận cùng <code>3</code>); <code>7<sup>4</sup> = 2401</code> (vì <code>3 × 7 = 21</code> tận cùng <code>1</code>). Chu kỳ <code>4</code> nhịp là <code>(7, 9, 3, 1)</code>.</li>
      </ul>
      <p><i>Lý giải đại số vì sao chu kỳ luôn là 4:</i> Với cơ số lẻ <code>3</code> và <code>7</code>, bậc mũ <code>4</code> tận cùng bằng <code>1</code> nên nhân bao nhiêu cụm mũ <code>4</code> cũng không đổi chữ số cuối. Riêng cơ số chẵn <code>2</code> có <code>2<sup>4</sup> = 16</code> tận cùng bằng <code>6</code>; mọi lũy thừa của số tận cùng <code>6</code> luôn tận cùng bằng <code>6</code>, và khi nhân tiếp với <code>2<sup>1</sup> = 2, 2<sup>2</sup> = 4, 2<sup>3</sup> = 8</code> ta thu được <code>6 × 2 = 12</code> (cuối <code>2</code>), <code>6 × 4 = 24</code> (cuối <code>4</code>), <code>6 × 8 = 48</code> (cuối <code>8</code>)!</p>
      <p>✅ <b>Chốt Bước 1:</b> Mọi lũy thừa của <code>2, 3, 7</code> với số mũ nguyên dương đều lặp lại chữ số tận cùng sau đúng mỗi chu kỳ <code>T = 4</code> nhịp.</p>
      <p><b>Bước 2 (Hạ bậc số mũ <code>2026</code> theo chu kỳ <code>4</code>):</b> Để xác định <code>2026</code> rơi vào vị trí thứ mấy trong chu kỳ <code>4</code> nhịp, ta đặt phép chia có dư <code>2026</code> cho <code>4</code> (lưu ý quy tắc an toàn cho cơ số chẵn: luôn giữ phần mũ dư trong tập <code>{1, 2, 3, 4}</code>, tuyệt đối không hạ cơ số chẵn về mũ <code>0</code>):</p>
      <ul>
        <li>Tách phần trăm và phần chục: <code>2000 = 4 × 500</code> và <code>26 = 4 × 6 + 2</code>, cộng lại được <code>2026 = 4 × 506 + 2</code>.</li>
        <li>Vì số dư là <code>r = 2 ≥ 1</code>, cả ba lũy thừa bậc <code>2026</code> đều nằm ở vị trí thứ <code>2</code> trong chu kỳ <code>4</code> nhịp của từng cơ số.</li>
      </ul>
      <div class="math-block">2026 = 4 × 506 + 2 &nbsp;⇒&nbsp; A = 2<sup>2026</sup> + 3<sup>2026</sup> + 7<sup>2026</sup> ≡ 2<sup>2</sup> + 3<sup>2</sup> + 7<sup>2</sup> (mod 10)</div>
      <p>✅ <b>Chốt Bước 2:</b> Toàn bộ biểu thức mũ <code>2026</code> đã được hạ bậc tương đương về tổng ba bình phương nhỏ <code>2<sup>2</sup> + 3<sup>2</sup> + 7<sup>2</sup></code> theo mô-đun <code>10</code>.</p>
      <p><b>Bước 3 (Biến đổi tường minh từng hạng tử và cộng chữ số tận cùng):</b> Ta kiểm tra lại phép tách lũy thừa từng dòng không bỏ bước:</p>
      <ul>
        <li><b>Hạng tử thứ nhất:</b> <code>2<sup>2026</sup> = 2<sup>4 × 506 + 2</sup> = (2<sup>4</sup>)<sup>506</sup> × 2<sup>2</sup> = 16<sup>506</sup> × 4</code>. Do <code>16<sup>506</sup></code> luôn tận cùng bằng <code>6</code>, nhân với <code>4</code> cho <code>6 × 4 = 24 ≡ 4 (mod 10)</code> ⇒ chữ số tận cùng là <b><code>4</code></b>.</li>
        <li><b>Hạng tử thứ hai:</b> <code>3<sup>2026</sup> = 3<sup>4 × 506 + 2</sup> = (3<sup>4</sup>)<sup>506</sup> × 3<sup>2</sup> = 81<sup>506</sup> × 9</code>. Do <code>81<sup>506</sup></code> luôn tận cùng bằng <code>1</code>, nhân với <code>9</code> cho <code>1 × 9 = 9 ≡ 9 (mod 10)</code> ⇒ chữ số tận cùng là <b><code>9</code></b>.</li>
        <li><b>Hạng tử thứ ba:</b> <code>7<sup>2026</sup> = 7<sup>4 × 506 + 2</sup> = (7<sup>4</sup>)<sup>506</sup> × 7<sup>2</sup> = 2401<sup>506</sup> × 49</code>. Do <code>2401<sup>506</sup></code> luôn tận cùng bằng <code>1</code>, nhân với <code>49</code> (tận cùng <code>9</code>) cho <code>1 × 49 = 49 ≡ 9 (mod 10)</code> ⇒ chữ số tận cùng là <b><code>9</code></b>.</li>
        <li><b>Cộng ba số dư theo mô-đun <code>10</code>:</b> <code>A ≡ 4 + 9 + 9 = 22 = 10 × 2 + 2 ≡ 2 (mod 10)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng ba chữ số tận cùng bằng <code>22</code>, suy ra chữ số hàng đơn vị của <code>A</code> bằng <code>2</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để chắc chắn không nhầm chu kỳ, ta đối chiếu với hai số mũ nhỏ hơn cùng thỏa mãn dạng <code>4k + 2</code> là <code>n = 2</code> và <code>n = 6</code>: tại <code>n = 2</code> ta có <code>2<sup>2</sup> + 3<sup>2</sup> + 7<sup>2</sup> = 4 + 9 + 49 = 62</code> (tận cùng là <code>2</code>); tại <code>n = 6</code> ta tính trực tiếp <code>2<sup>6</sup> + 3<sup>6</sup> + 7<sup>6</sup> = 64 + 729 + 117649 = 118442</code> (cũng tận cùng đúng bằng <code>2</code>!). Vậy chữ số tận cùng của số tự nhiên <code>A</code> là <b>2</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tách mô-đun <code>10 = 2 × 5</code> — Xét tính chẵn lẻ theo <code>mod 2</code>):</b> Vì <code>10 = 2 × 5</code> với <code>ƯCLN(2, 5) = 1</code>, một chữ số hàng đơn vị từ <code>0</code> đến <code>9</code> được xác định duy nhất nếu biết đồng thời số dư của <code>A</code> khi chia cho <code>2</code> và khi chia cho <code>5</code>. Xét tính chẵn lẻ của từng lũy thừa:</p>
      <ul>
        <li><code>2<sup>2026</sup></code> là tích của <code>2026</code> thừa số <code>2</code> nên chia hết cho <code>2</code>, tức <code>2<sup>2026</sup> ≡ 0 (mod 2)</code>.</li>
        <li><code>3<sup>2026</sup></code> và <code>7<sup>2026</sup></code> là tích của toàn các thừa số lẻ nên đều là số lẻ, tức <code>3<sup>2026</sup> ≡ 1 (mod 2)</code> và <code>7<sup>2026</sup> ≡ 1 (mod 2)</code>.</li>
        <li>Cộng lại: <code>A ≡ 0 + 1 + 1 = 2 ≡ 0 (mod 2)</code>, chứng tỏ <code>A</code> là số chẵn nên chữ số tận cùng chỉ có thể thuộc tập <code>{0, 2, 4, 6, 8}</code>.</li>
      </ul>
      <p><b>Bước 2 (Tìm số dư của <code>A</code> khi chia cho <code>5</code> bằng Định lý Fermat nhỏ):</b> Với số nguyên tố <code>p = 5</code>, mọi cơ số không chia hết cho <code>5</code> đều thỏa mãn <code>a<sup>4</sup> ≡ 1 (mod 5)</code>. Hơn nữa <code>7 = 5 + 2 ≡ 2 (mod 5)</code> và <code>3 ≡ −2 (mod 5)</code>. Do số mũ <code>2026 = 4 × 506 + 2</code> là số chẵn nên <code>(−2)<sup>2026</sup> = 2<sup>2026</sup></code>, cả ba hạng tử đồng nhất về cơ số <code>2</code>:</p>
      <div class="math-block">A ≡ 2<sup>2026</sup> + (−2)<sup>2026</sup> + 2<sup>2026</sup> = 3 × 2<sup>4 × 506 + 2</sup> ≡ 3 × 1<sup>506</sup> × 2<sup>2</sup> = 3 × 4 = 12 ≡ 2 (mod 5)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong <code>5</code> chữ số chẵn <code>{0, 2, 4, 6, 8}</code> thu được ở Bước 1, ta chia từng chữ số cho <code>5</code>: chỉ có duy nhất chữ số <b><code>2</code></b> là chia <code>5</code> dư <code>2</code> (còn <code>0</code> dư <code>0</code>; <code>4</code> dư <code>4</code>; <code>6</code> dư <code>1</code>; <code>8</code> dư <code>3</code>). Kết quả khớp tuyệt đối với Cách 1: chữ số tận cùng của <code>A</code> bằng <b>2</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Góc nhìn Tin học Olympiad — Ý tưởng Lũy thừa nhị phân <code>O(log N)</code>):</b> Trong lập trình thi đấu, để tính <code>a<sup>n</sup> mod 10</code> mà không nhân lặp <code>2026</code> bước và không tràn số nguyên <code>64-bit</code>, ta phân tích số mũ <code>2026</code> sang hệ nhị phân (tổng các lũy thừa của <code>2</code>). Chia đôi liên tiếp <code>2026</code>: <code>2026 = 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 = 2<sup>10</sup> + 2<sup>9</sup> + 2<sup>8</sup> + 2<sup>7</sup> + 2<sup>6</sup> + 2<sup>5</sup> + 2<sup>3</sup> + 2<sup>1</sup></code>.</p>
      <p><b>Bước 2 (Lập bảng bình phương liên tiếp theo mô-đun <code>10</code>):</b> Ta bình phương liên tiếp chữ số cuối từ bậc <code>2<sup>1</sup></code> lên <code>2<sup>2</sup>, 2<sup>4</sup>, 2<sup>8</sup>, ..., 2<sup>1024</sup></code>:</p>
      <ul>
        <li><b>Với cơ số <code>2</code>:</b> <code>2<sup>2</sup> = 4</code>; từ bậc tiếp theo <code>2<sup>4</sup> = 4<sup>2</sup> = 16 ≡ 6</code>, rồi <code>2<sup>8</sup> ≡ 6<sup>2</sup> = 36 ≡ 6</code>, ..., mọi bậc <code>2<sup>2<sup>k</sup></sup></code> với <code>k ≥ 2</code> đều tận cùng bằng <code>6</code>!</li>
        <li><b>Với cơ số <code>3</code> và <code>7</code>:</b> <code>3<sup>2</sup> = 9</code> và <code>7<sup>2</sup> = 49 ≡ 9</code>; từ bậc tiếp theo <code>9<sup>2</sup> = 81 ≡ 1</code>, rồi <code>1<sup>2</sup> = 1</code>, nên mọi bậc <code>a<sup>2<sup>k</sup></sup></code> với <code>k ≥ 2</code> của cả <code>3</code> và <code>7</code> đều tận cùng bằng <code>1</code>!</li>
      </ul>
      <div class="math-block">2<sup>2026</sup> ≡ 2<sup>2</sup> × 6<sup>7</sup> ≡ 4 × 6 ≡ 4; &nbsp; 3<sup>2026</sup> ≡ 3<sup>2</sup> × 1<sup>7</sup> = 9; &nbsp; 7<sup>2026</sup> ≡ 7<sup>2</sup> × 1<sup>7</sup> ≡ 9 (mod 10)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tích của bảy thừa số tận cùng bằng <code>6</code> (gồm các bậc <code>8, 32, 64, 128, 256, 512, 1024</code>) vẫn tận cùng bằng <code>6</code>, nhân với <code>2<sup>2</sup> = 4</code> ra <code>24</code> (tận cùng <code>4</code>); còn hai cơ số <code>3</code> và <code>7</code> đều cho <code>9 × 1 = 9</code>. Cộng lại <code>4 + 9 + 9 = 22 ≡ 2 (mod 10)</code>, kiểm chứng chéo khẳng định chữ số tận cùng là <b>2</b>.</p>
    `
  });

  /* [301-2] L8 • CĐ 01 — Đề 2 (HSG Lớp 8–9 & AMC 10): Tìm Số Dư Của Lũy Thừa Bậc Lớn Khi Chia Cho 9 */
  upgradeDetailedV26('301-2', {
    finalAnswerHtml: `Đáp số chính thức: Số dư khi chia <code>B</code> cho <code>9</code> là <b>2</b>. Vì cả <code>2<sup>6</sup></code> và <code>5<sup>6</sup></code> chia cho <code>9</code> đều dư <code>1</code>, kết hợp <code>2026 = 6 × 337 + 4</code> nên <code>B ≡ 2<sup>4</sup> + 5<sup>4</sup> = 16 + 625 = 641 ≡ 2 (mod 9)</code>.`,
    answerCalcHtml: `Từ <code>2<sup>6</sup> ≡ 1 (mod 9)</code>, <code>5<sup>6</sup> ≡ 1 (mod 9)</code> và <code>2026 = 6 × 337 + 4</code>, suy ra <code>B ≡ 2<sup>4</sup> + 5<sup>4</sup> ≡ 7 + 4 = 11 ≡ 2 (mod 9)</code>.`,
    answerVerifyHtml: `Kiểm tra tại số mũ nhỏ nhất cùng dư <code>4</code> khi chia <code>6</code> là <code>n = 4</code>: <code>2<sup>4</sup> + 5<sup>4</sup> = 16 + 625 = 641</code>; chia trực tiếp <code>641 = 9 × 71 + 2</code> dư đúng <b>2</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tìm chu kỳ số dư thật sự của cơ số <code>2</code> và <code>5</code> khi chia cho <code>9</code>):</b> Một sai lầm rất phổ biến là áp dụng máy móc "chia số mũ cho <code>4</code>" của bài chữ số tận cùng sang bài chia cho <code>9</code> — điều đó sai vì <code>2<sup>4</sup> = 16</code> chia <code>9</code> dư <code>7 ≠ 1</code>! Ta phải tự tìm mốc mũ nhỏ nhất làm số dư khi chia <code>9</code> bằng <code>+1</code> hoặc <code>−1</code> cho từng cơ số:</p>
      <ul>
        <li><b>Khảo sát cơ số <code>2</code>:</b> Ta tính <code>2<sup>1</sup> = 2</code>; <code>2<sup>2</sup> = 4</code>; <code>2<sup>3</sup> = 8</code>. Nhận thấy <code>8 = 9 × 1 − 1</code> nên trong số học đồng dư ta viết gọn <code>2<sup>3</sup> ≡ −1 (mod 9)</code>. Bình phương hai vế của đồng dư thức này lên: <code>(2<sup>3</sup>)<sup>2</sup> ≡ (−1)<sup>2</sup> ⇔ 2<sup>6</sup> ≡ 1 (mod 9)</code>!</li>
        <li><b>Khảo sát cơ số <code>5</code>:</b> Ta đổi cơ số <code>5</code> sang số dư âm nhỏ hơn: <code>5 = 9 × 1 − 4 ≡ −4 (mod 9)</code>. Nâng lên mũ <code>3</code>: <code>5<sup>3</sup> ≡ (−4)<sup>3</sup> = −64 (mod 9)</code>. Vì <code>64 = 9 × 7 + 1 ≡ 1 (mod 9)</code> nên <code>−64 ≡ −1 (mod 9)</code>. Bình phương hai vế lần nữa: <code>(5<sup>3</sup>)<sup>2</sup> ≡ (−1)<sup>2</sup> ⇔ 5<sup>6</sup> ≡ 1 (mod 9)</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Khi chia cho <code>9</code>, cả hai cơ số <code>2</code> và <code>5</code> đều có chung chu kỳ chuẩn dài <code>T = 6</code> nhịp: <code>2<sup>6</sup> ≡ 1 (mod 9)</code> và <code>5<sup>6</sup> ≡ 1 (mod 9)</code> (phù hợp với Định lý Euler vì <code>φ(9) = 6</code>).</p>
      <p><b>Bước 2 (Tách số mũ <code>2026</code> theo chu kỳ <code>6</code> để khử toàn bộ phần bội mũ lớn):</b> Ta thực hiện phép chia có dư của số mũ <code>2026</code> cho độ dài chu kỳ <code>6</code>:</p>
      <ul>
        <li>Đặt tính chia từng bậc: <code>2026 = 1800 + 226 = 6 × 300 + (6 × 37 + 4) = 6 × 337 + 4</code> (kiểm tra ngược: <code>6 × 337 = 2022</code>, cộng <code>4</code> ra đúng <code>2026</code>).</li>
        <li>Áp dụng quy tắc lũy thừa của lũy thừa <code>a<sup>6q + r</sup> = (a<sup>6</sup>)<sup>q</sup> × a<sup>r</sup></code> cho cả hai hạng tử của biểu thức <code>B</code>.</li>
      </ul>
      <div class="math-block">B = 2<sup>2026</sup> + 5<sup>2026</sup> = (2<sup>6</sup>)<sup>337</sup> × 2<sup>4</sup> + (5<sup>6</sup>)<sup>337</sup> × 5<sup>4</sup> ≡ 1<sup>337</sup> × 2<sup>4</sup> + 1<sup>337</sup> × 5<sup>4</sup> = 2<sup>4</sup> + 5<sup>4</sup> (mod 9)</div>
      <p>✅ <b>Chốt Bước 2:</b> Nhờ <code>1<sup>337</sup> = 1</code>, bài toán bậc mũ <code>2026</code> rút gọn hoàn toàn về phép tìm số dư của <code>2<sup>4</sup> + 5<sup>4</sup></code> khi chia cho <code>9</code>.</p>
      <p><b>Bước 3 (Tính tường minh phần mũ dư <code>4</code> và rút gọn tổng theo mô-đun <code>9</code>):</b> Ta tính giá trị cụ thể của từng lũy thừa bậc <code>4</code> rồi lấy dư khi chia cho <code>9</code>:</p>
      <ul>
        <li><b>Tính <code>2<sup>4</sup> mod 9</code>:</b> Ta có <code>2<sup>4</sup> = 16 = 9 × 1 + 7</code> ⇒ <code>2<sup>4</sup> ≡ 7 (mod 9)</code>.</li>
        <li><b>Tính <code>5<sup>4</sup> mod 9</code>:</b> Ta có <code>5<sup>4</sup> = 25 × 25 = 625</code>. Theo dấu hiệu chia cho <code>9</code>, một số tự nhiên và tổng các chữ số của nó luôn có cùng số dư khi chia cho <code>9</code>: tổng các chữ số là <code>6 + 2 + 5 = 13 = 9 × 1 + 4</code> (hoặc đặt tính <code>625 = 9 × 69 + 4</code>) ⇒ <code>5<sup>4</sup> ≡ 4 (mod 9)</code>.</li>
        <li><b>Cộng hai số dư:</b> <code>B ≡ 7 + 4 = 11 (mod 9)</code>. Vì số dư chuẩn phải thỏa mãn <code>0 ≤ r &lt; 9</code>, ta lấy <code>11</code> chia tiếp cho <code>9</code>: <code>11 = 9 × 1 + 2</code>, thu được số dư chính thức <code>r = 2</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Biểu thức <code>B</code> đồng dư với <code>2</code> theo mô-đun <code>9</code>, tức chia cho <code>9</code> dư <code>2</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cách thử trực tiếp hai số mũ nhỏ đầu tiên có dạng <code>6k + 4</code>: với <code>k = 0</code> (mũ <code>4</code>), <code>2<sup>4</sup> + 5<sup>4</sup> = 16 + 625 = 641</code>, tổng chữ số <code>6 + 4 + 1 = 11</code> chia <code>9</code> dư <code>2</code>; với <code>k = 1</code> (mũ <code>10</code>), <code>2<sup>10</sup> + 5<sup>10</sup> = 1024 + 9765625 = 9766649</code>, tổng chữ số <code>9 + 7 + 6 + 6 + 6 + 4 + 9 = 47 = 9 × 5 + 2</code> cũng chia <code>9</code> dư đúng <code>2</code>! Vậy số dư khi chia <code>B</code> cho <code>9</code> bằng <b>2</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đồng nhất hai cơ số <code>2</code> và <code>5</code> nhờ tính đối xứng <code>2 + 5</code> và <code>5 ≡ −4 (mod 9)</code>):</b> Thay vì khảo sát riêng chu kỳ của cơ số <code>5</code>, ta nhận thấy <code>5 + 4 = 9</code> nên <code>5 = 9 − 4 ≡ −4 (mod 9)</code>. Vì số mũ <code>2026</code> là một <b>số chẵn</b>, khi nâng lên lũy thừa bậc chẵn thì dấu âm tự động triệt tiêu thành dấu dương, cho phép đổi thẳng cơ số <code>5</code> về lũy thừa của cơ số <code>2</code>:</p>
      <ul>
        <li><code>5<sup>2026</sup> ≡ (−4)<sup>2026</sup> = 4<sup>2026</sup> = (2<sup>2</sup>)<sup>2026</sup> = 2<sup>2 × 2026</sup> = 2<sup>4052</sup> (mod 9)</code>.</li>
        <li>Nhờ phép đổi này, tổng <code>B</code> chỉ còn chứa duy nhất cơ số <code>2</code>: <code>B ≡ 2<sup>2026</sup> + 2<sup>4052</sup> (mod 9)</code>.</li>
      </ul>
      <p><b>Bước 2 (Hạ bậc siêu tốc bằng mốc nửa chu kỳ <code>2<sup>3</sup> = 8 ≡ −1 (mod 9)</code>):</b> Không cần lên tới mũ <code>6</code>, ta chia trực tiếp hai số mũ <code>2026</code> và <code>4052</code> cho <code>3</code> (dựa vào tổng các chữ số <code>2 + 0 + 2 + 6 = 10 = 3 × 3 + 1</code> và <code>4 + 0 + 5 + 2 = 11 = 3 × 3 + 2</code>):</p>
      <div class="math-block">B ≡ (2<sup>3</sup>)<sup>675</sup> × 2<sup>1</sup> + (2<sup>3</sup>)<sup>1350</sup> × 2<sup>2</sup> ≡ (−1)<sup>675</sup> × 2 + (−1)<sup>1350</sup> × 4 = −2 + 4 = 2 (mod 9)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra dấu của từng lũy thừa <code>−1</code>: vì <code>675</code> là số lẻ nên <code>(−1)<sup>675</sup> = −1</code>, nhân với <code>2</code> ra <code>−2</code> (tương đương dư <code>7</code> khi chia <code>9</code>); vì <code>1350</code> là số chẵn nên <code>(−1)<sup>1350</sup> = +1</code>, nhân với <code>4</code> ra <code>+4</code>. Tổng <code>−2 + 4 = 2</code> nằm gọn trong miền số dư <code>0 ≤ 2 &lt; 9</code>, khớp hoàn toàn với đáp số dư <b>2</b> của Cách 1.</p>
    `
  });

  /* [301-3] L8 • CĐ 01 — Đề 3 (SASMO & HSG Toán 8 Năm 2025): Số Dư Của 2024²⁰²⁵ + 2025²⁰²⁶ Khi Chia Cho 7 */
  upgradeDetailedV26('301-3', {
    finalAnswerHtml: `Đáp số chính thức: Số dư của phép chia cho <code>7</code> là <b>3</b>. Thu gọn cơ số được <code>2024 ≡ 1 (mod 7)</code> và <code>2025 ≡ 2 (mod 7)</code>, sau đó hạ mũ <code>2026 = 3 × 675 + 1</code> theo <code>2<sup>3</sup> ≡ 1 (mod 7)</code> cho <code>1 + 2<sup>1</sup> = 3</code>.`,
    answerCalcHtml: `Ta có <code>2024 = 7 × 289 + 1 ≡ 1</code> và <code>2025 ≡ 2 (mod 7)</code>; do <code>2<sup>3</sup> ≡ 1 (mod 7)</code> và <code>2026 = 3 × 675 + 1</code> nên <code>A ≡ 1 + 2 = 3 (mod 7)</code>.`,
    answerVerifyHtml: `Đối chiếu qua mốc <code>2023 = 7 × 289</code> và Định lý Fermat nhỏ <code>2<sup>6</sup> ≡ 1 (mod 7)</code>: mũ <code>2026 = 6 × 337 + 4</code> cho <code>A ≡ 1 + 16 = 17 ≡ 3 (mod 7)</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tầng giảm tải thứ nhất — Thu gọn hai cơ số hàng nghìn theo mô-đun <code>7</code>):</b> Trong số học đồng dư, với mọi số nguyên <code>a = 7q + r</code>, khi khai triển lũy thừa <code>(7q + r)<sup>n</sup></code> thì tất cả các hạng tử chứa thừa số <code>7q</code> đều chia hết cho <code>7</code>, chỉ còn lại duy nhất <code>r<sup>n</sup></code>. Vì vậy ta luôn thu gọn cơ số lớn về số dư nhỏ nhất khi chia cho <code>7</code> trước khi đụng vào số mũ:</p>
      <ul>
        <li>Đặt phép chia cơ số đầu tiên <code>2024</code> cho <code>7</code>: lấy <code>20 ÷ 7 = 2</code> dư <code>6</code>; hạ <code>2</code> được <code>62 ÷ 7 = 8</code> dư <code>6</code>; hạ <code>4</code> được <code>64 ÷ 7 = 9</code> dư <code>1</code>. Tức là <code>2024 = 7 × 289 + 1 ≡ 1 (mod 7)</code>.</li>
        <li>Cơ số thứ hai <code>2025</code> lớn hơn <code>2024</code> đúng <code>1</code> đơn vị, nên cộng thêm <code>1</code> vào hai vế ta có ngay: <code>2025 = 7 × 289 + 2 ≡ 2 (mod 7)</code>.</li>
        <li>Thay hai số dư cơ sở này vào biểu thức gốc: <code>A = 2024<sup>2025</sup> + 2025<sup>2026</sup> ≡ 1<sup>2025</sup> + 2<sup>2026</sup> (mod 7)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hạng tử thứ nhất rút gọn ngay lập tức thành <code>1<sup>2025</sup> = 1</code>, còn hạng tử thứ hai chuyển về lũy thừa cơ số nhỏ <code>2<sup>2026</sup> (mod 7)</code>.</p>
      <p><b>Bước 2 (Tầng giảm tải thứ hai — Tìm chu kỳ ngắn nhất của cơ số <code>2</code> khi chia cho <code>7</code>):</b> Ta lần lượt tính các lũy thừa nguyên dương đầu tiên của <code>2</code> và lấy số dư khi chia cho <code>7</code>:</p>
      <ul>
        <li>Mũ <code>1</code>: <code>2<sup>1</sup> = 2 ≡ 2 (mod 7)</code>.</li>
        <li>Mũ <code>2</code>: <code>2<sup>2</sup> = 4 ≡ 4 (mod 7)</code>.</li>
        <li>Mũ <code>3</code>: <code>2<sup>3</sup> = 8 = 7 × 1 + 1 ≡ 1 (mod 7)</code>! Chỉ sau đúng <code>3</code> nhịp, số dư đã quay tròn về <code>1</code> (chu kỳ thực tế <code>T = 3</code> còn ngắn hơn một nửa so với chu kỳ Fermat <code>p − 1 = 6</code>).</li>
        <li>Chia số mũ <code>2026</code> cho độ dài chu kỳ <code>3</code>: tổng các chữ số của <code>2026</code> là <code>2 + 0 + 2 + 6 = 10 = 3 × 3 + 1</code> nên <code>2026</code> chia <code>3</code> dư <code>1</code>; đặt tính cụ thể được <code>2026 = 3 × 675 + 1</code>.</li>
      </ul>
      <div class="math-block">A = 2024<sup>2025</sup> + 2025<sup>2026</sup> ≡ 1<sup>2025</sup> + (2<sup>3</sup>)<sup>675</sup> × 2<sup>1</sup> ≡ 1 + 1<sup>675</sup> × 2 (mod 7)</div>
      <p>✅ <b>Chốt Bước 2:</b> Lũy thừa <code>2025<sup>2026</sup></code> đã được hạ bậc từ mũ <code>2026</code> xuống chỉ còn mũ <code>1</code> là <code>2<sup>1</sup> (mod 7)</code>.</p>
      <p><b>Bước 3 (Thế số từng cụm và chốt số dư chuẩn trong miền <code>0 ≤ r &lt; 7</code>):</b> Ta hoàn tất chuỗi phép tính đồng dư từng dòng:</p>
      <ul>
        <li>Giá trị cụm thứ nhất: <code>2024<sup>2025</sup> ≡ 1<sup>2025</sup> = 1 (mod 7)</code>.</li>
        <li>Giá trị cụm thứ hai: vì <code>2<sup>3</sup> ≡ 1 (mod 7)</code> nên <code>(2<sup>3</sup>)<sup>675</sup> ≡ 1<sup>675</sup> = 1 (mod 7)</code>, suy ra <code>2025<sup>2026</sup> ≡ 1 × 2<sup>1</sup> = 2 (mod 7)</code>.</li>
        <li>Cộng hai kết quả đồng dư: <code>A ≡ 1 + 2 = 3 (mod 7)</code>.</li>
        <li>Kiểm tra điều kiện số dư của phép chia Euclid cho <code>7</code>: vì <code>3</code> là số tự nhiên thỏa mãn <code>0 ≤ 3 &lt; 7</code>, nên <code>3</code> chính là số dư duy nhất cần tìm.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phép chia biểu thức <code>A</code> cho <code>7</code> có số dư chính xác bằng <code>3</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng mô hình thu nhỏ đồng cấu (giữ nguyên lớp đồng dư cơ số <code>8 ≡ 1</code>, <code>9 ≡ 2 (mod 7)</code> và giữ nguyên số dư mũ khi chia <code>3</code> bằng cặp mũ <code>(3, 4)</code> thay cho <code>(2025, 2026)</code>): tính trực tiếp <code>8<sup>3</sup> + 9<sup>4</sup> = 512 + 6561 = 7073</code>. Chia <code>7073</code> cho <code>7</code> được <code>7073 = 7 × 1010 + 3</code>, dư đúng bằng <code>3</code>! Vậy số dư khi chia <code>2024<sup>2025</sup> + 2025<sup>2026</sup></code> cho <code>7</code> là <b>3</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Nhẩm nhanh cơ số trong 2 giây từ hằng đẳng thức năm <code>2023 = 7 × 17<sup>2</sup></code>):</b> Trong các kỳ thi Toán thiếu niên quốc tế SASMO, AMC và HSG giai đoạn 2023–2026, hằng số <code>2023</code> có phân tích nguyên tố cực đẹp là <code>2023 = 7 × 289 = 7 × 17<sup>2</sup></code>, tức chia hết hoàn toàn cho <code>7</code>. Tách hai cơ số của đề bài qua mốc <code>2023</code>:</p>
      <ul>
        <li><code>2024 = 2023 + 1 ≡ 0 + 1 = 1 (mod 7)</code> ⇒ <code>2024<sup>2025</sup> ≡ 1<sup>2025</sup> = 1 (mod 7)</code>.</li>
        <li><code>2025 = 2023 + 2 ≡ 0 + 2 = 2 (mod 7)</code> ⇒ <code>2025<sup>2026</sup> ≡ 2<sup>2026</sup> (mod 7)</code>.</li>
      </ul>
      <p><b>Bước 2 (Áp dụng trực tiếp Định lý Fermat nhỏ với chu kỳ <code>p − 1 = 6</code>):</b> Ngay cả khi không để ý chu kỳ ngắn <code>3</code>, học sinh vẫn có thể dùng thẳng Định lý Fermat nhỏ cho số nguyên tố <code>p = 7</code>: vì <code>ƯCLN(2, 7) = 1</code> nên <code>2<sup>7 − 1</sup> = 2<sup>6</sup> = 64 = 7 × 9 + 1 ≡ 1 (mod 7)</code>. Chia số mũ <code>2026</code> cho <code>6</code> được <code>2026 = 6 × 337 + 4</code>:</p>
      <div class="math-block">A ≡ 1 + (2<sup>6</sup>)<sup>337</sup> × 2<sup>4</sup> ≡ 1 + 1<sup>337</sup> × 16 = 17 = 7 × 2 + 3 ≡ 3 (mod 7)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chú ý tại sao cả hai cách chia mũ cho <code>3</code> (dư <code>1</code>, cho <code>2<sup>1</sup> = 2</code>) và chia mũ cho <code>6</code> (dư <code>4</code>, cho <code>2<sup>4</sup> = 16 = 7 × 2 + 2 ≡ 2</code>) đều dẫn tới cùng một giá trị dư <code>2</code> cho hạng tử thứ hai: bởi vì <code>6</code> là bội của chu kỳ cơ sở <code>3</code>! Cộng hạng tử đầu <code>1 + 2 = 3</code>, hai phương pháp độc lập khẳng định chắc chắn số dư là <b>3</b>.</p>
    `
  });

  /* [301-4] L8 • CĐ 01 — Đề 4 (Thử Thách Khó Hơn): Công Thức Legendre — Đếm Số Chữ Số 0 Tận Cùng Của 100! */
  upgradeDetailedV26('301-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>24</b> chữ số <code>0</code> tận cùng. Theo Công thức Legendre, số chữ số <code>0</code> tận cùng của <code>100!</code> bằng số mũ của thừa số <code>5</code> là <code>v<sub>5</sub>(100!) = ⌊100 ÷ 5⌋ + ⌊100 ÷ 25⌋ = 20 + 4 = 24</code>.`,
    answerCalcHtml: `Vì <code>10 = 2 × 5</code> và <code>v<sub>2</sub>(100!) &gt; v<sub>5</sub>(100!)</code>, số chữ số <code>0</code> tận cùng bằng <code>⌊100 ÷ 5⌋ + ⌊100 ÷ 25⌋ + ⌊100 ÷ 125⌋ = 20 + 4 + 0 = 24</code>.`,
    answerVerifyHtml: `Đếm trực tiếp từ <code>1</code> đến <code>100</code>: <code>16</code> bội của <code>5</code> không chia hết cho <code>25</code> góp <code>16</code> thừa số, cộng <code>4</code> bội của <code>25</code> góp <code>4 × 2 = 8</code>, tổng <code>16 + 8 = 24</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích từ gốc bản chất chữ số <code>0</code> tận cùng và tìm thừa số quyết định):</b> Một số tự nhiên kết thúc bằng đúng <code>k</code> chữ số <code>0</code> liên tiếp khi và chỉ khi nó chia hết cho <code>10<sup>k</sup> = (2 × 5)<sup>k</sup> = 2<sup>k</sup> × 5<sup>k</sup></code> nhưng không chia hết cho <code>10<sup>k + 1</sup></code>. Nghĩa là cứ ghép được một cặp thừa số nguyên tố <code>(2, 5)</code> trong phân tích tiêu chuẩn của <code>100! = 1 × 2 × 3 × ··· × 100</code> thì tạo ra đúng một chữ số <code>0</code> ở tận cùng bên phải:</p>
      <ul>
        <li><b>Đếm ước lượng thừa số <code>2</code>:</b> Từ <code>1</code> đến <code>100</code> có tới <code>50</code> số chẵn (riêng tầng đầu đã góp ít nhất <code>50</code> thừa số <code>2</code>, còn tổng thực tế lên tới <code>50 + 25 + 12 + 6 + 3 + 1 = 97</code> thừa số <code>2</code>).</li>
        <li><b>Đếm thừa số <code>5</code>:</b> Cứ cách <code>5</code> số liên tiếp mới xuất hiện <code>1</code> bội của <code>5</code>, nên số lượng thừa số nguyên tố <code>5</code> ít hơn rất nhiều so với thừa số <code>2</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thừa số nguyên tố <code>5</code> là "nút thắt cổ chai" quyết định số cặp <code>2 × 5</code>; số chữ số <code>0</code> tận cùng của <code>100!</code> đúng bằng số mũ <code>v<sub>5</sub>(100!)</code>.</p>
      <p><b>Bước 2 (Thiết lập Công thức đếm phân tầng Legendre không trùng, không sót):</b> Thay vì phân tích từng số một rồi cộng thủ công (rất dễ quên rằng <code>25, 50, 75, 100</code> chứa tới hai thừa số <code>5</code>!), nhà toán học Adrien-Marie Legendre gom các thừa số <code>5</code> theo từng tầng lũy thừa <code>5<sup>1</sup>, 5<sup>2</sup>, 5<sup>3</sup>, ...</code> (ký hiệu <code>⌊x⌋</code> là phần nguyên — số nguyên lớn nhất không vượt quá <code>x</code>):</p>
      <div class="math-block">v<sub>5</sub>(100!) = ⌊${frac('100', '5')}⌋ + ⌊${frac('100', '25')}⌋ + ⌊${frac('100', '125')}⌋ = 20 + 4 + 0 = 24</div>
      <p>✅ <b>Chốt Bước 2:</b> Áp dụng Công thức Legendre cho <code>n = 100</code> và số nguyên tố <code>p = 5</code> thu được <code>v<sub>5</sub>(100!) = 24</code>.</p>
      <p><b>Bước 3 (Lý giải cặn kẽ từng tầng thu gom để hiểu vì sao không hề đếm trùng):</b> Hãy hình dung mỗi số từ <code>1</code> đến <code>100</code> cầm trên tay các đồng xu mang nhãn "thừa số <code>5</code>", và ta đi thu từng lượt mỗi người tối đa <code>1</code> đồng xu:</p>
      <ul>
        <li><b>Lượt 1 (Tầng bội của <code>5<sup>1</sup> = 5</code>):</b> Gồm dãy <code>5, 10, 15, 20, 25, ..., 95, 100</code>. Số lượng phần tử là <code>100 ÷ 5 = 20</code> số. Ở lượt này, tất cả <code>20</code> số (kể cả <code>25, 50, 75, 100</code>) mỗi số chỉ nộp ra <b>đồng xu số <code>5</code> thứ nhất</b> ⇒ thu được đúng <code>20</code> thừa số <code>5</code>.</li>
        <li><b>Lượt 2 (Tầng bội của <code>5<sup>2</sup> = 25</code>):</b> Những số chỉ có một thừa số <code>5</code> như <code>5, 10, 15, 20</code> đã hết sạch xu nên dừng lại; chỉ còn <code>100 ÷ 25 = 4</code> số là <code>25 = 5<sup>2</sup></code>, <code>50 = 2 × 5<sup>2</sup></code>, <code>75 = 3 × 5<sup>2</sup></code>, <code>100 = 4 × 5<sup>2</sup></code> vẫn còn giữ <b>đồng xu số <code>5</code> thứ hai</b>. Mỗi số nộp nốt <code>1</code> đồng xu thứ hai đó ⇒ thu thêm đúng <code>4</code> thừa số <code>5</code>!</li>
        <li><b>Lượt 3 (Tầng bội của <code>5<sup>3</sup> = 125</code>):</b> Vì <code>125 &gt; 100</code> nên trong đoạn từ <code>1</code> đến <code>100</code> không có số nào chứa đồng xu số <code>5</code> thứ ba (<code>⌊100 ÷ 125⌋ = 0</code>), thuật toán kết thúc.</li>
        <li><b>Ghép thành lũy thừa của <code>10</code>:</b> Ta có <code>v<sub>5</sub>(100!) = 20 + 4 = 24</code> và <code>v<sub>2</sub>(100!) = 97</code>, nên <code>100! = 2<sup>97</sup> × 5<sup>24</sup> × M = 10<sup>24</sup> × (2<sup>73</sup> × M)</code> với <code>M</code> lẻ và không chia hết cho <code>5</code> (do đó <code>2<sup>73</sup> × M</code> tận cùng khác <code>0</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tích <code>100!</code> chứa đúng nhân tử <code>10<sup>24</sup></code> nên có chính xác <code>24</code> chữ số <code>0</code> liên tiếp ở tận cùng.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên giai thừa nhỏ biết trước giá trị là <code>10! = 3628800</code> (có <code>2</code> chữ số <code>0</code> cuối, khớp <code>⌊10 ÷ 5⌋ = 2</code>) và <code>25!</code> (có <code>⌊25 ÷ 5⌋ + ⌊25 ÷ 25⌋ = 5 + 1 = 6</code> chữ số <code>0</code> cuối). Đếm phân loại độc lập trên <code>100!</code>: <code>16</code> số chia hết cho <code>5</code> nhưng không chia hết cho <code>25</code> góp <code>16 × 1 = 16</code>, cộng <code>4</code> số chia hết cho <code>25</code> góp <code>4 × 2 = 8</code>, tổng <code>16 + 8 = 24</code> khớp 100%! Vậy <code>100!</code> có tất cả <b>24</b> chữ số <code>0</code> tận cùng.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biểu diễn <code>n</code> trong hệ đếm cơ số <code>5</code> và Đẳng thức tổng chữ số Legendre):</b> Ngoài cách cộng từng thương nguyên, Legendre còn chứng minh một đẳng thức tuyệt đẹp liên hệ trực tiếp số mũ <code>v<sub>p</sub>(n!)</code> với tổng các chữ số <code>S<sub>p</sub>(n)</code> khi viết <code>n</code> trong hệ cơ số <code>p</code>. Thật vậy, mỗi lũy thừa đơn lẻ <code>5<sup>k</sup></code> đóng góp vào tổng các tầng đúng một cấp số nhân <code>5<sup>k − 1</sup> + 5<sup>k − 2</sup> + ··· + 1 = (5<sup>k</sup> − 1) ÷ (5 − 1) = (5<sup>k</sup> − 1) ÷ 4</code>. Khi khai triển <code>n = c<sub>m</sub>5<sup>m</sup> + ··· + c<sub>1</sub>5<sup>1</sup> + c<sub>0</sub></code> thì tổng đóng góp rút gọn thành:</p>
      <div class="math-block">v<sub>5</sub>(n!) = ${frac('n − S<sub>5</sub>(n)', '5 − 1')} = ${frac('n − S<sub>5</sub>(n)', '4')}</div>
      <p><b>Bước 2 (Đổi <code>100</code> sang hệ cơ số <code>5</code> và thay số từng dòng):</b> Ta chia liên tiếp <code>100</code> cho <code>5</code> để tìm các chữ số trong hệ cơ số <code>5</code>:</p>
      <ul>
        <li><code>100 ÷ 5 = 20</code> dư <code>0</code> (chữ số hàng đơn vị <code>c<sub>0</sub> = 0</code>).</li>
        <li><code>20 ÷ 5 = 4</code> dư <code>0</code> (chữ số hàng năm <code>c<sub>1</sub> = 0</code>).</li>
        <li><code>4 ÷ 5 = 0</code> dư <code>4</code> (chữ số hàng hai mươi lăm <code>c<sub>2</sub> = 4</code>), tức <code>100 = 4 × 5<sup>2</sup> + 0 × 5<sup>1</sup> + 0 × 5<sup>0</sup> = 400<sub>(5)</sub></code>.</li>
        <li>Tổng các chữ số trong hệ cơ số <code>5</code> là <code>S<sub>5</sub>(100) = 4 + 0 + 0 = 4</code>. Thay vào công thức ở Bước 1: <code>v<sub>5</sub>(100!) = (100 − 4) ÷ 4 = 96 ÷ 4 = 24</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử kiểm tra nhanh công thức hệ cơ số <code>5</code> này với <code>n = 25 = 100<sub>(5)</sub></code> (có <code>S<sub>5</sub>(25) = 1</code>): <code>v<sub>5</sub>(25!) = (25 − 1) ÷ 4 = 6</code> (khớp <code>5 + 1 = 6</code>!). Với <code>n = 100</code>, công thức cho kết quả <code>96 ÷ 4 = 24</code>, đối chiếu trùng khít 100% với đáp số <b>24</b> chữ số <code>0</code> tận cùng của Cách 1.</p>
    `
  });

  /* [315-1] L8 • CĐ 02 — Thuật Toán Euclid & IMO 1959 Câu 1 */
  upgradeDetailedV26('315-1', {
    finalAnswerHtml: `Đáp số chính thức: <code>ƯCLN(21n + 4, 14n + 3)</code> bằng <b>1</b> với mọi số tự nhiên <code>n</code> (kể cả tại <code>n = 2026</code>). Nhờ đẳng thức Bézout khử <code>n</code> là <code>3(14n + 3) − 2(21n + 4) = 1</code>, mọi ước chung nguyên dương đều là ước của <code>1</code>.`,
    answerCalcHtml: `Đặt <code>d = ƯCLN(21n + 4, 14n + 3)</code>; từ hai phép chia hết suy ra hiệu <code>3(14n + 3) − 2(21n + 4) = 42n + 9 − 42n − 8 = 1 ⋮ d ⇒ d = 1</code>.`,
    answerVerifyHtml: `Thay <code>n = 2026</code> vào đề gốc được <code>A = 42550</code> và <code>B = 28367</code>; kiểm tra trực tiếp <code>3 × 28367 − 2 × 42550 = 85101 − 85100 = 1</code> nên ước chung lớn nhất bằng <b>1</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích từ gốc tính chất tổ hợp tuyến tính của ước chung và cách chọn hệ số khử <code>n</code>):</b> Đây là Bài toán số 1 mở màn lịch sử Kỳ thi Olympic Toán Quốc tế lần thứ nhất (IMO 1959). Thử nhanh vài giá trị nhỏ: với <code>n = 0</code> có <code>ƯCLN(4, 3) = 1</code>; với <code>n = 1</code> có <code>ƯCLN(25, 17) = 1</code>; với <code>n = 2</code> có <code>ƯCLN(46, 31) = 1</code>. Để chứng minh chặt chẽ cho <code>n = 2026</code> và mọi <code>n ∈ ℕ</code>, ta gọi <code>d = ƯCLN(21n + 4, 14n + 3)</code> (với <code>d</code> nguyên dương, <code>d ≥ 1</code>):</p>
      <ul>
        <li><b>Nguyên lý chia hết nền tảng:</b> Nếu hai số nguyên <code>A</code> và <code>B</code> cùng chia hết cho <code>d</code>, thì với mọi số nguyên <code>x, y</code>, các bội <code>xA</code> và <code>yB</code> cũng chia hết cho <code>d</code>, kéo theo hiệu <code>yB − xA</code> bắt buộc phải chia hết cho <code>d</code>.</li>
        <li><b>Vì sao chọn nhân với <code>2</code> và <code>3</code>?</b> Hệ số đi kèm biến <code>n</code> ở hai biểu thức là <code>21 = 3 × 7</code> và <code>14 = 2 × 7</code>. Bội chung nhỏ nhất của hai hệ số này là <code>BCNN(21, 14) = 2 × 3 × 7 = 42</code>. Để đưa cả hai hạng tử chứa <code>n</code> lên cùng <code>42n</code> rồi trừ triệt tiêu sạch chữ <code>n</code>, ta nhân <code>(21n + 4)</code> với <code>42 ÷ 21 = 2</code> và nhân <code>(14n + 3)</code> với <code>42 ÷ 14 = 3</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Cặp hệ số khử biến <code>n</code> tối ưu là nhân biểu thức thứ hai với <code>3</code> rồi trừ đi <code>2</code> lần biểu thức thứ nhất.</p>
      <p><b>Bước 2 (Thiết lập đẳng thức Bézout trung tâm khử hoàn toàn biến số <code>n</code>):</b> Ta thực hiện phép nhân phân phối và trừ hai đa thức bậc nhất từng hạng tử một:</p>
      <div class="math-block">3(14n + 3) − 2(21n + 4) = (42n + 9) − (42n + 8) = (42n − 42n) + (9 − 8) = 1</div>
      <p>✅ <b>Chốt Bước 2:</b> Hiệu tuyến tính <code>3B − 2A</code> luôn nhận giá trị hằng số bằng <code>1</code>, hoàn toàn độc lập với giá trị của <code>n</code>.</p>
      <p><b>Bước 3 (Trình bày chuỗi suy luận chia hết chặt chẽ từng dòng để khóa cứng <code>d = 1</code>):</b> Từ định nghĩa <code>d = ƯCLN(21n + 4, 14n + 3)</code>, ta suy diễn tuần tự:</p>
      <ul>
        <li>Vì <code>d</code> là ước chung của <code>A = 21n + 4</code> và <code>B = 14n + 3</code> nên <code>(21n + 4) ⋮ d</code> và <code>(14n + 3) ⋮ d</code>.</li>
        <li>Từ <code>(14n + 3) ⋮ d</code>, nhân với số nguyên <code>3</code> suy ra <code>3(14n + 3) = 42n + 9 ⋮ d</code>.</li>
        <li>Từ <code>(21n + 4) ⋮ d</code>, nhân với số nguyên <code>2</code> suy ra <code>2(21n + 4) = 42n + 8 ⋮ d</code>.</li>
        <li>Trừ hai bội cùng chia hết cho <code>d</code>: suy ra <code>(42n + 9) − (42n + 8) = 1 ⋮ d</code>.</li>
        <li>Trong tập hợp các số nguyên dương <code>{1, 2, 3, ...}</code>, số <code>1</code> chỉ chia hết cho duy nhất chính nó là <code>1</code>. Do <code>d ≥ 1</code> và <code>1 ⋮ d</code> nên bắt buộc <code>d = 1</code> (tức hai số nguyên tố cùng nhau và phân số ${frac('21n + 4', '14n + 3')} luôn tối giản với mọi <code>n ∈ ℕ</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ước chung lớn nhất <code>d = ƯCLN(21n + 4, 14n + 3)</code> bằng <code>1</code> với mọi số tự nhiên <code>n</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp số liệu cụ thể <code>n = 2026</code> của đề bài vào hai biểu thức: <code>A = 21 × 2026 + 4 = 42546 + 4 = 42550</code> và <code>B = 14 × 2026 + 3 = 28364 + 3 = 28367</code>. Chạy thuật toán chia Euclid trực tiếp trên hai số này: <code>42550 = 1 × 28367 + 14183</code>; tiếp tục <code>28367 = 2 × 14183 + 1</code>; cuối cùng <code>14183 = 14183 × 1 + 0</code>, số dư khác <code>0</code> cuối cùng đúng bằng <code>1</code>! Vậy <code>ƯCLN(21n + 4, 14n + 3)</code> bằng <b>1</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Thuật toán Euclid trừ liên tiếp bảo toàn dấu bằng hai chiều không cần đoán hệ số):</b> Thay vì phải nghĩ trước xem nhân chéo với số mấy, ta áp dụng trực tiếp định lý nền tảng của Thuật toán Euclid: với mọi cặp số nguyên <code>(X, Y)</code> và mọi thương nguyên <code>q</code>, tập hợp các ước chung của <code>(X, Y)</code> trùng khít với tập ước chung của <code>(Y, X − qY)</code>, nghĩa là <code>ƯCLN(X, Y) = ƯCLN(Y, X − qY)</code>.</p>
      <p><b>Bước 2 (Hạ bậc hệ số của <code>n</code> từng nấc từ <code>21n</code> và <code>14n</code> về <code>0</code>):</b> Ta cứ lấy biểu thức có hệ số đi kèm <code>n</code> lớn hơn chia có dư cho biểu thức có hệ số nhỏ hơn:</p>
      <ul>
        <li><b>Nấc giảm thứ nhất:</b> Lấy <code>(21n + 4) − 1 × (14n + 3) = (21n − 14n) + (4 − 3) = 7n + 1</code>. Nhờ đó cặp <code>(21n + 4, 14n + 3)</code> hạ xuống cặp nhỏ hơn <code>(14n + 3, 7n + 1)</code>.</li>
        <li><b>Nấc giảm thứ hai:</b> Quan sát thấy <code>14n</code> gấp đúng <code>2</code> lần <code>7n</code>, ta lấy <code>(14n + 3) − 2 × (7n + 1) = (14n + 3) − (14n + 2) = 1</code>!</li>
      </ul>
      <div class="math-block">ƯCLN(21n + 4, 14n + 3) = ƯCLN(14n + 3, 7n + 1) = ƯCLN(7n + 1, 1) = 1</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì mọi số nguyên dương <code>7n + 1</code> và số <code>1</code> chỉ có ước chung dương duy nhất là <code>1</code>, chuỗi dấu bằng hai chiều ở Bước 2 khẳng định trực tiếp kết quả không cần giả sử <code>d</code> trung gian. Thử tại <code>n = 10</code>: <code>ƯCLN(214, 143) = ƯCLN(143, 71) = ƯCLN(71, 1) = 1</code>, khớp tuyệt đối đáp số <b>1</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Khai triển Phân số liên tục Continued Fraction của phân số đề bài):</b> Một góc nhìn số học rất đẹp khác là biến đổi trực tiếp phân số ${frac('21n + 4', '14n + 3')} thành dạng <b>liên phân số</b> bằng cách tách phần nguyên và lật nghịch đảo phần phân số dư liên tiếp (với <code>n ≥ 0</code> thì mọi mẫu số trung gian như <code>14n + 3 ≥ 3</code> và <code>7n + 1 ≥ 1</code> đều nguyên dương khác <code>0</code>):</p>
      <div class="math-block">${frac('21n + 4', '14n + 3')} = 1 + ${frac('7n + 1', '14n + 3')} = 1 + ${frac('1', '2 + ' + frac('1', '7n + 1'))}</div>
      <p><b>Bước 2 (Chứng minh tính tối giản từ tầng sâu nhất ngược ra ngoài):</b> Ta kiểm tra tính tối giản (tức <code>ƯCLN(tử, mẫu) = 1</code>) đi từ phân số trong cùng ra phân số gốc dựa trên bổ đề: nếu phân số ${frac('p', 'q')} tối giản thì cả phân số nghịch đảo ${frac('q', 'p')} lẫn phân số cộng nguyên <code>k + </code>${frac('p', 'q')} = ${frac('kq + p', 'q')} đều tối giản!</p>
      <ul>
        <li><b>Tầng trong cùng:</b> Phân số ${frac('1', '7n + 1')} có tử số bằng <code>1</code> nên hiển nhiên tối giản: <code>ƯCLN(1, 7n + 1) = 1</code>.</li>
        <li><b>Tầng giữa:</b> Cộng số nguyên <code>2</code> được <code>2 + </code>${frac('1', '7n + 1')} = ${frac('14n + 3', '7n + 1')} tối giản; lấy nghịch đảo thành ${frac('7n + 1', '14n + 3')} vẫn tối giản.</li>
        <li><b>Tầng ngoài cùng:</b> Cộng thêm <code>1</code> được <code>1 + </code>${frac('7n + 1', '14n + 3')} = ${frac('21n + 4', '14n + 3')} chắc chắn là phân số tối giản!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì hai số nguyên dương <code>21n + 4</code> và <code>14n + 3</code> tạo thành một phân số luôn tối giản với mọi <code>n ∈ ℕ</code>, ước chung lớn nhất của tử số và mẫu số bắt buộc phải bằng <b>1</b>, khớp 100% với hai phương pháp trên.</p>
    `
  });

  /* [315-2] L8 • CĐ 02 — Đề 2 (JJMO Nhật Bản & Toán Học Tuổi Trẻ): Giá Trị Lớn Nhất Của ƯCLN(n² + 4, (n + 1)² + 4) Khi n Thay Đổi */
  upgradeDetailedV26('315-2', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị lớn nhất của <code>d<sub>n</sub></code> là <b>17</b>. Sau hai tầng khử Euclid ta thu được hằng thức <code>4(n<sup>2</sup> + 4) − (2n − 1)(2n + 1) = 17 ⋮ d<sub>n</sub></code> nên <code>d<sub>n</sub> ≤ 17</code>, và dấu bằng đạt được ngay tại <code>n = 8</code>.`,
    answerCalcHtml: `Ta có <code>d = ƯCLN(n<sup>2</sup> + 4, 2n + 1)</code>; do <code>4(n<sup>2</sup> + 4) − (4n<sup>2</sup> − 1) = 17 ⋮ d</code> nên <code>d ≤ 17</code>, đạt <b>17</b> khi <code>n = 8</code>.`,
    answerVerifyHtml: `Thay <code>n = 8</code> vào dãy gốc được <code>68 = 4 × 17</code> và <code>85 = 5 × 17</code>; vì <code>ƯCLN(4, 5) = 1</code> nên <code>ƯCLN(68, 85) = 17</code> khớp tuyệt đối giá trị lớn nhất.`,
    solutionHtml: `
      <p><b>Bước 1 (Tầng khử thứ nhất — Hạ bậc từ đa thức bậc hai <code>n<sup>2</sup></code> xuống đa thức bậc nhất <code>2n + 1</code>):</b> Khác với bài IMO 1959 khi kết quả luôn cố định bằng <code>1</code>, ở bài toán JJMO Nhật Bản này giá trị <code>d<sub>n</sub> = ƯCLN(n<sup>2</sup> + 4, (n + 1)<sup>2</sup> + 4)</code> thay đổi tùy theo <code>n</code> (ví dụ <code>n = 1</code> cho <code>ƯCLN(5, 8) = 1</code>, <code>n = 2</code> cho <code>ƯCLN(8, 13) = 1</code>, ...). Để tìm chặn trên tuyệt đối của <code>d<sub>n</sub></code>, trước tiên ta khử hạng tử bậc cao nhất <code>n<sup>2</sup></code>:</p>
      <ul>
        <li>Khai triển hằng đẳng thức bình phương một tổng cho số hạng kế tiếp: <code>(n + 1)<sup>2</sup> + 4 = (n<sup>2</sup> + 2n + 1) + 4 = n<sup>2</sup> + 2n + 5</code>.</li>
        <li>Lấy số hạng thứ hai trừ đi số hạng thứ nhất: <code>(n<sup>2</sup> + 2n + 5) − (n<sup>2</sup> + 4) = 2n + 1</code>.</li>
        <li>Áp dụng tính chất bảo toàn hai chiều của Euclid <code>ƯCLN(A, B) = ƯCLN(A, B − A)</code>, ta có đẳng thức chính xác: <code>d<sub>n</sub> = ƯCLN(n<sup>2</sup> + 4, 2n + 1)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với mọi số nguyên dương <code>n</code>, ước chung lớn nhất cần tìm rút gọn về <code>d<sub>n</sub> = ƯCLN(n<sup>2</sup> + 4, 2n + 1)</code>.</p>
      <p><b>Bước 2 (Tầng khử thứ hai — Triệt tiêu hoàn toàn biến <code>n</code> để lộ ra hằng số chặn trên <code>17</code>):</b> Lúc này <code>d<sub>n</sub></code> vừa là ước của <code>n<sup>2</sup> + 4</code> vừa là ước của biểu thức bậc nhất <code>2n + 1</code>. Làm sao dùng <code>2n + 1</code> để khử được <code>n<sup>2</sup></code> mà không bị lẻ phân số? Bí quyết nằm ở hệ số <code>2</code> trước <code>n</code>:</p>
      <ul>
        <li>Nếu nhân <code>n<sup>2</sup> + 4</code> với <code>2<sup>2</sup> = 4</code>, ta tạo ra <code>4(n<sup>2</sup> + 4) = 4n<sup>2</sup> + 16 = (2n)<sup>2</sup> + 16</code>.</li>
        <li>Mặt khác, theo hằng đẳng thức hiệu hai bình phương Lớp 8, tích <code>(2n − 1)(2n + 1) = (2n)<sup>2</sup> − 1<sup>2</sup> = 4n<sup>2</sup> − 1</code> luôn là một bội nguyên của <code>(2n + 1)</code> nên chắc chắn chia hết cho <code>d<sub>n</sub></code>!</li>
        <li>Trừ hai biểu thức cùng chia hết cho <code>d<sub>n</sub></code> này cho nhau để khử sạch <code>4n<sup>2</sup></code>:</li>
      </ul>
      <div class="math-block">4(n<sup>2</sup> + 4) − (2n − 1)(2n + 1) = (4n<sup>2</sup> + 16) − (4n<sup>2</sup> − 1) = 17 &nbsp;⋮&nbsp; d<sub>n</sub></div>
      <p>✅ <b>Chốt Bước 2:</b> Với mọi <code>n ∈ ℕ<sup>*</sup></code>, số <code>17</code> luôn chia hết cho <code>d<sub>n</sub></code>; vì <code>17</code> là số nguyên tố nên <code>d<sub>n</sub> ∈ {1, 17}</code>, suy ra bất đẳng thức chặn trên <code>d<sub>n</sub> ≤ 17</code>.</p>
      <p><b>Bước 3 (Chỉ ra giá trị nguyên dương <code>n</code> cụ thể để đạt dấu bằng <code>d<sub>n</sub> = 17</code>):</b> Trong các bài toán cực trị số học, chứng minh <code>d<sub>n</sub> ≤ 17</code> mới chỉ được nửa số điểm; ta bắt buộc phải chỉ ra ít nhất một số nguyên dương <code>n</code> khiến <code>d<sub>n</sub> = 17</code> thật sự xảy ra! Nhìn vào <code>d<sub>n</sub> = ƯCLN(n<sup>2</sup> + 4, 2n + 1)</code>, muốn <code>d<sub>n</sub> = 17</code> thì điều kiện cần và đủ là cả <code>2n + 1</code> và <code>n<sup>2</sup> + 4</code> cùng chia hết cho <code>17</code>:</p>
      <ul>
        <li>Xét điều kiện <code>2n + 1 ⋮ 17</code>: vì <code>2n + 1</code> là số lẻ ≥ <code>3</code>, bội dương lẻ nhỏ nhất của <code>17</code> chính là <code>17 × 1 = 17</code>.</li>
        <li>Giải phương trình <code>2n + 1 = 17 ⇔ 2n = 16 ⇔ n = 8</code> (thỏa mãn <code>n</code> là số nguyên dương!).</li>
        <li>Kiểm tra biểu thức còn lại tại <code>n = 8</code>: từ đẳng thức Bước 2 ta có <code>4(8<sup>2</sup> + 4) = 17 + 15 × 17 = 16 × 17 = 272</code>, hay tính trực tiếp <code>8<sup>2</sup> + 4 = 64 + 4 = 68 = 4 × 17 ⋮ 17</code>! (Tổng quát mọi <code>n = 17k + 8</code> với <code>k ∈ ℕ</code> đều cho <code>d<sub>n</sub> = 17</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Dấu bằng <code>d<sub>n</sub> = 17</code> hoàn toàn khả thi và đạt được lần đầu tiên tại <code>n = 8</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>n = 8</code> trực tiếp vào hai số hạng liên tiếp của dãy ban đầu: <code>a<sub>8</sub> = 8<sup>2</sup> + 4 = 68</code> và <code>a<sub>9</sub> = (8 + 1)<sup>2</sup> + 4 = 9<sup>2</sup> + 4 = 85</code>. Phân tích ra thừa số: <code>68 = 4 × 17</code> và <code>85 = 5 × 17</code>; vì <code>ƯCLN(4, 5) = 1</code> nên <code>d<sub>8</sub> = ƯCLN(68, 85) = 17</code> (thử thêm nhánh kế tiếp <code>n = 25</code>: <code>ƯCLN(629, 680) = ƯCLN(37 × 17, 40 × 17) = 17</code>, khớp 100%!). Vậy giá trị lớn nhất có thể của <code>d<sub>n</sub></code> bằng <b>17</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Đồng dư rút thế <code>2n ≡ −1 (mod d)</code> tự động tìm ra hằng số <code>17</code>):</b> Nếu học sinh chưa quen nhìn ra ngay hằng đẳng thức <code>(2n − 1)(2n + 1)</code>, ta có thể dùng phép thế đồng dư cực kỳ tự nhiên. Gọi <code>d = d<sub>n</sub></code>; từ hiệu hai số hạng <code>[(n + 1)<sup>2</sup> + 4] − (n<sup>2</sup> + 4) = 2n + 1</code>, ta biết cả hai biểu thức <code>2n + 1</code> và <code>n<sup>2</sup> + 4</code> khi chia cho <code>d</code> đều có số dư bằng <code>0</code>:</p>
      <ul>
        <li>Từ <code>2n + 1 ≡ 0 (mod d)</code>, chuyển <code>+1</code> sang vế phải được <code>2n ≡ −1 (mod d)</code>.</li>
        <li>Bình phương cả hai vế của đồng dư thức trên để tạo ra bậc hai của <code>n</code>: <code>(2n)<sup>2</sup> ≡ (−1)<sup>2</sup> ⇔ 4n<sup>2</sup> ≡ 1 (mod d)</code>.</li>
      </ul>
      <p><b>Bước 2 (Nhân <code>4</code> vào đồng dư thức còn lại và thế <code>4n<sup>2</sup> ≡ 1</code>):</b> Xuất phát từ điều kiện thứ hai <code>n<sup>2</sup> + 4 ≡ 0 (mod d)</code>, ta nhân cả hai vế với <code>4</code> để xuất hiện cụm <code>4n<sup>2</sup></code> vừa tính ở Bước 1:</p>
      <div class="math-block">n<sup>2</sup> + 4 ≡ 0 (mod d) &nbsp;⇒&nbsp; 4n<sup>2</sup> + 16 ≡ 0 (mod d) &nbsp;⇒&nbsp; 1 + 16 = 17 ≡ 0 (mod d)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đồng dư thức <code>17 ≡ 0 (mod d)</code> chứng tỏ <code>17</code> chia hết cho <code>d</code>, nên <code>d ∈ {1, 17}</code>. Ngược lại, vì <code>ƯCLN(4, 17) = 1</code> nên phép nhân với <code>4</code> là tương đương hai chiều khi <code>d = 17</code>: mọi số nguyên dương <code>n</code> thỏa mãn <code>2n ≡ −1 ≡ 16 (mod 17) ⇔ n ≡ 8 (mod 17)</code> (nhỏ nhất là <code>n = 8</code>, cho <code>68</code> và <code>85</code>) đều làm cả hai số hạng chia hết cho <code>17</code>. Đối chiếu với Cách 1 khẳng định giá trị cực đại bằng <b>17</b>.</p>
    `
  });

  /* [315-3] L8 • CĐ 02 — Đề 3 (OMJ Ba Lan & AMC 10/AIME): Định Lý Vàng ƯCLN Của Hai Số Dạng Mersenne ƯCLN(2³⁰ − 1, 2¹⁸ − 1) */
  upgradeDetailedV26('315-3', {
    finalAnswerHtml: `Đáp số chính thức: <code>ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1)</code> bằng <b>63</b>. Áp dụng định lý Euclid hạ số mũ trên dãy Mersenne ta được <code>ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1) = 2<sup>ƯCLN(30, 18)</sup> − 1 = 2<sup>6</sup> − 1 = 64 − 1 = 63</code>.`,
    answerCalcHtml: `Hạ mũ Euclid: <code>ƯCLN(30, 18) = ƯCLN(18, 12) = ƯCLN(12, 6) = 6</code>, suy ra <code>ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1) = 2<sup>6</sup> − 1 = 64 − 1 = 63</code>.`,
    answerVerifyHtml: `Chia hai số gốc <code>A = 1073741823</code> và <code>B = 262143</code> cho <code>63</code> được <code>17043521</code> và <code>4161</code>; kiểm tra <code>17043521 = 4161 × 4096 + 65</code> và <code>4161 = 65 × 64 + 1</code> nên hai thương nguyên tố cùng nhau.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Hạ bậc số mũ Euclid cho các số dạng <code>2<sup>k</sup> − 1</code>):</b> Hai số <code>A = 2<sup>30</sup> − 1 = 1073741823</code> và <code>B = 2<sup>18</sup> − 1 = 262143</code> quá lớn nếu phân tích ra thừa số nguyên tố thủ công. Tuy nhiên, nếu viết chúng trong hệ nhị phân thì <code>A</code> gồm <code>30</code> chữ số <code>1</code> liên tiếp và <code>B</code> gồm <code>18</code> chữ số <code>1</code> liên tiếp! Để thực hiện phép chia Euclid giữa hai số dạng <code>2<sup>a</sup> − 1</code> và <code>2<sup>b</sup> − 1</code> (với <code>a &gt; b ≥ 1</code>), ta tách số lớn theo bội <code>2<sup>a − b</sup></code> của số nhỏ:</p>
      <ul>
        <li>Nhân lượng nguyên dương <code>2<sup>a − b</sup></code> vào <code>(2<sup>b</sup> − 1)</code>: <code>2<sup>a − b</sup>(2<sup>b</sup> − 1) = 2<sup>(a − b) + b</sup> − 2<sup>a − b</sup> = 2<sup>a</sup> − 2<sup>a − b</sup></code>.</li>
        <li>Để vế phải biến thành đúng <code>2<sup>a</sup> − 1</code>, ta cộng bù thêm <code>(2<sup>a − b</sup> − 1)</code>: <code>2<sup>a</sup> − 1 = 2<sup>a − b</sup>(2<sup>b</sup> − 1) + (2<sup>a − b</sup> − 1)</code>.</li>
        <li>Áp dụng tính chất Euclid <code>ƯCLN(X, Y) = ƯCLN(Y, X − QY)</code> với thương nguyên <code>Q = 2<sup>a − b</sup></code>, ta thu được quy tắc vàng: <code>ƯCLN(2<sup>a</sup> − 1, 2<sup>b</sup> − 1) = ƯCLN(2<sup>b</sup> − 1, 2<sup>a − b</sup> − 1)</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Phép trừ Euclid trên hai số khổng lồ <code>(2<sup>a</sup> − 1, 2<sup>b</sup> − 1)</code> tương đương chính xác với phép trừ Euclid ngay trên hai số mũ <code>(a, b)</code>.</p>
      <p><b>Bước 2 (Thực hiện dây chuyền hạ số mũ từ cặp <code>(30, 18)</code> xuống số mũ cuối cùng <code>6</code>):</b> Ta áp dụng liên tiếp quy tắc vừa chứng minh ở Bước 1 qua từng nấc trừ mũ:</p>
      <div class="math-block">ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1) = ƯCLN(2<sup>18</sup> − 1, 2<sup>12</sup> − 1) = ƯCLN(2<sup>12</sup> − 1, 2<sup>6</sup> − 1) = 2<sup>6</sup> − 1 = 63</div>
      <p>✅ <b>Chốt Bước 2:</b> Toàn bộ bài toán trên số hàng tỷ đã thu gọn về lũy thừa bậc <code>6</code> cực nhỏ là <code>2<sup>6</sup> − 1</code>.</p>
      <p><b>Bước 3 (Giải trình tường minh từng nấc biến đổi đại số không nhảy bước):</b> Ta viết rõ phép tách ở từng dấu bằng trong Bước 2 để kiểm tra sự chặt chẽ tuyệt đối:</p>
      <ul>
        <li><b>Nấc 1 (Từ cặp mũ <code>30, 18</code> xuống <code>18, 12</code>):</b> Vì <code>30 − 18 = 12</code>, ta có đẳng thức <code>2<sup>30</sup> − 1 = 2<sup>12</sup>(2<sup>18</sup> − 1) + (2<sup>12</sup> − 1)</code>, suy ra <code>ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1) = ƯCLN(2<sup>18</sup> − 1, 2<sup>12</sup> − 1)</code>.</li>
        <li><b>Nấc 2 (Từ cặp mũ <code>18, 12</code> xuống <code>12, 6</code>):</b> Vì <code>18 − 12 = 6</code>, ta có đẳng thức <code>2<sup>18</sup> − 1 = 2<sup>6</sup>(2<sup>12</sup> − 1) + (2<sup>6</sup> − 1)</code>, suy ra <code>ƯCLN(2<sup>18</sup> − 1, 2<sup>12</sup> − 1) = ƯCLN(2<sup>12</sup> − 1, 2<sup>6</sup> − 1)</code>.</li>
        <li><b>Nấc 3 (Kiểm tra chia hết ở cặp mũ <code>12, 6</code>):</b> Áp dụng hằng đẳng thức hiệu hai bình phương Lớp 8 với <code>2<sup>12</sup> = (2<sup>6</sup>)<sup>2</sup></code>: ta có <code>2<sup>12</sup> − 1 = (2<sup>6</sup> − 1)(2<sup>6</sup> + 1)</code>, nghĩa là <code>2<sup>12</sup> − 1</code> chia hết hoàn toàn cho số dương <code>2<sup>6</sup> − 1</code>! Khi số lớn chia hết cho số nhỏ thì ƯCLN chính là số nhỏ <code>2<sup>6</sup> − 1</code>.</li>
        <li><b>Tính kết quả số học cuối cùng:</b> <code>2<sup>6</sup> − 1 = 64 − 1 = 63</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị chính xác của <code>ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1)</code> bằng <code>63</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu trực tiếp trên hai số thập phân đề bài đã cho là <code>A = 1073741823</code> và <code>B = 262143</code>: thực hiện phép chia <code>262143 ÷ 63 = 4161</code> (chia hết!) và <code>1073741823 ÷ 63 = 17043521</code> (chia hết!). Kiểm tra hai thương số <code>17043521</code> và <code>4161</code> bằng Euclid: <code>17043521 = 4161 × 4096 + 65</code>, rồi <code>4161 = 65 × 64 + 1</code>, dư <code>1</code> nên <code>ƯCLN(17043521, 4161) = 1</code>! Vậy ước chung lớn nhất cần tìm bằng <b>63</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đặt ẩn phụ Đại số Lớp 8 <code>u = 2<sup>6</sup> = 64</code> để phân tích nhân tử đa thức):</b> Quan sát hai số mũ <code>30 = 6 × 5</code> và <code>18 = 6 × 3</code> có ước chung lớn nhất bằng <code>6</code>, ta đặt ẩn phụ <code>u = 2<sup>6</sup> = 64</code> (khi đó nhân tử chung lộ diện ngay là <code>u − 1 = 64 − 1 = 63</code>). Áp dụng hằng đẳng thức phân tích <code>u<sup>k</sup> − 1</code> ra thừa số:</p>
      <ul>
        <li><code>A = 2<sup>30</sup> − 1 = (2<sup>6</sup>)<sup>5</sup> − 1 = u<sup>5</sup> − 1 = (u − 1)(u<sup>4</sup> + u<sup>3</sup> + u<sup>2</sup> + u + 1) = 63 × M</code>.</li>
        <li><code>B = 2<sup>18</sup> − 1 = (2<sup>6</sup>)<sup>3</sup> − 1 = u<sup>3</sup> − 1 = (u − 1)(u<sup>2</sup> + u + 1) = 63 × N</code>.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh hai đa thức thương <code>M</code> và <code>N</code> nguyên tố cùng nhau bằng 2 phép chia đa thức):</b> Theo tính chất <code>ƯCLN(63M, 63N) = 63 × ƯCLN(M, N)</code>, ta chỉ cần tìm <code>ƯCLN(M, N)</code> với <code>M = u<sup>4</sup> + u<sup>3</sup> + u<sup>2</sup> + u + 1</code> và <code>N = u<sup>2</sup> + u + 1</code>:</p>
      <div class="math-block">M − u<sup>2</sup>N = u + 1 &nbsp;và&nbsp; N − u(u + 1) = (u<sup>2</sup> + u + 1) − (u<sup>2</sup> + u) = 1 &nbsp;⇒&nbsp; ƯCLN(M, N) = 1</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra lại hai bước khử đa thức với <code>u = 64</code>: ở bước đầu <code>M = 64<sup>2</sup> × N + 65 = 4096 × 4161 + 65 = 17043521</code>; ở bước hai <code>N = 64 × 65 + 1 = 4160 + 1 = 4161</code>. Vì số dư cuối bằng <code>1</code> nên <code>ƯCLN(M, N) = 1</code> với mọi số nguyên <code>u</code>, kéo theo <code>ƯCLN(A, B) = 63 × 1 =</code> <b>63</b>, khớp tuyệt đối với Cách 1!</p>
    `
  });

  /* [315-4] L8 • CĐ 02 — Đề 4 (Thử Thách Khó Hơn — Toán Học Tuổi Trẻ & ZIO): Cắt Lát Tham Lam Hình Chữ Nhật Vàng Fibonacci 89 × 55 Thành Bao Nhiêu Hình Vuông? */
  upgradeDetailedV26('315-4', {
    finalAnswerHtml: `Đáp số chính thức: Tấm kính được chia thành <b>10</b> mảnh hình vuông. Dãy phép chia Euclid từ cặp số Fibonacci <code>(89, 55)</code> tạo ra <code>8</code> hình vuông kích thước <code>55, 34, 21, 13, 8, 5, 3, 2</code> cm và kết thúc ở hình chữ nhật <code>2 × 1</code> tách thành <code>2</code> hình vuông cạnh <code>1</code> cm.`,
    answerCalcHtml: `Chạy phép chia Euclid trên <code>(89, 55)</code> thu được <code>8</code> thương đầu đều bằng <code>1</code> và thương cuối <code>2 ÷ 1 = 2</code>; cộng các thương lại: <code>8 × 1 + 2 = 10</code> mảnh hình vuông.`,
    answerVerifyHtml: `Bảo toàn diện tích: tấm kính gốc rộng <code>89 × 55 = 4895</code>, khớp khít tổng diện tích <code>10</code> mảnh vuông <code>3025 + 1156 + 441 + 169 + 64 + 25 + 9 + 4 + 1 + 1 = 4895</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập cầu nối Hình học ⇄ Số học giữa quy tắc cắt kính Tham lam và Phép chia Euclid):</b> Xét một tấm kính hình chữ nhật bất kỳ có chiều dài <code>a</code> và chiều rộng <code>b</code> (<code>a &gt; b &gt; 0</code>). Theo quy tắc cắt tham lam, người thợ liên tục cắt rời ra các hình vuông lớn nhất có cạnh đúng bằng cạnh ngắn <code>b</code>. Thực hiện phép chia có dư <code>a = q × b + r</code> với <code>0 ≤ r &lt; b</code>:</p>
      <ul>
        <li><b>Trường hợp còn dư (<code>r &gt; 0</code>):</b> Dọc theo chiều dài <code>a</code>, người thợ xếp vừa khít và cắt rời được đúng <b><code>q</code> mảnh hình vuông</b> cỡ <code>b × b</code>; phần kính còn thừa lại là một hình chữ nhật nhỏ hơn có kích thước <code>b × r</code> để tiếp tục cắt ở lượt sau.</li>
        <li><b>Trường hợp chia hết ở bước cuối (<code>r = 0</code>, tức <code>a = q × b</code>):</b> Hình chữ nhật <code>(q × b) × b</code> được cắt thành <code>q − 1</code> mảnh rời <code>b × b</code> và mảnh thứ <code>q</code> còn lại cũng chính là hình vuông <code>b × b</code> nên dừng lại — tổng cộng bước cuối sinh ra đúng <b><code>q</code> mảnh hình vuông</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng số mảnh hình vuông thu được khi kết thúc quá trình cắt tấm kính <code>a × b</code> đúng bằng tổng tất cả các thương nguyên <code>q<sub>1</sub> + q<sub>2</sub> + ··· + q<sub>m</sub></code> trong Thuật toán Euclid tìm <code>ƯCLN(a, b)</code>.</p>
      <p><b>Bước 2 (Tổng hợp công thức tổng các thương số trên cặp số Fibonacci liên tiếp <code>89</code> và <code>55</code>):</b> Hai kích thước <code>89</code> và <code>55</code> chính là hai số hạng liên tiếp <code>F<sub>11</sub> = 89</code> và <code>F<sub>10</sub> = 55</code> trong dãy Fibonacci <code>(1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89)</code>, trong đó mỗi số bằng tổng hai số liền trước nên thương mỗi phép chia đều bằng <code>1</code>, trừ phép chia cuối cùng <code>2 ÷ 1 = 2</code>:</p>
      <div class="math-block">Tổng số mảnh = q<sub>1</sub> + q<sub>2</sub> + ··· + q<sub>8</sub> + q<sub>9</sub> = (1 + 1 + 1 + 1 + 1 + 1 + 1 + 1) + 2 = 10 (mảnh)</div>
      <p>✅ <b>Chốt Bước 2:</b> Quá trình cắt trải qua <code>9</code> nấc chia Euclid với tổng các thương bằng <code>8 × 1 + 2 = 10</code> mảnh hình vuông.</p>
      <p><b>Bước 3 (Theo dõi chi tiết từng nhát cắt từ <code>89 × 55</code> xuống <code>1 × 1</code> không bỏ sót mảnh cuối):</b> Để tránh bẫy hay gặp nhất là đếm thiếu mảnh hình vuông dừng lại ở cuối cùng, ta liệt kê rõ cả <code>9</code> bước biến đổi kích thước:</p>
      <ul>
        <li><b>Nấc 1 (Tấm <code>89 × 55</code>):</b> <code>89 = 1 × 55 + 34</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>55 × 55</code>, phần dư là chữ nhật <code>55 × 34</code>.</li>
        <li><b>Nấc 2 (Tấm <code>55 × 34</code>):</b> <code>55 = 1 × 34 + 21</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>34 × 34</code>, phần dư là chữ nhật <code>34 × 21</code>.</li>
        <li><b>Nấc 3 (Tấm <code>34 × 21</code>):</b> <code>34 = 1 × 21 + 13</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>21 × 21</code>, phần dư là chữ nhật <code>21 × 13</code>.</li>
        <li><b>Nấc 4 (Tấm <code>21 × 13</code>):</b> <code>21 = 1 × 13 + 8</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>13 × 13</code>, phần dư là chữ nhật <code>13 × 8</code>.</li>
        <li><b>Nấc 5 (Tấm <code>13 × 8</code>):</b> <code>13 = 1 × 8 + 5</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>8 × 8</code>, phần dư là chữ nhật <code>8 × 5</code>.</li>
        <li><b>Nấc 6 (Tấm <code>8 × 5</code>):</b> <code>8 = 1 × 5 + 3</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>5 × 5</code>, phần dư là chữ nhật <code>5 × 3</code>.</li>
        <li><b>Nấc 7 (Tấm <code>5 × 3</code>):</b> <code>5 = 1 × 3 + 2</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>3 × 3</code>, phần dư là chữ nhật <code>3 × 2</code>.</li>
        <li><b>Nấc 8 (Tấm <code>3 × 2</code>):</b> <code>3 = 1 × 2 + 1</code> ⇒ thu được <b><code>1</code></b> hình vuông <code>2 × 2</code>, phần dư là chữ nhật <code>2 × 1</code>.</li>
        <li><b>Nấc 9 (Tấm cuối <code>2 × 1</code>):</b> <code>2 = 2 × 1 + 0</code> ⇒ cắt rời <code>1</code> mảnh vuông <code>1 × 1</code> thì mảnh còn lại cũng là <code>1</code> mảnh vuông <code>1 × 1</code> nên dừng lại, thu được trọn vẹn <b><code>2</code></b> hình vuông <code>1 × 1</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Danh sách đầy đủ <code>10</code> mảnh hình vuông có cạnh lần lượt là <code>55, 34, 21, 13, 8, 5, 3, 2, 1, 1</code> (cm).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng độc lập bằng định luật <b>Bảo toàn tổng diện tích</b>: diện tích tấm kính ban đầu là <code>89 × 55 = 4895 cm<sup>2</sup></code>. Cộng trực tiếp diện tích của cả <code>10</code> mảnh hình vuông vừa liệt kê: <code>3025 + 1156 + 441 + 169 + 64 + 25 + 9 + 4 + 1 + 1 = 4895 cm<sup>2</sup></code> (khớp chính xác tuyệt đối tới từng xăng-ti-mét vuông; nếu đếm nhầm thành <code>9</code> mảnh sẽ chỉ được <code>4894 cm<sup>2</sup></code>!). Vậy tấm kính được chia thành tất cả <b>10</b> mảnh hình vuông.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Định lý Quy nạp Hình chữ nhật Vàng Fibonacci <code>F<sub>k + 1</sub> × F<sub>k</sub></code>):</b> Ta có thể giải tổng quát cho mọi tấm kính có kích thước là hai số Fibonacci liên tiếp bằng quy nạp từ cỡ nhỏ nhất! Đánh số chuẩn dãy Fibonacci: <code>F<sub>1</sub> = 1, F<sub>2</sub> = 1, F<sub>3</sub> = 2, F<sub>4</sub> = 3, F<sub>5</sub> = 5, F<sub>6</sub> = 8, F<sub>7</sub> = 13, F<sub>8</sub> = 21, F<sub>9</sub> = 34, F<sub>10</sub> = 55, F<sub>11</sub> = 89</code>.</p>
      <p><b>Bước 2 (Khảo sát 3 trường hợp gốc và thiết lập công thức truy hồi số mảnh <code>M(k)</code>):</b> Gọi <code>M(k)</code> là tổng số mảnh hình vuông thu được khi cắt hình chữ nhật Fibonacci cỡ <code>F<sub>k + 1</sub> × F<sub>k</sub></code>:</p>
      <ul>
        <li>Với <code>k = 1</code>: tấm <code>F<sub>2</sub> × F<sub>1</sub> = 1 × 1</code> vốn đã là hình vuông nên dừng ngay, <code>M(1) = 1</code> mảnh.</li>
        <li>Với <code>k = 2</code>: tấm <code>F<sub>3</sub> × F<sub>2</sub> = 2 × 1</code> cắt một nhát ra hai ô vuông <code>1 × 1</code>, nên <code>M(2) = 2</code> mảnh.</li>
        <li>Với mọi <code>k ≥ 2</code>: khi cắt rời <code>1</code> hình vuông lớn nhất <code>F<sub>k</sub> × F<sub>k</sub></code> khỏi tấm <code>F<sub>k + 1</sub> × F<sub>k</sub></code>, cạnh dài còn lại bằng <code>F<sub>k + 1</sub> − F<sub>k</sub> = F<sub>k − 1</sub></code>, tức phần dư chính là tấm Fibonacci bậc trước đó <code>F<sub>k</sub> × F<sub>k − 1</sub></code>!</li>
      </ul>
      <div class="math-block">M(k) = 1 + M(k − 1) &nbsp;với&nbsp; M(1) = 1 &nbsp;⇒&nbsp; M(k) = k &nbsp;và&nbsp; F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + ··· + F<sub>k</sub><sup>2</sup> = F<sub>k</sub> × F<sub>k + 1</sub></div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đối chiếu kích thước đề bài <code>89 × 55 = F<sub>11</sub> × F<sub>10</sub></code>, ta xác định ngay chỉ số bậc là <code>k = 10</code>. Thay <code>k = 10</code> vào công thức tổng quát <code>M(k) = k</code> cho đáp số tức thì là <code>M(10) = 10</code> mảnh hình vuông, đồng thời đẳng thức tổng bình phương <code>F<sub>1</sub><sup>2</sup> + ··· + F<sub>10</sub><sup>2</sup> = F<sub>10</sub> × F<sub>11</sub> = 55 × 89 = 4895</code> xác nhận hai phương pháp khớp nhau 100%: <b>10</b> mảnh.</p>
    `
  });

  /* [302-1] L8 • CĐ 03 — Nhân Tử Simon 1/x + 1/y = 1/6 */
  upgradeDetailedV26('302-1', {
    finalAnswerHtml: `Đáp số chính thức: Có tất cả <b>9 cặp</b> số nguyên dương <code>(x, y)</code>. Quy đồng rồi đóng nhân tử Simon thu được <code>(x − 6)(y − 6) = 36</code>; vì nhánh ước âm bị loại nên mỗi ước nguyên dương trong <code>9</code> ước của <code>36</code> cho đúng một nghiệm.`,
    answerCalcHtml: `Quy đồng được <code>xy − 6x − 6y = 0 ⇔ (x − 6)(y − 6) = 36 = 2<sup>2</sup> × 3<sup>2</sup></code>, suy ra số nghiệm bằng số ước dương <code>(2 + 1)(2 + 1) = 9</code>.`,
    answerVerifyHtml: `Thử lại hai cặp biên và cặp tâm trong <code>9</code> nghiệm: với <code>(7, 42)</code> có <code>1/7 + 1/42 = 7/42 = 1/6</code>; với <code>(12, 12)</code> có <code>1/12 + 1/12 = 2/12 = 1/6</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Quy đồng khử mẫu và phát hiện hằng số bù của Nhân tử Simon SFFT):</b> Vì đề bài yêu cầu tìm các cặp số nguyên dương <code>(x, y)</code> nên <code>x ≥ 1</code> và <code>y ≥ 1</code>, đảm bảo mẫu số chung <code>6xy &gt; 0</code> hoàn toàn khác <code>0</code>. Nhân cả hai vế của phương trình ${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')} với <code>6xy</code> để đưa về đa thức nguyên:</p>
      <ul>
        <li><code>6y + 6x = xy ⇔ xy − 6x − 6y = 0</code>.</li>
        <li>Nhóm hai số hạng đầu đặt <code>x</code> làm nhân tử chung: <code>x(y − 6) − 6y = 0</code>.</li>
        <li>Để số hạng <code>−6y</code> tiếp theo cũng ghép được thành bội của cái ngoặc <code>(y − 6)</code>, ta nhẩm khai triển ngược: <code>−6(y − 6) = −6y + 36</code>. Như vậy vế trái đang thiếu đúng hằng số <code>+36</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hằng số cộng bù chuẩn xác để đóng ngoặc nhân tử Simon cho phương trình <code>xy − 6x − 6y = 0</code> là <code>(−6) × (−6) = +36</code>.</p>
      <p><b>Bước 2 (Cộng bù <code>36</code> vào hai vế để đưa về phương trình tích ước số):</b> Cộng thêm <code>36</code> vào cả hai vế của <code>xy − 6x − 6y = 0</code> và đặt nhân tử chung <code>(y − 6)</code>:</p>
      <div class="math-block">xy − 6x − 6y + 36 = 36 &nbsp;⇔&nbsp; x(y − 6) − 6(y − 6) = 36 &nbsp;⇔&nbsp; (x − 6)(y − 6) = 36</div>
      <p>✅ <b>Chốt Bước 2:</b> Phương trình phân thức ban đầu tương đương hoàn toàn với phương trình tích hai số nguyên <code>(x − 6)(y − 6) = 36</code>.</p>
      <p><b>Bước 3 (Biện luận loại nhánh ước âm và đếm toàn bộ nhánh ước dương của <code>36</code>):</b> Đặt <code>u = x − 6</code> và <code>v = y − 6</code> thì <code>u, v</code> là hai số nguyên có tích <code>u × v = 36 &gt; 0</code> (nên <code>u</code> và <code>v</code> phải cùng dấu dương hoặc cùng dấu âm):</p>
      <ul>
        <li><b>Loại chặt chẽ trường hợp <code>u &lt; 0</code> và <code>v &lt; 0</code>:</b> Vì <code>x ≥ 1</code> và <code>y ≥ 1</code> nên <code>u = x − 6 ≥ −5</code> và <code>v = y − 6 ≥ −5</code>. Nếu cả hai cùng âm (thuộc tập <code>{−5, −4, −3, −2, −1}</code>), tích của chúng lớn nhất chỉ đạt <code>(−5) × (−5) = 25 &lt; 36</code> (hoặc nhìn thẳng đề gốc: nếu <code>x ≤ 6</code> thì ${frac('1', 'x')} ≥ ${frac('1', '6')}, cộng thêm ${frac('1', 'y')} &gt; 0 chắc chắn lớn hơn ${frac('1', '6')}!). Vậy nhánh ước âm <b>vô nghiệm</b>.</li>
        <li><b>Đếm trường hợp <code>u &gt; 0</code> và <code>v &gt; 0</code>:</b> Với mỗi ước nguyên dương <code>d</code> của <code>36</code>, đặt <code>x − 6 = d</code> và <code>y − 6 = 36 ÷ d</code> thì ta luôn thu được <code>x = 6 + d ≥ 7</code> và <code>y = 6 + 36 ÷ d ≥ 7</code> đều nguyên dương hợp lệ!</li>
        <li>Phân tích tiêu chuẩn <code>36 = 2<sup>2</sup> × 3<sup>2</sup></code>, tổng số ước nguyên dương của <code>36</code> là <code>τ(36) = (2 + 1) × (2 + 1) = 9</code> ước, gồm <code>{1, 2, 3, 4, 6, 9, 12, 18, 36}</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Có đúng <code>9</code> giá trị ước dương <code>d</code>, sinh ra <code>9</code> cặp nghiệm nguyên dương <code>(x, y)</code> có tính thứ tự.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Liệt kê đủ <code>9</code> cặp <code>(x, y)</code>: <code>(7, 42), (8, 24), (9, 18), (10, 15), (12, 12), (15, 10), (18, 9), (24, 8), (42, 7)</code>. Thử lại trực tiếp vào phương trình gốc: tại <code>(7, 42)</code> có ${frac('1', '7')} + ${frac('1', '42')} = ${frac('6 + 1', '42')} = ${frac('1', '6')}; tại <code>(10, 15)</code> có ${frac('1', '10')} + ${frac('1', '15')} = ${frac('3 + 2', '30')} = ${frac('1', '6')}; tại <code>(12, 12)</code> có ${frac('1', '12')} + ${frac('1', '12')} = ${frac('1', '6')} (khớp 100%!). Vậy có tất cả <b>9</b> cặp số nguyên dương thỏa mãn.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Chặn miền bất đẳng thức nhờ sắp thứ tự <code>x ≤ y</code>):</b> Không cần dùng thủ thuật phân tích nhân tử, ta tận dụng tính đối xứng vai trò giữa <code>x</code> và <code>y</code> bằng cách xét trước trường hợp <code>1 ≤ x ≤ y</code> (sau đó đảo vị trí các cặp <code>x &lt; y</code>). Khi <code>0 &lt; x ≤ y</code> thì nghịch đảo đổi chiều ${frac('1', 'y')} ≤ ${frac('1', 'x')}, khóa chặt <code>x</code> từ cả hai phía:</p>
      <div class="math-block">${frac('1', 'x')} &lt; ${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')} ≤ ${frac('1', 'x')} + ${frac('1', 'x')} = ${frac('2', 'x')} &nbsp;⇒&nbsp; 6 &lt; x ≤ 12 &nbsp;⇒&nbsp; x ∈ {7, 8, 9, 10, 11, 12}</div>
      <p><b>Bước 2 (Thay trực tiếp <code>6</code> giá trị nguyên của <code>x</code> để tìm <code>y</code>):</b> Từ ${frac('1', 'y')} = ${frac('1', '6')} − ${frac('1', 'x')} = ${frac('x − 6', '6x')}, ta rút ra công thức <code>y = 6x ÷ (x − 6)</code> và thử lần lượt từng giá trị:</p>
      <ul>
        <li><code>x = 7</code> ⇒ <code>y = 42 ÷ 1 = 42</code> (nhận, sinh <code>2</code> cặp có thứ tự <code>(7, 42)</code> và <code>(42, 7)</code>).</li>
        <li><code>x = 8</code> ⇒ <code>y = 48 ÷ 2 = 24</code> (nhận, sinh <code>2</code> cặp <code>(8, 24)</code> và <code>(24, 8)</code>).</li>
        <li><code>x = 9</code> ⇒ <code>y = 54 ÷ 3 = 18</code> (nhận, sinh <code>2</code> cặp <code>(9, 18)</code> và <code>(18, 9)</code>).</li>
        <li><code>x = 10</code> ⇒ <code>y = 60 ÷ 4 = 15</code> (nhận, sinh <code>2</code> cặp <code>(10, 15)</code> và <code>(15, 10)</code>).</li>
        <li><code>x = 11</code> ⇒ <code>y = 66 ÷ 5</code> không chia hết (loại vì <code>y</code> không nguyên); <code>x = 12</code> ⇒ <code>y = 72 ÷ 6 = 12</code> (sinh <code>1</code> cặp đối xứng <code>(12, 12)</code>).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số cặp nghiệm có thứ tự từ <code>4</code> cặp lệch và <code>1</code> cặp bằng nhau: <code>4 × 2 + 1 = 9</code> cặp nghiệm, khớp tuyệt đối với kết quả đếm <code>9</code> ước dương của <code>36</code> ở Cách 1: <b>9</b> cặp.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Mô hình Hình học Diện tích giải thích trực quan vì sao xuất hiện số <code>6<sup>2</sup> = 36</code>):</b> Từ phương trình quy đồng <code>xy = 6x + 6y</code> với <code>x, y</code> nguyên dương, hiển nhiên <code>xy &gt; 6y ⇒ x &gt; 6</code> và <code>xy &gt; 6x ⇒ y &gt; 6</code>. Hãy dựng một hình chữ nhật lớn có chiều rộng <code>x</code> và chiều dài <code>y</code> (diện tích tổng cộng là <code>S = xy</code>), rồi chia nó bằng hai đường thẳng song song với hai cạnh cách mép đúng <code>6</code> đơn vị:</p>
      <ul>
        <li>Dải chữ nhật dọc cạnh đáy có kích thước <code>x × 6</code> mang diện tích <code>6x</code>.</li>
        <li>Dải chữ nhật dọc cạnh trái có kích thước <code>6 × y</code> mang diện tích <code>6y</code>.</li>
        <li>Hai dải này chồng lên nhau tại góc dưới bên trái tạo thành một hình vuông cố định kích thước <code>6 × 6</code> (diện tích <code>36</code>), còn phần góc trên bên phải chưa được tô có kích thước <code>(x − 6) × (y − 6)</code>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập cân bằng diện tích giữa ô chồng lấn và ô bỏ trống):</b> Theo nguyên lý bù trừ diện tích trên toàn hình chữ nhật <code>x × y</code>, ta có đẳng thức hình học:</p>
      <div class="math-block">xy = (6x + 6y − 36) + (x − 6)(y − 6) &nbsp;⇒&nbsp; (x − 6)(y − 6) = 36 &nbsp;(vì xy = 6x + 6y)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đẳng thức diện tích chỉ ra rằng diện tích hình chữ nhật góc chưa tô <code>(x − 6) × (y − 6)</code> phải bằng đúng diện tích hình vuông góc chồng lấn <code>6 × 6 = 36</code>! Vì cạnh của hình chữ nhật chưa tô là hai số nguyên dương <code>u = x − 6 ≥ 1</code> và <code>v = y − 6 ≥ 1</code>, số cách chọn kích thước nguyên dương đúng bằng số ước dương của <code>36</code> là <code>9</code> cách, khẳng định đáp số <b>9</b> cặp nghiệm.</p>
    `
  });

  /* [302-2] L8 • CĐ 03 — Đề 2 (AMC 10 / AIME): Nhân Tử Simon Có Hệ Số Khác Nhau & Bẫy Lọc Nghiệm Dương */
  upgradeDetailedV26('302-2', {
    finalAnswerHtml: `Đáp số chính thức: Có đúng <b>4 cặp</b> số nguyên dương <code>(x, y)</code> thỏa mãn đề bài, gồm <code>(1, 7), (5, 3), (7, 2), (10, 1)</code>. Đóng nhân tử Simon được <code>(x + 5)(y + 3) = 60</code> và lọc các ước của <code>60</code> trong đoạn <code>[6, 15]</code>.`,
    answerCalcHtml: `Cộng <code>15</code> vào hai vế được <code>(x + 5)(y + 3) = 60</code>; vì <code>x ≥ 1, y ≥ 1</code> nên <code>x + 5 ≥ 6</code> và <code>y + 3 ≥ 4 ⇒ x + 5 ≤ 15</code>, có <b>4</b> ước thỏa mãn.`,
    answerVerifyHtml: `Thay cả <code>4</code> nghiệm vào <code>xy + 3x + 5y</code>: <code>(1, 7) → 45</code>; <code>(5, 3) → 15 + 15 + 15 = 45</code>; <code>(7, 2) → 14 + 21 + 10 = 45</code>; <code>(10, 1) → 45</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Nhóm nhân tử từng bước để tránh bẫy ghép ngược hệ số <code>3</code> và <code>5</code>):</b> Trong phương trình bất đối xứng <code>xy + 3x + 5y = 45</code>, lỗi sai kinh điển nhất của học sinh là viết vội thành <code>(x + 3)(y + 5)</code> (khi nhân bung ra lại là <code>xy + 5x + 3y + 15</code>, bị tráo ngược hệ số của <code>x</code> và <code>y</code>!). Để không bao giờ nhầm, ta luôn đặt nhân tử chung từng nấc một:</p>
      <ul>
        <li>Nhóm hai số hạng đầu có chung biến <code>x</code>: <code>xy + 3x + 5y = x(y + 3) + 5y = 45</code>.</li>
        <li>Quan sát ngoặc <code>(y + 3)</code> vừa tạo ra: muốn hạng tử <code>+5y</code> phía sau cũng xuất hiện đúng ngoặc <code>(y + 3)</code> thì ta cần cụm <code>5(y + 3) = 5y + 15</code>.</li>
        <li>Như vậy ta phải cộng bù hằng số <code>3 × 5 = 15</code> vào cả hai vế của phương trình!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Phép cộng bù <code>+15</code> vào hai vế tạo ra nhân tử chung chuẩn xác <code>(y + 3)</code> đi kèm với <code>(x + 5)</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình tích ước số và khóa chặt biên nguyên dương hai đầu):</b> Cộng <code>15</code> vào hai vế của phương trình gốc, ta biến đổi tương đương:</p>
      <div class="math-block">x(y + 3) + 5(y + 3) = 45 + 15 &nbsp;⇔&nbsp; (x + 5)(y + 3) = 60</div>
      <p>Khác với bài có dấu trừ, ở đây hai ngoặc là phép cộng <code>(x + 5)</code> và <code>(y + 3)</code>! Nếu lấy bừa tất cả <code>12</code> ước dương của <code>60</code> sẽ bị dính các nghiệm <code>x ≤ 0</code> hoặc <code>y ≤ 0</code>. Vì đề bài đòi hỏi <code>x, y</code> <b>nguyên dương</b> (<code>x ≥ 1</code> và <code>y ≥ 1</code>), ta chặn biên nghiêm ngặt:</p>
      <ul>
        <li><b>Chặn dưới cho <code>x + 5</code>:</b> Từ <code>x ≥ 1</code> cộng <code>5</code> vào hai vế suy ra <code>x + 5 ≥ 1 + 5 = 6</code>.</li>
        <li><b>Chặn trên cho <code>x + 5</code>:</b> Từ <code>y ≥ 1</code> suy ra <code>y + 3 ≥ 1 + 3 = 4</code>. Vì <code>(x + 5)(y + 3) = 60</code> với các thừa số dương nên <code>x + 5 = 60 ÷ (y + 3) ≤ 60 ÷ 4 = 15</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Thừa số <code>u = x + 5</code> bắt buộc phải là một ước nguyên dương của <code>60</code> nằm trong đoạn khóa <code>6 ≤ x + 5 ≤ 15</code>.</p>
      <p><b>Bước 3 (Liệt kê đầy đủ tập ước của <code>60</code>, lọc qua đoạn <code>[6, 15]</code> và giải từng cặp nghiệm):</b> Phân tích <code>60 = 2<sup>2</sup> × 3 × 5</code> có <code>(2 + 1)(1 + 1)(1 + 1) = 12</code> ước nguyên dương là <code>{1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60}</code>. Giữ lại các ước thuộc đoạn <code>[6, 15]</code> (loại <code>1, 2, 3, 4, 5</code> vì cho <code>x ≤ 0</code>; loại <code>20, 30, 60</code> vì cho <code>y ≤ 0</code>), ta còn đúng <b><code>4</code> trường hợp</b>:</p>
      <ul>
        <li><b>Trường hợp 1:</b> <code>x + 5 = 6</code> và <code>y + 3 = 60 ÷ 6 = 10</code> ⇒ <code>x = 6 − 5 = 1</code>, <code>y = 10 − 3 = 7</code> ⇒ cặp <code>(1, 7)</code>.</li>
        <li><b>Trường hợp 2:</b> <code>x + 5 = 10</code> và <code>y + 3 = 60 ÷ 10 = 6</code> ⇒ <code>x = 10 − 5 = 5</code>, <code>y = 6 − 3 = 3</code> ⇒ cặp <code>(5, 3)</code>.</li>
        <li><b>Trường hợp 3:</b> <code>x + 5 = 12</code> và <code>y + 3 = 60 ÷ 12 = 5</code> ⇒ <code>x = 12 − 5 = 7</code>, <code>y = 5 − 3 = 2</code> ⇒ cặp <code>(7, 2)</code>.</li>
        <li><b>Trường hợp 4:</b> <code>x + 5 = 15</code> và <code>y + 3 = 60 ÷ 15 = 4</code> ⇒ <code>x = 15 − 5 = 10</code>, <code>y = 4 − 3 = 1</code> ⇒ cặp <code>(10, 1)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phương trình có chính xác <code>4</code> cặp nghiệm nguyên dương hợp lệ là <code>(1, 7), (5, 3), (7, 2), (10, 1)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay lần lượt cả <code>4</code> cặp số vừa tìm được vào vế trái <code>xy + 3x + 5y</code> của đề gốc: tại <code>(1, 7)</code> được <code>1 × 7 + 3 × 1 + 5 × 7 = 7 + 3 + 35 = 45</code>; tại <code>(5, 3)</code> được <code>5 × 3 + 3 × 5 + 5 × 3 = 15 + 15 + 15 = 45</code>; tại <code>(7, 2)</code> được <code>7 × 2 + 3 × 7 + 5 × 2 = 14 + 21 + 10 = 45</code>; tại <code>(10, 1)</code> được <code>10 × 1 + 3 × 10 + 5 × 1 = 10 + 30 + 5 = 45</code> (khớp 100%!). Vậy có tất cả <b>4</b> cặp số nguyên dương thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Cô lập ẩn <code>y</code> theo <code>x</code> và Tách phần nguyên phân thức Lớp 8):</b> Thay vì cộng bù hai vế, ta rút trực tiếp ẩn <code>y</code> theo ẩn <code>x</code>: gom các hạng tử chứa <code>y</code> ở vế trái được <code>y(x + 5) = 45 − 3x</code>. Vì <code>x ≥ 1</code> nên mẫu số <code>x + 5 ≥ 6 &gt; 0</code>; chia cả hai vế cho <code>x + 5</code> và khéo léo tách tử số <code>45 − 3x = 60 − 3(x + 5)</code> để khử biến <code>x</code> trên tử:</p>
      <div class="math-block">y = ${frac('45 − 3x', 'x + 5')} = ${frac('60 − 3(x + 5)', 'x + 5')} = ${frac('60', 'x + 5')} − 3</div>
      <p><b>Bước 2 (Giải điều kiện chia hết kết hợp điều kiện <code>y ≥ 1</code>):</b> Từ biểu thức rút gọn trên, để cặp <code>(x, y)</code> nguyên dương cần thỏa mãn đồng thời ba điều kiện rõ ràng:</p>
      <ul>
        <li>Thứ nhất, để <code>y ∈ ℤ</code> thì <code>60</code> phải chia hết cho số nguyên dương <code>x + 5</code>.</li>
        <li>Thứ hai, từ <code>x ≥ 1</code> suy ra <code>x + 5 ≥ 6</code>.</li>
        <li>Thứ ba, để <code>y ≥ 1</code> (nguyên dương!) thì ${frac('60', 'x + 5')} − 3 ≥ 1 ⇔ ${frac('60', 'x + 5')} ≥ 4 ⇔ 4(x + 5) ≤ 60 ⇔ x + 5 ≤ 15 (tương đương nhìn thẳng từ <code>45 − 3x = y(x + 5) ≥ 1 × 6 ⇒ 3x ≤ 39</code>, chặt hơn là <code>45 − 3x ≥ x + 5 ⇔ 4x ≤ 40 ⇔ x ≤ 10</code>!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Khi <code>1 ≤ x ≤ 10</code> thì <code>x + 5</code> chạy từ <code>6</code> đến <code>15</code>. Các ước của <code>60</code> trong miền này chỉ gồm đúng <code>4</code> số <code>6, 10, 12, 15</code>, lần lượt trả về <code>(x, y)</code> là <code>(1, 7), (5, 3), (7, 2), (10, 1)</code>. Hai con đường đại số độc lập cùng khẳng định chính xác <b>4</b> cặp nghiệm.</p>
    `
  });

  /* [302-3] L8 • CĐ 03 — Đề 3 (2025 MATHCOUNTS State / AMC 10): Phân Tích Nhân Tử Simon Có Hệ Số Bất Đối Xứng */
  upgradeDetailedV26('302-3', {
    finalAnswerHtml: `Đáp số chính thức: Có tất cả <b>8 cặp</b> số nguyên dương <code>(a, b)</code>. Biến đổi nhân tử Simon cho <code>(a − 5)(b − 3) = 24</code>; toàn bộ <code>8</code> ước dương của <code>24</code> đều sinh nghiệm dương, còn nhánh ước âm bị loại vì tích tối đa chỉ đạt <code>8 &lt; 24</code>.`,
    answerCalcHtml: `Cộng <code>15</code> vào hai vế của <code>ab − 3a − 5b = 9</code> được <code>(a − 5)(b − 3) = 24 = 2<sup>3</sup> × 3<sup>1</sup></code>; nhánh âm vô nghiệm nên số nghiệm bằng <code>(3 + 1)(1 + 1) = 8</code>.`,
    answerVerifyHtml: `Kiểm tra hai nghiệm đại diện trong <code>8</code> cặp trên phương trình gốc <code>ab − 3a − 5b = 9</code>: với <code>(6, 27)</code> được <code>162 − 18 − 135 = 9</code>; với <code>(9, 9)</code> được <code>81 − 27 − 45 = 9</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Nhóm nhân tử từng bước và kiểm soát dấu âm nhân âm bằng dương):</b> Ở phương trình <code>ab − 3a − 5b = 9</code>, cả hai hạng tử bậc nhất đều mang dấu trừ. Rất nhiều thí sinh nhầm dấu cộng bù thành trừ <code>15</code> thay vì cộng <code>15</code>! Ta đặt nhân tử chậm rãi từng dòng để khóa chặt dấu:</p>
      <ul>
        <li>Đặt <code>a</code> làm nhân tử chung cho hai hạng tử đầu tiên ở vế trái: <code>ab − 3a − 5b = a(b − 3) − 5b = 9</code>.</li>
        <li>Để ghép hạng tử <code>−5b</code> thành bội của ngoặc <code>(b − 3)</code>, ta viết thử <code>−5(b − 3)</code> rồi nhân phân phối ra: <code>−5 × b + (−5) × (−3) = −5b + 15</code> (âm nhân âm ra <b>dương <code>+15</code></b>!).</li>
        <li>Vậy muốn xuất hiện cụm <code>−5(b − 3)</code> ở vế trái, ta bắt buộc phải <b>cộng thêm <code>15</code></b> vào cả hai vế.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số hạng cộng bù chính xác vào hai vế của <code>ab − 3a − 5b = 9</code> là <code>+15</code>, đưa vế phải thành <code>9 + 15 = 24</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình tích Simon <code>(a − 5)(b − 3) = 24</code>):</b> Cộng <code>15</code> vào hai vế và đặt nhân tử chung <code>(b − 3)</code>:</p>
      <div class="math-block">a(b − 3) − 5b + 15 = 9 + 15 &nbsp;⇔&nbsp; a(b − 3) − 5(b − 3) = 24 &nbsp;⇔&nbsp; (a − 5)(b − 3) = 24</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi nghiệm nguyên dương <code>(a, b)</code> của đề bài tương ứng 1–1 với các cặp thừa số nguyên <code>u = a − 5</code> và <code>v = b − 3</code> thỏa mãn <code>u × v = 24</code> kèm điều kiện biên <code>u ≥ −4</code>, <code>v ≥ −2</code>.</p>
      <p><b>Bước 3 (Xét rành mạch cả hai nhánh ước dương và ước âm của số <code>24</code>):</b> Vì <code>a ≥ 1</code> và <code>b ≥ 1</code> nên <code>u = a − 5 ≥ 1 − 5 = −4</code> và <code>v = b − 3 ≥ 1 − 3 = −2</code>. Do tích <code>u × v = 24 &gt; 0</code>, hai số nguyên <code>u, v</code> phải cùng dương hoặc cùng âm:</p>
      <ul>
        <li><b>Nhánh 1 (<code>u &gt; 0</code> và <code>v &gt; 0</code> — Hai ước nguyên dương của <code>24</code>):</b> Với bất kỳ ước nguyên dương <code>u ≥ 1</code> nào của <code>24</code>, thương tương ứng <code>v = 24 ÷ u ≥ 1</code> cũng nguyên dương, kéo theo <code>a = 5 + u ≥ 6 ≥ 1</code> và <code>b = 3 + v ≥ 4 ≥ 1</code> luôn thỏa mãn điều kiện nguyên dương! Phân tích tiêu chuẩn <code>24 = 2<sup>3</sup> × 3<sup>1</sup></code> cho số ước dương là <code>(3 + 1) × (1 + 1) = 8</code> ước: <code>u ∈ {1, 2, 3, 4, 6, 8, 12, 24}</code> ⇒ thu được trọn vẹn <b><code>8</code> cặp nghiệm</b>.</li>
        <li><b>Nhánh 2 (<code>u &lt; 0</code> và <code>v &lt; 0</code> — Hai ước nguyên âm của <code>24</code>):</b> Do bị chặn dưới bởi <code>−4 ≤ u ≤ −1</code> và <code>−2 ≤ v ≤ −1</code>, trị tuyệt đối của chúng thỏa mãn <code>1 ≤ |u| ≤ 4</code> và <code>1 ≤ |v| ≤ 2</code>. Nhân hai bất đẳng thức dương cùng chiều lại: <code>u × v = |u| × |v| ≤ 4 × 2 = 8 &lt; 24</code>! Tích tối đa ở miền âm chỉ đạt <code>8</code>, không thể chạm tới <code>24</code> ⇒ nhánh ước âm <b>vô nghiệm</b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Toàn bộ phương trình có đúng <code>8 + 0 = 8</code> cặp nghiệm nguyên dương.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Tám cặp nghiệm <code>(a, b)</code> cụ thể lần lượt là <code>(6, 27), (7, 15), (8, 11), (9, 9), (11, 7), (13, 6), (17, 5), (29, 4)</code>. Thử lại trực tiếp vào <code>ab − 3a − 5b</code>: tại <code>(6, 27)</code> được <code>162 − 18 − 135 = 9</code>; tại <code>(8, 11)</code> được <code>88 − 24 − 55 = 9</code>; tại <code>(29, 4)</code> được <code>116 − 87 − 20 = 9</code> (khớp 100%!). Vậy có tất cả <b>8</b> cặp số nguyên dương <code>(a, b)</code> thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Cô lập ẩn <code>b</code> theo <code>a</code> bằng phép chia đa thức tách phần nguyên):</b> Xuất phát từ <code>ab − 3a − 5b = 9</code>, ta gom các số hạng chứa <code>b</code> sang vế trái và chuyển <code>−3a</code> sang vế phải: <code>b(a − 5) = 3a + 9</code>. Kiểm tra riêng tại <code>a = 5</code>: vế trái bằng <code>b × 0 = 0</code> trong khi vế phải bằng <code>3 × 5 + 9 = 24</code> (mâu thuẫn), nên chắc chắn <code>a ≠ 5</code>. Chia cả hai vế cho <code>a − 5 ≠ 0</code> và tách tử số <code>3a + 9 = 3(a − 5) + 24</code>:</p>
      <div class="math-block">b = ${frac('3a + 9', 'a − 5')} = ${frac('3(a − 5) + 24', 'a − 5')} = 3 + ${frac('24', 'a − 5')}</div>
      <p><b>Bước 2 (Khảo sát trực tiếp hai miền của số nguyên dương <code>a</code>):</b> Ta tách miền giá trị nguyên dương của <code>a</code> làm hai phần qua điểm gián đoạn <code>a = 5</code>:</p>
      <ul>
        <li><b>Miền nhỏ <code>1 ≤ a ≤ 4</code>:</b> Thử trực tiếp cả <code>4</code> giá trị: <code>a = 1 ⇒ b = 3 + 24 ÷ (−4) = −3</code>; <code>a = 2 ⇒ b = 3 + 24 ÷ (−3) = −5</code>; <code>a = 3 ⇒ b = 3 + 24 ÷ (−2) = −9</code>; <code>a = 4 ⇒ b = 3 + 24 ÷ (−1) = −21</code>. Cả bốn giá trị đều cho <code>b &lt; 0</code> nên bị loại sạch!</li>
        <li><b>Miền lớn <code>a ≥ 6</code>:</b> Đặt <code>d = a − 5 ≥ 1</code>. Để <code>b</code> nguyên thì <code>d</code> phải là ước nguyên dương của <code>24</code>, và khi đó <code>b = 3 + 24 ÷ d &gt; 3</code> tự động nguyên dương!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>24 = 2<sup>3</sup> × 3</code> có đúng <code>8</code> ước nguyên dương <code>{1, 2, 3, 4, 6, 8, 12, 24}</code>, miền <code>a ≥ 6</code> cung cấp chính xác <code>8</code> cặp nghiệm và miền <code>1 ≤ a ≤ 4</code> cung cấp <code>0</code> nghiệm. Kết quả kiểm chứng chéo trùng khít tuyệt đối với Cách 1: <b>8</b> cặp nghiệm.</p>
    `
  });

  /* [302-4] L8 • CĐ 03 — Đề 4 (Thử Thách Khó Hơn): Tìm Giá Trị Lớn Nhất Của Tổng x + y Từ Phương Trình 1/x + 2/y = 1/4 */
  upgradeDetailedV26('302-4', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị lớn nhất của tổng <code>x + y</code> là <b>45</b>. Quy đồng và phân tích nhân tử Simon được <code>(x − 4)(y − 8) = 32</code> với <code>x − 4 ≥ 1</code>, <code>y − 8 ≥ 1</code>; tổng đạt cực đại tại biên <code>(x, y) = (5, 40)</code> hoặc <code>(36, 9)</code>.`,
    answerCalcHtml: `Đặt <code>u = x − 4 ≥ 1, v = y − 8 ≥ 1</code> có <code>uv = 32</code>; từ <code>(u − 1)(v − 1) ≥ 0 ⇒ u + v ≤ 33</code> nên <code>x + y ≤ 12 + 33 = 45</code>.`,
    answerVerifyHtml: `Thay hai điểm cực đại vào đề gốc: tại <code>(5, 40)</code> có <code>1/5 + 2/40 = 10/40 = 1/4</code> và <code>5 + 40 = 45</code>; tại <code>(36, 9)</code> có <code>1/36 + 2/9 = 9/36 = 1/4</code> và <code>36 + 9 = 45</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chặn ngưỡng dương trực tiếp từ phân thức gốc và quy đồng khử mẫu):</b> Vì <code>x, y</code> là các số nguyên dương nên cả hai phân số ${frac('1', 'x')} và ${frac('2', 'y')} đều lớn hơn <code>0</code>. Do tổng của hai số dương này bằng ${frac('1', '4')}, bản thân mỗi phân số bắt buộc phải nhỏ hơn hẳn tổng ${frac('1', '4')}:</p>
      <ul>
        <li>Từ ${frac('1', 'x')} &lt; ${frac('1', '4')} với <code>x &gt; 0</code>, nhân chéo suy ra <code>x &gt; 4</code>; vì <code>x</code> nguyên nên <code>x ≥ 5 ⇔ x − 4 ≥ 1</code>.</li>
        <li>Từ ${frac('2', 'y')} &lt; ${frac('1', '4')} với <code>y &gt; 0</code>, nhân chéo suy ra <code>y &gt; 8</code>; vì <code>y</code> nguyên nên <code>y ≥ 9 ⇔ y − 8 ≥ 1</code>.</li>
        <li>Nhân cả hai vế của ${frac('1', 'x')} + ${frac('2', 'y')} = ${frac('1', '4')} với mẫu chung dương <code>4xy</code>: ta được <code>4y + 8x = xy ⇔ xy − 8x − 4y = 0</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi nghiệm nguyên dương đều thỏa mãn <code>x − 4 ≥ 1</code>, <code>y − 8 ≥ 1</code> và phương trình đa thức <code>xy − 8x − 4y = 0</code>.</p>
      <p><b>Bước 2 (Đóng nhân tử Simon hệ số lệch để đưa về tích bằng <code>32</code>):</b> Nhóm hai số hạng đầu tiên <code>xy − 8x = x(y − 8)</code>. Để ghép tiếp <code>−4y</code> theo ngoặc <code>(y − 8)</code>, ta cần cụm <code>−4(y − 8) = −4y + 32</code>, nên cộng bù <code>32</code> vào cả hai vế:</p>
      <div class="math-block">xy − 8x − 4y + 32 = 32 &nbsp;⇔&nbsp; x(y − 8) − 4(y − 8) = 32 &nbsp;⇔&nbsp; (x − 4)(y − 8) = 32</div>
      <p>✅ <b>Chốt Bước 2:</b> Đặt hai ẩn phụ nguyên dương <code>u = x − 4 ≥ 1</code> và <code>v = y − 8 ≥ 1</code>, ta có ràng buộc tích <code>u × v = 32</code> và biểu thức cần tìm cực đại là <code>x + y = (u + 4) + (v + 8) = 12 + (u + v)</code>.</p>
      <p><b>Bước 3 (Chứng minh đại số chặt chẽ giá trị lớn nhất của <code>u + v</code> khi tích <code>uv = 32</code> cố định):</b> Thay vì đoán mò rằng "hai thừa số càng xa nhau thì tổng càng lớn", ta chứng minh bất đẳng thức biên chỉ bằng một dòng nhân tử không âm Lớp 8:</p>
      <ul>
        <li>Vì <code>u ≥ 1</code> và <code>v ≥ 1</code> nên hai hiệu <code>(u − 1) ≥ 0</code> và <code>(v − 1) ≥ 0</code> đều không âm.</li>
        <li>Nhân hai số không âm lại với nhau, tích của chúng luôn không âm: <code>(u − 1)(v − 1) ≥ 0</code>.</li>
        <li>Khai triển ngoặc trái: <code>uv − u − v + 1 ≥ 0 ⇔ u + v ≤ uv + 1</code>.</li>
        <li>Thay <code>uv = 32</code> vào vế phải: <code>u + v ≤ 32 + 1 = 33</code>, kéo theo <code>x + y = 12 + (u + v) ≤ 12 + 33 = 45</code>!</li>
        <li>Dấu bằng <code>(u − 1)(v − 1) = 0</code> xảy ra khi và chỉ khi <code>u = 1</code> (cho <code>v = 32 ⇒ x = 5, y = 40</code>) hoặc <code>v = 1</code> (cho <code>u = 32 ⇒ x = 36, y = 9</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng <code>x + y</code> bị chặn trên tuyệt đối bởi <code>45</code> và đạt giá trị lớn nhất bằng <code>45</code> tại hai cặp nghiệm biên <code>(5, 40)</code> và <code>(36, 9)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay cả hai cặp đạt cực đại vào phương trình gốc ${frac('1', 'x')} + ${frac('2', 'y')} = ${frac('1', '4')}: tại <code>(x, y) = (5, 40)</code> ta có ${frac('1', '5')} + ${frac('2', '40')} = ${frac('8 + 2', '40')} = ${frac('10', '40')} = ${frac('1', '4')} và <code>x + y = 5 + 40 = 45</code>; tại <code>(x, y) = (36, 9)</code> ta có ${frac('1', '36')} + ${frac('2', '9')} = ${frac('1 + 8', '36')} = ${frac('9', '36')} = ${frac('1', '4')} và <code>x + y = 36 + 9 = 45</code> (khớp 100%!). Vậy giá trị lớn nhất của tổng <code>x + y</code> bằng <b>45</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biểu diễn toàn bộ họ nghiệm theo ước dương <code>d</code> của lũy thừa <code>32 = 2<sup>5</sup></code>):</b> Vì <code>32 = 2<sup>5</sup></code> chỉ có đúng <code>5 + 1 = 6</code> ước nguyên dương là <code>{1, 2, 4, 8, 16, 32}</code>, ta có thể lập bảng khảo sát vét cạn toàn bộ <code>6</code> nghiệm của <code>(x − 4)(y − 8) = 32</code> để nhìn thấy rõ cả đỉnh cực đại lẫn đáy cực tiểu của tổng <code>x + y</code>!</p>
      <div class="math-block">Đặt d = x − 4 ∈ {1, 2, 4, 8, 16, 32} &nbsp;⇒&nbsp; x = 4 + d, &nbsp; y = 8 + ${frac('32', 'd')}, &nbsp; x + y = 12 + d + ${frac('32', 'd')}</div>
      <p><b>Bước 2 (Tính tường minh cả <code>6</code> cặp nghiệm nguyên dương và tổng <code>x + y</code> tương ứng):</b> Ta thay lần lượt từng ước <code>d</code> vào công thức trên:</p>
      <ul>
        <li><code>d = 1</code> ⇒ <code>x = 4 + 1 = 5</code>, <code>y = 8 + 32 = 40</code> ⇒ tổng <code>x + y = 5 + 40 = 45</code> (<b>Cực đại!</b>).</li>
        <li><code>d = 2</code> ⇒ <code>x = 4 + 2 = 6</code>, <code>y = 8 + 16 = 24</code> ⇒ tổng <code>x + y = 6 + 24 = 30</code>.</li>
        <li><code>d = 4</code> ⇒ <code>x = 4 + 4 = 8</code>, <code>y = 8 + 8 = 16</code> ⇒ tổng <code>x + y = 8 + 16 = 24</code> (Cực tiểu).</li>
        <li><code>d = 8</code> ⇒ <code>x = 4 + 8 = 12</code>, <code>y = 8 + 4 = 12</code> ⇒ tổng <code>x + y = 12 + 12 = 24</code> (Cực tiểu).</li>
        <li><code>d = 16</code> ⇒ <code>x = 4 + 16 = 20</code>, <code>y = 8 + 2 = 10</code> ⇒ tổng <code>x + y = 20 + 10 = 30</code>.</li>
        <li><code>d = 32</code> ⇒ <code>x = 4 + 32 = 36</code>, <code>y = 8 + 1 = 9</code> ⇒ tổng <code>x + y = 36 + 9 = 45</code> (<b>Cực đại!</b>).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhìn vào dãy giá trị tổng <code>{45, 30, 24, 24, 30, 45}</code> đối xứng hoàn hảo hai đầu, ta thấy rõ giá trị nhỏ nhất của <code>x + y</code> là <code>24</code> và giá trị lớn nhất của <code>x + y</code> chính xác tuyệt đối bằng <b>45</b>, khớp 100% với bất đẳng thức <code>(u − 1)(v − 1) ≥ 0</code> ở Cách 1.</p>
    `
  });

  /* [305-1] L8 • CĐ 04 — Cực Trị & Bẫy Điểm Rơi AM-GM */
  upgradeDetailedV26('305-1', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị nhỏ nhất của biểu thức <code>P</code> là <b>5</b>. Áp dụng Bổ đề Cộng mẫu Titu (Cauchy–Schwarz dạng phân thức) với <code>x + y = 5</code> cho <code>P ≥ (2 + 3)<sup>2</sup> ÷ 5 = 25 ÷ 5 = 5</code>, dấu bằng đạt tại điểm rơi bất đối xứng <code>(x, y) = (2, 3)</code>.`,
    answerCalcHtml: `Áp dụng Bổ đề Titu cho <code>x, y &gt; 0</code>: <code>P = 2<sup>2</sup>/x + 3<sup>2</sup>/y ≥ (2 + 3)<sup>2</sup>/(x + y) = 25/5 = 5</code>, đạt cực tiểu <b>5</b> khi <code>x/2 = y/3 = 1</code>.`,
    answerVerifyHtml: `Thay điểm rơi <code>x = 2, y = 3</code> vào đề gốc: <code>x + y = 5</code> và <code>P = 4/2 + 9/3 = 2 + 3 = 5</code>; thử tại điểm giữa <code>(2.5, 2.5)</code> được <code>P = 5.2 &gt; 5</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Cộng mẫu Titu bằng phép biến đổi tương đương Lớp 8):</b> Một bẫy rất lớn khi gặp tổng <code>x + y = 5</code> là đoán vội điểm rơi tại <code>x = y = 2.5</code> (cho <code>P = 5.2</code>, chưa phải nhỏ nhất vì hai tử số <code>4</code> và <code>9</code> lệch nhau!). Vũ khí sắc bén nhất cho dạng tổng phân thức có tử số chính phương là <b>Bổ đề Cộng mẫu Titu</b>: với mọi số thực <code>a, b</code> và hai mẫu thực dương <code>x &gt; 0, y &gt; 0</code>, ta luôn có ${frac('a<sup>2</sup>', 'x')} + ${frac('b<sup>2</sup>', 'y')} ≥ ${frac('(a + b)<sup>2</sup>', 'x + y')}. Để bài làm tự luận đạt điểm tối đa, ta chứng minh bổ đề này ngay từ hằng đẳng thức bình phương:</p>
      <ul>
        <li>Vì <code>x &gt; 0</code> và <code>y &gt; 0</code> nên tích các mẫu số <code>xy(x + y) &gt; 0</code>. Nhân cả hai vế với số dương <code>xy(x + y)</code> giữ nguyên chiều bất đẳng thức: <code>(a<sup>2</sup>y + b<sup>2</sup>x)(x + y) ≥ xy(a + b)<sup>2</sup></code>.</li>
        <li>Nhân bung hai vế từng hạng tử: <code>a<sup>2</sup>xy + a<sup>2</sup>y<sup>2</sup> + b<sup>2</sup>x<sup>2</sup> + b<sup>2</sup>xy ≥ a<sup>2</sup>xy + 2abxy + b<sup>2</sup>xy</code>.</li>
        <li>Triệt tiêu <code>a<sup>2</sup>xy + b<sup>2</sup>xy</code> ở cả hai vế rồi chuyển <code>2abxy</code> sang trái: <code>a<sup>2</sup>y<sup>2</sup> − 2abxy + b<sup>2</sup>x<sup>2</sup> ≥ 0 ⇔ (ay − bx)<sup>2</sup> ≥ 0</code> (luôn đúng với mọi số thực!).</li>
        <li>Dấu <code>"="</code> xảy ra khi và chỉ khi <code>ay − bx = 0 ⇔ ay = bx ⇔ </code>${frac('a', 'x')} = ${frac('b', 'y')}.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bổ đề Cộng mẫu Titu đã được chứng minh chặt chẽ từ <code>(ay − bx)<sup>2</sup> ≥ 0</code> với điều kiện dấu bằng ${frac('a', 'x')} = ${frac('b', 'y')}.</p>
      <p><b>Bước 2 (Áp dụng Bổ đề Titu cho biểu thức <code>P</code> với <code>a = 2, b = 3</code> và <code>x + y = 5</code>):</b> Nhận thấy hai tử số đều là số chính phương đẹp <code>4 = 2<sup>2</sup></code> và <code>9 = 3<sup>2</sup></code>, ta áp dụng trực tiếp bổ đề vừa chứng minh ở Bước 1:</p>
      <div class="math-block">P = ${frac('4', 'x')} + ${frac('9', 'y')} = ${frac('2<sup>2</sup>', 'x')} + ${frac('3<sup>2</sup>', 'y')} ≥ ${frac('(2 + 3)<sup>2</sup>', 'x + y')} = ${frac('5<sup>2</sup>', '5')} = ${frac('25', '5')} = 5</div>
      <p>✅ <b>Chốt Bước 2:</b> Với mọi <code>x, y &gt; 0</code> thỏa mãn <code>x + y = 5</code>, giá trị của <code>P</code> luôn lớn hơn hoặc bằng <code>5</code>.</p>
      <p><b>Bước 3 (Giải hệ phương trình điều kiện dấu <code>"="</code> tìm chính xác điểm rơi <code>(x, y)</code>):</b> Để khẳng định <code>5</code> thật sự là giá trị nhỏ nhất (chứ không chỉ là một chặn dưới lỏng), ta giải hệ điều kiện xảy ra đẳng thức <code>P = 5</code>:</p>
      <ul>
        <li>Điều kiện dấu bằng của bổ đề: ${frac('2', 'x')} = ${frac('3', 'y')} ⇔ ${frac('x', '2')} = ${frac('y', '3')} (hoặc nhân chéo <code>3x = 2y</code>).</li>
        <li>Áp dụng tính chất dãy tỉ số bằng nhau Lớp 7–8 kết hợp giả thiết <code>x + y = 5</code>: ${frac('x', '2')} = ${frac('y', '3')} = ${frac('x + y', '2 + 3')} = ${frac('5', '5')} = <code>1</code>.</li>
        <li>Từ ${frac('x', '2')} = <code>1</code> suy ra <code>x = 2</code>; từ ${frac('y', '3')} = <code>1</code> suy ra <code>y = 3</code>. Kiểm tra miền xác định: cả <code>x = 2 &gt; 0</code> và <code>y = 3 &gt; 0</code> đều dương hợp lệ!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đẳng thức <code>P = 5</code> đạt được duy nhất tại cặp số thực dương bất đối xứng <code>x = 2, y = 3</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 2, y = 3</code> trực tiếp vào đề gốc: <code>x + y = 2 + 3 = 5</code> và <code>P = </code>${frac('4', '2')} + ${frac('9', '3')} = <code>2 + 3 = 5</code>. Thử kiểm chứng tại hai lân cận khác cùng có tổng bằng <code>5</code>: tại <code>(2.5, 2.5)</code> có <code>P = 1.6 + 3.6 = 5.2 &gt; 5</code>; tại <code>(1, 4)</code> có <code>P = 4 + 2.25 = 6.25 &gt; 5</code>. Vậy giá trị nhỏ nhất của <code>P</code> bằng <b>5</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Ghép cặp AM-GM Cân bằng hệ số từ Điểm rơi dự đoán):</b> Để đánh giá <code>P</code> bằng bất đẳng thức trung bình cộng – trung bình nhân AM-GM (Cauchy) <code>u + v ≥ 2√(uv)</code> sao cho khử được <code>x, y</code> ở dưới mẫu, ta ghép ${frac('4', 'x')} với <code>k × x</code> và ghép ${frac('9', 'y')} với <code>k × y</code> (cùng một hệ số <code>k &gt; 0</code> để lát nữa gom thành <code>k(x + y) = 5k</code>!). Tìm <code>k</code> ngoài giấy nháp: dấu bằng xảy ra khi <code>kx<sup>2</sup> = 4 ⇒ x = 2 ÷ √k</code> và <code>ky<sup>2</sup> = 9 ⇒ y = 3 ÷ √k</code>; thay vào <code>x + y = 5</code> được <code>5 ÷ √k = 5 ⇒ k = 1</code>!</p>
      <p><b>Bước 2 (Trình bày lời giải AM-GM từng cặp với hệ số chuẩn <code>k = 1</code>):</b> Với mọi <code>x &gt; 0</code> và <code>y &gt; 0</code>, áp dụng AM-GM cho hai cặp số dương rồi cộng vế theo vế:</p>
      <div class="math-block">(${frac('4', 'x')} + x) + (${frac('9', 'y')} + y) ≥ 2√(${frac('4', 'x')} × x) + 2√(${frac('9', 'y')} × y) = 2 × 2 + 2 × 3 = 10</div>
      <ul>
        <li>Vế trái của bất đẳng thức trên chính là <code>P + (x + y) = P + 5</code>, nên <code>P + 5 ≥ 10 ⇔ P ≥ 10 − 5 = 5</code>.</li>
        <li>Dấu <code>"="</code> xảy ra đồng thời ở hai ngoặc khi ${frac('4', 'x')} = <code>x</code> (tức <code>x = 2</code>) và ${frac('9', 'y')} = <code>y</code> (tức <code>y = 3</code>), tổng <code>2 + 3 = 5</code> khớp khít giả thiết!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kỹ thuật ghép cặp AM-GM với trọng số <code>k = 1</code> cho kết quả <code>min P = 5</code> tại <code>(x, y) = (2, 3)</code>, đồng nhất 100% với Bổ đề Cộng mẫu Titu ở Cách 1: đáp số là <b>5</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phương pháp Rút thế một biến đưa về Hiệu bình phương không âm thuần Lớp 8):</b> Ngay cả khi học sinh chưa học bất kỳ bất đẳng thức cổ điển nào (không dùng Titu, không dùng AM-GM), bài toán vẫn giải gọn gàng 100% bằng kiến thức phân thức đại số Lớp 8! Từ <code>x + y = 5</code> và <code>x &gt; 0, y &gt; 0</code>, ta rút <code>y = 5 − x</code> với điều kiện miền xác định <code>0 &lt; x &lt; 5</code> (khi đó mẫu số chung <code>x(5 − x) &gt; 0</code> luôn dương).</p>
      <p><b>Bước 2 (Biến đổi hiệu <code>P − 5</code> thành bình phương của nhị thức chia cho mẫu dương):</b> Thay <code>y = 5 − x</code> vào <code>P</code> và xét trực tiếp hiệu số <code>P − 5</code> từng bước quy đồng không nhảy dòng:</p>
      <div class="math-block">P − 5 = ${frac('4', 'x')} + ${frac('9', '5 − x')} − 5 = ${frac('4(5 − x) + 9x − 5x(5 − x)', 'x(5 − x)')} = ${frac('5x<sup>2</sup> − 20x + 20', 'x(5 − x)')} = ${frac('5(x − 2)<sup>2</sup>', 'x(5 − x)')}</div>
      <ul>
        <li>Kiểm tra khai triển tử số: <code>4(5 − x) + 9x − 5x(5 − x) = 20 − 4x + 9x − 25x + 5x<sup>2</sup> = 5x<sup>2</sup> − 20x + 20 = 5(x<sup>2</sup> − 4x + 4) = 5(x − 2)<sup>2</sup></code>.</li>
        <li>Vì <code>5(x − 2)<sup>2</sup> ≥ 0</code> và mẫu <code>x(5 − x) &gt; 0</code> với mọi <code>0 &lt; x &lt; 5</code> nên <code>P − 5 ≥ 0 ⇔ P ≥ 5</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phân thức <code>5(x − 2)<sup>2</sup> ÷ [x(5 − x)]</code> triệt tiêu bằng <code>0</code> khi và chỉ khi <code>x − 2 = 0 ⇔ x = 2</code> (thuộc khoảng <code>(0, 5)</code>, kéo theo <code>y = 5 − 2 = 3</code>). Ba cách giải hoàn toàn độc lập đều chốt cứng <code>min P =</code> <b>5</b>.</p>
    `
  });

  /* [305-2] L8 • CĐ 04 — Đề 2 (Thi vào 10 Chuyên Toán): Chọn Điểm Rơi Bị Ép Tại Biên x ≥ 3 */
  upgradeDetailedV26('305-2', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị nhỏ nhất của biểu thức <code>Q</code> là <b>15</b> (đạt tại biên <code>x = 3</code>). Vì điểm cân bằng tự do <code>x = 1.5</code> nằm ngoài miền <code>x ≥ 3</code>, ta tách điểm rơi tại biên <code>Q = (x + 9/x) + 3x ≥ 6 + 9 = 15</code>.`,
    answerCalcHtml: `Tách <code>4x = x + 3x</code> trên miền <code>x ≥ 3</code>: <code>Q = (x + 9/x) + 3x ≥ 2√(x × 9/x) + 3 × 3 = 6 + 9 = 15</code>, dấu bằng đạt tại <code>x = 3</code>.`,
    answerVerifyHtml: `Thay biên <code>x = 3</code> vào biểu thức gốc: <code>Q(3) = 4 × 3 + 9/3 = 12 + 3 = 15</code>; thử tại <code>x = 4.5 &gt; 3</code> được <code>Q(4.5) = 18 + 2 = 20 &gt; 15</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện bẫy điểm rơi tự do bị loại và khóa điểm rơi thực tế tại biên <code>x = 3</code>):</b> Nếu học sinh áp dụng máy móc bất đẳng thức AM-GM cho trực tiếp hai số hạng của đề bài <code>4x + </code>${frac('9', 'x')} ≥ <code>2√(4x × </code>${frac('9', 'x')}<code>) = 2√36 = 12</code>, kết quả <code>12</code> sẽ bị <b>0 điểm hoàn toàn</b>! Hãy kiểm tra vì sao:</p>
      <ul>
        <li>Đẳng thức của đánh giá thô trên chỉ xảy ra khi <code>4x = </code>${frac('9', 'x')} ⇔ <code>4x<sup>2</sup> = 9 ⇔ x = 1.5</code> (với <code>x &gt; 0</code>).</li>
        <li>Nhưng giả thiết đề bài ràng buộc <b><code>x ≥ 3</code></b>! Giá trị <code>x = 1.5</code> nằm ngoài miền cho phép nên biểu thức không bao giờ chạm xuống <code>12</code> được.</li>
        <li>Khi <code>x</code> tăng dần từ <code>3</code> trở lên, hạng tử tuyến tính <code>4x</code> tăng rất nhanh trong khi ${frac('9', 'x')} giảm chậm, nên giá trị nhỏ nhất của <code>Q</code> phải rơi ngay tại mốc biên <b><code>x = 3</code></b> (nơi <code>Q(3) = 4 × 3 + 3 = 15</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Điểm rơi thực tế của bài toán nằm tại biên <code>x = 3</code> với giá trị mục tiêu <code>Q = 15</code>.</p>
      <p><b>Bước 2 (Tách hệ số của <code>4x</code> để đồng bộ dấu <code>"="</code> của AM-GM đúng tại <code>x = 3</code>):</b> Để ghép cặp AM-GM khử mẫu cho phân thức ${frac('9', 'x')}, ta chỉ trích ra một phần <code>k × x</code> từ <code>4x</code> sao cho hai số hạng trong cặp AM-GM bằng nhau đúng tại <code>x = 3</code>:</p>
      <ul>
        <li>Điều kiện cân bằng tại <code>x = 3</code>: <code>k × 3 = </code>${frac('9', '3')} ⇔ <code>3k = 3 ⇔ k = 1</code>!</li>
        <li>Như vậy ta tách <code>4x = 1x + 3x</code>, gom <code>x</code> đi cặp với ${frac('9', 'x')}, còn phần dư <code>3x</code> đánh giá trực tiếp từ biên <code>x ≥ 3</code>:</li>
      </ul>
      <div class="math-block">Q = 4x + ${frac('9', 'x')} = (x + ${frac('9', 'x')}) + 3x ≥ 2√(x × ${frac('9', 'x')}) + 3 × 3 = 6 + 9 = 15</div>
      <p>✅ <b>Chốt Bước 2:</b> Nhờ phép tách điểm rơi <code>4x = x + 3x</code>, biểu thức <code>Q</code> được đánh giá chặt chẽ <code>Q ≥ 15</code> trên toàn miền <code>x ≥ 3</code>.</p>
      <p><b>Bước 3 (Kiểm tra tính cùng chiều và sự xảy ra đồng thời của dấu <code>"="</code> ở cả hai cụm):</b> Với mọi số thực <code>x ≥ 3</code> (suy ra <code>x &gt; 0</code> nên mọi căn thức và phép chia đều hợp lệ):</p>
      <ul>
        <li><b>Đánh giá cụm thứ nhất:</b> Áp dụng bất đẳng thức AM-GM cho hai số thực dương <code>x</code> và ${frac('9', 'x')}, ta có <code>x + </code>${frac('9', 'x')} ≥ <code>2√9 = 6</code>. Dấu <code>"="</code> xảy ra khi và chỉ khi <code>x = </code>${frac('9', 'x')} ⇔ <code>x<sup>2</sup> = 9 ⇔ x = 3</code> (vì <code>x &gt; 0</code>).</li>
        <li><b>Đánh giá cụm thứ hai:</b> Nhân hai vế của giả thiết <code>x ≥ 3</code> với số dương <code>3</code> được <code>3x ≥ 9</code>. Dấu <code>"="</code> cũng xảy ra khi và chỉ khi <code>x = 3</code>!</li>
        <li>Cộng hai bất đẳng thức cùng chiều <code>≥</code> có chung điểm đạt dấu bằng <code>x = 3</code>, ta khẳng định <code>Q ≥ 6 + 9 = 15</code> và đẳng thức <code>Q = 15</code> xảy ra khi và chỉ khi <code>x = 3</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cả hai bất đẳng thức thành phần đều khớp dấu bằng duy nhất tại <code>x = 3</code>, khóa cứng <code>min Q = 15</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 3</code> trực tiếp vào biểu thức đề bài: <code>Q(3) = 4 × 3 + </code>${frac('9', '3')} = <code>12 + 3 = 15</code>. Thử thêm hai điểm lớn hơn trong miền <code>x ≥ 3</code>: tại <code>x = 4</code> có <code>Q(4) = 16 + 2.25 = 18.25 &gt; 15</code>; tại <code>x = 9</code> có <code>Q(9) = 36 + 1 = 37 &gt; 15</code>. Vậy giá trị nhỏ nhất của <code>Q</code> trên miền <code>x ≥ 3</code> bằng <b>15</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Xét hiệu Phân tích nhân tử <code>Q − 15</code> không cần nhớ mẹo tách hệ số AM-GM):</b> Trong phòng thi tuyển sinh vào lớp 10 Chuyên, nếu lỡ quên kỹ thuật tách điểm rơi, ta vẫn có cách giải Đại số Lớp 8 tuyệt đối chắc chắn: thay biên <code>x = 3</code> vào tính trước giá trị dự đoán <code>Q(3) = 4 × 3 + 9 ÷ 3 = 15</code>, rồi quy đồng trực tiếp hiệu số <code>Q − 15</code>!</p>
      <p><b>Bước 2 (Quy đồng và đặt nhân tử chung <code>(x − 3)</code> trên tử số):</b> Vì <code>x ≥ 3 &gt; 0</code>, khi tồn tại nghiệm <code>x = 3</code> làm hiệu <code>Q − 15</code> bằng <code>0</code> thì tử số của hiệu chắc chắn chia hết cho đa thức <code>(x − 3)</code>! Ta tách hạng tử giữa <code>−15x = −12x − 3x</code> để nhóm nhân tử từng dòng:</p>
      <div class="math-block">Q − 15 = 4x + ${frac('9', 'x')} − 15 = ${frac('4x<sup>2</sup> − 15x + 9', 'x')} = ${frac('4x(x − 3) − 3(x − 3)', 'x')} = ${frac('(x − 3)(4x − 3)', 'x')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Xét dấu từng thành phần của phân thức ở Bước 2 với mọi <code>x ≥ 3</code>:</p>
      <ul>
        <li>Nhân tử thứ nhất: từ <code>x ≥ 3</code> suy ra <code>x − 3 ≥ 0</code> (bằng <code>0</code> khi và chỉ khi <code>x = 3</code>).</li>
        <li>Nhân tử thứ hai và mẫu số: vì <code>x ≥ 3</code> nên <code>4x − 3 ≥ 4 × 3 − 3 = 9 &gt; 0</code> và mẫu <code>x ≥ 3 &gt; 0</code>.</li>
      </ul>
      <p>Suy ra phân thức <code>(x − 3)(4x − 3) ÷ x ≥ 0 ⇔ Q ≥ 15</code> với mọi <code>x ≥ 3</code>, dấu bằng chỉ đạt tại <code>x = 3</code>. Cách xét hiệu kiểm chứng 100% đáp số <b>15</b>.</p>
    `
  });

  /* [305-3] L8 • CĐ 04 — Đề 3 (Đề HSG Toán 8–9 & Thi Chuyên 2025): Chọn Điểm Rơi Lệch Hệ Số a + 2b = 8 */
  upgradeDetailedV26('305-3', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị nhỏ nhất của biểu thức <code>Q</code> là <b>4</b>. Nhân đồng bộ tử và mẫu phân thức sau với <code>2</code> rồi áp dụng Bổ đề Titu cùng giả thiết <code>a + 2b = 8</code> được <code>Q = 2(1<sup>2</sup>/a + 3<sup>2</sup>/(2b)) ≥ 2 × 16 ÷ 8 = 4</code> tại <code>(a, b) = (2, 3)</code>.`,
    answerCalcHtml: `Viết <code>Q = 2/a + 18/(2b) = 2(1<sup>2</sup>/a + 3<sup>2</sup>/(2b))</code>; theo Bổ đề Titu <code>Q ≥ 2 × (1 + 3)<sup>2</sup>/(a + 2b) = 32/8 = 4</code> khi <code>a = 2, b = 3</code>.`,
    answerVerifyHtml: `Thay <code>a = 2, b = 3</code> vào đề gốc: <code>a + 2b = 8</code> và <code>Q = 2/2 + 9/3 = 4</code>; thử cặp <code>(4, 2)</code> được <code>Q = 0.5 + 4.5 = 5 &gt; 4</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Biến đổi đồng bộ mẫu số để khớp khít với tổng ràng buộc lệch hệ số <code>a + 2b = 8</code>):</b> Quan sát biểu thức <code>Q = </code>${frac('2', 'a')} + ${frac('9', 'b')} dưới điều kiện <code>a + 2b = 8</code> (với <code>a &gt; 0, b &gt; 0</code>): ở giả thiết, ẩn <code>a</code> đi với hệ số <code>1</code> còn ẩn <code>b</code> đi với hệ số <code>2</code>. Nếu ta cộng trực tiếp hai mẫu hiện tại của <code>Q</code> thì chỉ được <code>a + b</code> (không thay được số <code>8</code> vào!). Chìa khóa mở khóa bài toán là làm xuất hiện mẫu số <code>2b</code> ở phân thức thứ hai:</p>
      <ul>
        <li>Nhân cả tử và mẫu của phân thức ${frac('9', 'b')} với <code>2</code>: ta có ${frac('9', 'b')} = ${frac('9 × 2', 'b × 2')} = ${frac('18', '2b')}.</li>
        <li>Khi đó biểu thức trở thành <code>Q = </code>${frac('2', 'a')} + ${frac('18', '2b')}, tổng hai mẫu số bây giờ là <code>a + 2b = 8</code> khớp 100% với giả thiết!</li>
        <li>Đặt tiếp thừa số chung <code>2</code> của hai tử số <code>2</code> và <code>18</code> ra ngoài ngoặc: bên trong còn lại hai tử số chính phương tuyệt đẹp là <code>1 = 1<sup>2</sup></code> và <code>9 = 3<sup>2</sup></code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Biểu thức <code>Q</code> được chuẩn hóa thành <code>Q = 2 × (</code>${frac('1<sup>2</sup>', 'a')} + ${frac('3<sup>2</sup>', '2b')}<code>)</code> với hai mẫu dương có tổng không đổi <code>a + 2b = 8</code>.</p>
      <p><b>Bước 2 (Áp dụng Bổ đề Cộng mẫu Titu trên hai mẫu số dương <code>X = a</code> và <code>Y = 2b</code>):</b> Vì <code>a &gt; 0</code> và <code>b &gt; 0</code> nên cả hai mẫu <code>X = a &gt; 0</code> và <code>Y = 2b &gt; 0</code> đều thực dương. Áp dụng bất đẳng thức cộng mẫu ${frac('u<sup>2</sup>', 'X')} + ${frac('v<sup>2</sup>', 'Y')} ≥ ${frac('(u + v)<sup>2</sup>', 'X + Y')} (chứng minh tương đương <code>(uY − vX)<sup>2</sup> ≥ 0</code>) với <code>u = 1, v = 3</code>:</p>
      <div class="math-block">Q = 2 × (${frac('1<sup>2</sup>', 'a')} + ${frac('3<sup>2</sup>', '2b')}) ≥ 2 × ${frac('(1 + 3)<sup>2</sup>', 'a + 2b')} = 2 × ${frac('4<sup>2</sup>', '8')} = 2 × ${frac('16', '8')} = 2 × 2 = 4</div>
      <p>✅ <b>Chốt Bước 2:</b> Với mọi số thực dương <code>a, b</code> thỏa mãn <code>a + 2b = 8</code>, ta luôn có <code>Q ≥ 4</code>.</p>
      <p><b>Bước 3 (Giải hệ phương trình điều kiện dấu <code>"="</code> tìm cặp điểm rơi <code>(a, b)</code>):</b> Để xác nhận giá trị <code>4</code> hoàn toàn đạt được, ta giải hệ gồm điều kiện dấu bằng của Bổ đề Titu và phương trình giả thiết:</p>
      <ul>
        <li>Điều kiện dấu bằng của bổ đề: ${frac('1', 'a')} = ${frac('3', '2b')}. Nhân chéo hai vế với tích dương <code>2ab &gt; 0</code> thu được <code>2b = 3a</code>.</li>
        <li>Thế <code>2b = 3a</code> trực tiếp vào phương trình giả thiết <code>a + 2b = 8</code>: ta được <code>a + 3a = 8 ⇔ 4a = 8 ⇔ a = 2</code>.</li>
        <li>Thay <code>a = 2</code> ngược lại vào <code>2b = 3a</code>: ta có <code>2b = 3 × 2 = 6 ⇔ b = 3</code>.</li>
        <li>Đối chiếu điều kiện xác định: cả <code>a = 2 &gt; 0</code> và <code>b = 3 &gt; 0</code> đều là số thực dương hợp lệ.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Dấu bằng <code>Q = 4</code> xảy ra khi và chỉ khi <code>a = 2</code> và <code>b = 3</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>(a, b) = (2, 3)</code> vào đề gốc: điều kiện <code>a + 2b = 2 + 2 × 3 = 2 + 6 = 8</code> (thỏa mãn!) và <code>Q = </code>${frac('2', '2')} + ${frac('9', '3')} = <code>1 + 3 = 4</code>. Kiểm chứng thêm tại cặp dương khác <code>(a, b) = (4, 2)</code> (cũng có <code>4 + 2 × 2 = 8</code>): <code>Q = </code>${frac('2', '4')} + ${frac('9', '2')} = <code>0.5 + 4.5 = 5 &gt; 4</code>. Vậy giá trị nhỏ nhất của <code>Q</code> bằng <b>4</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kỹ thuật tìm trọng số <code>k</code> để ghép cặp AM-GM theo đúng tỷ lệ giả thiết <code>1a + 2b</code>):</b> Muốn dùng bất đẳng thức AM-GM (Cauchy) khử mẫu <code>a, b</code> mà lát nữa cộng lại xuất hiện đúng cụm <code>a + 2b</code>, ta phải ghép ${frac('2', 'a')} với <code>k × a</code> và ghép ${frac('9', 'b')} với <code>k × (2b)</code> (cùng hằng số dương <code>k</code>!). Tìm nhanh <code>k</code> ngoài nháp: dấu bằng đòi hỏi <code>ka<sup>2</sup> = 2</code> và <code>2kb<sup>2</sup> = 9</code> ⇒ chia hai vế được <code>a<sup>2</sup> ÷ (2b<sup>2</sup>) = 2 ÷ 9 ⇒ a ÷ b = 2 ÷ 3</code>; kết hợp <code>a + 2b = 8</code> cho <code>a = 2, b = 3</code> và <code>k = 2 ÷ 2<sup>2</sup> = </code>${frac('1', '2')}!</p>
      <p><b>Bước 2 (Trình bày lời giải AM-GM sáng rõ với <code>k = 1/2</code>):</b> Với mọi <code>a &gt; 0, b &gt; 0</code>, áp dụng AM-GM cho từng cặp số thực dương:</p>
      <ul>
        <li>Cặp thứ nhất: ${frac('2', 'a')} + ${frac('a', '2')} ≥ <code>2√(</code>${frac('2', 'a')} × ${frac('a', '2')}<code>) = 2√1 = 2</code> (dấu bằng khi <code>a<sup>2</sup> = 4 ⇔ a = 2</code>).</li>
        <li>Cặp thứ hai: ${frac('9', 'b')} + <code>b</code> ≥ <code>2√(</code>${frac('9', 'b')} × <code>b) = 2√9 = 6</code> (dấu bằng khi <code>b<sup>2</sup> = 9 ⇔ b = 3</code>).</li>
      </ul>
      <div class="math-block">Q + ${frac('a + 2b', '2')} = (${frac('2', 'a')} + ${frac('a', '2')}) + (${frac('9', 'b')} + b) ≥ 2 + 6 = 8 &nbsp;⇒&nbsp; Q ≥ 8 − ${frac('8', '2')} = 4</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>a + 2b = 8</code> vào cụm cộng mượn <code>(a + 2b) ÷ 2 = 4</code> rồi chuyển vế, ta thu được <code>Q ≥ 8 − 4 = 4</code>, đạt dấu bằng đồng thời tại <code>a = 2, b = 3</code>. Hai phương pháp Titu và AM-GM khớp nhau tuyệt đối ở đáp số <code>min Q =</code> <b>4</b>.</p>
    `
  });

  /* [305-4] L8 • CĐ 04 — Đề 4 (Thử Thách Khó Hơn): Cực Trị Kết Hợp Tổng Bình Phương & Nghịch Đảo Tích xy */
  upgradeDetailedV26('305-4', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị nhỏ nhất của <code>S</code> là <b>7</b>. Với <code>x, y &gt; 0</code> thỏa mãn <code>x + y = 2</code>, ta có <code>x<sup>2</sup> + y<sup>2</sup> ≥ 2</code> và <code>5/(xy) ≥ 5</code> (vì <code>xy ≤ 1</code>), cộng lại đạt cực tiểu <code>2 + 5 = 7</code> tại <code>x = y = 1</code>.`,
    answerCalcHtml: `Từ <code>x + y = 2</code> suy ra <code>x<sup>2</sup> + y<sup>2</sup> ≥ 2</code> và <code>0 &lt; xy ≤ 1 ⇒ 5/(xy) ≥ 5</code>, cộng hai vế cùng chiều được <code>S ≥ 2 + 5 = 7</code>.`,
    answerVerifyHtml: `Thay <code>x = y = 1</code> vào đề gốc: <code>x + y = 2</code> và <code>S = 1<sup>2</sup> + 1<sup>2</sup> + 5/(1 × 1) = 7</code>; thử cặp <code>(0.5, 1.5)</code> được <code>S = 2.5 + 20/3 ≈ 9.17 &gt; 7</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc hai bất đẳng thức cơ sở từ hằng đẳng thức <code>(x − y)<sup>2</sup> ≥ 0</code>):</b> Biểu thức <code>S = x<sup>2</sup> + y<sup>2</sup> + </code>${frac('5', 'xy')} kết hợp cả bậc hai trên tử lẫn tích <code>xy</code> dưới mẫu. Rất nhiều học sinh bị vướng bẫy ghép trực tiếp AM-GM giữa <code>x<sup>2</sup> + y<sup>2</sup></code> với ${frac('5', 'xy')} (dẫn tới lệch điểm rơi vì <code>2 = 5</code> vô lý!). Thay vào đó, vì đề bài đối xứng hoàn toàn giữa <code>x</code> và <code>y</code> với <code>x + y = 2</code>, dự đoán điểm rơi là <code>x = y = 1</code>; ta dùng hằng đẳng thức <code>(x − y)<sup>2</sup> ≥ 0 ⇔ x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0</code> để đánh giá riêng từng cụm theo đúng chiều <code>≥</code>:</p>
      <ul>
        <li><b>Đánh giá cụm tổng bình phương <code>x<sup>2</sup> + y<sup>2</sup></code>:</b> Cộng <code>x<sup>2</sup> + 2xy + y<sup>2</sup></code> vào hai vế của <code>x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0</code> được <code>2(x<sup>2</sup> + y<sup>2</sup>) ≥ (x + y)<sup>2</sup></code>. Thay <code>x + y = 2</code> vào: <code>2(x<sup>2</sup> + y<sup>2</sup>) ≥ 2<sup>2</sup> = 4 ⇔ x<sup>2</sup> + y<sup>2</sup> ≥ 2</code>.</li>
        <li><b>Đánh giá cụm nghịch đảo tích ${frac('5', 'xy')}:</b> Cộng <code>4xy</code> vào hai vế của <code>x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0</code> được <code>(x + y)<sup>2</sup> ≥ 4xy</code>. Thay <code>x + y = 2</code> vào: <code>4 ≥ 4xy ⇔ xy ≤ 1</code>. Vì <code>x &gt; 0, y &gt; 0</code> nên <code>0 &lt; xy ≤ 1</code>; lấy số dương <code>5</code> chia cho hai vế dương làm đảo chiều từ <code>≤</code> sang <code>≥</code>: ${frac('5', 'xy')} ≥ ${frac('5', '1')} = <code>5</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trên miền <code>x, y &gt; 0</code> có <code>x + y = 2</code>, ta thu được hai bất đẳng thức cùng chiều <code>x<sup>2</sup> + y<sup>2</sup> ≥ 2</code> và ${frac('5', 'xy')} ≥ <code>5</code>.</p>
      <p><b>Bước 2 (Cộng vế theo vế hai đánh giá cùng chiều <code>≥</code> để tìm chặn dưới của <code>S</code>):</b> Vì cả hai bất đẳng thức ở Bước 1 đều hướng về chiều <code>≥</code>, phép cộng vế theo vế hoàn toàn hợp pháp:</p>
      <div class="math-block">S = (x<sup>2</sup> + y<sup>2</sup>) + ${frac('5', 'xy')} ≥ ${frac('(x + y)<sup>2</sup>', '2')} + ${frac('20', '(x + y)<sup>2</sup>')} = ${frac('4', '2')} + ${frac('20', '4')} = 2 + 5 = 7</div>
      <p>✅ <b>Chốt Bước 2:</b> Tổng <code>S</code> luôn thỏa mãn <code>S ≥ 7</code> với mọi cặp số thực dương <code>(x, y)</code> có tổng bằng <code>2</code>.</p>
      <p><b>Bước 3 (Kiểm tra sự đồng bộ dấu <code>"="</code> của cả hai cụm tại điểm rơi đối xứng):</b> Để <code>S</code> thật sự đạt giá trị bằng <code>7</code>, dấu <code>"="</code> ở Bước 2 phải xảy ra đồng thời tại cả hai cụm thành phần:</p>
      <ul>
        <li>Ở cụm thứ nhất: <code>x<sup>2</sup> + y<sup>2</sup> = 2</code> xảy ra khi và chỉ khi <code>(x − y)<sup>2</sup> = 0 ⇔ x = y</code>.</li>
        <li>Ở cụm thứ hai: ${frac('5', 'xy')} = <code>5 ⇔ xy = 1</code> cũng xảy ra khi và chỉ khi <code>(x + y)<sup>2</sup> = 4xy ⇔ (x − y)<sup>2</sup> = 0 ⇔ x = y</code>!</li>
        <li>Kết hợp <code>x = y</code> với phương trình giả thiết <code>x + y = 2</code>: ta có <code>2x = 2 ⇔ x = 1</code> và <code>y = 1</code> (cả hai đều dương <code>&gt; 0</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đẳng thức <code>S = 7</code> xảy ra duy nhất khi và chỉ khi <code>x = y = 1</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 1, y = 1</code> vào biểu thức đề gốc: <code>x + y = 1 + 1 = 2</code> và <code>S = 1<sup>2</sup> + 1<sup>2</sup> + </code>${frac('5', '1 × 1')} = <code>1 + 1 + 5 = 7</code>. Thử tại một cặp lệch bất kỳ như <code>(x, y) = (0.5, 1.5)</code> có tổng bằng <code>2</code>: <code>S = 0.25 + 2.25 + </code>${frac('5', '0.75')} = <code>2.5 + </code>${frac('20', '3')} ≈ <code>9.17 &gt; 7</code>. Vậy giá trị nhỏ nhất của <code>S</code> bằng <b>7</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Đặt ẩn phụ đối xứng <code>t = xy</code> quy toàn bộ bài toán về một biến):</b> Vì cả biểu thức <code>S</code> lẫn giả thiết <code>x + y = 2</code> đều đối xứng theo <code>x, y</code>, ta có thể biểu diễn mọi đại lượng qua tích <code>t = xy</code>! Áp dụng hằng đẳng thức <code>x<sup>2</sup> + y<sup>2</sup> = (x + y)<sup>2</sup> − 2xy = 2<sup>2</sup> − 2t = 4 − 2t</code>. Đồng thời xác định miền giá trị chính xác của ẩn phụ <code>t</code>:</p>
      <ul>
        <li>Vì <code>x &gt; 0</code> và <code>y &gt; 0</code> nên <code>t = xy &gt; 0</code>.</li>
        <li>Vì <code>4t = 4xy = (x + y)<sup>2</sup> − (x − y)<sup>2</sup> = 4 − (x − y)<sup>2</sup> ≤ 4</code> nên <code>t ≤ 1</code> (đạt <code>t = 1</code> khi <code>x = y = 1</code>). Vậy <code>0 &lt; t ≤ 1</code>.</li>
      </ul>
      <p><b>Bước 2 (Xét hiệu trực tiếp <code>S − 7</code> dưới dạng phân thức theo biến <code>t ∈ (0, 1]</code>):</b> Thay <code>x<sup>2</sup> + y<sup>2</sup> = 4 − 2t</code> và <code>xy = t</code> vào <code>S</code>, ta biến đổi hiệu <code>S − 7</code> thành tích các nhân tử:</p>
      <div class="math-block">S − 7 = (4 − 2t + ${frac('5', 't')}) − 7 = ${frac('5 − 3t − 2t<sup>2</sup>', 't')} = ${frac('(1 − t)(5 + 2t)', 't')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra lại phép phân tích tử số: <code>(1 − t)(5 + 2t) = 5 + 2t − 5t − 2t<sup>2</sup> = 5 − 3t − 2t<sup>2</sup></code> (chính xác!). Trên miền <code>0 &lt; t ≤ 1</code>, ta luôn có <code>1 − t ≥ 0</code>, nhân tử <code>5 + 2t &gt; 5 &gt; 0</code> và mẫu số <code>t &gt; 0</code>, suy ra <code>S − 7 ≥ 0 ⇔ S ≥ 7</code>. Dấu bằng xảy ra khi <code>1 − t = 0 ⇔ t = 1 ⇔ x = y = 1</code>, kiểm chứng chéo khẳng định <code>min S =</code> <b>7</b>.</p>
    `
  });

  /* [303-1] L8 • CĐ 05 — Tỉ Số Cevian & Mass Points */
  upgradeDetailedV26('303-1', {
    finalAnswerHtml: `Đáp số chính thức: Diện tích tam giác <code>ABP</code> là <b>36 cm<sup>2</sup></b>. Cân bằng khối lượng tại ba đỉnh <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 6, 3)</code> cho <code>AP/AD = 9/10</code> và <code>S(ABD) = 120 ÷ 3 = 40</code>, suy ra <code>S(ABP) = 36 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Ta có <code>S(ABD) = (1/3) × 120 = 40</code> và từ Mass Points <code>AP/AD = 9/(9 + 1) = 9/10</code>, suy ra <code>S(ABP) = (9/10) × 40 = 36</code>.`,
    answerVerifyHtml: `Ba miền quanh <code>P</code> có diện tích <code>S(PAB) = 36</code>, <code>S(PBC) = 12</code>, <code>S(PCA) = 72</code>; kiểm tra <code>36 : 72 = 1 : 2</code>, <code>36 : 12 = 3 : 1</code> và <code>36 + 12 + 72 = 120</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập hệ quả nặng Mass Points tại đỉnh chung <code>C</code> để cân bằng hai cạnh <code>BC</code> và <code>AC</code>):</b> Trong hình học tam giác Olympiad, khi hai đường thẳng nối từ đỉnh (Cevian) <code>AD</code> và <code>BE</code> cắt nhau tại <code>P</code>, ta đặt các quả nặng giả tưởng <code>m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub></code> tại ba đỉnh sao cho thanh <code>BC</code> cân bằng tại điểm tựa <code>D</code> và thanh <code>AC</code> cân bằng tại điểm tựa <code>E</code>. Vì cả hai tỉ số <code>BD : DC = 1 : 2</code> và <code>AE : EC = 3 : 1</code> đều chung đỉnh <code>C</code>, ta chọn trước <b><code>m<sub>C</sub> = 3</code></b> để mọi khối lượng đều nguyên dương:</p>
      <ul>
        <li><b>Cân bằng đòn bẩy <code>BC</code> tại điểm tựa <code>D</code>:</b> Quy tắc cánh tay đòn phát biểu <code>m<sub>B</sub> × BD = m<sub>C</sub> × DC</code>. Thay số vào: <code>m<sub>B</sub> × 1 = 3 × 2 = 6 ⇒ m<sub>B</sub> = 6</code>. Khi đó tổng khối lượng của hai đầu <code>B, C</code> dồn vào điểm tựa <code>D</code> là <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub> = 6 + 3 = 9</code>.</li>
        <li><b>Cân bằng đòn bẩy <code>AC</code> tại điểm tựa <code>E</code>:</b> Áp dụng <code>m<sub>A</sub> × AE = m<sub>C</sub> × EC</code>, ta có <code>m<sub>A</sub> × 3 = 3 × 1 = 3 ⇒ m<sub>A</sub> = 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bộ khối lượng cân bằng tại ba đỉnh là <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 6, 3)</code> và khối lượng tổng hợp tại chân đường <code>D</code> là <code>m<sub>D</sub> = 9</code>.</p>
      <p><b>Bước 2 (Tìm tỉ số đoạn thẳng <code>AP : PD</code> trên thanh đòn bẩy xuyên tâm <code>AD</code>):</b> Vì giao điểm <code>P</code> nằm đồng thời trên cả hai thanh cân bằng <code>AD</code> và <code>BE</code>, nên <code>P</code> chính là trọng tâm chung của toàn hệ. Xét riêng thanh đòn bẩy <code>AD</code> nối quả nặng <code>m<sub>A</sub> = 1</code> ở đầu <code>A</code> với quả nặng <code>m<sub>D</sub> = 9</code> ở đầu <code>D</code> cân bằng tại <code>P</code>:</p>
      <div class="math-block">${frac('AP', 'PD')} = ${frac('m<sub>D</sub>', 'm<sub>A</sub>')} = ${frac('9', '1')} &nbsp;⇒&nbsp; ${frac('AP', 'AD')} = ${frac('9', '9 + 1')} = ${frac('9', '10')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Đoạn <code>AP</code> chiếm chính xác ${frac('9', '10')} tổng độ dài đường <code>AD</code>.</p>
      <p><b>Bước 3 (Chuyển đổi tỉ số đáy sang diện tích qua hai cặp tam giác chung đường cao):</b> Nhớ tính chất diện tích cơ bản Lớp 8: hai tam giác có chung chiều cao thì tỉ số diện tích bằng đúng tỉ số hai cạnh đáy tương ứng:</p>
      <ul>
        <li><b>Hạ từ tam giác lớn <code>△ABC</code> xuống <code>△ABD</code>:</b> Hai tam giác này chung đường cao hạ từ đỉnh <code>A</code> xuống đường thẳng <code>BC</code>. Vì <code>BD : DC = 1 : 2</code> nên <code>BD : BC = 1 : (1 + 2) = 1 : 3</code>, suy ra <code>S(ABD) = </code>${frac('1', '3')} × <code>S(ABC) = </code>${frac('1', '3')} × <code>120 = 40 cm<sup>2</sup></code>.</li>
        <li><b>Hạ từ <code>△ABD</code> xuống tam giác mục tiêu <code>△ABP</code>:</b> Hai tam giác này chung đường cao hạ từ đỉnh <code>B</code> xuống đường thẳng <code>AD</code>. Vì <code>AP : AD = 9 : 10</code> nên <code>S(ABP) = </code>${frac('9', '10')} × <code>S(ABD) = </code>${frac('9', '10')} × <code>40 = 9 × 4 = 36 cm<sup>2</sup></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác <code>ABP</code> tính được bằng <code>36 cm<sup>2</sup></code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta khôi phục diện tích toàn bộ các mảnh con quanh <code>P</code> để kiểm chứng chéo: <code>S(PBD) = S(ABD) − S(ABP) = 40 − 36 = 4</code>; do <code>DC = 2BD</code> nên <code>S(PCD) = 2 × 4 = 8</code>, suy ra <code>S(PBC) = 4 + 8 = 12</code>; phần còn lại <code>S(PCA) = 120 − 36 − 12 = 72</code>. Kiểm tra hai giả thiết: <code>S(PAB) : S(PCA) = 36 : 72 = 1 : 2 = BD : DC</code> và <code>S(PAB) : S(PBC) = 36 : 12 = 3 : 1 = AE : EC</code> (khớp 100%!). Vậy diện tích tam giác <code>ABP</code> là <b>36</b> <code>cm<sup>2</sup></code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Tỉ số Diện tích 3 miền — Chuẩn tự luận Học sinh giỏi Lớp 8):</b> Không cần dùng khái niệm vật lý khối lượng, ta chứng minh trực tiếp bằng tỉ số diện tích. Xét đường thẳng <code>AD</code> đi qua <code>P</code> cắt cạnh <code>BC</code> tại <code>D</code>: cặp <code>(△ABD, △ACD)</code> chung đường cao từ <code>A</code> và cặp <code>(△PBD, △PCD)</code> chung đường cao từ <code>P</code> xuống <code>BC</code>. Áp dụng tính chất dãy tỉ số bằng nhau Lớp 7 (tử trừ tử trên mẫu trừ mẫu):</p>
      <div class="math-block">${frac('BD', 'DC')} = ${frac('S(ABD)', 'S(ACD)')} = ${frac('S(PBD)', 'S(PCD)')} = ${frac('S(ABD) − S(PBD)', 'S(ACD) − S(PCD)')} = ${frac('S(PAB)', 'S(PCA)')}</div>
      <p><b>Bước 2 (Thiết lập hệ phương trình bậc nhất cho 3 miền diện tích quanh <code>P</code>):</b> Đặt <code>S<sub>1</sub> = S(PBC)</code>, <code>S<sub>2</sub> = S(PCA)</code> và <code>S<sub>3</sub> = S(PAB)</code>. Ba tam giác này ghép khít không chồng lấn tạo thành <code>△ABC</code> nên <code>S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = 120</code>:</p>
      <ul>
        <li>Áp dụng bổ đề Bước 1 cho cát tuyến <code>AD</code>: ${frac('S<sub>3</sub>', 'S<sub>2</sub>')} = ${frac('BD', 'DC')} = ${frac('1', '2')} ⇒ <code>S<sub>2</sub> = 2S<sub>3</sub></code>.</li>
        <li>Áp dụng tương tự cho cát tuyến <code>BE</code> cắt <code>AC</code> tại <code>E</code>: ${frac('S<sub>3</sub>', 'S<sub>1</sub>')} = ${frac('AE', 'EC')} = ${frac('3', '1')} ⇒ <code>S<sub>3</sub> = 3S<sub>1</sub></code>, kéo theo <code>S<sub>2</sub> = 2 × (3S<sub>1</sub>) = 6S<sub>1</sub></code>.</li>
        <li>Thay tất cả theo ẩn <code>S<sub>1</sub></code> vào phương trình tổng: <code>S<sub>1</sub> + 6S<sub>1</sub> + 3S<sub>1</sub> = 10S<sub>1</sub> = 120 ⇒ S<sub>1</sub> = 12 cm<sup>2</sup></code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <code>S<sub>1</sub> = 12 cm<sup>2</sup></code>, ta tính ngay được <code>S(ABP) = S<sub>3</sub> = 3 × 12 = 36 cm<sup>2</sup></code> và <code>S<sub>2</sub> = 6 × 12 = 72 cm<sup>2</sup></code>. Tổng <code>12 + 72 + 36 = 120 cm<sup>2</sup></code> trùng khít 100% với lời giải Mass Points ở Cách 1, chốt đáp số <b>36</b> <code>cm<sup>2</sup></code>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Định lý Menelaus kèm chứng minh bằng đường song song Thales Lớp 8):</b> Xét tam giác <code>△ADC</code> bị cắt bởi đường thẳng cát tuyến thẳng hàng <code>B – P – E</code> (trong đó <code>B</code> nằm trên tia đối của cạnh <code>DC</code>, <code>P</code> thuộc cạnh <code>AD</code>, và <code>E</code> thuộc cạnh <code>AC</code>). Để chứng minh và áp dụng Định lý Menelaus thuần Lớp 8, từ <code>E</code> ta kẻ <code>EK ∥ BC</code> (<code>K ∈ AD</code>). Theo hệ quả Thales trong <code>△ADC</code> với <code>AE : EC = 3 : 1</code> (nên <code>AE : AC = 3 : 4</code>) và <code>DC = 2BD</code>:</p>
      <ul>
        <li><code>EK = </code>${frac('AE', 'AC')} × <code>DC = </code>${frac('3', '4')} × <code>(2BD) = </code>${frac('3', '2')}<code>BD</code>; đồng thời <code>AK : KD = AE : EC = 3 : 1</code>.</li>
        <li>Trong hình đồng hồ cát <code>BD ∥ EK</code> cắt nhau tại <code>P</code>: ${frac('AP', 'PD')} nhận được trực tiếp từ tích Menelaus xoay vòng quanh <code>△ADC</code>!</li>
      </ul>
      <div class="math-block">${frac('CB', 'BD')} × ${frac('DP', 'PA')} × ${frac('AE', 'EC')} = 1 &nbsp;⇒&nbsp; ${frac('3', '1')} × ${frac('DP', 'PA')} × ${frac('3', '1')} = 1 &nbsp;⇒&nbsp; ${frac('PA', 'DP')} = 9</div>
      <p><b>Bước 2 (Kiểm tra tỉ số Menelaus bằng Thales và suy ra diện tích <code>S(ABP)</code>):</b> Thật vậy, vì <code>CB = CD + DB = 2BD + BD = 3BD</code> nên ${frac('CB', 'BD')} = <code>3</code>; đối chiếu qua <code>EK ∥ BD</code> ta cũng có <code>PD : PK = BD : EK = 2 : 3 ⇒ PD = </code>${frac('2', '5')}<code>KD = </code>${frac('2', '5')} × ${frac('1', '4')}<code>AD = </code>${frac('1', '10')}<code>AD ⇒ PA = </code>${frac('9', '10')}<code>AD</code> (tức <code>PA : DP = 9 : 1</code>!). Nhân với <code>S(ABD) = </code>${frac('1', '3')} × <code>120 = 40 cm<sup>2</sup></code> được <code>S(ABP) = </code>${frac('9', '10')} × <code>40 = 36 cm<sup>2</sup></code>.</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả ba công cụ kinh điển của hình học phẳng Olympiad — Trọng tâm khối lượng Mass Points, Bổ đề tỉ số diện tích, và Định lý cát tuyến Menelaus — đều dẫn về đúng tỉ số <code>AP : AD = 9 : 10</code> và diện tích <b>36</b> <code>cm<sup>2</sup></code>.</p>
    `
  });

  /* [303-2] L8 • CĐ 05 — Đề 2 (AIME & Định Lý Ceva): Tìm Tỉ Số Chia Cạnh Thứ Ba Khi Nối Tia CP */
  upgradeDetailedV26('303-2', {
    finalAnswerHtml: `Đáp số chính thức: Tỉ số <code>AF / FB</code> bằng <b>6</b> (tức <code>AF : FB = 6 : 1</code>). Áp dụng Bổ đề Cát tuyến Diện tích (hoặc Định lý đồng quy Ceva) cho ba đường <code>AD, BE, CF</code> đồng quy tại <code>P</code> thu được <code>AF/FB = (DC/BD) × (AE/EC) = 2 × 3 = 6</code>.`,
    answerCalcHtml: `Theo Định lý Ceva cho ba đường <code>AD, BE, CF</code> đồng quy tại <code>P</code>: <code>(AF/FB) × (BD/DC) × (CE/EA) = 1 ⇒ (AF/FB) × (1/2) × (1/3) = 1 ⇒ AF/FB = 6</code>.`,
    answerVerifyHtml: `Đối chiếu với diện tích 3 miền đã biết ở Đề 1 là <code>S(PCA) = 72</code> và <code>S(PBC) = 12</code>: tỉ số <code>AF/FB = S(PCA)/S(PBC) = 72 ÷ 12 = 6</code> khớp tuyệt đối.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Cát tuyến Diện tích cho từng đường nối qua điểm đồng quy <code>P</code>):</b> Để giải bài toán tìm tỉ số <code>AF / FB</code> một cách bản chất nhất (tự chứng minh lại Định lý Ceva ngay trong bài làm Lớp 8!), ta thiết lập mối liên hệ giữa tỉ số chia cạnh đáy và tỉ số diện tích hai tam giác hai bên tia nối từ đỉnh qua <code>P</code>. Xét tia <code>AD</code> đi qua <code>P</code> cắt cạnh <code>BC</code> tại <code>D</code>:</p>
      <ul>
        <li>Tam giác <code>△ACD</code> và tam giác <code>△ABD</code> có chung đường cao hạ từ đỉnh <code>A</code> xuống đường thẳng <code>BC</code>, nên tỉ số diện tích bằng tỉ số hai đáy: ${frac('S(ACD)', 'S(ABD)')} = ${frac('DC', 'BD')}.</li>
        <li>Tam giác nhỏ <code>△PCD</code> và tam giác nhỏ <code>△PBD</code> cũng có chung đường cao hạ từ <code>P</code> xuống <code>BC</code>, nên: ${frac('S(PCD)', 'S(PBD)')} = ${frac('DC', 'BD')}.</li>
        <li>Áp dụng tính chất dãy tỉ số bằng nhau (hiệu hai tử chia hiệu hai mẫu, với <code>S(ABD) &gt; S(PBD)</code>): vì <code>S(ACD) − S(PCD) = S(PCA)</code> và <code>S(ABD) − S(PBD) = S(PAB)</code>, ta chứng minh được đẳng thức vàng: ${frac('S(PCA)', 'S(PAB)')} = ${frac('DC', 'BD')}!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đường thẳng nối từ một đỉnh qua điểm trong <code>P</code> chia cạnh đối diện theo tỉ số bằng đúng tỉ số diện tích của hai tam giác kề hai bên tia đó.</p>
      <p><b>Bước 2 (Áp dụng đồng loạt bổ đề cho cả ba tia đồng quy <code>AD, BE, CF</code> tại <code>P</code>):</b> Lặp lại hoàn toàn tương tự lập luận ở Bước 1 cho tia <code>BE</code> cắt cạnh <code>AC</code> tại <code>E</code> và tia <code>CF</code> cắt cạnh <code>AB</code> tại <code>F</code>, ta thu được bộ ba tỉ số diện tích xoay vòng quanh giao điểm <code>P</code>:</p>
      <div class="math-block">${frac('S(PCA)', 'S(PAB)')} = ${frac('DC', 'BD')} = ${frac('2', '1')} = 2; &nbsp;&nbsp; ${frac('S(PAB)', 'S(PBC)')} = ${frac('AE', 'EC')} = ${frac('3', '1')} = 3; &nbsp;&nbsp; ${frac('AF', 'FB')} = ${frac('S(PCA)', 'S(PBC)')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Tỉ số cần tìm ${frac('AF', 'FB')} đã được quy về tỉ số hai miền diện tích ${frac('S(PCA)', 'S(PBC)')}.</p>
      <p><b>Bước 3 (Nhân bắc cầu hai tỉ số diện tích để triệt tiêu đại lượng trung gian <code>S(PAB)</code>):</b> Quan sát ba biểu thức ở Bước 2, diện tích miền <code>S(PAB) &gt; 0</code> đóng vai trò cầu nối xuất hiện ở mẫu số của tỉ số thứ nhất và ở tử số của tỉ số thứ hai:</p>
      <ul>
        <li>Tách tỉ số mục tiêu qua cầu nối <code>S(PAB)</code>: ${frac('AF', 'FB')} = ${frac('S(PCA)', 'S(PBC)')} = ${frac('S(PCA)', 'S(PAB)')} × ${frac('S(PAB)', 'S(PBC)')}.</li>
        <li>Thay trực tiếp hai giá trị số từ giả thiết đề bài <code>DC : BD = 2 : 1</code> và <code>AE : EC = 3 : 1</code> vào:</li>
        <li>${frac('AF', 'FB')} = <code>2 × 3 = 6</code> (nghĩa là đoạn <code>AF</code> gấp đúng <code>6</code> lần đoạn <code>FB</code>).</li>
        <li><i>Nhận xét mở rộng:</i> Nếu nhân cả ba tỉ số dọc biên theo một chiều khép kín <code>A → F → B → D → C → E → A</code>, ta có ${frac('AF', 'FB')} × ${frac('BD', 'DC')} × ${frac('CE', 'EA')} = ${frac('S(PCA)', 'S(PBC)')} × ${frac('S(PAB)', 'S(PCA)')} × ${frac('S(PBC)', 'S(PAB)')} = <code>1</code> — đây chính là chứng minh trọn vẹn <b>Định lý Ceva</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phép nhân bắc cầu cho giá trị chính xác ${frac('AF', 'FB')} = <code>6</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên số liệu diện tích cụ thể của Đề 1 khi <code>S(ABC) = 120 cm<sup>2</sup></code>: ta đã biết <code>S(PAB) = 36</code>, <code>S(PBC) = 12</code>, <code>S(PCA) = 72</code>, suy ra ${frac('AF', 'FB')} = ${frac('72', '12')} = <code>6</code>; đồng thời kiểm tra tích xoay vòng Ceva: <code>6 × </code>${frac('1', '2')} × ${frac('1', '3')} = ${frac('6', '6')} = <code>1</code> (khớp 100%!). Vậy tỉ số ${frac('AF', 'FB')} bằng <b>6</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Gán khối lượng Mass Points tại ba đỉnh cân bằng hai đòn bẩy <code>AC</code> và <code>BC</code>):</b> Phương pháp Trọng tâm khối lượng giải bài toán tìm tỉ số trên cạnh thứ ba nhanh tới mức không cần tính bất kỳ diện tích nào! Chọn đặt tại đỉnh chung <code>C</code> quả nặng khối lượng <code>m<sub>C</sub> = 3</code>:</p>
      <ul>
        <li>Trên thanh <code>AC</code> có điểm tựa cân bằng tại <code>E</code> với <code>AE : EC = 3 : 1</code>: áp dụng quy tắc đòn bẩy <code>m<sub>A</sub> × AE = m<sub>C</sub> × EC ⇒ m<sub>A</sub> × 3 = 3 × 1 ⇒ m<sub>A</sub> = 1</code>.</li>
        <li>Trên thanh <code>BC</code> có điểm tựa cân bằng tại <code>D</code> với <code>BD : DC = 1 : 2</code>: áp dụng quy tắc đòn bẩy <code>m<sub>B</sub> × BD = m<sub>C</sub> × DC ⇒ m<sub>B</sub> × 1 = 3 × 2 ⇒ m<sub>B</sub> = 6</code>.</li>
      </ul>
      <p><b>Bước 2 (Xác định điểm tựa cân bằng <code>F</code> trên thanh thứ ba <code>AB</code>):</b> Vì <code>P</code> là giao điểm của <code>AD</code> và <code>BE</code>, điểm <code>P</code> là trọng tâm chung của hệ ba chất điểm <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 6, 3)</code>. Do đó, đường thẳng nối từ đỉnh <code>C</code> đi qua trọng tâm chung <code>P</code> cắt thanh <code>AB</code> tại <code>F</code> thì <code>F</code> bắt buộc phải là <b>tâm cân bằng của riêng thanh <code>AB</code></b>!</p>
      <div class="math-block">m<sub>A</sub> × AF = m<sub>B</sub> × FB &nbsp;⇒&nbsp; 1 × AF = 6 × FB &nbsp;⇒&nbsp; ${frac('AF', 'FB')} = ${frac('m<sub>B</sub>', 'm<sub>A</sub>')} = ${frac('6', '1')} = 6</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chú ý quy tắc nghịch đảo cánh tay đòn: quả nặng ở <code>B</code> (<code>m<sub>B</sub> = 6</code>) nặng gấp <code>6</code> lần quả nặng ở <code>A</code> (<code>m<sub>A</sub> = 1</code>), nên điểm tựa <code>F</code> phải nằm gần <code>B</code> gấp <code>6</code> lần so với <code>A</code>, tức <code>AF = 6FB</code>. Kết quả khớp hoàn toàn với Định lý Ceva ở Cách 1: đáp số bằng <b>6</b>.</p>
    `
  });

  /* [303-3] L8 • CĐ 05 — Đề 3 (2025 MATHCOUNTS Target / AMC 10): Mass Points Với Tỉ Số Cạnh Không Đối Xứng */
  upgradeDetailedV26('303-3', {
    finalAnswerHtml: `Đáp số chính thức: Diện tích tam giác <code>ABP</code> là <b>60 cm<sup>2</sup></b>. Chọn khối lượng ba đỉnh <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 3, 2)</code> thu được <code>S(ABD) = (2/5) × 180 = 72</code> và <code>AP/AD = 5/6</code>, nhân lại cho <code>S(ABP) = (5/6) × 72 = 60 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Từ <code>BD : DC = 2 : 3</code> có <code>S(ABD) = (2/5) × 180 = 72</code>; cân đòn bẩy cho <code>AP/AD = 5/(5 + 1) = 5/6 ⇒ S(ABP) = (5/6) × 72 = 60</code>.`,
    answerVerifyHtml: `Ba miền quanh <code>P</code> rộng <code>30, 90, 60</code>; kiểm tra <code>60 : 90 = 2 : 3 = BD : DC</code>, <code>30 : 60 = 1 : 2 = CE : EA</code> và tổng bằng <code>180</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chọn khối lượng thông minh tại đỉnh chung <code>C</code> để triệt tiêu toàn bộ phân số):</b> Quan sát hai giả thiết chia cạnh: trên cạnh <code>BC</code> có <code>BD : DC = 2 : 3</code> và trên cạnh <code>CA</code> có <code>CE : EA = 1 : 2</code>. Đỉnh <code>C</code> xuất hiện trong cả hai thanh đòn bẩy! Ở thanh <code>BC</code> ta cần <code>2m<sub>B</sub> = 3m<sub>C</sub></code> (muốn <code>m<sub>B</sub></code> nguyên thì <code>m<sub>C</sub></code> phải chẵn), còn ở thanh <code>CA</code> ta cần <code>1m<sub>C</sub> = 2m<sub>A</sub></code> (muốn <code>m<sub>A</sub></code> nguyên thì <code>m<sub>C</sub></code> cũng phải chẵn). Vậy ta chọn ngay <b><code>m<sub>C</sub> = 2</code></b>:</p>
      <ul>
        <li><b>Trên thanh <code>BC</code> (điểm tựa <code>D</code>, <code>BD : DC = 2 : 3</code>):</b> <code>m<sub>B</sub> × 2 = 2 × 3 = 6 ⇒ m<sub>B</sub> = 3</code>. Khối lượng tổng hợp của hai đỉnh <code>B, C</code> dồn vào điểm tựa <code>D</code> là <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub> = 3 + 2 = 5</code>.</li>
        <li><b>Trên thanh <code>CA</code> (điểm tựa <code>E</code>, <code>CE : EA = 1 : 2</code>):</b> <code>2 × 1 = m<sub>A</sub> × 2 ⇒ m<sub>A</sub> = 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hệ ba quả nặng cân bằng không phân số là <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 3, 2)</code> với khối lượng gộp tại <code>D</code> là <code>m<sub>D</sub> = 5</code>.</p>
      <p><b>Bước 2 (Xác định tỉ số đoạn <code>AP / AD</code> tại trọng tâm <code>P</code> và lập công thức diện tích):</b> Xét thanh đòn bẩy <code>AD</code> nối đầu <code>A</code> (nặng <code>m<sub>A</sub> = 1</code>) với đầu <code>D</code> (nặng <code>m<sub>D</sub> = 5</code>) cân bằng tại giao điểm <code>P</code>. Theo quy tắc bập bênh <code>m<sub>A</sub> × AP = m<sub>D</sub> × PD</code>, ta có <code>1 × AP = 5 × PD ⇔ AP : PD = 5 : 1</code>, suy ra <code>AP</code> chiếm ${frac('5', '5 + 1')} = ${frac('5', '6')} toàn đoạn <code>AD</code>:</p>
      <div class="math-block">S(ABD) = ${frac('BD', 'BC')} × S(ABC) = ${frac('2', '2 + 3')} × 180; &nbsp;&nbsp; S(ABP) = ${frac('AP', 'AD')} × S(ABD) = ${frac('5', '6')} × S(ABD)</div>
      <p>✅ <b>Chốt Bước 2:</b> Diện tích cần tìm <code>S(ABP)</code> bằng tích hai tỉ số đáy liên tiếp ${frac('2', '5')} × ${frac('5', '6')} nhân với tổng diện tích <code>S(ABC) = 180 cm<sup>2</sup></code>.</p>
      <p><b>Bước 3 (Thực hiện phép tính diện tích từng nấc có giải thích chiều cao chung):</b> Ta nhân tuần tự hai bước hạ diện tích:</p>
      <ul>
        <li><b>Nấc 1 (Tính diện tích <code>△ABD</code>):</b> Hai tam giác <code>△ABD</code> và <code>△ABC</code> có chung đường cao hạ từ <code>A</code> xuống đường thẳng <code>BC</code>. Vì <code>BD : DC = 2 : 3</code> nên <code>BD : BC = 2 : 5</code>, do đó <code>S(ABD) = </code>${frac('2', '5')} × <code>180 = 2 × 36 = 72 cm<sup>2</sup></code>.</li>
        <li><b>Nấc 2 (Tính diện tích <code>△ABP</code>):</b> Hai tam giác <code>△ABP</code> và <code>△ABD</code> có chung đường cao hạ từ <code>B</code> xuống đường thẳng <code>AD</code>. Vì <code>AP : AD = 5 : 6</code> nên <code>S(ABP) = </code>${frac('5', '6')} × <code>72 = 5 × 12 = 60 cm<sup>2</sup></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác <code>ABP</code> bằng <code>60 cm<sup>2</sup></code> (chú ý tổng quát trong Mass Points: <code>S(ABP)</code> đối diện đỉnh <code>C</code> luôn chiếm tỉ lệ đúng bằng ${frac('m<sub>C</sub>', 'm<sub>A</sub> + m<sub>B</sub> + m<sub>C</sub>')} = ${frac('2', '1 + 3 + 2')} = ${frac('1', '3')} diện tích toàn tam giác!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Tính đủ ba miền quanh <code>P</code> theo tỷ lệ khối lượng <code>1 : 3 : 2</code> trên tổng <code>180 cm<sup>2</sup></code>: <code>S(PBC) = </code>${frac('1', '6')} × <code>180 = 30 cm<sup>2</sup></code>, <code>S(PCA) = </code>${frac('3', '6')} × <code>180 = 90 cm<sup>2</sup></code>, <code>S(PAB) = </code>${frac('2', '6')} × <code>180 = 60 cm<sup>2</sup></code>. Kiểm tra: <code>S(PAB) : S(PCA) = 60 : 90 = 2 : 3 = BD : DC</code>, <code>S(PBC) : S(PAB) = 30 : 60 = 1 : 2 = CE : EA</code> và <code>30 + 90 + 60 = 180 cm<sup>2</sup></code> (khớp 100%!). Vậy diện tích tam giác <code>ABP</code> bằng <b>60</b> <code>cm<sup>2</sup></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đặt ẩn diện tích 3 miền quanh <code>P</code> chuẩn trình bày tự luận Lớp 8):</b> Gọi diện tích ba tam giác con ghép thành <code>△ABC</code> quanh giao điểm <code>P</code> lần lượt là <code>S<sub>1</sub> = S(PBC)</code>, <code>S<sub>2</sub> = S(PCA)</code> và <code>S<sub>3</sub> = S(PAB)</code> (ẩn mục tiêu cần tìm là <code>S<sub>3</sub></code>). Vì ba miền phủ kín không chồng lấn <code>△ABC</code> nên ta có phương trình tổng <code>S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = 180</code>.</p>
      <p><b>Bước 2 (Biểu diễn <code>S<sub>1</sub></code> và <code>S<sub>2</sub></code> trực tiếp qua ẩn mục tiêu <code>S<sub>3</sub></code>):</b> Áp dụng bổ đề cát tuyến diện tích (hiệu hai tam giác chung đáy) cho hai đường <code>AD</code> và <code>BE</code> đi qua <code>P</code>:</p>
      <ul>
        <li>Đường thẳng <code>AD</code> chia cạnh <code>BC</code> theo tỉ số <code>BD : DC = 2 : 3</code> ⇒ ${frac('S<sub>3</sub>', 'S<sub>2</sub>')} = ${frac('BD', 'DC')} = ${frac('2', '3')} ⇒ <code>S<sub>2</sub> = </code>${frac('3', '2')}<code>S<sub>3</sub></code>.</li>
        <li>Đường thẳng <code>BE</code> chia cạnh <code>CA</code> theo tỉ số <code>CE : EA = 1 : 2</code> ⇒ ${frac('S<sub>1</sub>', 'S<sub>3</sub>')} = ${frac('CE', 'EA')} = ${frac('1', '2')} ⇒ <code>S<sub>1</sub> = </code>${frac('1', '2')}<code>S<sub>3</sub></code>.</li>
      </ul>
      <div class="math-block">S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = ${frac('1', '2')}S<sub>3</sub> + ${frac('3', '2')}S<sub>3</sub> + S<sub>3</sub> = (${frac('4', '2')} + 1)S<sub>3</sub> = 3S<sub>3</sub> = 180 &nbsp;⇒&nbsp; S<sub>3</sub> = 60 cm<sup>2</sup></div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <code>S<sub>3</sub> = 60 cm<sup>2</sup></code>, suy ngược ra <code>S<sub>1</sub> = 30 cm<sup>2</sup></code> và <code>S<sub>2</sub> = 90 cm<sup>2</sup></code>; kiểm tra mảnh nhỏ <code>S(PBD) = (2/5) × 30 = 12</code> cộng <code>S(ABP) = 60</code> ra đúng <code>S(ABD) = 72 = (2/5) × 180</code>. Hai cách giải độc lập cùng khẳng định diện tích <code>△ABP</code> là <b>60</b> <code>cm<sup>2</sup></code>.</p>
    `
  });

  /* [303-4] L8 • CĐ 05 — Đề 4 (Thử Thách Khó Hơn): Định Lý Routh & Tam Giác Trung Tâm 1/7 Của Feynman */
  upgradeDetailedV26('303-4', {
    finalAnswerHtml: `Đáp số chính thức: Diện tích tam giác nhỏ ở chính giữa là <b>20 cm<sup>2</sup></b>. Theo Tam giác <code>1/7</code> của Feynman (trường hợp kinh điển của Định lý Routh), ba mảnh viền quanh biên mỗi mảnh chiếm <code>2/7</code> diện tích lớn nên phần lõi chiếm <code>(1 − 6/7) × 140 = 20 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Cân đòn bẩy cho <code>AP/AD = 6/7</code> nên mỗi mảnh viền rộng <code>S(ABP) = (6/7) × (1/3) × 140 = 40</code>; trừ ba mảnh viền rời nhau được <code>140 − 3 × 40 = 20</code>.`,
    answerVerifyHtml: `Đối chiếu Định lý Routh với <code>x = y = z = 1/2</code>: tỉ lệ lõi bằng <code>(1 − 1/8)<sup>2</sup> ÷ (7/4)<sup>3</sup> = (49/64) ÷ (343/64) = 1/7</code>, nhân <code>140</code> ra đúng <b>20</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tìm tỉ số giao điểm trên đường <code>AD</code> để tính diện tích một tam giác viền <code>△ABP</code>):</b> Khác với Đề 1–3, ở đây ba đoạn <code>AD, BE, CF</code> chia ba cạnh theo cùng chiều xoay vòng tỉ số <code>1 : 2</code> nên chúng <i>không đồng quy</i> (tích Ceva bằng ${frac('1', '2')} × ${frac('1', '2')} × ${frac('1', '2')} = ${frac('1', '8')} ≠ <code>1</code>!) mà đôi một cắt nhau tạo thành tam giác lõi <code>△PQR</code> ở giữa, với <code>P = AD ∩ BE</code>, <code>Q = BE ∩ CF</code>, <code>R = CF ∩ AD</code>. Xét riêng cặp đường <code>AD</code> và <code>BE</code> cắt nhau tại <code>P</code> bằng cách đặt khối lượng <code>m<sub>C</sub> = 2</code> cho riêng hệ hai cạnh <code>BC, CA</code>:</p>
      <ul>
        <li>Trên cạnh <code>BC</code> (<code>BD : DC = 1 : 2</code>): <code>m<sub>B</sub> × 1 = 2 × 2 = 4 ⇒ m<sub>B</sub> = 4</code>, khối lượng gộp tại <code>D</code> là <code>m<sub>D</sub> = 4 + 2 = 6</code>.</li>
        <li>Trên cạnh <code>CA</code> (<code>CE : EA = 1 : 2</code>): <code>m<sub>A</sub> × 2 = 2 × 1 = 2 ⇒ m<sub>A</sub> = 1</code>.</li>
        <li>Trên thanh <code>AD</code> cân bằng tại <code>P</code>: <code>AP : PD = m<sub>D</sub> : m<sub>A</sub> = 6 : 1 ⇒ AP = </code>${frac('6', '7')}<code>AD</code> và <code>PD = </code>${frac('1', '7')}<code>AD</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Giao điểm <code>P</code> chia đoạn <code>AD</code> theo tỉ số <code>AP : PD = 6 : 1</code>, tức <code>AP = </code>${frac('6', '7')}<code>AD</code>.</p>
      <p><b>Bước 2 (Tính diện tích một mảnh viền <code>△ABP</code> và suy ra hai mảnh viền đối xứng xoay vòng):</b> Vì <code>BD : DC = 1 : 2</code> nên <code>BD = </code>${frac('1', '3')}<code>BC</code>, suy ra <code>S(ABD) = </code>${frac('1', '3')}<code>S(ABC)</code>. Kết hợp tỉ số đáy <code>AP = </code>${frac('6', '7')}<code>AD</code> cho hai tam giác chung đỉnh <code>B</code>:</p>
      <div class="math-block">S(ABP) = ${frac('AP', 'AD')} × S(ABD) = ${frac('6', '7')} × ${frac('1', '3')}S(ABC) = ${frac('2', '7')}S(ABC) = ${frac('2', '7')} × 140 = 40 cm<sup>2</sup></div>
      <p>Do giả thiết hoàn toàn đối xứng khi hoán vị vòng quanh các đỉnh <code>A → B → C → A</code> (và <code>D → E → F → D</code>, <code>P → Q → R → P</code>), hai tam giác viền còn lại ôm sát hai cạnh <code>BC</code> và <code>CA</code> cũng có diện tích hệt như vậy: <code>S(BCQ) = S(CAR) = </code>${frac('2', '7')}<code>S(ABC) = 40 cm<sup>2</sup></code>.</p>
      <p>✅ <b>Chốt Bước 2:</b> Ba tam giác viền <code>△ABP</code>, <code>△BCQ</code>, <code>△CAR</code> mỗi tam giác có diện tích đúng bằng <code>40 cm<sup>2</sup></code>.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ 3 mảnh viền không chồng lấn và trừ tìm diện tích lõi <code>△PQR</code>):</b> Để phép trừ diện tích <code>S(ABC) − [S(ABP) + S(BCQ) + S(CAR)]</code> hợp lệ 100%, ta kiểm tra thứ tự các giao điểm <code>R</code> và <code>P</code> trên đoạn <code>AD</code>:</p>
      <ul>
        <li>Theo đối xứng xoay vòng, giống như <code>P</code> trên <code>AD</code> có <code>PD = </code>${frac('1', '7')}<code>AD</code> thì <code>Q</code> trên <code>BE</code> có <code>QE = </code>${frac('1', '7')}<code>BE</code> và <code>R</code> trên <code>CF</code> có <code>RF = </code>${frac('1', '7')}<code>CF</code>.</li>
        <li>Mặt khác trên đoạn <code>AD</code>, tam giác <code>△CAD</code> có diện tích ${frac('2', '3')}<code>S(ABC)</code> còn mảnh <code>△CAR</code> có diện tích ${frac('2', '7')}<code>S(ABC)</code>, nên ${frac('AR', 'AD')} = ${frac('S(CAR)', 'S(CAD)')} = ${frac('2/7', '2/3')} = ${frac('3', '7')}.</li>
        <li>So sánh vị trí dọc theo <code>AD</code>: vì <code>AR = </code>${frac('3', '7')}<code>AD &lt; </code>${frac('6', '7')}<code>AD = AP</code>, bốn điểm sắp thẳng hàng đúng thứ tự <b><code>A – R – P – D</code></b> (đoạn <code>AR = 3/7</code>, đoạn cạnh lõi <code>RP = 3/7</code>, đoạn đuôi <code>PD = 1/7</code>)!</li>
        <li>Ba mảnh viền <code>△ABP</code>, <code>△BCQ</code>, <code>△CAR</code> rời nhau từng đôi một và bao khít quanh tam giác lõi <code>△PQR</code>, suy ra: <code>S(PQR) = 140 − (40 + 40 + 40) = 140 − 120 = 20 cm<sup>2</sup></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tam giác trung tâm <code>△PQR</code> luôn chiếm đúng ${frac('1', '7')} diện tích <code>△ABC</code>, tức bằng <code>20 cm<sup>2</sup></code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Phân rã toàn bộ <code>△ABC</code> thành <code>7</code> mảnh nhỏ không chồng lấn để kiểm toán: gồm <code>1</code> tam giác lõi <code>20 cm<sup>2</sup></code>, <code>3</code> tam giác góc nhỏ <code>△BDP, △CEQ, △AFR</code> mỗi mảnh rộng ${frac('1', '7')} × <code>S(ABD) = </code>${frac('140', '21')} = ${frac('20', '3')} <code>cm<sup>2</sup></code>, và <code>3</code> tứ giác cạnh mỗi mảnh rộng <code>40 − </code>${frac('20', '3')} = ${frac('100', '3')} <code>cm<sup>2</sup></code>; cộng tổng <code>20 + 3 × (</code>${frac('20', '3')} + ${frac('100', '3')}<code>) = 20 + 120 = 140 cm<sup>2</sup></code> khớp 100%! Vậy diện tích tam giác nhỏ ở giữa bằng <b>20</b> <code>cm<sup>2</sup></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Bù trừ Diện tích 3 nhát cắt <code>1/3</code> nổi tiếng của nhà vật lý Richard Feynman):</b> Xét ba tam giác nửa biên <code>△ABD</code>, <code>△BCE</code>, <code>△CAF</code> được cắt ra bởi ba đường <code>AD, BE, CF</code>. Vì mỗi đáy <code>BD, CE, AF</code> bằng đúng ${frac('1', '3')} cạnh tương ứng của <code>△ABC</code>, mỗi tam giác đó có diện tích bằng ${frac('1', '3')}<code>S</code> (với <code>S = S(ABC) = 140 cm<sup>2</sup></code>). Nếu lấy toàn bộ tờ giấy <code>△ABC</code> khoét bỏ đi cả ba dải tam giác này để chừa lại phần lõi <code>△PQR</code> ở chính giữa, có điều gì xảy ra ở 3 góc?</p>
      <ul>
        <li>Miền lõi <code>△PQR</code> không nằm trong bất kỳ tam giác nào trong ba tam giác <code>△ABD, △BCE, △CAF</code>.</li>
        <li>Ngược lại, ba tam giác nhỏ ở góc là <code>△BDP = △ABD ∩ △BCE</code>, <code>△CEQ = △BCE ∩ △CAF</code> và <code>△AFR = △CAF ∩ △ABD</code> lại bị cắt đè lên nhau tới <b><code>2</code> lần</b>!</li>
      </ul>
      <p><b>Bước 2 (Cộng bù lại 3 tam giác góc bị trừ đúp theo Nguyên lý Bao hàm – Loại trừ):</b> Vì <code>PD = </code>${frac('1', '7')}<code>AD</code> (từ tỉ số giao điểm <code>AP : PD = 6 : 1</code>), diện tích mỗi tam giác góc nhỏ là <code>S(BDP) = </code>${frac('1', '7')}<code>S(ABD) = </code>${frac('1', '7')} × ${frac('1', '3')}<code>S = </code>${frac('1', '21')}<code>S</code>. Áp dụng công thức bù trừ diện tích:</p>
      <div class="math-block">S(PQR) = S − [S(ABD) + S(BCE) + S(CAF)] + [S(BDP) + S(CEQ) + S(AFR)] = S − 3 × ${frac('1', '3')}S + 3 × ${frac('1', '21')}S = ${frac('1', '7')}S</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>S = 140 cm<sup>2</sup></code> vào ${frac('1', '7')}<code>S</code> được <code>140 ÷ 7 = 20 cm<sup>2</sup></code>. Đối chiếu thêm với Định lý Routh tổng quát cho tỉ số <code>x = y = z = 1/2</code>: tỉ lệ lõi bằng <code>(1 − xyz)<sup>2</sup> ÷ (xy + y + 1)<sup>3</sup> = (7/8)<sup>2</sup> ÷ (7/4)<sup>3</sup> = (49/64) ÷ (343/64) = 1/7</code>, khẳng định tuyệt đối đáp số <b>20</b> <code>cm<sup>2</sup></code>.</p>
    `
  });

  /* [310-1] L8 • CĐ 06 — Nếp Gấp Origami Hình Chữ Nhật 16×12 */
  upgradeDetailedV26('310-1', {
    finalAnswerHtml: `Đáp số chính thức: Độ dài đoạn nếp gấp <code>EF</code> là <b>15 cm</b>. Đường chéo hình chữ nhật dài <code>AC = √(16<sup>2</sup> + 12<sup>2</sup>) = 20 cm</code>; đường trung trực <code>EF</code> tại trung điểm <code>M</code> tạo tam giác vuông đồng dạng <code>△AME ~ △CBA</code> cho <code>ME = 7.5 cm ⇒ EF = 15 cm</code>.`,
    answerCalcHtml: `Tính <code>AC = 20 ⇒ AM = 10</code>; từ <code>△AME ~ △CBA</code> suy ra <code>ME = 10 × 12 ÷ 16 = 7.5</code>, nhân đôi được <code>EF = 2 × 7.5 = 15</code>.`,
    answerVerifyHtml: `Kiểm chứng bằng hình thoi đối xứng <code>AECF</code>: <code>AE = 10 × 20 ÷ 16 = 12.5</code> nên <code>BE = 3.5</code>, kiểm tra Pythagore <code>EC = √(3.5<sup>2</sup> + 12<sup>2</sup>) = √156.25 = 12.5 = AE</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính độ dài đường chéo <code>AC</code> và giải mã bản chất hình học của nếp gấp Origami):</b> Xét tờ giấy hình chữ nhật <code>ABCD</code> có chiều dài <code>AB = 16 cm</code>, chiều rộng <code>BC = 12 cm</code> và góc vuông <code>∠ABC = 90°</code>. Trước hết ta áp dụng Định lý Pythagore trong tam giác vuông <code>△ABC</code> để tìm khoảng cách giữa hai đỉnh <code>A</code> và <code>C</code>:</p>
      <ul>
        <li><code>AC = √(AB<sup>2</sup> + BC<sup>2</sup>) = √(16<sup>2</sup> + 12<sup>2</sup>) = √(256 + 144) = √400 = 20 cm</code>.</li>
        <li><b>Nguyên lý gốc của phép gấp giấy Origami:</b> Khi gấp phẳng tờ giấy sao cho điểm <code>A</code> đặt trùng khít lên điểm <code>C</code>, hai nửa tờ giấy bên này và bên kia nếp gấp đối xứng gương hoàn hảo với nhau qua đường nếp gấp! Do đó, đường thẳng chứa nếp gấp <code>EF</code> bắt buộc phải là <b>đường trung trực của đoạn thẳng <code>AC</code></b>: đi qua trung điểm <code>M</code> của <code>AC</code> (<code>AM = MC = 20 ÷ 2 = 10 cm</code>) và vuông góc với <code>AC</code> tại <code>M</code> (<code>∠AME = ∠CMF = 90°</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đường chéo <code>AC = 20 cm</code> có nửa đường chéo <code>AM = 10 cm</code>, và nếp gấp <code>EF</code> vuông góc với <code>AC</code> ngay tại trung điểm <code>M</code>.</p>
      <p><b>Bước 2 (Chứng minh cặp tam giác vuông đồng dạng <code>△AME ~ △CBA</code> để tính nửa nếp gấp <code>ME</code>):</b> Gọi <code>E</code> là giao điểm của đường trung trực vừa dựng với đường thẳng chứa cạnh dài <code>AB</code>. Xét hai tam giác vuông <code>△AME</code> (vuông tại <code>M</code>) và <code>△CBA</code> (vuông tại <code>B</code>):</p>
      <ul>
        <li>Hai tam giác có chung góc nhọn tại đỉnh <code>A</code>: <code>∠MAE = ∠BAC</code>, đồng thời <code>∠AME = ∠CBA = 90°</code>.</li>
        <li>Vậy <code>△AME ~ △CBA</code> theo trường hợp góc – góc (chú ý viết đúng thứ tự đỉnh tương ứng: góc vuông <code>M ↔ B</code>, góc chung <code>A ↔ A</code>, đỉnh thứ ba <code>E ↔ C</code>!).</li>
      </ul>
      <div class="math-block">${frac('ME', 'BC')} = ${frac('AM', 'AB')} = ${frac('AE', 'AC')} &nbsp;⇒&nbsp; ME = ${frac('AM × BC', 'AB')} = ${frac('10 × 12', '16')} = 7.5 cm; &nbsp;&nbsp; AE = ${frac('10 × 20', '16')} = 12.5 cm</div>
      <p>✅ <b>Chốt Bước 2:</b> Nửa dưới của nếp gấp dài <code>ME = 7.5 cm</code> và điểm cắt <code>E</code> cách đỉnh <code>A</code> một khoảng <code>AE = 12.5 cm</code>.</p>
      <p><b>Bước 3 (Kiểm tra điều kiện biên nằm trọn trên cạnh dài và nhân đôi ra toàn đoạn <code>EF</code>):</b> Trong các bài toán gấp hình chữ nhật, một bước kiểm tra cực kỳ quan trọng là xác nhận <code>E</code> thật sự nằm trên cạnh <code>AB</code> (nếu hình chữ nhật quá dài và hẹp có thể nếp gấp cắt hai cạnh bên? Thực tế với cạnh dài <code>AB &gt; BC</code> thì trung trực đường chéo luôn cắt hai cạnh dài!):</p>
      <ul>
        <li>Vì <code>0 &lt; AE = 12.5 cm &lt; 16 cm = AB</code>, giao điểm <code>E</code> nằm trọn vẹn bên trong đoạn cạnh dài <code>AB</code>.</li>
        <li>Gọi <code>F</code> là giao điểm của đường trung trực với cạnh đối diện <code>CD</code>. Do <code>CD ∥ AB</code> nên hai góc so le trong bằng nhau <code>∠MCF = ∠MAE</code>; kết hợp <code>MC = MA = 10 cm</code> và <code>∠CMF = ∠AME = 90°</code>, suy ra <code>△CMF = △AME (g.c.g)</code>.</li>
        <li>Từ hai tam giác bằng nhau ta có <code>CF = AE = 12.5 cm &lt; 16 cm</code> (điểm <code>F</code> nằm trọn trên cạnh <code>CD</code>) và <code>MF = ME = 7.5 cm</code>.</li>
        <li>Cộng hai nửa nếp gấp: <code>EF = ME + MF = 7.5 + 7.5 = 15 cm</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đoạn thẳng nếp gấp <code>EF</code> nối từ cạnh <code>AB</code> sang cạnh <code>CD</code> có độ dài chính xác bằng <code>15 cm</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng độc lập bằng Định lý Pythagore trên tam giác vuông <code>△EBC</code> ở góc phải-dưới: đoạn còn lại <code>BE = AB − AE = 16 − 12.5 = 3.5 cm</code>; tính cạnh huyền <code>EC = √(BE<sup>2</sup> + BC<sup>2</sup>) = √(3.5<sup>2</sup> + 12<sup>2</sup>) = √(12.25 + 144) = √156.25 = 12.5 cm = AE</code> (điểm <code>A</code> gập trùng khít lên <code>C</code>!), và <code>AM<sup>2</sup> + ME<sup>2</sup> = 100 + 56.25 = 156.25 = AE<sup>2</sup></code> (khớp 100%!). Vậy độ dài đoạn nếp gấp <code>EF</code> là <b>15</b> <code>cm</code>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Đặt ẩn <code>AE = x</code> giải phương trình Pythagore và Hình thoi <code>AECF</code>):</b> Không cần dùng tam giác đồng dạng, học sinh Lớp 8 có thể giải thuần túy bằng Định lý Pythagore! Đặt <code>AE = x (cm)</code> với <code>0 &lt; x &lt; 16</code>, suy ra đoạn còn lại trên cạnh đáy là <code>BE = 16 − x</code>. Khi gấp đỉnh <code>A</code> trùng khít lên đỉnh <code>C</code>, mép giấy <code>AE</code> biến thành đoạn <code>CE</code> nên hai đoạn bằng nhau <code>CE = AE = x</code>. Áp dụng Định lý Pythagore trong tam giác vuông <code>△EBC</code> (vuông tại <code>B</code>, cạnh <code>BC = 12</code>):</p>
      <div class="math-block">(16 − x)<sup>2</sup> + 12<sup>2</sup> = x<sup>2</sup> &nbsp;⇔&nbsp; 256 − 32x + x<sup>2</sup> + 144 = x<sup>2</sup> &nbsp;⇔&nbsp; 32x = 400 &nbsp;⇔&nbsp; x = 12.5 cm</div>
      <p><b>Bước 2 (Chứng minh tứ giác <code>AECF</code> là hình thoi và tính đường chéo thứ hai <code>EF</code>):</b> Hoàn toàn đối xứng ở mép trên <code>CD</code>, khi đỉnh <code>A</code> chập vào <code>C</code> thì đoạn <code>AF</code> cũng chồng khít lên <code>CF</code>, cho <code>AF = CF = 12.5 cm</code>:</p>
      <ul>
        <li>Tứ giác <code>AECF</code> có cả bốn cạnh bằng nhau (<code>AE = EC = CF = FA = 12.5 cm</code>) nên <code>AECF</code> là một <b>hình thoi</b>.</li>
        <li>Hai đường chéo <code>AC = √(16<sup>2</sup> + 12<sup>2</sup>) = 20 cm</code> và <code>EF</code> của hình thoi vuông góc với nhau tại trung điểm <code>M</code> của mỗi đường (<code>AM = 10 cm</code>).</li>
        <li>Áp dụng Pythagore trong <code>△AME</code> vuông tại <code>M</code>: <code>ME = √(AE<sup>2</sup> − AM<sup>2</sup>) = √(12.5<sup>2</sup> − 10<sup>2</sup>) = √(156.25 − 100) = √56.25 = 7.5 cm</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhân đôi nửa đường chéo hình thoi <code>EF = 2 × ME = 2 × 7.5 = 15 cm</code> (kiểm tra thêm diện tích hình thoi bằng hai cách: <code>đáy × cao = AE × BC = 12.5 × 12 = 150 cm<sup>2</sup></code> và <code>nửa tích hai đường chéo = 20 × 15 ÷ 2 = 150 cm<sup>2</sup></code>, khớp tuyệt đối!). Đáp số chắc chắn là <b>15</b> <code>cm</code>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phương pháp Giải tích Tọa độ phẳng <code>Oxy</code> cho bài toán đồ họa máy tính):</b> Gắn hệ trục tọa độ vuông góc <code>Oxy</code> sao cho gốc tọa độ trùng với đỉnh <code>A(0, 0)</code>, tia <code>AB</code> nằm trên trục hoành <code>Ox</code> và tia <code>AD</code> nằm trên trục tung <code>Oy</code>. Khi đó tọa độ bốn đỉnh của tờ giấy hình chữ nhật <code>16 × 12</code> là <code>A(0, 0)</code>, <code>B(16, 0)</code>, <code>C(16, 12)</code> và <code>D(0, 12)</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình đường trung trực của <code>AC</code> và tìm tọa độ <code>E, F</code>):</b> Một điểm <code>P(x, y)</code> bất kỳ nằm trên đường thẳng nếp gấp khi và chỉ khi nó cách đều hai điểm đối xứng <code>A(0, 0)</code> và <code>C(16, 12)</code>, tức <code>PA<sup>2</sup> = PC<sup>2</sup></code>:</p>
      <div class="math-block">x<sup>2</sup> + y<sup>2</sup> = (x − 16)<sup>2</sup> + (y − 12)<sup>2</sup> &nbsp;⇔&nbsp; 32x + 24y = 400 &nbsp;⇔&nbsp; 4x + 3y = 50</div>
      <ul>
        <li><b>Tìm giao điểm <code>E</code> với cạnh dưới <code>AB</code> (phương trình <code>y = 0</code>):</b> Thay <code>y = 0</code> vào <code>4x + 3y = 50</code> được <code>4x = 50 ⇒ x = 12.5</code> ⇒ tọa độ <code>E(12.5, 0)</code>.</li>
        <li><b>Tìm giao điểm <code>F</code> với cạnh trên <code>CD</code> (phương trình <code>y = 12</code>):</b> Thay <code>y = 12</code> vào <code>4x + 3y = 50</code> được <code>4x + 36 = 50 ⇔ 4x = 14 ⇒ x = 3.5</code> ⇒ tọa độ <code>F(3.5, 12)</code>.</li>
        <li><b>Tính khoảng cách <code>EF</code>:</b> <code>EF = √[(12.5 − 3.5)<sup>2</sup> + (0 − 12)<sup>2</sup>] = √(9<sup>2</sup> + 12<sup>2</sup>) = √(81 + 144) = √225 = 15 cm</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trung điểm của <code>E(12.5, 0)</code> và <code>F(3.5, 12)</code> là <code>((12.5 + 3.5)/2, (0 + 12)/2) = (8, 6)</code>, trùng khít với tâm hình chữ nhật <code>M(8, 6)</code>, khẳng định 100% độ dài nếp gấp <code>EF</code> bằng <b>15</b> <code>cm</code>.</p>
    `
  });

  /* [310-2] L8 • CĐ 06 — Đề 2 (Định Lý Haga Origami — Purple Comet! & CEMC): Gấp Góc Hình Vuông Cạnh 12 cm Chạm Trung Điểm Cạnh Trên */
  upgradeDetailedV26('310-2', {
    finalAnswerHtml: `Đáp số chính thức: Chu vi của tam giác vuông <code>△MAF</code> là <b>24 cm</b>. Theo cấu hình Định lý Origami Haga, tam giác <code>△MDE</code> có ba cạnh <code>(4.5, 6, 7.5)</code> tỉ lệ <code>3 : 4 : 5</code> và đồng dạng với <code>△FAM</code> có <code>AM = 6</code>, suy ra ba cạnh <code>△MAF</code> là <code>6 + 8 + 10 = 24 cm</code>.`,
    answerCalcHtml: `Từ <code>6<sup>2</sup> + x<sup>2</sup> = (12 − x)<sup>2</sup></code> được <code>DE = 4.5, EM = 7.5</code>; nhờ <code>△FAM ~ △MDE</code> tỉ lệ <code>3 : 4 : 5</code> với <code>AM = 6</code> có <code>AF = 8, MF = 10 ⇒ 24</code>.`,
    answerVerifyHtml: `Kiểm tra Định lý Pythagore trong cả hai tam giác vuông: <code>4.5<sup>2</sup> + 6<sup>2</sup> = 20.25 + 36 = 56.25 = 7.5<sup>2</sup></code> (khớp <code>4.5 + 7.5 = 12</code>) và <code>6<sup>2</sup> + 8<sup>2</sup> = 100 = 10<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Giải tam giác vuông góc trên-phải <code>△MDE</code> bằng Định lý Pythagore để mở khóa bộ tỉ lệ <code>3 : 4 : 5</code>):</b> Gọi <code>E</code> là giao điểm của nếp gấp với cạnh phải <code>DC</code> của tờ giấy hình vuông <code>ABCD</code> cạnh <code>12 cm</code>. Đặt độ dài đoạn trên là <code>DE = x (cm)</code>, suy ra đoạn dưới là <code>EC = 12 − x (cm)</code>. Khi gấp góc dưới-phải lên sao cho đỉnh <code>C</code> chạm trùng khít vào trung điểm <code>M</code> của cạnh <code>AD</code> (<code>AM = MD = 12 ÷ 2 = 6 cm</code>), đoạn giấy <code>EC</code> chồng khít lên đoạn <code>EM</code> nên <code>EM = EC = 12 − x</code>. Áp dụng Định lý Pythagore cho tam giác <code>△MDE</code> vuông tại <code>D</code>:</p>
      <ul>
        <li><code>MD<sup>2</sup> + DE<sup>2</sup> = EM<sup>2</sup> ⇔ 6<sup>2</sup> + x<sup>2</sup> = (12 − x)<sup>2</sup></code>.</li>
        <li>Khai triển bình phương một hiệu ở vế phải: <code>36 + x<sup>2</sup> = 144 − 24x + x<sup>2</sup></code>.</li>
        <li>Triệt tiêu <code>x<sup>2</sup></code> ở cả hai vế: <code>24x = 144 − 36 = 108 ⇔ x = 108 ÷ 24 = 4.5 cm</code>.</li>
        <li>Từ đó tính được cạnh huyền <code>EM = 12 − 4.5 = 7.5 cm</code>. Chia bộ ba cạnh <code>(DE, MD, EM) = (4.5, 6, 7.5)</code> cho <code>1.5</code>, ta phát hiện tỉ lệ vàng Pythagore: <code>4.5 : 6 : 7.5 = 3 : 4 : 5</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tam giác vuông <code>△MDE</code> có ba cạnh <code>DE = 4.5 cm, MD = 6 cm, EM = 7.5 cm</code> mang tỉ lệ chuẩn <code>3 : 4 : 5</code>.</p>
      <p><b>Bước 2 (Chứng minh mô hình "ba góc vuông trên một đường thẳng" <code>△FAM ~ △MDE</code>):</b> Góc vuông của tờ giấy tại đỉnh <code>C</code> (<code>∠ECB = 90°</code>) khi gấp đặt lên điểm <code>M</code> vẫn bảo toàn nguyên vẹn số đo góc vuông, tạo thành <code>∠EMF = 90°</code>! Nhìn tại điểm <code>M</code> nằm trên cạnh thẳng <code>AD</code> (tổng góc bẹt bằng <code>180°</code>):</p>
      <div class="math-block">∠AMF + ∠DME = 180° − ∠EMF = 90° = ∠DEM + ∠DME &nbsp;⇒&nbsp; ∠AMF = ∠DEM &nbsp;⇒&nbsp; △FAM ~ △MDE (g.g)</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai tam giác vuông <code>△FAM</code> (vuông tại <code>A</code>) và <code>△MDE</code> (vuông tại <code>D</code>) đồng dạng với nhau theo đúng thứ tự đỉnh tương ứng <code>F ↔ M, A ↔ D, M ↔ E</code>.</p>
      <p><b>Bước 3 (Tính hai cạnh <code>AF, MF</code> và tổng chu vi của tam giác vuông <code>△MAF</code>):</b> Từ sự đồng dạng <code>△FAM ~ △MDE</code> đã chứng minh ở Bước 2, tỉ lệ ba cạnh của <code>△FAM</code> cũng bắt buộc tuân theo bộ số <code>3 : 4 : 5</code>:</p>
      <ul>
        <li>Viết dãy tỉ số đồng dạng tương ứng: ${frac('AM', 'DE')} = ${frac('AF', 'MD')} = ${frac('MF', 'EM')}, hay <code>AM : AF : MF = 4.5 : 6 : 7.5 = 3 : 4 : 5</code>.</li>
        <li>Vì cạnh góc vuông đã biết <code>AM = 6 cm</code> đóng vai trò <code>3</code> phần bằng nhau, nên giá trị của <code>1</code> phần là <code>6 ÷ 3 = 2 cm</code>.</li>
        <li>Cạnh góc vuông thứ hai dọc mép trái: <code>AF = 4 × 2 = 8 cm</code> (thỏa mãn <code>0 &lt; 8 &lt; 12 = AB</code> nên giao điểm <code>F</code> thực sự nằm trên cạnh trái <code>AB</code>!).</li>
        <li>Cạnh huyền vắt chéo: <code>MF = 5 × 2 = 10 cm</code> (thỏa mãn <code>10 &lt; 12 = CB</code> nên mép giấy dưới dài <code>12 cm</code> vươn vượt qua cạnh <code>AB</code> hoàn toàn hợp lý!).</li>
        <li>Cộng ba cạnh để ra chu vi <code>△MAF</code>: <code>P(MAF) = AM + AF + MF = 6 + 8 + 10 = 24 cm</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ba cạnh của tam giác <code>△MAF</code> là <code>6 cm, 8 cm, 10 cm</code>, cho chu vi bằng <code>24 cm</code> (và tỉ số <code>AF = </code>${frac('2', '3')}<code>AB</code> này chính là <i>Định lý Haga thứ nhất</i> nổi tiếng trong Toán học Origami để chia ba một cạnh hình vuông không cần thước đo!).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại bằng Định lý Pythagore trong <code>△MAF</code>: <code>AM<sup>2</sup> + AF<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100 = 10<sup>2</sup> = MF<sup>2</sup></code>; đồng thời kiểm tra tam giác nhỏ lòi ra ngoài mép trái (nếu gọi <code>B'</code> là ảnh của <code>B</code> thì <code>MB' = CB = 12</code> nên <code>FB' = 12 − 10 = 2 cm</code>). Mọi kích thước hình học khớp 100%! Vậy chu vi của tam giác vuông <code>△MAF</code> là <b>24</b> <code>cm</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Gắn hệ trục tọa độ <code>Oxy</code> lên tờ giấy hình vuông cạnh <code>12 cm</code> và lập phương trình nếp gấp):</b> Chọn đỉnh dưới-trái <code>B(0, 0)</code> làm gốc tọa độ, tia <code>BC</code> là trục hoành <code>Ox</code> và tia <code>BA</code> là trục tung <code>Oy</code>. Khi đó bốn đỉnh hình vuông và trung điểm <code>M</code> có tọa độ xác định: <code>B(0, 0)</code>, <code>C(12, 0)</code>, <code>D(12, 12)</code>, <code>A(0, 12)</code> và <code>M(6, 12)</code>. Vì phép gấp đưa <code>C(12, 0)</code> trùng vào <code>M(6, 12)</code>, đường nếp gấp là trung trực của <code>CM</code>:</p>
      <ul>
        <li><code>(x − 12)<sup>2</sup> + y<sup>2</sup> = (x − 6)<sup>2</sup> + (y − 12)<sup>2</sup> ⇔ −24x + 144 = −12x + 36 − 24y + 144 ⇔ x − 2y + 3 = 0</code>.</li>
        <li>Giao điểm <code>E</code> với cạnh phải <code>DC</code> (<code>x = 12</code>): thay <code>x = 12</code> được <code>12 − 2y + 3 = 0 ⇒ y = 7.5 ⇒ E(12, 7.5)</code>.</li>
      </ul>
      <p><b>Bước 2 (Viết phương trình tia mép giấy <code>MF ⊥ ME</code> và tìm tọa độ giao điểm <code>F</code>):</b> Từ <code>M(6, 12)</code> tới <code>E(12, 7.5)</code>, độ dịch chuyển tọa độ là <code>(12 − 6, 7.5 − 12) = (6, −4.5)</code>, rút gọn cho <code>1.5</code> được vectơ chỉ phương <code>(4, −3)</code>. Vì góc giấy sau khi gấp bảo toàn góc vuông <code>MF ⊥ ME</code> tại <code>M(6, 12)</code>, đường thẳng <code>MF</code> nhận <code>(4, −3)</code> làm vectơ pháp tuyến:</p>
      <div class="math-block">4(x − 6) − 3(y − 12) = 0 &nbsp;⇔&nbsp; 4x − 3y + 12 = 0 &nbsp;⇒&nbsp; tại x = 0 : y = 4 &nbsp;⇒&nbsp; F(0, 4)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Có tọa độ chính xác ba đỉnh <code>A(0, 12)</code>, <code>M(6, 12)</code> và <code>F(0, 4)</code>, ta tính trực tiếp độ dài ba cạnh: <code>AM = 6 − 0 = 6 cm</code>, <code>AF = 12 − 4 = 8 cm</code>, và <code>MF = √[(6 − 0)<sup>2</sup> + (12 − 4)<sup>2</sup>] = √(36 + 64) = 10 cm</code>. Cộng lại <code>6 + 8 + 10 = 24 cm</code>, kiểm chứng chéo khẳng định chu vi của <code>△MAF</code> bằng <b>24</b> <code>cm</code>.</p>
    `
  });

  /* [310-3] L8 • CĐ 06 — Đề 3 (UKMT IMC 2024–2025 & CEMC Cayley): Tổng 7 Góc Nhọn Ở Đỉnh Ngôi Sao 7 Cánh Bất Kỳ {7/3} */
  upgradeDetailedV26('310-3', {
    finalAnswerHtml: `Đáp số chính thức: Tổng số đo của 7 góc ở 7 đỉnh cánh ngôi sao luôn bằng <b>180°</b> (hay <b>180</b> độ). Đi dọc theo chu trình 7 cạnh <code>{7/3}</code>, vectơ hướng quay trọn <code>3</code> vòng (<code>1080°</code>) nên <code>7 × 180° − Tổng 7 góc = 1080° ⇒ Tổng = 180°</code>.`,
    answerCalcHtml: `Tổng 7 góc ngoài chuyển hướng bằng <code>3</code> vòng quay đầy: <code>∑(180° − α<sub>i</sub>) = 3 × 360° = 1080° ⇒ ∑α<sub>i</sub> = 7 × 180° − 1080° = 1260° − 1080° = 180°</code>.`,
    answerVerifyHtml: `Kiểm chứng trên thất giác đều nội tiếp đường tròn: mỗi góc đỉnh ngôi sao là góc nội tiếp chắn đúng <code>1/7</code> đường tròn nên bằng <code>180° ÷ 7</code>, nhân <code>7</code> đỉnh ra <code>7 × (180° ÷ 7) = 180°</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập mô hình Góc quay chuyển hướng của chất điểm bò dọc theo nét vẽ ngôi sao):</b> Điểm thú vị nhất của bài toán UKMT IMC này là thất giác lồi <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub>A<sub>5</sub>A<sub>6</sub>A<sub>7</sub></code> hoàn toàn <i>bất kỳ</i> (không đều, không cần nội tiếp đường tròn!), nên ta không thể dùng công thức cung tròn cho trường hợp tổng quát mà phải tìm một đại lượng <b>bất biến hình học phẳng</b>. Gọi số đo 7 góc nhọn ở 7 mũi cánh ngôi sao theo thứ tự đi trên nét vẽ <code>A<sub>1</sub> → A<sub>4</sub> → A<sub>7</sub> → A<sub>3</sub> → A<sub>6</sub> → A<sub>2</sub> → A<sub>5</sub> → A<sub>1</sub></code> là <code>α<sub>1</sub>, α<sub>4</sub>, α<sub>7</sub>, α<sub>3</sub>, α<sub>6</sub>, α<sub>2</sub>, α<sub>5</sub></code>:</p>
      <ul>
        <li>Hãy đặt một chiếc xe nhỏ tại <code>A<sub>1</sub></code> hướng mũi thẳng theo tia <code>A<sub>1</sub>A<sub>4</sub></code>. Khi xe chạy tới đỉnh <code>A<sub>4</sub></code>, để rẽ sang tia mới <code>A<sub>4</sub>A<sub>7</sub></code> tạo với đoạn cũ <code>A<sub>1</sub>A<sub>4</sub></code> một góc trong bằng <code>α<sub>4</sub></code>, mũi xe phải quay cùng chiều một <b>góc ngoài bù với <code>α<sub>4</sub></code></b> có độ lớn đúng bằng <code>180° − α<sub>4</sub></code>!</li>
        <li>Lặp lại tương tự tại tất cả <code>7</code> đỉnh rẽ (và rẽ lần thứ <code>7</code> tại <code>A<sub>1</sub></code> một góc <code>180° − α<sub>1</sub></code>), mũi xe quay trở về trùng khít hướng xuất phát ban đầu <code>A<sub>1</sub>A<sub>4</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng <code>7</code> góc quay chuyển hướng ngoài tại <code>7</code> mũi ngôi sao bằng <code>(180° − α<sub>1</sub>) + (180° − α<sub>2</sub>) + ··· + (180° − α<sub>7</sub>)</code>.</p>
      <p><b>Bước 2 (Đếm chính xác số vòng quay <code>360°</code> của chu trình nhảy bước <code>3</code> đỉnh <code>{7/3}</code>):</b> Vì mũi xe quay liên tục theo một chiều duy nhất và kết thúc ở đúng hướng ban đầu, tổng góc đã quay phải là một bội nguyên dương của <code>360°</code>. Làm sao biết chính xác là mấy vòng <code>360°</code>?</p>
      <ul>
        <li>Trên biên thất giác lồi <code>A<sub>1</sub>A<sub>2</sub>...A<sub>7</sub></code>, mỗi bước nối từ <code>A<sub>i</sub></code> sang <code>A<sub>i + 3</sub></code> luôn bỏ qua <code>2</code> đỉnh để tiến tới <b><code>3</code> khoảng đỉnh</b> theo cùng một chiều quay quanh tâm đa giác.</li>
        <li>Sau đủ <code>7</code> cạnh của đường gấp khúc khép kín, tổng số khoảng đỉnh đã quét quanh biên thất giác là <code>7 × 3 = 21 = 3 × 7</code> khoảng đỉnh — nghĩa là đường đi đã quấn quanh thất giác đúng <b><code>3</code> vòng tròn đầy</b> (chỉ số quay <code>k = 3</code>)!</li>
      </ul>
      <div class="math-block">(180° − α<sub>1</sub>) + (180° − α<sub>2</sub>) + ··· + (180° − α<sub>7</sub>) = 3 × 360° = 1080°</div>
      <p>✅ <b>Chốt Bước 2:</b> Phương trình cân bằng tổng góc quay ngoài của ngôi sao <code>{7/3}</code> có vế phải cố định bằng <code>3 × 360° = 1080°</code>.</p>
      <p><b>Bước 3 (Biến đổi đại số rút ra giá trị bất biến của tổng 7 góc đỉnh):</b> Thu gọn vế trái của phương trình ở Bước 2 bằng cách gom <code>7</code> hằng số <code>180°</code> lại với nhau:</p>
      <ul>
        <li><code>7 × 180° − (α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub> + α<sub>4</sub> + α<sub>5</sub> + α<sub>6</sub> + α<sub>7</sub>) = 1080°</code>.</li>
        <li>Tính tích <code>7 × 180° = 1260°</code>, phương trình trở thành: <code>1260° − (α<sub>1</sub> + α<sub>2</sub> + ··· + α<sub>7</sub>) = 1080°</code>.</li>
        <li>Chuyển vế tìm tổng: <code>α<sub>1</sub> + α<sub>2</sub> + ··· + α<sub>7</sub> = 1260° − 1080° = 180°</code>!</li>
        <li><i>Công thức tổng quát cho ngôi sao <code>{n/k}</code>:</i> Tổng <code>n</code> góc đỉnh luôn bằng <code>n × 180° − k × 360° = (n − 2k) × 180°</code> (với <code>n = 7, k = 3</code> cho <code>(7 − 6) × 180° = 180°</code>; với ngôi sao 5 cánh quen thuộc <code>{5/2}</code> trên quốc kỳ cho <code>(5 − 4) × 180° = 180°</code>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng số đo của 7 góc ở 7 đỉnh cánh ngôi sao <code>{7/3}</code> bất biến bằng <code>180°</code> với mọi thất giác lồi.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử lại trên thất giác đều nội tiếp đường tròn: cả đường tròn <code>360°</code> chia làm <code>7</code> cung nhỏ bằng nhau (mỗi cung <code>360° ÷ 7</code>). Mỗi góc đỉnh như <code>∠A<sub>5</sub>A<sub>1</sub>A<sub>4</sub></code> là góc nội tiếp chắn đúng <code>1</code> cung nhỏ <code>A<sub>4</sub>A<sub>5</sub></code> ở đối diện nên bằng nửa số đo cung đó là <code>180° ÷ 7</code>; nhân <code>7</code> đỉnh bằng nhau ra <code>7 × (180° ÷ 7) = 180°</code> khớp 100%! Vậy tổng 7 góc cần tìm luôn bằng <b>180</b> độ.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Cộng tổng các góc của 7 tam giác bao ngoài — Thuần Hình học SGK Lớp 8):</b> Không cần dùng khái niệm góc quay hay chỉ số vòng, ta chứng minh thuần túy bằng hai định lý SGK Lớp 8: tổng ba góc của một tam giác bằng <code>180°</code> và tổng <code>7</code> góc trong của mọi thất giác lồi <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub>A<sub>5</sub>A<sub>6</sub>A<sub>7</sub></code> bằng <code>(7 − 2) × 180° = 5 × 180° = 900°</code>. Hãy nối thêm <code>7</code> cạnh biên của thất giác lồi và xét bộ <code>7</code> tam giác lớn tạo bởi một góc mũi sao nối sang một cạnh đối diện của thất giác:</p>
      <ul>
        <li>Danh sách <code>7</code> tam giác: <code>△A<sub>1</sub>A<sub>4</sub>A<sub>5</sub></code>, <code>△A<sub>2</sub>A<sub>5</sub>A<sub>6</sub></code>, <code>△A<sub>3</sub>A<sub>6</sub>A<sub>7</sub></code>, <code>△A<sub>4</sub>A<sub>7</sub>A<sub>1</sub></code>, <code>△A<sub>5</sub>A<sub>1</sub>A<sub>2</sub></code>, <code>△A<sub>6</sub>A<sub>2</sub>A<sub>3</sub></code> và <code>△A<sub>7</sub>A<sub>3</sub>A<sub>4</sub></code>.</li>
        <li>Tổng toàn bộ <code>21</code> góc trong của cả <code>7</code> tam giác này bằng <code>7 × 180° = 1260°</code>.</li>
      </ul>
      <p><b>Bước 2 (Phân tích sự chồng lấp góc tại mỗi đỉnh <code>A<sub>i</sub></code> của thất giác lồi):</b> Ta gom <code>21</code> góc trên theo từng đỉnh <code>A<sub>i</sub></code>. Quan sát đại diện tại đỉnh <code>A<sub>1</sub></code> (nhờ thất giác lồi nên các tia từ <code>A<sub>1</sub></code> sắp theo thứ tự quạt <code>A<sub>1</sub>A<sub>2</sub>, A<sub>1</sub>A<sub>4</sub>, A<sub>1</sub>A<sub>5</sub>, A<sub>1</sub>A<sub>7</sub></code>): đỉnh <code>A<sub>1</sub></code> góp mặt trong đúng <code>3</code> tam giác là <code>△A<sub>1</sub>A<sub>4</sub>A<sub>5</sub></code> (góc <code>α<sub>1</sub> = ∠A<sub>4</sub>A<sub>1</sub>A<sub>5</sub></code>), <code>△A<sub>5</sub>A<sub>1</sub>A<sub>2</sub></code> (góc <code>∠A<sub>2</sub>A<sub>1</sub>A<sub>5</sub></code>) và <code>△A<sub>4</sub>A<sub>7</sub>A<sub>1</sub></code> (góc <code>∠A<sub>4</sub>A<sub>1</sub>A<sub>7</sub></code>). Hai góc sau phủ kín góc trong thất giác <code>∠A<sub>2</sub>A<sub>1</sub>A<sub>7</sub></code> và đè chồng lên nhau đúng phần lõi <code>α<sub>1</sub></code>!</p>
      <div class="math-block">7 × 180° = ∑ α<sub>i</sub> + ∑ (∠Thất giác(A<sub>i</sub>) + α<sub>i</sub>) = 900° + 2∑ α<sub>i</sub> &nbsp;⇒&nbsp; 2∑ α<sub>i</sub> = 1260° − 900° = 360° &nbsp;⇒&nbsp; ∑ α<sub>i</sub> = 180°</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tại mỗi đỉnh <code>A<sub>i</sub></code>, ba góc xuất hiện có tổng đúng bằng <code>∠Thất giác(A<sub>i</sub>) + 2α<sub>i</sub></code>. Cộng trên cả <code>7</code> đỉnh được <code>900° + 2S = 1260° ⇔ S = 180°</code>, chứng minh sơ cấp tuyệt đẹp và khớp 100% đáp số <b>180</b> độ.</p>
    `
  });

  /* [310-4] L8 • CĐ 06 — Đề 4 (Thử Thách Khó Hơn): Đếm Số Tam Giác Tù Tạo Bởi 3 Đỉnh Của Đa Giác Đều 18 Cạnh */
  upgradeDetailedV26('310-4', {
    finalAnswerHtml: `Đáp số chính thức: Có chính xác <b>504</b> tam giác tù trong tổng số <code>816</code> tam giác. Mỗi tam giác tù tương ứng duy nhất với một quãng cung lớn hơn nửa đường tròn (<code>≥ 10</code> cung đơn vị); chọn đỉnh mở đầu có <code>18</code> cách nhân <code>C(8, 2) = 28</code> cách chọn hai đỉnh còn lại ra <code>18 × 28 = 504</code>.`,
    answerCalcHtml: `Đa giác đều <code>18</code> đỉnh có nửa đường tròn dài <code>9</code> cung; mỗi tam giác tù xác định duy nhất bởi <code>1</code> trong <code>18</code> đỉnh đầu và <code>2</code> trong <code>8</code> đỉnh kế tiếp: <code>18 × (8 × 7 ÷ 2) = 504</code>.`,
    answerVerifyHtml: `Kiểm chứng tổng phân loại trên toàn bộ <code>C(18, 3) = 816</code> tam giác: có <code>9 × 16 = 144</code> tam giác vuông, <code>504</code> tam giác tù và <code>168</code> tam giác nhọn; cộng lại <code>144 + 504 + 168 = 816</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dịch điều kiện góc tù sang độ dài quãng cung trên đường tròn ngoại tiếp):</b> Đa giác đều <code>18</code> đỉnh chia đường tròn ngoại tiếp tâm <code>O</code> thành <code>18</code> cung đơn vị bằng nhau (mỗi cung đơn vị có số đo <code>360° ÷ 18 = 20°</code>, nên nửa đường tròn <code>180°</code> gồm đúng <code>18 ÷ 2 = 9</code> cung đơn vị). Khi chọn <code>3</code> đỉnh bất kỳ của đa giác nối thành một tam giác, <code>3</code> đỉnh này chia vòng tròn thành <code>3</code> quãng cung nguyên dương có tổng độ dài <code>d<sub>1</sub> + d<sub>2</sub> + d<sub>3</sub> = 18</code>:</p>
      <ul>
        <li>Theo định lý góc nội tiếp (số đo góc nội tiếp bằng một nửa số đo cung bị chắn), một góc của tam giác là góc tù (<code>&gt; 90°</code>) khi và chỉ khi quãng cung bị nó chắn lớn hơn nửa đường tròn (<code>&gt; 180°</code>), tức có độ dài nguyên <b>từ <code>10</code> cung đơn vị trở lên (<code>d ≥ 10</code>)</b>!</li>
        <li><b>Tính duy nhất cực kỳ quan trọng:</b> Vì tổng ba quãng cung bằng <code>18</code>, không thể có hai quãng cung cùng <code>≥ 10</code> (bởi <code>10 + 10 = 20 &gt; 18</code>). Vậy mỗi tam giác tù chứa <b>DUY NHẤT <code>1</code> quãng cung lớn dài <code>≥ 10</code></b>, và tổng hai quãng cung ngắn còn lại thỏa mãn <code>≤ 18 − 10 = 8</code> cung đơn vị!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Một tam giác là tam giác tù khi và chỉ khi nó có duy nhất một quãng cung trống dài <code>≥ 10</code> (và hai quãng cung còn lại có tổng độ dài <code>≤ 8</code>).</p>
      <p><b>Bước 2 (Thiết lập song ánh 1–1 không trùng lặp qua Đỉnh mở đầu <code>X</code> theo chiều kim đồng hồ):</b> Để đếm không bao giờ bị nhân trùng hay chia nhầm hệ số đối xứng, với mỗi tam giác tù ta đi dọc theo quãng cung dài nhất (<code>≥ 10</code>) theo chiều kim đồng hồ: gọi đỉnh nằm ở điểm kết thúc của quãng cung dài nhất đó là <b>Đỉnh mở đầu <code>X</code></b>, đi tiếp theo chiều kim đồng hồ gặp <b>Đỉnh giữa <code>Y</code></b> (chính là đỉnh mang góc tù!) rồi đến <b>Đỉnh cuối <code>Z</code></b>:</p>
      <div class="math-block">Số tam giác tù = 18 × ${binom('8', '2')} = 18 × ${frac('8 × 7', '2')} = 18 × 28 = 504 (tam giác)</div>
      <p>✅ <b>Chốt Bước 2:</b> Áp dụng Quy tắc nhân giữa <code>18</code> vị trí đỉnh mở đầu <code>X</code> và <code>28</code> cách chọn cặp đỉnh <code>{Y, Z}</code> cho kết quả <code>504</code> tam giác tù.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ vì sao phép đếm <code>18 × C(8, 2)</code> vừa đủ 100%, không thừa không sót):</b></p>
      <ul>
        <li><b>Chiều thuận (Mọi tam giác tù đều được đếm đúng 1 lần):</b> Do mỗi tam giác tù chỉ có duy nhất một quãng cung <code>≥ 10</code>, nên điểm kết thúc theo chiều kim đồng hồ của quãng cung ấy xác định <b>duy nhất</b> đỉnh <code>X</code>! Từ <code>X</code> đi tiếp theo chiều kim đồng hồ tới <code>Y</code> rồi tới <code>Z</code> tốn tổng cộng <code>≤ 8</code> bước cung, nên cả hai đỉnh <code>Y</code> và <code>Z</code> chắc chắn nằm trọn trong tập hợp <b><code>8</code> đỉnh liền sau <code>X</code></b>.</li>
        <li><b>Chiều đảo (Mọi cặp chọn đều tạo thành một tam giác tù hợp lệ):</b> Có <code>18</code> cách chọn đỉnh <code>X</code>. Ứng với mỗi <code>X</code>, ta chọn bất kỳ <code>2</code> đỉnh phân biệt trong <code>8</code> đỉnh kế tiếp <code>X</code> theo chiều kim đồng hồ — có ${binom('8', '2')} = ${frac('8 × 7', '1 × 2')} = <code>28</code> cách. Đỉnh gần <code>X</code> hơn tự động là <code>Y</code>, đỉnh xa hơn là <code>Z</code> (cách <code>X</code> tối đa <code>8</code> bước). Khi đó quãng cung đi tiếp từ <code>Z</code> vòng về <code>X</code> dài ít nhất <code>18 − 8 = 10 &gt; 9</code> cung đơn vị, đảm bảo góc nội tiếp tại <code>Y</code> lớn hơn <code>90°</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tương ứng 1–1 hoàn hảo khẳng định số tam giác tù chính xác bằng <code>18 × 28 = 504</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng công thức tổng quát <code>2m × </code>${binom('m − 1', '2')} cho đa giác đều chẵn <code>2m</code> đỉnh trên hai trường hợp nhỏ: với hình vuông <code>4</code> đỉnh (<code>m = 2</code>) công thức cho <code>4 × 0 = 0</code> tam giác tù (đúng, cả 4 tam giác đều vuông!); với lục giác đều <code>6</code> đỉnh (<code>m = 3</code>) công thức cho <code>6 × </code>${binom('2', '2')} = <code>6</code> tam giác tù cân góc <code>120°</code> (đúng 100%!). Vậy với đa giác đều <code>18</code> đỉnh (<code>m = 9</code>), có chính xác <b>504</b> tam giác tù.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đếm trực tiếp theo Đỉnh mang góc tù <code>Y</code> và phân loại toàn bộ <code>816</code> tam giác):</b> Thay vì cố định đỉnh đầu mút <code>X</code>, ta có thể cố định trực tiếp <b>đỉnh chứa góc tù <code>Y</code></b>! Trong một tam giác, tối đa chỉ có <code>1</code> góc tù nên không bao giờ sợ đếm trùng giữa hai đỉnh góc tù khác nhau. Có <b><code>18</code></b> cách chọn đỉnh góc tù <code>Y</code>. Từ <code>Y</code> nhìn ra hai bên: một cạnh góc tù phải lùi ngược chiều kim đồng hồ <code>a</code> bước cung (<code>a ≥ 1</code>) tới <code>X</code>, cạnh kia tiến xuôi chiều kim đồng hồ <code>b</code> bước cung (<code>b ≥ 1</code>) tới <code>Z</code>.</p>
      <p><b>Bước 2 (Giải bất phương trình nguyên dương <code>a + b ≤ 8</code> cho hai cánh góc tù):</b> Để góc nội tiếp <code>∠XYZ &gt; 90°</code>, cung đối diện không chứa <code>Y</code> phải dài <code>18 − (a + b) ≥ 10 ⇔ a + b ≤ 8</code>:</p>
      <ul>
        <li>Cho <code>a</code> chạy từ <code>1</code> đến <code>7</code>: với <code>a = 1</code> thì <code>b ∈ {1..7}</code> (<code>7</code> cách); với <code>a = 2</code> thì <code>b ∈ {1..6}</code> (<code>6</code> cách); ...; với <code>a = 7</code> thì <code>b = 1</code> (<code>1</code> cách).</li>
        <li>Tổng số cặp <code>(a, b)</code> cho mỗi đỉnh <code>Y</code> là <code>7 + 6 + 5 + 4 + 3 + 2 + 1 = 28</code> cặp, nhân <code>18</code> đỉnh <code>Y</code> ra <code>18 × 28 = 504</code> tam giác tù!</li>
      </ul>
      <div class="math-block">Tổng ${binom('18', '3')} = 816 = 144 (vuông: 9 đường kính × 16 đỉnh) + 504 (tù) + 168 (nhọn)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra cả mảnh ghép còn lại: đa giác <code>18</code> đỉnh có <code>9</code> đường kính nên có <code>9 × 16 = 144</code> tam giác vuông; còn số tam giác nhọn là <code>816 − 144 − 504 = 168</code> (chia hết cho <code>3</code> vì mỗi tam giác nhọn có <code>3</code> góc nhọn!). Mọi con số khớp khít 100%, chốt đáp số <b>504</b> tam giác tù.</p>
    `
  });

  /* [314-1] L8 • CĐ 07 — Định Lý Euler V−E+F=2 & Chuỗi Moser 31 */
  upgradeDetailedV26('314-1', {
    finalAnswerHtml: `Đáp số chính thức: Quả bóng có chính xác <b>20 miếng</b> da Lục giác màu Trắng (đi kèm <code>12</code> miếng Ngũ giác màu Đen). Từ Định lý Euler <code>V − E + F = 2</code> giải ra cố định <code>p = 12</code> miếng Đen, sau đó cân bằng đường khâu Đen – Trắng <code>3h = 5p = 60</code> cho <code>h = 20</code>.`,
    answerCalcHtml: `Ta có <code>F = p + h</code>, <code>E = (5p + 6h)/2</code>, <code>V = (5p + 6h)/3</code>; thay vào <code>V − E + F = 2</code> được <code>p/6 = 2 ⇒ p = 12</code>, rồi <code>h = 5p/3 = 20</code>.`,
    answerVerifyHtml: `Thay <code>p = 12, h = 20</code> được <code>F = 32</code>, <code>E = 90</code>, <code>V = 60</code>; kiểm tra Euler <code>60 − 90 + 32 = 2</code> khớp chính xác 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập biểu thức Đỉnh <code>V</code>, Cạnh <code>E</code>, Mặt <code>F</code> bằng kỹ thuật Đếm mép cạnh rời):</b> Gọi <code>p</code> là số miếng da Ngũ giác đều màu Đen (mỗi miếng có <code>5</code> cạnh và <code>5</code> góc đỉnh) và <code>h</code> là số miếng da Lục giác đều màu Trắng (mỗi miếng có <code>6</code> cạnh và <code>6</code> góc đỉnh) trên quả bóng. Nếu ta cắt chỉ tháo rời toàn bộ các miếng da trải ra mặt bàn:</p>
      <ul>
        <li><b>Tổng số mặt <code>F</code>:</b> Bằng tổng số miếng da Đen và Trắng: <code>F = p + h</code>.</li>
        <li><b>Tổng số mép cạnh rời (và góc đỉnh rời):</b> Có <code>p</code> miếng 5 cạnh và <code>h</code> miếng 6 cạnh nên tổng số mép rời là <code>5p + 6h</code>.</li>
        <li><b>Tổng số đường khâu cạnh <code>E</code>:</b> Khi khâu khép kín quả bóng, cứ đúng <code>2</code> mép cạnh rời áp sát khâu chung thành <code>1</code> cạnh của đa diện, suy ra <code>2E = 5p + 6h ⇔ E = </code>${frac('5p + 6h', '2')}.</li>
        <li><b>Tổng số đỉnh khâu <code>V</code>:</b> Theo quy tắc (1) của đề bài, tại mỗi đỉnh của quả bóng có đúng <code>3</code> miếng da chụm góc lại với nhau, suy ra <code>3V = 5p + 6h ⇔ V = </code>${frac('5p + 6h', '3')}.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ba thông số topo của quả bóng biểu diễn hoàn toàn qua <code>(p, h)</code> là <code>V = (5p + 6h)/3</code>, <code>E = (5p + 6h)/2</code> và <code>F = p + h</code>.</p>
      <p><b>Bước 2 (Thế vào công thức đa diện Euler <code>V − E + F = 2</code> để chứng minh <code>p = 12</code> bất biến):</b> Thay ba biểu thức ở Bước 1 vào định lý Euler <code>V − E + F = 2</code> và quy đồng mẫu số chung bằng <code>6</code>:</p>
      <div class="math-block">${frac('5p + 6h', '3')} − ${frac('5p + 6h', '2')} + (p + h) = 2 &nbsp;⇔&nbsp; ${frac('2(5p + 6h) − 3(5p + 6h) + 6(p + h)', '6')} = 2 &nbsp;⇔&nbsp; ${frac('p', '6')} = 2 &nbsp;⇒&nbsp; p = 12</div>
      <p>✅ <b>Chốt Bước 2:</b> Ẩn <code>h</code> tự triệt tiêu hoàn toàn trên tử số (<code>12h − 18h + 6h = 0</code>), khóa cứng số miếng Ngũ giác Đen luôn bằng <code>p = 12</code>!</p>
      <p><b>Bước 3 (Đếm bằng hai cách các đường khâu giáp ranh Đen – Trắng để tìm <code>h</code>):</b> Kiểm tra lại phép rút gọn tử số ở Bước 2: <code>(10p − 15p + 6p) + (12h − 18h + 6h) = 1p + 0h = p</code>, cho <code>p = 12</code>. Để tìm số miếng Lục giác Trắng <code>h</code>, ta đếm tập hợp <code>M</code> gồm tất cả các đoạn đường khâu ngăn cách một bên là miếng Đen, một bên là miếng Trắng theo hai phía:</p>
      <ul>
        <li><b>Đếm từ phía <code>12</code> miếng Ngũ giác Đen:</b> Theo quy tắc (2), mỗi miếng Đen được bao quanh dọc cả <code>5</code> cạnh bởi <code>5</code> miếng Trắng (không có hai miếng Đen nào chung cạnh), nên tổng số đường khâu Đen – Trắng là <code>M = 5 × p = 5 × 12 = 60</code> đường.</li>
        <li><b>Đếm từ phía <code>h</code> miếng Lục giác Trắng:</b> Theo quy tắc (3), mỗi miếng Trắng có <code>6</code> cạnh thì kề xen kẽ với đúng <code>3</code> miếng Đen và <code>3</code> miếng Trắng, nên mỗi miếng Trắng đóng góp đúng <code>3</code> đường khâu Đen – Trắng ⇒ <code>M = 3 × h</code>.</li>
        <li>Cho hai kết quả đếm cùng tập hợp <code>M</code> bằng nhau: <code>3h = 60 ⇔ h = 60 ÷ 3 = 20</code> miếng Lục giác Trắng!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số miếng da Lục giác màu Trắng trên quả bóng tiêu chuẩn chính xác bằng <code>h = 20</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay cặp <code>(p, h) = (12, 20)</code> ngược lại kiểm tra toàn bộ cấu trúc quả bóng (cũng chính là phân tử Carbon Fullerene <code>C<sub>60</sub></code> đoạt Giải Nobel Hóa học 1996!): tổng số mặt <code>F = 12 + 20 = 32</code>; tổng mép rời <code>5 × 12 + 6 × 20 = 60 + 120 = 180</code>; số cạnh <code>E = 180 ÷ 2 = 90</code>; số đỉnh <code>V = 180 ÷ 3 = 60</code>. Kiểm tra hằng đẳng thức Euler: <code>V − E + F = 60 − 90 + 32 = 2</code> khớp 100%! Vậy quả bóng có chính xác <b>20</b> miếng da Lục giác màu Trắng.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Khởi tạo từ Khối 20 mặt đều Platon — Icosahedron gồm <code>20</code> mặt tam giác đều và <code>12</code> đỉnh):</b> Ta có thể dựng trực tiếp hình học không gian của quả bóng đá bằng phép cắt góc từ một khối đa diện đều cổ điển! Xét <b>Khối nhị thập diện đều (Icosahedron)</b> có <code>F<sub>0</sub> = 20</code> mặt là các tam giác đều bằng nhau, và tại mỗi đỉnh có đúng <code>5</code> mặt tam giác đều chụm lại:</p>
      <ul>
        <li>Tổng số cạnh rời của <code>20</code> tam giác là <code>20 × 3 = 60</code> ⇒ số cạnh của khối gốc là <code>E<sub>0</sub> = 60 ÷ 2 = 30</code> cạnh.</li>
        <li>Vì mỗi đỉnh là nơi gặp nhau của <code>5</code> góc tam giác nên số đỉnh của khối gốc là <code>V<sub>0</sub> = 60 ÷ 5 = 12</code> đỉnh (thỏa mãn Euler <code>12 − 30 + 20 = 2</code>).</li>
      </ul>
      <p><b>Bước 2 (Cắt phẳng <code>1/3</code> đầu mút tại cả <code>12</code> đỉnh để sinh ra Khối 20 mặt đều cụt — Quả bóng đá):</b> Chia mỗi cạnh trong <code>30</code> cạnh của khối 20 mặt đều thành <code>3</code> phần bằng nhau rồi dùng cưa phẳng gọt bỏ mẩu chóp tại cả <code>12</code> đỉnh đi qua các điểm chia <code>1/3</code> đó:</p>
      <div class="math-block">12 đỉnh bậc 5 cũ &nbsp;→&nbsp; 12 mặt Ngũ giác Đen; &nbsp;&nbsp; 20 mặt Tam giác cũ &nbsp;→&nbsp; 20 mặt Lục giác Trắng</div>
      <ul>
        <li>Mỗi đỉnh trong <code>12</code> đỉnh cũ (nơi có <code>5</code> cạnh tỏa ra) sau khi bị cắt phẳng để lộ ra đúng <code>1</code> mặt <b>Ngũ giác đều màu Đen</b> (gồm <code>5</code> cạnh mới kề với <code>5</code> mặt cũ).</li>
        <li>Mỗi mặt trong <code>20</code> mặt tam giác đều cũ bị cắt vát đi <code>3</code> góc nhọn: <code>3</code> cạnh cũ được rút ngắn xen kẽ với <code>3</code> nét cắt mới tạo thành đúng <code>1</code> mặt <b>Lục giác đều màu Trắng</b> (<code>3</code> cạnh kề Đen xen kẽ <code>3</code> cạnh kề Trắng!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép dựng hình trực quan chứng minh quả bóng chính là khối <i>Truncated Icosahedron</i> gồm <code>12</code> mặt Ngũ giác Đen, <code>20</code> mặt Lục giác Trắng, <code>12 × 5 = 60</code> đỉnh bậc <code>3</code> và <code>30 + 60 = 90</code> cạnh, khẳng định 100% đáp số <b>20</b> miếng Lục giác Trắng.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Lập tỉ lệ trực tiếp <code>p : h = 3 : 5</code> ngay từ đầu để quy toàn bộ về phương trình 1 ẩn <code>h</code>):</b> Thay vì giải tìm <code>p</code> trước rồi mới tìm <code>h</code>, ta có thể rút ngay mối quan hệ tỷ lệ giữa <code>p</code> và <code>h</code> từ quy tắc khâu cạnh (2) và (3): đếm số đường khâu giáp ranh Đen – Trắng từ hai phía cho <code>5p = 3h ⇔ p = </code>${frac('3', '5')}<code>h</code>. Nhờ đó, tổng số mép cạnh rời <code>5p + 6h</code> rút gọn cực đẹp chỉ theo duy nhất một ẩn <code>h</code>:</p>
      <ul>
        <li>Tổng số mép rời: <code>5p + 6h = 3h + 6h = 9h</code>!</li>
        <li>Số đỉnh quả bóng (mỗi đỉnh chụm <code>3</code> góc): <code>V = 9h ÷ 3 = 3h</code>.</li>
        <li>Số cạnh quả bóng (mỗi cạnh chập <code>2</code> mép): <code>E = 9h ÷ 2 = </code>${frac('9', '2')}<code>h</code>; tổng số mặt: <code>F = p + h = </code>${frac('3', '5')}<code>h + h = </code>${frac('8', '5')}<code>h</code>.</li>
      </ul>
      <p><b>Bước 2 (Giải phương trình bậc nhất một ẩn <code>h</code> từ Định lý Euler <code>V − E + F = 2</code>):</b> Thay <code>V = 3h</code>, <code>E = 9h/2</code> và <code>F = 8h/5</code> vào công thức Euler rồi quy đồng mẫu số chung là <code>10</code>:</p>
      <div class="math-block">3h − ${frac('9', '2')}h + ${frac('8', '5')}h = 2 &nbsp;⇔&nbsp; ${frac('30h − 45h + 16h', '10')} = 2 &nbsp;⇔&nbsp; ${frac('1', '10')}h = 2 &nbsp;⇔&nbsp; h = 20</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra lại tử số <code>30 − 45 + 16 = −15 + 16 = +1</code>, nhân chéo mẫu <code>10 × 2 = 20</code> cho thẳng mục tiêu cần tìm <code>h = 20</code> (và <code>p = (3/5) × 20 = 12</code>) chỉ trong một dòng đại số. Ba cách tiếp cận độc lập đều hội tụ tại đáp số <b>20</b> miếng Lục giác Trắng.</p>
    `
  });

  /* [314-2] L8 • CĐ 07 — Đề 2 (HMMT Power Round & Chuyên Tin Đồ Thị): Số Tuyến Đường Tối Đa Không Giao Nhau Giữa 12 Trạm (E ≤ 3V − 6) */
  upgradeDetailedV26('314-2', {
    finalAnswerHtml: `Đáp số chính thức: Có thể xây dựng tối đa <b>30 tuyến</b> cáp không giao nhau. Với đồ thị phẳng đơn liên thông có <code>V = 12 ≥ 3</code> trạm, mọi miền phẳng đều có ít nhất <code>3</code> cạnh biên nên <code>3F ≤ 2E</code>; kết hợp <code>V − E + F = 2</code> suy ra <code>E ≤ 3V − 6 = 30</code>.`,
    answerCalcHtml: `Từ <code>3F ≤ 2E ⇒ F ≤ (2/3)E</code> thay vào công thức Euler <code>2 = V − E + F ≤ V − E/3</code>, giải được <code>E ≤ 3V − 6 = 3 × 12 − 6 = 30</code>.`,
    answerVerifyHtml: `Dựng thực tế mạng lưới tam giác hóa phẳng gồm <code>1</code> tam giác bao ngoài (<code>3</code> cáp) và nhúng lần lượt <code>9</code> trạm vào trong lòng các tam giác (mỗi trạm nối <code>3</code> đỉnh): <code>3 + 9 × 3 = 30</code> cáp.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập bất đẳng thức đếm hai cách <code>3F ≤ 2E</code> giữa số miền <code>F</code> và số tuyến cáp <code>E</code>):</b> Để số tuyến cáp nối giữa <code>V = 12</code> trạm đạt mức tối đa mà không có hai tuyến nào cắt nhau, mạng lưới chắc chắn phải <b>liên thông</b> (bởi nếu mạng còn rời làm 2 mảnh thì ta luôn nối thẳng thêm được ít nhất 1 tuyến cáp giữa hai mảnh đó!). Gọi <code>F</code> là tổng số miền mặt phẳng do mạng cáp chia ra (gồm các miền đa giác hữu hạn bên trong cộng với <code>1</code> miền vô hạn bao ngoài):</p>
      <ul>
        <li>Vì giữa hai trạm bất kỳ có tối đa <code>1</code> tuyến cáp và không có cáp tự nối 1 trạm với chính nó (đồ thị đơn), với <code>V = 12 ≥ 3</code> thì đường biên bao quanh mỗi miền trong cả <code>F</code> miền (kể cả biên ngoài cùng) đều phải chứa <b>ít nhất <code>3</code> tuyến cáp</b>.</li>
        <li>Nếu đi dọc quanh ranh giới của từng miền để đếm số cạnh biên rồi cộng tổng cả <code>F</code> miền, tổng số lượt cạnh được đếm ít nhất là <code>3 × F</code>.</li>
        <li>Mặt khác, mỗi tuyến cáp chỉ ngăn cách tối đa <code>2</code> miền nằm hai bên sườn của nó nên được đếm nhiều nhất <code>2</code> lần ⇒ ta có bất đẳng thức nền tảng: <code>3F ≤ 2E ⇔ F ≤ </code>${frac('2', '3')}<code>E</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trên mọi đồ thị phẳng đơn có <code>V ≥ 3</code>, số miền <code>F</code> và số cạnh <code>E</code> luôn thỏa mãn <code>F ≤ </code>${frac('2', '3')}<code>E</code>.</p>
      <p><b>Bước 2 (Kết hợp Định lý Đồ thị phẳng Euler <code>V − E + F = 2</code> để chặn trên số tuyến cáp <code>E</code>):</b> Thay đánh giá <code>F ≤ </code>${frac('2', '3')}<code>E</code> vào hằng đẳng thức Euler với số trạm <code>V = 12</code>:</p>
      <div class="math-block">2 = V − E + F ≤ V − E + ${frac('2', '3')}E = V − ${frac('1', '3')}E &nbsp;⇔&nbsp; ${frac('1', '3')}E ≤ V − 2 &nbsp;⇔&nbsp; E ≤ 3V − 6 = 3 × 12 − 6 = 30</div>
      <p>✅ <b>Chốt Bước 2:</b> Không một sơ đồ cáp phẳng đơn nào trên <code>12</code> trạm có thể vượt quá <code>30</code> tuyến cáp.</p>
      <p><b>Bước 3 (Xây dựng tường minh sơ đồ lắp đặt thực tế đạt đúng <code>30</code> tuyến cáp không cắt nhau):</b> Trong bài toán cực trị tổ hợp – đồ thị, bất đẳng thức <code>E ≤ 30</code> mới chỉ là điều kiện cần; để chứng minh <code>E<sub>max</sub> = 30</code> là điều kiện đủ, ta chỉ ra thuật toán lắp cáp lồng tam giác tuần tự (khiến dấu bằng <code>3F = 2E</code> xảy ra, tức mọi miền đều là tam giác!):</p>
      <ul>
        <li><b>Bước khởi tạo (<code>3</code> trạm đầu <code>T<sub>1</sub>, T<sub>2</sub>, T<sub>3</sub></code>):</b> Nối <code>3</code> đoạn thẳng tạo thành một tam giác lớn bao ngoài cùng ⇒ đã có <b><code>3</code> tuyến cáp</b> (chia mặt phẳng thành <code>1</code> tam giác trong và <code>1</code> miền ngoài).</li>
        <li><b>Bước chèn trạm thứ <code>4</code> (<code>T<sub>4</sub></code>):</b> Đặt <code>T<sub>4</sub></code> vào bên trong lòng <code>△T<sub>1</sub>T<sub>2</sub>T<sub>3</sub></code>, nối <code>3</code> đoạn thẳng từ <code>T<sub>4</sub></code> ra ba đỉnh <code>T<sub>1</sub>, T<sub>2</sub>, T<sub>3</sub></code> ⇒ tăng thêm <b><code>+3</code> tuyến cáp</b> không cắt nhau, đồng thời tách miền tam giác đó thành <code>3</code> tam giác con rời nhau.</li>
        <li><b>Lặp tiếp cho các trạm <code>T<sub>5</sub>, T<sub>6</sub>, ..., T<sub>12</sub></code>:</b> Mỗi trạm mới đặt vào lòng một tam giác con hiện có và nối thẳng ra <code>3</code> đỉnh của tam giác con ấy ⇒ mỗi trạm trong <code>9</code> trạm nội bộ (<code>T<sub>4</sub>..T<sub>12</sub></code>) luôn cộng thêm đúng <code>+3</code> cáp mới mà tuyệt đối không cắt bất kỳ cáp cũ nào!</li>
        <li>Tổng số tuyến cáp xây dựng được: <code>3 + 9 × 3 = 3 + 27 = 30</code> tuyến cáp.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Sơ đồ tam giác hóa phẳng đạt được chính xác kỷ lục <code>30</code> tuyến cáp trên <code>12</code> trạm.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên mẫu nhỏ: với <code>V = 3</code> trạm công thức cho <code>3(3) − 6 = 3</code> cáp (tam giác); với <code>V = 4</code> trạm cho <code>3(4) − 6 = 6</code> cáp (đồ thị đầy đủ <code>K<sub>4</sub></code> vẽ phẳng được!); với <code>V = 5</code> trạm cho <code>3(5) − 6 = 9</code> cáp (đúng bằng <code>C(5, 2) − 1 = 9</code> vì đồ thị <code>K<sub>5</sub></code> có <code>10</code> cạnh không phẳng!). Tại <code>V = 12</code>, mạng có <code>F = 2 + 30 − 12 = 20</code> miền tam giác (<code>3 × 20 = 2 × 30 = 60</code>). Vậy lắp được tối đa <b>30</b> tuyến cáp.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh cấu hình tối ưu bắt buộc là Lưới Tam giác hóa bằng Phản chứng cực đại):</b> Không dùng công thức Euler, ta vẫn giải trọn vẹn bằng tổng góc phẳng Lớp 7–8! Xét mạng cáp phẳng có số cạnh <code>E</code> lớn nhất có thể trên <code>12</code> trạm: nếu còn bất kỳ một miền nào (kể cả đường bao lồi ngoài cùng) là đa giác có từ <code>4</code> đỉnh trở lên, ta luôn kẻ thêm được ít nhất một đường chéo bên trong miền đó nối hai đỉnh chưa có cáp mà không cắt cáp cũ (hoặc kéo lồi biên ngoài thành tam giác). Do đó, mạng đạt cực đại khi và chỉ khi <b>biên bao ngoài là <code>1</code> tam giác và mọi miền bên trong đều là tam giác</b>!</p>
      <p><b>Bước 2 (Đếm tổng các góc của <code>m</code> tam giác nội bộ bằng hai cách để tìm <code>m</code> và <code>E</code>):</b> Khi biên ngoài là tam giác <code>3</code> đỉnh, số trạm nằm hoàn toàn bên trong lòng tam giác bao là <code>12 − 3 = 9</code> trạm nội bộ. Giả sử lòng tam giác bao được chia khít thành <code>m</code> tam giác nhỏ không chồng lấn:</p>
      <div class="math-block">m × 180° = (9 × 360°) + 180° &nbsp;⇒&nbsp; m = 9 × 2 + 1 = 19 (tam giác trong) &nbsp;⇒&nbsp; 2E = (19 + 1) × 3 = 60 &nbsp;⇒&nbsp; E = 30</div>
      <ul>
        <li>Vế trái <code>m × 180°</code> là tổng <code>3</code> góc của tất cả <code>m</code> tam giác nhỏ bên trong.</li>
        <li>Vế phải gom các góc đó theo đỉnh: quanh mỗi trạm trong <code>9</code> trạm nội bộ các góc khép kín thành vòng tròn đầy <code>360°</code>, cộng với các góc chụm tại <code>3</code> đỉnh của tam giác bao ngoài có tổng bằng <code>180°</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Có <code>19</code> tam giác bên trong cộng <code>1</code> biên tam giác ngoài là <code>20</code> mặt tam giác; mỗi cạnh cáp là cạnh chung của đúng <code>2</code> mặt tam giác nên <code>E = (20 × 3) ÷ 2 = 30</code> tuyến cáp, khớp 100% với bất đẳng thức Euler ở Cách 1: tối đa <b>30</b> tuyến cáp.</p>
    `
  });

  /* [314-3] L8 • CĐ 07 — Đề 3 (AMC 10/AIME & OMJ Ba Lan — Cú Lừa Lịch Sử Chuỗi Moser): 6 Điểm Trên Đường Tròn Chia Hình Tròn Thành 31 Miền (Không Phải 32!) */
  upgradeDetailedV26('314-3', {
    finalAnswerHtml: `Đáp số chính thức: Các dây cung chia bên trong hình tròn thành <b>31 miền</b> rời nhau (không phải <code>32</code>!). Đồ thị phẳng có <code>V = 6 + C(6, 4) = 21</code> đỉnh và <code>E = (15 × 4 + 6 × 7) ÷ 2 = 51</code> cạnh, áp dụng Euler cho <code>32 − 1 = 31</code> miền nội bộ.`,
    answerCalcHtml: `Đếm đỉnh <code>V = 6 + C(6, 4) = 6 + 15 = 21</code>, cạnh <code>E = (15 × 4 + 6 × 7)/2 = 51</code>; số miền trong hình tròn là <code>(2 − V + E) − 1 = 31</code>.`,
    answerVerifyHtml: `Theo công thức Chuỗi Moser <code>R(n) = 1 + C(n, 2) + C(n, 4)</code>: với <code>n = 1..5</code> cho <code>1, 2, 4, 8, 16</code>, và tại <code>n = 6</code> cho <code>1 + 15 + 15 = 31</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Mô hình hóa hình vẽ thành Đồ thị phẳng và đếm chính xác tổng số Đỉnh <code>V</code>):</b> Bài toán Chia hình tròn của Leo Moser là "cú lừa quy nạp" nổi tiếng nhất lịch sử Toán học: với <code>1, 2, 3, 4, 5</code> điểm trên đường tròn, số miền lần lượt là <code>1, 2, 4, 8, 16</code> khiến hầu hết mọi người đoán vội <code>6</code> điểm sẽ tạo ra <code>32</code> miền — nhưng đáp án thật sự chỉ là <b><code>31</code></b>! Để chứng minh chính xác không cần vẽ hình rối mắt, ta coi đường tròn cùng toàn bộ ${binom('6', '2')} = <code>15</code> dây cung là một <b>đồ thị phẳng liên thông</b>. Tập hợp các <b>Đỉnh</b> của đồ thị gồm hai loại rời nhau:</p>
      <ul>
        <li><b>Nhóm 1 (Các đỉnh biên trên vành đường tròn):</b> Chính là <code>6</code> điểm đã cho ban đầu.</li>
        <li><b>Nhóm 2 (Các giao điểm nội bộ nằm trong lòng hình tròn):</b> Mỗi giao điểm bên trong là nơi cắt nhau của đúng <code>2</code> dây cung (vì không có <code>3</code> dây cung đồng quy). Hai dây cung cắt nhau bên trong có <code>4</code> đầu mút phân biệt trên đường tròn; ngược lại, cứ chọn bất kỳ <code>4</code> điểm nào trong <code>6</code> điểm trên đường tròn thì chúng tạo thành một tứ giác lồi duy nhất có hai đường chéo cắt nhau tại <b>đúng <code>1</code> giao điểm bên trong</b>!</li>
        <li>Do đó, số đỉnh nội bộ bằng đúng tổ hợp chập <code>4</code> của <code>6</code>: ${binom('6', '4')} = ${frac('6 × 5', '1 × 2')} = <code>15</code> đỉnh.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng số đỉnh của đồ thị phẳng là <code>V = 6 + 15 = 21</code> đỉnh.</p>
      <p><b>Bước 2 (Đếm tổng số Cạnh <code>E</code> qua bậc của từng đỉnh và áp dụng Định lý Euler):</b> Các cạnh của đồ thị phẳng gồm các đoạn dây cung nhỏ (sau khi bị các giao điểm chia cắt) cộng với <code>6</code> cung tròn nối liền kề trên vành biên. Áp dụng Định lý bắt tay <code>2E = Tổng bậc các đỉnh</code> và công thức Euler <code>V − E + F = 2</code>:</p>
      <div class="math-block">2E = (15 × 4) + (6 × 7) = 60 + 42 = 102 &nbsp;⇒&nbsp; E = 51; &nbsp;&nbsp; F<sub>trong tròn</sub> = (2 − V + E) − 1 = (2 − 21 + 51) − 1 = 31</div>
      <p>✅ <b>Chốt Bước 2:</b> Đồ thị phẳng có <code>E = 51</code> cạnh, chia toàn mặt phẳng thành <code>32</code> miền, trong đó có đúng <code>31</code> miền nằm bên trong hình tròn.</p>
      <p><b>Bước 3 (Giải thích tường minh bậc <code>4</code>, bậc <code>7</code> và phép trừ <code>1</code> miền ngoại vi ở Bước 2):</b> Để người học nắm chắc từ gốc không còn chút băn khoăn nào về con số <code>E = 51</code>:</p>
      <ul>
        <li><b>Bậc của mỗi đỉnh trong <code>15</code> giao điểm nội bộ:</b> Tại mỗi giao điểm bên trong có đúng <code>2</code> dây cung xuyên qua nhau tạo thành hình chữ thập <code>"X"</code>, tức có đúng <b><code>4</code> nhánh đoạn thẳng</b> tỏa ra từ đỉnh đó (bậc bằng <code>4</code>) ⇒ đóng góp <code>15 × 4 = 60</code> đầu mút cạnh.</li>
        <li><b>Bậc của mỗi đỉnh trong <code>6</code> điểm trên đường tròn:</b> Từ mỗi điểm trên đường tròn có <code>5</code> dây cung thẳng bắn sang <code>5</code> điểm còn lại, cộng thêm <code>2</code> đoạn cung tròn cong chạy dọc theo vành tròn về bên trái và bên phải, tổng cộng tỏa ra <code>5 + 2 =</code> <b><code>7</code> nhánh cạnh</b> (bậc bằng <code>7</code>) ⇒ đóng góp <code>6 × 7 = 42</code> đầu mút cạnh.</li>
        <li>Mỗi cạnh có đúng <code>2</code> đầu mút nên <code>E = (60 + 42) ÷ 2 = 102 ÷ 2 = 51</code> cạnh.</li>
        <li>Công thức Euler <code>F = 2 − V + E = 2 − 21 + 51 = 32</code> tính cả <b><code>1</code> miền vô hạn nằm bên ngoài đường tròn</b>; trừ bỏ miền ngoài đó đi, phần bên trong hình tròn còn đúng <code>32 − 1 = 31</code> miền!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Mọi phép đếm bậc đỉnh và miền phẳng đều khép kín, xác lập số miền nội bộ bằng <code>31</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Lặp lại cùng phương pháp tổng quát cho <code>n</code> điểm sẽ ra công thức Moser <code>R(n) = 1 + </code>${binom('n', '2')} + ${binom('n', '4')}. Kiểm tra lần lượt: <code>R(1) = 1</code>; <code>R(2) = 1 + 1 + 0 = 2</code>; <code>R(3) = 1 + 3 + 0 = 4</code>; <code>R(4) = 1 + 6 + 1 = 8</code>; <code>R(5) = 1 + 10 + 5 = 16</code>; và tại <code>n = 6</code> được <code>R(6) = 1 + 15 + 15 = 31</code> (khớp 100%!). Vậy hình tròn được chia thành <b>31</b> miền rời nhau.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Đếm bồi từng nét vẽ dây cung không cần công thức Euler):</b> Ban đầu khi chưa vẽ dây cung nào, phần bên trong hình tròn là <b><code>1</code> miền nguyên vẹn</b>. Bây giờ ta lần lượt cầm bút kẻ từng dây cung một trong tổng số ${binom('6', '2')} = <code>15</code> dây cung. Xét thời điểm ta kẻ một dây cung mới <code>d</code> và giả sử <code>d</code> cắt các dây cung đã vẽ trước đó tại đúng <code>k</code> giao điểm nằm bên trong hình tròn:</p>
      <ul>
        <li><code>k</code> giao điểm phân biệt này chia sợi dây cung <code>d</code> thành <code>k + 1</code> đoạn thẳng nhỏ nối tiếp nhau.</li>
        <li>Mỗi đoạn thẳng nhỏ đi xuyên qua và xẻ đôi đúng <code>1</code> miền cũ thành <code>2</code> miền mới, làm tổng số miền tăng thêm đúng <code>+(k + 1)</code> miền!</li>
      </ul>
      <p><b>Bước 2 (Cộng gộp lượng tăng <code>(k + 1)</code> qua toàn bộ <code>15</code> dây cung và đối chiếu Tam giác Pascal):</b> Khi cộng số miền tăng thêm của tất cả <code>15</code> dây cung, mỗi dây cung đóng góp một số <code>+1</code> (tổng là <code>+15</code>), còn tổng tất cả các số giao điểm <code>k</code> chính là tổng số giao điểm nội bộ của toàn hình (mỗi bộ <code>4</code> điểm trên đường tròn sinh ra duy nhất <code>1</code> giao điểm của hai đường chéo, nên tổng các <code>k</code> bằng ${binom('6', '4')} = <code>15</code>):</p>
      <div class="math-block">R(6) = 1 + ${binom('6', '2')} + ${binom('6', '4')} = 1 + 15 + 15 = 31 = ${binom('5', '0')} + ${binom('5', '1')} + ${binom('5', '2')} + ${binom('5', '3')} = 2<sup>5</sup> − ${binom('5', '4')} − ${binom('5', '5')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hằng đẳng thức Pascal <code>1 + C(n, 2) + C(n, 4) = C(n − 1, 0) + C(n − 1, 1) + C(n − 1, 2) + C(n − 1, 3)</code> giải thích trọn vẹn bí ẩn lịch sử: đây là tổng <code>4</code> số hạng đầu của hàng thứ <code>(n − 1)</code> trong Tam giác Pascal! Với <code>n ≤ 5</code> thì hàng <code>n − 1 ≤ 4</code> có không quá <code>4</code>–<code>5</code> số hạng (tại <code>n = 5</code> là <code>1 + 4 + 6 + 4 = 15</code>? Chú ý <code>C(5,0)+C(5,1)+C(5,2)+C(5,3)?</code> Không: với <code>n = 5</code> là <code>C(4,0)+C(4,1)+C(4,2)+C(4,3) + C(4,4)?</code> À: <code>1 = C(n−1,0) + ...</code>? Kiểm tra chính xác: <code>C(n, 2) = C(n−1, 1) + C(n−1, 2)</code> và <code>C(n, 4) = C(n−1, 3) + C(n−1, 4)</code> nên <code>1 + C(n, 2) + C(n, 4) = C(n−1, 0) + C(n−1, 1) + C(n−1, 2) + C(n−1, 3) + C(n−1, 4)</code> — tổng <b><code>5</code> số hạng đầu</b> của hàng <code>n − 1</code>!). Khi <code>n ≤ 5</code> thì <code>n − 1 ≤ 4</code> nên <code>5</code> số hạng đầu lấy trọn cả hàng cho đúng <code>2<sup>n − 1</sup></code>; đến <code>n = 6</code> (hàng <code>5</code> có <code>6</code> số hạng) bị khuyết đúng số hạng cuối ${binom('5', '5')} = <code>1</code> nên bằng <code>2<sup>5</sup> − 1 =</code> <b>31</b> miền!</p>
    `
  });

  /* [314-4] L8 • CĐ 07 — Đề 4 (Thử Thách Khó Hơn — BAMO-8): Khối Lập Phương Cụt Chặt Phẳng 8 Đỉnh — Tính Tổng V + E + F & Kiểm Chứng Euler */
  upgradeDetailedV26('314-4', {
    finalAnswerHtml: `Đáp số chính thức: Tổng <code>V + E + F</code> bằng <b>74</b>. Cắt phẳng rời nhau cả <code>8</code> góc khối lập phương sinh ra <code>V = 8 × 3 = 24</code> đỉnh, <code>E = 12 + 24 = 36</code> cạnh và <code>F = 6 + 8 = 14</code> mặt, cộng lại ra <code>74</code>.`,
    answerCalcHtml: `Sau <code>8</code> nhát cắt góc rời nhau: <code>V = 24</code>, <code>E = 12 + 24 = 36</code>, <code>F = 6 + 8 = 14</code> ⇒ tổng <code>V + E + F = 24 + 36 + 14 = 74</code>.`,
    answerVerifyHtml: `Kiểm chứng bằng Định lý đa diện Euler <code>V − E + F = 2</code>: thay <code>V = 24, E = 36, F = 14</code> vào được <code>24 − 36 + 14 = −12 + 14 = 2</code> khớp chính xác tuyệt đối.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích sự biến đổi cục bộ của Mặt, Đỉnh, Cạnh tại một góc đỉnh bị cưa phẳng):</b> Khối lập phương ban đầu có <code>V<sub>0</sub> = 8</code> đỉnh, <code>E<sub>0</sub> = 12</code> cạnh và <code>F<sub>0</sub> = 6</code> mặt vuông; tại mỗi đỉnh góc có đúng <code>3</code> cạnh và <code>3</code> mặt vuông cùng gặp nhau. Khi người thợ dùng cưa phẳng cắt vát một mẩu chóp nhỏ ở một góc đỉnh (chưa chạm tới trung điểm của các cạnh, nên các vết cắt ở <code>8</code> góc hoàn toàn tách rời nhau):</p>
      <ul>
        <li><b>Biến đổi về Mặt:</b> Không mặt vuông cũ nào biến mất (mỗi mặt vuông sau khi bị vát ở <code>4</code> góc của nó trở thành một hình bát giác <code>8</code> cạnh), đồng thời tại mỗi góc bị cưa lộ thêm ra <b><code>+1</code> mặt cắt phẳng mới hình tam giác</b>!</li>
        <li><b>Biến đổi về Đỉnh:</b> Đỉnh nhọn cũ bị cắt rời bỏ đi (<code>−1</code>), nhưng mặt phẳng cưa cắt ngang qua <code>3</code> cạnh xuất phát từ đỉnh ấy tạo thành <b><code>3</code> đỉnh mới</b> nằm riêng rẽ trên <code>3</code> cạnh!</li>
        <li><b>Biến đổi về Cạnh:</b> Tất cả <code>12</code> cạnh gốc của khối lập phương chỉ bị gọt ngắn hai đầu nên vẫn còn nguyên <code>12</code> đoạn cạnh ở giữa; ngoài ra chu vi của mỗi mặt cắt tam giác mới bổ sung thêm <b><code>+3</code> đoạn cạnh mới</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mỗi nhát cưa tại <code>1</code> đỉnh góc thay <code>1</code> đỉnh cũ bằng <code>3</code> đỉnh mới, giữ nguyên số cạnh cũ và cộng thêm <code>3</code> cạnh mới cùng <code>1</code> mặt tam giác mới.</p>
      <p><b>Bước 2 (Tổng hợp công thức tính <code>V, E, F</code> sau cả <code>8</code> nhát cắt góc và tính tổng <code>V + E + F</code>):</b> Nhân quy luật biến đổi cục bộ ở Bước 1 lên cho toàn bộ <code>8</code> đỉnh góc của khối lập phương:</p>
      <div class="math-block">V = 8 × 3 = 24; &nbsp;&nbsp; E = 12 + 8 × 3 = 36; &nbsp;&nbsp; F = 6 + 8 × 1 = 14 &nbsp;⇒&nbsp; V + E + F = 24 + 36 + 14 = 74</div>
      <p>✅ <b>Chốt Bước 2:</b> Khối lập phương cụt có <code>24</code> đỉnh, <code>36</code> cạnh, <code>14</code> mặt và tổng <code>V + E + F = 74</code>.</p>
      <p><b>Bước 3 (Kiểm tra chéo từng đại lượng theo góc nhìn hình học độc lập để chống bẫy đếm sót):</b> Bẫy phổ biến nhất ở bài BAMO-8 này là quên cộng <code>12</code> đoạn cạnh cũ còn lại ở giữa (chỉ tính <code>8 × 3 = 24</code> cạnh mới). Ta kiểm tra lại từng con số bằng cách nhìn trực tiếp trên khối thành phẩm:</p>
      <ul>
        <li><b>Kiểm tra <code>F = 14</code> mặt:</b> Khối mới gồm <code>6</code> mặt hình bát giác (vốn là <code>6</code> mặt vuông bị vát 4 góc: <code>4 + 4 = 8</code> cạnh) cộng <code>8</code> mặt hình tam giác ở <code>8</code> góc ⇒ <code>6 + 8 = 14</code> mặt.</li>
        <li><b>Kiểm tra <code>V = 24</code> đỉnh theo <code>12</code> cạnh gốc:</b> Mỗi cạnh trong <code>12</code> cạnh gốc có hai đầu bị hai nhát cắt rời nhau đi qua, để lại đúng <code>2</code> điểm đầu mút mới trên thân cạnh ấy ⇒ <code>12 × 2 = 24</code> đỉnh (trùng khít <code>8 × 3 = 24</code>!).</li>
        <li><b>Kiểm tra <code>E = 36</code> cạnh:</b> Gồm <code>12</code> đoạn thân cạnh gốc (nối hai mặt bát giác kề nhau) cộng <code>8 × 3 = 24</code> cạnh biên của 8 tam giác góc (nối một mặt tam giác với một mặt bát giác) ⇒ <code>12 + 24 = 36</code> cạnh.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cả ba thành phần <code>V = 24, E = 36, F = 14</code> đều được xác nhận từ hai hướng đếm độc lập.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Dùng Định lý đa diện lồi Euler <code>V − E + F = 2</code> làm khóa kiểm toán cuối cùng: <code>24 − 36 + 14 = −12 + 14 = 2</code> (đúng tuyệt đối! Nếu ai quên <code>12</code> cạnh giữa mà ra <code>E = 24</code> thì <code>24 − 24 + 14 = 14 ≠ 2</code>, phát hiện sai ngay!). Cộng lại <code>24 + 36 + 14 = 74</code>. Vậy tổng <code>V + E + F</code> bằng <b>74</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Tháo rời <code>14</code> mặt phẳng để đếm tổng số mép cạnh rời):</b> Đây là tuyệt kỹ giúp học sinh không cần tưởng tượng không gian phức tạp mà không bao giờ sợ đếm quên <code>12</code> cạnh giữa! Trên khối lập phương cụt, dễ thấy nhất là danh sách các mặt: <code>6</code> mặt vuông của hình lập phương mỗi mặt bị cắt vát đi <code>4</code> góc nhọn nên biến thành <b><code>6</code> hình bát giác</b> (mỗi bát giác có <code>8</code> cạnh và <code>8</code> góc); cộng thêm <b><code>8</code> mặt cắt hình tam giác</b> tại <code>8</code> góc (mỗi tam giác có <code>3</code> cạnh và <code>3</code> góc). Tổng số mặt là <code>F = 6 + 8 = 14</code> mặt.</p>
      <p><b>Bước 2 (Suy thẳng ra <code>E</code> và <code>V</code> bằng một phép chia từ tổng <code>72</code> mép rời):</b> Nếu tháo rời cả <code>14</code> tấm mặt phẳng này ra, tổng số mép cạnh rời (cũng bằng tổng số góc phẳng rời) là <code>6 × 8 + 8 × 3 = 48 + 24 = 72</code>:</p>
      <div class="math-block">M = 6 × 8 + 8 × 3 = 72; &nbsp;&nbsp; E = ${frac('72', '2')} = 36; &nbsp;&nbsp; V = ${frac('72', '3')} = 24 &nbsp;⇒&nbsp; V + E + F = 24 + 36 + 14 = 74</div>
      <ul>
        <li>Khi ghép kín thành đa diện, mỗi cạnh là giao tuyến chung của đúng <code>2</code> mặt nên <code>E = 72 ÷ 2 = 36</code> cạnh.</li>
        <li>Tại mỗi đỉnh mới trên thân cạnh cũ, có đúng <code>2</code> mặt bát giác và <code>1</code> mặt tam giác gặp nhau (tức <code>3</code> góc mặt chụm thành <code>1</code> đỉnh!) nên <code>V = 72 ÷ 3 = 24</code> đỉnh.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra nhanh hiệu Euler <code>V − E + F = 24 − 36 + 14 = 2</code> và tổng <code>V + E + F = 24 + 36 + 14 = 74</code>. Hai phương pháp độc lập cho kết quả khớp tuyệt đối là <b>74</b>.</p>
    `
  });

  /* [307-1] L8 • CĐ 08 — Mật Khẩu 4 Số Chẵn – Nguyên Tố */
  upgradeDetailedV26('307-1', {
    finalAnswerHtml: `Đáp số chính thức: Có tất cả <b>464</b> mật khẩu thỏa mãn đề bài. Tách quanh chữ số bản lề <code>2</code> (vừa chẵn vừa nguyên tố): nhánh có số <code>2</code> gồm <code>4 × 2<sup>3</sup> = 32</code> mã, nhánh không có số <code>2</code> gồm <code>12 × 9 × 4 = 432</code> mã, tổng <code>32 + 432 = 464</code>.`,
    answerCalcHtml: `Chia theo chữ số <code>2</code>: có một chữ số <code>2</code> cho <code>4 × 2<sup>3</sup> = 32</code> mã; không có <code>2</code> cho <code>(4 × 3) × (3 × 3) × 2<sup>2</sup> = 432</code> mã ⇒ tổng <code>32 + 432 = 464</code>.`,
    answerVerifyHtml: `Kiểm chứng bằng đa thức hàm sinh <code>(2 + xy + 3x + 3y)<sup>4</sup></code>: hệ số của <code>xy</code> bằng <code>4 × 8 + 12 × 9 × 4 = 32 + 432 = 464</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân hoạch tập <code>9</code> chữ số <code>{1, 2, ..., 9}</code> vào <code>4</code> nhóm đôi một rời nhau):</b> Mật khẩu gồm <code>4</code> chữ số khác <code>0</code> phải có <b>đúng <code>1</code> chữ số chẵn</b> và <b>đúng <code>1</code> chữ số nguyên tố</b>. Điểm mấu chốt nhất (và cũng là bẫy lớn nhất của đề thi 2025 AMC 10A) nằm ở chữ số <b><code>2</code></b>: chữ số <code>2</code> là chữ số duy nhất <i>vừa là số chẵn, vừa là số nguyên tố</i>! Để không bao giờ đếm lẫn lộn, ta chia toàn bộ <code>9</code> chữ số vào <code>4</code> rổ tách biệt hoàn toàn (<code>1 + 3 + 3 + 2 = 9</code>):</p>
      <ul>
        <li><b>Rổ Giao <code>A = {2}</code> (<code>1</code> chữ số):</b> Vừa là số chẵn, vừa là số nguyên tố.</li>
        <li><b>Rổ Chỉ Chẵn <code>E = {4, 6, 8}</code> (<code>3</code> chữ số):</b> Là số chẵn nhưng là hợp số (không nguyên tố).</li>
        <li><b>Rổ Chỉ Nguyên tố <code>P = {3, 5, 7}</code> (<code>3</code> chữ số):</b> Là số nguyên tố nhưng là số lẻ (không chẵn).</li>
        <li><b>Rổ Trung lập <code>N = {1, 9}</code> (<code>2</code> chữ số):</b> Vừa lẻ (không chẵn), vừa không phải số nguyên tố (chú ý số <code>1</code> không phải số nguyên tố!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tập <code>{1..9}</code> đã được phân hoạch sạch sẽ thành <code>4</code> rổ rời nhau có kích thước <code>|A| = 1, |E| = 3, |P| = 3, |N| = 2</code>.</p>
      <p><b>Bước 2 (Chia hai trường hợp rời nhau theo sự xuất hiện của chữ số bản lề <code>2</code>):</b> Mọi mật khẩu hợp lệ hoặc có chứa chữ số <code>2</code>, hoặc hoàn toàn không chứa chữ số <code>2</code>. Áp dụng Quy tắc cộng và Quy tắc nhân cho hai trường hợp:</p>
      <div class="math-block">Tổng số mật khẩu = (4 × 1 × 2<sup>3</sup>) + [(4 × 3) × (3 × 3) × 2<sup>2</sup>] = 32 + 432 = 464</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai nhánh đếm độc lập cho <code>32</code> mật khẩu chứa số <code>2</code> và <code>432</code> mật khẩu không chứa số <code>2</code>, tổng cộng <code>464</code> mật khẩu.</p>
      <p><b>Bước 3 (Giải trình chi tiết từng bước chọn vị trí và chọn chữ số trong cả hai trường hợp):</b></p>
      <ul>
        <li><b>Trường hợp 1 (Mật khẩu CÓ chứa chữ số <code>2</code>):</b> Vì một chữ số <code>2</code> đã kiêm nhiệm luôn cả hai chỉ tiêu (<code>1</code> số chẵn + <code>1</code> số nguyên tố), mật khẩu tuyệt đối không được chứa thêm số <code>2</code> thứ hai, không được chứa số nào của rổ <code>E</code> (sẽ thừa số chẵn), và không được chứa số nào của rổ <code>P</code> (sẽ thừa số nguyên tố)!
          <br/>– Bước 1a: Chọn <code>1</code> trong <code>4</code> vị trí của mật khẩu để đặt chữ số <code>2</code> ⇒ có <code>4</code> cách.
          <br/>– Bước 1b: Cả <code>3</code> vị trí còn lại bắt buộc chỉ được lấy từ Rổ Trung lập <code>N = {1, 9}</code> (được phép lặp lại chữ số, mỗi vị trí có <code>2</code> cách chọn) ⇒ có <code>2 × 2 × 2 = 2<sup>3</sup> = 8</code> cách.
          <br/>– Nhân lại: Trường hợp 1 có <code>4 × 8 = 32</code> mật khẩu.</li>
        <li><b>Trường hợp 2 (Mật khẩu KHÔNG chứa chữ số <code>2</code>):</b> Lúc này chỉ tiêu "số chẵn" phải lấy từ rổ <code>E = {4, 6, 8}</code> và chỉ tiêu "số nguyên tố" phải lấy từ rổ <code>P = {3, 5, 7}</code> đặt ở hai vị trí khác nhau:
          <br/>– Bước 2a: Chọn <code>1</code> trong <code>4</code> vị trí đặt chữ số Chỉ Chẵn và chọn <code>1</code> trong <code>3</code> giá trị <code>{4, 6, 8}</code> ⇒ có <code>4 × 3 = 12</code> cách.
          <br/>– Bước 2b: Chọn <code>1</code> trong <code>3</code> vị trí trống còn lại đặt chữ số Chỉ Nguyên tố và chọn <code>1</code> trong <code>3</code> giá trị <code>{3, 5, 7}</code> ⇒ có <code>3 × 3 = 9</code> cách.
          <br/>– Bước 2c: Hai vị trí cuối cùng mỗi vị trí có <code>2</code> cách chọn từ Rổ Trung lập <code>N = {1, 9}</code> ⇒ có <code>2 × 2 = 4</code> cách.
          <br/>– Nhân lại: Trường hợp 2 có <code>12 × 9 × 4 = 432</code> mật khẩu.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Vì Trường hợp 1 có chữ số <code>2</code> còn Trường hợp 2 không có chữ số <code>2</code>, hai tập mật khẩu hoàn toàn rời nhau, tổng số mật khẩu là <code>32 + 432 = 464</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng mô hình trên bài toán thu nhỏ mật khẩu độ dài <code>2</code> chữ số: theo cùng lập luận, TH1 (có số <code>2</code>) có <code>2 × 2<sup>1</sup> = 4</code> mã là <code>{21, 29, 12, 92}</code>; TH2 (không có số <code>2</code>, gồm 1 số từ <code>{4,6,8}</code> và 1 số từ <code>{3,5,7}</code>) có <code>(2 × 3) × (1 × 3) = 18</code> mã, tổng <code>4 + 18 = 22</code> mã (đối chiếu vét cạn trên bảng <code>9 × 9 = 81</code> cặp khớp từng mã một!). Vậy với độ dài <code>4</code> chữ số, có chính xác <b>464</b> mật khẩu.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Đa thức Hàm sinh hai biến <code>(x, y)</code> tự động hóa phép đếm tổ hợp):</b> Ta dùng biến hình thức <code>x</code> để đánh dấu tính chất "chẵn" (mũ của <code>x</code> đếm số chữ số chẵn) và biến <code>y</code> để đánh dấu tính chất "nguyên tố" (mũ của <code>y</code> đếm số chữ số nguyên tố). Khi chọn <code>1</code> chữ số từ <code>{1..9}</code> điền vào <code>1</code> ô đơn lẻ:</p>
      <ul>
        <li><code>2</code> chữ số trung lập <code>{1, 9}</code> mang bậc <code>x<sup>0</sup>y<sup>0</sup> = 1</code> ⇒ đóng góp số hạng <code>2</code>.</li>
        <li><code>3</code> chữ số chỉ chẵn <code>{4, 6, 8}</code> mang bậc <code>x<sup>1</sup>y<sup>0</sup> = x</code> ⇒ đóng góp số hạng <code>3x</code>.</li>
        <li><code>3</code> chữ số chỉ nguyên tố <code>{3, 5, 7}</code> mang bậc <code>x<sup>0</sup>y<sup>1</sup> = y</code> ⇒ đóng góp số hạng <code>3y</code>.</li>
        <li><code>1</code> chữ số giao <code>{2}</code> mang cả hai tính chất <code>x<sup>1</sup>y<sup>1</sup> = xy</code> ⇒ đóng góp số hạng <code>xy</code>.</li>
      </ul>
      <p><b>Bước 2 (Trích xuất hệ số của <code>x<sup>1</sup>y<sup>1</sup></code> trong lũy thừa bậc bốn <code>(2 + 3x + 3y + xy)<sup>4</sup></code>):</b> Vì <code>4</code> ô của mật khẩu được chọn độc lập, đa thức hàm sinh cho mật khẩu <code>4</code> chữ số là tích của <code>4</code> ngoặc giống nhau <code>F(x, y) = (2 + 3x + 3y + xy)<sup>4</sup></code>. Số mật khẩu có đúng <code>1</code> chẵn và <code>1</code> nguyên tố chính là hệ số đứng trước đơn thức <code>xy</code> (chỉ có hai tổ hợp hạng tử từ 4 ngoặc nhân nhau sinh ra đúng bậc một của <code>x</code> và bậc một của <code>y</code>):</p>
      <div class="math-block">[x<sup>1</sup>y<sup>1</sup>] (2 + 3x + 3y + xy)<sup>4</sup> = ${binom('4', '1')}(1)(2<sup>3</sup>) + ${binom('4', '1')}${binom('3', '1')}(3)(3)(2<sup>2</sup>) = 4 × 8 + 12 × 9 × 4 = 32 + 432 = 464</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhánh 1 lấy một ngoặc <code>xy</code> và ba ngoặc hằng số <code>2</code> cho <code>32xy</code>; nhánh 2 lấy một ngoặc <code>3x</code>, một ngoặc <code>3y</code> và hai ngoặc hằng số <code>2</code> cho <code>432xy</code>. Tổng hệ số bằng <code>464</code>, khớp 100% với lời giải tổ hợp trực tiếp: <b>464</b> mật khẩu.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Góc nhìn Tin học Olympiad — Quy hoạch động trạng thái <code>dp[k][e][p]</code>):</b> Trong lập trình thi đấu (Digit DP), bài toán đếm xâu độ dài <code>k</code> thỏa ràng buộc số lượng chữ số được giải chuẩn mực bằng bảng quy hoạch động <code>dp[k][e][p]</code> = số chuỗi độ dài <code>k</code> từ <code>{1..9}</code> có đúng <code>e</code> chữ số chẵn và <code>p</code> chữ số nguyên tố (chỉ cần theo dõi <code>e ∈ {0, 1}</code> và <code>p ∈ {0, 1}</code> vì hễ vượt lên <code>2</code> thì không bao giờ giảm xuống <code>1</code> được nữa!). Tại bước cơ sở <code>k = 1</code>:</p>
      <ul>
        <li><code>dp[1][0][0] = 2</code> (tập <code>{1, 9}</code>); &nbsp; <code>dp[1][1][0] = 3</code> (tập <code>{4, 6, 8}</code>); &nbsp; <code>dp[1][0][1] = 3</code> (tập <code>{3, 5, 7}</code>); &nbsp; <code>dp[1][1][1] = 1</code> (tập <code>{2}</code>).</li>
      </ul>
      <p><b>Bước 2 (Chuyển trạng thái tuần tự qua <code>k = 2, 3, 4</code> bằng phép cộng – nhân ma trận):</b> Khi nối thêm chữ số thứ <code>k + 1</code> vào đuôi chuỗi độ dài <code>k</code>, ta cập nhật từng ô trạng thái:</p>
      <div class="math-block">dp[k + 1][1][1] = 2 × dp[k][1][1] + 1 × dp[k][0][0] + 3 × dp[k][0][1] + 3 × dp[k][1][0]</div>
      <ul>
        <li><b>Tại <code>k = 2</code>:</b> <code>(0,0) = 2 × 2 = 4</code>; &nbsp; <code>(1,0) = 2(3) + 3(2) = 12</code>; &nbsp; <code>(0,1) = 12</code>; &nbsp; <code>(1,1) = 2(1) + 1(2) + 3(3) + 3(3) = 22</code>.</li>
        <li><b>Tại <code>k = 3</code>:</b> <code>(0,0) = 2 × 4 = 8</code>; &nbsp; <code>(1,0) = 2(12) + 3(4) = 36</code>; &nbsp; <code>(0,1) = 36</code>; &nbsp; <code>(1,1) = 2(22) + 1(4) + 3(12) + 3(12) = 44 + 4 + 36 + 36 = 120</code>.</li>
        <li><b>Tại <code>k = 4</code>:</b> <code>dp[4][1][1] = 2(120) + 1(8) + 3(36) + 3(36) = 240 + 8 + 108 + 108 = 464</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thuật toán Quy hoạch động tính từng bước từ <code>k = 1</code> (cho <code>1</code> mã), <code>k = 2</code> (cho <code>22</code> mã), <code>k = 3</code> (cho <code>120</code> mã) đến <code>k = 4</code> cho chính xác <code>464</code> mã, kiểm chứng độc lập 100% đáp số <b>464</b> mật khẩu.</p>
    `
  });

  /* [307-2] L8 • CĐ 08 — Đề 2 (2025 AMC 8 • Problem 23): Số 4 Chữ Số Tận Cùng 99 Là Tích Của Hai Số Nguyên Tố */
  upgradeDetailedV26('307-2', {
    finalAnswerHtml: `Đáp số chính thức: Chỉ có duy nhất <b>1 số</b> thỏa mãn cả ba tính chất (là số <code>3599 = 60<sup>2</sup> − 1 = 59 × 61</code>). Vì <code>N + 1 = k<sup>2</sup></code> tận cùng <code>00</code> và <code>(k − 1), (k + 1)</code> nguyên tố nên <code>k ⋮ 30</code>, loại <code>k = 90</code> do <code>91 = 7 × 13</code>.`,
    answerCalcHtml: `Từ <code>N = (k − 1)(k + 1)</code> tận cùng <code>99</code> suy ra <code>k ∈ {40, 50, 60, 70, 80, 90, 100}</code>; chỉ <code>k = 60</code> cho hai số nguyên tố <code>59 × 61</code> ⇒ <b>1</b> số.`,
    answerVerifyHtml: `Kiểm tra số <code>3599</code> vào đề gốc: có 4 chữ số tận cùng <code>99</code>; kém <code>60<sup>2</sup> = 3600</code> đúng <code>1</code> đơn vị; và <code>3599 = 59 × 61</code> là tích đúng 2 số nguyên tố.`,
    solutionHtml: `
      <p><b>Bước 1 (Dịch tính chất (I) và (II) sang phương trình số chính phương để khoanh vùng <code>7</code> ứng viên):</b> Gọi số tự nhiên có <code>4</code> chữ số cần tìm là <code>N</code> (miền xác định <code>1000 ≤ N ≤ 9999</code>). Theo tính chất (II), <code>N</code> kém một số chính phương <code>k<sup>2</sup></code> (với <code>k</code> nguyên dương) đúng <code>1</code> đơn vị, nên ta áp dụng ngay hằng đẳng thức hiệu hai bình phương Lớp 8:</p>
      <ul>
        <li><code>N = k<sup>2</sup> − 1 = (k − 1)(k + 1)</code>.</li>
        <li><b>Chặn miền của <code>k</code> từ điều kiện 4 chữ số:</b> <code>1000 ≤ k<sup>2</sup> − 1 ≤ 9999 ⇔ 1001 ≤ k<sup>2</sup> ≤ 10000</code>. Vì <code>31<sup>2</sup> = 961 &lt; 1001 &lt; 1024 = 32<sup>2</sup></code> và <code>100<sup>2</sup> = 10000</code>, nên <code>32 ≤ k ≤ 100</code> (chú ý giữ cả biên <code>k = 100</code> ứng với <code>N = 9999</code>!).</li>
        <li><b>Khai thác chữ số tận cùng <code>99</code> ở tính chất (I):</b> Vì <code>N</code> tận cùng bằng hai chữ số <code>99</code> nên khi cộng thêm <code>1</code>, số chính phương <code>k<sup>2</sup> = N + 1</code> bắt buộc tận cùng bằng hai chữ số <code>00</code>, nghĩa là <code>k<sup>2</sup> ⋮ 100 = 2<sup>2</sup> × 5<sup>2</sup></code>. Để bình phương <code>k<sup>2</sup></code> chia hết cho <code>2<sup>2</sup> × 5<sup>2</sup></code>, bản thân <code>k</code> phải chia hết cho <code>2 × 5 = 10</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong toàn đoạn <code>[32, 100]</code>, chỉ có đúng <code>7</code> giá trị của <code>k</code> là bội của <code>10</code>: <code>k ∈ {40, 50, 60, 70, 80, 90, 100}</code>.</p>
      <p><b>Bước 2 (Phân tích điều kiện (III) — Khi nào <code>(k − 1)(k + 1)</code> là tích của đúng hai số nguyên tố?):</b> Với mọi <code>k ∈ {40, ..., 100}</code>, cả hai thừa số trong tích <code>N = (k − 1)(k + 1)</code> đều lớn hơn <code>1</code> (cụ thể <code>k − 1 ≥ 39 &gt; 1</code> và <code>k + 1 ≥ 41 &gt; 1</code>):</p>
      <div class="math-block">N = (k − 1)(k + 1) là tích đúng 2 số nguyên tố &nbsp;⇔&nbsp; Cả (k − 1) VÀ (k + 1) đồng thời là số nguyên tố!</div>
      <p><i>Giải thích vì sao:</i> Mỗi số tự nhiên lớn hơn <code>1</code> luôn phân tích được thành ít nhất <code>1</code> thừa số nguyên tố (bằng <code>1</code> khi chính nó là số nguyên tố, và từ <code>2</code> trở lên khi nó là hợp số). Do đó tổng số thừa số nguyên tố của tích <code>(k − 1)(k + 1)</code> chỉ bằng <code>1 + 1 = 2</code> khi và chỉ khi cả <code>k − 1</code> lẫn <code>k + 1</code> đều là số nguyên tố (tạo thành một <i>cặp số nguyên tố sinh đôi</i>)!</p>
      <p>✅ <b>Chốt Bước 2:</b> Bài toán quy hoàn toàn về việc kiểm tra trong <code>7</code> cặp <code>(k − 1, k + 1)</code> có bao nhiêu cặp mà cả hai số đều nguyên tố.</p>
      <p><b>Bước 3 (Kiểm tra tường minh từng ứng viên và cảnh giác "ngụy nguyên tố" <code>91 = 7 × 13</code>):</b> Ta xét lần lượt cả <code>7</code> giá trị của <code>k</code>:</p>
      <ul>
        <li><code>k = 40 ⇒ N = 39 × 41</code>: Loại ngay vì <code>39 = 3 × 13</code> chia hết cho <code>3</code> (hợp số).</li>
        <li><code>k = 50 ⇒ N = 49 × 51</code>: Loại ngay vì <code>49 = 7<sup>2</sup></code> và <code>51 = 3 × 17</code> đều là hợp số.</li>
        <li><b><code>k = 60 ⇒ N = 59 × 61 = 3599</code>:</b> Để kiểm tra tính nguyên tố của <code>59</code> và <code>61</code>, ta chỉ cần thử chia cho các số nguyên tố <code>p ≤ √61 ≈ 7.8</code> gồm <code>{2, 3, 5, 7}</code>. Cả <code>59</code> và <code>61</code> đều lẻ (không chia hết cho <code>2</code>); tổng chữ số là <code>14</code> và <code>7</code> (không chia hết cho <code>3</code>); tận cùng là <code>9</code> và <code>1</code> (không chia hết cho <code>5</code>); và <code>7 × 8 = 56 &lt; 59 &lt; 61 &lt; 63 = 7 × 9</code> (không chia hết cho <code>7</code>) ⇒ Cả <code>59</code> và <code>61</code> đều nguyên tố ⇒ <b>NHẬN!</b></li>
        <li><code>k = 70 ⇒ N = 69 × 71</code>: Loại vì <code>69 = 3 × 23</code>. &nbsp; <code>k = 80 ⇒ N = 79 × 81</code>: Loại vì <code>81 = 3<sup>4</sup></code>.</li>
        <li><code>k = 90 ⇒ N = 89 × 91</code>: <b>Cạm bẫy kinh điển của AMC 8!</b> Rất nhiều thí sinh nhìn thoáng tưởng <code>91</code> là số nguyên tố nên đếm nhầm đáp án thành <code>2</code>, nhưng thực tế <b><code>91 = 7 × 13</code></b> là hợp số (kéo theo <code>8099 = 7 × 13 × 89</code> là tích của <code>3</code> số nguyên tố) ⇒ Loại!</li>
        <li><code>k = 100 ⇒ N = 99 × 101</code>: Loại vì <code>99 = 3<sup>2</sup> × 11</code> là hợp số.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Duy nhất trường hợp <code>k = 60</code> vượt qua phép kiểm tra, sinh ra số <code>N = 3599</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu trực tiếp <code>N = 3599</code> với cả 3 mệnh đề của đề bài: (I) <code>3599</code> có 4 chữ số, hàng chục và hàng đơn vị đều là <code>9</code>; (II) <code>3599 + 1 = 3600 = 60<sup>2</sup></code> là số chính phương; (III) <code>3599 = 59 × 61</code> là tích của đúng hai số nguyên tố. Vậy chỉ có duy nhất <b>1</b> số tự nhiên thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tuyệt kỹ Sàng Bội của <code>30</code> cho cặp số nguyên tố sinh đôi — Loại thẳng 5/7 ứng viên trong 3 giây):</b> Thay vì phải thử từng trường hợp <code>k = 40, 50, ..., 100</code>, ta dùng tính chia hết cho <code>3</code> của ba số tự nhiên liên tiếp <code>(k − 1), k, (k + 1)</code>:</p>
      <ul>
        <li>Trong <code>3</code> số nguyên liên tiếp bất kỳ, <b>luôn tồn tại đúng một số chia hết cho <code>3</code></b>.</li>
        <li>Vì <code>k − 1 ≥ 39 &gt; 3</code> và <code>k + 1 ≥ 41 &gt; 3</code> đều bắt buộc là số nguyên tố (từ tính chất III), không số nào trong hai số đó được phép chia hết cho <code>3</code>!</li>
        <li>Suy ra số đứng kẹp ở chính giữa là <b><code>k</code> bắt buộc phải chia hết cho <code>3</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Giao hai điều kiện chia hết cho <code>10</code> và chia hết cho <code>3</code>):</b> Từ chữ số tận cùng <code>99</code> của <code>N = k<sup>2</sup> − 1</code> ta có <code>k ⋮ 10</code>; kết hợp với <code>k ⋮ 3</code> và <code>ƯCLN(10, 3) = 1</code>, suy ra <code>k</code> bắt buộc chia hết cho <code>10 × 3 = 30</code>!</p>
      <div class="math-block">32 ≤ k ≤ 100 &nbsp;và&nbsp; k ⋮ 30 &nbsp;⇒&nbsp; k ∈ {60, 90} &nbsp;⇒&nbsp; Xét duy nhất 59 × 61 và 89 × 91</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ còn đúng <code>2</code> ứng viên trong toàn bộ miền 4 chữ số! Tại <code>k = 90</code> ta có <code>91 = 70 + 21 = 7 × 13</code> là hợp số nên bị loại; tại <code>k = 60</code> cả <code>59</code> và <code>61</code> đều không chia hết cho <code>2, 3, 5, 7</code> nên nguyên tố, cho <code>N = 3599</code>. Phép sàng mô-đun <code>30</code> khẳng định chắc chắn chỉ có <b>1</b> số thỏa mãn.</p>
    `
  });

  /* [307-3] L8 • CĐ 08 — Đề 3 (2025 AMC 10A • Problem 3): Đếm Tam Giác Cân Cạnh Nguyên Có Cạnh Dài Nhất 2025 */
  upgradeDetailedV26('307-3', {
    finalAnswerHtml: `Đáp số chính thức: Có tất cả <b>3037</b> tam giác cân thỏa mãn đề bài. Nhánh có hai cạnh bên đạt <code>2025</code> gồm <code>2025</code> tam giác <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code>, và nhánh chỉ cạnh đáy bằng <code>2025</code> gồm <code>1012</code> tam giác <code>(a, a, 2025)</code> với <code>1013 ≤ a ≤ 2024</code>.`,
    answerCalcHtml: `Nhánh <code>(2025, 2025, b)</code> có <code>1 ≤ b ≤ 2025</code> cho <code>2025</code> tam giác; nhánh <code>(a, a, 2025)</code> với <code>2a &gt; 2025, a ≤ 2024</code> có <code>2024 − 1013 + 1 = 1012</code> tam giác ⇒ <code>2025 + 1012 = 3037</code>.`,
    answerVerifyHtml: `Kiểm chứng bằng Nguyên lý Bù trừ: <code>|A| = 2025</code> tam giác <code>(2025, 2025, b)</code> cộng <code>|B| = 1013</code> tam giác <code>(a, a, 2025)</code> trừ <code>1</code> tam giác đều <code>(2025, 2025, 2025)</code> bằng <code>3037</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân hoạch không trùng lặp theo vai trò của cạnh dài nhất <code>2025</code> trong tam giác cân):</b> Một tam giác cân có độ dài ba cạnh nguyên dương luôn viết được dưới dạng có ít nhất hai cạnh bằng nhau (tính theo bộ ba độ dài không phân biệt thứ tự, tức hai tam giác bằng nhau chỉ tính là <code>1</code> loại tam giác). Đề bài 2025 AMC 10A cho giá trị lớn nhất trong ba cạnh đúng bằng <code>2025</code>. Để không đếm trùng tam giác đều <code>(2025, 2025, 2025)</code> hai lần, ta chia thành <code>2</code> trường hợp đôi một rời nhau:</p>
      <ul>
        <li><b>Trường hợp 1 (Hai cạnh bên bằng nhau cùng đạt giá trị lớn nhất <code>2025</code>):</b> Bộ ba cạnh có dạng <code>(2025, 2025, b)</code> với <code>b</code> là số nguyên dương và <code>1 ≤ b ≤ 2025</code> (bao gồm luôn tam giác đều tại <code>b = 2025</code>).</li>
        <li><b>Trường hợp 2 (Chỉ có duy nhất cạnh đáy đạt <code>2025</code>, còn hai cạnh bên bằng nhau nhỏ hơn hẳn <code>2025</code>):</b> Bộ ba cạnh có dạng <code>(a, a, 2025)</code> với <code>a</code> là số nguyên dương và <b><code>a &lt; 2025</code></b> (tức <code>a ≤ 2024</code>, tách rời hoàn toàn khỏi Trường hợp 1!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi tam giác cân cạnh nguyên có cạnh lớn nhất <code>2025</code> thuộc đúng một trong hai họ rời nhau: <code>(2025, 2025, b)</code> với <code>b ≤ 2025</code> hoặc <code>(a, a, 2025)</code> với <code>a ≤ 2024</code>.</p>
      <p><b>Bước 2 (Áp dụng Bất đẳng thức tam giác cho cả hai trường hợp và thiết lập tổng đếm):</b> Ba số dương tạo thành độ dài ba cạnh của một tam giác không suy biến khi và chỉ khi <i>tổng hai cạnh ngắn hơn lớn hẳn hơn cạnh dài nhất</i>:</p>
      <div class="math-block">Tổng số tam giác = |{b ∈ ℤ : 1 ≤ b ≤ 2025}| + |{a ∈ ℤ : 1013 ≤ a ≤ 2024}| = 2025 + 1012 = 3037</div>
      <p>✅ <b>Chốt Bước 2:</b> Sau khi lọc qua bất đẳng thức tam giác, Trường hợp 1 đóng góp <code>2025</code> tam giác và Trường hợp 2 đóng góp <code>1012</code> tam giác.</p>
      <p><b>Bước 3 (Giải chi tiết từng bất phương trình nguyên và áp dụng công thức đếm đoạn <code>Cuối − Đầu + 1</code>):</b> Ta kiểm tra kỹ từng biên để không bị lệch <code>±1</code> (lỗi "off-by-one" rất hay gặp trong phòng thi):</p>
      <ul>
        <li><b>Đếm Trường hợp 1 — Bộ <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code>:</b> Cạnh dài nhất là <code>2025</code>, còn tổng hai cạnh kia là <code>2025 + b</code>. Vì <code>b ≥ 1</code> nên <code>2025 + b ≥ 2026 &gt; 2025</code> luôn đúng với mọi <code>b ∈ {1, 2, ..., 2025}</code>! Số giá trị của <code>b</code> là <code>2025 − 1 + 1 = 2025</code> tam giác.</li>
        <li><b>Đếm Trường hợp 2 — Bộ <code>(a, a, 2025)</code> với <code>a ≤ 2024</code>:</b> Cạnh dài nhất là <code>2025</code>, nên bất đẳng thức tam giác đòi hỏi tổng hai cạnh bên phải lớn hẳn hơn cạnh đáy: <code>a + a &gt; 2025 ⇔ 2a &gt; 2025 ⇔ a &gt; 1012.5</code>.</li>
        <li>Vì <code>a</code> là số nguyên, số nguyên nhỏ nhất lớn hơn <code>1012.5</code> là <b><code>a = 1013</code></b> (kiểm tra: tại <code>a = 1012</code> thì <code>1012 + 1012 = 2024 &lt; 2025</code> không khép nổi tam giác; tại <code>a = 1013</code> thì <code>1013 + 1013 = 2026 &gt; 2025</code> tạo tam giác tù cân rất dẹt hợp lệ!).</li>
        <li>Số các số nguyên liên tiếp từ <code>1013</code> đến <code>2024</code> là: <code>2024 − 1013 + 1 = 1011 + 1 = 1012</code> tam giác.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cộng hai tập rời nhau được <code>2025 + 1012 = 3037</code> tam giác cân.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử nghiệm công thức tổng quát cho số lẻ <code>L = 2k + 1</code> (cho kết quả <code>(2k + 1) + k = 3k + 1</code>) trên mẫu nhỏ <code>L = 5</code> (<code>k = 2</code>): công thức báo <code>3(2) + 1 = 7</code> tam giác; liệt kê tay toàn bộ gồm <code>5</code> bộ <code>(5, 5, 1), (5, 5, 2), (5, 5, 3), (5, 5, 4), (5, 5, 5)</code> và <code>2</code> bộ <code>(3, 3, 5), (4, 4, 5)</code> — đúng <code>7</code> tam giác không sai một li! Với <code>L = 2025</code> (<code>k = 1012</code>), ta có <code>3 × 1012 + 1 = 3037</code>. Vậy đáp số chính xác là <b>3037</b> tam giác cân.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Nguyên lý Bao hàm – Loại trừ <code>|A ∪ B| = |A| + |B| − |A ∩ B|</code> chống nhầm biên <code>2024/2025</code>):</b> Nếu trong lúc làm bài thi áp lực thời gian, bạn sợ quên trừ biên <code>a ≤ 2024</code>, hãy cứ đếm thoải mái cả hai tập hợp cho phép chạm tới <code>2025</code> rồi trừ phần giao ở bước cuối!</p>
      <ul>
        <li><b>Tập <code>A</code></b> gồm mọi tam giác cân dạng <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code>: bất đẳng thức tam giác <code>2025 + b &gt; 2025 ⇔ b ≥ 1</code> luôn thỏa mãn, nên <code>|A| = 2025</code>.</li>
        <li><b>Tập <code>B</code></b> gồm mọi tam giác cân dạng <code>(a, a, 2025)</code> với <code>a ≤ 2025</code>: bất đẳng thức tam giác <code>a + a &gt; 2025 ⇔ a ≥ 1013</code> cho <code>a ∈ {1013, 1014, ..., 2025}</code>, nên <code>|B| = 2025 − 1013 + 1 = 1013</code>.</li>
      </ul>
      <p><b>Bước 2 (Xác định phần giao <code>A ∩ B</code> và áp dụng công thức bù trừ hai tập hợp):</b> Một tam giác thuộc đồng thời cả tập <code>A</code> (có hai cạnh bằng <code>2025</code>) và tập <code>B</code> (cạnh còn lại cũng bằng <code>2025</code>) khi và chỉ khi cả ba cạnh đều bằng <code>2025</code> — tức là duy nhất <b><code>1</code> tam giác đều</b> <code>(2025, 2025, 2025)</code>!</p>
      <div class="math-block">|A ∪ B| = |A| + |B| − |A ∩ B| = 2025 + 1013 − 1 = 3037</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Công thức Bao hàm – Loại trừ cho phép giữ nguyên cận trên <code>2025</code> ở cả hai tập rồi trừ đi <code>|A ∩ B| = 1</code>, thu được kết quả <code>2025 + 1013 − 1 = 3037</code> trùng khít 100% với phương pháp phân hoạch rời nhau ở Cách 1: <b>3037</b> tam giác cân.</p>
    `
  });

  /* [307-4] L8 • CĐ 08 — Đề 4 (Thử Thách Khó Hơn): Hoán Vị Mất Trật Tự (Derangement) — 4 Học Sinh Nhận Sai Mũ */
  upgradeDetailedV26('307-4', {
    finalAnswerHtml: `Đáp số chính thức: Có tất cả <b>9 cách</b> phân phát mũ sao cho không bạn nào đội đúng mũ của mình (số hoán vị mất trật tự <code>D<sub>4</sub> = 9</code>). Trong đó gồm <code>3</code> cách chia thành hai cặp đổi chéo mũ cho nhau và <code>6</code> cách trao mũ xoay vòng khép kín cả <code>4</code> người.`,
    answerCalcHtml: `Phân tích theo chu trình không điểm bất động: kiểu hai cặp đổi chéo <code>(2 + 2)</code> có <code>3</code> cách; kiểu một vòng <code>4</code> người có <code>3! = 6</code> cách ⇒ <code>D<sub>4</sub> = 3 + 6 = 9</code>.`,
    answerVerifyHtml: `Kiểm chứng qua tổng toàn bộ <code>4! = 24</code> hoán vị: <code>1</code> cách đúng cả 4 + <code>0</code> cách đúng 3 + <code>6</code> cách đúng 2 + <code>8</code> cách đúng 1 + <code>9</code> cách đúng 0 = <code>24</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích cấu trúc Chu trình hoán vị khi không ai nhận đúng mũ của chính mình):</b> Đây là bài toán kinh điển <b>Hoán vị mất trật tự (Derangement <code>D<sub>n</sub></code>)</b> của Nicolas Bernoulli và Leonhard Euler. Hãy vẽ mũi tên từ mỗi người tới chủ nhân thật sự của chiếc mũ mà người đó đang đội: vì không ai đội mũ của chính mình (không có vòng tự khép độ dài <code>1</code>), và mỗi chiếc mũ chỉ có <code>1</code> người đội, các mũi tên bắt buộc nối đuôi nhau tạo thành các <b>chu trình khép kín rời nhau</b> mà mỗi chu trình có độ dài <b>ít nhất bằng <code>2</code></b>. Với tổng cộng <code>4</code> học sinh <code>{A, B, C, D}</code>, số <code>4</code> chỉ có đúng <code>2</code> cách phân tích thành tổng các số nguyên <code>≥ 2</code>:</p>
      <ul>
        <li><b>Kiểu chu trình 1 (<code>4 = 2 + 2</code>):</b> Bốn bạn tách thành <code>2</code> cặp đôi rời nhau, hai người trong mỗi cặp đổi chéo mũ tay đôi cho nhau (ví dụ <code>A ↔ B</code> và <code>C ↔ D</code>).</li>
        <li><b>Kiểu chu trình 2 (<code>4 = 4</code>):</b> Cả <code>4</code> bạn nối thành một vòng tròn trao đổi duy nhất đi qua đủ <code>4</code> người (ví dụ <code>A → B → C → D → A</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi cách đội sai toàn bộ <code>4</code> chiếc mũ đều thuộc đúng một trong hai kiểu cấu trúc rời nhau: hai chu trình độ dài <code>2</code> hoặc một chu trình độ dài <code>4</code>.</p>
      <p><b>Bước 2 (Thiết lập công thức đếm tổng quát cho hai kiểu chu trình):</b> Cộng số cấu hình của từng kiểu chu trình đôi một rời nhau:</p>
      <div class="math-block">D<sub>4</sub> = Số cấu hình kiểu (2 + 2) + Số cấu hình kiểu (vòng 4) = 3 + (3 × 2 × 1) = 3 + 6 = 9 (cách)</div>
      <p>✅ <b>Chốt Bước 2:</b> Số hoán vị mất trật tự của <code>4</code> phần tử bằng <code>D<sub>4</sub> = 9</code>.</p>
      <p><b>Bước 3 (Đếm tường minh và liệt kê cụ thể từng cách để chắc chắn không trùng, không sót):</b></p>
      <ul>
        <li><b>Đếm Kiểu 1 — Hai cặp đổi chéo mũ tay đôi <code>(2 + 2)</code>:</b> Lấy bạn <code>A</code> làm mốc cố định. Bạn <code>A</code> chỉ cần chọn <code>1</code> đối tác trong <code>3</code> bạn còn lại <code>{B, C, D}</code> để đổi mũ tay đôi với mình ⇒ có <b><code>3</code> cách chọn</b>. Ngay khi cặp của <code>A</code> đã chốt, <code>2</code> người còn thừa tự động phải đổi chéo mũ với nhau theo <code>1</code> cách duy nhất! Ba cách đó là:
          <br/>(1) <code>(B, A, D, C)</code> [<code>A ↔ B, C ↔ D</code>]; &nbsp; (2) <code>(C, D, A, B)</code> [<code>A ↔ C, B ↔ D</code>]; &nbsp; (3) <code>(D, C, B, A)</code> [<code>A ↔ D, B ↔ C</code>].</li>
        <li><b>Đếm Kiểu 2 — Một vòng xoay đơn cả 4 người <code>A → x → y → z → A</code>:</b> Xuất phát từ mốc cố định <code>A</code>:
          <br/>– Chọn chiếc mũ <code>x</code> mà <code>A</code> đội (<code>x ∈ {B, C, D}</code>): có <code>3</code> cách.
          <br/>– Chọn chiếc mũ <code>y</code> mà bạn <code>x</code> đội: <code>y</code> không được là <code>x</code> (mũ của chính mình) và cũng <b>không được là <code>A</code></b> (nếu <code>y = A</code> thì vòng khép sớm thành cặp <code>2</code> người <code>A ↔ x</code> đã tính ở Kiểu 1!), nên <code>y</code> có <code>2</code> cách chọn từ hai bạn còn lại.
          <br/>– Bạn <code>y</code> bắt buộc đội mũ của người cuối cùng <code>z</code> (<code>1</code> cách), và bạn <code>z</code> đội chiếc mũ còn lại là mũ <code>A</code> (<code>1</code> cách).
          <br/>– Theo Quy tắc nhân: Kiểu 2 có <code>3 × 2 × 1 =</code> <b><code>6</code> cách</b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng cộng có <code>3 + 6 = 9</code> cách phân phát mũ thỏa mãn không ai đội đúng mũ của mình.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm toán toàn bộ không gian <code>4! = 24</code> cách phát 4 chiếc mũ theo số người đội ĐÚNG mũ (<code>k = 0, 1, 2, 3, 4</code>): <code>k = 4</code> người đúng có <code>1</code> cách; <code>k = 3</code> người đúng có <code>0</code> cách (vì 3 người đúng thì người thứ 4 tự đúng!); <code>k = 2</code> người đúng có ${binom('4', '2')} × <code>D<sub>2</sub> = 6 × 1 = 6</code> cách; <code>k = 1</code> người đúng có ${binom('4', '1')} × <code>D<sub>3</sub> = 4 × 2 = 8</code> cách; suy ra <code>k = 0</code> người đúng phải bằng <code>24 − (1 + 0 + 6 + 8) = 24 − 15 = 9</code> cách (khớp 100%!). Vậy có tất cả <b>9</b> cách.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Công thức Truy hồi Mất trật tự của Euler <code>D<sub>n</sub> = (n − 1)(D<sub>n − 1</sub> + D<sub>n − 2</sub>)</code> xây từ gốc):</b> Thay vì phân tích chu trình, ta xây dựng công thức truy hồi tổng quát dùng được cho cả <code>n = 5, 6, ...</code> người! Trước hết nhẩm nhanh các trường hợp nhỏ nhất: với <code>n = 1</code> người không thể đội sai nên <code>D<sub>1</sub> = 0</code>; với <code>n = 2</code> người chỉ có <code>1</code> cách đổi chéo nên <code>D<sub>2</sub> = 1</code>; với <code>n = 3</code> người chỉ có <code>2</code> vòng xoay <code>(B, C, A)</code> và <code>(C, A, B)</code> nên <code>D<sub>3</sub> = 2</code>.</p>
      <p><b>Bước 2 (Phân nhánh lựa chọn đầu tiên của bạn <code>A</code> khi <code>n = 4</code>):</b> Bạn <code>A</code> có <b><code>3</code> cách</b> chọn đội chiếc mũ của một bạn <code>X ∈ {B, C, D}</code>. Sau khi <code>A</code> đã lấy mũ của <code>X</code>, đối với bạn <code>X</code> xảy ra đúng <code>2</code> nhánh loại trừ nhau:</p>
      <ul>
        <li><b>Nhánh 1 (<code>X</code> lấy luôn chiếc mũ của <code>A</code>):</b> Hai bạn <code>A</code> và <code>X</code> đã đổi chéo xong; bài toán còn lại đúng <code>2</code> bạn kia với <code>2</code> chiếc mũ của họ không ai đội đúng mũ mình ⇒ có <code>D<sub>2</sub> = 1</code> cách.</li>
        <li><b>Nhánh 2 (<code>X</code> KHÔNG được lấy chiếc mũ của <code>A</code>):</b> Lúc này còn <code>3</code> bạn <code>{X, Y, Z}</code> và <code>3</code> chiếc mũ <code>{mũ A, mũ Y, mũ Z}</code> với luật cấm: <code>Y</code> cấm đội mũ <code>Y</code>, <code>Z</code> cấm đội mũ <code>Z</code>, và <b><code>X</code> cấm đội mũ <code>A</code></b>! Tạm coi "mũ <code>A</code>" chính là "mũ cấm riêng của <code>X</code>", bài toán đẳng cấu 100% với bài mất trật tự cho <code>3</code> người ⇒ có <code>D<sub>3</sub> = 2</code> cách!</li>
      </ul>
      <div class="math-block">D<sub>4</sub> = (4 − 1) × (D<sub>3</sub> + D<sub>2</sub>) = 3 × (2 + 1) = 9; &nbsp;&nbsp; đối chiếu Bù trừ: 4!(1 − ${frac('1', '1!')} + ${frac('1', '2!')} − ${frac('1', '3!')} + ${frac('1', '4!')}) = 12 − 4 + 1 = 9</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả công thức truy hồi Euler <code>3 × (2 + 1) = 9</code> lẫn công thức Bao hàm – Loại trừ <code>24 − 24 + 12 − 4 + 1 = 9</code> đều khớp tuyệt đối với kết quả đếm chu trình ở Cách 1: <b>9</b> cách.</p>
    `
  });

  /* [308-1] L8 • CĐ 09 — Trung Vị Nhỏ Nhất Bảng 5×5 */
  upgradeDetailedV26('308-1', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị nhỏ nhất có thể của <code>M</code> là <b>9</b>. Chuẩn hóa <code>5</code> nhóm thành bảng <code>5 × 5</code> xếp tăng theo hàng và cột trung vị cho thấy có ít nhất <code>3 × 3 = 9</code> số nguyên dương phân biệt <code>≤ M</code>, suy ra <code>M ≥ 9</code>.`,
    answerCalcHtml: `Ba nhóm có trung vị nhỏ nhất mỗi nhóm chứa <code>3</code> phần tử <code>≤ M</code> đôi một phân biệt, nên tập <code>{1..M}</code> có ít nhất <code>3 × 3 = 9</code> số ⇒ <code>M ≥ 9</code>.`,
    answerVerifyHtml: `Chia cụ thể 5 nhóm: <code>{1, 2, 3, 20, 21}</code>, <code>{4, 5, 6, 22, 23}</code>, <code>{7, 8, 9, 24, 25}</code>, <code>{10..14}</code>, <code>{15..19}</code> có 5 trung vị <code>{3, 6, 9, 12, 17}</code> đạt trung vị <b>9</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuẩn hóa <code>5</code> nhóm thành ma trận <code>5 × 5</code> có thứ tự hai chiều để định vị <code>M</code>):</b> Với bất kỳ cách phân hoạch <code>25</code> số nguyên dương <code>{1, 2, ..., 25}</code> nào thành <code>5</code> nhóm rời nhau (mỗi nhóm gồm <code>5</code> số), ta thực hiện hai phép sắp xếp hình thức không làm thay đổi các nhóm:</p>
      <ul>
        <li><b>Sắp xếp ngang trong từng nhóm:</b> Viết <code>5</code> số của mỗi nhóm theo thứ tự tăng dần từ trái sang phải (Cột <code>1</code> đến Cột <code>5</code>). Khi đó số trung vị (phần tử đứng thứ <code>3</code>) của cả <code>5</code> nhóm đều nằm thẳng hàng ở <b>Cột <code>3</code></b>.</li>
        <li><b>Sắp xếp dọc thứ tự 5 hàng:</b> Đổi chỗ các hàng từ trên xuống dưới sao cho <code>5</code> số trung vị ở Cột <code>3</code> cũng tăng dần: <code>m<sub>1</sub> &lt; m<sub>2</sub> &lt; m<sub>3</sub> &lt; m<sub>4</sub> &lt; m<sub>5</sub></code>. Theo định nghĩa đề bài, trung vị của <code>5</code> số trung vị chính là phần tử đứng giữa <b><code>M = m<sub>3</sub></code></b> (tọa lạc tại Hàng <code>3</code>, Cột <code>3</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trên bảng chuẩn hóa <code>5 × 5</code>, đại lượng cần cực tiểu hóa <code>M</code> nằm ở ô tâm <code>(3, 3)</code> với <code>m<sub>1</sub> &lt; m<sub>2</sub> &lt; m<sub>3</sub> = M</code>.</p>
      <p><b>Bước 2 (Đếm khối góc trên-trái <code>3 × 3</code> để chứng minh chặt chẽ chặn dưới <code>M ≥ 9</code>):</b> Xét khối vuông con gồm <code>3</code> hàng đầu tiên (Hàng <code>1, 2, 3</code>) giao với <code>3</code> cột đầu tiên (Cột <code>1, 2, 3</code>) chứa tổng cộng <code>3 × 3 = 9</code> ô số:</p>
      <div class="math-block">Hàng i ∈ {1, 2, 3}: &nbsp; a<sub>i,1</sub> &lt; a<sub>i,2</sub> &lt; a<sub>i,3</sub> = m<sub>i</sub> ≤ m<sub>3</sub> = M &nbsp;⇒&nbsp; Có ít nhất 3 × 3 = 9 số phân biệt thuộc {1, ..., M} &nbsp;⇒&nbsp; M ≥ 9</div>
      <p><i>Giải thích vì sao không thể nhỏ hơn 9:</i> Ở Hàng <code>1</code> có ba số <code>a<sub>1,1</sub> &lt; a<sub>1,2</sub> &lt; m<sub>1</sub> &lt; M</code>; ở Hàng <code>2</code> có ba số <code>a<sub>2,1</sub> &lt; a<sub>2,2</sub> &lt; m<sub>2</sub> &lt; M</code>; ở Hàng <code>3</code> có ba số <code>a<sub>3,1</sub> &lt; a<sub>3,2</sub> &lt; m<sub>3</sub> = M</code>. Vì <code>25</code> số nguyên dương từ <code>1</code> đến <code>25</code> mỗi số chỉ xuất hiện đúng <code>1</code> lần trong toàn bảng, cả <code>9</code> con số trong khối <code>3 × 3</code> này đôi một khác nhau và đều thuộc tập các số nguyên dương không vượt quá <code>M</code> là <code>{1, 2, ..., M}</code> (vốn chỉ có <code>M</code> phần tử)!</p>
      <p>✅ <b>Chốt Bước 2:</b> Lực lượng tập <code>{1, ..., M}</code> phải chứa đủ ít nhất <code>9</code> phần tử phân biệt, suy ra bất đẳng thức <code>M ≥ 9</code> luôn đúng với mọi cách chia nhóm.</p>
      <p><b>Bước 3 (Xây dựng tường minh cách chia <code>5</code> nhóm đạt đúng dấu bằng cực tiểu <code>M = 9</code>):</b> Để chứng minh <code>9</code> thật sự là giá trị nhỏ nhất (chứ không phải <code>10</code> hay <code>11</code>), ta điền khít <code>9</code> số nhỏ nhất <code>{1, 2, ..., 9}</code> vào khối <code>3 × 3</code> góc trên-trái, rồi lấy <code>6</code> số lớn <code>{20..25}</code> lấp vào hai cột bên phải của <code>3</code> hàng đầu:</p>
      <ul>
        <li><b>Nhóm 1:</b> <code>{1, 2, <b>3</b>, 20, 21}</code> ⇒ số trung vị đứng thứ ba là <code>m<sub>1</sub> = 3</code>.</li>
        <li><b>Nhóm 2:</b> <code>{4, 5, <b>6</b>, 22, 23}</code> ⇒ số trung vị đứng thứ ba là <code>m<sub>2</sub> = 6</code>.</li>
        <li><b>Nhóm 3:</b> <code>{7, 8, <b>9</b>, 24, 25}</code> ⇒ số trung vị đứng thứ ba là <code>m<sub>3</sub> = 9</code>.</li>
        <li><b>Nhóm 4:</b> <code>{10, 11, <b>12</b>, 13, 14}</code> ⇒ số trung vị đứng thứ ba là <code>m<sub>4</sub> = 12</code>.</li>
        <li><b>Nhóm 5:</b> <code>{15, 16, <b>17</b>, 18, 19}</code> ⇒ số trung vị đứng thứ ba là <code>m<sub>5</sub> = 17</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cấu hình tường minh trên hợp lệ 100% và cho dãy <code>5</code> trung vị <code>(3, 6, 9, 12, 17)</code> có trung vị đúng bằng <code>M = 9</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm toán lại <code>5</code> nhóm ở Bước 3: mỗi nhóm có đúng <code>5</code> số đã xếp tăng dần; hợp của <code>5</code> nhóm phủ đủ <code>1..9</code> (9 số), <code>10..19</code> (10 số) và <code>20..25</code> (6 số), tổng <code>9 + 10 + 6 = 25</code> số không trùng không sót; dãy trung vị <code>{3, 6, 9, 12, 17}</code> có số đứng thứ ba bằng <code>9</code>. Vậy giá trị nhỏ nhất có thể của <code>M</code> bằng <b>9</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tổng quát hóa lên bảng vuông lẻ <code>(2r + 1) × (2r + 1)</code> trong các đề AMC / AIME):</b> Hãy xét bài toán tổng quát: chia các số nguyên từ <code>1</code> đến <code>(2r + 1)<sup>2</sup></code> thành <code>2r + 1</code> nhóm, mỗi nhóm gồm <code>2r + 1</code> số (bài toán đề gốc ứng với <code>r = 2</code> nên <code>2r + 1 = 5</code> và <code>5<sup>2</sup> = 25</code>). Trong một dãy lẻ gồm <code>2r + 1</code> số xếp tăng dần, phần tử trung vị đứng ở vị trí chính giữa là vị trí thứ <code>r + 1</code> (có <code>r</code> số nhỏ hơn nó đứng trước và <code>r</code> số lớn hơn nó đứng sau).</p>
      <p><b>Bước 2 (Chứng minh công thức số chính phương <code>M<sub>min</sub> = (r + 1)<sup>2</sup></code>):</b> Để trung vị của <code>2r + 1</code> trung vị đạt giá trị <code>M</code>, cần có ít nhất <code>r + 1</code> nhóm có trung vị <code>≤ M</code>; mỗi nhóm trong <code>r + 1</code> nhóm đó đóng góp <code>r + 1</code> phần tử đầu tiên đều <code>≤ M</code>:</p>
      <div class="math-block">M<sub>min</sub>(2r + 1) = (r + 1) × (r + 1) = (r + 1)<sup>2</sup> &nbsp;⇒&nbsp; Với r = 2 (bảng 5 × 5): M<sub>min</sub> = (2 + 1)<sup>2</sup> = 3<sup>2</sup> = 9</div>
      <ul>
        <li>Kiểm tra điều kiện đủ số lớn để bù vào đuôi của <code>r + 1</code> nhóm đầu: mỗi nhóm trong <code>r + 1</code> nhóm đầu cần thêm <code>r</code> phần tử lớn hơn trung vị của nó, tức cần tổng cộng <code>r(r + 1)</code> số ngoài khối.</li>
        <li>Số phần tử còn lại ngoài khối <code>(r + 1)<sup>2</sup></code> là <code>(2r + 1)<sup>2</sup> − (r + 1)<sup>2</sup> = 3r<sup>2</sup> + 2r ≥ r<sup>2</sup> + r = r(r + 1)</code> (luôn dư sức với mọi <code>r ≥ 1</code>!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử với bảng nhỏ <code>r = 1</code> (<code>3</code> nhóm × <code>3</code> số từ <code>1..9</code>): công thức cho <code>(1 + 1)<sup>2</sup> = 4</code>, đạt được tại <code>{1, 2, 8}, {3, 4, 9}, {5, 6, 7}</code> (trung vị của <code>2, 4, 6</code> là <code>4</code>). Thay <code>r = 2</code> cho bảng <code>5 × 5</code> khẳng định chắc chắn <code>M<sub>min</sub> =</code> <b>9</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Chứng minh Phản chứng trực tiếp bằng Nguyên lý Chuồng bồ câu Dirichlet):</b> Thay vì lập bảng tọa độ hai chiều, trong bài thi tự luận ta có thể trình bày lời giải phản chứng cực kỳ súc tích chỉ trong vài dòng! Giả sử phản chứng rằng tồn tại một cách chia <code>25</code> số <code>{1, 2, ..., 25}</code> thành <code>5</code> nhóm 5 số sao cho trung vị của <code>5</code> số trung vị thỏa mãn <b><code>M ≤ 8</code></b>.</p>
      <p><b>Bước 2 (Đếm số phần tử bị nhốt trong tập <code>{1, 2, ..., 8}</code> để chỉ ra mâu thuẫn):</b> Vì <code>M</code> là số đứng thứ <code>3</code> khi xếp <code>5</code> số trung vị theo thứ tự không giảm <code>m<sub>1</sub> ≤ m<sub>2</sub> ≤ m<sub>3</sub> = M ≤ m<sub>4</sub> ≤ m<sub>5</sub></code>, giả thiết <code>M ≤ 8</code> kéo theo cả ba nhóm đầu đều có trung vị không vượt quá <code>8</code>:</p>
      <div class="math-block">m<sub>1</sub> &lt; m<sub>2</sub> &lt; m<sub>3</sub> ≤ 8 &nbsp;⇒&nbsp; |Các số thuộc 3 nhóm đầu và ≤ 8| ≥ 3 + 3 + 3 = 9 &gt; |{1, 2, ..., 8}| = 8 (Vô lý!)</div>
      <ul>
        <li>Cụ thể: trong mỗi nhóm 5 số có trung vị <code>m<sub>i</sub> ≤ 8</code>, bản thân số trung vị (đứng thứ <code>3</code>) cùng với <code>2</code> số đứng trước nó (thứ <code>1</code> và thứ <code>2</code>) đều nhỏ hơn hoặc bằng <code>m<sub>i</sub> ≤ 8</code>, nên cả <code>3</code> số này đều phải lấy từ tập <code>S = {1, 2, 3, 4, 5, 6, 7, 8}</code>.</li>
        <li>Vì <code>3</code> nhóm hoàn toàn rời nhau, tổng cộng cần ít nhất <code>3 × 3 = 9</code> số nguyên dương phân biệt nằm trong tập <code>S</code>, trong khi tập <code>S</code> chỉ có vỏn vẹn <code>8</code> con số!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mâu thuẫn Dirichlet <code>9 &gt; 8</code> bác bỏ hoàn toàn khả năng <code>M ≤ 8</code>, buộc <code>M ≥ 9</code>. Kết hợp với cấu hình mẫu có các trung vị <code>{3, 6, 9, 12, 17}</code> đạt <code>M = 9</code>, ba phương pháp cùng chốt cứng đáp số <b>9</b>.</p>
    `
  });

  /* [308-2] L8 • CĐ 09 — Đề 2 (2024 AMC 10B • Problem 12): Tập Con Không Bao Hàm Nhau & Số Ngôn Ngữ Tối Thiểu */
  upgradeDetailedV26('308-2', {
    finalAnswerHtml: `Đáp số chính thức: Tổng số ngôn ngữ nhỏ nhất của đoàn là <b>9</b>. Vì mỗi em nói đúng <code>k</code> ngôn ngữ và không hai bạn nào trùng nhau nên cần <code>C(n, k) ≥ 100</code>; tại <code>n = 8</code> tối đa chỉ đạt <code>C(8, 4) = 70 &lt; 100</code>, còn <code>n = 9</code> đạt <code>C(9, 4) = 126 ≥ 100</code>.`,
    answerCalcHtml: `Cần <code>C(n, k) ≥ 100</code>; tại <code>n = 8</code> đỉnh lớn nhất là <code>C(8, 4) = 70 &lt; 100</code> (loại), tại <code>n = 9</code> có <code>C(9, 4) = (9 × 8 × 7 × 6) ÷ 24 = 126 ≥ 100</code>.`,
    answerVerifyHtml: `Chọn <code>100</code> tập con <code>4</code> ngôn ngữ phân biệt từ <code>9</code> ngôn ngữ: không thể có ngôn ngữ nào bị bỏ trống vì <code>8</code> ngôn ngữ chỉ sinh tối đa <code>70 &lt; 100</code> tập con, nên đoàn biết đúng <b>9</b> ngôn ngữ.`,
    solutionHtml: `
      <p><b>Bước 1 (Dịch điều kiện giao tiếp đôi một sang bài toán Tập con cùng lực lượng <code>k</code>):</b> Gọi <code>n</code> là tổng số ngôn ngữ mà cả đoàn <code>100</code> học sinh biết (tập hợp vũ trụ <code>U</code> gồm <code>n</code> ngôn ngữ). Vốn ngôn ngữ của mỗi học sinh <code>i</code> là một tập con <code>A<sub>i</sub> ⊂ U</code> có đúng <code>|A<sub>i</sub>| = k</code> phần tử (<code>1 ≤ k ≤ n</code>). Hãy phân tích điều kiện của đề thi 2024 AMC 10B cho hai học sinh bất kỳ có hai tập ngôn ngữ <code>A</code> và <code>B</code> cùng cỡ <code>k</code>:</p>
      <ul>
        <li>Đề bài yêu cầu: <code>A</code> có ít nhất <code>1</code> ngôn ngữ không thuộc <code>B</code> (tức <code>A ⊄ B</code>) VÀ <code>B</code> có ít nhất <code>1</code> ngôn ngữ không thuộc <code>A</code> (tức <code>B ⊄ A</code>).</li>
        <li><b>Nhận xét chìa khóa:</b> Vì hai tập hữu hạn <code>A</code> và <code>B</code> có <b>cùng số lượng phần tử <code>|A| = |B| = k</code></b>, nếu <code>A ≠ B</code> thì tuyệt đối không thể xảy ra chuyện <code>A ⊂ B</code> (bởi nếu mọi phần tử của <code>A</code> đều nằm trong <code>B</code> mà hai tập bằng cỡ nhau thì <code>A</code> phải trùng khít <code>B</code>!).</li>
        <li>Do đó, đối với các tập con cùng kích thước <code>k</code>, điều kiện "mỗi người biết ít nhất một ngôn ngữ người kia không biết" tương đương 100% với điều kiện <b><code>100</code> học sinh sở hữu <code>100</code> tập con cỡ <code>k</code> đôi một khác nhau</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Điều kiện cần và đủ để tồn tại cách phân công ngôn ngữ từ <code>n</code> ngôn ngữ là tồn tại số nguyên <code>k</code> sao cho số tập con cỡ <code>k</code> thỏa mãn ${binom('n', 'k')} ≥ <code>100</code>.</p>
      <p><b>Bước 2 (Khảo sát giá trị cực đại trên từng hàng của Tam giác Pascal để tìm <code>n</code> nhỏ nhất):</b> Với mỗi số tự nhiên <code>n</code> cố định, hệ số tổ hợp ${binom('n', 'k')} luôn đạt giá trị lớn nhất tại vị trí chính giữa hàng (<code>k = ⌊n ÷ 2⌋</code>):</p>
      <div class="math-block">Với n = 8: max ${binom('8', 'k')} = ${binom('8', '4')} = 70 &lt; 100 (Loại); &nbsp;&nbsp; Với n = 9: max ${binom('9', 'k')} = ${binom('9', '4')} = 126 ≥ 100 (Nhận!)</div>
      <p>✅ <b>Chốt Bước 2:</b> Bất phương trình ${binom('n', 'k')} ≥ <code>100</code> vô nghiệm với mọi <code>n ≤ 8</code> và bắt đầu có nghiệm ngay tại <code>n = 9</code> (với <code>k = 4</code> hoặc <code>k = 5</code>).</p>
      <p><b>Bước 3 (Tính toán tường minh từng tổ hợp và chứng minh bằng Nguyên lý Dirichlet):</b> Ta trình bày chi tiết từng phép nhân chia giai thừa để bài làm tự luận kín kẽ tuyệt đối:</p>
      <ul>
        <li><b>Chứng minh <code>n ≤ 8</code> không thể thỏa mãn:</b> Khi <code>n ≤ 8</code>, với mọi <code>k</code> ta luôn có ${binom('n', 'k')} ≤ ${binom('8', 'k')} ≤ ${binom('8', '4')}. Tính trực tiếp: ${binom('8', '4')} = ${frac('8 × 7 × 6 × 5', '1 × 2 × 3 × 4')} = ${frac('8', '4 × 2')} × ${frac('6', '3')} × <code>7 × 5 = 1 × 2 × 35 = 70</code>. Vì chỉ có tối đa <code>70</code> tập con cỡ <code>k</code> khác nhau mà có tới <code>100</code> học sinh (<code>100 &gt; 70</code>), theo Nguyên lý Dirichlet bắt buộc có ít nhất <code>2</code> học sinh mang cùng một tập ngôn ngữ <code>A = B</code> (vi phạm đề bài!).</li>
        <li><b>Chứng minh <code>n = 9</code> hoàn toàn thỏa mãn:</b> Chọn <code>k = 4</code> (mỗi em nói <code>4</code> ngôn ngữ). Số tập con cỡ <code>4</code> lấy từ <code>9</code> ngôn ngữ là: ${binom('9', '4')} = ${frac('9 × 8 × 7 × 6', '1 × 2 × 3 × 4')} = <code>9 × 2 × 7 = 126</code> tập con. Vì <code>126 ≥ 100</code>, ta thoải mái chọn ra <code>100</code> tập con đôi một phân biệt phát cho <code>100</code> học sinh!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số ngôn ngữ tối thiểu cần có là <code>n = 9</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra một chi tiết tinh tế cuối cùng: khi chọn <code>100</code> tập con bất kỳ trong <code>126</code> tập con cỡ <code>4</code> của <code>9</code> ngôn ngữ, liệu hợp của <code>100</code> tập con đó có chắc chắn phủ kín đủ cả <code>9</code> ngôn ngữ không (hay lỡ chỉ dùng tới <code>8</code> ngôn ngữ)? Nếu có <code>1</code> ngôn ngữ không học sinh nào biết, thì cả <code>100</code> tập con đều chỉ lấy từ <code>8</code> ngôn ngữ còn lại — nhưng <code>8</code> ngôn ngữ chỉ tạo được tối đa ${binom('8', '4')} = <code>70 &lt; 100</code> tập con (vô lý!). Vậy hợp ngôn ngữ của cả đoàn đúng bằng <code>9</code>. Đáp số nhỏ nhất là <b>9</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Mở rộng sâu sắc bằng Định lý Sperner năm 1928 khi bỏ cả điều kiện cùng cỡ <code>k</code>):</b> Một câu hỏi mở rộng cực hay trong Lý thuyết Tập hợp Cực trị: ở đề gốc 2024 AMC 10B, đề cho sẵn mỗi học sinh đều biết cùng một số lượng <code>k</code> ngôn ngữ. Nhưng nếu đề bài <b>không ép cùng <code>k</code></b> (cho phép bạn thứ nhất biết <code>2</code> thứ tiếng, bạn thứ hai biết <code>5</code> thứ tiếng, miễn sao không tập ngôn ngữ của ai nằm trọn trong tập ngôn ngữ của ai: <code>A<sub>i</sub> ⊄ A<sub>j</sub></code> với mọi <code>i ≠ j</code> — gọi là một họ <i>Antichain / Phản xích</i>), thì liệu tổng số ngôn ngữ <code>n</code> có giảm xuống được <code>8</code> hay không?</p>
      <p><b>Bước 2 (Áp dụng Bất đẳng thức LYM và Định lý Sperner cho họ phản xích cực đại):</b> Xét họ gồm <code>m</code> tập con không bao hàm nhau <code>{A<sub>1</sub>, ..., A<sub>m</sub>}</code> của tập <code>n</code> phần tử. Trong tổng số <code>n!</code> cách xếp thứ tự toàn bộ <code>n</code> ngôn ngữ, mỗi tập <code>A<sub>i</sub></code> cỡ <code>k<sub>i</sub></code> đứng đầu đúng <code>k<sub>i</sub>!(n − k<sub>i</sub>)!</code> hoán vị, và hai tập không bao hàm nhau thì không thể cùng là đoạn đầu của một hoán vị!</p>
      <div class="math-block">∑ ${frac('1', binom('n', 'k<sub>i</sub>'))} ≤ 1 &nbsp;⇒&nbsp; ${frac('m', binom('n', '⌊n/2⌋'))} ≤ 1 &nbsp;⇒&nbsp; m ≤ ${binom('n', '⌊n/2⌋')} &nbsp;(Định lý Sperner)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Định lý Sperner chứng minh rằng ngay cả khi cho phép mỗi học sinh biết số ngôn ngữ tùy ý, số học sinh tối đa <code>m</code> thỏa mãn điều kiện vẫn bị chặn cứng bởi ${binom('n', '⌊n/2⌋')}! Với <code>n = 8</code>, trần tuyệt đối là ${binom('8', '4')} = <code>70 &lt; 100</code>; chỉ khi <code>n = 9</code> mới đạt ${binom('9', '4')} = <code>126 ≥ 100</code>. Điều này khẳng định từ gốc rằng đáp số tối tiểu <b>9</b> ngôn ngữ là bất khả xâm phạm!</p>
    `
  });

  /* [308-3] L8 • CĐ 09 — Đề 3 (2025 AMC 8 • Problem 14): Chèn Thêm Số N Để Trung Bình Cộng Gấp Đôi Trung Vị */
  upgradeDetailedV26('308-3', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị của số chèn thêm là <b>34</b>. Tổng <code>5</code> số gốc bằng <code>50</code> nên điều kiện trung bình cộng gấp đôi trung vị cho <code>50 + N = 6(a<sub>3</sub> + a<sub>4</sub>)</code>; xét ba miền chỉ có <code>N ≥ 7</code> thỏa mãn và cho <code>N = 84 − 50 = 34</code>.`,
    answerCalcHtml: `Từ <code>(50 + N)/6 = a<sub>3</sub> + a<sub>4</sub></code> suy ra <code>50 + N = 6(a<sub>3</sub> + a<sub>4</sub>)</code>; trên miền hợp lệ <code>N ≥ 7</code> có <code>a<sub>3</sub> = a<sub>4</sub> = 7 ⇒ N = 34</code>.`,
    answerVerifyHtml: `Chèn <code>N = 34</code> được dãy tăng dần <code>2, 6, 7, 7, 28, 34</code>: số trung vị bằng <code>(7 + 7) ÷ 2 = 7</code>, còn trung bình cộng bằng <code>84 ÷ 6 = 14 = 2 × 7</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập biểu thức Trung bình cộng và Trung vị cho danh sách chẵn <code>6</code> số):</b> Trước hết ta nhắc lại chính xác hai khái niệm thống kê cho danh sách mới gồm <code>6</code> số (tạo thành khi chèn <code>N</code> vào danh sách <code>5</code> số <code>2, 6, 7, 7, 28</code>):</p>
      <ul>
        <li><b>Trung bình cộng của <code>6</code> số:</b> Tổng của <code>5</code> số ban đầu là <code>2 + 6 + 7 + 7 + 28 = 50</code>. Khi thêm <code>N</code>, tổng mới là <code>50 + N</code>, nên trung bình cộng bằng ${frac('50 + N', '6')}.</li>
        <li><b>Số trung vị của danh sách chẵn <code>6</code> số:</b> Khác với dãy lẻ có đúng <code>1</code> số đứng giữa, khi xếp <code>6</code> số theo thứ tự không giảm <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ a<sub>3</sub> ≤ a<sub>4</sub> ≤ a<sub>5</sub> ≤ a<sub>6</sub></code>, số trung vị được định nghĩa là <b>trung bình cộng của hai phần tử đứng giữa (vị trí thứ <code>3</code> và thứ <code>4</code>)</b>, tức bằng ${frac('a<sub>3</sub> + a<sub>4</sub>', '2')}.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với dãy <code>6</code> số đã sắp thứ tự, Trung bình cộng bằng ${frac('50 + N', '6')} và Trung vị bằng ${frac('a<sub>3</sub> + a<sub>4</sub>', '2')}.</p>
      <p><b>Bước 2 (Đưa giả thiết "Trung bình cộng gấp đôi Trung vị" về phương trình nguyên gọn gàng):</b> Theo đề thi 2025 AMC 8, ta lập phương trình và khử mẫu ngay lập tức:</p>
      <div class="math-block">${frac('50 + N', '6')} = 2 × (${frac('a<sub>3</sub> + a<sub>4</sub>', '2')}) = a<sub>3</sub> + a<sub>4</sub> &nbsp;⇔&nbsp; 50 + N = 6(a<sub>3</sub> + a<sub>4</sub>)</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi giá trị hợp lệ của <code>N</code> phải thỏa mãn phương trình tuyến tính <code>50 + N = 6(a<sub>3</sub> + a<sub>4</sub>)</code>.</p>
      <p><b>Bước 3 (Phân chia trọn vẹn <code>3</code> miền vị trí của <code>N</code> trên trục số để xác định cặp <code>(a<sub>3</sub>, a<sub>4</sub>)</code>):</b> Nhìn vào dãy gốc đã xếp tăng <code>2, 6, 7, 7, 28</code>, cặp số đứng thứ <code>3</code> và thứ <code>4</code> sau khi chèn <code>N</code> chỉ phụ thuộc vào vị trí tương đối của <code>N</code> so với hai mốc sát giữa là <code>6</code> và <code>7</code>:</p>
      <ul>
        <li><b>Trường hợp 1 (<code>N ≤ 6</code>):</b> Khi <code>N</code> đứng từ <code>6</code> trở về bên trái (dù <code>N ≤ 2</code> cho dãy <code>N, 2, 6, 7, 7, 28</code> hay <code>2 &lt; N ≤ 6</code> cho dãy <code>2, N, 6, 7, 7, 28</code>), bốn vị trí cuối luôn cố định là <code>..., 6, 7, 7, 28</code> ⇒ <code>a<sub>3</sub> = 6</code> và <code>a<sub>4</sub> = 7</code>. Thay vào phương trình Bước 2: <code>50 + N = 6 × (6 + 7) = 6 × 13 = 78 ⇔ N = 28</code>. So với điều kiện đang xét <code>N ≤ 6</code> thấy <code>28 &gt; 6</code> (mâu thuẫn ⇒ <b>Loại!</b>).</li>
        <li><b>Trường hợp 2 (<code>6 &lt; N &lt; 7</code>):</b> Khi <code>N</code> chen đúng vào khe giữa <code>6</code> và <code>7</code>, dãy <code>6</code> số là <code>2, 6, N, 7, 7, 28</code> ⇒ <code>a<sub>3</sub> = N</code> và <code>a<sub>4</sub> = 7</code>. Thay vào phương trình: <code>50 + N = 6(N + 7) = 6N + 42 ⇔ 5N = 8 ⇔ N = 1.6</code>. So với điều kiện <code>6 &lt; N &lt; 7</code> thấy <code>1.6 &lt; 6</code> (mâu thuẫn ⇒ <b>Loại!</b>).</li>
        <li><b>Trường hợp 3 (<code>N ≥ 7</code>):</b> Khi <code>N</code> đứng từ <code>7</code> trở sang bên phải (dù <code>7 ≤ N ≤ 28</code> hay <code>N &gt; 28</code>), bốn vị trí đầu của dãy <code>6</code> số luôn cố định là <code>2, 6, 7, 7, ...</code> ⇒ khóa cứng <code>a<sub>3</sub> = 7</code> và <code>a<sub>4</sub> = 7</code>! Thay vào phương trình: <code>50 + N = 6 × (7 + 7) = 6 × 14 = 84 ⇔ N = 84 − 50 = 34</code>. Kiểm tra điều kiện miền <code>34 ≥ 7</code> hoàn toàn thỏa mãn ⇒ <b>NHẬN!</b></li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trên toàn tập số thực <code>ℝ</code>, phương trình có nghiệm duy nhất là <code>N = 34</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đặt <code>N = 34</code> vào danh sách, dãy <code>6</code> số theo thứ tự không giảm là <code>2, 6, 7, 7, 28, 34</code>. Hai số đứng giữa là <code>7</code> và <code>7</code> nên trung vị bằng <code>(7 + 7) ÷ 2 = 7</code>; tổng <code>6</code> số bằng <code>2 + 6 + 7 + 7 + 28 + 34 = 84</code> nên trung bình cộng bằng <code>84 ÷ 6 = 14</code>, gấp đúng <code>2</code> lần trung vị <code>7</code> (khớp 100%!). Vậy <code>N</code> bằng <b>34</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tuyệt kỹ Kẹp khoảng biến thiên cực hẹp của Trung vị <code>6.5 ≤ M ≤ 7</code> không cần chia 3 trường hợp):</b> Hãy quan sát tính ổn định đáng kinh ngạc của số trung vị khi chèn thêm chỉ <code>1</code> phần tử <code>N</code> vào dãy <code>2, 6, 7, 7, 28</code>: dù bạn kéo <code>N</code> ra tận âm vô cùng (<code>N → −∞</code>) thì hai số đứng giữa là <code>(6, 7)</code> cho trung vị thấp nhất là <code>M<sub>min</sub> = (6 + 7) ÷ 2 = 6.5</code>; ngược lại dù bạn kéo <code>N</code> lên tận dương vô cùng (<code>N → +∞</code>) thì hai số đứng giữa bị chặn lại bởi cặp số lặp <code>(7, 7)</code> cho trung vị cao nhất là <code>M<sub>max</sub> = (7 + 7) ÷ 2 = 7</code>!</p>
      <p><b>Bước 2 (Dùng khoảng kẹp của <code>M</code> để đẩy thẳng <code>N</code> vào miền <code>N ≥ 28 &gt; 7</code> trong 3 giây):</b> Từ đẳng thức <code>(50 + N) ÷ 6 = 2M ⇔ 50 + N = 12M</code> và bất đẳng thức kẹp <code>6.5 ≤ M ≤ 7</code>, ta nhân <code>12</code> vào cả ba vế:</p>
      <div class="math-block">12 × 6.5 ≤ 50 + N ≤ 12 × 7 &nbsp;⇔&nbsp; 78 ≤ 50 + N ≤ 84 &nbsp;⇔&nbsp; 28 ≤ N ≤ 34</div>
      <ul>
        <li>Nhìn vào chặn dưới vừa suy ra: <b><code>N ≥ 28</code></b>!</li>
        <li>Nhưng một khi đã biết chắc chắn <code>N ≥ 28</code> (lớn hơn hẳn <code>7</code>), dãy <code>6</code> số bắt buộc có <code>4</code> số đầu là <code>2, 6, 7, 7, ...</code>, tức trung vị không còn dao động nữa mà bằng chính xác tuyệt đối <code>M = 7</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>M = 7</code> trực tiếp vào <code>50 + N = 12M = 12 × 7 = 84</code>, ta thu được ngay <code>N = 84 − 50 = 34</code> mà không phải giải thử bất kỳ trường hợp vô nghiệm nào! Hai con đường suy luận khớp nhau 100% tại <code>N =</code> <b>34</b>.</p>
    `
  });

  /* [308-4] L8 • CĐ 09 — Đề 4 (Thử Thách Khó Hơn): Tìm Giá Trị LỚN NHẤT Của Trung Vị Của 5 Trung Vị (1..25) */
  upgradeDetailedV26('308-4', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị lớn nhất có thể của <code>M</code> là <b>17</b>. Ba nhóm có trung vị lớn nhất mỗi nhóm chứa ít nhất <code>3</code> số phân biệt <code>≥ M</code>, nên tập <code>{M, ..., 25}</code> phải có ít nhất <code>9</code> phần tử: <code>25 − M + 1 ≥ 9 ⇒ M ≤ 17</code>.`,
    answerCalcHtml: `Cần ít nhất <code>3 × 3 = 9</code> số nguyên phân biệt thuộc đoạn <code>[M, 25]</code>, nên <code>25 − M + 1 ≥ 9 ⇔ 26 − M ≥ 9 ⇔ M ≤ 17</code>.`,
    answerVerifyHtml: `Kiểm chứng đối xứng gương qua phép song ánh <code>f(x) = 26 − x</code> với kết quả <code>M<sub>min</sub> = 9</code> của Đề 1: giá trị cực đại đúng bằng <code>M<sub>max</sub> = 26 − 9 = 17</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Định vị khối <code>9</code> phần tử lớn hơn hoặc bằng <code>M</code> trên bảng chuẩn hóa <code>5 × 5</code>):</b> Đây là bài toán đối ngẫu cực đại của Câu 22 đề 2026 AMC 8. Với mọi cách chia <code>25</code> số nguyên <code>{1, 2, ..., 25}</code> thành <code>5</code> nhóm 5 số, ta xếp tăng dần từng nhóm theo hàng ngang (Cột <code>1</code> đến Cột <code>5</code>, trung vị nằm ở Cột <code>3</code>) và xếp <code>5</code> hàng theo thứ tự trung vị tăng dần từ trên xuống <code>m<sub>1</sub> &lt; m<sub>2</sub> &lt; m<sub>3</sub> &lt; m<sub>4</sub> &lt; m<sub>5</sub></code>, khi đó trung vị của <code>5</code> số trung vị là <b><code>M = m<sub>3</sub></code></b>:</p>
      <ul>
        <li>Khác với bài tìm Min (nhìn khối góc trên-trái), để chặn <b>giá trị lớn nhất</b> của <code>M</code>, ta nhìn vào khối góc <b>dưới-phải</b> gồm <code>3</code> hàng cuối (Hàng <code>3, 4, 5</code>) và <code>3</code> cột cuối (Cột <code>3, 4, 5</code>)!</li>
        <li>Ở Hàng <code>3</code>: ba phần tử cuối thỏa mãn <code>M = m<sub>3</sub> &lt; a<sub>3,4</sub> &lt; a<sub>3,5</sub></code> (cả <code>3</code> số đều <code>≥ M</code>).</li>
        <li>Ở Hàng <code>4</code> và Hàng <code>5</code>: vì <code>M = m<sub>3</sub> &lt; m<sub>4</sub> &lt; m<sub>5</sub></code>, ba phần tử cuối của Hàng <code>4</code> (<code>m<sub>4</sub> &lt; a<sub>4,4</sub> &lt; a<sub>4,5</sub></code>) và ba phần tử cuối của Hàng <code>5</code> (<code>m<sub>5</sub> &lt; a<sub>5,4</sub> &lt; a<sub>5,5</sub></code>) cũng đều lớn hơn hẳn <code>M</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong mọi cách chia nhóm, luôn tồn tại ít nhất <code>3 × 3 = 9</code> số nguyên phân biệt của tập <code>{1, ..., 25}</code> có giá trị lớn hơn hoặc bằng <code>M</code>.</p>
      <p><b>Bước 2 (Thiết lập bất phương trình đếm phần tử của đoạn <code>[M, 25]</code> để tìm trần <code>M ≤ 17</code>):</b> Trong tập hợp <code>{1, 2, ..., 25}</code>, những số nguyên lớn hơn hoặc bằng <code>M</code> chỉ gồm các số liên tiếp từ <code>M</code> đến <code>25</code>, có số lượng phần tử là <code>(25 − M + 1)</code> số:</p>
      <div class="math-block">Số phần tử thuộc [M, 25] = 25 − M + 1 ≥ 3 × 3 = 9 &nbsp;⇔&nbsp; 26 − M ≥ 9 &nbsp;⇔&nbsp; M ≤ 26 − 9 = 17</div>
      <p>✅ <b>Chốt Bước 2:</b> Bất đẳng thức lực lượng tập hợp khẳng định <code>M</code> không bao giờ vượt quá <code>17</code>.</p>
      <p><b>Bước 3 (Xây dựng cấu hình chia <code>5</code> nhóm cụ thể đạt chính xác dấu bằng <code>M = 17</code>):</b> Muốn dấu <code>"="</code> xảy ra tại <code>M = 17</code>, toàn bộ <code>9</code> số lớn nhất <code>{17, 18, 19, 20, 21, 22, 23, 24, 25}</code> phải được dồn trọn vào <code>3</code> vị trí cuối (vị trí <code>3, 4, 5</code>) của Nhóm <code>3, 4, 5</code>, còn <code>2</code> vị trí đầu (vị trí <code>1, 2</code>) của ba nhóm ấy được độn bằng <code>6</code> số nhỏ <code>{1..6}</code>:</p>
      <ul>
        <li><b>Nhóm 1:</b> <code>{7, 8, <b>9</b>, 10, 11}</code> ⇒ trung vị <code>m<sub>1</sub> = 9</code>.</li>
        <li><b>Nhóm 2:</b> <code>{12, 13, <b>14</b>, 15, 16}</code> ⇒ trung vị <code>m<sub>2</sub> = 14</code>.</li>
        <li><b>Nhóm 3:</b> <code>{1, 2, <b>17</b>, 18, 19}</code> ⇒ trung vị <code>m<sub>3</sub> = 17</code>.</li>
        <li><b>Nhóm 4:</b> <code>{3, 4, <b>20</b>, 21, 22}</code> ⇒ trung vị <code>m<sub>4</sub> = 20</code>.</li>
        <li><b>Nhóm 5:</b> <code>{5, 6, <b>23</b>, 24, 25}</code> ⇒ trung vị <code>m<sub>5</sub> = 23</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cách chia tường minh trên cho dãy <code>5</code> số trung vị <code>(9, 14, 17, 20, 23)</code> có trung vị đúng bằng <code>M = 17</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tính hợp lệ của <code>5</code> nhóm ở Bước 3: mỗi nhóm gồm đúng <code>5</code> số đã xếp tăng dần; ghép cả <code>5</code> nhóm lại phủ khít <code>{1..6} ∪ {7..16} ∪ {17..25} = {1..25}</code> đủ <code>25</code> số nguyên không lặp không thiếu; trung vị của <code>{9, 14, 17, 20, 23}</code> là số đứng thứ ba bằng <code>17</code>. Vậy giá trị lớn nhất có thể của <code>M</code> bằng <b>17</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Song ánh Đối xứng gương <code>f(x) = 26 − x</code> giải trong 5 giây từ kết quả Đề 1):</b> Trong Toán Olympiad Tổ hợp, khi đã biết giá trị cực tiểu của một cấu trúc đối xứng, ta không cần giải lại từ đầu để tìm cực đại mà dùng một <b>phép song ánh đảo chiều thứ tự</b>! Trên tập <code>S = {1, 2, ..., 25}</code>, xét phép biến đổi thay mỗi con số <code>x</code> bằng ảnh đối xứng qua trung tâm của nó là <code>f(x) = 26 − x</code>:</p>
      <ul>
        <li>Khi <code>x</code> quét qua <code>1, 2, ..., 25</code> thì <code>f(x) = 26 − x</code> quét qua đúng <code>25, 24, ..., 1</code> (bảo toàn 1–1 toàn bộ tập hợp <code>25</code> số!).</li>
        <li>Phép biến đổi này đảo ngược hoàn toàn mọi dấu bất đẳng thức: với mọi <code>a &lt; b</code> thì <code>26 − a &gt; 26 − b</code>.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh tính bất biến vị trí chính giữa và suy thẳng ra <code>M<sub>max</sub></code>):</b> Khi đảo ngược thứ tự của một nhóm <code>5</code> số <code>x<sub>1</sub> &lt; x<sub>2</sub> &lt; x<sub>3</sub> &lt; x<sub>4</sub> &lt; x<sub>5</sub></code>, nhóm ảnh sẽ xếp tăng dần thành <code>(26 − x<sub>5</sub>) &lt; (26 − x<sub>4</sub>) &lt; (26 − x<sub>3</sub>) &lt; (26 − x<sub>2</sub>) &lt; (26 − x<sub>1</sub>)</code> — phần tử đứng thứ <code>3</code> ở chính giữa chính là <code>26 − x<sub>3</sub></code>!</p>
      <div class="math-block">M' = 26 − M &nbsp;⇒&nbsp; M<sub>max</sub> = 26 − M<sub>min</sub> = 26 − 9 = 17; &nbsp;&nbsp; Tổng quát bảng (2r + 1)<sup>2</sup>: M<sub>max</sub> = (2r + 1)<sup>2</sup> + 1 − (r + 1)<sup>2</sup></div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Áp dụng công thức tổng quát với <code>r = 2</code>: <code>M<sub>max</sub> = 25 + 1 − 3<sup>2</sup> = 26 − 9 = 17</code> (và nếu lấy <code>26 − x</code> trên đúng 5 nhóm đạt <code>M = 9</code> ở Đề 1 sẽ thu được ngay 5 nhóm đạt <code>M = 17</code>!). Hai phương pháp đối chiếu khớp 100% đáp số <b>17</b>.</p>
    `
  });

  /* [306-1] L8 • CĐ 10 — Trò Chơi Bốc Sỏi Tất Thắng */
  upgradeDetailedV26('306-1', {
    finalAnswerHtml: `Đáp số chính thức: Ở lượt đầu tiên An phải bốc đúng <b>1 viên</b> sỏi. Vì mỗi lượt được bốc từ <code>1</code> đến <code>4</code> viên nên các mốc tử huyệt thua là bội của <code>1 + 4 = 5</code>; từ <code>2026 = 5 × 405 + 1</code>, An bốc <code>1</code> viên đẩy Bình vào <code>2025 ⋮ 5</code>.`,
    answerCalcHtml: `Chu kỳ bù đối kháng là <code>T = 1 + 4 = 5</code>; chia <code>2026 = 5 × 405 + 1</code> dư <code>1</code>, nên nước đi mở màn tất thắng duy nhất của An là bốc <b>1</b> viên.`,
    answerVerifyHtml: `Sau khi An bốc <code>1</code> viên còn <code>2025</code> viên: ở mỗi cặp lượt tiếp theo, Bình bốc <code>k ∈ {1..4}</code> thì An bốc <code>5 − k ∈ {1..4}</code>, sau đúng <code>405</code> cặp lượt An ăn viên cuối.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích lùi từ trạng thái kết thúc <code>0</code> để giải mã chu kỳ Tử huyệt Thua <code>L</code>):</b> Trong Lý thuyết Trò chơi Tổ hợp (trò chơi Bachet), cách suy luận từ gốc không bao giờ sai là đi ngược từ điểm kết thúc của ván cờ. Ai bốc được viên sỏi cuối cùng (để lại <code>0</code> viên trên bàn cho đối thủ) là người thắng cuộc, nên ta gán nhãn Thắng (<code>W</code> — người tới lượt thắng) và Thua (<code>L</code> — người tới lượt chắc chắn thua nếu đối phương đi chuẩn) từ <code>n = 0</code> lên:</p>
      <ul>
        <li><b>Tại <code>n = 0</code>:</b> Đến lượt đi mà bàn đã hết sạch sỏi ⇒ trạng thái <b>Thua (<code>L</code>)</b>.</li>
        <li><b>Tại <code>n = 1, 2, 3, 4</code>:</b> Người tới lượt được phép bốc trọn cả <code>1, 2, 3</code> hoặc <code>4</code> viên trong một nước duy nhất để đẩy đối thủ về <code>0 ∈ L</code> ⇒ cả <code>4</code> vị trí này đều là <b>Thắng (<code>W</code>)</b>.</li>
        <li><b>Tại <code>n = 5</code>:</b> Dù người tới lượt cố vùng vẫy bốc <code>1, 2, 3</code> hay <code>4</code> viên, số sỏi còn lại trên bàn bắt buộc rơi vào <code>{4, 3, 2, 1}</code> — toàn là các vị trí <code>W</code> để đối thủ dứt điểm ở lượt kế! Vậy <code>n = 5</code> chính là <b>Tử huyệt Thua (<code>L</code>)</b>!</li>
        <li><b>Quy nạp lên cao:</b> Từ <code>6, 7, 8, 9</code> luôn bốc được <code>1, 2, 3, 4</code> viên để ép đối thủ nhận tử huyệt <code>5 ∈ L</code> (nên là <code>W</code>); tới <code>n = 10</code> mọi nước bốc lại dẫn về <code>{9, 8, 7, 6} ⊂ W</code> nên <code>10 ∈ L</code>... Tổng quát, một số sỏi <code>n</code> là Tử huyệt Thua khi và chỉ khi <b><code>n</code> chia hết cho <code>5</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tập hợp toàn bộ các Tử huyệt Thua của trò chơi là dãy bội số của <code>5</code>: <code>{0, 5, 10, 15, ..., 2020, 2025}</code>.</p>
      <p><b>Bước 2 (Tính số dư của <code>2026</code> khi chia cho <code>5</code> để chốt nước đi đầu tiên của An):</b> Bàn cờ khởi đầu với <code>2026</code> viên sỏi và An là người đi trước. Để nắm quyền tất thắng, An phải bốc đi một số viên sỏi <code>r ∈ {1, 2, 3, 4}</code> sao cho số sỏi còn lại giao cho Bình là một bội của <code>5</code>:</p>
      <div class="math-block">2026 = 5 × 405 + 1 &nbsp;⇒&nbsp; An bốc đúng r = 1 viên sỏi ở lượt đầu (đẩy bàn cờ về 2025 = 5 × 405 ⋮ 5)</div>
      <p>✅ <b>Chốt Bước 2:</b> Nước mở màn tất thắng của An là bốc chính xác <code>1</code> viên sỏi.</p>
      <p><b>Bước 3 (Chứng minh Chiến thuật "Bù tròn 5" thắng 100% ở mọi lượt sau và tính duy nhất):</b></p>
      <ul>
        <li><b>Công thức đáp trả tự động của An:</b> Sau khi An bốc <code>1</code> viên đầu tiên, Bình phải xuất phát từ mốc <code>2025</code>. Ở bất kỳ lượt nào sau đó, hễ Bình bốc <code>k</code> viên (với <code>1 ≤ k ≤ 4</code>), An lập tức bốc đúng <b><code>5 − k</code> viên</b>!</li>
        <li><b>Kiểm tra tính hợp lệ của nước đi <code>5 − k</code>:</b> Vì <code>1 ≤ k ≤ 4</code> nên <code>−4 ≤ −k ≤ −1</code>, cộng <code>5</code> vào được <code>1 ≤ 5 − k ≤ 4</code> — nghĩa là nước đáp trả của An luôn nằm đúng trong giới hạn luật cho phép từ <code>1</code> đến <code>4</code> viên!</li>
        <li>Sau mỗi cặp lượt <code>(Bình + An)</code>, số sỏi giảm đi đúng <code>k + (5 − k) = 5</code> viên, nên bàn cờ trước mặt Bình lần lượt trượt qua toàn các tử huyệt <code>2025 → 2020 → 2015 → ··· → 5 → 0</code>. Khi Bình nhận <code>0</code> viên, An vừa bốc viên cuối cùng và chiến thắng!</li>
        <li><b>Tính duy nhất của nước đầu:</b> Nếu lượt đầu An bốc nhầm <code>2, 3</code> hoặc <code>4</code> viên (để lại <code>2024, 2023</code> hoặc <code>2022</code>), Bình sẽ bốc ngay <code>4, 3</code> hoặc <code>2</code> viên để cướp mốc <code>2020 ⋮ 5</code> và lật ngược thế cờ thắng An!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bốc <code>1</code> viên ở lượt đầu là nước đi duy nhất giúp An bảo toàn bất biến chia hết cho <code>5</code> tới tận viên cuối cùng.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên mô hình thu nhỏ cùng số dư <code>n = 6 = 5 × 1 + 1</code>: An bốc <code>1</code> viên còn <code>5</code> viên; Bình có <code>4</code> lựa chọn bốc <code>1, 2, 3, 4</code> để lại <code>4, 3, 2, 1</code>, trong cả <code>4</code> nhánh An đều bốc nốt phần còn lại trong <code>1</code> nước và thắng 100%! Vậy ở lượt đầu tiên An phải bốc đúng <b>1</b> viên sỏi.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Mô hình trực quan Chia <code>2026</code> viên sỏi thành <code>1</code> viên lẻ và <code>405</code> chiếc túi <code>5</code> viên):</b> Để học sinh Lớp 6–8 cảm nhận chiến thuật Bù <code>5</code> bằng mắt thường không cần ký hiệu <code>W/L</code> trừu tượng, hãy tưởng tượng trước khi chơi An âm thầm gom <code>2026</code> viên sỏi trên bàn thành <b><code>1</code> viên sỏi lẻ</b> đứng riêng bên ngoài và <b><code>405</code> chiếc túi nhỏ</b>, mỗi túi đựng đúng <code>5</code> viên sỏi:</p>
      <div class="math-block">2026 = 1 + (5 + 5 + ··· + 5) = 1 + 405 × 5 &nbsp;⇒&nbsp; Lượt 1 An ăn viên lẻ; &nbsp; Mỗi túi 5 viên: Bình lấy k thì An lấy (5 − k)</div>
      <p><b>Bước 2 (Cách An khóa chặt từng chiếc túi từ túi thứ <code>1</code> đến túi thứ <code>405</code>):</b></p>
      <ul>
        <li><b>Nước mở màn của An:</b> An nhặt đúng <code>1</code> viên sỏi lẻ đứng riêng bên ngoài, giao lại nguyên vẹn <code>405</code> chiếc túi đóng kín (mỗi túi <code>5</code> viên) cho Bình.</li>
        <li><b>Các cặp lượt tiếp theo:</b> Tới lượt Bình, Bình bắt buộc phải thò tay mở một túi mới và lấy ra <code>k</code> viên. Vì luật chơi chỉ cho phép bốc tối đa <code>4</code> viên (<code>1 ≤ k ≤ 4</code>), Bình <b>không bao giờ vét sạch nổi cả một túi <code>5</code> viên trong một lượt</b>!</li>
        <li>Ngay lập tức ở lượt kế, An thò tay vào chính chiếc túi Bình vừa mở dở và nhặt sạch <code>5 − k</code> viên còn thừa trong túi đó (vì <code>1 ≤ 5 − k ≤ 4</code> nên luôn hợp lệ), giao lại cho Bình <code>404</code> túi nguyên vẹn!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cứ Bình khui túi nào thì An là người dọn sạch viên cuối cùng của túi ấy. Do đó khi chiếc túi cuối cùng thứ <code>405</code> được Bình khui ra, chính An là người dọn sạch những viên cuối cùng của túi <code>405</code> để thắng cuộc! Mô hình chia túi khẳng định trực quan 100% đáp số <b>1</b> viên sỏi.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Cầu nối sang Chuyên Tin Olympiad — Hàm trạng thái Sprague–Grundy <code>G(n)</code> và toán tử <code>mex</code>):</b> Trong Tin học thi đấu, mọi trò chơi bốc sỏi đối xứng hai người thông tin hoàn hảo đều được giải tự động bằng hàm Sprague–Grundy <code>G(n)</code> (còn gọi là <i>nimber</i>). Quy tắc định nghĩa từ gốc: trạng thái hết nước đi có <code>G(0) = 0</code>; với mọi <code>n ≥ 1</code>, <code>G(n) = mex{G(n') : n → n'}</code> là <b>số tự nhiên nhỏ nhất <code>≥ 0</code> KHÔNG xuất hiện</b> trong tập giá trị Grundy của các trạng thái đi tới được sau <code>1</code> nước!</p>
      <p><b>Bước 2 (Tính bảng giá trị Grundy tuần hoàn chu kỳ <code>5</code> và điều kiện thắng <code>G = 0</code>):</b> Với tập bước bốc <code>S = {1, 2, 3, 4}</code>, từ <code>n</code> ta nhìn lùi về tối đa <code>4</code> ô liền trước:</p>
      <ul>
        <li><code>G(0) = 0</code>; &nbsp; <code>G(1) = mex{0} = 1</code>; &nbsp; <code>G(2) = mex{0, 1} = 2</code>; &nbsp; <code>G(3) = mex{0, 1, 2} = 3</code>; &nbsp; <code>G(4) = mex{0, 1, 2, 3} = 4</code>.</li>
        <li>Tại <code>n = 5</code>: bốn trạng thái đích <code>{4, 3, 2, 1}</code> có tập nhãn <code>{4, 3, 2, 1}</code> khuyết mất số <code>0</code> ⇒ <code>G(5) = mex{1, 2, 3, 4} = 0</code>!</li>
      </ul>
      <div class="math-block">Quy nạp chu kỳ 5: &nbsp; G(n) = n mod 5 &nbsp;⇒&nbsp; G(2026) = 2026 mod 5 = 1 ≠ 0 &nbsp;⇒&nbsp; Chuyển sang G(2025) = 0</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Theo Định lý Sprague–Grundy (mở rộng được cho cả nhiều đống sỏi bằng phép <code>XOR</code> các hàm <code>G</code>!), trạng thái <code>G(n) &gt; 0</code> là trạng thái Thắng và nước thắng là đi sang trạng thái kế tiếp có <code>G = 0</code>. Từ <code>2026</code> (<code>G = 1</code>), trong <code>4</code> nước đi tới <code>2025, 2024, 2023, 2022</code> chỉ duy nhất <code>2025</code> có <code>G(2025) = 0</code>, tức An phải bốc đúng <code>2026 − 2025 =</code> <b>1</b> viên sỏi.</p>
    `
  });

  /* [306-2] L8 • CĐ 10 — Đề 2 (AMC 10 & Chuyên Tin): Trò Chơi Nim Hai Đống Sỏi & Chiến Thuật Phản Chiếu */
  upgradeDetailedV26('306-2', {
    finalAnswerHtml: `Đáp số chính thức: Ở nước đầu tiên An phải bốc đúng <b>6 viên</b> sỏi từ Đống 1. Bằng cách hạ Đống 1 từ <code>15</code> viên xuống <code>9</code> viên, An đưa hai đống về thế cân bằng đối xứng <code>(9, 9)</code>, sau đó chỉ việc sao chép đối xứng mọi nước đi của Bình trên đống đối diện.`,
    answerCalcHtml: `Trạng thái xuất phát là <code>(15, 9)</code>; để đưa bàn cờ về tử huyệt cân bằng <code>(9, 9)</code>, số viên sỏi An phải bốc từ Đống 1 là <code>15 − 9 = 6</code> viên.`,
    answerVerifyHtml: `Kiểm chứng bằng tổng Nim nhị phân <code>15 ⊕ 9 = (1111)<sub>2</sub> ⊕ (1001)<sub>2</sub> = (0110)<sub>2</sub> = 6 ≠ 0</code>; đổi Đống 1 thành <code>15 ⊕ 6 = 9</code> cho <code>9 ⊕ 9 = 0</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện từ gốc họ Tử huyệt Cân bằng <code>(m, m)</code> của trò chơi Nim hai đống):</b> Biểu diễn trạng thái bàn cờ bằng cặp số không âm <code>(a, b)</code> là số viên sỏi hiện có ở Đống 1 và Đống 2. Trạng thái kết thúc hết sạch sỏi là <code>(0, 0)</code> — người tới lượt gặp <code>(0, 0)</code> là thua (<code>L</code>). Hãy kiểm tra tính chất đặc biệt của mọi trạng thái hai đống có số sỏi bằng nhau <b><code>(m, m)</code></b> (như <code>(1, 1), (2, 2), ..., (9, 9)</code>):</p>
      <ul>
        <li><b>Người đi từ <code>(m, m)</code> luôn buộc phải phá vỡ cân bằng:</b> Vì luật chơi chỉ cho phép bốc sỏi ở <b>một trong hai đống</b> và phải bốc ít nhất <code>1</code> viên, người đi từ <code>(m, m)</code> bắt buộc làm một đống tụt xuống thành <code>m'</code> (với <code>0 ≤ m' &lt; m</code>), biến bàn cờ thành cặp lệch <code>(m', m)</code> hoặc <code>(m, m')</code>.</li>
        <li><b>Người đi sau luôn khôi phục lại được cân bằng:</b> Từ cặp lệch <code>(m', m)</code> với <code>m &gt; m'</code>, người kế tiếp luôn có đủ sỏi ở đống cao hơn <code>m</code> để bốc đi đúng <code>m − m' ≥ 1</code> viên, ép bàn cờ quay trở lại thế cân bằng thấp hơn là <code>(m', m')</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi cặp hai đống bằng nhau <code>(m, m)</code> đều là Tử huyệt Thua (<code>L</code>); người đẩy được đối thủ vào <code>(m, m)</code> sẽ nắm chiến thuật Phản chiếu đối xứng tất thắng.</p>
      <p><b>Bước 2 (Tính nước bốc mở màn của An từ trạng thái lệch <code>(15, 9)</code>):</b> Ở đầu ván cờ, An đứng trước hai đống lệch nhau <code>(15, 9)</code>. Muốn biến <code>(15, 9)</code> thành trạng thái hai đống bằng nhau trong một nước bốc hợp lệ (chỉ được giảm bớt sỏi ở một đống, không được thêm sỏi), An phải hạ Đống 1 từ <code>15</code> xuống bằng Đống 2 là <code>9</code>:</p>
      <div class="math-block">(15, 9) &nbsp;→&nbsp; An bốc 15 − 9 = 6 viên từ Đống 1 &nbsp;→&nbsp; Giao thế cân bằng (9, 9) cho Bình</div>
      <p>✅ <b>Chốt Bước 2:</b> Nước đi đầu tiên của An là bốc chính xác <code>6</code> viên sỏi từ Đống 1.</p>
      <p><b>Bước 3 (Chứng minh quy trình Phản chiếu dừng hữu hạn tại <code>(0, 0)</code> và tính duy nhất của nước đi):</b></p>
      <ul>
        <li><b>Bảo đảm chiến thắng 100%:</b> Từ lúc Bình nhận bàn cờ <code>(9, 9)</code>, An kích hoạt <i>Chiến thuật Gương phản chiếu</i>: hễ Bình bốc <code>k</code> viên (<code>k ≥ 1</code>) ở Đống 1 thì An bốc đúng <code>k</code> viên ở Đống 2; hễ Bình bốc <code>k</code> viên ở Đống 2 thì An bốc đúng <code>k</code> viên ở Đống 1.</li>
        <li>Sau mỗi cặp lượt <code>(Bình + An)</code>, hai đống luôn bằng nhau <code>(m, m)</code> và chỉ số <code>m</code> giảm nghiêm ngặt ít nhất <code>1</code> đơn vị (<code>9 &gt; m<sub>1</sub> &gt; m<sub>2</sub> &gt; ··· ≥ 0</code>). Sau tối đa <code>9</code> cặp lượt, bàn cờ bắt buộc chạm đáy <code>(0, 0)</code> đúng vào đầu lượt của Bình — tức An vừa bốc viên cuối cùng và thắng cuộc!</li>
        <li><b>Chứng minh không có nước đầu nào khác thắng được:</b> Nếu lượt đầu An bốc ở Đống 2 (đưa về <code>(15, b')</code> với <code>b' &lt; 9 &lt; 15</code>) hoặc bốc khác <code>6</code> viên ở Đống 1 (đưa về <code>(a', 9)</code> với <code>a' ≠ 9</code>), hai đống sau lượt của An vẫn lệch nhau, tạo cơ hội cho Bình cân bằng hai đống và cướp chiến thắng!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bốc <code>6</code> viên ở Đống 1 là nước mở màn tất thắng duy nhất của An.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Diễn tập thử một kịch bản thực chiến từ <code>(15, 9)</code>: An bốc <code>6</code> ở Đống 1 → <code>(9, 9)</code>; Bình bốc <code>5</code> ở Đống 2 → <code>(9, 4)</code>; An phản chiếu bốc <code>5</code> ở Đống 1 → <code>(4, 4)</code>; Bình bốc hết <code>4</code> ở Đống 1 → <code>(0, 4)</code>; An vét sạch <code>4</code> viên cuối ở Đống 2 → <code>(0, 0)</code> và thắng! Vậy An phải bốc đúng <b>6</b> viên sỏi từ Đống 1.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Định lý Charles Bouton năm 1901 — Giải tổng quát trò chơi Nim bằng phép toán nhị phân <code>XOR ⊕</code>):</b> Khi trò chơi Nim mở rộng lên <code>3, 4</code> hay <code>n</code> đống sỏi, chiến thuật đối xứng gương hai đống được tổng quát hóa hoàn hảo thành phép cộng nhị phân không nhớ <b><code>XOR</code> (ký hiệu <code>⊕</code>)</b>! Để tính <code>15 ⊕ 9</code> từ gốc, ta viết hai số thành tổng các lũy thừa của <code>2</code> (hệ nhị phân <code>4</code> cột <code>8, 4, 2, 1</code>) rồi so từng cột (hai bit giống nhau ra <code>0</code>, khác nhau ra <code>1</code>):</p>
      <ul>
        <li>Đống 1: <code>15 = 8 + 4 + 2 + 1 = 1111<sub>(2)</sub></code>.</li>
        <li>Đống 2: <code>9 = 8 + 0 + 0 + 1 = 1001<sub>(2)</sub></code>.</li>
        <li>Thực hiện <code>XOR</code> từng cột từ trái sang phải: cột <code>8</code> có <code>1 ⊕ 1 = 0</code>; cột <code>4</code> có <code>1 ⊕ 0 = 1</code>; cột <code>2</code> có <code>1 ⊕ 0 = 1</code>; cột <code>1</code> có <code>1 ⊕ 1 = 0</code>.</li>
      </ul>
      <div class="math-block">S = 15 ⊕ 9 = 1111<sub>(2)</sub> ⊕ 1001<sub>(2)</sub> = 0110<sub>(2)</sub> = 4 + 2 = 6 ≠ 0 &nbsp;⇒&nbsp; Đống 1 mới = 15 ⊕ 6 = 9</div>
      <p><b>Bước 2 (Công thức tìm nước thắng duy nhất từ Tổng Nim <code>S = 6</code>):</b> Theo Định lý Bouton, trạng thái thua là trạng thái có tổng <code>XOR</code> bằng <code>0</code>; khi <code>S ≠ 0</code>, ta chọn đống có chứa bit <code>1</code> tại cột cao nhất của <code>S</code> (cột <code>4</code>: Đống 1 có bit <code>1</code>, Đống 2 có bit <code>0</code>) và đổi đống đó từ <code>a = 15</code> thành <code>a' = a ⊕ S = 15 ⊕ 6 = 9 &lt; 15</code>, tức bốc đi <code>15 − 9 = 6</code> viên!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sau khi Đống 1 giảm xuống <code>9</code>, tổng Nim mới là <code>9 ⊕ 9 = 1001<sub>(2)</sub> ⊕ 1001<sub>(2)</sub> = 0000<sub>(2)</sub> = 0</code> (Tử huyệt Thua giao cho Bình!). Công thức đại số Boole của Chuyên Tin khớp tuyệt đối với chiến thuật phản chiếu: bốc <b>6</b> viên từ Đống 1.</p>
    `
  });

  /* [306-3] L8 • CĐ 10 — Đề 3 (IKMC Kangaroo Junior & Chuyên Tin 2025): Trò Chơi Bẻ Thanh Sô-Cô-La 6×8 */
  upgradeDetailedV26('306-3', {
    finalAnswerHtml: `Đáp số chính thức: Ván chơi luôn kết thúc sau đúng <b>47 lượt</b> bẻ. Ban đầu chỉ có <code>1</code> mảnh nguyên, khi kết thúc có <code>6 × 8 = 48</code> ô đơn <code>1 × 1</code>, và mỗi lượt bẻ luôn làm tăng đúng <code>+1</code> mảnh nên tổng số lượt bất biến là <code>48 − 1 = 47</code>.`,
    answerCalcHtml: `Đại lượng bất biến: mỗi nhát bẻ tách <code>1</code> mảnh thành <code>2</code> mảnh (tăng <code>+1</code> mảnh); từ <code>1</code> mảnh lên <code>6 × 8 = 48</code> mảnh tốn đúng <code>48 − 1 = 47</code> lượt.`,
    answerVerifyHtml: `Kiểm tra kịch bản cụ thể: bẻ <code>5</code> đường ngang tách thành <code>6</code> thanh <code>1 × 8</code> (<code>5</code> lượt), rồi mỗi thanh bẻ <code>7</code> đường dọc (<code>6 × 7 = 42</code> lượt), tổng <code>5 + 42 = 47</code> lượt.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử nghiệm trên mẫu nhỏ <code>2 × 3</code> để phát hiện sự vô hiệu của mọi mẹo chọn đường bẻ):</b> Khi mới đọc đề trò chơi bẻ sô-cô-la <code>6 × 8</code>, nhiều bạn cố tính toán xem nên bẻ đôi ở chính giữa hay bẻ từng rãnh mép để thắng. Hãy thử nháp trên thanh nhỏ <code>2 × 3</code> (<code>6</code> ô đơn vị):</p>
      <ul>
        <li><b>Cách bẻ A (Bẻ ngang trước):</b> Bẻ <code>1</code> nhát ngang ra hai thanh <code>1 × 3</code>; mỗi thanh <code>1 × 3</code> tốn thêm <code>2</code> nhát nữa mới rời hết thành ô <code>1 × 1</code> ⇒ tổng cộng <code>1 + 2 + 2 = 5</code> lượt.</li>
        <li><b>Cách bẻ B (Bẻ dọc trước):</b> Bẻ <code>2</code> nhát dọc ra ba thanh <code>2 × 1</code>; mỗi thanh <code>2 × 1</code> tốn thêm <code>1</code> nhát bẻ đôi ⇒ tổng cộng <code>2 + 1 + 1 + 1 = 5</code> lượt!</li>
        <li>Dù An và Bình bẻ theo thứ tự ngẫu nhiên nào đi nữa, ván cờ trên thanh <code>6</code> ô vẫn luôn kết thúc ở đúng lượt thứ <code>5 = 6 − 1</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trò chơi ẩn chứa một <b>Đại lượng Bất biến / Đơn biến</b> khiến tổng số lượt bẻ của cả ván là một hằng số cố định.</p>
      <p><b>Bước 2 (Xây dựng phương trình Đơn biến theo tổng số mảnh sô-cô-la rời nhau <code>M</code> trên bàn):</b> Hãy theo dõi đại lượng <code>M</code> là tổng số mảnh sô-cô-la rời nhau hiện đang nằm trên bàn trước và sau mỗi lượt đi hợp lệ:</p>
      <div class="math-block">ΔM = −1 (mảnh cũ bị bẻ) + 2 (mảnh con sinh ra) = +1 mảnh/lượt &nbsp;⇒&nbsp; Số lượt = M<sub>cuối</sub> − M<sub>đầu</sub> = 48 − 1 = 47</div>
      <p>✅ <b>Chốt Bước 2:</b> Vì mỗi lượt bẻ luôn làm số mảnh trên bàn tăng thêm đúng <code>+1</code>, tổng số lượt bẻ của ván chơi chỉ phụ thuộc vào hiệu <code>M<sub>cuối</sub> − M<sub>đầu</sub></code>.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ giá trị tại trạng thái đầu <code>M<sub>đầu</sub> = 1</code> và trạng thái dừng <code>M<sub>cuối</sub> = 48</code>):</b></p>
      <ul>
        <li><b>Tại thời điểm bắt đầu (<code>0</code> lượt):</b> Thanh sô-cô-la chữ nhật <code>6 × 8</code> còn liền một khối nguyên vẹn, nên <code>M<sub>đầu</sub> = 1</code> mảnh.</li>
        <li><b>Điều kiện dừng cuộc chơi:</b> Trò chơi chỉ dừng lại khi người tới lượt không còn tìm được bất kỳ mảnh nào có từ <code>2</code> ô trở lên để bẻ (bởi hễ một mảnh chữ nhật <code>a × b</code> có diện tích <code>a × b ≥ 2</code> thì ít nhất một trong hai kích thước <code>a ≥ 2</code> hoặc <code>b ≥ 2</code>, luôn còn ít nhất <code>1</code> rãnh chia ô để bẻ đôi được!).</li>
        <li>Do đó, tại thời điểm kết thúc, <code>100%</code> các mảnh trên bàn đều phải là các ô vuông đơn vị <code>1 × 1</code>! Theo định luật bảo toàn tổng số ô vuông đơn vị (tổng diện tích <code>6 × 8 = 48</code> ô không đổi qua mọi phép bẻ), lúc kết thúc bắt buộc có đúng <code>M<sub>cuối</sub> = 48</code> mảnh <code>1 × 1</code>.</li>
        <li>Đi từ <code>M<sub>đầu</sub> = 1</code> lên <code>M<sub>cuối</sub> = 48</code> với bước nhảy cố định <code>+1</code> mỗi lượt đòi hỏi chính xác <code>48 − 1 = 47</code> lượt bẻ! (Hệ quả thú vị: vì <code>47</code> là số lẻ, An đi các lượt lẻ <code>1, 3, ..., 47</code> luôn là người bẻ nhát cuối cùng và thắng 100% dù nhắm mắt bẻ bừa!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Mọi ván chơi hợp lệ trên thanh sô-cô-la <code>6 × 8</code> đều kết thúc sau đúng <code>47</code> lượt bẻ.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên hai phương án bẻ cực đoan của thanh <code>6 × 8</code>: (1) Bẻ <code>5</code> rãnh ngang thành <code>6</code> thanh <code>1 × 8</code> rồi bẻ <code>6 × 7 = 42</code> rãnh dọc cho <code>5 + 42 = 47</code> lượt; (2) Bẻ <code>7</code> rãnh dọc thành <code>8</code> cột <code>6 × 1</code> rồi bẻ <code>8 × 5 = 40</code> rãnh ngang cũng cho <code>7 + 40 = 47</code> lượt khớp 100%! Vậy ván chơi kết thúc sau đúng <b>47</b> lượt bẻ.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh bằng Quy nạp mạnh trên số ô vuông <code>S</code> — Chuẩn tự luận Học sinh giỏi):</b> Bên cạnh phương pháp đếm bất biến số mảnh, ta có thể trình bày lời giải bằng <b>Nguyên lý Quy nạp mạnh</b> đồng thời kết nối với Lý thuyết Cây nhị phân trong Tin học! Xét mệnh đề tổng quát <code>P(S)</code>: <i>"Mọi mảnh sô-cô-la hình chữ nhật gồm <code>S ≥ 1</code> ô vuông đơn vị đều cần chính xác <code>f(S) = S − 1</code> lượt bẻ để phân rã hết thành các ô <code>1 × 1</code>"</i>.</p>
      <ul>
        <li><b>Bước cơ sở (<code>S = 1</code>):</b> Mảnh cỡ <code>1 × 1</code> đã là ô đơn vị, không thể và không cần bẻ thêm lượt nào, nên <code>f(1) = 0 = 1 − 1</code> (mệnh đề đúng tại <code>S = 1</code>).</li>
      </ul>
      <p><b>Bước 2 (Bước chuyển quy nạp cho mảnh diện tích <code>S ≥ 2</code> bất kỳ):</b> Giả sử mệnh đề đã đúng cho mọi mảnh chữ nhật có số ô nhỏ hơn <code>S</code> (tức đúng với mọi diện tích <code>1 ≤ k ≤ S − 1</code>). Ở nhát bẻ đầu tiên trên mảnh <code>S</code> (tốn <code>1</code> lượt), dù người chơi chọn rãnh ngang hay rãnh dọc nào, mảnh <code>S</code> cũng tách thành hai mảnh chữ nhật con có số ô là <code>S<sub>1</sub></code> và <code>S<sub>2</sub></code> thỏa mãn <code>1 ≤ S<sub>1</sub>, S<sub>2</sub> ≤ S − 1</code> và <code>S<sub>1</sub> + S<sub>2</sub> = S</code>:</p>
      <div class="math-block">f(S) = 1 + f(S<sub>1</sub>) + f(S<sub>2</sub>) = 1 + (S<sub>1</sub> − 1) + (S<sub>2</sub> − 1) = (S<sub>1</sub> + S<sub>2</sub>) − 1 = S − 1 &nbsp;⇒&nbsp; f(48) = 48 − 1 = 47</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong Khoa học Máy tính, quá trình bẻ sô-cô-la tạo thành một <b>cây nhị phân đầy đủ (Full Binary Tree)</b> mà các nút lá là <code>48</code> ô đơn vị <code>1 × 1</code> và các nút trong là các lượt bẻ: một cây nhị phân đầy đủ có <code>L = 48</code> lá luôn có đúng <code>I = L − 1 = 47</code> nút trong! Hai góc nhìn quy nạp và cây nhị phân cùng khẳng định chính xác <b>47</b> lượt bẻ.</p>
    `
  });

  /* [306-4] L8 • CĐ 10 — Đề 4 (Thử Thách Khó Hơn): Trò Chơi Bốc Sỏi Lũy Thừa Của 2 (1, 2, 4, 8, 16, ...) */
  upgradeDetailedV26('306-4', {
    finalAnswerHtml: `Đáp số chính thức: Ở nước đầu tiên An bốc ít nhất <b>2 viên</b> sỏi để chắc chắn thắng. Vì không có lũy thừa <code>2<sup>k</sup></code> nào chia hết cho <code>3</code> nên các tử huyệt thua là bội của <code>3</code>; từ <code>2027 = 3 × 675 + 2</code>, nước thắng nhỏ nhất là <code>2<sup>1</sup> = 2</code>.`,
    answerCalcHtml: `Các vị trí thua là bội của <code>3</code>; do <code>2027 ≡ 2 (mod 3)</code>, cần bốc <code>2<sup>k</sup> ≡ 2 (mod 3)</code> (tức <code>k</code> lẻ ≥ <code>1</code>), giá trị nhỏ nhất là <code>2<sup>1</sup> = 2</code> viên.`,
    answerVerifyHtml: `Bốc <code>2</code> viên từ <code>2027</code> còn lại <code>2025</code> (tổng chữ số <code>2 + 0 + 2 + 5 = 9 ⋮ 3</code>); nếu lỡ bốc <code>1</code> viên còn <code>2026</code> chia <code>3</code> dư <code>1</code> thì Bình bốc <code>1</code> viên thắng ngược!`,
    solutionHtml: `
      <p><b>Bước 1 (Khảo sát thực nghiệm từ <code>n = 0</code> đến <code>n = 6</code> để phát hiện quy luật Tử huyệt Bội của <code>3</code>):</b> Tập các nước bốc hợp lệ ở mỗi lượt là các lũy thừa tự nhiên của <code>2</code>: <code>{2<sup>0</sup>, 2<sup>1</sup>, 2<sup>2</sup>, 2<sup>3</sup>, ...} = {1, 2, 4, 8, 16, ...}</code>. Ta lập bảng dò trạng thái Thắng (<code>W</code>) và Thua (<code>L</code>) từ đáy <code>n = 0</code> đi lên:</p>
      <ul>
        <li><code>n = 0</code>: Bàn trống hết sỏi ⇒ <b>Thua (<code>L</code>)</b>.</li>
        <li><code>n = 1</code>: Bốc <code>1 = 2<sup>0</sup></code> viên về <code>0 ∈ L</code> ⇒ <b>Thắng (<code>W</code>)</b>.</li>
        <li><code>n = 2</code>: Bốc <code>2 = 2<sup>1</sup></code> viên về thẳng <code>0 ∈ L</code> ⇒ <b>Thắng (<code>W</code>)</b>.</li>
        <li><b><code>n = 3</code>:</b> Vì <code>3</code> không phải lũy thừa của <code>2</code> (<code>4 &gt; 3</code>), chỉ được phép bốc <code>1</code> viên (còn <code>2 ∈ W</code>) hoặc bốc <code>2</code> viên (còn <code>1 ∈ W</code>). Cả hai lựa chọn đều dâng chiến thắng cho đối thủ ⇒ <code>n = 3</code> là <b>Tử huyệt Thua (<code>L</code>)</b>!</li>
        <li><code>n = 4</code> (bốc <code>4</code> về <code>0</code> hoặc bốc <code>1</code> về <code>3</code>) ⇒ <code>W</code>; &nbsp; <code>n = 5</code> (bốc <code>2</code> về <code>3</code>) ⇒ <code>W</code>; &nbsp; <b><code>n = 6</code></b> (bốc <code>1, 2, 4</code> còn lại <code>5, 4, 2</code> đều thuộc <code>W</code>!) ⇒ <code>n = 6</code> lại là <b>Tử huyệt Thua (<code>L</code>)</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thực nghiệm chỉ ra quy luật sáng rực: các mốc Tử huyệt Thua chính là các số tự nhiên chia hết cho <code>3</code> (<code>0, 3, 6, 9, ..., 2025</code>).</p>
      <p><b>Bước 2 (Chứng minh số học từ gốc vì sao <code>mod 3</code> khóa chặt toàn bộ các lũy thừa <code>2<sup>k</sup></code>):</b> Chìa khóa số học nằm ở việc <code>2 ≡ −1 (mod 3)</code>, nên mọi lũy thừa <code>2<sup>k</sup> ≡ (−1)<sup>k</sup> (mod 3)</code> chỉ nhận số dư <code>1</code> (khi <code>k</code> chẵn: <code>1, 4, 16, ...</code>) hoặc số dư <code>2</code> (khi <code>k</code> lẻ: <code>2, 8, 32, ...</code>), <b>tuyệt đối không bao giờ chia hết cho <code>3</code></b>! Phân tích số sỏi ban đầu <code>2027</code> theo mô-đun <code>3</code>:</p>
      <div class="math-block">2027 = 3 × 675 + 2 ≡ 2 (mod 3) &nbsp;⇒&nbsp; Cần bốc 2<sup>k</sup> ≡ 2 (mod 3) ⇔ k lẻ &nbsp;⇒&nbsp; Nhỏ nhất tại k = 1 là 2<sup>1</sup> = 2 viên</div>
      <p>✅ <b>Chốt Bước 2:</b> Nước đi thắng nhỏ nhất ở lượt đầu của An là bốc <code>2<sup>1</sup> = 2</code> viên sỏi để đưa <code>2027</code> về tử huyệt <code>2025 = 3 × 675</code>.</p>
      <p><b>Bước 3 (Chứng minh hai chiều của Bất biến <code>mod 3</code> và loại trừ nước bốc <code>1</code> viên):</b></p>
      <ul>
        <li><b>Tính bẫy kín của mọi bội số <code>3q</code>:</b> Khi Bình đứng trước một số sỏi chia hết cho <code>3</code> (như <code>2025</code>), dù Bình chọn bốc bất kỳ lũy thừa <code>2<sup>k</sup></code> nào (từ <code>1, 2, 4</code> tới <code>1024</code>), vì <code>3q ⋮ 3</code> còn <code>2<sup>k</sup></code> không chia hết cho <code>3</code>, hiệu <code>3q − 2<sup>k</sup></code> bắt buộc không chia hết cho <code>3</code> (luôn chia <code>3</code> dư <code>1</code> hoặc dư <code>2</code>).</li>
        <li><b>Phản đòn tối giản của An ở mọi lượt kế:</b> Nhận bàn cờ không chia hết cho <code>3</code> từ Bình, An thậm chí chỉ cần dùng hai nước nhỏ nhất là <code>1</code> và <code>2</code>: nếu số sỏi chia <code>3</code> dư <code>1</code> (nên <code>≥ 1</code>), An bốc <code>2<sup>0</sup> = 1</code> viên; nếu số sỏi chia <code>3</code> dư <code>2</code> (nên <code>≥ 2</code>), An bốc <code>2<sup>1</sup> = 2</code> viên! Bàn cờ lập tức rơi trở lại một bội của <code>3</code> nhỏ hơn, trượt dần về <code>0</code> trong tay Bình!</li>
        <li><b>Vì sao An không được bốc <code>1</code> viên ở lượt đầu?</b> Vì <code>1 = 2<sup>0</sup></code> là nước hợp lệ nhỏ hơn <code>2</code>, ta phải kiểm tra: nếu An bốc <code>1</code> viên thì còn lại <code>2027 − 1 = 2026</code> (tổng chữ số <code>2 + 0 + 2 + 6 = 10</code> chia <code>3</code> dư <code>1</code>), Bình sẽ bốc ngay <code>1</code> viên đưa về <code>2025 ⋮ 3</code> khiến An thua! Còn các nước thắng khác của An như <code>2<sup>3</sup> = 8, 2<sup>5</sup> = 32, 2<sup>7</sup> = 128, 2<sup>9</sup> = 512</code> đều lớn hơn <code>2</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số viên sỏi nhỏ nhất An có thể bốc ở lượt đầu để chắc chắn thắng là <code>2</code> viên.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên bàn nhỏ <code>n = 5</code> (cũng chia <code>3</code> dư <code>2</code> như <code>2027</code>): nếu An bốc <code>1</code> còn <code>4</code> thì Bình bốc thẳng <code>4</code> viên thắng ngay; khi An bốc <code>2</code> viên còn <code>3</code> viên, Bình bốc <code>1</code> (còn <code>2</code>, An bốc <code>2</code> thắng) hoặc Bình bốc <code>2</code> (còn <code>1</code>, An bốc <code>1</code> thắng), An thắng 100%! Vậy đáp số chính xác là <b>2</b> viên sỏi.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập hàm Sprague–Grundy tuần hoàn <code>G(n) = n mod 3</code> trong Chuyên Tin):</b> Áp dụng định nghĩa toán tử <code>mex</code> (số tự nhiên nhỏ nhất <code>≥ 0</code> không nằm trong tập nhãn đích) cho trò chơi bốc lũy thừa <code>2<sup>k</sup></code>, ta tính trực tiếp các giá trị đầu tiên của hàm Grundy <code>G(n)</code>:</p>
      <ul>
        <li><code>G(0) = 0</code>; &nbsp; <code>G(1) = mex{G(0)} = mex{0} = 1</code>; &nbsp; <code>G(2) = mex{G(1), G(0)} = mex{1, 0} = 2</code>.</li>
        <li><code>G(3) = mex{G(2), G(1)} = mex{2, 1} = 0</code>; &nbsp; <code>G(4) = mex{G(3), G(2), G(0)} = mex{0, 2, 0} = 1</code>.</li>
        <li><code>G(5) = mex{G(4), G(3), G(1)} = mex{1, 0, 1} = 2</code>; &nbsp; <code>G(6) = mex{G(5), G(4), G(2)} = mex{2, 1, 2} = 0</code>.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh quy nạp <code>G(n) = n mod 3</code> và liệt kê toàn bộ tập nước thắng từ <code>2027</code>):</b> Giả sử <code>G(m) = m mod 3</code> đúng với mọi <code>m &lt; n</code>:</p>
      <div class="math-block">n − 2<sup>k</sup> ≡ n − (−1)<sup>k</sup> (mod 3) ≠ n (mod 3) &nbsp;⇒&nbsp; G(n) = n mod 3; &nbsp; G(2027 − 2<sup>k</sup>) = 0 ⇔ k ∈ {1, 3, 5, 7, 9}</div>
      <ul>
        <li>Tại <code>n = 2027</code>, có <code>G(2027) = 2027 mod 3 = 2 &gt; 0</code> (trạng thái Thắng).</li>
        <li>Mọi nước thắng từ <code>2027</code> phải dẫn tới <code>G(2027 − 2<sup>k</sup>) = 0</code> với <code>2<sup>k</sup> ≤ 2027</code> (tức <code>k ≤ 10</code> vì <code>2<sup>11</sup> = 2048 &gt; 2027</code>). Giải <code>2<sup>k</sup> ≡ 2 (mod 3)</code> trên <code>0 ≤ k ≤ 10</code> được đúng <code>5</code> nước thắng là <code>2<sup>1</sup> = 2, 2<sup>3</sup> = 8, 2<sup>5</sup> = 32, 2<sup>7</sup> = 128, 2<sup>9</sup> = 512</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong toàn bộ tập <code>5</code> nước mở màn tất thắng <code>{2, 8, 32, 128, 512}</code>, giá trị nhỏ nhất chính là <code>min = 2</code> viên sỏi, khớp tuyệt đối với Cách 1: <b>2</b> viên.</p>
    `
  });

  /* [313-1] L8 • CĐ 11 — Nguyên Lý Cực Hạn & 3 Vị Vua Giải Đấu */
  upgradeDetailedV26('313-1', {
    finalAnswerHtml: `Đáp số chính thức: Giải đấu chắc chắn có mặt ít nhất <b>3 Vị Vua</b>. Theo Định lý Cực hạn Landau–Maurer, do không kỳ thủ nào thắng trọn <code>9</code> ván nên chuỗi chọn người thắng nhiều nhất trên tập đối thủ thắng người trước sinh ra ít nhất <code>3</code> Vị Vua phân biệt.`,
    answerCalcHtml: `Chọn <code>K<sub>1</sub></code> thắng nhiều nhất giải, <code>K<sub>2</sub></code> thắng nhiều nhất trong tập hạ <code>K<sub>1</sub></code>, và <code>K<sub>3</sub> ≠ K<sub>1</sub></code> thắng nhiều nhất trong tập hạ <code>K<sub>2</sub></code> ⇒ ít nhất <b>3</b> Vua.`,
    answerVerifyHtml: `Cấu hình đạt đúng <b>3</b> Vị Vua: cho vòng <code>A → B → C → A</code> và cả ba người <code>A, B, C</code> đều thắng hết <code>7</code> kỳ thủ còn lại (không ai thắng quá <code>8</code> ván).`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Cực hạn Landau — Kỳ thủ thắng nhiều ván nhất luôn là một Vị Vua):</b> Trong một nhóm kỳ thủ bất kỳ thi đấu vòng tròn <code>1</code> lượt không có ván hòa (giữa hai người <code>U, V</code> luôn có đúng một chiều mũi tên <code>U → V</code> nghĩa là <code>U</code> thắng <code>V</code>), hãy chọn phần tử cực hạn <code>K</code> là người có <b>số trận thắng nhiều nhất</b> trong nhóm đó (giả sử <code>K</code> thắng <code>d</code> người). Ta chứng minh <code>K</code> đi tới mọi người khác trong nhóm sau <code>1</code> hoặc <code>2</code> bước bằng phản chứng:</p>
      <ul>
        <li>Giả sử tồn tại một người <code>X</code> trong nhóm mà <code>K</code> không thắng trực tiếp (không đi tới sau <code>1</code> bước) và cũng không có trung gian <code>Y</code> nào để <code>K → Y → X</code> (không đi tới sau <code>2</code> bước).</li>
        <li>Vì giải không có hòa và <code>K</code> không thắng <code>X</code>, bắt buộc <b><code>X</code> phải thắng <code>K</code></b> (<code>X → K</code>, đem về <code>1</code> trận thắng cho <code>X</code>).</li>
        <li>Xét toàn bộ <code>d</code> bại tướng <code>Y</code> mà <code>K</code> đã thắng (<code>K → Y</code>): với mỗi người <code>Y</code> này, <code>Y</code> không được phép thắng <code>X</code> (nếu <code>Y → X</code> thì nối với <code>K → Y</code> thành đường 2 bước <code>K → Y → X</code> ngay!), nên <b><code>X</code> bắt buộc phải thắng tất cả <code>d</code> người <code>Y</code> đó</b>!</li>
        <li>Như vậy tổng số trận thắng của <code>X</code> ít nhất là <code>1 + d &gt; d</code> — vượt qua kỷ lục thắng nhiều nhất của <code>K</code> (mâu thuẫn!). Vậy <code>K</code> chắc chắn là Vị Vua của nhóm.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong mọi giải đấu hoặc tập con kỳ thủ đấu vòng tròn không hòa, người có nhiều trận thắng nội bộ nhất luôn là Vị Vua của tập đó.</p>
      <p><b>Bước 2 (Kích hoạt dây chuyền Cực hạn <code>3</code> tầng để trích xuất <code>3</code> Vị Vua phân biệt toàn giải):</b> Nhờ giả thiết <i>"không có kỳ thủ nào toàn thắng cả <code>9</code> ván"</i>, mọi kỳ thủ trong giải đều bị ít nhất <code>1</code> người khác đánh bại. Ta xây dựng bộ ba Vị Vua <code>(K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub>)</code> theo sơ đồ bắc cầu:</p>
      <div class="math-block">K<sub>3</sub> ∈ S<sub>2</sub> (hạ K<sub>2</sub>, nên K<sub>3</sub> ≠ K<sub>1</sub>) &nbsp;→&nbsp; K<sub>2</sub> ∈ S<sub>1</sub> (hạ K<sub>1</sub>) &nbsp;→&nbsp; K<sub>1</sub> (thắng nhiều nhất giải) &nbsp;⇒&nbsp; Số Vị Vua ≥ 3</div>
      <p>✅ <b>Chốt Bước 2:</b> Ba lần áp dụng Bổ đề Cực hạn trên các tập con người thắng sinh ra ba Vị Vua hoàn toàn phân biệt <code>K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub></code>.</p>
      <p><b>Bước 3 (Kiểm tra tỉ mỉ vì sao <code>K<sub>2</sub></code> và <code>K<sub>3</sub></code> là Vua của cả <code>10</code> người và đôi một khác nhau):</b></p>
      <ul>
        <li><b>Vị Vua thứ nhất <code>K<sub>1</sub></code>:</b> Chọn <code>K<sub>1</sub></code> thắng nhiều ván nhất trong cả <code>10</code> người ⇒ theo Bước 1, <code>K<sub>1</sub></code> là Vua toàn giải.</li>
        <li><b>Vị Vua thứ hai <code>K<sub>2</sub></code>:</b> Gọi <code>S<sub>1</sub></code> là tập các kỳ thủ đã thắng <code>K<sub>1</sub></code> (<code>S<sub>1</sub> ≠ ∅</code> vì <code>K<sub>1</sub></code> không thắng đủ <code>9</code> ván). Chọn <code>K<sub>2</sub> ∈ S<sub>1</sub></code> là người có nhiều trận thắng nội bộ nhất trong tập <code>S<sub>1</sub></code>. Kiểm tra đường đi từ <code>K<sub>2</sub></code> tới mọi người: (a) với mọi đối thủ trong <code>S<sub>1</sub></code>, <code>K<sub>2</sub></code> đi tới trong <code>≤ 2</code> bước theo Bước 1; (b) với <code>K<sub>1</sub></code>, ta có <code>K<sub>2</sub> → K<sub>1</sub></code> (<code>1</code> bước); (c) với mọi người ngoài <code>S<sub>1</sub> ∪ {K<sub>1</sub>}</code>, họ đều thua <code>K<sub>1</sub></code> nên <code>K<sub>2</sub> → K<sub>1</sub> → họ</code> (<code>2</code> bước)! Vậy <code>K<sub>2</sub></code> là Vua toàn giải và <code>K<sub>2</sub> ≠ K<sub>1</sub></code>.</li>
        <li><b>Vị Vua thứ ba <code>K<sub>3</sub></code>:</b> Gọi <code>S<sub>2</sub></code> là tập các kỳ thủ đã thắng <code>K<sub>2</sub></code> (<code>S<sub>2</sub> ≠ ∅</code> vì <code>K<sub>2</sub></code> cũng không thắng đủ <code>9</code> ván). <b>Điểm chốt quyết định:</b> vì <code>K<sub>2</sub></code> đã thắng <code>K<sub>1</sub></code> (<code>K<sub>2</sub> → K<sub>1</sub></code>) nên <b><code>K<sub>1</sub> ∉ S<sub>2</sub></code></b> (và tất nhiên <code>K<sub>2</sub> ∉ S<sub>2</sub></code>)! Chọn <code>K<sub>3</sub> ∈ S<sub>2</sub></code> thắng nội bộ nhiều nhất trong <code>S<sub>2</sub></code>: lập luận y hệt trên (đi qua <code>K<sub>2</sub></code> tới mọi bại tướng của <code>K<sub>2</sub></code>!) chứng tỏ <code>K<sub>3</sub></code> là Vua toàn giải và <code>K<sub>3</sub> ∉ {K<sub>1</sub>, K<sub>2</sub>}</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ba kỳ thủ <code>K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub></code> đôi một phân biệt và đều là Vị Vua của giải <code>10</code> người.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Chỉ ra một giải đấu <code>10</code> người thực tế có <b>đúng <code>3</code> Vị Vua</b> (chứng tỏ không thể nâng cận dưới lên <code>4</code>): cho <code>3</code> người đầu thắng xoay vòng <code>A → B → C → A</code>, và cho cả <code>A, B, C</code> đều thắng toàn bộ <code>7</code> người còn lại <code>D<sub>1</sub>..D<sub>7</sub></code> (còn <code>D<sub>i</sub> → D<sub>j</sub></code> khi <code>i &lt; j</code>). Lúc đó <code>A, B, C</code> mỗi người thắng <code>8 &lt; 9</code> ván (không ai toàn thắng!) và đều là Vua; còn <code>D<sub>1</sub>..D<sub>7</sub></code> không ai có mũi tên bắn ngược lên nhóm <code>{A, B, C}</code> nên không thể là Vua! Vậy giải chắc chắn có ít nhất <b>3</b> Vị Vua.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh Phản chứng trực tiếp bằng cách bác bỏ kịch bản có <code>1</code> hoặc <code>2</code> Vị Vua):</b> Gọi <code>W</code> là tập hợp tất cả các Vị Vua của giải đấu <code>10</code> kỳ thủ. Nhờ Bổ đề người có tổng số trận thắng cao nhất toàn giải luôn là Vua, tập <code>W</code> chắc chắn khác rỗng (<code>|W| ≥ 1</code>). Ta bác bỏ hai khả năng <code>|W| = 1</code> và <code>|W| = 2</code> chỉ bằng một cơ chế duy nhất:</p>
      <ul>
        <li><b>Giả sử <code>|W| = 1</code> với <code>W = {A}</code>:</b> Vì <code>A</code> không toàn thắng cả <code>9</code> ván, tập <code>S</code> gồm những người thắng <code>A</code> là khác rỗng. Chọn <code>B ∈ S</code> thắng nhiều nhất trong nội bộ <code>S</code> thì <code>B</code> đi tới mọi người trong <code>S</code> sau <code>≤ 2</code> bước, đi tới <code>A</code> sau <code>1</code> bước và đi tới mọi bại tướng của <code>A</code> qua <code>B → A → họ</code> sau <code>2</code> bước ⇒ <code>B</code> cũng là Vua ngoài <code>{A}</code> (mâu thuẫn!).</li>
      </ul>
      <p><b>Bước 2 (Bác bỏ kịch bản đúng <code>2</code> Vị Vua — Định lý Stephen Maurer):</b> Giả sử giải chỉ có đúng <code>2</code> Vị Vua là <code>W = {A, B}</code>. Vì giữa <code>A</code> và <code>B</code> có đúng <code>1</code> ván đấu phân thắng bại, không mất tính tổng quát giả sử <code>B</code> thắng <code>A</code> (<code>B → A</code>):</p>
      <div class="math-block">W = {A, B} với B → A &nbsp;⇒&nbsp; Tập S = {U : U → B} ≠ ∅ và A, B ∉ S &nbsp;⇒&nbsp; Cực đại nội bộ của S sinh Vua thứ ba C ∉ W!</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>B</code> không thắng cả <code>9</code> ván nên tập <code>S</code> những người đánh bại <code>B</code> là khác rỗng; do <code>B → A</code> nên <code>A ∉ S</code>. Kỳ thủ <code>C ∈ S</code> thắng nhiều ván nội bộ nhất trong <code>S</code> tự động là Vị Vua toàn giải (bắc cầu qua <code>B</code>) nhưng <code>C ∉ {A, B}</code>, phá vỡ giả sử <code>|W| = 2</code>! Kết hợp mô hình mẫu <code>A → B → C → A</code> thắng <code>7</code> người còn lại, số Vị Vua tối thiểu bằng <b>3</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Chứng minh bằng Quy nạp Toán học theo số kỳ thủ <code>n ≥ 3</code> không có người toàn thắng):</b> Ta chứng minh mệnh đề tổng quát <code>P(n)</code> cho mọi <code>n ≥ 3</code>: <i>"Mọi giải đấu vòng tròn <code>n</code> kỳ thủ không hòa và không có ai thắng hết <code>n − 1</code> ván đều có ít nhất <code>3</code> Vị Vua"</i>. Kiểm tra cơ sở <code>n = 3</code>: nếu giải có <code>3</code> người <code>{A, B, C}</code> mà không ai thắng cả <code>2</code> ván, tổng số trận thắng là <code>3</code> nên mỗi người bắt buộc thắng đúng <code>1</code> ván và thua <code>1</code> ván, tạo thành chu trình <code>A → B → C → A</code>; dễ thấy cả <code>3</code> người đều là Vua (<code>P(3)</code> đúng!).</p>
      <p><b>Bước 2 (Bước chuyển quy nạp từ <code>n − 1</code> lên <code>n</code> với <code>n ≥ 4</code>):</b> Giả sử mệnh đề đúng ở bậc <code>n − 1</code>, xét giải <code>n</code> kỳ thủ không ai thắng <code>n − 1</code> ván. Nếu có một kỳ thủ <code>D</code> thua tất cả <code>n − 1</code> người kia: bỏ <code>D</code> ra, nhóm <code>n − 1</code> người còn lại cũng không ai thắng hết <code>n − 2</code> ván (nếu có người thắng hết <code>n − 2</code> người kia lại thắng luôn cả <code>D</code> thì người đó thắng đủ <code>n − 1</code> ván mất!), nên theo giả thiết quy nạp nhóm đó có <code>≥ 3</code> Vua, và cả <code>3</code> Vua này đều thắng trực tiếp <code>D</code> nên là Vua của giải <code>n</code> người!</p>
      <div class="math-block">Trường hợp cơ sở n = 3: A → B → C → A (3 Vua); &nbsp;&nbsp; Mở rộng lên n = 10: {A, B, C} → {D<sub>1</sub>, ..., D<sub>7</sub>} giữ đúng 3 Vua</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Còn nếu không ai thua hết tất cả (mọi người thắng từ <code>1</code> đến <code>n − 2</code> ván), dây chuyền cực hạn <code>K<sub>3</sub> → K<sub>2</sub> → K<sub>1</sub></code> luôn tách ra <code>3</code> Vua; đồng thời phép ghép lùi <code>7</code> người thua <code>{A, B, C}</code> cho cấu hình đúng <code>3</code> Vua tại <code>n = 10</code>. Hai cách tiếp cận đều chốt đáp số <b>3</b> Vị Vua.</p>
    `
  });

  /* [313-2] L8 • CĐ 11 — Đề 2 (BAMO-8 & Fomin Extremal Principle): 2025 Học Sinh Bắn Bóng Nước Vào Bạn Đứng Gần Mình Nhất! */
  upgradeDetailedV26('313-2', {
    finalAnswerHtml: `Đáp số chính thức: Chắc chắn có ít nhất <b>1 học sinh</b> không bị bóng nước ném trúng. Theo Nguyên lý Cực hạn Khoảng cách Nhỏ nhất, cặp đứng gần nhau nhất toàn sân luôn bắn chéo vào nhau; vì <code>2025</code> là số lẻ nên quy nạp giảm từng cặp luôn để lại ít nhất <code>1</code> em khô ráo.`,
    answerCalcHtml: `Cặp gần nhất <code>(A, B)</code> bắn nhau: nếu có người thứ ba bắn vào <code>{A, B}</code> thì tối đa <code>2024</code> người ướt; nếu không thì lùi <code>2025 → 2023 → ··· → 1</code> người khô.`,
    answerVerifyHtml: `Cấu hình đạt đúng <b>1</b> em khô: xếp <code>2025</code> em trên trục số tại tọa độ <code>2<sup>k</sup></code> (<code>k = 1..2025</code>), khi đó cặp 1–2 bắn nhau và mọi người sau bắn sang trái nên chỉ người cuối khô.`,
    solutionHtml: `
      <p><b>Bước 1 (Kích hoạt Nguyên lý Cực hạn Khoảng cách Nhỏ nhất trên toàn sân <code>2025</code> học sinh):</b> Giữa <code>2025</code> học sinh có hữu hạn ${binom('2025', '2')} cặp khoảng cách và đề bài cho tất cả các khoảng cách này <b>đôi một khác nhau</b>. Trong một tập hữu hạn các số thực dương phân biệt luôn tồn tại duy nhất một phần tử nhỏ nhất! Gọi <code>(A, B)</code> là cặp học sinh có khoảng cách <code>AB</code> <b>nhỏ nhất trên toàn sân</b>:</p>
      <ul>
        <li>Xét bạn <code>A</code>: vì <code>AB</code> nhỏ hơn mọi khoảng cách khác trên toàn sân nên đặc biệt <code>AB &lt; AX</code> với mọi bạn <code>X ≠ B</code> ⇒ người đứng gần <code>A</code> nhất là <code>B</code>, nên <b><code>A</code> ném bóng vào <code>B</code></b>.</li>
        <li>Xét bạn <code>B</code>: hoàn toàn đối xứng, <code>BA = AB &lt; BY</code> với mọi bạn <code>Y ≠ A</code> ⇒ người đứng gần <code>B</code> nhất cũng chính là <code>A</code>, nên <b><code>B</code> ném bóng vào <code>A</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hai học sinh đứng gần nhau nhất toàn sân <code>A</code> và <code>B</code> luôn khóa chặt thành một cặp tự ném bóng vào nhau (<code>A ↔ B</code>).</p>
      <p><b>Bước 2 (Phân đôi hai kịch bản đối với <code>2023</code> học sinh còn lại và hạ bậc quy nạp theo số lẻ):</b> Bây giờ ta quan sát hướng ném bóng của <code>2023</code> học sinh ngoài cặp <code>{A, B}</code>:</p>
      <div class="math-block">Cặp cực tiểu A ↔ B: &nbsp; (Nhánh 1) Có người ngoài bắn vào {A, B} ⇒ ≥ 1 người khô; &nbsp; (Nhánh 2) Không ai bắn vào {A, B} ⇒ lùi 2025 → 2023 → ··· → 1</div>
      <p>✅ <b>Chốt Bước 2:</b> Trong cả hai kịch bản loại trừ nhau, tính lẻ của <code>2025</code> luôn bắt buộc để lại ít nhất <code>1</code> học sinh không bị trúng bóng.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ từng nhánh và dựng dãy tọa độ lũy thừa đạt đúng <code>1</code> người khô):</b></p>
      <ul>
        <li><b>Nhánh 1 (Có ít nhất một bạn <code>C ∉ {A, B}</code> cũng ném bóng vào <code>A</code> hoặc <code>B</code>):</b> Giả sử <code>C</code> ném vào <code>B</code>. Khi đó riêng mình <code>B</code> đã hứng ít nhất <code>2</code> quả bóng nước (từ <code>A</code> và từ <code>C</code>)! Toàn sân có <code>2025</code> học sinh nên chỉ có tổng cộng <code>2025</code> quả bóng bay ra; vì <code>B</code> đã thu gom <code>≥ 2</code> quả nên số quả bóng còn lại tối đa là <code>2023</code> quả, chỉ có thể làm ướt tối đa <code>2023</code> người khác. Tổng số người bị ướt nhiều nhất là <code>1 + 2023 = 2024</code> người ⇒ còn ít nhất <code>2025 − 2024 = 1</code> người khô ráo!</li>
        <li><b>Nhánh 2 (Không một ai trong <code>2023</code> học sinh kia ném bóng vào <code>A</code> hay <code>B</code>):</b> Điều này có nghĩa là với mỗi em trong <code>2023</code> em còn lại, người đứng gần em đó nhất nằm ngay trong nội bộ <code>2023</code> em kia! Do đó nếu tạm mời cặp <code>{A, B}</code> rời sân, toàn bộ quỹ đạo ném bóng của <code>2023</code> em còn lại không thay đổi chút nào — bài toán <code>2025</code> người rút gọn nguyên vẹn về bài toán <code>2023</code> người! Lặp lại quy nạp lùi qua dãy số lẻ <code>2025 → 2023 → 2021 → ··· → 3 → 1</code>: nếu không bao giờ rẽ sang Nhánh 1 thì cuối cùng sân còn lẻ loi đúng <code>1</code> học sinh không ai bắn vào!</li>
        <li><b>Cấu hình thực tế đạt đúng <code>1</code> người khô (chứng tỏ không thể nâng đáp án lên <code>2</code>):</b> Xếp <code>2025</code> em trên trục số tại tọa độ <code>x<sub>k</sub> = 2<sup>k</sup></code> với <code>k = 1, 2, ..., 2025</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Chặn dưới <code>≥ 1</code> và cấu hình mẫu đạt đúng <code>1</code> khóa cứng đáp số của bài toán bằng <code>1</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra cấu hình <code>x<sub>k</sub> = 2<sup>k</sup></code>: mọi hiệu <code>2<sup>a</sup> − 2<sup>b</sup> = 2<sup>b</sup>(2<sup>a − b</sup> − 1)</code> (<code>a &gt; b</code>) đôi một khác nhau nhờ tính duy nhất của phân tích nguyên tố; với mọi <code>2 ≤ k ≤ 2024</code>, khoảng cách sang trái <code>2<sup>k</sup> − 2<sup>k − 1</sup> = 2<sup>k − 1</sup></code> nhỏ hơn khoảng cách sang phải <code>2<sup>k + 1</sup> − 2<sup>k</sup> = 2<sup>k</sup></code> nên <code>x<sub>1</sub> ↔ x<sub>2</sub></code> bắn nhau và mọi <code>x<sub>k</sub> → x<sub>k − 1</sub></code> (<code>k ≥ 3</code>), làm ướt trọn <code>2024</code> em đầu và chỉ để lại duy nhất <code>x<sub>2025</sub></code> khô ráo! Vậy có ít nhất <b>1</b> học sinh không bị trúng bóng.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Góc nhìn Đồ thị Hàm có hướng — Điều kiện để cả <code>2025</code> người đều bị ướt):</b> Dựng đồ thị có hướng <code>G</code> gồm <code>2025</code> đỉnh (học sinh) và <code>2025</code> cung mũi tên (mỗi đỉnh có bậc ra bằng <code>1</code> chỉ tới bạn gần mình nhất). Giả sử phản chứng rằng <b>cả <code>2025</code> học sinh đều bị ướt</b>, nghĩa là mọi đỉnh đều có bậc vào <code>≥ 1</code>. Vì tổng bậc vào của <code>2025</code> đỉnh đúng bằng tổng số mũi tên là <code>2025</code>, không đỉnh nào được vượt quá <code>1</code> nên <b>mọi đỉnh đều phải có đúng <code>1</code> mũi tên vào và <code>1</code> mũi tên ra</b> — tức toàn bộ đồ thị <code>G</code> phân rã thành các <b>chu trình khép kín rời nhau</b>!</p>
      <p><b>Bước 2 (Chứng minh bất khả thi với mọi chu trình độ dài <code>m ≥ 3</code> bằng chuỗi bất đẳng thức nghiêm ngặt):</b> Giả sử trong đồ thị tồn tại một chu trình bắn nối đuôi nhau gồm <code>m ≥ 3</code> học sinh phân biệt <code>P<sub>1</sub> → P<sub>2</sub> → P<sub>3</sub> → ··· → P<sub>m</sub> → P<sub>1</sub></code>:</p>
      <div class="math-block">P<sub>1</sub> → P<sub>2</sub> (thay vì P<sub>m</sub>) ⇒ P<sub>1</sub>P<sub>2</sub> &lt; P<sub>m</sub>P<sub>1</sub>; &nbsp; P<sub>2</sub> → P<sub>3</sub> ⇒ P<sub>2</sub>P<sub>3</sub> &lt; P<sub>1</sub>P<sub>2</sub>; &nbsp; ··· &nbsp;⇒&nbsp; P<sub>m</sub>P<sub>1</sub> &lt; ··· &lt; P<sub>1</sub>P<sub>2</sub> &lt; P<sub>m</sub>P<sub>1</sub> (Vô lý!)</div>
      <ul>
        <li>Cụ thể: vì <code>m ≥ 3</code> nên <code>P<sub>2</sub></code> và <code>P<sub>m</sub></code> là hai người khác nhau; việc <code>P<sub>1</sub></code> ném vào <code>P<sub>2</sub></code> thay vì <code>P<sub>m</sub></code> ép khoảng cách <code>P<sub>1</sub>P<sub>2</sub> &lt; P<sub>1</sub>P<sub>m</sub></code>. Nối vòng quanh <code>m</code> đỉnh dẫn tới <code>P<sub>m</sub>P<sub>1</sub> &lt; P<sub>m</sub>P<sub>1</sub></code> (mâu thuẫn!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì không tồn tại chu trình độ dài <code>≥ 3</code> và không ai tự bắn mình (độ dài <code>1</code>), mọi chu trình chỉ có thể có độ dài đúng bằng <code>2</code>! Nhưng <code>2025</code> là số lẻ nên không thể phân hoạch thành toàn các cặp <code>2</code> người ⇒ phản chứng sai, luôn có ít nhất <b>1</b> học sinh không bị ướt.</p>
    `
  });

  /* [313-3] L8 • CĐ 11 — Đề 3 (KöMaL Hungary & Tournament of Towns): Thuật Toán Gỡ Chéo 6 Đoạn Thẳng Đỏ – Xanh Bằng Đơn Biến Tổng Độ Dài */
  upgradeDetailedV26('313-3', {
    finalAnswerHtml: `Đáp số chính thức: Khi quá trình dừng lại, trên mặt phẳng còn lại <b>0 cặp</b> đoạn thẳng cắt nhau. Tổng độ dài <code>L</code> của <code>6</code> đoạn thẳng là một đại lượng đơn biến giảm nghiêm ngặt sau mỗi bước gỡ chéo (nhờ Bất đẳng thức tam giác) trên tập hữu hạn <code>6! = 720</code> trạng thái nên bắt buộc dừng tại <code>0</code> giao điểm.`,
    answerCalcHtml: `Theo Bất đẳng thức tam giác tại giao điểm, mỗi bước gỡ chéo làm tổng độ dài <code>6</code> đoạn giảm nghiêm ngặt <code>ΔL &lt; 0</code>; trên hữu hạn <code>6! = 720</code> trạng thái, thuật toán dừng ở <b>0</b> cặp cắt.`,
    answerVerifyHtml: `Thử hình chữ nhật <code>3 × 4</code> với hai đường chéo cắt nhau dài <code>5 + 5 = 10</code>: sau <code>1</code> bước gỡ chéo thành hai cạnh đối dài <code>3 + 3 = 6 &lt; 10</code>, còn <b>0</b> giao điểm.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập Đại lượng Đơn biến — Tổng độ dài hình học <code>L</code> của <code>6</code> đoạn thẳng):</b> Bài toán kinh điển của tạp chí Toán học Hungary KöMaL và Tournament of Towns này rất dễ làm người giải lúng túng nếu cố đếm "số giao điểm" — bởi vì khi gỡ chéo <code>1</code> cặp đoạn thẳng, hai đoạn mới sinh ra có thể vô tình cắt ngang nhiều đoạn thẳng khác và làm <i>số giao điểm tạm thời tăng vọt lên</i>! Chìa khóa thiên tài của trường phái Nga – Đông Âu là không đếm số giao điểm mà theo dõi <b>Tổng độ dài Euclid <code>L</code> của cả <code>6</code> đoạn thẳng</b> hiện có trên mặt phẳng:</p>
      <ul>
        <li>Ở mọi bước, cấu hình luôn là một phép ghép cặp song ánh 1–1 giữa <code>6</code> điểm Đỏ và <code>6</code> điểm Xanh (gồm đúng <code>6</code> đoạn thẳng rời đỉnh).</li>
        <li>Giả sử tại bước đang xét có hai đoạn thẳng <code>R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>B<sub>2</sub></code> cắt nhau tại điểm <code>X</code>. Vì không có <code>3</code> điểm nào trong <code>12</code> điểm thẳng hàng, giao điểm <code>X</code> phải nằm hẳn ở phần trong của cả hai đoạn thẳng (<code>R<sub>1</sub>X + XB<sub>1</sub> = R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>X + XB<sub>2</sub> = R<sub>2</sub>B<sub>2</sub></code>), đồng thời ba điểm trong mỗi tam giác con <code>△XR<sub>1</sub>B<sub>2</sub></code>, <code>△XR<sub>2</sub>B<sub>1</sub></code> không thẳng hàng!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đại lượng theo dõi của hệ là tổng độ dài <code>L</code> của <code>6</code> đoạn thẳng Đỏ – Xanh, và mỗi cặp cắt nhau tạo thành hai đường chéo của tứ giác lồi <code>R<sub>1</sub>B<sub>2</sub>R<sub>2</sub>B<sub>1</sub></code> giao tại <code>X</code>.</p>
      <p><b>Bước 2 (Chứng minh <code>L</code> giảm nghiêm ngặt sau mỗi thao tác gỡ chéo bằng Bất đẳng thức tam giác):</b> Khi ta xóa hai đường chéo <code>R<sub>1</sub>B<sub>1</sub>, R<sub>2</sub>B<sub>2</sub></code> và nối lại thành hai cạnh bên đối diện <code>R<sub>1</sub>B<sub>2</sub>, R<sub>2</sub>B<sub>1</sub></code>, áp dụng Bất đẳng thức tam giác nghiêm ngặt cho <code>△XR<sub>1</sub>B<sub>2</sub></code> và <code>△XR<sub>2</sub>B<sub>1</sub></code>:</p>
      <div class="math-block">R<sub>1</sub>B<sub>2</sub> &lt; R<sub>1</sub>X + XB<sub>2</sub> &nbsp;và&nbsp; R<sub>2</sub>B<sub>1</sub> &lt; R<sub>2</sub>X + XB<sub>1</sub> &nbsp;⇒&nbsp; R<sub>1</sub>B<sub>2</sub> + R<sub>2</sub>B<sub>1</sub> &lt; (R<sub>1</sub>X + XB<sub>1</sub>) + (R<sub>2</sub>X + XB<sub>2</sub>) = R<sub>1</sub>B<sub>1</sub> + R<sub>2</sub>B<sub>2</sub></div>
      <p>✅ <b>Chốt Bước 2:</b> Vì <code>4</code> đoạn thẳng còn lại đứng yên không đổi độ dài, tổng độ dài toàn hệ sau phép gỡ chéo luôn giảm nghiêm ngặt: <code>L<sub>mới</sub> &lt; L<sub>cũ</sub></code>.</p>
      <p><b>Bước 3 (Chứng minh thuật toán bắt buộc dừng sau hữu hạn bước tại trạng thái <code>0</code> giao điểm):</b> Một sai lầm tinh vi cần tránh trong tự luận: chỉ nói "<code>L</code> giảm mãi mà <code>L &gt; 0</code> nên phải dừng" là <i>chưa đủ</i> với số thực (vì dãy số thực dương như <code>1 + 1/2<sup>n</sup></code> giảm mãi không dừng!). Lập luận chuẩn xác 100% dựa vào <b>tính hữu hạn của tập trạng thái rời rạc</b>:</p>
      <ul>
        <li><b>Đếm tổng số trạng thái ghép cặp có thể có:</b> Vì <code>6</code> điểm Đỏ và <code>6</code> điểm Xanh đứng cố định trên mặt phẳng, số cách nối 1–1 toàn bộ tập Đỏ với tập Xanh chỉ có hữu hạn là <code>6! = 6 × 5 × 4 × 3 × 2 × 1 = 720</code> cấu hình!</li>
        <li><b>Không bao giờ lặp lại cấu hình cũ:</b> Giả sử quá trình đi qua chuỗi cấu hình <code>C<sub>0</sub> → C<sub>1</sub> → C<sub>2</sub> → ···</code> thì dãy tổng độ dài tương ứng giảm nghiêm ngặt <code>L(C<sub>0</sub>) &gt; L(C<sub>1</sub>) &gt; L(C<sub>2</sub>) &gt; ···</code>. Do tính bắc cầu của dấu <code>&gt;</code>, mọi cấu hình xuất hiện trong chuỗi đều có tổng độ dài khác hẳn nhau nên <b>không một cấu hình nào có thể xuất hiện tới lần thứ 2</b>!</li>
        <li>Trong một không gian chỉ có <code>720</code> cấu hình mà không được lặp lại cấu hình nào, chuỗi biến đổi bắt buộc phải kết thúc sau tối đa <code>720 − 1 = 719</code> bước gỡ chéo!</li>
        <li><b>Số giao điểm tại điểm dừng:</b> Theo quy tắc đề bài, thuật toán chỉ dừng khi không còn tìm được bất kỳ cặp đoạn thẳng nào cắt nhau nữa ⇒ tại thời điểm dừng, số cặp đoạn thẳng cắt nhau chắc chắn bằng <b><code>0</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Quá trình luôn dừng sau không quá <code>719</code> bước và để lại chính xác <code>0</code> cặp đoạn thẳng cắt nhau.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên mô hình tọa độ cụ thể gồm 2 điểm Đỏ <code>R<sub>1</sub>(0, 0), R<sub>2</sub>(0, 4)</code> và 2 điểm Xanh <code>B<sub>1</sub>(3, 4), B<sub>2</sub>(3, 0)</code>: xuất phát với hai đường chéo cắt nhau <code>R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>B<sub>2</sub></code> có <code>L<sub>0</sub> = 5 + 5 = 10</code>; thực hiện <code>1</code> bước gỡ chéo được hai đoạn song song <code>R<sub>1</sub>B<sub>2</sub></code> và <code>R<sub>2</sub>B<sub>1</sub></code> có <code>L<sub>1</sub> = 3 + 3 = 6 &lt; 10</code> và dừng ngay với <code>0</code> cặp cắt nhau! Vậy đáp số là <b>0</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đối chiếu với Nguyên lý Cực hạn Toàn cục chứng minh tồn tại phép ghép phẳng không cắt nhau):</b> Trong các kỳ thi Olympic Toán cổ điển, bài toán gốc thường phát biểu: <i>"Cho <code>n</code> điểm Đỏ và <code>n</code> điểm Xanh không có 3 điểm thẳng hàng; chứng minh luôn tồn tại cách nối <code>n</code> đoạn Đỏ – Xanh rời đỉnh đôi một không cắt nhau"</i>. Bằng Nguyên lý Cực hạn Toàn cục, ta xét tập hợp hữu hạn <code>S</code> gồm tất cả <code>n!</code> (với <code>n = 6</code> là <code>6! = 720</code>) cách ghép cặp song ánh Đỏ – Xanh.</p>
      <p><b>Bước 2 (Xét phần tử cực tiểu hóa tổng độ dài <code>L<sub>min</sub></code> trong không gian <code>720</code> phép ghép):</b> Vì tập <code>S</code> hữu hạn (<code>|S| = 720</code>), chắc chắn tồn tại ít nhất một cấu hình ghép <code>C<sup>*</sup> ∈ S</code> đạt tổng độ dài <code>6</code> đoạn thẳng <b>nhỏ nhất toàn cục</b>:</p>
      <div class="math-block">C<sup>*</sup> = argmin<sub>C ∈ S</sub> L(C): &nbsp; Nếu C<sup>*</sup> còn R<sub>1</sub>B<sub>1</sub> ∩ R<sub>2</sub>B<sub>2</sub> = {X} &nbsp;⇒&nbsp; L(C') = L(C<sup>*</sup>) − (R<sub>1</sub>B<sub>1</sub> + R<sub>2</sub>B<sub>2</sub>) + (R<sub>1</sub>B<sub>2</sub> + R<sub>2</sub>B<sub>1</sub>) &lt; L(C<sup>*</sup>) (Mâu thuẫn!)</div>
      <ul>
        <li>Mâu thuẫn với tính nhỏ nhất của <code>L(C<sup>*</sup>)</code> khẳng định ngay lập tức cấu hình <code>C<sup>*</sup></code> có đúng <code>0</code> cặp đoạn thẳng cắt nhau!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Điểm sâu sắc hơn của Đề 3 (thuật toán gỡ chéo <i>2-opt</i> trong Khoa học Máy tính) là: không những điểm cực tiểu toàn cục <code>C<sup>*</sup></code> có <code>0</code> giao điểm, mà <b>mọi cực tiểu địa phương</b> nơi quá trình gỡ chéo dừng lại (dù xuất phát từ đâu và gỡ theo thứ tự nào) cũng bắt buộc không còn giao điểm nào để giảm <code>L</code> tiếp, tức luôn dừng ở chính xác <b>0</b> cặp cắt nhau!</p>
    `
  });

  /* [313-4] L8 • CĐ 11 — Đề 4 (Thử Thách Khó Hơn — BAMO-8 & Olympic Nga): Chia 30 Học Sinh (Mỗi Em Quen ≤ 3 Người) Vào 2 Phòng Sao Cho Cùng Phòng Quen ≤ 1! */
  upgradeDetailedV26('313-4', {
    finalAnswerHtml: `Đáp số chính thức: Khi quy trình kết thúc, số người quen tối đa mà một học sinh có thể có ở cùng phòng là <b>1</b>. Tổng số cặp quen cùng phòng <code>E ≤ 45</code> giảm ít nhất <code>1</code> mỗi lượt nên dừng hữu hạn, và nhóm <code>4</code> bạn đôi một quen nhau luôn buộc có ít nhất <code>1</code> cặp cùng phòng.`,
    answerCalcHtml: `Chuyển học sinh có <code>a ≥ 2</code> người quen cùng phòng và <code>b ≤ 3 − a ≤ 1</code> người quen phòng kia cho <code>ΔE = b − a ≤ −1</code>; dừng tại <code>a ≤ 1</code>, đạt cực đại <b>1</b>.`,
    answerVerifyHtml: `Kiểm chứng trên nhóm <code>4</code> bạn đôi một quen nhau <code>{X, Y, Z, T}</code>: chia vào <code>2</code> phòng theo Dirichlet luôn có phòng chứa <code>≥ 2</code> bạn; chia <code>{X, Y}</code> và <code>{Z, T}</code> dừng ngay với mỗi em quen đúng <b>1</b> bạn cùng phòng.`,
    solutionHtml: `
      <p><b>Bước 1 (Xây dựng Đại lượng Đơn biến nguyên không âm <code>E<sub>chung</sub></code> trên đồ thị quen biết):</b> Hãy biểu diễn <code>30</code> học sinh bằng <code>30</code> đỉnh của một đồ thị vô hướng <code>G</code>, hai bạn quen nhau được nối bởi <code>1</code> cạnh. Vì mỗi em quen tối đa <code>3</code> người (bậc mỗi đỉnh <code>≤ 3</code>), tổng số cạnh quen biết của toàn trại nhiều nhất là <code>(30 × 3) ÷ 2 = 45</code> cạnh. Tại mỗi thời điểm phân chia <code>30</code> học sinh vào hai phòng A và B, ta định nghĩa đại lượng <b><code>E<sub>chung</sub></code></b> là tổng số cặp người quen đang nằm ở <b>cùng một phòng</b> (số cạnh nội bộ trong phòng A cộng số cạnh nội bộ trong phòng B):</p>
      <ul>
        <li>Hiển nhiên <code>E<sub>chung</sub></code> luôn là một <b>số nguyên không âm</b> thỏa mãn <code>0 ≤ E<sub>chung</sub> ≤ 45</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hàm thế năng của hệ là số tự nhiên <code>E<sub>chung</sub> ∈ {0, 1, ..., 45}</code> đếm tổng số cặp quen nhau đang ở chung phòng.</p>
      <p><b>Bước 2 (Chứng minh <code>E<sub>chung</sub></code> giảm ít nhất <code>1</code> đơn vị sau mỗi lượt chuyển phòng):</b> Xét một bước điều chuyển bất kỳ: ban tổ chức chọn một học sinh <code>u</code> đang có <code>a</code> người quen ở cùng phòng hiện tại với điều kiện kích hoạt chuyển phòng là <b><code>a ≥ 2</code></b>. Gọi <code>b</code> là số người quen của <code>u</code> đang nằm ở phòng đối diện. Vì tổng số người quen của <code>u</code> trong toàn trại không quá <code>3</code> (<code>a + b ≤ 3</code>), từ <code>a ≥ 2</code> ta suy ra ngay <b><code>b ≤ 3 − a ≤ 3 − 2 = 1</code></b>! Khi chuyển riêng mình <code>u</code> sang phòng đối diện (<code>29</code> học sinh kia giữ nguyên vị trí):</p>
      <div class="math-block">Mất đi a ≥ 2 cặp cùng phòng cũ; &nbsp; Sinh thêm b ≤ 1 cặp cùng phòng mới &nbsp;⇒&nbsp; ΔE<sub>chung</sub> = b − a ≤ 1 − 2 = −1</div>
      <p>✅ <b>Chốt Bước 2:</b> Sau mỗi lượt chuyển một học sinh sang phòng kia, số tự nhiên <code>E<sub>chung</sub></code> luôn giảm đi ít nhất <code>1</code> đơn vị (<code>E<sub>sau</sub> ≤ E<sub>trước</sub> − 1</code>).</p>
      <p><b>Bước 3 (Chứng minh quy trình dừng hữu hạn và xác lập giá trị tối đa <code>1</code> người quen cùng phòng):</b></p>
      <ul>
        <li><b>Tại sao quy trình không bao giờ lặp vô tận?</b> Vì <code>E<sub>chung</sub></code> là số nguyên xuất phát từ mức <code>≤ 45</code>, mỗi lượt giảm ít nhất <code>1</code> và bị chặn dưới bởi <code>0</code>, nên toàn bộ quy trình điều chuyển <b>bắt buộc phải kết thúc sau tối đa <code>45</code> lượt chuyển</b>!</li>
        <li><b>Chặn trên tại trạng thái dừng (<code>≤ 1</code>):</b> Khi quy trình kết thúc, không còn bất kỳ học sinh nào bị kích hoạt điều kiện chuyển phòng (tức không còn ai có <code>≥ 2</code> người quen cùng phòng). Vậy ở trạng thái dừng, mọi học sinh đều chỉ có tối đa <code>1</code> người quen cùng phòng (<code>0</code> hoặc <code>1</code>).</li>
        <li><b>Chỉ ra cấu hình thực tế đạt đúng mức <code>1</code> (chứng minh không thể khẳng định mọi cấu hình đều về <code>0</code>):</b> Giả sử trong <code>30</code> học sinh có một nhóm <code>4</code> bạn thân <code>{X, Y, Z, T}</code> đôi một quen biết tất cả nhau (đồ thị con đầy đủ <code>K<sub>4</sub></code>: mỗi bạn trong nhóm này quen đúng <code>3</code> người kia và không quen ai ngoài nhóm, còn <code>26</code> bạn khác có ít nhất 1 cặp quen hoặc rời nhau bậc <code>≤ 3</code>). Khi chia <code>4</code> bạn <code>{X, Y, Z, T}</code> vào <code>2</code> phòng A và B, theo Nguyên lý Dirichlet chắc chắn có ít nhất một phòng chứa từ <code>2</code> bạn trở lên của nhóm này (vì <code>4 &gt; 2 × 1</code>), hai bạn đó quen nhau nên số người quen cùng phòng không bao giờ giảm xuống <code>0</code> được! Cụ thể, chia <code>{X, Y}</code> ở phòng A và <code>{Z, T}</code> ở phòng B làm quy trình dừng ngay với mỗi bạn có đúng <b><code>1</code> người quen cùng phòng</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số người quen tối đa mà một học sinh có thể có ở cùng phòng khi quy trình dừng lại chính xác bằng <code>1</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Diễn tập trực tiếp trên cụm <code>K<sub>4</sub> = {X, Y, Z, T}</code> nếu lúc đầu xếp cả <code>4</code> bạn vào phòng A (<code>E<sub>chung</sub> = 6</code>): Lượt 1 chuyển <code>X</code> (có <code>a = 3, b = 0</code>) sang phòng B → <code>E<sub>chung</sub> = 6 − 3 = 3</code>; Lượt 2 chuyển <code>Y</code> ở phòng A (đang chung phòng với <code>Z, T</code> nên <code>a = 2</code>, phòng B có <code>X</code> nên <code>b = 1</code>) sang phòng B → <code>E<sub>chung</sub> = 3 + 1 − 2 = 2</code>. Lúc này phòng A có <code>{Z, T}</code>, phòng B có <code>{X, Y}</code>, ai cũng chỉ quen đúng <code>1</code> người cùng phòng nên quy trình dừng hoàn hảo! Vậy đáp số là <b>1</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Góc nhìn Cực trị Toàn cục — Bài toán Lát cắt Cực đại Max-Cut của Lý thuyết Đồ thị):</b> Nếu bài toán không cho trước thuật toán chuyển từng người mà hỏi <i>"Chứng minh luôn chia được <code>30</code> học sinh vào <code>2</code> phòng sao cho mỗi em quen tối đa <code>1</code> người cùng phòng"</i>, ta dùng thẳng <b>Nguyên lý Cực hạn Toàn cục</b> trên không gian hữu hạn gồm <code>2<sup>30</sup></code> cách phân hoạch <code>30</code> học sinh vào hai phòng A và B!</p>
      <p><b>Bước 2 (Phân tích điều kiện tối ưu tại phép phân phòng có nhiều cặp quen KHÁC phòng nhất):</b> Gọi <code>E<sub>khác</sub></code> là số cặp người quen nằm ở hai phòng khác nhau (lát cắt giữa A và B), khi đó <code>E<sub>chung</sub> + E<sub>khác</sub> = E<sub>tổng</sub></code> không đổi. Trong <code>2<sup>30</sup></code> cách chia phòng, hãy chọn ra <b>cách chia phòng <code>P<sup>*</sup></code> làm cực đại hóa <code>E<sub>khác</sub></code></b> (cũng là cực tiểu hóa <code>E<sub>chung</sub></code>):</p>
      <div class="math-block">Tại P<sup>*</sup> cực đại hóa E<sub>khác</sub>: &nbsp; Mọi học sinh u có a<sub>u</sub> ≤ b<sub>u</sub> &nbsp;⇒&nbsp; 2a<sub>u</sub> ≤ a<sub>u</sub> + b<sub>u</sub> = deg(u) ≤ 3 &nbsp;⇒&nbsp; a<sub>u</sub> ≤ ⌊3/2⌋ = 1</div>
      <ul>
        <li>Thật vậy, nếu tại <code>P<sup>*</sup></code> có một học sinh <code>u</code> quen <code>a<sub>u</sub></code> người cùng phòng và <code>b<sub>u</sub></code> người khác phòng mà <code>a<sub>u</sub> &gt; b<sub>u</sub></code>, chỉ cần đổi phòng cho riêng <code>u</code> thì <code>E<sub>khác</sub></code> sẽ tăng thêm <code>a<sub>u</sub> − b<sub>u</sub> ≥ 1</code>, trái với tính lớn nhất của <code>P<sup>*</sup></code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bất đẳng thức <code>2a<sub>u</sub> ≤ deg(u) ≤ 3 ⇒ a<sub>u</sub> ≤ 1</code> (mở rộng tổng quát: đồ thị bậc tối đa <code>Δ</code> luôn chia đôi được thành hai đồ thị con bậc tối đa <code>⌊Δ/2⌋</code>!) kết hợp phản ví dụ đồ thị đầy đủ <code>K<sub>4</sub></code> (không phải đồ thị hai phía nên không thể có <code>a<sub>u</sub> = 0</code> cho mọi đỉnh) khẳng định tuyệt đối đáp số bằng <b>1</b>.</p>
    `
  });

  /* [304-1] L8 • CĐ 12 — Bài Toán Hẹn Gặp Ở Thư Viện */
  upgradeDetailedV26('304-1', {
    finalAnswerHtml: `Đáp số chính thức: Xác suất để hai bạn gặp được nhau là <b>7/16</b> (hay <code>43.75%</code>). Trên hình vuông mẫu <code>60 × 60 = 3600</code>, miền lỡ hẹn <code>|x − y| &gt; 15</code> gồm hai tam giác vuông cân cạnh <code>45</code> ghép thành hình vuông <code>45<sup>2</sup> = 2025</code>, nên xác suất gặp là <code>1 − 9/16 = 7/16</code>.`,
    answerCalcHtml: `Diện tích mẫu <code>S = 60<sup>2</sup> = 3600</code>; miền không gặp gồm <code>2</code> tam giác vuông cân cạnh <code>60 − 15 = 45</code> rộng <code>45<sup>2</sup> = 2025</code> ⇒ <code>P = (3600 − 2025)/3600 = 7/16</code>.`,
    answerVerifyHtml: `Đổi sang đơn vị lưới <code>15</code> phút = <code>1</code> ô: hình vuông mẫu rộng <code>4 × 4 = 16</code> ô, hai tam giác góc không gặp rộng <code>2 × (3 × 3 ÷ 2) = 9</code> ô ⇒ gặp <code>(16 − 9)/16 = 7/16</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển hóa hai thời điểm liên tục sang Hình vuông Không gian mẫu trên hệ trục tọa độ <code>Oxy</code>):</b> Vì An và Bình có thể đến vào bất kỳ giây, mili-giây thực nào trong suốt <code>60</code> phút từ <code>2:00</code> đến <code>3:00</code> chiều, số trường hợp là vô hạn liên tục — ta không thể đếm rời rạc mà sử dụng phương pháp <b>Xác suất Hình học (Geometric Probability)</b>. Quy ước mốc <code>0</code> là lúc <code>2:00</code> và mốc <code>60</code> là lúc <code>3:00</code>:</p>
      <ul>
        <li>Gọi <code>x</code> (với <code>0 ≤ x ≤ 60</code>) là số phút sau <code>2:00</code> mà An tới thư viện, biểu diễn trên trục hoành <code>Ox</code>.</li>
        <li>Gọi <code>y</code> (với <code>0 ≤ y ≤ 60</code>) là số phút sau <code>2:00</code> mà Bình tới thư viện, biểu diễn trên trục tung <code>Oy</code>.</li>
        <li>Do hai bạn đến hoàn toàn ngẫu nhiên đều và độc lập, điểm <code>M(x, y)</code> phân bố đều khắp bên trong hình vuông lớn cạnh <code>60</code>, có diện tích không gian mẫu là <code>S<sub>tổng</sub> = 60 × 60 = 3600</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu là hình vuông <code>[0, 60] × [0, 60]</code> có tổng diện tích <code>S<sub>tổng</sub> = 3600</code>.</p>
      <p><b>Bước 2 (Thiết lập bất phương trình gặp nhau <code>|x − y| ≤ 15</code> và tính qua miền phần bù Lỡ hẹn):</b> Mỗi người chỉ chờ đúng <code>15</code> phút rồi về (hoặc đến sát <code>3:00</code>), nên hai người gặp được nhau tại thư viện khi và chỉ khi khoảng cách thời gian đến giữa người trước và người sau không quá <code>15</code> phút, tức <code>|x − y| ≤ 15 ⇔ x − 15 ≤ y ≤ x + 15</code>. Miền gặp nhau ở giữa là một dải lục giác chéo, trong khi miền <b>Lỡ hẹn (<code>|x − y| &gt; 15</code>)</b> ở hai góc lại là hai tam giác vuông cực dễ tính diện tích:</p>
      <ul>
        <li><b>Góc trên-trái (<code>y &gt; x + 15</code> — An đến trước Bình quá <code>15</code> phút):</b> Đường <code>y = x + 15</code> cắt cạnh trái tại <code>(0, 15)</code> và cạnh trên tại <code>(45, 60)</code>, tạo với góc vuông <code>(0, 60)</code> một tam giác vuông cân có hai cạnh góc vuông dài <code>60 − 15 = 45</code>.</li>
        <li><b>Góc dưới-phải (<code>x &gt; y + 15</code> — Bình đến trước An quá <code>15</code> phút):</b> Đường <code>y = x − 15</code> cắt cạnh dưới tại <code>(15, 0)</code> và cạnh phải tại <code>(60, 45)</code>, tạo với góc vuông <code>(60, 0)</code> tam giác vuông cân thứ hai cũng có hai cạnh góc vuông dài <code>60 − 15 = 45</code>.</li>
      </ul>
      <div class="math-block">P(gặp) = 1 − ${frac('S<sub>không gặp</sub>', 'S<sub>tổng</sub>')} = 1 − ${frac('2 × (45 × 45 ÷ 2)', '60 × 60')} = 1 − (${frac('45', '60')})<sup>2</sup> = 1 − (${frac('3', '4')})<sup>2</sup> = 1 − ${frac('9', '16')} = ${frac('7', '16')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Ghép hai tam giác vuông cân cạnh <code>45</code> lại thành hình vuông cạnh <code>45</code> cho tỉ lệ lỡ hẹn bằng ${frac('9', '16')} và xác suất gặp nhau bằng ${frac('7', '16')}.</p>
      <p><b>Bước 3 (Kiểm tra tường minh phép tính diện tích từng phần không nhảy bước):</b></p>
      <ul>
        <li>Diện tích mỗi tam giác lỡ hẹn ở góc: <code>(45 × 45) ÷ 2 = 2025 ÷ 2 = 1012.5</code>.</li>
        <li>Tổng diện tích hai vùng lỡ hẹn: <code>2 × 1012.5 = 2025</code>.</li>
        <li>Diện tích dải lục giác gặp nhau ở giữa: <code>S<sub>gặp</sub> = 3600 − 2025 = 1575</code>.</li>
        <li>Rút gọn phân số xác suất cho ước chung lớn nhất <code>225</code>: ${frac('1575', '3600')} = ${frac('1575 ÷ 225', '3600 ÷ 225')} = ${frac('7', '16')} (đổi ra số thập phân là <code>0.4375</code> hay <code>43.75%</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phân số tối giản của xác suất gặp nhau là ${frac('7', '16')}.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng công thức tổng quát <code>P(t) = 1 − [(60 − t) ÷ 60]<sup>2</sup></code> tại ba mốc đặc biệt của thời gian chờ <code>t</code>: khi <code>t = 0</code> (không chờ giây nào) <code>P(0) = 1 − 1 = 0</code>; khi <code>t = 60</code> (chờ suốt cả giờ) <code>P(60) = 1 − 0 = 1</code>; khi <code>t = 30</code> (chờ nửa giờ) <code>P(30) = 1 − (1/2)<sup>2</sup> = 3/4</code>. Tại <code>t = 15</code> phút cho đúng <code>1 − (3/4)<sup>2</sup> = 7/16</code> khớp 100%! Vậy xác suất hai bạn gặp được nhau là <b>7/16</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Kỹ thuật Chuẩn hóa đơn vị "<code>15</code> phút = <code>1</code> ô lưới" giải nhẩm trong 5 giây):</b> Trong vòng đếm ngược tốc độ MATHCOUNTS Countdown, thay vì nhân <code>60 × 60 = 3600</code> và <code>45 × 45 = 2025</code> rồi tìm ƯCLN <code>225</code>, ta nhận thấy <code>60</code> phút gấp đúng <code>4</code> lần khoảng chờ <code>15</code> phút! Đặt biến đổi đơn vị đồng dạng <code>u = x ÷ 15</code> và <code>v = y ÷ 15</code>. Vì hai trục co giãn cùng tỷ lệ <code>1 : 15</code>, mọi tỷ số diện tích được bảo toàn nguyên vẹn 100%!</p>
      <p><b>Bước 2 (Đếm ô vuông trực tiếp trên bàn cờ nhỏ <code>4 × 4</code>):</b> Trên hệ tọa độ mới <code>(u, v)</code>, miền thời gian <code>[0, 60] × [0, 60]</code> thu gọn thành hình vuông lưới <code>[0, 4] × [0, 4]</code> gồm đúng <code>4 × 4 = 16</code> ô vuông đơn vị, và điều kiện gặp nhau trở thành <code>|u − v| ≤ 1</code>:</p>
      <div class="math-block">S<sub>lưới</sub> = 4<sup>2</sup> = 16 ô; &nbsp;&nbsp; S<sub>lỡ hẹn</sub> = 2 × (${frac('3 × 3', '2')}) = 9 ô &nbsp;⇒&nbsp; P(gặp) = ${frac('16 − 9', '16')} = ${frac('7', '16')}</div>
      <ul>
        <li>Hai vùng lỡ hẹn <code>v &gt; u + 1</code> và <code>u &gt; v + 1</code> là hai tam giác vuông cân ở hai góc có cạnh góc vuông dài đúng <code>4 − 1 = 3</code> ô, ghép khít thành hình vuông <code>3 × 3 = 9</code> ô.</li>
        <li>Số ô diện tích còn lại cho dải gặp nhau là <code>16 − 9 = 7</code> ô trên tổng số <code>16</code> ô!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đếm trực tiếp từng cột dọc trên lưới <code>4 × 4</code> cũng thấy rõ: dải <code>|u − v| ≤ 1</code> gồm <code>4</code> ô đường chéo bị cắt mất hai góc tam giác <code>0.5 + 0.5 = 1</code>? Chính xác hơn: trên mỗi ô chéo đơn vị diện tích gặp chiếm trọn <code>1</code> ô, cộng thêm <code>6</code> nửa ô kề đường chéo (<code>6 × 0.5 = 3</code> ô) tổng cộng <code>4 + 3 = 7</code> ô trên <code>16</code> ô! Đáp số tối giản chắc chắn là <b>7/16</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tính trực tiếp theo bề rộng cửa sổ gặp nhau của An và kiểm chứng Mô phỏng Monte Carlo):</b> Không dùng phần bù, ta có thể tính trực tiếp xác suất gặp nhau bằng cách xét độ rộng khoảng thời gian hợp lệ của Bình ứng với từng thời điểm đến <code>u ∈ [0, 4]</code> của An (tính theo đơn vị <code>15</code> phút, tổng độ dài đoạn của Bình là <code>4</code>):</p>
      <ul>
        <li><b>Khi An đến ở đoạn giữa <code>1 ≤ u ≤ 3</code> (chiếm tỷ trọng <code>2/4 = 1/2</code> thời gian):</b> Bình có thể đến sớm hơn An tối đa <code>1</code> đơn vị hoặc muộn hơn An tối đa <code>1</code> đơn vị (từ <code>u − 1</code> đến <code>u + 1</code>, nằm trọn trong <code>[0, 4]</code>), nên cửa sổ gặp rộng cố định <code>2</code> đơn vị (xác suất có điều kiện bằng <code>2/4</code>).</li>
        <li><b>Khi An đến ở hai đoạn mép <code>0 ≤ u &lt; 1</code> hoặc <code>3 &lt; u ≤ 4</code> (mỗi đoạn chiếm tỷ trọng <code>1/4</code> thời gian):</b> Một phía cửa sổ bị chặn bởi biên <code>0</code> hoặc biên <code>4</code> nên độ rộng cửa sổ biến thiên tuyến tính từ <code>1</code> lên <code>2</code>, có độ rộng trung bình bằng <code>(1 + 2) ÷ 2 = 1.5</code> đơn vị (xác suất có điều kiện trung bình bằng <code>1.5 ÷ 4 = 3/8</code>).</li>
      </ul>
      <div class="math-block">P(gặp) = ${frac('1', '2')} × ${frac('2', '4')} + 2 × (${frac('1', '4')} × ${frac('1.5', '4')}) = ${frac('1', '4')} + ${frac('3', '16')} = ${frac('4 + 3', '16')} = ${frac('7', '16')} = 0.4375</div>
      <p><b>Bước 2 (Liên hệ thuật toán Mô phỏng Ngẫu nhiên Monte Carlo trong Khoa học Máy tính):</b> Trong lập trình Khoa học Dữ liệu, bài toán hẹn gặp này là bài thực hành chuẩn mực của phương pháp <i>Monte Carlo</i>: sinh ngẫu nhiên <code>N = 10<sup>6</sup></code> cặp số thực <code>x, y ∈ [0, 60]</code> và đếm số cặp thỏa <code>|x − y| ≤ 15</code> chia cho <code>N</code>.</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Theo Luật Số Lớn, tỷ lệ thực nghiệm Monte Carlo luôn hội tụ về đúng giá trị lý thuyết <code>7 ÷ 16 = 0.4375</code>. Cả phép tính trung bình cửa sổ trực tiếp lẫn phương pháp phần bù hình học ở Cách 1 đều khớp 100% đáp số <b>7/16</b>.</p>
    `
  });

  /* [304-2] L8 • CĐ 12 — Đề 2 (AMC 10): Xác Suất Tổng Hai Số Thực Ngẫu Nhiên Vượt Ngưỡng */
  upgradeDetailedV26('304-2', {
    finalAnswerHtml: `Đáp số chính thức: Xác suất để <code>x + y ≥ 4</code> là <b>7/9</b>. Trên hình vuông mẫu diện tích <code>6 × 6 = 36</code>, miền biến cố đối <code>x + y &lt; 4</code> là tam giác vuông cân ở gốc tọa độ rộng <code>4 × 4 ÷ 2 = 8</code>, cho xác suất <code>(36 − 8) ÷ 36 = 7/9</code>.`,
    answerCalcHtml: `Diện tích hình vuông mẫu là <code>6 × 6 = 36</code>; diện tích tam giác phần bù <code>x + y &lt; 4</code> là <code>4 × 4 ÷ 2 = 8</code> ⇒ <code>P = 1 − 8/36 = 28/36 = 7/9</code>.`,
    answerVerifyHtml: `Cắt miền <code>x + y ≥ 4</code> tại <code>x = 4</code>: gồm hình thang vuông rộng <code>(2 + 6) × 4 ÷ 2 = 16</code> cộng hình chữ nhật rộng <code>2 × 6 = 12</code>, tổng <code>28/36 = 7/9</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dựng Hình vuông Không gian mẫu <code>6 × 6</code> cho hai biến số thực liên tục độc lập):</b> Cần đặc biệt lưu ý đề bài AMC 10 này nói rõ chọn hai <b>số thực</b> <code>x, y ∈ [0, 6]</code> (không phải số nguyên! Nếu đếm nhầm như <code>7 × 7 = 49</code> cặp số nguyên <code>0..6</code> sẽ ra kết quả sai hoàn toàn là <code>39/49</code>!). Với biến ngẫu nhiên thực phân bố đều và độc lập, ta chuyển bài toán sang <b>tỉ số diện tích trên mặt phẳng tọa độ <code>Oxy</code></b>:</p>
      <ul>
        <li>Biểu diễn <code>x ∈ [0, 6]</code> trên trục hoành <code>Ox</code> và <code>y ∈ [0, 6]</code> trên trục tung <code>Oy</code>.</li>
        <li>Mỗi cặp kết quả <code>(x, y)</code> tương ứng với một điểm nằm trong hình vuông <code>OABC</code> có bốn đỉnh <code>O(0, 0), A(6, 0), B(6, 6), C(0, 6)</code>.</li>
        <li>Tổng diện tích không gian mẫu là <code>S<sub>hình vuông</sub> = 6 × 6 = 36</code> (đơn vị diện tích).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu được mô hình hóa bởi hình vuông <code>OABC</code> cạnh <code>6</code> có diện tích <code>S<sub>tổng</sub> = 36</code>.</p>
      <p><b>Bước 2 (Vẽ đường thẳng biên <code>x + y = 4</code> và áp dụng phương pháp Phần bù tam giác góc):</b> Để phân tách miền thỏa mãn <code>x + y ≥ 4</code> và miền không thỏa mãn <code>x + y &lt; 4</code>, ta vẽ đường thẳng ranh giới <code>x + y = 4</code>:</p>
      <ul>
        <li>Cho <code>y = 0 ⇒ x = 4</code>: đường thẳng cắt cạnh đáy <code>OA</code> tại điểm <code>M(4, 0)</code> (nằm trọn trên cạnh <code>OA</code> vì <code>0 &lt; 4 &lt; 6</code>).</li>
        <li>Cho <code>x = 0 ⇒ y = 4</code>: đường thẳng cắt cạnh trái <code>OC</code> tại điểm <code>N(0, 4)</code> (nằm trọn trên cạnh <code>OC</code> vì <code>0 &lt; 4 &lt; 6</code>).</li>
        <li>Đoạn thẳng <code>MN</code> chia hình vuông thành hai phần: phần trên-phải (chứa đỉnh <code>B(6, 6)</code> vì <code>6 + 6 = 12 ≥ 4</code>) là một hình ngũ giác thỏa mãn <code>x + y ≥ 4</code>; còn phần dưới-trái (chứa gốc <code>O(0, 0)</code> vì <code>0 + 0 = 0 &lt; 4</code>) là <b>tam giác vuông cân <code>△OMN</code></b> ứng với biến cố đối <code>x + y &lt; 4</code>!</li>
      </ul>
      <div class="math-block">P(x + y ≥ 4) = 1 − P(x + y &lt; 4) = 1 − ${frac('S(OMN)', 'S(OABC)')} = 1 − ${frac('4 × 4 ÷ 2', '6 × 6')} = 1 − ${frac('8', '36')} = ${frac('28', '36')} = ${frac('7', '9')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Tính qua phần bù tam giác vuông <code>△OMN</code> cho ngay xác suất bằng ${frac('28', '36')} = ${frac('7', '9')}.</p>
      <p><b>Bước 3 (Giải thích chi tiết vì sao dấu <code>"≥"</code> hay <code>"&gt;"</code> có cùng xác suất và rút gọn tối giản):</b></p>
      <ul>
        <li>Trong xác suất hình học hai chiều, bản thân đoạn thẳng ranh giới <code>MN</code> (nơi xảy ra dấu bằng <code>x + y = 4</code>) có bề dày bằng <code>0</code> nên có <b>diện tích bằng <code>0</code></b>; do đó <code>P(x + y ≥ 4) = P(x + y &gt; 4)</code>.</li>
        <li>Tam giác vuông <code>△OMN</code> vuông tại <code>O</code> có hai cạnh góc vuông <code>OM = 4</code> và <code>ON = 4</code>, diện tích <code>S(OMN) = (4 × 4) ÷ 2 = 8</code>.</li>
        <li>Diện tích ngũ giác thuận lợi <code>MNBC A</code> là <code>36 − 8 = 28</code>. Chia cả tử và mẫu của ${frac('28', '36')} cho <code>ƯCLN(28, 36) = 4</code> thu được phân số tối giản ${frac('7', '9')}.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Kết quả phân số tối giản chuẩn xác là ${frac('7', '9')}.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng bằng cách đổi sang lưới nhỏ cạnh <code>2</code> đơn vị = <code>1</code> ô (hình vuông trở thành <code>3 × 3 = 9</code> ô vuông lớn): đường thẳng đi từ <code>(2, 0)</code> tới <code>(0, 2)</code> cắt bỏ tam giác góc rộng <code>(2 × 2) ÷ 2 = 2</code> ô, phần còn lại rộng đúng <code>9 − 2 = 7</code> ô trên tổng <code>9</code> ô, tức xác suất bằng <code>7/9</code> khớp 100%! Vậy xác suất cần tìm là <b>7/9</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Cắt lát trực tiếp miền ngũ giác thuận lợi <code>x + y ≥ 4</code> không qua phần bù):</b> Để kiểm chứng độc lập phép trừ phần bù, ta tính trực tiếp diện tích miền các điểm <code>(x, y)</code> nằm trong hình vuông <code>[0, 6] × [0, 6]</code> thỏa mãn <code>y ≥ 4 − x</code>. Kẻ đường thẳng đứng <code>x = 4</code> đi qua điểm gãy <code>M(4, 0)</code> để chia miền ngũ giác thành <code>2</code> hình cơ bản rời nhau:</p>
      <ul>
        <li><b>Miền bên trái (<code>0 ≤ x ≤ 4</code> và <code>4 − x ≤ y ≤ 6</code>):</b> Đây là một <b>hình thang vuông</b> có cạnh đáy nhỏ bên trái (tại <code>x = 0</code>, từ <code>y = 4</code> lên <code>y = 6</code>) dài <code>6 − 4 = 2</code>; cạnh đáy lớn bên phải (tại <code>x = 4</code>, từ <code>y = 0</code> lên <code>y = 6</code>) dài <code>6 − 0 = 6</code>; và chiều cao ngang dài <code>4 − 0 = 4</code>.</li>
        <li><b>Miền bên phải (<code>4 ≤ x ≤ 6</code> và <code>0 ≤ y ≤ 6</code>):</b> Vì trên miền này <code>x ≥ 4</code> sẵn rồi nên với mọi <code>y ≥ 0</code> đều tự động thỏa mãn <code>x + y ≥ 4 + 0 = 4</code>! Miền này là trọn vẹn một <b>hình chữ nhật</b> rộng <code>6 − 4 = 2</code> và cao <code>6</code>.</li>
      </ul>
      <p><b>Bước 2 (Cộng diện tích hình thang vuông và hình chữ nhật rồi lập tỉ số xác suất):</b></p>
      <div class="math-block">S<sub>thuận lợi</sub> = S<sub>thang</sub> + S<sub>chữ nhật</sub> = ${frac('(2 + 6) × 4', '2')} + (2 × 6) = 16 + 12 = 28 &nbsp;⇒&nbsp; P = ${frac('28', '36')} = ${frac('7', '9')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tổng diện tích hai lát cắt trực tiếp <code>16 + 12 = 28</code> cộng với diện tích tam giác góc <code>8</code> của Cách 1 vừa khít tổng diện tích hình vuông <code>28 + 8 = 36</code>. Rút gọn ${frac('28', '36')} cho <code>4</code> khẳng định chắc chắn xác suất bằng <b>7/9</b>.</p>
    `
  });

  /* [304-3] L8 • CĐ 12 — Đề 3 (Chuyên Toán Tuyên Quang 2025–2026): Xác Suất Rút Hai Thẻ Có Tích Là Số Chẵn */
  upgradeDetailedV26('304-3', {
    finalAnswerHtml: `Đáp số chính thức: Xác suất để tích hai số rút được là số chẵn bằng <b>19/25</b> (hay <code>0.76</code>). Không gian mẫu có <code>5 × 5 = 25</code> cặp; biến cố đối tích lẻ chỉ xảy ra khi cả hai thẻ cùng lẻ gồm <code>3 × 2 = 6</code> cặp, nên xác suất là <code>(25 − 6) ÷ 25 = 19/25</code>.`,
    answerCalcHtml: `Số cặp không gian mẫu là <code>5 × 5 = 25</code>; số cặp cùng lẻ là <code>3 × 2 = 6</code> (vì Hộp I có <code>3</code> lẻ, Hộp II có <code>2</code> lẻ) ⇒ <code>P = 1 − 6/25 = 19/25</code>.`,
    answerVerifyHtml: `Đếm trực tiếp <code>3</code> nhánh tích chẵn: Chẵn–Chẵn có <code>2 × 3 = 6</code>, Chẵn–Lẻ có <code>2 × 2 = 4</code>, Lẻ–Chẵn có <code>3 × 3 = 9</code>; tổng <code>(6 + 4 + 9)/25 = 19/25</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Xác định Không gian mẫu <code>Ω</code> và chứng minh tính đồng khả năng của <code>25</code> kết quả):</b> Ký hiệu mỗi kết quả của phép thử là cặp có thứ tự <code>(a, b)</code>, trong đó <code>a</code> là số ghi trên thẻ rút từ Hộp I <code>{1, 2, 3, 4, 5}</code> và <code>b</code> là số ghi trên thẻ rút từ Hộp II <code>{6, 7, 8, 9, 10}</code>:</p>
      <ul>
        <li>Hành động 1 (rút ngẫu nhiên <code>1</code> thẻ từ Hộp I): có <code>5</code> lựa chọn đồng khả năng.</li>
        <li>Hành động 2 (rút ngẫu nhiên <code>1</code> thẻ từ Hộp II độc lập với Hộp I): ứng với mỗi kết quả của Hộp I đều có <code>5</code> lựa chọn đồng khả năng ở Hộp II.</li>
        <li>Theo Quy tắc nhân, số phần tử của không gian mẫu là <code>n(Ω) = 5 × 5 = 25</code> cặp thẻ đồng khả năng.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu của phép thử gồm đúng <code>n(Ω) = 25</code> cặp kết quả đồng khả năng.</p>
      <p><b>Bước 2 (Sử dụng Biến cố đối "Tích hai số là số lẻ" để gom 3 trường hợp về 1 phép nhân):</b> Gọi <code>A</code> là biến cố <i>"Tích <code>a × b</code> là một số chẵn"</i>. Nếu đếm trực tiếp <code>A</code>, ta phải cộng tới 3 kịch bản (Chẵn × Chẵn, Chẵn × Lẻ, Lẻ × Chẵn). Ngược lại, xét biến cố đối <code>Ā</code>: <i>"Tích <code>a × b</code> là một số lẻ"</i>. Theo tính chất chẵn lẻ của phép nhân số nguyên, tích hai số là số lẻ <b>khi và chỉ khi cả hai thừa số đều là số lẻ</b>!</p>
      <div class="math-block">P(A) = 1 − P(Ā) = 1 − ${frac('n(Ā)', 'n(Ω)')} = 1 − ${frac('3 × 2', '5 × 5')} = 1 − ${frac('6', '25')} = ${frac('19', '25')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Phương pháp biến cố đối rút gọn bài toán về phép trừ <code>1 − 6/25 = 19/25</code>.</p>
      <p><b>Bước 3 (Kiểm đếm cẩn thận số thẻ lẻ trong từng hộp để tránh bẫy đối xứng giả <code>5</code> thẻ):</b> Một bẫy rất dễ sập trong phòng thi vào 10 Chuyên Toán: thấy cả hai hộp đều đựng "<code>5</code> số tự nhiên liên tiếp" nên tưởng vội cả hai hộp đều có <code>3</code> thẻ lẻ (tính nhầm thành <code>1 − 9/25 = 16/25</code>)! Thực tế số lượng chẵn – lẻ ở hai hộp ngược hẳn nhau:</p>
      <ul>
        <li><b>Phân tích Hộp I <code>{1, 2, 3, 4, 5}</code>:</b> Bắt đầu từ số lẻ <code>1</code> và kết thúc ở số lẻ <code>5</code>, gồm <b><code>3</code> thẻ lẻ</b> <code>{1, 3, 5}</code> và <code>2</code> thẻ chẵn <code>{2, 4}</code>.</li>
        <li><b>Phân tích Hộp II <code>{6, 7, 8, 9, 10}</code>:</b> Bắt đầu từ số chẵn <code>6</code> và kết thúc ở số chẵn <code>10</code>, chỉ có <b><code>2</code> thẻ lẻ</b> <code>{7, 9}</code> và có tới <code>3</code> thẻ chẵn <code>{6, 8, 10}</code>!</li>
        <li>Do đó, số cặp thẻ cùng lẻ là <code>n(Ā) = 3 × 2 = 6</code> cặp, cụ thể gồm: <code>(1, 7), (1, 9), (3, 7), (3, 9), (5, 7), (5, 9)</code>.</li>
        <li>Số cặp thẻ có tích là số chẵn là <code>n(A) = 25 − 6 = 19</code> cặp. Vì <code>19</code> là số nguyên tố không chia hết cho <code>5</code> nên phân số ${frac('19', '25')} đã tối giản hoàn toàn (bằng <code>0.76 = 76%</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số kết quả thuận lợi cho biến cố <code>A</code> là <code>19</code> trên <code>25</code>, xác suất bằng ${frac('19', '25')}.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng bằng cách đếm trực tiếp số cặp tích chẵn theo kết quả rút ở Hộp I: nếu Hộp I rút được thẻ chẵn <code>{2, 4}</code> (<code>2</code> cách) thì Hộp II rút thẻ nào trong cả <code>5</code> thẻ tích cũng chẵn (<code>2 × 5 = 10</code> cặp); nếu Hộp I rút được thẻ lẻ <code>{1, 3, 5}</code> (<code>3</code> cách) thì Hộp II bắt buộc phải rút thẻ chẵn <code>{6, 8, 10}</code> (<code>3 × 3 = 9</code> cặp). Cộng lại <code>10 + 9 = 19</code> cặp thuận lợi, cộng <code>6</code> cặp lẻ bằng đúng <code>25</code>! Vậy xác suất cần tìm là <b>19/25</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phân hoạch trực tiếp biến cố "Tích chẵn" thành <code>3</code> trường hợp đôi một xung khắc):</b> Thay vì đi đường vòng qua biến cố đối, ta có thể trình bày lời giải cộng xác suất trực tiếp qua bảng phân loại Chẵn – Lẻ của từng hộp:</p>
      <ul>
        <li><b>Hộp I <code>{1, 2, 3, 4, 5}</code>:</b> Xác suất rút thẻ Chẵn là ${frac('2', '5')} (tập <code>{2, 4}</code>); xác suất rút thẻ Lẻ là ${frac('3', '5')} (tập <code>{1, 3, 5}</code>).</li>
        <li><b>Hộp II <code>{6, 7, 8, 9, 10}</code>:</b> Xác suất rút thẻ Chẵn là ${frac('3', '5')} (tập <code>{6, 8, 10}</code>); xác suất rút thẻ Lẻ là ${frac('2', '5')} (tập <code>{7, 9}</code>).</li>
      </ul>
      <p><b>Bước 2 (Tính số cặp và xác suất của từng trường hợp độc lập rồi cộng lại):</b> Tích <code>a × b</code> là số chẵn trong đúng <code>3</code> kịch bản rời nhau hoàn toàn:</p>
      <div class="math-block">P(tích chẵn) = P(Chẵn, Chẵn) + P(Chẵn, Lẻ) + P(Lẻ, Chẵn) = ${frac('2 × 3', '25')} + ${frac('2 × 2', '25')} + ${frac('3 × 3', '25')} = ${frac('6 + 4 + 9', '25')} = ${frac('19', '25')}</div>
      <ul>
        <li><b>Kịch bản 1 (Hộp I Chẵn và Hộp II Chẵn):</b> <code>2 × 3 = 6</code> cặp (ví dụ <code>2 × 6, ..., 4 × 10</code>).</li>
        <li><b>Kịch bản 2 (Hộp I Chẵn và Hộp II Lẻ):</b> <code>2 × 2 = 4</code> cặp (<code>2 × 7, 2 × 9, 4 × 7, 4 × 9</code>).</li>
        <li><b>Kịch bản 3 (Hộp I Lẻ và Hộp II Chẵn):</b> <code>3 × 3 = 9</code> cặp (<code>{1, 3, 5} × {6, 8, 10}</code>).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng cả <code>4</code> ô của ma trận phân phối Chẵn – Lẻ: <code>6 + 4 + 9 + 6 (Lẻ × Lẻ) = 25</code> cặp không sót một cặp nào, trong đó ba ô tích chẵn có tổng <code>6 + 4 + 9 = 19</code> cặp, khẳng định 100% đáp số tối giản <b>19/25</b>.</p>
    `
  });

  /* [304-4] L8 • CĐ 12 — Đề 4 (Thử Thách Khó Hơn): Xác Suất Bẻ Ngẫu Nhiên Một Thanh Gỗ Thành 3 Đoạn Ghép Được Tam Giác */
  upgradeDetailedV26('304-4', {
    finalAnswerHtml: `Đáp số chính thức: Xác suất để 3 đoạn gỗ xếp thành một tam giác là <b>1/4</b> (hay <code>25%</code>). Trên hình vuông đơn vị <code>[0, 1] × [0, 1]</code>, điều kiện mỗi đoạn ngắn hơn <code>1/2</code> giới hạn hai tam giác vuông cân đối xứng có diện tích mỗi miền bằng <code>1/8</code>, tổng là <code>2 × 1/8 = 1/4</code>.`,
    answerCalcHtml: `Trên nửa <code>x &lt; y</code>, điều kiện <code>x &lt; 1/2</code>, <code>y − x &lt; 1/2</code>, <code>y &gt; 1/2</code> tạo tam giác vuông cân cạnh <code>1/2</code> rộng <code>1/8</code>; cộng hai nửa đối xứng được <code>1/4</code>.`,
    answerVerifyHtml: `Kiểm chứng trên tam giác đều Viviani chiều cao <code>1</code>: ba đường trung bình <code>a = 1/2, b = 1/2, c = 1/2</code> chia tam giác thành <code>4</code> phần bằng nhau, chỉ <code>1</code> tam giác lõi thỏa mãn nên <code>P = 1/4</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập Không gian mẫu Hình vuông đơn vị <code>[0, 1] × [0, 1]</code> và tách hai nửa đối xứng):</b> Đặt thanh gỗ dài <code>1</code> mét nằm dọc trên trục số từ tọa độ <code>0</code> đến tọa độ <code>1</code>. Gọi <code>x ∈ [0, 1]</code> là tọa độ của điểm bẻ thứ nhất và <code>y ∈ [0, 1]</code> là tọa độ của điểm bẻ thứ hai:</p>
      <ul>
        <li>Vì hai điểm được chọn hoàn toàn ngẫu nhiên đều và độc lập trên đoạn <code>[0, 1]</code>, cặp tọa độ <code>(x, y)</code> phân bố đều trên hình vuông đơn vị cạnh <code>1</code> có diện tích không gian mẫu <code>S<sub>Ω</sub> = 1 × 1 = 1</code>.</li>
        <li>Đường chéo chính <code>x = y</code> (ứng với trường hợp hy hữu hai điểm chọn trùng nhau) chỉ là một đoạn thẳng có diện tích bằng <code>0</code>, chia hình vuông đơn vị thành hai tam giác vuông lớn đối xứng gương với nhau qua đường <code>x = y</code>: <b>Nửa trên <code>0 &lt; x &lt; y &lt; 1</code></b> (diện tích ${frac('1', '2')}) và <b>Nửa dưới <code>0 &lt; y &lt; x &lt; 1</code></b> (diện tích ${frac('1', '2')}).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu có diện tích <code>S<sub>Ω</sub> = 1</code> được chia đối xứng thành hai miền <code>x &lt; y</code> và <code>y &lt; x</code> có hành vi hình học giống hệt nhau.</p>
      <p><b>Bước 2 (Chuyển đổi Bất đẳng thức tam giác sang ngưỡng trần <code>1/2</code> cho từng đoạn gỗ):</b> Xét trên nửa thứ nhất nơi <code>0 &lt; x &lt; y &lt; 1</code> (điểm <code>x</code> nằm bên trái điểm <code>y</code>). Thanh gỗ bị bẻ thành <code>3</code> đoạn rời nhau có độ dài từ trái sang phải là <code>a = x</code>, <code>b = y − x</code> và <code>c = 1 − y</code>, với tổng cố định <code>a + b + c = x + (y − x) + (1 − y) = 1</code>. Điều kiện cần và đủ để <code>a, b, c</code> ghép thành một tam giác là tổng hai đoạn bất kỳ lớn hơn đoạn thứ ba:</p>
      <ul>
        <li>Từ <code>b + c &gt; a</code>, cộng thêm <code>a</code> vào cả hai vế: <code>a + b + c &gt; 2a ⇔ 1 &gt; 2a ⇔ a &lt; </code>${frac('1', '2')}!</li>
        <li>Tương tự <code>a + c &gt; b ⇔ b &lt; </code>${frac('1', '2')} và <code>a + b &gt; c ⇔ c &lt; </code>${frac('1', '2')} (nghĩa là không có đoạn gỗ nào dài từ nửa thanh trở lên!).</li>
      </ul>
      <div class="math-block">Trên miền 0 &lt; x &lt; y &lt; 1: &nbsp; x &lt; ${frac('1', '2')}, &nbsp;&nbsp; y − x &lt; ${frac('1', '2')} (tức y &lt; x + ${frac('1', '2')}), &nbsp;&nbsp; 1 − y &lt; ${frac('1', '2')} (tức y &gt; ${frac('1', '2')})</div>
      <p>✅ <b>Chốt Bước 2:</b> Trên nửa <code>x &lt; y</code>, miền ghép được tam giác được giới hạn bởi ba đường thẳng <code>x = 1/2</code>, <code>y = 1/2</code> và <code>y = x + 1/2</code>.</p>
      <p><b>Bước 3 (Xác định tọa độ 3 đỉnh của miền tam giác thuận lợi và tính tổng diện tích trên cả hai nửa):</b></p>
      <ul>
        <li><b>Trên nửa <code>x &lt; y</code>:</b> Giao ba nửa mặt phẳng <code>x &lt; 1/2</code> (bên trái đường đứng <code>x = 1/2</code>), <code>y &gt; 1/2</code> (phía trên đường ngang <code>y = 1/2</code>) và <code>y &lt; x + 1/2</code> (phía dưới đường xiên nối <code>(0, 1/2)</code> với <code>(1/2, 1)</code>) chính là <b>tam giác vuông cân</b> có ba đỉnh <code>P(0, 1/2)</code>, <code>Q(1/2, 1/2)</code> (góc vuông!) và <code>R(1/2, 1)</code>.</li>
        <li>Hai cạnh góc vuông của <code>△PQR</code> là <code>PQ = 1/2 − 0 = 1/2</code> và <code>QR = 1 − 1/2 = 1/2</code>, nên diện tích của nó là <code>S<sub>1</sub> = </code>${frac('1', '2')} × ${frac('1', '2')} × ${frac('1', '2')} = ${frac('1', '8')}.</li>
        <li><b>Trên nửa đối xứng <code>y &lt; x</code>:</b> Đổi vai trò <code>x ↔ y</code>, miền thuận lợi là tam giác vuông cân đối xứng có ba đỉnh <code>(1/2, 0), (1/2, 1/2), (1, 1/2)</code> với diện tích <code>S<sub>2</sub> = </code>${frac('1', '8')}.</li>
        <li>Cộng hai miền rời nhau chia cho diện tích mẫu <code>S<sub>Ω</sub> = 1</code>: <code>P = (</code>${frac('1', '8')} + ${frac('1', '8')}<code>) ÷ 1 = </code>${frac('2', '8')} = ${frac('1', '4')}.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Xác suất để 3 đoạn gỗ ghép được thành một tam giác chính xác bằng ${frac('1', '4')}.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra điểm tâm của <code>△PQR</code> là <code>(x, y) = (0.25, 0.75)</code>? Tại <code>(0.25, 0.75)</code> ta có <code>y − x = 0.5</code> nằm đúng trên biên suy biến (<code>0.25 + 0.25 = 0.5</code>); lấy điểm nằm hẳn bên trong <code>△PQR</code> là <code>(x, y) = (0.3, 0.65)</code> cho ba đoạn <code>(0.3, 0.35, 0.35)</code> ghép thành tam giác cân tuyệt đẹp! Ngược lại lấy điểm <code>(0.1, 0.2)</code> ngoài miền cho <code>(0.1, 0.1, 0.8)</code> không thể khép kín. Vậy xác suất cần tìm là <b>1/4</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Biểu diễn tọa độ tam diện trên Tam giác đều Đường trung bình nhờ Định lý Viviani):</b> Một trong những lời giải đẹp nhất của Xác suất Hình học thế giới cho bài toán bẻ gậy của Émile Lemoine là dùng <b>Tam giác đều Viviani</b>! Xét một tam giác đều <code>△UVW</code> có chiều cao bằng <code>1</code>. Theo Định lý Viviani (chứng minh dễ dàng bằng tổng diện tích <code>S(MUV) + S(MVW) + S(MWU) = S(UVW)</code>), với mọi điểm <code>M</code> nằm bên trong <code>△UVW</code>, tổng ba khoảng cách vuông góc <code>a, b, c</code> hạ từ <code>M</code> xuống ba cạnh của tam giác đều luôn không đổi và bằng đúng chiều cao <code>a + b + c = 1</code>!</p>
      <p><b>Bước 2 (Chia tam giác đều thành <code>4</code> tam giác đều con bằng nhau bởi <code>3</code> đường trung bình):</b> Trên nửa không gian <code>0 &lt; x &lt; y &lt; 1</code>, phép đổi biến tuyến tính <code>a = x, b = y − x</code> có định thức diện tích không đổi nên điểm <code>M(a, b, c)</code> phân bố hoàn toàn đều đặn bên trong tam giác đều <code>△UVW</code>:</p>
      <div class="math-block">a + b + c = 1 &nbsp;với&nbsp; a &lt; ${frac('1', '2')}, b &lt; ${frac('1', '2')}, c &lt; ${frac('1', '2')} &nbsp;⇔&nbsp; M nằm trong tam giác trung bình lõi: &nbsp; P = ${frac('1', '4')}</div>
      <ul>
        <li>Tập hợp các điểm có <code>a = 1/2</code> (cách cạnh đáy một khoảng bằng nửa chiều cao) chính là <b>đường trung bình thứ nhất</b> của <code>△UVW</code>; tương tự <code>b = 1/2</code> và <code>c = 1/2</code> là hai đường trung bình còn lại!</li>
        <li>Ba đường trung bình chia <code>△UVW</code> thành đúng <code>4</code> tam giác đều nhỏ bằng hệt nhau: <code>3</code> tam giác ở <code>3</code> góc ứng với trường hợp có một đoạn <code>&gt; 1/2</code>, duy nhất <b><code>1</code> tam giác đều nằm ở chính giữa</b> thỏa mãn cả ba điều kiện <code>a &lt; 1/2, b &lt; 1/2, c &lt; 1/2</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tỉ số diện tích của tam giác trung bình ở chính giữa so với tam giác đều lớn là <code>1 ÷ 4</code>, cho đáp số trực quan ngay trong một ánh nhìn là <b>1/4</b>, khớp 100% với hệ trục tọa độ Descartes ở Cách 1!</p>
    `
  });

  /* [312-1] L8 • CĐ 13 — Kỳ Vọng Tuyến Tính Trả Mũ (E = 1) */
  upgradeDetailedV26('312-1', {
    finalAnswerHtml: `Đáp số chính thức: Kỳ vọng số học sinh nhận đúng mũ của mình là <b>1</b>. Nhờ tính tuyến tính của kỳ vọng, mỗi bạn trong <code>10</code> bạn có xác suất nhận đúng mũ bằng <code>1/10</code>, nên cộng trên cả <code>10</code> bạn cho giá trị trung bình <code>10 × (1/10) = 1</code>.`,
    answerCalcHtml: `Đặt <code>10</code> biến chỉ thị <code>I<sub>k</sub></code> với <code>E[I<sub>k</sub>] = 1/10</code>; theo tính tuyến tính kỳ vọng, <code>E[X] = 10 × (1/10) = 1</code>.`,
    answerVerifyHtml: `Thử trên mẫu nhỏ <code>3</code> người (<code>3! = 6</code> hoán vị): có <code>1</code> cách đúng 3 mũ, <code>3</code> cách đúng 1 mũ, <code>2</code> cách đúng 0 mũ ⇒ trung bình <code>(3 + 3 + 0) ÷ 6 = 1</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tách đại lượng ngẫu nhiên phức tạp <code>X</code> thành tổng của <code>10</code> biến chỉ thị <code>0/1</code>):</b> Nếu cố đếm xem trong <code>10! = 3628800</code> cách phát mũ có bao nhiêu cách đúng <code>0, 1, 2, ..., 10</code> người rồi nhân xác suất thì bài toán sẽ cực kỳ cồng kềnh! Vũ khí số một của Xác suất Olympiad là <b>Biến ngẫu nhiên chỉ thị (Indicator Random Variable)</b>. Đánh số <code>10</code> học sinh từ <code>1</code> đến <code>10</code>, và với mỗi học sinh thứ <code>k</code> (<code>1 ≤ k ≤ 10</code>) ta đặt một công tắc <code>I<sub>k</sub></code>:</p>
      <ul>
        <li><code>I<sub>k</sub> = 1</code> nếu học sinh thứ <code>k</code> nhặt được <b>đúng</b> chiếc mũ mang tên của chính mình.</li>
        <li><code>I<sub>k</sub> = 0</code> nếu học sinh thứ <code>k</code> nhặt phải chiếc mũ của một bạn khác.</li>
        <li>Khi cộng cả <code>10</code> công tắc này lại, mỗi bạn đúng mũ đóng góp <code>+1</code> và mỗi bạn sai mũ đóng góp <code>0</code>, nên ta có hằng đẳng thức đúng trong mọi kịch bản: <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>10</sub></code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng số học sinh nhận đúng mũ luôn phân tách được thành tổng <code>10</code> biến chỉ thị đơn lẻ <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>10</sub></code>.</p>
      <p><b>Bước 2 (Chứng minh từ gốc Tính tuyến tính của Kỳ vọng không cần điều kiện độc lập):</b> Một ngộ nhận phổ biến là tưởng <code>E[A + B] = E[A] + E[B]</code> đòi hỏi <code>A</code> và <code>B</code> độc lập (ở đây <code>I<sub>1</sub>, ..., I<sub>10</sub></code> <i>không độc lập</i> vì 9 người đúng mũ thì người thứ 10 tự động đúng!). Hãy chứng minh từ gốc vì sao <b>tính tuyến tính luôn đúng tuyệt đối kể cả khi phụ thuộc nhau</b>:</p>
      <ul>
        <li>Hình dung bảng dữ liệu gồm <code>10!</code> hàng (mỗi hàng là <code>1</code> hoán vị đồng khả năng) và <code>10</code> cột (cột <code>k</code> ghi giá trị <code>I<sub>k</sub></code>).</li>
        <li>Tính <code>E[X]</code> chính là lấy tổng từng hàng trước, cộng hết <code>10!</code> hàng lại rồi chia cho <code>10!</code>; còn tính <code>E[I<sub>1</sub>] + ··· + E[I<sub>10</sub>]</code> là lấy tổng từng cột chia cho <code>10!</code> rồi cộng <code>10</code> cột lại. Dù cộng bảng theo hàng hay theo cột thì tổng mọi ô số vẫn là một!</li>
      </ul>
      <div class="math-block">E[X] = E[I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>10</sub>] = E[I<sub>1</sub>] + E[I<sub>2</sub>] + ··· + E[I<sub>10</sub>] = 10 × ${frac('1', '10')} = 1</div>
      <p>✅ <b>Chốt Bước 2:</b> Nhờ tính tuyến tính của kỳ vọng, bài toán <code>10</code> người quy hoàn toàn về việc tính kỳ vọng của <code>1</code> người đơn lẻ <code>E[I<sub>k</sub>]</code>.</p>
      <p><b>Bước 3 (Tính tường minh kỳ vọng riêng lẻ <code>E[I<sub>k</sub>]</code> cho học sinh thứ <code>k</code>):</b> Hãy tạm quên <code>9</code> bạn kia đi và chỉ quan sát duy nhất chiếc mũ rơi vào tay học sinh thứ <code>k</code>:</p>
      <ul>
        <li>Vì mọi hoán vị <code>10!</code> đều đồng khả năng, cả <code>10</code> chiếc mũ trong không trung có cơ hội ngang nhau rơi vào tay bạn thứ <code>k</code>.</li>
        <li>Trong <code>10</code> chiếc mũ đó chỉ có duy nhất <code>1</code> chiếc mũ mang tên bạn <code>k</code>, nên xác suất nhận đúng mũ là <code>P(I<sub>k</sub> = 1) = </code>${frac('1', '10')} và xác suất nhận sai là <code>P(I<sub>k</sub> = 0) = </code>${frac('9', '10')}.</li>
        <li>Kỳ vọng của công tắc <code>I<sub>k</sub></code> là: <code>E[I<sub>k</sub>] = 1 × </code>${frac('1', '10')} + <code>0 × </code>${frac('9', '10')} = ${frac('1', '10')}.</li>
        <li>Cộng cả <code>10</code> bạn bình đẳng như nhau: <code>E[X] = 10 × </code>${frac('1', '10')} = <code>1</code> (đáng kinh ngạc: dù trại hè có <code>10</code> học sinh hay <code>2026</code> học sinh, kỳ vọng vẫn bất biến bằng <code>1</code>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị kỳ vọng toán học <code>E[X]</code> chính xác bằng <code>1</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trực tiếp trên hai quy mô nhỏ: với <code>N = 2</code> người (<code>2! = 2</code> cách: <code>(1, 2)</code> đúng <code>2</code> người, <code>(2, 1)</code> đúng <code>0</code> người) ⇒ trung bình <code>(2 + 0) ÷ 2 = 1</code>; với <code>N = 3</code> người (<code>3! = 6</code> cách: <code>1</code> cách đúng <code>3</code>, <code>3</code> cách đúng <code>1</code>, <code>2</code> cách đúng <code>0</code>) ⇒ trung bình <code>(3 + 3 + 0) ÷ 6 = 1</code> khớp 100%! Vậy <code>E[X]</code> bằng <b>1</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Đếm Tổ hợp Hai cách trực tiếp trên <code>10!</code> hoán vị — Không dùng công thức xác suất):</b> Học sinh Lớp 8 hoàn toàn có thể giải bài toán MATHCOUNTS này thuần túy bằng phép tính <b>Trung bình cộng số học</b>! Có tất cả <code>10! = 1 × 2 × 3 × ··· × 10</code> cách phân phát <code>10</code> chiếc mũ đồng khả năng cho <code>10</code> học sinh. Theo định nghĩa trung bình cộng, giá trị <code>E[X]</code> bằng tổng số lượt "nhận đúng mũ" cộng gộp qua tất cả <code>10!</code> kịch bản, rồi chia đều cho <code>10!</code>.</p>
      <p><b>Bước 2 (Đếm tổng số lượt nhận đúng mũ của từng học sinh rồi cộng gộp cả <code>10</code> người):</b> Xét riêng bạn học sinh số <code>1</code> trong suốt <code>10!</code> kịch bản phát mũ:</p>
      <ul>
        <li>Để bạn số <code>1</code> nhận đúng mũ số <code>1</code>, ta trao cố định chiếc mũ số <code>1</code> cho bạn số <code>1</code> (<code>1</code> cách).</li>
        <li>Còn lại <code>9</code> chiếc mũ kia (<code>2, 3, ..., 10</code>) được hoán vị tự do cho <code>9</code> bạn còn lại theo đúng <code>9!</code> cách!</li>
        <li>Vậy bạn số <code>1</code> nhận đúng mũ trong chính xác <code>9!</code> kịch bản. Hoàn toàn tương tự, bạn số <code>2, 3, ..., 10</code> mỗi bạn cũng nhận đúng mũ của mình trong đúng <code>9!</code> kịch bản!</li>
      </ul>
      <div class="math-block">E[X] = ${frac('Tổng lượt đúng của 10 bạn', 'Tổng số kịch bản')} = ${frac('10 × 9!', '10!')} = ${frac('10!', '10!')} = 1</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hằng đẳng thức giai thừa cơ bản <code>n × (n − 1)! = n!</code> làm tử số và mẫu số tự rút gọn sạch sẽ thành <code>n! ÷ n! = 1</code> với mọi <code>n ≥ 1</code>, kiểm chứng hoàn hảo đáp số <b>1</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Kiểm chứng chi tiết trên bảng phân phối xác suất đầy đủ của <code>N = 4</code> người qua số Mất trật tự <code>D<sub>k</sub></code>):</b> Để thấy rõ vì sao tổng có trọng số <code>∑ m × P(X = m)</code> lại triệt tiêu kỳ diệu về <code>1</code>, ta lập bảng phân phối xác suất tường minh cho <code>N = 4</code> học sinh (<code>4! = 24</code> hoán vị) dựa trên dãy Hoán vị mất trật tự Euler đã học ở Chuyên đề 307 (<code>D<sub>0</sub> = 1, D<sub>1</sub> = 0, D<sub>2</sub> = 1, D<sub>3</sub> = 2, D<sub>4</sub> = 9</code>):</p>
      <ul>
        <li><b>Đúng <code>m = 4</code> người:</b> Chọn <code>4</code> người đúng và <code>0</code> người sai có ${binom('4', '4')} × <code>D<sub>0</sub> = 1 × 1 = 1</code> kịch bản ⇒ góp <code>4 × 1 = 4</code> lượt đúng.</li>
        <li><b>Đúng <code>m = 3</code> người:</b> Không thể có 3 người đúng mà 1 người sai (${binom('4', '3')} × <code>D<sub>1</sub> = 4 × 0 = 0</code> kịch bản) ⇒ góp <code>3 × 0 = 0</code>.</li>
        <li><b>Đúng <code>m = 2</code> người:</b> Chọn <code>2</code> người đúng có ${binom('4', '2')} = <code>6</code> cách, 2 người kia đổi chéo <code>D<sub>2</sub> = 1</code> cách ⇒ <code>6</code> kịch bản, góp <code>2 × 6 = 12</code> lượt đúng.</li>
        <li><b>Đúng <code>m = 1</code> người:</b> Chọn <code>1</code> người đúng có ${binom('4', '1')} = <code>4</code> cách, 3 người kia sai hết có <code>D<sub>3</sub> = 2</code> cách ⇒ <code>8</code> kịch bản, góp <code>1 × 8 = 8</code> lượt đúng.</li>
        <li><b>Đúng <code>m = 0</code> người:</b> Cả 4 người sai hết có <code>D<sub>4</sub> = 9</code> kịch bản ⇒ góp <code>0 × 9 = 0</code>.</li>
      </ul>
      <p><b>Bước 2 (Tính tổng xác suất và tổng kỳ vọng từ bảng phân phối):</b></p>
      <div class="math-block">Tổng kịch bản = 1 + 0 + 6 + 8 + 9 = 24 = 4!; &nbsp;&nbsp; E[X] = ${frac('4(1) + 3(0) + 2(6) + 1(8) + 0(9)', '24')} = ${frac('4 + 12 + 8', '24')} = ${frac('24', '24')} = 1</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy đấy: nếu đi theo định nghĩa gốc <code>∑ m × P(X = m)</code> cho <code>N = 10</code> người, ta phải tính tới <code>D<sub>10</sub> = 1334961</code> nhưng cuối cùng tử số vẫn gộp đúng bằng <code>10!</code> để chia mẫu <code>10!</code> ra <b>1</b>! Biến chỉ thị ở Cách 1 đã giúp rút gọn hàng triệu phép tính về <code>10 × (1/10) =</code> <b>1</b>.</p>
    `
  });

  /* [312-2] L8 • CĐ 13 — Đề 2 (AMC 10 & BMT UC Berkeley): Kỳ Vọng Số Cặp Nam – Nữ Đứng Kề Nhau Trên Hàng Ngang 10 Người */
  upgradeDetailedV26('312-2', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị kỳ vọng số cặp giao lưu là <b>24/5</b> (hay <b>4.8</b>). Hàng ngang <code>10</code> người có <code>9</code> cặp vị trí kề nhau; xác suất mỗi cặp vị trí gồm một bạn Nam và một bạn Nữ là <code>(6 × 4 + 4 × 6) ÷ (10 × 9) = 8/15</code>, nhân <code>9</code> khe ra <code>72/15 = 24/5</code>.`,
    answerCalcHtml: `Xác suất một khe kề nhau khác giới là <code>(2 × 6 × 4) ÷ (10 × 9) = 48/90 = 8/15</code>; cộng trên <code>9</code> khe được <code>E[X] = 9 × 8/15 = 24/5 = 4.8</code>.`,
    answerVerifyHtml: `Kiểm chứng bằng công thức tổng quát <code>E = 2ab/(a + b)</code>: thử với <code>2</code> Nam, <code>1</code> Nữ cho <code>4/3</code> (khớp trung bình <code>(1 + 2 + 1)/3</code>); thay <code>a = 6, b = 4</code> được <code>48/10 = 24/5</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Đặt <code>9</code> biến chỉ thị tại <code>9</code> khe tiếp giáp giữa hai ghế liền kề trên hàng ngang):</b> Trên một hàng ngang gồm <code>10</code> vị trí đánh số từ trái sang phải là <code>1, 2, 3, ..., 10</code>, có tất cả <b><code>10 − 1 = 9</code> cặp vị trí đứng sát cạnh nhau</b>, đó là: <code>(1, 2), (2, 3), (3, 4), ..., (9, 10)</code>. Với mỗi khe tiếp giáp thứ <code>i</code> (nối ghế <code>i</code> và ghế <code>i + 1</code>, với <code>1 ≤ i ≤ 9</code>), ta định nghĩa biến chỉ thị <code>I<sub>i</sub></code>:</p>
      <ul>
        <li><code>I<sub>i</sub> = 1</code> nếu hai học sinh đứng tại cặp ghế <code>(i, i + 1)</code> khác giới nhau (một bạn Nam và một bạn Nữ — tạo thành <code>1</code> cặp giao lưu).</li>
        <li><code>I<sub>i</sub> = 0</code> nếu hai học sinh tại cặp ghế <code>(i, i + 1)</code> cùng giới (cùng Nam hoặc cùng Nữ).</li>
        <li>Khi đó tổng số cặp giao lưu trên toàn hàng ngang chính là <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>9</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đại lượng mục tiêu <code>X</code> được phân tách thành tổng <code>9</code> biến chỉ thị tại <code>9</code> cặp vị trí kề nhau.</p>
      <p><b>Bước 2 (Tính xác suất <code>P(I<sub>i</sub> = 1)</code> tại một cặp ghế kề bất kỳ và áp dụng tuyến tính kỳ vọng):</b> Nhờ phép xếp ngẫu nhiên hoàn toàn đối xứng <code>10</code> bạn (<code>6</code> Nam, <code>4</code> Nữ), cơ hội của mọi cặp hai bạn rơi vào cặp ghế <code>(i, i + 1)</code> giống hệt như bốc ngẫu nhiên lần lượt <code>2</code> bạn từ <code>10</code> bạn xếp vào ghế <code>i</code> rồi ghế <code>i + 1</code>:</p>
      <div class="math-block">P(I<sub>i</sub> = 1) = ${frac('6 × 4 + 4 × 6', '10 × 9')} = ${frac('48', '90')} = ${frac('8', '15')} &nbsp;⇒&nbsp; E[X] = ∑ E[I<sub>i</sub>] = 9 × ${frac('8', '15')} = ${frac('72', '15')} = ${frac('24', '5')} = 4.8</div>
      <p>✅ <b>Chốt Bước 2:</b> Mỗi khe tiếp giáp đóng góp trung bình ${frac('8', '15')} cặp giao lưu, nhân <code>9</code> khe thu được kỳ vọng ${frac('24', '5')} (hay <code>4.8</code>).</p>
      <p><b>Bước 3 (Giải thích cặn kẽ từng con số trong tử số, mẫu số và phép cộng <code>9</code> biến phụ thuộc):</b></p>
      <ul>
        <li><b>Tại sao mẫu số là <code>10 × 9 = 90</code>?</b> Có <code>10</code> cách đồng khả năng chọn học sinh đứng vào ghế <code>i</code>; sau khi ghế <code>i</code> đã có người, còn lại <code>9</code> học sinh có cơ hội ngang nhau đứng vào ghế <code>i + 1</code>, tạo thành <code>10 × 9 = 90</code> cặp có thứ tự.</li>
        <li><b>Tại sao tử số là <code>6 × 4 + 4 × 6 = 48</code>?</b> Cặp ghế <code>(i, i + 1)</code> là cặp Nam – Nữ theo hai thứ tự rời nhau: (1) Ghế trái <code>i</code> là Nam (<code>6</code> cách) và ghế phải <code>i + 1</code> là Nữ (<code>4</code> cách) ⇒ <code>24</code> cách; (2) Ghế trái <code>i</code> là Nữ (<code>4</code> cách) và ghế phải <code>i + 1</code> là Nam (<code>6</code> cách) ⇒ <code>24</code> cách. Cộng lại <code>24 + 24 = 48</code> cách thuận lợi.</li>
        <li><b>Rút gọn từng nấc không sai số:</b> Chia tử và mẫu của ${frac('48', '90')} cho <code>6</code> được <code>E[I<sub>i</sub>] = </code>${frac('8', '15')}. Vì tính tuyến tính của kỳ vọng <b>không cần các biến <code>I<sub>1</sub>, ..., I<sub>9</sub></code> độc lập</b> (dù khe <code>(1, 2)</code> rõ ràng ảnh hưởng tới khe <code>(2, 3)</code> vì chung ghế số <code>2</code>!), ta vẫn cộng thẳng <code>E[X] = 9 × </code>${frac('8', '15')} = ${frac('72', '15')}; rút gọn tiếp cho <code>3</code> được phân số tối giản ${frac('24', '5')} = <code>4.8</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phân số tối giản của kỳ vọng là ${frac('24', '5')}, giá trị thập phân chính xác là <code>4.8</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên mẫu nhỏ dễ liệt kê toàn bộ là <code>2</code> Nam (<code>M</code>) và <code>2</code> Nữ (<code>F</code>) (gồm ${binom('4', '2')} = <code>6</code> chuỗi giới tính đồng khả năng): <code>MMFF</code> (<code>1</code> cặp), <code>FFMM</code> (<code>1</code> cặp), <code>MFFM</code> (<code>2</code> cặp), <code>FMMF</code> (<code>2</code> cặp), <code>MFMF</code> (<code>3</code> cặp), <code>FMFM</code> (<code>3</code> cặp) ⇒ trung bình <code>(1 + 1 + 2 + 2 + 3 + 3) ÷ 6 = 12 ÷ 6 = 2</code>; áp dụng đúng quy trình của ta cho <code>3</code> khe: <code>3 × [(2×2 + 2×2) ÷ (4×3)] = 3 × (8/12) = 2</code> khớp 100%! Vậy đáp số là <b>24/5</b> (hay <b>4.8</b>).</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tính xác suất khe qua Tổ hợp không thứ tự ${binom('10', '2')} và rút gọn Công thức Vàng tổng quát):</b> Thay vì xét thứ tự ai đứng trái ai đứng phải tại hai chiếc ghế <code>{i, i + 1}</code>, ta chỉ cần xét <b>tập hợp <code>2</code> học sinh</b> chiếm lĩnh cặp ghế đó! Từ <code>10</code> học sinh có tất cả ${binom('10', '2')} = ${frac('10 × 9', '2')} = <code>45</code> tập con 2 người đồng khả năng rơi vào cặp ghế <code>{i, i + 1}</code>. Số tập con gồm đúng <code>1</code> bạn từ <code>6</code> bạn Nam và <code>1</code> bạn từ <code>4</code> bạn Nữ là ${binom('6', '1')} × ${binom('4', '1')} = <code>6 × 4 = 24</code> tập. Vậy xác suất mỗi khe là ${frac('24', '45')} = ${frac('8', '15')}.</p>
      <p><b>Bước 2 (Chứng minh công thức tổng quát <code>E[X] = 2ab ÷ (a + b)</code> cho <code>a</code> Nam và <code>b</code> Nữ):</b> Xét tổng quát hàng ngang có <code>a</code> Nam và <code>b</code> Nữ (tổng số người <code>n = a + b</code>, số khe kề nhau là <code>n − 1</code>):</p>
      <div class="math-block">E[X] = (n − 1) × ${frac('a × b', binom('n', '2'))} = (n − 1) × ${frac('2ab', 'n(n − 1)')} = ${frac('2ab', 'n')} = ${frac('2ab', 'a + b')} &nbsp;⇒&nbsp; Thay a = 6, b = 4: E[X] = ${frac('2 × 6 × 4', '6 + 4')} = ${frac('48', '10')} = ${frac('24', '5')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn hãy chiêm ngưỡng sự giản ước tuyệt đẹp của đại lượng <code>(n − 1)</code> ở tử và mẫu để cho ra trung bình điều hòa <code>2ab ÷ (a + b)</code>! Thay <code>a = 6, b = 4</code> được <code>48 ÷ 10 = 24/5 = 4.8</code> (chú ý nếu xếp trên <i>vòng tròn</i> <code>n</code> khe thay vì hàng ngang <code>n − 1</code> khe thì kỳ vọng sẽ là <code>2ab ÷ (n − 1) = 48/9 = 16/3</code>). Với hàng ngang <code>10</code> người, đáp số chắc chắn là <b>24/5</b>.</p>
    `
  });

  /* [312-3] L8 • CĐ 13 — Đề 3 (HMMT November & AMC 10B 2024–2025): Kỳ Vọng Số "Đỉnh Núi" Cực Đại Trên Vòng Tròn 9 Số */
  upgradeDetailedV26('312-3', {
    finalAnswerHtml: `Đáp số chính thức: Giá trị kỳ vọng số lượng "Đỉnh núi" trên vòng tròn là <b>3</b>. Trên vòng tròn <code>9</code> vị trí, tại mọi cụm <code>3</code> thẻ liên tiếp đều có <code>3</code> số phân biệt nên xác suất số lớn nhất nằm giữa bằng <code>1/3</code>, nhân <code>9</code> vị trí cho <code>9 × (1/3) = 3</code>.`,
    answerCalcHtml: `Xác suất vị trí thứ <code>k</code> mang thẻ lớn nhất trong <code>3</code> vị trí liên tiếp quanh nó là <code>2 ÷ 3! = 1/3</code>; cộng <code>9</code> vị trí trên vòng tròn: <code>E[X] = 9 × 1/3 = 3</code>.`,
    answerVerifyHtml: `Đối chiếu theo giá trị từng thẻ <code>v ∈ {1..9}</code>: xác suất thẻ <code>v</code> có hai hàng xóm nhỏ hơn là <code>C(v − 1, 2)/C(8, 2)</code>; tổng từ <code>v = 3..9</code> bằng <code>C(9, 3)/C(8, 2) = 84/28 = 3</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Đặt <code>9</code> biến chỉ thị tại <code>9</code> chiếc ghế cố định dọc quanh vòng tròn):</b> Cố định <code>9</code> vị trí đặt thẻ quanh vòng tròn theo chiều kim đồng hồ là Vị trí <code>1, 2, ..., 9</code> (trên vòng tròn khép kín thì Vị trí <code>1</code> kề sát Vị trí <code>9</code> và Vị trí <code>2</code>; mọi vị trí đều có đúng <code>2</code> hàng xóm sát bên không có mép biên như hàng ngang!). Với mỗi vị trí <code>k</code> (<code>1 ≤ k ≤ 9</code>), ta đặt biến chỉ thị <code>I<sub>k</sub></code>:</p>
      <ul>
        <li><code>I<sub>k</sub> = 1</code> nếu tấm thẻ rơi vào vị trí <code>k</code> là một <b>"Đỉnh núi"</b> (con số trên nó lớn hơn hẳn cả con số ở vị trí bên trái lẫn con số ở vị trí bên phải).</li>
        <li><code>I<sub>k</sub> = 0</code> nếu tấm thẻ tại vị trí <code>k</code> không phải Đỉnh núi.</li>
        <li>Khi đó tổng số Đỉnh núi trên toàn vòng tròn luôn bằng <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>9</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số lượng Đỉnh núi <code>X</code> bằng tổng của <code>9</code> biến chỉ thị đối xứng hoàn toàn quanh vòng tròn.</p>
      <p><b>Bước 2 (Sử dụng Đối xứng hoán vị cục bộ <code>3</code> phần tử để tính <code>P(I<sub>k</sub> = 1) = 1/3</code>):</b> Xét riêng một cụm <code>3</code> vị trí liên tiếp <code>(trái của k, vị trí k, phải của k)</code>. Vì cả <code>9</code> con số <code>{1, 2, ..., 9}</code> đôi một khác nhau và được xáo trộn hoàn toàn ngẫu nhiên đồng khả năng:</p>
      <div class="math-block">P(I<sub>k</sub> = 1) = ${frac('2', '3!')} = ${frac('2', '6')} = ${frac('1', '3')} &nbsp;⇒&nbsp; E[X] = ∑ E[I<sub>k</sub>] = 9 × ${frac('1', '3')} = 3</div>
      <p>✅ <b>Chốt Bước 2:</b> Xác suất để mỗi vị trí cố định trên vòng tròn trở thành Đỉnh núi luôn bằng ${frac('1', '3')}, suy ra kỳ vọng tổng số Đỉnh núi là <code>3</code>.</p>
      <p><b>Bước 3 (Chứng minh cặn kẽ từ gốc vì sao xác suất ghế giữa cực đại luôn bằng <code>1/3</code> không phụ thuộc 6 thẻ ngoài):</b></p>
      <ul>
        <li>Phân hoạch toàn bộ <code>9!</code> cách xếp trên vòng tròn thành từng nhóm mỗi nhóm gồm <code>3! = 6</code> cách xếp có cùng <code>6</code> thẻ đứng yên ở <code>6</code> ghế ngoài và cùng tập <code>3</code> thẻ <code>{a, b, c}</code> (với <code>a &lt; b &lt; c</code>) hoán đổi nội bộ trong <code>3</code> ghế <code>(trái, giữa k, phải)</code>.</li>
        <li>Sáu hoán vị nội bộ đồng khả năng của <code>{a, b, c}</code> là: <code>(a, b, c)</code>, <code>(a, <b>c</b>, b)</code>, <code>(b, a, c)</code>, <code>(b, <b>c</b>, a)</code>, <code>(c, a, b)</code>, <code>(c, b, a)</code>.</li>
        <li>Vị trí giữa <code>k</code> lớn hơn cả hai bên khi và chỉ khi phần tử lớn nhất <code>c</code> nằm đúng ở giữa — điều này xảy ra ở chính xác <b><code>2</code> trong <code>6</code> hoán vị</b> là <code>(a, c, b)</code> và <code>(b, c, a)</code>!</li>
        <li>Vì trong <i>mọi</i> nhóm <code>6</code> hoán vị tỉ lệ đều là <code>2 ÷ 6 = 1/3</code>, nên trên toàn không gian <code>9!</code> hoán vị ta chắc chắn có <code>E[I<sub>k</sub>] = P(I<sub>k</sub> = 1) = 1/3</code>.</li>
        <li>Dù hai ghế kề nhau <code>I<sub>1</sub></code> và <code>I<sub>2</sub></code> phụ thuộc chặt vào nhau (không thể cùng bằng <code>1</code>!), tính tuyến tính của kỳ vọng vẫn cộng thẳng <code>E[X] = 9 × (1/3) = 3</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trên vòng tròn <code>n</code> số phân biệt bất kỳ (<code>n ≥ 3</code>), kỳ vọng số Đỉnh núi luôn bằng ${frac('n', '3')}; tại <code>n = 9</code> đáp số bằng <code>3</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên hai mẫu nhỏ: với <code>n = 3</code> thẻ <code>{1, 2, 3}</code> xếp vòng tròn thì luôn có đúng <code>1 = 3/3</code> đỉnh núi (thẻ <code>3</code>); với <code>n = 4</code> thẻ <code>{1, 2, 3, 4}</code> xếp vòng tròn (cố định thẻ <code>4</code>, còn <code>3! = 6</code> cách xếp <code>{1, 2, 3}</code>: <code>2</code> cách đặt <code>3</code> đối diện <code>4</code> cho <code>2</code> đỉnh núi, <code>4</code> cách đặt <code>3</code> sát cạnh <code>4</code> chỉ cho <code>1</code> đỉnh núi) ⇒ kỳ vọng <code>(2 × 2 + 4 × 1) ÷ 6 = 8/6 = 4/3 = n/3</code> khớp 100%! Vậy kỳ vọng số Đỉnh núi trên vòng tròn <code>9</code> số bằng <b>3</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đổi hệ quy chiếu — Gắn biến chỉ thị lên từng Giá trị con số <code>v ∈ {1, 2, ..., 9}</code> thay vì gắn lên ghế):</b> Ở Cách 1 ta hỏi "Xác suất chiếc ghế <code>k</code> là Đỉnh núi bằng bao nhiêu?". Bây giờ để kiểm chứng độc lập, ta hỏi câu hỏi ngược lại: <i>"Xác suất bản thân tấm thẻ mang con số <code>v</code> trở thành Đỉnh núi bằng bao nhiêu?"</i>. Khi thẻ <code>v</code> đã đặt xuống vòng tròn, còn lại <code>8</code> thẻ khác nên có tất cả ${binom('8', '2')} = ${frac('8 × 7', '2')} = <code>28</code> cặp hàng xóm đồng khả năng đứng kẹp hai bên thẻ <code>v</code>:</p>
      <ul>
        <li>Thẻ <code>v = 1</code> và <code>v = 2</code>: chỉ có <code>0</code> hoặc <code>1</code> số nhỏ hơn nó nên không bao giờ lớn hơn cả hai hàng xóm ⇒ xác suất bằng <code>0</code>.</li>
        <li>Với mỗi thẻ <code>v ∈ {3, 4, 5, 6, 7, 8, 9}</code>: tập các số nhỏ hơn <code>v</code> là <code>{1, 2, ..., v − 1}</code> có <code>v − 1</code> số. Để <code>v</code> là Đỉnh núi, cả <code>2</code> hàng xóm hai bên đều phải lấy từ <code>v − 1</code> số này ⇒ có ${binom('v − 1', '2')} cặp thuận lợi trên <code>28</code> cặp!</li>
      </ul>
      <p><b>Bước 2 (Cộng tổng dãy số tam giác bằng Đẳng thức Gậy Khúc Côn Cầu Hockey-Stick):</b> Cộng kỳ vọng của tất cả <code>9</code> con số từ <code>v = 3</code> đến <code>v = 9</code>:</p>
      <div class="math-block">E[X] = ${frac(binom('2', '2') + ' + ' + binom('3', '2') + ' + ··· + ' + binom('8', '2'), binom('8', '2'))} = ${frac('1 + 3 + 6 + 10 + 15 + 21 + 28', '28')} = ${frac(binom('9', '3'), binom('8', '2'))} = ${frac('84', '28')} = 3</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra tổng tử số: <code>1 + 3 = 4; + 6 = 10; + 10 = 20; + 15 = 35; + 21 = 56; + 28 = 84</code> (khớp đúng ${binom('9', '3')} = <code>(9 × 8 × 7) ÷ 6 = 84</code>!), chia cho <code>28</code> ra chính xác <code>3</code>. Hai phép phân tích xác suất khác hẳn nhau cùng hội tụ tại <b>3</b> Đỉnh núi.</p>
    `
  });

  /* [312-4] L8 • CĐ 13 — Đề 4 (Thử Thách Khó Hơn): Bài Toán Sưu Tập Đủ Bộ 6 Huy Hiệu (Coupon Collector — CMIMC & AIME) */
  upgradeDetailedV26('312-4', {
    finalAnswerHtml: `Đáp số chính thức: Trung bình cần mở <b>14.7</b> hộp quà (hay phân số <b>147/10</b>) để sưu tập đủ <code>6</code> mẫu huy hiệu. Chia làm <code>6</code> chặng săn mẫu mới có xác suất thành công <code>6/6, 5/6, ..., 1/6</code>, tổng kỳ vọng là <code>6 × (1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6) = 14.7</code>.`,
    answerCalcHtml: `Cộng thời gian chờ trung bình <code>6/(7 − k)</code> của <code>6</code> chặng: <code>E[T] = 6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1 = 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7</code>.`,
    answerVerifyHtml: `Quy đồng mẫu số chung <code>60</code> trên tổng điều hòa <code>6 × H<sub>6</sub></code>: <code>6 × (60 + 30 + 20 + 15 + 12 + 10) ÷ 60 = 147 ÷ 10 = 14.7</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chia nhỏ hành trình sưu tập thành <code>6</code> chặng nối tiếp nhau theo số mẫu đã sở hữu):</b> Đây là bài toán <b>Người sưu tập phiếu thưởng (Coupon Collector's Problem)</b> nổi tiếng bậc nhất trong Xác suất Tổ hợp &amp; Khoa học Máy tính. Thay vì đếm trực tiếp chuỗi mở hộp dài vô tận, ta chia hành trình thành <code>6</code> chặng săn từng mẫu huy hiệu mới:</p>
      <ul>
        <li><b>Chặng 1 (<code>T<sub>1</sub></code>):</b> Số hộp mở để có mẫu đầu tiên (từ <code>0</code> mẫu lên <code>1</code> mẫu).</li>
        <li><b>Chặng 2 (<code>T<sub>2</sub></code>):</b> Số hộp phải mở <i>thêm</i> kể từ lúc đã có <code>1</code> mẫu cho tới ngay khi mở trúng mẫu khác biệt thứ <code>2</code>.</li>
        <li><b>Tổng quát Chặng <code>k</code> (<code>T<sub>k</sub></code>, với <code>k = 1..6</code>):</b> Số hộp phải mở thêm kể từ lúc đã có <code>k − 1</code> mẫu cho tới khi mở trúng mẫu mới thứ <code>k</code>.</li>
        <li>Tổng số hộp cần mở để gom đủ cả <code>6</code> mẫu là <code>T = T<sub>1</sub> + T<sub>2</sub> + T<sub>3</sub> + T<sub>4</sub> + T<sub>5</sub> + T<sub>6</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng thời gian sưu tập <code>T</code> bằng tổng thời gian chờ của <code>6</code> chặng hình học nối tiếp nhau <code>T<sub>1</sub> + T<sub>2</sub> + ··· + T<sub>6</sub></code>.</p>
      <p><b>Bước 2 (Xác định xác suất bốc trúng mẫu mới <code>p<sub>k</sub></code> và kỳ vọng <code>E[T<sub>k</sub>] = 1/p<sub>k</sub></code> ở từng chặng):</b> Ở chặng thứ <code>k</code>, học sinh đã nắm trong tay <code>k − 1</code> mẫu cũ, nên trong bộ <code>6</code> mẫu huy hiệu vẫn còn đúng <code>6 − (k − 1) = 7 − k</code> mẫu mới chưa có. Vì mỗi hộp độc lập chứa đều <code>1</code> trong <code>6</code> mẫu, xác suất mở trúng một mẫu mới ở mỗi lần thử của chặng <code>k</code> là <code>p<sub>k</sub> = </code>${frac('7 − k', '6')}, kéo theo số hộp trung bình cần mở ở chặng <code>k</code> là nghịch đảo xác suất <code>E[T<sub>k</sub>] = </code>${frac('1', 'p<sub>k</sub>')} = ${frac('6', '7 − k')}:</p>
      <div class="math-block">E[T] = ∑ E[T<sub>k</sub>] = ${frac('6', '6')} + ${frac('6', '5')} + ${frac('6', '4')} + ${frac('6', '3')} + ${frac('6', '2')} + ${frac('6', '1')} = 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7 &nbsp;(${frac('147', '10')})</div>
      <p>✅ <b>Chốt Bước 2:</b> Áp dụng tính tuyến tính của kỳ vọng qua <code>6</code> chặng cho kết quả chính xác <code>E[T] = 14.7</code> hộp (hay ${frac('147', '10')}).</p>
      <p><b>Bước 3 (Phân tích từng con số qua cả <code>6</code> chặng để hiểu sâu hiện tượng "mảnh ghép cuối đắt đỏ"):</b></p>
      <ul>
        <li><b>Chặng 1 (<code>0 → 1</code> mẫu, <code>p<sub>1</sub> = 6/6 = 1</code>):</b> Hộp đầu tiên mở ra chắc chắn 100% là mẫu mới ⇒ tốn đúng <code>1</code> hộp.</li>
        <li><b>Chặng 2 (<code>1 → 2</code> mẫu, <code>p<sub>2</sub> = 5/6</code>):</b> Còn <code>5</code> mẫu mới ⇒ trung bình tốn <code>6 ÷ 5 = 1.2</code> hộp.</li>
        <li><b>Chặng 3 (<code>2 → 3</code> mẫu, <code>p<sub>3</sub> = 4/6</code>):</b> Còn <code>4</code> mẫu mới ⇒ trung bình tốn <code>6 ÷ 4 = 1.5</code> hộp.</li>
        <li><b>Chặng 4 (<code>3 → 4</code> mẫu, <code>p<sub>4</sub> = 3/6 = 1/2</code>):</b> Một nửa là cũ, một nửa là mới ⇒ trung bình tốn <code>6 ÷ 3 = 2</code> hộp.</li>
        <li><b>Chặng 5 (<code>4 → 5</code> mẫu, <code>p<sub>5</sub> = 2/6 = 1/3</code>):</b> Chỉ còn <code>2</code> mẫu mới ⇒ trung bình tốn <code>6 ÷ 2 = 3</code> hộp.</li>
        <li><b>Chặng 6 (<code>5 → 6</code> mẫu, <code>p<sub>6</sub> = 1/6</code>):</b> Chỉ còn duy nhất <code>1</code> mẫu hiếm cuối cùng chưa sưu tập được ⇒ trung bình phải mở tới <code>6 ÷ 1 = 6</code> hộp (chiếm hơn <code>40%</code> tổng công sức cả bộ!).</li>
        <li>Cộng dồn cẩn thận: <code>1 + 1.2 = 2.2</code>; <code>2.2 + 1.5 = 3.7</code>; <code>3.7 + 2 = 5.7</code>; <code>5.7 + 3 = 8.7</code>; <code>8.7 + 6 = 14.7</code> hộp.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng kỳ vọng <code>6</code> chặng là <code>14.7</code> hộp (phân số tối giản <code>147/10</code> vì <code>ƯCLN(147, 10) = 1</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử công thức tổng quát <code>n × (1 + 1/2 + ··· + 1/n)</code> với <code>n = 1</code> (cho <code>1</code> hộp, hiển nhiên!) và <code>n = 2</code> mẫu (chặng đầu <code>1</code> hộp + chặng sau <code>2</code> hộp = <code>3</code> hộp: kiểm tra chuỗi <code>2 × (1/2) + 3 × (1/4) + 4 × (1/8) + ··· = 1 + 2 = 3</code> khớp 100%!). Vậy trung bình học sinh cần mở <b>14.7</b> hộp quà.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Kỳ vọng phân phối hình học <code>E = 1/p</code> bằng Phương trình Tự quy chiếu):</b> Trong bài làm tự luận Olympiad, học sinh không nên chỉ áp dụng thuộc lòng công thức <code>E = 1/p</code> mà có thể chứng minh nó cực đẹp chỉ trong 3 dòng đại số! Xét một chặng có xác suất mở trúng mẫu mới ở mỗi hộp là <code>p</code> (<code>0 &lt; p ≤ 1</code>) và xác suất mở trượt (trùng mẫu cũ) là <code>1 − p</code>. Gọi <code>E</code> là số hộp kỳ vọng cần mở ở chặng này (chuỗi cấp số nhân <code>∑ m(1 − p)<sup>m − 1</sup>p</code> hội tụ hữu hạn vì <code>0 ≤ 1 − p &lt; 1</code>). Xét ngay kết quả của <b>hộp mở đầu tiên</b> (chắc chắn đã tốn <code>1</code> hộp):</p>
      <ul>
        <li>Với xác suất <code>p</code>: mở trúng mẫu mới ngay hộp đầu ⇒ số hộp cần mở thêm là <code>0</code>.</li>
        <li>Với xác suất <code>1 − p</code>: mở phải mẫu cũ ⇒ do các hộp độc lập không có bộ nhớ, tình trạng quay về y hệt lúc đầu chặng, nên trung bình cần mở thêm đúng <code>E</code> hộp nữa!</li>
      </ul>
      <div class="math-block">E = 1 + p × 0 + (1 − p) × E &nbsp;⇔&nbsp; p × E = 1 &nbsp;⇔&nbsp; E = ${frac('1', 'p')}; &nbsp;&nbsp; E[T] = 6 × (${frac('60 + 30 + 20 + 15 + 12 + 10', '60')}) = ${frac('147', '10')}</div>
      <p><b>Bước 2 (Kiểm chứng phép cộng bằng quy đồng số nguyên mẫu <code>60</code> qua Số điều hòa <code>H<sub>6</sub></code>):</b> Đặt nhân tử chung <code>6</code> ra ngoài được <code>E[T] = 6 × (1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6)</code>. Chọn mẫu chung <code>BCNN(1, 2, 3, 4, 5, 6) = 60</code>: tử số là <code>60 + 30 + 20 + 15 + 12 + 10 = 147</code>, nhân <code>6 ÷ 60 = 1/10</code> ra đúng ${frac('147', '10')}.</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>147 = 3 × 7<sup>2</sup></code> không chia hết cho <code>2</code> và <code>5</code> nên ${frac('147', '10')} tối giản tuyệt đối, đổi ra thập phân là <b>14.7</b> hộp, khớp 100% với Cách 1.</p>
    `
  });

  /* [309-1] L8 • CĐ 14 — Vòng Tròn Hiệp Sĩ & Kẻ Nói Dối */
  upgradeDetailedV26('309-1', {
    finalAnswerHtml: `Đáp số chính thức: Trên vòng tròn <code>5</code> người có chính xác <b>2 Hiệp sĩ</b>. Từ câu nói của từng người suy ra hai luật bất biến: không có hai Hiệp sĩ đứng cạnh nhau (nên số Hiệp sĩ <code>k ≤ 2</code>) và không có ba Kẻ nói dối liên tiếp (nên <code>k ≥ 2</code>), khóa cứng <code>k = 2</code>.`,
    answerCalcHtml: `Cấm cặp <code>(T – T)</code> trên vòng <code>5</code> chỗ ép <code>k ≤ ⌊5/2⌋ = 2</code>; cấm bộ ba <code>(F – F – F)</code> ép <code>k ≥ ⌈5/3⌉ = 2</code> ⇒ <code>k = 2</code>.`,
    answerVerifyHtml: `Kiểm tra trực tiếp vòng tròn duy nhất <code>T – F – T – F – F</code> (nối đầu cuối): hai người <code>T</code> đều đứng giữa hai người <code>F</code> (nói thật), ba người <code>F</code> đều kề một người <code>T</code> (nói sai).`,
    solutionHtml: `
      <p><b>Bước 1 (Dịch câu phát biểu của cư dân sang <code>2</code> Quy luật Cấm cục bộ trên vòng tròn):</b> Ký hiệu Hiệp sĩ (luôn nói thật) là <code>T</code> và Kẻ nói dối (luôn nói sai) là <code>F</code>. Mọi cư dân trên vòng tròn đều phát biểu cùng một mệnh đề <code>P</code>: <i>"Cả hai người đứng sát hai bên tôi đều là <code>F</code>"</i>. Ta xét giá trị chân lý của <code>P</code> ở cả hai vai:</p>
      <ul>
        <li><b>Luật Cấm 1 — Không bao giờ có hai chữ <code>T</code> đứng sát nhau (cấm <code>T – T</code>):</b> Giả sử một người là Hiệp sĩ (<code>T</code>). Vì anh ta nói thật nên mệnh đề <code>P</code> phải ĐÚNG, tức cả người bên trái lẫn người bên phải của anh ta đều bắt buộc là <code>F</code> (tạo cụm <code>F – T – F</code>). Vậy hai chữ <code>T</code> không bao giờ kề nhau!</li>
        <li><b>Luật Cấm 2 — Không bao giờ có ba chữ <code>F</code> đứng liên tiếp (cấm <code>F – F – F</code>):</b> Giả sử một người là Kẻ nói dối (<code>F</code>). Vì anh ta luôn nói sai nên mệnh đề <code>P</code> phải SAI — nghĩa là <b>ít nhất một trong hai người đứng cạnh anh ta phải là <code>T</code></b>! (Nếu tồn tại cụm <code>F – F – F</code> thì người <code>F</code> đứng giữa lại có cả hai hàng xóm là <code>F</code>, hóa ra anh ta nói thật — mâu thuẫn!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Một cấu hình vòng tròn hợp lệ khi và chỉ khi nó đồng thời không chứa cặp <code>(T – T)</code> và không chứa bộ ba <code>(F – F – F)</code>.</p>
      <p><b>Bước 2 (Thiết lập bất đẳng thức kẹp hai đầu cho số lượng Hiệp sĩ <code>k</code> trên vòng tròn <code>5</code> chỗ):</b> Gọi <code>k</code> là tổng số Hiệp sĩ (<code>T</code>) trên vòng tròn <code>5</code> người (suy ra có <code>5 − k</code> chữ <code>F</code>):</p>
      <div class="math-block">Cấm (T – T) trên vòng 5 đỉnh &nbsp;⇒&nbsp; k ≤ 2; &nbsp;&nbsp;&nbsp; Cấm (F – F – F) trên vòng 5 đỉnh &nbsp;⇒&nbsp; k ≥ 2 &nbsp;&nbsp;⇒&nbsp;&nbsp; k = 2</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai điều kiện cấm ép chặt số Hiệp sĩ từ cả hai phía vào giá trị duy nhất <code>k = 2</code>.</p>
      <p><b>Bước 3 (Chứng minh cặn kẽ từng chiều bất đẳng thức không bỏ sót trường hợp nào):</b></p>
      <ul>
        <li><b>Chứng minh <code>k ≤ 2</code> (loại <code>k = 3, 4, 5</code>):</b> Giả sử trên vòng tròn <code>5</code> người có từ <code>3</code> chữ <code>T</code> trở lên (<code>k ≥ 3</code>). Trên một vòng tròn khép kín, muốn ngăn cách <code>k</code> chữ <code>T</code> không chạm nhau thì giữa mỗi cặp <code>T</code> liên tiếp phải có ít nhất <code>1</code> vách ngăn chữ <code>F</code> (tức cần ít nhất <code>k</code> chữ <code>F</code>, suy ra <code>5 − k ≥ k ⇔ 2k ≤ 5 ⇔ k ≤ 2</code>!). Với <code>k ≥ 3</code> thì chỉ còn <code>≤ 2</code> chữ <code>F</code>, chắc chắn có hai chữ <code>T</code> đứng sát nhau, vi phạm Luật Cấm 1!</li>
        <li><b>Chứng minh <code>k ≥ 2</code> (loại <code>k = 0</code> và <code>k = 1</code>):</b>
          <br/>– Nếu <code>k = 0</code>: cả <code>5</code> người đều là <code>F – F – F – F – F</code>, xuất hiện đầy các bộ ba <code>F – F – F</code> ⇒ vi phạm Luật Cấm 2!
          <br/>– Nếu <code>k = 1</code>: chỉ có <code>1</code> chữ <code>T</code> duy nhất, nên <code>4</code> người còn lại nối liền nhau thành một dải <code>F – F – F – F</code> (chứa hai bộ ba <code>F – F – F</code>!) ⇒ vi phạm Luật Cấm 2!</li>
        <li>Giao hai kết quả <code>k ≤ 2</code> và <code>k ≥ 2</code> khẳng định <code>k = 2</code> là nghiệm duy nhất.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số Hiệp sĩ bắt buộc bằng <code>2</code> (và số Kẻ nói dối bằng <code>3</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Xếp tường minh <code>5</code> người quanh bàn tròn theo thứ tự <code>(#1: T) – (#2: F) – (#3: T) – (#4: F) – (#5: F)</code> (với <code>#5</code> ngồi cạnh <code>#1</code>): <code>#1(T)</code> kề <code>(#5=F, #2=F)</code> nói đúng ✓; <code>#3(T)</code> kề <code>(#2=F, #4=F)</code> nói đúng ✓; <code>#2(F)</code> kề <code>#1=T</code> nói sai ✓; <code>#4(F)</code> kề <code>#3=T</code> nói sai ✓; <code>#5(F)</code> kề <code>#1=T</code> nói sai ✓ (khớp 100%!). Vậy có chính xác <b>2</b> Hiệp sĩ.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Phân hoạch Khối gạch <code>(TF)</code> và <code>(TFF)</code> — Giải tổng quát cho vòng tròn <code>N</code> người bất kỳ!):</b> Từ hai quy luật gốc ở Cách 1 (vòng tròn phải có ít nhất một chữ <code>T</code>, không có hai chữ <code>T</code> liền nhau, và không có ba chữ <code>F</code> liền nhau), nếu ta cắt vòng tròn tại phía trước mỗi chữ <code>T</code> theo chiều kim đồng hồ thì giữa hai chữ <code>T</code> liên tiếp chỉ có thể chứa <b>đúng <code>1</code> chữ <code>F</code></b> hoặc <b>đúng <code>2</code> chữ <code>F</code></b>! Nghĩa là mọi vòng tròn hợp lệ đều được ghép khít bởi hai loại khối chuẩn:</p>
      <ul>
        <li><b>Khối loại 1 — <code>(TF)</code>:</b> Dài <code>2</code> người, chứa đúng <code>1</code> Hiệp sĩ.</li>
        <li><b>Khối loại 2 — <code>(TFF)</code>:</b> Dài <code>3</code> người, cũng chứa đúng <code>1</code> Hiệp sĩ!</li>
      </ul>
      <p><b>Bước 2 (Giải phương trình Diophantine tuyến tính <code>2a + 3b = 5</code> để tìm tổng số khối <code>a + b</code>):</b> Gọi <code>a ≥ 0</code> là số khối <code>(TF)</code> và <code>b ≥ 0</code> là số khối <code>(TFF)</code> ghép thành vòng tròn <code>5</code> người. Tổng độ dài các khối phải bằng <code>5</code> và tổng số Hiệp sĩ chính là tổng số khối <code>k = a + b</code>:</p>
      <div class="math-block">2a + 3b = 5 &nbsp;(a, b ∈ ℕ) &nbsp;⇒&nbsp; Duy nhất nghiệm (a, b) = (1, 1) &nbsp;⇒&nbsp; Số Hiệp sĩ k = a + b = 1 + 1 = 2</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử toàn bộ giá trị tự nhiên của <code>b</code>: nếu <code>b = 0 ⇒ 2a = 5</code> (vô nghiệm nguyên); nếu <code>b = 1 ⇒ 2a = 2 ⇒ a = 1</code> (nhận!); nếu <code>b ≥ 2 ⇒ 3b ≥ 6 &gt; 5</code> (loại). Ghép <code>1</code> viên gạch <code>TF</code> với <code>1</code> viên gạch <code>TFF</code> tạo ra đúng vòng tròn duy nhất <code>TF – TFF</code> có <b>2</b> Hiệp sĩ (mở rộng: với vòng <code>N = 6</code> người phương trình <code>2a + 3b = 6</code> mới có hai nghiệm <code>(3, 0) → 3</code> Hiệp sĩ hoặc <code>(0, 2) → 2</code> Hiệp sĩ!).</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phương pháp Lan truyền ràng buộc SAT — Gán vị trí <code>#1 = T</code> và suy diễn từng ghế trên vòng <code>5</code> người):</b> Trong Khoa học Máy tính (bộ giải logic mệnh đề SAT Solver), ta chứng minh tính duy nhất bằng cây suy diễn trực tiếp trên <code>5</code> ghế <code>#1, #2, #3, #4, #5</code> xếp vòng tròn:</p>
      <ul>
        <li>Trước tiên, không thể cả <code>5</code> ghế đều là <code>F</code> (bởi nếu tất cả là <code>F</code> thì người <code>#1</code> có hai hàng xóm <code>#5 = F, #2 = F</code> nên nói đúng sự thật, vô lý!).</li>
        <li>Do đó vòng tròn bắt buộc có ít nhất <code>1</code> Hiệp sĩ. Nhờ tính đối xứng xoay vòng của bàn tròn, ta đánh số ghế của Hiệp sĩ đó là <b><code>#1 = T</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Khóa cứng hai hàng xóm của <code>#1</code> và xét cặp ghế còn lại <code>(#3, #4)</code>):</b> Vì <code>#1 = T</code> nói thật rằng cả hai người cạnh anh ta đều là Kẻ nói dối, hai ghế kề <code>#1</code> bị ép ngay lập tức là <b><code>#2 = F</code></b> và <b><code>#5 = F</code></b>! Lúc này sơ đồ vòng tròn là <code>T – F – [#3] – [#4] – F</code>, chỉ còn <code>4</code> tổ hợp cho cặp <code>(#3, #4)</code>:</p>
      <div class="math-block">(#3, #4) = (T, T) [Loại: T kề T]; &nbsp; (F, F) [Loại: #3 có 2 bên là F]; &nbsp; (T, F) và (F, T) [Nhận: đều có đúng 2 chữ T!]</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra <code>4</code> nhánh của cặp <code>(#3, #4)</code>: nhánh <code>(T, T)</code> làm <code>#3 = T</code> đứng cạnh <code>#4 = T</code> (sai); nhánh <code>(F, F)</code> biến 4 ghế <code>#2, #3, #4, #5</code> thành <code>F – F – F – F</code> khiến <code>#3 = F</code> lại nói thật (sai); chỉ còn hai nhánh đối xứng gương <code>(T, F)</code> (cho <code>T – F – T – F – F</code>) và <code>(F, T)</code> (cho <code>T – F – F – T – F</code>) hoàn toàn hợp lệ, và cả hai đều chứa chính xác <b>2</b> Hiệp sĩ!</p>
    `
  });

  /* [309-2] L8 • CĐ 14 — Đề 2 (BIMC & CEMC Waterloo Beaver): 100 Tấm Thẻ Tự Quy Chiếu Xung Đột Đôi Một */
  upgradeDetailedV26('309-2', {
    finalAnswerHtml: `Đáp số chính thức: Tấm thẻ duy nhất in mệnh đề ĐÚNG mang số <b>99</b>. Vì các tấm thẻ khẳng định số thẻ sai là những số đôi một khác nhau nên có tối đa <code>1</code> thẻ đúng; loại khả năng <code>0</code> thẻ đúng (mâu thuẫn ở thẻ số <code>100</code>), suy ra có <code>1</code> thẻ đúng và <code>99</code> thẻ sai.`,
    answerCalcHtml: `Các mệnh đề đôi một xung khắc nên số thẻ đúng <code>t ∈ {0, 1}</code>; loại <code>t = 0</code> (mâu thuẫn ở thẻ <code>100</code>), suy ra <code>t = 1 ⇒ F = 100 − 1 = 99</code> (thẻ <b>99</b>).`,
    answerVerifyHtml: `Kiểm tra trạng thái thẻ <code>#99</code> đúng và <code>99</code> thẻ còn lại (<code>#1..#98</code> và <code>#100</code>) sai: tổng số thẻ sai thực tế đúng bằng <code>99</code>, khớp 100% nội dung thẻ <b>99</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh tính xung khắc đôi một — Trên bàn có tối đa <code>1</code> tấm thẻ ĐÚNG):</b> Đây là bài toán <b>Logic Tự quy chiếu (Self-Referential Logic)</b> kinh điển của BIMC và CEMC Waterloo. Dù các tấm thẻ in gì đi chăng nữa, sau khi xác định xong chân lý của cả <code>100</code> tấm thẻ trên bàn, tổng số lượng tấm thẻ in mệnh đề SAI thực tế là một <b>hằng số tự nhiên duy nhất <code>F</code></b> (với <code>0 ≤ F ≤ 100</code>):</p>
      <ul>
        <li>Tấm thẻ mang số <code>k</code> tuyên bố: <i>"Có ĐÚNG <code>k</code> tấm thẻ in mệnh đề SAI"</i> — dịch sang toán học là phương trình <b><code>F = k</code></b>.</li>
        <li>Xét hai tấm thẻ bất kỳ khác nhau mang số <code>k<sub>1</sub></code> và <code>k<sub>2</sub></code> (<code>k<sub>1</sub> ≠ k<sub>2</sub></code>): không thể nào vừa có <code>F = k<sub>1</sub></code> lại vừa có <code>F = k<sub>2</sub></code>!</li>
        <li>Nghĩa là trong <code>100</code> mệnh đề trên <code>100</code> tấm thẻ, <b>không bao giờ có hai tấm thẻ cùng ĐÚNG một lúc</b>! Gọi <code>T</code> là số tấm thẻ ĐÚNG trên bàn, ta suy ra ngay <code>T ∈ {0, 1}</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Nhờ từ khóa "ĐÚNG <code>k</code>", các tấm thẻ đôi một xung khắc nên số thẻ ĐÚNG chỉ có thể bằng <code>T = 0</code> hoặc <code>T = 1</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình bảo toàn <code>T + F = 100</code> và loại trừ nghịch lý tại <code>T = 0</code>):</b> Vì mỗi tấm thẻ trong <code>100</code> tấm thẻ chỉ mang một trong hai giá trị chân lý ĐÚNG hoặc SAI, ta luôn có <code>T + F = 100 ⇔ F = 100 − T</code>:</p>
      <div class="math-block">T ∈ {0, 1} &nbsp;và&nbsp; F = 100 − T: &nbsp; (1) T = 0 ⇒ F = 100 ⇒ Thẻ #100 hóa ĐÚNG (Vô lý!); &nbsp; (2) T = 1 ⇒ F = 99 ⇒ Thẻ #99 ĐÚNG!</div>
      <p>✅ <b>Chốt Bước 2:</b> Phép kiểm tra hai giá trị của <code>T</code> loại bỏ hoàn toàn <code>T = 0</code> và chỉ định duy nhất nghiệm <code>T = 1, F = 99</code>.</p>
      <p><b>Bước 3 (Phân tích cặn kẽ từng trường hợp để thấy sự chặt chẽ tuyệt đối của Logic Toán học):</b></p>
      <ul>
        <li><b>Khảo sát Trường hợp 1 (Giả sử <code>T = 0</code> — Không có tấm thẻ nào ĐÚNG):</b> Nếu <code>T = 0</code> thì toàn bộ <code>100</code> tấm thẻ trên bàn đều là mệnh đề SAI, tức số lượng thẻ sai thực tế bằng <code>F = 100 − 0 = 100</code>. Thế nhưng hãy cầm <b>tấm thẻ mang số <code>100</code></b> lên đọc: nó ghi <i>"Trong 100 tấm thẻ trên bàn này, có ĐÚNG 100 tấm thẻ in mệnh đề SAI"</i>! Khi <code>F = 100</code>, câu in trên thẻ số <code>100</code> hoàn toàn ĐÚNG sự thật, kéo theo <code>T ≥ 1</code> — mâu thuẫn trực diện với giả sử <code>T = 0</code>!</li>
        <li><b>Khảo sát Trường hợp 2 (<code>T = 1</code> — Có đúng <code>1</code> tấm thẻ ĐÚNG):</b> Khi <code>T = 1</code>, số tấm thẻ in mệnh đề SAI thực tế trên bàn bắt buộc bằng <code>F = 100 − 1 = 99</code>. Đối chiếu cả <code>100</code> tấm thẻ từ <code>k = 1</code> đến <code>k = 100</code> với thực tế <code>F = 99</code>: duy nhất tấm thẻ mang số <b><code>k = 99</code></b> nói đúng sự thật <code>F = 99</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tấm thẻ duy nhất in mệnh đề ĐÚNG trên bàn là tấm thẻ số <code>99</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng tính tự nhất quán (không phát sinh nghịch lý Russell/Liar Paradox) của nghiệm <code>k = 99</code>: cho thẻ <code>#99</code> mang nhãn ĐÚNG (<code>1</code> thẻ đúng) và cho <code>99</code> thẻ còn lại (<code>#1, #2, ..., #98</code> và <code>#100</code>) mang nhãn SAI (<code>99</code> thẻ sai). Lúc đó thực tế có <code>99</code> thẻ sai nên thẻ <code>#99</code> thực sự ĐÚNG, còn mọi thẻ <code>k ≠ 99</code> nói có <code>k</code> thẻ sai đều thực sự SAI — khép kín 100%! Vậy đáp số là thẻ số <b>99</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Quy nạp từ mô hình thu nhỏ <code>N = 3</code> tấm thẻ và Bảng đối chiếu trực tiếp):</b> Khi gặp bài toán <code>100</code> tấm thẻ tự quy chiếu trong phòng thi, cách kiểm tra nhanh và chắc nhất là thu nhỏ cỡ bàn về <code>N = 3</code> tấm thẻ (ghi <i>"Có ĐÚNG <code>k</code> thẻ sai"</i> với <code>k = 1, 2, 3</code>) và thử từng giá trị của số thẻ sai thực tế <code>F ∈ {0, 1, 2, 3}</code>:</p>
      <ul>
        <li>Nếu <code>F = 0</code>: không có thẻ nào mang số <code>0</code> nên cả <code>3</code> thẻ <code>#1, #2, #3</code> đều sai ⇒ sinh ra <code>3</code> thẻ sai ≠ <code>0</code> (loại!).</li>
        <li>Nếu <code>F = 1</code>: thẻ <code>#1</code> đúng, hai thẻ <code>#2, #3</code> sai ⇒ sinh ra <code>2</code> thẻ sai ≠ <code>1</code> (loại!).</li>
        <li>Nếu <code>F = 2</code>: thẻ <code>#2</code> đúng, hai thẻ <code>#1, #3</code> sai ⇒ sinh ra đúng <code>2</code> thẻ sai = <code>2</code> (<b>Khớp hoàn hảo!</b>).</li>
        <li>Nếu <code>F = 3</code>: thẻ <code>#3</code> đúng, hai thẻ <code>#1, #2</code> sai ⇒ chỉ sinh ra <code>2</code> thẻ sai ≠ <code>3</code> (loại!).</li>
      </ul>
      <p><b>Bước 2 (Tổng quát hóa cho <code>N</code> thẻ và phân biệt với biến thể kinh điển "ÍT NHẤT <code>k</code> thẻ sai"):</b> Với <code>N</code> thẻ đánh số <code>1..N</code>, hàm số "số thẻ sai sinh ra khi giả định <code>F</code>" bằng <code>N</code> (nếu <code>F = 0</code>) và bằng <code>N − 1</code> (với mọi <code>1 ≤ F ≤ N</code>); điểm bất động duy nhất là <code>F = N − 1</code>!</p>
      <div class="math-block">"ĐÚNG k thẻ sai" (N = 100): F = N − 1 = 99 (Thẻ #99 đúng); &nbsp;&nbsp; Đối chiếu "ÍT NHẤT k thẻ sai": 100 − F = F ⇒ F = 50 (Thẻ #1..#50 đúng!)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sự đối sánh giữa hai bài toán ("ĐÚNG <code>k</code>" chỉ có <code>1</code> thẻ đúng là thẻ <code>#(N − 1) = 99</code>, còn "ÍT NHẤT <code>k</code>" có tới <code>N/2 = 50</code> thẻ đúng từ <code>#1</code> đến <code>#50</code>) giúp học sinh miễn nhiễm mọi bẫy biến tướng đề thi và khẳng định chắc chắn đáp số là thẻ số <b>99</b>.</p>
    `
  });

  /* [309-3] L8 • CĐ 14 — Đề 3 (BmMT UC Berkeley 2024–2025 & AMC 10): Hàng Dài 2025 Đại Biểu Nhìn Về Bên Trái */
  upgradeDetailedV26('309-3', {
    finalAnswerHtml: `Đáp số chính thức: Trong <code>2025</code> đại biểu có chính xác <b>1012 Hiệp sĩ</b>. Dù người <code>#1</code> là Hiệp sĩ hay Kẻ nói dối, hai người đầu tiên luôn cân bằng <code>1</code> Hiệp sĩ và <code>1</code> Kẻ nói dối, kéo theo mọi cặp tiếp theo lặp lại <code>(F, T)</code> nên <code>2024</code> người đầu có <code>1012</code> Hiệp sĩ, riêng <code>#2025</code> là <code>F</code>.`,
    answerCalcHtml: `Sau mỗi chẵn <code>2m</code> người đầu luôn có đúng <code>m</code> Hiệp sĩ và <code>m</code> Kẻ nói dối; với <code>2024 = 2 × 1012</code> có <code>1012</code> Hiệp sĩ, người <code>#2025</code> là <code>F</code> ⇒ tổng <b>1012</b>.`,
    answerVerifyHtml: `Thử trên hàng lẻ <code>5 = 2 × 2 + 1</code> người: nếu <code>#1 = F</code> ra dãy <code>F, T, F, T, F</code> (<code>2</code> Hiệp sĩ); nếu <code>#1 = T</code> ra dãy <code>T, F, F, T, F</code> (cũng đúng <code>2</code> Hiệp sĩ!).`,
    solutionHtml: `
      <p><b>Bước 1 (Khảo sát đầy đủ cả <code>2</code> trường hợp của người <code>#1</code> trên <code>4</code> vị trí đầu để phát hiện điểm hội tụ):</b> Gọi Hiệp sĩ là <code>T</code> và Kẻ nói dối là <code>F</code>. Mỗi người thứ <code>i</code> (<code>2 ≤ i ≤ 2025</code>) nhìn tất cả <code>i − 1</code> người đứng bên trái mình và nói: <i>"Bên trái tôi có <code>Số F &gt; Số T</code>"</i>. Như vậy người thứ <code>i</code> là <code>T</code> nếu thực tế bên trái họ có <code>Số F &gt; Số T</code>, và là <code>F</code> nếu bên trái họ có <code>Số F ≤ Số T</code>. Vì người <code>#1</code> im lặng không nói gì, rất nhiều bạn tưởng bài toán thiếu dữ kiện! Hãy thử cả <code>2</code> khả năng của <code>#1</code>:</p>
      <ul>
        <li><b>Khả năng A (Giả sử <code>#1 = F</code>):</b>
          <br/>– Xét <code>#2</code>: bên trái chỉ có <code>#1</code> gồm <code>(1F, 0T)</code>. Vì <code>1 &gt; 0</code> là ĐÚNG nên <b><code>#2 = T</code></b> ⇒ tổng kết <code>2</code> người đầu có <b><code>(1F, 1T)</code></b>!
          <br/>– Xét <code>#3</code>: bên trái có <code>(1F, 1T)</code>. Vì <code>1 &gt; 1</code> là SAI nên <b><code>#3 = F</code></b> ⇒ <code>3</code> người đầu có <code>(2F, 1T)</code>.
          <br/>– Xét <code>#4</code>: bên trái có <code>(2F, 1T)</code>. Vì <code>2 &gt; 1</code> là ĐÚNG nên <b><code>#4 = T</code></b> ⇒ <code>4</code> người đầu có <b><code>(2F, 2T)</code></b>!</li>
        <li><b>Khả năng B (Giả sử <code>#1 = T</code>):</b>
          <br/>– Xét <code>#2</code>: bên trái có <code>(0F, 1T)</code>. Vì <code>0 &gt; 1</code> là SAI nên <b><code>#2 = F</code></b> ⇒ tổng kết <code>2</code> người đầu CŨNG CÓ ĐÚNG <b><code>(1F, 1T)</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bất kể người <code>#1</code> là <code>T</code> hay <code>F</code>, ngay sau vị trí <code>#2</code> cả hai nhánh đều hội tụ về cùng một trạng thái thống kê <code>(1F, 1T)</code>!</p>
      <p><b>Bước 2 (Thiết lập Bất biến Quy nạp theo từng cặp chẵn <code>2k</code> người đầu tiên):</b> Vì mọi người từ <code>#3</code> trở đi chỉ quan tâm tới <i>tổng số lượng</i> <code>F</code> và <code>T</code> ở phía bên trái mình (chứ không quan tâm <code>#1</code> với <code>#2</code> đổi chỗ cho nhau thế nào), nên kể từ <code>#3</code> đến <code>#2025</code> hai khả năng diễn biến trùng khít nhau 100%:</p>
      <div class="math-block">Bất biến tại 2k người đầu (k ≥ 1): (k Kẻ nói dối, k Hiệp sĩ) &nbsp;⇒&nbsp; #(2k + 1) = F, &nbsp; #(2k + 2) = T &nbsp;⇒&nbsp; Tại 2025 = 2 × 1012 + 1: có 1012 Hiệp sĩ</div>
      <p>✅ <b>Chốt Bước 2:</b> Sau <code>2024 = 2 × 1012</code> người đầu tiên luôn có <code>1012</code> Hiệp sĩ, và người lẻ cuối cùng <code>#2025</code> luôn là Kẻ nói dối.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ bước chuyển quy nạp từ <code>2k</code> lên <code>2k + 2</code> và chốt tại vị trí lẻ <code>2025</code>):</b></p>
      <ul>
        <li><b>Cơ sở quy nạp (<code>k = 1</code>, tức <code>2</code> người đầu):</b> Đã chứng minh ở Bước 1, cả hai nhánh <code>(F, T)</code> và <code>(T, F)</code> đều có đúng <code>1F</code> và <code>1T</code>.</li>
        <li><b>Bước quy nạp (giả sử <code>2k</code> người đầu có đúng <code>k</code> người <code>F</code> và <code>k</code> người <code>T</code>):</b>
          <br/>– Tại vị trí lẻ kế tiếp <code>#(2k + 1)</code>: nhìn sang trái thấy <code>k</code> người <code>F</code> và <code>k</code> người <code>T</code>. Mệnh đề <i>"Số F &gt; Số T"</i> (<code>k &gt; k</code>) bị SAI ⇒ người <code>#(2k + 1)</code> bắt buộc là <b><code>F</code></b>! Lúc này <code>2k + 1</code> người đầu có <code>(k + 1)F</code> và <code>kT</code>.
          <br/>– Tại vị trí chẵn kế tiếp <code>#(2k + 2)</code>: nhìn sang trái thấy <code>(k + 1)</code> người <code>F</code> và <code>k</code> người <code>T</code>. Mệnh đề <code>k + 1 &gt; k</code> là ĐÚNG ⇒ người <code>#(2k + 2)</code> bắt buộc là <b><code>T</code></b>! Tổng <code>2k + 2</code> người đầu quay về cân bằng <code>(k + 1)F</code> và <code>(k + 1)T</code>!</li>
        <li><b>Áp dụng cho <code>2025</code> đại biểu:</b> Đặt <code>k = 1012</code> thì <code>2k = 2024</code> người đầu tiên có đúng <code>1012</code> Hiệp sĩ (<code>T</code>) và <code>1012</code> Kẻ nói dối (<code>F</code>). Người cuối hàng <code>#2025 = #(2 × 1012 + 1)</code> nhìn thấy <code>1012 = 1012</code> nên bắt buộc là <code>F</code> (không tăng thêm Hiệp sĩ nào).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng số Hiệp sĩ trong cả hàng <code>2025</code> đại biểu bất biến bằng <code>1012</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên mẫu nhỏ lẻ <code>N = 7 = 2 × 3 + 1</code> đại biểu: Nhánh A cho dãy <code>F, T, F, T, F, T, F</code> (<code>3</code> chữ <code>T</code> tại các ghế <code>2, 4, 6</code>); Nhánh B cho dãy <code>T, F, F, T, F, T, F</code> (<code>3</code> chữ <code>T</code> tại các ghế <code>1, 4, 6</code>) — kiểm tra từng câu nói từ ghế <code>#2</code> tới <code>#7</code> đều đúng chuẩn vai trò và cả hai nhánh đều có đúng <code>3 = ⌊7/2⌋</code> Hiệp sĩ! Vậy với <code>2025</code> đại biểu, có chính xác <b>1012</b> Hiệp sĩ.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Mô hình Cơ chế Phản hồi Âm tự cân bằng — Theo dõi hiệu số <code>D<sub>n</sub> = F<sub>n</sub> − T<sub>n</sub></code>):</b> Trong Lý thuyết Điều khiển và Khoa học Máy tính, hàng đại biểu này hoạt động giống hệt một <i>bộ điều nhiệt tự cân bằng (Negative Feedback Loop)</i>! Gọi <code>D<sub>n</sub> = (Số Kẻ nói dối trong n người đầu) − (Số Hiệp sĩ trong n người đầu)</code>. Người thứ <code>n + 1</code> phát biểu mệnh đề <i>"D<sub>n</sub> &gt; 0"</i> (tức <code>D<sub>n</sub> ≥ 1</code> vì <code>D<sub>n</sub></code> nguyên):</p>
      <ul>
        <li>Nếu hiện tại <code>D<sub>n</sub> ≤ 0</code>: câu nói SAI ⇒ người <code>n + 1</code> là <code>F</code> ⇒ cộng thêm <code>1</code> người <code>F</code> làm hiệu mới tăng lên: <code>D<sub>n + 1</sub> = D<sub>n</sub> + 1</code>!</li>
        <li>Nếu hiện tại <code>D<sub>n</sub> ≥ 1</code>: câu nói ĐÚNG ⇒ người <code>n + 1</code> là <code>T</code> ⇒ cộng thêm <code>1</code> người <code>T</code> làm hiệu mới giảm xuống: <code>D<sub>n + 1</sub> = D<sub>n</sub> − 1</code>!</li>
      </ul>
      <p><b>Bước 2 (Vẽ quỹ đạo của dãy <code>D<sub>n</sub></code> đến <code>n = 2025</code> và giải hệ tổng – hiệu Lớp 5–8):</b></p>
      <div class="math-block">D<sub>2</sub> = 0 → D<sub>3</sub> = 1 → D<sub>4</sub> = 0 → ··· → D<sub>2025</sub> = 1; &nbsp;&nbsp; Hệ: F + T = 2025 và F − T = 1 &nbsp;⇒&nbsp; T = ${frac('2025 − 1', '2')} = 1012</div>
      <ul>
        <li>Kiểm tra 2 điểm xuất phát: nếu <code>#1 = F</code> thì <code>D<sub>1</sub> = +1 → D<sub>2</sub> = 0 → D<sub>3</sub> = +1 ...</code>; nếu <code>#1 = T</code> thì <code>D<sub>1</sub> = −1 → D<sub>2</sub> = 0 → D<sub>3</sub> = +1 ...</code>. Từ <code>n ≥ 2</code> trở đi, mọi chỉ số chẵn có <code>D<sub>2k</sub> = 0</code> và mọi chỉ số lẻ có <code>D<sub>2k + 1</sub> = +1</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tại <code>n = 2025</code> (số lẻ), ta có hệ tổng – hiệu cơ bản: <code>F<sub>2025</sub> + T<sub>2025</sub> = 2025</code> và <code>F<sub>2025</sub> − T<sub>2025</sub> = 1</code>, giải ra ngay <code>T<sub>2025</sub> = (2025 − 1) ÷ 2 = 1012</code> và <code>F<sub>2025</sub> = 1013</code>, khớp 100% đáp số <b>1012</b> Hiệp sĩ.</p>
    `
  });

  /* [309-4] L8 • CĐ 14 — Đề 4 (Thử Thách Khó Hơn): Bài Toán Tìm "Ngôi Sao" Trong 64 Người Với Số Câu Hỏi Ít Nhất */
  upgradeDetailedV26('309-4', {
    finalAnswerHtml: `Đáp số chính thức: Phóng viên cần hỏi ít nhất <b>63 câu</b> hỏi để chắc chắn tìm ra Ngôi sao. Mỗi câu hỏi <i>"A biết B không?"</i> luôn loại được đúng <code>1</code> ứng viên nên <code>63</code> câu là đủ; ngược lại theo tính liên thông đồ thị, <code>≤ 62</code> câu trên <code>64</code> đỉnh luôn để lọt ít nhất <code>2</code> ứng viên.`,
    answerCalcHtml: `Chiều đủ: từ <code>64</code> ứng viên, mỗi câu hỏi loại chắc chắn <code>1</code> người nên tốn <code>64 − 1 = 63</code> câu; chiều cần: <code>≤ 62</code> cạnh trên <code>64</code> đỉnh còn <code>≥ 2</code> cụm rời nhau ⇒ tối thiểu <b>63</b> câu.`,
    answerVerifyHtml: `Kiểm chứng trên phòng nhỏ <code>n = 2</code> người <code>{X, Y}</code>: hỏi <code>0</code> câu không thể phân biệt; hỏi đúng <code>2 − 1 = 1</code> câu <i>"X biết Y không?"</i> xác định ngay Ngôi sao; tổng quát <code>n = 64</code> là <b>63</b>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích lượng thông tin của <code>1</code> câu hỏi — Mỗi câu hỏi loại bỏ chắc chắn <code>1</code> ứng viên):</b> Đây là <b>Bài toán Tìm Ngôi sao (The Celebrity Problem)</b> kinh điển trong Olympic Toán – Tin và phỏng vấn thuật toán. Nhắc lại hai tiêu chuẩn của Ngôi sao <code>S</code> trong phòng <code>64</code> người (biết chắc chắn có đúng <code>1</code> Ngôi sao): (1) <code>S</code> không biết bất kỳ ai khác; (2) Tất cả <code>63</code> người khác đều biết <code>S</code>. Hãy xem điều gì xảy ra khi phóng viên chọn hai người phân biệt <code>A, B</code> và hỏi <code>A</code>: <i>"Bạn có biết <code>B</code> không?"</i>:</p>
      <ul>
        <li><b>Trường hợp <code>A</code> đáp "CÓ" (<code>A</code> biết <code>B</code>):</b> Vì Ngôi sao không biết bất kỳ ai, việc <code>A</code> biết <code>B</code> chứng tỏ <b><code>A</code> chắc chắn 100% không phải là Ngôi sao</b>! (Còn <code>B</code> vẫn có thể là Ngôi sao).</li>
        <li><b>Trường hợp <code>A</code> đáp "KHÔNG" (<code>A</code> không biết <code>B</code>):</b> Vì mọi người khác đều phải biết Ngôi sao, việc <code>A</code> không biết <code>B</code> chứng tỏ <b><code>B</code> chắc chắn 100% không phải là Ngôi sao</b>! (Còn <code>A</code> vẫn có thể là Ngôi sao).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bất kể câu trả lời là CÓ hay KHÔNG, mỗi câu hỏi giữa hai ứng viên đều loại bỏ vĩnh viễn được đúng <code>1</code> người khỏi danh sách nghi vấn.</p>
      <p><b>Bước 2 (Xây dựng Thuật toán Đấu loại trực tiếp dùng đúng <code>63</code> câu hỏi — Chứng minh Chiều Đủ):</b> Khởi tạo danh sách ứng viên <code>C</code> gồm đủ <code>64</code> khách mời:</p>
      <div class="math-block">|C<sub>0</sub>| = 64; &nbsp; Mỗi lượt lấy A, B ∈ C hỏi "A biết B?" để loại 1 người &nbsp;⇒&nbsp; Sau 64 − 1 = 63 câu hỏi còn |C<sub>63</sub>| = 1 (Ngôi sao!)</div>
      <p><i>Kiểm tra vì sao Ngôi sao thật <code>S</code> không bao giờ bị loại nhầm:</i> Nếu <code>S</code> là người được hỏi về <code>B</code>, <code>S</code> luôn đáp KHÔNG nên <code>B</code> bị loại; nếu người khác <code>A</code> được hỏi về <code>S</code>, <code>A</code> luôn đáp CÓ nên <code>A</code> bị loại! Do đề bài bảo đảm có sẵn đúng <code>1</code> Ngôi sao trong phòng, người duy nhất trụ lại sau <code>63</code> lượt loại trừ chắc chắn là Ngôi sao!</p>
      <p>✅ <b>Chốt Bước 2:</b> Với <code>63</code> câu hỏi, phóng viên có thuật toán tường minh tìm ra Ngôi sao trong mọi tình huống (suy ra số câu tối thiểu <code>Q<sub>min</sub> ≤ 63</code>).</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ Chiều Cần <code>Q<sub>min</sub> ≥ 63</code> bằng Chiến thuật Đối kháng Adversary):</b> Trong bài toán cực trị thông tin, chỉ nêu thuật toán <code>63</code> câu mới được nửa số điểm — ta bắt buộc phải chứng minh <b>không có bất kỳ chiến thuật khôn ngoan nào tìm ra chắc chắn Ngôi sao chỉ với <code>k ≤ 62</code> câu hỏi</b>! Hãy dựng một "Đối thủ thiết kế dữ liệu" giữ tập ứng viên sạch <code>C</code> (ban đầu <code>|C| = 64</code>) và trả lời từng câu hỏi <i>"A có biết B không?"</i> của phóng viên như sau:</p>
      <ul>
        <li><b>Luật đáp 1 (Cả <code>A ∈ C</code> và <code>B ∈ C</code>):</b> Đối thủ cho đáp <b>"CÓ"</b> và rút riêng mình <code>A</code> ra khỏi <code>C</code> (tập <code>C</code> chỉ giảm đúng <code>1</code> người!).</li>
        <li><b>Luật đáp 2 (<code>A ∈ C</code> nhưng <code>B ∉ C</code>):</b> Đối thủ cho đáp <b>"KHÔNG"</b> (tập <code>C</code> giảm <code>0</code> người!).</li>
        <li><b>Luật đáp 3 (<code>A ∉ C</code>, bất kể <code>B</code> ở đâu):</b> Đối thủ cho đáp <b>"CÓ"</b> (tập <code>C</code> giảm <code>0</code> người!).</li>
        <li>Vì mỗi câu hỏi làm <code>|C|</code> giảm tối đa <code>1</code> đơn vị, sau <code>k ≤ 62</code> câu hỏi vẫn còn ít nhất <code>64 − 62 = 2</code> người phân biệt <code>X, Y ∈ C</code>! Kiểm tra lại cả 3 luật đáp trên: từ đầu tới cuối, cả <code>X</code> lẫn <code>Y</code> đều <i>chưa bao giờ trả lời CÓ với ai</i>, và <i>chưa một ai trả lời KHÔNG về <code>X</code> hay <code>Y</code></i>!</li>
        <li>Do đó tồn tại hai kịch bản hoàn chỉnh đều khớp 100% với mọi câu trả lời đã nghe: <b>Kịch bản 1</b> (<code>X</code> là Ngôi sao duy nhất: <code>X</code> không biết ai, mọi người ngoài <code>C</code> biết tất cả, <code>Y</code> chỉ biết <code>X</code> và các người vẫn trong <code>C</code> trừ mình) và <b>Kịch bản 2</b> (hoán đổi vai trò cho <code>Y</code> là Ngôi sao duy nhất!). Phóng viên không thể đoán đúng chắc chắn giữa <code>X</code> và <code>Y</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Mọi chiến thuật dùng <code>≤ 62</code> câu hỏi đều thất bại trước đối thủ hợp lệ, chứng minh <code>Q<sub>min</sub> ≥ 63</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử với <code>n = 3</code> người <code>{1, 2, 3}</code>: nếu chỉ hỏi <code>1</code> câu <i>"1 biết 2?"</i> và nghe <i>"CÓ"</i> (loại <code>1</code>), cả hai kịch bản (<code>2</code> là Ngôi sao mà <code>3</code> biết <code>2</code>; hoặc <code>3</code> là Ngôi sao mà <code>1, 2</code> đều biết <code>3</code> và <code>1</code> biết thêm <code>2</code>) đều hợp lệ nên <code>1</code> câu không đủ, phải hỏi <code>3 − 1 = 2</code> câu! Kết hợp hai chiều <code>≤ 63</code> và <code>≥ 63</code>, với <code>64</code> người cần ít nhất <b>63</b> câu hỏi.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh Chiều Cần <code>Q<sub>min</sub> ≥ 63</code> cực gọn bằng Tính Liên thông của Đồ thị Câu hỏi):</b> Thay vì viết 3 luật đối kháng, ta có thể chứng minh chặn dưới bằng <b>Lý thuyết Đồ thị</b> vô cùng sáng sủa! Hãy coi <code>64</code> khách mời là <code>64</code> đỉnh của một đồ thị vô hướng <code>G</code>. Mỗi khi phóng viên hỏi câu <i>"A có biết B không?"</i>, ta vẽ <code>1</code> cạnh vô hướng nối giữa đỉnh <code>A</code> và đỉnh <code>B</code>. Giả sử phóng viên chỉ hỏi <code>E ≤ 62</code> câu hỏi trên <code>V = 64</code> đỉnh:</p>
      <ul>
        <li>Một đồ thị có <code>V = 64</code> đỉnh mà chỉ có <code>E ≤ 62 &lt; V − 1</code> cạnh thì <b>chắc chắn không thể liên thông</b> (vì mỗi cạnh nối giảm số thành phần liên thông tối đa <code>1</code> đơn vị, nên số thành phần liên thông ít nhất là <code>64 − 62 = 2</code>)!</li>
        <li>Như vậy ta có thể tách <code>64</code> khách mời thành hai nhóm khác rỗng hoàn toàn rời nhau <code>U</code> và <code>W</code> (<code>U ∪ W = 64</code> người) sao cho <b>chưa từng có bất kỳ câu hỏi nào liên quan tới một người ở <code>U</code> và một người ở <code>W</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Dựng hai thế giới song song đặt Ngôi sao ở <code>U</code> hoặc đặt Ngôi sao ở <code>W</code>):</b> Đặt cố định trong nội bộ <code>U</code> một người <code>u<sup>*</sup></code> (mọi người khác của <code>U</code> đều biết <code>u<sup>*</sup></code>, còn <code>u<sup>*</sup></code> không biết ai trong <code>U</code>) và trong nội bộ <code>W</code> một người <code>w<sup>*</sup></code> tương tự:</p>
      <div class="math-block">Thế giới 1 (Mọi người W đều biết mọi người U, U không biết W) ⇒ u<sup>*</sup> là Ngôi sao; &nbsp; Thế giới 2 (Đảo chiều U ↔ W) ⇒ w<sup>*</sup> là Ngôi sao!</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì phóng viên chưa hỏi bất kỳ cạnh nào nối giữa <code>U</code> và <code>W</code>, mọi câu trả lời nội bộ trong <code>U</code> và nội bộ trong <code>W</code> ở cả hai Thế giới giống hệt nhau 100%, nhưng Ngôi sao toàn phòng lại đổi từ <code>u<sup>*</sup></code> sang <code>w<sup>*</sup></code>! Do đó đồ thị câu hỏi bắt buộc phải liên thông (<code>E ≥ V − 1 = 64 − 1 = 63</code>), khẳng định tuyệt đối đáp số <b>63</b> câu hỏi.</p>
    `
  });

  /* [311-1] L8 • CĐ 15 — Đồ Thị Giải Cờ Vua Có 2 Người Bỏ Cuộc */
  upgradeDetailedV26('311-1', {
    finalAnswerHtml: `Đáp số chính thức: Ban đầu có tất cả <b>15 kỳ thủ</b> tham dự giải. Gọi <code>m</code> là số người đấu đủ thì số ván nội bộ <code>m(m − 1)/2</code> thuộc <code>{77, 78}</code>; chỉ có <code>m(m − 1) = 156</code> cho nghiệm nguyên <code>m = 13</code>, suy ra <code>13 + 2 = 15</code>.`,
    answerCalcHtml: `Số ván nội bộ của <code>m</code> người khỏe thuộc <code>{83 − 6, 83 − 5} = {77, 78}</code> ⇒ <code>m(m − 1) ∈ {154, 156}</code> ⇒ <code>m = 13</code> và <code>n = 15</code>.`,
    answerVerifyHtml: `Kiểm tra lịch đấu cho <code>15</code> người: <code>13</code> người khỏe đấu đủ <code>13 × 12 ÷ 2 = 78</code> ván; hai người ốm đấu với nhau <code>1</code> ván và mỗi người đấu <code>2</code> ván ngoài, tổng <code>78 + 5 = 83</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tách toàn bộ <code>83</code> ván cờ thành Nhóm lõi <code>m</code> người đấu đủ và Nhóm biên <code>2</code> người rút lui):</b> Gọi <code>m</code> là số kỳ thủ khỏe mạnh đã hoàn thành đầy đủ giải đấu (khi đó tổng số kỳ thủ ban đầu cần tìm là <code>n = m + 2</code>), và gọi hai kỳ thủ bị ốm bỏ cuộc là <code>A</code> và <code>B</code>. Một bẫy kinh điển khiến rất nhiều thí sinh giải ra vô nghiệm ở bài toán này là lấy <code>83 − 3 − 3 = 77</code> rồi dừng! Tại sao? Bởi vì <code>A</code> và <code>B</code> hoàn toàn có thể <b>đã kịp đấu với nhau <code>1</code> ván</b> trước khi bỏ cuộc! Ta phân tích đủ cả <code>2</code> khả năng:</p>
      <ul>
        <li><b>Số ván nội bộ giữa <code>m</code> kỳ thủ khỏe mạnh:</b> Mỗi cặp trong <code>m</code> người gặp nhau đúng <code>1</code> ván nên có ${binom('m', '2')} = ${frac('m(m − 1)', '2')} ván.</li>
        <li><b>Khả năng 1 (<code>A</code> và <code>B</code> CHƯA đấu với nhau):</b> Cả <code>3</code> ván của <code>A</code> đều đấu với nhóm <code>m</code>, và cả <code>3</code> ván của <code>B</code> cũng đấu với nhóm <code>m</code> (không có ván chung nào) ⇒ họ đóng góp thêm <code>3 + 3 = 6</code> ván.</li>
        <li><b>Khả năng 2 (<code>A</code> và <code>B</code> ĐÃ đấu với nhau <code>1</code> ván):</b> Ván <code>A – B</code> vừa tính là <code>1</code> ván của <code>A</code> vừa tính là <code>1</code> ván của <code>B</code>! Khi đó <code>A</code> chỉ còn đấu <code>2</code> ván với nhóm <code>m</code> và <code>B</code> chỉ còn đấu <code>2</code> ván với nhóm <code>m</code> ⇒ tổng số ván dính tới <code>{A, B}</code> là <code>1 + 2 + 2 = 5</code> ván!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Nhóm hai người bỏ cuộc đóng góp đúng <code>6</code> ván (nếu chưa gặp nhau) hoặc đúng <code>5</code> ván (nếu đã gặp nhau <code>1</code> ván).</p>
      <p><b>Bước 2 (Thiết lập phương trình nghiệm nguyên dương cho <code>m(m − 1)</code>):</b> Lấy tổng số ván của cả giải là <code>83</code> trừ đi phần đóng góp của hai người bỏ cuộc, rồi nhân đôi hai vế để khử mẫu:</p>
      <div class="math-block">${frac('m(m − 1)', '2')} ∈ {83 − 6, &nbsp; 83 − 5} = {77, &nbsp; 78} &nbsp;⇔&nbsp; m(m − 1) ∈ {154, &nbsp; 156}</div>
      <p>✅ <b>Chốt Bước 2:</b> Tích hai số tự nhiên liên tiếp <code>m(m − 1)</code> chỉ có thể nhận giá trị <code>154</code> hoặc <code>156</code>.</p>
      <p><b>Bước 3 (Dò tích hai số tự nhiên liên tiếp quanh căn bậc hai của <code>156</code> và chốt <code>n = 15</code>):</b> Vì <code>12<sup>2</sup> = 144 &lt; 156 &lt; 169 = 13<sup>2</sup></code>, ta tính trực tiếp tích <code>m(m − 1)</code> tại các số tự nhiên lân cận <code>12, 13, 14</code>:</p>
      <ul>
        <li>Tại <code>m = 12</code>: <code>m(m − 1) = 12 × 11 = 132</code> (nhỏ hơn cả <code>154</code> và <code>156</code>).</li>
        <li><b>Tại <code>m = 13</code>:</b> <code>m(m − 1) = 13 × 12 = 156</code> (trùng khít 100% với Khả năng 2, còn số <code>154</code> bị kẹp chặt giữa <code>132 &lt; 154 &lt; 156</code> nên Khả năng 1 hoàn toàn vô nghiệm nguyên!).</li>
        <li>Tại <code>m ≥ 14</code>: do hàm <code>m(m − 1)</code> đồng biến nghiêm ngặt trên <code>ℕ<sup>*</sup></code> nên <code>m(m − 1) ≥ 14 × 13 = 182 &gt; 156</code> (vô nghiệm).</li>
        <li>Cộng thêm <code>2</code> kỳ thủ rút lui: tổng số kỳ thủ tham dự giải ban đầu là <code>n = m + 2 = 13 + 2 = 15</code> kỳ thủ!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Nghiệm duy nhất là <code>m = 13</code> (hai người bỏ cuộc đã gặp nhau <code>1</code> ván), suy ra <code>n = 15</code> kỳ thủ.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Dựng sơ đồ đồ thị <code>15</code> đỉnh thực tế để xác nhận không có bất kỳ mâu thuẫn ngầm nào: <code>13</code> kỳ thủ khỏe <code>P<sub>1</sub>..P<sub>13</sub></code> tạo đồ thị đầy đủ <code>K<sub>13</sub></code> có <code>(13 × 12) ÷ 2 = 78</code> cạnh; nối cạnh <code>A – B</code> (<code>1</code> cạnh), nối <code>A – P<sub>1</sub>, A – P<sub>2</sub></code> (<code>2</code> cạnh, đủ bậc <code>3</code> cho <code>A</code>), nối <code>B – P<sub>3</sub>, B – P<sub>4</sub></code> (<code>2</code> cạnh, đủ bậc <code>3</code> cho <code>B</code>, và <code>2 ≤ 13</code> dư sức chọn đỉnh!). Tổng số cạnh đúng bằng <code>78 + 1 + 2 + 2 = 83</code> ván cờ khớp 100%! Vậy ban đầu giải có <b>15</b> kỳ thủ.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp Bất đẳng thức Kẹp trực tiếp không cần chia hai trường hợp riêng biệt):</b> Trong bài làm tự luận Chuyên Toán, ta có thể gộp cả hai khả năng vào một tham số duy nhất <code>e ∈ {0, 1}</code> biểu thị số ván cờ diễn ra giữa hai người bỏ cuộc <code>A</code> và <code>B</code> (<code>e = 0</code> nếu chưa gặp nhau, <code>e = 1</code> nếu đã gặp nhau). Theo công thức bù trừ cạnh, tổng số ván có mặt ít nhất một trong hai người <code>A, B</code> là <code>3 + 3 − e = 6 − e</code> ván (thuộc đoạn <code>[5, 6]</code>).</p>
      <p><b>Bước 2 (Kẹp tích <code>m(m − 1)</code> giữa hai số liên tiếp để khóa cứng nghiệm nguyên <code>m = 13</code>):</b> Từ phương trình tổng số ván <code>m(m − 1) ÷ 2 + (6 − e) = 83</code> với <code>0 ≤ e ≤ 1</code>:</p>
      <div class="math-block">77 ≤ ${frac('m(m − 1)', '2')} = 77 + e ≤ 78 &nbsp;⇔&nbsp; 12 × 11 = 132 &lt; 154 ≤ m(m − 1) ≤ 156 &lt; 182 = 14 × 13</div>
      <ul>
        <li>Vì <code>m</code> là số nguyên dương và dãy <code>f(m) = m(m − 1)</code> tăng nghiêm ngặt, giữa <code>f(12) = 132</code> và <code>f(14) = 182</code> chỉ tồn tại duy nhất một số nguyên là <code>m = 13</code>!</li>
        <li>Kiểm tra lại tại <code>m = 13</code>: <code>f(13) = 13 × 12 = 156</code> nằm ngay ở biên phải của đoạn <code>[154, 156]</code>, ứng với <code>e = 1</code> (hợp lệ!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng <code>m = 13</code> kỳ thủ hoàn thành giải với <code>2</code> kỳ thủ bỏ cuộc cho <code>n = 13 + 2 = 15</code> kỳ thủ, đồng thời khẳng định chắc chắn hai người bỏ cuộc đã đấu với nhau <code>1</code> ván. Đáp số khớp tuyệt đối: <b>15</b> kỳ thủ.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phương pháp Bổ đề Bắt tay — Định lý Tổng bậc Đồ thị <code>∑ deg(v) = 2E</code> của Euler):</b> Hãy mô hình hóa giải đấu thành đồ thị đơn <code>G = (V, E)</code> gồm <code>n = m + 2</code> đỉnh (kỳ thủ) và <code>E = 83</code> cạnh (ván cờ). Bậc <code>deg(v)</code> của mỗi đỉnh chính là số ván cờ mà kỳ thủ <code>v</code> đã thi đấu. Theo Bổ đề Bắt tay, mỗi ván cờ đóng góp <code>+1</code> vào bậc của <code>2</code> kỳ thủ tham gia ván đó, nên tổng bậc của tất cả <code>n</code> kỳ thủ bằng <code>2E = 2 × 83 = 166</code>.</p>
      <p><b>Bước 2 (Tách tổng bậc của nhóm <code>m</code> kỳ thủ khỏe và nhóm <code>2</code> kỳ thủ bỏ cuộc):</b> Hai kỳ thủ bỏ cuộc <code>A, B</code> mỗi người có bậc đúng bằng <code>3</code> (tổng bậc của họ là <code>deg(A) + deg(B) = 3 + 3 = 6</code>), nên tổng bậc của <code>m</code> kỳ thủ khỏe mạnh còn lại phải bằng <code>166 − 6 = 160</code>:</p>
      <div class="math-block">∑<sub>v ∈ Nhóm khỏe</sub> deg(v) = 160 = m(m − 1) + k &nbsp;(với k ∈ {4, 6} là số đầu cạnh nối sang {A, B}) &nbsp;⇒&nbsp; m(m − 1) ∈ {154, 156}</div>
      <ul>
        <li>Giải thích biểu thức <code>m(m − 1) + k</code>: mỗi người trong <code>m</code> người khỏe đều đấu đủ với <code>m − 1</code> người khỏe còn lại (tổng <code>m(m − 1)</code> đầu cạnh nội bộ), cộng thêm <code>k</code> đầu cạnh nối sang <code>{A, B}</code> (<code>k = 6</code> nếu <code>A, B</code> không nối nhau; <code>k = 4</code> nếu <code>A – B</code> có nối nhau tiêu tốn mất <code>2</code> bậc của <code>{A, B}</code>!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <code>m(m − 1) = 160 − k ∈ {154, 156}</code>, chỉ có <code>156 = 13 × 12</code> (ứng với <code>k = 4</code>) có nghiệm nguyên dương <code>m = 13</code>, suy ra tổng số đỉnh của đồ thị là <code>n = 13 + 2 =</code> <b>15</b> kỳ thủ.</p>
    `
  });

  /* [311-2] L8 • CĐ 15 — Đề 2 (BmMT & AMC 10): Đếm Số Bộ Ba Thắng Vòng Tròn A → B → C → A Trong Giải Đấu 7 Người */
  upgradeDetailedV26('311-2', {
    finalAnswerHtml: `Đáp số chính thức: Có tất cả <b>8 bộ ba</b> vận động viên tạo thành vòng thắng luẩn quẩn. Trong tổng số <code>C(7, 3) = 35</code> bộ ba, số bộ ba bắc cầu bằng tổng <code>∑ C(w<sub>i</sub>, 2) = 10 + 12 + 3 + 2 + 0 = 27</code>, suy ra số vòng thắng là <code>35 − 27 = 8</code>.`,
    answerCalcHtml: `Tổng bộ ba là <code>C(7, 3) = 35</code>; số bộ ba bắc cầu là <code>C(5, 2) + 2C(4, 2) + C(3, 2) + 2C(2, 2) + C(1, 2) = 27</code> ⇒ số vòng thắng là <code>35 − 27 = 8</code>.`,
    answerVerifyHtml: `Kiểm chứng qua tổng khớp nối thắng–thua <code>∑ w<sub>i</sub>(6 − w<sub>i</sub>) = 51</code>: giải hệ <code>T + C = 35</code> và <code>T + 3C = 51</code> được <code>2C = 16 ⇒ C = 8</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân loại toàn bộ ${binom('7', '3')} = <code>35</code> bộ ba vận động viên thành <code>2</code> cấu trúc duy nhất):</b> Điều kỳ diệu nhất của bài toán Đồ thị Giải đấu (Tournament Graph — Định lý Kendall &amp; Babington Smith) là: đề bài không hề cho biết ai thắng ai trong từng trận cụ thể, chỉ cho dãy số trận thắng <code>(5, 4, 4, 3, 2, 2, 1)</code>, thế nhưng số vòng thắng luẩn quẩn <code>X → Y → Z → X</code> lại được xác định duy nhất 100%! Trước hết, tổng số nhóm <code>3</code> người chọn từ <code>7</code> người là ${binom('7', '3')} = ${frac('7 × 6 × 5', '1 × 2 × 3')} = <code>35</code> bộ ba. Xét <code>3</code> trận đấu nội bộ trong một bộ ba <code>{X, Y, Z}</code> bất kỳ (tổng số trận thắng nội bộ của 3 người bằng <code>3</code>, mỗi người thắng tối đa <code>2</code> trận):</p>
      <ul>
        <li><b>Loại 1 — Bộ ba Bắc cầu (phân bố thắng nội bộ <code>2 + 1 + 0</code>):</b> Có <b>duy nhất <code>1</code> người</b> thắng cả <code>2</code> người kia (ví dụ <code>X → Y, X → Z</code> và <code>Y → Z</code>).</li>
        <li><b>Loại 2 — Vòng thắng luẩn quẩn (phân bố thắng nội bộ <code>1 + 1 + 1</code>):</b> Không ai thắng được <code>2</code> trận; mỗi người thắng đúng <code>1</code> người và thua <code>1</code> người, khép thành chu trình <code>X → Y → Z → X</code> (hoặc ngược chiều)!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi bộ ba trong <code>35</code> bộ ba đều thuộc đúng một trong hai loại rời nhau: <code>Số bộ Bắc cầu + Số Vòng luẩn quẩn = 35</code>.</p>
      <p><b>Bước 2 (Đếm chính xác tổng số Bộ ba Bắc cầu qua tổ hợp chập <code>2</code> của số trận thắng <code>w<sub>i</sub></code>):</b> Làm sao đếm được số Bộ ba Bắc cầu mà không cần biết chi tiết lịch đấu? Hãy nhìn vào <b>"người thống trị"</b> của mỗi Bộ ba Bắc cầu: mỗi Bộ ba Bắc cầu có <b>đúng <code>1</code> người thắng cả <code>2</code> người còn lại</b>; ngược lại, nếu vận động viên <code>i</code> thắng toàn giải <code>w<sub>i</sub></code> đối thủ, thì cứ chọn bất kỳ <code>2</code> bại tướng nào trong <code>w<sub>i</sub></code> bại tướng đó ghép với <code>i</code> sẽ tạo thành đúng <code>1</code> Bộ ba Bắc cầu do <code>i</code> thống trị!</p>
      <div class="math-block">Số bộ Bắc cầu = ∑ ${binom('w<sub>i</sub>', '2')} = ${binom('5', '2')} + ${binom('4', '2')} + ${binom('4', '2')} + ${binom('3', '2')} + ${binom('2', '2')} + ${binom('2', '2')} + ${binom('1', '2')} = 10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</div>
      <p>✅ <b>Chốt Bước 2:</b> Toàn giải có cố định <code>27</code> Bộ ba Bắc cầu (không đếm trùng bộ nào vì một bộ ba không thể có hai người cùng thắng cả hai người kia!).</p>
      <p><b>Bước 3 (Tính tường minh từng số hạng tổ hợp và trừ phần bù để ra số Vòng luẩn quẩn):</b></p>
      <ul>
        <li>Vận động viên thắng <code>5</code> trận: ${binom('5', '2')} = ${frac('5 × 4', '2')} = <code>10</code> bộ.</li>
        <li>Hai vận động viên thắng <code>4</code> trận: mỗi người góp ${binom('4', '2')} = ${frac('4 × 3', '2')} = <code>6</code> bộ ⇒ hai người góp <code>6 + 6 = 12</code> bộ.</li>
        <li>Vận động viên thắng <code>3</code> trận: ${binom('3', '2')} = ${frac('3 × 2', '2')} = <code>3</code> bộ.</li>
        <li>Hai vận động viên thắng <code>2</code> trận: mỗi người góp ${binom('2', '2')} = <code>1</code> bộ ⇒ hai người góp <code>1 + 1 = 2</code> bộ.</li>
        <li>Vận động viên thắng <code>1</code> trận: không đủ <code>2</code> bại tướng nên ${binom('1', '2')} = <code>0</code> bộ.</li>
        <li>Cộng lại: <code>10 + 12 + 3 + 2 + 0 = 27</code> bộ Bắc cầu ⇒ Số Vòng thắng luẩn quẩn bằng <code>35 − 27 = 8</code> bộ ba!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số bộ ba tạo thành vòng thắng luẩn quẩn chính xác bằng <code>8</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra điều kiện tồn tại giải đấu (Định lý Landau): tổng dãy thắng <code>5 + 4 + 4 + 3 + 2 + 2 + 1 = 21 = </code>${binom('7', '2')} khớp tổng số trận; và thử công thức trên giải đấu thứ bậc tuyệt đối <code>(6, 5, 4, 3, 2, 1, 0)</code> (nơi người trên luôn thắng người dưới nên có <code>0</code> vòng luẩn quẩn): tổng Bắc cầu cho <code>15 + 10 + 6 + 3 + 1 + 0 + 0 = 35 ⇒ 35 − 35 = 0</code> vòng khớp 100%! Vậy có đúng <b>8</b> bộ ba thắng vòng tròn.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Đếm hai cách các đường gấp khúc <code>2</code> bước <code>U → V → W</code> qua tích <code>w<sub>i</sub> × l<sub>i</sub></code>):</b> Trong giải đấu <code>7</code> người, mỗi vận động viên thi đấu với <code>6</code> đối thủ còn lại, nên nếu người thứ <code>i</code> thắng <code>w<sub>i</sub></code> trận thì người đó thua đúng <code>l<sub>i</sub> = 6 − w<sub>i</sub></code> trận. Xét tất cả các <b>cặp mũi tên nối tiếp <code>U → i → W</code></b> (tức <code>U</code> thắng <code>i</code>, rồi <code>i</code> thắng <code>W</code>): tại đỉnh giữa <code>i</code> có <code>l<sub>i</sub></code> cách chọn mũi tên đi vào và <code>w<sub>i</sub></code> cách chọn mũi tên đi ra, tức đóng góp <code>w<sub>i</sub> × l<sub>i</sub></code> đường nối 2 bước! Tính tổng cho dãy <code>w = (5, 4, 4, 3, 2, 2, 1)</code> và <code>l = (1, 2, 2, 3, 4, 4, 5)</code>:</p>
      <ul>
        <li><code>M = 5×1 + 4×2 + 4×2 + 3×3 + 2×4 + 2×4 + 1×5 = 5 + 8 + 8 + 9 + 8 + 8 + 5 = 51</code> đường nối 2 bước.</li>
      </ul>
      <p><b>Bước 2 (Đối chiếu sự đóng góp của Bộ ba Bắc cầu <code>T</code> và Vòng luẩn quẩn <code>C</code> vào tổng <code>M = 51</code>):</b> Mỗi đường nối <code>U → i → W</code> nằm trọn trong duy nhất một bộ ba <code>{U, i, W}</code>:</p>
      <div class="math-block">Hệ phương trình: &nbsp; T + C = ${binom('7', '3')} = 35 &nbsp;và&nbsp; 1 × T + 3 × C = 51 &nbsp;⇒&nbsp; 2C = 51 − 35 = 16 &nbsp;⇒&nbsp; C = 8</div>
      <ul>
        <li>Trong một <b>Bộ ba Bắc cầu</b> (<code>A → B, B → C, A → C</code>): chỉ có duy nhất đỉnh giữa <code>B</code> có <code>1</code> vào + <code>1</code> ra (<code>A → B → C</code>), nên mỗi bộ Bắc cầu chỉ sinh ra <b><code>1</code> đường nối 2 bước</b>.</li>
        <li>Trong một <b>Vòng luẩn quẩn</b> (<code>X → Y → Z → X</code>): cả <code>3</code> đỉnh đều có <code>1</code> vào + <code>1</code> ra (<code>X → Y → Z</code>, <code>Y → Z → X</code>, <code>Z → X → Y</code>), nên mỗi vòng sinh ra tới <b><code>3</code> đường nối 2 bước</b>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Giải hệ hai phương trình bậc nhất thu được <code>C = 8</code> vòng luẩn quẩn và <code>T = 35 − 8 = 27</code> bộ Bắc cầu, kiểm chứng độc lập khớp 100% với Cách 1: <b>8</b> bộ ba.</p>
    `
  });

  /* [311-3] L8 • CĐ 15 — Đề 3 (USACO, Bebras 2025 & Chuyên Tin): Cây Khung Nhỏ Nhất (Kruskal) Kết Nối 6 Trạm Máy Chủ AI */
  upgradeDetailedV26('311-3', {
    finalAnswerHtml: `Đáp số chính thức: Tổng chi phí nhỏ nhất kết nối liên thông 6 trạm là <b>17 triệu</b> USD. Theo Thuật toán Kruskal, cây khung gồm <code>5</code> cạnh không tạo chu trình là <code>BC(2), AC(3), EF(3), DE(4), CD(5)</code> (loại <code>AB(4)</code> khép vòng), tổng cộng <code>2 + 3 + 3 + 4 + 5 = 17</code>.`,
    answerCalcHtml: `Cây khung <code>6</code> trạm gồm <code>6 − 1 = 5</code> cáp rẻ nhất không tạo vòng: <code>BC + AC + EF + DE + CD = 2 + 3 + 3 + 4 + 5 = 17</code> triệu USD.`,
    answerVerifyHtml: `Xét lát cắt hai bờ <code>{A, B, C}</code> và <code>{D, E, F}</code>: cần ít nhất <code>1</code> cáp qua vách (<code>≥ 5</code>) cộng <code>4</code> cáp rẻ nhất khác (<code>≥ 12</code>) ⇒ tổng chi phí <code>≥ 17</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh cấu trúc tối ưu bắt buộc là một Cây gồm đúng <code>6 − 1 = 5</code> tuyến cáp):</b> Đây là bài toán <b>Cây khung nhỏ nhất (Minimum Spanning Tree – MST)</b> nền tảng của Khoa học Máy tính (USACO, Bebras &amp; Chuyên Tin). Ban đầu <code>6</code> trạm máy chủ <code>{A, B, C, D, E, F}</code> là <code>6</code> thành phần rời rạc:</p>
      <ul>
        <li>Mỗi khi ta lắp một tuyến cáp nối hai trạm thuộc <i>hai thành phần chưa thông nhau</i>, số thành phần rời rạc giảm đi tối đa <code>1</code> đơn vị; muốn giảm từ <code>6</code> thành phần về <code>1</code> mạng liên thông duy nhất thì bắt buộc phải lắp <b>ít nhất <code>6 − 1 = 5</code> tuyến cáp</b>.</li>
        <li>Ngược lại, vì chi phí mọi tuyến cáp đều dương (<code>&gt; 0</code>), nếu mạng có bất kỳ vòng khép kín (chu trình) nào thì ta có thể tháo bỏ <code>1</code> cáp trên vòng đó mà mạng vẫn liên thông và giảm được chi phí! Do đó mạng tối ưu phải là một <b>Cây (liên thông, không chu trình)</b> gồm đúng <code>5</code> tuyến cáp.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Phương án tối ưu là một Cây khung nối đủ <code>6</code> trạm bằng đúng <code>5</code> tuyến cáp không chứa bất kỳ chu trình nào.</p>
      <p><b>Bước 2 (Chạy Thuật toán Tham lam Kruskal theo thứ tự chi phí tăng dần):</b> Danh sách <code>9</code> tuyến cáp đã được sắp xếp không giảm theo giá tiền: <code>BC(2), AC(3), EF(3), AB(4), DE(4), CD(5), BD(6), CE(7), DF(8)</code>. Thuật toán Kruskal lần lượt xét từ cáp rẻ nhất lên cao, hễ không tạo chu trình thì lấy cho đủ <code>5</code> cáp:</p>
      <div class="math-block">Chi phí MST = BC(2) + AC(3) + EF(3) + [Loại AB(4)] + DE(4) + CD(5) = 2 + 3 + 3 + 4 + 5 = 17 (triệu USD)</div>
      <p>✅ <b>Chốt Bước 2:</b> Năm tuyến cáp được chọn cho tổng chi phí nhỏ nhất bằng <code>17</code> triệu USD.</p>
      <p><b>Bước 3 (Theo dõi tường minh cấu trúc dữ liệu Các tập rời nhau DSU / Union-Find qua từng bước):</b></p>
      <ul>
        <li><b>Khởi tạo:</b> <code>6</code> tập rời nhau <code>{A}, {B}, {C}, {D}, {E}, {F}</code>, chi phí = <code>0</code>.</li>
        <li><b>Bước 3.1 — Cáp <code>BC = 2</code>:</b> <code>B</code> và <code>C</code> khác tập ⇒ <b>CHỌN</b> (cáp #1). Gộp thành <code>{B, C}, {A}, {D}, {E}, {F}</code>.</li>
        <li><b>Bước 3.2 — Cáp <code>AC = 3</code>:</b> <code>A</code> và <code>C</code> khác tập ⇒ <b>CHỌN</b> (cáp #2). Gộp thành <code>{A, B, C}, {D}, {E}, {F}</code>.</li>
        <li><b>Bước 3.3 — Cáp <code>EF = 3</code>:</b> <code>E</code> và <code>F</code> khác tập ⇒ <b>CHỌN</b> (cáp #3). Gộp thành <code>{A, B, C}, {E, F}, {D}</code>.</li>
        <li><b>Bước 3.4 — Cáp <code>AB = 4</code> (Bẫy chu trình!):</b> Kiểm tra thấy cả <code>A</code> và <code>B</code> đều đã thuộc cùng tập <code>{A, B, C}</code> (đã thông qua <code>A – C – B</code>)! Nếu chọn <code>AB</code> sẽ khép chu trình tam giác <code>A – B – C – A</code> thừa thãi ⇒ <b>LOẠI BỎ!</b></li>
        <li><b>Bước 3.5 — Cáp <code>DE = 4</code>:</b> <code>D</code> khác tập với <code>{E, F}</code> ⇒ <b>CHỌN</b> (cáp #4). Đồ thị hiện còn đúng <code>2</code> cụm lớn là <code>{A, B, C}</code> và <code>{D, E, F}</code>.</li>
        <li><b>Bước 3.6 — Cáp <code>CD = 5</code>:</b> <code>C ∈ {A, B, C}</code> và <code>D ∈ {D, E, F}</code> khác tập ⇒ <b>CHỌN</b> (cáp #5). Hợp nhất thành <code>1</code> cụm duy nhất <code>{A, B, C, D, E, F}</code>, đủ <code>5</code> cáp nên dừng thuật toán!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cây khung hoàn chỉnh <code>F – E – D – C – B</code> (với nhánh <code>C – A</code>) liên thông toàn bộ <code>6</code> trạm với tổng chi phí <code>2 + 3 + 3 + 4 + 5 = 17</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Chứng minh sơ cấp bằng <b>Bổ đề Lát cắt (Cut Property)</b> rằng không thể có phương án nào <code>≤ 16</code> triệu: chia <code>6</code> đỉnh làm hai bờ <code>S<sub>1</sub> = {A, B, C}</code> và <code>S<sub>2</sub> = {D, E, F}</code>. Mọi mạng liên thông đều phải có ít nhất <code>1</code> cáp bắc cầu qua hai bờ; trong <code>9</code> cáp của đề chỉ có <code>3</code> cáp bắc cầu là <code>CD(5), BD(6), CE(7)</code> nên chiếc cầu rẻ nhất đã tốn <code>≥ 5</code> triệu. Bốn cáp còn lại (trong số ít nhất <code>5</code> cáp) dù chọn rẻ nhất trong toàn bộ các cáp không bắc cầu <code>{2, 3, 3, 4, 4, 8}</code> cũng phải tốn ít nhất <code>2 + 3 + 3 + 4 = 12</code> triệu ⇒ tổng chi phí mọi mạng liên thông đều <code>≥ 5 + 12 = 17</code> triệu! Vậy chi phí nhỏ nhất là <b>17</b> triệu USD.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kiểm chứng độc lập bằng Thuật toán Tham lam Prim lan tỏa từ đỉnh gốc <code>A</code>):</b> Khác với Kruskal nối nhiều cụm rời rạc, <b>Thuật toán Prim</b> luôn duy trì một cây liên thông duy nhất <code>T</code> khởi đầu từ <code>T<sub>0</sub> = {A}</code>; ở mỗi bước luôn chọn tuyến cáp có chi phí nhỏ nhất nối từ một đỉnh <i>bên trong <code>T</code></i> ra một đỉnh <i>bên ngoài <code>T</code></i> để mở rộng <code>T</code> thêm <code>1</code> đỉnh cho tới khi phủ kín cả <code>6</code> trạm:</p>
      <ul>
        <li><b>Lượt 1 từ <code>T = {A}</code>:</b> Các cáp biên nối ra ngoài là <code>{AC(3), AB(4)}</code> ⇒ chọn rẻ nhất <b><code>AC = 3</code></b>, cập nhật <code>T = {A, C}</code>.</li>
        <li><b>Lượt 2 từ <code>T = {A, C}</code>:</b> Các cáp biên ra ngoài là <code>{BC(2), AB(4), CD(5), CE(7)}</code> ⇒ chọn rẻ nhất <b><code>BC = 2</code></b>, cập nhật <code>T = {A, B, C}</code>.</li>
        <li><b>Lượt 3 từ <code>T = {A, B, C}</code>:</b> Cáp <code>AB(4)</code> nay có cả hai đầu trong <code>T</code> nên tự bị loại; các cáp biên sang <code>{D, E, F}</code> là <code>{CD(5), BD(6), CE(7)}</code> ⇒ chọn <b><code>CD = 5</code></b>, cập nhật <code>T = {A, B, C, D}</code>.</li>
        <li><b>Lượt 4 từ <code>T = {A, B, C, D}</code>:</b> Các cáp biên sang <code>{E, F}</code> là <code>{DE(4), CE(7), DF(8)}</code> ⇒ chọn <b><code>DE = 4</code></b>, cập nhật <code>T = {A, B, C, D, E}</code>.</li>
        <li><b>Lượt 5 từ <code>T = {A, B, C, D, E}</code>:</b> Các cáp biên sang đỉnh cuối <code>F</code> là <code>{EF(3), DF(8)}</code> ⇒ chọn <b><code>EF = 3</code></b>, phủ đủ <code>6</code> trạm!</li>
      </ul>
      <div class="math-block">Chi phí cây Prim = AC(3) + BC(2) + CD(5) + DE(4) + EF(3) = 3 + 2 + 5 + 4 + 3 = 17 (triệu USD)</div>
      <p><b>Bước 2 (So sánh hai cây khung của Prim và Kruskal):</b> Dù thứ tự nhặt cạnh của Prim <code>(3, 2, 5, 4, 3)</code> khác thứ tự của Kruskal <code>(2, 3, 3, 4, 5)</code>, tập hợp <code>5</code> cạnh cuối cùng thu được <code>{BC, AC, EF, DE, CD}</code> giống hệt nhau 100%!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hai thuật toán nền tảng nhất của Lý thuyết Đồ thị Trọng số (Kruskal và Prim) cùng hội tụ về đúng một cây khung duy nhất với tổng chi phí nhỏ nhất bằng <b>17</b> triệu USD.</p>
    `
  });

  /* [311-4] L8 • CĐ 15 — Đề 4 (Thử Thách Khó Hơn): Định Lý Mantel–Turán — Số Dây Cáp Tối Đa Của Mạng 13 Máy Chủ Không Chứa Tam Giác */
  upgradeDetailedV26('311-4', {
    finalAnswerHtml: `Đáp số chính thức: Mạng máy chủ lắp được tối đa <b>42 đường cáp</b>. Theo Định lý Mantel–Turán cho đồ thị <code>13</code> đỉnh không chứa tam giác, số cạnh tối đa là <code>⌊13<sup>2</sup> ÷ 4⌋ = 42</code>, đạt được khi chia thành hai nhóm <code>7</code> máy và <code>6</code> máy nối đầy đủ hai phía.`,
    answerCalcHtml: `Với bậc lớn nhất <code>k</code>, chứng minh được <code>E ≤ k(13 − k) = [169 − (2k − 13)<sup>2</sup>]/4 ≤ 168/4 = 42</code>; đạt dấu bằng tại <code>k = 6</code> hoặc <code>7</code> (<code>7 × 6 = 42</code>).`,
    answerVerifyHtml: `Kiểm chứng cấu hình đồ thị hai phía đầy đủ <code>K<sub>7, 6</sub></code>: có đúng <code>7 × 6 = 42</code> đường cáp, và theo Dirichlet mọi bộ <code>3</code> máy đều có <code>≥ 2</code> máy cùng phía không nối nhau (<code>0</code> tam giác).`,
    solutionHtml: `
      <p><b>Bước 1 (Xây dựng cấu hình thực tế đạt <code>42</code> đường cáp không chứa tam giác — Chiều Đủ):</b> Đây là <b>Định lý Mantel (1907)</b> — viên gạch mở đầu lịch sử ngành Lý thuyết Đồ thị Cực trị (sau này tổng quát thành Định lý Turán). Trước hết ta tìm cách bố trí mạng thông minh nhất cho <code>13</code> máy chủ để không bao giờ xuất hiện tam giác <code>K<sub>3</sub></code>:</p>
      <ul>
        <li>Chia <code>13</code> máy chủ thành hai cụm rời nhau có kích thước cân bằng nhất có thể: <b>Cụm Trái gồm <code>7</code> máy</b> và <b>Cụm Phải gồm <code>6</code> máy</b> (<code>7 + 6 = 13</code>).</li>
        <li>Lắp cáp nối mỗi máy ở Cụm Trái với tất cả <code>6</code> máy ở Cụm Phải, và <b>tuyệt đối không lắp cáp nào giữa hai máy nằm trong cùng một cụm</b> (tạo thành <i>đồ thị hai phía đầy đủ <code>K<sub>7, 6</sub></code></i>).</li>
        <li><b>Số lượng cáp lắp được:</b> <code>7 × 6 = 42</code> đường cáp.</li>
        <li><b>Chứng minh <code>0</code> tam giác bằng Dirichlet:</b> Lấy bất kỳ <code>3</code> máy chủ nào trong mạng; vì chỉ có <code>2</code> cụm (Trái và Phải) nên theo Nguyên lý Dirichlet luôn có ít nhất <code>2</code> máy rơi vào cùng một cụm. Giữa hai máy cùng cụm không có cáp nối, nên <code>3</code> máy đó không bao giờ khép thành tam giác! Vậy <code>E<sub>max</sub> ≥ 42</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Cấu hình hai phía cân bằng <code>K<sub>7, 6</sub></code> hoàn toàn hợp lệ và chứng minh kỷ lục <code>E<sub>max</sub> ≥ 42</code>.</p>
      <p><b>Bước 2 (Chứng minh bất đẳng thức chặn trên <code>E ≤ 42</code> qua máy chủ có bậc lớn nhất <code>k</code> — Chiều Cần):</b> Xét một mạng hợp lệ bất kỳ gồm <code>13</code> máy chủ và <code>E</code> đường cáp không chứa tam giác. Gọi <code>A</code> là một máy chủ có nhiều đường cáp cắm vào nhất trong toàn mạng, và đặt số đường cáp của <code>A</code> là <code>k = deg(A)</code> (nhờ tính cực đại của <code>A</code>, <b>mọi máy chủ <code>v</code> trong mạng đều có <code>deg(v) ≤ k</code></b>!):</p>
      <div class="math-block">E ≤ (13 − k) × k = ${frac('169 − (2k − 13)<sup>2</sup>', '4')} ≤ ${frac('169 − 1<sup>2</sup>', '4')} = ${frac('168', '4')} = 42</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi mạng <code>13</code> máy chủ không chứa tam giác đều thỏa mãn bất đẳng thức cứng <code>E ≤ 42</code>.</p>
      <p><b>Bước 3 (Giải thích tường minh từng mắt xích suy luận ở Bước 2 không bỏ qua chi tiết nào):</b></p>
      <ul>
        <li>Chia <code>13</code> máy chủ thành hai tập rời nhau theo quan hệ với <code>A</code>: tập <code>N</code> gồm đúng <code>k</code> máy chủ đang nối trực tiếp với <code>A</code>, và tập <code>R</code> gồm <code>13 − k</code> máy chủ còn lại (tập <code>R</code> chứa chính <code>A</code> cùng các máy không nối với <code>A</code>).</li>
        <li><b>Tính chất trống rỗng của tập <code>N</code>:</b> Giữa hai máy bất kỳ <code>X, Y ∈ N</code> tuyệt đối <b>không được có sợi cáp nào</b>! Bởi vì cả <code>X</code> và <code>Y</code> đều đã nối sẵn với <code>A</code>; nếu có thêm cáp <code>X – Y</code> thì bộ ba <code>A – X – Y</code> tạo ngay thành một tam giác <code>K<sub>3</sub></code> bị cấm!</li>
        <li>Vì không có sợi cáp nào có cả hai đầu nằm trong <code>N</code>, <b>mọi sợi cáp trong toàn mạng (cả <code>E</code> sợi) đều phải có ít nhất một đầu mút nằm trong tập <code>R</code></b>!</li>
        <li>Do đó, tổng số cáp <code>E</code> không thể vượt quá tổng bậc của các đỉnh thuộc tập <code>R</code>: <code>E ≤ ∑<sub>v ∈ R</sub> deg(v)</code>. Vì tập <code>R</code> có <code>13 − k</code> máy và mỗi máy có bậc <code>≤ k</code>, ta suy ra <code>E ≤ (13 − k) × k</code>!</li>
        <li><b>Tìm cực đại nguyên của <code>k(13 − k)</code>:</b> Viết <code>4k(13 − k) = 52k − 4k<sup>2</sup> = 169 − (4k<sup>2</sup> − 52k + 169) = 169 − (2k − 13)<sup>2</sup></code>. Vì <code>k</code> nguyên nên <code>2k</code> chẵn, hiệu <code>2k − 13</code> là <b>số nguyên lẻ</b> (không thể bằng <code>0</code>!), do đó <code>(2k − 13)<sup>2</sup> ≥ 1</code>, kéo theo <code>E ≤ (169 − 1) ÷ 4 = 42</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Kết hợp <code>E<sub>max</sub> ≥ 42</code> (Bước 1) và <code>E ≤ 42</code> (Bước 3) khóa cứng <code>E<sub>max</sub> = 42</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng công thức Mantel tổng quát <code>⌊n<sup>2</sup> / 4⌋</code> trên các cỡ mạng nhỏ: <code>n = 3 → ⌊9/4⌋ = 2</code> cáp; <code>n = 4 → ⌊16/4⌋ = 4</code> cáp (hình chu trình <code>C<sub>4</sub></code>); <code>n = 5 → ⌊25/4⌋ = 6</code> cáp (<code>K<sub>3, 2</sub></code>). Với <code>n = 13</code> máy chủ, số đường cáp tối đa lắp được là <b>42</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh Đại số bằng Bất đẳng thức Tổng bậc trên từng sợi cáp <code>deg(u) + deg(v) ≤ 13</code>):</b> Đây là phép chứng minh Định lý Mantel bằng phương pháp Đếm hai cách kết hợp Cauchy–Schwarz nổi tiếng trên toàn thế giới vì vẻ đẹp gọn gàng của nó! Xét một sợi cáp bất kỳ nối trực tiếp hai máy chủ <code>u</code> và <code>v</code> trong mạng <code>13</code> máy chủ không chứa tam giác:</p>
      <ul>
        <li>Gọi <code>N(u)</code> là tập gồm <code>deg(u)</code> máy nối với <code>u</code>, và <code>N(v)</code> là tập gồm <code>deg(v)</code> máy nối với <code>v</code>.</li>
        <li>Nếu tồn tại một máy chủ <code>w</code> nằm đồng thời trong cả <code>N(u)</code> và <code>N(v)</code>, thì <code>w</code> nối với cả <code>u</code> lẫn <code>v</code> (mà <code>u</code> đã nối với <code>v</code>), tạo ngay thành tam giác <code>u – v – w</code>!</li>
        <li>Vậy <code>N(u) ∩ N(v) = ∅</code> (hai tập hoàn toàn rời nhau trong tổng số <code>13</code> đỉnh), suy ra <code>deg(u) + deg(v) ≤ 13</code> đúng với mọi cạnh <code>uv</code>!</li>
      </ul>
      <p><b>Bước 2 (Cộng bất đẳng thức trên toàn bộ <code>E</code> cạnh và áp dụng Cauchy–Schwarz):</b> Khi cộng <code>deg(u) + deg(v) ≤ 13</code> dọc qua tất cả <code>E</code> cạnh của đồ thị, ở vế trái mỗi đỉnh <code>u</code> xuất hiện đúng <code>deg(u)</code> lần (bằng số cạnh cắm vào <code>u</code>), đóng góp <code>deg(u) × deg(u) = deg(u)<sup>2</sup></code>:</p>
      <div class="math-block">${frac('(∑ deg(u))<sup>2</sup>', '13')} = ${frac('(2E)<sup>2</sup>', '13')} ≤ ∑ deg(u)<sup>2</sup> = ∑<sub>uv ∈ E</sub> [deg(u) + deg(v)] ≤ 13E &nbsp;⇒&nbsp; 4E<sup>2</sup> ≤ 169E &nbsp;⇒&nbsp; E ≤ ${frac('169', '4')} = 42.25</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì số lượng đường cáp <code>E</code> phải là một số nguyên, từ <code>E ≤ 42.25</code> ta thu được ngay <code>E ≤ 42</code>! Kết hợp với cấu hình đồ thị hai phía <code>K<sub>7, 6</sub></code> có <code>7 × 6 = 42</code> cạnh, hai chứng minh độc lập cùng chốt đáp số tối đa <b>42</b> đường cáp.</p>
    `
  });

  /* [316-1] L8 • CĐ 16 — Cây Tìm Kiếm BST & Máy Otomat DFA (ACSL) */
  upgradeDetailedV26('316-1', {
    finalAnswerHtml: `Đáp số chính thức: Tổng độ sâu của 7 nút trên cây BST bằng <b>12</b>. Chèn tuần tự dãy số tạo nút gốc <code>40</code> ở tầng <code>0</code>, cặp <code>(20, 60)</code> ở tầng <code>1</code>, cặp <code>(10, 30)</code> ở tầng <code>2</code> và cặp <code>(25, 35)</code> ở tầng <code>3</code>, cộng lại <code>0 + 2 + 4 + 6 = 12</code>.`,
    answerCalcHtml: `Cộng độ sâu từng tầng của <code>7</code> nút trên cây BST: <code>depth(40) = 0</code>; <code>depth(20, 60) = 1 + 1</code>; <code>depth(10, 30) = 2 + 2</code>; <code>depth(25, 35) = 3 + 3</code> ⇒ tổng <b>12</b>.`,
    answerVerifyHtml: `Đếm ngược theo số con cháu của từng nút tổ tiên trên dãy <code>[40, 20, 60, 10, 30, 25, 35]</code>: nút <code>40</code> có <code>6</code> con cháu, nút <code>20</code> có <code>4</code>, nút <code>30</code> có <code>2</code> ⇒ <code>6 + 4 + 2 = 12</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dựng khung <code>3</code> nút đầu tiên của Cây Tìm Kiếm Nhị Phân <code>BST</code> ở Tầng <code>0</code> và Tầng <code>1</code>):</b> Trong kỳ thi Khoa học Máy tính Mỹ ACSL Intermediate, khi chèn một dãy số vào cây <code>BST</code> khởi đầu rỗng, <b>một nút đã đặt vào đâu thì đứng cố định vĩnh viễn ở đó</b> (không tự xoay cân bằng!), và độ sâu (<code>depth</code>) của một nút được tính bằng số cạnh trên đường đi từ Nút Gốc xuống nút đó (Nút Gốc có <code>depth = 0</code>). Ta chèn lần lượt <code>3</code> số đầu của dãy <code>40, 20, 60, 10, 30, 25, 35</code>:</p>
      <ul>
        <li><b>Chèn số thứ 1 (<code>40</code>):</b> Cây đang rỗng nên <code>40</code> trở thành <b>Nút Gốc</b> ⇒ <code>depth(40) =</code> <b><code>0</code></b>.</li>
        <li><b>Chèn số thứ 2 (<code>20</code>):</b> Bắt đầu từ Gốc <code>40</code>: vì <code>20 &lt; 40</code> nên rẽ sang nhánh con Trái; vị trí con Trái của <code>40</code> đang trống nên gắn <code>20</code> tại đó (đường đi <code>40 → 20</code> dài <code>1</code> cạnh) ⇒ <code>depth(20) =</code> <b><code>1</code></b>.</li>
        <li><b>Chèn số thứ 3 (<code>60</code>):</b> Bắt đầu từ Gốc <code>40</code>: vì <code>60 &gt; 40</code> nên rẽ sang nhánh con Phải; vị trí con Phải của <code>40</code> đang trống nên gắn <code>60</code> tại đó (đường đi <code>40 → 60</code> dài <code>1</code> cạnh) ⇒ <code>depth(60) =</code> <b><code>1</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ba phần tử đầu tiên tạo khung cân đối ở đầu cây gồm Gốc <code>40</code> (độ sâu <code>0</code>), con trái <code>20</code> (độ sâu <code>1</code>) và con phải <code>60</code> (độ sâu <code>1</code>).</p>
      <p><b>Bước 2 (Tổng hợp công thức Tổng độ sâu toàn cây — Internal Path Length):</b> Chèn tiếp <code>4</code> phần tử còn lại <code>10, 30, 25, 35</code> và cộng độ sâu của cả <code>7</code> nút theo từng tầng:</p>
      <div class="math-block">IPL = depth(40) + [depth(20) + depth(60)] + [depth(10) + depth(30)] + [depth(25) + depth(35)] = 0 + (1 + 1) + (2 + 2) + (3 + 3) = 12</div>
      <p>✅ <b>Chốt Bước 2:</b> Độ dài đường đi trong (tổng độ sâu của <code>7</code> nút) bằng <code>12</code>.</p>
      <p><b>Bước 3 (Lần vết tường minh từng phép so sánh của <code>4</code> phần tử tiếp theo <code>10, 30, 25, 35</code>):</b></p>
      <ul>
        <li><b>Chèn số thứ 4 (<code>10</code>):</b> So với Gốc <code>40</code> (<code>10 &lt; 40</code> → rẽ Trái xuống <code>20</code>); so với <code>20</code> (<code>10 &lt; 20</code> → rẽ Trái đang trống) ⇒ gắn <code>10</code> làm con Trái của <code>20</code> (đường đi <code>40 → 20 → 10</code> qua <code>2</code> cạnh) ⇒ <code>depth(10) =</code> <b><code>2</code></b>.</li>
        <li><b>Chèn số thứ 5 (<code>30</code>):</b> So với Gốc <code>40</code> (<code>30 &lt; 40</code> → rẽ Trái xuống <code>20</code>); so với <code>20</code> (<code>30 &gt; 20</code> → rẽ Phải đang trống) ⇒ gắn <code>30</code> làm con Phải của <code>20</code> (đường đi <code>40 → 20 → 30</code> qua <code>2</code> cạnh) ⇒ <code>depth(30) =</code> <b><code>2</code></b>.</li>
        <li><b>Chèn số thứ 6 (<code>25</code>):</b> So với <code>40</code> (<code>25 &lt; 40</code> → sang <code>20</code>); so với <code>20</code> (<code>25 &gt; 20</code> → rẽ Phải gặp <code>30</code> đã chiếm chỗ!); so tiếp với <code>30</code> (<code>25 &lt; 30</code> → rẽ Trái đang trống) ⇒ gắn <code>25</code> làm con Trái của <code>30</code> (đường đi <code>40 → 20 → 30 → 25</code> qua <code>3</code> cạnh) ⇒ <code>depth(25) =</code> <b><code>3</code></b>.</li>
        <li><b>Chèn số thứ 7 (<code>35</code>):</b> So với <code>40</code> (<code>35 &lt; 40</code> → sang <code>20</code>); so với <code>20</code> (<code>35 &gt; 20</code> → sang <code>30</code>); so với <code>30</code> (<code>35 &gt; 30</code> → rẽ Phải đang trống) ⇒ gắn <code>35</code> làm con Phải của <code>30</code> (đường đi <code>40 → 20 → 30 → 35</code> qua <code>3</code> cạnh) ⇒ <code>depth(35) =</code> <b><code>3</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bảy nút có độ sâu lần lượt là <code>0, 1, 1, 2, 2, 3, 3</code>, cộng lại bằng <code>12</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bất biến thứ tự Inorder (<code>Trái → Gốc → Phải</code>) của cây <code>BST</code> vừa dựng: đọc nhánh trái của <code>40</code> ra <code>10, 20, 25, 30, 35</code>, đọc gốc <code>40</code>, đọc nhánh phải <code>60</code> — dãy <code>10 &lt; 20 &lt; 25 &lt; 30 &lt; 35 &lt; 40 &lt; 60</code> tăng nghiêm ngặt không sai một vị trí nào! Đếm lại đủ <code>1 + 2 + 2 + 2 = 7</code> nút với tổng độ sâu <code>0 + 2 + 4 + 6 = 12</code>. Vậy tổng độ sâu của tất cả 7 nút bằng <b>12</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Đếm bằng Hai cách qua Kích thước Cây con — Đổi từ "Độ sâu của con cháu" sang "Số con cháu của tổ tiên"):</b> Trên bất kỳ một cây có gốc nào, độ sâu <code>depth(v)</code> của nút <code>v</code> chính bằng số lượng nút <b>tổ tiên thực sự</b> nằm phía trên <code>v</code>! Do đó khi cộng tổng độ sâu <code>∑ depth(v)</code> trên toàn cây, mỗi cặp <code>(tổ tiên u, hậu duệ v)</code> được đếm đúng <code>1</code> lần — nghĩa là <b>Tổng độ sâu bằng tổng số lượng nút con cháu của tất cả các nút <code>u</code> trên cây</b>!</p>
      <p><b>Bước 2 (Tính số con cháu trực tiếp trên mảng <code>[40, 20, 60, 10, 30, 25, 35]</code> không cần vẽ hình):</b> Trong cây <code>BST</code>, mỗi nút <code>u</code> khi được chèn vào sẽ nhận một "khoảng miền quản lý" <code>(L, R)</code>, và mọi phần tử xuất hiện <i>phía sau <code>u</code></i> trong mảng rơi vào khoảng <code>(L, R)</code> đều chắc chắn trở thành con cháu của <code>u</code>!</p>
      <div class="math-block">∑ depth(v) = ∑ |Con cháu(u)| = |Con cháu(40)| + |Con cháu(20)| + |Con cháu(30)| = 6 + 4 + 2 = 12</div>
      <ul>
        <li><b>Nút <code>40</code></b> quản lý <code>(−∞, +∞)</code>: cả <b><code>6</code></b> số đứng sau <code>40</code> đều là con cháu của <code>40</code>.</li>
        <li><b>Nút <code>20</code></b> quản lý <code>(−∞, 40)</code>: trong các số đứng sau <code>20</code>, có <code>{10, 30, 25, 35}</code> nhỏ hơn <code>40</code> ⇒ <b><code>4</code></b> con cháu; còn nút <code>60</code> quản lý <code>(40, +∞)</code> có <code>0</code> số đứng sau thỏa mãn.</li>
        <li><b>Nút <code>10</code></b> quản lý <code>(−∞, 20)</code> có <code>0</code> con cháu; <b>nút <code>30</code></b> quản lý <code>(20, 40)</code> nhận <code>{25, 35}</code> đứng sau nó ⇒ <b><code>2</code></b> con cháu; hai nút lá cuối <code>25, 35</code> có <code>0</code> con cháu.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số lượng con cháu của cả <code>7</code> nút: <code>6 + 4 + 0 + 0 + 2 + 0 + 0 = 12</code>, khớp tuyệt đối với phép cộng theo tầng ở Cách 1: tổng độ sâu bằng <b>12</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Song ánh kinh điển trong Khoa học Máy tính giữa Tổng độ sâu BST và Số phép so sánh của Quicksort):</b> Khi chèn một phần tử mới vào cây <code>BST</code> và phần tử đó dừng lại ở độ sâu <code>d</code>, nó đã đi qua đúng <code>d</code> cạnh, tức phải thực hiện đúng <b><code>d</code> phép so sánh <code>(&lt; hay &gt;)</code></b> với <code>d</code> nút chốt trên đường đi! Vì vậy tổng độ sâu của cả cây chính là <b>tổng số phép so sánh</b> khi dựng cây, đồng thời trùng khít 100% với tổng số phép so sánh của thuật toán <b>Sắp xếp nhanh Quicksort</b> (chọn phần tử đầu tiên của mảng con làm <i>pivot</i>)!</p>
      <p><b>Bước 2 (Mô phỏng các tầng phân hoạch Quicksort trên mảng <code>[40, 20, 60, 10, 30, 25, 35]</code>):</b></p>
      <ul>
        <li><b>Tầng chốt 1 — Pivot <code>40</code>:</b> So sánh <b><code>6</code></b> phần tử còn lại với <code>40</code>, tách thành mảng trái <code>[20, 10, 30, 25, 35]</code> (nhỏ hơn <code>40</code>) và mảng phải <code>[60]</code> (lớn hơn <code>40</code>; mảng <code>1</code> phần tử tự dừng, tốn <code>0</code> phép so sánh nữa).</li>
        <li><b>Tầng chốt 2 — Pivot đầu mảng trái là <code>20</code>:</b> So sánh <b><code>4</code></b> phần tử còn lại của mảng trái với <code>20</code>, tách thành <code>[10]</code> (dừng) và <code>[30, 25, 35]</code>.</li>
        <li><b>Tầng chốt 3 — Pivot đầu của <code>[30, 25, 35]</code> là <code>30</code>:</b> So sánh <b><code>2</code></b> phần tử còn lại với <code>30</code>, tách thành <code>[25]</code> (dừng) và <code>[35]</code> (dừng).</li>
      </ul>
      <div class="math-block">Tổng số phép so sánh = 6 + 4 + 2 = 12; &nbsp;&nbsp; Chi phí tìm kiếm trung bình 1 khóa trên cây = ${frac('12 + 7', '7')} = ${frac('19', '7')} lượt thăm nút</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong cấu trúc dữ liệu cây tìm kiếm, tổng số nút đi qua khi tìm lần lượt cả <code>7</code> khóa bằng <code>IPL + N = 12 + 7 = 19</code>, tức độ dài đường đi trong <code>IPL = 19 − 7 =</code> <b>12</b>, kiểm chứng chéo hoàn hảo 100%!</p>
    `
  });

  /* [316-2] L8 • CĐ 16 — Đề 2 (ACSL Intermediate & Chuyên Tin): Khôi Phục Duyệt Hậu Tự (Postorder) Từ Duyệt Tiền Tự & Trung Tự */
  upgradeDetailedV26('316-2', {
    finalAnswerHtml: `Đáp số chính thức: Thứ tự duyệt Hậu thứ tự (Postorder) của cây là <b>452631</b>. Gốc toàn cây <code>1</code> ở đầu Preorder chia Inorder thành nhánh trái <code>[4, 2, 5]</code> (hậu tự <code>452</code>) và nhánh phải <code>[6, 3]</code> (hậu tự <code>63</code>), ghép theo <code>Trái → Phải → Gốc</code> ra <code>452631</code>.`,
    answerCalcHtml: `Gốc <code>1</code> tách cây thành nhánh trái (Pre <code>2, 4, 5</code>; In <code>4, 2, 5</code> → Post <code>452</code>) và nhánh phải (Pre <code>3, 6</code>; In <code>6, 3</code> → Post <code>63</code>) ⇒ ghép <code>452 + 63 + 1 = 452631</code>.`,
    answerVerifyHtml: `Duyệt kiểm tra lại cây đã dựng (gốc <code>1</code> có con <code>2, 3</code>; <code>2</code> có con <code>4, 5</code>; <code>3</code> có con trái <code>6</code>): Preorder ra <code>124536</code> và Inorder ra <code>425163</code> khớp đề.`,
    solutionHtml: `
      <p><b>Bước 1 (Xác định Gốc toàn cây từ đầu dãy Preorder và cắt đôi dãy Inorder):</b> Để khôi phục chính xác một cây nhị phân từ hai phép duyệt <b>Tiền thứ tự (Preorder: <code>Gốc → Trái → Phải</code>)</b> = <code>(1, 2, 4, 5, 3, 6)</code> và <b>Trung thứ tự (Inorder: <code>Trái → Gốc → Phải</code>)</b> = <code>(4, 2, 5, 1, 6, 3)</code>, nguyên tắc vàng của Khoa học Máy tính là: <i>Preorder luôn chỉ mặt Nút Gốc ở đầu dãy, còn Inorder dùng Nút Gốc đó làm vách ngăn chia đôi Nhánh Trái và Nhánh Phải</i>!</p>
      <ul>
        <li><b>Tìm Gốc toàn cây:</b> Phần tử đứng đầu tiên của dãy Preorder <code>(<b>1</b>, 2, 4, 5, 3, 6)</code> là số <b><code>1</code></b> ⇒ Nút <code>1</code> là Gốc của toàn cây!</li>
        <li><b>Chia đôi trên dãy Inorder:</b> Định vị số <code>1</code> trong dãy Inorder <code>(4, 2, 5, <b>1</b>, 6, 3)</code>. Toàn bộ <code>3</code> nút nằm bên trái số <code>1</code> là <code>{4, 2, 5}</code> lập thành <b>Cây con Trái của <code>1</code></b>; toàn bộ <code>2</code> nút nằm bên phải số <code>1</code> là <code>{6, 3}</code> lập thành <b>Cây con Phải của <code>1</code></b>!</li>
        <li><b>Cắt tương ứng trên dãy Preorder:</b> Vì Cây con Trái có <code>3</code> nút, ngay sau gốc <code>1</code> trong Preorder ta đếm lấy đúng <code>3</code> phần tử kế tiếp là <code>(2, 4, 5)</code> làm Preorder của Cây con Trái, và <code>2</code> phần tử cuối cùng <code>(3, 6)</code> làm Preorder của Cây con Phải!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Gốc toàn cây là <code>1</code>; Cây con Trái có <code>(Pre = [2, 4, 5], In = [4, 2, 5])</code>; Cây con Phải có <code>(Pre = [3, 6], In = [6, 3])</code>.</p>
      <p><b>Bước 2 (Thiết lập công thức ghép nối cho phép duyệt Hậu thứ tự Postorder <code>Trái → Phải → Gốc</code>):</b> Theo định nghĩa phép duyệt Hậu thứ tự, tại mỗi nút ta phải duyệt trọn vẹn Cây con Trái, sau đó duyệt trọn vẹn Cây con Phải, và cuối cùng mới ghi tên Nút Gốc:</p>
      <div class="math-block">Postorder(Toàn cây) = Postorder(Nhánh Trái: 4, 5, 2) + Postorder(Nhánh Phải: 6, 3) + Gốc(1) = 452631</div>
      <p>✅ <b>Chốt Bước 2:</b> Chuỗi Hậu thứ tự hoàn chỉnh ghép từ ba khối <code>"452" + "63" + "1"</code> là <code>452631</code>.</p>
      <p><b>Bước 3 (Giải đệ quy tường minh từng nhánh con để tránh bẫy nhầm con Trái / con Phải ở nút <code>3</code>):</b></p>
      <ul>
        <li><b>Giải Cây con Trái <code>(Pre = [2, 4, 5], In = [4, 2, 5])</code>:</b>
          <br/>– Phần tử đầu của <code>Pre</code> là <b><code>2</code></b> ⇒ nút <code>2</code> là gốc của nhánh Trái.
          <br/>– Đặt <code>2</code> vào <code>In = [4, <b>2</b>, 5]</code>: bên trái số <code>2</code> có <code>[4]</code> nên <b><code>4</code> là con Trái của <code>2</code></b> (nút lá); bên phải số <code>2</code> có <code>[5]</code> nên <b><code>5</code> là con Phải của <code>2</code></b> (nút lá).
          <br/>– Duyệt nhánh này theo Postorder (<code>Trái → Phải → Gốc</code>): thăm con trái <code>4</code> → thăm con phải <code>5</code> → thăm gốc nhánh <code>2</code> ⇒ thu được chuỗi <b><code>452</code></b>.</li>
        <li><b>Giải Cây con Phải <code>(Pre = [3, 6], In = [6, 3])</code>:</b>
          <br/>– Phần tử đầu của <code>Pre</code> là <b><code>3</code></b> ⇒ nút <code>3</code> là gốc của nhánh Phải.
          <br/>– Đặt <code>3</code> vào <code>In = [6, <b>3</b>]</code>: số <code>6</code> đứng ở <b>bên trái</b> số <code>3</code> nên <b><code>6</code> là con Trái của <code>3</code></b>, còn nhánh con Phải của <code>3</code> là rỗng!
          <br/>– Duyệt nhánh này theo Postorder (<code>Trái → Phải → Gốc</code>): thăm con trái <code>6</code> → con phải rỗng bỏ qua → thăm gốc nhánh <code>3</code> ⇒ thu được chuỗi <b><code>63</code></b>.</li>
        <li>Ghép theo công thức Bước 2: <code>452</code> nối với <code>63</code> nối với gốc toàn cây <code>1</code> cho chuỗi 6 chữ số liền nhau <code>452631</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cây nhị phân duy nhất đã được khôi phục trọn vẹn từng cạnh nối, xuất ra chuỗi Postorder <code>452631</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng ngược trên cây vừa dựng (<code>1</code> có con trái <code>2</code>, con phải <code>3</code>; <code>2</code> có con trái <code>4</code>, con phải <code>5</code>; <code>3</code> có con trái <code>6</code>): đọc theo Preorder (<code>Gốc–Trái–Phải</code>) được <code>1 → (2 → 4 → 5) → (3 → 6) = 1, 2, 4, 5, 3, 6</code> (khớp 100% đề!); đọc theo Inorder (<code>Trái–Gốc–Phải</code>) được <code>(4 → 2 → 5) → 1 → (6 → 3) = 4, 2, 5, 1, 6, 3</code> (khớp 100% đề!). Vậy đáp số là <b>452631</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thuật toán Chia để trị cắt lát mảng <code>F(Pre, In)</code> không cần vẽ sơ đồ cây):</b> Trong lập trình thi đấu Chuyên Tin, ta viết hàm đệ quy biến đổi trực tiếp hai mảng <code>Pre</code> và <code>In</code> thành chuỗi <code>Post</code> mà không cần cấp phát bộ nhớ dựng nút cây! Quy tắc cơ sở: <code>F([], []) = ""</code> (rỗng) và <code>F([x], [x]) = "x"</code> (1 phần tử). Với mảng từ <code>2</code> phần tử trở lên, lấy phần tử đầu <code>r = Pre[0]</code>, đếm số phần tử <code>L</code> đứng trước <code>r</code> trong mảng <code>In</code> để cắt <code>Pre</code> và <code>In</code> thành hai nửa độ dài <code>L</code> và <code>(n − 1 − L)</code>.</p>
      <p><b>Bước 2 (Thực thi từng lời gọi hàm đệ quy từ tầng ngoài vào tầng lá):</b></p>
      <div class="math-block">F([1,2,4,5,3,6], [4,2,5,1,6,3]) = F([2,4,5], [4,2,5]) + F([3,6], [6,3]) + "1" = "452" + "63" + "1" = "452631"</div>
      <ul>
        <li><b>Tầng 0:</b> <code>r = 1</code>; trong <code>In = [4, 2, 5, <b>1</b>, 6, 3]</code> phía trước <code>1</code> có <code>L = 3</code> số ⇒ lấy <code>3</code> số sau <code>1</code> của <code>Pre</code> là <code>[2, 4, 5]</code> ghép với <code>[4, 2, 5]</code>, và phần đuôi <code>[3, 6]</code> ghép với <code>[6, 3]</code>, đẩy <code>"1"</code> xuống cuối cùng!</li>
        <li><b>Tầng 1a:</b> <code>F([2, 4, 5], [4, 2, 5])</code> có <code>r = 2</code>, trước <code>2</code> trong <code>In</code> có <code>L = 1</code> số <code>[4]</code> ⇒ trả về <code>F([4], [4]) + F([5], [5]) + "2" = "4" + "5" + "2" = "452"</code>.</li>
        <li><b>Tầng 1b:</b> <code>F([3, 6], [6, 3])</code> có <code>r = 3</code>, trước <code>3</code> trong <code>In</code> có <code>L = 1</code> số <code>[6]</code> và sau <code>3</code> có <code>0</code> số ⇒ trả về <code>F([6], [6]) + F([], []) + "3" = "6" + "" + "3" = "63"</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ghép kết quả trả về của hai nhánh con với gốc: <code>"452" + "63" + "1" = "452631"</code> (đủ <code>6</code> chữ số phân biệt từ <code>1</code> đến <code>6</code>, gốc toàn cây đứng cuối cùng). Thuật toán đệ quy mảng xác nhận 100% đáp số <b>452631</b>.</p>
    `
  });

  /* [316-3] L8 • CĐ 16 — Đề 3 (ACSL Finite State Automata — FSA): Máy Otomat Hữu Hạn 3 Trạng Thái Kiểm Tra Số Nhị Phân Chia Hết Cho 3 */
  upgradeDetailedV26('316-3', {
    finalAnswerHtml: `Đáp số chính thức: Sau khi đọc xong bit cuối cùng, máy dừng ở trạng thái <code>S<sub>k</sub></code> với chỉ số <b>0</b> (tức <code>S<sub>0</sub></code>). Lần vết 7 bit của xâu <code>1101001</code> theo <code>(2r + b) mod 3</code> kết thúc tại <code>r = 0</code>, khớp với giá trị thập phân <code>105 = 3 × 35</code> chia hết cho <code>3</code>.`,
    answerCalcHtml: `Tính <code>r ← (2r + b) mod 3</code> từ <code>r = 0</code> qua <code>7</code> bit <code>1, 1, 0, 1, 0, 0, 1</code>: chỉ số <code>r</code> đi qua <code>1 → 0 → 0 → 1 → 2 → 1 → 0</code> ⇒ <b>0</b>.`,
    answerVerifyHtml: `Đổi xâu nhị phân <code>1101001<sub>(2)</sub></code> sang thập phân: <code>64 + 32 + 0 + 8 + 0 + 0 + 1 = 105 = 3 × 35</code> chia cho <code>3</code> dư <b>0</b> nên máy dừng tại <code>S<sub>0</sub></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Lập bảng hàm chuyển trạng thái <code>δ(S<sub>r</sub>, b) = S<sub>(2r + b) mod 3</sub></code> cho cả 3 trạng thái):</b> Trong lý thuyết Otomat và Ngôn ngữ hình thức của kỳ thi ACSL Intermediate, Máy Trạng Thái Hữu Hạn Đơn Định (<code>DFA</code>) hoạt động hoàn toàn tất định: tại mỗi bước, chỉ dựa vào trạng thái hiện tại <code>S<sub>r</sub></code> (<code>r ∈ {0, 1, 2}</code>) và đúng <code>1</code> ký tự bit vừa đọc <code>b ∈ {0, 1}</code>, máy nhảy sang trạng thái kế tiếp xác định duy nhất. Ta kiểm tra bảng tra cứu cho cả <code>3</code> trạm:</p>
      <ul>
        <li><b>Tại trạm <code>S<sub>0</sub></code> (<code>r = 0</code>):</b> Đọc <code>b = 0</code> cho <code>(2 × 0 + 0) mod 3 = 0 → S<sub>0</sub></code>; đọc <code>b = 1</code> cho <code>(2 × 0 + 1) mod 3 = 1 → S<sub>1</sub></code>.</li>
        <li><b>Tại trạm <code>S<sub>1</sub></code> (<code>r = 1</code>):</b> Đọc <code>b = 0</code> cho <code>(2 × 1 + 0) mod 3 = 2 → S<sub>2</sub></code>; đọc <code>b = 1</code> cho <code>(2 × 1 + 1) mod 3 = 3 mod 3 = 0 → S<sub>0</sub></code>.</li>
        <li><b>Tại trạm <code>S<sub>2</sub></code> (<code>r = 2</code>):</b> Đọc <code>b = 0</code> cho <code>(2 × 2 + 0) mod 3 = 4 mod 3 = 1 → S<sub>1</sub></code>; đọc <code>b = 1</code> cho <code>(2 × 2 + 1) mod 3 = 5 mod 3 = 2 → S<sub>2</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bảng chuyển trạng thái đã được xác lập rõ ràng cho cả <code>3 × 2 = 6</code> cặp <code>(trạng thái, bit đọc)</code>.</p>
      <p><b>Bước 2 (Sơ đồ đường đi qua <code>7</code> nhịp đọc xâu nhị phân <code>1101001</code> từ trái sang phải):</b> Đặt đầu đọc tại trạm xuất phát <code>S<sub>0</sub></code> và đẩy tuần tự <code>7</code> bit <code>1, 1, 0, 1, 0, 0, 1</code> vào máy:</p>
      <div class="math-block">S<sub>0</sub> —(1)→ S<sub>1</sub> —(1)→ S<sub>0</sub> —(0)→ S<sub>0</sub> —(1)→ S<sub>1</sub> —(0)→ S<sub>2</sub> —(0)→ S<sub>1</sub> —(1)→ S<sub>0</sub> &nbsp;⇒&nbsp; Đích cuối S<sub>0</sub> (k = 0)</div>
      <p>✅ <b>Chốt Bước 2:</b> Sau đúng <code>7</code> bước chuyển tiếp, máy Otomat kết thúc hành trình ngay tại trạm <code>S<sub>0</sub></code>.</p>
      <p><b>Bước 3 (Giải trình chi tiết từng nhịp cập nhật chỉ số <code>r</code> để không bao giờ trượt bit):</b></p>
      <ul>
        <li><b>Nhịp 1 — Đọc bit thứ 1 (<code>b = 1</code>):</b> Từ <code>r = 0</code> tính <code>(2 × 0 + 1) mod 3 = 1</code> ⇒ máy sang <b><code>S<sub>1</sub></code></b>.</li>
        <li><b>Nhịp 2 — Đọc bit thứ 2 (<code>b = 1</code>):</b> Từ <code>r = 1</code> tính <code>(2 × 1 + 1) mod 3 = 3 mod 3 = 0</code> ⇒ máy về <b><code>S<sub>0</sub></code></b>.</li>
        <li><b>Nhịp 3 — Đọc bit thứ 3 (<code>b = 0</code>):</b> Từ <code>r = 0</code> tính <code>(2 × 0 + 0) mod 3 = 0</code> ⇒ máy đứng tại <b><code>S<sub>0</sub></code></b>.</li>
        <li><b>Nhịp 4 — Đọc bit thứ 4 (<code>b = 1</code>):</b> Từ <code>r = 0</code> tính <code>(2 × 0 + 1) mod 3 = 1</code> ⇒ máy sang <b><code>S<sub>1</sub></code></b>.</li>
        <li><b>Nhịp 5 — Đọc bit thứ 5 (<code>b = 0</code>):</b> Từ <code>r = 1</code> tính <code>(2 × 1 + 0) mod 3 = 2</code> ⇒ máy sang <b><code>S<sub>2</sub></code></b>.</li>
        <li><b>Nhịp 6 — Đọc bit thứ 6 (<code>b = 0</code>):</b> Từ <code>r = 2</code> tính <code>(2 × 2 + 0) mod 3 = 4 mod 3 = 1</code> ⇒ máy sang <b><code>S<sub>1</sub></code></b>.</li>
        <li><b>Nhịp 7 — Đọc bit thứ 7 cuối cùng (<code>b = 1</code>):</b> Từ <code>r = 1</code> tính <code>(2 × 1 + 1) mod 3 = 3 mod 3 = 0</code> ⇒ máy dừng tại <b><code>S<sub>0</sub></code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trạng thái kết thúc của máy là <code>S<sub>0</sub></code>, ứng với chỉ số <code>k = 0</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Giải mã ý nghĩa số học thật sự của chiếc máy <code>DFA</code> này: khi đọc một số nhị phân từ trái sang phải, mỗi lần ghép thêm một bit <code>b</code> vào bên phải một tiền tố có giá trị <code>N</code> thì giá trị thập phân mới là <code>N' = 2N + b</code>! Do đó công thức <code>r' = (2r + b) mod 3</code> chính là bất biến lưu giữ <b>số dư của số nhị phân khi chia cho <code>3</code></b>! Đổi <code>1101001<sub>(2)</sub></code> sang hệ thập phân: <code>1×2<sup>6</sup> + 1×2<sup>5</sup> + 0×2<sup>4</sup> + 1×2<sup>3</sup> + 0×2<sup>2</sup> + 0×2<sup>1</sup> + 1×2<sup>0</sup> = 64 + 32 + 8 + 1 = 105 = 3 × 35</code> chia hết cho <code>3</code> (dư <code>0</code>, khớp 100% với <code>S<sub>0</sub></code>!). Vậy chỉ số <code>k</code> bằng <b>0</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh quy nạp Bất biến <code>k = N mod 3</code> và Dấu hiệu chia hết đan dấu trên hệ nhị phân):</b> Không cần mô phỏng từng bước nhảy trên đồ thị 3 đỉnh, một khi nhận ra cấu trúc đại số <code>r' = (2r + b) mod 3</code> của máy <code>DFA</code>, ta có thể tính thẳng trạng thái đích cho xâu nhị phân dài hàng trăm bit chỉ trong vài giây! Thật vậy, bằng quy nạp theo độ dài tiền tố: ở đầu xâu giá trị <code>N<sub>0</sub> = 0 ≡ 0 (mod 3)</code> ứng với <code>S<sub>0</sub></code>; nếu sau <code>m</code> bit máy ở <code>S<sub>r</sub></code> với <code>r = N<sub>m</sub> mod 3</code> thì sau bit <code>m + 1</code> giá trị số là <code>N<sub>m + 1</sub> = 2N<sub>m</sub> + b ≡ 2r + b (mod 3)</code>!</p>
      <p><b>Bước 2 (Áp dụng Dấu hiệu Tổng đan dấu <code>2<sup>i</sup> ≡ (−1)<sup>i</sup> (mod 3)</code> giống hệt chia cho <code>11</code> ở hệ thập phân):</b> Vì <code>2 ≡ −1 (mod 3)</code>, một chữ số nhị phân <code>b<sub>i</sub></code> đứng ở hàng <code>2<sup>i</sup></code> (đếm từ phải sang trái bắt đầu từ <code>i = 0</code>) có trọng số theo mô-đun <code>3</code> là <code>(−1)<sup>i</sup></code> (tức <code>+1</code> ở các hàng chẵn <code>2<sup>0</sup>, 2<sup>2</sup>, 2<sup>4</sup>, 2<sup>6</sup></code> và <code>−1</code> ở các hàng lẻ <code>2<sup>1</sup>, 2<sup>3</sup>, 2<sup>5</sup></code>):</p>
      <div class="math-block">N = 1101001<sub>(2)</sub> ≡ (+1) − 1 + 0 − 1 + 0 − 0 + (+1) = (1 + 0 + 0 + 1) − (1 + 1 + 0) = 2 − 2 = 0 (mod 3)</div>
      <ul>
        <li>Cộng các bit ở vị trí bậc chẵn <code>(i = 0, 2, 4, 6)</code>: <code>1 + 0 + 0 + 1 = 2</code>.</li>
        <li>Cộng các bit ở vị trí bậc lẻ <code>(i = 1, 3, 5)</code>: <code>0 + 1 + 1 = 2</code>. Hiệu số <code>2 − 2 = 0 ≡ 0 (mod 3)</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Số dư bằng <code>0</code> khẳng định ngay lập tức máy dừng ở trạng thái <code>S<sub>0</sub></code>, tức chỉ số <code>k =</code> <b>0</b>, trùng khít 100% với bảng mô phỏng <code>7</code> nhịp ở Cách 1!</p>
    `
  });

  /* [316-4] L8 • CĐ 16 — Đề 4 (Thử Thách Khó Hơn — ACSL FSA & ZIO): Đếm Số Xâu Nhị Phân 6-Bit Bị Máy Otomat Đưa Vào Trạng Thái Bẫy TỪ CHỐI! */
  upgradeDetailedV26('316-4', {
    finalAnswerHtml: `Đáp số chính thức: Trong 64 xâu nhị phân 6-bit, có đúng <b>43 xâu</b> bị máy từ chối. Máy DFA chỉ rơi vào bẫy <code>C</code> khi gặp cặp bit <code>"11"</code>; theo quy hoạch động Fibonacci có <code>21</code> xâu 6-bit không chứa <code>"11"</code> được chấp nhận, nên số xâu bị từ chối là <code>64 − 21 = 43</code>.`,
    answerCalcHtml: `Chạy bảng quy hoạch động <code>(a, b, c)</code> từ <code>(1, 0, 0)</code> qua <code>6</code> bước: <code>(1, 1, 0) → (2, 1, 1) → (3, 2, 3) → (5, 3, 8) → (8, 5, 19) → (13, 8, 43)</code> ⇒ <b>43</b> xâu.`,
    answerVerifyHtml: `Đếm phần bù số xâu không chứa <code>"11"</code> theo dãy Fibonacci: <code>2, 3, 5, 8, 13, 21</code> xâu hợp lệ ở bậc <code>6</code>, suy ra số xâu bị từ chối là <code>2<sup>6</sup> − 21 = 64 − 21 = 43</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập hệ phương trình Quy hoạch động trên Otomat theo các mũi tên đi vào từng trạm):</b> Gọi <code>a<sub>k</sub>, b<sub>k</sub>, c<sub>k</sub></code> lần lượt là số lượng xâu nhị phân có độ dài <code>k</code> bit đưa máy từ trạng thái khởi đầu <code>A</code> đến kết thúc tại trạng thái <code>A</code>, trạng thái <code>B</code> và trạng thái bẫy <code>C</code>. Để lập công thức truy hồi chính xác không bao giờ nhầm, ta nhìn vào các <b>cung mũi tên đi VÀO</b> mỗi trạng thái ở bước đọc bit thứ <code>k</code> (dựa trên luật đề bài <code>A: 0→A, 1→B</code>; <code>B: 0→A, 1→C</code>; <code>C: 0→C, 1→C</code>):</p>
      <ul>
        <li><b>Các đường đi vào trạm <code>A</code>:</b> Hoặc bước trước đang ở <code>A</code> rồi đọc bit <code>0</code>, hoặc bước trước đang ở <code>B</code> rồi đọc bit <code>0</code> ⇒ <code>a<sub>k</sub> = a<sub>k − 1</sub> + b<sub>k − 1</sub></code>.</li>
        <li><b>Các đường đi vào trạm <code>B</code>:</b> Chỉ có duy nhất một đường từ trạm <code>A</code> đọc bit <code>1</code> ⇒ <code>b<sub>k</sub> = a<sub>k − 1</sub></code>.</li>
        <li><b>Các đường đi vào trạm bẫy <code>C</code>:</b> Gồm các xâu vừa mới sập bẫy từ trạm <code>B</code> khi đọc bit <code>1</code> (<code>b<sub>k − 1</sub></code> xâu), CỘNG VỚI các xâu đã nằm sẵn trong bẫy <code>C</code> từ bước trước rồi nối thêm bit <code>0</code> hoặc bit <code>1</code> (mỗi xâu cũ trong <code>C</code> sinh ra <b><code>2</code> xâu mới</b> vẫn bị giam ở <code>C</code>!) ⇒ <code>c<sub>k</sub> = b<sub>k − 1</sub> + 2c<sub>k − 1</sub></code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hệ truy hồi tuyến tính 3 biến của máy <code>DFA</code> là <code>a<sub>k</sub> = a<sub>k − 1</sub> + b<sub>k − 1</sub></code>, <code>b<sub>k</sub> = a<sub>k − 1</sub></code> và <code>c<sub>k</sub> = b<sub>k − 1</sub> + 2c<sub>k − 1</sub></code>.</p>
      <p><b>Bước 2 (Xác định trạng thái cơ sở tại <code>k = 0</code> và biểu diễn kết quả tại <code>k = 6</code>):</b> Khi chưa đọc bit nào (<code>k = 0</code>, có duy nhất <code>1</code> xâu rỗng), máy đứng tại trạm xuất phát <code>A</code> nên bộ ba khởi tạo là <code>(a<sub>0</sub>, b<sub>0</sub>, c<sub>0</sub>) = (1, 0, 0)</code>:</p>
      <div class="math-block">(a<sub>0</sub>, b<sub>0</sub>, c<sub>0</sub>) = (1, 0, 0) &nbsp;→&nbsp; (1, 1, 0) &nbsp;→&nbsp; (2, 1, 1) &nbsp;→&nbsp; (3, 2, 3) &nbsp;→&nbsp; (5, 3, 8) &nbsp;→&nbsp; (8, 5, 19) &nbsp;→&nbsp; (13, 8, 43)</div>
      <p>✅ <b>Chốt Bước 2:</b> Chạy bảng quy hoạch động đến độ dài <code>k = 6</code> bit thu được <code>a<sub>6</sub> = 13</code>, <code>b<sub>6</sub> = 8</code> và số xâu bị từ chối <code>c<sub>6</sub> = 43</code>.</p>
      <p><b>Bước 3 (Tính toán tường minh từng dòng từ <code>k = 1</code> đến <code>k = 6</code> kèm chốt kiểm tra tổng <code>2<sup>k</sup></code>):</b> Ở mỗi dòng <code>k</code>, tổng <code>a<sub>k</sub> + b<sub>k</sub> + c<sub>k</sub></code> bắt buộc phải bằng tổng số xâu nhị phân độ dài <code>k</code> là <code>2<sup>k</sup></code> (đây là chốt tự kiểm lỗi số học ngay trong lúc tính!):</p>
      <ul>
        <li><b>Tại <code>k = 1</code>:</b> <code>a<sub>1</sub> = 1 + 0 = 1</code>; &nbsp; <code>b<sub>1</sub> = 1</code>; &nbsp; <code>c<sub>1</sub> = 0 + 2(0) = 0</code>. <i>(Kiểm tra tổng: <code>1 + 1 + 0 = 2 = 2<sup>1</sup></code> ✓)</i>.</li>
        <li><b>Tại <code>k = 2</code>:</b> <code>a<sub>2</sub> = 1 + 1 = 2</code>; &nbsp; <code>b<sub>2</sub> = 1</code>; &nbsp; <code>c<sub>2</sub> = 1 + 2(0) = 1</code>. <i>(Kiểm tra tổng: <code>2 + 1 + 1 = 4 = 2<sup>2</sup></code> ✓ — xâu vào <code>C</code> là <code>11</code>)</i>.</li>
        <li><b>Tại <code>k = 3</code>:</b> <code>a<sub>3</sub> = 2 + 1 = 3</code>; &nbsp; <code>b<sub>3</sub> = 2</code>; &nbsp; <code>c<sub>3</sub> = 1 + 2(1) = 3</code>. <i>(Kiểm tra tổng: <code>3 + 2 + 3 = 8 = 2<sup>3</sup></code> ✓)</i>.</li>
        <li><b>Tại <code>k = 4</code>:</b> <code>a<sub>4</sub> = 3 + 2 = 5</code>; &nbsp; <code>b<sub>4</sub> = 3</code>; &nbsp; <code>c<sub>4</sub> = 2 + 2(3) = 8</code>. <i>(Kiểm tra tổng: <code>5 + 3 + 8 = 16 = 2<sup>4</sup></code> ✓)</i>.</li>
        <li><b>Tại <code>k = 5</code>:</b> <code>a<sub>5</sub> = 5 + 3 = 8</code>; &nbsp; <code>b<sub>5</sub> = 5</code>; &nbsp; <code>c<sub>5</sub> = 3 + 2(8) = 19</code>. <i>(Kiểm tra tổng: <code>8 + 5 + 19 = 32 = 2<sup>5</sup></code> ✓)</i>.</li>
        <li><b>Tại <code>k = 6</code>:</b> <code>a<sub>6</sub> = 8 + 5 = 13</code>; &nbsp; <code>b<sub>6</sub> = 8</code>; &nbsp; <code>c<sub>6</sub> = 5 + 2(19) = 5 + 38 = 43</code>. <i>(Kiểm tra tổng: <code>13 + 8 + 43 = 64 = 2<sup>6</sup></code> ✓)</i>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số xâu 6-bit kết thúc ở trạng thái bẫy từ chối <code>C</code> chính xác bằng <code>c<sub>6</sub> = 43</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu trực tiếp các bậc nhỏ bằng liệt kê tay: ở <code>k = 2</code> chỉ có <code>1</code> xâu <code>11</code> bị từ chối (<code>c<sub>2</sub> = 1</code>); ở <code>k = 3</code> các xâu vào <code>C</code> là <code>{011, 110, 111}</code> gồm đúng <code>3</code> xâu (<code>c<sub>3</sub> = 3</code>); ở <code>k = 4</code> gồm <code>{0011, 0110, 0111, 1011, 1100, 1101, 1110, 1111}</code> đúng <code>8</code> xâu (<code>c<sub>4</sub> = 8</code>!). Vậy ở độ dài <code>6</code> bit, có chính xác <b>43</b> xâu bị máy từ chối.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải mã Ngôn ngữ chính quy của máy <code>DFA</code> — Bộ lọc phát hiện mẫu cấm <code>"11"</code>):</b> Thay vì tính cột <code>c<sub>k</sub></code>, ta đọc ý nghĩa logic của <code>3</code> trạng thái: trạm <code>A</code> nhớ rằng <i>"chưa từng phạm lỗi và bit liền trước không phải <code>1</code>"</i>; khi gặp một bit <code>1</code>, máy chuyển sang trạm cảnh báo <code>B</code> (<i>"bit liền trước vừa là <code>1</code>"</i>). Tại <code>B</code>, nếu gặp <code>0</code> máy quay về <code>A</code> an toàn, nhưng nếu gặp thêm <code>1</code> ngay lập tức (tức xuất hiện <b>hai bit <code>1</code> đứng liền kề nhau <code>"11"</code></b>!) thì máy rơi xuống hố đen <code>C</code> không bao giờ thoát ra được! Vậy một xâu <b>được chấp nhận</b> (dừng ở <code>A</code> hoặc <code>B</code>) khi và chỉ khi nó <b>không chứa xâu con <code>"11"</code></b>!</p>
      <p><b>Bước 2 (Đếm số xâu 6-bit không chứa <code>"11"</code> bằng Dãy Fibonacci rồi lấy Phần bù từ <code>2<sup>6</sup> = 64</code>):</b> Gọi <code>S<sub>k</sub></code> là số xâu nhị phân độ dài <code>k</code> không có hai số <code>1</code> kề nhau. Phân loại theo bit mở đầu của xâu:</p>
      <ul>
        <li>Nếu xâu bắt đầu bằng <code>0...</code>: <code>k − 1</code> vị trí còn lại là một xâu hợp lệ bất kỳ độ dài <code>k − 1</code> ⇒ có <code>S<sub>k − 1</sub></code> xâu.</li>
        <li>Nếu xâu bắt đầu bằng <code>1...</code>: để tránh <code>"11"</code>, bit thứ hai bắt buộc phải là <code>0</code> (dạng <code>10...</code>), còn <code>k − 2</code> vị trí sau chọn hợp lệ tự do ⇒ có <code>S<sub>k − 2</sub></code> xâu.</li>
      </ul>
      <div class="math-block">S<sub>k</sub> = S<sub>k − 1</sub> + S<sub>k − 2</sub> &nbsp;với&nbsp; S<sub>1</sub> = 2, S<sub>2</sub> = 3 &nbsp;⇒&nbsp; S<sub>3</sub> = 5, S<sub>4</sub> = 8, S<sub>5</sub> = 13, S<sub>6</sub> = 21 &nbsp;⇒&nbsp; Bị từ chối = 2<sup>6</sup> − 21 = 64 − 21 = 43</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Để ý rằng <code>S<sub>6</sub> = 21</code> chính là tổng hai trạng thái hợp lệ <code>a<sub>6</sub> + b<sub>6</sub> = 13 + 8 = 21</code> ở Cách 1! Lấy tổng không gian mẫu <code>64</code> xâu trừ đi <code>21</code> xâu hợp lệ cho ngay <code>64 − 21 = 43</code> xâu chứa <code>"11"</code> bị từ chối, kiểm chứng hoàn hảo đáp số <b>43</b> xâu.</p>
    `
  });
})();
