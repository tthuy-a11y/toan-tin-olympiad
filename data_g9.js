/* ==========================================================================
   CẤP ĐỘ LỚP 9 — 6 DẠNG BÀI TOÁN ĐỈNH CAO (THI VÀO 10 CHUYÊN, AMC 10, AIME)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.DATA_GRADE_9 = [
    // L9 - DẠNG 1
    {
      id: 401,
      code: 'L9 • Dạng 1',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 4,
      exam: 'Thi vào 10 Chuyên & AIME',
      topic: 'Dạng 1: Định lý Viète & Truy hồi Newton',
      shortTitle: 'Tổng Lũy Thừa Nghiệm x₁⁴ + x₂⁴',
      title: 'Lớp 9 – Dạng 1 (Đa thức & Viète): Truy Hồi Tổng Lũy Thừa Bậc Cao Newton',
      vizId: 'g9_vieta',
      vizTitle: 'Parabol x² − 4x + 1 = 0 & Hội Tụ Số Nguyên Sₙ = x₁ⁿ + x₂ⁿ',
      statementHtml: `
        <p>Gọi <span class="m-inline">x₁, x₂</span> là hai nghiệm của phương trình bậc hai:</p>
        <div class="math-block">x² − 4x + 1 = 0</div>
        <p><b>Câu hỏi:</b> Không bấm máy tính xấp xỉ căn thức, hãy tính giá trị nguyên chính xác của tổng lũy thừa bậc bốn <span class="m-inline">S₄ = x₁⁴ + x₂⁴</span>.</p>
      `,
      answerPlaceholder: 'Nhập giá trị nguyên của x₁⁴ + x₂⁴...',
      acceptedAnswers: ['194'],
      hintHtml: `<b>Gợi ý Socratic:</b> Theo Viète, <span class="m-inline">x₁ + x₂ = 4</span> và <span class="m-inline">x₁x₂ = 1</span>. Hãy tính <span class="m-inline">S₂ = x₁² + x₂²</span> trước, rồi bình phương <span class="m-inline">S₂</span> một lần nữa!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên trừ 2(x₁x₂)² ở bước hai</div>Khi bình phương <span class="m-inline">(x₁² + x₂²)² = x₁⁴ + x₂⁴ + 2x₁²x₂²</span>, nhiều bạn trừ nhầm <code>2x₁x₂</code> thay vì <code>2(x₁x₂)²</code> (may mắn ở bài này <code>x₁x₂ = 1</code>, nhưng nếu <code>x₁x₂ = 3</code> sẽ sai ngay!).`,
      finalAnswerHtml: `Đáp số: <b>194</b> (<span class="m-inline">S₁ = 4, S₂ = 14, S₃ = 52, S₄ = 194</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Bình phương Viète ★',
          title: 'Biến đổi đối xứng hai nhịp chuẩn đề thi vào lớp 10',
          bodyHtml: `
            <p>Vì <code>Δ = 16 − 4 = 12 &gt; 0</code>, theo định lý Viète: <span class="m-inline">x₁ + x₂ = 4</span> và <span class="m-inline">x₁x₂ = 1</span>.</p>
            <ul>
              <li><span class="m-inline">S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 4² − 2(1) = 14</span>.</li>
              <li><span class="m-inline">S₄ = x₁⁴ + x₂⁴ = (x₁² + x₂²)² − 2(x₁x₂)² = 14² − 2(1)² = 196 − 2 = <b>194</b></span>.</li>
            </ul>
          `
        },
        {
          tab: 'Cách 2: Truy hồi Newton',
          title: 'Công thức Sₙ = 4Sₙ₋₁ − Sₙ₋₂ tính gọn cả bậc lẻ S₃, S₅, S₇ (Chuẩn AIME)',
          bodyHtml: `
            <p>Do nghiệm thỏa mãn <span class="m-inline">x² = 4x − 1</span>, nhân hai vế với <span class="m-inline">x<sup>n−2</sup></span> được <span class="m-inline">xⁿ = 4x<sup>n−1</sup> − x<sup>n−2</sup></span>. Cộng theo hai nghiệm:</p>
            <div class="math-block">Sₙ = 4Sₙ₋₁ − Sₙ₋₂ &nbsp;&nbsp;(với S₀ = 2, S₁ = 4)</div>
            <p>Tính liên tiếp: <code>S₂ = 4(4)−2 = 14 → S₃ = 4(14)−4 = 52 → S₄ = 4(52)−14 =</code> <b>194</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Khử căn liên hợp vô tỉ',
          title: 'Tại sao (2 + √3)⁴ ≈ 193.9948 sát số nguyên 194 đến kỳ lạ?',
          bodyHtml: `
            <p>Hai nghiệm là <span class="m-inline">x₁ = 2 + √3</span> và <span class="m-inline">x₂ = 2 − √3 ∈ (0, 1)</span>. Bình phương trực tiếp: <span class="m-inline">x₁² = 7 + 4√3 ⇒ x₁⁴ = (7 + 4√3)² = 97 + 56√3</span>, và nghiệm liên hợp <span class="m-inline">x₂⁴ = 97 − 56√3</span>. Cộng lại phần căn tự triệt tiêu hoàn toàn: <span class="m-inline">S₄ = 97 + 97 = <b>194</b></span> (đồng thời vì <span class="m-inline">0 &lt; x₂⁴ &lt; 1</span> nên <span class="m-inline">⌊x₁⁴⌋ = 193</span>)!</p>
          `
        }
      ]
    },

    // L9 - DẠNG 2
    {
      id: 402,
      code: 'L9 • Dạng 2',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 4,
      exam: 'AMC 10 Câu 23 / AIME & Chuyên',
      topic: 'Dạng 2: Ba đường tròn tiếp xúc (Descartes)',
      shortTitle: 'Viên Bi Giữa Hai Bánh Xe',
      title: 'Lớp 9 – Dạng 2 (Tiếp tuyến Đường tròn): Hệ Thức Nghịch Đảo Căn Bậc Hai',
      vizId: 'g9_circles',
      vizTitle: 'Mô Hình Ba Đường Tròn Đôi Một Tiếp Xúc Trên Mặt Đất',
      statementHtml: `
        <p>Hai đường tròn lớn bán kính <b>R₁ = 9 cm</b> và <b>R₂ = 4 cm</b> tiếp xúc ngoài với nhau và cùng tiếp xúc với một mặt phẳng ngang <code>d</code>. Một đường tròn nhỏ bán kính <code>r</code> nằm lọt ở khe dưới, vừa tiếp xúc ngoài với cả hai đường tròn lớn vừa tiếp xúc với mặt đất <code>d</code>.</p>
        <p><b>Câu hỏi:</b> Tính bán kính <b>r</b> (nhập số thập phân hoặc phân số tối giản <code>a/b</code>).</p>
      `,
      answerPlaceholder: 'Nhập bán kính r (ví dụ: 1.44 hoặc 36/25)...',
      acceptedAnswers: ['1.44', '36/25', '1,44'],
      hintHtml: `<b>Gợi ý Socratic:</b> Bật hiển thị <i>"Hình thang vuông nối tâm"</i> ở mô hình bên phải! Khoảng cách nằm ngang giữa hai tiếp điểm của hai đường tròn bán kính <code>A</code> và <code>B</code> tiếp xúc nhau là <span class="m-inline">√((A+B)² − (A−B)²) = 2√(AB)</span>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy tưởng tâm đường tròn nhỏ thẳng hàng</div>Ba tâm hoàn toàn không thẳng hàng! Phải chiếu khoảng cách giữa các tiếp điểm xuống đường thẳng tiếp tuyến chung <code>d</code>.`,
      finalAnswerHtml: `Đáp số: <b>r = 36/25 = 1.44 cm</b>.`,
      solutions: [
        {
          tab: 'Cách 1: Bổ đề Tiếp tuyến 2√(AB) ★',
          title: 'Dựng hình thang vuông tính đoạn tiếp tuyến chung ngoài',
          bodyHtml: `
            <p>Xét hai đường tròn bán kính <code>A, B</code> tiếp xúc ngoài và cùng tiếp xúc mặt đất: đoạn nối hai tâm là <code>A + B</code>, hiệu độ cao hai tâm là <code>|A − B|</code>. Theo Pythagore, khoảng cách giữa hai tiếp điểm trên mặt đất là:</p>
            <div class="math-block">L = √((A + B)² − (A − B)²) = √(4AB) = 2√(AB)</div>
            <p>Cộng hai đoạn tiếp điểm trái và phải bằng đoạn lớn: <span class="m-inline">2√(9r) + 2√(4r) = 2√(9 × 4) ⇔ 3√r + 2√r = 6 ⇔ √r = ${frac('6','5')} ⇒ r = <b>${frac('36','25')} = 1.44 cm</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Công thức Nghịch đảo căn',
          title: 'Định lý tổng quát đáng nhớ cho kỳ thi AIME',
          bodyHtml: `
            <p>Chia hai vế đẳng thức <span class="m-inline">2√(R₁r) + 2√(R₂r) = 2√(R₁R₂)</span> cho <span class="m-inline">2√(R₁R₂r)</span>, ta có công thức đối xứng tuyệt đẹp:</p>
            <div class="math-block">${frac('1','√r')} = ${frac('1','√R₁')} + ${frac('1','√R₂')} = ${frac('1','3')} + ${frac('1','2')} = ${frac('5','6')} &nbsp;⇒&nbsp; r = <b>${frac('36','25')} = 1.44 cm</b></div>
          `
        },
        {
          tab: 'Cách 3: Định lý Độ cong Descartes',
          title: 'Đặt độ cong k = 1/R (Đường thẳng mặt đất có R = ∞ ⇒ k₄ = 0)',
          bodyHtml: `
            <p>Đặt <b>độ cong</b> của mỗi đường tròn là nghịch đảo bán kính <span class="m-inline">k = ${frac('1','R')}</span> (riêng mặt đất phẳng coi như đường tròn bán kính vô cực nên <span class="m-inline">k₄ = 0</span>). Theo <b>Định lý Đường tròn Descartes (1643)</b> cho 4 đường tròn đôi một tiếp xúc ngoài:</p>
            <div class="math-block">(k₁ + k₂ + k₃ + k₄)² = 2(k₁² + k₂² + k₃² + k₄²) &nbsp;⇒&nbsp; k₃ = k₁ + k₂ + 2√(k₁k₂) = (√k₁ + √k₂)²</div>
            <p>Thay <span class="m-inline">k₁ = ${frac('1','9')}, k₂ = ${frac('1','4')}</span>: ta được ngay <span class="m-inline">√k₃ = ${frac('1','3')} + ${frac('1','2')} = ${frac('5','6')} ⇒ k₃ = ${frac('25','36')} ⇒ r = ${frac('1','k₃')} = <b>${frac('36','25')} = 1.44 cm</b></span>!</p>
          `
        }
      ]
    },

    // L9 - DẠNG 3
    {
      id: 403,
      code: 'L9 • Dạng 3',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 4,
      exam: 'AMC 10 / AIME & Chuyên Tin',
      topic: 'Dạng 3: Tổ hợp Đệ quy Fibonacci',
      shortTitle: 'Chuỗi Nhị Phân Không Kề Số 1',
      title: 'Lớp 9 – Dạng 3 (Đệ quy Tổ hợp): Đếm Chuỗi Nhị Phân Tránh "11" & Dãy Fibonacci',
      vizId: 'g9_fibbinary',
      vizTitle: 'Phân Nhánh Chuỗi Nhị Phân Hợp Lệ & Tổng Chéo Tam Giác Pascal',
      statementHtml: `
        <p>Một mã khóa nhị phân độ dài <b>10 ký tự</b> chỉ gồm các chữ số <code>0</code> và <code>1</code>. Mã khóa được gọi là <i>an toàn</i> nếu <b>không có hai chữ số <code>1</code> nào đứng sát cạnh nhau</b> (tức không chứa cụm <code>"11"</code>).</p>
        <p><b>Câu hỏi:</b> Có tất cả bao nhiêu mã khóa an toàn có độ dài <code>10</code>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng mã khóa hợp lệ...',
      acceptedAnswers: ['144'],
      hintHtml: `<b>Gợi ý Socratic:</b> Gọi <code>F(n)</code> là số chuỗi an toàn độ dài <code>n</code>. Hãy chia các chuỗi độ dài <code>n</code> làm 2 nhóm rời nhau: nhóm kết thúc bằng <code>...0</code> và nhóm kết thúc bằng <code>...01</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy lệch chỉ số đầu của dãy Fibonacci</div>Dãy Fibonacci chuẩn bắt đầu <code>1, 1, 2, 3, 5...</code> nhưng ở đây <code>F(1) = 2</code> (<code>"0", "1"</code>) và <code>F(2) = 3</code> (<code>"00", "01", "10"</code>), nên <code>F(10) = Fib₁₂ = 144</code> chứ không phải <code>Fib₁₀ = 55</code>!`,
      finalAnswerHtml: `Đáp số: <b>144 mã khóa</b> (<code>F(1)=2, F(2)=3, 5, 8, 13, 21, 34, 55, 89, F(10)=144</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Truy hồi Fibonacci ★',
          title: 'Phân hoạch theo chữ số cuối cùng (Tư duy Quy hoạch động)',
          bodyHtml: `
            <p>Xét một chuỗi an toàn độ dài <code>n</code>:</p>
            <ul>
              <li>Nếu tận cùng bằng <code>0</code>: <code>n − 1</code> vị trí đầu là chuỗi an toàn bất kỳ độ dài <code>n − 1</code> → có <code>F(n − 1)</code> chuỗi.</li>
              <li>Nếu tận cùng bằng <code>1</code>: vị trí kế cuối bắt buộc là <code>0</code> (đuôi <code>01</code>), còn <code>n − 2</code> vị trí đầu tùy ý an toàn → có <code>F(n − 2)</code> chuỗi.</li>
            </ul>
            <div class="math-block">F(n) = F(n − 1) + F(n − 2) &nbsp;&nbsp;với F(1) = 2, F(2) = 3</div>
            <p>Cộng liên tiếp tới <code>n = 10</code> thu được <code>89 + 55 =</code> <b>144</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Khe trống Tổ hợp',
          title: 'Đếm trực tiếp không cần đệ quy theo số lượng chữ số 1',
          bodyHtml: `
            <p>Nếu chuỗi có <code>k</code> chữ số <code>1</code> thì có <code>10 − k</code> chữ số <code>0</code>, tạo ra <code>11 − k</code> khe xen kẽ để nhét tối đa mỗi khe một chữ số <code>1</code>:</p>
            <div class="math-block">${binom('11','0')} + ${binom('10','1')} + ${binom('9','2')} + ${binom('8','3')} + ${binom('7','4')} + ${binom('6','5')} = 1 + 10 + 36 + 56 + 35 + 6 = 144</div>
          `
        },
        {
          tab: 'Cách 3: Nhân ma trận O(log N)',
          title: 'Làm sao tính F(10¹⁸) mod 10⁹+7 trong đề thi Chuyên Tin?',
          bodyHtml: `
            <p>Biểu diễn chuyển trạng thái dưới dạng nhân ma trận vuông <code>2 × 2</code>: <span class="m-inline">[F(n), F(n−1)]<sup>T</sup> = M<sup>n−2</sup> · [3, 2]<sup>T</sup></span> với <span class="m-inline">M = [[1, 1], [1, 0]]</span>.</p>
            <p>Bình phương nhị phân 3 bước cho <code>n = 10</code>: <span class="m-inline">M² = [[2,1],[1,1]] → M⁴ = [[5,3],[3,2]] → M⁸ = [[34,21],[21,13]]</span>, suy ra <span class="m-inline">F(10) = 34 × 3 + 21 × 2 = 102 + 42 = <b>144</b></span> (và tính được cả <span class="m-inline">N = 10<sup>18</sup></span> chỉ sau 60 phép nhân)!</p>
          `
        }
      ]
    },

    // L9 - DẠNG 4
    {
      id: 404,
      code: 'L9 • Dạng 4',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      exam: 'Câu Hình Cuối Chuyên & AIME',
      topic: 'Dạng 4: Đường tròn, Phương tích & Bất biến',
      shortTitle: 'Phương Tích & Bất Biến AH = 2·OM',
      title: 'Lớp 9 – Dạng 4 (Hình học Đường tròn): Đối Xứng Trực Tâm & Bất Biến AH = 2·OM',
      vizId: 'g9_orthocenter',
      vizTitle: 'Bàn Vẽ Hình Học Động: Kéo Đỉnh A Trên (O) Kiểm Chứng AH = 2·OM',
      statementHtml: `
        <p>Tam giác nhọn <code>ABC</code> nội tiếp <code>(O)</code> có dây <code>BC = 14</code> cố định, trực tâm <code>H</code>, đường cao <code>AD</code> cắt lại <code>(O)</code> tại <code>H'</code>. Khi <code>AB = 13, CA = 15</code>, tính độ dài đoạn <b>AH</b> (và kiểm chứng <code>AH</code> không đổi khi kéo <code>A</code> chạy trên cung lớn <code>BC</code>!).</p>
      `,
      answerPlaceholder: 'Nhập độ dài AH (8.25 hoặc 33/4)...',
      acceptedAnswers: ['8.25', '33/4', '8,25'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đường cao <code>AD = 12</code> chia <code>BC = 14</code> thành <code>5 + 9</code>. Dùng Phương tích <code>AD · DH' = BD · DC</code> kết hợp <code>DH = DH'</code>!`,
      trapHtml: `<div class="trap-title">⚠ Điểm nghẽn bài toán quỹ tích / cố định</div>Luôn quy chiếu đoạn thẳng di động <code>AH</code> về các yếu tố cố định <code>(O)</code> và dây <code>BC</code> thông qua đường kính phụ <code>BK</code>!`,
      finalAnswerHtml: `Đáp số: <b>AH = 33/4 = 8.25</b> (bất biến <code>AH = 2·OM</code> với mọi vị trí của <code>A</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Đồng dạng ΔBDH ~ ΔADC',
          title: 'Tách tam giác vàng 13–14–15 thành 5–12–13 và 9–12–15',
          bodyHtml: `<p>Có <code>BD = 5, DC = 9, AD = 12</code>. Từ <span class="m-inline">ΔBDH ~ ΔADC ⇒ DH = ${frac('5×9','12')} = 3.75 ⇒ AH = 12 − 3.75 = <b>8.25</b></span>.</p>`
        },
        {
          tab: 'Cách 2: Phương tích & Đối xứng ★',
          title: 'H\' đối xứng với H qua BC và AD·DH\' = BD·DC = 45',
          bodyHtml: `<p>Góc nội tiếp <code>∠H'BC = ∠H'AC = 90°−C = ∠HBC ⇒ DH = DH'</code>. Theo phương tích: <code>12 · DH' = 5 · 9 = 45 ⇒ DH = 15/4 ⇒ AH = 33/4</code>.</p>`
        },
        {
          tab: 'Cách 3: Đường kính BK & AHCK',
          title: 'Chứng minh hình bình hành AHCK ⇒ AH = CK = 2·OM không đổi',
          bodyHtml: `<p>Kẻ đường kính <code>BK</code> ⇒ <code>CK ⊥ BC ∥ AH</code> và <code>AK ⊥ AB ∥ CH</code> ⇒ <code>AHCK</code> là hình bình hành ⇒ <code>AH = CK = 2·OM</code> cố định!</p>`
        }
      ]
    },

    // L9 - DẠNG 5
    {
      id: 405,
      code: 'L9 • Dạng 5',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      exam: 'Thi vào 10 Chuyên KHTN & USAJMO',
      topic: 'Dạng 5: Số học Đồng dư ép mũ & Kẹp bình phương',
      shortTitle: 'Phương Trình Mũ 2ˣ + 57 = y²',
      title: 'Lớp 9 – Dạng 5 (Số học Chuyên): Đồng Dư Ép Mũ Chẵn & Kẹp Giữa Hai Bình Phương',
      vizId: 'g9_expdioph',
      vizTitle: 'Bộ Lọc Đồng Dư mod 3 & Khoảng Cách Bình Phương 2ˣ + 57 = y²',
      statementHtml: `
        <p>Tìm cặp số nguyên không âm <code>(x, y)</code> duy nhất thỏa mãn phương trình mũ – chính phương:</p>
        <div class="math-block">2<sup>x</sup> + 57 = y²</div>
        <p><b>Câu hỏi:</b> Tính tổng <b>x + y</b> của cặp nghiệm nguyên không âm đó.</p>
      `,
      answerPlaceholder: 'Nhập tổng x + y (ví dụ: 17)...',
      acceptedAnswers: ['17', '(6,11)', '6,11'],
      hintHtml: `<b>Gợi ý Socratic:</b> Nhận xét <code>57 = 3 × 19</code> chia hết cho <code>3</code>! Một số chính phương <span class="m-inline">y²</span> khi chia cho <code>3</code> chỉ có thể dư mấy? Từ đó suy ra số mũ <code>x</code> bắt buộc phải chẵn hay lẻ?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên chứng minh tính duy nhất của nghiệm</div>Đoán ra <code>x = 6, y = 11</code> (<code>64 + 57 = 121</code>) chỉ được 0.25 điểm nếu không chứng minh được vì sao mọi <code>x &gt; 6</code> đều vô nghiệm!`,
      finalAnswerHtml: `Đáp số: Nghiệm duy nhất <b>(x, y) = (6, 11)</b> ⇒ Tổng <b>x + y = 17</b>.`,
      solutions: [
        {
          tab: 'Cách 1: Đồng dư mod 3 ★',
          title: 'Dùng số dư bình phương mod 3 ép x chẵn để đưa về hiệu hai bình phương',
          bodyHtml: `
            <p>Vì <code>57 ≡ 0 (mod 3)</code> nên <span class="m-inline">y² ≡ 2<sup>x</sup> ≡ (−1)<sup>x</sup> (mod 3)</span>. Mà số chính phương chia 3 chỉ dư <code>0</code> hoặc <code>1</code> (không bao giờ dư <code>2 ≡ −1</code>), suy ra <b><code>x</code> bắt buộc là số chẵn</b>: đặt <code>x = 2k</code> (<code>k ∈ ℕ</code>).</p>
            <div class="math-block">y² − (2ᵏ)² = 57 &nbsp;⇔&nbsp; (y − 2ᵏ)(y + 2ᵏ) = 57 = 1 × 57 = 3 × 19</div>
            <ul>
              <li>TH1: <code>y − 2ᵏ = 1, y + 2ᵏ = 57 ⇒ 2·2ᵏ = 56 ⇒ 2ᵏ = 28</code> (loại).</li>
              <li>TH2: <code>y − 2ᵏ = 3, y + 2ᵏ = 19 ⇒ 2·2ᵏ = 16 ⇒ 2ᵏ = 8 ⇒ k = 3 ⇒ x = 6, y = 11</code> ⇒ Tổng <span class="m-inline">x + y = 6 + 11 = <b>17</b></span>!</li>
            </ul>
          `
        },
        {
          tab: 'Cách 2: Kẹp giữa 2 bình phương',
          title: 'Tuyệt kỹ đánh giá khoảng cách chính phương khi x chẵn đủ lớn',
          bodyHtml: `
            <p>Với <code>x = 2k</code> và <code>k ≥ 5</code> (tức <span class="m-inline">2<sup>k</sup> ≥ 32</span>), ta có <span class="m-inline">2 · 2<sup>k</sup> + 1 ≥ 65 &gt; 57</span>, suy ra <span class="m-inline">y²</span> bị kẹp chặt giữa hai số chính phương liên tiếp:</p>
            <div class="math-block">(2ᵏ)² &lt; (2ᵏ)² + 57 &lt; (2ᵏ)² + 2·2ᵏ + 1 = (2ᵏ + 1)²</div>
            <p>Không thể có số chính phương nào nằm giữa hai bình phương liên tiếp ⇒ Chỉ cần kiểm tra <code>k ∈ {0, 1, 2, 3, 4}</code>, thu được nghiệm duy nhất <code>k = 3 (x = 6, y = 11)</code> ⇒ Tổng <span class="m-inline">x + y = <b>17</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Đồng dư kép mod 3 & mod 8',
          title: 'Kiểm chứng tính chẵn lẻ bằng mod 8 và mở rộng sang 2ˣ + C = y²',
          bodyHtml: `
            <p>Thử trực tiếp <code>x ∈ {0, 1, 2}</code> cho <code>y² ∈ {58, 59, 61}</code> đều không chính phương. Với <code>x ≥ 3</code> thì <span class="m-inline">2<sup>x</sup> ≡ 0 (mod 8) ⇒ y² ≡ 57 ≡ 1 (mod 8)</span> (khẳng định <code>y</code> lẻ, khớp 100%). Kết hợp <code>mod 3</code> ép <code>x = 2k</code> và giải ước lẻ của <code>57</code> cũng chốt duy nhất <code>(x, y) = (6, 11) ⇒ x + y =</code> <b>17</b>! <i>(Kỹ thuật phối hợp <code>mod 3 + mod 8</code> giải gọn cả khi hằng số không chia hết cho 3 như <span class="m-inline">2<sup>x</sup> + 17 = y²</span>)</i>.</p>
          `
        }
      ]
    },

    // L9 - DẠNG 6
    {
      id: 406,
      code: 'L9 • Dạng 6',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      exam: 'AMC 10 Câu 24 / AIME & AI',
      topic: 'Dạng 6: Xác suất Đệ quy & Chuỗi Markov',
      shortTitle: 'Chuỗi Markov Trên Tam Giác',
      title: 'Lớp 9 – Dạng 6 (Xác suất Trạng thái): Bước Nhảy Ngẫu Nhiên & Hội Tụ Markov',
      vizId: 'g9_markov',
      vizTitle: 'Đồ Thị Trạng Thái, Biểu Đồ Hội Tụ 1/3 & Mô Phỏng Monte Carlo',
      statementHtml: `
        <p>Một con bọ bắt đầu ở đỉnh <code>A</code> của tam giác <code>ABC</code>. Mỗi giây nó nhảy sang một trong hai đỉnh kề nó với xác suất <code>1/2</code> cho mỗi hướng. Tính xác suất sau đúng <b>6 giây</b> con bọ đang đứng tại đỉnh <code>A</code> (dạng phân số tối giản <code>a/b</code>).</p>
      `,
      answerPlaceholder: 'Nhập xác suất tối giản (ví dụ: 11/32)...',
      acceptedAnswers: ['11/32', '0.34375', '0,34375'],
      hintHtml: `<b>Gợi ý Socratic:</b> Số đường đi về <code>A</code> ở bước <code>k</code> chính bằng số đường đi đang ở <code>B</code> hoặc <code>C</code> ở bước <code>k − 1</code>: <span class="m-inline">a<sub>k</sub> = 2<sup>k−1</sup> − a<sub>k−1</sub></span>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy đoán 1/3</div>Mẫu số <span class="m-inline">2⁶ = 64</span> không chia hết cho 3 nên xác suất ở bước hữu hạn không bao giờ bằng đúng <code>1/3</code>!`,
      finalAnswerHtml: `Đáp số: <b>11/32</b> (Hội tụ dần về trạng thái dừng <code>1/3</code> khi <code>n → ∞</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Quy hoạch động Đối xứng ★',
          title: 'Thiết lập hệ thức truy hồi trạng thái aₖ = 2ᵏ⁻¹ − aₖ₋₁',
          bodyHtml: `
            <p><b>Bước 1 (Đếm tổng không gian mẫu):</b> Ở mỗi giây con bọ có 2 lựa chọn nhảy sang đỉnh kề, nên sau <code>6</code> giây có tất cả <span class="m-inline">2⁶ = 64</span> hành trình đồng khả năng.</p>
            <p><b>Bước 2 (Lập truy hồi nhờ tính đối xứng của B và C):</b> Gọi <span class="m-inline">aₖ</span> là số hành trình độ dài <code>k</code> bước kết thúc tại đỉnh <code>A</code>. Muốn ở giây thứ <code>k</code> nhảy về <code>A</code>, thì ở giây thứ <code>k − 1</code> con bọ <b>không được đứng ở A</b> (tức đang đứng ở <code>B</code> hoặc <code>C</code>). Có đúng <span class="m-inline">2<sup>k−1</sup> − a<sub>k−1</sub></span> hành trình như vậy, và từ <code>B</code> hay <code>C</code> đều có duy nhất <b>1 hướng nhảy thẳng về A</b>! Vậy:</p>
            <div class="math-block">aₖ = 2<sup>k−1</sup> − a<sub>k−1</sub> &nbsp;&nbsp;(với a₀ = 1, a₁ = 0)</div>
            <p><b>Bước 3 (Tính tuần tự 6 bước không thể nhầm):</b> <code>a₁ = 0</code> → <code>a₂ = 2¹ − 0 = 2</code> → <code>a₃ = 2² − 2 = 2</code> → <code>a₄ = 2³ − 2 = 6</code> → <code>a₅ = 2⁴ − 6 = 10</code> → <code>a₆ = 2⁵ − 10 = 22</code>. Xác suất cần tìm là <span class="m-inline">P₆ = ${frac('22','64')} = <b>${frac('11','32')}</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồng dư mod 3 + Tổ hợp',
          title: 'Mã hóa bước nhảy ±1 trên vòng tròn 3 đỉnh (A=0, B=1, C=2)',
          bodyHtml: `
            <p><b>Bước 1 (Số hóa vòng tam giác theo mod 3):</b> Đánh số 3 đỉnh <code>A ≡ 0, B ≡ 1, C ≡ 2 (mod 3)</code>. Mỗi bước nhảy theo chiều kim đồng hồ cộng <code>+1</code>, mỗi bước ngược chiều kim đồng hồ cộng <code>−1</code>.</p>
            <p><b>Bước 2 (Điều kiện quay về gốc A sau 6 bước):</b> Giả sử trong 6 bước có <code>x</code> bước nhảy thuận chiều (<code>+1</code>) và <code>6 − x</code> bước nhảy ngược chiều (<code>−1</code>), với <code>0 ≤ x ≤ 6</code>. Tổng độ dịch chuyển phải chia hết cho 3:</p>
            <div class="math-block">x · (+1) + (6 − x) · (−1) = 2x − 6 ≡ 0 (mod 3) &nbsp;⇔&nbsp; 2x ≡ 0 (mod 3) &nbsp;⇔&nbsp; x ⋮ 3</div>
            <p><b>Bước 3 (Cộng tổ hợp chọn vị trí bước thuận):</b> Trong tập <code>{0..6}</code> chỉ có <code>x ∈ {0, 3, 6}</code> chia hết cho 3. Số hành trình thỏa mãn là <span class="m-inline">${binom('6','0')} + ${binom('6','3')} + ${binom('6','6')} = 1 + 20 + 1 = 22</span> ⇒ Xác suất <span class="m-inline">${frac('22','64')} = <b>${frac('11','32')}</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Nghiệm đóng Markov',
          title: 'Giải phương trình sai phân tìm công thức tổng quát cho n giây bất kỳ',
          bodyHtml: `
            <p><b>Bước 1 (Truy hồi xác suất trực tiếp):</b> Gọi <span class="m-inline">Pₙ</span> là xác suất ở <code>A</code> sau <code>n</code> giây. Nếu giây <code>n − 1</code> không ở <code>A</code> (xác suất <span class="m-inline">1 − P<sub>n−1</sub></span>), con bọ nhảy về <code>A</code> với xác suất <code>1/2</code>:</p>
            <div class="math-block">Pₙ = ${frac('1', '2')}(1 − P<sub>n−1</sub>) = −${frac('1','2')}P<sub>n−1</sub> + ${frac('1','2')}</div>
            <p><b>Bước 2 (Đổi biến tâm bất động 1/3):</b> Trừ hai vế cho điểm cân bằng <span class="m-inline">${frac('1','3')}</span>: <span class="m-inline">Pₙ − ${frac('1','3')} = −${frac('1','2')}(P<sub>n−1</sub> − ${frac('1','3')})</span>. Vì <span class="m-inline">P₀ − ${frac('1','3')} = ${frac('2','3')}</span> nên theo cấp số nhân công bội <span class="m-inline">−1/2</span>:</p>
            <div class="math-block">Pₙ = ${frac('1','3')} + ${frac('2','3')}·(−${frac('1','2')})ⁿ &nbsp;⇒&nbsp; P₆ = ${frac('1','3')} + ${frac('2','3')}·${frac('1','64')} = ${frac('1','3')} + ${frac('1','96')} = <b>${frac('11','32')}</b></div>
          `
        }
      ]
    }
  ];
})();
