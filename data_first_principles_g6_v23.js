/* V23 — LỜI GIẢI & Ý TƯỞNG DẠY TỪ GỐC KHỐI LỚP 6 (64 ĐỀ: 101-1 .. 116-4) */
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

  /* =========================================================================
     CHUYÊN ĐỀ 01 (ID 101): SỐ HỌC ƯỚC SỐ & SỐ CHÍNH PHƯƠNG (101-1 .. 101-4)
     ========================================================================= */

  upgradeExam('101-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Nếu số tự nhiên <code>n</code> chia hết cho số tự nhiên <code>k</code>, ta gọi <code>n</code> là <i>bội</i> của <code>k</code> và gọi <code>k</code> là một <i>ước</i> của <code>n</code> (ví dụ <code>12 ÷ 3 = 4</code> chia hết nên <code>3</code> là ước của <code>12</code>). Còn <i>số chính phương</i> đơn giản là số bằng một số tự nhiên nhân với chính nó, như <code>1 = 1 × 1</code>, <code>4 = 2 × 2</code>, <code>9 = 3 × 3</code>.</li>
        <li><b>Câu hỏi mở đường:</b> Nếu ngồi kẻ bảng <code>100</code> chiếc tủ rồi mô phỏng lần lượt từng học sinh từ thứ <code>1</code> đến thứ <code>100</code> đi đóng – mở, ta phải thực hiện hàng trăm thao tác và chỉ cần đánh dấu nhầm một ô là sai ngay kết quả.</li>
        <li><b>Chìa khóa mở bài toán:</b> Hãy theo dõi riêng một chiếc tủ số <code>n</code>: ban đầu tủ ĐÓNG, cứ bị chạm <code>1</code> lần thì MỞ, chạm <code>2</code> lần lại ĐÓNG, chạm <code>3</code> lần lại MỞ. Vậy tủ số <code>n</code> kết thúc ở trạng thái MỞ khi và chỉ khi nó có một <b>số lẻ các ước tự nhiên</b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử trực tiếp trên các tủ nhỏ <code>1..6</code> để tự thấy quy luật từ gốc):</b> Học sinh thứ <code>k</code> chỉ chạm vào tủ số <code>n</code> khi <code>n</code> là bội của <code>k</code>, hay nói ngược lại: <code>k</code> là một ước tự nhiên của <code>n</code>. Ta kiểm tra 6 tủ đầu tiên (ban đầu đều ĐÓNG):</p>
      <ul>
        <li><b>Tủ số 1:</b> chỉ chia hết cho <code>{1}</code> (bị chạm <code>1</code> lần — lẻ) ⇒ <b>MỞ</b>.</li>
        <li><b>Tủ số 2, 3, 5:</b> mỗi số chỉ chia hết cho <code>{1, chính nó}</code> (bị chạm <code>2</code> lần: mở rồi đóng lại — chẵn) ⇒ ĐÓNG.</li>
        <li><b>Tủ số 4:</b> chia hết cho <code>{1, 2, 4}</code> (bị chạm <code>3</code> lần: Mở → Đóng → Mở — lẻ) ⇒ <b>MỞ</b>.</li>
        <li><b>Tủ số 6:</b> chia hết cho <code>{1, 2, 3, 6}</code> (bị chạm <code>4</code> lần — chẵn) ⇒ ĐÓNG.</li>
      </ul>
      <p><b>Bước 2 (Ghép cặp các ước để tìm điều kiện số lượng ước là số lẻ):</b> Với một tủ số <code>n</code> bất kỳ, nếu <code>d</code> là ước của <code>n</code> thì thương số <code>n ÷ d</code> cũng là ước của <code>n</code> (vì <code>d × (n ÷ d) = n</code>). Như vậy các học sinh chạm vào tủ <code>n</code> luôn đi theo từng cặp <code>(d, n ÷ d)</code>: người đi trước mở ra thì người đối ứng đi sau đóng lại! Tổng số ước của <code>n</code> chỉ có thể là <b>số lẻ</b> khi có đúng một ước tự bắt cặp với chính mình (không có người thứ hai đóng lại):</p>
      <div class="math-block">d = ${frac('n', 'd')} &nbsp;⇔&nbsp; d × d = n &nbsp;⇔&nbsp; n = d<sup>2</sup> ≤ 100</div>
      <p><b>Bước 3 (Tính tuần tự các số chính phương từ <code>1</code> đến <code>100</code>):</b> Thay lần lượt các số tự nhiên <code>d = 1, 2, 3, ...</code> vào công thức <code>n = d × d</code> và giữ các số không vượt quá <code>100</code>:</p>
      <ul>
        <li><code>1 × 1 = 1</code>; &nbsp; <code>2 × 2 = 4</code>; &nbsp; <code>3 × 3 = 9</code>; &nbsp; <code>4 × 4 = 16</code>; &nbsp; <code>5 × 5 = 25</code>;</li>
        <li><code>6 × 6 = 36</code>; &nbsp; <code>7 × 7 = 49</code>; &nbsp; <code>8 × 8 = 64</code>; &nbsp; <code>9 × 9 = 81</code>; &nbsp; <code>10 × 10 = 100</code>.</li>
        <li>Từ <code>d = 11</code> trở đi: <code>11 × 11 = 121 &gt; 100</code> (vượt quá số tủ trên hành lang nên dừng lại).</li>
      </ul>
      <p>Đếm danh sách trên (tương ứng <code>d</code> chạy từ <code>1</code> đến <code>10</code>), ta thu được đúng <code>10</code> chiếc tủ.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chiếc tủ cuối cùng số <code>100</code>: các ước của <code>100</code> gồm 4 cặp <code>(1, 100), (2, 50), (4, 25), (5, 20)</code> và số <code>10</code> đứng riêng lẻ, tổng cộng <code>4 × 2 + 1 = 9</code> học sinh chạm vào (9 là số lẻ ⇒ tủ <code>100</code> đang MỞ, khớp hoàn toàn!). Kiểm tra thêm một tủ không chính phương như tủ <code>12</code> có 3 cặp <code>(1, 12), (2, 6), (3, 4)</code> gồm <code>6</code> lần chạm (chẵn ⇒ ĐÓNG). Vậy có tất cả <b>10</b> chiếc tủ đang mở.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Cô lập 10 chiếc tủ đầu tiên để quan sát trực quan):</b> Vì mọi học sinh mang số thứ tự <code>k ≥ 11</code> chỉ chạm vào các bội của <code>k</code> (nhỏ nhất là tủ số <code>11</code>), họ không bao giờ đụng tới các tủ từ <code>1</code> đến <code>10</code>. Nhờ vậy trạng thái cuối cùng của 10 tủ đầu tiên được quyết định trọn vẹn ngay sau lượt của 10 học sinh đầu:</p>
      <ul>
        <li>Tủ <code>1</code> (chạm bởi <code>1</code> → 1 lần), tủ <code>4</code> (chạm bởi <code>1, 2, 4</code> → 3 lần), tủ <code>9</code> (chạm bởi <code>1, 3, 9</code> → 3 lần) đều bị chạm số lẻ lần nên kết thúc ở trạng thái <b>MỞ</b>.</li>
        <li>Bảy tủ còn lại là <code>2, 3, 5, 7</code> (2 lần chạm) và <code>6, 8, 10</code> (4 lần chạm) đều bị chạm số chẵn lần nên kết thúc ở trạng thái ĐÓNG.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh quy luật ghép cặp ước cho mọi <code>n ≤ 100</code>):</b> Vì sao chỉ <code>1, 4, 9</code> mở mà các số khác lại đóng? Xét mọi ước <code>d</code> của số <code>n</code>, ta luôn ghép được <code>d</code> với thương <code>d' = n ÷ d</code>:</p>
      <div class="math-block">Nếu n không phải số chính phương ⇒ mọi cặp (d, ${frac('n', 'd')}) đều gồm 2 số khác nhau ⇒ tổng số ước là số chẵn (ĐÓNG)</div>
      <p>Ngược lại, nếu <code>n = k × k</code> là số chính phương thì ngoài các cặp 2 ước khác nhau còn có đúng 1 ước đứng một mình là <code>d = k</code> (vì <code>n ÷ k = k</code>), làm tổng số ước trở thành <b>số lẻ</b> nên tủ chắc chắn <b>MỞ</b>!</p>
      <p><b>Bước 3 (Đếm số tủ mở trong phạm vi 100):</b> Với <code>1 ≤ k × k ≤ 100</code>, số tự nhiên <code>k</code> nhận đúng các giá trị <code>1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code>, cho các tủ mở mang số <code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code> — tổng cộng <b>10</b> chiếc tủ đang mở.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Công thức đếm số lượng ước từ phép tách thừa số nguyên tố):</b> Tủ số <code>1</code> chỉ có <code>1</code> ước tự nhiên là <code>1</code> (số lẻ) nên đang <b>MỞ</b>. Với mọi số tự nhiên <code>n &gt; 1</code>, ta tách <code>n</code> thành tích các lũy thừa của các số nguyên tố khác nhau: <span class="m-inline">n = p<sub>1</sub><sup>a<sub>1</sub></sup> × p<sub>2</sub><sup>a<sub>2</sub></sup> × ··· × p<sub>m</sub><sup>a<sub>m</sub></sup></span> (ví dụ <code>36 = 2<sup>2</sup> × 3<sup>2</sup></code>). Để tạo ra một ước tự nhiên của <code>n</code>, số mũ của <span class="m-inline">p<sub>1</sub></span> có thể chọn từ <code>0, 1, ..., a<sub>1</sub></code> (gồm <span class="m-inline">a<sub>1</sub> + 1</span> cách chọn); tương tự <span class="m-inline">p<sub>2</sub></span> có <span class="m-inline">a<sub>2</sub> + 1</span> cách chọn... Nhân số cách chọn độc lập ở từng thừa số, tổng số ước tự nhiên của <code>n</code> là:</p>
      <div class="math-block">Số ước của n = (a<sub>1</sub> + 1) × (a<sub>2</sub> + 1) × ··· × (a<sub>m</sub> + 1)</div>
      <p><b>Bước 2 (Điều kiện để tích là một số lẻ):</b> Một tích các số tự nhiên chỉ là số lẻ khi và chỉ khi <b>tất cả các thừa số trong tích đều là số lẻ</b> (vì chỉ cần lẫn một thừa số chẵn là cả tích thành số chẵn ngay!). Muốn mọi ngoặc <span class="m-inline">a<sub>i</sub> + 1</span> đều là số lẻ thì mọi số mũ <span class="m-inline">a<sub>i</sub></span> đều phải là <b>số chẵn</b> (<span class="m-inline">a<sub>i</sub> = 2 × b<sub>i</sub></span>).</p>
      <p><b>Bước 3 (Gom thành bình phương và kết luận):</b> Khi mọi số mũ đều chẵn, ta gom được <span class="m-inline">n = (p<sub>1</sub><sup>b<sub>1</sub></sup> × ··· × p<sub>m</sub><sup>b<sub>m</sub></sup>)<sup>2</sup> = k<sup>2</sup></span> (tính gộp cả <code>1 = 1<sup>2</sup></code>). Điều kiện <code>1 ≤ k<sup>2</sup> ≤ 100</code> cho <code>1 ≤ k ≤ 10</code>, tức có chính xác <b>10</b> chiếc tủ đang mở.</p>
    `
  });

  upgradeExam('101-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Số nguyên tố</i> là số tự nhiên lớn hơn <code>1</code> chỉ chia hết cho đúng 2 số là <code>1</code> và chính nó (như <code>2, 3, 5, 7, 11...</code>); còn <i>hợp số</i> là số tự nhiên lớn hơn <code>1</code> có thêm ước khác ngoài <code>1</code> và chính nó (như <code>4, 6, 8, 9, 10...</code>; lưu ý số <code>1</code> không là số nguyên tố cũng không là hợp số).</li>
        <li><b>Câu hỏi mở đường:</b> Nếu ngồi liệt kê toàn bộ các ước của từng số từ <code>1</code> đến <code>100</code> để xem số nào có đúng <code>3</code> ước thì vừa tốn nhiều thời gian, vừa rất dễ đếm sót ước ở các số lớn như <code>49, 81, 91</code>.</li>
        <li><b>Chìa khóa mở bài toán:</b> Tủ số <code>n</code> bị đổi trạng thái đúng <code>3</code> lần nghĩa là <code>n</code> có <b>đúng 3 ước tự nhiên</b>. Vì <code>3</code> là một số lẻ, theo kết quả Đề 1 thì <code>n</code> trước hết bắt buộc phải là một số chính phương <code>n = d × d</code> — giúp thu hẹp ngay phạm vi từ <code>100</code> số xuống chỉ còn <code>10</code> số!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dịch dữ kiện sang số ước và thử trên các số chính phương nhỏ):</b> Mỗi lần tủ số <code>n</code> bị đổi trạng thái tương ứng với một học sinh là ước tự nhiên của <code>n</code> đi qua. Vậy tủ <code>n</code> bị đổi trạng thái đúng <code>3</code> lần khi và chỉ khi <code>n</code> có <b>đúng 3 ước tự nhiên</b>. Vì <code>3</code> là số lẻ nên <code>n</code> phải là số chính phương <code>n = d × d</code>. Thử nhanh vài giá trị đầu:</p>
      <ul>
        <li><code>d = 1 ⇒ n = 1</code>: chỉ có <code>1</code> ước duy nhất là <code>{1}</code> (không đủ 3 ước → loại).</li>
        <li><code>d = 2 ⇒ n = 4</code>: có các ước <code>{1, 2, 4}</code> (đúng <code>3</code> ước → nhận).</li>
        <li><code>d = 3 ⇒ n = 9</code>: có các ước <code>{1, 3, 9}</code> (đúng <code>3</code> ước → nhận).</li>
        <li><code>d = 4 ⇒ n = 16</code>: vì <code>4</code> chia hết cho <code>2</code> nên <code>16</code> có tới <code>5</code> ước <code>{1, 2, 4, 8, 16}</code> (vượt quá 3 ước → loại).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập điều kiện chính xác để <code>n = d × d</code> có đúng 3 ước):</b> Với mọi <code>d &gt; 1</code>, số <code>n = d × d</code> luôn có sẵn 3 ước tự nhiên phân biệt là <code>1 &lt; d &lt; d<sup>2</sup></code>. Nếu <code>d</code> là hợp số (tức <code>d</code> chia hết cho một số <code>c</code> nằm giữa <code>1</code> và <code>d</code>), thì <code>n</code> cũng chia hết cho <code>c</code> nên <code>n</code> có ít nhất 4 ước <code>{1, c, d, d<sup>2</sup>}</code> (bị loại). Ngược lại, nếu <code>d = p</code> là <b>số nguyên tố</b>, thì <code>p × p</code> không thể chia hết cho bất kỳ số nào khác ngoài <code>1, p</code> và <code>p<sup>2</sup></code>:</p>
      <div class="math-block">n có đúng 3 ước tự nhiên &nbsp;⇔&nbsp; n = p<sup>2</sup> ≤ 100 &nbsp;(với p là số nguyên tố)</div>
      <p><b>Bước 3 (Xét tuần tự các giá trị <code>p ≤ 10</code> để tìm đủ tất cả nghiệm):</b> Vì <code>p × p ≤ 100</code> nên số tự nhiên <code>p</code> không vượt quá <code>10</code>. Kiểm tra từng số từ <code>2</code> đến <code>10</code>:</p>
      <ul>
        <li>Các số nguyên tố từ <code>2</code> đến <code>10</code> là: <code>p = 2</code> (cho tủ <code>2 × 2 = 4</code>), <code>p = 3</code> (cho tủ <code>3 × 3 = 9</code>), <code>p = 5</code> (cho tủ <code>5 × 5 = 25</code>), và <code>p = 7</code> (cho tủ <code>7 × 7 = 49</code>).</li>
        <li>Các số còn lại <code>4, 6, 8, 9, 10</code> đều là hợp số (tạo ra các tủ <code>16, 36, 64, 81, 100</code> đều có từ <code>5</code> đến <code>9</code> ước nên bị loại hoàn toàn).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu trực tiếp 4 chiếc tủ vừa tìm được trên hành lang: tủ <code>4</code> bị chạm bởi học sinh <code>{1, 2, 4}</code>; tủ <code>9</code> bởi <code>{1, 3, 9}</code>; tủ <code>25</code> bởi <code>{1, 5, 25}</code>; tủ <code>49</code> bởi <code>{1, 7, 49}</code> — cả bốn chiếc tủ đều bị đổi trạng thái đúng <code>3</code> lần. Kết luận có tất cả <b>4</b> chiếc tủ thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dùng quy tắc đếm ước qua số mũ thừa số nguyên tố):</b> Số <code>n = 1</code> chỉ có <code>1</code> ước nên loại ngay. Xét số tự nhiên <code>n &gt; 1</code> khi tách thành tích lũy thừa các số nguyên tố khác nhau: <span class="m-inline">n = p<sub>1</sub><sup>a<sub>1</sub></sup> × p<sub>2</sub><sup>a<sub>2</sub></sup> × ··· × p<sub>m</sub><sup>a<sub>m</sub></sup></span> (với mỗi số mũ <span class="m-inline">a<sub>i</sub> ≥ 1</span> nên <span class="m-inline">a<sub>i</sub> + 1 ≥ 2</span>). Tổng số ước tự nhiên của <code>n</code> bằng tích các ngoặc:</p>
      <div class="math-block">(a<sub>1</sub> + 1) × (a<sub>2</sub> + 1) × ··· × (a<sub>m</sub> + 1) = 3</div>
      <p>Nếu <code>n</code> có từ <code>2</code> thừa số nguyên tố khác nhau trở lên (<code>m ≥ 2</code>), thì tích ở vế trái ít nhất bằng <code>2 × 2 = 4 &gt; 3</code> (vô lý!). Mặt khác <code>3</code> là số nguyên tố chỉ viết được thành <code>3</code> (không tách thành tích hai số lớn hơn 1 được), nên bắt buộc chỉ có <code>m = 1</code> thừa số nguyên tố duy nhất với <span class="m-inline">a<sub>1</sub> + 1 = 3 ⇔ a<sub>1</sub> = 2</span>. Suy ra <span class="m-inline">n = p<sub>1</sub><sup>2</sup> ≤ 100 ⇔ p<sub>1</sub> ≤ 10</span>. Chọn các số nguyên tố nhỏ hơn hoặc bằng <code>10</code> là <code>{2, 3, 5, 7}</code>, ta thu được đúng <b>4</b> chiếc tủ (<code>4, 9, 25, 49</code>).</p>
    `
  });

  upgradeExam('101-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi đặt các vách ngăn trên một hàng thẳng, <i>số khoảng trống ở hai bên và xen giữa</i> luôn nhiều hơn số vách ngăn đúng <code>1</code> đơn vị (ví dụ treo <code>2</code> chiếc áo sẽ chia thanh móc thành <code>2 + 1 = 3</code> khoảng trống: trước áo 1, giữa hai áo, và sau áo 2). Còn phép biến đổi <code>a × 1 + a × x = a × (1 + x)</code> chính là tính chất đặt thừa số chung của phép nhân đối với phép cộng.</li>
        <li><b>Câu hỏi mở đường:</b> Nếu thử lần lượt số áo <code>c = 1, 2, 3, ..., 34</code> rồi lấy <code>35 − c</code> chia thử cho <code>c + 1</code> thì phải làm tới <code>34</code> phép chia, vừa lâu vừa cực dễ nhầm lẫn.</li>
        <li><b>Chìa khóa mở bài toán:</b> Ta có <code>c</code> chiếc áo nhưng lại có <code>c + 1</code> khoảng móc trống (lệch nhau đúng <code>1</code> chiếc áo). Chỉ cần tưởng tượng <b>gắn thêm <code>1</code> chiếc móc ảo treo <code>1</code> chiếc áo ảo ở cuối hàng</b>, tổng số móc tăng thành <code>35 + 1 = 36</code> sẽ chia đều khít thành <code>c + 1</code> cụm giống hệt nhau!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ mô hình nhỏ để lập biểu thức đếm móc chính xác):</b> Gọi <code>c</code> là số chiếc áo khoác mà Paulina treo (<code>c ≥ 1</code> vì có ít nhất 1 áo) và gọi <code>x</code> là số móc trống ở mỗi khoảng bằng nhau (<code>x ≥ 1</code> vì có ít nhất 1 móc trống). Hãy thử nhìn với <code>c = 2</code> chiếc áo: sơ đồ trên thanh ngang từ trái sang phải là <code>[x móc trống] — Áo 1 — [x móc trống] — Áo 2 — [x móc trống]</code> (gồm <code>2</code> móc treo áo và <code>3</code> khoảng trống). Tổng quát với <code>c</code> chiếc áo, thanh ngang luôn gồm <code>c</code> móc có treo áo và <code>c + 1</code> khoảng móc trống (mỗi khoảng <code>x</code> móc), tổng cộng là <code>c + (c + 1) × x = 35</code>.</p>
      <p><b>Bước 2 (Cộng thêm <code>1</code> vào hai vế để đặt thừa số chung đưa về tích bằng <code>36</code>):</b> Quan sát vế trái <code>c + (c + 1) × x</code>: số hạng thứ hai đã có ngoặc <code>(c + 1)</code>, còn số hạng đầu là <code>c</code> chỉ thiếu đúng <code>+1</code> để cũng biến thành <code>(c + 1)</code>. Ta cộng <code>1</code> vào cả hai vế của đẳng thức:</p>
      <div class="math-block">(c + 1) + (c + 1) × x = 35 + 1 &nbsp;⇔&nbsp; (c + 1) × (1 + x) = 36</div>
      <p><b>Bước 3 (Tìm toàn bộ các ước của <code>36</code> và lọc theo điều kiện biên):</b> Các cặp số tự nhiên nhân với nhau bằng <code>36</code> là <code>1 × 36</code>, <code>2 × 18</code>, <code>3 × 12</code>, <code>4 × 9</code> và <code>6 × 6</code>, cho tất cả <code>9</code> ước tự nhiên của <code>36</code> là: <code>1, 2, 3, 4, 6, 9, 12, 18, 36</code>. Xét điều kiện của đề bài:</p>
      <ul>
        <li>Vì <code>c ≥ 1</code> nên <code>c + 1 ≥ 2</code> ⇒ phải <b>loại</b> ước <code>c + 1 = 1</code> (ứng với <code>0</code> chiếc áo).</li>
        <li>Vì <code>x ≥ 1</code> nên <code>1 + x ≥ 2</code>, suy ra <code>c + 1 = 36 ÷ (1 + x) ≤ 36 ÷ 2 = 18</code> ⇒ phải <b>loại</b> ước <code>c + 1 = 36</code> (ứng với <code>x = 0</code> móc trống, tức treo kín cả 35 móc không chừa móc trống nào!).</li>
        <li>Với mỗi ước trong <code>9 − 2 = 7</code> ước còn lại <code>c + 1 ∈ {2, 3, 4, 6, 9, 12, 18}</code>, ta trừ đi <code>1</code> để tìm <code>c</code> và tính tương ứng <code>x = 36 ÷ (c + 1) − 1</code>:
          <code>(c = 1, x = 17)</code>; <code>(c = 2, x = 11)</code>; <code>(c = 3, x = 8)</code>; <code>(c = 5, x = 5)</code>; <code>(c = 8, x = 3)</code>; <code>(c = 11, x = 2)</code>; <code>(c = 17, x = 1)</code> — tất cả 7 cặp đều nguyên dương hợp lệ.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra hai đầu danh sách: nếu treo <code>c = 1</code> chiếc áo ở chính giữa thì trước có <code>17</code> móc trống, sau có <code>17</code> móc trống (<code>17 + 1 + 17 = 35</code> móc ✓); nếu treo <code>c = 17</code> chiếc áo xen kẽ với <code>18</code> khoảng mỗi khoảng <code>1</code> móc trống thì tổng là <code>17 + 18 × 1 = 35</code> móc ✓. Vậy có chính xác <b>7</b> số lượng áo khác nhau thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tư duy ghép cụm trực quan bằng "chiếc móc ảo thứ 36"):</b> Hãy quan sát thanh ngang gồm <code>35</code> chiếc móc thực tế của Paulina: cứ mỗi chiếc áo đều đi kèm với một đoạn gồm <code>x</code> chiếc móc trống nằm ngay phía bên trái nó, ghép lại thành một cụm chuẩn dài <code>x + 1</code> chiếc móc (gồm <code>x</code> móc trống đi trước và <code>1</code> móc treo áo chốt cuối). Đi hết <code>c</code> chiếc áo là hết <code>c</code> cụm như vậy, ở tận cùng bên phải thanh ngang chỉ còn lẻ ra đoạn cuối gồm <code>x</code> chiếc móc trống mà chưa có áo chốt cuối!</p>
      <p>Bây giờ ta tưởng tượng lắp thêm <b><code>1</code> chiếc móc ảo thứ <code>36</code></b> vào đầu bên phải và treo lên đó <code>1</code> chiếc áo ảo: lập tức đoạn cuối cũng đủ <code>x + 1</code> móc, và cả thanh <code>36</code> móc được chia đều khít thành <code>c + 1</code> cụm bằng nhau (mỗi cụm dài <code>x + 1</code> móc):</p>
      <div class="math-block">Số cụm × Độ dài mỗi cụm = (c + 1) × (x + 1) = 36</div>
      <p>Vì có ít nhất <code>1</code> áo thật (<code>c + 1 ≥ 2</code>) và mỗi khoảng có ít nhất <code>1</code> móc trống (<code>x + 1 ≥ 2</code>), ta lấy tổng số ước của <code>36</code> là <code>9</code> ước (<code>1, 2, 3, 4, 6, 9, 12, 18, 36</code>) bỏ đi hai ước đầu – cuối <code>1</code> và <code>36</code>, còn lại đúng <code>9 − 2 =</code> <b>7</b> số lượng áo khác nhau!</p>
    `
  });

  upgradeExam('101-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Ước lẻ</i> của một số đơn giản là các ước tự nhiên của nó mà là số lẻ (ví dụ số <code>12</code> có các ước <code>1, 2, 3, 4, 6, 12</code> thì các ước lẻ chỉ là <code>1</code> và <code>3</code>). Mọi số tự nhiên nếu cứ chia liên tiếp cho <code>2</code> tới khi ra kết quả lẻ thì luôn tách được thành <code>(lũy thừa của 2) × (một số lẻ)</code>, ví dụ <code>18 = 2 × 9</code>, <code>24 = 8 × 3 = 2<sup>3</sup> × 3</code>, còn <code>25 = 1 × 25</code>.</li>
        <li><b>Câu hỏi mở đường:</b> Rất nhiều học sinh đoán nhầm rằng "học sinh số chẵn nghỉ thì tủ chẵn không mở hoặc chỉ còn 5 tủ chính phương lẻ mở"! Đoán vậy là sai ngay từ tủ số <code>2</code>: học sinh số <code>1</code> mở tủ <code>2</code>, còn học sinh số <code>2</code> được nghỉ ở nhà nên tủ <code>2</code> vẫn đang MỞ!</li>
        <li><b>Chìa khóa mở bài toán:</b> Tủ số <code>n</code> chỉ bị chạm bởi các học sinh mang số lẻ, nên tủ mở ở cuối khi và chỉ khi <code>n</code> có <b>số lẻ các ước lẻ</b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử trực tiếp trên 8 chiếc tủ đầu khi chỉ học sinh số lẻ đi qua):</b> Khi các học sinh số chẵn nghỉ hết, chỉ các học sinh số lẻ <code>1, 3, 5, 7, ...</code> đi đổi trạng thái tủ. Ta kiểm tra nhanh các tủ từ <code>1</code> đến <code>8</code>:</p>
      <ul>
        <li><b>Tủ 1:</b> ước lẻ <code>{1}</code> (1 lần) → <b>MỞ</b>; &nbsp; <b>Tủ 2:</b> ước lẻ <code>{1}</code> (1 lần, vì HS 2 nghỉ!) → <b>MỞ</b>.</li>
        <li><b>Tủ 3:</b> ước lẻ <code>{1, 3}</code> (2 lần) → Đóng; &nbsp; <b>Tủ 4:</b> ước lẻ <code>{1}</code> (1 lần) → <b>MỞ</b>.</li>
        <li><b>Tủ 5:</b> ước lẻ <code>{1, 5}</code> (2 lần) → Đóng; &nbsp; <b>Tủ 6:</b> ước lẻ <code>{1, 3}</code> (2 lần) → Đóng.</li>
        <li><b>Tủ 7:</b> ước lẻ <code>{1, 7}</code> (2 lần) → Đóng; &nbsp; <b>Tủ 8:</b> ước lẻ <code>{1}</code> (1 lần) → <b>MỞ</b>.</li>
      </ul>
      <p>Ta phát hiện ngoài các số chính phương <code>1, 4</code> còn xuất hiện thêm họ số mới là <code>2, 8, ...</code>!</p>
      <p><b>Bước 2 (Tách thừa số <code>2</code> để tìm công thức của mọi tủ mở):</b> Viết số thứ tự tủ <code>n</code> (<code>1 ≤ n ≤ 100</code>) bằng cách chia hết cho <code>2</code> nhiều lần nhất có thể: <span class="m-inline">n = 2<sup>a</sup> × m</span> (với <code>a ≥ 0</code> và <code>m</code> là số lẻ). Vì một số lẻ không thể chứa thừa số <code>2</code>, mọi ước lẻ của <code>n</code> chính là ước tự nhiên của riêng số lẻ <code>m</code>! Do đó <code>n</code> có số lẻ các ước lẻ khi và chỉ khi <code>m</code> có lẻ ước, tức <code>m = k<sup>2</sup></code> là một số chính phương lẻ:</p>
      <div class="math-block">n = 2<sup>a</sup> × k<sup>2</sup> ≤ 100 &nbsp;(với a ∈ {0, 1, 2, ...} và k là số tự nhiên lẻ)</div>
      <p><b>Bước 3 (Chia thành 2 họ số hoàn toàn rời nhau theo số mũ <code>a</code> chẵn hay lẻ):</b></p>
      <ul>
        <li><b>Họ 1 (<code>a = 2b</code> là số chẵn):</b> Khi đó <span class="m-inline">n = 2<sup>2b</sup> × k<sup>2</sup> = (2<sup>b</sup> × k)<sup>2</sup> = u<sup>2</sup></span>. Vì mọi số tự nhiên <code>u</code> từ <code>1</code> đến <code>10</code> (dù chẵn hay lẻ) đều tách được thành <span class="m-inline">2<sup>b</sup> × k</span> với <code>k</code> lẻ, họ này cho trọn vẹn <b><code>10</code> số chính phương</b>: <code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code>.</li>
        <li><b>Họ 2 (<code>a = 2b + 1</code> là số lẻ):</b> Khi đó <span class="m-inline">n = 2 × (2<sup>b</sup> × k)<sup>2</sup> = 2 × v<sup>2</sup> ≤ 100</span>, suy ra <code>v<sup>2</sup> ≤ 100 ÷ 2 = 50</code>. Thử lần lượt <code>v = 1, 2, 3, 4, 5, 6, 7</code> (vì <code>7 × 7 = 49 ≤ 50</code> nhận, còn <code>8 × 8 = 64 &gt; 50</code> loại), ta thu được <b><code>7</code> số mới</b>: <code>2 × 1 = 2</code>, <code>2 × 4 = 8</code>, <code>2 × 9 = 18</code>, <code>2 × 16 = 32</code>, <code>2 × 25 = 50</code>, <code>2 × 36 = 72</code>, <code>2 × 49 = 98</code>.</li>
      </ul>
      <p>Hai họ này không bao giờ có số nào trùng nhau vì số lần chia hết cho <code>2</code> của Họ 1 luôn chẵn, còn của Họ 2 luôn lẻ. Tổng số tủ mở là <code>10 + 7 = 17</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tủ số <code>50 = 2 × 5<sup>2</sup></code> (thuộc Họ 2): các ước của <code>50</code> là <code>1, 2, 5, 10, 25, 50</code>, trong đó các học sinh số lẻ chạm vào tủ <code>50</code> là <code>{1, 5, 25}</code> gồm đúng <code>3</code> lần (lẻ ⇒ tủ <code>50</code> MỞ ✓). Kiểm tra tủ số <code>12 = 4 × 3</code> (không thuộc 2 họ): ước lẻ là <code>{1, 3}</code> gồm <code>2</code> lần (chẵn ⇒ ĐÓNG ✓). Vậy sau khi 50 học sinh số lẻ đi qua, có tất cả <b>17</b> chiếc tủ đang mở.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 02 (ID 105): ĐỒNG DƯ & BCNN BÙ KHUYẾT (105-1 .. 105-4)
     ========================================================================= */

  upgradeExam('105-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>BCNN (Bội chung nhỏ nhất)</i> của các số tự nhiên đơn giản là <b>số nguyên dương nhỏ nhất cùng chia hết cho tất cả các số đó</b> (ví dụ bội dương của <code>4</code> là <code>4, 8, 12, 16...</code>, của <code>6</code> là <code>6, 12, 18...</code>, nên số nhỏ nhất cùng chia hết cho cả <code>4</code> và <code>6</code> là <code>BCNN(4, 6) = 12</code>). Còn "xếp hàng <code>3</code> thiếu <code>1</code> em" chính là phép chia cho <code>3</code> dư <code>2</code>.</li>
        <li><b>Câu hỏi mở đường:</b> Khoảng từ <code>100</code> đến <code>150</code> có tới <code>51</code> con số; nếu lấy từng số chia thử lần lượt cho <code>3</code>, cho <code>4</code> rồi cho <code>5</code> thì tốn quá nhiều phép tính và rất dễ sót nghiệm.</li>
        <li><b>Chìa khóa mở bài toán:</b> Ba số dư <code>2, 3, 4</code> tuy khác nhau nhưng đều <b>kém số chia đúng <code>1</code> đơn vị</b> (<code>3 − 2 = 4 − 3 = 5 − 4 = 1</code>)! Chỉ cần "mượn thêm <code>1</code> học sinh" đứng vào cuối hàng là cả ba cách xếp đều tròn hàng chia hết!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dịch dữ kiện "luôn thiếu đúng 1 em" sang phép chia hết):</b> Gọi số học sinh thực tế của đoàn trại hè là <code>N</code> (với <code>100 ≤ N ≤ 150</code>). Theo đề bài, dù xếp mỗi hàng <code>3</code> em (dư <code>2</code>), mỗi hàng <code>4</code> em (dư <code>3</code>) hay mỗi hàng <code>5</code> em (dư <code>4</code>), hàng cuối cùng lúc nào cũng chỉ thiếu đúng <code>1</code> em nữa là đủ trọn một hàng. Vậy nếu ta mượn thêm <code>1</code> học sinh giả định đứng vào hàng cuối, tổng số học sinh mới là <code>N + 1</code> sẽ <b>chia hết đồng thời cho cả <code>3</code>, <code>4</code> và <code>5</code></b>.</p>
      <p><b>Bước 2 (Tìm <code>BCNN(3, 4, 5)</code> và lập công thức các bội chung):</b> Tách ba số chia: <code>3</code> (nguyên tố), <code>4 = 2<sup>2</sup></code>, và <code>5</code> (nguyên tố). Vì ba số này không có thừa số nguyên tố nào chung, số tự nhiên dương nhỏ nhất cùng chia hết cho cả ba số là <code>BCNN(3, 4, 5) = 3 × 4 × 5 = 60</code>. Mọi số cùng chia hết cho <code>3, 4, 5</code> đều phải là bội của <code>60</code>:</p>
      <div class="math-block">N + 1 = 60 × k &nbsp;(với k ∈ {1, 2, 3, ...}) &nbsp;và&nbsp; 100 + 1 ≤ N + 1 ≤ 150 + 1</div>
      <p><b>Bước 3 (Thử tuần tự các giá trị của <code>k</code> trong khoảng từ <code>101</code> đến <code>151</code>):</b></p>
      <ul>
        <li>Với <code>k = 1</code>: <code>N + 1 = 60 × 1 = 60 &lt; 101</code> (nhỏ hơn giới hạn dưới nên loại).</li>
        <li>Với <code>k = 2</code>: <code>N + 1 = 60 × 2 = 120</code>. Vì <code>101 ≤ 120 ≤ 151</code> hoàn toàn thỏa mãn, ta nhận <code>N + 1 = 120</code> và tính được <code>N = 120 − 1 = 119</code>.</li>
        <li>Với <code>k = 3</code>: <code>N + 1 = 60 × 3 = 180 &gt; 151</code> (vượt quá giới hạn trên nên loại mọi <code>k ≥ 3</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Lấy kết quả <code>N = 119</code> kiểm tra trực tiếp từng yêu cầu: <code>119</code> nằm giữa <code>100</code> và <code>150</code> ✓; <code>119 ÷ 3 = 39</code> dư <code>2</code> (vì <code>3 × 39 = 117</code>, hàng cuối 2 em thiếu 1 em ✓); <code>119 ÷ 4 = 29</code> dư <code>3</code> (vì <code>4 × 29 = 116</code>, thiếu 1 em ✓); <code>119 ÷ 5 = 23</code> dư <code>4</code> (vì <code>5 × 23 = 115</code>, thiếu 1 em ✓). Vậy đoàn trại hè có chính xác <b>119</b> học sinh.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Dùng dấu hiệu chia cho <code>5</code> và tính chẵn lẻ khóa cứng chữ số tận cùng):</b> Một số tự nhiên khi chia cho <code>5</code> dư <code>4</code> bắt buộc phải có chữ số hàng đơn vị là <code>4</code> hoặc <code>9</code> (vì các số chia hết cho <code>5</code> tận cùng là <code>0</code> hoặc <code>5</code>, cộng thêm <code>4</code> sẽ ra <code>4</code> hoặc <code>9</code>). Mặt khác, số học sinh <code>N</code> khi chia cho <code>4</code> dư <code>3</code> (tức <code>N = 4 × q + 3</code>, bằng số chẵn cộng số lẻ) nên <code>N</code> bắt buộc là <b>số lẻ</b>! Loại chữ số tận cùng chẵn <code>4</code>, chữ số hàng đơn vị của <code>N</code> chắc chắn là <b><code>9</code></b>.</p>
      <p><b>Bước 2 (Liệt kê trọn vẹn 5 ứng viên trong đoạn <code>100..150</code> và sàng lần lượt):</b> Từ <code>100</code> đến <code>150</code> chỉ có đúng 5 số tận cùng bằng <code>9</code> là: <code>109, 119, 129, 139, 149</code>.</p>
      <ul>
        <li><b>Sàng điều kiện chia <code>4</code> dư <code>3</code>:</b> Thực hiện phép chia cho <code>4</code>: <code>109 ÷ 4 = 27</code> dư <code>1</code> (loại); <code>119 ÷ 4 = 29</code> dư <code>3</code> (giữ); <code>129 ÷ 4 = 32</code> dư <code>1</code> (loại); <code>139 ÷ 4 = 34</code> dư <code>3</code> (giữ); <code>149 ÷ 4 = 37</code> dư <code>1</code> (loại). Chỉ còn 2 ứng viên là <code>119</code> và <code>139</code>.</li>
        <li><b>Sàng điều kiện chia <code>3</code> dư <code>2</code> (dùng tổng các chữ số):</b> Số <code>139</code> có tổng chữ số <code>1 + 3 + 9 = 13</code> chia <code>3</code> dư <code>1</code> (loại); số <code>119</code> có tổng chữ số <code>1 + 1 + 9 = 11</code> chia <code>3</code> được <code>3</code> dư <code>2</code> (nhận!).</li>
      </ul>
      <div class="math-block">Ứng viên tận cùng 9 ∈ {109, 119, 129, 139, 149} &nbsp;⇒&nbsp; Duy nhất N = <b>119</b> thỏa mãn</div>
      <p><b>Bước 3 (Kết luận):</b> Cả 5 ứng viên đều được kiểm tra không sót trường hợp nào, chốt đáp số duy nhất là <b>119</b> học sinh.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tìm số tự nhiên nhỏ nhất thỏa mãn cả 3 phép chia có dư):</b> Vì số nhỏ nhất chia hết đồng thời cho <code>3, 4, 5</code> là <code>BCNN(3, 4, 5) = 60</code>, nên số tự nhiên dương nhỏ nhất luôn thiếu <code>1</code> khi chia cho <code>3, 4, 5</code> chính là <code>60 − 1 = 59</code> (thử nhanh: <code>59 = 3 × 19 + 2 = 4 × 14 + 3 = 5 × 11 + 4</code>).</p>
      <p><b>Bước 2 (Quy luật khoảng cách giữa hai số có cùng số dư):</b> Giả sử <code>N</code> là số học sinh cần tìm cũng có cùng số dư khi chia cho <code>3, 4, 5</code> giống hệt số <code>59</code>. Khi lấy hai số có cùng số dư trừ đi nhau, phần số dư giống nhau sẽ tự triệt tiêu sạch! Ví dụ <code>N</code> chia <code>3</code> dư <code>2</code> và <code>59</code> chia <code>3</code> dư <code>2</code> thì hiệu <code>N − 59</code> chia hết cho <code>3</code>. Lập luận tương tự, hiệu <code>N − 59</code> đồng thời chia hết cho cả <code>3, 4</code> và <code>5</code>, nên <code>N − 59</code> phải chia hết cho <code>BCNN(3, 4, 5) = 60</code>:</p>
      <div class="math-block">N − 59 = 60 × m &nbsp;⇔&nbsp; N = 60 × m + 59 &nbsp;(m ∈ {0, 1, 2, ...})</div>
      <p><b>Bước 3 (Chọn <code>m</code> khớp khoảng <code>100..150</code>):</b> Thay <code>m = 0</code> được <code>N = 59 &lt; 100</code> (loại); thay <code>m = 1</code> được <code>N = 60 × 1 + 59 = 119</code> (nhận); thay <code>m = 2</code> được <code>N = 179 &gt; 150</code> (loại). Vậy đoàn có đúng <b>119</b> học sinh.</p>
    `
  });

  upgradeExam('105-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Để tìm <i>BCNN (số dương nhỏ nhất cùng chia hết)</i> của nhiều số không nguyên tố cùng nhau như <code>4, 6, 9</code>, ta <b>không được nhân thô</b> <code>4 × 6 × 9 = 216</code>! Thay vào đó, hãy tách mỗi số ra thừa số nguyên tố (<code>4 = 2<sup>2</sup></code>, <code>6 = 2 × 3</code>, <code>9 = 3<sup>2</sup></code>) rồi lấy mỗi thừa số nguyên tố với số mũ lớn nhất xuất hiện: <code>2<sup>2</sup> × 3<sup>2</sup> = 36</code>.</li>
        <li><b>Câu hỏi mở đường:</b> Nếu thử lần lượt từ <code>201, 202, 203...</code> thì phải làm hàng chục phép chia; còn nếu nhầm <code>BCNN(4, 6, 9)</code> thành <code>216</code> thì rất dễ bỏ lỡ các bội nhỏ hơn khi biên của đề thay đổi (ví dụ lớn hơn <code>100</code> sẽ có <code>106, 142, 178</code>!).</li>
        <li><b>Chìa khóa mở bài toán:</b> Lấy từng số chia trừ đi số dư tương ứng: <code>4 − 2 = 2</code>, <code>6 − 4 = 2</code>, <code>9 − 7 = 2</code> — cả ba phép chia đều thiếu đúng <code>2</code> đơn vị để chia hết!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện độ thiếu bằng nhau để quy về phép chia hết):</b> Gọi số tự nhiên cần tìm là <code>N</code> (với điều kiện <code>N &gt; 200</code>). Kiểm tra từng phép chia trên đề bài:</p>
      <ul>
        <li><code>N</code> chia cho <code>4</code> dư <code>2</code> ⇒ nếu cộng thêm <code>4 − 2 = 2</code> thì <code>N + 2</code> chia hết cho <code>4</code>.</li>
        <li><code>N</code> chia cho <code>6</code> dư <code>4</code> ⇒ nếu cộng thêm <code>6 − 4 = 2</code> thì <code>N + 2</code> chia hết cho <code>6</code>.</li>
        <li><code>N</code> chia cho <code>9</code> dư <code>7</code> ⇒ nếu cộng thêm <code>9 − 7 = 2</code> thì <code>N + 2</code> chia hết cho <code>9</code>.</li>
      </ul>
      <p>Như vậy số tự nhiên <code>N + 2</code> chia hết đồng thời cho cả <code>4, 6</code> và <code>9</code>.</p>
      <p><b>Bước 2 (Tính chuẩn <code>BCNN(4, 6, 9)</code> từ gốc thừa số nguyên tố):</b> Tách từng số chia: <code>4 = 2 × 2 = 2<sup>2</sup></code>; <code>6 = 2 × 3</code>; <code>9 = 3 × 3 = 3<sup>2</sup></code>. Muốn một số chia hết cho <code>4</code> thì phải chứa <code>2<sup>2</sup></code>; muốn chia hết cho <code>9</code> thì phải chứa <code>3<sup>2</sup></code>; khi đã chứa cả <code>2<sup>2</sup></code> và <code>3<sup>2</sup></code> thì tự khắc nó đã chứa <code>2 × 3 = 6</code>. Do đó <code>BCNN(4, 6, 9) = 2<sup>2</sup> × 3<sup>2</sup> = 4 × 9 = 36</code>, suy ra <code>N + 2</code> phải là một bội của <code>36</code>:</p>
      <div class="math-block">N + 2 = 36 × k &nbsp;với&nbsp; N &gt; 200 &nbsp;⇔&nbsp; N + 2 &gt; 200 + 2 = 202</div>
      <p><b>Bước 3 (Tìm bội nhỏ nhất của <code>36</code> vượt qua <code>202</code>):</b> Ta thực hiện phép chia <code>202 ÷ 36 = 5</code> dư <code>22</code> (vì <code>36 × 5 = 180</code>):</p>
      <ul>
        <li>Với <code>k = 5</code>: <code>N + 2 = 36 × 5 = 180 ≤ 202</code> ⇒ <code>N = 178 ≤ 200</code> (chưa lớn hơn <code>200</code> nên loại).</li>
        <li>Với <code>k = 6</code> (giá trị nguyên nhỏ nhất tiếp theo): <code>N + 2 = 36 × 6 = 216 &gt; 202</code> ⇒ nhận! Từ đó tính được <code>N = 216 − 2 = 214</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp số <code>214</code>: rõ ràng <code>214 &gt; 200</code> ✓; <code>214 ÷ 4 = 53</code> dư <code>2</code> (vì <code>4 × 53 = 212</code> ✓); <code>214 ÷ 6 = 35</code> dư <code>4</code> (vì <code>6 × 35 = 210</code> ✓); <code>214 ÷ 9 = 23</code> dư <code>7</code> (vì <code>9 × 23 = 207</code> ✓). Vậy số tự nhiên nhỏ nhất thỏa mãn bài toán là <b>214</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Nhảy bước lớn theo số chia <code>9</code> để sàng trực tiếp cực nhanh):</b> Thay vì thử từng số một từ <code>201</code>, ta chỉ cần nhảy cóc theo điều kiện có số chia lớn nhất là <b>chia cho <code>9</code> dư <code>7</code></b>! Lấy <code>200 ÷ 9 = 22</code> dư <code>2</code> (tức <code>9 × 22 = 198</code>), cộng thêm số dư <code>7</code> ta tìm được số đầu tiên lớn hơn <code>200</code> mà chia <code>9</code> dư <code>7</code> là <code>198 + 7 = 205</code>. Các số tiếp theo cứ cộng thêm đều đặn <code>9</code> đơn vị: <code>205, 214, 223, 232, ...</code></p>
      <div class="math-block">Dãy chia 9 dư 7 lớn hơn 200: &nbsp; 205, &nbsp; 214, &nbsp; 223, ...</div>
      <ul>
        <li><b>Thử ứng viên đầu tiên <code>205</code>:</b> Vì một số chia cho <code>4</code> dư <code>2</code> (<code>4 × q + 2</code>) bắt buộc phải là <b>số chẵn</b>, trong khi <code>205</code> là số lẻ nên loại ngay lập tức không cần đặt tính chia!</li>
        <li><b>Thử ứng viên thứ hai <code>214</code>:</b> Kiểm tra chia <code>4</code>: <code>214 = 4 × 53 + 2</code> (dư <code>2</code> ✓). Kiểm tra chia <code>6</code>: <code>214 = 6 × 35 + 4</code> (dư <code>4</code> ✓).</li>
      </ul>
      <p>Vì ta duyệt tăng dần từ ứng viên nhỏ nhất lớn hơn <code>200</code>, ngay khi gặp số đầu tiên thỏa mãn đủ cả 3 điều kiện là chốt được đáp số nhỏ nhất bằng <b>214</b>!</p>
    `
  });

  upgradeExam('105-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi nhiều sự kiện lặp lại đều đặn theo các chu kỳ thời gian khác nhau (như <code>12</code> giây, <code>18</code> giây, <code>30</code> giây), khoảng thời gian ngắn nhất để tất cả cùng xảy ra đồng thời trở lại chính là <i>BCNN (Bội chung nhỏ nhất)</i> của các chu kỳ đó.</li>
        <li><b>Câu hỏi mở đường:</b> Một giờ dài tới <code>3600</code> giây! Nếu ngồi viết danh sách các giây phát sáng của từng đèn thì có tới hàng trăm con số; hơn nữa bẫy nguy hiểm nhất của bài này là <i>đếm thừa hoặc thiếu 1 lần</i> ở hai đầu mút <code>20:00:00</code> và <code>21:00:00</code>.</li>
        <li><b>Chìa khóa mở bài toán:</b> Tìm <code>BCNN(12, 18, 30)</code> để đổi chu kỳ chung ra phút, rồi đọc thật kỹ đề hỏi số lần cùng sáng <b>thêm</b> (<i>sau</i> <code>20:00:00</code> đến <i>tính cả</i> <code>21:00:00</code>) — tức là không đếm mốc gốc <code>0</code> phút nhưng có đếm mốc cuối <code>60</code> phút!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dịch hiện tượng ba đèn cùng sáng sang điều kiện chia hết):</b> Gọi <code>t</code> (giây, với <code>t &gt; 0</code>) là thời gian trôi qua kể từ lúc <code>20:00:00</code> khi cả ba đèn vừa phát sáng cùng nhau:</p>
      <ul>
        <li>Đèn thứ nhất chớp mỗi <code>12</code> giây nên chỉ sáng tại các mốc <code>t</code> chia hết cho <code>12</code> (<code>12, 24, 36, ...</code>).</li>
        <li>Đèn thứ hai chớp mỗi <code>18</code> giây nên chỉ sáng tại các mốc <code>t</code> chia hết cho <code>18</code> (<code>18, 36, 54, ...</code>).</li>
        <li>Đèn thứ ba chớp mỗi <code>30</code> giây nên chỉ sáng tại các mốc <code>t</code> chia hết cho <code>30</code> (<code>30, 60, 90, ...</code>).</li>
      </ul>
      <p>Vậy cả ba đèn cùng phát sáng một lúc khi và chỉ khi <code>t</code> là bội chung của cả <code>12, 18</code> và <code>30</code>.</p>
      <p><b>Bước 2 (Tìm chu kỳ trùng sáng nhỏ nhất <code>T = BCNN(12, 18, 30)</code>):</b> Tách ba số ra tích các thừa số nguyên tố: <code>12 = 2<sup>2</sup> × 3</code>; <code>18 = 2 × 3<sup>2</sup></code>; <code>30 = 2 × 3 × 5</code>. Chọn thừa số chung và riêng với số mũ lớn nhất (<code>2<sup>2</sup></code>, <code>3<sup>2</sup></code> và <code>5</code>), ta được chu kỳ chung:</p>
      <div class="math-block">T = BCNN(12, 18, 30) = 2<sup>2</sup> × 3<sup>2</sup> × 5 = 4 × 9 × 5 = 180 giây = 3 phút</div>
      <p><b>Bước 3 (Đếm chính xác các mốc cùng sáng trong 1 giờ tiếp theo):</b> Đổi <code>1 giờ = 60 phút</code>. Vì cứ sau mỗi <code>3</code> phút cả ba đèn lại cùng sáng một lần, các lần cùng sáng <i>thêm</i> (tính từ sau <code>20:00:00</code> đến tính cả mốc <code>21:00:00</code>) xảy ra tại các phút thứ <code>3, 6, 9, ..., 60</code> (viết dạng tổng quát là <code>3 × k</code> phút). Điều kiện <code>0 &lt; 3 × k ≤ 60</code> khi chia cả hai vế cho <code>3</code> cho ta <code>0 &lt; k ≤ 20</code>. Vì <code>k</code> là số tự nhiên nên <code>k</code> nhận lần lượt các giá trị <code>1, 2, 3, ..., 20</code> — gồm đúng <code>20</code> giá trị.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lần trùng thêm đầu tiên lúc <code>20:03:00</code> (<code>180</code> giây): <code>180 ÷ 12 = 15</code> nhịp, <code>180 ÷ 18 = 10</code> nhịp, <code>180 ÷ 30 = 6</code> nhịp (tròn nhịp cả 3 đèn ✓, và từ <code>1</code> đến <code>179</code> giây không có bội chung nào nhỏ hơn). Lần trùng thêm thứ <code>20</code> rơi đúng vào mốc <code>20:00 + 60 phút = 21:00:00</code> (nằm trong phạm vi đề cho phép tính). Kết luận cả ba đèn còn cùng phát sáng thêm <b>20</b> lần nữa.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Ghép từng cặp đèn và dùng công thức đếm số hạng dãy cách đều để tránh bẫy trồng cây):</b> Thay vì tìm BCNN của cả 3 số cùng lúc, ta có thể ghép từng cặp từ đơn giản đến đầy đủ:</p>
      <ul>
        <li><b>Ghép Đèn 1 (<code>12</code> giây) và Đèn 2 (<code>18</code> giây):</b> Các bội của <code>18</code> là <code>18, 36, ...</code> thấy ngay <code>36 ÷ 12 = 3</code> chia hết, nên hai đèn đầu cùng sáng cứ mỗi <code>36</code> giây một lần.</li>
        <li><b>Ghép cụm <code>36</code> giây với Đèn 3 (<code>30</code> giây):</b> Các bội của <code>36</code> là <code>36, 72, 108, 144, 180</code>; số đầu tiên tận cùng bằng <code>0</code> để chia hết cho <code>30</code> là <code>180</code> giây (bằng <code>3</code> phút).</li>
        <li><b>Đếm các mốc đồng hồ từ sau <code>20:00:00</code> đến hết <code>21:00:00</code>:</b> Mốc gốc <code>20:00</code> không tính vào phần "sáng thêm", nên dãy các mốc sáng thêm theo số phút là dãy số cách đều <code>3, 6, 9, ..., 60</code> (khoảng cách <code>3</code> phút).</li>
      </ul>
      <div class="math-block">Số số hạng = (Số cuối − Số đầu) ÷ Khoảng cách + 1 = (60 − 3) ÷ 3 + 1 = 19 + 1 = <b>20</b> (lần)</div>
      <p>Công thức đếm số hạng dãy cách đều xác nhận chính xác có <b>20</b> lần cùng phát sáng thêm!</p>
    `
  });

  upgradeExam('105-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong phép chia có dư, nếu ta <i>nhân đôi</i> số bị chia thì phần dư cũng được nhân đôi theo! Ví dụ có <code>8</code> quyển sách xếp chồng <code>5</code> quyển thừa <code>3</code> quyển (<code>8 = 5 × 1 + 3</code>); khi nhân đôi thành <code>16</code> quyển sách thì sẽ có <code>2</code> chồng <code>5</code> quyển và phần thừa nhân đôi thành <code>6</code> quyển — mà <code>6</code> quyển lại đóng thêm được <code>1</code> chồng <code>5</code> quyển và chỉ còn dư <code>1</code> quyển!</li>
        <li><b>Câu hỏi mở đường:</b> Ở bài này hiệu giữa số chia và số dư lần lượt là <code>3 − 1 = 2</code>, <code>5 − 2 = 3</code> và <code>7 − 3 = 4</code> — ba hiệu đều khác nhau nên không thể cộng trực tiếp một số cố định vào <code>N</code> như Đề 1 và Đề 2 được!</li>
        <li><b>Chìa khóa mở bài toán:</b> Nhìn kỹ các số dư <code>1, 2, 3</code>: khi <b>nhân đôi lên thành <code>2, 4, 6</code></b>, chúng lập tức kém các số chia tương ứng <code>3, 5, 7</code> <b>đúng <code>1</code> đơn vị</b>! Vậy xét <code>2 × N</code> sẽ quy ngay về bài toán thiếu <code>1</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Nhân đôi số sách <code>N</code> lên thành <code>2 × N</code> để làm xuất hiện độ thiếu đều bằng <code>1</code>):</b> Gọi số quyển sách trong tủ của CLB Toán là <code>N</code> (với <code>100 ≤ N ≤ 200</code>). Ta viết ba phép chia có dư rồi nhân cả hai vế của mỗi đẳng thức với <code>2</code>:</p>
      <ul>
        <li><code>N = 3 × a + 1</code> ⇒ <code>2 × N = 3 × (2a) + 2</code> (chia <code>3</code> dư <code>2</code>, tức thiếu <code>1</code> để chia hết cho <code>3</code>).</li>
        <li><code>N = 5 × b + 2</code> ⇒ <code>2 × N = 5 × (2b) + 4</code> (chia <code>5</code> dư <code>4</code>, tức thiếu <code>1</code> để chia hết cho <code>5</code>).</li>
        <li><code>N = 7 × c + 3</code> ⇒ <code>2 × N = 7 × (2c) + 6</code> (chia <code>7</code> dư <code>6</code>, tức thiếu <code>1</code> để chia hết cho <code>7</code>).</li>
      </ul>
      <p><b>Bước 2 (Cộng thêm <code>1</code> vào <code>2 × N</code> để đưa về bội của <code>BCNN(3, 5, 7)</code>):</b> Từ ba nhận xét trên, số <code>2 × N + 1</code> chia hết đồng thời cho cả ba số nguyên tố khác nhau <code>3, 5, 7</code>, nên nó phải chia hết cho <code>BCNN(3, 5, 7) = 3 × 5 × 7 = 105</code>. Ngoài ra, vì <code>2 × N</code> luôn là số chẵn nên <code>2 × N + 1</code> bắt buộc là <b>số lẻ</b>:</p>
      <div class="math-block">2 × N + 1 = 105 × k &nbsp;(k là số tự nhiên lẻ) &nbsp;với&nbsp; 2 × 100 + 1 ≤ 2 × N + 1 ≤ 2 × 200 + 1</div>
      <p><b>Bước 3 (Xét tuần tự các giá trị của <code>k</code> trong đoạn từ <code>201</code> đến <code>401</code>):</b></p>
      <ul>
        <li><code>k = 1</code>: <code>2 × N + 1 = 105 × 1 = 105 &lt; 201</code> (cho <code>N = (105 − 1) ÷ 2 = 52 &lt; 100</code> → loại).</li>
        <li><code>k = 2</code>: vì <code>k = 2</code> chẵn nên <code>105 × 2 = 210</code> chẵn, trừ <code>1</code> còn <code>209</code> không chia hết cho <code>2</code> (không cho <code>N</code> nguyên → loại).</li>
        <li><code>k = 3</code>: <code>2 × N + 1 = 105 × 3 = 315</code> (thỏa mãn số lẻ và <code>201 ≤ 315 ≤ 401</code> → nhận!). Tính ngược ra <code>N</code>: <code>2 × N = 315 − 1 = 314</code>, suy ra <code>N = 314 ÷ 2 = 157</code>.</li>
        <li><code>k ≥ 5</code> (số lẻ tiếp theo): <code>105 × 5 = 525 &gt; 401</code> (vượt quá giới hạn trên → loại).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>N = 157</code> vào đề bài: <code>157</code> nằm trong khoảng <code>100..200</code> ✓; xếp chồng <code>3</code> quyển được <code>157 ÷ 3 = 52</code> chồng thừa <code>1</code> quyển (<code>3 × 52 = 156</code> ✓); xếp chồng <code>5</code> quyển được <code>157 ÷ 5 = 31</code> chồng thừa <code>2</code> quyển (<code>5 × 31 = 155</code> ✓); xếp chồng <code>7</code> quyển được <code>157 ÷ 7 = 22</code> chồng thừa <code>3</code> quyển (<code>7 × 22 = 154</code> ✓). Vậy trong tủ có chính xác <b>157</b> quyển sách.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 03 (ID 107): CẤU TẠO THẬP PHÂN & GIẢI MÃ CHỮ SỐ (107-1 .. 107-4)
     ========================================================================= */

  upgradeExam('107-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong hệ thập phân, khi ta <i>viết thêm một chữ số <code>d</code> vào ngay bên phải</i> một số tự nhiên <code>N</code>, mọi chữ số cũ của <code>N</code> đều nhích sang trái 1 hàng (đơn vị thành chục, chục thành trăm, trăm thành nghìn), tức giá trị của <code>N</code> tăng gấp <code>10</code> lần rồi cộng thêm <code>d</code>. Ví dụ: viết thêm <code>8</code> vào bên phải số <code>15</code> ta được <code>158 = 10 × 15 + 8</code>!</li>
        <li><b>Câu hỏi mở đường:</b> Có tới <code>900</code> số có 3 chữ số (từ <code>100</code> đến <code>999</code>) và <code>10</code> chữ số có thể viết thêm (<code>0..9</code>); nếu đoán mò số của Ava rồi trừ thử thì như mò kim đáy bể.</li>
        <li><b>Chìa khóa mở bài toán:</b> Hiệu giữa số mới <code>(10 × N + d)</code> và số cũ <code>N</code> luôn bằng <code>9 × N + d = 2024</code> — đây chính là dạng <b>phép chia có dư của <code>2024</code> cho <code>9</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dịch thao tác viết thêm chữ số sang biểu thức cấu tạo thập phân):</b> Gọi số tự nhiên có 3 chữ số ban đầu mà Ava viết lên bảng là <code>N</code> (điều kiện <code>100 ≤ N ≤ 999</code>), và gọi chữ số thứ tư mà Brandon viết thêm vào ngay bên phải là <code>d</code> (điều kiện <code>d</code> là chữ số tự nhiên nên <code>0 ≤ d ≤ 9</code>). Khi ghép thêm chữ số <code>d</code> vào hàng đơn vị ở cuối, số mới trên bảng có giá trị là <code>10 × N + d</code>.</p>
      <p><b>Bước 2 (Thiết lập đẳng thức từ độ tăng <code>2024</code> đơn vị):</b> Theo lời Brandon reo lên, số mới lớn hơn số cũ đúng <code>2024</code> đơn vị, nên lấy số mới trừ đi số cũ ta có:</p>
      <div class="math-block">(10 × N + d) − N = 2024 &nbsp;⇔&nbsp; 9 × N + d = 2024</div>
      <p>Trong đó <code>10 × N − 1 × N = 9 × N</code> luôn là một bội của <code>9</code>.</p>
      <p><b>Bước 3 (Thực hiện phép chia <code>2024</code> cho <code>9</code> và xét trọn vẹn các khả năng của chữ số <code>d</code>):</b> Đặt tính chia <code>2024 ÷ 9</code> từ trái sang phải: <code>20 ÷ 9 = 2</code> dư <code>2</code>; hạ <code>2</code> thành <code>22 ÷ 9 = 2</code> dư <code>4</code>; hạ <code>4</code> thành <code>44 ÷ 9 = 4</code> dư <code>8</code>. Vậy phép chia cho ta <code>2024 = 9 × 224 + 8</code>. Ta xét hai trường hợp của chữ số <code>d</code> (<code>0 ≤ d ≤ 9</code>):</p>
      <ul>
        <li><b>Trường hợp 1 (<code>0 ≤ d ≤ 8</code>):</b> Vì <code>d</code> nhỏ hơn số chia <code>9</code>, trong biểu diễn duy nhất của phép chia có dư <code>2024 = 9 × N + d</code>, bắt buộc thương số <code>N = 224</code> và số dư <code>d = 8</code>. Kiểm tra điều kiện 3 chữ số: <code>100 ≤ 224 ≤ 999</code> hoàn toàn hợp lệ → Nhận!</li>
        <li><b>Trường hợp 2 (riêng biên <code>d = 9</code>):</b> Nếu <code>d = 9</code> thì <code>9 × N = 2024 − 9 = 2015</code>. Nhưng tổng các chữ số của <code>2015</code> là <code>2 + 0 + 1 + 5 = 8</code> không chia hết cho <code>9</code>, nên không tồn tại số tự nhiên <code>N</code> nào → Loại!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Số 3 chữ số ban đầu của Ava là <code>224</code>. Khi Brandon viết thêm chữ số <code>8</code> vào bên phải, con số trên bảng trở thành <code>2248</code>. Thực hiện phép trừ <code>2248 − 224 = 2024</code> (tăng thêm đúng <code>2024</code> đơn vị, khớp 100%). Vậy Brandon đã viết thêm chữ số <b>8</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Sử dụng quy tắc số dư khi chia cho <code>9</code> theo tổng các chữ số):</b> Ở Lớp 6 ta đã biết một tính chất rất đẹp: <i>một số tự nhiên và tổng các chữ số của nó khi chia cho <code>9</code> luôn có cùng số dư</i> (ví dụ <code>29 ÷ 9 = 3</code> dư <code>2</code>, và <code>2 + 9 = 11 ÷ 9 = 1</code> cũng dư <code>2</code>). Trong phương trình độ tăng <code>(10 × N + d) − N = 9 × N + d = 2024</code>, vì <code>9 × N</code> đã chia hết hoàn toàn cho <code>9</code>, nên khi đem cả hai vế chia cho <code>9</code> thì chữ số <code>d</code> và số <code>2024</code> bắt buộc phải có cùng số dư!</p>
      <div class="math-block">Tổng chữ số của 2024 = 2 + 0 + 2 + 4 = 8 &nbsp;⇒&nbsp; 2024 chia cho 9 dư 8</div>
      <p><b>Bước 2 (Xác định chữ số <code>d</code> từ số dư <code>8</code>):</b> Vì <code>d</code> là một chữ số (<code>0 ≤ d ≤ 9</code>) mà chia cho <code>9</code> lại dư <code>8</code>, trong mười chữ số từ <code>0</code> đến <code>9</code> chỉ có duy nhất một chữ số chia cho <code>9</code> dư <code>8</code> là <b><code>d = 8</code></b> (chữ số <code>9</code> chia cho <code>9</code> dư <code>0</code>, còn các chữ số <code>0..7</code> chia cho <code>9</code> dư chính nó).</p>
      <p><b>Bước 3 (Thử ngược tìm số <code>N</code> để đảm bảo tồn tại số 3 chữ số):</b> Thay <code>d = 8</code> vào <code>9 × N + 8 = 2024</code>, ta tính được <code>N = (2024 − 8) ÷ 9 = 2016 ÷ 9 = 224</code> — đúng là số có 3 chữ số (<code>2248 − 224 = 2024</code> ✓). Vậy chữ số viết thêm chắc chắn là <b>8</b>.</p>
    `
  });

  upgradeExam('107-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong toán giải mã chữ số, mỗi chữ cái khác nhau thay thế cho một chữ số khác nhau từ <code>0</code> đến <code>9</code> (chữ đứng đầu một số không được bằng <code>0</code>). Đặc biệt, bất kỳ số có 6 chữ số nào lặp lại hai khối 3 chữ số giống hệt nhau (như <code>245245</code>) đều tách được thành <code>245000 + 245 = 1000 × 245 + 1 × 245 = 1001 × 245</code>!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu để nguyên phép nhân 6 chữ số <code>8 × FLYFLY = BUGBUG</code> rồi mò từng cột từ hàng đơn vị kèm số nhớ dây chuyền sang hàng chục, hàng trăm... thì rất rối và dễ bỏ sót điều kiện "lớn nhất".</li>
        <li><b>Chìa khóa mở bài toán:</b> Tách thừa số <code>1001</code> ở cả hai vế rồi chia bỏ đi để hạ bài toán xuống chỉ còn 3 chữ số: <code>8 × FLY = BUG ≤ 999</code>, từ đó chặn được <code>FLY ≤ 124</code> và thử lùi ngay từ <code>124</code> xuống!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách khối lặp 3 chữ số bằng thừa số <code>1001</code>):</b> Đặt <span class="m-inline">X = <span class="m-bar">FLY</span></span> và <span class="m-inline">Y = <span class="m-bar">BUG</span></span> là hai số tự nhiên có 3 chữ số (<code>100 ≤ X, Y ≤ 999</code> do <code>F ≠ 0</code> và <code>B ≠ 0</code>). Theo cấu tạo thập phân, trong số 6 chữ số <span class="m-bar">FLYFLY</span>, khối <span class="m-bar">FLY</span> bên trái đứng ở hàng nghìn nên có giá trị <code>1000 × X</code>, ghép thêm khối <span class="m-bar">FLY</span> bên phải là <code>+ X</code>, ta có <span class="m-inline"><span class="m-bar">FLYFLY</span> = 1000 × X + X = 1001 × X</span>. Hoàn toàn tương tự, <span class="m-inline"><span class="m-bar">BUGBUG</span> = 1001 × Y</span>.</p>
      <p><b>Bước 2 (Rút gọn đẳng thức và chặn giá trị lớn nhất có thể của <span class="m-bar">FLY</span>):</b> Thay vào đề bài rồi chia cả hai vế cho <code>1001</code>:</p>
      <div class="math-block">8 × 1001 × <span class="m-bar">FLY</span> = 1001 × <span class="m-bar">BUG</span> &nbsp;⇔&nbsp; 8 × <span class="m-bar">FLY</span> = <span class="m-bar">BUG</span> ≤ 999</div>
      <p>Vì <span class="m-bar">BUG</span> chỉ có 3 chữ số (tối đa là <code>999</code>), ta thực hiện phép chia <code>999 ÷ 8 = 124</code> dư <code>7</code> (thật vậy: <code>8 × 124 = 992 ≤ 999</code>, còn <code>8 × 125 = 1000</code> đã nhảy lên 4 chữ số!). Do đó <span class="m-inline">100 ≤ <span class="m-bar">FLY</span> ≤ 124</span>.</p>
      <p><b>Bước 3 (Thử lùi tuần tự từ <code>124</code> xuống để tìm số lớn nhất có đủ 6 chữ số khác nhau):</b> Vì <span class="m-bar">FLYFLY</span> lớn nhất tương ứng với <span class="m-bar">FLY</span> lớn nhất, ta thử lần lượt từ biên trên <code>124</code> lùi xuống:</p>
      <ul>
        <li><b>Thử <span class="m-bar">FLY</span> bằng <code>124</code>:</b> <code>8 × 124 = 992</code> ⇒ <span class="m-bar">BUG</span> bằng <code>992</code>. Khi đó <code>B = 9</code> bị trùng với <code>U = 9</code> (và <code>G = 2</code> cũng trùng với <code>L = 2</code>), vi phạm yêu cầu 6 chữ cái đôi một khác nhau → Loại!</li>
        <li><b>Thử <span class="m-bar">FLY</span> bằng <code>123</code>:</b> <code>8 × 123 = 984</code> ⇒ <span class="m-bar">BUG</span> bằng <code>984</code>. Kiểm tra bộ 6 chữ số <code>(F, L, Y, B, U, G) = (1, 2, 3, 9, 8, 4)</code>: cả 6 chữ số đều hoàn toàn khác nhau đôi một và <code>F = 1 ≠ 0</code>, <code>B = 9 ≠ 0</code> → Nhận ngay nghiệm lớn nhất!</li>
      </ul>
      <p>Tính tổng đề bài yêu cầu: <span class="m-inline"><span class="m-bar">FLY</span> + <span class="m-bar">BUG</span> = 123 + 984 = 1107</span>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay ngược vào đẳng thức 6 chữ số: <code>8 × 123123 = 984984</code> (đúng khuôn dạng <code>BUGBUG</code>, 6 chữ số <code>1, 2, 3, 9, 8, 4</code> không có cặp nào trùng nhau, và là số lớn nhất vì <code>124124</code> trùng chữ số). Kết luận tổng cần tìm bằng <b>1107</b>.</p>
    `
  });

  upgradeExam('107-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong bài toán <i>tổng của nhiều đại lượng tăng dần theo từng nấc</i>, muốn quy tất cả về đại lượng nhỏ nhất (Bể 1) ta phải <b>cộng dồn các phần hơn</b>! Ví dụ: Anh cao hơn Em <code>2 cm</code>, Bố lại cao hơn Anh <code>5 cm</code>, thì Bố phải cao hơn Em tổng cộng <code>2 + 5 = 7 cm</code> (chứ không phải chỉ <code>5 cm</code>!).</li>
        <li><b>Câu hỏi mở đường:</b> Có hai cái bẫy khiến rất nhiều thí sinh mất điểm ở câu này: (1) Không cộng dồn nên viết nhầm 4 bể là <code>x, x + 1, x + 2, x + 3</code>; (2) Tính đúng ra Bể 1 có <code>20</code> con cá rồi vội vàng khoanh ngay <code>20</code> mà quên đề hỏi <b>bể thứ 4</b>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Biểu diễn số cá cả 4 bể theo Bể 1 (<code>x</code>, <code>x + 1</code>, <code>x + 3</code>, <code>x + 6</code>), cất bớt phần cá dôi ra để chia đều cho <code>4</code>, rồi cộng trả lại <code>+6</code> để ra đúng Bể 4!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ sơ đồ đoạn thẳng quy số cá cả 4 bể về số cá của Bể thứ 1):</b> Gọi <code>x</code> là số con cá bảy màu trong Bể thứ 1. Ta cộng dồn lần lượt độ chênh của từng bể liền sau:</p>
      <ul>
        <li><b>Bể thứ 1:</b> có <code>x</code> (con cá).</li>
        <li><b>Bể thứ 2</b> (nhiều hơn Bể 1 là <code>1</code> con): có <code>x + 1</code> (con cá).</li>
        <li><b>Bể thứ 3</b> (nhiều hơn Bể 2 là <code>2</code> con): có <code>(x + 1) + 2 = x + 3</code> (con cá).</li>
        <li><b>Bể thứ 4</b> (nhiều hơn Bể 3 là <code>3</code> con): có <code>(x + 3) + 3 = x + 6</code> (con cá).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập phương trình tổng số cá của cả 4 bể):</b> Vì tổng cộng Rohan nuôi <code>90</code> con cá trong 4 bể kính nên cộng cả 4 biểu thức lại ta được:</p>
      <div class="math-block">x + (x + 1) + (x + 3) + (x + 6) = 90 &nbsp;⇔&nbsp; 4 × x + (1 + 3 + 6) = 90 &nbsp;⇔&nbsp; 4 × x + 10 = 90</div>
      <p><i>Ý nghĩa trực quan:</i> Nếu tạm vớt ra <code>1 + 3 + 6 = 10</code> con cá dôi thêm ở các bể 2, 3, 4 thì cả 4 bể sẽ có số cá bằng nhau và đều bằng <code>x</code> con!</p>
      <p><b>Bước 3 (Tính tuần tự tìm <code>x</code> và suy ra số cá riêng của Bể thứ 4):</b></p>
      <ul>
        <li>Lấy tổng số cá trừ đi phần dôi: <code>4 × x = 90 − 10 = 80</code>.</li>
        <li>Chia đều cho <code>4</code> bể để tìm Bể thứ 1: <code>x = 80 ÷ 4 = 20</code> (con cá).</li>
        <li>Đọc lại câu hỏi (hỏi riêng <b>bể thứ 4</b>): Số cá ở bể thứ 4 là <code>x + 6 = 20 + 6 = 26</code> (con cá).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Liệt kê số cá thực tế của 4 bể từ 1 đến 4: <code>20</code> con, <code>21</code> con (hơn 1 ✓), <code>23</code> con (hơn 2 ✓), và <code>26</code> con (hơn 3 ✓). Cộng tổng cả 4 bể: <code>20 + 21 + 23 + 26 = 41 + 49 = 90</code> con cá (khớp tuyệt đối 100%). Vậy riêng bể thứ 4 có <b>26</b> con cá.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đặt ẩn trực tiếp tại Bể thứ 4 để không bao giờ sập bẫy quên cộng cuối bài!):</b> Kinh nghiệm vàng khi thi AMC 8 là <i>đề hỏi đại lượng nào thì đặt chữ cái ẩn ngay tại đại lượng đó</i>. Gọi <code>y</code> là số con cá ở <b>Bể thứ 4</b>. Ta đi lùi từng bể từ Bể 4 về Bể 1:</p>
      <ul>
        <li>Bể thứ 3 ít hơn Bể 4 là <code>3</code> con ⇒ có <code>y − 3</code> (con cá).</li>
        <li>Bể thứ 2 ít hơn Bể 3 là <code>2</code> con ⇒ có <code>(y − 3) − 2 = y − 5</code> (con cá).</li>
        <li>Bể thứ 1 ít hơn Bể 2 là <code>1</code> con ⇒ có <code>(y − 5) − 1 = y − 6</code> (con cá).</li>
      </ul>
      <p>Nếu ta thả bù thêm <code>3 + 5 + 6 = 14</code> con cá vào ba bể đầu cho đầy bằng Bể 4, thì tổng số cá của 4 bể đầy bằng nhau sẽ là <code>90 + 14 = 104</code> con:</p>
      <div class="math-block">y + (y − 3) + (y − 5) + (y − 6) = 90 &nbsp;⇔&nbsp; 4 × y − 14 = 90 &nbsp;⇔&nbsp; 4 × y = 104 &nbsp;⇒&nbsp; y = 104 ÷ 4 = <b>26</b></div>
      <p>Giải ra <code>y</code> chính là đáp số cuối cùng của Bể thứ 4: <b>26</b> con cá!</p>
    `
  });

  upgradeExam('107-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Dấu gạch ngang trên đầu <span class="m-inline"><span class="m-bar">ab</span></span> dùng để chỉ <i>số tự nhiên có 2 chữ số</i> mà chữ số hàng chục là <code>a</code> và chữ số hàng đơn vị là <code>b</code>, tức có giá trị bằng <code>10 × a + b</code> (ví dụ <span class="m-inline"><span class="m-bar">45</span> = 10 × 4 + 5 = 45</span>, hoàn toàn khác với phép nhân <code>4 × 5 = 20</code>!). Còn hai số gọi là <i>nguyên tố cùng nhau</i> (như <code>4</code> và <code>5</code>) khi chúng không cùng chia hết cho số nào lớn hơn <code>1</code>.</li>
        <li><b>Câu hỏi mở đường:</b> Có tất cả <code>90</code> số tự nhiên có 2 chữ số (từ <code>10</code> đến <code>99</code>); nếu ngồi chèn số <code>0</code> vào giữa từng số rồi đem chia thử cho <code>9</code> thì mất quá nhiều thời gian.</li>
        <li><b>Chìa khóa mở bài toán:</b> Khi chèn chữ số <code>0</code> vào giữa <span class="m-bar">ab</span> để tạo thành <span class="m-bar">a0b</span>, giá trị mới là <code>100 × a + b</code>. Đặt bằng <code>9 × (10 × a + b)</code> sẽ rút gọn ngay về mối liên hệ tối giản <code>5 × a = 4 × b</code> giữa hai chữ số!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Viết giá trị cấu tạo thập phân của số ban đầu và số mới sau khi chèn <code>0</code>):</b> Gọi số tự nhiên có 2 chữ số ban đầu của Minh là <span class="m-inline"><span class="m-bar">ab</span></span>, trong đó <code>a</code> là chữ số hàng chục (<code>1 ≤ a ≤ 9</code> vì chữ số đầu tiên không được bằng <code>0</code>) và <code>b</code> là chữ số hàng đơn vị (<code>0 ≤ b ≤ 9</code>). Khi đó:</p>
      <ul>
        <li>Giá trị của số có 2 chữ số ban đầu là: <span class="m-inline"><span class="m-bar">ab</span> = 10 × a + b</span>.</li>
        <li>Khi chèn chữ số <code>0</code> vào giữa, chữ số <code>a</code> được đẩy lên hàng trăm, chữ số hàng chục là <code>0</code>, chữ số đơn vị vẫn là <code>b</code>, nên số mới có giá trị: <span class="m-inline"><span class="m-bar">a0b</span> = 100 × a + 0 × 10 + b = 100 × a + b</span>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập phương trình gấp <code>9</code> lần và thu gọn từng bước):</b> Theo đề bài, số mới gấp đúng <code>9</code> lần số ban đầu nên ta có:</p>
      <div class="math-block">100 × a + b = 9 × (10 × a + b) &nbsp;⇔&nbsp; 100 × a + b = 90 × a + 9 × b &nbsp;⇔&nbsp; 10 × a = 8 × b &nbsp;⇔&nbsp; 5 × a = 4 × b</div>
      <p><i>Giải thích từng phép rút gọn:</i> Từ <code>100 × a + b = 90 × a + 9 × b</code>, ta bớt <code>90 × a</code> ở cả hai vế (vế trái còn <code>100a − 90a = 10a</code>) và bớt <code>b</code> ở cả hai vế (vế phải còn <code>9b − b = 8b</code>); sau đó chia cả hai vế cho <code>2</code> thu được <code>5 × a = 4 × b</code>.</p>
      <p><b>Bước 3 (Xét tính chia hết cho <code>5</code> để tìm cặp chữ số <code>(a, b)</code> duy nhất):</b> Trong đẳng thức <code>5 × a = 4 × b</code>, vế trái <code>5 × a</code> chia hết cho <code>5</code> nên tích <code>4 × b</code> ở vế phải cũng phải chia hết cho <code>5</code>. Vì <code>4</code> không chia hết cho số nguyên tố <code>5</code>, bắt buộc chữ số <code>b</code> phải chia hết cho <code>5</code>. Trong các chữ số <code>0..9</code>, chỉ có <code>b = 0</code> hoặc <code>b = 5</code>:</p>
      <ul>
        <li>Nếu <code>b = 0</code>: thay vào được <code>5 × a = 4 × 0 = 0 ⇒ a = 0</code> (trái điều kiện chữ số hàng chục <code>a ≥ 1</code> → loại).</li>
        <li>Nếu <code>b = 5</code>: thay vào được <code>5 × a = 4 × 5 = 20 ⇒ a = 20 ÷ 5 = 4</code> (thỏa mãn <code>1 ≤ 4 ≤ 9</code> → nhận!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ghép <code>a = 4</code> và <code>b = 5</code> được số ban đầu là <code>45</code>. Khi Minh chèn chữ số <code>0</code> vào giữa hai chữ số đó, ta được số <code>405</code>. Kiểm tra phép chia: <code>405 ÷ 45 = 9</code> (tức <code>405 = 9 × 45</code>, gấp đúng <code>9</code> lần!). Vậy số tự nhiên có 2 chữ số ban đầu của Minh là <b>45</b>.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 04 (ID 112): HỆ CƠ SỐ b & QUẢ CÂN NHỊ PHÂN (112-1 .. 112-4)
     ========================================================================= */

  upgradeExam('112-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Dãy quả cân <code>1, 2, 4, 8, 16, 32, 64</code> là các <i>lũy thừa của 2</i> (quả sau nặng gấp đôi quả ngay trước). Chúng có một tính chất vàng cực dễ kiểm tra: <b>tổng tất cả các quả nhỏ hơn một quả cân nào đó luôn nhẹ hơn quả đó đúng <code>1 g</code></b> (ví dụ <code>1 + 2 + 4 = 7 &lt; 8</code>; <code>1 + 2 + 4 + 8 + 16 + 32 = 63 &lt; 64</code>). Cách chọn quả cân nào có dùng (ghi <code>1</code>), quả nào không dùng (ghi <code>0</code>) chính là <i>biểu diễn số ở hệ nhị phân</i>!</li>
        <li><b>Câu hỏi mở đường:</b> Với <code>7</code> quả cân khác nhau, có tới <code>128</code> cách chọn nhóm quả cân; nếu nhặt thử ngẫu nhiên thì mất thời gian và không dám chắc còn cách chọn nào khác dùng nhiều hay ít quả cân hơn không.</li>
        <li><b>Chìa khóa mở bài toán:</b> Cứ xét lần lượt từ quả nặng nhất <code>64 g</code> lùi dần về <code>1 g</code>: hễ quả nào không vượt quá số gam còn thiếu thì <b>bắt buộc phải lấy ngay quả đó</b> (vì bỏ qua nó thì gom sạch các quả nhỏ hơn cũng không đủ bù!).</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh vì sao bắt buộc phải dùng quả cân nặng nhất <code>64 g</code>):</b> Mẫu khoáng vật ở đĩa bên trái nặng <code>89 g</code>, nên tổng khối lượng các quả cân đặt ở đĩa bên phải cũng phải đúng bằng <code>89 g</code>. Hãy xét quả cân lớn nhất <code>64 g</code>: nếu ta không lấy quả <code>64 g</code>, dù đem đặt hết cả 6 quả cân còn lại lên đĩa phải thì tổng khối lượng cũng chỉ đạt tối đa <code>1 + 2 + 4 + 8 + 16 + 32 = 63 g &lt; 89 g</code> (vẫn nhẹ hơn vật!). Do đó <b>chắc chắn phải chọn quả <code>64 g</code></b>.</p>
      <p><b>Bước 2 (Thiết lập quy trình trừ lùi từng nấc khối lượng còn thiếu):</b> Mỗi khi chọn một quả cân lớn nhất không vượt quá phần khối lượng còn thiếu, ta lấy khối lượng thiếu trừ đi quả cân đó rồi xét tiếp các quả nhỏ hơn:</p>
      <div class="math-block">89 = 64 + 25 = 64 + 16 + 9 = 64 + 16 + 8 + 1 &nbsp;⇔&nbsp; 89 = (1011001)<sub>2</sub></div>
      <p><b>Bước 3 (Thực hiện tuần tự từng phép trừ từ <code>64 g</code> xuống <code>1 g</code>):</b></p>
      <ul>
        <li><b>Lấy quả <code>64 g</code> (quả thứ 1):</b> Phần khối lượng còn phải cân tiếp là <code>89 − 64 = 25 g</code>.</li>
        <li><b>Xét quả <code>32 g</code>:</b> Vì <code>32 &gt; 25</code> (nếu đặt vào sẽ vượt quá <code>89 g</code>) nên bắt buộc <i>không dùng</i> quả <code>32 g</code>.</li>
        <li><b>Xét quả <code>16 g</code>:</b> Vì <code>16 ≤ 25</code> (và tổng 4 quả nhỏ hơn chỉ là <code>1 + 2 + 4 + 8 = 15 &lt; 25</code>) nên bắt buộc <b>lấy quả <code>16 g</code> (quả thứ 2)</b>. Phần còn thiếu giảm xuống <code>25 − 16 = 9 g</code>.</li>
        <li><b>Xét quả <code>8 g</code>:</b> Vì <code>8 ≤ 9</code> (và tổng 3 quả nhỏ hơn chỉ là <code>1 + 2 + 4 = 7 &lt; 9</code>) nên bắt buộc <b>lấy quả <code>8 g</code> (quả thứ 3)</b>. Phần còn thiếu giảm xuống <code>9 − 8 = 1 g</code>.</li>
        <li><b>Xét các quả <code>4 g, 2 g, 1 g</code>:</b> Bỏ qua <code>4 g</code> và <code>2 g</code> (đều lớn hơn <code>1 g</code>), và <b>lấy quả <code>1 g</code> (quả thứ 4)</b> thì còn thiếu <code>1 − 1 = 0 g</code> (vừa đủ!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra bộ quả cân đã chọn trên đĩa phải: <code>64 + 16 + 8 + 1 = 80 + 9 = 89 g</code> (mỗi loại dùng đúng 1 quả trong bộ 7 quả chuẩn, thăng bằng hoàn hảo với vật <code>89 g</code>, và cách chọn là duy nhất). Vậy cần sử dụng chính xác <b>4</b> quả cân.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Ý tưởng chia liên tiếp cho <code>2</code> từ quả nhỏ nhất <code>1 g</code> đi lên):</b> Trong bộ quả cân <code>{1, 2, 4, 8, 16, 32, 64 g}</code>, tất cả các quả cân trừ quả <code>1 g</code> đều có khối lượng là <b>số chẵn</b>! Vì vậy, nếu số gam cần cân là số lẻ (như <code>89 g</code>) thì bắt buộc phải có mặt quả <code>1 g</code>; ngược lại nếu số gam là số chẵn thì chắc chắn không được dùng quả <code>1 g</code>. Sau khi giải quyết xong quả <code>1 g</code>, các quả còn lại đều chia hết cho <code>2</code> nên ta chia đôi khối lượng để xét tiếp quả <code>2 g</code> theo đúng quy tắc chẵn – lẻ đó!</p>
      <p><b>Bước 2 (Thực hiện 7 phép chia liên tiếp cho <code>2</code> lấy thương và số dư):</b> Số dư bằng <b><code>1</code></b> nghĩa là <i>có dùng</i> quả cân ở nấc đó, số dư bằng <code>0</code> nghĩa là <i>không dùng</i>:</p>
      <ul>
        <li><code>89 ÷ 2 = 44</code> dư <b><code>1</code></b> ⇒ Có dùng quả <b><code>1 g</code></b>.</li>
        <li><code>44 ÷ 2 = 22</code> dư <code>0</code> (bỏ <code>2 g</code>); &nbsp; <code>22 ÷ 2 = 11</code> dư <code>0</code> (bỏ <code>4 g</code>).</li>
        <li><code>11 ÷ 2 = 5</code> dư <b><code>1</code></b> ⇒ Có dùng quả <b><code>8 g</code></b>; &nbsp; <code>5 ÷ 2 = 2</code> dư <b><code>1</code></b> ⇒ Có dùng quả <b><code>16 g</code></b>.</li>
        <li><code>2 ÷ 2 = 1</code> dư <code>0</code> (bỏ <code>32 g</code>); &nbsp; <code>1 ÷ 2 = 0</code> dư <b><code>1</code></b> ⇒ Có dùng quả <b><code>64 g</code></b>.</li>
      </ul>
      <div class="math-block">Viết số dư từ dưới lên: 89 = (1011001)<sub>2</sub> &nbsp;⇒&nbsp; Có 4 chữ số 1 ứng với <b>4</b> quả cân</div>
      <p><b>Bước 3 (Kết luận):</b> Đếm các lần xuất hiện số dư <code>1</code> gồm đúng bốn quả <code>{1 g, 8 g, 16 g, 64 g}</code> (<code>1 + 8 + 16 + 64 = 89 g</code>), chốt đáp số <b>4</b> quả cân.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập quy luật đếm nhanh số quả cân <code>f(n)</code> cho <code>n</code> gam bất kỳ):</b> Gọi <code>f(n)</code> là số lượng quả cân cần dùng để cân vật nặng <code>n</code> gam. Dựa vào tính chẵn – lẻ của <code>n</code>:</p>
      <ul>
        <li>Nếu <code>n</code> là <b>số chẵn</b> (<code>n = 2 × k</code>): vì mọi quả cân từ <code>2 g</code> trở lên đều chẵn còn riêng quả <code>1 g</code> là lẻ, ta chắc chắn không dùng quả <code>1 g</code>. Nếu tưởng tượng giảm một nửa khối lượng của tất cả các quả cân <code>{2, 4, 8, ..., 64}</code> thành <code>{1, 2, 4, ..., 32}</code> để cân vật <code>k</code> gam, số lượng quả cân giữ nguyên không đổi: <code>f(2 × k) = f(k)</code>!</li>
        <li>Nếu <code>n</code> là <b>số lẻ</b> (<code>n = 2 × k + 1</code>): ta bắt buộc đặt <code>1</code> quả cân <code>1 g</code> lên đĩa, phần khối lượng chẵn còn lại là <code>2 × k</code> cần thêm <code>f(2 × k) = f(k)</code> quả cân nữa, nên <code>f(2 × k + 1) = 1 + f(k)</code>!</li>
      </ul>
      <div class="math-block">f(89) = 1 + f(44) = 1 + f(22) = 1 + f(11) = 1 + [1 + f(5)] = 2 + [1 + f(2)] = 3 + f(1) = 3 + 1 = <b>4</b></div>
      <p><b>Bước 2 (Kiểm tra và kết luận):</b> Với <code>1 g</code> hiển nhiên cần <code>f(1) = 1</code> quả cân (quả <code>1 g</code>). Thu gọn dây chuyền từ <code>89 → 44 → 22 → 11 → 5 → 2 → 1</code> cho kết quả chính xác là <b>4</b> quả cân.</p>
    `
  });

  upgradeExam('112-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở hệ thập phân (cơ số <code>10</code>) quen thuộc, số <code>245</code> có giá trị là <code>2 × 10<sup>2</sup> + 4 × 10 + 5</code>. Tương tự, ký hiệu <span class="m-inline">(245)<sub>b</sub></span> trong <i>hệ cơ số <code>b</code></i> chỉ đơn giản là thay gói <code>10</code> bằng gói <code>b</code>: chữ số phải cùng là đơn vị lẻ (<code>× 1</code>), chữ số giữa nhân với <code>b</code>, chữ số đầu bên trái nhân với <code>b<sup>2</sup></code> (tức bằng <code>2 × b<sup>2</sup> + 4 × b + 5</code>), đồng thời mọi chữ số trong số đó đều phải nhỏ hơn cơ số <code>b</code>!</li>
        <li><b>Câu hỏi mở đường:</b> Học sinh Lớp 6 chưa học công thức nghiệm phương trình bậc hai của cấp trên; nếu nhìn thấy <code>b<sup>2</sup></code> mà loay hoay đoán bừa không có cơ sở thì dễ sót hoặc tốn thời gian.</li>
        <li><b>Chìa khóa mở bài toán:</b> Trừ <code>5</code> ở hai vế rồi chia cho <code>2</code> và đặt thừa số chung <code>b</code> ra ngoài, phương trình biến thành <b>tích của hai số tự nhiên cách nhau <code>2</code> đơn vị</b>: <code>b × (b + 2) = 80</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đặt điều kiện cơ số và đổi <span class="m-inline">(245)<sub>b</sub></span> sang biểu thức hệ thập phân):</b> Trong hệ ghi số cơ số <code>b</code>, các chữ số hợp lệ chỉ chạy từ <code>0</code> đến <code>b − 1</code> (ví dụ hệ cơ số <code>10</code> chỉ có chữ số lớn nhất là <code>9</code>). Vì trong số <span class="m-inline">(245)<sub>b</sub></span> có chữ số <code>5</code>, nên cơ số <code>b</code> bắt buộc phải thỏa mãn <code>b &gt; 5</code> (tức <code>b ≥ 6</code>, khớp với đề bài). Đổi <span class="m-inline">(245)<sub>b</sub></span> sang giá trị thập phân theo ba hàng <code>b<sup>2</sup>, b, 1</code>, ta được <code>2 × b<sup>2</sup> + 4 × b + 5 = 165</code>.</p>
      <p><b>Bước 2 (Biến đổi đẳng thức về tích hai số tự nhiên hơn kém nhau <code>2</code> đơn vị):</b> Đầu tiên trừ cả hai vế cho <code>5</code> (<code>165 − 5 = 160</code>), tiếp theo chia cả hai vế cho <code>2</code> (<code>160 ÷ 2 = 80</code>), rồi đặt thừa số chung <code>b</code> ra ngoài ngoặc:</p>
      <div class="math-block">2 × b<sup>2</sup> + 4 × b + 5 = 165 &nbsp;⇔&nbsp; 2 × b<sup>2</sup> + 4 × b = 160 &nbsp;⇔&nbsp; b<sup>2</sup> + 2 × b = 80 &nbsp;⇔&nbsp; b × (b + 2) = 80</div>
      <p><b>Bước 3 (Tìm nghiệm tự nhiên <code>b ≥ 6</code> và giải thích tính duy nhất):</b> Với số tự nhiên <code>b</code>, khi <code>b</code> tăng thêm thì cả hai thừa số <code>b</code> và <code>b + 2</code> đều lớn lên, nên tích <code>b × (b + 2)</code> luôn tăng nghiêm ngặt (không thể có hai giá trị <code>b</code> dương khác nhau cùng cho tích bằng <code>80</code>). Ta kiểm tra tuần tự từ <code>b = 6</code>:</p>
      <ul>
        <li><code>b = 6</code>: <code>6 × (6 + 2) = 6 × 8 = 48 &lt; 80</code> (quá nhỏ → loại).</li>
        <li><code>b = 7</code>: <code>7 × (7 + 2) = 7 × 9 = 63 &lt; 80</code> (quá nhỏ → loại).</li>
        <li><code>b = 8</code>: <code>8 × (8 + 2) = 8 × 10 = 80</code> (khớp chính xác <code>80</code> và thỏa mãn <code>8 &gt; 5</code> → nhận!).</li>
        <li>Với mọi <code>b ≥ 9</code>: <code>b × (b + 2) ≥ 9 × 11 = 99 &gt; 80</code> (vượt quá <code>80</code> → loại hết).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay cơ số <code>b = 8</code> vào <span class="m-inline">(245)<sub>8</sub></span>: ta tính <code>2 × 8<sup>2</sup> + 4 × 8 + 5 = 2 × 64 + 32 + 5 = 128 + 32 + 5 = 165</code> (bằng đúng <code>165</code> ở hệ thập phân, và cả ba chữ số <code>2, 4, 5</code> đều nhỏ hơn <code>8</code>). Vậy giá trị của cơ số <code>b</code> là <b>8</b>.</p>
    `
  });

  upgradeExam('112-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Số đối xứng</i> là số viết các chữ số từ trái qua phải hay từ phải qua trái đều y hệt nhau (ví dụ <code>5</code>, <code>33</code>, hay dãy nhị phân <code>1001<sub>2</sub></code>). Trong <i>hệ nhị phân (cơ số 2)</i>, một số được tách thành tổng các lũy thừa <code>64, 32, 16, 8, 4, 2, 1</code>: vì mọi lũy thừa từ <code>2</code> trở lên đều chẵn nên <b>chữ số cuối cùng bên phải bằng <code>1</code> khi số đó là số lẻ, và bằng <code>0</code> khi số đó là số chẵn</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Từ <code>1</code> đến <code>99</code> có <code>99</code> số (trong đó có <code>18</code> số đối xứng hệ thập phân là <code>1..9</code> và <code>11, 22, ..., 99</code>); nếu đổi từng số chẵn như <code>2, 4, 6, 8, 22, 44, 66, 88</code> sang nhị phân thì hoàn toàn tốn công vô ích!</li>
        <li><b>Chìa khóa mở bài toán:</b> Dãy nhị phân không có số <code>0</code> vô nghĩa ở đầu nên luôn <b>mở đầu bên trái bằng chữ số <code>1</code></b>. Muốn nó đối xứng thì chữ số cuối cùng bên phải cũng phải là <code>1</code> ⇒ Số cần tìm bắt buộc là <b>SỐ LẺ</b> (chỉ còn đúng <code>10</code> ứng viên để thử)!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dùng tính chẵn lẻ ở hệ nhị phân loại bỏ toàn bộ các số chẵn):</b> Theo quy ước đề bài, biểu diễn nhị phân của một số nguyên dương không được viết chữ số <code>0</code> thừa ở đầu bên trái, nên chữ số đầu tiên bên trái của nó luôn luôn là <code>1</code>. Để biểu diễn nhị phân là số đối xứng (đọc xuôi giống đọc ngược), chữ số tận cùng bên phải cũng bắt buộc phải bằng chữ số đầu tiên, tức là bằng <code>1</code>. Mà số nhị phân tận cùng bằng <code>1</code> luôn luôn có giá trị là <b>số lẻ</b>, nên mọi số chẵn đều bị loại ngay!</p>
      <p><b>Bước 2 (Liệt kê trọn vẹn các số lẻ đối xứng hệ thập phân từ <code>1</code> đến <code>99</code>):</b></p>
      <ul>
        <li>Các số lẻ có <code>1</code> chữ số (mọi số có 1 chữ số đều tự đối xứng): <code>1, 3, 5, 7, 9</code> (gồm <code>5</code> số).</li>
        <li>Các số lẻ có <code>2</code> chữ số đối xứng (chữ số hàng chục phải giống chữ số hàng đơn vị): <code>11, 33, 55, 77, 99</code> (gồm <code>5</code> số).</li>
      </ul>
      <div class="math-block">Tập 10 ứng viên cần kiểm tra hệ nhị phân: &nbsp; {1, 3, 5, 7, 9, 11, 33, 55, 77, 99}</div>
      <p><b>Bước 3 (Đổi tuần tự từng ứng viên trong <code>10</code> số sang hệ nhị phân bằng các bậc <code>64, 32, 16, 8, 4, 2, 1</code>):</b></p>
      <ul>
        <li><b>5 số lẻ 1 chữ số:</b> <code>1 = (1)<sub>2</sub></code> (đối xứng ✓); <code>3 = 2 + 1 = (11)<sub>2</sub></code> (đối xứng ✓); <code>5 = 4 + 0×2 + 1 = (101)<sub>2</sub></code> (đối xứng ✓); <code>7 = 4 + 2 + 1 = (111)<sub>2</sub></code> (đối xứng ✓); <code>9 = 8 + 0×4 + 0×2 + 1 = (1001)<sub>2</sub></code> (đối xứng ✓) ⇒ Nhận đủ cả <b><code>5</code> số</b>!</li>
        <li><code>11 = 8 + 0×4 + 2 + 1 = (1011)<sub>2</sub></code> (đọc ngược là <code>1101</code> ≠ <code>1011</code> → Loại).</li>
        <li><code>33 = 32 + 0×16 + 0×8 + 0×4 + 0×2 + 1 = (100001)<sub>2</sub></code> (hai đầu là <code>1</code>, bốn số giữa đều là <code>0</code>, đối xứng hoàn hảo → <b>Nhận</b>!).</li>
        <li><code>55 = 32 + 16 + 0×8 + 4 + 2 + 1 = (110111)<sub>2</sub></code> (đọc ngược là <code>111011</code> ≠ <code>110111</code> → Loại).</li>
        <li><code>77 = 64 + 0×32 + 0×16 + 8 + 4 + 0×2 + 1 = (1001101)<sub>2</sub></code> (chữ số thứ 3 từ trái sang là <code>0</code> khác chữ số thứ 3 từ phải sang là <code>1</code> → Loại).</li>
        <li><code>99 = 64 + 32 + 0×16 + 0×8 + 0×4 + 2 + 1 = (1100011)<sub>2</sub></code> (hai đầu là <code>11</code>, ba số giữa là <code>000</code>, đối xứng hoàn hảo → <b>Nhận</b>!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Bảy số tìm được là <code>1, 3, 5, 7, 9, 33, 99</code>: tất cả đều thuộc khoảng <code>1..99</code>, đều đối xứng ở hệ 10, và các mã nhị phân tương ứng <code>(1, 11, 101, 111, 1001, 100001, 1100011)</code> đều đối xứng 100%. Tổng cộng có <code>5 + 2 =</code> <b>7</b> số thỏa mãn.</p>
    `
  });

  upgradeExam('112-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi cân hai đĩa cho phép <i>đặt quả cân ở cả hai bên</i> (mẫu vật <code>50 g</code> nằm ở đĩa Trái), quả cân đặt sang <b>đĩa Phải</b> đóng vai trò <b>cộng (<code>+</code>)</b>, còn quả cân đặt sang <b>đĩa Trái</b> (chung đĩa với mẫu vật) giúp kéo đĩa Trái nặng thêm nên đóng vai trò <b>trừ (<code>−</code>)</b> vào phía đĩa Phải! Ví dụ muốn cân vật <code>2 g</code> bằng hai quả <code>{1 g, 3 g}</code>, ta đặt <code>2 g + 1 g</code> bên Trái thăng bằng với <code>3 g</code> bên Phải (<code>2 = 3 − 1</code>).</li>
        <li><b>Câu hỏi mở đường:</b> Có <code>5</code> quả cân mà mỗi quả có <code>3</code> lựa chọn (Trái, Phải, hoặc không dùng), tạo tới <code>3<sup>5</sup> = 243</code> trạng thái; nếu xếp thử mò thì vừa dễ nhầm vừa không biết liệu có cách nào khác dùng số quả cân khác đi không.</li>
        <li><b>Chìa khóa mở bài toán:</b> Bộ lũy thừa của 3 có tính chất cực mạnh: tổng mọi quả nhỏ hơn một mốc chưa bằng nổi một nửa mốc đó (<code>1 + 3 + 9 + 27 = 40 &lt; 81</code>; <code>1 + 3 + 9 = 13 &lt; 27</code>). Nhờ vậy xét từ quả lớn nhất <code>81 g</code> lùi về <code>1 g</code> sẽ khóa <b>duy nhất</b> vị trí từng quả cân!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xét quả cân nặng nhất <code>81 g</code> bằng tổng tối đa của 4 quả còn lại):</b> Mảnh thiên thạch nặng <code>50 g</code> đặt ở đĩa Trái. Nếu ta không dùng quả <code>81 g</code> (hoặc lại đặt <code>81 g</code> sang đĩa Trái), thì dù gom hết cả 4 quả cân còn lại đặt sang đĩa Phải cũng chỉ nặng tối đa <code>1 + 3 + 9 + 27 = 40 g &lt; 50 g</code> (không thể nâng nổi thiên thạch <code>50 g</code>!). Vì vậy, <b>quả <code>81 g</code> bắt buộc phải đặt ở đĩa Phải</b> (quả thứ 1). Lúc này đĩa Phải đang nặng hơn đĩa Trái một lượng là <code>81 − 50 = 31 g</code>.</p>
      <p><b>Bước 2 (Thiết lập phương trình bù độ lệch <code>31 g</code> cho 4 quả cân còn lại <code>{27, 9, 3, 1 g}</code>):</b> Để hai đĩa cân bằng nhau, phần quả cân đặt thêm ở đĩa Trái trừ đi phần quả cân đặt thêm ở đĩa Phải phải bù đúng <code>31 g</code>:</p>
      <div class="math-block">50 + (Quả cân thêm ở Trái) = 81 + (Quả cân thêm ở Phải) &nbsp;⇔&nbsp; (Thêm Trái) − (Thêm Phải) = 31 g</div>
      <p><b>Bước 3 (Xét tuần tự từng quả <code>27 g → 9 g → 3 g → 1 g</code> để khóa nghiệm duy nhất):</b></p>
      <ul>
        <li><b>Xét quả <code>27 g</code>:</b> Ba quả nhỏ nhất cộng hết chỉ được <code>1 + 3 + 9 = 13 g &lt; 31 g</code>. Nếu không đặt quả <code>27 g</code> vào đĩa Trái, đĩa Trái tăng tối đa <code>13 g</code> không bao giờ bù đủ <code>31 g</code>! Vậy <b>bắt buộc đặt quả <code>27 g</code> ở đĩa Trái</b> (quả thứ 2). Độ thiếu của đĩa Trái giảm xuống còn <code>31 − 27 = 4 g</code>.</li>
        <li><b>Xét quả <code>9 g</code>:</b> Hai quả nhỏ nhất gộp lại chỉ bằng <code>1 + 3 = 4 g</code>. Nếu đặt <code>9 g</code> vào đĩa Trái thì đĩa Trái vượt quá <code>9 − 4 = 5 g</code> (đem cả <code>1 + 3 = 4 g</code> sang Phải vẫn không kéo lại nổi!); còn nếu đặt <code>9 g</code> vào đĩa Phải thì đĩa Trái lại thiếu tới <code>4 + 9 = 13 g &gt; 4 g</code> (cũng không bù nổi!). Vậy <b>bắt buộc KHÔNG dùng quả <code>9 g</code></b>.</li>
        <li><b>Xét hai quả <code>3 g</code> và <code>1 g</code>:</b> Để đĩa Trái tăng thêm đúng <code>4 g</code> từ hai quả cân <code>3 g</code> và <code>1 g</code>, cách duy nhất là <b>đặt cả quả <code>3 g</code> (quả thứ 3) và quả <code>1 g</code> (quả thứ 4) vào đĩa Trái</b> (<code>3 + 1 = 4 g</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng khối lượng hai bên bàn cân: Đĩa Trái gồm thiên thạch <code>50 g</code> cùng ba quả cân <code>27 g, 3 g, 1 g</code> nặng <code>50 + 27 + 3 + 1 = 81 g</code>; Đĩa Phải có một quả cân <code>81 g</code> ⇒ Hai đĩa thăng bằng tuyệt đối <code>81 g = 81 g</code>! Tính gộp cả hai đĩa, ta đã sử dụng chính xác <code>3 + 1 =</code> <b>4</b> quả cân.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Quy tắc chia liên tiếp cho <code>3</code> từ quả nhỏ nhất <code>1 g</code> đi lên):</b> Trong bộ quả cân <code>{1, 3, 9, 27, 81 g}</code>, bốn quả cân từ <code>3 g</code> trở lên đều <b>chia hết cho <code>3</code></b>, chỉ duy nhất quả <code>1 g</code> không chia hết cho <code>3</code>! Hãy nhìn số gam <code>50</code> khi chia cho <code>3</code>: <code>50 = 3 × 16 + 2</code> (dư <code>2</code>). Vì mỗi loại chỉ có <code>1</code> quả nên ta không có hai quả <code>1 g</code> để đặt bên Phải; cách duy nhất để phần còn lại chia hết cho <code>3</code> là đặt <code>1</code> quả <code>1 g</code> sang đĩa Trái chung với vật (<code>50 + 1 = 51 = 3 × 17</code>)! Lặp lại đúng quy tắc "chia <code>3</code> dư <code>0</code> thì bỏ qua, dư <code>1</code> thì đặt đĩa Phải, dư <code>2</code> thì cộng <code>+1</code> vào đĩa Trái rồi lấy thương mới chia tiếp cho <code>3</code>":</p>
      <ul>
        <li>Bậc <code>1 g</code>: <code>50 + 1 = 51 = 3 × 17</code> ⇒ Đặt quả <b><code>1 g</code> ở đĩa Trái</b> (chuyển thương <code>17</code> lên xét bậc <code>3 g</code>).</li>
        <li>Bậc <code>3 g</code>: <code>17</code> chia <code>3</code> dư <code>2</code> ⇒ cộng <code>1</code> được <code>17 + 1 = 18 = 3 × 6</code> ⇒ Đặt quả <b><code>3 g</code> ở đĩa Trái</b> (thương mới là <code>6</code>).</li>
        <li>Bậc <code>9 g</code>: <code>6 = 3 × 2 + 0</code> (chia hết cho <code>3</code>) ⇒ <b>Không dùng quả <code>9 g</code></b> (thương mới là <code>2</code>).</li>
        <li>Bậc <code>27 g</code>: <code>2</code> chia <code>3</code> dư <code>2</code> ⇒ cộng <code>1</code> được <code>2 + 1 = 3 = 3 × 1</code> ⇒ Đặt quả <b><code>27 g</code> ở đĩa Trái</b> (thương mới là <code>1</code>).</li>
        <li>Bậc <code>81 g</code>: <code>1 = 3 × 0 + 1</code> (chia <code>3</code> dư <code>1</code>) ⇒ Đặt quả <b><code>81 g</code> ở đĩa Phải</b> (kết thúc!).</li>
      </ul>
      <div class="math-block">50 + 1 + 3 + 27 = 81 &nbsp;⇒&nbsp; Ba quả ở Trái {1, 3, 27} + Một quả ở Phải {81} = <b>4</b> quả cân</div>
      <p>Đếm trực tiếp có đúng <b>4</b> quả cân được sử dụng!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 05 (ID 102): DÃY PHÂN SỐ KHỬ LIÊN TIẾP (102-1 .. 102-4)
     ========================================================================= */

  upgradeExam('102-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi quy đồng phép trừ hai phân số đơn như <span class="m-inline">${frac('1', '2')} − ${frac('1', '3')} = ${frac('3 − 2', '2 × 3')} = ${frac('1', '2 × 3')}</span>, nếu đọc ngược từ phải sang trái ta được phép tách một phân số có tích dưới mẫu thành <i>hiệu hai phân số đơn</i>: <span class="m-inline">${frac('1', '2 × 3')} = ${frac('1', '2')} − ${frac('1', '3')}</span>! Khi ghép nhiều hiệu như vậy nối đuôi nhau, phân số trừ đằng trước cộng với phân số cộng ngay sau bằng <code>0</code> tự biến mất, gọi là <i>khử liên tiếp (khử dây chuyền)</i>.</li>
        <li><b>Câu hỏi mở đường:</b> Nếu quy đồng mẫu số chung của cả <code>99</code> phân số có mẫu từ <code>1 × 2</code> đến <code>99 × 100</code> thì mẫu số chung dài hàng chục chữ số, tuyệt đối không thể tính thủ công!</li>
        <li><b>Chìa khóa mở bài toán:</b> Ở mọi phân số trong tổng, hai thừa số dưới mẫu hơn kém nhau đúng <code>1</code> đơn vị bằng y hệt tử số <code>1</code> (<code>2 − 1 = 3 − 2 = ··· = 100 − 99 = 1</code>), cho phép tách trực tiếp từng phân số thành hiệu hai phân số liên tiếp!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử tách trực tiếp trên 3 phân số đầu tiên để tự thấy quy luật khử):</b> Kiểm tra phép trừ phân số quen thuộc ở Lớp 6 trên 3 số hạng đầu:</p>
      <ul>
        <li><span class="m-inline">${frac('1', '1 × 2')} = ${frac('2 − 1', '1 × 2')} = 1 − ${frac('1', '2')}</span>; &nbsp; <span class="m-inline">${frac('1', '2 × 3')} = ${frac('3 − 2', '2 × 3')} = ${frac('1', '2')} − ${frac('1', '3')}</span>; &nbsp; <span class="m-inline">${frac('1', '3 × 4')} = ${frac('4 − 3', '3 × 4')} = ${frac('1', '3')} − ${frac('1', '4')}</span>.</li>
        <li>Thử cộng 3 số hạng đầu lại: <span class="m-inline">(1 − ${frac('1', '2')}) + (${frac('1', '2')} − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '4')}) = 1 − ${frac('1', '4')} = ${frac('3', '4')}</span> (kiểm chứng quy đồng trực tiếp <span class="m-inline">${frac('1', '2')} + ${frac('1', '6')} + ${frac('1', '12')} = ${frac('6 + 2 + 1', '12')} = ${frac('9', '12')} = ${frac('3', '4')}</span>, khớp 100%!).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức tách tổng quát cho phân số thứ <code>k</code> với <code>k = 1..99</code>):</b> Vì hiệu hai thừa số ở mẫu là <code>(k + 1) − k = 1</code> đúng bằng tử số <code>1</code>, ta thay tử số <code>1</code> bởi <code>(k + 1) − k</code> rồi tách thành hai phân số cùng mẫu và rút gọn từng phân số:</p>
      <div class="math-block">${frac('1', 'k × (k + 1)')} = ${frac('(k + 1) − k', 'k × (k + 1)')} = ${frac('k + 1', 'k × (k + 1)')} − ${frac('k', 'k × (k + 1)')} = ${frac('1', 'k')} − ${frac('1', 'k + 1')}</div>
      <p><b>Bước 3 (Áp dụng cho cả <code>99</code> phân số và thực hiện phép khử dây chuyền):</b> Thay lần lượt <code>k = 1, 2, 3, ..., 99</code> vào tổng <code>S</code>:</p>
      <ul>
        <li><span class="m-inline">S = (1 − ${frac('1', '2')}) + (${frac('1', '2')} − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '4')}) + ··· + (${frac('1', '98')} − ${frac('1', '99')}) + (${frac('1', '99')} − ${frac('1', '100')})</span>.</li>
        <li>Nhóm từng cặp liền kề trái dấu: <span class="m-inline">−${frac('1', '2')} + ${frac('1', '2')} = 0</span>, <span class="m-inline">−${frac('1', '3')} + ${frac('1', '3')} = 0</span>, ..., <span class="m-inline">−${frac('1', '99')} + ${frac('1', '99')} = 0</span>. Toàn bộ <code>98</code> cặp phân số ở giữa triệt tiêu hết bằng <code>0</code>, chỉ còn lại số hạng đầu tiên là <code>1</code> và số hạng trừ cuối cùng là <span class="m-inline">−${frac('1', '100')}</span>.</li>
        <li>Thực hiện phép trừ cuối cùng: <span class="m-inline">S = 1 − ${frac('1', '100')} = ${frac('100', '100')} − ${frac('1', '100')} = ${frac('99', '100')}</span>. Hai số liên tiếp <code>99</code> và <code>100</code> không có ước chung nào lớn hơn <code>1</code> nên phân số đã tối giản.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Quy luật tổng của <code>n</code> phân số đầu luôn bằng <span class="m-inline">${frac('n', 'n + 1')}</span> đã khớp hoàn hảo tại <code>n = 1</code> (ra <code>1/2</code>), <code>n = 2</code> (ra <code>2/3</code>) và <code>n = 3</code> (ra <code>3/4</code>). Thay <code>n = 99</code> khẳng định kết quả chính xác của <code>S</code> là <b>${frac('99', '100')}</b> (viết dạng <code>a/b</code> là <b>99/100</b>, hay <code>0.99</code>).</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Biểu diễn các phân số đơn vị thành các vạch chia trên trục số đoạn từ <code>0</code> đến <code>1</code>):</b> Trên một thước thẳng dài <code>1</code> đơn vị (từ vạch <code>0</code> đến vạch <code>1</code>), ta chấm lần lượt <code>100</code> vạch chia theo thứ tự từ nhỏ đến lớn: <span class="m-inline">${frac('1', '100')} &lt; ${frac('1', '99')} &lt; ${frac('1', '98')} &lt; ··· &lt; ${frac('1', '3')} &lt; ${frac('1', '2')} &lt; 1</span>.</p>
      <p><b>Bước 2 (Đo độ dài từng đoạn thẳng nhỏ kẹp giữa hai vạch liền kề):</b> Khoảng cách giữa hai vạch đứng cạnh nhau <span class="m-inline">${frac('1', 'k + 1')}</span> (bên trái) và <span class="m-inline">${frac('1', 'k')}</span> (bên phải) bằng vạch lớn trừ vạch nhỏ:</p>
      <div class="math-block">Độ dài đoạn thứ k = ${frac('1', 'k')} − ${frac('1', 'k + 1')} = ${frac('(k + 1) − k', 'k × (k + 1)')} = ${frac('1', 'k × (k + 1)')}</div>
      <p><b>Bước 3 (Cộng độ dài <code>99</code> đoạn nối tiếp không chồng lấn):</b> Như vậy <code>99</code> phân số trong tổng <code>S</code> chính là độ dài của <code>99</code> đoạn thẳng nhỏ nằm nối tiếp sát khít nhau (không đè lên nhau, không hở khe nào), trải dài liên tục từ vạch đầu mút bên trái là <span class="m-inline">${frac('1', '100')}</span> cho tới đúng vạch đầu mút bên phải là <code>1</code>! Tổng độ dài của cả <code>99</code> đoạn nhỏ bắt buộc bằng khoảng cách giữa hai đầu mút ngoài cùng: <span class="m-inline">S = 1 − ${frac('1', '100')} = <b>${frac('99', '100')}</b></span> (hay <b>99/100</b>)!</p>
    `
  });

  upgradeExam('102-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hãy thử quy đồng hiệu hai phân số có mẫu là hai số lẻ liên tiếp: <span class="m-inline">${frac('1', '3')} − ${frac('1', '5')} = ${frac('5 − 3', '3 × 5')} = ${frac('2', '3 × 5')}</span>. Chú ý kỹ tử số vừa xuất hiện là số <b><code>2</code></b> (chứ không phải số <code>1</code>)! Vì vậy muốn tách phân số <span class="m-inline">${frac('1', '3 × 5')}</span> (có tử là <code>1</code>), ta phải lấy <b>một nửa</b> của hiệu trên, tức nhân thêm hệ số <span class="m-inline">${frac('1', '2')}</span> ở ngoài!</li>
        <li><b>Câu hỏi mở đường:</b> Bẫy lớn nhất khiến gần một nửa số học sinh mất điểm bài này là thuộc vẹt công thức Đề 1 nên viết nhầm <code>1/(1×3) = 1 − 1/3</code> (quên chia cho <code>2</code>), dẫn tới đáp số bị phình gấp đôi thành <code>98/99</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Luôn lấy <i>thừa số lớn trừ thừa số nhỏ dưới mẫu</i> trước tiên: ở đây <code>3 − 1 = 5 − 3 = ··· = 99 − 97 = 2</code>. Hiệu mẫu bằng <code>2</code> mà tử số bằng <code>1</code> nên bắt buộc phải đặt thừa số điều chỉnh <span class="m-inline">${frac('1', '2')}</span> ra ngoài ngoặc!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử tính trực tiếp 2 phân số đầu để kiểm soát hệ số <span class="m-inline">${frac('1', '2')}</span>):</b> Cộng thử 2 số hạng đầu tiên của biểu thức <code>B</code> bằng quy đồng thông thường: <span class="m-inline">${frac('1', '1 × 3')} + ${frac('1', '3 × 5')} = ${frac('1', '3')} + ${frac('1', '15')} = ${frac('5 + 1', '15')} = ${frac('6', '15')} = ${frac('2', '5')}</span>. Trong khi đó nếu lấy <span class="m-inline">(1 − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '5')}) = 1 − ${frac('1', '5')} = ${frac('4', '5')}</span> thì kết quả gấp đôi <span class="m-inline">${frac('2', '5')}</span>! Nguyên nhân là vì hiệu hai thừa số dưới mẫu bằng <code>3 − 1 = 2</code> (gấp đôi tử số <code>1</code>).</p>
      <p><b>Bước 2 (Thiết lập công thức tách chuẩn có hệ số <span class="m-inline">${frac('1', '2')}</span> cho phân số tổng quát):</b> Với mỗi số lẻ <code>m ∈ {1, 3, 5, ..., 97}</code>, vì <code>(m + 2) − m = 2</code> nên ta nhân và chia cho <code>2</code> như sau:</p>
      <div class="math-block">${frac('1', 'm × (m + 2)')} = ${frac('1', '2')} × ${frac('2', 'm × (m + 2)')} = ${frac('1', '2')} × ${frac('(m + 2) − m', 'm × (m + 2)')} = ${frac('1', '2')} × (${frac('1', 'm')} − ${frac('1', 'm + 2')})</div>
      <p><b>Bước 3 (Đặt thừa số chung <span class="m-inline">${frac('1', '2')}</span> ra ngoài ngoặc lớn và tính tuần tự):</b></p>
      <ul>
        <li>Thay lần lượt <code>m = 1, 3, 5, ..., 97</code> và đặt <span class="m-inline">${frac('1', '2')}</span> ra ngoài: <span class="m-inline">B = ${frac('1', '2')} × [(1 − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '5')}) + (${frac('1', '5')} − ${frac('1', '7')}) + ··· + (${frac('1', '97')} − ${frac('1', '99')})]</span>.</li>
        <li>Khử từng cặp phân số trái dấu ở giữa (<span class="m-inline">−${frac('1', '3')} + ${frac('1', '3')} = 0</span>, <span class="m-inline">−${frac('1', '5')} + ${frac('1', '5')} = 0</span>, ..., <span class="m-inline">−${frac('1', '97')} + ${frac('1', '97')} = 0</span>), trong ngoặc vuông chỉ còn lại số đầu trừ số cuối: <span class="m-inline">1 − ${frac('1', '99')} = ${frac('99 − 1', '99')} = ${frac('98', '99')}</span>.</li>
        <li>Nhân với hệ số <span class="m-inline">${frac('1', '2')}</span> bên ngoài và rút gọn <code>98 ÷ 2 = 49</code>: <span class="m-inline">B = ${frac('1', '2')} × ${frac('98', '99')} = ${frac('49', '99')}</span>. Vì <code>49 = 7 × 7</code> chỉ chia hết cho nguyên tố <code>7</code>, còn <code>99 = 9 × 11</code> không chia hết cho <code>7</code>, nên phân số đã tối giản hoàn toàn.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra công thức thu được <span class="m-inline">${frac('1', '2')} × (1 − ${frac('1', 'số cuối')})</span> khi dừng ở mẫu <code>3 × 5</code>: <span class="m-inline">${frac('1', '2')} × (1 − ${frac('1', '5')}) = ${frac('1', '2')} × ${frac('4', '5')} = ${frac('2', '5')}</span> (khớp 100% phép cộng trực tiếp ở Bước 1!). Vậy giá trị chính xác của <code>B</code> là <b>${frac('49', '99')}</b> (nhập phân số tối giản là <b>49/99</b>).</p>
    `
  });

  upgradeExam('102-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong phép nhân nhiều phân số nối tiếp như <span class="m-inline">${frac('1', '2')} × ${frac('2', '3')} × ${frac('3', '4')}</span>, thừa số <code>2</code> dưới mẫu đầu triệt tiêu với <code>2</code> trên tử sau, <code>3</code> triệt tiêu với <code>3</code>, gọi là <i>rút gọn chéo dây chuyền</i>. Ngoài ra, với mọi số tự nhiên <code>k ≥ 2</code>, ta luôn có đẳng thức rất dễ kiểm tra: <b><code>k<sup>2</sup> − 1 = (k − 1) × (k + 1)</code></b> (ví dụ <code>5<sup>2</sup> − 1 = 24 = 4 × 6</code>; <code>10<sup>2</sup> − 1 = 99 = 9 × 11</code>)!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu tính từng ngoặc ra phân số cụ thể <span class="m-inline">${frac('3', '4')} × ${frac('8', '9')} × ${frac('15', '16')} × ··· × ${frac('399', '400')}</span> rồi để nguyên các tử số <code>3, 8, 15, ..., 399</code> thì nhìn rất rối và không thấy quy luật nào để rút gọn hết 19 thừa số!</li>
        <li><b>Chìa khóa mở bài toán:</b> Biến mỗi ngoặc <span class="m-inline">1 − ${frac('1', 'k<sup>2</sup>')} = ${frac('k<sup>2</sup> − 1', 'k<sup>2</sup>')}</span> thành tích hai phân số <span class="m-inline">${frac('k − 1', 'k')} × ${frac('k + 1', 'k')}</span>, rồi gom riêng dãy phân số bé và dãy phân số lớn để rút gọn chéo sạch trơn!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc <code>k<sup>2</sup> − 1 = (k − 1) × (k + 1)</code> bằng tính chất phân phối Lớp 6):</b> Với số tự nhiên <code>k ≥ 2</code> bất kỳ, áp dụng tính chất nhân một hiệu với một số: <code>(k − 1) × (k + 1) = k × (k + 1) − 1 × (k + 1) = (k<sup>2</sup> + k) − k − 1 = k<sup>2</sup> − 1</code>! Thử nhân trực tiếp 2 ngoặc đầu tiên của đề bài (<code>k = 2</code> và <code>k = 3</code>) để làm mốc kiểm chứng: <span class="m-inline">(1 − ${frac('1', '4')}) × (1 − ${frac('1', '9')}) = ${frac('3', '4')} × ${frac('8', '9')} = ${frac('24', '36')} = ${frac('2', '3')}</span>.</p>
      <p><b>Bước 2 (Tách ngoặc tổng quát thứ <code>k</code> thành tích hai phân số liên tiếp):</b> Quy đồng trong ngoặc rồi tách tử số thành <code>(k − 1) × (k + 1)</code> và mẫu số thành <code>k × k</code>:</p>
      <div class="math-block">1 − ${frac('1', 'k<sup>2</sup>')} = ${frac('k<sup>2</sup> − 1', 'k<sup>2</sup>')} = ${frac('(k − 1) × (k + 1)', 'k × k')} = ${frac('k − 1', 'k')} × ${frac('k + 1', 'k')}</div>
      <p><b>Bước 3 (Gom thành hai chuỗi tích độc lập từ <code>k = 2</code> đến <code>k = 20</code> và rút gọn chéo):</b> Vì phép nhân có tính giao hoán và kết hợp, ta gom toàn bộ các phân số thứ nhất <span class="m-inline">${frac('k − 1', 'k')}</span> vào Ngoặc Lớn 1, và toàn bộ các phân số thứ hai <span class="m-inline">${frac('k + 1', 'k')}</span> vào Ngoặc Lớn 2:</p>
      <ul>
        <li><b>Ngoặc Lớn 1 (thay <code>k = 2, 3, 4, ..., 20</code> vào <span class="m-inline">${frac('k − 1', 'k')}</span>):</b>
          <span class="m-inline">${frac('1', '2')} × ${frac('2', '3')} × ${frac('3', '4')} × ··· × ${frac('18', '19')} × ${frac('19', '20')}</span>. Các thừa số <code>2, 3, 4, ..., 19</code> vừa xuất hiện ở mẫu trước vừa xuất hiện ở tử ngay sau nên rút gọn hết cho nhau, chỉ còn lại tử số đầu <code>1</code> và mẫu số cuối <code>20</code>, bằng <span class="m-inline">${frac('1', '20')}</span>.</li>
        <li><b>Ngoặc Lớn 2 (thay <code>k = 2, 3, 4, ..., 20</code> vào <span class="m-inline">${frac('k + 1', 'k')}</span>):</b>
          <span class="m-inline">${frac('3', '2')} × ${frac('4', '3')} × ${frac('5', '4')} × ··· × ${frac('20', '19')} × ${frac('21', '20')}</span>. Các thừa số <code>3, 4, 5, ..., 20</code> ở tử trước rút gọn hết với mẫu ngay sau, chỉ còn lại tử số cuối <code>21</code> và mẫu số đầu <code>2</code>, bằng <span class="m-inline">${frac('21', '2')}</span>.</li>
        <li><b>Nhân hai kết quả lại:</b> <span class="m-inline">P = ${frac('1', '20')} × ${frac('21', '2')} = ${frac('1 × 21', '20 × 2')} = ${frac('21', '40')}</span>. Vì <code>21 = 3 × 7</code> và <code>40 = 2<sup>3</sup> × 5</code> không có ước nguyên tố chung nào nên phân số đã tối giản.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Công thức tổng quát khi nhân đến <code>n<sup>2</sup></code> là <span class="m-inline">${frac('1', 'n')} × ${frac('n + 1', '2')} = ${frac('n + 1', '2 × n')}</span>; kiểm tra tại <code>n = 3</code> cho <span class="m-inline">${frac('3 + 1', '2 × 3')} = ${frac('4', '6')} = ${frac('2', '3')}</span> (khớp 100% phép nhân trực tiếp ở Bước 1!). Tại <code>n = 20</code>, kết quả chính xác của <code>P</code> là <b>${frac('21', '40')}</b> (nhập phân số tối giản là <b>21/40</b>, hay <code>0.525</code>).</p>
    `
  });

  upgradeExam('102-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi dưới mẫu có tích của <b>3 số tự nhiên liên tiếp</b> như <code>1 × 2 × 3</code> rồi kế tiếp là <code>2 × 3 × 4</code>, hãy để ý rằng hai mẫu số liền nhau <b>dùng chung tích của 2 số ở giữa là <code>2 × 3</code></b>! Thử tính hiệu hai phân số có mẫu 2 thừa số: <span class="m-inline">${frac('1', '1 × 2')} − ${frac('1', '2 × 3')} = ${frac('3 − 1', '1 × 2 × 3')} = ${frac('2', '1 × 2 × 3')}</span> — tử số ra đúng số <code>2</code>!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu quy đồng mẫu chung tới <code>18 × 19 × 20</code> thì con số lên tới hàng chục triệu; còn nếu tách nhầm thành hiệu của hai phân số chỉ có 1 thừa số ở mẫu thì không thể tạo ra mẫu 3 thừa số <code>k(k+1)(k+2)</code> được!</li>
        <li><b>Chìa khóa mở bài toán:</b> Lấy thừa số cuối trừ thừa số đầu dưới mẫu: <code>(k + 2) − k = 2</code> (gấp đôi tử số <code>1</code>). Đặt hệ số <span class="m-inline">${frac('1', '2')}</span> ra ngoài rồi tách mỗi phân số mẫu 3 số thành hiệu hai phân số mẫu 2 số nối tiếp nhau!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử kiểm tra trên 2 số hạng đầu tiên để thấy cơ chế khử mẫu 2 thừa số):</b> Cộng trực tiếp 2 phân số đầu của tổng <code>T</code>: <span class="m-inline">${frac('1', '1 × 2 × 3')} + ${frac('1', '2 × 3 × 4')} = ${frac('1', '6')} + ${frac('1', '24')} = ${frac('4 + 1', '24')} = ${frac('5', '24')}</span>. Mặt khác, khi quy đồng hiệu <span class="m-inline">${frac('1', '1 × 2')} − ${frac('1', '2 × 3')} = ${frac('3', '1 × 2 × 3')} − ${frac('1', '1 × 2 × 3')} = ${frac('2', '1 × 2 × 3')}</span>, chia đôi kết quả đó ta thu được vừa khít số hạng đầu <span class="m-inline">${frac('1', '1 × 2 × 3')}</span>!</p>
      <p><b>Bước 2 (Thiết lập công thức tách tổng quát cho số hạng thứ <code>k</code> với <code>k = 1..18</code>):</b> Vì hiệu giữa thừa số lớn nhất <code>(k + 2)</code> và thừa số nhỏ nhất <code>k</code> dưới mẫu luôn bằng <code>(k + 2) − k = 2</code>, ta nhân và chia cho <code>2</code> rồi tách tử số:</p>
      <div class="math-block">${frac('1', 'k × (k + 1) × (k + 2)')} = ${frac('1', '2')} × ${frac('(k + 2) − k', 'k × (k + 1) × (k + 2)')} = ${frac('1', '2')} × [${frac('1', 'k × (k + 1)')} − ${frac('1', '(k + 1) × (k + 2)')}]</div>
      <p><i>Giải thích bước rút gọn:</i> Phân số đầu có <code>(k + 2)</code> trên tử rút gọn với <code>(k + 2)</code> dưới mẫu còn mẫu <code>k × (k + 1)</code>; phân số sau có <code>k</code> trên tử rút gọn với <code>k</code> dưới mẫu còn mẫu <code>(k + 1) × (k + 2)</code>.</p>
      <p><b>Bước 3 (Khử dây chuyền từ <code>k = 1</code> đến <code>k = 18</code> và tính toán từng bước):</b></p>
      <ul>
        <li>Đặt <span class="m-inline">${frac('1', '2')}</span> ra ngoài ngoặc vuông: <span class="m-inline">T = ${frac('1', '2')} × [(${frac('1', '1 × 2')} − ${frac('1', '2 × 3')}) + (${frac('1', '2 × 3')} − ${frac('1', '3 × 4')}) + ··· + (${frac('1', '18 × 19')} − ${frac('1', '19 × 20')})]</span>.</li>
        <li>Toàn bộ các cặp đối dấu ở giữa từ <span class="m-inline">${frac('1', '2 × 3')}</span> đến <span class="m-inline">${frac('1', '18 × 19')}</span> cộng nhau bằng <code>0</code>, trong ngoặc chỉ còn phân số đầu trừ phân số cuối: <span class="m-inline">${frac('1', '1 × 2')} − ${frac('1', '19 × 20')} = ${frac('1', '2')} − ${frac('1', '380')}</span> (vì <code>19 × 20 = 380</code>).</li>
        <li>Quy đồng mẫu chung <code>380</code> (lấy <code>380 ÷ 2 = 190</code>): <span class="m-inline">${frac('1', '2')} − ${frac('1', '380')} = ${frac('190 − 1', '380')} = ${frac('189', '380')}</span>.</li>
        <li>Nhân với hệ số <span class="m-inline">${frac('1', '2')}</span> ở ngoài: <span class="m-inline">T = ${frac('1', '2')} × ${frac('189', '380')} = ${frac('189', '760')}</span> (vì <code>2 × 380 = 760</code>). Kiểm tra tối giản: <code>189 = 3<sup>3</sup> × 7</code> chỉ chia hết cho nguyên tố <code>3, 7</code>, còn <code>760 = 2<sup>3</sup> × 5 × 19</code> không chia hết cho cả <code>3</code> lẫn <code>7</code> ⇒ đã tối giản!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra công thức <span class="m-inline">${frac('1', '2')} × (${frac('1', '2')} − ${frac('1', 'tích 2 số cuối')})</span> khi dừng ở 2 phân số đầu (2 số cuối là <code>3 × 4 = 12</code>): <span class="m-inline">${frac('1', '2')} × (${frac('1', '2')} − ${frac('1', '12')}) = ${frac('1', '2')} × ${frac('5', '12')} = ${frac('5', '24')}</span> (khớp 100% phép cộng trực tiếp ở Bước 1!). Vậy tổng <code>T</code> bằng <b>${frac('189', '760')}</b> (nhập phân số tối giản là <b>189/760</b>).</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 06 (ID 104): CHUYỂN ĐỘNG & ĐỔI HỆ QUY CHIẾU (104-1 .. 104-4)
     ========================================================================= */

  upgradeExam('104-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Công thức nền tảng của mọi chuyển động đều là <b><code>Quãng đường = Vận tốc × Thời gian</code></b>. Khi hai xe xuất phát từ hai đầu đi <i>ngược chiều tiến lại gặp nhau</i> (xe An <code>8 km/h</code>, xe Bình <code>7 km/h</code>), cứ sau mỗi <code>1</code> giờ cả hai xe cùng làm khoảng cách giữa chúng ngắn bớt đi <code>8 + 7 = 15 km</code> — đại lượng <code>15 km/h</code> gọi là <i>tổng vận tốc (tốc độ tiếp cận)</i>.</li>
        <li><b>Câu hỏi mở đường:</b> Chiếc Drone bay từ An gặp Bình, quay đầu gặp An, lại quay đầu gặp Bình... thành vô số đoạn zíc-zắc ngắn dần mãi! Nếu cố tính quãng đường từng lượt bay một rồi cộng lại thì sẽ sa lầy vào vô hạn phép cộng phân số!</li>
        <li><b>Chìa khóa mở bài toán:</b> Bất chấp việc quay đầu bao nhiêu lần, <b>tốc độ bay của Drone luôn giữ nguyên <code>20 km/h</code></b> không nghỉ một giây nào! Ta chỉ cần tính <b>tổng thời gian</b> từ lúc xuất phát đến lúc hai xe đạp gặp nhau!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính tổng vận tốc thu hẹp khoảng cách của hai xe đạp):</b> Lúc bắt đầu, An và Bình đứng ở hai đầu đoạn đường thẳng cách nhau <code>30 km</code> và cùng đạp xe ngược chiều tiến lại phía nhau. Trong mỗi <code>1</code> giờ, An đi được <code>8 km</code> về phía Bình và Bình cũng đi được <code>7 km</code> về phía An, nên mỗi giờ khoảng cách giữa hai xe giảm đi đúng <code>8 + 7 = 15</code> (km).</p>
      <p><b>Bước 2 (Thiết lập công thức thời gian gặp nhau và tổng quãng đường Drone bay):</b> Vì chiếc Drone cất cánh đúng lúc hai xe xuất phát và chỉ dừng lại ngay khoảnh khắc hai xe đạp gặp nhau, tổng thời gian Drone bay trên không chính bằng thời gian để hai xe đạp khép hết khoảng cách <code>30 km</code>:</p>
      <div class="math-block">t = ${frac('30', '8 + 7')} = ${frac('30', '15')} = 2 (giờ) &nbsp;⇒&nbsp; S<sub>Drone</sub> = 20 × 2 = 40 (km)</div>
      <p><b>Bước 3 (Giải thích rõ từ gốc vì sao quay đầu nhiều lần vẫn lấy <code>20 × 2</code>):</b> Nhiều bạn thắc mắc: "Drone bay qua bay lại nhiều đoạn rời nhau, liệu lấy vận tốc nhân tổng thời gian có đúng không?". Hãy kiểm tra bằng tính chất đặt thừa số chung của Lớp 6: gọi thời gian Drone bay ở chặng 1, chặng 2, chặng 3... lần lượt là <span class="m-inline">t<sub>1</sub>, t<sub>2</sub>, t<sub>3</sub>, ...</span> (giờ). Vì ở mọi chặng tốc độ của Drone đều là <code>20 km/h</code>, tổng các đoạn đường bay là:</p>
      <ul>
        <li><span class="m-inline">S<sub>Drone</sub> = 20 × t<sub>1</sub> + 20 × t<sub>2</sub> + 20 × t<sub>3</sub> + ··· = 20 × (t<sub>1</sub> + t<sub>2</sub> + t<sub>3</sub> + ···) = 20 × t</span>.</li>
        <li>Thay <code>t = 2</code> giờ vừa tìm được ở Bước 2: <span class="m-inline">S<sub>Drone</sub> = 20 × 2 = 40</span> (km).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Sau <code>2</code> giờ đạp xe, An đi được <code>8 × 2 = 16 km</code>, Bình đi được <code>7 × 2 = 14 km</code>; cộng lại <code>16 + 14 = 30 km</code> (hai xe gặp nhau khít tại điểm cách đầu An là <code>16 km</code> ✓). Suốt <code>2</code> giờ liên tục đó Drone bay ở vận tốc không đổi <code>20 km/h</code>, nên tổng quãng đường Drone đã bay chắc chắn là <b>40</b> km.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Góc nhìn biểu đồ Thời gian – Quãng đường trực quan):</b> Hãy tưởng tượng một chiếc máy quay ghi hình chiếc Drone trong suốt hành trình từ phút thứ <code>0</code> cho tới lúc hai chiếc xe đạp chạm nhau. Thay vì nhìn chiếc Drone đổi hướng trái – phải trên con đường, ta chỉ cần nhìn vào <b>đồng hồ đo quãng đường (công-tơ-mét)</b> gắn trên thân chiếc Drone!</p>
      <p><b>Bước 2 (Theo dõi kim công-tơ-mét mỗi phút trôi qua):</b> Vì chiếc Drone luôn bay đều ở tốc độ <code>20 km/h</code> và quay đầu tức thời không dừng nghỉ, cứ mỗi <code>1</code> giờ đồng hồ trôi qua kim công-tơ-mét trên Drone luôn nhích thêm đúng <code>20 km</code> (cứ mỗi <code>3</code> phút nhích thêm <code>1 km</code>), hoàn toàn không quan tâm mũi Drone đang quay về hướng An hay hướng Bình!</p>
      <div class="math-block">Thời gian hai xe gặp nhau = ${frac('30', '8 + 7')} = 2 giờ = 120 phút &nbsp;⇒&nbsp; Công-tơ-mét Drone = 20 × 2 = <b>40</b> km</div>
      <p><b>Bước 3 (Kết luận):</b> Hai xe đạp tiến vào nhau với tốc độ khép khoảng cách <code>8 + 7 = 15 km/h</code> trên đoạn đường <code>30 km</code> nên chạm mặt nhau đúng tại mốc <code>30 ÷ 15 = 2</code> giờ. Đọc đồng hồ công-tơ-mét trên Drone tại mốc <code>2</code> giờ ta thu được chính xác <b>40</b> km.</p>
    `
  });

  upgradeExam('104-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi ca-nô chạy trên dòng sông đang chảy (<code>2.5 km/h</code>), dòng nước giống như chiếc băng chuyền ở sân bay: đi <b>xuôi dòng</b> (cùng chiều nước) thì nước đẩy thêm nên vận tốc thực so với bờ là <code>v<sub>riêng</sub> + v<sub>nước</sub></code>; đi <b>ngược dòng</b> thì nước cản bớt nên vận tốc thực so với bờ chỉ còn <code>v<sub>riêng</sub> − v<sub>nước</sub></code>.</li>
        <li><b>Câu hỏi mở đường:</b> Con số lẻ <code>2.5 km/h</code> của dòng nước được đưa vào để làm nhiễu tâm lý thí sinh! Nhiều bạn lo sợ khi chim hải âu bay xuôi sông rồi ngược sông vận tốc sẽ thay đổi, nhưng đọc kỹ đề sẽ thấy tốc độ <code>28 km/h</code> của hải âu đã được đo sẵn <b>so với bờ sông</b>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Khi cộng vận tốc so với bờ của hai ca-nô đi ngược chiều nhau (một chiếc <code>+ 2.5</code>, một chiếc <code>− 2.5</code>), vận tốc dòng nước <b>tự khử nhau bằng <code>0</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính vận tốc thực so với bờ sông của từng chiếc ca-nô):</b> Khúc sông dài <code>50 km</code> có dòng nước chảy đều với vận tốc <code>2.5 km/h</code>:</p>
      <ul>
        <li><b>Ca-nô A đi xuôi dòng</b> (vận tốc riêng khi nước lặng là <code>14 km/h</code>, được nước đẩy thêm <code>2.5 km/h</code>): vận tốc thực so với bờ là <span class="m-inline">v<sub>A</sub> = 14 + 2.5 = 16.5</span> (km/h).</li>
        <li><b>Ca-nô B đi ngược dòng</b> (vận tốc riêng là <code>11 km/h</code>, bị nước cản lại <code>2.5 km/h</code>): vận tốc thực so với bờ là <span class="m-inline">v<sub>B</sub> = 11 − 2.5 = 8.5</span> (km/h).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức tính thời gian hai mũi ca-nô gặp nhau):</b> Vì hai ca-nô xuất phát cùng lúc từ hai đầu khúc sông dài <code>50 km</code> đi ngược chiều tiến lại gặp nhau, tổng vận tốc khép khoảng cách mỗi giờ của hai ca-nô là:</p>
      <div class="math-block">v<sub>tiếp cận</sub> = (14 + 2.5) + (11 − 2.5) = 16.5 + 8.5 = 25 (km/h) &nbsp;⇒&nbsp; t = ${frac('50', '25')} = 2 (giờ)</div>
      <p><i>Điểm sáng bản chất:</i> Phần nước đẩy Ca-nô A (<code>+2.5</code>) và phần nước cản Ca-nô B (<code>−2.5</code>) bù trừ khít cho nhau, nên tổng vận tốc tiếp cận luôn bằng tổng hai vận tốc riêng <code>14 + 11 = 25 km/h</code> dù nước chảy nhanh hay chậm!</p>
      <p><b>Bước 3 (Tính tổng quãng đường so với bờ của chim hải âu):</b> Chú chim hải âu xuất phát cùng lúc với hai ca-nô và bay qua lại liên tục không nghỉ cho tới đúng lúc hai mũi ca-nô chạm nhau, tức thời gian bay của hải âu là <code>t = 2</code> giờ. Đề bài cho biết tốc độ bay của hải âu <b>so với bờ sông</b> luôn không đổi bằng <code>28 km/h</code>, nên tổng quãng đường (so với bờ) hải âu đã bay là: <code>28 × 2 = 56</code> (km).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra vị trí trên bờ sông sau <code>2</code> giờ: Ca-nô A xuôi dòng đi được <code>16.5 × 2 = 33 km</code>; Ca-nô B ngược dòng đi được <code>8.5 × 2 = 17 km</code>; tổng hai đoạn đường đúng bằng <code>33 + 17 = 50 km</code> chiều dài khúc sông ✓. Trong suốt <code>2</code> giờ đó hải âu bay ở tốc độ <code>28 km/h</code> được đúng <b>56</b> km.</p>
    `
  });

  upgradeExam('104-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi hai vật chuyển động <b>cùng chiều</b> (tàu chạy <code>25 m/s</code> đuổi theo người chạy bộ <code>5 m/s</code>), trong mỗi <code>1</code> giây tàu tiến tới <code>25 m</code> nhưng người phía trước cũng kịp chạy lên thêm <code>5 m</code>, nên mỗi giây đoàn tàu chỉ rút ngắn khoảng cách (vượt qua người đó) được <code>25 − 5 = 20 m</code> — con số này gọi là <i>hiệu vận tốc</i>!</li>
        <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn nhầm lẫn ở hai điểm: hoặc lấy <code>25 + 5 = 30 m/s</code> (nhầm với đi ngược chiều), hoặc quên mất đoàn tàu không phải là một chấm nhỏ mà có thân tàu dài tới <code>180 m</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Kể từ lúc <i>mũi đầu tàu</i> chạm ngang người chạy bộ cho đến lúc <i>toa cuối cùng</i> vượt qua hẳn người đó, nếu ngồi trên vai người chạy bộ nhìn sang thì toàn bộ thân tàu dài <code>180 m</code> phải trôi hết qua trước mặt với tốc độ vượt <code>25 − 5 = 20 m/s</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Theo dõi vị trí thực tế trên mặt đất của người chạy bộ và mũi đầu tàu):</b> Gọi <code>t</code> (giây) là khoảng thời gian cần tìm, tính từ lúc <code>0</code> giây (khi mũi đầu tàu vừa chạm ngang vận động viên) cho đến lúc toa cuối cùng vừa vượt qua hẳn vận động viên đó:</p>
      <ul>
        <li>Trong <code>t</code> giây này, vận động viên chạy bộ với vận tốc <code>5 m/s</code> đã tiến thêm về phía trước được một đoạn đường là: <code>5 × t</code> (mét).</li>
        <li>Để <b>toa cuối cùng</b> của đoàn tàu (nằm cách mũi đầu tàu <code>180 m</code> về phía sau) chạm ngang vị trí mới của vận động viên, thì <b>mũi đầu tàu</b> phải vượt lên phía trước vận động viên đúng <code>180 m</code> — nghĩa là mũi đầu tàu đã phải chạy một quãng đường dài bằng <i>(quãng đường người chạy thêm) + (chiều dài đoàn tàu)</i> = <code>5 × t + 180</code> (mét).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập phương trình quãng đường của mũi tàu và quy về hiệu vận tốc):</b> Mặt khác, mũi tàu chạy với vận tốc <code>25 m/s</code> trong <code>t</code> giây đi được quãng đường <code>25 × t</code> (mét). Cho hai biểu thức bằng nhau:</p>
      <div class="math-block">25 × t = 5 × t + 180 &nbsp;⇔&nbsp; (25 − 5) × t = 180 &nbsp;⇔&nbsp; t = ${frac('180', '25 − 5')}</div>
      <p><b>Bước 3 (Thực hiện phép trừ và phép chia tuần tự):</b></p>
      <ul>
        <li>Tính hiệu hai vận tốc khi đi cùng chiều: <code>25 − 5 = 20</code> (m/s).</li>
        <li>Chia chiều dài đoàn tàu cho hiệu vận tốc: <code>t = 180 ÷ 20 = 9</code> (giây).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đặt mốc <code>0 m</code> tại vị trí đuôi tàu lúc bắt đầu (khi đó mũi tàu và vận động viên cùng đứng ở mốc <code>180 m</code> phía trước). Sau <code>9</code> giây: vận động viên chạy tới mốc <code>180 + 5 × 9 = 180 + 45 = 225 m</code>; còn đuôi tàu xuất phát từ mốc <code>0 m</code> chạy với vận tốc <code>25 m/s</code> cũng vừa tới đúng mốc <code>0 + 25 × 9 = 225 m</code> (vừa khít vượt qua người chạy bộ!). Vậy khoảng thời gian cần tìm là <b>9</b> giây.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phương pháp "Đổi hệ quy chiếu" — Tưởng tượng người chạy bộ đứng yên):</b> Trong Vật lý và Toán chuyển động Lớp 6, khi hai vật cùng tiến về một hướng trên hai đường song song, nếu cả thế giới (gồm cả đoàn tàu lẫn người chạy bộ) cùng bị kéo lùi về phía sau với tốc độ <code>5 m/s</code> thì khoảng cách giữa tàu và người ở mọi thời điểm vẫn giữ nguyên không đổi!</p>
      <ul>
        <li>Khi trừ bớt <code>5 m/s</code>, vận động viên chạy bộ có vận tốc mới là <code>5 − 5 = 0 m/s</code> — trở thành một <b>cột mốc đứng yên</b> bên vệ đường!</li>
        <li>Đoàn tàu dài <code>180 m</code> lúc này chạy qua cột mốc đứng yên đó với vận tốc tương đối là <code>25 − 5 = 20 m/s</code>.</li>
      </ul>
      <div class="math-block">v<sub>tương đối</sub> = 25 − 5 = 20 (m/s) &nbsp;⇒&nbsp; t = ${frac('Chiều dài thân tàu', 'v<sub>tương đối</sub>')} = ${frac('180', '20')} = <b>9</b> (giây)</div>
      <p>Để đoàn tàu dài <code>180 m</code> đi qua hết một cột mốc đứng yên (từ lúc mũi tàu chạm cột mốc đến lúc đuôi tàu rời cột mốc), mũi tàu phải đi đúng <code>180 m</code>, mất thời gian <code>180 ÷ 20 =</code> <b>9</b> giây!</p>
    `
  });

  upgradeExam('104-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Chiếc thang cuốn đang chạy đi lên giống hệt dòng nước đẩy ca-nô xuôi dòng! Nếu khi thang đứng yên có tất cả <code>N</code> bậc lộ ra từ chân thang lên đỉnh thang, thì khi An bước đi cùng chiều thang đang chạy lên, tổng số bậc <code>N</code> luôn bằng <b>(Số bậc tự chân An bước) + (Số bậc máy thang cuốn tự trồi lên đẩy giúp An)</b>.</li>
        <li><b>Câu hỏi mở đường:</b> Ở lần 1 An tự bước <code>2 × 12 = 24</code> bậc đã tới đỉnh, còn lần 2 An chỉ tự bước có <code>1 × 18 = 18</code> bậc cũng tới đỉnh! Nếu không tính phần bậc do thang cuốn tự chạy thì sẽ không hiểu nổi vì sao bước ít hơn <code>6</code> bậc mà vẫn lên hết chiếc thang đó!</li>
        <li><b>Chìa khóa mở bài toán:</b> Lần 2 An tự bước ít hơn lần 1 là <code>24 − 18 = 6</code> bậc vì An đứng trên thang lâu hơn <code>18 − 12 = 6</code> giây — chính trong <code>6</code> giây thêm đó, thang cuốn đã tự chạy bù đúng <code>6</code> bậc!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính số bậc tự đôi chân An đã bước ở mỗi lần đi):</b> Gọi <code>N</code> là số bậc thang lộ ra từ chân thang đến đỉnh thang khi thang đứng yên, và gọi <code>v</code> (bậc/giây) là số bậc mà thang cuốn tự trồi lên trong mỗi <code>1</code> giây:</p>
      <ul>
        <li><b>Lần đi thứ nhất (<code>12</code> giây, nhịp bước <code>2</code> bậc/giây):</b> Số bậc tự chân An bước là <code>2 × 12 = 24</code> bậc; trong <code>12</code> giây đó thang cuốn tự đẩy giúp thêm <code>12 × v</code> bậc ⇒ Tổng số bậc thang là <code>N = 24 + 12 × v</code>.</li>
        <li><b>Lần đi thứ hai (<code>18</code> giây, nhịp bước <code>1</code> bậc/giây):</b> Số bậc tự chân An bước là <code>1 × 18 = 18</code> bậc; trong <code>18</code> giây đó thang cuốn tự đẩy giúp thêm <code>18 × v</code> bậc ⇒ Tổng số bậc thang là <code>N = 18 + 18 × v</code>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập đẳng thức cân bằng số bậc <code>N</code> giữa hai lần đi):</b> Vì chiều dài chiếc thang cuốn từ chân lên đỉnh không thay đổi nên hai biểu thức của <code>N</code> phải bằng nhau:</p>
      <div class="math-block">24 + 12 × v = 18 + 18 × v &nbsp;⇔&nbsp; 24 − 18 = 18 × v − 12 × v &nbsp;⇔&nbsp; 6 = 6 × v</div>
      <p><b>Bước 3 (Tính tuần tự tốc độ thang cuốn <code>v</code> và tổng số bậc <code>N</code>):</b></p>
      <ul>
        <li>Từ <code>6 × v = 6</code>, chia hai vế cho <code>6</code> được tốc độ chạy của thang cuốn: <code>v = 6 ÷ 6 = 1</code> (bậc/giây).</li>
        <li>Thay <code>v = 1</code> vào biểu thức Lần 1: <code>N = 24 + 12 × 1 = 24 + 12 = 36</code> (bậc).</li>
        <li>(Kiểm tra chéo với biểu thức Lần 2: <code>N = 18 + 18 × 1 = 36</code> bậc — khớp hoàn toàn!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với chiếc thang lộ ra <code>36</code> bậc và tự chạy lên <code>1</code> bậc/giây: ở Lần 1 An bước <code>2</code> bậc/giây cộng thang đẩy <code>1</code> bậc/giây thành tốc độ tổng hợp <code>3</code> bậc/giây, đi hết thang trong <code>36 ÷ 3 = 12</code> giây ✓; ở Lần 2 tốc độ tổng hợp là <code>1 + 1 = 2</code> bậc/giây, đi hết thang trong <code>36 ÷ 2 = 18</code> giây ✓. Vậy khi thang đứng yên có tất cả <b>36</b> bậc thang lộ ra.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 07 (ID 115): TỈ LỆ NGHỊCH VẬN TỐC & ĐÀN BÒ NEWTON (115-1 .. 115-4)
     ========================================================================= */

  upgradeExam('115-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hai đại lượng gọi là <i>tỉ lệ nghịch</i> khi tích của chúng luôn không đổi (như trên cùng một quãng đường <code>AB = Vận tốc × Thời gian</code>): vận tốc tăng lên bao nhiêu lần thì thời gian giảm đi bấy nhiêu lần, nên <b>tỉ số vận tốc bằng <code>2 : 3</code> thì tỉ số thời gian lật ngược thành <code>3 : 2</code></b>! Ngoài ra, một xe đến <i>sớm 30 phút</i> và một xe đến <i>muộn 30 phút</i> (như <code>7:30</code> và <code>8:30</code> ở hai bên giờ hẹn <code>8:00</code>) sẽ lệch nhau <code>30 + 30 = 60</code> phút!</li>
        <li><b>Câu hỏi mở đường:</b> Học sinh rất dễ mắc hai lỗi: lấy <code>30 − 30 = 0</code> phút (quên rằng sớm và muộn ngược chiều nhau so với giờ hẹn), hoặc quên đổi phút ra giờ khi nhân với vận tốc <code>km/h</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Có <b>Hiệu hai thời gian</b> bằng <code>30 + 30 = 60 phút = 1 giờ</code> và <b>Tỉ số hai thời gian</b> bằng <code>3 : 2</code>, ta đưa ngay về bài toán sơ đồ đoạn thẳng <i>Hiệu – Tỉ</i> cực quen thuộc của Tiểu học!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính hiệu thời gian giữa hai phương án chạy xe trên trục thời gian):</b> Lấy mốc <i>Giờ hẹn cố định</i> làm vạch chuẩn ở giữa:</p>
      <ul>
        <li>Phương án 1 (chạy <code>40 km/h</code>) tới địa điểm thi <code>B</code> <b>muộn <code>30</code> phút</b> (nằm sau giờ hẹn <code>30</code> phút).</li>
        <li>Phương án 2 (chạy <code>60 km/h</code>) tới địa điểm thi <code>B</code> <b>sớm <code>30</code> phút</b> (nằm trước giờ hẹn <code>30</code> phút).</li>
      </ul>
      <p>Do đó thời gian chạy của Phương án 1 nhiều hơn thời gian chạy của Phương án 2 là: <code>30 + 30 = 60</code> phút (bằng <code>1</code> giờ).</p>
      <p><b>Bước 2 (Lập tỉ số thời gian từ tính chất tỉ lệ nghịch trên cùng quãng đường <code>AB</code>):</b> Gọi <span class="m-inline">t<sub>1</sub></span> (giờ) là thời gian đi với vận tốc <span class="m-inline">v<sub>1</sub> = 40 km/h</span> và <span class="m-inline">t<sub>2</sub></span> (giờ) là thời gian đi với vận tốc <span class="m-inline">v<sub>2</sub> = 60 km/h</span>. Vì cả hai phương án đi cùng quãng đường <code>AB</code> nên <span class="m-inline">40 × t<sub>1</sub> = 60 × t<sub>2</sub></span>. Rút gọn tỉ số vận tốc cho <code>20</code> ta được tỉ số thời gian đảo ngược:</p>
      <div class="math-block">${frac('v<sub>1</sub>', 'v<sub>2</sub>')} = ${frac('40', '60')} = ${frac('2', '3')} &nbsp;⇒&nbsp; ${frac('t<sub>1</sub>', 't<sub>2</sub>')} = ${frac('3', '2')} &nbsp;kết hợp với&nbsp; t<sub>1</sub> − t<sub>2</sub> = 1 (giờ)</div>
      <p><b>Bước 3 (Giải bài toán Hiệu – Tỉ bằng sơ đồ đoạn thẳng và tính quãng đường <code>AB</code>):</b></p>
      <ul>
        <li>Vẽ <span class="m-inline">t<sub>1</sub></span> gồm <code>3</code> phần bằng nhau, <span class="m-inline">t<sub>2</sub></span> gồm <code>2</code> phần bằng nhau.</li>
        <li>Hiệu số phần bằng nhau là: <code>3 − 2 = 1</code> (phần), tương ứng với hiệu thời gian <code>1</code> giờ.</li>
        <li>Giá trị <code>1</code> phần là <code>1 ÷ 1 = 1</code> giờ ⇒ Thời gian đi ở Phương án 1 là <span class="m-inline">t<sub>1</sub> = 1 × 3 = 3</span> (giờ) (và Phương án 2 là <span class="m-inline">t<sub>2</sub> = 1 × 2 = 2</span> giờ).</li>
        <li>Độ dài quãng đường <code>AB</code> là: <code>40 × 3 = 120</code> (km).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với quãng đường <code>AB = 120 km</code>: xe chạy <code>40 km/h</code> hết <code>120 ÷ 40 = 3</code> giờ; xe chạy <code>60 km/h</code> hết <code>120 ÷ 60 = 2</code> giờ. Giờ hẹn chuẩn nằm chính giữa là sau <code>2 giờ 30 phút</code> (nên đi 3 giờ bị muộn 30 phút ✓, đi 2 giờ đến sớm 30 phút ✓). Kết luận quãng đường <code>AB</code> dài <b>120</b> km.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (So sánh thời gian đi riêng trên từng <code>1 km</code> đường):</b> Thay vì xét ngay cả quãng đường dài chưa biết, hãy đo xem cứ đi mỗi <b><code>1 km</code></b> thì phương án chạy nhanh tiết kiệm được bao nhiêu phần của một giờ so với phương án chạy chậm:</p>
      <ul>
        <li>Chạy ở vận tốc <code>40 km/h</code> thì đi <code>1 km</code> mất <span class="m-inline">1 ÷ 40 = ${frac('1', '40')}</span> (giờ).</li>
        <li>Chạy ở vận tốc <code>60 km/h</code> thì đi <code>1 km</code> chỉ mất <span class="m-inline">1 ÷ 60 = ${frac('1', '60')}</span> (giờ).</li>
      </ul>
      <p>Quy đồng mẫu số chung <code>BCNN(40, 60) = 120</code>, thời gian tiết kiệm được trên mỗi <code>1 km</code> là:</p>
      <div class="math-block">Tiết kiệm mỗi 1 km = ${frac('1', '40')} − ${frac('1', '60')} = ${frac('3 − 2', '120')} = ${frac('1', '120')} (giờ)</div>
      <p><b>Bước 2 (Từ tổng thời gian tiết kiệm suy ra tổng số ki-lô-mét):</b> Trên toàn bộ quãng đường <code>AB</code>, xe chạy nhanh (đến sớm 30 phút) tiết kiệm được so với xe chạy chậm (đến muộn 30 phút) tổng cộng là <code>30 + 30 = 60</code> phút (bằng <code>1</code> giờ). Cứ <code>1 km</code> tiết kiệm được <span class="m-inline">${frac('1', '120')}</span> giờ, vậy để tích lũy đủ <code>1</code> giờ tiết kiệm thì số ki-lô-mét của quãng đường <code>AB</code> phải là: <span class="m-inline">1 ÷ ${frac('1', '120')} = 1 × 120 =</span> <b>120</b> km!</p>
    `
  });

  upgradeExam('115-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Đề bài không cho khối lượng cỏ tính bằng ki-lô-gam, nên ta tự chọn một đơn vị đo cực kỳ dễ hiểu là <b><code>1 suất cỏ</code> = lượng cỏ mà <code>1</code> con bò ăn trong <code>1</code> ngày</b>. Khi đó <code>10</code> con bò ăn trong <code>5</code> ngày sẽ tiêu thụ đúng <code>10 × 5 = 50</code> suất cỏ!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu nhầm đây là bài tỉ lệ nghịch thông thường (tưởng lượng cỏ cố định không mọc thêm) thì bạn sẽ gặp nghịch lý ngay: đợt một <code>27</code> bò ăn <code>6</code> ngày hết <code>27 × 6 = 162</code> suất, mà đợt hai <code>23</code> bò ăn <code>9</code> ngày lại hết tới <code>23 × 9 = 207</code> suất (nhiều hơn hẳn <code>45</code> suất)!</li>
        <li><b>Chìa khóa mở bài toán:</b> Phần chênh lệch <code>207 − 162 = 45</code> suất cỏ chính là <b>lượng cỏ mới mọc thêm</b> trong khoảng thời gian kéo dài hơn <code>9 − 6 = 3</code> ngày! Tìm được mỗi ngày cỏ mọc mấy suất, ta cử riêng một nhóm bò chuyên ăn cỏ mới mọc là xong!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Quy đổi tổng lượng cỏ đã ăn ở hai đợt ra đơn vị "suất cỏ"):</b> Quy ước lượng cỏ <code>1</code> con bò ăn trong <code>1</code> ngày là <code>1 suất cỏ</code>. Ở mỗi đợt khi đàn bò ăn sạch đồng cỏ, tổng số suất cỏ chúng đã ăn luôn gồm <i>(Lượng cỏ sẵn có ban đầu) + (Lượng cỏ mới mọc thêm trong suốt các ngày ăn)</i>:</p>
      <ul>
        <li><b>Đợt 1 (<code>27</code> con bò ăn trong <code>6</code> ngày):</b> Tổng lượng cỏ tiêu thụ là <code>27 × 6 = 162</code> (suất cỏ) = Cỏ ban đầu + Cỏ mọc trong <code>6</code> ngày.</li>
        <li><b>Đợt 2 (<code>23</code> con bò ăn trong <code>9</code> ngày):</b> Tổng lượng cỏ tiêu thụ là <code>23 × 9 = 207</code> (suất cỏ) = Cỏ ban đầu + Cỏ mọc trong <code>9</code> ngày.</li>
      </ul>
      <p><b>Bước 2 (Tính tốc độ cỏ mọc mỗi ngày và lượng cỏ có sẵn ban đầu):</b> Lấy tổng lượng cỏ Đợt 2 trừ đi Đợt 1, phần "Cỏ ban đầu" giống hệt nhau tự triệt tiêu, chỉ còn lại lượng cỏ mọc thêm trong <code>9 − 6 = 3</code> ngày:</p>
      <div class="math-block">Cỏ mọc 1 ngày = ${frac('207 − 162', '9 − 6')} = ${frac('45', '3')} = 15 (suất/ngày) &nbsp;⇒&nbsp; Cỏ ban đầu = 162 − 6 × 15 = 72 (suất)</div>
      <p><i>Kiểm tra chéo bằng Đợt 2:</i> <code>207 − 9 × 15 = 207 − 135 = 72</code> suất cỏ ban đầu (khớp 100%!).</p>
      <p><b>Bước 3 (Chia đàn <code>21</code> con bò thành hai đội để tính số ngày ăn hết đồng cỏ):</b></p>
      <ul>
        <li><b>Đội 1 ("gác cỏ mới mọc"):</b> Vì mỗi ngày cánh đồng mọc thêm <code>15</code> suất cỏ mới, ta tách riêng <code>15</code> con bò chỉ chuyên ăn sạch phần cỏ mới mọc của từng ngày (<code>15</code> con ăn vừa hết <code>15</code> suất/ngày).</li>
        <li><b>Đội 2 ("ăn cỏ gốc ban đầu"):</b> Số bò còn lại trong đàn là <code>21 − 15 = 6</code> (con bò). Mỗi ngày <code>6</code> con bò này ăn vơi đi <code>6</code> suất trong kho cỏ gốc <code>72</code> suất ban đầu.</li>
        <li>Số ngày để ăn hết sạch toàn bộ cánh đồng là: <code>72 ÷ 6 = 12</code> (ngày).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Trong <code>12</code> ngày, tổng lượng cỏ trên cánh đồng (gồm <code>72</code> suất gốc cộng cỏ mọc <code>12 × 15 = 180</code> suất) là <code>72 + 180 = 252</code> suất; trong khi đó <code>21</code> con bò ăn trong <code>12</code> ngày tiêu thụ <code>21 × 12 = 252</code> suất (vừa hết sạch không thừa không thiếu!). Kết luận <code>21</code> con bò sẽ ăn hết sạch cỏ sau <b>12</b> ngày.</p>
    `
  });

  upgradeExam('115-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi hai người cùng đi với vận tốc không đổi, nếu <b>tổng quãng đường của cả hai người cộng lại</b> tăng gấp <code>3</code> lần thì <b>thời gian đã đi</b> cũng gấp <code>3</code> lần — và trong khoảng thời gian gấp <code>3</code> lần đó, quãng đường riêng một mình An đi được cũng bắt buộc gấp đúng <code>3</code> lần!</li>
        <li><b>Câu hỏi mở đường:</b> Đề bài không cho vận tốc của An, không cho vận tốc của Bình, cũng chẳng cho thời gian đi! Nếu đặt nhiều chữ cái ẩn vận tốc và thời gian thì học sinh Lớp 6 sẽ bị mắc kẹt trong các phương trình nhiều ẩn phức tạp.</li>
        <li><b>Chìa khóa mở bài toán:</b> Đếm tổng số lần đoạn đường <code>AB</code> mà cả hai người gộp lại đã phủ kín: tới <b>Lần gặp 1</b> cả hai đi chụm lại được đúng <b><code>1</code> lần <code>AB</code></b>; tới <b>Lần gặp 2</b> (mỗi người đi hết <code>AB</code> rồi quay lại gặp nhau) cả hai đã phủ kín đúng <b><code>3</code> lần <code>AB</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ vệt đường để so sánh tổng quãng đường của cả hai người ở hai lần gặp):</b></p>
      <ul>
        <li><b>Từ lúc xuất phát tới Lần gặp thứ nhất:</b> An đi từ <code>A</code>, Bình đi từ <code>B</code> tiến vào gặp nhau ở giữa đường, nên hai đoạn đường của An và Bình ghép nối tiếp vừa khít thành <b><code>1</code> lần quãng đường <code>AB</code></b>. Trong giai đoạn này, điểm gặp cách <code>A</code> là <code>40 km</code> nên riêng An đã đi được <code>40 km</code>.</li>
        <li><b>Từ lúc xuất phát tới Lần gặp thứ hai:</b> An đã đạp trọn từ <code>A</code> đến chạm <code>B</code> (<code>1</code> lần <code>AB</code>), Bình cũng đã đạp trọn từ <code>B</code> đến chạm <code>A</code> (thêm <code>1</code> lần <code>AB</code> nữa là <code>2</code> lần <code>AB</code>); sau đó hai người từ hai đầu <code>B</code> và <code>A</code> quay đầu đạp ngược chiều tiến vào gặp nhau lần hai (thêm <code>1</code> lần <code>AB</code> nữa!). Vậy tính từ đầu tới Lần gặp 2, tổng quãng đường của cả hai người gộp lại bằng đúng <code>1 + 1 + 1 =</code> <b><code>3</code> lần quãng đường <code>AB</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Suy ra tổng quãng đường riêng của An và lập công thức tính <code>AB</code>):</b> Vì vận tốc mỗi người giữ nguyên không đổi, tổng quãng đường chung gấp <code>3</code> lần kéo theo thời gian từ lúc xuất phát tới Lần gặp 2 gấp đúng <code>3</code> lần thời gian tới Lần gặp 1. Do đó riêng mình An cũng đi được quãng đường gấp <code>3</code> lần lần đầu:</p>
      <div class="math-block">S<sub>An (tới lần 2)</sub> = 3 × 40 = 120 (km) &nbsp;mà&nbsp; S<sub>An (tới lần 2)</sub> = AB + 18 &nbsp;⇒&nbsp; AB + 18 = 120</div>
      <p><b>Bước 3 (Giải thích biểu thức <code>AB + 18</code> và tính độ dài <code>AB</code>):</b> Tới Lần gặp 2 tại điểm cách <code>B</code> là <code>18 km</code>, hành trình của An gồm hai đoạn nối tiếp: đi hết từ <code>A</code> tới chạm đích <code>B</code> (dài <code>AB</code> km) rồi quay đầu từ <code>B</code> đạp ngược lại một đoạn <code>18 km</code>. Từ <code>AB + 18 = 120</code>, thực hiện phép trừ được <code>AB = 120 − 18 = 102</code> (km).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc cho cả Bình &amp; Kết luận):</b> Với <code>AB = 102 km</code>: tới Lần gặp 1 An đi <code>40 km</code> nên Bình đi <code>102 − 40 = 62 km</code>. Tới Lần gặp 2 (thời gian gấp 3), Bình đi được <code>3 × 62 = 186 km</code>, tức đi từ <code>B</code> tới <code>A</code> (<code>102 km</code>) rồi quay đầu từ <code>A</code> về phía <code>B</code> được <code>186 − 102 = 84 km</code>; vị trí này cách <code>B</code> đúng <code>102 − 84 = 18 km</code> (khớp 100% vị trí gặp An!). Kết luận quãng đường <code>AB</code> dài <b>102</b> km.</p>
    `
  });

  upgradeExam('115-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong bài toán vòi nước (hay công việc chung), ta không bao giờ cộng trực tiếp số giờ, mà phải quy về <i>lượng nước chảy được trong <code>1</code> giờ</i>! Ví dụ hai vòi cùng chảy sau <code>12</code> giờ đầy bể, nghĩa là cứ mỗi <code>1</code> giờ hai vòi đó chảy được <span class="m-inline">${frac('1', '12')}</span> bể nước.</li>
        <li><b>Câu hỏi mở đường:</b> Nếu cộng nhầm số giờ <code>12 + 15 + 20 = 47</code> giờ (hoặc chia đôi thành <code>23.5</code> giờ) thì vô lý ngay lập tức: mở riêng Vòi 1 và Vòi 2 đã chỉ mất <code>12</code> giờ, mở thêm cả Vòi 3 phụ giúp thì bể phải đầy <b>nhanh hơn <code>12</code> giờ</b> chứ sao lại lâu hơn được!</li>
        <li><b>Chìa khóa mở bài toán:</b> Khi cộng lượng nước chảy trong <code>1</code> giờ của cả ba cặp <code>(Vòi 1 + Vòi 2) + (Vòi 2 + Vòi 3) + (Vòi 1 + Vòi 3)</code>, mỗi vòi đều xuất hiện đúng <b><code>2</code> lần</b> — chỉ cần cộng ba phân số rồi chia cho <code>2</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đổi thời gian chảy đầy bể sang phần bể chảy được trong <code>1</code> giờ):</b> Coi dung tích toàn bộ bể nước khi đầy là <code>1</code> đơn vị bể. Gọi <code>x, y, z</code> (phần bể/giờ) lần lượt là lượng nước Vòi 1, Vòi 2, Vòi 3 chảy riêng trong <code>1</code> giờ:</p>
      <ul>
        <li>Mở Vòi 1 và Vòi 2 đầy bể sau <code>12</code> giờ ⇒ trong <code>1</code> giờ hai vòi chảy được: <span class="m-inline">x + y = ${frac('1', '12')}</span> (bể).</li>
        <li>Mở Vòi 2 và Vòi 3 đầy bể sau <code>15</code> giờ ⇒ trong <code>1</code> giờ hai vòi chảy được: <span class="m-inline">y + z = ${frac('1', '15')}</span> (bể).</li>
        <li>Mở Vòi 1 và Vòi 3 đầy bể sau <code>20</code> giờ ⇒ trong <code>1</code> giờ hai vòi chảy được: <span class="m-inline">z + x = ${frac('1', '20')}</span> (bể).</li>
      </ul>
      <p><b>Bước 2 (Cộng đối xứng cả ba đẳng thức và quy đồng mẫu số chung <code>60</code>):</b> Khi cộng vế trái của ba đẳng thức, mỗi chữ <code>x, y, z</code> đều góp mặt đúng <code>2</code> lần; ở vế phải ta chọn mẫu số chung nhỏ nhất là <code>BCNN(12, 15, 20) = 60</code> (với các thừa số phụ <code>60 ÷ 12 = 5</code>, <code>60 ÷ 15 = 4</code>, <code>60 ÷ 20 = 3</code>):</p>
      <div class="math-block">2 × (x + y + z) = ${frac('1', '12')} + ${frac('1', '15')} + ${frac('1', '20')} = ${frac('5 + 4 + 3', '60')} = ${frac('12', '60')} = ${frac('1', '5')} (bể/giờ)</div>
      <p><b>Bước 3 (Chia đôi tìm lưu lượng cả 3 vòi và tính thời gian làm đầy bể):</b></p>
      <ul>
        <li>Chia cả hai vế cho <code>2</code>: lượng nước cả 3 vòi cùng mở chảy được trong <code>1</code> giờ là <span class="m-inline">x + y + z = ${frac('1', '5')} ÷ 2 = ${frac('1', '10')}</span> (bể/giờ).</li>
        <li>Kiểm tra lưu lượng riêng từng vòi đều dương (đảm bảo cả 3 vòi đều là vòi chảy vào hợp lệ): <span class="m-inline">z = ${frac('1', '10')} − ${frac('1', '12')} = ${frac('1', '60')} &gt; 0</span>; <span class="m-inline">x = ${frac('1', '10')} − ${frac('1', '15')} = ${frac('1', '30')} &gt; 0</span>; <span class="m-inline">y = ${frac('1', '10')} − ${frac('1', '20')} = ${frac('1', '20')} &gt; 0</span>.</li>
        <li>Mỗi giờ cả 3 vòi chảy được <span class="m-inline">${frac('1', '10')}</span> bể, vậy thời gian để chảy đầy <code>1</code> bể là: <span class="m-inline">1 ÷ ${frac('1', '10')} = 10</span> (giờ).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Giả sử bể chứa <code>60</code> lít nước: theo kết quả trên, Vòi 1 chảy <code>2</code> lít/giờ, Vòi 2 chảy <code>3</code> lít/giờ, Vòi 3 chảy <code>1</code> lít/giờ. Thử lại: Vòi 1+2 chảy <code>5</code> lít/giờ đầy trong <code>60 ÷ 5 = 12</code> giờ ✓; Vòi 2+3 chảy <code>4</code> lít/giờ đầy trong <code>15</code> giờ ✓; Vòi 1+3 chảy <code>3</code> lít/giờ đầy trong <code>20</code> giờ ✓; cả 3 vòi chảy <code>2 + 3 + 1 = 6</code> lít/giờ đầy trong <code>60 ÷ 6 =</code> <b>10</b> giờ!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 08 (ID 106): HÌNH HỌC ĐẲNG TÍCH - SHEARING (106-1 .. 106-4)
     ========================================================================= */

  upgradeExam('106-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Diện tích tam giác tính bằng công thức <code>(Đáy × Chiều cao) ÷ 2</code>. Nếu ta giữ yên cạnh đáy trên một đường thẳng, còn đỉnh đối diện <b>trượt dọc theo một đường thẳng song song với cạnh đáy</b>, thì khoảng cách vuông góc (chiều cao) giữa hai đường song song luôn không đổi — nhờ vậy diện tích tam giác giữ nguyên không đổi (gọi là <i>biến đổi đẳng tích</i>)!</li>
        <li><b>Câu hỏi mở đường:</b> Đề bài không hề cho độ dài cạnh <code>x</code> của hình vuông bên phải! Nếu không biết <code>x</code> mà cố tính riêng độ dài ba cạnh xiên của tam giác <code>ACF</code> thì hoàn toàn bế tắc.</li>
        <li><b>Chìa khóa mở bài toán:</b> Việc đề không cho <code>x</code> báo hiệu diện tích <code>△ACF</code> không phụ thuộc vào <code>x</code>! Kẻ đường chéo <code>AC</code> của hình vuông trái và đường chéo <code>BF</code> của hình vuông phải: cả hai cùng tạo góc <code>45°</code> với đường đáy nên <b><code>BF</code> song song với <code>AC</code></b>, cho phép trượt đỉnh <code>F</code> thẳng về <code>B</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử với 2 giá trị cụ thể của <code>x</code> để tự mắt thấy diện tích không đổi):</b> Hai hình vuông <code>ABCD</code> (cạnh <code>8 cm</code>) và <code>BEFG</code> (cạnh <code>x cm</code>) đặt sát nhau trên đường thẳng đáy <code>A–B–E</code>. Thử ghép diện tích tứ giác <code>ACFE</code> (gồm nửa hình vuông trái <code>△ABC = (8×8)÷2 = 32 cm<sup>2</sup></code> cộng hình thang vuông <code>BCFE</code>) rồi trừ đi tam giác vuông góc dưới <code>△AFE</code>:</p>
      <ul>
        <li>Nếu <code>x = 8 cm</code>: <span class="m-inline">S(ACFE) = 32 + ${frac('(8 + 8) × 8', '2')} = 32 + 64 = 96 cm<sup>2</sup></span>; trừ <span class="m-inline">S(△AFE) = ${frac('16 × 8', '2')} = 64 cm<sup>2</sup></span>, còn <code>96 − 64 = 32 cm<sup>2</sup></code>.</li>
        <li>Nếu <code>x = 4 cm</code>: <span class="m-inline">S(ACFE) = 32 + ${frac('(8 + 4) × 4', '2')} = 32 + 24 = 56 cm<sup>2</sup></span>; trừ <span class="m-inline">S(△AFE) = ${frac('12 × 4', '2')} = 24 cm<sup>2</sup></span>, vẫn còn đúng <code>56 − 24 = 32 cm<sup>2</sup></code>!</li>
      </ul>
      <p><b>Bước 2 (Chứng minh hai đường chéo <code>AC</code> và <code>BF</code> song song với nhau):</b> Trong hình vuông trái <code>ABCD</code>, đường chéo <code>AC</code> chia đôi góc vuông <code>90°</code> nên tạo với tia đáy <code>ABE</code> một góc nghiêng <code>∠CAB = 45°</code>. Trong hình vuông phải <code>BEFG</code>, đường chéo cùng chiều <code>BF</code> cũng chia đôi góc vuông nên tạo với tia đáy <code>ABE</code> góc đồng vị <code>∠FBE = 45°</code>. Hai đường thẳng cùng nghiêng góc <code>45°</code> về một phía so với đường đáy nên song song với nhau:</p>
      <div class="math-block">∠CAB = ∠FBE = 45° &nbsp;⇒&nbsp; BF ∥ AC &nbsp;⇒&nbsp; S(△ACF) = S(△ACB) = ${frac('8 × 8', '2')} = 32 cm<sup>2</sup></div>
      <p><b>Bước 3 (Áp dụng trượt đỉnh song song để tính diện tích <code>△ACF</code>):</b></p>
      <ul>
        <li>Hai tam giác <code>△ACF</code> và <code>△ACB</code> có chung cạnh đáy <code>AC</code>.</li>
        <li>Vì hai đỉnh <code>F</code> và <code>B</code> cùng nằm trên đường thẳng <code>BF</code> song song với <code>AC</code>, khoảng cách vuông góc (chiều cao) từ <code>F</code> hạ xuống <code>AC</code> bằng đúng khoảng cách từ <code>B</code> hạ xuống <code>AC</code>.</li>
        <li>Do chung đáy và bằng chiều cao nên <code>S(△ACF) = S(△ACB)</code>. Mà <code>△ACB</code> là tam giác vuông tại <code>B</code> (một nửa hình vuông <code>ABCD</code> cạnh <code>8 cm</code>), có diện tích là <code>(8 × 8) ÷ 2 = 64 ÷ 2 = 32</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cho cạnh hình vuông phải co nhỏ dần về <code>x = 0</code>, điểm <code>F</code> lùi dọc theo tia <code>BF</code> về trùng khít điểm <code>B</code>, tam giác <code>△ACF</code> trở thành <code>△ACB</code> diện tích <code>32 cm<sup>2</sup></code> (khớp 100% với cả <code>x = 4</code> và <code>x = 8</code> ở Bước 1!). Vậy diện tích tam giác <code>ACF</code> luôn bằng <b>32</b> cm².</p>
    `
  });

  upgradeExam('106-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong phép trừ hai số, nếu ta <i>cùng cộng thêm một số thứ ba</i> vào cả số bị trừ lẫn số trừ thì hiệu của chúng không bao giờ thay đổi: <code>(a + c) − (b + c) = a − b</code> (giống như anh hơn em <code>4</code> tuổi thì <code>10</code> năm sau mỗi người thêm <code>10</code> tuổi, anh vẫn hơn em đúng <code>4</code> tuổi!).</li>
        <li><b>Câu hỏi mở đường:</b> Đề bài không nói hai tấm bìa chồng lên nhau nhiều hay ít! Nếu cố tìm riêng xem <span class="m-inline">S<sub>1</sub></span> bằng bao nhiêu xăng-ti-mét vuông và <span class="m-inline">S<sub>2</sub></span> bằng bao nhiêu xăng-ti-mét vuông thì hoàn toàn không thể tính ra một số cố định được.</li>
        <li><b>Chìa khóa mở bài toán:</b> Phần diện tích hai tấm bìa đè chồng lên nhau (gọi là <span class="m-inline">S<sub>chung</sub></span>) vừa là mảnh bị khuyết của hình chữ nhật, vừa là mảnh bị khuyết của hình tam giác! Khi lấy hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub></span>, phần chung này tự khử sạch!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử kiểm tra ở 2 vị trí đặt cực đoan để thấy hiệu số luôn cố định):</b></p>
      <ul>
        <li>Nếu đặt hai tấm bìa nằm tách rời cạnh nhau (phần chồng bằng <code>0 cm<sup>2</sup></code>): toàn bộ hình chữ nhật không bị che nên <span class="m-inline">S<sub>1</sub> = 60 cm<sup>2</sup></span>, toàn bộ tam giác nằm ngoài nên <span class="m-inline">S<sub>2</sub> = 38 cm<sup>2</sup></span> ⇒ Hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = 60 − 38 = 22 cm<sup>2</sup></span>.</li>
        <li>Nếu đặt tấm bìa tam giác nằm gọn hẳn vào trong lòng hình chữ nhật (phần chồng bằng <code>38 cm<sup>2</sup></code>): phần chữ nhật không bị che còn <span class="m-inline">S<sub>1</sub> = 60 − 38 = 22 cm<sup>2</sup></span>, phần tam giác nằm ngoài là <span class="m-inline">S<sub>2</sub> = 0 cm<sup>2</sup></span> ⇒ Hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = 22 − 0 = 22 cm<sup>2</sup></span>!</li>
      </ul>
      <p><b>Bước 2 (Đặt tên miền chồng lấn và thiết lập công thức tổng quát):</b> Ở vị trí chồng lấn bất kỳ, gọi <span class="m-inline">S<sub>chung</sub></span> (<code>cm<sup>2</sup></code>) là diện tích phần hai tấm bìa đè lên nhau. Nhìn từng tấm bìa nguyên vẹn ban đầu:</p>
      <ul>
        <li>Tấm bìa hình chữ nhật (<code>60 cm<sup>2</sup></code>) được ghép khít từ phần không bị che <span class="m-inline">S<sub>1</sub></span> và phần bị đè <span class="m-inline">S<sub>chung</sub></span> ⇒ <span class="m-inline">S<sub>1</sub> + S<sub>chung</sub> = 60</span>.</li>
        <li>Tấm bìa hình tam giác (<code>38 cm<sup>2</sup></code>) được ghép khít từ phần nằm ngoài chữ nhật <span class="m-inline">S<sub>2</sub></span> và phần đè lên chữ nhật <span class="m-inline">S<sub>chung</sub></span> ⇒ <span class="m-inline">S<sub>2</sub> + S<sub>chung</sub> = 38</span>.</li>
      </ul>
      <div class="math-block">S<sub>1</sub> − S<sub>2</sub> = (S<sub>1</sub> + S<sub>chung</sub>) − (S<sub>2</sub> + S<sub>chung</sub>) = 60 − 38 = 22 cm<sup>2</sup></div>
      <p><b>Bước 3 (Thực hiện phép trừ từng vế rõ ràng):</b> Từ hai đẳng thức trên, ta rút ra <span class="m-inline">S<sub>1</sub> = 60 − S<sub>chung</sub></span> và <span class="m-inline">S<sub>2</sub> = 38 − S<sub>chung</sub></span>. Khi lấy <span class="m-inline">S<sub>1</sub></span> trừ đi <span class="m-inline">S<sub>2</sub></span>, phần <span class="m-inline">S<sub>chung</sub></span> bị trừ ở vế đầu được cộng trả lại ở vế sau (<code>− S<sub>chung</sub> + S<sub>chung</sub> = 0</code>), chỉ còn lại phép trừ <code>60 − 38 = 22</code> (<code>cm<sup>2</sup></code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Giả sử hai tấm bìa chồng lên nhau một mảnh <code>15 cm<sup>2</sup></code>: khi đó phần chữ nhật lộ ra là <span class="m-inline">S<sub>1</sub> = 60 − 15 = 45 cm<sup>2</sup></span>, phần tam giác nằm ngoài là <span class="m-inline">S<sub>2</sub> = 38 − 15 = 23 cm<sup>2</sup></span>, lấy hiệu <code>45 − 23 = 22 cm<sup>2</sup></code> (khớp tuyệt đối 100%). Vậy hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub></span> bằng <b>22</b> cm².</p>
    `
  });

  upgradeExam('106-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong một hình chữ nhật <code>ABCD</code>, hai cạnh đối diện <code>CD</code> và <code>AB</code> luôn song song và cách đều nhau một khoảng vuông góc đúng bằng chiều rộng <code>BC = 10 cm</code>. Do đó bất kỳ tam giác nào có cạnh đáy nằm trên <code>AB</code> và đỉnh thứ ba chấm ở đâu đó trên cạnh <code>CD</code> cũng đều có <b>cùng chiều cao bằng <code>10 cm</code></b>!</li>
        <li><b>Câu hỏi mở đường:</b> Đề bài không hề cho độ dài riêng từng đoạn đáy <code>AM</code>, <code>MN</code>, <code>NB</code> và cũng không cho vị trí cụ thể của <code>P, Q, R</code> trên cạnh trên! Nếu muốn tính ra con số diện tích riêng của từng tam giác một rồi mới cộng thì chắc chắn bế tắc.</li>
        <li><b>Chìa khóa mở bài toán:</b> Viết tổng diện tích 3 tam giác có chung chiều cao <code>10 cm</code> rồi dùng tính chất đặt thừa số chung: <code>AM × 5 + MN × 5 + NB × 5 = (AM + MN + NB) × 5</code>, trong đó tổng 3 đoạn đáy ghép lại chính bằng cạnh <code>AB = 18 cm</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xác định chiều cao chung của cả 3 tam giác được tô màu):</b> Trong hình chữ nhật <code>ABCD</code>, cạnh trên <code>CD</code> song song với cạnh đáy <code>AB</code> và khoảng cách vuông góc giữa hai đường thẳng <code>CD</code> và <code>AB</code> chính là chiều rộng <code>BC = AD = 10 cm</code>. Vì cả ba điểm <code>P, Q, R</code> đều nằm trên cạnh <code>CD</code>, nên đường cao hạ vuông góc từ <code>P</code> xuống đáy <code>AM</code>, từ <code>Q</code> xuống đáy <code>MN</code>, và từ <code>R</code> xuống đáy <code>NB</code> đều bằng nhau và bằng đúng <code>10 cm</code>.</p>
      <p><b>Bước 2 (Thiết lập biểu thức tổng diện tích 3 tam giác và đặt thừa số chung):</b> Áp dụng công thức diện tích tam giác <code>(Đáy × Chiều cao) ÷ 2</code> cho từng tam giác <code>△PAM</code>, <code>△QMN</code>, <code>△RNB</code> rồi cộng lại:</p>
      <div class="math-block">S = ${frac('AM × 10', '2')} + ${frac('MN × 10', '2')} + ${frac('NB × 10', '2')} = (AM + MN + NB) × ${frac('10', '2')}</div>
      <p><b>Bước 3 (Thay tổng độ dài ba đoạn đáy nối tiếp để tính kết quả):</b></p>
      <ul>
        <li>Theo đề bài, cạnh đáy <code>AB = 18 cm</code> được chia thành 3 đoạn thẳng nối tiếp không chồng lên nhau là <code>AM</code>, <code>MN</code> và <code>NB</code>. Do đó tổng độ dài ba đoạn này bằng trọn vẹn chiều dài cạnh <code>AB</code>: <code>AM + MN + NB = AB = 18 cm</code>.</li>
        <li>Thay <code>AM + MN + NB = 18</code> và <code>10 ÷ 2 = 5</code> vào công thức ở Bước 2: <code>S = 18 × 5 = 90</code> (<code>cm<sup>2</sup></code>) — luôn bằng đúng một nửa diện tích hình chữ nhật <code>ABCD</code> (<code>18 × 10 = 180 cm<sup>2</sup></code>)!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng một cách chia cụ thể bất kỳ, ví dụ <code>AM = 4 cm</code>, <code>MN = 6 cm</code>, <code>NB = 8 cm</code> (tổng <code>4 + 6 + 8 = 18 cm</code>): diện tích 3 tam giác lần lượt là <code>(4 × 10) ÷ 2 = 20 cm<sup>2</sup></code>, <code>(6 × 10) ÷ 2 = 30 cm<sup>2</sup></code> và <code>(8 × 10) ÷ 2 = 40 cm<sup>2</sup></code>; cộng tổng <code>20 + 30 + 40 = 90 cm<sup>2</sup></code> (khớp 100% ở mọi vị trí của <code>P, Q, R</code>!). Kết luận tổng diện tích 3 tam giác tô màu bằng <b>90</b> cm².</p>
    `
  });

  upgradeExam('106-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hai tam giác có <i>cùng chiều cao</i> thì <b>tỉ số diện tích bằng đúng tỉ số hai cạnh đáy</b> (ví dụ hai tam giác cùng cao <code>10 cm</code>, đáy này bằng <span class="m-inline">${frac('2', '5')}</span> đáy kia thì diện tích cũng bằng <span class="m-inline">${frac('2', '5')}</span> diện tích kia). Ngoài ra, để tính một tam giác nằm xiên ở giữa hình chữ nhật như <code>△DMN</code>, ta luôn lấy <b>diện tích hình chữ nhật trừ đi 3 tam giác vuông ở 3 góc</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Đề bài chỉ cho tổng diện tích hình chữ nhật <code>AB × BC = 120 cm<sup>2</sup></code> mà giấu biệt độ dài riêng của <code>AB</code> và <code>BC</code>! Làm sao tính được diện tích tam giác góc vuông thứ ba <code>△MBN</code> ở góc <code>B</code> khi chưa biết cả <code>MB</code> lẫn <code>BN</code>?</li>
        <li><b>Chìa khóa mở bài toán:</b> So sánh <code>△ADM</code> (<code>24 cm<sup>2</sup></code>) và <code>△DCN</code> (<code>30 cm<sup>2</sup></code>) với một nửa hình chữ nhật (<code>60 cm<sup>2</sup></code>) sẽ tìm ngay <code>MB</code> chiếm mấy phần <code>AB</code> và <code>BN</code> chiếm mấy phần <code>BC</code> — nhân lại sẽ ghép vừa khít tích <code>AB × BC = 120</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm tỉ số đoạn thẳng <code>MB / AB</code> và <code>BN / BC</code> qua nửa hình chữ nhật):</b> Kẻ đường chéo <code>DB</code> chia đôi hình chữ nhật <code>ABCD</code> (<code>120 cm<sup>2</sup></code>) thành hai tam giác vuông có diện tích bằng nhau: <code>S(△DAB) = S(△DCB) = 120 ÷ 2 = 60 cm<sup>2</sup></code>:</p>
      <ul>
        <li><b>Trên cạnh <code>AB</code>:</b> Hai tam giác <code>△DAM</code> (<code>24 cm<sup>2</sup></code>) và <code>△DAB</code> (<code>60 cm<sup>2</sup></code>) có chung đường cao <code>AD</code> hạ xuống đáy <code>AB</code>, nên <span class="m-inline">${frac('AM', 'AB')} = ${frac('24', '60')} = ${frac('2', '5')}</span> (chia cả tử và mẫu cho <code>12</code>). Suy ra đoạn còn lại <code>MB</code> bằng <span class="m-inline">1 − ${frac('2', '5')} = ${frac('3', '5')}</span> cạnh <code>AB</code>, tức <span class="m-inline">MB = ${frac('3', '5')} × AB</span>.</li>
        <li><b>Trên cạnh <code>BC</code>:</b> Hai tam giác <code>△DCN</code> (<code>30 cm<sup>2</sup></code>) và <code>△DCB</code> (<code>60 cm<sup>2</sup></code>) có chung đường cao <code>DC</code> hạ xuống đáy <code>BC</code>, nên <span class="m-inline">${frac('CN', 'CB')} = ${frac('30', '60')} = ${frac('1', '2')}</span>. Suy ra đoạn còn lại <code>BN</code> bằng <span class="m-inline">1 − ${frac('1', '2')} = ${frac('1', '2')}</span> cạnh <code>BC</code>, tức <span class="m-inline">BN = ${frac('1', '2')} × BC</span>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức tính diện tích tam giác vuông góc thứ ba <code>△MBN</code>):</b> Tam giác <code>△MBN</code> vuông tại đỉnh <code>B</code> có hai cạnh góc vuông là <code>MB</code> và <code>BN</code>, nên diện tích của nó là:</p>
      <div class="math-block">S(△MBN) = ${frac('1', '2')} × MB × BN = ${frac('1', '2')} × (${frac('3', '5')} × AB) × (${frac('1', '2')} × BC) = ${frac('3', '20')} × (AB × BC)</div>
      <p><i>Giải thích hệ số <span class="m-inline">${frac('3', '20')}</span>:</i> Nhân ba phân số <span class="m-inline">${frac('1', '2')} × ${frac('3', '5')} × ${frac('1', '2')}</span> có tử số <code>1 × 3 × 1 = 3</code> và mẫu số <code>2 × 5 × 2 = 20</code>.</p>
      <p><b>Bước 3 (Thay <code>AB × BC = 120 cm<sup>2</sup></code> và trừ 3 góc để ra <code>S(△DMN)</code>):</b></p>
      <ul>
        <li>Tính diện tích góc thứ ba: <span class="m-inline">S(△MBN) = ${frac('3', '20')} × 120 = 3 × (120 ÷ 20) = 3 × 6 = 18</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Tổng diện tích của 3 tam giác vuông nằm ở 3 góc hình chữ nhật là: <code>24 + 30 + 18 = 72</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Lấy diện tích hình chữ nhật trừ đi 3 góc: <code>S(△DMN) = 120 − 72 = 48</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử chọn một hình chữ nhật cụ thể có diện tích <code>120 cm<sup>2</sup></code> là <code>AB = 10 cm, BC = 12 cm</code>: từ <code>S(△ADM) = (12 × AM) ÷ 2 = 24</code> suy ra <code>AM = 4 cm ⇒ MB = 6 cm</code>; từ <code>S(△DCN) = (10 × CN) ÷ 2 = 30</code> suy ra <code>CN = 6 cm ⇒ BN = 6 cm</code>. Khi đó <code>S(△MBN) = (6 × 6) ÷ 2 = 18 cm<sup>2</sup></code> và <code>S(△DMN) = 120 − (24 + 30 + 18) = 48 cm<sup>2</sup></code> (khớp 100%!). Vậy diện tích <code>△DMN</code> bằng <b>48</b> cm².</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 09 (ID 114): TỈ SỐ DIỆN TÍCH & CÁNH BƯỚM AMS (114-1 .. 114-4)
     ========================================================================= */

  upgradeExam('114-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở Lớp 6 ta chưa học Định lý Thales của Lớp 8, nhưng ta có một vũ khí diện tích cực kỳ dễ hiểu: <i>hai tam giác có chung chiều cao hạ từ một đỉnh xuống cùng một đường thẳng đáy thì đáy gấp bao nhiêu lần, diện tích gấp bấy nhiêu lần</i>! Ngoài ra, nếu hai phân số bằng nhau như <span class="m-inline">${frac('4', '6')} = ${frac('2', '3')}</span> và <span class="m-inline">${frac('8', '12')} = ${frac('2', '3')}</span>, thì khi cộng tử với tử, mẫu với mẫu ta vẫn giữ nguyên giá trị phân số đó: <span class="m-inline">${frac('4 + 8', '6 + 12')} = ${frac('12', '18')} = ${frac('2', '3')}</span>!</li>
        <li><b>Câu hỏi mở đường:</b> Tam giác <code>△FHI</code> có đường cao vuông góc <code>ID = 4 cm</code> đã biết sẵn, chỉ thiếu độ dài đáy <code>FH = DH − DF = 4 − DF</code>. Nhưng điểm cắt <code>F</code> nằm lửng lơ trên đoạn <code>DC = 6 cm</code> nên không thể đo bằng mắt!</li>
        <li><b>Chìa khóa mở bài toán:</b> Nối hai đầu đoạn bị cắt <code>D, C</code> với hai đầu đường cắt <code>B, I</code> tạo thành hai tam giác lớn <code>△BDI</code> và <code>△BCI</code>: tính diện tích hai tam giác này cực dễ (<code>12 cm<sup>2</sup></code> và <code>18 cm<sup>2</sup></code>), và tỉ số của chúng bằng đúng tỉ số <code>DF / FC</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính diện tích hai tam giác lớn <code>△BDI</code> và <code>△BCI</code> kẹp chung đường cắt <code>BI</code>):</b></p>
      <ul>
        <li><b>Xét <code>△BDI</code>:</b> Chọn cạnh đáy là <code>DI = 4 cm</code> (nằm trên đường thẳng <code>A–D–I</code>). Vì góc <code>∠BAD = 90°</code> nên khoảng cách vuông góc (chiều cao) hạ từ đỉnh <code>B</code> xuống đường thẳng <code>A–D–I</code> chính là cạnh <code>AB = 6 cm</code>. Suy ra <span class="m-inline">S(△BDI) = ${frac('4 × 6', '2')} = 12 cm<sup>2</sup></span>.</li>
        <li><b>Xét <code>△BCI</code>:</b> Chọn cạnh đáy là <code>BC = 6 cm</code>. Vì đường thẳng <code>A–D–I</code> song song với <code>BC</code> và cách <code>BC</code> một khoảng không đổi bằng <code>DC = 6 cm</code>, nên chiều cao hạ từ đỉnh <code>I</code> xuống đường thẳng <code>BC</code> bằng <code>6 cm</code>. Suy ra <span class="m-inline">S(△BCI) = ${frac('6 × 6', '2')} = 18 cm<sup>2</sup></span>.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh từ gốc Lớp 6 tỉ số <code>DF / FC = S(△BDI) / S(△BCI)</code>):</b> Đoạn <code>BI</code> cắt <code>DC</code> tại <code>F</code>, chia <code>△BDI</code> thành hai mảnh <code>△BDF + △IDF</code> và chia <code>△BCI</code> thành hai mảnh <code>△BCF + △ICF</code>:</p>
      <ul>
        <li>Hai tam giác phía trên <code>△BDF</code> và <code>△BCF</code> chung đường cao từ <code>B</code> xuống <code>DC</code> ⇒ <span class="m-inline">${frac('S(△BDF)', 'S(△BCF)')} = ${frac('DF', 'FC')}</span>.</li>
        <li>Hai tam giác phía dưới <code>△IDF</code> và <code>△ICF</code> chung đường cao từ <code>I</code> xuống <code>DC</code> ⇒ <span class="m-inline">${frac('S(△IDF)', 'S(△ICF)')} = ${frac('DF', 'FC')}</span>.</li>
      </ul>
      <p>Cộng tử với tử, mẫu với mẫu của hai tỉ số bằng nhau:</p>
      <div class="math-block">${frac('DF', 'FC')} = ${frac('S(△BDF) + S(△IDF)', 'S(△BCF) + S(△ICF)')} = ${frac('S(△BDI)', 'S(△BCI)')} = ${frac('12', '18')} = ${frac('2', '3')}</div>
      <p><b>Bước 3 (Giải bài toán Tổng – Tỉ tìm <code>DF</code>, suy ra <code>FH</code> và diện tích <code>△FHI</code>):</b></p>
      <ul>
        <li>Vì <code>DF + FC = DC = 6 cm</code> và <code>DF : FC = 2 : 3</code> (tổng số phần là <code>2 + 3 = 5</code> phần), ta có: <span class="m-inline">DF = ${frac('2', '5')} × 6 = ${frac('12', '5')} = 2.4 cm</span>.</li>
        <li>Điểm <code>H</code> nằm trên <code>DC</code> với <code>DH = 4 cm &gt; 2.4 cm</code> nên <code>F</code> nằm giữa <code>D</code> và <code>H</code>, cho <span class="m-inline">FH = DH − DF = 4 − 2.4 = 1.6 cm</span> (hay <span class="m-inline">${frac('8', '5')} cm</span>).</li>
        <li>Trong hình vuông nhỏ <code>DHGI</code>, cạnh <code>ID = 4 cm</code> vuông góc với đường thẳng <code>DH</code> tại <code>D</code>, nên <code>ID = 4 cm</code> chính là đường cao từ đỉnh <code>I</code> hạ xuống đáy <code>FH</code> của <code>△FHI</code>: <span class="m-inline">S(△FHI) = ${frac('1.6 × 4', '2')} = ${frac('6.4', '2')} = 3.2 cm<sup>2</sup></span> (dạng phân số tối giản là <span class="m-inline">${frac('16', '5')} cm<sup>2</sup></span>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng diện tích tam giác vuông lớn <code>△ABI</code> (vuông tại <code>A</code>, có <code>AB = 6 cm</code> và <code>AI = 6 + 4 = 10 cm</code> ⇒ diện tích <code>(6 × 10) ÷ 2 = 30 cm<sup>2</sup></code>): với <code>DF = 2.4 cm</code>, diện tích hình thang vuông <code>ABFD</code> là <code>((6 + 2.4) × 6) ÷ 2 = 25.2 cm<sup>2</sup></code> cộng diện tích <code>△DFI</code> là <code>(2.4 × 4) ÷ 2 = 4.8 cm<sup>2</sup></code> bằng đúng <code>25.2 + 4.8 = 30 cm<sup>2</sup></code> ✓! Kết luận diện tích tam giác <code>△FHI</code> là <b>3.2 cm²</b> (hay <span class="m-inline">${frac('16', '5')} cm²</span>).</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tư duy độ dốc bậc thang thẳng tắp dọc theo đoạn thẳng <code>IB</code>):</b> Vì ba điểm <code>I, F, B</code> cùng nằm trên một đường thẳng duy nhất, tốc độ dịch chuyển sang ngang theo mỗi xăng-ti-mét đi lên dọc theo tia <code>IB</code> là hoàn toàn không đổi! Hãy đo tổng quãng đường đi dọc và đi ngang khi đi một mạch từ điểm thấp nhất <code>I</code> lên tới đỉnh cao nhất <code>B</code>:</p>
      <ul>
        <li><b>Tổng chiều cao đi lên</b> (từ <code>I</code> lên đường ngang <code>DC</code> là <code>ID = 4 cm</code>, rồi từ đường <code>DC</code> lên tiếp tới <code>B</code> là <code>CB = 6 cm</code>): tổng cộng đi lên <code>4 + 6 = 10 cm</code>.</li>
        <li><b>Tổng độ dịch ngang sang phải</b> (tính từ đường thẳng đứng <code>ADI</code> sang tới đường thẳng đứng <code>BC</code>): đúng bằng cạnh <code>DC = 6 cm</code>.</li>
      </ul>
      <div class="math-block">Đi lên 10 cm thì dịch sang phải 6 cm &nbsp;⇒&nbsp; Đi lên 1 cm dịch sang phải ${frac('6', '10')} = 0.6 cm</div>
      <p><b>Bước 2 (Xác định vị trí cắt <code>F</code> khi đi lên <code>4 cm</code> và tính diện tích):</b> Từ điểm <code>I</code> đi dọc theo đoạn <code>IB</code> lên tới giao điểm <code>F</code> (nằm trên đường thẳng <code>DC</code>), ta vừa đi lên đúng một độ cao bằng <code>ID = 4 cm</code>. Do đó độ dịch ngang sang phải tính từ <code>D</code> đến <code>F</code> là <code>DF = 4 × 0.6 = 2.4 cm</code>! Suy ra đáy <code>FH = 4 − 2.4 = 1.6 cm</code>, và diện tích tam giác <code>△FHI</code> (cao <code>ID = 4 cm</code>) bằng <code>(1.6 × 4) ÷ 2 =</code> <b>3.2 cm²</b> (hay <span class="m-inline">${frac('16', '5')} cm²</span>)!</p>
    `
  });

  upgradeExam('114-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong hình thang <code>ABCD</code> có hai đáy song song <code>AB ∥ CD</code>, khi nối hai đường chéo <code>AC</code> và <code>BD</code> cắt nhau tại <code>O</code>, ta thu được 4 tam giác nhỏ quanh <code>O</code>. Hai tam giác lớn <code>△DAB</code> và <code>△CAB</code> có chung đáy <code>AB</code> và chiều cao cùng bằng chiều cao hình thang nên diện tích bằng nhau; khi cùng trừ bỏ phần chung <code>△OAB</code>, hai mảnh hai bên <code>△OAD</code> và <code>△OBC</code> <b>luôn bằng nhau</b> (gọi là <i>hai cánh bướm trong hình thang</i>)!</li>
        <li><b>Câu hỏi mở đường:</b> Nhiều bạn chưa nắm tính chất này nên cộng bừa <code>4 + 9 = 13</code> rồi nhân đôi thành <code>26 cm<sup>2</sup></code> — sai ngay vì hai cánh bên không bằng trung bình cộng mà bằng căn bậc hai của tích <code>4 × 9</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Đặt diện tích mỗi cánh bên là <code>x</code>. Dọc theo đường chéo <code>AC</code>, tỉ số <code>OA / OC</code> nhìn từ đỉnh <code>B</code> bằng <code>4 / x</code>, còn nhìn từ đỉnh <code>D</code> lại bằng <code>x / 9</code> ⇒ <code>x × x = 4 × 9 = 36</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh hai tam giác "cánh bướm" hai bên <code>△OAD</code> và <code>△OBC</code> có diện tích bằng nhau):</b> Vì hình thang <code>ABCD</code> có hai đáy song song <code>AB ∥ CD</code>, khoảng cách vuông góc hạ từ đỉnh <code>D</code> xuống đường thẳng <code>AB</code> bằng đúng khoảng cách hạ từ đỉnh <code>C</code> xuống đường thẳng <code>AB</code> (cùng là chiều cao của hình thang). Do đó hai tam giác <code>△DAB</code> và <code>△CAB</code> có chung cạnh đáy <code>AB</code> và bằng chiều cao nên <code>S(△DAB) = S(△CAB)</code>. Cùng bớt đi phần diện tích chung <code>S(△OAB)</code> ở cả hai vế:</p>
      <ul>
        <li><code>S(△DAB) − S(△OAB) = S(△CAB) − S(△OAB)</code> ⇒ <code>S(△OAD) = S(△OBC)</code>.</li>
        <li>Đặt diện tích bằng nhau của mỗi cánh bên là <code>x</code> (<code>cm<sup>2</sup></code>, với <code>x &gt; 0</code>): <code>S(△OAD) = S(△OBC) = x</code>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập phương trình tỉ số diện tích dọc theo đường chéo <code>AC</code>):</b></p>
      <ul>
        <li>Xét hai tam giác <code>△OAB</code> (<code>4 cm<sup>2</sup></code>) và <code>△OBC</code> (<code>x cm<sup>2</sup></code>): chúng có hai đáy <code>OA, OC</code> nằm trên đường thẳng <code>AC</code> và chung đường cao hạ từ đỉnh <code>B</code> xuống <code>AC</code> ⇒ <span class="m-inline">${frac('S(△OAB)', 'S(△OBC)')} = ${frac('4', 'x')} = ${frac('OA', 'OC')}</span>.</li>
        <li>Xét hai tam giác <code>△OAD</code> (<code>x cm<sup>2</sup></code>) và <code>△OCD</code> (<code>9 cm<sup>2</sup></code>): chúng cũng có hai đáy <code>OA, OC</code> nằm trên <code>AC</code> và chung đường cao hạ từ đỉnh <code>D</code> xuống <code>AC</code> ⇒ <span class="m-inline">${frac('S(△OAD)', 'S(△OCD)')} = ${frac('x', '9')} = ${frac('OA', 'OC')}</span>.</li>
      </ul>
      <div class="math-block">${frac('4', 'x')} = ${frac('OA', 'OC')} = ${frac('x', '9')} &nbsp;⇔&nbsp; x × x = 4 × 9 = 36</div>
      <p><b>Bước 3 (Tìm <code>x</code> và cộng tổng diện tích 4 mảnh của hình thang):</b></p>
      <ul>
        <li>Số dương <code>x</code> mà nhân với chính nó bằng <code>36</code> là <code>x = 6</code> (vì <code>6 × 6 = 36</code>). Vậy mỗi cánh bên có diện tích <code>S(△OAD) = S(△OBC) = 6 cm<sup>2</sup></code>.</li>
        <li>Cộng cả 4 mảnh tam giác không chồng lấn tạo thành hình thang <code>ABCD</code>: <code>4 + 6 + 6 + 9 = 25</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử dựng một hình thang cụ thể có đáy trên <code>AB = 4 cm</code>, đáy dưới <code>CD = 6 cm</code> và chiều cao <code>5 cm</code> (diện tích hình thang là <code>((4 + 6) × 5) ÷ 2 = 25 cm<sup>2</sup></code>): hai đường chéo cắt nhau chia chiều cao <code>5 cm</code> thành <code>2 cm</code> ở trên và <code>3 cm</code> ở dưới, cho <code>S(△OAB) = (4 × 2) ÷ 2 = 4 cm<sup>2</sup></code> ✓ và <code>S(△OCD) = (6 × 3) ÷ 2 = 9 cm<sup>2</sup></code> ✓! Kết luận tổng diện tích hình thang <code>ABCD</code> bằng <b>25</b> cm².</p>
    `
  });

  upgradeExam('114-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khác với hình thang ở Đề 2, mảnh vườn tứ giác <code>ABCD</code> ở bài này <b>không có cặp cạnh nào song song</b>, nên hai tam giác cánh bên <code>△OBC</code> (<code>15 m<sup>2</sup></code>) và <code>△OAD</code> chắc chắn <b>không bằng nhau</b>! Tuy nhiên, tính chất gốc <i>"hai tam giác có chung đỉnh và hai đáy nằm thẳng hàng trên một đường chéo thì tỉ số diện tích bằng đúng tỉ số hai đoạn đáy"</i> vẫn đúng trên mọi tứ giác lồi bất kỳ!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu nhầm với quy luật cộng trừ mà lấy <code>20 − 15 + 6 = 11 m<sup>2</sup></code>, hoặc nhầm với hình thang ghi <code>15 m<sup>2</sup></code> thì đều sai ngay từ bản chất hình học!</li>
        <li><b>Chìa khóa mở bài toán:</b> Lấy đường chéo <code>AC</code> làm trục trung gian: tỉ số hai đoạn đáy <code>OA / OC</code> vừa bằng tỉ số hai mảnh phía đỉnh <code>B</code> (<code>6 / 15</code>), vừa bằng tỉ số hai mảnh phía đỉnh <code>D</code> (<code>S(△OAD) / 20</code>)!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm tỉ số hai đoạn đường chéo <code>OA / OC</code> nhờ hai tam giác chung đỉnh <code>B</code>):</b> Xét hai luống hoa hình tam giác <code>△OAB</code> (diện tích <code>6 m<sup>2</sup></code>) và <code>△OBC</code> (diện tích <code>15 m<sup>2</sup></code>). Hai tam giác này có hai cạnh đáy <code>OA</code> và <code>OC</code> cùng nằm trên đường thẳng đường chéo <code>AC</code>, và có chung đỉnh <code>B</code> (nên có chung đường cao hạ vuông góc từ <code>B</code> xuống <code>AC</code>). Vì chung chiều cao, tỉ số hai cạnh đáy bằng đúng tỉ số diện tích của chúng (chia cả tử và mẫu cho <code>3</code>): <span class="m-inline">${frac('OA', 'OC')} = ${frac('6', '15')} = ${frac('2', '5')}</span>.</p>
      <p><b>Bước 2 (Áp dụng cùng tỉ số <code>OA / OC</code> cho hai tam giác chung đỉnh <code>D</code> ở phía đối diện):</b> Xét tiếp hai luống hoa còn lại là <code>△OAD</code> và <code>△OCD</code> (diện tích <code>20 m<sup>2</sup></code>). Hai tam giác này cũng có hai cạnh đáy <code>OA</code> và <code>OC</code> nằm trên đường thẳng <code>AC</code>, và có chung đường cao hạ vuông góc từ đỉnh <code>D</code> xuống <code>AC</code>. Do đó tỉ số diện tích của chúng cũng bằng <code>OA / OC</code>:</p>
      <div class="math-block">${frac('S(△OAD)', 'S(△OCD)')} = ${frac('OA', 'OC')} = ${frac('2', '5')} &nbsp;⇔&nbsp; ${frac('S(△OAD)', '20')} = ${frac('2', '5')}</div>
      <p><b>Bước 3 (Thực hiện phép tính tuần tự tìm diện tích luống thứ tư <code>S(△OAD)</code>):</b></p>
      <ul>
        <li>Từ <span class="m-inline">${frac('S(△OAD)', '20')} = ${frac('2', '5')}</span>, nhân cả hai vế với <code>20</code> ta được: <span class="m-inline">S(△OAD) = ${frac('2', '5')} × 20</span>.</li>
        <li>Chia <code>20 ÷ 5 = 4</code> trước rồi nhân với <code>2</code>: <code>S(△OAD) = 2 × 4 = 8</code> (<code>m<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo dọc theo đường chéo thứ hai <code>BD</code> với <code>S(△OAD) = 8 m<sup>2</sup></code>: cặp tam giác chung đỉnh <code>A</code> cho tỉ số <span class="m-inline">${frac('OB', 'OD')} = ${frac('S(△OAB)', 'S(△OAD)')} = ${frac('6', '8')} = ${frac('3', '4')}</span>; cặp tam giác chung đỉnh <code>C</code> cũng cho tỉ số <span class="m-inline">${frac('OB', 'OD')} = ${frac('S(△OBC)', 'S(△OCD)')} = ${frac('15', '20')} = ${frac('3', '4')}</span> (khớp tuyệt đối 100%, và tích hai mảnh đối đỉnh luôn bằng nhau: <code>6 × 20 = 15 × 8 = 120</code>!). Vậy diện tích luống hoa thứ tư <code>S(△OAD)</code> là <b>8</b> m².</p>
    `
  });

  upgradeExam('114-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Nếu điểm <code>D</code> trên cạnh <code>BC</code> thỏa mãn <code>BD = 2 × DC</code> và điểm <code>Q</code> nằm trên đoạn nối <code>AD</code>, ta luôn có một tính chất hiệu diện tích cực đẹp: trong tam giác lớn có <code>S(△ABD) = 2 × S(△ACD)</code>, trong tam giác thấp có <code>S(△QBD) = 2 × S(△QCD)</code>; lấy phần lớn trừ phần thấp suy ra <b><code>S(△ABQ) = 2 × S(△ACQ)</code></b>!</li>
        <li><b>Câu hỏi mở đường:</b> Ba đoạn thẳng <code>AD, BE, CF</code> cắt chéo nhau chia <code>△ABC</code> thành tới <code>7</code> mảnh nhỏ lớn đan xen! Nếu cố tính trực tiếp từng cạnh hay chiều cao của tam giác lõi <code>△PQR</code> ở giữa thì không có bất kỳ số đo độ dài hay góc nào để tính!</li>
        <li><b>Chìa khóa mở bài toán:</b> Chỉ nhìn riêng một giao điểm <code>Q</code> (giao của <code>AD</code> và <code>BE</code>): ba tam giác <code>△ACQ, △ABQ, △BCQ</code> ghép khít thành <code>△ABC</code> theo tỉ lệ <code>1 : 2 : 4</code> (tổng <code>7</code> phần bằng <code>70 cm<sup>2</sup></code> ⇒ <code>S(△ABQ) = 20 cm<sup>2</sup></code>). Trừ bỏ 3 tam giác viền đối xứng <code>20 cm<sup>2</sup></code> quanh ba cạnh là lộ ngay lõi <code>△PQR</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm diện tích tam giác viền <code>△ABQ</code> quanh giao điểm <code>Q</code> của <code>AD</code> và <code>BE</code>):</b> Vì <code>Q</code> nằm bên trong <code>△ABC</code> nên ba tam giác <code>△ACQ, △ABQ, △BCQ</code> ghép vừa khít thành <code>△ABC</code> (<code>70 cm<sup>2</sup></code>):</p>
      <ul>
        <li>Do <code>Q</code> nằm trên <code>AD</code> và <code>BD = 2 × DC</code>: ta có <code>S(△ABD) = 2 × S(△ACD)</code> và <code>S(△QBD) = 2 × S(△QCD)</code>. Lấy vế trừ vế: <code>S(△ABD) − S(△QBD) = 2 × [S(△ACD) − S(△QCD)]</code>, tức là <b><code>S(△ABQ) = 2 × S(△ACQ)</code></b>.</li>
        <li>Hoàn toàn tương tự, do <code>Q</code> nằm trên <code>BE</code> và <code>CE = 2 × EA</code>: lấy <code>S(△CBE) − S(△QCE)</code> so với <code>S(△ABE) − S(△QAE)</code> ta được <b><code>S(△BCQ) = 2 × S(△ABQ)</code></b>.</li>
        <li>Nếu coi <code>S(△ACQ) = 1</code> phần, thì <code>S(△ABQ) = 2</code> phần, và <code>S(△BCQ) = 2 × 2 = 4</code> phần. Tổng số phần là <code>1 + 2 + 4 = 7</code> phần ứng với <code>70 cm<sup>2</sup></code> ⇒ Giá trị <code>1</code> phần là <code>70 ÷ 7 = 10 cm<sup>2</sup></code>, suy ra <b><code>S(△ABQ) = 2 × 10 = 20 cm<sup>2</sup></code></b>.</li>
      </ul>
      <p><b>Bước 2 (Áp dụng tính đối xứng vòng quanh cho 3 tam giác viền và lập công thức phần lõi):</b> Gọi <code>R</code> là giao điểm của <code>BE</code> với <code>CF</code>, và <code>P</code> là giao điểm của <code>CF</code> với <code>AD</code>. Vì ba điểm <code>D, E, F</code> đều chia ba cạnh theo đúng tỉ số <code>2 : 1</code> theo cùng một chiều quay, vai trò của 3 tam giác viền <code>△ABQ</code>, <code>△BCR</code>, <code>△CAP</code> hoàn toàn như nhau:</p>
      <div class="math-block">S(△ABQ) = S(△BCR) = S(△CAP) = 20 cm<sup>2</sup> &nbsp;⇒&nbsp; S(△PQR) = 70 − 3 × 20 = 10 cm<sup>2</sup></div>
      <p><b>Bước 3 (Kiểm tra thứ tự điểm để chắc chắn 3 tam giác viền không chồng lấn nhau):</b></p>
      <ul>
        <li>Trong <code>△BCQ</code> (<code>4 × 10 = 40 cm<sup>2</sup></code>), vì <span class="m-inline">BD = ${frac('2', '3')} × BC</span> nên <span class="m-inline">S(△BDQ) = ${frac('2', '3')} × 40 = ${frac('80', '3')} cm<sup>2</sup></span>. So sánh hai tam giác chung đỉnh <code>B</code> trên đoạn <code>AD</code>: <span class="m-inline">${frac('AQ', 'QD')} = ${frac('S(△ABQ)', 'S(△DBQ)')} = ${frac('20', '80/3')} = ${frac('3', '4')}</span> ⇒ <span class="m-inline">AQ = ${frac('3', '7')} × AD</span>.</li>
        <li>Theo đối xứng vòng quanh, điểm <code>P</code> trên đoạn <code>AD</code> cách <code>D</code> một đoạn <span class="m-inline">PD = ${frac('1', '7')} × AD</span> (tức <span class="m-inline">AP = ${frac('6', '7')} × AD</span>). Vì <span class="m-inline">${frac('3', '7')} &lt; ${frac('6', '7')}</span> nên thứ tự trên <code>AD</code> là <code>A – Q – P – D</code>. Nhờ vậy 3 mảnh viền <code>△ABQ, △BCR, △CAP</code> hoàn toàn rời nhau và vây kín quanh tam giác lõi <code>△PQR</code>.</li>
        <li>Thực hiện phép trừ: <code>70 − (20 + 20 + 20) = 70 − 60 = 10</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ghép 3 tam giác viền (<code>3 × 20 = 60 cm<sup>2</sup></code>) với tam giác lõi trung tâm <code>△PQR</code> (<code>10 cm<sup>2</sup></code>) phủ kín không chồng lấn đúng bằng diện tích <code>△ABC = 70 cm<sup>2</sup></code> (tỉ lệ vàng <code>1/7</code> diện tích!). Vậy diện tích <code>△PQR</code> bằng <b>10</b> cm².</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 10 (ID 109): HÌNH CHIẾU 3 HƯỚNG 3D → 2D (109-1 .. 109-4)
     ========================================================================= */

  upgradeExam('109-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Mỗi mặt của một khối lập phương nhỏ cạnh <code>1 cm</code> là một hình vuông có diện tích <code>1 × 1 = 1 cm<sup>2</sup></code>. <i>Diện tích toàn phần</i> là tổng diện tích tất cả các mặt vuông nhỏ lộ ra bên ngoài không khí (để sơn chạm tới được). Khi khối bậc thang giảm dần đều không có hốc lõm, tổng các mặt hướng lên <b>Trên</b> ghép lại luôn bằng đúng mặt đáy ở <b>Dưới</b>; tương tự <b>Trước = Sau</b> và <b>Phải = Trái</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu đếm lắt nhắt từng mặt lộ ra ở từng khối gỗ một trong không gian 3 chiều thì cực kỳ dễ đếm thiếu mặt khuất ở góc sau-trái hoặc quên cộng mặt đáy <code>3 × 3</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Hạ vật thể 3D về <b>3 hình phẳng 2D</b> bằng cách nhìn thẳng từ 3 hướng vuông góc (<b>Trên xuống</b>, <b>Trước vào</b>, <b>Phải sang</b>), cộng số ô vuông nhìn thấy ở 3 hướng rồi <b>nhân với <code>2</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra khối bậc thang không có hốc lõm bị che khuất):</b> Mô hình gồm <code>9 + 4 + 1 = 14</code> khối lập phương nhỏ đặt dồn hết về góc sau-trái (Tầng 1 là <code>3 × 3</code>, Tầng 2 là <code>2 × 2</code>, Tầng 3 là <code>1 × 1</code>). Vì chiều cao giảm dần đều từ góc sau-trái ra ngoài nên không có bất kỳ khe hẹp hay giếng lõm nào; mỗi mặt vuông nhỏ lộ ra bên ngoài đều quay thẳng về đúng một trong 6 hướng: Trên, Dưới, Trước, Sau, Phải, Trái.</p>
      <p><b>Bước 2 (Đếm diện tích nhìn thấy từ 3 hướng chính và lập công thức nhân đôi):</b></p>
      <ul>
        <li><b>Hướng Trên &amp; Dưới:</b> Mặt đáy dưới là bảng vuông <code>3 × 3 = 9 cm<sup>2</sup></code>. Nhìn thẳng từ trên xuống, mặt đỉnh tầng 3 (<code>1</code> ô), bậc lộ tầng 2 (<code>4 − 1 = 3</code> ô) và bậc lộ tầng 1 (<code>9 − 4 = 5</code> ô) ghép khít thành đúng bảng <code>1 + 3 + 5 = 9 cm<sup>2</sup></code> ⇒ <span class="m-inline">S<sub>trên</sub> = S<sub>dưới</sub> = 9 cm<sup>2</sup></span>.</li>
        <li><b>Hướng Trước &amp; Sau:</b> Nhìn thẳng từ phía trước vào 3 cột (từ trái sang phải), chiều cao cao nhất của 3 cột lần lượt là <code>3, 2, 1</code> ô ⇒ thấy <code>3 + 2 + 1 = 6 cm<sup>2</sup></code> (bằng đúng mặt lưng phẳng phía sau) ⇒ <span class="m-inline">S<sub>trước</sub> = S<sub>sau</sub> = 6 cm<sup>2</sup></span>.</li>
        <li><b>Hướng Phải &amp; Trái:</b> Nhìn thẳng từ bên phải sang 3 hàng (từ sau ra trước), chiều cao cao nhất của 3 hàng cũng lần lượt là <code>3, 2, 1</code> ô ⇒ thấy <code>3 + 2 + 1 = 6 cm<sup>2</sup></code> (bằng đúng mặt vách phẳng bên trái) ⇒ <span class="m-inline">S<sub>phải</sub> = S<sub>trái</sub> = 6 cm<sup>2</sup></span>.</li>
      </ul>
      <div class="math-block">S<sub>toàn phần</sub> = 2 × (S<sub>trên</sub> + S<sub>trước</sub> + S<sub>phải</sub>) = 2 × (9 + 6 + 6) = 2 × 21 = 42 cm<sup>2</sup></div>
      <p><b>Bước 3 (Thực hiện phép tính tuần tự):</b> Cộng diện tích 3 hướng chiếu: <code>9 + 6 + 6 = 21</code> (<code>cm<sup>2</sup></code>); nhân đôi cho đủ cả 6 hướng: <code>2 × 21 = 42</code> (<code>cm<sup>2</sup></code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng cách cộng diện tích xung quanh từng tầng và hai mặt ngang: chu vi tầng 1 (<code>3×3</code>) là <code>12 cm<sup>2</sup></code>, chu vi tầng 2 (<code>2×2</code>) là <code>8 cm<sup>2</sup></code>, chu vi tầng 3 (<code>1×1</code>) là <code>4 cm<sup>2</sup></code>; cộng thêm tổng mặt hướng lên trên (<code>9 cm<sup>2</sup></code>) và mặt đáy dưới (<code>9 cm<sup>2</sup></code>) được <code>(12 + 8 + 4) + 9 + 9 = 24 + 18 = 42 cm<sup>2</sup></code> (khớp tuyệt đối 100%!). Vậy tổng diện tích toàn phần là <b>42</b> cm².</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tính tổng diện tích <code>14</code> khối gỗ khi còn tách rời và hiểu bản chất "1 mối dán mất 2 mặt"):</b> Mỗi khối lập phương nhỏ cạnh <code>1 cm</code> có <code>6</code> mặt vuông (diện tích <code>6 cm<sup>2</sup></code>). Khi cả <code>14</code> khối gỗ còn để rời trên bàn chưa dán vào nhau, tổng diện tích của chúng là <code>14 × 6 = 84 cm<sup>2</sup></code>. Cứ mỗi khi ta bôi keo áp khít mặt của hai khối nhỏ vào nhau (gọi là <code>1 mối dán</code>), cả hai mặt áp vào nhau đó đều bị giấu kín vào ruột gỗ, làm tổng diện tích bề mặt giảm đi đúng <b><code>2 cm<sup>2</sup></code></b>!</p>
      <p><b>Bước 2 (Đếm không sót các mối dán ngang trong từng tầng và mối dán dọc giữa hai tầng):</b></p>
      <ul>
        <li><b>Mối dán ngang nội bộ từng tầng:</b> Tầng 1 là lưới <code>3 × 3</code> có 3 hàng (mỗi hàng 2 vách dán → <code>3 × 2 = 6</code>) và 3 cột (mỗi cột 2 vách dán → <code>3 × 2 = 6</code>), gồm <code>6 + 6 = 12</code> mối dán; Tầng 2 là lưới <code>2 × 2</code> gồm <code>2 + 2 = 4</code> mối dán; Tầng 3 chỉ có <code>1</code> khối nên có <code>0</code> mối dán.</li>
        <li><b>Mối dán dọc giữa các tầng chồng lên nhau:</b> <code>4</code> khối Tầng 2 đè lên Tầng 1 tạo <code>4</code> mối dán; <code>1</code> khối Tầng 3 đè lên Tầng 2 tạo <code>1</code> mối dán.</li>
      </ul>
      <div class="math-block">Tổng số mối dán = (12 + 4 + 0) + (4 + 1) = 21 mối dán &nbsp;⇒&nbsp; S<sub>toàn phần</sub> = 84 − 2 × 21 = <b>42</b> cm<sup>2</sup></div>
      <p><b>Bước 3 (Kết luận):</b> Trừ đi <code>2 × 21 = 42 cm<sup>2</sup></code> bị che khuất bởi keo dán khỏi <code>84 cm<sup>2</sup></code> ban đầu, diện tích bề mặt cần sơn còn lại đúng <b>42</b> cm².</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tách riêng toàn bộ các mặt thẳng đứng và các mặt nằm ngang của tháp 3 tầng):</b> Mọi mặt lộ ra ngoài của khối gỗ chỉ gồm hai loại: các <i>mặt vách thẳng đứng</i> (quay ra Trước, Sau, Trái, Phải) và các <i>mặt nằm ngang</i> (quay lên Trên hoặc úp xuống Dưới):</p>
      <ul>
        <li><b>Các mặt thẳng đứng (tính theo chu vi hình vuông của từng tầng, mỗi tầng cao <code>1 cm</code>):</b> Tầng 1 là hình vuông cạnh <code>3 cm</code> có diện tích xung quanh là <code>4 × 3 × 1 = 12 cm<sup>2</sup></code>; Tầng 2 là hình vuông cạnh <code>2 cm</code> có diện tích xung quanh hoàn toàn không bị che là <code>4 × 2 × 1 = 8 cm<sup>2</sup></code>; Tầng 3 là hình vuông cạnh <code>1 cm</code> có diện tích xung quanh là <code>4 × 1 × 1 = 4 cm<sup>2</sup></code>.</li>
        <li><b>Các mặt nằm ngang:</b> Mặt đáy dưới cùng là hình vuông <code>3 × 3 = 9 cm<sup>2</sup></code>; các mặt nằm ngang hướng lên trên ở bậc 1 (<code>5 cm<sup>2</sup></code>), bậc 2 (<code>3 cm<sup>2</sup></code>), đỉnh 3 (<code>1 cm<sup>2</sup></code>) cộng lại bằng <code>5 + 3 + 1 = 9 cm<sup>2</sup></code>.</li>
      </ul>
      <div class="math-block">S<sub>toàn phần</sub> = (12 + 8 + 4) + (9 + 9) = 24 + 18 = <b>42</b> cm<sup>2</sup></div>
      <p><b>Bước 2 (Kết luận):</b> Cộng phần vách đứng <code>24 cm<sup>2</sup></code> với hai phần mặt ngang <code>18 cm<sup>2</sup></code> thu được chính xác <b>42</b> cm².</p>
    `
  });

  upgradeExam('109-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Thay vì đếm từ đầu trên <code>25</code> khối lẻ tẻ, ta dùng <i>quy tắc bù trừ diện tích khi tháo khối</i>: bắt đầu từ khối lập phương đặc <code>3 × 3 × 3</code> có diện tích rất dễ tính là <code>6 × (3 × 3) = 54 cm<sup>2</sup></code>. Mỗi khi rút 1 khối nhỏ <code>1 × 1 × 1</code> ra, ta lấy diện tích cũ <b>trừ đi số mặt ngoài cũ bị mất</b> và <b>cộng thêm số mặt vách mới bên trong vừa lộ ra</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn bị đánh lừa bởi cảm giác "rút bớt 2 khối gỗ đi thì diện tích phải nhỏ hơn <code>54</code>"! Thật ra rút khối ở góc thì diện tích không đổi, còn khoét một hốc giếng ở giữa mặt trên lại làm lộ thêm 4 bức vách giếng khiến diện tích <b>tăng lên</b>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Kiểm tra riêng độ tăng giảm tại <b>khối góc</b> (mất <code>3</code> mặt ngoài, lộ <code>3</code> mặt hốc → <code>+0</code>) và tại <b>khối tâm mặt trên</b> (mất <code>1</code> nắp trên, lộ <code>5</code> mặt lòng giếng → <code>+4</code>)!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính diện tích khối đặc <code>3 × 3 × 3</code> ban đầu và kiểm tra vị trí 2 khối tháo bỏ):</b> Khối lập phương đặc kích thước <code>3 cm × 3 cm × 3 cm</code> có <code>6</code> mặt ngoài đều là hình vuông cạnh <code>3 cm</code> (diện tích mỗi mặt là <code>3 × 3 = 9 cm<sup>2</sup></code>), nên diện tích toàn phần ban đầu là <code>6 × 9 = 54 cm<sup>2</sup></code>. Trên tầng trên cùng (lưới <code>3 × 3</code>), khối ở <i>góc trên-trước-phải</i> và khối ở <i>chính giữa tâm mặt trên</i> đứng chéo nhau nên chỉ chạm nhau ở đúng <code>1</code> cạnh dọc, <b>không chung bất kỳ mặt vuông nào</b>.</p>
      <p><b>Bước 2 (Tính độ thay đổi diện tích khi tháo từng khối nhỏ <code>1 × 1 × 1</code>):</b> Mỗi khối nhỏ có tất cả <code>6</code> mặt vuông (mỗi mặt <code>1 cm<sup>2</sup></code>):</p>
      <ul>
        <li><b>Tháo khối thứ nhất (ở đỉnh góc trên-trước-phải):</b> Lúc chưa tháo, khối góc này có <code>3</code> mặt lộ ra ngoài (trên, trước, phải) và <code>3</code> mặt áp vào trong. Khi tháo bỏ nó đi, vật thể mất đi <code>3</code> mặt ngoài cũ nhưng lại lộ ra đúng <code>3</code> mặt mới ở hốc góc ⇒ Diện tích thay đổi: <code>−3 + 3 = 0</code> (<code>cm<sup>2</sup></code>).</li>
        <li><b>Tháo khối thứ hai (ở chính giữa tâm mặt trên):</b> Lúc chưa tháo, khối tâm mặt này chỉ có đúng <code>1</code> mặt lộ ra ngoài (mặt nắp trên) và có tới <code>5</code> mặt áp vào các khối bên cạnh và bên dưới. Khi nhấc nó ra tạo thành một giếng lõm sâu <code>1 cm</code>, vật thể chỉ mất <code>1</code> mặt nắp trên nhưng lộ mới ra tới <code>5</code> mặt (<code>1</code> đáy giếng + <code>4</code> vách đứng quanh thành giếng) ⇒ Diện tích thay đổi: <code>−1 + 5 = +4</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <div class="math-block">S<sub>còn lại</sub> = 54 + (−3 + 3) + (−1 + 5) = 54 + 0 + 4 = 58 cm<sup>2</sup></div>
      <p><b>Bước 3 (Cộng tổng diện tích của vật thể 25 khối):</b> Vì hai vị trí khoét không chung mặt vuông nào với nhau nên hai sự thay đổi diện tích không ảnh hưởng lẫn nhau. Ta cộng trực tiếp: <code>54 + 0 + 4 = 58</code> (<code>cm<sup>2</sup></code>).</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Nhìn vật thể từ 6 hướng chiếu thẳng bên ngoài (Trên, Dưới, Trước, Sau, Trái, Phải): ở mỗi hướng ta vẫn nhìn thấy đủ hình chiếu vuông <code>3 × 3 = 9 cm<sup>2</sup></code> (tổng 6 hướng là <code>6 × 9 = 54 cm<sup>2</sup></code>), và chỉ duy nhất <code>4</code> vách đứng bên trong chiếc giếng nhỏ ở tâm mặt trên bị thành viền che khuất khỏi tia nhìn ngang (<code>+4 cm<sup>2</sup></code>), tổng cộng <code>54 + 4 = 58 cm<sup>2</sup></code> (khớp 100%!). Vậy diện tích toàn phần cần tìm là <b>58</b> cm².</p>
    `
  });

  upgradeExam('109-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Để không bị rối mắt với hình vẽ 3D, các nhà Toán học biểu diễn mô hình trên mặt bàn <code>3 × 3</code> bằng một <i>bảng số 2D gồm 3 hàng × 3 cột</i>: con số ghi trong mỗi ô chính là <b>số khối lập phương xếp chồng thẳng đứng tại ô đó</b> (ô không đặt khối nào thì ghi <code>0</code>). Khi đó hình chiếu <b>Phía Trước <code>[3, 2, 1]</code></b> chính là <i>số lớn nhất của từng cột</i> (từ trái qua phải), còn hình chiếu <b>Bên Phải <code>[3, 2, 1]</code></b> chính là <i>số lớn nhất của từng hàng</i> (từ sau ra trước)!</li>
        <li><b>Câu hỏi mở đường:</b> Học sinh hay sai ở hai chỗ: khi tìm cực đại <code>M</code> thì điền lố làm vượt trần của hàng/cột; còn khi tìm cực tiểu <code>m</code> lại tưởng ô nào trên bàn cũng phải có ít nhất 1 khối (quên đề ghi rõ <i>"có thể có những ô trên bàn không đặt khối nào"</i>)!</li>
        <li><b>Chìa khóa mở bài toán:</b> Cực đại <code>M</code> đạt được khi mỗi ô lấy <b>giá trị nhỏ hơn giữa trần Hàng và trần Cột</b> của ô đó; cực tiểu <code>m</code> đạt được khi đặt đúng 3 cột trụ trên đường chéo <code>(3, 2, 1)</code> gánh luôn cho cả hàng lẫn cột!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển mô hình 3D về bảng số độ cao <code>3 × 3</code>):</b> Kẻ bảng vuông <code>3</code> hàng (Hàng 1 ở sau cùng, Hàng 2 ở giữa, Hàng 3 ở trước cùng) và <code>3</code> cột (Cột 1 bên trái, Cột 2 ở giữa, Cột 3 bên phải). Theo hai hình chiếu đề bài cho:</p>
      <ul>
        <li>Nhìn từ <b>Phía Trước</b> thấy độ cao 3 cột là <code>3, 2, 1</code> ⇒ Số lớn nhất ở Cột 1, Cột 2, Cột 3 lần lượt phải bằng <code>3, 2, 1</code>.</li>
        <li>Nhìn từ <b>Bên Phải</b> thấy độ cao 3 hàng là <code>3, 2, 1</code> ⇒ Số lớn nhất ở Hàng 1, Hàng 2, Hàng 3 lần lượt phải bằng <code>3, 2, 1</code>.</li>
      </ul>
      <p><b>Bước 2 (Tìm số khối nhiều nhất <code>M</code>, số khối ít nhất <code>m</code> và lập công thức hiệu <code>M − m</code>):</b> Muốn chồng được nhiều khối nhất tại một ô nằm ở Hàng có trần <code>R</code> và Cột có trần <code>C</code> mà không làm hỏng cả hai hình chiếu, chiều cao tối đa tại ô đó phải bằng <code>min(R, C)</code> (số nhỏ hơn trong hai số <code>R, C</code>):</p>
      <ul>
        <li><b>Hàng 1 (trần <code>3</code>)</b> giao với 3 cột (trần <code>3, 2, 1</code>): điền tối đa <code>3, 2, 1</code> ⇒ tổng Hàng 1 là <code>3 + 2 + 1 = 6</code> khối.</li>
        <li><b>Hàng 2 (trần <code>2</code>)</b> giao với 3 cột (trần <code>3, 2, 1</code>): điền tối đa <code>2, 2, 1</code> ⇒ tổng Hàng 2 là <code>2 + 2 + 1 = 5</code> khối.</li>
        <li><b>Hàng 3 (trần <code>1</code>)</b> giao với 3 cột (trần <code>3, 2, 1</code>): điền tối đa <code>1, 1, 1</code> ⇒ tổng Hàng 3 là <code>1 + 1 + 1 = 3</code> khối.</li>
      </ul>
      <div class="math-block">M = 6 + 5 + 3 = 14 (khối) ; &nbsp;&nbsp; m = 3 + 2 + 1 = 6 (khối) &nbsp;⇒&nbsp; M − m = 14 − 6 = 8 (khối)</div>
      <p><b>Bước 3 (Giải thích chặt chẽ vì sao số khối ít nhất <code>m = 6</code> và tính hiệu):</b></p>
      <ul>
        <li>Vì 3 cột là 3 vùng tách rời nhau trên mặt bàn, Cột 1 muốn nhìn thấy cao <code>3</code> thì phải chứa ít nhất <code>3</code> khối; Cột 2 muốn nhìn thấy cao <code>2</code> phải chứa ít nhất <code>2</code> khối; Cột 3 muốn cao <code>1</code> phải chứa ít nhất <code>1</code> khối ⇒ Tổng số khối của mọi mô hình hợp lệ không bao giờ nhỏ hơn <code>3 + 2 + 1 = 6</code> khối (<code>m ≥ 6</code>).</li>
        <li>Đặt đúng 3 chồng gạch trên đường chéo: ô <code>(Hàng 1, Cột 1) = 3</code>, ô <code>(Hàng 2, Cột 2) = 2</code>, ô <code>(Hàng 3, Cột 3) = 1</code>, và để trống 6 ô còn lại bằng <code>0</code>: ta dùng đúng <code>3 + 2 + 1 = 6</code> khối mà vẫn thỏa mãn cả hai hình chiếu ⇒ Chốt <code>m = 6</code>.</li>
        <li>Lấy số khối nhiều nhất trừ số khối ít nhất: <code>M − m = 14 − 6 = 8</code> (khối).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bảng <code>14</code> khối <code>[[3,2,1], [2,2,1], [1,1,1]]</code> và bảng <code>6</code> khối <code>[[3,0,0], [0,2,0], [0,0,1]]</code>: cả hai bảng đều có số lớn nhất theo 3 cột là <code>(3, 2, 1)</code> và theo 3 hàng là <code>(3, 2, 1)</code> ✓; từ bảng <code>14</code> khối nếu rút bớt <code>8</code> khối nằm ngoài đường chéo (vốn bị 3 cột đường chéo che bóng) sẽ thu được đúng bảng <code>6</code> khối. Vậy hiệu <code>M − m</code> bằng <b>8</b> khối.</p>
    `
  });

  upgradeExam('109-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi khoan 3 đường hầm vuông <code>2 × 2</code> xuyên chính giữa tâm của khối lập phương <code>4 × 4 × 4</code> từ cả 3 hướng (Trước–Sau, Trái–Phải, Trên–Dưới), ở ngay chính giữa ruột khối là một <b>khoang rỗng <code>2 × 2 × 2</code></b> (nơi 3 mũi khoan giao nhau!). Bao quanh khoang rỗng đó là lớp vỏ khung dày đúng <code>(4 − 2) ÷ 2 = 1 cm</code>, tạo thành <b>6 chiếc cổ hầm ngắn</b> dẫn từ 6 mặt ngoài vào khoang tâm!</li>
        <li><b>Câu hỏi mở đường:</b> Sai lầm lớn nhất của học sinh là tính vách hầm bằng cách lấy <code>3</code> đường hầm nhân với diện tích xung quanh suốt chiều dài <code>4 cm</code> (<code>3 × 4 × 2 × 4 = 96 cm<sup>2</sup></code>) — quên mất ở khoang giao nhau <code>2 × 2 × 2</code> giữa tâm đã bị các mũi khoan đục thông hoàn toàn, không còn bức vách nào ở đó!</li>
        <li><b>Chìa khóa mở bài toán:</b> Chia tổng bề mặt thành 2 phần rời nhau 100%: <b>(1) Phần còn lại trên 6 mặt vỏ ngoài</b> (mỗi mặt <code>4 × 4</code> thủng lỗ <code>2 × 2</code>) cộng với <b>(2) Bốn bức vách bên trong của từng cổ hầm trong 6 cổ hầm sâu <code>1 cm</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính tổng diện tích bề mặt còn lại trên 6 mặt bên ngoài):</b> Khối lập phương đặc ban đầu có <code>6</code> mặt ngoài, mỗi mặt là hình vuông cạnh <code>4 cm</code> có diện tích <code>4 × 4 = 16 cm<sup>2</sup></code>. Ba đường hầm xuyên tâm đục thủng trên mỗi mặt ngoài đúng một cửa sổ hình vuông kích thước <code>2 cm × 2 cm</code> (diện tích lỗ thủng là <code>2 × 2 = 4 cm<sup>2</sup></code>):</p>
      <ul>
        <li>Diện tích sơn còn lại trên <code>1</code> mặt ngoài là: <code>16 − 4 = 12</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Tổng diện tích trên cả <code>6</code> mặt bên ngoài là: <code>6 × 12 = 72</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 2 (Phân tích 6 đoạn cổ hầm sâu <code>1 cm</code> để tính diện tích vách trong và lập công thức tổng):</b> Ở chính giữa khối <code>4 × 4 × 4</code> là buồng giao nhau rỗng kích thước <code>2 × 2 × 2</code>. Từ mỗi cửa sổ trên 6 mặt ngoài đi vào tới buồng rỗng trung tâm là một đoạn cổ hầm có độ sâu đúng bằng bề dày thành khung: <code>(4 − 2) ÷ 2 = 1 cm</code>. Như vậy toàn bộ hệ thống vách bên trong lòng khối được chia khít thành <b><code>6</code> đoạn cổ hầm riêng biệt</b> (không đè mặt lên nhau); mỗi đoạn cổ hầm có <code>4</code> vách hình chữ nhật kích thước <code>2 cm × 1 cm</code>:</p>
      <div class="math-block">S<sub>toàn phần</sub> = 6 × (4<sup>2</sup> − 2<sup>2</sup>) + 6 × [4 × (2 × 1)] = 6 × 12 + 6 × 8 = 72 + 48 = 120 cm<sup>2</sup></div>
      <p><b>Bước 3 (Thực hiện tuần tự các phép tính):</b></p>
      <ul>
        <li>Diện tích 4 vách trong của <code>1</code> cổ hầm: <code>4 × (2 × 1) = 8</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Tổng diện tích vách bên trong của cả <code>6</code> cổ hầm: <code>6 × 8 = 48</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Cộng mặt ngoài và vách trong: <code>72 + 48 = 120</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng độc lập bằng cách đếm số khối đơn vị <code>1 × 1 × 1</code> còn lại: trong <code>64</code> khối nhỏ ban đầu, mũi khoan lấy đi <code>8</code> khối tâm ruột (<code>2×2×2</code>) và <code>6 × 4 = 24</code> khối ở 6 cửa mặt, còn lại đúng <code>64 − 32 = 32</code> khối nhỏ (gồm 8 khối đỉnh góc và 24 khối nằm trên 12 cạnh). Trên mỗi cạnh trong 12 cạnh có 4 khối nối thành hàng thẳng tạo <code>3</code> mối dán (tổng <code>12 × 3 = 36</code> mối dán, mỗi mối che <code>2 cm<sup>2</sup></code>), nên diện tích bề mặt là <code>32 × 6 − 36 × 2 = 192 − 72 = 120 cm<sup>2</sup></code> (khớp 100%!). Vậy tổng diện tích toàn phần là <b>120</b> cm².</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 11 (ID 110): HÌNH KHAI TRIỂN & XÚC XẮC LĂN (110-1 .. 110-4)
     ========================================================================= */

  upgradeExam('110-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một khối lập phương 3D có <code>6</code> mặt vuông chia thành <code>3</code> cặp <i>mặt đối diện</i> song song không bao giờ chạm nhau: <code>(Đáy ↔ Nắp trên)</code>, <code>(Trái ↔ Phải)</code>, <code>(Trước ↔ Sau)</code>. Khi trải phẳng 6 mặt đó ra tờ giấy gọi là <i>hình khai triển</i>. Quy tắc dễ nhớ nhất: <b>3 ô xếp thẳng một hàng hoặc một cột <code>[X] — [Y] — [Z]</code> khi gập vuông góc hai bên lên thì <code>[X]</code> và <code>[Z]</code> (cách nhau 1 ô) luôn đối diện nhau</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Ở hình bậc thang chữ Z này, các ô <code>[1], [2], [6]</code> nằm lệch hàng nên nếu không chọn một mặt làm mốc đứng yên trên bàn mà xoay lơ lửng trong đầu thì rất dễ tưởng nhầm <code>2</code> đối diện <code>5</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Đặt đè cố định ô <b><code>[3]</code> nằm im dưới Mặt Đáy</b> trên mặt bàn, rồi lần lượt gập vuông góc <code>90°</code> các ô kề cạnh dựng lên thành các vách hộp — cả 6 mặt sẽ tự vào đúng chỗ không thể nhầm!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Dùng quy tắc 3 ô thẳng hàng trên Hàng 2 tìm ngay mặt đối diện với <code>3</code>):</b> Quan sát Hàng 2 của tấm bìa có 3 ô nằm thẳng hàng liên tiếp là <code>[3] — [4] — [5]</code>. Ta đặt cố định ô <b><code>[3]</code> làm Mặt Đáy</b> áp sát mặt bàn:</p>
      <ul>
        <li>Ô <code>[4]</code> (gắn bên phải <code>[3]</code>) gập dựng đứng <code>90°</code> lên trở thành <b>Mặt Bên Phải</b>.</li>
        <li>Ô <code>[5]</code> (gắn tiếp bên phải <code>[4]</code>) gập vuông góc thêm <code>90°</code> úp ngang sang trái trở thành <b>Mặt Nắp Trên</b> — song song và đối diện trực tiếp với Mặt Đáy <code>[3]</code>! Suy ra chữ số đối diện với mặt <code>3</code> là <b><code>c = 5</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Gập tiếp các nhánh <code>[6]</code>, <code>[2]</code>, <code>[1]</code> để chốt hai cặp đối diện còn lại và lập kết quả):</b></p>
      <ul>
        <li><b>Xét ô <code>[6]</code></b> (nằm ở Hàng 3 cột 4, gắn vào mép dưới của Mặt Nắp Trên <code>[5]</code>): từ Mặt Nắp Trên cụp vuông góc <code>90°</code> xuống phía dưới, ô <code>[6]</code> che kín <b>Mặt Trước</b> của khối lập phương.</li>
        <li><b>Xét ô <code>[2]</code></b> (nằm ở Hàng 1 cột 2, gắn vào mép trên của Mặt Đáy <code>[3]</code>): từ Mặt Đáy gập dựng đứng <code>90°</code> lên trên, ô <code>[2]</code> che kín <b>Mặt Sau</b> của khối lập phương ⇒ Mặt Sau <code>[2]</code> đối diện với Mặt Trước <code>[6]</code>, suy ra chữ số đối diện với mặt <code>2</code> là <b><code>b = 6</code></b>!</li>
        <li><b>Xét ô <code>[1]</code></b> (gắn bên trái của Mặt Sau <code>[2]</code>): từ Mặt Sau gập vuông góc <code>90°</code> ôm về phía trước, ô <code>[1]</code> che kín <b>Mặt Bên Trái</b> ⇒ Mặt Trái <code>[1]</code> đối diện với Mặt Phải <code>[4]</code>, suy ra chữ số đối diện với mặt <code>1</code> là <b><code>a = 4</code></b>!</li>
      </ul>
      <div class="math-block">1 ↔ 4 (a = 4) ; &nbsp;&nbsp; 2 ↔ 6 (b = 6) ; &nbsp;&nbsp; 3 ↔ 5 (c = 5) &nbsp;⇒&nbsp; Số có 3 chữ số <span class="m-bar">abc</span> = 465</div>
      <p><b>Bước 3 (Ghép đúng thứ tự các chữ số <code>a, b, c</code> theo yêu cầu đề bài):</b> Đề gọi <code>a, b, c</code> lần lượt là mặt đối diện với mặt <code>1</code>, mặt <code>2</code> và mặt <code>3</code>. Thay <code>a = 4</code>, <code>b = 6</code>, <code>c = 5</code> viết liền nhau từ trái sang phải ta được số có 3 chữ số là <code>465</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng phép xoay cạnh chữ L trên giấy phẳng: cạnh dưới của ô <code>[1]</code> và cạnh trái của ô <code>[3]</code> chụm tại góc lõm nên khi gấp 3D sẽ dán trùng nhau; xoay ô <code>[1]</code> xuống sát trái ô <code>[3]</code> tạo thành dãy thẳng hàng <code>[1] — [3] — [4]</code> (cách 1 ô cho <code>1 ↔ 4</code> ✓). Ba cặp <code>(1, 4), (2, 6), (3, 5)</code> phủ kín đủ 6 mặt không trùng không sót. Kết luận số cần tìm là <b>465</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Hiểu nguyên lý "Xoay nhánh chữ L <code>90°</code> trên mặt giấy" không cần tưởng tượng 3D):</b> Trên bất kỳ hình khai triển nào, mỗi khi hai ô vuông tạo với một ô góc một hình góc lõm vuông <code>90°</code> (như cạnh dưới của ô <code>[1]</code> và cạnh trái của ô <code>[3]</code> cùng chụm vào đỉnh góc giữa <code>[2]</code> và <code>[3]</code>), khi gấp lên thành khối 3D thì hai cạnh góc lõm đó luôn <b>chập khít làm một cạnh duy nhất</b>! Vì vậy trên mặt giấy phẳng, ta được phép cắt rời ô <code>[1]</code> khỏi <code>[2]</code> rồi xoay <code>90°</code> dán sang cạnh trái của ô <code>[3]</code> mà vị trí của mặt <code>[1]</code> trên khối lập phương hoàn toàn không thay đổi!</p>
      <p><b>Bước 2 (Áp dụng hai lần xoay để biến toàn bộ chữ Z về các hàng thẳng tắp):</b></p>
      <ul>
        <li>Hàng 2 vốn đã thẳng hàng <code>[3] — [4] — [5]</code> ⇒ Cách 1 ô cho ngay <code>3</code> đối diện <code>5</code> (<b><code>c = 5</code></b>).</li>
        <li>Xoay ô <code>[1]</code> một góc <code>90°</code> ngược chiều kim đồng hồ xuống gắn vào cạnh trái ô <code>[3]</code>, Hàng 2 nối dài thành <code>[1] — [3] — [4] — [5]</code> ⇒ Cách 1 ô cho ngay <code>1</code> đối diện <code>4</code> (<b><code>a = 4</code></b>)!</li>
      </ul>
      <div class="math-block">[1] — [3] — [4] — [5] thẳng hàng &nbsp;⇒&nbsp; 1 ↔ 4 (a = 4), &nbsp; 3 ↔ 5 (c = 5) &nbsp;⇒&nbsp; Còn lại 2 ↔ 6 (b = 6) &nbsp;⇒&nbsp; <b>465</b></div>
      <p><b>Bước 3 (Kết luận):</b> Sáu mặt lập phương chia thành 3 cặp đối diện; đã khóa xong hai cặp <code>(1, 4)</code> và <code>(3, 5)</code> thì hai mặt dư ra cuối cùng bắt buộc đối diện nhau là <code>2 ↔ 6</code> (<code>b = 6</code>), ghép thành số <b>465</b>.</p>
    `
  });

  upgradeExam('110-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> <i>Viên xúc xắc chuẩn</i> có quy luật cố định là <b>tổng số chấm của hai mặt đối diện luôn bằng <code>7</code></b> (<code>1 ↔ 6</code>, <code>2 ↔ 5</code>, <code>3 ↔ 4</code>). Nhờ vậy, ta không cần vẽ hình 3D mà chỉ cần ghi một bộ 3 số <b><code>(Trên, Trước, Phải)</code></b> trên nháp là kiểm soát được toàn bộ 6 mặt (vì mặt <code>Đáy = 7 − Trên</code>, mặt <code>Sau = 7 − Trước</code>, và mặt <code>Trái = 7 − Phải</code>)!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu nhắm mắt tưởng tượng viên xúc xắc lăn 5 bước đổi hướng liên tục (<code>Đông → Đông → Nam → Nam → Đông</code>) mà không ghi chép trạng thái từng bước, tới bước thứ 3 là rất dễ đảo nhầm mặt Trước với mặt Sau!</li>
        <li><b>Chìa khóa mở bài toán:</b> Lăn sang <b>Đông (sang Phải)</b> thì mặt <code>Trước</code> đứng yên làm trục xoay, mặt <code>Trái</code> cũ (<code>7 − Phải</code>) trèo lên làm mặt <code>Trên</code> mới; lăn xuống <b>Nam (ra Trước)</b> thì mặt <code>Phải</code> đứng yên, mặt <code>Sau</code> cũ (<code>7 − Trước</code>) trèo lên làm mặt <code>Trên</code> mới!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập quy tắc chuyển bộ 3 số <code>(Trên, Trước, Phải)</code> cho 1 bước lăn):</b> Vì tổng hai mặt đối diện luôn bằng <code>7</code>, trước mỗi bước lăn ta luôn biết mặt <code>Trái = 7 − Phải</code> và mặt <code>Sau = 7 − Trước</code>:</p>
      <ul>
        <li><b>Lăn <code>1</code> bước sang Đông (đổ sang Phải):</b> Mặt <code>Trước</code> giữ nguyên số chấm; mặt <code>Trái</code> cũ (<code>7 − Phải</code>) lật lên thành mặt <code>Trên</code> mới; mặt <code>Trên</code> cũ đổ sang thành mặt <code>Phải</code> mới.</li>
        <li><b>Lăn <code>1</code> bước xuống Nam (đổ ra Trước):</b> Mặt <code>Phải</code> giữ nguyên số chấm; mặt <code>Sau</code> cũ (<code>7 − Trước</code>) lật lên thành mặt <code>Trên</code> mới; mặt <code>Trên</code> cũ đổ ra thành mặt <code>Trước</code> mới.</li>
      </ul>
      <p><b>Bước 2 (Sơ đồ theo dõi toàn bộ 5 bước lăn từ ô xuất phát):</b> Xuất phát với <code>(Trên, Trước, Phải) = (1, 2, 3)</code>:</p>
      <div class="math-block">(1, 2, 3) →<sup>Đông 1</sup> (4, 2, 1) →<sup>Đông 2</sup> (6, 2, 4) →<sup>Nam 1</sup> (5, 6, 4) →<sup>Nam 2</sup> (1, 5, 4) →<sup>Đông 3</sup> (3, 5, 1)</div>
      <p><b>Bước 3 (Thực hiện tuần tự từng phép tính cộng trừ <code>7</code> qua cả 5 bước không bỏ bước):</b></p>
      <ul>
        <li><b>Bước 1 (sang Đông lần 1 từ <code>(1, 2, 3)</code>):</b> <code>Trước = 2</code> giữ nguyên; <code>Trên mới = 7 − 3 = 4</code>; <code>Phải mới = 1</code> ⇒ Trạng thái <code>(4, 2, 1)</code>.</li>
        <li><b>Bước 2 (sang Đông lần 2 từ <code>(4, 2, 1)</code>):</b> <code>Trước = 2</code> giữ nguyên; <code>Trên mới = 7 − 1 = 6</code>; <code>Phải mới = 4</code> ⇒ Trạng thái <code>(6, 2, 4)</code>.</li>
        <li><b>Bước 3 (xuống Nam lần 1 từ <code>(6, 2, 4)</code>):</b> <code>Phải = 4</code> giữ nguyên; <code>Trên mới = 7 − 2 = 5</code>; <code>Trước mới = 6</code> ⇒ Trạng thái <code>(5, 6, 4)</code>.</li>
        <li><b>Bước 4 (xuống Nam lần 2 từ <code>(5, 6, 4)</code>):</b> <code>Phải = 4</code> giữ nguyên; <code>Trên mới = 7 − 6 = 1</code>; <code>Trước mới = 5</code> ⇒ Trạng thái <code>(1, 5, 4)</code>.</li>
        <li><b>Bước 5 (sang Đông cuối cùng từ <code>(1, 5, 4)</code>):</b> <code>Trước = 5</code> giữ nguyên; <code>Trên mới = 7 − 4 = 3</code>; <code>Phải mới = 1</code> ⇒ Trạng thái cuối tại ô đích là <code>(3, 5, 1)</code>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tính hợp lệ của trạng thái cuối <code>(Trên = 3, Trước = 5, Phải = 1)</code>: ba mặt này thuộc ba cặp đối diện hoàn toàn khác nhau (<code>{3,4}</code>, <code>{2,5}</code>, <code>{1,6}</code> — không bao giờ có hai mặt đối diện cùng xuất hiện trong bộ ba!). Đọc thành phần đầu tiên của <code>(3, 5, 1)</code>, khi dừng lại mặt trên cùng của viên xúc xắc có đúng <b>3</b> chấm.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tuyệt chiêu gộp "2 bước lăn thẳng hàng = Lật úp <code>180°</code>" giải nhẩm cực nhanh):</b> Hãy để ý lộ trình gồm <b>2 bước Đông</b> liên tiếp rồi tới <b>2 bước Nam</b> liên tiếp! Khi một khối hộp lăn <code>2</code> bước liên tiếp theo cùng một hướng, nó vừa lật đúng một nửa vòng (<code>180°</code>): mặt trục xoay giữ nguyên, còn hai cặp mặt kia chỉ đơn giản <b>đổi sang mặt đối diện (lấy <code>7</code> trừ đi)</b>!</p>
      <ul>
        <li><b>Từ xuất phát <code>(Trên = 1, Trước = 2, Phải = 3)</code> lăn gộp 2 bước Đông:</b> Mặt <code>Trước = 2</code> giữ nguyên; <code>Trên</code> và <code>Phải</code> đổi sang mặt đối diện thành <code>Trên = 7 − 1 = 6</code>, <code>Phải = 7 − 3 = 4</code> ⇒ được <code>(6, 2, 4)</code>.</li>
        <li><b>Từ <code>(6, 2, 4)</code> lăn gộp 2 bước Nam:</b> Lần này trục Đông – Tây giữ nguyên nên mặt <b><code>Phải</code> vẫn bằng <code>4</code></b> (kéo theo mặt <code>Trái</code> đang là <code>7 − 4 = 3</code>!), còn <code>Trên</code> đổi thành <code>7 − 6 = 1</code>, <code>Trước</code> thành <code>7 − 2 = 5</code> ⇒ được <code>(1, 5, 4)</code>.</li>
      </ul>
      <div class="math-block">(1, 2, 3) →<sup>Lật 180° Đông</sup> (6, 2, 4) →<sup>Lật 180° Nam</sup> (1, 5, 4) →<sup>1 bước Đông</sup> Mặt Trái (7 − 4 = <b>3</b>) lên Trên!</div>
      <p>Ở bước cuối cùng lăn <code>1</code> nấc sang Đông, mặt <code>Trái</code> (đang có <code>3</code> chấm) lật thẳng lên làm mặt Trên cùng, cho ngay đáp số <b>3</b> chấm!</p>
    `
  });

  upgradeExam('110-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khối lập phương có <code>8</code> đỉnh góc và <code>6</code> mặt chia thành <code>3</code> cặp mặt đối diện song song (<code>Trên–Dưới</code>, <code>Trước–Sau</code>, <code>Trái–Phải</code>). Hai mặt đối diện song song với nhau nên không bao giờ chạm nhau tại đỉnh nào; ngược lại, cứ lấy ra <b><code>1</code> mặt từ cặp Trên–Dưới, <code>1</code> mặt từ cặp Trước–Sau và <code>1</code> mặt từ cặp Trái–Phải</b> thì 3 mặt đó đôi một vuông góc nên chắc chắn chụm lại tại đúng <code>1</code> đỉnh của khối lập phương!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu ngồi gấp khối 3D trong đầu rồi dò thủ công từng đỉnh một trong <code>8</code> đỉnh thì rất dễ sót đỉnh do ô <code>11</code> ở cuối chữ thập cuộn vòng lên đỉnh hộp tạo ra!</li>
        <li><b>Chìa khóa mở bài toán:</b> Dùng quy tắc "cách 1 ô" tìm ngay <b>3 cặp số đối diện</b> trên hình chữ thập, sau đó chỉ cần nhặt <b>con số lớn hơn ở mỗi cặp</b> đem cộng lại là ra ngay tổng lớn nhất tại một đỉnh!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tìm 3 cặp mặt đối diện trên tấm bìa hình chữ thập bằng quy tắc "cách 1 ô"):</b> Khi gấp các ô vuông xếp thẳng hàng thành góc vuông <code>90°</code> nối tiếp, hai ô nằm trên cùng một hàng hoặc cùng một cột mà cách nhau đúng <code>1</code> ô ở giữa sẽ luôn trở thành hai mặt song song đối diện nhau:</p>
      <ul>
        <li><b>Trên cột dọc <code>2 — 5 — 8 — 11</code>:</b> Ô <code>2</code> và ô <code>8</code> cách nhau 1 ô (ô <code>5</code>) nên đối diện nhau → Cặp thứ nhất là <code>{2, 8}</code>.</li>
        <li><b>Vẫn trên cột dọc <code>2 — 5 — 8 — 11</code>:</b> Ô <code>5</code> và ô <code>11</code> cách nhau 1 ô (ô <code>8</code>) nên đối diện nhau → Cặp thứ hai là <code>{5, 11}</code>.</li>
        <li><b>Trên hàng ngang <code>3 — 5 — 7</code>:</b> Hai cánh <code>3</code> và <code>7</code> cách nhau 1 ô (ô <code>5</code>) nên đối diện nhau → Cặp thứ ba là <code>{3, 7}</code>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức tính tổng lớn nhất của 3 mặt chung một đỉnh):</b> Tại mỗi đỉnh của khối lập phương có đúng <code>3</code> mặt gặp nhau; vì không thể có 2 mặt đối diện nào cùng chạm vào một đỉnh, 3 mặt đó phải gồm đúng <code>1</code> số lấy từ <code>{2, 8}</code>, <code>1</code> số lấy từ <code>{5, 11}</code> và <code>1</code> số lấy từ <code>{3, 7}</code> (có cả thảy <code>2 × 2 × 2 = 8</code> bộ ba như vậy, tương ứng khít với <code>8</code> đỉnh của khối lập phương!). Tổng lớn nhất đạt được khi ở cả 3 cặp ta đều chọn số lớn hơn:</p>
      <div class="math-block">Tổng lớn nhất = max(2, 8) + max(5, 11) + max(3, 7) = 8 + 11 + 7 = 26</div>
      <p><b>Bước 3 (Thực hiện phép chọn và cộng tuần tự):</b></p>
      <ul>
        <li>Cặp <code>{2, 8}</code> có <code>8 &gt; 2</code> ⇒ chọn <code>8</code>; &nbsp; Cặp <code>{5, 11}</code> có <code>11 &gt; 5</code> ⇒ chọn <code>11</code>; &nbsp; Cặp <code>{3, 7}</code> có <code>7 &gt; 3</code> ⇒ chọn <code>7</code>.</li>
        <li>Cộng ba con số lớn nhất của ba cặp: <code>8 + 11 + 7 = 19 + 7 = 26</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Gấp thật tấm bìa để kiểm tra đỉnh đó nằm ở đâu: đặt ô <code>5</code> làm Mặt Đáy; gập ô <code>2</code> làm Mặt Sau, ô <code>8</code> làm Mặt Trước, ô <code>3</code> làm Mặt Trái, ô <code>7</code> làm Mặt Phải, còn ô <code>11</code> (nối dưới ô <code>8</code>) gập tiếp từ Mặt Trước úp lên làm Mặt Nắp Trên. Khi đó tại đỉnh góc <b>Trên – Trước – Phải</b>, ba mặt cùng chụm vào đỉnh chính là Mặt Trên (<code>11</code>), Mặt Trước (<code>8</code>) và Mặt Phải (<code>7</code>), cho tổng đúng bằng <code>11 + 8 + 7 = 26</code> ✓! Kết luận giá trị lớn nhất là <b>26</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dựng trực tiếp khối hộp 3D và liệt kê trọn vẹn tổng tại cả 8 đỉnh để kiểm chứng):</b> Đặt cố định ô trung tâm chữ thập <code>[5]</code> nằm dưới <b>Mặt Đáy</b>. Gập 4 cánh quanh <code>[5]</code> dựng đứng lên được: Mặt Sau <code>[2]</code>, Mặt Trước <code>[8]</code>, Mặt Trái <code>[3]</code>, Mặt Phải <code>[7]</code>; ô <code>[11]</code> gắn với <code>[8]</code> cuộn tiếp lên che kín <b>Mặt Trên</b>. Ta tính trực tiếp tổng tại toàn bộ 8 đỉnh (4 đỉnh tầng đáy gắn với mặt <code>5</code> và 4 đỉnh tầng trên gắn với mặt <code>11</code>):</p>
      <ul>
        <li><b>4 đỉnh ở Mặt Đáy (đều chứa số <code>5</code>):</b> Đáy–Sau–Trái: <code>5 + 2 + 3 = 10</code>; Đáy–Sau–Phải: <code>5 + 2 + 7 = 14</code>; Đáy–Trước–Trái: <code>5 + 8 + 3 = 16</code>; Đáy–Trước–Phải: <code>5 + 8 + 7 = 20</code>.</li>
        <li><b>4 đỉnh ở Mặt Trên (đều chứa số <code>11</code>):</b> Trên–Sau–Trái: <code>11 + 2 + 3 = 16</code>; Trên–Sau–Phải: <code>11 + 2 + 7 = 20</code>; Trên–Trước–Trái: <code>11 + 8 + 3 = 22</code>; Trên–Trước–Phải: <code>11 + 8 + 7 = 26</code>.</li>
      </ul>
      <div class="math-block">8 tổng tại 8 đỉnh: {10, 14, 16, 20, 16, 20, 22, 26} &nbsp;⇒&nbsp; Giá trị lớn nhất = <b>26</b></div>
      <p>So sánh cả 8 con số trên, tổng lớn nhất chắc chắn bằng <b>26</b>!</p>
    `
  });

  upgradeExam('110-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Một hình gồm <code>6</code> ô vuông nối cạnh trên giấy chỉ gấp được thành khối lập phương hợp lệ khi sau lúc gập vuông góc <code>90°</code> các nếp gấp, 6 ô vuông đó che phủ vừa khít <b>6 mặt khác nhau</b> (Đáy, Trên, Trước, Sau, Trái, Phải) mà không có 2 ô nào gập đè trùng lên cùng một mặt!</li>
        <li><b>Câu hỏi mở đường:</b> Xung quanh chữ T có tới <code>10</code> ô trắng kề cạnh; nếu mỗi lần tô thử 1 ô lại xoay hình gấp lại từ đầu thì phải tưởng tượng tới 10 khối 3D khác nhau, rất dễ bỏ sót hai ô nằm phía trên hai cánh chữ T là <code>(0, 1)</code> và <code>(0, 3)</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Hãy <b>gấp sẵn 5 ô xanh của hình chữ T trước</b>! Khi đặt ô giữa <code>(2, 2)</code> làm Mặt Đáy, 5 ô xanh đã dựng xong một <b>chiếc hộp hở nắp</b> (đủ Đáy + 4 mặt xung quanh), chỉ thiếu đúng <b>Mặt Nắp Trên</b> — nên ô thứ 6 chỉ việc gắn vào 1 trong 4 mép miệng trên của chiếc hộp đó!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Gấp sẵn 5 ô xanh chữ T thành chiếc hộp vuông hở nắp trên mặt bàn):</b> Trên lưới ô vuông (hàng đánh số từ trên xuống <code>0, 1, 2, 3, 4</code>; cột đánh số từ trái sang phải <code>0, 1, 2, 3, 4</code>), ta giữ cố định ô tâm <b><code>(2, 2)</code> nằm im trên bàn làm Mặt Đáy</b> rồi gập dựng đứng <code>90°</code> bốn ô xanh còn lại:</p>
      <ul>
        <li>Ô <code>(1, 2)</code> (phía trên <code>(2, 2)</code>) dựng đứng lên làm <b>Mặt Sau</b>; từ Mặt Sau đó, hai cánh ngang <code>(1, 1)</code> và <code>(1, 3)</code> gập vuông góc <code>90°</code> ôm vào hai bên hông làm <b>Mặt Trái</b> và <b>Mặt Phải</b>.</li>
        <li>Ô <code>(3, 2)</code> (phía dưới <code>(2, 2)</code>) dựng đứng lên làm <b>Mặt Trước</b>.</li>
      </ul>
      <p>Như vậy 5 ô chữ T đã phủ kín Mặt Đáy và cả 4 mặt xung quanh (Trước, Sau, Trái, Phải), chỉ còn khuyết duy nhất <b>Mặt Nắp Trên</b>!</p>
      <p><b>Bước 2 (Xác định đúng 4 cạnh miệng hộp phía trên để lắp ô nắp thứ 6):</b> Muốn ô trắng thứ 6 khi gập thêm một nếp <code>90°</code> sẽ đậy vừa khít lên Mặt Nắp Trên, ô đó bắt buộc phải gắn trực tiếp vào mép miệng phía trên của một trong bốn mặt bên <code>Mặt Trái (1,1)</code>, <code>Mặt Sau (1,2)</code>, <code>Mặt Phải (1,3)</code> hoặc <code>Mặt Trước (3,2)</code>:</p>
      <div class="math-block">10 ô trắng kề cạnh = 4 ô đậy Mặt Nắp {(0, 1), (0, 2), (0, 3), (4, 2)} + 6 ô gập trùng mặt &nbsp;⇒&nbsp; 4 ô hợp lệ</div>
      <p><b>Bước 3 (Kiểm tra từng ô trong toàn bộ <code>10</code> ô trắng kề cạnh để nhận/loại rõ lý do):</b></p>
      <ul>
        <li><b>Nhóm 1 — Ba ô ở hàng 0 phía trên thanh ngang <code>(0, 1), (0, 2), (0, 3)</code>:</b> lần lượt nối vào mép trên của Mặt Trái <code>(1, 1)</code>, Mặt Sau <code>(1, 2)</code> và Mặt Phải <code>(1, 3)</code> ⇒ khi gập <code>90°</code> vào lòng hộp đều úp khít làm Mặt Nắp Trên → <b>Nhận cả 3 ô</b>!</li>
        <li><b>Nhóm 2 — Một ô ở hàng 4 dưới chân chữ T <code>(4, 2)</code>:</b> nối vào mép ngoài (khi dựng lên chính là mép miệng trên!) của Mặt Trước <code>(3, 2)</code> ⇒ khi gập <code>90°</code> vào lòng hộp cũng úp khít làm Mặt Nắp Trên → <b>Nhận thêm 1 ô</b>!</li>
        <li><b>Nhóm 3 — Sáu ô kề cạnh còn lại (đều bị đè lên mặt đã có → Loại cả 6 ô):</b> Hai ô đầu thanh ngang <code>(1, 0)</code> và <code>(1, 4)</code> khi gập tiếp sẽ vòng ra đè trùng lên Mặt Trước <code>(3, 2)</code>; hai ô hông trái <code>(2, 1), (3, 1)</code> gập lên đè trùng vào Mặt Trái <code>(1, 1)</code>; hai ô hông phải <code>(2, 3), (3, 3)</code> gập lên đè trùng vào Mặt Phải <code>(1, 3)</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra tổng số ô trắng đã xét: <code>3</code> ô Nhóm 1 + <code>1</code> ô Nhóm 2 + <code>6</code> ô Nhóm 3 bằng <code>10</code> ô trắng (đủ 100% cả 10 ô kề cạnh chữ T như đề cho). Số ô hợp lệ là <code>3 + 1 =</code> <b>4</b> ô.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Kiểm tra bằng quy tắc "Không chứa cụm chữ U khép góc <code>2 × 2</code>" và phân loại họ hình khai triển):</b> Trong hình học phẳng Lớp 6, toàn bộ <code>11</code> hình khai triển hợp lệ của khối lập phương chỉ thuộc 4 họ cấu trúc theo số ô trên các dòng song song: họ <code>1 – 4 – 1</code> (6 mẫu), họ <code>2 – 3 – 1</code> (3 mẫu), họ <code>2 – 2 – 2</code> (1 mẫu) và họ <code>3 – 3</code> (1 mẫu). Đặc biệt, hễ trên lưới xuất hiện 3 ô bao quanh một góc vuông tạo hình chữ L/U gắn vào cùng một góc <code>2 × 2</code> (hoặc hai cánh cùng nằm về một phía của trục 4 ô) thì chắc chắn khi gập sẽ đè mặt!</p>
      <ul>
        <li>Nếu chọn <b><code>(0, 2)</code> hoặc <code>(4, 2)</code></b>: cột trục dọc kéo dài thành <code>4</code> ô, còn hai cánh lẻ <code>(1, 1)</code> và <code>(1, 3)</code> nằm ở <b>hai phía trái – phải ngược nhau</b> của trục 4 ô ⇒ Thuộc chuẩn họ chữ thập <b><code>1 – 4 – 1</code></b> (được <code>2</code> ô hợp lệ).</li>
        <li>Nếu chọn <b><code>(0, 1)</code> hoặc <code>(0, 3)</code></b>: nhìn theo cột dọc ta có một cột <code>1</code> ô, một cột giữa <code>3</code> ô và một cột bên <code>2</code> ô nằm lệch phía ⇒ Thuộc chuẩn họ bậc thang <b><code>1 – 3 – 2</code></b> (được thêm <code>2</code> ô hợp lệ).</li>
        <li>Cả <code>6</code> ô trắng còn lại: <code>(2,1), (2,3)</code> tạo ngay khối vuông đặc <code>2 × 2</code> (gập đè mặt); <code>(3,1), (3,3)</code> và <code>(1,0), (1,4)</code> dồn cả hai cánh về cùng một bên của trục (họ <code>0 – 4 – 2</code> hoặc chữ U kẹp hông, chắc chắn đè mặt!).</li>
      </ul>
      <div class="math-block">2 vị trí họ (1–4–1) + 2 vị trí họ (1–3–2) = <b>4</b> ô hợp lệ</div>
      <p>Kết quả kiểm chứng hai cách khớp nhau tuyệt đối: có đúng <b>4</b> ô thỏa mãn!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 12 (ID 103): SƠ ĐỒ VENN & BAO HÀM – LOẠI TRỪ (103-1 .. 103-4)
     ========================================================================= */

  upgradeExam('103-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Để đếm các nhóm học sinh có chồng lấn nhau, ta vẽ hai vòng tròn cắt nhau gọi là <i>Sơ đồ Venn</i>: vòng trái là CLB Toán, vòng phải là CLB Python. Phần ở giữa nơi hai vòng đè lên nhau chứa những bạn <b>học cả hai môn</b> (gọi là <i>phần giao</i>, ký hiệu <code>A ∩ B</code>); còn toàn bộ diện tích gộp của cả hai vòng chứa những bạn <b>học ít nhất một trong hai môn</b> (gọi là <i>phần hợp</i>, ký hiệu <code>A ∪ B</code>).</li>
        <li><b>Câu hỏi mở đường:</b> Tại sao lớp chỉ có <code>40</code> học sinh (trừ <code>5</code> bạn chỉ chơi Cờ vua thì còn <code>35</code> bạn), mà cộng danh sách CLB Toán (<code>25</code>) với CLB Python (<code>22</code>) lại lên tới <code>25 + 22 = 47</code> bạn?</li>
        <li><b>Chìa khóa mở bài toán:</b> Con số <code>47</code> vượt quá <code>35</code> người thực tế chính là bởi mỗi bạn học <b>cả hai CLB</b> có mặt trên cả hai tờ danh sách nên đã được <b>đếm <code>2</code> lần</b>! Lấy <code>47 − 35</code> sẽ ra ngay số bạn bị đếm dôi lần thứ hai đó!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách riêng nhóm đứng ngoài hai vòng Toán – Python để tìm số học sinh của vùng hợp):</b> Cả lớp bồi dưỡng có <code>40</code> học sinh, trong đó có đúng <code>5</code> bạn chỉ tham gia CLB Cờ vua (tức là không tham gia cả Toán lẫn Python, đứng bên ngoài hai vòng tròn Toán và Python). Vậy số học sinh thực tế có tham gia ít nhất một trong hai CLB Toán hoặc Python là: <code>40 − 5 = 35</code> (học sinh).</p>
      <p><b>Bước 2 (Giải thích từ gốc phần dôi ra khi cộng trực tiếp hai danh sách và lập công thức):</b> Khi cộng số bạn trong CLB Toán (<code>25</code> bạn) với số bạn trong CLB Python (<code>22</code> bạn), ta được tổng cộng <code>25 + 22 = 47</code> lượt tên. Trong <code>35</code> học sinh thực tế của hai vòng tròn:</p>
      <ul>
        <li>Mỗi bạn chỉ học riêng Toán hoặc chỉ học riêng Python chỉ xuất hiện đúng <code>1</code> lần.</li>
        <li>Riêng mỗi bạn học <b>đồng thời cả hai CLB Toán và Python</b> xuất hiện tới <code>2</code> lần (<code>1</code> lần ở danh sách Toán, <code>1</code> lần ở danh sách Python), làm tổng số lượt tên dôi thêm đúng <code>1</code> lượt cho mỗi bạn nhóm chung!</li>
      </ul>
      <div class="math-block">Số bạn học cả Toán và Python = (25 + 22) − (40 − 5) = 47 − 35 = 12 (học sinh)</div>
      <p><b>Bước 3 (Tính tường minh số lượng từng nhóm nhỏ trên sơ đồ Venn):</b></p>
      <ul>
        <li>Nhóm học <b>cả Toán và Python</b> (phần giao ở giữa): <code>12</code> học sinh.</li>
        <li>Nhóm học Toán nhưng không học Python: <code>25 − 12 = 13</code> học sinh.</li>
        <li>Nhóm học Python nhưng không học Toán: <code>22 − 12 = 10</code> học sinh.</li>
        <li>Nhóm chỉ tham gia Cờ vua (ngoài Toán và Python): <code>5</code> học sinh.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra 4 nhóm học sinh hoàn toàn tách biệt nhau ở Bước 3: <code>12 + 13 + 10 + 5 = 40</code> học sinh (đúng sĩ số <code>40</code> em ✓); tổng CLB Toán là <code>12 + 13 = 25</code> bạn ✓; tổng CLB Python là <code>12 + 10 = 22</code> bạn ✓. Vậy có chính xác <b>12</b> học sinh tham gia đồng thời cả hai CLB Toán và Python.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Đặt chữ cái ẩn <code>x</code> tại miền giao ở giữa sơ đồ Venn):</b> Gọi <code>x</code> là số học sinh tham gia đồng thời cả hai CLB Toán và Python (điều kiện <code>0 ≤ x ≤ 22</code>). Nhìn trên hai vòng tròn cắt nhau:</p>
      <ul>
        <li>Vì cả vòng tròn Toán có <code>25</code> bạn (gồm phần chung <code>x</code> và phần riêng Toán), nên số bạn học Toán mà không học Python là: <code>25 − x</code> (bạn).</li>
        <li>Vì cả vòng tròn Python có <code>22</code> bạn (gồm phần chung <code>x</code> và phần riêng Python), nên số bạn học Python mà không học Toán là: <code>22 − x</code> (bạn).</li>
        <li>Bên ngoài hai vòng tròn này còn có đúng <code>5</code> bạn chỉ tham gia CLB Cờ vua.</li>
      </ul>
      <p><b>Bước 2 (Cộng 4 miền không chồng lấn cho bằng sĩ số cả lớp <code>40</code> em):</b></p>
      <div class="math-block">(25 − x) + x + (22 − x) + 5 = 40 &nbsp;⇔&nbsp; 25 + 22 − x + 5 = 40 &nbsp;⇔&nbsp; 52 − x = 40</div>
      <p><b>Bước 3 (Giải tìm <code>x</code> và kết luận):</b> Ở vế trái, <code>− x + x</code> tự khử nhau bằng <code>0</code>, chỉ còn một chữ <code>− x</code> đi kèm tổng <code>25 + 22 + 5 = 52</code>. Từ <code>52 − x = 40</code>, ta tính được <code>x = 52 − 40 =</code> <b>12</b> học sinh!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Đếm phần bù — Tìm tất cả những bạn KHÔNG học CLB Toán):</b> Thay vì nhìn cả hai câu lạc bộ cùng lúc, ta chỉ hỏi một câu thật đơn giản: "Trong <code>40</code> học sinh của lớp, có bao nhiêu bạn <b>không tham gia CLB Toán</b>?". Vì CLB Toán có <code>25</code> bạn, nên số học sinh không học Toán của cả lớp là: <code>40 − 25 = 15</code> (học sinh).</p>
      <p><b>Bước 2 (Tách nhóm chỉ học Cờ vua ra khỏi <code>15</code> bạn không học Toán):</b> Những bạn không học Toán (<code>15</code> bạn) chỉ có thể rơi vào hai nhóm: hoặc là cũng không học Python (tức chính là <code>5</code> bạn chỉ tham gia CLB Cờ vua mà đề đã cho!), hoặc là có học CLB Python (nhưng không học Toán). Do đó số bạn học Python mà không học Toán là: <code>15 − 5 = 10</code> (bạn).</p>
      <div class="math-block">Học Python nhưng không học Toán = (40 − 25) − 5 = 10 &nbsp;⇒&nbsp; Học cả Toán và Python = 22 − 10 = <b>12</b></div>
      <p><b>Bước 3 (Suy ra phần chung từ danh sách CLB Python):</b> Toàn bộ CLB Python có <code>22</code> bạn, trừ đi <code>10</code> bạn không học Toán ở trên thì còn lại đúng <code>22 − 10 =</code> <b>12</b> học sinh học đồng thời cả Toán và Python!</p>
    `
  });

  upgradeExam('103-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi đề bài hỏi <i>"có ÍT NHẤT bao nhiêu bạn biết làm đồng thời cả 3 kỹ năng"</i> trong lớp <code>50</code> học sinh, cách suy nghĩ từ gốc dễ nhất là <b>đếm ngược qua số bạn bị thiếu môn</b>! Ví dụ có <code>42</code> bạn biết Scratch trên tổng <code>50</code> bạn, nghĩa là có đúng <code>50 − 42 = 8</code> bạn <b>không biết Scratch</b>. Chỉ cần thiếu 1 môn thôi là bạn đó đã không thuộc nhóm "giỏi đủ cả 3 môn"!</li>
        <li><b>Câu hỏi mở đường:</b> Vì đề không cho số bạn biết từng cặp 2 môn nên nhiều bạn cố vẽ 3 vòng tròn Venn rồi bỏ cuộc vì thấy thiếu quá nhiều con số không giải ra phương trình được!</li>
        <li><b>Chìa khóa mở bài toán:</b> Muốn số bạn giỏi đủ cả 3 môn <b>ít nhất</b>, ta phải làm cho số bạn bị thiếu ít nhất 1 môn <b>đông nhất có thể</b> — bằng cách rải 3 nhóm thiếu Scratch (<code>8</code>), thiếu Python (<code>12</code>), thiếu Robotics (<code>15</code>) vào những học sinh hoàn toàn khác nhau!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính số học sinh KHÔNG biết làm ở từng kỹ năng riêng biệt):</b> Trại hè có tổng cộng <code>50</code> học sinh:</p>
      <ul>
        <li>Có <code>42</code> bạn biết Scratch ⇒ Số bạn <b>không biết Scratch</b> là: <code>50 − 42 = 8</code> (bạn).</li>
        <li>Có <code>38</code> bạn biết Python ⇒ Số bạn <b>không biết Python</b> là: <code>50 − 38 = 12</code> (bạn).</li>
        <li>Có <code>35</code> bạn biết Robotics ⇒ Số bạn <b>không biết Robotics</b> là: <code>50 − 35 = 15</code> (bạn).</li>
      </ul>
      <p><b>Bước 2 (Đánh giá số lượng tối đa học sinh bị thiếu ít nhất 1 kỹ năng và lập công thức):</b> Một học sinh nếu không biết làm đủ cả 3 kỹ năng thì bắt buộc phải nằm trong ít nhất một trong ba danh sách "không biết" ở Bước 1. Tổng số học sinh nằm trong ba danh sách đó sẽ lớn nhất khi không có bạn nào bị ghi tên trùng ở hai danh sách (tức mỗi người trong đó chỉ thiếu đúng 1 kỹ năng): tối đa có <code>8 + 12 + 15 = 35</code> bạn bị thiếu ít nhất 1 kỹ năng. Phần còn lại của lớp <code>50</code> bạn bắt buộc phải biết đủ cả 3 kỹ năng:</p>
      <div class="math-block">Số bạn biết cả 3 kỹ năng ≥ 50 − [(50 − 42) + (50 − 38) + (50 − 35)] = 50 − (8 + 12 + 15) = 50 − 35 = 15</div>
      <p><b>Bước 3 (Chỉ ra bảng phân công thực tế đạt đúng <code>15</code> bạn để chứng minh dấu bằng xảy ra):</b> Trong bài toán tìm giá trị nhỏ nhất, ta cần kiểm tra con số <code>15</code> hoàn toàn sắp xếp được trên <code>50</code> bạn thực tế bằng cách chia lớp thành 4 nhóm rời nhau:</p>
      <ul>
        <li><b>Nhóm 1 (<code>8</code> bạn):</b> chỉ thiếu Scratch (biết cả Python và Robotics).</li>
        <li><b>Nhóm 2 (<code>12</code> bạn):</b> chỉ thiếu Python (biết cả Scratch và Robotics).</li>
        <li><b>Nhóm 3 (<code>15</code> bạn):</b> chỉ thiếu Robotics (biết cả Scratch và Python).</li>
        <li><b>Nhóm 4 (<code>15</code> bạn):</b> không thiếu môn nào — <b>biết làm đủ cả 3 kỹ năng</b>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra trên 4 nhóm vừa dựng: tổng sĩ số <code>8 + 12 + 15 + 15 = 50</code> học sinh ✓; biết Scratch (Nhóm 2 + 3 + 4): <code>12 + 15 + 15 = 42</code> bạn ✓; biết Python (Nhóm 1 + 3 + 4): <code>8 + 15 + 15 = 38</code> bạn ✓; biết Robotics (Nhóm 1 + 2 + 4): <code>8 + 12 + 15 = 35</code> bạn ✓. Vậy có ít nhất <b>15</b> học sinh biết làm đồng thời cả 3 kỹ năng.</p>
    `
  });

  upgradeExam('103-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Muốn tìm một phân số của một số cho trước (ví dụ <span class="m-inline">${frac('3', '5')}</span> của <code>15</code> đôi giày), ta lấy <code>15</code> chia đều làm <code>5</code> phần (<code>15 ÷ 5 = 3</code> đôi) rồi nhân với <code>3</code> phần được <code>9</code> đôi. Còn phân số chỉ tỉ lệ của một nhóm con trong <code>15</code> đôi giày chính là <code>(Số đôi nhóm con) ÷ 15</code> rút gọn đến tối giản!</li>
        <li><b>Câu hỏi mở đường:</b> Bẫy trắc nghiệm cực lớn của câu AMC 8 này là lấy hai phân số nhân nhau: <span class="m-inline">${frac('3', '5')} × ${frac('2', '3')} = ${frac('2', '5')}</span>! Phép nhân đó chỉ đúng khi tỉ lệ Cổ cao ở giày Đỏ và giày Trắng bằng nhau, trong khi đề hỏi <b>giá trị NHỎ NHẤT có thể</b>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Quy ra số đôi cụ thể: có <code>9</code> đôi Đỏ (nên có <code>6</code> đôi Trắng) và <code>10</code> đôi Cổ cao. Muốn có <b>ít giày Đỏ-Cổ cao nhất</b>, hãy đẩy tối đa giày Cổ cao sang nhóm giày màu Trắng (nhét kín hết cả <code>6</code> đôi Trắng làm Cổ cao)!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đổi các phân số trên đề bài ra số đôi giày cụ thể trong tủ <code>15</code> đôi):</b></p>
      <ul>
        <li><b>Theo màu sắc:</b> Số đôi giày màu <b>Đỏ</b> là <span class="m-inline">${frac('3', '5')} × 15 = (15 ÷ 5) × 3 = 9</span> (đôi). Vì phần còn lại màu Trắng nên số đôi giày màu <b>Trắng</b> là <code>15 − 9 = 6</code> (đôi).</li>
        <li><b>Theo kiểu dáng:</b> Số đôi giày kiểu <b>Cổ cao</b> là <span class="m-inline">${frac('2', '3')} × 15 = (15 ÷ 3) × 2 = 10</span> (đôi). Phần còn lại kiểu <b>Cổ thấp</b> là <code>15 − 10 = 5</code> (đôi).</li>
      </ul>
      <p><b>Bước 2 (Tìm số đôi nhỏ nhất vừa màu Đỏ vừa Cổ cao và lập phân số tương ứng):</b> Xét toàn bộ <code>10</code> đôi giày Cổ cao: mỗi đôi trong đó chỉ có thể là màu Trắng hoặc màu Đỏ, nên <code>(Số đôi Đỏ-Cao) + (Số đôi Trắng-Cao) = 10</code>. Muốn số đôi Đỏ-Cao nhỏ nhất thì số đôi Trắng-Cao phải lớn nhất có thể; nhưng cả bộ sưu tập chỉ có tổng cộng <code>6</code> đôi màu Trắng, nên số đôi Trắng-Cao không thể vượt quá <code>6</code> đôi:</p>
      <div class="math-block">Số đôi Đỏ-Cao = 10 − (Số đôi Trắng-Cao) ≥ 10 − 6 = 4 (đôi) &nbsp;⇒&nbsp; Tỉ lệ nhỏ nhất = ${frac('4', '15')}</div>
      <p><b>Bước 3 (Xây dựng cấu hình thực tế đạt đúng <code>4</code> đôi và kiểm tra phân số tối giản):</b></p>
      <ul>
        <li>Cho toàn bộ <code>6</code> đôi màu Trắng đều là kiểu Cổ cao (<code>6</code> đôi Trắng-Cao và <code>0</code> đôi Trắng-Thấp).</li>
        <li>Khi đó <code>10 − 6 = 4</code> đôi Cổ cao còn lại bắt buộc mang màu Đỏ (<code>4</code> đôi Đỏ-Cao), và <code>9 − 4 = 5</code> đôi Đỏ còn lại là kiểu Cổ thấp (<code>5</code> đôi Đỏ-Thấp).</li>
        <li>Phân số biểu diễn <code>4</code> đôi vừa Đỏ vừa Cổ cao trên tổng số <code>15</code> đôi là <span class="m-inline">${frac('4', '15')}</span>. Vì <code>4 = 2 × 2</code> và <code>15 = 3 × 5</code> không có ước nguyên tố chung nào nên <code>4/15</code> đã tối giản hoàn toàn.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bộ <code>15</code> đôi gồm <code>(4 Đỏ-Cao, 5 Đỏ-Thấp, 6 Trắng-Cao, 0 Trắng-Thấp)</code>: tổng <code>4 + 5 + 6 + 0 = 15</code> đôi ✓; giày Đỏ <code>4 + 5 = 9</code> đôi (<code>9/15 = 3/5</code> ✓); giày Cổ cao <code>4 + 6 = 10</code> đôi (<code>10/15 = 2/3</code> ✓). Vậy giá trị nhỏ nhất của phân số cần tìm là <b>${frac('4', '15')}</b> (nhập phân số tối giản là <b>4/15</b>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tính trực tiếp bằng phân số phần bù mà không phụ thuộc vào con số <code>15</code> đôi):</b> Coi toàn bộ bộ sưu tập giày của Jordan là <code>1</code> đơn vị (<code>100%</code>):</p>
      <ul>
        <li>Vì giày màu Đỏ chiếm <span class="m-inline">${frac('3', '5')}</span> bộ sưu tập, nên phần giày màu Trắng chiếm <span class="m-inline">1 − ${frac('3', '5')} = ${frac('2', '5')}</span> bộ sưu tập.</li>
        <li>Giày Cổ cao chiếm <span class="m-inline">${frac('2', '3')}</span> bộ sưu tập. Ngay cả khi toàn bộ nhóm giày màu Trắng (<span class="m-inline">${frac('2', '5')}</span> bộ sưu tập) đều là giày Cổ cao, thì phần giày Cổ cao còn dư ra vẫn bắt buộc phải rơi vào nhóm giày màu Đỏ!</li>
      </ul>
      <div class="math-block">Tỉ lệ Đỏ-Cao nhỏ nhất = ${frac('2', '3')} − ${frac('2', '5')} = ${frac('10 − 6', '15')} = <b>${frac('4', '15')}</b></div>
      <p>Trên tổng số <code>15</code> đôi giày, phân số <span class="m-inline">${frac('4', '15')}</span> ứng với đúng <code>4</code> đôi nguyên dương (hoàn toàn thực hiện được với <code>4</code> Đỏ-Cao, <code>5</code> Đỏ-Thấp và <code>6</code> Trắng-Cao), chốt đáp số <b>4/15</b>!</p>
    `
  });

  upgradeExam('103-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên Sơ đồ Venn <code>3</code> vòng tròn (Toán, Python, Robotics), khi ta lấy <i>tổng danh sách 3 lớp đơn</i> rồi <i>trừ đi tổng danh sách 3 cặp giao đôi</i>, hãy đếm xem một học sinh đăng ký <b>cả 3 lớp</b> đã được tính mấy lần: tên bạn ấy được cộng vào <code>3</code> lần (ở cả 3 lớp), rồi lại bị gạch trừ đi tới <code>3</code> lần (vì bạn ấy nằm trong cả 3 cặp Toán–Python, Python–Robotics, Toán–Robotics)! Kết quả <code>3 − 3 = 0</code> lần (bị xóa mất tên!), nên ta bắt buộc phải <b>cộng bù lại <code>+ x</code></b>!</li>
        <li><b>Câu hỏi mở đường:</b> Có hai chỗ học sinh rất hay trượt chân: một là quên trừ <code>4</code> bạn đứng ngoài khỏi <code>60</code> bạn trước khi lập phương trình; hai là học vẹt công thức nên viết nhầm <code>+ x</code> thành <code>− x</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Tách <code>4</code> bạn không học lớp nào ra trước để chốt vùng hợp 3 vòng tròn có đúng <code>60 − 4 = 56</code> bạn, rồi giải phương trình cân bằng lượt đếm <code>(Tổng 3 lớp) − (Tổng 3 cặp đôi) + x = 56</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách <code>4</code> học sinh đứng ngoài để tìm đúng tổng số học sinh thuộc ít nhất 1 trong 3 lớp):</b> Trại hè Khoa học có tổng cộng <code>60</code> học sinh, trong đó đề bài cho biết có <code>4</code> bạn không học bất kỳ lớp nào trong 3 lớp Toán Tổ hợp, Python, Robotics. Do đó số học sinh thực tế tham gia ít nhất 1 trong 3 lớp (nằm bên trong hợp của 3 vòng tròn) là: <code>60 − 4 = 56</code> (học sinh).</p>
      <p><b>Bước 2 (Kiểm tra lượt đếm từ gốc để lập phương trình cho số bạn học cả 3 lớp <code>x</code>):</b> Gọi <code>x</code> là số học sinh đăng ký học đồng thời cả 3 lớp. Xét phép tính lấy tổng số tên của 3 lớp <code>(32 + 28 + 26)</code> trừ đi tổng số tên của 3 cặp giao đôi <code>(15 + 12 + 14)</code>:</p>
      <ul>
        <li>Mỗi bạn chỉ học đúng <code>1</code> lớp: được cộng <code>1</code> lần, bị trừ <code>0</code> lần ⇒ đã được đếm đúng <code>1</code> lần.</li>
        <li>Mỗi bạn học đúng <code>2</code> lớp: được cộng <code>2</code> lần (ở 2 lớp đó), bị trừ <code>1</code> lần (ở cặp giao của 2 lớp đó) ⇒ <code>2 − 1 = 1</code>, cũng đã được đếm đúng <code>1</code> lần.</li>
        <li>Riêng mỗi bạn trong <code>x</code> bạn học cả <code>3</code> lớp: được cộng <code>3</code> lần (ở cả 3 lớp), nhưng lại bị trừ đi cả <code>3</code> lần (ở cả 3 cặp giao đôi!) ⇒ <code>3 − 3 = 0</code> lần. Vì vậy phải cộng trả lại <code>+ x</code> để đủ đúng <code>56</code> học sinh:</li>
      </ul>
      <div class="math-block">(32 + 28 + 26) − (15 + 12 + 14) + x = 56 &nbsp;⇔&nbsp; 86 − 41 + x = 56 &nbsp;⇔&nbsp; 45 + x = 56</div>
      <p><b>Bước 3 (Thực hiện tuần tự các phép tính tìm <code>x</code> và kiểm tra đủ 7 miền con của 3 vòng tròn):</b></p>
      <ul>
        <li>Tính tổng 3 lớp: <code>32 + 28 + 26 = 86</code>; tính tổng 3 cặp giao đôi: <code>15 + 12 + 14 = 41</code>; lấy hiệu <code>86 − 41 = 45</code>.</li>
        <li>Từ <code>45 + x = 56</code>, thực hiện phép trừ được: <code>x = 56 − 45 = 11</code> (học sinh học đồng thời cả 3 lớp).</li>
        <li>Tính 6 miền còn lại bên trong 3 vòng tròn: Chỉ (Toán &amp; Python): <code>15 − 11 = 4</code>; Chỉ (Python &amp; Robotics): <code>12 − 11 = 1</code>; Chỉ (Toán &amp; Robotics): <code>14 − 11 = 3</code>; Chỉ riêng Toán: <code>32 − (11 + 4 + 3) = 14</code>; Chỉ riêng Python: <code>28 − (11 + 4 + 1) = 12</code>; Chỉ riêng Robotics: <code>26 − (11 + 1 + 3) = 11</code> (tất cả đều không âm hợp lệ!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng tất cả 8 miền tách biệt (7 miền trong + 4 bạn ở ngoài): <code>14 + 12 + 11 + 4 + 1 + 3 + 11 + 4 = 60</code> học sinh (khớp 100% sĩ số <code>60</code> và từng dữ kiện đề bài!). Kết luận có <b>11</b> học sinh học đồng thời cả 3 lớp.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 13 (ID 108): TỔ HỢP XẾP CHỒNG & QUY HOẠCH ĐỘNG (108-1 .. 108-4)
     ========================================================================= */

  upgradeExam('108-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khi cần đặt <code>2</code> đồng xu Bạc giống hệt nhau vào <code>4</code> vị trí tầng (tầng 1, 2, 3, 4, còn lại đặt xu Vàng), ta đếm thế nào cho không trùng? Chọn tầng cho đồng Bạc thứ nhất có <code>4</code> lựa chọn, chọn tầng khác cho đồng Bạc thứ hai còn <code>3</code> lựa chọn (<code>4 × 3 = 12</code>); nhưng vì hai đồng Bạc giống hệt nhau (chọn tầng 1 rồi tầng 2 cũng y hệt chọn tầng 2 rồi tầng 1!), mỗi cặp vị trí bị đếm lặp <code>2</code> lần nên số cách thực tế là <code>(4 × 3) ÷ 2 = 6</code> cách!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu không chia nhóm mà ngồi vẽ tự do từng chồng xu <code>8 mm</code> trên nháp, học sinh rất dễ đếm sót 1–2 mẫu ở nhóm có 2 xu Bạc và ra nhầm <code>11</code> hoặc <code>12</code> cách.</li>
        <li><b>Chìa khóa mở bài toán:</b> Phân loại không trùng nhau theo <b>số lượng đồng xu Bạc <code>s</code></b> (dày <code>3 mm</code>): vì cột cao <code>8 mm</code> còn <code>3 × 3 = 9 &gt; 8</code> nên <code>s</code> chỉ có đúng 3 trường hợp <code>s = 0, 1, 2</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Lập phương trình tổng chiều cao <code>8 mm</code> để chia hết các trường hợp theo số xu Bạc):</b> Gọi <code>s</code> là số đồng xu Bạc (mỗi đồng dày <code>3 mm</code>) và <code>g</code> là số đồng xu Vàng (mỗi đồng dày <code>1 mm</code>) dùng trong cột xu (<code>s ≥ 0, g ≥ 0</code>). Tổng chiều cao cột xu là <code>3 × s + 1 × g = 8</code>. Vì <code>3 × 3 = 9 &gt; 8</code> nên không thể dùng từ <code>3</code> xu Bạc trở lên, chỉ có đúng 3 trường hợp:</p>
      <ul>
        <li><b>Trường hợp 1 (<code>s = 0</code> xu Bạc):</b> <code>g = 8 − 3 × 0 = 8</code> xu Vàng (cột gồm <code>0 + 8 = 8</code> đồng xu).</li>
        <li><b>Trường hợp 2 (<code>s = 1</code> xu Bạc):</b> <code>g = 8 − 3 × 1 = 5</code> xu Vàng (cột gồm <code>1 + 5 = 6</code> đồng xu).</li>
        <li><b>Trường hợp 3 (<code>s = 2</code> xu Bạc):</b> <code>g = 8 − 3 × 2 = 2</code> xu Vàng (cột gồm <code>2 + 2 = 4</code> đồng xu).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức cộng tổng số cách xếp thứ tự từ dưới lên trên):</b></p>
      <div class="math-block">3 × s + g = 8 &nbsp;(s ∈ {0, 1, 2}) &nbsp;⇒&nbsp; Tổng số cách = 1 + 6 + ${frac('4 × 3', '2')} = 1 + 6 + 6 = 13 (cách)</div>
      <p><b>Bước 3 (Đếm chi tiết và liệt kê kiểm chứng từng trường hợp không bỏ bước):</b></p>
      <ul>
        <li><b>Đếm Trường hợp 1 (<code>0</code> Bạc, <code>8</code> Vàng):</b> Cả 8 đồng xu từ đáy lên đỉnh đều là Vàng (<code>VVVVVVVV</code>) ⇒ có đúng <b><code>1</code> cách</b>.</li>
        <li><b>Đếm Trường hợp 2 (<code>1</code> Bạc, <code>5</code> Vàng):</b> Chồng xu có tất cả <code>6</code> vị trí từ dưới lên trên (vị trí 1 đến vị trí 6). Chỉ cần chọn <code>1</code> vị trí trong <code>6</code> vị trí đó để đặt đồng xu Bạc duy nhất (5 vị trí còn lại tự động đặt xu Vàng) ⇒ có đúng <b><code>6</code> cách</b>.</li>
        <li><b>Đếm Trường hợp 3 (<code>2</code> Bạc, <code>2</code> Vàng):</b> Chồng xu có <code>4</code> vị trí (vị trí 1, 2, 3, 4). Chọn <code>2</code> vị trí khác nhau trong <code>4</code> vị trí để đặt 2 xu Bạc giống nhau có <code>(4 × 3) ÷ 2 =</code> <b><code>6</code> cách</b>. (Liệt kê đủ 6 chồng từ dưới lên để chắc chắn 100%: <code>BBVV</code>, <code>BVBV</code>, <code>BVVB</code>, <code>VBBV</code>, <code>VBVB</code>, <code>VVBB</code>).</li>
        <li>Cộng cả 3 trường hợp đôi một rời nhau: <code>1 + 6 + 6 = 13</code> (cách).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra độc lập bằng quy luật cộng dồn từ cột thấp lên cột cao (gọi <code>F(h)</code> là số cách xếp cột cao <code>h</code> mm): <code>F(1) = 1</code> (<code>V</code>), <code>F(2) = 1</code> (<code>VV</code>), <code>F(3) = 2</code> (<code>VVV, B</code>). Với <code>h ≥ 4</code>, xét đồng xu trên cùng là Vàng (<code>1 mm</code>) hay Bạc (<code>3 mm</code>) ta có <code>F(h) = F(h − 1) + F(h − 3)</code> ⇒ tính lần lượt <code>F(4) = 2 + 1 = 3</code>, <code>F(5) = 3 + 1 = 4</code>, <code>F(6) = 4 + 2 = 6</code>, <code>F(7) = 6 + 3 = 9</code>, <code>F(8) = 9 + 4 = 13</code> (khớp tuyệt đối!). Vậy Taylor có <b>13</b> cách xếp.</p>
    `
  });

  upgradeExam('108-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Các <i>số nguyên dương lẻ liên tiếp</i> là dãy số lẻ nối tiếp hơn kém nhau <code>2</code> đơn vị (như <code>5, 7, 9, 11</code>). Khi dãy có một <b>số chẵn</b> các số lẻ liên tiếp, nếu ta ghép từng cặp đầu – cuối đối xứng (như <code>5 + 11 = 16</code> và <code>7 + 9 = 16</code>), thì <i>trung bình cộng</i> của cả dãy chính là <b>số chẵn nằm kẹp ngay chính giữa hai số lẻ trung tâm</b> (ở giữa <code>7</code> và <code>9</code> là số chẵn <code>8</code>, và tổng cả dãy bằng <code>4 × 8 = 32</code>)!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu ngồi thử cộng mò các dãy số lẻ bắt đầu từ <code>1</code>, từ <code>3</code>, từ <code>5</code>, ..., từ <code>29</code> thì vừa mất nhiều thời gian vừa dễ bỏ sót trường hợp dài hoặc ngắn.</li>
        <li><b>Chìa khóa mở bài toán:</b> Vì tổng bằng <code>60</code> là <b>số chẵn</b>, nên số lượng số lẻ <code>k</code> (<code>k ≥ 2</code>) bắt buộc phải là <b>số chẵn</b>, và số trung bình cộng <code>m = 60 ÷ k</code> cũng bắt buộc phải là <b>số chẵn</b> (với <code>m ≥ k</code> để số nhỏ nhất của dãy còn lớn hơn <code>0</code>)!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xác định tính chẵn lẻ của số lượng số hạng <code>k</code> và số trung bình cộng <code>m</code>):</b> Gọi <code>k</code> là số lượng các số nguyên dương lẻ liên tiếp trong tổng (<code>k ≥ 2</code> vì đề yêu cầu "hai hay nhiều số"):</p>
      <ul>
        <li>Nếu <code>k</code> là số lẻ thì tổng của <code>k</code> số lẻ sẽ là một số lẻ (không thể bằng <code>60</code> là số chẵn!). Do đó <b><code>k</code> bắt buộc là số chẵn</b> (<code>k ∈ {2, 4, 6, 8, ...}</code>).</li>
        <li>Khi có <code>k</code> (chẵn) số lẻ liên tiếp đối xứng quanh tâm, hai số lẻ đứng sát tâm nhất có dạng <code>m − 1</code> và <code>m + 1</code>, nên trung bình cộng của cả dãy là <b>số nguyên chẵn <code>m</code></b> và tổng của dãy bằng <code>k × m = 60</code>.</li>
        <li>Từ tâm chẵn <code>m</code> mở rộng sang bên trái <code>k ÷ 2</code> số lẻ, số lẻ nhỏ nhất ở đầu dãy là <code>m − (k − 1)</code>. Vì các số trong tổng phải nguyên dương (<code>≥ 1</code>), ta cần <code>m − (k − 1) ≥ 1 ⇔ m ≥ k</code>.</li>
      </ul>
      <p><b>Bước 2 (Chặn trên số lượng số hạng <code>k</code> để không phải thử lan man):</b></p>
      <div class="math-block">k × m = 60 &nbsp;(k ≥ 2, &nbsp;k chẵn, &nbsp;m chẵn, &nbsp;m ≥ k) &nbsp;⇒&nbsp; k × k ≤ 60 &nbsp;⇒&nbsp; k ∈ {2, 4, 6} &nbsp;⇒&nbsp; 2 cách</div>
      <p><i>Giải thích chặn trên:</i> Vì <code>m ≥ k</code> nên <code>k × k ≤ k × m = 60</code>. Mà <code>7 × 7 = 49 ≤ 60</code> còn <code>8 × 8 = 64 &gt; 60</code>, nên số chẵn <code>k ≥ 2</code> chỉ có đúng <code>3</code> ứng viên để xét là <code>k = 2, 4, 6</code>.</p>
      <p><b>Bước 3 (Xét tuần tự từng trường hợp trong <code>3</code> ứng viên <code>k = 2, 4, 6</code>):</b></p>
      <ul>
        <li><b>Trường hợp <code>k = 2</code>:</b> Tính trung bình cộng <code>m = 60 ÷ 2 = 30</code>. Vì <code>30</code> là số chẵn và <code>30 ≥ 2</code> nên thỏa mãn! Hai số lẻ kẹp sát hai bên <code>30</code> là <code>29</code> và <code>31</code> ⇒ Cách thứ nhất: <b><code>29 + 31 = 60</code></b>.</li>
        <li><b>Trường hợp <code>k = 4</code>:</b> Tính trung bình cộng <code>m = 60 ÷ 4 = 15</code>. Vì <code>15</code> là <b>số lẻ</b> (không phải số chẵn, bốn số lẻ đối xứng quanh 15 sẽ biến thành bốn số chẵn <code>12, 14, 16, 18</code>!) ⇒ <b>Loại</b>.</li>
        <li><b>Trường hợp <code>k = 6</code>:</b> Tính trung bình cộng <code>m = 60 ÷ 6 = 10</code>. Vì <code>10</code> là số chẵn và <code>10 ≥ 6</code> nên thỏa mãn! Ba số lẻ dưới <code>10</code> (<code>5, 7, 9</code>) và ba số lẻ trên <code>10</code> (<code>11, 13, 15</code>) cho Cách thứ hai: <b><code>5 + 7 + 9 + 11 + 13 + 15 = 60</code></b>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra cả hai tổng vừa tìm được: (1) <code>29 + 31 = 60</code> (2 số lẻ dương liên tiếp tăng dần ✓); (2) <code>5 + 7 + 9 + 11 + 13 + 15 = (5 + 15) + (7 + 13) + (9 + 11) = 20 × 3 = 60</code> (6 số lẻ dương liên tiếp tăng dần ✓). Vậy có chính xác <b>2</b> cách viết.</p>
    `
  });

  upgradeExam('108-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Để nhìn rõ điều kiện <i>"không có hai số nào hơn kém nhau đúng <code>10</code> đơn vị"</i>, ta xếp <code>20</code> số thành một bảng gồm <b><code>2</code> hàng và <code>10</code> cột</b>: Hàng trên viết <code>1, 2, 3, ..., 10</code> và ngay thẳng bên dưới mỗi số <code>k</code> viết số <code>k + 10</code> (tức <code>11, 12, 13, ..., 20</code>). Khi đó hai số hơn kém nhau đúng <code>10</code> đơn vị chính là <b>hai số đứng chung một cột dọc</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Có tới <code>252</code> cách chọn 5 số ở hàng trên mà đề bài không hề bắt chọn cố định 5 số nào, lại hỏi một con số tổng duy nhất — nghĩa là tổng này chắc chắn <b>luôn không đổi</b> dù chọn kiểu gì!</li>
        <li><b>Chìa khóa mở bài toán:</b> Cần chọn tổng cộng <code>5 + 5 = 10</code> số trên bảng có đúng <code>10</code> cột, mà không cột nào được lấy cả 2 số ⇒ Bắt buộc <b>mỗi cột từ cột 1 đến cột 10 đều có ĐÚNG 1 số được chọn</b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xếp hai tập số thành bảng 2 hàng × 10 cột theo từng cặp hơn kém nhau <code>10</code>):</b> Ta ghép 20 số đã cho thành <code>10</code> cột dọc thẳng hàng:</p>
      <ul>
        <li>Cột 1 là <code>{1, 11}</code>; &nbsp; Cột 2 là <code>{2, 12}</code>; &nbsp; Cột 3 là <code>{3, 13}</code>; &nbsp; ...; &nbsp; Cột thứ <code>k</code> là <code>{k, k + 10}</code>; &nbsp; ...; &nbsp; Cột 10 là <code>{10, 20}</code>.</li>
        <li>Hai số trong tập <code>{1..20}</code> hơn kém nhau đúng <code>10</code> đơn vị khi và chỉ khi chúng nằm ở <b>cùng một cột</b>. Vậy luật cấm của đề bài có nghĩa là: <i>trên mỗi cột chỉ được chọn nhiều nhất <code>1</code> số</i>!</li>
      </ul>
      <p><b>Bước 2 (Chứng minh mỗi cột góp đúng 1 số và thiết lập công thức tổng bất biến):</b> Tổng số lượng con số phải chọn là <code>5</code> số từ Hàng trên cộng <code>5</code> số từ Hàng dưới, bằng <code>10</code> số. Muốn chọn đủ <code>10</code> số từ <code>10</code> cột mà mỗi cột lấy tối đa <code>1</code> số, bắt buộc <b>mỗi cột trong cả 10 cột từ 1 đến 10 đều phải có đúng <code>1</code> số được chọn</b> (trong đó có đúng <code>5</code> cột lấy số <code>k</code> ở Hàng trên và <code>5</code> cột còn lại lấy số <code>k + 10</code> ở Hàng dưới):</p>
      <div class="math-block">S = (1 + 2 + 3 + ··· + 10) + 5 × 10 = ${frac('(1 + 10) × 10', '2')} + 50 = 55 + 50 = 105</div>
      <p><b>Bước 3 (Thực hiện từng phép tính và giải thích rõ hai phần của tổng):</b></p>
      <ul>
        <li>Ở cột thứ <code>k</code> bất kỳ: nếu cột đó chọn Hàng trên thì đóng góp <code>k</code>; nếu cột đó chọn Hàng dưới thì đóng góp <code>k + 10</code> (tức là vẫn đóng góp phần gốc <code>k</code>, và cộng thêm phần dôi <code>+10</code>).</li>
        <li>Vì đủ cả 10 cột <code>k = 1, 2, ..., 10</code> đều có mặt, tổng các phần gốc luôn bằng: <code>1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 = (1 + 10) × 5 = 55</code>.</li>
        <li>Vì có đúng <code>5</code> cột chọn ở Hàng dưới nên có đúng <code>5</code> lần cộng thêm <code>+10</code>, bằng <code>5 × 10 = 50</code>.</li>
        <li>Cộng lại: <code>S = 55 + 50 = 105</code> (bất biến tuyệt đối với mọi cách chọn hợp lệ!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng hai cách chọn cụ thể: (1) Chọn <code>{1, 2, 3, 4, 5}</code> và <code>{16, 17, 18, 19, 20}</code> (không cặp nào chênh 10) ⇒ Tổng <code>15 + 90 = 105</code> ✓; (2) Chọn <code>{1, 3, 5, 7, 9}</code> và <code>{12, 14, 16, 18, 20}</code> ⇒ Tổng <code>25 + 80 = 105</code> ✓! Vậy tổng của cả 10 số luôn bằng <b>105</b>.</p>
    `
  });

  upgradeExam('108-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Để xếp các vật sao cho <i>không có hai đồng xu Bạc (<code>B</code>) nào nằm sát nhau</i>, ta dùng mẹo <b>"Xếp xu Vàng trước làm vách ngăn tạo khe trống"</b>! Ví dụ có <code>3</code> đồng xu Vàng (<code>V</code>): khi đặt 3 đồng <code>V</code> ra trước thành <code>_ V _ V _ V _</code>, sẽ xuất hiện <b><code>4</code> khe trống</b> (1 khe dưới đáy, 2 khe kẹp giữa các xu Vàng và 1 khe trên đỉnh). Nếu ta nhét mỗi xu Bạc vào một khe khác nhau trong <code>4</code> khe đó, ở giữa hai xu Bạc chắc chắn luôn có ít nhất <code>1</code> xu Vàng ngăn cách!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu đếm tất cả mọi cách xếp cột <code>9 mm</code> rồi mới đi tìm cách trừ các cột có <code>B</code> đè <code>B</code>, học sinh rất dễ nhầm ở trường hợp có tới <code>3</code> xu Bạc cùng chồng lên nhau.</li>
        <li><b>Chìa khóa mở bài toán:</b> Chia trường hợp theo số xu Bạc <code>s</code> trong <code>3 × s + g = 9</code> (<code>s ∈ {0, 1, 2, 3}</code>): <code>s = 3</code> bị loại ngay, còn <code>s = 2, g = 3</code> chỉ cần chọn <code>2</code> khe trong <code>4</code> khe của 3 xu Vàng!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chia các trường hợp theo số đồng xu Bạc <code>s</code> trong cột cao <code>9 mm</code>):</b> Gọi <code>s</code> là số xu Bạc (<code>3 mm</code>) và <code>g</code> là số xu Vàng (<code>1 mm</code>), ta có <code>3 × s + g = 9</code> (với <code>s, g ≥ 0</code>), suy ra <code>s</code> có thể nhận <code>0, 1, 2</code> hoặc <code>3</code>:</p>
      <ul>
        <li><b>Trường hợp 1 (<code>s = 0</code> Bạc, <code>g = 9</code> Vàng):</b> Cả 9 đồng đều là xu Vàng (<code>VVVVVVVVV</code>), không có xu Bạc nào chạm nhau ⇒ có <b><code>1</code> cách</b>.</li>
        <li><b>Trường hợp 2 (<code>s = 1</code> Bạc, <code>g = 6</code> Vàng):</b> Có tất cả <code>1 + 6 = 7</code> vị trí trong chồng; vì chỉ có duy nhất <code>1</code> đồng xu Bạc nên đặt ở đâu cũng không kề xu Bạc nào khác ⇒ có <b><code>7</code> cách</b>.</li>
        <li><b>Trường hợp 4 (<code>s = 3</code> Bạc, <code>g = 0</code> Vàng):</b> Cả 3 đồng xu Bạc buộc phải nằm chồng sát trực tiếp lên nhau (<code>BBB</code>), vi phạm luật cấm ⇒ có <b><code>0</code> cách</b> (loại).</li>
      </ul>
      <p><b>Bước 2 (Đếm Trường hợp 3 có <code>s = 2</code> Bạc, <code>g = 3</code> Vàng bằng kỹ thuật vách ngăn khe trống):</b> Đặt <code>3</code> đồng xu Vàng từ dưới lên trên trước: <code>[Khe 1] — V — [Khe 2] — V — [Khe 3] — V — [Khe 4]</code> (gồm đúng <code>3 + 1 = 4</code> khe hợp lệ). Để hai xu Bạc không chồng trực tiếp lên nhau, ta chọn <code>2</code> khe khác nhau trong <code>4</code> khe này để đặt 2 đồng xu Bạc (mỗi khe 1 đồng), số cách chọn là <code>(4 × 3) ÷ 2 = 6</code> cách:</p>
      <div class="math-block">Tổng số cách hợp lệ = 1 + 7 + ${frac('4 × 3', '2')} + 0 = 1 + 7 + 6 + 0 = 14 (cách)</div>
      <p><b>Bước 3 (Liệt kê tường minh cả <code>6</code> cách của Trường hợp 3 để chắc chắn không trùng, không sót):</b></p>
      <ul>
        <li>Đặt Bạc vào Khe <code>(1, 2)</code> → <code>B V B V V</code>; &nbsp; Khe <code>(1, 3)</code> → <code>B V V B V</code>; &nbsp; Khe <code>(1, 4)</code> → <code>B V V V B</code>;</li>
        <li>Đặt Bạc vào Khe <code>(2, 3)</code> → <code>V B V B V</code>; &nbsp; Khe <code>(2, 4)</code> → <code>V B V V B</code>; &nbsp; Khe <code>(3, 4)</code> → <code>V V B V B</code>.</li>
        <li>Cộng toàn bộ các trường hợp rời nhau: <code>1 + 7 + 6 + 0 = 14</code> (cách).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo Trường hợp 3 bằng phép trừ phần vi phạm: xếp tự do <code>2</code> xu Bạc và <code>3</code> xu Vàng (tổng <code>5</code> vị trí) có <code>(5 × 4) ÷ 2 = 10</code> cách, trong đó có <code>4</code> cách hai xu Bạc dính liền thành cụm <code>BB</code> (<code>BBVVV, VBBVV, VVBBV, VVVBB</code>), trừ đi còn <code>10 − 4 = 6</code> cách hợp lệ (khớp 100%!). Vậy tổng cộng có <b>14</b> cách xếp hợp lệ.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 14 (ID 113): BẤT BIẾN CHẴN LẺ & TRÒ CHƠI NGA (113-1 .. 113-4)
     ========================================================================= */

  upgradeExam('113-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong Toán học, một <i>đại lượng bất biến (hoặc biến đổi cố định)</i> là thứ luôn tuân theo đúng một quy luật không đổi bất chấp người chơi chọn nước đi nào! Hãy cầm 1 tờ giấy xé đôi: trước khi xé có <code>1</code> mảnh, xé xong mảnh đó biến thành <code>2</code> mảnh nhỏ — nghĩa là <b>mỗi lần xé đôi 1 mảnh bất kỳ, tổng số mảnh giấy rời trên bàn luôn tăng thêm đúng <code>2 − 1 = +1</code> mảnh</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Thanh sô-cô-la <code>6 × 8</code> lớn tới <code>48</code> ô với hàng triệu thứ tự bẻ dọc ngang to nhỏ khác nhau; nếu vẽ cây các nhánh lựa chọn của An và Bình thì không bao giờ liệt kê xuể!</li>
        <li><b>Chìa khóa mở bài toán:</b> Bỏ qua hình dạng từng miếng, chỉ đếm <b>tổng số miếng sô-cô-la rời nhau trên bàn</b>: bắt đầu từ <b><code>1</code> miếng</b>, mỗi nhát bẻ tăng đúng <code>+1</code> miếng, và trò chơi chỉ dừng khi tất cả tách rời thành <b><code>48</code> miếng</b> ô đơn <code>1 × 1</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử nghiệm trên thanh sô-cô-la nhỏ <code>2 × 3 = 6</code> ô để tự thấy quy luật từ gốc):</b></p>
      <ul>
        <li>Nếu bẻ ngang trước thành 2 thanh <code>1 × 3</code> (<code>1</code> nhát), rồi mỗi thanh <code>1 × 3</code> bẻ tiếp <code>2</code> nhát thành các ô lẻ: tốn <code>1 + 2 + 2 = 5</code> nhát bẻ.</li>
        <li>Nếu bẻ dọc trước thành 3 thanh <code>2 × 1</code> (<code>2</code> nhát), rồi mỗi thanh <code>2 × 1</code> bẻ đôi <code>1</code> nhát: cũng tốn đúng <code>2 + 1 + 1 + 1 = 5</code> nhát bẻ (tức là <code>6 − 1</code>)!</li>
      </ul>
      <p><b>Bước 2 (Chứng minh mỗi nhát bẻ luôn tăng đúng <code>+1</code> miếng và thiết lập công thức cho thanh <code>6 × 8</code>):</b></p>
      <ul>
        <li><b>Trạng thái lúc bắt đầu:</b> Trên bàn chỉ có đúng <b><code>1</code> miếng</b> sô-cô-la nguyên vẹn (gồm <code>6 × 8 = 48</code> ô nhỏ).</li>
        <li><b>Mỗi nhát bẻ hợp lệ:</b> Người chơi chọn đúng <code>1</code> miếng đang có từ 2 ô trở lên và bẻ dọc theo một rãnh thẳng thành <code>2</code> miếng nhỏ hơn (các miếng khác trên bàn giữ nguyên). Mất đi <code>1</code> miếng cũ và sinh thêm <code>2</code> miếng mới, nên tổng số miếng trên bàn luôn tăng thêm đúng <code>2 − 1 = 1</code> miếng sau mỗi nhát bẻ!</li>
      </ul>
      <div class="math-block">Số miếng lúc đầu = 1 ; &nbsp; Tăng mỗi nhát = +1 ; &nbsp; Số miếng lúc dừng = 6 × 8 = 48 &nbsp;⇒&nbsp; Số nhát bẻ = 48 − 1 = 47</div>
      <p><b>Bước 3 (Giải thích vì sao lúc kết thúc chắc chắn có đúng <code>48</code> miếng và tính số nhát bẻ):</b></p>
      <ul>
        <li>Chừng nào trên bàn vẫn còn một miếng sô-cô-la chứa từ <code>2</code> ô vuông trở lên, giữa các ô của miếng đó vẫn còn rãnh thẳng nên người tới lượt vẫn bẻ tiếp được (ván chơi chưa kết thúc).</li>
        <li>Vậy ván chơi chỉ dừng lại khi mọi miếng trên bàn đều là ô vuông đơn vị <code>1 × 1</code>. Vì tổng số ô vuông nhỏ không bị mất đi đâu nên lúc kết thúc trên bàn bắt buộc có đúng <code>6 × 8 = 48</code> miếng đơn vị <code>1 × 1</code>.</li>
        <li>Từ <code>1</code> miếng ban đầu, mỗi nhát bẻ tăng thêm <code>1</code> miếng để lên tới <code>48</code> miếng, số nhát bẻ bắt buộc là: <code>48 − 1 = 47</code> (nhát bẻ).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng bằng một kịch bản bẻ cụ thể trên thanh <code>6 × 8</code>: bẻ hết <code>7</code> đường rãnh dọc chia thanh lớn thành <code>8</code> thanh đứng <code>6 × 1</code> (mất <code>7</code> nhát); tiếp theo mỗi thanh đứng <code>6 × 1</code> bẻ hết <code>5</code> rãnh ngang (mất <code>8 × 5 = 40</code> nhát); cộng lại đúng <code>7 + 40 = 47</code> nhát ✓! Vậy ván chơi bắt buộc phải trải qua đúng <b>47</b> nhát bẻ.</p>
    `
  });

  upgradeExam('113-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Tính chất <i>bất biến chẵn – lẻ</i> ở Lớp 6 dựa trên quy tắc cực kỳ đơn giản: <b>một số lẻ dù cộng thêm hay trừ đi một số chẵn bao nhiêu lần chăng nữa thì kết quả mãi mãi vẫn là một số lẻ</b> (ví dụ <code>7 − 4 = 3</code>, <code>3 + 2 = 5</code>, <code>5 − 2 = 3</code>... không bao giờ biến thành số chẵn như <code>0</code> được!).</li>
        <li><b>Câu hỏi mở đường:</b> Nếu bạn xếp 7 chiếc cốc ra bàn rồi hì hục lật thử 4 chiếc một lượt, lúc thấy còn 1 chiếc Úp tưởng sắp xong nhưng lật tiếp lại nhảy lên 3 hoặc 5 chiếc Úp — thử mãi không thành mà không có cách chứng minh dứt điểm!</li>
        <li><b>Chìa khóa mở bài toán:</b> Hãy đếm <b>số chiếc cốc đang Úp</b> sau mỗi bước! Nếu trong <code>4</code> chiếc cốc được chọn để lật có <code>a</code> chiếc đang Úp và <code>4 − a</code> chiếc đang Ngửa, thì số cốc Úp thay đổi một lượng là <code>− a + (4 − a) = 4 − 2 × a</code> — luôn luôn là một <b>số chẵn</b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Thử vài lượt lật đầu tiên để quan sát tính lẻ không đổi của số cốc Úp):</b> Lúc đầu trên bàn có <code>7</code> chiếc cốc đang Úp (<code>7</code> là số lẻ) và <code>0</code> chiếc cốc Ngửa:</p>
      <ul>
        <li><b>Lượt 1:</b> Bắt buộc chọn <code>4</code> cốc Úp lật thành Ngửa ⇒ trên bàn còn <code>7 − 4 = 3</code> cốc Úp và <code>4</code> cốc Ngửa (<code>3</code> vẫn là số lẻ).</li>
        <li><b>Lượt 2:</b> Nếu chọn <code>3</code> cốc Úp và <code>1</code> cốc Ngửa để lật thì <code>3</code> cốc Úp thành Ngửa nhưng <code>1</code> cốc Ngửa lại thành Úp ⇒ còn <code>3 − 3 + 1 = 1</code> cốc Úp (<code>1</code> vẫn là số lẻ!); nếu chọn <code>2</code> cốc Úp và <code>2</code> cốc Ngửa ⇒ còn <code>3 − 2 + 2 = 3</code> cốc Úp (vẫn lẻ!).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức biến đổi số cốc Úp <code>U</code> sau một lượt lật tổng quát bất kỳ):</b> Giả sử trước một lượt lật, trên bàn đang có <code>U</code> chiếc cốc Úp. Trong <code>4</code> chiếc cốc bạn chọn ra để lật ở lượt này, gọi <code>a</code> là số chiếc đang Úp (với <code>a ∈ {0, 1, 2, 3, 4}</code>), thì số chiếc còn lại trong 4 chiếc đó đang Ngửa là <code>4 − a</code>. Khi lật ngược đồng thời cả 4 chiếc:</p>
      <ul>
        <li><code>a</code> chiếc đang Úp lật thành Ngửa ⇒ làm số cốc Úp giảm đi <code>a</code>.</li>
        <li><code>4 − a</code> chiếc đang Ngửa lật thành Úp ⇒ làm số cốc Úp tăng thêm <code>4 − a</code>.</li>
      </ul>
      <div class="math-block">U<sub>mới</sub> = U − a + (4 − a) = U + 4 − 2 × a = U + 2 × (2 − a)</div>
      <p><b>Bước 3 (Dùng tính bất biến chẵn – lẻ kết luận bài toán):</b></p>
      <ul>
        <li>Với mọi số nguyên <code>a</code> từ <code>0</code> đến <code>4</code>, đại lượng <code>2 × (2 − a)</code> chia hết cho <code>2</code> nên luôn luôn là một <b>số chẵn</b> (chỉ nhận các giá trị chẵn <code>+4, +2, 0, −2, −4</code>).</li>
        <li>Ban đầu số cốc Úp là <code>U = 7</code> (<b>số lẻ</b>). Vì <code>Số lẻ + Số chẵn = Số lẻ</code>, sau lượt 1, lượt 2, hay sau bất kỳ bao nhiêu lượt lật đi nữa, số cốc đang Úp trên bàn mãi mãi là một <b>số lẻ</b> (chỉ có thể là <code>1, 3, 5</code> hoặc <code>7</code>).</li>
        <li>Trong khi đó, trạng thái "cả 7 chiếc cốc đều Ngửa" đòi hỏi số cốc đang Úp phải bằng <code>0</code> — mà <code>0</code> là <b>số chẵn</b>! Do số lẻ không bao giờ bằng <code>0</code> nên <b>tuyệt đối không thể thực hiện được</b>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại quy ước đề gốc &amp; Kết luận):</b> Đề bài quy ước rõ ràng: <i>"Nếu chứng minh được không thể thực hiện dù qua bao nhiêu bước, hãy nhập đáp số <code>0</code>"</i>. Vậy đáp số chính xác của bài toán là <b>0</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Gán nhãn dấu <code>−1</code> và <code>+1</code> theo phong cách Vòng tròn Toán học Nga):</b> Một cách chứng minh khác cực kỳ gọn đẹp là dùng <i>bất biến của phép nhân dấu</i>. Ta quy ước dán lên mỗi chiếc cốc một tấm thẻ ghi số: nếu chiếc cốc đang <b>Úp</b> thì thẻ ghi số <b><code>−1</code></b>; nếu chiếc cốc đang <b>Ngửa</b> thì thẻ ghi số <b><code>+1</code></b> (mỗi lần lật ngược một chiếc cốc chính là nhân số trên thẻ của nó với <code>−1</code>!):</p>
      <ul>
        <li><b>Lúc bắt đầu:</b> Cả <code>7</code> chiếc cốc đều Úp (gồm bảy thừa số <code>−1</code> nhân với nhau). Vì cứ một cặp hai dấu trừ nhân nhau thành dấu cộng <code>(−1) × (−1) = +1</code>, nên tích của <code>7</code> số lẻ thừa số <code>−1</code> bằng <b><code>−1</code></b>.</li>
        <li><b>Sau mỗi bước lật <code>4</code> chiếc cốc bất kỳ:</b> Có đúng <code>4</code> thừa số trong tích được nhân thêm với <code>−1</code>, nghĩa là toàn bộ tích của 7 chiếc cốc được nhân với <code>(−1) × (−1) × (−1) × (−1) = (+1) × (+1) = +1</code> ⇒ Tích của 7 chiếc cốc <b>giữ nguyên không đổi bằng <code>−1</code> mãi mãi</b>!</li>
      </ul>
      <div class="math-block">Tích ban đầu = −1 (bất biến qua mọi lượt lật 4 cốc) &nbsp;≠&nbsp; Tích khi cả 7 cốc đều Ngửa = +1 &nbsp;⇒&nbsp; Đáp số: <b>0</b></div>
      <p>Vì trạng thái cả 7 cốc đều Ngửa có tích bằng <code>+1</code> (khác <code>−1</code>), điều đó không bao giờ xảy ra được, chốt đáp số quy ước là <b>0</b>!</p>
    `
  });

  upgradeExam('113-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Hãy quan sát điều gì xảy ra với một tổng khi ta <i>đổi một dấu cộng <code>+k</code> thành dấu trừ <code>−k</code></i>: ví dụ đang có <code>1 + 2 + 3 = 6</code>, nếu đổi <code>+2</code> thành <code>−2</code> ta được <code>1 − 2 + 3 = 2</code> — tổng bị giảm đi <code>6 − 2 = 4 = 2 × 2</code> đơn vị (mất <code>k</code> lúc đầu và bị trừ thêm <code>k</code> nữa là giảm <code>2 × k</code>)! Vì <code>2 × k</code> luôn là <b>số chẵn</b>, việc đổi dấu <code>+</code> thành <code>−</code> ở bất kỳ bước nào cũng <b>không làm thay đổi tính chẵn – lẻ của tổng</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Rất nhiều thí sinh đoán vội rằng châu chấu nhảy khéo léo qua trái qua phải thì có thể quay về đứng ngay tại vạch xuất phát <code>0</code>, nên điền nhầm <code>0 cm</code>!</li>
        <li><b>Chìa khóa mở bài toán:</b> Tổng toàn dấu cộng <code>1 + 2 + ··· + 9 = 45</code> là <b>số lẻ</b>, nên vị trí cuối cùng của châu chấu bắt buộc là <b>số lẻ</b> (không thể bằng <code>0</code>, cách <code>0</code> ít nhất <b><code>1 cm</code></b>); sau đó chỉ ra một dãy dấu <code>+ / −</code> cụ thể có tổng bằng <code>1</code> là chốt chặt đáp số!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tính tổng khi nhảy toàn bộ sang phải và phân tích khi có các bước nhảy sang trái):</b> Nếu cả 9 bước chú châu chấu đều nhảy sang bên phải trục số (<code>+1, +2, ..., +9</code>), vị trí cuối cùng của chú là tổng từ <code>1</code> đến <code>9</code>:</p>
      <ul>
        <li>Ghép cặp đầu – cuối: <code>S = 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ((1 + 9) × 9) ÷ 2 = 45</code> (cm).</li>
        <li>Trong một hành trình thực tế bất kỳ, gọi <code>T</code> (cm) là tổng độ dài của tất cả các bước mà chú nhảy sang bên trái (mang dấu <code>−</code>). Khi đó tổng độ dài các bước còn lại mà chú nhảy sang bên phải (mang dấu <code>+</code>) sẽ là <code>45 − T</code> (cm).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập biểu thức vị trí cuối cùng <code>X</code> và chứng minh khoảng cách tới <code>0</code> ít nhất bằng <code>1 cm</code>):</b> Vị trí cuối cùng <code>X</code> trên trục số bằng tổng độ dài nhảy sang phải trừ đi tổng độ dài nhảy sang trái:</p>
      <div class="math-block">X = (45 − T) − T = 45 − 2 × T &nbsp;⇒&nbsp; X luôn là số nguyên lẻ &nbsp;⇒&nbsp; X ≠ 0 &nbsp;⇒&nbsp; Khoảng cách tới 0 ≥ 1 cm</div>
      <p><i>Giải thích rõ:</i> Với mọi số tự nhiên <code>T</code>, tích <code>2 × T</code> luôn là số chẵn; lấy số lẻ <code>45</code> trừ đi số chẵn <code>2 × T</code> luôn cho kết quả <code>X</code> là một <b>số nguyên lẻ</b> (như <code>..., −3, −1, 1, 3, ...</code>). Vì <code>0</code> là số chẵn nên <code>X</code> không bao giờ bằng <code>0</code>; do đó khoảng cách từ <code>X</code> tới vạch <code>0</code> không thể nhỏ hơn <code>1 cm</code>!</p>
      <p><b>Bước 3 (Xây dựng lộ trình nhảy cụ thể để dừng đúng tại vạch <code>X = 1</code>):</b></p>
      <ul>
        <li>Muốn <code>X = 45 − 2 × T = 1</code>, ta giải tìm tổng các bước nhảy sang trái <code>T</code>: <code>2 × T = 45 − 1 = 44 ⇒ T = 44 ÷ 2 = 22</code> (cm).</li>
        <li>Chọn các bước trong <code>{1, 2, ..., 9}</code> cộng lại đúng bằng <code>22</code>: lấy ngay 3 bước lớn <code>9 + 7 + 6 = 22</code> cho nhảy sang trái (<code>−6, −7, −9</code>), và cho 6 bước còn lại <code>{1, 2, 3, 4, 5, 8}</code> nhảy sang phải (<code>+1, +2, +3, +4, +5, +8</code>).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng trực tiếp dãy 9 bước vừa chọn từ mốc <code>0</code>: <code>+1 + 2 + 3 + 4 + 5 − 6 − 7 + 8 − 9 = (1 + 2 + 3 + 4 + 5 + 8) − (6 + 7 + 9) = 23 − 22 = 1</code>! Châu chấu dừng tại vạch <code>1</code>, cách điểm xuất phát <code>0</code> đúng <code>1 cm</code> (đạt mức nhỏ nhất có thể). Kết luận khoảng cách ngắn nhất là <b>1</b> cm.</p>
    `
  });

  upgradeExam('113-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trên bàn cờ vuông <code>5 × 5</code> (<code>25</code> ô), nếu ta tô màu Đen – Trắng xen kẽ như bàn cờ vua theo tính chẵn lẻ của tổng <code>hàng + cột</code>: ô có <code>hàng + cột</code> <b>chẵn</b> (như <code>(1,1)</code> có <code>1+1=2</code>) tô màu <b>Đen</b>, ô có <code>hàng + cột</code> <b>lẻ</b> (như <code>(1,2)</code> có <code>1+2=3</code>) tô màu <b>Trắng</b>, thì cả bàn có <b><code>13</code> ô Đen</b> và chỉ có <b><code>12</code> ô Trắng</b>! Còn Quân Mã nhảy chữ L (<code>1</code> ô chiều này, <code>2</code> ô chiều kia) nên tổng tọa độ thay đổi <code>1 + 2 = 3</code> (lẻ), tức <b>mỗi bước nhảy Mã luôn đổi sang màu ô ngược lại</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Nhiều bạn tưởng bàn cờ có <code>25</code> ô thì Quân Mã có thể đi qua trọn cả <code>25</code> ô; nhưng nếu đi được 25 ô từ ô Trắng <code>(1, 2)</code> thì cần tới <code>13</code> ô Trắng, trong khi cả bàn chỉ có <code>12</code> ô Trắng!</li>
        <li><b>Chìa khóa mở bài toán:</b> Bắt đầu từ ô <b>Trắng <code>(1, 2)</code></b>, đường đi xen kẽ <code>Trắng → Đen → Trắng → Đen...</code> chỉ dùng tối đa hết <code>12</code> ô Trắng kèm <code>12</code> ô Đen (tổng <code>24</code> ô); sau đó chỉ ra 1 đường đi 24 ô cụ thể là xong!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tô màu bàn cờ <code>5 × 5</code> và đếm số lượng ô Đen, ô Trắng):</b> Ta tô màu từng ô <code>(r, c)</code> (hàng <code>r</code>, cột <code>c</code> từ <code>1</code> đến <code>5</code>) theo tổng tọa độ <code>r + c</code>: nếu <code>r + c</code> chẵn thì tô <b>Đen</b>, nếu <code>r + c</code> lẻ thì tô <b>Trắng</b>:</p>
      <ul>
        <li>Ba hàng lẻ (Hàng 1, 3, 5) mỗi hàng có <code>3</code> ô Đen (cột 1, 3, 5) và <code>2</code> ô Trắng (cột 2, 4).</li>
        <li>Hai hàng chẵn (Hàng 2, 4) mỗi hàng có <code>2</code> ô Đen (cột 2, 4) và <code>3</code> ô Trắng (cột 1, 3, 5).</li>
        <li>Tổng cộng cả bàn <code>25</code> ô có: <code>3 × 3 + 2 × 2 = 13</code> <b>ô Đen</b> và <code>3 × 2 + 2 × 3 = 12</code> <b>ô Trắng</b>. Ô xuất phát <code>(1, 2)</code> có <code>1 + 2 = 3</code> (lẻ) nên là <b>ô Trắng</b>.</li>
      </ul>
      <p><b>Bước 2 (Dùng tính chất đổi màu của Quân Mã chứng minh không thể vượt quá <code>24</code> ô):</b> Mỗi bước nhảy hình chữ L của Quân Mã làm một tọa độ thay đổi <code>1</code> đơn vị và tọa độ kia thay đổi <code>2</code> đơn vị, nên tổng <code>r + c</code> thay đổi <code>±1 ± 2</code> (bằng <code>−3, −1, +1</code> hoặc <code>+3</code> — luôn là số lẻ!). Do đó Quân Mã nhảy từ ô Trắng chắc chắn sang ô Đen, từ ô Đen chắc chắn sang ô Trắng. Vì xuất phát tại ô Trắng <code>(1, 2)</code> và không lặp lại ô nào, dãy các ô đi qua bắt buộc xen kẽ:</p>
      <div class="math-block">Trắng<sub>1</sub> → Đen<sub>1</sub> → Trắng<sub>2</sub> → Đen<sub>2</sub> → ··· → Trắng<sub>12</sub> → Đen<sub>12</sub> &nbsp;⇒&nbsp; Tối đa 12 + 12 = 24 (ô)</div>
      <p><i>Giải thích rõ:</i> Vì cả bàn cờ chỉ có tối đa <code>12</code> ô Trắng, sau khi chạm tới ô Đen thứ 12 (<code>Đen<sub>12</sub></code>), muốn đi thêm bước thứ 25 thì Quân Mã bắt buộc phải nhảy vào một ô Trắng thứ 13 — nhưng toàn bộ 12 ô Trắng trên bàn đã đi qua hết rồi! Vậy hành trình dài nhất không thể vượt quá <code>24</code> ô.</p>
      <p><b>Bước 3 (Chỉ ra tường minh một hành trình hợp lệ đi qua đủ <code>24</code> ô từ <code>(1, 2)</code>):</b> Ta dẫn Quân Mã đi lần lượt qua 24 ô phân biệt dưới đây (chỉ bỏ lại duy nhất 1 ô Đen ở góc là <code>(5, 5)</code>):</p>
      <p><code>1:(1,2) → 2:(2,4) → 3:(4,5) → 4:(5,3) → 5:(4,1) → 6:(2,2) → 7:(1,4) → 8:(3,5) → 9:(5,4) → 10:(3,3) → 11:(2,1) → 12:(4,2) → 13:(3,4) → 14:(1,5) → 15:(2,3) → 16:(1,1) → 17:(3,2) → 18:(1,3) → 19:(2,5) → 20:(4,4) → 21:(5,2) → 22:(3,1) → 23:(4,3) → 24:(5,1)</code>.</p>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu cả 23 bước chuyển tiếp trong dãy trên đều đúng luật chữ L (hiệu hàng và hiệu cột luôn là cặp <code>{1, 2}</code>), xuất phát đúng tại <code>(1, 2)</code> và đi qua đúng <code>24</code> ô khác nhau trong 25 ô của bàn <code>5 × 5</code> (thiếu duy nhất <code>(5, 5)</code>). Kết luận hành trình dài nhất đi qua tối đa <b>24</b> ô.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Giải thích bằng mô hình "Ghép cặp hai phe Đen – Trắng" và quy tắc nhảy bám viền):</b> Hãy chia <code>25</code> ô của bàn cờ <code>5 × 5</code> đứng tách riêng sang hai bên: <b>Phe Trắng</b> có <code>12</code> ô (chứa ô xuất phát <code>(1, 2)</code>) và <b>Phe Đen</b> có <code>13</code> ô. Vì Quân Mã không bao giờ nhảy giữa hai ô cùng phe mà luôn phải bước qua lại từ Phe Trắng sang Phe Đen rồi từ Phe Đen về Phe Trắng, ta có thể ghép mỗi bước thứ lẻ với bước thứ chẵn ngay sau nó thành các cặp <code>(1 Trắng, 1 Đen)</code>:</p>
      <ul>
        <li>Cặp 1: <code>(Trắng 1, Đen 1)</code>; Cặp 2: <code>(Trắng 2, Đen 2)</code>; ...; Cặp 12: <code>(Trắng 12, Đen 12)</code> — đến đây Phe Trắng đã cạn sạch cả <code>12</code> ô, nên dù Phe Đen vẫn còn thừa lại <code>13 − 12 = 1</code> ô chưa ai ghé thăm, Quân Mã cũng không thể nào bước sang ô Đen lẻ loi thứ 13 đó được nếu không nhảy qua một ô Trắng cũ!</li>
      </ul>
      <div class="math-block">Phe Trắng = 12 ô, &nbsp; Phe Đen = 13 ô &nbsp;(xuất phát ở Phe Trắng) &nbsp;⇒&nbsp; Tối đa 12 cặp = <b>24</b> ô</div>
      <p>Để tự tay vẽ nhanh lộ trình <code>24</code> ô trên nháp, bạn chỉ cần áp dụng mẹo <i>"ưu tiên nhảy vào các ô ở sát mép bàn cờ trước rồi mới xoắn vào tâm"</i> như dãy <code>(1,2) → (2,4) → (4,5) → (5,3) → (4,1) → ··· → (5,1)</code> là phủ kín dễ dàng đúng <b>24</b> ô!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 15 (ID 111): THUẬT TOÁN CÂN ĐĨA & CÂY TAM PHÂN (111-1 .. 111-4)
     ========================================================================= */

  upgradeExam('111-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Chiếc <i>cân hai đĩa không có quả cân</i> hoạt động bằng cách so sánh hai nhóm có cùng số lượng đồng xu đặt ở đĩa Trái và đĩa Phải (nhóm thứ ba để ở ngoài bàn cân). Mỗi lần cân luôn cho ta <b><code>3</code> khả năng kết quả rõ rệt</b>: (1) Đĩa Trái bốc cao hơn ⇒ xu giả nhẹ nằm ở đĩa Trái; (2) Đĩa Phải bốc cao hơn ⇒ xu giả nhẹ nằm ở đĩa Phải; (3) Hai đĩa thăng bằng ⇒ mọi xu trên cân đều là xu thật, nên xu giả nằm ở <b>nhóm để ngoài bàn cân</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu chia theo thói quen "chia đôi" (<code>13</code> xu đĩa Trái, <code>13</code> xu đĩa Phải, để ngoài <code>1</code> xu), lỡ cân bị nghiêng thì bạn vẫn còn tới <code>13</code> xu nghi vấn và phải mất tới <code>4</code> lần cân mới xong!</li>
        <li><b>Chìa khóa mở bài toán:</b> Vì cân có <code>3</code> nhánh kết quả (Trái – Phải – Ngoài), cách chia tối ưu nhất là <b>chia đều số xu nghi vấn thành <code>3</code> nhóm bằng nhau</b> sau mỗi lượt cân: <code>27 → 9 → 3 → 1</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc vì sao <code>2</code> lần cân không bao giờ đủ trong trường hợp xấu nhất):</b> Ở mỗi lần cân, tập đồng xu đang nghi vấn được chia thành <code>3</code> nhóm (đĩa Trái, đĩa Phải, và để Ngoài). Vì một lần cân chỉ có tối đa <code>3</code> kết quả, nên:</p>
      <ul>
        <li>Với <code>1</code> lần cân chỉ đảm bảo phân biệt được tối đa <code>3</code> đồng xu.</li>
        <li>Với <code>2</code> lần cân chỉ tạo ra tối đa <code>3 × 3 = 9</code> nhánh kết quả khác nhau! Nếu đem <code>27</code> đồng xu chia vào tối đa <code>9</code> nhánh kết quả của 2 lần cân, chắc chắn có ít nhất một nhánh chứa từ <code>27 ÷ 9 = 3</code> đồng xu trở lên (khi rơi vào nhánh xấu nhất này, sau 2 lần cân ta vẫn còn <code>3</code> xu chưa biết đồng nào là giả!). Do đó số lần cân bắt buộc phải <b>lớn hơn hoặc bằng <code>3</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập sơ đồ chia 3 nhóm đều nhau đạt đúng <code>3</code> lần cân):</b></p>
      <div class="math-block">3<sup>2</sup> = 9 &lt; 27 ≤ 3<sup>3</sup> = 27 &nbsp;⇒&nbsp; Chia đều 3 nhóm: 27 → 9 → 3 → 1 &nbsp;⇒&nbsp; Ít nhất 3 lần cân</div>
      <p><b>Bước 3 (Mô tả chi tiết thao tác ở từng lần cân để tìm ra xu giả trong mọi trường hợp):</b></p>
      <ul>
        <li><b>Lần cân 1 (từ <code>27</code> xu xuống <code>9</code> xu):</b> Chia <code>27</code> đồng xu thành 3 nhóm bằng nhau, mỗi nhóm <code>9</code> xu. Đặt Nhóm 1 (<code>9</code> xu) lên đĩa Trái, Nhóm 2 (<code>9</code> xu) lên đĩa Phải, để Nhóm 3 (<code>9</code> xu) ở ngoài. Nếu đĩa Trái nhẹ hơn ⇒ lấy Nhóm 1; nếu đĩa Phải nhẹ hơn ⇒ lấy Nhóm 2; nếu hai đĩa thăng bằng ⇒ lấy Nhóm 3. Sau Lần 1 luôn chỉ còn đúng <b><code>9</code> xu</b> nghi vấn.</li>
        <li><b>Lần cân 2 (từ <code>9</code> xu xuống <code>3</code> xu):</b> Chia <code>9</code> xu nghi vấn thành 3 nhóm nhỏ, mỗi nhóm <code>3</code> xu. Đặt <code>3</code> xu lên đĩa Trái, <code>3</code> xu lên đĩa Phải, để <code>3</code> xu ở ngoài. Áp dụng y hệt quy tắc trên (chọn đĩa nhẹ hơn, hoặc chọn nhóm ngoài nếu thăng bằng), sau Lần 2 luôn chỉ còn đúng <b><code>3</code> xu</b> nghi vấn.</li>
        <li><b>Lần cân 3 (từ <code>3</code> xu xuống <code>1</code> xu giả):</b> Trong <code>3</code> xu cuối, đặt <code>1</code> xu lên đĩa Trái, <code>1</code> xu lên đĩa Phải, để <code>1</code> xu ở ngoài. Đĩa nào nhẹ hơn thì đồng xu đó là giả; nếu thăng bằng thì đồng xu để ngoài chính là đồng xu giả!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Mọi nhánh trong cả 3 trường hợp ở mỗi lần cân đều có kích thước bằng nhau tuyệt đối (<code>9 → 3 → 1</code>), đảm bảo dù đồng xu giả nằm ở bất kỳ đâu trong 27 đồng xu cũng bị chỉ đích danh sau <code>3</code> lần cân (và 2 lần cân không thể đủ). Vậy cần ít nhất <b>3</b> lần cân.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Hiểu quy tắc "Nhóm đông nhất ở trường hợp xấu nhất" mà không cần công thức lạ):</b> Giả sử trước một lần cân ta đang có <code>M</code> đồng xu nghi vấn và chia chúng thành 3 phần <code>A + B + C = M</code> (gồm đĩa Trái, đĩa Phải và phần để Ngoài). Nếu cả ba phần đều nhỏ hơn một số <code>t</code> (tức tối đa là <code>t − 1</code>) thì tổng của chúng không vượt quá <code>3 × (t − 1)</code>. Nói cách khác, khi chia <code>M</code> xu thành 3 nhóm, <b>nhóm đông nhất luôn có số xu ít nhất bằng kết quả phép chia <code>M ÷ 3</code> (nếu chia có dư thì cộng thêm 1 lên số nguyên kế tiếp)</b>! Trong kịch bản xấu nhất, xu giả luôn trốn ở nhóm đông nhất này!</p>
      <p><b>Bước 2 (Theo dõi trường hợp xấu nhất nếu chỉ được cân <code>2</code> lần):</b></p>
      <ul>
        <li>Xuất phát từ <code>27</code> xu: dù Lần cân 1 bạn chia kiểu gì (ví dụ <code>9–9–9</code> hay <code>10–10–7</code> hay <code>8–8–11</code>), nhóm đông nhất sau Lần 1 luôn có <b>ít nhất <code>27 ÷ 3 = 9</code> đồng xu</b>.</li>
        <li>Bước vào Lần cân 2 với ít nhất <code>9</code> xu đó: dù chia kiểu gì, nhóm đông nhất sau Lần 2 vẫn còn <b>ít nhất <code>9 ÷ 3 = 3</code> đồng xu</b> (lớn hơn <code>1</code> đồng xu!). Hết 2 lần cân mà trong tay vẫn cầm 3 đồng xu thì không thể biết chắc chắn đồng nào là giả!</li>
      </ul>
      <div class="math-block">Xấu nhất sau 1 lần ≥ 9 xu &nbsp;⇒&nbsp; Xấu nhất sau 2 lần ≥ 3 xu (&gt; 1) &nbsp;⇒&nbsp; Bắt buộc cần ít nhất <b>3</b> lần cân</div>
      <p><b>Bước 3 (Kết luận):</b> Phải đến Lần cân thứ 3 chia tiếp <code>3 ÷ 3 = 1</code> xu thì nhánh xấu nhất mới thu về đúng 1 xu, kết hợp cách chia <code>9–9–9 → 3–3–3 → 1–1–1</code> chốt đáp số <b>3</b> lần cân.</p>
    `
  });

  upgradeExam('111-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở bài toán tối đa <code>3</code> lần cân, sau khi bạn An thực hiện xong <b>lần cân đầu tiên</b> thì trong tay An chỉ còn lại đúng <b><code>2</code> lần cân</b>! Mà như ta đã biết từ gốc: <code>1</code> lần cân giải quyết được tối đa <code>3</code> viên ngọc, nên <b><code>2</code> lần cân chỉ giải quyết chắc chắn được tối đa <code>3 × 3 = 9</code> viên ngọc</b>!</li>
        <li><b>Câu hỏi mở đường:</b> Rất nhiều bạn quen tay từ bài 27 đồng xu nên chỉ nghĩ ra duy nhất cách đặt <code>k = 9</code> viên mỗi đĩa (chia <code>9 – 9 – 7</code>) và điền đáp số <code>9</code>, bỏ sót mất cách đặt <code>k = 8</code> viên mỗi đĩa (chia <code>8 – 8 – 9</code>) cũng giải gọn trong 3 lần cân!</li>
        <li><b>Chìa khóa mở bài toán:</b> Lần cân 1 chia <code>25</code> viên ngọc thành 3 nhóm: đĩa Trái (<code>k</code> viên), đĩa Phải (<code>k</code> viên) và nhóm Ngoài (<code>25 − 2 × k</code> viên). Để 2 lần cân còn lại chắc chắn thành công trong mọi trường hợp xấu nhất, <b>cả <code>k</code> lẫn <code>25 − 2 × k</code> đều phải nhỏ hơn hoặc bằng <code>9</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Xác định kích thước của cả 3 nhóm ngọc sau lần cân đầu tiên):</b> Ở lần cân thứ nhất, An đặt <code>k</code> viên lên đĩa Trái, đặt <code>k</code> viên lên đĩa Phải (hai đĩa phải có số viên bằng nhau thì khi cân mới so sánh được bên nào chứa viên giả nhẹ hơn), và để ở ngoài bàn cân <code>25 − 2 × k</code> viên ngọc. Tùy theo kết quả lần cân đầu:</p>
      <ul>
        <li>Nếu đĩa Trái bốc cao hơn (nhẹ hơn): viên ngọc giả nằm trong nhóm <b><code>k</code> viên</b> ở đĩa Trái.</li>
        <li>Nếu đĩa Phải bốc cao hơn (nhẹ hơn): viên ngọc giả nằm trong nhóm <b><code>k</code> viên</b> ở đĩa Phải.</li>
        <li>Nếu hai đĩa thăng bằng: viên ngọc giả nằm trong nhóm <b><code>25 − 2 × k</code> viên</b> để ngoài bàn cân.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập hai bất đẳng thức kẹp chặt giá trị của <code>k</code> từ giới hạn <code>9</code> viên của 2 lần cân sau):</b> Sau lần cân đầu tiên, bạn An chỉ còn lại tối đa <code>2</code> lần cân — mà <code>2</code> lần cân trên cân hai đĩa chỉ phân biệt chắc chắn được tối đa <code>3 × 3 = 9</code> viên ngọc (nếu còn từ <code>10</code> viên trở lên, chia 3 phần ở lần 2 sẽ có phần chứa ít nhất <code>4</code> viên, không thể tìm xong ở lần 3!). Vì trường hợp xấu nhất có thể rơi vào bất kỳ nhóm nào trong 3 nhóm trên, cả 3 nhóm đều không được vượt quá <code>9</code> viên:</p>
      <div class="math-block">k ≤ 9 &nbsp;&nbsp;và&nbsp;&nbsp; 25 − 2 × k ≤ 9 &nbsp;⇔&nbsp; 2 × k ≥ 25 − 9 = 16 &nbsp;⇔&nbsp; 8 ≤ k ≤ 9</div>
      <p><b>Bước 3 (Kiểm tra chi tiết cả hai ứng viên <code>k = 8</code> và <code>k = 9</code> rồi tính tổng):</b></p>
      <ul>
        <li>Từ <code>8 ≤ k ≤ 9</code> và <code>k</code> nguyên dương, chỉ có đúng hai giá trị ứng viên là <b><code>k = 8</code></b> và <b><code>k = 9</code></b>.</li>
        <li><b>Thử đủ 3 bước với <code>k = 8</code> (Lần 1 chia <code>8 – 8 – 9</code>):</b> Sau Lần 1 còn <code>8</code> viên hoặc <code>9</code> viên. Ở Lần 2: nếu còn <code>9</code> viên chia <code>3 – 3 – 3</code>; nếu còn <code>8</code> viên chia <code>3 – 3 – 2</code> ⇒ Mọi nhánh sau Lần 2 đều còn không quá <code>3</code> viên, Lần 3 đặt <code>1</code> đấu <code>1</code> (hoặc nếu nhánh <code>2</code> viên thì đặt <code>1</code> đấu <code>1</code>) tìm ra chắc chắn 100%! ⇒ <b>Nhận <code>k = 8</code></b>.</li>
        <li><b>Thử đủ 3 bước với <code>k = 9</code> (Lần 1 chia <code>9 – 9 – 7</code>):</b> Sau Lần 1 còn <code>9</code> viên hoặc <code>7</code> viên. Ở Lần 2: <code>9</code> viên chia <code>3 – 3 – 3</code>; <code>7</code> viên chia <code>3 – 3 – 1</code> ⇒ Mọi nhánh sau Lần 2 đều còn không quá <code>3</code> viên, Lần 3 giải xong 100%! ⇒ <b>Nhận <code>k = 9</code></b>.</li>
        <li>Tính tổng tất cả các giá trị hợp lệ của <code>k</code>: <code>8 + 9 = 17</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra hai giá trị sát ngoài biên để thấy ngay sự thất bại: nếu chọn <code>k = 7</code> (chia <code>7 – 7 – 11</code>) thì khi cân thăng bằng nhóm ngoài còn tới <code>11 &gt; 9</code> viên (thất bại!); nếu chọn <code>k = 10</code> (chia <code>10 – 10 – 5</code>) thì khi cân lệch trên đĩa còn tới <code>10 &gt; 9</code> viên (cũng thất bại!). Vậy chỉ có <code>k = 8</code> và <code>k = 9</code>, cho tổng bằng <b>17</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Lập bảng đối chiếu "Nhánh xấu nhất sau Lần 1" cho các giá trị <code>k</code> từ <code>1</code> đến <code>12</code>):</b> Với <code>25</code> viên ngọc, số viên đặt lên mỗi đĩa <code>k</code> có thể chọn từ <code>1</code> đến <code>12</code> (vì <code>2 × 12 = 24 ≤ 25</code>). Gọi <code>M(k)</code> là số viên ngọc nhiều nhất mà An có thể phải đối mặt sau Lần cân 1 — tức là số lớn hơn giữa <code>k</code> (khi cân lệch) và <code>25 − 2 × k</code> (khi cân thăng bằng):</p>
      <ul>
        <li>Với <code>k ≤ 7</code>: nhóm để ngoài bàn cân có <code>25 − 2 × k ≥ 25 − 14 = 11</code> viên ⇒ <code>M(k) ≥ 11 &gt; 9</code> (vượt quá sức chứa <code>3 × 3 = 9</code> viên của 2 lần cân còn lại → Loại toàn bộ <code>k = 1..7</code>).</li>
        <li>Với <b><code>k = 8</code></b> (chia <code>8, 8, 9</code>): nhánh lớn nhất là <code>M(8) = 9 ≤ 9</code> → <b>Thỏa mãn!</b></li>
        <li>Với <b><code>k = 9</code></b> (chia <code>9, 9, 7</code>): nhánh lớn nhất là <code>M(9) = 9 ≤ 9</code> → <b>Thỏa mãn!</b></li>
        <li>Với <code>k ≥ 10</code> (chia <code>10, 10, 5</code>; <code>11, 11, 3</code>; <code>12, 12, 1</code>): nhánh trên đĩa khi cân lệch có <code>M(k) = k ≥ 10 &gt; 9</code> (vượt quá <code>9</code> viên → Loại toàn bộ <code>k = 10..12</code>).</li>
      </ul>
      <div class="math-block">Chỉ có k = 8 và k = 9 cho nhánh lớn nhất ≤ 9 &nbsp;⇒&nbsp; Tổng = 8 + 9 = <b>17</b></div>
      <p>Cộng hai giá trị duy nhất đạt chuẩn là <code>8 + 9</code> ta thu được đáp số <b>17</b>!</p>
    `
  });

  upgradeExam('111-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Khác với chiếc cân hai đĩa trả về <code>3</code> kết quả, máy đo cáp quang tại hộp kỹ thuật thứ <code>m</code> chỉ trả về đúng <b><code>2</code> kết quả</b>: <code>"CÒN THÔNG"</code> (đoạn đứt nằm ở phần cáp phía sau mốc <code>m</code>) hoặc <code>"MẤT TÍN HIỆU"</code> (đoạn đứt nằm ở phần cáp phía trước mốc <code>m</code>). Vì chỉ chia được thành <code>2</code> phần, cách tìm nhanh nhất là <b>luôn đo ở ngay chính giữa để chia đôi đoạn cáp nghi vấn</b> (trong Tin học gọi là <i>Tìm kiếm nhị phân</i>): <code>1</code> lần đo phân biệt tối đa <code>2</code> đoạn, <code>2</code> lần tối đa <code>2 × 2 = 4</code> đoạn, ..., <code>k</code> lần tối đa <code>2<sup>k</sup></code> đoạn!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu đi đo dò từng ki-lô-mét từ <code>1, 2, 3...</code> thì trường hợp xấu nhất mất tới <code>999</code> lần đo; còn nếu lấy nhầm lũy thừa của <code>3</code> như bài cân xu (ra <code>7</code> lần) là sai ngay vì máy đo chỉ báo 2 trạng thái chứ không có trạng thái thứ 3!</li>
        <li><b>Chìa khóa mở bài toán:</b> Nhân đôi liên tiếp <code>2, 4, 8, 16, 32, 64, 128, 256, 512, 1024</code> để kẹp <code>1000</code> giữa hai lũy thừa liên tiếp của <code>2</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc vì sao <code>9</code> lần đo không thể đảm bảo tìm ra đoạn đứt trong <code>1000</code> đoạn):</b> Tuyến cáp dài <code>1000 km</code> gồm <code>1000</code> đoạn cáp dài <code>1 km</code>, và điểm đứt có thể rơi vào bất kỳ đoạn nào trong <code>1000</code> đoạn đó. Mỗi lần kỹ sư đo tại một hộp kỹ thuật, máy chỉ báo một trong <code>2</code> thông báo (<i>Còn thông</i> hoặc <i>Mất tín hiệu</i>):</p>
      <ul>
        <li>Sau <code>1</code> lần đo, chỉ tạo được tối đa <code>2</code> khả năng kết quả; sau <code>2</code> lần đo tối đa <code>2 × 2 = 4</code> khả năng kết quả...</li>
        <li>Tính lũy thừa của <code>2</code> tới lần thứ <code>9</code>: <code>2<sup>1</sup> = 2</code>, <code>2<sup>2</sup> = 4</code>, <code>2<sup>3</sup> = 8</code>, <code>2<sup>4</sup> = 16</code>, <code>2<sup>5</sup> = 32</code>, <code>2<sup>6</sup> = 64</code>, <code>2<sup>7</sup> = 128</code>, <code>2<sup>8</sup> = 256</code>, <code>2<sup>9</sup> = 512</code>.</li>
        <li>Vì <code>512 &lt; 1000</code>, với <code>9</code> lần đo có tối đa <code>512</code> kịch bản trả lời nhưng có tới <code>1000</code> đoạn cáp khác nhau, nên chắc chắn có trường hợp ít nhất <code>2</code> đoạn cáp cho cùng một chuỗi trả lời (chưa biết đoạn nào đứt!). Vậy cần <b>ít nhất <code>10</code> lần đo</b>.</li>
      </ul>
      <p><b>Bước 2 (So sánh <code>1000</code> với <code>2<sup>9</sup></code> và <code>2<sup>10</sup></code> để chốt cận dưới):</b> Nhân đôi tiếp <code>2<sup>10</sup> = 512 × 2 = 1024</code>:</p>
      <div class="math-block">2<sup>9</sup> = 512 &lt; 1000 ≤ 1024 = 2<sup>10</sup> &nbsp;⇒&nbsp; Số lần đo ít nhất cần thực hiện = 10 (lần đo)</div>
      <p><b>Bước 3 (Trình bày thuật toán chia đôi chính giữa qua đủ <code>10</code> lần đo):</b> Ở mỗi bước, kỹ sư luôn cử tàu ra hộp kỹ thuật nằm chính giữa đoạn cáp đang nghi vấn (nếu số đoạn lẻ như <code>125</code> thì chia <code>62</code> và <code>63</code>). Hãy theo dõi số đoạn cáp nghi vấn còn lại trong trường hợp xấu nhất sau từng lần đo:</p>
      <ul>
        <li><b>Lần 1</b> (đo hộp <code>500</code>, chia <code>500</code> và <code>500</code>) ⇒ còn tối đa <code>500</code> đoạn.</li>
        <li><b>Lần 2</b> (chia <code>250</code> và <code>250</code>) ⇒ còn <code>250</code> đoạn; &nbsp; <b>Lần 3</b> (chia <code>125</code> và <code>125</code>) ⇒ còn <code>125</code> đoạn.</li>
        <li><b>Lần 4</b> (chia <code>62</code> và <code>63</code>) ⇒ xấu nhất còn <code>63</code> đoạn; &nbsp; <b>Lần 5</b> (chia <code>31</code> và <code>32</code>) ⇒ xấu nhất còn <code>32</code> đoạn.</li>
        <li><b>Lần 6 → 7 → 8 → 9 → 10:</b> Chia đôi chẵn liên tiếp: Lần 6 còn <code>16</code> đoạn → Lần 7 còn <code>8</code> đoạn → Lần 8 còn <code>4</code> đoạn → Lần 9 còn <code>2</code> đoạn → <b>Lần 10</b> đo hộp nối giữa <code>2</code> đoạn cuối cùng ⇒ còn đúng <b><code>1</code> đoạn <code>1 km</code></b>!</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ngay cả ở nhánh lẻ xấu nhất (<code>1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1</code>), đúng sau <code>10</code> bước chuyển tiếp phạm vi nghi vấn đã thu về đúng <code>1</code> đoạn cáp dài <code>1 km</code>, trong khi <code>9</code> bước ở trên vẫn còn <code>2</code> đoạn chưa phân biệt được. Kết luận kỹ sư cần thực hiện ít nhất <b>10</b> lần đo.</p>
    `
  });

  upgradeExam('111-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Ở bài này ta <i>chưa biết đồng xu giả nặng hơn hay nhẹ hơn</i>, lại phải kết luận rõ cả hai điều (đồng nào giả VÀ nó nặng hay nhẹ), nên mỗi đồng xu thứ <code>i</code> mang tới <b><code>2</code> kịch bản cần phân biệt</b>: <code>"Xu i giả-nhẹ"</code> (ký hiệu <code>i<sup>−</sup></code>) hoặc <code>"Xu i giả-nặng"</code> (ký hiệu <code>i<sup>+</sup></code>). Với <code>N</code> đồng xu, tổng cộng có <b><code>2 × N</code> kịch bản</b> khác nhau!</li>
        <li><b>Câu hỏi mở đường:</b> Nhiều bạn lấy <code>3 × 3 × 3 = 27</code> nhánh kết quả của 3 lần cân rồi giải <code>2 × N ≤ 27 ⇒ N = 13</code> (<code>26</code> kịch bản) và trả lời nhầm là <code>13</code>! Tại sao <code>13</code> đồng xu lại bế tắc ngay từ Lần cân 1?</li>
        <li><b>Chìa khóa mở bài toán:</b> Lần cân 1 đặt <code>k</code> xu đấu <code>k</code> xu: nếu cân lệch sang một bên thì sinh ra <code>2 × k</code> kịch bản (<code>k</code> xu bên cao có thể nhẹ HOẶC <code>k</code> xu bên thấp có thể nặng), mà 2 lần cân còn lại chỉ có <code>9</code> nhánh nên <code>2 × k ≤ 9 ⇒ k ≤ 4</code>! Còn nhóm để ngoài nếu cả 3 lần cân đều thăng bằng thì không biết nặng hay nhẹ nên chỉ gánh tối đa <code>(9 − 1) ÷ 2 = 4</code> xu ngoài ⇒ Tổng <code>N ≤ 4 + 4 + 4 = 12</code>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc vì sao <code>N</code> không thể lớn hơn <code>12</code> đồng xu):</b> Giả sử ở Lần cân 1, ta đặt <code>k</code> đồng xu lên đĩa Trái, <code>k</code> đồng xu lên đĩa Phải, và để <code>m = N − 2 × k</code> đồng xu ở ngoài bàn cân (sau Lần 1 chỉ còn lại <code>2</code> lần cân, tối đa tạo được <code>3 × 3 = 9</code> nhánh kết quả):</p>
      <ul>
        <li><b>Nếu Lần 1 đĩa Trái cao hơn (nhẹ hơn) đĩa Phải:</b> Lúc này hoặc một trong <code>k</code> xu đĩa Trái là giả-nhẹ (<code>k</code> kịch bản), hoặc một trong <code>k</code> xu đĩa Phải là giả-nặng (<code>k</code> kịch bản) — tổng cộng nhánh này có <b><code>2 × k</code> kịch bản</b>! Vì 2 lần cân sau chỉ có tối đa <code>9</code> nhánh kết quả nên bắt buộc <code>2 × k ≤ 9</code>. Do <code>2 × k</code> là số chẵn nên <code>2 × k ≤ 8</code>, suy ra <b><code>k ≤ 4</code></b>!</li>
        <li><b>Nếu Lần 1 hai đĩa thăng bằng:</b> Đồng xu giả nằm trong <code>m</code> xu ở ngoài (có <b><code>2 × m</code> kịch bản</b>). Trong <code>9</code> nhánh kết quả của 2 lần cân sau, riêng nhánh <i>"cả Lần 2 lẫn Lần 3 đều thăng bằng"</i> có nghĩa là đồng xu giả chưa từng được đặt lên cân lần nào, nên không thể biết nó nặng hay nhẹ! Trừ bỏ nhánh vô dụng đó chỉ còn tối đa <code>9 − 1 = 8</code> nhánh dùng được ⇒ <code>2 × m ≤ 8</code>, suy ra <b><code>m ≤ 4</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Cộng giới hạn tối đa của 3 nhóm để chốt chặn trên <code>N ≤ 12</code>):</b></p>
      <div class="math-block">N = k (đĩa Trái) + k (đĩa Phải) + m (ngoài cân) ≤ 4 + 4 + 4 = 12 (đồng xu)</div>
      <p><b>Bước 3 (Chỉ ra cách cân trọn vẹn 3 lần cho <code>N = 12</code> đồng xu: chia <code>A<sub>1..4</sub>, B<sub>1..4</sub>, C<sub>1..4</sub></code>, Lần 1 cân <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub></code> với <code>B<sub>1</sub>B<sub>2</sub>B<sub>3</sub>B<sub>4</sub></code>):</b></p>
      <ul>
        <li><b>Nhánh 1 — Lần 1 Thăng bằng</b> (xu giả thuộc <code>C<sub>1..4</sub></code>, còn <code>A<sub>1..4</sub>, B<sub>1..4</sub></code> đều là <b>xu thật</b>): <b>Lần 2</b> cân <code>C<sub>1</sub>C<sub>2</sub>C<sub>3</sub></code> với 3 xu thật <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub></code>. Nếu bằng nhau ⇒ <code>C<sub>4</sub></code> giả, <b>Lần 3</b> cân <code>C<sub>4</sub></code> với xu thật <code>A<sub>1</sub></code> biết ngay nặng/nhẹ. Nếu <code>C<sub>1</sub>C<sub>2</sub>C<sub>3</sub></code> nhẹ hơn (biết chắc xu giả là giả-nhẹ trong 3 xu này) ⇒ <b>Lần 3</b> cân <code>C<sub>1</sub></code> với <code>C<sub>2</sub></code> (bên nhẹ là giả; bằng nhau thì <code>C<sub>3</sub></code> giả-nhẹ; tương tự nếu nặng hơn).</li>
        <li><b>Nhánh 2 — Lần 1 Lệch</b> (giả sử <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub> &lt; B<sub>1</sub>B<sub>2</sub>B<sub>3</sub>B<sub>4</sub></code>, còn 8 kịch bản <code>{A<sub>1</sub><sup>−</sup>..A<sub>4</sub><sup>−</sup>, B<sub>1</sub><sup>+</sup>..B<sub>4</sub><sup>+</sup>}</code>, các xu <code>C</code> là thật; nếu <code>&gt;</code> làm đối xứng y hệt): <b>Lần 2</b> tráo chéo đặt <b><code>A<sub>1</sub>A<sub>2</sub>B<sub>1</sub></code> đấu với <code>A<sub>3</sub>B<sub>2</sub>C<sub>1</sub></code></b>:
          <br/>– Nếu Trái <code>&lt;</code> Phải (chỉ còn <code>{A<sub>1</sub><sup>−</sup>, A<sub>2</sub><sup>−</sup>, B<sub>2</sub><sup>+</sup>}</code>): <b>Lần 3</b> cân <code>A<sub>1</sub></code> với <code>A<sub>2</sub></code> (bên nhẹ là giả-nhẹ; bằng nhau thì <code>B<sub>2</sub></code> giả-nặng!).
          <br/>– Nếu Trái <code>&gt;</code> Phải (chỉ còn <code>{B<sub>1</sub><sup>+</sup>, A<sub>3</sub><sup>−</sup>}</code>): <b>Lần 3</b> cân <code>B<sub>1</sub></code> với xu thật <code>C<sub>1</sub></code> (<code>B<sub>1</sub> &gt; C<sub>1</sub></code> thì <code>B<sub>1</sub></code> giả-nặng; bằng nhau thì <code>A<sub>3</sub></code> giả-nhẹ!).
          <br/>– Nếu Trái bằng Phải (chỉ còn 3 xu để ngoài <code>{A<sub>4</sub><sup>−</sup>, B<sub>3</sub><sup>+</sup>, B<sub>4</sub><sup>+</sup>}</code>): <b>Lần 3</b> cân <code>B<sub>3</sub></code> với <code>B<sub>4</sub></code> (bên nặng là giả-nặng; bằng nhau thì <code>A<sub>4</sub></code> giả-nhẹ!).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Mọi kịch bản trong toàn bộ <code>2 × 12 = 24</code> kịch bản (<code>8</code> ở Nhánh 1, <code>8</code> khi Trái <code>&lt;</code> Phải và <code>8</code> khi Trái <code>&gt;</code> Phải) đều xác định duy nhất đồng xu giả lẫn nặng/nhẹ sau đúng 3 lần cân. Vậy giá trị lớn nhất của <code>N</code> là <b>12</b>.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 16 (ID 116): ĐẠI SỐ BOOLE, CỔNG LOGIC & BITWISE (116-1 .. 116-4)
     ========================================================================= */

  upgradeExam('116-1', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Trong mạch máy tính, <code>0</code> là Tắt và <code>1</code> là Bật. Bốn cổng logic hoạt động cực kỳ dễ nhớ: <b><code>NOT</code></b> đảo ngược (<code>NOT 0 = 1</code>, <code>NOT 1 = 0</code>); <b><code>AND</code></b> (Và) đòi <i>cả hai bên cùng bằng <code>1</code></i> mới ra <code>1</code>; <b><code>OR</code></b> (Hoặc) chỉ cần <i>ít nhất một bên bằng <code>1</code></i> là ra <code>1</code>; còn <b><code>XOR</code></b> (Khác nhau) cho ra <code>1</code> khi <i>hai bên khác nhau</i> (<code>0 XOR 1 = 1</code>, <code>1 XOR 0 = 1</code>) và ra <code>0</code> khi hai bên giống nhau!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu ngồi lập bảng tính lần lượt cả <code>8</code> dòng từ <code>(0,0,0)</code> đến <code>(1,1,1)</code> qua từng cổng nhỏ thì tốn thời gian và dễ nhìn nhầm cột khi số công tắc nhiều lên.</li>
        <li><b>Chìa khóa mở bài toán:</b> Nhìn cổng chính nối ở giữa là <b><code>AND</code></b>! Để <code>Y = 1</code>, bắt buộc <b>ngoặc trái <code>(A XOR B) = 1</code></b> (tức <code>A ≠ B</code>) VÀ <b>ngoặc phải <code>(B OR (NOT C)) = 1</code></b> cùng một lúc!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Khóa điều kiện tại cổng <code>AND</code> chính giữa để loại ngay một nửa số trường hợp):</b> Biểu thức đầu ra của đèn LED là <code>Y = (A XOR B) AND (B OR (NOT C))</code>. Theo quy tắc cổng <code>AND</code>, đầu ra <code>Y = 1</code> khi và chỉ khi <b>cả hai cụm ngoặc đều đồng thời bằng <code>1</code></b>:</p>
      <ul>
        <li>Cụm ngoặc trái phải thỏa mãn: <code>A XOR B = 1</code>.</li>
        <li>Cụm ngoặc phải phải thỏa mãn: <code>B OR (NOT C) = 1</code>.</li>
      </ul>
      <p>Theo quy tắc cổng <code>XOR</code> (hai đầu vào khác nhau mới bằng <code>1</code>), điều kiện <code>A XOR B = 1</code> loại sạch các bộ có <code>A = B</code>, chỉ còn đúng <b>2 trường hợp</b> của cặp <code>(A, B)</code> là <code>(A = 0, B = 1)</code> hoặc <code>(A = 1, B = 0)</code>.</p>
      <p><b>Bước 2 (Thiết lập sơ đồ giải tìm <code>C</code> trên 2 trường hợp của <code>(A, B)</code>):</b></p>
      <div class="math-block">Y = 1 &nbsp;⇔&nbsp; [A ≠ B] và [B OR (NOT C) = 1] &nbsp;⇒&nbsp; {(0, 1, 0), &nbsp;(0, 1, 1), &nbsp;(1, 0, 0)} &nbsp;(3 bộ)</div>
      <p><b>Bước 3 (Thay tuần tự từng trường hợp của <code>(A, B)</code> vào ngoặc phải để tìm <code>C ∈ {0, 1}</code>):</b></p>
      <ul>
        <li><b>Trường hợp 1 (<code>A = 0</code> và <code>B = 1</code>):</b> Thay <code>B = 1</code> vào ngoặc phải ta được <code>1 OR (NOT C)</code>. Vì cổng <code>OR</code> chỉ cần có <i>ít nhất một bên bằng <code>1</code></i> là đầu ra chắc chắn bằng <code>1</code>, mà bên trái đã là số <code>1</code> rồi, nên bất kể <code>C = 0</code> hay <code>C = 1</code> ngoặc phải cũng luôn bằng <code>1</code>! Trường hợp này cho ta <b><code>2</code> bộ</b>: <code>(0, 1, 0)</code> và <code>(0, 1, 1)</code>.</li>
        <li><b>Trường hợp 2 (<code>A = 1</code> và <code>B = 0</code>):</b> Thay <code>B = 0</code> vào ngoặc phải ta được <code>0 OR (NOT C) = 1</code>. Vì nhánh đầu đã là <code>0</code>, muốn cổng <code>OR</code> ra <code>1</code> thì nhánh thứ hai bắt buộc phải bằng <code>1</code>, tức <code>NOT C = 1</code>. Mà <code>NOT C = 1</code> chỉ xảy ra khi <b><code>C = 0</code></b> (nếu <code>C = 1</code> thì <code>NOT 1 = 0</code>, cho <code>0 OR 0 = 0</code> → loại). Trường hợp này cho ta <b><code>1</code> bộ</b>: <code>(1, 0, 0)</code>.</li>
        <li>Cộng hai trường hợp rời nhau: <code>2 + 1 = 3</code> (bộ).</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp 3 bộ vào biểu thức <code>Y</code>: với <code>(0, 1, 0)</code> được <code>1 AND (1 OR 1) = 1</code> ✓; với <code>(0, 1, 1)</code> được <code>1 AND (1 OR 0) = 1</code> ✓; với <code>(1, 0, 0)</code> được <code>1 AND (0 OR 1) = 1</code> ✓; riêng bộ <code>(1, 0, 1)</code> cho <code>1 AND (0 OR 0) = 0</code>, và cả 4 bộ có <code>A = B</code> đều cho <code>0 AND (...) = 0</code>. Vậy trong 8 bộ có đúng <b>3</b> bộ làm đèn LED bật sáng.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chia đôi bài toán theo trạng thái của công tắc trung tâm <code>B</code>):</b> Quan sát biểu thức <code>Y = (A XOR B) AND (B OR (NOT C))</code>, ta thấy công tắc <b><code>B</code> xuất hiện ở cả hai ngoặc</b>! Vì vậy cách xét tự nhiên nhất là thử trực tiếp hai trạng thái của riêng công tắc <code>B</code> (<code>B = 1</code> hoặc <code>B = 0</code>):</p>
      <ul>
        <li><b>Khi công tắc <code>B = 1</code>:</b> Ngoặc thứ hai trở thành <code>1 OR (NOT C)</code> — luôn luôn bằng <code>1</code> với mọi giá trị của <code>C</code>! Lúc này để <code>Y = 1</code>, ta chỉ cần ngoặc thứ nhất <code>A XOR 1 = 1</code>, nghĩa là <code>A</code> phải khác <code>1</code> ⇒ bắt buộc <code>A = 0</code>, còn <code>C</code> tự do nhận <code>0</code> hoặc <code>1</code>. Ta thu được <code>2</code> bộ là <code>(0, 1, 0)</code> và <code>(0, 1, 1)</code>.</li>
        <li><b>Khi công tắc <code>B = 0</code>:</b> Ngoặc thứ nhất <code>A XOR 0 = 1</code> ép <code>A</code> phải khác <code>0</code> ⇒ bắt buộc <code>A = 1</code>; đồng thời ngoặc thứ hai <code>0 OR (NOT C) = 1</code> ép <code>NOT C = 1</code> ⇒ bắt buộc <code>C = 0</code>. Ta thu được duy nhất <code>1</code> bộ là <code>(1, 0, 0)</code>.</li>
      </ul>
      <div class="math-block">B = 1 ⇒ A = 0, C ∈ {0, 1} (2 bộ) ; &nbsp;&nbsp; B = 0 ⇒ A = 1, C = 0 (1 bộ) &nbsp;⇒&nbsp; Tổng 2 + 1 = <b>3</b> bộ</div>
      <p><b>Bước 2 (Kết luận):</b> Hai nhánh <code>B = 1</code> và <code>B = 0</code> bao quát trọn vẹn mọi khả năng và không thể trùng nhau, chốt chính xác <b>3</b> bộ làm đèn sáng.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Kiểm chứng trực tiếp trên bảng 8 bộ trạng thái nhị phân <code>000..111</code>):</b> Với 3 công tắc <code>(A, B, C)</code> mỗi công tắc có 2 trạng thái, tổng cộng chỉ có <code>2 × 2 × 2 = 8</code> bộ đầu vào. Ta tách bảng 8 dòng thành hai nửa rất dễ kiểm tra:</p>
      <ul>
        <li><b>Nửa 1 — Bốn bộ có <code>A</code> giống <code>B</code></b> là <code>(0,0,0), (0,0,1), (1,1,0), (1,1,1)</code>: cả 4 bộ này đều có <code>A XOR B = 0</code>, mà <code>0 AND (bất kỳ số nào)</code> cũng bằng <code>0</code> ⇒ cả 4 bộ đều tắt đèn (<code>0</code> bộ sáng).</li>
        <li><b>Nửa 2 — Bốn bộ có <code>A</code> khác <code>B</code></b> (đều có <code>A XOR B = 1</code> nên kết quả bằng đúng ngoặc phải <code>B OR (NOT C)</code>):
          <br/>– Bộ <code>(0, 1, 0)</code>: <code>1 OR (NOT 0) = 1 OR 1 = 1</code> (Sáng ✓);
          <br/>– Bộ <code>(0, 1, 1)</code>: <code>1 OR (NOT 1) = 1 OR 0 = 1</code> (Sáng ✓);
          <br/>– Bộ <code>(1, 0, 0)</code>: <code>0 OR (NOT 0) = 0 OR 1 = 1</code> (Sáng ✓);
          <br/>– Bộ <code>(1, 0, 1)</code>: <code>0 OR (NOT 1) = 0 OR 0 = 0</code> (Tắt ✗).</li>
      </ul>
      <div class="math-block">8 bộ đầu vào = 4 bộ (A = B → tắt) + 1 bộ (1, 0, 1 → tắt) + <b>3</b> bộ bật sáng</div>
      <p><b>Bước 2 (Kết luận):</b> Đếm trực tiếp toàn bộ 8 khả năng xác nhận có chính xác <b>3</b> bộ làm <code>Y = 1</code>.</p>
    `
  });

  upgradeExam('116-2', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Làm thế nào để phá lớp <code>NOT</code> bọc bên ngoài một cổng <code>OR</code> như <code>NOT(X OR Y) = 1</code> thật tự nhiên mà không sợ nhầm? Hãy nhớ từ gốc: <code>NOT(...) = 1</code> nghĩa là ruột bên trong <code>(X OR Y)</code> phải bằng <b><code>0</code></b>! Mà cổng <code>OR</code> (chỉ cần có một số <code>1</code> là bật sáng) <b>chỉ tắt bằng <code>0</code> khi CẢ HAI chân của nó cùng bằng <code>0</code></b> (tức <code>X = 0</code> VÀ <code>Y = 0</code> — đây chính là bản chất đời thường của <i>Định luật De Morgan</i>)!</li>
        <li><b>Câu hỏi mở đường:</b> Có <code>4</code> công tắc sinh ra tới <code>2<sup>4</sup> = 16</code> bộ <code>(A, B, C, D)</code>; nếu lập bảng 16 dòng với hai dấu <code>NOT</code> lồng nhau thì vừa lâu vừa rất dễ lật nhầm bit!</li>
        <li><b>Chìa khóa mở bài toán:</b> Cổng chính ở giữa là <code>AND</code> chia mạch thành 2 cụm biến hoàn toàn tách rời: cụm trái chỉ chứa <code>(A, B)</code>, cụm phải chỉ chứa <code>(C, D)</code> — đếm số cặp hợp lệ ở từng bên rồi <b>nhân lại</b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Tách điều kiện <code>F = 1</code> tại cổng <code>AND</code> trung tâm thành hai cụm độc lập):</b> Mạch có biểu thức <code>F = [NOT((NOT A) OR B)] AND (C OR D)</code>. Để cổng <code>AND</code> ở giữa cho ra <code>F = 1</code>, cả cụm bên trái lẫn cụm bên phải đều phải đồng thời bằng <code>1</code>:</p>
      <ul>
        <li><b>Điều kiện 1 (chỉ gồm hai công tắc <code>A, B</code>):</b> <code>NOT((NOT A) OR B) = 1</code>.</li>
        <li><b>Điều kiện 2 (chỉ gồm hai công tắc <code>C, D</code>):</b> <code>C OR D = 1</code>.</li>
      </ul>
      <p><b>Bước 2 (Giải từng điều kiện từ gốc cổng logic và lập phép nhân số cách chọn):</b></p>
      <ul>
        <li><b>Giải Điều kiện 1:</b> Muốn <code>NOT((NOT A) OR B) = 1</code> thì phần nằm bên trong ngoặc của <code>NOT</code> phải bằng <code>0</code>, tức là <code>(NOT A) OR B = 0</code>. Vì phép <code>OR</code> chỉ bằng <code>0</code> khi <b>cả hai đầu vào của nó đều bằng <code>0</code></b>, ta bắt buộc có đồng thời <code>NOT A = 0</code> (suy ra <b><code>A = 1</code></b>) và <b><code>B = 0</code></b>! Như vậy cặp <code>(A, B)</code> chỉ có <b>duy nhất <code>1</code> cách chọn</b> là <code>(1, 0)</code>.</li>
        <li><b>Giải Điều kiện 2:</b> Hai công tắc <code>(C, D)</code> có tất cả <code>2 × 2 = 4</code> cặp trạng thái là <code>(0, 0), (0, 1), (1, 0), (1, 1)</code>. Trong đó chỉ có <code>(0, 0)</code> cho <code>0 OR 0 = 0</code> (loại), còn lại cả <b><code>3</code> cặp</b> <code>(0, 1), (1, 0), (1, 1)</code> đều có ít nhất một số <code>1</code> nên đều cho <code>C OR D = 1</code>!</li>
      </ul>
      <div class="math-block">(A, B) ∈ {(1, 0)} (1 cách) &nbsp;×&nbsp; (C, D) ∈ {(0, 1), (1, 0), (1, 1)} (3 cách) &nbsp;⇒&nbsp; 1 × 3 = 3 (bộ)</div>
      <p><b>Bước 3 (Ghép bằng quy tắc nhân để liệt kê đủ các bộ 4 số <code>(A, B, C, D)</code>):</b></p>
      <ul>
        <li>Ghép cặp duy nhất <code>(A, B) = (1, 0)</code> lần lượt với 3 cặp <code>(C, D)</code> hợp lệ, ta thu được đúng <code>1 × 3 = 3</code> bộ trạng thái là: <code>(1, 0, 0, 1)</code>, <code>(1, 0, 1, 0)</code> và <code>(1, 0, 1, 1)</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên đề gốc: khi <code>(A, B) = (1, 0)</code>, ta tính từ trong ra ngoài: <code>NOT A = NOT 1 = 0</code> → <code>0 OR B = 0 OR 0 = 0</code> → <code>NOT(0) = 1</code> ✓; kết hợp với <code>C OR D = 1</code> ở cả 3 cặp trên cho <code>1 AND 1 = 1</code> ✓ (12 bộ có <code>(A, B) ≠ (1, 0)</code> làm cụm trái bằng <code>0</code>, còn bộ <code>(1, 0, 0, 0)</code> làm cụm phải bằng <code>0</code>). Kết luận có tất cả <b>3</b> bộ làm <code>F = 1</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Thử trực tiếp 4 cặp của riêng <code>(A, B)</code> kết hợp quy tắc đếm cho <code>(C, D)</code>):</b> Vì hai công tắc <code>(A, B)</code> đứng riêng ở ngoặc trái chỉ có tất cả <code>2 × 2 = 4</code> khả năng là <code>(0,0), (0,1), (1,0), (1,1)</code>, ngay cả khi chưa nhớ cách phá dấu <code>NOT</code> bao ngoài bạn vẫn thử trực tiếp 4 dòng này trong chưa đầy 10 giây:</p>
      <ul>
        <li><code>(A, B) = (0, 0)</code>: <code>NOT 0 = 1</code> ⇒ <code>1 OR 0 = 1</code> ⇒ <code>NOT(1) = 0</code> (Loại).</li>
        <li><code>(A, B) = (0, 1)</code>: <code>NOT 0 = 1</code> ⇒ <code>1 OR 1 = 1</code> ⇒ <code>NOT(1) = 0</code> (Loại).</li>
        <li><b><code>(A, B) = (1, 0)</code>:</b> <code>NOT 1 = 0</code> ⇒ <code>0 OR 0 = 0</code> ⇒ <b><code>NOT(0) = 1</code> (Nhận!)</b>.</li>
        <li><code>(A, B) = (1, 1)</code>: <code>NOT 1 = 0</code> ⇒ <code>0 OR 1 = 1</code> ⇒ <code>NOT(1) = 0</code> (Loại).</li>
      </ul>
      <div class="math-block">Chỉ duy nhất (A, B) = (1, 0) đạt 1 ; &nbsp; ghép với 3 cặp (C, D) ≠ (0, 0) &nbsp;⇒&nbsp; 1 × 3 = <b>3</b> bộ</div>
      <p>Thấy ngay chỉ có <code>1</code> cặp <code>(A, B) = (1, 0)</code> vượt qua ngoặc trái, ghép với <code>3</code> cặp <code>(C, D)</code> làm <code>C OR D = 1</code> là <code>(0,1), (1,0), (1,1)</code> cho đúng <b>3</b> bộ!</p>
    `
  });

  upgradeExam('116-3', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Phép toán bit <code>XOR</code> và <code>AND</code> giữa hai số nhị phân 5 chữ số được làm bằng cách <b>viết hai số thẳng hàng dọc thành 5 cột rồi so sánh từng cột độc lập</b> (tuyệt đối không có "nhớ" sang cột bên cạnh!): ở mỗi cột, hai chữ số <i>khác nhau</i> thì <code>XOR</code> ghi <code>1</code> (giống nhau ghi <code>0</code>); cả hai chữ số <i>cùng bằng <code>1</code></i> thì <code>AND</code> ghi <code>1</code> (còn lại ghi <code>0</code>). Sau đó đổi số nhị phân 5 chữ số sang hệ thập phân bằng cách nhân 5 vị trí từ trái sang phải với các trọng số <b><code>16, 8, 4, 2, 1</code></b>!</li>
        <li><b>Câu hỏi mở đường:</b> Bẫy rất dễ mắc là quên đổi kết quả từ nhị phân sang <b>hệ thập phân (cơ số 10)</b>, hoặc nhìn lệch cột khi hai số có nhiều chữ số <code>1</code> và <code>0</code> sát nhau!</li>
        <li><b>Chìa khóa mở bài toán:</b> Kẻ rõ 5 cột <code>(16, 8, 4, 2, 1)</code> của <code>11010<sub>2</sub></code> và <code>01110<sub>2</sub></code>, tính ra hai số nhị phân kết quả của <code>XOR</code> và <code>AND</code>, đổi từng số ra hệ 10 rồi cộng lại!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Đặt thẳng hàng 5 cột vị trí của <code>11010<sub>2</sub></code> và <code>01110<sub>2</sub></code> từ trái sang phải):</b> Trong hệ nhị phân 5 chữ số, giá trị của 5 cột tính từ trái sang phải lần lượt là <code>2<sup>4</sup> = 16</code>, <code>2<sup>3</sup> = 8</code>, <code>2<sup>2</sup> = 4</code>, <code>2<sup>1</sup> = 2</code>, và <code>2<sup>0</sup> = 1</code>. Ta đối chiếu từng cặp chữ số ở cùng cột của <code>X = 11010<sub>2</sub></code> và <code>Y = 01110<sub>2</sub></code>:</p>
      <ul>
        <li><b>Cột 1 (trọng số <code>16</code>):</b> <code>1</code> và <code>0</code> (hai bit khác nhau).</li>
        <li><b>Cột 2 (trọng số <code>8</code>):</b> <code>1</code> và <code>1</code> (hai bit cùng bằng <code>1</code>).</li>
        <li><b>Cột 3 (trọng số <code>4</code>):</b> <code>0</code> và <code>1</code> (hai bit khác nhau).</li>
        <li><b>Cột 4 (trọng số <code>2</code>):</b> <code>1</code> và <code>1</code> (hai bit cùng bằng <code>1</code>).</li>
        <li><b>Cột 5 (trọng số <code>1</code>):</b> <code>0</code> và <code>0</code> (hai bit cùng bằng <code>0</code>).</li>
      </ul>
      <p><b>Bước 2 (Tính kết quả nhị phân của từng ngoặc <code>XOR</code> và <code>AND</code> và lập biểu thức tổng):</b></p>
      <ul>
        <li><b>Ngoặc 1 — Phép <code>XOR</code></b> (chỉ ghi <code>1</code> ở các cột có hai bit khác nhau là Cột 1 và Cột 3, các cột khác ghi <code>0</code>): <code>11010<sub>2</sub> XOR 01110<sub>2</sub> = 10100<sub>2</sub></code>.</li>
        <li><b>Ngoặc 2 — Phép <code>AND</code></b> (chỉ ghi <code>1</code> ở các cột có hai bit cùng bằng <code>1</code> là Cột 2 và Cột 4, các cột khác ghi <code>0</code>): <code>11010<sub>2</sub> AND 01110<sub>2</sub> = 01010<sub>2</sub></code>.</li>
      </ul>
      <div class="math-block">S = 10100<sub>2</sub> + 01010<sub>2</sub> = (1 × 16 + 0 × 8 + 1 × 4 + 0 × 2 + 0 × 1) + (0 × 16 + 1 × 8 + 0 × 4 + 1 × 2 + 0 × 1)</div>
      <p><b>Bước 3 (Đổi sang hệ thập phân và thực hiện phép cộng số học):</b></p>
      <ul>
        <li>Giá trị thập phân của <code>10100<sub>2</sub></code> là: <code>16 + 4 = 20</code>.</li>
        <li>Giá trị thập phân của <code>01010<sub>2</sub></code> là: <code>8 + 2 = 10</code>.</li>
        <li>Cộng hai số thập phân lại: <code>S = 20 + 10 = 30</code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên hệ nhị phân: khi cộng hai số <code>10100<sub>2</sub> + 01010<sub>2</sub></code>, không có cột nào cả hai số cùng mang chữ số <code>1</code> nên phép cộng không hề có nhớ, cho ngay <code>11110<sub>2</sub></code> (chính bằng <code>11010<sub>2</sub> OR 01110<sub>2</sub></code>!). Đổi <code>11110<sub>2</sub></code> sang hệ thập phân được <code>16 + 8 + 4 + 2 + 0 = 30</code> (khớp 100%!). Vậy giá trị hệ thập phân của tổng <code>S</code> là <b>30</b>.</p>
    `
  });

  upgradeExam('116-4', {
    thinkingHtml: `
      <ul>
        <li><b>Mục 0 — Giải nghĩa nhanh khái niệm từ gốc:</b> Mỗi số tự nhiên khi đổi ra nhị phân thực chất là một "giỏ chứa các quả cân lũy thừa của 2" (<code>1, 2, 4, 8, 16, ...</code>): ví dụ <code>13 = 8 + 4 + 1</code> là giỏ <code>{8, 4, 1}</code>. Khi đó phép <b><code>X AND 13</code> giữ lại các quả cân CHUNG có ở cả hai giỏ</b> (giống phần giao Sơ đồ Venn!), còn phép <b><code>X OR 13</code> gộp TẤT CẢ các quả cân có ở ít nhất một trong hai giỏ</b> (giống phần hợp Sơ đồ Venn)!</li>
        <li><b>Câu hỏi mở đường:</b> Nếu đoán mò <code>X</code> từ <code>0, 1, 2, ..., 29</code> rồi mỗi lần lại đổi sang nhị phân để thử cả hai phép toán bit với <code>13</code> thì rất lâu và dễ nhầm lẫn.</li>
        <li><b>Chìa khóa mở bài toán:</b> Y hệt công thức Sơ đồ Venn hai tập hợp (<i>Tổng hai tập = Phần chung + Phần gộp</i>), tại mọi cột bit ta luôn có định luật bảo toàn tuyệt đẹp: <b><code>X + 13 = (X AND 13) + (X OR 13)</code></b>!</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc định luật bảo toàn <code>x + y = (x AND y) + (x OR y)</code> trên từng cột bit):</b> Ở mỗi cột vị trí nhị phân (ứng với quả cân <code>1, 2, 4, 8, 16, ...</code>), gọi chữ số nhị phân của <code>X</code> là <code>x</code> và chữ số nhị phân của <code>13</code> là <code>y</code> (mỗi chữ số chỉ là <code>0</code> hoặc <code>1</code>). Xét đủ cả 3 khả năng của cặp <code>(x, y)</code> tại một cột:</p>
      <ul>
        <li>Nếu <code>x = 0, y = 0</code>: tổng <code>x + y = 0 + 0 = 0</code>; còn <code>(0 AND 0) + (0 OR 0) = 0 + 0 = 0</code> (bằng nhau!).</li>
        <li>Nếu một số là <code>1</code>, một số là <code>0</code>: tổng <code>x + y = 1</code>; khi đó <code>AND</code> ra <code>0</code> còn <code>OR</code> ra <code>1</code>, nên <code>0 + 1 = 1</code> (bằng nhau!).</li>
        <li>Nếu <code>x = 1, y = 1</code>: tổng <code>x + y = 1 + 1 = 2</code>; khi đó <code>AND</code> ra <code>1</code> và <code>OR</code> cũng ra <code>1</code>, nên <code>1 + 1 = 2</code> (cũng bằng nhau!).</li>
      </ul>
      <p><b>Bước 2 (Cộng giá trị trên tất cả các cột để lập phương trình tìm nhanh <code>X</code>):</b> Vì ở từng cột tổng của cặp <code>(X, 13)</code> luôn bằng tổng của cặp <code>(X AND 13, X OR 13)</code>, khi nhân mỗi cột với trọng số lũy thừa của <code>2</code> rồi cộng toàn bộ các cột lại, ta có đẳng thức số học chính xác:</p>
      <div class="math-block">X + 13 = (X &nbsp;AND&nbsp; 13) + (X &nbsp;OR&nbsp; 13) &nbsp;⇒&nbsp; X + 13 = 5 + 29 = 34 &nbsp;⇒&nbsp; X = 34 − 13 = 21</div>
      <p><b>Bước 3 (Đổi <code>13, 5, 29</code> và <code>21</code> ra 5 chữ số nhị phân hàng <code>(16, 8, 4, 2, 1)</code> để kiểm tra từng bit):</b></p>
      <ul>
        <li><code>13 = 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 01101<sub>2</sub></code>.</li>
        <li><code>5 = 0×16 + 0×8 + 1×4 + 0×2 + 1×1 = 00101<sub>2</sub></code> (phần bit <code>1</code> chung của <code>X</code> và <code>13</code>).</li>
        <li><code>29 = 1×16 + 1×8 + 1×4 + 0×2 + 1×1 = 11101<sub>2</sub></code> (phần bit <code>1</code> gộp của <code>X</code> và <code>13</code>).</li>
        <li><code>X = 21 = 1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 10101<sub>2</sub></code>.</li>
      </ul>
      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đặt dọc <code>X = 10101<sub>2</sub></code> (tức <code>21</code>) với <code>13 = 01101<sub>2</sub></code> để kiểm tra trực tiếp từng cột: phép <code>10101<sub>2</sub> AND 01101<sub>2</sub></code> chỉ chung bit <code>1</code> ở cột <code>4</code> và cột <code>1</code> cho <code>00101<sub>2</sub> = 4 + 1 = 5</code> ✓; phép <code>10101<sub>2</sub> OR 01101<sub>2</sub></code> có bit <code>1</code> ở các cột <code>16, 8, 4, 1</code> cho <code>11101<sub>2</sub> = 16 + 8 + 4 + 1 = 29</code> ✓! Kết luận giá trị thập phân của số bí mật <code>X</code> là <b>21</b>.</p>
    `
  });

})();
