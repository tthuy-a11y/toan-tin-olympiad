/* ==========================================================================
   CẤP ĐỘ LỚP 6 — 6 DẠNG BÀI TOÁN OLYMPIAD ĐIỂN HÌNH (MOEMS-M, AMC 8, HSG 6)
   ========================================================================== */

window.MATH_HELPERS = {
  frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
  binom: (n, k) => `<span class="m-binom"><span class="m-binom-inner"><span>${n}</span><span>${k}</span></span></span>`
};

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.DATA_GRADE_6 = [
    // L6 - DẠNG 1
    {
      id: 101,
      code: 'L6 • Dạng 1',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 1,
      exam: 'MOEMS-M & HSG Lớp 6',
      topic: 'Dạng 1: Số học Ước số & Chính phương',
      shortTitle: '100 Tủ Khóa Hành Lang',
      title: 'Lớp 6 – Dạng 1 (Ước số): 100 Tủ Khóa Ở Hành Lang Trường Mỹ',
      vizId: 'g6_lockers',
      vizTitle: 'Mô hình 100 Tủ Khóa & Bắt Cặp Ước Số (d, n/d)',
      statementHtml: `
        <p>Dọc hành lang trường có <b>100 chiếc tủ khóa</b> đánh số từ <code>1</code> đến <code>100</code>, ban đầu <b>tất cả đều ĐÓNG</b>. Lần lượt <code>100</code> học sinh đi qua:</p>
        <p>• Học sinh thứ <code>1</code> mở tất cả các tủ.<br/>
           • Học sinh thứ <code>2</code> đổi trạng thái (mở ↔ đóng) các tủ số chẵn (<code>2, 4, 6, ...</code>).<br/>
           • Học sinh thứ <code>k</code> (<code>k = 3..100</code>) đổi trạng thái mọi tủ là bội của <code>k</code>.</p>
        <p><b>Câu hỏi:</b> Sau khi cả <code>100</code> học sinh đi qua, có tất cả <b>bao nhiêu chiếc tủ đang MỞ</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng tủ mở (ví dụ: 10)...',
      acceptedAnswers: ['10', '10 tu', '10 tủ'],
      hintHtml: `<b>Gợi ý Socratic:</b> Thử với 10 tủ đầu (<code>1..10</code>). Tủ <code>n</code> bị chạm vào đúng bằng số lượng ước dương của <code>n</code>. Những số tự nhiên nào có <i>số lẻ</i> các ước?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy thường gặp</div>Tưởng số nguyên tố ít ước nên mở — thực ra mọi số nguyên tố có đúng <b>2 ước</b> (chẵn lần chạm: mở rồi đóng lại!).`,
      finalAnswerHtml: `Đáp số: <b>10 tủ mở</b> — các số chính phương <code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Hạ cỡ N = 10',
          title: 'Chiến thuật thử quy mô nhỏ tìm quy luật trong 45 giây',
          bodyHtml: `
            <p>Học sinh từ lượt <code>11</code> trở đi không chạm vào các tủ <code>1..10</code> nữa. Kiểm tra nhanh 10 tủ đầu thấy chỉ có tủ <b>1, 4, 9</b> mở → Quy luật là dãy số chính phương <span class="m-inline">1², 2², ..., 10² = 100</span> → Có đúng <b>10 tủ mở</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Ghép cặp ước số ★',
          title: 'Bắt cặp (d, n/d) — Chứng minh không cần công thức',
          bodyHtml: `
            <p>Tủ <code>n</code> kết thúc ở trạng thái MỞ khi nó có <b>số lẻ ước dương</b>. Mọi ước <code>d</code> của <code>n</code> luôn đi kèm với ước <span class="m-inline">n/d</span> thành từng cặp. Tổng số ước chỉ lẻ khi có 1 ước đứng một mình: <span class="m-inline">d = n/d ⇔ n = d²</span> (số chính phương)!</p>
          `
        },
        {
          tab: 'Cách 3: Số mũ nguyên tố',
          title: 'Công thức tổng số ước τ(n) mở rộng mọi biến thể MATHCOUNTS',
          bodyHtml: `
            <p>Nếu <span class="m-inline">n = p₁<sup>a₁</sup>···pₘ<sup>aₘ</sup></span> thì <span class="m-inline">τ(n) = (a₁+1)···(aₘ+1)</span> là số lẻ khi mọi <span class="m-inline">aᵢ</span> đều chẵn ⇔ <code>n</code> là số chính phương. (Mở rộng: tủ chạm đúng 3 lần là bình phương của số nguyên tố: <code>4, 9, 25, 49</code>).</p>
          `
        }
      ]
    },

    // L6 - DẠNG 2
    {
      id: 102,
      code: 'L6 • Dạng 2',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 1,
      exam: 'HSG Lớp 6 & MOEMS',
      topic: 'Dạng 2: Dãy phân số khử liên tiếp',
      shortTitle: 'Tổng Phân Số Dây Chuyền',
      title: 'Lớp 6 – Dạng 2 (Dãy quy luật): Tổng Phân Số Khử Liên Tiếp (Telescoping)',
      vizId: 'g6_telescope',
      vizTitle: 'Thước Đơn Vị [0, 1] & Hiệu Ứng Domino Triệt Tiêu Phân Số',
      statementHtml: `
        <p>Không quy đồng mẫu số chung khổng lồ, hãy tính giá trị chính xác của tổng gồm <code>99</code> phân số sau:</p>
        <div class="math-block">S = ${frac('1', '1 × 2')} + ${frac('1', '2 × 3')} + ${frac('1', '3 × 4')} + ··· + ${frac('1', '99 × 100')}</div>
        <p><b>Câu hỏi:</b> Nhập kết quả của <code>S</code> dưới dạng phân số tối giản <code>a/b</code> (hoặc số thập phân).</p>
      `,
      answerPlaceholder: 'Nhập đáp số (ví dụ: 99/100 hoặc 0.99)...',
      acceptedAnswers: ['99/100', '0.99', '0,99'],
      hintHtml: `<b>Gợi ý Socratic:</b> Hãy so sánh <span class="m-inline">${frac('1','2 × 3')}</span> với hiệu <span class="m-inline">${frac('1','2')} − ${frac('1','3')}</span>! Khi viết tất cả các số hạng thành hiệu hai phân số, điều gì xảy ra ở phần giữa dãy?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy khi bước nhảy mẫu số lớn hơn 1</div>Với bài mở rộng như <span class="m-inline">${frac('1','1×3')} + ${frac('1','3×5')}</span>, hiệu <span class="m-inline">${frac('1','1')} − ${frac('1','3')} = ${frac('2','1×3')}</span> nên phải nhớ nhân <span class="m-inline">${frac('1','2')}</span> ở ngoài!`,
      finalAnswerHtml: `Đáp số: <b>99/100</b> (hay <code>0.99</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Khử liên tiếp ★',
          title: 'Kỹ thuật Telescoping Sum (Ống nhòm xếp gọn)',
          bodyHtml: `
            <p>Áp dụng hằng đẳng thức tách phân số cho từng số hạng thứ <code>k</code>:</p>
            <div class="math-block">${frac('1', 'k(k + 1)')} = ${frac('(k + 1) − k', 'k(k + 1)')} = ${frac('1', 'k')} − ${frac('1', 'k + 1')}</div>
            <p>Thay vào tổng <code>S</code>, toàn bộ các số hạng trung gian tự gạch chéo triệt tiêu từng đôi một:</p>
            <div class="math-block">S = (1 − ${frac('1','2')}) + (${frac('1','2')} − ${frac('1','3')}) + ··· + (${frac('1','99')} − ${frac('1','100')}) = 1 − ${frac('1','100')} = ${frac('99','100')}</div>
          `
        },
        {
          tab: 'Cách 2: Quy nạp từ N nhỏ',
          title: 'Tính thử 3 tổng đầu tiên để bắt quy luật tổng quát',
          bodyHtml: `
            <ul>
              <li><code>N = 1</code>: <span class="m-inline">S₁ = ${frac('1','2')}</span></li>
              <li><code>N = 2</code>: <span class="m-inline">S₂ = ${frac('1','2')} + ${frac('1','6')} = ${frac('2','3')}</span></li>
              <li><code>N = 3</code>: <span class="m-inline">S₃ = ${frac('2','3')} + ${frac('1','12')} = ${frac('3','4')}</span></li>
            </ul>
            <p>Dự đoán <span class="m-inline">Sₙ = ${frac('n', 'n + 1')}</span>. Kiểm chứng: <span class="m-inline">Sₙ₋₁ + ${frac('1','n(n+1)')} = ${frac('n−1','n')} + ${frac('1','n(n+1)')} = ${frac('n² − 1 + 1','n(n+1)')} = ${frac('n','n+1')}</span> (luôn đúng!). Với <code>n = 99</code> ta có <b>99/100</b>.</p>
          `
        },
        {
          tab: 'Cách 3: Hình học Trục số',
          title: 'Nhìn thấy tổng phân số bằng mắt trên đoạn thẳng độ dài 1',
          bodyHtml: `
            <p>Quan sát thanh thước trên mô hình bên phải: đánh dấu các vạch <span class="m-inline">1, ${frac('1','2')}, ${frac('1','3')}, ..., ${frac('1','100')}</span> trên đoạn <code>[0, 1]</code>. Độ dài mảnh thứ <code>k</code> nằm giữa <span class="m-inline">${frac('1','k+1')}</span> và <span class="m-inline">${frac('1','k')}</span> chính bằng <span class="m-inline">${frac('1','k(k+1)')}</span>. Ghép khít 99 mảnh liên tiếp phủ từ vạch <code>1/100</code> tới vạch <code>1</code> → Tổng độ dài hiển nhiên bằng <code>1 − 1/100 = 99/100</code>!</p>
          `
        }
      ]
    },

    // L6 - DẠNG 3
    {
      id: 103,
      code: 'L6 • Dạng 3',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 2,
      exam: 'AMC 8 & MATHCOUNTS Sprint',
      topic: 'Dạng 3: Sơ đồ Venn & Bao hàm – Loại trừ',
      shortTitle: 'CLB Toán – Tin Chồng Lấn',
      title: 'Lớp 6 – Dạng 3 (Tập hợp): Sơ Đồ Venn & Nguyên Lý Bao Hàm – Loại Trừ',
      vizId: 'g6_venn',
      vizTitle: 'Sơ Đồ Venn Tương Tác & Thanh Băng Chồng Lấn',
      statementHtml: `
        <p>Một lớp bồi dưỡng năng khiếu có <b>40 học sinh</b>. Trong đó có <b>25 bạn</b> tham gia CLB Toán Olympic, <b>22 bạn</b> tham gia CLB Lập trình Python, và có <b>5 bạn</b> chỉ tham gia CLB Cờ vua (không học cả Toán lẫn Python).</p>
        <p><b>Câu hỏi:</b> Có bao nhiêu học sinh tham gia <b>đồng thời cả hai CLB Toán và Python</b>?</p>
      `,
      answerPlaceholder: 'Nhập số học sinh học cả 2 môn...',
      acceptedAnswers: ['12', '12 hoc sinh', '12 bạn'],
      hintHtml: `<b>Gợi ý Socratic:</b> Trước hết bỏ riêng 5 bạn chỉ chơi Cờ vua ra ngoài, còn lại bao nhiêu bạn học ít nhất 1 trong 2 môn Toán hoặc Python? So sánh con số đó với tổng <code>25 + 22 = 47</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên trừ nhóm đứng ngoài cả hai tập hợp</div>Nếu lấy thẳng <code>25 + 22 − 40 = 7</code> là sai ngay, vì trong 40 bạn có 5 bạn không thuộc vòng tròn Toán hay Python nào cả!`,
      finalAnswerHtml: `Đáp số: <b>12 học sinh</b> học cả Toán và Python (Chỉ Toán: 13, Chỉ Python: 10, Cả hai: 12, Ngoài: 5).`,
      solutions: [
        {
          tab: 'Cách 1: Bao hàm – Loại trừ ★',
          title: 'Công thức hợp hai tập hợp |A ∪ B| = |A| + |B| − |A ∩ B|',
          bodyHtml: `
            <p>Số học sinh tham gia ít nhất một trong hai CLB Toán (<code>A</code>) hoặc Python (<code>B</code>) là: <code>40 − 5 = 35</code> bạn.</p>
            <p>Khi cộng <code>25 + 22 = 47</code>, những bạn học cả hai môn được đếm lặp đúng <b>2 lần</b>. Vậy số bạn học cả hai môn là phần dôi ra:</p>
            <div class="math-block">|A ∩ B| = 25 + 22 − 35 = 12 học sinh</div>
          `
        },
        {
          tab: 'Cách 2: Dải băng chồng nhau',
          title: 'Trực giác hình học 1 chiều cho học sinh lớp 6',
          bodyHtml: `
            <p>Hãy tưởng tượng một căn phòng dài <code>35</code> ghế xếp hàng ngang: <code>25</code> bạn học Toán ngồi tính từ đầu trái sang, <code>22</code> bạn học Python ngồi tính từ đầu phải lại. Vì <code>25 + 22 = 47 &gt; 35</code>, hai nhóm bắt buộc phải ngồi chung ghế ở khúc giữa dài đúng <code>47 − 35 =</code> <b>12 ghế</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Tìm phần riêng trước',
          title: 'Tư duy loại trừ trực tiếp không cần nhớ công thức',
          bodyHtml: `
            <p>Trong <code>35</code> bạn có học Toán hoặc Python, có <code>25</code> bạn học Toán ⇒ Số bạn <b>chỉ học Python</b> (không học Toán) là <code>35 − 25 = 10</code> bạn.</p>
            <p>Mà cả CLB Python có <code>22</code> bạn, trừ đi <code>10</code> bạn chỉ học Python thì còn lại <code>22 − 10 =</code> <b>12 bạn</b> học cả hai CLB!</p>
          `
        }
      ]
    },

    // L6 - DẠNG 4
    {
      id: 104,
      code: 'L6 • Dạng 4',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 2,
      exam: 'MOEMS & Giai thoại Von Neumann',
      topic: 'Dạng 4: Chuyển động & Đổi hệ quy chiếu',
      shortTitle: 'Drone Bay Giữa Hai Xe Đạp',
      title: 'Lớp 6 – Dạng 4 (Chuyển động): Drone Bay Zíc-Zắc Giữa Hai Xe Đạp Ngược Chiều',
      vizId: 'g6_drone',
      vizTitle: 'Mô Phỏng Hai Xe Ngược Chiều & Đường Bay Zíc-Zắc Của Drone',
      statementHtml: `
        <p>An và Bình xuất phát cùng một lúc từ hai đầu đoạn đường thẳng dài <b>30 km</b>, đạp xe tiến vào gặp nhau với vận tốc lần lượt là <code>8 km/h</code> và <code>7 km/h</code>.</p>
        <p>Đúng lúc xuất phát, một chiếc Drone bay từ vị trí của An với vận tốc không đổi <b>20 km/h</b> hướng thẳng về phía Bình; vừa gặp Bình nó lập tức quay đầu bay về gặp An, rồi lại quay đầu... cứ thế bay qua lại cho tới khi hai xe gặp nhau.</p>
        <p><b>Câu hỏi:</b> Tổng quãng đường chiếc Drone đã bay là bao nhiêu <code>km</code>?</p>
      `,
      answerPlaceholder: 'Nhập tổng quãng đường Drone bay (km)...',
      acceptedAnswers: ['40', '40 km', '40km'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đừng cộng từng chặng bay ngắn dần tới vô cùng! Hãy tự hỏi: chiếc Drone bay với vận tốc cố định <code>20 km/h</code> trong tổng thời gian bao lâu?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy sa lầy tính từng lượt bay</div>Tính lượt 1 gặp Bình sau <code>30/(20+7) = 10/9 giờ</code>, lượt 2 quay lại gặp An... sẽ dẫn tới tổng vô hạn phân số rất dễ nhầm, trong khi bài toán giải được chỉ bằng 1 phép nhân!`,
      finalAnswerHtml: `Đáp số: <b>40 km</b> (Hai xe gặp nhau sau <code>30 / (8 + 7) = 2 giờ</code> ⇒ Drone bay <code>20 × 2 = 40 km</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Hệ quy chiếu Thời gian ★',
          title: 'Đổi góc nhìn từ "Cộng từng đoạn đường" sang "Tổng thời gian bay"',
          bodyHtml: `
            <p>Mỗi giờ hai xe đạp tiến lại gần nhau được <code>8 + 7 = 15 km</code>. Thời gian từ lúc xuất phát đến khi hai xe gặp nhau là:</p>
            <div class="math-block">t = ${frac('30', '8 + 7')} = ${frac('30', '15')} = 2 giờ</div>
            <p>Trong suốt <code>2 giờ</code> đó, Drone bay liên tục không nghỉ với tốc độ <code>20 km/h</code> (việc quay đầu không làm đổi tốc độ). Vậy tổng quãng đường Drone bay là: <code>20 × 2 =</code> <b>40 km</b>!</p>
          `
        },
        {
          tab: 'Cách 2: Cấp số nhân vô hạn',
          title: 'Giai thoại nhà toán học John von Neumann tính nhẩm chuỗi vô hạn',
          bodyHtml: `
            <p>Chặng 1 (An → Bình): thời gian <span class="m-inline">t₁ = ${frac('30','20 + 7')} = ${frac('10','9')} h</span>, Drone bay <span class="m-inline">d₁ = ${frac('200','9')} km</span>. Lúc này hai xe chỉ còn cách nhau <span class="m-inline">30 − 15 × ${frac('10','9')} = ${frac('40','3')} km</span> (giảm đi tỉ số <span class="m-inline">${frac('4','9')}</span>).</p>
            <p>Mọi chu kỳ tiếp theo đều thu nhỏ đồng dạng theo cấp số nhân và hội tụ chính xác về tổng <b>40 km</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Đồ thị Không – Thời gian',
          title: 'Đọc đồ thị x(t) trong Vật lý & Khoa học Máy tính',
          bodyHtml: `
            <p>Trên đồ thị bên phải, dù đường zíc-zắc bị gấp khúc vô số lần giữa hai đường thẳng hội tụ, độ dốc <code>|Δx / Δt|</code> của mọi đoạn thẳng luôn bằng hằng số <code>20</code>. Cộng tất cả hình chiếu đứng <code>|Δx|</code> trên khoảng thời gian <code>Δt = 2</code> luôn cho <code>20 × 2 = 40</code>.</p>
          `
        }
      ]
    },

    // L6 - DẠNG 5
    {
      id: 105,
      code: 'L6 • Dạng 5',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 3,
      exam: 'AMC 8 & HSG Lớp 6–7',
      topic: 'Dạng 5: Đồng dư & BCNN bù khuyết',
      shortTitle: 'Xếp Hàng Chia Nhóm Thiếu 1',
      title: 'Lớp 6 – Dạng 5 (Đồng dư BCNN): Bài Toán Xếp Hàng Luôn Thiếu Đúng 1 Người',
      vizId: 'g6_modlcm',
      vizTitle: 'Mô Hình Xếp Hàng 3 – 4 – 5 & "Học Sinh Ảo +1"',
      statementHtml: `
        <p>Đoàn học sinh dự trại hè Toán có số lượng nằm trong khoảng từ <b>100 đến 150 em</b>. Khi thầy giáo cho xếp hàng <code>3</code>, xếp hàng <code>4</code> hoặc xếp hàng <code>5</code> thì lần nào ở hàng cuối cùng cũng <b>thiếu đúng 1 em</b> mới đủ hàng (tức chia 3 dư 2, chia 4 dư 3, chia 5 dư 4).</p>
        <p><b>Câu hỏi:</b> Đoàn trại hè có chính xác bao nhiêu học sinh?</p>
      `,
      answerPlaceholder: 'Nhập số học sinh (100..150)...',
      acceptedAnswers: ['119', '119 em', '119 hoc sinh'],
      hintHtml: `<b>Gợi ý Socratic:</b> Bấm thử nút <b>"✨ Mượn thêm 1 học sinh ảo"</b> ở mô hình bên phải! Nếu đoàn có thêm đúng 1 em nữa thì số lượng mới sẽ cùng lúc chia hết cho những số nào?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy cộng nhầm thay vì trừ 1</div>Nhiều bạn tìm đúng <code>BCNN(3, 4, 5) = 60 → 120</code> nhưng cuối cùng lại lấy <code>120 + 1 = 121</code> (chia dư 1) thay vì <code>120 − 1 = 119</code> (thiếu 1)!`,
      finalAnswerHtml: `Đáp số: <b>119 học sinh</b> (vì <code>119 + 1 = 120</code> chia hết cho cả 3, 4 và 5).`,
      solutions: [
        {
          tab: 'Cách 1: Mượn +1 đưa về BCNN ★',
          title: 'Kỹ thuật chuẩn hóa số dư âm (Chia k dư k−1 ⇔ Cộng 1 chia hết cho k)',
          bodyHtml: `
            <p>Gọi số học sinh là <code>N</code>. Vì <code>N</code> chia 3 dư 2, chia 4 dư 3, chia 5 dư 4 nên <b><code>N + 1</code> chia hết cho cả 3, 4 và 5</b>!</p>
            <div class="math-block">BCNN(3, 4, 5) = 60 &nbsp;⇒&nbsp; N + 1 ∈ {60, 120, 180, ...}</div>
            <p>Vì <code>100 ≤ N ≤ 150</code> nên <code>N + 1 = 120 ⇒ N =</code> <b>119 học sinh</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Sàng theo bước lớn nhất',
          title: 'Duyệt theo chia 5 dư 4 và chia 4 dư 3 (Khi số dư không đều)',
          bodyHtml: `
            <p>Số chia 5 dư 4 tận cùng là <code>4</code> hoặc <code>9</code>. Nhưng số chia 4 dư 3 bắt buộc phải là <b>số lẻ</b> → Tận cùng chắc chắn là <code>9</code>: chỉ còn <code>109, 119, 129, 139, 149</code>.</p>
            <p>Kiểm tra chia 4 dư 3: <code>119 = 4 × 29 + 3</code> (nhận) và <code>119 = 3 × 39 + 2</code> (chia 3 dư 2 ✓) → Đáp số <b>119</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Phần dư Trung Hoa (CRT)',
          title: 'Nền tảng Định lý Phần dư Trung Hoa cho mật mã học sau này',
          bodyHtml: `
            <p>Vì <code>3, 4, 5</code> đôi một nguyên tố cùng nhau, theo Định lý Phần dư Trung Hoa, họ nghiệm luôn lặp lại tuần hoàn theo chu kỳ đúng bằng tích <code>3 × 4 × 5 = 60</code>: <span class="m-inline">N = 60k − 1</span>. Mỗi khối độ dài 60 chỉ có <b>duy nhất 1 đáp số</b>!</p>
          `
        }
      ]
    },

    // L6 - DẠNG 6
    {
      id: 106,
      code: 'L6 • Dạng 6',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 3,
      exam: 'AMC 8 & Toán Tuổi Thơ',
      topic: 'Dạng 6: Hình học Đẳng tích (Shearing)',
      shortTitle: 'Hai Hình Vuông & Tam Giác Ẩn',
      title: 'Lớp 6 – Dạng 6 (Đẳng tích): Tam Giác Bất Biến Giữa Hai Hình Vuông Kề Nhau',
      vizId: 'g6_twosquares',
      vizTitle: 'Mô Hình Trượt Đỉnh Song Song 45° (Equal-Area Shearing)',
      statementHtml: `
        <p>Đặt hai hình vuông sát cạnh nhau trên cùng đường đáy: hình vuông bên trái <code>ABCD</code> có cạnh <b>8 cm</b>, hình vuông bên phải <code>BEFG</code> có cạnh <code>x cm</code> (<i>không cho trước giá trị <code>x</code></i>).</p>
        <p>Nối đỉnh dưới-trái <code>A</code> và đỉnh trên-phải <code>C</code> của hình vuông trái với đỉnh trên-phải <code>F</code> của hình vuông phải tạo thành tam giác tô màu <b>ACF</b>.</p>
        <p><b>Câu hỏi:</b> Tính diện tích tam giác <b>ACF</b> (theo <code>cm²</code>).</p>
      `,
      answerPlaceholder: 'Nhập diện tích tam giác ACF (cm²)...',
      acceptedAnswers: ['32', '32 cm2', '32cm2'],
      hintHtml: `<b>Gợi ý Socratic:</b> Hai đường chéo <code>AC</code> và <code>BF</code> cùng tạo góc <code>45°</code> với đáy nên song song nhau! Kéo thử thanh trượt <code>x</code> ở hình bên phải xem diện tích có đổi không.`,
      trapHtml: `<div class="trap-title">⚠ Bẫy bỏ cuộc vì tưởng thiếu đề</div>Đề bài cố tình giấu cạnh <code>x</code> vì khi biểu diễn đại số hoặc biến hình, <code>x</code> tự triệt tiêu hoàn toàn!`,
      finalAnswerHtml: `Đáp số: <b>32 cm²</b> (Luôn bằng một nửa hình vuông bên trái với mọi <code>x ≥ 0</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Trượt đỉnh song song ★',
          title: 'Biến đổi đẳng tích (Shearing) dọc hai đường chéo 45°',
          bodyHtml: `
            <p>Đường chéo <code>BF</code> và đường chéo <code>AC</code> cùng nghiêng góc <code>45°</code> so với đáy nên <code>BF ∥ AC</code>. Trượt đỉnh <code>F</code> dọc đường thẳng <code>BF</code> về trùng với điểm <code>B</code>, chiều cao hạ xuống đáy <code>AC</code> giữ nguyên:</p>
            <div class="math-block">S(ACF) = S(ACB) = ${frac('1','2')} × 8 × 8 = 32 cm²</div>
          `
        },
        {
          tab: 'Cách 2: Cộng – Trừ diện tích',
          title: 'Chứng minh đại số làm triệt tiêu ẩn x',
          bodyHtml: `
            <p>Ghép miền <code>ABCF</code> gồm nửa dưới hình vuông trái (<code>32</code>) cộng hình thang vuông <code>BCFG</code> diện tích <span class="m-inline">${frac('(8+x)x','2')}</span>, rồi trừ tam giác vuông trắng dưới đáy <code>AGF</code> diện tích <span class="m-inline">${frac('(8+x)x','2')}</span> → Còn lại đúng <b>32 cm²</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Đặc biệt hóa x = 0',
          title: 'Mẹo 5 giây trong phòng thi trắc nghiệm AMC 8',
          bodyHtml: `
            <p>Vì đáp số không phụ thuộc <code>x</code>, chọn ngay trường hợp suy biến <code>x = 0</code> (hình vuông phải co về điểm <code>B</code>) ⇒ <code>F ≡ B</code> ⇒ <code>S = 64 / 2 = 32</code>!</p>
          `
        }
      ]
    }
  ];
})();
