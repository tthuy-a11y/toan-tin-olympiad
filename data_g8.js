/* ==========================================================================
   CẤP ĐỘ LỚP 8 — 6 DẠNG BÀI TOÁN OLYMPIAD ĐIỂN HÌNH (AMC 10 SỚM, MATHCOUNTS, HSG 8)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.DATA_GRADE_8 = [
    // L8 - DẠNG 1
    {
      id: 301,
      code: 'L8 • Dạng 1',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 3,
      exam: 'AMC 10 & HSG Lớp 8',
      topic: 'Dạng 1: Đồng dư Lũy thừa & Chu kỳ',
      shortTitle: 'Chữ Số Tận Cùng Lũy Thừa 2026',
      title: 'Lớp 8 – Dạng 1 (Đồng dư lũy thừa): Chu Kỳ Modulo & Định Lý Fermat Nhỏ',
      vizId: 'g8_modpower',
      vizTitle: 'Vòng Tròn Đồng Hồ Đồng Dư mod 10 & Chu Kỳ Bậc 4',
      statementHtml: `
        <p>Cho biểu thức tổng ba lũy thừa bậc lớn:</p>
        <div class="math-block">A = 2<sup>2026</sup> + 3<sup>2026</sup> + 7<sup>2026</sup></div>
        <p><b>Câu hỏi:</b> Tìm <b>chữ số tận cùng</b> (hàng đơn vị) của số tự nhiên <code>A</code>.</p>
      `,
      answerPlaceholder: 'Nhập chữ số tận cùng (0..9)...',
      acceptedAnswers: ['2'],
      hintHtml: `<b>Gợi ý Socratic:</b> Chữ số tận cùng của <span class="m-inline">a<sup>k</sup></span> lặp lại theo chu kỳ tối đa <code>4</code> nhịp! Hãy chia số mũ <code>2026</code> cho <code>4</code> xem dư mấy, hoặc xét đồng thời tính chẵn lẻ (<code>mod 2</code>) và số dư khi chia cho <code>5</code> (<code>mod 5</code>)!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy khi số mũ chia hết cho 4</div>Khi <code>k</code> chia hết cho 4 (dư 0), ta phải thay bằng bậc <code>4</code> (ví dụ <span class="m-inline">2⁴ ≡ 6</span>) chứ tuyệt đối không thay <span class="m-inline">2⁰ = 1</span> (vì <span class="m-inline">2⁰</span> lẻ còn <span class="m-inline">2⁴</span> chẵn)! Với <code>2026</code> chia 4 dư <code>2</code> thì thay bậc <code>2</code> an toàn.`,
      finalAnswerHtml: `Đáp số: Chữ số tận cùng là <b>2</b> (vì <code>4 + 9 + 9 = 22 ≡ 2 (mod 10)</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Chu kỳ 4 nhịp ★',
          title: 'Xét chu kỳ chữ số tận cùng (mod 10) theo số dư của mũ chia 4',
          bodyHtml: `
            <p>Ta có <code>2026 = 4 × 506 + 2</code> (chia 4 dư <code>2</code>). Mọi cơ số <code>2, 3, 7</code> đều có chu kỳ chữ số tận cùng độ dài <code>4</code>:</p>
            <ul>
              <li><span class="m-inline">2<sup>2026</sup> ≡ 2² = 4 (mod 10)</span></li>
              <li><span class="m-inline">3<sup>2026</sup> ≡ 3² = 9 (mod 10)</span></li>
              <li><span class="m-inline">7<sup>2026</sup> ≡ 7² = 49 ≡ 9 (mod 10)</span></li>
            </ul>
            <p>Cộng lại: <code>4 + 9 + 9 = 22 ≡</code> <b>2 (mod 10)</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Tách mod 2 & mod 5',
          title: 'Kỹ thuật chia để trị (CRT) khi gặp cơ số đối xứng qua bội của 5',
          bodyHtml: `
            <p>• <b>Theo mod 2:</b> <code>A = chẵn + lẻ + lẻ = số CHẴN</code>.</p>
            <p>• <b>Theo mod 5:</b> Vì <code>7 ≡ 2 (mod 5)</code> và <code>3 ≡ −2 (mod 5)</code> nên mũ chẵn <code>2026</code> gom cả 3 số hạng về cùng một cơ số!</p>
            <div class="math-block">A ≡ 2<sup>2026</sup> + (−2)<sup>2026</sup> + 2<sup>2026</sup> = 3 · 4<sup>1013</sup> ≡ 3 · (−1)<sup>1013</sup> = −3 ≡ 2 (mod 5)</div>
            <p>Số vừa chẵn vừa chia 5 dư 2 thì tận cùng bắt buộc là <b>2</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Thuật toán Lũy thừa nhanh',
          title: 'Binary Exponentiation O(log N) trong Tin học',
          bodyHtml: `
            <p>Trong Tin học (Competitive Programming), máy tính không bao giờ nhân lặp <code>2026</code> lần (<code>O(N)</code>) mà dùng <b>Lũy thừa nhị phân (Binary Exponentiation)</b> trong <code>O(log₂ N)</code> phép nhân: phân tích <span class="m-inline">2026 = 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 = (11111101010)₂</span>, bình phương liên tiếp cơ số theo từng bit (chỉ mất đúng 11 phép nhân lấy dư <code>mod 10</code>)!</p>
            <p>Nhờ vậy ngay cả khi số mũ lớn tới <span class="m-inline">10<sup>18</sup></span>, hàm <code>pow_mod(a, n, 10)</code> vẫn trả về chữ số tận cùng <b>2</b> trong chưa đầy 1 phần triệu giây. Kéo thanh trượt <code>k</code> ở vòng đồng hồ bên phải để quan sát quỹ đạo tuần hoàn!</p>
          `
        }
      ]
    },

    // L8 - DẠNG 2
    {
      id: 302,
      code: 'L8 • Dạng 2',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 3,
      exam: 'AMC 10, AIME & HSG Lớp 8',
      topic: 'Dạng 2: Phương trình Nghiệm nguyên (SFFT)',
      shortTitle: 'Nhân Tử Simon 1/x + 1/y = 1/6',
      title: 'Lớp 8 – Dạng 2 (Nghiệm nguyên): Thủ Thuật Phân Tích Nhân Tử Simon (SFFT)',
      vizId: 'g8_sfft',
      vizTitle: 'Mô Hình Diện Tích Lõi (x−6)(y−6) = 36 & Điểm Nguyên Hyperbol',
      statementHtml: `
        <p>Xét phương trình nghiệm nguyên dương hai ẩn:</p>
        <div class="math-block">${frac('1', 'x')} + ${frac('1', 'y')} = ${frac('1', '6')}</div>
        <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu cặp số nguyên dương <code>(x, y)</code></b> (tính cả thứ tự) thỏa mãn phương trình trên?</p>
      `,
      answerPlaceholder: 'Nhập số cặp nghiệm nguyên dương...',
      acceptedAnswers: ['9', '9 cap', '9 cặp'],
      hintHtml: `<b>Gợi ý Socratic:</b> Quy đồng thành <code>xy − 6x − 6y = 0</code> rồi cộng <code>36</code> vào hai vế để đưa về tích <code>(x − 6)(y − 6) = 36</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy ước âm</div>Vì <code>x, y ≥ 1 ⇒ x − 6 ≥ −5</code>; tích hai số âm <code>≥ −5</code> tối đa là <code>25 &lt; 36</code> nên không sinh ra nghiệm nguyên dương nào từ ước âm.`,
      finalAnswerHtml: `Đáp số: <b>9 cặp nghiệm</b> ứng với 9 ước dương của <code>36</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Nhân tử Simon (SFFT) ★',
          title: 'Biến tổng thành tích: (x − 6)(y − 6) = 36',
          bodyHtml: `<p>Quy đồng: <code>xy − 6x − 6y = 0 ⇔ (x − 6)(y − 6) = 36 = 2² · 3²</code>. Mỗi ước dương <code>d</code> của 36 cho đúng 1 cặp <code>(6 + d, 6 + 36/d)</code>. Số ước dương của 36 là <code>(2+1)(2+1) =</code> <b>9 cặp</b>.</p>`
        },
        {
          tab: 'Cách 2: Chặn miền x ≤ y',
          title: 'Đánh giá bất đẳng thức thu hẹp miền thử',
          bodyHtml: `<p>Giả sử <code>6 &lt; x ≤ y ⇒ 1/6 ≤ 2/x ⇒ 7 ≤ x ≤ 12</code>. Thử 6 giá trị tìm được 5 nghiệm cơ sở (loại <code>x = 11</code>), hoán vị được <code>5 + 4 =</code> <b>9 cặp</b>.</p>`
        },
        {
          tab: 'Cách 3: Hình học Diện tích',
          title: 'Phần giao 6×6 = 36 cân bằng với phần lõi (x−6)×(y−6)',
          bodyHtml: `<p>Trên hình chữ nhật <code>x × y</code> bên phải, tổng hai dải biên <code>6x + 6y</code> đếm trùng ô góc <code>6×6 = 36</code> hai lần và bỏ trống phần lõi xanh <code>(x−6)(y−6)</code>, nên diện tích lõi luôn bằng <code>36</code>!</p>`
        }
      ]
    },

    // L8 - DẠNG 3
    {
      id: 303,
      code: 'L8 • Dạng 3',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      exam: 'AMC 10 & MATHCOUNTS National',
      topic: 'Dạng 3: Tỉ số Diện tích & Trọng tâm khối lượng',
      shortTitle: 'Tỉ Số Cevian & Mass Points',
      title: 'Lớp 8 – Dạng 3 (Hình học Tỉ số): Phương Pháp Đặt Khối Lượng Ở Đỉnh (Mass Points)',
      vizId: 'g8_masspoints',
      vizTitle: 'Tam Giác Tỉ Số Diện Tích & Cân Bằng Quả Nặng Mass Points',
      statementHtml: `
        <p>Cho tam giác <code>ABC</code> có tổng diện tích bằng <b>120 cm²</b>. Trên cạnh <code>BC</code> lấy điểm <code>D</code> sao cho <code>BD : DC = 1 : 2</code>. Trên cạnh <code>AC</code> lấy điểm <code>E</code> sao cho <code>AE : EC = 3 : 1</code>. Hai đoạn thẳng <code>AD</code> và <code>BE</code> cắt nhau tại <code>P</code>.</p>
        <p><b>Câu hỏi:</b> Tính diện tích tam giác <b>ABP</b> (theo <code>cm²</code>).</p>
      `,
      answerPlaceholder: 'Nhập diện tích tam giác ABP (cm²)...',
      acceptedAnswers: ['36', '36 cm2', '36cm2'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đặt quả nặng <span class="m-inline">m<sub>C</sub> = 3</span> tại đỉnh <code>C</code>! Để thanh <code>BC</code> cân bằng tại <code>D</code> (<code>BD:DC = 1:2</code>) thì <span class="m-inline">m<sub>B</sub></span> bằng mấy? Để thanh <code>AC</code> cân bằng tại <code>E</code> (<code>AE:EC = 3:1</code>) thì <span class="m-inline">m<sub>A</sub></span> bằng mấy?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy nhầm tỉ số đoạn thẳng trên đường chéo</div>Nhiều bạn thấy <code>AE : EC = 3 : 1</code> liền đoán bừa <code>AP : PD = 3 : 1</code> — hoàn toàn sai! Thực tế <code>AP : PD</code> lên tới <b>9 : 1</b>!`,
      finalAnswerHtml: `Đáp số: <b>36 cm²</b> (Ba miền quanh P có diện tích lần lượt là <code>S(PAB) = 36, S(PCA) = 72, S(PBC) = 12</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Mass Points ★',
          title: 'Đặt quả nặng cân bằng đòn bẩy tại 3 đỉnh (Vũ khí tủ AMC 10/AIME)',
          bodyHtml: `
            <p>Đặt khối lượng <span class="m-inline">m<sub>C</sub> = 3</span> tại đỉnh <code>C</code>:</p>
            <ul>
              <li>Cân bằng cạnh <code>BC</code> tại <code>D</code> (<code>BD : DC = 1 : 2</code>): <span class="m-inline">m<sub>B</sub> · 1 = 3 · 2 ⇒ m<sub>B</sub> = 6</span>, khối lượng dồn về <code>D</code> là <span class="m-inline">m<sub>D</sub> = 6 + 3 = 9</span>.</li>
              <li>Cân bằng cạnh <code>AC</code> tại <code>E</code> (<code>AE : EC = 3 : 1</code>): <span class="m-inline">m<sub>A</sub> · 3 = 3 · 1 ⇒ m<sub>A</sub> = 1</span>.</li>
            </ul>
            <p>Trên thanh <code>AD</code> cân bằng tại <code>P</code>: <span class="m-inline">AP : PD = m<sub>D</sub> : m<sub>A</sub> = 9 : 1 ⇒ ${frac('AP','AD')} = ${frac('9','10')}</span>.</p>
            <p>Vì <span class="m-inline">S(ABD) = ${frac('1','3')} S(ABC) = 40 cm²</span>, suy ra <span class="m-inline">S(ABP) = ${frac('9','10')} × 40 = <b>36 cm²</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Bổ đề Tỉ số diện tích',
          title: 'Phương pháp chuẩn tự luận Chuyên Toán Việt Nam (Không cần Mass Points)',
          bodyHtml: `
            <p>Đường thẳng <code>AP</code> cắt <code>BC</code> tại <code>D</code> nên tỉ số diện tích hai tam giác hai bên bằng tỉ số đáy:</p>
            <div class="math-block">${frac('S(PAB)', 'S(PCA)')} = ${frac('BD', 'DC')} = ${frac('1', '2')} ⇒ S(PCA) = 2 · S(PAB)</div>
            <p>Tương tự đường <code>BP</code> cắt <code>AC</code> tại <code>E</code>: <span class="m-inline">${frac('S(PAB)','S(PBC)')} = ${frac('AE','EC')} = 3 ⇒ S(PBC) = ${frac('1','3')} S(PAB)</span>.</p>
            <p>Cộng 3 phần: <span class="m-inline">(1 + 2 + ${frac('1','3')}) S(PAB) = ${frac('10','3')} S(PAB) = 120 ⇒ S(PAB) = <b>36 cm²</b></span>.</p>
          `
        },
        {
          tab: 'Cách 3: Định lý Menelaus',
          title: 'Dùng cát tuyến B–P–E cắt tam giác ADC',
          bodyHtml: `
            <p>Áp dụng Định lý Menelaus cho <code>ΔADC</code> với cát tuyến <code>B–P–E</code>:</p>
            <div class="math-block">${frac('CB','BD')} · ${frac('DP','PA')} · ${frac('AE','EC')} = 1 &nbsp;⇔&nbsp; ${frac('3','1')} · ${frac('DP','PA')} · ${frac('3','1')} = 1 &nbsp;⇒&nbsp; ${frac('DP','PA')} = ${frac('1','9')}</div>
            <p>Từ đó <span class="m-inline">AP = ${frac('9','10')} AD</span> và <span class="m-inline">S(ABP) = 36 cm²</span>.</p>
          `
        }
      ]
    },

    // L8 - DẠNG 4
    {
      id: 304,
      code: 'L8 • Dạng 4',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      exam: 'AMC 10 & MATHCOUNTS National',
      topic: 'Dạng 4: Xác suất Hình học 2 chiều',
      shortTitle: 'Bài Toán Hẹn Gặp Ở Thư Viện',
      title: 'Lớp 8 – Dạng 4 (Xác suất Hình học): Biến Thời Gian Ngẫu Nhiên Thành Diện Tích',
      vizId: 'g8_geomprob',
      vizTitle: 'Không Gian Mẫu Vuông 60×60 & Mô Phỏng Điểm Hẹn Monte Carlo',
      statementHtml: `
        <p>An và Bình hẹn gặp nhau ở thư viện trong khoảng từ <code>2:00</code> đến <code>3:00</code> chiều (<code>60 phút</code>). Mỗi người đến vào một thời điểm hoàn toàn ngẫu nhiên độc lập trong 60 phút đó, <b>chờ đúng 15 phút</b> rồi về nếu chưa thấy người kia.</p>
        <p><b>Câu hỏi:</b> Tính xác suất để hai bạn gặp được nhau (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>
      `,
      answerPlaceholder: 'Nhập xác suất phân số tối giản (ví dụ: 7/16)...',
      acceptedAnswers: ['7/16', '0.4375'],
      hintHtml: `<b>Gợi ý Socratic:</b> Gọi <code>x, y ∈ [0, 60]</code> là số phút sau 2:00 mà An và Bình tới. Điểm <code>(x, y)</code> phủ đều hình vuông <code>60 × 60</code>. Hai bạn gặp nhau khi <code>|x − y| ≤ 15</code>. Hãy tính diện tích 2 tam giác trắng ở hai góc ngoài!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy chia thời gian rời rạc sai bản chất</div>Nhiều bạn lấy <code>15 / 60 = 1/4</code> hoặc <code>30 / 60 = 1/2</code> vì quên mất khi người đến gần mốc 3:00 chiều thì khoảng chờ bị cắt cụt ở biên hình vuông!`,
      finalAnswerHtml: `Đáp số: <b>7/16</b> (tức <code>43.75%</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Phần bù 2 tam giác ★',
          title: 'Biểu diễn trên mặt phẳng tọa độ Oxy',
          bodyHtml: `
            <p>Không gian mẫu là hình vuông cạnh <code>60</code> có diện tích <span class="m-inline">60² = 3600</span>. Hai bạn gặp nhau khi <code>|x − y| ≤ 15</code> (dải lục giác xanh trên hình).</p>
            <p>Phần <i>lỡ hẹn</i> gồm 2 tam giác vuông cân ở hai góc có cạnh góc vuông <code>60 − 15 = 45</code>. Ghép 2 tam giác này lại được đúng 1 hình vuông cạnh <code>45</code>:</p>
            <div class="math-block">P = 1 − ${frac('45²', '60²')} = 1 − (${frac('3', '4')})² = 1 − ${frac('9', '16')} = ${frac('7', '16')}</div>
          `
        },
        {
          tab: 'Cách 2: Đổi đơn vị 4×4 ô',
          title: 'Mẹo nhẩm không cần nhân số lớn trong vòng Countdown',
          bodyHtml: `
            <p>Lấy <code>15 phút</code> làm <code>1 đơn vị</code> độ dài ⇒ Hình vuông mẫu trở thành lưới <code>4 × 4 = 16</code> ô đơn vị! Hai tam giác lỡ hẹn có cạnh <code>3</code> ghép thành hình vuông <code>3 × 3 = 9</code> ô ⇒ Diện tích gặp nhau là <code>16 − 9 = 7</code> ô ⇒ <b>7/16</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Mô phỏng Monte Carlo',
          title: 'Kiểm chứng xác suất liên tục bằng lập trình ngẫu nhiên',
          bodyHtml: `
            <p>Bấm nút <b>🎲 Bắn 800 điểm hẹn</b> ở mô hình bên phải: máy tính sinh ngẫu nhiên 800 cặp <code>(x, y)</code> đều trên <code>[0,60]²</code>; tỉ lệ điểm rơi vào dải xanh luôn xấp xỉ sát <code>43.75% = 7/16</code>!</p>
          `
        }
      ]
    },

    // L8 - DẠNG 5
    {
      id: 305,
      code: 'L8 • Dạng 5',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      exam: 'HSG Lớp 8–9 & AoPS Algebra',
      topic: 'Dạng 5: Bất đẳng thức Chọn điểm rơi',
      shortTitle: 'Cực Trị & Bẫy Điểm Rơi AM-GM',
      title: 'Lớp 8 – Dạng 5 (Cực trị Đại số): Chọn Điểm Rơi & Bổ Đề Cauchy-Schwarz',
      vizId: 'g8_cauchy',
      vizTitle: 'Đồ Thị Cực Trị P(x): Bẫy Cauchy Lệch Dấu Bằng vs. Đáy Thật',
      statementHtml: `
        <p>Cho hai số thực dương <code>x, y &gt; 0</code> thỏa mãn <code>x + y = 5</code>. Tìm <b>giá trị nhỏ nhất</b> của biểu thức:</p>
        <div class="math-block">P = ${frac('4', 'x')} + ${frac('9', 'y')}</div>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của P...',
      acceptedAnswers: ['5', '5.0', '5.00'],
      hintHtml: `<b>Gợi ý Socratic:</b> Viết <code>4 = 2²</code> và <code>9 = 3²</code>. Đẳng thức xảy ra khi tỉ số <span class="m-inline">${frac('2','x')} = ${frac('3','y')}</span>!`,
      trapHtml: `<div class="trap-title">⚠ Cái bẫy 4.80 lệch dấu bằng</div>Đánh giá <span class="m-inline">P ≥ ${frac('12','√(xy)')} ≥ ${frac('12','2.5')} = 4.8</span> sai hoàn toàn vì không tồn tại cặp <code>(x,y)</code> nào vừa thỏa <code>x = y</code> vừa thỏa <code>4/x = 9/y</code>!`,
      finalAnswerHtml: `Đáp số: <b>min P = 5</b> đạt tại <code>x = 2, y = 3</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Cauchy-Schwarz (Titu) ★',
          title: 'Cộng tử bình phương chia tổng mẫu trong 1 dòng',
          bodyHtml: `<div class="math-block">P = ${frac('2²','x')} + ${frac('3²','y')} ≥ ${frac('(2 + 3)²','x + y')} = ${frac('25','5')} = 5 &nbsp;(tại x=2, y=3)</div>`
        },
        {
          tab: 'Cách 2: Tách ghép AM-GM',
          title: 'Cộng thêm (x + y) để ghép đúng điểm rơi x=2, y=3',
          bodyHtml: `<p><span class="m-inline">P + (x + y) = (${frac('4','x')} + x) + (${frac('9','y')} + y) ≥ 4 + 6 = 10 ⇒ P ≥ 10 − 5 = 5</span>.</p>`
        },
        {
          tab: 'Cách 3: Hiệu bình phương',
          title: 'Thế y = 5 − x đưa về phân thức không âm thuần lớp 8',
          bodyHtml: `<p><span class="m-inline">P − 5 = ${frac('5(x − 2)²','x(5 − x)')} ≥ 0</span> với mọi <code>0 &lt; x &lt; 5</code>.</p>`
        }
      ]
    },

    // L8 - DẠNG 6
    {
      id: 306,
      code: 'L8 • Dạng 6',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      exam: 'USA Math Circle & Chuyên Tin',
      topic: 'Dạng 6: Lý thuyết Trò chơi & Chiến thuật',
      shortTitle: 'Trò Chơi Bốc Sỏi Tất Thắng',
      title: 'Lớp 8 – Dạng 6 (Trò chơi Tổ hợp): Chiến Thuật Đối Xứng & Trạng Thái Thắng/Thua',
      vizId: 'g8_nim',
      vizTitle: 'Đấu Trường Bốc Sỏi Với Máy (Bất Biến mod 5)',
      statementHtml: `
        <p>Trên bàn có một đống gồm <b>2026 viên sỏi</b>. An và Bình thay phiên nhau bốc sỏi, <b>An là người đi trước</b>. Ở mỗi lượt, người chơi được phép bốc từ <b>1 đến 4 viên sỏi</b>; ai bốc được viên sỏi cuối cùng là người thắng cuộc.</p>
        <p><b>Câu hỏi:</b> Để nắm chắc <code>100%</code> chiến thắng bất kể Bình đi thế nào, ở lượt đầu tiên An phải bốc <b>bao nhiêu viên sỏi</b>?</p>
      `,
      answerPlaceholder: 'Nhập số viên sỏi An cần bốc ở nước đầu (1..4)...',
      acceptedAnswers: ['1', '1 vien', '1 viên'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đấu thử ván cờ 21 viên sỏi với AI ở khung bên phải! Nếu bạn để lại cho đối phương đúng <code>5</code> viên sỏi thì đối phương chắc chắn thua — vì sao? Mở rộng ra các mốc tử huyệt <code>5, 10, 15, ...</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy tham bốc nhiều nhất ở nước đầu</div>Bốc 4 viên ở nước đầu (<code>2026 − 4 = 2022</code>) sẽ trao ngay quyền kiểm soát cho Bình (Bình sẽ bốc tiếp 2 viên đưa về mốc <code>2020</code> chia hết cho 5 và thắng ngược An)!`,
      finalAnswerHtml: `Đáp số: An phải bốc đúng <b>1 viên sỏi</b> ở nước đầu tiên (đẩy bàn cờ về <code>2025</code> chia hết cho 5).`,
      solutions: [
        {
          tab: 'Cách 1: Quy nạp ngược W / L ★',
          title: 'Đánh nhãn vị trí Thắng (W) và Thua (L) từ cuối lên (Backward Induction)',
          bodyHtml: `
            <ul>
              <li><code>0</code> viên: Người tới lượt đã thua → <b>L</b>.</li>
              <li><code>1, 2, 3, 4</code> viên: Bốc hết trong 1 nước về <code>0</code> → <b>W</b>.</li>
              <li><code>5</code> viên: Dù bốc 1, 2, 3 hay 4 đều đẩy đối thủ vào <code>{4, 3, 2, 1}</code> (toàn vị trí W) → <b>L (Tử huyệt!)</b>.</li>
            </ul>
            <p>Quy luật lặp lại chu kỳ <code>5</code>: mọi bội số của <code>5</code> là trạng thái Thua (<b>L</b>). Vì <code>2026 = 5 × 405 + 1</code>, nước đầu An bốc <b>1 viên</b> để đẩy Bình vào tử huyệt <code>2025</code>!</p>
          `
        },
        {
          tab: 'Cách 2: Chiến thuật Bù 5',
          title: 'Công thức đối kháng tự động ở mọi lượt tiếp theo',
          bodyHtml: `
            <p>Sau khi An đưa đống sỏi về <code>2025</code>, ở mỗi cặp lượt tiếp theo: hễ Bình bốc <code>k</code> viên (<code>1 ≤ k ≤ 4</code>), An lập tức bốc <b><code>5 − k</code> viên</b> (luôn hợp lệ vì <code>1 ≤ 5 − k ≤ 4</code>). Tổng mỗi vòng giảm đúng <code>5</code> viên: <code>2025 → 2020 → ··· → 5 → 0</code>, An chắc chắn ăn viên cuối cùng!</p>
          `
        },
        {
          tab: 'Cách 3: Mở rộng sang Nim XOR',
          title: 'Cầu nối sang Thuật toán Sprague-Grundy trong Tin học thi đấu',
          bodyHtml: `
            <p>Trong Chuyên Tin / USACO Gold, bài toán này chính là <i>Hàm Grundy</i> <code>G(n) = n mod 5</code>. Tại trạng thái đầu <code>G(2026) = 2026 mod 5 = 1 ≠ 0</code> (thắng), nước đi duy nhất đưa hàm Grundy về <code>0</code> là bốc <b>1 viên sỏi</b> (<code>G(2025) = 0</code>). Khi mở rộng lên nhiều đống độc lập, trạng thái thua là khi tổng <b>XOR nhị phân</b> các giá trị Grundy bằng <code>0</code>!</p>
          `
        }
      ]
    }
  ];
})();
