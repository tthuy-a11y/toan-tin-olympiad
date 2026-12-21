/* ==========================================================================
   HỆ THỐNG ĐỀ SỐ 4 (THỬ THÁCH KHÓ HƠN & BIẾN ĐỔI SÂU CUỐI MỖI DẠNG)
   + METADATA ĐIỂM BIẾN ĐỔI TƯ DUY & GỢI Ý RIÊNG CHO TẤT CẢ 32 DẠNG (128 ĐỀ)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  // Tóm tắt điểm biến đổi của Đề 2 và Đề 3 so với Bài Mẫu (Đề 1) để hiển thị ở cuối mỗi bài
  window.VARIANT_TWIST_NOTES = {
    101: {
      e2: 'Biến đổi từ "số lẻ ước" sang ép chính xác "đúng 3 ước dương" (bình phương của số nguyên tố).',
      e3: 'Biến đổi thực tế (2024 AMC 8): Chuyển bài toán treo áo cách đều c + (c+1)x = 35 về đếm ước của 36.'
    },
    102: {
      e2: 'Biến đổi khoảng cách mẫu số tăng lên 2 đơn vị (1×3, 3×5...) — xuất hiện hệ số 1/2 phía trước.',
      e3: 'Biến đổi từ phép cộng sang phép NHÂN khử dây chuyền bằng hằng đẳng thức k² − 1 = (k−1)(k+1).'
    },
    103: {
      e2: 'Mở rộng từ 2 tập hợp lên cực trị giao nhỏ nhất của 3 tập hợp trong không gian giới hạn.',
      e3: 'Biến đổi tỉ lệ phân số (2024 AMC 8): Kết hợp phân số phần tử với cận dưới giao 2 tập hợp.'
    },
    104: {
      e2: 'Thêm nhiễu dòng nước sông: vận tốc nước tự triệt tiêu hoàn toàn trong tổng vận tốc hai ca-nô!',
      e3: 'Đổi từ chuyển động ngược chiều sang vượt nhau CÙNG CHIỀU có chiều dài thân tàu 180 m.'
    },
    105: {
      e2: 'Đổi từ "luôn thiếu 1" sang "luôn thiếu 2" (cộng thêm 2 đối tượng ảo trước khi lấy BCNN).',
      e3: 'Ứng dụng BCNN của 3 chu kỳ thời gian để đếm số lần trùng pha trong một khung giờ.'
    },
    106: {
      e2: 'Bất biến hiệu hai miền chồng lấn S₁ − S₂ không phụ thuộc vào diện tích phần giao nhau.',
      e3: 'Mở rộng đẳng tích cho chuỗi 3 tam giác răng cưa chung đường cao giữa hai cạnh song song.'
    },
    107: {
      e2: 'Biến đổi khối lặp 6 chữ số FLYFLY = 1001 × FLY kết hợp tối ưu chữ số đôi một khác nhau.',
      e3: 'Biến đổi tổng 4 đại lượng tăng cấp số cộng lệch (x, x+1, x+3, x+6) dễ nhầm biến cuối.'
    },
    108: {
      e2: 'Đổi sang đếm cách phân tích 60 thành tổng các số lẻ liên tiếp bằng tính chẵn lẻ của trung bình cộng.',
      e3: 'Bất biến chọn cột trên bảng 2×10 khi cấm hai số chênh nhau đúng 10 đơn vị (2025 AMC 8).'
    },
    201: {
      e2: 'Bẫy "cạn nguồn": có một màu bi ít hơn ngưỡng cần lấy nên không được nhân đồng loạt!',
      e3: 'Tự thiết kế "chuồng bồ câu" bằng cách ghép 50 số thành 25 cặp có tổng bằng 51.'
    },
    202: {
      e2: 'Kết hợp đồng thời 2 ràng buộc trên lưới: bắt buộc đi qua điểm M(2,2) VÀ tránh điểm chặn Y(4,3).',
      e3: 'Đỉnh cao 2025 AMC 8 Câu 25: Ghép cặp lộ trình đối xứng gương để tính tổng diện tích 252 đường.'
    },
    203: {
      e2: 'Bẫy kinh điển: Vận tốc trung bình cùng quãng đường là Trung bình điều hòa chứ không phải cộng chia đôi!',
      e3: 'Bài toán ngược trên đòn bẩy: Biết hai đầu và điểm cân bằng, tìm khối lượng (sĩ số) bên phải.'
    },
    204: {
      e2: 'Đổi từ khối hộp phẳng sang mặt cong hình trụ tròn với dây quấn xoắn ốc 2 vòng liên tiếp.',
      e3: 'Tư duy lắp ghép 3D (2026 AMC 8): Úp các góc chữ L tô đậm chụm vào trục tâm 360°.'
    },
    205: {
      e2: 'Tăng kích thước phòng gương lên 15×9 (ƯCLN > 1) để thấy vai trò rút gọn tỉ số p : q.',
      e3: 'Phá bỏ góc 45°: Tia laser bắn theo góc xiên bất kỳ đi qua điểm (3, 2) trong phòng 12×10.'
    },
    206: {
      e2: 'Đổi quân Domino 2×1 sang quân Tromino 3×1 — phải nâng cấp từ tô 2 màu lên tô 3 màu đồng dư mod 3!',
      e3: 'Bất biến bao phủ hàng-cột (2024 AMC 8): Nén 27 bội của 3 vào giao r×c ≥ 27 để cực tiểu hóa r + c.'
    },
    207: {
      e2: 'Bù trừ diện tích các hình vành khăn và hình quạt đồng tâm để tìm góc ở tâm ∠BOC = 108°.',
      e3: 'Kết hợp phép quay 90° quanh trung điểm cạnh với nguyên lý bù trừ phần giao hình vuông.'
    },
    208: {
      e2: 'Dùng bình phương tỉ số đồng dạng R² để triệt tiêu hằng số vô tỉ (π − 2) không cần tính toán.',
      e3: 'Đồng bộ hóa thời điểm trên cung đường 3 chặng tốc độ khác nhau để đưa về đối xứng đoạn giữa.'
    },
    301: {
      e2: 'Đổi từ chữ số tận cùng (mod 10) sang đồng dư mod 9 với chu kỳ bậc 6 của Định lý Euler.',
      e3: 'Kết hợp đồng thời hai cơ số lớn 2024 và 2025 với chu kỳ mũ rút gọn mod 7.'
    },
    302: {
      e2: 'Hệ số biến x, y bất đối xứng mang dấu cộng (xy + 3x + 5y = 45) đòi hỏi lọc nghiêm ngặt nghiệm dương.',
      e3: 'Hệ số bất đối xứng mang dấu trừ (ab − 3a − 5b = 9) — phải kiểm tra chặt chẽ bẫy nhánh ước âm!'
    },
    303: {
      e2: 'Kết hợp Mass Points với Định lý Ceva để suy ra ngay tỉ số chia trên cạnh thứ ba AF / FB.',
      e3: 'Đặt khối lượng khi hai tỉ số chia cạnh đều khác 1 (2:3 và 1:2) quanh đỉnh chung C.'
    },
    304: {
      e2: 'Đổi từ điều kiện trị tuyệt đối |x − y| ≤ w sang nửa mặt phẳng tổng x + y ≥ 4 trên hình vuông.',
      e3: 'Xác suất rời rạc kết hợp biến cố đối "tích lẻ" trên 2 hộp thẻ (Đề Chuyên Tuyên Quang 2025–2026).'
    },
    305: {
      e2: 'Bẫy điểm rơi bị chặn: cực tiểu tự do x = 1.5 nằm ngoài miền x ≥ 3 nên phải tách điểm rơi tại biên x = 3!',
      e3: 'Biến đổi hệ số ràng buộc lệch a + 2b = 8 đòi hỏi nhân đồng bộ mẫu số trước khi dùng Titu.'
    },
    306: {
      e2: 'Mở rộng từ 1 đống sỏi sang Nim 2 đống sỏi — dùng chiến thuật phản chiếu cân bằng hai đống!',
      e3: 'Trò chơi không phụ thuộc chiến thuật: dùng bất biến số mảnh (+1 mỗi lượt) chốt cứng số nước đi!'
    },
    307: {
      e2: 'Kết hợp cấu tạo số tận cùng 99 với hiệu hai bình phương k² − 1 để săn cặp nguyên tố sinh đôi.',
      e3: 'Đếm tam giác cân cạnh nguyên có cạnh dài nhất 2025 — cẩn thận điểm giao tam giác đều (2025 AMC 10A).'
    },
    308: {
      e2: 'Mô hình hóa quan hệ không bao hàm thành bài toán cực tiểu n sao cho C(n, ⌊n/2⌋) ≥ 100.',
      e3: 'Biện luận vị trí chèn phần tử N vào dãy số sao cho trung bình cộng gấp đôi trung vị.'
    },
    401: {
      e2: 'Nâng bậc truy hồi Newton lên bậc lẻ S₅ = 4·S₄ − S₃ nối tiếp trực tiếp từ kết quả Bài Mẫu.',
      e3: 'Bẫy biểu thức Viète bất đối xứng (x₁⁴ + 5x₂³ − 2x₂²): dùng chính phương trình gốc nâng bậc khử lệch!'
    },
    402: {
      e2: 'Thay cặp bánh xe chính phương mới (16 và 9) để rèn tốc độ tính phân số tối giản 144/49.',
      e3: 'Đảo ngược bài toán: Cho trước viên bi nhỏ ở khe giữa và 1 bánh xe, giải ngược tìm bánh xe lớn R₂!'
    },
    403: {
      e2: 'Quy hoạch động có điểm gãy: gán cứng dp[5] = 0 tại bậc cầu thang hỏng và tính lan tiếp tới bậc 9.',
      e3: 'Thay đổi hệ số truy hồi sang dãy Jacobsthal aₙ = aₙ₋₁ + 2·aₙ₋₂ khi có thêm gạch vuông 2×2.'
    },
    404: {
      e2: 'Kết hợp công thức Heron và tam giác đồng dạng đường kính ngoại tiếp để tính chính xác bán kính R.',
      e3: 'Cho góc nội tiếp ∠A = 60° cố định thay vì 3 cạnh: chứng minh AH = R = 10 cm hoàn toàn bất biến!'
    },
    405: {
      e2: 'Kẹp biểu thức bậc hai n² + 2n + 12 giữa hai bình phương để thu hẹp miền thử về hữu hạn.',
      e3: 'Dùng đồng dư mod 3 chứng minh 2ᵖ + p² luôn hợp số với mọi số nguyên tố p > 3.'
    },
    406: {
      e2: 'Chuyển từ tính xác suất tại bước n sang giải hệ phương trình Kỳ vọng thời gian quay lại E = 3 giây.',
      e3: 'Đổi đồ thị tam giác sang hình vuông ABCD (đồ thị hai phía) tạo ra xác suất dừng bất biến 1/2.'
    },
    407: {
      e2: 'Mở rộng sang hai đường tròn cắt nhau theo dây cung chung 30 cm bằng trục nối tâm vuông góc dây.',
      e3: 'Hệ phương trình Pythagore cho hai dây cung song song cùng phía cách nhau 2 cm.'
    },
    408: {
      e2: 'Kết hợp đếm bằng hai cách giữa 2 trường với Bổ đề Bắt tay (bậc lẻ ⇒ số đỉnh chẵn) loại nghiệm giả 77!',
      e3: 'Phát hiện đại lượng bất biến đại số Δ = b² − 4ac dưới hai phép biến đổi hệ số đa thức.'
    }
  };

  // 32 ĐỀ SỐ 4 — THỬ THÁCH KHÓ HƠN & BIẾN ĐỔI SÂU CUỐI MỖI DẠNG
  window.EXAM4_CHALLENGES = {
    101: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Chỉ 50 Học Sinh Số Thứ Tự LẺ Đi Qua 100 Tủ Khóa',
      exam: 'Biến Đổi Sâu Olympic Số Học',
      twistSummary: 'Chỉ các học sinh mang số LẺ (1, 3, 5, ..., 99) đi qua ⇒ Phải đếm số lượng ƯỚC LẺ của n, làm xuất hiện thêm họ nghiệm mới 2·v²!',
      statementHtml: `
        <p><b>[Thử thách biến đổi sâu từ Bài Mẫu 100 Tủ Khóa]:</b></p>
        <p>Dọc hành lang vẫn có <code>100</code> chiếc tủ đóng kín đánh số từ <code>1</code> đến <code>100</code>. Nhưng hôm nay các học sinh số chẵn được nghỉ, <b>chỉ có 50 học sinh mang số thứ tự LẺ (<code>1, 3, 5, ..., 99</code>)</b> lần lượt đi qua: học sinh số lẻ <code>k</code> đổi trạng thái mọi chiếc tủ là bội của <code>k</code>.</p>
        <p><b>Câu hỏi:</b> Sau khi cả 50 học sinh số lẻ đi qua, có tất cả <b>bao nhiêu chiếc tủ đang MỞ</b>?</p>
      `,
      answerPlaceholder: 'Nhập tổng số tủ đang mở...',
      acceptedAnswers: ['17', '17 tu', '17 tủ'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Tủ số <code>n</code> chỉ bị chạm bởi các ước dương <b>LẺ</b> của nó! Hãy viết <span class="m-inline">n = 2<sup>a</sup> × m</span> (với <code>m</code> là phần lẻ lớn nhất của <code>n</code>). Mọi ước lẻ của <code>n</code> chính là các ước của <code>m</code>! Vậy khi nào <code>m</code> có số lẻ ước?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Góc nhìn thứ 2 &amp; Bẫy chết người</div><b>Bẫy lớn nhất:</b> Nhiều bạn tưởng bỏ học sinh chẵn thì chỉ còn các số chính phương lẻ (<code>1, 9, 25, 49, 81</code> → 5 tủ) hoặc vẫn 10 tủ! Các bạn quên mất tủ số <b>2</b> (chỉ có 1 ước lẻ là 1 → MỞ!), tủ số <b>8, 18, 32...</b>! Góc nhìn nhanh: <span class="m-inline">n = 2<sup>a</sup>·k²</span> gồm nhóm <code>a</code> chẵn (chính là số chính phương <span class="m-inline">u²</span>: 10 số) và nhóm <code>a</code> lẻ (chính là <span class="m-inline">2·v²</span>: 7 số)!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>17 chiếc tủ mở</b> (Gồm <code>10</code> số chính phương <code>u²</code> và <code>7</code> số dạng hai lần chính phương <code>2v²</code>: <code>2, 8, 18, 32, 50, 72, 98</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Điều kiện mở theo ước lẻ):</b> Tủ số <code>n</code> kết thúc ở trạng thái MỞ khi và chỉ khi <code>n</code> có <b>số LẺ các ước dương lẻ</b>.</p>
        <p><b>Bước 2 (Tách lũy thừa của 2):</b> Mọi số nguyên dương <code>n</code> đều viết duy nhất dưới dạng <span class="m-inline">n = 2<sup>a</sup> · m</span> với <span class="m-inline">a ≥ 0</span> và <code>m</code> lẻ. Vì thừa số <span class="m-inline">2<sup>a</sup></span> không sinh ra ước lẻ nào nên tập ước lẻ của <code>n</code> trùng khít với tập toàn bộ ước của <code>m</code>! Do đó <code>m</code> phải có số lẻ ước ⇔ <b><code>m</code> là số chính phương lẻ</b> (<span class="m-inline">m = k²</span>).</p>
        <p><b>Bước 3 (Phân làm 2 họ rời nhau theo tính chẵn lẻ của số mũ <code>a</code>):</b><br/>
        • Nếu <code>a = 2b</code> (chẵn): <span class="m-inline">n = (2<sup>b</sup>·k)² = u²</span> là <b>số chính phương</b> ≤ 100 ⇒ Có <b>10</b> số (<code>1², 2², ..., 10²</code>).<br/>
        • Nếu <code>a = 2b + 1</code> (lẻ): <span class="m-inline">n = 2 · (2<sup>b</sup>·k)² = 2v²</span> ≤ 100 ⇔ <span class="m-inline">v² ≤ 50</span> ⇒ <code>v ∈ {1, 2, 3, 4, 5, 6, 7}</code>, cho <b>7</b> số mới (<code>2, 8, 18, 32, 50, 72, 98</code>).<br/>
        Hai họ này hoàn toàn không giao nhau nên có tất cả <span class="m-inline">10 + 7 = <b>17 chiếc tủ mở</b></span>!</p>
      `
    },

    102: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Tổng Phân Số Khử Liên Tiếp Có Tích 3 Thừa Số Dưới Mẫu',
      exam: 'HSG Toán 6–7 & MATHCOUNTS State',
      twistSummary: 'Nâng từ tích 2 thừa số k(k+1) lên tích 3 thừa số liên tiếp k(k+1)(k+2) dưới mẫu số!',
      statementHtml: `
        <p><b>[Thử thách nâng bậc Telescoping]:</b> Tính giá trị chính xác của tổng sau dưới dạng phân số tối giản <code>a/b</code>:</p>
        <div class="math-block">T = ${frac('1','1 × 2 × 3')} + ${frac('1','2 × 3 × 4')} + ${frac('1','3 × 4 × 5')} + ··· + ${frac('1','18 × 19 × 20')}</div>
      `,
      answerPlaceholder: 'Nhập phân số tối giản a/b (ví dụ: 189/760)...',
      acceptedAnswers: ['189/760'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Đừng tách thành 3 phân số đơn! Hãy thử lấy hiệu của hai phân số có tích 2 thừa số: <span class="m-inline">${frac('1','k(k+1)')} − ${frac('1','(k+1)(k+2)')}</span> rồi quy đồng xem tử số xuất hiện số mấy!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Công thức tổng quát bậc m &amp; Bẫy số hạng đầu</div><b>Bẫy cực hay gặp:</b> Viết nhầm số hạng đầu còn sót lại là <code>1</code> thay vì <span class="m-inline">${frac('1','1 × 2')} = ${frac('1','2')}</span>, hoặc quên nhân hệ số <span class="m-inline">${frac('1','2')}</span> ở ngoài! Tổng quát cho tích <code>m</code> thừa số dưới mẫu luôn tách thành hiệu hai tích <code>(m−1)</code> thừa số nhân với <span class="m-inline">${frac('1','m − 1')}</span>.`,
      finalAnswerHtml: `Đáp số Đề 4: <b>189/760</b> (<code>½ × [1/(1×2) − 1/(19×20)] = ½ × [1/2 − 1/380] = 189/760</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập đồng nhất thức tách tích 3 thừa số):</b> Với mọi <code>k ≥ 1</code>, xét hiệu:</p>
        <div class="math-block">${frac('1','k(k+1)')} − ${frac('1','(k+1)(k+2)')} = ${frac('(k + 2) − k', 'k(k+1)(k+2)')} = ${frac('2', 'k(k+1)(k+2)')}</div>
        <p>Chia hai vế cho <code>2</code>, mỗi số hạng được viết thành <span class="m-inline">${frac('1','2')}[${frac('1','k(k+1)')} − ${frac('1','(k+1)(k+2)')}]</span>.</p>
        <p><b>Bước 2 (Khử dây chuyền từ k = 1 đến k = 18):</b></p>
        <div class="math-block">T = ${frac('1','2')} · [(${frac('1','1×2')} − ${frac('1','2×3')}) + (${frac('1','2×3')} − ${frac('1','3×4')}) + ··· + (${frac('1','18×19')} − ${frac('1','19×20')})]</div>
        <div class="math-block">T = ${frac('1','2')} · (${frac('1','2')} − ${frac('1','380')}) = ${frac('1','2')} · ${frac('190 − 1','380')} = <b>${frac('189','760')}</b></div>
      `
    },

    103: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Nguyên Lý Bao Hàm – Loại Trừ Đầy Đủ Cho 3 Câu Lạc Bộ',
      exam: 'AMC 8 Câu 23 & MATHCOUNTS',
      twistSummary: 'Nâng cấp từ 2 vòng tròn Venn lên 3 vòng tròn giao nhau — tìm phần lõi trung tâm |A ∩ B ∩ C|.',
      statementHtml: `
        <p>Trại hè Khoa học có <code>60</code> học sinh: có <code>32</code> bạn đăng ký lớp <b>Toán Tổ hợp</b>, <code>28</code> bạn đăng ký lớp <b>Python</b>, và <code>26</code> bạn đăng ký lớp <b>Robotics</b>. Biết rằng có <code>15</code> bạn học cả Toán &amp; Python, <code>12</code> bạn học cả Python &amp; Robotics, <code>14</code> bạn học cả Toán &amp; Robotics, và có <code>4</code> bạn không học lớp nào trong 3 lớp trên.</p>
        <p><b>Câu hỏi:</b> Có bao nhiêu học sinh đăng ký học <b>đồng thời cả 3 lớp</b>?</p>
      `,
      answerPlaceholder: 'Nhập số học sinh học cả 3 lớp...',
      acceptedAnswers: ['11', '11 hoc sinh', '11 học sinh'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Khi lấy tổng <code>32 + 28 + 26</code> rồi trừ đi ba phần giao đôi <code>15 + 12 + 14</code>, hãy đếm xem một bạn học <b>cả 3 lớp</b> đã được cộng mấy lần và bị trừ đi mấy lần!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Kiểm chứng từng miền &amp; Bẫy dấu cộng/trừ</div>Một bạn ở lõi trung tâm được cộng <b>3 lần</b> trong <code>|A|+|B|+|C|</code>, nhưng lại bị trừ sạch cả <b>3 lần</b> trong <code>|A∩B|+|B∩C|+|C∩A|</code> (thành <code>3 − 3 = 0</code> lần!), nên bắt buộc phải <b>cộng bù lại +|A∩B∩C|</b>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>11 học sinh</b> học đồng thời cả 3 lớp.`,
      solutionHtml: `
        <p><b>Bước 1 (Tính lực lượng hợp 3 tập hợp):</b> Có 4 bạn ở ngoài nên số bạn học ít nhất 1 trong 3 lớp là <span class="m-inline">|A ∪ B ∪ C| = 60 − 4 = 56</span>.</p>
        <p><b>Bước 2 (Áp dụng công thức Bao hàm – Loại trừ 3 tập hợp):</b> Gọi <code>x = |A ∩ B ∩ C|</code>:</p>
        <div class="math-block">56 = (32 + 28 + 26) − (15 + 12 + 14) + x &nbsp;⇔&nbsp; 56 = 86 − 41 + x = 45 + x</div>
        <p>Suy ra <span class="m-inline">x = 56 − 45 = <b>11 học sinh</b></span>. <i>(Kiểm tra 7 miền rời nhau trên hình Venn: chỉ Toán = 14, chỉ Python = 12, chỉ Robot = 11; giao đúng 2 môn = 4, 1, 3; cả 3 môn = 11; ngoài = 4 → Tổng đúng 60 ✓)</i>.</p>
      `
    },

    104: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Bài Toán Đếm Bậc Thang Cuốn Đang Chạy Ngầm',
      exam: 'MATHCOUNTS State & HSG Lớp 6–7',
      twistSummary: 'Vận tốc nền của thang cuốn bị ẩn hoàn toàn — phải lập hệ bảo toàn tổng số bậc lộ ra từ 2 lần bước khác tốc độ!',
      statementHtml: `
        <p>Tại ga tàu điện ngầm, một chiếc thang cuốn đang chuyển động đều đi lên. Nếu An bước đi lên trên thang với nhịp <code>2 bậc/giây</code> thì An lên hết thang sau đúng <code>12 giây</code>. Nếu lần sau An đi chậm lại với nhịp <code>1 bậc/giây</code> (vẫn cùng chiều thang đi lên) thì An mất <code>18 giây</code> để lên hết thang.</p>
        <p><b>Câu hỏi:</b> Nếu thang cuốn tạm dừng đứng yên, có tất cả <b>bao nhiêu bậc thang</b> lộ ra từ chân thang đến đỉnh thang?</p>
      `,
      answerPlaceholder: 'Nhập tổng số bậc của thang cuốn...',
      acceptedAnswers: ['36', '36 bac', '36 bậc'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Ở lần 1 An tự bước được <code>2 × 12 = 24</code> bậc; ở lần 2 An chỉ tự bước <code>1 × 18 = 18</code> bậc (ít hơn 6 bậc), nhưng lại đứng trên thang lâu hơn <code>18 − 12 = 6</code> giây! Vậy mỗi giây thang tự đẩy giúp An bao nhiêu bậc?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Tư duy không cần giải phương trình</div>Chênh lệch <code>24 − 18 = 6</code> bậc An bớt bước chính là số bậc chiếc thang cuốn đã tự trồi thêm trong <code>18 − 12 = 6</code> giây chênh lệch ⇒ Tốc độ thang cuốn là <code>6 / 6 = 1 bậc/giây</code>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>36 bậc thang</b> (Thang chạy <code>1 bậc/giây</code> ⇒ <code>(2 + 1) × 12 = 36</code> bậc).`,
      solutionHtml: `
        <p><b>Bước 1 (Biểu diễn tổng số bậc L theo vận tốc thang v):</b> Khi đi cùng chiều với thang cuốn, vận tốc tổng cộng của An so với mặt đất là <span class="m-inline">v<sub>An</sub> + v<sub>thang</sub></span>:</p>
        <div class="math-block">L = (2 + v) × 12 &nbsp;và&nbsp; L = (1 + v) × 18</div>
        <p><b>Bước 2 (Tìm vận tốc thang v và tổng số bậc L):</b> Cho hai vế bằng nhau: <span class="m-inline">24 + 12v = 18 + 18v ⇒ 6v = 6 ⇒ v = 1 bậc/giây</span>. Thay lại được tổng số bậc của thang cuốn khi đứng yên là <span class="m-inline">L = (2 + 1) × 12 = <b>36 bậc</b></span>.</p>
      `
    },

    105: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Số Dư Lệch Nhau — Chia 3 Dư 1, Chia 5 Dư 2, Chia 7 Dư 3',
      exam: 'AMC 8 Câu 24 & Định Lý Thặng Dư Trung Hoa',
      twistSummary: 'Phá vỡ quy luật "cùng thiếu k": độ thiếu ở 3 phép chia lần lượt là 2, 3 và 4 khác hẳn nhau — phải dùng kỹ thuật nhân hệ số 2N!',
      statementHtml: `
        <p>Tủ sách CLB Toán có số quyển sách nằm trong khoảng từ <code>100</code> đến <code>200</code> quyển. Nếu xếp thành từng chồng <code>3</code> quyển thì thừa <code>1</code> quyển; xếp từng chồng <code>5</code> quyển thì thừa <code>2</code> quyển; còn xếp từng chồng <code>7</code> quyển thì thừa <code>3</code> quyển.</p>
        <p><b>Câu hỏi:</b> Trong tủ có chính xác <b>bao nhiêu quyển sách</b>?</p>
      `,
      answerPlaceholder: 'Nhập số quyển sách trong khoảng 100..200...',
      acceptedAnswers: ['157', '157 quyen', '157 quyển'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Cộng hay trừ thẳng vào <code>N</code> đều không làm ba số dư <code>1, 2, 3</code> khớp nhau! Nhưng hãy thử tưởng tượng có <b>hai tủ sách giống hệt nhau (<code>2N</code> quyển)</b>: khi đó <code>2N</code> chia cho 3, 5, 7 sẽ có số dư mới lần lượt là bao nhiêu?!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Tuyệt kỹ Nhân hệ số đồng bộ độ thiếu</div>Khi nhân đôi số sách lên <code>2N</code>, bộ số dư <code>(1, 2, 3)</code> biến thành <code>(2, 4, 6)</code> — lúc này cả ba phép chia cho <code>3, 5, 7</code> đều <b>thiếu đúng 1 đơn vị</b>! Lưu ý sau khi tìm được <code>2N + 1</code> là bội của 105, nhớ chọn <b>bội LẺ</b> để <code>2N</code> là số chẵn!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>157 quyển sách</b> (<code>2N + 1 = 3 × 105 = 315 ⇒ N = 157</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Nhân đôi N để đưa về bài toán "luôn thiếu 1"):</b> Gọi số sách là <code>N</code> (<span class="m-inline">100 ≤ N ≤ 200</span>). Xét số lượng <code>2N</code>:<br/>
        • <code>N</code> chia 3 dư 1 ⇒ <code>2N</code> chia 3 dư <code>2</code> (thiếu 1).<br/>
        • <code>N</code> chia 5 dư 2 ⇒ <code>2N</code> chia 5 dư <code>4</code> (thiếu 1).<br/>
        • <code>N</code> chia 7 dư 3 ⇒ <code>2N</code> chia 7 dư <code>6</code> (thiếu 1).</p>
        <p><b>Bước 2 (Lấy BCNN và lọc trong miền 100..200):</b> Suy ra <span class="m-inline">2N + 1</span> chia hết cho <span class="m-inline">BCNN(3, 5, 7) = 105</span>. Vì <span class="m-inline">100 ≤ N ≤ 200</span> nên <span class="m-inline">201 ≤ 2N + 1 ≤ 401</span>, đồng thời <span class="m-inline">2N + 1</span> là số LẺ ⇒ Chỉ có duy nhất <span class="m-inline">2N + 1 = 105 × 3 = 315 ⇒ 2N = 314 ⇒ N = <b>157</b></span>.</p>
      `
    },

    106: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Tam Giác Nội Tiếp Trong Hình Chữ Nhật Chưa Biết Dài – Rộng',
      exam: 'AMC 8 Câu 23 & HSG Lớp 6–7',
      twistSummary: 'Không cho chiều dài cũng không cho chiều rộng hình chữ nhật — phải dùng tỉ số diện tích suy ra tam giác góc thứ tư!',
      statementHtml: `
        <p>Cho hình chữ nhật <code>ABCD</code> có tổng diện tích bằng <code>120 cm²</code> (không biết riêng độ dài từng cạnh). Lấy điểm <code>M</code> trên cạnh <code>AB</code> và điểm <code>N</code> trên cạnh <code>BC</code>. Nối <code>DM, DN, MN</code> tạo thành các tam giác ở góc: biết <span class="m-inline">S<sub>ADM</sub> = 24 cm²</span> và <span class="m-inline">S<sub>DCN</sub> = 30 cm²</span>.</p>
        <p><b>Câu hỏi:</b> Tính diện tích tam giác <code>△DMN</code> nằm ở chính giữa (theo <code>cm²</code>)!</p>
      `,
      answerPlaceholder: 'Nhập diện tích tam giác DMN...',
      acceptedAnswers: ['48', '48 cm2', '48 cm²'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nếu nối đường chéo <code>DB</code> thì <span class="m-inline">S<sub>ADB</sub> = 60 cm²</span>, mà <span class="m-inline">S<sub>ADM</sub> = 24 cm²</span> thì điểm <code>M</code> chia cạnh <code>AB</code> theo tỉ lệ nào? Tương tự <code>N</code> chia cạnh <code>BC</code> theo tỉ lệ nào? Từ đó tính được diện tích tam giác vuông ở góc <code>△MBN</code> không?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Mẹo Đặc biệt hóa cạnh cực nhanh</div>Vì đáp số bất biến với mọi hình chữ nhật diện tích 120, bạn có thể chọn luôn <code>AB = 10 cm, AD = 12 cm</code>! Khi đó <span class="m-inline">AM = 2×24 / 12 = 4 ⇒ MB = 6</span>; <span class="m-inline">CN = 2×30 / 10 = 6 ⇒ BN = 6</span> ⇒ <span class="m-inline">S<sub>MBN</sub> = 6×6/2 = 18</span> ⇒ <span class="m-inline">S<sub>DMN</sub> = 120 − 24 − 30 − 18 = 48</span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>48 cm²</b> (<code>S(MBN) = 18 cm² ⇒ S(DMN) = 120 − 24 − 30 − 18 = 48 cm²</code> bất biến!).`,
      solutionHtml: `
        <p><b>Bước 1 (Tìm tỉ lệ chia cạnh từ tỉ số diện tích):</b> Đặt <span class="m-inline">AB = a, BC = b</span> với <span class="m-inline">a·b = 120</span>:<br/>
        • <span class="m-inline">S<sub>ADM</sub> = ${frac('1','2')}·b·AM = 24 ⇒ ${frac('AM','a')} = ${frac('48','a·b')} = ${frac('48','120')} = ${frac('2','5')} ⇒ ${frac('MB','a')} = ${frac('3','5')}</span>.<br/>
        • <span class="m-inline">S<sub>DCN</sub> = ${frac('1','2')}·a·CN = 30 ⇒ ${frac('CN','b')} = ${frac('60','120')} = ${frac('1','2')} ⇒ ${frac('BN','b')} = ${frac('1','2')}</span>.</p>
        <p><b>Bước 2 (Tính tam giác góc thứ ba △MBN và lấy phần bù):</b></p>
        <div class="math-block">S<sub>MBN</sub> = ${frac('1','2')}·MB·BN = ${frac('1','2')} · (${frac('3','5')}a) · (${frac('1','2')}b) = ${frac('3','20')}·(ab) = ${frac('3','20')} × 120 = 18 cm²</div>
        <p>Vậy <span class="m-inline">S<sub>DMN</sub> = 120 − (24 + 30 + 18) = <b>48 cm²</b></span>.</p>
      `
    },

    107: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Chèn Chữ Số 0 Vào Giữa Làm Số 2 Chữ Số Tăng Gấp 9 Lần',
      exam: 'SASMO & HSG Toán 6 Nâng Cao',
      twistSummary: 'Thay vì viết thêm chữ số vào bên phải, chèn chữ số 0 vào CHÍNH GIỮA (chỉ đẩy chữ số hàng chục lên hàng trăm, giữ nguyên hàng đơn vị)!',
      statementHtml: `
        <p>Minh viết một số tự nhiên có <code>2 chữ số</code> lên bảng. Khi Minh viết chèn thêm chữ số <code>0</code> vào <b>xen giữa</b> chữ số hàng chục và chữ số hàng đơn vị để được số có 3 chữ số, thì số mới có giá trị <b>gấp đúng <code>9</code> lần</b> số ban đầu.</p>
        <p><b>Câu hỏi:</b> Tìm số tự nhiên có 2 chữ số ban đầu của Minh!</p>
      `,
      answerPlaceholder: 'Nhập số có 2 chữ số ban đầu...',
      acceptedAnswers: ['45'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Gọi số ban đầu là <span class="m-inline">ab = 10a + b</span>. Khi chèn chữ số 0 vào giữa ta được <span class="m-inline">a0b = 100a + b</span>. Đặt phương trình <span class="m-inline">100a + b = 9(10a + b)</span> rồi rút gọn xem tỉ lệ giữa <code>a</code> và <code>b</code> bằng bao nhiêu!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Ràng buộc chia hết của chữ số</div>Từ <span class="m-inline">5a = 4b</span> với <span class="m-inline">ƯCLN(5, 4) = 1</span>, chữ số <code>a</code> phải chia hết cho 4 và chữ số <code>b</code> phải chia hết cho 5. Vì <code>b ∈ {0..9}</code> và <code>a ≥ 1</code> nên <code>b = 0</code> bị loại (kéo theo <code>a = 0</code>), chỉ còn duy nhất <code>b = 5 ⇒ a = 4</code>!`,
      finalAnswerHtml: `Đáp số Đề 4: Số <b>45</b> (Chèn số 0 được <code>405 = 9 × 45</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Khai triển cấu tạo thập phân):</b> Gọi số có 2 chữ số là <span class="m-inline">ab</span> (<span class="m-inline">1 ≤ a ≤ 9, 0 ≤ b ≤ 9</span>). Theo bài ra:</p>
        <div class="math-block">a0b = 9 × ab &nbsp;⇔&nbsp; 100a + b = 9(10a + b) = 90a + 9b</div>
        <p><b>Bước 2 (Rút gọn phương trình chữ số):</b> Chuyển vế được <span class="m-inline">10a = 8b ⇔ 5a = 4b</span>. Vì <code>4</code> và <code>5</code> nguyên tố cùng nhau và <span class="m-inline">1 ≤ a ≤ 9</span> nên <code>b</code> phải chia hết cho 5 và <code>b &gt; 0</code> ⇒ <b>b = 5</b>, kéo theo <b>a = 4</b>. Vậy số ban đầu duy nhất là <b>45</b>.</p>
      `
    },

    108: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Xếp Cột Xu 9 mm Với Luật Cấm Hai Đồng Xu Bạc Nằm Chồng Nhau',
      exam: 'Biến Đổi Nâng Cao Từ 2026 AMC 8 Câu 20',
      twistSummary: 'Thêm ràng buộc "không có 2 xu Bạc (3 mm) nào kề nhau" trên cột cao 9 mm — kết hợp bài toán vách ngăn và quy hoạch động F(h) = F(h−1) + F(h−4)!',
      statementHtml: `
        <p><b>[Biến đổi nâng cao từ đề 2026 AMC 8 – Câu 20]:</b></p>
        <p>Vẫn sử dụng các đồng xu <b>Vàng dày <code>1 mm</code></b> và đồng xu <b>Bạc dày <code>3 mm</code></b> để xếp thành một cột xu cao đúng <b><code>9 mm</code></b> (thứ tự từ dưới lên trên có phân biệt). Tuy nhiên để cột xu không bị trượt, <b>không được phép có hai đồng xu Bạc nào nằm chồng trực tiếp lên nhau</b>.</p>
        <p><b>Câu hỏi:</b> Hỏi có tất cả bao nhiêu cách xếp cột xu cao <code>9 mm</code> hợp lệ?</p>
      `,
      answerPlaceholder: 'Nhập số cách xếp hợp lệ...',
      acceptedAnswers: ['14', '14 cach', '14 cách'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Xét theo số đồng xu Bạc <code>s ∈ {0, 1, 2, 3}</code>: khi <code>s = 3</code> (tổng 9 mm toàn Bạc) có hợp lệ không? Khi <code>s = 2</code> và <code>g = 3</code> xu Vàng, hãy xếp 3 xu Vàng ra trước tạo thành <b>4 khe trống</b> rồi nhét 2 xu Bạc vào các khe đó!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Quy hoạch động gắn "đệm" F(h) = F(h−1) + F(h−4)</div>Trong Chuyên Tin: nếu đỉnh cột là xu Vàng (1 mm) thì phần dưới cao <code>h − 1</code>; nếu đỉnh cột là xu Bạc (3 mm) thì ngay dưới nó bắt buộc phải lót 1 xu Vàng (gộp thành khối <code>Bạc+Vàng = 4 mm</code>!) nên phần dưới cao <code>h − 4</code>! Tính từ <code>F(0)=1, F(1)=1, F(2)=1, F(3)=2</code> cho ra dãy <code>3, 4, 5, 7, 10, 14</code>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>14 cách xếp</b> (<code>s=0</code> có 1 cách + <code>s=1</code> có 7 cách + <code>s=2</code> tách khe có <code>C(4,2) = 6</code> cách; loại <code>s=3</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Chia theo số xu Bạc s trong phương trình g + 3s = 9):</b><br/>
        • <b>s = 0, g = 9:</b> Toàn bộ 9 xu Vàng → Có <b>1</b> cách.<br/>
        • <b>s = 1, g = 6:</b> Chỉ có 1 xu Bạc trong tổng 7 đồng xu (không thể kề xu Bạc khác) → Có <span class="m-inline">${binom(7, 1)} = <b>7</b></span> cách.<br/>
        • <b>s = 2, g = 3:</b> Để 2 xu Bạc không kề nhau, ta đặt 3 xu Vàng trước: <code>_ V _ V _ V _</code> tạo ra <b>4 khe xen kẽ</b> (gồm cả dưới đáy và trên đỉnh). Chọn 2 trong 4 khe để đặt 2 xu Bạc → Có <span class="m-inline">${binom(4, 2)} = <b>6</b></span> cách.<br/>
        • <b>s = 3, g = 0:</b> Ba xu Bạc bắt buộc chạm nhau → <b>0</b> cách.</p>
        <p><b>Bước 2:</b> Tổng số cách xếp hợp lệ là <span class="m-inline">1 + 7 + 6 = <b>14 cách</b></span>.</p>
      `
    },

    201: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Nguyên Lý Dirichlet Hình Học — Đặt Điểm Trong Hình Chữ Nhật 6×8',
      exam: 'AMC 10 & Đề HSG Toán 7–8',
      twistSummary: 'Chuyển từ bốc đồ vật rời rạc sang không gian Hình học liên tục — phải tự chia hình chữ nhật thành các "chuồng" có đường chéo 5 cm!',
      statementHtml: `
        <p>Cho một tấm bảng hình chữ nhật có chiều rộng <code>6 cm</code> và chiều dài <code>8 cm</code>. Người ta chấm các điểm bất kỳ vào bên trong (hoặc nằm trên cạnh) của hình chữ nhật đó.</p>
        <p><b>Câu hỏi:</b> Cần chấm <b>ít nhất bao nhiêu điểm</b> để chắc chắn rằng luôn tìm được <b>hai điểm có khoảng cách giữa chúng không vượt quá <code>5 cm</code></b>?</p>
      `,
      answerPlaceholder: 'Nhập số điểm ít nhất cần chấm...',
      acceptedAnswers: ['5', '5 diem', '5 điểm'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Con số <code>5 cm</code> gợi nhớ ngay đến tam giác vuông Pythagore nào có hai cạnh góc vuông liên quan tới một nửa của <code>6 cm</code> và <code>8 cm</code>? Hãy kẻ 2 đường trung bình chia bảng <code>6 × 8</code> thành 4 ô nhỏ!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Chứng minh đủ 2 chiều (Cận dưới &amp; Cận trên)</div>Tại sao 4 điểm chưa đủ? Hãy chấm 4 điểm vào đúng <b>4 đỉnh góc</b> của hình chữ nhật <code>6 × 8</code>: khoảng cách nhỏ nhất giữa hai đỉnh bất kỳ là <code>6 cm &gt; 5 cm</code>! Do đó bắt buộc phải cần tới điểm thứ <b>5</b>.`,
      finalAnswerHtml: `Đáp số Đề 4: <b>5 điểm</b> (Chia hình <code>6×8</code> thành 4 ô chữ nhật <code>3×4</code> có đường chéo <code>√(3²+4²) = 5 cm</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Chia miền hình học thành 4 "chuồng"):</b> Kẻ hai đường nối trung điểm các cặp cạnh đối diện, chia hình chữ nhật <code>6 × 8</code> thành <b>4 hình chữ nhật nhỏ</b> kích thước <code>3 cm × 4 cm</code>.</p>
        <p><b>Bước 2 (Đánh giá khoảng cách cực đại trong 1 chuồng):</b> Trong một hình chữ nhật kích thước <code>3 × 4</code>, khoảng cách lớn nhất giữa hai điểm bất kỳ chính là độ dài đường chéo <span class="m-inline">d = √(3² + 4²) = 5 cm</span>.</p>
        <p><b>Bước 3 (Áp dụng Dirichlet):</b> Với <code>4</code> điểm đặt ở 4 góc ngoài cùng, mọi khoảng cách đều <code>≥ 6 cm</code>. Khi chấm điểm thứ <b>5</b> vào 4 chuồng <code>3 × 4</code>, chắc chắn có ít nhất 2 điểm cùng thuộc một hình chữ nhật nhỏ <code>3 × 4</code>, suy ra khoảng cách giữa chúng <code>≤ 5 cm</code>!</p>
      `
    },

    202: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Số Catalan — Đếm Lộ Trình Không Vượt Qua Đường Chéo y = x',
      exam: 'AMC 10, MATHCOUNTS National & Chuyên Tin',
      twistSummary: 'Thay vì chỉ chặn 1 ngã tư, toàn bộ nửa mặt phẳng phía trên đường chéo (y > x) bị cấm hoàn toàn — sinh ra Dãy Số Catalan huyền thoại!',
      statementHtml: `
        <p>Trên lưới tọa độ ô vuông, một Robot xuất phát từ gốc <code>A(0, 0)</code> cần đi tới đích <code>B(5, 5)</code> bằng các bước đi sang <b>Đông</b> (tăng <code>x</code> thêm 1) hoặc lên <b>Bắc</b> (tăng <code>y</code> thêm 1). Tuy nhiên toàn bộ vùng phía trên đường thẳng <span class="m-inline">y = x</span> đang ngập nước, nên tại mọi ngã tư trên hành trình tọa độ của Robot luôn phải thỏa mãn <b><code>y ≤ x</code></b> (được chạm đường chéo <code>y = x</code> nhưng không được vượt lên trên).</p>
        <p><b>Câu hỏi:</b> Hỏi Robot có tất cả <b>bao nhiêu lộ trình hợp lệ</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lộ trình Catalan C₅...',
      acceptedAnswers: ['42', '42 lo trinh', '42 lộ trình'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Bạn có thể tự điền số cách cộng dồn Pascal lên nửa tam giác dưới <code>y ≤ x</code> trên lưới <code>5 × 5</code> (mọi ô có <code>y &gt; x</code> coi là <code>0</code>): các số trên đường chéo <code>(0,0), (1,1), (2,2), (3,3), (4,4), (5,5)</code> sẽ hiện ra dãy số kỳ diệu nào?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Nguyên lý Đối xứng Gương André &amp; Dãy ngoặc đúng</div>Mọi đường đi "phạm luật" chạm vào đường <code>y = x + 1</code> khi lấy đối xứng phần đuôi qua đường <code>y = x + 1</code> sẽ biến 1-1 thành một đường đi từ <code>(0,0)</code> tới <code>(4, 6)</code>! Do đó công thức tổng quát Số Catalan thứ <code>n</code> là <span class="m-inline">C<sub>n</sub> = ${binom('2n','n')} − ${binom('2n','n − 1')} = ${frac('1','n + 1')}${binom('2n','n')}</span> — cũng chính là số dãy <code>n</code> cặp ngoặc đóng mở hợp lệ <code>(()())</code> trong Tin học!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>42 lộ trình</b> (Số Catalan thứ 5: <code>C₅ = C(10, 5) / 6 = 252 / 6 = 42</code>).`,
      solutionHtml: `
        <p><b>Cách 1 (Quy hoạch động tam giác dưới trực tiếp trong 30 giây):</b> Gán <code>dp[x][y] = 0</code> với mọi <code>y &gt; x</code> và dùng <span class="m-inline">dp[x][y] = dp[x−1][y] + dp[x][y−1]</span>:<br/>
        Các đỉnh trên đường chéo chính <code>dp[k][k]</code> lần lượt nhận giá trị: <code>dp[0][0] = 1</code> → <code>dp[1][1] = 1</code> → <code>dp[2][2] = 2</code> → <code>dp[3][3] = 5</code> → <code>dp[4][4] = 14</code> → <code>dp[5][5] = <b>42</b></code>.</p>
        <p><b>Cách 2 (Công thức Catalan bằng đối xứng André):</b> Tổng số đường không ràng buộc tới <code>(5,5)</code> là <span class="m-inline">${binom(10,5)} = 252</span>; số đường vi phạm (chạm <code>y = x + 1</code>) bằng số đường từ <code>(0,0)</code> tới <code>(4,6)</code> là <span class="m-inline">${binom(10,4)} = 210</span> ⇒ Số đường hợp lệ = <span class="m-inline">252 − 210 = <b>42</b></span>.</p>
      `
    },

    203: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Múc Bớt & Rót Bù Dung Dịch Qua 2 Chặng Liên Tiếp',
      exam: 'AMC 10 & Tuyển Sinh Chuyên',
      twistSummary: 'Kết hợp 2 bước biến đổi liên tiếp: vừa rút bớt hỗn hợp pha loãng bằng nước 0%, vừa rút tiếp để pha đậm đặc bằng dung dịch 35%!',
      statementHtml: `
        <p>Một bình thí nghiệm chứa <code>400 ml</code> dung dịch muối có nồng độ <code>20%</code>.<br/>
        • <b>Lần 1:</b> Người ta múc ra <code>100 ml</code> dung dịch trong bình đổ đi, rồi rót bù vào <code>100 ml</code> nước tinh khiết (<code>0%</code>) và khuấy thật đều.<br/>
        • <b>Lần 2:</b> Từ bình hỗn hợp mới đó, người ta lại múc ra <code>100 ml</code> đổ đi, rồi rót bù vào <code>100 ml</code> dung dịch muối đậm đặc nồng độ <code>35%</code> và khuấy đều.</p>
        <p><b>Câu hỏi:</b> Sau lần thứ hai, dung dịch trong bình có nồng độ muối là <b>bao nhiêu phần trăm</b>? <i>(Nhập số nguyên)</i></p>
      `,
      answerPlaceholder: 'Nhập nồng độ % cuối cùng (ví dụ: 20)...',
      acceptedAnswers: ['20', '20%'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Ở Lần 1, khi múc đi <code>100 ml</code> từ <code>400 ml</code> là giữ lại <code>3/4</code> lượng muối trong bình ⇒ Nồng độ sau Lần 1 giảm xuống còn bao nhiêu %? Ở Lần 2, bạn đang trộn <code>300 ml</code> dung dịch đó với <code>100 ml</code> dung dịch <code>35%</code> theo tỉ lệ đòn bẩy <code>3 : 1</code>!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Theo dõi trực tiếp khối lượng chất tan</div>Nhiều bạn bị rối khi tính phần trăm chồng phần trăm! Cách chống nhầm tuyệt đối: Ban đầu có <code>400 × 20% = 80 g</code> muối. Lần 1 đổ đi 1/4 còn <code>60 g</code> muối. Lần 2 đổ tiếp 1/4 của 60 g (mất 15 g, còn <code>45 g</code>) rồi cộng thêm <code>100 × 35% = 35 g</code> muối mới ⇒ Tổng muối lại về đúng <code>45 + 35 = 80 g</code> trên <code>400 ml</code> = <b>20%</b>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>20%</b> (Sau lần 1 còn <code>15%</code>; lần 2 trộn <code>300 ml</code> loại <code>15%</code> với <code>100 ml</code> loại <code>35%</code> đưa nồng độ quay về đúng <code>20%</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Sau Lần 1 — Pha loãng tỉ lệ 3 : 1):</b> Giữ lại <code>300 ml</code> dung dịch <code>20%</code> và thêm <code>100 ml</code> nước <code>0%</code> ⇒ Nồng độ sau Lần 1 là <span class="m-inline">C₁ = ${frac('3 × 20% + 1 × 0%', '4')} = 15%</span>.</p>
        <p><b>Bước 2 (Sau Lần 2 — Cân đòn bẩy 300 ml loại 15% với 100 ml loại 35%):</b></p>
        <div class="math-block">C₂ = ${frac('300 × 15% + 100 × 35%', '400')} = ${frac('45% + 35%', '4')} = ${frac('80%', '4')} = <b>20%</b></div>
      `
    },

    204: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Kiến Bò Quanh Cột Nhà Nối Kịch Trần (Khóa Mặt Nắp & Đáy)',
      exam: 'MATHCOUNTS State & AMC 10',
      twistSummary: 'Mặt trên và mặt dưới bị khóa kín vào trần và sàn nhà — công thức quen thuộc √(L² + (W+H)²) trở thành BẪY BẤT HỢP LỆ!',
      statementHtml: `
        <p>Trong sảnh bảo tàng có một cây cột thẳng đứng dạng hình hộp chữ nhật có đáy <code>16 dm × 8 dm</code> và chiều cao <code>7 dm</code> nối kịch từ sàn nhà lên sát trần nhà (do đó cả <b>mặt đáy dưới lẫn mặt đỉnh trên đều bị bít kín</b>, không thể bò vào!). Một chú kiến bò từ góc chân cột <code>A</code> lên tới góc sát trần đối diện chéo xa nhất <code>B</code> bằng cách chỉ bò trên <b>các mặt tường thẳng đứng xung quanh cột</b>.</p>
        <p><b>Câu hỏi:</b> Tính độ dài quãng đường ngắn nhất mà chú kiến phải bò (theo <code>dm</code>)!</p>
      `,
      answerPlaceholder: 'Nhập quãng đường ngắn nhất (theo dm)...',
      acceptedAnswers: ['25', '25 dm'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nếu áp dụng máy móc công thức Bài Mẫu "giữ cạnh lớn nhất 16, cộng hai cạnh nhỏ 8 + 7 = 15" để ra <span class="m-inline">√(16² + 15²) ≈ 21.93</span> thì đường bò đó đang đi xuyên qua mặt nào của cây cột? Khi chỉ được đi trên các mặt tường đứng cao <code>7 dm</code>, trải phẳng hai bức tường kề nhau sẽ tạo thành hình chữ nhật kích thước bao nhiêu?`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy áp dụng công thức hộp tự do một cách máy móc</div>Đường <span class="m-inline">√(16² + (8+7)²)</span> tương ứng với việc bò lên mặt tường <code>16 × 7</code> rồi <b>băng chéo qua mặt trần <code>16 × 8</code></b> — điều bị cấm vì mặt trần gắn chặt vào trần nhà! Bắt buộc phải trải 2 mặt tường đứng <code>16 × 7</code> và <code>8 × 7</code> thành dải ngang rộng <code>16 + 8 = 24 dm</code>, cao <code>7 dm</code>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>25 dm</b> (Trải phẳng 2 bức tường đứng thành hình chữ nhật <code>(16 + 8) × 7 = 24 × 7</code> ⇒ Đường chéo <code>√(24² + 7²) = 25 dm</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Phân tích mặt hợp lệ):</b> Từ góc chân <code>A</code> sang góc đỉnh đối diện <code>B</code> chỉ bằng các mặt bên thẳng đứng, chú kiến phải đi qua ít nhất <b>2 mặt tường đứng kề nhau</b> (một mặt rộng <code>16 dm</code> cao <code>7 dm</code> và một mặt rộng <code>8 dm</code> cao <code>7 dm</code>).</p>
        <p><b>Bước 2 (Trải phẳng dải tường bên):</b> Mở phẳng hai mặt tường đứng chung cạnh dọc chiều cao <code>7 dm</code> ra cùng một mặt phẳng, ta thu được hình chữ nhật có chiều ngang <span class="m-inline">16 + 8 = 24 dm</span> và chiều cao <span class="m-inline">7 dm</span>. Quãng đường ngắn nhất là đoạn thẳng chéo nối <code>A</code> với <code>B</code>:</p>
        <div class="math-block">AB<sub>min</sub> = √((16 + 8)² + 7²) = √(24² + 7²) = √(576 + 49) = √625 = <b>25 dm</b></div>
      `
    },

    205: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Tính Tổng Quãng Đường Tia Laser Góc Xiên Bay Trong Phòng 8×9',
      exam: 'AMC 10 & MATHCOUNTS National',
      twistSummary: 'Vừa bắn theo góc xiên qua tọa độ (4, 3) trong phòng 8 m × 9 m, vừa yêu cầu tính TỔNG QUÃNG ĐƯỜNG bay thay vì chỉ đếm số lần chạm gương!',
      statementHtml: `
        <p>Một phòng thí nghiệm quang học hình chữ nhật có chiều ngang <code>8 m</code> và chiều dọc <code>9 m</code> (góc <code>A</code> tại gốc <code>(0, 0)</code>). Từ <code>A(0, 0)</code>, người ta bắn một tia laser đi thẳng qua điểm <code>(4, 3)</code> trên sàn phòng. Tia laser phản xạ liên tiếp trên các vách gương cho tới lần đầu tiên đi trúng vào một cảm biến đặt ở góc phòng.</p>
        <p><b>Câu hỏi:</b> Tính <b>tổng quãng đường (theo mét)</b> mà tia laser đã đi được từ lúc bắn ra đến lúc chạm cảm biến góc!</p>
      `,
      answerPlaceholder: 'Nhập tổng quãng đường tia laser (theo m)...',
      acceptedAnswers: ['30', '30 m', '30m'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nếu cộng độ dài từng đoạn gấp khúc sẽ cực kỳ vất vả! Nhưng khi dùng <b>Nhân bản gương</b> biến đường gấp khúc thành <b>1 đoạn thẳng duy nhất</b> từ <code>(0, 0)</code> tới góc phòng ảo <code>(8m, 9n)</code> nằm trên tia <span class="m-inline">y = ${frac('3','4')}x</span>, tọa độ góc ảo đầu tiên đó là bao nhiêu?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Sức mạnh kép của Trải phẳng Gương</div>Nhân bản gương bảo toàn 100% độ dài từng đoạn phản xạ! Góc ảo đầu tiên là <code>(24, 18)</code> cho ta cùng lúc 3 đáp số trong một dòng: (1) Đích là góc <code>B(8, 0)</code> (vì <code>m=3</code> lẻ, <code>n=2</code> chẵn); (2) Số lần phản xạ là <code>(3−1)+(2−1) = 3</code> lần; và (3) Tổng quãng đường là cạnh huyền <span class="m-inline">√(24² + 18²) = 30 m</span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>30 mét</b> (Tới góc ảo <code>(24, 18)</code> sau 3 lần phản xạ ⇒ Quãng đường <code>√(24² + 18²) = 6 × √(4² + 3²) = 30 m</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Tìm góc phòng ảo đầu tiên trên lưới nhân bản gương):</b> Tia laser đi từ <code>(0,0)</code> qua <code>(4,3)</code> có phương trình <span class="m-inline">y = ${frac('3','4')}x</span>. Tọa độ các góc phòng ảo có dạng <span class="m-inline">(8m, 9n)</span> với <code>m, n</code> nguyên dương:</p>
        <div class="math-block">9n = ${frac('3','4')} × 8m &nbsp;⇔&nbsp; 9n = 6m &nbsp;⇔&nbsp; 3n = 2m</div>
        <p>Nghiệm nguyên dương nhỏ nhất là <b>m = 3, n = 2</b>, ứng với điểm đích ảo <span class="m-inline">B'(8×3, 9×2) = (24, 18)</span>.</p>
        <p><b>Bước 2 (Tính tổng độ dài đường gấp khúc bằng Pythagore):</b> Vì phép đối xứng gương bảo toàn độ dài nên tổng quãng đường zíc-zắc bằng đúng độ dài đoạn thẳng nối <code>(0,0)</code> tới <code>(24,18)</code>:</p>
        <div class="math-block">S = √(24² + 18²) = 6 · √(4² + 3²) = 6 × 5 = <b>30 mét</b></div>
      `
    },

    206: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Hành Trình Quân Mã Đi Tuần Khép Kín Trên Bàn Cờ 5×5',
      exam: 'USA Math Circle & Đề Thi Chuyên Toán – Tin',
      twistSummary: 'Đổi từ lát gạch tĩnh sang chuyển động của Quân Mã cờ vua — dùng bất biến ĐỔI MÀU sau mỗi nước nhảy chữ L!',
      statementHtml: `
        <p>Trên bàn cờ vua thu nhỏ kích thước <b><code>5 × 5</code></b> (gồm <code>25</code> ô vuông), một quân Mã xuất phát từ ô góc dưới-trái <code>(1, 1)</code>. Quân Mã di chuyển theo quy tắc chữ L chuẩn của cờ vua (2 ô theo một phương và 1 ô theo phương vuông góc).</p>
        <p><b>Câu hỏi:</b> Hỏi có tồn tại hay không một hành trình giúp quân Mã đi qua tất cả <code>25</code> ô của bàn cờ (mỗi ô đúng 1 lần), rồi ở nước nhảy thứ <code>25</code> <b>quay trở về đúng ô xuất phát <code>(1, 1)</code></b>? <i>(Nhập <code>co</code> hoặc <code>khong</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập "co" hoặc "khong"...',
      acceptedAnswers: ['khong', 'không', 'no'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nếu tô bàn cờ <code>5 × 5</code> xen kẽ Đen – Trắng như bàn cờ vua, mỗi khi quân Mã nhảy 1 nước chữ L (tổng toạ độ <code>r + c</code> thay đổi <code>±1 ± 2</code> là số LẺ!), màu của ô nó đứng thay đổi như thế nào? Sau <code>25</code> nước nhảy liên tiếp thì sao?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Mở rộng: Còn đường đi HỞ (không cần quay về ô đầu) thì sao?</div>Cực kỳ tinh tế: Trên bàn <code>5×5</code> có <b>13 ô Đen</b> và <b>12 ô Trắng</b>. Nếu KHÔNG bắt quay về ô đầu thì quân Mã <b>CÓ THỂ</b> đi qua đủ 25 ô (xuất phát từ ô Đen → Trắng → Đen ... kết thúc ở ô Đen thứ 13!). Nhưng muốn nhảy bước thứ 25 khép kín về ô Đen đầu tiên thì bất khả thi vì từ ô Đen thứ 13 nhảy thêm 1 bước bắt buộc rơi vào ô Trắng!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>Không thể</b> (Mọi chu trình khép kín của quân Mã trên bàn cờ bất kỳ đều phải có số bước CHẴN, mà <code>25</code> là số LẺ!).`,
      solutionHtml: `
        <p><b>Bước 1 (Bất biến đổi màu của nước Mã):</b> Tô màu Đen – Trắng xen kẽ cho bàn cờ theo tính chẵn lẻ của tổng chỉ số <span class="m-inline">r + c</span>. Ở mỗi nước nhảy chữ L, một tọa độ đổi <code>±2</code> và tọa độ kia đổi <code>±1</code> nên tổng <span class="m-inline">r + c</span> thay đổi một lượng lẻ (<code>±1</code> hoặc <code>±3</code>). Do đó <b>mỗi nước nhảy quân Mã luôn đổi màu ô Đen ↔ Trắng</b>!</p>
        <p><b>Bước 2 (Xét chu trình 25 bước):</b> Xuất phát từ ô <code>(1,1)</code> (màu Đen), sau mọi số Chẵn bước Mã ở ô Đen, và sau mọi số Lẻ bước Mã ở ô Trắng. Vì <code>25</code> là <b>số lẻ</b> nên sau nước nhảy thứ 25 quân Mã bắt buộc nằm ở một <b>ô Trắng</b>, không thể trùng với ô Đen <code>(1,1)</code> ban đầu ⇒ Kết luận <b>KHÔNG THỂ</b>!</p>
      `
    },

    207: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Ba Tấm Thảm Vuông Trải Chồng Lên Nhau Trên Sàn Phòng',
      exam: 'IKMC Kangaroo Cadet & AMC 8 Câu 23',
      twistSummary: 'Mở rộng nguyên lý Bù trừ Diện tích lên 3 hình vuông cạnh 5, 7, 9 khi biết vùng sàn trống và vùng chồng 3 lớp bằng 0!',
      statementHtml: `
        <p>Trên sàn một căn phòng rộng <code>130 m²</code>, người ta trải ba tấm thảm hình vuông có cạnh lần lượt là <code>5 m</code>, <code>7 m</code> và <code>9 m</code>. Biết rằng diện tích mặt sàn <b>không có tấm thảm nào che phủ</b> bằng <code>25 m²</code>, và không có bất kỳ vị trí nào có cả 3 tấm thảm cùng đè lên nhau (diện tích chồng 3 lớp bằng <code>0</code>).</p>
        <p><b>Câu hỏi:</b> Tính tổng diện tích các phần mặt sàn có <b>đúng 2 tấm thảm chồng lên nhau</b> (theo <code>m²</code>)!</p>
      `,
      answerPlaceholder: 'Nhập diện tích chồng đúng 2 lớp (theo m²)...',
      acceptedAnswers: ['50', '50 m2', '50 m²'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nếu không chồng lên nhau chút nào, tổng diện tích của 3 tấm thảm là <span class="m-inline">5² + 7² + 9²</span> bằng bao nhiêu? Thực tế trên sàn chúng chỉ che phủ diện tích <span class="m-inline">130 − 25 = 105 m²</span>. Phần diện tích bị "hao hụt" đi nằm ở đâu?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Nếu có thêm vùng chồng 3 lớp S₃ thì công thức thế nào?</div>Mở rộng cực hay cho Olympic: Nếu có vùng 3 tấm cùng đè lên nhau diện tích <span class="m-inline">S₃</span> và vùng đúng 2 tấm đè lên nhau là <span class="m-inline">S₂</span>, thì độ dôi diện tích luôn thỏa mãn <span class="m-inline">(S<sub>A</sub> + S<sub>B</sub> + S<sub>C</sub>) − S<sub>hợp</sub> = S₂ + 2·S₃</span> (vì lớp thứ 3 bị đếm thừa 2 lần!). Ở đây <span class="m-inline">S₃ = 0</span> nên độ dôi chính là <span class="m-inline">S₂</span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>50 m²</b> (Tổng 3 thảm <code>25 + 49 + 81 = 155 m²</code> trừ diện tích phủ thực tế <code>130 − 25 = 105 m²</code> bằng <code>50 m²</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Diện tích mặt sàn thực tế được thảm che phủ):</b> <span class="m-inline">S<sub>phủ</sub> = 130 − 25 = 105 m²</span>.</p>
        <p><b>Bước 2 (Tổng diện tích riêng của 3 tấm thảm vuông):</b> <span class="m-inline">5² + 7² + 9² = 25 + 49 + 81 = 155 m²</span>.</p>
        <p><b>Bước 3 (Bù trừ lớp chồng):</b> Vì không có điểm nào chồng 3 lớp, mỗi mét vuông có 2 thảm chồng nhau bị tính 2 lần trong tổng <code>155 m²</code> nhưng chỉ tính 1 lần trong <code>105 m²</code> ⇒ Diện tích chồng đúng 2 lớp là <span class="m-inline">155 − 105 = <b>50 m²</b></span>.</p>
      `
    },

    208: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Xác Suất Thắng Khi Luân Phiên Tung Đồng Xu Tới Mặt Ngửa Đầu Tiên',
      exam: 'AMC 10 & MATHCOUNTS National',
      twistSummary: 'Đưa tư duy Tự đồng dạng vô hạn sang Lý thuyết Xác suất — giải trò chơi tung xu vô hạn không cần dùng cấp số nhân!',
      statementHtml: `
        <p>An và Bình chơi một trò chơi với một đồng xu cân bằng (xác suất Ngửa và Sấp đều bằng <code>1/2</code>). An tung đồng xu trước; nếu chưa ra mặt Ngửa thì đưa cho Bình tung; nếu Bình chưa ra mặt Ngửa lại đưa về cho An, và cứ luân phiên mãi như vậy. Người đầu tiên tung được <b>mặt Ngửa</b> sẽ thắng cuộc ngay lập tức.</p>
        <p><b>Câu hỏi:</b> Tính xác suất để <b>An (người tung trước)</b> giành chiến thắng! <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập xác suất thắng của An (ví dụ: 2/3)...',
      acceptedAnswers: ['2/3'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Gọi <code>P</code> là xác suất thắng của người cầm đồng xu đi trước. Nếu ở lượt đầu tiên An tung ra <b>Sấp</b> (xác suất <code>1/2</code>), thì lúc này đến lượt Bình cầm xu đi trước — vậy xác suất Bình thắng kể từ lúc đó là bao nhiêu theo <code>P</code>? Và tổng xác suất thắng của An + Bình bằng mấy?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Lời giải 1 dòng đẹp nhất Toán Xác suất</div>Gọi xác suất An thắng là <code>P</code>. Nếu lượt 1 An tung Ngửa (1/2) thì An thắng; nếu lượt 1 An tung Sấp (1/2) thì Bình trở thành "người đi trước" nên xác suất Bình thắng tổng cộng chính bằng <span class="m-inline">${frac('1','2')}P</span>! Vì chắc chắn 1 trong 2 người thắng nên <span class="m-inline">P + ${frac('1','2')}P = 1 ⇒ P = <b>2/3</b></span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>2/3</b> (Người đi trước có lợi thế gấp đôi người đi sau: An <code>2/3</code>, Bình <code>1/3</code>).`,
      solutionHtml: `
        <p><b>Cách 1 (Phương trình Tự đồng dạng theo chu kỳ 2 lượt):</b> Gọi <code>P</code> là xác suất An thắng. Ở lượt 1, An thắng ngay nếu ra Ngửa (xác suất <span class="m-inline">${frac('1','2')}</span>). Trò chơi chỉ quay lại trạng thái ban đầu (An lại cầm xu) nếu cả An lẫn Bình đều tung ra Sấp (xác suất <span class="m-inline">${frac('1','2')} × ${frac('1','2')} = ${frac('1','4')}</span>):</p>
        <div class="math-block">P = ${frac('1','2')} + ${frac('1','4')}P &nbsp;⇔&nbsp; ${frac('3','4')}P = ${frac('1','2')} &nbsp;⇒&nbsp; P = <b>${frac('2','3')}</b></div>
        <p><b>Cách 2 (Tỉ lệ bất biến giống bài Chia phô mai):</b> Ở mọi vòng (lượt lẻ của An so với lượt chẵn ngay sau của Bình), xác suất An thắng ở lượt <span class="m-inline">2k−1</span> là <span class="m-inline">(1/2)<sup>2k−1</sup></span> luôn <b>gấp đôi</b> xác suất Bình thắng ở lượt <span class="m-inline">2k</span> là <span class="m-inline">(1/2)<sup>2k</sup></span> ⇒ Tỉ lệ An : Bình = <code>2 : 1</code> ⇒ <span class="m-inline">P<sub>An</sub> = ${frac('2','2 + 1')} = <b>2/3</b></span>.</p>
      `
    },

    301: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Công Thức Legendre — Đếm Số Chữ Số 0 Tận Cùng Của 100!',
      exam: 'AMC 10A & HSG Toán 8–9',
      twistSummary: 'Chuyển từ chữ số tận cùng của lũy thừa sang đếm số mũ nguyên tố p trong n! (nền tảng để giải câu 2024 AMC 10A n! chia hết 2024²⁰²⁴)!',
      statementHtml: `
        <p>Cho tích giai thừa của một trăm số nguyên dương đầu tiên: <span class="m-inline">100! = 1 × 2 × 3 × ··· × 99 × 100</span>. Khi nhân toàn bộ kết quả ra số tự nhiên trong hệ thập phân, ở tận cùng bên phải của <code>100!</code> có một dãy các chữ số <code>0</code> đứng liên tiếp nhau.</p>
        <p><b>Câu hỏi:</b> Hỏi <code>100!</code> có tất cả <b>bao nhiêu chữ số <code>0</code> tận cùng</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng chữ số 0 tận cùng của 100!...',
      acceptedAnswers: ['24', '24 chu so', '24 chữ số'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Mỗi chữ số <code>0</code> tận cùng được sinh ra từ một cặp thừa số nguyên tố <code>2 × 5 = 10</code>. Trong <code>100!</code>, thừa số <code>2</code> rất dồi dào, còn thừa số <code>5</code> hiếm hơn nhiều! Từ 1 đến 100 có bao nhiêu số chia hết cho <code>5</code>? Và đừng quên những số đặc biệt như <code>25, 50, 75, 100</code> đóng góp tới mấy thừa số <code>5</code>!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển trả lời "20" vì quên các bội của 25 = 5²</div>Nếu chỉ lấy <code>100 ÷ 5 = 20</code> là sót mất thừa số 5 thứ hai nằm trong 4 số <code>25 = 5×5, 50 = 2×5×5, 75 = 3×5×5, 100 = 4×5×5</code>! Công thức Legendre tổng quát: <span class="m-inline">v<sub>p</sub>(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + ···</span>`,
      finalAnswerHtml: `Đáp số Đề 4: <b>24 chữ số 0 tận cùng</b> (<code>⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Quy về số mũ của 5 trong phân tích nguyên tố của 100!):</b> Ta có <span class="m-inline">10 = 2 × 5</span>. Số mũ của 2 trong <code>100!</code> là <span class="m-inline">50 + 25 + 12 + 6 + 3 + 1 = 97</span>, lớn hơn rất nhiều so với số mũ của 5. Do đó số chữ số 0 tận cùng bằng đúng số mũ của 5 trong <code>100!</code>.</p>
        <p><b>Bước 2 (Áp dụng Công thức Legendre):</b><br/>
        • Tầng 1: Có <span class="m-inline">⌊100 / 5⌋ = 20</span> bội số của 5 (mỗi số đóng góp lượt thừa số 5 thứ nhất).<br/>
        • Tầng 2: Có <span class="m-inline">⌊100 / 25⌋ = 4</span> bội số của <span class="m-inline">5² = 25</span> (đóng góp thêm thừa số 5 thứ hai).<br/>
        • Vì <span class="m-inline">5³ = 125 &gt; 100</span> nên dừng lại ⇒ Tổng cộng có <span class="m-inline">20 + 4 = <b>24 chữ số 0</b></span> tận cùng.</p>
      `
    },

    302: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Tìm Giá Trị Lớn Nhất Của Tổng x + y Từ Phương Trình 1/x + 2/y = 1/4',
      exam: 'AIME & Tuyển Sinh Chuyên Toán',
      twistSummary: 'Kết hợp SFFT trên phương trình phân thức lệch tử số (1/x + 2/y = 1/4) với bài toán cực đại hóa tổng x + y tại cặp ước biên!',
      statementHtml: `
        <p>Cho hai số <b>nguyên dương</b> <code>x, y</code> thỏa mãn phương trình phân thức:</p>
        <div class="math-block">${frac('1', 'x')} + ${frac('2', 'y')} = ${frac('1', '4')}</div>
        <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất</b> của tổng <span class="m-inline">x + y</span>!</p>
      `,
      answerPlaceholder: 'Nhập giá trị lớn nhất của x + y...',
      acceptedAnswers: ['45'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Quy đồng mẫu số đưa về <span class="m-inline">xy − 8x − 4y = 0</span> rồi cộng bù theo SFFT để được <span class="m-inline">(x − 4)(y − 8) = 32</span>. Khi tích của hai số dương <span class="m-inline">u · v = 32</span> không đổi, tổng <span class="m-inline">u + v</span> đạt <b>lớn nhất</b> khi <code>u, v</code> gần bằng nhau hay khi <code>u, v</code> lệch nhau xa nhất?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Đối lập giữa Cực tiểu và Cực đại trên tích cố định</div>Khi <span class="m-inline">u·v = 32</span> với <code>u, v</code> nguyên dương:<br/>• Tổng <code>u + v</code> <b>nhỏ nhất</b> khi hai ước sát nhau nhất (<code>4 × 8 = 32 ⇒ x+y = 12 + 12 = 24</code>).<br/>• Tổng <code>u + v</code> <b>lớn nhất</b> khi hai ước dạt ra sát biên <code>(1, 32)</code> hoặc <code>(32, 1)</code> ⇒ Cả hai biên đều cho <code>x + y = 12 + 33 = 45</code>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>(x + y)<sub>max</sub> = 45</b> (Đạt được tại <code>(x, y) = (5, 40)</code> hoặc <code>(36, 9)</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Biến đổi SFFT):</b> Vì <code>x, y &gt; 0</code>, nhân cả hai vế với <code>4xy</code>:</p>
        <div class="math-block">4y + 8x = xy &nbsp;⇔&nbsp; xy − 8x − 4y + 32 = 32 &nbsp;⇔&nbsp; (x − 4)(y − 8) = 32</div>
        <p><b>Bước 2 (Cực đại hóa tổng x + y):</b> Do <span class="m-inline">1/x &lt; 1/4 ⇒ x &gt; 4</span> và <span class="m-inline">2/y &lt; 1/4 ⇒ y &gt; 8</span>, đặt <span class="m-inline">u = x − 4 ≥ 1</span> và <span class="m-inline">v = y − 8 ≥ 1</span> thì <span class="m-inline">u · v = 32</span> và <span class="m-inline">x + y = 12 + (u + v)</span>.</p>
        <p>Với <code>u, v ≥ 1</code> có tích 32, ta luôn có <span class="m-inline">(u − 1)(v − 1) ≥ 0 ⇔ uv − (u + v) + 1 ≥ 0 ⇒ u + v ≤ 32 + 1 = 33</span>. Dấu bằng đạt tại <code>(u, v) = (1, 32)</code> hoặc <code>(32, 1)</code>, cho <span class="m-inline">(x + y)<sub>max</sub> = 12 + 33 = <b>45</b></span>.</p>
      `
    },

    303: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Định Lý Routh & Tam Giác Trung Tâm 1/7 Của Feynman',
      exam: 'AMC 10 Câu 24, AIME & HSG Hình Học',
      twistSummary: 'Ba đường Cevian không đồng quy mà đôi một cắt nhau vây quanh một tam giác lõi ở giữa — kết hợp Mass Points với trừ phần bù đối xứng!',
      statementHtml: `
        <p>Cho tam giác <code>ABC</code> có diện tích <code>140 cm²</code>. Trên các cạnh <code>BC, CA, AB</code> theo chiều xoay vòng lần lượt lấy các điểm <code>D, E, F</code> sao cho:</p>
        <div class="math-block">${frac('BD','DC')} = ${frac('CE','EA')} = ${frac('AF','FB')} = ${frac('1','2')}</div>
        <p>Ba đoạn thẳng <code>AD, BE, CF</code> đôi một cắt nhau tạo thành một tam giác nhỏ nằm ở chính giữa tam giác <code>ABC</code>. <b>Tính diện tích tam giác nhỏ ở giữa đó (theo <code>cm²</code>)!</b></p>
      `,
      answerPlaceholder: 'Nhập diện tích tam giác nhỏ ở giữa...',
      acceptedAnswers: ['20', '20 cm2', '20 cm²'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Gọi <code>P</code> là giao điểm của <code>AD</code> và <code>BE</code>. Hãy dùng <b>Mass Points</b> chỉ riêng cho 2 đường <code>AD, BE</code> (với <code>BD:DC = 1:2</code> và <code>CE:EA = 1:2</code>) để tính diện tích mảnh tam giác viền ngoài <span class="m-inline">S<sub>ABP</sub></span>! Nhờ tính đối xứng xoay vòng, 3 mảnh tam giác viền ngoài phủ quanh tam giác giữa có chồng lên nhau không và mỗi mảnh chiếm bao nhiêu phần tam giác <code>ABC</code>?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Tránh bẫy trừ nhầm 3 tam giác chồng nhau!</div>Ba tam giác lớn <code>△ABD, △BCE, △CAF</code> (mỗi cái bằng <code>1/3 · S</code>) có đè lên nhau ở 3 góc! Nhưng ba tam giác viền <code>△ABP, △BCQ, △CAR</code> (mỗi cái bằng đúng <b>2/7 · S</b>) lại <b>rời nhau hoàn toàn</b> và ghép với tam giác lõi ở giữa thành khít <code>△ABC</code> ⇒ Tam giác lõi = <span class="m-inline">1 − 3 × ${frac('2','7')} = <b>${frac('1','7')}</b></span> diện tích <code>△ABC</code>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>20 cm²</b> (Luôn bằng đúng <code>1/7</code> diện tích tam giác lớn: <code>140 / 7 = 20 cm²</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Dùng Mass Points tìm diện tích mảnh viền △ABP):</b> Xét hai đường <code>AD</code> (<span class="m-inline">BD:DC = 1:2</span>) và <code>BE</code> (<span class="m-inline">CE:EA = 1:2</span>) cắt nhau tại <code>P</code>. Đặt <span class="m-inline">m<sub>C</sub> = 2</span>:<br/>
        • Cân bằng cạnh <code>CA</code> tại <code>E</code>: <span class="m-inline">1·m<sub>C</sub> = 2·m<sub>A</sub> ⇒ m<sub>A</sub> = 1</span>.<br/>
        • Cân bằng cạnh <code>BC</code> tại <code>D</code>: <span class="m-inline">1·m<sub>B</sub> = 2·m<sub>C</sub> = 4 ⇒ m<sub>B</sub> = 4</span> (suy ra <span class="m-inline">m<sub>D</sub> = 4 + 2 = 6</span>).<br/>
        Trên thanh <code>AD</code> có <span class="m-inline">AP : PD = m<sub>D</sub> : m<sub>A</sub> = 6 : 1 ⇒ AP = ${frac('6','7')}AD</span>. Vì <span class="m-inline">S<sub>ABD</sub> = ${frac('1','3')}S</span> nên <span class="m-inline">S<sub>ABP</sub> = ${frac('6','7')} × ${frac('1','3')}S = <b>${frac('2','7')}S</b></span>.</p>
        <p><b>Bước 2 (Trừ đối xứng 3 mảnh viền rời nhau):</b> Gọi hai giao điểm còn lại là <span class="m-inline">Q = BE ∩ CF</span> và <span class="m-inline">R = CF ∩ AD</span>. Theo tính đối xứng vòng quanh, ba tam giác rời nhau <span class="m-inline">△ABP, △BCQ, △CAR</span> đều có diện tích bằng <span class="m-inline">${frac('2','7')}S</span> và vây kín quanh tam giác lõi <code>△PQR</code>:</p>
        <div class="math-block">S<sub>PQR</sub> = S − 3 × ${frac('2','7')}S = ${frac('1','7')}S = ${frac('140','7')} = <b>20 cm²</b></div>
      `
    },

    304: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Xác Suất Bẻ Ngẫu Nhiên Một Thanh Gỗ Thành 3 Đoạn Ghép Được Tam Giác',
      exam: 'AMC 10 Câu 25, AIME & Phỏng Vấn Quant',
      twistSummary: 'Không chỉ có 1 bất phương trình mà phải giao đồng thời 3 bất đẳng thức tam giác trên không gian mẫu 2 chiều!',
      statementHtml: `
        <p>Chọn ngẫu nhiên và độc lập <b>hai điểm</b> trên một thanh gỗ thẳng dài <code>1 mét</code>, sau đó bẻ thanh gỗ tại đúng hai vị trí vừa chọn để thu được <b>3 đoạn gỗ rời nhau</b>.</p>
        <p><b>Câu hỏi:</b> Tính xác suất để 3 đoạn gỗ đó có thể <b>xếp khép kín thành một tam giác</b>! <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập xác suất tối giản (ví dụ: 1/4)...',
      acceptedAnswers: ['1/4', '0.25', '0,25', '25%'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Ba đoạn có tổng độ dài bằng <code>1</code> ghép được thành tam giác khi và chỉ khi <b>mỗi đoạn đều ngắn hơn <code>1/2</code></b>! Gọi hai điểm bẻ là <code>x</code> và <code>y</code> trong hình vuông đơn vị <code>[0, 1] × [0, 1]</code> (xét nửa <span class="m-inline">x &lt; y</span>): ba đoạn là <span class="m-inline">x</span>, <span class="m-inline">y − x</span> và <span class="m-inline">1 − y</span>. Hãy vẽ miền <span class="m-inline">x &lt; 1/2, y &gt; 1/2, y − x &lt; 1/2</span> trong tam giác <span class="m-inline">0 &lt; x &lt; y &lt; 1</span>!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển ra nhầm "1/2" nếu bẻ tuần tự!</div>Cực kỳ thú vị: Nếu đề nói "bẻ ngẫu nhiên thành 2 đoạn, rồi lấy đoạn dài hơn bẻ tiếp" thì xác suất khác hẳn; còn khi chọn <b>hai điểm độc lập đều trên [0, 1]</b>, nửa tam giác <span class="m-inline">0 &lt; x &lt; y &lt; 1</span> được các đường trung bình chia thành <b>4 tam giác vuông cân bằng nhau</b> và chỉ đúng <b>1 tam giác ở tâm</b> thỏa mãn ⇒ Xác suất = <b>1/4</b>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>1/4</b> (hay <code>25%</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Rút gọn điều kiện tam giác):</b> Gọi độ dài 3 đoạn là <code>a, b, c</code> với <span class="m-inline">a + b + c = 1</span>. Bất đẳng thức <span class="m-inline">a &lt; b + c = 1 − a ⇔ a &lt; 1/2</span>. Tương tự ta cần đồng thời <span class="m-inline">a &lt; 1/2, b &lt; 1/2, c &lt; 1/2</span>.</p>
        <p><b>Bước 2 (Biểu diễn trên hình vuông đơn vị [0, 1]²):</b> Gọi tọa độ hai vết bẻ là <span class="m-inline">(x, y) ∈ [0, 1]²</span>. Do tính đối xứng giữa <code>x &lt; y</code> và <code>y &lt; x</code>, ta chỉ cần tính tỉ lệ diện tích trên nửa tam giác trên <span class="m-inline">Ω₁ = {0 &lt; x &lt; y &lt; 1}</span> (diện tích <span class="m-inline">1/2</span>). Khi đó 3 đoạn là <span class="m-inline">x</span>, <span class="m-inline">y − x</span>, <span class="m-inline">1 − y</span>:</p>
        <div class="math-block">x &lt; ${frac('1','2')}, &nbsp;&nbsp; 1 − y &lt; ${frac('1','2')} ⇔ y &gt; ${frac('1','2')}, &nbsp;&nbsp; y − x &lt; ${frac('1','2')}</div>
        <p>Miền này là tam giác vuông cân nối 3 trung điểm <span class="m-inline">(0, 1/2), (1/2, 1/2), (1/2, 1)</span> có diện tích <span class="m-inline">${frac('1','2')} × ${frac('1','2')} × ${frac('1','2')} = ${frac('1','8')}</span>. Vậy xác suất cần tìm là <span class="m-inline">${frac('1/8', '1/2')} = <b>${frac('1','4')}</b></span>.</p>
      `
    },

    305: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Cực Trị Kết Hợp Tổng Bình Phương & Nghịch Đảo Tích xy',
      exam: 'Đề Thi Vào 10 Chuyên Toán',
      twistSummary: 'Vừa có x² + y² tăng theo độ lệch, vừa có 5/(xy) tăng khi xy nhỏ — phải quy về một biến trung gian t = xy ≤ 1 rồi tách điểm rơi biên!',
      statementHtml: `
        <p>Cho hai số thực dương <code>x, y</code> thỏa mãn <span class="m-inline">x + y = 2</span>. Tìm <b>giá trị nhỏ nhất</b> của biểu thức:</p>
        <div class="math-block">S = x² + y² + ${frac('5', 'xy')}</div>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của S...',
      acceptedAnswers: ['7'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Dự đoán dấu bằng tại tâm đối xứng <span class="m-inline">x = y = 1</span> (khi đó <span class="m-inline">xy = 1</span> và <span class="m-inline">S = 7</span>). Hãy đổi toàn bộ biểu thức sang biến <span class="m-inline">t = xy</span> thông qua hằng đẳng thức <span class="m-inline">x² + y² = (x + y)² − 2xy = 4 − 2t</span>, rồi chú ý miền giá trị <span class="m-inline">0 &lt; t ≤ 1</span>!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy dùng Cauchy trực tiếp bị ngược dấu!</div>Nếu bạn đánh giá <span class="m-inline">x² + y² ≥ 2xy</span> thì phía sau là <span class="m-inline">2xy + 5/(xy) ≥ 2√10 ≈ 6.32</span> — nhưng dấu bằng <span class="m-inline">2xy = 5/(xy) ⇒ xy = √2.5 ≈ 1.58</span> <b>VÔ NGHIỆM</b> vì với <span class="m-inline">x + y = 2</span> tích tối đa chỉ đạt <span class="m-inline">xy ≤ 1</span>! Phải giữ đúng <span class="m-inline">4 − 2t + 5/t</span> và tách tại biên <span class="m-inline">t = 1</span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>S<sub>min</sub> = 7</b>, đạt được khi <code>x = y = 1</code>.`,
      solutionHtml: `
        <p><b>Bước 1 (Đổi về biến tích t = xy và tìm miền chặn của t):</b> Theo BĐT AM-GM, với <span class="m-inline">x, y &gt; 0</span> ta có <span class="m-inline">t = xy ≤ ${frac('(x + y)²','4')} = ${frac('2²','4')} = 1</span>, nên <span class="m-inline">0 &lt; t ≤ 1</span>. Biểu diễn <code>S</code> theo <code>t</code>:</p>
        <div class="math-block">S = (x + y)² − 2xy + ${frac('5','xy')} = 4 − 2t + ${frac('5','t')}</div>
        <p><b>Bước 2 (Tách điểm rơi chính xác tại biên t = 1):</b> Tách <span class="m-inline">${frac('5','t')} = ${frac('2','t')} + ${frac('3','t')}</span>:</p>
        <div class="math-block">S = 4 + 2·(${frac('1','t')} − t) + ${frac('3','t')}</div>
        <p>Vì <span class="m-inline">0 &lt; t ≤ 1</span> nên <span class="m-inline">${frac('1','t')} ≥ 1 ≥ t ⇒ ${frac('1','t')} − t ≥ 0</span> và <span class="m-inline">${frac('3','t')} ≥ 3</span>. Cộng lại được <span class="m-inline">S ≥ 4 + 0 + 3 = <b>7</b></span>. Dấu bằng xảy ra khi <span class="m-inline">t = 1 ⇔ x = y = 1</span>.</p>
      `
    },

    306: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Trò Chơi Bốc Sỏi Lũy Thừa Của 2 (1, 2, 4, 8, 16, ...)',
      exam: 'Olympic Toán Nga & Tuyển Sinh Chuyên Tin',
      twistSummary: 'Tập nước bốc {1, 2, 4, 8, 16, ...} tăng theo cấp số nhân không có giới hạn trên — nhưng lại bị khống chế bởi bất biến đồng dư mod 3!',
      statementHtml: `
        <p>Trên bàn có <b><code>2027</code> viên sỏi</b>. An và Bình luân phiên bốc sỏi (An đi trước). Ở mỗi lượt, người chơi chỉ được phép bốc đi một số lượng sỏi là <b>lũy thừa tự nhiên của <code>2</code></b> (tức là được chọn bốc <code>1, 2, 4, 8, 16, 32, ...</code> viên sỏi tùy ý, miễn không vượt quá số sỏi còn lại). Ai bốc được viên sỏi cuối cùng là người chiến thắng.</p>
        <p><b>Câu hỏi:</b> Để chắc chắn chiến thắng, ở nước đi đầu tiên An có thể bốc <b>số viên sỏi nhỏ nhất</b> là bao nhiêu?</p>
      `,
      answerPlaceholder: 'Nhập số viên sỏi nhỏ nhất An cần bốc ở nước đầu...',
      acceptedAnswers: ['2', '2 vien', '2 viên'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Hãy ghi nhãn Thắng (W) / Thua (L) cho số sỏi nhỏ từ <code>0</code> đến <code>9</code>: <code>0(L), 1(W), 2(W), 3(?), 4(?), 5(?), 6(?)...</code> Bạn phát hiện các ô Tử huyệt <code>L</code> rơi vào bội của số mấy? Tại sao không một lũy thừa <span class="m-inline">2<sup>k</sup></span> nào chia hết cho con số đó?!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Bản chất Số học đằng sau Trò chơi</div>Vì <span class="m-inline">2<sup>k</sup></span> không bao giờ chia hết cho 3 (<span class="m-inline">2<sup>k</sup> ≡ 1</span> nếu <code>k</code> chẵn, và <span class="m-inline">2<sup>k</sup> ≡ 2</span> nếu <code>k</code> lẻ theo mod 3):<br/>• Từ bội của 3, bốc bất kỳ <span class="m-inline">2<sup>k</sup></span> nào cũng làm mất tính chia hết cho 3!<br/>• Từ số không chia hết cho 3, luôn bốc được <b>1 viên</b> (nếu dư 1) hoặc <b>2 viên</b> (nếu dư 2) để ép đối thủ về bội của 3! (Với <code>2027</code> chia 3 dư 2, bốc 1 viên sẽ THUA NGAY vì còn 2026 chia 3 dư 1; phải bốc ít nhất <b>2 viên</b>!).`,
      finalAnswerHtml: `Đáp số Đề 4: <b>2 viên sỏi</b> (Đưa <code>2027</code> về tử huyệt <code>2025 ⋮ 3</code>; các nước thắng khác như <code>8, 32, 128, 512</code> đều lớn hơn 2).`,
      solutionHtml: `
        <p><b>Bước 1 (Chứng minh mọi bội số của 3 là vị trí Tử huyệt L):</b><br/>
        • Nếu số sỏi <span class="m-inline">N ≡ 0 (mod 3)</span>: Vì mọi lũy thừa <span class="m-inline">2<sup>k</sup></span> đều không chia hết cho 3 nên sau khi bốc, số sỏi còn lại <span class="m-inline">N − 2<sup>k</sup> ≢ 0 (mod 3)</span>. Đối thủ luôn ở ngoài tập bội của 3.<br/>
        • Ngược lại nếu <span class="m-inline">N ≢ 0 (mod 3)</span>: Nếu <span class="m-inline">N ≡ 1 (mod 3)</span> ta bốc <span class="m-inline">1 = 2⁰</span> viên; nếu <span class="m-inline">N ≡ 2 (mod 3)</span> ta bốc <span class="m-inline">2 = 2¹</span> viên. Cả hai trường hợp đều ép số sỏi còn lại chia hết cho 3 (và <code>0</code> chia hết cho 3 là trạng thái thua cuối cùng)!</p>
        <p><b>Bước 2 (Áp dụng cho N = 2027):</b> Tổng các chữ số <span class="m-inline">2 + 0 + 2 + 7 = 11 ≡ 2 (mod 3)</span>. An cần bốc <span class="m-inline">2<sup>k</sup> ≡ 2 (mod 3)</span> (tức <code>k</code> lẻ: <code>2¹, 2³, 2⁵... = 2, 8, 32...</code>). Giá trị nhỏ nhất là <b>2 viên sỏi</b>.</p>
      `
    },

    307: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Hoán Vị Mất Trật Tự (Derangement) — 4 Học Sinh Nhận Sai Mũ',
      exam: 'AMC 10, Kangaroo & Tổ Hợp Chuyên Tin',
      twistSummary: 'Mọi vị trí đều có ràng buộc cấm riêng (vị trí i cấm phần tử i) — mở ra công thức Mất trật tự Dₙ của Euler!',
      statementHtml: `
        <p>Bốn bạn học sinh <code>A, B, C, D</code> cất 4 chiếc mũ có thêu tên riêng của từng người vào một tủ tối. Khi ra về trời mất điện, mỗi bạn lấy ngẫu nhiên một chiếc mũ để đội.</p>
        <p><b>Câu hỏi:</b> Có tất cả bao nhiêu cách phân phát 4 chiếc mũ sao cho <b>không có bất kỳ bạn nào</b> đội đúng chiếc mũ của chính mình?</p>
      `,
      answerPlaceholder: 'Nhập số hoán vị không điểm bất động D₄...',
      acceptedAnswers: ['9', '9 cach', '9 cách'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Có tất cả <span class="m-inline">4! = 24</span> cách chia mũ. Bạn A có <code>3</code> lựa chọn mũ sai (ví dụ A đội mũ của B). Lúc này hãy chia 2 nhánh nhỏ cực gọn: (1) Nếu B cũng đội trả lại mũ của A, và (2) Nếu B KHÔNG đội mũ của A!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Truy hồi Euler Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂)</div>Nhánh (1) hai bạn A↔B đổi mũ cho nhau nên 2 bạn C, D còn lại cũng phải đổi mũ cho nhau (<span class="m-inline">D₂ = 1</span> cách). Nhánh (2) xem mũ A như "mũ cấm mới của B" cho 3 người B, C, D (<span class="m-inline">D₃ = 2</span> cách). Vậy <span class="m-inline">D₄ = 3 × (1 + 2) = <b>9</b></span>! (Dãy số vàng nên thuộc lòng: <code>D₁=0, D₂=1, D₃=2, D₄=9, D₅=44</code>).`,
      finalAnswerHtml: `Đáp số Đề 4: <b>9 cách</b> (Gồm <code>3</code> cách chia thành 2 cặp đổi chéo + <code>6</code> chu trình xoay vòng 4 người).`,
      solutionHtml: `
        <p><b>Cách 1 (Phân tích cấu trúc chu trình trực quan):</b><br/>
        • <b>Kiểu 1 (Hai cặp đổi mũ tay đôi cho nhau, ví dụ A↔B và C↔D):</b> Có <code>3</code> cách ghép bạn A với 1 trong 3 bạn còn lại (AB|CD, AC|BD, AD|BC) → Có <b>3</b> cách.<br/>
        • <b>Kiểu 2 (Một vòng tròn khép kín 4 người A → x → y → z → A):</b> Từ A có 3 cách chọn người <code>x</code>, từ <code>x</code> có 2 cách chọn <code>y</code>, còn lại <code>z</code> duy nhất → Có <span class="m-inline">3 × 2 × 1 = <b>6</b></span> cách.<br/>
        Cộng lại: <span class="m-inline">3 + 6 = <b>9 cách</b></span>.</p>
        <p><b>Cách 2 (Công thức Bao hàm – Loại trừ của Euler):</b> <span class="m-inline">D₄ = 4!(1 − ${frac('1','1!')} + ${frac('1','2!')} − ${frac('1','3!')} + ${frac('1','4!')}) = 24 − 24 + 12 − 4 + 1 = <b>9</b></span>.</p>
      `
    },

    308: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Tìm Giá Trị LỚN NHẤT Của Trung Vị Của 5 Trung Vị (1..25)',
      exam: 'Đối Xứng Cực Đại Từ 2026 AMC 8 Câu 22',
      twistSummary: 'Đảo chiều bài toán cực trị tổ hợp: Tìm giá trị LỚN NHẤT của trung vị M và khám phá bất biến đối xứng M_min + M_max = 26!',
      statementHtml: `
        <p><b>[Bài toán đối ngẫu cực đại của 2026 AMC 8 – Câu 22]:</b></p>
        <p>Các số nguyên từ <code>1</code> đến <code>25</code> được chia thành 5 nhóm, mỗi nhóm gồm 5 số. Lấy số trung vị của từng nhóm, rồi gọi <code>M</code> là trung vị của 5 số trung vị đó.</p>
        <p><b>Câu hỏi:</b> Giá trị <b>LỚN NHẤT có thể</b> của <code>M</code> bằng bao nhiêu?</p>
      `,
      answerPlaceholder: 'Nhập giá trị lớn nhất của M...',
      acceptedAnswers: ['17'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nếu thay mỗi số <code>x</code> trong bảng bằng <span class="m-inline">26 − x</span> (đảo ngược thứ tự từ 1..25 thành 25..1), bài toán tìm <code>M</code> lớn nhất biến thành đúng bài toán tìm <code>M</code> nhỏ nhất ở Đề 1! Hoặc đếm trực tiếp khối góc dưới-phải <code>3 × 3</code> gồm bao nhiêu số phải <code>≥ M</code>!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Song ánh đảo dấu x ↦ 26 − x cực đẹp</div>Nhiều bạn đếm lùi từ 25 xuống bị nhầm <code>25 − 9 = 16</code> (quên cộng 1)! Dùng song ánh <span class="m-inline">y = 26 − x</span> không bao giờ sai lệch 1 đơn vị: vì <span class="m-inline">M<sub>min</sub> = 9</span> nên <span class="m-inline">M<sub>max</sub> = 26 − 9 = <b>17</b></span> ngay tức khắc!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>M<sub>max</sub> = 17</b> (Cần ít nhất 9 số <code>≥ M</code> nằm trong tập <code>{17, 18, ..., 25}</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Chứng minh M ≤ 17):</b> Xếp 5 trung vị tăng dần <span class="m-inline">m₁ ≤ m₂ ≤ m₃ ≤ m₄ ≤ m₅</span> với <span class="m-inline">M = m₃</span>. Ba nhóm cuối có trung vị <span class="m-inline">m₃, m₄, m₅ ≥ M</span>. Trong mỗi nhóm 5 số có trung vị <code>≥ M</code>, phải có ít nhất <b>3 số</b> (số thứ 3, 4, 5) đều <code>≥ M</code>.</p>
        <p>Tổng cộng trong <code>{1..25}</code> phải có ít nhất <span class="m-inline">3 × 3 = 9</span> số khác nhau đều <code>≥ M</code> ⇒ <span class="m-inline">25 − M + 1 ≥ 9 ⇒ <b>M ≤ 17</b></span>.</p>
        <p><b>Bước 2 (Chỉ ra cấu hình đạt M = 17):</b> Dồn 9 số lớn nhất <code>{17..25}</code> vào 3 vị trí cuối của 3 nhóm: <code>{1, 2, <b>17</b>, 18, 19}</code>, <code>{3, 4, <b>20</b>, 21, 22}</code>, <code>{5, 6, <b>23</b>, 24, 25}</code> và hai nhóm đầu là <code>{7,8,<b>9</b>,10,11}</code>, <code>{12,13,<b>14</b>,15,16}</code> → Trung vị của <code>{9, 14, 17, 20, 23}</code> là <b>17</b>!</p>
      `
    },

    401: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Biểu Thức Phân Thức Đối Xứng Bậc Cao x₁³/x₂ + x₂³/x₁',
      exam: 'AIME & Đề Vào 10 Chuyên KHTN',
      twistSummary: 'Quy đồng phân thức nghiệm đưa về tỉ số S₄ / P với hệ số lớn — kiểm tra bản lĩnh tính bình phương lồng nhau không sai số!',
      statementHtml: `
        <p>Gọi <span class="m-inline">x₁, x₂</span> là hai nghiệm thực của phương trình bậc hai <span class="m-inline">x² − 6x + 2 = 0</span>. Không giải phương trình, hãy tính giá trị chính xác của biểu thức:</p>
        <div class="math-block">K = ${frac('x₁³', 'x₂')} + ${frac('x₂³', 'x₁')}</div>
      `,
      answerPlaceholder: 'Nhập giá trị nguyên của K...',
      acceptedAnswers: ['508'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Quy đồng mẫu số chung <span class="m-inline">x₁x₂</span> thì tử số trở thành tổng lũy thừa bậc mấy? Từ <span class="m-inline">x₁ + x₂ = 6</span> và <span class="m-inline">x₁x₂ = 2</span>, hãy tính bậc hai <span class="m-inline">S₂</span> trước rồi bình phương <span class="m-inline">S₂</span> để nhảy thẳng lên <span class="m-inline">S₄</span> (nhanh hơn cả tính qua <span class="m-inline">S₃</span>)!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên bình phương tích P trong S₄ = S₂² − 2P²</div>Rất nhiều bài thi mất điểm ở bước cuối vì viết nhầm <span class="m-inline">x₁⁴ + x₂⁴ = (x₁² + x₂²)² − 2x₁x₂</span> thay vì <b>− 2(x₁x₂)²</b>! Với <span class="m-inline">x₁x₂ = 2</span>, <span class="m-inline">2P² = 8</span> khác hẳn <span class="m-inline">2P = 4</span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>K = 508</b> (<code>S₂ = 32 ⇒ S₄ = 32² − 2(2²) = 1016 ⇒ K = 1016 / 2 = 508</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Quy đồng &amp; Dùng hệ thức Viète):</b> Phương trình có <span class="m-inline">Δ' = 9 − 2 = 7 &gt; 0</span>, theo Viète <span class="m-inline">S₁ = x₁ + x₂ = 6</span> và <span class="m-inline">P = x₁x₂ = 2</span>. Quy đồng biểu thức:</p>
        <div class="math-block">K = ${frac('x₁⁴ + x₂⁴', 'x₁x₂')} = ${frac('S₄', 'P')}</div>
        <p><b>Bước 2 (Bước nhảy bình phương S₁ → S₂ → S₄):</b><br/>
        • <span class="m-inline">S₂ = x₁² + x₂² = S₁² − 2P = 6² − 2(2) = 32</span>.<br/>
        • <span class="m-inline">S₄ = x₁⁴ + x₂⁴ = S₂² − 2P² = 32² − 2(2²) = 1024 − 8 = 1016</span>.<br/>
        Vậy <span class="m-inline">K = ${frac('1016', '2')} = <b>508</b></span>.</p>
      `
    },

    402: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Chuỗi Đường Tròn Tiếp Xúc Thế Hệ 2 (Lưới Apollonius – Ford)',
      exam: 'AIME Câu 12 & Hình Học Chuyên Sâu',
      twistSummary: 'Đặt tiếp viên bi thế hệ thứ 2 lọt vào khe hở giữa bánh xe lớn R₁ = 9 và viên bi thứ nhất r = 36/25 — áp dụng đệ quy hệ thức căn nghịch đảo!',
      statementHtml: `
        <p>Từ cấu hình Bài Mẫu: hai bánh xe bán kính <span class="m-inline">R₁ = 9 cm</span> và <span class="m-inline">R₂ = 4 cm</span> tiếp xúc ngoài với nhau trên mặt đất phẳng <code>d</code>, tạo khe hở chứa viên bi thứ nhất <span class="m-inline">r₁ = ${frac('36','25')} cm</span>. Bây giờ người ta đặt thêm một <b>viên bi siêu nhỏ thứ hai</b> (bán kính <span class="m-inline">r₂</span>) lọt vào khe hở giữa <b>bánh xe lớn <span class="m-inline">R₁ = 9 cm</span>, viên bi thứ nhất <span class="m-inline">r₁</span> và mặt đất <code>d</code></b> (sao cho nó tiếp xúc ngoài với cả hai đường tròn này và tiếp xúc với <code>d</code>).</p>
        <p><b>Câu hỏi:</b> Biết <span class="m-inline">r₂ = ${frac('p','q')} cm</span> với <code>p/q</code> là phân số tối giản, hãy tính tổng <b><code>p + q</code></b>!</p>
      `,
      answerPlaceholder: 'Nhập giá trị p + q (ví dụ: 85)...',
      acceptedAnswers: ['85'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Không cần tính lại Pythagore từ đầu! Viên bi <span class="m-inline">r₂</span> đóng đúng vai trò "viên bi ở giữa" của hai đường tròn <span class="m-inline">R₁ = 9</span> và <span class="m-inline">r₁ = 36/25</span> cùng tiếp xúc mặt đất <code>d</code>! Hãy áp dụng lại công thức vàng <span class="m-inline">${frac('1','√r₂')} = ${frac('1','√R₁')} + ${frac('1','√r₁')}</span>!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Liên hệ Đường tròn Ford trong Số học cao cấp</div>Nếu đặt <span class="m-inline">c = 1/√R</span> ("độ cong căn"), thì mỗi viên bi chèn vào khe giữa chỉ đơn giản có độ cong căn bằng <b>tổng hai độ cong căn hai bên</b>! Từ <code>(1/3, 1/2)</code> → chèn giữa được <code>1/3 + 1/2 = 5/6</code> → chèn tiếp giữa <code>1/3</code> và <code>5/6</code> được <code>1/3 + 5/6 = 7/6</code> → Bình phương nghịch đảo ra ngay <span class="m-inline">(6/7)² = 36/49</span> trong 5 giây!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>p + q = 85</b> (vì <code>r₂ = 36/49 cm ⇒ 36 + 49 = 85</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Áp dụng đệ quy hệ thức nghịch đảo căn bậc hai):</b> Ba đường tròn <span class="m-inline">(R₁ = 9)</span>, <span class="m-inline">(r₁ = 36/25)</span> và <span class="m-inline">(r₂)</span> đôi một tiếp xúc ngoài và cùng tiếp xúc mặt đất <code>d</code>, với <span class="m-inline">(r₂)</span> nằm giữa:</p>
        <div class="math-block">${frac('1','√r₂')} = ${frac('1','√R₁')} + ${frac('1','√r₁')} = ${frac('1','3')} + ${frac('5','6')} = ${frac('2 + 5','6')} = ${frac('7','6')}</div>
        <p><b>Bước 2 (Tính r₂ và tổng p + q):</b> Nghịch đảo và bình phương hai vế được <span class="m-inline">r₂ = (${frac('6','7')})² = ${frac('36','49')} cm</span>. Vì <span class="m-inline">ƯCLN(36, 49) = 1</span> nên <span class="m-inline">p = 36, q = 49 ⇒ p + q = <b>85</b></span>.</p>
      `
    },

    403: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Đếm Chuỗi Tam Phân {0, 1, 2} Độ Dài 5 Không Có Hai Số 0 Kề Nhau',
      exam: 'AMC 10B & Tuyển Sinh Chuyên Tin',
      twistSummary: 'Mở rộng bảng chữ cái từ Nhị phân {0, 1} sang Tam phân 3 ký tự {0, 1, 2} — làm xuất hiện hệ số nhân 2 trong công thức truy hồi trạng thái!',
      statementHtml: `
        <p>Từ bảng chữ cái gồm 3 chữ số <code>{0, 1, 2}</code>, người ta lập các chuỗi mã có độ dài đúng <b><code>5</code> chữ số</b> (các chữ số có thể lặp lại). Một chuỗi mã được gọi là an toàn nếu trong chuỗi <b>không có hai chữ số <code>0</code> nào đứng liền kề nhau</b>.</p>
        <p><b>Câu hỏi:</b> Có tất cả bao nhiêu chuỗi mã an toàn có độ dài <code>5</code>?</p>
      `,
      answerPlaceholder: 'Nhập tổng số chuỗi tam phân hợp lệ...',
      acceptedAnswers: ['164', '164 chuoi', '164 chuỗi'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Phân hoạch tập chuỗi hợp lệ độ dài <code>n</code> (gọi là <span class="m-inline">T<sub>n</sub></span>) theo chữ số cuối cùng:<br/>• Nếu kết thúc bằng <code>1</code> hoặc <code>2</code> (có <b>2 cách</b> chọn đuôi!): phần đầu dài <code>n−1</code> là chuỗi hợp lệ bất kỳ (<span class="m-inline">2·T<sub>n−1</sub></span>).<br/>• Nếu kết thúc bằng <code>0</code>: chữ số áp chót phải là <code>1</code> hoặc <code>2</code> (2 cách), và phần đầu dài <code>n−2</code> hợp lệ bất kỳ (<span class="m-inline">2·T<sub>n−2</sub></span>)!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy bê nguyên dãy Fibonacci vào chuỗi Tam phân</div>Một số bạn quen tay cộng <span class="m-inline">T<sub>n−1</sub> + T<sub>n−2</sub></span> là sai ngay! Vì có tới <b>2 ký tự không bị cấm</b> (<code>1</code> và <code>2</code>), hệ thức truy hồi đúng phải nhân 2 ở cả hai vế: <span class="m-inline">T<sub>n</sub> = 2·T<sub>n−1</sub> + 2·T<sub>n−2</sub></span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>164 chuỗi</b> (Dãy <code>T₁ = 3, T₂ = 8, T₃ = 22, T₄ = 60, T₅ = 164</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập hệ thức truy hồi):</b> Gọi <span class="m-inline">T<sub>n</sub></span> là số chuỗi tam phân dài <code>n</code> không chứa <code>"00"</code>:<br/>
        • Cơ sở: <span class="m-inline">T₁ = 3</span> (<code>0, 1, 2</code>); <span class="m-inline">T₂ = 3² − 1 = 8</span> (loại duy nhất chuỗi <code>00</code>).<br/>
        • Với <span class="m-inline">n ≥ 3</span>: Chuỗi kết thúc bởi <code>1</code> hoặc <code>2</code> có <span class="m-inline">2·T<sub>n−1</sub></span> chuỗi; chuỗi kết thúc bởi <code>10</code> hoặc <code>20</code> có <span class="m-inline">2·T<sub>n−2</sub></span> chuỗi ⇒ <span class="m-inline">T<sub>n</sub> = 2·T<sub>n−1</sub> + 2·T<sub>n−2</sub></span>.</p>
        <p><b>Bước 2 (Tính tuần tự lên n = 5):</b><br/>
        • <span class="m-inline">T₃ = 2(8) + 2(3) = 22</span><br/>
        • <span class="m-inline">T₄ = 2(22) + 2(8) = 60</span><br/>
        • <span class="m-inline">T₅ = 2(60) + 2(22) = 120 + 44 = <b>164 chuỗi</b></span>.</p>
      `
    },

    404: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Hệ Thức Euler – Sylvester Tính Khoảng Cách Giữa Tâm (O) Và Trực Tâm H',
      exam: 'AIME & Câu Hình Cuối Chuyên KHTN',
      twistSummary: 'Nối tiếp chuỗi Bài Mẫu (AH = 33/4) & Đề 2 (R = 65/8) để chinh phục đỉnh cao: tính khoảng cách OH trên Đường thẳng Euler của tam giác 13–14–15!',
      statementHtml: `
        <p>Cho tam giác nhọn <code>ABC</code> có ba cạnh <code>AB = 13</code>, <code>BC = 14</code>, <code>CA = 15</code> nội tiếp đường tròn tâm <code>O</code> và có trực tâm <code>H</code> (cùng cấu hình với Bài Mẫu và Đề 2).</p>
        <p><b>Câu hỏi:</b> Hãy tính giá trị nguyên của biểu thức <b><span class="m-inline">64 · OH²</span></b>!</p>
      `,
      answerPlaceholder: 'Nhập giá trị của 64 · OH²...',
      acceptedAnswers: ['265'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Ở Bài Mẫu và Đề 2 ta đã biết <span class="m-inline">BC = 14</span> (trung điểm <code>M</code>, chân đường cao <code>D</code> có <code>BD = 5 ⇒ MD = 2</code>!), <span class="m-inline">R = 65/8</span>, <span class="m-inline">OM = 33/8</span>, <span class="m-inline">AD = 12</span> và <span class="m-inline">AH = 33/4</span>. Hãy chiếu vuông góc đoạn <code>OH</code> lên hai phương ngang (song song <code>BC</code>) và đứng (vuông góc <code>BC</code>): khoảng cách ngang giữa <code>O</code> và <code>H</code> chính là <code>MD = 2</code>! Còn độ chênh cao dọc giữa <code>O</code> và <code>H</code> bằng bao nhiêu?!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Định lý Sylvester – Euler cực mạnh: OH² = 9R² − (a² + b² + c²)</div>Từ đẳng thức vectơ Sylvester <span class="m-inline"><b>OH</b> = <b>OA</b> + <b>OB</b> + <b>OC</b></span>, bình phương vô hướng cho ra công thức thần tốc: <span class="m-inline">OH² = 9R² − (a² + b² + c²)</span>! Thay <span class="m-inline">R = 65/8</span> và <span class="m-inline">13² + 14² + 15² = 590</span>: <span class="m-inline">64·OH² = 9(65²) − 64(590) = 38025 − 37760 = <b>265</b></span>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>64 · OH² = 265</b> (<code>OH² = 2² + (3/8)² = 4 + 9/64 = 265/64</code>).`,
      solutionHtml: `
        <p><b>Cách 1 (Hình chiếu tọa độ trực tiếp từ Bài Mẫu &amp; Đề 2):</b> Chọn trục ngang song song <code>BC</code> và gốc tại <code>M</code> (trung điểm <code>BC = 14</code>):<br/>
        • Tâm <code>O</code> nằm trên trung trực <code>BC</code> phía trên <code>M</code> một đoạn <span class="m-inline">OM = √(R² − 7²) = √((65/8)² − 49) = ${frac('33','8')}</span> ⇒ <span class="m-inline">O = (0, ${frac('33','8')})</span>.<br/>
        • Chân đường cao <code>D</code> cách <code>B(−7, 0)</code> một đoạn <code>BD = 5</code> nên <span class="m-inline">D = (−2, 0)</span>. Trực tâm <code>H</code> nằm trên <code>AD</code> ở độ cao <span class="m-inline">DH = AD − AH = 12 − ${frac('33','4')} = ${frac('15','4')} = ${frac('30','8')}</span> ⇒ <span class="m-inline">H = (−2, ${frac('30','8')})</span>.</p>
        <p>Áp dụng định lý Pythagore cho hai điểm <code>O</code> và <code>H</code>:</p>
        <div class="math-block">OH² = (0 − (−2))² + (${frac('33','8')} − ${frac('30','8')})² = 4 + ${frac('9','64')} = ${frac('265','64')} &nbsp;⇒&nbsp; 64 · OH² = <b>265</b></div>
      `
    },

    405: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Kẹp Đa Thức Bậc Bốn Giữa Hai Bình Phương Liên Tiếp',
      exam: 'Đề Thi Vào 10 Chuyên KHTN & Chuyên Sư Phạm',
      twistSummary: 'Nâng kỹ thuật kẹp bình phương từ đa thức bậc 2 lên đa thức bậc 4 (n⁴ + 2n³ + 2n² + 2n + 10) với cửa sổ thoát nghiệm cực hẹp!',
      statementHtml: `
        <p>Tìm số nguyên dương <code>n</code> duy nhất sao cho giá trị của đa thức bậc bốn sau đây là một <b>số chính phương</b>:</p>
        <div class="math-block">P(n) = n⁴ + 2n³ + 2n² + 2n + 10</div>
      `,
      answerPlaceholder: 'Nhập giá trị nguyên dương n...',
      acceptedAnswers: ['3', 'n=3', 'n = 3'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nhìn hai số hạng đầu <span class="m-inline">n⁴ + 2n³</span> gợi nhớ tới bình phương của tam thức nào? Hãy khai triển <span class="m-inline">(n² + n)²</span> và số chính phương liền kề ngay sau nó là <span class="m-inline">(n² + n + 1)²</span> rồi so sánh cả hai với <span class="m-inline">P(n)</span>!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Kỹ thuật "Bắt phần đầu" khai căn đa thức bậc chẵn</div>Với mọi đa thức bậc 4 có dạng <span class="m-inline">n⁴ + a·n³ + ···</span> (<code>a</code> chẵn), bình phương chuẩn để đem ra kẹp luôn có phần đầu là <span class="m-inline">(n² + ${frac('a','2')}n + c)²</span>! Chỉ cần so sánh hiệu bậc 2 còn lại là chặn đứng được toàn bộ <code>n</code> tiến ra vô cùng!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>n = 3</b> (Khi đó <code>P(3) = 81 + 54 + 18 + 6 + 10 = 169 = 13²</code>; mọi <code>n ≥ 4</code> đều bị kẹp chặt!).`,
      solutionHtml: `
        <p><b>Bước 1 (So sánh P(n) với hai bình phương liên tiếp (n² + n)² và (n² + n + 1)²):</b><br/>
        • Cận dưới: <span class="m-inline">(n² + n)² = n⁴ + 2n³ + n²</span>. Vì <span class="m-inline">n ≥ 1</span> nên <span class="m-inline">P(n) − (n² + n)² = n² + 2n + 10 &gt; 0</span> (luôn lớn hơn nghiêm ngặt với mọi <span class="m-inline">n ≥ 1</span>).<br/>
        • Cận trên: <span class="m-inline">(n² + n + 1)² = n⁴ + 2n³ + 3n² + 2n + 1</span>. Xét hiệu:</p>
        <div class="math-block">(n² + n + 1)² − P(n) = n² − 9</div>
        <p><b>Bước 2 (Chặn miền &amp; Thử hữu hạn):</b><br/>
        • Với mọi <span class="m-inline">n ≥ 4</span>: <span class="m-inline">n² − 9 &gt; 0 ⇒ (n² + n)² &lt; P(n) &lt; (n² + n + 1)²</span> (nằm lọt giữa hai số chính phương liên tiếp nên vô nghiệm!).<br/>
        • Xét <span class="m-inline">n ∈ {1, 2, 3}</span>: <code>P(1) = 17</code> (loại); <code>P(2) = 54</code> (loại); <code>P(3) = 169 = 13²</code> (nhận, ứng đúng với <span class="m-inline">n² − 9 = 0</span>!). Vậy nghiệm duy nhất là <b>n = 3</b>.</p>
      `
    },

    406: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Bước Nhảy Ngẫu Nhiên Trên Không Gian 3D — Tứ Diện Đều ABCD',
      exam: 'AMC 10 / AIME & Olympic Toán – Tin',
      twistSummary: 'Mở rộng chuỗi Markov từ tam giác phẳng (bậc 2) lên hình khối 3D Tứ diện đều (đồ thị đầy đủ K₄ bậc 3)!',
      statementHtml: `
        <p>Một con bọ xuất phát tại đỉnh <code>A</code> của một hình <b>tứ diện đều <code>ABCD</code></b> trong không gian (4 đỉnh đôi một đều được nối cạnh với nhau). Cứ mỗi giây, con bọ bò ngẫu nhiên dọc theo một cạnh sang 1 trong <b>3 đỉnh còn lại</b> với xác suất bằng nhau là <code>1/3</code>.</p>
        <p><b>Câu hỏi:</b> Tính xác suất để sau đúng <b><code>4 giây</code></b>, con bọ lại đứng ở đỉnh xuất phát <code>A</code>! <i>(Nhập phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập xác suất tối giản (ví dụ: 7/27)...',
      acceptedAnswers: ['7/27'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Nhờ tính đối xứng hoàn hảo giữa 3 đỉnh <code>B, C, D</code>, ta vẫn chỉ cần gộp tất cả thành <b>2 trạng thái</b>: "Đang ở A" (xác suất <span class="m-inline">p<sub>n</sub></span>) và "Không ở A" (xác suất <span class="m-inline">1 − p<sub>n</sub></span>)! Nếu giây trước không ở A, xác suất nhảy về A ở giây sau là bao nhiêu phần?`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Tổng quát cho đồ thị đầy đủ Kₘ gồm m đỉnh</div>Trên đồ thị đầy đủ <span class="m-inline">K<sub>m</sub></span>, hệ thức truy hồi luôn là <span class="m-inline">p<sub>n</sub> = ${frac('1','m − 1')}(1 − p<sub>n−1</sub>)</span> và hội tụ siêu tốc về trạng thái dừng đều <span class="m-inline">1/m</span> (với tứ diện <span class="m-inline">m = 4</span>, <span class="m-inline">7/27 ≈ 25.93%</span> đã rất sát <span class="m-inline">1/4 = 25%</span> chỉ sau 4 bước!).`,
      finalAnswerHtml: `Đáp số Đề 4: <b>7/27</b> (Dãy xác suất <code>p₀ = 1 → p₁ = 0 → p₂ = 1/3 → p₃ = 2/9 → p₄ = 7/27</code>).`,
      solutionHtml: `
        <p><b>Bước 1 (Thu gọn không gian trạng thái nhờ đối xứng):</b> Gọi <span class="m-inline">p<sub>n</sub></span> là xác suất con bọ ở đỉnh <code>A</code> sau <code>n</code> giây (<span class="m-inline">p₀ = 1</span>). Nếu ở giây <span class="m-inline">n − 1</span> con bọ ở A thì giây <code>n</code> chắc chắn nó rời khỏi A; ngược lại nếu giây <span class="m-inline">n − 1</span> nó ở một trong 3 đỉnh <code>{B, C, D}</code> (xác suất <span class="m-inline">1 − p<sub>n−1</sub></span>), nó có 3 cạnh đi tiếp trong đó đúng 1 cạnh nối về A (xác suất <span class="m-inline">1/3</span>):</p>
        <div class="math-block">p<sub>n</sub> = ${frac('1','3')} · (1 − p<sub>n−1</sub>)</div>
        <p><b>Bước 2 (Tính tuần tự đến n = 4):</b><br/>
        <code>p₁ = 0</code> → <code>p₂ = 1/3</code> → <span class="m-inline">p₃ = ${frac('1','3')}(1 − ${frac('1','3')}) = ${frac('2','9')}</span> → <span class="m-inline">p₄ = ${frac('1','3')}(1 − ${frac('2','9')}) = <b>${frac('7','27')}</b></span>.</p>
      `
    },

    407: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Hình Lưỡi Liềm "Dao Thợ Giày" (Arbelos) Của Archimedes',
      exam: 'AMC 10 / AIME & Đề Chuyên Hình Học',
      twistSummary: 'Khoét đi HAI nửa đường tròn nhỏ kề nhau AC = 10 và CB = 4 bên trong nửa đường tròn lớn AB = 14 — khám phá định lý diện tích Arbelos của Archimedes!',
      statementHtml: `
        <p>Trên đoạn thẳng <code>AB = 14 cm</code>, lấy điểm <code>C</code> sao cho <code>AC = 10 cm</code> và <code>CB = 4 cm</code>. Về cùng một phía của đường thẳng <code>AB</code>, người ta dựng nửa đường tròn lớn đường kính <code>AB</code>, rồi khoét bỏ đi hai nửa đường tròn nhỏ có đường kính <code>AC</code> và <code>CB</code> (miền hình lưỡi liềm cong còn lại được Archimedes gọi là <b>Arbelos — Con dao thợ giày</b>).</p>
        <p><b>Câu hỏi:</b> Biết diện tích miền Arbelos bằng <span class="m-inline">k · π cm²</span>, tìm giá trị nguyên của <b><code>k</code></b>!</p>
      `,
      answerPlaceholder: 'Nhập hệ số k trước π (ví dụ: 10)...',
      acceptedAnswers: ['10', '10pi', '10π'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Bán kính của 3 nửa đường tròn lần lượt là <span class="m-inline">7 cm, 5 cm</span> và <span class="m-inline">2 cm</span>. Hãy trừ trực tiếp diện tích — rồi kiểm tra một điều kỳ diệu: nếu kẻ <span class="m-inline">CD ⊥ AB</span> cắt nửa đường tròn lớn tại <code>D</code>, diện tích hình tròn đường kính <code>CD</code> có bằng đúng diện tích Arbelos không?!`,
      altMethodAndTrapHtml: `<div class="trap-title">💡 Định lý Archimedes bất hủ cho mọi cặp (a, b)</div>Tổng quát nếu <code>AC = 2r₁, CB = 2r₂</code> thì <span class="m-inline">S<sub>Arbelos</sub> = ${frac('1','2')}π[(r₁ + r₂)² − r₁² − r₂²] = <b>π·r₁·r₂</b></span>! Mặt khác trong tam giác vuông <code>ADB</code> có hệ thức lượng <span class="m-inline">CD² = AC · CB = 4·r₁·r₂</span>, nên hình tròn đường kính <code>CD</code> có diện tích <span class="m-inline">π(CD/2)² = <b>π·r₁·r₂</b></span> — hai hình hoàn toàn khác hình dạng nhưng <b>luôn có diện tích bằng nhau</b>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>k = 10</b> (Diện tích Arbelos = <code>½π(7² − 5² − 2²) = 10π cm²</code> = diện tích hình tròn đường kính <code>CD</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Xác định bán kính 3 nửa đường tròn):</b> <span class="m-inline">R = ${frac('14','2')} = 7 cm</span>, <span class="m-inline">r₁ = ${frac('10','2')} = 5 cm</span>, <span class="m-inline">r₂ = ${frac('4','2')} = 2 cm</span>.</p>
        <p><b>Bước 2 (Tính diện tích miền Arbelos):</b></p>
        <div class="math-block">S = ${frac('1','2')}πR² − ${frac('1','2')}πr₁² − ${frac('1','2')}πr₂² = ${frac('1','2')}π · (49 − 25 − 4) = ${frac('1','2')}π · 20 = <b>10π cm²</b></div>
        <p>Vậy hệ số cần tìm là <b>k = 10</b>.</p>
      `
    },

    408: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Lan Truyền Ô Đỏ Trên Bảng Chữ Nhật Lệch 5 × 8',
      exam: 'Mở Rộng Đỉnh Cao Từ Đề Chuyên Toán Hà Nội 2024–2025',
      twistSummary: 'Đổi từ bảng vuông 6×6 sang bảng chữ nhật 5×8 — phá vỡ thói quen đoán "bằng cạnh lớn 8" và phát hiện công thức trần ⌈(m + n)/2⌉ = 7!',
      statementHtml: `
        <p><b>[Biến đổi nâng cao trực tiếp từ Câu cuối Chuyên Toán Hà Nội 2024 – 2025]:</b></p>
        <p>Cho bảng hình chữ nhật kích thước <b><code>5 × 8</code></b> (gồm 5 hàng và 8 cột, tổng cộng <code>40</code> ô vuông). Ở bước đầu tiên, bạn Đan tô đỏ <code>k</code> ô vuông bất kỳ. Ở mỗi bước tiếp theo, mọi ô vuông chưa tô mà <b>kề cạnh với ít nhất <code>2</code> ô đã đỏ</b> sẽ được tô đỏ.</p>
        <p><b>Câu hỏi:</b> Tìm <b>giá trị nhỏ nhất của <code>k</code></b> để tồn tại cách tô ban đầu giúp phủ đỏ kín toàn bộ <code>40</code> ô của bảng <code>5 × 8</code>!</p>
      `,
      answerPlaceholder: 'Nhập giá trị nhỏ nhất của k cho bảng 5×8...',
      acceptedAnswers: ['7', 'k=7', 'k = 7'],
      hintHtml: `<b>Gợi ý Socratic cho Đề 4:</b> Đừng đoán <code>k = 8</code>! Hãy tính <b>Chu vi cuối cùng</b> của toàn bộ bảng chữ nhật <code>5 × 8</code>: <span class="m-inline">P<sub>cuối</sub> = 2 × (5 + 8) = 26</span>. Vì mỗi ô ban đầu đóng góp tối đa chu vi <code>4</code> và chu vi không bao giờ tăng (<span class="m-inline">4k ≥ 26</span>), cận dưới của <code>k</code> là bao nhiêu? Và làm sao xếp đúng số ô đó để mở rộng từ khối vuông <code>5 × 5</code> sang hết 3 cột còn lại?!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy lớn nhất: Tưởng phải cần 8 ô (mỗi cột ít nhất 1 ô)!</div>Đây là điểm phân loại HSG Quốc gia: Có 8 cột nhưng <b>KHÔNG CẦN</b> mỗi cột đều có ô ban đầu! Cột số 6 có thể để trống ban đầu vì sau khi khối <code>5 × 5</code> (cột 1..5) đã đỏ kín, một ô hạt giống đặt cách 1 cột tại <code>(hàng 1, cột 7)</code> sẽ kẹp ô <code>(hàng 1, cột 6)</code> vào giữa hai ô đỏ <code>(1,5)</code> và <code>(1,7)</code>, kích hoạt hiệu ứng sập cầu dây chuyền nuốt trọn cả 2 cột 6 và 7 chỉ bằng 1 hạt giống!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>k<sub>min</sub> = 7 ô</b> (Tổng quát cho bảng <code>m × n</code> luôn là <code>⌈(m + n) / 2⌉ = ⌈13 / 2⌉ = 7</code>!).`,
      solutionHtml: `
        <p><b>Bước 1 (Đánh giá cận dưới bằng Bất biến Chu vi):</b> Chu vi vùng đỏ không bao giờ tăng ở mỗi bước lan truyền. Khi phủ kín cả bảng <code>5 × 8</code>, chu vi miền đỏ là <span class="m-inline">P<sub>cuối</sub> = 2 × (5 + 8) = 26</span>. Ban đầu <code>k</code> ô đỏ có chu vi tối đa <span class="m-inline">P₀ ≤ 4k</span>, suy ra:</p>
        <div class="math-block">4k ≥ 26 &nbsp;⇒&nbsp; k ≥ 6.5 &nbsp;⇒&nbsp; <b>k ≥ 7</b></div>
        <p><b>Bước 2 (Xây dựng cấu hình tuyệt đẹp chỉ dùng đúng k = 7 ô):</b> Chọn 7 ô ban đầu gồm:<br/>
        • <b>5 ô chéo đầu:</b> <code>(1,1), (2,2), (3,3), (4,4), (5,5)</code> → Tự lan đỏ kín toàn bộ khối vuông <code>5 × 5</code> (từ cột 1 đến hết cột 5).<br/>
        • <b>Ô thứ 6 đặt nhảy cách 1 cột tại <code>(1, 7)</code>:</b> Lúc này ô <code>(1, 6)</code> nằm kẹp giữa hai ô đỏ <code>(1, 5)</code> và <code>(1, 7)</code> nên hóa đỏ! Kéo theo <code>(2, 6), (3, 6), (4, 6), (5, 6)</code> rồi toàn bộ cột 7 lần lượt hóa đỏ kín thành khối <code>5 × 7</code>!<br/>
        • <b>Ô thứ 7 đặt tại <code>(5, 8)</code>:</b> Khi cột 7 đã đỏ kín, cả cột 8 lần lượt kề cạnh với cột 7 và ô dưới nó nên hóa đỏ nốt! Phủ kín đủ <code>40/40</code> ô!</p>
      `
    }
  };
})();
