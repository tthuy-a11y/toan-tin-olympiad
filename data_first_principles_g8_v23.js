/* V23 — LỜI GIẢI & Ý TƯỞNG DẠY TỪ GỐC KHỐI LỚP 8 (64 ĐỀ: 301-1 .. 316-4) */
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
     CHUYÊN ĐỀ 301 (L8 • CĐ 01): ĐỒNG DƯ LŨY THỪA & CHU KỲ
     ========================================================================== */

  upgradeExam('301-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu <code>a mod 10</code> đơn giản là <b>số dư khi chia <code>a</code> cho <code>10</code></b> (cũng chính là chữ số hàng đơn vị của <code>a</code>, ví dụ <code>27 mod 10 = 7</code>). Ký hiệu đồng dư <code>A ≡ B (mod 10)</code> đọc là "<code>A</code> và <code>B</code> có cùng số dư khi chia cho <code>10</code>" (ví dụ <code>49 ≡ 9 (mod 10)</code>), còn dấu <code>⋮</code> nghĩa là "chia hết cho".</p>
      <p><b>Câu hỏi mở đường:</b> Nếu tính trực tiếp <code>2<sup>2026</sup></code> hay <code>7<sup>2026</sup></code>, kết quả dài tới hàng trăm, hàng nghìn chữ số nên không máy tính cầm tay nào hiển thị hết. Hơn nữa, một bẫy rất hay gặp là tưởng mọi lũy thừa mũ 4 đều tận cùng bằng <code>1</code> (thực tế <code>2<sup>4</sup> = 16</code> tận cùng bằng <code>6</code> chứ không phải <code>1</code>!).</p>
      <p><b>Chìa khóa mở bài toán:</b> Chữ số tận cùng của một tích chỉ phụ thuộc vào các chữ số tận cùng. Khi nhân lặp một cơ số từ mũ <code>1</code> trở đi, chữ số hàng đơn vị luôn lặp lại đúng sau mỗi <b><code>4</code> nhịp</b>. Chỉ cần chia số mũ <code>2026</code> cho <code>4</code> lấy số dư trong tập <code>{1, 2, 3, 4}</code> là hạ được bậc mũ khổng lồ xuống mũ cực nhỏ!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Khám phá quy luật lặp 4 nhịp của chữ số tận cùng):</b> Ta thử viết chữ số tận cùng của vài lũy thừa đầu tiên cho ba cơ số <code>2, 3, 7</code>:</p>
      <ul>
        <li>Cơ số <code>2</code>: <code>2<sup>1</sup> = 2</code>, <code>2<sup>2</sup> = 4</code>, <code>2<sup>3</sup> = 8</code>, <code>2<sup>4</sup> = 16</code> (tận cùng <code>6</code>), <code>2<sup>5</sup> = 32</code> (quay lại tận cùng <code>2</code>!). Chu kỳ 4 chữ số tận cùng là <code>(2, 4, 8, 6)</code>.</li>
        <li>Cơ số <code>3</code>: <code>3<sup>1</sup> = 3</code>, <code>3<sup>2</sup> = 9</code>, <code>3<sup>3</sup> = 27</code> (tận cùng <code>7</code>), <code>3<sup>4</sup> = 81</code> (tận cùng <code>1</code>), <code>3<sup>5</sup> = 243</code> (quay lại <code>3</code>). Chu kỳ 4 nhịp là <code>(3, 9, 7, 1)</code>.</li>
        <li>Cơ số <code>7</code>: <code>7<sup>1</sup> = 7</code>, <code>7<sup>2</sup> = 49</code> (tận cùng <code>9</code>), <code>7<sup>3</sup> = 343</code> (tận cùng <code>3</code>), <code>7<sup>4</sup> = 2401</code> (tận cùng <code>1</code>). Chu kỳ 4 nhịp là <code>(7, 9, 3, 1)</code>.</li>
      </ul>
      <p><i>Bản chất đại số:</i> Với mọi số mũ nguyên dương <code>k ≥ 1</code>, cứ tăng mũ thêm <code>4</code> đơn vị thì chữ số tận cùng giữ nguyên (vì <code>3<sup>4</sup> ≡ 1</code>, <code>7<sup>4</sup> ≡ 1</code>, còn với cơ số <code>2</code> thì <code>2<sup>4</sup> = 16 ≡ 6 (mod 10)</code> mà số tận cùng là <code>6</code> nhân mấy lần với <code>6</code> vẫn tận cùng là <code>6</code>, rồi <code>6 × 4 = 24</code> lại trả về tận cùng <code>4</code>!).</p>
      <p><b>Bước 2 (Hạ bậc số mũ <code>2026</code> theo chu kỳ <code>4</code>):</b> Ta chia số mũ <code>2026</code> cho <code>4</code> để tìm vị trí của nó trong chu kỳ 4 nhịp (lưu ý nếu phép chia hết thì lấy vị trí thứ <code>4</code>, không lấy số mũ <code>0</code> cho cơ số chẵn):</p>
      <div class="math-block">2026 = 4 × 506 + 2 &nbsp;⇒&nbsp; A = 2<sup>2026</sup> + 3<sup>2026</sup> + 7<sup>2026</sup> ≡ 2<sup>2</sup> + 3<sup>2</sup> + 7<sup>2</sup> (mod 10)</div>
      <p><b>Bước 3 (Tính từng hạng tử và cộng chữ số tận cùng):</b> Tách cụ thể từng lũy thừa theo kết quả phép chia mũ ở Bước 2:</p>
      <ul>
        <li><code>2<sup>2026</sup> = (2<sup>4</sup>)<sup>506</sup> × 2<sup>2</sup> = 16<sup>506</sup> × 4</code>. Vì lũy thừa nào của <code>16</code> cũng tận cùng bằng <code>6</code> nên tích này có cùng chữ số tận cùng với <code>6 × 4 = 24</code>, tức tận cùng bằng <b><code>4</code></b>.</li>
        <li><code>3<sup>2026</sup> = (3<sup>4</sup>)<sup>506</sup> × 3<sup>2</sup> = 81<sup>506</sup> × 9</code>. Vì lũy thừa của <code>81</code> luôn tận cùng bằng <code>1</code> nên tích tận cùng bằng <code>1 × 9 =</code> <b><code>9</code></b>.</li>
        <li><code>7<sup>2026</sup> = (7<sup>4</sup>)<sup>506</sup> × 7<sup>2</sup> = 2401<sup>506</sup> × 49</code>. Lũy thừa của <code>2401</code> luôn tận cùng bằng <code>1</code>, nhân với <code>49</code> (tận cùng <code>9</code>) nên tích tận cùng bằng <b><code>9</code></b>.</li>
      </ul>
      <p>Cộng ba chữ số tận cùng lại: <code>4 + 9 + 9 = 22</code>, chia cho <code>10</code> dư <code>2</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng quy luật với hai số mũ nhỏ cùng chia <code>4</code> dư <code>2</code> là <code>n = 2</code> và <code>n = 6</code>: với <code>n = 2</code> ta có <code>2<sup>2</sup> + 3<sup>2</sup> + 7<sup>2</sup> = 4 + 9 + 49 = 62</code> (tận cùng là <code>2</code>); với <code>n = 6</code> ta có <code>64 + 729 + 117649 = 118442</code> (cũng tận cùng đúng bằng <code>2</code>!). Vậy chữ số tận cùng của <code>A</code> là <b>2</b>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Tách mô-đun <code>10 = 2 × 5</code> (Kết hợp tính chẵn lẻ và số dư khi chia cho 5):</b></p>
      <p><b>Bước 1 (Xét tính chẵn lẻ — tức số dư khi chia cho 2):</b> Số <code>2<sup>2026</sup></code> là tích toàn các số <code>2</code> nên là số chẵn (chia <code>2</code> dư <code>0</code>). Ngược lại, <code>3<sup>2026</sup></code> và <code>7<sup>2026</sup></code> là tích của các số lẻ nên cả hai đều là số lẻ (mỗi số chia <code>2</code> dư <code>1</code>). Tổng <code>A = Chẵn + Lẻ + Lẻ</code> luôn là một <b>số chẵn</b>, nghĩa là chữ số tận cùng của <code>A</code> chỉ có thể thuộc <code>{0, 2, 4, 6, 8}</code>.</p>
      <p><b>Bước 2 (Xét số dư khi chia cho 5):</b> Ta kiểm tra chu kỳ khi chia cho <code>5</code>: <code>2<sup>4</sup> = 16 = 5 × 3 + 1</code> (dư <code>1</code>); <code>3<sup>4</sup> = 81 = 5 × 16 + 1</code> (dư <code>1</code>); còn <code>7 = 5 + 2</code> nên <code>7<sup>2026</sup></code> có cùng số dư khi chia <code>5</code> với <code>2<sup>2026</sup></code>. Vì <code>2026 = 4 × 506 + 2</code> nên khi chia cho <code>5</code>, biểu thức <code>A</code> có cùng số dư với <code>2<sup>2</sup> + 3<sup>2</sup> + 2<sup>2</sup> = 4 + 9 + 4 = 17 = 5 × 3 + 2</code> (dư <code>2</code>).</p>
      <p><b>Bước 3 (Kết hợp hai điều kiện):</b> Trong các chữ số tận cùng chẵn <code>{0, 2, 4, 6, 8}</code>, chỉ có duy nhất chữ số <b>2</b> là chia cho <code>5</code> dư <code>2</code>. Vậy chữ số tận cùng của <code>A</code> bằng <b>2</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Góc nhìn Tin học Olympiad: Thuật toán Lũy thừa nhị phân (Binary Exponentiation):</b></p>
      <p><b>Bước 1 (Ý tưởng chia đôi số mũ):</b> Trong lập trình thi đấu, để tính <code>a<sup>n</sup> mod 10</code> khi số mũ <code>n</code> rất lớn mà không sợ tràn bộ nhớ hay tốn thời gian nhân lặp <code>2026</code> lần, máy tính dựa vào quy tắc bình phương liên tiếp: nếu <code>n</code> chẵn thì <code>a<sup>n</sup> = (a<sup>n/2</sup>)<sup>2</sup></code>; nếu <code>n</code> lẻ thì <code>a<sup>n</sup> = a × (a<sup>(n−1)/2</sup>)<sup>2</sup></code>, sau mỗi phép nhân chỉ giữ lại chữ số hàng đơn vị (<code>mod 10</code>).</p>
      <p><b>Bước 2 (Phân tích số mũ 2026 thành tổng các lũy thừa của 2):</b> Ta có <code>2026 = 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2</code>. Nhờ bình phương liên tiếp từ <code>a<sup>1</sup> → a<sup>2</sup> → a<sup>4</sup> → a<sup>8</sup> → ··· → a<sup>1024</sup></code> (chỉ mất đúng <code>10</code> phép bình phương lấy chữ số cuối!), ta nhận thấy với cơ số <code>2</code> mọi bậc từ <code>2<sup>2</sup></code> trở lên như <code>2<sup>2</sup>, 2<sup>4</sup>, 2<sup>8</sup>...</code> lần lượt tận cùng là <code>4, 6, 6, 6...</code> nên <code>2<sup>2026</sup></code> tận cùng bằng <code>4 × 6 = 24 → 4</code>; tương tự <code>3<sup>2026</sup></code> tận cùng bằng <code>9</code> và <code>7<sup>2026</sup></code> tận cùng bằng <code>9</code>. Cộng lại <code>4 + 9 + 9 = 22</code> cho chữ số tận cùng là <b>2</b>.</p>
    `
  });

  upgradeExam('301-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu <code>A ≡ B (mod 9)</code> nghĩa là <code>A</code> và <code>B</code> có cùng số dư khi chia cho <code>9</code> (hay hiệu <code>A − B</code> chia hết cho <code>9</code>). Đặc biệt, ta được dùng <b>số dư âm</b> cho gọn: ví dụ <code>8</code> chia <code>9</code> dư <code>8</code>, tức là thiếu <code>1</code> nữa thì tròn <code>9</code> (<code>8 = 9 × 1 − 1</code>), nên viết <code>8 ≡ −1 (mod 9)</code>; nhờ vậy lũy thừa bậc lớn của <code>8</code> biến thành lũy thừa của <code>−1</code> chỉ xoay quanh <code>+1</code> và <code>−1</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Rất nhiều bạn học thuộc lòng "cứ gặp số mũ lớn là lấy mũ chia cho 4" như bài tìm chữ số tận cùng, dẫn đến kết quả sai hoàn toàn! Vì sao? Bởi vì <code>2<sup>4</sup> = 16</code> chia <code>9</code> dư <code>7</code> (chưa quay về <code>1</code>), nghĩa là mỗi số chia khác nhau sẽ có một độ dài chu kỳ riêng!</p>
      <p><b>Chìa khóa mở bài toán:</b> Ta thử lũy thừa nhỏ của <code>2</code> và <code>5</code> khi chia cho <code>9</code> để săn mốc dư bằng <code>1</code> hoặc <code>−1</code>: ngay ở mũ <code>3</code> đã thấy <code>2<sup>3</sup> = 8 ≡ −1 (mod 9)</code>, bình phương lên là <code>2<sup>6</sup> ≡ (−1)<sup>2</sup> = 1 (mod 9)</code> — chu kỳ chuẩn khi chia cho <code>9</code> là <b><code>6</code> nhịp</b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm chu kỳ số dư của cơ số <code>2</code> và <code>5</code> khi chia cho <code>9</code>):</b> Ta tính thử vài lũy thừa đầu tiên và lấy số dư khi chia cho <code>9</code>:</p>
      <ul>
        <li>Với cơ số <code>2</code>: <code>2<sup>1</sup> = 2</code>, <code>2<sup>2</sup> = 4</code>, <code>2<sup>3</sup> = 8 = 9 × 1 − 1 ≡ −1 (mod 9)</code>. Bình phương hai vế lên, ta được <code>2<sup>6</sup> = (2<sup>3</sup>)<sup>2</sup> ≡ (−1)<sup>2</sup> = 1 (mod 9)</code>!</li>
        <li>Với cơ số <code>5</code>: nhận xét <code>5 = 9 − 4 ≡ −4 (mod 9)</code>. Do đó <code>5<sup>3</sup> ≡ (−4)<sup>3</sup> = −64</code>. Vì <code>64 = 9 × 7 + 1</code> nên <code>−64 = −9 × 7 − 1 ≡ −1 (mod 9)</code>. Bình phương tiếp hai vế ta cũng thu được <code>5<sup>6</sup> = (5<sup>3</sup>)<sup>2</sup> ≡ (−1)<sup>2</sup> = 1 (mod 9)</code>!</li>
      </ul>
      <p>Như vậy, cứ mỗi cụm mũ <code>6</code> thì cả <code>2<sup>6</sup></code> lẫn <code>5<sup>6</sup></code> khi chia cho <code>9</code> đều cho số dư đúng bằng <code>1</code>.</p>
      <p><b>Bước 2 (Tách số mũ <code>2026</code> theo chu kỳ <code>6</code>):</b> Thực hiện phép chia có dư <code>2026</code> cho <code>6</code>, ta có <code>2026 = 6 × 337 + 4</code>. Thay vào biểu thức <code>B</code>:</p>
      <div class="math-block">B = 2<sup>2026</sup> + 5<sup>2026</sup> = (2<sup>6</sup>)<sup>337</sup> × 2<sup>4</sup> + (5<sup>6</sup>)<sup>337</sup> × 5<sup>4</sup> ≡ 1<sup>337</sup> × 2<sup>4</sup> + 1<sup>337</sup> × 5<sup>4</sup> (mod 9)</div>
      <p><b>Bước 3 (Tính gọn phần mũ dư <code>4</code> và cộng hai số dư):</b> Ta tính trực tiếp hai lũy thừa nhỏ còn lại khi chia cho <code>9</code>:</p>
      <ul>
        <li><code>2<sup>4</sup> = 16 = 9 × 1 + 7</code> ⇒ chia cho <code>9</code> dư <b><code>7</code></b>.</li>
        <li><code>5<sup>4</sup> = 625</code>. Thực hiện phép chia <code>625 = 9 × 69 + 4</code> (hoặc nhẩm nhanh theo tổng các chữ số: <code>6 + 2 + 5 = 13 = 9 + 4</code>) ⇒ chia cho <code>9</code> dư <b><code>4</code></b>.</li>
      </ul>
      <p>Cộng hai số dư lại: <code>B ≡ 7 + 4 = 11 (mod 9)</code>. Vì <code>11 ≥ 9</code> nên ta chia <code>11</code> cho <code>9</code> một lần cuối: <code>11 = 9 × 1 + 2</code>, được số dư chính thức là <code>2</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra với số mũ nhỏ nhất có cùng số dư <code>4</code> khi chia cho <code>6</code> (chính là mũ <code>4</code>): <code>2<sup>4</sup> + 5<sup>4</sup> = 16 + 625 = 641</code>. Đặt tính chia <code>641 ÷ 9</code> được thương <code>71</code> và dư <code>2</code> (vì <code>9 × 71 + 2 = 639 + 2 = 641</code>, khớp 100%!). Vậy số dư khi chia <code>B</code> cho <code>9</code> là <b>2</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Đưa cả hai lũy thừa về cùng một cơ số <code>2</code> nhờ tính đối xứng qua <code>9</code>:</b></p>
      <p><b>Bước 1 (Biến đổi cơ số <code>5</code> thành lũy thừa của <code>2</code>):</b> Để ý rằng <code>5 + 4 = 9</code>, nên <code>5 = 9 − 4 ≡ −4 (mod 9)</code>. Vì số mũ <code>2026</code> là số chẵn nên khi lũy thừa bậc chẵn, dấu trừ tự động biến thành dấu cộng: <code>5<sup>2026</sup> ≡ (−4)<sup>2026</sup> = 4<sup>2026</sup> = (2<sup>2</sup>)<sup>2026</sup> = 2<sup>4052</sup> (mod 9)</code>.</p>
      <p><b>Bước 2 (Hạ bậc trực tiếp bằng mốc nửa chu kỳ <code>2<sup>3</sup> = 8 ≡ −1 (mod 9)</code>):</b> Ta thậm chí chỉ cần chia số mũ cho <code>3</code> thay vì chia cho <code>6</code>:</p>
      <ul>
        <li>Với <code>2<sup>2026</sup></code>: chia <code>2026 = 3 × 675 + 1</code> ⇒ <code>2<sup>2026</sup> = (2<sup>3</sup>)<sup>675</sup> × 2<sup>1</sup> ≡ (−1)<sup>675</sup> × 2 = −2 (mod 9)</code> (vì <code>675</code> là số lẻ nên <code>(−1)<sup>675</sup> = −1</code>).</li>
        <li>Với <code>2<sup>4052</sup></code>: chia <code>4052 = 3 × 1350 + 2</code> ⇒ <code>2<sup>4052</sup> = (2<sup>3</sup>)<sup>1350</sup> × 2<sup>2</sup> ≡ (−1)<sup>1350</sup> × 4 = +4 (mod 9)</code> (vì <code>1350</code> là số chẵn nên <code>(−1)<sup>1350</sup> = +1</code>).</li>
      </ul>
      <p><b>Bước 3:</b> Cộng thẳng hai kết quả: <code>B ≡ −2 + 4 = 2 (mod 9)</code>. Đáp số chắc chắn là dư <b>2</b>.</p>
    `
  });

  upgradeExam('301-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu <code>A ≡ B (mod 7)</code> nghĩa là <code>A</code> và <code>B</code> khi chia cho <code>7</code> đều để lại cùng một số dư (ví dụ <code>15 ≡ 1 (mod 7)</code> vì cả hai chia <code>7</code> đều dư <code>1</code>). Một tính chất nền tảng từ gốc: số dư của <code>(7q + r)<sup>n</sup></code> khi chia cho <code>7</code> đúng bằng số dư của <code>r<sup>n</sup></code>, vì khi nhân bung các ngoặc <code>(7q + r)(7q + r)...</code> thì mọi hạng tử có dính chữ <code>7q</code> đều chia hết cho <code>7</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Hai lũy thừa <code>2024<sup>2025</sup></code> và <code>2025<sup>2026</sup></code> vừa có cơ số hàng nghìn vừa có số mũ hàng nghìn. Nếu cố tìm chữ số tận cùng như bài chia 10 sẽ hoàn toàn vô ích vì số chia cho <code>7</code> không phụ thuộc riêng chữ số cuối (ví dụ <code>14</code> chia hết cho <code>7</code> nhưng <code>24</code> chia <code>7</code> lại dư <code>3</code>).</p>
      <p><b>Chìa khóa mở bài toán:</b> Thực hiện chiến lược <b>2 tầng giảm tải</b>: (1) <i>Thu gọn cơ số trước</i> bằng cách lấy <code>2024</code> và <code>2025</code> chia cho <code>7</code> lấy dư; (2) <i>Thu gọn số mũ sau</i> nhờ mốc vàng <code>2<sup>3</sup> = 8 ≡ 1 (mod 7)</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thu gọn cơ số lớn về số dư nhỏ khi chia cho <code>7</code>):</b> Ta đặt phép chia cơ số <code>2024</code> cho <code>7</code>:</p>
      <ul>
        <li><code>2024 = 7 × 289 + 1</code>, suy ra <code>2024 ≡ 1 (mod 7)</code>.</li>
        <li>Vì <code>2025 = 2024 + 1</code> nên tăng thêm <code>1</code> đơn vị sẽ cho ngay <code>2025 = 7 × 289 + 2 ≡ 2 (mod 7)</code>.</li>
      </ul>
      <p>Thay từng cơ số bằng số dư tương ứng của nó khi chia cho <code>7</code>, bài toán khổng lồ lập tức thu gọn về hai cơ số tí hon là <code>1</code> và <code>2</code>.</p>
      <p><b>Bước 2 (Tìm chu kỳ của cơ số <code>2</code> theo mô-đun <code>7</code> và thiết lập đồng dư trung tâm):</b> Với cơ số <code>1</code> thì <code>1<sup>2025</sup> = 1</code>. Với cơ số <code>2</code>, ta thử lần lượt từ mũ <code>1</code>: <code>2<sup>1</sup> = 2</code>, <code>2<sup>2</sup> = 4</code>, <code>2<sup>3</sup> = 8 = 7 × 1 + 1 ≡ 1 (mod 7)</code>! Chỉ mất đúng <b><code>3</code> nhịp</b> là số dư đã quay về <code>1</code>. Chia số mũ <code>2026</code> cho <code>3</code> được <code>2026 = 3 × 675 + 1</code> (tức tổng các chữ số <code>2 + 0 + 2 + 6 = 10</code> chia <code>3</code> dư <code>1</code>):</p>
      <div class="math-block">A = 2024<sup>2025</sup> + 2025<sup>2026</sup> ≡ 1<sup>2025</sup> + 2<sup>2026</sup> = 1 + (2<sup>3</sup>)<sup>675</sup> × 2<sup>1</sup> (mod 7)</div>
      <p><b>Bước 3 (Thay giá trị từng cụm để tìm số dư cuối cùng):</b> Vì <code>2<sup>3</sup> = 8 ≡ 1 (mod 7)</code> nên lũy thừa <code>(2<sup>3</sup>)<sup>675</sup> ≡ 1<sup>675</sup> = 1 (mod 7)</code>. Thay vào biểu thức ở Bước 2:</p>
      <ul>
        <li>Hạng tử thứ nhất: <code>2024<sup>2025</sup> ≡ 1 (mod 7)</code>.</li>
        <li>Hạng tử thứ hai: <code>2025<sup>2026</sup> ≡ 1 × 2<sup>1</sup> = 2 (mod 7)</code>.</li>
        <li>Cộng hai số dư: <code>A ≡ 1 + 2 = 3 (mod 7)</code>. Vì <code>0 ≤ 3 &lt; 7</code> nên <code>3</code> chính là số dư chuẩn xác của phép chia.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo với biểu thức thu nhỏ giữ nguyên cấu trúc đồng dư (thay <code>2024 → 1</code>, <code>2025 → 2</code> và thay cặp mũ <code>(2025, 2026)</code> bằng cặp mũ nhỏ cùng dư khi chia 3 là <code>(3, 4)</code>): ta có <code>1<sup>3</sup> + 2<sup>4</sup> = 1 + 16 = 17 = 7 × 2 + 3</code>, chia <code>7</code> dư đúng <code>3</code>! Vậy số dư cần tìm là <b>3</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Mốc chia hết đẹp <code>2023 = 7 × 17<sup>2</sup></code> kết hợp chu kỳ <code>6</code> của Định lý Fermat nhỏ:</b></p>
      <p><b>Bước 1 (Nhẩm cơ số trong 2 giây nhờ mốc năm 2023):</b> Trong các kỳ thi Toán quốc tế giai đoạn 2023–2026, mốc số học rất nổi tiếng là <code>2023 = 7 × 289 = 7 × 17 × 17</code> chia hết hoàn toàn cho <code>7</code>. Từ đó không cần đặt tính chia dài cũng thấy ngay <code>2024 = 2023 + 1</code> chia <code>7</code> dư <code>1</code>, và <code>2025 = 2023 + 2</code> chia <code>7</code> dư <code>2</code>!</p>
      <p><b>Bước 2 (Áp dụng Định lý Fermat nhỏ cho số nguyên tố <code>p = 7</code>):</b> Định lý Fermat nhỏ phát biểu rằng nếu số nguyên <code>a</code> không chia hết cho số nguyên tố <code>p</code> thì <code>a<sup>p−1</sup></code> luôn chia cho <code>p</code> dư <code>1</code>. Với <code>p = 7</code> và <code>a = 2</code>, ta có <code>2<sup>6</sup> = 64 = 7 × 9 + 1 ≡ 1 (mod 7)</code>. Chia số mũ <code>2026</code> cho <code>6</code> được <code>2026 = 6 × 337 + 4</code>, suy ra <code>2<sup>2026</sup> = (2<sup>6</sup>)<sup>337</sup> × 2<sup>4</sup> ≡ 1 × 16 = 16 (mod 7)</code>.</p>
      <p><b>Bước 3:</b> Cộng với hạng tử đầu: <code>A ≡ 1 + 16 = 17 = 7 × 2 + 3 ≡ 3 (mod 7)</code>. Hai con đường độc lập đều chốt số dư là <b>3</b>.</p>
    `
  });

  upgradeExam('301-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu giai thừa <code>100!</code> là tích tất cả các số tự nhiên từ <code>1</code> nhân liên tiếp đến <code>100</code>. Ký hiệu phần nguyên dưới <code>⌊x⌋</code> nghĩa là <b>làm tròn xuống số nguyên gần nhất</b> (ví dụ <code>⌊100/5⌋ = 20</code>, <code>⌊23/5⌋ = 4</code>). Còn ký hiệu <code>v<sub>5</sub>(N)</code> là số lần thừa số nguyên tố <code>5</code> xuất hiện khi tách <code>N</code> ra tích nguyên tố (ví dụ <code>50 = 2 × 5 × 5</code> nên <code>v<sub>5</sub>(50) = 2</code>).</p>
      <p><b>Câu hỏi mở đường:</b> Số <code>100!</code> dài tới <code>158</code> chữ số nên không thể nhân ra rồi ngồi đếm số <code>0</code>! Hơn nữa, nếu chỉ đếm "từ 1 đến 100 có <code>20</code> số chia hết cho 5 nên có 20 chữ số 0" thì sẽ bị <b>thiếu hụt</b>, vì những số như <code>25 = 5 × 5</code> hay <code>50 = 2 × 5 × 5</code> chứa tới <i>hai</i> thừa số <code>5</code>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Mỗi chữ số <code>0</code> tận cùng được tạo bởi đúng một cặp <code>2 × 5 = 10</code>. Vì thừa số <code>2</code> quá dồi dào, số chữ số <code>0</code> tận cùng bằng đúng tổng số thừa số <code>5</code> đếm theo từng tầng <code>5, 25, 125...</code> (Công thức Legendre)!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm "nút thắt cổ chai" tạo nên chữ số <code>0</code> tận cùng):</b> Một số tự nhiên có tận cùng là bao nhiêu chữ số <code>0</code> thì nó chia hết cho bấy nhiêu lần số <code>10 = 2 × 5</code>. Trong tích <code>100! = 1 × 2 × 3 × ··· × 100</code>, cứ cách 2 số lại có một số chẵn cung cấp thừa số <code>2</code> (riêng <code>50</code> số chẵn đã cung cấp ít nhất <code>50</code> thừa số <code>2</code>, thực tế tới <code>97</code> thừa số <code>2</code>), trong khi cứ cách 5 số mới có một số chia hết cho <code>5</code>. Giống như lắp xe đạp có <code>97</code> bánh trước nhưng ít khung xe hơn, số lượng cặp <code>2 × 5</code> ghép được phụ thuộc hoàn toàn vào tổng số thừa số nguyên tố <b><code>5</code></b> trong <code>100!</code>.</p>
      <p><b>Bước 2 (Thiết lập công thức đếm theo tầng lũy thừa của <code>5</code> — Công thức Legendre):</b> Thay vì tách lẻ từng số rồi cộng thủ công, ta rải các thừa số <code>5</code> theo từng tầng (mỗi tầng chỉ thu đúng <code>1</code> thừa số <code>5</code> của những số đủ tiêu chuẩn lên tầng đó):</p>
      <div class="math-block">v<sub>5</sub>(100!) = ⌊${frac('100', '5')}⌋ + ⌊${frac('100', '25')}⌋ = 20 + 4 = 24</div>
      <p><b>Bước 3 (Giải thích cặn kẽ từng tầng không đếm sót, không đếm trùng):</b></p>
      <ul>
        <li><b>Tầng 1 (Các bội của <code>5<sup>1</sup> = 5</code>):</b> Gồm <code>5, 10, 15, ..., 100</code>. Có tất cả <code>100 ÷ 5 = 20</code> số. Ở tầng này, mỗi số đóng góp <b>thừa số <code>5</code> thứ nhất</b> của mình ⇒ thu được <code>20</code> thừa số <code>5</code>.</li>
        <li><b>Tầng 2 (Các bội của <code>5<sup>2</sup> = 25</code>):</b> Gồm <code>25, 50, 75, 100</code>. Có tất cả <code>100 ÷ 25 = 4</code> số. Mỗi số này thực chất chứa <code>2</code> thừa số <code>5</code> (<code>25 = 5×5</code>, <code>50 = 2×5×5</code>, <code>75 = 3×5×5</code>, <code>100 = 4×5×5</code>). Vì thừa số <code>5</code> đầu tiên đã nộp ở Tầng 1, nên ở Tầng 2 mỗi số đóng góp thêm đúng <b><code>1</code> thừa số <code>5</code> thứ hai</b> ⇒ thu thêm <code>4</code> thừa số <code>5</code>.</li>
        <li><b>Tầng 3 (Các bội của <code>5<sup>3</sup> = 125</code>):</b> Vì <code>125 &gt; 100</code> nên từ <code>1</code> đến <code>100</code> không có số nào chứa tới <code>3</code> thừa số <code>5</code> (<code>⌊100/125⌋ = 0</code>), quá trình dừng lại.</li>
      </ul>
      <p>Cộng các tầng lại: <code>20 + 4 = 24</code> thừa số <code>5</code>, ghép với <code>24</code> thừa số <code>2</code> tạo thành đúng <code>10<sup>24</sup></code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra công thức trên mẫu nhỏ <code>10! = 3628800</code> (có <code>2</code> chữ số <code>0</code> tận cùng, khớp <code>⌊10/5⌋ = 2</code>), và đếm trực tiếp trên <code>100!</code>: có <code>16</code> bội của <code>5</code> không chia hết cho <code>25</code> (góp <code>16 × 1 = 16</code>) cộng <code>4</code> bội của <code>25</code> (góp <code>4 × 2 = 8</code>), tổng <code>16 + 8 = 24</code> khớp 100%! Vậy <code>100!</code> có tất cả <b>24</b> chữ số <code>0</code> tận cùng.</p>
    `,
    secondWayHtml: `
      <p><b>Công thức Tổng chữ số trong hệ cơ số 5 của Legendre <code>v<sub>5</sub>(n!) = (n − S<sub>5</sub>(n)) ÷ 4</code>:</b></p>
      <p><b>Bước 1 (Ý nghĩa từ gốc của công thức):</b> Xét một lũy thừa của <code>5</code> bất kỳ, ví dụ <code>25 = 5<sup>2</sup></code>. Khi áp dụng công thức chia từng tầng, <code>25!</code> có <code>25 ÷ 5 + 25 ÷ 25 = 5 + 1 = 6</code> thừa số <code>5</code>, để ý rằng <code>6 = (25 − 1) ÷ 4</code>! Tổng quát, mỗi bó <code>5<sup>i</sup></code> đơn vị đóng góp vào tổng số thừa số <code>5</code> đúng một lượng bằng <code>5<sup>i−1</sup> + 5<sup>i−2</sup> + ··· + 1 = (5<sup>i</sup> − 1) ÷ (5 − 1) = (5<sup>i</sup> − 1) ÷ 4</code>.</p>
      <p><b>Bước 2 (Áp dụng siêu tốc cho <code>n = 100</code>):</b> Ta tách <code>100</code> theo các lũy thừa của <code>5</code> (tức đổi <code>100</code> sang hệ đếm cơ số <code>5</code>): <code>100 = 4 × 25 + 0 × 5 + 0 × 1 = 4 × 5<sup>2</sup></code>. Tổng các hệ số (chữ số trong hệ cơ số 5) là <code>S<sub>5</sub>(100) = 4 + 0 + 0 = 4</code>.</p>
      <p><b>Bước 3:</b> Thay vào công thức rút gọn: số thừa số <code>5</code> trong <code>100!</code> là <code>(100 − 4) ÷ (5 − 1) = 96 ÷ 4 = 24</code>. Đáp số khớp tuyệt đối là <b>24</b> chữ số <code>0</code> tận cùng.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 302 (L8 • CĐ 03): PHƯƠNG TRÌNH NGHIỆM NGUYÊN (NHÂN TỬ SIMON - SFFT)
     ========================================================================== */

  upgradeExam('302-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Số nguyên dương</b> là các số đếm lớn hơn <code>0</code>: <code>1, 2, 3, 4...</code> (không lấy số <code>0</code> và không lấy số âm). Còn tên gọi <b>Nhân tử Simon (SFFT)</b> thực chất chỉ là phép đặt nhân tử chung quen thuộc ở lớp 8: từ phép nhân <code>(x − a)(y − b) = xy − bx − ay + ab</code>, hễ thấy vế trái có <code>xy − bx − ay</code> thì ta cộng thêm số góc <code>a × b</code> vào cả hai vế để đóng ngoặc thành tích!</p>
      <p><b>Câu hỏi mở đường:</b> Phương trình chỉ có <code>1</code> dấu bằng nhưng chứa tới <code>2</code> ẩn <code>x, y</code>. Nếu <code>x, y</code> là số thực bất kỳ thì có vô số nghiệm, còn nếu ngồi đoán mò từng số nguyên <code>x = 7, 8, 9...</code> thì làm sao biết đến bao giờ mới hết nghiệm mà không bỏ sót?</p>
      <p><b>Chìa khóa mở bài toán:</b> Nhân quy đồng khử mẫu <code>6xy</code> sẽ xuất hiện hạng tử tích <code>xy</code> đi cùng <code>−6x − 6y</code>. Cộng bù <code>6 × 6 = 36</code> vào hai vế sẽ biến phương trình thành tích <code>(x − 6)(y − 6) = 36</code>, đưa thẳng về bài toán đếm ước của <code>36</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Quy đồng khử mẫu đưa về phương trình đa thức nguyên):</b> Vì đề bài cho <code>x, y</code> là các số nguyên dương nên <code>x ≥ 1, y ≥ 1</code> (mẫu số <code>6xy</code> chắc chắn khác <code>0</code>). Nhân cả hai vế của phương trình ${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')} với <code>6xy</code> rồi chuyển hết sang một vế:</p>
      <ul>
        <li><code>6y + 6x = xy ⇔ xy − 6x − 6y = 0</code>.</li>
        <li>Nhóm hai hạng tử đầu đặt <code>x</code> làm nhân tử chung: <code>x(y − 6) − 6y = 0</code>. Để hạng tử <code>−6y</code> phía sau cũng xuất hiện cái ngoặc <code>(y − 6)</code> giống hệt phía trước, ta cần biểu thức <code>−6(y − 6) = −6y + 36</code>, tức là đang thiếu đúng hằng số <code>+36</code>!</li>
      </ul>
      <p><b>Bước 2 (Cộng bù <code>36</code> vào cả hai vế để đóng ngoặc nhân tử Simon):</b> Cộng thêm <code>36</code> vào hai vế của <code>xy − 6x − 6y = 0</code>:</p>
      <div class="math-block">x(y − 6) − 6(y − 6) = 36 &nbsp;⇔&nbsp; (x − 6)(y − 6) = 36</div>
      <p><b>Bước 3 (Loại trừ chặt chẽ nhánh ước âm và đếm các cặp ước dương của <code>36</code>):</b> Vì <code>x, y</code> nguyên nên hai ngoặc <code>u = x − 6</code> và <code>v = y − 6</code> phải là hai số nguyên có tích bằng <code>36</code>:</p>
      <ul>
        <li><i>Kiểm tra nhánh hai thừa số cùng âm:</i> Do <code>x ≥ 1</code> và <code>y ≥ 1</code> nên <code>x − 6 ≥ 1 − 6 = −5</code> và <code>y − 6 ≥ −5</code>. Nếu cả hai ngoặc đều mang dấu âm thì mỗi ngoặc chỉ nhận giá trị trong <code>{−5, −4, −3, −2, −1}</code>, khi đó tích của chúng lớn nhất cũng chỉ bằng <code>(−5) × (−5) = 25 &lt; 36</code> (hoặc nhìn thẳng đề gốc: nếu <code>x ≤ 6</code> thì ${frac('1', 'x')} ≥ ${frac('1', '6')}, cộng thêm ${frac('1', 'y')} &gt; 0 sẽ vượt quá ${frac('1', '6')} ngay!). Vậy nhánh ước âm <b>vô nghiệm</b>.</li>
        <li><i>Đếm nhánh hai thừa số cùng dương:</i> Với mọi ước nguyên dương <code>d</code> của <code>36</code>, đặt <code>x − 6 = d</code> và <code>y − 6 = 36 ÷ d</code> thì ta luôn thu được <code>x = 6 + d &gt; 6</code> và <code>y = 6 + 36 ÷ d &gt; 6</code> đều là số nguyên dương hợp lệ! Phân tích <code>36 = 2<sup>2</sup> × 3<sup>2</sup></code>, các ước nguyên dương của <code>36</code> gồm đúng <code>(2 + 1) × (2 + 1) = 9</code> số là: <code>1, 2, 3, 4, 6, 9, 12, 18, 36</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ứng với 9 ước dương trên là 9 cặp nghiệm <code>(x, y)</code>: <code>(7, 42), (8, 24), (9, 18), (10, 15), (12, 12), (15, 10), (18, 9), (24, 8), (42, 7)</code>. Thử lại cặp biên <code>(7, 42)</code>: ${frac('1', '7')} + ${frac('1', '42')} = ${frac('6 + 1', '42')} = ${frac('7', '42')} = ${frac('1', '6')} (khớp!) và cặp giữa <code>(12, 12)</code>: ${frac('1', '12')} + ${frac('1', '12')} = ${frac('1', '6')} (khớp!). Vậy có tất cả <b>9</b> cặp số nguyên dương thỏa mãn.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Phương pháp Bất đẳng thức sắp thứ tự ẩn <code>x ≤ y</code> (Không cần nhớ thủ thuật đặt nhân tử):</b></p>
      <p><b>Bước 1 (Khóa khoảng giá trị hẹp cho ẩn nhỏ hơn):</b> Vì <code>x</code> và <code>y</code> có vai trò bình đẳng như nhau trong ${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')}, ta tạm xét trường hợp <code>x ≤ y</code> trước rồi lát nữa đảo vị trí sau. Khi <code>0 &lt; x ≤ y</code> thì nghịch đảo đổi chiều ${frac('1', 'y')} ≤ ${frac('1', 'x')}:</p>
      <ul>
        <li>Vì ${frac('1', 'y')} &gt; 0 nên ${frac('1', 'x')} &lt; ${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')} ⇒ <code>x &gt; 6</code>, mà <code>x</code> nguyên nên <code>x ≥ 7</code>.</li>
        <li>Mặt khác ${frac('1', '6')} = ${frac('1', 'x')} + ${frac('1', 'y')} ≤ ${frac('1', 'x')} + ${frac('1', 'x')} = ${frac('2', 'x')} ⇒ <code>x ≤ 2 × 6 = 12</code>.</li>
      </ul>
      <p><b>Bước 2 (Thử trực tiếp 6 giá trị từ 7 đến 12):</b> Rút <code>y = 6x ÷ (x − 6)</code>: với <code>x = 7 → y = 42</code>; <code>x = 8 → y = 24</code>; <code>x = 9 → y = 18</code>; <code>x = 10 → y = 15</code>; <code>x = 11 → y = 66/5</code> (loại vì không nguyên); <code>x = 12 → y = 12</code>. Bốn cặp có <code>x &lt; y</code> mỗi cặp đảo thứ tự sinh ra <code>2</code> cặp có thứ tự, riêng cặp bằng nhau <code>(12, 12)</code> giữ nguyên là <code>1</code> cặp. Tổng cộng có <code>4 × 2 + 1 =</code> <b>9</b> cặp nghiệm.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Minh họa Hình học Diện tích Hình chữ nhật <code>x × y</code> (Trực quan từ gốc):</b></p>
      <p><b>Bước 1 (Diễn giải phương trình <code>xy = 6x + 6y</code> bằng diện tích):</b> Vì <code>x, y &gt; 0</code> thỏa mãn <code>xy = 6x + 6y</code> nên chắc chắn <code>x &gt; 6</code> và <code>y &gt; 6</code>. Hãy vẽ một hình chữ nhật lớn có chiều rộng <code>x</code>, chiều dài <code>y</code> (tổng diện tích bằng <code>xy</code>). Dọc theo cạnh đáy ta tô màu một dải hình chữ nhật kích thước <code>x × 6</code> (diện tích <code>6x</code>), và dọc theo cạnh bên trái ta tô màu một dải kích thước <code>6 × y</code> (diện tích <code>6y</code>).</p>
      <p><b>Bước 2 (So sánh phần chồng lên nhau và phần chưa tô):</b> Hai dải màu này đè chồng lên nhau đúng một hình vuông góc kích thước <code>6 × 6 = 36</code>, còn góc đối diện chưa được tô màu là hình chữ nhật kích thước <code>(x − 6) × (y − 6)</code>. Theo bảo toàn diện tích: <code>xy = 6x + 6y − 36 + (x − 6)(y − 6)</code>. Vì đề bài cho <code>xy = 6x + 6y</code> nên diện tích hình chữ nhật chưa tô <code>(x − 6)(y − 6)</code> phải bằng đúng diện tích ô vuông chồng lấn <code>36</code>! Số <code>36</code> có <code>9</code> ước nguyên dương, mỗi ước ứng với 1 kích thước hình chữ nhật nguyên dương, cho kết quả đúng <b>9</b> cặp nghiệm.</p>
    `
  });

  upgradeExam('302-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Cặp số nguyên dương <code>(x, y)</code></b> là cặp số tự nhiên <code>x ≥ 1</code> và <code>y ≥ 1</code>, có phân biệt thứ tự (ví dụ <code>(1, 7)</code> khác <code>(7, 1)</code> vì hệ số của <code>x</code> là <code>3</code> còn hệ số của <code>y</code> là <code>5</code>). Phép đặt <b>Nhân tử Simon</b> với dấu cộng dựa trên khai triển <code>(x + b)(y + a) = xy + ax + by + ab</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Có hai bẫy cực kỳ phổ biến ở dạng bài hệ số lệch <code>xy + 3x + 5y = 45</code>: (1) Ghép nhầm vị trí thành <code>(x + 3)(y + 5)</code> (nhân bung ra là <code>xy + 5x + 3y + 15</code>, bị ngược hệ số!); và (2) Sau khi ra tích bằng <code>60</code> thì đếm luôn tất cả <code>12</code> ước của <code>60</code> mà quên mất nhiều ước nhỏ làm cho <code>x</code> hoặc <code>y</code> bị âm hoặc bằng <code>0</code>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Cứ đặt <code>x</code> ra ngoài hai hạng tử đầu <code>x(y + 3) + 5y</code> để tự nhìn thấy ngoặc chuẩn là <code>(y + 3)</code>, rồi chặn chặt điều kiện <code>x + 5 ≥ 6</code> và <code>y + 3 ≥ 4</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Nhóm từng bước để không bao giờ ghép nhầm hệ số chéo):</b> Xuất phát từ phương trình <code>xy + 3x + 5y = 45</code>, ta đặt <code>x</code> làm nhân tử chung cho hai số hạng đầu tiên:</p>
      <ul>
        <li><code>x(y + 3) + 5y = 45</code>.</li>
        <li>Nhìn vào ngoặc <code>(y + 3)</code> vừa xuất hiện, ta muốn số hạng <code>+ 5y</code> tiếp theo cũng ghép được thành <code>+ 5(y + 3)</code>. Mà <code>5(y + 3) = 5y + 15</code>, vậy ta chỉ cần cộng thêm đúng <code>5 × 3 = 15</code> vào cả hai vế của phương trình!</li>
      </ul>
      <p><b>Bước 2 (Thiết lập phương trình tích ước số và chặn miền nguyên dương):</b> Cộng <code>15</code> vào hai vế, ta thu được:</p>
      <div class="math-block">x(y + 3) + 5(y + 3) = 45 + 15 &nbsp;⇔&nbsp; (x + 5)(y + 3) = 60</div>
      <p>Vì đề bài yêu cầu <code>x, y</code> là các <b>số nguyên dương</b> (<code>x ≥ 1</code> và <code>y ≥ 1</code>), hai thừa số nguyên trong tích trên bị khóa rất chặt từ cả hai đầu:</p>
      <ul>
        <li>Từ <code>x ≥ 1</code> suy ra thừa số thứ nhất <code>x + 5 ≥ 1 + 5 = 6</code>.</li>
        <li>Từ <code>y ≥ 1</code> suy ra thừa số thứ hai <code>y + 3 ≥ 1 + 3 = 4</code>. Vì <code>(x + 5)(y + 3) = 60</code> nên <code>x + 5 = 60 ÷ (y + 3) ≤ 60 ÷ 4 = 15</code>.</li>
      </ul>
      <p><b>Bước 3 (Liệt kê ước của <code>60</code> trong đoạn <code>[6, 15]</code> và giải từng cặp nghiệm):</b> Tất cả các ước nguyên dương của <code>60</code> là <code>{1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60}</code>. Lọc lấy những ước nằm từ <code>6</code> đến <code>15</code>, chỉ còn lại đúng <b><code>4</code> giá trị</b> của <code>x + 5</code>:</p>
      <ul>
        <li><code>x + 5 = 6</code> và <code>y + 3 = 10</code> ⇒ <code>(x, y) = (1, 7)</code>.</li>
        <li><code>x + 5 = 10</code> và <code>y + 3 = 6</code> ⇒ <code>(x, y) = (5, 3)</code>.</li>
        <li><code>x + 5 = 12</code> và <code>y + 3 = 5</code> ⇒ <code>(x, y) = (7, 2)</code>.</li>
        <li><code>x + 5 = 15</code> và <code>y + 3 = 4</code> ⇒ <code>(x, y) = (10, 1)</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp cả 4 cặp vào biểu thức gốc <code>xy + 3x + 5y</code>: với <code>(1, 7)</code> ta có <code>7 + 3 + 35 = 45</code>; với <code>(5, 3)</code> ta có <code>15 + 15 + 15 = 45</code>; với <code>(7, 2)</code> ta có <code>14 + 21 + 10 = 45</code>; với <code>(10, 1)</code> ta có <code>10 + 30 + 5 = 45</code> (cả 4 cặp đều nguyên dương và khớp 100%!). Vậy phương trình có đúng <b>4</b> cặp nghiệm nguyên dương.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Cô lập rút ẩn <code>y</code> theo <code>x</code> (Phép tách phần nguyên phân thức Lớp 8):</b></p>
      <p><b>Bước 1 (Rút <code>y</code> ra một vế):</b> Gom các hạng tử chứa <code>y</code> về vế trái và chuyển <code>3x</code> sang vế phải: <code>y(x + 5) = 45 − 3x</code>. Vì <code>x ≥ 1</code> nên <code>x + 5 ≥ 6 &gt; 0</code>, chia cả hai vế cho <code>x + 5</code> và khéo léo tách tử số theo bội của mẫu số <code>−3(x + 5) = −3x − 15</code>:</p>
      <p><code>y = ${frac('45 − 3x', 'x + 5')} = ${frac('60 − 3(x + 5)', 'x + 5')} = ${frac('60', 'x + 5')} − 3</code>.</p>
      <p><b>Bước 2 (Xét điều kiện để <code>y</code> nguyên dương):</b> Để <code>y</code> là số nguyên thì <code>60</code> phải chia hết cho <code>x + 5</code>. Đồng thời để <code>y ≥ 1</code> thì <code>60 ÷ (x + 5) − 3 ≥ 1 ⇔ 60 ÷ (x + 5) ≥ 4 ⇔ x + 5 ≤ 15</code>. Kết hợp với <code>x ≥ 1 ⇔ x + 5 ≥ 6</code>, ước số <code>x + 5</code> của <code>60</code> chỉ nhận đúng 4 giá trị <code>{6, 10, 12, 15}</code>, tương ứng với đúng <b>4</b> cặp nghiệm nguyên dương.</p>
    `
  });

  upgradeExam('302-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Số ước nguyên dương</b> của một số được đếm cực nhanh từ dạng phân tích nguyên tố: ví dụ <code>24 = 2<sup>3</sup> × 3<sup>1</sup></code> thì mọi ước dương đều có dạng <code>2<sup>i</sup> × 3<sup>j</sup></code> với <code>i</code> chọn từ <code>{0, 1, 2, 3}</code> (4 cách) và <code>j</code> chọn từ <code>{0, 1}</code> (2 cách), nên có tất cả <code>4 × 2 = 8</code> ước dương!</p>
      <p><b>Câu hỏi mở đường:</b> Ở phương trình mang dấu trừ <code>ab − 3a − 5b = 9</code>, học sinh thường mắc một trong hai lỗi: (1) Thấy dấu trừ nên trừ <code>15</code> vào hai vế thay vì cộng <code>15</code>; (2) Sau khi ra <code>(a − 5)(b − 3) = 24</code> thì chỉ xét ước dương mà quên mất rằng <code>a = 1, 2, 3, 4</code> là số nguyên dương nhưng vẫn làm cho <code>a − 5</code> mang dấu âm, nên <b>bắt buộc phải kiểm tra cả trường hợp hai ngoặc cùng âm</b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Nhóm <code>a(b − 3) − 5b</code> thấy ngay cần cộng <code>+15</code> để tạo <code>−5(b − 3)</code>, rồi đánh giá tích tối đa của nhánh âm để chứng minh nhánh âm vô nghiệm.</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách nhóm từng bước để xác định đúng dấu của số cộng bù):</b> Từ phương trình <code>ab − 3a − 5b = 9</code>, ta đặt <code>a</code> làm nhân tử chung của hai hạng tử đầu:</p>
      <ul>
        <li><code>a(b − 3) − 5b = 9</code>.</li>
        <li>Để xuất hiện tiếp nhân tử <code>(b − 3)</code> đi với hệ số <code>−5</code>, ta nhẩm ngược: <code>−5(b − 3) = −5b + 15</code> (chú ý âm nhân âm bằng <b>dương <code>+15</code></b>!). Vậy ta phải <b>cộng <code>15</code></b> vào cả hai vế.</li>
      </ul>
      <p><b>Bước 2 (Đưa phương trình về dạng tích hai số nguyên):</b> Cộng <code>15</code> vào hai vế của phương trình gốc:</p>
      <div class="math-block">a(b − 3) − 5b + 15 = 9 + 15 &nbsp;⇔&nbsp; (a − 5)(b − 3) = 24</div>
      <p><b>Bước 3 (Xét đầy đủ cả nhánh ước dương lẫn nhánh ước âm):</b> Đặt <code>u = a − 5</code> và <code>v = b − 3</code>. Vì <code>a ≥ 1</code> và <code>b ≥ 1</code> là số nguyên dương nên điều kiện tương đương của <code>u, v</code> là <code>u ≥ 1 − 5 = −4</code> và <code>v ≥ 1 − 3 = −2</code>, đồng thời <code>u × v = 24 &gt; 0</code> (hai thừa số phải cùng dấu):</p>
      <ul>
        <li><b>Trường hợp 1 (<code>u &gt; 0</code> và <code>v &gt; 0</code> — Cả hai là ước nguyên dương của <code>24</code>):</b> Khi <code>u ≥ 1</code> và <code>v ≥ 1</code> thì <code>a = 5 + u ≥ 6</code> và <code>b = 3 + v ≥ 4</code> hiển nhiên đều là số nguyên dương! Vì <code>24 = 2<sup>3</sup> × 3<sup>1</sup></code> có <code>(3 + 1) × (1 + 1) = 8</code> ước nguyên dương là <code>{1, 2, 3, 4, 6, 8, 12, 24}</code>, mỗi giá trị <code>u</code> trong tập này cho đúng <code>1</code> cặp nghiệm nguyên dương <code>(5 + u, 3 + 24 ÷ u)</code> ⇒ Có <b><code>8</code> cặp nghiệm</b>.</li>
        <li><b>Trường hợp 2 (<code>u &lt; 0</code> và <code>v &lt; 0</code> — Cả hai là ước nguyên âm của <code>24</code>):</b> Kết hợp điều kiện biên <code>−4 ≤ u ≤ −1</code> và <code>−2 ≤ v ≤ −1</code>, độ lớn của <code>|u|</code> tối đa là <code>4</code> và độ lớn của <code>|v|</code> tối đa là <code>2</code>. Khi đó tích hai số âm <code>u × v = |u| × |v|</code> lớn nhất chỉ đạt <code>4 × 2 = 8</code>, nhỏ hơn hẳn <code>24</code>! Do đó nhánh ước âm <b>không có nghiệm nào</b>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Lấy hai nghiệm đại diện từ Bước 3 ứng với <code>u = 1</code> là <code>(a, b) = (6, 27)</code> và ứng với <code>u = 4</code> là <code>(a, b) = (9, 9)</code> thay vào đề gốc <code>ab − 3a − 5b</code>: ta có <code>6 × 27 − 18 − 135 = 162 − 153 = 9</code> (đúng!) và <code>81 − 27 − 45 = 9</code> (đúng!). Vậy có tất cả <b>8</b> cặp số nguyên dương thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Cô lập ẩn <code>b</code> theo <code>a</code> và chia trường hợp dấu của mẫu số <code>a − 5</code>:</b></p>
      <p><b>Bước 1 (Biến đổi cô lập <code>b</code>):</b> Chuyển <code>3a</code> sang vế phải để gom <code>b</code> ở vế trái: <code>b(a − 5) = 3a + 9</code>. Thử riêng <code>a = 5</code> thì vế trái bằng <code>0</code> còn vế phải bằng <code>24</code> (vô lý), nên chắc chắn <code>a ≠ 5</code>. Chia hai vế cho <code>a − 5</code> và tách tử số <code>3a + 9 = 3(a − 5) + 24</code>:</p>
      <p><code>b = ${frac('3(a − 5) + 24', 'a − 5')} = 3 + ${frac('24', 'a − 5')}</code>.</p>
      <p><b>Bước 2 (Xét hai miền của số nguyên dương <code>a</code>):</b></p>
      <ul>
        <li>Nếu <code>1 ≤ a ≤ 4</code>: mẫu số <code>a − 5</code> nhận các giá trị <code>−4, −3, −2, −1</code>, lần lượt cho <code>b = 3 − 6 = −3</code>; <code>b = 3 − 8 = −5</code>; <code>b = 3 − 12 = −9</code>; <code>b = 3 − 24 = −21</code> (tất cả đều âm nên loại hết!).</li>
        <li>Nếu <code>a ≥ 6</code>: khi đó <code>a − 5 ≥ 1</code> là ước nguyên dương của <code>24</code>, và mọi ước dương của <code>24</code> đều cho <code>b = 3 + 24 ÷ (a − 5) &gt; 3</code> nguyên dương. Số <code>24</code> có đúng <code>8</code> ước dương nên có chính xác <b>8</b> cặp nghiệm.</li>
      </ul>
    `
  });

  upgradeExam('302-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Giá trị lớn nhất</b> của biểu thức <code>x + y</code> trên tập nghiệm nguyên dương là con số kỷ lục lớn nhất mà tổng <code>x + y</code> đạt được trong tất cả các cặp số đếm <code>(x, y)</code> giải đúng phương trình. Một quy tắc cực kỳ trực quan: khi tích hai số nguyên dương cố định (ví dụ <code>u × v = 32</code>), tổng <code>u + v</code> lớn nhất khi hai số <b>lệch nhau cực đoan nhất</b> là <code>1</code> và <code>32</code> (tổng <code>33</code>), chứ không phải khi chúng gần bằng nhau (<code>4 + 8 = 12</code>)!</p>
      <p><b>Câu hỏi mở đường:</b> Khác với phương trình đối xứng ${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')}, ở đây tử số bị lệch thành ${frac('1', 'x')} + ${frac('2', 'y')} = ${frac('1', '4')}. Nếu máy móc viết ngay <code>(x − 4)(y − 4)</code> thì hoàn toàn sai vì hệ số <code>2</code> trên tử của <code>y</code> làm ngưỡng tối thiểu của <code>y</code> phải vọt lên trên <code>8</code>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Nhân quy đồng <code>4xy</code> rồi đặt nhân tử từng bước ra <code>(x − 4)(y − 8) = 32</code>, sau đó dùng bất đẳng thức tích <code>(u − 1)(v − 1) ≥ 0</code> để khóa trần <code>(x + y)<sub>max</sub></code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chặn ngưỡng dương trực tiếp từ đề &amp; quy đồng khử mẫu):</b> Vì <code>x, y</code> nguyên dương nên cả hai phân số ${frac('1', 'x')} và ${frac('2', 'y')} đều dương. Mà tổng của chúng bằng ${frac('1', '4')}, nên riêng từng phân số bắt buộc phải nhỏ hơn ${frac('1', '4')}:</p>
      <ul>
        <li>${frac('1', 'x')} &lt; ${frac('1', '4')} ⇒ <code>x &gt; 4</code> (nên <code>x − 4 ≥ 1</code>);</li>
        <li>${frac('2', 'y')} &lt; ${frac('1', '4')} ⇒ <code>y &gt; 8</code> (nên <code>y − 8 ≥ 1</code>).</li>
      </ul>
      <p>Nhân cả hai vế của ${frac('1', 'x')} + ${frac('2', 'y')} = ${frac('1', '4')} với mẫu chung <code>4xy &gt; 0</code> ta được: <code>4y + 8x = xy ⇔ xy − 8x − 4y = 0</code>.</p>
      <p><b>Bước 2 (Đặt nhân tử Simon với hệ số lệch):</b> Nhóm hai hạng tử đầu <code>x(y − 8) − 4y = 0</code>. Để tạo tiếp ngoặc <code>−4(y − 8) = −4y + 32</code>, ta cộng thêm <code>32</code> vào cả hai vế:</p>
      <div class="math-block">x(y − 8) − 4(y − 8) = 32 &nbsp;⇔&nbsp; (x − 4)(y − 8) = 32</div>
      <p><b>Bước 3 (Chứng minh cực đại của tổng <code>x + y</code> khi tích không đổi):</b> Đặt hai số nguyên dương <code>u = x − 4 ≥ 1</code> và <code>v = y − 8 ≥ 1</code>, ta có <code>u × v = 32</code> và tổng cần tìm là <code>x + y = (u + 4) + (v + 8) = 12 + (u + v)</code>. Vì <code>u ≥ 1</code> và <code>v ≥ 1</code> nên <code>u − 1 ≥ 0</code> và <code>v − 1 ≥ 0</code>, nhân hai số không âm lại luôn không âm:</p>
      <ul>
        <li><code>(u − 1)(v − 1) ≥ 0 ⇔ uv − u − v + 1 ≥ 0 ⇔ u + v ≤ uv + 1 = 32 + 1 = 33</code>.</li>
        <li>Cộng thêm <code>12</code> vào hai vế: <code>x + y = 12 + (u + v) ≤ 12 + 33 = 45</code>.</li>
        <li>Dấu <code>"="</code> xảy ra khi và chỉ khi <code>u = 1</code> (tức <code>v = 32 ⇒ x = 5, y = 40</code>) hoặc <code>v = 1</code> (tức <code>u = 32 ⇒ x = 36, y = 9</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay cả hai cặp nghiệm cực đại vào phương trình ban đầu: tại <code>(x, y) = (5, 40)</code> ta có ${frac('1', '5')} + ${frac('2', '40')} = ${frac('8 + 2', '40')} = ${frac('10', '40')} = ${frac('1', '4')} và <code>5 + 40 = 45</code>; tại <code>(x, y) = (36, 9)</code> ta có ${frac('1', '36')} + ${frac('2', '9')} = ${frac('1 + 8', '36')} = ${frac('9', '36')} = ${frac('1', '4')} và <code>36 + 9 = 45</code> (khớp 100%!). Vậy giá trị lớn nhất của <code>x + y</code> là <b>45</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Lập bảng vét cạn toàn bộ 6 ước nguyên dương của <code>32 = 2<sup>5</sup></code> để thấy cả Max lẫn Min:</b></p>
      <p><b>Bước 1 (Biểu diễn <code>x, y</code> theo ước số <code>d</code>):</b> Từ <code>(x − 4)(y − 8) = 32</code> và chứng minh ở trên rằng <code>x &gt; 4, y &gt; 8</code>, đặt <code>d = x − 4</code> thì <code>d</code> quét qua đúng <code>6</code> ước nguyên dương của <code>32</code> là <code>{1, 2, 4, 8, 16, 32}</code>, cho công thức nghiệm <code>x = 4 + d</code> và <code>y = 8 + 32 ÷ d</code>.</p>
      <p><b>Bước 2 (Tính trực tiếp tổng <code>x + y</code> cho cả 6 nghiệm):</b></p>
      <ul>
        <li><code>d = 1</code> ⇒ <code>(x, y) = (5, 40)</code> ⇒ Tổng <code>x + y = 5 + 40 = 45</code> (Cực đại!).</li>
        <li><code>d = 2</code> ⇒ <code>(x, y) = (6, 24)</code> ⇒ Tổng <code>x + y = 6 + 24 = 30</code>.</li>
        <li><code>d = 4</code> ⇒ <code>(x, y) = (8, 16)</code> ⇒ Tổng <code>x + y = 8 + 16 = 24</code> (Cực tiểu!).</li>
        <li><code>d = 8</code> ⇒ <code>(x, y) = (12, 12)</code> ⇒ Tổng <code>x + y = 12 + 12 = 24</code> (Cực tiểu!).</li>
        <li><code>d = 16</code> ⇒ <code>(x, y) = (20, 10)</code> ⇒ Tổng <code>x + y = 20 + 10 = 30</code>.</li>
        <li><code>d = 32</code> ⇒ <code>(x, y) = (36, 9)</code> ⇒ Tổng <code>x + y = 36 + 9 = 45</code> (Cực đại!).</li>
      </ul>
      <p>Bảng nghiệm hoàn chỉnh xác nhận giá trị lớn nhất của <code>x + y</code> chính xác bằng <b>45</b>.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 303 (L8 • CĐ 05): TỈ SỐ DIỆN TÍCH & TRỌNG TÂM KHỐI LƯỢNG (MASS POINTS)
     ========================================================================== */

  upgradeExam('303-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong hình học, một đoạn nối từ đỉnh tam giác tới điểm nằm trên cạnh đối diện (như <code>AD</code>, <code>BE</code>) gọi là <b>đường Cevian</b>. Hai tam giác có <b>chung chiều cao</b> thì tỉ số diện tích bằng đúng tỉ số hai cạnh đáy (vì <code>S = (đáy × cao) ÷ 2</code>). Còn phương pháp <b>Tâm tỉ cự (Mass Points)</b> đơn giản là trò chơi <b>bập bênh công viên</b>: muốn thanh gỗ cân bằng tại điểm tựa, bạn nặng phải ngồi gần điểm tựa và bạn nhẹ phải ngồi xa sao cho <code>Khối lượng × Khoảng cách</code> ở hai đầu bằng nhau, khi đó tổng khối lượng cả hai bạn dồn thẳng vào điểm tựa!</p>
      <p><b>Câu hỏi mở đường:</b> Đề bài không cho bất kỳ một góc vuông hay độ dài cạnh nào của tam giác <code>ABC</code> nên không thể dùng công thức <code>đáy × cao ÷ 2</code> trực tiếp. Nếu tự kẻ đường phụ song song mà chọn nhầm đỉnh để kẻ thì hình vẽ sẽ sinh thêm nhiều tỉ số rối rắm.</p>
      <p><b>Chìa khóa mở bài toán:</b> Hai tỉ số <code>BD : DC = 1 : 2</code> và <code>AE : EC = 3 : 1</code> có chung đỉnh <code>C</code>! Chỉ cần đặt một quả nặng tại đỉnh chung <code>C</code> là cân bằng dây chuyền tìm được ngay tỉ số <code>AP : PD</code> trên đoạn <code>AD</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đặt quả nặng tại đỉnh chung <code>C</code> để cân bằng hai đòn bẩy <code>BC</code> và <code>AC</code>):</b> Ta chọn đặt tại đỉnh <code>C</code> một quả nặng khối lượng <code>m<sub>C</sub> = 3</code> (chọn số <code>3</code> vì trên cạnh <code>AC</code> có tỉ số <code>AE : EC = 3 : 1</code>, giúp mọi khối lượng đều là số nguyên tròn trịa):</p>
      <ul>
        <li><b>Trên cạnh <code>BC</code> (điểm tựa tại <code>D</code>, <code>BD : DC = 1 : 2</code>):</b> Theo quy tắc bập bênh <code>m<sub>B</sub> × BD = m<sub>C</sub> × DC</code>, ta có <code>m<sub>B</sub> × 1 = 3 × 2 = 6 ⇒ m<sub>B</sub> = 6</code>. Lúc này toàn bộ khối lượng của hai đỉnh <code>B</code> và <code>C</code> gộp vào điểm tựa <code>D</code> là <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub> = 6 + 3 = 9</code>.</li>
        <li><b>Trên cạnh <code>AC</code> (điểm tựa tại <code>E</code>, <code>AE : EC = 3 : 1</code>):</b> Ta có <code>m<sub>A</sub> × AE = m<sub>C</sub> × EC ⇒ m<sub>A</sub> × 3 = 3 × 1 ⇒ m<sub>A</sub> = 1</code>.</li>
      </ul>
      <p><b>Bước 2 (Xác định tỉ số <code>AP : PD</code> tại giao điểm trọng tâm <code>P</code>):</b> Vì giao điểm <code>P</code> vừa nằm trên thanh <code>AD</code> vừa nằm trên thanh <code>BE</code> nên cả hệ thống 3 quả nặng cân bằng ngay tại điểm tựa chung <code>P</code>. Xét riêng thanh đòn bẩy <code>AD</code> có đầu <code>A</code> nặng <code>m<sub>A</sub> = 1</code> và đầu <code>D</code> nặng <code>m<sub>D</sub> = 9</code> cân bằng tại <code>P</code>:</p>
      <div class="math-block">${frac('AP', 'PD')} = ${frac('m<sub>D</sub>', 'm<sub>A</sub>')} = ${frac('9', '1')} &nbsp;⇒&nbsp; ${frac('AP', 'AD')} = ${frac('9', '9 + 1')} = ${frac('9', '10')}</div>
      <p><b>Bước 3 (Chuyển từ tỉ số đoạn thẳng sang diện tích qua hai tam giác chung chiều cao):</b></p>
      <ul>
        <li>Xét <code>△ABD</code> và <code>△ABC</code> có chung đường cao hạ từ đỉnh <code>A</code> xuống đường thẳng <code>BC</code>. Vì <code>BD : DC = 1 : 2</code> nên đáy <code>BD</code> chiếm ${frac('1', '1 + 2')} = ${frac('1', '3')} đáy <code>BC</code>, suy ra <code>S(ABD) = ${frac('1', '3')} × S(ABC) = ${frac('1', '3')} × 120 = 40 cm<sup>2</sup></code>.</li>
        <li>Tiếp tục xét <code>△ABP</code> và <code>△ABD</code> có chung đường cao hạ từ đỉnh <code>B</code> xuống đường thẳng <code>AD</code>. Vì đáy <code>AP</code> bằng ${frac('9', '10')} đáy <code>AD</code> nên <code>S(ABP) = ${frac('9', '10')} × S(ABD) = ${frac('9', '10')} × 40 = 36 cm<sup>2</sup></code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng diện tích cả 3 tam giác con quanh <code>P</code>: từ <code>S(ABP) = 36</code> và <code>S(ABD) = 40</code> suy ra <code>S(PBD) = 4</code>, do <code>DC = 2 × BD</code> nên <code>S(PCD) = 8 ⇒ S(PBC) = 4 + 8 = 12</code>; mặt khác <code>S(ACD) = 120 − 40 = 80</code> nên <code>S(PCA) = 80 − 8 = 72</code>. Kiểm tra tỉ số trên đường <code>BE</code>: <code>S(PAB) : S(PBC) = 36 : 12 = 3 : 1</code> khớp đúng giả thiết <code>AE : EC = 3 : 1</code>, và tổng <code>36 + 12 + 72 = 120 cm<sup>2</sup></code>! Vậy diện tích tam giác <code>ABP</code> bằng <b>36</b> <code>cm<sup>2</sup></code>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Phương pháp Bổ đề Tỉ số Diện tích 3 miền (Chuẩn trình bày tự luận Học sinh giỏi Lớp 8):</b></p>
      <p><b>Bước 1 (Chứng minh bổ đề hiệu hai tam giác chung đáy):</b> Đường thẳng <code>AD</code> cắt cạnh <code>BC</code> tại <code>D</code>. Vì <code>△ABD</code> và <code>△ACD</code> chung đường cao từ <code>A</code>, còn <code>△PBD</code> và <code>△PCD</code> chung đường cao từ <code>P</code> xuống <code>BC</code>, ta có ${frac('BD', 'DC')} = ${frac('S(ABD)', 'S(ACD)')} = ${frac('S(PBD)', 'S(PCD)')}. Theo tính chất dãy tỉ số bằng nhau ở lớp 7, lấy tử trừ tử trên mẫu trừ mẫu ta thu được bổ đề vàng: ${frac('BD', 'DC')} = ${frac('S(ABD) − S(PBD)', 'S(ACD) − S(PCD)')} = ${frac('S(PAB)', 'S(PCA)')}!</p>
      <p><b>Bước 2 (Đặt ẩn diện tích 3 miền quanh <code>P</code>):</b> Đặt <code>S<sub>1</sub> = S(PBC)</code>, <code>S<sub>2</sub> = S(PCA)</code>, <code>S<sub>3</sub> = S(PAB)</code> với tổng <code>S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = 120</code>. Áp dụng bổ đề cho cát tuyến <code>AD</code>: ${frac('S<sub>3</sub>', 'S<sub>2</sub>')} = ${frac('BD', 'DC')} = ${frac('1', '2')} ⇒ <code>S<sub>2</sub> = 2S<sub>3</sub></code>. Áp dụng tương tự cho cát tuyến <code>BE</code>: ${frac('S<sub>3</sub>', 'S<sub>1</sub>')} = ${frac('AE', 'EC')} = ${frac('3', '1')} ⇒ <code>S<sub>3</sub> = 3S<sub>1</sub></code>, suy ra <code>S<sub>2</sub> = 6S<sub>1</sub></code>.</p>
      <p><b>Bước 3:</b> Thay vào tổng: <code>S<sub>1</sub> + 6S<sub>1</sub> + 3S<sub>1</sub> = 10S<sub>1</sub> = 120 ⇒ S<sub>1</sub> = 12</code>. Vậy <code>S(ABP) = S<sub>3</sub> = 3 × 12 =</code> <b>36</b> <code>cm<sup>2</sup></code>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Kẻ đường phụ song song áp dụng thuần Định lý Thales Lớp 8:</b></p>
      <p><b>Bước 1 (Kẻ đường song song tạo tam giác đồng dạng):</b> Từ điểm <code>E</code> trên cạnh <code>AC</code>, kẻ đoạn thẳng <code>EK</code> song song với <code>BC</code> (<code>K</code> thuộc <code>AD</code>). Trong tam giác <code>△ADC</code> có <code>EK ∥ DC</code> và <code>AE : EC = 3 : 1</code> (tức <code>AE : AC = 3 : 4</code>), theo Định lý Thales và hệ quả: ${frac('AK', 'KD')} = ${frac('AE', 'EC')} = 3 ⇒ <code>KD = ${frac('1', '4')} AD</code>, và ${frac('EK', 'DC')} = ${frac('AE', 'AC')} = ${frac('3', '4')} ⇒ <code>EK = ${frac('3', '4')} DC</code>.</p>
      <p><b>Bước 2 (Xét cặp tam giác đồng hồ cát qua giao điểm <code>P</code>):</b> Vì <code>DC = 2 × BD</code> nên <code>EK = ${frac('3', '4')} × 2BD = ${frac('3', '2')} BD</code>. Hai đoạn song song <code>BD ∥ EK</code> có hai đường chéo <code>AD</code> và <code>BE</code> cắt nhau tại <code>P</code> tạo hình đồng hồ cát <code>△BDP ~ △KEP</code>: ${frac('PD', 'PK')} = ${frac('BD', 'EK')} = ${frac('2', '3')} ⇒ <code>PD = ${frac('2', '2 + 3')} KD = ${frac('2', '5')} × ${frac('1', '4')} AD = ${frac('1', '10')} AD</code>. Suy ra <code>AP = AD − PD = ${frac('9', '10')} AD</code>. Kết hợp <code>S(ABD) = ${frac('1', '3')} × 120 = 40</code>, ta tính được ngay <code>S(ABP) = ${frac('9', '10')} × 40 =</code> <b>36</b> <code>cm<sup>2</sup></code>.</p>
    `
  });

  upgradeExam('303-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Ba đường đồng quy</b> nghĩa là ba đoạn thẳng <code>AD, BE, CF</code> cùng đi qua một điểm chung duy nhất là <code>P</code>. Ký hiệu tỉ số ${frac('AF', 'FB')} chỉ hỏi đoạn <code>AF</code> gấp mấy lần đoạn <code>FB</code>. Nhớ lại tính chất dãy tỉ số bằng nhau ở lớp 7: nếu hai phân số bằng nhau ${frac('M', 'N')} = ${frac('m', 'n')} = k thì hiệu của chúng ${frac('M − m', 'N − n')} cũng bằng đúng <code>k</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu bạn chưa học hoặc trong bài thi tự luận chưa được dùng trực tiếp tên gọi "Định lý Ceva", làm thế nào để tìm tỉ số trên cạnh thứ ba <code>AB</code> từ hai tỉ số trên <code>BC</code> và <code>AC</code> mà không cần tính cụ thể diện tích bằng số như Đề 1?</p>
      <p><b>Chìa khóa mở bài toán:</b> Ba tam giác nhỏ chung đỉnh <code>P</code> là <code>S(PBC), S(PCA), S(PAB)</code> đóng vai trò chiếc cầu nối hoàn hảo: mỗi đường thẳng đi qua <code>P</code> cho một tỉ số diện tích bằng đúng tỉ số chia cạnh đối diện, chỉ cần nhân hai tỉ số lại là triệt tiêu sạch phần trung gian!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Cát tuyến Diện tích cho đường nối từ đỉnh qua <code>P</code>):</b> Xét đường thẳng nối từ đỉnh <code>A</code> đi qua <code>P</code> cắt cạnh đối diện <code>BC</code> tại <code>D</code>:</p>
      <ul>
        <li>Hai tam giác <code>△ACD</code> và <code>△ABD</code> có chung đường cao hạ từ đỉnh <code>A</code> xuống <code>BC</code> nên ${frac('S(ACD)', 'S(ABD)')} = ${frac('DC', 'BD')}.</li>
        <li>Hai tam giác nhỏ hơn <code>△PCD</code> và <code>△PBD</code> có chung đường cao hạ từ <code>P</code> xuống <code>BC</code> nên ${frac('S(PCD)', 'S(PBD)')} = ${frac('DC', 'BD')}.</li>
        <li>Áp dụng tính chất dãy tỉ số bằng nhau (lấy tử trừ tử, mẫu trừ mẫu): vì <code>S(ACD) − S(PCD) = S(PCA)</code> và <code>S(ABD) − S(PBD) = S(PAB)</code>, ta chứng minh được đẳng thức gốc cực đẹp: ${frac('S(PCA)', 'S(PAB)')} = ${frac('DC', 'BD')}.</li>
      </ul>
      <p><b>Bước 2 (Áp dụng đồng loạt bổ đề cho cả ba đường đồng quy <code>AD, BE, CF</code> tại <code>P</code>):</b> Hoàn toàn tương tự lập luận ở Bước 1 cho tia <code>BE</code> và tia <code>CF</code>, ta có ba tỉ số diện tích tương ứng với ba cạnh:</p>
      <div class="math-block">${frac('S(PCA)', 'S(PAB)')} = ${frac('DC', 'BD')} = ${frac('2', '1')} = 2, &nbsp;&nbsp; ${frac('S(PAB)', 'S(PBC)')} = ${frac('AE', 'EC')} = ${frac('3', '1')} = 3, &nbsp;&nbsp; ${frac('AF', 'FB')} = ${frac('S(PCA)', 'S(PBC)')}</div>
      <p><b>Bước 3 (Nhân bắc cầu hai tỉ số diện tích để rút ra tỉ số <code>AF / FB</code>):</b> Quan sát hai đẳng thức đầu tiên ở Bước 2, đại lượng <code>S(PAB)</code> vừa nằm ở dưới mẫu của phân số thứ nhất, vừa nằm ở trên tử của phân số thứ hai! Vì diện tích tam giác luôn dương (<code>S(PAB) &gt; 0</code>), ta nhân vế theo vế hai phân số đó để triệt tiêu <code>S(PAB)</code>:</p>
      <ul>
        <li>${frac('AF', 'FB')} = ${frac('S(PCA)', 'S(PBC)')} = ${frac('S(PCA)', 'S(PAB)')} × ${frac('S(PAB)', 'S(PBC)')} = 2 × 3 = 6.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu kết quả với các mảnh diện tích cụ thể ở Đề 1 (<code>S(PCA) = 72</code>, <code>S(PBC) = 12</code> cho <code>72 ÷ 12 = 6</code>) và kiểm tra theo vòng tích khép kín Ceva đi một vòng quanh biên tam giác <code>A → F → B → D → C → E → A</code>: ${frac('AF', 'FB')} × ${frac('BD', 'DC')} × ${frac('CE', 'EA')} = 6 × ${frac('1', '2')} × ${frac('1', '3')} = 1 (khớp 100%!). Vậy giá trị tỉ số ${frac('AF', 'FB')} bằng <b>6</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Giải siêu tốc bằng Cân đòn bẩy Trọng tâm khối lượng (Mass Points) &amp; Định lý Ceva:</b></p>
      <p><b>Bước 1 (Dùng đòn bẩy Mass Points):</b> Đặt quả nặng <code>m<sub>C</sub> = 3</code> tại đỉnh <code>C</code>. Trên thanh <code>AC</code> cân bằng tại <code>E</code> (<code>AE : EC = 3 : 1</code>), ta có <code>m<sub>A</sub> × 3 = 3 × 1 ⇒ m<sub>A</sub> = 1</code>. Trên thanh <code>BC</code> cân bằng tại <code>D</code> (<code>BD : DC = 1 : 2</code>), ta có <code>m<sub>B</sub> × 1 = 3 × 2 ⇒ m<sub>B</sub> = 6</code>.</p>
      <p><b>Bước 2 (Suy ra điểm tựa thứ ba <code>F</code> trên thanh <code>AB</code>):</b> Vì giao điểm <code>P</code> là tâm cân bằng chung của cả ba quả nặng <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>)</code>, nên tia nối từ đỉnh <code>C</code> qua tâm chung <code>P</code> bắt buộc phải đi qua đúng điểm tựa cân bằng <code>F</code> của thanh <code>AB</code>! Theo quy tắc bập bênh trên thanh <code>AB</code>: <code>m<sub>A</sub> × AF = m<sub>B</sub> × FB ⇒ 1 × AF = 6 × FB ⇒ ${frac('AF', 'FB')} =</code> <b>6</b>.</p>
      <p><i>(Ghi nhớ Định lý Ceva: Ba đường <code>AD, BE, CF</code> đồng quy nên tích ba tỉ số xoay vòng ${frac('AF', 'FB')} × ${frac('BD', 'DC')} × ${frac('CE', 'EA')} = 1 ⇒ ${frac('AF', 'FB')} = 2 × 3 = <b>6</b>).</i></p>
    `
  });

  upgradeExam('303-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong quy tắc đòn bẩy <b>Mass Points</b>, khi thanh <code>BC</code> có tỉ số khoảng cách <code>BD : DC = 2 : 3</code> và cân bằng tại điểm tựa <code>D</code>, khối lượng ở hai đầu <b>tỉ lệ nghịch</b> với cánh tay đòn: <code>2 × m<sub>B</sub> = 3 × m<sub>C</sub></code> (đầu <code>B</code> gần điểm tựa hơn nên phải nặng hơn đầu <code>C</code>!), và tổng sức nặng đè lên điểm tựa <code>D</code> là <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub></code>.</p>
      <p><b>Câu hỏi mở đường:</b> Một sai lầm rất dễ mắc khi đọc nhanh đề thi là gán khối lượng cùng chiều với độ dài đoạn thẳng (thấy <code>BD : DC = 2 : 3</code> lại đặt nhầm <code>m<sub>B</sub> = 2, m<sub>C</sub> = 3</code> làm bập bênh bị lật ngược!), hoặc đọc ngược thứ tự chữ cái của tỉ số <code>CE : EA = 1 : 2</code>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Luôn viết rõ tích <code>Khối lượng × Cánh tay đòn</code> tại từng cạnh xuất phát từ đỉnh chung <code>C</code>: chọn <code>m<sub>C</sub> = 2</code> để cả <code>m<sub>B</sub></code> lẫn <code>m<sub>A</sub></code> đều ra số nguyên đẹp không vướng phân số!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chọn khối lượng thông minh tại đỉnh chung <code>C</code> để khử sạch phân số):</b> Hai giả thiết <code>BD : DC = 2 : 3</code> (trên cạnh <code>BC</code>) và <code>CE : EA = 1 : 2</code> (trên cạnh <code>CA</code>) cùng chứa đỉnh <code>C</code>. Ở cạnh thứ nhất có tích <code>2 × m<sub>B</sub> = 3 × m<sub>C</sub></code> (cần <code>m<sub>C</sub></code> chia hết cho <code>2</code>), ở cạnh thứ hai có <code>1 × m<sub>C</sub> = 2 × m<sub>A</sub></code> (cũng cần <code>m<sub>C</sub></code> chia hết cho <code>2</code>). Vậy ta chọn ngay <b><code>m<sub>C</sub> = 2</code></b>:</p>
      <ul>
        <li>Cân bằng thanh <code>BC</code> tại điểm tựa <code>D</code>: <code>m<sub>B</sub> × BD = m<sub>C</sub> × DC ⇒ m<sub>B</sub> × 2 = 2 × 3 = 6 ⇒ m<sub>B</sub> = 3</code>. Tổng khối lượng dồn vào điểm tựa <code>D</code> là <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub> = 3 + 2 = 5</code>.</li>
        <li>Cân bằng thanh <code>CA</code> tại điểm tựa <code>E</code>: <code>m<sub>C</sub> × CE = m<sub>A</sub> × EA ⇒ 2 × 1 = m<sub>A</sub> × 2 ⇒ m<sub>A</sub> = 1</code>.</li>
      </ul>
      <p><b>Bước 2 (Tính tỉ số chia đoạn <code>AP / AD</code> và lập công thức diện tích):</b> Trên thanh <code>AD</code> cân bằng tại giao điểm <code>P</code> giữa hai quả nặng <code>m<sub>A</sub> = 1</code> (ở đầu <code>A</code>) và <code>m<sub>D</sub> = 5</code> (ở đầu <code>D</code>), ta có <code>1 × AP = 5 × PD</code>, tức là <code>AP : PD = 5 : 1</code> hay <code>AP = ${frac('5', '5 + 1')} AD = ${frac('5', '6')} AD</code>:</p>
      <div class="math-block">S(ABD) = ${frac('BD', 'BC')} × S(ABC) = ${frac('2', '2 + 3')} × 180, &nbsp;&nbsp; S(ABP) = ${frac('AP', 'AD')} × S(ABD) = ${frac('5', '6')} × S(ABD)</div>
      <p><b>Bước 3 (Thực hiện phép tính diện tích tuần tự):</b></p>
      <ul>
        <li>Vì <code>△ABD</code> và <code>△ABC</code> chung chiều cao hạ từ <code>A</code> xuống <code>BC</code> và đáy <code>BD</code> chiếm <code>2</code> phần trên tổng <code>2 + 3 = 5</code> phần của <code>BC</code>, nên <code>S(ABD) = ${frac('2', '5')} × 180 = 2 × 36 = 72 cm<sup>2</sup></code>.</li>
        <li>Vì <code>△ABP</code> và <code>△ABD</code> chung chiều cao hạ từ <code>B</code> xuống <code>AD</code> và đáy <code>AP</code> chiếm ${frac('5', '6')} đáy <code>AD</code>, nên <code>S(ABP) = ${frac('5', '6')} × 72 = 5 × 12 = 60 cm<sup>2</sup></code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Trong hệ thống Mass Points với ba quả nặng <code>(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 3, 2)</code> (tổng khối lượng bằng <code>6</code>), diện tích ba tam giác con đối diện ba đỉnh lần lượt là <code>S(PBC) = ${frac('1', '6')} × 180 = 30</code>, <code>S(PCA) = ${frac('3', '6')} × 180 = 90</code>, <code>S(PAB) = ${frac('2', '6')} × 180 = 60</code>. Kiểm tra lại cả hai tỉ số đề bài: <code>S(PAB) : S(PCA) = 60 : 90 = 2 : 3 = BD : DC</code> (khớp!) và <code>S(PBC) : S(PAB) = 30 : 60 = 1 : 2 = CE : EA</code> (khớp!), tổng <code>30 + 90 + 60 = 180 cm<sup>2</sup></code>. Vậy diện tích tam giác <code>ABP</code> bằng <b>60</b> <code>cm<sup>2</sup></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Lập hệ tỉ số diện tích 3 miền quanh <code>P</code> (Chuẩn tự luận Lớp 8 không dùng khối lượng):</b></p>
      <p><b>Bước 1 (Đặt ẩn diện tích 3 mảnh quanh giao điểm <code>P</code>):</b> Đặt <code>S<sub>1</sub> = S(PBC)</code>, <code>S<sub>2</sub> = S(PCA)</code> và <code>S<sub>3</sub> = S(PAB)</code> (đại lượng cần tìm là <code>S<sub>3</sub></code>). Tổng diện tích ba mảnh ghép khít thành tam giác lớn nên <code>S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = 180</code>.</p>
      <p><b>Bước 2 (Biểu diễn <code>S<sub>1</sub></code> và <code>S<sub>2</sub></code> theo <code>S<sub>3</sub></code>):</b> Theo bổ đề hiệu hai tam giác chung đáy:</p>
      <ul>
        <li>Qua đường thẳng <code>AD</code> cắt <code>BC</code> tại <code>D</code>: ${frac('S<sub>3</sub>', 'S<sub>2</sub>')} = ${frac('BD', 'DC')} = ${frac('2', '3')} ⇒ <code>S<sub>2</sub> = ${frac('3', '2')} S<sub>3</sub></code>.</li>
        <li>Qua đường thẳng <code>BE</code> cắt <code>CA</code> tại <code>E</code>: ${frac('S<sub>1</sub>', 'S<sub>3</sub>')} = ${frac('CE', 'EA')} = ${frac('1', '2')} ⇒ <code>S<sub>1</sub> = ${frac('1', '2')} S<sub>3</sub></code>.</li>
      </ul>
      <p><b>Bước 3:</b> Thay cả hai vào phương trình tổng diện tích: <code>${frac('1', '2')} S<sub>3</sub> + ${frac('3', '2')} S<sub>3</sub> + S<sub>3</sub> = 180 ⇔ (2 + 1) S<sub>3</sub> = 180 ⇔ 3 S<sub>3</sub> = 180 ⇒ S<sub>3</sub> =</code> <b>60</b> <code>cm<sup>2</sup></code>.</p>
    `
  });

  upgradeExam('303-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ba tỉ số <code>BD : DC = CE : EA = AF : FB = 1 : 2</code> được gọi là <b>chia cạnh đối xứng xoay vòng</b>: nếu bạn đi một vòng quanh chu vi tam giác theo chiều từ <code>B → C → A → B</code>, các điểm chia <code>D, E, F</code> đều nằm ở vị trí <code>1/3</code> cạnh đầu tiên! Khi đó tích ba tỉ số bằng <code>(1/2) × (1/2) × (1/2) = 1/8 ≠ 1</code>, nên ba đường <code>AD, BE, CF</code> không đồng quy mà khép lại ở giữa một tam giác lõi <code>△PQR</code> (bài toán nổi tiếng tam giác <code>1/7</code> của nhà vật lý Nobel Richard Feynman!).</p>
      <p><b>Câu hỏi mở đường:</b> Tam giác lõi <code>△PQR</code> nằm lơ lửng hoàn toàn bên trong, không chung bất kỳ đỉnh hay cạnh đáy nào với tam giác lớn <code>ABC</code> nên tính trực tiếp <code>đáy × cao</code> cực kỳ chật vật.</p>
      <p><b>Chìa khóa mở bài toán:</b> Thay vì tính phần lõi, hãy lấy diện tích lớn <code>S(ABC)</code> <b>trừ đi 3 tam giác viền rời nhau</b> <code>△ABP, △BCQ, △CAR</code>! Nhờ tính đối xứng xoay vòng, cả 3 tam giác viền này có diện tích bằng hệt nhau, chỉ cần tính đúng <code>1</code> mảnh <code>S(ABP)</code> là xong!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm tỉ số giao điểm trên đường <code>AD</code> để tính diện tích 1 mảnh viền <code>△ABP</code>):</b> Gọi <code>P</code> là giao điểm của <code>AD</code> và <code>BE</code>, <code>Q</code> là giao điểm của <code>BE</code> và <code>CF</code>, <code>R</code> là giao điểm của <code>CF</code> và <code>AD</code>. Xét riêng cặp đường cắt nhau <code>AD</code> và <code>BE</code> tại <code>P</code> (có <code>BD : DC = 1 : 2</code> và <code>CE : EA = 1 : 2</code>): ta dùng đòn bẩy Mass Points cho riêng cặp này bằng cách đặt <code>m<sub>C</sub> = 2</code>:</p>
      <ul>
        <li>Trên cạnh <code>BC</code> cân bằng tại <code>D</code>: <code>m<sub>B</sub> × 1 = 2 × 2 = 4 ⇒ m<sub>B</sub> = 4</code>, khối lượng gộp tại <code>D</code> là <code>m<sub>D</sub> = 4 + 2 = 6</code>.</li>
        <li>Trên cạnh <code>CA</code> cân bằng tại <code>E</code>: <code>m<sub>A</sub> × 2 = 2 × 1 = 2 ⇒ m<sub>A</sub> = 1</code>.</li>
        <li>Trên thanh <code>AD</code> cân bằng tại <code>P</code>: <code>AP : PD = m<sub>D</sub> : m<sub>A</sub> = 6 : 1 ⇒ AP = ${frac('6', '7')} AD</code> và <code>PD = ${frac('1', '7')} AD</code>.</li>
      </ul>
      <p><b>Bước 2 (Tính diện tích mảnh viền <code>△ABP</code> và kiểm tra 3 mảnh viền hoàn toàn rời nhau):</b> Vì <code>BD = ${frac('1', '3')} BC</code> nên <code>S(ABD) = ${frac('1', '3')} S(ABC)</code>, suy ra diện tích mảnh viền thứ nhất là:</p>
      <div class="math-block">S(ABP) = ${frac('AP', 'AD')} × S(ABD) = ${frac('6', '7')} × ${frac('1', '3')} S(ABC) = ${frac('2', '7')} S(ABC)</div>
      <p>Nhờ tính đối xứng xoay vòng (vai trò ba cặp cạnh hoàn toàn như nhau khi xoay <code>A → B → C → A</code>), hai mảnh viền còn lại cũng có diện tích y hệt: <code>S(BCQ) = ${frac('2', '7')} S(ABC)</code> và <code>S(CAR) = ${frac('2', '7')} S(ABC)</code>.</p>
      <p><b>Bước 3 (Chứng minh không chồng lấn &amp; Trừ ba mảnh viền tìm diện tích tam giác lõi <code>△PQR</code>):</b> Ta kiểm tra thứ tự các điểm trên đoạn <code>AD</code>: xét tam giác <code>△CAD</code> có diện tích <code>${frac('2', '3')} S(ABC)</code>, trong đó mảnh <code>S(CAR) = ${frac('2', '7')} S(ABC)</code> nên <code>${frac('AR', 'AD')} = ${frac('2/7', '2/3')} = ${frac('3', '7')}</code>. Vì <code>${frac('3', '7')} AD &lt; ${frac('6', '7')} AD</code> nên bốn điểm nằm đúng theo thứ tự <b><code>A – R – P – D</code></b> (trên đoạn <code>AD</code> thì <code>△CAR</code> chiếm đoạn <code>AR</code>, <code>△BCQ</code> chứa đoạn <code>PD</code>, để trống đúng đoạn cạnh lõi <code>RP = ${frac('3', '7')} AD</code> ở giữa!). Điều này khẳng định ba tam giác viền <code>△ABP</code>, <code>△BCQ</code>, <code>△CAR</code> hoàn toàn rời nhau và khép kín quanh <code>△PQR</code>:</p>
      <ul>
        <li><code>S(PQR) = S(ABC) − [S(ABP) + S(BCQ) + S(CAR)] = S(ABC) − 3 × ${frac('2', '7')} S(ABC) = ${frac('1', '7')} S(ABC) = ${frac('140', '7')} = 20 cm<sup>2</sup></code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra toàn bộ các mảnh rời nhau phủ kín tam giác <code>ABC</code> diện tích <code>140 cm<sup>2</sup></code>: mỗi mảnh viền rộng <code>${frac('2', '7')} × 140 = 40 cm<sup>2</sup></code>, ba mảnh viền rộng <code>3 × 40 = 120 cm<sup>2</sup></code>, cộng với tam giác lõi ở chính giữa <code>20 cm<sup>2</sup></code> vừa khít <code>120 + 20 = 140 cm<sup>2</sup></code> (ngoài ra mỗi góc nhỏ như <code>△BDP</code> rộng <code>${frac('1', '7')} × S(ABD) = ${frac('140', '21')} = ${frac('20', '3')} cm<sup>2</sup></code>). Vậy diện tích tam giác nhỏ ở giữa bằng <b>20</b> <code>cm<sup>2</sup></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Góc nhìn Bù trừ Diện tích 3 nhát cắt <code>1/3</code> của Feynman &amp; Công thức Định lý Routh:</b></p>
      <p><b>Bước 1 (Bù trừ diện tích trực quan):</b> Xét ba tam giác lớn <code>△ABD</code>, <code>△BCE</code>, <code>△CAF</code> — mỗi tam giác có đáy bằng <code>1/3</code> cạnh tương ứng nên mỗi tam giác có diện tích đúng bằng <code>${frac('1', '3')} S(ABC)</code>. Nếu ta lấy tờ giấy <code>△ABC</code> cắt bỏ cả 3 tam giác này đi để giữ lại phần lõi <code>△PQR</code> ở giữa, tổng diện tích bị trừ là <code>3 × ${frac('1', '3')} S = S</code>. Nhưng hãy nhìn kỹ 3 góc: ba tam giác nhỏ ở góc là <code>△BDP</code> (nằm chung trong cả <code>△ABD</code> và <code>△BCE</code>), <code>△CEQ</code> và <code>△AFR</code> đã bị cắt trùng tới <b>2 lần</b>!</p>
      <p><b>Bước 2 (Cộng bù lại 3 tam giác nhỏ bị trừ đúp):</b> Vì <code>PD = ${frac('1', '7')} AD</code> nên mỗi tam giác góc có diện tích <code>S(BDP) = ${frac('1', '7')} S(ABD) = ${frac('1', '7')} × ${frac('1', '3')} S = ${frac('1', '21')} S</code>. Cộng bù 3 góc đó lại: <code>S(PQR) = S − S + 3 × ${frac('1', '21')} S = ${frac('1', '7')} S = 140 ÷ 7 =</code> <b>20</b> <code>cm<sup>2</sup></code>.</p>
      <p><i>(Đối chiếu Định lý Routh tổng quát với tỉ số xoay vòng <code>x = y = z = 1/2</code>: tỉ lệ diện tích lõi bằng <code>(xyz − 1)<sup>2</sup> ÷ (xy + y + 1)<sup>3</sup> = (1/8 − 1)<sup>2</sup> ÷ (7/4)<sup>3</sup> = (49/64) ÷ (343/64) = 1/7</code> ⇒ <b>20</b> <code>cm<sup>2</sup></code>!).</i></p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 304 (L8 • CĐ 12): XÁC SUẤT HÌNH HỌC 2 CHIỀU
     ========================================================================== */

  upgradeExam('304-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu giá trị tuyệt đối <code>|x − y|</code> đo <b>khoảng cách chênh lệch</b> giữa hai số <code>x</code> và <code>y</code> không kể ai lớn hơn (ví dụ An đến phút <code>10</code>, Bình đến phút <code>22</code> thì <code>|10 − 22| = 12</code> phút). Còn <b>Xác suất hình học</b> dùng khi kết quả ngẫu nhiên không phải các viên bi rời rạc đếm được mà là mọi điểm thời gian thực liên tục trên một đoạn thẳng hay mặt phẳng: khi đó xác suất chính bằng <code>Diện tích vùng thuận lợi ÷ Tổng diện tích không gian mẫu</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Có học sinh nghĩ đơn giản "mỗi người ở lại 15 phút trên tổng 60 phút nên xác suất gặp là <code>15/60 = 1/4</code> hoặc <code>30/60 = 1/2</code>" — cả hai đều sai, vì người đến vào phút thứ <code>55</code> chỉ chờ trong khoảng còn lại hoặc người kia có thể đến sớm hơn mình tới <code>15</code> phút lẫn muộn hơn tới <code>15</code> phút!</p>
      <p><b>Chìa khóa mở bài toán:</b> Biểu diễn thời điểm đến <code>(x, y)</code> thành một điểm trong hình vuông <code>60 × 60</code>. Thay vì tính trực tiếp hình lục giác gặp nhau ở giữa, hãy trừ đi <b>hai tam giác vuông cân không gặp nhau</b> ở hai góc!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dựng hình vuông Không gian mẫu từ hai biến thời gian độc lập):</b> Tính mốc <code>0</code> là lúc <code>2:00</code> chiều và mốc <code>60</code> là lúc <code>3:00</code> chiều. Gọi <code>x</code> (với <code>0 ≤ x ≤ 60</code>) là số phút sau <code>2:00</code> mà An đến, và <code>y</code> (với <code>0 ≤ y ≤ 60</code>) là số phút sau <code>2:00</code> mà Bình đến. Vì hai bạn đến hoàn toàn ngẫu nhiên đều và độc lập, mỗi cặp thời điểm <code>(x, y)</code> ứng với một điểm rải đều bên trong hình vuông lớn cạnh <code>60</code> trên hệ trục tọa độ <code>Oxy</code>, có tổng diện tích là:</p>
      <ul>
        <li><code>S<sub>tổng</sub> = 60 × 60 = 3600</code>.</li>
      </ul>
      <p><b>Bước 2 (Viết điều kiện gặp nhau và xác định hai vùng "lỡ hẹn" ở góc):</b> Hai bạn gặp được nhau khi người đến trước chưa kịp bỏ về lúc người đến sau tới nơi, tức là độ lệch thời gian đến của họ không vượt quá <code>15</code> phút: <code>|x − y| ≤ 15</code> (hay <code>x − 15 ≤ y ≤ x + 15</code>). Ngược lại, hai bạn <b>không gặp nhau</b> khi rơi vào một trong hai trường hợp rời nhau:</p>
      <ul>
        <li><b>An đến quá sớm so với Bình (<code>y &gt; x + 15</code>):</b> Miền này nằm ở góc trên-bên trái hình vuông, là một tam giác vuông cân có hai cạnh góc vuông dài <code>60 − 15 = 45</code>.</li>
        <li><b>Bình đến quá sớm so với An (<code>x &gt; y + 15</code>):</b> Miền này nằm ở góc dưới-bên phải hình vuông, cũng là một tam giác vuông cân có hai cạnh góc vuông dài <code>60 − 15 = 45</code>.</li>
      </ul>
      <div class="math-block">P(gặp nhau) = 1 − ${frac('S<sub>không gặp</sub>', 'S<sub>tổng</sub>')} = 1 − ${frac('2 × (45 × 45 ÷ 2)', '60 × 60')} = 1 − ${frac('45<sup>2</sup>', '60<sup>2</sup>')} = ${frac('7', '16')}</div>
      <p><b>Bước 3 (Rút gọn phân số tỉ số diện tích):</b> Hai tam giác vuông cân cạnh <code>45</code> khi ghép chung cạnh huyền lại vừa khít thành một hình vuông cạnh <code>45</code> có diện tích <code>S<sub>không gặp</sub> = 45 × 45 = 2025</code>. Suy ra diện tích dải lục giác gặp nhau ở giữa là <code>3600 − 2025 = 1575</code>. Chia cả tử và mẫu của <code>1575 / 3600</code> cho <code>225</code> (hoặc rút gọn trước <code>45 / 60 = 3 / 4</code> nên <code>(45 / 60)<sup>2</sup> = 9 / 16</code>), ta được <code>1 − 9/16 = 7/16</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra hai ngưỡng biên thực tế của công thức <code>1 − [(60 − t) ÷ 60]<sup>2</sup></code> với thời gian chờ <code>t</code>: nếu <code>t = 0</code> phút (đến rồi về ngay) công thức cho <code>1 − 1 = 0</code> (hợp lý!); nếu <code>t = 60</code> phút (chờ suốt 1 tiếng) công thức cho <code>1 − 0 = 1</code> (chắc chắn gặp!); tại <code>t = 15</code> phút (<code>43.75%</code>), cộng diện tích gặp <code>1575</code> và không gặp <code>2025</code> bằng đúng <code>3600</code>. Vậy xác suất hai bạn gặp được nhau là <b>7/16</b>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Đổi đơn vị "15 phút = 1 ô lưới" để đếm diện tích nhẩm trong 5 giây:</b></p>
      <p><b>Bước 1 (Thu phóng đơn vị đo):</b> Vì khoảng hẹn <code>60</code> phút gấp đúng <code>4</code> lần thời gian chờ <code>15</code> phút, ta chọn <code>15 phút</code> làm <code>1</code> đơn vị thời gian mới (tức đặt <code>u = x ÷ 15</code> và <code>v = y ÷ 15</code>). Phép thu đồng dạng cùng tỉ lệ trên cả hai trục luôn giữ nguyên mọi tỉ số diện tích! Khi đó hình vuông không gian mẫu trở thành lưới nhỏ <code>4 × 4</code> có tổng diện tích chỉ bằng <code>4 × 4 = 16</code> ô vuông đơn vị.</p>
      <p><b>Bước 2 (Tính phần bù và phần thuận lợi trên lưới <code>4 × 4</code>):</b> Điều kiện không gặp nhau là <code>|u − v| &gt; 1</code>, ứng với hai tam giác vuông cân ở hai góc mà mỗi cạnh góc vuông dài đúng <code>4 − 1 = 3</code> ô. Tổng diện tích hai tam giác góc này là <code>2 × (3 × 3 ÷ 2) = 9</code> ô đơn vị. Phần gặp nhau ở giữa có diện tích <code>16 − 9 = 7</code> ô đơn vị trên tổng <code>16</code> ô, cho ngay xác suất tối giản là <b>7/16</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Tính trực tiếp diện tích lục giác gặp nhau &amp; Liên hệ mô phỏng Monte Carlo:</b></p>
      <p><b>Bước 1 (Tính trực tiếp không qua phần bù):</b> Trên lưới <code>4 × 4</code> (đơn vị <code>15</code> phút), ta chia khoảng đến của An từ <code>0</code> đến <code>4</code> và đo độ rộng cửa sổ thời gian Bình đến mà vẫn gặp được An: ở hai đầu mút <code>u = 0</code> hoặc <code>u = 4</code> cửa sổ gặp chỉ rộng <code>1</code> đơn vị, còn ở chính giữa <code>1 ≤ u ≤ 3</code> cửa sổ gặp mở rộng tới <code>2</code> đơn vị (sớm hơn 1 hoặc muộn hơn 1). Tính tổng diện tích các dải hình thang và hình chữ nhật này cũng thu được đúng <code>7</code> đơn vị diện tích trên tổng <code>16</code>, tức xác suất bằng <b>7/16</b>.</p>
      <p><b>Bước 2 (Kiểm chứng bằng lập trình Mô phỏng Monte Carlo):</b> Trong Khoa học Dữ liệu, khi viết chương trình sinh ngẫu nhiên <code>1,000,000</code> cặp số thực <code>(x, y)</code> trong <code>[0, 60]</code> và đếm tỉ lệ cặp thỏa mãn <code>|x − y| ≤ 15</code>, tần suất thực nghiệm luôn hội tụ sát sạt quanh con số <code>0.4375</code>, khẳng định đáp số giải tích <b>7/16</b> chính xác tuyệt đối.</p>
    `
  });

  upgradeExam('304-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu đoạn <code>[0, 6]</code> gồm <b>tất cả các số thực từ <code>0</code> đến <code>6</code></b> (kể cả số thập phân lẻ như <code>1.25</code> hay <code>3.999</code>, không phải chỉ 7 số nguyên <code>0..6</code>!). Khi hai số thực <code>x, y</code> được chọn độc lập và đều trên <code>[0, 6]</code>, điểm <code>(x, y)</code> rơi đều khắp hình vuông cạnh <code>6</code>, và một đường thẳng ranh giới như <code>x + y = 4</code> có bề dày bằng <code>0</code> nên diện tích riêng của đường biên bằng <code>0</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Một lỗi sai cực nặng của người mới học là liệt kê các số nguyên <code>0, 1, 2, 3, 4, 5, 6</code> (<code>7 × 7 = 49</code> cặp nguyên) rồi đếm — cách đếm rời rạc đó cho đáp số sai hẳn vì đề bài chọn <b>số thực</b> liên tục! Mặt khác, miền <code>x + y ≥ 4</code> trong hình vuông là một hình ngũ giác lệch nên tính diện tích trực tiếp dễ nhầm.</p>
      <p><b>Chìa khóa mở bài toán:</b> Dùng <b>phần bù hình học</b>: miền ngược lại <code>x + y &lt; 4</code> nằm gọn ở góc gốc tọa độ <code>O(0, 0)</code> chỉ là một tam giác vuông cân duy nhất!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn không gian mẫu bằng hình vuông trên mặt phẳng tọa độ <code>Oxy</code>):</b> Đặt biến thực thứ nhất <code>x ∈ [0, 6]</code> lên trục hoành <code>Ox</code> và biến thực thứ hai <code>y ∈ [0, 6]</code> lên trục tung <code>Oy</code>. Vì <code>x</code> và <code>y</code> được chọn ngẫu nhiên đều và độc lập với nhau, mọi điểm <code>(x, y)</code> phủ đều lên hình vuông <code>OABC</code> giới hạn bởi <code>0 ≤ x ≤ 6</code> và <code>0 ≤ y ≤ 6</code>, có tổng diện tích là:</p>
      <ul>
        <li><code>S<sub>hình vuông</sub> = 6 × 6 = 36</code>.</li>
      </ul>
      <p><b>Bước 2 (Vẽ đường thẳng ranh giới <code>x + y = 4</code> và tính qua miền phần bù):</b> Trên mặt phẳng tọa độ, đường thẳng <code>x + y = 4</code> cắt trục hoành tại điểm <code>M(4, 0)</code> (khi cho <code>y = 0</code>) và cắt trục tung tại điểm <code>N(0, 4)</code> (khi cho <code>x = 0</code>). Vì <code>4 &lt; 6</code> nên cả hai giao điểm <code>M</code> và <code>N</code> đều nằm trọn trên hai cạnh của hình vuông! Đường thẳng <code>MN</code> chia hình vuông thành hai miền: miền phía trên-phải thỏa mãn <code>x + y ≥ 4</code> (hình ngũ giác) và miền phần bù ở góc gốc tọa độ thỏa mãn <code>x + y &lt; 4</code> (tam giác vuông <code>△OMN</code> vuông tại <code>O</code>):</p>
      <div class="math-block">P(x + y ≥ 4) = 1 − ${frac('S<sub>△OMN</sub>', 'S<sub>hình vuông</sub>')} = 1 − ${frac('4 × 4 ÷ 2', '6 × 6')} = 1 − ${frac('8', '36')} = ${frac('7', '9')}</div>
      <p><b>Bước 3 (Giải thích chi tiết phép tính diện tích và rút gọn phân số):</b></p>
      <ul>
        <li>Tam giác vuông <code>△OMN</code> có hai cạnh góc vuông là <code>OM = 4</code> và <code>ON = 4</code>, nên diện tích phần bù là <code>S<sub>bù</sub> = (4 × 4) ÷ 2 = 8</code>.</li>
        <li>Suy ra diện tích miền ngũ giác thỏa mãn <code>x + y ≥ 4</code> là <code>S<sub>thuận lợi</sub> = 36 − 8 = 28</code> (lưu ý: đoạn thẳng biên <code>MN</code> nơi xảy ra dấu bằng <code>x + y = 4</code> chỉ là một nét kẻ dài không có bề rộng nên diện tích bằng <code>0</code>, không làm thay đổi tỉ số diện tích!).</li>
        <li>Chia cả tử và mẫu của phân số <code>28 / 36</code> cho ước chung lớn nhất <code>4</code>, ta được phân số tối giản <code>7 / 9</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng cách chia miền thuận lợi <code>x + y ≥ 4</code> thành hai hình quen thuộc theo đường đứng <code>x = 4</code>: phần bên phải (<code>4 ≤ x ≤ 6, 0 ≤ y ≤ 6</code>) là hình chữ nhật diện tích <code>2 × 6 = 12</code>; phần bên trái (<code>0 ≤ x ≤ 4, 4 − x ≤ y ≤ 6</code>) là hình thang vuông có hai đáy <code>2</code> và <code>6</code>, chiều cao <code>4</code>, diện tích <code>(2 + 6) × 4 ÷ 2 = 16</code>. Cộng lại <code>12 + 16 = 28</code>, chia <code>36</code> bằng đúng <b>7/9</b>! Vậy xác suất cần tìm là <b>7/9</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Tính trực tiếp diện tích miền ngũ giác <code>x + y ≥ 4</code> bằng phương pháp Cắt lát hình học:</b></p>
      <p><b>Bước 1 (Chia miền theo hoành độ <code>x</code> tại mốc chuyển tiếp <code>x = 4</code>):</b> Ta cần tìm diện tích phần hình vuông <code>[0, 6] × [0, 6]</code> mà tung độ <code>y</code> thỏa mãn đồng thời <code>0 ≤ y ≤ 6</code> và <code>y ≥ 4 − x</code>:</p>
      <ul>
        <li><b>Lát 1 (Khi <code>4 ≤ x ≤ 6</code>):</b> Vì <code>x ≥ 4</code> nên <code>4 − x ≤ 0</code>, tức mọi giá trị <code>y</code> từ <code>0</code> đến <code>6</code> đều tự động thỏa mãn <code>x + y ≥ 4</code>! Miền này là hình chữ nhật rộng <code>6 − 4 = 2</code>, cao <code>6</code>, có diện tích <code>S<sub>1</sub> = 2 × 6 = 12</code>.</li>
        <li><b>Lát 2 (Khi <code>0 ≤ x ≤ 4</code>):</b> Tung độ <code>y</code> chạy từ đường chéo <code>4 − x</code> lên đỉnh <code>6</code>, tạo thành một hình thang vuông đứng có cạnh đáy nhỏ (tại <code>x = 0</code>) dài <code>6 − 4 = 2</code>, cạnh đáy lớn (tại <code>x = 4</code>) dài <code>6 − 0 = 6</code>, chiều cao ngang bằng <code>4</code> ⇒ Diện tích <code>S<sub>2</sub> = (2 + 6) × 4 ÷ 2 = 16</code>.</li>
      </ul>
      <p><b>Bước 2:</b> Cộng hai phần rời nhau: <code>S = 12 + 16 = 28</code>. Chia cho diện tích không gian mẫu <code>36</code> và rút gọn cho <code>4</code> thu được đáp số tối giản <b>7/9</b>.</p>
    `
  });

  upgradeExam('304-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Khác với hai bài số thực liên tục ở trên, bài rút thẻ này là <b>xác suất rời rạc đồng khả năng</b>: mỗi cặp thẻ <code>(a, b)</code> rút từ hai hộp đều có cơ hội xuất hiện ngang nhau, nên xác suất bằng <code>Số cặp thẻ thỏa mãn ÷ Tổng số cặp thẻ có thể rút</code>. Còn <b>Biến cố đối</b> là tình huống ngược lại hoàn toàn: vì mọi tích số nguyên hoặc là <i>Chẵn</i> hoặc là <i>Lẻ</i>, nên <code>Xác suất(Tích chẵn) = 1 − Xác suất(Tích lẻ)</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu đếm xuôi "Tích hai số là số chẵn", bạn phải chia tới 3 trường hợp (Chẵn × Chẵn, Chẵn × Lẻ, Lẻ × Chẵn) và rất dễ cộng trùng trường hợp Chẵn × Chẵn! Một bẫy nữa là tưởng cả hai hộp 5 thẻ đều có 3 thẻ lẻ giống nhau!</p>
      <p><b>Chìa khóa mở bài toán:</b> Tích của hai số nguyên chỉ là <b>số lẻ</b> trong duy nhất 1 trường hợp là <b>Lẻ × Lẻ</b>! Chỉ cần đếm riêng số thẻ lẻ ở từng hộp rồi lấy <code>1</code> trừ đi là gọn sạch tuyệt đối!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm tổng số kết quả đồng khả năng của không gian mẫu):</b> Phép thử gồm hai hành động độc lập nối tiếp nhau: rút ngẫu nhiên <code>1</code> thẻ từ <code>5</code> thẻ của Hộp I (<code>{1, 2, 3, 4, 5}</code>) có <code>5</code> cách, ứng với mỗi cách đó lại có <code>5</code> cách rút <code>1</code> thẻ từ <code>5</code> thẻ của Hộp II (<code>{6, 7, 8, 9, 10}</code>). Theo quy tắc nhân, tổng số cặp kết quả <code>(a, b)</code> đồng khả năng là:</p>
      <ul>
        <li><code>n(Ω) = 5 × 5 = 25</code> cặp thẻ.</li>
      </ul>
      <p><b>Bước 2 (Sử dụng Biến cố đối "Tích hai số là số lẻ"):</b> Nhắc lại quy tắc chẵn lẻ từ gốc của phép nhân: chỉ cần ít nhất một trong hai số chia hết cho <code>2</code> thì tích của chúng chắc chắn chia hết cho <code>2</code> (là số chẵn). Vì vậy, biến cố ngược lại — tích <code>a × b</code> là <b>số lẻ</b> — chỉ xảy ra khi và chỉ khi <b>cả <code>a</code> và <code>b</code> đều là số lẻ</b>:</p>
      <div class="math-block">P(tích chẵn) = 1 − P(tích lẻ) = 1 − ${frac('Số thẻ lẻ Hộp I × Số thẻ lẻ Hộp II', '5 × 5')} = 1 − ${frac('3 × 2', '25')} = ${frac('19', '25')}</div>
      <p><b>Bước 3 (Phân loại cẩn thận số thẻ lẻ của từng hộp và tính kết quả):</b> Ta liệt kê trực tiếp để không bao giờ đếm nhầm số lẻ giữa hai hộp (dù cả hai hộp đều có 5 số liên tiếp nhưng điểm bắt đầu chẵn/lẻ khác nhau!):</p>
      <ul>
        <li><b>Hộp I <code>{1, 2, 3, 4, 5}</code>:</b> Bắt đầu và kết thúc bằng số lẻ nên có <b><code>3</code> thẻ lẻ</b> là <code>{1, 3, 5}</code> (và <code>2</code> thẻ chẵn <code>{2, 4}</code>).</li>
        <li><b>Hộp II <code>{6, 7, 8, 9, 10}</code>:</b> Bắt đầu và kết thúc bằng số chẵn nên chỉ có <b><code>2</code> thẻ lẻ</b> là <code>{7, 9}</code> (và <code>3</code> thẻ chẵn <code>{6, 8, 10}</code>).</li>
      </ul>
      <p>Số cặp thẻ <code>(a, b)</code> cho tích lẻ là <code>3 × 2 = 6</code> cặp (cụ thể là <code>(1,7), (1,9), (3,7), (3,9), (5,7), (5,9)</code>). Suy ra số cặp thẻ cho tích chẵn là <code>25 − 6 = 19</code> cặp. Phân số xác suất là <code>19 / 25</code> (đã tối giản vì <code>19</code> là số nguyên tố).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo bằng cách đếm trực tiếp số cặp tích chẵn theo hai nhánh rời nhau của Hộp I: nếu Hộp I bốc trúng chẵn (<code>2</code> cách) thì Hộp II bốc thẻ nào trong <code>5</code> thẻ tích cũng chẵn (<code>2 × 5 = 10</code> cặp); nếu Hộp I bốc trúng lẻ (<code>3</code> cách) thì Hộp II phải bốc trúng chẵn (<code>3</code> cách, cho <code>3 × 3 = 9</code> cặp). Tổng cộng <code>10 + 9 = 19</code> cặp tích chẵn, cộng với <code>6</code> cặp tích lẻ vừa khít <code>25</code> cặp! Vậy xác suất cần tìm là <b>19/25</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phân hoạch trực tiếp thành 3 trường hợp rời nhau <code>(Chẵn × Chẵn) + (Chẵn × Lẻ) + (Lẻ × Chẵn)</code>:</b></p>
      <p><b>Bước 1 (Thống kê số lượng Chẵn – Lẻ ở mỗi hộp):</b> Hộp I có <code>2</code> thẻ chẵn <code>{2, 4}</code> và <code>3</code> thẻ lẻ <code>{1, 3, 5}</code>. Hộp II có <code>3</code> thẻ chẵn <code>{6, 8, 10}</code> và <code>2</code> thẻ lẻ <code>{7, 9}</code>.</p>
      <p><b>Bước 2 (Đếm riêng từng trường hợp tạo ra tích chẵn không trùng lặp):</b></p>
      <ul>
        <li><b>Trường hợp 1 (Hộp I Chẵn, Hộp II Chẵn):</b> <code>2 × 3 = 6</code> cặp.</li>
        <li><b>Trường hợp 2 (Hộp I Chẵn, Hộp II Lẻ):</b> <code>2 × 2 = 4</code> cặp.</li>
        <li><b>Trường hợp 3 (Hộp I Lẻ, Hộp II Chẵn):</b> <code>3 × 3 = 9</code> cặp.</li>
      </ul>
      <p><b>Bước 3:</b> Cộng ba trường hợp đôi một rời nhau được <code>6 + 4 + 9 = 19</code> cặp thuận lợi trên không gian mẫu <code>5 × 5 = 25</code> cặp, cho xác suất bằng ${frac('19', '25')}, tức phân số tối giản <b>19/25</b>.</p>
    `
  });

  upgradeExam('304-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ba đoạn thẳng có độ dài dương <code>a, b, c</code> ghép khép kín được thành một tam giác khi và chỉ khi thỏa mãn <b>Bất đẳng thức tam giác</b>: tổng hai đoạn bất kỳ luôn lớn hơn đoạn thứ ba (<code>a + b &gt; c</code>, <code>b + c &gt; a</code>, <code>c + a &gt; b</code>). Hãy thử tưởng tượng: nếu thanh gỗ dài <code>1 m</code> mà riêng một đoạn đã dài <code>0.6 m</code>, hai đoạn còn lại cộng vào mới được <code>0.4 m</code> thì gập sát xuống cũng không chạm tới nhau!</p>
      <p><b>Câu hỏi mở đường:</b> Bẫy kinh điển nhất của bài toán bẻ gậy này là nhầm lẫn với cách "chọn 1 điểm bẻ làm đôi, rồi chọn ngẫu nhiên 1 trong 2 nửa để bẻ tiếp" (cách bẻ tuần tự đó cho xác suất khác hẳn!). Ở đây đề bài chọn <b>hai điểm ngẫu nhiên độc lập</b> cùng lúc trên thanh gỗ dài <code>1</code> mét!</p>
      <p><b>Chìa khóa mở bài toán:</b> Vì tổng ba đoạn luôn bằng <code>a + b + c = 1</code>, điều kiện <code>b + c &gt; a</code> tương đương với <code>1 − a &gt; a ⇔ a &lt; 1/2</code>! Tức là cả ba đoạn đều phải <b>ngắn hơn nửa thanh gỗ (<code>&lt; 1/2</code>)</b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập không gian mẫu hình vuông đơn vị <code>1 × 1</code>):</b> Coi thanh gỗ dài <code>1</code> mét là đoạn thẳng từ tọa độ <code>0</code> đến tọa độ <code>1</code>. Gọi <code>x ∈ [0, 1]</code> là vị trí nhát bẻ thứ nhất và <code>y ∈ [0, 1]</code> là vị trí nhát bẻ thứ hai. Vì hai điểm được chọn ngẫu nhiên đều và độc lập, cặp <code>(x, y)</code> phân bố đều trên hình vuông đơn vị cạnh <code>1</code> có tổng diện tích <code>S<sub>Ω</sub> = 1 × 1 = 1</code>. Đường chéo <code>x = y</code> (hai điểm trùng nhau) có diện tích bằng <code>0</code> và chia hình vuông thành hai tam giác vuông lớn đối xứng nhau là miền <code>0 &lt; x &lt; y &lt; 1</code> (diện tích <code>1/2</code>) và miền <code>0 &lt; y &lt; x &lt; 1</code> (diện tích <code>1/2</code>).</p>
      <p><b>Bước 2 (Rút gọn điều kiện lập thành tam giác về ngưỡng trần <code>1/2</code>):</b> Xét trên nửa thứ nhất nơi <code>x &lt; y</code>, ba đoạn gỗ rời ra có độ dài lần lượt từ trái sang phải là <code>a = x</code>, <code>b = y − x</code> và <code>c = 1 − y</code> (có tổng cố định <code>a + b + c = x + (y − x) + (1 − y) = 1</code>). Điều kiện bất đẳng thức tam giác <code>a &lt; b + c</code> khi cộng thêm <code>a</code> vào hai vế trở thành <code>2a &lt; a + b + c = 1 ⇔ a &lt; ${frac('1', '2')}</code>. Áp dụng tương tự cho <code>b</code> và <code>c</code>, hệ điều kiện cần và đủ trên nửa <code>x &lt; y</code> là:</p>
      <div class="math-block">x &lt; ${frac('1', '2')}, &nbsp;&nbsp; y − x &lt; ${frac('1', '2')}, &nbsp;&nbsp; 1 − y &lt; ${frac('1', '2')} &nbsp;(tức y &gt; ${frac('1', '2')})</div>
      <p><b>Bước 3 (Tính diện tích hai tam giác thuận lợi đối xứng nhau):</b></p>
      <ul>
        <li>Trên nửa <code>0 &lt; x &lt; y &lt; 1</code>: ba ràng buộc <code>0 &lt; x &lt; 1/2</code>, <code>y &gt; 1/2</code> và <code>y &lt; x + 1/2</code> giới hạn đúng một tam giác vuông cân có ba đỉnh là <code>(0, 1/2)</code>, <code>(1/2, 1/2)</code> và <code>(1/2, 1)</code>! Tam giác này vuông tại <code>(1/2, 1/2)</code> với hai cạnh góc vuông đều dài <code>1/2</code>, nên có diện tích bằng <code>${frac('1', '2')} × ${frac('1', '2')} × ${frac('1', '2')} = ${frac('1', '8')}</code>.</li>
        <li>Hoàn toàn đối xứng trên nửa còn lại <code>0 &lt; y &lt; x &lt; 1</code> (đổi vai trò <code>x</code> và <code>y</code>), miền ghép được tam giác cũng là một tam giác vuông cân có ba đỉnh <code>(1/2, 0)</code>, <code>(1/2, 1/2)</code>, <code>(1, 1/2)</code> với diện tích bằng <code>${frac('1', '8')}</code>.</li>
      </ul>
      <p>Tổng diện tích thuận lợi trên toàn hình vuông là <code>${frac('1', '8')} + ${frac('1', '8')} = ${frac('2', '8')} = ${frac('1', '4')}</code>, chia cho tổng diện tích <code>1</code> được xác suất bằng <code>1/4</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử một điểm nằm chính giữa miền thuận lợi thứ nhất là <code>(x, y) = (0.25, 0.65)</code>: thỏa mãn <code>x = 0.25 &lt; 0.5</code>, <code>y = 0.65 &gt; 0.5</code>, <code>y − x = 0.40 &lt; 0.5</code>, ba đoạn gỗ <code>(0.25, 0.40, 0.35)</code> ghép thành tam giác hợp lệ! Ngược lại thử điểm ngoài miền như <code>(x, y) = (0.2, 0.4)</code> cho ba đoạn <code>(0.2, 0.2, 0.6)</code> không ghép được vì <code>0.2 + 0.2 &lt; 0.6</code>. Vậy xác suất để 3 đoạn gỗ xếp thành một tam giác là <b>1/4</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Biểu diễn trên Tam giác đều Đường trung bình (Định lý Viviani) trực quan trong 1 ánh nhìn:</b></p>
      <p><b>Bước 1 (Liên hệ tổng ba đoạn không đổi <code>a + b + c = 1</code> với Tam giác đều):</b> Theo Định lý Viviani trong hình học phẳng, nếu lấy một tam giác đều có chiều cao đúng bằng <code>1</code>, thì từ bất kỳ điểm <code>M</code> nào nằm bên trong tam giác đều đó, tổng ba khoảng cách vuông góc <code>a, b, c</code> hạ từ <code>M</code> xuống 3 cạnh luôn không đổi và bằng đúng chiều cao <code>1</code>! Hơn nữa, trên nửa <code>0 &lt; x &lt; y &lt; 1</code>, phép biến đổi <code>(a, b) = (x, y − x)</code> chỉ là phép trượt tuyến tính bảo toàn nguyên vẹn diện tích mọi miền phẳng nên điểm <code>M</code> cũng phân bố đều trong tam giác đều đó.</p>
      <p><b>Bước 2 (Cắt tam giác đều bằng 3 đường trung bình):</b> Ba đường thẳng <code>a = 1/2</code>, <code>b = 1/2</code>, <code>c = 1/2</code> chính là <b>3 đường trung bình</b> nối trung điểm các cạnh của tam giác đều, chia tam giác đều thành <code>4</code> tam giác đều con bằng hệt nhau! Ba tam giác con ở 3 góc ứng với việc có một đoạn <code>&gt; 1/2</code>, chỉ duy nhất <b><code>1</code> tam giác con ở chính giữa</b> thỏa mãn cả ba điều kiện <code>a &lt; 1/2, b &lt; 1/2, c &lt; 1/2</code>, chiếm tỉ lệ diện tích đúng bằng ${frac('1', '4')}, tức xác suất là <b>1/4</b>.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 305 (L8 • CĐ 04): BẤT ĐẲNG THỨC CHỌN ĐIỂM RƠI
     ========================================================================== */

  upgradeExam('305-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Tìm <b>Giá trị nhỏ nhất (<code>min P</code>)</b> gồm 2 việc bắt buộc: chứng minh <code>P ≥ m</code> với mọi số dương thỏa đề, và chỉ ra cặp số cụ thể <code>(x, y)</code> làm cho <code>P = m</code> (cặp số đó gọi là <b>Điểm rơi</b>). Hai công cụ gốc của Lớp 8 là <b>AM-GM (Cauchy)</b>: <code>u + v ≥ 2√(uv)</code> (dấu bằng khi <code>u = v</code>), và <b>Bổ đề cộng mẫu Titu (Engel)</b>: ${frac('a<sup>2</sup>', 'x')} + ${frac('b<sup>2</sup>', 'y')} ≥ ${frac('(a + b)<sup>2</sup>', 'x + y')} với <code>x, y &gt; 0</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Nếu ghép Cauchy thô hai phân thức ${frac('4', 'x')} + ${frac('9', 'y')} ≥ ${frac('12', '√(xy)')} rồi dùng tiếp <code>√(xy) ≤ (x + y)/2 = 2.5</code> thì sẽ bị <b>lệch điểm rơi</b>: bước đầu đòi <code>4/x = 9/y</code> (tức <code>x ≠ y</code>), bước sau lại đòi <code>x = y = 2.5</code>, hai dấu bằng không bao giờ xảy ra cùng lúc!</p>
      <p><b>Chìa khóa mở bài toán:</b> Hai tử số <code>4 = 2<sup>2</sup></code> và <code>9 = 3<sup>2</sup></code> đều là số chính phương, còn tổng hai mẫu <code>x + y = 5</code> đã biết sẵn — đây là dấu hiệu vàng để dùng Bổ đề cộng mẫu Titu trong 1 bước duy nhất!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Cộng mẫu Titu bằng phép biến đổi Lớp 8):</b> Với mọi số thực <code>a, b</code> và hai mẫu số thực dương <code>x &gt; 0, y &gt; 0</code> (nên tích <code>xy &gt; 0</code> và tổng <code>x + y &gt; 0</code>), ta luôn có bất đẳng thức ${frac('a<sup>2</sup>', 'x')} + ${frac('b<sup>2</sup>', 'y')} ≥ ${frac('(a + b)<sup>2</sup>', 'x + y')}. Thật vậy, quy đồng và nhân chéo hai vế với đại lượng dương <code>xy(x + y)</code>:</p>
      <ul>
        <li><code>(a<sup>2</sup>y + b<sup>2</sup>x)(x + y) ≥ xy(a + b)<sup>2</sup></code></li>
        <li><code>⇔ a<sup>2</sup>xy + a<sup>2</sup>y<sup>2</sup> + b<sup>2</sup>x<sup>2</sup> + b<sup>2</sup>xy ≥ a<sup>2</sup>xy + 2abxy + b<sup>2</sup>xy</code></li>
        <li><code>⇔ a<sup>2</sup>y<sup>2</sup> − 2abxy + b<sup>2</sup>x<sup>2</sup> ≥ 0 ⇔ (ay − bx)<sup>2</sup> ≥ 0</code> (luôn đúng với mọi số thực!). Dấu <code>"="</code> xảy ra khi và chỉ khi <code>ay = bx ⇔ ${frac('a', 'x')} = ${frac('b', 'y')}</code>.</li>
      </ul>
      <p><b>Bước 2 (Áp dụng Bổ đề Titu cho biểu thức <code>P</code> với <code>a = 2, b = 3</code>):</b> Viết lại hai tử số dưới dạng bình phương <code>4 = 2<sup>2</sup></code> và <code>9 = 3<sup>2</sup></code>, rồi thay trực tiếp giả thiết <code>x + y = 5</code> vào mẫu số chung:</p>
      <div class="math-block">P = ${frac('2<sup>2</sup>', 'x')} + ${frac('3<sup>2</sup>', 'y')} ≥ ${frac('(2 + 3)<sup>2</sup>', 'x + y')} = ${frac('5<sup>2</sup>', '5')} = ${frac('25', '5')} = 5</div>
      <p><b>Bước 3 (Giải hệ điều kiện dấu <code>"="</code> để xác định điểm rơi):</b> Đẳng thức <code>P = 5</code> xảy ra khi và chỉ khi thỏa mãn đồng thời hai điều kiện:</p>
      <ul>
        <li>Điều kiện dấu bằng của bổ đề: <code>${frac('2', 'x')} = ${frac('3', 'y')} ⇔ ${frac('x', '2')} = ${frac('y', '3')}</code>.</li>
        <li>Áp dụng tính chất dãy tỉ số bằng nhau kết hợp giả thiết <code>x + y = 5</code>: <code>${frac('x', '2')} = ${frac('y', '3')} = ${frac('x + y', '2 + 3')} = ${frac('5', '5')} = 1</code>.</li>
        <li>Suy ra <code>x = 2 × 1 = 2</code> và <code>y = 3 × 1 = 3</code> (cả hai đều thỏa mãn <code>x &gt; 0, y &gt; 0</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>(x, y) = (2, 3)</code> vào đề bài: <code>x + y = 2 + 3 = 5</code> và <code>P = ${frac('4', '2')} + ${frac('9', '3')} = 2 + 3 = 5</code>. Thử kiểm tra tại điểm đối xứng <code>(2.5, 2.5)</code> thấy <code>P = ${frac('4', '2.5')} + ${frac('9', '2.5')} = 5.2 &gt; 5</code>. Vậy giá trị nhỏ nhất của <code>P</code> bằng <b>5</b> (đạt tại <code>x = 2, y = 3</code>).</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Kỹ thuật Ghép cặp AM-GM (Cauchy) Cân bằng Điểm rơi:</b></p>
      <p><b>Bước 1 (Tìm hệ số ghép từ điểm rơi <code>x = 2, y = 3</code>):</b> Muốn khử ẩn <code>x</code> ở dưới mẫu của ${frac('4', 'x')} bằng bất đẳng thức AM-GM <code>u + v ≥ 2√(uv)</code>, ta cần cộng thêm một lượng <code>k × x</code> (với <code>k &gt; 0</code>). Tại điểm rơi <code>x = 2</code>, để hai số hạng bằng nhau thì <code>${frac('4', '2')} = k × 2 ⇒ 2 = 2k ⇒ k = 1</code>! Tương tự cho <code>y = 3</code>: <code>${frac('9', '3')} = m × 3 ⇒ 3 = 3m ⇒ m = 1</code>!</p>
      <p><b>Bước 2 (Cộng thêm <code>x + y</code> rồi trừ trả lại <code>x + y = 5</code>):</b> Với <code>x, y &gt; 0</code>, áp dụng AM-GM cho từng ngoặc:</p>
      <ul>
        <li><code>${frac('4', 'x')} + x ≥ 2√(${frac('4', 'x')} × x) = 2√4 = 4</code> (dấu bằng khi <code>x<sup>2</sup> = 4 ⇔ x = 2</code>).</li>
        <li><code>${frac('9', 'y')} + y ≥ 2√(${frac('9', 'y')} × y) = 2√9 = 6</code> (dấu bằng khi <code>y<sup>2</sup> = 9 ⇔ y = 3</code>).</li>
      </ul>
      <p>Cộng vế theo vế: <code>P + (x + y) ≥ 4 + 6 = 10 ⇒ P ≥ 10 − 5 =</code> <b>5</b> (đạt tại <code>x = 2, y = 3</code>).</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Rút thế 1 ẩn đưa về Bình phương không âm (Thuần Đại số Lớp 8 không dùng bất đẳng thức mẫu):</b></p>
      <p><b>Bước 1 (Đưa về một biến <code>x</code>):</b> Từ giả thiết <code>x + y = 5</code> và <code>x &gt; 0, y &gt; 0</code>, ta rút <code>y = 5 − x</code> với điều kiện <code>0 &lt; x &lt; 5</code> (do đó mẫu số chung <code>x(5 − x) &gt; 0</code>).</p>
      <p><b>Bước 2 (Xét hiệu <code>P − 5</code> quy đồng thành bình phương):</b> Ta tính trực tiếp hiệu số giữa <code>P</code> và giá trị dự đoán <code>5</code>:</p>
      <p><code>P − 5 = ${frac('4', 'x')} + ${frac('9', '5 − x')} − 5 = ${frac('4(5 − x) + 9x − 5x(5 − x)', 'x(5 − x)')} = ${frac('20 − 4x + 9x − 25x + 5x<sup>2</sup>', 'x(5 − x)')} = ${frac('5(x<sup>2</sup> − 4x + 4)', 'x(5 − x)')} = ${frac('5(x − 2)<sup>2</sup>', 'x(5 − x)')}</code>.</p>
      <p>Vì tử số <code>5(x − 2)<sup>2</sup> ≥ 0</code> và mẫu số <code>x(5 − x) &gt; 0</code> với mọi <code>0 &lt; x &lt; 5</code>, nên <code>P − 5 ≥ 0 ⇔ P ≥ 5</code>. Dấu bằng xảy ra khi <code>x − 2 = 0 ⇔ x = 2</code> (và <code>y = 3</code>). Kết luận <code>min P =</code> <b>5</b>.</p>
    `
  });

  upgradeExam('305-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Bất đẳng thức <b>AM-GM (Cauchy)</b> cho hai số thực không âm <code>u, v ≥ 0</code> phát biểu rằng <code>u + v ≥ 2√(uv)</code> (chứng minh từ <code>(√u − √v)<sup>2</sup> ≥ 0</code>), và dấu <code>"="</code> chỉ xảy ra khi <code>u = v</code>. Còn khái niệm <b>Điểm rơi tại biên</b> nghĩa là khi đề bài khóa miền <code>x ≥ 3</code>, biểu thức đạt giá trị nhỏ nhất ngay tại mốc ranh giới đầu tiên <code>x = 3</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Rất nhiều thí sinh thấy <code>4x</code> và <code>9/x</code> nhân nhau khử sạch chữ <code>x</code> nên viết ngay <code>Q ≥ 2√(4x × 9/x) = 2√36 = 12</code> rồi kết luận đáp số là <code>12</code> — đây là cái bẫy mất trắng điểm! Vì sao? Vì muốn bằng <code>12</code> thì phải có <code>4x = 9/x ⇔ x = 1.5</code>, mà đề bắt buộc <code>x ≥ 3</code> nên <code>x</code> không bao giờ lùi về <code>1.5</code> được!</p>
      <p><b>Chìa khóa mở bài toán:</b> Thay thử biên <code>x = 3</code> thấy <code>9/x = 9/3 = 3</code> vừa bằng đúng <code>1 × x</code>! Vậy ta tách <code>4x = x + 3x</code> để ghép cặp cân bằng <code>(x + 9/x)</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điểm rơi tự do &amp; Xác định điểm rơi thực tế tại biên <code>x = 3</code>):</b> Nếu không có điều kiện chặn, cặp <code>4x</code> và ${frac('9', 'x')} bằng nhau tại <code>4x<sup>2</sup> = 9 ⇔ x = 1.5</code> (bị loại vì đề bài cho <code>x ≥ 3</code>). Khi <code>x</code> tăng từ <code>3</code> trở lên, hạng tử <code>4x</code> tăng rất mạnh nên giá trị nhỏ nhất của <code>Q</code> phải rơi ngay tại mốc biên nhỏ nhất được phép là <b><code>x = 3</code></b>. Tại <code>x = 3</code>, phân thức ${frac('9', 'x')} nhận giá trị ${frac('9', '3')} = <code>3</code>.</p>
      <p><b>Bước 2 (Tách hệ số của <code>4x</code> để đồng bộ dấu <code>"="</code> tại <code>x = 3</code>):</b> Muốn áp dụng AM-GM cho phân thức ${frac('9', 'x')} cùng với bội <code>k × x</code> sao cho hai số hạng này bằng nhau đúng tại <code>x = 3</code>, ta giải <code>k × 3 = ${frac('9', '3')} = 3 ⇒ k = 1</code>! Do đó ta tách <code>4x</code> thành <code>1x + 3x</code>:</p>
      <div class="math-block">Q = 4x + ${frac('9', 'x')} = (x + ${frac('9', 'x')}) + 3x ≥ 2√(x × ${frac('9', 'x')}) + 3 × 3 = 6 + 9 = 15</div>
      <p><b>Bước 3 (Giải thích chặt chẽ hai đánh giá cùng chiều và điều kiện dấu <code>"="</code>):</b> Với mọi <code>x ≥ 3</code> (hiển nhiên <code>x &gt; 0</code>):</p>
      <ul>
        <li><b>Cụm thứ nhất:</b> Áp dụng bất đẳng thức AM-GM cho hai số dương <code>x</code> và ${frac('9', 'x')}, ta có <code>x + ${frac('9', 'x')} ≥ 2√9 = 6</code>. Dấu <code>"="</code> ở cụm này xảy ra khi và chỉ khi <code>x = ${frac('9', 'x')} ⇔ x<sup>2</sup> = 9 ⇔ x = 3</code> (vì <code>x &gt; 0</code>).</li>
        <li><b>Cụm thứ hai:</b> Từ giả thiết biên <code>x ≥ 3</code>, nhân hai vế với số dương <code>3</code> giữ nguyên chiều được <code>3x ≥ 3 × 3 = 9</code>. Dấu <code>"="</code> ở cụm này cũng xảy ra khi và chỉ khi <code>x = 3</code>!</li>
      </ul>
      <p>Vì cả hai bất đẳng thức đều cùng chiều <code>≥</code> và cùng đạt dấu <code>"="</code> tại duy nhất <code>x = 3</code>, cộng vế theo vế ta khẳng định <code>Q ≥ 6 + 9 = 15</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 3</code> vào biểu thức gốc: <code>Q(3) = 4 × 3 + ${frac('9', '3')} = 12 + 3 = 15</code>. Thử thêm một giá trị lớn hơn trong miền là <code>x = 4.5</code>: <code>Q(4.5) = 18 + 2 = 20 &gt; 15</code>. Vậy giá trị nhỏ nhất của <code>Q</code> bằng <b>15</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Xét hiệu Phân tích nhân tử <code>Q − 15</code> (Thuần Đại số Lớp 8, không cần mẹo tách hệ số):</b></p>
      <p><b>Bước 1 (Tính giá trị tại biên để làm mốc xét hiệu):</b> Thay mốc biên nhỏ nhất <code>x = 3</code> của miền <code>x ≥ 3</code> vào biểu thức, ta được <code>Q(3) = 4 × 3 + 9 ÷ 3 = 15</code>. Ta sẽ chứng minh trực tiếp <code>Q − 15 ≥ 0</code> với mọi <code>x ≥ 3</code>.</p>
      <p><b>Bước 2 (Quy đồng và tách nhân tử <code>(x − 3)</code>):</b> Ta biến đổi hiệu số:</p>
      <p><code>Q − 15 = 4x + ${frac('9', 'x')} − 15 = ${frac('4x<sup>2</sup> − 15x + 9', 'x')} = ${frac('(4x<sup>2</sup> − 12x) − (3x − 9)', 'x')} = ${frac('4x(x − 3) − 3(x − 3)', 'x')} = ${frac('(x − 3)(4x − 3)', 'x')}</code>.</p>
      <p><b>Bước 3 (Xét dấu từng thừa số trên miền <code>x ≥ 3</code>):</b> Khi <code>x ≥ 3</code> thì <code>x − 3 ≥ 0</code>, thừa số <code>4x − 3 ≥ 4 × 3 − 3 = 9 &gt; 0</code> và mẫu số <code>x ≥ 3 &gt; 0</code>. Do đó phân thức luôn không âm: <code>Q − 15 ≥ 0 ⇔ Q ≥ 15</code>, dấu bằng chỉ xảy ra khi <code>x − 3 = 0 ⇔ x = 3</code>. Kết luận giá trị nhỏ nhất là <b>15</b>.</p>
    `
  });

  upgradeExam('305-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Nhắc lại <b>Bổ đề cộng mẫu Titu (Cauchy–Schwarz dạng phân thức)</b>: với mọi số thực <code>u, v</code> và hai mẫu số thực dương <code>X &gt; 0, Y &gt; 0</code>, ta luôn có ${frac('u<sup>2</sup>', 'X')} + ${frac('v<sup>2</sup>', 'Y')} ≥ ${frac('(u + v)<sup>2</sup>', 'X + Y')}, dấu bằng xảy ra khi tỉ lệ tử trên mẫu bằng nhau <code>${frac('u', 'X')} = ${frac('v', 'Y')}</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Nếu để nguyên biểu thức <code>Q = ${frac('2', 'a')} + ${frac('9', 'b')}</code> mà cộng thẳng hai mẫu số lại thì dưới mẫu sẽ xuất hiện <code>a + b</code> — hoàn toàn lệch pha với giả thiết đề bài cho là <b><code>a + 2b = 8</code></b>! Hơn nữa tử số <code>2</code> chưa phải là số chính phương đẹp nên lấy căn sẽ vướng căn bậc hai lẻ <code>√2</code>.</p>
      <p><b>Chìa khóa mở bài toán:</b> Nhân cả tử và mẫu của phân thức thứ hai ${frac('9', 'b')} với <code>2</code> để biến mẫu thành <b><code>2b</code></b>! Lúc ấy <code>Q = ${frac('2', 'a')} + ${frac('18', '2b')}</code>: đặt thừa số <code>2</code> ra ngoài là bên trong lộ ngay hai bình phương tuyệt đẹp <code>1<sup>2</sup></code> và <code>3<sup>2</sup></code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Biến đổi đồng bộ mẫu số để khớp khít với giả thiết <code>a + 2b = 8</code>):</b> Quan sát điều kiện ràng buộc <code>a + 2b = 8</code>, ẩn <code>a</code> mang hệ số <code>1</code> còn ẩn <code>b</code> mang hệ số <code>2</code>. Để tổng hai mẫu số tạo ra đúng biểu thức <code>a + 2b</code>, ta nhân cả tử và mẫu của phân thức ${frac('9', 'b')} với <code>2</code> (hợp lệ vì <code>2 ≠ 0</code>):</p>
      <ul>
        <li><code>Q = ${frac('2', 'a')} + ${frac('9 × 2', 'b × 2')} = ${frac('2', 'a')} + ${frac('18', '2b')}</code>.</li>
        <li>Nhận thấy cả hai tử số <code>2</code> và <code>18</code> đều chia hết cho <code>2</code>, khi đặt <code>2</code> ra ngoài thì thương còn lại là <code>1 = 1<sup>2</sup></code> và <code>9 = 3<sup>2</sup></code> đều là số chính phương!</li>
      </ul>
      <p><b>Bước 2 (Áp dụng Bổ đề Cộng mẫu Titu với <code>X = a &gt; 0</code> và <code>Y = 2b &gt; 0</code>):</b> Vì <code>a, b &gt; 0</code> nên cả hai mẫu <code>a</code> và <code>2b</code> đều dương. Áp dụng bất đẳng thức cộng mẫu:</p>
      <div class="math-block">Q = 2 × (${frac('1<sup>2</sup>', 'a')} + ${frac('3<sup>2</sup>', '2b')}) ≥ 2 × ${frac('(1 + 3)<sup>2</sup>', 'a + 2b')} = 2 × ${frac('16', '8')} = 2 × 2 = 4</div>
      <p><b>Bước 3 (Giải chi tiết điều kiện dấu <code>"="</code> tìm cặp số đạt cực tiểu):</b> Đẳng thức <code>Q = 4</code> xảy ra khi và chỉ khi tỉ số của Bổ đề Titu bằng nhau kết hợp với phương trình ràng buộc của đề bài:</p>
      <ul>
        <li><code>${frac('1', 'a')} = ${frac('3', '2b')} ⇔ 2b = 3a</code> (nhân chéo với <code>2ab &gt; 0</code>).</li>
        <li>Thay <code>2b = 3a</code> vào phương trình giả thiết <code>a + 2b = 8</code>: ta được <code>a + 3a = 8 ⇔ 4a = 8 ⇔ a = 2</code>.</li>
        <li>Từ <code>a = 2</code> suy ra <code>2b = 3 × 2 = 6 ⇔ b = 3</code> (cả <code>a = 2</code> và <code>b = 3</code> đều là số thực dương hợp lệ).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>a = 2, b = 3</code> vào đề gốc: điều kiện <code>a + 2b = 2 + 2 × 3 = 8</code> (đúng!) và <code>Q = ${frac('2', '2')} + ${frac('9', '3')} = 1 + 3 = 4</code>. Thử kiểm tra một cặp dương khác cũng có <code>a + 2b = 8</code> là <code>(a, b) = (4, 2)</code> thấy <code>Q = ${frac('2', '4')} + ${frac('9', '2')} = 5 &gt; 4</code>. Vậy giá trị nhỏ nhất của <code>Q</code> bằng <b>4</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Tự tìm hệ số ghép cặp AM-GM (Cauchy) ngay trên giấy nháp:</b></p>
      <p><b>Bước 1 (Cách mò điểm rơi trong 10 giây ngoài nháp):</b> Vì giả thiết cho tổng <code>1a + 2b = 8</code>, ta định ghép Cauchy theo tỷ lệ <code>1 : 2</code> là <code>(${frac('2', 'a')} + k × a)</code> và <code>(${frac('9', 'b')} + k × 2b)</code>. Muốn hai ngoặc xảy ra dấu bằng cùng lúc thì <code>k a<sup>2</sup> = 2</code> và <code>2k b<sup>2</sup> = 9</code>. Chia hai vế cho nhau khử <code>k</code>: <code>${frac('a<sup>2</sup>', '2b<sup>2</sup>')} = ${frac('2', '9')} ⇒ ${frac('a<sup>2</sup>', 'b<sup>2</sup>')} = ${frac('4', '9')} ⇒ ${frac('a', 'b')} = ${frac('2', '3')}</code>. Kết hợp <code>a + 2b = 8</code> tìm ra ngay điểm rơi <code>a = 2, b = 3</code> và hệ số <code>k = 2 ÷ 2<sup>2</sup> = ${frac('1', '2')}</code>!</p>
      <p><b>Bước 2 (Trình bày lời giải AM-GM sáng sủa):</b> Với <code>a, b &gt; 0</code>, áp dụng AM-GM cho từng cặp số dương:</p>
      <ul>
        <li><code>${frac('2', 'a')} + ${frac('a', '2')} ≥ 2√(${frac('2', 'a')} × ${frac('a', '2')}) = 2</code> (dấu bằng tại <code>a = 2</code>);</li>
        <li><code>${frac('9', 'b')} + b ≥ 2√(${frac('9', 'b')} × b) = 6</code> (dấu bằng tại <code>b = 3</code>).</li>
      </ul>
      <p>Cộng vế theo vế: <code>Q + ${frac('a + 2b', '2')} ≥ 2 + 6 = 8 ⇒ Q ≥ 8 − ${frac('8', '2')} =</code> <b>4</b> (đạt tại <code>a = 2, b = 3</code>).</p>
    `
  });

  upgradeExam('305-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Mọi bất đẳng thức đối xứng hai biến ở Lớp 8 đều mọc lên từ một gốc duy nhất dễ hiểu 100%: bình phương của một hiệu luôn không âm <b><code>(x − y)<sup>2</sup> ≥ 0</code></b>! Khai triển ra là <code>x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0 ⇔ x<sup>2</sup> + y<sup>2</sup> ≥ 2xy</code>. Ngoài ra, với phân số dương có tử số cố định (như ${frac('5', 'xy')}), mẫu số <code>xy</code> càng lớn thì phân số càng nhỏ!</p>
      <p><b>Câu hỏi mở đường:</b> Biểu thức <code>S = x<sup>2</sup> + y<sup>2</sup> + ${frac('5', 'xy')}</code> vừa có bậc hai trên tử vừa có tích <code>xy</code> dưới mẫu. Nhiều bạn vội dùng Cauchy ghép <code>(x<sup>2</sup> + y<sup>2</sup>)</code> với ${frac('5', 'xy')}, dẫn tới điểm rơi vô nghiệm vì tại <code>x = y = 1</code> cụm đầu bằng <code>2</code> trong khi cụm sau bằng <code>5</code> (chúng không bằng nhau)!</p>
      <p><b>Chìa khóa mở bài toán:</b> Khi <code>x + y = 2</code>, tại điểm đối xứng <code>x = y = 1</code> thì <b>cả hai cụm</b> <code>x<sup>2</sup> + y<sup>2</sup> ≥ 2</code> VÀ <code>${frac('5', 'xy')} ≥ 5</code> đều <b>cùng chiều đạt nhỏ nhất một lúc</b> — chỉ việc đánh giá riêng từng cụm rồi cộng thẳng lại!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc hai bất đẳng thức cơ sở khi biết tổng <code>x + y = 2</code>):</b> Với mọi <code>x &gt; 0, y &gt; 0</code> thỏa mãn <code>x + y = 2</code>, xuất phát từ hằng đẳng thức hiển nhiên <code>(x − y)<sup>2</sup> ≥ 0 ⇔ x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0</code> (dấu bằng khi <code>x = y</code>):</p>
      <ul>
        <li><b>Đánh giá tổng bình phương <code>x<sup>2</sup> + y<sup>2</sup></code>:</b> Cộng thêm <code>x<sup>2</sup> + 2xy + y<sup>2</sup></code> vào hai vế của <code>x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0</code>, ta được <code>2(x<sup>2</sup> + y<sup>2</sup>) ≥ (x + y)<sup>2</sup> = 2<sup>2</sup> = 4 ⇒ x<sup>2</sup> + y<sup>2</sup> ≥ 2</code>.</li>
        <li><b>Đánh giá tích <code>xy</code> ở mẫu số:</b> Cộng thêm <code>4xy</code> vào hai vế của <code>x<sup>2</sup> − 2xy + y<sup>2</sup> ≥ 0</code>, ta được <code>(x + y)<sup>2</sup> ≥ 4xy ⇒ 4 ≥ 4xy ⇒ xy ≤ 1</code>. Vì <code>x, y &gt; 0</code> nên <code>0 &lt; xy ≤ 1</code>; lấy <code>5</code> chia cho hai vế dương làm đổi chiều bất đẳng thức: <code>${frac('5', 'xy')} ≥ ${frac('5', '1')} = 5</code>.</li>
      </ul>
      <p><b>Bước 2 (Cộng hai bất đẳng thức cùng chiều <code>≥</code>):</b> Cả hai cụm vừa đánh giá ở Bước 1 đều mang chiều <code>≥</code> nên ta cộng vế theo vế hoàn toàn hợp lệ:</p>
      <div class="math-block">S = (x<sup>2</sup> + y<sup>2</sup>) + ${frac('5', 'xy')} ≥ ${frac('(x + y)<sup>2</sup>', '2')} + ${frac('5', '(x + y)<sup>2</sup> ÷ 4')} = 2 + 5 = 7</div>
      <p><b>Bước 3 (Kiểm tra tính đồng thời của dấu <code>"="</code>):</b> Để <code>S = 7</code>, dấu <code>"="</code> phải xảy ra ở cả hai đánh giá thành phần cùng một lúc:</p>
      <ul>
        <li>Cụm <code>x<sup>2</sup> + y<sup>2</sup> = 2</code> xảy ra khi <code>(x − y)<sup>2</sup> = 0 ⇔ x = y</code>.</li>
        <li>Cụm <code>${frac('5', 'xy')} = 5 ⇔ xy = 1</code> cũng xảy ra đúng khi <code>x = y</code>!</li>
        <li>Kết hợp với giả thiết <code>x + y = 2</code>, ta giải được nghiệm duy nhất <code>x = y = 1</code> (thỏa mãn <code>x, y &gt; 0</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>x = 1, y = 1</code> vào đề bài: <code>x + y = 1 + 1 = 2</code> và <code>S = 1<sup>2</sup> + 1<sup>2</sup> + ${frac('5', '1 × 1')} = 1 + 1 + 5 = 7</code>. Thử tại cặp lệch <code>x = 0.5, y = 1.5</code> (tổng vẫn bằng <code>2</code>): <code>S = 0.25 + 2.25 + ${frac('5', '0.75')} = 2.5 + ${frac('20', '3')} ≈ 9.17 &gt; 7</code>. Vậy giá trị nhỏ nhất của <code>S</code> bằng <b>7</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Đặt một ẩn phụ <code>t = xy</code> để quy toàn bộ biểu thức về 1 biến:</b></p>
      <p><b>Bước 1 (Đổi toàn bộ biểu thức sang tích <code>t = xy</code>):</b> Vì <code>x + y = 2</code>, áp dụng hằng đẳng thức bình phương một tổng ta có <code>x<sup>2</sup> + y<sup>2</sup> = (x + y)<sup>2</sup> − 2xy = 2<sup>2</sup> − 2xy = 4 − 2xy</code>. Đặt <code>t = xy</code>; do <code>x, y &gt; 0</code> và <code>4xy = (x + y)<sup>2</sup> − (x − y)<sup>2</sup> = 4 − (x − y)<sup>2</sup> ≤ 4</code> nên miền giá trị của <code>t</code> là <code>0 &lt; t ≤ 1</code>. Khi đó <code>S = 4 − 2t + ${frac('5', 't')}</code>.</p>
      <p><b>Bước 2 (Chứng minh <code>S − 7 ≥ 0</code> trên miền <code>0 &lt; t ≤ 1</code>):</b> Ta xét hiệu trực tiếp:</p>
      <p><code>S − 7 = 4 − 2t + ${frac('5', 't')} − 7 = ${frac('5 − 3t − 2t<sup>2</sup>', 't')} = ${frac('(1 − t)(5 + 2t)', 't')}</code>.</p>
      <p>Với mọi <code>0 &lt; t ≤ 1</code>, ta luôn có <code>1 − t ≥ 0</code>, <code>5 + 2t &gt; 0</code> và mẫu số <code>t &gt; 0</code> ⇒ <code>S − 7 ≥ 0 ⇔ S ≥ 7</code>. Đẳng thức xảy ra khi <code>t = 1 ⇔ x = y = 1</code>, khẳng định <code>S<sub>min</sub> =</code> <b>7</b>.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 306 (L8 • CĐ 10): LÝ THUYẾT TRÒ CHƠI & CHIẾN THUẬT
     ========================================================================== */

  upgradeExam('306-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong trò chơi hai người đi luân phiên không có may rủi, mỗi số lượng sỏi trên bàn thuộc đúng 1 trong 2 loại: <b>Vị trí Thắng (<code>W</code>)</b> là số sỏi mà người sắp bốc có cách đi chắc chắn thắng; còn <b>Tử huyệt Thua (<code>L</code>)</b> là số sỏi "chết" mà người sắp bốc dù lấy <code>1, 2, 3</code> hay <code>4</code> viên cũng đều thua nếu đối thủ biết chơi! Nhớ thêm <code>2026 mod 5</code> là số dư khi chia <code>2026</code> cho <code>5</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Đứng trước đống sỏi khổng lồ <code>2026</code> viên, nếu cố tính xuôi từ đầu "An bốc 3, nhỡ Bình bốc 2 thì sao, Bình bốc 4 thì sao..." cây trường hợp sẽ phân nhánh nổ tung ngay sau vài lượt!</p>
      <p><b>Chìa khóa mở bài toán:</b> Luôn suy luận <b>từ vạch đích <code>0</code> viên đi ngược lên</b>! Vì mỗi lượt bốc từ <code>min = 1</code> đến <code>max = 4</code> viên, tổng một cặp lượt bốc đối xứng luôn khóa cố định được ở con số <code>1 + 4 = 5</code> viên!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dò ngược từ cuối ván để lộ diện các mốc Tử huyệt Thua <code>L</code>):</b> Ai bốc được viên sỏi cuối cùng (để lại <code>0</code> viên cho đối thủ) là thắng. Vậy ta lần ngược từ <code>n = 0</code>:</p>
      <ul>
        <li><code>n = 0</code>: Đến lượt mà bàn đã sạch sỏi ⇒ <b>Thua (<code>L</code>)</b>.</li>
        <li><code>n = 1, 2, 3, 4</code>: Người tới lượt bốc sạch hết trong 1 nước để đẩy đối thủ về <code>0</code> ⇒ Tất cả đều là <b>Thắng (<code>W</code>)</b>.</li>
        <li><code>n = 5</code>: Dù người tới lượt cố bốc <code>1, 2, 3</code> hay <code>4</code> viên thì trên bàn vẫn còn lại <code>4, 3, 2</code> hoặc <code>1</code> viên (toàn là vị trí <code>W</code> cho đối thủ vét sạch ở lượt kế!) ⇒ <code>n = 5</code> chính là <b>Tử huyệt Thua (<code>L</code>)</b>!</li>
        <li>Lặp lại y hệt: từ <code>6, 7, 8, 9</code> luôn bốc được <code>1, 2, 3, 4</code> viên để đẩy đối thủ vào tử huyệt <code>5</code> (nên là <code>W</code>), còn <code>10</code> lại là Tử huyệt <code>L</code>... Quy luật tổng quát: mọi bội số của <code>5</code> (<code>0, 5, 10, 15, ..., 2025</code>) đều là Tử huyệt <code>L</code>!</li>
      </ul>
      <p><b>Bước 2 (Xác định nước đi mở màn duy nhất từ <code>2026</code> viên sỏi):</b> Ta chia số sỏi ban đầu <code>2026</code> cho chu kỳ <code>1 + 4 = 5</code>:</p>
      <div class="math-block">2026 = 5 × 405 + 1 &nbsp;⇒&nbsp; Lượt đầu tiên An bốc đúng 1 viên sỏi (đưa bàn cờ về 2025 ⋮ 5)</div>
      <p><b>Bước 3 (Chứng minh An thắng 100% và mọi nước đầu khác đều làm An thua):</b></p>
      <ul>
        <li><b>Chiến thuật "Bù tròn 5" bảo đảm thắng tuyệt đối:</b> Sau khi An bốc <code>1</code> viên ở lượt đầu, Bình phải nhận bàn cờ <code>2025</code> viên. Ở mỗi lượt tiếp theo của Bình, giả sử Bình bốc <code>k</code> viên (với <code>1 ≤ k ≤ 4</code>), An lập tức đáp trả bằng cách bốc đúng <b><code>5 − k</code> viên</b>. Vì <code>1 ≤ k ≤ 4</code> nên <code>1 ≤ 5 − k ≤ 4</code> (nước đi của An luôn hợp lệ 100%!). Sau mỗi cặp lượt <code>(Bình + An)</code>, đống sỏi luôn vơi đi đúng <code>k + (5 − k) = 5</code> viên: <code>2025 → 2020 → 2015 → ··· → 5 → 0</code>. An chính là người thực hiện nhát kết thúc đưa về <code>0</code> nên An thắng chắc chắn!</li>
        <li><b>Tính duy nhất:</b> Nếu lượt đầu An lỡ bốc <code>2, 3</code> hoặc <code>4</code> viên (để lại <code>2024, 2023, 2022</code> không chia hết cho <code>5</code>), Bình sẽ cướp ngay mốc <code>2020</code> và Bình mới là người tất thắng!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử trên bàn nhỏ <code>6</code> viên sỏi (<code>6 = 5 × 1 + 1</code>): An bốc <code>1</code> còn <code>5</code>; Bình bốc <code>1, 2, 3, 4</code> thì An bốc <code>4, 3, 2, 1</code> thắng gọn trong lượt kế tiếp. Vậy ở lượt đầu tiên An phải bốc đúng <b>1</b> viên sỏi.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Nhóm sẵn 2025 viên sỏi thành 405 túi "5 viên":</b></p>
      <p><b>Bước 1 (Tưởng tượng chia túi trực quan):</b> Hãy tưởng tượng trong đầu rằng <code>2026</code> viên sỏi trên bàn được xếp thành <code>1</code> viên sỏi lẻ đứng riêng và <code>405</code> chiếc túi, mỗi túi chứa đúng <code>5</code> viên sỏi (vì <code>1 + 405 × 5 = 2026</code>).</p>
      <p><b>Bước 2 (Cách An làm chủ từng túi):</b> Ngay lượt đầu tiên, An nhặt đúng <b>1</b> viên sỏi lẻ đứng riêng đó, để lại nguyên vẹn <code>405</code> túi cho Bình mở màn. Kể từ giây phút này, hễ Bình chạm vào túi nào bốc đi <code>k</code> viên (<code>k ∈ {1, 2, 3, 4}</code>, không bao giờ bốc hết cả túi 5 viên trong 1 lượt được!), An chỉ việc vét nốt <code>5 − k</code> viên còn thừa trong đúng chiếc túi đó! Cứ Bình mở 1 túi thì An dọn sạch túi ấy, nên khi túi thứ <code>405</code> được dọn sạch, viên sỏi cuối cùng chắc chắn nằm trong tay An. Đáp số: <b>1</b> viên sỏi.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Ngôn ngữ Chuyên Tin Olympiad: Hàm trạng thái Sprague–Grundy <code>G(n)</code>:</b></p>
      <p><b>Bước 1 (Giải nghĩa hàm Grundy từ gốc):</b> Trong Tin học lý thuyết trò chơi, mỗi trạng thái <code>n</code> được gán một con số tự nhiên không âm <code>G(n)</code> gọi là giá trị Grundy: trạng thái kết thúc hết nước đi có <code>G(0) = 0</code>, còn <code>G(n)</code> là số tự nhiên nhỏ nhất chưa xuất hiện trong tập nhãn của các trạng thái đi tới được từ <code>n</code>. Mọi trạng thái có <code>G(n) = 0</code> là Tử huyệt Thua, còn <code>G(n) &gt; 0</code> là Vị trí Thắng (nước thắng là đi sang trạng thái có <code>G = 0</code>).</p>
      <p><b>Bước 2 (Tính chu kỳ Grundy của bài toán):</b> Từ <code>G(0) = 0</code>, tính lần lượt: <code>G(1) = 1</code>, <code>G(2) = 2</code>, <code>G(3) = 3</code>, <code>G(4) = 4</code>; tới <code>n = 5</code> bốn bước lùi chạm vào <code>{4, 3, 2, 1}</code> thiếu số <code>0</code> nên <code>G(5) = 0</code>! Chu kỳ lặp lại cho công thức tổng quát <code>G(n) = n mod 5</code>. Tại <code>n = 2026</code> ta có <code>G(2026) = 2026 mod 5 = 1 ≠ 0</code>, muốn đưa về <code>G(2025) = 0</code> thì ở lượt đầu An phải bốc đúng <b>1</b> viên sỏi.</p>
    `
  });

  upgradeExam('306-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trò chơi đặt nhiều đống sỏi, mỗi lượt chọn <code>1</code> đống bất kỳ và bốc bao nhiêu viên tùy thích (tối thiểu <code>1</code> viên) được gọi là <b>Trò chơi Nim</b>. Còn <b>Chiến thuật Phản chiếu (Mirroring / Đối xứng gương)</b> là mẹo giữ cho hai đống sỏi luôn có số viên bằng hệt nhau <code>(m, m)</code>: đối thủ làm gì ở đống bên này, ta bắt chước làm y hệt ở đống bên kia!</p>
      <p><b>Câu hỏi mở đường:</b> Ở bài này không giới hạn "tối đa 4 viên" nữa — một người có thể bốc sạch cả <code>15</code> viên của Đống 1 ngay lượt đầu! Nhưng nếu An tham lam bốc sạch cả Đống 1 ở lượt đầu để lại <code>(0, 9)</code>, Bình sẽ lập tức bốc sạch <code>9</code> viên ở Đống 2 và Bình thắng ngay!</p>
      <p><b>Chìa khóa mở bài toán:</b> Đích cuối cùng là cặp số bằng nhau <code>(0, 0)</code>! Mọi cặp hai đống bằng nhau <code>(m, m)</code> đều là Tử huyệt Thua cho người sắp bốc, nên từ <code>(15, 9)</code> An chỉ việc gọt Đống 1 xuống bằng Đống 2!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Khám phá Tử huyệt Thua <code>(m, m)</code> bằng suy luận từ gốc):</b> Ký hiệu trạng thái bàn cờ là cặp số <code>(a, b)</code> chỉ số sỏi hiện có ở Đống 1 và Đống 2. Đích kết thúc khi hết sạch sỏi là <code>(0, 0)</code> — ai đến lượt mà gặp <code>(0, 0)</code> là thua. Hãy xét mọi trạng thái hai đống bằng nhau <b><code>(m, m)</code></b> với <code>m ≥ 1</code> (ví dụ <code>(1, 1), (2, 2), ..., (9, 9)</code>):</p>
      <ul>
        <li>Vì luật chơi quy định mỗi lượt <b>chỉ được bốc ở 1 trong 2 đống</b> và phải bốc ít nhất <code>1</code> viên, người phải đi từ <code>(m, m)</code> bắt buộc làm một đống giảm xuống thành <code>m' &lt; m</code>, biến bàn cờ thành <code>(m', m)</code> hoặc <code>(m, m')</code> (phá vỡ thế cân bằng!).</li>
        <li>Ngay lượt sau, người kia luôn có đủ sỏi ở đống cao hơn <code>m</code> để bốc đi đúng lượng <code>m − m'</code> viên, khôi phục lại thế cân bằng mới nhỏ hơn là <code>(m', m')</code>!</li>
      </ul>
      <p><b>Bước 2 (Xác định nước bốc mở màn của An trên Đống 1):</b> Bàn cờ xuất phát tại trạng thái lệch nhau <code>(15, 9)</code>. Để đẩy Bình vào đúng Tử huyệt cân bằng <code>(9, 9)</code>, ở nước đầu tiên An tác động vào Đống 1:</p>
      <div class="math-block">(15, 9) &nbsp;⇒&nbsp; An bốc 15 − 9 = 6 viên từ Đống 1 &nbsp;⇒&nbsp; Bàn cờ về thế cân bằng (9, 9)</div>
      <p><b>Bước 3 (Chứng minh quy trình hội tụ hữu hạn và tính duy nhất của nước đi):</b></p>
      <ul>
        <li><b>Bảo đảm thắng 100%:</b> Từ mốc <code>(9, 9)</code> giao cho Bình, hễ Bình bốc <code>k</code> viên (<code>1 ≤ k ≤ m</code>) ở đống nào thì An bốc đúng <code>k</code> viên ở đống đối diện. Vì tổng số sỏi giảm ít nhất <code>2</code> viên sau mỗi cặp lượt và không bao giờ âm, trò chơi bắt buộc dừng sau tối đa <code>9</code> cặp lượt tại đúng trạng thái cân bằng cuối cùng <code>(0, 0)</code> giao cho Bình — tức An là người ăn viên sỏi cuối!</li>
        <li><b>Tính duy nhất:</b> Vì sỏi chỉ được bốc bớt đi chứ không được bỏ thêm vào (không thể nâng đống <code>9</code> lên <code>15</code>), cách duy nhất tạo ra hai đống bằng nhau từ <code>(15, 9)</code> là hạ đống <code>15</code> xuống <code>9</code> (bốc đúng <code>6</code> viên).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Diễn tập thử một ván từ <code>(15, 9)</code>: An bốc <code>6</code> ở Đống 1 còn <code>(9, 9)</code>; giả sử Bình bốc <code>7</code> ở Đống 2 còn <code>(9, 2)</code> → An bốc <code>7</code> ở Đống 1 còn <code>(2, 2)</code>; Bình bốc <code>2</code> ở Đống 1 còn <code>(0, 2)</code> → An vét nốt <code>2</code> viên ở Đống 2 về <code>(0, 0)</code> và thắng! Vậy An phải bốc đúng <b>6</b> viên từ Đống 1.</p>
    `,
    secondWayHtml: `
      <p><b>Mở rộng lên Trò chơi Nim nhiều đống — Định lý Bouton &amp; Phép toán nhị phân <code>XOR (⊕)</code>:</b></p>
      <p><b>Bước 1 (Giải nghĩa phép <code>XOR ⊕</code> từ gốc):</b> Khi đổi hai số sang hệ nhị phân (gồm các chữ số <code>0</code> và <code>1</code> theo hàng <code>8, 4, 2, 1</code>), phép <code>a ⊕ b</code> là cộng từng cột mà <b>không nhớ sang cột kế</b>: hai bit giống nhau cho <code>0</code> (<code>0⊕0 = 0, 1⊕1 = 0</code>), hai bit khác nhau cho <code>1</code> (<code>1⊕0 = 1</code>). Ví dụ <code>15 = 8 + 4 + 2 + 1 = (1111)<sub>2</sub></code> và <code>9 = 8 + 0 + 0 + 1 = (1001)<sub>2</sub></code>, so từng cột thấy cột <code>4</code> và cột <code>2</code> khác nhau nên <code>15 ⊕ 9 = (0110)<sub>2</sub> = 4 + 2 = 6</code>!</p>
      <p><b>Bước 2 (Định lý Bouton cho mọi số lượng đống sỏi):</b> Một trạng thái nhiều đống sỏi là Tử huyệt Thua khi và chỉ khi tổng <code>XOR</code> của tất cả các đống bằng <code>0</code>. Với riêng <code>2</code> đống <code>(a, b)</code>, tổng <code>a ⊕ b = 0</code> nghĩa là ở mọi cột nhị phân hai bit của <code>a</code> và <code>b</code> đều giống hệt nhau, tức là <code>a = b</code>! Muốn đưa <code>15 ⊕ 9 = 6 ≠ 0</code> về <code>9 ⊕ 9 = 0</code>, Đống 1 phải đổi từ <code>15</code> thành <code>15 ⊕ 6 = 9</code>, tức An bốc đúng <code>15 − 9 =</code> <b>6</b> viên.</p>
    `
  });

  upgradeExam('306-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong Toán Olympiad, <b>Đại lượng bất biến (Invariant)</b> là một con số giữ nguyên quy luật dù bạn thao tác theo thứ tự nào đi chăng nữa. Ví dụ đời thường nhất: bạn cầm <code>1</code> tờ giấy xé đôi thì trên bàn tăng từ <code>1</code> lên <code>2</code> mảnh; chọn 1 mảnh xé đôi tiếp thì tăng từ <code>2</code> lên <code>3</code> mảnh — nghĩa là <b>mỗi nhát xé luôn làm tổng số mảnh tăng thêm đúng <code>+1</code></b>!</p>
      <p><b>Câu hỏi mở đường:</b> Đọc đề thấy An và Bình đi luân phiên, có thể bẻ dọc trước hoặc bẻ ngang trước, bẻ chính giữa hoặc bẻ sát mép... rất nhiều bạn lao vào vẽ cây trò chơi tìm "chiến thuật thông minh" cho An và bị lạc vào mê cung hàng nghìn cách bẻ!</p>
      <p><b>Chìa khóa mở bài toán:</b> Đây là trò chơi có <b>tổng số lượt cố định 100%</b>! Thanh sô-cô-la <code>6 × 8</code> ban đầu là <code>1</code> mảnh và kết thúc ở <code>48</code> ô lẻ <code>1 × 1</code>; chỉ cần đếm độ tăng số mảnh mỗi lượt là ra ngay đáp số trong một phép trừ!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử nghiệm trên thanh sô-cô-la nhỏ <code>2 × 3</code> để nhìn thấu bản chất):</b> Xét thử thanh nhỏ <code>2 × 3</code> gồm <code>6</code> ô vuông đơn vị. Nếu bẻ ngang trước (<code>1</code> lượt) được 2 thanh <code>1 × 3</code>, mỗi thanh bẻ thêm <code>2</code> lượt nữa thì tổng số lượt là <code>1 + 2 + 2 = 5</code> lượt. Nếu đổi lại bẻ dọc 2 nhát trước (<code>2</code> lượt) được 3 thanh <code>2 × 1</code>, mỗi thanh bẻ đôi <code>1</code> lượt nữa thì tổng vẫn là <code>2 + 1 + 1 + 1 = 5 = 6 − 1</code> lượt! Thứ tự bẻ hoàn toàn không làm thay đổi tổng số lượt.</p>
      <p><b>Bước 2 (Thiết lập phương trình Bất biến theo số lượng mảnh trên bàn):</b> Gọi <code>M</code> là tổng số mảnh sô-cô-la rời nhau hiện có trên bàn. Ở mỗi lượt hợp lệ, người chơi lấy đúng <code>1</code> mảnh (có từ 2 ô trở lên) và bẻ thẳng thành <code>2</code> mảnh nhỏ hơn:</p>
      <div class="math-block">Số mảnh tăng mỗi lượt = −1 + 2 = +1 &nbsp;⇒&nbsp; Tổng số lượt bẻ = M<sub>cuối</sub> − M<sub>đầu</sub> = (6 × 8) − 1 = 48 − 1 = 47</div>
      <p><b>Bước 3 (Chứng minh chặt chẽ trạng thái đầu và trạng thái kết thúc):</b></p>
      <ul>
        <li><b>Lúc bắt đầu (<code>0</code> lượt bẻ):</b> Cả thanh sô-cô-la <code>6 × 8</code> còn nguyên khối nên số mảnh ban đầu là <code>M<sub>đầu</sub> = 1</code>.</li>
        <li><b>Lúc kết thúc ván chơi:</b> Ván chơi chỉ dừng lại khi trên bàn <b>không còn mảnh nào có từ 2 ô trở lên</b>, tức là mọi mảnh trên bàn đều là các ô đơn vị <code>1 × 1</code>. Vì việc bẻ dọc theo rãnh không làm mất đi hay sinh thêm sô-cô-la (bảo toàn diện tích <code>6 × 8 = 48</code> ô đơn vị), nên lúc kết thúc trên bàn bắt buộc có đúng <code>M<sub>cuối</sub> = 48</code> mảnh đơn <code>1 × 1</code>.</li>
        <li>Vì từ <code>1</code> mảnh muốn tăng lên <code>48</code> mảnh mà mỗi lượt tăng cố định <code>+1</code> mảnh, ván chơi <b>luôn luôn kết thúc sau chính xác <code>48 − 1 = 47</code> lượt bẻ</b>! (Vì <code>47</code> là số lẻ nên lượt thứ <code>47</code> luôn thuộc về người đi đầu là An, An tự động thắng mà không cần suy nghĩ chiến thuật!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng một kịch bản bẻ cụ thể trên thanh <code>6</code> hàng × <code>8</code> cột: đầu tiên bẻ dọc theo <code>5</code> rãnh ngang để tách rời thành <code>6</code> thanh dài kích thước <code>1 × 8</code> (tốn <code>5</code> lượt); tiếp theo với mỗi thanh <code>1 × 8</code> cần bẻ đúng <code>7</code> rãnh dọc để rời thành <code>8</code> viên <code>1 × 1</code> (tốn <code>6 × 7 = 42</code> lượt). Cộng lại <code>5 + 42 = 47</code> lượt khớp 100%! Vậy ván chơi kết thúc sau đúng <b>47</b> lượt bẻ.</p>
    `,
    secondWayHtml: `
      <p><b>Chứng minh bằng Quy nạp mạnh trên diện tích mảnh <code>S</code> (Chuẩn mực bài thi Học sinh giỏi tự luận):</b></p>
      <p><b>Bước 1 (Phát biểu mệnh đề tổng quát):</b> Ta chứng minh mệnh đề <code>P(S)</code>: <i>"Mọi mảnh sô-cô-la hình chữ nhật gồm <code>S</code> ô vuông đơn vị (<code>S ≥ 1</code>) luôn cần đúng <code>S − 1</code> lượt bẻ để tách hoàn toàn thành <code>S</code> ô <code>1 × 1</code>"</i>.</p>
      <ul>
        <li><b>Bước cơ sở (<code>S = 1</code>):</b> Mảnh <code>1 × 1</code> đã là ô đơn vị sẵn, không cần bẻ nhát nào, tức <code>0 = 1 − 1</code> lượt (mệnh đề đúng với <code>S = 1</code>).</li>
        <li><b>Bước quy nạp:</b> Xét mảnh có <code>S ≥ 2</code> ô và giả sử mệnh đề đã đúng cho mọi mảnh nhỏ hơn có số ô từ <code>1</code> đến <code>S − 1</code>. Ở nhát bẻ đầu tiên (<code>1</code> lượt), mảnh <code>S</code> bị chia làm hai mảnh chữ nhật nhỏ hơn có số ô lần lượt là <code>S<sub>1</sub></code> và <code>S<sub>2</sub></code> (với <code>1 ≤ S<sub>1</sub>, S<sub>2</sub> &lt; S</code> và <code>S<sub>1</sub> + S<sub>2</sub> = S</code>). Theo giả thiết quy nạp, hai mảnh con cần tiếp <code>(S<sub>1</sub> − 1)</code> và <code>(S<sub>2</sub> − 1)</code> lượt bẻ.</li>
      </ul>
      <p><b>Bước 2:</b> Tổng số lượt bẻ cho mảnh <code>S</code> là <code>1 + (S<sub>1</sub> − 1) + (S<sub>2</sub> − 1) = S<sub>1</sub> + S<sub>2</sub> − 1 = S − 1</code> (đúng với mọi cách chọn nhát bẻ đầu!). Thay <code>S = 6 × 8 = 48</code> vào công thức <code>S − 1</code> ta thu được đúng <b>47</b> lượt bẻ.</p>
    `
  });

  upgradeExam('306-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Lũy thừa tự nhiên của <code>2</code></b> là các số có dạng <code>2<sup>k</sup></code> với số mũ tự nhiên <code>k = 0, 1, 2, 3, 4...</code>, lần lượt bằng <code>1, 2, 4, 8, 16, 32...</code> (nhớ rằng <code>2<sup>0</sup> = 1</code> nên bốc <code>1</code> viên là hoàn toàn hợp lệ!). Còn ký hiệu <code>A ≡ r (mod 3)</code> chỉ số dư <code>r ∈ {0, 1, 2}</code> khi chia <code>A</code> cho <code>3</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Khác với Đề 1 (chỉ được bốc <code>1..4</code> viên), ở đây người chơi có thể nhảy cóc rất xa bằng cách bốc <code>64</code>, <code>512</code> hay <code>1024</code> viên trong 1 lượt! Làm sao kiểm soát được đối thủ khi tập nước đi trải dài như vậy?</p>
      <p><b>Chìa khóa mở bài toán:</b> Hãy nhìn điểm yếu chung của toàn bộ dãy <code>1, 2, 4, 8, 16, 32...</code>: vì chúng chỉ được nhân từ toàn chữ số <code>2</code> nên <b>không một số nào trong dãy này chia hết cho <code>3</code></b>! Nhờ đó các bội số của <code>3</code> (<code>0, 3, 6, 9, ..., 2025</code>) trở thành mạng lưới Tử huyệt không thể xuyên thủng!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử vài số sỏi nhỏ từ <code>0</code> để phát hiện chu kỳ Tử huyệt chia hết cho <code>3</code>):</b> Ta dò nhãn Thắng (<code>W</code>) và Thua (<code>L</code>) từ <code>n = 0</code> với các bước bốc được phép <code>{1, 2, 4, 8...}</code>:</p>
      <ul>
        <li><code>n = 0</code>: Hết sỏi ⇒ <b>Thua (<code>L</code>)</b>.</li>
        <li><code>n = 1</code> (bốc <code>1</code> về <code>0</code>) ⇒ <b><code>W</code></b>; &nbsp; <code>n = 2</code> (bốc <code>2</code> về <code>0</code>) ⇒ <b><code>W</code></b>.</li>
        <li><code>n = 3</code>: Chỉ có thể bốc <code>1</code> (còn <code>2 ∈ W</code>) hoặc bốc <code>2</code> (còn <code>1 ∈ W</code>), không bốc được <code>3</code> vì <code>3</code> không phải lũy thừa của <code>2</code>! ⇒ <code>n = 3</code> là <b>Tử huyệt Thua (<code>L</code>)</b>!</li>
        <li><code>n = 4</code> (bốc <code>4</code> về <code>0</code> hoặc bốc <code>1</code> về <code>3</code>) ⇒ <b><code>W</code></b>; &nbsp; <code>n = 5</code> (bốc <code>2</code> về <code>3</code>) ⇒ <b><code>W</code></b>; &nbsp; <code>n = 6</code> (bốc <code>1, 2, 4</code> còn <code>5, 4, 2</code> đều là <code>W</code>) ⇒ <b>Tử huyệt Thua (<code>L</code>)</b>!</li>
      </ul>
      <p><b>Bước 2 (Chứng minh mọi bội của <code>3</code> đều là Tử huyệt Thua &amp; Phân tích <code>2027</code>):</b> Vì một lũy thừa <code>2<sup>k</sup> = 2 × 2 × ··· × 2</code> không chứa thừa số nguyên tố <code>3</code>, nên <b>không có số <code>2<sup>k</sup></code> nào chia hết cho <code>3</code></b> (cụ thể <code>2<sup>0</sup> = 1</code> chia <code>3</code> dư <code>1</code>, và <code>2<sup>1</sup> = 2</code> chia <code>3</code> dư <code>2</code>). Xét số sỏi ban đầu <code>2027</code> khi chia cho <code>3</code>:</p>
      <div class="math-block">2027 = 3 × 675 + 2 ≡ 2 (mod 3) &nbsp;⇒&nbsp; Nước thắng nhỏ nhất là bốc 2<sup>1</sup> = 2 viên (để lại 2025 ⋮ 3)</div>
      <p><b>Bước 3 (Chứng minh chặt chẽ 2 chiều chiến thuật thắng và lý do <code>2</code> là số viên nhỏ nhất):</b></p>
      <ul>
        <li><b>Từ mọi bội của <code>3</code> (<code>n = 3q &gt; 0</code>) luôn dẫn vào <code>W</code>:</b> Dù Bình chọn bốc bất kỳ <code>2<sup>k</sup></code> viên nào, vì <code>3q</code> chia hết cho <code>3</code> còn <code>2<sup>k</sup></code> không chia hết cho <code>3</code>, nên hiệu <code>3q − 2<sup>k</sup></code> chắc chắn <b>không chia hết cho <code>3</code></b> (luôn dư <code>1</code> hoặc dư <code>2</code>).</li>
        <li><b>Từ mọi số không chia hết cho <code>3</code>, An luôn trả về được bội của <code>3</code>:</b> Nếu Bình để lại số sỏi chia <code>3</code> dư <code>1</code> (nên <code>≥ 1</code>), An chỉ cần bốc <code>2<sup>0</sup> = 1</code> viên; nếu Bình để lại số sỏi chia <code>3</code> dư <code>2</code> (nên <code>≥ 2</code>), An chỉ cần bốc <code>2<sup>1</sup> = 2</code> viên — luôn trả Bình về bội của <code>3</code> nhỏ hơn cho tới khi chạm <code>0</code>!</li>
        <li><b>Tìm nước đầu nhỏ nhất từ <code>2027</code> (chia 3 dư 2):</b> Muốn sau lượt đầu còn lại một bội của <code>3</code>, số viên An bốc là <code>2<sup>k</sup></code> cũng phải chia <code>3</code> dư <code>2</code>. Thử từ nhỏ lên lớn: <code>k = 0</code> cho <code>2<sup>0</sup> = 1</code> (chia 3 dư <code>1</code>, để lại <code>2026</code> không chia hết cho 3 → loại!); <code>k = 1</code> cho <code>2<sup>1</sup> = 2</code> (chia 3 dư <code>2</code>, để lại <code>2025 = 3 × 675</code> chia hết cho 3 → thỏa mãn và nhỏ nhất!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng các chữ số của số sỏi còn lại sau khi bốc <code>2</code> viên: <code>2027 − 2 = 2025</code> có <code>2 + 0 + 2 + 5 = 9</code> chia hết cho <code>3</code> (còn các nước thắng lớn hơn như bốc <code>8, 32, 128, 512, 2048 &gt; 2027</code> đều lớn hơn <code>2</code>). Vậy ở nước đầu tiên An bốc ít nhất <b>2</b> viên sỏi.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Lập bảng hàm Sprague–Grundy <code>G(n) = n mod 3</code> của Chuyên Tin:</b></p>
      <p><b>Bước 1 (Quy tắc <code>mex</code> tìm nhãn trạng thái):</b> Với mỗi số sỏi <code>n</code>, nhãn <code>G(n)</code> là số tự nhiên nhỏ nhất (tính từ <code>0</code>) không nằm trong tập nhãn của các trạng thái sau 1 bước bốc <code>n − 2<sup>k</sup></code>:</p>
      <ul>
        <li><code>G(0) = 0</code>; &nbsp; <code>G(1) = mex{G(0)} = mex{0} = 1</code>; &nbsp; <code>G(2) = mex{G(1), G(0)} = mex{1, 0} = 2</code>.</li>
        <li><code>G(3) = mex{G(2), G(1)} = mex{2, 1} = 0</code> (Tử huyệt!).</li>
        <li><code>G(4) = mex{G(3), G(2), G(0)} = mex{0, 2} = 1</code>; &nbsp; <code>G(5) = mex{G(4), G(3), G(1)} = mex{1, 0} = 2</code>; &nbsp; <code>G(6) = mex{G(5), G(4), G(2)} = mex{2, 1} = 0</code>...</li>
      </ul>
      <p><b>Bước 2:</b> Bằng quy nạp (do <code>2<sup>k</sup></code> không bao giờ chia hết cho <code>3</code> nên từ bội của <code>3</code> không bao giờ bước sang bội khác của <code>3</code>, còn từ <code>3q + 1</code> và <code>3q + 2</code> luôn bước tới <code>3q</code>), ta có <code>G(n) = n mod 3</code> với mọi <code>n</code>. Tại <code>2027</code> có <code>G(2027) = 2 ≠ 0</code>; lũy thừa nhỏ nhất của <code>2</code> đưa bàn cờ về <code>G = 0</code> là <code>2<sup>1</sup> =</code> <b>2</b> viên sỏi.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 307 (L8 • CĐ 08): ĐẾM PHÂN HOẠCH GIAO TẬP HỢP & PHẦN TỬ BẢN LỀ
     ========================================================================== */

  upgradeExam('307-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong <code>9</code> chữ số khác <code>0</code> là <code>{1, 2, 3, 4, 5, 6, 7, 8, 9}</code>: <b>Số chẵn</b> gồm <code>{2, 4, 6, 8}</code>; còn <b>Số nguyên tố</b> (số lớn hơn <code>1</code> chỉ chia hết cho <code>1</code> và chính nó) gồm <code>{2, 3, 5, 7}</code> (lưu ý: <b>số <code>1</code> không phải số nguyên tố</b>, và <b>số <code>2</code> là chữ số duy nhất vừa Chẵn vừa Nguyên tố</b>!). <b>Phân hoạch tập hợp</b> nghĩa là chia 9 chữ số này vào các rổ riêng rẽ không có phần tử nào nằm chung hai rổ.</p>
      <p><b>Câu hỏi mở đường:</b> Nếu bạn cứ chọn bừa "1 vị trí cho số chẵn (4 số), 1 vị trí cho số nguyên tố (4 số)" thì sẽ bị <b>đếm sai trầm trọng</b>, bởi vì khi chọn trúng chữ số <code>2</code> thì chỉ riêng một ô chứa số <code>2</code> đã làm mật khẩu có đủ cả 1 số chẵn lẫn 1 số nguyên tố rồi!</p>
      <p><b>Chìa khóa mở bài toán:</b> Lấy chữ số bản lề <b><code>2</code></b> làm mốc chia 2 trường hợp rời nhau: (1) Mật khẩu <i>có mặt</i> chữ số <code>2</code>; và (2) Mật khẩu <i>không có</i> chữ số <code>2</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chia <code>9</code> chữ số <code>{1..9}</code> vào <code>4</code> chiếc rổ rời nhau hoàn toàn):</b> Để không bao giờ nhầm lẫn tính chất giữa các chữ số, ta phân loại tập <code>{1, 2, 3, 4, 5, 6, 7, 8, 9}</code> thành 4 nhóm độc lập (tổng <code>1 + 3 + 3 + 2 = 9</code> chữ số):</p>
      <ul>
        <li><b>Nhóm Giao <code>A = {2}</code> (<code>1</code> chữ số):</b> Vừa là số chẵn, vừa là số nguyên tố.</li>
        <li><b>Nhóm Chỉ Chẵn <code>E = {4, 6, 8}</code> (<code>3</code> chữ số):</b> Là số chẵn nhưng không phải số nguyên tố.</li>
        <li><b>Nhóm Chỉ Nguyên tố <code>P = {3, 5, 7}</code> (<code>3</code> chữ số):</b> Là số nguyên tố nhưng không phải số chẵn.</li>
        <li><b>Nhóm Trung lập <code>N = {1, 9}</code> (<code>2</code> chữ số):</b> Không chẵn và cũng không phải số nguyên tố.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức đếm qua 2 trường hợp rời nhau theo chữ số bản lề <code>2</code>):</b> Mọi mật khẩu hợp lệ độ dài 4 ô hoặc chứa chữ số <code>2</code>, hoặc không chứa chữ số <code>2</code>:</p>
      <div class="math-block">Tổng số mật khẩu = (4 × 2<sup>3</sup>) + (4 × 3) × (3 × 3) × 2<sup>2</sup> = 32 + 432 = 464</div>
      <p><b>Bước 3 (Giải thích cặn kẽ phép đếm Quy tắc nhân ở từng trường hợp):</b></p>
      <ul>
        <li><b>Trường hợp 1 (Mật khẩu CÓ chữ số <code>2</code>):</b> Vì bản thân một chữ số <code>2</code> đã đóng cả hai vai (<code>1</code> chẵn + <code>1</code> nguyên tố), mật khẩu không được phép có thêm số <code>2</code> thứ hai, cũng không được có bất kỳ chữ số nào thuộc nhóm <code>E</code> (sẽ thành 2 số chẵn) hay nhóm <code>P</code> (sẽ thành 2 số nguyên tố). Vậy:
          <br/>– Chọn <code>1</code> trong <code>4</code> ô của mật khẩu để đặt chữ số <code>2</code>: có <code>4</code> cách.
          <br/>– Cả <code>3</code> ô còn lại bắt buộc chỉ được lấy từ Nhóm Trung lập <code>N = {1, 9}</code> (mỗi ô có <code>2</code> cách chọn, được phép lặp lại như <code>2111</code> hay <code>1291</code>): có <code>2 × 2 × 2 = 8</code> cách.
          <br/>⇒ Trường hợp 1 có <code>4 × 8 = 32</code> mật khẩu.</li>
        <li><b>Trường hợp 2 (Mật khẩu KHÔNG CÓ chữ số <code>2</code>):</b> Lúc này vai trò "số chẵn" phải lấy từ nhóm <code>E = {4, 6, 8}</code> và vai trò "số nguyên tố" phải lấy từ nhóm <code>P = {3, 5, 7}</code> ở hai ô khác nhau:
          <br/>– Chọn <code>1</code> trong <code>4</code> ô đặt số Chỉ Chẵn và chọn giá trị từ <code>{4, 6, 8}</code>: có <code>4 × 3 = 12</code> cách.
          <br/>– Chọn <code>1</code> trong <code>3</code> ô trống còn lại đặt số Chỉ Nguyên tố và chọn giá trị từ <code>{3, 5, 7}</code>: có <code>3 × 3 = 9</code> cách.
          <br/>– Hai ô cuối cùng mỗi ô có <code>2</code> lựa chọn từ Nhóm Trung lập <code>{1, 9}</code>: có <code>2 × 2 = 4</code> cách.
          <br/>⇒ Trường hợp 2 có <code>12 × 9 × 4 = 432</code> mật khẩu.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng hai trường hợp đôi một rời nhau được <code>32 + 432 = 464</code>. Kiểm chứng nhanh công thức trên bài toán thu nhỏ mật khẩu <code>2</code> chữ số: TH1 có <code>2 × 2<sup>1</sup> = 4</code> mã (<code>21, 29, 12, 92</code>); TH2 có <code>(2 × 3) × (1 × 3) = 18</code> mã (như <code>43, 34, 65...</code>), tổng <code>22</code> mã không trùng không sót một mã nào! Vậy có tất cả <b>464</b> mật khẩu thỏa mãn.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Phương pháp Đa thức Hàm sinh đánh dấu hai biến <code>(x, y)</code>:</b></p>
      <p><b>Bước 1 (Mã hóa tính chất của 9 chữ số thành một biểu thức đại số):</b> Dùng chữ <code>x</code> để đếm "một chữ số chẵn" và dùng chữ <code>y</code> để đếm "một chữ số nguyên tố". Khi đó trong 1 ô đơn lẻ: <code>2</code> chữ số trung lập <code>{1, 9}</code> đóng góp <code>2 × 1 = 2</code>; <code>3</code> chữ số chỉ chẵn <code>{4, 6, 8}</code> đóng góp <code>3x</code>; <code>3</code> chữ số chỉ nguyên tố <code>{3, 5, 7}</code> đóng góp <code>3y</code>; và <code>1</code> chữ số vừa chẵn vừa nguyên tố <code>{2}</code> đóng góp <code>1xy</code>. Vậy biểu thức chọn cho 1 ô là <code>f(x, y) = 2 + 3x + 3y + xy</code>.</p>
      <p><b>Bước 2 (Tìm hệ số của <code>x<sup>1</sup>y<sup>1</sup></code> khi nhân 4 ô <code>[f(x, y)]<sup>4</sup></code>):</b> Mật khẩu có đúng 1 chẵn (<code>x<sup>1</sup></code>) và 1 nguyên tố (<code>y<sup>1</sup></code>) chính là hệ số đứng trước <code>xy</code> trong khai triển <code>(2 + 3x + 3y + xy)<sup>4</sup></code>. Tích <code>xy</code> chỉ sinh ra từ hai cách ghép: (a) Lấy <code>1</code> ô là <code>(xy)</code> và <code>3</code> ô là hằng số <code>2</code>: có <code>4 × (xy) × 2<sup>3</sup> = 32xy</code>; (b) Lấy <code>1</code> ô là <code>(3x)</code>, <code>1</code> ô là <code>(3y)</code> và <code>2</code> ô là hằng số <code>2</code>: có <code>(4 × 3) × (3x) × (3y) × 2<sup>2</sup> = 12 × 9 × 4 xy = 432xy</code>. Tổng hệ số là <code>32 + 432 =</code> <b>464</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Quy hoạch động từng chữ số <code>dp[k][chẵn][nguyên tố]</code> (Góc nhìn Thuật toán Chuyên Tin):</b></p>
      <p><b>Bước 1 (Định nghĩa bảng trạng thái 4 ô):</b> Gọi <code>dp[k][e][p]</code> là số chuỗi độ dài <code>k</code> chữ số (từ <code>{1..9}</code>) hiện có <code>e</code> chữ số chẵn và <code>p</code> chữ số nguyên tố (chỉ cần giữ <code>e, p ∈ {0, 1}</code> vì vượt quá <code>1</code> là loại ngay). Tại <code>k = 1</code> (mật khẩu 1 chữ số): <code>(0,0) = 2</code> <i>({1,9})</i>; <code>(1,0) = 3</code> <i>({4,6,8})</i>; <code>(0,1) = 3</code> <i>({3,5,7})</i>; <code>(1,1) = 1</code> <i>({2})</i>.</p>
      <p><b>Bước 2 (Tính tuần tự <code>k = 2 → 3 → 4</code> bằng phép cộng – nhân cơ bản):</b> Mỗi khi nối thêm 1 chữ số ở cuối, ta có công thức chuyển: <code>dp[k+1][0][0] = 2 × dp[k][0][0]</code>; <code>dp[k+1][1][0] = 2 × dp[k][1][0] + 3 × dp[k][0][0]</code>; <code>dp[k+1][0][1] = 2 × dp[k][0][1] + 3 × dp[k][0][0]</code>; và <code>dp[k+1][1][1] = 2 × dp[k][1][1] + 1 × dp[k][0][0] + 3 × dp[k][0][1] + 3 × dp[k][1][0]</code>:</p>
      <ul>
        <li><code>k = 2</code>: <code>(0,0) = 4</code>, &nbsp; <code>(1,0) = 12</code>, &nbsp; <code>(0,1) = 12</code>, &nbsp; <code>(1,1) = 2(1) + 1(2) + 3(3) + 3(3) = 22</code>.</li>
        <li><code>k = 3</code>: <code>(0,0) = 8</code>, &nbsp; <code>(1,0) = 36</code>, &nbsp; <code>(0,1) = 36</code>, &nbsp; <code>(1,1) = 2(22) + 1(4) + 3(12) + 3(12) = 120</code>.</li>
        <li><code>k = 4</code>: <code>dp[4][1][1] = 2(120) + 1(8) + 3(36) + 3(36) = 240 + 8 + 108 + 108 =</code> <b>464</b> mật khẩu.</li>
      </ul>
    `
  });

  upgradeExam('307-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Số chính phương</b> là số bằng bình phương của một số tự nhiên <code>k<sup>2</sup></code> (như <code>1600 = 40<sup>2</sup></code>, <code>3600 = 60<sup>2</sup></code>). Hằng đẳng thức <b>Hiệu hai bình phương</b> ở lớp 8 là <code>k<sup>2</sup> − 1 = (k − 1)(k + 1)</code>. Còn một số là <b>tích của đúng hai số nguyên tố</b> (gọi là <i>bán nguyên tố</i>, ví dụ <code>35 = 5 × 7</code>) nghĩa là khi phân tích ra thừa số nguyên tố chỉ có đúng <code>2</code> thừa số (nếu có từ <code>3</code> thừa số trở lên như <code>99 = 3 × 3 × 11</code> thì bị loại!).</p>
      <p><b>Câu hỏi mở đường:</b> Từ <code>1000</code> đến <code>9999</code> có tới <code>90</code> số tận cùng bằng <code>99</code> (<code>1099, 1199, ..., 9999</code>) — nếu ngồi thử chia từng số cho các số nguyên tố thì hết sạch giờ làm bài! Ngoài ra hãy coi chừng "số nguyên tố giả" nổi tiếng nhất các kỳ thi AMC là <b><code>91 = 7 × 13</code></b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Gọi số đó là <code>N</code> thì <code>N + 1 = k<sup>2</sup></code> tận cùng bằng <code>00</code> ⇒ <code>k</code> phải là số tròn chục từ <code>40</code> đến <code>100</code> (chỉ có <code>7</code> số!), và cả hai nhân tử <code>(k − 1)</code> lẫn <code>(k + 1)</code> đều bắt buộc là số nguyên tố!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dịch hai tính chất (I) và (II) sang hằng đẳng thức để lọc còn đúng <code>7</code> ứng viên):</b> Gọi số tự nhiên có 4 chữ số cần tìm là <code>N</code> (với <code>1000 ≤ N ≤ 9999</code>). Theo tính chất (II), <code>N</code> kém một số chính phương <code>k<sup>2</sup></code> (<code>k</code> nguyên dương) đúng <code>1</code> đơn vị, tức là <code>N = k<sup>2</sup> − 1 = (k − 1)(k + 1)</code>:</p>
      <ul>
        <li>Điều kiện 4 chữ số: <code>1000 ≤ k<sup>2</sup> − 1 ≤ 9999 ⇔ 1001 ≤ k<sup>2</sup> ≤ 10000</code>. Vì <code>31<sup>2</sup> = 961 &lt; 1001 &lt; 1024 = 32<sup>2</sup></code> và <code>100<sup>2</sup> = 10000</code>, nên <code>32 ≤ k ≤ 100</code> (chú ý không bỏ sót biên trên <code>k = 100</code> cho <code>N = 9999</code>!).</li>
        <li>Theo tính chất (I), hai chữ số tận cùng của <code>N</code> là <code>99</code>, nên khi cộng thêm <code>1</code> thì <code>k<sup>2</sup> = N + 1</code> có hai chữ số tận cùng là <code>00</code> (chia hết cho <code>100 = 10<sup>2</sup></code>). Muốn <code>k<sup>2</sup></code> chia hết cho <code>100</code> thì bản thân <code>k</code> phải chia hết cho <code>10</code>!</li>
      </ul>
      <p><b>Bước 2 (Xác định điều kiện nguyên tố đồng thời từ tính chất (III)):</b> Trong đoạn <code>[32, 100]</code> chỉ có đúng <code>7</code> bội số của <code>10</code>:</p>
      <div class="math-block">N = (k − 1)(k + 1) &nbsp; với &nbsp; k ∈ {40, 50, 60, 70, 80, 90, 100}</div>
      <p>Vì <code>k ≥ 40</code> nên cả hai thừa số <code>k − 1 ≥ 39</code> và <code>k + 1 ≥ 41</code> đều lớn hơn <code>1</code>. Để tích <code>(k − 1)(k + 1)</code> là tích của <b>đúng hai số nguyên tố</b>, bắt buộc <b>cả <code>k − 1</code> và <code>k + 1</code> đều phải là số nguyên tố</b> (bởi nếu chỉ một bên là hợp số thì bên đó đã tách thành ít nhất 2 số nguyên tố, nhân thêm bên kia nữa sẽ làm <code>N</code> có từ <code>3</code> thừa số nguyên tố trở lên!).</p>
      <p><b>Bước 3 (Kiểm tra trực tiếp <code>7</code> cặp ứng viên <code>(k − 1, k + 1)</code>):</b></p>
      <ul>
        <li><code>k = 40</code> ⇒ <code>39 × 41</code>: Loại vì <code>39 = 3 × 13</code> chia hết cho <code>3</code>.</li>
        <li><code>k = 50</code> ⇒ <code>49 × 51</code>: Loại vì <code>49 = 7 × 7</code> và <code>51 = 3 × 17</code>.</li>
        <li><b><code>k = 60</code> ⇒ <code>59 × 61 = 3599</code>:</b> Để kiểm tra nguyên tố cho số <code>≤ 61</code>, chỉ cần thử chia các số nguyên tố <code>≤ √61 ≈ 7.8</code> là <code>2, 3, 5, 7</code>. Cả <code>59</code> và <code>61</code> đều lẻ, tổng chữ số không chia hết cho 3, không tận cùng 0 hay 5, và <code>7 × 8 = 56</code>, <code>7 × 9 = 63</code> nên không chia hết cho 7 ⇒ Cả <code>59</code> và <code>61</code> đều là số nguyên tố ⇒ <b>NHẬN!</b></li>
        <li><code>k = 70</code> ⇒ <code>69 × 71</code>: Loại vì <code>69 = 3 × 23</code>. &nbsp; <code>k = 80</code> ⇒ <code>79 × 81</code>: Loại vì <code>81 = 3<sup>4</sup></code>.</li>
        <li><code>k = 90</code> ⇒ <code>89 × 91</code>: <b>Cảnh giác bẫy!</b> Số <code>91 = 7 × 13</code> là hợp số nên <code>8099 = 7 × 13 × 89</code> là tích của 3 số nguyên tố ⇒ Loại!</li>
        <li><code>k = 100</code> ⇒ <code>99 × 101</code>: Loại vì <code>99 = 3 × 3 × 11</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại số duy nhất tìm được là <code>3599</code>: (I) có 4 chữ số và tận cùng là <code>99</code>; (II) <code>3599 = 3600 − 1 = 60<sup>2</sup> − 1</code>; (III) <code>3599 = 59 × 61</code> là tích của đúng hai số nguyên tố. Vậy chỉ có duy nhất <b>1</b> số tự nhiên thỏa mãn cả ba tính chất.</p>
    `,
    secondWayHtml: `
      <p><b>Tuyệt kỹ Sàng Bội của <code>30</code> cho cặp số nguyên tố sinh đôi <code>(k − 1, k + 1)</code> — Rút từ 7 xuống 2 ứng viên trong 5 giây!</b></p>
      <p><b>Bước 1 (Dùng tính chia hết cho <code>3</code> của ba số nguyên liên tiếp):</b> Xét ba số tự nhiên liên tiếp <code>(k − 1), k, (k + 1)</code>. Trong ba số tự nhiên liên tiếp bất kỳ, <b>luôn có đúng một số chia hết cho <code>3</code></b>! Vì ở bài toán của ta, cả <code>k − 1 ≥ 39 &gt; 3</code> lẫn <code>k + 1 ≥ 41 &gt; 3</code> đều bắt buộc là số nguyên tố nên không số nào trong hai số đó được phép chia hết cho <code>3</code>. Do đó, số đứng kẹp ở chính giữa là <b><code>k</code> bắt buộc phải chia hết cho <code>3</code></b>!</p>
      <p><b>Bước 2 (Kết hợp chia hết cho <code>10</code> và chia hết cho <code>3</code>):</b> Từ chữ số tận cùng <code>99</code> ta đã biết <code>k</code> chia hết cho <code>10</code>. Một số vừa chia hết cho <code>10</code> vừa chia hết cho <code>3</code> (mà <code>ƯCLN(10, 3) = 1</code>) thì <b>bắt buộc phải là bội của <code>30</code></b>! Trong đoạn <code>32 ≤ k ≤ 100</code>, các bội của <code>30</code> chỉ vỏn vẹn có <code>2</code> số là <code>k = 60</code> và <code>k = 90</code>:</p>
      <ul>
        <li><code>k = 90</code> cho <code>89 × 91</code> bị loại ngay lập tức vì <code>91 = 7 × 13</code>.</li>
        <li><code>k = 60</code> cho <code>59 × 61 = 3599</code> thỏa mãn trọn vẹn!</li>
      </ul>
      <p>Vậy chắc chắn chỉ có <b>1</b> số tự nhiên thỏa mãn đề bài.</p>
    `
  });

  upgradeExam('307-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Tam giác cân</b> là tam giác có <i>ít nhất hai cạnh có độ dài bằng nhau</i> (vì vậy tam giác đều 3 cạnh bằng nhau như <code>2025 – 2025 – 2025</code> cũng được tính là một tam giác cân!). Và để ba số dương tạo thành độ dài ba cạnh của một tam giác không bị bẹp thẳng hàng, điều kiện duy nhất cần kiểm tra là <b>tổng của hai cạnh ngắn hơn phải lớn hẳn hơn cạnh dài nhất</b>!</p>
      <p><b>Câu hỏi mở đường:</b> Có hai bẫy kinh điển khiến thí sinh AMC 10 lệch mất 1 hoặc 2 đơn vị ở bài này: (1) Đếm tam giác đều <code>(2025, 2025, 2025)</code> tới <b>hai lần</b> ở cả nhánh "cạnh bên = 2025" lẫn nhánh "cạnh đáy = 2025"; và (2) Ở nhánh đáy <code>2025</code>, giải <code>2a &gt; 2025</code> lại lấy nhầm từ <code>a = 1012</code> (<code>1012 + 1012 = 2024 &lt; 2025</code> không khép thành tam giác được!).</p>
      <p><b>Chìa khóa mở bài toán:</b> Tách sạch làm 2 nhánh không giao nhau: Nhánh 1 có <i>hai cạnh bằng 2025</i> (<code>1 ≤ b ≤ 2025</code>), và Nhánh 2 chỉ có <i>đúng một cạnh bằng 2025</i> (<code>a &lt; 2025</code> và <code>2a &gt; 2025</code>)!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Phân hoạch không trùng lặp theo số lượng cạnh mang giá trị lớn nhất <code>2025</code>):</b> Một tam giác cân có bộ độ dài ba cạnh nguyên dương dạng hai cạnh bằng nhau và một cạnh còn lại. Vì giá trị lớn nhất trong ba cạnh bằng <code>2025</code>, mọi tam giác cân thỏa đề rơi vào đúng một trong hai trường hợp rời nhau sau:</p>
      <ul>
        <li><b>Trường hợp 1 (Cặp hai cạnh bằng nhau cùng đạt mức lớn nhất <code>2025</code>):</b> Bộ ba cạnh là <code>(2025, 2025, b)</code> với <code>b</code> nguyên dương và <code>b ≤ 2025</code> (trường hợp này đã bao gồm cả tam giác đều khi <code>b = 2025</code>!).</li>
        <li><b>Trường hợp 2 (Chỉ có duy nhất một cạnh đạt <code>2025</code>, hai cạnh bằng nhau nhỏ hơn hẳn <code>2025</code>):</b> Bộ ba cạnh là <code>(a, a, 2025)</code> với <code>a</code> nguyên dương và <b><code>a &lt; 2025</code></b> (tức <code>a ≤ 2024</code>, đảm bảo không đếm lặp lại tam giác đều của Trường hợp 1!).</li>
      </ul>
      <p><b>Bước 2 (Kiểm tra Bất đẳng thức tam giác và lập biểu thức đếm tổng quát):</b> Áp dụng điều kiện tổng hai cạnh bất kỳ lớn hơn cạnh còn lại cho cả hai trường hợp:</p>
      <div class="math-block">Số tam giác = |{b ∈ ℤ : 1 ≤ b ≤ 2025}| + |{a ∈ ℤ : 1013 ≤ a ≤ 2024}| = 2025 + 1012 = 3037</div>
      <p><b>Bước 3 (Giải chi tiết từng bất phương trình biên nguyên và đếm số phần tử):</b></p>
      <ul>
        <li><b>Đếm Trường hợp 1 <code>(2025, 2025, b)</code>:</b> Với mọi số nguyên <code>b</code> từ <code>1</code> đến <code>2025</code>, cạnh dài nhất là <code>2025</code>, còn tổng hai cạnh kia là <code>2025 + b ≥ 2025 + 1 = 2026 &gt; 2025</code> (luôn thỏa mãn bất đẳng thức tam giác!). Từ <code>1</code> đến <code>2025</code> có đúng <b><code>2025</code></b> giá trị của <code>b</code>.</li>
        <li><b>Đếm Trường hợp 2 <code>(a, a, 2025)</code> với <code>a ≤ 2024</code>:</b> Vì <code>2025</code> là cạnh dài nhất nên điều kiện cần và đủ để ghép thành tam giác là tổng hai cạnh ngắn phải lớn hẳn hơn cạnh dài nhất: <code>a + a &gt; 2025 ⇔ 2a &gt; 2025</code>. Do <code>a</code> là số nguyên nên <code>2a</code> là số chẵn; số chẵn nhỏ nhất lớn hơn <code>2025</code> là <code>2026</code>, suy ra <code>2a ≥ 2026 ⇔ a ≥ 1013</code>. Vậy <code>a</code> chạy qua các số nguyên liên tiếp từ <code>1013</code> đến <code>2024</code>. Áp dụng công thức đếm số số hạng <code>(Số cuối − Số đầu) + 1</code>: có <code>2024 − 1013 + 1 =</code> <b><code>1012</code></b> giá trị của <code>a</code>.</li>
      </ul>
      <p>Cộng hai trường hợp rời nhau: <code>2025 + 1012 = 3037</code> tam giác cân.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng phương pháp trên số lẻ nhỏ <code>L = 5</code> thay cho <code>2025</code>: theo đúng cách tính trên sẽ có <code>5</code> tam giác dạng <code>(5, 5, b)</code> (với <code>b = 1..5</code>) và <code>2</code> tam giác dạng <code>(a, a, 5)</code> (với <code>2a &gt; 5, a ≤ 4 ⇒ a ∈ {3, 4}</code>), tổng <code>5 + 2 = 7</code> tam giác — liệt kê tay khớp từng chiếc không thừa không thiếu! Vậy với cạnh dài nhất <code>2025</code>, có tất cả <b>3037</b> tam giác cân.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Nguyên lý Bao hàm – Loại trừ (<code>|A ∪ B| = |A| + |B| − |A ∩ B|</code>) cực kỳ an toàn:</b></p>
      <p><b>Bước 1 (Đếm riêng hai tập hợp <code>A</code> và <code>B</code> không cần lo tránh giao điểm trước):</b></p>
      <ul>
        <li>Gọi <b>Tập <code>A</code></b> là các tam giác có ít nhất hai cạnh bằng <code>2025</code>, dạng <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code>: mọi <code>b</code> đều thỏa mãn <code>2025 + b &gt; 2025</code> nên <code>|A| = 2025</code>.</li>
        <li>Gọi <b>Tập <code>B</code></b> là các tam giác có một cạnh bằng <code>2025</code> và hai cạnh kia bằng nhau <code>(a, a, 2025)</code> với <code>a ≤ 2025</code>: điều kiện tam giác <code>2a &gt; 2025 ⇔ a ≥ 1013</code> cho <code>a ∈ {1013, 1014, ..., 2025}</code>, nên <code>|B| = 2025 − 1013 + 1 = 1013</code>.</li>
      </ul>
      <p><b>Bước 2 (Trừ đi phần giao bị đếm hai lần):</b> Phần giao <code>A ∩ B</code> gồm những tam giác vừa thuộc <code>A</code> vừa thuộc <code>B</code> — chỉ có <b>duy nhất <code>1</code> tam giác đều</b> <code>(2025, 2025, 2025)</code> (<code>|A ∩ B| = 1</code>). Vậy tổng số tam giác cân cần đếm là <code>|A| + |B| − |A ∩ B| = 2025 + 1013 − 1 =</code> <b>3037</b>.</p>
    `
  });

  upgradeExam('307-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Một cách phát <code>n</code> chiếc mũ cho <code>n</code> người sao cho <b>không có bất kỳ ai nhận đúng mũ của chính mình</b> được gọi là <b>Hoán vị mất trật tự</b> (ký hiệu quốc tế là <code>D<sub>n</sub></code>, tiếng Anh là <i>Derangement</i>). Còn <b>Chu trình trao đổi</b> là một vòng chuyền mũ khép kín, ví dụ <code>A → B → C → A</code> nghĩa là <code>A</code> đội mũ của <code>B</code>, <code>B</code> đội mũ của <code>C</code>, và <code>C</code> đội mũ của <code>A</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Bốn bạn có tất cả <code>4! = 4 × 3 × 2 × 1 = 24</code> cách lấy mũ. Nếu ngồi viết tay cả <code>24</code> dãy chữ cái ra giấy nháp rồi gạch bỏ những dãy có người trùng tên thì vừa lâu vừa rất dễ nhìn sót một dãy như <code>B A D C</code> hoặc <code>D C A B</code>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Vì không ai đội mũ của mình (không có vòng 1 người!), mọi cách đội sai mũ của <code>4</code> người chỉ có thể ghép thành <b>2 cặp đổi mũ tay đôi (<code>2 + 2</code>)</b> hoặc <b>1 vòng xoay 4 người (<code>4</code>)</b> — đếm theo 2 kiểu vòng này ra kết quả trong 15 giây!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích cấu trúc vòng trao đổi khi không ai nhận đúng mũ của mình):</b> Hãy theo dõi đường đi của chiếc mũ từ bạn <code>A</code>: vì <code>A</code> không đội mũ của <code>A</code>, nên <code>A</code> phải đội mũ của một bạn <code>x</code> khác; đến lượt <code>x</code> lại đội mũ của người tiếp theo... Vì chỉ có <code>4</code> người hữu hạn nên đường nối này bắt buộc phải khép lại thành các vòng tròn rời nhau, mỗi vòng có ít nhất <code>2</code> người. Với tổng số <code>4</code> người, số <code>4</code> chỉ có đúng <b>2 cách tách</b> thành tổng các số nguyên từ <code>2</code> trở lên:</p>
      <ul>
        <li><b>Kiểu 1 (<code>4 = 2 + 2</code>):</b> Bốn người tách thành <code>2</code> cặp đôi rời nhau, hai người trong mỗi cặp tự đổi chéo mũ cho nhau.</li>
        <li><b>Kiểu 2 (<code>4 = 4</code>):</b> Cả <code>4</code> người nối tiếp nhau thành một vòng xoay đơn duy nhất gồm đủ 4 đỉnh.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức đếm tổng hợp cả hai kiểu vòng):</b> Cộng số cách của hai kiểu vòng đôi một rời nhau:</p>
      <div class="math-block">D<sub>4</sub> = Số cách kiểu (2 + 2) + Số cách kiểu (vòng 4) = 3 + (3 × 2 × 1) = 3 + 6 = 9</div>
      <p><b>Bước 3 (Đếm tường minh từng kiểu vòng không trùng, không sót):</b></p>
      <ul>
        <li><b>Đếm Kiểu 1 (Hai cặp đổi mũ tay đôi):</b> Xét riêng bạn <code>A</code>. Bạn <code>A</code> cần chọn <code>1</code> người trong <code>3</code> người còn lại <code>{B, C, D}</code> để đổi mũ tay đôi với mình ⇒ có <b><code>3</code> lựa chọn</b>. Ngay khi <code>A</code> đã chọn xong đối tác, hai người còn thừa tự động phải đổi chéo mũ cho nhau theo <code>1</code> cách duy nhất! Cụ thể 3 cách đó là:
          <br/>(1) <code>A ↔ B</code> và <code>C ↔ D</code>; &nbsp; (2) <code>A ↔ C</code> và <code>B ↔ D</code>; &nbsp; (3) <code>A ↔ D</code> và <code>B ↔ C</code>.</li>
        <li><b>Đếm Kiểu 2 (Một vòng xoay khép kín cả 4 người <code>A → x → y → z → A</code>):</b> Xuất phát cố định từ <code>A</code>:
          <br/>– Chọn người <code>x</code> mà <code>A</code> đội mũ của họ (<code>x ∈ {B, C, D}</code>): có <code>3</code> cách.
          <br/>– Chọn người <code>y</code> mà <code>x</code> đội mũ của họ (<code>y</code> không được là <code>A</code> vì nếu <code>y = A</code> sẽ khép sớm thành vòng 2 người, nên <code>y</code> chọn từ <code>2</code> bạn còn lại): có <code>2</code> cách.
          <br/>– Người cuối cùng tự động là <code>z</code> (<code>1</code> cách) và <code>z</code> đội mũ của <code>A</code> để khép vòng 4 người.
          <br/>Theo quy tắc nhân, Kiểu 2 có <code>3 × 2 × 1 =</code> <b><code>6</code> cách</b>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu bằng cách cộng đủ mọi trường hợp trong không gian <code>4! = 24</code> cách lấy mũ: có <code>1</code> cách cả 4 người đều đúng mũ; <code>0</code> cách đúng 3 người đúng mũ (vì 3 mũ đúng thì mũ thứ 4 tự đúng!); <code>6 × 1 = 6</code> cách đúng 2 người đúng mũ (chọn 2 người đúng mũ có 6 cách, 2 người kia đổi chéo); <code>4 × 2 = 8</code> cách đúng 1 người đúng mũ (chọn 1 người đúng mũ có 4 cách, 3 người kia xoay vòng 2 chiều); và <code>9</code> cách không ai đúng mũ. Tổng kiểm tra: <code>1 + 0 + 6 + 8 + 9 = 24</code> khớp 100%! Vậy đáp số là <b>9</b> cách.</p>
    `,
    secondWayHtml: `
      <p><b>Công thức Truy hồi Mất trật tự của Euler <code>D<sub>n</sub> = (n − 1)(D<sub>n−1</sub> + D<sub>n−2</sub>)</code> (Dễ hiểu từ gốc):</b></p>
      <p><b>Bước 1 (Tính nhẩm các bậc cơ sở nhỏ <code>n = 1, 2, 3</code>):</b> Với <code>1</code> người chỉ có 1 mũ của mình nên không thể đội sai: <code>D<sub>1</sub> = 0</code>. Với <code>2</code> người chỉ có đúng 1 cách đổi mũ cho nhau: <code>D<sub>2</sub> = 1</code>. Với <code>3</code> người <code>(A, B, C)</code> chỉ có 2 cách xoay vòng <code>(B, C, A)</code> và <code>(C, A, B)</code>: <code>D<sub>3</sub> = 2</code>.</p>
      <p><b>Bước 2 (Suy luận công thức cho <code>n = 4</code> người):</b> Bạn <code>A</code> có <b><code>3</code> cách</b> chọn đội chiếc mũ của một người <code>X ∈ {B, C, D}</code>. Khi <code>A</code> đã đội mũ của <code>X</code>, xảy ra đúng 2 nhánh rời nhau đối với bạn <code>X</code>:</p>
      <ul>
        <li><b>Nhánh 1:</b> Bạn <code>X</code> đội luôn chiếc mũ của <code>A</code> (hai người <code>A, X</code> xong xuôi) ⇒ còn <code>2</code> người kia tự đội sai mũ của nhau theo <code>D<sub>2</sub> = 1</code> cách.</li>
        <li><b>Nhánh 2:</b> Bạn <code>X</code> <b>không</b> được đội mũ của <code>A</code>. Lúc này hãy tạm dán tạm tên <code>"X"</code> đè lên chiếc mũ của <code>A</code>: bài toán cho 3 người <code>{X, Y, Z}</code> với 3 chiếc mũ mang tên <code>{X, Y, Z}</code> mà không ai được đội mũ mang tên mình có đúng <code>D<sub>3</sub> = 2</code> cách!</li>
      </ul>
      <p>Vậy tổng số cách cho 4 người là <code>D<sub>4</sub> = 3 × (D<sub>2</sub> + D<sub>3</sub>) = 3 × (1 + 2) =</code> <b>9</b> cách.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 308 (L8 • CĐ 09): CỰC TRỊ TỔ HỢP & TRUNG VỊ CỦA CÁC TRUNG VỊ
     ========================================================================== */

  upgradeExam('308-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Số trung vị (Median)</b> của một nhóm gồm <code>5</code> số là <b>con số đứng ở vị trí chính giữa (thứ <code>3</code>)</b> sau khi ta đã xếp 5 số đó tăng dần từ bé đến lớn (ví dụ nhóm <code>{4, 1, 20, 9, 25}</code> xếp lại là <code>1 &lt; 4 &lt; <b>9</b> &lt; 20 &lt; 25</code> nên trung vị bằng <code>9</code>). Trong bài toán Cực trị Tổ hợp, muốn chốt <code>M<sub>min</sub> = 9</code> phải làm đủ 2 vế: chứng minh <code>M ≥ 9</code> mọi trường hợp VÀ chỉ ra 1 cách chia cụ thể đạt <code>M = 9</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Có bạn đoán vội trung vị nhỏ nhất là <code>3</code> hoặc <code>5</code>, nhưng quên mất rằng muốn trung vị tổng <code>M</code> nhỏ thì phải có tới <b>3 nhóm</b> cùng có trung vị <code>≤ M</code>, và mỗi nhóm đó lại ngốn mất 3 con số nhỏ!</p>
      <p><b>Chìa khóa mở bài toán:</b> Xếp 5 nhóm thành bảng <code>5 × 5</code> đã sắp thứ tự hàng và cột trung vị: toàn bộ khối vuông <b><code>3 × 3 = 9</code> ô ở góc trên-trái</b> đều nhỏ hơn hoặc bằng <code>M</code>, ép chặt <code>M ≥ 9</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Sắp xếp 5 nhóm thành bảng chuẩn hóa <code>5 × 5</code> để nhìn rõ vị trí của <code>M</code>):</b> Với bất kỳ cách chia <code>25</code> số <code>{1, 2, ..., 25}</code> nào thành 5 nhóm (mỗi nhóm 5 số):</p>
      <ul>
        <li>Trong từng nhóm, ta xếp 5 con số tăng dần từ trái sang phải (khi đó 5 số trung vị của 5 nhóm đều nằm thẳng hàng ở <b>cột thứ 3</b>).</li>
        <li>Tiếp theo, ta đổi chỗ thứ tự 5 hàng từ trên xuống dưới sao cho 5 số trung vị ở cột thứ 3 cũng xếp tăng dần: <code>m<sub>1</sub> ≤ m<sub>2</sub> ≤ m<sub>3</sub> ≤ m<sub>4</sub> ≤ m<sub>5</sub></code>. Theo định nghĩa, trung vị của 5 trung vị này chính là số đứng giữa <b><code>M = m<sub>3</sub></code></b> (nằm tại Hàng 3, Cột 3).</li>
      </ul>
      <p><b>Bước 2 (Đếm lực lượng các phần tử <code>≤ M</code> để chứng minh cận dưới <code>M ≥ 9</code>):</b> Hãy nhìn vào <code>3</code> hàng đầu tiên (Hàng 1, Hàng 2, Hàng 3) và <code>3</code> cột đầu tiên (Cột 1, Cột 2, Cột 3) của bảng:</p>
      <div class="math-block">3 nhóm đầu có trung vị m<sub>1</sub> ≤ m<sub>2</sub> ≤ m<sub>3</sub> = M &nbsp;⇒&nbsp; Có ít nhất 3 × 3 = 9 số phân biệt ≤ M &nbsp;⇒&nbsp; M ≥ 9</div>
      <p><i>Giải thích từng bước không nhảy cóc:</i> Ở Hàng 1, ba số đầu thỏa mãn <code>ô(1,1) &lt; ô(1,2) &lt; m<sub>1</sub> ≤ M</code>. Ở Hàng 2, ba số đầu thỏa mãn <code>ô(2,1) &lt; ô(2,2) &lt; m<sub>2</sub> ≤ M</code>. Ở Hàng 3, ba số đầu thỏa mãn <code>ô(3,1) &lt; ô(3,2) &lt; m<sub>3</sub> = M ≤ M</code>. Vì 5 nhóm hoàn toàn rời nhau (25 con số từ <code>1</code> đến <code>25</code> mỗi số chỉ dùng đúng 1 lần), nên <code>9</code> ô ở góc trên-trái này là <b><code>9</code> số nguyên dương đôi một khác nhau</b> đều nhỏ hơn hoặc bằng <code>M</code>! Mà trong tập <code>{1, 2, ..., 25}</code>, các số <code>≤ M</code> chỉ nằm trong <code>{1, 2, ..., M}</code> (có đúng <code>M</code> số), nên bắt buộc <code>M ≥ 9</code>.</p>
      <p><b>Bước 3 (Xây dựng cấu hình chia nhóm tường minh đạt đúng dấu bằng <code>M = 9</code>):</b> Để đạt <code>M = 9</code>, ta chỉ việc dồn đúng <code>9</code> số nhỏ nhất <code>{1, 2, 3, 4, 5, 6, 7, 8, 9}</code> vào 3 vị trí đầu của 3 nhóm đầu, rồi lấp các số lớn vào 2 vị trí cuối của chúng:</p>
      <ul>
        <li>Nhóm 1: <code>{1, 2, <b>3</b>, 20, 21}</code> ⇒ trung vị <code>m<sub>1</sub> = 3</code>;</li>
        <li>Nhóm 2: <code>{4, 5, <b>6</b>, 22, 23}</code> ⇒ trung vị <code>m<sub>2</sub> = 6</code>;</li>
        <li>Nhóm 3: <code>{7, 8, <b>9</b>, 24, 25}</code> ⇒ trung vị <code>m<sub>3</sub> = 9</code>;</li>
        <li>Nhóm 4: <code>{10, 11, <b>12</b>, 13, 14}</code> ⇒ trung vị <code>m<sub>4</sub> = 12</code>;</li>
        <li>Nhóm 5: <code>{15, 16, <b>17</b>, 18, 19}</code> ⇒ trung vị <code>m<sub>5</sub> = 17</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra 5 nhóm ở Bước 3: mỗi nhóm có đúng <code>5</code> số, ghép lại đủ toàn bộ <code>25</code> số nguyên từ <code>1</code> đến <code>25</code> không lặp số nào; 5 số trung vị là <code>{3, 6, 9, 12, 17}</code> có số đứng thứ 3 đúng bằng <code>9</code>! Kết hợp cả hai chiều chứng minh, giá trị nhỏ nhất có thể của <code>M</code> là <b>9</b>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Chứng minh Phản chứng siêu gọn bằng Nguyên lý Chuồng bồ câu (Dirichlet):</b></p>
      <p><b>Bước 1 (Giả sử phản chứng <code>M ≤ 8</code>):</b> Giả sử có một cách chia nào đó cho ra trung vị của 5 trung vị là <code>M ≤ 8</code>. Vì <code>M</code> là số đứng thứ 3 trong 5 số trung vị xếp tăng dần, nên phải có ít nhất <code>3</code> nhóm có số trung vị không vượt quá <code>8</code>.</p>
      <p><b>Bước 2 (Chỉ ra mâu thuẫn đếm số lượng):</b> Trong mỗi nhóm 5 số có trung vị <code>≤ 8</code>, bản thân số trung vị (đứng thứ 3) và 2 số nhỏ hơn nó (đứng thứ 1 và thứ 2) đều là các số nguyên dương từ <code>1</code> đến <code>8</code>. Như vậy <code>3</code> nhóm rời nhau này phải chứa tổng cộng ít nhất <code>3 × 3 = 9</code> số nguyên dương khác nhau đều lấy từ tập <code>{1, 2, 3, 4, 5, 6, 7, 8}</code>. Điều này <b>vô lý tuyệt đối</b> vì từ <code>1</code> đến <code>8</code> chỉ có tất cả <code>8</code> con số (không thể lấy ra 9 số khác nhau từ 8 số!). Vậy <code>M ≥ 9</code>, kết hợp cách chia mẫu ở Cách 1 suy ra <code>M<sub>min</sub> =</code> <b>9</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Quy luật tổng quát cho bảng vuông lẻ <code>(2r + 1) × (2r + 1)</code> trong các đề AMC / AIME:</b></p>
      <p><b>Bước 1 (Thử với bài toán thu nhỏ <code>3</code> nhóm × <code>3</code> số từ <code>1..9</code>, ứng với <code>r = 1</code>):</b> Trung vị mỗi nhóm 3 số đứng ở vị trí thứ <code>2</code> (cần <code>2</code> số <code>≤</code> trung vị). Muốn trung vị của 3 trung vị nhỏ nhất, cần <code>2</code> nhóm có trung vị <code>≤ M</code>, tốn ít nhất <code>2 × 2 = 4</code> số nhỏ nhất <code>{1, 2, 3, 4}</code> ⇒ <code>M<sub>min</sub> = 4 = (1 + 1)<sup>2</sup></code> (ví dụ <code>{1, 2, 8}, {3, 4, 9}, {5, 6, 7}</code> có các trung vị <code>2, 4, 6</code> ⇒ trung vị bằng <code>4</code>).</p>
      <p><b>Bước 2 (Công thức chính phương tổng quát):</b> Khi chia các số từ <code>1</code> đến <code>(2r + 1)<sup>2</sup></code> thành <code>2r + 1</code> nhóm, mỗi nhóm <code>2r + 1</code> số, trung vị đứng ở vị trí thứ <code>r + 1</code>. Khối góc trên-trái gồm <code>(r + 1)</code> nhóm đầu × <code>(r + 1)</code> phần tử đầu luôn chứa <code>(r + 1)<sup>2</sup></code> số phân biệt <code>≤ M</code>, và cách điền dồn <code>1..(r + 1)<sup>2</sup></code> vào khối đó luôn khả thi vì phần còn lại của mỗi nhóm đầu chỉ cần <code>r</code> số lớn (tổng cần <code>r(r + 1)</code> số lớn, trong khi ngoài khối còn tới <code>(2r + 1)<sup>2</sup> − (r + 1)<sup>2</sup> = 3r<sup>2</sup> + 2r ≥ r<sup>2</sup> + r</code> số!). Thay <code>r = 2</code> (5 nhóm × 5 số) được <code>(2 + 1)<sup>2</sup> =</code> <b>9</b>.</p>
    `
  });

  upgradeExam('308-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu tổ hợp ${binom('n', 'k')} (còn viết là <code>C(n, k)</code>) là <b>số cách chọn ra một nhóm gồm <code>k</code> phần tử từ <code>n</code> phần tử</b> không phân biệt thứ tự, tính bằng công thức <code>${frac('n × (n − 1) × ··· × (n − k + 1)', '1 × 2 × ··· × k')}</code> (ví dụ chọn <code>2</code> ngôn ngữ từ <code>4</code> ngôn ngữ có <code>(4 × 3) ÷ (1 × 2) = 6</code> cách).</p>
      <p><b>Câu hỏi mở đường:</b> Đọc câu "với mọi cặp hai học sinh, mỗi bạn đều nói được ít nhất một ngôn ngữ mà bạn kia không biết" nghe rất phức tạp — nếu thử vẽ sơ đồ nối từng cặp trong <code>100</code> học sinh (<code>4950</code> cặp!) thì không thể kiểm soát nổi!</p>
      <p><b>Chìa khóa mở bài toán:</b> Vì đề cho mọi học sinh đều biết <b>cùng một số lượng <code>k</code> ngôn ngữ</b>, nên hai tập ngôn ngữ cùng kích thước <code>k</code> chỉ cần <b>khác nhau</b> (không trùng khít cả <code>k</code> ngôn ngữ) là tự động mỗi tập đều có ít nhất 1 ngôn ngữ mà tập kia không có! Bài toán rút gọn hoàn toàn về tìm <code>n</code> nhỏ nhất sao cho tồn tại <code>k</code> thỏa mãn ${binom('n', 'k')} ≥ 100!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển điều kiện giao tiếp đôi một sang đếm các tập con cùng kích thước <code>k</code>):</b> Gọi <code>n</code> là tổng số ngôn ngữ mà cả đoàn <code>100</code> học sinh biết. Khi đó vốn ngôn ngữ của mỗi học sinh là một tập con gồm đúng <code>k</code> ngôn ngữ lấy từ tập <code>n</code> ngôn ngữ (<code>1 ≤ k ≤ n</code>). Xét hai học sinh bất kỳ có hai tập ngôn ngữ <code>A</code> và <code>B</code> cùng có <code>k</code> phần tử:</p>
      <ul>
        <li>Nếu <code>A = B</code> (hai bạn biết giống hệt nhau cả <code>k</code> thứ tiếng): không ai có ngôn ngữ riêng mà người kia chưa biết ⇒ vi phạm đề bài!</li>
        <li>Ngược lại, nếu <code>A ≠ B</code>: vì cả hai tập đều có đúng <code>k</code> ngôn ngữ, tập <code>A</code> không thể nằm trọn trong tập <code>B</code> (nếu toàn bộ <code>k</code> phần tử của <code>A</code> đều thuộc <code>B</code> mà <code>B</code> cũng chỉ có <code>k</code> phần tử thì <code>A</code> trùng khít <code>B</code> mất rồi!). Vậy chỉ cần <code>100</code> học sinh sở hữu <b><code>100</code> tập con cỡ <code>k</code> đôi một khác nhau</b> là thỏa mãn điều kiện!</li>
      </ul>
      <p><b>Bước 2 (Thiết lập bất phương trình tổ hợp và so sánh đỉnh Tam giác Pascal):</b> Để chọn ra được <code>100</code> tập con cỡ <code>k</code> đôi một phân biệt từ <code>n</code> ngôn ngữ, tổng số tập con cỡ <code>k</code> có thể tạo ra phải đạt từ <code>100</code> trở lên:</p>
      <div class="math-block">${binom('n', 'k')} ≥ 100; &nbsp;&nbsp; Với n = 8: max ${binom('8', 'k')} = ${binom('8', '4')} = 70 &lt; 100; &nbsp;&nbsp; Với n = 9: ${binom('9', '4')} = 126 ≥ 100</div>
      <p><b>Bước 3 (Tính toán tường minh chứng minh <code>n ≤ 8</code> vô nghiệm và <code>n = 9</code> thỏa mãn):</b> Với mỗi số tự nhiên <code>n</code> cố định, giá trị ${binom('n', 'k')} lớn nhất luôn nằm ở chính giữa dòng thứ <code>n</code> của Tam giác Pascal (tại <code>k = n ÷ 2</code> khi <code>n</code> chẵn, hoặc <code>k = (n − 1) ÷ 2</code> khi <code>n</code> lẻ):</p>
      <ul>
        <li><b>Thử với <code>n = 8</code> (và mọi <code>n &lt; 8</code>):</b> Giá trị tổ hợp lớn nhất của <code>n = 8</code> đạt tại <code>k = 4</code> là:
          <br/><code>${binom('8', '4')} = ${frac('8 × 7 × 6 × 5', '1 × 2 × 3 × 4')} = ${frac('1680', '24')} = 70</code>.
          <br/>Vì <code>70 &lt; 100</code> (và với mọi <code>n &lt; 8</code> số tập con còn ít hơn <code>70</code>), theo Nguyên lý Dirichlet nếu tổng cộng chỉ có <code>≤ 8</code> ngôn ngữ thì trong <code>100</code> học sinh chắc chắn có ít nhất hai bạn trùng khít bộ ngôn ngữ! Vậy bắt buộc <code>n ≥ 9</code>.</li>
        <li><b>Xét tại <code>n = 9</code>:</b> Chọn <code>k = 4</code> (mỗi học sinh biết 4 ngôn ngữ), số bộ 4 ngôn ngữ khác nhau tạo được từ 9 ngôn ngữ là:
          <br/><code>${binom('9', '4')} = ${frac('9 × 8 × 7 × 6', '1 × 2 × 3 × 4')} = 9 × 2 × 7 = 126 ≥ 100</code>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Phát cho <code>100</code> học sinh <code>100</code> bộ 4 ngôn ngữ khác nhau bất kỳ trong <code>126</code> bộ trên. Kiểm tra xem tổng số ngôn ngữ mà cả đoàn 100 em biết có thực sự phủ hết cả <code>9</code> ngôn ngữ không (nhỡ có 1 ngôn ngữ thừa không ai nói thì sao?): nếu có 1 ngôn ngữ không ai nói thì cả 100 bộ đều chỉ lấy từ <code>8</code> ngôn ngữ kia, nhưng <code>8</code> ngôn ngữ chỉ tạo được tối đa <code>70 &lt; 100</code> bộ (vô lý!). Vậy cả đoàn biết đúng <code>9</code> ngôn ngữ. Giá trị nhỏ nhất của <code>n</code> là <b>9</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Mở rộng sâu sắc theo Định lý Sperner (1928) — Ngay cả khi mỗi học sinh nói số ngôn ngữ khác nhau!</b></p>
      <p><b>Bước 1 (Đặt câu hỏi phản biện):</b> Ở đề gốc AMC 10B, đề cho sẵn mỗi học sinh đều nói cùng <code>k</code> ngôn ngữ. Nhưng nếu đề bài <b>bỏ luôn chữ <code>k</code></b> — cho phép bạn A nói 2 thứ tiếng, bạn B nói 5 thứ tiếng, miễn là không có tập ngôn ngữ của bạn nào chứa trọn tập ngôn ngữ của bạn kia (trong Toán Tổ hợp gọi hệ tập con không bao hàm nhau như vậy là một <i>Phản xích / Antichain</i>) — thì liệu có giảm được tổng số ngôn ngữ xuống <code>8</code> không?</p>
      <p><b>Bước 2 (Áp dụng Định lý Sperner):</b> Định lý Sperner khẳng định rằng trong tập hợp gồm <code>n</code> phần tử, số lượng tập con nhiều nhất có thể chọn ra sao cho không tập nào chứa tập nào <b>vẫn đúng bằng hệ số nhị thức lớn nhất ở chính giữa</b> là ${binom('n', '⌊n/2⌋')}! Với <code>n = 8</code>, kỷ lục tuyệt đối vẫn chỉ là ${binom('8', '4')} = <code>70 &lt; 100</code>; chỉ khi lên tới <code>n = 9</code> mới đạt ${binom('9', '4')} = <code>126 ≥ 100</code>. Vậy dù cố định <code>k</code> hay cho số ngôn ngữ tự do, giá trị nhỏ nhất của <code>n</code> vẫn kiên cố bằng <b>9</b>.</p>
    `
  });

  upgradeExam('308-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Cần phân biệt thật rõ hai khái niệm thống kê cho danh sách gồm <b><code>6</code> con số (số lượng chẵn!)</b>: <b>Trung bình cộng</b> là lấy tổng tất cả 6 số chia cho <code>6</code>; còn <b>Số trung vị</b> của <code>6</code> số (sau khi đã xếp từ bé đến lớn <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ a<sub>3</sub> ≤ a<sub>4</sub> ≤ a<sub>5</sub> ≤ a<sub>6</sub></code>) là <b>trung bình cộng của hai con số đứng giữa thứ <code>3</code> và thứ <code>4</code></b>, tức là <code>(a<sub>3</sub> + a<sub>4</sub>) ÷ 2</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Vì chưa biết số <code>N</code> chèn thêm lớn hay nhỏ (<code>N</code> có thể là số lớn như <code>30</code>, số lọt khe giữa <code>6</code> và <code>7</code>, hay thậm chí là số âm như <code>−10</code>!), vị trí đứng thứ 3 và thứ 4 của danh sách sau khi sắp xếp lại sẽ thay đổi tùy theo độ lớn của <code>N</code>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Trong danh sách gốc <code>2, 6, 7, 7, 28</code> đã có sẵn hai số <code>7</code> đứng cạnh nhau ở giữa! Chia trục số thành đúng <b>3 miền của <code>N</code></b> quanh hai mốc <code>6</code> và <code>7</code> (<code>N ≤ 6</code>, <code>6 &lt; N &lt; 7</code>, và <code>N ≥ 7</code>) sẽ giải sạch 100% không sót nghiệm nào!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập phương trình liên hệ giữa Tổng 6 số và Hai phần tử đứng giữa):</b> Tổng của 5 số đã cho ban đầu là <code>2 + 6 + 7 + 7 + 28 = 50</code>. Khi chèn thêm số <code>N</code>, tổng của 6 số là <code>50 + N</code>, nên trung bình cộng mới bằng <code>${frac('50 + N', '6')}</code>. Gọi danh sách 6 số sau khi xếp không giảm là <code>a<sub>1</sub> ≤ a<sub>2</sub> ≤ a<sub>3</sub> ≤ a<sub>4</sub> ≤ a<sub>5</sub> ≤ a<sub>6</sub></code> thì số trung vị bằng <code>${frac('a<sub>3</sub> + a<sub>4</sub>', '2')}</code>.</p>
      <p><b>Bước 2 (Rút gọn điều kiện "Trung bình cộng gấp đôi Trung vị"):</b> Theo đề bài, ta có:</p>
      <div class="math-block">${frac('50 + N', '6')} = 2 × (${frac('a<sub>3</sub> + a<sub>4</sub>', '2')}) = a<sub>3</sub> + a<sub>4</sub> &nbsp;⇔&nbsp; 50 + N = 6(a<sub>3</sub> + a<sub>4</sub>)</div>
      <p><b>Bước 3 (Xét trọn vẹn 3 miền vị trí của <code>N</code> so với các mốc <code>6</code> và <code>7</code>):</b> Nhìn vào dãy gốc <code>2, 6, 7, 7, 28</code>, hai phần tử giữa <code>(a<sub>3</sub>, a<sub>4</sub>)</code> của dãy 6 số chỉ phụ thuộc vào việc <code>N</code> rơi vào đâu so với đoạn <code>[6, 7]</code>:</p>
      <ul>
        <li><b>Trường hợp 1 (<code>N ≤ 6</code>):</b> Khi đặt <code>N</code> vào bên trái hoặc ngay tại số <code>6</code> (dù <code>N ≤ 2</code> hay <code>2 &lt; N ≤ 6</code>), bốn số cuối của dãy 6 số luôn là <code>..., 6, 7, 7, 28</code>, tức vị trí thứ 3 là <code>a<sub>3</sub> = 6</code> và vị trí thứ 4 là <code>a<sub>4</sub> = 7</code> (trung vị bằng <code>6.5</code>). Thay <code>a<sub>3</sub> + a<sub>4</sub> = 13</code> vào phương trình Bước 2: <code>50 + N = 6 × 13 = 78 ⇒ N = 28</code>. Đối chiếu điều kiện trường hợp <code>N ≤ 6</code> thấy <code>28 &gt; 6</code> (mâu thuẫn ⇒ <b>Loại!</b>).</li>
        <li><b>Trường hợp 2 (<code>6 &lt; N &lt; 7</code>):</b> Lúc này thứ tự 6 số là <code>2, 6, N, 7, 7, 28</code> nên <code>a<sub>3</sub> = N</code> và <code>a<sub>4</sub> = 7</code>. Thay <code>a<sub>3</sub> + a<sub>4</sub> = N + 7</code> vào phương trình: <code>50 + N = 6(N + 7) = 6N + 42 ⇔ 5N = 8 ⇔ N = 1.6</code>. Đối chiếu điều kiện <code>6 &lt; N &lt; 7</code> thấy <code>1.6 &lt; 6</code> (mâu thuẫn ⇒ <b>Loại!</b>).</li>
        <li><b>Trường hợp 3 (<code>N ≥ 7</code>):</b> Khi đặt <code>N</code> từ <code>7</code> trở sang phải (dù <code>7 ≤ N ≤ 28</code> hay <code>N &gt; 28</code>), bốn số đầu của dãy 6 số luôn là <code>2, 6, 7, 7, ...</code>, nên vị trí thứ 3 và thứ 4 luôn khóa cứng là <code>a<sub>3</sub> = 7</code> và <code>a<sub>4</sub> = 7</code> (trung vị bằng <code>7</code>). Thay <code>a<sub>3</sub> + a<sub>4</sub> = 14</code> vào phương trình: <code>50 + N = 6 × 14 = 84 ⇒ N = 84 − 50 = 34</code>. Đối chiếu điều kiện <code>34 ≥ 7</code> hoàn toàn thỏa mãn ⇒ <b>NHẬN!</b></li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Chèn <code>N = 34</code> vào danh sách, dãy 6 số xếp tăng dần là <code>2, 6, 7, 7, 28, 34</code>: trung vị là <code>(7 + 7) ÷ 2 = 7</code>; tổng 6 số là <code>2 + 6 + 7 + 7 + 28 + 34 = 84</code> nên trung bình cộng là <code>84 ÷ 6 = 14</code>, đúng bằng <code>2 × 7</code>! Vậy giá trị duy nhất của <code>N</code> là <b>34</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Góc nhìn Giới hạn kẹp cực nhanh cho bài thi trắc nghiệm tốc độ AMC 8:</b></p>
      <p><b>Bước 1 (Kẹp khoảng biến thiên cực hẹp của Trung vị):</b> Dù bạn chèn bất kỳ con số thực <code>N</code> nào (từ âm vô cùng đến dương vô cùng) vào dãy 5 số <code>2, 6, 7, 7, 28</code>, cặp hai số đứng giữa thứ 3 và thứ 4 của dãy mới không bao giờ tụt xuống dưới cặp <code>(6, 7)</code> (khi <code>N</code> rất nhỏ) và cũng không bao giờ vượt quá cặp <code>(7, 7)</code> (khi <code>N</code> rất lớn)! Nghĩa là với <b>mọi số thực <code>N</code></b>, số trung vị <code>M</code> của 6 số luôn bị nhốt chặt trong đoạn cực ngắn: <code>6.5 ≤ M ≤ 7</code>!</p>
      <p><b>Bước 2 (Suy thẳng ra khoảng của <code>N</code> trong 3 giây):</b> Vì trung bình cộng bằng <code>2M</code> nên tổng 6 số <code>50 + N = 6 × (2M) = 12M</code> phải nằm trong đoạn <code>12 × 6.5 ≤ 50 + N ≤ 12 × 7 ⇔ 78 ≤ 50 + N ≤ 84 ⇔ 28 ≤ N ≤ 34</code>! Nhưng hễ <code>N ≥ 28</code> thì <code>N</code> đã chắc chắn lớn hơn <code>7</code> rồi, mà khi <code>N ≥ 7</code> thì trung vị bằng đúng <code>M = 7</code> chứ không thể nhỏ hơn <code>7</code>! Từ <code>M = 7</code> chốt ngay lập tức <code>50 + N = 12 × 7 = 84 ⇒ N =</code> <b>34</b>.</p>
    `
  });

  upgradeExam('308-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Nhắc lại: trong một nhóm gồm <code>5</code> số xếp tăng dần <code>x<sub>1</sub> &lt; x<sub>2</sub> &lt; x<sub>3</sub> &lt; x<sub>4</sub> &lt; x<sub>5</sub></code>, <b>số trung vị</b> là số đứng thứ 3 (<code>x<sub>3</sub></code>). Hãy nhìn nửa bên phải của nhóm: bản thân <code>x<sub>3</sub></code> cùng với <code>x<sub>4</sub></code> và <code>x<sub>5</sub></code> tạo thành <b><code>3</code> con số đều lớn hơn hoặc bằng trung vị <code>x<sub>3</sub></code></b>! Còn số lượng các số nguyên liên tiếp từ <code>M</code> đến <code>25</code> được tính bằng công thức <code>25 − M + 1</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Đây là bài toán đối ngẫu tìm <b>Giá trị LỚN NHẤT</b> của <code>M</code> (ngược lại với Đề 1 tìm giá trị nhỏ nhất). Nhiều bạn lấy tổng <code>25 − 9 = 16</code> do quên cộng <code>+1</code> khi đếm số phần tử từ <code>M</code> đến <code>25</code> (ví dụ từ <code>17</code> đến <code>25</code> có <code>25 − 17 + 1 = 9</code> số chứ không phải <code>8</code> số!).</p>
      <p><b>Chìa khóa mở bài toán:</b> Cần ít nhất <code>3</code> nhóm có trung vị <code>≥ M</code>, mỗi nhóm cần <code>3</code> số <code>≥ M</code> ⇒ tổng cộng cần <code>9</code> số nguyên khác nhau <code>≥ M</code> trong <code>{1..25}</code>, dẫn tới <code>25 − M + 1 ≥ 9 ⇔ M ≤ 17</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm số lượng phần tử lớn hơn hoặc bằng <code>M</code> cần phải có):</b> Gọi 5 số trung vị của 5 nhóm sau khi xếp theo thứ tự tăng dần là <code>m<sub>1</sub> ≤ m<sub>2</sub> ≤ m<sub>3</sub> ≤ m<sub>4</sub> ≤ m<sub>5</sub></code>. Theo đề bài, trung vị của 5 số trung vị này là <code>M = m<sub>3</sub></code>:</p>
      <ul>
        <li>Xét <b>ba nhóm cuối cùng</b> (ứng với ba trung vị <code>m<sub>3</sub>, m<sub>4</sub>, m<sub>5</sub></code>): vì <code>M = m<sub>3</sub> ≤ m<sub>4</sub> ≤ m<sub>5</sub></code> nên cả ba nhóm này đều có số trung vị <b>lớn hơn hoặc bằng <code>M</code></b>.</li>
        <li>Trong mỗi nhóm 5 số có trung vị <code>≥ M</code>, khi xếp 5 số tăng dần thì số đứng thứ 3 (trung vị), số đứng thứ 4 và số đứng thứ 5 đều lớn hơn hoặc bằng trung vị, nên cả <b><code>3</code> số này đều <code>≥ M</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập bất phương trình chặn trên cho <code>M</code>):</b> Vì 5 nhóm hoàn toàn rời nhau, trong tập <code>{1, 2, ..., 25}</code> bắt buộc phải tồn tại ít nhất <code>3 × 3 = 9</code> số nguyên khác nhau đều lớn hơn hoặc bằng <code>M</code>. Mà trong tập <code>{1, 2, ..., 25}</code> chỉ có các số <code>M, M + 1, ..., 25</code> là <code>≥ M</code> (gồm tất cả <code>25 − M + 1</code> số):</p>
      <div class="math-block">25 − M + 1 ≥ 3 × 3 = 9 &nbsp;⇔&nbsp; 26 − M ≥ 9 &nbsp;⇔&nbsp; M ≤ 26 − 9 = 17</div>
      <p><b>Bước 3 (Xây dựng cấu hình chia 5 nhóm cụ thể đạt đúng giá trị cực đại <code>M = 17</code>):</b> Để dấu <code>"="</code> xảy ra tại <code>M = 17</code>, ta gom trọn <code>9</code> số lớn nhất từ <code>17</code> đến <code>25</code> chia vào 3 vị trí cuối (vị trí 3, 4, 5) của 3 nhóm, còn 2 vị trí đầu của mỗi nhóm đó lấp bằng các số nhỏ <code>1..6</code>:</p>
      <ul>
        <li>Nhóm 1: <code>{7, 8, <b>9</b>, 10, 11}</code> ⇒ trung vị <code>m<sub>1</sub> = 9</code>;</li>
        <li>Nhóm 2: <code>{12, 13, <b>14</b>, 15, 16}</code> ⇒ trung vị <code>m<sub>2</sub> = 14</code>;</li>
        <li>Nhóm 3: <code>{1, 2, <b>17</b>, 18, 19}</code> ⇒ trung vị <code>m<sub>3</sub> = 17</code>;</li>
        <li>Nhóm 4: <code>{3, 4, <b>20</b>, 21, 22}</code> ⇒ trung vị <code>m<sub>4</sub> = 20</code>;</li>
        <li>Nhóm 5: <code>{5, 6, <b>23</b>, 24, 25}</code> ⇒ trung vị <code>m<sub>5</sub> = 23</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bảng phân nhóm ở Bước 3: các số từ <code>1</code> đến <code>6</code> (6 số), từ <code>7</code> đến <code>16</code> (10 số) và từ <code>17</code> đến <code>25</code> (9 số) xuất hiện đúng 1 lần mỗi số (tổng <code>6 + 10 + 9 = 25</code> số); mỗi nhóm đã xếp tăng dần và 5 trung vị thu được là <code>{9, 14, 17, 20, 23}</code> có trung vị đúng bằng <code>17</code>! Vậy giá trị lớn nhất có thể của <code>M</code> là <b>17</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Song ánh Đảo gương <code>f(x) = 26 − x</code> suy trực tiếp từ kết quả Đề 1 (<code>M<sub>min</sub> = 9</code>):</b></p>
      <p><b>Bước 1 (Thiết lập phép lật ngược thứ tự trên tập <code>{1, 2, ..., 25}</code>):</b> Với mỗi con số <code>x</code> thuộc <code>{1, 2, ..., 25}</code>, ta thay nó bằng số đối xứng qua tâm là <code>f(x) = 26 − x</code> (cụ thể <code>1 ↔ 25</code>, <code>2 ↔ 24</code>, ..., <code>9 ↔ 17</code>, ..., <code>13 ↔ 13</code>). Phép thay này biến tập <code>{1..25}</code> thành chính tập <code>{1..25}</code> nhưng <b>đảo ngược hoàn toàn thứ tự lớn bé</b>: nếu <code>a &lt; b</code> thì <code>26 − a &gt; 26 − b</code>!</p>
      <p><b>Bước 2 (Bảo toàn vị trí chính giữa):</b> Khi đảo ngược thứ tự của một dãy <code>5</code> số, con số đang đứng ở vị trí chính giữa (thứ 3 từ trái sang) vẫn nằm nguyên ở vị trí chính giữa (thứ 3 từ phải sang cũng là thứ 3 từ trái sang!). Do đó nếu một cách chia ban đầu có trung vị của 5 trung vị bằng <code>M</code>, thì sau khi thay mọi số <code>x</code> bằng <code>26 − x</code>, cách chia mới sẽ có trung vị của 5 trung vị bằng <code>26 − M</code>! Vì ở Đề 1 ta đã chứng minh giá trị nhỏ nhất là <code>M<sub>min</sub> = 9</code>, nên giá trị lớn nhất bắt buộc là <code>M<sub>max</sub> = 26 − 9 =</code> <b>17</b>.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 309 (L8 • CĐ 14): LOGIC HIỆP SĨ – KẺ NÓI DỐI & TỰ QUY CHIẾU
     ========================================================================== */

  upgradeExam('309-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ta ký hiệu <b>Hiệp sĩ là <code>T</code></b> (<i>True</i> — câu họ nói luôn đúng 100%) và <b>Kẻ nói dối là <code>F</code></b> (<i>False</i> — câu họ nói bắt buộc phải sai!). Một điểm mấu chốt về phủ định mệnh đề trong đời sống (Định luật De Morgan): câu nói <i>"Cả hai người cạnh tôi đều là Kẻ nói dối"</i> bị <b>SAI</b> không có nghĩa là cả hai người cạnh đó đều là Hiệp sĩ, mà chỉ cần <b>ít nhất 1 trong 2 người bên cạnh là Hiệp sĩ</b> là câu vơ đũa cả nắm đó đã sai rồi!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu thử mò mẫm từng cấu hình trong <code>2<sup>5</sup> = 32</code> cách gán Hiệp sĩ / Kẻ nói dối trên vòng tròn, học sinh rất dễ kết luận sót hoặc sập bẫy tưởng 3 người nói dối đứng cạnh nhau vẫn hợp lệ!</p>
      <p><b>Chìa khóa mở bài toán:</b> Dịch lời nói thành <b>2 mẫu bị cấm tuyệt đối</b> trên vòng tròn: cấm hai Hiệp sĩ đứng sát nhau (<code>T – T</code>) và cấm ba Kẻ nói dối đứng liền nhau (<code>F – F – F</code>) — phép kẹp này khóa cứng số Hiệp sĩ ở duy nhất một con số!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dịch lời tuyên bố sang 2 quy luật cấm trên vòng tròn):</b> Mọi người đều tuyên bố: <i>"Cả hai người đứng cạnh tôi đều là Kẻ nói dối (<code>F</code>)"</i>. Xét một người bất kỳ trên vòng tròn:</p>
      <ul>
        <li><b>Luật 1 — Cấm hai chữ <code>T</code> đứng cạnh nhau (<code>T – T</code>):</b> Nếu người đang nói là Hiệp sĩ (<code>T</code>), câu nói của anh ta ĐÚNG nên cả người bên trái lẫn người bên phải của anh ta đều bắt buộc là <code>F</code>. Do đó hai Hiệp sĩ không bao giờ đứng sát cạnh nhau!</li>
        <li><b>Luật 2 — Cấm ba chữ <code>F</code> đứng liên tiếp nhau (<code>F – F – F</code>):</b> Nếu người đang nói là Kẻ nói dối (<code>F</code>), câu nói của anh ta phải SAI, nghĩa là <b>không được phép</b> xảy ra chuyện cả hai hàng xóm của anh ta cùng là <code>F</code> (bởi nếu có cụm <code>F – F – F</code> thì người <code>F</code> ở giữa lại nói đúng sự thật — mâu thuẫn!). Vậy mỗi chữ <code>F</code> phải đứng cạnh ít nhất một chữ <code>T</code>.</li>
      </ul>
      <p><b>Bước 2 (Kẹp cận trên và cận dưới cho số lượng Hiệp sĩ trên vòng tròn <code>5</code> người):</b> Gọi <code>k</code> là tổng số Hiệp sĩ (<code>T</code>) trên vòng tròn 5 người:</p>
      <div class="math-block">Cấm (T – T) trên vòng 5 chỗ &nbsp;⇒&nbsp; k ≤ 2; &nbsp;&nbsp;&nbsp; Cấm (F – F – F) trên vòng 5 chỗ &nbsp;⇒&nbsp; k ≥ 2 &nbsp;⇒&nbsp; k = 2</div>
      <p><b>Bước 3 (Chứng minh chi tiết từng bất đẳng thức kẹp không bỏ bước):</b></p>
      <ul>
        <li><b>Chứng minh <code>k ≤ 2</code>:</b> Giả sử có từ <code>3</code> Hiệp sĩ trở lên (<code>k ≥ 3</code>) trên vòng tròn chỉ có <code>5</code> vị trí. Khi đó chỉ có tối đa <code>5 − 3 = 2</code> chữ <code>F</code> đóng vai trò vách ngăn, không thể nào ngăn cách nổi <code>3</code> chữ <code>T</code> trên một vòng tròn khép kín (theo Nguyên lý Dirichlet chắc chắn có ít nhất hai chữ <code>T</code> chạm sát nhau, vi phạm Luật 1!). Vậy <code>k ≤ 2</code>.</li>
        <li><b>Chứng minh <code>k ≥ 2</code>:</b> Nếu <code>k = 0</code> thì cả 5 người trên vòng tròn đều là <code>F</code> (chứa cụm <code>F – F – F</code>, vi phạm Luật 2!). Nếu <code>k = 1</code> thì ngoài 1 chữ <code>T</code> duy nhất, cả <code>4</code> người còn lại tạo thành một dãy liền mạch <code>F – F – F – F</code> (hai người ở giữa dãy 4 chữ <code>F</code> này có cả hai hàng xóm đều là <code>F</code>, vi phạm Luật 2!). Vậy bắt buộc <code>k ≥ 2</code>.</li>
      </ul>
      <p>Kết hợp <code>k ≤ 2</code> và <code>k ≥ 2</code> suy ra giá trị khả dĩ duy nhất là <code>k = 2</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Dựng vòng tròn cụ thể gồm 2 Hiệp sĩ và 3 Kẻ nói dối xếp theo thứ tự <code>(#1: T) – (#2: F) – (#3: T) – (#4: F) – (#5: F)</code> (với <code>#5</code> nối vòng lại cạnh <code>#1</code>): người <code>#1</code> kề <code>(#5=F, #2=F)</code> nói thật ✓; người <code>#3</code> kề <code>(#2=F, #4=F)</code> nói thật ✓; người <code>#2</code> kề <code>#1=T</code>, người <code>#4</code> kề <code>#3=T</code>, người <code>#5</code> kề <code>#1=T</code> nên cả ba Kẻ nói dối đều nói sai ✓! Vậy trên vòng tròn có chính xác <b>2</b> Hiệp sĩ.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Phương pháp Ghép gạch Khối <code>(TF)</code> và Khối <code>(TFF)</code> dọc theo vòng tròn:</b></p>
      <p><b>Bước 1 (Phân tích vòng tròn thành các đoạn bắt đầu bằng <code>T</code>):</b> Như đã biết vòng tròn không thể toàn chữ <code>F</code>, nên luôn tồn tại ít nhất một Hiệp sĩ <code>T</code>. Xuất phát từ một chữ <code>T</code> đi theo chiều kim đồng hồ đến trước chữ <code>T</code> kế tiếp: vì không được có hai chữ <code>T</code> liền nhau (phải có ít nhất <code>1</code> chữ <code>F</code> đi sau <code>T</code>) và không được có ba chữ <code>F</code> liền nhau (có tối đa <code>2</code> chữ <code>F</code> đi sau <code>T</code>), nên toàn bộ vòng tròn phải được lát khít bởi hai loại viên gạch: viên <b><code>TF</code></b> (dài <code>2</code> người, chứa <code>1</code> Hiệp sĩ) và viên <b><code>TFF</code></b> (dài <code>3</code> người, cũng chứa <code>1</code> Hiệp sĩ)!</p>
      <p><b>Bước 2 (Giải phương trình độ dài vòng tròn <code>5</code> người):</b> Gọi <code>a</code> là số viên gạch <code>TF</code> và <code>b</code> là số viên gạch <code>TFF</code> (<code>a, b</code> là số tự nhiên). Tổng số người trên vòng tròn là <code>2a + 3b = 5</code>. Thử trực tiếp <code>b = 0 ⇒ 2a = 5</code> (vô nghiệm nguyên); <code>b = 1 ⇒ 2a = 2 ⇒ a = 1</code> (nghiệm duy nhất!). Tổng số Hiệp sĩ bằng tổng số viên gạch là <code>a + b = 1 + 1 =</code> <b>2</b> Hiệp sĩ.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Suy luận Lần vết trực tiếp từng ghế trên vòng 5 người:</b></p>
      <p><b>Bước 1 (Chọn ghế gốc là 1 Hiệp sĩ):</b> Trước hết không thể cả 5 người cùng là Kẻ nói dối <code>F</code> (bởi nếu cả 5 đều là <code>F</code> thì ai cũng có hai hàng xóm là <code>F</code>, câu nói thành đúng!). Vậy chắc chắn có ít nhất 1 Hiệp sĩ; xoay vòng đánh số vị trí của Hiệp sĩ này là <code>#1 = T</code>.</p>
      <p><b>Bước 2 (Điền các ghế còn lại bằng suy luận bắt buộc):</b> Vì <code>#1 = T</code> nói thật rằng cả hai người cạnh mình đều là Kẻ nói dối, nên lập tức khóa cứng <code>#2 = F</code> và <code>#5 = F</code>. Bây giờ chỉ còn hai ghế đứng cạnh nhau là <code>#3</code> và <code>#4</code>: chúng không thể cùng là <code>T</code> (vì <code>T</code> đứng cạnh <code>T</code> làm lời nói của họ sai ngay); chúng cũng không thể cùng là <code>F</code> (vì khi đó <code>#2 – #3 – #4 – #5</code> toàn là <code>F</code>, làm <code>#3</code> có hai hàng xóm <code>#2, #4</code> đều là <code>F</code> nên nói thật, vô lý!). Do đó trong hai ghế <code>#3, #4</code> bắt buộc có đúng <code>1</code> chữ <code>T</code> và <code>1</code> chữ <code>F</code>. Tổng cộng vòng tròn luôn có <code>1 + 1 =</code> <b>2</b> Hiệp sĩ.</p>
    `
  });

  upgradeExam('309-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Đây là bài toán <b>Mệnh đề tự quy chiếu (Self-reference)</b> — các câu in trên thẻ tự nhận xét về số lượng câu sai của chính cả bộ <code>100</code> thẻ đó! Một quy tắc logic tự nhiên từ gốc: hai câu khẳng định kiểu <i>"Đáp số đúng bằng 10"</i> và <i>"Đáp số đúng bằng 20"</i> được gọi là <b>xung đột đôi một</b> — chúng không bao giờ có thể cùng đúng một lúc (nhưng hoàn toàn có thể cùng sai, ví dụ khi đáp số thực sự bằng <code>99</code>!).</p>
      <p><b>Câu hỏi mở đường:</b> Có tới <code>100</code> tấm thẻ cùng nói về nhau, nếu ngồi giả sử thử "Thẻ 1 đúng thì sao, Thẻ 2 đúng thì sao..." tới 100 lần sẽ rất mất thời gian; mặt khác cần cẩn thận bẫy nghịch lý "nhỡ cả 100 tấm thẻ đều sai hết thì sao?"!</p>
      <p><b>Chìa khóa mở bài toán:</b> Đặt một chữ cái duy nhất <b><code>F</code></b> là tổng số tấm thẻ in mệnh đề SAI thực sự có trên bàn. Lập tức chỉ có thẻ mang số <code>k = F</code> mới có cơ hội nói đúng!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh trên bàn có tối đa <code>1</code> tấm thẻ in mệnh đề ĐÚNG):</b> Dù nội dung các thẻ viết gì đi nữa, khi xét xong cả <code>100</code> tấm thẻ trên bàn thì tổng số lượng thẻ in mệnh đề SAI thực tế chỉ là <b>một con số tự nhiên duy nhất <code>F</code></b> (với <code>0 ≤ F ≤ 100</code>). Vì tấm thẻ số <code>k</code> khẳng định rằng <i>"Có ĐÚNG <code>k</code> tấm thẻ sai"</i> (tức khẳng định <code>F = k</code>), còn hai tấm thẻ khác nhau luôn mang hai con số khác nhau (<code>k<sub>1</sub> ≠ k<sub>2</sub></code>), nên không thể nào có hai tấm thẻ cùng nói đúng! Vậy số lượng tấm thẻ ĐÚNG trên bàn chỉ có thể là <b><code>0</code> thẻ</b> hoặc <b><code>1</code> thẻ</b>.</p>
      <p><b>Bước 2 (Thiết lập phương trình tự nhất quán giữa số thẻ ĐÚNG và số thẻ SAI):</b> Tổng số thẻ ĐÚNG cộng số thẻ SAI phải bằng đúng <code>100</code>:</p>
      <div class="math-block">Số thẻ ĐÚNG ∈ {0, 1}; &nbsp;&nbsp; Loại trường hợp 0 thẻ đúng (mâu thuẫn tại Thẻ #100) &nbsp;⇒&nbsp; Có đúng 1 thẻ ĐÚNG ⇒ F = 100 − 1 = 99</div>
      <p><b>Bước 3 (Kiểm tra loại trừ trường hợp <code>0</code> thẻ đúng và tìm con số <code>k</code> duy nhất):</b></p>
      <ul>
        <li><b>Xét khả năng có <code>0</code> tấm thẻ ĐÚNG:</b> Nếu không có thẻ nào đúng thì tất cả <code>100</code> tấm thẻ trên bàn đều là mệnh đề SAI, nghĩa là thực tế có <code>F = 100</code> tấm thẻ sai. Thế nhưng khi <code>F = 100</code>, hãy đọc dòng chữ in trên <b>tấm thẻ số <code>100</code></b>: <i>"Trong 100 tấm thẻ trên bàn này, có ĐÚNG 100 tấm thẻ in mệnh đề SAI"</i> — câu này lại phản ánh đúng 100% thực tế <code>F = 100</code>, tức thẻ số <code>100</code> phải là mệnh đề ĐÚNG! Điều này mâu thuẫn trực tiếp với giả sử có <code>0</code> thẻ đúng!</li>
        <li><b>Xét khả năng có đúng <code>1</code> tấm thẻ ĐÚNG:</b> Khi có đúng <code>1</code> tấm thẻ ĐÚNG trong tổng số <code>100</code> tấm thẻ, số lượng tấm thẻ SAI thực tế trên bàn bắt buộc là <code>F = 100 − 1 = 99</code>. Khi <code>F = 99</code>, tấm thẻ duy nhất khớp với con số <code>99</code> chính là tấm thẻ mang số <code>k = 99</code>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tính tự nhất quán toàn cục khi <code>F = 99</code>: thẻ mang số <code>99</code> nói <i>"Có đúng 99 thẻ sai"</i> là ĐÚNG (<code>1</code> thẻ đúng); còn toàn bộ <code>99</code> tấm thẻ mang các số <code>1, 2, ..., 98</code> và <code>100</code> đều nói số lượng khác <code>99</code> nên cả <code>99</code> thẻ đó đều SAI — tổng số thẻ sai khớp khít bằng <code>99</code> không có bất kỳ mâu thuẫn nào! Vậy tấm thẻ duy nhất in mệnh đề ĐÚNG mang số <b>99</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Thử nghiệm trên mô hình thu nhỏ <code>3</code> thẻ &amp; So sánh sâu với biến thể "có ÍT NHẤT <code>k</code> thẻ sai":</b></p>
      <p><b>Bước 1 (Thử với <code>N = 3</code> tấm thẻ để nắm chắc trực giác):</b> Giả sử trên bàn chỉ có <code>3</code> thẻ đánh số <code>1, 2, 3</code> ghi "Có ĐÚNG <code>k</code> thẻ sai". Nếu cả 3 cùng sai (<code>F = 3</code>) thì thẻ <code>#3</code> lại đúng (mâu thuẫn). Vậy chỉ có <code>1</code> thẻ đúng và <code>3 − 1 = 2</code> thẻ sai, tức thẻ <code>#2</code> đúng (còn thẻ <code>#1</code> và <code>#3</code> sai!). Với <code>N = 100</code> thẻ, thẻ duy nhất đúng là thẻ <code>#(100 − 1) =</code> <b>99</b>.</p>
      <p><b>Bước 2 (Cảnh giác khi đề thi đổi chữ "ĐÚNG <code>k</code>" thành "ÍT NHẤT <code>k</code>"):</b> Nếu tấm thẻ <code>k</code> ghi <i>"Có ÍT NHẤT <code>k</code> tấm thẻ sai"</i>, thì các thẻ không còn xung đột đôi một nữa! Gọi <code>F</code> là số thẻ sai thực tế, khi đó mọi thẻ từ <code>k = 1</code> đến <code>k = F</code> đều nói ĐÚNG (có <code>F</code> thẻ đúng!), còn các thẻ từ <code>F + 1</code> đến <code>100</code> đều nói SAI (có <code>100 − F</code> thẻ sai). Phương trình <code>Số thẻ sai = 100 − F = F</code> sẽ cho <code>F = 50</code> (50 thẻ đầu đúng, 50 thẻ sau sai!). Phân biệt rõ hai chữ "ĐÚNG" và "ÍT NHẤT" giúp bạn làm chủ mọi đề Logic Olympic (với đề này đáp số là thẻ số <b>99</b>).</p>
    `
  });

  upgradeExam('309-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Tiếp tục ký hiệu <b>Hiệp sĩ là <code>T</code></b> (nói thật) và <b>Kẻ nói dối là <code>F</code></b> (nói sai). Đặc điểm tuyệt hay của bài xếp hàng dọc nhìn về bên trái là tính <b>xác định dây chuyền 100%</b>: hễ bạn đã biết rõ danh tính của những người đứng bên trái người thứ <code>i</code>, bạn đếm ngay được số <code>F</code> và số <code>T</code> bên trái đó — nếu thực sự <code>Số F &gt; Số T</code> thì câu nói của người thứ <code>i</code> là ĐÚNG nên người <code>i</code> bắt buộc là <code>T</code>; còn nếu <code>Số F ≤ Số T</code> thì câu nói đó SAI nên người <code>i</code> bắt buộc là <code>F</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Người đầu hàng <code>#1</code> ngồi im không nói gì nên ta không biết <code>#1</code> là Hiệp sĩ hay Kẻ nói dối! Nhiều bạn lo lắng: "Chưa biết <code>#1</code> là ai thì làm sao tính chính xác được cho cả <code>2025</code> người?".</p>
      <p><b>Chìa khóa mở bài toán:</b> Cứ thử viết 4–5 người đầu cho <b>cả hai trường hợp</b> (<code>#1 = F</code> và <code>#1 = T</code>): bạn sẽ phát hiện ngay từ sau người <code>#2</code>, cả hai trường hợp đều tự cân bằng về đúng <b><code>1</code> Hiệp sĩ + <code>1</code> Kẻ nói dối</b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử vài vị trí đầu cho cả 2 khả năng của người <code>#1</code> để phát hiện sự hội tụ):</b> Tại mỗi vị trí từ <code>#2</code> trở đi, người đó là <code>T</code> khi và chỉ khi phía bên trái họ thực sự có <code>Số F &gt; Số T</code>. Vì người <code>#1</code> không phát biểu nên ta xét đủ cả 2 trường hợp:</p>
      <ul>
        <li><b>Trường hợp 1 (Người <code>#1 = F</code>):</b>
          <br/>– Người <code>#2</code> nhìn sang trái thấy <code>(1F, 0T)</code>: mệnh đề <i>"F &gt; T"</i> là ĐÚNG ⇒ <b><code>#2 = T</code></b>. (Lúc này 2 người đầu có <b><code>1F, 1T</code></b>).
          <br/>– Người <code>#3</code> nhìn sang trái thấy <code>(1F, 1T)</code>: <code>1 &gt; 1</code> là SAI ⇒ <b><code>#3 = F</code></b>. (3 người đầu có <code>2F, 1T</code>).
          <br/>– Người <code>#4</code> nhìn sang trái thấy <code>(2F, 1T)</code>: <code>2 &gt; 1</code> là ĐÚNG ⇒ <b><code>#4 = T</code></b>. (4 người đầu có <b><code>2F, 2T</code></b>).</li>
        <li><b>Trường hợp 2 (Người <code>#1 = T</code>):</b>
          <br/>– Người <code>#2</code> nhìn sang trái thấy <code>(0F, 1T)</code>: mệnh đề <i>"F &gt; T"</i> là SAI ⇒ <b><code>#2 = F</code></b>. (Lúc này 2 người đầu cũng có đúng <b><code>1F, 1T</code></b>!).</li>
      </ul>
      <p><b>Bước 2 (Chứng minh bất biến cân bằng theo từng cặp <code>2</code> người liên tiếp):</b> Kể từ sau người <code>#2</code> trở đi, số lượng tích lũy của hai trường hợp giống hệt nhau (<code>1F</code> và <code>1T</code>) nên toàn bộ các vị trí từ <code>#3</code> đến <code>#2025</code> ở cả hai trường hợp đều diễn biến y hệt nhau theo chu kỳ cặp chẵn – lẻ:</p>
      <div class="math-block">Sau mỗi 2m người đầu tiên luôn có đúng m Hiệp sĩ + m Kẻ nói dối &nbsp;⇒&nbsp; Sau 2024 người có 1012T + 1012F, riêng #2025 = F</div>
      <p><b>Bước 3 (Giải thích chặt chẽ bước chuyển từ <code>2k</code> người lên <code>2k + 2</code> người và chốt tại <code>2025</code>):</b></p>
      <ul>
        <li>Khi <code>2k</code> người đầu tiên (<code>k ≥ 1</code>) đang có số lượng cân bằng <code>k</code> Kẻ nói dối và <code>k</code> Hiệp sĩ: người lẻ tiếp theo <code>#(2k + 1)</code> nhìn sang trái thấy <code>k</code> không lớn hơn <code>k</code> (câu nói SAI) nên bắt buộc <b><code>#(2k + 1) = F</code></b>.</li>
        <li>Ngay lập tức, bên trái của người chẵn kế tiếp <code>#(2k + 2)</code> có <code>(k + 1)</code> Kẻ nói dối nhiều hơn hẳn <code>k</code> Hiệp sĩ (câu nói ĐÚNG), nên bắt buộc <b><code>#(2k + 2) = T</code></b> — đưa tổng số trong <code>2k + 2</code> người đầu về lại cân bằng <code>(k + 1)F</code> và <code>(k + 1)T</code>!</li>
        <li>Thay <code>2k = 2024</code> (tức <code>k = 1012</code>): trong <code>2024</code> người đầu tiên có đúng <code>1012</code> Hiệp sĩ và <code>1012</code> Kẻ nói dối. Đến người cuối hàng <code>#2025</code> nhìn sang trái thấy <code>1012F = 1012T</code> (mệnh đề <i>"F &gt; T"</i> bị SAI), nên người cuối hàng <code>#2025</code> bắt buộc là Kẻ nói dối (<code>F</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên hàng nhỏ lẻ <code>5</code> người (<code>5 = 2 × 2 + 1</code>): dãy 1 là <code>F, T, F, T, F</code> (có <code>2</code> chữ <code>T</code>) và dãy 2 là <code>T, F, F, T, F</code> (cũng có đúng <code>2</code> chữ <code>T</code>!). Hoàn toàn tương tự cho hàng <code>2025 = 2 × 1012 + 1</code> đại biểu, cả hai trường hợp đều cho kết quả bất biến là <b>1012</b> Hiệp sĩ.</p>
    `,
    secondWayHtml: `
      <p><b>Góc nhìn Bộ điều nhiệt tự cân bằng (Self-Balancing Feedback) trong Khoa học Máy tính:</b></p>
      <p><b>Bước 1 (Hiểu quy luật qua hiệu số <code>D = Số F − Số T</code>):</b> Hãy theo dõi hiệu số <code>D = (Số Kẻ nói dối) − (Số Hiệp sĩ)</code> tính từ đầu hàng đến vị trí hiện tại. Người tiếp theo phát biểu câu <i>"D &gt; 0"</i> (tức <code>D ≥ 1</code>):</p>
      <ul>
        <li>Hễ <code>D ≤ 0</code>: câu nói SAI ⇒ người tiếp theo là <code>F</code> ⇒ làm <code>D</code> <b>tăng thêm <code>+1</code></b>!</li>
        <li>Hễ <code>D ≥ 1</code>: câu nói ĐÚNG ⇒ người tiếp theo là <code>T</code> ⇒ làm <code>D</code> <b>giảm đi <code>−1</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Theo dõi quỹ đạo của hiệu số <code>D</code> tới người thứ <code>2025</code>):</b></p>
      <ul>
        <li>Nếu <code>#1 = F</code> thì <code>D<sub>1</sub> = +1</code>, sau đó dao động mãi mãi <code>+1 → 0 → +1 → 0 → ···</code>; ở mọi vị trí lẻ như <code>2025</code> ta có <code>D<sub>2025</sub> = +1</code>.</li>
        <li>Nếu <code>#1 = T</code> thì <code>D<sub>1</sub> = −1 → D<sub>2</sub> = 0 → D<sub>3</sub> = +1 → D<sub>4</sub> = 0 → ···</code>; ở mọi vị trí lẻ từ <code>3</code> trở đi (như <code>2025</code>) ta cũng có đúng <code>D<sub>2025</sub> = +1</code>!</li>
      </ul>
      <p>Như vậy cuối hàng <code>2025</code> người luôn có <code>Số F + Số T = 2025</code> và <code>Số F − Số T = 1</code>. Trừ hai phương trình cho nhau được <code>2 × (Số T) = 2024 ⇒ Số T =</code> <b>1012</b> Hiệp sĩ!</p>
    `
  });

  upgradeExam('309-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Khái niệm <b>"Ngôi sao" (Celebrity)</b> nghĩa là người nổi tiếng tới mức <i>ai trong phòng cũng biết mặt người ấy</i>, nhưng bản thân người ấy lại <i>không biết một ai khác</i>! Và trong một bài toán tìm <b>số câu hỏi ít nhất</b>, muốn chứng minh đáp số là <code>63</code> câu, ta phải làm đủ 2 việc: (1) Đưa ra cách hỏi luôn tìm đúng Ngôi sao sau <code>63</code> câu; và (2) Dùng <b>Lập luận Đối kháng (Adversary Argument)</b> chứng minh nếu chỉ hỏi <code>≤ 62</code> câu thì luôn có ít nhất 2 người chưa thể phân biệt được!</p>
      <p><b>Câu hỏi mở đường:</b> Có <code>64</code> người tạo ra tới <code>64 × 63 = 4032</code> mối quan hệ có hướng "A biết B". Nhiều bạn tưởng một câu hỏi chỉ biết được thông tin nhỏ giọt nên phải hỏi hàng trăm câu, hoặc ngược lại tưởng chia đôi chặt nhị phân chỉ mất <code>6</code> câu!</p>
      <p><b>Chìa khóa mở bài toán:</b> Kỳ tích nằm ở chỗ chỉ <b>1 câu hỏi <i>"A có biết B không?"</i> luôn loại chắc chắn được 1 ứng viên</b>: trả lời CÓ thì loại <code>A</code>, trả lời KHÔNG thì loại <code>B</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích vì sao mỗi câu hỏi luôn loại bỏ chắc chắn được <code>1</code> người khỏi diện nghi vấn):</b> Giả sử ta chọn hai người bất kỳ <code>A</code> và <code>B</code> (<code>A ≠ B</code>) rồi hỏi <code>A</code>: <i>"Bạn có biết người <code>B</code> kia không?"</i>. Vì khách mời luôn nói thật, chỉ có 2 câu trả lời có thể xảy ra:</p>
      <ul>
        <li>Nếu <code>A</code> trả lời <b>"CÓ"</b> (<code>A</code> biết <code>B</code>): Theo định nghĩa, Ngôi sao không biết bất kỳ ai, vậy <b><code>A</code> chắc chắn không phải là Ngôi sao</b> ⇒ Ta gạch tên <code>A</code>!</li>
        <li>Nếu <code>A</code> trả lời <b>"KHÔNG"</b> (<code>A</code> không biết <code>B</code>): Theo định nghĩa, tất cả mọi người khác đều phải biết Ngôi sao, vậy <b><code>B</code> chắc chắn không phải là Ngôi sao</b> ⇒ Ta gạch tên <code>B</code>!</li>
      </ul>
      <p><b>Bước 2 (Xây dựng thuật toán đấu loại trực tiếp sau đúng <code>63</code> câu hỏi — Chiều Đủ):</b> Đặt cả <code>64</code> khách mời vào danh sách ứng viên <code>C</code>:</p>
      <div class="math-block">Ban đầu |C| = 64 ứng viên; &nbsp; mỗi câu hỏi giảm |C| đi đúng 1 &nbsp;⇒&nbsp; Sau 64 − 1 = 63 câu hỏi còn duy nhất 1 người (Ngôi sao!)</div>
      <p>Thật vậy, ở mỗi lượt ta lấy 2 người còn trong danh sách <code>C</code> để hỏi và gạch tên người bị loại. Vì đề bài bảo đảm trong <code>64</code> người <b>có sẵn đúng <code>1</code> Ngôi sao</b>, mà Ngôi sao thật không biết ai (nếu bị hỏi luôn đáp KHÔNG, làm đối phương bị gạch) và ai cũng biết Ngôi sao (nếu người khác bị hỏi về Ngôi sao luôn đáp CÓ, tự người đó bị gạch), nên Ngôi sao thật không bao giờ bị gạch tên! Sau <code>63</code> câu hỏi đã gạch đủ <code>63</code> người không phải Ngôi sao, người duy nhất còn sót lại chắc chắn là Ngôi sao.</p>
      <p><b>Bước 3 (Chứng minh chặt chẽ <code>≤ 62</code> câu hỏi không bao giờ đủ — Chiều Cần bằng Đối kháng):</b> Giả sử phóng viên chỉ hỏi <code>k ≤ 62</code> câu. Hãy tưởng tượng có một "Người thiết kế tình huống" duy trì tập ứng viên tiềm năng <code>C</code> (khởi đầu <code>64</code> người) và trả lời từng câu hỏi <i>"A có biết B không?"</i> theo luật hoàn toàn hợp lý sau:</p>
      <ul>
        <li>Nếu cả <code>A</code> và <code>B</code> đều đang nằm trong <code>C</code>: cho đáp <b>CÓ</b>, rồi chỉ rút <code>A</code> ra khỏi <code>C</code> (<code>C</code> giảm <code>1</code> người).</li>
        <li>Nếu <code>A</code> thuộc <code>C</code> còn <code>B</code> đã nằm ngoài <code>C</code>: cho đáp <b>KHÔNG</b> (<code>C</code> không giảm người nào!).</li>
        <li>Nếu <code>A</code> đã nằm ngoài <code>C</code> (bất kể <code>B</code> ở đâu): cho đáp <b>CÓ</b> (<code>C</code> không giảm người nào!).</li>
      </ul>
      <p>Vì mỗi câu hỏi làm <code>C</code> giảm tối đa <code>1</code> người, sau <code>k ≤ 62</code> câu hỏi tập <code>C</code> vẫn còn ít nhất <code>64 − 62 = 2</code> người phân biệt, gọi là <code>X</code> và <code>Y</code>! Bây giờ xét cả hai bảng quan hệ hoàn chỉnh: <i>Kịch bản 1</i> (cho <code>X</code> không biết ai, mọi người khác đều biết <code>X</code>) và <i>Kịch bản 2</i> (cho <code>Y</code> không biết ai, mọi người khác đều biết <code>Y</code>). Kiểm tra lại 3 dòng luật trả lời ở trên, <b>cả hai kịch bản này đều khớp 100% với toàn bộ các câu trả lời phóng viên đã nghe</b> (vì cả <code>X</code> lẫn <code>Y</code> chưa bao giờ trả lời CÓ với ai, và chưa ai trả lời KHÔNG về <code>X</code> hay <code>Y</code>)! Vậy với <code>≤ 62</code> câu hỏi, phóng viên không thể biết <code>X</code> hay <code>Y</code> mới là Ngôi sao!</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng với phòng nhỏ <code>2</code> người <code>(X, Y)</code>: nếu hỏi <code>0</code> câu hiển nhiên không biết ai là Ngôi sao; hỏi đúng <code>2 − 1 = 1</code> câu <i>"X có biết Y không?"</i> (CÓ → Y là Ngôi sao; KHÔNG → X là Ngôi sao) xác định được ngay! Vậy với <code>64</code> khách mời, số câu hỏi ít nhất cần dùng là <b>63</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Góc nhìn Lý thuyết Đồ thị Liên thông &amp; Mở rộng phỏng vấn Khoa học Máy tính:</b></p>
      <p><b>Bước 1 (Chứng minh cận dưới bằng số thành phần liên thông của Đồ thị câu hỏi):</b> Coi <code>64</code> khách mời là <code>64</code> đỉnh đồ thị, mỗi câu hỏi <i>"A có biết B không?"</i> được biểu diễn bằng một đoạn dây nối giữa đỉnh <code>A</code> và đỉnh <code>B</code>. Nếu phóng viên chỉ hỏi <code>k ≤ 62</code> câu (tức nối tối đa <code>62</code> sợi dây giữa <code>64</code> đỉnh), đồ thị chắc chắn bị đứt thành ít nhất <code>64 − 62 = 2</code> cụm đỉnh rời nhau hoàn toàn (gọi là cụm <code>U</code> và cụm <code>V</code>, chưa hề có câu hỏi nào bắc cầu giữa một người thuộc <code>U</code> và một người thuộc <code>V</code>!). Khi đó ta hoàn toàn có thể đặt 1 Ngôi sao ở cụm <code>U</code> (và cho mọi người cụm <code>V</code> đều biết tất cả cụm <code>U</code>) hoặc ngược lại đặt Ngôi sao ở cụm <code>V</code> (cho mọi người cụm <code>U</code> biết tất cả cụm <code>V</code>) mà không làm xáo trộn bất kỳ câu trả lời nội bộ nào! Muốn đồ thị nối liền cả 64 đỉnh bắt buộc phải có ít nhất <code>64 − 1 =</code> <b>63</b> câu hỏi.</p>
      <p><b>Bước 2 (Lưu ý mở rộng cho Chuyên Tin):</b> Ở bài này đề cho sẵn <i>"khán phòng có đúng 1 Ngôi sao"</i> nên <b>63</b> câu là hoàn tất. Còn trong bài toán lập trình khi <i>chưa biết có tồn tại Ngôi sao hay không</i>, sau 63 câu tìm ra ứng viên duy nhất <code>S</code>, ta phải hỏi kiểm tra lại <code>S</code> với các đỉnh khác để xác nhận không phải phòng "0 Ngôi sao"!</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 310 (L8 • CĐ 06): GẤP GIẤY ORIGAMI & ĐA GIÁC SAO
     ========================================================================== */

  upgradeExam('310-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong hình học gấp giấy (Origami), khi ta gấp phẳng tờ giấy để điểm <code>A</code> đặt trùng khít lên điểm <code>C</code>, đường nếp gấp chính là <b>đường trung trực của đoạn thẳng <code>AC</code></b> — nghĩa là đường thẳng đi qua chính giữa (trung điểm <code>M</code>) của <code>AC</code> và <b>vuông góc</b> với <code>AC</code> tại <code>M</code>! Còn <b>hai tam giác vuông đồng dạng (<code>g.g</code>)</b> là hai tam giác vuông có chung (hoặc bằng nhau) một góc nhọn, nhờ đó tỉ số các cạnh tương ứng của chúng bằng hệt nhau!</p>
      <p><b>Câu hỏi mở đường:</b> Rất nhiều bạn nhầm lẫn tưởng nếp gấp chập đỉnh <code>A</code> lên đỉnh đối diện <code>C</code> của hình chữ nhật sẽ đi qua hai đỉnh còn lại là <code>B</code> và <code>D</code> (tức đường chéo <code>BD = 20 cm</code>)! Hãy thử gấp một tờ giấy A4 ngoài đời thực: khi gấp theo đường chéo <code>BD</code>, đỉnh <code>A</code> sẽ văng ra ngoài chứ không hề chạm vào <code>C</code> (vì <code>AB = 16 ≠ 12 = BC</code>)!</p>
      <p><b>Chìa khóa mở bài toán:</b> Nếp gấp <code>EF</code> vuông góc với <code>AC</code> tại trung điểm <code>M</code>, tạo ngay tam giác vuông <code>△AME</code> đồng dạng với tam giác vuông <code>△CBA</code> theo bộ số vàng <code>3 – 4 – 5</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính đường chéo <code>AC</code> và xác định vị trí hình học của nếp gấp):</b> Xét hình chữ nhật <code>ABCD</code> có <code>AB = 16 cm</code>, <code>BC = 12 cm</code> và góc <code>∠ABC = 90°</code>. Áp dụng Định lý Pythagore cho tam giác vuông <code>△ABC</code>:</p>
      <ul>
        <li><code>AC = √(AB<sup>2</sup> + BC<sup>2</sup>) = √(16<sup>2</sup> + 12<sup>2</sup>) = √(256 + 144) = √400 = 20 cm</code>.</li>
        <li>Gọi <code>M</code> là trung điểm của đường chéo <code>AC</code> thì <code>AM = MC = 20 ÷ 2 = 10 cm</code>. Vì phép gấp đưa điểm <code>A</code> trùng khít lên điểm <code>C</code> (đối xứng trục qua nếp gấp), nên đường thẳng nếp gấp bắt buộc phải là <b>đường trung trực của <code>AC</code></b>: đi qua <code>M</code> và vuông góc với <code>AC</code> tại <code>M</code> (<code>∠AME = ∠CMF = 90°</code>).</li>
      </ul>
      <p><b>Bước 2 (Chứng minh <code>△AME ~ △CBA</code> và lập dãy tỉ số đồng dạng):</b> Gọi <code>E</code> là giao điểm của đường trung trực này với đường thẳng chứa cạnh <code>AB</code>. Xét hai tam giác vuông <code>△AME</code> (vuông tại <code>M</code>) và <code>△CBA</code> (vuông tại <code>B</code>): cả hai cùng có chung góc nhọn tại đỉnh <code>A</code> (<code>∠MAE = ∠BAC</code>), nên <code>△AME ~ △CBA (g.g)</code>:</p>
      <div class="math-block">${frac('ME', 'BC')} = ${frac('AM', 'AB')} = ${frac('AE', 'AC')} &nbsp;⇒&nbsp; ME = ${frac('10 × 12', '16')} = 7.5 cm, &nbsp;&nbsp; AE = ${frac('10 × 20', '16')} = 12.5 cm</div>
      <p><b>Bước 3 (Kiểm tra hai đầu mút nằm trọn trên hai cạnh <code>AB, CD</code> và tính cả đoạn <code>EF</code>):</b></p>
      <ul>
        <li>Vì <code>0 &lt; AE = 12.5 cm &lt; 16 cm = AB</code>, điểm cắt <code>E</code> thực sự nằm trọn trên cạnh dài <code>AB</code> (chứ không trượt sang cạnh ngắn <code>BC</code>!).</li>
        <li>Gọi <code>F</code> là giao điểm của đường trung trực với cạnh đối diện <code>CD</code>. Vì <code>CD ∥ AB</code> nên hai góc so le trong bằng nhau <code>∠MCF = ∠MAE</code>; kết hợp <code>MC = MA = 10 cm</code> và <code>∠CMF = ∠AME = 90°</code>, ta có hai tam giác bằng nhau <code>△CMF = △AME (g.c.g)</code>.</li>
        <li>Suy ra <code>CF = AE = 12.5 cm &lt; 16 cm</code> (<code>F</code> nằm trọn trên cạnh <code>CD</code>) và nửa nếp gấp phía trên <code>MF = ME = 7.5 cm</code>. Cộng hai nửa lại: <code>EF = ME + MF = 7.5 + 7.5 = 15 cm</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng Định lý Pythagore ở góc vuông <code>B</code>: đoạn còn lại trên cạnh <code>AB</code> là <code>BE = 16 − 12.5 = 3.5 cm</code>, nên khoảng cách từ <code>E</code> tới <code>C</code> là <code>EC = √(3.5<sup>2</sup> + 12<sup>2</sup>) = √(12.25 + 144) = √156.25 = 12.5 cm = AE</code> (khớp tính chất đối xứng <code>A</code> chập vào <code>C</code>!), và trong <code>△AME</code> có <code>AM<sup>2</sup> + ME<sup>2</sup> = 10<sup>2</sup> + 7.5<sup>2</sup> = 156.25 = AE<sup>2</sup></code> (khớp 100%!). Vậy độ dài nếp gấp <code>EF</code> bằng <b>15</b> <code>cm</code>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Đặt ẩn <code>AE = x</code> dùng Định lý Pythagore &amp; Tính đường chéo Hình thoi <code>AECF</code>:</b></p>
      <p><b>Bước 1 (Tìm cạnh hình thoi bằng Pythagore):</b> Gọi nếp gấp cắt <code>AB</code> tại <code>E</code> và đặt <code>AE = x (cm)</code>, suy ra <code>BE = 16 − x</code>. Khi gấp đỉnh <code>A</code> trùng vào <code>C</code>, đoạn giấy <code>AE</code> chồng khít lên đoạn <code>CE</code> nên <code>CE = AE = x</code>. Áp dụng Định lý Pythagore cho tam giác vuông <code>△EBC</code> (vuông tại <code>B</code>, có <code>BC = 12</code>):</p>
      <p><code>(16 − x)<sup>2</sup> + 12<sup>2</sup> = x<sup>2</sup> ⇔ 256 − 32x + x<sup>2</sup> + 144 = x<sup>2</sup> ⇔ 32x = 400 ⇔ x = 12.5 cm</code>.</p>
      <p><b>Bước 2 (Tính đường chéo thứ hai <code>EF</code> của hình thoi):</b> Tương tự ở cạnh trên cũng có <code>CF = AF = 12.5 cm</code>, nên tứ giác <code>AECF</code> có 4 cạnh bằng nhau (<code>12.5 cm</code>) là một <b>hình thoi</b>! Hai đường chéo <code>AC = 20 cm</code> và <code>EF</code> của hình thoi vuông góc với nhau tại trung điểm <code>M</code> của mỗi đường (<code>AM = 10 cm</code>). Trong tam giác vuông <code>△AME</code>: <code>ME = √(12.5<sup>2</sup> − 10<sup>2</sup>) = √(156.25 − 100) = √56.25 = 7.5 cm ⇒ EF = 2 × 7.5 =</code> <b>15</b> <code>cm</code>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Phương pháp Tọa độ phẳng <code>Oxy</code> (Kiểm chứng đại số chính xác tuyệt đối):</b></p>
      <p><b>Bước 1 (Gắn hệ trục tọa độ vào góc vuông <code>A</code>):</b> Chọn gốc tọa độ tại <code>A(0, 0)</code>, tia <code>AB</code> là trục hoành <code>Ox</code> và tia <code>AD</code> là trục tung <code>Oy</code>. Khi đó bốn đỉnh hình chữ nhật có tọa độ là <code>A(0, 0)</code>, <code>B(16, 0)</code>, <code>C(16, 12)</code> và <code>D(0, 12)</code>.</p>
      <p><b>Bước 2 (Viết phương trình đường trung trực của <code>AC</code>):</b> Mọi điểm <code>(x, y)</code> nằm trên nếp gấp đều cách đều <code>A(0, 0)</code> và <code>C(16, 12)</code>, nên bình phương hai khoảng cách bằng nhau: <code>x<sup>2</sup> + y<sup>2</sup> = (x − 16)<sup>2</sup> + (y − 12)<sup>2</sup> ⇔ 32x + 24y = 256 + 144 = 400</code>. Chia cả hai vế cho <code>8</code> được phương trình nếp gấp cực gọn: <code>4x + 3y = 50</code>!</p>
      <ul>
        <li>Giao với cạnh dưới <code>AB</code> (<code>y = 0</code>): <code>4x = 50 ⇒ x = 12.5 ⇒ E(12.5, 0)</code>.</li>
        <li>Giao với cạnh trên <code>CD</code> (<code>y = 12</code>): <code>4x + 36 = 50 ⇒ 4x = 14 ⇒ x = 3.5 ⇒ F(3.5, 12)</code>.</li>
      </ul>
      <p>Độ dài đoạn thẳng <code>EF = √[(12.5 − 3.5)<sup>2</sup> + (0 − 12)<sup>2</sup>] = √(9<sup>2</sup> + 12<sup>2</sup>) = √(81 + 144) = √225 =</code> <b>15</b> <code>cm</code>.</p>
    `
  });

  upgradeExam('310-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Khi gấp góc dưới-phải <code>C</code> của tờ giấy hình vuông chạm vào điểm <code>M</code>, có <b>2 đại lượng được bảo toàn nguyên vẹn</b> từ tờ giấy thật: (1) Nếu nếp gấp cắt cạnh phải <code>DC</code> tại <code>E</code> thì đoạn <code>EC</code> gập đè lên <code>EM</code> nên <b><code>EM = EC</code></b>; và (2) Góc vuông <code>90°</code> ở mép góc <code>C</code> của tờ giấy khi di chuyển tới nằm đè lên điểm <code>M</code> vẫn là một <b>góc vuông <code>∠EMF = 90°</code></b>!</p>
      <p><b>Câu hỏi mở đường:</b> Tam giác cần tính chu vi là <code>△MAF</code> ở góc trên-trái mới chỉ biết duy nhất <code>1</code> cạnh là <code>AM = 6 cm</code>! Nếu cố đặt ẩn trực tiếp bên trái tại <code>AF</code> sẽ không lập được phương trình vì đỉnh được gấp là đỉnh <code>C</code> ở bên phải!</p>
      <p><b>Chìa khóa mở bài toán:</b> Giải tam giác vuông bên phải <code>△MDE</code> trước bằng ẩn <code>DE = x</code> để lộ ra tỉ lệ vàng <code>3 – 4 – 5</code>, rồi dùng góc vuông <code>∠EMF = 90°</code> chuyển thẳng tỉ lệ <code>3 – 4 – 5</code> đó sang <code>△FAM</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Giải tam giác vuông góc trên-phải <code>△MDE</code> bằng Định lý Pythagore):</b> Gọi <code>E</code> là giao điểm của đường nếp gấp với cạnh bên phải <code>DC</code>. Đặt độ dài <code>DE = x (cm)</code>, vì cạnh hình vuông <code>DC = 12 cm</code> nên phần dưới là <code>EC = 12 − x</code>. Khi gấp đỉnh <code>C</code> trùng lên điểm <code>M</code>, đoạn <code>EC</code> biến thành đoạn <code>EM</code> nên <code>EM = EC = 12 − x</code>. Xét tam giác <code>△MDE</code> vuông tại <code>D</code> có <code>MD = 12 ÷ 2 = 6 cm</code>:</p>
      <ul>
        <li><code>MD<sup>2</sup> + DE<sup>2</sup> = EM<sup>2</sup> ⇔ 6<sup>2</sup> + x<sup>2</sup> = (12 − x)<sup>2</sup></code></li>
        <li><code>⇔ 36 + x<sup>2</sup> = 144 − 24x + x<sup>2</sup> ⇔ 24x = 144 − 36 = 108 ⇔ x = 108 ÷ 24 = 4.5 cm</code>.</li>
      </ul>
      <p>Vậy ba cạnh của <code>△MDE</code> lần lượt là <code>DE = 4.5 cm</code>, <code>MD = 6 cm</code> và <code>EM = 12 − 4.5 = 7.5 cm</code>. Để ý tỉ số rút gọn cho <code>1.5</code> cực đẹp: <code>DE : MD : EM = 4.5 : 6 : 7.5 = 3 : 4 : 5</code>!</p>
      <p><b>Bước 2 (Chứng minh hai tam giác vuông hai bên điểm <code>M</code> đồng dạng <code>△FAM ~ △MDE</code>):</b> Góc vuông của tờ giấy tại đỉnh <code>C</code> (<code>∠ECB = 90°</code>) sau khi gập lên điểm <code>M</code> trở thành góc vuông <code>∠EMF = 90°</code>. Nhìn trên cạnh thẳng <code>AD</code> đi qua <code>M</code> (góc bẹt <code>180°</code>):</p>
      <div class="math-block">∠AMF + ∠DME = 180° − ∠EMF = 90° = ∠DEM + ∠DME &nbsp;⇒&nbsp; ∠AMF = ∠DEM &nbsp;⇒&nbsp; △FAM ~ △MDE (g.g)</div>
      <p><b>Bước 3 (Tính hai cạnh còn lại <code>AF, MF</code> và chu vi của <code>△MAF</code>):</b> Vì <code>△FAM</code> (vuông tại <code>A</code>) đồng dạng với <code>△MDE</code> (vuông tại <code>D</code>) có tỉ lệ 3 cạnh là <code>3 : 4 : 5</code>, nên các cạnh tương ứng lập thành dãy tỉ số bằng nhau:</p>
      <ul>
        <li><code>${frac('AM', 'DE')} = ${frac('AF', 'MD')} = ${frac('MF', 'EM')}</code>, tức là <code>AM : AF : MF = 4.5 : 6 : 7.5 = 3 : 4 : 5</code>!</li>
        <li>Vì cạnh đã biết <code>AM = 6 cm</code> ứng với <code>3</code> phần (mỗi phần dài <code>6 ÷ 3 = 2 cm</code>), ta nhân ngay được:
          <br/>– Cạnh góc vuông thứ hai: <code>AF = 4 × 2 = 8 cm</code> (thỏa mãn <code>0 &lt; 8 &lt; 12</code> nên <code>F</code> thực sự nằm trên cạnh trái <code>AB</code>!).
          <br/>– Cạnh huyền: <code>MF = 5 × 2 = 10 cm</code> (thỏa mãn <code>10 &lt; 12 = CB</code> nên mép giấy dưới dài <code>12 cm</code> đủ dài vắt vượt qua cạnh <code>AB</code> tại <code>F</code>!).</li>
        <li>Chu vi của tam giác vuông <code>△MAF</code> là: <code>AM + AF + MF = 6 + 8 + 10 = 24 cm</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra Định lý Pythagore trong <code>△MAF</code>: <code>AM<sup>2</sup> + AF<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100 = 10<sup>2</sup> = MF<sup>2</sup></code> (khớp 100%!). Kết quả tổng quát <code>AF = ${frac('2', '3')} AB</code> trên hình vuông này chính là <i>Định lý Origami Haga thứ nhất</i> nổi tiếng thế giới. Vậy chu vi của <code>△MAF</code> bằng <b>24</b> <code>cm</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Giải tích Tọa độ phẳng <code>Oxy</code> độc lập 100% để kiểm chứng vị trí điểm <code>F</code>:</b></p>
      <p><b>Bước 1 (Đặt hệ trục tọa độ lên hình vuông cạnh 12):</b> Chọn <code>B(0, 0)</code> là gốc dưới-trái, <code>C(12, 0)</code> dưới-phải, <code>D(12, 12)</code> trên-phải, <code>A(0, 12)</code> trên-trái, khi đó trung điểm cạnh trên là <code>M(6, 12)</code>. Phương trình nếp gấp là đường trung trực của <code>C(12, 0)</code> và <code>M(6, 12)</code>: <code>(x − 12)<sup>2</sup> + y<sup>2</sup> = (x − 6)<sup>2</sup> + (y − 12)<sup>2</sup> ⇔ −24x + 144 = −12x + 36 − 24y + 144 ⇔ 12x − 24y + 36 = 0 ⇔ x − 2y + 3 = 0</code>. Cho <code>x = 12</code> (cạnh phải <code>DC</code>) được <code>2y = 15 ⇒ y = 7.5 ⇒ E(12, 7.5)</code>.</p>
      <p><b>Bước 2 (Tìm giao điểm <code>F</code> trên cạnh trái <code>x = 0</code>):</b> Từ <code>M(6, 12)</code> tới <code>E(12, 7.5)</code> độ dốc ngang/dọc là <code>Δx = +6</code>, <code>Δy = −4.5</code> (tỉ lệ <code>4 : −3</code>). Vì tia mép gập <code>MF</code> vuông góc với <code>ME</code> tại <code>M(6, 12)</code> nên phương trình đường thẳng <code>MF</code> là <code>4(x − 6) − 3(y − 12) = 0 ⇔ 4x − 3y + 12 = 0</code>. Thay <code>x = 0</code> (cạnh trái <code>AB</code>) được <code>−3y + 12 = 0 ⇒ y = 4 ⇒ F(0, 4)</code>! Suy ra <code>AF = 12 − 4 = 8</code>, <code>AM = 6</code>, <code>MF = √(6<sup>2</sup> + 8<sup>2</sup>) = 10</code> ⇒ Chu vi bằng <code>6 + 8 + 10 =</code> <b>24</b> <code>cm</code>.</p>
    `
  });

  upgradeExam('310-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Thất giác lồi</b> <code>A<sub>1</sub>A<sub>2</sub>...A<sub>7</sub></code> là hình 7 đỉnh khép kín không bị lõm vào trong (tổng 7 góc trong của một thất giác lồi bất kỳ luôn bằng <code>(7 − 2) × 180° = 900°</code>). Ký hiệu <b>ngôi sao <code>{7/3}</code></b> nghĩa là từ mỗi đỉnh trên vòng 7 đỉnh, ta nhảy cóc qua <code>3</code> khoảng đỉnh theo chiều kim đồng hồ để nối nét thẳng (<code>1 → 4 → 7 → 3 → 6 → 2 → 5 → 1</code>). Còn <b>Góc ngoài (góc quay đầu)</b> tại đỉnh có góc nhọn <code>α</code> chính là góc bù <code>180° − α</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Đề bài nhấn mạnh 7 đỉnh <b>không nhất thiết cách đều nhau và không nhất thiết nằm trên đường tròn</b>! Nếu bạn chỉ chứng minh bằng cung tròn nội tiếp thì chưa đủ chặt cho thất giác méo, còn nếu chia nhỏ hình ngôi sao ra hàng chục tam giác bé li ti bên trong thì cực kỳ dễ đếm nhầm!</p>
      <p><b>Chìa khóa mở bài toán:</b> Tưởng tượng một chiếc xe đồ chơi chạy dọc theo đủ 7 nét vẽ của ngôi sao: tại mỗi đỉnh nó quay đầu một góc <code>180° − α<sub>i</sub></code>, đi hết 7 nét nhảy bậc 3 nó đã xoay tròn đúng <b><code>3</code> vòng <code>360°</code></b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Liên hệ giữa góc đỉnh ngôi sao <code>α<sub>i</sub></code> và góc quay chuyển hướng của người đi dọc nét vẽ):</b> Đặt số đo của 7 góc trong tại 7 đỉnh cánh ngôi sao lần lượt là <code>α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, α<sub>4</sub>, α<sub>5</sub>, α<sub>6</sub>, α<sub>7</sub></code> (mỗi góc đều dương và nhỏ hơn <code>180°</code>). Hãy tưởng tượng một chú rùa xuất phát từ đỉnh <code>A<sub>1</sub></code> đang nhìn thẳng theo hướng tới <code>A<sub>4</sub></code>:</p>
      <ul>
        <li>Chú rùa bò thẳng tới <code>A<sub>4</sub></code>; để rẽ sang hướng mới <code>A<sub>4</sub> → A<sub>7</sub></code> tạo với đoạn vừa đi một góc trong là <code>α<sub>4</sub></code>, chú rùa phải xoay mũi theo chiều kim đồng hồ một góc ngoài bù với <code>α<sub>4</sub></code> là <b><code>180° − α<sub>4</sub></code></b>!</li>
        <li>Cứ như vậy tại từng đỉnh trong suốt chu trình <code>A<sub>1</sub> → A<sub>4</sub> → A<sub>7</sub> → A<sub>3</sub> → A<sub>6</sub> → A<sub>2</sub> → A<sub>5</sub> → A<sub>1</sub></code>, và xoay lần thứ 7 tại <code>A<sub>1</sub></code> một góc <code>180° − α<sub>1</sub></code> để mũi chú rùa chỉ lại đúng hướng xuất phát ban đầu <code>A<sub>1</sub> → A<sub>4</sub></code>.</li>
      </ul>
      <p><b>Bước 2 (Đếm tổng số vòng tròn <code>360°</code> chú rùa đã xoay và lập phương trình):</b> Vì trên biên thất giác lồi, mỗi cạnh của ngôi sao <code>{7/3}</code> luôn nhảy qua <code>3</code> khoảng đỉnh theo cùng chiều kim đồng hồ, nên sau <code>7</code> cạnh khép kín (<code>7 × 3 = 21 = 3 × 7</code> khoảng đỉnh), hướng mũi của chú rùa đã quét liên tục quanh một vòng la bàn đúng <b><code>3</code> vòng tròn đầy</b> (<code>3 × 360° = 1080°</code>):</p>
      <div class="math-block">(180° − α<sub>1</sub>) + (180° − α<sub>2</sub>) + ··· + (180° − α<sub>7</sub>) = 3 × 360° = 1080°</div>
      <p><b>Bước 3 (Biến đổi đại số rút ra tổng 7 góc đỉnh):</b> Phá ngoặc vế trái của phương trình ở Bước 2 (có tất cả <code>7</code> số hạng <code>180°</code>):</p>
      <ul>
        <li><code>7 × 180° − (α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub> + α<sub>4</sub> + α<sub>5</sub> + α<sub>6</sub> + α<sub>7</sub>) = 1080°</code></li>
        <li><code>⇔ 1260° − (α<sub>1</sub> + α<sub>2</sub> + ··· + α<sub>7</sub>) = 1080°</code></li>
        <li><code>⇔ α<sub>1</sub> + α<sub>2</sub> + ··· + α<sub>7</sub> = 1260° − 1080° = 180°</code>!</li>
      </ul>
      <p>Đáng kinh ngạc là dù kéo lệch 7 đỉnh của thất giác lồi đi đâu chăng nữa, tổng 7 góc ở 7 cánh ngôi sao vẫn bất biến tuyệt đối bằng <code>180°</code>!</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên trường hợp riêng thất giác đều nội tiếp đường tròn: đường tròn <code>360°</code> chia làm <code>7</code> cung bằng nhau (mỗi cung <code>360° ÷ 7</code>); mỗi góc đỉnh như <code>∠A<sub>5</sub>A<sub>1</sub>A<sub>4</sub></code> là góc nội tiếp chắn đúng <code>1</code> cung đơn vị <code>A<sub>4</sub>A<sub>5</sub></code> nên bằng nửa số đo cung đó là <code>180° ÷ 7</code>; nhân <code>7</code> đỉnh bằng nhau ra đúng <code>7 × (180° ÷ 7) = 180°</code> khớp 100%! Vậy đáp số luôn bằng <b>180</b> độ.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Cộng tổng góc của 7 tam giác lớn bao ngoài — Thuần Hình học Lớp 8 không dùng góc quay!</b></p>
      <p><b>Bước 1 (Xét 7 tam giác lớn tạo bởi 7 cạnh ngôi sao và các cạnh bên của thất giác lồi):</b> Hãy nối thêm 7 cạnh biên của thất giác lồi bao ngoài <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub>A<sub>5</sub>A<sub>6</sub>A<sub>7</sub></code> (nhớ công thức Lớp 8: tổng 7 góc trong của mọi thất giác lồi bằng <code>(7 − 2) × 180° = 5 × 180° = 900°</code>). Bây giờ xét <code>7</code> tam giác lớn sau đây: <code>△A<sub>1</sub>A<sub>4</sub>A<sub>5</sub></code>, <code>△A<sub>2</sub>A<sub>5</sub>A<sub>6</sub></code>, <code>△A<sub>3</sub>A<sub>6</sub>A<sub>7</sub></code>, <code>△A<sub>4</sub>A<sub>7</sub>A<sub>1</sub></code>, <code>△A<sub>5</sub>A<sub>1</sub>A<sub>2</sub></code>, <code>△A<sub>6</sub>A<sub>2</sub>A<sub>3</sub></code> và <code>△A<sub>7</sub>A<sub>3</sub>A<sub>4</sub></code>. Tổng tất cả các góc của 7 tam giác này là <code>7 × 180° = 1260°</code>.</p>
      <p><b>Bước 2 (So sánh các góc tụ lại tại mỗi đỉnh <code>A<sub>i</sub></code>):</b> Nhìn riêng tại đỉnh <code>A<sub>1</sub></code>: đỉnh <code>A<sub>1</sub></code> xuất hiện trong 3 tam giác của danh sách trên — góc thứ nhất là chính góc cánh ngôi sao <code>α<sub>1</sub> = ∠A<sub>5</sub>A<sub>1</sub>A<sub>4</sub></code> (của <code>△A<sub>1</sub>A<sub>4</sub>A<sub>5</sub></code>); còn hai góc kia là <code>∠A<sub>7</sub>A<sub>1</sub>A<sub>4</sub></code> và <code>∠A<sub>5</sub>A<sub>1</sub>A<sub>2</sub></code> phủ trùm hết toàn bộ góc lớn của thất giác tại <code>A<sub>1</sub></code> và đè chồng lên nhau đúng phần lõi <code>α<sub>1</sub></code> ở giữa (nên tổng của hai góc này bằng <code>∠Thất giác(A<sub>1</sub>) + α<sub>1</sub></code>)! Cộng trên cả 7 đỉnh: <code>1260° = ∑ α<sub>i</sub> + ∑ (∠Thất giác(A<sub>i</sub>) + α<sub>i</sub>) = 900° + 2 × ∑ α<sub>i</sub> ⇒ 2 × ∑ α<sub>i</sub> = 360° ⇒ ∑ α<sub>i</sub> =</code> <b>180</b> độ!</p>
    `
  });

  upgradeExam('310-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Tam giác tù</b> là tam giác có đúng <code>1</code> góc lớn hơn <code>90°</code> (vì tổng 3 góc bằng <code>180°</code> nên một tam giác không bao giờ có tới 2 góc tù!). Ký hiệu ${binom('n', 'k')} là số cách chọn <code>k</code> đỉnh từ <code>n</code> đỉnh. Đặc biệt, với tam giác có 3 đỉnh nằm trên đường tròn tâm <code>O</code>: một góc đỉnh <code>&gt; 90°</code> khi và chỉ khi cung tròn đối diện mà nó nhìn thấy <b>dài hơn một nửa đường tròn (<code>&gt; 180°</code>)</b> — tức cả 3 đỉnh của tam giác nằm gọn về cùng một phía của một đường kính!</p>
      <p><b>Câu hỏi mở đường:</b> Có tất cả ${binom('18', '3')} = <code>816</code> tam giác! Nếu bạn thử chọn "1 đường kính rồi đếm các tam giác nằm một bên đường kính đó, nhân cho 9 đường kính" thì một tam giác nằm rất sát mép sẽ nằm cùng phía đối với 5–6 đường kính khác nhau, dẫn tới <b>đếm trùng hàng trăm lần</b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Chống đếm trùng 100% bằng cách gọi tên <b>đỉnh đi đầu <code>X</code> theo chiều kim đồng hồ</b> của cụm 3 đỉnh: mỗi tam giác tù chỉ có duy nhất 1 đỉnh <code>X</code> như vậy!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chia đường tròn thành <code>18</code> cung đơn vị và dịch điều kiện góc tù sang độ dài cung):</b> Đa giác đều <code>18</code> đỉnh chia đường tròn tâm <code>O</code> thành <code>18</code> khoảng cung nhỏ bằng nhau (mỗi khoảng ứng với <code>360° ÷ 18 = 20°</code>; nửa đường tròn <code>180°</code> dài đúng <code>9</code> khoảng cung). Khi nối <code>3</code> đỉnh bất kỳ của đa giác, 3 đỉnh này chia vòng tròn thành 3 quãng cung nguyên dương có tổng <code>d<sub>1</sub> + d<sub>2</sub> + d<sub>3</sub> = 18</code>:</p>
      <ul>
        <li>Theo định lý góc nội tiếp (bằng một nửa số đo cung bị chắn), tam giác có một góc lớn hơn <code>90°</code> <b>khi và chỉ khi</b> có một quãng cung bị chắn lớn hơn nửa đường tròn (<code>&gt; 9</code> khoảng cung), tức dài <b>từ <code>10</code> khoảng cung trở lên (<code>≥ 10</code>)</b>!</li>
        <li>Vì tổng ba quãng cung bằng <code>18</code>, trong một tam giác tù chỉ có thể có <b>DUY NHẤT 1 quãng cung đạt <code>≥ 10</code></b> (hai quãng cung ngắn còn lại cộng với nhau chỉ bằng <code>18 − d<sub>lớn</sub> ≤ 18 − 10 = 8</code> khoảng cung!).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập tương ứng 1–1 không trùng lặp qua "Đỉnh mở đầu <code>X</code>"):</b> Đi theo chiều kim đồng hồ dọc theo quãng cung dài nhất <code>≥ 10</code> đó, gọi đỉnh nằm ngay ở điểm kết thúc của quãng cung dài nhất (bắt đầu vào cụm hai quãng cung ngắn) là <b>đỉnh mở đầu <code>X</code></b>:</p>
      <div class="math-block">Số tam giác tù = (Số cách chọn đỉnh mở đầu X) × (Số cách chọn 2 đỉnh trong 8 đỉnh kế tiếp X) = 18 × ${binom('8', '2')} = 18 × 28 = 504</div>
      <p><b>Bước 3 (Giải thích cặn kẽ vì sao quy tắc nhân trên đếm đủ và không trùng bất kỳ tam giác nào):</b></p>
      <ul>
        <li><b>Mỗi tam giác tù xác định duy nhất 1 bộ lựa chọn:</b> Vì mỗi tam giác tù chỉ có đúng 1 quãng cung dài <code>≥ 10</code>, nên điểm kết thúc theo chiều kim đồng hồ của quãng cung ấy là đỉnh <code>X</code> duy nhất! Từ <code>X</code> đi tiếp theo chiều kim đồng hồ qua hai quãng cung ngắn có tổng độ dài <code>≤ 8</code>, chắc chắn cả hai đỉnh còn lại <code>Y</code> (đỉnh góc tù ở giữa) và <code>Z</code> đều nằm trọn trong tập <b><code>8</code> đỉnh liền sau <code>X</code></b>!</li>
        <li><b>Ngược lại, mọi cách chọn đều sinh ra đúng 1 tam giác tù:</b> Có <b><code>18</code></b> cách chọn đỉnh <code>X</code>. Với mỗi <code>X</code>, chọn bất kỳ <code>2</code> đỉnh khác nhau trong <code>8</code> đỉnh kế tiếp <code>X</code> theo chiều kim đồng hồ (có <code>${binom('8', '2')} = ${frac('8 × 7', '2')} = 28</code> cách): gọi đỉnh gần <code>X</code> hơn là <code>Y</code>, đỉnh xa hơn là <code>Z</code> (cách <code>X</code> nhiều nhất <code>8</code> bước), thì quãng cung vòng tiếp từ <code>Z</code> quay về <code>X</code> tự động dài ít nhất <code>18 − 8 = 10 &gt; 9</code> khoảng cung ⇒ góc tại đỉnh giữa <code>Y</code> chắc chắn là góc tù!</li>
      </ul>
      <p>Nhân lại: <code>18 × 28 = 504</code> tam giác tù.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử kiểm chứng công thức tổng quát <code>2m × ${binom('m − 1', '2')}</code> (cho đa giác đều <code>2m</code> đỉnh) trên hình vuông <code>4</code> đỉnh (<code>m = 2</code>: cho <code>4 × 0 = 0</code> tam giác tù vì cả 4 tam giác đều vuông, đúng!) và lục giác đều <code>6</code> đỉnh (<code>m = 3</code>: cho <code>6 × ${binom('2', '2')} = 6</code> tam giác tù góc <code>120°</code>, đúng!). Với <code>18</code> đỉnh (<code>m = 9</code>), có chính xác <b>504</b> tam giác tù.</p>
    `,
    secondWayHtml: `
      <p><b>Kiểm chứng toàn diện bằng cách đếm đủ cả 3 họ: Tam giác Vuông + Tam giác Tù + Tam giác Nhọn = <code>816</code>:</b></p>
      <p><b>Bước 1 (Đếm tổng số tam giác và số Tam giác Vuông):</b> Tổng số tam giác chọn 3 đỉnh từ 18 đỉnh là ${binom('18', '3')} = <code>(18 × 17 × 16) ÷ 6 = 816</code>. Một tam giác nội tiếp đường tròn là <b>tam giác vuông</b> khi và chỉ khi cạnh huyền của nó là một <b>đường kính</b> của đường tròn! Đa giác đều <code>18</code> đỉnh có <code>18 ÷ 2 = 9</code> đường kính đối tâm. Cứ chọn <code>1</code> trong <code>9</code> đường kính (lấy được 2 đỉnh), rồi ghép với <code>1</code> trong <code>18 − 2 = 16</code> đỉnh còn lại cho góc vuông, ta có đúng <code>9 × 16 = 144</code> tam giác vuông (không trùng lặp vì mỗi tam giác vuông chỉ có 1 cạnh huyền!).</p>
      <p><b>Bước 2 (Đếm theo góc tù tại đỉnh ở giữa <code>Y</code>):</b> Thay vì chốt đỉnh đầu <code>X</code>, ta cũng có thể chốt trực tiếp <b>đỉnh mang góc tù <code>Y</code></b> (<code>18</code> cách chọn <code>Y</code>): để góc tại <code>Y</code> là góc tù, một chân phải nằm bên trái <code>Y</code> và chân kia nằm bên phải <code>Y</code> sao cho tổng hai bước lệch <code>a + b ≤ 8</code> (với <code>a ≥ 1, b ≥ 1</code>). Số cặp nguyên dương <code>(a, b)</code> có <code>a + b ≤ 8</code> là <code>7 + 6 + 5 + 4 + 3 + 2 + 1 = 28</code> cặp! Nhân <code>18</code> đỉnh <code>Y</code> cũng ra đúng <code>18 × 28 =</code> <b>504</b> tam giác tù (và còn lại <code>816 − 144 − 504 = 168</code> tam giác nhọn).</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 311 (L8 • CĐ 15): ĐỒ THỊ GIẢI ĐẤU & CÂY KHUNG TỐI ƯU
     ========================================================================== */

  upgradeExam('311-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong giải đấu <b>vòng tròn một lượt</b> (Lý thuyết Đồ thị gọi là <i>Đồ thị đầy đủ <code>K<sub>m</sub></code></i>), nếu có <code>m</code> kỳ thủ thi đấu trọn vẹn không ai bỏ cuộc, mỗi người đấu với <code>m − 1</code> người kia thì tổng số ván cờ là ${binom('m', '2')} = <code>${frac('m(m − 1)', '2')}</code> (phải chia cho <code>2</code> vì một ván giữa An và Bình được đếm cho cả An lẫn Bình!). Các con số có dạng <code>m(m − 1) ÷ 2</code> như <code>45, 55, 66, 78, 91...</code> gọi là các <i>số tam giác</i>.</p>
      <p><b>Câu hỏi mở đường:</b> Rất nhiều bạn đọc "2 kỳ thủ bỏ cuộc mỗi người đấu 3 ván" liền lấy ngay <code>83 − 3 − 3 = 77</code> ván, rồi giải <code>m(m − 1) ÷ 2 = 77</code> thấy vô nghiệm nguyên nên tưởng đề bài in nhầm số! Sai lầm nằm ở chỗ quên mất khả năng <b>hai người bỏ cuộc đã kịp đấu với nhau 1 ván</b> trước khi nghỉ!</p>
      <p><b>Chìa khóa mở bài toán:</b> Gọi <code>m</code> là số người đấu trọn vẹn: tổng số ván của nhóm <code>m</code> chỉ có thể là <code>83 − 6 = 77</code> hoặc <code>83 − 5 = 78</code>. Đúng một số trong hai số đó là dạng <code>m(m − 1) ÷ 2</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách giải đấu thành nhóm <code>m</code> kỳ thủ đấu đủ và <code>2</code> kỳ thủ rút lui <code>A, B</code>):</b> Gọi <code>m</code> là số kỳ thủ khỏe mạnh đã hoàn thành đầy đủ mọi ván đấu với nhau (khi đó tổng số kỳ thủ tham dự ban đầu cần tìm là <code>n = m + 2</code>). Riêng nội bộ <code>m</code> người khỏe mạnh này đấu đôi một với nhau đúng <code>${frac('m(m − 1)', '2')}</code> ván. Bây giờ ta đếm số ván còn lại (những ván có mặt <code>A</code> hoặc <code>B</code>):</p>
      <ul>
        <li><b>Khả năng 1 (<code>A</code> và <code>B</code> chưa đấu với nhau):</b> Cả <code>3</code> ván của <code>A</code> và <code>3</code> ván của <code>B</code> đều là các ván riêng rẽ đấu với người trong nhóm <code>m</code> ⇒ họ đóng góp thêm <code>3 + 3 = 6</code> ván.</li>
        <li><b>Khả năng 2 (<code>A</code> và <code>B</code> đã đấu với nhau <code>1</code> ván):</b> Ván <code>A</code> gặp <code>B</code> được tính là 1 ván cho <code>A</code> đồng thời là 1 ván cho <code>B</code>! Lúc đó <code>A</code> chỉ còn đấu <code>2</code> ván với nhóm <code>m</code>, và <code>B</code> cũng chỉ đấu <code>2</code> ván với nhóm <code>m</code> ⇒ tổng số ván có mặt <code>A</code> hoặc <code>B</code> là <code>1 + 2 + 2 = 5</code> ván!</li>
      </ul>
      <p><b>Bước 2 (Thiết lập phương trình nghiệm nguyên cho tổng <code>83</code> ván cờ):</b> Tùy thuộc vào hai khả năng trên, số ván nội bộ của <code>m</code> kỳ thủ khỏe mạnh phải thỏa mãn:</p>
      <div class="math-block">${frac('m(m − 1)', '2')} ∈ {83 − 6, &nbsp; 83 − 5} = {77, &nbsp; 78} &nbsp;⇔&nbsp; m(m − 1) ∈ {154, &nbsp; 156}</div>
      <p><b>Bước 3 (Giải tích hai số tự nhiên liên tiếp <code>m(m − 1)</code> và dựng cấu hình hợp lệ):</b> Ta kiểm tra các tích hai số tự nhiên liên tiếp quanh vùng <code>154..156</code>:</p>
      <ul>
        <li>Với <code>m = 12</code>: <code>12 × 11 = 132 &lt; 154</code>.</li>
        <li>Với <code>m = 13</code>: <code>13 × 12 = 156</code> (khớp chính xác với trường hợp <code>78</code> ván, còn số <code>154</code> nằm lọt thỏm giữa <code>132</code> và <code>156</code> nên hoàn toàn vô nghiệm!).</li>
        <li>Với <code>m ≥ 14</code>: <code>m(m − 1) ≥ 14 × 13 = 182 &gt; 156</code>.</li>
      </ul>
      <p>Vậy nghiệm nguyên duy nhất là <code>m = 13</code> (và hai người bỏ cuộc <code>A, B</code> đã đấu với nhau <code>1</code> ván). Suy ra tổng số kỳ thủ ban đầu là <code>n = 13 + 2 = 15</code> kỳ thủ.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra xem có thực sự xếp được lịch đấu không mâu thuẫn cho <code>15</code> người không: cho <code>13</code> người khỏe mạnh <code>P<sub>1</sub>..P<sub>13</sub></code> đấu đủ vòng tròn <code>(13 × 12) ÷ 2 = 78</code> ván; cho <code>A</code> đấu với <code>B</code> (<code>1</code> ván); cho <code>A</code> đấu với <code>P<sub>1</sub>, P<sub>2</sub></code> (<code>2</code> ván) và cho <code>B</code> đấu với <code>P<sub>3</sub>, P<sub>4</sub></code> (<code>2</code> ván). Khi đó <code>A</code> đấu đúng <code>3</code> ván, <code>B</code> đấu đúng <code>3</code> ván, các kỳ thủ khỏe đấu đủ với nhau, tổng cộng <code>78 + 1 + 2 + 2 = 83</code> ván khớp 100%! Vậy ban đầu giải có <b>15</b> kỳ thủ.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Phương pháp Kẹp bất đẳng thức gọn nhẹ không cần tách hai trường hợp riêng:</b></p>
      <p><b>Bước 1 (Đánh giá khoảng biến thiên của số ván lõi):</b> Gọi <code>m</code> là số kỳ thủ không bỏ cuộc và <code>e ∈ {0, 1}</code> là số ván diễn ra giữa hai kỳ thủ bỏ cuộc (<code>e = 0</code> nếu họ chưa gặp nhau, <code>e = 1</code> nếu họ đã gặp nhau). Số ván phụ có mặt ít nhất 1 người bỏ cuộc là <code>3 + 3 − e = 6 − e</code>. Từ phương trình <code>${frac('m(m − 1)', '2')} + (6 − e) = 83</code>, nhân hai vế với <code>2</code> ta được <code>m(m − 1) = 154 + 2e</code>.</p>
      <p><b>Bước 2 (Kẹp giữa hai bình phương / tích liên tiếp):</b> Vì <code>0 ≤ e ≤ 1</code> nên <code>154 ≤ m(m − 1) ≤ 156</code>. Do hàm <code>f(m) = m(m − 1)</code> tăng nghiêm ngặt với <code>m ≥ 1</code> mà <code>f(12) = 132 &lt; 154</code> và <code>f(14) = 182 &gt; 156</code>, nên giá trị nguyên duy nhất có thể có là <code>m = 13</code> (kiểm tra <code>f(13) = 13 × 12 = 156</code> thỏa mãn với <code>e = 1</code>!). Vậy số kỳ thủ ban đầu là <code>13 + 2 =</code> <b>15</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Định lý Tổng bậc Đồ thị (Bổ đề Bắt tay <code>∑ deg(v) = 2E</code>):</b></p>
      <p><b>Bước 1 (Giải nghĩa Bổ đề Bắt tay):</b> Coi mỗi kỳ thủ là một đỉnh và mỗi ván cờ là một đoạn nối giữa 2 đỉnh. Mỗi ván cờ làm tăng số ván đã chơi (bậc) của <code>2</code> kỳ thủ lên 1, nên tổng số ván đã chơi cộng gộp của tất cả mọi người luôn gấp đôi tổng số ván cờ của giải: <code>Tổng bậc = 2 × 83 = 166</code>.</p>
      <p><b>Bước 2 (Trừ bậc của 2 người bỏ cuộc):</b> Hai kỳ thủ bỏ cuộc mỗi người chơi đúng <code>3</code> ván (tổng bậc của họ bằng <code>3 + 3 = 6</code>), suy ra tổng số ván đã chơi của <code>m</code> kỳ thủ còn lại là <code>166 − 6 = 160</code>. Trong <code>160</code> lượt chơi này của nhóm <code>m</code>: gồm <code>m(m − 1)</code> lượt chơi nội bộ với nhau, cộng với các lượt tiếp đón 2 người bỏ cuộc (bằng <code>6</code> nếu hai người bỏ cuộc không gặp nhau, hoặc bằng <code>4</code> nếu hai người bỏ cuộc gặp nhau 1 ván). Vậy <code>m(m − 1) ∈ {160 − 6, 160 − 4} = {154, 156}</code> ⇒ <code>m = 13</code>, suy ra <code>n = 13 + 2 =</code> <b>15</b> kỳ thủ.</p>
    `
  });

  upgradeExam('311-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong giải đấu không có kết quả hòa, nếu ta bốc ra bất kỳ một nhóm gồm <b><code>3</code> vận động viên <code>{X, Y, Z}</code></b>, giữa 3 người này có đúng <code>3</code> trận đấu. Chỉ có đúng <b>2 kiểu kết cục</b> có thể xảy ra cho 3 trận đó: (1) <b>Kiểu Bắc cầu (Không luẩn quẩn)</b>: có đúng 1 người mạnh vượt trội thắng cả 2 người kia (ví dụ <code>X</code> thắng cả <code>Y</code> và <code>Z</code>, số thắng nội bộ là <code>2 – 1 – 0</code>); hoặc (2) <b>Kiểu Vòng thắng luẩn quẩn</b>: không ai thắng được cả 2 trận, mỗi người thắng đúng 1 trận và thua 1 trận (<code>1 – 1 – 1</code>, tức <code>X → Y → Z → X</code>)!</p>
      <p><b>Câu hỏi mở đường:</b> Đề bài chỉ cho danh sách số trận thắng <code>(5, 4, 4, 3, 2, 2, 1)</code> mà <b>không hề cho biết cụ thể ai thắng ai</b>! Nhiều bạn hoảng hốt ngồi tự bịa bảng kết quả 21 trận đấu rồi ngồi dò tay từng bộ ba trong <code>35</code> bộ ba — rất dễ sai sót và còn lo "nhỡ bảng kết quả khác cho đáp số khác thì sao?"!</p>
      <p><b>Chìa khóa mở bài toán:</b> Số bộ ba Bắc cầu luôn cố định tuyệt đối theo dãy điểm thắng <code>w<sub>i</sub></code> bằng công thức <code>∑ ${binom('w<sub>i</sub>', '2')}</code>! Chỉ cần lấy tổng <code>${binom('7', '3')} = 35</code> bộ ba trừ đi tổng số bộ ba Bắc cầu là ra ngay!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đếm tổng số bộ 3 vận động viên và phân hoạch thành 2 loại rời nhau):</b> Số cách chọn ra một nhóm <code>3</code> vận động viên bất kỳ từ <code>7</code> vận động viên của giải là:</p>
      <ul>
        <li><code>${binom('7', '3')} = ${frac('7 × 6 × 5', '1 × 2 × 3')} = 35</code> bộ ba.</li>
        <li>Xét một bộ ba <code>{X, Y, Z}</code> bất kỳ: tổng số trận thắng nội bộ giữa ba người đúng bằng số trận đấu giữa họ là <code>3</code> trận (mỗi người thắng tối đa <code>2</code> trận nội bộ). Số <code>3</code> chỉ tách được thành tổng 3 số tự nhiên không quá <code>2</code> theo 2 cách: hoặc <b><code>2 + 1 + 0</code></b> (<i>Bộ ba Bắc cầu</i>: có duy nhất 1 người thắng cả 2 người còn lại), hoặc <b><code>1 + 1 + 1</code></b> (<i>Vòng thắng luẩn quẩn</i>: mỗi người thắng 1 người và thua 1 người!).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức đếm chính xác mọi Bộ ba Bắc cầu từ số trận thắng <code>w<sub>i</sub></code>):</b> Trong mỗi Bộ ba Bắc cầu, có <b>duy nhất 1 vận động viên</b> đóng vai "người thắng cả 2 người kia". Vậy ta đếm xem vận động viên thứ <code>i</code> (có <code>w<sub>i</sub></code> trận thắng toàn giải) đóng vai "người thắng cả 2" trong bao nhiêu bộ ba:</p>
      <div class="math-block">Số bộ ba Bắc cầu = ${binom('5', '2')} + ${binom('4', '2')} + ${binom('4', '2')} + ${binom('3', '2')} + ${binom('2', '2')} + ${binom('2', '2')} + ${binom('1', '2')} = 10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</div>
      <p><b>Bước 3 (Giải thích chi tiết từng số hạng và lấy phần bù tìm số Vòng luẩn quẩn):</b></p>
      <ul>
        <li>Vận động viên thắng <code>w<sub>i</sub></code> trận nghĩa là anh ta đã đánh bại đúng <code>w<sub>i</sub></code> đối thủ. Cứ mỗi cách chọn ra <code>2</code> đối thủ bất kỳ từ tập <code>w<sub>i</sub></code> bại tướng đó (có <code>${binom('w<sub>i</sub>', '2')} = ${frac('w<sub>i</sub>(w<sub>i</sub> − 1)', '2')}</code> cách chọn; với người cuối chỉ thắng <code>1</code> trận thì không đủ 2 bại tướng nên có <code>0</code> cách), ghép với chính vận động viên thứ <code>i</code> sẽ tạo thành đúng <code>1</code> Bộ ba Bắc cầu mà anh ta thắng cả hai!</li>
        <li>Tính cụ thể từng người: <code>(5×4)÷2 = 10</code>; <code>(4×3)÷2 = 6</code> (hai người); <code>(3×2)÷2 = 3</code>; <code>(2×1)÷2 = 1</code> (hai người); và <code>0</code>. Tổng cộng có <code>10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</code> Bộ ba Bắc cầu (bất biến dù lịch thắng thua chi tiết ra sao!).</li>
        <li>Trừ khỏi tổng số <code>35</code> bộ ba: Số bộ ba tạo vòng thắng luẩn quẩn là <code>35 − 27 = 8</code> bộ ba.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tính hợp lệ của dữ liệu đề bài: tổng số trận thắng của 7 người là <code>5 + 4 + 4 + 3 + 2 + 2 + 1 = 21</code>, bằng đúng tổng số trận toàn giải <code>${binom('7', '2')} = (7 × 6) ÷ 2 = 21</code> ✓! Thử công thức trên trường hợp cực đoan không có vòng luẩn quẩn nào là dãy thắng bậc thang <code>(6, 5, 4, 3, 2, 1, 0)</code>: tổng Bắc cầu bằng <code>15 + 10 + 6 + 3 + 1 + 0 + 0 = 35</code> ⇒ <code>35 − 35 = 0</code> vòng (khớp 100%!). Vậy giải cầu lông trên có đúng <b>8</b> bộ ba thắng vòng tròn.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Đếm hai cách qua các góc "1 Thắng – 1 Thua" (<code>∑ w<sub>i</sub> × l<sub>i</sub></code>):</b></p>
      <p><b>Bước 1 (Đếm số góc "1 Thắng – 1 Thua" tại từng vận động viên):</b> Trong giải 7 người, mỗi người đấu <code>6</code> trận nên nếu thắng <code>w<sub>i</sub></code> trận thì thua <code>l<sub>i</sub> = 6 − w<sub>i</sub></code> trận. Mỗi lần ta chọn tại người <code>i</code> một cặp gồm (1 đối thủ bị <code>i</code> thắng, 1 đối thủ đánh bại <code>i</code>) ta được một "khớp nối trung gian" đi qua <code>i</code> (có <code>w<sub>i</sub> × (6 − w<sub>i</sub>)</code> khớp nối). Cộng cho cả 7 người với dãy thắng <code>(5, 4, 4, 3, 2, 2, 1)</code>: <code>5×1 + 4×2 + 4×2 + 3×3 + 2×4 + 2×4 + 1×5 = 5 + 8 + 8 + 9 + 8 + 8 + 5 = 51</code> khớp nối.</p>
      <p><b>Bước 2 (Đối chiếu số khớp nối đóng góp bởi từng loại bộ ba):</b> Trong một Bộ ba Bắc cầu (<code>A → B, A → C, B → C</code>) chỉ có duy nhất người đứng giữa <code>B</code> có 1 thắng + 1 thua (đóng góp <code>1</code> khớp nối). Ngược lại, trong một Vòng thắng luẩn quẩn (<code>X → Y → Z → X</code>) cả <code>3</code> người đều có 1 thắng + 1 thua (đóng góp <code>3</code> khớp nối!). Gọi <code>T</code> là số bộ ba Bắc cầu và <code>C</code> là số Vòng luẩn quẩn: ta có hệ <code>T + C = 35</code> và <code>T + 3C = 51</code>. Lấy phương trình dưới trừ phương trình trên: <code>2C = 51 − 35 = 16 ⇒ C =</code> <b>8</b> bộ ba!</p>
    `
  });

  upgradeExam('311-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Kết nối liên thông</b> nghĩa là từ bất kỳ trạm máy chủ nào cũng truyền tin được tới mọi trạm khác (đi thẳng hoặc truyền bắc cầu qua trạm trung gian). Một đồ thị nối liên thông <code>N</code> trạm mà <b>không có bất kỳ vòng khép kín (chu trình) dư thừa nào</b> được gọi là một <b>Cây khung</b> — nó luôn dùng đúng <code>N − 1</code> tuyến cáp! Và cây khung có tổng tiền lắp cáp rẻ nhất gọi là <b>Cây khung nhỏ nhất (Minimum Spanning Tree – MST)</b>.</p>
      <p><b>Câu hỏi mở đường:</b> Có <code>9</code> tuyến cáp khả thi, nếu chọn bừa 5 tuyến có thể sẽ tạo vòng tam giác ở một góc mà lại bỏ rơi cô lập góc bên kia; còn nếu thử hết ${binom('9', '5')} = <code>126</code> cách chọn 5 tuyến cáp thì quá mất công!</p>
      <p><b>Chìa khóa mở bài toán:</b> Dùng <b>Thuật toán Tham lam Kruskal</b>: xếp các tuyến cáp theo giá từ rẻ nhất đến đắt nhất, cứ nhặt tuyến rẻ nhất nối hai cụm chưa thông nhau, và <b>bỏ qua ngay</b> tuyến nào nối hai trạm đã thông nhau sẵn!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xác định số lượng tuyến cáp tối ưu cần lắp cho <code>6</code> trạm):</b> Ban đầu <code>6</code> trạm <code>A, B, C, D, E, F</code> là <code>6</code> cụm rời rạc hoàn toàn. Mỗi khi ta lắp 1 tuyến cáp có ích nối hai cụm chưa thông nhau, tổng số cụm rời rạc giảm đi đúng <code>1</code> đơn vị (còn nếu lắp cáp giữa hai trạm đã thuộc cùng một cụm thì số cụm không giảm mà chỉ tạo vòng khép kín gây lãng phí tiền, vì chi phí mọi cáp đều dương!). Vậy để gom từ <code>6</code> cụm về <code>1</code> mạng liên thông duy nhất với chi phí nhỏ nhất, mạng tối ưu bắt buộc là một Cây gồm đúng <b><code>6 − 1 = 5</code> tuyến cáp</b>.</p>
      <p><b>Bước 2 (Áp dụng Thuật toán Tham lam Kruskal duyệt các tuyến cáp theo giá tăng dần):</b> Dãy 9 tuyến cáp trong đề đã xếp sẵn theo chi phí tăng dần <code>2 ≤ 3 ≤ 3 ≤ 4 ≤ 4 ≤ 5 ≤ 6 ≤ 7 ≤ 8</code>. Ta chọn đủ 5 tuyến không tạo chu trình:</p>
      <div class="math-block">Tổng chi phí nhỏ nhất = BC(2) + AC(3) + EF(3) + DE(4) + CD(5) = 2 + 3 + 3 + 4 + 5 = 17 (triệu USD)</div>
      <p><b>Bước 3 (Theo dõi chi tiết sự hợp nhất các cụm trạm qua từng bước xét cáp):</b></p>
      <ul>
        <li><b>Xét <code>BC = 2</code> (rẻ nhất):</b> <code>B</code> và <code>C</code> chưa thông nhau ⇒ <b>CHỌN</b> (Thứ 1). Các cụm hiện tại: <code>{B, C}, {A}, {D}, {E}, {F}</code>.</li>
        <li><b>Xét <code>AC = 3</code>:</b> <code>A</code> chưa thông với cụm <code>{B, C}</code> ⇒ <b>CHỌN</b> (Thứ 2). Cụm gộp thành: <code>{A, B, C}, {D}, {E}, {F}</code>.</li>
        <li><b>Xét <code>EF = 3</code>:</b> <code>E</code> và <code>F</code> chưa thông nhau ⇒ <b>CHỌN</b> (Thứ 3). Các cụm hiện tại: <code>{A, B, C}, {E, F}, {D}</code>.</li>
        <li><b>Xét <code>AB = 4</code>:</b> Kiểm tra thấy cả <code>A</code> và <code>B</code> <b>đều đã nằm chung trong cụm <code>{A, B, C}</code></b> (đã truyền tin được cho nhau qua đường <code>A – C – B</code>)! Nối thêm <code>AB</code> sẽ khép vòng tam giác <code>ABC</code> dư thừa ⇒ <b>LOẠI BỎ!</b></li>
        <li><b>Xét <code>DE = 4</code>:</b> <code>D</code> chưa thông với cụm <code>{E, F}</code> ⇒ <b>CHỌN</b> (Thứ 4). Cụm gộp thành hai nửa: <code>{A, B, C}</code> và <code>{D, E, F}</code>.</li>
        <li><b>Xét <code>CD = 5</code>:</b> Một đầu <code>C</code> ở cụm trái <code>{A, B, C}</code>, đầu kia <code>D</code> ở cụm phải <code>{D, E, F}</code> ⇒ <b>CHỌN</b> (Thứ 5). Toàn bộ 6 trạm đã gộp thành <code>1</code> cụm liên thông duy nhất <code>{A, B, C, D, E, F}</code>, đủ 5 tuyến cáp nên kết thúc ngay!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Chứng minh sơ cấp không một cách nối liên thông nào có thể rẻ hơn <code>17</code> triệu USD: chia 6 trạm thành vách ngăn hai miền <code>S<sub>1</sub> = {A, B, C}</code> và <code>S<sub>2</sub> = {D, E, F}</code>. Muốn hai miền thông nhau, bắt buộc phải mua ít nhất <code>1</code> tuyến cáp vượt qua vách ngăn (trong đề chỉ có 3 tuyến vượt vách là <code>CD = 5, BD = 6, CE = 7</code> ⇒ tốn ít nhất <code>5</code> triệu). Ngoài tuyến đó, vẫn cần mua thêm ít nhất <code>4</code> tuyến cáp khác từ các tuyến còn lại trên toàn đồ thị, mà 4 mức giá rẻ nhất có thể trong mọi tuyến còn lại là <code>2, 3, 3, 4</code> (tổng <code>12</code> triệu) ⇒ Mọi mạng liên thông đều tốn <code>≥ 5 + 12 = 17</code> triệu! Vậy tổng chi phí nhỏ nhất bằng <b>17</b> triệu USD.</p>
    `,
    secondWayHtml: `
      <p><b>Thuật toán Tham lam Prim (Mở rộng mạng lan tỏa từ một trạm gốc duy nhất <code>A</code>):</b></p>
      <p><b>Bước 1 (Nguyên tắc của Prim):</b> Khác với Kruskal mọc nhiều cụm nhỏ rồi gộp lại, thuật toán Prim khởi đầu chỉ từ 1 trạm đã kết nối là <code>T = {A}</code>, và ở mỗi bước luôn chọn <b>tuyến cáp rẻ nhất có 1 đầu nằm trong <code>T</code> và 1 đầu nằm ngoài <code>T</code></b> để kéo thêm 1 trạm mới vào mạng:</p>
      <ul>
        <li><b>Bước 1 từ <code>{A}</code>:</b> Các cáp ra ngoài là <code>AC = 3, AB = 4</code> ⇒ Chọn rẻ nhất <b><code>AC = 3</code></b>, mạng thành <code>{A, C}</code>.</li>
        <li><b>Bước 2 từ <code>{A, C}</code>:</b> Các cáp ra ngoài là <code>CB = 2, AB = 4, CD = 5, CE = 7</code> ⇒ Chọn <b><code>BC = 2</code></b>, mạng thành <code>{A, B, C}</code>.</li>
        <li><b>Bước 3 từ <code>{A, B, C}</code>:</b> Các cáp nối sang <code>{D, E, F}</code> chỉ có <code>CD = 5, BD = 6, CE = 7</code> ⇒ Chọn <b><code>CD = 5</code></b>, mạng thành <code>{A, B, C, D}</code>.</li>
        <li><b>Bước 4 từ <code>{A, B, C, D}</code>:</b> Các cáp nối sang <code>{E, F}</code> có <code>DE = 4, CE = 7, DF = 8</code> ⇒ Chọn <b><code>DE = 4</code></b>, mạng thành <code>{A, B, C, D, E}</code>.</li>
        <li><b>Bước 5 từ <code>{A, B, C, D, E}</code>:</b> Các cáp nối sang trạm cuối <code>F</code> có <code>EF = 3, DF = 8</code> ⇒ Chọn <b><code>EF = 3</code></b>, phủ kín cả 6 trạm!</li>
      </ul>
      <p><b>Bước 2:</b> Cộng 5 tuyến cáp Prim tìm được: <code>3 + 2 + 5 + 4 + 3 =</code> <b>17</b> triệu USD (trùng khít 100% cây khung của Kruskal!).</p>
    `
  });

  upgradeExam('311-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Đồ thị mạng <b>không chứa tam giác (<code>K<sub>3</sub></code>-free)</b> nghĩa là không có bất kỳ nhóm 3 máy chủ <code>X, Y, Z</code> nào mà cả 3 đôi <code>(X,Y), (Y,Z), (Z,X)</code> đều có dây cáp nối trực tiếp. <b>Bậc của một máy chủ</b> (ký hiệu <code>deg(A)</code>) là số sợi cáp cắm trực tiếp vào máy chủ <code>A</code>. Còn <b>Đồ thị hai phía</b> là cách chia các máy chủ làm 2 phe (Phe Trái và Phe Phải), tuyệt đối không nối cùng phe mà chỉ nối khác phe!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu cứ vẽ 13 chấm tròn trên giấy rồi thử nối bừa từng sợi cáp sao cho né tam giác, chỉ tới sợi cáp thứ 25–30 là hình vẽ đã chằng chịt như mạng nhện và không sao biết được kỷ lục tối đa dừng ở đâu!</p>
      <p><b>Chìa khóa mở bài toán:</b> (1) <i>Dựng cấu hình chuẩn:</i> chia <code>13</code> máy làm hai phe cân bằng nhất <code>7</code> và <code>6</code> nối chéo hết được <code>7 × 6 = 42</code> cáp không hề có tam giác; (2) <i>Chứng minh không thể vượt 42:</i> xét máy chủ <code>A</code> có nhiều cáp nhất <code>k</code>, các hàng xóm của <code>A</code> cấm nối với nhau nên tổng số cáp bị khóa bởi <code>k(13 − k) ≤ 42</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dựng mạng thực tế lắp được <code>42</code> đường cáp mà chắc chắn không có tam giác nào):</b> Ta chia <code>13</code> máy chủ thành hai nhóm rời nhau có số lượng chênh lệch ít nhất: <b>Nhóm Trái gồm <code>7</code> máy</b> và <b>Nhóm Phải gồm <code>6</code> máy</b>. Ta lắp cáp nối mỗi máy ở Nhóm Trái với tất cả <code>6</code> máy ở Nhóm Phải, và <b>không lắp bất kỳ sợi cáp nào giữa hai máy cùng nhóm</b>:</p>
      <ul>
        <li>Tổng số đường cáp lắp được là <code>7 × 6 = 42</code> đường cáp.</li>
        <li><i>Kiểm tra an toàn (0 tam giác):</i> Xét <code>3</code> máy chủ bất kỳ trong mạng. Vì chỉ có <code>2</code> nhóm (Trái và Phải), theo Nguyên lý Dirichlet trong 3 máy luôn có ít nhất <code>2</code> máy thuộc cùng một nhóm. Mà hai máy cùng nhóm không có cáp nối trực tiếp nên 3 máy đó không bao giờ tạo thành tam giác! Điều này chứng tỏ kỷ lục tối đa <code>E<sub>max</sub> ≥ 42</code>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập bất đẳng thức chặn trên <code>E ≤ 42</code> cho MỌI mạng 13 máy không chứa tam giác):</b> Xét một mạng hợp lệ bất kỳ gồm <code>13</code> máy chủ và <code>E</code> đường cáp. Gọi <code>A</code> là máy chủ có nhiều cáp cắm vào nhất, giả sử <code>A</code> có đúng <code>k</code> đường cáp (nghĩa là <b>mọi máy chủ trong mạng đều có không quá <code>k</code> đường cáp</b>!):</p>
      <div class="math-block">E ≤ (13 − k) × k = ${frac('169 − (2k − 13)<sup>2</sup>', '4')} ≤ ${frac('169 − 1', '4')} = 42</div>
      <p><b>Bước 3 (Giải thích cặn kẽ từng bước của đánh giá ở Bước 2 — Định lý Mantel 1907):</b></p>
      <ul>
        <li>Gọi <code>N</code> là tập hợp gồm <code>k</code> máy chủ đang có cáp nối trực tiếp với <code>A</code>, và gọi <code>R</code> là tập hợp gồm <code>13 − k</code> máy chủ còn lại (tập <code>R</code> gồm chính máy <code>A</code> cùng các máy không nối với <code>A</code>).</li>
        <li><b>Tại sao trong nội bộ tập <code>N</code> không được có sợi cáp nào?</b> Bởi vì hai máy bất kỳ <code>X, Y</code> nằm trong <code>N</code> đều đã nối sẵn với <code>A</code>; nếu giữa <code>X</code> và <code>Y</code> lại có cáp nối trực tiếp nữa thì ba máy <code>A – X – Y</code> tạo ngay thành một tam giác (vi phạm giao thức)!</li>
        <li>Từ đó suy ra: <b>mọi đường cáp của toàn mạng đều phải có ít nhất 1 đầu mút nằm trong tập <code>R</code></b>! Nếu ta cộng số đầu cáp cắm vào tất cả <code>13 − k</code> máy của tập <code>R</code> lại, con số đó chắc chắn lớn hơn hoặc bằng tổng số cáp <code>E</code> của mạng (một cáp nối hai máy cùng thuộc <code>R</code> thậm chí còn được đếm 2 lần!).</li>
        <li>Vì tập <code>R</code> có <code>13 − k</code> máy và mỗi máy có tối đa <code>k</code> đường cáp, nên <code>E ≤ (13 − k) × k</code>. Nhân <code>4</code> để đưa về hằng đẳng thức: <code>4k(13 − k) = 52k − 4k<sup>2</sup> = 169 − (4k<sup>2</sup> − 52k + 169) = 169 − (2k − 13)<sup>2</sup></code>. Do <code>k</code> là số nguyên nên <code>2k − 13</code> là số nguyên lẻ (không thể bằng <code>0</code>!), suy ra bình phương của số lẻ luôn <code>(2k − 13)<sup>2</sup> ≥ 1<sup>2</sup> = 1</code>. Vậy <code>E ≤ (169 − 1) ÷ 4 = 42</code>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử công thức <code>⌊n<sup>2</sup> / 4⌋</code> trên mạng nhỏ <code>n = 3</code> máy (không tam giác tối đa <code>⌊9/4⌋ = 2</code> cáp, lắp cáp thứ 3 thành ngay tam giác!) và <code>n = 4</code> máy (chia <code>2 – 2</code> tối đa <code>⌊16/4⌋ = 4</code> cáp hình vuông, lắp cáp thứ 5 là đường chéo sinh ngay 2 tam giác!). Với <code>n = 13</code> máy chủ, kết hợp Bước 1 (<code>≥ 42</code>) và Bước 3 (<code>≤ 42</code>), số đường cáp tối đa lắp được là <b>42</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Chứng minh siêu đẹp bằng Tổng bậc trên từng sợi cáp <code>deg(u) + deg(v) ≤ 13</code>:</b></p>
      <p><b>Bước 1 (Nhận xét trên một đường cáp bất kỳ <code>u – v</code>):</b> Giả sử hai máy chủ <code>u</code> và <code>v</code> có đường cáp nối trực tiếp với nhau. Vì mạng cấm tam giác, không một máy chủ nào trong 13 máy chủ được phép nối cùng lúc với cả <code>u</code> lẫn <code>v</code>! Nghĩa là tập hàng xóm của <code>u</code> (gồm <code>deg(u)</code> máy) và tập hàng xóm của <code>v</code> (gồm <code>deg(v)</code> máy) hoàn toàn <b>không có phần tử chung nào</b>! Do cả hai tập rời nhau này đều nằm trong 13 máy chủ của mạng, tổng kích thước của chúng thỏa mãn: <code>deg(u) + deg(v) ≤ 13</code> đối với mọi sợi cáp <code>u – v</code>.</p>
      <p><b>Bước 2 (Cộng trên tất cả <code>E</code> sợi cáp và áp dụng bất đẳng thức trung bình bình phương):</b> Khi cộng <code>deg(u) + deg(v) ≤ 13</code> dọc theo tất cả <code>E</code> sợi cáp: vế phải bằng <code>13E</code>; còn ở vế trái, mỗi máy chủ <code>u</code> có bao nhiêu sợi cáp cắm vào (<code>deg(u)</code> sợi) thì chữ <code>deg(u)</code> xuất hiện đúng bấy nhiêu lần, tạo thành <code>deg(u) × deg(u) = deg(u)<sup>2</sup></code>! Vậy <code>∑ deg(u)<sup>2</sup> ≤ 13E</code>. Mặt khác theo bất đẳng thức Cauchy–Schwarz (trung bình cộng – trung bình bình phương cho 13 số có tổng bằng <code>∑ deg(u) = 2E</code>): <code>∑ deg(u)<sup>2</sup> ≥ (2E)<sup>2</sup> ÷ 13 = 4E<sup>2</sup> ÷ 13</code>. Kết hợp lại: <code>4E<sup>2</sup> ÷ 13 ≤ 13E ⇒ 4E ≤ 169 ⇒ E ≤ 42.25</code>. Vì <code>E</code> nguyên nên <code>E ≤</code> <b>42</b>.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 312 (L8 • CĐ 13): KỲ VỌNG TUYẾN TÍNH & BIẾN CHỈ THỊ
     ========================================================================== */

  upgradeExam('312-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Kỳ vọng toán học <code>E[X]</code></b> nói nôm na chính là <b>giá trị trung bình cộng</b> của <code>X</code> tính trên toàn bộ các kịch bản đồng khả năng (tức là lấy tổng số người đúng mũ của tất cả <code>10!</code> cách chia mũ cộng lại, rồi chia đều cho <code>10!</code>). Còn <b>Biến chỉ thị <code>I<sub>k</sub></code></b> chỉ là một chiếc công tắc bật/tắt gắn riêng cho bạn học sinh thứ <code>k</code>: nhận giá trị <code>1</code> nếu bạn thứ <code>k</code> nhặt đúng mũ của mình, và nhận giá trị <code>0</code> nếu nhặt sai!</p>
      <p><b>Câu hỏi mở đường:</b> Có tới <code>10! = 3,628,800</code> cách nhặt mũ! Nếu cố tính theo cách truyền thống "có bao nhiêu cách đúng 0 bạn, đúng 1 bạn, đúng 2 bạn... tới đúng 10 bạn" thì phải tính tới 11 bài toán hoán vị mất trật tự cực kỳ khổng lồ!</p>
      <p><b>Chìa khóa mở bài toán:</b> Tách <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>10</sub></code>! Nhờ quy tắc <i>"Cộng bảng theo từng hàng bằng cộng bảng theo từng cột"</i>, trung bình của tổng luôn bằng tổng các trung bình <code>E[X] = E[I<sub>1</sub>] + ··· + E[I<sub>10</sub>]</code> bất chấp các bạn có phụ thuộc nhau hay không!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chia nhỏ đại lượng phức tạp <code>X</code> thành tổng của <code>10</code> biến chỉ thị đơn giản):</b> Đánh số 10 bạn học sinh từ <code>1</code> đến <code>10</code>. Với mỗi bạn thứ <code>k</code> (<code>k = 1, 2, ..., 10</code>), ta đặt biến chỉ thị <code>I<sub>k</sub></code>:</p>
      <ul>
        <li><code>I<sub>k</sub> = 1</code> nếu học sinh thứ <code>k</code> nhặt được đúng chiếc mũ mang tên mình;</li>
        <li><code>I<sub>k</sub> = 0</code> nếu học sinh thứ <code>k</code> nhặt phải mũ của người khác.</li>
      </ul>
      <p>Khi cộng cả 10 biến này lại, mỗi bạn đúng mũ đóng góp <code>+1</code> và mỗi bạn sai mũ đóng góp <code>0</code>, nên tổng <code>I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>10</sub></code> luôn bằng chính xác tổng số học sinh nhận đúng mũ <code>X</code> trong mọi kịch bản!</p>
      <p><b>Bước 2 (Giải thích từ gốc Tính tuyến tính của Kỳ vọng &amp; Lập công thức trung tâm):</b> Hãy tưởng tượng một bảng lớn gồm <code>10!</code> hàng (mỗi hàng là 1 kịch bản nhặt mũ) và <code>10</code> cột (cột <code>k</code> ghi giá trị <code>I<sub>k</sub></code> của bạn thứ <code>k</code>). Tính <code>E[X]</code> là cộng tổng từng hàng trước rồi cộng lại chia cho <code>10!</code>; còn tính <code>E[I<sub>1</sub>] + ··· + E[I<sub>10</sub>]</code> là cộng tổng từng cột trước rồi chia cho <code>10!</code>. Vì tổng tất cả các số trong bảng dù cộng ngang hay cộng dọc đều ra cùng một kết quả (không hề cần các cột phải độc lập với nhau!), ta luôn có:</p>
      <div class="math-block">E[X] = E[I<sub>1</sub>] + E[I<sub>2</sub>] + ··· + E[I<sub>10</sub>] = 10 × ${frac('1', '10')} = 1</div>
      <p><b>Bước 3 (Tính kỳ vọng riêng lẻ <code>E[I<sub>k</sub>]</code> cho từng học sinh):</b> Hãy quên 9 bạn kia đi và chỉ quan sát duy nhất học sinh thứ <code>k</code>:</p>
      <ul>
        <li>Có <code>10</code> chiếc mũ khác nhau được phát hoàn toàn ngẫu nhiên đồng khả năng, nên chiếc mũ rơi vào tay học sinh thứ <code>k</code> có cơ hội đều như nhau là bất kỳ chiếc nào trong <code>10</code> chiếc mũ đó.</li>
        <li>Chỉ có đúng <code>1</code> chiếc mũ mang tên của chính học sinh thứ <code>k</code>, nên xác suất học sinh thứ <code>k</code> nhận đúng mũ là <code>P(I<sub>k</sub> = 1) = ${frac('1', '10')}</code> (và xác suất nhận sai là <code>P(I<sub>k</sub> = 0) = ${frac('9', '10')}</code>).</li>
        <li>Giá trị trung bình của riêng công tắc <code>I<sub>k</sub></code> là: <code>E[I<sub>k</sub>] = 1 × ${frac('1', '10')} + 0 × ${frac('9', '10')} = ${frac('1', '10')}</code>.</li>
        <li>Nhân cho <code>10</code> học sinh có vai trò hoàn toàn bình đẳng: <code>E[X] = 10 × ${frac('1', '10')} = 1</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trực tiếp với nhóm nhỏ <code>3</code> học sinh (<code>3! = 6</code> kịch bản nhặt mũ của <code>(1, 2, 3)</code>): kịch bản <code>(1,2,3)</code> có <code>3</code> người đúng; ba kịch bản <code>(1,3,2), (3,2,1), (2,1,3)</code> mỗi kịch bản có <code>1</code> người đúng; hai kịch bản <code>(2,3,1), (3,1,2)</code> có <code>0</code> người đúng ⇒ Trung bình cộng là <code>(3 + 1 + 1 + 1 + 0 + 0) ÷ 6 = 6 ÷ 6 = 1</code> khớp 100%! (Dù có 10 người hay 1000 người, số mũ đúng trung bình vẫn luôn bằng <code>1</code>!). Đáp số: <b>1</b>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Đếm Tổ hợp hai cách trực tiếp trên <code>10!</code> hoán vị (Không cần dùng ký hiệu xác suất):</b></p>
      <p><b>Bước 1 (Viết định nghĩa trung bình cộng thuần số học Lớp 8):</b> Có tất cả <code>10! = 1 × 2 × ··· × 10</code> cách phân phát 10 chiếc mũ cho 10 bạn. Giá trị trung bình cần tìm bằng phân số: <code>(Tổng tất cả các lượt "nhận đúng mũ" cộng gộp qua cả 10! cách phát) ÷ 10!</code>.</p>
      <p><b>Bước 2 (Đếm tử số theo từng bạn học sinh):</b> Trong tất cả <code>10!</code> cách phát mũ, bạn học sinh số <code>1</code> được nhận đúng mũ số <code>1</code> trong bao nhiêu cách? Khi khóa cứng mũ số <code>1</code> trao cho bạn số <code>1</code>, còn lại <code>9</code> chiếc mũ kia có thể tráo đổi tự do theo đủ <code>9!</code> cách cho 9 bạn còn lại! Vậy riêng bạn số <code>1</code> nhận đúng mũ trong đúng <code>9!</code> kịch bản. Hoàn toàn tương tự, bạn số <code>2</code> cũng nhận đúng mũ trong <code>9!</code> kịch bản, ..., bạn số <code>10</code> cũng nhận đúng mũ trong <code>9!</code> kịch bản. Tổng số lượt nhận đúng mũ của cả 10 bạn là <code>10 × 9! = 10!</code> lượt. Chia cho mẫu số <code>10!</code> ta được <code>10! ÷ 10! =</code> <b>1</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Bảng phân phối đầy đủ với <code>N = 4</code> người (<code>24</code> hoán vị) để thấy sự kỳ diệu của Kỳ vọng:</b></p>
      <p><b>Bước 1 (Liệt kê đủ 5 mức số người đúng mũ cho 4 học sinh):</b> Từ kết quả Hoán vị mất trật tự ở Chuyên đề 307 (<code>D<sub>0</sub> = 1, D<sub>1</sub> = 0, D<sub>2</sub> = 1, D<sub>3</sub> = 2, D<sub>4</sub> = 9</code>), ta đếm số kịch bản có đúng <code>m</code> người nhận đúng mũ trên tổng <code>4! = 24</code> kịch bản:</p>
      <ul>
        <li><code>m = 4</code> người đúng: có <code>1</code> cách ⇒ đóng góp <code>4 × 1 = 4</code> lượt đúng.</li>
        <li><code>m = 3</code> người đúng: có <code>0</code> cách (3 người đúng thì người thứ 4 tự đúng!) ⇒ đóng góp <code>3 × 0 = 0</code>.</li>
        <li><code>m = 2</code> người đúng: chọn 2 người đúng có ${binom('4', '2')} = <code>6</code> cách, 2 người kia đổi chéo <code>D<sub>2</sub> = 1</code> cách ⇒ <code>6</code> cách, đóng góp <code>2 × 6 = 12</code> lượt đúng.</li>
        <li><code>m = 1</code> người đúng: chọn 1 người đúng có <code>4</code> cách, 3 người kia đội sai hết có <code>D<sub>3</sub> = 2</code> cách ⇒ <code>8</code> cách, đóng góp <code>1 × 8 = 8</code> lượt đúng.</li>
        <li><code>m = 0</code> người đúng: có <code>D<sub>4</sub> = 9</code> cách ⇒ đóng góp <code>0 × 9 = 0</code> lượt đúng.</li>
      </ul>
      <p><b>Bước 2:</b> Kiểm tra tổng số cách <code>1 + 0 + 6 + 8 + 9 = 24</code>, và kỳ vọng <code>E[X] = (4 + 0 + 12 + 8 + 0) ÷ 24 = 24 ÷ 24 =</code> <b>1</b>!</p>
    `
  });

  upgradeExam('312-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Giá trị kỳ vọng <code>E[X]</code></b> là số "cặp giao lưu" trung bình trên một cách xếp hàng ngẫu nhiên của <code>10</code> bạn. Khi xếp <code>10</code> người lên một hàng ngang gồm <code>10</code> chiếc ghế đánh số <code>1, 2, ..., 10</code>, giữa họ có tất cả <b><code>10 − 1 = 9</code> khe tiếp giáp liền kề</b> là các cặp ghế sát nhau: <code>(1,2), (2,3), (3,4), ..., (9,10)</code>! Ta gắn tại mỗi khe thứ <code>i</code> một <b>biến chỉ thị <code>I<sub>i</sub></code></b> bằng <code>1</code> nếu hai ghế đó là 1 Nam + 1 Nữ, và bằng <code>0</code> nếu hai ghế đó cùng giới.</p>
      <p><b>Câu hỏi mở đường:</b> Nếu đếm trực tiếp xem trong <code>10!</code> cách xếp có bao nhiêu cách tạo ra <code>1</code> cặp giao lưu, <code>2</code> cặp, ..., <code>8</code> cặp giao lưu thì bài toán phân chia thành hàng chục trường hợp xen kẽ Nam – Nữ cực kỳ rắc rối! Nhiều bạn còn e ngại khe <code>(1,2)</code> và khe <code>(2,3)</code> dính chung ghế số <code>2</code> nên không dám cộng kỳ vọng!</p>
      <p><b>Chìa khóa mở bài toán:</b> Kỳ vọng tuyến tính <code>E[I<sub>1</sub> + ··· + I<sub>9</sub>] = E[I<sub>1</sub>] + ··· + E[I<sub>9</sub>]</code> <b>luôn đúng 100% bất chấp các khe dính nhau</b>, và cả <code>9</code> khe đều có cùng xác suất xuất hiện 1 Nam – 1 Nữ!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đặt <code>9</code> biến chỉ thị tại <code>9</code> cặp ghế đứng sát cạnh nhau):</b> Đánh số 10 vị trí đứng trên hàng ngang từ trái sang phải là <code>1, 2, ..., 10</code>. Một "cặp giao lưu" chỉ có thể hình thành tại một trong <b><code>9</code> cặp vị trí sát nhau</b> là <code>(1,2), (2,3), ..., (9,10)</code>. Với mỗi chỉ số <code>i</code> từ <code>1</code> đến <code>9</code>, xét cặp vị trí <code>(i, i + 1)</code>:</p>
      <ul>
        <li>Đặt <code>I<sub>i</sub> = 1</code> nếu hai học sinh đứng tại vị trí <code>i</code> và <code>i + 1</code> gồm một bạn Nam và một bạn Nữ;</li>
        <li>Đặt <code>I<sub>i</sub> = 0</code> nếu hai học sinh đứng tại đó cùng là Nam hoặc cùng là Nữ.</li>
      </ul>
      <p>Khi đó tổng số cặp giao lưu trên toàn hàng ngang chính là <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>9</sub></code>.</p>
      <p><b>Bước 2 (Tính xác suất tại một cặp ghế kề <code>(i, i + 1)</code> và thiết lập công thức kỳ vọng):</b> Vì cả <code>10</code> bạn (<code>6</code> Nam, <code>4</code> Nữ) được xếp ngẫu nhiên hoàn toàn bình đẳng, hai bạn rơi vào cặp ghế <code>(i, i + 1)</code> cũng giống hệt như chọn ngẫu nhiên lần lượt 2 bạn từ 10 bạn vào hai chiếc ghế đó:</p>
      <div class="math-block">P(I<sub>i</sub> = 1) = ${frac('6 × 4 + 4 × 6', '10 × 9')} = ${frac('48', '90')} = ${frac('8', '15')} &nbsp;⇒&nbsp; E[X] = 9 × ${frac('8', '15')} = ${frac('72', '15')} = ${frac('24', '5')} = 4.8</div>
      <p><b>Bước 3 (Giải thích cặn kẽ từng con số trong phép tính xác suất và phép cộng 9 khe):</b></p>
      <ul>
        <li><b>Mẫu số <code>10 × 9 = 90</code>:</b> Có <code>10</code> khả năng đồng đều cho người đứng ở ghế <code>i</code>, ứng với mỗi người đó còn <code>9</code> bạn có khả năng đồng đều đứng vào ghế kế bên <code>i + 1</code>.</li>
        <li><b>Tử số <code>24 + 24 = 48</code>:</b> Để tạo thành cặp khác giới tại <code>(i, i + 1)</code> có hai chiều rời nhau: (1) Ghế <code>i</code> là Nam (<code>6</code> cách) và ghế <code>i + 1</code> là Nữ (<code>4</code> cách) cho <code>6 × 4 = 24</code> cách; (2) Ghế <code>i</code> là Nữ (<code>4</code> cách) và ghế <code>i + 1</code> là Nam (<code>6</code> cách) cho <code>4 × 6 = 24</code> cách. Tổng cộng <code>48</code> cách thuận lợi, rút gọn phân số <code>48 / 90</code> (chia cả tử và mẫu cho <code>6</code>) được <code>E[I<sub>i</sub>] = 8 / 15</code>.</li>
        <li><b>Cộng cả 9 khe:</b> Theo tính tuyến tính của kỳ vọng (tổng trung bình 9 cột luôn bằng trung bình tổng hàng, hoàn toàn không đòi hỏi <code>I<sub>1</sub></code> và <code>I<sub>2</sub></code> phải độc lập!), ta có <code>E[X] = E[I<sub>1</sub>] + ··· + E[I<sub>9</sub>] = 9 × (8 / 15) = 72 / 15</code>. Chia cả tử và mẫu cho <code>3</code> được phân số tối giản <b>24/5</b> (đổi ra số thập phân là <code>4.8</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng quy trình trên hàng nhỏ chỉ gồm <code>2</code> Nam và <code>1</code> Nữ (<code>3</code> vị trí, <code>2</code> khe kề nhau): chỉ có <code>3</code> kiểu xếp giới tính đồng khả năng là <code>(Nam, Nam, Nữ)</code> có <code>1</code> cặp giao lưu, <code>(Nam, Nữ, Nam)</code> có <code>2</code> cặp, và <code>(Nữ, Nam, Nam)</code> có <code>1</code> cặp ⇒ trung bình <code>(1 + 2 + 1) ÷ 3 = 4/3</code>, khớp hệt cách tính <code>2 khe × [(2×1 + 1×2) ÷ (3×2)] = 2 × (4/6) = 4/3</code>! Vậy giá trị kỳ vọng cần tìm là <b>24/5</b> (hay <code>4.8</code>).</p>
    `,
    secondWayHtml: `
      <p><b>Tính qua Tổ hợp không phân biệt thứ tự ${binom('10', '2')} &amp; Công thức tổng quát <code>2ab ÷ (a + b)</code>:</b></p>
      <p><b>Bước 1 (Dùng tổ hợp chọn tập 2 người cho một khe):</b> Nếu không quan tâm ai đứng trái ai đứng phải trong hai chiếc ghế <code>{i, i + 1}</code>, số tập 2 học sinh có thể rơi vào cặp ghế này là ${binom('10', '2')} = <code>(10 × 9) ÷ 2 = 45</code> cặp đồng khả năng. Trong <code>45</code> cặp đó, số cặp gồm đúng <code>1</code> bạn chọn từ <code>6</code> bạn Nam và <code>1</code> bạn chọn từ <code>4</code> bạn Nữ là <code>6 × 4 = 24</code> cặp. Do đó xác suất tại mỗi khe là <code>${frac('24', '45')} = ${frac('8', '15')}</code>, nhân cho <code>9</code> khe cho ngay <code>9 × ${frac('8', '15')} = ${frac('24', '5')}</code> (tức phân số tối giản <b>24/5</b>)!</p>
      <p><b>Bước 2 (Công thức tổng quát cực gọn cho <code>a</code> Nam và <code>b</code> Nữ):</b> Với tổng số người <code>n = a + b</code>, trên hàng ngang có <code>n − 1</code> khe tiếp giáp, xác suất mỗi khe khác giới là <code>${frac('2ab', 'n(n − 1)')}</code>. Khi nhân với <code>(n − 1)</code> khe, thừa số <code>(n − 1)</code> tự triệt tiêu tuyệt đẹp, để lại công thức vàng: <code>E[X] = ${frac('2ab', 'a + b')}</code>. Thay <code>a = 6, b = 4</code> ta có <code>(2 × 6 × 4) ÷ (6 + 4) = 48 ÷ 10 =</code> <b>24/5</b> (hay <code>4.8</code>).</p>
    `
  });

  upgradeExam('312-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Khác với hàng ngang có hai ghế bìa chỉ có 1 hàng xóm, trên một <b>vòng tròn gồm <code>9</code> vị trí</b> thì mọi vị trí đều khép kín và hoàn toàn bình đẳng: mỗi tấm thẻ đều nằm kẹp giữa <b>đúng 2 tấm thẻ sát hai bên trái và phải</b> của nó! Tấm thẻ đứng giữa là một <b>"Đỉnh núi"</b> nếu con số của nó lớn nhất trong cụm 3 tấm thẻ liên tiếp <code>(Trái, Giữa, Phải)</code>.</p>
      <p><b>Câu hỏi mở đường:</b> Nếu bạn xét theo từng con số <code>9, 8, 7...</code>: số <code>9</code> luôn là đỉnh núi, số <code>1</code> và <code>2</code> không bao giờ là đỉnh núi, nhưng tới số <code>8, 7, 6, 5, 4, 3</code> bạn phải tính tổ hợp xem hai hàng xóm của nó có nhỏ hơn nó không rồi cộng một dãy 7 phân số rất dài!</p>
      <p><b>Chìa khóa mở bài toán:</b> Hãy đổi sang đặt biến chỉ thị tại <b><code>9</code> vị trí ghế ngồi trên vòng tròn</b>! Trong bất kỳ 3 con số phân biệt nào rơi vào 3 ghế liên tiếp, cả 3 ghế đều bình đẳng nên cơ hội để số lớn nhất nằm đúng ở ghế chính giữa luôn bằng <b><code>1/3</code></b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Gắn <code>9</code> biến chỉ thị vào <code>9</code> vị trí cố định quanh vòng tròn):</b> Đánh số cố định 9 chiếc ghế xếp quanh vòng tròn theo chiều kim đồng hồ từ ghế <code>1</code> đến ghế <code>9</code> (ghế <code>1</code> kề với ghế <code>9</code> và ghế <code>2</code>). Với mỗi ghế thứ <code>k</code> (<code>k = 1, 2, ..., 9</code>), ta đặt biến chỉ thị <code>I<sub>k</sub></code>:</p>
      <ul>
        <li><code>I<sub>k</sub> = 1</code> nếu tấm thẻ đặt tại ghế <code>k</code> là một "Đỉnh núi" (con số trên nó lớn hơn cả hai tấm thẻ ở hai ghế sát hai bên nó);</li>
        <li><code>I<sub>k</sub> = 0</code> trong các trường hợp còn lại.</li>
      </ul>
      <p>Tổng số "Đỉnh núi" xuất hiện trên vòng tròn trong mọi cách xếp luôn là <code>X = I<sub>1</sub> + I<sub>2</sub> + ··· + I<sub>9</sub></code>.</p>
      <p><b>Bước 2 (Tính xác suất đối xứng tại một cụm 3 ghế liên tiếp và cộng kỳ vọng):</b> Xét riêng cụm 3 ghế liên tiếp gồm <code>(ghế bên trái của k, ghế k, ghế bên phải của k)</code>. Nhờ tính đối xứng của phép xáo trộn ngẫu nhiên 9 con số phân biệt:</p>
      <div class="math-block">P(I<sub>k</sub> = 1) = ${frac('2', '3!')} = ${frac('2', '6')} = ${frac('1', '3')} &nbsp;⇒&nbsp; E[X] = E[I<sub>1</sub>] + E[I<sub>2</sub>] + ··· + E[I<sub>9</sub>] = 9 × ${frac('1', '3')} = 3</div>
      <p><b>Bước 3 (Giải thích từ gốc vì sao xác suất ghế giữa lớn nhất luôn đúng bằng <code>1/3</code>):</b></p>
      <ul>
        <li>Giả sử ba tấm thẻ rơi vào cụm 3 chiếc ghế đang xét mang ba con số nào đó, vì 9 thẻ ban đầu đôi một khác nhau nên ba con số này chắc chắn phân biệt: gọi chúng theo thứ tự từ bé đến lớn là <code>a &lt; b &lt; c</code>.</li>
        <li>Khi giữ nguyên vị trí 6 tấm thẻ ở 6 ghế ngoài kia và chỉ hoán đổi vị trí của 3 tấm thẻ <code>{a, b, c}</code> trong nội bộ 3 chiếc ghế này, có tất cả <code>3! = 3 × 2 × 1 = 6</code> cách xếp đồng khả năng là: <code>(a, b, c)</code>, <code>(a, c, b)</code>, <code>(b, a, c)</code>, <code>(b, c, a)</code>, <code>(c, a, b)</code> và <code>(c, b, a)</code>.</li>
        <li>Ghế ở giữa <code>k</code> tạo thành Đỉnh núi khi và chỉ khi con số lớn nhất <code>c</code> nằm ở vị trí chính giữa — tức chỉ xảy ra ở đúng <b><code>2</code> cách xếp</b> là <code>(a, c, b)</code> và <code>(b, c, a)</code>!</li>
        <li>Vì với <i>mọi</i> bộ ba thẻ <code>{a, b, c}</code> tỉ lệ thành công đều bằng <code>2 ÷ 6 = 1/3</code>, nên xác suất tổng thể để ghế <code>k</code> là Đỉnh núi đúng bằng <code>E[I<sub>k</sub>] = 1/3</code>. Cộng tuyến tính trên cả <code>9</code> chiếc ghế (dù hai ghế sát cạnh nhau không bao giờ cùng lúc là Đỉnh núi!), ta vẫn luôn có <code>E[X] = 9 × (1/3) = 3</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên hai vòng tròn nhỏ: với <code>3</code> thẻ <code>{1, 2, 3}</code> xếp vòng tròn thì thẻ <code>3</code> luôn kề cả <code>1</code> lẫn <code>2</code> nên lúc nào cũng có cố định <code>1 = 3 ÷ 3</code> Đỉnh núi; với <code>4</code> thẻ <code>{1, 2, 3, 4}</code> trên vòng tròn (cố định thẻ <code>4</code> ở đỉnh trên cùng, 3 ghế còn lại có <code>6</code> cách xếp <code>{1, 2, 3}</code>: 2 cách đưa thẻ <code>3</code> ra đối diện thẻ <code>4</code> là <code>4-1-3-2</code> và <code>4-2-3-1</code> có <code>2</code> đỉnh núi, 4 cách còn lại thẻ <code>3</code> đứng cạnh thẻ <code>4</code> chỉ có <code>1</code> đỉnh núi ⇒ trung bình <code>(2×2 + 4×1) ÷ 6 = 8/6 = 4/3</code>, khớp hệt <code>n ÷ 3</code>!). Vậy với vòng tròn <code>9</code> số, kỳ vọng số Đỉnh núi bằng <b>3</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Đối chiếu bằng cách đặt biến chỉ thị trên từng Giá trị tấm thẻ <code>v ∈ {1, 2, ..., 9}</code> (Hằng đẳng thức Gậy Khúc Côn Cầu):</b></p>
      <p><b>Bước 1 (Tính xác suất để tấm thẻ mang số <code>v</code> trở thành Đỉnh núi):</b> Khi tấm thẻ mang số <code>v</code> đã ngồi xuống một chỗ trên vòng tròn, còn lại <code>8</code> tấm thẻ khác có tất cả ${binom('8', '2')} = <code>(8 × 7) ÷ 2 = 28</code> cặp đồng khả năng ngồi vào hai chiếc ghế sát hai bên của <code>v</code>:</p>
      <ul>
        <li>Với <code>v = 1</code> và <code>v = 2</code>: có ít hơn 2 thẻ nhỏ hơn <code>v</code> nên không bao giờ làm Đỉnh núi được (xác suất bằng <code>0</code>).</li>
        <li>Với mỗi số <code>v ∈ {3, 4, 5, 6, 7, 8, 9}</code>: có đúng <code>v − 1</code> tấm thẻ nhỏ hơn <code>v</code> (là <code>1, 2, ..., v − 1</code>). Thẻ <code>v</code> là Đỉnh núi khi cả hai hàng xóm đều được chọn từ <code>v − 1</code> thẻ nhỏ hơn này, tức có ${binom('v − 1', '2')} cặp thuận lợi trên <code>28</code> cặp!</li>
      </ul>
      <p><b>Bước 2 (Cộng kỳ vọng của cả 9 tấm thẻ):</b> Cộng từ <code>v = 3</code> đến <code>v = 9</code>:</p>
      <p><code>E[X] = ${frac('1 + 3 + 6 + 10 + 15 + 21 + 28', '28')} = ${frac('84', '28')} =</code> <b>3</b>! (Chú ý tổng tử số <code>1 + 3 + 6 + 10 + 15 + 21 + 28 = 84</code> chính là ${binom('9', '3')} = <code>84</code> theo hằng đẳng thức Tổ hợp!). Hai góc nhìn khác hẳn nhau đều hội tụ chính xác về con số <b>3</b>.</p>
    `
  });

  upgradeExam('312-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Đây là bài toán <b>Sưu tập Thẻ quà (Coupon Collector)</b> nổi tiếng. Quy tắc gốc cần hiểu cực kỳ tự nhiên là <b>Số lần thử trung bình để chờ thành công <code>E = 1 ÷ p</code></b>: nếu mỗi lần mở một hộp quà độc lập bạn có xác suất trúng mẫu mình cần là <code>p</code>, thì trung bình bạn phải mở <code>1 ÷ p</code> hộp! Ví dụ dễ hiểu nhất: tung một đồng xu có xác suất ra mặt Ngửa là <code>p = 1/2</code> thì trung bình cứ <code>1 ÷ (1/2) = 2</code> lần tung sẽ thấy mặt Ngửa; tung xúc xắc săn mặt 6 chấm (<code>p = 1/6</code>) thì trung bình mất <code>1 ÷ (1/6) = 6</code> lần!</p>
      <p><b>Câu hỏi mở đường:</b> Rất nhiều người không học xác suất đoán cảm tính rằng "có 6 mẫu, xác suất đều nhau 1/6 thì trung bình mở khoảng 6 hộp hoặc 10 hộp là đủ bộ" — họ quên mất rằng càng về cuối khi đã có 5 mẫu trong tay, các hộp mở ra rất hay bị <b>trùng lại mẫu cũ</b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Tách tổng số hộp cần mở thành <b><code>6</code> chặng nối tiếp nhau</b> <code>T = T<sub>1</sub> + T<sub>2</sub> + ··· + T<sub>6</sub></code>, trong đó chặng <code>k</code> chờ săn mẫu mới thứ <code>k</code> có xác suất thành công <code>p<sub>k</sub> = (7 − k) / 6</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chia quá trình sưu tập thành <code>6</code> chặng săn mẫu mới nối tiếp nhau):</b> Thay vì nhìn cả quá trình rối rắm cùng lúc, ta bấm đồng hồ đếm số hộp theo từng cột mốc khi bộ sưu tập tăng thêm <code>1</code> mẫu mới:</p>
      <ul>
        <li>Gọi <code>T<sub>1</sub></code> là số hộp mở để có được mẫu đầu tiên (từ <code>0</code> mẫu lên <code>1</code> mẫu);</li>
        <li>Gọi <code>T<sub>2</sub></code> là số hộp phải mở <i>thêm</i> kể từ lúc có <code>1</code> mẫu cho tới ngay khi bóc trúng mẫu khác biệt thứ <code>2</code>;</li>
        <li>... Cứ tiếp tục như vậy đến <code>T<sub>6</sub></code> là số hộp phải mở thêm kể từ lúc đã có <code>5</code> mẫu cho tới khi bóc trúng mẫu cuối cùng thứ <code>6</code>!</li>
      </ul>
      <p>Khi đó tổng số hộp quà phải mở để đủ trọn bộ 6 mẫu là <code>T = T<sub>1</sub> + T<sub>2</sub> + T<sub>3</sub> + T<sub>4</sub> + T<sub>5</sub> + T<sub>6</sub></code>.</p>
      <p><b>Bước 2 (Tính xác suất trúng mẫu mới <code>p<sub>k</sub></code> ở từng chặng và cộng kỳ vọng):</b> Ở chặng thứ <code>k</code>, trong tay học sinh đã có sẵn <code>k − 1</code> mẫu cũ, nên trong <code>6</code> mẫu của ban tổ chức vẫn còn <code>6 − (k − 1) = 7 − k</code> mẫu mới chưa sở hữu. Mỗi hộp mở ra ở chặng này có cơ hội rơi vào mẫu mới là <code>p<sub>k</sub> = ${frac('7 − k', '6')}</code>, nên trung bình chặng <code>k</code> cần mở <code>E[T<sub>k</sub>] = ${frac('1', 'p<sub>k</sub>')} = ${frac('6', '7 − k')}</code> hộp:</p>
      <div class="math-block">E[T] = ${frac('6', '6')} + ${frac('6', '5')} + ${frac('6', '4')} + ${frac('6', '3')} + ${frac('6', '2')} + ${frac('6', '1')} = 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7 &nbsp;(${frac('147', '10')})</div>
      <p><b>Bước 3 (Diễn giải trực quan từng con số qua 6 chặng để hiểu sâu bản chất):</b></p>
      <ul>
        <li><b>Chặng 1 (<code>0 → 1</code> mẫu):</b> Hộp đầu tiên mở ra mẫu nào cũng là mới (<code>p<sub>1</sub> = 6/6 = 1</code>) ⇒ tốn đúng <code>1</code> hộp.</li>
        <li><b>Chặng 2 (<code>1 → 2</code> mẫu):</b> Còn <code>5</code> mẫu mới trên <code>6</code> mẫu (<code>p<sub>2</sub> = 5/6</code>) ⇒ trung bình tốn <code>6 ÷ 5 = 1.2</code> hộp.</li>
        <li><b>Chặng 3 (<code>2 → 3</code> mẫu):</b> Còn <code>4</code> mẫu mới (<code>p<sub>3</sub> = 4/6</code>) ⇒ trung bình tốn <code>6 ÷ 4 = 1.5</code> hộp.</li>
        <li><b>Chặng 4 (<code>3 → 4</code> mẫu):</b> Còn <code>3</code> mẫu mới (<code>p<sub>4</sub> = 3/6 = 1/2</code>) ⇒ trung bình tốn <code>6 ÷ 3 = 2</code> hộp.</li>
        <li><b>Chặng 5 (<code>4 → 5</code> mẫu):</b> Còn <code>2</code> mẫu mới (<code>p<sub>5</sub> = 2/6 = 1/3</code>) ⇒ trung bình tốn <code>6 ÷ 2 = 3</code> hộp.</li>
        <li><b>Chặng 6 (<code>5 → 6</code> mẫu):</b> Chỉ còn đúng <code>1</code> mẫu cuối cùng chưa có (<code>p<sub>6</sub> = 1/6</code>) ⇒ riêng việc săn mảnh ghép cuối này trung bình ngốn tới <code>6 ÷ 1 = 6</code> hộp!</li>
      </ul>
      <p>Cộng thập phân từng bước: <code>1 + 1.2 = 2.2</code>; <code>2.2 + 1.5 = 3.7</code>; <code>3.7 + 2 = 5.7</code>; <code>5.7 + 3 = 8.7</code>; <code>8.7 + 6 = 14.7</code> hộp (viết dưới dạng phân số tối giản là <code>147/10</code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng với bộ nhỏ <code>1</code> mẫu (công thức cho <code>1</code> hộp, hiển nhiên đúng!) và bộ <code>2</code> mẫu (chặng 1 tốn <code>2/2 = 1</code> hộp, chặng 2 xác suất <code>1/2</code> tốn <code>2/1 = 2</code> hộp, tổng <code>3</code> hộp!). Ở bộ <code>6</code> mẫu, 5 mẫu đầu gộp lại tốn trung bình <code>8.7</code> hộp còn mẫu cuối tốn <code>6</code> hộp, tổng cộng trung bình cần mở đúng <b>14.7</b> hộp quà.</p>
    `,
    secondWayHtml: `
      <p><b>Chứng minh từ gốc Bổ đề Thời gian chờ <code>E = 1 ÷ p</code> bằng Phương trình tự lặp 1 bước &amp; Quy đồng phân số:</b></p>
      <p><b>Bước 1 (Vì sao xác suất thành công mỗi lần là <code>p</code> thì số lần thử trung bình đúng bằng <code>1 ÷ p</code>?):</b> Gọi <code>E</code> là số hộp trung bình cần mở để trúng được 1 mẫu mới khi xác suất trúng mỗi hộp là <code>p</code> (<code>0 &lt; p ≤ 1</code>) và xác suất trượt (bốc trùng mẫu cũ) là <code>1 − p</code>. Hãy mở hộp đầu tiên (đã tốn chắc chắn <b><code>1</code> hộp</b>):</p>
      <ul>
        <li>Với xác suất <code>p</code>: bạn trúng ngay mẫu mới ở hộp đầu này ⇒ cần mở thêm <code>0</code> hộp nữa!</li>
        <li>Với xác suất <code>1 − p</code>: bạn bốc trượt phải mẫu cũ ⇒ trạng thái quay trở lại vạch xuất phát y hệt ban đầu (do các hộp độc lập không có trí nhớ!), nên từ đây về sau bạn lại cần trung bình thêm <code>E</code> hộp nữa!</li>
      </ul>
      <p>Vậy ta có phương trình bậc nhất cực gọn: <code>E = 1 + p × 0 + (1 − p) × E ⇔ E − (1 − p)E = 1 ⇔ p × E = 1 ⇔ E = ${frac('1', 'p')}</code>! <i>(Tính hữu hạn của <code>E</code> được bảo đảm chặt chẽ vì tổng cấp số nhân <code>1 + (1−p) + (1−p)<sup>2</sup> + ··· = 1/p</code> luôn hội tụ khi <code>0 &lt; p ≤ 1</code>).</i></p>
      <p><b>Bước 2 (Quy đồng phân số kiểm tra chéo phép cộng thập phân):</b> Đặt thừa số chung <code>6</code> ra ngoài và quy đồng mẫu số chung <code>60</code>: <code>E[T] = 6 × (1 + ${frac('1', '2')} + ${frac('1', '3')} + ${frac('1', '4')} + ${frac('1', '5')} + ${frac('1', '6')}) = 6 × ${frac('60 + 30 + 20 + 15 + 12 + 10', '60')} = 6 × ${frac('147', '60')} = ${frac('147', '10')} =</code> <b>14.7</b> hộp.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 313 (L8 • CĐ 11): NGUYÊN LÝ CỰC HẠN & ĐỒ THỊ GIẢI ĐẤU
     ========================================================================== */

  upgradeExam('313-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trong giải đấu không có ván hòa, ta viết mũi tên <code>A → B</code> nghĩa là <i>"<code>A</code> thắng <code>B</code>"</i>. Một kỳ thủ <code>V</code> gọi là <b>"Vị Vua"</b> nếu với bất kỳ người <code>X</code> nào khác: hoặc <code>V</code> thắng trực tiếp <code>X</code> (<code>V → X</code>, đi <code>1</code> bước), hoặc có người trung gian <code>Y</code> để <code>V</code> thắng <code>Y</code> rồi <code>Y</code> thắng <code>X</code> (<code>V → Y → X</code>, đi <code>2</code> bước). Còn <b>Nguyên lý Cực hạn</b> là mẹo chỉ thẳng vào <b>người giữ kỷ lục nhiều trận thắng nhất</b> để chứng minh bằng phản chứng!</p>
      <p><b>Câu hỏi mở đường:</b> Giải có <code>10</code> kỳ thủ đấu <code>45</code> ván nên có tới <code>2<sup>45</sup></code> kịch bản thắng thua khác nhau! Rất nhiều bạn đoán rằng "nếu không có 1 Vua toàn thắng thì chắc có ít nhất 2 Vua", nhưng thực tế <b>không bao giờ tồn tại giải đấu nào có đúng 2 Vị Vua</b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Dùng bổ đề "Người thắng nhiều trận nhất trong một nhóm luôn là Vua của nhóm đó" lặp lại <b>3 tầng</b>: chọn <code>K<sub>1</sub></code> toàn giải → xét nhóm thắng <code>K<sub>1</sub></code> chọn ra <code>K<sub>2</sub></code> → xét nhóm thắng <code>K<sub>2</sub></code> chọn ra <code>K<sub>3</sub></code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Cực hạn Landau — Người thắng nhiều nhất luôn là Vị Vua):</b> Xét một nhóm kỳ thủ bất kỳ đấu vòng tròn không hòa, gọi <code>K</code> là người có số trận thắng nhiều nhất trong nhóm đó (giả sử thắng <code>d</code> người). Ta chứng minh <code>K</code> chắc chắn là Vua của nhóm đó bằng phản chứng:</p>
      <ul>
        <li>Giả sử có một người <code>X</code> trong nhóm mà <code>K</code> không thể đi tới trong <code>1</code> hay <code>2</code> bước.</li>
        <li>Vì <code>K</code> không thắng trực tiếp <code>X</code> (không có hòa!), nên <b><code>X</code> phải thắng <code>K</code></b> (được <code>1</code> trận thắng cho <code>X</code>).</li>
        <li>Hơn nữa, với tất cả <code>d</code> người <code>Y</code> đã bị <code>K</code> đánh bại (<code>K → Y</code>), người <code>X</code> cũng <b>bắt buộc phải thắng hết cả <code>d</code> người <code>Y</code> này</b> (bởi nếu có một <code>Y</code> nào thắng lại <code>X</code> thì xuất hiện ngay đường đi 2 bước <code>K → Y → X</code>, trái giả sử!).</li>
        <li>Tổng cộng <code>X</code> thắng ít nhất <code>1 + d</code> người — nhiều hơn cả kỷ lục <code>d</code> trận thắng của <code>K</code> (vô lý!). Vậy <code>K</code> luôn là Vị Vua của nhóm.</li>
      </ul>
      <p><b>Bước 2 (Trích xuất dây chuyền <code>3</code> Vị Vua phân biệt <code>K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub></code> của toàn giải):</b> Áp dụng Bổ đề Bước 1 ba lần liên tiếp nhờ giả thiết không ai toàn thắng cả 9 ván:</p>
      <div class="math-block">K<sub>1</sub> (thắng nhiều nhất giải) ← K<sub>2</sub> (thắng nhiều nhất tập hạ K<sub>1</sub>) ← K<sub>3</sub> (thắng nhiều nhất tập hạ K<sub>2</sub>, K<sub>3</sub> ≠ K<sub>1</sub>) &nbsp;⇒&nbsp; Số Vua ≥ 3</div>
      <p><b>Bước 3 (Giải thích chặt chẽ vì sao cả <code>K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub></code> đều là Vua toàn giải và đôi một khác nhau):</b></p>
      <ul>
        <li><b>Vua #1 (<code>K<sub>1</sub></code>):</b> Chọn <code>K<sub>1</sub></code> có nhiều trận thắng nhất toàn giải 10 người ⇒ Theo Bước 1, <code>K<sub>1</sub></code> là Vị Vua thứ nhất.</li>
        <li><b>Vua #2 (<code>K<sub>2</sub></code>):</b> Vì <code>K<sub>1</sub></code> không thắng hết cả 9 ván nên tập <code>S<sub>1</sub></code> gồm những người thắng được <code>K<sub>1</sub></code> là khác rỗng. Trong nội bộ tập <code>S<sub>1</sub></code>, chọn <code>K<sub>2</sub></code> là người thắng nhiều đối thủ thuộc <code>S<sub>1</sub></code> nhất: (a) Theo Bước 1, <code>K<sub>2</sub></code> đi tới mọi người trong <code>S<sub>1</sub></code> sau <code>≤ 2</code> bước; (b) Vì <code>K<sub>2</sub> ∈ S<sub>1</sub></code> nên <code>K<sub>2</sub> → K<sub>1</sub></code> (<code>1</code> bước); (c) Mọi người còn lại ngoài <code>S<sub>1</sub></code> đều thua <code>K<sub>1</sub></code> nên <code>K<sub>2</sub> → K<sub>1</sub> → họ</code> (<code>2</code> bước)! Vậy <code>K<sub>2</sub></code> là Vị Vua thứ hai toàn giải (chú ý <code>K<sub>2</sub> → K<sub>1</sub></code>).</li>
        <li><b>Vua #3 (<code>K<sub>3</sub></code>):</b> Vì <code>K<sub>2</sub></code> cũng không thắng cả 9 ván, tập <code>S<sub>2</sub></code> gồm những người thắng được <code>K<sub>2</sub></code> là khác rỗng. Đặc biệt, do <code>K<sub>2</sub></code> đã thắng <code>K<sub>1</sub></code> nên <b><code>K<sub>1</sub></code> tuyệt đối không nằm trong <code>S<sub>2</sub></code></b>! Chọn <code>K<sub>3</sub></code> thắng nhiều nhất trong nội bộ <code>S<sub>2</sub></code>: lập luận y hệt như của <code>K<sub>2</sub></code> chứng tỏ <code>K<sub>3</sub></code> đi tới toàn bộ 10 người trong <code>≤ 2</code> bước (nên <code>K<sub>3</sub></code> là Vua toàn giải), đồng thời <code>K<sub>3</sub> ∈ S<sub>2</sub></code> nên <code>K<sub>3</sub> ≠ K<sub>2</sub></code> và <code>K<sub>3</sub> ≠ K<sub>1</sub></code>! Vậy giải có <b>ít nhất <code>3</code> Vị Vua</b>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Dựng giải đấu 10 người có đúng <code>3</code> Vị Vua để khẳng định cận dưới <code>3</code> đạt được: cho 3 kỳ thủ đầu thắng xoay vòng <code>A → B → C → A</code>, và cho cả ba người <code>A, B, C</code> đều thắng tất cả 7 kỳ thủ còn lại <code>D<sub>1</sub>..D<sub>7</sub></code> (nội bộ <code>D<sub>1</sub>..D<sub>7</sub></code> thắng theo thứ tự <code>D<sub>1</sub> → D<sub>2</sub> → ··· → D<sub>7</sub></code>). Khi đó không ai thắng đủ 9 ván (tối đa 8 ván), <code>A, B, C</code> đều là Vua, còn <code>D<sub>1</sub>..D<sub>7</sub></code> không thắng được bất kỳ ai trong <code>{A, B, C}</code> nên không có đường đi nào lọt vào <code>{A, B, C}</code> (không thể là Vua!). Vậy chắc chắn có ít nhất <b>3</b> Vị Vua.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Chứng minh Phản chứng trực tiếp: Vì sao không thể có <code>1</code> Vua và cũng không thể có đúng <code>2</code> Vua?</b></p>
      <p><b>Bước 1 (Loại trừ trường hợp chỉ có 1 Vua):</b> Gọi tập hợp tất cả các Vị Vua của giải là <code>𝒱</code>. Nhờ Bổ đề người nhiều trận thắng nhất luôn là Vua, ta biết <code>𝒱</code> có ít nhất 1 người. Giả sử <code>𝒱</code> chỉ có đúng 1 người là <code>{K<sub>1</sub>}</code>: vì đề cho <code>K<sub>1</sub></code> không thắng hết cả 9 ván, tập những người đánh bại <code>K<sub>1</sub></code> là khác rỗng; người thắng nhiều trận nội bộ nhất trong tập này cũng đi tới mọi người trong <code>≤ 2</code> bước (qua <code>K<sub>1</sub></code>) nên cũng là Vua khác <code>K<sub>1</sub></code> — mâu thuẫn!</p>
      <p><b>Bước 2 (Loại trừ trường hợp chỉ có đúng 2 Vua — Định lý Maurer):</b> Giả sử cả giải chỉ có đúng 2 Vị Vua là <code>𝒱 = {A, B}</code>. Giữa <code>A</code> và <code>B</code> có 1 ván đấu không hòa, giả sử <code>B</code> thắng <code>A</code> (<code>B → A</code>). Vì <code>B</code> không thắng cả 9 ván nên tập <code>S</code> gồm những người thắng <code>B</code> là khác rỗng, và hiển nhiên <code>A ∉ S</code> (do <code>A</code> thua <code>B</code>) cũng như <code>B ∉ S</code>. Lấy người thắng nhiều trận nội bộ nhất trong <code>S</code> sẽ tạo ra một Vị Vua mới nằm ngoài <code>{A, B}</code> — mâu thuẫn! Kết hợp cấu hình mẫu <code>A → B → C → A</code> thắng 7 người còn lại, số Vị Vua ít nhất bằng <b>3</b>.</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Tư duy Quy nạp Mở rộng từ Giải đấu cơ sở 3 người lên 10 người:</b></p>
      <p><b>Bước 1 (Giải đấu nhỏ nhất không ai toàn thắng):</b> Với <code>2</code> người thì người thắng ván duy nhất đã toàn thắng cả giải rồi. Với <code>3</code> người <code>{A, B, C}</code> mà không ai toàn thắng cả 2 ván: mỗi người bắt buộc phải thắng đúng <code>1</code> ván và thua <code>1</code> ván, tạo thành vòng xoay duy nhất <code>A → B → C → A</code>. Trên vòng 3 người này, <code>A</code> thắng <code>B</code> và đi tới <code>C</code> qua <code>A → B → C</code> nên cả <code>3</code> người đều là Vị Vua!</p>
      <p><b>Bước 2 (Ghép thêm từng kỳ thủ thứ 4, 5, ..., 10 mà không sinh thêm Vua mới):</b> Từ lõi 3 Vị Vua <code>{A, B, C}</code> đang xoay vòng <code>A → B → C → A</code>, mỗi khi bổ sung một kỳ thủ mới <code>D<sub>i</sub></code> (từ người thứ 4 đến người thứ 10), ta chỉ cần cho cả 3 Vị Vua cũ cùng thắng <code>D<sub>i</sub></code>. Khi đó không một người mới nào có mũi tên chỉ ngược lên nhóm <code>{A, B, C}</code> nên họ không bao giờ trở thành Vua, trong khi <code>A, B, C</code> mỗi người chỉ thắng <code>1 + 7 = 8 &lt; 9</code> ván và vẫn giữ nguyên ngôi Vua. Điều này cho trực giác cực sáng vì sao ngưỡng nhỏ nhất là <b>3</b> Vị Vua.</p>
    `
  });

  upgradeExam('313-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Giả thiết <b>"khoảng cách giữa tất cả các cặp học sinh đều đôi một khác nhau"</b> đóng vai trò cực kỳ quan trọng: nó bảo đảm rằng đứng từ bất kỳ học sinh nào nhìn ra xung quanh cũng chỉ có <b>duy nhất 1 bạn gần mình nhất</b> (không bao giờ có 2 bạn cùng gần bằng nhau gây lưỡng lự!), và trên toàn sân cỏ rộng lớn luôn tồn tại <b>duy nhất 1 cặp hai bạn đứng gần nhau nhất toàn sân</b>!</p>
      <p><b>Câu hỏi mở đường:</b> Có tới <code>2025</code> học sinh đứng tự do theo đủ mọi hình thù 2 chiều trên sân cỏ! Nếu bạn cố vẽ hình thử 5 người, 7 người... bạn sẽ băn khoăn không biết liệu có xếp khéo thành một vòng tròn lớn để người nọ bắn ướt người kia không sót một ai không?</p>
      <p><b>Chìa khóa mở bài toán:</b> Áp dụng <b>Nguyên lý Cực hạn</b> gọi ngay cặp <code>(A, B)</code> có khoảng cách <b>nhỏ nhất toàn sân</b>: <code>A</code> và <code>B</code> bắt buộc phải bắn bóng nước vào mặt nhau! Từ cặp khóa tay đôi này cộng với tính lẻ của số <code>2025</code> sẽ ép ít nhất <code>1</code> người khô ráo!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Áp dụng Nguyên lý Khoảng cách Nhỏ nhất cho cặp gần nhau nhất toàn sân):</b> Giữa <code>2025</code> học sinh có hữu hạn các cặp khoảng cách và tất cả các khoảng cách đó đều đôi một khác nhau, nên chắc chắn tồn tại <b>duy nhất một cặp học sinh <code>(A, B)</code> có khoảng cách <code>AB</code> nhỏ nhất trên toàn sân</b>:</p>
      <ul>
        <li>Đối với bạn <code>A</code>, vì <code>AB</code> nhỏ hơn mọi khoảng cách khác trên sân nên người đứng gần <code>A</code> nhất chắc chắn là <code>B</code> ⇒ <b><code>A</code> ném bóng vào <code>B</code></b>.</li>
        <li>Hoàn toàn tương tự đối với bạn <code>B</code>, người đứng gần <code>B</code> nhất cũng chính là <code>A</code> ⇒ <b><code>B</code> ném bóng vào <code>A</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Chứng minh lùi quy nạp trên số lẻ <code>2025</code> khẳng định luôn có ít nhất <code>1</code> học sinh khô ráo):</b> Xét phản ứng của <code>2023</code> học sinh còn lại đối với cặp đôi <code>{A, B}</code>:</p>
      <div class="math-block">Cặp gần nhất A ↔ B bắn nhau: (1) Nếu có thêm người bắn vào {A, B} ⇒ ≤ 2024 người ướt; &nbsp; (2) Nếu không ⇒ lùi 2025 → 2023 → ··· → 1 người khô!</div>
      <p><b>Bước 3 (Phân tích chặt chẽ hai nhánh ở Bước 2 và dựng cấu hình đạt đúng <code>1</code> người khô ráo):</b></p>
      <ul>
        <li><b>Nhánh 1 (Có ít nhất một học sinh thứ ba <code>C</code> bên ngoài cũng ném bóng vào <code>A</code> hoặc <code>B</code>):</b> Khi đó riêng một bạn (<code>A</code> hoặc <code>B</code>) đã phải hứng từ <code>2</code> quả bóng nước trở lên! Toàn sân chỉ có đúng <code>2025</code> quả bóng bay ra mà có người hứng <code>≥ 2</code> quả, nên theo Nguyên lý Dirichlet số học sinh bị trúng bóng nhiều nhất chỉ là <code>2024</code> người ⇒ Chắc chắn có ít nhất <code>2025 − 2024 = 1</code> học sinh không bị ướt!</li>
        <li><b>Nhánh 2 (Không có ai trong <code>2023</code> người còn lại ném bóng vào <code>A</code> hay <code>B</code>):</b> Nghĩa là với mỗi người trong <code>2023</code> người kia, người gần họ nhất cũng nằm ngay trong nhóm <code>2023</code> người đó! Vậy nếu ta mời cặp <code>{A, B}</code> rời sân, đường bay bóng của <code>2023</code> người còn lại giữ nguyên 100% như một bài toán mới với <code>2023</code> học sinh! Lặp lại lập luận trên sẽ giảm số người theo dãy số lẻ <code>2025 → 2023 → 2021 → ··· → 3 → 1</code>: tới khi còn đúng <code>1</code> học sinh lẻ loi cuối cùng (mọi cặp trước đó chỉ tự bắn nhau!), người cuối cùng này chắc chắn không bị ai bắn trúng!</li>
        <li><b>Dựng cấu hình thực tế chỉ có ĐÚNG <code>1</code> người khô ráo:</b> Xếp <code>2025</code> học sinh dọc theo một vạch thẳng tại các tọa độ lũy thừa của 2: <code>x<sub>1</sub> = 2<sup>1</sup>, x<sub>2</sub> = 2<sup>2</sup>, x<sub>3</sub> = 2<sup>3</sup>, ..., x<sub>2025</sub> = 2<sup>2025</sup></code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra dãy tọa độ <code>x<sub>k</sub> = 2<sup>k</sup></code>: (1) Mọi khoảng cách <code>2<sup>a</sup> − 2<sup>b</sup> = 2<sup>b</sup>(2<sup>a−b</sup> − 1)</code> (<code>a &gt; b</code>) đều khác nhau đôi một (vì số mũ chẵn của 2 xác định duy nhất <code>b</code>, phần lẻ còn lại xác định duy nhất <code>a − b</code>); (2) Tại mỗi vị trí <code>k</code> từ <code>2</code> đến <code>2024</code>, khoảng cách sang bạn bên trái là <code>2<sup>k</sup> − 2<sup>k−1</sup> = 2<sup>k−1</sup></code> nhỏ hơn hẳn khoảng cách sang bạn bên phải <code>2<sup>k+1</sup> − 2<sup>k</sup> = 2<sup>k</sup></code>! Do đó <code>x<sub>1</sub> ↔ x<sub>2</sub></code> bắn nhau, còn mọi <code>x<sub>3</sub> → x<sub>2</sub></code>, <code>x<sub>4</sub> → x<sub>3</sub></code>, ..., <code>x<sub>2025</sub> → x<sub>2024</sub></code> làm ướt đủ <code>2024</code> bạn đầu, chỉ để lại duy nhất <b>1</b> học sinh (<code>x<sub>2025</sub></code>) khô ráo! Đáp số: <b>1</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Chứng minh bằng Lý thuyết Đồ thị Có hướng: Không bao giờ tồn tại vòng bắn khép kín từ <code>3</code> người trở lên!</b></p>
      <p><b>Bước 1 (Điều kiện để cả 2025 học sinh cùng bị ướt):</b> Vẽ <code>2025</code> đỉnh học sinh và <code>2025</code> mũi tên đường bay của bóng nước (mỗi đỉnh có đúng <code>1</code> mũi tên đi ra). Giả sử phản chứng rằng tất cả <code>2025</code> người đều bị ướt (mỗi đỉnh nhận ít nhất <code>1</code> mũi tên đi vào). Vì tổng số mũi tên chỉ đúng bằng <code>2025</code>, nên mỗi người phải nhận <b>đúng <code>1</code> mũi tên đi vào và <code>1</code> mũi tên đi ra</b> — khi đó toàn bộ đồ thị bắt buộc phải tách rời thành các <b>vòng tròn khép kín (chu trình)</b>!</p>
      <p><b>Bước 2 (Chứng minh mọi vòng tròn bắn bóng chỉ có thể gồm đúng 2 người):</b> Giả sử có một vòng tròn bắn nối đuôi nhau gồm <code>m ≥ 3</code> người: <code>P<sub>1</sub> → P<sub>2</sub> → P<sub>3</sub> → ··· → P<sub>m</sub> → P<sub>1</sub></code>. Vì <code>P<sub>1</sub></code> chọn bắn <code>P<sub>2</sub></code> thay vì bắn <code>P<sub>m</sub></code> (và các khoảng cách đôi một khác nhau), nên <code>P<sub>1</sub>P<sub>2</sub> &lt; P<sub>m</sub>P<sub>1</sub></code>. Tương tự <code>P<sub>2</sub></code> chọn bắn <code>P<sub>3</sub></code> thay vì bắn <code>P<sub>1</sub></code> nên <code>P<sub>2</sub>P<sub>3</sub> &lt; P<sub>1</sub>P<sub>2</sub></code>... Nối chuỗi bất đẳng thức đi hết vòng tròn ta được: <code>P<sub>m</sub>P<sub>1</sub> &lt; ··· &lt; P<sub>2</sub>P<sub>3</sub> &lt; P<sub>1</sub>P<sub>2</sub> &lt; P<sub>m</sub>P<sub>1</sub></code> (một đoạn thẳng lại ngắn hơn chính nó — vô lý!). Vậy mọi vòng khép kín đều chỉ có độ dài <code>2</code> (từng cặp 2 người bắn nhau). Nhưng <code>2025</code> là số lẻ nên không thể chia chẵn thành các cặp 2 người ⇒ Phản chứng sai, luôn có ít nhất <b>1</b> học sinh không bị ướt.</p>
    `
  });

  upgradeExam('313-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Khái niệm <b>Đơn biến giảm nghiêm ngặt (Monovariant)</b> rất gần gũi: hãy hình dung bạn đang bước xuống một chiếc cầu thang có hữu hạn bậc — nếu cứ mỗi bước chân bạn đều <b>tụt xuống ít nhất 1 bậc thấp hơn</b> (không bao giờ bước ngang hay bước ngược lên), thì chắc chắn sau hữu hạn bước bạn phải chạm mặt đất và dừng lại! Và nhớ lại <b>Bất đẳng thức tam giác</b>: trong tam giác <code>△ABC</code> không suy biến, một cạnh luôn ngắn hơn tổng hai cạnh kia (<code>AB &lt; AX + XB</code>).</p>
      <p><b>Câu hỏi mở đường:</b> Sai lầm lớn nhất ở bài toán gỡ chéo này là tưởng "mỗi lần gỡ 1 cặp đoạn thẳng cắt nhau thì tổng số giao điểm trên hình giảm đi 1"! Thực tế hai đoạn mới nối lại có thể quét cắt ngang 4 đoạn thẳng kia làm <b>số giao điểm tăng lên</b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Đừng đếm số giao điểm — hãy đo <b>Tổng độ dài <code>L</code> của cả 6 đoạn thẳng</b>! Trong một tứ giác lồi, tổng hai cạnh đối luôn ngắn hơn hẳn tổng hai đường chéo cắt nhau!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xác định đại lượng Đơn biến — Tổng độ dài <code>L</code> của 6 đoạn thẳng):</b> Ở mỗi thời điểm, trên mặt phẳng luôn có <code>6</code> đoạn thẳng nối 1–1 giữa <code>6</code> điểm Đỏ và <code>6</code> điểm Xanh. Gọi <code>L</code> là tổng độ dài của cả 6 đoạn thẳng đó. Giả sử tại bước hiện tại có hai đoạn thẳng <code>R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>B<sub>2</sub></code> cắt nhau tại điểm <code>X</code> (vì đề cho không có 3 điểm nào thẳng hàng nên giao điểm <code>X</code> nằm hẳn ở phần trong của cả hai đoạn thẳng, bốn điểm <code>R<sub>1</sub>, B<sub>2</sub>, R<sub>2</sub>, B<sub>1</sub></code> tạo thành một tứ giác lồi nhận <code>R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>B<sub>2</sub></code> làm hai đường chéo).</p>
      <p><b>Bước 2 (Chứng minh tổng độ dài <code>L</code> giảm nghiêm ngặt sau mỗi phép gỡ chéo):</b> Khi xóa hai đường chéo <code>R<sub>1</sub>B<sub>1</sub>, R<sub>2</sub>B<sub>2</sub></code> để thay bằng hai cạnh đối <code>R<sub>1</sub>B<sub>2</sub>, R<sub>2</sub>B<sub>1</sub></code>, ta áp dụng Bất đẳng thức tam giác cho hai tam giác <code>△XR<sub>1</sub>B<sub>2</sub></code> và <code>△XR<sub>2</sub>B<sub>1</sub></code>:</p>
      <div class="math-block">R<sub>1</sub>B<sub>2</sub> &lt; R<sub>1</sub>X + XB<sub>2</sub> &nbsp; và &nbsp; R<sub>2</sub>B<sub>1</sub> &lt; R<sub>2</sub>X + XB<sub>1</sub> &nbsp;⇒&nbsp; R<sub>1</sub>B<sub>2</sub> + R<sub>2</sub>B<sub>1</sub> &lt; (R<sub>1</sub>X + XB<sub>1</sub>) + (R<sub>2</sub>X + XB<sub>2</sub>) = R<sub>1</sub>B<sub>1</sub> + R<sub>2</sub>B<sub>2</sub></div>
      <p><b>Bước 3 (Chứng minh quá trình bắt buộc dừng sau hữu hạn bước tại đúng <code>0</code> cặp cắt nhau):</b></p>
      <ul>
        <li><b>Tại sao tổng độ dài toàn hệ giảm nghiêm ngặt?</b> Trong phép biến đổi trên, <code>4</code> đoạn thẳng còn lại không hề bị đụng tới (giữ nguyên độ dài), riêng cặp bị gỡ chéo có tổng độ dài mới nhỏ hơn hẳn tổng độ dài cũ (<code>R<sub>1</sub>B<sub>2</sub> + R<sub>2</sub>B<sub>1</sub> &lt; R<sub>1</sub>B<sub>1</sub> + R<sub>2</sub>B<sub>2</sub></code>). Suy ra tổng độ dài 6 đoạn luôn giảm nghiêm ngặt: <code>L<sub>sau</sub> &lt; L<sub>trước</sub></code>!</li>
        <li><b>Tại sao không thể giảm mãi vô tận?</b> Vì <code>12</code> điểm trên mặt phẳng đứng cố định, tổng số cách ghép cặp 1–1 giữa <code>6</code> điểm Đỏ và <code>6</code> điểm Xanh chỉ có hữu hạn là <code>6! = 6 × 5 × 4 × 3 × 2 × 1 = 720</code> trạng thái ghép cặp khác nhau!</li>
        <li>Do mỗi bước làm <code>L</code> giảm nghiêm ngặt (<code>L<sub>1</sub> &gt; L<sub>2</sub> &gt; L<sub>3</sub> &gt; ···</code>), thuật toán không bao giờ có thể quay trở lại một trạng thái ghép cặp đã đi qua trước đó! Với tối đa <code>720</code> trạng thái, sau không quá <code>719</code> bước gỡ chéo quá trình <b>bắt buộc phải dừng hẳn</b>!</li>
        <li>Theo luật đề bài, chừng nào trên mặt phẳng còn tìm thấy dù chỉ 1 cặp đoạn thẳng cắt nhau thì ta vẫn thực hiện được bước gỡ chéo tiếp theo. Vậy khi quá trình dừng lại, trên mặt phẳng chắc chắn còn đúng <b><code>0</code> cặp đoạn thẳng cắt nhau</b>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử nghiệm trên hình chữ nhật <code>3 × 4</code> với 2 điểm Đỏ <code>R<sub>1</sub>(0, 0), R<sub>2</sub>(0, 4)</code> và 2 điểm Xanh <code>B<sub>1</sub>(3, 4), B<sub>2</sub>(3, 0)</code>: ban đầu nối hai đường chéo <code>R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>B<sub>2</sub></code> cắt nhau tại tâm có tổng độ dài <code>5 + 5 = 10</code>; sau 1 bước gỡ chéo thành hai cạnh ngang song song <code>R<sub>1</sub>B<sub>2</sub></code> và <code>R<sub>2</sub>B<sub>1</sub></code> có tổng độ dài giảm xuống <code>3 + 3 = 6 &lt; 10</code> và còn đúng <code>0</code> giao điểm! Vậy đáp số khi dừng lại là <b>0</b> cặp cắt nhau.</p>
    `,
    secondWayHtml: `
      <p><b>Liên hệ với Nguyên lý Cực hạn Toàn cục (Chứng minh sự tồn tại cấu hình 0 giao điểm chỉ trong 2 dòng):</b></p>
      <p><b>Bước 1 (Khi bài toán chỉ hỏi "Có tồn tại cách nối 6 cặp Đỏ – Xanh không cắt nhau không?"):</b> Trong các đề thi Học sinh giỏi cổ điển, nếu chỉ cần chứng minh tồn tại ít nhất một cách nối không có giao điểm nào, ta dùng thẳng <b>Nguyên lý Cực hạn</b>: xét tập hợp hữu hạn gồm tất cả <code>6! = 720</code> cách nối cặp 1–1 giữa 6 điểm Đỏ và 6 điểm Xanh, rồi chọn ra <b>cách nối có tổng độ dài 6 đoạn thẳng <code>L</code> nhỏ nhất</b> trong 720 cách đó!</p>
      <p><b>Bước 2 (Phản chứng tức thì):</b> Cách nối có <code>L</code> nhỏ nhất ấy chắc chắn phải có <b>0</b> cặp đoạn thẳng cắt nhau — bởi vì nếu nó vẫn còn 1 cặp cắt nhau <code>R<sub>1</sub>B<sub>1</sub></code> và <code>R<sub>2</sub>B<sub>2</sub></code>, phép gỡ chéo thành <code>R<sub>1</sub>B<sub>2</sub>, R<sub>2</sub>B<sub>1</sub></code> sẽ tạo ra một cách nối mới có tổng độ dài còn nhỏ hơn cả mức nhỏ nhất (vô lý!). Điều tuyệt vời của thuật toán gỡ chéo trong Đề 3 là nó cho thấy: không cần đi vét cạn cả <code>720</code> cách để tìm cực tiểu toàn cục, bạn cứ gỡ chéo cục bộ theo bất kỳ thứ tự nào cũng luôn về đích <b>0</b> cặp cắt nhau!</p>
    `
  });

  upgradeExam('313-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Hãy hình dung mỗi mối quen biết hai chiều giữa hai học sinh như <b>một sợi chỉ nối giữa hai em</b>: đề cho mỗi em cầm trong tay tối đa <code>3</code> sợi chỉ (quen <code>≤ 3</code> bạn). Khi chia 30 em vào hai phòng A và B, một sợi chỉ gọi là <b>"sợi chỉ cùng phòng"</b> nếu cả hai bạn ở hai đầu sợi chỉ đang đứng chung trong phòng A hoặc chung trong phòng B (ký hiệu tổng số sợi chỉ cùng phòng của cả trại là <code>E<sub>chung</sub></code>).</p>
      <p><b>Câu hỏi mở đường:</b> Có hai câu hỏi hóc búa cần giải quyết: (1) Nhỡ em X chuyển sang phòng B làm bạn của X ở phòng B bị quá tải lại chuyển sang A, cứ đuổi nhau qua lại mãi không bao giờ kết thúc thì sao? (2) Khi kết thúc, liệu số người quen cùng phòng tối đa là <code>1</code> hay giảm về tận <code>0</code>?</p>
      <p><b>Chìa khóa mở bài toán:</b> Mỗi lần chuyển một em đang có <code>≥ 2</code> người quen cùng phòng sang phòng kia (nơi em đó chỉ có tối đa <code>3 − 2 = 1</code> người quen!), tổng số sợi chỉ cùng phòng <code>E<sub>chung</sub></code> luôn <b>giảm đi ít nhất <code>1</code> sợi</b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập đại lượng Đơn biến nguyên không âm <code>E<sub>chung</sub></code> để chứng minh quy trình chắc chắn dừng):</b> Gọi <code>E<sub>chung</sub></code> là tổng số cặp học sinh quen nhau hiện đang ở <b>cùng một phòng</b> (tính gộp cả các cặp quen nhau trong phòng A lẫn các cặp quen nhau trong phòng B). Toàn trại có <code>30</code> học sinh, mỗi em quen tối đa <code>3</code> người nên tổng số cặp quen nhau của toàn trại không vượt quá <code>(30 × 3) ÷ 2 = 45</code> cặp ⇒ lúc bắt đầu ta luôn có số tự nhiên hữu hạn <code>0 ≤ E<sub>chung</sub> ≤ 45</code>.</p>
      <p><b>Bước 2 (Tính độ thay đổi của <code>E<sub>chung</sub></code> trong một lượt điều chuyển học sinh <code>u</code>):</b> Giả sử tại một bước, học sinh <code>u</code> đang có <code>a</code> người quen ở cùng phòng hiện tại (theo điều kiện bị chuyển thì <b><code>a ≥ 2</code></b>) và có <code>b</code> người quen ở phòng bên kia. Vì tổng số người quen của <code>u</code> là <code>a + b ≤ 3</code>, nên từ <code>a ≥ 2</code> suy ra ngay ở phòng bên kia <code>u</code> chỉ có <b><code>b ≤ 3 − 2 = 1</code></b> người quen! Khi chuyển riêng mình <code>u</code> sang phòng bên kia:</p>
      <div class="math-block">Số cặp cùng phòng mất đi = a ≥ 2; &nbsp; Số cặp cùng phòng mới sinh ra = b ≤ 1 &nbsp;⇒&nbsp; ΔE<sub>chung</sub> = b − a ≤ 1 − 2 = −1</div>
      <p><b>Bước 3 (Kết luận quy trình dừng hữu hạn và xác định mức tối đa tại điểm dừng):</b></p>
      <ul>
        <li>Vì các học sinh khác đứng yên nên mọi cặp quen không dính tới <code>u</code> không đổi trạng thái; do đó tổng số cặp quen cùng phòng <code>E<sub>chung</sub></code> luôn <b>giảm đi ít nhất <code>1</code> đơn vị</b> sau mỗi lượt chuyển phòng!</li>
        <li>Một số tự nhiên xuất phát từ <code>≤ 45</code> mà mỗi bước giảm ít nhất <code>1</code> và không bao giờ âm (<code>E<sub>chung</sub> ≥ 0</code>) thì bắt buộc phải dừng lại sau tối đa <b><code>45</code> lượt chuyển</b> (tuyệt đối không thể lặp vòng vô tận!).</li>
        <li>Khi quy trình kết thúc, theo định nghĩa không còn bất kỳ học sinh nào ở chung phòng với từ <code>2</code> người quen trở lên, nên mỗi học sinh chỉ có thể có <code>0</code> hoặc <code>1</code> người quen cùng phòng (tức tối đa không vượt quá <code>1</code>).</li>
        <li><b>Chỉ ra trường hợp thực tế bắt buộc đạt mức <code>1</code> (không thể ép xuống <code>0</code>):</b> Xét cấu hình trong 30 học sinh có một nhóm <code>4</code> bạn thân <code>{X, Y, Z, T}</code> đôi một quen biết tất cả nhau (mỗi bạn trong nhóm này quen đúng <code>3</code> bạn kia và không quen ai khác ngoài nhóm — hoàn toàn thỏa mãn đề bài!). Khi xếp 4 bạn này vào 2 phòng A và B, theo Nguyên lý Dirichlet không thể tránh khỏi có ít nhất 2 bạn chung phòng; cụ thể khi phòng A chứa <code>{X, Y}</code> và phòng B chứa <code>{Z, T}</code> thì quy trình dừng lại và mỗi bạn trong nhóm này có đúng <b><code>1</code> người quen</b> ở cùng phòng!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên nhóm 4 bạn đôi một quen nhau <code>{X, Y, Z, T}</code> nếu ban đầu lỡ xếp cả 4 vào phòng A (<code>E<sub>chung</sub> = 6</code>): lượt 1 chuyển <code>X</code> sang B (<code>E<sub>chung</sub></code> giảm <code>0 − 3 = −3</code> còn <code>3</code>); lượt 2 chuyển <code>Y</code> từ A (đang quen Z, T: <code>a = 2</code>) sang B (chỉ quen X: <code>b = 1</code>) làm <code>E<sub>chung</sub></code> giảm <code>1 − 2 = −1</code> còn <code>2</code> và dừng ngay với mỗi người có đúng <code>1</code> người quen cùng phòng! Vậy đáp số là <b>1</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Góc nhìn Tối ưu toàn cục: Bài toán Lát cắt Cực đại (Max-Cut) trên Đồ thị:</b></p>
      <p><b>Bước 1 (Chứng minh sự tồn tại cách chia 2 phòng thỏa mãn bằng Nguyên lý Cực hạn):</b> Với 30 học sinh và 2 phòng A, B, tổng cộng có hữu hạn <code>2<sup>30</sup></code> cách phân phòng khác nhau. Hãy xét <b>cách phân phòng tốt nhất</b> — tức là cách phân phòng có <b>nhiều cặp người quen ở KHÁC phòng nhau nhất</b> (tương đương với việc có ít cặp người quen ở CÙNG phòng <code>E<sub>chung</sub></code> nhất)!</p>
      <p><b>Bước 2 (Kiểm tra tính chất tại cách phân phòng tốt nhất đó):</b> Tại cách phân phòng cực tiểu hóa <code>E<sub>chung</sub></code>, không thể nào tồn tại một học sinh <code>u</code> có từ <code>2</code> người quen trở lên ở cùng phòng — bởi nếu có, chỉ cần bước <code>u</code> sang phòng đối diện thì số cặp quen khác phòng sẽ tăng thêm <code>a − b ≥ 2 − 1 = +1</code>, phá vỡ kỷ lục lớn nhất! Quy trình chuyển từng người trong đề bài thực chất chính là <i>Thuật toán Leo đồi cục bộ (Local Search)</i> trong Tin học, luôn kết thúc tại một điểm cân bằng mà số người quen tối đa cùng phòng là <b>1</b>.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 314 (L8 • CĐ 07): ĐỊNH LÝ EULER V − E + F = 2 & ĐỒ THỊ PHẲNG
     ========================================================================== */

  upgradeExam('314-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Định lý đa diện Euler <code>V − E + F = 2</code></b> phát biểu rằng với mọi khối đa diện lồi khép kín (như khối lập phương, quả bóng đá...), lấy <code>Số Đỉnh (V) − Số Cạnh (E) + Số Mặt (F)</code> luôn luôn bằng <code>2</code>! (Thử ngay trên viên xúc xắc lập phương: <code>8 đỉnh − 12 cạnh + 6 mặt = 2</code>!). Ngoài ra cần nhớ phép <b>Đếm hai cách khi khâu da</b>: mỗi đường chỉ khâu (<code>1</code> cạnh <code>E</code>) ráp mép của đúng <code>2</code> miếng da, và mỗi ngã ba góc khâu (<code>1</code> đỉnh <code>V</code>) chụm góc của đúng <code>3</code> miếng da!</p>
      <p><b>Câu hỏi mở đường:</b> Đọc đề bài bạn sẽ thấy <b>đề không hề cho biết tổng cộng trên quả bóng có bao nhiêu miếng da, bao nhiêu đỉnh hay bao nhiêu cạnh</b>! Nhiều bạn bối rối vì "chẳng có con số tổng nào để bám vào cả"!</p>
      <p><b>Chìa khóa mở bài toán:</b> Chính số <code>2</code> bất biến trong <code>V − E + F = 2</code> sẽ tự làm triệt tiêu ẩn <code>h</code> (số lục giác Trắng) để ép cứng số ngũ giác Đen <b><code>p = 12</code></b>! Có <code>p = 12</code> rồi thì đếm số đường khâu Đen – Trắng <code>5p = 3h</code> ra ngay <code>h = 20</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn Số Mặt <code>F</code>, Số Cạnh <code>E</code> và Số Đỉnh <code>V</code> theo <code>p</code> miếng Đen và <code>h</code> miếng Trắng):</b> Gọi <code>p</code> là số miếng Ngũ giác đều màu Đen (mỗi miếng có <code>5</code> cạnh và <code>5</code> góc đỉnh) và <code>h</code> là số miếng Lục giác đều màu Trắng (mỗi miếng có <code>6</code> cạnh và <code>6</code> góc đỉnh):</p>
      <ul>
        <li>Tổng số mặt của khối đa diện quả bóng là: <code>F = p + h</code>.</li>
        <li>Nếu tháo rời toàn bộ các miếng da ra trải trên bàn, tổng số mép cạnh rời (cũng bằng tổng số góc nhọn rời) là <code>5p + 6h</code>.</li>
        <li>Khi khâu thành quả bóng kín: cứ <code>2</code> mép cạnh rời khâu chập vào nhau thành <code>1</code> cạnh của quả bóng nên <code>2E = 5p + 6h ⇒ E = ${frac('5p + 6h', '2')}</code>.</li>
        <li>Theo quy tắc (1) của đề, tại mỗi đỉnh khâu trên bóng có đúng <code>3</code> miếng da chụm góc lại nên <code>3V = 5p + 6h ⇒ V = ${frac('5p + 6h', '3')}</code>.</li>
      </ul>
      <p><b>Bước 2 (Thay vào công thức Euler <code>V − E + F = 2</code> để giải tìm số ngũ giác Đen <code>p</code>):</b> Thay ba biểu thức <code>V, E, F</code> vừa lập ở Bước 1 vào hằng đẳng thức Euler:</p>
      <div class="math-block">${frac('5p + 6h', '3')} − ${frac('5p + 6h', '2')} + (p + h) = 2 &nbsp;⇔&nbsp; ${frac('2(5p + 6h) − 3(5p + 6h) + 6(p + h)', '6')} = 2 &nbsp;⇔&nbsp; ${frac('p', '6')} = 2 &nbsp;⇒&nbsp; p = 12</div>
      <p><b>Bước 3 (Kiểm tra dòng khử <code>h</code> và đếm đường khâu Đen – Trắng để tìm <code>h</code>):</b></p>
      <ul>
        <li><i>Chi tiết phép thu gọn tử số ở Bước 2:</i> Phá ngoặc trên tử số ta có <code>10p + 12h − 15p − 18h + 6p + 6h = (10 − 15 + 6)p + (12 − 18 + 6)h = 1p + 0h = p</code>! Ẩn <code>h</code> tự triệt tiêu hoàn toàn, cho <code>p = 6 × 2 = 12</code> miếng Ngũ giác Đen!</li>
        <li><i>Đếm hai cách trên các đường khâu nối giữa miếng Đen và miếng Trắng:</i> Gọi <code>M</code> là tổng số đường khâu ngăn cách một bên là miếng Đen, một bên là miếng Trắng.
          <br/>– Theo quy tắc (2), mỗi miếng Đen trong <code>12</code> miếng Đen có cả <code>5</code> cạnh đều khâu với miếng Trắng ⇒ đếm từ phía Đen có <code>M = 12 × 5 = 60</code> đường khâu Đen – Trắng.
          <br/>– Theo quy tắc (3), mỗi miếng Trắng trong <code>h</code> miếng Trắng có đúng <code>3</code> cạnh khâu với miếng Đen (3 cạnh kia khâu với Trắng) ⇒ đếm từ phía Trắng có <code>M = 3 × h</code> đường khâu Đen – Trắng.</li>
        <li>Đối chiếu hai cách đếm cùng một tập đường khâu: <code>3h = 60 ⇒ h = 60 ÷ 3 = 20</code> miếng Lục giác Trắng!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>p = 12</code> và <code>h = 20</code> ngược lại để tính toàn bộ quả bóng: tổng số mặt <code>F = 12 + 20 = 32</code>; tổng cạnh rời <code>5 × 12 + 6 × 20 = 180</code> ⇒ số cạnh trên bóng <code>E = 180 ÷ 2 = 90</code> và số đỉnh trên bóng <code>V = 180 ÷ 3 = 60</code> (chính là cấu trúc 60 nguyên tử Carbon của phân tử <code>C<sub>60</sub></code> Fullerene!). Kiểm tra công thức Euler: <code>V − E + F = 60 − 90 + 32 = 2</code> khớp 100%! Vậy quả bóng có chính xác <b>20</b> miếng da Lục giác màu Trắng.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Rút tỉ số <code>p = ${frac('3', '5')}h</code> ngay từ đầu rồi giải phương trình 1 ẩn duy nhất <code>h</code>:</b></p>
      <p><b>Bước 1 (Biểu diễn <code>p</code> theo <code>h</code> trước):</b> Đếm số đường khâu chung giữa một miếng Đen và một miếng Trắng: mỗi miếng trong <code>p</code> miếng Đen có <code>5</code> cạnh kề Trắng, còn mỗi miếng trong <code>h</code> miếng Trắng có <code>3</code> cạnh kề Đen, nên <code>5p = 3h ⇔ p = ${frac('3', '5')}h</code>. Khi đó tổng số mép cạnh rời tính gọn hoàn toàn theo <code>h</code> là: <code>5p + 6h = 3h + 6h = 9h</code>!</p>
      <p><b>Bước 2 (Thay thẳng vào <code>V − E + F = 2</code>):</b> Ta có ngay <code>V = 9h ÷ 3 = 3h</code>; <code>E = 9h ÷ 2 = ${frac('9', '2')}h</code>; và <code>F = p + h = ${frac('3', '5')}h + h = ${frac('8', '5')}h</code>. Thay vào <code>V − E + F = 2</code> và quy đồng mẫu số chung <code>10</code>:</p>
      <p><code>3h − ${frac('9', '2')}h + ${frac('8', '5')}h = 2 ⇔ ${frac('30h − 45h + 16h', '10')} = 2 ⇔ ${frac('1', '10')}h = 2 ⇔ h = 10 × 2 =</code> <b>20</b> miếng Lục giác Trắng!</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Hình học Không gian trực quan: Chặt 12 đỉnh của Khối 20 mặt đều (Truncated Icosahedron):</b></p>
      <p><b>Bước 1 (Xét khối đa diện đều gốc gồm 20 mặt tam giác đều):</b> Trong 5 khối đa diện đều Platon cổ điển, <b>Khối 20 mặt đều (Icosahedron)</b> được ghép bởi đúng <code>F<sub>0</sub> = 20</code> mặt là các tam giác đều bằng nhau, tại mỗi đỉnh có đúng <code>5</code> mặt tam giác chụm vào. Tổng số cạnh rời của 20 tam giác là <code>20 × 3 = 60</code>, nên khối gốc có <code>E<sub>0</sub> = 60 ÷ 2 = 30</code> cạnh và <code>V<sub>0</sub> = 60 ÷ 5 = 12</code> đỉnh (kiểm tra Euler: <code>12 − 30 + 20 = 2</code>).</p>
      <p><b>Bước 2 (Gọt phẳng <code>1/3</code> đầu mút tại cả 12 đỉnh):</b> Khi dùng mặt phẳng cắt gọt đều tại mỗi đỉnh trong <code>12</code> đỉnh bậc 5 của khối 20 mặt đều: mỗi đỉnh có 5 cạnh tỏa ra sẽ biến thành <code>1</code> mặt <b>Ngũ giác đều màu Đen</b> (sinh ra <code>12</code> mặt Đen); đồng thời mỗi mặt trong <code>20</code> mặt tam giác đều cũ bị cắt bay 3 góc nhọn sẽ biến thành <code>1</code> mặt <b>Lục giác đều màu Trắng</b> (3 cạnh mới kề Đen xen kẽ 3 cạnh cũ kề Trắng!). Do đó quả bóng đá có chính xác <b>20</b> miếng Lục giác Trắng.</p>
    `
  });

  upgradeExam('314-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Một mạng cáp vẽ trên mặt đất phẳng không có hai sợi cáp nào bắt chéo qua nhau ở ngoài trạm, không có cáp nối 1 trạm với chính nó và hai trạm tối đa 1 cáp được gọi là <b>Đồ thị phẳng đơn</b>. Công thức Euler <b><code>V − E + F = 2</code></b> vẫn đúng nguyên vẹn cho mọi đồ thị phẳng liên thông: <code>V</code> là số trạm (đỉnh), <code>E</code> là số tuyến cáp (cạnh), và <code>F</code> là số vùng mặt đất bị chia ra — <b>lưu ý cực kỳ quan trọng: <code>F</code> phải đếm cả <code>1</code> vùng đất mênh mông bao bên ngoài cùng</b>!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu không cấm cắt nhau, <code>12</code> trạm có thể nối đôi một tất cả tới ${binom('12', '2')} = <code>66</code> tuyến cáp! Khi cấm cắt nhau, nếu chỉ ngồi vẽ chấm tròn trên giấy nháp rồi tự nối tay, có bạn nối được 26 cáp đã tắc đường, có bạn nối được 29 cáp vẫn chưa biết đã đạt kỷ lục tối đa chưa!</p>
      <p><b>Chìa khóa mở bài toán:</b> Mỗi vùng phẳng (kể cả vùng ngoài cùng) phải được khép kín bởi <b>ít nhất <code>3</code> tuyến cáp</b>, dẫn tới <code>3F ≤ 2E</code>. Thay vào Euler khóa trần <code>E ≤ 3V − 6 = 30</code> và đạt được khi chia toàn bộ thành lưới tam giác!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập bất đẳng thức liên hệ giữa số vùng <code>F</code> và số tuyến cáp <code>E</code>):</b> Để lắp được nhiều tuyến cáp nhất mà không cắt nhau, mạng lưới chắc chắn phải nối liền một khối liên thông (bởi nếu mạng còn tách làm 2 cụm rời nhau thì ta luôn kẻ thêm được ít nhất 1 tuyến cáp thẳng nối hai cụm đó mà không cắt cáp nào!). Gọi <code>F</code> là tổng số vùng phẳng được chia ra bởi mạng cáp (bao gồm các ô đa giác bên trong cộng với <code>1</code> vùng vô hạn bao quanh bên ngoài):</p>
      <ul>
        <li>Vì giữa hai trạm bất kỳ có tối đa <code>1</code> tuyến cáp (không có vòng 1 cạnh hay 2 cạnh cong song song), nên đường biên khép kín của mỗi vùng trong <code>F</code> vùng (kể cả biên ngoài cùng, với <code>V = 12 ≥ 3</code>) đều phải gồm <b>ít nhất <code>3</code> tuyến cáp</b>!</li>
        <li>Nếu ta đi dọc theo biên của từng vùng để đếm số cạnh biên rồi cộng cả <code>F</code> vùng lại, tổng số lượt đếm phải lớn hơn hoặc bằng <code>3 × F</code>. Mặt khác, mỗi tuyến cáp trên mặt phẳng chỉ nằm làm vách ngăn giữa tối đa <code>2</code> vùng hai bên nó (được đếm nhiều nhất <code>2</code> lần), nên <code>3F ≤ 2E ⇔ F ≤ ${frac('2', '3')}E</code>.</li>
      </ul>
      <p><b>Bước 2 (Thay vào Định lý Đồ thị phẳng Euler <code>V − E + F = 2</code> tìm cận trên của <code>E</code>):</b> Thay đánh giá <code>F ≤ ${frac('2', '3')}E</code> vào công thức Euler với <code>V = 12</code> trạm:</p>
      <div class="math-block">2 = V − E + F ≤ V − E + ${frac('2', '3')}E = V − ${frac('1', '3')}E &nbsp;⇔&nbsp; ${frac('1', '3')}E ≤ V − 2 &nbsp;⇔&nbsp; E ≤ 3V − 6 = 3 × 12 − 6 = 30</div>
      <p><b>Bước 3 (Xây dựng sơ đồ lắp cáp thực tế đạt đúng kỷ lục <code>30</code> tuyến cáp không giao nhau):</b> Để khẳng định số tuyến cáp tối đa thực sự bằng <code>30</code> (chứ không phải nhỏ hơn 30), ta chỉ ra cách lắp cụ thể để mọi vùng (cả vùng ngoài) đều là tam giác:</p>
      <ul>
        <li><b>Khởi tạo <code>3</code> trạm đầu tiên (<code>T<sub>1</sub>, T<sub>2</sub>, T<sub>3</sub></code>):</b> Nối thành một tam giác lớn bao ngoài cùng ⇒ đã lắp <b><code>3</code></b> tuyến cáp.</li>
        <li><b>Lắp lần lượt <code>9</code> trạm còn lại (từ <code>T<sub>4</sub></code> đến <code>T<sub>12</sub></code>):</b> Đặt trạm <code>T<sub>4</sub></code> vào bên trong lòng tam giác <code>△T<sub>1</sub>T<sub>2</sub>T<sub>3</sub></code> rồi nối thẳng <code>T<sub>4</sub></code> tới cả 3 đỉnh <code>T<sub>1</sub>, T<sub>2</sub>, T<sub>3</sub></code> (thêm <code>3</code> cáp mới, chia lòng tam giác thành 3 tam giác nhỏ rời nhau). Tiếp theo đặt <code>T<sub>5</sub></code> vào lòng một tam giác nhỏ rồi lại nối tới 3 đỉnh của tam giác nhỏ đó (thêm <code>3</code> cáp mới)...</li>
        <li>Cứ lặp lại đúng <code>9</code> lần cho <code>9</code> trạm bên trong: vì mỗi trạm mới nằm trọn trong một miền tam giác trống nên <code>3</code> đoạn cáp thẳng nối ra 3 góc tam giác không bao giờ cắt bất kỳ cáp nào đã có! Tổng số cáp lắp được là: <code>3 + 9 × 3 = 30</code> tuyến cáp.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng công thức <code>E<sub>max</sub> = 3V − 6</code> trên các số trạm nhỏ: với <code>V = 3</code> trạm nối tối đa <code>3(3) − 6 = 3</code> cáp (hình tam giác); với <code>V = 4</code> trạm nối tối đa <code>3(4) − 6 = 6</code> cáp (1 tam giác lớn bọc 1 trạm ở tâm nối ra 3 đỉnh, đủ cả 6 cặp không cắt nhau!). Với <code>V = 12</code> trạm, mạng vừa dựng có <code>F = 1 + 9 × 2 + 1 = 20</code> miền tam giác, thỏa <code>12 − 30 + 20 = 2</code>. Vậy xây dựng được tối đa <b>30</b> tuyến cáp.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Quy nạp Lưới Tam giác hóa phẳng (Không cần dùng công thức Euler vẫn giải gọn 100%):</b></p>
      <p><b>Bước 1 (Nhận xét đặc trưng của cấu hình cực đại số cạnh):</b> Trên một mạng cáp phẳng có số tuyến cáp đạt mức tối đa (<code>V ≥ 3</code>), nếu còn bất kỳ vùng nào (kể cả biên bao ngoài) là tứ giác, ngũ giác... có từ <code>4</code> đỉnh trở lên thì ta luôn có thể kẻ thêm một đường chéo nối hai đỉnh của đa giác đó để tăng thêm cáp mà không cắt cáp cũ! Vậy mạng chỉ đạt tối đa khi <b>mọi vùng trong và biên bao ngoài đều là hình tam giác</b> (gọi là <i>lưới tam giác hóa</i>).</p>
      <p><b>Bước 2 (Đếm tổng góc của tất cả các mặt tam giác bằng hai cách):</b> Giả sử biên ngoài là tam giác <code>ABC</code> và bên trong có <code>V − 3 = 9</code> trạm nội bộ, chia lòng tam giác lớn thành <code>m</code> tam giác con không chồng lấn (mỗi tam giác con có tổng 3 góc bằng <code>180°</code>):</p>
      <ul>
        <li>Tổng tất cả các góc của <code>m</code> tam giác con là <code>m × 180°</code>.</li>
        <li>Mặt khác, các góc này chính là góc quanh <code>9</code> trạm nội bộ (mỗi trạm một vòng tròn đầy <code>360°</code>) cộng với 3 góc ở 3 đỉnh biên <code>A, B, C</code> (tổng <code>180°</code>): <code>m × 180° = 9 × 360° + 180° ⇒ m = 9 × 2 + 1 = 19</code> tam giác con bên trong!</li>
      </ul>
      <p>Cộng thêm <code>1</code> tam giác biên ngoài là <code>20</code> mặt tam giác, mỗi cạnh chung của 2 mặt nên <code>2E = 20 × 3 = 60 ⇒ E =</code> <b>30</b> tuyến cáp!</p>
    `
  });

  upgradeExam('314-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Điều kiện <b>"không có 3 dây cung nào đồng quy bên trong hình tròn"</b> nghĩa là không có bất kỳ điểm nào trong lòng hình tròn có từ 3 dây cung trở lên cùng đi qua — mỗi giao điểm bên trong chỉ là chỗ cắt chữ <code>X</code> của đúng <code>2</code> dây cung! Ta dùng ký hiệu tổ hợp ${binom('n', 'k')} (số cách chọn <code>k</code> điểm từ <code>n</code> điểm), <b>Công thức đồ thị phẳng Euler <code>V − E + F = 2</code></b>, và <b>Bổ đề Bắt tay</b>: <code>2 × (Số cạnh E) = Tổng số đầu dây tỏa ra từ tất cả các đỉnh</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Đây là "cú lừa quy luật" lừng danh nhất thế giới (Chuỗi Moser): với <code>1, 2, 3, 4, 5</code> điểm trên đường tròn, số miền chia ra lần lượt là <code>1, 2, 4, 8, 16</code>! Gần như ai đoán mò cũng đinh ninh tới <code>6</code> điểm sẽ nhân đôi thành <code>32</code> miền — và bị <b>sai mất đúng 1 miền</b>!</p>
      <p><b>Chìa khóa mở bài toán:</b> Cứ chọn <code>4</code> điểm bất kỳ trên vòng tròn sẽ lập thành 1 tứ giác lồi tạo ra duy nhất <code>1</code> giao điểm hai đường chéo bên trong (có ${binom('6', '4')} = <code>15</code> giao điểm!). Đếm chính xác <code>V = 21</code> và <code>E = 51</code> rồi thay vào Euler sẽ cho câu trả lời không thể chệch!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Biến hình vẽ thành Đồ thị phẳng và đếm chính xác tổng số Đỉnh <code>V</code>):</b> Coi toàn bộ đường tròn cùng tất cả <code>${binom('6', '2')} = 15</code> dây cung nối từng cặp trong 6 điểm là một đồ thị phẳng. Các <b>đỉnh</b> của đồ thị này gồm hai nhóm tách biệt:</p>
      <ul>
        <li><b><code>6</code> đỉnh gốc trên vành đường tròn.</b></li>
        <li><b>Các giao điểm nằm bên trong lòng hình tròn:</b> Mỗi giao điểm bên trong được tạo bởi 2 dây cung cắt nhau, mà 2 dây cung cắt nhau bên trong có <code>4</code> đầu mút khác nhau trên đường tròn. Ngược lại, cứ chọn bất kỳ một bộ <code>4</code> điểm nào từ <code>6</code> điểm trên đường tròn, 4 điểm đó tạo thành đúng <code>1</code> tứ giác lồi và hai đường chéo của nó cắt nhau tại <b>duy nhất <code>1</code> giao điểm nằm bên trong</b> (các giao điểm này không trùng nhau vì đề cho không có 3 dây cung đồng quy!). Vậy số đỉnh nội bộ đúng bằng số cách chọn 4 điểm từ 6 điểm: <code>${binom('6', '4')} = ${frac('6 × 5', '1 × 2')} = 15</code> đỉnh.</li>
      </ul>
      <p>Tổng số đỉnh của đồ thị phẳng là: <b><code>V = 6 + 15 = 21</code> đỉnh</b>.</p>
      <p><b>Bước 2 (Đếm tổng số Cạnh <code>E</code> bằng Tổng số nhánh tại mỗi đỉnh &amp; Áp dụng Euler):</b> Các cạnh của đồ thị phẳng gồm các đoạn thẳng nhỏ bị chia cắt trên các dây cung cộng với <code>6</code> cung tròn nhỏ trên vành biên:</p>
      <div class="math-block">2E = (15 × 4) + (6 × 7) = 60 + 42 = 102 ⇒ E = 51; &nbsp;&nbsp; F<sub>toàn mặt phẳng</sub> = 2 − V + E = 2 − 21 + 51 = 32 &nbsp;⇒&nbsp; F<sub>trong tròn</sub> = 32 − 1 = 31</div>
      <p><b>Bước 3 (Giải thích chi tiết bậc <code>4</code> và bậc <code>7</code> ở Bước 2 để người mới đọc hiểu ngay 100%):</b></p>
      <ul>
        <li><b>Tại mỗi đỉnh trong <code>15</code> giao điểm nội bộ:</b> Là giao điểm chữ <code>X</code> của đúng 2 dây cung xuyên qua nhau, nên từ đỉnh đó tỏa ra đúng <b><code>4</code> đoạn cạnh</b> (bậc = <code>4</code>) ⇒ đóng góp <code>15 × 4 = 60</code> đầu cạnh.</li>
        <li><b>Tại mỗi đỉnh trong <code>6</code> đỉnh trên đường tròn:</b> Từ mỗi đỉnh này có <code>5</code> dây cung nối sang 5 điểm kia trên đường tròn, cộng thêm <code>2</code> đoạn cung tròn cong chạy dọc theo đường biên tròn về phía bên trái và bên phải, nên tỏa ra đúng <code>5 + 2 =</code> <b><code>7</code> đoạn cạnh</b> (bậc = <code>7</code>) ⇒ đóng góp <code>6 × 7 = 42</code> đầu cạnh.</li>
        <li>Vì mỗi đoạn cạnh có đúng 2 đầu mút, tổng số cạnh là <code>E = (60 + 42) ÷ 2 = 51</code> cạnh.</li>
        <li>Thay <code>V = 21, E = 51</code> vào công thức Euler <code>V − E + F = 2</code> được <code>F = 2 − 21 + 51 = 32</code> miền trên toàn mặt phẳng. Trừ đi <b><code>1</code> miền vô hạn nằm bên ngoài hình tròn</b>, số miền nằm bên trong hình tròn là <code>32 − 1 = 31</code> miền!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra công thức tổng quát <code>1 + ${binom('n', '2')} + ${binom('n', '4')}</code> cho <code>n = 1..6</code>: <code>n = 1 → 1</code>; <code>n = 2 → 1 + 1 + 0 = 2</code>; <code>n = 3 → 1 + 3 + 0 = 4</code>; <code>n = 4 → 1 + 6 + 1 = 8</code>; <code>n = 5 → 1 + 10 + 5 = 16</code>; và đến <code>n = 6</code> cho <code>1 + 15 + 15 = 31</code>! Vậy phần bên trong hình tròn được chia thành đúng <b>31</b> miền rời nhau.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Đếm trực tiếp từng nét vẽ dây cung — Giải thích tận gốc vì sao <code>1, 2, 4, 8, 16</code> lại rẽ sang <code>31</code>!</b></p>
      <p><b>Bước 1 (Theo dõi số miền tăng thêm khi kẻ thêm 1 dây cung mới):</b> Lúc đầu chưa kẻ dây cung nào, lòng hình tròn là <b><code>1</code></b> miền nguyên vẹn. Bây giờ ta lần lượt kẻ từng dây cung một trong tổng số ${binom('6', '2')} = <code>15</code> dây cung. Giả sử dây cung đang kẻ bị các dây cung đã vẽ trước đó cắt tại <code>k</code> giao điểm bên trong: <code>k</code> giao điểm này chia sợi dây cung mới thành <code>k + 1</code> đoạn nhỏ, và <b>mỗi đoạn nhỏ xẻ đôi đúng 1 miền cũ thành 2 miền, làm tổng số miền tăng thêm <code>+(k + 1)</code> miền</b>!</p>
      <p><b>Bước 2 (Cộng gộp qua tất cả 15 dây cung):</b> Mỗi dây cung tự thân đóng góp số <code>+1</code> (tổng cho 15 dây là <code>+15</code>), còn tổng tất cả các số <code>k</code> cộng lại chính là tổng số lần hai dây cung cắt nhau bên trong toàn hình (bằng đúng tổng số giao điểm nội bộ ${binom('6', '4')} = <code>+15</code>!). Vậy tổng số miền luôn là <code>R(n) = 1 + ${binom('n', '2')} + ${binom('n', '4')}</code>. Vì theo Tam giác Pascal <code>1 + ${binom('n', '2')} + ${binom('n', '4')} = ${binom('n−1', '0')} + ${binom('n−1', '1')} + ${binom('n−1', '2')} + ${binom('n−1', '3')}</code> chỉ lấy 4 số hạng đầu của khai triển <code>(1 + 1)<sup>n−1</sup> = 2<sup>n−1</sup></code>: khi <code>n ≤ 5</code> thì <code>n − 1 ≤ 4</code> chưa bị hụt số hạng thứ 5 trở đi nên trùng khít <code>2<sup>n−1</sup></code>; riêng tại <code>n = 6</code> tổng <code>2<sup>5</sup> = 32</code> bị bỏ mất số hạng cuối ${binom('5', '4')} = <code>1</code> nên còn đúng <code>32 − 1 =</code> <b>31</b> miền!</p>
    `
  });

  upgradeExam('314-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Khối lập phương</b> ban đầu (giống hệt khối Rubik hay viên xúc xắc vuông) có <code>8</code> đỉnh góc, <code>12</code> cạnh thẳng và <code>6</code> mặt hình vuông; tại mỗi đỉnh góc luôn có đúng <code>3</code> cạnh và <code>3</code> mặt vuông chụm vào nhau. Khi cưa vát phẳng 1 góc mà <b>các nhát cắt không chạm nhau trên cạnh</b> (chưa chạm tới trung điểm các cạnh), mỗi cạnh cũ bị gọt ngắn hai đầu nhưng ở giữa vẫn còn lại 1 đoạn cạnh! Ta dùng <b>Định lý Euler <code>V − E + F = 2</code></b> để kiểm chứng chéo kết quả không thể sai sót!</p>
      <p><b>Câu hỏi mở đường:</b> Sai lầm rất hay gặp khi tưởng tượng không gian 3 chiều trong đầu là quên cộng lại <code>12</code> đoạn cạnh cũ nằm giữa các mặt bát giác, hoặc đếm nhầm vết cắt ở đỉnh thành hình tứ giác thay vì hình tam giác!</p>
      <p><b>Chìa khóa mở bài toán:</b> Phân tích rõ sự thay đổi tại <b><code>1</code> góc đỉnh</b> rồi nhân lên cho <b><code>8</code> góc đỉnh</b>: mất <code>8</code> đỉnh cũ sinh ra <code>8 × 3 = 24</code> đỉnh mới; thêm <code>8</code> mặt tam giác lên <code>6 + 8 = 14</code> mặt; và thêm <code>8 × 3 = 24</code> cạnh vết cắt lên <code>12 + 24 = 36</code> cạnh!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Quan sát sự biến đổi hình học tại một góc đỉnh khi dùng cưa phẳng cắt vát):</b> Tại mỗi một đỉnh góc của khối lập phương ban đầu có đúng <code>3</code> cạnh xuất phát và <code>3</code> mặt vuông gặp nhau. Khi cưa phẳng cắt rời mẩu chóp nhỏ ở góc đó (chưa tới điểm giữa của các cạnh):</p>
      <ul>
        <li><b>Về Mặt:</b> Lưỡi cưa cắt qua 3 mặt vuông để lộ ra <b><code>1</code> mặt phẳng mới hình tam giác</b>! Đồng thời trên mỗi mặt vuông ban đầu, sau khi bị cưa vát ở cả 4 góc của nó sẽ biến thành một mặt hình 8 cạnh (bát giác).</li>
        <li><b>Về Đỉnh:</b> Đỉnh nhọn cũ bị cắt bỏ hoàn toàn, thay vào đó nhát cưa cắt ngang 3 cạnh tỏa ra từ góc ấy tạo thành <b><code>3</code> đỉnh mới</b>. Vì các nhát cưa ở các góc khác nhau hoàn toàn rời nhau nên các đỉnh mới sinh ra không hề bị chập trùng lên nhau!</li>
        <li><b>Về Cạnh:</b> Quanh chu vi của mỗi mặt cắt tam giác mới xuất hiện thêm <b><code>3</code> đoạn cạnh mới</b>; trong khi mỗi cạnh trong <code>12</code> cạnh cũ của hình lập phương bị gọt bớt hai đầu mút vẫn còn giữ lại nguyên vẹn <code>1</code> đoạn cạnh ở giữa!</li>
      </ul>
      <p><b>Bước 2 (Tính chính xác <code>V, E, F</code> sau cả <code>8</code> nhát cắt góc và lập tổng <code>V + E + F</code>):</b> Nhân quy luật ở Bước 1 cho toàn bộ <code>8</code> góc đỉnh của khối lập phương:</p>
      <div class="math-block">V = 8 × 3 = 24 đỉnh, &nbsp;&nbsp; E = 12 + (8 × 3) = 36 cạnh, &nbsp;&nbsp; F = 6 + 8 = 14 mặt &nbsp;⇒&nbsp; V + E + F = 24 + 36 + 14 = 74</div>
      <p><b>Bước 3 (Kiểm tra tỉ mỉ từng thành phần tránh đếm sót hoặc đếm trùng):</b></p>
      <ul>
        <li><b>Số mặt <code>F = 14</code>:</b> Gồm <code>6</code> mặt hình bát giác (từ 6 mặt vuông gốc) + <code>8</code> mặt hình tam giác (tại 8 góc vừa cưa).</li>
        <li><b>Số đỉnh <code>V = 24</code>:</b> Mỗi cạnh trong <code>12</code> cạnh gốc có hai đầu bị hai nhát cắt đi qua tạo ra đúng <code>2</code> đỉnh mới trên thân cạnh đó ⇒ <code>12 × 2 = 24</code> đỉnh (khớp hoàn toàn với cách đếm theo góc <code>8 × 3 = 24</code> đỉnh!).</li>
        <li><b>Số cạnh <code>E = 36</code>:</b> Gồm <code>12</code> đoạn cạnh gốc còn sót ở giữa + <code>24</code> cạnh biên của 8 mặt cắt tam giác ⇒ <code>12 + 24 = 36</code> cạnh.</li>
        <li>Cộng ba con số lại: <code>24 + 36 + 14 = 74</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Dùng Định lý đa diện Euler <code>V − E + F = 2</code> làm chốt kiểm toán độc lập: thay <code>V = 24, E = 36, F = 14</code> vào ta có <code>24 − 36 + 14 = −12 + 14 = 2</code> (khớp tuyệt đối! Hễ đếm thiếu 12 cạnh cũ ra 24 cạnh sẽ thấy <code>24 − 24 + 14 = 14 ≠ 2</code> phát hiện lỗi sai ngay tức khắc!). Vậy tổng <code>V + E + F</code> của khối đa diện mới bằng <b>74</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Đếm hai cách qua Tổng số cạnh rời của các mặt (Không sợ quên 12 đoạn cạnh giữa!):</b></p>
      <p><b>Bước 1 (Tháo rời các mặt của khối lập phương cụt để đếm tổng số cạnh rời):</b> Chỉ cần nhìn mặt ngoài của khối mới rất dễ thấy nó gồm đúng <code>F = 6 + 8 = 14</code> mặt: cụ thể là <code>6</code> mặt hình bát giác (8 cạnh) và <code>8</code> mặt hình tam giác (3 cạnh). Nếu tháo rời 14 tấm mặt này ra, tổng số mép cạnh rời của chúng là: <code>(6 × 8) + (8 × 3) = 48 + 24 = 72</code> mép cạnh!</p>
      <p><b>Bước 2 (Suy thẳng ra <code>E</code> và <code>V</code> bằng một phép chia):</b></p>
      <ul>
        <li>Trên một khối đa diện khép kín, mỗi cạnh là đường giao chung của đúng <code>2</code> mặt kề nhau, nên số cạnh bắt buộc là <code>E = 72 ÷ 2 = 36</code> cạnh!</li>
        <li>Tại mỗi đỉnh mới của khối lập phương cụt, có đúng <code>2</code> mặt bát giác và <code>1</code> mặt tam giác chụm góc vào nhau (tức mỗi đỉnh là nơi gặp nhau của đúng <code>3</code> góc mặt!), nên số đỉnh bắt buộc là <code>V = 72 ÷ 3 = 24</code> đỉnh!</li>
      </ul>
      <p>Cộng lại: <code>V + E + F = 24 + 36 + 14 =</code> <b>74</b> (nhanh gọn và miễn nhiễm 100% với lỗi nhìn sót hình không gian!).</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 315 (L8 • CĐ 02): THUẬT TOÁN EUCLID & BẤT BIẾN ƯCLN
     ========================================================================== */

  upgradeExam('315-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b><code>ƯCLN(A, B)</code></b> (Ước chung lớn nhất) là số nguyên dương lớn nhất mà cả <code>A</code> lẫn <code>B</code> đều chia hết cho nó (ví dụ <code>ƯCLN(12, 18) = 6</code>; còn nếu <code>ƯCLN(A, B) = 1</code> thì hai số chỉ cùng chia hết cho <code>1</code>, gọi là <i>hai số nguyên tố cùng nhau</i>, khi đó phân số ${frac('A', 'B')} là phân số tối giản!). Ký hiệu <code>BCNN(21, 14)</code> là Bội chung nhỏ nhất của <code>21</code> và <code>14</code> (bằng <code>42</code>), và dấu <code>⋮</code> nghĩa là "chia hết cho".</p>
      <p><b>Câu hỏi mở đường:</b> Nếu thay <code>n = 2026</code> vào để phân tích thủ công hai số lớn <code>42550</code> và <code>28367</code> ra thừa số nguyên tố thì rất lâu, mà còn không chứng minh được bài toán tổng quát cho mọi số tự nhiên <code>n</code> như đề thi IMO 1959 đầu tiên trong lịch sử!</p>
      <p><b>Chìa khóa mở bài toán:</b> Mọi ước chung <code>d</code> của <code>A = 21n + 4</code> và <code>B = 14n + 3</code> đều phải chia hết hiệu các bội của chúng! Vì <code>BCNN(21, 14) = 42</code>, ta nhân <code>A</code> với <code>2</code> và nhân <code>B</code> với <code>3</code> để cả hai cùng có <b><code>42n</code></b> rồi trừ khử sạch chữ <code>n</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Khám phá quy luật và lý giải vì sao chọn hệ số nhân <code>2</code> và <code>3</code>):</b> Thử nhanh với vài giá trị <code>n</code> nhỏ: khi <code>n = 0</code> ta có <code>ƯCLN(4, 3) = 1</code>; khi <code>n = 1</code> ta có <code>ƯCLN(25, 17) = 1</code>. Để chứng minh <code>d = ƯCLN(21n + 4, 14n + 3)</code> luôn bằng <code>1</code> với mọi số tự nhiên <code>n</code>, ta dựa trên tính chất chia hết từ gốc: nếu số nguyên dương <code>d</code> là ước chung của <code>A</code> và <code>B</code> (tức <code>A ⋮ d</code> và <code>B ⋮ d</code>), thì mọi bội nguyên <code>x × A</code> và <code>y × B</code> cũng chia hết cho <code>d</code>, dẫn tới hiệu <code>y × B − x × A</code> bắt buộc chia hết cho <code>d</code>!</p>
      <ul>
        <li><b>Vì sao lại nhân biểu thức thứ nhất với <code>2</code> và biểu thức thứ hai với <code>3</code>?</b> Nhìn vào hệ số đi kèm chữ <code>n</code> là <code>21 = 3 × 7</code> và <code>14 = 2 × 7</code>. Bội chung nhỏ nhất của chúng là <code>BCNN(21, 14) = 2 × 3 × 7 = 42</code>! Muốn đưa cả hai lên cùng <code>42n</code> để trừ triệt tiêu hết chữ <code>n</code>, ta nhân <code>(21n + 4)</code> với <code>42 ÷ 21 = 2</code> và nhân <code>(14n + 3)</code> với <code>42 ÷ 14 = 3</code>!</li>
      </ul>
      <p><b>Bước 2 (Thực hiện phép nhân khử chữ <code>n</code> trung tâm):</b> Gọi <code>d = ƯCLN(21n + 4, 14n + 3)</code> (với <code>d</code> là số nguyên dương, <code>d ≥ 1</code>):</p>
      <div class="math-block">3(14n + 3) − 2(21n + 4) = (42n + 9) − (42n + 8) = 1 &nbsp;⋮&nbsp; d</div>
      <p><b>Bước 3 (Trình bày tuần tự từng dòng suy luận chia hết và chốt giá trị <code>d</code>):</b></p>
      <ul>
        <li>Vì <code>d</code> là ước chung của <code>21n + 4</code> và <code>14n + 3</code> nên <code>(21n + 4) ⋮ d</code> và <code>(14n + 3) ⋮ d</code>.</li>
        <li>Nhân biểu thức thứ hai với <code>3</code>: suy ra <code>3(14n + 3) = 42n + 9</code> chia hết cho <code>d</code>.</li>
        <li>Nhân biểu thức thứ nhất với <code>2</code>: suy ra <code>2(21n + 4) = 42n + 8</code> chia hết cho <code>d</code>.</li>
        <li>Trừ hai số cùng chia hết cho <code>d</code>: suy ra hiệu <code>(42n + 9) − (42n + 8) = 42n + 9 − 42n − 8 = 1</code> phải chia hết cho <code>d</code>!</li>
        <li>Số nguyên dương duy nhất mà <code>1</code> chia hết chỉ có chính số <code>1</code> ⇒ bắt buộc <code>d = 1</code>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay giá trị cụ thể <code>n = 2026</code> của đề bài: <code>A = 21 × 2026 + 4 = 42550</code> và <code>B = 14 × 2026 + 3 = 28367</code>. Kiểm tra đẳng thức: <code>3 × 28367 − 2 × 42550 = 85101 − 85100 = 1</code>, khẳng định 100% hai số này không thể có ước chung nguyên dương nào lớn hơn <code>1</code> (và phân số ${frac('21n + 4', '14n + 3')} luôn tối giản với mọi <code>n</code>). Vậy ước chung lớn nhất cần tìm bằng <b>1</b>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Thuật toán Trừ liên tiếp của Euclid (Không cần tìm trước BCNN hay hệ số nhân!):</b></p>
      <p><b>Bước 1 (Tính chất bảo toàn hai chiều của Euclid):</b> Với hai số nguyên bất kỳ <code>X, Y</code>, tập hợp các ước chung của <code>(X, Y)</code> trùng khít 100% với tập hợp các ước chung của <code>(Y, X − Y)</code>, nên <code>ƯCLN(X, Y) = ƯCLN(Y, X − q × Y)</code> với mọi số nguyên <code>q</code>. Ta cứ lấy biểu thức có hệ số của <code>n</code> lớn hơn trừ đi biểu thức nhỏ hơn từng nấc một:</p>
      <ul>
        <li><b>Nấc 1:</b> Lấy <code>(21n + 4) − (14n + 3) = 7n + 1</code> ⇒ <code>ƯCLN(21n + 4, 14n + 3) = ƯCLN(14n + 3, 7n + 1)</code>.</li>
        <li><b>Nấc 2:</b> Thấy <code>14n</code> gấp đúng <code>2</code> lần <code>7n</code>, ta lấy <code>(14n + 3) − 2(7n + 1) = 14n + 3 − 14n − 2 = 1</code>!</li>
      </ul>
      <p><b>Bước 2:</b> Suy ra <code>ƯCLN(14n + 3, 7n + 1) = ƯCLN(7n + 1, 1) =</code> <b>1</b> (đẳng thức hai chiều hoàn chỉnh với mọi <code>n</code>).</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Khai triển Phân số liên tục (Continued Fraction) chứng minh phân số tự tối giản:</b></p>
      <p><b>Bước 1 (Tách phần nguyên từ ngoài vào trong):</b> Một phân số ${frac('P', 'Q')} có tử và mẫu nguyên dương là tối giản khi và chỉ khi <code>ƯCLN(P, Q) = 1</code>. Ta thực hiện chia tử cho mẫu liên tiếp:</p>
      <p><code>${frac('21n + 4', '14n + 3')} = 1 + ${frac('7n + 1', '14n + 3')} = 1 + ${frac('1', frac('14n + 3', '7n + 1'))} = 1 + ${frac('1', '2 + ' + frac('1', '7n + 1'))}</code>.</p>
      <p><b>Bước 2 (Quy nạp ngược từ tầng trong cùng ra ngoài):</b> Ở tầng trong cùng, phân số <code>${frac('1', '7n + 1')}</code> có tử số bằng <code>1</code> nên hiển nhiên tối giản (<code>ƯCLN(1, 7n + 1) = 1</code>). Cộng thêm <code>2</code> thành <code>${frac('14n + 3', '7n + 1')}</code> vẫn tối giản, nghịch đảo thành <code>${frac('7n + 1', '14n + 3')}</code> vẫn tối giản, rồi cộng thêm <code>1</code> ra phân số gốc <code>${frac('21n + 4', '14n + 3')}</code> chắc chắn tối giản tuyệt đối ⇒ <code>ƯCLN(21n + 4, 14n + 3) =</code> <b>1</b>.</p>
    `
  });

  upgradeExam('315-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Ký hiệu <code>d<sub>n</sub> = ƯCLN(A, B)</code> là ước chung lớn nhất của hai số hạng liên tiếp trong dãy. Nhắc lại quy tắc của <b>Thuật toán Euclid</b>: <code>ƯCLN(A, B) = ƯCLN(A, B − A)</code>. Đặc biệt cần nắm vững một nguyên tắc sống còn khi tìm <b>Giá trị lớn nhất của ƯCLN</b>: nếu chứng minh được <code>17</code> chia hết cho <code>d<sub>n</sub></code> (viết là <code>17 ⋮ d<sub>n</sub></code>), điều đó mới chỉ nói rằng <code>d<sub>n</sub></code> là một ước của <code>17</code> (tức <code>d<sub>n</sub> ≤ 17</code>), ta <b>bắt buộc phải chỉ ra ít nhất một số <code>n</code> cụ thể</b> làm cho <code>d<sub>n</sub> = 17</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu bạn chỉ thử tay <code>n = 1 → ƯCLN(5, 8) = 1</code>, <code>n = 2 → ƯCLN(8, 13) = 1</code>, <code>n = 3 → ƯCLN(13, 20) = 1</code>... suốt 7 số đầu tiên toàn ra <code>1</code>, rất dễ bỏ cuộc hoặc kết luận nhầm rằng hai số hạng liên tiếp luôn nguyên tố cùng nhau (<code>d<sub>n</sub> = 1</code>)!</p>
      <p><b>Chìa khóa mở bài toán:</b> Khử hai tầng: (1) Lấy số sau trừ số trước khử sạch <code>n<sup>2</sup></code> còn <code>2n + 1</code>; (2) Nhân <code>n<sup>2</sup> + 4</code> với <code>4</code> thành <code>4n<sup>2</sup> + 16</code> rồi trừ đi <code>(2n − 1)(2n + 1) = 4n<sup>2</sup> − 1</code> lòi ra ngay con số nguyên tố <b><code>17</code></b>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tầng khử thứ nhất — Hạ từ bậc hai <code>n<sup>2</sup></code> xuống bậc nhất <code>2n + 1</code>):</b> Khai triển hằng đẳng thức ở số hạng thứ hai: <code>(n + 1)<sup>2</sup> + 4 = (n<sup>2</sup> + 2n + 1) + 4 = n<sup>2</sup> + 2n + 5</code>. Lấy số hạng thứ hai trừ đi số hạng thứ nhất để triệt tiêu <code>n<sup>2</sup></code>:</p>
      <ul>
        <li><code>[(n + 1)<sup>2</sup> + 4] − (n<sup>2</sup> + 4) = (n<sup>2</sup> + 2n + 5) − (n<sup>2</sup> + 4) = 2n + 1</code>.</li>
        <li>Theo tính chất bảo toàn của Thuật toán Euclid <code>ƯCLN(X, Y) = ƯCLN(X, Y − X)</code>, ta thu gọn được: <code>d<sub>n</sub> = ƯCLN(n<sup>2</sup> + 4, 2n + 1)</code>.</li>
      </ul>
      <p><b>Bước 2 (Tầng khử thứ hai — Khử nốt chữ <code>n</code> đưa về hằng số <code>17</code>):</b> Bây giờ ta có cả <code>(n<sup>2</sup> + 4) ⋮ d<sub>n</sub></code> và <code>(2n + 1) ⋮ d<sub>n</sub></code>. Để khử <code>n<sup>2</sup></code> bằng nhân tử <code>(2n + 1)</code>, ta để ý rằng bình phương của <code>2n</code> là <code>4n<sup>2</sup></code> và hằng đẳng thức hiệu hai bình phương <code>4n<sup>2</sup> − 1 = (2n − 1)(2n + 1)</code> chia hết cho <code>2n + 1</code>! Vậy ta nhân <code>(n<sup>2</sup> + 4)</code> với <code>4</code> rồi trừ cho <code>(2n − 1)(2n + 1)</code>:</p>
      <div class="math-block">4(n<sup>2</sup> + 4) − (2n − 1)(2n + 1) = (4n<sup>2</sup> + 16) − (4n<sup>2</sup> − 1) = 17 &nbsp;⋮&nbsp; d<sub>n</sub> &nbsp;⇒&nbsp; d<sub>n</sub> ≤ 17</div>
      <p><b>Bước 3 (Chỉ ra giá trị nguyên dương <code>n</code> làm xảy ra dấu bằng <code>d<sub>n</sub> = 17</code>):</b></p>
      <ul>
        <li>Vì <code>17</code> chia hết cho số nguyên dương <code>d<sub>n</sub></code> mà <code>17</code> là số nguyên tố (chỉ có hai ước dương là <code>1</code> và <code>17</code>), nên <code>d<sub>n</sub></code> chỉ có thể nhận giá trị <code>1</code> hoặc <code>17</code> (tức <code>d<sub>n</sub> ≤ 17</code> với mọi <code>n</code>).</li>
        <li>Để tìm giá trị <code>n</code> làm <code>d<sub>n</sub> = 17</code>, nhìn vào công thức Bước 1 là <code>d<sub>n</sub> = ƯCLN(n<sup>2</sup> + 4, 2n + 1)</code>: ta cần số lẻ <code>2n + 1</code> chia hết cho <code>17</code>. Chọn bội lẻ nhỏ nhất là cho <b><code>2n + 1 = 17 ⇔ 2n = 16 ⇔ n = 8</code></b> (nguyên dương hợp lệ!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>n = 8</code> trực tiếp vào hai số hạng gốc của dãy <code>a<sub>n</sub> = n<sup>2</sup> + 4</code>: ta có <code>a<sub>8</sub> = 8<sup>2</sup> + 4 = 64 + 4 = 68 = 4 × 17</code>, và số hạng kế tiếp <code>a<sub>9</sub> = (8 + 1)<sup>2</sup> + 4 = 81 + 4 = 85 = 5 × 17</code>. Vì <code>ƯCLN(4, 5) = 1</code> nên <code>d<sub>8</sub> = ƯCLN(68, 85) = 17</code> khớp 100%! (Tổng quát tại mọi <code>n = 17k + 8</code> như <code>n = 8, 25, 42...</code> đều đạt <code>17</code>). Vậy giá trị lớn nhất của <code>d<sub>n</sub></code> bằng <b>17</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Đồng dư rút thế <code>2n ≡ −1 (mod d)</code> — Tự tìm ra số <code>4</code> và số <code>17</code> không cần đoán hằng đẳng thức!</b></p>
      <p><b>Bước 1 (Thế chữ <code>2n</code> vào biểu thức bậc hai theo mô-đun <code>d</code>):</b> Gọi <code>d = d<sub>n</sub></code>. Từ Bước 1 cơ bản <code>(n + 1)<sup>2</sup> + 4 − (n<sup>2</sup> + 4) = 2n + 1</code>, ta biết <code>d</code> là ước chung của <code>2n + 1</code> và <code>n<sup>2</sup> + 4</code>, nghĩa là hai số này chia cho <code>d</code> đều dư <code>0</code>:</p>
      <ul>
        <li>Từ <code>2n + 1 ≡ 0 (mod d)</code>, chuyển vế được <code>2n ≡ −1 (mod d)</code>. Bình phương cả hai vế lên ta có ngay: <code>(2n)<sup>2</sup> ≡ (−1)<sup>2</sup> ⇔ 4n<sup>2</sup> ≡ 1 (mod d)</code>!</li>
        <li>Mặt khác từ <code>n<sup>2</sup> + 4 ≡ 0 (mod d)</code>, nhân cả hai vế với <code>4</code> để xuất hiện <code>4n<sup>2</sup></code>: ta được <code>4n<sup>2</sup> + 16 ≡ 0 (mod d)</code>.</li>
      </ul>
      <p><b>Bước 2 (Thay <code>4n<sup>2</sup> ≡ 1</code> vào và kiểm tra chiều ngược lại):</b> Thay <code>4n<sup>2</sup> ≡ 1 (mod d)</code> vào <code>4n<sup>2</sup> + 16 ≡ 0 (mod d)</code> thu được <code>1 + 16 = 17 ≡ 0 (mod d)</code>, tức <code>17</code> chia hết cho <code>d</code> ⇒ <code>d ≤ 17</code>. Ngược lại với <code>d = 17</code>, chọn <code>n = 8</code> thỏa mãn <code>2 × 8 + 1 = 17 ≡ 0 (mod 17)</code> và <code>8<sup>2</sup> + 4 = 68 = 4 × 17 ≡ 0 (mod 17)</code> ⇒ Đạt đúng kỷ lục <b>17</b>.</p>
    `
  });

  upgradeExam('315-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Nhắc lại nguyên lý nền tảng của <b>Thuật toán Euclid</b>: khi chia số lớn <code>A</code> cho số nhỏ <code>B</code> được thương nguyên <code>Q</code> và số dư <code>R</code> (tức là <code>A = Q × B + R</code>), thì <b><code>ƯCLN(A, B) = ƯCLN(B, R)</code></b>! Một góc nhìn nhị phân cực kỳ thú vị: trong hệ đếm cơ số 2, số <code>2<sup>k</sup> − 1</code> chính là số gồm đúng <code>k</code> chữ số <code>1</code> đứng liền nhau (ví dụ <code>2<sup>3</sup> − 1 = 7 = 111<sub>2</sub></code>; <code>2<sup>30</sup> − 1</code> là dãy <code>30</code> chữ số <code>1</code>, còn <code>2<sup>18</sup> − 1</code> là dãy <code>18</code> chữ số <code>1</code>)!</p>
      <p><b>Câu hỏi mở đường:</b> Hai số <code>1,073,741,823</code> và <code>262,143</code> quá lớn để phân tích thừa số nguyên tố bằng tay trong phòng thi không máy tính, mà nếu đổi đề thành <code>ƯCLN(2<sup>2030</sup> − 1, 2<sup>2018</sup> − 1)</code> thì không máy tính nào chứa nổi!</p>
      <p><b>Chìa khóa mở bài toán:</b> Nhân số nhỏ <code>(2<sup>b</sup> − 1)</code> với <code>2<sup>a−b</sup></code> rồi lấy số lớn <code>(2<sup>a</sup> − 1)</code> trừ đi sẽ ra phần dư đúng bằng <b><code>2<sup>a−b</sup> − 1</code></b> — biến thuật toán Euclid giữa hai số khổng lồ thành thuật toán Euclid siêu nhẹ giữa hai số mũ <code>(30, 18)</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc Bổ đề Hạ bậc số mũ <code>ƯCLN(2<sup>a</sup> − 1, 2<sup>b</sup> − 1) = ƯCLN(2<sup>b</sup> − 1, 2<sup>a−b</sup> − 1)</code>):</b> Với hai số nguyên dương <code>a &gt; b</code> bất kỳ, ta tách số lớn <code>2<sup>a</sup> − 1</code> theo bội <code>2<sup>a−b</sup></code> (là một số nguyên dương vì <code>a − b ≥ 1</code>) của số nhỏ <code>2<sup>b</sup> − 1</code>:</p>
      <ul>
        <li>Nhân phân phối: <code>2<sup>a−b</sup> × (2<sup>b</sup> − 1) = 2<sup>(a−b)+b</sup> − 2<sup>a−b</sup> = 2<sup>a</sup> − 2<sup>a−b</sup></code>.</li>
        <li>Cộng thêm <code>(2<sup>a−b</sup> − 1)</code> vào để khôi phục <code>2<sup>a</sup> − 1</code>: ta có đẳng thức <b><code>2<sup>a</sup> − 1 = 2<sup>a−b</sup>(2<sup>b</sup> − 1) + (2<sup>a−b</sup> − 1)</code></b>!</li>
        <li>Áp dụng tính chất Euclid <code>ƯCLN(X, Y) = ƯCLN(Y, X − Q × Y)</code> với thương nguyên <code>Q = 2<sup>a−b</sup></code>, ta suy ra ngay <code>ƯCLN(2<sup>a</sup> − 1, 2<sup>b</sup> − 1) = ƯCLN(2<sup>b</sup> − 1, 2<sup>a−b</sup> − 1)</code>.</li>
      </ul>
      <p><b>Bước 2 (Thực hiện dây chuyền Euclid hạ cặp số mũ từ <code>(30, 18)</code> về <code>6</code>):</b> Áp dụng liên tiếp bổ đề Bước 1 để trừ dần hai số mũ:</p>
      <div class="math-block">ƯCLN(2<sup>30</sup> − 1, 2<sup>18</sup> − 1) = ƯCLN(2<sup>18</sup> − 1, 2<sup>12</sup> − 1) = ƯCLN(2<sup>12</sup> − 1, 2<sup>6</sup> − 1) = 2<sup>6</sup> − 1 = 63</div>
      <p><b>Bước 3 (Giải thích chi tiết từng nấc trừ mũ và phép chia hết ở bước cuối):</b></p>
      <ul>
        <li><b>Lần 1 (<code>a = 30, b = 18 ⇒ a − b = 12</code>):</b> Hạ cặp <code>(2<sup>30</sup> − 1, 2<sup>18</sup> − 1)</code> xuống <code>(2<sup>18</sup> − 1, 2<sup>12</sup> − 1)</code>.</li>
        <li><b>Lần 2 (<code>a = 18, b = 12 ⇒ a − b = 6</code>):</b> Hạ cặp <code>(2<sup>18</sup> − 1, 2<sup>12</sup> − 1)</code> xuống <code>(2<sup>12</sup> − 1, 2<sup>6</sup> − 1)</code>.</li>
        <li><b>Lần 3 (Kiểm tra chia hết của <code>2<sup>12</sup> − 1</code> cho <code>2<sup>6</sup> − 1</code>):</b> Áp dụng hằng đẳng thức hiệu hai bình phương Lớp 8: <code>2<sup>12</sup> − 1 = (2<sup>6</sup>)<sup>2</sup> − 1<sup>2</sup> = (2<sup>6</sup> − 1)(2<sup>6</sup> + 1)</code>, chứng tỏ <code>2<sup>12</sup> − 1</code> là bội của <code>2<sup>6</sup> − 1</code>! (Hoặc trừ thêm 1 bước <code>12 − 6 = 6</code> ra <code>ƯCLN(2<sup>6</sup> − 1, 2<sup>6</sup> − 1) = 2<sup>6</sup> − 1</code>).</li>
        <li>Tính giá trị lũy thừa nhỏ: <code>2<sup>6</sup> − 1 = 64 − 1 = 63</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp trên hai số nguyên đề bài đã cho là <code>A = 1,073,741,823</code> và <code>B = 262,143</code>: chia cho <code>63</code> được hai thương nguyên <code>B ÷ 63 = 4,161</code> và <code>A ÷ 63 = 17,043,521</code>. Kiểm tra hai thương này có nguyên tố cùng nhau không: <code>17,043,521 = 4,161 × 4,096 + 65</code>, tiếp tục <code>4,161 = 65 × 64 + 1</code> ⇒ <code>ƯCLN(17043521, 4161) = 1</code> khớp 100%! (Tổng quát: <code>ƯCLN(2<sup>a</sup> − 1, 2<sup>b</sup> − 1) = 2<sup>ƯCLN(a, b)</sup> − 1</code>). Đáp số bằng <b>63</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Đặt ẩn phụ Đại số <code>u = 2<sup>6</sup> = 64</code> (Thuần Đa thức Lớp 8 không dùng bổ đề mũ tổng quát):</b></p>
      <p><b>Bước 1 (Đưa cả hai số lớn về đa thức bậc 5 và bậc 3 theo <code>u = 2<sup>6</sup></code>):</b> Nhận thấy hai số mũ <code>30 = 6 × 5</code> và <code>18 = 6 × 3</code> cùng chia hết cho <code>6</code>, ta đặt <code>u = 2<sup>6</sup> = 64</code> (khi đó <code>u − 1 = 63</code>). Áp dụng hằng đẳng thức phân tích <code>u<sup>k</sup> − 1</code>:</p>
      <ul>
        <li><code>A = 2<sup>30</sup> − 1 = u<sup>5</sup> − 1 = (u − 1)(u<sup>4</sup> + u<sup>3</sup> + u<sup>2</sup> + u + 1) = 63 × M</code>;</li>
        <li><code>B = 2<sup>18</sup> − 1 = u<sup>3</sup> − 1 = (u − 1)(u<sup>2</sup> + u + 1) = 63 × N</code>.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh hai ngoặc <code>M</code> và <code>N</code> nguyên tố cùng nhau chỉ trong 2 phép trừ):</b> Ta tìm <code>ƯCLN(M, N)</code>:</p>
      <ul>
        <li>Lấy <code>M − u<sup>2</sup> × N = (u<sup>4</sup> + u<sup>3</sup> + u<sup>2</sup> + u + 1) − (u<sup>4</sup> + u<sup>3</sup> + u<sup>2</sup>) = u + 1</code> ⇒ <code>ƯCLN(M, N) = ƯCLN(N, u + 1)</code>.</li>
        <li>Lấy tiếp <code>N − u(u + 1) = (u<sup>2</sup> + u + 1) − (u<sup>2</sup> + u) = 1</code> ⇒ <code>ƯCLN(N, u + 1) = ƯCLN(u + 1, 1) = 1</code>!</li>
      </ul>
      <p>Vì <code>ƯCLN(M, N) = 1</code> nên <code>ƯCLN(A, B) = 63 × ƯCLN(M, N) = 63 × 1 =</code> <b>63</b>!</p>
    `
  });

  upgradeExam('315-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Quy tắc <b>Cắt tham lam hình vuông</b> thực chất chính là hình ảnh hình học sống động của <b>Phép chia có dư Euclid</b>! Khi bạn cầm một mảnh kính hình chữ nhật dài <code>a</code>, rộng <code>b</code> (<code>a &gt; b</code>), hình vuông lớn nhất có thể cắt ra phải có cạnh bằng đúng chiều rộng <code>b</code>: nếu thực hiện phép chia <code>a = q × b + r</code> (thương <code>q</code>, dư <code>r &lt; b</code>), bạn cắt ra được đúng <b><code>q</code> mảnh hình vuông</b> cạnh <code>b</code> và phần còn thừa là hình chữ nhật nhỏ hơn <code>b × r</code> (khi <code>r = 0</code> là chia khít hết và dừng!).</p>
      <p><b>Câu hỏi mở đường:</b> Rất nhiều thí sinh tính đúng 8 bước đầu nhưng bị <b>sai mất 1 đơn vị ở mảnh cuối cùng <code>2 × 1</code></b>: họ đếm "cắt ở <code>2 × 1</code> là 1 bước nên chỉ tính 1 hình vuông" (ra 9 mảnh), quên mất rằng khi cắt rời 1 ô <code>1 × 1</code> ra khỏi hình chữ nhật <code>2 × 1</code> thì phần còn lại cũng là 1 ô vuông <code>1 × 1</code> thứ hai!</p>
      <p><b>Chìa khóa mở bài toán:</b> Hai số <code>(89, 55)</code> là hai số <b>Fibonacci</b> liên tiếp! Lần vết chuỗi phép trừ dọc dãy Fibonacci từ <code>89, 55</code> lùi về <code>2, 1</code> rồi cộng tổng tất cả các thương số <code>q<sub>i</sub></code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập tương ứng giữa mỗi bước cắt kính và phép chia có dư Euclid):</b> Xét mảnh chữ nhật hiện tại có kích thước <code>a × b</code> với <code>a &gt; b</code>. Chia <code>a</code> cho <code>b</code> được <code>a = q × b + r</code> (<code>0 ≤ r &lt; b</code>):</p>
      <ul>
        <li>Nếu <code>r &gt; 0</code>: Ta cắt rời ra được <b><code>q</code> hình vuông</b> cạnh <code>b × b</code>, và tấm kính còn lại là hình chữ nhật mới <code>b × r</code> để chuyển sang bước kế tiếp.</li>
        <li>Nếu <code>r = 0</code> (tức <code>a = q × b</code> chia hết hoàn toàn): Mảnh chữ nhật <code>(q × b) × b</code> được cắt khít thành đúng <b><code>q</code> hình vuông</b> cạnh <code>b × b</code> cuối cùng (bao gồm cả mảnh dừng lại cuối cùng!) và toàn bộ quá trình kết thúc.</li>
      </ul>
      <p><b>Bước 2 (Công thức tổng số mảnh hình vuông bằng tổng các thương số <code>q<sub>i</sub></code>):</b> Nhận xét <code>89</code> và <code>55</code> là hai số hạng liên tiếp của dãy Fibonacci <code>(1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89)</code>, nên mỗi phép chia đều có thương bằng <code>1</code> cho tới mảnh cuối cùng <code>2 × 1</code> có thương bằng <code>2</code>:</p>
      <div class="math-block">Tổng số mảnh hình vuông = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 2 = 10 (mảnh)</div>
      <p><b>Bước 3 (Theo dõi tường minh từng nhát cắt từ <code>89 × 55</code> đến khi kết thúc không bỏ bước):</b></p>
      <ul>
        <li><b>Từ <code>89 × 55</code>:</b> <code>89 = 1 × 55 + 34</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>55 × 55</code>, còn lại HCN <code>55 × 34</code>.</li>
        <li><b>Từ <code>55 × 34</code>:</b> <code>55 = 1 × 34 + 21</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>34 × 34</code>, còn lại HCN <code>34 × 21</code>.</li>
        <li><b>Từ <code>34 × 21</code>:</b> <code>34 = 1 × 21 + 13</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>21 × 21</code>, còn lại HCN <code>21 × 13</code>.</li>
        <li><b>Từ <code>21 × 13</code>:</b> <code>21 = 1 × 13 + 8</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>13 × 13</code>, còn lại HCN <code>13 × 8</code>.</li>
        <li><b>Từ <code>13 × 8</code>:</b> <code>13 = 1 × 8 + 5</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>8 × 8</code>, còn lại HCN <code>8 × 5</code>.</li>
        <li><b>Từ <code>8 × 5</code>:</b> <code>8 = 1 × 5 + 3</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>5 × 5</code>, còn lại HCN <code>5 × 3</code>.</li>
        <li><b>Từ <code>5 × 3</code>:</b> <code>5 = 1 × 3 + 2</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>3 × 3</code>, còn lại HCN <code>3 × 2</code>.</li>
        <li><b>Từ <code>3 × 2</code>:</b> <code>3 = 1 × 2 + 1</code> ⇒ Cắt ra <b><code>1</code></b> vuông <code>2 × 2</code>, còn lại HCN <code>2 × 1</code>.</li>
        <li><b>Từ <code>2 × 1</code> (Chốt cuối):</b> <code>2 = 2 × 1 + 0</code> ⇒ Cắt rời <code>1</code> vuông <code>1 × 1</code> thì phần còn lại cũng là <code>1</code> vuông <code>1 × 1</code> nên dừng lại, thu được <b><code>2</code></b> mảnh vuông <code>1 × 1</code>!</li>
      </ul>
      <p>Cộng tất cả các mảnh hình vuông đã thu được: <code>8 × 1 + 2 = 10</code> mảnh.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng <b>Bảo toàn tổng diện tích</b>: tấm kính ban đầu có diện tích <code>89 × 55 = 4895 cm<sup>2</sup></code>; tổng diện tích của 10 mảnh hình vuông vừa tìm được là <code>55<sup>2</sup> + 34<sup>2</sup> + 21<sup>2</sup> + 13<sup>2</sup> + 8<sup>2</sup> + 5<sup>2</sup> + 3<sup>2</sup> + 2<sup>2</sup> + 1<sup>2</sup> + 1<sup>2</sup> = 3025 + 1156 + 441 + 169 + 64 + 25 + 9 + 4 + 1 + 1 = 4895 cm<sup>2</sup></code> (khớp tuyệt đối không lệch dù chỉ <code>1 cm<sup>2</sup></code> — nếu ai đếm nhầm ra 9 mảnh sẽ bị thiếu mất <code>1 cm<sup>2</sup></code> ngay!). Vậy tấm kính được chia thành <b>10</b> mảnh hình vuông.</p>
    `,
    secondWayHtml: `
      <p><b>Quy luật Xoắn ốc Vàng Fibonacci <code>F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + ··· + F<sub>k</sub><sup>2</sup> = F<sub>k</sub> × F<sub>k+1</sub></code> (Giải tổng quát mọi bậc!):</b></p>
      <p><b>Bước 1 (Đánh số thứ tự dãy Fibonacci chuẩn từ <code>F<sub>1</sub> = 1</code>):</b> Viết dãy Fibonacci có đánh số thứ tự rõ ràng: <code>F<sub>1</sub> = 1</code>, <code>F<sub>2</sub> = 1</code>, <code>F<sub>3</sub> = 2</code>, <code>F<sub>4</sub> = 3</code>, <code>F<sub>5</sub> = 5</code>, <code>F<sub>6</sub> = 8</code>, <code>F<sub>7</sub> = 13</code>, <code>F<sub>8</sub> = 21</code>, <code>F<sub>9</sub> = 34</code>, <b><code>F<sub>10</sub> = 55</code></b>, <b><code>F<sub>11</sub> = 89</code></b>.</p>
      <p><b>Bước 2 (Quy nạp hình học cho hình chữ nhật Fibonacci <code>F<sub>k+1</sub> × F<sub>k</sub></code>):</b></p>
      <ul>
        <li>Tại <code>k = 1</code>: Hình chữ nhật <code>F<sub>2</sub> × F<sub>1</sub> = 1 × 1</code> đã là sẵn <code>1</code> hình vuông (<code>k = 1</code> mảnh).</li>
        <li>Tại <code>k = 2</code>: Hình chữ nhật <code>F<sub>3</sub> × F<sub>2</sub> = 2 × 1</code> chia thành <code>2</code> hình vuông cạnh <code>1, 1</code> (<code>k = 2</code> mảnh).</li>
        <li>Bước chuyển từ <code>k − 1</code> lên <code>k</code>: Hình chữ nhật <code>F<sub>k+1</sub> × F<sub>k</sub></code> khi cắt ra <code>1</code> hình vuông lớn nhất <code>F<sub>k</sub> × F<sub>k</sub></code> thì chiều còn lại là <code>F<sub>k+1</sub> − F<sub>k</sub> = F<sub>k−1</sub></code>, tức phần dư là hình chữ nhật Fibonacci bậc thấp hơn <code>F<sub>k</sub> × F<sub>k−1</sub></code> (có <code>k − 1</code> mảnh)! Tổng số mảnh luôn bằng <code>1 + (k − 1) = k</code> mảnh!</li>
      </ul>
      <p>Với tấm kính <code>89 × 55 = F<sub>11</sub> × F<sub>10</sub></code> (ứng với <code>k = 10</code>), ta đọc thẳng đáp số trong 3 giây là <code>k =</code> <b>10</b> mảnh hình vuông.</p>
    `
  });

  /* ==========================================================================
     CHUYÊN ĐỀ 316 (L8 • CĐ 16): CÂY NHỊ PHÂN BST & MÁY TRẠNG THÁI DFA (ACSL)
     ========================================================================== */

  upgradeExam('316-1', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Cây Tìm Kiếm Nhị Phân (<code>BST</code>)</b> giống như một trò chơi thả bóng phân loại số từ đỉnh tháp xuống dưới: con số đầu tiên đứng làm <b>Nút Gốc</b> ở đỉnh trên cùng; mỗi số tiếp theo thả từ Gốc xuống hễ <b>nhỏ hơn</b> nút đang gặp thì lăn sang nhánh con bên <b>Trái</b>, hễ <b>lớn hơn</b> nút đang gặp thì lăn sang nhánh con bên <b>Phải</b>, gặp nhánh trống đầu tiên thì nằm yên ở đó! Còn <b>Độ sâu (<code>depth</code>)</b> của một nút đơn giản là <b>số bước rẽ (số đoạn nối) đi từ Gốc xuống tới nút đó</b> (vì vậy bản thân Nút Gốc có độ sâu bằng <code>0</code>!).</p>
      <p><b>Câu hỏi mở đường:</b> Có hai bẫy cực dễ mất điểm trong bài thi ACSL: (1) Đếm nhầm độ sâu của Nút Gốc bằng <code>1</code> thay vì <code>0</code> làm tổng bị vọt lên <code>19</code>; và (2) Chèn vội không theo đúng thứ tự từ trái sang phải của dãy (ví dụ nối nhầm <code>25</code> thẳng vào <code>20</code> trong khi chỗ Phải của <code>20</code> đã bị số <code>30</code> vào ngồi chiếm từ trước rồi!).</p>
      <p><b>Chìa khóa mở bài toán:</b> Chèn tuần tự từng số một theo đúng thứ tự xuất hiện <code>40 → 20 → 60 → 10 → 30 → 25 → 35</code>, đếm số mũi tên đi từ Gốc <code>40</code> xuống mỗi số rồi cộng 7 độ sâu lại!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dựng khung 3 nút đầu tiên của cây <code>BST</code> và ghi nhận độ sâu tầng 0, tầng 1):</b> Khởi đầu cây hoàn toàn rỗng, ta đưa lần lượt 3 con số đầu tiên của dãy <code>40, 20, 60, 10, 30, 25, 35</code> vào cây:</p>
      <ul>
        <li><b>Số thứ 1 là <code>40</code>:</b> Cây đang rỗng nên <code>40</code> ngồi vào vị trí <b>Nút Gốc</b> (không tốn bước rẽ nào) ⇒ <code>depth(40) =</code> <b><code>0</code></b>.</li>
        <li><b>Số thứ 2 là <code>20</code>:</b> So sánh tại Gốc <code>40</code>: vì <code>20 &lt; 40</code> nên rẽ sang Trái; nhánh Trái của <code>40</code> đang trống nên gắn <code>20</code> làm con Trái của <code>40</code> (đi <code>1</code> cạnh: <code>40 → 20</code>) ⇒ <code>depth(20) =</code> <b><code>1</code></b>.</li>
        <li><b>Số thứ 3 là <code>60</code>:</b> So sánh tại Gốc <code>40</code>: vì <code>60 &gt; 40</code> nên rẽ sang Phải; nhánh Phải của <code>40</code> đang trống nên gắn <code>60</code> làm con Phải của <code>40</code> (đi <code>1</code> cạnh: <code>40 → 60</code>) ⇒ <code>depth(60) =</code> <b><code>1</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Chèn tiếp 4 số còn lại và lập biểu thức Tổng độ sâu toàn cây):</b> Tổng độ sâu của cả 7 nút bằng tổng độ sâu từng tầng từ tầng <code>0</code> xuống tầng <code>3</code>:</p>
      <div class="math-block">Tổng độ sâu = depth(40) + [depth(20) + depth(60)] + [depth(10) + depth(30)] + [depth(25) + depth(35)] = 0 + (1 + 1) + (2 + 2) + (3 + 3) = 12</div>
      <p><b>Bước 3 (Lần vết chi tiết đường đi của 4 số sau <code>10, 30, 25, 35</code> không bỏ sót phép so sánh nào):</b></p>
      <ul>
        <li><b>Số thứ 4 là <code>10</code>:</b> Tại <code>40</code> thấy <code>10 &lt; 40</code> (rẽ Trái gặp <code>20</code>); tại <code>20</code> thấy <code>10 &lt; 20</code> (rẽ Trái đang trống) ⇒ gắn <code>10</code> làm con Trái của <code>20</code> (đường đi <code>40 → 20 → 10</code> qua <code>2</code> cạnh) ⇒ <code>depth(10) =</code> <b><code>2</code></b>.</li>
        <li><b>Số thứ 5 là <code>30</code>:</b> Tại <code>40</code> thấy <code>30 &lt; 40</code> (rẽ Trái gặp <code>20</code>); tại <code>20</code> thấy <code>30 &gt; 20</code> (rẽ Phải đang trống) ⇒ gắn <code>30</code> làm con Phải của <code>20</code> (đường đi <code>40 → 20 → 30</code> qua <code>2</code> cạnh) ⇒ <code>depth(30) =</code> <b><code>2</code></b>.</li>
        <li><b>Số thứ 6 là <code>25</code>:</b> Tại <code>40</code> thấy <code>25 &lt; 40</code> (rẽ Trái gặp <code>20</code>); tại <code>20</code> thấy <code>25 &gt; 20</code> (rẽ Phải gặp <code>30</code> đã ngồi ở đó!); tại <code>30</code> thấy <code>25 &lt; 30</code> (rẽ Trái đang trống) ⇒ gắn <code>25</code> làm con Trái của <code>30</code> (đường đi <code>40 → 20 → 30 → 25</code> qua <code>3</code> cạnh) ⇒ <code>depth(25) =</code> <b><code>3</code></b>.</li>
        <li><b>Số thứ 7 là <code>35</code>:</b> Tại <code>40</code> thấy <code>35 &lt; 40</code> (sang <code>20</code>); tại <code>20</code> thấy <code>35 &gt; 20</code> (sang <code>30</code>); tại <code>30</code> thấy <code>35 &gt; 30</code> (rẽ Phải đang trống) ⇒ gắn <code>35</code> làm con Phải của <code>30</code> (đường đi <code>40 → 20 → 30 → 35</code> qua <code>3</code> cạnh) ⇒ <code>depth(35) =</code> <b><code>3</code></b>.</li>
      </ul>
      <p>Cộng cả 7 giá trị độ sâu: <code>0 + 1 + 1 + 2 + 2 + 3 + 3 = 12</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tính hợp lệ của cây <code>BST</code> vừa vẽ: mọi nút bên trái <code>40</code> đều nhỏ hơn <code>40</code> (<code>{10, 20, 25, 30, 35}</code>), nút bên phải <code>60 &gt; 40</code>; mọi nút bên phải <code>20</code> trong nhánh trái đều thuộc khoảng <code>(20, 40)</code> (<code>{25, 30, 35}</code>), trong đó <code>25 &lt; 30 &lt; 35</code> tách đúng hai bên <code>30</code>! Đếm lại số nút ở các tầng: <code>1</code> nút tầng 0, <code>2</code> nút tầng 1, <code>2</code> nút tầng 2, <code>2</code> nút tầng 3 (đủ <code>7</code> nút, tổng <code>0 + 2 + 4 + 6 = 12</code>). Vậy tổng độ sâu của tất cả 7 nút bằng <b>12</b>.</p>
    `,
    sol1Html: `
      <p><b>Cách 2 — Đổi chiều đếm từ "Độ sâu của con cháu" sang "Số lượng con cháu của từng tổ tiên" (Không cần vẽ cây!):</b></p>
      <p><b>Bước 1 (Bổ đề đếm hai cách trên Cây):</b> Độ sâu của một nút <code>v</code> chính bằng số lượng nút <i>tổ tiên</i> nằm phía trên đường đi từ Gốc xuống <code>v</code> (không tính chính <code>v</code>). Vì vậy, khi cộng độ sâu của tất cả các nút, ta có thể đếm ngược lại: xem mỗi nút <code>u</code> làm tổ tiên cho <b>bao nhiêu nút con cháu đứng phía dưới nó</b>! Mà trong cây <code>BST</code>, một số đứng sau <code>u</code> trong dãy sẽ rơi xuống làm con cháu của <code>u</code> khi và chỉ khi nó lọt vào đúng khoảng giá trị do <code>u</code> quản lý!</p>
      <p><b>Bước 2 (Tính nhẩm ngay trên dãy số <code>40, 20, 60, 10, 30, 25, 35</code>):</b></p>
      <ul>
        <li><b><code>40</code></b> quản lý <code>(−∞, +∞)</code>: nhận toàn bộ <b><code>6</code></b> số đứng sau nó làm con cháu.</li>
        <li><b><code>20</code></b> quản lý <code>(−∞, 40)</code>: trong các số đứng sau <code>20</code>, có <code>{10, 30, 25, 35}</code> thuộc khoảng này ⇒ <b><code>4</code></b> con cháu (còn <code>60</code> quản lý <code>(40, +∞)</code> có <code>0</code> con cháu).</li>
        <li><b><code>10</code></b> quản lý <code>(−∞, 20)</code>: đứng sau <code>10</code> không có số nào <code>&lt; 20</code> ⇒ <code>0</code> con cháu.</li>
        <li><b><code>30</code></b> quản lý <code>(20, 40)</code>: đứng sau <code>30</code> có <code>{25, 35}</code> thuộc khoảng này ⇒ <b><code>2</code></b> con cháu (hai nút cuối <code>25, 35</code> có <code>0</code> con cháu).</li>
      </ul>
      <p>Cộng tổng số con cháu: <code>6 + 4 + 0 + 0 + 2 + 0 + 0 =</code> <b>12</b>!</p>
    `,
    sol2Html: `
      <p><b>Cách 3 — Song ánh với Tổng số phép so sánh khi chạy Thuật toán Sắp xếp nhanh (Quicksort):</b></p>
      <p><b>Bước 1 (Liên hệ sâu sắc giữa BST và Quicksort trong Khoa học Máy tính):</b> Khi chèn một khóa mới vào cây <code>BST</code> và khóa đó rơi xuống độ sâu <code>d</code>, thuật toán đã phải thực hiện chính xác <code>d</code> phép so sánh <code>(&lt; hay &gt;)</code> với <code>d</code> nút trên đường đi. Điều này giống hệt 100% với quá trình chạy thuật toán <b>Quicksort</b> chọn phần tử đứng đầu mảng con làm chốt (pivot)!</p>
      <p><b>Bước 2 (Theo dõi Quicksort chia mảng <code>[40, 20, 60, 10, 30, 25, 35]</code>):</b></p>
      <ul>
        <li>Bước 1 chọn chốt <code>40</code>: đem <b><code>6</code></b> phần tử còn lại so sánh với <code>40</code>, tách làm mảng trái <code>[20, 10, 30, 25, 35]</code> và mảng phải <code>[60]</code> (mảng 1 phần tử dừng ngay).</li>
        <li>Bước 2 trên mảng trái chọn chốt đầu <code>20</code>: đem <b><code>4</code></b> phần tử còn lại so với <code>20</code>, tách làm <code>[10]</code> (dừng) và <code>[30, 25, 35]</code>.</li>
        <li>Bước 3 trên <code>[30, 25, 35]</code> chọn chốt đầu <code>30</code>: đem <b><code>2</code></b> phần tử còn lại so với <code>30</code>, tách làm <code>[25]</code> và <code>[35]</code> (đều dừng).</li>
      </ul>
      <p>Tổng số phép so sánh của Quicksort đúng bằng tổng độ sâu của cây <code>BST</code>: <code>6 + 4 + 2 =</code> <b>12</b>.</p>
    `
  });

  upgradeExam('316-2', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> Trên một cây nhị phân (mỗi nút có tối đa 1 nhánh con Trái và 1 nhánh con Phải), ba kiểu duyệt cây chuẩn chỉ khác nhau ở <b>thứ tự đọc tên Nút Gốc (Cha)</b> so với hai nhánh con (nhánh Trái luôn luôn đi trước nhánh Phải!): <b>Preorder (Tiền tự)</b> đọc <code>Gốc → Trái → Phải</code> (Gốc đứng <i>đầu</i>); <b>Inorder (Trung tự)</b> đọc <code>Trái → Gốc → Phải</code> (Gốc đứng <i>giữa</i>); và <b>Postorder (Hậu tự)</b> đọc <code>Trái → Phải → Gốc</code> (Gốc đứng <i>cuối</i>)!</p>
      <p><b>Câu hỏi mở đường:</b> Nếu chỉ nhìn một mình dãy Preorder <code>1, 2, 4, 5, 3, 6</code>, bạn không thể biết nhánh nào rẽ trái hay rẽ phải (ví dụ ở nút <code>3</code> chỉ có một nút con là <code>6</code>, rất dễ vẽ bừa <code>6</code> sang phải nhưng thực ra phải nhìn Inorder mới biết <code>6</code> nằm bên trái hay bên phải của <code>3</code>!).</p>
      <p><b>Chìa khóa mở bài toán:</b> Phối hợp hai dãy như mở khóa hai chìa: lấy <b>phần tử đầu tiên của Preorder làm Gốc</b>, rồi tìm Gốc đó trong <b>Inorder làm vách ngăn</b> chia đôi tập nút thuộc Nhánh Trái và tập nút thuộc Nhánh Phải!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm Gốc toàn cây và dùng Inorder cắt đôi Nhánh Trái – Nhánh Phải):</b> Ta đối chiếu hai dãy đề cho là Preorder <code>(1, 2, 4, 5, 3, 6)</code> và Inorder <code>(4, 2, 5, 1, 6, 3)</code>:</p>
      <ul>
        <li>Vì Preorder tuân theo quy tắc <code>Gốc → Trái → Phải</code>, con số đứng đầu tiên của Preorder chắc chắn là <b>Gốc toàn cây: nút <code>1</code></b>!</li>
        <li>Đặt nút <code>1</code> vào dãy Inorder <code>[4, 2, 5] — <b>1</b> — [6, 3]</code> (quy tắc <code>Trái → Gốc → Phải</code>): lập tức toàn bộ các nút nằm bên trái số <code>1</code> là <code>{4, 2, 5}</code> thuộc <b>Cây con Trái của <code>1</code></b> (gồm <code>3</code> nút), và toàn bộ các nút nằm bên phải số <code>1</code> là <code>{6, 3}</code> thuộc <b>Cây con Phải của <code>1</code></b> (gồm <code>2</code> nút)!</li>
      </ul>
      <p><b>Bước 2 (Khôi phục chi tiết hai cây con và thiết lập công thức ghép Hậu thứ tự Postorder):</b> Trong Hậu thứ tự (<code>Trái → Phải → Gốc</code>), ta phải liệt kê hết Hậu tự của Cây con Trái, tiếp nối Hậu tự của Cây con Phải, và đặt Gốc toàn cây <code>1</code> ở vị trí cuối cùng:</p>
      <div class="math-block">Postorder(Toàn cây) = Postorder(Cây con Trái: 4, 5, 2) + Postorder(Cây con Phải: 6, 3) + Gốc(1) = 452631</div>
      <p><b>Bước 3 (Giải đệ quy từng cây con không nhảy bước để ra đúng <code>4, 5, 2</code> và <code>6, 3</code>):</b></p>
      <ul>
        <li><b>Xét Cây con Trái của <code>1</code> (gồm 3 nút):</b> Trong Preorder sau gốc <code>1</code>, ba nút tiếp theo <code>(2, 4, 5)</code> chính là Preorder của cây con Trái (còn Inorder của nó là <code>(4, 2, 5)</code>).
          <br/>– Số đứng đầu Preorder <code>(2, 4, 5)</code> là <b><code>2</code></b> ⇒ <code>2</code> là gốc của nhánh Trái.
          <br/>– Nhìn vào Inorder <code>[4] — <b>2</b> — [5]</code>: nút <code>4</code> đứng bên trái <code>2</code> nên <b><code>4</code> là con Trái của <code>2</code></b>; nút <code>5</code> đứng bên phải <code>2</code> nên <b><code>5</code> là con Phải của <code>2</code></b>.
          <br/>– Đọc nhánh này theo Postorder (<code>Trái → Phải → Gốc</code>): đọc <code>4</code>, đọc <code>5</code>, rồi đọc gốc nhánh <code>2</code> ⇒ được cụm <b><code>4, 5, 2</code></b>.</li>
        <li><b>Xét Cây con Phải của <code>1</code> (gồm 2 nút):</b> Hai nút cuối của Preorder là <code>(3, 6)</code> và đoạn cuối của Inorder là <code>(6, 3)</code>.
          <br/>– Số đứng đầu Preorder <code>(3, 6)</code> là <b><code>3</code></b> ⇒ <code>3</code> là gốc của nhánh Phải.
          <br/>– Nhìn vào Inorder <code>[6] — <b>3</b> — [rỗng]</code>: số <code>6</code> đứng bên trái số <code>3</code> nên <b><code>6</code> là con Trái của <code>3</code></b>, còn con Phải của <code>3</code> không có nút nào!
          <br/>– Đọc nhánh này theo Postorder (<code>Trái → Phải → Gốc</code>): đọc con Trái là <code>6</code>, con Phải rỗng không có gì, rồi đọc gốc nhánh là <code>3</code> ⇒ được cụm <b><code>6, 3</code></b>.</li>
      </ul>
      <p>Ghép nối <code>(4, 5, 2)</code> rồi <code>(6, 3)</code> rồi gốc cuối <code>(1)</code> viết liền không khoảng trắng thu được chuỗi <code>452631</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Lấy cây vừa khôi phục (gốc <code>1</code> có con trái <code>2</code>, con phải <code>3</code>; nút <code>2</code> có con trái <code>4</code>, con phải <code>5</code>; nút <code>3</code> có con trái <code>6</code>) tự đọc lại từ đầu: Preorder ra <code>1, 2, 4, 5, 3, 6</code> (khớp 100% đề!) và Inorder ra <code>4, 2, 5, 1, 6, 3</code> (khớp 100% đề!). Vậy chuỗi Postorder cần tìm là <b>452631</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Phương pháp Biến đổi đệ quy trực tiếp trên mảng <code>Post(Pre, In)</code> không cần vẽ sơ đồ hình học:</b></p>
      <p><b>Bước 1 (Quy tắc cắt lát mảng máy tính):</b> Mọi chương trình máy tính khôi phục Postorder đều dùng hàm đệ quy 1 dòng: nếu dãy chỉ có 1 số <code>[x]</code> thì trả về <code>x</code>; nếu dãy rỗng trả về rỗng; tổng quát lấy phần tử đầu <code>r</code> của <code>Pre</code>, tìm vị trí của <code>r</code> trong <code>In</code> đếm được bên trái có <code>L</code> phần tử, cắt đúng <code>L</code> phần tử kế tiếp của <code>Pre</code> làm <code>Pre<sub>trái</sub></code>, phần còn lại làm <code>Pre<sub>phải</sub></code>, rồi trả về <code>Post(Trái) + Post(Phải) + r</code>!</p>
      <p><b>Bước 2 (Chạy từng lát cắt cực gọn):</b></p>
      <ul>
        <li><code>Post(Pre=[1,2,4,5,3,6], In=[4,2,5,1,6,3])</code>: gốc <code>r = 1</code>, bên trái <code>1</code> trong <code>In</code> có <code>L = 3</code> số <code>[4,2,5]</code> ⇒ tách thành <code>Post([2,4,5], [4,2,5]) + Post([3,6], [6,3]) + "1"</code>.</li>
        <li>Lát trái <code>Post([2,4,5], [4,2,5])</code>: gốc <code>r = 2</code>, <code>L = 1</code> ⇒ <code>Post([4], [4]) + Post([5], [5]) + "2" = "4" + "5" + "2" = "452"</code>.</li>
        <li>Lát phải <code>Post([3,6], [6,3])</code>: gốc <code>r = 3</code>, <code>L = 1</code> ⇒ <code>Post([6], [6]) + Post([], []) + "3" = "6" + "" + "3" = "63"</code>.</li>
      </ul>
      <p>Nối cả ba chuỗi lại: <code>"452" + "63" + "1" =</code> <b>452631</b>.</p>
    `
  });

  upgradeExam('316-3', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Máy Trạng Thái Hữu Hạn Đơn Định (<code>DFA</code>)</b> nghe tên rất học thuật nhưng thực chất chỉ là <b>bản đồ gồm 3 trạm dừng xe buýt <code>S<sub>0</sub>, S<sub>1</sub>, S<sub>2</sub></code></b>! Bạn đứng xuất phát tại trạm <code>S<sub>0</sub></code>, cầm trên tay dãy số <code>1101001</code> đọc từng chữ số một từ trái sang phải; đọc chữ số <code>0</code> hay <code>1</code> thì đi theo đúng mũi tên tương ứng sang trạm mới. Công thức <code>(2r + b) mod 3</code> chỉ là lấy <code>2 × (chỉ số trạm hiện tại r) + (bit vừa đọc b)</code> rồi chia cho <code>3</code> lấy số dư!</p>
      <p><b>Câu hỏi mở đường:</b> Có hai rủi ro khi làm vội bài Otomat trên giấy: (1) Đọc ngược thứ tự bit từ phải sang trái thay vì từ trái sang phải; hoặc (2) Nhẩm sai một mũi tên ở giữa làm toàn bộ các bước sau trật ray!</p>
      <p><b>Chìa khóa mở bài toán:</b> Vừa lần vết trực tiếp <code>7</code> bước chuyển trạm từ <code>S<sub>0</sub></code>, vừa nắm bí mật Toán học ẩn sau máy này: chỉ số trạm <code>r</code> chính là <b>số dư của số nhị phân đã đọc khi chia cho <code>3</code></b> — giúp kiểm tra đúp kết quả đúng 100%!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra và lập bảng chỉ đường của 3 trạm <code>S<sub>0</sub>, S<sub>1</sub>, S<sub>2</sub></code> theo công thức <code>(2r + b) mod 3</code>):</b> Từ trạng thái hiện tại <code>S<sub>r</sub></code> (<code>r ∈ {0, 1, 2}</code>) khi đọc một bit <code>b ∈ {0, 1}</code>, máy nhảy sang chỉ số mới là số dư của <code>2r + b</code> khi chia cho <code>3</code>:</p>
      <ul>
        <li>Đang ở <b><code>S<sub>0</sub></code> (<code>r = 0</code>)</b>: đọc <code>b = 0</code> cho <code>(0 + 0) mod 3 = 0 → S<sub>0</sub></code>; đọc <code>b = 1</code> cho <code>(0 + 1) mod 3 = 1 → S<sub>1</sub></code>.</li>
        <li>Đang ở <b><code>S<sub>1</sub></code> (<code>r = 1</code>)</b>: đọc <code>b = 0</code> cho <code>(2 + 0) mod 3 = 2 → S<sub>2</sub></code>; đọc <code>b = 1</code> cho <code>(2 + 1) mod 3 = 3 mod 3 = 0 → S<sub>0</sub></code>.</li>
        <li>Đang ở <b><code>S<sub>2</sub></code> (<code>r = 2</code>)</b>: đọc <code>b = 0</code> cho <code>(4 + 0) mod 3 = 1 → S<sub>1</sub></code>; đọc <code>b = 1</code> cho <code>(4 + 1) mod 3 = 5 mod 3 = 2 → S<sub>2</sub></code>.</li>
      </ul>
      <p><b>Bước 2 (Biểu diễn chuỗi hành trình 7 bước đọc xâu <code>1101001</code> từ trái sang phải):</b> Xuất phát từ trạm khởi đầu <code>S<sub>0</sub></code>, đi tuần tự qua 7 bit <code>1, 1, 0, 1, 0, 0, 1</code>:</p>
      <div class="math-block">S<sub>0</sub> —(1)→ S<sub>1</sub> —(1)→ S<sub>0</sub> —(0)→ S<sub>0</sub> —(1)→ S<sub>1</sub> —(0)→ S<sub>2</sub> —(0)→ S<sub>1</sub> —(1)→ S<sub>0</sub> &nbsp;⇒&nbsp; k = 0</div>
      <p><b>Bước 3 (Diễn giải từng bước di chuyển để kiểm soát chặt chẽ không trượt một bit nào):</b></p>
      <ul>
        <li><b>Bit 1 (<code>1</code>):</b> Đang ở <code>S<sub>0</sub></code> gặp <code>1</code> ⇒ chuyển sang <b><code>S<sub>1</sub></code></b>.</li>
        <li><b>Bit 2 (<code>1</code>):</b> Đang ở <code>S<sub>1</sub></code> gặp <code>1</code> ⇒ chuyển sang <b><code>S<sub>0</sub></code></b>.</li>
        <li><b>Bit 3 (<code>0</code>):</b> Đang ở <code>S<sub>0</sub></code> gặp <code>0</code> ⇒ giữ nguyên ở <b><code>S<sub>0</sub></code></b>.</li>
        <li><b>Bit 4 (<code>1</code>):</b> Đang ở <code>S<sub>0</sub></code> gặp <code>1</code> ⇒ chuyển sang <b><code>S<sub>1</sub></code></b>.</li>
        <li><b>Bit 5 (<code>0</code>):</b> Đang ở <code>S<sub>1</sub></code> gặp <code>0</code> ⇒ chuyển sang <b><code>S<sub>2</sub></code></b>.</li>
        <li><b>Bit 6 (<code>0</code>):</b> Đang ở <code>S<sub>2</sub></code> gặp <code>0</code> ⇒ chuyển sang <b><code>S<sub>1</sub></code></b>.</li>
        <li><b>Bit 7 — bit cuối cùng (<code>1</code>):</b> Đang ở <code>S<sub>1</sub></code> gặp <code>1</code> ⇒ chuyển về <b><code>S<sub>0</sub></code></b>!</li>
      </ul>
      <p>Khi đọc hết bit thứ 7, máy dừng lại tại trạng thái <code>S<sub>0</sub></code>, tức chỉ số cần tìm là <code>k = 0</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Giải mã bản chất Toán học để kiểm chứng độc lập: trong hệ nhị phân, mỗi khi viết nối thêm một bit <code>b</code> vào bên phải một số có giá trị thập phân <code>N</code> thì giá trị số mới tăng thành <code>2N + b</code> (giống như hệ thập phân viết thêm chữ số <code>b</code> vào bên phải số <code>N</code> thì thành <code>10N + b</code>!). Do đó phép cập nhật <code>r ← (2r + b) mod 3</code> luôn lưu giữ chính xác <b>số dư của số nhị phân khi chia cho <code>3</code></b>! Đổi xâu <code>1101001<sub>2</sub></code> ra hệ thập phân theo các bậc từ phải sang trái (<code>1, 2, 4, 8, 16, 32, 64</code>): <code>64 + 32 + 0 + 8 + 0 + 0 + 1 = 105 = 3 × 35</code> (chia hết cho <code>3</code>, dư <code>0</code>!). Khớp tuyệt đối <code>S<sub>0</sub></code>, vậy chỉ số <code>k</code> bằng <b>0</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Dấu hiệu Chia hết cho 3 siêu tốc trên Hệ nhị phân (Giống dấu hiệu chia hết cho 11 trên Hệ thập phân!):</b></p>
      <p><b>Bước 1 (Chứng minh bất biến <code>S<sub>k</sub></code> với <code>k = N mod 3</code>):</b> Khởi đầu chưa đọc bit nào tương ứng với số <code>N = 0</code> ở trạng thái <code>S<sub>0</sub></code> (dư <code>0</code>). Nếu tiền tố đã đọc có giá trị <code>N</code> chia <code>3</code> dư <code>r</code> (<code>N = 3q + r</code>), thì sau khi nối thêm bit <code>b</code> vào bên phải, tiền tố mới có giá trị <code>2N + b = 2(3q + r) + b = 6q + (2r + b)</code>, nên khi chia cho <code>3</code> có cùng số dư với <code>(2r + b) mod 3</code> — khớp 100% quy tắc chuyển trạng thái của chiếc máy <code>DFA</code>!</p>
      <p><b>Bước 2 (Mẹo tổng đan dấu tìm nhanh <code>1101001<sub>2</sub> mod 3</code> trong 3 giây):</b> Vì <code>2 ≡ −1 (mod 3)</code> nên các hàng nhị phân từ phải sang trái (<code>2<sup>0</sup>, 2<sup>1</sup>, 2<sup>2</sup>, 2<sup>3</sup>, 2<sup>4</sup>, 2<sup>5</sup>, 2<sup>6</sup></code>) khi chia cho <code>3</code> có số dư đan dấu lần lượt là <code>+1, −1, +1, −1, +1, −1, +1</code>! Áp dụng cho 7 chữ số của <code>1 1 0 1 0 0 1</code> (từ phải qua trái hoặc từ trái qua phải do độ dài lẻ 7 bit hai đầu đều là <code>2<sup>6</sup></code> và <code>2<sup>0</sup></code> mang dấu <code>+</code>): <code>(+1) − 1 + 0 − 1 + 0 − 0 + (+1) = 1 − 1 − 1 + 1 = 0 ≡ 0 (mod 3)</code>! Máy chắc chắn dừng tại <code>S<sub>0</sub></code>, tức <code>k =</code> <b>0</b>.</p>
    `
  });

  upgradeExam('316-4', {
    thinkingHtml: `
      <p><b>Mục 0 — Giải nghĩa nhanh khái niệm &amp; ký hiệu:</b> <b>Xâu nhị phân độ dài <code>6</code> bit</b> là một dãy gồm <code>6</code> ký tự mà mỗi vị trí chỉ viết chữ số <code>0</code> hoặc chữ số <code>1</code> (ví dụ <code>010010</code>, <code>110000</code>...; vì mỗi vị trí trong 6 vị trí có 2 cách chọn nên có tất cả <code>2<sup>6</sup> = 64</code> xâu). Còn <b>Trạng thái bẫy từ chối <code>C</code></b> trên máy <code>DFA</code> là một "hố khóa": tại <code>C</code> cả mũi tên <code>0</code> lẫn mũi tên <code>1</code> đều tự quay vòng lại chính <code>C</code>, nên một khi xâu đã rơi xuống <code>C</code> ở bất kỳ bước nào thì cuối bước thứ 6 chắc chắn vẫn bị nhốt ở <code>C</code>!</p>
      <p><b>Câu hỏi mở đường:</b> Có tới <code>64</code> xâu 6-bit, nếu ngồi viết tay cả <code>64</code> xâu rồi dò từng xâu qua máy <code>DFA</code> thì vừa cực lâu vừa gần như chắc chắn đếm thiếu hoặc đếm lộn 1–2 xâu!</p>
      <p><b>Chìa khóa mở bài toán:</b> Có 2 cách tính chính xác 100% trong 30 giây: (1) Lập bảng <b>Quy hoạch động 3 cột <code>(a<sub>k</sub>, b<sub>k</sub>, c<sub>k</sub>)</code></b> cộng số đường đi vào từng trạm từ <code>k = 1</code> đến <code>k = 6</code>; hoặc (2) Phát hiện máy chỉ rơi vào <code>C</code> khi gặp cặp <b><code>"11"</code></b> liên tiếp, rồi lấy <code>64</code> trừ số xâu không có <code>"11"</code>!</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập công thức Quy hoạch động đếm số xâu dừng tại mỗi trạng thái <code>A, B, C</code> sau <code>k</code> bit):</b> Với mỗi độ dài <code>k</code> (từ <code>0</code> đến <code>6</code>), gọi <code>a<sub>k</sub>, b<sub>k</sub>, c<sub>k</sub></code> lần lượt là số lượng xâu nhị phân độ dài <code>k</code> đưa máy từ trạm xuất phát <code>A</code> đến dừng tại trạm <code>A</code>, trạm <code>B</code> và trạm <code>C</code>. Nhìn vào các mũi tên <b>đi vào</b> từng trạm theo luật của đề bài (<code>A: 0→A, 1→B</code>; <code>B: 0→A, 1→C</code>; <code>C: 0→C, 1→C</code>):</p>
      <ul>
        <li><b>Mũi tên đi vào <code>A</code>:</b> Có thể đi từ <code>A</code> (đọc bit <code>0</code>) hoặc đi từ <code>B</code> (đọc bit <code>0</code>) ⇒ <code>a<sub>k</sub> = a<sub>k−1</sub> + b<sub>k−1</sub></code>.</li>
        <li><b>Mũi tên đi vào <code>B</code>:</b> Chỉ có duy nhất một đường từ <code>A</code> (đọc bit <code>1</code>) ⇒ <code>b<sub>k</sub> = a<sub>k−1</sub></code>.</li>
        <li><b>Mũi tên đi vào <code>C</code>:</b> Đi từ <code>B</code> (đọc bit <code>1</code>), hoặc vốn đã ở sẵn trong <code>C</code> rồi đọc thêm bit <code>0</code> hay bit <code>1</code> (có <code>2</code> lựa chọn đều giữ lại ở <code>C</code>!) ⇒ <code>c<sub>k</sub> = b<sub>k−1</sub> + 2 × c<sub>k−1</sub></code>.</li>
      </ul>
      <p><b>Bước 2 (Công thức truy hồi trung tâm và điều kiện xuất phát tại <code>k = 0</code>):</b> Trước khi đọc bit nào (<code>k = 0</code>, xâu rỗng), máy đang đứng sẵn tại <code>A</code> nên <code>(a<sub>0</sub>, b<sub>0</sub>, c<sub>0</sub>) = (1, 0, 0)</code>:</p>
      <div class="math-block">a<sub>k</sub> = a<sub>k−1</sub> + b<sub>k−1</sub>, &nbsp;&nbsp;&nbsp; b<sub>k</sub> = a<sub>k−1</sub>, &nbsp;&nbsp;&nbsp; c<sub>k</sub> = b<sub>k−1</sub> + 2c<sub>k−1</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; Tại k = 6: (a<sub>6</sub>, b<sub>6</sub>, c<sub>6</sub>) = (13, 8, 43)</div>
      <p><b>Bước 3 (Tính tuần tự từng nấc từ <code>k = 1</code> đến <code>k = 6</code> và kiểm tra tổng <code>2<sup>k</sup></code> ở mỗi dòng):</b></p>
      <ul>
        <li><b><code>k = 1</code>:</b> <code>a<sub>1</sub> = 1 + 0 = 1</code>, &nbsp; <code>b<sub>1</sub> = 1</code>, &nbsp; <code>c<sub>1</sub> = 0 + 2(0) = 0</code>. <i>(Tổng: <code>1 + 1 + 0 = 2 = 2<sup>1</sup></code>)</i>.</li>
        <li><b><code>k = 2</code>:</b> <code>a<sub>2</sub> = 1 + 1 = 2</code>, &nbsp; <code>b<sub>2</sub> = 1</code>, &nbsp; <code>c<sub>2</sub> = 1 + 2(0) = 1</code>. <i>(Tổng: <code>2 + 1 + 1 = 4 = 2<sup>2</sup></code> — xâu duy nhất vào C là <code>11</code>)</i>.</li>
        <li><b><code>k = 3</code>:</b> <code>a<sub>3</sub> = 2 + 1 = 3</code>, &nbsp; <code>b<sub>3</sub> = 2</code>, &nbsp; <code>c<sub>3</sub> = 1 + 2(1) = 3</code>. <i>(Tổng: <code>3 + 2 + 3 = 8 = 2<sup>3</sup></code>)</i>.</li>
        <li><b><code>k = 4</code>:</b> <code>a<sub>4</sub> = 3 + 2 = 5</code>, &nbsp; <code>b<sub>4</sub> = 3</code>, &nbsp; <code>c<sub>4</sub> = 2 + 2(3) = 8</code>. <i>(Tổng: <code>5 + 3 + 8 = 16 = 2<sup>4</sup></code>)</i>.</li>
        <li><b><code>k = 5</code>:</b> <code>a<sub>5</sub> = 5 + 3 = 8</code>, &nbsp; <code>b<sub>5</sub> = 5</code>, &nbsp; <code>c<sub>5</sub> = 3 + 2(8) = 19</code>. <i>(Tổng: <code>8 + 5 + 19 = 32 = 2<sup>5</sup></code>)</i>.</li>
        <li><b><code>k = 6</code>:</b> <code>a<sub>6</sub> = 8 + 5 = 13</code>, &nbsp; <code>b<sub>6</sub> = 8</code>, &nbsp; <code>c<sub>6</sub> = 5 + 2(19) = 5 + 38 = 43</code>. <i>(Tổng: <code>13 + 8 + 43 = 64 = 2<sup>6</sup></code>)</i>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra cột <code>c<sub>k</sub></code> ở hai bậc nhỏ dễ liệt kê tay: với <code>k = 2</code> có đúng <code>1</code> xâu vào <code>C</code> là <code>11</code> (khớp <code>c<sub>2</sub> = 1</code>); với <code>k = 3</code> các xâu chứa <code>11</code> bị từ chối gồm <code>110, 111, 011</code> có đúng <code>3</code> xâu (khớp <code>c<sub>3</sub> = 3</code>!); và ở bậc <code>k = 6</code> tổng ba cột <code>13 + 8 + 43 = 64</code> bảo toàn không thất thoát một xâu nào. Vậy trong 64 xâu 6-bit, có đúng <b>43</b> xâu bị máy từ chối.</p>
    `,
    secondWayHtml: `
      <p><b>Giải mã Ngôn ngữ của máy Otomat (Cấm cặp <code>"11"</code>) &amp; Đếm Phần bù bằng Dãy số Fibonacci:</b></p>
      <p><b>Bước 1 (Hiểu chiếc máy <code>DFA</code> đang kiểm tra điều kiện gì):</b> Hãy đọc ý nghĩa thực sự của 3 trạm: trạm <code>A</code> là <i>"an toàn và bit vừa đọc không phải <code>1</code>"</i>; khi gặp một số <code>1</code> máy bước sang trạm cảnh giới <code>B</code> (<i>"vừa gặp một số <code>1</code>!"</i>). Tại <code>B</code>, nếu bit kế tiếp là <code>0</code> thì máy thở phào quay về <code>A</code>, nhưng nếu bit kế tiếp lại là <code>1</code> (tức xuất hiện <b>hai chữ số <code>1</code> đứng liền kề nhau <code>"11"</code></b>!) thì máy sập xuống hố bẫy <code>C</code> và bị khóa ở <code>C</code> mãi mãi! Vậy một xâu <b>được máy chấp nhận</b> (thoát khỏi <code>C</code>, dừng ở <code>A</code> hoặc <code>B</code>) khi và chỉ khi xâu đó <b>không có hai số <code>1</code> nào đứng cạnh nhau</b>!</p>
      <p><b>Bước 2 (Đếm số xâu hợp lệ không chứa <code>"11"</code> bằng quy luật Fibonacci rồi lấy Phần bù):</b> Gọi <code>S<sub>k</sub></code> là số xâu độ dài <code>k</code> không chứa <code>"11"</code>. Xâu đó nếu bắt đầu bằng <code>0</code> thì <code>k − 1</code> bit sau chọn tự do không chứa <code>"11"</code> (có <code>S<sub>k−1</sub></code> cách); nếu bắt đầu bằng <code>1</code> thì bit thứ hai bắt buộc phải là <code>0</code> (bắt đầu bằng <code>10...</code>) nên <code>k − 2</code> bit còn lại có <code>S<sub>k−2</sub></code> cách! Vậy <code>S<sub>k</sub> = S<sub>k−1</sub> + S<sub>k−2</sub></code>:</p>
      <ul>
        <li><code>S<sub>1</sub> = 2</code> (xâu <code>0, 1</code>); &nbsp; <code>S<sub>2</sub> = 3</code> (xâu <code>00, 01, 10</code>).</li>
        <li>Tính tiếp: <code>S<sub>3</sub> = 2 + 3 = 5</code>; &nbsp; <code>S<sub>4</sub> = 3 + 5 = 8</code>; &nbsp; <code>S<sub>5</sub> = 5 + 8 = 13</code>; &nbsp; <code>S<sub>6</sub> = 8 + 13 = 21</code> xâu hợp lệ!</li>
      </ul>
      <p>Lấy tổng không gian mẫu <code>2<sup>6</sup> = 64</code> xâu trừ đi <code>21</code> xâu được chấp nhận, số xâu bị máy từ chối là <code>64 − 21 =</code> <b>43</b> xâu.</p>
    `
  });

})();
