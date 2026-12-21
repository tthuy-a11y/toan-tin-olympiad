/* ==========================================================================
   CHUYÊN ĐỀ SÂU LỚP 8 & LỚP 9: Ý TƯỞNG GIẢI, PHÁT TRIỂN TƯ DUY & ĐỀ SỐ 2
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.ENRICH_G8_G9 = {
    // =========================================================================
    // LỚP 8 (301 -> 306)
    // =========================================================================
    301: {
      thinkingHtml: `
        <ol>
          <li><b>Bản chất chữ số tận cùng:</b> Tìm chữ số hàng đơn vị chính là tìm <b>số dư khi chia cho 10</b> (<code>mod 10</code>).</li>
          <li><b>Tính tuần hoàn hữu hạn (Pigeonhole):</b> Vì chỉ có 10 số dư <code>0..9</code>, dãy lũy thừa <span class="m-inline">a¹, a², a³... (mod m)</span> bắt buộc lặp lại tuần hoàn! Với <code>mod 10</code>, chu kỳ dài tối đa <code>4</code> nhịp.</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Định lý Euler tổng quát (Lớp 9 – Chuyên):</b> Với mọi <code>a</code> nguyên tố cùng nhau với <code>m</code>, ta luôn có <span class="m-inline">a<sup>φ(m)</sup> ≡ 1 (mod m)</span> (ví dụ <code>m = 9 ⇒ φ(9) = 6</code> nên chu kỳ chia hết cho 6; <code>m = 100 ⇒ φ(100) = 40</code> giúp tìm 2 chữ số tận cùng cực nhanh!).</p>
      `,
      vizGuideHtml: `Kéo thanh trượt số mũ <code>k</code> ở khung bên phải từ 1 đến 24 để xem 3 cột chu kỳ nhảy đồng bộ cứ sau mỗi 4 bước, rồi bấm <b>⚡ Đặt k = 2026</b>.`,
      exam2: {
        title: 'Đề 2 (HSG Lớp 8–9 & AMC 10): Tìm Số Dư Của Lũy Thừa Bậc Lớn Khi Chia Cho 9',
        exam: 'Đề thi HSG Lớp 8–9 & AMC 10',
        statementHtml: `
          <p>Tìm <b>số dư</b> khi chia tổng lũy thừa sau đây cho <b>9</b>:</p>
          <div class="math-block">B = 2<sup>2026</sup> + 5<sup>2026</sup></div>
        `,
        answerPlaceholder: 'Nhập số dư từ 0 đến 8...',
        acceptedAnswers: ['2'],
        finalAnswerHtml: `Đáp số Đề 2: Chia cho 9 dư <b>2</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Tìm chu kỳ của cơ số 2 theo mod 9):</b> Ta có <span class="m-inline">2¹ ≡ 2, 2² ≡ 4, 2³ = 8 ≡ −1 (mod 9)</span> ⇒ Bình phương lên được <span class="m-inline">2⁶ ≡ (−1)² = 1 (mod 9)</span> (chu kỳ độ dài <code>6</code>).</p>
          <p><b>Bước 2 (Hạ bậc số mũ 2026 theo chu kỳ 6):</b> Chia <code>2026</code> cho <code>6</code> được <code>2026 = 6 × 337 + 4</code> (dư <code>4</code>). Do đó:</p>
          <ul>
            <li><span class="m-inline">2<sup>2026</sup> = (2⁶)<sup>337</sup> · 2⁴ ≡ 1 · 16 ≡ 7 (mod 9)</span>.</li>
            <li>Với <span class="m-inline">5<sup>2026</sup></span>: nhận xét cực đẹp <span class="m-inline">5 ≡ −4 = −2² (mod 9)</span>, nên <span class="m-inline">5<sup>2026</sup> ≡ (−2²)<sup>2026</sup> = 2<sup>4052</sup></span>. Mà <code>4052 = 6 × 675 + 2</code> (dư <code>2</code>) ⇒ <span class="m-inline">5<sup>2026</sup> ≡ 2² = 4 (mod 9)</span>.</li>
          </ul>
          <p><b>Bước 3:</b> Cộng lại: <span class="m-inline">B ≡ 7 + 4 = 11 ≡</span> <b>2 (mod 9)</b>.</p>
        `
      }
    },

    302: {
      thinkingHtml: `
        <ol>
          <li><b>Vấn đề của phương trình nghiệm nguyên:</b> Phương trình 1 dòng mà có tới 2 ẩn <code>x, y</code> thì giải thế nào? Với số thực có vô số nghiệm, nhưng với <b>số nguyên</b>, nếu đưa được về dạng <b><code>Tích A × B = Hằng số C</code></b> thì chỉ có hữu hạn ước số của <code>C</code>!</li>
          <li><b>Dấu hiệu dùng Nhân tử Simon (SFFT):</b> Hễ thấy hạng tử bậc hai <code>x·y</code> đi kèm bậc nhất <code>a·x + b·y</code>, hãy cộng thêm hằng số <code>a·b</code> vào hai vế để đóng ngoặc thành <code>(x + b)(y + a)</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Nhân tử Simon (SFFT) ★',
          title: 'Biến đổi đại số đưa về bài toán ước số của 36',
          bodyHtml: `
            <p><b>Bước 1 (Khử mẫu với x, y ∈ ℕ*):</b> Nhân cả hai vế của <span class="m-inline">${frac('1','x')} + ${frac('1','y')} = ${frac('1','6')}</span> với <code>6xy ≠ 0</code>:</p>
            <div class="math-block">6y + 6x = xy &nbsp;⇔&nbsp; xy − 6x − 6y = 0</div>
            <p><b>Bước 2 (Hoàn thành tích SFFT):</b> Nhóm <code>x(y − 6) − 6y</code>, ta thấy thiếu số <code>+36</code> để tạo nhân tử chung <code>(y − 6)</code>. Cộng <code>36</code> vào cả hai vế:</p>
            <div class="math-block">x(y − 6) − 6(y − 6) = 36 &nbsp;⇔&nbsp; (x − 6)(y − 6) = 36</div>
            <p><b>Bước 3 (Loại trừ ước âm & Đếm ước dương):</b> Vì <code>x, y ≥ 1</code> nên <code>x − 6 ≥ −5</code> và <code>y − 6 ≥ −5</code>. Nếu cả hai thừa số đều âm thì tích tối đa chỉ bằng <code>(−5)(−5) = 25 &lt; 36</code> (vô lý). Vậy <code>x − 6</code> và <code>y − 6</code> phải là cặp ước nguyên dương của <span class="m-inline">36 = 2² · 3²</span>.</p>
            <p><b>Bước 4 (Kết luận):</b> Mỗi ước nguyên dương <code>d ∈ {1, 2, 3, 4, 6, 9, 12, 18, 36}</code> cho duy nhất 1 nghiệm <code>(6 + d, 6 + 36/d)</code> → Có tất cả <code>(2+1)(2+1) =</code> <b>9 cặp nghiệm</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Chặn miền bất đẳng thức',
          title: 'Phá tính đối xứng bằng giả sử x ≤ y (Chuẩn tự luận Chuyên Toán)',
          bodyHtml: `
            <p><b>Bước 1:</b> Do vai trò <code>x, y</code> bình đẳng, tạm xét các nghiệm thỏa <code>x ≤ y</code>. Khi đó <span class="m-inline">${frac('1','y')} ≤ ${frac('1','x')}</span>.</p>
            <p><b>Bước 2 (Chặn trên và chặn dưới cho x):</b></p>
            <ul>
              <li>Chặn dưới: <span class="m-inline">${frac('1','x')} &lt; ${frac('1','x')} + ${frac('1','y')} = ${frac('1','6')} ⇒ x &gt; 6</span>.</li>
              <li>Chặn trên: <span class="m-inline">${frac('1','6')} = ${frac('1','x')} + ${frac('1','y')} ≤ ${frac('1','x')} + ${frac('1','x')} = ${frac('2','x')} ⇒ x ≤ 12</span>.</li>
            </ul>
            <p><b>Bước 3:</b> Thử lần lượt <code>x ∈ {7, 8, 9, 10, 11, 12}</code> vào <span class="m-inline">y = ${frac('6x','x − 6')}</span>: thu được <code>(7,42), (8,24), (9,18), (10,15), (12,12)</code> (loại <code>x = 11</code>). Hoán vị 4 cặp đầu có <code>x ≠ y</code> ta được <code>5 + 4 =</code> <b>9 cặp</b>.</p>
          `
        },
        {
          tab: 'Cách 3: Trực giác Diện tích',
          title: 'Giải thích hình học cho hằng số 6² = 36',
          bodyHtml: `
            <p>Diện tích hình chữ nhật <code>x × y</code> bằng tổng hai dải biên chữ nhật <code>6 × x</code> và <code>6 × y</code>. Phần giao ở góc <code>6 × 6 = 36</code> bị tính hai lần, bù đúng vào phần lõi <code>(x − 6) × (y − 6)</code> chưa được phủ → Diện tích phần lõi nguyên dương luôn bằng <span class="m-inline">36 = 2² · 3²</span>, sinh ra đúng <span class="m-inline">(2+1)(2+1) = <b>9 cặp nghiệm</b></span>!</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Công thức tổng quát cho phương trình <span class="m-inline">1/x + 1/y = 1/n</span>:</b> Đưa về <span class="m-inline">(x − n)(y − n) = n²</span>, nên số cặp nghiệm nguyên dương luôn đúng bằng <b>số ước dương của <span class="m-inline">n²</span></b>! (Ví dụ <span class="m-inline">n = p₁<sup>a₁</sup>p₂<sup>a₂</sup> ⇒</span> có <span class="m-inline">(2a₁+1)(2a₂+1)</span> nghiệm — luôn là số lẻ vì có cặp đối xứng <code>x = y = 2n</code>!).</p>
      `,
      vizGuideHtml: `Bấm qua từng nút nghiệm <code>(7,42) .. (42,7)</code> ở mô hình bên phải: nhìn điểm sáng trượt dọc đường cong Hyperbol bên trái trong khi lõi xanh lá bên phải giữ nguyên diện tích 36!`,
      exam2: {
        title: 'Đề 2 (AMC 10 / AIME): Nhân Tử Simon Có Hệ Số Khác Nhau & Bẫy Lọc Nghiệm Dương',
        exam: 'AMC 10 & AIME',
        statementHtml: `
          <p>Có tất cả <b>bao nhiêu cặp số nguyên dương <code>(x, y)</code></b> thỏa mãn phương trình:</p>
          <div class="math-block">xy + 3x + 5y = 45</div>
        `,
        answerPlaceholder: 'Nhập số cặp nghiệm nguyên dương...',
        acceptedAnswers: ['4', '4 cap', '4 cặp'],
        finalAnswerHtml: `Đáp số Đề 2: <b>4 cặp nghiệm</b>: <code>(1, 7), (5, 3), (7, 2), (10, 1)</code>.`,
        solutionHtml: `
          <p><b>Bước 1 (Áp dụng SFFT):</b> Nhóm <code>x(y + 3) + 5y = 45</code>. Cộng <code>5 × 3 = 15</code> vào cả hai vế:</p>
          <div class="math-block">x(y + 3) + 5(y + 3) = 45 + 15 &nbsp;⇔&nbsp; (x + 5)(y + 3) = 60</div>
          <p><b>Bước 2 (Chặn điều kiện nguyên dương — Bước quyết định tránh bẫy!):</b> Vì <code>x ≥ 1</code> và <code>y ≥ 1</code> nên ta bắt buộc phải có đồng thời:</p>
          <div class="math-block">x + 5 ≥ 6 &nbsp;&nbsp;và&nbsp;&nbsp; y + 3 ≥ 4 ⇔ ${frac('60', 'x + 5')} ≥ 4 ⇔ x + 5 ≤ 15</div>
          <p><b>Bước 3 (Liệt kê ước của 60 trong đoạn [6, 15]):</b> Các ước của 60 thuộc đoạn <code>[6, 15]</code> chỉ có 4 số là <b>6, 10, 12, 15</b>, cho tương ứng 4 nghiệm: <code>(1, 7), (5, 3), (7, 2), (10, 1)</code>!</p>
        `
      }
    },

    303: {
      thinkingHtml: `
        <ol>
          <li><b>Tại sao bài toán Cevian cắt nhau lại khó nếu kẻ đường song song?</b> Vì kẻ đường phụ song song phải tự mò vị trí kẻ. Ngược lại, <b>Mass Points (Trọng tâm khối lượng)</b> biến mọi bài giao điểm Cevian thành bài toán cân đòn bẩy vật lý lớp 7 hoàn toàn cơ học!</li>
          <li><b>Đối ngẫu vàng giữa Khối lượng và Diện tích:</b> Khi đặt các quả nặng <span class="m-inline">m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub></span> cân bằng tại giao điểm <code>P</code>, diện tích 3 tam giác con đối diện với 3 đỉnh A, B, C luôn tỉ lệ thuận chính xác với 3 quả nặng đó: <span class="m-inline">S(PBC) : S(PCA) : S(PAB) = m<sub>A</sub> : m<sub>B</sub> : m<sub>C</sub></span>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Chú ý khi thi tự luận Việt Nam vs. Thi Mỹ:</b> Ở kỳ thi Mỹ (AMC/AIME), Mass Points cho đáp số nhanh vô địch trong 20 giây. Khi trình bày bài thi tự luận ở Việt Nam, học sinh dùng Mass Points ngoài nháp để biết ngay tỉ số <code>9 : 1</code>, rồi chép vào bài thi bằng 3 dòng <b>Định lý Menelaus</b> hoặc <b>Bổ đề Tỉ số Diện tích</b> (Cách 2 & 3) — vừa nhanh vừa được trọn điểm chuẩn chương trình!</p>
      `,
      vizGuideHtml: `Thay đổi 2 thanh trượt tỉ số <code>BD:DC</code> và <code>AE:EC</code> ở mô hình bên phải: quan sát 3 quả nặng tím tại đỉnh <code>A, B, C</code> tự cập nhật và chia 120 cm² thành 3 miền tương ứng!`,
      exam2: {
        title: 'Đề 2 (AIME & Định Lý Ceva): Tìm Tỉ Số Chia Cạnh Thứ Ba Khi Nối Tia CP',
        exam: 'AIME & Đề HSG Lớp 8–9',
        statementHtml: `
          <p>Giữ nguyên cấu hình Đề 1: Tam giác <code>ABC</code> có <code>BD : DC = 1 : 2</code> trên cạnh <code>BC</code>, <code>AE : EC = 3 : 1</code> trên cạnh <code>AC</code>, hai đoạn <code>AD</code> và <code>BE</code> cắt nhau tại <code>P</code>. Kéo dài tia <code>CP</code> cắt cạnh <code>AB</code> tại <code>F</code>. Tính giá trị tỉ số <span class="m-inline">${frac('AF', 'FB')}</span>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị tỉ số AF/FB...',
        acceptedAnswers: ['6', '6/1', '6:1'],
        finalAnswerHtml: `Đáp số Đề 2: <b>AF / FB = 6</b> (hay <code>AF : FB = 6 : 1</code>).`,
        solutionHtml: `
          <p><b>Cách 1 (Định lý Ceva 1 dòng):</b> Ba đường đồng quy <code>AD, BE, CF</code> tại <code>P</code> thỏa mãn Định lý Ceva:</p>
          <div class="math-block">${frac('AF','FB')} · ${frac('BD','DC')} · ${frac('CE','EA')} = 1 &nbsp;⇔&nbsp; ${frac('AF','FB')} · ${frac('1','2')} · ${frac('1','3')} = 1 &nbsp;⇒&nbsp; ${frac('AF','FB')} = <b>6</b></div>
          <p><b>Cách 2 (Mass Points từ Đề 1):</b> Đã có quả nặng <span class="m-inline">m<sub>A</sub> = 1</span> và <span class="m-inline">m<sub>B</sub> = 6</span>. Vì tia <code>CP</code> đi qua tâm khối lượng <code>P</code> nên cạnh <code>AB</code> cân bằng tại <code>F</code>: <span class="m-inline">AF : FB = m<sub>B</sub> : m<sub>A</sub> = 6 : 1</span>!</p>
        `
      }
    },

    304: {
      thinkingHtml: `
        <ol>
          <li><b>Dấu hiệu dùng Xác suất Hình học:</b> Khi các biến ngẫu nhiên nhận <b>giá trị thực liên tục</b> (thời điểm bất kỳ trên đồng hồ, điểm cắt bất kỳ trên đoạn dây) — ta không thể "đếm số trường hợp" rời rạc mà phải chuyển sang <b>tỉ số Độ dài / Diện tích / Thể tích</b>!</li>
          <li><b>Quy trình 3 bước chuẩn:</b> (1) Mỗi biến độc lập là 1 trục tọa độ → dựng miền Không gian mẫu Ω; (2) Viết bất phương trình điều kiện biến cố; (3) Tính tỉ số diện tích miền thỏa mãn chia diện tích Ω.</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng lên 3 biến có tổng cố định (Bài toán Bẻ que thành Tam giác nổi tiếng của AMC 10):</b> Bẻ ngẫu nhiên 1 chiếc que thành 3 đoạn <code>x, y, 1−x−y</code>; xác suất ghép được thành tam giác (mỗi đoạn <code>&lt; 1/2</code>) chính là diện tích tam giác nối 3 trung điểm của tam giác đều mẫu, bằng đúng <b>1/4</b>!</p>
      `,
      vizGuideHtml: `Kéo thanh thời gian chờ <code>w</code> và bấm <b>🎲 Bắn 600 điểm hẹn</b> trên hình vuông bên phải để thấy sự hội tụ của xác suất thực nghiệm về tỉ số diện tích hình học!`,
      exam2: {
        title: 'Đề 2 (AMC 10): Xác Suất Tổng Hai Số Thực Ngẫu Nhiên Vượt Ngưỡng',
        exam: 'AMC 10B',
        statementHtml: `
          <p>Chọn ngẫu nhiên và độc lập hai số thực <code>x</code> và <code>y</code> trong đoạn <code>[0, 6]</code>. Tính xác suất để tổng của chúng thỏa mãn <b><code>x + y ≥ 4</code></b> (nhập phân số tối giản <code>a/b</code>).</p>
        `,
        answerPlaceholder: 'Nhập phân số tối giản (ví dụ: 7/9)...',
        acceptedAnswers: ['7/9'],
        finalAnswerHtml: `Đáp số Đề 2: <b>7/9</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Dựng không gian mẫu):</b> Mọi cặp <code>(x, y)</code> với <code>0 ≤ x, y ≤ 6</code> tạo thành hình vuông cạnh <code>6</code> trên hệ trục <code>Oxy</code>, có diện tích <span class="m-inline">S<sub>Ω</sub> = 6 × 6 = 36</span>.</p>
          <p><b>Bước 2 (Tính diện tích miền phần bù vi phạm x + y &lt; 4):</b> Đường thẳng <code>x + y = 4</code> cắt trục hoành tại <code>(4, 0)</code> và trục tung tại <code>(0, 4)</code>. Miền <code>x ≥ 0, y ≥ 0, x + y &lt; 4</code> là một tam giác vuông góc tọa độ có diện tích:</p>
          <div class="math-block">S<sub>bù</sub> = ${frac('1', '2')} × 4 × 4 = 8</div>
          <p><b>Bước 3:</b> Xác suất cần tìm là <span class="m-inline">P = 1 − ${frac('8','36')} = ${frac('28','36')} =</span> <b>7/9</b>.</p>
        `
      }
    },

    305: {
      thinkingHtml: `
        <ol>
          <li><b>Nguyên tắc sống còn khi làm Bất đẳng thức:</b> <i>"Chưa tìm được Điểm rơi (giá trị dấu bằng xảy ra) thì chưa được phép đặt bút áp dụng AM-GM hay Cauchy-Schwarz!"</i>.</li>
          <li><b>Cách nhẩm Điểm rơi:</b> Với biểu thức đối xứng thì điểm rơi ở <code>x = y</code>; nhưng ở đây hệ số lệch (<code>4/x</code> và <code>9/y</code>), trực giác đạo hàm/tỉ lệ báo ngay <span class="m-inline">√4 : √9 = 2 : 3</span> ⇒ dự đoán <code>x = 2, y = 3</code> rồi mới tách ghép xoay quanh điểm đó!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cauchy-Schwarz (Titu) ★',
          title: 'Áp dụng Bổ đề Titu (Engel) xử lý trọn gói phân thức lệch hệ số',
          bodyHtml: `
            <p><b>Bước 1 (Phát biểu bổ đề):</b> Với mọi số thực <code>a, b</code> và các mẫu số dương <code>x, y &gt; 0</code>, ta luôn có <span class="m-inline">${frac('a²','x')} + ${frac('b²','y')} ≥ ${frac('(a + b)²','x + y')}</span> <i>(chứng minh dễ dàng bằng nhân chéo tương đương <span class="m-inline">(ay − bx)² ≥ 0</span>)</i>.</p>
            <p><b>Bước 2 (Áp dụng với a = 2, b = 3):</b></p>
            <div class="math-block">P = ${frac('2²', 'x')} + ${frac('3²', 'y')} ≥ ${frac('(2 + 3)²', 'x + y')} = ${frac('25', '5')} = 5</div>
            <p><b>Bước 3 (Kiểm tra điều kiện dấu bằng):</b> Đẳng thức xảy ra khi và chỉ khi <span class="m-inline">${frac('2','x')} = ${frac('3','y')}</span> và <code>x + y = 5</code> ⇔ <b>x = 2, y = 3</b> (thỏa mãn <code>x, y &gt; 0</code>). Kết luận: <code>min P = 5</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tách ghép AM-GM',
          title: 'Kỹ thuật cân bằng hệ số theo Điểm rơi dự đoán (x=2, y=3)',
          bodyHtml: `
            <p><b>Bước 1 (Tìm hệ số ghép cặp):</b> Ta muốn dùng AM-GM dạng <span class="m-inline">${frac('4','x')} + k·x ≥ 2√(4k)</span> sao cho dấu <code>"="</code> xảy ra đúng tại <code>x = 2</code>. Muốn vậy cần <span class="m-inline">${frac('4','2')} = k · 2 ⇒ k = 1</span>! Tương tự cho <code>y = 3</code>: <span class="m-inline">${frac('9','3')} = m · 3 ⇒ m = 1</span>!</p>
            <p><b>Bước 2 (Cộng và đánh giá):</b></p>
            <div class="math-block">P = (${frac('4','x')} + x) + (${frac('9','y')} + y) − (x + y) ≥ 2√(${frac('4','x')}·x) + 2√(${frac('9','y')}·y) − 5 = 4 + 6 − 5 = 5</div>
            <p><b>Bước 3:</b> Dấu <code>"="</code> đồng thời xảy ra tại <code>x = 2, y = 3</code>. Vậy <code>min P = 5</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Hiệu bình phương',
          title: 'Khử biến y = 5 − x đưa về phân thức không âm (Chắc chắn 100%)',
          bodyHtml: `
            <p><b>Bước 1:</b> Từ <code>x + y = 5</code> và <code>x, y &gt; 0</code> suy ra <code>y = 5 − x</code> với <code>0 &lt; x &lt; 5</code>.</p>
            <p><b>Bước 2:</b> Sau khi thử vài giá trị trên đồ thị đoán được GTNN là <code>5</code>, ta xét hiệu:</p>
            <div class="math-block">P − 5 = ${frac('4','x')} + ${frac('9','5 − x')} − 5 = ${frac('20 − 4x + 9x − 25x + 5x²','x(5 − x)')} = ${frac('5(x² − 4x + 4)','x(5 − x)')} = ${frac('5(x − 2)²','x(5 − x)')}</div>
            <p><b>Bước 3:</b> Vì <span class="m-inline">5(x − 2)² ≥ 0</span> và <span class="m-inline">x(5 − x) &gt; 0</span> với mọi <code>x ∈ (0, 5)</code>, suy ra <code>P − 5 ≥ 0 ⇔ P ≥ 5</code>. Đẳng thức tại <code>x = 2, y = 3</code>.</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Hai dạng "Chọn điểm rơi" trong đề thi vào 10 Chuyên:</b> (1) <i>Điểm rơi lệch do hệ số khác nhau</i> (như Đề 1); (2) <i>Điểm rơi bị ép tại biên</i> khi miền xác định chặn không cho đạt cực trị tự do (như Đề 2 ngay dưới đây!).</p>
      `,
      vizGuideHtml: `Bấm nút <b>⚠ Thử x = y = 2.5</b> rồi bấm <b>★ Điểm rơi (2, 3)</b> ở mô hình bên phải để thấy sự chênh lệch giữa điểm đối xứng <code>5.20</code>, đáy thật <code>5.00</code> và cận dưới ảo <code>4.80</code>.`,
      exam2: {
        title: 'Đề 2 (Thi vào 10 Chuyên Toán): Chọn Điểm Rơi Bị Ép Tại Biên x ≥ 3',
        exam: 'Đề thi vào 10 Chuyên Toán',
        statementHtml: `
          <p>Cho số thực <b><code>x ≥ 3</code></b>. Tìm <b>giá trị nhỏ nhất</b> của biểu thức:</p>
          <div class="math-block">Q = 4x + ${frac('9', 'x')}</div>
        `,
        answerPlaceholder: 'Nhập giá trị nhỏ nhất của Q...',
        acceptedAnswers: ['15', '15.0'],
        finalAnswerHtml: `Đáp số Đề 2: <b>min Q = 15</b> (đạt tại biên <code>x = 3</code> — không phải 12!).`,
        solutionHtml: `
          <p><b>⚠ Phát hiện bẫy:</b> Nếu dùng Cauchy trực tiếp <span class="m-inline">4x + ${frac('9','x')} ≥ 2√36 = 12</span> là <b>SAI</b> vì dấu <code>"="</code> đòi hỏi <span class="m-inline">4x = ${frac('9','x')} ⇔ x = 1.5 &lt; 3</span> (vi phạm điều kiện <code>x ≥ 3</code>)!</p>
          <p><b>Bước 1 (Xác định điểm rơi tại biên x = 3):</b> Khi <code>x</code> tăng xa khỏi 1.5, hàm số đồng biến đi lên nên cực tiểu nằm ngay tại biên <b><code>x = 3</code></b>.</p>
          <p><b>Bước 2 (Tách hệ số của 4x để khớp dấu bằng tại x = 3):</b> Tại <code>x = 3</code>, ta có <span class="m-inline">${frac('9','x')} = ${frac('9','3')} = 3</span>, vừa khéo bằng chính <code>1·x</code>! Vậy tách <code>4x = x + 3x</code>:</p>
          <div class="math-block">Q = (x + ${frac('9', 'x')}) + 3x</div>
          <p><b>Bước 3 (Đánh giá đồng bộ dấu bằng tại x = 3):</b></p>
          <ul>
            <li>Theo AM-GM: <span class="m-inline">x + ${frac('9','x')} ≥ 2√(x · ${frac('9','x')}) = 6</span> (dấu <code>"="</code> tại <code>x = 3</code>).</li>
            <li>Theo giả thiết biên: <span class="m-inline">3x ≥ 3 × 3 = 9</span> (dấu <code>"="</code> tại <code>x = 3</code>).</li>
          </ul>
          <p>Cộng lại: <code>Q ≥ 6 + 9 =</code> <b>15</b>, đạt được khi và chỉ khi <code>x = 3</code>!</p>
        `
      }
    },

    306: {
      thinkingHtml: `
        <ol>
          <li><b>Nguyên lý Trò chơi thông tin hoàn hảo (Zermelo):</b> Trong trò chơi luân phiên không có yếu tố may rủi, mọi trạng thái đều thuộc đúng 1 trong 2 nhóm: <b>Vị trí Thắng (W)</b> — có ít nhất 1 nước đi dẫn đối thủ vào L; hoặc <b>Vị trí Thua (L)</b> — mọi nước đi hợp lệ đều dẫn đối thủ vào W!</li>
          <li><b>Cách tìm chiến thuật:</b> Đừng nghĩ từ con số <code>2026</code> đi xuống! Hãy viết nhãn <code>0, 1, 2, 3, 4, 5, 6...</code> từ <b>đích 0 đi ngược lên</b> để phát hiện chu kỳ các mốc tử huyệt <code>L</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Ba chiến thuật bất bại kinh điển trong Trò chơi Toán học:</b> (1) <i>Bù đồng dư</i> <code>k → (m+1)−k</code> (như Đề 1); (2) <i>Bắt chước đối xứng</i> qua tâm bàn tròn hoặc giữa 2 đống sỏi bằng nhau (như Đề 2); (3) <i>Cân bằng tổng XOR</i> trong trò chơi Nim tổng quát!</p>
      `,
      vizGuideHtml: `Hãy chơi thử 1 ván trực tiếp với AI trên bàn 21 viên sỏi ở khung bên phải: nếu bước đầu bạn bấm <b>Bốc 1 ★</b> (đẩy AI vào ô đỏ 20), sau đó AI bốc <code>k</code> bạn chỉ việc bốc <code>5 − k</code> là thắng 100%!`,
      exam2: {
        title: 'Đề 2 (AMC 10 & Chuyên Tin): Trò Chơi Nim Hai Đống Sỏi & Chiến Thuật Phản Chiếu',
        exam: 'AMC 10 & Đề thi vào 10 Chuyên Tin',
        statementHtml: `
          <p>Trên bàn có <b>2 đống sỏi</b>: Đống 1 có <b>15 viên</b> và Đống 2 có <b>9 viên</b>. An và Bình đi luân phiên, <b>An đi trước</b>. Mỗi lượt, người chơi chọn <b>1 trong 2 đống</b> và bốc đi bao nhiêu viên sỏi tùy ý (tối thiểu 1 viên) từ đống đó. Ai bốc được viên sỏi cuối cùng trên bàn là người thắng. Để chắc chắn thắng, ở nước đầu tiên An phải bốc <b>bao nhiêu viên sỏi từ Đống 1</b>?</p>
        `,
        answerPlaceholder: 'Nhập số viên sỏi bốc từ Đống 1...',
        acceptedAnswers: ['6', '6 vien', '6 viên'],
        finalAnswerHtml: `Đáp số Đề 2: Bốc <b>6 viên</b> từ Đống 1 (đưa hai đống về thế cân bằng đối xứng <code>(9, 9)</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Tìm trạng thái Thua L-Position bằng tính đối xứng):</b> Trạng thái kết thúc là <code>(0, 0)</code>. Xét mọi trạng thái hai đống bằng nhau <b><code>(m, m)</code></b>: người đi ở trạng thái <code>(m, m)</code> bắt buộc làm lệch một đống thành <code>(m', m)</code> với <code>m' &lt; m</code>, và đối thủ luôn có thể khôi phục lại trạng thái cân bằng <code>(m', m')</code>! Vậy mọi cặp <code>(m, m)</code> đều là <b>Tử huyệt (L-Position)</b>!</p>
          <p><b>Bước 2 (Nước đi quyết định của An):</b> Ban đầu bàn cờ đang ở <code>(15, 9)</code> (hai đống lệch nhau). An chỉ cần bốc <code>15 − 9 =</code> <b>6 viên</b> ở Đống 1 để ép bàn cờ về tử huyệt <code>(9, 9)</code>!</p>
          <p><b>Bước 3 (Chiến thuật Bắt chước / Mirroring):</b> Từ đó về sau, hễ Bình bốc <code>k</code> viên ở đống nào thì An bốc đúng <code>k</code> viên ở đống còn lại. Vì số sỏi giảm nghiêm ngặt và An luôn trả lại cặp bằng nhau nên chắc chắn Bình là người hết sỏi và An bốc viên cuối đưa về <code>(0, 0)</code>!</p>
        `
      }
    },

    // =========================================================================
    // LỚP 9 (401 -> 406)
    // =========================================================================
    401: {
      thinkingHtml: `
        <ol>
          <li><b>Tại sao không giải công thức nghiệm rồi mũ 4 lên?</b> Vì khai triển <span class="m-inline">(2 + √3)⁴ + (2 − √3)⁴</span> bằng nhị thức dễ nhầm hệ số, và hoàn toàn bế tắc nếu gặp phương trình bậc ba hoặc bậc mũ cao như <span class="m-inline">S₆, S₇</span>!</li>
          <li><b>Hai con đường chính thống:</b> Với mũ chẵn <code>2, 4, 8</code> dùng bình phương liên tiếp Viète; với mũ bất kỳ (đặc biệt mũ lẻ <code>3, 5, 7</code>) dùng <b>công thức truy hồi tuyến tính Newton</b> rút trực tiếp từ chính phương trình gốc!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Định lý Tổng Newton tổng quát:</b> Nếu <span class="m-inline">x₁, x₂</span> là nghiệm của <span class="m-inline">x² − px + q = 0</span> thì dãy <span class="m-inline">Sₙ = x₁ⁿ + x₂ⁿ</span> luôn thỏa mãn <span class="m-inline">Sₙ = p·Sₙ₋₁ − q·Sₙ₋₂</span> với <span class="m-inline">S₀ = 2, S₁ = p</span>. Nếu <code>p, q</code> là số nguyên thì <span class="m-inline">Sₙ</span> <b>luôn là số nguyên với mọi n ∈ ℕ</b> dù các nghiệm là số vô tỉ!</p>
      `,
      vizGuideHtml: `Kéo thanh trượt bậc <code>n</code> từ 1 đến 6 ở khung bên phải: quan sát <span class="m-inline">x₂ⁿ</span> tiệm cận nhanh về 0 khiến <span class="m-inline">x₁ⁿ = (2+√3)ⁿ</span> ngày càng tiến sát sạt tới số nguyên <span class="m-inline">Sₙ</span>!`,
      exam2: {
        title: 'Đề 2 (AIME & Chuyên Toán): Tính Tổng Lũy Thừa Bậc Lẻ S₅ = x₁⁵ + x₂⁵',
        exam: 'AIME & Đề thi vào 10 Chuyên Toán',
        statementHtml: `
          <p>Gọi <span class="m-inline">x₁, x₂</span> là hai nghiệm của phương trình <span class="m-inline">x² − 4x + 1 = 0</span>. Tính giá trị chính xác của biểu thức bậc năm: <span class="m-inline">S₅ = x₁⁵ + x₂⁵</span>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị nguyên của S₅...',
        acceptedAnswers: ['724'],
        finalAnswerHtml: `Đáp số Đề 2: <b>724</b>.`,
        solutionHtml: `
          <p><b>Cách 1 (Truy hồi Newton — Siêu nhanh 10 giây):</b> Từ Đề 1 ta đã có dãy <span class="m-inline">Sₙ = 4Sₙ₋₁ − Sₙ₋₂</span> với <span class="m-inline">S₂ = 14, S₃ = 52, S₄ = 194</span>. Áp dụng thêm đúng 1 nhịp cho <code>n = 5</code>:</p>
          <div class="math-block">S₅ = 4 · S₄ − S₃ = 4 × 194 − 52 = 776 − 52 = <b>724</b></div>
          <p><b>Cách 2 (Ghép tích bậc 2 × bậc 3 chuẩn tự luận Viète):</b></p>
          <ul>
            <li><span class="m-inline">x₁² + x₂² = 14</span>; <span class="m-inline">x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) = 64 − 12 = 52</span>.</li>
            <li>Nhân hai ngoặc: <span class="m-inline">(x₁² + x₂²)(x₁³ + x₂³) = (x₁⁵ + x₂⁵) + x₁²x₂²(x₁ + x₂)</span>.</li>
            <li>Thay số: <span class="m-inline">14 × 52 = S₅ + 1² × 4 ⇒ S₅ = 728 − 4 =</span> <b>724</b>!</li>
          </ul>
        `
      }
    },

    402: {
      thinkingHtml: `
        <ol>
          <li><b>Quy tắc vàng của Hình học Đường tròn tiếp xúc:</b> <i>"Hễ hai đường tròn tiếp xúc nhau thì phải nối đoạn tâm <span class="m-inline">O₁O₂ = R₁ + R₂</span>; hễ đường tròn tiếp xúc tiếp tuyến thì phải hạ bán kính vuông góc xuống tiếp điểm!"</i></li>
          <li><b>Tạo tam giác vuông từ hình thang vuông:</b> Từ tâm đường tròn nhỏ hơn kẻ đường thẳng song song với mặt đất sang bán kính đường tròn lớn hơn → Xuất hiện ngay tam giác vuông có cạnh huyền <code>A + B</code> và cạnh góc vuông <code>A − B</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng chuỗi đường tròn Ford (Ford Circles):</b> Nếu tiếp tục chêm đường tròn nhỏ thứ tư <span class="m-inline">r₂</span> vào khe giữa <span class="m-inline">R₁ = 9</span> và <span class="m-inline">r = 36/25</span>, ta vẫn chỉ việc cộng căn nghịch đảo: <span class="m-inline">1/√r₂ = 1/3 + 5/6 = 7/6 ⇒ r₂ = 36/49</span>! Dãy các tiếp điểm trên trục số sinh ra cây phân số Farey nổi tiếng trong Lý thuyết số!</p>
      `,
      vizGuideHtml: `Kéo đổi bán kính <code>R₁</code> và <code>R₂</code> trên mô hình bên phải: viên bi xanh lá ở khe dưới tự động tính toán kích thước để luôn vừa chạm đất vừa chạm khít hai bánh xe!`,
      exam2: {
        title: 'Đề 2 (AMC 10 / AIME): Hai Bánh Xe Bán Kính 16 cm Và 9 cm',
        exam: 'AMC 10 & AIME',
        statementHtml: `
          <p>Hai đường tròn lớn có bán kính <b>R₁ = 16 cm</b> và <b>R₂ = 9 cm</b> tiếp xúc ngoài với nhau và cùng tiếp xúc với mặt đất nằm ngang <code>d</code>. Một đường tròn nhỏ bán kính <code>r</code> tiếp xúc ngoài với cả hai đường tròn lớn và tiếp xúc với <code>d</code>. Nhập giá trị của <b>r</b> dưới dạng phân số tối giản <code>a/b</code>.</p>
        `,
        answerPlaceholder: 'Nhập phân số tối giản a/b (ví dụ: 144/49)...',
        acceptedAnswers: ['144/49'],
        finalAnswerHtml: `Đáp số Đề 2: <b>r = 144/49 cm</b> (Đoạn tiếp tuyến chung giữa hai bánh xe lớn dài <code>2√(16×9) = 24 cm</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Áp dụng bổ đề khoảng cách hai tiếp điểm trên mặt đất):</b> Khoảng cách giữa hai tiếp điểm của hai đường tròn tiếp xúc ngoài bán kính <code>A, B</code> là <span class="m-inline">2√(AB)</span>.</p>
          <p><b>Bước 2 (Cộng đoạn thẳng trên mặt đất d):</b> Gọi <code>T₁, T, T₂</code> lần lượt là tiếp điểm của <code>(R₁), (r), (R₂)</code> trên <code>d</code>. Vì <code>T</code> nằm giữa <code>T₁</code> và <code>T₂</code> nên:</p>
          <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 2√(16r) + 2√(9r) = 2√(16 × 9)</div>
          <p><b>Bước 3 (Giải tìm r):</b> Thu gọn hai vế cho 2: <span class="m-inline">4√r + 3√r = 12 ⇔ 7√r = 12 ⇔ √r = ${frac('12','7')} ⇒ r =</span> <b>144/49 cm</b>.</p>
        `
      }
    },

    403: {
      thinkingHtml: `
        <ol>
          <li><b>Dấu hiệu nhận biết bài Đệ quy Tổ hợp:</b> Đề bài yêu cầu đếm các dãy/cách lát gạch độ dài <code>n</code> thỏa mãn một ràng buộc cục bộ (như cấm <code>"11"</code>, bước 1 hoặc 2 bậc). Thay vì đếm trực tiếp ở <code>n = 10</code>, hãy gọi đáp số tổng quát là <code>F(n)</code> và tìm mối liên hệ giữa <code>F(n)</code> với <code>F(n−1), F(n−2)</code>!</li>
          <li><b>Kỹ thuật Phân hoạch theo phần tử cuối:</b> Chia tập hợp hợp lệ độ dài <code>n</code> thành các trường hợp rời nhau dựa vào ký tự cuối cùng (<code>0</code> hoặc <code>1</code>).</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng lên chuỗi nhị phân cấm <code>"111"</code> (3 số 1 liên tiếp):</b> Phân hoạch theo đuôi <code>"...0"</code>, <code>"...01"</code> và <code>"...011"</code> ta thu được ngay dãy <b>Tribonacci</b>: <span class="m-inline">T(n) = T(n−1) + T(n−2) + T(n−3)</span>!</p>
      `,
      vizGuideHtml: `Kéo thanh độ dài <code>n</code> từ 1 đến 10 ở khung bên phải để xem đồng thời cột tăng trưởng Fibonacci và danh sách các mã nhị phân mẫu sinh tự động bằng thuật toán quay lui (DFS).`,
      exam2: {
        title: 'Đề 2 (AMC 10 & USACO): Leo Cầu Thang 9 Bậc Có Bậc Thứ 5 Bị Hỏng',
        exam: 'AMC 10 & Tuyển sinh Chuyên Tin',
        statementHtml: `
          <p>Một cầu thang có <b>9 bậc</b> (đánh số từ <code>1</code> đến <code>9</code>). Xuất phát từ sàn nhà (bậc <code>0</code>), mỗi bước bạn có thể bước lên <b>1 bậc</b> hoặc bước gộp <b>2 bậc</b>. Tuy nhiên <b>bậc thứ 5 bị gãy</b> nên tuyệt đối không được đặt chân vào bậc 5. Hỏi có tất cả bao nhiêu cách leo lên tới bậc thứ <code>9</code>?</p>
        `,
        answerPlaceholder: 'Nhập tổng số cách leo cầu thang...',
        acceptedAnswers: ['15', '15 cach', '15 cách'],
        finalAnswerHtml: `Đáp số Đề 2: <b>15 cách</b>.`,
        solutionHtml: `
          <p><b>Cách 1 (Quy hoạch động mảng 1 chiều với ô cấm W[5] = 0):</b> Gọi <code>W(k)</code> là số cách leo tới bậc <code>k</code>. Ta có <code>W(k) = W(k−1) + W(k−2)</code> với <code>W(0) = 1, W(1) = 1</code>:</p>
          <ul>
            <li><code>W(2) = 2</code>; <code>W(3) = 3</code>; <code>W(4) = 5</code>.</li>
            <li><code>W(5) = 0</code> <i>(bậc gãy không được dẫm lên!)</i>.</li>
            <li><code>W(6) = W(5) + W(4) = 0 + 5 = 5</code>; <code>W(7) = W(6) + W(5) = 5 + 0 = 5</code>.</li>
            <li><code>W(8) = 5 + 5 = 10</code> ⇒ <code>W(9) = 10 + 5 =</code> <b>15 cách</b>!</li>
          </ul>
          <p><b>Cách 2 (Phân tích điểm thắt cổ chai — Nhẩm trong 10 giây):</b> Vì không được dẫm lên bậc 5 và mỗi bước tối đa 2 bậc, bạn <b>bắt buộc phải dẫm lên bậc 4 rồi nhảy 1 bước đôi qua đầu bậc 5 đáp xuống bậc 6</b>! Từ <code>0 → 4</code> có <code>5</code> cách; từ <code>6 → 9</code> (tương đương leo 3 bậc) có <code>3</code> cách ⇒ Theo quy tắc nhân có <code>5 × 3 =</code> <b>15 cách</b>!</p>
        `
      }
    },

    404: {
      thinkingHtml: `
        <ol>
          <li><b>Chiến lược giải Hình học Đường tròn Lớp 9 Chuyên:</b> Khi có tam giác nội tiếp <code>(O)</code> và trực tâm <code>H</code>, hãy kích hoạt ngay <b>"Bộ 3 Phản Xạ Tự Nhiên"</b>: (1) Đối xứng của <code>H</code> qua các cạnh nằm ngay trên <code>(O)</code>; (2) Đối xứng của <code>H</code> qua trung điểm cạnh chính là điểm đối xứng của đỉnh đối diện qua tâm <code>O</code> (đường kính <code>BK</code>!); (3) Phương tích của chân đường cao <code>D</code>: <span class="m-inline">DB · DC = DA · DH'</span>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Đồng dạng ΔBDH ~ ΔADC',
          title: 'Giải chi tiết từng bước bằng Tam giác đồng dạng & Pythagore',
          bodyHtml: `
            <p><b>Bước 1 (Tính chân đường cao D trên cạnh BC = 14):</b> Đặt <code>BD = x ⇒ DC = 14 − x</code>. Áp dụng định lý Pythagore cho hai tam giác vuông <code>ΔABD</code> và <code>ΔACD</code> chung cạnh <code>AD</code>:</p>
            <div class="math-block">13² − x² = AD² = 15² − (14 − x)² &nbsp;⇔&nbsp; 169 − x² = 225 − (196 − 28x + x²) &nbsp;⇔&nbsp; 28x = 140 ⇒ x = 5</div>
            <p>Vậy <code>BD = 5, DC = 9</code> và <span class="m-inline">AD = √(13² − 5²) = 12</span>.</p>
            <p><b>Bước 2 (Chứng minh tam giác đồng dạng tìm DH):</b> Gọi <code>BE ⊥ AC</code> cắt <code>AD</code> tại trực tâm <code>H</code>. Tứ giác <code>CDHE</code> có <code>∠CDH + ∠CEH = 90° + 90° = 180°</code> nên nội tiếp, hoặc xét góc phụ nhau: <code>∠BHD = 90° − ∠HBD = ∠ACD</code>.</p>
            <p>Xét <code>ΔBDH</code> và <code>ΔADC</code> có <code>∠BDH = ∠ADC = 90°</code> và <code>∠BHD = ∠ACD</code> ⇒ <code>ΔBDH ~ ΔADC (g.g)</code>:</p>
            <div class="math-block">${frac('DH','BD')} = ${frac('DC','AD')} &nbsp;⇒&nbsp; DH = ${frac('5 × 9','12')} = ${frac('15','4')} = 3.75</div>
            <p><b>Bước 3:</b> Độ dài <span class="m-inline">AH = AD − DH = 12 − 3.75 = <b>8.25 (= 33/4)</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Phương tích & Đối xứng ★',
          title: 'Chứng minh H\' đối xứng với H qua BC và áp dụng Phương tích',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh bổ đề đối xứng trực tâm):</b> Nối <code>BH'</code>. Vì tứ giác <code>ABH'C</code> nội tiếp <code>(O)</code> nên hai góc nội tiếp cùng chắn cung <code>CH'</code> bằng nhau: <code>∠H'BC = ∠H'AC = ∠DAC</code>.</p>
            <p>Mặt khác, trong các tam giác vuông có <code>∠DAC = 90° − ∠ACB = ∠HBC</code> (vì <code>BE ⊥ AC</code>). Suy ra <code>∠H'BC = ∠HBC</code>.</p>
            <p>Tam giác <code>HBH'</code> có đường thẳng <code>BC</code> vừa là phân giác góc <code>B</code> vừa vuông góc với <code>HH'</code> tại <code>D</code> nên cân tại <code>B</code> ⇒ <b><code>D</code> là trung điểm <code>HH'</code></b> (<code>DH = DH'</code>)!</p>
            <p><b>Bước 2 (Áp dụng Phương tích tại D):</b> Hai dây cung <code>BC</code> và <code>AH'</code> cắt nhau tại <code>D</code> nên <span class="m-inline">ΔADB ~ ΔCDH' ⇒ AD · DH' = BD · DC = 5 × 9 = 45</span>.</p>
            <p><b>Bước 3:</b> Thay <code>AD = 12</code> được <span class="m-inline">DH = DH' = ${frac('45','12')} = ${frac('15','4')} ⇒ AH = 12 − ${frac('15','4')} = <b>${frac('33','4')} = 8.25</b></span>.</p>
          `
        },
        {
          tab: 'Cách 3: Đường kính BK & Bất biến',
          title: 'Chứng minh hình bình hành AHCK giải trọn vẹn câu hỏi đỉnh A di động',
          bodyHtml: `
            <p><b>Bước 1 (Kẻ đường kính phụ):</b> Kẻ đường kính <code>BK</code> của đường tròn <code>(O)</code>.</p>
            <p><b>Bước 2 (Chứng minh tứ giác AHCK là hình bình hành):</b></p>
            <ul>
              <li>Do <code>BK</code> là đường kính nên góc nội tiếp <code>∠BCK = 90° ⇒ CK ⊥ BC</code>. Mà <code>AH ⊥ BC</code> ⇒ <b><code>AH ∥ CK</code></b> (1).</li>
              <li>Tương tự <code>∠BAK = 90° ⇒ AK ⊥ AB</code>. Mà <code>CH ⊥ AB</code> (<code>H</code> là trực tâm) ⇒ <b><code>AK ∥ CH</code></b> (2).</li>
            </ul>
            <p>Từ (1) và (2) suy ra <code>AHCK</code> là hình bình hành ⇒ <code>AH = CK</code>.</p>
            <p><b>Bước 3 (Liên hệ với khoảng cách cố định OM &amp; tính số trị):</b> Gọi <code>M</code> là trung điểm dây <code>BC</code>. Trong <code>ΔBCK</code>, <code>OM</code> là đường trung bình ⇒ <b><code>AH = CK = 2 · OM</code></b>. Với <code>ΔABC (13, 14, 15)</code> có diện tích <span class="m-inline">S = ½ · 14 · 12 = 84</span> ⇒ <span class="m-inline">R = ${frac('abc','4S')} = ${frac('13·14·15','336')} = ${frac('65','8')}</span> ⇒ <span class="m-inline">OM = √((65/8)² − 7²) = ${frac('33','8')} ⇒ AH = 2·OM = <b>${frac('33','4')} = 8.25</b></span> bất biến!</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Mở rộng Đường thẳng Euler & Đường tròn 9 điểm (Euler Circle):</b> Cũng từ hình bình hành <code>AHCK</code>, hai đường chéo <code>AC</code> và <code>HK</code> cắt nhau tại trung điểm mỗi đường; kết hợp trọng tâm <code>G</code> của <code>ΔABC</code> cũng là trọng tâm của <code>ΔOBK</code>... ta chứng minh được ngay <b>3 điểm <code>O, G, H</code> luôn thẳng hàng và <code>GH = 2·GO</code> (Đường thẳng Euler)</b>!</p>
      `,
      vizGuideHtml: `Nhấn giữ chuột vào đỉnh <b>A (kéo)</b> trên đường tròn ở khung bên phải và rê qua trái/phải: hình bình hành xanh đứt nét <code>AHCK</code> tịnh tiến nhịp nhàng giữ cho cạnh <code>AH</code> dài đúng bằng cạnh cố định <code>CK = 8.25</code>!`,
      exam2: {
        title: 'Đề 2 (AIME & Chuyên Toán): Tính Bán Kính Đường Tròn Ngoại Tiếp (O) Của Tam Giác 13–14–15',
        exam: 'AIME & Đề thi vào 10 Chuyên Toán',
        statementHtml: `
          <p>Cho tam giác <code>ABC</code> có độ dài ba cạnh <code>AB = 13, BC = 14, CA = 15</code> nội tiếp đường tròn <code>(O)</code> bán kính <code>R</code>. Hãy tính giá trị chính xác của bán kính <b>R</b> (nhập số thập phân hoặc phân số tối giản <code>a/b</code>).</p>
        `,
        answerPlaceholder: 'Nhập bán kính R (ví dụ: 65/8 hoặc 8.125)...',
        acceptedAnswers: ['65/8', '8.125', '8,125'],
        finalAnswerHtml: `Đáp số Đề 2: <b>R = 65/8 = 8.125</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Hạ đường cao AD ⊥ BC để tính độc lập AD = 12):</b> Vì <span class="m-inline">13² + 14² &gt; 15²</span> nên <code>ΔABC</code> có 3 góc nhọn, chân đường cao <code>D</code> nằm trên đoạn <code>BC</code>. Đặt <code>BD = x ⇒ DC = 14 − x</code>, theo định lý Pythagore: <span class="m-inline">13² − x² = AD² = 15² − (14 − x)² ⇒ 28x = 140 ⇒ x = 5</span>, suy ra <span class="m-inline">AD = √(13² − 5²) = 12</span>.</p>
          <p><b>Bước 2 (Kẻ đường kính AK = 2R &amp; Tam giác đồng dạng chuẩn tự luận Lớp 9):</b> Kẻ đường kính <b><code>AK = 2R</code></b> của đường tròn <code>(O)</code> và nối <code>KC</code>. Xét hai tam giác vuông <code>ΔABD</code> và <code>ΔAKC</code> có:<br/>
          • <span class="m-inline">∠ADB = ∠ACK = 90°</span> (góc nội tiếp <code>∠ACK</code> chắn nửa đường tròn đường kính <code>AK</code>);<br/>
          • <span class="m-inline">∠ABD = ∠AKC</span> (hai góc nội tiếp cùng chắn cung <code>AC</code>).<br/>
          Suy ra <code>ΔABD ~ ΔAKC (g.g)</code>:</p>
          <div class="math-block">${frac('AB', 'AK')} = ${frac('AD', 'AC')} &nbsp;⇒&nbsp; 2R = AK = ${frac('AB · AC', 'AD')} = ${frac('13 × 15', '12')} = ${frac('65', '4')} &nbsp;⇒&nbsp; R = <b>${frac('65', '8')} = 8.125</b></div>
        `
      }
    },

    405: {
      thinkingHtml: `
        <ol>
          <li><b>Tại sao phương trình mũ – đa thức <span class="m-inline">aˣ + C = y²</span> là "món tủ" của đề Chuyên?</b> Vì nó bắt học sinh phải phối hợp <b>2 vũ khí Số học mạnh nhất</b>: dùng <i>Số dư chính phương</i> để ép số mũ <code>x</code> thành số chẵn <code>2k</code>, sau đó dùng <i>Hiệu hai bình phương</i> <span class="m-inline">(y − aᵏ)(y + aᵏ) = C</span> để giải hữu hạn ước!</li>
          <li><b>Bảng số dư bình phương vàng cần thuộc lòng:</b>
            <br/>• <code>y² mod 3 ∈ {0, 1}</code> (không bao giờ dư 2);
            <br/>• <code>y² mod 4 ∈ {0, 1}</code> (không bao giờ dư 2, 3);
            <br/>• <code>y² mod 8 ∈ {0, 1, 4}</code>.</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Nguyên lý Kẹp Bình Phương (Square Squeeze):</b> Với biểu thức đa thức bậc hai như <span class="m-inline">n² + an + b = y²</span>, khi <code>n</code> đủ lớn nó luôn lọt vào khe hở giữa hai bình phương liên tiếp <span class="m-inline">(n + c)²</span> và <span class="m-inline">(n + c + 1)²</span> (hoặc nhân 4 đưa về hiệu hai bình phương <span class="m-inline">(2y)² − (2n + a)² = 4b − a²</span>)!</p>
      `,
      vizGuideHtml: `Kéo thanh <code>x</code> từ 0 đến 10 trên mô hình bên phải: tất cả các cột lẻ <code>x = 1, 3, 5, 7, 9</code> đều đỏ rực vì chia 3 dư 2, và từ <code>x = 10</code> trở đi bị kẹp cứng giữa hai bình phương liên tiếp!`,
      exam2: {
        title: 'Đề 2 (Thi vào 10 Chuyên Toán): Tìm Số Nguyên Dương Để Đa Thức Là Số Chính Phương',
        exam: 'Đề thi vào 10 Chuyên Toán',
        statementHtml: `
          <p>Tìm số nguyên dương <b>n</b> duy nhất sao cho giá trị của biểu thức <span class="m-inline">A = n² + 2n + 12</span> là một <b>số chính phương</b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị nguyên dương n...',
        acceptedAnswers: ['4', 'n=4'],
        finalAnswerHtml: `Đáp số Đề 2: <b>n = 4</b> (khi đó <code>A = 16 + 8 + 12 = 36 = 6²</code>).`,
        solutionHtml: `
          <p><b>Cách 1 (Đưa về Hiệu hai bình phương):</b> Đặt <span class="m-inline">n² + 2n + 12 = k²</span> (với <code>k ∈ ℕ*</code>). Tách hằng đẳng thức:</p>
          <div class="math-block">(n + 1)² + 11 = k² &nbsp;⇔&nbsp; k² − (n + 1)² = 11 &nbsp;⇔&nbsp; (k − n − 1)(k + n + 1) = 11</div>
          <p>Vì <code>n ≥ 1</code> nên <code>k + n + 1 &gt; k − n − 1</code> và <code>k + n + 1 &gt; 0</code>, suy ra cả hai thừa số đều nguyên dương. Do <code>11</code> là số nguyên tố nên chỉ có 1 trường hợp duy nhất: <code>k − n − 1 = 1</code> và <code>k + n + 1 = 11</code>. Trừ hai vế được <code>2(n + 1) = 10 ⇒</code> <b>n = 4</b> (và <code>k = 6</code>).</p>
          <p><b>Cách 2 (Kỹ thuật Kẹp giữa hai số chính phương liên tiếp):</b> Với <code>n &gt; 4</code> (tức <code>n ≥ 5 ⇒ 2n + 3 ≥ 13 &gt; 11</code>), ta luôn có:</p>
          <div class="math-block">(n + 1)² &lt; n² + 2n + 12 &lt; n² + 4n + 4 = (n + 2)²</div>
          <p>Nằm kẹp nghiêm ngặt giữa hai bình phương liên tiếp nên không thể là số chính phương! Thử <code>n ∈ {1, 2, 3, 4}</code> nhận duy nhất <b>n = 4</b>.</p>
        `
      }
    },

    406: {
      thinkingHtml: `
        <ol>
          <li><b>Cách thu gọn không gian trạng thái bằng Đối xứng:</b> Trên đồ thị nhiều đỉnh, trước khi lập hệ phương trình trạng thái, hãy gom các đỉnh có <b>vai trò đối xứng hoàn toàn</b> với điểm xuất phát thành 1 siêu trạng thái duy nhất! Ở đây <code>B</code> và <code>C</code> bình đẳng tuyệt đối so với <code>A</code>, nên đồ thị 3 đỉnh co lại chỉ còn 2 trạng thái: <code>{Ở A}</code> và <code>{Không ở A}</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy hoạch động Đối xứng ★',
          title: 'Truy hồi trạng thái aₖ = 2ᵏ⁻¹ − aₖ⁻¹ chi tiết từng giây',
          bodyHtml: `
            <p><b>Bước 1 (Định nghĩa biến trạng thái):</b> Tại mỗi giây có 2 lựa chọn đồng khả năng, nên sau <code>k</code> giây có tổng cộng <span class="m-inline">2<sup>k</sup></span> lộ trình. Gọi <span class="m-inline">a<sub>k</sub></span> là số lộ trình kết thúc tại <code>A</code> sau <code>k</code> giây; khi đó số lộ trình kết thúc tại <code>B</code> hoặc <code>C</code> là <span class="m-inline">b<sub>k</sub> = 2<sup>k</sup> − a<sub>k</sub></span>.</p>
            <p><b>Bước 2 (Thiết lập công thức chuyển trạng thái):</b> Để có mặt ở <code>A</code> tại giây thứ <code>k</code>, tại giây <code>k − 1</code> con bọ không thể đang ở <code>A</code> (vì bắt buộc phải nhảy đi), mà phải đang ở <code>B</code> hoặc <code>C</code>. Từ bất kỳ lộ trình nào đang ở <code>B</code> (hoặc <code>C</code>), có đúng <b>1</b> nhánh nhảy thẳng về <code>A</code> (nhánh kia nhảy sang <code>C</code> hoặc <code>B</code>). Do đó:</p>
            <div class="math-block">aₖ = bₖ₋₁ = 2<sup>k−1</sup> − aₖ₋₁ &nbsp;&nbsp;(với a₀ = 1)</div>
            <p><b>Bước 3 (Tính bảng Quy hoạch động từ k = 1 đến 6):</b></p>
            <ul>
              <li><code>k = 1: a₁ = 2⁰ − 1 = 0</code></li>
              <li><code>k = 2: a₂ = 2¹ − 0 = 2</code></li>
              <li><code>k = 3: a₃ = 2² − 2 = 2</code></li>
              <li><code>k = 4: a₄ = 2³ − 2 = 6</code></li>
              <li><code>k = 5: a₅ = 2⁴ − 6 = 10</code></li>
              <li><code>k = 6: a₆ = 2⁵ − 10 = 32 − 10 = 22</code></li>
            </ul>
            <p><b>Bước 4:</b> Xác suất cần tìm là <span class="m-inline">P₆ = ${frac('22','2⁶')} = ${frac('22','64')} = <b>${frac('11','32')}</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồng dư mod 3 + Tổ hợp',
          title: 'Biến bài Xác suất thành tổng Tổ hợp nhờ phép cộng trên vòng tròn',
          bodyHtml: `
            <p><b>Bước 1:</b> Gán tọa độ <code>A = 0, B = 1, C = 2</code> theo chiều kim đồng hồ. Mỗi bước nhảy sang phải cộng <code>+1 (mod 3)</code>, nhảy sang trái cộng <code>−1 (mod 3)</code>.</p>
            <p><b>Bước 2:</b> Giả sử trong 6 bước có <code>x</code> bước <code>+1</code> và <code>(6 − x)</code> bước <code>−1</code> (<code>0 ≤ x ≤ 6</code>). Vị trí cuối cùng là <code>x − (6 − x) = 2x − 6 (mod 3)</code>. Con bọ về <code>A</code> khi:</p>
            <div class="math-block">2x − 6 ≡ 0 (mod 3) &nbsp;⇔&nbsp; 2x ≡ 0 (mod 3) &nbsp;⇔&nbsp; x ⋮ 3 &nbsp;⇒&nbsp; x ∈ {0, 3, 6}</div>
            <p><b>Bước 3:</b> Số cách chọn vị trí cho <code>x</code> bước <code>+1</code> trong 6 giây là <span class="m-inline">${binom('6','0')} + ${binom('6','3')} + ${binom('6','6')} = 1 + 20 + 1 = 22</span> lộ trình ⇒ <span class="m-inline">P₆ = ${frac('22','64')} = <b>${frac('11','32')}</b></span>.</p>
          `
        },
        {
          tab: 'Cách 3: Nghiệm đóng Chuỗi Markov',
          title: 'Giải phương trình sai phân tuyến tính tìm giới hạn hội tụ 1/3',
          bodyHtml: `
            <p>Chia công thức truy hồi cho <span class="m-inline">2<sup>k</sup></span>, đặt <span class="m-inline">P<sub>k</sub> = a<sub>k</sub> / 2<sup>k</sup></span> ta có <span class="m-inline">P<sub>k</sub> = ${frac('1','2')}(1 − P<sub>k−1</sub>) = −${frac('1','2')}P<sub>k−1</sub> + ${frac('1','2')}</span>.</p>
            <p>Tìm điểm cân bằng <span class="m-inline">P* = −${frac('1','2')}P* + ${frac('1','2')} ⇒ P* = ${frac('1','3')}</span>. Đặt <span class="m-inline">u<sub>k</sub> = P<sub>k</sub> − ${frac('1','3')}</span> thì <span class="m-inline">u<sub>k</sub> = −${frac('1','2')}u<sub>k−1</sub></span> (cấp số nhân công bội <code>−1/2</code> với <span class="m-inline">u₀ = 1 − 1/3 = 2/3</span>):</p>
            <div class="math-block">Pₙ = ${frac('1','3')} + ${frac('2','3')}(−${frac('1','2')})ⁿ</div>
            <p>Thay <code>n = 6</code> cho ngay <span class="m-inline">${frac('1','3')} + ${frac('2','192')} = ${frac('64 + 2','192')} = <b>${frac('11','32')}</b></span>.</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Mở rộng lên Khối Tứ diện đều <code>ABCD</code> (4 đỉnh — Đề AIME):</b> Từ 1 đỉnh có 3 cạnh sang 3 đỉnh kia nên <span class="m-inline">P<sub>k</sub> = ${frac('1','3')}(1 − P<sub>k−1</sub>)</span>, nghiệm đóng là <span class="m-inline">Pₙ = ${frac('1','4')} + ${frac('3','4')}(−${frac('1','3')})ⁿ</span> hội tụ về <code>1/4</code>! Cùng một khung tư duy giải gọn cả không gian 3 chiều!</p>
      `,
      vizGuideHtml: `Kéo thanh <code>n</code> và bấm <b>🎲 Mô phỏng 2.000 con bọ</b> ở khung bên phải để đối chiếu kết quả giải tích <code>34.38%</code> với thực nghiệm ngẫu nhiên trên máy tính!`,
      exam2: {
        title: 'Đề 2 (AMC 10 / AIME & Phỏng Vấn Quant): Thời Gian Trung Bình Để Quay Lại Đỉnh A',
        exam: 'AIME & Olympic Toán – Tin',
        statementHtml: `
          <p>Vẫn con bọ xuất phát từ đỉnh <code>A</code> trên tam giác <code>ABC</code>, mỗi giây nhảy sang một trong hai đỉnh kề với xác suất <code>1/2</code>. Hỏi <b>trung bình (kỳ vọng toán học) mất bao nhiêu giây</b> để con bọ <b>quay trở về đỉnh <code>A</code> lần đầu tiên</b>?</p>
        `,
        answerPlaceholder: 'Nhập số giây trung bình...',
        acceptedAnswers: ['3', '3 giay', '3 giây'],
        finalAnswerHtml: `Đáp số Đề 2: Trung bình mất đúng <b>3 giây</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Xét bước nhảy đầu tiên):</b> Từ <code>A</code>, sau <code>1 giây</code> đầu tiên con bọ chắc chắn rơi vào <code>B</code> hoặc <code>C</code>.</p>
          <p><b>Bước 2 (Lập phương trình Kỳ vọng trạng thái E):</b> Do tính đối xứng, gọi <code>E</code> là số giây trung bình cần thiết để đi từ <code>B</code> (cũng bằng từ <code>C</code>) về tới <code>A</code>. Đứng tại <code>B</code>, trong giây tiếp theo có 2 khả năng đồng xác suất <code>1/2</code>:</p>
          <ul>
            <li>Nhảy thẳng về <code>A</code> (xác suất <code>1/2</code>): kết thúc hành trình, tốn thêm <code>1</code> giây.</li>
            <li>Nhảy sang <code>C</code> (xác suất <code>1/2</code>): tốn <code>1</code> giây để sang <code>C</code>, rồi từ <code>C</code> lại cần trung bình thêm <code>E</code> giây nữa để về <code>A</code> (tổng tốn <code>1 + E</code> giây).</li>
          </ul>
          <div class="math-block">E = ${frac('1','2')}(1) + ${frac('1','2')}(1 + E) = 1 + ${frac('1','2')}E &nbsp;⇒&nbsp; ${frac('1','2')}E = 1 &nbsp;⇒&nbsp; E = 2 giây</div>
          <p><b>Bước 3 (Kết luận):</b> Tổng thời gian trung bình tính từ lúc rời <code>A</code> đến lúc quay lại <code>A</code> lần đầu là <code>1 + E = 1 + 2 =</code> <b>3 giây</b>! <i>(Khớp với Định lý Kac: thời gian kỳ vọng quay lại bằng nghịch đảo xác suất dừng <span class="m-inline">1 / (1/3) = 3</span>)</i>.</p>
        `
      }
    }
  };
})();
