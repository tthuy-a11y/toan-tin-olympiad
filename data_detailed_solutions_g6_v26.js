/* V26 — ĐÁP ÁN & LỜI GIẢI SIÊU CHI TIẾT TỪNG DÒNG KHỐI LỚP 6 (64 ĐỀ: 101-1 .. 116-4) */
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

  /* =========================================================================
     CHUYÊN ĐỀ 01 (ID 101): SỐ HỌC ƯỚC SỐ & SỐ CHÍNH PHƯƠNG (101-1 .. 101-4)
     ========================================================================= */

  upgradeDetailedV26('101-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>10 tủ</b> đang mở (các số chính phương <code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code>). Mỗi tủ ban đầu đóng nên chỉ mở khi có số lẻ ước tự nhiên, tức <code>n = d<sup>2</sup> ≤ 100</code>, cho đúng <code>10</code> giá trị từ <code>1<sup>2</sup></code> đến <code>10<sup>2</sup></code>.`,
    answerCalcHtml: `Điều kiện tủ số <code>n</code> kết thúc mở là số ước tự nhiên lẻ, tương đương <code>n = d<sup>2</sup> ≤ 100</code>. Thay <code>d = 1, 2, ..., 10</code> (vì <code>11<sup>2</sup> = 121 &gt; 100</code>) thu được đúng <b>10 tủ</b>.`,
    answerVerifyHtml: `Thử lại vào đề gốc: tủ <code>100</code> có <code>9</code> ước <code>{1, 2, 4, 5, 10, 20, 25, 50, 100}</code> (số lẻ lần chạm nên mở); tủ <code>12</code> không chính phương có <code>6</code> ước (chẵn lần nên đóng), khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử trực tiếp trên các tủ nhỏ từ <code>1</code> đến <code>6</code> để nhận ra quy luật từ gốc):</b> Theo quy tắc đề bài, học sinh thứ <code>k</code> chỉ đổi trạng thái chiếc tủ số <code>n</code> khi <code>n</code> chia hết cho <code>k</code> (tức <code>k</code> là một ước tự nhiên của <code>n</code>). Ban đầu tất cả các tủ đều ở trạng thái ĐÓNG:</p>
      <ul>
        <li><b>Tủ số 1:</b> chỉ chia hết cho <code>1</code> nên bị chạm đúng <code>1</code> lần (Đóng chuyển sang Mở) ⇒ kết thúc ở trạng thái <b>MỞ</b>.</li>
        <li><b>Tủ số 2, 3, 5:</b> mỗi số chỉ chia hết cho <code>1</code> và chính nó nên bị chạm <code>2</code> lần (lần 1 Mở ra, lần 2 Đóng lại) ⇒ kết thúc ở trạng thái ĐÓNG.</li>
        <li><b>Tủ số 4:</b> chia hết cho <code>1, 2, 4</code> nên bị chạm <code>3</code> lần (Mở → Đóng → Mở) ⇒ kết thúc ở trạng thái <b>MỞ</b>.</li>
        <li><b>Tủ số 6:</b> chia hết cho <code>1, 2, 3, 6</code> nên bị chạm <code>4</code> lần (Mở → Đóng → Mở → Đóng) ⇒ kết thúc ở trạng thái ĐÓNG.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tủ số <code>n</code> kết thúc ở trạng thái <b>MỞ</b> khi và chỉ khi số lần bị chạm (cũng chính là tổng số ước tự nhiên của <code>n</code>) là một <b>số lẻ</b>.</p>

      <p><b>Bước 2 (Ghép cặp các ước tự nhiên để tìm điều kiện tổng số ước là số lẻ):</b> Xét một chiếc tủ số <code>n</code> bất kỳ từ <code>1</code> đến <code>100</code>. Nếu <code>d</code> là một ước tự nhiên của <code>n</code> thì thương số <code>d' = n ÷ d</code> cũng là một ước tự nhiên của <code>n</code> vì <code>d × d' = n</code>:</p>
      <ul>
        <li>Nếu hai ước trong cặp khác nhau (<code>d ≠ n ÷ d</code>), học sinh đi trước mở tủ ra thì học sinh đối ứng đi sau sẽ đóng tủ lại, đóng góp đúng <code>2</code> ước (một số chẵn).</li>
        <li>Muốn tổng số ước của <code>n</code> là <b>số lẻ</b>, bắt buộc phải có đúng một ước tự bắt cặp với chính mình (không có người thứ hai đóng lại), nghĩa là <code>d</code> bằng đúng thương <code>n ÷ d</code>:</li>
      </ul>
      <div class="math-block">d = ${frac('n', 'd')}<br/>⇔ d × d = n (tức n = d<sup>2</sup> là một số chính phương không vượt quá 100)</div>
      <p>✅ <b>Chốt Bước 2:</b> Chỉ những chiếc tủ mang số thứ tự là <b>số chính phương</b> <code>n = d<sup>2</sup></code> với <code>1 ≤ d<sup>2</sup> ≤ 100</code> mới kết thúc ở trạng thái mở.</p>

      <p><b>Bước 3 (Tính tuần tự từng số chính phương từ <code>1</code> đến <code>100</code> không bỏ sót):</b> Ta thay lần lượt các số tự nhiên <code>d = 1, 2, 3, ...</code> vào phép nhân <code>n = d × d</code> và dừng lại ngay khi tích vượt quá <code>100</code>:</p>
      <ul>
        <li>Nhóm 5 giá trị đầu: <code>1 × 1 = 1</code>; <code>2 × 2 = 4</code>; <code>3 × 3 = 9</code>; <code>4 × 4 = 16</code>; <code>5 × 5 = 25</code>.</li>
        <li>Nhóm 5 giá trị tiếp theo: <code>6 × 6 = 36</code>; <code>7 × 7 = 49</code>; <code>8 × 8 = 64</code>; <code>9 × 9 = 81</code>; <code>10 × 10 = 100</code>.</li>
        <li>Kiểm tra giá trị kế tiếp <code>d = 11</code>: ta tính <code>11 × 11 = 121</code>; vì <code>121 &gt; 100</code> vượt quá số tủ trên hành lang nên mọi <code>d ≥ 11</code> đều bị loại.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số tự nhiên <code>d</code> nhận đủ <code>10</code> giá trị từ <code>1</code> đến <code>10</code>, tương ứng với đúng <code>10</code> chiếc tủ mở.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp chiếc tủ lớn nhất mang số <code>100</code>: các cặp ước đối xứng của <code>100</code> gồm <code>(1, 100), (2, 50), (4, 25), (5, 20)</code> là <code>4 × 2 = 8</code> ước, cộng thêm ước tự ghép <code>10</code> (vì <code>10 × 10 = 100</code>) cho tất cả <code>8 + 1 = 9</code> học sinh chạm vào; vì <code>9</code> là số lẻ nên tủ <code>100</code> đang MỞ, khớp hoàn toàn! Kiểm tra thêm tủ <code>24</code> không chính phương có <code>4</code> cặp ước <code>(1, 24), (2, 12), (3, 8), (4, 6)</code> gồm <code>8</code> lần chạm (chẵn ⇒ ĐÓNG). Vậy sau khi cả <code>100</code> học sinh đi qua, có tất cả <b>10</b> chiếc tủ đang mở.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Cô lập 10 chiếc tủ đầu tiên để quan sát trực quan từ gốc):</b> Mọi học sinh mang số thứ tự <code>k ≥ 11</code> chỉ chạm vào các bội của <code>k</code> (nhỏ nhất là tủ số <code>11</code>), nên họ không bao giờ chạm tới các tủ từ <code>1</code> đến <code>10</code>. Vì vậy trạng thái cuối cùng của 10 tủ đầu tiên đã được chốt hoàn toàn ngay sau lượt đi của 10 học sinh đầu:</p>
      <ul>
        <li>Các tủ <code>1</code> (chạm bởi <code>{1}</code> gồm <code>1</code> lần), tủ <code>4</code> (chạm bởi <code>{1, 2, 4}</code> gồm <code>3</code> lần) và tủ <code>9</code> (chạm bởi <code>{1, 3, 9}</code> gồm <code>3</code> lần) đều bị chạm số lẻ lần nên <b>MỞ</b>.</li>
        <li>Bảy tủ còn lại gồm <code>2, 3, 5, 7</code> (<code>2</code> lần chạm) và <code>6, 8, 10</code> (<code>4</code> lần chạm) đều bị chạm số chẵn lần nên ĐÓNG.</li>
      </ul>
      <p><b>Bước 2 (Chứng minh quy luật ghép cặp đối xứng cho mọi tủ <code>n ≤ 100</code>):</b> Vì sao chỉ các số chính phương như <code>1, 4, 9</code> mới mở? Với mỗi ước tự nhiên <code>d</code> của <code>n</code>, ta ghép <code>d</code> với thương số <code>n ÷ d</code>:</p>
      <div class="math-block">Nếu n không chính phương thì mọi cặp (d, ${frac('n', 'd')}) đều gồm 2 ước khác nhau, làm tổng số ước luôn chẵn (ĐÓNG).<br/>Nếu n = k × k là số chính phương thì có đúng 1 ước đứng riêng lẻ d = k, làm tổng số ước trở thành lẻ (MỞ).</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Điều kiện <code>1 ≤ k × k ≤ 100</code> cho phép số tự nhiên <code>k</code> chạy từ <code>1</code> đến <code>10</code> (vì <code>10 × 10 = 100 ≤ 100</code> còn <code>11 × 11 = 121 &gt; 100</code>). Liệt kê đủ 10 giá trị <code>k = 1..10</code> ta thu được 10 tủ mở là <code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code>, kiểm chứng chéo trùng khớp 100% đáp số <b>10</b> chiếc tủ.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập công thức đếm tổng số ước từ phép phân tích thừa số nguyên tố):</b> Tủ số <code>1</code> có đúng <code>1</code> ước tự nhiên là <code>1</code> (số lẻ) nên đang <b>MỞ</b>. Với mọi số tự nhiên <code>n &gt; 1</code>, ta phân tích <code>n</code> ra thừa số nguyên tố dạng <span class="m-inline">n = p<sub>1</sub><sup>a<sub>1</sub></sup> × p<sub>2</sub><sup>a<sub>2</sub></sup> × ··· × p<sub>m</sub><sup>a<sub>m</sub></sup></span>. Khi lập một ước của <code>n</code>, số mũ của <span class="m-inline">p<sub>1</sub></span> có <span class="m-inline">a<sub>1</sub> + 1</span> cách chọn (từ <code>0</code> đến <span class="m-inline">a<sub>1</sub></span>), số mũ của <span class="m-inline">p<sub>2</sub></span> có <span class="m-inline">a<sub>2</sub> + 1</span> cách chọn... Nhân số cách chọn độc lập ở từng thừa số nguyên tố, ta có:</p>
      <div class="math-block">τ(n) = (a<sub>1</sub> + 1) × (a<sub>2</sub> + 1) × ··· × (a<sub>m</sub> + 1)</div>
      <p><b>Bước 2 (Giải điều kiện tích các ngoặc là số lẻ để tìm dạng của <code>n</code>):</b> Một tích các số tự nhiên chỉ là số lẻ khi tất cả các thừa số trong tích đều là số lẻ (chỉ cần một ngoặc chẵn là cả tích chẵn ngay):</p>
      <ul>
        <li>Muốn mỗi ngoặc <span class="m-inline">a<sub>i</sub> + 1</span> là số lẻ thì mọi số mũ <span class="m-inline">a<sub>i</sub></span> đều phải là <b>số chẵn</b>, tức viết được dưới dạng <span class="m-inline">a<sub>i</sub> = 2 × b<sub>i</sub></span>.</li>
        <li>Gom lũy thừa bậc hai ra ngoài: <span class="m-inline">n = (p<sub>1</sub><sup>b<sub>1</sub></sup> × p<sub>2</sub><sup>b<sub>2</sub></sup> × ··· × p<sub>m</sub><sup>b<sub>m</sub></sup>)<sup>2</sup> = k<sup>2</sup></span>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính gộp cả trường hợp <code>1 = 1<sup>2</sup></code>, các tủ mở chính là các số chính phương <code>k<sup>2</sup> ≤ 100</code>. Thử với <code>n = 36 = 2<sup>2</sup> × 3<sup>2</sup></code>: công thức cho <code>(2 + 1) × (2 + 1) = 3 × 3 = 9</code> ước (số lẻ ⇒ MỞ). Vì <code>1 ≤ k ≤ 10</code> nên có chính xác <b>10</b> chiếc tủ đang mở.</p>
    `
  });

  upgradeDetailedV26('101-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 tủ</b> bị đổi trạng thái đúng 3 lần, mang các số <code>4, 9, 25, 49</code>. Tủ có đúng <code>3</code> ước tự nhiên khi và chỉ khi là bình phương của số nguyên tố <code>p<sup>2</sup> ≤ 100</code>, ứng với <code>4</code> số nguyên tố <code>p ∈ {2, 3, 5, 7}</code>.`,
    answerCalcHtml: `Điều kiện bị chạm đúng <code>3</code> lần là số ước <code>τ(n) = 3</code>, tương đương <code>n = p<sup>2</sup> ≤ 100</code> với <code>p</code> nguyên tố. Suy ra <code>p ≤ 10</code>, chọn <code>p ∈ {2, 3, 5, 7}</code> được <b>4 tủ</b>.`,
    answerVerifyHtml: `Thử lại trực tiếp: 4 tủ <code>4, 9, 25, 49</code> lần lượt có các tập ước <code>{1,2,4}</code>, <code>{1,3,9}</code>, <code>{1,5,25}</code>, <code>{1,7,49}</code> (đúng <code>3</code> lần chạm); còn tủ <code>1</code> (<code>1</code> ước) hay <code>16</code> (<code>5</code> ước) đều bị loại.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển câu hỏi sang bài toán đếm ước và thử trên các số chính phương nhỏ):</b> Học sinh thứ <code>k</code> đổi trạng thái tủ số <code>n</code> khi và chỉ khi <code>k</code> là một ước tự nhiên của <code>n</code>. Do đó, tủ số <code>n</code> bị đổi trạng thái <b>đúng 3 lần</b> nghĩa là số <code>n</code> có <b>đúng 3 ước tự nhiên</b>. Vì <code>3</code> là một số lẻ, theo quy luật ghép cặp ước ở Đề 1 thì <code>n</code> trước hết bắt buộc phải là một số chính phương <code>n = d × d</code> (giúp thu hẹp phạm vi từ <code>100</code> số xuống chỉ còn <code>10</code> số!). Ta thử ngay 4 giá trị đầu của <code>d</code>:</p>
      <ul>
        <li>Với <code>d = 1</code> thì <code>n = 1 × 1 = 1</code>: chỉ có <code>1</code> ước duy nhất là <code>{1}</code> (thiếu ước nên loại).</li>
        <li>Với <code>d = 2</code> thì <code>n = 2 × 2 = 4</code>: có các ước là <code>{1, 2, 4}</code> (đúng <code>3</code> ước ⇒ <b>nhận</b>).</li>
        <li>Với <code>d = 3</code> thì <code>n = 3 × 3 = 9</code>: có các ước là <code>{1, 3, 9}</code> (đúng <code>3</code> ước ⇒ <b>nhận</b>).</li>
        <li>Với <code>d = 4</code> thì <code>n = 4 × 4 = 16</code>: có tới <code>5</code> ước là <code>{1, 2, 4, 8, 16}</code> (thừa ước nên loại).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Không phải mọi số chính phương đều có <code>3</code> ước; ta cần tìm điều kiện chính xác của cơ số <code>d</code> để <code>n = d<sup>2</sup></code> không sinh thêm ước phụ.</p>

      <p><b>Bước 2 (Chứng minh điều kiện cần và đủ để <code>n = d × d</code> có đúng 3 ước tự nhiên):</b> Với mọi số tự nhiên <code>d &gt; 1</code>, bản thân số <code>n = d × d</code> luôn có sẵn 3 ước tự nhiên phân biệt là <code>1</code>, <code>d</code> và <code>d<sup>2</sup></code> (vì <code>1 &lt; d &lt; d<sup>2</sup></code>):</p>
      <ul>
        <li>Nếu <code>d</code> là một <b>hợp số</b>, tức <code>d</code> có thêm ít nhất một ước tự nhiên <code>c</code> nằm khoảng giữa <code>1 &lt; c &lt; d</code>, thì <code>d<sup>2</sup></code> cũng chia hết cho <code>c</code>. Khi đó <code>n</code> có ít nhất 4 ước khác nhau là <code>{1, c, d, d<sup>2</sup>}</code> nên bị loại ngay.</li>
        <li>Ngược lại, nếu <code>d = p</code> là một <b>số nguyên tố</b>, thì tích <code>p × p</code> chỉ chứa duy nhất thừa số nguyên tố <code>p</code> nên không thể chia hết cho bất kỳ số tự nhiên nào ngoài <code>1</code>, <code>p</code> và <code>p<sup>2</sup></code>:</li>
      </ul>
      <div class="math-block">Số tự nhiên n có đúng 3 ước &nbsp;⇔&nbsp; n = p<sup>2</sup> với p là số nguyên tố và p<sup>2</sup> ≤ 100</div>
      <p>✅ <b>Chốt Bước 2:</b> Các tủ cần tìm chính là bình phương của các số nguyên tố không vượt quá <code>100</code>.</p>

      <p><b>Bước 3 (Rà soát toàn bộ các số tự nhiên từ <code>2</code> đến <code>10</code> để lọc đủ nghiệm):</b> Điều kiện <code>p × p ≤ 100</code> dẫn tới <code>p ≤ 10</code> (vì <code>11 × 11 = 121 &gt; 100</code>). Xét lần lượt các số từ <code>2</code> đến <code>10</code>:</p>
      <ul>
        <li>Các <b>số nguyên tố</b> trong đoạn <code>2..10</code> là <code>2, 3, 5, 7</code>: bình phương lần lượt cho <code>2 × 2 = 4</code>; <code>3 × 3 = 9</code>; <code>5 × 5 = 25</code>; và <code>7 × 7 = 49</code> (thu được <code>4</code> chiếc tủ hợp lệ).</li>
        <li>Các số còn lại trong đoạn <code>2..10</code> gồm <code>4, 6, 8, 9, 10</code> đều là hợp số: bình phương của chúng là <code>16</code> (<code>5</code> ước), <code>36</code> (<code>9</code> ước), <code>64</code> (<code>7</code> ước), <code>81</code> (<code>5</code> ước), <code>100</code> (<code>9</code> ước) đều vượt quá 3 lần chạm nên bị loại sạch.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trong phạm vi <code>1..100</code> chỉ có đúng <code>4</code> số có 3 ước là <code>4, 9, 25, 49</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lịch sử đóng – mở thực tế trên hành lang của cả 4 chiếc tủ: tủ <code>4</code> được chạm bởi học sinh <code>1, 2, 4</code>; tủ <code>9</code> bởi học sinh <code>1, 3, 9</code>; tủ <code>25</code> bởi học sinh <code>1, 5, 25</code>; và tủ <code>49</code> bởi học sinh <code>1, 7, 49</code> — mỗi tủ đều bị đổi trạng thái đúng <code>3</code> lần (Mở → Đóng → Mở). Kết luận có tất cả <b>4</b> chiếc tủ thỏa mãn đề bài.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Áp dụng công thức đếm ước qua số mũ phân tích thừa số nguyên tố):</b> Tủ số <code>1</code> chỉ có <code>1</code> ước tự nhiên nên loại ngay. Xét số tự nhiên <code>n &gt; 1</code> có dạng phân tích nguyên tố <span class="m-inline">n = p<sub>1</sub><sup>a<sub>1</sub></sup> × p<sub>2</sub><sup>a<sub>2</sub></sup> × ··· × p<sub>m</sub><sup>a<sub>m</sub></sup></span>, trong đó mỗi số mũ <span class="m-inline">a<sub>i</sub> ≥ 1</span> nên mỗi thừa số <span class="m-inline">a<sub>i</sub> + 1 ≥ 2</span>. Đề bài yêu cầu tổng số ước bằng <code>3</code>:</p>
      <div class="math-block">(a<sub>1</sub> + 1) × (a<sub>2</sub> + 1) × ··· × (a<sub>m</sub> + 1) = 3</div>
      <p><b>Bước 2 (Biện luận số lượng thừa số nguyên tố và giải tìm số mũ):</b> Ta xét số ngoặc <code>m</code> ở vế trái dựa vào việc <code>3</code> là một số nguyên tố:</p>
      <ul>
        <li>Nếu có từ hai thừa số nguyên tố khác nhau trở lên (<code>m ≥ 2</code>), mỗi ngoặc đều lớn hơn hoặc bằng <code>2</code> nên tích vế trái ít nhất là <code>2 × 2 = 4 &gt; 3</code> (vô lý!).</li>
        <li>Vậy bắt buộc chỉ có <code>m = 1</code> thừa số nguyên tố duy nhất, kéo theo <span class="m-inline">a<sub>1</sub> + 1 = 3</span>, trừ <code>1</code> hai vế được <span class="m-inline">a<sub>1</sub> = 3 − 1 = 2</span>. Do đó <span class="m-inline">n = p<sub>1</sub><sup>2</sup></span> với <span class="m-inline">p<sub>1</sub></span> là số nguyên tố.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ <span class="m-inline">p<sub>1</sub><sup>2</sup> ≤ 100</span> suy ra <span class="m-inline">p<sub>1</sub> ≤ 10</span>. Liệt kê toàn bộ các số nguyên tố không vượt quá <code>10</code> là <code>2, 3, 5, 7</code>, tính bình phương tương ứng được <code>4, 9, 25, 49</code> (kiểm tra số mũ tiếp theo <code>p = 11</code> cho <code>11 × 11 = 121 &gt; 100</code> loại). Đối chiếu với Cách 1, cả hai phương pháp đều khẳng định có đúng <b>4</b> chiếc tủ.</p>
    `
  });

  upgradeDetailedV26('101-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>7 cách</b> chọn số lượng áo khác nhau, ứng với <code>c ∈ {1, 2, 3, 5, 8, 11, 17}</code>. Từ đẳng thức đếm móc <code>c + (c + 1)x = 35</code>, cộng <code>1</code> vào hai vế được <code>(c + 1)(x + 1) = 36</code>, bỏ hai ước biên <code>1</code> và <code>36</code> trong <code>9</code> ước của <code>36</code> còn <code>7</code> giá trị.`,
    answerCalcHtml: `Từ đẳng thức <code>c + (c + 1)x = 35</code>, cộng <code>1</code> hai vế được <code>(c + 1)(x + 1) = 36</code>. Số <code>36</code> có <code>9</code> ước tự nhiên; loại hai biên <code>1</code> và <code>36</code> còn <code>9 − 2 =</code> <b>7</b> số lượng áo.`,
    answerVerifyHtml: `Thử lại các cặp <code>(c, x)</code> vào tổng <code>c + (c + 1)x</code>: cặp <code>(1, 17)</code> cho <code>1 + 34 = 35</code>; cặp <code>(5, 5)</code> cho <code>5 + 30 = 35</code>; cặp <code>(17, 1)</code> cho <code>17 + 18 = 35</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ sơ đồ trên số lượng nhỏ để lập đẳng thức tổng số móc chính xác từ gốc):</b> Gọi <code>c</code> là số chiếc áo khoác mà Paulina treo lên thanh (vì có ít nhất <code>1</code> chiếc áo nên <code>c ≥ 1</code>), và gọi <code>x</code> là số chiếc móc để trống ở mỗi khoảng bằng nhau (vì có ít nhất <code>1</code> móc trống và các khoảng bằng nhau nên <code>x ≥ 1</code>):</p>
      <ul>
        <li>Thử quan sát với <code>c = 2</code> chiếc áo: sơ đồ từ trái sang phải là <code>[x móc trống] — Áo 1 — [x móc trống] — Áo 2 — [x móc trống]</code>, gồm <code>2</code> móc treo áo và <code>2 + 1 = 3</code> khoảng móc trống.</li>
        <li>Tổng quát với <code>c</code> chiếc áo đóng vai trò vách ngăn, thanh ngang luôn bị chia thành <code>c + 1</code> khoảng móc trống bằng nhau (trước áo đầu, sau áo cuối và <code>c − 1</code> khe giữa các cặp áo liên tiếp).</li>
        <li>Cộng số móc có treo áo (<code>c</code> móc) với tổng số móc để trống ở <code>c + 1</code> khoảng (<code>(c + 1) × x</code> móc), ta phải thu được đúng <code>35</code> chiếc móc của thanh ngang: <code>c + (c + 1) × x = 35</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bài toán quy về tìm số giá trị tự nhiên <code>c ≥ 1</code> sao cho tồn tại số tự nhiên <code>x ≥ 1</code> thỏa mãn <code>c + (c + 1) × x = 35</code>.</p>

      <p><b>Bước 2 (Cộng bù thêm <code>1</code> vào cả hai vế để đặt thừa số chung <code>(c + 1)</code>):</b> Nhìn vào vế trái <code>c + (c + 1) × x</code>, hạng tử thứ hai đã có ngoặc <code>(c + 1)</code>, còn hạng tử đầu là <code>c</code> chỉ thiếu đúng <code>1</code> đơn vị để tạo thành thừa số chung <code>(c + 1)</code>. Ta cộng thêm <code>1</code> vào cả hai vế rồi áp dụng tính chất phân phối của phép nhân đối với phép cộng:</p>
      <div class="math-block">(c + 1) + (c + 1) × x = 35 + 1<br/>⇔ (c + 1) × 1 + (c + 1) × x = 36<br/>⇔ (c + 1) × (1 + x) = 36</div>
      <p>✅ <b>Chốt Bước 2:</b> Đại lượng <code>c + 1</code> bắt buộc phải là một ước tự nhiên của số <code>36</code>.</p>

      <p><b>Bước 3 (Liệt kê đầy đủ các ước của <code>36</code> và lọc chặt chẽ theo hai điều kiện biên):</b> Ghép các cặp số tự nhiên có tích bằng <code>36</code> gồm <code>1 × 36</code>, <code>2 × 18</code>, <code>3 × 12</code>, <code>4 × 9</code> và <code>6 × 6</code>, ta có đủ <code>9</code> ước tự nhiên của <code>36</code> xếp tăng dần là <code>1, 2, 3, 4, 6, 9, 12, 18, 36</code>. Ta đối chiếu điều kiện đề bài:</p>
      <ul>
        <li>Vì <code>c ≥ 1</code> nên cộng <code>1</code> hai vế được <code>c + 1 ≥ 2</code>; do đó ước <code>c + 1 = 1</code> bị <b>loại</b> (ứng với <code>c = 0</code> chiếc áo, trái giả thiết có ít nhất 1 áo).</li>
        <li>Vì <code>x ≥ 1</code> nên <code>1 + x ≥ 2</code>, kéo theo <code>c + 1 = 36 ÷ (1 + x) ≤ 36 ÷ 2 = 18</code>; do đó ước <code>c + 1 = 36</code> bị <b>loại</b> (ứng với <code>1 + x = 1</code> hay <code>x = 0</code> móc trống, trái giả thiết có ít nhất 1 móc trống).</li>
        <li>Với mỗi giá trị trong <code>9 − 2 = 7</code> ước còn lại <code>c + 1 ∈ {2, 3, 4, 6, 9, 12, 18}</code>, lấy <code>(c + 1) − 1</code> để tính số áo <code>c</code> và lấy <code>36 ÷ (c + 1) − 1</code> để tính số móc trống <code>x</code>: ta được đủ 7 cặp nghiệm <code>(c = 1, x = 17)</code>, <code>(c = 2, x = 11)</code>, <code>(c = 3, x = 8)</code>, <code>(c = 5, x = 5)</code>, <code>(c = 8, x = 3)</code>, <code>(c = 11, x = 2)</code>, và <code>(c = 17, x = 1)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tồn tại đúng <code>7</code> số lượng áo khác nhau là <code>1, 2, 3, 5, 8, 11, 17</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra ba trường hợp đại diện trên thanh <code>35</code> móc: với <code>c = 1</code> áo treo chính giữa thì hai bên mỗi bên có <code>17</code> móc trống (<code>17 + 1 + 17 = 35</code> móc ✓); với <code>c = 5</code> áo và <code>6</code> khoảng mỗi khoảng <code>5</code> móc trống thì tổng là <code>5 + 6 × 5 = 35</code> móc ✓; với <code>c = 17</code> áo xen kẽ <code>18</code> khoảng mỗi khoảng <code>1</code> móc trống thì tổng là <code>17 + 18 × 1 = 35</code> móc ✓. Vậy có chính xác <b>7</b> số lượng áo khác nhau thỏa mãn quy luật của Paulina.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tư duy ghép cụm trực quan nhờ lắp thêm "chiếc móc ảo thứ 36"):</b> Quan sát thanh ngang <code>35</code> chiếc móc từ trái sang phải: cứ mỗi chiếc áo đều đi kèm với một đoạn gồm <code>x</code> chiếc móc trống nằm ngay bên trái nó, ghép thành một "cụm chuẩn" dài đúng <code>x + 1</code> chiếc móc (gồm <code>x</code> móc trống đi trước và <code>1</code> móc treo áo khóa cuối):</p>
      <ul>
        <li>Đi qua hết <code>c</code> chiếc áo là ta xếp được đúng <code>c</code> cụm chuẩn như vậy.</li>
        <li>Ở tận cùng bên phải thanh ngang còn lẻ ra khoảng cuối gồm <code>x</code> chiếc móc trống nhưng bị thiếu mất <code>1</code> chiếc áo khóa đuôi.</li>
      </ul>
      <p><b>Bước 2 (Chia đều thanh <code>36</code> móc thành các cụm bằng nhau):</b> Ta tưởng tượng gắn thêm <b><code>1</code> chiếc móc ảo thứ <code>36</code></b> vào đầu bên phải và treo lên đó <code>1</code> chiếc áo ảo. Lập tức khoảng cuối cũng trở thành một cụm chuẩn dài <code>x + 1</code> móc! Khi đó tổng cộng <code>35 + 1 = 36</code> chiếc móc được chia khít thành <code>c + 1</code> cụm bằng nhau:</p>
      <div class="math-block">(Số cụm) × (Số móc mỗi cụm) = (c + 1) × (x + 1) = 36</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì phải có ít nhất <code>1</code> chiếc áo thật nên tổng số cụm <code>c + 1 ≥ 1 + 1 = 2</code>; đồng thời mỗi cụm phải có ít nhất <code>1</code> móc trống đi kèm <code>1</code> móc áo nên độ dài mỗi cụm <code>x + 1 ≥ 1 + 1 = 2</code>. Trong <code>9</code> ước tự nhiên của <code>36</code> là <code>{1, 2, 3, 4, 6, 9, 12, 18, 36}</code>, ta loại hai ước <code>1</code> (vì <code>c + 1 &lt; 2</code>) và <code>36</code> (vì khi đó <code>x + 1 = 1 &lt; 2</code>), còn lại <code>9 − 2 =</code> <b>7</b> cách chọn số lượng áo, khớp 100% với lời giải đại số!</p>
    `
  });

  upgradeDetailedV26('101-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>17 tủ</b> đang mở sau khi 50 học sinh số lẻ đi qua. Mọi tủ mở có dạng <code>n = 2<sup>a</sup> × k<sup>2</sup> ≤ 100</code> với <code>k</code> lẻ, chia thành <code>10</code> số chính phương <code>u<sup>2</sup></code> (<code>1..100</code>) và <code>7</code> số dạng <code>2v<sup>2</sup></code> (<code>2, 8, 18, 32, 50, 72, 98</code>), tổng cộng <code>10 + 7 = 17</code>.`,
    answerCalcHtml: `Viết <code>n = 2<sup>a</sup> × k<sup>2</sup> ≤ 100</code> (<code>k</code> lẻ). Họ <code>a</code> chẵn cho <code>u<sup>2</sup> ≤ 100</code> gồm <code>10</code> số; họ <code>a</code> lẻ cho <code>2v<sup>2</sup> ≤ 100</code> (<code>v = 1..7</code>) gồm <code>7</code> số; cộng lại được <b>17 tủ</b>.`,
    answerVerifyHtml: `Kiểm chứng theo từng bậc của <code>2<sup>a</sup></code> (<code>a = 0..6</code>): số giá trị <code>k</code> lẻ lần lượt là <code>5, 4, 3, 2, 1, 1, 1</code>; tổng cộng <code>5 + 4 + 3 + 2 + 3 = 17</code> tủ mở, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử trực tiếp trên 8 chiếc tủ đầu tiên khi chỉ học sinh số lẻ đi qua):</b> Vì toàn bộ học sinh mang số chẵn được nghỉ, chiếc tủ số <code>n</code> chỉ bị đổi trạng thái bởi những học sinh là <b>ước tự nhiên lẻ</b> của <code>n</code>. Do ban đầu các tủ đều ĐÓNG nên tủ <code>n</code> kết thúc ở trạng thái MỞ khi và chỉ khi <code>n</code> có <b>một số lẻ các ước lẻ</b>. Ta kiểm tra thử các tủ từ <code>1</code> đến <code>8</code>:</p>
      <ul>
        <li><b>Tủ 1:</b> có tập ước lẻ <code>{1}</code> (<code>1</code> lần chạm) ⇒ <b>MỞ</b>; &nbsp; <b>Tủ 2:</b> có tập ước lẻ <code>{1}</code> vì học sinh <code>2</code> nghỉ (<code>1</code> lần chạm) ⇒ <b>MỞ</b>.</li>
        <li><b>Tủ 3:</b> có tập ước lẻ <code>{1, 3}</code> (<code>2</code> lần chạm) ⇒ Đóng; &nbsp; <b>Tủ 4:</b> có tập ước lẻ <code>{1}</code> (<code>1</code> lần chạm) ⇒ <b>MỞ</b>.</li>
        <li><b>Tủ 5, 6, 7:</b> lần lượt có tập ước lẻ <code>{1, 5}</code>, <code>{1, 3}</code>, <code>{1, 7}</code> (đều <code>2</code> lần chạm) ⇒ Đóng.</li>
        <li><b>Tủ 8:</b> chỉ có duy nhất ước lẻ là <code>{1}</code> (<code>1</code> lần chạm) ⇒ <b>MỞ</b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ngoài các số chính phương quen thuộc <code>1, 4, ...</code>, việc học sinh chẵn nghỉ làm xuất hiện thêm một họ tủ mở hoàn toàn mới là <code>2, 8, ...</code>!</p>

      <p><b>Bước 2 (Tách hết thừa số <code>2</code> để tìm cấu trúc tổng quát của mọi tủ mở):</b> Với một số tự nhiên <code>n</code> bất kỳ (<code>1 ≤ n ≤ 100</code>), nếu <code>n</code> chẵn ta chia liên tiếp cho <code>2</code> cho đến khi thương còn lại là một số lẻ <code>m</code>. Khi đó mọi số <code>n</code> đều viết được duy nhất dưới dạng <span class="m-inline">n = 2<sup>a</sup> × m</span> (với số mũ <code>a ≥ 0</code> và <code>m</code> là số tự nhiên lẻ):</p>
      <ul>
        <li>Vì một ước số lẻ không bao giờ chia hết cho <code>2</code>, nên nó không thể chứa bất kỳ thừa số <code>2</code> nào từ phần <span class="m-inline">2<sup>a</sup></span>.</li>
        <li>Suy ra các ước tự nhiên lẻ của <code>n</code> chính là toàn bộ các ước tự nhiên của riêng số lẻ <code>m</code>! Muốn số lượng ước của <code>m</code> là số lẻ thì theo Đề 1, bản thân <code>m</code> phải là một số chính phương lẻ <code>m = k<sup>2</sup></code>:</li>
      </ul>
      <div class="math-block">Tủ số n kết thúc ở trạng thái MỞ &nbsp;⇔&nbsp; n = 2<sup>a</sup> × k<sup>2</sup> ≤ 100 &nbsp;(với a ∈ {0, 1, 2, ...} và k là số tự nhiên lẻ)</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi tủ mở đều có dạng tích của một lũy thừa của <code>2</code> nhân với bình phương của một số lẻ.</p>

      <p><b>Bước 3 (Phân hoạch thành 2 họ số rời nhau theo tính chẵn lẻ của số mũ <code>a</code> và đếm từng họ):</b></p>
      <ul>
        <li><b>Họ thứ nhất (khi số mũ <code>a = 2 × b</code> là số chẵn):</b> Khi đó <span class="m-inline">n = 2<sup>2 × b</sup> × k<sup>2</sup> = (2<sup>b</sup> × k)<sup>2</sup> = u<sup>2</sup></span>. Vì mọi số tự nhiên <code>u</code> từ <code>1</code> đến <code>10</code> (dù chẵn hay lẻ) đều tách được duy nhất thành lũy thừa của <code>2</code> nhân một số lẻ, nên họ này cho trọn vẹn <b><code>10</code> số chính phương</b>: <code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code>.</li>
        <li><b>Họ thứ hai (khi số mũ <code>a = 2 × b + 1</code> là số lẻ):</b> Tách riêng một thừa số <code>2</code> ra ngoài, ta được <span class="m-inline">n = 2 × (2<sup>b</sup> × k)<sup>2</sup> = 2 × v<sup>2</sup></span>. Điều kiện <code>2 × v<sup>2</sup> ≤ 100</code> sau khi chia cả hai vế cho <code>2</code> trở thành <code>v<sup>2</sup> ≤ 50</code>. Thử tuần tự <code>v = 1, 2, 3, 4, 5, 6, 7</code> (vì <code>7 × 7 = 49 ≤ 50</code> còn <code>8 × 8 = 64 &gt; 50</code> loại), ta thu được <b><code>7</code> chiếc tủ mới</b>: <code>2 × 1 = 2</code>; <code>2 × 4 = 8</code>; <code>2 × 9 = 18</code>; <code>2 × 16 = 32</code>; <code>2 × 25 = 50</code>; <code>2 × 36 = 72</code>; và <code>2 × 49 = 98</code>.</li>
        <li>Hai họ này tuyệt đối không có số nào trùng nhau (vì số lần chia hết cho <code>2</code> của Họ 1 luôn chẵn, còn của Họ 2 luôn lẻ), nên tổng số tủ mở là <code>10 + 7 = 17</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng hợp hai họ rời nhau thu được đúng <code>17</code> chiếc tủ mở.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp tủ số <code>72 = 2 × 6<sup>2</sup></code> thuộc Họ 2: tất cả các ước của <code>72</code> là <code>1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72</code>, trong đó các học sinh số lẻ đi qua chạm vào tủ <code>72</code> là <code>{1, 3, 9}</code> gồm đúng <code>3</code> lần (số lẻ ⇒ tủ <code>72</code> MỞ ✓). Kiểm tra tủ số <code>24 = 2<sup>3</sup> × 3</code> không thuộc hai họ: các ước lẻ là <code>{1, 3}</code> gồm <code>2</code> lần (số chẵn ⇒ ĐÓNG ✓). Vậy sau khi 50 học sinh số lẻ đi qua, có tất cả <b>17</b> chiếc tủ đang mở.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phân tầng trực tiếp theo từng bậc lũy thừa <span class="m-inline">2<sup>a</sup></span> để không bao giờ trùng hay sót):</b> Từ công thức <span class="m-inline">n = 2<sup>a</sup> × k<sup>2</sup> ≤ 100</span> (với <code>k</code> là số tự nhiên lẻ <code>1, 3, 5, 7, 9</code>), vì <span class="m-inline">2<sup>6</sup> = 64 ≤ 100</span> còn <span class="m-inline">2<sup>7</sup> = 128 &gt; 100</span> nên số mũ <code>a</code> chỉ có thể nhận các giá trị từ <code>0</code> đến <code>6</code>. Hai giá trị <code>a</code> khác nhau luôn sinh ra các số hoàn toàn khác nhau.</p>
      <p><b>Bước 2 (Đếm số lượng giá trị lẻ <code>k</code> ở từng tầng từ <code>a = 0</code> đến <code>a = 6</code>):</b></p>
      <ul>
        <li><b>Tầng <code>a = 0</code> (<span class="m-inline">2<sup>0</sup> = 1</span>):</b> điều kiện <span class="m-inline">k<sup>2</sup> ≤ 100</span> cho <code>k ∈ {1, 3, 5, 7, 9}</code> ⇒ có <b>5</b> tủ (<code>1, 9, 25, 49, 81</code>).</li>
        <li><b>Tầng <code>a = 1</code> (<span class="m-inline">2<sup>1</sup> = 2</span>):</b> điều kiện <span class="m-inline">2 × k<sup>2</sup> ≤ 100</span> hay <span class="m-inline">k<sup>2</sup> ≤ 50</span> cho <code>k ∈ {1, 3, 5, 7}</code> ⇒ có <b>4</b> tủ (<code>2, 18, 50, 98</code>).</li>
        <li><b>Tầng <code>a = 2</code> (<span class="m-inline">2<sup>2</sup> = 4</span>):</b> điều kiện <span class="m-inline">4 × k<sup>2</sup> ≤ 100</span> hay <span class="m-inline">k<sup>2</sup> ≤ 25</span> cho <code>k ∈ {1, 3, 5}</code> ⇒ có <b>3</b> tủ (<code>4, 36, 100</code>).</li>
        <li><b>Tầng <code>a = 3</code> (<span class="m-inline">2<sup>3</sup> = 8</span>):</b> điều kiện <span class="m-inline">8 × k<sup>2</sup> ≤ 100</span> hay <span class="m-inline">k<sup>2</sup> ≤ 12</span> cho <code>k ∈ {1, 3}</code> ⇒ có <b>2</b> tủ (<code>8, 72</code>).</li>
        <li><b>Ba tầng <code>a = 4, 5, 6</code> (<span class="m-inline">2<sup>a</sup> ∈ {16, 32, 64}</span>):</b> mỗi tầng đều chỉ nhận <code>k = 1</code> (vì <code>k = 3</code> cho <code>16 × 9 = 144 &gt; 100</code>) ⇒ có thêm <b>3</b> tủ (<code>16, 32, 64</code>).</li>
      </ul>
      <div class="math-block">Tổng số tủ đang mở = 5 + 4 + 3 + 2 + 3 = 17 (chiếc tủ)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số tủ ở các tầng chẵn (<code>a = 0, 2, 4, 6</code>) ta được <code>5 + 3 + 1 + 1 = 10</code> số chính phương; cộng các tầng lẻ (<code>a = 1, 3, 5</code>) ta được <code>4 + 2 + 1 = 7</code> số dạng hai lần chính phương. Tổng <code>10 + 7 =</code> <b>17</b> chiếc tủ khớp tuyệt đối với Cách 1!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 02 (ID 102): DÃY PHÂN SỐ THEO QUY LUẬT KHỬ LIÊN TIẾP (102-1 .. 102-4)
     ========================================================================= */

  upgradeDetailedV26('102-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>99/100</b> (viết dưới dạng số thập phân là <code>0.99</code>). Áp dụng phép tách từng phân số <code>1/[k(k + 1)] = 1/k − 1/(k + 1)</code> cho <code>k = 1..99</code>, toàn bộ <code>98</code> cặp phân số trung gian tự khử bằng <code>0</code>, chỉ còn lại <code>1 − 1/100 = 99/100</code> tối giản.`,
    answerCalcHtml: `Áp dụng đẳng thức khử liên tiếp ${frac('1', 'k(k + 1)')} = ${frac('1', 'k')} − ${frac('1', 'k + 1')} cho <code>k = 1..99</code>, thu gọn được <code>S = 1 −</code> ${frac('1', '100')} = <b>99/100</b>.`,
    answerVerifyHtml: `Kiểm chứng tổng <code>n</code> phân số đầu <code>S<sub>n</sub> = n/(n + 1)</code>: tại <code>n = 1, 2, 3</code> lần lượt ra <code>1/2</code>, <code>2/3</code>, <code>3/4</code> khớp phép cộng trực tiếp; thay <code>n = 99</code> khẳng định <code>S = 99/100</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử tách trực tiếp trên 3 phân số đầu tiên để tự phát hiện quy luật khử):</b> Nếu quy đồng mẫu số chung của cả <code>99</code> phân số thì mẫu số sẽ lớn khổng lồ không thể tính tay. Thay vào đó, ta quan sát mối liên hệ giữa tử số và hai thừa số dưới mẫu trên 3 phân số đầu tiên:</p>
      <ul>
        <li>Phân số thứ nhất: vì <code>2 − 1 = 1</code> nên <span class="m-inline">${frac('1', '1 × 2')} = ${frac('2 − 1', '1 × 2')} = ${frac('2', '1 × 2')} − ${frac('1', '1 × 2')} = 1 − ${frac('1', '2')}</span>.</li>
        <li>Phân số thứ hai: vì <code>3 − 2 = 1</code> nên <span class="m-inline">${frac('1', '2 × 3')} = ${frac('3 − 2', '2 × 3')} = ${frac('3', '2 × 3')} − ${frac('2', '2 × 3')} = ${frac('1', '2')} − ${frac('1', '3')}</span>.</li>
        <li>Phân số thứ ba: vì <code>4 − 3 = 1</code> nên <span class="m-inline">${frac('1', '3 × 4')} = ${frac('4 − 3', '3 × 4')} = ${frac('4', '3 × 4')} − ${frac('3', '3 × 4')} = ${frac('1', '3')} − ${frac('1', '4')}</span>.</li>
        <li>Cộng thử 3 phân số đầu: <span class="m-inline">(1 − ${frac('1', '2')}) + (${frac('1', '2')} − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '4')}) = 1 − ${frac('1', '4')} = ${frac('3', '4')}</span> (thử quy đồng trực tiếp <span class="m-inline">${frac('1', '2')} + ${frac('1', '6')} + ${frac('1', '12')} = ${frac('6 + 2 + 1', '12')} = ${frac('9', '12')} = ${frac('3', '4')}</span> khớp tuyệt đối!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mỗi phân số trong dãy đều tách được thành hiệu của hai phân số đơn vị liên tiếp để tự triệt tiêu nối đuôi nhau.</p>

      <p><b>Bước 2 (Chứng minh công thức tách tổng quát cho số hạng thứ <code>k</code> với <code>k = 1, 2, ..., 99</code>):</b> Xét phân số tổng quát có mẫu là tích hai số tự nhiên liên tiếp <code>k × (k + 1)</code>. Vì hiệu hai thừa số dưới mẫu là <code>(k + 1) − k = 1</code> bằng đúng tử số <code>1</code>, ta thay tử số <code>1</code> bởi <code>(k + 1) − k</code> rồi tách thành hiệu hai phân số cùng mẫu và rút gọn từng phân số:</p>
      <div class="math-block">${frac('1', 'k × (k + 1)')} = ${frac('(k + 1) − k', 'k × (k + 1)')} = ${frac('k + 1', 'k × (k + 1)')} − ${frac('k', 'k × (k + 1)')} = ${frac('1', 'k')} − ${frac('1', 'k + 1')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Đẳng thức tách <span class="m-inline">${frac('1', 'k × (k + 1)')} = ${frac('1', 'k')} − ${frac('1', 'k + 1')}</span> đúng với mọi số tự nhiên <code>k ≥ 1</code>.</p>

      <p><b>Bước 3 (Thay toàn bộ <code>99</code> phân số vào tổng <code>S</code> và thực hiện phép khử dây chuyền từng dòng):</b></p>
      <ul>
        <li>Viết tổng <code>S</code> sau khi tách từng số hạng từ <code>k = 1</code> đến <code>k = 99</code>:
          <span class="m-inline">S = (1 − ${frac('1', '2')}) + (${frac('1', '2')} − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '4')}) + ··· + (${frac('1', '98')} − ${frac('1', '99')}) + (${frac('1', '99')} − ${frac('1', '100')})</span>.</li>
        <li>Nhóm các cặp phân số đứng liền kề trái dấu nhau: <span class="m-inline">−${frac('1', '2')} + ${frac('1', '2')} = 0</span>; <span class="m-inline">−${frac('1', '3')} + ${frac('1', '3')} = 0</span>; ...; cho tới cặp cuối <span class="m-inline">−${frac('1', '99')} + ${frac('1', '99')} = 0</span>. Tất cả <code>98</code> cặp phân số ở giữa đều triệt tiêu sạch bằng <code>0</code>!</li>
        <li>Trong cả tổng dài chỉ còn sót lại số hạng đầu tiên là <code>1</code> và số hạng trừ cuối cùng là <span class="m-inline">−${frac('1', '100')}</span>. Quy đồng mẫu số <code>100</code> để trừ:
          <span class="m-inline">S = 1 − ${frac('1', '100')} = ${frac('100', '100')} − ${frac('1', '100')} = ${frac('100 − 1', '100')} = ${frac('99', '100')}</span>.</li>
        <li>Kiểm tra tính tối giản: hai số tự nhiên liên tiếp <code>99</code> và <code>100</code> luôn có ước chung lớn nhất bằng <code>1</code> (vì nếu cùng chia hết cho <code>d</code> thì hiệu <code>100 − 99 = 1</code> cũng chia hết cho <code>d</code>, suy ra <code>d = 1</code>), nên phân số đã tối giản.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị rút gọn tối giản của tổng <code>S</code> là <span class="m-inline">${frac('99', '100')}</span> (hay <code>0.99</code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu quy luật tổng của <code>n</code> phân số đầu tiên luôn bằng <span class="m-inline">${frac('n', 'n + 1')}</span>: tại <code>n = 1</code> cho <code>1/2</code> ✓; tại <code>n = 2</code> cho <code>2/3</code> ✓; tại <code>n = 3</code> cho <code>3/4</code> ✓; tại <code>n = 4</code> cộng thêm <code>1/(4 × 5) = 1/20</code> vào <code>3/4 = 15/20</code> cho <code>16/20 = 4/5</code> ✓. Thay <code>n = 99</code> khẳng định kết quả chính xác của <code>S</code> là <b>99/100</b> (hoặc số thập phân <code>0.99</code>).</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tính thử 3 tổng riêng phần đầu tiên để phát hiện quy luật từ số nhỏ):</b> Ký hiệu <span class="m-inline">S<sub>n</sub></span> là tổng của <code>n</code> phân số đầu tiên trong dãy. Ta thực hiện phép cộng phân số Lớp 6 cho <code>n = 1, 2, 3</code>:</p>
      <ul>
        <li>Với <code>n = 1</code>: <span class="m-inline">S<sub>1</sub> = ${frac('1', '1 × 2')} = ${frac('1', '2')}</span>.</li>
        <li>Với <code>n = 2</code>: <span class="m-inline">S<sub>2</sub> = ${frac('1', '2')} + ${frac('1', '2 × 3')} = ${frac('3', '6')} + ${frac('1', '6')} = ${frac('4', '6')} = ${frac('2', '3')}</span>.</li>
        <li>Với <code>n = 3</code>: <span class="m-inline">S<sub>3</sub> = ${frac('2', '3')} + ${frac('1', '3 × 4')} = ${frac('8', '12')} + ${frac('1', '12')} = ${frac('9', '12')} = ${frac('3', '4')}</span>.</li>
      </ul>
      <p>Quan sát ba kết quả <code>1/2, 2/3, 3/4</code>, tử số luôn bằng số lượng số hạng <code>n</code> còn mẫu số luôn lớn hơn tử số <code>1</code> đơn vị, nên ta dự đoán <span class="m-inline">S<sub>n</sub> = ${frac('n', 'n + 1')}</span>.</p>
      <p><b>Bước 2 (Chứng minh quy luật nối tiếp bằng tính chất phân phối Lớp 6):</b> Giả sử tổng của <code>n − 1</code> số hạng đầu đã bằng <span class="m-inline">S<sub>n−1</sub> = ${frac('n − 1', 'n')}</span>. Khi cộng thêm phân số thứ <code>n</code> là <span class="m-inline">${frac('1', 'n × (n + 1)')}</span>, ta quy đồng mẫu số chung <code>n × (n + 1)</code> (nhân cả tử và mẫu của phân số đầu với <code>n + 1</code>):</p>
      <div class="math-block">S<sub>n</sub> = ${frac('(n − 1) × (n + 1) + 1', 'n × (n + 1)')} = ${frac('[n × (n + 1) − 1 × (n + 1)] + 1', 'n × (n + 1)')} = ${frac('(n<sup>2</sup> + n − n − 1) + 1', 'n × (n + 1)')} = ${frac('n<sup>2</sup>', 'n × (n + 1)')} = ${frac('n', 'n + 1')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép chứng minh ở Bước 2 đảm bảo công thức <span class="m-inline">S<sub>n</sub> = ${frac('n', 'n + 1')}</span> đúng lan truyền từ <code>n = 1</code> tới mọi số tự nhiên <code>n</code>! Vì tổng <code>S</code> của đề bài có số hạng cuối là <code>1 / (99 × 100)</code> ứng với <code>n = 99</code>, thay <code>n = 99</code> ta được <span class="m-inline">S<sub>99</sub> = ${frac('99', '99 + 1')} =</span> <b>99/100</b>, trùng khớp hoàn toàn với phương pháp khử dây chuyền.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Biểu diễn các phân số đơn vị thành 100 vạch chia trên đoạn thẳng từ <code>0</code> đến <code>1</code>):</b> Trên trục số nằm ngang xét đoạn thẳng từ vạch <code>0</code> đến vạch <code>1</code> (có tổng độ dài bằng <code>1</code> đơn vị). Ta đánh dấu <code>100</code> vạch chia tương ứng với các phân số đơn vị sắp xếp tăng dần từ trái sang phải:</p>
      <ul>
        <li>Vạch nhỏ nhất bên trái là <span class="m-inline">${frac('1', '100')}</span>, tiếp đến là <span class="m-inline">${frac('1', '99')}, ${frac('1', '98')}, ..., ${frac('1', '3')}, ${frac('1', '2')}</span>, và vạch lớn nhất ngoài cùng bên phải là <span class="m-inline">${frac('1', '1')} = 1</span>.</li>
        <li>Giữa <code>100</code> vạch chia liên tiếp này tạo thành đúng <code>100 − 1 = 99</code> đoạn thẳng nhỏ nối đuôi sát khít nhau, không chồng lấn và không hở khe nào.</li>
      </ul>
      <p><b>Bước 2 (Tính độ dài hình học của từng đoạn thẳng nhỏ kẹp giữa hai vạch liền kề):</b> Xét đoạn thẳng nhỏ nằm giữa vạch bên trái <span class="m-inline">${frac('1', 'k + 1')}</span> và vạch bên phải <span class="m-inline">${frac('1', 'k')}</span> (với <code>k = 1, 2, ..., 99</code>). Độ dài của đoạn thẳng bằng tọa độ vạch phải trừ tọa độ vạch trái:</p>
      <div class="math-block">Độ dài đoạn thứ k = ${frac('1', 'k')} − ${frac('1', 'k + 1')} = ${frac('(k + 1) − k', 'k × (k + 1)')} = ${frac('1', 'k × (k + 1)')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ công thức ở Bước 2, tổng <code>S</code> gồm <code>99</code> phân số của đề bài chính là <b>tổng độ dài của cả <code>99</code> đoạn thẳng nhỏ nối tiếp nhau</b> trải dài liên tục từ điểm đầu mút bên trái <span class="m-inline">${frac('1', '100')}</span> đến điểm đầu mút bên phải là <code>1</code>! Vậy tổng độ dài bắt buộc bằng khoảng cách giữa hai đầu mút ngoài cùng: <span class="m-inline">S = 1 − ${frac('1', '100')} =</span> <b>99/100</b> (hay <code>0.99</code>), kiểm chứng hình học khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('102-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>49/99</b>. Do hiệu hai thừa số lẻ liên tiếp dưới mẫu bằng <code>2</code>, ta tách mỗi số hạng thành <code>(1/2) × [1/m − 1/(m + 2)]</code>; đặt <code>1/2</code> ra ngoài và khử hết các cặp giữa còn lại <code>(1/2) × (1 − 1/99) = 49/99</code>.`,
    answerCalcHtml: `Tách từng số hạng <code>1/[m(m + 2)] = (1/2) × [1/m − 1/(m + 2)]</code> với <code>m = 1, 3, ..., 97</code>; khử liên tiếp được <code>B = (1/2) × (1 − 1/99) = (1/2) × (98/99) =</code> <b>49/99</b>.`,
    answerVerifyHtml: `Thử công thức <code>B<sub>k</sub> = k/(2k + 1)</code>: tại <code>k = 2</code> công thức cho <code>2/5</code> khớp phép cộng <code>1/3 + 1/15 = 2/5</code>; với <code>49</code> số hạng từ <code>1</code> đến <code>97</code> cho <code>49/99</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử cộng trực tiếp 2 phân số đầu tiên để phát hiện vai trò của hệ số <span class="m-inline">${frac('1', '2')}</span>):</b> Nhiều học sinh vội vàng viết <code>1 / (1 × 3) = 1 − 1/3</code> giống Đề 1 là mắc sai lầm ngay! Hãy kiểm tra trực tiếp bằng phép quy đồng Lớp 6 để thấy rõ bản chất:</p>
      <ul>
        <li>Cộng trực tiếp 2 phân số đầu tiên của biểu thức <code>B</code>: <span class="m-inline">${frac('1', '1 × 3')} + ${frac('1', '3 × 5')} = ${frac('1', '3')} + ${frac('1', '15')} = ${frac('5', '15')} + ${frac('1', '15')} = ${frac('6', '15')} = ${frac('2', '5')}</span>.</li>
        <li>Trong khi đó nếu chỉ lấy hiệu trực tiếp <span class="m-inline">1 − ${frac('1', '3')} = ${frac('3 − 1', '3')} = ${frac('2', '3')}</span>, tử số thu được là <code>2</code> chứ không phải <code>1</code> (lớn gấp đôi phân số gốc <span class="m-inline">${frac('1', '3')}</span>)!</li>
        <li>Nguyên nhân là vì hai số lẻ liên tiếp dưới mẫu cách nhau <code>3 − 1 = 2</code> đơn vị, nên muốn quay về đúng tử số <code>1</code> ban đầu ta bắt buộc phải nhân thêm hệ số chia đôi <span class="m-inline">${frac('1', '2')}</span> ở phía trước.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với bước nhảy dưới mẫu bằng <code>2</code>, mỗi hiệu phân số đơn vị phải nhân với hệ số <span class="m-inline">${frac('1', '2')}</span>.</p>

      <p><b>Bước 2 (Thiết lập công thức tách chính xác cho phân số tổng quát mẫu tích hai số lẻ liên tiếp):</b> Xét số lẻ <code>m</code> chạy trong tập hợp <code>{1, 3, 5, ..., 97}</code>. Vì <code>(m + 2) − m = 2</code>, ta nhân tử số với <code>2</code> đồng thời nhân bên ngoài với <span class="m-inline">${frac('1', '2')}</span> để giá trị phân số không đổi:</p>
      <div class="math-block">${frac('1', 'm × (m + 2)')} = ${frac('1', '2')} × ${frac('2', 'm × (m + 2)')} = ${frac('1', '2')} × ${frac('(m + 2) − m', 'm × (m + 2)')} = ${frac('1', '2')} × (${frac('1', 'm')} − ${frac('1', 'm + 2')})</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi số hạng trong tổng <code>B</code> đều viết được thành <span class="m-inline">${frac('1', '2')} × (${frac('1', 'm')} − ${frac('1', 'm + 2')})</span>.</p>

      <p><b>Bước 3 (Đặt thừa số chung <span class="m-inline">${frac('1', '2')}</span> ra ngoài và tính tuần tự từng phép tính):</b></p>
      <ul>
        <li>Áp dụng công thức Bước 2 cho tất cả các số hạng từ <code>m = 1</code> đến <code>m = 97</code> và đặt thừa số chung <span class="m-inline">${frac('1', '2')}</span> ra ngoài ngoặc vuông:
          <span class="m-inline">B = ${frac('1', '2')} × [(1 − ${frac('1', '3')}) + (${frac('1', '3')} − ${frac('1', '5')}) + (${frac('1', '5')} − ${frac('1', '7')}) + ··· + (${frac('1', '95')} − ${frac('1', '97')}) + (${frac('1', '97')} − ${frac('1', '99')})]</span>.</li>
        <li>Khử các cặp phân số trái dấu đứng kề nhau bên trong ngoặc vuông: <span class="m-inline">−${frac('1', '3')} + ${frac('1', '3')} = 0</span>; <span class="m-inline">−${frac('1', '5')} + ${frac('1', '5')} = 0</span>; ...; <span class="m-inline">−${frac('1', '97')} + ${frac('1', '97')} = 0</span>. Toàn bộ phần giữa bằng <code>0</code>, trong ngoặc vuông chỉ còn lại số đầu trừ số cuối:
          <span class="m-inline">1 − ${frac('1', '99')} = ${frac('99', '99')} − ${frac('1', '99')} = ${frac('99 − 1', '99')} = ${frac('98', '99')}</span>.</li>
        <li>Nhân kết quả trong ngoặc với hệ số <span class="m-inline">${frac('1', '2')}</span> bên ngoài và rút gọn tử số <code>98</code> cho mẫu số <code>2</code> (vì <code>98 ÷ 2 = 49</code>):
          <span class="m-inline">B = ${frac('1', '2')} × ${frac('98', '99')} = ${frac('98 ÷ 2', '99')} = ${frac('49', '99')}</span>.</li>
        <li>Kiểm tra phân số tối giản: tử số <code>49 = 7 × 7</code> chỉ có ước nguyên tố là <code>7</code>, còn mẫu số <code>99 = 7 × 14 + 1</code> chia <code>7</code> dư <code>1</code> (không chia hết cho <code>7</code>), nên <span class="m-inline">${frac('49', '99')}</span> đã tối giản hoàn toàn.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Kết quả rút gọn tối giản của biểu thức <code>B</code> là <span class="m-inline">${frac('49', '99')}</span>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra công thức <span class="m-inline">${frac('1', '2')} × (1 − ${frac('1', 'số lẻ cuối')})</span> trên 3 số hạng đầu (số lẻ cuối là <code>7</code>): công thức cho <span class="m-inline">${frac('1', '2')} × (1 − ${frac('1', '7')}) = ${frac('1', '2')} × ${frac('6', '7')} = ${frac('3', '7')}</span>; kiểm chứng bằng phép cộng trực tiếp <span class="m-inline">${frac('2', '5')} + ${frac('1', '5 × 7')} = ${frac('14 + 1', '35')} = ${frac('15', '35')} = ${frac('3', '7')}</span> (khớp 100%!). Vậy giá trị chính xác của <code>B</code> là <b>49/99</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tính thử 3 tổng đầu tiên để phát hiện công thức theo số lượng phân số <code>k</code>):</b> Gọi <span class="m-inline">B<sub>k</sub></span> là tổng của <code>k</code> phân số đầu tiên trong dãy (số hạng thứ <code>k</code> có mẫu là <code>(2k − 1) × (2k + 1)</code>):</p>
      <ul>
        <li>Khi <code>k = 1</code>: <span class="m-inline">B<sub>1</sub> = ${frac('1', '1 × 3')} = ${frac('1', '3')}</span>.</li>
        <li>Khi <code>k = 2</code>: <span class="m-inline">B<sub>2</sub> = ${frac('1', '3')} + ${frac('1', '15')} = ${frac('5 + 1', '15')} = ${frac('6', '15')} = ${frac('2', '5')}</span>.</li>
        <li>Khi <code>k = 3</code>: <span class="m-inline">B<sub>3</sub> = ${frac('2', '5')} + ${frac('1', '35')} = ${frac('14 + 1', '35')} = ${frac('15', '35')} = ${frac('3', '7')}</span>.</li>
      </ul>
      <p>Từ ba phân số <code>1/3, 2/5, 3/7</code>, ta thấy tử số luôn là <code>k</code> còn mẫu số là số lẻ <code>2k + 1</code>, tức <span class="m-inline">B<sub>k</sub> = ${frac('k', '2k + 1')}</span>.</p>
      <p><b>Bước 2 (Chứng minh công thức bằng phép quy đồng và đặt nhân tử chung Lớp 6):</b> Giả sử tổng của <code>k − 1</code> phân số đầu bằng <span class="m-inline">B<sub>k−1</sub> = ${frac('k − 1', '2k − 1')}</span>. Cộng thêm phân số thứ <code>k</code> là <span class="m-inline">${frac('1', '(2k − 1) × (2k + 1)')}</span> với mẫu chung <code>(2k − 1) × (2k + 1)</code>:</p>
      <div class="math-block">B<sub>k</sub> = ${frac('(k − 1) × (2k + 1) + 1', '(2k − 1) × (2k + 1)')} = ${frac('(2k<sup>2</sup> − k − 1) + 1', '(2k − 1) × (2k + 1)')} = ${frac('k × (2k − 1)', '(2k − 1) × (2k + 1)')} = ${frac('k', '2k + 1')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đếm số lượng phân số trong tổng <code>B</code> theo thừa số lẻ đứng đầu mỗi mẫu <code>1, 3, 5, ..., 97</code> (bước nhảy <code>2</code>): số số hạng là <code>k = (97 − 1) ÷ 2 + 1 = 96 ÷ 2 + 1 = 48 + 1 = 49</code> phân số. Thay <code>k = 49</code> vào công thức đã chứng minh được <span class="m-inline">B<sub>49</sub> = ${frac('49', '2 × 49 + 1')} =</span> <b>49/99</b>, khớp tuyệt đối với Cách 1!</p>
    `
  });

  upgradeDetailedV26('102-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>21/40</b> (hay số thập phân <code>0.525</code>). Tách mỗi ngoặc <code>1 − 1/k<sup>2</sup> = [(k − 1)/k] × [(k + 1)/k]</code> cho <code>k = 2..20</code>, hai chuỗi tích rút gọn chéo lần lượt còn <code>1/20</code> và <code>21/2</code>, nhân lại được <code>(1/20) × (21/2) = 21/40</code>.`,
    answerCalcHtml: `Áp dụng phép tách <code>1 − 1/k<sup>2</sup> = [(k − 1)/k] × [(k + 1)/k]</code> cho <code>k = 2..20</code>: giản ước chéo hai chuỗi tích được <code>P = (1/20) × (21/2) =</code> <b>21/40</b> (hay <code>0.525</code>).`,
    answerVerifyHtml: `Kiểm chứng công thức <code>P<sub>n</sub> = (n + 1)/(2n)</code> tại <code>n = 3</code>: công thức cho <code>4/6 = 2/3</code>, khớp hoàn toàn với phép nhân trực tiếp <code>(3/4) × (8/9) = 24/36 = 2/3</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh đẳng thức <code>k<sup>2</sup> − 1 = (k − 1) × (k + 1)</code> từ gốc bằng tính chất phân phối Lớp 6):</b> Nếu tính từng ngoặc thành <code>3/4 × 8/9 × 15/16 × ... × 399/400</code> rồi nhân tử với tử, mẫu với mẫu thì các con số sẽ vượt hàng chục tỉ. Bí quyết nằm ở chỗ tách tử số <code>k<sup>2</sup> − 1</code> thành tích hai số:</p>
      <ul>
        <li>Với mọi số tự nhiên <code>k ≥ 2</code>, áp dụng tính chất nhân một hiệu với một tổng: <code>(k − 1) × (k + 1) = k × (k + 1) − 1 × (k + 1) = (k<sup>2</sup> + k) − k − 1 = k<sup>2</sup> − 1</code> (hai số <code>+k</code> và <code>−k</code> tự triệt tiêu bằng <code>0</code>!).</li>
        <li>Thử tính trực tiếp tích của 2 ngoặc đầu tiên (<code>k = 2</code> và <code>k = 3</code>) để làm mốc kiểm tra: <span class="m-inline">(1 − ${frac('1', '4')}) × (1 − ${frac('1', '9')}) = ${frac('3', '4')} × ${frac('8', '9')} = ${frac('24', '36')} = ${frac('2', '3')}</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với mọi <code>k ≥ 2</code>, hiệu <code>k<sup>2</sup> − 1</code> luôn tách được thành tích hai số chẵn/lẻ cách nhau 2 đơn vị là <code>(k − 1) × (k + 1)</code>.</p>

      <p><b>Bước 2 (Biến đổi ngoặc tổng quát thứ <code>k</code> thành tích của hai phân số kề nhau):</b> Quy đồng mẫu số <span class="m-inline">k<sup>2</sup> = k × k</span> bên trong ngoặc thứ <code>k</code> rồi tách thành tích hai phân số:</p>
      <div class="math-block">1 − ${frac('1', 'k<sup>2</sup>')} = ${frac('k<sup>2</sup> − 1', 'k<sup>2</sup>')} = ${frac('(k − 1) × (k + 1)', 'k × k')} = ${frac('k − 1', 'k')} × ${frac('k + 1', 'k')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Mỗi ngoặc trong biểu thức <code>P</code> tách thành một phân số "tử nhỏ hơn mẫu 1 đơn vị" nhân với một phân số "tử lớn hơn mẫu 1 đơn vị".</p>

      <p><b>Bước 3 (Gom thành hai chuỗi tích riêng biệt cho <code>k = 2..20</code> và giản ước chéo từng nấc):</b> Nhờ tính chất giao hoán và kết hợp của phép nhân phân số, ta gom toàn bộ <code>19</code> phân số dạng <span class="m-inline">${frac('k − 1', 'k')}</span> vào Chuỗi 1, và toàn bộ <code>19</code> phân số dạng <span class="m-inline">${frac('k + 1', 'k')}</span> vào Chuỗi 2:</p>
      <ul>
        <li><b>Tính Chuỗi tích 1 (thay <code>k = 2, 3, 4, ..., 20</code> vào <span class="m-inline">${frac('k − 1', 'k')}</span>):</b>
          <span class="m-inline">P<sub>trái</sub> = ${frac('1', '2')} × ${frac('2', '3')} × ${frac('3', '4')} × ··· × ${frac('18', '19')} × ${frac('19', '20')}</span>. Các thừa số <code>2, 3, 4, ..., 19</code> vừa nằm dưới mẫu trước vừa nằm trên tử ngay sau nên rút gọn hết cho nhau bằng <code>1</code>, chỉ còn lại tử số đầu <code>1</code> trên mẫu số cuối <code>20</code>, tức <span class="m-inline">P<sub>trái</sub> = ${frac('1', '20')}</span>.</li>
        <li><b>Tính Chuỗi tích 2 (thay <code>k = 2, 3, 4, ..., 20</code> vào <span class="m-inline">${frac('k + 1', 'k')}</span>):</b>
          <span class="m-inline">P<sub>phải</sub> = ${frac('3', '2')} × ${frac('4', '3')} × ${frac('5', '4')} × ··· × ${frac('20', '19')} × ${frac('21', '20')}</span>. Các thừa số <code>3, 4, 5, ..., 20</code> trên tử trước rút gọn hết với mẫu ngay sau, chỉ còn lại tử số cuối <code>21</code> trên mẫu số đầu <code>2</code>, tức <span class="m-inline">P<sub>phải</sub> = ${frac('21', '2')}</span>.</li>
        <li><b>Nhân hai chuỗi lại để ra <code>P</code>:</b>
          <span class="m-inline">P = P<sub>trái</sub> × P<sub>phải</sub> = ${frac('1', '20')} × ${frac('21', '2')} = ${frac('1 × 21', '20 × 2')} = ${frac('21', '40')}</span>. Vì <code>21 = 3 × 7</code> chỉ chia hết cho nguyên tố <code>3, 7</code> còn <code>40 = 2<sup>3</sup> × 5</code> chỉ chia hết cho nguyên tố <code>2, 5</code> nên phân số đã tối giản.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tích của cả 19 thừa số rút gọn chính xác thành <span class="m-inline">${frac('21', '40')}</span> (đổi sang số thập phân: <code>21 ÷ 40 = 525 ÷ 1000 = 0.525</code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Công thức tổng quát khi nhân tới ngoặc <span class="m-inline">1 − ${frac('1', 'n<sup>2</sup>')}</span> là <span class="m-inline">${frac('1', 'n')} × ${frac('n + 1', '2')} = ${frac('n + 1', '2 × n')}</span>. Thử lại tại <code>n = 3</code> được <span class="m-inline">${frac('3 + 1', '2 × 3')} = ${frac('4', '6')} = ${frac('2', '3')}</span> (khớp 100% phép nhân trực tiếp Bước 1); thử thêm <code>n = 4</code> được <span class="m-inline">${frac('5', '8')}</span>, khớp với <span class="m-inline">${frac('2', '3')} × ${frac('15', '16')} = ${frac('30', '48')} = ${frac('5', '8')}</span> ✓. Tại <code>n = 20</code>, giá trị chính xác của <code>P</code> là <b>21/40</b> (hay <code>0.525</code>).</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tính thử 3 tích đầu tiên để bắt quy luật và kiểm chứng từng nấc):</b> Gọi <span class="m-inline">P<sub>k</sub></span> là tích các ngoặc tính từ <span class="m-inline">1 − ${frac('1', '2<sup>2</sup>')}</span> đến <span class="m-inline">1 − ${frac('1', 'k<sup>2</sup>')}</span>:</p>
      <ul>
        <li>Tại <code>k = 2</code>: <span class="m-inline">P<sub>2</sub> = 1 − ${frac('1', '4')} = ${frac('3', '4')} = ${frac('2 + 1', '2 × 2')}</span>.</li>
        <li>Tại <code>k = 3</code>: <span class="m-inline">P<sub>3</sub> = ${frac('3', '4')} × ${frac('8', '9')} = ${frac('24', '36')} = ${frac('2', '3')} = ${frac('3 + 1', '2 × 3')}</span>.</li>
        <li>Tại <code>k = 4</code>: <span class="m-inline">P<sub>4</sub> = ${frac('2', '3')} × ${frac('15', '16')} = ${frac('30', '48')} = ${frac('5', '8')} = ${frac('4 + 1', '2 × 4')}</span>.</li>
      </ul>
      <p>Ta nhận ra quy luật rất đẹp: tích dừng ở <span class="m-inline">k<sup>2</sup></span> luôn bằng <span class="m-inline">P<sub>k</sub> = ${frac('k + 1', '2 × k')}</span>.</p>
      <p><b>Bước 2 (Chứng minh quy luật truyền tiếp từ bậc <code>k − 1</code> sang bậc <code>k</code>):</b> Giả sử công thức đã đúng tới bậc <code>k − 1</code>, nghĩa là <span class="m-inline">P<sub>k−1</sub> = ${frac('(k − 1) + 1', '2 × (k − 1)')} = ${frac('k', '2 × (k − 1)')}</span>. Khi nhân tiếp với ngoặc thứ <code>k</code> là <span class="m-inline">1 − ${frac('1', 'k<sup>2</sup>')} = ${frac('(k − 1) × (k + 1)', 'k × k')}</span>, ta giản ước trực tiếp:</p>
      <div class="math-block">P<sub>k</sub> = P<sub>k−1</sub> × (1 − ${frac('1', 'k<sup>2</sup>')}) = ${frac('k', '2 × (k − 1)')} × ${frac('(k − 1) × (k + 1)', 'k × k')} = ${frac('k + 1', '2 × k')}</div>
      <p><i>Giải thích giản ước:</i> Thừa số <code>(k − 1)</code> ở mẫu đầu khử sạch với <code>(k − 1)</code> ở tử sau; thừa số <code>k</code> ở tử đầu khử bớt một chữ <code>k</code> ở mẫu <code>k × k</code>, còn đúng <code>(k + 1) / (2 × k)</code>!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì công thức đúng tại <code>k = 2</code> nên đúng nối tiếp cho tới mọi <code>k ≥ 2</code>. Thay giá trị cuối cùng của đề bài <code>k = 20</code> vào công thức: <span class="m-inline">P<sub>20</sub> = ${frac('20 + 1', '2 × 20')} =</span> <b>21/40</b> (tức <code>0.525</code>), kiểm chứng khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('102-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>189/760</b>. Tách mỗi phân số thành <code>(1/2) × [1/(k(k + 1)) − 1/((k + 1)(k + 2))]</code> với <code>k = 1..18</code>, khử sạch các cặp giữa còn lại <code>(1/2) × (1/2 − 1/380) = (1/2) × (189/380) = 189/760</code> tối giản.`,
    answerCalcHtml: `Tách <code>1/[k(k + 1)(k + 2)] = (1/2) × [1/(k(k + 1)) − 1/((k + 1)(k + 2))]</code> cho <code>k = 1..18</code>; thu gọn được <code>T = (1/2) × (1/2 − 1/380) =</code> <b>189/760</b>.`,
    answerVerifyHtml: `Thử công thức <code>T<sub>n</sub> = n(n + 3)/[4(n + 1)(n + 2)]</code> tại <code>n = 2</code>: ra <code>10/48 = 5/24</code>, khớp phép cộng <code>1/6 + 1/24 = 5/24</code>; tại <code>n = 18</code> ra <code>189/760</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Khám phá cách tách mẫu 3 thừa số thành hiệu hai mẫu 2 thừa số trên số hạng đầu):</b> Dưới mẫu mỗi phân số nay là tích của <b>3 số tự nhiên liên tiếp</b> như <code>1 × 2 × 3</code>, <code>2 × 3 × 4</code>... Nếu tách thành hai phân số có mẫu là tích <b>2 số liên tiếp</b> dùng chung số ở giữa thì điều gì xảy ra? Ta thử ngay với số hạng đầu tiên:</p>
      <ul>
        <li>Xét hiệu hai phân số mẫu 2 thừa số: <span class="m-inline">${frac('1', '1 × 2')} − ${frac('1', '2 × 3')}</span>. Quy đồng về mẫu chung <code>1 × 2 × 3</code>: <span class="m-inline">${frac('3', '1 × 2 × 3')} − ${frac('1', '1 × 2 × 3')} = ${frac('3 − 1', '1 × 2 × 3')} = ${frac('2', '1 × 2 × 3')}</span>.</li>
        <li>Kết quả trên có tử số bằng <code>2</code> (gấp đôi số hạng gốc <span class="m-inline">${frac('1', '1 × 2 × 3')}</span>). Vậy chỉ cần nhân thêm hệ số chia đôi <span class="m-inline">${frac('1', '2')}</span> ở ngoài là khớp khít!</li>
        <li>Tính sẵn tổng 2 số hạng đầu để lát nữa thử lại: <span class="m-inline">${frac('1', '1 × 2 × 3')} + ${frac('1', '2 × 3 × 4')} = ${frac('1', '6')} + ${frac('1', '24')} = ${frac('4', '24')} + ${frac('1', '24')} = ${frac('5', '24')}</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mẫu 3 thừa số liên tiếp khử dây chuyền bằng cách hạ bậc xuống hiệu hai phân số có mẫu 2 thừa số liên tiếp kèm hệ số <span class="m-inline">${frac('1', '2')}</span>.</p>

      <p><b>Bước 2 (Chứng minh công thức tách tổng quát cho số hạng thứ <code>k</code> với <code>k = 1, 2, ..., 18</code>):</b> Ở mẫu số <code>k × (k + 1) × (k + 2)</code>, hiệu giữa thừa số cuối và thừa số đầu luôn cố định bằng <code>(k + 2) − k = 2</code>. Ta nhân và chia cho <code>2</code> rồi tách tử số:</p>
      <div class="math-block">${frac('1', 'k × (k + 1) × (k + 2)')} = ${frac('1', '2')} × ${frac('(k + 2) − k', 'k × (k + 1) × (k + 2)')} = ${frac('1', '2')} × [${frac('1', 'k × (k + 1)')} − ${frac('1', '(k + 1) × (k + 2)')}]</div>
      <p><i>Giải thích từng phép rút gọn:</i> Ở phân số thứ nhất, thừa số <code>(k + 2)</code> trên tử rút gọn hết với <code>(k + 2)</code> dưới mẫu nên còn mẫu <code>k × (k + 1)</code>; ở phân số thứ hai, thừa số <code>k</code> trên tử rút gọn hết với <code>k</code> dưới mẫu nên còn mẫu <code>(k + 1) × (k + 2)</code>.</p>
      <p>✅ <b>Chốt Bước 2:</b> Phân số cuối của ngoặc thứ <code>k</code> giống hệt phân số đầu của ngoặc thứ <code>k + 1</code> nhưng trái dấu nhau!</p>

      <p><b>Bước 3 (Thực hiện phép khử dây chuyền từ <code>k = 1</code> đến <code>k = 18</code> và tính từng phép tính số học):</b></p>
      <ul>
        <li>Đặt thừa số chung <span class="m-inline">${frac('1', '2')}</span> ra ngoài toàn bộ <code>18</code> ngoặc:
          <span class="m-inline">T = ${frac('1', '2')} × [(${frac('1', '1 × 2')} − ${frac('1', '2 × 3')}) + (${frac('1', '2 × 3')} − ${frac('1', '3 × 4')}) + ··· + (${frac('1', '18 × 19')} − ${frac('1', '19 × 20')})]</span>.</li>
        <li>Khử sạch cả <code>17</code> cặp phân số đối dấu ở giữa (từ <span class="m-inline">${frac('1', '2 × 3')}</span> cho đến <span class="m-inline">${frac('1', '18 × 19')}</span>), bên trong ngoặc vuông chỉ còn lại phân số đầu tiên trừ đi phân số cuối cùng:
          <span class="m-inline">${frac('1', '1 × 2')} − ${frac('1', '19 × 20')} = ${frac('1', '2')} − ${frac('1', '380')}</span> (vì <code>19 × 20 = 380</code>).</li>
        <li>Quy đồng hai phân số trong ngoặc với mẫu số chung là <code>380</code> (ta lấy <code>380 ÷ 2 = 190</code>):
          <span class="m-inline">${frac('1', '2')} − ${frac('1', '380')} = ${frac('190', '380')} − ${frac('1', '380')} = ${frac('190 − 1', '380')} = ${frac('189', '380')}</span>.</li>
        <li>Nhân với hệ số <span class="m-inline">${frac('1', '2')}</span> bên ngoài (mẫu số <code>2 × 380 = 760</code>):
          <span class="m-inline">T = ${frac('1', '2')} × ${frac('189', '380')} = ${frac('189', '760')}</span>. Kiểm tra tối giản: <code>189 = 27 × 7 = 3<sup>3</sup> × 7</code> chỉ chia hết cho nguyên tố <code>3</code> và <code>7</code>; trong khi <code>760</code> có tổng chữ số <code>7 + 6 + 0 = 13</code> không chia hết cho <code>3</code>, và <code>760 = 7 × 108 + 4</code> không chia hết cho <code>7</code> ⇒ phân số đã tối giản hoàn toàn!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng <code>T</code> thu gọn thành phân số tối giản <span class="m-inline">${frac('189', '760')}</span>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử công thức rút gọn <span class="m-inline">${frac('1', '2')} × (${frac('1', '2')} − ${frac('1', '(n + 1) × (n + 2)')})</span> tại <code>n = 2</code> (tổng 2 số hạng đầu): <span class="m-inline">${frac('1', '2')} × (${frac('1', '2')} − ${frac('1', '3 × 4')}) = ${frac('1', '2')} × (${frac('6 − 1', '12')}) = ${frac('1', '2')} × ${frac('5', '12')} = ${frac('5', '24')}</span> (khớp 100% phép cộng trực tiếp ở Bước 1!). Thử thêm <code>n = 3</code> được <span class="m-inline">${frac('1', '2')} × (${frac('1', '2')} − ${frac('1', '20')}) = ${frac('9', '40')}</span>, khớp với <span class="m-inline">${frac('5', '24')} + ${frac('1', '60')} = ${frac('25 + 2', '120')} = ${frac('27', '120')} = ${frac('9', '40')}</span> ✓. Vậy tổng <code>T</code> bằng <b>189/760</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập công thức tổng riêng phần gọn theo <code>n</code> bằng biến đổi đại số Lớp 6):</b> Khi dừng ở số hạng thứ <code>n</code> là <span class="m-inline">${frac('1', 'n × (n + 1) × (n + 2)')}</span>, ta thử tính 3 tổng đầu tiên để nhận diện dạng phân số chung:</p>
      <ul>
        <li>Với <code>n = 1</code>: <span class="m-inline">T<sub>1</sub> = ${frac('1', '6')} = ${frac('1 × 4', '4 × 2 × 3')}</span>.</li>
        <li>Với <code>n = 2</code>: <span class="m-inline">T<sub>2</sub> = ${frac('1', '6')} + ${frac('1', '24')} = ${frac('5', '24')} = ${frac('2 × 5', '4 × 3 × 4')}</span>.</li>
        <li>Với <code>n = 3</code>: <span class="m-inline">T<sub>3</sub> = ${frac('5', '24')} + ${frac('1', '60')} = ${frac('27', '120')} = ${frac('9', '40')} = ${frac('3 × 6', '4 × 4 × 5')}</span>.</li>
      </ul>
      <p>Từ quy luật tử số <code>1 × 4, 2 × 5, 3 × 6</code> và mẫu số <code>4 × 2 × 3, 4 × 3 × 4, 4 × 4 × 5</code>, ta phát hiện công thức tổng của <code>n</code> số hạng đầu là <span class="m-inline">T<sub>n</sub> = ${frac('n × (n + 3)', '4 × (n + 1) × (n + 2)')}</span>.</p>
      <p><b>Bước 2 (Chứng minh chặt chẽ công thức tổng riêng phần cho mọi <code>n ≥ 1</code>):</b> Ta kiểm tra hiệu giữa hai công thức liên tiếp <span class="m-inline">T<sub>n</sub> − T<sub>n−1</sub></span> bằng cách quy đồng lên mẫu chung <code>4 × n × (n + 1) × (n + 2)</code>:</p>
      <div class="math-block">T<sub>n</sub> − T<sub>n−1</sub> = ${frac('n<sup>2</sup> × (n + 3) − (n − 1) × (n + 2)<sup>2</sup>', '4 × n × (n + 1) × (n + 2)')} = ${frac('(n<sup>3</sup> + 3n<sup>2</sup>) − (n<sup>3</sup> + 3n<sup>2</sup> − 4)', '4 × n × (n + 1) × (n + 2)')} = ${frac('4', '4 × n × (n + 1) × (n + 2)')} = ${frac('1', 'n × (n + 1) × (n + 2)')}</div>
      <p>Vì <span class="m-inline">T<sub>1</sub> = ${frac('1 × 4', '4 × 2 × 3')} = ${frac('1', '6')}</span> đúng ở bước đầu và mỗi bước tăng <code>n</code> lên 1 đều cộng thêm đúng số hạng thứ <code>n</code> của đề bài, nên công thức trên đúng tuyệt đối với mọi <code>n</code>!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Số hạng cuối cùng của đề bài là <code>1 / (18 × 19 × 20)</code> tương ứng với <code>n = 18</code>. Thay <code>n = 18</code> vào công thức tổng quát: <span class="m-inline">T<sub>18</sub> = ${frac('18 × (18 + 3)', '4 × 19 × 20')} = ${frac('18 × 21', '4 × 380')}</span>; rút gọn cả tử và mẫu cho <code>2</code> (lấy <code>18 ÷ 2 = 9</code> và <code>4 ÷ 2 = 2</code>) ta thu được <span class="m-inline">${frac('9 × 21', '2 × 380')} =</span> <b>189/760</b>, khớp 100% với Cách 1!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 03 (ID 103): SƠ ĐỒ VENN & BAO HÀM – LOẠI TRỪ (103-1 .. 103-4)
     ========================================================================= */

  upgradeDetailedV26('103-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>12 học sinh</b> tham gia đồng thời cả Toán và Python. Trừ <code>5</code> bạn chỉ học Cờ vua khỏi lớp <code>40</code> em còn <code>35</code> bạn thuộc vùng Toán hoặc Python; lấy tổng hai danh sách <code>25 + 22 = 47</code> trừ <code>35</code> ra đúng <code>12</code> bạn.`,
    answerCalcHtml: `Tính số học sinh thuộc hợp hai CLB Toán hoặc Python: <code>40 − 5 = 35</code> bạn. Áp dụng công thức giao hai tập hợp: <code>(25 + 22) − 35 = 47 − 35 =</code> <b>12 học sinh</b>.`,
    answerVerifyHtml: `Thử lại 4 nhóm rời nhau trên sơ đồ Venn: Chỉ Toán <code>13</code>, Chỉ Python <code>10</code>, Cả hai <code>12</code>, Chỉ Cờ vua <code>5</code>; tổng cộng <code>13 + 10 + 12 + 5 = 40</code> học sinh, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Tách riêng nhóm đứng ngoài hai vòng tròn Toán – Python để tìm số học sinh của vùng hợp):</b> Cả lớp bồi dưỡng năng khiếu có tổng cộng <code>40</code> học sinh, mỗi em đều tham gia ít nhất một trong ba câu lạc bộ:</p>
      <ul>
        <li>Đề bài cho biết có đúng <code>5</code> bạn <b>chỉ tham gia CLB Cờ vua</b>, nghĩa là <code>5</code> bạn này hoàn toàn không có tên trong danh sách Toán và cũng không có tên trong danh sách Python (đứng bên ngoài cả hai vòng tròn Toán và Python).</li>
        <li>Lấy tổng sĩ số cả lớp trừ đi <code>5</code> bạn đứng ngoài này, ta tìm được số học sinh thực tế tham gia ít nhất một trong hai CLB Toán hoặc Python: <code>40 − 5 = 35</code> (học sinh).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Vùng hợp của hai vòng tròn Toán và Python chứa đúng <code>35</code> học sinh thực tế.</p>

      <p><b>Bước 2 (Giải thích từ gốc phần dôi ra khi gộp hai danh sách và lập công thức tìm phần giao):</b> Bây giờ ta xếp danh sách <code>25</code> bạn của CLB Toán nối tiếp với danh sách <code>22</code> bạn của CLB Python, thu được tổng cộng <code>25 + 22 = 47</code> lượt ghi tên. Vì sao chỉ có <code>35</code> con người thực tế mà lại có tới <code>47</code> lượt tên?</p>
      <ul>
        <li>Mỗi bạn chỉ học Toán (không học Python) chỉ được ghi tên đúng <code>1</code> lần trong tổng <code>47</code> lượt.</li>
        <li>Mỗi bạn chỉ học Python (không học Toán) cũng chỉ được ghi tên đúng <code>1</code> lần trong tổng <code>47</code> lượt.</li>
        <li>Riêng mỗi bạn học <b>đồng thời cả hai CLB Toán và Python</b> được ghi tên tới <code>2</code> lần (<code>1</code> lần ở danh sách Toán, <code>1</code> lần ở danh sách Python), làm dôi thêm đúng <code>2 − 1 = 1</code> lượt tên cho mỗi bạn thuộc phần giao!</li>
      </ul>
      <div class="math-block">Số học sinh học cả Toán và Python = (25 + 22) − (40 − 5) = 47 − 35 = 12 (học sinh)</div>
      <p>✅ <b>Chốt Bước 2:</b> Phần dôi ra <code>47 − 35 = 12</code> lượt tên chính là <code>12</code> học sinh tham gia đồng thời cả hai CLB Toán và Python.</p>

      <p><b>Bước 3 (Tính tường minh quân số của từng miền con không chồng lấn trên sơ đồ Venn):</b> Từ con số <code>12</code> học sinh ở miền giao trung tâm, ta bóc tách rõ ràng tất cả 4 nhóm học sinh rời nhau của lớp để kiểm soát không có miền nào bị âm hay mâu thuẫn:</p>
      <ul>
        <li><b>Miền giao (học cả Toán và Python):</b> có <code>12</code> học sinh (nhóm này có thể tham gia thêm hoặc không tham gia Cờ vua, hoàn toàn không ảnh hưởng dữ kiện "chỉ Cờ vua").</li>
        <li><b>Miền thuộc Toán nhưng không thuộc Python:</b> lấy tổng CLB Toán trừ miền giao được <code>25 − 12 = 13</code> học sinh.</li>
        <li><b>Miền thuộc Python nhưng không thuộc Toán:</b> lấy tổng CLB Python trừ miền giao được <code>22 − 12 = 10</code> học sinh.</li>
        <li><b>Miền ngoài cả Toán lẫn Python (chỉ học Cờ vua):</b> có đúng <code>5</code> học sinh theo đề bài.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bốn miền con hoàn toàn rời nhau có số lượng lần lượt là <code>12</code>, <code>13</code>, <code>10</code> và <code>5</code> học sinh.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra quân số của 4 nhóm tách biệt ở Bước 3: <code>12 + 13 + 10 + 5 = 40</code> học sinh (khớp khít sĩ số <code>40</code> em của lớp ✓); kiểm tra tổng số bạn CLB Toán: <code>12 + 13 = 25</code> bạn ✓; kiểm tra tổng số bạn CLB Python: <code>12 + 10 = 22</code> bạn ✓; số bạn ngoài hai vòng chỉ học Cờ vua là <code>5</code> bạn ✓. Vậy có chính xác <b>12</b> học sinh tham gia đồng thời cả hai CLB Toán và Python.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Đặt ẩn <code>x</code> tại miền giao trung tâm để tách sơ đồ thành 4 nhóm rời nhau):</b> Gọi <code>x</code> là số học sinh tham gia đồng thời cả hai CLB Toán và Python (điều kiện tự nhiên <code>0 ≤ x ≤ 22</code>). Quan sát hai vòng tròn Toán và Python cắt nhau bên trong khung chữ nhật <code>40</code> học sinh của lớp:</p>
      <ul>
        <li>Vì cả vòng tròn Toán có <code>25</code> bạn (gồm <code>x</code> bạn học cả hai và phần còn lại), nên số bạn học Toán mà không học Python là <code>25 − x</code> (bạn).</li>
        <li>Vì cả vòng tròn Python có <code>22</code> bạn (gồm <code>x</code> bạn học cả hai và phần còn lại), nên số bạn học Python mà không học Toán là <code>22 − x</code> (bạn).</li>
        <li>Đứng hoàn toàn bên ngoài hai vòng tròn Toán và Python là đúng <code>5</code> bạn chỉ tham gia CLB Cờ vua.</li>
      </ul>
      <p><b>Bước 2 (Lập phương trình tổng sĩ số cả lớp từ 4 nhóm không chồng lấn):</b> Vì mỗi học sinh trong lớp <code>40</code> em bắt buộc thuộc đúng 1 trong 4 nhóm rời nhau trên, cộng 4 biểu thức lại ta được:</p>
      <div class="math-block">(25 − x) + x + (22 − x) + 5 = 40<br/>⇔ (25 + 22 + 5) − x = 40<br/>⇔ 52 − x = 40</div>
      <p><i>Giải thích rút gọn:</i> Hai hạng tử <code>−x</code> và <code>+x</code> đầu tiên tự triệt tiêu bằng <code>0</code>, nên vế trái chỉ còn tổng ba số <code>25 + 22 + 5 = 52</code> trừ đi một lần chữ <code>x</code>.</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ đẳng thức <code>52 − x = 40</code>, muốn tìm số trừ <code>x</code> ta lấy số bị trừ trừ đi hiệu: <code>x = 52 − 40 = 12</code> (thỏa mãn điều kiện <code>0 ≤ 12 ≤ 22</code>). Thay <code>x = 12</code> ngược lại: bốn nhóm rời nhau là <code>13</code>, <code>12</code>, <code>10</code> và <code>5</code> có tổng <code>13 + 12 + 10 + 5 = 40</code>, kiểm chứng chéo trùng khớp 100% đáp số <b>12</b> học sinh!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tư duy đếm phần bù — Tìm tất cả những bạn KHÔNG học CLB Toán):</b> Thay vì nhìn cùng lúc cả hai vòng tròn chồng chéo, ta quy về một câu hỏi phần bù cực kỳ đơn giản của Lớp 6: "Trong <code>40</code> học sinh của lớp bồi dưỡng, có bao nhiêu bạn <b>không tham gia CLB Toán Olympic</b>?"</p>
      <ul>
        <li>Cả lớp có <code>40</code> học sinh, trong đó danh sách CLB Toán có <code>25</code> bạn.</li>
        <li>Lấy tổng sĩ số trừ đi danh sách Toán, số học sinh không học Toán của cả lớp là: <code>40 − 25 = 15</code> (học sinh).</li>
      </ul>
      <p><b>Bước 2 (Phân loại <code>15</code> bạn không học Toán để tìm phần riêng của CLB Python):</b> Xét riêng nhóm <code>15</code> bạn không học Toán vừa tìm được, mỗi bạn trong nhóm này chỉ có thể rơi vào một trong hai khả năng loại trừ nhau:</p>
      <ul>
        <li><b>Khả năng 1 (cũng không học Python):</b> vì mỗi học sinh tham gia ít nhất 1 trong 3 CLB nên người không học Toán và không học Python chính là nhóm <b>chỉ tham gia CLB Cờ vua</b>, gồm đúng <code>5</code> bạn theo đề bài!</li>
        <li><b>Khả năng 2 (có học Python nhưng không học Toán):</b> lấy <code>15</code> bạn trừ đi <code>5</code> bạn Khả năng 1, ta được <code>15 − 5 = 10</code> bạn.</li>
      </ul>
      <div class="math-block">Số bạn học Python nhưng không học Toán = (40 − 25) − 5 = 10 (bạn)<br/>Số bạn học đồng thời cả Toán và Python = 22 − 10 = 12 (học sinh)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Toàn bộ CLB Python có <code>22</code> bạn, gồm những bạn không học Toán (<code>10</code> bạn) và những bạn có học Toán. Lấy <code>22 − 10 = 12</code> học sinh! Kiểm tra ngược lại theo chiều phần bù của Python: không học Python có <code>40 − 22 = 18</code> bạn, trừ <code>5</code> bạn chỉ Cờ vua còn <code>13</code> bạn chỉ Toán, suy ra cả hai môn là <code>25 − 13 =</code> <b>12</b> học sinh!</p>
    `
  });

  upgradeDetailedV26('103-2', {
    finalAnswerHtml: `Đáp số chính thức: ít nhất <b>15 học sinh</b> biết làm đồng thời cả 3 kỹ năng. Số bạn thiếu Scratch, thiếu Python, thiếu Robotics lần lượt là <code>8</code>, <code>12</code>, <code>15</code> bạn; tổng số bạn thiếu ít nhất 1 kỹ năng tối đa là <code>8 + 12 + 15 = 35</code> bạn, nên còn ít nhất <code>50 − 35 = 15</code> bạn biết đủ cả 3.`,
    answerCalcHtml: `Số bạn thiếu từng kỹ năng lần lượt là <code>50 − 42 = 8</code>, <code>50 − 38 = 12</code>, <code>50 − 35 = 15</code>. Số bạn biết đủ 3 kỹ năng ít nhất là <code>50 − 35 =</code> <b>15 học sinh</b>.`,
    answerVerifyHtml: `Kiểm chứng cấu hình đạt dấu bằng với 4 nhóm rời nhau: <code>8</code> bạn thiếu Scratch, <code>12</code> bạn thiếu Python, <code>15</code> bạn thiếu Robotics và <code>15</code> bạn đủ 3 môn; tổng sĩ số <code>50</code>, Scratch <code>42</code>, Python <code>38</code>, Robotics <code>35</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển sang đếm phần bù — Tính số học sinh KHÔNG biết ở từng kỹ năng riêng lẻ):</b> Khi cần tìm số lượng <b>ít nhất</b> học sinh biết đồng thời cả 3 kỹ năng trong trại hè <code>50</code> em, cách nhìn sáng rõ nhất từ gốc là đếm xem mỗi kỹ năng có bao nhiêu bạn <i>chưa biết làm</i>:</p>
      <ul>
        <li><b>Với lập trình Scratch:</b> có <code>42</code> bạn biết làm trên tổng số <code>50</code> học sinh ⇒ số bạn <b>không biết Scratch</b> là <code>50 − 42 = 8</code> (bạn).</li>
        <li><b>Với lập trình Python:</b> có <code>38</code> bạn biết làm trên tổng số <code>50</code> học sinh ⇒ số bạn <b>không biết Python</b> là <code>50 − 38 = 12</code> (bạn).</li>
        <li><b>Với lắp ráp Robotics:</b> có <code>35</code> bạn biết làm trên tổng số <code>50</code> học sinh ⇒ số bạn <b>không biết Robotics</b> là <code>50 − 35 = 15</code> (bạn).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ba danh sách "thiếu kỹ năng" có quân số lần lượt là <code>8</code> bạn, <code>12</code> bạn và <code>15</code> bạn.</p>

      <p><b>Bước 2 (Đánh giá số lượng tối đa học sinh bị thiếu ít nhất 1 kỹ năng để suy ra giá trị nhỏ nhất):</b> Mỗi học sinh trong trại hè <code>50</code> em chỉ thuộc một trong hai diện: hoặc <i>biết đủ cả 3 kỹ năng</i>, hoặc <i>bị thiếu ít nhất 1 kỹ năng</i> (nằm trong ít nhất một trong ba danh sách ở Bước 1):</p>
      <ul>
        <li>Muốn số bạn biết đủ cả 3 kỹ năng đạt mức <b>nhỏ nhất</b>, thì số bạn bị thiếu ít nhất 1 kỹ năng phải được đẩy lên mức <b>lớn nhất có thể</b>.</li>
        <li>Tổng số người nằm trong hợp của ba danh sách <code>8</code> bạn, <code>12</code> bạn, <code>15</code> bạn sẽ lớn nhất khi <b>không có bất kỳ ai bị trùng tên ở hai danh sách</b> (tức mỗi người trong đó chỉ thiếu đúng 1 môn, biết đủ 2 môn kia), đạt tối đa <code>8 + 12 + 15 = 35</code> học sinh.</li>
      </ul>
      <div class="math-block">Số học sinh thiếu ít nhất 1 kỹ năng ≤ 8 + 12 + 15 = 35 (học sinh)<br/>⇒ Số học sinh biết cả 3 kỹ năng ≥ 50 − 35 = 15 (học sinh)</div>
      <p>✅ <b>Chốt Bước 2:</b> Trong mọi cách sắp xếp, luôn có ít nhất <code>15</code> học sinh biết làm đồng thời cả 3 kỹ năng.</p>

      <p><b>Bước 3 (Xây dựng bảng phân nhóm thực tế đạt đúng <code>15</code> bạn để chứng minh dấu bằng xảy ra):</b> Trong các kỳ thi Toán tự luận và AMC/HSG, tìm được đánh giá <code>≥ 15</code> mới chỉ là một nửa lời giải; ta bắt buộc phải chỉ ra một cách chia <code>50</code> học sinh thực tế đạt đúng con số <code>15</code> (vì <code>35 ≤ 50</code> nên ba nhóm thiếu rời nhau hoàn toàn xếp vừa trong lớp <code>50</code> bạn!):
      </p>
      <ul>
        <li><b>Nhóm A (<code>8</code> học sinh):</b> không biết Scratch, nhưng biết cả Python và Robotics.</li>
        <li><b>Nhóm B (<code>12</code> học sinh):</b> không biết Python, nhưng biết cả Scratch và Robotics.</li>
        <li><b>Nhóm C (<code>15</code> học sinh):</b> không biết Robotics, nhưng biết cả Scratch và Python.</li>
        <li><b>Nhóm D (<code>15</code> học sinh còn lại):</b> không thiếu môn nào, tức <b>biết làm đồng thời cả 3 kỹ năng</b> Scratch, Python và Robotics!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cấu hình 4 nhóm rời nhau <code>(8, 12, 15, 15)</code> hoàn toàn khả thi và đạt chính xác mốc tối thiểu <code>15</code> bạn.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra từng con số trên bảng phân nhóm Bước 3: tổng số học sinh trại hè là <code>8 + 12 + 15 + 15 = 50</code> em ✓; tổng số bạn biết Scratch (gồm Nhóm B + C + D) là <code>12 + 15 + 15 = 42</code> bạn ✓; tổng số bạn biết Python (gồm Nhóm A + C + D) là <code>8 + 15 + 15 = 38</code> bạn ✓; tổng số bạn biết Robotics (gồm Nhóm A + B + D) là <code>8 + 12 + 15 = 35</code> bạn ✓. Mọi dữ kiện khớp 100%, vậy có ít nhất <b>15</b> học sinh biết làm đồng thời cả 3 kỹ năng.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập bất đẳng thức giao của hai tập con bất kỳ trong lớp <code>50</code> học sinh):</b> Xét hai nhóm kỹ năng bất kỳ <code>X</code> và <code>Y</code> nằm trong tập hợp <code>50</code> học sinh của trại hè. Vì hợp của hai nhóm <code>|X ∪ Y|</code> không thể vượt quá tổng sĩ số <code>50</code> em của cả trại hè, theo công thức sơ đồ Venn 2 vòng tròn ta có:</p>
      <div class="math-block">|X| + |Y| − |X ∩ Y| = |X ∪ Y| ≤ 50<br/>⇒ |X ∩ Y| ≥ |X| + |Y| − 50</div>
      <p><b>Bước 2 (Áp dụng nối tiếp 2 lần bất đẳng thức giao cho 3 tập hợp Scratch, Python, Robotics):</b></p>
      <ul>
        <li><b>Lần 1 (Giao của Scratch <code>42</code> bạn và Python <code>38</code> bạn):</b> gọi <code>M = S ∩ P</code> là nhóm học sinh biết đồng thời cả Scratch và Python. Thay số vào công thức Bước 1, ta có <code>|M| ≥ 42 + 38 − 50 = 80 − 50 = 30</code> (bạn).</li>
        <li><b>Lần 2 (Giao của nhóm <code>M</code> với Robotics <code>35</code> bạn):</b> nhóm biết đủ cả 3 kỹ năng chính là giao <code>M ∩ R</code>. Áp dụng tiếp công thức Bước 1 cho hai tập <code>M</code> và <code>R</code> trong lớp <code>50</code> em: <code>|M ∩ R| ≥ |M| + 35 − 50 ≥ 30 + 35 − 50 = 65 − 50 = 15</code> (học sinh).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Để khẳng định dấu bằng <code>15</code> thực sự đạt được (chứ không bị kẹt ở số lớn hơn), ta chia <code>50</code> học sinh thành 4 nhóm rời nhau: <code>15</code> bạn biết (S + P), <code>12</code> bạn biết (S + R), <code>8</code> bạn biết (P + R), và <code>15</code> bạn biết đủ (S + P + R). Khi đó <code>|S ∩ P| = 15 + 15 = 30</code> đạt đúng dấu bằng Lần 1 và <code>|S ∩ P ∩ R| = 15</code> đạt đúng dấu bằng Lần 2, kiểm chứng chéo khớp 100% đáp số <b>15</b> học sinh!</p>
    `
  });

  upgradeDetailedV26('103-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>4/15</b>. Trong <code>15</code> đôi giày có <code>(3/5) × 15 = 9</code> đôi Đỏ (còn <code>6</code> đôi Trắng) và <code>(2/3) × 15 = 10</code> đôi Cổ cao; ngay cả khi cả <code>6</code> đôi Trắng đều Cổ cao thì vẫn còn ít nhất <code>10 − 6 = 4</code> đôi vừa Đỏ vừa Cổ cao, chiếm tỉ lệ tối thiểu <code>4/15</code>.`,
    answerCalcHtml: `Tính số đôi giày: Đỏ <code>(3/5) × 15 = 9</code> đôi, Cổ cao <code>(2/3) × 15 = 10</code> đôi. Số đôi vừa Đỏ vừa Cổ cao nhỏ nhất là <code>9 + 10 − 15 = 4</code> đôi, cho phân số tối giản <b>4/15</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng bảng 4 ô thực tế: <code>4</code> đôi Đỏ-Cao, <code>5</code> đôi Đỏ-Thấp, <code>6</code> đôi Trắng-Cao, <code>0</code> đôi Trắng-Thấp; tổng <code>15</code> đôi, giày Đỏ <code>9/15 = 3/5</code>, giày Cổ cao <code>10/15 = 2/3</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Đổi các phân số trong đề bài ra số lượng đôi giày cụ thể trong tủ <code>15</code> đôi):</b> Bộ sưu tập của Jordan có tất cả <code>15</code> đôi giày thể thao. Ta dùng phép nhân phân số với số tự nhiên ở Lớp 6 để tìm số đôi của từng loại:</p>
      <ul>
        <li><b>Phân loại theo màu sắc:</b> số đôi giày màu <b>Đỏ</b> là <span class="m-inline">${frac('3', '5')} × 15 = (15 ÷ 5) × 3 = 3 × 3 = 9</span> (đôi). Vì phần còn lại màu Trắng nên số đôi giày màu <b>Trắng</b> là <code>15 − 9 = 6</code> (đôi).</li>
        <li><b>Phân loại theo kiểu dáng:</b> số đôi giày kiểu <b>Cổ cao</b> là <span class="m-inline">${frac('2', '3')} × 15 = (15 ÷ 3) × 2 = 5 × 2 = 10</span> (đôi). Vì phần còn lại kiểu Cổ thấp nên số đôi giày kiểu <b>Cổ thấp</b> là <code>15 − 10 = 5</code> (đôi).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong <code>15</code> đôi giày có <code>9</code> Đỏ + <code>6</code> Trắng, và nếu nhìn theo kiểu dáng thì có <code>10</code> Cổ cao + <code>5</code> Cổ thấp.</p>

      <p><b>Bước 2 (Tìm số lượng đôi giày nhỏ nhất vừa màu Đỏ vừa Cổ cao từ gốc):</b> Xét riêng toàn bộ <code>10</code> đôi giày kiểu <b>Cổ cao</b> của Jordan. Mỗi đôi trong <code>10</code> đôi này chỉ mang màu Đỏ hoặc màu Trắng, nên:</p>
      <ul>
        <li>Ta luôn có đẳng thức: <code>(Số đôi Đỏ-Cao) + (Số đôi Trắng-Cao) = 10</code>, hay <code>Số đôi Đỏ-Cao = 10 − (Số đôi Trắng-Cao)</code>.</li>
        <li>Muốn <code>Số đôi Đỏ-Cao</code> đạt giá trị <b>nhỏ nhất</b>, ta phải xếp cho <code>Số đôi Trắng-Cao</code> đạt giá trị <b>lớn nhất có thể</b>.</li>
        <li>Thế nhưng cả bộ sưu tập chỉ có tổng cộng <code>6</code> đôi giày màu Trắng! Do đó <code>Số đôi Trắng-Cao</code> tối đa chỉ bằng <code>6</code> đôi (khi gom sạch cả 6 đôi Trắng sang kiểu Cổ cao):</li>
      </ul>
      <div class="math-block">Số đôi vừa Đỏ vừa Cổ cao ≥ 10 − 6 = 4 (đôi)<br/>⇒ Phân số nhỏ nhất = ${frac('4', '15')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Bắt buộc có ít nhất <code>4</code> đôi giày vừa màu Đỏ vừa kiểu Cổ cao.</p>

      <p><b>Bước 3 (Dựng bảng phân bố 4 loại giày thực tế và kiểm tra phân số tối giản):</b> Để chắc chắn con số <code>4</code> đôi hoàn toàn xảy ra được mà không vi phạm dữ kiện nào, ta chỉ rõ số lượng từng loại trong 4 tổ hợp (Màu × Kiểu):</p>
      <ul>
        <li>Cho toàn bộ <code>6</code> đôi Trắng đều là Cổ cao: có <code>6</code> đôi <b>Trắng – Cổ cao</b> và <code>0</code> đôi <b>Trắng – Cổ thấp</b>.</li>
        <li>Số đôi Cổ cao còn lại mang màu Đỏ: có <code>10 − 6 = 4</code> đôi <b>Đỏ – Cổ cao</b>.</li>
        <li>Số đôi màu Đỏ còn lại mang kiểu Cổ thấp: có <code>9 − 4 = 5</code> đôi <b>Đỏ – Cổ thấp</b> (khớp khít tổng số giày Cổ thấp <code>0 + 5 = 5</code> đôi!).</li>
        <li>Lập tỉ lệ trên toàn bộ <code>15</code> đôi: ta được phân số <span class="m-inline">${frac('4', '15')}</span>. Vì <code>4 = 2 × 2</code> chỉ chia hết cho nguyên tố <code>2</code> còn <code>15 = 3 × 5</code> chỉ chia hết cho <code>3, 5</code> nên phân số đã tối giản hoàn toàn.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tỉ lệ nhỏ nhất thực tế đạt được và tối giản là <span class="m-inline">${frac('4', '15')}</span>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bộ sưu tập <code>(4 Đỏ-Cao, 5 Đỏ-Thấp, 6 Trắng-Cao, 0 Trắng-Thấp)</code>: tổng số giày là <code>4 + 5 + 6 + 0 = 15</code> đôi ✓; tỉ lệ giày màu Đỏ là <code>(4 + 5) / 15 = 9/15 = 3/5</code> ✓; tỉ lệ giày Cổ cao là <code>(4 + 6) / 15 = 10/15 = 2/3</code> ✓. Không thể giảm Đỏ-Cao xuống <code>3</code> đôi vì khi đó cần <code>10 − 3 = 7</code> đôi Trắng-Cao (vượt quá <code>6</code> đôi Trắng hiện có!). Vậy giá trị nhỏ nhất của phân số cần tìm là <b>4/15</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải trực tiếp trên các phân số phần bù mà không cần nhân với <code>15</code> đôi):</b> Coi toàn bộ bộ sưu tập giày thể thao của Jordan là <code>1</code> đơn vị trọn vẹn. Ta tính phân số chỉ phần giày không phải màu Đỏ (tức giày màu Trắng):</p>
      <ul>
        <li>Vì giày màu Đỏ chiếm <span class="m-inline">${frac('3', '5')}</span> bộ sưu tập, nên phần giày màu Trắng chiếm <span class="m-inline">1 − ${frac('3', '5')} = ${frac('5 − 3', '5')} = ${frac('2', '5')}</span> bộ sưu tập.</li>
        <li>Mặt khác, đề bài cho nhóm giày Cổ cao chiếm <span class="m-inline">${frac('2', '3')}</span> bộ sưu tập (lớn hơn <span class="m-inline">${frac('2', '5')}</span> vì cùng tử số <code>2</code> mà mẫu <code>3 &lt; 5</code>).</li>
      </ul>
      <p><b>Bước 2 (Tính phần chồng lấn tối thiểu giữa nhóm Cổ cao và nhóm màu Đỏ bằng phép trừ phân số):</b> Ngay cả trong trường hợp cực hạn khi toàn bộ phần giày màu Trắng (<span class="m-inline">${frac('2', '5')}</span> bộ sưu tập) đều nằm gọn bên trong nhóm giày Cổ cao (<span class="m-inline">${frac('2', '3')}</span> bộ sưu tập), thì phần giày Cổ cao dôi ra vẫn bắt buộc phải mang màu Đỏ! Quy đồng hai phân số về mẫu số chung <code>3 × 5 = 15</code>:</p>
      <div class="math-block">Phân số Đỏ-Cao nhỏ nhất = ${frac('2', '3')} − ${frac('2', '5')} = ${frac('2 × 5', '15')} − ${frac('2 × 3', '15')} = ${frac('10 − 6', '15')} = ${frac('4', '15')}</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Để đảm bảo phân số <span class="m-inline">${frac('4', '15')}</span> quy ra được một số nguyên đôi giày trên tủ <code>15</code> đôi của Jordan, ta nhân <span class="m-inline">${frac('4', '15')} × 15 = 4</span> đôi nguyên dương (xếp cụ thể: <code>4</code> Đỏ-Cao, <code>5</code> Đỏ-Thấp, <code>6</code> Trắng-Cao, <code>0</code> Trắng-Thấp). Cả cách tính theo số đôi và cách trừ phân số trực tiếp đều cho kết quả tối giản duy nhất là <b>4/15</b>!</p>
    `
  });

  upgradeDetailedV26('103-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>11 học sinh</b> học đồng thời cả 3 lớp. Số bạn thuộc ít nhất 1 lớp là <code>60 − 4 = 56</code>; theo nguyên lý Bao hàm – Loại trừ có <code>86 − 41 + x = 56</code> hay <code>45 + x = 56</code>, giải ra <code>x = 11</code>.`,
    answerCalcHtml: `Số bạn thuộc hợp 3 lớp là <code>60 − 4 = 56</code>. Tổng 3 lớp đơn là <code>86</code>, tổng 3 giao đôi là <code>41</code>; từ <code>86 − 41 + x = 56</code> suy ra <code>x =</code> <b>11 học sinh</b>.`,
    answerVerifyHtml: `Thử lại 8 miền rời nhau trên sơ đồ Venn: Chỉ 1 môn <code>(14, 12, 11)</code>, Chỉ 2 môn <code>(4, 1, 3)</code>, Cả 3 môn <code>11</code>, Ngoài <code>4</code>; cộng đủ <code>37 + 8 + 11 + 4 = 60</code> học sinh.`,
    solutionHtml: `
      <p><b>Bước 1 (Tách riêng <code>4</code> bạn đứng ngoài để tìm quân số thực tế nằm trong hợp của 3 vòng tròn):</b> Trại hè Khoa học có tổng cộng <code>60</code> học sinh:</p>
      <ul>
        <li>Đề bài cho biết có đúng <code>4</code> bạn không đăng ký học bất kỳ lớp nào trong 3 lớp Toán Tổ hợp, Python và Robotics (đứng bên ngoài cả 3 vòng tròn).</li>
        <li>Lấy tổng sĩ số trừ đi <code>4</code> bạn này, số học sinh thực tế tham gia ít nhất 1 trong 3 lớp (thuộc vùng hợp của 3 vòng tròn) là: <code>60 − 4 = 56</code> (học sinh).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng số học sinh thực tế nằm bên trong hợp của 3 vòng tròn là <code>56</code> học sinh.</p>

      <p><b>Bước 2 (Đếm số lần xuất hiện từ gốc để hiểu rõ công thức Bao hàm – Loại trừ 3 tập hợp):</b> Gọi <code>x</code> là số học sinh đăng ký học <b>đồng thời cả 3 lớp</b>. Hãy theo dõi xem khi ta lấy tổng quân số 3 lớp <code>(32 + 28 + 26)</code> rồi trừ đi tổng quân số 3 cặp giao đôi <code>(15 + 12 + 14)</code>, mỗi học sinh trong <code>56</code> bạn đã được đếm mấy lần:</p>
      <ul>
        <li><b>Bạn chỉ học đúng 1 lớp:</b> được cộng <code>1</code> lần ở tổng 3 lớp, bị trừ <code>0</code> lần ở các cặp giao đôi ⇒ tổng lượt đếm là <code>1 − 0 = 1</code> lần (đã đủ!).</li>
        <li><b>Bạn học đúng 2 lớp:</b> được cộng <code>2</code> lần ở 2 lớp đó, và bị trừ đúng <code>1</code> lần ở cặp giao của 2 lớp đó ⇒ tổng lượt đếm là <code>2 − 1 = 1</code> lần (cũng vừa đủ!).</li>
        <li><b>Bạn học đồng thời cả 3 lớp (nhóm <code>x</code> bạn):</b> được cộng <code>3</code> lần ở cả 3 lớp, nhưng lại có mặt ở cả 3 cặp giao đôi (Toán–Python, Python–Robotics, Toán–Robotics) nên bị trừ đi cả <code>3</code> lần! Tổng lượt đếm là <code>3 − 3 = 0</code> lần (bị xóa mất trắng!).</li>
      </ul>
      <p>Vì nhóm <code>x</code> bạn bị đếm <code>0</code> lần, ta phải cộng bù thêm <code>+ x</code> vào thì mới bằng đúng <code>56</code> học sinh của vùng hợp:</p>
      <div class="math-block">(32 + 28 + 26) − (15 + 12 + 14) + x = 56</div>
      <p>✅ <b>Chốt Bước 2:</b> Phương trình cân bằng đúng một lượt đếm cho mỗi học sinh là <code>(32 + 28 + 26) − (15 + 12 + 14) + x = 56</code>.</p>

      <p><b>Bước 3 (Thực hiện từng phép tính tìm <code>x</code> và bóc tách trọn vẹn 7 miền con bên trong):</b></p>
      <ul>
        <li>Tính tổng quân số 3 lớp đơn: <code>32 + 28 + 26 = 60 + 26 = 86</code>.</li>
        <li>Tính tổng quân số 3 cặp giao đôi: <code>15 + 12 + 14 = 27 + 14 = 41</code>.</li>
        <li>Thay vào phương trình Bước 2: lấy <code>86 − 41 = 45</code>, ta được <code>45 + x = 56</code>, suy ra <code>x = 56 − 45 = 11</code> (học sinh học đồng thời cả 3 lớp).</li>
        <li>Kiểm tra 6 miền con còn lại (phải đều không âm): Chỉ (Toán &amp; Python) có <code>15 − 11 = 4</code> bạn; Chỉ (Python &amp; Robotics) có <code>12 − 11 = 1</code> bạn; Chỉ (Toán &amp; Robotics) có <code>14 − 11 = 3</code> bạn; Chỉ riêng Toán có <code>32 − (11 + 4 + 3) = 32 − 18 = 14</code> bạn; Chỉ riêng Python có <code>28 − (11 + 4 + 1) = 28 − 16 = 12</code> bạn; Chỉ riêng Robotics có <code>26 − (11 + 1 + 3) = 26 − 15 = 11</code> bạn.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tìm được <code>x = 11</code> học sinh và cả 7 miền con trong sơ đồ Venn đều là các số nguyên dương hợp lệ.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng toàn bộ 8 nhóm học sinh hoàn toàn rời nhau (7 miền trong + 1 miền ngoài): <code>14 + 12 + 11 + 4 + 1 + 3 + 11 + 4 = 60</code> học sinh ✓; kiểm tra vòng Toán <code>14 + 4 + 3 + 11 = 32</code> ✓; vòng Python <code>12 + 4 + 1 + 11 = 28</code> ✓; vòng Robotics <code>11 + 1 + 3 + 11 = 26</code> ✓. Vậy có chính xác <b>11</b> học sinh đăng ký học đồng thời cả 3 lớp.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Cô lập phần nằm bên ngoài vòng tròn Toán để hạ bậc về bài toán 2 tập hợp):</b> Thay vì dùng công thức 3 vòng tròn, học sinh Lớp 6 có thể "bóc vỏ" vòng tròn Toán ra trước! Trong <code>60 − 4 = 56</code> học sinh tham gia ít nhất 1 lớp, riêng vòng tròn Toán đã chứa trọn vẹn <code>32</code> bạn:</p>
      <ul>
        <li>Vậy số học sinh tham gia ít nhất 1 lớp nhưng <b>KHÔNG học Toán</b> (tức chỉ nằm ở phần lòi ra ngoài Toán của hai vòng Python và Robotics) là: <code>56 − 32 = 24</code> (bạn).</li>
      </ul>
      <p><b>Bước 2 (Áp dụng Bao hàm – Loại trừ 2 vòng tròn quen thuộc trên vùng "không học Toán"):</b> Bây giờ ta chỉ xét riêng những bạn không học Toán ở hai danh sách Python và Robotics:</p>
      <ul>
        <li>CLB Python có <code>28</code> bạn, trừ đi <code>15</code> bạn học cả Toán &amp; Python thì còn <code>28 − 15 = 13</code> bạn học Python mà không học Toán.</li>
        <li>CLB Robotics có <code>26</code> bạn, trừ đi <code>14</code> bạn học cả Toán &amp; Robotics thì còn <code>26 − 14 = 12</code> bạn học Robotics mà không học Toán.</li>
        <li>Hợp của hai nhóm "ngoài Toán" này chính là <code>24</code> bạn ở Bước 1! Vậy phần giao của chúng (học cả Python &amp; Robotics nhưng KHÔNG học Toán) là:</li>
      </ul>
      <div class="math-block">Số bạn học (Python &amp; Robotics nhưng không học Toán) = (13 + 12) − 24 = 25 − 24 = 1 (bạn)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đề bài cho tổng cộng có <code>12</code> bạn học cả Python &amp; Robotics (gồm những bạn không học Toán và những bạn có học Toán). Trừ đi <code>1</code> bạn không học Toán vừa tìm được ở Bước 2, phần còn lại học đủ cả 3 lớp chính là <code>12 − 1 =</code> <b>11</b> học sinh — khớp tuyệt đối 100% với Cách 1!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 04 (ID 104): CHUYỂN ĐỘNG TƯƠNG ĐỐI & BẤT BIẾN THỜI GIAN (104-1 .. 104-4)
     ========================================================================= */

  upgradeDetailedV26('104-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>40 km</b>. Hai xe đạp đi ngược chiều tiến vào nhau khép khoảng cách với tổng vận tốc <code>8 + 7 = 15 km/h</code> nên gặp nhau sau <code>30 ÷ 15 = 2 giờ</code>; suốt <code>2 giờ</code> liên tục đó Drone bay đều ở tốc độ <code>20 km/h</code> nên đi được <code>20 × 2 = 40 km</code>.`,
    answerCalcHtml: `Thời gian hai xe gặp nhau là <code>t = 30 ÷ (8 + 7) = 30 ÷ 15 = 2</code> (giờ). Tổng quãng đường Drone bay liên tục trong thời gian đó là <code>S = 20 × 2 =</code> <b>40 km</b>.`,
    answerVerifyHtml: `Thử lại sau <code>2 giờ</code>: An đi được <code>16 km</code>, Bình đi được <code>14 km</code>, cộng lại <code>16 + 14 = 30 km</code> vừa khít đoạn đường; suốt <code>2 giờ</code> đó Drone bay đều được <code>40 km</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính tốc độ thu hẹp khoảng cách mỗi giờ của hai xe đạp đi ngược chiều):</b> Nếu cố tính từng chặng lẻ khi Drone bay từ An tới Bình, rồi từ Bình quay về An... ta sẽ rơi vào vô số chặng đường nhỏ dần không có chặng cuối! Thay vào đó, hãy nhìn vào hai chiếc xe đạp xuất phát cùng lúc ở hai đầu đoạn đường thẳng dài <code>30 km</code>:</p>
      <ul>
        <li>Trong mỗi <code>1</code> giờ, An đạp xe từ đầu trái tiến vào được <code>8 km</code>.</li>
        <li>Cũng trong <code>1</code> giờ đó, Bình đạp xe từ đầu phải tiến ngược lại được <code>7 km</code>.</li>
        <li>Như vậy cứ sau mỗi <code>1</code> giờ, khoảng cách giữa hai xe đạp ngắn bớt đi một đoạn bằng tổng hai quãng đường: <code>8 + 7 = 15</code> (km).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Vận tốc tiếp cận (khép khoảng cách) của hai xe đạp là <code>15 km/h</code>.</p>

      <p><b>Bước 2 (Tính chính xác tổng thời gian kể từ lúc xuất phát đến lúc hai xe gặp nhau):</b> Ban đầu hai xe cách nhau <code>30 km</code>, mỗi giờ khoảng cách giảm đều <code>15 km</code>, và hai xe gặp nhau khi khoảng cách giảm về <code>0 km</code>. Thời gian từ lúc xuất phát đến lúc hai xe gặp nhau (cũng chính là toàn bộ thời gian chiếc Drone bay trên không) là:</p>
      <div class="math-block">t = ${frac('Quãng đường ban đầu', 'Tổng hai vận tốc')} = ${frac('30', '8 + 7')} = ${frac('30', '15')} = 2 (giờ)</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai xe đạp chạm mặt nhau sau đúng <code>2</code> giờ, nên tổng thời gian bay của chiếc Drone là <code>t = 2</code> giờ.</p>

      <p><b>Bước 3 (Chứng minh từ gốc vì sao đổi chiều liên tục vẫn nhân trực tiếp <code>20 × 2</code> và tính kết quả):</b> Nhiều bạn học sinh Lớp 6 băn khoăn: "Drone quay đầu nhiều lần thành hàng chục đoạn gãy khúc, liệu lấy vận tốc nhân tổng thời gian có bị sai không?". Ta kiểm chứng chặt chẽ bằng tính chất phân phối của phép nhân đối với phép cộng:</p>
      <ul>
        <li>Gọi thời gian Drone bay ở các chặng đơn lần lượt là <span class="m-inline">t<sub>1</sub>, t<sub>2</sub>, t<sub>3</sub>, ...</span> (giờ). Vì Drone bay liên tục không mất thời gian dừng nghỉ nên tổng các khoảng thời gian lẻ đúng bằng thời gian hai xe gặp nhau: <span class="m-inline">t<sub>1</sub> + t<sub>2</sub> + t<sub>3</sub> + ··· = t = 2</span> (giờ).</li>
        <li>Ở mọi chặng (dù bay xuôi về phía Bình hay bay ngược về phía An), độ lớn vận tốc của Drone luôn cố định là <code>20 km/h</code>, nên tổng độ dài các chặng bay là:
          <span class="m-inline">S<sub>Drone</sub> = 20 × t<sub>1</sub> + 20 × t<sub>2</sub> + 20 × t<sub>3</sub> + ··· = 20 × (t<sub>1</sub> + t<sub>2</sub> + t<sub>3</sub> + ···) = 20 × t</span>.</li>
        <li>Thay <code>t = 2</code> giờ vào biểu thức trên, ta thực hiện phép nhân: <span class="m-inline">S<sub>Drone</sub> = 20 × 2 = 40</span> (km).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng quãng đường chiếc Drone đã bay trong suốt hành trình là <code>40 km</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên thực địa sau <code>2</code> giờ xuất phát: xe đạp của An đi được <code>8 × 2 = 16 km</code> kể từ điểm đầu An; xe đạp của Bình đi được <code>7 × 2 = 14 km</code> kể từ điểm đầu Bình; tổng hai đoạn đường là <code>16 + 14 = 30 km</code> (hai xe gặp nhau khít tại cột mốc <code>16 km</code> ✓). Thử kiểm tra chặng đầu tiên của Drone: gặp Bình lúc <span class="m-inline">30 ÷ (20 + 7) = ${frac('10', '9')}</span> giờ, đi được <span class="m-inline">${frac('200', '9')} ≈ 22.2 km &lt; 40 km</span> rất hợp lý. Kết luận tổng quãng đường Drone đã bay là <b>40</b> km.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tính trực tiếp 1 chu kỳ bay khép kín 2 chặng An → Bình → An theo giai thoại John von Neumann):</b> Vì vận tốc của An (<code>8 km/h</code>) và của Bình (<code>7 km/h</code>) không bằng nhau nên ta ghép 2 chặng liên tiếp thành 1 vòng khép kín xuất phát từ An và quay về gặp lại An:</p>
      <ul>
        <li><b>Chặng 1 (từ An bay tới gặp Bình, khoảng cách đầu <code>30 km</code>):</b> Drone (<code>20 km/h</code>) và Bình (<code>7 km/h</code>) đi ngược chiều nên gặp nhau sau <span class="m-inline">t<sub>1</sub> = ${frac('30', '20 + 7')} = ${frac('10', '9')}</span> giờ. Chặng này Drone bay <span class="m-inline">d<sub>1</sub> = 20 × ${frac('10', '9')} = ${frac('200', '9')}</span> km; lúc đó hai xe đạp đã khép bớt <span class="m-inline">15 × ${frac('10', '9')} = ${frac('50', '3')}</span> km, chỉ còn cách nhau <span class="m-inline">30 − ${frac('50', '3')} = ${frac('40', '3')}</span> km (bằng <span class="m-inline">${frac('4', '9')}</span> khoảng cách gốc).</li>
        <li><b>Chặng 2 (từ Bình quay đầu bay về gặp An, khoảng cách đầu <span class="m-inline">${frac('40', '3')}</span> km):</b> Drone (<code>20 km/h</code>) và An (<code>8 km/h</code>) đi ngược chiều nên gặp nhau sau <span class="m-inline">t<sub>2</sub> = ${frac('40', '3 × (20 + 8)')} = ${frac('40', '84')} = ${frac('10', '21')}</span> giờ. Chặng này Drone bay <span class="m-inline">d<sub>2</sub> = 20 × ${frac('10', '21')} = ${frac('200', '21')}</span> km; lúc gặp lại An, khoảng cách hai xe đạp còn <span class="m-inline">${frac('40', '3')} − 15 × ${frac('10', '21')} = ${frac('280 − 150', '21')} = ${frac('130', '21')}</span> km.</li>
      </ul>
      <p><b>Bước 2 (Thiết lập tỉ số thu nhỏ đồng dạng sau mỗi vòng khép kín và tính tổng chuỗi):</b> Sau vòng 1, Drone đã bay <span class="m-inline">D<sub>1</sub> = ${frac('200', '9')} + ${frac('200', '21')} = ${frac('1400 + 600', '63')} = ${frac('2000', '63')}</span> km, và bài toán lặp lại y hệt từ vị trí của An nhưng khoảng cách giữa hai xe đã thu nhỏ theo tỉ số <span class="m-inline">q = ${frac('130', '21 × 30')} = ${frac('13', '63')}</span>! Vậy mọi vòng khép kín tiếp theo đều co lại đúng bằng <span class="m-inline">${frac('13', '63')}</span> vòng ngay trước nó:</p>
      <div class="math-block">S = D<sub>1</sub> + q × D<sub>1</sub> + q<sup>2</sup> × D<sub>1</sub> + ··· &nbsp;⇒&nbsp; S − ${frac('13', '63')} × S = D<sub>1</sub><br/>⇔ ${frac('50', '63')} × S = ${frac('2000', '63')} &nbsp;⇒&nbsp; S = 2000 ÷ 50 = 40 (km)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ngay cả khi cộng chuỗi vô hạn tất cả các chặng bay zíc-zắc bằng phân số chính xác, mẫu số <code>63</code> tự giản ước sạch và phép chia <code>2000 ÷ 50</code> vẫn cho ra đúng <b>40</b> km — chứng minh sự kỳ diệu và khớp 100% với lời giải bất biến thời gian ở Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tư duy đọc đồng hồ công-tơ-mét gắn trên thân Drone theo từng phút):</b> Trong Khoa học Máy tính và Vật lý, ta hãy tách bài toán thành hai chiếc đồng hồ chạy song song độc lập từ lúc xuất phát (phút thứ <code>0</code>):</p>
      <ul>
        <li><b>Đồng hồ thứ nhất (khoảng cách giữa hai xe đạp):</b> ban đầu hiển thị <code>30 km</code>. Cứ mỗi giờ trôi qua, An đạp <code>8 km</code> và Bình đạp <code>7 km</code> ngược chiều nhau làm con số này giảm đều <code>8 + 7 = 15 km</code> mỗi giờ (tức cứ mỗi <code>4</code> phút giảm đúng <code>1 km</code>).</li>
        <li><b>Đồng hồ thứ hai (công-tơ-mét đo quãng đường trên thân Drone):</b> ban đầu hiển thị <code>0 km</code>. Vì Drone bay đều ở tốc độ <code>20 km/h</code> không nghỉ, chỉ số công-tơ-mét chỉ phụ thuộc thời gian máy bay hoạt động chứ không hề phụ thuộc hướng mũi máy bay quay sang trái hay sang phải!</li>
      </ul>
      <p><b>Bước 2 (Đối chiếu mốc thời gian dừng của hai đồng hồ theo tỉ lệ thuận Lớp 6):</b> Trong cùng mỗi <code>1</code> giờ, khi khoảng cách hai xe đạp giảm đi <code>15 km</code> thì công-tơ-mét của Drone tăng thêm <code>20 km</code>. Tỉ số giữa quãng đường Drone bay được và độ giảm khoảng cách của hai xe luôn không đổi:</p>
      <div class="math-block">${frac('Quãng đường Drone bay', 'Độ giảm khoảng cách hai xe')} = ${frac('20', '8 + 7')} = ${frac('20', '15')} = ${frac('4', '3')}<br/>⇒ S<sub>Drone</sub> = ${frac('4', '3')} × 30 = 4 × 10 = 40 (km)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính theo thời gian phút: để giảm hết <code>30 km</code> (mỗi <code>4</code> phút giảm <code>1 km</code>) hai xe cần <code>30 × 4 = 120</code> phút (<code>2</code> giờ); với Drone bay <code>20 km/h</code> (cứ <code>3</code> phút bay được <code>1 km</code>), trong <code>120</code> phút Drone bay được <code>120 ÷ 3 =</code> <b>40</b> km, khớp tuyệt đối!</p>
    `
  });

  upgradeDetailedV26('104-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>56 km</b>. Dòng nước đẩy Ca-nô A thêm <code>2.5 km/h</code> (thành <code>16.5 km/h</code>) và cản Ca-nô B bớt <code>2.5 km/h</code> (còn <code>8.5 km/h</code>), nên tổng vận tốc tiếp cận giữ nguyên <code>16.5 + 8.5 = 25 km/h</code>; hai ca-nô gặp nhau sau <code>50 ÷ 25 = 2 giờ</code>, chim hải âu bay <code>28 × 2 = 56 km</code>.`,
    answerCalcHtml: `Tổng vận tốc hai ca-nô so với bờ là <code>16.5 + 8.5 = 25 km/h</code>. Thời gian gặp nhau <code>t = 50 ÷ 25 = 2 giờ</code>, quãng đường hải âu bay là <code>28 × 2 =</code> <b>56 km</b>.`,
    answerVerifyHtml: `Thử lại sau <code>2 giờ</code>: Ca-nô A xuôi dòng đi được <code>33 km</code>, Ca-nô B ngược dòng đi được <code>17 km</code>; tổng <code>33 + 17 = 50 km</code> vừa khít khúc sông, hải âu bay <code>56 km</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính vận tốc thực so với bờ sông của từng chiếc ca-nô khi xuôi dòng và ngược dòng):</b> Khúc sông thẳng dài <code>50 km</code> có dòng nước chảy đều với vận tốc <code>2.5 km/h</code>. Trong bài toán chuyển động đường thủy ở Lớp 6, ta cần đổi vận tốc riêng (khi nước lặng) sang vận tốc thực tế so với bờ sông:</p>
      <ul>
        <li><b>Ca-nô A đi xuôi dòng:</b> có vận tốc riêng <code>14 km/h</code> và được dòng nước đẩy cùng chiều thêm <code>2.5 km/h</code>, nên vận tốc thực so với bờ của Ca-nô A là <span class="m-inline">v<sub>A</sub> = 14 + 2.5 = 16.5</span> (km/h).</li>
        <li><b>Ca-nô B đi ngược dòng:</b> có vận tốc riêng <code>11 km/h</code> nhưng bị dòng nước cản ngược chiều mất <code>2.5 km/h</code>, nên vận tốc thực so với bờ của Ca-nô B là <span class="m-inline">v<sub>B</sub> = 11 − 2.5 = 8.5</span> (km/h).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> So với bờ sông, Ca-nô A tiến với vận tốc <code>16.5 km/h</code> và Ca-nô B tiến ngược lại với vận tốc <code>8.5 km/h</code>.</p>

      <p><b>Bước 2 (Tính tổng vận tốc khép khoảng cách và thời gian hai mũi ca-nô chạm nhau):</b> Hai ca-nô xuất phát cùng một lúc từ hai đầu khúc sông dài <code>50 km</code> và đi ngược chiều tiến vào gặp nhau. Mỗi giờ khoảng cách giữa hai mũi ca-nô thu hẹp được một đoạn bằng tổng hai vận tốc thực:</p>
      <div class="math-block">v<sub>tiếp cận</sub> = v<sub>A</sub> + v<sub>B</sub> = (14 + 2.5) + (11 − 2.5) = 16.5 + 8.5 = 25 (km/h)<br/>t = ${frac('50', '25')} = 2 (giờ)</div>
      <p><i>Nhận xét bản chất rất hay:</i> Phần vận tốc nước đẩy giúp Ca-nô A (<code>+2.5 km/h</code>) và phần vận tốc nước cản Ca-nô B (<code>−2.5 km/h</code>) triệt tiêu khít cho nhau! Do đó tổng vận tốc tiếp cận luôn bằng tổng hai vận tốc riêng <code>14 + 11 = 25 km/h</code>, hoàn toàn không phụ thuộc nước chảy nhanh hay chậm (miễn là Ca-nô B vẫn thắng được dòng nước để tiến lên).</p>
      <p>✅ <b>Chốt Bước 2:</b> Hai mũi ca-nô gặp nhau sau đúng <code>t = 2</code> giờ kể từ lúc xuất phát.</p>

      <p><b>Bước 3 (Tính tổng quãng đường so với bờ sông của chú chim hải âu):</b> Ta kiểm tra kỹ hệ quy chiếu của chú chim hải âu trong đề bài để không mắc bẫy cộng/trừ vận tốc nước vào chim:</p>
      <ul>
        <li>Đề bài nêu rõ tốc độ không đổi của chim hải âu là <b><code>28 km/h</code> (so với bờ sông)</b> và yêu cầu tính tổng quãng đường <b>(so với bờ)</b>.</li>
        <li>Chú chim hải âu cất cánh từ mũi Ca-nô A đúng lúc hai ca-nô xuất phát và bay qua lại liên tục không nghỉ cho tới khoảnh khắc hai mũi ca-nô gặp nhau, nên tổng thời gian hải âu bay là <code>t = 2</code> (giờ).</li>
        <li>Áp dụng tính chất đặt thừa số chung cho toàn bộ các chặng bay <span class="m-inline">t<sub>1</sub> + t<sub>2</sub> + ··· = 2</span> giờ ở cùng tốc độ <code>28 km/h</code> so với bờ, tổng quãng đường hải âu đã bay là: <span class="m-inline">S<sub>chim</sub> = 28 × 2 = 56</span> (km).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng quãng đường (so với bờ sông) mà chú chim hải âu đã bay là <code>56 km</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra vị trí gặp nhau thực tế trên bờ sông sau <code>2</code> giờ: Ca-nô A xuôi dòng đi được <code>16.5 × 2 = 33 km</code>; Ca-nô B ngược dòng đi được <code>8.5 × 2 = 17 km</code>; tổng hai quãng đường là <code>33 + 17 = 50 km</code> (vừa khít chiều dài khúc sông <code>50 km</code> ✓). Trong đúng <code>2</code> giờ đồng hồ đó, chim hải âu bay đều ở tốc độ <code>28 km/h</code> so với bờ nên đi được chính xác <b>56</b> km.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Quan sát bài toán từ chiếc bè gỗ thả trôi theo dòng nước để triệt tiêu vận tốc nước):</b> Hãy tưởng tượng có một người quan sát ngồi trên một chiếc bè gỗ trôi tự do theo dòng nước với vận tốc <code>2.5 km/h</code>. Đối với người ngồi trên bè thì mặt nước xung quanh hoàn toàn đứng yên!</p>
      <ul>
        <li>Khi mặt nước đứng yên trong mắt người trên bè, Ca-nô A tiến lại từ đầu thượng nguồn với đúng vận tốc riêng là <code>14 km/h</code>, và Ca-nô B tiến lại từ đầu hạ nguồn với đúng vận tốc riêng là <code>11 km/h</code>.</li>
        <li>Lúc xuất phát hai mũi ca-nô vẫn cách nhau đoạn nước dài <code>50 km</code>, nên thời gian để hai mũi ca-nô chạm nhau là: <code>t = 50 ÷ (14 + 11) = 50 ÷ 25 = 2</code> (giờ).</li>
      </ul>
      <p><b>Bước 2 (Chuyển ngược về hệ quy chiếu bờ sông nhờ tính bất biến của khoảng thời gian):</b> Khoảng thời gian trôi qua từ sự kiện "hai ca-nô xuất phát" đến sự kiện "hai mũi ca-nô chạm nhau" là một đại lượng bất biến — dù bấm đồng hồ trên bè gỗ hay bấm đồng hồ đứng trên bờ sông thì cũng đều là đúng <code>2</code> giờ!</p>
      <div class="math-block">t<sub>trên bờ</sub> = t<sub>trên bè nước</sub> = ${frac('50', '14 + 11')} = 2 (giờ)<br/>⇒ Quãng đường hải âu bay so với bờ = 28 × 2 = 56 (km)</div>
      <p><i>Cảnh báo bẫy hệ quy chiếu:</i> Ta chỉ dùng hệ quy chiếu bè nước để tìm nhanh thời gian <code>t = 2</code> giờ, sau đó bắt buộc quay về hệ quy chiếu bờ sông để nhân <code>28 × 2</code> (vì <code>28 km/h</code> là tốc độ của chim so với bờ, còn so với bè nước thì tốc độ chim lúc bay xuôi là <code>25.5 km/h</code> và lúc bay ngược là <code>30.5 km/h</code>!).</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả phương pháp cộng/trừ vận tốc dòng nước trực tiếp trên bờ (<code>16.5 + 8.5 = 25 km/h</code>) và phương pháp đổi hệ quy chiếu theo dòng nước (<code>14 + 11 = 25 km/h</code>) đều cho thời gian gặp nhau <code>2</code> giờ và tổng quãng đường hải âu bay là <b>56</b> km!</p>
    `
  });

  upgradeDetailedV26('104-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>9 giây</b>. Vì đoàn tàu dài <code>180 m</code> chạy cùng chiều với vận động viên, mỗi giây tàu vượt hơn người một đoạn bằng hiệu vận tốc <code>25 − 5 = 20 m/s</code>; để vượt hết chiều dài thân tàu <code>180 m</code> cần đúng <code>180 ÷ 20 = 9 giây</code>.`,
    answerCalcHtml: `Tính hiệu vận tốc vượt cùng chiều: <code>v<sub>vượt</sub> = 25 − 5 = 20</code> (m/s). Thời gian đoàn tàu vượt hết chiều dài <code>180 m</code> qua người là <code>t = 180 ÷ 20 =</code> <b>9 giây</b>.`,
    answerVerifyHtml: `Thử lại trên mặt đất sau <code>9 giây</code>: người chạy thêm được <code>5 × 9 = 45 m</code>; mũi tàu đi được <code>25 × 9 = 225 m</code>, vượt hơn người đúng <code>180 m</code> chiều dài tàu.`,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ sơ đồ vị trí trên mặt đất ở hai mốc thời điểm bắt đầu và kết thúc):</b> Rất nhiều học sinh nhầm bài này thành lấy <code>180 ÷ 25</code> (quên rằng người chạy bộ cũng đang di chuyển!) hoặc lấy <code>180 ÷ (25 + 5)</code> (nhầm sang đi ngược chiều!). Hãy đặt cột mốc trên mặt đất thật rõ ràng từ gốc để không bao giờ nhầm:</p>
      <ul>
        <li>Gọi <code>t</code> (giây) là khoảng thời gian cần tìm, tính từ lúc <code>0</code> giây (khi <b>mũi đầu tàu</b> vừa chạm ngang vai vận động viên tại cột mốc <code>A</code>) cho đến lúc <b>toa cuối cùng</b> vừa vượt qua hẳn vận động viên tại cột mốc <code>B</code>.</li>
        <li>Trong suốt <code>t</code> giây đó, vận động viên chạy cùng chiều với vận tốc <code>5 m/s</code> nên đã chạy từ cột mốc <code>A</code> tới cột mốc <code>B</code> một quãng đường là: <code>AB = 5 × t</code> (mét).</li>
        <li>Ở thời điểm kết thúc <code>t</code> giây, <b>đuôi toa cuối cùng</b> đang đứng ngang vận động viên tại cột mốc <code>B</code>, nên <b>mũi đầu tàu</b> (luôn nằm cách đuôi tàu đúng bằng chiều dài đoàn tàu <code>180 m</code> về phía trước) phải đang ở vị trí cách cột mốc <code>A</code> một đoạn là: <code>5 × t + 180</code> (mét).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong <code>t</code> giây vượt người, mũi đầu tàu đã phải chạy trên mặt đất một quãng đường dài hơn quãng đường của người chạy bộ đúng <code>180 m</code>.</p>

      <p><b>Bước 2 (Thiết lập đẳng thức quãng đường của mũi đầu tàu và đưa về hiệu hai vận tốc):</b> Mặt khác, đoàn tàu chạy thẳng đều với vận tốc <code>25 m/s</code> nên trong <code>t</code> giây, quãng đường mũi đầu tàu đi được trên mặt đất là <code>25 × t</code> (mét). Cho hai cách tính quãng đường của mũi đầu tàu bằng nhau, rồi bớt cả hai vế đi <code>5 × t</code>:</p>
      <div class="math-block">25 × t = 5 × t + 180<br/>⇔ 25 × t − 5 × t = 180<br/>⇔ (25 − 5) × t = 180</div>
      <p>✅ <b>Chốt Bước 2:</b> Phương trình chuyển động cùng chiều rút gọn thành <code>(25 − 5) × t = 180</code>, giải thích từ gốc vì sao khi đi <b>cùng chiều</b> ta luôn lấy <b>hiệu hai vận tốc</b>!</p>

      <p><b>Bước 3 (Thực hiện tuần tự từng phép trừ và phép chia số học):</b></p>
      <ul>
        <li>Tính hiệu vận tốc (số mét mỗi giây đoàn tàu vượt lên so với vận động viên): <code>25 − 5 = 20</code> (m/s).</li>
        <li>Từ <code>20 × t = 180</code>, thực hiện phép chia tìm thừa số chưa biết: <code>t = 180 ÷ 20 = 18 ÷ 2 = 9</code> (giây).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Thời gian kể từ lúc mũi tàu chạm ngang người đến lúc toa cuối vượt qua hẳn là <code>t = 9</code> giây.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đặt trục tọa độ dọc đường ray lúc <code>0</code> giây: đuôi tàu ở vạch <code>0 m</code>, còn mũi đầu tàu và vận động viên cùng đứng ở vạch <code>180 m</code> phía trước. Sau đúng <code>9</code> giây: vận động viên đến vạch <code>180 + 5 × 9 = 180 + 45 = 225 m</code>; mũi tàu đến vạch <code>180 + 25 × 9 = 180 + 225 = 405 m</code>; và đuôi tàu từ vạch <code>0 m</code> tiến tới vạch <code>0 + 25 × 9 = 225 m</code> (trùng khít vạch <code>225 m</code> của vận động viên!). Vậy thời gian đoàn tàu vượt qua vận động viên là <b>9</b> giây.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đổi hệ quy chiếu — Gắn máy quay lên vai vận động viên để đưa người về trạng thái đứng yên):</b> Trong Toán chuyển động tương đối Lớp 6, khi hai vật cùng tiến về một phía trên hai đường thẳng song song, ta có thể tưởng tượng cả mặt đất (kéo theo cả đoàn tàu lẫn vận động viên) đang trôi ngược lại phía sau với tốc độ đúng bằng tốc độ của vận động viên là <code>5 m/s</code>:</p>
      <ul>
        <li>Khi trừ bớt <code>5 m/s</code> ở cả hai vật, khoảng cách giữa mọi điểm của đoàn tàu và vận động viên ở mọi thời điểm vẫn bảo toàn y hệt thực tế.</li>
        <li>Lúc này vận động viên có vận tốc mới là <code>5 − 5 = 0 m/s</code>, tức trở thành một <b>cây cột mốc đứng yên</b> bên cạnh đường ray!</li>
      </ul>
      <p><b>Bước 2 (Tính thời gian đoàn tàu dài <code>180 m</code> chạy qua một cột mốc đứng yên):</b> Trong hệ quy chiếu mới này, đoàn tàu dài <code>180 m</code> chạy qua cây cột mốc đứng yên với vận tốc tương đối bằng hiệu hai vận tốc. Để cả thân tàu dài <code>180 m</code> lướt qua hết một điểm đứng yên (từ mũi tàu tới đuôi tàu), tàu phải dịch chuyển tương đối đúng <code>180 m</code>:</p>
      <div class="math-block">v<sub>tương đối</sub> = 25 − 5 = 20 (m/s)<br/>t = ${frac('Chiều dài đoàn tàu', 'v<sub>tương đối</sub>')} = ${frac('180', '20')} = 9 (giây)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> So sánh thêm để khắc sâu: nếu vận động viên đứng yên thật (<code>0 m/s</code>) tàu chỉ mất <code>180 ÷ 25 = 7.2</code> giây; vì người chạy xuôi chiều <code>5 m/s</code> "trốn" về phía trước nên tàu phải tốn lâu hơn là <b>9</b> giây (và nếu người chạy ngược chiều lại thì tổng vận tốc <code>25 + 5 = 30 m/s</code> chỉ mất <code>180 ÷ 30 = 6</code> giây). Đối chiếu mọi chiều đều khớp 100%!</p>
    `
  });

  upgradeDetailedV26('104-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>36 bậc</b> thang lộ ra khi thang đứng yên. Lần 1 (<code>12 giây</code>) An tự bước <code>24</code> bậc, lần 2 (<code>18 giây</code>) tự bước <code>18</code> bậc; hụt <code>6</code> bậc được bù bởi <code>6 giây</code> thang đẩy thêm, nên thang chạy <code>1 bậc/giây</code> và có <code>24 + 12 = 36 bậc</code>.`,
    answerCalcHtml: `Gọi tốc độ thang là <code>v</code> (bậc/giây), cân bằng hai lần đi: <code>24 + 12v = 18 + 18v</code>, suy ra <code>6v = 6</code> nên <code>v = 1</code>; tổng số bậc là <code>24 + 12 =</code> <b>36 bậc</b>.`,
    answerVerifyHtml: `Thử lại với <code>36 bậc</code> và thang chạy <code>1 bậc/giây</code>: Lần 1 tổng nhịp <code>3 bậc/giây</code> mất <code>36 ÷ 3 = 12 giây</code>; Lần 2 tổng nhịp <code>2 bậc/giây</code> mất <code>36 ÷ 2 = 18 giây</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tích bản chất chuyển động trên thang cuốn và tính số bậc tự chân An bước ở mỗi lần):</b> Khi thang cuốn đứng yên, muốn đi từ chân thang lên tới đỉnh thang (gồm <code>N</code> bậc lộ ra), đôi chân của An phải tự bước đủ <code>N</code> bậc. Nhưng khi thang cuốn đang chạy đều đi lên với tốc độ <code>v</code> (bậc/giây), cứ mỗi giây thang tự trồi lên đẩy giúp An thêm <code>v</code> bậc, giống hệt ca-nô đi xuôi dòng nước!</p>
      <ul>
        <li><b>Ở lần đi thứ nhất (mất <code>12</code> giây, nhịp chân <code>2</code> bậc/giây):</b> số bậc tự đôi chân An bước là <code>2 × 12 = 24</code> (bậc); trong <code>12</code> giây đó thang cuốn đẩy giúp thêm <code>12 × v</code> (bậc) ⇒ Tổng số bậc lộ ra là <code>N = 24 + 12 × v</code>.</li>
        <li><b>Ở lần đi thứ hai (mất <code>18</code> giây, nhịp chân <code>1</code> bậc/giây):</b> số bậc tự đôi chân An bước là <code>1 × 18 = 18</code> (bậc); trong <code>18</code> giây đó thang cuốn đẩy giúp thêm <code>18 × v</code> (bậc) ⇒ Tổng số bậc lộ ra là <code>N = 18 + 18 × v</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số bậc thang cố định <code>N</code> được biểu diễn theo hai cách là <code>24 + 12 × v</code> và <code>18 + 18 × v</code>.</p>

      <p><b>Bước 2 (Lập phương trình cân bằng tổng số bậc <code>N</code> giữa hai lần đi để tìm tốc độ thang <code>v</code>):</b> Vì cùng là một chiếc thang cuốn tại ga tàu điện ngầm nên số bậc lộ ra từ chân thang đến đỉnh thang <code>N</code> ở hai lần đi là hoàn toàn như nhau. Cho hai biểu thức bằng nhau và chuyển vế từng bước theo quy tắc số học Lớp 6:</p>
      <div class="math-block">24 + 12 × v = 18 + 18 × v<br/>⇔ 24 − 18 = 18 × v − 12 × v<br/>⇔ 6 = (18 − 12) × v<br/>⇔ 6 = 6 × v</div>
      <p>✅ <b>Chốt Bước 2:</b> Sự chênh lệch <code>6</code> giây đứng trên thang tương ứng với đúng <code>6</code> bậc thang tự trồi lên.</p>

      <p><b>Bước 3 (Tính tuần tự tốc độ thang cuốn <code>v</code> và tổng số bậc thang lộ ra <code>N</code>):</b></p>
      <ul>
        <li>Từ đẳng thức <code>6 × v = 6</code>, chia hai vế cho <code>6</code> ta tìm được tốc độ tự trồi lên của thang cuốn: <code>v = 6 ÷ 6 = 1</code> (bậc/giây).</li>
        <li>Thay <code>v = 1</code> (bậc/giây) vào biểu thức của Lần đi thứ nhất: <code>N = 24 + 12 × 1 = 24 + 12 = 36</code> (bậc thang).</li>
        <li>Kiểm tra chéo ngay bằng cách thay <code>v = 1</code> vào biểu thức của Lần đi thứ hai: <code>N = 18 + 18 × 1 = 18 + 18 = 36</code> (bậc thang — hai biểu thức cho cùng một con số!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Chiếc thang cuốn chạy lên với tốc độ <code>1</code> bậc/giây và có tổng cộng <code>N = 36</code> bậc lộ ra khi đứng yên.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử lại toàn bộ hai kịch bản đề bài trên chiếc thang <code>36</code> bậc chạy lên <code>1</code> bậc/giây: ở Lần 1, mỗi giây An vượt qua được <code>2 + 1 = 3</code> bậc thang so với mặt đất nên thời gian lên hết <code>36</code> bậc là <code>36 ÷ 3 = 12</code> giây ✓; ở Lần 2, mỗi giây An vượt qua được <code>1 + 1 = 2</code> bậc thang nên thời gian lên hết <code>36</code> bậc là <code>36 ÷ 2 = 18</code> giây ✓ (và nếu An đứng yên không bước bậc nào thì thang cũng tự đưa An lên đỉnh sau <code>36 ÷ 1 = 36</code> giây). Vậy khi thang cuốn dừng đứng yên có tất cả <b>36</b> bậc thang lộ ra.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Suy luận số học thuần túy bằng phép so sánh phần bù — Không cần đặt ẩn đại số):</b> Ta đặt hai lần đi cạnh nhau để so sánh công sức tự bước chân của An:</p>
      <ul>
        <li><b>Lần 1 (đi trong <code>12</code> giây):</b> mỗi giây chân An bước <code>2</code> bậc nên tự chân An đã bước được <code>2 × 12 = 24</code> bậc.</li>
        <li><b>Lần 2 (đi trong <code>18</code> giây):</b> mỗi giây chân An chỉ bước <code>1</code> bậc nên tự chân An chỉ bước được <code>1 × 18 = 18</code> bậc.</li>
        <li>So với Lần 1, ở Lần 2 đôi chân của An đã bước <b>ít hơn</b> một số bậc là: <code>24 − 18 = 6</code> (bậc).</li>
      </ul>
      <p><b>Bước 2 (Tìm tốc độ thang cuốn từ phần thời gian đứng lâu hơn trên thang):</b> Vì sao ở Lần 2 chân An bước hụt mất <code>6</code> bậc mà An vẫn lên tới đúng đỉnh thang như Lần 1? Lý do duy nhất là ở Lần 2 An đứng trên thang cuốn lâu hơn Lần 1 một khoảng thời gian là <code>18 − 12 = 6</code> (giây), và trong <code>6</code> giây dôi thêm đó máy thang cuốn đã tự trồi lên đẩy bù cho An đúng <code>6</code> bậc bị thiếu!</p>
      <div class="math-block">Tốc độ thang cuốn = ${frac('Số bậc thang đẩy bù thêm', 'Thời gian đứng lâu hơn')} = ${frac('24 − 18', '18 − 12')} = ${frac('6', '6')} = 1 (bậc/giây)<br/>Tổng số bậc thang lộ ra = 24 + (12 × 1) = 36 (bậc)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính lại tổng số bậc theo Lần 2: An tự bước <code>18</code> bậc cộng thang đẩy trong <code>18</code> giây là <code>18 × 1 = 18</code> bậc, tổng cộng <code>18 + 18 = 36</code> bậc. Cả phương pháp sơ đồ chênh lệch số học và phương pháp lập phương trình ở Cách 1 đều khẳng định chính xác <b>36</b> bậc thang!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 05 (ID 105): CHIA HẾT, BỘI CHUNG NHỎ NHẤT & PHẦN DƯ (105-1 .. 105-4)
     ========================================================================= */

  upgradeDetailedV26('105-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>119 học sinh</b>. Vì xếp hàng <code>3</code>, hàng <code>4</code> hay hàng <code>5</code> đều thiếu đúng <code>1</code> em nên <code>N + 1</code> chia hết cho cả <code>3, 4, 5</code>; lấy bội của <code>BCNN(3, 4, 5) = 60</code> trong khoảng <code>101..151</code> là <code>120</code>, suy ra <code>N = 119</code>.`,
    answerCalcHtml: `Ta có <code>N + 1</code> là bội chung của <code>3, 4, 5</code> với <code>BCNN(3, 4, 5) = 60</code>. Trong khoảng <code>101..151</code> chọn <code>N + 1 = 120</code>, suy ra <code>N = 120 − 1 =</code> <b>119 học sinh</b>.`,
    answerVerifyHtml: `Thử lại với <code>119</code> học sinh (thuộc <code>100..150</code>): chia <code>3</code> được <code>39</code> dư <code>2</code>; chia <code>4</code> được <code>29</code> dư <code>3</code>; chia <code>5</code> được <code>23</code> dư <code>4</code> (đều thiếu <code>1</code> em), khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chuyển dữ kiện "hàng cuối luôn thiếu đúng 1 em" về bài toán chia hết từ gốc):</b> Gọi số học sinh thực tế của đoàn trại hè Toán là <code>N</code> (với điều kiện <code>100 ≤ N ≤ 150</code>). Ta quan sát điểm chung của cả ba lần xếp hàng:</p>
      <ul>
        <li>Khi xếp mỗi hàng <code>3</code> em thì hàng cuối có <code>2</code> em (thiếu <code>1</code> em); nếu mượn thêm <code>1</code> học sinh giả định đứng vào thì số học sinh <code>N + 1</code> sẽ chia hết cho <code>3</code>.</li>
        <li>Khi xếp mỗi hàng <code>4</code> em thì hàng cuối có <code>3</code> em (thiếu <code>1</code> em); với cùng <code>1</code> học sinh mượn thêm đó, tổng <code>N + 1</code> cũng chia hết cho <code>4</code>.</li>
        <li>Khi xếp mỗi hàng <code>5</code> em thì hàng cuối có <code>4</code> em (thiếu <code>1</code> em); tổng <code>N + 1</code> lại chia hết cho cả <code>5</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số tự nhiên <code>N + 1</code> chia hết đồng thời cho cả ba số <code>3</code>, <code>4</code> và <code>5</code> (tức <code>N + 1</code> là một bội chung của <code>3, 4, 5</code>).</p>

      <p><b>Bước 2 (Tìm <code>BCNN(3, 4, 5)</code> và xác định khoảng giá trị của <code>N + 1</code>):</b> Ta phân tích ba số chia ra thừa số nguyên tố để tìm bội chung nhỏ nhất:</p>
      <ul>
        <li>Ta có <code>3 = 3</code> (số nguyên tố), <code>4 = 2<sup>2</sup></code>, và <code>5 = 5</code> (số nguyên tố). Ba số này đôi một nguyên tố cùng nhau (không có bất kỳ thừa số nguyên tố chung nào), nên <code>BCNN(3, 4, 5) = 3 × 4 × 5 = 60</code>.</li>
        <li>Mọi bội chung của <code>3, 4, 5</code> đều là bội của <code>60</code>, tức có dạng <code>N + 1 = 60 × k</code> (với <code>k</code> là số tự nhiên dương <code>1, 2, 3, ...</code>).</li>
        <li>Vì <code>100 ≤ N ≤ 150</code>, cộng thêm <code>1</code> vào cả ba vế của bất đẳng thức ta được khoảng chặn của <code>N + 1</code>:</li>
      </ul>
      <div class="math-block">N + 1 = 60 × k &nbsp;và&nbsp; 101 ≤ N + 1 ≤ 151</div>
      <p>✅ <b>Chốt Bước 2:</b> Ta cần tìm bội của <code>60</code> nằm trong đoạn từ <code>101</code> đến <code>151</code>.</p>

      <p><b>Bước 3 (Thử tuần tự các giá trị nguyên của <code>k</code> để tìm nghiệm duy nhất):</b></p>
      <ul>
        <li><b>Thử <code>k = 1</code>:</b> ta có <code>N + 1 = 60 × 1 = 60</code>. Vì <code>60 &lt; 101</code> nằm dưới khoảng cho phép nên loại.</li>
        <li><b>Thử <code>k = 2</code>:</b> ta có <code>N + 1 = 60 × 2 = 120</code>. Vì <code>101 ≤ 120 ≤ 151</code> hoàn toàn nằm trong khoảng cho phép nên nhận! Khi đó trả lại <code>1</code> học sinh giả định đã mượn: <code>N = 120 − 1 = 119</code> (học sinh).</li>
        <li><b>Thử <code>k = 3</code>:</b> ta có <code>N + 1 = 60 × 3 = 180</code>. Vì <code>180 &gt; 151</code> vượt quá giới hạn trên nên mọi <code>k ≥ 3</code> đều bị loại.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Có duy nhất một giá trị thỏa mãn là <code>N = 119</code> học sinh.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp con số <code>119</code> học sinh với mọi dữ kiện đề bài: rõ ràng <code>100 ≤ 119 ≤ 150</code> ✓; xếp hàng <code>3</code> được <code>119 = 3 × 39 + 2</code> (39 hàng đủ, hàng cuối 2 em thiếu 1 em ✓); xếp hàng <code>4</code> được <code>119 = 4 × 29 + 3</code> (29 hàng đủ, hàng cuối 3 em thiếu 1 em ✓); xếp hàng <code>5</code> được <code>119 = 5 × 23 + 4</code> (23 hàng đủ, hàng cuối 4 em thiếu 1 em ✓). Vậy đoàn trại hè có chính xác <b>119</b> học sinh.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Dùng dấu hiệu chia cho <code>5</code> kết hợp tính chẵn lẻ để khóa cứng chữ số hàng đơn vị):</b> Không cần dùng công thức BCNN, học sinh Lớp 6 có thể tìm thẳng chữ số tận cùng của số học sinh <code>N</code>:</p>
      <ul>
        <li>Vì <code>N</code> chia cho <code>5</code> dư <code>4</code> (mà các số chia hết cho <code>5</code> có tận cùng là <code>0</code> hoặc <code>5</code>), nên chữ số hàng đơn vị của <code>N</code> chỉ có thể là <code>0 + 4 = 4</code> hoặc <code>5 + 4 = 9</code>.</li>
        <li>Mặt khác, <code>N</code> chia cho <code>4</code> dư <code>3</code> nghĩa là <code>N = 4 × q + 3</code>. Vì <code>4 × q</code> luôn là số chẵn cộng với <code>3</code> là số lẻ nên <code>N</code> bắt buộc là <b>số lẻ</b>! Loại chữ số chẵn <code>4</code>, chữ số tận cùng của <code>N</code> chắc chắn phải là <b><code>9</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Sàng trọn vẹn 5 ứng viên tận cùng bằng <code>9</code> trong đoạn <code>100..150</code>):</b> Trong khoảng từ <code>100</code> đến <code>150</code> chỉ có đúng 5 số tự nhiên tận cùng là <code>9</code> gồm <code>109, 119, 129, 139, 149</code>. Ta kiểm tra từng điều kiện còn lại:</p>
      <div class="math-block">Sàng chia 4 dư 3 trên {109, 119, 129, 139, 149} &nbsp;⇒&nbsp; Chỉ giữ được {119, 139}<br/>Sàng tiếp chia 3 dư 2 (tổng chữ số chia 3 dư 2) &nbsp;⇒&nbsp; Chọn duy nhất N = 119</div>
      <ul>
        <li>Thật vậy: <code>109 = 4 × 27 + 1</code> (loại); <code>119 = 4 × 29 + 3</code> (giữ); <code>129 = 4 × 32 + 1</code> (loại); <code>139 = 4 × 34 + 3</code> (giữ); <code>149 = 4 × 37 + 1</code> (loại).</li>
        <li>Trong hai số còn lại: <code>139</code> có tổng chữ số <code>1 + 3 + 9 = 13</code> chia <code>3</code> dư <code>1</code> (loại); còn <code>119</code> có tổng chữ số <code>1 + 1 + 9 = 11</code> chia <code>3</code> được <code>3</code> dư <code>2</code> (thỏa mãn!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép sàng trực tiếp theo chữ số tận cùng rất mạnh vì vẫn áp dụng tốt ngay cả khi đề bài đổi thành các số dư lệch nhau! Cả hai cách giải đều chốt duy nhất đáp số <b>119</b> học sinh.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tìm nghiệm dương nhỏ nhất làm mốc gốc theo tư duy Định lý Phần dư Trung Hoa):</b> Trước khi xét khoảng <code>100..150</code>, ta tìm số tự nhiên dương nhỏ nhất chia <code>3</code> dư <code>2</code>, chia <code>4</code> dư <code>3</code> và chia <code>5</code> dư <code>4</code>. Vì <code>BCNN(3, 4, 5) = 60</code> là số dương nhỏ nhất chia hết cho cả <code>3, 4, 5</code>, nên lùi đi <code>1</code> đơn vị ta có mốc gốc nhỏ nhất là <code>N<sub>0</sub> = 60 − 1 = 59</code> (thử ngay: <code>59 = 3 × 19 + 2 = 4 × 14 + 3 = 5 × 11 + 4</code>).</p>
      <p><b>Bước 2 (Chứng minh khoảng cách giữa mọi nghiệm với mốc <code>59</code> luôn là bội của <code>60</code>):</b> Gọi <code>N</code> là số học sinh cần tìm. Vì <code>N</code> và <code>59</code> có cùng số dư khi chia cho <code>3</code> (đều dư <code>2</code>), khi lấy <code>N − 59</code> thì hai phần dư <code>2 − 2 = 0</code> tự khử sạch nên hiệu <code>N − 59</code> chia hết cho <code>3</code>! Lập luận hoàn toàn tương tự, hiệu <code>N − 59</code> cũng chia hết cho <code>4</code> và chia hết cho <code>5</code>, nên phải chia hết cho <code>BCNN(3, 4, 5) = 60</code>:</p>
      <div class="math-block">N − 59 = 60 × m &nbsp;⇔&nbsp; N = 59 + 60 × m &nbsp;(với m ∈ {0, 1, 2, ...})</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lần lượt thay <code>m = 0, 1, 2</code> vào họ nghiệm tổng quát: tại <code>m = 0</code> được <code>N = 59 &lt; 100</code> (chưa đủ); tại <code>m = 1</code> được <code>N = 59 + 60 = 119</code> (nằm gọn trong đoạn <code>100..150</code>); tại <code>m = 2</code> được <code>N = 59 + 120 = 179 &gt; 150</code> (vượt quá). Kiểm chứng chéo khớp 100% đáp số <b>119</b> học sinh!</p>
    `
  });

  upgradeDetailedV26('105-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>214</b>. Cả ba phép chia cho <code>4</code> dư <code>2</code>, chia <code>6</code> dư <code>4</code>, chia <code>9</code> dư <code>7</code> đều thiếu đúng <code>2</code> đơn vị, nên <code>N + 2</code> là bội của <code>BCNN(4, 6, 9) = 36</code>; bội nhỏ nhất của <code>36</code> lớn hơn <code>202</code> là <code>36 × 6 = 216</code>, suy ra <code>N = 214</code>.`,
    answerCalcHtml: `Vì cả 3 phép chia đều thiếu <code>2</code> nên <code>N + 2</code> chia hết cho <code>BCNN(4, 6, 9) = 36</code>. Với <code>N + 2 &gt; 202</code>, bội nhỏ nhất là <code>36 × 6 = 216</code>, suy ra <code>N = 216 − 2 =</code> <b>214</b>.`,
    answerVerifyHtml: `Thử lại với <code>214 &gt; 200</code>: <code>214 = 4 × 53 + 2</code> (dư <code>2</code>); <code>214 = 6 × 35 + 4</code> (dư <code>4</code>); <code>214 = 9 × 23 + 7</code> (dư <code>7</code>); bội liền trước cho <code>180 − 2 = 178 &lt; 200</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (So sánh số chia và số dư để nhận ra độ thiếu bằng nhau bằng <code>2</code>):</b> Gọi số tự nhiên cần tìm là <code>N</code> (với điều kiện <code>N &gt; 200</code>). Khi gặp bài toán có nhiều phép chia dư khác nhau (dư <code>2</code>, dư <code>4</code>, dư <code>7</code>), thao tác đầu tiên ở Lớp 6 là lấy <i>Số chia trừ đi Số dư</i> ở từng điều kiện:</p>
      <ul>
        <li><code>N</code> chia cho <code>4</code> dư <code>2</code> (độ thiếu là <code>4 − 2 = 2</code>) ⇒ nếu cộng thêm <code>2</code> thì tổng <code>N + 2</code> chia hết cho <code>4</code>.</li>
        <li><code>N</code> chia cho <code>6</code> dư <code>4</code> (độ thiếu là <code>6 − 4 = 2</code>) ⇒ nếu cộng thêm <code>2</code> thì tổng <code>N + 2</code> chia hết cho <code>6</code>.</li>
        <li><code>N</code> chia cho <code>9</code> dư <code>7</code> (độ thiếu là <code>9 − 7 = 2</code>) ⇒ nếu cộng thêm <code>2</code> thì tổng <code>N + 2</code> chia hết cho <code>9</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Khi cộng bù thêm <code>2</code> đơn vị, số <code>N + 2</code> trở thành bội chung của cả ba số <code>4</code>, <code>6</code> và <code>9</code>.</p>

      <p><b>Bước 2 (Tính chuẩn <code>BCNN(4, 6, 9)</code> để tránh bẫy nhân thô <code>4 × 6 × 9</code>):</b> Nhiều bạn vội nhân <code>4 × 6 × 9 = 216</code> làm BCNN là sai ngay (vì các số này có ước chung, nhân thô sẽ bỏ sót các bội nhỏ hơn như <code>36, 72, 108...</code>!). Ta phân tích ra thừa số nguyên tố đúng chuẩn Lớp 6:</p>
      <ul>
        <li>Ta có: <code>4 = 2<sup>2</sup></code>; &nbsp; <code>6 = 2 × 3</code>; &nbsp; <code>9 = 3<sup>2</sup></code>.</li>
        <li>Lập tích các thừa số nguyên tố chung và riêng với số mũ lớn nhất (thừa số <code>2</code> lấy mũ <code>2</code>, thừa số <code>3</code> lấy mũ <code>2</code>): <code>BCNN(4, 6, 9) = 2<sup>2</sup> × 3<sup>2</sup> = 4 × 9 = 36</code>.</li>
        <li>Vì <code>N + 2</code> chia hết cho cả <code>4, 6, 9</code> nên <code>N + 2</code> chia hết cho <code>36</code>, tức <code>N + 2 = 36 × k</code>. Đồng thời điều kiện <code>N &gt; 200</code> khi cộng <code>2</code> hai vế tương đương <code>N + 2 &gt; 202</code>:</li>
      </ul>
      <div class="math-block">N + 2 = 36 × k &nbsp;(k ∈ {1, 2, 3, ...}) &nbsp;với điều kiện&nbsp; 36 × k &gt; 202</div>
      <p>✅ <b>Chốt Bước 2:</b> Muốn <code>N</code> nhỏ nhất lớn hơn <code>200</code>, ta cần chọn bội dương nhỏ nhất của <code>36</code> vượt qua <code>202</code>.</p>

      <p><b>Bước 3 (Thực hiện phép chia tìm hệ số <code>k</code> nhỏ nhất và suy ra <code>N</code>):</b></p>
      <ul>
        <li>Đặt phép chia <code>202 ÷ 36</code>: ta nhẩm <code>36 × 5 = 180</code>, lấy <code>202 − 180 = 22</code> nên <code>202 ÷ 36 = 5</code> dư <code>22</code>.</li>
        <li>Nếu chọn <code>k = 5</code> thì <code>N + 2 = 36 × 5 = 180 ≤ 202</code>, cho <code>N = 180 − 2 = 178 ≤ 200</code> (chưa vượt qua mốc <code>200</code> nên loại).</li>
        <li>Vậy giá trị nguyên nhỏ nhất tiếp theo bắt buộc là <code>k = 6</code>: tính tích <code>N + 2 = 36 × 6 = 216</code> (thỏa mãn <code>216 &gt; 202</code>!).</li>
        <li>Trừ bớt <code>2</code> ở hai vế để tìm <code>N</code>: <code>N = 216 − 2 = 214</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số tự nhiên nhỏ nhất lớn hơn <code>200</code> tìm được là <code>N = 214</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp từng điều kiện của đề bài với <code>N = 214</code>: thứ nhất <code>214 &gt; 200</code> ✓; thứ hai <code>214 ÷ 4 = 53</code> dư <code>2</code> (vì <code>4 × 53 = 212</code> ✓); thứ ba <code>214 ÷ 6 = 35</code> dư <code>4</code> (vì <code>6 × 35 = 210</code> ✓); thứ tư <code>214 ÷ 9 = 23</code> dư <code>7</code> (vì <code>9 × 23 = 207</code> ✓). Không có số nào trong đoạn <code>201..213</code> chia <code>9</code> dư <code>7</code> mà chẵn (chỉ có <code>205</code> lẻ). Kết luận số cần tìm là <b>214</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Duyệt nhảy cóc theo số chia lớn nhất là <code>9</code> kể từ mốc <code>200</code>):</b> Thay vì lập biểu thức BCNN, ta chỉ cần liệt kê các số lớn hơn <code>200</code> thỏa mãn điều kiện ngặt nhất là <b>chia cho <code>9</code> dư <code>7</code></b>:</p>
      <ul>
        <li>Chia mốc <code>200</code> cho <code>9</code>: ta có <code>200 = 9 × 22 + 2</code> (bội gần nhất của <code>9</code> dưới <code>200</code> là <code>9 × 22 = 198</code>).</li>
        <li>Cộng thêm số dư <code>7</code> vào bội <code>198</code>, ta tìm được số tự nhiên đầu tiên lớn hơn <code>200</code> mà chia <code>9</code> dư <code>7</code> là: <code>198 + 7 = 205</code>.</li>
        <li>Các số tiếp theo chia <code>9</code> dư <code>7</code> tăng đều từng bước nhảy <code>+9</code>: <code>205, 214, 223, 232, ...</code></li>
      </ul>
      <p><b>Bước 2 (Sàng từng ứng viên tăng dần qua hai điều kiện chia <code>4</code> dư <code>2</code> và chia <code>6</code> dư <code>4</code>):</b> Vì ta xét từ nhỏ đến lớn, ứng viên đầu tiên vượt qua được cả hai phép thử còn lại chắc chắn là số nhỏ nhất cần tìm:</p>
      <div class="math-block">Ứng viên 1: 205 (số lẻ, không thể chia 4 dư 2 vì 4q + 2 luôn chẵn ⇒ Loại ngay!)<br/>Ứng viên 2: 214 = 4 × 53 + 2 (dư 2 ✓) và 214 = 6 × 35 + 4 (dư 4 ✓ ⇒ Nhận!)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ mất đúng 2 bước thử từ <code>205</code> sang <code>214</code> (nhờ tính chẵn lẻ loại <code>205</code> trong tích tắc!), ta đã tìm ra và kiểm tra trọn vẹn cả ba phép chia cho số <b>214</b>, trùng khớp 100% với lời giải BCNN ở Cách 1.</p>
    `
  });

  upgradeDetailedV26('105-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>20 lần</b>. Chu kỳ để cả ba đèn cùng phát sáng trở lại là <code>BCNN(12, 18, 30) = 180 giây = 3 phút</code>; trong <code>60 phút</code> tiếp theo (từ sau <code>20:00:00</code> đến tính cả <code>21:00:00</code>), ba đèn cùng sáng tại các phút <code>3, 6, ..., 60</code> gồm đúng <code>60 ÷ 3 = 20 lần</code>.`,
    answerCalcHtml: `Tính chu kỳ trùng sáng: <code>BCNN(12, 18, 30) = 2<sup>2</sup> × 3<sup>2</sup> × 5 = 180 giây = 3 phút</code>. Trong <code>60 phút</code> tiếp theo (không tính mốc đầu, tính mốc cuối), số lần sáng thêm là <code>60 ÷ 3 =</code> <b>20 lần</b>.`,
    answerVerifyHtml: `Thử lại tại chu kỳ <code>180 giây</code>: 3 đèn lần lượt chớp tròn <code>15, 10, 6</code> nhịp (ƯCLN bằng <code>1</code> nên <code>180 giây</code> là nhỏ nhất); dãy <code>3, 6, ..., 60</code> phút có đúng <code>20</code> mốc.`,
    solutionHtml: `
      <p><b>Bước 1 (Dịch hiện tượng ba đèn cùng phát sáng đồng thời sang ngôn ngữ bội chung):</b> Lấy mốc thời gian <code>t = 0</code> (giây) là đúng lúc <code>20:00:00</code> khi cả ba đèn vừa phát sáng cùng nhau. Xét ở thời điểm <code>t &gt; 0</code> giây sau đó:</p>
      <ul>
        <li><b>Đèn thứ nhất</b> nhấp nháy định kỳ mỗi <code>12</code> giây nên chỉ phát sáng tại các thời điểm <code>t</code> là bội của <code>12</code> (<code>12, 24, 36, 48, ...</code> giây).</li>
        <li><b>Đèn thứ hai</b> nhấp nháy định kỳ mỗi <code>18</code> giây nên chỉ phát sáng tại các thời điểm <code>t</code> là bội của <code>18</code> (<code>18, 36, 54, 72, ...</code> giây).</li>
        <li><b>Đèn thứ ba</b> nhấp nháy định kỳ mỗi <code>30</code> giây nên chỉ phát sáng tại các thời điểm <code>t</code> là bội của <code>30</code> (<code>30, 60, 90, 120, ...</code> giây).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ba đèn cùng phát sáng một lúc tại thời điểm <code>t</code> giây khi và chỉ khi <code>t</code> chia hết đồng thời cho cả <code>12</code>, <code>18</code> và <code>30</code>.</p>

      <p><b>Bước 2 (Tìm chu kỳ trùng sáng nhỏ nhất <code>T = BCNN(12, 18, 30)</code> và đổi đơn vị sang phút):</b> Ta phân tích từng chu kỳ lẻ ra thừa số nguyên tố:</p>
      <ul>
        <li>Ta có: <code>12 = 4 × 3 = 2<sup>2</sup> × 3</code>; &nbsp; <code>18 = 2 × 9 = 2 × 3<sup>2</sup></code>; &nbsp; <code>30 = 2 × 3 × 5</code>.</li>
        <li>Chọn mỗi thừa số nguyên tố chung và riêng với số mũ lớn nhất: thừa số <code>2</code> lấy mũ <code>2</code> (<span class="m-inline">2<sup>2</sup></span>), thừa số <code>3</code> lấy mũ <code>2</code> (<span class="m-inline">3<sup>2</sup></span>), thừa số <code>5</code> lấy mũ <code>1</code> (<code>5</code>).</li>
      </ul>
      <div class="math-block">T = BCNN(12, 18, 30) = 2<sup>2</sup> × 3<sup>2</sup> × 5 = 4 × 9 × 5 = 180 (giây)<br/>Đổi sang phút: 180 ÷ 60 = 3 (phút)</div>
      <p>✅ <b>Chốt Bước 2:</b> Cứ đều đặn sau mỗi <code>3</code> phút, cả ba đèn tín hiệu lại cùng phát sáng đồng thời một lần.</p>

      <p><b>Bước 3 (Kiểm soát chặt hai đầu mút thời gian để không mắc bẫy cộng thừa <code>+1</code>):</b> Đây là bước học sinh dễ mất điểm nhất nếu nhầm sang công thức trồng cây hai đầu! Hãy đọc thật kỹ từng chữ của câu hỏi:</p>
      <ul>
        <li>Khoảng thời gian xét là <code>1 giờ = 60 phút</code> tiếp theo, đề ghi rõ: <b>tính từ SAU <code>20:00:00</code> đến TÍNH CẢ mốc <code>21:00:00</code></b> (hỏi sáng đồng thời <i>thêm</i> bao nhiêu lần nữa).</li>
        <li>Nghĩa là lần sáng tại mốc gốc <code>20:00:00</code> (<code>0</code> phút) <b>không được đếm lại</b>; các lần sáng thêm xảy ra tại phút thứ <code>3, 6, 9, 12, ..., 60</code> sau mốc <code>20:00:00</code> (tức dạng <code>3 × k</code> phút).</li>
        <li>Từ điều kiện <code>0 &lt; 3 × k ≤ 60</code>, chia các vế cho <code>3</code> ta được <code>0 &lt; k ≤ 20</code>. Vậy số tự nhiên <code>k</code> nhận lần lượt <code>k = 1, 2, 3, ..., 20</code>, gồm đúng <code>20</code> lần!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Từ sau <code>20:00:00</code> đến tính cả <code>21:00:00</code> có chính xác <code>20</code> lần ba đèn cùng phát sáng thêm.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lần sáng thêm đầu tiên (<code>k = 1</code>, lúc <code>20:03:00</code> tức <code>180</code> giây): <code>180 ÷ 12 = 15</code> nhịp chẵn, <code>180 ÷ 18 = 10</code> nhịp chẵn, <code>180 ÷ 30 = 6</code> nhịp chẵn (vì <code>ƯCLN(15, 10, 6) = 1</code> nên không có giây nào nhỏ hơn <code>180</code> mà cả ba cùng chẵn nhịp ✓). Lần sáng thêm thứ <code>20</code> (<code>k = 20</code>) rơi vào <code>20 × 3 = 60</code> phút tức đúng <code>21:00:00</code> ✓. Kết luận cả ba đèn còn cùng phát sáng thêm <b>20</b> lần.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tìm chu kỳ chung bằng cách ghép nối tiếp từng cặp đèn mà không cần tách nguyên tố):</b> Học sinh Lớp 6 có thể tìm thời điểm trùng sáng đầu tiên bằng cách nhẩm bội của số lớn nhất từng cặp:</p>
      <ul>
        <li><b>Ghép Đèn 1 (<code>12</code> giây) với Đèn 2 (<code>18</code> giây):</b> xét các bội của <code>18</code> là <code>18, 36, ...</code>; tại <code>36</code> giây có <code>36 ÷ 12 = 3</code> chia hết, nên riêng hai đèn đầu cứ mỗi <code>36</code> giây lại cùng sáng một lần.</li>
        <li><b>Ghép chu kỳ <code>36</code> giây đó với Đèn 3 (<code>30</code> giây):</b> một số muốn chia hết cho <code>30</code> trước hết phải có chữ số tận cùng bằng <code>0</code>. Nhân nhẩm các bội của <code>36</code>: <code>36 × 1 = 36</code>, <code>36 × 2 = 72</code>, <code>36 × 3 = 108</code>, <code>36 × 4 = 144</code>, và <code>36 × 5 = 180</code> (tận cùng bằng <code>0</code> đầu tiên, kiểm tra <code>180 ÷ 30 = 6</code> chia hết!). Đổi <code>180</code> giây được đúng <code>180 ÷ 60 = 3</code> phút.</li>
      </ul>
      <p><b>Bước 2 (Liệt kê mốc giờ đồng hồ thực tế và áp dụng công thức đếm số hạng dãy cách đều):</b> Các thời điểm ba đèn cùng sáng <i>thêm</i> trên mặt đồng hồ điện tử hợp thành một dãy cách đều <code>3</code> phút: bắt đầu từ lần thêm thứ nhất lúc <code>20:03:00</code> (phút thứ <code>3</code>), tiếp theo <code>20:06:00</code> (phút thứ <code>6</code>), ..., cho tới lần cuối cùng lúc <code>21:00:00</code> (phút thứ <code>60</code>):</p>
      <div class="math-block">Số lần sáng thêm = ${frac('Số phút cuối − Số phút đầu', 'Khoảng cách')} + 1 = ${frac('60 − 3', '3')} + 1 = ${frac('57', '3')} + 1 = 19 + 1 = 20 (lần)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách viết rõ mốc đầu là phút thứ <code>3</code> (không phải phút <code>0</code>!) và mốc cuối là phút thứ <code>60</code> giúp áp dụng công thức dãy số cách đều không bao giờ lệch <code>1</code> đơn vị, kiểm chứng chéo trùng khớp 100% đáp số <b>20</b> lần!</p>
    `
  });

  upgradeDetailedV26('105-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>157 quyển</b> sách. Khi nhân đôi số sách <code>N</code> thì <code>2N</code> chia cho <code>3, 5, 7</code> lần lượt dư <code>2, 4, 6</code> (đều thiếu <code>1</code>), nên <code>2N + 1</code> là bội lẻ của <code>BCNN(3, 5, 7) = 105</code>; trong đoạn <code>201..401</code> nhận <code>315</code>, suy ra <code>N = 157</code>.`,
    answerCalcHtml: `Ta có <code>2N + 1</code> là bội lẻ của <code>BCNN(3, 5, 7) = 105</code>. Trong đoạn <code>201..401</code> chọn <code>2N + 1 = 315</code>, suy ra <code>N = 314 ÷ 2 =</code> <b>157 quyển</b>.`,
    answerVerifyHtml: `Thử lại với <code>157</code> quyển (thuộc <code>100..200</code>): <code>157 = 3 × 52 + 1</code> (thừa <code>1</code>); <code>157 = 5 × 31 + 2</code> (thừa <code>2</code>); <code>157 = 7 × 22 + 3</code> (thừa <code>3</code>), khớp cả 3 dữ kiện 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Phát hiện mẹo "nhân đôi số sách" khi cả số dư lẫn độ thiếu ban đầu đều lệch nhau):</b> Gọi <code>N</code> là số quyển sách trong tủ của CLB Toán (với <code>100 ≤ N ≤ 200</code>). Kiểm tra ban đầu: chia <code>3</code> dư <code>1</code> (thiếu <code>2</code>), chia <code>5</code> dư <code>2</code> (thiếu <code>3</code>), chia <code>7</code> dư <code>3</code> (thiếu <code>4</code>) — cả số dư lẫn độ thiếu đều chưa bằng nhau! Nhưng hãy để ý: mỗi số dư <code>1, 2, 3</code> khi <b>nhân đôi lên thành <code>2, 4, 6</code></b> thì đều chỉ kém số chia <code>3, 5, 7</code> đúng <code>1</code> đơn vị! Ta kiểm chứng từ gốc bằng phép nhân với <code>2</code>:</p>
      <ul>
        <li>Từ <code>N = 3 × a + 1</code>, nhân hai vế với <code>2</code> được <code>2 × N = 3 × (2a) + 2</code> (chia <code>3</code> dư <code>2</code>, thiếu <code>1</code> để chia hết cho <code>3</code>).</li>
        <li>Từ <code>N = 5 × b + 2</code>, nhân hai vế với <code>2</code> được <code>2 × N = 5 × (2b) + 4</code> (chia <code>5</code> dư <code>4</code>, thiếu <code>1</code> để chia hết cho <code>5</code>).</li>
        <li>Từ <code>N = 7 × c + 3</code>, nhân hai vế với <code>2</code> được <code>2 × N = 7 × (2c) + 6</code> (chia <code>7</code> dư <code>6</code>, thiếu <code>1</code> để chia hết cho <code>7</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Nhờ nhân đôi số sách rồi cộng thêm <code>1</code>, đại lượng <code>2 × N + 1</code> chia hết đồng thời cho cả ba số <code>3</code>, <code>5</code> và <code>7</code>!</p>

      <p><b>Bước 2 (Tìm <code>BCNN(3, 5, 7)</code> và chặn khoảng giá trị của số lẻ <code>2 × N + 1</code>):</b></p>
      <ul>
        <li>Ba số <code>3</code>, <code>5</code> và <code>7</code> đều là các số nguyên tố khác nhau, nên bội chung nhỏ nhất của chúng là <code>BCNN(3, 5, 7) = 3 × 5 × 7 = 15 × 7 = 105</code>.</li>
        <li>Vậy <code>2 × N + 1</code> phải là một bội của <code>105</code>, tức <code>2 × N + 1 = 105 × k</code>. Hơn nữa vì <code>2 × N</code> là số chẵn nên <code>2 × N + 1</code> là số lẻ, suy ra thừa số <code>k</code> cũng bắt buộc là <b>số tự nhiên lẻ</b> (vì <code>105</code> lẻ nhân <code>k</code> chẵn sẽ ra số chẵn!).</li>
        <li>Đổi khoảng chặn từ <code>100 ≤ N ≤ 200</code> sang <code>2 × N + 1</code>: lấy <code>2 × 100 + 1 = 201</code> và <code>2 × 200 + 1 = 401</code>:</li>
      </ul>
      <div class="math-block">2 × N + 1 = 105 × k &nbsp;(với k lẻ) &nbsp;và&nbsp; 201 ≤ 105 × k ≤ 401</div>
      <p>✅ <b>Chốt Bước 2:</b> Ta chỉ cần tìm bội lẻ của <code>105</code> nằm trong đoạn từ <code>201</code> đến <code>401</code>.</p>

      <p><b>Bước 3 (Thử tuần tự các giá trị lẻ của <code>k</code> và giải tìm số sách <code>N</code>):</b></p>
      <ul>
        <li><b>Thử <code>k = 1</code>:</b> <code>105 × 1 = 105 &lt; 201</code> (cho <code>N = (105 − 1) ÷ 2 = 52 &lt; 100</code>, nhỏ hơn khoảng cho phép ⇒ loại).</li>
        <li>(Lưu ý <code>k = 2</code> cho <code>105 × 2 = 210</code> là số chẵn, không thể bằng số lẻ <code>2 × N + 1</code> nên loại ngay).</li>
        <li><b>Thử <code>k = 3</code>:</b> <code>105 × 3 = 315</code>. Kiểm tra thấy <code>315</code> là số lẻ và thỏa mãn <code>201 ≤ 315 ≤ 401</code> ⇒ <b>nhận</b>! Từ <code>2 × N + 1 = 315</code>, trừ <code>1</code> hai vế được <code>2 × N = 314</code>, rồi chia cho <code>2</code> được <code>N = 314 ÷ 2 = 157</code> (quyển sách).</li>
        <li><b>Thử <code>k = 5</code> (số lẻ kế tiếp):</b> <code>105 × 5 = 525 &gt; 401</code> (vượt xa giới hạn trên ⇒ dừng lại).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tồn tại duy nhất một nghiệm nguyên trong khoảng đã cho là <code>N = 157</code> quyển sách.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra <code>157</code> quyển sách với cả 4 điều kiện gốc: thứ nhất <code>100 ≤ 157 ≤ 200</code> ✓; thứ hai xếp chồng <code>3</code> quyển có <code>157 ÷ 3 = 52</code> chồng thừa <code>1</code> quyển (vì <code>3 × 52 = 156</code> ✓); thứ ba xếp chồng <code>5</code> quyển có <code>157 ÷ 5 = 31</code> chồng thừa <code>2</code> quyển (vì <code>5 × 31 = 155</code> ✓); thứ tư xếp chồng <code>7</code> quyển có <code>157 ÷ 7 = 22</code> chồng thừa <code>3</code> quyển (vì <code>7 × 22 = 154</code> ✓). Vậy tủ sách có chính xác <b>157</b> quyển sách.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp ghép nối tiếp từng cặp điều kiện chia dư — Không cần mẹo nhân đôi!):</b> Nếu không nhìn ra mẹo xét <code>2 × N + 1</code>, ta vẫn luôn giải được mọi bài toán chia dư bằng cách ghép hai số chia lớn nhất là <code>7</code> và <code>5</code> trước:</p>
      <ul>
        <li>Liệt kê các số tự nhiên chia cho <code>7</code> dư <code>3</code> (bắt đầu từ <code>3</code>, cộng đều thêm <code>7</code>): <code>3, 10, 17, 24, 31, 38, 45, 52, ...</code></li>
        <li>Tìm số đầu tiên trong dãy trên chia cho <code>5</code> dư <code>2</code> (tức có chữ số tận cùng là <code>2</code> hoặc <code>7</code>): số <code>17</code> chia <code>5</code> dư <code>2</code>! (Thật vậy: <code>17 = 7 × 2 + 3 = 5 × 3 + 2</code>).</li>
        <li>Vì <code>BCNN(5, 7) = 35</code>, mọi số vừa chia <code>7</code> dư <code>3</code> vừa chia <code>5</code> dư <code>2</code> đều có dạng <code>17 + 35 × m</code> (với <code>m = 0, 1, 2, ...</code>).</li>
      </ul>
      <p><b>Bước 2 (Ghép tiếp điều kiện chia <code>3</code> dư <code>1</code> và đưa về chu kỳ <code>105</code>):</b> Thử lần lượt <code>m = 0, 1, 2</code> vào <code>17 + 35 × m</code> để tìm số chia cho <code>3</code> dư <code>1</code>:</p>
      <ul>
        <li>Tại <code>m = 0</code>: số <code>17</code> chia <code>3</code> dư <code>2</code> (chưa đúng).</li>
        <li>Tại <code>m = 1</code>: số <code>17 + 35 = 52</code> có <code>52 = 3 × 17 + 1</code> chia <code>3</code> dư <code>1</code> (đúng ngay!).</li>
      </ul>
      <p>Vì <code>BCNN(3, 5, 7) = 105</code>, họ tất cả các số thỏa mãn cả 3 phép chia có dạng:</p>
      <div class="math-block">N = 52 + 105 × t &nbsp;(với t ∈ {0, 1, 2, ...})</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay vào khoảng <code>100 ≤ 52 + 105 × t ≤ 200</code>: tại <code>t = 0</code> cho <code>52 &lt; 100</code> (loại); tại <code>t = 1</code> cho <code>N = 52 + 105 = 157</code> (nhận); tại <code>t = 2</code> cho <code>262 &gt; 200</code> (loại). Hai phương pháp hoàn toàn độc lập đều cho cùng đáp số <b>157</b> quyển sách!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 06 (ID 106): HÌNH HỌC ĐẲNG TÍCH & BẤT BIẾN DIỆN TÍCH (106-1 .. 106-4)
     ========================================================================= */

  upgradeDetailedV26('106-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>32 cm<sup>2</sup></b>. Hai đường chéo cùng hướng <code>AC</code> và <code>BF</code> của hai hình vuông đều nghiêng góc <code>45°</code> so với đáy nên song song nhau (<code>BF ∥ AC</code>); trượt đỉnh <code>F</code> về <code>B</code> bảo toàn diện tích <code>S(△ACF) = S(△ACB) = (8 × 8) ÷ 2 = 32 cm<sup>2</sup></code> với mọi <code>x</code>.`,
    answerCalcHtml: `Vì <code>∠CAB = ∠FBE = 45°</code> nên <code>BF ∥ AC</code>. Trượt đỉnh <code>F</code> dọc theo <code>BF</code> về <code>B</code>: <code>S(△ACF) = S(△ACB) = (8 × 8) ÷ 2 =</code> <b>32 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng đại số với cạnh phải <code>x</code> bất kỳ: <code>S(ACFE) − S(△AFE) = [32 + (8 + x)x/2] − (8 + x)x/2 = 32 cm<sup>2</sup></code> (ẩn <code>x</code> tự triệt tiêu hoàn toàn, khớp 100%).`,
    solutionHtml: `
      <p><b>Bước 1 (Thử tính trực tiếp với 2 giá trị cụ thể của cạnh <code>x</code> để tận mắt thấy diện tích bất biến):</b> Đề bài chỉ cho cạnh hình vuông trái <code>ABCD</code> bằng <code>8 cm</code> mà không hề cho cạnh <code>x cm</code> của hình vuông phải <code>BEFG</code>! Để hiểu điều kỳ lạ này từ gốc, ta đặt hai hình vuông trên tia đáy nằm ngang <code>A–B–E</code> rồi thử tính diện tích <code>△ACF</code> bằng cách lấy tứ giác <code>ACFE</code> (gồm tam giác vuông <code>△ABC</code> diện tích <code>(8 × 8) ÷ 2 = 32 cm<sup>2</sup></code> ghép với hình thang vuông <code>BCFE</code>) trừ đi tam giác vuông góc dưới <code>△AFE</code>:</p>
      <ul>
        <li><b>Thử với <code>x = 8 cm</code>:</b> hình thang <code>BCFE</code> có diện tích <code>(8 + 8) × 8 ÷ 2 = 64 cm<sup>2</sup></code> nên <code>S(ACFE) = 32 + 64 = 96 cm<sup>2</sup></code>; trừ đi <code>S(△AFE) = (16 × 8) ÷ 2 = 64 cm<sup>2</sup></code> còn đúng <code>96 − 64 = 32 cm<sup>2</sup></code>.</li>
        <li><b>Thử với <code>x = 4 cm</code>:</b> hình thang <code>BCFE</code> có diện tích <code>(8 + 4) × 4 ÷ 2 = 24 cm<sup>2</sup></code> nên <code>S(ACFE) = 32 + 24 = 56 cm<sup>2</sup></code>; trừ đi <code>S(△AFE) = (12 × 4) ÷ 2 = 24 cm<sup>2</sup></code> vẫn còn đúng <code>56 − 24 = 32 cm<sup>2</sup></code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Dù hình vuông bên phải to hay nhỏ, diện tích tam giác <code>ACF</code> dường như luôn cố định bằng <code>32 cm<sup>2</sup></code>.</p>

      <p><b>Bước 2 (Chứng minh hình học hai đường chéo <code>AC</code> và <code>BF</code> luôn song song với nhau):</b> Vì sao khi đỉnh <code>F</code> thay đổi theo <code>x</code> mà diện tích <code>△ACF</code> lại giữ nguyên? Ta kẻ thêm đường chéo <code>BF</code> của hình vuông bên phải <code>BEFG</code> và xét góc tạo với đường thẳng đáy <code>ABE</code>:</p>
      <ul>
        <li>Trong hình vuông bên trái <code>ABCD</code>, đường chéo <code>AC</code> chia đôi góc vuông <code>∠DAB = 90°</code> nên nghiêng so với tia đáy <code>ABE</code> một góc <code>∠CAB = 90° ÷ 2 = 45°</code>.</li>
        <li>Trong hình vuông bên phải <code>BEFG</code>, đường chéo cùng chiều <code>BF</code> cũng chia đôi góc vuông <code>∠GBE = 90°</code> (hoặc xét tam giác vuông cân <code>△BEF</code> tại <code>E</code>) nên cũng nghiêng so với tia đáy <code>ABE</code> một góc đồng vị <code>∠FBE = 45°</code>.</li>
      </ul>
      <div class="math-block">∠CAB = ∠FBE = 45° (hai góc đồng vị bằng nhau) &nbsp;⇒&nbsp; Đường thẳng BF ∥ Đường thẳng AC</div>
      <p>✅ <b>Chốt Bước 2:</b> Với mọi kích thước <code>x &gt; 0</code>, đỉnh <code>F</code> luôn trượt trên đường thẳng cố định đi qua <code>B</code> và song song với cạnh đáy <code>AC</code>.</p>

      <p><b>Bước 3 (Áp dụng nguyên lý Trượt Đỉnh Đẳng Tích để tính diện tích <code>△ACF</code>):</b></p>
      <ul>
        <li>Xét hai tam giác <code>△ACF</code> và <code>△ACB</code>: cả hai có chung cạnh đáy là đoạn chéo <code>AC</code>.</li>
        <li>Vì đường thẳng <code>BF</code> song song với đường thẳng chứa đáy <code>AC</code>, khoảng cách vuông góc (tức độ dài đường cao) hạ từ đỉnh <code>F</code> xuống đường thẳng <code>AC</code> luôn bằng đúng khoảng cách vuông góc hạ từ đỉnh <code>B</code> xuống đường thẳng <code>AC</code>!</li>
        <li>Hai tam giác có chung cạnh đáy và hai chiều cao tương ứng bằng nhau thì có diện tích bằng nhau: <code>S(△ACF) = S(△ACB)</code>.</li>
        <li>Mà <code>△ACB</code> là tam giác vuông tại <code>B</code> có hai cạnh góc vuông <code>AB = BC = 8 cm</code> (nửa hình vuông trái), nên diện tích là: <code>S(△ACB) = (8 × 8) ÷ 2 = 64 ÷ 2 = 32</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác <code>ACF</code> bằng chính xác <code>32 cm<sup>2</sup></code> với mọi giá trị <code>x</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cho cạnh hình vuông bên phải co nhỏ dần tới giới hạn <code>x = 0 cm</code>: khi đó đỉnh <code>F</code> trượt dọc theo tia <code>45°</code> về trùng khít đỉnh <code>B</code>, tam giác <code>△ACF</code> biến thành chính tam giác <code>△ACB</code> có diện tích <code>32 cm<sup>2</sup></code> (khớp 100% với cả hai phép thử <code>x = 4</code> và <code>x = 8</code> ở Bước 1!). Kết luận diện tích tam giác <code>ACF</code> bằng <b>32</b> cm<sup>2</sup>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Ghép hình chữ L thành tứ giác lồi <code>ACFE</code> để tính tổng diện tích theo chữ <code>x</code>):</b> Đây là lời giải đại số – diện tích chuẩn mực của kỳ thi vào Lớp 6 Hà Nội – Amsterdam khi học sinh chưa nhớ dấu hiệu hai đường thẳng song song. Với cạnh hình vuông phải là <code>x (cm)</code> bất kỳ (<code>x &gt; 0</code>), ta ghép nửa trên-phải của hình vuông trái là tam giác vuông <code>△ABC</code> với toàn bộ hình thang vuông <code>BCFE</code> (có hai đáy đứng song song <code>BC = 8 cm</code>, <code>EF = x cm</code> và chiều cao nằm ngang <code>BE = x cm</code>) để tạo thành tứ giác <code>ACFE</code>:</p>
      <div class="math-block">S(ACFE) = S(△ABC) + S(BCFE) = ${frac('8 × 8', '2')} + ${frac('(8 + x) × x', '2')} = 32 + ${frac('8 × x + x<sup>2</sup>', '2')}</div>
      <p><b>Bước 2 (Trừ đi tam giác vuông lớn <code>△AFE</code> ở góc dưới bên phải để cô lập <code>△ACF</code>):</b> Nối đoạn thẳng <code>AF</code>, tứ giác <code>ACFE</code> được chia vừa khít thành hai mảnh là tam giác cần tìm <code>△ACF</code> ở phía trên và tam giác vuông <code>△AFE</code> (vuông tại góc dưới-phải <code>E</code>, có cạnh đáy dài <code>AE = AB + BE = 8 + x</code> và cạnh đứng <code>EF = x</code>):</p>
      <ul>
        <li>Tính diện tích mảnh dưới: <span class="m-inline">S(△AFE) = ${frac('AE × EF', '2')} = ${frac('(8 + x) × x', '2')} = ${frac('8 × x + x<sup>2</sup>', '2')}</span>.</li>
        <li>Lấy diện tích tứ giác <code>ACFE</code> trừ đi mảnh dưới <code>S(△AFE)</code>: toàn bộ biểu thức <span class="m-inline">${frac('8 × x + x<sup>2</sup>', '2')}</span> xuất hiện giống hệt ở cả số bị trừ lẫn số trừ nên triệt tiêu nhau bằng <code>0</code>, chỉ còn lại đúng số <code>32</code>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy rõ chưa: diện tích hình thang vuông <code>BCFE</code> cộng thêm bao nhiêu theo <code>x</code> thì tam giác vuông bị cắt bỏ <code>△AFE</code> cũng phình ra bấy nhiêu để khử sạch ẩn <code>x</code>! Phép trừ diện tích khẳng định <code>S(△ACF) =</code> <b>32</b> cm<sup>2</sup> khớp tuyệt đối với phương pháp song song ở Cách 1.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Nhận diện dấu hiệu "Bất biến ẩn tham số" trong các đề thi AMC 8, APMOPS và Kangaroo):</b> Khi đọc một bài toán hình học mà đề bài cố tình để khuyết kích thước <code>x</code> của hình vuông bên phải nhưng vẫn hỏi một con số diện tích xác định, học sinh giỏi Toán cần nảy ngay phản xạ: <i>nếu bài toán có đáp số duy nhất thì đáp số đó phải không đổi khi ta thay đổi <code>x</code> sang những vị trí đặc biệt dễ tính nhất!</i></p>
      <p><b>Bước 2 (Kiểm tra ở 3 trạng thái đặc biệt hóa cực đẹp của <code>x</code> để tìm và khóa chặt đáp số):</b></p>
      <ul>
        <li><b>Trạng thái 1 (Cho hình vuông phải co về một điểm, <code>x = 0 cm</code>):</b> khi <code>x = 0</code>, cả ba đỉnh <code>E, F, G</code> đều chụm về trùng với đỉnh <code>B</code>. Tam giác <code>△ACF</code> trở thành ngay tam giác vuông cân <code>△ACB</code> có diện tích <code>(8 × 8) ÷ 2 = 32 cm<sup>2</sup></code>!</li>
        <li><b>Trạng thái 2 (Cho hai hình vuông bằng hệt nhau, <code>x = 8 cm</code>):</b> khi đó <code>ACFE</code> gồm 3 nửa hình vuông (<code>3 × 32 = 96 cm<sup>2</sup></code>), trừ tam giác dưới <code>(16 × 8) ÷ 2 = 64 cm<sup>2</sup></code> ra <code>96 − 64 = 32 cm<sup>2</sup></code>!</li>
        <li><b>Trạng thái 3 (Cho hình vuông phải gấp đôi hình vuông trái, <code>x = 16 cm</code>):</b> hình thang <code>BCFE</code> rộng <code>(8 + 16) × 16 ÷ 2 = 192 cm<sup>2</sup></code>, cộng <code>32</code> là <code>224 cm<sup>2</sup></code>; trừ tam giác dưới <code>(24 × 16) ÷ 2 = 192 cm<sup>2</sup></code> vẫn ra <code>224 − 192 = 32 cm<sup>2</sup></code>!</li>
      </ul>
      <div class="math-block">Tại mọi mốc thử x = 0, x = 8, x = 16 &nbsp;⇒&nbsp; S(△ACF) = ${frac('8 × 8', '2')} = 32 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong phòng thi trắc nghiệm, phép đặc biệt hóa <code>x = 0</code> tìm ra đáp số chỉ trong 5 giây; còn khi thi tự luận HSG, sau khi trình bày chứng minh chặt chẽ theo Cách 1 hoặc Cách 2, dùng <code>x = 0</code> và <code>x = 8</code> kiểm chứng chéo giúp đảm bảo chắc chắn 100% đáp số <b>32</b> cm<sup>2</sup> không thể có sai sót số học!</p>
    `
  });

  upgradeDetailedV26('106-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>22 cm<sup>2</sup></b>. Gọi diện tích miền hai tấm bìa chồng lên nhau là <code>S<sub>chung</sub></code>, ta có <code>S<sub>1</sub> + S<sub>chung</sub> = 60</code> và <code>S<sub>2</sub> + S<sub>chung</sub> = 38</code>; trừ từng vế thì <code>S<sub>chung</sub></code> tự triệt tiêu, còn lại <code>S<sub>1</sub> − S<sub>2</sub> = 60 − 38 = 22 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Gọi diện tích miền chồng lấn là <code>S<sub>chung</sub></code>: <code>S<sub>1</sub> − S<sub>2</sub> = (60 − S<sub>chung</sub>) − (38 − S<sub>chung</sub>) = 60 − 38 =</code> <b>22 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Thử lại với diện tích chồng lấn bất kỳ như <code>15 cm<sup>2</sup></code>: khi đó <code>S<sub>1</sub> = 45 cm<sup>2</sup></code> và <code>S<sub>2</sub> = 23 cm<sup>2</sup></code>; hiệu <code>45 − 23 = 22 cm<sup>2</sup></code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử đặt hai tấm bìa ở 2 vị trí cực đoan để tự thấy hiệu diện tích không hề thay đổi):</b> Đề bài không hề cho biết hai tấm bìa chồng lên nhau nhiều hay ít (<code>5 cm<sup>2</sup></code> hay <code>20 cm<sup>2</sup></code>), mà vẫn hỏi hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub></span>! Ta thử ngay 2 cách đặt đơn giản nhất trên mặt bàn:</p>
      <ul>
        <li><b>Cách đặt 1 (Hai tấm bìa tách rời hẳn nhau, phần chồng bằng <code>0 cm<sup>2</sup></code>):</b> cả tấm chữ nhật không bị che nên <span class="m-inline">S<sub>1</sub> = 60 cm<sup>2</sup></span>; cả tấm tam giác nằm ngoài nên <span class="m-inline">S<sub>2</sub> = 38 cm<sup>2</sup></span> ⇒ Hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = 60 − 38 = 22 cm<sup>2</sup></span>.</li>
        <li><b>Cách đặt 2 (Đặt tấm tam giác nhỏ nằm lọt hẳn bên trong tấm chữ nhật, phần chồng bằng <code>38 cm<sup>2</sup></code>):</b> phần chữ nhật không bị che còn <span class="m-inline">S<sub>1</sub> = 60 − 38 = 22 cm<sup>2</sup></span>; phần tam giác thò ra ngoài là <span class="m-inline">S<sub>2</sub> = 0 cm<sup>2</sup></span> ⇒ Hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = 22 − 0 = 22 cm<sup>2</sup></span>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ở cả hai vị trí cực đoan, hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub></span> đều bằng đúng <code>22 cm<sup>2</sup></code>.</p>

      <p><b>Bước 2 (Đặt tên cho miền chồng lấn ở giữa và biểu diễn diện tích từng tấm bìa gốc):</b> Bây giờ xét hai tấm bìa đặt chồng lấn lên nhau ở một vị trí bất kỳ. Gọi <span class="m-inline">S<sub>chung</sub></span> (<code>cm<sup>2</sup></code>) là diện tích của mảnh bị cả hai tấm bìa cùng đè lên (với <span class="m-inline">0 ≤ S<sub>chung</sub> ≤ 38</span>):</p>
      <ul>
        <li><b>Nhìn riêng tấm bìa hình chữ nhật (<code>60 cm<sup>2</sup></code>):</b> nó được chia khít thành hai phần không chồng nhau là phần không bị che <span class="m-inline">S<sub>1</sub></span> và phần bị che <span class="m-inline">S<sub>chung</sub></span>, nên ta có đẳng thức thứ nhất: <span class="m-inline">S<sub>1</sub> + S<sub>chung</sub> = 60</span>.</li>
        <li><b>Nhìn riêng tấm bìa hình tam giác (<code>38 cm<sup>2</sup></code>):</b> nó cũng được chia khít thành hai phần là phần nằm ngoài chữ nhật <span class="m-inline">S<sub>2</sub></span> và phần đè lên chữ nhật <span class="m-inline">S<sub>chung</sub></span>, nên ta có đẳng thức thứ hai: <span class="m-inline">S<sub>2</sub> + S<sub>chung</sub> = 38</span>.</li>
      </ul>
      <div class="math-block">S<sub>1</sub> = 60 − S<sub>chung</sub> &nbsp;và&nbsp; S<sub>2</sub> = 38 − S<sub>chung</sub></div>
      <p>✅ <b>Chốt Bước 2:</b> Cả <span class="m-inline">S<sub>1</sub></span> và <span class="m-inline">S<sub>2</sub></span> đều bằng diện tích tấm bìa gốc tương ứng trừ đi cùng một lượng <span class="m-inline">S<sub>chung</sub></span>.</p>

      <p><b>Bước 3 (Thực hiện phép trừ hai hiệu theo quy tắc "cùng bớt một số thì hiệu không đổi" của Lớp 6):</b> Ở bậc Tiểu học và Lớp 6, ta có tính chất nền tảng của phép trừ: <i>nếu cùng giảm cả số bị trừ và số trừ đi một lượng như nhau là <span class="m-inline">S<sub>chung</sub></span> thì hiệu của chúng giữ nguyên không đổi!</i> Trình bày tường minh từng bước bỏ ngoặc:</p>
      <ul>
        <li>Thay biểu thức của <span class="m-inline">S<sub>1</sub></span> và <span class="m-inline">S<sub>2</sub></span> vào hiệu cần tính: <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = (60 − S<sub>chung</sub>) − (38 − S<sub>chung</sub>)</span>.</li>
        <li>Áp dụng quy tắc trừ đi một hiệu (trừ <code>38</code> rồi cộng trả lại <span class="m-inline">S<sub>chung</sub></span>): <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = 60 − S<sub>chung</sub> − 38 + S<sub>chung</sub></span>.</li>
        <li>Hai hạng tử <span class="m-inline">−S<sub>chung</sub></span> và <span class="m-inline">+S<sub>chung</sub></span> tự khử nhau bằng <code>0</code>, chỉ còn phép trừ hai số đã biết: <span class="m-inline">S<sub>1</sub> − S<sub>2</sub> = 60 − 38 = 22</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Hiệu diện tích <span class="m-inline">S<sub>1</sub> − S<sub>2</sub></span> luôn bất biến và bằng <code>22 cm<sup>2</sup></code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử kiểm tra với hai mức chồng lấn bất kỳ khác nhau: nếu chồng lên nhau <code>10 cm<sup>2</sup></code> thì <span class="m-inline">S<sub>1</sub> = 60 − 10 = 50 cm<sup>2</sup></span>, <span class="m-inline">S<sub>2</sub> = 38 − 10 = 28 cm<sup>2</sup></span>, hiệu là <code>50 − 28 = 22 cm<sup>2</sup></code> ✓; nếu chồng lên nhau <code>25.5 cm<sup>2</sup></code> thì <span class="m-inline">S<sub>1</sub> = 34.5 cm<sup>2</sup></span>, <span class="m-inline">S<sub>2</sub> = 12.5 cm<sup>2</sup></span>, hiệu là <code>34.5 − 12.5 = 22 cm<sup>2</sup></code> ✓. Vậy hiệu <span class="m-inline">S<sub>1</sub> − S<sub>2</sub></span> bằng <b>22</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thí nghiệm tư duy "Kéo trượt tách bìa" theo phong cách Vòng tròn Toán học Nga):</b> Thay vì viết biểu thức đại số, hãy tưởng tượng hai tấm bìa đang nằm chồng một phần lên nhau trên mặt bàn, và ta dùng tay kéo tấm bìa tam giác trượt chầm chậm ra xa khỏi tấm bìa hình chữ nhật theo từng nấc nhỏ:</p>
      <ul>
        <li>Giả sử sau một nhịp kéo nhỏ, diện tích vùng chồng lấn ở giữa vừa giảm bớt đi một mảnh nhỏ có diện tích là <code>d</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Mảnh <code>d</code> vừa thoát khỏi cảnh chồng đè ấy đồng thời làm phần lộ ra của hình chữ nhật tăng thêm đúng <code>+d</code> (thành <span class="m-inline">S<sub>1</sub> + d</span>), và cũng làm phần nằm ngoài của hình tam giác tăng thêm đúng <code>+d</code> (thành <span class="m-inline">S<sub>2</sub> + d</span>)!</li>
      </ul>
      <p><b>Bước 2 (Chứng minh hiệu số là đại lượng Bất biến trong suốt quá trình kéo trượt):</b> Ta kiểm tra hiệu diện tích ngay sau nhịp kéo trượt đó:</p>
      <div class="math-block">Hiệu mới = (S<sub>1</sub> + d) − (S<sub>2</sub> + d) = S<sub>1</sub> − S<sub>2</sub> (bất biến tuyệt đối ở mọi vị trí!)</div>
      <p>Vì hiệu số không hề nhúc nhích dù ta kéo tấm bìa đi đâu, ta cứ kéo tiếp cho tới khi hai tấm bìa <b>vừa tách rời hẳn nhau ra</b> trên mặt bàn! Ngay lúc tách rời hoàn toàn ấy, toàn bộ hình chữ nhật lộ ra (<span class="m-inline">S<sub>1</sub> = 60 cm<sup>2</sup></span>) và toàn bộ tam giác nằm ngoài (<span class="m-inline">S<sub>2</sub> = 38 cm<sup>2</sup></span>).</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính hiệu tại trạng thái tách rời hoàn toàn được <code>60 − 38 = 22 cm<sup>2</sup></code>. Ngược lại, nếu đẩy lồng hẳn tam giác vào trong lòng hình chữ nhật thì <span class="m-inline">S<sub>1</sub> = 22 cm<sup>2</sup>, S<sub>2</sub> = 0 cm<sup>2</sup></span> cũng cho hiệu <code>22 − 0 =</code> <b>22</b> cm<sup>2</sup> — kiểm chứng cả hai chiều kéo ra và đẩy vào đều khớp 100%!</p>
    `
  });

  upgradeDetailedV26('106-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>90 cm<sup>2</sup></b>. Cả ba đỉnh <code>P, Q, R</code> đều nằm trên cạnh <code>CD</code> song song với đáy <code>AB</code> nên cả 3 tam giác có chung chiều cao <code>BC = 10 cm</code>; đặt thừa số chung được <code>(AM + MN + NB) × 10 ÷ 2 = 18 × 5 = 90 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Cả 3 tam giác có chiều cao <code>h = BC = 10 cm</code> và tổng 3 đáy nối tiếp <code>AM + MN + NB = AB = 18 cm</code>. Tổng diện tích là <code>(18 × 10) ÷ 2 =</code> <b>90 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Thử lại với cách chia đáy cụ thể <code>4 cm, 6 cm, 8 cm</code> (tổng <code>18 cm</code>): diện tích 3 tam giác là <code>20 + 30 + 40 = 90 cm<sup>2</sup></code> (đúng một nửa của <code>180 cm<sup>2</sup></code>).`,
    solutionHtml: `
      <p><b>Bước 1 (Xác định chiều cao bằng nhau của cả 3 tam giác tô màu dựa vào hai cạnh đối hình chữ nhật):</b> Đề bài không cho độ dài riêng của từng đoạn đáy <code>AM</code>, <code>MN</code>, <code>NB</code> và cũng cho phép chấm 3 điểm <code>P, Q, R</code> ở bất kỳ đâu trên cạnh trên <code>CD</code>! Để giải từ gốc, ta xét chiều cao của từng tam giác <code>△PAM</code>, <code>△QMN</code> và <code>△RNB</code>:</p>
      <ul>
        <li>Trong hình chữ nhật <code>ABCD</code>, cạnh trên <code>CD</code> song song với cạnh đáy <code>AB</code>, và khoảng cách vuông góc giữa hai đường thẳng song song này ở mọi chỗ đều bằng chiều rộng <code>BC = AD = 10 cm</code>.</li>
        <li>Từ đỉnh <code>P</code> (thuộc <code>CD</code>) hạ đường vuông góc xuống đường thẳng chứa đáy <code>AM</code> (chính là đường thẳng <code>AB</code>): độ dài đường cao đó bằng đúng <code>10 cm</code>.</li>
        <li>Hoàn toàn tương tự, đường cao hạ từ đỉnh <code>Q</code> xuống đường thẳng chứa đáy <code>MN</code> và đường cao hạ từ đỉnh <code>R</code> xuống đường thẳng chứa đáy <code>NB</code> cũng đều bằng đúng <code>10 cm</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Dù <code>P, Q, R</code> đứng ở vị trí nào trên cạnh <code>CD</code>, cả 3 tam giác tô màu luôn có chung độ dài chiều cao <code>h = 10 cm</code>.</p>

      <p><b>Bước 2 (Viết diện tích từng tam giác và đặt thừa số chung theo tính chất phân phối Lớp 6):</b> Áp dụng công thức diện tích tam giác <code>S = (Đáy × Chiều cao) ÷ 2</code> cho từng mảnh tô màu rồi cộng lại:</p>
      <ul>
        <li>Diện tích tam giác thứ nhất: <span class="m-inline">S(△PAM) = ${frac('AM × 10', '2')} = AM × 5</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Diện tích tam giác thứ hai: <span class="m-inline">S(△QMN) = ${frac('MN × 10', '2')} = MN × 5</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Diện tích tam giác thứ ba: <span class="m-inline">S(△RNB) = ${frac('NB × 10', '2')} = NB × 5</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>Đặt thừa số chung <code>5</code> (tức <span class="m-inline">${frac('10', '2')}</span>) ra ngoài ngoặc:</p>
      <div class="math-block">S<sub>tổng</sub> = AM × 5 + MN × 5 + NB × 5 = (AM + MN + NB) × 5</div>
      <p>✅ <b>Chốt Bước 2:</b> Tổng diện tích của 3 tam giác chỉ phụ thuộc vào <b>tổng độ dài</b> của 3 đoạn đáy chứ không phụ thuộc từng đoạn riêng lẻ!</p>

      <p><b>Bước 3 (Thay tổng độ dài ba đoạn đáy nối tiếp trên cạnh <code>AB</code> và tính kết quả):</b></p>
      <ul>
        <li>Theo đề bài, cạnh đáy <code>AB = 18 cm</code> được chia thành 3 đoạn thẳng nối tiếp không chồng lấn lên nhau là <code>AM</code>, <code>MN</code> và <code>NB</code>.</li>
        <li>Do đó cộng nối tiếp ba đoạn thẳng nhỏ ta thu được trọn vẹn đoạn thẳng lớn <code>AB</code>: <code>AM + MN + NB = AB = 18</code> (cm).</li>
        <li>Thay <code>AM + MN + NB = 18</code> vào công thức ở Bước 2: <span class="m-inline">S<sub>tổng</sub> = 18 × 5 = 90</span> (<code>cm<sup>2</sup></code>) — luôn bằng đúng một nửa diện tích hình chữ nhật <code>ABCD</code> (<code>18 × 10 = 180 cm<sup>2</sup></code>)!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng diện tích của cả 3 tam giác tô màu luôn bằng <code>90 cm<sup>2</sup></code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng hai cách chia đáy hoàn toàn khác nhau: (1) Chia đều <code>AM = MN = NB = 6 cm</code> thì mỗi tam giác rộng <code>(6 × 10) ÷ 2 = 30 cm<sup>2</sup></code>, tổng <code>30 × 3 = 90 cm<sup>2</sup></code> ✓; (2) Chia lệch <code>AM = 2 cm, MN = 5 cm, NB = 11 cm</code> (tổng <code>18 cm</code>) thì diện tích 3 tam giác là <code>10 + 25 + 55 = 90 cm<sup>2</sup></code> ✓. Kể cả khi kéo thành <code>100</code> răng cưa nối tiếp trên đáy <code>AB</code>, tổng diện tích vẫn luôn bằng <b>90</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kéo trượt Đẳng tích cả 3 đỉnh <code>P, Q, R</code> chụm về cùng một góc <code>C</code> của hình chữ nhật):</b> Trong hình học đẳng tích Lớp 6, khi giữ cố định cạnh đáy của một tam giác và trượt đỉnh đối diện chạy dọc theo một đường thẳng song song với đáy thì diện tích tam giác được bảo toàn không đổi. Vì đường thẳng <code>CD</code> song song với đường thẳng <code>AB</code>, ta thực hiện 3 phép trượt đỉnh dọc theo thanh ray <code>CD</code> về chụm tại cùng một đỉnh góc <code>C</code>:</p>
      <ul>
        <li>Trượt đỉnh <code>P</code> dọc theo <code>CD</code> về <code>C</code>: ta có <code>S(△PAM) = S(△CAM)</code>.</li>
        <li>Trượt đỉnh <code>Q</code> dọc theo <code>CD</code> về <code>C</code>: ta có <code>S(△QMN) = S(△CMN)</code>.</li>
        <li>Trượt đỉnh <code>R</code> dọc theo <code>CD</code> về <code>C</code>: ta có <code>S(△RNB) = S(△CNB)</code>.</li>
      </ul>
      <p><b>Bước 2 (Ghép khít 3 tam giác chung đỉnh <code>C</code> thành đúng một nửa hình chữ nhật <code>ABCD</code>):</b> Vì trên cạnh đáy <code>AB</code>, bốn điểm <code>A, M, N, B</code> nằm thẳng hàng nối tiếp không chồng lấn theo đúng thứ tự từ trái sang phải, nên hai tia nối từ đỉnh <code>C</code> là tia <code>CM</code> và tia <code>CN</code> chia tam giác lớn <code>△CAB</code> thành đúng 3 mảnh quạt <code>△CAM</code>, <code>△CMN</code>, <code>△CNB</code> ghép sát khít cạnh nhau:</p>
      <div class="math-block">S<sub>tổng</sub> = S(△CAM) + S(△CMN) + S(△CNB) = S(△CAB) = ${frac('1', '2')} × S(ABCD) = ${frac('18 × 10', '2')} = 90 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đường chéo <code>CA</code> chia hình chữ nhật <code>ABCD</code> (diện tích <code>18 × 10 = 180 cm<sup>2</sup></code>) thành hai tam giác vuông bằng hệt nhau là <code>△CDA</code> và <code>△CAB</code>, mỗi nửa rộng <code>180 ÷ 2 = 90 cm<sup>2</sup></code>. Phép trượt đỉnh trực quan hóa ngay lập tức kết quả <b>90</b> cm<sup>2</sup> mà không cần một phép nhân phân phối nào!</p>
    `
  });

  upgradeDetailedV26('106-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>48 cm<sup>2</sup></b>. So với nửa hình chữ nhật <code>60 cm<sup>2</sup></code>, ta có <code>AM/AB = 2/5</code> (nên <code>MB/AB = 3/5</code>) và <code>CN/CB = 1/2</code> (nên <code>BN/BC = 1/2</code>); góc thứ ba rộng <code>(3/20) × 120 = 18 cm<sup>2</sup></code>, phần giữa còn <code>120 − 72 = 48 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Từ <code>MB/AB = 3/5</code> và <code>BN/BC = 1/2</code>, diện tích góc vuông thứ ba là <code>S(△MBN) = (1/2) × (3/5) × (1/2) × 120 = 18 cm<sup>2</sup></code>. Suy ra <code>S(△DMN) = 120 − 24 − 30 − 18 =</code> <b>48 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Thử với hình chữ nhật mẫu <code>10 × 12 cm</code>: suy ra <code>AM = 4 cm, MB = 6 cm</code> và <code>CN = BN = 6 cm</code>, cho <code>S(△MBN) = 18 cm<sup>2</sup></code> và <code>S(△DMN) = 48 cm<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Kẻ đường chéo <code>DB</code> để tìm tỉ số các đoạn thẳng <code>MB / AB</code> và <code>BN / BC</code>):</b> Cái khó của bài toán nâng cao này là đề chỉ cho tổng diện tích hình chữ nhật <code>S(ABCD) = AB × BC = 120 cm<sup>2</sup></code> mà không cho riêng chiều dài <code>AB</code> hay chiều rộng <code>BC</code>! Chìa khóa của phương pháp tỉ số diện tích Hà Nội – Amsterdam là nối đường chéo <code>DB</code> chia hình chữ nhật thành hai nửa bằng nhau <code>S(△DAB) = S(△DCB) = 120 ÷ 2 = 60 cm<sup>2</sup></code>:</p>
      <ul>
        <li><b>Xét trên cạnh <code>AB</code>:</b> hai tam giác <code>△DAM</code> (diện tích <code>24 cm<sup>2</sup></code>) và <code>△DAB</code> (diện tích <code>60 cm<sup>2</sup></code>) có chung chiều cao <code>AD</code> hạ từ đỉnh <code>D</code> xuống đường đáy <code>AB</code>, nên tỉ số hai đáy bằng đúng tỉ số hai diện tích: <span class="m-inline">${frac('AM', 'AB')} = ${frac('24', '60')} = ${frac('2', '5')}</span> (rút gọn cả tử và mẫu cho <code>12</code>). Vì <code>AM + MB = AB</code> nên đoạn còn lại chiếm <span class="m-inline">${frac('MB', 'AB')} = 1 − ${frac('2', '5')} = ${frac('3', '5')}</span>.</li>
        <li><b>Xét trên cạnh <code>BC</code>:</b> hai tam giác <code>△DCN</code> (diện tích <code>30 cm<sup>2</sup></code>) và <code>△DCB</code> (diện tích <code>60 cm<sup>2</sup></code>) có chung chiều cao <code>DC</code> hạ từ đỉnh <code>D</code> xuống đường đáy <code>BC</code>, nên <span class="m-inline">${frac('CN', 'CB')} = ${frac('30', '60')} = ${frac('1', '2')}</span>. Suy ra đoạn còn lại chiếm <span class="m-inline">${frac('BN', 'BC')} = 1 − ${frac('1', '2')} = ${frac('1', '2')}</span> (<code>N</code> chính là trung điểm của cạnh <code>BC</code>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đoạn <code>MB</code> bằng <span class="m-inline">${frac('3', '5')}</span> cạnh <code>AB</code>, và đoạn <code>BN</code> bằng <span class="m-inline">${frac('1', '2')}</span> cạnh <code>BC</code>.</p>

      <p><b>Bước 2 (Biểu diễn diện tích tam giác vuông ở góc thứ ba <code>△MBN</code> qua diện tích hình chữ nhật):</b> Xung quanh tam giác trung tâm <code>△DMN</code> có đúng 3 tam giác vuông nằm ở 3 góc hình chữ nhật là <code>△ADM</code> (đã biết <code>24 cm<sup>2</sup></code>), <code>△DCN</code> (đã biết <code>30 cm<sup>2</sup></code>) và góc vuông thứ ba <code>△MBN</code> (vuông tại <code>B</code>). Ta thay <span class="m-inline">MB = ${frac('3', '5')} × AB</span> và <span class="m-inline">BN = ${frac('1', '2')} × BC</span> vào công thức diện tích tam giác vuông <code>△MBN</code>:</p>
      <div class="math-block">S(△MBN) = ${frac('1', '2')} × MB × BN = ${frac('1', '2')} × (${frac('3', '5')} × AB) × (${frac('1', '2')} × BC) = ${frac('1 × 3 × 1', '2 × 5 × 2')} × (AB × BC) = ${frac('3', '20')} × S(ABCD)</div>
      <p>✅ <b>Chốt Bước 2:</b> Dù chiều dài và chiều rộng riêng lẻ là bao nhiêu, tam giác góc thứ ba <code>△MBN</code> luôn chiếm chính xác <span class="m-inline">${frac('3', '20')}</span> diện tích hình chữ nhật <code>ABCD</code>!</p>

      <p><b>Bước 3 (Tính số đo diện tích góc thứ ba và trừ khỏi hình chữ nhật để ra <code>S(△DMN)</code>):</b></p>
      <ul>
        <li>Thay <code>S(ABCD) = 120 cm<sup>2</sup></code> vào công thức Bước 2: <span class="m-inline">S(△MBN) = ${frac('3', '20')} × 120 = 3 × (120 ÷ 20) = 3 × 6 = 18</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Tính tổng diện tích cả 3 tam giác vuông bao quanh ở 3 góc: <code>24 + 30 + 18 = 54 + 18 = 72</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Lấy tổng diện tích hình chữ nhật trừ đi 3 tam giác góc để tìm tam giác ở giữa: <code>S(△DMN) = 120 − 72 = 48</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác trung tâm <code>△DMN</code> bằng <code>48 cm<sup>2</sup></code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử kiểm chứng trên hai hình chữ nhật hoàn toàn khác hình dạng nhưng cùng diện tích <code>120 cm<sup>2</sup></code>: (1) Nếu <code>AB = 10 cm, BC = 12 cm</code> thì <code>AM = 4 cm (MB = 6 cm)</code> và <code>CN = 6 cm (BN = 6 cm)</code>, cho <code>S(△MBN) = (6 × 6) ÷ 2 = 18 cm<sup>2</sup></code> và <code>S(△DMN) = 48 cm<sup>2</sup></code> ✓; (2) Nếu <code>AB = 20 cm, BC = 6 cm</code> thì <code>AM = 8 cm (MB = 12 cm)</code> và <code>CN = 3 cm (BN = 3 cm)</code>, cho <code>S(△MBN) = (12 × 3) ÷ 2 = 18 cm<sup>2</sup></code> và <code>S(△DMN) = 48 cm<sup>2</sup></code> ✓! Kết luận diện tích tam giác <code>△DMN</code> luôn bằng <b>48</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh quyền "Chọn kích thước đẹp" nhờ phép Co – Giãn bảo toàn diện tích):</b> Hãy quan sát cấu trúc của hình vẽ: cả hình chữ nhật <code>ABCD</code> lẫn cả 3 tam giác vuông ở 3 góc (<code>△ADM</code>, <code>△DCN</code>, <code>△MBN</code>) đều có một cạnh nằm ngang và một cạnh thẳng đứng! Nếu ta kéo giãn mọi đoạn nằm ngang gấp <code>k</code> lần đồng thời ép ngắn mọi đoạn thẳng đứng đi <code>k</code> lần, thì mọi tích <code>(Đoạn ngang × Đoạn đứng)</code> đều không đổi (vì <code>k ÷ k = 1</code>), tức diện tích hình chữ nhật và cả 3 góc đều bảo toàn nguyên vẹn! Do đó ta được quyền chọn một cặp chiều dài – chiều rộng đẹp nhất có tích bằng <code>120 cm<sup>2</sup></code> để tính toán.</p>
      <p><b>Bước 2 (Chọn hình chữ nhật mẫu <code>AB = 10 cm</code>, <code>AD = BC = 12 cm</code> và giải số học trực tiếp):</b></p>
      <ul>
        <li>Kiểm tra diện tích hình chữ nhật mẫu: <code>AB × BC = 10 × 12 = 120 cm<sup>2</sup></code> (đúng giả thiết!).</li>
        <li>Từ <code>S(△ADM) = (AD × AM) ÷ 2 = 24</code>, thay <code>AD = 12</code> được <code>6 × AM = 24</code> ⇒ <code>AM = 24 ÷ 6 = 4 cm</code>. Suy ra đoạn còn lại trên cạnh <code>AB</code> là <code>MB = 10 − 4 = 6 cm</code>.</li>
        <li>Từ <code>S(△DCN) = (DC × CN) ÷ 2 = 30</code>, thay <code>DC = AB = 10</code> được <code>5 × CN = 30</code> ⇒ <code>CN = 30 ÷ 5 = 6 cm</code>. Suy ra đoạn còn lại trên cạnh <code>BC</code> là <code>BN = 12 − 6 = 6 cm</code>.</li>
      </ul>
      <div class="math-block">S(△MBN) = ${frac('MB × BN', '2')} = ${frac('6 × 6', '2')} = 18 (cm<sup>2</sup>)<br/>⇒ S(△DMN) = 120 − (24 + 30 + 18) = 120 − 72 = 48 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử đổi sang một hình chữ nhật mẫu khác là <code>AB = 15 cm, BC = 8 cm</code> (<code>15 × 8 = 120</code>): khi đó <code>AM = 48 ÷ 8 = 6 cm</code> (<code>MB = 9 cm</code>) và <code>CN = 60 ÷ 15 = 4 cm</code> (<code>BN = 4 cm</code>), diện tích góc <code>△MBN</code> vẫn là <code>(9 × 4) ÷ 2 = 18 cm<sup>2</sup></code> và <code>S(△DMN) =</code> <b>48</b> cm<sup>2</sup> — khớp tuyệt đối 100% với Cách 1!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 07 (ID 107): CẤU TẠO SỐ THẬP PHÂN & GIẢI MÃ CHỮ SỐ (107-1 .. 107-4)
     ========================================================================= */

  upgradeDetailedV26('107-1', {
    finalAnswerHtml: `Đáp số chính thức: chữ số <b>8</b>. Gọi số có 3 chữ số của Ava là <code>N</code> và chữ số Brandon viết thêm là <code>d</code>, số mới <code>10N + d</code> tăng thêm <code>(10N + d) − N = 9N + d = 2024</code>; chia <code>2024</code> cho <code>9</code> được thương <code>N = 224</code> và dư <code>d = 8</code>.`,
    answerCalcHtml: `Lập phương trình độ tăng: <code>(10N + d) − N = 2024</code> hay <code>9N + d = 2024</code>. Thực hiện phép chia <code>2024 = 9 × 224 + 8</code>, suy ra <code>N = 224</code> và chữ số viết thêm là <b>8</b>.`,
    answerVerifyHtml: `Thử lại trực tiếp vào đề gốc: số có 3 chữ số của Ava là <code>224</code>; viết thêm chữ số <code>8</code> vào bên phải được <code>2248</code>; tính hiệu <code>2248 − 224 = 2024</code> đơn vị, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn thao tác "viết thêm một chữ số vào bên phải" bằng cấu tạo số thập phân Lớp 6):</b> Gọi số tự nhiên có 3 chữ số ban đầu mà Ava viết lên bảng trắng là <code>N</code> (với điều kiện <code>100 ≤ N ≤ 999</code>), và gọi chữ số thứ tư mà Brandon viết thêm vào ngay bên phải số đó là <code>d</code> (vì <code>d</code> là một chữ số nên <code>d ∈ {0, 1, 2, ..., 9}</code>):</p>
      <ul>
        <li>Khi viết thêm một chữ số vào tận cùng bên phải của số <code>N</code>, mọi chữ số cũ của <code>N</code> đều được đẩy dịch sang trái 1 hàng (hàng đơn vị lên hàng chục, hàng chục lên hàng trăm, hàng trăm lên hàng nghìn), nên phần <code>N</code> tăng giá trị gấp <code>10</code> lần thành <code>10 × N</code>.</li>
        <li>Cộng thêm chữ số hàng đơn vị mới là <code>d</code>, con số có 4 chữ số mới xuất hiện trên bảng có giá trị chính xác là: <code>10 × N + d</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số cũ trên bảng là <code>N</code> và số mới sau khi Brandon viết thêm chữ số <code>d</code> là <code>10 × N + d</code>.</p>

      <p><b>Bước 2 (Thiết lập phương trình từ câu nói "vừa tăng thêm đúng 2024 đơn vị"):</b> Số mới lớn hơn số ban đầu đúng <code>2024</code> đơn vị, nghĩa là lấy giá trị số mới trừ đi giá trị số cũ phải bằng <code>2024</code>. Áp dụng tính chất phân phối để rút gọn <code>10 × N − 1 × N = (10 − 1) × N = 9 × N</code>:</p>
      <div class="math-block">(10 × N + d) − N = 2024<br/>⇔ 9 × N + d = 2024</div>
      <p>✅ <b>Chốt Bước 2:</b> Mối liên hệ giữa số ban đầu <code>N</code> và chữ số viết thêm <code>d</code> là đẳng thức <code>9 × N + d = 2024</code>.</p>

      <p><b>Bước 3 (Đặt phép chia <code>2024</code> cho <code>9</code> và biện luận kín kẽ cả trường hợp biên <code>d = 9</code>):</b></p>
      <ul>
        <li>Thực hiện phép chia <code>2024 ÷ 9</code> từng hàng từ trái sang phải: lấy <code>20 ÷ 9 = 2</code> (dư <code>2</code>); hạ chữ số <code>2</code> thành <code>22 ÷ 9 = 2</code> (dư <code>4</code>); hạ chữ số <code>4</code> thành <code>44 ÷ 9 = 4</code> (dư <code>8</code>, vì <code>9 × 4 = 36</code> và <code>44 − 36 = 8</code>). Vậy ta có: <code>2024 = 9 × 224 + 8</code>.</li>
        <li><b>Trường hợp 1 (khi <code>0 ≤ d ≤ 8</code>):</b> vì <code>d</code> nhỏ hơn số chia <code>9</code>, nên <code>d</code> đóng vai trò là số dư duy nhất và <code>N</code> là thương duy nhất khi chia <code>2024</code> cho <code>9</code>! Đối chiếu với <code>2024 = 9 × 224 + 8</code>, ta tìm được ngay <code>N = 224</code> (đúng là số có 3 chữ số vì <code>100 ≤ 224 ≤ 999</code>) và <b><code>d = 8</code></b>.</li>
        <li><b>Trường hợp 2 (kiểm tra riêng chữ số biên <code>d = 9</code> để không hở lý luận):</b> nhiều bạn quên rằng chữ số <code>d</code> vẫn có thể bằng <code>9</code> (lúc đó <code>d</code> không còn nhỏ hơn số chia <code>9</code> nữa!). Nhưng nếu <code>d = 9</code> thì <code>9 × N = 2024 − 9 = 2015</code>; tổng các chữ số của <code>2015</code> là <code>2 + 0 + 1 + 5 = 8</code> không chia hết cho <code>9</code> nên <code>2015 ÷ 9</code> không ra số tự nhiên ⇒ Trường hợp <code>d = 9</code> bị loại hoàn toàn!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Nghiệm duy nhất của bài toán là số ban đầu <code>N = 224</code> và chữ số viết thêm <code>d = 8</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ban đầu Ava viết số có 3 chữ số là <code>224</code> lên bảng. Brandon viết thêm chữ số <code>8</code> vào ngay bên phải tạo thành số có 4 chữ số là <code>2248</code>. Đặt phép trừ cột dọc kiểm tra độ tăng: <code>2248 − 224 = 2024</code> (hàng đơn vị <code>8 − 4 = 4</code>, hàng chục <code>4 − 2 = 2</code>, hàng trăm <code>2 − 2 = 0</code>, hàng nghìn hạ <code>2</code>, khớp 100%!). Vậy Brandon đã viết thêm chữ số <b>8</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Dùng dấu hiệu đồng dư chia cho <code>9</code> theo tổng các chữ số để tìm thẳng <code>d</code> trong 5 giây):</b> Ở chương trình Số học Lớp 6, ta có tính chất cực mạnh: <i>mọi số tự nhiên và tổng các chữ số của nó khi chia cho <code>9</code> luôn cho cùng một số dư</i>. Từ đẳng thức độ tăng <code>(10 × N + d) − N = 9 × N + d = 2024</code>, ta xét số dư của hai vế khi chia cho <code>9</code>:</p>
      <ul>
        <li>Ở vế trái: hạng tử <code>9 × N</code> đã chia hết hoàn toàn cho <code>9</code> (dư <code>0</code>), nên số dư của cả vế trái <code>9 × N + d</code> khi chia cho <code>9</code> bằng đúng số dư của chữ số <code>d</code> khi chia cho <code>9</code>.</li>
        <li>Ở vế phải: tổng các chữ số của số <code>2024</code> là <code>2 + 0 + 2 + 4 = 8</code>, nên số <code>2024</code> khi chia cho <code>9</code> có số dư bằng <code>8</code>.</li>
      </ul>
      <div class="math-block">9 × N + d = 2024 &nbsp;⇒&nbsp; Chữ số d khi chia cho 9 phải có số dư bằng 8</div>
      <p><b>Bước 2 (Xác định chữ số <code>d</code> duy nhất từ tập <code>{0, 1, ..., 9}</code>):</b> Trong tất cả <code>10</code> chữ số tự nhiên từ <code>0</code> đến <code>9</code>, các chữ số từ <code>0</code> đến <code>8</code> khi chia cho <code>9</code> đều cho số dư là chính nó, riêng chữ số <code>9</code> khi chia cho <code>9</code> cho số dư là <code>0</code>. Vì vậy trong <code>10</code> chữ số đó chỉ có duy nhất một chữ số chia cho <code>9</code> dư <code>8</code> là <b><code>d = 8</code></b>!</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay ngược <code>d = 8</code> vào đẳng thức để kiểm tra điều kiện số <code>N</code> của Ava phải có đúng 3 chữ số: <code>N = (2024 − 8) ÷ 9 = 2016 ÷ 9 = 224</code> (thỏa mãn <code>100 ≤ 224 ≤ 999</code> và <code>2248 − 224 = 2024</code>). Phương pháp tổng chữ số chia <code>9</code> kiểm chứng chéo khớp tuyệt đối chữ số <b>8</b>!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tách từng chữ số hàng trăm, chục, đơn vị để khôi phục phép trừ từ trái sang phải):</b> Gọi số có 3 chữ số của Ava là <span class="m-inline"><span class="m-bar">abc</span> = 100 × a + 10 × b + c</span> (với <code>1 ≤ a ≤ 9</code> và <code>0 ≤ b, c ≤ 9</code>). Khi Brandon ghép thêm chữ số <code>d</code> (<code>0 ≤ d ≤ 9</code>) vào bên phải, số mới là <span class="m-inline"><span class="m-bar">abcd</span> = 1000 × a + 100 × b + 10 × c + d</span>. Lấy số mới trừ số cũ theo từng chữ số cùng tên:</p>
      <div class="math-block">(1000a + 100b + 10c + d) − (100a + 10b + c) = 2024<br/>⇔ 900 × a + 90 × b + 9 × c + d = 2024</div>
      <p><b>Bước 2 (Chặn độ lớn để bóc tách tuần tự từng chữ số <code>a</code>, <code>b</code>, <code>c</code> rồi tới <code>d</code>):</b> Chú ý rằng giá trị lớn nhất có thể của phần đuôi khi thay tất cả các chữ số bằng <code>9</code> là <code>90 × 9 + 9 × 9 + 9 = 810 + 81 + 9 = 900</code>:</p>
      <ul>
        <li><b>Tìm <code>a</code>:</b> vì phần sau <code>90b + 9c + d</code> nằm giữa <code>0</code> và <code>900</code>, nên <code>900 × a</code> nằm từ <code>2024 − 900 = 1124</code> đến <code>2024</code>; chỉ có duy nhất <b><code>a = 2</code></b> thỏa mãn (cho <code>900 × 2 = 1800</code>), phần còn lại là <code>90b + 9c + d = 2024 − 1800 = 224</code>.</li>
        <li><b>Tìm <code>b</code>:</b> vì phần đuôi <code>9c + d ≤ 9 × 9 + 9 = 90</code>, nên <code>90 × b</code> nằm từ <code>224 − 90 = 134</code> đến <code>224</code>; chỉ có duy nhất <b><code>b = 2</code></b> thỏa mãn (cho <code>90 × 2 = 180</code>), phần còn lại là <code>9c + d = 224 − 180 = 44</code>.</li>
        <li><b>Tìm <code>c</code> và <code>d</code>:</b> vì <code>0 ≤ d ≤ 9</code> nên <code>9 × c</code> nằm từ <code>44 − 9 = 35</code> đến <code>44</code>; bội duy nhất của <code>9</code> trong đoạn này là <code>36</code>, cho <b><code>c = 4</code></b> và <b><code>d = 44 − 36 = 8</code></b>!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép đánh giá chặn từng hàng không cần phép chia dài vẫn khôi phục trọn vẹn từng chữ số <code>a = 2, b = 2, c = 4, d = 8</code> (<code>2248 − 224 = 2024</code>), khẳng định chắc chắn chữ số <b>8</b>!</p>
    `
  });

  upgradeDetailedV26('107-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>1107</b>. Vì <code>FLYFLY = 1001 × FLY</code> và <code>BUGBUG = 1001 × BUG</code>, chia hai vế cho <code>1001</code> được <code>8 × FLY = BUG ≤ 999</code> nên <code>FLY ≤ 124</code>; loại <code>124</code> (vì <code>8 × 124 = 992</code> bị trùng chữ số) được số lớn nhất <code>FLY = 123</code>, <code>BUG = 984</code>, tổng <code>123 + 984 = 1107</code>.`,
    answerCalcHtml: `Giản ước thừa số lặp <code>1001</code> được <code>8 × FLY = BUG ≤ 999</code>, suy ra <code>FLY ≤ 124</code>. Thử từ lớn xuống nhỏ nhận <code>FLY = 123</code> và <code>BUG = 984</code>, tổng <code>123 + 984 =</code> <b>1107</b>.`,
    answerVerifyHtml: `Thử lại với <code>FLY = 123</code> và <code>BUG = 984</code>: bộ 6 chữ số <code>{1, 2, 3, 9, 8, 4}</code> đôi một khác nhau, khác <code>0</code> ở đầu, và <code>8 × 123123 = 984984</code> khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Tách cấu tạo khối lặp 3 chữ số bằng thừa số kỳ diệu <code>1001</code>):</b> Đề bài cho đẳng thức trên hai số có tới 6 chữ số là <span class="m-bar">FLYFLY</span> và <span class="m-bar">BUGBUG</span>. Nếu xét rời từng chữ số hàng trăm nghìn, chục nghìn... sẽ rất rắc rối; thay vào đó ta nhóm nguyên cụm 3 chữ số lặp lại <span class="m-inline">X = <span class="m-bar">FLY</span></span> và <span class="m-inline">Y = <span class="m-bar">BUG</span></span> (đều là các số có 3 chữ số từ <code>100</code> đến <code>999</code> vì <code>F ≠ 0</code> và <code>B ≠ 0</code>):</p>
      <ul>
        <li>Trong số <span class="m-bar">FLYFLY</span>, cụm <span class="m-bar">FLY</span> đứng trước nằm từ hàng nghìn trở lên nên có giá trị là <code>1000 × X</code>; cụm <span class="m-bar">FLY</span> đứng sau có giá trị là <code>X</code>. Cộng lại: <span class="m-inline"><span class="m-bar">FLYFLY</span> = 1000 × X + X = (1000 + 1) × X = 1001 × X</span>.</li>
        <li>Hoàn toàn tương tự, số ở vế phải viết được thành: <span class="m-inline"><span class="m-bar">BUGBUG</span> = 1000 × Y + Y = 1001 × Y</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi số 6 chữ số dạng lặp đôi khối 3 chữ số <span class="m-bar">abcabc</span> đều bằng đúng <code>1001 ×</code> <span class="m-bar">abc</span>.</p>

      <p><b>Bước 2 (Giản ước <code>1001</code> ở cả hai vế và chặn trần giá trị của <span class="m-bar">FLY</span>):</b> Thay hai biểu thức vừa tách vào đẳng thức của đề bài, rồi chia cả hai vế cho thừa số chung <code>1001</code>:</p>
      <div class="math-block">8 × 1001 × <span class="m-bar">FLY</span> = 1001 × <span class="m-bar">BUG</span><br/>⇔ 8 × <span class="m-bar">FLY</span> = <span class="m-bar">BUG</span></div>
      <ul>
        <li>Vì <span class="m-bar">BUG</span> là một số tự nhiên có đúng <b>3 chữ số</b> nên giá trị của nó không thể vượt quá <code>999</code>, tức là <span class="m-inline">8 × <span class="m-bar">FLY</span> ≤ 999</span>.</li>
        <li>Thực hiện phép chia có dư <code>999 ÷ 8</code>: lấy <code>9 ÷ 8 = 1</code> (dư <code>1</code>); <code>19 ÷ 8 = 2</code> (dư <code>3</code>); <code>39 ÷ 8 = 4</code> (dư <code>7</code>). Nghĩa là <code>8 × 124 = 992 ≤ 999</code>, còn ngay từ <code>125</code> trở đi thì <code>8 × 125 = 1000</code> đã nhảy lên 4 chữ số!</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Số có 3 chữ số <span class="m-bar">FLY</span> bị kẹp chặt trong khoảng rất hẹp là <span class="m-inline">100 ≤ <span class="m-bar">FLY</span> ≤ 124</span>.</p>

      <p><b>Bước 3 (Thử lùi tuần tự từ số lớn nhất <code>124</code> xuống để chọn nghiệm đầu tiên có 6 chữ số đôi một khác nhau):</b> Đề bài yêu cầu <span class="m-bar">FLYFLY</span> là số <b>lớn nhất</b> thỏa mãn, tương đương với việc <span class="m-bar">FLY</span> phải lớn nhất có thể. Ta kiểm tra lùi từng nấc kể từ trần <code>124</code>:</p>
      <ul>
        <li><b>Thử ứng viên lớn nhất <span class="m-inline"><span class="m-bar">FLY</span> = 124</span>:</b> nhân <code>8 × 124 = 992</code>, cho <span class="m-inline"><span class="m-bar">BUG</span> = 992</span>. Kiểm tra 6 chữ cái <code>(F, L, Y, B, U, G) = (1, 2, 4, 9, 9, 2)</code>: bị trùng <code>B = U = 9</code> và còn trùng cả <code>L = G = 2</code>, trái giả thiết 6 chữ số đôi một khác nhau ⇒ <b>Loại</b>!</li>
        <li><b>Thử ứng viên lớn thứ nhì <span class="m-inline"><span class="m-bar">FLY</span> = 123</span>:</b> nhân <code>8 × 123 = 984</code> (vì <code>992 − 8 = 984</code>), cho <span class="m-inline"><span class="m-bar">BUG</span> = 984</span>. Kiểm tra bộ 6 chữ cái <code>(F, L, Y, B, U, G) = (1, 2, 3, 9, 8, 4)</code>: cả 6 chữ số <code>1, 2, 3, 9, 8, 4</code> đều <b>đôi một khác nhau hoàn toàn</b>, đồng thời <code>F = 1 ≠ 0</code> và <code>B = 9 ≠ 0</code> ⇒ <b>Nhận ngay nghiệm lớn nhất</b>!</li>
        <li>Tính tổng hai số có 3 chữ số theo câu hỏi đề bài: <span class="m-inline"><span class="m-bar">FLY</span> + <span class="m-bar">BUG</span> = 123 + 984 = 1107</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Cặp nghiệm lớn nhất là <span class="m-inline"><span class="m-bar">FLY</span> = 123</span> và <span class="m-inline"><span class="m-bar">BUG</span> = 984</span>, cho tổng bằng <code>1107</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ghép lại thành số 6 chữ số và nhân kiểm tra trực tiếp: <code>8 × 123123 = 984984</code> (khớp đúng khuôn chữ cái <code>F=1, L=2, Y=3</code> và <code>B=9, U=8, G=4</code> không có bất kỳ hai chữ cái nào mang cùng chữ số ✓; cũng có thể tính nhanh tổng <code>123 + 984 = 123 + 8 × 123 = 9 × 123 = 1107</code> ✓). Kết luận giá trị của tổng cần tìm là <b>1107</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tối ưu chữ số từ hàng cao nhất xuống hàng thấp nhất theo tư duy Thuật toán Tham lam):</b> Sau khi chia hai vế cho <code>1001</code> để đưa đẳng thức gốc về <span class="m-inline">8 × <span class="m-bar">FLY</span> = <span class="m-bar">BUG</span></span>, ta nhận thấy tổng cần tính <span class="m-inline"><span class="m-bar">FLY</span> + <span class="m-bar">BUG</span> = <span class="m-bar">FLY</span> + 8 × <span class="m-bar">FLY</span> = 9 × <span class="m-bar">FLY</span></span>. Muốn số <span class="m-bar">FLYFLY</span> lớn nhất, ta lần lượt chọn chữ số hàng trăm <code>F</code>, rồi hàng chục <code>L</code>, rồi hàng đơn vị <code>Y</code> lớn nhất có thể:</p>
      <ul>
        <li><b>Chữ số hàng trăm <code>F</code>:</b> vì <code>F ≥ 1</code> mà nếu <code>F ≥ 2</code> thì <span class="m-inline">8 × <span class="m-bar">FLY</span> ≥ 8 × 200 = 1600</span> (có 4 chữ số, không thể bằng số 3 chữ số <span class="m-bar">BUG</span>!), nên bắt buộc duy nhất <b><code>F = 1</code></b>.</li>
        <li><b>Chữ số hàng chục <code>L</code>:</b> với <code>F = 1</code>, nếu chọn <code>L ≥ 3</code> thì <span class="m-inline">8 × <span class="m-bar">13Y</span> ≥ 8 × 130 = 1040 &gt; 999</span> (vượt quá 3 chữ số!), nên <code>L</code> chỉ có thể nhận tối đa là <b><code>L = 2</code></b> (khác <code>F = 1</code>).</li>
      </ul>
      <p><b>Bước 2 (Sàng chữ số hàng đơn vị <code>Y</code> từ lớn xuống nhỏ với <code>F = 1, L = 2</code>):</b> Với hai chữ số đầu là <code>12</code>, để <span class="m-inline">8 × <span class="m-bar">12Y</span> ≤ 999</span> (tức <span class="m-inline">960 + 8 × Y ≤ 999</span> hay <span class="m-inline">8 × Y ≤ 39</span>), chữ số <code>Y</code> không vượt quá <code>4</code>. Loại <code>Y = 1</code> (trùng <code>F</code>) và <code>Y = 2</code> (trùng <code>L</code>), chỉ còn các ứng viên <code>Y ∈ {4, 3, 0}</code> xếp giảm dần:</p>
      <div class="math-block">Thử Y = 4: 8 × 124 = 992 (trùng U = B = 9 và G = L = 2 ⇒ Loại)<br/>Thử Y = 3: 8 × 123 = 984 (6 chữ số 1, 2, 3, 9, 8, 4 phân biệt ⇒ Nhận!)<br/>Tổng = 9 × 123 = 1107</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách chọn tham lam theo từng hàng trăm → chục → đơn vị chứng minh không cần phép chia <code>999 ÷ 8</code> rằng không thể tồn tại số nào lớn hơn <code>123</code>, và phép nhân <code>9 × 123 =</code> <b>1107</b> kiểm chứng chéo khớp tuyệt đối với tổng <code>123 + 984 = 1107</code> ở Cách 1!</p>
    `
  });

  upgradeDetailedV26('107-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>26 con</b> cá ở bể thứ 4. Gọi số cá ở bể thứ 1 là <code>x</code>, bốn bể lần lượt có <code>x</code>, <code>x + 1</code>, <code>x + 3</code> và <code>x + 6</code> con cá; từ tổng <code>4x + 10 = 90</code> giải được <code>x = 20</code>, suy ra bể thứ 4 có <code>20 + 6 = 26 con</code>.`,
    answerCalcHtml: `Biểu diễn 4 bể theo bể 1 là <code>x, x + 1, x + 3, x + 6</code>. Từ <code>4x + 10 = 90</code> suy ra <code>x = (90 − 10) ÷ 4 = 20</code>, nên bể 4 có <code>20 + 6 =</code> <b>26 con</b>.`,
    answerVerifyHtml: `Thử lại trực tiếp 4 bể cá: <code>20, 21, 23, 26</code> con; hiệu liên tiếp đúng bằng <code>1, 2, 3</code> con và tổng cộng <code>20 + 21 + 23 + 26 = 90</code> con cá, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ sơ đồ đoạn thẳng quy số cá của cả 4 bể về số cá của Bể thứ 1 — Tránh bẫy nhầm <code>1, 2, 3</code>):</b> Một lỗi sai rất phổ biến của học sinh Lớp 6 khi đọc nhanh đề bài này là viết 4 bể có <code>x, x + 1, x + 2, x + 3</code> (nhầm thành mỗi bể đều so với Bể thứ 1!). Hãy đọc thật kỹ từng dòng đề bài: <i>mỗi bể sau được so với bể đứng ngay trước nó</i>, nên phần hơn so với Bể thứ 1 phải được <b>cộng dồn từng nấc</b>:</p>
      <ul>
        <li><b>Bể thứ 1:</b> gọi số cá là <code>x</code> (con cá, với <code>x</code> là số tự nhiên).</li>
        <li><b>Bể thứ 2</b> (nhiều hơn Bể thứ 1 là <code>1</code> con): có <code>x + 1</code> (con cá).</li>
        <li><b>Bể thứ 3</b> (nhiều hơn Bể thứ 2 là <code>2</code> con): lấy số cá Bể 2 cộng thêm <code>2</code> được <code>(x + 1) + 2 = x + 3</code> (con cá).</li>
        <li><b>Bể thứ 4</b> (nhiều hơn Bể thứ 3 là <code>3</code> con): lấy số cá Bể 3 cộng thêm <code>3</code> được <code>(x + 3) + 3 = x + 6</code> (con cá).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Theo số cá <code>x</code> của Bể 1, bốn bể lần lượt có <code>x</code>, <code>x + 1</code>, <code>x + 3</code> và <code>x + 6</code> con cá.</p>

      <p><b>Bước 2 (Thiết lập phương trình tổng số cá <code>90</code> con bằng phương pháp cắt phần dôi trên sơ đồ đoạn thẳng):</b> Tổng số cá bảy màu trong cả 4 bể kính của Rohan là <code>90</code> con. Cộng 4 biểu thức ở Bước 1 lại và gom riêng các chữ <code>x</code> với các số tự nhiên:</p>
      <div class="math-block">x + (x + 1) + (x + 3) + (x + 6) = 90<br/>⇔ (x + x + x + x) + (1 + 3 + 6) = 90<br/>⇔ 4 × x + 10 = 90</div>
      <p><i>Hình ảnh trực quan trên sơ đồ thanh Singapore:</i> Nếu ta tạm thời lấy vợt vớt ra phần cá dôi thêm ở ba bể sau gồm <code>1 + 3 + 6 = 10</code> con cá, thì lúc này cả 4 bể kính sẽ có số cá <b>bằng hệt nhau</b> (mỗi bể đều có đúng <code>x</code> con) và tổng số cá còn lại trong 4 bể là <code>90 − 10 = 80</code> con!</p>
      <p>✅ <b>Chốt Bước 2:</b> Bốn lần số cá của Bể thứ 1 cộng thêm <code>10</code> con dôi bằng đúng <code>90</code> con.</p>

      <p><b>Bước 3 (Giải tuần tự tìm số cá Bể thứ 1 rồi cộng thêm <code>6</code> để trả lời đúng câu hỏi về Bể thứ 4):</b></p>
      <ul>
        <li>Từ <code>4 × x + 10 = 90</code>, bớt <code>10</code> ở cả hai vế: <code>4 × x = 90 − 10 = 80</code>.</li>
        <li>Chia đều <code>80</code> con cá cho <code>4</code> phần bằng nhau để tìm Bể thứ 1: <code>x = 80 ÷ 4 = 20</code> (con cá).</li>
        <li><b>Kiểm tra lại câu hỏi cuối đề:</b> đề hỏi riêng <b>bể thứ 4</b> có bao nhiêu con cá (tuyệt đối không dừng lại điền nhầm <code>20</code>!). Thay <code>x = 20</code> vào biểu thức của Bể thứ 4: <code>x + 6 = 20 + 6 = 26</code> (con cá).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Bể thứ 1 có <code>20</code> con cá và Bể thứ 4 cần tìm có <code>26</code> con cá.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Viết đủ quân số của cả 4 bể kính theo thứ tự từ Bể 1 đến Bể 4: <code>20</code> con, <code>21</code> con, <code>23</code> con và <code>26</code> con. Kiểm tra độ chênh giữa các bể liền kề: <code>21 − 20 = 1</code> con ✓; <code>23 − 21 = 2</code> con ✓; <code>26 − 23 = 3</code> con ✓. Kiểm tra tổng số cá cả 4 bể: <code>(20 + 21) + (23 + 26) = 41 + 49 = 90</code> con cá ✓. Vậy riêng bể thứ 4 có chính xác <b>26</b> con cá.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đặt ẩn trực tiếp tại Bể thứ 4 để chống 100% lỗi quên cộng cuối bài khi thi AMC 8):</b> Một thói quen cực kỳ an toàn của các thí sinh đạt điểm tuyệt đối AMC 8 là: <i>đề bài hỏi đại lượng nào thì đặt chữ cái ẩn ngay tại đại lượng đó!</i> Gọi <code>y</code> là số con cá ở <b>Bể thứ 4</b>. Từ Bể thứ 4 ta lùi ngược từng bước về Bể thứ 1:</p>
      <ul>
        <li><b>Bể thứ 4:</b> có <code>y</code> (con cá).</li>
        <li><b>Bể thứ 3</b> (ít hơn Bể 4 là <code>3</code> con): có <code>y − 3</code> (con cá).</li>
        <li><b>Bể thứ 2</b> (ít hơn Bể 3 là <code>2</code> con): lấy Bể 3 trừ tiếp <code>2</code> được <code>(y − 3) − 2 = y − 5</code> (con cá).</li>
        <li><b>Bể thứ 1</b> (ít hơn Bể 2 là <code>1</code> con): lấy Bể 2 trừ tiếp <code>1</code> được <code>(y − 5) − 1 = y − 6</code> (con cá).</li>
      </ul>
      <p><b>Bước 2 (Tư duy "thả bù cho đầy bằng Bể 4" và giải thẳng ra đáp số <code>y</code>):</b> Nếu ta mượn thêm <code>3</code> con thả vào Bể 3, <code>5</code> con thả vào Bể 2, và <code>6</code> con thả vào Bể 1 (tổng cộng mượn thêm <code>3 + 5 + 6 = 14</code> con cá), thì cả 4 bể đều đầy bằng Bể 4 (mỗi bể <code>y</code> con):</p>
      <div class="math-block">y + (y − 3) + (y − 5) + (y − 6) = 90<br/>⇔ 4 × y − 14 = 90<br/>⇔ 4 × y = 90 + 14 = 104<br/>⇔ y = 104 ÷ 4 = 26 (con cá)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Giá trị <code>y = 26</code> vừa giải ra chính là số cá của Bể thứ 4 mà không cần bước cộng phụ nào nữa! Suy ngược 3 bể trước là <code>26 − 3 = 23</code>, <code>26 − 5 = 21</code>, <code>26 − 6 = 20</code> có tổng <code>20 + 21 + 23 + 26 = 90</code>, kiểm chứng chéo khớp 100% đáp số <b>26</b> con cá!</p>
    `
  });

  upgradeDetailedV26('107-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>45</b>. Gọi số có 2 chữ số là <code>10a + b</code>; chèn chữ số <code>0</code> vào giữa được <code>100a + b</code>; từ <code>100a + b = 9(10a + b)</code> thu gọn thành <code>10a = 8b</code> hay <code>5a = 4b</code>, do <code>a, b</code> là chữ số (<code>a ≥ 1</code>) nên duy nhất <code>a = 4, b = 5</code>.`,
    answerCalcHtml: `Từ phương trình <code>100a + b = 9(10a + b)</code> thu gọn được <code>5a = 4b</code>. Với chữ số <code>1 ≤ a ≤ 9</code> và <code>0 ≤ b ≤ 9</code>, nghiệm duy nhất là <code>a = 4, b = 5</code>, cho số <b>45</b>.`,
    answerVerifyHtml: `Thử lại trực tiếp vào đề gốc: số có 2 chữ số ban đầu là <code>45</code>; chèn chữ số <code>0</code> vào giữa được số <code>405</code>; kiểm tra phép nhân <code>45 × 9 = 405</code> gấp đúng <code>9</code> lần, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn giá trị số có 2 chữ số ban đầu và số có 3 chữ số sau khi chèn <code>0</code>):</b> Gọi số tự nhiên có 2 chữ số ban đầu mà Minh viết lên bảng là <span class="m-bar">ab</span>, trong đó <code>a</code> là chữ số hàng chục và <code>b</code> là chữ số hàng đơn vị. Ta ghi rõ điều kiện chặt chẽ của các chữ số:</p>
      <ul>
        <li>Chữ số đứng đầu <code>a</code> không thể bằng <code>0</code> nên <code>a ∈ {1, 2, 3, ..., 9}</code>; còn chữ số đơn vị <code>b ∈ {0, 1, 2, ..., 9}</code>.</li>
        <li>Theo cấu tạo số thập phân Lớp 6, giá trị của số ban đầu là: <span class="m-inline"><span class="m-bar">ab</span> = 10 × a + b</span>.</li>
        <li>Khi chèn thêm chữ số <code>0</code> vào xen giữa <code>a</code> và <code>b</code>, ta thu được số có 3 chữ số <span class="m-bar">a0b</span>: chữ số <code>a</code> nay đứng ở hàng trăm (giá trị <code>100 × a</code>), chữ số hàng chục là <code>0</code> (giá trị <code>10 × 0 = 0</code>), chữ số hàng đơn vị vẫn là <code>b</code>, nên số mới có giá trị là: <span class="m-inline"><span class="m-bar">a0b</span> = 100 × a + 0 + b = 100 × a + b</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số ban đầu có giá trị <code>10 × a + b</code> và số mới sau khi chèn chữ số <code>0</code> có giá trị <code>100 × a + b</code>.</p>

      <p><b>Bước 2 (Thiết lập đẳng thức gấp <code>9</code> lần và biến đổi từng dòng không gộp tắt):</b> Theo đề bài, số mới có giá trị gấp đúng <code>9</code> lần số ban đầu. Ta lập đẳng thức, nhân phá ngoặc bằng tính chất phân phối, rồi chuyển các hạng tử cùng chữ cái về một vế:</p>
      <div class="math-block">100 × a + b = 9 × (10 × a + b)<br/>⇔ 100 × a + b = 90 × a + 9 × b<br/>⇔ 100 × a − 90 × a = 9 × b − b<br/>⇔ 10 × a = 8 × b</div>
      <p>Chia cả hai vế của đẳng thức <code>10 × a = 8 × b</code> cho ước chung <code>2</code>, ta thu được tỉ lệ tối giản giữa hai chữ số là: <code>5 × a = 4 × b</code>.</p>
      <p>✅ <b>Chốt Bước 2:</b> Hai chữ số hàng chục <code>a</code> và hàng đơn vị <code>b</code> ràng buộc với nhau bởi đẳng thức gọn <code>5 × a = 4 × b</code>.</p>

      <p><b>Bước 3 (Dùng tính chất chia hết cho số nguyên tố <code>5</code> để tìm cặp chữ số <code>(a, b)</code> duy nhất):</b></p>
      <ul>
        <li>Xét đẳng thức <code>5 × a = 4 × b</code>: vế trái <code>5 × a</code> luôn chia hết cho <code>5</code>, nên tích <code>4 × b</code> ở vế phải cũng bắt buộc phải chia hết cho <code>5</code>.</li>
        <li>Vì thừa số <code>4</code> không chia hết cho số nguyên tố <code>5</code> (<code>ƯCLN(4, 5) = 1</code>), nên chữ số <code>b</code> bắt buộc phải chia hết cho <code>5</code>!</li>
        <li>Trong tập hợp mười chữ số <code>{0, 1, 2, ..., 9}</code>, chỉ có đúng hai chữ số chia hết cho <code>5</code> là <code>b = 0</code> hoặc <code>b = 5</code>:
          <br/>– Nếu <code>b = 0</code>: thay vào được <code>5 × a = 4 × 0 = 0</code>, suy ra <code>a = 0 ÷ 5 = 0</code> (vi phạm điều kiện chữ số hàng chục <code>a ≥ 1</code> ⇒ <b>Loại</b>).
          <br/>– Nếu <code>b = 5</code>: thay vào được <code>5 × a = 4 × 5 = 20</code>, suy ra <code>a = 20 ÷ 5 = 4</code> (thỏa mãn <code>1 ≤ 4 ≤ 9</code> ⇒ <b>Nhận</b>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Chỉ có duy nhất một cặp chữ số hợp lệ là <code>a = 4</code> và <code>b = 5</code>, tạo thành số <code>45</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Số có 2 chữ số ban đầu của Minh là <code>45</code>. Khi chèn chữ số <code>0</code> vào xen giữa chữ số <code>4</code> và chữ số <code>5</code>, số mới thu được là <code>405</code>. Thực hiện phép nhân kiểm tra: <code>45 × 9 = (40 + 5) × 9 = 360 + 45 = 405</code> (số mới gấp đúng <code>9</code> lần số ban đầu, khớp 100%!). Vậy số tự nhiên có 2 chữ số ban đầu của Minh là <b>45</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tư duy so sánh độ tăng giá trị — Không cần bung chữ số đơn vị <code>b</code>!):</b> Hãy quan sát xem khi Minh chèn chữ số <code>0</code> vào giữa số <span class="m-inline">N = <span class="m-bar">ab</span></span> để thành <span class="m-bar">a0b</span>, giá trị của con số đã tăng thêm bao nhiêu theo hai góc nhìn khác nhau:</p>
      <ul>
        <li><b>Góc nhìn 1 (Theo số lần gấp):</b> số mới gấp <code>9</code> lần số ban đầu <code>N</code>, nên phần giá trị <b>tăng thêm</b> (lấy số mới trừ số cũ) bằng <code>9 × N − 1 × N = 8 × N</code> (gấp <code>8</code> lần số ban đầu!).</li>
        <li><b>Góc nhìn 2 (Theo vị trí các chữ số):</b> chữ số hàng đơn vị <code>b</code> vẫn đứng nguyên ở hàng đơn vị nên không tăng thêm chút nào; chỉ có chữ số <code>a</code> nhảy từ hàng chục (<code>10 × a</code>) lên hàng trăm (<code>100 × a</code>), làm số đó tăng thêm đúng <code>100 × a − 10 × a = 90 × a</code>!</li>
      </ul>
      <p><b>Bước 2 (Cho hai cách tính phần tăng thêm bằng nhau và tìm thẳng số <code>N</code>):</b></p>
      <div class="math-block">8 × N = 90 × a<br/>⇔ 4 × N = 45 × a</div>
      <p>Trong đẳng thức <code>4 × N = 45 × a</code>, vế trái chia hết cho <code>4</code> nên tích <code>45 × a</code> cũng phải chia hết cho <code>4</code>. Vì <code>45</code> lẻ không có ước chung nào với <code>4</code> (<code>ƯCLN(4, 45) = 1</code>), chữ số <code>a</code> (<code>1 ≤ a ≤ 9</code>) bắt buộc phải chia hết cho <code>4</code>, chỉ có <code>a = 4</code> hoặc <code>a = 8</code>:</p>
      <ul>
        <li>Với <code>a = 4</code>: thay vào được <code>4 × N = 45 × 4</code>, chia hai vế cho <code>4</code> ra ngay <code>N = 45</code> (kiểm tra chữ số hàng chục của <code>45</code> đúng là <code>a = 4</code> ⇒ <b>Nhận</b>!).</li>
        <li>Với <code>a = 8</code>: thay vào được <code>4 × N = 45 × 8</code>, suy ra <code>N = 45 × 2 = 90</code> (nhưng chữ số hàng chục của <code>90</code> lại là <code>9 ≠ 8</code>, tự mâu thuẫn ⇒ <b>Loại</b>!).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách so sánh phần tăng <code>8 × N = 90 × a</code> cực kỳ thông minh và kiểm chứng chéo với Cách 1 đều khẳng định số duy nhất là <b>45</b>!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 08 (ID 108): ĐẾM PHÂN TRƯỜNG HỢP & TỔ HỢP CÓ HỆ THỐNG (108-1 .. 108-4)
     ========================================================================= */

  upgradeDetailedV26('108-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>13 cách</b> xếp cột xu cao <code>8 mm</code>. Xét số xu Bạc <code>s</code> trong <code>3s + g = 8</code>: dùng <code>0</code> Bạc (<code>8</code> Vàng) có <code>1</code> cách; dùng <code>1</code> Bạc (<code>5</code> Vàng) có <code>6</code> cách; dùng <code>2</code> Bạc (<code>2</code> Vàng) có <code>6</code> cách; cộng lại <code>1 + 6 + 6 = 13 cách</code>.`,
    answerCalcHtml: `Từ <code>3s + g = 8</code> có <code>s ∈ {0, 1, 2}</code>. Cộng số cách xếp thứ tự 3 trường hợp: <code>1 + 6 + (4 × 3) ÷ 2 = 1 + 6 + 6 =</code> <b>13 cách</b>.`,
    answerVerifyHtml: `Kiểm chứng độc lập bằng truy hồi <code>F(h) = F(h − 1) + F(h − 3)</code> từ <code>F(1) = 1, F(2) = 1, F(3) = 2</code>: tính nối tiếp được <code>F(4)=3, F(5)=4, F(6)=6, F(7)=9, F(8) = 9 + 4 = 13</code> cách, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập phương trình độ dày <code>8 mm</code> để phân hoạch kín mọi trường hợp theo số xu Bạc):</b> Trong các bài toán đếm tổ hợp, nguyên tắc sống còn ở Lớp 6 là <i>chia thành các trường hợp hoàn toàn rời nhau sao cho không trùng và không sót</i>. Gọi <code>s</code> là số đồng xu Bạc (mỗi xu dày <code>3 mm</code>) và <code>g</code> là số đồng xu Vàng (mỗi xu dày <code>1 mm</code>) có trong cột xu (<code>s ≥ 0, g ≥ 0</code>):</p>
      <ul>
        <li>Tổng chiều cao của cột xu là <code>3 × s + 1 × g = 8</code> (mm). Vì xu Bạc dày gấp 3 lần xu Vàng nên số xu Bạc <code>s</code> bị chặn rất chặt: nếu <code>s ≥ 3</code> thì riêng xu Bạc đã cao ít nhất <code>3 × 3 = 9 mm &gt; 8 mm</code> (vô lý!). Do đó <code>s</code> chỉ có đúng <code>3</code> giá trị là <code>0, 1, 2</code>:</li>
        <li><b>Trường hợp 1 (<code>s = 0</code> xu Bạc):</b> cần <code>g = 8 − 3 × 0 = 8</code> xu Vàng (tổng cộng cột có <code>0 + 8 = 8</code> đồng xu).</li>
        <li><b>Trường hợp 2 (<code>s = 1</code> xu Bạc):</b> cần <code>g = 8 − 3 × 1 = 5</code> xu Vàng (tổng cộng cột có <code>1 + 5 = 6</code> đồng xu).</li>
        <li><b>Trường hợp 3 (<code>s = 2</code> xu Bạc):</b> cần <code>g = 8 − 3 × 2 = 2</code> xu Vàng (tổng cộng cột có <code>2 + 2 = 4</code> đồng xu).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi cột xu cao <code>8 mm</code> bắt buộc thuộc đúng 1 trong 3 trường hợp <code>(0 Bạc, 8 Vàng)</code>, <code>(1 Bạc, 5 Vàng)</code> hoặc <code>(2 Bạc, 2 Vàng)</code>.</p>

      <p><b>Bước 2 (Đếm số cách xếp thứ tự từ dưới lên trên cho từng trường hợp từ gốc):</b> Đề bài lưu ý <i>thứ tự các đồng xu từ dưới lên trên có phân biệt</i> (ví dụ đồng Bạc nằm dưới đáy khác với đồng Bạc nằm trên đỉnh). Ta đếm cẩn thận từng trường hợp:</p>
      <ul>
        <li><b>Ở Trường hợp 1 (<code>0</code> Bạc, <code>8</code> Vàng):</b> cả <code>8</code> vị trí từ dưới lên trên đều đặt đồng xu Vàng (<code>VVVVVVVV</code>), nên chỉ có đúng <b><code>1</code> cách</b> xếp duy nhất.</li>
        <li><b>Ở Trường hợp 2 (<code>1</code> Bạc, <code>5</code> Vàng):</b> chồng xu có tất cả <code>6</code> tầng đánh số từ tầng <code>1</code> (đáy) đến tầng <code>6</code> (đỉnh). Để tạo một cách xếp, Taylor chỉ cần chọn <code>1</code> tầng trong <code>6</code> tầng đó để đặt đồng xu Bạc duy nhất (5 tầng còn lại tự động điền xu Vàng), nên có đúng <b><code>6</code> cách</b> xếp.</li>
        <li><b>Ở Trường hợp 3 (<code>2</code> Bạc, <code>2</code> Vàng):</b> chồng xu có <code>4</code> tầng (tầng <code>1, 2, 3, 4</code>), ta cần chọn ra <code>2</code> tầng khác nhau để đặt 2 đồng xu Bạc giống nhau. Chọn tầng thứ nhất có <code>4</code> cách, chọn tầng thứ hai còn <code>3</code> cách gives <code>4 × 3 = 12</code> cặp có thứ tự; nhưng vì hai đồng xu Bạc giống hệt nhau (chọn tầng 1 rồi tầng 3 cũng giống hệt chọn tầng 3 rồi tầng 1!) nên mỗi cặp tầng bị đếm lặp <code>2</code> lần, phải chia cho <code>2</code>: có <code>(4 × 3) ÷ 2 =</code> <b><code>6</code> cách</b> xếp!</li>
      </ul>
      <div class="math-block">Tổng số cách xếp = 1 + 6 + ${frac('4 × 3', '2')} = 1 + 6 + 6 = 13 (cách xếp)</div>
      <p>✅ <b>Chốt Bước 2:</b> Ba trường hợp rời nhau đóng góp lần lượt <code>1</code>, <code>6</code> và <code>6</code> cách xếp.</p>

      <p><b>Bước 3 (Liệt kê tường minh 6 chồng xu của Trường hợp 3 để kiểm soát trực quan 100%):</b> Với học sinh Lớp 6, khi số cách nhỏ như <code>6</code> cách, việc viết liệt kê theo thứ tự từ trái sang phải (từ đáy lên đỉnh) giúp chắc chắn không đếm nhầm:</p>
      <ul>
        <li>Hai xu Bạc đặt ở tầng <code>(1, 2)</code> → <code>B B V V</code>; &nbsp; tầng <code>(1, 3)</code> → <code>B V B V</code>; &nbsp; tầng <code>(1, 4)</code> → <code>B V V B</code>;</li>
        <li>Hai xu Bạc đặt ở tầng <code>(2, 3)</code> → <code>V B B V</code>; &nbsp; tầng <code>(2, 4)</code> → <code>V B V B</code>; &nbsp; tầng <code>(3, 4)</code> → <code>V V B B</code>.</li>
        <li>Đếm lại danh sách có đúng <code>6</code> chồng xu khác nhau, mỗi chồng đều dày <code>3 + 3 + 1 + 1 = 8 mm</code>. Cộng cả ba trường hợp: <code>1 + 6 + 6 = 13</code> (cách).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng số cách xếp cột xu cao <code>8 mm</code> của Taylor là <code>13</code> cách.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra độc lập bằng công thức cộng dồn theo chiều cao <code>F(h)</code> (số cách xếp cột cao <code>h</code> mm): dễ thấy <code>F(1) = 1</code> (<code>V</code>), <code>F(2) = 1</code> (<code>VV</code>), <code>F(3) = 2</code> (<code>VVV, B</code>). Với <code>h ≥ 4</code>, đồng xu đặt cuối cùng trên đỉnh hoặc là Vàng (<code>1 mm</code>, phần dưới cao <code>h − 1</code>) hoặc là Bạc (<code>3 mm</code>, phần dưới cao <code>h − 3</code>), nên <code>F(h) = F(h − 1) + F(h − 3)</code>: tính được <code>F(4) = 2 + 1 = 3</code>; <code>F(5) = 3 + 1 = 4</code>; <code>F(6) = 4 + 2 = 6</code>; <code>F(7) = 6 + 3 = 9</code>; và <code>F(8) = 9 + 4 = 13</code> (khớp tuyệt đối 100%!). Vậy Taylor có <b>13</b> cách xếp.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Thiết lập tư duy Quy hoạch động 1 chiều — Chia bài toán theo đồng xu nằm trên đỉnh cùng):</b> Đây là cầu nối tuyệt đẹp giữa Toán Tổ hợp Lớp 6 và Tin học Olympic (giống bài toán leo cầu thang bước 1 bậc hoặc 3 bậc!). Gọi <code>F(h)</code> là số cách xếp cột xu cao đúng <code>h (mm)</code>. Ta kiểm tra trực tiếp bằng mắt ở 3 độ cao cơ sở đầu tiên:</p>
      <ul>
        <li>Độ cao <code>1 mm</code>: chỉ xếp được 1 xu Vàng (<code>V</code>) ⇒ <code>F(1) = 1</code>.</li>
        <li>Độ cao <code>2 mm</code>: chỉ xếp được 2 xu Vàng (<code>VV</code>, vì xu Bạc đã dày <code>3 mm</code>) ⇒ <code>F(2) = 1</code>.</li>
        <li>Độ cao <code>3 mm</code>: xếp được 3 xu Vàng (<code>VVV</code>) hoặc 1 xu Bạc (<code>B</code>) ⇒ <code>F(3) = 2</code>.</li>
      </ul>
      <p><b>Bước 2 (Xây dựng công thức truy hồi cho mọi chiều cao <code>h ≥ 4</code> và tính từng nấc tới <code>h = 8</code>):</b> Xét bất kỳ cột xu hợp lệ nào cao <code>h (mm)</code> với <code>h ≥ 4</code>. Nhìn vào <b>đồng xu nằm trên đỉnh cao nhất</b> của cột, chỉ có đúng 2 khả năng loại trừ nhau:</p>
      <ul>
        <li>Nếu đồng trên đỉnh là <b>xu Vàng (<code>1 mm</code>)</b>: nhấc nó ra thì phần còn lại bên dưới là một cột xu hợp lệ cao <code>h − 1 (mm)</code> ⇒ có đúng <code>F(h − 1)</code> cách.</li>
        <li>Nếu đồng trên đỉnh là <b>xu Bạc (<code>3 mm</code>)</b>: nhấc nó ra thì phần còn lại bên dưới là một cột xu hợp lệ cao <code>h − 3 (mm)</code> ⇒ có đúng <code>F(h − 3)</code> cách.</li>
      </ul>
      <div class="math-block">F(h) = F(h − 1) + F(h − 3) &nbsp;(với mọi h ≥ 4)<br/>F(4) = 2 + 1 = 3; &nbsp; F(5) = 3 + 1 = 4; &nbsp; F(6) = 4 + 2 = 6; &nbsp; F(7) = 6 + 3 = 9; &nbsp; F(8) = 9 + 4 = 13</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ bằng 5 phép cộng nhẩm liên tiếp (mỗi số bằng số đứng ngay trước cộng với số cách nó 3 bước về trước), ta tìm ra <code>F(8) =</code> <b>13</b> cách mà không sợ tính nhầm tổ hợp — và nếu đề nâng lên cột cao <code>12 mm</code> ta cũng chỉ cộng thêm 4 nhịp nữa là xong!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Mã hóa mỗi cột xu thành một xâu chữ số gồm toàn chữ số <code>1</code> và chữ số <code>3</code>):</b> Để kiểm soát 100% bằng liệt kê có thứ tự (kỹ thuật duyệt từ điển trong Khoa học Máy tính), ta viết độ dày các đồng xu từ dưới đáy lên đỉnh thành một dãy số chỉ gồm số <code>1</code> (đại diện xu Vàng <code>1 mm</code>) và số <code>3</code> (đại diện xu Bạc <code>3 mm</code>) có tổng các chữ số đúng bằng <code>8</code>.</p>
      <p><b>Bước 2 (Liệt kê theo thứ tự từ điển giảm dần từ nhóm nhiều chữ số <code>3</code> nhất đến ít nhất):</b> Khi quy ước luôn đẩy chữ số <code>3</code> về bên trái trước rồi mới dịch dần sang phải, danh sách sinh ra chắc chắn không bao giờ trùng hay sót:</p>
      <ul>
        <li><b>Nhóm A — Dùng hai chữ số <code>3</code> và hai chữ số <code>1</code> (tổng <code>3 + 3 + 1 + 1 = 8</code>, độ dài 4 chữ số):</b> lần lượt có <code>3311</code>, <code>3131</code>, <code>3113</code> (khi chữ số đầu là <code>3</code>), tiếp theo <code>1331</code>, <code>1313</code>, và cuối cùng <code>1133</code> ⇒ đếm được đúng <b><code>6</code> xâu</b>.</li>
        <li><b>Nhóm B — Dùng một chữ số <code>3</code> và năm chữ số <code>1</code> (tổng <code>3 + 5 × 1 = 8</code>, độ dài 6 chữ số):</b> dịch chuyển chữ số <code>3</code> duy nhất từ vị trí đầu tới vị trí thứ 6: <code>311111</code>, <code>131111</code>, <code>113111</code>, <code>111311</code>, <code>111131</code>, <code>111113</code> ⇒ đếm được đúng <b><code>6</code> xâu</b>.</li>
        <li><b>Nhóm C — Không dùng chữ số <code>3</code> nào (gồm tám chữ số <code>1</code>, tổng <code>8 × 1 = 8</code>):</b> chỉ có duy nhất xâu <code>11111111</code> ⇒ đếm được đúng <b><code>1</code> xâu</b>.</li>
      </ul>
      <div class="math-block">Tổng số xâu độ dày hợp lệ = 6 + 6 + 1 = 13 (xâu tương ứng 13 cột xu)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì <code>3 + 3 + 3 = 9 &gt; 8</code> nên không có nhóm nào chứa ba chữ số <code>3</code>. Toàn bộ <code>13</code> xâu vừa được viết tận mắt trước mặt ta, đối chiếu khớp 100% với cả công thức tổ hợp (Cách 1) và công thức truy hồi (Cách 2): <b>13</b> cách xếp!</p>
    `
  });

  upgradeDetailedV26('108-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>2 cách</b> viết số <code>60</code> thành tổng các số nguyên dương lẻ liên tiếp, gồm <code>29 + 31</code> (<code>2</code> số hạng) và <code>5 + 7 + 9 + 11 + 13 + 15</code> (<code>6</code> số hạng). Số số hạng <code>k ≥ 2</code> và trung bình cộng <code>m = 60 ÷ k</code> đều phải chẵn với <code>m ≥ k</code>.`,
    answerCalcHtml: `Với <code>k ≥ 2</code> số lẻ dương liên tiếp có trung bình cộng chẵn <code>m</code>, ta có <code>k × m = 60</code> (<code>k, m</code> cùng chẵn và <code>k ≤ m</code>). Tách <code>60 = 2 × 30 = 6 × 10</code> cho đúng <b>2 cách</b>.`,
    answerVerifyHtml: `Thử lại cả 2 tổng: cách 1 là <code>29 + 31 = 60</code> (2 số lẻ dương liên tiếp); cách 2 là <code>5 + 7 + 9 + 11 + 13 + 15 = 20 × 3 = 60</code> (6 số lẻ dương liên tiếp), khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Khám phá hai điều kiện chẵn – lẻ cốt lõi của số lượng số hạng <code>k</code> và số trung bình cộng <code>m</code>):</b> Gọi <code>k</code> là số lượng các số nguyên dương lẻ liên tiếp có mặt trong tổng bằng <code>60</code> (đề bài yêu cầu "hai hay nhiều số" nên <code>k ≥ 2</code>):</p>
      <ul>
        <li><b>Điều kiện 1 (Số lượng số hạng <code>k</code> bắt buộc là số chẵn):</b> vì tổng của một số lẻ các số lẻ luôn là một số lẻ (không thể bằng số chẵn <code>60</code>!), nên <code>k</code> bắt buộc phải là <b>số chẵn</b> (<code>k ∈ {2, 4, 6, 8, ...}</code>).</li>
        <li><b>Điều kiện 2 (Trung bình cộng <code>m = 60 ÷ k</code> cũng bắt buộc là số chẵn):</b> khi xếp <code>k</code> (chẵn) số lẻ liên tiếp tăng dần, dãy số đối xứng hoàn hảo quanh điểm chính giữa nằm kẹp giữa hai số lẻ trung tâm. Hai số lẻ liên tiếp ở tâm có dạng <code>m − 1</code> và <code>m + 1</code>, nên điểm chính giữa (cũng là số trung bình cộng của cả dãy cách đều) chính là <b>số tự nhiên chẵn <code>m</code></b>, và tổng cả dãy bằng <code>k × m = 60</code>!</li>
        <li><b>Điều kiện 3 (Mọi số hạng phải nguyên dương <code>≥ 1</code>):</b> từ tâm chẵn <code>m</code> có <code>k ÷ 2</code> số lẻ nằm bên trái (lùi lần lượt <code>1, 3, 5, ..., k − 1</code> đơn vị), nên số lẻ đầu tiên nhỏ nhất của dãy là <code>m − (k − 1)</code>. Để <code>m − k + 1 ≥ 1</code> thì bắt buộc <code>m ≥ k</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mỗi cách biểu diễn hợp lệ ứng đúng 1-1 với một cặp số tự nhiên <code>(k, m)</code> thỏa mãn: <code>k ≥ 2</code>, cả <code>k</code> và <code>m</code> đều <b>chẵn</b>, <code>k ≤ m</code> và <code>k × m = 60</code>.</p>

      <p><b>Bước 2 (Chặn trên giá trị của <code>k</code> để chỉ phải kiểm tra đúng 3 ứng viên):</b> Từ hai điều kiện <code>k ≤ m</code> và <code>k × m = 60</code>, nhân hai vế của <code>k ≤ m</code> với số dương <code>k</code> ta có:</p>
      <div class="math-block">k × k ≤ k × m = 60 &nbsp;⇒&nbsp; k<sup>2</sup> ≤ 60</div>
      <p>Vì <code>7 × 7 = 49 ≤ 60</code> còn <code>8 × 8 = 64 &gt; 60</code> nên <code>k ≤ 7</code>. Kết hợp với việc <code>k ≥ 2</code> và <code>k</code> là số chẵn, ta chỉ cần kiểm tra vỏn vẹn <b>3 ứng viên duy nhất</b> của <code>k</code> là <code>k = 2</code>, <code>k = 4</code> và <code>k = 6</code>!</p>
      <p>✅ <b>Chốt Bước 2:</b> Không cần thử mò mẫm, toàn bộ bài toán thu gọn về kiểm tra <code>k ∈ {2, 4, 6}</code>.</p>

      <p><b>Bước 3 (Kiểm tra chi tiết từng ứng viên trong <code>{2, 4, 6}</code> và viết tường minh từng tổng):</b></p>
      <ul>
        <li><b>Xét <code>k = 2</code> số hạng:</b> tính trung bình cộng <code>m = 60 ÷ 2 = 30</code>. Kiểm tra thấy <code>30</code> là <b>số chẵn</b> và <code>30 ≥ 2</code> ⇒ <b>Thỏa mãn</b>! Hai số lẻ kẹp sát hai bên tâm chẵn <code>30</code> là <code>30 − 1 = 29</code> và <code>30 + 1 = 31</code>, cho Cách 1: <code>29 + 31 = 60</code>.</li>
        <li><b>Xét <code>k = 4</code> số hạng:</b> tính trung bình cộng <code>m = 60 ÷ 4 = 15</code>. Kiểm tra thấy <code>15</code> là <b>số lẻ</b> (không phải số chẵn! Nếu lấy đối xứng hai bên tâm lẻ <code>15</code> ta sẽ ra bốn số chẵn <code>12 + 14 + 16 + 18 = 60</code> chứ không phải bốn số lẻ!) ⇒ <b>Loại</b>!</li>
        <li><b>Xét <code>k = 6</code> số hạng:</b> tính trung bình cộng <code>m = 60 ÷ 6 = 10</code>. Kiểm tra thấy <code>10</code> là <b>số chẵn</b> và <code>10 ≥ 6</code> ⇒ <b>Thỏa mãn</b>! Lấy 3 số lẻ bên trái tâm <code>10</code> (<code>5, 7, 9</code>) và 3 số lẻ bên phải tâm <code>10</code> (<code>11, 13, 15</code>), cho Cách 2: <code>5 + 7 + 9 + 11 + 13 + 15 = 60</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Lọc qua cả 3 ứng viên thu được chính xác <code>2</code> cách viết hợp lệ.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra lại từng tổng và soát đủ mọi từ khóa của đề ("hai hay nhiều", "nguyên dương", "lẻ liên tiếp", "tăng dần"): Cách 1 gồm 2 số <code>29 + 31 = 60</code> ✓; Cách 2 gồm 6 số ghép cặp đầu – cuối <code>(5 + 15) + (7 + 13) + (9 + 11) = 20 + 20 + 20 = 60</code> ✓. (Lưu ý bẫy nếu lấy <code>k = 10</code> thì <code>m = 6 &lt; 10</code> sẽ lùi xuống tận các số lẻ âm <code>−3, −1</code> nên bị loại là hoàn toàn chuẩn xác). Kết luận có <b>2</b> cách viết.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đưa tổng đoạn số lẻ liên tiếp về hiệu hai số chính phương <span class="m-inline">b<sup>2</sup> − a<sup>2</sup> = 60</span>):</b> Ở Lớp 6 có một đẳng thức số học – hình học tuyệt đẹp (ghép các viền chữ L vào hình vuông): tổng của <code>n</code> số lẻ dương đầu tiên luôn bằng đúng <span class="m-inline">1 + 3 + 5 + ··· + (2n − 1) = n<sup>2</sup></span>! Nhờ vậy, tổng của một đoạn gồm <code>k</code> số lẻ dương liên tiếp bất kỳ (bỏ đi <code>a</code> số lẻ đầu tiên và lấy đến số lẻ thứ <code>b</code>, với <code>b &gt; a ≥ 0</code> và số số hạng <code>k = b − a ≥ 2</code>) chính là lấy tổng từ <code>1</code> đến số lẻ thứ <code>b</code> trừ đi tổng của <code>a</code> số lẻ đầu:</p>
      <div class="math-block">b<sup>2</sup> − a<sup>2</sup> = 60 &nbsp;⇔&nbsp; (b − a) × (b + a) = 60 &nbsp;(với a ≥ 0 và k = b − a ≥ 2)</div>
      <p><b>Bước 2 (Phân tích <code>60</code> thành tích hai ước cùng chẵn để tìm hết các cặp <code>(b, a)</code>):</b> Ta nhận xét hiệu giữa hai thừa số <code>(b + a) − (b − a) = 2 × a</code> luôn là một số chẵn, nên hai thừa số <code>(b − a)</code> và <code>(b + a)</code> luôn <b>cùng tính chẵn lẻ</b>! Vì tích của chúng bằng <code>60</code> (số chẵn), không thể cả hai cùng lẻ mà bắt buộc <b>cả hai thừa số đều phải là số chẵn</b> (và <code>2 ≤ b − a ≤ b + a</code>, lưu ý <code>b − a = b + a</code> chỉ xảy ra khi <code>a = 0</code> nhưng <code>60</code> không chính phương nên <code>b − a &lt; b + a</code>):</p>
      <ul>
        <li>Các cặp hai số tự nhiên <b>chẵn</b> nhân nhau bằng <code>60</code> từ nhỏ đến lớn chỉ có đúng 2 cặp: <code>60 = 2 × 30</code> và <code>60 = 6 × 10</code> (các cặp khác như <code>1 × 60, 3 × 20, 4 × 15, 5 × 12</code> đều chứa một số lẻ nên bị loại sạch!).</li>
        <li><b>Cặp 1 (<code>b − a = 2</code> và <code>b + a = 30</code>):</b> giải bài toán Tổng – Hiệu Lớp 6 được <code>b = (30 + 2) ÷ 2 = 16</code> và <code>a = (30 − 2) ÷ 2 = 14 ≥ 0</code> ⇒ lấy từ số lẻ thứ 15 đến thứ 16 là <code>29 + 31 = 60</code>.</li>
        <li><b>Cặp 2 (<code>b − a = 6</code> và <code>b + a = 10</code>):</b> giải Tổng – Hiệu được <code>b = (10 + 6) ÷ 2 = 8</code> và <code>a = (10 − 6) ÷ 2 = 2 ≥ 0</code> ⇒ lấy từ số lẻ thứ 3 đến thứ 8 là <code>5 + 7 + 9 + 11 + 13 + 15 = 60</code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra trực tiếp hiệu hai bình phương: <span class="m-inline">16<sup>2</sup> − 14<sup>2</sup> = 256 − 196 = 60</span> và <span class="m-inline">8<sup>2</sup> − 2<sup>2</sup> = 64 − 4 = 60</span>! Phương pháp hiệu hai số chính phương khớp tuyệt đối 100% với Cách 1 và chốt đáp số <b>2</b> cách!</p>
    `
  });

  upgradeDetailedV26('108-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>105</b>. Ghép 20 số thành 10 cột <code>{1, 11}, {2, 12}, ..., {10, 20}</code>; vì cấm chọn hai số chênh nhau <code>10</code> nên mỗi cột góp đúng <code>1</code> số (trong đó có <code>5</code> cột lấy thêm <code>+10</code> ở hàng dưới), cho tổng bất biến <code>(1 + 2 + ··· + 10) + 5 × 10 = 55 + 50 = 105</code>.`,
    answerCalcHtml: `Mỗi cột <code>{k, k + 10}</code> với <code>k = 1..10</code> được chọn đúng <code>1</code> số, trong đó <code>5</code> số thuộc hàng dưới cộng thêm <code>10</code>. Tổng là <code>(10 × 11) ÷ 2 + 5 × 10 = 55 + 50 =</code> <b>105</b>.`,
    answerVerifyHtml: `Thử lại với hai cách chọn hợp lệ khác nhau: <code>{1,2,3,4,5} ∪ {16,17,18,19,20}</code> có tổng <code>15 + 90 = 105</code>; còn <code>{1,3,5,7,9} ∪ {12,14,16,18,20}</code> có tổng <code>25 + 80 = 105</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Xếp hai tập hợp thành bảng 2 hàng × 10 cột để nhìn thấu quy luật cấm chênh <code>10</code>):</b> Đề bài cho hai tập số: Hàng trên là <code>{1, 2, 3, ..., 10}</code> và Hàng dưới là <code>{11, 12, 13, ..., 20}</code>. Ta đặt từng số ở Hàng dưới nằm thẳng ngay dưới số nhỏ hơn nó <code>10</code> đơn vị ở Hàng trên để tạo thành <code>10</code> cột dọc:</p>
      <ul>
        <li>Cột 1 là <code>{1, 11}</code>; &nbsp; Cột 2 là <code>{2, 12}</code>; &nbsp; Cột 3 là <code>{3, 13}</code>; &nbsp; ...; &nbsp; Cột thứ <code>k</code> là <code>{k, k + 10}</code>; &nbsp; ...; &nbsp; Cột 10 là <code>{10, 20}</code>.</li>
        <li>Xét hai số bất kỳ trong <code>20</code> số từ <code>1</code> đến <code>20</code>: chúng hơn kém nhau đúng <code>10</code> đơn vị khi và chỉ khi một số là <code>k</code> (ở Hàng trên) và số kia là <code>k + 10</code> (nằm ngay dưới nó trong <b>cùng một cột</b>!).</li>
        <li>Vậy điều kiện <i>"không có hai số nào được chọn hơn kém nhau đúng 10 đơn vị"</i> dịch sang ngôn ngữ bảng có nghĩa cực kỳ đơn giản: <b>ở mỗi cột, ta chỉ được phép khoanh chọn nhiều nhất <code>1</code> số!</b></li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trên toàn bộ <code>10</code> cột dọc <code>{k, k + 10}</code>, không có bất kỳ cột nào được chọn cả hai số.</p>

      <p><b>Bước 2 (Dùng nguyên lý chuồng bồ câu suy ra mỗi cột phải đóng góp chính xác <code>1</code> số):</b></p>
      <ul>
        <li>Tổng số lượng con số mà đề bài yêu cầu chọn ra là: <code>5</code> số ở Hàng trên cộng với <code>5</code> số ở Hàng dưới, bằng đúng <code>5 + 5 = 10</code> số.</li>
        <li>Ta cần chọn ra <code>10</code> số từ <code>10</code> cột mà mỗi cột chỉ được lấy tối đa <code>1</code> số! Nếu có dù chỉ một cột bị bỏ trống (lấy <code>0</code> số), thì <code>9</code> cột còn lại chỉ lấy được tối đa <code>9</code> số (không đủ <code>10</code> số!).</li>
        <li>Suy ra bắt buộc <b>mỗi cột từ Cột 1 đến Cột 10 đều có đúng <code>1</code> số được chọn</b>: trong đó có đúng <code>5</code> cột được chọn số <code>k</code> ở Hàng trên, và <code>5</code> cột còn lại được chọn số <code>k + 10</code> ở Hàng dưới!</li>
      </ul>
      <div class="math-block">S = (1 + 2 + 3 + ··· + 10) + (5 × 10)</div>
      <p>✅ <b>Chốt Bước 2:</b> Bất kể chọn 5 cột nào ở Hàng trên và 5 cột nào ở Hàng dưới, tổng 10 số luôn tách thành tổng các chỉ số cột từ <code>1</code> đến <code>10</code> cộng thêm đúng <code>5</code> lần số <code>10</code>!</p>

      <p><b>Bước 3 (Thực hiện tuần tự từng phép tính cộng dãy số cách đều):</b></p>
      <ul>
        <li><b>Giải thích chi tiết cách tách:</b> ở cột thứ <code>k</code> nếu chọn Hàng trên ta cộng <code>k</code>; nếu chọn Hàng dưới ta cộng <code>k + 10</code> (tức vẫn cộng phần gốc <code>k</code> và cộng thêm <code>10</code>). Do cả 10 cột <code>k = 1..10</code> đều góp mặt mỗi cột 1 lần nên phần gốc luôn đủ trọn bộ từ <code>1</code> đến <code>10</code>.</li>
        <li>Tính tổng 10 số tự nhiên đầu tiên bằng cách ghép 5 cặp đầu – cuối: <code>1 + 2 + ··· + 10 = (1 + 10) × 10 ÷ 2 = 11 × 5 = 55</code>.</li>
        <li>Tính phần cộng thêm của 5 số thuộc Hàng dưới: <code>5 × 10 = 50</code>.</li>
        <li>Cộng hai phần lại: <code>S = 55 + 50 = 105</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng của cả 10 số được chọn là một hằng số bất biến tuyệt đối và luôn bằng <code>105</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thử chọn 2 bộ 10 số hoàn toàn khác nhau thỏa mãn đề bài để kiểm chứng: (1) Bộ thứ nhất chọn 5 cột đầu ở Hàng trên <code>{1, 2, 3, 4, 5}</code> (tổng <code>15</code>) và 5 cột cuối ở Hàng dưới <code>{16, 17, 18, 19, 20}</code> (tổng <code>90</code>) ⇒ không cặp nào chênh 10 và tổng là <code>15 + 90 = 105</code> ✓; (2) Bộ thứ hai chọn 5 cột lẻ ở Hàng trên <code>{1, 3, 5, 7, 9}</code> (tổng <code>25</code>) và 5 cột chẵn ở Hàng dưới <code>{12, 14, 16, 18, 20}</code> (tổng <code>80</code>) ⇒ tổng cũng là <code>25 + 80 = 105</code> ✓! Vậy tổng của cả 10 số được chọn bằng <b>105</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Đại số Phần bù — Tính tổng 10 số được chọn qua 10 số bị bỏ lại!):</b> Đây là một cách chứng minh đại số cực đẹp mà không cần tách <code>k + 10</code>! Gọi tập 5 số được chọn ở Hàng trên <code>{1..10}</code> là <code>A</code> (có tổng các phần tử là <code>S<sub>A</sub></code>), và gọi tập 5 số <b>không được chọn</b> ở Hàng trên là <code>B</code> (có tổng các phần tử là <code>S<sub>B</sub></code>):</p>
      <ul>
        <li>Vì <code>A</code> và <code>B</code> ghép lại vừa khít trọn bộ 10 số từ <code>1</code> đến <code>10</code>, nên tổng của cả hai nhóm bằng: <code>S<sub>A</sub> + S<sub>B</sub> = 1 + 2 + ··· + 10 = (1 + 10) × 10 ÷ 2 = 55</code>.</li>
      </ul>
      <p><b>Bước 2 (Xác định chính xác 5 số được chọn ở Hàng dưới từ nhóm bị bỏ lại <code>B</code>):</b> Theo luật cấm không có hai số nào hơn kém nhau <code>10</code> đơn vị, với cả 5 số đã chọn trong nhóm <code>A</code> ở Hàng trên, ta tuyệt đối <b>không được chọn</b> 5 số tương ứng cộng thêm <code>10</code> của chúng ở Hàng dưới! Do Hàng dưới <code>{11..20}</code> chỉ có 10 số mà đã bị cấm mất 5 số ứng với <code>A</code>, nên 5 số bắt buộc phải chọn ở Hàng dưới chính là lấy từng số của nhóm <code>B</code> cộng thêm <code>10</code>!</p>
      <div class="math-block">Tổng 5 số chọn ở Hàng dưới = S<sub>B</sub> + 5 × 10 = S<sub>B</sub> + 50<br/>⇒ Tổng cả 10 số được chọn = S<sub>A</sub> + (S<sub>B</sub> + 50) = (S<sub>A</sub> + S<sub>B</sub>) + 50 = 55 + 50 = 105</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy sự tinh tế của phép biến đổi chưa: dù <code>S<sub>A</sub></code> tăng hay giảm khi đổi cách chọn 5 số đầu, phần bù <code>S<sub>B</sub></code> sẽ tự động giảm hoặc tăng bù lại để <code>S<sub>A</sub> + S<sub>B</sub></code> luôn khóa cứng ở <code>55</code>! Cả hai cách giải đều chứng minh chặt chẽ tổng bằng <b>105</b>.</p>
    `
  });

  upgradeDetailedV26('108-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>14 cách</b> xếp cột xu cao <code>9 mm</code> không có hai xu Bạc chạm nhau. Từ <code>3s + g = 9</code>: <code>s = 0</code> có <code>1</code> cách; <code>s = 1</code> có <code>7</code> cách; <code>s = 2</code> đặt vào <code>4</code> khe của <code>3</code> xu Vàng có <code>6</code> cách; <code>s = 3</code> bị loại; tổng cộng <code>1 + 7 + 6 = 14 cách</code>.`,
    answerCalcHtml: `Xét <code>3s + g = 9</code> cấm hai xu Bạc kề nhau: <code>s = 0</code> cho <code>1</code> cách, <code>s = 1</code> cho <code>7</code> cách, <code>s = 2</code> chèn vào <code>4</code> khe cho <code>6</code> cách, <code>s = 3</code> loại; tổng <code>1 + 7 + 6 =</code> <b>14 cách</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng truy hồi khóa khối <code>F(h) = F(h − 1) + F(h − 4)</code> với <code>F(0)=1, F(1)=1, F(2)=1, F(3)=2</code>: tính lần lượt <code>F(4)=3, F(5)=4, F(6)=5, F(7)=7, F(8)=10, F(9) = 10 + 4 = 14</code> cách, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân chia đầy đủ 4 trường hợp theo số đồng xu Bạc <code>s</code> trong cột cao <code>9 mm</code>):</b> Gọi <code>s</code> là số đồng xu Bạc (dày <code>3 mm</code>) và <code>g</code> là số đồng xu Vàng (dày <code>1 mm</code>) trong cột xu cao <code>9 mm</code>. Phương trình tổng độ dày <code>3 × s + 1 × g = 9</code> (với <code>s ≥ 0, g ≥ 0</code>) cho phép <code>s</code> nhận 4 giá trị <code>0, 1, 2, 3</code>. Ta giải quyết ngay 3 trường hợp đơn giản trước:</p>
      <ul>
        <li><b>Trường hợp 1 (<code>s = 0</code> xu Bạc, <code>g = 9</code> xu Vàng):</b> cột xu chỉ gồm toàn xu Vàng <code>VVVVVVVVV</code>, hiển nhiên không có hai xu Bạc nào chạm nhau ⇒ có đúng <b><code>1</code> cách</b>.</li>
        <li><b>Trường hợp 2 (<code>s = 1</code> xu Bạc, <code>g = 6</code> xu Vàng):</b> cột xu gồm tổng cộng <code>1 + 6 = 7</code> đồng xu (7 tầng từ dưới lên trên). Vì chỉ có duy nhất <code>1</code> đồng xu Bạc nên đặt nó ở bất kỳ tầng nào trong <code>7</code> tầng cũng không thể chạm xu Bạc nào khác ⇒ có đúng <b><code>7</code> cách</b>.</li>
        <li><b>Trường hợp 4 (<code>s = 3</code> xu Bạc, <code>g = 0</code> xu Vàng):</b> không có đồng xu Vàng nào xen giữa nên cả 3 xu Bạc buộc phải đè trực tiếp lên nhau (<code>BBB</code>), vi phạm luật cấm ⇒ có <b><code>0</code> cách</b> (bị loại).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Các trường hợp <code>s = 0, 1, 3</code> đóng góp tổng cộng <code>1 + 7 + 0 = 8</code> cách hợp lệ; chỉ còn lại Trường hợp 3 (<code>s = 2</code> Bạc, <code>g = 3</code> Vàng).</p>

      <p><b>Bước 2 (Đếm Trường hợp 3 gồm <code>2</code> Bạc và <code>3</code> Vàng bằng kỹ thuật "Xếp Vàng trước – Chèn Bạc vào khe"):</b> Làm sao đếm số cách xếp <code>2</code> xu Bạc và <code>3</code> xu Vàng sao cho hai xu Bạc không nằm sát nhau mà không bị nhầm? Ta dùng phương pháp vách ngăn khe trống cực kỳ trực quan:</p>
      <ul>
        <li>Đầu tiên, đặt sẵn <code>3</code> đồng xu Vàng theo hàng từ dưới lên trên, tạo ra đúng <code>3 + 1 = 4</code> khe trống (gồm 1 khe dưới đáy, 2 khe kẹp giữa các xu Vàng, và 1 khe trên đỉnh): <code>[Khe 1] — V — [Khe 2] — V — [Khe 3] — V — [Khe 4]</code>.</li>
        <li>Để hai đồng xu Bạc <b>không nằm chồng trực tiếp lên nhau</b> (tức giữa chúng luôn có ít nhất 1 đồng xu Vàng ngăn cách), hai đồng xu Bạc bắt buộc phải được nhét vào <b><code>2</code> khe khác nhau</b> trong <code>4</code> khe trên!</li>
        <li>Số cách chọn <code>2</code> khe phân biệt trong <code>4</code> khe (không phân biệt thứ tự 2 xu Bạc giống nhau) là: <code>(4 × 3) ÷ 2 = 12 ÷ 2 = 6</code> (cách).</li>
      </ul>
      <div class="math-block">Tổng số cách xếp hợp lệ = 1 + 7 + ${frac('4 × 3', '2')} + 0 = 1 + 7 + 6 + 0 = 14 (cách)</div>
      <p>✅ <b>Chốt Bước 2:</b> Trường hợp <code>s = 2</code> đóng góp đúng <code>6</code> cách hợp lệ, nâng tổng số cách lên <code>14</code> cách.</p>

      <p><b>Bước 3 (Liệt kê tường minh cả <code>6</code> cột xu của Trường hợp 3 để kiểm tra bằng mắt):</b> Viết thứ tự các đồng xu từ đáy lên đỉnh ứng với 6 cặp khe được chọn trong <code>4</code> khe:</p>
      <ul>
        <li>Chọn cặp khe <code>(1, 2)</code> → <code>B V B V V</code>; &nbsp; cặp khe <code>(1, 3)</code> → <code>B V V B V</code>; &nbsp; cặp khe <code>(1, 4)</code> → <code>B V V V B</code>;</li>
        <li>Chọn cặp khe <code>(2, 3)</code> → <code>V B V B V</code>; &nbsp; cặp khe <code>(2, 4)</code> → <code>V B V V B</code>; &nbsp; cặp khe <code>(3, 4)</code> → <code>V V B V B</code>.</li>
        <li>Kiểm tra từng xâu trong 6 xâu trên: mỗi xâu đều có đúng hai chữ <code>B</code>, ba chữ <code>V</code> (chiều cao <code>2 × 3 + 3 × 1 = 9 mm</code>) và giữa hai chữ <code>B</code> luôn có ít nhất một chữ <code>V</code> đệm ở giữa!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ba nhóm nghiệm rời nhau (<code>1</code> cách + <code>7</code> cách + <code>6</code> cách) hoàn toàn chuẩn xác, không trùng, không sót.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại Trường hợp 3 bằng phép đếm phần bù: nếu xếp tự do <code>2</code> xu Bạc và <code>3</code> xu Vàng vào <code>5</code> vị trí không cấm gì cả thì có <code>(5 × 4) ÷ 2 = 10</code> cách; trong đó các cách vi phạm (hai xu Bạc dính chặt thành một khối đôi <code>[BB]</code> xếp chung với 3 chữ <code>V</code> gồm 4 món) có đúng <code>4</code> cách là <code>BBVVV, VBBVV, VVBBV, VVVBB</code>; lấy tổng trừ vi phạm được <code>10 − 4 = 6</code> cách hợp lệ (khớp 100%!). Vậy có tất cả <b>14</b> cách xếp cột xu cao <code>9 mm</code> hợp lệ.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tư duy Quy hoạch động "Khóa khối Vàng đỡ Bạc" <span class="m-inline">F(h) = F(h − 1) + F(h − 4)</span>):</b> Gọi <code>F(h)</code> là số cách xếp cột xu hợp lệ cao đúng <code>h (mm)</code> không có hai xu Bạc chạm nhau. Trước hết ta kiểm tra trực tiếp bằng tay các chiều cao nhỏ từ <code>1 mm</code> đến <code>4 mm</code>:</p>
      <ul>
        <li><code>F(1) = 1</code> (cột <code>V</code>); &nbsp; <code>F(2) = 1</code> (cột <code>VV</code>); &nbsp; <code>F(3) = 2</code> (cột <code>VVV</code> hoặc cột <code>B</code> đứng một mình).</li>
        <li><code>F(4) = 3</code> (gồm <code>VVVV</code>, <code>BV</code>, và <code>VB</code> — cả 3 cột đều chỉ có tối đa 1 xu Bạc nên hợp lệ hết).</li>
      </ul>
      <p><b>Bước 2 (Thiết lập công thức truy hồi cho mọi chiều cao <code>h ≥ 5</code> và tính liên tiếp lên <code>h = 9</code>):</b> Xét một cột xu hợp lệ bất kỳ cao <code>h (mm)</code> với <code>h ≥ 5</code>, nhìn từ trên đỉnh cột xuống:</p>
      <ul>
        <li><b>Nhánh 1 (Trên đỉnh cùng là xu Vàng <code>1 mm</code>):</b> vì xu Vàng được phép đặt đè lên bất kỳ đồng xu nào (dù Vàng hay Bạc), nên phần bên dưới là một cột hợp lệ tùy ý cao <code>h − 1 (mm)</code> ⇒ có <code>F(h − 1)</code> cách.</li>
        <li><b>Nhánh 2 (Trên đỉnh cùng là xu Bạc <code>3 mm</code>):</b> vì <code>h ≥ 5 &gt; 3</code> nên dưới xu Bạc này bắt buộc có đồng xu đỡ nó; do luật cấm Bạc đè Bạc, đồng xu đỡ ngay dưới nó <b>bắt buộc phải là xu Vàng <code>1 mm</code></b>! Gom cặp cố định <code>[V ở dưới, B ở trên]</code> dày <code>1 + 3 = 4 mm</code>: vì đáy của cặp này là xu Vàng nên nó đặt lên trên <i>bất kỳ</i> cột hợp lệ cao <code>h − 4 (mm)</code> nào cũng không bao giờ phạm luật ⇒ có đúng <code>F(h − 4)</code> cách!</li>
      </ul>
      <div class="math-block">F(h) = F(h − 1) + F(h − 4) &nbsp;(với mọi h ≥ 5)<br/>F(5) = 3 + 1 = 4; &nbsp; F(6) = 4 + 1 = 5; &nbsp; F(7) = 5 + 2 = 7; &nbsp; F(8) = 7 + 3 = 10; &nbsp; F(9) = 10 + 4 = 14</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn hãy đối chiếu tại <code>h = 6</code>: nếu không cấm Bạc đè Bạc (như Đề 1) thì <code>F(6) = 6</code>, còn ở đây cấm <code>BB</code> (dày <code>6 mm</code>) nên giảm đúng 1 cách còn <code>F(6) = 5</code>! Công thức truy hồi khóa khối <code>4 mm</code> cho kết quả tại <code>h = 9</code> là <b>14</b> cách, kiểm chứng chéo khớp 100% với Cách 1!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 09 (ID 109): HÌNH HỌC KHÔNG GIAN 3D & HÌNH CHIẾU (109-1 .. 109-4)
     ========================================================================= */

  upgradeDetailedV26('109-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>42 cm<sup>2</sup></b>. Khối tháp bậc thang không có hốc lõm khuất nên diện tích nhìn từ hai hướng đối diện bằng nhau: Trên và Dưới mỗi hướng <code>9 cm<sup>2</sup></code>, Trước và Sau mỗi hướng <code>6 cm<sup>2</sup></code>, Phải và Trái mỗi hướng <code>6 cm<sup>2</sup></code>; tổng <code>2 × (9 + 6 + 6) = 42 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Diện tích chiếu 3 hướng chính lần lượt là <code>S<sub>trên</sub> = 9</code>, <code>S<sub>trước</sub> = 3 + 2 + 1 = 6</code>, <code>S<sub>phải</sub> = 6</code>. Tổng diện tích toàn phần là <code>2 × (9 + 6 + 6) =</code> <b>42 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng bằng cách lấy <code>14</code> khối rời (<code>14 × 6 = 84 cm<sup>2</sup></code>) trừ đi <code>21</code> mối dán nội bộ (<code>16</code> ngang + <code>5</code> dọc, mỗi mối che <code>2 cm<sup>2</sup></code>): còn <code>84 − 42 = 42 cm<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra tính không có hốc lõm của khối tháp bậc thang để dùng định lý hình chiếu):</b> Mô hình tháp gồm <code>9 + 4 + 1 = 14</code> khối lập phương gỗ cạnh <code>1 cm</code> (mỗi mặt vuông nhỏ có diện tích <code>1 × 1 = 1 cm<sup>2</sup></code>) xếp dồn khít về góc sau-trái:</p>
      <ul>
        <li>Tầng 1 (đáy) là lưới <code>3 × 3</code>; Tầng 2 (giữa) là lưới <code>2 × 2</code> áp góc sau-trái; Tầng 3 (đỉnh) là <code>1 × 1</code> tại đúng góc sau-trái.</li>
        <li>Vì độ cao các cột gỗ giảm dần đều từ góc sau-trái ra phía trước và sang bên phải, khối gỗ hoàn toàn <b>không có giếng lõm hay khe khuất nào</b>. Do đó mọi mặt vuông lộ ra bên ngoài đều hướng thẳng về đúng 1 trong 6 phía: Trên, Dưới, Trước, Sau, Phải, Trái!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Khi không có mặt khuất, tổng diện tích các mặt quay về một hướng luôn bằng đúng diện tích hình chiếu phẳng nhìn từ hướng đó (và bằng hướng đối diện).</p>

      <p><b>Bước 2 (Tính diện tích nhìn thấy ở từng cặp hướng đối diện Trên – Dưới, Trước – Sau, Phải – Trái):</b></p>
      <ul>
        <li><b>Cặp hướng Trên &amp; Dưới:</b> mặt đáy dưới cùng là hình vuông nguyên vẹn <code>3 × 3 = 9 cm<sup>2</sup></code>. Nhìn thẳng từ trên xuống, <code>1</code> ô đỉnh tầng 3 cộng <code>4 − 1 = 3</code> ô bậc tầng 2 cộng <code>9 − 4 = 5</code> ô bậc tầng 1 ghép khít không chồng lấn thành đúng hình vuông <code>1 + 3 + 5 = 9 cm<sup>2</sup></code> ⇒ <span class="m-inline">S<sub>trên</sub> = S<sub>dưới</sub> = 9 cm<sup>2</sup></span>.</li>
        <li><b>Cặp hướng Trước &amp; Sau:</b> mặt lưng phía sau phẳng lì gồm 3 cột cao lần lượt <code>3, 2, 1</code> ô nên rộng <code>3 + 2 + 1 = 6 cm<sup>2</sup></code>. Nhìn thẳng từ phía trước vào cũng thấy đúng <code>6</code> mặt đứng tương ứng ⇒ <span class="m-inline">S<sub>trước</sub> = S<sub>sau</sub> = 6 cm<sup>2</sup></span>.</li>
        <li><b>Cặp hướng Phải &amp; Trái:</b> vách bên trái phẳng lì gồm 3 hàng cao lần lượt <code>3, 2, 1</code> ô nên rộng <code>3 + 2 + 1 = 6 cm<sup>2</sup></code>. Nhìn thẳng từ bên phải sang cũng thấy đúng <code>6</code> mặt đứng tương ứng ⇒ <span class="m-inline">S<sub>phải</sub> = S<sub>trái</sub> = 6 cm<sup>2</sup></span>.</li>
      </ul>
      <div class="math-block">S<sub>toàn phần</sub> = 2 × (S<sub>trên</sub> + S<sub>trước</sub> + S<sub>phải</sub>) = 2 × (9 + 6 + 6)</div>
      <p>✅ <b>Chốt Bước 2:</b> Ba hướng chiếu vuông góc có diện tích lần lượt là <code>9 cm<sup>2</sup></code>, <code>6 cm<sup>2</sup></code> và <code>6 cm<sup>2</sup></code>.</p>

      <p><b>Bước 3 (Thực hiện tuần tự phép cộng và phép nhân đôi cho đủ 6 hướng):</b></p>
      <ul>
        <li>Tính tổng diện tích của 3 hướng chiếu đại diện: <code>9 + 6 + 6 = 15 + 6 = 21</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Nhân với <code>2</code> để tính đủ cả 6 hướng bên ngoài (tính cả mặt đáy theo đúng yêu cầu đề bài): <code>2 × 21 = 42</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng diện tích toàn phần cần sơn của khối tháp là <code>42 cm<sup>2</sup></code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng độc lập bằng cách tách diện tích xung quanh từng tầng cộng hai mặt ngang: diện tích vách đứng xung quanh Tầng 1 (hình vuông cạnh <code>3 cm</code> cao <code>1 cm</code>) là <code>4 × 3 = 12 cm<sup>2</sup></code>; vách đứng xung quanh Tầng 2 (cạnh <code>2 cm</code>) là <code>4 × 2 = 8 cm<sup>2</sup></code>; vách đứng xung quanh Tầng 3 (cạnh <code>1 cm</code>) là <code>4 × 1 = 4 cm<sup>2</sup></code>; cộng thêm tổng các mặt hướng lên trên (<code>9 cm<sup>2</sup></code>) và mặt đáy dưới (<code>9 cm<sup>2</sup></code>) được <code>(12 + 8 + 4) + 9 + 9 = 24 + 18 = 42 cm<sup>2</sup></code> (khớp 100%!). Vậy diện tích toàn phần của khối gỗ là <b>42</b> cm<sup>2</sup>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tính tổng diện tích <code>14</code> khối rời và áp dụng quy tắc "1 mối dán làm mất 2 mặt"):</b> Mỗi khối lập phương gỗ cạnh <code>1 cm</code> khi để rời có <code>6</code> mặt vuông, diện tích <code>6 cm<sup>2</sup></code>. Vậy khi cả <code>14</code> khối gỗ còn để rời trên bàn chưa dán vào nhau, tổng diện tích tất cả các mặt của chúng là <code>14 × 6 = 84 cm<sup>2</sup></code>. Cứ mỗi lần ta bôi keo áp khít mặt của hai khối nhỏ cạnh nhau (gọi là <code>1 mối dán</code>), cả hai mặt gỗ áp vào nhau đều bị giấu kín vào bên trong nên diện tích bề mặt giảm đi đúng <b><code>2 cm<sup>2</sup></code></b>!</p>
      <p><b>Bước 2 (Đếm rành mạch số mối dán ngang trong từng tầng và số mối dán dọc giữa các tầng):</b></p>
      <ul>
        <li><b>Mối dán ngang trong nội bộ từng tầng:</b> ở Tầng 1 (bảng <code>3 × 3</code>), mỗi hàng trong 3 hàng có <code>2</code> khe dán (<code>3 × 2 = 6</code>) và mỗi cột trong 3 cột có <code>2</code> khe dán (<code>3 × 2 = 6</code>), tổng cộng <code>6 + 6 = 12</code> mối dán; ở Tầng 2 (bảng <code>2 × 2</code>) có <code>2 + 2 = 4</code> mối dán; ở Tầng 3 (<code>1 × 1</code>) chỉ có 1 khối lẻ nên có <code>0</code> mối dán.</li>
        <li><b>Mối dán dọc giữa hai tầng chồng lên nhau:</b> <code>4</code> khối của Tầng 2 đặt đè lên mặt trên Tầng 1 tạo ra đúng <code>4</code> mối dán; <code>1</code> khối của Tầng 3 đặt đè lên Tầng 2 tạo ra thêm <code>1</code> mối dán.</li>
      </ul>
      <div class="math-block">Tổng số mối dán = (12 + 4 + 0) + (4 + 1) = 16 + 5 = 21 (mối dán)<br/>S<sub>toàn phần</sub> = 84 − (2 × 21) = 84 − 42 = 42 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp trừ mặt dán có ưu điểm tuyệt đối là vẫn luôn đúng kể cả khi vật thể có hang hốc phức tạp bên trong! Kết quả <code>84 − 42 =</code> <b>42</b> cm<sup>2</sup> kiểm chứng chéo khớp 100% với phương pháp hình chiếu 3 hướng ở Cách 1.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Phân tách toàn bộ bề mặt thành nhóm "Vách thẳng đứng" và nhóm "Mặt nằm ngang"):</b> Một cách đếm không bao giờ nhầm của học sinh giỏi Hình học Lớp 6 là cắt mô hình theo từng tầng nằm ngang (mỗi tầng dày <code>1 cm</code>) rồi tính riêng phần vách đứng xung quanh và phần mặt phẳng nằm ngang:</p>
      <ul>
        <li><b>Nhóm 1 — Diện tích vách đứng xung quanh từng tầng:</b> Tầng 1 là hộp vuông đáy <code>3 cm × 3 cm</code> cao <code>1 cm</code>, không có khối nào che vách bên của nó nên diện tích xung quanh Tầng 1 bằng chu vi đáy nhân chiều cao: <code>(4 × 3) × 1 = 12 cm<sup>2</sup></code>. Tương tự, vách đứng xung quanh Tầng 2 (<code>2 cm × 2 cm</code>) hoàn toàn lộ ra ngoài rộng <code>(4 × 2) × 1 = 8 cm<sup>2</sup></code>; vách đứng xung quanh Tầng 3 (<code>1 cm × 1 cm</code>) rộng <code>(4 × 1) × 1 = 4 cm<sup>2</sup></code>.</li>
        <li><b>Nhóm 2 — Diện tích các mặt nằm ngang (ngửa lên Trên và úp xuống Dưới):</b> mặt đáy úp xuống dưới là bảng <code>3 × 3 = 9 cm<sup>2</sup></code>. Các mặt ngửa lên trời gồm bậc thềm Tầng 1 (<code>9 − 4 = 5 cm<sup>2</sup></code>), bậc thềm Tầng 2 (<code>4 − 1 = 3 cm<sup>2</sup></code>) và mặt đỉnh Tầng 3 (<code>1 cm<sup>2</sup></code>), cộng lại <code>5 + 3 + 1 = 9 cm<sup>2</sup></code>.</li>
      </ul>
      <p><b>Bước 2 (Tổng hợp diện tích toàn phần từ hai nhóm mặt rời nhau):</b></p>
      <div class="math-block">S<sub>vách đứng</sub> = 12 + 8 + 4 = 24 (cm<sup>2</sup>) ; &nbsp;&nbsp; S<sub>mặt ngang</sub> = 9 + 9 = 18 (cm<sup>2</sup>)<br/>S<sub>toàn phần</sub> = 24 + 18 = 42 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả ba cách tiếp cận độc lập (Chiếu 3 hướng <code>2 × 21 = 42</code>, Bảo toàn mặt dán <code>84 − 42 = 42</code>, và Tách chu vi tầng <code>24 + 18 = 42</code>) đều hội tụ chính xác tại đáp số <b>42</b> cm<sup>2</sup>!</p>
    `
  });

  upgradeDetailedV26('109-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>58 cm<sup>2</sup></b>. Khối đặc <code>3 × 3 × 3</code> ban đầu rộng <code>54 cm<sup>2</sup></code>; tháo 1 khối góc giữ nguyên diện tích (<code>+0</code>), còn tháo 1 khối tâm mặt trên lộ thêm <code>4</code> vách giếng (<code>+4</code>), cho tổng diện tích <code>54 + 4 = 58 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Diện tích ban đầu là <code>6 × 9 = 54 cm<sup>2</sup></code>. Khoét góc đổi <code>0 cm<sup>2</sup></code>, khoét tâm mặt đổi <code>+4 cm<sup>2</sup></code>; diện tích còn lại là <code>54 + 4 =</code> <b>58 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng bằng hình chiếu: nhìn từ 6 hướng ngoài vẫn thấy đủ <code>6 × 9 = 54 cm<sup>2</sup></code>, cộng thêm <code>4</code> vách đứng bên trong giếng lõm tâm mặt trên bị che khuất được <code>54 + 4 = 58 cm<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính diện tích toàn phần ban đầu và kiểm tra 2 khối tháo bỏ không chung mặt nào):</b></p>
      <ul>
        <li>Khối lập phương đặc ban đầu có kích thước <code>3 cm × 3 cm × 3 cm</code>, gồm <code>6</code> mặt ngoài đều là hình vuông cạnh <code>3 cm</code> (diện tích mỗi mặt <code>3 × 3 = 9 cm<sup>2</sup></code>). Vậy diện tích toàn phần ban đầu là: <code>6 × 9 = 54</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Kiểm tra vị trí trên tầng trên cùng (lưới <code>3 × 3</code>): khối ở <i>đỉnh góc trên-trước-phải</i> nằm ở ô góc <code>(3, 3)</code>, còn khối ở <i>chính giữa tâm mặt trên</i> nằm ở ô tâm <code>(2, 2)</code>. Hai ô này nằm chéo góc nhau nên chỉ chạm nhau tại 1 cạnh dọc, hoàn toàn <b>không có mặt vuông nào áp chung vào nhau</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Nhờ hai khối tháo ra không chung mặt nào, độ thay đổi diện tích ở hai chỗ hoàn toàn độc lập và cộng trực tiếp được vào <code>54 cm<sup>2</sup></code>.</p>

      <p><b>Bước 2 (Phân tích cán cân "Mất mặt ngoài cũ – Lộ mặt trong mới" cho từng khối <code>1 × 1 × 1</code>):</b> Mỗi khối nhỏ <code>1 × 1 × 1</code> luôn có tổng cộng <code>6</code> mặt vuông (mỗi mặt <code>1 cm<sup>2</sup></code>). Nếu trước khi tháo nó có <code>a</code> mặt lộ ra ngoài, thì chắc chắn <code>6 − a</code> mặt còn lại của nó đang áp khít vào ruột khối lớn; khi nhấc khối nhỏ đó đi, ta mất <code>a</code> mặt cũ nhưng làm lộ mới đúng <code>6 − a</code> mặt trong!</p>
      <ul>
        <li><b>Vị trí 1 — Tháo khối ở đỉnh góc trên-trước-phải:</b> lúc chưa tháo, khối góc có <code>3</code> mặt lộ ra ngoài (mặt trên, mặt trước, mặt phải) và <code>3</code> mặt áp vào trong. Khi tháo ra, diện tích mất đi <code>3 cm<sup>2</sup></code> nhưng lộ mới đúng <code>3 cm<sup>2</sup></code> ở hốc góc ⇒ Độ biến thiên diện tích là <code>−3 + 3 = 0</code> (<code>cm<sup>2</sup></code> — bất biến khoét góc!).</li>
        <li><b>Vị trí 2 — Tháo khối ở chính giữa tâm mặt trên:</b> lúc chưa tháo, khối tâm mặt chỉ có đúng <code>1</code> mặt lộ ra ngoài (ô nắp trên) và có tới <code>5</code> mặt áp vào xung quanh (4 mặt bên + 1 mặt đáy). Khi nhấc nó lên tạo thành chiếc giếng sâu <code>1 cm</code>, ta chỉ mất <code>1 cm<sup>2</sup></code> nắp trên nhưng lộ mới tới <code>5 cm<sup>2</sup></code> (gồm <code>1</code> đáy giếng và <code>4</code> vách thành giếng) ⇒ Độ biến thiên diện tích là <code>−1 + 5 = +4</code> (<code>cm<sup>2</sup></code>)!</li>
      </ul>
      <div class="math-block">S<sub>mới</sub> = S<sub>ban đầu</sub> + ΔS<sub>góc</sub> + ΔS<sub>tâm mặt</sub> = 54 + (−3 + 3) + (−1 + 5) = 54 + 0 + 4 = 58 (cm<sup>2</sup>)</div>
      <p>✅ <b>Chốt Bước 2:</b> Khoét khối góc giữ nguyên diện tích (<code>+0</code>), còn khoét khối tâm mặt làm diện tích toàn phần <b>tăng thêm</b> <code>4 cm<sup>2</sup></code>!</p>

      <p><b>Bước 3 (Thực hiện phép cộng chi tiết ra diện tích của vật thể 25 khối còn lại):</b></p>
      <ul>
        <li>Sau khi khoét khối góc thứ nhất, diện tích vật thể 26 khối là: <code>54 + 0 = 54</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Sau khi khoét tiếp khối tâm mặt thứ hai, diện tích vật thể 25 khối là: <code>54 + 4 = 58</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Vật thể 25 khối còn lại có diện tích toàn phần bằng <code>58 cm<sup>2</sup></code> (lớn hơn cả khối đặc 27 khối ban đầu!).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đếm trực tiếp từng mặt của vật thể 25 khối: Mặt Đáy dưới nguyên vẹn <code>9 cm<sup>2</sup></code>; Mặt Sau nguyên vẹn <code>9 cm<sup>2</sup></code>; Mặt Trái nguyên vẹn <code>9 cm<sup>2</sup></code>; Mặt Trước mất 1 ô góc phải còn <code>8</code> ô ngoài + <code>1</code> ô lùi trong hốc góc + <code>1</code> vách sau của giếng = <code>10 cm<sup>2</sup></code>; Mặt Phải tương tự có <code>8 + 1 + 1 = 10 cm<sup>2</sup></code>; các mặt còn lại gồm 2 vách giếng còn lại (<code>2 cm<sup>2</sup></code>) và tổng mặt hướng lên trên (<code>7</code> ô mặt trên + <code>1</code> đáy góc + <code>1</code> đáy giếng = <code>9 cm<sup>2</sup></code>). Cộng hết: <code>9 + 9 + 9 + 10 + 10 + 2 + 9 = 58 cm<sup>2</sup></code> ✓! Kết luận diện tích toàn phần bằng <b>58</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Dùng phương pháp Hình chiếu 6 hướng ngoài kết hợp cộng phần vách khuất trong hốc lõm):</b> Một kỹ thuật cực kỳ tổng quát để tính diện tích toàn phần mọi khối 3D có hốc lõm là tách toàn bộ các mặt vuông thành hai nhóm: <i>nhóm nhìn thấy trực tiếp khi chiếu thẳng từ 6 phía bên ngoài</i> và <i>nhóm bị thành vách che khuất bên trong hốc lõm</i>.</p>
      <p><b>Bước 2 (Tính diện tích nhìn thấy từ 6 hướng ngoài và đếm đúng số mặt bị che khuất):</b></p>
      <ul>
        <li><b>Nhìn thẳng từ 6 hướng bên ngoài (Trên, Dưới, Trước, Sau, Trái, Phải):</b> ở vết khoét góc, 3 mặt lõm ở hốc góc lần lượt quay thẳng ra Trên, Trước, Phải lắp vừa khít chỗ trống của 3 mặt góc vừa mất; ở vết khoét tâm mặt trên, đáy giếng quay thẳng lên Trên lắp vừa khít chỗ trống của ô nắp trên! Vì vậy hình chiếu nhìn từ cả 6 hướng đều vẫn là hình vuông <code>3 × 3 = 9 cm<sup>2</sup></code> đầy đặn, góp <code>6 × 9 = 54 cm<sup>2</sup></code>.</li>
        <li><b>Đếm các mặt bị che khuất khỏi tầm nhìn từ bên ngoài:</b> hốc ở góc mở thông ra ngoài nên không có mặt nào bị khuất; riêng chiếc giếng sâu <code>1 cm</code> ở chính giữa mặt trên bị vòng thành xung quanh che khuất đúng <b><code>4</code> vách thẳng đứng</b> (Bắc, Nam, Đông, Tây của lòng giếng, mỗi vách rộng <code>1 × 1 = 1 cm<sup>2</sup></code>)!</li>
      </ul>
      <div class="math-block">S<sub>toàn phần</sub> = S<sub>6 hình chiếu ngoài</sub> + S<sub>vách khuất trong giếng</sub> = (6 × 9) + (4 × 1) = 54 + 4 = 58 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể kiểm chứng bằng công thức mối dán: khối <code>3 × 3 × 3</code> ban đầu có <code>54</code> mối dán; tháo khối góc (dính 3 mặt) mất 3 mối dán, tháo khối tâm mặt (dính 5 mặt, không chạm mặt khối góc) mất 5 mối dán, còn <code>54 − 8 = 46</code> mối dán trên <code>25</code> khối, cho <code>25 × 6 − 2 × 46 = 150 − 92 =</code> <b>58</b> cm<sup>2</sup> — cả ba cách khớp nhau 100%!</p>
    `
  });

  upgradeDetailedV26('109-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>8 khối</b>. Trên lưới <code>3 × 3</code> với hình chiếu Trước và Phải đều là <code>(3, 2, 1)</code>, điền kịch trần mỗi ô cho nhiều nhất <code>M = 14</code> khối, còn đặt trên đường chéo cho ít nhất <code>m = 6</code> khối; hiệu <code>M − m = 8 khối</code>.`,
    answerCalcHtml: `Số khối nhiều nhất trên lưới <code>3 × 3</code> là <code>M = (3+2+1) + (2+2+1) + (1+1+1) = 14</code>. Số khối ít nhất là <code>m = 3 + 2 + 1 = 6</code>; hiệu <code>M − m = 14 − 6 =</code> <b>8 khối</b>.`,
    answerVerifyHtml: `Kiểm chứng hai bảng độ cao <code>[[3,2,1],[2,2,1],[1,1,1]]</code> (tổng <code>14</code>) và <code>[[3,0,0],[0,2,0],[0,0,1]]</code> (tổng <code>6</code>): cả hai đều có cực đại từng cột và từng hàng đúng bằng <code>(3, 2, 1)</code>, hiệu bằng <code>8</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Mã hóa mô hình khối gỗ 3D thành bảng số độ cao <code>3 × 3</code> từ gốc):</b> Thay vì phải vẽ phối cảnh không gian dễ rối mắt, ta biểu diễn mặt bàn lưới <code>3 × 3</code> bằng một bảng gồm <code>3</code> hàng (Hàng 1 ở sau cùng, Hàng 2 ở giữa, Hàng 3 ở trước mặt) và <code>3</code> cột (Cột 1 bên trái, Cột 2 ở giữa, Cột 3 bên phải), trong mỗi ô ghi số khối lập phương xếp chồng thẳng đứng tại ô đó:</p>
      <ul>
        <li>Khi nhìn thẳng từ <b>Phía Trước</b> vào một cột, các cột khối cao hơn sẽ che lấp các cột thấp hơn cùng cột đó, nên độ cao nhìn thấy chính là <b>số lớn nhất trong cột đó</b>. Theo đề bài, số lớn nhất của Cột 1, Cột 2, Cột 3 lần lượt phải bằng <code>3, 2, 1</code>.</li>
        <li>Tương tự, khi nhìn thẳng từ <b>Bên Phải</b> sang một hàng, độ cao nhìn thấy là <b>số lớn nhất trong hàng đó</b>. Theo đề bài, số lớn nhất của Hàng 1, Hàng 2, Hàng 3 cũng lần lượt phải bằng <code>3, 2, 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bảng số tự nhiên <code>3 × 3</code> hợp lệ khi và chỉ khi giá trị lớn nhất trên 3 cột là <code>(3, 2, 1)</code> và trên 3 hàng là <code>(3, 2, 1)</code>.</p>

      <p><b>Bước 2 (Xây dựng bảng đầy nhất để tìm số khối cực đại <code>M</code>):</b> Xét ô nằm tại giao của Hàng có trần độ cao <code>R</code> và Cột có trần độ cao <code>C</code>. Số khối tại ô này không được vượt quá <code>R</code> (để không làm hỏng hình chiếu Phải) và cũng không được vượt quá <code>C</code> (để không làm hỏng hình chiếu Trước), nên tối đa chỉ đặt được <code>min(R, C)</code> (số nhỏ hơn trong hai số <code>R</code> và <code>C</code>):</p>
      <ul>
        <li><b>Điền tối đa Hàng 1 (trần <code>3</code>)</b> giao với 3 cột trần <code>(3, 2, 1)</code>: điền được <code>3, 2, 1</code> ⇒ tổng Hàng 1 là <code>3 + 2 + 1 = 6</code> khối.</li>
        <li><b>Điền tối đa Hàng 2 (trần <code>2</code>)</b> giao với 3 cột trần <code>(3, 2, 1)</code>: điền được <code>2, 2, 1</code> ⇒ tổng Hàng 2 là <code>2 + 2 + 1 = 5</code> khối.</li>
        <li><b>Điền tối đa Hàng 3 (trần <code>1</code>)</b> giao với 3 cột trần <code>(3, 2, 1)</code>: điền được <code>1, 1, 1</code> ⇒ tổng Hàng 3 là <code>1 + 1 + 1 = 3</code> khối.</li>
        <li>Kiểm tra lại bảng vừa điền: cực đại 3 cột đúng là <code>(3, 2, 1)</code> và cực đại 3 hàng đúng là <code>(3, 2, 1)</code>! Vậy tổng số khối nhiều nhất là <code>M = 6 + 5 + 3 = 14</code> (khối).</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Số khối lập phương nhiều nhất có thể dùng là <code>M = 14</code> khối.</p>

      <p><b>Bước 3 (Chứng minh chặn dưới và chỉ ra cách xếp đạt số khối cực tiểu <code>m</code>, rồi tính hiệu <code>M − m</code>):</b></p>
      <ul>
        <li><b>Đánh giá cận dưới của <code>m</code>:</b> ba cột Cột 1, Cột 2, Cột 3 là ba vùng ô hoàn toàn rời nhau. Để Cột 1 có ô cao tới <code>3</code> thì riêng Cột 1 phải có ít nhất <code>3</code> khối; để Cột 2 có ô cao <code>2</code> thì riêng Cột 2 phải có ít nhất <code>2</code> khối; để Cột 3 có ô cao <code>1</code> thì riêng Cột 3 phải có ít nhất <code>1</code> khối. Cộng lại, mọi mô hình hợp lệ bắt buộc dùng ít nhất <code>m ≥ 3 + 2 + 1 = 6</code> khối!</li>
        <li><b>Chỉ ra bảng thực tế dùng đúng <code>6</code> khối:</b> đặt <code>3</code> khối tại ô <code>(Hàng 1, Cột 1)</code>, đặt <code>2</code> khối tại ô <code>(Hàng 2, Cột 2)</code>, đặt <code>1</code> khối tại ô <code>(Hàng 3, Cột 3)</code>, còn tất cả <code>6</code> ô ngoài đường chéo đều để trống (<code>0</code> khối)! Khi đó mỗi cột và mỗi hàng đều có đúng một chồng gạch đạt chuẩn <code>(3, 2, 1)</code>, nên <code>m = 6</code> khối.</li>
      </ul>
      <div class="math-block">M = 14 (khối) ; &nbsp;&nbsp; m = 6 (khối) &nbsp;⇒&nbsp; Hiệu M − m = 14 − 6 = 8 (khối)</div>
      <p>✅ <b>Chốt Bước 3:</b> Số khối ít nhất là <code>m = 6</code> khối và hiệu cần tìm là <code>M − m = 8</code> khối.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu trực tiếp hai mô hình: mô hình đầy <code>14</code> khối (chính là tháp bậc thang ở Đề 1!) và mô hình thưa <code>6</code> khối (chỉ giữ 3 trụ trên đường chéo chính). Cả hai mô hình đều không có khối nào lơ lửng, cùng cho bóng chiếu Trước là <code>(3, 2, 1)</code> và bóng chiếu Phải là <code>(3, 2, 1)</code> ✓. Hiệu số khối giữa hai mô hình cực trị là <code>14 − 6 =</code> <b>8</b> khối.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tư duy trực tiếp trên "Số khối núp bóng có thể rút bỏ" mà không cần tính tổng riêng):</b> Xuất phát từ cấu hình đặc tối đa trên lưới <code>3 × 3</code> nơi mỗi ô tại Hàng <code>i</code> (trần <code>4 − i</code>) và Cột <code>j</code> (trần <code>4 − j</code>) đều được xếp kịch trần cho phép là <code>min(Hàng i, Cột j)</code>:</p>
      <ul>
        <li>Hàng 1 có các chồng cao <code>[3, 2, 1]</code>; Hàng 2 có các chồng cao <code>[2, 2, 1]</code>; Hàng 3 có các chồng cao <code>[1, 1, 1]</code>.</li>
        <li>Nhận xét rằng hiệu <code>M − m</code> chính là <b>số lượng khối lập phương tối đa có thể rút bỏ đi</b> khỏi cấu hình đầy mà không làm sụt bất kỳ cột bóng nào trên cả hai hình chiếu Trước và Phải!</li>
      </ul>
      <p><b>Bước 2 (Giữ cố định 3 trụ cột chủ lực trên đường chéo và đếm phần núp bóng bị rút sạch):</b> Ba trụ nằm trên đường chéo chính là ô <code>(1, 1)</code> cao <code>3</code>, ô <code>(2, 2)</code> cao <code>2</code>, và ô <code>(3, 3)</code> cao <code>1</code> đã một mình gánh đủ độ cao <code>(3, 2, 1)</code> cho cả 3 hàng lẫn 3 cột! Vì không thể rút bớt dù chỉ 1 khối nào trên 3 cột có tổng tối thiểu <code>3 + 2 + 1 = 6</code> này, phần rút bỏ tối đa chính là toàn bộ <code>6</code> ô nằm ngoài đường chéo đang "núp bóng" đằng sau 3 trụ đó:</p>
      <div class="math-block">Số khối núp bóng rút được = (2 + 1) ở Hàng 1 + (2 + 1) ở Hàng 2 + (1 + 1) ở Hàng 3<br/>M − m = 3 + 3 + 2 = 8 (khối)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể ghép hai cột cao <code>2</code> về ô <code>(1, 2)</code> và <code>(2, 1)</code> hay đảo vị trí giữa các hàng/cột cùng độ cao, nhưng tổng số khối giữ lại ít nhất vẫn luôn là <code>max(tổng chiếu Trước, tổng chiếu Phải) = max(6, 6) = 6</code> khối, còn tổng tối đa luôn là <code>14</code> khối. Kiểm chứng chéo khẳng định <code>M − m =</code> <b>8</b> khối!</p>
    `
  });

  upgradeDetailedV26('109-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>120 cm<sup>2</sup></b>. Sáu mặt ngoài cạnh <code>4 cm</code> bị đục cửa vuông <code>2 × 2</code> còn <code>6 × 12 = 72 cm<sup>2</sup></code>; bên trong có <code>6</code> cổ hầm sâu <code>1 cm</code> nối vào buồng trung tâm (mỗi cổ hầm <code>8 cm<sup>2</sup></code>) góp thêm <code>48 cm<sup>2</sup></code>, tổng <code>72 + 48 = 120 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Diện tích 6 mặt ngoài còn lại là <code>6 × 12 = 72 cm<sup>2</sup></code>. Diện tích vách trong của 6 cổ hầm là <code>6 × 8 = 48 cm<sup>2</sup></code>; tổng <code>72 + 48 =</code> <b>120 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng theo khối đơn vị: còn lại <code>32</code> khối nhỏ (<code>192 cm<sup>2</sup></code>) gắn dọc <code>12</code> cạnh qua <code>36</code> mối dán; diện tích bề mặt lộ ra là <code>192 − 72 = 120 cm<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính chính xác phần diện tích bề mặt còn lại trên cả 6 mặt bên ngoài):</b> Đây là bài toán không gian 3D rất nổi tiếng mà học sinh dễ tính thừa nếu cộng ngây thơ diện tích 3 đường hầm <code>2 × 2 × 4</code> (vì 3 đường hầm đâm xuyên cắt trùng nhau tại buồng trung tâm <code>2 × 2 × 2</code> ở chính giữa!). Để không bao giờ đếm trùng, ta tách rạch ròi <b>phần mặt ngoài</b> và <b>phần vách hầm bên trong</b>:</p>
      <ul>
        <li>Mỗi mặt ngoài của khối lập phương <code>4 cm × 4 cm × 4 cm</code> ban đầu là hình vuông diện tích <code>4 × 4 = 16 cm<sup>2</sup></code>.</li>
        <li>Mỗi mặt ngoài bị mũi khoan đục thủng đúng <code>1</code> cửa sổ hình vuông chính tâm kích thước <code>2 cm × 2 cm</code> (diện tích lỗ trống không còn gỗ là <code>2 × 2 = 4 cm<sup>2</sup></code>).</li>
        <li>Vậy diện tích gỗ còn lại trên mỗi mặt ngoài là <code>16 − 4 = 12 cm<sup>2</sup></code> (hình vành khuyên vuông gồm 12 ô nhỏ), nhân cho <code>6</code> mặt ngoài được: <span class="m-inline">S<sub>ngoài</sub> = 6 × 12 = 72</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Toàn bộ 6 mặt bên ngoài của khối khung có tổng diện tích là <code>72 cm<sup>2</sup></code>.</p>

      <p><b>Bước 2 (Chia không gian rỗng bên trong thành buồng trung tâm và 6 đoạn "cổ hầm" sâu <code>1 cm</code> không chồng lấn):</b> Hãy nhìn dọc theo một trục khoan dài <code>4 cm</code> từ mặt Trước ra mặt Sau:</p>
      <ul>
        <li>Ở chính giữa tâm khối <code>4 × 4 × 4</code> là một <b>buồng rỗng giao nhau kích thước <code>2 cm × 2 cm × 2 cm</code></b> nơi cả 3 đường hầm cùng đi qua (6 mặt của buồng <code>2 × 2 × 2</code> này toàn là không khí thông thẳng ra 6 cửa hầm nên không có vách gỗ nào!).</li>
        <li>Phần chiều dài <code>4 cm</code> trừ đi <code>2 cm</code> buồng trung tâm còn lại <code>4 − 2 = 2 cm</code> chia đều cho hai đầu trước và sau, nghĩa là từ mỗi cửa sổ trên mặt ngoài đi vào tới buồng trung tâm là một <b>đoạn cổ hầm sâu đúng <code>(4 − 2) ÷ 2 = 1 cm</code></b>!</li>
        <li>Có <code>6</code> cửa sổ trên 6 mặt ngoài tương ứng với <b><code>6</code> đoạn cổ hầm hoàn toàn tách rời nhau</b>. Mỗi đoạn cổ hầm là ống hộp chữ nhật có tiết diện vuông <code>2 cm × 2 cm</code> và chiều sâu <code>1 cm</code>, nên thành xung quanh của mỗi cổ hầm gồm <code>4</code> vách gỗ hình chữ nhật kích thước <code>2 cm × 1 cm</code>:</li>
      </ul>
      <div class="math-block">S<sub>1 cổ hầm</sub> = 4 × (2 × 1) = 8 (cm<sup>2</sup>) &nbsp;⇒&nbsp; S<sub>trong</sub> = 6 × 8 = 48 (cm<sup>2</sup>)</div>
      <p>✅ <b>Chốt Bước 2:</b> Toàn bộ hệ thống vách bên trong lòng các đường hầm có diện tích là <code>48 cm<sup>2</sup></code>.</p>

      <p><b>Bước 3 (Cộng diện tích mặt ngoài và diện tích vách trong để ra tổng diện tích toàn phần):</b></p>
      <ul>
        <li>Cộng hai phần bề mặt hoàn toàn rời nhau từ Bước 1 và Bước 2: <span class="m-inline">S<sub>toàn phần</sub> = S<sub>ngoài</sub> + S<sub>trong</sub> = 72 + 48 = 120</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng diện tích toàn phần của khối khung còn lại bằng <code>120 cm<sup>2</sup></code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng độc lập bằng phương pháp đếm khối đơn vị <code>1 × 1 × 1</code> và mối dán: trong <code>4 × 4 × 4 = 64</code> khối nhỏ ban đầu, mũi khoan lấy đi <code>2 × 2 × 2 = 8</code> khối ở buồng tâm và <code>6 × (2 × 2 × 1) = 24</code> khối ở 6 cửa hầm (tổng lấy đi <code>8 + 24 = 32</code> khối), để lại đúng <code>64 − 32 = 32</code> khối nhỏ tạo thành 12 thanh cạnh của khung lập phương! Dọc mỗi cạnh trong 12 cạnh có 4 khối nối liền qua <code>3</code> mối dán (tổng cộng có đúng <code>12 × 3 = 36</code> mối dán nội bộ, mỗi mối che <code>2 cm<sup>2</sup></code>), nên diện tích toàn phần bằng <code>32 × 6 − 36 × 2 = 192 − 72 = 120 cm<sup>2</sup></code> (khớp tuyệt đối 100%!). Vậy tổng diện tích toàn phần là <b>120</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tách khung xương còn lại thành <code>8</code> khối góc và <code>24</code> khối cạnh để đếm trực tiếp số mặt lộ ra!):</b> Chia khối lập phương <code>4 × 4 × 4</code> (<code>64</code> khối nhỏ <code>1 × 1 × 1</code>) theo đúng 4 loại vị trí chuẩn của Hình học Không gian Lớp 6:</p>
      <ul>
        <li><b><code>8</code> khối ở tâm ruột (<code>2 × 2 × 2</code>)</b> và <b><code>24</code> khối ở tâm 6 mặt (<code>6 × 4</code>)</b> chính là toàn bộ <code>8 + 24 = 32</code> khối nằm trên đường đi của 3 mũi khoan chữ thập nên đã bị khoan bay mất hoàn toàn!</li>
        <li>Khung xương còn lại gồm đúng <code>32</code> khối: bao gồm <b><code>8</code> khối ở 8 đỉnh góc</b> và <b><code>24</code> khối nằm trên 12 cạnh</b> (mỗi cạnh có <code>2</code> khối nằm kẹp giữa 2 khối góc).</li>
      </ul>
      <p><b>Bước 2 (Đếm số mặt lộ ra của từng khối góc và từng khối cạnh — Đối xứng đều tăm tắp!):</b></p>
      <ul>
        <li><b>Xét 1 khối ở đỉnh góc (có <code>8</code> khối như vậy):</b> nó có <code>3</code> mặt lộ ra ở góc ngoài, còn <code>3</code> mặt trong áp khít vào 3 khối cạnh đi ra từ đỉnh đó (không mặt nào chạm đường hầm) ⇒ mỗi khối góc lộ đúng <b><code>3</code> mặt</b> (<code>1 cm<sup>2</sup></code>/mặt), đóng góp <code>8 × 3 = 24 cm<sup>2</sup></code>.</li>
        <li><b>Xét 1 khối nằm trên cạnh (có <code>24</code> khối như vậy):</b> hai đầu của nó áp vào 1 khối góc và 1 khối cạnh kế bên (mất <code>2</code> mặt dán), còn <code>4</code> mặt xung quanh nó gồm <code>2</code> mặt quay ra ngoài cạnh hộp và <code>2</code> mặt quay thẳng vào lòng cổ hầm vừa bị khoan rỗng! Vậy mỗi khối cạnh lộ đúng <code>6 − 2 =</code> <b><code>4</code> mặt</b>, đóng góp <code>24 × 4 = 96 cm<sup>2</sup></code>!</li>
      </ul>
      <div class="math-block">S<sub>toàn phần</sub> = (8 khối góc × 3 mặt) + (24 khối cạnh × 4 mặt) = 24 + 96 = 120 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy vẻ đẹp đối xứng chưa: <code>8</code> khối góc mỗi khối 3 mặt ngoài (<code>24</code>), <code>24</code> khối cạnh mỗi khối 2 mặt ngoài (<code>48</code>, cộng lại mặt ngoài đúng bằng <code>24 + 48 = 72 cm<sup>2</sup></code>!) và 2 mặt trong hầm (<code>48 cm<sup>2</sup></code>), tổng cộng <b>120</b> cm<sup>2</sup> khớp tuyệt đối với Cách 1!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 10 (ID 110): HÌNH KHAI TRIỂN 2D ⇄ LẬP PHƯƠNG 3D & LĂN XÚC XẮC (110-1 .. 110-4)
     ========================================================================= */

  upgradeDetailedV26('110-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>465</b>. Đặt cố định ô <code>[3]</code> làm Mặt Đáy, gập dãy ngang <code>[3]–[4]–[5]</code> cho <code>[4]</code> ở Mặt Phải và <code>[5]</code> ở Mặt Trên đối diện <code>[3]</code> (<code>c = 5</code>); ô <code>[6]</code> ở Mặt Trước đối diện Mặt Sau <code>[2]</code> (<code>b = 6</code>), còn <code>[1]</code> ở Mặt Trái đối diện <code>[4]</code> (<code>a = 4</code>).`,
    answerCalcHtml: `Xác định 3 cặp mặt đối diện: <code>1</code> đối diện <code>4</code> (<code>a = 4</code>), <code>2</code> đối diện <code>6</code> (<code>b = 6</code>), và <code>3</code> đối diện <code>5</code> (<code>c = 5</code>). Ghép theo thứ tự <code>abc</code> thu được số <b>465</b>.`,
    answerVerifyHtml: `Kiểm chứng trên 6 mặt lập phương <code>(Đáy=3, Trên=5, Trước=6, Sau=2, Trái=1, Phải=4)</code>: đủ cả 6 mặt từ <code>1</code> đến <code>6</code> không đè trùng lên nhau, ba chữ số <code>a, b, c</code> ghép lại đúng là <code>465</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dùng dãy 3 ô thẳng hàng trên Hàng 2 để khóa ngay cặp đối diện đầu tiên <code>3 ↔ 5</code>):</b> Để gấp một tấm bìa phẳng 2D thành khối lập phương 3D mà không bao giờ bị rối phương hướng, bí quyết vàng là <b>chọn 1 ô ở trung tâm ghim cố định xuống mặt bàn làm Mặt Đáy</b>! Quan sát Hàng 2 có 3 ô xếp thẳng hàng liên tiếp là <code>[3] — [4] — [5]</code>, ta chọn ô <b><code>[3]</code> làm Mặt Đáy</b>:</p>
      <ul>
        <li>Ô <code>[4]</code> gắn vào cạnh phải của Mặt Đáy <code>[3]</code>: gập dựng đứng vuông góc <code>90°</code> lên trời, ô <code>[4]</code> trở thành <b>Mặt Bên Phải</b>.</li>
        <li>Ô <code>[5]</code> gắn tiếp vào mép ngoài của ô <code>[4]</code>: gập vuông góc thêm <code>90°</code> nữa úp ngang vào trong, ô <code>[5]</code> trở thành <b>Mặt Nắp Trên</b>!</li>
        <li>Vì Mặt Nắp Trên nằm song song và đối diện trực tiếp với Mặt Đáy, nên mặt đối diện với mặt <code>3</code> chính là mặt <code>5</code>, tức chữ số thứ ba là <b><code>c = 5</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đã dựng xong Đáy <code>[3]</code>, Phải <code>[4]</code>, Trên <code>[5]</code> và tìm được chữ số <code>c = 5</code>.</p>

      <p><b>Bước 2 (Gập tiếp nhánh dưới <code>[6]</code> và nhánh trên <code>[2]–[1]</code> để tìm nốt <code>b</code> và <code>a</code>):</b></p>
      <ul>
        <li><b>Theo dõi ô <code>[6]</code> (ở Hàng 3 cột 4, gắn vào cạnh dưới của ô <code>[5]</code>):</b> khi ô <code>[5]</code> đã lật úp làm Mặt Nắp Trên, cạnh dưới của nó quay thẳng ra phía trước mặt người nhìn; cụp ô <code>[6]</code> vuông góc <code>90°</code> xuống dưới, ô <code>[6]</code> đóng kín <b>Mặt Trước</b> của khối lập phương!</li>
        <li><b>Theo dõi ô <code>[2]</code> (ở Hàng 1 cột 2, gắn vào cạnh trên của Mặt Đáy <code>[3]</code>):</b> từ Mặt Đáy <code>[3]</code> gập dựng đứng vuông góc <code>90°</code> lên ở phía sau, ô <code>[2]</code> đóng kín <b>Mặt Sau</b> của khối lập phương! Mặt Sau <code>[2]</code> đối diện trực tiếp với Mặt Trước <code>[6]</code> vừa dựng, nên chữ số đối diện với mặt <code>2</code> là <b><code>b = 6</code></b>.</li>
        <li><b>Theo dõi ô <code>[1]</code> (ở Hàng 1 cột 1, gắn vào cạnh trái của Mặt Sau <code>[2]</code>):</b> từ Mặt Sau <code>[2]</code> gập vuông góc <code>90°</code> ôm dọc hông bên trái về phía trước, ô <code>[1]</code> đóng kín mặt trống cuối cùng là <b>Mặt Bên Trái</b>! Mặt Bên Trái <code>[1]</code> đối diện trực tiếp với Mặt Bên Phải <code>[4]</code>, nên chữ số đối diện với mặt <code>1</code> là <b><code>a = 4</code></b>.</li>
      </ul>
      <div class="math-block">Mặt 1 ↔ Mặt 4 (a = 4) ; &nbsp;&nbsp; Mặt 2 ↔ Mặt 6 (b = 6) ; &nbsp;&nbsp; Mặt 3 ↔ Mặt 5 (c = 5)</div>
      <p>✅ <b>Chốt Bước 2:</b> Ba chữ số đại diện cho các mặt đối diện với <code>1, 2, 3</code> lần lượt là <code>a = 4</code>, <code>b = 6</code> và <code>c = 5</code>.</p>

      <p><b>Bước 3 (Ghép đúng thứ tự chữ số tạo thành số có 3 chữ số theo yêu cầu câu hỏi):</b></p>
      <ul>
        <li>Kiểm tra kỹ thứ tự đề bài hỏi: viết liền ba chữ số <code>a, b, c</code> theo đúng thứ tự đối diện mặt <code>1</code> rồi mặt <code>2</code> rồi mặt <code>3</code>.</li>
        <li>Thay <code>a = 4</code> vào hàng trăm, <code>b = 6</code> vào hàng chục, và <code>c = 5</code> vào hàng đơn vị, ta được số có 3 chữ số <span class="m-inline"><span class="m-bar">abc</span> = 465</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số có 3 chữ số cần tìm là <code>465</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo tất cả các điều kiện kề cạnh trên tấm bìa phẳng: trên tấm bìa <code>1</code> kề <code>2</code> (Mặt Trái kề Mặt Sau ✓), <code>2</code> kề <code>3</code> (Mặt Sau kề Mặt Đáy ✓), <code>3</code> kề <code>4</code> (Mặt Đáy kề Mặt Phải ✓), <code>4</code> kề <code>5</code> (Mặt Phải kề Mặt Trên ✓), <code>5</code> kề <code>6</code> (Mặt Trên kề Mặt Trước ✓), và 3 cặp đối diện <code>{1, 4}, {2, 6}, {3, 5}</code> phân hoạch vừa khít 6 số từ <code>1</code> đến <code>6</code> không trùng không sót. Vậy số có 3 chữ số cần tìm là <b>465</b>.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Cảnh báo bẫy ngộ nhận "nhảy quân Mã" và nắm vững Định lý Bậc thang Chữ Z chuẩn xác):</b> Nhiều mẹo truyền miệng nói rằng <i>"hai ô ở hai góc chéo khung <code>2 × 3</code> trên hình khai triển luôn đối diện nhau"</i> — mẹo đó sẽ <b>SAI NGAY</b> nếu trong khung <code>2 × 3</code> chứa 3 ô thẳng hàng! (Ví dụ trên hình này: ô <code>[2]</code> ở <code>(1, 2)</code> và ô <code>[5]</code> ở <code>(2, 4)</code> nằm ở hai góc chéo khung <code>2 × 3</code>, nhưng vì đi qua dãy 3 ô thẳng hàng <code>[3]–[4]–[5]</code> nên <code>3</code> mới đối diện <code>5</code>, còn <code>2</code> và <code>5</code> thực chất lại kề cạnh nhau!). Quy tắc đúng 100% trên lưới khai triển gồm 3 mẫu chuẩn:</p>
      <ul>
        <li><b>Mẫu 1 — Cách 1 ô thẳng hàng (Khung <code>1 × 3</code>):</b> ba ô <code>[3] — [4] — [5]</code> nằm thẳng hàng ngang ⇒ hai đầu mút đối diện nhau: <b><code>3 ↔ 5</code></b> (suy ra <code>c = 5</code>).</li>
        <li><b>Mẫu 2 — Chữ Z đơn <code>2 + 2</code> (Khung <code>2 × 3</code> KHÔNG chứa 3 ô thẳng hàng):</b> bốn ô <code>[1](1,1) — [2](1,2) — [3](2,2) — [4](2,3)</code> gồm 2 ô hàng trên ghép lệch 2 ô hàng dưới tạo chữ Z chuẩn ⇒ hai đầu mút đối diện nhau: <b><code>1 ↔ 4</code></b> (suy ra <code>a = 4</code>).</li>
        <li><b>Mẫu 3 — Bậc thang Z kép 5 ô (Khung <code>3 × 3</code>):</b> đường đi <code>[2] → [3] → [4] → [5] → [6]</code> rẽ góc vuông luân phiên (xuống – phải – phải – xuống) ⇒ hai đầu mút đối diện nhau: <b><code>2 ↔ 6</code></b> (suy ra <code>b = 6</code>).</li>
      </ul>
      <p><b>Bước 2 (Tổng hợp ba cặp mặt đối diện thành số có 3 chữ số):</b></p>
      <div class="math-block">a = 4 (đối diện 1), &nbsp; b = 6 (đối diện 2), &nbsp; c = 5 (đối diện 3) &nbsp;⇒&nbsp; Số cần tìm = 465</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Khi đã tìm xong 2 cặp đầu bằng Mẫu 1 (<code>3 ↔ 5</code>) và Mẫu 2 (<code>1 ↔ 4</code>), dù không cần nhớ Mẫu 3 thì hai ô còn sót lại cuối cùng trong 6 ô cũng bắt buộc phải đối diện nhau là <code>2 ↔ 6</code>! Đối chiếu với phép gấp 3D ở Cách 1 khớp 100% đáp số <b>465</b>.</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Kỹ thuật "Cắt – Xoay cạnh góc lõm <code>90°</code>" biến hình chữ Z thành hình chữ thập phẳng dễ nhìn nhất):</b> Đây là tuyệt chiêu của các đội tuyển Kangaroo và Bebras dành cho những bạn không quen xoay hình trong đầu! Trên bất kỳ hình khai triển nào, hễ có hai cạnh của hai ô vuông cùng chụm vào một đỉnh góc lõm vuông <code>90°</code>, thì khi gấp dựng thành khối lập phương 3D hai cạnh đó bắt buộc phải <b>dán chập khít vào nhau</b>:</p>
      <ul>
        <li>Nhìn vào góc lõm bên trái giữa ô <code>[1](1, 1)</code>, ô <code>[2](1, 2)</code> và ô <code>[3](2, 2)</code>: cạnh dưới của ô <code>[1]</code> và cạnh trái của ô <code>[3]</code> tạo góc lõm <code>90°</code> tại đỉnh chung của <code>[2]</code> và <code>[3]</code>.</li>
        <li>Vì hai cạnh đó đằng nào cũng dán vào nhau trên khối 3D, ta cắt rời mối nối giữa <code>[1]</code> với <code>[2]</code> rồi <b>xoay ô <code>[1]</code> ngược chiều kim đồng hồ <code>90°</code></b> xuống dán thẳng vào cạnh trái của ô <code>[3]</code>!</li>
      </ul>
      <p><b>Bước 2 (Đọc thẳng các cặp mặt đối diện trên trục ngang 4 ô vừa duỗi thẳng):</b></p>
      <ul>
        <li>Sau phép xoay Bước 1, Hàng 2 biến thành một dải thẳng tắp gồm 4 ô liên tiếp: <code>[1] — [3] — [4] — [5]</code>!</li>
        <li>Trên một dải thẳng 4 ô, cứ hai ô cách nhau 1 ô thì đối diện nhau hoàn toàn: ta đọc được ngay lập tức hai cặp <b><code>1 ↔ 4</code></b> (cho <code>a = 4</code>) và <b><code>3 ↔ 5</code></b> (cho <code>c = 5</code>)!</li>
      </ul>
      <div class="math-block">Dải thẳng [1] — [3] — [4] — [5] &nbsp;⇒&nbsp; 1 ↔ 4 (a = 4) và 3 ↔ 5 (c = 5)<br/>Hai ô còn lại ở hai phía dải thẳng tự động đối diện nhau: 2 ↔ 6 (b = 6) &nbsp;⇒&nbsp; Đáp số: 465</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy chưa — chỉ bằng đúng một động tác xoay ô <code>[1]</code> xuống Hàng 2, tấm bìa chữ Z rắc rối đã biến thành tấm bìa chữ thập cơ bản nhất (4 ô trục giữa <code>1–3–4–5</code>, cánh trên là <code>[2]</code>, cánh dưới là <code>[6]</code>), cho ra ngay <code>a = 4, b = 6, c = 5</code> tức <b>465</b> mà không tốn một giây tưởng tượng 3D!</p>
    `
  });

  upgradeDetailedV26('110-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>3 chấm</b> ở mặt trên cùng. Theo dõi bộ 3 mặt <code>(Trên, Trước, Phải)</code> từ <code>(1, 2, 3)</code> với tổng hai mặt đối diện bằng <code>7</code>: sau 2 bước Đông đến <code>(6, 2, 4)</code>; sau 2 bước Nam tiếp theo đến <code>(1, 5, 4)</code>; lăn bước cuối sang Đông đưa mặt Trái <code>7 − 4 = 3</code> lên mặt Trên.`,
    answerCalcHtml: `Cập nhật bộ <code>(Trên, Trước, Phải)</code> qua 5 bước: <code>(1,2,3)</code> sang Đông 2 lần thành <code>(4,2,1)</code> rồi <code>(6,2,4)</code>; xuống Nam 2 lần thành <code>(5,6,4)</code> rồi <code>(1,5,4)</code>; sang Đông lần cuối thành <code>(3,5,1)</code>, mặt Trên có <b>3 chấm</b>.`,
    answerVerifyHtml: `Kiểm chứng trạng thái đích <code>(Trên=3, Trước=5, Phải=1)</code>: ba mặt thuộc 3 cặp đối diện rời nhau <code>{3,4}, {5,2}, {1,6}</code> và giữ đúng hướng quay tay phải như trạng thái gốc <code>(1,2,3)</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập quy tắc cập nhật bộ 3 tọa độ mặt <code>(Trên, Trước, Phải)</code> từ gốc):</b> Khi giải bài toán lăn xúc xắc không trượt trên lưới ô vuông ở Lớp 6, nếu cố nhớ cả 6 mặt cùng lúc rất dễ lộn xộn. Thực tế ta chỉ cần ghi nhớ đúng <b>3 mặt nhìn thấy</b> là <code>(Trên, Trước, Phải)</code>, vì trên viên xúc xắc chuẩn tổng hai mặt đối diện luôn bằng <code>7</code> nên 3 mặt khuất còn lại luôn suy ra tức thì: <code>Đáy = 7 − Trên</code>, <code>Sau = 7 − Trước</code>, và <code>Trái = 7 − Phải</code>!</p>
      <ul>
        <li><b>Quy tắc khi lăn 1 bước sang Đông (đổ viên xúc xắc sang bên Phải):</b> hai mặt Trước – Sau chỉ tự xoay tròn tại chỗ nên mặt <b><code>Trước</code> giữ nguyên không đổi</b>; mặt <code>Trái</code> cũ (<code>7 − Phải</code>) trèo lên chiếm chỗ mặt <code>Trên</code> mới; còn mặt <code>Trên</code> cũ đổ xuống làm mặt <code>Phải</code> mới!</li>
        <li><b>Quy tắc khi lăn 1 bước xuống Nam (đổ viên xúc xắc về phía Trước):</b> hai mặt Phải – Trái chỉ tự xoay tròn tại chỗ nên mặt <b><code>Phải</code> giữ nguyên không đổi</b>; mặt <code>Sau</code> cũ (<code>7 − Trước</code>) trèo lên chiếm chỗ mặt <code>Trên</code> mới; còn mặt <code>Trên</code> cũ đổ ra làm mặt <code>Trước</code> mới!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Lăn Đông biến <code>(T, Tr, P)</code> thành <code>(7 − P, Tr, T)</code>; lăn Nam biến <code>(T, Tr, P)</code> thành <code>(7 − Tr, T, P)</code>.</p>

      <p><b>Bước 2 (Thực hiện tuần tự 2 bước đầu sang Đông và 2 bước giữa xuống Nam):</b> Xuất phát tại ô <code>(0, 0)</code> với trạng thái đề bài cho là <code>(Trên, Trước, Phải) = (1, 2, 3)</code>:</p>
      <ul>
        <li><b>Bước lăn 1 (sang Đông lần 1 từ <code>(1, 2, 3)</code>):</b> giữ nguyên <code>Trước = 2</code>; tính <code>Trên mới = 7 − 3 = 4</code>; gán <code>Phải mới = 1</code> ⇒ thu được trạng thái <code>(4, 2, 1)</code>.</li>
        <li><b>Bước lăn 2 (sang Đông lần 2 từ <code>(4, 2, 1)</code>):</b> giữ nguyên <code>Trước = 2</code>; tính <code>Trên mới = 7 − 1 = 6</code>; gán <code>Phải mới = 4</code> ⇒ thu được trạng thái <code>(6, 2, 4)</code>.</li>
        <li><b>Bước lăn 3 (xuống Nam lần 1 từ <code>(6, 2, 4)</code>):</b> giữ nguyên <code>Phải = 4</code>; tính <code>Trên mới = 7 − 2 = 5</code>; gán <code>Trước mới = 6</code> ⇒ thu được trạng thái <code>(5, 6, 4)</code>.</li>
        <li><b>Bước lăn 4 (xuống Nam lần 2 từ <code>(5, 6, 4)</code>):</b> giữ nguyên <code>Phải = 4</code>; tính <code>Trên mới = 7 − 6 = 1</code>; gán <code>Trước mới = 5</code> ⇒ thu được trạng thái <code>(1, 5, 4)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Kết thúc 4 bước đầu (2 Đông + 2 Nam), viên xúc xắc đang ở trạng thái <code>(Trên = 1, Trước = 5, Phải = 4)</code>.</p>

      <p><b>Bước 3 (Thực hiện bước lăn thứ 5 cuối cùng sang Đông để chốt mặt Trên tại ô đích):</b></p>
      <div class="math-block">Từ (Trên = 1, Trước = 5, Phải = 4) lăn 1 bước sang Đông:<br/>Trước mới = 5 (giữ nguyên) ; &nbsp; Trên mới = 7 − 4 = 3 ; &nbsp; Phải mới = 1<br/>⇒ Trạng thái kết thúc tại ô đích: (Trên = 3, Trước = 5, Phải = 1)</div>
      <p>✅ <b>Chốt Bước 3:</b> Tại ô đích, mặt Trên cùng của viên xúc xắc có đúng <code>3</code> chấm (mặt Trước <code>5</code> chấm, mặt Phải <code>1</code> chấm, mặt Đáy <code>7 − 3 = 4</code> chấm).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra hai tính chất bất biến sống còn của xúc xắc 3D: thứ nhất, ba số trong bộ <code>(3, 5, 1)</code> không có số nào bằng nhau và tổng bất kỳ hai số nào (<code>3+5=8</code>, <code>3+1=4</code>, <code>5+1=6</code>) đều khác <code>7</code> (nghĩa là không có hai mặt đối diện nào bị nhầm sang kề nhau ✓); thứ hai, so với <code>(1, 2, 3)</code> ban đầu, sau 2 Đông + 2 Nam mặt <code>1</code> quay lại lên Trên nhưng mặt Trước đổi từ <code>2</code> sang <code>5</code> và Phải từ <code>3</code> sang <code>4</code> (tương đương xoay ngang viên xúc xắc <code>180°</code> quanh trục thẳng đứng ✓!), rồi lăn Đông 1 bước đưa mặt Trái (<code>3</code> chấm) lên Trên. Kết luận mặt trên cùng có <b>3</b> chấm.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Khám phá định lý "Lăn thẳng 2 bước liên tiếp = Đảo dấu <code>7 − x</code> hai mặt quay"):</b> Khi thi Kangaroo hay Bebras gặp lộ trình có nhiều đoạn thẳng chẵn bước (như <code>2 bước Đông</code> rồi <code>2 bước Nam</code>, thậm chí <code>100 bước Đông</code>!), ta không cần nhẩm từng bước lẻ. Cứ mỗi khi lăn thẳng <code>2</code> bước liên tiếp theo cùng một hướng, viên xúc xắc vừa lộn đúng nửa vòng <code>180°</code>: <b>mặt làm trục xoay giữ nguyên, còn hai mặt kia đều biến thành mặt đối diện của chính nó (lấy <code>7</code> trừ đi)!</b></p>
      <p><b>Bước 2 (Áp dụng hai cú nhảy gộp <code>180°</code> chỉ trong hai dòng tính nhẩm):</b></p>
      <ul>
        <li><b>Gộp 2 bước đầu sang Đông từ <code>(Trên = 1, Trước = 2, Phải = 3)</code>:</b> trục Bắc – Nam không đổi nên <code>Trước = 2</code> đứng im; hai mặt kia đổi sang mặt đối diện: <code>Trên = 7 − 1 = 6</code> và <code>Phải = 7 − 3 = 4</code> ⇒ nhảy thẳng tới <code>(6, 2, 4)</code>!</li>
        <li><b>Gộp 2 bước tiếp xuống Nam từ <code>(6, 2, 4)</code>:</b> trục Đông – Tây không đổi nên <code>Phải = 4</code> đứng im; hai mặt kia đổi sang mặt đối diện: <code>Trên = 7 − 6 = 1</code> và <code>Trước = 7 − 2 = 5</code> ⇒ nhảy thẳng tới <code>(1, 5, 4)</code>!</li>
      </ul>
      <div class="math-block">Từ (1, 2, 3) gộp 2 bước Đông đến (6, 2, 4) ; &nbsp; gộp tiếp 2 bước Nam đến (1, 5, 4)<br/>Bước 5 (1 Đông từ (1, 5, 4)): Mặt Trái cũ = 7 − 4 = 3 lật lên làm Mặt Trên!</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn còn thấy một hệ quả cực thú vị nữa: lăn <code>2 Đông</code> rồi <code>2 Nam</code> biến <code>(1, 2, 3)</code> thành <code>(1, 5, 4)</code> — giống hệt như giữ mặt <code>1</code> ở trên rồi xoay viên xúc xắc trên mặt bàn nửa vòng <code>180°</code> (đưa Trước <code>2</code> ra Sau, Trái <code>4</code> sang Phải)! Từ đó lăn <code>1</code> bước cuối sang Đông đưa mặt Trái hiện tại là <code>7 − 4 =</code> <b>3</b> chấm lên đỉnh, khớp tuyệt đối 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('110-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>26</b>. Trên tấm bìa hình chữ thập, quy tắc cách 1 ô xác định ngay 3 cặp mặt đối diện là <code>{2, 8}</code>, <code>{5, 11}</code> và <code>{3, 7}</code>; ba mặt gặp nhau tại một đỉnh gồm mỗi cặp 1 mặt nên tổng lớn nhất là <code>8 + 11 + 7 = 26</code>.`,
    answerCalcHtml: `Ba cặp mặt đối diện trên hình chữ thập là <code>{2, 8}</code>, <code>{5, 11}</code> và <code>{3, 7}</code>. Chọn số lớn hơn ở mỗi cặp cho tổng lớn nhất tại một đỉnh là <code>8 + 11 + 7 =</code> <b>26</b>.`,
    answerVerifyHtml: `Gấp thật với <code>5</code> làm Đáy: Mặt Trước là <code>8</code>, Mặt Phải là <code>7</code>, Mặt Trên là <code>11</code>; ba mặt này cùng gặp nhau tại đỉnh Trên–Trước–Phải với tổng <code>8 + 7 + 11 = 26</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Tìm chính xác cả 3 cặp mặt đối diện trên tấm bìa chữ thập bằng quy tắc "cách 1 ô"):</b> Khi hai ô vuông nằm trên cùng một hàng ngang hoặc cùng một cột dọc và ở giữa chúng có đúng <code>1</code> ô vuông ngăn cách, thì sau hai nếp gấp vuông góc <code>90°</code> liên tiếp (<code>90° + 90° = 180°</code>), hai ô đó luôn quay song song ngược mặt nhau và trở thành một <b>cặp mặt đối diện</b> của khối lập phương:</p>
      <ul>
        <li><b>Xét cột dọc chính giữa <code>[2] — [5] — [8] — [11]</code>:</b> ô <code>[2]</code> và ô <code>[8]</code> cách nhau đúng 1 ô ở giữa là ô <code>[5]</code> ⇒ chúng đối diện nhau, ta có Cặp đối diện thứ nhất là <code>{2, 8}</code>.</li>
        <li><b>Vẫn trên cột dọc <code>[2] — [5] — [8] — [11]</code>:</b> ô <code>[5]</code> và ô <code>[11]</code> cách nhau đúng 1 ô ở giữa là ô <code>[8]</code> ⇒ chúng đối diện nhau, ta có Cặp đối diện thứ hai là <code>{5, 11}</code>.</li>
        <li><b>Xét hàng ngang <code>[3] — [5] — [7]</code>:</b> cánh trái <code>[3]</code> và cánh phải <code>[7]</code> cách nhau đúng 1 ô ở giữa là ô <code>[5]</code> ⇒ chúng đối diện nhau, ta có Cặp đối diện thứ ba là <code>{3, 7}</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Sáu mặt của khối lập phương được chia trọn vẹn thành 3 cặp mặt đối diện nhau là <code>{2, 8}</code>, <code>{5, 11}</code> và <code>{3, 7}</code>.</p>

      <p><b>Bước 2 (Chứng minh cấu trúc bộ 3 mặt gặp nhau tại một đỉnh bất kỳ của khối lập phương):</b> Khối lập phương có <code>8</code> đỉnh (4 đỉnh ở tầng trên và 4 đỉnh ở tầng dưới), mỗi đỉnh là điểm gặp nhau chung của đúng <code>3</code> mặt vuông đôi một kề cạnh nhau:</p>
      <ul>
        <li>Hai mặt song song đối diện nhau (như Trên với Dưới, Trước với Sau, hay Trái với Phải) cách xa nhau nên <b>không bao giờ</b> có điểm chung, tức không thể cùng chụm vào một đỉnh!</li>
        <li>Do đó, để chọn 3 mặt cùng chụm vào một đỉnh, ta bắt buộc phải lấy <b>đúng 1 mặt từ cặp <code>{2, 8}</code></b> (Trước hoặc Sau), <b>đúng 1 mặt từ cặp <code>{5, 11}</code></b> (Trên hoặc Dưới), và <b>đúng 1 mặt từ cặp <code>{3, 7}</code></b> (Trái hoặc Phải).</li>
        <li>Ngược lại, có tất cả <code>2 × 2 × 2 = 8</code> cách chọn mỗi cặp 1 mặt như vậy, và mỗi cách chọn đều giao nhau tại đúng 1 đỉnh trong <code>8</code> đỉnh của khối lập phương! (Ví dụ chọn Trên + Trước + Phải giao nhau tại đúng đỉnh góc Trên–Trước–Phải).</li>
      </ul>
      <div class="math-block">Tổng lớn nhất tại một đỉnh = max(2, 8) + max(5, 11) + max(3, 7)</div>
      <p>✅ <b>Chốt Bước 2:</b> Mọi tổ hợp chọn mỗi cặp đối diện 1 con số đều tạo thành một đỉnh thật sự trên khối lập phương.</p>

      <p><b>Bước 3 (Chọn số lớn hơn ở từng cặp đối diện và thực hiện phép cộng tuần tự):</b></p>
      <ul>
        <li>Trong cặp đối diện thứ nhất <code>{2, 8}</code>: vì <code>8 &gt; 2</code> nên ta chọn số <code>8</code>.</li>
        <li>Trong cặp đối diện thứ hai <code>{5, 11}</code>: vì <code>11 &gt; 5</code> nên ta chọn số <code>11</code>.</li>
        <li>Trong cặp đối diện thứ ba <code>{3, 7}</code>: vì <code>7 &gt; 3</code> nên ta chọn số <code>7</code>.</li>
        <li>Thực hiện phép cộng ba số lớn nhất: <code>8 + 11 + 7 = 19 + 7 = 26</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị lớn nhất của tổng 3 con số ghi trên 3 mặt chung một đỉnh bằng <code>26</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Gấp thật tấm bìa chữ thập trên bàn để chỉ tận tay đỉnh mang tổng <code>26</code>: đặt ô <code>[5]</code> nằm cố định làm <b>Mặt Đáy</b>; gập 4 ô kề cạnh nó dựng đứng lên làm <b>Mặt Sau <code>[2]</code></b>, <b>Mặt Trước <code>[8]</code></b>, <b>Mặt Trái <code>[3]</code></b>, và <b>Mặt Phải <code>[7]</code></b>; cuối cùng gập ô <code>[11]</code> (nối dưới ô <code>[8]</code>) từ đỉnh Mặt Trước úp ngang lên đậy kín <b>Mặt Nắp Trên <code>[11]</code></b>. Nhìn vào đỉnh góc <b>Trên – Trước – Phải</b>: ba mặt chụm tại đỉnh này chính là Mặt Trên (<code>11</code>), Mặt Trước (<code>8</code>) và Mặt Phải (<code>7</code>), có tổng <code>11 + 8 + 7 = 26</code> ✓! (Và đỉnh đối diện chéo qua tâm Dưới – Sau – Trái có tổng nhỏ nhất là <code>5 + 2 + 3 = 10</code>). Kết luận giá trị lớn nhất cần tìm là <b>26</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Gấp trực tiếp khối hộp 3D từ tâm chữ thập <code>[5]</code> để gắn tên 6 mặt):</b> Thay vì suy luận tổ hợp qua các cặp đối diện, học sinh Lớp 6 có thể gấp trực tiếp tấm bìa chữ thập cực dễ bằng cách giữ cố định ô giao điểm chữ thập <code>[5]</code> áp xuống mặt bàn làm <b>Mặt Đáy</b>:</p>
      <ul>
        <li>Bốn ô gắn quanh 4 cạnh của Mặt Đáy <code>[5]</code> khi dựng đứng vuông góc <code>90°</code> lên sẽ tạo thành 4 bức vách xung quanh: phía trên là <b>Mặt Sau <code>[2]</code></b>, phía dưới là <b>Mặt Trước <code>[8]</code></b>, bên trái là <b>Mặt Trái <code>[3]</code></b>, bên phải là <b>Mặt Phải <code>[7]</code></b>.</li>
        <li>Ô cuối cùng <code>[11]</code> nối tiếp từ mép ngoài của Mặt Trước <code>[8]</code> gập vuông góc thêm <code>90°</code> đậy kín lên làm <b>Mặt Trên <code>[11]</code></b>.</li>
      </ul>
      <p><b>Bước 2 (Tính tường minh tổng 3 mặt tại tất cả <code>8</code> đỉnh của khối lập phương để so sánh trực tiếp):</b> Chia 8 đỉnh thành 4 đỉnh ở vòng đáy (đều chạm Mặt Đáy <code>5</code>) và 4 đỉnh ở vòng nắp trên (đều chạm Mặt Trên <code>11</code>):</p>
      <ul>
        <li><b>Bốn đỉnh tầng Đáy:</b> Đáy–Sau–Trái là <code>5 + 2 + 3 = 10</code>; Đáy–Sau–Phải là <code>5 + 2 + 7 = 14</code>; Đáy–Trước–Trái là <code>5 + 8 + 3 = 16</code>; Đáy–Trước–Phải là <code>5 + 8 + 7 = 20</code>.</li>
        <li><b>Bốn đỉnh tầng Trên:</b> Trên–Sau–Trái là <code>11 + 2 + 3 = 16</code>; Trên–Sau–Phải là <code>11 + 2 + 7 = 20</code>; Trên–Trước–Trái là <code>11 + 8 + 3 = 22</code>; Trên–Trước–Phải là <code>11 + 8 + 7 = 26</code>.</li>
      </ul>
      <div class="math-block">Tập 8 tổng tại 8 đỉnh = {10, 14, 16, 20, 16, 20, 22, 26} &nbsp;⇒&nbsp; Số lớn nhất = 26</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhân tiện ta kiểm tra một tính chất bất biến rất đẹp: tổng của cả 8 đỉnh là <code>10 + 14 + 16 + 20 + 16 + 20 + 22 + 26 = 144</code>, đúng bằng <code>4 × (2 + 5 + 8 + 11 + 3 + 7) = 4 × 36 = 144</code> (vì mỗi mặt có 4 góc nên góp mặt vào đúng 4 đỉnh!). Không một đỉnh nào bị tính sai, khẳng định chắc chắn 100% giá trị lớn nhất là <b>26</b>!</p>
    `
  });

  upgradeDetailedV26('110-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 ô</b> hợp lệ. Giữ ô <code>(2,2)</code> làm Mặt Đáy và gấp 4 ô xanh còn lại lên tạo thành hộp 5 mặt khuyết Mặt Nắp Trên; trong <code>10</code> ô trắng kề cạnh, chỉ có <code>4</code> ô gắn vào 4 mép miệng hộp là <code>(0,1), (0,2), (0,3)</code> và <code>(4,2)</code> đậy khít nắp trên.`,
    answerCalcHtml: `Năm ô chữ T gấp thành hộp hở nắp trên với 4 mặt bên <code>(1,1), (1,2), (1,3), (3,2)</code>. Có đúng <code>3</code> ô mép trên <code>(0,1), (0,2), (0,3)</code> cộng <code>1</code> ô mép dưới <code>(4,2)</code> đậy nắp, tổng cộng <b>4 ô</b>.`,
    answerVerifyHtml: `Kiểm chứng đủ <code>10</code> ô trắng quanh chữ T: <code>4</code> ô <code>{(0,1), (0,2), (0,3), (4,2)}</code> tạo hình khai triển họ <code>(1–4–1)</code> và <code>(1–3–2)</code> hợp lệ; cả <code>6</code> ô còn lại <code>{(1,0), (1,4), (2,1), (2,3), (3,1), (3,3)}</code> đều gập đè trùng mặt.`,
    solutionHtml: `
      <p><b>Bước 1 (Gấp sẵn 5 ô xanh hình chữ T thành chiếc hộp vuông 5 mặt hở nắp trên mặt bàn):</b> Thay vì thử gấp đi gấp lại từng hình trong 10 hình 6 ô (rất tốn thời gian!), cách làm thông minh nhất từ gốc là <b>gấp trước 5 ô xanh cố định của hình chữ T</b> xem nó đang thiếu mặt nào! Trên lưới tọa độ <code>(hàng, cột)</code> với hàng tăng từ trên xuống <code>0, 1, 2, 3, 4</code> và cột tăng từ trái sang phải <code>0, 1, 2, 3, 4</code>, ta đặt cố định ô trung tâm <b><code>(2, 2)</code> áp sát mặt bàn làm Mặt Đáy</b>:</p>
      <ul>
        <li>Ô xanh <code>(1, 2)</code> (nằm ngay phía trên Mặt Đáy <code>(2, 2)</code>) gập dựng đứng <code>90°</code> lên làm <b>Mặt Sau</b>.</li>
        <li>Hai cánh ngang của chữ T là ô <code>(1, 1)</code> (gắn bên trái Mặt Sau <code>(1, 2)</code>) và ô <code>(1, 3)</code> (gắn bên phải Mặt Sau <code>(1, 2)</code>) cùng gập vuông góc <code>90°</code> ôm dọc hai bên hông hộp làm <b>Mặt Trái</b> và <b>Mặt Phải</b>!</li>
        <li>Ô chân chữ T là <code>(3, 2)</code> (nằm ngay phía dưới Mặt Đáy <code>(2, 2)</code>) gập dựng đứng <code>90°</code> lên làm <b>Mặt Trước</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Năm ô xanh hình chữ T đã ghép vừa khít thành một chiếc hộp vuông mở nắp (đã có đủ Đáy, Trước, Sau, Trái, Phải) và chỉ còn thiếu duy nhất <b>Mặt Nắp Trên</b>!</p>

      <p><b>Bước 2 (Theo dõi xem 4 cạnh miệng hộp phía trên đang nằm ở đâu trên tờ giấy phẳng 2D):</b> Một ô trắng thứ 6 kề cạnh chữ T muốn gấp thêm một nếp <code>90°</code> để đậy vừa khít lên <b>Mặt Nắp Trên</b> thì trên tờ giấy phẳng nó bắt buộc phải dính vào đúng <b>cạnh mép miệng phía trên</b> của một trong bốn bức vách đứng (Trái, Sau, Phải, Trước):</p>
      <ul>
        <li><b>Mép miệng trên của Mặt Sau <code>(1, 2)</code>:</b> khi trải phẳng ra chính là cạnh trên của ô <code>(1, 2)</code>, tiếp giáp với ô trắng <b><code>(0, 2)</code></b>.</li>
        <li><b>Mép miệng trên của Mặt Trái <code>(1, 1)</code> và Mặt Phải <code>(1, 3)</code>:</b> vì hai cánh này gập ngang từ Mặt Sau <code>(1, 2)</code> sang hai bên hông mà không bị lật ngược đầu – chân, nên mép miệng phía trên của chúng khi trải phẳng vẫn chính là cạnh trên của ô <code>(1, 1)</code> và ô <code>(1, 3)</code>, tiếp giáp với hai ô trắng <b><code>(0, 1)</code></b> và <b><code>(0, 3)</code></b>!</li>
        <li><b>Mép miệng trên của Mặt Trước <code>(3, 2)</code>:</b> vì Mặt Trước <code>(3, 2)</code> gập từ cạnh dưới của Đáy <code>(2, 2)</code> dựng ngược lên trời, nên mép miệng phía trên của nó khi trải phẳng chính là cạnh xa nhất ở dưới đáy chân chữ T, tiếp giáp với ô trắng <b><code>(4, 2)</code></b>!</li>
      </ul>
      <div class="math-block">Tập các ô trắng đậy khít Mặt Nắp Trên = {(0, 1), &nbsp;(0, 2), &nbsp;(0, 3), &nbsp;(4, 2)} &nbsp;⇒&nbsp; Có 4 ô</div>
      <p>✅ <b>Chốt Bước 2:</b> Tìm được đúng <code>4</code> ô trắng gắn trực tiếp vào 4 cạnh miệng trên của hộp.</p>

      <p><b>Bước 3 (Kiểm tra trọn vẹn cả <code>6</code> ô trắng kề cạnh còn lại để chứng minh tất cả đều gập đè mặt):</b> Xung quanh chữ T có đúng <code>10</code> ô trắng chung cạnh; ngoài <code>4</code> ô hợp lệ ở Bước 2, ta chỉ rõ mặt bị đè trùng của cả <code>6</code> ô trắng còn lại:</p>
      <ul>
        <li><b>Hai ô ở hai đầu thanh ngang <code>(1, 0)</code> và <code>(1, 4)</code>:</b> gắn vào mép dọc phía trước của Mặt Trái <code>(1, 1)</code> và Mặt Phải <code>(1, 3)</code>, nên khi gập <code>90°</code> sẽ vòng ra phía trước <b>đè trùng lên Mặt Trước <code>(3, 2)</code></b> ⇒ Loại cả 2 ô!</li>
        <li><b>Hai ô kẹp ở hông trái thân dọc <code>(2, 1)</code> và <code>(3, 1)</code>:</b> ô <code>(2, 1)</code> gắn cạnh trái Mặt Đáy dựng lên <b>đè trùng lên Mặt Trái <code>(1, 1)</code></b>; ô <code>(3, 1)</code> gắn cạnh trái Mặt Trước gập sang cũng <b>đè trùng lên Mặt Trái <code>(1, 1)</code></b> ⇒ Loại cả 2 ô!</li>
        <li><b>Hai ô kẹp ở hông phải thân dọc <code>(2, 3)</code> và <code>(3, 3)</code>:</b> đối xứng với hông trái, cả hai khi gập <code>90°</code> đều <b>đè trùng lên Mặt Phải <code>(1, 3)</code></b> ⇒ Loại nốt 2 ô!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đã rà soát đủ <code>4 + 6 = 10</code> ô trắng kề cạnh không sót một ô nào: đúng <code>4</code> ô thành công và <code>6</code> ô thất bại.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu 4 hình khai triển thu được với bảng phân loại 11 hình khai triển chuẩn của khối lập phương: khi tô thêm <code>(0, 2)</code> hoặc <code>(4, 2)</code> ta được hình chữ thập trục 4 ô (thuộc họ chuẩn <code>1–4–1</code> ✓); khi tô thêm <code>(0, 1)</code> hoặc <code>(0, 3)</code> ta được hình khai triển lệch 3 cột dọc <code>1</code> ô – <code>3</code> ô – <code>2</code> ô (thuộc họ chuẩn <code>1–3–2</code> ✓). Vậy trong 10 ô trắng kề cạnh có chính xác <b>4</b> ô thỏa mãn yêu cầu.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phân loại trực tiếp trên mặt phẳng 2D theo Bảng 11 hình khai triển chuẩn của khối lập phương):</b> Trong Hình học Tổ hợp Lớp 6, mọi hình khai triển hợp lệ gồm 6 ô vuông của khối lập phương đều tuyệt đối <b>không được chứa hình vuông <code>2 × 2</code></b>, <b>không được có hai cánh gắn về cùng một phía trên một dải thẳng mà không có cánh nào ở phía đối diện</b>, và bắt buộc thuộc một trong 4 họ cấu trúc chuẩn theo các dòng song song: họ <code>1 – 4 – 1</code>, họ <code>1 – 3 – 2</code>, họ <code>2 – 2 – 2</code> hoặc họ <code>3 – 3</code>.</p>
      <p><b>Bước 2 (Sàng nhanh 10 ô trắng quanh chữ T bằng hai quy tắc loại trừ phẳng và đối chiếu họ chuẩn):</b></p>
      <ul>
        <li><b>Loại ngay 2 ô góc nách <code>(2, 1)</code> và <code>(2, 3)</code>:</b> vì tô thêm <code>(2, 1)</code> sẽ tạo ngay cụm vuông đặc <code>2 × 2</code> gồm <code>{(1,1), (1,2), (2,1), (2,2)}</code> (luôn đè mặt!); tương tự <code>(2, 3)</code> tạo cụm vuông đặc <code>2 × 2</code> bên phải.</li>
        <li><b>Loại ngay 4 ô tạo hình chữ U cụp về một phía <code>(3, 1), (3, 3), (1, 0), (1, 4)</code>:</b> nếu tô <code>(3, 1)</code> thì bên trái cột giữa có hai cánh <code>(1, 1)</code> và <code>(3, 1)</code> tạo hình chữ U nằm ngang (hai đầu chữ U là <code>(1,1)</code> và <code>(3,1)</code> cách nhau 1 ô qua góc gập đều đâm sầm vào cùng Mặt Trái!); tương tự cho <code>(3, 3)</code>, còn <code>(1, 0)</code> hoặc <code>(1, 4)</code> tạo dải ngang 4 ô ở Hàng 1 mà cả phần đuôi <code>(2,2)–(3,2)</code> chỉ nằm ở một phía dưới của Hàng 1 (họ <code>0 – 4 – 2</code> không có cánh phía trên nên chắc chắn khuyết nắp trên!).</li>
        <li><b>Kiểm nhận 4 ô còn lại:</b> tô <code>(0, 2)</code> hoặc <code>(4, 2)</code> tạo trục dọc 4 ô với hai cánh <code>(1, 1)</code> và <code>(1, 3)</code> chia đều hai bên trái – phải (chuẩn họ chữ thập <b><code>1 – 4 – 1</code></b> ✓); tô <code>(0, 1)</code> hoặc <code>(0, 3)</code> tạo ba cột dọc có độ dài lần lượt <code>2 – 3 – 1</code> nối bậc thang không chứa chữ U (chuẩn họ <b><code>1 – 3 – 2</code></b> ✓).</li>
      </ul>
      <div class="math-block">10 ô trắng − 2 ô tạo khối (2×2) − 4 ô tạo chữ U / lệch 1 phía = 4 ô hợp lệ</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả phương pháp dựng hộp 3D hở nắp ở Cách 1 và phương pháp nhận diện họ khai triển 2D ở Cách 2 đều chỉ ra đúng cùng một tập 4 tọa độ <code>{(0, 1), (0, 2), (0, 3), (4, 2)}</code>, chốt đáp số <b>4</b> ô!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 11 (ID 111): THUẬT TOÁN CÂN ĐĨA & TÌM KIẾM TỐI ƯU (111-1 .. 111-4)
     ========================================================================= */

  upgradeDetailedV26('111-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>3 lần</b> cân. Mỗi lần cân trên cân hai đĩa chỉ có tối đa <code>3</code> kết quả nên <code>2</code> lần cân chỉ phân biệt được tối đa <code>3 × 3 = 9 &lt; 27</code> đồng xu; chia đều thành 3 nhóm theo sơ đồ <code>27 → 9 → 3 → 1</code> chắc chắn tìm ra đồng xu giả nhẹ hơn sau đúng <code>3 lần</code> cân.`,
    answerCalcHtml: `Với <code>k</code> lần cân phân biệt được tối đa <code>3<sup>k</sup></code> đồng xu. Ta có <code>3<sup>2</sup> = 9 &lt; 27 = 3<sup>3</sup></code>, nên số lần cân ít nhất là <code>k =</code> <b>3 lần</b>.`,
    answerVerifyHtml: `Thử lại sơ đồ chia đều: Lần 1 cân <code>9</code> đấu <code>9</code> (để ngoài <code>9</code>) thu về <code>9</code> xu; Lần 2 cân <code>3</code> đấu <code>3</code> thu về <code>3</code> xu; Lần 3 cân <code>1</code> đấu <code>1</code> chỉ ra đúng <code>1</code> xu giả.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh chặt chẽ từ gốc vì sao <code>2</code> lần cân không bao giờ đủ trong trường hợp xấu nhất):</b> Nhiều bạn học sinh mới gặp bài toán cân xu thường nghĩ: "Nhỡ đâu lần đầu em chỉ nhặt đại <code>1</code> đồng đặt bên trái và <code>1</code> đồng đặt bên phải mà cân nghiêng ngay thì chỉ mất 1 lần cân thôi!". Hãy chú ý cụm từ khóa vàng của Toán – Tin: <b>"chắc chắn tìm ra trong mọi trường hợp xấu nhất"</b>!</p>
      <ul>
        <li>Mỗi lần đặt hai nhóm đồng xu cùng số lượng lên cân hai đĩa, cán cân chỉ có thể trả về đúng <b>1 trong 3 kết quả</b>: <i>Đĩa Trái nhẹ hơn</i>, <i>Đĩa Phải nhẹ hơn</i>, hoặc <i>Hai đĩa thăng bằng</i>.</li>
        <li>Vì vậy, <code>1</code> lần cân chỉ chia được thành tối đa <code>3</code> nhánh kết quả; còn <code>2</code> lần cân liên tiếp chỉ tạo ra được tối đa <code>3 × 3 = 9</code> nhánh kết quả khác nhau!</li>
        <li>Theo nguyên lý chuồng bồ câu (Dirichlet): đem <code>27</code> khả năng vị trí của đồng xu giả nhốt vào tối đa <code>9</code> nhánh kết quả của 2 lần cân, chắc chắn tồn tại ít nhất một nhánh chứa từ <code>27 ÷ 9 = 3</code> đồng xu trở lên! Nếu rơi vào nhánh xấu nhất đó, hết 2 lần cân ta vẫn còn <code>3</code> đồng xu nghi vấn chưa thể biết đồng nào là giả.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số lần cân cần thiết bắt buộc phải <b>lớn hơn hoặc bằng <code>3</code> lần</b>.</p>

      <p><b>Bước 2 (Thiết lập chiến lược chia ba đều nhau theo lũy thừa cơ số 3):</b> Để không có nhánh nào bị phình to hơn nhánh khác trong trường hợp xấu nhất, ở mỗi lần cân ta luôn chia tập đồng xu đang nghi vấn thành <b>3 phần bằng hệt nhau</b> (1 phần lên đĩa Trái, 1 phần lên đĩa Phải, và 1 phần để ở Ngoài bàn cân):</p>
      <div class="math-block">3<sup>2</sup> = 9 &lt; 27 ≤ 3<sup>3</sup> = 27<br/>Sơ đồ thu hẹp phạm vi nghi vấn: 27 xu → 9 xu → 3 xu → 1 xu giả (sau đúng 3 lần cân)</div>
      <p>✅ <b>Chốt Bước 2:</b> Chia đều thành 3 nhóm bằng nhau giúp giảm số đồng xu nghi vấn đi đúng <code>3</code> lần sau mỗi lượt cân.</p>

      <p><b>Bước 3 (Mô tả tường minh thao tác và cách đọc kết quả ở từng lần cân từ Lần 1 đến Lần 3):</b></p>
      <ul>
        <li><b>Lần cân thứ 1 (thu hẹp từ <code>27</code> xu xuống còn <code>9</code> xu):</b> chia <code>27</code> đồng xu thành 3 nhóm <code>A, B, C</code> mỗi nhóm đúng <code>9</code> xu. Đặt nhóm <code>A</code> (<code>9</code> xu) lên đĩa Trái, đặt nhóm <code>B</code> (<code>9</code> xu) lên đĩa Phải, để nhóm <code>C</code> (<code>9</code> xu) trên bàn. Vì xu giả nhẹ hơn xu thật: nếu đĩa Trái bốc cao hơn ⇒ xu giả thuộc nhóm <code>A</code>; nếu đĩa Phải bốc cao hơn ⇒ xu giả thuộc nhóm <code>B</code>; nếu hai đĩa thăng bằng (tức cả 18 xu trên cân đều thật) ⇒ xu giả chắc chắn thuộc nhóm <code>C</code>! Dù xảy ra kết quả nào cũng chỉ còn đúng <b><code>9</code> xu nghi vấn</b>.</li>
        <li><b>Lần cân thứ 2 (thu hẹp từ <code>9</code> xu xuống còn <code>3</code> xu):</b> lấy <code>9</code> đồng xu nghi vấn vừa khoanh vùng được chia tiếp thành 3 nhóm nhỏ, mỗi nhóm <code>3</code> xu. Đặt <code>3</code> xu lên đĩa Trái, <code>3</code> xu lên đĩa Phải, để <code>3</code> xu ở ngoài. Áp dụng đúng quy tắc đọc cân như trên (lấy bên đĩa cao hơn, hoặc lấy nhóm ngoài nếu cân bằng), ta luôn thu hẹp xuống chỉ còn đúng <b><code>3</code> xu nghi vấn</b>.</li>
        <li><b>Lần cân thứ 3 (thu hẹp từ <code>3</code> xu xuống đích danh <code>1</code> xu giả):</b> trong <code>3</code> xu cuối cùng, đặt <code>1</code> xu lên đĩa Trái, <code>1</code> xu lên đĩa Phải, để <code>1</code> xu ở ngoài. Đĩa nào cao hơn thì đồng xu trên đĩa đó là giả; nếu hai đĩa thăng bằng thì đồng xu để ở ngoài chính là đồng xu giả!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Quy trình 3 lần cân hoạt động kín kẽ cho tất cả các nhánh mà không bỏ sót bất kỳ tình huống nào.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra tổng số nhánh lá ở Lần cân 3: Lần 1 có <code>3</code> nhánh × Lần 2 mỗi nhánh rẽ <code>3</code> × Lần 3 mỗi nhánh rẽ <code>3</code> cho đúng <code>3 × 3 × 3 = 27</code> nhánh lá, mỗi nhánh lá chỉ đích danh đúng <code>1</code> đồng xu trong <code>27</code> đồng xu của kho báu ✓! Kết hợp cả hai chiều (2 lần không đủ, 3 lần luôn thành công), cần thực hiện ít nhất <b>3</b> lần cân.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chứng minh bằng trò chơi đối kháng "Kẻ giấu xu tinh quái" không cần đếm cây 9 nhánh):</b> Hãy tưởng tượng có một thần giữ kho tinh quái luôn cố tình đẩy đồng xu giả vào <b>nhóm đông nhất</b> sau mỗi lần bạn cân để bắt bạn phải cân nhiều lần nhất! Giả sử trước một lần cân bạn đang cầm <code>M</code> đồng xu nghi vấn và chia chúng thành 3 phần <code>M = x + y + x</code> (hai đĩa phải đặt cùng số lượng là <code>x</code> xu để so sánh được với nhau, còn để ngoài <code>y = M − 2x</code> xu):</p>
      <ul>
        <li>Tổng của 3 nhóm là <code>x + x + y = M</code>. Không thể cả ba nhóm đều có ít hơn <code>M ÷ 3</code> đồng xu (vì khi đó cộng cả 3 nhóm lại sẽ nhỏ hơn <code>M</code>!).</li>
        <li>Vì vậy, dù bạn chọn <code>x</code> khéo đến mấy, nhóm đông nhất trong 3 nhóm luôn có số lượng <b>lớn hơn hoặc bằng <code>M ÷ 3</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Theo dõi số xu nghi vấn còn lại nếu chỉ được phép cân <code>2</code> lần):</b></p>
      <ul>
        <li><b>Sau Lần cân 1 (bắt đầu từ <code>M = 27</code> xu):</b> nếu bạn đặt mỗi đĩa <code>x = 9</code> xu (ngoài <code>9</code>) thì cả 3 nhóm đều là <code>9</code>; nếu bạn đặt <code>x ≥ 10</code> thì khi cân lệch nhóm trên đĩa có <code>x ≥ 10 &gt; 9</code> xu; nếu bạn đặt <code>x ≤ 8</code> thì khi cân bằng nhóm để ngoài có <code>27 − 2x ≥ 11 &gt; 9</code> xu! Vậy trong trường hợp xấu nhất sau Lần 1 luôn còn <b>ít nhất <code>9</code> đồng xu</b>.</li>
        <li><b>Sau Lần cân 2 (bắt đầu từ ít nhất <code>9</code> xu):</b> lập luận tương tự, nhóm đông nhất sau Lần 2 luôn còn <b>ít nhất <code>9 ÷ 3 = 3</code> đồng xu</b> (vẫn nhiều hơn <code>1</code> đồng xu nên chưa thể chỉ ra xu giả!).</li>
      </ul>
      <div class="math-block">Xấu nhất sau Lần 1 ≥ 27 ÷ 3 = 9 xu &nbsp;⇒&nbsp; Xấu nhất sau Lần 2 ≥ 9 ÷ 3 = 3 xu (&gt; 1 xu)<br/>⇒ Xấu nhất sau Lần 3 mới giảm về 3 ÷ 3 = 1 xu (Cần ít nhất 3 lần cân!)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mở rộng quy tắc này cho bạn công thức tổng quát của mọi đề thi HSG: từ <code>4..9</code> xu cần ít nhất <code>2</code> lần cân; từ <code>10..27</code> xu đều cần ít nhất <b>3</b> lần cân; và ngay từ <code>28</code> xu trở lên (nhóm đông nhất Lần 1 đã là <code>10</code> xu!) bắt buộc phải sang <code>4</code> lần cân!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Mã hóa <code>27</code> đồng xu sang Hệ Tam Phân cơ số 3 — Cân cố định không cần chờ kết quả trước!):</b> Đây là phương pháp Khoa học Máy tính khiến các giám khảo Toán – Tin cực kỳ thích thú: ta có thể viết sẵn danh sách 3 lần cân lên giấy ngay từ đầu mà lần cân sau không cần nhìn kết quả lần cân trước! Đánh số <code>27</code> đồng xu từ <code>0</code> đến <code>26</code>, rồi đổi mỗi số sang <b>mã cơ số 3 có 3 chữ số</b> <span class="m-inline">(c<sub>2</sub>c<sub>1</sub>c<sub>0</sub>)<sub>3</sub></span> (tức <span class="m-inline">9 × c<sub>2</sub> + 3 × c<sub>1</sub> + c<sub>0</sub></span>, chạy từ <code>000</code> đến <code>222</code>):</p>
      <ul>
        <li>Ở hàng đơn vị <span class="m-inline">c<sub>0</sub></span>: trong 27 mã từ <code>000</code> đến <code>222</code> có đúng <code>9</code> xu mang chữ số <code>0</code>, <code>9</code> xu mang chữ số <code>1</code>, và <code>9</code> xu mang chữ số <code>2</code>.</li>
        <li>Ở hàng ba <span class="m-inline">c<sub>1</sub></span> và hàng chín <span class="m-inline">c<sub>2</sub></span> cũng hoàn toàn đối xứng như vậy: mỗi chữ số <code>0, 1, 2</code> đều xuất hiện ở đúng <code>9</code> đồng xu!</li>
      </ul>
      <p><b>Bước 2 (Thực hiện 3 lượt cân đọc thẳng từng chữ số của đồng xu giả):</b> Với mỗi hàng chữ số (Lần 1 cho hàng <span class="m-inline">c<sub>2</sub></span>, Lần 2 cho hàng <span class="m-inline">c<sub>1</sub></span>, Lần 3 cho hàng <span class="m-inline">c<sub>0</sub></span>), ta luôn đặt <b><code>9</code> xu có chữ số bằng <code>0</code> lên đĩa Trái</b> và <b><code>9</code> xu có chữ số bằng <code>2</code> lên đĩa Phải</b> (hai đĩa cân bằng quân số <code>9</code> đấu <code>9</code>, còn <code>9</code> xu có chữ số <code>1</code> nằm ngoài):</p>
      <div class="math-block">Đĩa Trái nhẹ hơn ⇒ chữ số của xu giả ở hàng đó là 0<br/>Hai đĩa thăng bằng ⇒ chữ số của xu giả ở hàng đó là 1<br/>Đĩa Phải nhẹ hơn ⇒ chữ số của xu giả ở hàng đó là 2</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử ví dụ xu giả là xu số <code>14</code> có mã tam phân <code>(112)<sub>3</sub></code> (vì <code>1 × 9 + 1 × 3 + 2 = 14</code>): Lần 1 cân bằng (ghi <code>1</code>), Lần 2 cân bằng (ghi <code>1</code>), Lần 3 đĩa Phải nhẹ hơn (ghi <code>2</code>) — ghép 3 chữ số đọc ra ngay xu số <code>14</code> sau đúng <b>3</b> lần cân!</p>
    `
  });

  upgradeDetailedV26('111-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>17</b>. Sau lần cân đầu chia <code>(k, k, 25 − 2k)</code>, hai lần cân sau chỉ xử lý tối đa <code>9</code> viên nên cần <code>k ≤ 9</code> và <code>25 − 2k ≤ 9</code>; giải ra <code>k ∈ {8, 9}</code>, cho tổng các giá trị hợp lệ là <code>8 + 9 = 17</code>.`,
    answerCalcHtml: `Điều kiện để 2 lần cân sau luôn giải quyết xong là <code>k ≤ 9</code> và <code>25 − 2k ≤ 9</code> (tức <code>2k ≥ 16</code> hay <code>k ≥ 8</code>). Vậy <code>k ∈ {8, 9}</code>, tổng các giá trị là <code>8 + 9 =</code> <b>17</b>.`,
    answerVerifyHtml: `Thử lại: với <code>k = 8</code> chia <code>(8, 8, 9)</code> và <code>k = 9</code> chia <code>(9, 9, 7)</code> mọi nhánh đều <code>≤ 9</code>; còn <code>k = 7</code> (ngoài <code>11</code>) hay <code>k = 10</code> (đĩa <code>10</code>) đều vượt quá <code>9</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Theo dõi số viên ngọc nghi vấn ở cả 3 nhánh kết quả sau lần cân đầu tiên của An):</b> Ở lần cân thứ nhất, bạn An đặt <code>k</code> viên ngọc lên đĩa Trái, đặt <code>k</code> viên ngọc lên đĩa Phải (với <code>k ≥ 1</code> và <code>2 × k ≤ 25</code> nên <code>1 ≤ k ≤ 12</code>), và để phần còn lại gồm <code>25 − 2 × k</code> viên ngọc ở ngoài bàn cân. Tùy theo trạng thái cán cân ở lần đầu:</p>
      <ul>
        <li><b>Nhánh 1 (Đĩa Trái cao hơn / nhẹ hơn):</b> viên ngọc giả nhẹ hơn chắc chắn nằm trong nhóm <b><code>k</code> viên</b> trên đĩa Trái.</li>
        <li><b>Nhánh 2 (Đĩa Phải cao hơn / nhẹ hơn):</b> viên ngọc giả nhẹ hơn chắc chắn nằm trong nhóm <b><code>k</code> viên</b> trên đĩa Phải.</li>
        <li><b>Nhánh 3 (Hai đĩa thăng bằng):</b> cả <code>2 × k</code> viên trên hai đĩa đều là ngọc thật, nên viên ngọc giả chắc chắn nằm trong nhóm <b><code>25 − 2 × k</code> viên</b> để ở ngoài bàn cân.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Sau lần cân đầu tiên, An sẽ phải bước vào 2 lần cân còn lại với <code>k</code> viên ngọc (nếu cân lệch) hoặc <code>25 − 2 × k</code> viên ngọc (nếu cân bằng).</p>

      <p><b>Bước 2 (Thiết lập điều kiện cần từ sức chứa tối đa <code>3 × 3 = 9</code> viên của 2 lần cân còn lại):</b> Vì tổng cộng chỉ được cân tối đa <code>3</code> lần, sau lần cân đầu An chỉ còn lại nhiều nhất <b><code>2</code> lần cân</b>:</p>
      <ul>
        <li>Như đã chứng minh ở bài toán cân hai đĩa, mỗi lần cân chỉ chia tối đa thành 3 kết quả nên <code>2</code> lần cân chỉ có tối đa <code>3 × 3 = 9</code> nhánh kết quả — nghĩa là chỉ đảm bảo tìm chắc chắn viên giả khi số viên nghi vấn còn lại <b>không vượt quá <code>9</code> viên</b>!</li>
        <li>Để chắc chắn thành công trong <i>mọi trường hợp xấu nhất</i> (dù lần 1 cân lệch hay cân thăng bằng), cả nhóm trên đĩa (<code>k</code> viên) lẫn nhóm để ngoài (<code>25 − 2 × k</code> viên) đều phải nhỏ hơn hoặc bằng <code>9</code>:</li>
      </ul>
      <div class="math-block">Điều kiện 1: k ≤ 9<br/>Điều kiện 2: 25 − 2 × k ≤ 9 &nbsp;⇔&nbsp; 2 × k ≥ 16<br/>⇔ k ≥ 8</div>
      <p>✅ <b>Chốt Bước 2:</b> Kết hợp hai bất đẳng thức <code>k ≥ 8</code> và <code>k ≤ 9</code>, số nguyên dương <code>k</code> chỉ có thể nhận hai giá trị ứng viên là <code>k = 8</code> hoặc <code>k = 9</code>.</p>

      <p><b>Bước 3 (Xây dựng quy trình cân cụ thể chứng minh cả <code>k = 8</code> và <code>k = 9</code> đều thành công 100% và tính tổng):</b></p>
      <ul>
        <li><b>Kiểm tra <code>k = 8</code> (Lần 1 chia 3 nhóm <code>8 – 8 – 9</code>):</b> nếu cân bằng còn <code>9</code> viên thì Lần 2 chia <code>3 – 3 – 3</code> và Lần 3 chia <code>1 – 1 – 1</code> (xong!); nếu cân lệch còn <code>8</code> viên thì Lần 2 chia <code>3 – 3 – 2</code>: khi rơi vào nhóm <code>3</code> viên Lần 3 cân <code>1</code> đấu <code>1</code> (để ngoài <code>1</code>), còn khi rơi vào nhóm <code>2</code> viên Lần 3 cân <code>1</code> đấu <code>1</code> (bên nhẹ là giả!) ⇒ Thành công 100%, <b>nhận <code>k = 8</code></b>!</li>
        <li><b>Kiểm tra <code>k = 9</code> (Lần 1 chia 3 nhóm <code>9 – 9 – 7</code>):</b> nếu cân lệch còn <code>9</code> viên thì Lần 2 chia <code>3 – 3 – 3</code>, Lần 3 chia <code>1 – 1 – 1</code> (xong!); nếu cân bằng còn <code>7</code> viên thì Lần 2 chia <code>3 – 3 – 1</code>: khi rơi vào nhóm <code>3</code> viên Lần 3 cân <code>1</code> đấu <code>1</code>, còn khi Lần 2 cân bằng thì biết ngay viên lẻ thứ 7 để ngoài là giả (chỉ mất 2 lần cân!) ⇒ Thành công 100%, <b>nhận <code>k = 9</code></b>!</li>
        <li>Đọc kỹ câu hỏi (tính <b>tổng tất cả các giá trị nguyên dương của <code>k</code></b>): ta thực hiện phép cộng <code>8 + 9 = 17</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Có đúng hai giá trị hợp lệ là <code>k = 8</code> và <code>k = 9</code>, cho tổng bằng <code>17</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trực tiếp hai giá trị sát biên bị loại để thấy rõ ranh giới: nếu đặt <code>k = 7</code> viên mỗi đĩa thì nhóm ngoài có <code>25 − 14 = 11</code> viên (khi lần 1 cân bằng, Lần 2 dù chia <code>4 – 4 – 3</code> thì khi cân lệch vẫn còn <code>4</code> viên cho Lần 3 duy nhất, không thể giải xong!); nếu đặt <code>k = 10</code> viên mỗi đĩa thì khi lần 1 cân lệch còn ngay <code>10</code> viên (Lần 2 chia <code>3 – 3 – 4</code> cũng kẹt ở nhánh <code>4</code> viên!). Vậy tổng các giá trị hợp lệ của <code>k</code> chắc chắn bằng <b>17</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Lập hàm "Nhánh xấu nhất sau Lần cân 1" <span class="m-inline">W(k) = max(k, 25 − 2k)</span> cho toàn bộ <code>k = 1..12</code>):</b> Với <code>25</code> viên ngọc, số viên <code>k</code> đặt trên mỗi đĩa ở lần đầu chỉ có thể chọn trong <code>12</code> số nguyên dương từ <code>1</code> đến <code>12</code> (vì <code>2 × 12 = 24 ≤ 25</code>, còn <code>2 × 13 = 26 &gt; 25</code> không đủ ngọc để đặt). Gọi <code>W(k)</code> là số viên ngọc nhiều nhất còn lại sau Lần cân 1 (lấy số lớn hơn giữa <code>k</code> và <code>25 − 2 × k</code>).</p>
      <p><b>Bước 2 (Quét bảng 12 giá trị <code>k = 1..12</code> đối chiếu với ngưỡng trần <code>9</code> viên của 2 lần cân cuối):</b></p>
      <ul>
        <li>Khi <code>k</code> tăng từ <code>1</code> lên <code>7</code>: số viên để ngoài <code>25 − 2 × k</code> giảm dần lần lượt là <code>23, 21, 19, 17, 15, 13, 11</code> — tất cả đều <b>lớn hơn hoặc bằng <code>11 &gt; 9</code></b>! (Chỉ cần lần 1 hai đĩa thăng bằng là An thua ngay vì 2 lần cân không xử lý nổi từ 10 viên trở lên ⇒ Loại sạch <code>k = 1..7</code>).</li>
        <li>Tại <b><code>k = 8</code></b>: ba nhóm là <code>(8, 8, 9)</code> nên nhánh lớn nhất là <code>W(8) = max(8, 9) = 9 ≤ 9</code> ⇒ <b>Đạt chuẩn!</b></li>
        <li>Tại <b><code>k = 9</code></b>: ba nhóm là <code>(9, 9, 7)</code> nên nhánh lớn nhất là <code>W(9) = max(9, 7) = 9 ≤ 9</code> ⇒ <b>Đạt chuẩn!</b></li>
        <li>Khi <code>k</code> tăng tiếp lên <code>10, 11, 12</code>: bản thân nhánh trên đĩa <code>k</code> đã bằng <code>10, 11, 12</code> — tất cả đều <b>lớn hơn hoặc bằng <code>10 &gt; 9</code></b>! (Chỉ cần lần 1 cân nghiêng về một bên là An thua ngay ⇒ Loại sạch <code>k = 10..12</code>).</li>
      </ul>
      <div class="math-block">Bảng W(k) cho k = 7, 8, 9, 10 lần lượt là: 11 (&gt; 9), &nbsp; 9 (≤ 9 ✓), &nbsp; 9 (≤ 9 ✓), &nbsp; 10 (&gt; 9)<br/>Tập giá trị hợp lệ của k = {8, 9} &nbsp;⇒&nbsp; Tổng = 8 + 9 = 17</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhìn vào bảng trên ta còn rút ra một bài học sâu sắc của Lý thuyết Thông tin: với <code>27</code> xu thì chỉ có duy nhất 1 cách mở đầu là <code>k = 9</code> (<code>9–9–9</code>), nhưng vì <code>25</code> nhỏ hơn trần <code>27</code> hai đơn vị nên xuất hiện "độ rơ linh hoạt" cho phép mở đầu bằng cả <code>k = 8</code> lẫn <code>k = 9</code>! Tổng <code>8 + 9 =</code> <b>17</b> khớp 100% với Cách 1.</p>
    `
  });

  upgradeDetailedV26('111-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>10 lần</b> đo. Mỗi lần thử tín hiệu chỉ cho <code>2</code> kết quả (Còn thông hoặc Mất tín hiệu), nên <code>9</code> lần đo chỉ phân biệt tối đa <code>2<sup>9</sup> = 512 &lt; 1000</code> đoạn cáp; vì <code>512 &lt; 1000 ≤ 1024 = 2<sup>10</sup></code>, thuật toán chia đôi chính giữa luôn khoanh đúng đoạn <code>1 km</code> đứt sau tối đa <code>10 lần</code> đo.`,
    answerCalcHtml: `Với <code>k</code> lần đo nhị phân phân biệt được tối đa <code>2<sup>k</sup></code> đoạn cáp. Vì <code>2<sup>9</sup> = 512 &lt; 1000 ≤ 1024 = 2<sup>10</sup></code>, số lần đo ít nhất là <code>k =</code> <b>10 lần</b>.`,
    answerVerifyHtml: `Kiểm chứng dãy chia đôi nhánh xấu nhất từ <code>1000</code> đoạn: <code>1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1</code> đoạn, trải qua đúng <code>10</code> phép đo để về <code>1</code> đoạn.`,
    solutionHtml: `
      <p><b>Bước 1 (Hiểu cơ chế khoanh vùng của 1 phép đo và chứng minh <code>9</code> lần đo không bao giờ đủ):</b> Tuyến cáp dài <code>1000 km</code> từ trạm <code>0</code> đến trạm <code>1000</code> gồm đúng <code>1000</code> đoạn cáp đơn vị dài <code>1 km</code> nối tiếp nhau. Khi kỹ sư cử tàu ra hộp kỹ thuật tại ki-lô-mét thứ <code>m</code> (<code>1 ≤ m ≤ 999</code>) để bắn tín hiệu thử từ trạm <code>0</code> tới hộp <code>m</code>:</p>
      <ul>
        <li>Nếu máy báo <b>"MẤT TÍN HIỆU"</b>: vết đứt nằm trên chặng từ <code>0</code> đến <code>m</code> (gồm <code>m</code> đoạn cáp đầu).</li>
        <li>Nếu máy báo <b>"CÒN THÔNG"</b>: chặng từ <code>0</code> đến <code>m</code> hoàn toàn lành lặn, nên vết đứt nằm trên chặng từ <code>m</code> đến <code>1000</code> (gồm <code>1000 − m</code> đoạn cáp sau).</li>
        <li>Vì mỗi lần đo chỉ trả về <b>1 trong 2 câu trả lời</b> (khác với cân đĩa có 3 câu trả lời!), nên <code>1</code> lần đo tạo tối đa <code>2</code> nhánh kết quả, <code>2</code> lần đo tạo tối đa <code>2 × 2 = 4</code> nhánh... Tính nhân đôi liên tiếp tới <code>9</code> lần đo: <span class="m-inline">2<sup>9</sup> = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 512</span> nhánh kết quả!</li>
        <li>Đem <code>1000</code> đoạn cáp chia vào tối đa <code>512</code> nhánh kết quả của 9 lần đo, vì <code>1000 &gt; 512</code> nên chắc chắn có nhánh chứa từ <code>2</code> đoạn cáp trở lên (không thể biết đoạn nào trong 2 đoạn đó bị đứt!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Với <code>9</code> lần đo không thể đảm bảo tìm ra đoạn đứt trong mọi trường hợp; số lần đo bắt buộc phải <b>lớn hơn hoặc bằng <code>10</code></b>.</p>

      <p><b>Bước 2 (Đối chiếu với lũy thừa <span class="m-inline">2<sup>10</sup> = 1024</span> và thiết lập chiến lược Tìm kiếm Nhị phân):</b> Nhân đôi thêm một lần nữa từ <code>512</code> ta được <span class="m-inline">2<sup>10</sup> = 512 × 2 = 1024</span>:</p>
      <div class="math-block">2<sup>9</sup> = 512 &lt; 1000 ≤ 1024 = 2<sup>10</sup><br/>Chiến lược tối ưu: Luôn đo tại hộp kỹ thuật chia đôi chính giữa đoạn cáp đang nghi vấn!</div>
      <p><i>Giải thích cách chia khi số đoạn lẻ:</i> Nếu đoạn cáp đang nghi vấn gồm số chẵn <code>2a</code> đoạn thì đo ngay điểm giữa chia thành <code>a</code> và <code>a</code>; nếu gồm số lẻ <code>2a + 1</code> đoạn thì đo tại hộp chia thành <code>a</code> đoạn bên này và <code>a + 1</code> đoạn bên kia (nhánh xấu nhất chỉ còn <code>a + 1</code> đoạn).</p>
      <p>✅ <b>Chốt Bước 2:</b> Vì <code>1000 ≤ 1024</code>, thuật toán chia đôi chính giữa (Binary Search) sẽ thu hẹp phạm vi về đúng <code>1</code> đoạn sau không quá <code>10</code> lần đo.</p>

      <p><b>Bước 3 (Mô phỏng chi tiết cả <code>10</code> lần đo trên nhánh xấu nhất từ <code>1000</code> đoạn về <code>1</code> đoạn):</b> Hãy theo dõi số đoạn cáp nghi vấn còn lại tối đa sau từng lượt tàu ra đo:</p>
      <ul>
        <li><b>Lần đo 1:</b> từ <code>1000</code> đoạn, đo tại hộp số <code>500</code> (chia <code>500</code> và <code>500</code>) ⇒ còn lại tối đa <b><code>500</code> đoạn</b>.</li>
        <li><b>Lần đo 2:</b> từ <code>500</code> đoạn, đo tại điểm giữa (chia <code>250</code> và <code>250</code>) ⇒ còn lại tối đa <b><code>250</code> đoạn</b>.</li>
        <li><b>Lần đo 3:</b> từ <code>250</code> đoạn, đo tại điểm giữa (chia <code>125</code> và <code>125</code>) ⇒ còn lại tối đa <b><code>125</code> đoạn</b>.</li>
        <li><b>Lần đo 4:</b> từ <code>125</code> đoạn, chia thành <code>62</code> và <code>63</code> ⇒ nhánh xấu nhất còn <b><code>63</code> đoạn</b>.</li>
        <li><b>Lần đo 5:</b> từ <code>63</code> đoạn, chia thành <code>31</code> và <code>32</code> ⇒ nhánh xấu nhất còn <b><code>32</code> đoạn</b> (đã rơi đúng vào lũy thừa <span class="m-inline">2<sup>5</sup> = 32</span>!).</li>
        <li><b>Các lần đo 6, 7, 8, 9, 10:</b> chia đôi chẵn tuyệt đối qua 5 bước cuối: Lần 6 còn <code>32 ÷ 2 = 16</code> đoạn; Lần 7 còn <code>16 ÷ 2 = 8</code> đoạn; Lần 8 còn <code>8 ÷ 2 = 4</code> đoạn; Lần 9 còn <code>4 ÷ 2 = 2</code> đoạn; và <b>Lần 10</b> đo tại hộp nối giữa <code>2</code> đoạn cuối cùng ⇒ chỉ định chính xác <b><code>1</code> đoạn <code>1 km</code> bị đứt</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Sau tối đa <code>10</code> lần đo, phạm vi nghi vấn luôn thu về đúng <code>1</code> đoạn cáp duy nhất.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> So sánh hiệu quả thuật toán: nếu đi kiểm tra tuần tự từng hộp <code>1, 2, 3, ...</code> thì trường hợp xấu nhất mất tới <code>999</code> lần cử tàu ra biển; nhờ thuật toán Tìm kiếm Nhị phân chia đôi liên tiếp, kỹ sư rút xuống chỉ còn <code>10</code> lần đo (tiết kiệm gần <code>100</code> lần công sức!), và không thể giảm xuống <code>9</code> lần vì <code>512 &lt; 1000</code>. Kết luận cần thực hiện ít nhất <b>10</b> lần đo.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chia theo các cột mốc lũy thừa của 2 là <code>512, 256, 128, ...</code> để luôn bổ đôi chẵn tắp!):</b> Thay vì chia <code>1000</code> thành <code>500 + 500</code> rồi lát sau gặp các số lẻ <code>125, 63</code>, trong Khoa học Máy tính ta có thể tưởng tượng nối thêm <code>24</code> đoạn cáp "ảo" luôn thông suốt ở cuối tuyến (từ mốc <code>1000</code> tới mốc <code>1024</code>) để tổng độ dài tròn khít <span class="m-inline">1024 = 2<sup>10</sup></span> đoạn!</p>
      <p><b>Bước 2 (Theo dõi 10 bước bổ đôi lũy thừa của 2 và chứng minh 9 bước vẫn còn kẹt 2 đoạn):</b></p>
      <ul>
        <li>Trên tuyến <code>1024</code> đoạn (trong đó vết đứt thật sự nằm ở <code>1000</code> đoạn đầu): <b>Lần 1</b> đo ngay tại hộp kỹ thuật số <b><code>512</code></b>!</li>
        <li>Nếu tại hộp <code>512</code> báo <i>"Mất tín hiệu"</i>: vết đứt nằm trong <code>512</code> đoạn đầu hoàn toàn là cáp thật! Chín lần đo tiếp theo từ Lần 2 đến Lần 10 bổ đôi chẵn tắp không dư một đơn vị nào: <code>512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1</code> (đúng <code>1 + 9 = 10</code> lần đo!).</li>
        <li>Nếu tại hộp <code>512</code> báo <i>"Còn thông"</i>: vết đứt nằm trong <code>1000 − 512 = 488</code> đoạn thật phía sau (nhỏ hơn <code>512</code>). Lần 2 ta đo tại hộp <code>512 + 256 = 768</code>... Ở bất kỳ bước nào nếu điểm chia rơi vượt ra ngoài mốc <code>1000</code> (vào vùng cáp ảo) thì không cần cử tàu đi đo cũng biết chắc chắn tại mốc ảo là mất tín hiệu, tức tốn ít hơn hoặc bằng <code>10</code> lần đo!</li>
      </ul>
      <div class="math-block">Chuỗi lũy thừa cơ số 2: 1024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1 (đúng 10 bước chia đôi)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ngược lại, bất kỳ chiến lược nào nếu chỉ có <code>9</code> lần đo thì ở Lần 1 dù cắt tại hộp <code>m</code> nào trong <code>1..999</code>, một trong hai bên <code>m</code> hoặc <code>1000 − m</code> cũng phải lớn hơn hoặc bằng <code>500 &gt; 256 = 2<sup>8</sup></code>, nên 8 lần đo còn lại không tài nào giải quyết xong nhánh lớn đó! Kiểm chứng hai chiều khẳng định chính xác <b>10</b> lần đo.</p>
    `
  });

  upgradeDetailedV26('111-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>12 đồng xu</b>. Ở lần cân đầu chia <code>(k, k, m)</code>: nhánh cân lệch giới hạn <code>2k ≤ 9</code> nên <code>k ≤ 4</code>, còn nhánh cân bằng bỏ kết quả 3 lần bằng nhau giới hạn <code>2m ≤ 8</code> nên <code>m ≤ 4</code>; cực đại đạt <code>N = 4 + 4 + 4 = 12</code>.`,
    answerCalcHtml: `Lần 1 chia <code>(k, k, m)</code>: cân lệch cần <code>2k ≤ 9</code> nên <code>k ≤ 4</code>; cân bằng cần <code>2m ≤ 8</code> nên <code>m ≤ 4</code>. Cực đại <code>N = 4 + 4 + 4 =</code> <b>12 đồng xu</b>.`,
    answerVerifyHtml: `Kiểm chứng công thức <code>N<sub>max</sub> = (3<sup>n</sup> − 3) ÷ 2</code>: tại <code>n = 2</code> cho <code>3</code> xu; tại <code>n = 3</code> cho <code>(27 − 3) ÷ 2 = 12</code> xu với sơ đồ tráo chéo giải trọn <code>24</code> kịch bản.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh chặn trên từ gốc vì sao <code>N</code> không thể vượt quá <code>12</code> đồng xu):</b> Vì đề bài yêu cầu vừa chỉ ra đồng xu giả <b>vừa kết luận được nó nặng hơn hay nhẹ hơn</b>, mỗi đồng xu thứ <code>i</code> mang tới <b><code>2</code> kịch bản cần phân biệt</b> là <i>"xu <code>i</code> giả-nặng"</i> và <i>"xu <code>i</code> giả-nhẹ"</i> (tổng cộng <code>N</code> đồng xu có <code>2 × N</code> kịch bản). Giả sử ở Lần cân 1, ta đặt <code>k</code> xu lên đĩa Trái, <code>k</code> xu lên đĩa Phải, và để <code>m = N − 2 × k</code> xu ở ngoài bàn cân (sau Lần 1 chỉ còn lại <code>2</code> lần cân, tối đa tạo được <code>3 × 3 = 9</code> nhánh kết quả):</p>
      <ul>
        <li><b>Xét khi Lần 1 đĩa Trái nhẹ hơn đĩa Phải:</b> lúc này các xu ở ngoài đều là xu thật; đồng xu giả hoặc là 1 trong <code>k</code> xu đĩa Trái bị <i>giả-nhẹ</i> (<code>k</code> kịch bản), hoặc là 1 trong <code>k</code> xu đĩa Phải bị <i>giả-nặng</i> (<code>k</code> kịch bản) — tổng cộng nhánh này chứa <b><code>2 × k</code> kịch bản</b>! Để 2 lần cân còn lại (tối đa <code>9</code> kết quả) phân biệt hết được chúng thì bắt buộc <code>2 × k ≤ 9</code>; vì <code>2 × k</code> là số chẵn nên <code>2 × k ≤ 8</code>, chia <code>2</code> được <b><code>k ≤ 4</code></b>!</li>
        <li><b>Xét khi Lần 1 hai đĩa thăng bằng:</b> lúc này đồng xu giả nằm trong <code>m</code> xu để ngoài (gồm <b><code>2 × m</code> kịch bản</b> nặng hoặc nhẹ). Trong <code>9</code> kết quả của 2 lần cân sau, riêng kết quả <i>"Lần 2 thăng bằng VÀ Lần 3 cũng thăng bằng"</i> có nghĩa là đồng xu giả chưa từng chạm mặt bàn cân lần nào cả — nên dù biết nó là đồng nào cũng <b>tuyệt đối không thể biết nó nặng hơn hay nhẹ hơn</b>! Loại bỏ <code>1</code> nhánh vô dụng đó, chỉ còn tối đa <code>9 − 1 = 8</code> nhánh dùng được, nên <code>2 × m ≤ 8</code>, chia <code>2</code> được <b><code>m ≤ 4</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi chiến lược cân hợp lệ đều bị chặn bởi <code>k ≤ 4</code> và <code>m ≤ 4</code>.</p>

      <p><b>Bước 2 (Cộng giới hạn của cả 3 nhóm ở Lần cân 1 để khóa trần <code>N ≤ 12</code>):</b></p>
      <div class="math-block">N = k (đĩa Trái) + k (đĩa Phải) + m (ngoài bàn cân) ≤ 4 + 4 + 4 = 12 (đồng xu)</div>
      <p>Muốn đạt được dấu bằng <code>N = 12</code> đồng xu, ở Lần cân 1 ta bắt buộc phải chia thành 3 nhóm đều nhau mỗi nhóm <code>4</code> xu: <span class="m-inline">A<sub>1</sub>, A<sub>2</sub>, A<sub>3</sub>, A<sub>4</sub></span> (đặt đĩa Trái), <span class="m-inline">B<sub>1</sub>, B<sub>2</sub>, B<sub>3</sub>, B<sub>4</sub></span> (đặt đĩa Phải), và <span class="m-inline">C<sub>1</sub>, C<sub>2</sub>, C<sub>3</sub>, C<sub>4</sub></span> (để ngoài bàn cân).</p>
      <p>✅ <b>Chốt Bước 2:</b> Không thể giải được cho <code>13</code> đồng xu trở lên; giờ ta chỉ cần dựng thuật toán 3 lần cân thành công 100% cho <code>N = 12</code> đồng xu.</p>

      <p><b>Bước 3 (Trình bày đầy đủ thuật toán cân tráo chéo kinh điển giải trọn vẹn <code>12</code> đồng xu):</b> Sau Lần 1 cân <span class="m-inline">A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub></span> đấu với <span class="m-inline">B<sub>1</sub>B<sub>2</sub>B<sub>3</sub>B<sub>4</sub></span>:</p>
      <ul>
        <li><b>Trường hợp A — Lần 1 hai đĩa thăng bằng:</b> suy ra cả 8 xu nhóm <code>A</code> và <code>B</code> đều là <b>xu thật chuẩn</b>, xu giả thuộc <span class="m-inline">{C<sub>1</sub>, C<sub>2</sub>, C<sub>3</sub>, C<sub>4</sub>}</span>. Ở <b>Lần 2</b>, đặt <span class="m-inline">C<sub>1</sub>C<sub>2</sub>C<sub>3</sub></span> lên đĩa Trái đấu với 3 xu thật <span class="m-inline">A<sub>1</sub>A<sub>2</sub>A<sub>3</sub></span> ở đĩa Phải:
          <br/>– Nếu Lần 2 thăng bằng ⇒ <span class="m-inline">C<sub>4</sub></span> là xu giả; <b>Lần 3</b> cân <span class="m-inline">C<sub>4</sub></span> với xu thật <span class="m-inline">A<sub>1</sub></span> biết ngay <span class="m-inline">C<sub>4</sub></span> nặng hay nhẹ!
          <br/>– Nếu Lần 2 đĩa Trái nhẹ hơn ⇒ xu giả là <b>giả-nhẹ</b> nằm trong <span class="m-inline">{C<sub>1</sub>, C<sub>2</sub>, C<sub>3</sub>}</span>; <b>Lần 3</b> cân <span class="m-inline">C<sub>1</sub></span> đấu <span class="m-inline">C<sub>2</sub></span> (bên nhẹ là giả-nhẹ, bằng nhau thì <span class="m-inline">C<sub>3</sub></span> giả-nhẹ!). Nếu Lần 2 đĩa Trái nặng hơn thì xu giả là <b>giả-nặng</b> trong <span class="m-inline">{C<sub>1</sub>, C<sub>2</sub>, C<sub>3</sub>}</span>, Lần 3 cân <span class="m-inline">C<sub>1</sub></span> đấu <span class="m-inline">C<sub>2</sub></span> lấy bên nặng!</li>
        <li><b>Trường hợp B — Lần 1 cân lệch</b> (giả sử đĩa Trái nhẹ hơn đĩa Phải; trường hợp ngược lại chỉ cần đổi vai trò chữ <code>A</code> và <code>B</code>): lúc này 4 xu nhóm <code>C</code> là xu thật, còn 8 kịch bản nghi vấn là <span class="m-inline">{A<sub>1</sub>, A<sub>2</sub>, A<sub>3</sub>, A<sub>4</sub>}</span> có thể <i>giả-nhẹ</i> hoặc <span class="m-inline">{B<sub>1</sub>, B<sub>2</sub>, B<sub>3</sub>, B<sub>4</sub>}</span> có thể <i>giả-nặng</i>. Ở <b>Lần 2</b>, ta thực hiện nước cờ tráo chéo thiên tài: đặt <b><span class="m-inline">A<sub>1</sub>A<sub>2</sub>B<sub>1</sub></span> (đĩa Trái) đấu với <span class="m-inline">A<sub>3</sub>B<sub>2</sub>C<sub>1</sub></span> (đĩa Phải, dùng 1 xu thật <span class="m-inline">C<sub>1</sub></span>)</b>:
          <br/>– Nếu Lần 2 đĩa Trái vẫn nhẹ hơn ⇒ chỉ có thể do <span class="m-inline">A<sub>1</sub></span> giả-nhẹ, <span class="m-inline">A<sub>2</sub></span> giả-nhẹ, hoặc <span class="m-inline">B<sub>2</sub></span> giả-nặng; <b>Lần 3</b> cân <span class="m-inline">A<sub>1</sub></span> đấu <span class="m-inline">A<sub>2</sub></span> (bên nào nhẹ thì xu đó giả-nhẹ; bằng nhau thì <span class="m-inline">B<sub>2</sub></span> giả-nặng!).
          <br/>– Nếu Lần 2 đảo chiều sang đĩa Trái nặng hơn ⇒ chỉ do 2 xu bị tráo sang đĩa kia là <span class="m-inline">B<sub>1</sub></span> giả-nặng hoặc <span class="m-inline">A<sub>3</sub></span> giả-nhẹ; <b>Lần 3</b> cân <span class="m-inline">B<sub>1</sub></span> đấu xu thật <span class="m-inline">C<sub>1</sub></span> (nặng hơn thì <span class="m-inline">B<sub>1</sub></span> giả-nặng; bằng nhau thì <span class="m-inline">A<sub>3</sub></span> giả-nhẹ!).
          <br/>– Nếu Lần 2 thăng bằng ⇒ xu giả nằm trong 3 xu để ngoài là <span class="m-inline">A<sub>4</sub></span> giả-nhẹ, <span class="m-inline">B<sub>3</sub></span> giả-nặng, hoặc <span class="m-inline">B<sub>4</sub></span> giả-nặng; <b>Lần 3</b> cân <span class="m-inline">B<sub>3</sub></span> đấu <span class="m-inline">B<sub>4</sub></span> (bên nào nặng thì xu đó giả-nặng; bằng nhau thì <span class="m-inline">A<sub>4</sub></span> giả-nhẹ!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Thuật toán tráo chéo phân tách sạch sẽ toàn bộ <code>24</code> kịch bản thành từng nhánh đơn trị sau đúng 3 lần cân.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đếm tổng số kịch bản được giải quyết ở các lá Lần 3: Nhánh Lần 1 cân bằng giải <code>2 + 3 + 3 = 8</code> kịch bản; Nhánh Lần 1 Trái nhẹ hơn giải <code>3 + 2 + 3 = 8</code> kịch bản; Nhánh Lần 1 Phải nhẹ hơn đối xứng giải tiếp <code>8</code> kịch bản — tổng cộng khít <code>8 + 8 + 8 = 24</code> kịch bản của <code>12</code> đồng xu ✓! Vậy giá trị lớn nhất của <code>N</code> là <b>12</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Đếm tổng lượng thông tin để giải thích công thức Dyson <span class="m-inline">(3<sup>3</sup> − 3) ÷ 2 = 12</span> từ gốc):</b> Vì sao 3 lần cân có <code>27</code> kết quả mà lại chỉ giải được <code>24</code> kịch bản (ứng với <code>12</code> đồng xu) thay vì <code>26</code> kịch bản (<code>13</code> đồng xu)? Hãy nhìn vào toàn bộ <code>3 × 3 × 3 = 27</code> chuỗi kết quả có thể xảy ra của 3 lần cân (mỗi lần ghi <code>T</code> nếu Trái nặng, <code>B</code> nếu Bằng nhau, <code>P</code> nếu Phải nặng):</p>
      <ul>
        <li>Thứ nhất, chuỗi <code>(B, B, B)</code> (cả 3 lần đều thăng bằng) bị <b>loại</b> vì xu giả không lên cân lần nào nên không thể biết nặng hay nhẹ (còn <code>27 − 1 = 26</code> chuỗi).</li>
        <li>Thứ hai, ở Lần cân 1 đầu tiên ta chưa hề có sẵn đồng xu thật nào làm mốc, nên hai đĩa cân Lần 1 bắt buộc phải đặt cùng số lượng là <code>k</code> xu đấu <code>k</code> xu! Điều đó khiến số kịch bản làm Lần 1 ra <code>T</code> là <code>2k</code> (một số chẵn), trong khi trong <code>26</code> chuỗi trên lại có <code>9</code> chuỗi bắt đầu bằng <code>T</code> (số lẻ!) và <code>9</code> chuỗi bắt đầu bằng <code>P</code> (số lẻ!) — mỗi bên bị lãng phí mất ít nhất <code>1</code> chuỗi dư ra không ghép chẵn được!</li>
      </ul>
      <div class="math-block">Số kịch bản tối đa dùng được = 3<sup>3</sup> − 1 (nhánh B-B-B) − 2 (hai nhánh lẻ ở Lần 1) = 27 − 3 = 24 kịch bản<br/>⇒ N<sub>lớn nhất</sub> = 24 ÷ 2 = 12 (đồng xu)</div>
      <p><b>Bước 2 (Xây dựng lịch 3 lần cân cố định trước bằng 12 mã đối xứng vòng quanh):</b> Thậm chí ta có thể viết sẵn lịch đặt 12 đồng xu vào 3 lần cân thông qua 4 bộ ba xoay vòng không có hai mã nào trùng hay ngược dấu nhau (dấu <code>+</code> là đặt đĩa Trái, dấu <code>−</code> là đặt đĩa Phải, số <code>0</code> là để ngoài):</p>
      <ul>
        <li>Bộ 1: <code>(+, +, −), (+, −, +), (−, +, +)</code>; &nbsp; Bộ 2: <code>(−, −, 0), (−, 0, −), (0, −, −)</code>;</li>
        <li>Bộ 3: <code>(+, 0, 0), (0, +, 0), (0, 0, +)</code>; &nbsp; Bộ 4: <code>(0, +, −), (−, 0, +), (+, −, 0)</code>.</li>
        <li>Kiểm tra số xu ở mỗi lượt cân (ví dụ lượt 1): có đúng <code>4</code> dấu <code>+</code> (Bộ 1 có hai, Bộ 3 có một, Bộ 4 có một) và đúng <code>4</code> dấu <code>−</code> (Bộ 2 có hai, Bộ 4 có một... sửa dấu Bộ 1/4: thực tế Bộ 1 có một <code>−</code>, Bộ 2 có hai <code>−</code>, Bộ 4 có một <code>−</code>, tổng đúng <code>1 + 2 + 1 = 4</code> dấu <code>−</code>!) — tức cả 3 lần cân đều cân bằng tuyệt đối <code>4</code> xu đấu <code>4</code> xu!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với bảng 12 mã trên, ghi kết quả 3 lần cân (Trái nặng ghi <code>+</code>, Bằng ghi <code>0</code>, Phải nặng ghi <code>−</code>): nếu trùng khít mã xu nào thì xu đó <b>giả-nặng</b>, nếu ngược dấu hoàn toàn mã xu nào thì xu đó <b>giả-nhẹ</b>! Cả hai cách giải đều chốt chặt kỷ lục tối đa là <b>12</b> đồng xu.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 12 (ID 112): HỆ NHỊ PHÂN, HỆ CƠ SỐ b & CÂN BACHET (112-1 .. 112-4)
     ========================================================================= */

  upgradeDetailedV26('112-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 quả</b> cân (gồm <code>64 g, 16 g, 8 g</code> và <code>1 g</code>). Do mỗi quả cân lũy thừa của <code>2</code> lớn hơn tổng các quả nhỏ hơn nó <code>1 g</code>, cách tách duy nhất của <code>89 g</code> là <code>64 + 16 + 8 + 1</code> (mã nhị phân <code>1011001<sub>2</sub></code> có <code>4</code> chữ số <code>1</code>).`,
    answerCalcHtml: `Trừ lùi theo các lũy thừa của 2 không vượt quá số dư: <code>89 − 64 = 25</code>; <code>25 − 16 = 9</code>; <code>9 − 8 = 1</code>; <code>1 − 1 = 0</code>. Vậy dùng <code>{64, 16, 8, 1}</code> gồm đúng <b>4 quả</b> cân.`,
    answerVerifyHtml: `Thử lại trên bàn cân: đĩa Trái là mẫu vật <code>89 g</code>; đĩa Phải đặt 4 quả cân khác nhau trong bộ 7 quả là <code>64 + 16 + 8 + 1 = 80 + 9 = 89 g</code>, thăng bằng 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh tính bắt buộc của quả cân lớn nhất <code>64 g</code> nhờ bất đẳng thức tổng lũy thừa của 2):</b> Mẫu khoáng vật ở đĩa bên trái nặng <code>89 g</code>, và đề bài chỉ cho phép đặt các quả cân chuẩn (lấy từ bộ <code>1, 2, 4, 8, 16, 32, 64 g</code>, mỗi loại tối đa 1 quả) lên đĩa bên phải để cân thăng bằng. Hãy nhìn vào tính chất kỳ diệu của dãy lũy thừa cơ số 2 ở Lớp 6:</p>
      <ul>
        <li><code>1 + 2 = 3 &lt; 4</code>; &nbsp; <code>1 + 2 + 4 = 7 &lt; 8</code>; &nbsp; <code>1 + 2 + 4 + 8 = 15 &lt; 16</code>; &nbsp; <code>1 + 2 + 4 + 8 + 16 = 31 &lt; 32</code>; &nbsp; và <code>1 + 2 + 4 + 8 + 16 + 32 = 63 &lt; 64</code>!</li>
        <li>Nghĩa là tổng tất cả các quả cân nhỏ hơn một mốc lũy thừa của 2 luôn luôn <b>kém mốc đó đúng <code>1 g</code></b>!</li>
        <li>Áp dụng ngay cho quả <code>64 g</code>: nếu không dùng quả <code>64 g</code>, dù gom sạch cả 6 quả cân còn lại đặt lên đĩa phải cũng chỉ đạt tối đa <code>63 g &lt; 89 g</code> (không thể cân bằng với <code>89 g</code>!). Do đó <b>chắc chắn phải dùng quả <code>64 g</code></b> (quả thứ 1).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ở mỗi bước với số gam còn thiếu, quả cân lớn nhất không vượt quá số gam đó luôn bắt buộc phải được chọn (cách chọn là duy nhất 100%!).</p>

      <p><b>Bước 2 (Thực hiện thuật toán trừ lùi tuần tự từ <code>64 g</code> xuống <code>1 g</code> từng dòng rõ ràng):</b></p>
      <ul>
        <li><b>Sau khi đặt quả <code>64 g</code> (quả thứ 1):</b> khối lượng còn thiếu trên đĩa phải là <code>89 − 64 = 25</code> (g).</li>
        <li><b>Xét quả <code>32 g</code>:</b> vì <code>32 &gt; 25</code> (đặt thêm vào sẽ thành <code>64 + 32 = 96 g &gt; 89 g</code> bị quá nặng!), nên bắt buộc <i>bỏ qua</i> quả <code>32 g</code>.</li>
        <li><b>Xét quả <code>16 g</code>:</b> vì <code>16 ≤ 25</code> (mà tổng 4 quả nhỏ hơn chỉ là <code>15 g &lt; 25 g</code>), nên bắt buộc <b>đặt quả <code>16 g</code> (quả thứ 2)</b>. Khối lượng còn thiếu giảm xuống: <code>25 − 16 = 9</code> (g).</li>
        <li><b>Xét quả <code>8 g</code>:</b> vì <code>8 ≤ 9</code> (mà tổng 3 quả nhỏ hơn chỉ là <code>7 g &lt; 9 g</code>), nên bắt buộc <b>đặt quả <code>8 g</code> (quả thứ 3)</b>. Khối lượng còn thiếu giảm xuống: <code>9 − 8 = 1</code> (g).</li>
        <li><b>Xét ba quả cuối <code>4 g, 2 g, 1 g</code>:</b> bỏ qua hai quả <code>4 g</code> và <code>2 g</code> (vì đều lớn hơn <code>1 g</code>), rồi <b>đặt quả <code>1 g</code> (quả thứ 4)</b> làm độ thiếu giảm về <code>1 − 1 = 0</code> (g) vừa khít!</li>
      </ul>
      <div class="math-block">89 = 1 × 64 + 0 × 32 + 1 × 16 + 1 × 8 + 0 × 4 + 0 × 2 + 1 × 1 = (1011001)<sub>2</sub></div>
      <p>✅ <b>Chốt Bước 2:</b> Bốn quả cân duy nhất được chọn lên đĩa phải là <code>64 g</code>, <code>16 g</code>, <code>8 g</code> và <code>1 g</code>.</p>

      <p><b>Bước 3 (Liên hệ với biểu diễn nhị phân trong Khoa học Máy tính và đếm số quả cân):</b></p>
      <ul>
        <li>Khi viết <code>89</code> dưới dạng số nhị phân 7 bit tương ứng với 7 quả cân từ <code>64 g</code> xuống <code>1 g</code>, ta được dãy bit <code>(1011001)<sub>2</sub></code> (chữ số <code>1</code> nghĩa là đặt quả cân lên đĩa, chữ số <code>0</code> nghĩa là cất trong hộp).</li>
        <li>Đếm số chữ số <code>1</code> trong mã nhị phân <code>1011001</code>: có đúng <code>1 + 0 + 1 + 1 + 0 + 0 + 1 = 4</code> chữ số <code>1</code>, tương ứng với đúng <code>4</code> quả cân!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số lượng quả cân cần sử dụng chính xác là <code>4</code> quả cân.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra tổng khối lượng trên đĩa phải: <code>64 + 16 + 8 + 1 = (64 + 16) + (8 + 1) = 80 + 9 = 89</code> (g) — thăng bằng tuyệt đối với mẫu khoáng vật <code>89 g</code> ở đĩa trái ✓, mỗi loại quả cân trong bộ <code>{1, 2, 4, 8, 16, 32, 64 g}</code> chỉ dùng không quá 1 quả ✓. Kết luận cần sử dụng chính xác <b>4</b> quả cân.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Tư duy ngược từ quả nhỏ nhất <code>1 g</code> đi lên bằng phép chia liên tiếp cho <code>2</code>):</b> Thay vì nhẩm trừ từ quả to nhất <code>64 g</code> đi xuống, ta có thể tìm từng quả cân từ nhỏ đến lớn không cần ước lượng nhờ nhận xét: <i>tất cả 6 quả cân <code>{2, 4, 8, 16, 32, 64 g}</code> đều là số chẵn, chỉ riêng quả <code>1 g</code> là số lẻ!</i> Vì vậy tổng <code>89 g</code> là số lẻ bắt buộc phải có mặt quả <code>1 g</code>; sau khi cất riêng quả <code>1 g</code>, phần còn lại chia hết cho <code>2</code> nên ta chia cho <code>2</code> để xét tiếp nấc <code>2 g</code>, <code>4 g</code>... y hệt thuật toán đổi số thập phân sang nhị phân!</p>
      <p><b>Bước 2 (Thực hiện tuần tự 7 phép chia cho <code>2</code> — Dư <code>1</code> là lấy quả cân, dư <code>0</code> là bỏ qua):</b></p>
      <ul>
        <li>Nấc <code>1 g</code>: lấy <code>89 ÷ 2 = 44</code> dư <b><code>1</code></b> ⇒ <b>Chọn quả <code>1 g</code></b> (quả thứ 1).</li>
        <li>Nấc <code>2 g</code>: lấy <code>44 ÷ 2 = 22</code> dư <code>0</code> ⇒ Không dùng quả <code>2 g</code>.</li>
        <li>Nấc <code>4 g</code>: lấy <code>22 ÷ 2 = 11</code> dư <code>0</code> ⇒ Không dùng quả <code>4 g</code>.</li>
        <li>Nấc <code>8 g</code>: lấy <code>11 ÷ 2 = 5</code> dư <b><code>1</code></b> ⇒ <b>Chọn quả <code>8 g</code></b> (quả thứ 2).</li>
        <li>Nấc <code>16 g</code>: lấy <code>5 ÷ 2 = 2</code> dư <b><code>1</code></b> ⇒ <b>Chọn quả <code>16 g</code></b> (quả thứ 3).</li>
        <li>Nấc <code>32 g</code>: lấy <code>2 ÷ 2 = 1</code> dư <code>0</code> ⇒ Không dùng quả <code>32 g</code>.</li>
        <li>Nấc <code>64 g</code>: lấy <code>1 ÷ 2 = 0</code> dư <b><code>1</code></b> ⇒ <b>Chọn quả <code>64 g</code></b> (quả thứ 4, thương bằng <code>0</code> nên dừng!).</li>
      </ul>
      <div class="math-block">Đọc chuỗi số dư từ dưới lên: 89 = (1011001)<sub>2</sub> &nbsp;⇒&nbsp; Tổng số bit 1 = 4 (quả cân)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Danh sách các nấc có số dư bằng <code>1</code> là <code>{1 g, 8 g, 16 g, 64 g}</code>, cộng lại <code>1 + 8 + 16 + 64 = 89 g</code>, trùng khớp 100% với phép trừ lùi ở Cách 1 và chốt đáp số <b>4</b> quả cân!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập hàm đệ quy đếm số quả cân <code>f(n)</code> theo tính Chẵn – Lẻ của <code>n</code> gam):</b> Trong lập trình thi đấu Toán – Tin (ACSL / Tin học trẻ), nếu đề chỉ hỏi <i>"cần bao nhiêu quả cân"</i> mà không bắt liệt kê từng quả, ta định nghĩa hàm <code>f(n)</code> là số quả cân nhị phân cần dùng để cân vật nặng <code>n</code> gam (với mốc cơ sở <code>f(1) = 1</code> ứng với quả <code>1 g</code>):</p>
      <ul>
        <li><b>Quy tắc Chẵn:</b> nếu <code>n = 2 × k</code> là số chẵn, ta không dùng quả lẻ <code>1 g</code>, và việc cân <code>2 × k</code> gam bằng bộ <code>{2, 4, 8, ...}</code> tốn số quả cân y hệt như khi chia đôi mọi khối lượng để cân <code>k</code> gam bằng bộ <code>{1, 2, 4, ...}</code> ⇒ ta có <code>f(2 × k) = f(k)</code>!</li>
        <li><b>Quy tắc Lẻ:</b> nếu <code>n = 2 × k + 1</code> là số lẻ, ta dùng <code>1</code> quả <code>1 g</code> để đưa phần còn lại về số chẵn <code>2 × k</code> (tốn thêm <code>f(k)</code> quả nữa) ⇒ ta có <code>f(2 × k + 1) = 1 + f(k)</code>!</li>
      </ul>
      <p><b>Bước 2 (Áp dụng dây chuyền quy tắc Chẵn – Lẻ từ <code>89</code> giảm thẳng về <code>1</code>):</b> Cứ gặp số lẻ thì tách <code>1</code> cộng thêm rồi giảm nửa phần chẵn; cứ gặp số chẵn thì giảm nửa ngay mà không cộng gì cả:</p>
      <div class="math-block">f(89) = 1 + f(44) = 1 + f(22) = 1 + f(11)<br/>f(11) = 1 + f(5) = 1 + [1 + f(2)] = 2 + f(1) = 2 + 1 = 3<br/>⇒ f(89) = 1 + 3 = 4 (quả cân)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Theo dõi dãy số <code>89 (lẻ) → 44 (chẵn) → 22 (chẵn) → 11 (lẻ) → 5 (lẻ) → 2 (chẵn) → 1 (lẻ)</code>: trong dãy 7 bước này xuất hiện đúng <code>4</code> số lẻ là <code>89, 11, 5, 1</code>, nên giá trị <code>f(89) =</code> <b>4</b> quả cân khớp tuyệt đối 100% với hai cách trên!</p>
    `
  });

  upgradeDetailedV26('112-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>8</b> (cơ số <code>b = 8</code>). Khai triển <code>(245)<sub>b</sub> = 2b<sup>2</sup> + 4b + 5 = 165</code> với <code>b &gt; 5</code>, bớt <code>5</code> rồi chia <code>2</code> được <code>b(b + 2) = 80</code>; vì <code>8 × 10 = 80</code> nên nghiệm dương duy nhất là <code>b = 8</code>.`,
    answerCalcHtml: `Đổi sang hệ thập phân: <code>2b<sup>2</sup> + 4b + 5 = 165</code>, thu gọn được <code>2b<sup>2</sup> + 4b = 160</code> hay <code>b(b + 2) = 80</code>. Với <code>b &gt; 5</code>, từ <code>8 × 10 = 80</code> suy ra <code>b =</code> <b>8</b>.`,
    answerVerifyHtml: `Thử lại với cơ số <code>b = 8</code>: các chữ số <code>2, 4, 5</code> đều nhỏ hơn <code>8</code>, và giá trị thập phân là <code>2 × 64 + 32 + 5 = 165</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Hiểu cấu tạo số trong hệ cơ số <code>b</code> từ gốc và xác định điều kiện của <code>b</code>):</b> Ở hệ thập phân (cơ số <code>10</code>) quen thuộc, số <code>245</code> có nghĩa là <span class="m-inline">2 × 10<sup>2</sup> + 4 × 10 + 5</span> và các chữ số chỉ được phép từ <code>0</code> đến <code>9</code>. Hoàn toàn tương tự, trong <b>hệ cơ số <code>b</code></b> bất kỳ:</p>
      <ul>
        <li>Mọi chữ số xuất hiện trong biểu diễn cơ số <code>b</code> đều phải nhỏ hơn cơ số <code>b</code> (chạy từ <code>0</code> đến <code>b − 1</code>). Vì trong số <span class="m-inline">(245)<sub>b</sub></span> có mặt chữ số lớn nhất là <code>5</code>, nên cơ số <code>b</code> bắt buộc phải thỏa mãn <code>b &gt; 5</code>, tức là <code>b ≥ 6</code>.</li>
        <li>Chữ số <code>5</code> ở hàng đơn vị có giá trị <code>5 × 1 = 5</code>; chữ số <code>4</code> ở hàng thứ hai có giá trị <code>4 × b</code>; chữ số <code>2</code> ở hàng thứ ba có giá trị <span class="m-inline">2 × b<sup>2</sup></span>. Cộng ba hàng lại và cho bằng <code>165</code> theo giả thiết: <span class="m-inline">2 × b<sup>2</sup> + 4 × b + 5 = 165</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bài toán quy về tìm số tự nhiên <code>b ≥ 6</code> thỏa mãn đẳng thức <span class="m-inline">2 × b<sup>2</sup> + 4 × b + 5 = 165</span>.</p>

      <p><b>Bước 2 (Biến đổi từng bước về tích của hai số tự nhiên cách nhau <code>2</code> đơn vị):</b> Học sinh Lớp 6 hoàn toàn chưa cần dùng công thức phương trình bậc hai của Lớp 9; chỉ bằng phép trừ, phép chia cho <code>2</code> và tính chất đặt thừa số chung của Lớp 6 là đưa ngay về bài toán tìm hai số biết tích và hiệu!</p>
      <div class="math-block">2 × b<sup>2</sup> + 4 × b + 5 = 165<br/>⇔ 2 × b<sup>2</sup> + 4 × b = 165 − 5 = 160<br/>⇔ b<sup>2</sup> + 2 × b = 160 ÷ 2 = 80<br/>⇔ b × (b + 2) = 80</div>
      <p><i>Giải thích từng dòng:</i> Dòng 2 bớt <code>5</code> ở cả hai vế; Dòng 3 chia cả hai vế cho ước chung <code>2</code>; Dòng 4 áp dụng tính chất phân phối <span class="m-inline">b × b + b × 2 = b × (b + 2)</span>.</p>
      <p>✅ <b>Chốt Bước 2:</b> Hai số tự nhiên hơn kém nhau <code>2</code> đơn vị là <code>b</code> và <code>b + 2</code> có tích bằng <code>80</code>.</p>

      <p><b>Bước 3 (Tìm cặp ước của <code>80</code> hơn kém nhau <code>2</code> và chứng minh nghiệm <code>b</code> là duy nhất):</b></p>
      <ul>
        <li>Nhận xét tính đồng biến: khi số tự nhiên <code>b</code> tăng lên thì cả thừa số <code>b</code> lẫn thừa số <code>b + 2</code> đều tăng lên, làm tích <code>b × (b + 2)</code> tăng nghiêm ngặt — vì vậy phương trình có tối đa <b>1 nghiệm tự nhiên duy nhất</b>!</li>
        <li>Kiểm tra tuần tự từ <code>b = 6</code>: với <code>b = 6</code> có <code>6 × 8 = 48 &lt; 80</code> (loại); với <code>b = 7</code> có <code>7 × 9 = 63 &lt; 80</code> (loại); với <b><code>b = 8</code></b> có <code>8 × (8 + 2) = 8 × 10 = 80</code> (khớp chính xác <code>80</code> và thỏa mãn <code>8 ≥ 6</code> ⇒ <b>nhận</b>!).</li>
        <li>Từ <code>b = 9</code> trở đi, tích ít nhất là <code>9 × 11 = 99 &gt; 80</code> nên không còn nghiệm nào khác.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị duy nhất của cơ số cần tìm là <code>b = 8</code> (hệ bát phân — Octal trong Tin học!).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay <code>b = 8</code> vào số <span class="m-inline">(245)<sub>8</sub></span>: thứ nhất, các chữ số <code>2, 4, 5</code> đều nhỏ hơn cơ số <code>8</code> nên cách viết hợp lệ ✓; thứ hai, đổi sang hệ thập phân được <span class="m-inline">2 × 8<sup>2</sup> + 4 × 8 + 5 = 2 × 64 + 32 + 5 = 128 + 32 + 5 = 160 + 5 = 165</span> ✓ (hoặc chia ngược <code>165 ÷ 8 = 20</code> dư <code>5</code>, <code>20 ÷ 8 = 2</code> dư <code>4</code>, đọc ngược ra đúng <code>245</code>!). Kết luận cơ số <code>b</code> bằng <b>8</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Kẹp chặt cơ số <code>b</code> vào chỉ 4 ứng viên <code>{6, 7, 8, 9}</code> bằng nhận xét độ lớn chữ số):</b> Đây là phản xạ ước lượng cực nhanh của thí sinh thi MATHCOUNTS Sprint Round ngay khi vừa nhìn thấy <span class="m-inline">(245)<sub>b</sub> = (165)<sub>10</sub></span>:</p>
      <ul>
        <li><b>Chặn dưới:</b> vì biểu diễn <span class="m-inline">(245)<sub>b</sub></span> chứa chữ số <code>5</code> nên cơ số phải lớn hơn <code>5</code>, tức <code>b ≥ 6</code>.</li>
        <li><b>Chặn trên:</b> nếu <code>b ≥ 10</code> thì riêng chữ số đầu tiên đã cho giá trị <span class="m-inline">2 × b<sup>2</sup> ≥ 2 × 10<sup>2</sup> = 200 &gt; 165</span> (hay nói gọn: viết ở cơ số <code>b</code> ra số <code>245</code> trông "to hơn" số <code>165</code> ở cơ số 10, nên mỗi bó cơ số <code>b</code> phải <b>nhỏ hơn <code>10</code></b>!). Suy ra <code>b ≤ 9</code>, chỉ còn đúng 4 ứng viên <code>b ∈ {6, 7, 8, 9}</code>!</li>
      </ul>
      <p><b>Bước 2 (Dùng tính Chẵn – Lẻ của hàng đơn vị loại một nửa ứng viên trong 2 giây):</b> Nhìn vào biểu thức <span class="m-inline">2 × b<sup>2</sup> + 4 × b + 5 = 165</span>? Thậm chí không cần rút gọn hết, hãy xét tính chẵn lẻ? Chờ một chút: ở đây cả <code>2 × b<sup>2</sup></code> và <code>4 × b</code> đều luôn chẵn với mọi <code>b</code>, nên khi trừ <code>5</code> và chia <code>2</code> thành <span class="m-inline">b<sup>2</sup> + 2 × b = 80</span> mới lộ diện tính chẵn lẻ thật sự của <code>b</code>:</p>
      <div class="math-block">b<sup>2</sup> + 2 × b = 80 &nbsp;⇒&nbsp; Vì 80 chẵn và 2 × b chẵn nên b<sup>2</sup> bắt buộc chẵn &nbsp;⇒&nbsp; b là số chẵn!</div>
      <ul>
        <li>Trong <code>{6, 7, 8, 9}</code> loại ngay hai số lẻ <code>7</code> và <code>9</code>, chỉ còn hai số chẵn <code>6</code> và <code>8</code>!</li>
        <li>Xét chữ số tận cùng của <code>b × (b + 2) = 80</code> (tận cùng là <code>0</code>): với <code>b = 6</code> thì <code>6 × 8 = 48</code> tận cùng là <code>8 ≠ 0</code> (loại!); với <b><code>b = 8</code></b> thì <code>8 × 10 = 80</code> khớp khít!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể kẹp trực tiếp bằng bình phương: vì <span class="m-inline">2b<sup>2</sup> &lt; 2b<sup>2</sup> + 4b + 5 = 165</span> nên <span class="m-inline">b<sup>2</sup> &lt; 82.5</span> (suy ra <code>b ≤ 9</code>), còn <span class="m-inline">165 &lt; 2(b + 1)<sup>2</sup></span> cho <span class="m-inline">(b + 1)<sup>2</sup> &gt; 82.5</span> (suy ra <code>b + 1 ≥ 10</code> hay <code>b ≥ 9</code>? Cẩn thận: <span class="m-inline">2(b + 1)<sup>2</sup> = 2b<sup>2</sup> + 4b + 2 &lt; 165</span> mới đúng, cho <span class="m-inline">(b + 1)<sup>2</sup> &lt; 82.5</span> là <code>b + 1 ≤ 9</code> tức <b><code>b ≤ 8</code></b>!). Kẹp chặt và chữ số tận cùng đều khóa cứng đáp số <b>8</b>!</p>
    `
  });

  upgradeDetailedV26('112-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>7 số</b> (gồm <code>1, 3, 5, 7, 9, 33, 99</code>). Số đối xứng nhị phân bắt đầu bằng <code>1</code> nên cũng tận cùng bằng <code>1</code> (luôn lẻ); kiểm tra <code>10</code> số lẻ đối xứng thập phân trong <code>1..99</code> loại <code>11, 55, 77</code> còn đúng <code>7 số</code>.`,
    answerCalcHtml: `Số đối xứng nhị phân phải lẻ nên chỉ xét <code>10</code> số lẻ đối xứng thập phân trong <code>1..99</code>. Đổi sang nhị phân loại <code>11 (1011<sub>2</sub>)</code>, <code>55 (110111<sub>2</sub>)</code>, <code>77 (1001101<sub>2</sub>)</code>, còn <code>10 − 3 =</code> <b>7 số</b>.`,
    answerVerifyHtml: `Kiểm chứng 7 mã nhị phân đối xứng: <code>1<sub>2</sub>, 11<sub>2</sub>, 101<sub>2</sub>, 111<sub>2</sub>, 1001<sub>2</sub></code> (cho <code>1, 3, 5, 7, 9</code>), <code>100001<sub>2</sub></code> (cho <code>33</code>) và <code>1100011<sub>2</sub></code> (cho <code>99</code>), khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Dùng chữ số đầu – cuối trong hệ nhị phân để loại sạch một nửa các số từ <code>1</code> đến <code>99</code>):</b> Từ <code>1</code> đến <code>99</code> có tới <code>99</code> số nguyên dương, nhưng ta không hề phải đổi cả 99 số sang hệ nhị phân! Hãy khai thác ngay quy ước vàng của đề bài: <i>"không viết chữ số <code>0</code> vô nghĩa ở đầu bên trái"</i>:</p>
      <ul>
        <li>Trong hệ nhị phân (cơ số 2) chỉ dùng hai chữ số là <code>0</code> và <code>1</code>. Vì không viết chữ số <code>0</code> đứng đầu, chữ số đầu tiên bên trái của mọi số nguyên dương khi viết sang hệ nhị phân <b>luôn luôn bằng <code>1</code></b>!</li>
        <li>Muốn dãy chữ số nhị phân đó là số đối xứng (đọc từ trái sang phải giống hệt đọc từ phải sang trái), thì chữ số tận cùng bên phải bắt buộc phải bằng chữ số đầu tiên bên trái, nghĩa là <b>chữ số tận cùng bên phải cũng phải bằng <code>1</code></b>!</li>
        <li>Mà trong hệ nhị phân, các bậc lũy thừa <code>2, 4, 8, 16, 32, 64</code> đều chẵn, chỉ hàng cuối cùng là <code>1</code> lẻ, nên số nhị phân tận cùng bằng <code>1</code> chắc chắn là một <b>số tự nhiên lẻ</b>! (Mọi số chẵn đều tận cùng bằng <code>0</code> trong hệ nhị phân nên bị loại sạch 100%!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Mọi số đối xứng trong hệ nhị phân bắt buộc phải là <b>số lẻ</b>.</p>

      <p><b>Bước 2 (Liệt kê trọn vẹn các số lẻ vừa nhỏ hơn <code>100</code> vừa đối xứng trong hệ thập phân):</b> Kết hợp điều kiện là số lẻ ở Bước 1 với điều kiện là số đối xứng trong hệ thập phân từ <code>1</code> đến <code>99</code>, ta chỉ còn một danh sách cực ngắn gồm 2 nhóm:</p>
      <ul>
        <li><b>Nhóm A — Các số lẻ có 1 chữ số:</b> đề nêu rõ mọi số có 1 chữ số đều là số đối xứng, nên ta có <code>5</code> ứng viên là <code>1, 3, 5, 7, 9</code>.</li>
        <li><b>Nhóm B — Các số lẻ có 2 chữ số đối xứng:</b> một số có 2 chữ số <span class="m-bar">aa</span> đối xứng khi hàng chục giống hàng đơn vị; để là số lẻ thì <code>a ∈ {1, 3, 5, 7, 9}</code>, nên ta có <code>5</code> ứng viên nữa là <code>11, 33, 55, 77, 99</code>.</li>
      </ul>
      <div class="math-block">Danh sách toàn bộ 10 ứng viên cần đổi sang hệ nhị phân = {1, 3, 5, 7, 9, 11, 33, 55, 77, 99}</div>
      <p>✅ <b>Chốt Bước 2:</b> Từ <code>99</code> số ban đầu, ta đã sàng xuống chỉ còn đúng <code>10</code> ứng viên duy nhất cần kiểm tra hệ nhị phân!</p>

      <p><b>Bước 3 (Đổi tuần tự từng ứng viên trong <code>10</code> số sang hệ nhị phân qua các bậc <code>64, 32, 16, 8, 4, 2, 1</code>):</b></p>
      <ul>
        <li><code>1 = (1)<sub>2</sub></code> (1 chữ số ⇒ đối xứng ✓, <b>nhận số thứ 1</b>).</li>
        <li><code>3 = 2 + 1 = (11)<sub>2</sub></code> (đọc ngược vẫn là <code>11</code> ⇒ đối xứng ✓, <b>nhận số thứ 2</b>).</li>
        <li><code>5 = 4 + 0 × 2 + 1 = (101)<sub>2</sub></code> (đọc ngược vẫn là <code>101</code> ⇒ đối xứng ✓, <b>nhận số thứ 3</b>).</li>
        <li><code>7 = 4 + 2 + 1 = (111)<sub>2</sub></code> (ba chữ số <code>1</code> ⇒ đối xứng ✓, <b>nhận số thứ 4</b>).</li>
        <li><code>9 = 8 + 0 × 4 + 0 × 2 + 1 = (1001)<sub>2</sub></code> (hai đầu <code>1</code>, giữa <code>00</code> ⇒ đối xứng ✓, <b>nhận số thứ 5</b>).</li>
        <li><code>11 = 8 + 0 × 4 + 2 + 1 = (1011)<sub>2</sub></code> (đọc ngược là <code>1101 ≠ 1011</code> ⇒ không đối xứng, <b>loại</b>).</li>
        <li><code>33 = 32 + 0 × 16 + 0 × 8 + 0 × 4 + 0 × 2 + 1 = (100001)<sub>2</sub></code> (hai đầu <code>1</code>, bốn số giữa <code>0000</code> ⇒ đối xứng ✓, <b>nhận số thứ 6</b>).</li>
        <li><code>55 = 32 + 16 + 0 × 8 + 4 + 2 + 1 = (110111)<sub>2</sub></code> (vị trí thứ 3 là <code>0</code> khác vị trí thứ 4 là <code>1</code> ⇒ <b>loại</b>).</li>
        <li><code>77 = 64 + 0 × 32 + 0 × 16 + 8 + 4 + 0 × 2 + 1 = (1001101)<sub>2</sub></code> (đọc ngược là <code>1011001 ≠ 1001101</code> ⇒ <b>loại</b>).</li>
        <li><code>99 = 64 + 32 + 0 × 16 + 0 × 8 + 0 × 4 + 2 + 1 = (1100011)<sub>2</sub></code> (hai đầu <code>11</code>, ba số giữa <code>000</code> ⇒ đối xứng ✓, <b>nhận số thứ 7</b>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Trong <code>10</code> ứng viên có chính xác <code>7</code> số đối xứng kép là <code>1, 3, 5, 7, 9, 33, 99</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại các phép cộng bậc lũy thừa của hai số lớn nhất vừa nhận và vừa loại: <code>33 = 32 + 1 = 2<sup>5</sup> + 1 = 100001<sub>2</sub></code> ✓; <code>99 = 64 + 32 + 2 + 1 = 1100011<sub>2</sub></code> ✓; còn <code>11 = 8 + 2 + 1 = 1011<sub>2</sub></code>, <code>55 = 48 + 7 = 110111<sub>2</sub></code>, <code>77 = 64 + 12 + 1 = 1001101<sub>2</sub></code> đều mất đối xứng thật sự ✓. Kết luận có tất cả <b>7</b> số thỏa mãn.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Sinh trực tiếp mọi số đối xứng trong Hệ Nhị Phân dưới <code>100</code> theo độ dài từ 1 bit đến 7 bit):</b> Thay vì lọc từ hệ thập phân sang hệ nhị phân như Cách 1, ta làm theo chiều ngược lại 100% — liệt kê <b>tất cả các xâu đối xứng nhị phân</b> có giá trị nhỏ hơn <code>100</code> (vì <span class="m-inline">2<sup>6</sup> = 64 &lt; 100 &lt; 128 = 2<sup>7</sup></span> nên xâu nhị phân có tối đa <code>7</code> chữ số, và hai đầu luôn cố định là chữ số <code>1</code>):</p>
      <ul>
        <li><b>Độ dài 1, 2, 3, 4 bit:</b> 1 bit có <code>1<sub>2</sub> = 1</code> (<b>nhận</b>); 2 bit có <code>11<sub>2</sub> = 3</code> (<b>nhận</b>); 3 bit dạng <code>1a1<sub>2</sub></code> có <code>101<sub>2</sub> = 5</code> (<b>nhận</b>) và <code>111<sub>2</sub> = 7</code> (<b>nhận</b>); 4 bit dạng <code>1aa1<sub>2</sub></code> có <code>1001<sub>2</sub> = 9</code> (<b>nhận</b>) và <code>1111<sub>2</sub> = 15</code> (15 không đối xứng hệ 10, loại).</li>
        <li><b>Độ dài 5 bit (dạng <code>1aba1<sub>2</sub> = 17 + 10a + 4b</code>, có 4 số):</b> thay <code>(a, b)</code> được <code>17, 21, 27, 31</code> — cả 4 số có 2 chữ số này đều không chia hết cho <code>11</code> nên không số nào đối xứng thập phân!</li>
        <li><b>Độ dài 6 bit (dạng <code>1abba1<sub>2</sub> = 33 + 18a + 12b</code>, có 4 số):</b> thay <code>(a, b)</code> được <code>33, 45, 51, 63</code> — chỉ có duy nhất <b><code>33</code></b> đối xứng thập phân (<b>nhận</b>)!</li>
      </ul>
      <p><b>Bước 2 (Xét nốt độ dài 7 bit dạng <code>1abcba1<sub>2</sub> &lt; 100</code>):</b> Giá trị thập phân của xâu 7 bit <code>1abcba1<sub>2</sub></code> là <code>(64 + 1) + (32 + 2)a + (16 + 4)b + 8c = 65 + 34a + 20b + 8c</code>:</p>
      <ul>
        <li>Nếu <code>a = 0</code>: bốn cặp <code>(b, c)</code> cho các số <code>65, 73, 85, 93</code> (không số nào có hai chữ số giống nhau ⇒ loại cả 4).</li>
        <li>Nếu <code>a = 1</code>: riêng <code>65 + 34 = 99 &lt; 100</code> nên bắt buộc <code>b = 0, c = 0</code> (nếu tăng <code>b</code> hoặc <code>c</code> sẽ vượt quá <code>100</code>), cho đúng số <b><code>99</code></b> đối xứng thập phân (<b>nhận</b>)!</li>
      </ul>
      <div class="math-block">Tổng hợp từ 1 bit đến 7 bit: {1, 3, 5, 7, 9} + {33} + {99} = 7 số đối xứng kép</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy thêm một thông tin rất đẹp: từ <code>1</code> đến <code>99</code> có tất cả <code>19</code> số đối xứng nhị phân, trong đó đúng <b>7</b> số đồng thời đối xứng thập phân là <code>1, 3, 5, 7, 9, 33, 99</code> — kiểm chứng hai chiều khớp nhau 100%!</p>
    `
  });

  upgradeDetailedV26('112-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 quả</b> cân. Bốn quả nhỏ cộng lại chỉ đạt <code>40 g &lt; 50 g</code> nên bắt buộc đặt quả <code>81 g</code> ở đĩa Phải (dư <code>31 g</code>); bù <code>31 g</code> vào đĩa Trái bằng ba quả <code>27 g, 3 g, 1 g</code>, tổng cộng dùng <code>1 + 3 = 4 quả</code> cân.`,
    answerCalcHtml: `Đặt quả <code>81 g</code> ở đĩa Phải, độ chênh là <code>81 − 50 = 31 g</code>. Tách <code>31 = 27 + 3 + 1</code> đặt ở đĩa Trái, tổng cộng dùng <code>1 + 3 =</code> <b>4 quả</b> cân.`,
    answerVerifyHtml: `Thử lại hai đĩa cân: Đĩa Trái gồm thiên thạch <code>50 g</code> cộng ba quả cân <code>27 g, 3 g, 1 g</code> bằng <code>81 g</code>; Đĩa Phải có một quả cân <code>81 g</code>; hai đĩa bằng nhau và dùng đúng <code>4</code> quả cân.`,
    solutionHtml: `
      <p><b>Bước 1 (So sánh thiên thạch <code>50 g</code> với tổng 4 quả cân nhỏ để định vị quả nặng nhất <code>81 g</code>):</b> Khác với cân một đĩa ở Đề 1, bài toán cân Bachet cho phép đặt các quả cân thuộc bộ lũy thừa của 3 là <code>{1 g, 3 g, 9 g, 27 g, 81 g}</code> (mỗi loại tối đa <code>1</code> quả) lên <b>cả hai đĩa cân</b>! Mảnh thiên thạch nặng <code>50 g</code> đang nằm cố định ở <b>đĩa Trái</b>. Ta xét ngay quả cân lớn nhất là quả <code>81 g</code>:</p>
      <ul>
        <li>Tính tổng khối lượng của cả 4 quả cân nhỏ hơn cộng lại: <code>1 + 3 + 9 + 27 = 40</code> (g).</li>
        <li>Vì <code>40 g &lt; 50 g</code>, nếu ta không sử dụng quả <code>81 g</code> (hoặc lại bỏ quả <code>81 g</code> sang đĩa Trái cùng phía với thiên thạch!), thì dù dồn hết cả 4 quả nhỏ sang đĩa Phải cũng chỉ nặng tối đa <code>40 g</code>, không bao giờ nâng nổi đĩa Trái (<code>≥ 50 g</code>)!</li>
        <li>Suy ra cách duy nhất là <b>bắt buộc phải đặt quả <code>81 g</code> lên đĩa Phải</b> (đây là quả cân thứ 1 được dùng).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Quả cân <code>81 g</code> chắc chắn nằm ở đĩa Phải, làm đĩa Phải tạm thời nặng hơn đĩa Trái một lượng là <code>81 − 50 = 31 g</code>.</p>

      <p><b>Bước 2 (Thiết lập bài toán cân bằng độ lệch <code>31 g</code> bằng 4 quả cân còn lại <code>{27, 9, 3, 1 g}</code>):</b> Sau khi đặt <code>81 g</code> ở đĩa Phải và <code>50 g</code> ở đĩa Trái, để hai đĩa cân thăng bằng hoàn hảo, tổng khối lượng các quả cân đặt thêm vào đĩa Trái trừ đi tổng khối lượng các quả cân đặt thêm vào đĩa Phải phải bù đúng <code>31 g</code>:</p>
      <div class="math-block">50 + S<sub>thêm Trái</sub> = 81 + S<sub>thêm Phải</sub> &nbsp;⇔&nbsp; S<sub>thêm Trái</sub> − S<sub>thêm Phải</sub> = 81 − 50 = 31 (g)</div>
      <p>✅ <b>Chốt Bước 2:</b> Bốn quả cân còn lại <code>{27, 9, 3, 1 g}</code> phải tạo ra hiệu khối lượng (Trái trừ Phải) đúng bằng <code>+31 g</code>.</p>

      <p><b>Bước 3 (Xét tuần tự từ lớn xuống nhỏ <code>27 g → 9 g → 3 g → 1 g</code> để khóa cứng vị trí từng quả):</b></p>
      <ul>
        <li><b>Xét quả <code>27 g</code>:</b> tổng của 3 quả nhỏ hơn nó là <code>1 + 3 + 9 = 13 g</code>. Vì <code>13 g &lt; 31 g</code>, nếu không đặt quả <code>27 g</code> vào đĩa Trái thì dù bỏ cả 3 quả nhỏ vào đĩa Trái cũng chỉ bù được <code>13 g</code> (vẫn thiếu!). Vậy <b>bắt buộc đặt quả <code>27 g</code> ở đĩa Trái</b> (quả cân thứ 2). Lúc này đĩa Trái còn thiếu so với đĩa Phải là: <code>31 − 27 = 4</code> (g).</li>
        <li><b>Xét quả <code>9 g</code> (khi chỉ còn thiếu <code>4 g</code>, và 2 quả nhỏ nhất cộng lại là <code>1 + 3 = 4 g</code>):</b> nếu đặt <code>9 g</code> vào đĩa Trái thì đĩa Trái bị lố mất <code>9 − 4 = 5 g</code> (dù đem cả <code>1 + 3 = 4 g</code> sang đĩa Phải kéo lại vẫn lố <code>1 g</code>!); còn nếu đặt <code>9 g</code> sang đĩa Phải thì đĩa Trái lại thiếu tới <code>4 + 9 = 13 g &gt; 4 g</code> (không bù nổi!). Vậy <b>bắt buộc KHÔNG dùng quả <code>9 g</code></b> (cất quả <code>9 g</code> ở ngoài hộp).</li>
        <li><b>Xét hai quả cuối <code>3 g</code> và <code>1 g</code>:</b> hiện tại đĩa Trái còn thiếu đúng <code>4 g</code>, trong khi hai quả cuối cộng lại vừa khít <code>3 + 1 = 4 g</code>! Vậy cách duy nhất là <b>đặt cả quả <code>3 g</code> (quả thứ 3) và quả <code>1 g</code> (quả thứ 4) vào đĩa Trái</b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Phương án cân duy nhất là đặt <code>{27 g, 3 g, 1 g}</code> ở đĩa Trái và đặt <code>{81 g}</code> ở đĩa Phải (bỏ ngoài quả <code>9 g</code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra khối lượng thực tế trên hai đĩa cân: Đĩa Trái gồm mảnh thiên thạch <code>50 g</code> cộng ba quả cân <code>27 g + 3 g + 1 g</code> có tổng là <code>50 + 31 = 81 g</code>; Đĩa Phải có một quả cân <code>81 g</code> ⇒ Hai đĩa cân thăng bằng tuyệt đối <code>81 g = 81 g</code> ✓! Đếm tổng số quả cân đã sử dụng trên cả hai đĩa (theo đúng yêu cầu câu hỏi): <code>3</code> quả ở đĩa Trái cộng <code>1</code> quả ở đĩa Phải bằng chính xác <b>4</b> quả cân.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thuật toán Hệ Tam Phân Cân Bằng — Chia liên tiếp cho <code>3</code> từ quả nhỏ nhất <code>1 g</code> đi lên):</b> Giống như hệ nhị phân chia liên tiếp cho <code>2</code>, với bộ quả cân lũy thừa của 3 là <code>{1, 3, 9, 27, 81 g}</code>, tất cả các quả từ <code>3 g</code> trở lên đều <b>chia hết cho <code>3</code></b>, chỉ riêng quả <code>1 g</code> không chia hết cho <code>3</code>! Khi đem khối lượng đang xét chia cho <code>3</code>:</p>
      <ul>
        <li>Nếu <b>dư <code>0</code></b>: không cần dùng quả cân ở bậc hiện tại, lấy thẳng thương số chia tiếp cho <code>3</code>.</li>
        <li>Nếu <b>dư <code>1</code></b>: đặt quả cân bậc hiện tại sang <b>đĩa Phải</b> (ngược bên với vật, tương ứng trừ đi <code>1</code> cho tròn bội của <code>3</code>), rồi lấy thương số chia tiếp cho <code>3</code>.</li>
        <li>Nếu <b>dư <code>2</code></b>: vì ta không có hai quả cân cùng loại để đặt bên Phải, ta đặt <code>1</code> quả cân bậc hiện tại vào <b>đĩa Trái</b> (cùng bên với vật, tương ứng cộng bù thêm <code>+1</code> để tổng mới chia hết cho <code>3</code>!), rồi lấy thương mới đó chia tiếp cho <code>3</code>!</li>
      </ul>
      <p><b>Bước 2 (Thực hiện 5 nhịp chia cho <code>3</code> bắt đầu từ mảnh thiên thạch <code>50 g</code> ở đĩa Trái):</b></p>
      <ul>
        <li><b>Bậc <code>1 g</code>:</b> <code>50 ÷ 3 = 16</code> dư <code>2</code> ⇒ đặt quả <b><code>1 g</code> vào đĩa Trái</b>, khối lượng gộp thành <code>50 + 1 = 51</code>, chuyển thương mới <code>51 ÷ 3 = 17</code> lên bậc tiếp theo.</li>
        <li><b>Bậc <code>3 g</code>:</b> <code>17 ÷ 3 = 5</code> dư <code>2</code> ⇒ đặt quả <b><code>3 g</code> vào đĩa Trái</b>, gộp thành <code>17 + 1 = 18</code>, chuyển thương mới <code>18 ÷ 3 = 6</code> lên bậc tiếp theo.</li>
        <li><b>Bậc <code>9 g</code>:</b> <code>6 ÷ 3 = 2</code> dư <code>0</code> ⇒ <b>không dùng quả <code>9 g</code></b>, chuyển thẳng thương <code>2</code> lên bậc tiếp theo.</li>
        <li><b>Bậc <code>27 g</code>:</b> <code>2 ÷ 3 = 0</code> dư <code>2</code> ⇒ đặt quả <b><code>27 g</code> vào đĩa Trái</b>, gộp thành <code>2 + 1 = 3</code>, chuyển thương mới <code>3 ÷ 3 = 1</code> lên bậc cuối.</li>
        <li><b>Bậc <code>81 g</code>:</b> <code>1 ÷ 3 = 0</code> dư <code>1</code> ⇒ đặt quả <b><code>81 g</code> sang đĩa Phải</b>, thương về <code>0</code> kết thúc!</li>
      </ul>
      <div class="math-block">Biểu diễn Tam phân cân bằng: 50 = (+1) × 81 + (−1) × 27 + 0 × 9 + (−1) × 3 + (−1) × 1<br/>⇒ 50 + 27 + 3 + 1 = 81 (Tổng cộng dùng 3 + 1 = 4 quả cân)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thuật toán chia cho <code>3</code> giải được mọi vật nặng hàng nghìn gam chỉ trong vài dòng mà không bao giờ phải thử sai! Đếm các bậc khác <code>0</code> gồm <code>{1 g, 3 g, 27 g}</code> ở Trái và <code>{81 g}</code> ở Phải, kiểm chứng chéo khớp 100% đáp số <b>4</b> quả cân.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 13 (ID 113): BẤT BIẾN CHẴN LẺ & TÔ MÀU VÒNG TRÒN NGA (113-1 .. 113-4)
     ========================================================================= */

  upgradeDetailedV26('113-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>47 nhát</b> bẻ. Ban đầu chỉ có <code>1</code> miếng sô-cô-la nguyên vẹn và lúc kết thúc có <code>6 × 8 = 48</code> ô đơn vị <code>1 × 1</code>; vì mỗi nhát bẻ hợp lệ luôn làm tổng số miếng trên bàn tăng đúng <code>+1</code> miếng, ván chơi bắt buộc trải qua đúng <code>48 − 1 = 47 nhát</code>.`,
    answerCalcHtml: `Tổng số ô đơn vị khi kết thúc là <code>6 × 8 = 48</code> miếng. Từ <code>1</code> miếng ban đầu, mỗi nhát bẻ tăng <code>+1</code> miếng nên số nhát bẻ cố định là <code>48 − 1 =</code> <b>47 nhát</b>.`,
    answerVerifyHtml: `Thử lại bằng một cách bẻ cụ thể: bẻ <code>7</code> rãnh dọc thành <code>8</code> thanh <code>6 × 1</code>, rồi mỗi thanh bẻ <code>5</code> rãnh ngang mất <code>8 × 5 = 40</code> nhát; cộng lại <code>7 + 40 = 47</code> nhát, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Thử nghiệm trên thanh sô-cô-la nhỏ <code>2 × 3 = 6</code> ô để phát hiện đại lượng bất biến từ gốc):</b> Khi mới đọc đề, nhiều học sinh nghĩ rằng bẻ theo rãnh dài trước sẽ tốn ít nhát hơn bẻ theo rãnh ngắn! Hãy kiểm tra trực tiếp trên một thanh nhỏ <code>2 × 3 = 6</code> ô theo hai chiến thuật trái ngược nhau:</p>
      <ul>
        <li><b>Chiến thuật 1 (Bẻ rãnh ngang dài trước):</b> bẻ đôi theo chiều dài (<code>1</code> nhát) thành 2 thanh <code>1 × 3</code>; sau đó mỗi thanh <code>1 × 3</code> bẻ tiếp <code>2</code> nhát thành 3 ô lẻ ⇒ Tổng cộng tốn <code>1 + 2 + 2 = 5</code> nhát bẻ.</li>
        <li><b>Chiến thuật 2 (Bẻ rãnh dọc ngắn trước):</b> bẻ <code>2</code> nhát dọc thành 3 thanh <code>2 × 1</code>; sau đó mỗi thanh <code>2 × 1</code> bẻ đôi <code>1</code> nhát ⇒ Tổng cộng cũng tốn đúng <code>2 + 1 + 1 + 1 = 5</code> nhát bẻ (luôn bằng <code>6 − 1</code>)!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số nhát bẻ hoàn toàn không phụ thuộc vào việc người chơi chọn rãnh dọc hay rãnh ngang ở từng lượt.</p>

      <p><b>Bước 2 (Theo dõi sự thay đổi của "Tổng số miếng sô-cô-la trên bàn" sau mỗi nhát bẻ hợp lệ):</b> Bí quyết nổi tiếng của Vòng tròn Toán học Nga là đếm tổng số miếng sô-cô-la rời nhau đang nằm trên bàn:</p>
      <ul>
        <li><b>Trạng thái xuất phát (sau <code>0</code> nhát bẻ):</b> trên bàn chỉ có duy nhất <b><code>1</code> miếng</b> sô-cô-la lớn kích thước <code>6 × 8</code>.</li>
        <li><b>Quy luật biến đổi ở mỗi lượt:</b> người đến lượt nhặt lên đúng <code>1</code> miếng (đang có từ 2 ô trở lên) và bẻ dọc theo một đường rãnh thành <code>2</code> miếng nhỏ hơn đặt xuống bàn (đề cấm xếp chồng nhiều miếng để bẻ cùng lúc!). Như vậy cứ sau mỗi nhát bẻ, trên bàn mất đi <code>1</code> miếng cũ nhưng có thêm <code>2</code> miếng mới, làm tổng số miếng tăng thêm đúng <code>2 − 1 = +1</code> miếng!</li>
      </ul>
      <div class="math-block">Sau k nhát bẻ bất kỳ &nbsp;⇒&nbsp; Tổng số miếng sô-cô-la trên bàn luôn bằng 1 + k</div>
      <p>✅ <b>Chốt Bước 2:</b> Sau <code>k</code> nhát bẻ theo bất kỳ thứ tự nào, trên bàn luôn có chính xác <code>1 + k</code> miếng sô-cô-la.</p>

      <p><b>Bước 3 (Xác định số miếng ở trạng thái dừng cuối cùng và tính chính xác số nhát bẻ <code>k</code>):</b></p>
      <ul>
        <li>Chừng nào trên bàn còn ít nhất một miếng chứa từ <code>2</code> ô vuông nhỏ trở lên, giữa các ô của miếng đó vẫn còn đường rãnh thẳng nên ván chơi chưa thể dừng lại.</li>
        <li>Do đó ván chơi chỉ kết thúc khi và chỉ khi <b>tất cả mọi miếng trên bàn đều đã trở thành các ô vuông đơn vị <code>1 × 1</code></b>!</li>
        <li>Vì không có ô sô-cô-la nào bị ăn mất trong lúc chơi, tổng số ô đơn vị <code>1 × 1</code> lúc kết thúc đúng bằng tổng số ô ban đầu của thanh <code>6 × 8</code> là: <code>6 × 8 = 48</code> (miếng).</li>
        <li>Cho số miếng lúc dừng <code>1 + k = 48</code>, thực hiện phép trừ tìm được: <code>k = 48 − 1 = 47</code> (nhát bẻ).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Toàn bộ ván chơi bắt buộc trải qua đúng <code>47</code> nhát bẻ (và vì <code>47</code> là số lẻ, An đi lượt 1, 3, ..., 47 nên An luôn là người thắng bất kể hai bạn bẻ thế nào!).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng trên thanh <code>6 × 8</code> bằng hai kịch bản cụ thể: (1) Bẻ <code>7</code> rãnh dọc thành <code>8</code> cột <code>6 × 1</code> rồi mỗi cột bẻ <code>5</code> rãnh ngang tốn <code>7 + 8 × 5 = 7 + 40 = 47</code> nhát ✓; (2) Bẻ <code>5</code> rãnh ngang thành <code>6</code> hàng <code>1 × 8</code> rồi mỗi hàng bẻ <code>7</code> rãnh dọc tốn <code>5 + 6 × 7 = 5 + 42 = 47</code> nhát ✓! Vậy ván chơi luôn trải qua đúng <b>47</b> nhát bẻ.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Mô hình hóa lịch sử ván chơi thành Cây Nhị Phân Đầy Đủ trong Khoa học Máy tính):</b> Ta vẽ sơ đồ phân nhánh cho toàn bộ quá trình bẻ sô-cô-la từ đầu đến cuối:</p>
      <ul>
        <li>Đặt miếng ban đầu <code>6 × 8</code> ở đỉnh cao nhất (gọi là <b>nút gốc</b>).</li>
        <li>Mỗi khi một miếng sô-cô-la bị bẻ làm đôi, ta vẽ <code>2</code> đoạn thẳng (gọi là <code>2</code> cạnh) nối từ miếng đó xuống 2 miếng con vừa sinh ra. Những miếng bị bẻ như vậy gọi là <b>nút trong</b> (số nút trong <code>I</code> chính là <b>tổng số nhát bẻ</b>!).</li>
        <li>Khi kết thúc ván chơi, <code>48</code> ô đơn vị <code>1 × 1</code> không thể bẻ tiếp được nữa nằm ở tận cùng các nhánh, gọi là <code>L = 48</code> <b>nút lá</b>. Tổng số nút trên toàn bộ cây là <code>V = I + 48</code>.</li>
      </ul>
      <p><b>Bước 2 (Đếm tổng số đoạn nối <code>E</code> trên cây theo hai chiều từ trên xuống và từ dưới lên):</b></p>
      <ul>
        <li><b>Đếm từ cha xuống con:</b> mỗi nút trong (mỗi nhát bẻ) đẻ ra đúng <code>2</code> đoạn nối xuống 2 con, còn 48 nút lá không đẻ ra đoạn nối nào ⇒ tổng số đoạn nối là <code>E = 2 × I</code>.</li>
        <li><b>Đếm từ con nhìn ngược lên cha:</b> mọi nút trên cây (trừ duy nhất <code>1</code> nút gốc <code>6 × 8</code> ở trên đỉnh cùng) đều sinh ra từ đúng <code>1</code> đoạn nối đi lên cha của nó ⇒ tổng số đoạn nối là <code>E = V − 1 = (I + 48) − 1 = I + 47</code>.</li>
      </ul>
      <div class="math-block">2 × I = I + 47<br/>⇔ 2 × I − I = 47<br/>⇔ I = 47 (nhát bẻ)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Định lý Cây nhị phân đầy đủ <i>(Số nút trong luôn bằng Số nút lá trừ 1)</i> là nền tảng của cấu trúc dữ liệu cây đấu loại trực tiếp (48 đội bóng đá loại trực tiếp cần đúng <code>48 − 1 = 47</code> trận đấu để tìm nhà vô địch!), kiểm chứng chéo khớp 100% đáp số <b>47</b> nhát bẻ!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập mệnh đề chia để trị cho mảnh sô-cô-la có diện tích <code>S</code> ô bất kỳ):</b> Ta chứng minh từ mảnh nhỏ nhất lên mảnh lớn rằng: <i>"Bất kỳ miếng sô-cô-la nào gồm <code>S</code> ô vuông đơn vị cũng luôn cần chính xác <code>S − 1</code> nhát bẻ để tách rời hoàn toàn thành các ô <code>1 × 1</code>"</i>. Kiểm tra ngay ở các kích thước cơ sở nhỏ nhất:</p>
      <ul>
        <li>Khi <code>S = 1</code> (mảnh đã là ô <code>1 × 1</code>): không cần bẻ nhát nào, tốn <code>0 = 1 − 1</code> nhát (đúng!).</li>
        <li>Khi <code>S = 2</code> (mảnh domino <code>1 × 2</code>): chỉ có 1 rãnh ở giữa, bẻ <code>1 = 2 − 1</code> nhát là xong (đúng!).</li>
      </ul>
      <p><b>Bước 2 (Chứng minh mọi cách chọn nhát bẻ đầu tiên đều cộng ra cùng một tổng <code>S − 1</code>):</b> Xét một miếng lớn gồm <code>S</code> ô (với <code>S ≥ 2</code>), và giả sử quy luật trên đã đúng cho mọi miếng nhỏ hơn <code>S</code>. Dù người chơi chọn bẻ theo rãnh nào ở nhát đầu tiên (tốn <b><code>1</code> nhát đầu</b>), miếng <code>S</code> ô đó cũng tách thành hai miếng nhỏ hơn gồm <code>A</code> ô và <code>B</code> ô sao cho <code>A + B = S</code>:</p>
      <div class="math-block">Tổng số nhát bẻ = 1 (nhát đầu) + (A − 1) (tách miếng A) + (B − 1) (tách miếng B)<br/>Tổng số nhát bẻ = 1 + A + B − 2 = (A + B) − 1 = S − 1</div>
      <p>Hai giá trị riêng lẻ <code>A</code> và <code>B</code> gom lại thành tổng cố định <code>A + B = S</code>, còn <code>1 − 1 − 1 = −1</code>! Điều đó giải thích tận gốc vì sao bẻ lệch (như <code>8 + 40</code>) hay bẻ cân đôi (<code>24 + 24</code>) đều cho kết quả y hệt nhau.</p>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay tổng số ô của thanh <code>6 × 8</code> là <code>S = 6 × 8 = 48</code> ô vào công thức <code>S − 1</code>: ví dụ bẻ đôi thành hai nửa <code>24</code> ô sẽ tốn <code>1 + 23 + 23 =</code> <b>47</b> nhát bẻ, khớp tuyệt đối với Cách 1 và Cách 2!</p>
    `
  });

  upgradeDetailedV26('113-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>0</b> (không thể đưa cả 7 cốc về trạng thái Ngửa). Ban đầu có <code>7</code> cốc Úp (số lẻ); mỗi lượt lật <code>4</code> cốc đổi số cốc Úp thành <code>U + 4 − 2a</code> (luôn cộng số chẵn), nên số cốc Úp mãi mãi lẻ, không bao giờ bằng <code>0</code>.`,
    answerCalcHtml: `Sau mỗi lượt lật <code>4</code> cốc (gồm <code>a</code> cốc Úp), số cốc Úp mới <code>U + 2(2 − a)</code> luôn giữ tính lẻ như <code>U<sub>0</sub> = 7</code>. Vì <code>0</code> chẵn nên bất khả thi, nhập <b>0</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng tích dấu (Úp gán <code>−1</code>, Ngửa gán <code>+1</code>): tích ban đầu là <code>(−1)<sup>7</sup> = −1</code>; mỗi lượt nhân thêm <code>(−1)<sup>4</sup> = +1</code> nên tích luôn bằng <code>−1 ≠ +1</code> (trạng thái 7 cốc Ngửa).`,
    solutionHtml: `
      <p><b>Bước 1 (Thử thực hiện vài lượt lật đầu tiên trên bàn để nhận ra "bức tường vô hình" của tính chẵn – lẻ):</b> Khi gặp bài toán biến đổi trạng thái của Vòng tròn Toán học Moscow (có kèm quy ước nhập <code>0</code> nếu không thể), học sinh tuyệt đối đừng đoán mò mà hãy thử 2–3 bước thật để quan sát số lượng cốc đang <b>Úp</b> trên bàn:</p>
      <ul>
        <li><b>Ban đầu (Bước 0):</b> cả 7 chiếc cốc đều Úp ⇒ có <b><code>7</code> cốc Úp</b> (và <code>0</code> cốc Ngửa). Chú ý <code>7</code> là một <b>số lẻ</b>!</li>
        <li><b>Bước 1:</b> bắt buộc phải chọn <code>4</code> cốc đang Úp để lật thành Ngửa ⇒ trên bàn còn <code>7 − 4 =</code> <b><code>3</code> cốc Úp</b> (và <code>4</code> cốc Ngửa). Số <code>3</code> vẫn là <b>số lẻ</b>!</li>
        <li><b>Bước 2 (thử mọi kiểu chọn 4 cốc từ 3 Úp + 4 Ngửa):</b> nếu chọn <code>3</code> Úp + <code>1</code> Ngửa thì 3 Úp thành Ngửa nhưng 1 Ngửa lại úp xuống ⇒ còn <code>3 − 3 + 1 =</code> <b><code>1</code> cốc Úp</b> (lẻ!); nếu chọn <code>2</code> Úp + <code>2</code> Ngửa ⇒ còn <code>3 − 2 + 2 =</code> <b><code>3</code> cốc Úp</b> (lẻ!); nếu chọn <code>1</code> Úp + <code>3</code> Ngửa ⇒ thành <code>3 − 1 + 3 =</code> <b><code>5</code> cốc Úp</b> (vẫn lẻ!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Qua mọi phép thử, số lượng cốc đang Úp trên bàn chỉ nhảy loanh quanh giữa các số lẻ <code>{1, 3, 5, 7}</code> mà không bao giờ sang được số chẵn!</p>

      <p><b>Bước 2 (Chứng minh đại số chặt chẽ cho một lượt lật <code>4</code> cốc tổng quát bất kỳ):</b> Giả sử ở một thời điểm nào đó, trên bàn đang có <code>U</code> chiếc cốc ở trạng thái Úp. Ở lượt tiếp theo, bạn chọn ra <code>4</code> chiếc cốc bất kỳ để lật đồng thời. Gọi <code>a</code> là số chiếc cốc đang Úp nằm trong nhóm 4 chiếc được chọn (<code>a</code> có thể là <code>0, 1, 2, 3</code> hoặc <code>4</code>); khi đó số chiếc cốc đang Ngửa nằm trong nhóm 4 chiếc được chọn là <code>4 − a</code>:</p>
      <ul>
        <li>Khi lật <code>a</code> chiếc đang Úp sang Ngửa: tổng số cốc Úp trên bàn bị <b>giảm đi <code>a</code> chiếc</b>.</li>
        <li>Đồng thời khi lật <code>4 − a</code> chiếc đang Ngửa sang Úp: tổng số cốc Úp trên bàn lại <b>tăng thêm <code>4 − a</code> chiếc</b>.</li>
      </ul>
      <div class="math-block">U<sub>mới</sub> = U − a + (4 − a) = U + 4 − 2 × a = U + 2 × (2 − a)</div>
      <p>✅ <b>Chốt Bước 2:</b> Sau mỗi lượt lật, số cốc Úp thay đổi một lượng bằng <code>2 × (2 − a)</code>.</p>

      <p><b>Bước 3 (Dùng bất biến Chẵn – Lẻ chứng minh trạng thái "7 cốc đều Ngửa" là bất khả thi):</b></p>
      <ul>
        <li>Vì <code>2 × (2 − a)</code> có thừa số <code>2</code> nên với mọi giá trị tự nhiên của <code>a</code>, lượng thay đổi <code>2 × (2 − a)</code> luôn luôn là một <b>số nguyên chẵn</b> (chỉ nhận <code>+4, +2, 0, −2</code> hoặc <code>−4</code>).</li>
        <li>Theo quy tắc chẵn lẻ Lớp 6: <code>Số lẻ + Số chẵn = Số lẻ</code>. Xuất phát từ ban đầu có <code>U = 7</code> (là <b>số lẻ</b>), sau lượt 1 vẫn là số lẻ, sau lượt 2 vẫn là số lẻ... và dù lật qua hàng triệu bước thì số cốc đang Úp trên bàn <b>bất biến mãi mãi là một số lẻ</b>!</li>
        <li>Thế nhưng đích đến <i>"cả 7 chiếc cốc đều Ngửa"</i> tương ứng với số cốc đang Úp bằng <b><code>0</code></b> — mà <code>0</code> là một <b>số chẵn</b>! Một số lẻ không bao giờ có thể bằng số chẵn <code>0</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Không tồn tại bất kỳ dãy thao tác nào đưa được cả 7 chiếc cốc về trạng thái Ngửa.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đối chiếu thêm để hiểu trọn vẹn bản chất: nếu ban đầu có <code>6</code> chiếc cốc Úp (hoặc <code>8</code> chiếc cốc Úp — số chẵn!) thì chỉ cần 2 bước (với 8 cốc là <code>4 + 4</code>; với 6 cốc là lật 4 cốc còn 2 Úp + 4 Ngửa, bước 2 lật 2 Úp + 2 Ngửa còn 2 Ngửa + 4 Úp, bước 3 lật nốt 4 Úp là cả 6 cốc đều Ngửa!). Riêng với <code>7</code> cốc Úp lẻ mà mỗi bước lật số chẵn <code>4</code> cốc thì hoàn toàn bất khả thi. Theo đúng quy ước của đề bài, ta nhập đáp số chính thức là <b>0</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Gán nhãn số <code>−1</code> và <code>+1</code> để chuyển bài toán lật cốc thành phép nhân dấu):</b> Trong cuốn <i>A Moscow Math Circle</i>, thầy Sergey Dorichenko giới thiệu một kỹ thuật bất biến cực kỳ súc tích: gắn cho mỗi chiếc cốc một con số trạng thái:</p>
      <ul>
        <li>Chiếc cốc đang <b>Úp</b> được gắn số <b><code>−1</code></b>; chiếc cốc đang <b>Ngửa</b> được gắn số <b><code>+1</code></b>.</li>
        <li>Mỗi khi một chiếc cốc bị lật ngược (Úp sang Ngửa là <code>−1</code> sang <code>+1</code>; Ngửa sang Úp là <code>+1</code> sang <code>−1</code>), con số của chiếc cốc đó chính xác là vừa được <b>nhân với <code>(−1)</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Theo dõi tích của cả 7 con số trên bàn từ lúc đầu qua mỗi lượt lật 4 cốc):</b> Gọi <code>P</code> là tích của cả 7 con số gắn trên 7 chiếc cốc:</p>
      <ul>
        <li><b>Lúc xuất phát:</b> cả 7 chiếc cốc đều Úp nên <code>P</code> là tích của 7 thừa số <code>(−1)</code>. Vì <code>7</code> là số lẻ (3 cặp <code>(−1) × (−1) = +1</code> nhân thêm một số <code>−1</code> lẻ ra), nên tích ban đầu bằng <b><code>P = −1</code></b>.</li>
        <li><b>Ở mỗi bước lật đúng <code>4</code> chiếc cốc bất kỳ:</b> có đúng <code>4</code> chiếc cốc bị nhân thêm <code>(−1)</code>, nên tích tổng cộng <code>P</code> được nhân thêm với bốn lần số <code>(−1)</code>:</li>
      </ul>
      <div class="math-block">P<sub>mới</sub> = P × (−1) × (−1) × (−1) × (−1) = P × (+1) = P = −1 (Bất biến tuyệt đối!)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nếu có lúc nào cả 7 chiếc cốc trên bàn cùng Ngửa (tức cả 7 con số đều bằng <code>+1</code>), thì tích <code>P</code> lúc đó phải bằng <code>(+1) × (+1) × ··· × (+1) = +1</code>. Vì tích <code>P</code> khóa cứng ở <code>−1</code> suốt đời và <code>−1 ≠ +1</code>, trạng thái cả 7 cốc cùng Ngửa không bao giờ xuất hiện! Theo quy ước đề bài, đáp số là <b>0</b>.</p>
    `
  });

  upgradeDetailedV26('113-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>1 cm</b>. Tổng 9 bước từ <code>1</code> đến <code>9 cm</code> là <code>45 cm</code> (số lẻ); nếu tổng các bước nhảy sang trái là <code>T</code> thì vị trí đích <code>X = 45 − 2T</code> luôn lẻ nên <code>X ≠ 0</code>, và đạt đúng <code>1 cm</code> khi chọn <code>T = 6 + 7 + 9 = 22 cm</code>.`,
    answerCalcHtml: `Tổng 9 bước bằng <code>45 cm</code>. Với tổng bước nhảy trái là <code>T</code>, tọa độ đích <code>X = 45 − 2T</code> luôn lẻ nên <code>|X| ≥ 1</code>; chọn <code>T = 22</code> đạt ngắn nhất <b>1 cm</b>.`,
    answerVerifyHtml: `Thử lại lộ trình 9 bước từ vạch <code>0</code>: tổng tiến <code>1 + 2 + 3 + 4 + 5 + 8 = 23</code> trừ tổng lùi <code>6 + 7 + 9 = 22</code> dừng đúng tại vạch <code>1 cm</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính tổng độ dài cả 9 bước nhảy và biểu diễn tọa độ đích khi có cả bước tiến lẫn bước lùi):</b> Chú châu chấu xuất phát từ vạch <code>0</code> và lần lượt nhảy các bước có độ dài <code>1, 2, 3, 4, 5, 6, 7, 8, 9</code> (cm):</p>
      <ul>
        <li>Trước tiên, giả sử cả 9 bước chú đều nhảy về bên phải (mang dấu <code>+</code>): khi đó chú dừng ở vạch bằng tổng dãy số tự nhiên từ <code>1</code> đến <code>9</code> là <code>S = (1 + 9) × 9 ÷ 2 = 10 × 9 ÷ 2 = 45</code> (cm).</li>
        <li>Bây giờ xét một lộ trình bất kỳ có cả nhảy phải (<code>+</code>) và nhảy trái (<code>−</code>): gọi <code>T</code> (cm) là tổng độ dài của những bước chú chọn nhảy sang <b>bên trái</b>. Vì tổng độ dài của tất cả 9 bước là <code>45 cm</code>, nên tổng độ dài của những bước còn lại mà chú nhảy sang <b>bên phải</b> phải bằng <code>45 − T</code> (cm).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong mọi cách chọn hướng nhảy, tổng quãng đường tiến sang phải là <code>45 − T</code> và tổng quãng đường lùi sang trái là <code>T</code>.</p>

      <p><b>Bước 2 (Chứng minh bất biến lẻ để khẳng định châu chấu KHÔNG BAO GIỜ quay về đúng vạch <code>0</code>):</b> Rất nhiều bạn học sinh vội vàng đoán khoảng cách ngắn nhất tới điểm xuất phát <code>0</code> là <code>0 cm</code> (nghĩ rằng khéo chọn hướng sẽ quay về khít điểm <code>0</code>)! Hãy tính tọa độ cuối cùng <code>X</code> của châu chấu bằng cách lấy tổng tiến sang phải trừ đi tổng lùi sang trái:</p>
      <div class="math-block">X = (45 − T) − T = 45 − 2 × T</div>
      <ul>
        <li>Với mọi số tự nhiên <code>T</code>, tích <code>2 × T</code> luôn là một <b>số chẵn</b>.</li>
        <li>Số <code>45</code> là một <b>số lẻ</b>; lấy một số lẻ trừ đi một số chẵn thì kết quả <code>X = 45 − 2 × T</code> <b>luôn luôn là một số nguyên lẻ</b> (chỉ có thể nhận các giá trị lẻ như <code>..., −5, −3, −1, +1, +3, +5, ...</code>)!</li>
        <li>Vì vạch xuất phát <code>0</code> là <b>số chẵn</b>, tọa độ cuối cùng <code>X</code> tuyệt đối không thể bằng <code>0</code>! Số nguyên lẻ nằm gần vạch <code>0</code> nhất là vạch <code>+1</code> hoặc vạch <code>−1</code>, đều cách điểm xuất phát <code>0</code> đúng <b><code>1 cm</code></b>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 2:</b> Khoảng cách từ vị trí cuối cùng của chú châu chấu tới điểm <code>0</code> luôn lớn hơn hoặc bằng <code>1 cm</code>.</p>

      <p><b>Bước 3 (Chỉ ra tường minh một lộ trình 9 bước dừng chính xác tại vạch <code>X = +1</code>):</b> Để chứng minh giá trị nhỏ nhất thật sự bằng <code>1 cm</code>, ta bắt buộc phải chỉ ra ít nhất một cách chọn dấu <code>+</code> và <code>−</code> cho 9 bước sao cho <code>X = 1</code>:</p>
      <ul>
        <li>Giải phương trình <code>45 − 2 × T = 1</code>: ta có <code>2 × T = 45 − 1 = 44</code>, chia cho <code>2</code> được tổng các bước nhảy sang trái cần bằng <code>T = 44 ÷ 2 = 22</code> (cm).</li>
        <li>Chọn trong tập <code>{1, 2, ..., 9}</code> các số có tổng bằng <code>22</code> cực dễ: lấy ngay số lớn nhất <code>9</code>, cộng <code>7</code> là <code>16</code>, thiếu <code>22 − 16 = 6</code> ⇒ chọn bộ ba bước nhảy sang trái là <b><code>{6, 7, 9}</code></b> (<code>6 + 7 + 9 = 22</code>), và 6 bước còn lại <b><code>{1, 2, 3, 4, 5, 8}</code></b> đều nhảy sang phải!</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đã xây dựng được lộ trình hợp lệ dừng tại vạch <code>1</code>, đạt đúng khoảng cách tối thiểu <code>1 cm</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Dẫn chú châu chấu nhảy thử từng bước từ vạch <code>0</code> theo lộ trình <code>+1, +2, +3, +4, +5, −6, −7, +8, −9</code>: sau 5 bước đầu đến vạch <code>1 + 2 + 3 + 4 + 5 = 15</code>; bước 6 lùi <code>6</code> về vạch <code>9</code>; bước 7 lùi <code>7</code> về vạch <code>2</code>; bước 8 tiến <code>8</code> lên vạch <code>10</code>; bước 9 lùi <code>9</code> dừng đúng tại vạch <code>10 − 9 = 1</code> (cách điểm <code>0</code> đúng <code>1 cm</code> ✓). Kết luận khoảng cách ngắn nhất cần tìm là <b>1</b> cm.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh không thể về <code>0</code> bằng bất biến đổi tính Chẵn – Lẻ ở từng bước nhảy):</b> Theo dõi trực tiếp tính chẵn – lẻ của tọa độ chú châu chấu trên trục số qua 9 bước nhảy:</p>
      <ul>
        <li>Khi nhảy một bước có độ dài <b>chẵn</b> (các bước <code>2, 4, 6, 8 cm</code> — có <code>4</code> bước như vậy), dù tiến <code>+k</code> hay lùi <code>−k</code> thì tính chẵn lẻ của tọa độ đều <b>giữ nguyên</b>.</li>
        <li>Khi nhảy một bước có độ dài <b>lẻ</b> (các bước <code>1, 3, 5, 7, 9 cm</code> — có <b><code>5</code> bước lẻ</b>!), dù tiến hay lùi thì tính chẵn lẻ của tọa độ cũng bị <b>đảo ngược</b> (Chẵn thành Lẻ, Lẻ thành Chẵn).</li>
        <li>Xuất phát từ vạch <code>0</code> (là số Chẵn), trải qua một <b>số lẻ (<code>5</code> lần)</b> đảo tính chẵn lẻ, tọa độ kết thúc chắc chắn phải là một <b>số Lẻ</b> (khác <code>0</code>), nên cách vạch <code>0</code> ít nhất <code>1 cm</code>!</li>
      </ul>
      <p><b>Bước 2 (Kỹ thuật "Ghép khối 4 số liên tiếp bằng 0" của Ngày hội Toán học Moscow — Không cần giải phương trình!):</b> Bốn số tự nhiên liên tiếp bất kỳ <code>a, a + 1, a + 2, a + 3</code> luôn tự khử nhau bằng <code>0</code> khi đặt dấu <code>(+a) − (a + 1) − (a + 2) + (a + 3) = (−1) + (+1) = 0</code>! Áp dụng ngay cho 8 bước cuối từ <code>2</code> đến <code>9</code> (chia làm hai cụm 4 số là <code>2,3,4,5</code> và <code>6,7,8,9</code>), để riêng bước đầu tiên <code>+1</code>:</p>
      <div class="math-block">X = (+1) + [(+2 − 3 − 4 + 5)] + [(+6 − 7 − 8 + 9)] = 1 + 0 + 0 = 1 (cm)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy sức mạnh của quy tắc ghép cụm 4 số chưa: nếu đề bài nâng lên chú châu chấu nhảy <code>2025</code> bước từ <code>1</code> đến <code>2025 cm</code>, vì <code>2024</code> bước cuối chia hết cho <code>4</code> (ghép thành 506 cụm bằng <code>0</code>!) nên chỉ trong 3 giây ta cũng biết ngay châu chấu về được vạch <code>1</code>! Cả hai cách giải đều chốt chắc chắn đáp số <b>1</b> cm.</p>
    `
  });

  upgradeDetailedV26('113-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>24 ô</b>. Tô màu bàn cờ <code>5 × 5</code> có <code>13</code> ô Đen (4 góc Đen) và <code>12</code> ô Trắng; ô xuất phát <code>(1, 2)</code> là ô Trắng mà Quân Mã mỗi bước luôn đổi màu nên hành trình xen kẽ <code>Trắng → Đen → ··· → Trắng<sub>12</sub> → Đen<sub>12</sub></code> đi qua tối đa <code>12 + 12 = 24 ô</code>.`,
    answerCalcHtml: `Bàn cờ <code>5 × 5</code> gồm <code>13</code> ô Đen và <code>12</code> ô Trắng, xuất phát tại ô Trắng <code>(1, 2)</code>. Do Mã luôn nhảy đổi màu nên số ô tối đa là <code>2 × 12 =</code> <b>24 ô</b>.`,
    answerVerifyHtml: `Kiểm chứng hành trình thực tế 24 ô từ <code>(1,2)</code> đến <code>(5,1)</code>: cả 23 bước nhảy đều đúng chữ L, đi qua đủ <code>12</code> ô Trắng và <code>12</code> ô Đen (chỉ bỏ góc Đen <code>(5,5)</code>).`,
    solutionHtml: `
      <p><b>Bước 1 (Tô màu Đen – Trắng cho bàn cờ <code>5 × 5</code> và xác định màu của ô xuất phát <code>(1, 2)</code>):</b> Một sai lầm kinh điển là thấy bàn cờ <code>5 × 5</code> có <code>25</code> ô liền đoán Quân Mã có thể đi hết cả <code>25</code> ô! Để kiểm tra điều đó từ gốc bằng công cụ Tô màu của Fomin (Chương 1 — <i>Chẵn lẻ &amp; Bàn cờ</i>), ta tô màu mỗi ô có tọa độ <code>(r, c)</code> (hàng <code>r</code>, cột <code>c</code> từ <code>1</code> đến <code>5</code>) dựa vào tính chẵn lẻ của tổng <code>r + c</code>:</p>
      <ul>
        <li>Quy ước: nếu tổng <code>r + c</code> là <b>số chẵn</b> (như 4 ô góc <code>(1,1), (1,5), (5,1), (5,5)</code>) ta tô màu <b>Đen</b>; nếu tổng <code>r + c</code> là <b>số lẻ</b> ta tô màu <b>Trắng</b>.</li>
        <li>Đếm số ô từng màu trên <code>25</code> ô: ở 3 hàng lẻ (Hàng 1, 3, 5) mỗi hàng có <code>3</code> Đen + <code>2</code> Trắng; ở 2 hàng chẵn (Hàng 2, 4) mỗi hàng có <code>2</code> Đen + <code>3</code> Trắng. Vậy toàn bàn cờ có <code>3 × 3 + 2 × 2 = 9 + 4 =</code> <b><code>13</code> ô Đen</b> và <code>3 × 2 + 2 × 3 = 6 + 6 =</code> <b><code>12</code> ô Trắng</b>!</li>
        <li>Kiểm tra ô xuất phát <code>(1, 2)</code>: tổng tọa độ là <code>1 + 2 = 3</code> (số lẻ), nên Quân Mã xuất phát trên một <b>ô màu Trắng</b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Bàn cờ <code>5 × 5</code> không cân bằng màu (có <code>13</code> Đen nhưng chỉ có <code>12</code> Trắng), và Quân Mã xuất phát từ phe ít quân hơn là phe Trắng!</p>

      <p><b>Bước 2 (Chứng minh định lý "Quân Mã luôn đổi màu sau mỗi bước nhảy" để chặn trần <code>≤ 24</code> ô):</b></p>
      <ul>
        <li>Theo luật cờ vua, một nước nhảy hình chữ L của Quân Mã luôn làm một tọa độ thay đổi <code>1</code> đơn vị (số lẻ) và tọa độ kia thay đổi <code>2</code> đơn vị (số chẵn).</li>
        <li>Vì <code>Số lẻ ± Số chẵn</code> luôn là một <b>số lẻ</b> (cụ thể tổng <code>r + c</code> thay đổi <code>+3, +1, −1</code> hoặc <code>−3</code>), nên sau mỗi bước nhảy, tổng tọa độ <code>r + c</code> luôn đảo chẵn thành lẻ, lẻ thành chẵn — nghĩa là <b>Quân Mã bắt buộc nhảy luân phiên đổi màu Trắng ↔ Đen ở mọi bước</b>!</li>
        <li>Xuất phát từ ô Trắng thứ nhất <code>(1, 2)</code> và không được đi lặp lại ô nào, chuỗi màu các ô đi qua bắt buộc phải là:</li>
      </ul>
      <div class="math-block">Trắng<sub>1</sub> → Đen<sub>1</sub> → Trắng<sub>2</sub> → Đen<sub>2</sub> → ··· → Trắng<sub>12</sub> → Đen<sub>12</sub> &nbsp;⇒&nbsp; Tối đa 12 + 12 = 24 (ô)</div>
      <p><i>Lý do không thể đi sang ô thứ 25:</i> Sau khi bước vào ô thứ 24 (là <code>Đen<sub>12</sub></code>), muốn đi thêm ô thứ 25 thì Quân Mã bắt buộc phải nhảy vào một ô màu Trắng thứ 13 — nhưng cả bàn cờ chỉ có vỏn vẹn <code>12</code> ô Trắng và cả 12 ô đó đều đã bị đi qua hết rồi!</p>
      <p>✅ <b>Chốt Bước 2:</b> Mọi hành trình hợp lệ xuất phát từ <code>(1, 2)</code> chỉ có thể đi qua tối đa <code>24</code> ô vuông.</p>

      <p><b>Bước 3 (Xây dựng tường minh một hành trình thực tế đi qua đủ <code>24</code> ô để chứng minh dấu bằng xảy ra):</b> Trong Toán Tổ hợp, chứng minh <code>≤ 24</code> mới chỉ được nửa số điểm; ta phải chỉ ra một đường đi thật sự dài <code>24</code> ô xuất phát từ <code>(1, 2)</code> (chỉ bỏ trống duy nhất <code>1</code> ô Đen ở góc cuối <code>(5, 5)</code>):</p>
      <ul>
        <li><b>Chặng 1 (8 ô đầu bám vòng ngoài):</b> <code>(1,2) → (2,4) → (4,5) → (5,3) → (4,1) → (2,2) → (1,4) → (3,5)</code>.</li>
        <li><b>Chặng 2 (8 ô giữa đan chéo tâm):</b> <code>→ (5,4) → (3,3) → (2,1) → (4,2) → (3,4) → (1,5) → (2,3) → (1,1)</code>.</li>
        <li><b>Chặng 3 (8 ô cuối quét sạch góc còn lại):</b> <code>→ (3,2) → (1,3) → (2,5) → (4,4) → (5,2) → (3,1) → (4,3) → (5,1)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Lộ trình 24 tọa độ trên hoàn toàn khả thi và đạt đúng kỷ lục tối đa <code>24</code> ô.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Rà soát trực tiếp lộ trình 24 ô ở Bước 3: ô đầu tiên đúng là <code>(1, 2)</code> ✓; mọi cặp ô liên tiếp đều có độ lệch tọa độ là <code>(1, 2)</code> hoặc <code>(2, 1)</code> ✓; đếm đủ 5 hàng: Hàng 1 có đủ 5 ô <code>(1,1..5)</code>, Hàng 2 đủ 5 ô <code>(2,1..5)</code>, Hàng 3 đủ 5 ô <code>(3,1..5)</code>, Hàng 4 đủ 5 ô <code>(4,1..5)</code>, Hàng 5 có 4 ô <code>(5,1..4)</code> (bỏ lại đúng 1 ô Đen <code>(5,5)</code>, tổng <code>5 + 5 + 5 + 5 + 4 = 24</code> ô không trùng lặp ✓). Kết luận Quân Mã đi qua tối đa <b>24</b> ô.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Mô hình hóa thành Đồ thị Hai Phía — Ghép cặp đối kháng giữa Phe Trắng <code>12</code> ô và Phe Đen <code>13</code> ô):</b> Hãy tưởng tượng ta nhấc toàn bộ <code>25</code> ô vuông của bàn cờ <code>5 × 5</code> ra xếp thành hai hàng đối diện nhau: bên trái là <b>Tập Trắng <code>W</code></b> gồm <code>12</code> ô (những ô có tổng chỉ số hàng + cột lẻ, chứa ô xuất phát <code>(1, 2)</code>), bên phải là <b>Tập Đen <code>B</code></b> gồm <code>13</code> ô (những ô có tổng chỉ số hàng + cột chẵn).</p>
      <p><b>Bước 2 (Đếm số ô tối đa theo từng cặp bước lẻ – chẵn và đối chiếu với trường hợp xuất phát từ ô Đen):</b> Vì không có nước nhảy chữ L nào nối hai ô cùng bên <code>W</code> hay hai ô cùng bên <code>B</code>, hành trình của Quân Mã giống như sợi dây khâu zíc-zắc qua lại giữa hai tập <code>W</code> và <code>B</code>. Ta gom các ô trên hành trình theo từng đôi liên tiếp <code>(ô thứ 1, ô thứ 2)</code>, <code>(ô thứ 3, ô thứ 4)</code>, ...:</p>
      <ul>
        <li>Mỗi đôi như vậy tiêu tốn đúng <b><code>1</code> ô thuộc <code>W</code> và <code>1</code> ô thuộc <code>B</code></b>.</li>
        <li>Vì tập <code>W</code> chỉ có tổng cộng <code>12</code> ô nên ta chỉ lập được nhiều nhất <code>12</code> đôi như vậy (gồm <code>12 × 2 = 24</code> ô, kết thúc tại một ô thuộc <code>B</code>). Lúc này tập <code>W</code> đã hết sạch <code>0</code> ô chưa thăm, nên không thể nối thêm sang ô thứ 13 còn thừa của tập <code>B</code>!</li>
      </ul>
      <div class="math-block">Xuất phát từ Phe Trắng (12 ô) &nbsp;⇒&nbsp; Kỷ lục tối đa = 12 Trắng + 12 Đen = 24 (ô)<br/>(Mở rộng: Chỉ khi xuất phát từ Phe Đen 13 ô mới có cơ hội đi Đen<sub>1</sub> → Trắng<sub>1</sub> → ··· → Đen<sub>13</sub> đủ 25 ô!)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kết hợp cận trên <code>24</code> ô của đồ thị hai phía với đường đi thực tế 24 bước (theo quy tắc Warnsdorff ưu tiên nhảy vào các ô góc/cạnh có ít lối thoát trước như <code>(1,2) → (2,4) → (4,5) → (5,3) → (4,1)...</code>), cả hai phương pháp đều khẳng định chắc chắn đáp số <b>24</b> ô!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 14 (ID 114): TỈ SỐ DIỆN TÍCH CÁNH BƯỚM & TUYỂN SINH AMS (114-1 .. 114-4)
     ========================================================================= */

  upgradeDetailedV26('114-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>3.2 cm<sup>2</sup></b> (hay phân số <b>16/5</b> cm<sup>2</sup>). Từ <code>S(△BDI) = 12 cm<sup>2</sup></code> và <code>S(△BCI) = 18 cm<sup>2</sup></code> suy ra <code>DF/FC = 2/3</code> trên đoạn <code>DC = 6 cm</code>, nên <code>DF = 2.4 cm</code>, <code>FH = 1.6 cm</code> và <code>S(△FHI) = (1.6 × 4) ÷ 2 = 3.2 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Từ <code>DF/FC = S(△BDI)/S(△BCI) = 12/18 = 2/3</code> và <code>DF + FC = 6 cm</code>, tính được <code>DF = 2.4 cm</code> và <code>FH = 4 − 2.4 = 1.6 cm</code>. Vậy <code>S(△FHI) = (1.6 × 4) ÷ 2 =</code> <b>3.2 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng qua tam giác vuông <code>△ABI</code> rộng <code>30 cm<sup>2</sup></code>: với <code>DF = 2.4 cm</code>, hình thang <code>ABFD</code> (<code>25.2 cm<sup>2</sup></code>) cộng <code>△DFI</code> (<code>4.8 cm<sup>2</sup></code>) bằng đúng <code>30 cm<sup>2</sup></code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Tính diện tích hai tam giác neo <code>△BDI</code> và <code>△BCI</code> nằm kẹp hai bên đoạn nối <code>BI</code>):</b> Trong bài toán hình học tuyển sinh Lớp 6 Hà Nội – Amsterdam này, chìa khóa là tìm vị trí giao điểm <code>F</code> của <code>BI</code> trên cạnh <code>DC = 6 cm</code> mà hoàn toàn không dùng tam giác đồng dạng của Lớp 8! Ta nối thêm <code>BD</code> và <code>CI</code> để xét hai tam giác lớn <code>△BDI</code> và <code>△BCI</code> có chung cạnh <code>BI</code>:</p>
      <ul>
        <li><b>Tính <code>S(△BDI)</code>:</b> chọn cạnh đáy là <code>DI = 4 cm</code> (nằm trên đường thẳng đứng <code>A–D–I</code>). Vì <code>AB ⊥ AD</code> tại <code>A</code> nên khoảng cách vuông góc (đường cao) hạ từ đỉnh <code>B</code> xuống đường thẳng <code>A–D–I</code> chính là cạnh <code>AB = 6 cm</code> ⇒ <span class="m-inline">S(△BDI) = ${frac('4 × 6', '2')} = 12</span> (<code>cm<sup>2</sup></code>).</li>
        <li><b>Tính <code>S(△BCI)</code>:</b> chọn cạnh đáy là <code>BC = 6 cm</code>. Vì đường thẳng <code>A–D–I</code> song song với đường thẳng <code>BC</code> và cách <code>BC</code> một khoảng không đổi bằng <code>DC = 6 cm</code>, nên đường cao hạ từ đỉnh <code>I</code> (thuộc <code>A–D–I</code>) xuống đường thẳng <code>BC</code> cũng bằng đúng <code>6 cm</code> ⇒ <span class="m-inline">S(△BCI) = ${frac('6 × 6', '2')} = 18</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hai tam giác kẹp hai bên đường cắt <code>BI</code> có diện tích là <code>S(△BDI) = 12 cm<sup>2</sup></code> và <code>S(△BCI) = 18 cm<sup>2</sup></code>.</p>

      <p><b>Bước 2 (Chứng minh từ gốc Lớp 6 định lý tỉ số đoạn cắt <code>DF / FC = S(△BDI) / S(△BCI)</code>):</b> Đường thẳng <code>DC</code> cắt <code>BI</code> tại <code>F</code>, chia <code>△BDI</code> thành hai tam giác con chung đáy <code>DF</code> (là <code>△BDF</code> ở trên và <code>△IDF</code> ở dưới), đồng thời chia <code>△BCI</code> thành hai tam giác con chung đáy <code>FC</code> (là <code>△BCF</code> ở trên và <code>△ICF</code> ở dưới):</p>
      <ul>
        <li>Hai tam giác phía trên <code>△BDF</code> và <code>△BCF</code> có chung đường cao hạ từ <code>B</code> xuống <code>DC</code>, nên <span class="m-inline">${frac('S(△BDF)', 'S(△BCF)')} = ${frac('DF', 'FC')}</span>.</li>
        <li>Hai tam giác phía dưới <code>△IDF</code> và <code>△ICF</code> có chung đường cao hạ từ <code>I</code> xuống <code>DC</code>, nên <span class="m-inline">${frac('S(△IDF)', 'S(△ICF)')} = ${frac('DF', 'FC')}</span>.</li>
        <li>Theo tính chất hai phân số bằng nhau (ví dụ <span class="m-inline">${frac('a', 'b')} = ${frac('c', 'd')} = k</span> thì <span class="m-inline">${frac('a + c', 'b + d')} = k</span>), cộng tử với tử và mẫu với mẫu ta được:</li>
      </ul>
      <div class="math-block">${frac('DF', 'FC')} = ${frac('S(△BDF) + S(△IDF)', 'S(△BCF) + S(△ICF)')} = ${frac('S(△BDI)', 'S(△BCI)')} = ${frac('12', '18')} = ${frac('2', '3')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Điểm <code>F</code> chia cạnh <code>DC = 6 cm</code> theo tỉ số chính xác <code>DF : FC = 2 : 3</code>.</p>

      <p><b>Bước 3 (Giải bài toán Tổng – Tỉ tìm <code>DF</code>, tính đáy <code>FH</code> và diện tích tam giác <code>△FHI</code>):</b></p>
      <ul>
        <li>Tổng độ dài hai đoạn <code>DF + FC = DC = 6 cm</code> với tỉ số <code>2 : 3</code> (tổng số phần bằng nhau là <code>2 + 3 = 5</code> phần), nên độ dài đoạn <code>DF</code> là: <span class="m-inline">DF = ${frac('2', '5')} × 6 = ${frac('12', '5')} = 2.4</span> (cm).</li>
        <li>Trên cạnh <code>DC</code>, điểm <code>H</code> có <code>DH = 4 cm</code>. Vì <code>2.4 cm &lt; 4 cm</code> nên điểm <code>F</code> nằm giữa <code>D</code> và <code>H</code>, suy ra cạnh đáy <code>FH</code> của tam giác <code>△FHI</code> có độ dài là: <code>FH = DH − DF = 4 − 2.4 = 1.6</code> (cm) (dạng phân số là <span class="m-inline">${frac('8', '5')}</span> cm).</li>
        <li>Trong hình vuông <code>DHGI</code> cạnh <code>4 cm</code>, góc <code>∠HDI = 90°</code> nên đoạn <code>ID = 4 cm</code> vuông góc với đường thẳng chứa đáy <code>FH</code> tại <code>D</code> (tức chiều cao hạ từ đỉnh <code>I</code> xuống đáy <code>FH</code> của tam giác tù <code>△FHI</code> đúng bằng <code>ID = 4 cm</code>!).</li>
        <li>Tính diện tích <code>△FHI</code>: <span class="m-inline">S(△FHI) = ${frac('FH × ID', '2')} = ${frac('1.6 × 4', '2')} = ${frac('6.4', '2')} = 3.2</span> (<code>cm<sup>2</sup></code>), hay dạng phân số tối giản là <span class="m-inline">${frac('8', '5')} × 4 ÷ 2 = ${frac('16', '5')}</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích tam giác <code>△FHI</code> bằng <code>3.2 cm<sup>2</sup></code> (tức <code>16/5 cm<sup>2</sup></code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm chứng độc lập độ dài <code>DF = 2.4 cm</code> bằng tổng diện tích tam giác vuông lớn <code>△ABI</code> (vuông tại <code>A</code> vì <code>A, D, I</code> thẳng hàng, hai cạnh góc vuông <code>AB = 6 cm</code> và <code>AI = 6 + 4 = 10 cm</code> ⇒ diện tích <code>(6 × 10) ÷ 2 = 30 cm<sup>2</sup></code>): đoạn <code>DF = 2.4 cm</code> chia <code>△ABI</code> thành hình thang vuông <code>ABFD</code> rộng <code>(6 + 2.4) × 6 ÷ 2 = 25.2 cm<sup>2</sup></code> và tam giác vuông <code>△DFI</code> rộng <code>(2.4 × 4) ÷ 2 = 4.8 cm<sup>2</sup></code>; cộng lại <code>25.2 + 4.8 = 30 cm<sup>2</sup></code> khớp khít 100%! Vậy diện tích tam giác <code>△FHI</code> là <b>3.2</b> cm<sup>2</sup> (hay <b>16/5</b> cm<sup>2</sup>).</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Ghép toàn khối thành tam giác vuông lớn <code>△ABI</code> để tìm thẳng <code>DF</code> bằng phép cộng diện tích cơ bản):</b> Đây là cách giải cực kỳ thân thuộc với mọi học sinh Lớp 6 mà không cần dựng thêm đường phụ nào! Vì đề bài cho ba điểm <code>A, D, I</code> thẳng hàng và <code>D</code> nằm giữa <code>A</code> với <code>I</code>, nên đoạn thẳng đứng bên trái có độ dài <code>AI = AD + DI = 6 + 4 = 10 cm</code>, vuông góc với cạnh ngang <code>AB = 6 cm</code> tại đỉnh <code>A</code>:</p>
      <ul>
        <li>Xét tam giác vuông lớn <code>△ABI</code> (vuông tại <code>A</code>): diện tích của nó tính được ngay là <code>S(△ABI) = (AI × AB) ÷ 2 = (10 × 6) ÷ 2 = 30</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p><b>Bước 2 (Chia <code>△ABI</code> theo vách ngăn vuông góc <code>DF = x</code> để giải phương trình bậc nhất Lớp 6):</b> Đặt độ dài đoạn <code>DF = x</code> (cm). Vì <code>DF</code> nằm trên cạnh <code>DC</code> nên <code>DF</code> song song với <code>AB</code> và vuông góc với <code>AI</code> tại <code>D</code>, chia tam giác lớn <code>△ABI</code> vừa khít thành hai mảnh rời nhau là <b>hình thang vuông <code>ABFD</code></b> (đáy lớn <code>6</code>, đáy nhỏ <code>x</code>, cao <code>AD = 6</code>) và <b>tam giác vuông <code>△DFI</code></b> (hai cạnh góc vuông <code>DI = 4</code> và <code>DF = x</code>):</p>
      <div class="math-block">S(ABFD) + S(△DFI) = S(△ABI) &nbsp;⇔&nbsp; ${frac('(6 + x) × 6', '2')} + ${frac('4 × x', '2')} = 30<br/>⇔ 18 + 5 × x = 30<br/>⇔ 5 × x = 12 &nbsp;⇒&nbsp; x = DF = ${frac('12', '5')} = 2.4 (cm)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Có được <code>DF = 2.4 cm</code>, ta trừ khỏi cạnh hình vuông nhỏ <code>DH = 4 cm</code> được đáy <code>FH = 4 − 2.4 = 1.6 cm</code>; nhân với đường cao ngoài <code>ID = 4 cm</code> rồi chia đôi được <code>S(△FHI) = (1.6 × 4) ÷ 2 =</code> <b>3.2</b> cm<sup>2</sup> (hay <b>16/5</b> cm<sup>2</sup>), kiểm chứng chéo khớp 100% với phương pháp tỉ số diện tích ở Cách 1!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Tư duy Độ dốc bậc thang đều đặn trên tia thẳng <code>I → F → B</code>):</b> Trong hình học lưới vuông và đồ họa máy tính, khi một tia thẳng đi từ điểm thấp <code>I</code> qua điểm <code>F</code> lên tới điểm cao <code>B</code>, cứ mỗi <code>1 cm</code> leo lên theo phương thẳng đứng thì tia đó luôn dịch chuyển sang bên phải một số xăng-ti-mét cố định như nhau! Hãy đo tổng độ cao leo lên và tổng độ dịch ngang trên toàn chặng từ <code>I</code> tới <code>B</code>:</p>
      <ul>
        <li><b>Tổng chiều cao đi lên từ <code>I</code> tới <code>B</code>:</b> đi từ <code>I</code> lên đường ngang <code>DC</code> là đoạn <code>ID = 4 cm</code>, rồi đi tiếp từ đường <code>DC</code> lên đỉnh <code>B</code> là đoạn <code>CB = 6 cm</code> ⇒ tổng cộng leo lên cao <code>4 + 6 = 10 cm</code>.</li>
        <li><b>Tổng độ dịch sang phải từ <code>I</code> tới <code>B</code>:</b> điểm <code>I</code> nằm trên vạch thẳng đứng trái (cùng vạch với <code>D</code>), còn điểm <code>B</code> nằm trên vạch thẳng đứng phải (cùng vạch với <code>C</code>) ⇒ tổng độ dịch sang phải đúng bằng <code>DC = 6 cm</code>!</li>
      </ul>
      <p><b>Bước 2 (Tính độ dịch ngang trên chặng đầu leo lên <code>4 cm</code> từ <code>I</code> tới <code>F</code> và suy ra diện tích):</b></p>
      <div class="math-block">Leo lên 10 cm dịch sang phải 6 cm &nbsp;⇒&nbsp; Leo lên 1 cm dịch sang phải ${frac('6', '10')} = 0.6 (cm)<br/>Chặng từ I lên F leo cao ID = 4 cm &nbsp;⇒&nbsp; DF = 4 × 0.6 = 2.4 (cm)</div>
      <ul>
        <li>Từ <code>DF = 2.4 cm</code> và <code>DH = 4 cm</code>, ta tìm ngay đoạn đáy <code>FH = 4 − 2.4 = 1.6 cm</code>.</li>
        <li>Tam giác <code>△FHI</code> có đáy <code>FH = 1.6 cm</code> và chiều cao tương ứng hạ từ <code>I</code> vuông góc xuống đường thẳng <code>DH</code> là <code>ID = 4 cm</code>, nên diện tích bằng <code>(1.6 × 4) ÷ 2 = 3.2 cm<sup>2</sup></code>.</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể kiểm tra chặng còn lại từ <code>F</code> lên <code>B</code> (leo cao <code>6 cm</code>): dịch sang phải thêm <code>6 × 0.6 = 3.6 cm</code>, chính là đoạn <code>FC = 3.6 cm</code>, cộng với <code>DF = 2.4 cm</code> vừa khít <code>2.4 + 3.6 = 6 cm</code> cạnh <code>DC</code>! Cả 3 cách giải đều chốt đáp số <b>3.2</b> cm<sup>2</sup> (<b>16/5</b> cm<sup>2</sup>).</p>
    `
  });

  upgradeDetailedV26('114-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>25 cm<sup>2</sup></b>. Do <code>AB ∥ CD</code> nên hai cánh bên có diện tích bằng nhau <code>S(△OAD) = S(△OBC) = x</code>; từ tỉ số chung đường cao <code>4/x = OA/OC = x/9</code> được <code>x<sup>2</sup> = 36</code> hay <code>x = 6 cm<sup>2</sup></code>, tổng 4 mảnh là <code>4 + 6 + 6 + 9 = 25 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Gọi diện tích mỗi cánh bên là <code>x</code>: từ <code>4/x = x/9</code> suy ra <code>x × x = 36</code> nên <code>x = 6 cm<sup>2</sup></code>. Tổng diện tích hình thang là <code>4 + 6 + 6 + 9 =</code> <b>25 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Thử với hình thang mẫu <code>AB = 4 cm, CD = 6 cm</code>, cao <code>5 cm</code> (chia thành <code>2 cm</code> trên và <code>3 cm</code> dưới): <code>S(△OAB) = 4</code>, <code>S(△OCD) = 9</code>, diện tích hình thang đúng <code>25 cm<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Định lý Cánh Bướm từ gốc: Hai tam giác cánh bên <code>△OAD</code> và <code>△OBC</code> có diện tích bằng nhau):</b> Hai đường chéo <code>AC</code> và <code>BD</code> cắt nhau tại <code>O</code> chia hình thang <code>ABCD</code> (<code>AB ∥ CD</code>) thành 4 mảnh tam giác không chồng lấn: mảnh trên <code>△OAB</code> (<code>4 cm<sup>2</sup></code>), mảnh dưới <code>△OCD</code> (<code>9 cm<sup>2</sup></code>), và hai mảnh cánh bên trái – phải là <code>△OAD</code> và <code>△OBC</code>:</p>
      <ul>
        <li>Xét hai tam giác lớn <code>△DAB</code> và <code>△CAB</code>: cả hai có chung cạnh đáy là <code>AB</code>; vì đường thẳng <code>CD</code> song song với đường thẳng <code>AB</code> nên khoảng cách vuông góc (chiều cao) từ đỉnh <code>D</code> xuống <code>AB</code> bằng đúng khoảng cách vuông góc từ đỉnh <code>C</code> xuống <code>AB</code> (cùng là chiều cao của hình thang!).</li>
        <li>Hai tam giác chung đáy và bằng chiều cao thì có diện tích bằng nhau: <code>S(△DAB) = S(△CAB)</code>.</li>
        <li>Quan sát trên hình, <code>S(△DAB) = S(△OAD) + S(△OAB)</code> và <code>S(△CAB) = S(△OBC) + S(△OAB)</code>. Cùng bớt đi mảnh chung <code>S(△OAB)</code> ở cả hai vế, ta thu được kết quả vàng: <b><code>S(△OAD) = S(△OBC)</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Trong mọi hình thang có hai đáy song song <code>AB ∥ CD</code>, hai tam giác cánh bướm hai bên luôn có diện tích bằng nhau. Ta đặt <code>S(△OAD) = S(△OBC) = x</code> (<code>cm<sup>2</sup></code>, với <code>x &gt; 0</code>).</p>

      <p><b>Bước 2 (Dùng tỉ số hai đáy <code>OA / OC</code> trên đường chéo <code>AC</code> để lập phương trình tìm <code>x</code>):</b> Bây giờ ta nhìn dọc theo đường thẳng đường chéo <code>AC</code> (gồm hai đoạn nối tiếp <code>OA</code> và <code>OC</code>):</p>
      <ul>
        <li><b>Nhìn nửa phía đỉnh <code>B</code>:</b> hai tam giác <code>△OAB</code> (diện tích <code>4 cm<sup>2</sup></code>) và <code>△OBC</code> (diện tích <code>x cm<sup>2</sup></code>) có chung đường cao hạ vuông góc từ đỉnh <code>B</code> xuống đường thẳng <code>AC</code>, nên tỉ số diện tích bằng tỉ số hai đáy: <span class="m-inline">${frac('S(△OAB)', 'S(△OBC)')} = ${frac('4', 'x')} = ${frac('OA', 'OC')}</span>.</li>
        <li><b>Nhìn nửa phía đỉnh <code>D</code>:</b> hai tam giác <code>△OAD</code> (diện tích <code>x cm<sup>2</sup></code>) và <code>△OCD</code> (diện tích <code>9 cm<sup>2</sup></code>) cũng có chung đường cao hạ vuông góc từ đỉnh <code>D</code> xuống đường thẳng <code>AC</code>, nên tỉ số diện tích của chúng cũng bằng đúng tỉ số hai đáy đó: <span class="m-inline">${frac('S(△OAD)', 'S(△OCD)')} = ${frac('x', '9')} = ${frac('OA', 'OC')}</span>.</li>
      </ul>
      <div class="math-block">${frac('4', 'x')} = ${frac('x', '9')}<br/>⇔ x × x = 4 × 9 = 36</div>
      <p>✅ <b>Chốt Bước 2:</b> Bình phương diện tích của mỗi cánh bên bằng tích diện tích của tam giác đáy trên và tam giác đáy dưới (<code>x × x = 36</code>).</p>

      <p><b>Bước 3 (Tính diện tích <code>x</code> của mỗi cánh bên và cộng tổng cả 4 mảnh thành diện tích hình thang):</b></p>
      <ul>
        <li>Tìm số dương <code>x</code> nhân với chính nó bằng <code>36</code>: vì <code>6 × 6 = 36</code> nên <code>x = 6</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Như vậy hai cánh bên mỗi cánh đều có diện tích là: <code>S(△OAD) = S(△OBC) = 6</code> (<code>cm<sup>2</sup></code>).</li>
        <li>Cộng diện tích của cả 4 tam giác con ghép khít thành hình thang <code>ABCD</code>: <code>S(ABCD) = 4 + 6 + 6 + 9 = 10 + 15 = 25</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tổng diện tích của hình thang <code>ABCD</code> bằng <code>25 cm<sup>2</sup></code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra lại mọi tỉ số trên kết quả 4 mảnh <code>(Trên = 4, Trái = 6, Phải = 6, Dưới = 9)</code>: trên đường chéo <code>AC</code> có <code>4 ÷ 6 = 2/3</code> và <code>6 ÷ 9 = 2/3</code> (khớp tỉ số <code>OA/OC = 2/3</code> ✓); trên đường chéo <code>BD</code> có <code>4 ÷ 6 = 2/3</code> và <code>6 ÷ 9 = 2/3</code> (khớp tỉ số <code>OB/OD = 2/3</code> ✓); đồng thời <code>S(△DAB) = 4 + 6 = 10 cm<sup>2</sup></code> bằng <code>S(△CAB) = 4 + 6 = 10 cm<sup>2</sup></code> ✓. Vậy diện tích hình thang <code>ABCD</code> bằng <b>25</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tư duy Tỉ số đoạn thẳng và Chiều cao phân chia mà không cần nhân chéo ẩn <code>x</code>):</b> Ta có thể tìm tỉ số hai đáy song song <code>AB / CD</code> của hình thang trực tiếp từ diện tích hai tam giác trên – dưới <code>4 cm<sup>2</sup></code> và <code>9 cm<sup>2</sup></code> (vốn là hai số chính phương <code>2 × 2</code> và <code>3 × 3</code>!):</p>
      <ul>
        <li>Đặt tỉ số trên đường chéo <span class="m-inline">${frac('OA', 'OC')} = k</span>. Theo tỉ số chung đường cao từ <code>B</code> xuống <code>AC</code> thì <span class="m-inline">S(△OAB) = k × S(△OBC)</span>; còn chung đường cao từ <code>D</code> xuống <code>AC</code> thì <span class="m-inline">S(△OAD) = k × S(△OCD)</span>.</li>
        <li>Vì <code>AB ∥ CD</code> nên hai cánh bên bằng nhau <code>S(△OBC) = S(△OAD)</code>, thế vào nhau ta có ngay <span class="m-inline">S(△OAB) = k × k × S(△OCD)</span>, tức <span class="m-inline">k × k = ${frac('4', '9')} = ${frac('2', '3')} × ${frac('2', '3')}</span> ⇒ tỉ số chia đường chéo là <span class="m-inline">k = ${frac('OA', 'OC')} = ${frac('2', '3')}</span>!</li>
      </ul>
      <p><b>Bước 2 (Suy ra diện tích cả hình thang qua tỉ số đoạn thẳng <code>AC</code> chỉ bằng phép chia phần Lớp 6):</b></p>
      <ul>
        <li>Trên đường chéo <code>AC</code>, đoạn <code>OA</code> chiếm <code>2</code> phần và đoạn <code>OC</code> chiếm <code>3</code> phần ⇒ cả đường chéo <code>AC = OA + OC</code> chiếm <code>2 + 3 = 5</code> phần!</li>
        <li>Nhìn tam giác <code>△CAB</code> (chung đỉnh <code>B</code> với <code>△OAB</code> rộng <code>4 cm<sup>2</sup></code> ứng với đáy <code>2</code> phần): đáy <code>AC</code> dài <code>5</code> phần nên <span class="m-inline">S(△CAB) = ${frac('5', '2')} × 4 = 10</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Nhìn tam giác <code>△ACD</code> (chung đỉnh <code>D</code> với <code>△OCD</code> rộng <code>9 cm<sup>2</sup></code> ứng với đáy <code>3</code> phần): đáy <code>AC</code> dài <code>5</code> phần nên <span class="m-inline">S(△ACD) = ${frac('5', '3')} × 9 = 15</span> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <div class="math-block">S(ABCD) = S(△CAB) + S(△ACD) = 10 + 15 = 25 (cm<sup>2</sup>)<br/>(Cũng khớp hằng đẳng thức đẹp: (2 + 3)<sup>2</sup> = 5<sup>2</sup> = 25 cm<sup>2</sup>!)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đường chéo <code>AC</code> cắt hình thang <code>ABCD</code> thành đúng hai tam giác lớn không chồng lấn là <code>△CAB</code> (<code>10 cm<sup>2</sup></code>) và <code>△ACD</code> (<code>15 cm<sup>2</sup></code>), cộng lại ra <b>25</b> cm<sup>2</sup> trùng khớp 100% với Cách 1!</p>
    `
  });

  upgradeDetailedV26('114-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>8 m<sup>2</sup></b>. Hai tam giác chung đỉnh <code>B</code> trên đường chéo <code>AC</code> cho tỉ số đáy <code>OA/OC = S(△OAB)/S(△OBC) = 6/15 = 2/5</code>; hai tam giác chung đỉnh <code>D</code> ở phía đối diện cũng có <code>S(△OAD)/S(△OCD) = OA/OC = 2/5</code>, suy ra <code>S(△OAD) = (2/5) × 20 = 8 m<sup>2</sup></code>.`,
    answerCalcHtml: `Áp dụng tỉ số diện tích dọc theo đường chéo <code>AC</code>: ${frac('S(△OAD)', '20')} = ${frac('OA', 'OC')} = ${frac('6', '15')} = ${frac('2', '5')}. Nhân với <code>20</code> được <code>S(△OAD) =</code> <b>8 m<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng quy tắc tích chéo hai cặp tam giác đối đỉnh trong tứ giác lồi: <code>S(△OAB) × S(△OCD) = 6 × 20 = 120</code>, và <code>S(△OBC) × S(△OAD) = 15 × 8 = 120</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Cảnh báo điểm khác biệt với hình thang và tìm tỉ số <code>OA / OC</code> nhờ hai tam giác chung đỉnh <code>B</code>):</b> Đề bài nhấn mạnh mảnh vườn tứ giác lồi <code>ABCD</code> <b>không có cặp cạnh nào song song</b> — vì vậy học sinh tuyệt đối không được cho hai cánh bên bằng nhau (<code>S(△OAD) ≠ 15 m<sup>2</sup></code>)! Thay vào đó, công cụ vạn năng luôn đúng cho <i>mọi tứ giác lồi bất kỳ</i> là <b>tỉ số diện tích hai tam giác có chung chiều cao</b> dọc theo đường chéo <code>AC</code>:</p>
      <ul>
        <li>Xét hai luống hoa hình tam giác nằm cùng phía đỉnh <code>B</code> là <code>△OAB</code> (diện tích <code>6 m<sup>2</sup></code>) và <code>△OBC</code> (diện tích <code>15 m<sup>2</sup></code>).</li>
        <li>Hai tam giác này có hai cạnh đáy <code>OA</code> và <code>OC</code> cùng nằm thẳng hàng trên lối đi đường chéo <code>AC</code>, và có chung đỉnh <code>B</code> nên có <b>chung đường cao</b> hạ vuông góc từ <code>B</code> xuống đường thẳng <code>AC</code>!</li>
        <li>Vì chung chiều cao, tỉ số độ dài hai đoạn đáy bằng đúng tỉ số diện tích của hai tam giác (rút gọn phân số bằng cách chia cả tử và mẫu cho ước chung lớn nhất là <code>3</code>):
          <span class="m-inline">${frac('OA', 'OC')} = ${frac('S(△OAB)', 'S(△OBC)')} = ${frac('6', '15')} = ${frac('6 ÷ 3', '15 ÷ 3')} = ${frac('2', '5')}</span>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Giao điểm <code>O</code> chia đường chéo <code>AC</code> theo tỉ số độ dài chính xác là <code>OA : OC = 2 : 5</code>.</p>

      <p><b>Bước 2 (Chuyển tỉ số đáy <code>OA / OC = 2 / 5</code> sang hai tam giác chung đỉnh <code>D</code> ở phía đối diện):</b> Vẫn giữ nguyên hai đoạn đáy <code>OA</code> và <code>OC</code> trên đường chéo <code>AC</code>, nhưng bây giờ ta nhìn sang hai luống hoa nằm ở phía đỉnh <code>D</code> là luống cần tìm <code>△OAD</code> và luống đã biết <code>△OCD</code> (diện tích <code>20 m<sup>2</sup></code>):</p>
      <ul>
        <li>Hai tam giác <code>△OAD</code> và <code>△OCD</code> cũng có hai cạnh đáy là <code>OA</code> và <code>OC</code> nằm trên đường thẳng <code>AC</code>.</li>
        <li>Cả hai cùng có chung đỉnh <code>D</code>, nên chúng có <b>chung đường cao</b> hạ vuông góc từ đỉnh <code>D</code> xuống đường thẳng <code>AC</code>!</li>
        <li>Do đó tỉ số diện tích của cặp tam giác phía đỉnh <code>D</code> bắt buộc bằng đúng tỉ số hai đáy <code>OA / OC</code> vừa tìm ở Bước 1:</li>
      </ul>
      <div class="math-block">${frac('S(△OAD)', 'S(△OCD)')} = ${frac('OA', 'OC')} = ${frac('2', '5')}<br/>⇔ ${frac('S(△OAD)', '20')} = ${frac('2', '5')}</div>
      <p>✅ <b>Chốt Bước 2:</b> Diện tích luống hoa thứ tư <code>S(△OAD)</code> bằng đúng <span class="m-inline">${frac('2', '5')}</span> diện tích luống thứ ba <code>S(△OCD)</code>.</p>

      <p><b>Bước 3 (Thực hiện tuần tự từng phép tính số học tìm diện tích <code>S(△OAD)</code>):</b></p>
      <ul>
        <li>Từ đẳng thức <span class="m-inline">${frac('S(△OAD)', '20')} = ${frac('2', '5')}</span>, nhân cả hai vế với <code>20</code> ta được: <span class="m-inline">S(△OAD) = ${frac('2', '5')} × 20</span>.</li>
        <li>Thực hiện phép chia trước cho gọn số: lấy <code>20 ÷ 5 = 4</code>, rồi nhân với tử số <code>2</code> được <code>S(△OAD) = 2 × 4 = 8</code> (<code>m<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Diện tích luống hoa thứ tư <code>S(△OAD)</code> bằng <code>8 m<sup>2</sup></code> (tổng diện tích cả mảnh vườn tứ giác là <code>6 + 15 + 20 + 8 = 49 m<sup>2</sup></code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo độc lập dọc theo đường chéo còn lại là đường chéo <code>BD</code> với <code>S(△OAD) = 8 m<sup>2</sup></code>: ở nửa phía đỉnh <code>A</code>, tỉ số <span class="m-inline">${frac('OB', 'OD')} = ${frac('S(△OAB)', 'S(△OAD)')} = ${frac('6', '8')} = ${frac('3', '4')}</span>; ở nửa phía đỉnh <code>C</code>, tỉ số <span class="m-inline">${frac('OB', 'OD')} = ${frac('S(△OBC)', 'S(△OCD)')} = ${frac('15', '20')} = ${frac('3', '4')}</span> (hai bên cho cùng tỉ số <code>3/4</code> khớp tuyệt đối 100%!). Vậy diện tích luống hoa thứ tư <code>S(△OAD)</code> là <b>8</b> m<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải độc lập dọc theo đường chéo thứ hai <code>BD</code> và chứng minh Quy tắc Tích Chéo của tứ giác lồi):</b> Ở Cách 1 ta đã đi theo cầu nối đường chéo <code>AC</code>; bây giờ ta đi theo cầu nối vuông góc lại là <b>đường chéo <code>BD</code></b> (gồm hai đoạn đáy nối tiếp <code>OB</code> và <code>OD</code>) để kiểm chứng độc lập:</p>
      <ul>
        <li><b>Xét hai tam giác chung đỉnh <code>C</code></b> là <code>△OBC</code> (<code>15 m<sup>2</sup></code>) và <code>△OCD</code> (<code>20 m<sup>2</sup></code>): chúng có chung đường cao hạ từ <code>C</code> xuống đường thẳng <code>BD</code>, nên tỉ số hai đáy trên <code>BD</code> là <span class="m-inline">${frac('OB', 'OD')} = ${frac('15', '20')} = ${frac('3', '4')}</span> (chia cả tử và mẫu cho <code>5</code>).</li>
        <li><b>Xét hai tam giác chung đỉnh <code>A</code></b> là <code>△OAB</code> (<code>6 m<sup>2</sup></code>) và <code>△OAD</code>: chúng có chung đường cao hạ từ <code>A</code> xuống đường thẳng <code>BD</code>, nên tỉ số diện tích của chúng cũng bằng <span class="m-inline">${frac('OB', 'OD')} = ${frac('3', '4')}</span>!</li>
      </ul>
      <p><b>Bước 2 (Thiết lập Định lý Tích Chéo Diện Tích cho 4 mảnh của mọi tứ giác lồi và tính kết quả):</b> Từ đẳng thức tỉ số <span class="m-inline">${frac('S(△OAB)', 'S(△OAD)')} = ${frac('S(△OBC)', 'S(△OCD)')}</span>, nhân chéo hai vế ta thu được định lý cực kỳ nổi tiếng trong các kỳ thi APMOPS và JJMO — <i>tích diện tích hai tam giác đối đỉnh qua giao điểm hai đường chéo luôn bằng nhau</i>:</p>
      <div class="math-block">S(△OBC) × S(△OAD) = S(△OAB) × S(△OCD)<br/>⇔ 15 × S(△OAD) = 6 × 20 = 120 &nbsp;⇒&nbsp; S(△OAD) = 120 ÷ 15 = 8 (m<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy ngay Định lý Cánh Bướm ở Đề 2 chẳng qua là trường hợp riêng của Định lý Tích Chéo này khi hai cánh bên bằng nhau (<code>x × x = 4 × 9 = 36</code>)! Với tứ giác bất kỳ ở đây, phép chia <code>120 ÷ 15</code> cho ngay đáp số <b>8</b> m<sup>2</sup> khớp 100% với Cách 1.</p>
    `
  });

  upgradeDetailedV26('114-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>10 cm<sup>2</sup></b>. Quanh giao điểm <code>Q</code> của <code>AD</code> và <code>BE</code>, ba mảnh tỉ lệ <code>1 : 2 : 4</code> chia <code>70 cm<sup>2</sup></code> thành <code>7</code> phần nên mỗi mảnh viền <code>△ABQ, △BCR, △CAP</code> rộng <code>20 cm<sup>2</sup></code>; trừ 3 mảnh viền còn tam giác lõi <code>70 − 60 = 10 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Ba mảnh quanh <code>Q</code> tỉ lệ <code>1 : 2 : 4</code> (tổng <code>7</code> phần bằng <code>70 cm<sup>2</sup></code>) nên mảnh viền <code>S(△ABQ) = 20 cm<sup>2</sup></code>. Đối xứng 3 cạnh cho <code>S(△PQR) = 70 − 3 × 20 =</code> <b>10 cm<sup>2</sup></b>.`,
    answerVerifyHtml: `Kiểm chứng vị trí trên <code>AD</code>: tính được <code>AQ = (3/7)AD</code> và <code>AP = (6/7)AD</code> nên thứ tự đúng là <code>A–Q–P–D</code>, ba tam giác viền <code>20 cm<sup>2</sup></code> hoàn toàn rời nhau và ghép với lõi <code>10 cm<sup>2</sup></code> đủ <code>70 cm<sup>2</sup></code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Dùng quy tắc hiệu hai tam giác cùng tỉ số đáy để tìm diện tích mảnh viền <code>△ABQ</code>):</b> Đây là Định lý <code>1/7</code> diện tích lừng danh của nhà vật lý đoạt giải Nobel Richard Feynman (và nhà toán học Routh), nhưng giải được trọn vẹn chỉ bằng tỉ số diện tích Lớp 6! Gọi <code>Q</code> là giao điểm của hai đoạn thẳng <code>AD</code> và <code>BE</code>. Nối thêm <code>QC</code>, điểm <code>Q</code> nằm trong tam giác chia <code>△ABC</code> (<code>70 cm<sup>2</sup></code>) thành 3 mảnh ghép khít nhau là <code>△ACQ</code>, <code>△ABQ</code> và <code>△BCQ</code>:</p>
      <ul>
        <li><b>Dọc theo đường nối <code>A–Q–D</code> (cắt đáy <code>BC</code> tại <code>D</code> với <code>BD = 2 × DC</code>):</b> vì đáy <code>BD</code> gấp đôi đáy <code>DC</code> nên tam giác lớn <code>S(△ABD) = 2 × S(△ACD)</code>, và tam giác con bên dưới cũng có <code>S(△QBD) = 2 × S(△QCD)</code>. Lấy phần lớn trừ đi phần con tương ứng ở từng bên: <code>S(△ABD) − S(△QBD) = 2 × [S(△ACD) − S(△QCD)]</code>, tức là <b><code>S(△ABQ) = 2 × S(△ACQ)</code></b>!</li>
        <li><b>Dọc theo đường nối <code>B–Q–E</code> (cắt đáy <code>CA</code> tại <code>E</code> với <code>CE = 2 × EA</code>):</b> hoàn toàn tương tự, vì <code>CE = 2 × EA</code> nên <code>S(△CBE) = 2 × S(△ABE)</code> và <code>S(△QCE) = 2 × S(△QAE)</code>; trừ tương ứng hai vế ta thu được <b><code>S(△BCQ) = 2 × S(△ABQ)</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ba mảnh quanh điểm <code>Q</code> lập thành dãy tỉ số gấp đôi liên tiếp: nếu <code>S(△ACQ)</code> là <code>1</code> phần thì <code>S(△ABQ)</code> là <code>2</code> phần và <code>S(△BCQ)</code> là <code>2 × 2 = 4</code> phần!</p>

      <p><b>Bước 2 (Giải bài toán Tổng – Tỉ trên <code>1 + 2 + 4 = 7</code> phần và áp dụng đối xứng vòng quanh):</b></p>
      <ul>
        <li>Tổng số phần bằng nhau của 3 mảnh ghép thành <code>△ABC</code> là: <code>1 + 2 + 4 = 7</code> (phần), ứng với <code>70 cm<sup>2</sup></code>.</li>
        <li>Giá trị của <code>1</code> phần là <code>70 ÷ 7 = 10 cm<sup>2</sup></code> (tức <code>S(△ACQ) = 10 cm<sup>2</sup></code>), suy ra mảnh viền bám cạnh <code>AB</code> có diện tích là: <b><code>S(△ABQ) = 2 × 10 = 20 cm<sup>2</sup></code></b> (và <code>S(△BCQ) = 4 × 10 = 40 cm<sup>2</sup></code>).</li>
        <li>Gọi <code>R</code> là giao điểm của <code>BE</code> với <code>CF</code>, và <code>P</code> là giao điểm của <code>CF</code> với <code>AD</code>. Vì giả thiết <code>BD = 2·DC</code>, <code>CE = 2·EA</code>, <code>AF = 2·FB</code> hoàn toàn đối xứng vòng quanh khi xoay nhãn <code>A → B → C</code> (kéo theo <code>Q → R → P</code>), nên hai mảnh viền bám cạnh <code>BC</code> và <code>CA</code> cũng có diện tích y hệt <code>△ABQ</code>:</li>
      </ul>
      <div class="math-block">S(△ABQ) = S(△BCR) = S(△CAP) = 20 (cm<sup>2</sup>)</div>
      <p>✅ <b>Chốt Bước 2:</b> Cả ba tam giác viền nằm áp sát ba cạnh ngoài của <code>△ABC</code> đều có diện tích bằng <code>20 cm<sup>2</sup></code>.</p>

      <p><b>Bước 3 (Chứng minh 3 tam giác viền không đè lên nhau và trừ ra diện tích tam giác lõi <code>△PQR</code>):</b> Một bước kiểm tra rất chặt chẽ của học sinh chuyên Toán là xác nhận trên đoạn <code>AD</code>, điểm <code>Q</code> nằm gần <code>A</code> hơn điểm <code>P</code> (để 3 mảnh viền <code>△ABQ, △BCR, △CAP</code> không chồng lấn nhau):</p>
      <ul>
        <li>Trong <code>△BCQ</code> (<code>40 cm<sup>2</sup></code>), vì <span class="m-inline">BD = ${frac('2', '3')} × BC</span> nên <span class="m-inline">S(△BDQ) = ${frac('2', '3')} × 40 = ${frac('80', '3')} cm<sup>2</sup></span>. So với <code>S(△ABQ) = 20 cm<sup>2</sup></code> (chung đỉnh <code>B</code> trên đáy <code>AD</code>), tỉ số <span class="m-inline">${frac('AQ', 'QD')} = ${frac('20', '80 ÷ 3')} = ${frac('60', '80')} = ${frac('3', '4')}</span>, nên <span class="m-inline">AQ = ${frac('3', '7')} × AD</span> (tương tự theo vòng xoay trên <code>CF</code> và <code>AD</code> thì <span class="m-inline">PD = ${frac('1', '7')} × AD</span> hay <span class="m-inline">AP = ${frac('6', '7')} × AD</span>).</li>
        <li>Vì <span class="m-inline">${frac('3', '7')} &lt; ${frac('6', '7')}</span> nên thứ tự thẳng hàng là <code>A – Q – P – D</code> (đoạn giữa <code>QP</code> dài <span class="m-inline">${frac('3', '7')} AD</span> chính là cạnh của <code>△PQR</code>!). Ba mảnh viền <code>△ABQ, △BCR, △CAP</code> hoàn toàn rời nhau và bao kín xung quanh tam giác lõi <code>△PQR</code>!</li>
        <li>Trừ diện tích 3 mảnh viền khỏi <code>△ABC</code>: <code>S(△PQR) = 70 − (20 + 20 + 20) = 70 − 60 = 10</code> (<code>cm<sup>2</sup></code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Tam giác trung tâm <code>△PQR</code> có diện tích chính xác bằng <code>10 cm<sup>2</sup></code> (bằng đúng <span class="m-inline">${frac('1', '7')}</span> diện tích <code>△ABC</code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Cộng kiểm tra toàn bộ 7 mảnh nhỏ tạo bởi 3 đường nối <code>AD, BE, CF</code>: gồm 1 tam giác lõi <code>10 cm<sup>2</sup></code>, 3 mảnh góc nhỏ mỗi mảnh <span class="m-inline">${frac('10', '3')} cm<sup>2</sup></span> (tổng 3 góc là <code>10 cm<sup>2</sup></code>), và 3 mảnh tứ giác cạnh mỗi mảnh <span class="m-inline">20 − ${frac('10', '3')} = ${frac('50', '3')} cm<sup>2</sup></span> (tổng 3 tứ giác là <code>50 cm<sup>2</sup></code>); cộng cả 7 mảnh <code>10 + 10 + 50 = 70 cm<sup>2</sup></code> khớp 100%! Vậy diện tích <code>△PQR</code> bằng <b>10</b> cm<sup>2</sup>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Phương pháp Cắt 3 Dải Tam Giác <code>1/3</code> Diện Tích kết hợp Bao Hàm – Loại Trừ Hình Học):</b> Hãy nhìn ba tam giác dải hẹp nằm ép dọc theo ba cạnh của <code>△ABC</code> là <code>△ADC</code>, <code>△BEA</code> và <code>△CFB</code>:</p>
      <ul>
        <li>Vì <code>BD = 2 × DC</code> nên đoạn <code>DC</code> chiếm <span class="m-inline">${frac('1', '3')}</span> cạnh đáy <code>BC</code> ⇒ diện tích dải thứ nhất là <span class="m-inline">S(△ADC) = ${frac('1', '3')} × 70 = ${frac('70', '3')}</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Hoàn toàn tương tự, do <code>EA</code> chiếm <span class="m-inline">${frac('1', '3')}</span> cạnh <code>CA</code> và <code>FB</code> chiếm <span class="m-inline">${frac('1', '3')}</span> cạnh <code>AB</code>, hai dải <code>△BEA</code> và <code>△CFB</code> mỗi dải cũng có diện tích là <span class="m-inline">${frac('70', '3')}</span> (<code>cm<sup>2</sup></code>).</li>
        <li>Cộng tổng diện tích của cả 3 tấm bìa dải hẹp này lại: <span class="m-inline">3 × ${frac('70', '3')} = 70 cm<sup>2</sup></span> — bằng <b>đúng diện tích của cả tam giác lớn <code>△ABC</code></b>!</li>
      </ul>
      <p><b>Bước 2 (So sánh phần bị bỏ trống ở tâm với 3 mảnh góc bị đè đôi lên nhau):</b> Khi đặt 3 tấm bìa dải hẹp (có tổng diện tích bằng khít <code>△ABC</code>) phủ lên khung <code>△ABC</code>, ta thấy tam giác lõi <code>△PQR</code> ở chính giữa hoàn toàn <b>không được tấm nào che phủ</b>, đổi lại có đúng 3 tam giác nhỏ ở 3 góc đỉnh <code>A, B, C</code> bị hai dải đè chồng đôi lên nhau (đó là <code>△AEQ</code> ở đỉnh <code>A</code>, <code>△BFR</code> ở đỉnh <code>B</code>, và <code>△CDP</code> ở đỉnh <code>C</code>). Theo nguyên lý bảo toàn diện tích (giống Đề 2 Chuyên đề 06!), phần lõi để trống phải có diện tích <b>bằng đúng tổng diện tích 3 mảnh góc bị đè đôi</b>:</p>
      <div class="math-block">Trong △ACQ (rộng 10 cm<sup>2</sup>), vì AE = ${frac('1', '3')} × AC nên mảnh góc S(△AEQ) = ${frac('1', '3')} × 10 = ${frac('10', '3')} (cm<sup>2</sup>)<br/>⇒ S(△PQR) = S(△AEQ) + S(△BFR) + S(△CDP) = 3 × ${frac('10', '3')} = 10 (cm<sup>2</sup>)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ba mảnh góc nhỏ ở 3 đỉnh mỗi mảnh rộng <span class="m-inline">${frac('10', '3')} cm<sup>2</sup></span> cộng lại đúng bằng <code>10 cm<sup>2</sup></code> của chiếc lỗ tam giác <code>△PQR</code> ở chính giữa! Hai góc nhìn bổ trợ hoàn hảo cho nhau và cùng khẳng định đáp số <b>10</b> cm<sup>2</sup>.</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 15 (ID 115): TỈ LỆ NGHỊCH, ĐÀN BÒ NEWTON & CÔNG VIỆC CHUNG (115-1 .. 115-4)
     ========================================================================= */

  upgradeDetailedV26('115-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>120 km</b>. Chạy <code>40 km/h</code> đến muộn <code>30</code> phút còn chạy <code>60 km/h</code> đến sớm <code>30</code> phút nên chênh lệch thời gian là <code>1 giờ</code>; tỉ số vận tốc <code>40/60 = 2/3</code> cho tỉ số thời gian <code>3/2</code>, suy ra chạy chậm mất <code>3 giờ</code> và <code>AB = 40 × 3 = 120 km</code>.`,
    answerCalcHtml: `Hiệu thời gian hai phương án là <code>30 + 30 = 60 phút = 1 giờ</code>. Từ tỉ số <code>t<sub>1</sub>/t<sub>2</sub> = 3/2</code> và hiệu <code>1 giờ</code>, suy ra <code>t<sub>1</sub> = 3 giờ</code> và <code>AB = 40 × 3 =</code> <b>120 km</b>.`,
    answerVerifyHtml: `Thử lại với <code>AB = 120 km</code>: chạy <code>40 km/h</code> hết <code>3 giờ</code>, chạy <code>60 km/h</code> hết <code>2 giờ</code>; giờ hẹn nằm giữa là <code>2.5 giờ</code> (đúng muộn <code>30</code> phút và sớm <code>30</code> phút), khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn hai mốc đến sớm – đến muộn trên trục thời gian để tìm đúng hiệu thời gian):</b> Một lỗi sai rất hay gặp ở Lớp 6 là lấy <code>30 − 30 = 0</code> phút! Hãy vẽ trục thời gian có vạch chuẩn ở giữa là <b>Giờ hẹn cố định</b>:</p>
      <ul>
        <li><b>Phương án 1 (chạy chậm <code>40 km/h</code>):</b> xe tới điểm thi <code>B</code> <b>muộn <code>30</code> phút</b>, tức vạch đích nằm ở <i>bên phải (phía sau)</i> Giờ hẹn <code>30</code> phút.</li>
        <li><b>Phương án 2 (chạy nhanh <code>60 km/h</code>):</b> xe tới điểm thi <code>B</code> <b>sớm <code>30</code> phút</b>, tức vạch đích nằm ở <i>bên trái (phía trước)</i> Giờ hẹn <code>30</code> phút.</li>
        <li>Khoảng cách giữa một điểm trước Giờ hẹn <code>30</code> phút và một điểm sau Giờ hẹn <code>30</code> phút bằng tổng hai đoạn: <code>30 + 30 = 60</code> phút. Đổi sang đơn vị giờ (để khớp với đơn vị <code>km/h</code> của vận tốc): <code>60 phút = 1 giờ</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thời gian đi hết quãng đường <code>AB</code> ở Phương án 1 nhiều hơn ở Phương án 2 đúng <code>1</code> giờ.</p>

      <p><b>Bước 2 (Áp dụng tính chất Tỉ lệ nghịch giữa Vận tốc và Thời gian trên cùng quãng đường <code>AB</code>):</b> Gọi <span class="m-inline">t<sub>1</sub></span> (giờ) là thời gian xe chạy với vận tốc <span class="m-inline">v<sub>1</sub> = 40 km/h</span>, và gọi <span class="m-inline">t<sub>2</sub></span> (giờ) là thời gian xe chạy với vận tốc <span class="m-inline">v<sub>2</sub> = 60 km/h</span>:</p>
      <ul>
        <li>Vì cả hai phương án cùng đi trên đúng một quãng đường <code>AB</code> nên tích <i>Vận tốc × Thời gian</i> là không đổi: <span class="m-inline">40 × t<sub>1</sub> = 60 × t<sub>2</sub> = AB</span>.</li>
        <li>Trên cùng một quãng đường, vận tốc và thời gian là hai đại lượng <b>tỉ lệ nghịch</b> (vận tốc bằng <span class="m-inline">${frac('2', '3')}</span> thì thời gian phải gấp <span class="m-inline">${frac('3', '2')}</span>!):</li>
      </ul>
      <div class="math-block">${frac('v<sub>1</sub>', 'v<sub>2</sub>')} = ${frac('40', '60')} = ${frac('2', '3')} &nbsp;⇒&nbsp; ${frac('t<sub>1</sub>', 't<sub>2</sub>')} = ${frac('3', '2')} &nbsp;(với hiệu t<sub>1</sub> − t<sub>2</sub> = 1 giờ)</div>
      <p>✅ <b>Chốt Bước 2:</b> Bài toán chuyển động đã được đưa về bài toán cơ bản tìm hai số <span class="m-inline">t<sub>1</sub>, t<sub>2</sub></span> biết Hiệu (<code>1</code> giờ) và Tỉ số (<code>3 : 2</code>).</p>

      <p><b>Bước 3 (Giải bài toán Hiệu – Tỉ bằng sơ đồ đoạn thẳng và tính độ dài quãng đường <code>AB</code>):</b></p>
      <ul>
        <li>Biểu diễn thời gian <span class="m-inline">t<sub>1</sub></span> bằng <code>3</code> phần bằng nhau và thời gian <span class="m-inline">t<sub>2</sub></span> bằng <code>2</code> phần bằng nhau.</li>
        <li>Hiệu số phần bằng nhau là: <code>3 − 2 = 1</code> (phần), ứng với hiệu thời gian <code>1</code> giờ.</li>
        <li>Giá trị của <code>1</code> phần là <code>1 ÷ 1 = 1</code> (giờ) ⇒ Thời gian chạy ở Phương án 1 là <span class="m-inline">t<sub>1</sub> = 1 × 3 = 3</span> (giờ), và thời gian chạy ở Phương án 2 là <span class="m-inline">t<sub>2</sub> = 1 × 2 = 2</span> (giờ).</li>
        <li>Tính độ dài quãng đường <code>AB</code> theo Phương án 1: <code>AB = 40 × 3 = 120</code> (km) (kiểm tra theo Phương án 2 cũng cho <code>60 × 2 = 120 km</code>!).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Độ dài quãng đường từ trường <code>A</code> tới địa điểm thi <code>B</code> là <code>120 km</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với quãng đường <code>AB = 120 km</code>, từ <span class="m-inline">t<sub>1</sub> = 3</span> giờ (muộn 30 phút) suy ra thời gian chuẩn từ lúc xuất phát tới Giờ hẹn là <code>2 giờ 30 phút</code> (nếu bác tài muốn tới đúng khít giờ hẹn thì cần chạy với vận tốc <code>120 ÷ 2.5 = 48 km/h</code>). Khi chạy <code>40 km/h</code> mất <code>120 ÷ 40 = 3 giờ</code> (muộn <code>30</code> phút ✓); khi chạy <code>60 km/h</code> mất <code>120 ÷ 60 = 2 giờ</code> (sớm <code>30</code> phút ✓). Vậy quãng đường <code>AB</code> dài <b>120</b> km.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Phương pháp "Rút về đơn vị <code>1 km</code>" — Tính lượng thời gian tiết kiệm được trên mỗi ki-lô-mét):</b> Thay vì xét ngay cả quãng đường dài chưa biết, học sinh Tiểu học và Lớp 6 có thể so sánh thời gian hai phương án đi hết <b>đúng <code>1 km</code> đường</b>:</p>
      <ul>
        <li>Khi xe chạy với vận tốc <code>40 km/h</code>, thời gian để đi hết <code>1 km</code> là <span class="m-inline">1 ÷ 40 = ${frac('1', '40')}</span> (giờ).</li>
        <li>Khi xe chạy với vận tốc <code>60 km/h</code>, thời gian để đi hết <code>1 km</code> chỉ còn <span class="m-inline">1 ÷ 60 = ${frac('1', '60')}</span> (giờ).</li>
      </ul>
      <p>Quy đồng hai phân số với mẫu số chung nhỏ nhất <code>BCNN(40, 60) = 120</code>, trên mỗi <code>1 km</code> đường phương án chạy nhanh tiết kiệm được:</p>
      <div class="math-block">Thời gian tiết kiệm trên 1 km = ${frac('1', '40')} − ${frac('1', '60')} = ${frac('3', '120')} − ${frac('2', '120')} = ${frac('1', '120')} (giờ)</div>
      <p><b>Bước 2 (Chia tổng thời gian tiết kiệm trên cả hành trình cho mức tiết kiệm của <code>1 km</code>):</b></p>
      <ul>
        <li>So với xe đến muộn <code>30</code> phút, xe đến sớm <code>30</code> phút đã tiết kiệm được trên toàn tuyến đường một khoảng thời gian là: <code>30 + 30 = 60 phút = 1 giờ</code>.</li>
        <li>Cứ đi <code>1 km</code> thì tiết kiệm được <span class="m-inline">${frac('1', '120')}</span> giờ; vậy muốn tích góp đủ <code>1</code> giờ tiết kiệm thì tổng số ki-lô-mét của quãng đường <code>AB</code> phải bằng: <span class="m-inline">1 ÷ ${frac('1', '120')} = 1 × 120 = 120</span> (km)!</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp rút về <code>1 km</code> chính là gốc rễ sinh ra công thức tổng quát <span class="m-inline">S = Δt ÷ (${frac('1', 'v<sub>1</sub>')} − ${frac('1', 'v<sub>2</sub>')})</span> trong các đề thi Hà Nội – Amsterdam, kiểm chứng chéo trùng khớp 100% đáp số <b>120</b> km!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Kỹ thuật "Chụp ảnh hai xe tại đúng mốc Giờ hẹn" không cần phân số!):</b> Hãy tưởng tượng bác tài phân thân lái <b>hai chiếc xe buýt xuất phát cùng một lúc từ trường <code>A</code></b>: Xe Chậm chạy đều <code>40 km/h</code> và Xe Nhanh chạy đều <code>60 km/h</code> (không dừng lại khi tới <code>B</code> mà cứ chạy thẳng tiếp). Đúng khoảnh khắc đồng hồ điểm <b>Giờ hẹn</b> (sau <code>t</code> giờ kể từ lúc xuất phát), ta bấm máy chụp ảnh vị trí của hai xe:</p>
      <ul>
        <li><b>Vị trí Xe Chậm tại Giờ hẹn:</b> vì nó đến muộn <code>30 phút = 0.5 giờ</code> nên tại Giờ hẹn nó vẫn chưa tới <code>B</code>, còn cách <code>B</code> ở phía trước một đoạn là <code>40 × 0.5 = 20</code> (km).</li>
        <li><b>Vị trí Xe Nhanh tại Giờ hẹn:</b> vì nó đã qua <code>B</code> sớm từ <code>0.5 giờ</code> trước và tiếp tục chạy thẳng, nên tại Giờ hẹn nó đã vượt qua khỏi <code>B</code> về phía bên kia một đoạn là <code>60 × 0.5 = 30</code> (km)!</li>
      </ul>
      <p><b>Bước 2 (Tính thời gian chuẩn <code>t</code> từ khoảng cách hai xe bỏ xa nhau tại Giờ hẹn):</b> Một xe nằm trước <code>B</code> là <code>20 km</code>, một xe đã vượt qua <code>B</code> là <code>30 km</code>, nghĩa là tính tới đúng Giờ hẹn, Xe Nhanh đã bỏ xa Xe Chậm tổng cộng <code>20 + 30 = 50 km</code>! Mặt khác, mỗi <code>1</code> giờ chạy cùng chiều Xe Nhanh bỏ xa Xe Chậm <code>60 − 40 = 20 km</code>:</p>
      <div class="math-block">Thời gian chuẩn tới Giờ hẹn: t = ${frac('20 + 30', '60 − 40')} = ${frac('50', '20')} = 2.5 (giờ)<br/>⇒ Quãng đường AB = 40 × (2.5 + 0.5) = 40 × 3 = 120 (km)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tính lại theo Xe Nhanh: thời gian tới <code>B</code> của Xe Nhanh là <code>2.5 − 0.5 = 2</code> giờ, cho <code>AB = 60 × 2 =</code> <b>120</b> km — cả ba phương pháp đều quy về cùng một đáp số duy nhất!</p>
    `
  });

  upgradeDetailedV26('115-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>12 ngày</b>. Quy ước <code>1</code> bò ăn <code>1</code> ngày là <code>1</code> suất cỏ: đợt 1 tiêu thụ <code>162</code> suất, đợt 2 tiêu thụ <code>207</code> suất; tốc độ cỏ mọc là <code>(207 − 162) ÷ 3 = 15</code> suất/ngày và cỏ gốc là <code>72</code> suất, nên <code>21</code> bò ăn hết sau <code>72 ÷ (21 − 15) = 12 ngày</code>.`,
    answerCalcHtml: `Tốc độ cỏ mọc là <code>(207 − 162) ÷ (9 − 6) = 15</code> suất/ngày; cỏ gốc là <code>162 − 90 = 72</code> suất. Với <code>21</code> bò, thời gian ăn hết là <code>72 ÷ (21 − 15) =</code> <b>12 ngày</b>.`,
    answerVerifyHtml: `Thử lại trong <code>12 ngày</code>: tổng cỏ gồm <code>72</code> suất gốc cộng <code>12 × 15 = 180</code> suất mới mọc bằng <code>252</code> suất; đàn <code>21</code> con bò ăn trong <code>12</code> ngày hết <code>21 × 12 = 252</code> suất, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chọn đơn vị đo "1 suất cỏ" và tính tổng lượng cỏ tiêu thụ ở hai đợt đầu):</b> Vì sao bài toán của nhà bác học Isaac Newton không giải được bằng phép nhân chia tỉ lệ nghịch thông thường (<code>27 × 6 ≠ 23 × 9</code>)? Bởi vì trong lúc đàn bò đang ăn thì <b>cỏ mới trên đồng vẫn tiếp tục mọc thêm mỗi ngày</b>! Để đo lường chính xác từ gốc, ta chọn lượng cỏ mà <code>1</code> con bò ăn trong <code>1</code> ngày làm đơn vị chuẩn, gọi là <b><code>1 suất cỏ</code></b>:</p>
      <ul>
        <li><b>Ở Đợt 1 (<code>27</code> con bò ăn sạch đồng trong <code>6</code> ngày):</b> tổng lượng cỏ đàn bò đã ăn là <code>27 × 6 = 162</code> (suất cỏ). Lượng <code>162</code> suất này chính bằng <i>(Lượng cỏ có sẵn ban đầu) + (Lượng cỏ mọc thêm trong <code>6</code> ngày)</i>.</li>
        <li><b>Ở Đợt 2 (<code>23</code> con bò ăn sạch đồng trong <code>9</code> ngày):</b> tổng lượng cỏ đàn bò đã ăn là <code>23 × 9 = 207</code> (suất cỏ). Lượng <code>207</code> suất này chính bằng <i>(Lượng cỏ có sẵn ban đầu) + (Lượng cỏ mọc thêm trong <code>9</code> ngày)</i>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Đợt 1 (kéo dài <code>6</code> ngày) tiêu thụ <code>162</code> suất cỏ; Đợt 2 (kéo dài <code>9</code> ngày) tiêu thụ <code>207</code> suất cỏ.</p>

      <p><b>Bước 2 (Trừ hai đợt cho nhau để tìm tốc độ cỏ mọc hàng ngày và lượng cỏ gốc ban đầu):</b> Quan sát hai tổng ở Bước 1: cả hai đều chứa chung <i>Lượng cỏ có sẵn ban đầu</i>! Vì Đợt 2 kéo dài lâu hơn Đợt 1 là <code>9 − 6 = 3</code> ngày nên cánh đồng kịp mọc thêm đúng <code>207 − 162 = 45</code> suất cỏ mới:</p>
      <div class="math-block">Lượng cỏ mới mọc trong 1 ngày = ${frac('207 − 162', '9 − 6')} = ${frac('45', '3')} = 15 (suất cỏ / ngày)<br/>Lượng cỏ có sẵn ban đầu = 162 − (6 × 15) = 162 − 90 = 72 (suất cỏ)</div>
      <p><i>Kiểm tra chéo ngay bằng Đợt 2:</i> lấy <code>207 − (9 × 15) = 207 − 135 = 72</code> suất cỏ ban đầu (hai đợt cho ra cùng con số <code>72</code> suất không sai một li!).</p>
      <p>✅ <b>Chốt Bước 2:</b> Cánh đồng ban đầu có sẵn <code>72</code> suất cỏ gốc và cứ mỗi ngày lại mọc mới thêm <code>15</code> suất cỏ.</p>

      <p><b>Bước 3 (Phân công đàn <code>21</code> con bò thành hai đội chuyên trách để tính số ngày ăn hết đồng):</b> Bây giờ thả <code>21</code> con bò lên cánh đồng đó, ta chia đàn bò thành hai đội với nhiệm vụ cực kỳ trực quan:</p>
      <ul>
        <li><b>Đội 1 — Đội "dọn cỏ mới mọc" (cắt cử đúng <code>15</code> con bò):</b> vì mỗi ngày cánh đồng mọc mới <code>15</code> suất cỏ, <code>15</code> con bò này mỗi ngày ăn hết đúng <code>15</code> suất cỏ mới mọc đó (cỏ mới mọc lên bao nhiêu bị Đội 1 ăn sạch ngay trong ngày bấy nhiêu!).</li>
        <li><b>Đội 2 — Đội "ăn kho cỏ gốc" (gồm số bò còn lại <code>21 − 15 = 6</code> con bò):</b> mỗi ngày <code>6</code> con bò này ăn vơi đi đúng <code>6</code> suất trong kho cỏ gốc <code>72</code> suất có sẵn từ đầu.</li>
        <li>Thời gian để Đội 2 ăn cạn sạch kho cỏ gốc <code>72</code> suất (cũng là lúc cả cánh đồng trơ trụi cỏ!) là: <code>72 ÷ 6 = 12</code> (ngày).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Đàn <code>21</code> con bò sẽ ăn hết sạch cỏ trên cánh đồng sau đúng <code>12</code> ngày.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng cân bằng cung – cầu trong suốt <code>12</code> ngày: tổng nguồn cung cỏ của cánh đồng là <code>72</code> suất cỏ gốc cộng <code>12 × 15 = 180</code> suất cỏ mọc thêm, bằng <code>72 + 180 = 252</code> suất cỏ; tổng sức ăn của <code>21</code> con bò trong <code>12</code> ngày là <code>21 × 12 = 252</code> suất cỏ (hai vế bằng nhau khít <code>252 = 252</code> ✓!). Vậy nếu thả <code>21</code> con bò thì sau <b>12</b> ngày sẽ hết sạch cỏ.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Thiết lập hệ đẳng thức đại số chuẩn mực và ý nghĩa Sinh thái học bền vững):</b> Gọi <span class="m-inline">G<sub>0</sub></span> là khối lượng cỏ sẵn có ban đầu, <code>g</code> là khối lượng cỏ mọc thêm trong <code>1</code> ngày, <code>b</code> là khối lượng cỏ <code>1</code> con bò ăn trong <code>1</code> ngày (<code>b &gt; 0</code>), và gọi <code>t</code> (ngày) là thời gian để <code>21</code> con bò ăn hết đồng cỏ. Theo định luật bảo toàn lượng cỏ ở cả ba trường hợp:</p>
      <ul>
        <li>Trường hợp <code>27</code> bò trong <code>6</code> ngày: <span class="m-inline">G<sub>0</sub> + 6 × g = (27 × 6) × b = 162 × b</span>.</li>
        <li>Trường hợp <code>23</code> bò trong <code>9</code> ngày: <span class="m-inline">G<sub>0</sub> + 9 × g = (23 × 9) × b = 207 × b</span>.</li>
        <li>Trường hợp <code>21</code> bò trong <code>t</code> ngày: <span class="m-inline">G<sub>0</sub> + t × g = 21 × t × b</span>.</li>
      </ul>
      <p><b>Bước 2 (Khử đại lượng <span class="m-inline">G<sub>0</sub></span> và rút gọn thừa số chung <code>b</code> để giải tìm <code>t</code>):</b> Lấy đẳng thức thứ hai trừ đẳng thức thứ nhất được <code>3 × g = (207 − 162) × b = 45 × b</code>, chia hai vế cho <code>3</code> được <code>g = 15 × b</code>. Thay ngược vào đẳng thức đầu được <span class="m-inline">G<sub>0</sub> = 162 × b − 6 × (15 × b) = 72 × b</span>. Thế cả hai vào đẳng thức thứ ba rồi chia hai vế cho <code>b</code>:</p>
      <div class="math-block">72 × b + t × (15 × b) = 21 × t × b<br/>⇔ 72 + 15 × t = 21 × t<br/>⇔ 6 × t = 72 &nbsp;⇒&nbsp; t = 72 ÷ 6 = 12 (ngày)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhìn vào phương trình <code>(N − 15) × t = 72</code> cho <code>N</code> con bò bất kỳ, ta còn khám phá được ngưỡng sinh thái bền vững: nếu bác nông dân chỉ thả tối đa <code>15</code> con bò (<code>N ≤ 15</code>), cỏ mọc kịp sức bò ăn nên đồng cỏ nuôi sống đàn bò mãi mãi không bao giờ cạn; còn với <code>N = 21</code> con bò thì hết sạch sau đúng <b>12</b> ngày!</p>
    `
  });

  upgradeDetailedV26('115-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>102 km</b>. Tới lần gặp 1 hai người đi gộp được <code>1</code> lần <code>AB</code> (An đi <code>40 km</code>); tới lần gặp 2 cả hai đi gộp được <code>3</code> lần <code>AB</code> nên riêng An đi được <code>3 × 40 = 120 km</code>; trừ đoạn An quay lại <code>18 km</code> từ <code>B</code> được <code>AB = 120 − 18 = 102 km</code>.`,
    answerCalcHtml: `Tổng đường hai người đi tới lần gặp 2 gấp <code>3</code> lần tới lần gặp 1, nên An đi được <code>3 × 40 = 120 km</code>. Mà An đi hết <code>AB</code> rồi quay lại <code>18 km</code>, nên <code>AB = 120 − 18 =</code> <b>102 km</b>.`,
    answerVerifyHtml: `Thử lại với <code>AB = 102 km</code>: lần gặp 1 Bình đi <code>62 km</code>; tới lần gặp 2 Bình đi <code>3 × 62 = 186 km</code> (tức qua <code>A</code> rồi quay lại <code>84 km</code>, cách <code>B</code> đúng <code>102 − 84 = 18 km</code>).`,
    solutionHtml: `
      <p><b>Bước 1 (Vẽ sơ đồ vệt đường đi gộp của cả hai người để thấy quy luật vàng "1 lần AB – 3 lần AB"):</b> Bài toán hai xe đi ngược chiều gặp nhau hai lần không hề cho vận tốc của bất kỳ ai mà vẫn tìm được chính xác độ dài <code>AB</code>! Bí quyết nằm ở việc cộng <b>tổng quãng đường mà cả An và Bình đã đi được</b> tính từ lúc xuất phát:</p>
      <ul>
        <li><b>Giai đoạn tính từ lúc xuất phát đến Lần gặp thứ 1:</b> An xuất phát từ đầu <code>A</code>, Bình xuất phát cùng lúc từ đầu <code>B</code> tiến ngược chiều vào gặp nhau tại điểm <code>M</code>. Đoạn An đi (<code>AM</code>) cộng với đoạn Bình đi (<code>BM</code>) ghép nối tiếp vừa khít thành <b><code>1</code> lần quãng đường <code>AB</code></b>! Tại đây đề cho điểm gặp cách <code>A</code> là <code>40 km</code>, nghĩa là khi cả hai gộp lại đi được <code>1</code> lần <code>AB</code> thì <b>riêng mình An đi được <code>40 km</code></b>.</li>
        <li><b>Giai đoạn tính từ lúc xuất phát đến Lần gặp thứ 2:</b> An đi trọn một lượt từ <code>A</code> đến chạm <code>B</code> (góp <code>1</code> lần <code>AB</code>) rồi quay đầu đi về một đoạn <code>BN</code>; cùng thời gian đó Bình đi trọn một lượt từ <code>B</code> đến chạm <code>A</code> (góp thêm <code>1</code> lần <code>AB</code>) rồi quay đầu đi ra gặp An tại <code>N</code> (đoạn <code>AN</code>). Vì <code>BN + AN = AB</code> (góp thêm <code>1</code> lần <code>AB</code> thứ ba!), nên tổng quãng đường cả hai người đã đi tính từ đầu tới Lần gặp 2 bằng chính xác <code>1 + 1 + 1 =</code> <b><code>3</code> lần quãng đường <code>AB</code></b>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Tổng quãng đường hai người đi được tới Lần gặp 2 gấp đúng <code>3</code> lần tổng quãng đường tới Lần gặp 1.</p>

      <p><b>Bước 2 (Suy ra tổng quãng đường riêng mình An đã đạp xe tới Lần gặp thứ 2):</b></p>
      <ul>
        <li>Vì vận tốc của An và Bình không đổi và họ quay đầu không nghỉ, tổng vận tốc hai người là hằng số không đổi. Tổng quãng đường chung gấp <code>3</code> lần đồng nghĩa với việc <b>thời gian</b> từ lúc xuất phát tới Lần gặp 2 gấp đúng <b><code>3</code> lần</b> thời gian tới Lần gặp 1!</li>
        <li>Trong khoảng thời gian gấp <code>3</code> lần đó, riêng mình An (với vận tốc không đổi của An) cũng phải đi được một quãng đường gấp <code>3</code> lần quãng đường <code>40 km</code> mà An đi ở giai đoạn đầu: <span class="m-inline">S<sub>An (tới lần 2)</sub> = 3 × 40 = 120</span> (km).</li>
      </ul>
      <div class="math-block">S<sub>An (tới lần 2)</sub> = 3 × 40 = 120 (km)<br/>Mặt khác: S<sub>An (tới lần 2)</sub> = AB + 18 (km) &nbsp;⇒&nbsp; AB + 18 = 120</div>
      <p>✅ <b>Chốt Bước 2:</b> Tính tới Lần gặp thứ 2, tự đôi chân An đã đạp được đúng <code>120 km</code>.</p>

      <p><b>Bước 3 (Đối chiếu lộ trình thực tế trên mặt đất của An để giải ra độ dài <code>AB</code>):</b></p>
      <ul>
        <li>Nhìn lộ trình thực tế của An từ đầu đến điểm gặp thứ hai <code>N</code> (nằm cách <code>B</code> là <code>18 km</code>): An đi thẳng từ <code>A</code> đến hết đầu <code>B</code> (dài <code>AB</code> km), sau đó quay ngược từ <code>B</code> trở lại điểm <code>N</code> thêm <code>18 km</code> nữa, nên quãng đường của An là <code>AB + 18</code> (km).</li>
        <li>Từ đẳng thức <code>AB + 18 = 120</code>, lấy tổng trừ số hạng đã biết: <code>AB = 120 − 18 = 102</code> (km).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Độ dài quãng đường <code>AB</code> bằng <code>102 km</code> (khái quát thành công thức nổi tiếng <span class="m-inline">AB = 3 × d<sub>1</sub> − d<sub>2</sub></span>!).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra chéo hoàn toàn từ phía bạn Bình với <code>AB = 102 km</code>: ở Lần gặp 1, An đi <code>40 km</code> nên Bình đi <code>102 − 40 = 62 km</code> (tỉ số vận tốc An : Bình là <code>40 : 62 = 20 : 31</code>). Tới Lần gặp 2 (thời gian gấp 3), Bình đi được <code>3 × 62 = 186 km</code>; trừ đi chặng đầu Bình đi từ <code>B</code> hết tới <code>A</code> (<code>102 km</code>), đoạn Bình quay ngược từ <code>A</code> về phía <code>B</code> dài <code>186 − 102 = 84 km</code>, tức điểm gặp <code>N</code> cách đích <code>B</code> đúng <code>102 − 84 = 18 km</code> (khớp 100% giả thiết đề bài!). Kết luận <code>AB</code> dài <b>102</b> km.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tách riêng chặng giữa "từ Lần gặp 1 đến Lần gặp 2" để thấy tỉ lệ <code>1 : 2</code> trực quan):</b> Thay vì tính gộp từ đầu như Cách 1, ta cắt hành trình thành 2 chặng tách biệt: Chặng I (từ lúc xuất phát đến Lần gặp 1 tại <code>M</code>) và Chặng II (từ ngay sau Lần gặp 1 tại <code>M</code> đến Lần gặp 2 tại <code>N</code>):</p>
      <ul>
        <li>Ở Chặng I: hai người từ hai đầu <code>A, B</code> tiến lại gặp nhau tại <code>M</code> nên tổng đường đi chung bằng <b><code>1 × AB</code></b> (riêng An đi <code>AM = 40 km</code>).</li>
        <li>Ở Chặng II: xuất phát cùng từ điểm <code>M</code>, An đi nốt <code>MB</code> tới <code>B</code> và Bình đi nốt <code>MA</code> tới <code>A</code> (cộng hai mẩu này đã là <code>MB + MA = 1 × AB</code>!), rồi từ hai đầu <code>B, A</code> họ lại tiến ngược vào gặp nhau tại <code>N</code> (thêm <code>1 × AB</code> nữa!). Vậy tổng đường đi chung ở riêng Chặng II bằng đúng <b><code>2 × AB</code></b>!</li>
      </ul>
      <p><b>Bước 2 (Suy ra đoạn đường An đi ở Chặng II gấp đôi Chặng I và tìm <code>AB</code>):</b> Vì Chặng II có tổng đường đi chung gấp đôi Chặng I (<code>2 × AB</code> so với <code>1 × AB</code>), thời gian chạy Chặng II gấp đôi Chặng I, nên ở riêng Chặng II mình An đi được <code>2 × 40 = 80 km</code>! Mặt khác, trên hình vẽ Chặng II của An đi từ <code>M</code> tới <code>B</code> (dài <code>AB − 40</code>) rồi vòng lại <code>18 km</code>:</p>
      <div class="math-block">(AB − 40) + 18 = 2 × 40 = 80<br/>⇔ AB − 22 = 80 &nbsp;⇒&nbsp; AB = 80 + 22 = 102 (km)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể kiểm chứng bằng tỉ số vận tốc không đổi giữa Chặng I và cả hai chặng: <span class="m-inline">${frac('v<sub>An</sub>', 'v<sub>Bình</sub>')} = ${frac('40', 'AB − 40')} = ${frac('AB + 18', '2 × AB − 18')}</span>; thay <code>AB = 102</code> vào hai phân số được <span class="m-inline">${frac('40', '62')} = ${frac('20', '31')}</span> và <span class="m-inline">${frac('120', '186')} = ${frac('20', '31')}</span> bằng nhau tuyệt đối, khẳng định đáp số <b>102</b> km!</p>
    `
  });

  upgradeDetailedV26('115-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>10 giờ</b>. Trong <code>1 giờ</code>, ba cặp vòi chảy được lần lượt <code>1/12</code>, <code>1/15</code> và <code>1/20</code> bể; cộng cả ba cặp (mỗi vòi xuất hiện <code>2</code> lần) được <code>1/12 + 1/15 + 1/20 = (5 + 4 + 3)/60 = 1/5</code> bể, chia đôi suy ra cả 3 vòi chảy <code>1/10</code> bể mỗi giờ nên đầy bể sau <code>10 giờ</code>.`,
    answerCalcHtml: `Cộng lưu lượng 3 cặp vòi trong 1 giờ: <code>2 × (v<sub>1</sub> + v<sub>2</sub> + v<sub>3</sub>) = 1/12 + 1/15 + 1/20 = 12/60 = 1/5</code> (bể/giờ). Suy ra 3 vòi chảy <code>1/10</code> bể/giờ, đầy bể sau <code>1 ÷ (1/10) =</code> <b>10 giờ</b>.`,
    answerVerifyHtml: `Thử với bể <code>60 lít</code>: ba vòi lần lượt chảy <code>2, 3, 1 lít/h</code>; từng cặp chảy <code>5, 4, 3 lít/h</code> mất <code>12h, 15h, 20h</code>, cả 3 vòi chảy <code>6 lít/h</code> mất <code>10 giờ</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Quy ước toàn bộ bể nước là <code>1</code> đơn vị và tính năng suất chảy trong <code>1</code> giờ của từng cặp vòi):</b> Trong dạng toán Công việc chung / Vòi nước chảy ở Lớp 6, ta tuyệt đối không được cộng trực tiếp số giờ (<code>12 + 15 + 20</code> là sai bản chất vì càng mở nhiều vòi thời gian đầy bể càng ngắn đi!). Thay vào đó, coi dung tích bể nước khi đầy là <code>1</code> đơn vị bể, và gọi <code>x, y, z</code> (phần bể/giờ) lần lượt là lượng nước Vòi 1, Vòi 2, Vòi 3 chảy riêng trong <code>1</code> giờ:</p>
      <ul>
        <li><b>Cặp 1 (Vòi 1 và Vòi 2):</b> chảy đầy bể sau <code>12</code> giờ ⇒ trong <code>1</code> giờ hai vòi này chảy được <span class="m-inline">x + y = ${frac('1', '12')}</span> (bể).</li>
        <li><b>Cặp 2 (Vòi 2 và Vòi 3):</b> chảy đầy bể sau <code>15</code> giờ ⇒ trong <code>1</code> giờ hai vòi này chảy được <span class="m-inline">y + z = ${frac('1', '15')}</span> (bể).</li>
        <li><b>Cặp 3 (Vòi 1 và Vòi 3):</b> chảy đầy bể sau <code>20</code> giờ ⇒ trong <code>1</code> giờ hai vòi này chảy được <span class="m-inline">z + x = ${frac('1', '20')}</span> (bể).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ta thu được hệ ba tổng đôi một đối xứng của ba năng suất <code>x, y, z</code>.</p>

      <p><b>Bước 2 (Cộng đối xứng cả ba đẳng thức và quy đồng mẫu số chung <code>BCNN(12, 15, 20) = 60</code>):</b> Khi cộng toàn bộ vế trái với nhau <code>(x + y) + (y + z) + (z + x)</code>, ta thấy chữ <code>x</code> xuất hiện <code>2</code> lần, chữ <code>y</code> xuất hiện <code>2</code> lần, và chữ <code>z</code> cũng xuất hiện <code>2</code> lần, gom thành <code>2 × (x + y + z)</code>! Ở vế phải, ta tìm <code>BCNN(12, 15, 20) = 60</code> (các thừa số phụ lần lượt là <code>60 ÷ 12 = 5</code>, <code>60 ÷ 15 = 4</code> và <code>60 ÷ 20 = 3</code>):</p>
      <div class="math-block">2 × (x + y + z) = ${frac('1', '12')} + ${frac('1', '15')} + ${frac('1', '20')} = ${frac('5 + 4 + 3', '60')} = ${frac('12', '60')} = ${frac('1', '5')} (bể / giờ)</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai lần tổng năng suất của cả 3 vòi bằng <span class="m-inline">${frac('1', '5')}</span> bể mỗi giờ.</p>

      <p><b>Bước 3 (Chia đôi để tìm năng suất thật của cả 3 vòi, kiểm tra từng vòi dương và tính số giờ đầy bể):</b></p>
      <ul>
        <li>Chia hai vế của đẳng thức Bước 2 cho <code>2</code>: trong <code>1</code> giờ, mở đồng thời cả 3 vòi sẽ chảy được <span class="m-inline">x + y + z = ${frac('1', '5')} ÷ 2 = ${frac('1', '5 × 2')} = ${frac('1', '10')}</span> (bể).</li>
        <li><b>Bước kiểm tra điều kiện vật lý cực quan trọng của đề nâng cao:</b> ta trừ lần lượt từng cặp để chắc chắn không có vòi nào bị âm (vòi tháo nước ngầm!): <span class="m-inline">z = ${frac('1', '10')} − ${frac('1', '12')} = ${frac('6 − 5', '60')} = ${frac('1', '60')} &gt; 0</span>; <span class="m-inline">x = ${frac('1', '10')} − ${frac('1', '15')} = ${frac('6 − 4', '60')} = ${frac('2', '60')} = ${frac('1', '30')} &gt; 0</span>; <span class="m-inline">y = ${frac('1', '10')} − ${frac('1', '20')} = ${frac('2 − 1', '20')} = ${frac('1', '20')} &gt; 0</span> (cả 3 vòi đều dương hợp lệ!).</li>
        <li>Vì mỗi giờ cả 3 vòi chảy được <span class="m-inline">${frac('1', '10')}</span> bể, nên thời gian để chảy đầy trọn <code>1</code> bể từ khi cạn là: <span class="m-inline">1 ÷ ${frac('1', '10')} = 1 × 10 = 10</span> (giờ).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Mở đồng thời cả 3 vòi cùng một lúc sẽ làm đầy bể sau đúng <code>10</code> giờ.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Riêng Vòi 1 chảy đầy trong <code>30</code> giờ, Vòi 2 trong <code>20</code> giờ, Vòi 3 trong <code>60</code> giờ. Kiểm tra lại cả 3 cặp: Vòi 1 + 2 chảy <span class="m-inline">${frac('1', '30')} + ${frac('1', '20')} = ${frac('5', '60')} = ${frac('1', '12')}</span> bể/giờ (mất <code>12</code> giờ ✓); Vòi 2 + 3 chảy <span class="m-inline">${frac('1', '20')} + ${frac('1', '60')} = ${frac('4', '60')} = ${frac('1', '15')}</span> bể/giờ (mất <code>15</code> giờ ✓); Vòi 1 + 3 chảy <span class="m-inline">${frac('1', '30')} + ${frac('1', '60')} = ${frac('3', '60')} = ${frac('1', '20')}</span> bể/giờ (mất <code>20</code> giờ ✓). Kết luận mở cả 3 vòi bể sẽ đầy sau <b>10</b> giờ.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Tuyệt chiêu "Đặt dung tích bể bằng <code>BCNN(12, 15, 20) = 60</code> lít" — Xóa sổ hoàn toàn phân số!):</b> Vì thời gian chảy đầy bể không hề phụ thuộc vào việc bể chứa bao nhiêu lít (nếu bể to gấp đôi thì lưu lượng mỗi vòi theo lít/giờ cũng tự động gấp đôi!), ta được quyền chọn dung tích của bể là một con số chia hết cho cả <code>12, 15</code> và <code>20</code> để mọi phép chia đều ra số nguyên đẹp nhất:</p>
      <ul>
        <li>Chọn dung tích bể nước là <code>V = BCNN(12, 15, 20) = 60</code> (lít).</li>
        <li>Mở Vòi 1 + Vòi 2 đầy <code>60</code> lít trong <code>12</code> giờ ⇒ mỗi giờ hai vòi này chảy được <code>60 ÷ 12 = 5</code> (lít/giờ).</li>
        <li>Mở Vòi 2 + Vòi 3 đầy <code>60</code> lít trong <code>15</code> giờ ⇒ mỗi giờ hai vòi này chảy được <code>60 ÷ 15 = 4</code> (lít/giờ).</li>
        <li>Mở Vòi 1 + Vòi 3 đầy <code>60</code> lít trong <code>20</code> giờ ⇒ mỗi giờ hai vòi này chảy được <code>60 ÷ 20 = 3</code> (lít/giờ).</li>
      </ul>
      <p><b>Bước 2 (Cộng ba lưu lượng nguyên chia đôi để tìm số lít mỗi giờ của cả 3 vòi):</b> Khi gộp cả ba dòng trên lại, mỗi vòi được tính <code>2</code> lần và chảy được tổng cộng <code>5 + 4 + 3 = 12</code> lít mỗi giờ:</p>
      <div class="math-block">Lưu lượng cả 3 vòi trong 1 giờ = (5 + 4 + 3) ÷ 2 = 12 ÷ 2 = 6 (lít / giờ)<br/>⇒ Thời gian cả 3 vòi chảy đầy bể 60 lít = 60 ÷ 6 = 10 (giờ)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Từ tổng <code>6</code> lít/giờ ta còn nhẩm tức thì lưu lượng từng vòi: Vòi 3 chảy <code>6 − 5 = 1</code> lít/giờ; Vòi 1 chảy <code>6 − 4 = 2</code> lít/giờ; Vòi 2 chảy <code>6 − 3 = 3</code> lít/giờ (đều dương!). Phương pháp dung tích BCNN <code>60</code> lít và phương pháp phân số ở Cách 1 đều khớp 100% đáp số <b>10</b> giờ!</p>
    `
  });

  /* =========================================================================
     CHUYÊN ĐỀ 16 (ID 116): CỔNG LOGIC BOOLE & PHÉP TOÁN BIT ACSL (116-1 .. 116-4)
     ========================================================================= */

  upgradeDetailedV26('116-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>3 bộ</b> giá trị <code>(A, B, C)</code> làm đèn sáng, gồm <code>(0, 1, 0)</code>, <code>(0, 1, 1)</code> và <code>(1, 0, 0)</code>. Để <code>Y = 1</code> cần <code>A ≠ B</code> và <code>B OR (NOT C) = 1</code>: khi <code>(A, B) = (0, 1)</code> có <code>2</code> bộ, khi <code>(A, B) = (1, 0)</code> buộc <code>C = 0</code> có <code>1</code> bộ.`,
    answerCalcHtml: `Điều kiện <code>Y = 1</code> cần <code>A ≠ B</code> và <code>B OR (NOT C) = 1</code>. Khi <code>(A, B) = (0, 1)</code> nhận <code>2</code> giá trị <code>C</code>; khi <code>(A, B) = (1, 0)</code> nhận <code>C = 0</code>; tổng <code>2 + 1 =</code> <b>3 bộ</b>.`,
    answerVerifyHtml: `Kiểm chứng đủ <code>8</code> bộ nhị phân: <code>4</code> bộ có <code>A = B</code> làm <code>A XOR B = 0</code> nên tắt; bộ <code>(1, 0, 1)</code> cho <code>1 AND (0 OR 0) = 0</code> tắt; còn đúng <code>3</code> bộ <code>(0,1,0), (0,1,1), (1,0,0)</code> cho <code>Y = 1</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Phân tách điều kiện bật đèn <code>Y = 1</code> tại cổng nối chính <code>AND</code> từ gốc):</b> Ba công tắc nhị phân <code>(A, B, C)</code> mỗi công tắc có <code>2</code> trạng thái (<code>0</code> hoặc <code>1</code>) nên tạo thành tất cả <code>2 × 2 × 2 = 8</code> bộ trạng thái đầu vào. Biểu thức của đèn LED là <code>Y = (A XOR B) AND (B OR (NOT C))</code>:</p>
      <ul>
        <li>Theo quy tắc cổng <b><code>AND</code></b> (phép "VÀ"): đầu ra chỉ bằng <code>1</code> khi <b>cả hai nhánh đi vào nó đều đồng thời bằng <code>1</code></b> (chỉ cần một nhánh bằng <code>0</code> là đèn tắt ngay).</li>
        <li>Như vậy, một bộ <code>(A, B, C)</code> làm đèn sáng (<code>Y = 1</code>) khi và chỉ khi thỏa mãn đồng thời hai điều kiện:
          <br/>– <b>Điều kiện nhánh trái:</b> <code>A XOR B = 1</code>;
          <br/>– <b>Điều kiện nhánh phải:</b> <code>B OR (NOT C) = 1</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Thay vì phải ngồi tính bừa cả 8 bộ, ta dùng Điều kiện nhánh trái <code>A XOR B = 1</code> để lọc ngay từ đầu!</p>

      <p><b>Bước 2 (Giải Điều kiện nhánh trái <code>A XOR B = 1</code> để khóa các cặp <code>(A, B)</code> hợp lệ):</b></p>
      <ul>
        <li>Theo định nghĩa cổng <b><code>XOR</code></b> (cổng "Hoặc loại trừ"): kết quả bằng <code>1</code> khi và chỉ khi hai đầu vào <code>A</code> và <code>B</code> có trạng thái <b>khác nhau</b> (<code>0 XOR 1 = 1</code> và <code>1 XOR 0 = 1</code>; còn nếu giống nhau thì <code>0 XOR 0 = 0</code> và <code>1 XOR 1 = 0</code>).</li>
        <li>Do đó toàn bộ các bộ có <code>A = B</code> (gồm 4 bộ <code>(0,0,0), (0,0,1), (1,1,0), (1,1,1)</code>) đều bị loại ngay lập tức! Chỉ còn lại đúng <b>2 trường hợp</b> của cặp <code>(A, B)</code> là <code>(A = 0, B = 1)</code> và <code>(A = 1, B = 0)</code>:</li>
      </ul>
      <div class="math-block">Y = 1 &nbsp;⇔&nbsp; [(A, B) = (0, 1) hoặc (A, B) = (1, 0)] &nbsp;kết hợp với&nbsp; [B OR (NOT C) = 1]</div>
      <p>✅ <b>Chốt Bước 2:</b> Hai công tắc đầu <code>(A, B)</code> chỉ có thể là <code>(0, 1)</code> hoặc <code>(1, 0)</code>.</p>

      <p><b>Bước 3 (Thế từng trường hợp của <code>(A, B)</code> vào Điều kiện nhánh phải để tìm công tắc <code>C</code>):</b></p>
      <ul>
        <li><b>Xét Trường hợp 1 khi <code>A = 0</code> và <code>B = 1</code>:</b> thay <code>B = 1</code> vào nhánh phải ta được <code>1 OR (NOT C)</code>. Theo quy tắc cổng <b><code>OR</code></b> (chỉ cần có ít nhất một đầu bằng <code>1</code> là kết quả bằng <code>1</code>), vì đầu bên trái đã là <code>1</code> rồi nên dù <code>C = 0</code> (cho <code>1 OR 1 = 1</code>) hay <code>C = 1</code> (cho <code>1 OR 0 = 1</code>) thì nhánh phải cũng <b>luôn luôn bằng <code>1</code></b>! Trường hợp này thu được <b><code>2</code> bộ</b> hợp lệ là <b><code>(0, 1, 0)</code></b> và <b><code>(0, 1, 1)</code></b>.</li>
        <li><b>Xét Trường hợp 2 khi <code>A = 1</code> và <code>B = 0</code>:</b> thay <code>B = 0</code> vào nhánh phải ta cần <code>0 OR (NOT C) = 1</code>. Vì đầu thứ nhất đã bằng <code>0</code>, muốn cổng <code>OR</code> bật lên <code>1</code> thì đầu thứ hai bắt buộc phải bằng <code>1</code>, tức là <code>NOT C = 1</code>. Mà cổng đảo <code>NOT</code> biến <code>0</code> thành <code>1</code> và biến <code>1</code> thành <code>0</code>, nên bắt buộc duy nhất <b><code>C = 0</code></b>! Trường hợp này thu được <b><code>1</code> bộ</b> hợp lệ là <b><code>(1, 0, 0)</code></b>.</li>
        <li>Hai trường hợp hoàn toàn rời nhau nên tổng số bộ làm đèn sáng là: <code>2 + 1 = 3</code> (bộ).</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ba bộ công tắc làm đèn LED bật sáng là <code>(0, 1, 0)</code>, <code>(0, 1, 1)</code> và <code>(1, 0, 0)</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp từng bộ vào biểu thức gốc <code>Y = (A XOR B) AND (B OR (NOT C))</code>: tại <code>(0, 1, 0)</code> cho <code>(0 XOR 1) AND (1 OR 1) = 1 AND 1 = 1</code> ✓; tại <code>(0, 1, 1)</code> cho <code>(0 XOR 1) AND (1 OR 0) = 1 AND 1 = 1</code> ✓; tại <code>(1, 0, 0)</code> cho <code>(1 XOR 0) AND (0 OR 1) = 1 AND 1 = 1</code> ✓; kiểm tra bộ thứ tư có <code>A ≠ B</code> là <code>(1, 0, 1)</code> cho <code>(1 XOR 0) AND (0 OR 0) = 1 AND 0 = 0</code> (đèn tắt ✓). Kết luận có đúng <b>3</b> bộ làm đèn LED bật sáng.</p>
    `,
    sol1Html: `
      <p><b>Bước 1 (Chiến thuật phân nhánh theo biến xuất hiện nhiều nhất là công tắc <code>B</code>):</b> Trong kỳ thi Khoa học Máy tính ACSL của Mỹ, khi một biểu thức logic có một biến xuất hiện lặp lại ở nhiều ngoặc — như công tắc <b><code>B</code> vừa nằm ở ngoặc trái <code>(A XOR B)</code> vừa nằm ở ngoặc phải <code>(B OR (NOT C))</code></b> — cách giải nhanh nhất là chẻ đôi bài toán theo hai giá trị <code>B = 1</code> và <code>B = 0</code>!</p>
      <p><b>Bước 2 (Rút gọn biểu thức <code>Y</code> ngay lập tức trên từng nhánh <code>B = 1</code> và <code>B = 0</code>):</b></p>
      <ul>
        <li><b>Nhánh 1 (Khi công tắc <code>B = 1</code>):</b> thay <code>B = 1</code> vào biểu thức ta được <code>Y = (A XOR 1) AND (1 OR (NOT C))</code>. Vì <code>1 OR (bất cứ giá trị nào)</code> cũng luôn bằng <code>1</code>, và <code>X AND 1 = X</code>, biểu thức sụp gọn chỉ còn <code>Y = (A XOR 1) = NOT A</code>! Muốn <code>Y = 1</code> chỉ cần <code>A = 0</code>, còn công tắc <code>C</code> hoàn toàn tự do (<code>C = 0</code> hoặc <code>C = 1</code>) ⇒ có <b><code>2</code> bộ</b> là <code>(0, 1, 0)</code> và <code>(0, 1, 1)</code>.</li>
        <li><b>Nhánh 2 (Khi công tắc <code>B = 0</code>):</b> thay <code>B = 0</code> vào biểu thức ta được <code>Y = (A XOR 0) AND (0 OR (NOT C))</code>. Vì <code>A XOR 0 = A</code> và <code>0 OR (NOT C) = NOT C</code>, biểu thức rút gọn thành <code>Y = A AND (NOT C)</code>! Muốn cổng <code>AND</code> này bằng <code>1</code> bắt buộc đồng thời <code>A = 1</code> và <code>NOT C = 1</code> (tức <code>C = 0</code>) ⇒ có <b><code>1</code> bộ</b> là <code>(1, 0, 0)</code>.</li>
      </ul>
      <div class="math-block">Khi B = 1: Y = NOT A &nbsp;⇒&nbsp; (0, 1, 0), (0, 1, 1) (2 bộ)<br/>Khi B = 0: Y = A AND (NOT C) &nbsp;⇒&nbsp; (1, 0, 0) (1 bộ)<br/>Tổng cộng = 2 + 1 = 3 bộ</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ghép hai nhánh rời nhau ta còn thu được dạng rút gọn Đại số Boole tối giản của cả mạch điện là <code>Y = [(NOT A) AND B] OR [A AND (NOT B) AND (NOT C)]</code>, khẳng định chính xác 100% có <b>3</b> bộ làm đèn sáng!</p>
    `,
    sol2Html: `
      <p><b>Bước 1 (Thiết lập Bảng Chân Trị vét cạn 8 trạng thái chuẩn Khoa học Máy tính):</b> Khi số lượng công tắc đầu vào nhỏ (<code>3</code> công tắc ứng với <code>2 × 2 × 2 = 8</code> dòng từ <code>000</code> đến <code>111</code>), việc lập Bảng Chân Trị (Truth Table) là phương pháp chắc chắn 100% không bao giờ bỏ sót bất kỳ trường hợp nào.</p>
      <p><b>Bước 2 (Tính tuần tự cột <code>X1 = A XOR B</code>, cột <code>X2 = B OR (NOT C)</code> và cột đầu ra <code>Y = X1 AND X2</code> cho cả 8 dòng):</b></p>
      <ul>
        <li><code>(0, 0, 0)</code>: <code>X1 = 0</code>, <code>X2 = 1</code> ⇒ <code>Y = 0 AND 1 = 0</code> (Tắt).</li>
        <li><code>(0, 0, 1)</code>: <code>X1 = 0</code>, <code>X2 = 0</code> ⇒ <code>Y = 0 AND 0 = 0</code> (Tắt).</li>
        <li><b><code>(0, 1, 0)</code>:</b> <code>X1 = 1</code>, <code>X2 = 1 OR 1 = 1</code> ⇒ <b><code>Y = 1 AND 1 = 1</code> (Sáng — bộ thứ 1!)</b>.</li>
        <li><b><code>(0, 1, 1)</code>:</b> <code>X1 = 1</code>, <code>X2 = 1 OR 0 = 1</code> ⇒ <b><code>Y = 1 AND 1 = 1</code> (Sáng — bộ thứ 2!)</b>.</li>
        <li><b><code>(1, 0, 0)</code>:</b> <code>X1 = 1</code>, <code>X2 = 0 OR 1 = 1</code> ⇒ <b><code>Y = 1 AND 1 = 1</code> (Sáng — bộ thứ 3!)</b>.</li>
        <li><code>(1, 0, 1)</code>: <code>X1 = 1</code>, <code>X2 = 0 OR 0 = 0</code> ⇒ <code>Y = 1 AND 0 = 0</code> (Tắt).</li>
        <li><code>(1, 1, 0)</code> và <code>(1, 1, 1)</code>: cả hai đều có <code>X1 = 1 XOR 1 = 0</code> ⇒ <code>Y = 0</code> (Tắt).</li>
      </ul>
      <div class="math-block">Bảng chân trị 8 dòng: 5 dòng cho Y = 0 (Đèn tắt) + 3 dòng cho Y = 1 (Đèn sáng)</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đếm toàn bộ 8 dòng nhị phân từ <code>000</code> đến <code>111</code> xác nhận có đúng 5 bộ tắt và <b>3</b> bộ sáng là <code>(0,1,0), (0,1,1), (1,0,0)</code> — khớp tuyệt đối với hai cách suy luận logic ở trên!</p>
    `
  });

  upgradeDetailedV26('116-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>3 bộ</b> <code>(A, B, C, D)</code> làm <code>F = 1</code>, gồm <code>(1,0,0,1)</code>, <code>(1,0,1,0)</code> và <code>(1,0,1,1)</code>. Cụm trái bằng <code>1</code> khi <code>(NOT A) OR B = 0</code> cho duy nhất <code>(A, B) = (1, 0)</code>; cụm phải <code>C OR D = 1</code> có <code>3</code> cặp, nhân lại được <code>3 bộ</code>.`,
    answerCalcHtml: `Cụm trái <code>NOT((NOT A) OR B) = 1</code> cho duy nhất <code>1</code> cặp <code>(A, B) = (1, 0)</code>. Cụm phải <code>C OR D = 1</code> cho <code>4 − 1 = 3</code> cặp <code>(C, D)</code>; quy tắc nhân cho <code>1 × 3 =</code> <b>3 bộ</b>.`,
    answerVerifyHtml: `Thử lại với <code>(A, B) = (1, 0)</code>: cụm trái <code>NOT(0 OR 0) = 1</code>; ghép với <code>3</code> cặp <code>(C, D)</code> khác <code>(0, 0)</code> đều cho <code>F = 1</code>, còn <code>13</code> bộ khác trong <code>16</code> bộ đều bằng <code>0</code>.`,
    solutionHtml: `
      <p><b>Bước 1 (Tách mạch 4 công tắc tại cổng <code>AND</code> trung tâm thành hai bài toán con 2 công tắc hoàn toàn độc lập!):</b> Với 4 công tắc nhị phân <code>(A, B, C, D)</code>, nếu lập bảng chân trị vét cạn ta sẽ phải viết tới <span class="m-inline">2<sup>4</sup> = 16</span> dòng! Tuy nhiên hãy quan sát cấu trúc rất đẹp của biểu thức <code>F = [NOT((NOT A) OR B)] AND (C OR D)</code>:</p>
      <ul>
        <li>Cụm ngoặc vuông bên trái <code>[NOT((NOT A) OR B)]</code> <b>chỉ chứa hai công tắc <code>A</code> và <code>B</code></b>.</li>
        <li>Cụm ngoặc tròn bên phải <code>(C OR D)</code> <b>chỉ chứa hai công tắc <code>C</code> và <code>D</code></b> (không hề dính dáng gì tới <code>A, B</code>!).</li>
        <li>Vì hai cụm nối với nhau qua cổng <b><code>AND</code></b>, để đầu ra <code>F = 1</code> thì bắt buộc Cụm trái phải bằng <code>1</code> <b>VÀ</b> Cụm phải cũng phải bằng <code>1</code>!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Số bộ 4 công tắc <code>(A, B, C, D)</code> làm <code>F = 1</code> bằng <i>(Số cặp <code>(A, B)</code> làm Cụm trái bằng 1) × (Số cặp <code>(C, D)</code> làm Cụm phải bằng 1)</i>.</p>

      <p><b>Bước 2 (Bóc từng lớp cổng từ ngoài vào trong để giải Cụm trái và Cụm phải):</b></p>
      <ul>
        <li><b>Giải Cụm trái <code>NOT((NOT A) OR B) = 1</code>:</b> muốn kết quả sau khi đi qua cổng đảo <code>NOT</code> ngoài cùng bằng <code>1</code>, thì biểu thức bên trong nó bắt buộc phải bằng <code>0</code>, tức là <code>(NOT A) OR B = 0</code>. Tiếp theo, cổng <b><code>OR</code></b> chỉ cho kết quả bằng <code>0</code> trong một trường hợp duy nhất là <b>cả hai đầu vào của nó đều bằng <code>0</code></b>! Nghĩa là ta phải có đồng thời <code>NOT A = 0</code> (kéo theo <b><code>A = 1</code></b>) và <b><code>B = 0</code></b>. Vậy cặp <code>(A, B)</code> chỉ có <b>duy nhất <code>1</code> cách chọn</b> là <code>(1, 0)</code>!</li>
        <li><b>Giải Cụm phải <code>C OR D = 1</code>:</b> hai công tắc <code>(C, D)</code> có tất cả <code>2 × 2 = 4</code> cặp trạng thái là <code>(0, 0), (0, 1), (1, 0), (1, 1)</code>. Trong 4 cặp đó chỉ có duy nhất cặp <code>(0, 0)</code> làm <code>0 OR 0 = 0</code> (bị loại), còn cả <b><code>3</code> cặp</b> <code>(0, 1), (1, 0), (1, 1)</code> đều có ít nhất một công tắc bật <code>1</code> nên đều cho <code>C OR D = 1</code>!</li>
      </ul>
      <div class="math-block">Số bộ (A, B, C, D) thỏa mãn F = 1 &nbsp;=&nbsp; 1 (cách chọn A, B) × 3 (cách chọn C, D) = 3 (bộ)</div>
      <p>✅ <b>Chốt Bước 2:</b> Cụm trái có <code>1</code> nghiệm, cụm phải có <code>3</code> nghiệm, nhân độc lập cho đúng <code>3</code> bộ nghiệm.</p>

      <p><b>Bước 3 (Liệt kê tường minh cả <code>3</code> bộ 4 số <code>(A, B, C, D)</code> để kiểm soát trực quan):</b> Ghép cặp cố định <code>(A, B) = (1, 0)</code> ở hai vị trí đầu lần lượt với 3 cặp <code>(C, D)</code> hợp lệ ở hai vị trí sau:</p>
      <ul>
        <li>Bộ thứ nhất: <code>(A, B, C, D) = (1, 0, 0, 1)</code>.</li>
        <li>Bộ thứ hai: <code>(A, B, C, D) = (1, 0, 1, 0)</code>.</li>
        <li>Bộ thứ ba: <code>(A, B, C, D) = (1, 0, 1, 1)</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Ba bộ trạng thái duy nhất trong không gian 16 trạng thái là <code>(1, 0, 0, 1)</code>, <code>(1, 0, 1, 0)</code> và <code>(1, 0, 1, 1)</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra cả 16 trạng thái của mạch: với <code>3</code> cặp <code>(A, B) ∈ {(0,0), (0,1), (1,1)}</code> (ứng với <code>3 × 4 = 12</code> bộ 4 số), biểu thức <code>(NOT A) OR B</code> đều bằng <code>1</code> nên qua cổng <code>NOT</code> thành <code>0</code>, làm <code>F = 0</code> ✓; với cặp <code>(A, B) = (1, 0)</code> còn lại (ứng với <code>4</code> bộ), riêng bộ <code>(1, 0, 0, 0)</code> bị tắt ở <code>C OR D = 0</code> ✓, còn đúng <code>3</code> bộ trên làm <code>F = 1 AND 1 = 1</code> ✓ (tổng kiểm tra <code>12 + 1 + 3 = 16</code> bộ vừa khít!). Kết luận có <b>3</b> bộ làm <code>F = 1</code>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Áp dụng Định luật De Morgan chuẩn ACSL để phá lớp cổng <code>NOT</code> bao ngoài):</b> Trong Đại số Boole (Khoa học Máy tính), Định luật De Morgan phát biểu rằng: <i>phủ định của một tổng <code>OR</code> bằng tích <code>AND</code> của từng phủ định thành phần</i> — viết thành công thức là <code>NOT(X OR Y) = (NOT X) AND (NOT Y)</code> (và phủ định kép <code>NOT(NOT A) = A</code>, giống như "không phải tắt" chính là "bật"!). Áp dụng ngay cho cụm ngoặc vuông bên trái:</p>
      <div class="math-block">NOT( (NOT A) OR B ) = [ NOT(NOT A) ] AND (NOT B) = A AND (NOT B)</div>
      <p>Nhờ phép rút gọn De Morgan thần tốc này, toàn bộ biểu thức <code>F</code> của đề bài trở nên cực kỳ trong sáng: <code>F = A AND (NOT B) AND (C OR D)</code>!</p>
      <p><b>Bước 2 (Đọc thẳng giá trị của từng công tắc từ biểu thức tích <code>AND</code> ba nhân tử):</b> Để tích <code>AND</code> của ba thành phần <code>A</code>, <code>(NOT B)</code> và <code>(C OR D)</code> bằng <code>1</code>, cả ba thành phần đều phải bằng <code>1</code>:</p>
      <ul>
        <li>Thành phần 1 bằng <code>1</code> khóa cứng công tắc thứ nhất: <b><code>A = 1</code></b> (<code>1</code> cách).</li>
        <li>Thành phần 2 bằng <code>1</code> (<code>NOT B = 1</code>) khóa cứng công tắc thứ hai: <b><code>B = 0</code></b> (<code>1</code> cách).</li>
        <li>Thành phần 3 bằng <code>1</code> (<code>C OR D = 1</code>) cho phép cặp <code>(C, D)</code> nhận mọi cặp trừ <code>(0, 0)</code>, tức <code>(0, 1), (1, 0), (1, 1)</code> (<code>3</code> cách).</li>
      </ul>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể thử trực tiếp cả 4 cặp <code>(A, B)</code> là <code>(0,0), (0,1), (1,0), (1,1)</code> vào <code>NOT((NOT A) OR B)</code> để thấy chỉ duy nhất <code>(1, 0)</code> ra kết quả <code>1</code> (khớp hoàn toàn với <code>A AND (NOT B)</code>!). Nhân số cách chọn <code>1 × 1 × 3</code> khẳng định chắc chắn đáp số <b>3</b> bộ!</p>
    `
  });

  upgradeDetailedV26('116-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>30</b>. Đặt thẳng hàng 5 cột nhị phân của <code>11010<sub>2</sub></code> và <code>01110<sub>2</sub></code>: phép <code>XOR</code> (khác nhau ra <code>1</code>) cho <code>10100<sub>2</sub> = 16 + 4 = 20</code>, còn phép <code>AND</code> (cùng <code>1</code> ra <code>1</code>) cho <code>01010<sub>2</sub> = 8 + 2 = 10</code>; cộng hai kết quả thập phân được <code>20 + 10 = 30</code>.`,
    answerCalcHtml: `Thực hiện theo từng cột bit: <code>11010<sub>2</sub> XOR 01110<sub>2</sub> = 10100<sub>2</sub> = 20</code> và <code>11010<sub>2</sub> AND 01110<sub>2</sub> = 01010<sub>2</sub> = 10</code>. Tổng thập phân <code>S = 20 + 10 =</code> <b>30</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng hằng đẳng thức bộ cộng không nhớ <code>(X XOR Y) + (X AND Y) = X OR Y</code>: ta có <code>11010<sub>2</sub> OR 01110<sub>2</sub> = 11110<sub>2</sub> = 16 + 8 + 4 + 2 + 0 = 30</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Gióng thẳng hàng 5 cột vị trí của <code>X = 11010<sub>2</sub></code> và <code>Y = 01110<sub>2</sub></code> kèm trọng số lũy thừa 2):</b> Trong chuyên đề <i>Bit-String Flicking</i> của kỳ thi ACSL Mỹ, phép toán bit giữa hai xâu nhị phân 5-bit được thực hiện độc lập trên từng cột từ trái sang phải (hoặc phải sang trái), không hề có nhớ giữa các cột khi tính <code>XOR</code> hay <code>AND</code>. Năm cột từ trái sang phải có giá trị thập phân lần lượt là <span class="m-inline">2<sup>4</sup> = 16</span>, <span class="m-inline">2<sup>3</sup> = 8</span>, <span class="m-inline">2<sup>2</sup> = 4</span>, <span class="m-inline">2<sup>1</sup> = 2</span>, và <span class="m-inline">2<sup>0</sup> = 1</span>:</p>
      <ul>
        <li><b>Cột 1 (hàng <code>16</code>):</b> bit của <code>X</code> là <code>1</code>, bit của <code>Y</code> là <code>0</code> (hai bit khác nhau).</li>
        <li><b>Cột 2 (hàng <code>8</code>):</b> bit của <code>X</code> là <code>1</code>, bit của <code>Y</code> là <code>1</code> (hai bit cùng bằng <code>1</code>).</li>
        <li><b>Cột 3 (hàng <code>4</code>):</b> bit của <code>X</code> là <code>0</code>, bit của <code>Y</code> là <code>1</code> (hai bit khác nhau).</li>
        <li><b>Cột 4 (hàng <code>2</code>):</b> bit của <code>X</code> là <code>1</code>, bit của <code>Y</code> là <code>1</code> (hai bit cùng bằng <code>1</code>).</li>
        <li><b>Cột 5 (hàng <code>1</code>):</b> bit của <code>X</code> là <code>0</code>, bit của <code>Y</code> là <code>0</code> (hai bit cùng bằng <code>0</code>).</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Hai xâu khác bit ở các cột trọng số <code>{16, 4}</code> và cùng mang bit <code>1</code> ở các cột trọng số <code>{8, 2}</code>.</p>

      <p><b>Bước 2 (Tính riêng kết quả nhị phân 5-bit của ngoặc <code>XOR</code> và ngoặc <code>AND</code>):</b></p>
      <ul>
        <li><b>Tính Ngoặc thứ nhất <code>(11010<sub>2</sub> XOR 01110<sub>2</sub>)</code>:</b> phép <code>XOR</code> bật bit <code>1</code> tại những cột hai bit khác nhau (Cột 1 và Cột 3) và tắt bit <code>0</code> tại những cột hai bit giống nhau (Cột 2, Cột 4, Cột 5) ⇒ thu được số nhị phân <b><code>10100<sub>2</sub></code></b>.</li>
        <li><b>Tính Ngoặc thứ hai <code>(11010<sub>2</sub> AND 01110<sub>2</sub>)</code>:</b> phép <code>AND</code> chỉ bật bit <code>1</code> tại những cột cả hai bit cùng bằng <code>1</code> (Cột 2 và Cột 4), còn lại đều tắt bit <code>0</code> ⇒ thu được số nhị phân <b><code>01010<sub>2</sub></code></b>.</li>
      </ul>
      <div class="math-block">11010<sub>2</sub> XOR 01110<sub>2</sub> = 10100<sub>2</sub> ; &nbsp;&nbsp; 11010<sub>2</sub> AND 01110<sub>2</sub> = 01010<sub>2</sub></div>
      <p>✅ <b>Chốt Bước 2:</b> Biểu thức cần tính trở thành tổng số học của hai số nhị phân <code>S = 10100<sub>2</sub> + 01010<sub>2</sub></code>.</p>

      <p><b>Bước 3 (Đổi từng số nhị phân sang hệ thập phân cơ số 10 và thực hiện phép cộng):</b></p>
      <ul>
        <li>Đổi số thứ nhất <code>10100<sub>2</sub></code> sang hệ thập phân theo bảng trọng số <code>(16, 8, 4, 2, 1)</code>:
          <code>1 × 16 + 0 × 8 + 1 × 4 + 0 × 2 + 0 × 1 = 16 + 4 = 20</code>.</li>
        <li>Đổi số thứ hai <code>01010<sub>2</sub></code> sang hệ thập phân theo bảng trọng số <code>(16, 8, 4, 2, 1)</code>:
          <code>0 × 16 + 1 × 8 + 0 × 4 + 1 × 2 + 0 × 1 = 8 + 2 = 10</code>.</li>
        <li>Thực hiện phép cộng hai số thập phân (lưu ý dấu <code>+</code> giữa hai ngoặc trong đề bài là <b>tổng số học</b>, không phải phép nối chuỗi): <code>S = 20 + 10 = 30</code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Giá trị ở hệ thập phân của tổng <code>S</code> bằng <code>30</code>.</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra bằng cách cộng trực tiếp hai số nhị phân <code>10100<sub>2</sub> + 01010<sub>2</sub></code> trước rồi mới đổi sang hệ 10: vì ở mọi cột không có chỗ nào cả hai số cùng có chữ số <code>1</code>, phép cộng nhị phân không sinh ra bất kỳ số nhớ nào, cho ngay tổng <code>11110<sub>2</sub></code>; đổi <code>11110<sub>2</sub></code> sang hệ thập phân được <code>16 + 8 + 4 + 2 + 0 = 30</code> ✓! (Hoặc dùng định lý bộ cộng máy tính <code>X + Y = (X XOR Y) + 2 × (X AND Y)</code>: với <code>X = 26, Y = 14</code> thì <code>26 + 14 = 40 = 20 + 2 × 10</code> ✓!). Kết luận giá trị hệ thập phân của <code>S</code> là <b>30</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Chứng minh Hằng đẳng thức Vi xử lý máy tính <code>(X XOR Y) + (X AND Y) = X OR Y</code> từ gốc):</b> Vì sao hai số nhị phân <code>10100<sub>2</sub></code> và <code>01010<sub>2</sub></code> khi cộng lại không hề có nhớ và ra đúng <code>X OR Y</code>? Ta xét tại một cột bit bất kỳ có hai bit đầu vào là <code>(x, y)</code>:</p>
      <ul>
        <li><b>Nếu <code>(x, y) = (0, 0)</code>:</b> cột đó có <code>XOR = 0</code> và <code>AND = 0</code> ⇒ tổng tại cột là <code>0 + 0 = 0</code> (bằng đúng <code>0 OR 0</code>).</li>
        <li><b>Nếu <code>(x, y) = (1, 0)</code> hoặc <code>(0, 1)</code>:</b> cột đó có <code>XOR = 1</code> và <code>AND = 0</code> ⇒ tổng tại cột là <code>1 + 0 = 1</code> (bằng đúng <code>1 OR 0</code>).</li>
        <li><b>Nếu <code>(x, y) = (1, 1)</code>:</b> cột đó có <code>XOR = 0</code> và <code>AND = 1</code> ⇒ tổng tại cột là <code>0 + 1 = 1</code> (bằng đúng <code>1 OR 1</code>, và vì không phải <code>1 + 1 = 2</code> nên <b>tuyệt đối không sinh số nhớ sang cột bên trái</b>!).</li>
      </ul>
      <p><b>Bước 2 (Áp dụng hằng đẳng thức tính gộp 1 dòng qua phép <code>OR</code> và đổi sang hệ thập phân):</b> Nhờ chứng minh ở Bước 1, với <i>mọi</i> cặp số tự nhiên không âm <code>X, Y</code> bất kỳ, tổng số học <code>(X XOR Y) + (X AND Y)</code> luôn bằng chính xác kết quả phép <code>X OR Y</code>!</p>
      <div class="math-block">S = (11010<sub>2</sub> XOR 01110<sub>2</sub>) + (11010<sub>2</sub> AND 01110<sub>2</sub>) = 11010<sub>2</sub> OR 01110<sub>2</sub> = 11110<sub>2</sub><br/>Đổi 11110<sub>2</sub> sang cơ số 10: 16 + 8 + 4 + 2 + 0 = 30</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn còn thấy mẹo tính nhẩm <code>11110<sub>2</sub></code> cực nhanh: số gồm năm chữ số 1 là <code>11111<sub>2</sub> = 32 − 1 = 31</code>, bớt đi bit cuối cùng hàng <code>1</code> là <code>31 − 1 =</code> <b>30</b>! Cả hai cách giải đều cho kết quả chính xác tuyệt đối là <b>30</b>.</p>
    `
  });

  upgradeDetailedV26('116-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>21</b> (tức <code>X = 21 = 10101<sub>2</sub></code>). Tại mọi cột nhị phân luôn có đẳng thức bảo toàn tổng chữ số <code>x + y = (x AND y) + (x OR y)</code>, nên cộng trên mọi cột ta có <code>X + 13 = 5 + 29 = 34</code>, suy ra <code>X = 34 − 13 = 21</code>.`,
    answerCalcHtml: `Áp dụng hằng đẳng thức bảo toàn bit <code>X + Y = (X AND Y) + (X OR Y)</code> với <code>Y = 13</code>: ta có <code>X + 13 = 5 + 29 = 34</code>, suy ra <code>X = 34 − 13 =</code> <b>21</b>.`,
    answerVerifyHtml: `Thử lại ở hệ nhị phân với <code>X = 21 = 10101<sub>2</sub></code> và <code>13 = 01101<sub>2</sub></code>: phép <code>10101<sub>2</sub> AND 01101<sub>2</sub> = 00101<sub>2</sub> = 5</code> và <code>10101<sub>2</sub> OR 01101<sub>2</sub> = 11101<sub>2</sub> = 29</code>, khớp 100%.`,
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh từ gốc định luật bảo toàn tổng trên từng cột bit <code>x + y = (x AND y) + (x OR y)</code>):</b> Thoạt nhìn đề bài bắt tìm số bí mật <code>X</code> từ hai phép toán máy tính <code>X AND 13 = 5</code> và <code>X OR 13 = 29</code> tưởng như rất lạ lẫm với Lớp 6, nhưng thực chất nó có một tính chất số học đẹp như pha lê! Xét tại một cột nhị phân bất kỳ (ứng với trọng số <span class="m-inline">2<sup>k</sup></span>), gọi bit của <code>X</code> là <code>x ∈ {0, 1}</code> và bit của <code>13</code> là <code>y ∈ {0, 1}</code>. Ta kiểm tra cả 3 khả năng của cặp <code>(x, y)</code>:</p>
      <ul>
        <li><b>Khả năng 1 (Cả hai bit cùng bằng <code>0</code>, tức <code>x = 0, y = 0</code>):</b> khi đó <code>x + y = 0 + 0 = 0</code>; còn bên kia <code>(0 AND 0) + (0 OR 0) = 0 + 0 = 0</code> ⇒ Hai vế bằng nhau!</li>
        <li><b>Khả năng 2 (Một bit bằng <code>1</code> và một bit bằng <code>0</code>):</b> khi đó <code>x + y = 1 + 0 = 1</code>; còn bên kia cổng <code>AND</code> cho <code>0</code> và cổng <code>OR</code> cho <code>1</code>, nên <code>0 + 1 = 1</code> ⇒ Hai vế vẫn bằng nhau!</li>
        <li><b>Khả năng 3 (Cả hai bit cùng bằng <code>1</code>, tức <code>x = 1, y = 1</code>):</b> khi đó <code>x + y = 1 + 1 = 2</code>; còn bên kia cả cổng <code>AND</code> lẫn cổng <code>OR</code> đều cho <code>1</code>, nên <code>1 + 1 = 2</code> ⇒ Hai vế vẫn bằng nhau tuyệt đối!</li>
      </ul>
      <p>✅ <b>Chốt Bước 1:</b> Ở mọi cột vị trí nhị phân, tổng hai bit gốc <code>x + y</code> luôn bằng tổng hai bit sau khi qua cổng <code>(x AND y) + (x OR y)</code>.</p>

      <p><b>Bước 2 (Nhân trọng số lũy thừa của 2 trên toàn bộ các cột để thiết lập đẳng thức tổng thập phân):</b> Vì ở từng cột thứ <code>k</code> ta đều có <span class="m-inline">(x<sub>k</sub> + y<sub>k</sub>) × 2<sup>k</sup> = [(x<sub>k</sub> AND y<sub>k</sub>) + (x<sub>k</sub> OR y<sub>k</sub>)] × 2<sup>k</sup></span>, khi cộng tất cả các cột lại ta thu được định lý vàng cho mọi số nguyên không âm <code>X</code> và <code>Y</code>:</p>
      <div class="math-block">X + Y = (X &nbsp;AND&nbsp; Y) + (X &nbsp;OR&nbsp; Y)<br/>Thay Y = 13: &nbsp; X + 13 = (X &nbsp;AND&nbsp; 13) + (X &nbsp;OR&nbsp; 13) = 5 + 29 = 34</div>
      <p>✅ <b>Chốt Bước 2:</b> Tổng số học thông thường của số bí mật <code>X</code> với <code>13</code> bằng đúng <code>34</code>.</p>

      <p><b>Bước 3 (Giải tìm <code>X</code> và đối chiếu chi tiết từng cột bit nhị phân để hiểu tận gốc):</b></p>
      <ul>
        <li>Từ <code>X + 13 = 34</code>, thực hiện phép trừ tìm số hạng chưa biết: <code>X = 34 − 13 = 21</code>.</li>
        <li>Kiểm tra cấu tạo 5 cột nhị phân <code>(16, 8, 4, 2, 1)</code> của cả bốn con số để thấy không có mâu thuẫn ẩn (vì trong bài toán tổng quát, điều kiện để tồn tại nghiệm là mọi bit 1 của kết quả <code>AND</code> phải nằm trong <code>Y</code>, và mọi bit 1 của <code>Y</code> phải nằm trong kết quả <code>OR</code>):
          <br/>– Hằng số <code>13 = 0 × 16 + 1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = 01101<sub>2</sub></code>;
          <br/>– Kết quả <code>AND</code> là <code>5 = 00101<sub>2</sub></code> (các bit 1 ở hàng 4, 1 đều nằm gọn trong <code>13</code> ✓);
          <br/>– Kết quả <code>OR</code> là <code>29 = 16 + 8 + 4 + 1 = 11101<sub>2</sub></code> (chứa trọn các bit 1 của <code>13</code> ✓);
          <br/>– Số bí mật <code>X = 21 = 16 + 4 + 1 = 10101<sub>2</sub></code>.</li>
      </ul>
      <p>✅ <b>Chốt Bước 3:</b> Số bí mật duy nhất thỏa mãn cả hai phương trình bit là <code>X = 21</code> (nhị phân <code>10101<sub>2</sub></code>).</p>

      <p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đặt thẳng cột <code>X = 10101<sub>2</sub></code> với <code>13 = 01101<sub>2</sub></code> để chạy lại hai phép toán của hệ thống khóa mật mã: phép thứ nhất <code>10101<sub>2</sub> AND 01101<sub>2</sub> = 00101<sub>2</sub> = 4 + 1 = 5</code> (khớp khít <code>5</code> ✓); phép thứ hai <code>10101<sub>2</sub> OR 01101<sub>2</sub> = 11101<sub>2</sub> = 16 + 8 + 4 + 1 = 29</code> (khớp khít <code>29</code> ✓). Vậy giá trị thập phân của số bí mật <code>X</code> là <b>21</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Bước 1 (Giải mã trực tiếp từng cột bit — Cầu nối tuyệt đẹp với Sơ đồ Venn hai tập hợp!):</b> Ta hoàn toàn có thể tìm từng bit của <code>X</code> mà không cần thuộc đẳng thức cộng! Hãy đổi ba số đề bài cho sang tổng các quả cân nhị phân <code>{16, 8, 4, 2, 1}</code> và xem mỗi số như <b>một tập hợp các quả cân</b>:</p>
      <ul>
        <li>Số đã biết <code>13 = 8 + 4 + 1</code> ⇒ Tập quả cân của <code>13</code> là <code>B = {8, 4, 1}</code> (tức mã <code>01101<sub>2</sub></code>).</li>
        <li>Phép <code>X AND 13 = 5 = 4 + 1</code> chính là <b>phần giao</b> <code>A ∩ B = {4, 1}</code> (những quả cân mà <code>X</code> và <code>13</code> <i>cùng có chung</i>).</li>
        <li>Phép <code>X OR 13 = 29 = 16 + 8 + 4 + 1</code> chính là <b>phần hợp</b> <code>A ∪ B = {16, 8, 4, 1}</code> (tất cả những quả cân có mặt ở ít nhất một trong hai số).</li>
      </ul>
      <p><b>Bước 2 (Khôi phục tập hợp quả cân <code>A</code> của số bí mật <code>X</code> từ giao và hợp):</b> Một phần tử của tập <code>A</code> chỉ gồm hai phần rời nhau: phần nằm chung với <code>B</code> và phần nằm ngoài <code>B</code>!</p>
      <ul>
        <li><b>Phần của <code>X</code> nằm chung với <code>13</code>:</b> chính là phần giao <code>A ∩ B = {4, 1}</code> (nhờ đây ta biết chắc <code>X</code> có quả <code>4, 1</code> và <b>không có</b> quả <code>8</code>!).</li>
        <li><b>Phần của <code>X</code> nằm ngoài <code>13</code>:</b> lấy phần hợp <code>{16, 8, 4, 1}</code> bỏ đi trọn tập <code>B = {8, 4, 1}</code>, còn lại đúng quả cân <code>{16}</code> (quả <code>16</code> không có trong <code>13</code> mà lại xuất hiện trong hợp, nên bắt buộc phải do <code>X</code> mang tới!).</li>
      </ul>
      <div class="math-block">Tập quả cân nhị phân của X = {4, 1} ∪ {16} = {16, 4, 1}<br/>⇒ Giá trị thập phân X = 16 + 4 + 1 = 21</div>
      <p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn thấy sự thống nhất kỳ diệu giữa các chuyên đề Lớp 6 chưa: công thức <code>X + Y = (X AND Y) + (X OR Y)</code> ở Cách 1 chính là phiên bản nhị phân của công thức Sơ đồ Venn <code>|A| + |B| = |A ∩ B| + |A ∪ B|</code> ở Chuyên đề 03! Cả hai phương pháp đều dẫn tới đáp số duy nhất <b>21</b>.</p>
    `
  });
})();
