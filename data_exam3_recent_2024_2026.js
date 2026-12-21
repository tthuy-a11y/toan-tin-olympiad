/* ==========================================================================
   TUYỂN TẬP ĐỀ SỐ 3 TỪ CÁC GIẢI TOÁN TRẺ GẦN ĐÂY (2024 – 2026) CHO 24 DẠNG CỐT LÕI
   Mỗi dạng bài từ 101..406 được bổ sung Đề 3 mới nhất kèm lời giải chi tiết
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.EXAM3_RECENT_2024_2026 = {
    // =========================================================================
    // CẤP ĐỘ LỚP 6 (101 -> 106)
    // =========================================================================
    101: {
      title: 'Đề 3 (2024 AMC 8 • Problem 22): 35 Móc Treo Áo Khoác Cách Đều Của Paulina',
      exam: '2024 AMC 8 • Problem 22',
      contestRegion: 'us',
      contestYear: 2024,
      statementHtml: `
        <p><b>[Đề chính thức 2024 AMC 8 – Câu 22]:</b></p>
        <p>Trong lớp học có một thanh ngang gồm <code>35</code> chiếc móc treo áo. Paulina muốn treo các chiếc áo khoác cách đều nhau sao cho: số móc trống ở trước chiếc áo đầu tiên, ở sau chiếc áo cuối cùng, và ở giữa mọi cặp hai chiếc áo liên tiếp đều <b>bằng nhau</b>.</p>
        <p><b>Câu hỏi:</b> Biết có ít nhất <code>1</code> chiếc áo và ít nhất <code>1</code> chiếc móc trống, hỏi có bao nhiêu <b>số lượng áo khác nhau</b> thỏa mãn quy luật của Paulina?</p>
      `,
      answerPlaceholder: 'Nhập số lượng giá trị thỏa mãn...',
      acceptedAnswers: ['7', '7 cach', '7 cách', '7 so'],
      finalAnswerHtml: `Đáp số Đề 3: <b>7 số lượng áo khác nhau</b> — <code>c ∈ {1, 2, 3, 5, 8, 11, 17}</code> (ứng với các ước của <code>36</code> khác 1 và 36).`,
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập phương trình khoảng trống):</b> Gọi <code>c ≥ 1</code> là số chiếc áo. Khi đó các chiếc áo chia hàng móc thành <code>c + 1</code> khoảng trống bằng nhau (trước áo đầu, <code>c − 1</code> khe giữa, và sau áo cuối), mỗi khoảng có <code>x ≥ 1</code> móc trống. Tổng số móc là:</p>
        <div class="math-block">c + (c + 1)x = 35</div>
        <p><b>Bước 2 (Cộng 1 vào hai vế để ghép ước số của 36):</b></p>
        <div class="math-block">(c + 1) + (c + 1)x = 36 &nbsp;⇔&nbsp; (c + 1)(x + 1) = 36</div>
        <p>Số <code>36 = 2² × 3²</code> có tất cả <code>(2+1)(2+1) = 9</code> ước dương: <code>1, 2, 3, 4, 6, 9, 12, 18, 36</code>. Vì <code>c ≥ 1 ⇒ c + 1 ≥ 2</code> và <code>x ≥ 1 ⇒ x + 1 ≥ 2</code> nên ta loại 2 ước ở biên là <code>1</code> và <code>36</code>, còn lại đúng <code>9 − 2 = <b>7</b></code> giá trị cho <code>c + 1</code> (tức 7 số lượng áo: <code>1, 2, 3, 5, 8, 11, 17</code>).</p>
      `
    },

    102: {
      title: 'Đề 3 (SASMO 2024 & MOEMS 2025): Tích Khử Dây Chuyền Hiệu Bình Phương',
      exam: 'SASMO 2024 & MOEMS 2025',
      contestRegion: 'intl',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Toán Quốc tế SASMO / MOEMS 2024–2025]:</b></p>
        <p>Tính giá trị chính xác của biểu thức gồm tích 19 thừa số sau dưới dạng phân số tối giản <code>a/b</code>:</p>
        <div class="math-block">P = (1 − ${frac('1','2²')}) × (1 − ${frac('1','3²')}) × (1 − ${frac('1','4²')}) × ··· × (1 − ${frac('1','20²')})</div>
      `,
      answerPlaceholder: 'Nhập phân số tối giản a/b (ví dụ: 21/40)...',
      acceptedAnswers: ['21/40', '0.525', '0,525'],
      finalAnswerHtml: `Đáp số Đề 3: <b>21/40</b> (hay <code>0.525</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Tách mỗi ngoặc bằng hằng đẳng thức <span class="m-inline">k² − 1 = (k − 1)(k + 1)</span>):</b></p>
        <div class="math-block">1 − ${frac('1','k²')} = ${frac('k² − 1','k²')} = ${frac('k − 1','k')} × ${frac('k + 1','k')}</div>
        <p><b>Bước 2 (Ghép thành hai tích khử liên tiếp song song):</b></p>
        <div class="math-block">P = (${frac('1','2')} · ${frac('2','3')} ··· ${frac('19','20')}) × (${frac('3','2')} · ${frac('4','3')} ··· ${frac('21','20')}) = ${frac('1','20')} × ${frac('21','2')} = <b>${frac('21','40')}</b></div>
      `
    },

    103: {
      title: 'Đề 3 (2024 AMC 8 • Problem 19): Tỉ Lệ Tối Thiểu Giày Đỏ Cổ Cao Của Jordan',
      exam: '2024 AMC 8 • Problem 19',
      contestRegion: 'us',
      contestYear: 2024,
      statementHtml: `
        <p><b>[Đề chính thức 2024 AMC 8 – Câu 19]:</b></p>
        <p>Jordan sở hữu <code>15</code> đôi giày thể thao. Trong đó có <code>3/5</code> số đôi là màu <b>Đỏ</b> (phần còn lại màu Trắng), và <code>2/3</code> số đôi là kiểu <b>Cổ cao</b> (phần còn lại Cổ thấp).</p>
        <p><b>Câu hỏi:</b> Các đôi giày <b>vừa màu Đỏ vừa Cổ cao</b> chiếm một phân số trong bộ sưu tập của Jordan. Giá trị <b>nhỏ nhất có thể</b> của phân số này là bao nhiêu? <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập phân số tối giản (ví dụ: 4/15)...',
      acceptedAnswers: ['4/15'],
      finalAnswerHtml: `Đáp số Đề 3: <b>4/15</b> (Ít nhất có <code>9 + 10 − 15 = 4</code> đôi vừa Đỏ vừa Cổ cao trên tổng <code>15</code> đôi).`,
      solutionHtml: `
        <p><b>Bước 1 (Tính số lượng từng tập hợp):</b><br/>
        • Số đôi màu Đỏ: <span class="m-inline">${frac('3','5')} × 15 = 9</span> đôi (suy ra có <code>6</code> đôi màu Trắng).<br/>
        • Số đôi Cổ cao: <span class="m-inline">${frac('2','3')} × 15 = 10</span> đôi.</p>
        <p><b>Bước 2 (Tìm giao nhỏ nhất trên sơ đồ Venn):</b> Vì hợp của hai tập không thể vượt quá tổng số giày là <code>15</code> đôi (<span class="m-inline">|Đỏ ∪ Cao| ≤ 15</span>), nên:</p>
        <div class="math-block">|Đỏ ∩ Cao| = |Đỏ| + |Cao| − |Đỏ ∪ Cao| ≥ 9 + 10 − 15 = 4 đôi</div>
        <p>*(Dấu bằng xảy ra khi toàn bộ 6 đôi màu Trắng đều là Cổ cao, để lại đúng 4 đôi Cổ cao bắt buộc màu Đỏ).* Vậy tỉ lệ nhỏ nhất là <b>4/15</b>.</p>
      `
    },

    104: {
      title: 'Đề 3 (IKMC Kangaroo & MOEMS 2025): Đoàn Tàu Cao Tốc Vượt Qua Người Chạy Bộ Cùng Chiều',
      exam: 'Kangaroo & MOEMS 2024–2025',
      contestRegion: 'intl',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Toán Trẻ Quốc tế Kangaroo / MOEMS 2024–2025]:</b></p>
        <p>Một đoàn tàu điện dài <code>180 m</code> chạy thẳng đều với vận tốc <code>25 m/s</code> tiến tới vượt qua một vận động viên đang chạy bộ <b>cùng chiều</b> trên đường song song với vận tốc <code>5 m/s</code>.</p>
        <p><b>Câu hỏi:</b> Tính khoảng thời gian (theo giây) kể từ lúc mũi đầu tàu chạm ngang vận động viên cho đến lúc toa cuối cùng vượt qua hẳn người đó!</p>
      `,
      answerPlaceholder: 'Nhập thời gian theo giây...',
      acceptedAnswers: ['9', '9s', '9 giay', '9 giây'],
      finalAnswerHtml: `Đáp số Đề 3: <b>9 giây</b> (Vận tốc vượt tương đối <code>25 − 5 = 20 m/s</code>; thời gian <code>180 / 20 = 9 s</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Chọn hệ quy chiếu gắn với người chạy bộ):</b> Vì hai chuyển động <b>cùng chiều</b>, vận tốc tương đối của đoàn tàu so với người chạy bộ là <span class="m-inline">v<sub>tương đối</sub> = 25 − 5 = 20 m/s</span>.</p>
        <p><b>Bước 2 (Tính thời gian vượt hết chiều dài thân tàu):</b> Trong hệ quy chiếu người đứng yên, đoàn tàu cần tiến qua đúng chiều dài của chính nó là <code>180 m</code> ⇒ Thời gian vượt = <span class="m-inline">${frac('180', '20')} = <b>9 giây</b></span>.</p>
      `
    },

    105: {
      title: 'Đề 3 (SASMO 2025 & HSG Toán 6): Ba Đèn Hiệu Trạm Thiên Văn Cùng Phát Sáng',
      exam: 'SASMO 2025 • Grade 6',
      contestRegion: 'intl',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi SASMO 2025 – Khối 6 &amp; HSG Toán 6]:</b></p>
        <p>Ba đèn tín hiệu tại đài quan sát thiên văn nhấp nháy định kỳ lần lượt cứ mỗi <code>12 giây</code>, <code>18 giây</code> và <code>30 giây</code>. Đúng lúc <code>20:00:00</code>, cả ba đèn cùng phát sáng một lúc.</p>
        <p><b>Câu hỏi:</b> Trong khoảng thời gian <b>1 giờ tiếp theo</b> (tính từ sau <code>20:00:00</code> đến tính cả mốc <code>21:00:00</code>), cả ba đèn còn cùng phát sáng đồng thời thêm <b>bao nhiêu lần</b> nữa?</p>
      `,
      answerPlaceholder: 'Nhập số lần cùng phát sáng thêm...',
      acceptedAnswers: ['20', '20 lan', '20 lần'],
      finalAnswerHtml: `Đáp số Đề 3: <b>20 lần</b> (Chu kỳ chung <code>BCNN(12, 18, 30) = 180 giây = 3 phút</code>; trong 60 phút có <code>60 / 3 = 20</code> lần).`,
      solutionHtml: `
        <p><b>Bước 1 (Tìm chu kỳ lặp lại chung bằng BCNN):</b> Phân tích ra thừa số nguyên tố: <span class="m-inline">12 = 2²·3</span>, <span class="m-inline">18 = 2·3²</span>, <span class="m-inline">30 = 2·3·5</span> ⇒ <span class="m-inline">BCNN(12, 18, 30) = 2² · 3² · 5 = 180 giây = 3 phút</span>.</p>
        <p><b>Bước 2 (Đếm các mốc trong 60 phút tiếp theo):</b> Vì không tính lại mốc đầu <code>20:00:00</code> (phút thứ 0) mà tính các mốc phút thứ <code>3, 6, 9, ..., 60</code>, nên số lần cùng sáng thêm là <span class="m-inline">${frac('60', '3')} = <b>20 lần</b></span>.</p>
      `
    },

    106: {
      title: 'Đề 3 (IKMC Kangaroo 2024–2025): Dãy Răng Cưa Tam Giác Giữa Hai Cạnh Hình Chữ Nhật',
      exam: 'IKMC Kangaroo 2024–2025',
      contestRegion: 'intl',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Toán Quốc tế Kangaroo 2024–2025]:</b></p>
        <p>Cho hình chữ nhật <code>ABCD</code> có chiều dài <code>AB = 18 cm</code> và chiều rộng <code>BC = 10 cm</code>. Cạnh đáy <code>AB</code> được chia thành 3 đoạn thẳng nối tiếp không chồng lên nhau là <code>AM, MN, NB</code>. Trên cạnh đối diện <code>CD</code>, người ta chấm 3 điểm bất kỳ <code>P, Q, R</code> rồi tô màu 3 tam giác <code>△PAM</code>, <code>△QMN</code> và <code>△RNB</code>.</p>
        <p><b>Câu hỏi:</b> Tính tổng diện tích của cả 3 tam giác được tô màu (theo <code>cm²</code>)!</p>
      `,
      answerPlaceholder: 'Nhập tổng diện tích (theo cm²)...',
      acceptedAnswers: ['90', '90 cm2', '90 cm²'],
      finalAnswerHtml: `Đáp số Đề 3: <b>90 cm²</b> (Luôn bằng đúng một nửa diện tích hình chữ nhật <code>(18 × 10) / 2 = 90 cm²</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Bất biến chiều cao giữa hai đường song song):</b> Vì <code>P, Q, R</code> đều nằm trên đường thẳng <code>CD ∥ AB</code> nên khoảng cách (chiều cao) từ cả ba đỉnh <code>P, Q, R</code> hạ xuống đáy <code>AB</code> đều bằng nhau và bằng chiều rộng <span class="m-inline">BC = 10 cm</span>.</p>
        <p><b>Bước 2 (Đặt nhân tử chung tổng ba đáy):</b></p>
        <div class="math-block">S = ${frac('1','2')}·AM·10 + ${frac('1','2')}·MN·10 + ${frac('1','2')}·NB·10 = ${frac('1','2')} × (AM + MN + NB) × 10 = ${frac('1','2')} × 18 × 10 = <b>90 cm²</b></div>
      `
    },

    // =========================================================================
    // CẤP ĐỘ LỚP 7 (201 -> 206)
    // =========================================================================
    201: {
      title: 'Đề 3 (SASMO 2025 & Kangaroo Cadet): Rút Thẻ Chắc Chắn Có Hai Số Tổng Bằng 51',
      exam: 'SASMO 2025 • Grade 7',
      contestRegion: 'intl',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Toán Quốc tế SASMO 2025 – Khối 7]:</b></p>
        <p>Trong một chiếc hộp tối có <code>50</code> tấm thẻ đánh số lần lượt từ <code>1</code> đến <code>50</code>. Không nhìn vào hộp, em cần rút ra ngẫu nhiên <b>ít nhất bao nhiêu tấm thẻ</b> để chắc chắn 100% rằng trong các thẻ đã rút luôn tồn tại <b>hai tấm thẻ có tổng bằng <code>51</code></b>?</p>
      `,
      answerPlaceholder: 'Nhập số thẻ ít nhất cần rút...',
      acceptedAnswers: ['26', '26 the', '26 thẻ'],
      finalAnswerHtml: `Đáp số Đề 3: <b>26 tấm thẻ</b> (25 chuồng cặp tổng 51: xấu nhất bốc 25 thẻ mỗi cặp 1 thẻ + 1 thẻ chốt hạ = 26).`,
      solutionHtml: `
        <p><b>Bước 1 (Thiết kế "Chuồng bồ câu" theo tổng mục tiêu 51):</b> Ghép 50 số từ 1 đến 50 thành <b>25 cặp rời nhau</b> có tổng bằng 51: <code>{1, 50}, {2, 49}, {3, 48}, ..., {25, 26}</code>.</p>
        <p><b>Bước 2 (Xét kịch bản xấu nhất):</b> Ta có thể rút tối đa <code>25</code> tấm thẻ mà chưa có cặp nào tổng bằng 51 (ví dụ rút toàn bộ các số từ <code>1</code> đến <code>25</code> — mỗi chuồng đúng 1 thẻ). Khi rút tấm thẻ thứ <b>26</b>, theo nguyên lý Dirichlet chắc chắn có ít nhất một chuồng chứa đủ cả 2 thẻ, tạo ra tổng bằng <code>51</code>!</p>
      `
    },

    202: {
      title: 'Đề 3 (2025 AMC 8 • Problem 25): Tổng Diện Tích Của Mọi Đường Đi Trên Lưới Hình Thoi 5×5',
      exam: '2025 AMC 8 • Problem 25 (Câu cuối)',
      contestRegion: 'us',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề chính thức 2025 AMC 8 – Câu 25 (Câu khó nhất đề)]:</b></p>
        <p>Trên một lưới hình thoi gồm <code>5 × 5</code> ô vuông đơn vị (đặt nghiêng sao cho đỉnh dưới cùng và đỉnh trên cùng nằm trên trục thẳng đứng), Makayla vẽ tất cả các đường đi ngắn nhất gồm <code>10 bước</code> từ đỉnh dưới cùng lên đỉnh trên cùng (mỗi bước đi lên theo hướng Đông-Bắc hoặc Tây-Bắc dọc cạnh ô vuông). Với mỗi đường đi, cô tính diện tích phần lưới nằm giữa đường đi đó và hai cạnh biên bên phải của hình thoi.</p>
        <p><b>Câu hỏi:</b> Tính <b>tổng diện tích</b> thu được trên tất cả các đường đi hợp lệ!</p>
      `,
      answerPlaceholder: 'Nhập tổng diện tích của mọi đường đi...',
      acceptedAnswers: ['3150'],
      finalAnswerHtml: `Đáp số Đề 3: <b>3150</b> (Có <code>C(10,5) = 252</code> đường đi chia thành <code>126</code> cặp đối xứng, mỗi cặp có tổng diện tích đúng bằng <code>25</code> ⇒ <code>126 × 25 = 3150</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Đếm tổng số lộ trình ngắn nhất):</b> Mỗi đường đi từ đáy lên đỉnh gồm đúng 5 bước Đông-Bắc và 5 bước Tây-Bắc nên tổng số đường đi là <span class="m-inline">${binom(10, 5)} = ${frac('10×9×8×7×6','120')} = <b>252</b></span> đường.</p>
        <p><b>Bước 2 (Tuyệt chiêu Ghép cặp Đối xứng Gương!):</b> Xoay hình thoi lại thành hình vuông <code>5 × 5</code> có diện tích <code>25</code>: với mỗi đường đi <code>P</code> (chia hình vuông thành miền trái <span class="m-inline">L(P)</span> và miền phải <span class="m-inline">R(P)</span> sao cho <span class="m-inline">L(P) + R(P) = 25</span>), xét đường đi đối xứng <span class="m-inline">P'</span> (đổi mọi bước Đông-Bắc ↔ Tây-Bắc). Khi đó phần bên phải của <span class="m-inline">P'</span> bằng đúng phần bên trái của <code>P</code>: <span class="m-inline">R(P') = L(P)</span>!</p>
        <p>Suy ra <span class="m-inline">R(P) + R(P') = R(P) + L(P) = 25</span> cho mọi đường! Nghĩa là diện tích trung bình bên phải mỗi đường bằng <span class="m-inline">${frac('25','2')}</span>, và tổng diện tích trên cả 252 đường bằng <span class="m-inline">252 × ${frac('25','2')} = 126 × 25 = <b>3150</b></span>!</p>
      `
    },

    203: {
      title: 'Đề 3 (2024 MATHCOUNTS Chapter Sprint): Cân Bằng Điểm Trung Bình Thi Thử AMC 8',
      exam: '2024 MATHCOUNTS Chapter Sprint',
      contestRegion: 'us',
      contestYear: 2024,
      statementHtml: `
        <p><b>[Đề thi MATHCOUNTS Chapter Sprint 2024–2025]:</b></p>
        <p>Câu lạc bộ Toán của trường chia làm hai phòng thi thử AMC 8: Phòng A có <code>18</code> học sinh với điểm trung bình là <code>19.0</code> điểm; Phòng B đạt điểm trung bình là <code>24.0</code> điểm. Biết điểm trung bình chung của toàn bộ câu lạc bộ (gộp cả hai phòng) đúng bằng <code>21.0</code> điểm.</p>
        <p><b>Câu hỏi:</b> Hỏi Phòng B có bao nhiêu học sinh?</p>
      `,
      answerPlaceholder: 'Nhập số học sinh của Phòng B...',
      acceptedAnswers: ['12', '12 hoc sinh', '12 học sinh'],
      finalAnswerHtml: `Đáp số Đề 3: <b>12 học sinh</b> (Cánh tay đòn quanh mốc 21 là <code>2 : 3</code> ⇒ Sĩ số tỉ lệ nghịch <code>3 : 2</code> ⇒ <code>18 : 12</code>!).`,
      solutionHtml: `
        <p><b>Giải nhanh 10 giây bằng Quy tắc Đòn bẩy Archimedes:</b> Đặt điểm tựa tại điểm trung bình chung <code>21</code>:<br/>
        • Khoảng cách từ Phòng A (19 điểm) tới điểm tựa: <span class="m-inline">21 − 19 = 2</span>.<br/>
        • Khoảng cách từ Phòng B (24 điểm) tới điểm tựa: <span class="m-inline">24 − 21 = 3</span>.</p>
        <p>Cân bằng mô-men hai vế: <span class="m-inline">18 × 2 = n<sub>B</sub> × 3 ⇒ 36 = 3·n<sub>B</sub> ⇒ n<sub>B</sub> = <b>12 học sinh</b></span>.</p>
      `
    },

    204: {
      title: 'Đề 3 (2026 AMC 8 • Problem 15): Dán Khối Lập Phương Giấu Kín Các Mặt Tô Đậm',
      exam: '2026 AMC 8 • Problem 15',
      contestRegion: 'us',
      contestYear: 2026,
      statementHtml: `
        <p><b>[Đề chính thức 2026 AMC 8 – Câu 15]:</b></p>
        <p>Elijah có một bộ sưu tập lớn gồm các khối lập phương gỗ giống hệt nhau: mỗi khối có <code>4</code> mặt để trơn và <b><code>2</code> mặt được tô đậm chung nhau một cạnh</b>. Cậu dán một số khối lập phương lại với nhau theo kiểu khít mặt-áp-mặt.</p>
        <p><b>Câu hỏi:</b> Elijah cần dán <b>ít nhất bao nhiêu khối lập phương</b> để đảm bảo không có bất kỳ mặt tô đậm nào lộ ra bên ngoài, dù xoay khối hình theo hướng nào đi nữa?</p>
      `,
      answerPlaceholder: 'Nhập số khối lập phương ít nhất...',
      acceptedAnswers: ['4', '4 khoi', '4 khối'],
      finalAnswerHtml: `Đáp số Đề 3: <b>4 khối lập phương</b> (Xếp thành cụm vuông <code>2 × 2 × 1</code> xoay 4 góc tô đậm chụm vào trục tâm ở giữa!).`,
      solutionHtml: `
        <p><b>Bước 1 (Chứng minh không thể ít hơn 4 khối):</b> Trên mỗi khối lập phương, 2 mặt tô đậm vuông góc với nhau tạo thành một "góc chữ L" 90° bên ngoài. Muốn che kín mặt tô đậm thứ nhất cần áp vào 1 khối thứ hai; nhưng khối thứ hai cũng có 2 mặt đậm vuông góc nên dây chuyền che mặt vuông góc phải khép thành một <b>vòng chu trình 360° quanh một cạnh trục chung</b>, đòi hỏi ít nhất <span class="m-inline">360° / 90° = 4</span> khối!</p>
        <p><b>Bước 2 (Chỉ ra cấu hình 4 khối):</b> Xếp 4 khối lập phương thành tầng phẳng <code>2 × 2 × 1</code> sao cho cạnh chung giữa 2 mặt tô đậm của cả 4 khối đều chụm trùng vào trục đứng ở tâm khối <code>2 × 2 × 1</code>. Khi đó toàn bộ <span class="m-inline">4 × 2 = 8</span> mặt tô đậm úp khít vào nhau từng đôi một ở bên trong, mặt ngoài 100% là mặt gỗ trơn!</p>
      `
    },

    205: {
      title: 'Đề 3 (2025 MATHCOUNTS Target): Tia Laser Góc Lệch Đi Qua Điểm (3, 2) Trong Phòng Gương 12×10',
      exam: '2025 MATHCOUNTS Target',
      contestRegion: 'us',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi MATHCOUNTS Target Round 2024–2025]:</b></p>
        <p>Trong căn phòng gương hình chữ nhật <code>12 m × 10 m</code> (góc <code>A</code> tại gốc tọa độ <code>(0, 0)</code>), một tia laser được bắn ra từ góc <code>A(0, 0)</code> đi thẳng qua điểm <code>(3, 2)</code> (tức xiên theo tỉ lệ 3 ngang : 2 dọc, không phải góc 45°!). Tia sáng phản xạ liên tiếp trên các vách gương cho tới khi trúng lần đầu vào một góc phòng.</p>
        <p><b>Câu hỏi:</b> Tia laser đã phản xạ trên các bức tường gương tất cả <b>bao nhiêu lần</b> trước khi lọt vào cảm biến ở góc phòng?</p>
      `,
      answerPlaceholder: 'Nhập tổng số lần phản xạ trên gương...',
      acceptedAnswers: ['7', '7 lan', '7 lần'],
      finalAnswerHtml: `Đáp số Đề 3: <b>7 lần phản xạ</b> (Đi tới góc ảo <code>(60, 40) = (5×12, 4×10)</code> ⇒ Cắt <code>(5−1) + (4−1) = 7</code> vách gương!).`,
      solutionHtml: `
        <p><b>Bước 1 (Trải phẳng nhân bản phòng gương cho tia góc bất kỳ!):</b> Trong không gian gương trải phẳng, tia laser giữ nguyên phương thẳng <span class="m-inline">y = ${frac('2','3')}x</span>. Các góc phòng ảo có tọa độ dạng <span class="m-inline">(12m, 10n)</span> với <code>m, n</code> nguyên dương.</p>
        <p><b>Bước 2 (Tìm góc phòng ảo đầu tiên tia đi qua):</b> Thay <span class="m-inline">x = 12m, y = 10n</span> vào phương trình tia:</p>
        <div class="math-block">10n = ${frac('2','3')} × 12m &nbsp;⇔&nbsp; 10n = 8m &nbsp;⇔&nbsp; 5n = 4m</div>
        <p>Nghiệm nguyên dương nhỏ nhất là <b>m = 5</b> (qua 5 phòng ngang, cắt <code>5 − 1 = 4</code> gương dọc) và <b>n = 4</b> (qua 4 phòng dọc, cắt <code>4 − 1 = 3</code> gương ngang). Vì <code>(5, 4)</code> là nghiệm nhỏ nhất nên tia không chạm góc nào sớm hơn ⇒ Tổng số lần phản xạ là <span class="m-inline">4 + 3 = <b>7 lần</b></span>.</p>
      `
    },

    206: {
      title: 'Đề 3 (2024 AMC 8 • Problem 16): Xếp 81 Số Vào Lưới 9×9 Tối Thiểu Hóa Hàng Cột Chia Hết Cho 3',
      exam: '2024 AMC 8 • Problem 16',
      contestRegion: 'us',
      contestYear: 2024,
      statementHtml: `
        <p><b>[Đề chính thức 2024 AMC 8 – Câu 16]:</b></p>
        <p>Minh điền các số nguyên từ <code>1</code> đến <code>81</code> vào 81 ô của bảng vuông <code>9 × 9</code> theo một thứ tự nào đó, rồi tính tích của các số trên từng hàng và trên từng cột (gồm 9 hàng và 9 cột).</p>
        <p><b>Câu hỏi:</b> Tổng số lượng các hàng và các cột có tích <b>chia hết cho <code>3</code></b> có giá trị <b>nhỏ nhất</b> là bao nhiêu?</p>
      `,
      answerPlaceholder: 'Nhập tổng số hàng + cột nhỏ nhất...',
      acceptedAnswers: ['11'],
      finalAnswerHtml: `Đáp số Đề 3: <b>11</b> (Gom toàn bộ 27 bội số của 3 vào vùng giao <code>5 hàng × 6 cột = 30 ≥ 27</code> ô ⇒ <code>5 + 6 = 11</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Điều kiện để tích chia hết cho 3):</b> Vì 3 là số nguyên tố, tích của một hàng (hoặc một cột) chia hết cho 3 khi và chỉ khi hàng (hoặc cột) đó chứa <b>ít nhất một số chia hết cho 3</b>. Từ <code>1</code> đến <code>81</code> có tất cả <span class="m-inline">81 / 3 = <b>27</b></span> bội số của 3.</p>
        <p><b>Bước 2 (Đánh giá giao của r hàng và c cột):</b> Giả sử có đúng <code>r</code> hàng và <code>c</code> cột có tích chia hết cho 3. Khi đó toàn bộ <code>27</code> số chia hết cho 3 bắt buộc phải nằm gọn trong các ô thuộc giao của <code>r</code> hàng và <code>c</code> cột này! Mà giao của <code>r</code> hàng và <code>c</code> cột chỉ có đúng <span class="m-inline">r × c</span> ô, nên:</p>
        <div class="math-block">r × c ≥ 27</div>
        <p><b>Bước 3 (Cực tiểu hóa tổng r + c):</b> Nếu <span class="m-inline">r + c ≤ 10</span> thì tích lớn nhất chỉ là <span class="m-inline">5 × 5 = 25 &lt; 27</span> (không đủ ô chứa 27 bội của 3!). Với <span class="m-inline">r + c = 11</span>, chọn <code>r = 5</code> hàng đầu và <code>c = 6</code> cột đầu tạo ra vùng chữ nhật <code>5 × 6 = 30 ≥ 27</code> ô, xếp vừa đủ cả 27 bội của 3 (và phủ đủ cả 5 hàng, 6 cột đó). Vậy giá trị nhỏ nhất là <b>11</b>.</p>
      `
    },

    // =========================================================================
    // CẤP ĐỘ LỚP 8 (301 -> 306)
    // =========================================================================
    301: {
      title: 'Đề 3 (SASMO & HSG Toán 8 Năm 2025): Số Dư Của 2024²⁰²⁵ + 2025²⁰²⁶ Khi Chia Cho 7',
      exam: 'HSG Toán 8 & SASMO 2025',
      contestRegion: 'vn',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Học sinh giỏi Toán 8 &amp; SASMO 2025]:</b></p>
        <p>Tìm số dư của phép chia biểu thức lũy thừa tầng lớn sau đây cho <b><code>7</code></b>:</p>
        <div class="math-block">A = 2024<sup>2025</sup> + 2025<sup>2026</sup></div>
      `,
      answerPlaceholder: 'Nhập số dư khi chia cho 7 (từ 0 đến 6)...',
      acceptedAnswers: ['3', 'du 3', 'dư 3'],
      finalAnswerHtml: `Đáp số Đề 3: Số dư là <b>3</b> (<code>2024 ≡ 1 (mod 7)</code> và <code>2025 ≡ 2 (mod 7)</code> có chu kỳ mũ 3 ⇒ <code>1 + 2¹ = 3</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Hạ cơ số theo modulo 7):</b> Thực hiện phép chia <span class="m-inline">2024 = 7 × 289 + 1 ≡ 1 (mod 7)</span>, suy ra liền <span class="m-inline">2025 ≡ 2 (mod 7)</span>.</p>
        <p><b>Bước 2 (Hạ số mũ theo chu kỳ Fermat / bậc của 2 mod 7):</b><br/>
        • <span class="m-inline">2024<sup>2025</sup> ≡ 1<sup>2025</sup> = 1 (mod 7)</span>.<br/>
        • Vì <span class="m-inline">2³ = 8 ≡ 1 (mod 7)</span> (chu kỳ chỉ dài 3 nhịp, ngắn hơn cả Fermat nhỏ 6 nhịp!) và <span class="m-inline">2026 = 3 × 675 + 1</span>, nên <span class="m-inline">2025<sup>2026</sup> ≡ 2<sup>3×675 + 1</sup> ≡ (2³)<sup>675</sup> · 2¹ ≡ 2 (mod 7)</span>.</p>
        <p><b>Bước 3:</b> Cộng hai số dư được <span class="m-inline">A ≡ 1 + 2 = <b>3</b> (mod 7)</span>.</p>
      `
    },

    302: {
      title: 'Đề 3 (2025 MATHCOUNTS State / AMC 10): Phân Tích Nhân Tử Simon Có Hệ Số Bất Đối Xứng',
      exam: '2025 MATHCOUNTS State',
      contestRegion: 'us',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi MATHCOUNTS State / AMC 10 2024–2025]:</b></p>
        <p>Có tất cả bao nhiêu cặp số <b>nguyên dương</b> <code>(a, b)</code> thỏa mãn phương trình sau?</p>
        <div class="math-block">ab − 3a − 5b = 9</div>
      `,
      answerPlaceholder: 'Nhập số cặp nghiệm nguyên dương (a, b)...',
      acceptedAnswers: ['8', '8 cap', '8 cặp'],
      finalAnswerHtml: `Đáp số Đề 3: <b>8 cặp nghiệm nguyên dương</b> (Ứng với 8 ước nguyên dương của <code>24</code> từ <code>(a − 5)(b − 3) = 24</code>; các cặp ước âm đều bị loại).`,
      solutionHtml: `
        <p><b>Bước 1 (Áp dụng SFFT cộng bù 3 × 5 = 15):</b></p>
        <div class="math-block">ab − 3a − 5b + 15 = 9 + 15 &nbsp;⇔&nbsp; (a − 5)(b − 3) = 24</div>
        <p><b>Bước 2 (Đếm ước dương &amp; Kiểm tra chặt chẽ bẫy ước âm!):</b><br/>
        • <b>Nhánh ước dương:</b> Số <span class="m-inline">24 = 2³ × 3¹</span> có <span class="m-inline">(3 + 1)(1 + 1) = 8</span> ước nguyên dương. Mỗi ước dương <code>d</code> cho <span class="m-inline">a = 5 + d &gt; 5</span> và <span class="m-inline">b = 3 + 24/d &gt; 3</span> đều nguyên dương ⇒ Có <b>8</b> cặp.<br/>
        • <b>Nhánh ước âm (Bắt buộc kiểm tra!):</b> Vì <code>a ≥ 1, b ≥ 1</code> nên <span class="m-inline">a − 5 ≥ −4</span> và <span class="m-inline">b − 3 ≥ −2</span>. Khi tích hai số âm bằng <code>24</code>, tích trị tuyệt đối của chúng tối đa chỉ là <span class="m-inline">4 × 2 = 8 &lt; 24</span>! Vậy không có cặp ước âm nào thỏa mãn. Kết luận có đúng <b>8 cặp</b>.</p>
      `
    },

    303: {
      title: 'Đề 3 (2025 MATHCOUNTS Target / AMC 10): Mass Points Với Tỉ Số Cạnh Không Đối Xứng',
      exam: '2025 MATHCOUNTS Target',
      contestRegion: 'us',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi MATHCOUNTS Target / AMC 10 2024–2025]:</b></p>
        <p>Cho tam giác <code>ABC</code> có diện tích <code>180 cm²</code>. Trên cạnh <code>BC</code> lấy điểm <code>D</code> sao cho <code>BD : DC = 2 : 3</code>; trên cạnh <code>CA</code> lấy điểm <code>E</code> sao cho <code>CE : EA = 1 : 2</code>. Hai đoạn thẳng <code>AD</code> và <code>BE</code> cắt nhau tại <code>P</code>.</p>
        <p><b>Câu hỏi:</b> Tính diện tích tam giác <code>ABP</code> (theo <code>cm²</code>)!</p>
      `,
      answerPlaceholder: 'Nhập diện tích tam giác ABP...',
      acceptedAnswers: ['60', '60 cm2', '60 cm²'],
      finalAnswerHtml: `Đáp số Đề 3: <b>60 cm²</b> (Khối lượng 3 đỉnh là <code>m_A = 1, m_B = 3, m_C = 2</code> ⇒ <code>S(ABP) = 2/(1+3+2) × 180 = 60 cm²</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Đặt khối lượng cân bằng hai cạnh BC và CA tại đỉnh chung C):</b> Chọn <span class="m-inline">m<sub>C</sub> = 2</span>.<br/>
        • Cân bằng thanh <code>BC</code> tại <code>D</code> (<span class="m-inline">BD : DC = 2 : 3</span>): <span class="m-inline">2·m<sub>B</sub> = 3·m<sub>C</sub> = 6 ⇒ m<sub>B</sub> = 3</span> (khối lượng tổng hợp tại D là <span class="m-inline">m<sub>D</sub> = 3 + 2 = 5</span>).<br/>
        • Cân bằng thanh <code>CA</code> tại <code>E</code> (<span class="m-inline">CE : EA = 1 : 2</span>): <span class="m-inline">1·m<sub>C</sub> = 2·m<sub>A</sub> ⇒ 2 = 2·m<sub>A</sub> ⇒ m<sub>A</sub> = 1</span>.</p>
        <p><b>Bước 2 (Tính diện tích trong 5 giây):</b> Trên thanh <code>AD</code> cân bằng tại <code>P</code> ta có <span class="m-inline">AP : PD = m<sub>D</sub> : m<sub>A</sub> = 5 : 1 ⇒ AP / AD = 5/6</span>. Mặt khác <span class="m-inline">S<sub>ABD</sub> = ${frac('2','2+3')} × 180 = 72 cm²</span>. Suy ra <span class="m-inline">S<sub>ABP</sub> = ${frac('5','6')} × 72 = <b>60 cm²</b></span>.</p>
      `
    },

    304: {
      title: 'Đề 3 (Chuyên Toán Tuyên Quang 2025–2026): Xác Suất Rút Hai Thẻ Có Tích Là Số Chẵn',
      exam: 'Đề Chuyên Toán Tuyên Quang 2025–2026',
      contestRegion: 'vn',
      contestYear: 2026,
      statementHtml: `
        <p><b>[Đề thi chính thức vào lớp 10 Chuyên Toán Tuyên Quang 2025 – 2026]:</b></p>
        <p>Cho hai hộp đựng thẻ kín: <b>Hộp I</b> gồm 5 tấm thẻ đánh số từ <code>1</code> đến <code>5</code>; <b>Hộp II</b> gồm 5 tấm thẻ đánh số từ <code>6</code> đến <code>10</code>. Rút ngẫu nhiên ở mỗi hộp một tấm thẻ.</p>
        <p><b>Câu hỏi:</b> Tính xác suất để <b>tích hai số</b> ghi trên hai tấm thẻ rút được là một <b>số chẵn</b>! <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập xác suất tối giản a/b (ví dụ: 19/25)...',
      acceptedAnswers: ['19/25', '0.76', '0,76', '76%'],
      finalAnswerHtml: `Đáp số Đề 3: <b>19/25</b> (hay <code>0.76</code>: dùng biến cố đối tích lẻ <code>1 − (3 × 2) / 25 = 19/25</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Không gian mẫu):</b> Rút mỗi hộp 1 thẻ có tất cả <span class="m-inline">5 × 5 = 25</span> kết quả đồng khả năng.</p>
        <p><b>Bước 2 (Xét biến cố đối "Tích là số lẻ"):</b> Tích hai số nguyên là số lẻ khi và chỉ khi <b>cả hai số đều là số lẻ</b>:<br/>
        • Hộp I <code>{1, 2, 3, 4, 5}</code> có <code>3</code> thẻ lẻ (<code>1, 3, 5</code>).<br/>
        • Hộp II <code>{6, 7, 8, 9, 10}</code> có <code>2</code> thẻ lẻ (<code>7, 9</code>).<br/>
        Số cặp cho tích lẻ là <span class="m-inline">3 × 2 = 6</span> cặp ⇒ Xác suất tích chẵn là <span class="m-inline">1 − ${frac('6','25')} = <b>${frac('19','25')}</b></span>.</p>
      `
    },

    305: {
      title: 'Đề 3 (Đề HSG Toán 8–9 & Thi Chuyên 2025): Chọn Điểm Rơi Lệch Hệ Số a + 2b = 8',
      exam: 'Đề HSG Toán 8–9 & Chuyên 2025',
      contestRegion: 'vn',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Học sinh giỏi &amp; Tuyển sinh Chuyên Toán 2024–2025]:</b></p>
        <p>Cho hai số thực dương <code>a, b</code> thỏa mãn điều kiện ràng buộc <span class="m-inline">a + 2b = 8</span>. Tìm <b>giá trị nhỏ nhất</b> của biểu thức:</p>
        <div class="math-block">Q = ${frac('2', 'a')} + ${frac('9', 'b')}</div>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của Q...',
      acceptedAnswers: ['4'],
      finalAnswerHtml: `Đáp số Đề 3: <b>Q<sub>min</sub> = 4</b>, đạt được tại điểm rơi <code>a = 2, b = 3</code>.`,
      solutionHtml: `
        <p><b>Bước 1 (Đồng bộ mẫu số với giả thiết <code>a + 2b = 8</code>):</b> Nhân cả tử và mẫu của phân thức thứ hai với <code>2</code> để xuất hiện mẫu <code>2b</code>, đồng thời đưa thừa số chung <code>2</code> ra ngoài để hai tử số đều là số chính phương:</p>
        <div class="math-block">Q = ${frac('2','a')} + ${frac('18','2b')} = 2 · (${frac('1²','a')} + ${frac('3²','2b')})</div>
        <p><b>Bước 2 (Áp dụng BĐT Cauchy–Schwarz dạng Engel / Titu):</b></p>
        <div class="math-block">Q ≥ 2 · ${frac('(1 + 3)²', 'a + 2b')} = 2 · ${frac('16', '8')} = <b>4</b></div>
        <p>Dấu bằng xảy ra khi và chỉ khi <span class="m-inline">${frac('1','a')} = ${frac('3','2b')}</span> kết hợp <span class="m-inline">a + 2b = 8</span> ⇒ <span class="m-inline">a = 2, 2b = 6 ⇒ b = 3</span> (thử lại: <span class="m-inline">2/2 + 9/3 = 1 + 3 = 4</span> ✓).</p>
      `
    },

    306: {
      title: 'Đề 3 (IKMC Kangaroo Junior & Chuyên Tin 2025): Trò Chơi Bẻ Thanh Sô-Cô-La 6×8',
      exam: 'Kangaroo Junior & Chuyên Tin 2025',
      contestRegion: 'intl',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi Toán Quốc tế Kangaroo Junior &amp; Tuyển sinh Chuyên Tin 2024–2025]:</b></p>
        <p>Trên bàn có một thanh sô-cô-la hình chữ nhật gồm <code>6 × 8</code> ô vuông đơn vị. An và Bình luân phiên chơi trò bẻ sô-cô-la (An đi trước): ở mỗi lượt, người chơi chọn một mảnh sô-cô-la đang có nhiều hơn 1 ô rồi bẻ thẳng dọc theo một rãnh chia ô để tách mảnh đó thành <b>hai mảnh nhỏ hơn</b>. Ai đến lượt mình mà trên bàn toàn các ô đơn <code>1 × 1</code> (không thể bẻ tiếp) là thua cuộc.</p>
        <p><b>Câu hỏi:</b> Ván chơi kết thúc sau đúng <b>bao nhiêu lượt bẻ tất cả</b>?</p>
      `,
      answerPlaceholder: 'Nhập tổng số lượt bẻ của ván chơi...',
      acceptedAnswers: ['47', '47 luot', '47 lượt'],
      finalAnswerHtml: `Đáp số Đề 3: <b>47 lượt bẻ</b> (Bất biến hoàn toàn với mọi cách bẻ! Vì 47 là số lẻ nên An đi trước luôn thắng mà không cần chiến thuật!).`,
      solutionHtml: `
        <p><b>Bước 1 (Phát hiện Bất biến số lượng mảnh):</b> Ban đầu trên bàn có đúng <code>1</code> mảnh lớn. Khi trò chơi kết thúc, toàn bộ thanh <code>6 × 8</code> đã bị tách rời thành <span class="m-inline">6 × 8 = 48</span> mảnh đơn <code>1 × 1</code>.</p>
        <p><b>Bước 2 (Đếm độ biến thiên mỗi nước đi):</b> Dù người chơi chọn mảnh nào hay bẻ ngang/dọc ra sao, mỗi lượt bẻ luôn biến 1 mảnh thành 2 mảnh ⇒ Tổng số mảnh trên bàn luôn tăng thêm đúng <b>+1</b> sau mỗi lượt!</p>
        <p>Vậy để đi từ <code>1</code> mảnh lên <code>48</code> mảnh, ván chơi <b>bắt buộc phải trải qua cố định <span class="m-inline">48 − 1 = 47</span> lượt bẻ</b> (lượt thứ 47 luôn thuộc về An nên An thắng tự động 100%!).</p>
      `
    },

    // =========================================================================
    // CẤP ĐỘ LỚP 9 (401 -> 406)
    // =========================================================================
    401: {
      title: 'Đề 3 (Tuyển Sinh Vào 10 Chuyên Toán 2025): Khử Biểu Thức Viète Bất Đối Xứng Bậc 4',
      exam: 'Đề Vào 10 Chuyên Toán 2024–2025',
      contestRegion: 'vn',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi vào lớp 10 Chuyên Toán năm học 2024 – 2025]:</b></p>
        <p>Gọi <span class="m-inline">x₁, x₂</span> là hai nghiệm phân biệt của phương trình bậc hai <span class="m-inline">x² − 5x + 2 = 0</span>. Không giải phương trình, hãy tính giá trị của biểu thức <b>bất đối xứng</b> sau:</p>
        <div class="math-block">M = x₁⁴ + 5x₂³ − 2x₂²</div>
      `,
      answerPlaceholder: 'Nhập giá trị chính xác của M...',
      acceptedAnswers: ['433'],
      finalAnswerHtml: `Đáp số Đề 3: <b>M = 433</b> (Vì <code>x₂² − 5x₂ + 2 = 0 ⇒ 5x₂³ − 2x₂² = x₂⁴</code>, biến <code>M</code> về tổng đối xứng <code>x₁⁴ + x₂⁴ = 21² − 8 = 433</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Thủ thuật dùng chính phương trình gốc khử tính bất đối xứng):</b> Vì <span class="m-inline">x₂</span> là nghiệm của <span class="m-inline">x² − 5x + 2 = 0</span> nên <span class="m-inline">x₂² = 5x₂ − 2</span>. Nhân cả hai vế với <span class="m-inline">x₂²</span> ta được ngay:</p>
        <div class="math-block">x₂⁴ = 5x₂³ − 2x₂²</div>
        <p>Thay vào biểu thức đề bài, sự bất đối xứng biến mất hoàn toàn: <span class="m-inline">M = x₁⁴ + x₂⁴</span>!</p>
        <p><b>Bước 2 (Tính tổng lũy thừa bậc 4 theo Viète):</b> Ta có <span class="m-inline">x₁ + x₂ = 5</span> và <span class="m-inline">x₁x₂ = 2</span>:<br/>
        • <span class="m-inline">S₂ = x₁² + x₂² = 5² − 2(2) = 21</span>.<br/>
        • <span class="m-inline">M = S₄ = S₂² − 2(x₁x₂)² = 21² − 2(2²) = 441 − 8 = <b>433</b></span>.</p>
      `
    },

    402: {
      title: 'Đề 3 (AMC 10 & AIME 2024–2025): Bài Toán Ngược Tìm Bánh Xe Lớn Từ Viên Bi Nhỏ',
      exam: 'AMC 10 & AIME 2024–2025',
      contestRegion: 'us',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi AMC 10 / AIME 2024–2025]:</b></p>
        <p>Ba đường tròn nằm về cùng một phía của đường thẳng <code>d</code>, đôi một tiếp xúc ngoài với nhau và cả ba đều tiếp xúc với đường thẳng <code>d</code>. Biết đường tròn nhỏ nhất nằm ở khe giữa hai đường tròn kia có bán kính <code>r = 4 cm</code>, và một trong hai đường tròn lớn có bán kính <code>R₁ = 9 cm</code>.</p>
        <p><b>Câu hỏi:</b> Tính bán kính <code>R₂</code> của đường tròn lớn còn lại (theo đơn vị <code>cm</code>)!</p>
      `,
      answerPlaceholder: 'Nhập bán kính R₂ (theo cm)...',
      acceptedAnswers: ['36', '36 cm'],
      finalAnswerHtml: `Đáp số Đề 3: <b>R₂ = 36 cm</b> (<code>1/√4 = 1/√9 + 1/√R₂ ⇒ 1/2 − 1/3 = 1/6 = 1/√R₂ ⇒ R₂ = 36</code>).`,
      solutionHtml: `
        <p><b>Áp dụng hệ thức tiếp tuyến chung 3 đường tròn tiếp xúc:</b> Đường tròn nhỏ <code>r = 4</code> nằm ở khe giữa hai đường tròn <code>R₁ = 9</code> và <code>R₂</code> nên:</p>
        <div class="math-block">${frac('1','√r')} = ${frac('1','√R₁')} + ${frac('1','√R₂')} &nbsp;⇒&nbsp; ${frac('1','2')} = ${frac('1','3')} + ${frac('1','√R₂')}</div>
        <p>Chuyển vế thu được <span class="m-inline">${frac('1','√R₂')} = ${frac('1','2')} − ${frac('1','3')} = ${frac('1','6')} ⇒ √R₂ = 6 ⇒ R₂ = <b>36 cm</b></span>.</p>
      `
    },

    403: {
      title: 'Đề 3 (AMC 10 & Tuyển Sinh Chuyên Tin 2025): Lát Hành Lang 2×8 Bằng Gạch 1×2 Và 2×2',
      exam: 'AMC 10 & Chuyên Tin 2025',
      contestRegion: 'vn',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi AMC 10 &amp; Tuyển sinh vào 10 Chuyên Tin 2024–2025]:</b></p>
        <p>Người ta cần lát kín một lối đi hình chữ nhật kích thước <code>2 × 8</code> bằng các viên gạch chữ nhật <code>1 × 2</code> (có thể đặt ngang hoặc dọc) và các viên gạch hình vuông lớn <code>2 × 2</code>.</p>
        <p><b>Câu hỏi:</b> Hỏi có tất cả bao nhiêu cách lát kín lối đi <code>2 × 8</code> đó?</p>
      `,
      answerPlaceholder: 'Nhập tổng số cách lát...',
      acceptedAnswers: ['171', '171 cach', '171 cách'],
      finalAnswerHtml: `Đáp số Đề 3: <b>171 cách lát</b> (Dãy truy hồi Jacobsthal <code>aₙ = aₙ₋₁ + 2·aₙ₋₂</code>: <code>1, 3, 5, 11, 21, 43, 85, 171</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập hệ thức truy hồi ở cột cuối thứ n):</b> Gọi <span class="m-inline">a<sub>n</sub></span> là số cách lát bảng <code>2 × n</code>:<br/>
        • Nếu cột cuối được phủ bởi <b>1 viên 1×2 đặt dọc</b>: phần còn lại là <code>2 × (n−1)</code> có <span class="m-inline">a<sub>n−1</sub></span> cách.<br/>
        • Nếu 2 cột cuối được phủ bởi <b>2 viên 1×2 đặt ngang chồng lên nhau</b> HOẶC <b>1 viên vuông 2×2</b> (có <b>2 cách</b> chọn kiểu phủ khối 2×2 cuối): phần còn lại <code>2 × (n−2)</code> có <span class="m-inline">2·a<sub>n−2</sub></span> cách.</p>
        <p><b>Bước 2 (Tính bảng DP từ n = 1 đến 8):</b> Với <span class="m-inline">a₁ = 1, a₂ = 3</span> và <span class="m-inline">a<sub>n</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub></span>:<br/>
        <code>a₃ = 3 + 2(1) = 5</code> → <code>a₄ = 5 + 2(3) = 11</code> → <code>a₅ = 11 + 2(5) = 21</code> → <code>a₆ = 21 + 2(11) = 43</code> → <code>a₇ = 43 + 2(21) = 85</code> → <code>a₈ = 85 + 2(43) = <b>171</b></code> cách.</p>
      `
    },

    404: {
      title: 'Đề 3 (Tuyển Sinh Vào 10 Chuyên Toán 2025): Khoảng Cách Từ Đỉnh A Tới Trực Tâm Khi ∠A = 60°',
      exam: 'Đề Vào 10 Chuyên Toán 2024–2025',
      contestRegion: 'vn',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Câu hỏi kinh điển trong Đề thi vào 10 Chuyên Toán &amp; AIME 2024–2025]:</b></p>
        <p>Cho tam giác nhọn <code>ABC</code> nội tiếp trong đường tròn <code>(O; R)</code> có bán kính <code>R = 10 cm</code> và góc nội tiếp <code>∠BAC = 60°</code> (hai cạnh <code>AB, AC</code> có thể thay đổi tự do miễn tam giác vẫn nhọn). Gọi <code>H</code> là trực tâm của tam giác <code>ABC</code>.</p>
        <p><b>Câu hỏi:</b> Tính độ dài đoạn thẳng <code>AH</code> (theo đơn vị <code>cm</code>)!</p>
      `,
      answerPlaceholder: 'Nhập độ dài AH (theo cm)...',
      acceptedAnswers: ['10', '10 cm'],
      finalAnswerHtml: `Đáp số Đề 3: <b>AH = 10 cm</b> (Vì <code>∠BOC = 120° ⇒ OM = R·cos 60° = 5 cm ⇒ AH = 2·OM = 10 cm</code> bất biến!).`,
      solutionHtml: `
        <p><b>Bước 1 (Tính khoảng cách OM từ tâm O tới dây BC):</b> Góc nội tiếp <span class="m-inline">∠BAC = 60°</span> chắn cung nhỏ <code>BC</code> nên góc ở tâm <span class="m-inline">∠BOC = 2 × 60° = 120°</span>. Gọi <code>M</code> là trung điểm <code>BC</code>, tam giác vuông <code>OMB</code> có <span class="m-inline">∠BOM = 60°</span> và cạnh huyền <span class="m-inline">OB = R = 10 cm</span> ⇒ <span class="m-inline">OM = OB · cos 60° = 10 × ${frac('1','2')} = 5 cm</span>.</p>
        <p><b>Bước 2 (Áp dụng bổ đề bất biến trực tâm):</b> Kẻ đường kính <code>BK</code> thì <code>AHCK</code> là hình bình hành nên <span class="m-inline">AH = CK = 2 · OM = 2 × 5 = <b>10 cm</b></span> (luôn bằng đúng bán kính <code>R</code> mỗi khi <code>∠A = 60°</code>!).</p>
      `
    },

    405: {
      title: 'Đề 3 (Đề Vào 10 Chuyên Toán 2024–2025): Tìm Số Nguyên Tố p Để 2ᵖ + p² Cũng Nguyên Tố',
      exam: 'Đề Chuyên Toán 2024–2025',
      contestRegion: 'vn',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi vào lớp 10 Chuyên Toán KHTN / Chuyên Tỉnh 2024–2025]:</b></p>
        <p>Tìm số nguyên tố <code>p</code> duy nhất sao cho giá trị của biểu thức <span class="m-inline">2<sup>p</sup> + p²</span> cũng là một <b>số nguyên tố</b>!</p>
      `,
      answerPlaceholder: 'Nhập kết quả...',
      acceptedAnswers: ['3', 'p=3', 'p = 3'],
      finalAnswerHtml: `Đáp số Đề 3: <b>3</b> (Chỉ có duy nhất <code>p = 3</code> cho <code>2³ + 3² = 17</code> nguyên tố; mọi <code>p &gt; 3</code> đều làm <code>2ᵖ + p²</code> chia hết cho 3!).`,
      solutionHtml: `
        <p><b>Bước 1 (Thử các số nguyên tố nhỏ với modulo 3):</b><br/>
        • Với <code>p = 2</code>: <span class="m-inline">2² + 2² = 8</span> (hợp số, loại).<br/>
        • Với <code>p = 3</code>: <span class="m-inline">2³ + 3² = 8 + 9 = 17</span> (là số nguyên tố ✓).</p>
        <p><b>Bước 2 (Chứng minh mọi số nguyên tố p &gt; 3 đều vô nghiệm bằng đồng dư mod 3):</b> Khi <code>p &gt; 3</code> là số nguyên tố thì <code>p</code> bắt buộc là <b>số lẻ</b> và <b>không chia hết cho 3</b>:<br/>
        • Vì <code>p</code> lẻ: <span class="m-inline">2<sup>p</sup> ≡ (−1)<sup>p</sup> = −1 (mod 3)</span>.<br/>
        • Vì <code>p ⋮̸ 3</code>: <span class="m-inline">p² ≡ 1 (mod 3)</span>.<br/>
        Cộng vế theo vế: <span class="m-inline">2<sup>p</sup> + p² ≡ −1 + 1 = 0 (mod 3)</span>! Mà <span class="m-inline">2<sup>p</sup> + p² &gt; 3</span> nên luôn là hợp số. Vậy chỉ có duy nhất <b>p = 3</b>.</p>
      `
    },

    406: {
      title: 'Đề 3 (AMC 10B & AIME 2024–2025): Bước Nhảy Ngẫu Nhiên Của Con Ếch Trên Hình Vuông ABCD',
      exam: 'AMC 10B & AIME 2024–2025',
      contestRegion: 'us',
      contestYear: 2025,
      statementHtml: `
        <p><b>[Đề thi AMC 10B / AIME 2024–2025]:</b></p>
        <p>Một con ếch ban đầu ngồi tại đỉnh <code>A</code> của hình vuông <code>ABCD</code>. Cứ mỗi giây, con ếch nhảy sang một trong hai đỉnh kề cạnh với đỉnh nó đang đứng với xác suất bằng nhau là <code>1/2</code>.</p>
        <p><b>Câu hỏi:</b> Tính xác suất để sau đúng <b><code>6 giây</code></b>, con ếch lại đứng ở đỉnh xuất phát <code>A</code>! <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập xác suất tối giản (ví dụ: 1/2)...',
      acceptedAnswers: ['1/2', '0.5', '0,5', '50%'],
      finalAnswerHtml: `Đáp số Đề 3: <b>1/2</b> (Bất biến hoàn toàn cho mọi số bước chẵn <code>2k ≥ 2</code> nhờ tính chất đồ thị hai phía!).`,
      solutionHtml: `
        <p><b>Bước 1 (Tô màu đồ thị hai phía — Bipartite Graph):</b> Tô hai đỉnh chéo <code>{A, C}</code> màu Trắng và hai đỉnh <code>{B, D}</code> màu Đen. Mỗi bước nhảy luôn đổi màu Trắng ↔ Đen! Do đó ở mọi giây <b>lẻ</b> ếch ở <code>{B, D}</code>, và ở mọi giây <b>chẵn</b> ếch chắc chắn ở <code>{A, C}</code>.</p>
        <p><b>Bước 2 (Đối xứng hoàn hảo của bước nhảy từ giây 5 sang giây 6):</b> Tại giây thứ 5 (số lẻ), dù con ếch đang đứng ở <code>B</code> hay đang đứng ở <code>D</code>, hai đỉnh kề cạnh với nó đều chính là <code>A</code> và <code>C</code>! Do đó ở cú nhảy thứ 6, xác suất nó nhảy vào <code>A</code> luôn bằng đúng <b>1/2</b> (và nhảy vào <code>C</code> là <code>1/2</code>) mà không cần tính 5 bước trước đó!</p>
      `
    }
  };
})();
