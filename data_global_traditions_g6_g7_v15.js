/* ==========================================================================
   V15 — GLOBAL OLYMPIAD TRADITIONS EXPANSION (GRADES 6 & 7: 113..116, 213..216)
   8 New Archetypes × 4 Progressive Exams = 32 New Validated Problems (72 Solution Tabs)
   Covers:
   • 113: Russian Math Circles (Fomin / Dorichenko / Moscow Math Festival) — Parity & Chocolate Breaking Invariants
   • 114: Tuyển Sinh Lớp 6 Hà Nội – Amsterdam 2023–2024, Trần Đại Nghĩa & JJMO — Area Ratios Without Thales
   • 115: Singapore Bar Model, Ams Inverse Speed Ratios & Newton's Grass-Grazing Problem
   • 116: ACSL Junior Division & Bebras — Boolean Algebra, Logic Gates (AND/OR/NOT/XOR) & Bitwise Identities
   • 213: Russian Math Circles (Fomin Ch.11 / Tournament of Towns / KöMaL) — Algebraic Invariants & Weighted Monovariants
   • 214: JJMO (Japan Junior Mathematical Olympiad) & PMWC — Lattice Grid Angles (45°/90°) & Windmill Dissections
   • 215: CEMC Waterloo Fryer & AIMO Investigation — Guided Multi-Tier Discovery (a)→(b)→(c) & Cube-Shell Bijections
   • 216: ACSL Junior/Intermediate & ZIO — LIFO Stack, Reverse Polish Notation (RPN) & Catalan Shunting Yard
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.GLOBAL_TRADITIONS_G6_G7_V15 = [
    // ========================================================================
    // 113 (LỚP 6): BẤT BIẾN CHẴN LẺ & TRÒ CHƠI BẺ SÔ-CÔ-LA (VÒNG TRÒN NGA)
    // ========================================================================
    {
      id: 113,
      grade: 6,
      code: 'Lớp 6 • Dạng 13',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'ru_eu',
      contestYear: 2025,
      shortTitle: 'Bẻ Sô-Cô-La 6×8 & Bất Biến Chẵn Lẻ Nga',
      title: 'Lớp 6 – Chuyên Đề Vòng Tròn Nga: Trò Chơi Bẻ Sô-Cô-La 6×8 & Bất Biến Đếm Mảnh (Fomin & Moscow Math Festival)',
      topic: 'Bất biến chẵn lẻ & Trò chơi (Vòng tròn Nga)',
      exam: 'Fomin Mathematical Circles & Moscow Math Festival',
      vizId: 'g6_rusparity',
      vizTitle: 'Bàn Cờ Bẻ Sô-Cô-La 6×8 — Mọi Cách Bẻ Đều Tốn Đúng 47 Nhát (ΔM = +1)',
      vizGuideHtml: 'Bấm vào các đường rãnh ngang/dọc để tự tay bẻ thanh sô-cô-la theo bất kỳ thứ tự nào: đồng hồ <b>(Số mảnh hiện có + Số nhát còn lại)</b> luôn khóa cứng ở <code>48</code>!',
      statementHtml: `
        <p><b>[Kinh điển Vòng tròn Toán học Nga — Fomin, Genkin, Itenberg &amp; Ngày hội Toán học Moscow Lớp 6]:</b><br/>
        Một thanh sô-cô-la hình chữ nhật được chia sẵn bởi các rãnh thẳng thành <b><code>6 × 8 = 48</code> ô vuông nhỏ</b>. An và Bình chơi trò bẻ sô-cô-la luân phiên (An đi trước): ở mỗi lượt, người chơi chọn <b>1 miếng bất kỳ</b> đang có nhiều hơn 1 ô và bẻ thẳng dọc theo một đường rãnh để tách miếng đó thành <b>2 miếng nhỏ hơn</b> (không được xếp chồng nhiều miếng để bẻ cùng lúc). Ai thực hiện được nhát bẻ hợp lệ cuối cùng là người thắng.</p>
        <p><b>Câu hỏi:</b> Dù hai bạn lựa chọn chiến thuật bẻ thế nào đi nữa, toàn bộ ván chơi <b>bắt buộc phải trải qua đúng bao nhiêu nhát bẻ</b> trước khi kết thúc?</p>
      `,
      answerPlaceholder: 'Nhập tổng số nhát bẻ bắt buộc...',
      acceptedAnswers: ['47', '47 nhat', '47 nhát', '47 lan', '47 lần'],
      hints: [
        'Đừng cố vẽ cây trò chơi theo từng vị trí rãnh (có hàng triệu cách bẻ khác nhau)! Thay vào đó, hãy đếm <b>tổng số miếng sô-cô-la rời nhau</b> trên bàn trước và sau mỗi nhát bẻ!',
        'Ban đầu trên bàn chỉ có <code>M₀ = 1</code> miếng nguyên. Cứ mỗi khi một người lấy 1 miếng bẻ làm 2 miếng nhỏ hơn, tổng số miếng trên bàn tăng thêm đúng bao nhiêu?',
        'Mỗi nhát bẻ luôn làm số miếng tăng đúng <code>+1</code>! Khi kết thúc (không ai bẻ tiếp được nữa), mọi miếng đều là ô đơn vị <code>1 × 1</code> nên có đúng <code>6 × 8 = 48</code> miếng. Từ <code>1</code> miếng lên <code>48</code> miếng cần đúng bao nhiêu bước <code>+1</code>?'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Theo dõi tổng số miếng sô-cô-la trên bàn — ban đầu có <code>1</code> miếng, kết thúc có <code>48</code> miếng, mỗi nhát bẻ làm tăng đúng <code>+1</code> miếng!',
      thinkingHtml: `
        <ol>
          <li><b>Động cơ tìm Đại lượng Bất biến (Invariant):</b> Khi một quá trình có quá nhiều nhánh lựa chọn nhưng đề bài khẳng định kết quả không đổi, hãy tìm một đại lượng biến thiên theo hằng số cố định sau mỗi bước!</li>
          <li><b>Đếm số miếng thay vì nhìn hình dạng miếng:</b> Bỏ qua kích thước to nhỏ của từng mảnh — mỗi nhát bẻ xóa đi <code>1</code> mảnh cũ và sinh ra <code>2</code> mảnh mới, nên <b><code>Δ(Số mảnh) = −1 + 2 = +1</code></b>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy nhầm "Số đường rãnh của lưới 6×8 là (6−1)+(8−1) = 12 nhát"!</div>Con số <code>5 + 7 = 12</code> chỉ đúng nếu bạn được phép <b>xếp chồng các miếng đã rời nhau để cắt xuyên một nhát dao</b>! Còn trong luật bẻ sô-cô-la (mỗi lượt chỉ cầm <b>1 miếng</b> bẻ đôi), một rãnh dài sau khi bị cắt ngang bởi rãnh vuông góc sẽ tách thành nhiều đoạn trên các miếng khác nhau và phải bẻ riêng từng miếng ⇒ Luôn tốn đúng <b><code>48 − 1 = 47</code> nhát</b> (số lẻ ⇒ An đi trước thắng 100% dù nhắm mắt bẻ ngẫu nhiên!).`,
      mindsetHtml: `<p><b>Đặc sản Trường phái Nga (Russian Math Circles):</b> Học sinh Lớp 6 ở Moscow được học <i>Chẵn lẻ &amp; Bất biến</i> ngay từ buổi đầu tiên để hiểu rằng: trong Toán học, chứng minh <b>"Mọi con đường đều dẫn tới cùng một đích"</b> hoặc <b>"Không thể xảy ra"</b> mạnh mẽ hơn gấp bội việc thử mò vài trường hợp!</p>`,
      finalAnswerHtml: `Đáp số: <b>47 nhát bẻ</b> (<span class="m-inline">6 × 8 − 1 = 47</span> nhát cố định; vì <code>47</code> là số lẻ nên người đi trước — An — luôn thực hiện nhát thứ 47 và chắc chắn thắng!).`,
      solutions: [
        {
          tab: 'Cách 1: Bất biến Số mảnh ΔM = +1 ★',
          title: 'Theo dõi tổng số miếng sô-cô-la rời nhau từ trạng thái đầu (1) tới trạng thái dừng (48)',
          bodyHtml: `
            <p><b>Bước 1 (Xác định trạng thái đầu và trạng thái kết thúc):</b><br/>
            • Lúc mới bắt đầu, trên bàn chỉ có đúng <b><code>M₀ = 1</code></b> miếng sô-cô-la nguyên vẹn.<br/>
            • Trò chơi chỉ dừng lại khi không còn miếng nào chứa từ 2 ô trở lên, tức là toàn bộ thanh sô-cô-la đã tách rời thành các ô vuông đơn vị <code>1 × 1</code>. Vì thanh gốc có <code>6 × 8 = 48</code> ô đơn vị và tổng diện tích được bảo toàn nguyên vẹn, trạng thái kết thúc bắt buộc có đúng <b><code>M<sub>cuối</sub> = 48</code></b> miếng!</p>
            <p><b>Bước 2 (Chứng minh độ biến thiên cố định <code>ΔM = +1</code>):</b> Ở mỗi lượt hợp lệ, người chơi cầm <code>1</code> miếng tách thành <code>2</code> miếng nhỏ hơn, còn tất cả các miếng khác giữ nguyên ⇒ Tổng số miếng trên bàn luôn tăng thêm đúng <span class="m-inline">2 − 1 = +1</span> miếng sau mỗi nhát bẻ!</p>
            <p><b>Bước 3 (Chốt số nhát bẻ &amp; người thắng):</b> Gọi <code>k</code> là tổng số nhát bẻ của cả ván chơi, ta có <span class="m-inline">1 + k × 1 = 48 ⇔ k = 48 − 1 = <b>47 nhát bẻ</b></span>! <i>(Hệ quả: An bẻ các nhát lẻ 1, 3, ..., 47 nên An thắng tuyệt đối mà không cần tính toán nước đi!).</i></p>
          `
        },
        {
          tab: 'Cách 2: Song ánh Cây Nhị Phân',
          title: 'Góc nhìn Khoa học Máy tính: Cây nhị phân đầy đủ có N = 48 nút lá luôn có N − 1 = 47 nút trong',
          bodyHtml: `
            <p>Biểu diễn lịch sử cả ván bẻ sô-cô-la bằng một <b>Cây nhị phân đầy đủ (Full Binary Tree)</b>: nút gốc là thanh <code>6 × 8</code>; mỗi khi một miếng bị bẻ đôi, nút đó trở thành một <b>nút trong</b> đẻ ra đúng <code>2</code> nhánh con; các ô <code>1 × 1</code> cuối cùng không bẻ tiếp được chính là <code>L = 48</code> <b>nút lá</b>.</p>
            <p><b>Đếm số cạnh của cây theo hai cách:</b> Gọi <code>I</code> là số nút trong (= tổng số nhát bẻ!). Tổng số nút trên cây là <span class="m-inline">V = I + 48</span>.<br/>
            • Đếm từ phía cha xuống con: mỗi nút trong sinh ra đúng <code>2</code> cạnh nối xuống 2 con (riêng nút lá sinh <code>0</code> cạnh) ⇒ Số cạnh <span class="m-inline">E = 2I</span>.<br/>
            • Đếm từ phía con lên cha: mọi nút trên cây ngoại trừ duy nhất nút gốc đều có đúng <code>1</code> cạnh nối lên cha ⇒ Số cạnh <span class="m-inline">E = V − 1 = (I + 48) − 1 = I + 47</span>.<br/>
            Cho hai biểu thức bằng nhau: <span class="m-inline">2I = I + 47 ⇒ I = <b>47 nhát bẻ</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Quy nạp mạnh theo số ô S',
          title: 'Chứng minh quy nạp mạnh: Miếng gồm S ô luôn cần đúng S − 1 nhát bẻ',
          bodyHtml: `
            <p>Ta chứng minh mệnh đề <code>P(S)</code>: <i>"Mọi mảnh gồm <code>S</code> ô vuông đơn vị luôn cần đúng <code>S − 1</code> nhát bẻ để tách hết thành ô <code>1 × 1</code>"</i>.<br/>
            • Cơ sở <code>S = 1</code>: mảnh <code>1 × 1</code> cần <code>1 − 1 = 0</code> nhát bẻ (đúng!).<br/>
            • Bước quy nạp: Xét mảnh có <code>S ≥ 2</code> ô. Nhát bẻ đầu tiên (<code>1</code> nhát) chia mảnh này thành hai mảnh con có <code>A</code> ô và <code>B</code> ô (với <span class="m-inline">1 ≤ A, B &lt; S</span> và <span class="m-inline">A + B = S</span>). Theo giả thiết quy nạp mạnh, hai mảnh con lần lượt tốn <span class="m-inline">A − 1</span> và <span class="m-inline">B − 1</span> nhát bẻ. Cộng lại: tổng số nhát bẻ là <span class="m-inline">1 + (A − 1) + (B − 1) = A + B − 1 = S − 1</span> (luôn độc lập với cách chọn rãnh!). Thay <code>S = 48</code> được <span class="m-inline">48 − 1 = <b>47 nhát bẻ</b></span>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (A Moscow Math Circle — Dorichenko & Kvantik): 7 Chiếc Cốc Úp, Mỗi Lượt Lật Đúng 4 Chiếc!',
        exam: 'A Moscow Math Circle (Dorichenko) & Kvantik Lớp 6',
        twistSummary: 'Ứng dụng kinh điển của Bất biến Chẵn lẻ Nga để chứng minh "Bất khả thi": Lật 4 chiếc cốc mỗi lượt giữ nguyên tính LẺ của số cốc đang Úp!',
        statementHtml: `
          <p><b>[Trích Vòng tròn Toán học Moscow — Sergey Dorichenko]:</b><br/>
          Trên bàn xếp <b>7 chiếc cốc</b> đều đang ở trạng thái <b>Úp</b>. Ở mỗi bước, bạn được phép chọn <b>đúng 4 chiếc cốc bất kỳ</b> và lật ngược đồng thời cả 4 chiếc đó (cốc đang Úp thành Ngửa, cốc đang Ngửa thành Úp).</p>
          <p><b>Câu hỏi:</b> Cần ít nhất bao nhiêu bước để làm cho <b>cả 7 chiếc cốc đều Ngửa</b>? <i>(Quy ước: Nếu chứng minh được không thể thực hiện dù qua bao nhiêu bước, hãy nhập đáp số <b><code>0</code></b>).</i></p>
        `,
        answerPlaceholder: 'Nhập số bước ít nhất (hoặc nhập 0 nếu bất khả thi)...',
        acceptedAnswers: ['0', 'khong the', 'không thể'],
        thinkingHtml: `
          <ol>
            <li><b>Phân tích tác động tổng quát của 1 bước lật 4 cốc:</b> Đừng chỉ thử lật 4 cốc Úp ở bước đầu! Ở một bước bất kỳ, bạn có thể chọn <code>a</code> chiếc đang Úp và <code>4 − a</code> chiếc đang Ngửa (với <code>0 ≤ a ≤ 4</code>).</li>
            <li><b>Tìm bất biến mod 2:</b> Số cốc Úp mới bằng <code>U − a + (4 − a) = U + 4 − 2a</code>. Hiệu số <code>4 − 2a = 2(2 − a)</code> luôn là số CHẴN, nên tính chẵn lẻ của số cốc Úp bị khóa cứng vĩnh viễn!</li>
          </ol>
        `,
        hints: [
          'Hãy thử 2 bước trên nháp: ban đầu có <code>7</code> cốc Úp → lật 4 cốc Úp còn <code>3</code> cốc Úp (và 4 Ngửa) → bước sau nếu lật 3 Úp + 1 Ngửa thì lại ra <code>1</code> cốc Úp! Nhận xét gì về các con số <code>7, 3, 1, 5</code>?',
          'Giả sử trước một lượt đang có <code>U</code> cốc Úp, và bạn chọn lật <code>a</code> cốc đang Úp cùng <code>4 − a</code> cốc đang Ngửa. Khi đó <code>a</code> cốc Úp biến thành Ngửa (<code>−a</code>) và <code>4 − a</code> cốc Ngửa biến thành Úp (<code>+4 − a</code>) ⇒ Số cốc Úp mới là <code>U + 4 − 2a</code>!',
          'Vì <code>4 − 2a</code> luôn là số CHẴN mà ban đầu <code>U₀ = 7</code> là số LẺ, số cốc Úp ở mọi thời điểm luôn là SỐ LẺ! Trong khi "cả 7 cốc đều Ngửa" đòi hỏi <code>U = 0</code> (số CHẴN)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Biểu diễn biến thiên số cốc Úp <code>U</code> qua một lượt bất kỳ):</b> Gọi <code>U</code> là số chiếc cốc đang Úp trước một lượt lật. Giả sử trong <code>4</code> chiếc cốc được chọn để lật ở lượt này có <code>a</code> chiếc đang Úp và <span class="m-inline">4 − a</span> chiếc đang Ngửa (với <span class="m-inline">0 ≤ a ≤ 4</span>). Sau khi lật ngược cả 4 chiếc:</p>
          <ul>
            <li><code>a</code> chiếc cốc đang Úp chuyển thành Ngửa (làm giảm <code>U</code> đi <code>a</code>);</li>
            <li><span class="m-inline">4 − a</span> chiếc cốc đang Ngửa chuyển thành Úp (làm tăng <code>U</code> thêm <span class="m-inline">4 − a</span>).</li>
          </ul>
          <div class="math-block">U<sub>mới</sub> = U − a + (4 − a) = U + 2(2 − a)</div>
          <p><b>Bước 2 (Kết luận bất khả thi bằng Bất biến Chẵn lẻ):</b> Vì <span class="m-inline">2(2 − a)</span> luôn là <b>số chẵn</b> với mọi số nguyên <code>a</code>, nên <span class="m-inline">U<sub>mới</sub></span> và <code>U</code> luôn <b>cùng tính chẵn lẻ</b>! Lúc xuất phát <span class="m-inline">U₀ = 7</span> là <b>số lẻ</b> ⇒ Sau bất kỳ số lượt lật nào, số cốc Úp vẫn luôn là <b>số lẻ</b> (<code>1, 3, 5</code> hoặc <code>7</code>), không bao giờ bằng <code>0</code> (số chẵn)! Vậy <b>không thể thực hiện được</b> ⇒ Đáp số quy ước là <b>0</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bất biến Tích Dấu <span class="m-inline">(−1)⁷ = −1</span> — Viết đúng 3 dòng chuẩn Nga!):</b><br/>
          • Gán cho mỗi chiếc cốc đang <b>Úp</b> con số <code>−1</code> và mỗi chiếc cốc đang <b>Ngửa</b> con số <code>+1</code>. Lúc đầu cả 7 cốc đều Úp nên tích của 7 số trên bàn là <span class="m-inline">P₀ = (−1)⁷ = −1</span>.<br/>
          • Mỗi lượt lật 4 chiếc cốc chính là đổi dấu đúng 4 thừa số trong tích <code>P</code>, tức nhân tích <code>P</code> với <span class="m-inline">(−1)⁴ = +1</span> ⇒ Tích <code>P</code> <b>bất biến tuyệt đối bằng <code>−1</code></b>!<br/>
          • Trong khi đó, trạng thái cả 7 cốc đều Ngửa có tích là <span class="m-inline">(+1)⁷ = +1 ≠ −1</span> (mâu thuẫn!) ⇒ Tuyệt đối bất khả thi, nhập đáp số <b>0</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kết luận vội "vì 7 không chia hết cho 4 nên không làm được"!</div>Lý do <i>"7 không chia hết cho 4"</i> là <b>LẬP LUẬN SAI</b> trong thi tự luận! Phản ví dụ ngay lập tức: nếu mỗi lượt được lật <b><code>3</code> chiếc cốc</b> (<code>7</code> cũng không chia hết cho <code>3</code>!), ta vẫn lật ngửa cả 7 cốc dễ dàng chỉ sau <b>3 bước</b>: <code>UUUUUUU → (lật 3U) NNNUUUU → (lật 1N+2U) NNUNNUU → (lật 3U) NNNNNNN</code> vì lật số lẻ <code>3</code> cốc làm đổi tính chẵn lẻ mỗi bước! Chỉ khi số cốc lật mỗi lượt là <b>số chẵn (4)</b> trên tổng số cốc Úp ban đầu <b>lẻ (7)</b> mới sinh ra rào cản bất biến chẵn lẻ!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>0</b> (Không thể đưa cả 7 cốc về trạng thái Ngửa vì số cốc Úp luôn bất biến là số lẻ!).`
      },
      exam3: {
        title: 'Đề 3 (Moscow Mathematical Festival — Ngày Hội Toán Học Moscow Lớp 6): Con Châu Chấu Nhảy 1, 2, ..., 9 cm',
        exam: 'Moscow Mathematical Festival (ĐH Lomonosov) Lớp 6',
        isRecent2026: true,
        contestRegion: 'ru_eu',
        contestYear: 2025,
        twistSummary: 'Chặn dưới bằng tính lẻ của tổng 1+2+...+9 = 45 kết hợp chỉ ra tường minh dãy dấu (+/−) đạt khoảng cách 1 cm — chuẩn chứng minh Cực trị 2 chiều!',
        statementHtml: `
          <p><b>[Ngày hội Toán học Moscow — Математический праздник, Lớp 6]:</b><br/>
          Một chú châu chấu xuất phát tại điểm <code>0</code> trên trục số nguyên. Ở bước thứ nhất chú nhảy <code>1 cm</code>, bước thứ hai nhảy <code>2 cm</code>, bước thứ ba nhảy <code>3 cm</code>, ..., cứ thế đến bước thứ chín chú nhảy <code>9 cm</code> (ở mỗi bước chú có thể tùy ý nhảy sang phải <code>+k</code> hoặc sang trái <code>−k</code>).</p>
          <p><b>Câu hỏi:</b> Sau khi thực hiện đủ 9 bước nhảy, khoảng cách ngắn nhất có thể từ vị trí cuối cùng của chú châu chấu tới điểm xuất phát <code>0</code> là bao nhiêu <code>cm</code>?</p>
        `,
        answerPlaceholder: 'Nhập khoảng cách nhỏ nhất (theo cm)...',
        acceptedAnswers: ['1', '1 cm', '1cm'],
        thinkingHtml: `
          <ol>
            <li><b>Kiểm tra xem châu chấu có về đúng mốc <code>0</code> được không:</b> Vị trí cuối là <span class="m-inline">X = ±1 ± 2 ± ··· ± 9</span>. Khi đổi một dấu <code>+k</code> thành <code>−k</code>, tổng thay đổi <code>−2k</code> (luôn chẵn!) ⇒ Tính chẵn lẻ của <code>X</code> luôn giống hệt tổng toàn dấu cộng <code>1 + 2 + ··· + 9 = 45</code>!</li>
            <li><b>Khép kín hai chiều (Chặn dưới + Dựng cấu hình):</b> Vì <code>45</code> lẻ nên <code>X ≠ 0 ⇒ |X| ≥ 1</code>; sau đó bắt buộc chỉ ra một cách đặt dấu <code>+/−</code> cho <code>X = 1</code>!</li>
          </ol>
        `,
        hints: [
          'Nếu cả 9 bước châu chấu đều nhảy sang phải thì nó đến vạch <code>1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45</code>. Bây giờ nếu ta đổi hướng bước thứ <code>k</code> từ Phải (<code>+k</code>) sang Trái (<code>−k</code>), tọa độ cuối giảm đi bao nhiêu đơn vị?',
          'Đổi <code>+k</code> sang <code>−k</code> làm tọa độ giảm đúng <code>2k</code> (một số CHẴN!). Xuất phát từ <code>45</code> (số LẺ) mà trừ đi bao nhiêu số chẵn đi nữa thì tọa độ cuối <code>X</code> vẫn luôn là SỐ LẺ ⇒ Không thể bằng <code>0</code>, nên <code>|X| ≥ 1</code>!',
          'Để đạt đúng <code>X = +1</code>, tổng các bước nhảy sang Phải <code>P</code> và tổng các bước sang Trái <code>T</code> cần thỏa <code>P + T = 45</code> và <code>P − T = 1 ⇒ P = 23, T = 22</code>. Hãy chọn vài số trong <code>{1..9}</code> có tổng bằng <code>22</code> (ví dụ <code>9 + 7 + 6 = 22</code>)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh chặn dưới <code>|X| ≥ 1</code> bằng Bất biến Chẵn lẻ):</b> Tọa độ của châu chấu sau 9 bước có dạng <span class="m-inline">X = ε₁·1 + ε₂·2 + ··· + ε₉·9</span> với <span class="m-inline">εₖ ∈ {+1, −1}</span>. So sánh với tổng toàn dấu cộng <span class="m-inline">S = 1 + 2 + ··· + 9 = ${frac('9 × 10','2')} = 45</span>:</p>
          <div class="math-block">S − X = (1 − ε₁)·1 + (1 − ε₂)·2 + ··· + (1 − ε₉)·9</div>
          <p>Vì với mọi <span class="m-inline">εₖ ∈ {+1, −1}</span>, hệ số <span class="m-inline">1 − εₖ</span> chỉ nhận giá trị <code>0</code> hoặc <code>2</code> (đều chẵn!) nên <span class="m-inline">S − X</span> luôn là số chẵn. Mà <code>S = 45</code> lẻ ⇒ <code>X</code> bắt buộc là <b>số nguyên lẻ</b> ⇒ <code>X ≠ 0</code>, suy ra khoảng cách <span class="m-inline">|X| ≥ 1 cm</span>.</p>
          <p><b>Bước 2 (Chỉ ra dãy nhảy tường minh đạt dấu bằng <code>1 cm</code>):</b> Muốn <span class="m-inline">X = 1</span>, tổng các bước sang trái <code>T</code> phải thỏa <span class="m-inline">(45 − T) − T = 1 ⇔ 2T = 44 ⇔ T = 22</span>. Chọn ngay 3 bước sang trái <code>{6, 7, 9}</code> (<span class="m-inline">6 + 7 + 9 = 22</span>) và 6 bước còn lại sang phải:</p>
          <div class="math-block">X = +1 + 2 + 3 + 4 + 5 − 6 − 7 + 8 − 9 = 23 − 22 = +1 &nbsp;⇒&nbsp; |X|<sub>min</sub> = <b>1 cm</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kỹ thuật Ghép Cặp Triệt Tiêu <code>(k + 1) − k = 1</code> của Học sinh Moscow):</b><br/>
          • Ghép 8 bước nhảy cuối từ <code>2</code> đến <code>9</code> thành <b>4 cặp liên tiếp</b>, mỗi cặp gồm 1 bước tiến và 1 bước lùi lệch nhau đúng <code>1 cm</code>:<br/>
          &nbsp;&nbsp;– Cặp 1 &amp; Cặp 2 tự triệt tiêu nhau về <code>0</code>: <span class="m-inline">(+2 − 3) + (−4 + 5) = −1 + 1 = 0</span>!<br/>
          &nbsp;&nbsp;– Cặp 3 &amp; Cặp 4 cũng tự triệt tiêu nhau về <code>0</code>: <span class="m-inline">(+6 − 7) + (−8 + 9) = −1 + 1 = 0</span>!<br/>
          • Cộng thêm bước đầu tiên <code>+1 cm</code> đứng riêng: tổng độ dời đúng bằng <span class="m-inline">1 + 0 + 0 = 1 cm</span>! Kết hợp với tính lẻ của tổng <code>45</code> (không thể về <code>0</code>) chốt ngay đáp số <b>1 cm</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy thiếu chiều trong bài tự luận Cực trị: Chỉ ra dãy ra 1 mà quên chứng minh ≠ 0!</div>Rất nhiều bạn thử vài phép cộng trừ thấy ra <code>1</code> rồi kết luận ngay đáp số là <code>1</code> — bài làm như vậy mất ít nhất <b>50% số điểm</b> vì chưa chứng minh tại sao không có cách đặt dấu tinh vi hơn cho ra <code>0</code>! Ngược lại, với <code>8</code> bước (<code>1+...+8 = 36</code> chẵn) hoặc <code>7</code> bước (<code>1+...+7 = 28</code> chẵn), châu chấu hoàn toàn về được đúng gốc <code>0</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>1 cm</b> (Chặn dưới: tổng <code>45</code> lẻ ⇒ <code>|X| ≥ 1</code>; Dấu bằng: <code>+1+2+3+4+5−6−7+8−9 = 1</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Fomin Ch.1): Quân Mã Xuất Phát Từ Ô Trắng (1, 2) Đi Được Tối Đa Bao Nhiêu Ô Trên Bàn 5×5?',
        exam: 'Fomin Mathematical Circles Ch.1 & Olympic THCS Nga',
        twistSummary: 'Ứng dụng tô màu bàn cờ Đen – Trắng cho nước đi Quân Mã: Xuất phát từ màu ít quân hơn (12 Trắng vs 13 Đen) khóa chặt trần hành trình ở 24 ô thay vì 25 ô!',
        statementHtml: `
          <p>Trên bàn cờ vuông kích thước <b><code>5 × 5</code></b> (gồm <code>25</code> ô vuông, đánh tọa độ hàng và cột từ <code>1</code> đến <code>5</code>), ta đặt một <b>Quân Mã</b> tại ô cạnh bên <b><code>(1, 2)</code></b>. Quân Mã di chuyển theo đúng luật cờ vua (nhảy hình chữ L <code>1 × 2</code> hoặc <code>2 × 1</code>) sao cho <b>không đi vào bất kỳ ô nào quá 1 lần</b>.</p>
          <p><b>Câu hỏi:</b> Hành trình hợp lệ dài nhất của Quân Mã xuất phát từ ô <code>(1, 2)</code> có thể đi qua <b>tối đa bao nhiêu ô vuông</b> (tính cả ô xuất phát <code>(1, 2)</code>)?</p>
        `,
        answerPlaceholder: 'Nhập số ô tối đa Quân Mã đi qua được...',
        acceptedAnswers: ['24', '24 o', '24 ô'],
        thinkingHtml: `
          <ol>
            <li><b>Tô màu bàn cờ theo chẵn lẻ tọa độ <code>(r + c) mod 2</code>:</b> Trên bàn <code>5 × 5</code> (số lẻ!), 4 góc và tâm đều có <code>r + c</code> chẵn (Màu Đen → có <b><code>13</code> ô Đen</b>), còn các ô <code>r + c</code> lẻ như <code>(1, 2)</code> là Màu Trắng (chỉ có <b><code>12</code> ô Trắng</b>)!</li>
            <li><b>Mỗi bước nhảy Mã luôn đổi màu:</b> Vì <code>|Δr| + |Δc| = 1 + 2 = 3</code> (lẻ), chuỗi ô đi qua bắt buộc xen kẽ <code>Trắng → Đen → Trắng → Đen...</code>! Có 12 ô Trắng thì tối đa kẹp được bao nhiêu ô Đen?</li>
          </ol>
        `,
        hints: [
          'Tô bàn cờ <code>5 × 5</code> xen kẽ Đen – Trắng sao cho 4 ô góc <code>(1,1), (1,5), (5,1), (5,5)</code> màu Đen: hãy đếm xem trên bàn có bao nhiêu ô Đen, bao nhiêu ô Trắng, và ô xuất phát <code>(1, 2)</code> mang màu gì!',
          'Bàn <code>5 × 5</code> có <code>13</code> ô Đen nhưng chỉ có <b><code>12</code> ô Trắng</b>, và ô <code>(1, 2)</code> là ô <b>Trắng</b>! Mỗi nước nhảy chữ L thay đổi hàng <code>±1</code>, cột <code>±2</code> (hoặc ngược lại) nên Quân Mã <b>luôn nhảy từ Trắng sang Đen và từ Đen sang Trắng</b>!',
          'Xuất phát từ Trắng: <code>T₁ → Đ₁ → T₂ → Đ₂ → ···</code>. Vì cả bàn chỉ có tối đa <code>12</code> ô Trắng nên chuỗi xen kẽ dài nhất là <code>T₁ → Đ₁ → ··· → T₁₂ → Đ₁₂</code> gồm tối đa <code>12 + 12 = 24</code> ô! Hãy chỉ ra một đường đi thực tế đủ 24 ô để khép kín bài giải!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh chặn trên <code>≤ 24</code> ô bằng Bất biến Đổi màu của Quân Mã):</b> Tô màu bàn cờ <code>5 × 5</code> theo tính chẵn lẻ của tổng tọa độ <code>r + c</code>: các ô có <code>r + c</code> chẵn tô <b>Đen</b> (gồm <code>3×3 + 2×2 = 13</code> ô), các ô có <code>r + c</code> lẻ tô <b>Trắng</b> (gồm <code>25 − 13 = 12</code> ô). Mỗi nước nhảy chữ L của Quân Mã cộng thêm <code>(±1) + (±2) ∈ {−3, −1, +1, +3}</code> (luôn là số lẻ!) vào <code>r + c</code>, nên Quân Mã <b>luôn đổi màu ô sau mỗi nước nhảy</b>.</p>
          <p>Vì ô xuất phát <code>(1, 2)</code> có <code>1 + 2 = 3</code> (lẻ → <b>Màu Trắng</b>), hành trình <code>k</code> ô bắt buộc có dạng xen kẽ: <span class="m-inline">T₁ → Đ₁ → T₂ → Đ₂ → ···</span>. Trong hành trình này, số ô Trắng luôn lớn hơn hoặc bằng số ô Đen (nhiều hơn 1 nếu dừng ở Trắng, bằng nhau nếu dừng ở Đen). Vì cả bàn chỉ có <code>12</code> ô Trắng nên hành trình chứa tối đa <code>12</code> ô Trắng và tối đa <code>12</code> ô Đen ⇒ Tổng số ô đi qua <b>không vượt quá <span class="m-inline">12 + 12 = 24</span> ô</b>!</p>
          <p><b>Bước 2 (Chỉ ra tường minh một hành trình <code>24</code> ô bắt đầu từ <code>(1, 2)</code>):</b> Ta đi lần lượt qua 24 ô phân biệt sau đây (chỉ bỏ trống duy nhất 1 ô Đen ở góc phải-dưới là <code>(5, 5)</code>, mọi bước đều thỏa mãn nước nhảy chữ L <code>{|Δr|, |Δc|} = {1, 2}</code>):<br/>
          <b><code>(1,2) → (2,4) → (4,5) → (5,3) → (4,1) → (2,2) → (1,4) → (3,5) → (5,4) → (3,3) → (2,1) → (4,2) → (3,4) → (1,5) → (2,3) → (1,1) → (3,2) → (1,3) → (2,5) → (4,4) → (5,2) → (3,1) → (4,3) → (5,1)</code></b>.<br/>
          Kết hợp cả hai chiều (chặn trên <code>≤ 24</code> và cấu hình thực tế đạt <code>24</code>) chốt số ô tối đa là <b>24 ô</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đồ thị Hai phía Bipartite Graph &amp; Trích Đường Đi Từ Chu Trình Mở 25 Ô Bàn Cờ <code>5 × 5</code>):</b><br/>
          • <b>Góc nhìn Đồ thị hai phía:</b> Xét đồ thị nước đi của Quân Mã với hai tập đỉnh độc lập <code>V<sub>Trắng</sub></code> (<code>12</code> đỉnh) và <code>V<sub>Đen</sub></code> (<code>13</code> đỉnh); mọi cạnh chỉ nối giữa <code>V<sub>Trắng</sub></code> và <code>V<sub>Đen</sub></code>. Một đường đi đơn bắt đầu tại đỉnh thuộc tập nhỏ hơn (<code>|V<sub>Trắng</sub>| = 12</code>) chỉ có thể xen kẽ tối đa <code>12</code> đỉnh Trắng và <code>12</code> đỉnh Đen ⇒ Độ dài tối đa <code>≤ 24</code> đỉnh.<br/>
          • <b>Mẹo dựng nhanh bằng thuật toán Warnsdorff (ưu tiên nhảy vào ô có ít lối thoát tiếp theo nhất):</b> Từ <code>(1,2)</code> nhảy <code>(2,4) → (4,5) → (5,3) → (4,1) → (2,2) → (1,4) → (3,5) → (5,4) → (3,3) → (2,1) → (4,2) → (3,4) → (1,5) → (2,3) → (1,1) → (3,2) → (1,3) → (2,5) → (4,4) → (5,2) → (3,1) → (4,3) → (5,1)</code> thu được trọn vẹn <b>24 ô</b> không lặp!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai ngộ nhận kinh điển: Tưởng bàn 5×5 đi đủ 25 ô từ mọi vị trí, hoặc tưởng không đi được 24 ô!</div>1) Nếu xuất phát từ <b>ô Đen</b> (như góc <code>(1,1)</code> hoặc tâm <code>(3,3)</code>), chuỗi <code>Đ → T → ··· → T → Đ</code> dùng được đủ <code>13 Đen + 12 Trắng = 25</code> ô! Nhưng chỉ cần dịch điểm xuất phát sang cạnh bên <code>(1,2)</code> (ô Trắng), trần tối đa lập tức tụt xuống <b><code>24</code> ô</b>!<br/>2) Trong tự luận Olympic, chứng minh <code>≤ 24</code> mới được nửa điểm — phải chỉ ra một đường đi thực tế đủ <code>24</code> ô để khẳng định Quân Mã không bị kẹt ở 22 hay 23 ô!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>24 ô</b> (Tối đa <code>12</code> ô Trắng + <code>12</code> ô Đen = <code>24</code> ô, bỏ lại 1 ô Đen duy nhất).`
      }
    },

    // ========================================================================
    // 114 (LỚP 6): TỈ SỐ DIỆN TÍCH "CÁNH BƯỚM" KHÔNG CẦN THALES (AMS 2023–2024)
    // ========================================================================
    {
      id: 114,
      grade: 6,
      code: 'Lớp 6 • Dạng 14',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'vn',
      contestYear: 2024,
      shortTitle: 'Tỉ Số Diện Tích Cánh Bướm (Đề Lớp 6 Ams)',
      title: 'Lớp 6 – Tuyển Sinh Chuyên Hà Nội – Amsterdam: Tỉ Số Diện Tích Cánh Bướm Không Dùng Thales',
      topic: 'Tỉ số diện tích & Cánh bướm (Tuyển sinh Lớp 6 Ams)',
      exam: 'Tuyển sinh Lớp 6 Chuyên Hà Nội – Amsterdam 2023–2024',
      vizId: 'g6_amsarea',
      vizTitle: 'Hai Hình Vuông Cạnh 6 cm & 4 cm (Đề Lớp 6 Ams) — Tỉ Số Chung Đáy BI Tìm Giao Điểm F',
      vizGuideHtml: 'Bấm từng bước để xem 2 tam giác <code>△BDI</code> (12 cm²) và <code>△BCI</code> (18 cm²) kẹp chung đáy <code>BI</code> khóa chặt tỉ số <code>DF : FC = 2 : 3</code> mà không cần định lý lớp trên!',
      statementHtml: `
        <p><b>[Đề chính thức Tuyển sinh vào Lớp 6 Trường THPT Chuyên Hà Nội – Amsterdam 2023 – 2024]:</b><br/>
        Cho hình vuông <code>ABCD</code> có cạnh <b><code>6 cm</code></b> và hình vuông <code>DHGI</code> có cạnh <b><code>4 cm</code></b> đặt kề nhau ở hai phía của đường thẳng <code>DC</code> sao cho điểm <code>H</code> nằm trên cạnh <code>DC</code> (<code>DH = 4 cm, HC = 2 cm</code>) và ba điểm <code>A, D, I</code> thẳng hàng (<code>D</code> nằm giữa <code>A</code> và <code>I</code>). Nối đoạn thẳng <code>BI</code> cắt cạnh <code>CD</code> tại điểm <code>F</code>.</p>
        <p><b>Câu hỏi:</b> Tính diện tích tam giác <b><code>△FHI</code></b> (theo <code>cm²</code>; có thể nhập số thập phân hoặc phân số tối giản).</p>
      `,
      answerPlaceholder: 'Nhập diện tích △FHI (ví dụ 3.2 hoặc 16/5)...',
      acceptedAnswers: ['3.2', '3,2', '16/5', '3.2 cm2', '3.2 cm²'],
      hints: [
        'Tam giác <code>△FHI</code> có đáy <code>FH</code> nằm trên đường thẳng <code>DC</code> và đường cao hạ từ <code>I</code> xuống đường thẳng <code>DC</code> chính là cạnh vuông góc <code>ID = 4 cm</code>! Vậy ta chỉ cần tìm độ dài đoạn <code>DF</code> (rồi lấy <code>FH = DH − DF = 4 − DF</code>)!',
        'Làm sao tìm tỉ số <code>DF / FC</code> bằng kiến thức thuần Tiểu học – Lớp 6 (không cần Thales Lớp 8)? Hãy nối thêm <code>BD</code> và <code>CI</code> để xét hai tam giác <b><code>△BDI</code></b> và <b><code>△BCI</code></b> cùng có chung đáy <code>BI</code>!',
        'Ta tính được ngay <code>S(△BDI) = ½ × DI × AB = ½ × 4 × 6 = 12 cm²</code> và <code>S(△BCI) = ½ × BC × DC = ½ × 6 × 6 = 18 cm²</code>! Vì chung đáy <code>BI</code> nên tỉ số <code>DF / FC = S(△BDI) / S(△BCI) = 12 / 18 = 2 / 3</code> ⇒ Trên đoạn <code>DC = 6 cm</code>, tìm ngay <code>DF</code> và <code>FH</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Nối <code>BD, CI</code> để so sánh diện tích hai tam giác <code>△BDI</code> (<code>12 cm²</code>) và <code>△BCI</code> (<code>18 cm²</code>) có chung cạnh đáy <code>BI</code> ⇒ <code>DF : FC = 2 : 3</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Động cơ nối đường phụ của Toán Tiểu học – Lớp 6 nâng cao:</b> Khi một đoạn thẳng <code>BI</code> cắt đoạn đã biết <code>DC = 6 cm</code> tại điểm <code>F</code> chưa biết vị trí, bí quyết vàng của trường phái Ams là nối 2 đầu mút <code>D, C</code> với 2 đầu mút <code>B, I</code> tạo tứ giác <code>BDIC</code>!</li>
          <li><b>Bổ đề Tỉ số Đáy qua Cạnh chung <code>BI</code>:</b> Vì <code>△BDF</code> và <code>△BCF</code> chung đỉnh <code>B</code> nên <span class="m-inline">S(BDF)/S(BCF) = DF/FC</span>; tương tự <span class="m-inline">S(IDF)/S(ICF) = DF/FC</span>. Cộng tử với tử, mẫu với mẫu thu được <span class="m-inline">DF / FC = S(△BDI) / S(△BCI)</span>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy lấy nhầm đáy DF = 2.4 cm thay vì FH = 4 − 2.4 = 1.6 cm!</div>Sau khi tìm đúng <code>DF = 2.4 cm</code>, nhiều bạn vội nhân ngay <code>½ × 2.4 × 4 = 4.8 cm²</code> — đó là diện tích <code>△FDI</code> chứ không phải <b><code>△FHI</code></b>! Điểm <code>F</code> nằm giữa <code>D</code> và <code>H</code> (<code>2.4 &lt; 4</code>) nên đáy của <code>△FHI</code> phải là <b><code>FH = DH − DF = 4 − 2.4 = 1.6 cm</code></b>!`,
      mindsetHtml: `<p><b>Tinh hoa Toán Hình Lớp 5–6 Việt Nam &amp; Châu Á:</b> Bổ đề <i>"Tỉ số hai đoạn cắt nhau bằng tỉ số diện tích hai tam giác kẹp chung đường chéo"</i> cho phép học sinh Lớp 6 giải quyết gọn gàng hàng loạt bài toán giao điểm mà không cần chờ tới Định lý Thales hay phương trình đường thẳng của cấp trên!</p>`,
      finalAnswerHtml: `Đáp số: <b>3.2 cm²</b> (hay <span class="m-inline">${frac('16','5')} cm²</span>: <span class="m-inline">DF = 2.4 cm ⇒ FH = 4 − 2.4 = 1.6 cm ⇒ S(△FHI) = ½ × 1.6 × 4 = 3.2 cm²</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Tỉ số diện tích chung đáy BI ★',
          title: 'Phương pháp chuẩn Tuyển sinh Lớp 6 Ams — Hoàn toàn không dùng Định lý Thales Lớp 8!',
          bodyHtml: `
            <p><b>Bước 1 (Tính diện tích hai tam giác kẹp chung đoạn <code>BI</code> là <code>△BDI</code> và <code>△BCI</code>):</b><br/>
            • Xét <code>△BDI</code> có cạnh đáy <code>DI = 4 cm</code> (nằm trên đường thẳng <code>AI</code>) và chiều cao hạ từ <code>B</code> xuống đường thẳng <code>AI</code> chính là <code>AB = 6 cm</code> ⇒ <span class="m-inline">S(△BDI) = ${frac('1','2')} × 4 × 6 = 12 cm²</span>.<br/>
            • Xét <code>△BCI</code> có cạnh đáy <code>BC = 6 cm</code> và khoảng cách từ <code>I</code> tới đường thẳng <code>BC</code> (song song với <code>AI</code>) chính là <code>DC = 6 cm</code> ⇒ <span class="m-inline">S(△BCI) = ${frac('1','2')} × 6 × 6 = 18 cm²</span>.</p>
            <p><b>Bước 2 (Chứng minh tỉ số <code>DF / FC = S(△BDI) / S(△BCI)</code>):</b> Hai tam giác <code>△BDF</code> và <code>△BCF</code> có chung chiều cao hạ từ <code>B</code> xuống <code>DC</code> nên <span class="m-inline">${frac('S(△BDF)','S(△BCF)')} = ${frac('DF','FC')}</span>. Tương tự <code>△IDF</code> và <code>△ICF</code> chung chiều cao từ <code>I</code> xuống <code>DC</code> nên <span class="m-inline">${frac('S(△IDF)','S(△ICF)')} = ${frac('DF','FC')}</span>. Cộng tương ứng hai phần trên và dưới đoạn <code>BI</code>:</p>
            <div class="math-block">${frac('DF','FC')} = ${frac('S(△BDF) + S(△IDF)','S(△BCF) + S(△ICF)')} = ${frac('S(△BDI)','S(△BCI)')} = ${frac('12','18')} = ${frac('2','3')}</div>
            <p><b>Bước 3 (Tính <code>FH</code> và <code>S(△FHI)</code>):</b> Vì <span class="m-inline">DF + FC = DC = 6 cm</span> và <span class="m-inline">DF : FC = 2 : 3</span> (tổng <code>5</code> phần) nên <span class="m-inline">DF = ${frac('2','5')} × 6 = 2.4 cm</span>. Do <span class="m-inline">2.4 &lt; 4 = DH</span>, điểm <code>F</code> nằm giữa <code>D</code> và <code>H</code> với <span class="m-inline">FH = 4 − 2.4 = 1.6 cm</span>. Tam giác <code>△FHI</code> có đáy <code>FH = 1.6 cm</code> và đường cao vuông góc <code>ID = 4 cm</code>:</p>
            <div class="math-block">S(△FHI) = ${frac('1','2')} × 1.6 × 4 = <b>3.2 cm²</b> (= ${frac('16','5')} cm²)</div>
          `
        },
        {
          tab: 'Cách 2: Bù trừ diện tích Tam giác lớn ABI',
          title: 'Dùng đẳng thức S(△ABI) = S(ABFD) + S(△DFI) để giải thẳng đoạn DF',
          bodyHtml: `
            <p>Ba điểm <code>A, D, I</code> thẳng hàng tạo thành cạnh đáy <span class="m-inline">AI = AD + DI = 6 + 4 = 10 cm</span>. Xét tam giác vuông lớn <code>△ABI</code> vuông tại <code>A</code> (<span class="m-inline">AI = 10 cm, AB = 6 cm</span>):</p>
            <div class="math-block">S(△ABI) = ${frac('1','2')} × 10 × 6 = 30 cm²</div>
            <p>Mặt khác, đoạn <code>DF = x (cm)</code> vuông góc với <code>AI</code> tại <code>D</code> chia <code>△ABI</code> thành hai phần rời nhau: hình thang vuông <code>ABFD</code> (hai đáy song song <code>AB = 6, DF = x</code>, cao <code>AD = 6</code>) và tam giác vuông <code>△DFI</code> (hai cạnh góc vuông <code>DI = 4, DF = x</code>):</p>
            <div class="math-block">${frac('(6 + x) × 6','2')} + ${frac('4 × x','2')} = 30 &nbsp;⇔&nbsp; 18 + 3x + 2x = 30 &nbsp;⇔&nbsp; 5x = 12 &nbsp;⇒&nbsp; x = DF = 2.4 cm</div>
            <p>Suy ra <span class="m-inline">FH = 4 − 2.4 = 1.6 cm</span> ⇒ <span class="m-inline">S(△FHI) = ${frac('1','2')} × 1.6 × 4 = <b>3.2 cm²</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Độ dốc bậc thang ngang – dọc',
          title: 'Nhìn tia đi thẳng từ I lên B: Lên cao 10 cm thì dịch sang phải 6 cm',
          bodyHtml: `
            <p>Đi dọc theo đoạn thẳng <code>IB</code> từ điểm <code>I</code> lên tới điểm <code>B</code>: tổng độ cao đi lên là <span class="m-inline">ID + CB = 4 + 6 = 10 cm</span>, ứng với tổng độ dịch ngang sang phải là <span class="m-inline">DC = 6 cm</span> (tức cứ lên cao <code>1 cm</code> thì tia <code>IB</code> dịch sang phải cố định <span class="m-inline">${frac('6','10')} = 0.6 cm</span>).</p>
            <p>Từ <code>I</code> đi lên tới đường thẳng <code>DC</code> (tại giao điểm <code>F</code>) vừa đúng độ cao <span class="m-inline">ID = 4 cm</span>, nên độ dịch ngang là <span class="m-inline">DF = 4 × 0.6 = 2.4 cm</span> ⇒ <span class="m-inline">FH = 4 − 2.4 = 1.6 cm</span> ⇒ <span class="m-inline">S(△FHI) = ½ × 1.6 × 4 = <b>3.2 cm²</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Tuyển Sinh Lớp 6 Trần Đại Nghĩa & Toán Tuổi Thơ): Định Lý Cánh Bướm Trong Hình Thang (4 cm² & 9 cm²)',
        exam: 'Tuyển sinh Lớp 6 Trần Đại Nghĩa & Toán Tuổi Thơ',
        twistSummary: 'Chứng minh hai cánh bướm bên của hình thang luôn bằng nhau S(OAD) = S(OBC) và bình phương của mỗi cánh bằng tích hai tam giác đáy 4 × 9 = 36!',
        statementHtml: `
          <p>Cho hình thang <code>ABCD</code> có hai đáy song song <code>AB ∥ CD</code>. Hai đường chéo <code>AC</code> và <code>BD</code> cắt nhau tại điểm <code>O</code> chia hình thang thành 4 tam giác nhỏ. Biết diện tích tam giác trên <span class="m-inline">S(△OAB) = 4 cm²</span> và diện tích tam giác dưới <span class="m-inline">S(△OCD) = 9 cm²</span>.</p>
          <p><b>Câu hỏi:</b> Tính tổng diện tích của cả hình thang <b><code>ABCD</code></b> (theo <code>cm²</code>)!</p>
        `,
        answerPlaceholder: 'Nhập diện tích hình thang ABCD (theo cm²)...',
        acceptedAnswers: ['25', '25 cm2', '25 cm²'],
        thinkingHtml: `
          <ol>
            <li><b>Bổ đề 1 — Hai cánh bướm bằng nhau:</b> Vì <code>AB ∥ CD</code> nên <code>△DAB</code> và <code>△CAB</code> có chung đáy <code>AB</code> và chiều cao bằng chiều cao hình thang ⇒ <span class="m-inline">S(△DAB) = S(△CAB)</span>. Trừ bỏ phần chung <code>△OAB</code> được ngay <span class="m-inline">S(△OAD) = S(△OBC) = x</span>!</li>
            <li><b>Bổ đề 2 — Tích hai tam giác đối đỉnh trong mọi tứ giác:</b> Trên đường chéo <code>BD</code> có <span class="m-inline">S(OAB)/S(OAD) = OB/OD = S(OBC)/S(OCD)</span> ⇒ <span class="m-inline">x² = 4 × 9 = 36</span>!</li>
          </ol>
        `,
        hints: [
          'Gọi diện tích hai tam giác ở hai bên cánh là <code>S(△OAD)</code> và <code>S(△OBC)</code>. Vì <code>DC ∥ AB</code> nên hai tam giác lớn <code>△DAB</code> và <code>△CAB</code> có diện tích bằng nhau. Cùng bớt đi phần <code>△OAB</code> thì hai cánh bên quan hệ thế nào?',
          'Hai cánh bên bằng hệt nhau: đặt <code>S(△OAD) = S(△OBC) = x (cm²)</code>! Bây giờ nhìn dọc đường chéo <code>AC</code>: tỉ số <code>OA / OC</code> vừa bằng <code>S(△OAB) / S(△OBC) = 4 / x</code> (chung đỉnh <code>B</code>), vừa bằng <code>S(△OAD) / S(△OCD) = x / 9</code> (chung đỉnh <code>D</code>)!',
          'Từ <code>4 / x = x / 9 ⇒ x × x = 36 ⇒ x = 6 cm²</code>! Cộng cả 4 mảnh của hình thang lại: <code>4 + 6 + 6 + 9</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh hai "cánh bướm" <code>△OAD</code> và <code>△OBC</code> có diện tích bằng nhau):</b> Vì <code>AB ∥ CD</code>, khoảng cách từ <code>D</code> và từ <code>C</code> xuống đường thẳng <code>AB</code> đều bằng chiều cao hình thang. Do đó hai tam giác <code>△DAB</code> và <code>△CAB</code> có chung đáy <code>AB</code> và bằng chiều cao nên <span class="m-inline">S(△DAB) = S(△CAB)</span>. Trừ cả hai vế cho <span class="m-inline">S(△OAB)</span>:</p>
          <div class="math-block">S(△OAD) = S(△OBC) = x &nbsp; (x &gt; 0)</div>
          <p><b>Bước 2 (Tỉ số diện tích dọc theo đường chéo <code>AC</code>):</b> Hai tam giác <code>△OAB</code> và <code>△OBC</code> chung đường cao từ <code>B</code> xuống <code>AC</code> nên <span class="m-inline">${frac('S(△OAB)','S(△OBC)')} = ${frac('OA','OC')}</span>. Hai tam giác <code>△OAD</code> và <code>△OCD</code> chung đường cao từ <code>D</code> xuống <code>AC</code> nên <span class="m-inline">${frac('S(△OAD)','S(△OCD)')} = ${frac('OA','OC')}</span>. Suy ra:</p>
          <div class="math-block">${frac('4','x')} = ${frac('x','9')} &nbsp;⇔&nbsp; x² = 36 &nbsp;⇒&nbsp; x = 6 cm²</div>
          <p><b>Bước 3:</b> Tổng diện tích hình thang là <span class="m-inline">S(ABCD) = 4 + 6 + 6 + 9 = <b>25 cm²</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức Bình phương Tổng Căn <span class="m-inline">S = (√S₁ + √S₂)²</span> &amp; Kiểm chứng hình thang vuông đặc biệt):</b><br/>
          • Từ Cách 1 ta rút ra hằng đẳng thức tổng quát tuyệt đẹp cho mọi hình thang có hai tam giác đáy <span class="m-inline">S₁, S₂</span>: hai cánh bên đều bằng <span class="m-inline">√(S₁S₂)</span> nên tổng diện tích luôn là <span class="m-inline">S = S₁ + 2√(S₁S₂) + S₂ = (√S₁ + √S₂)² = (√4 + √9)² = (2 + 3)² = <b>25 cm²</b></span>!<br/>
          • <b>Kiểm chứng trực quan trên hình cụ thể:</b> Chọn hình thang có <code>AB = 4 cm, CD = 6 cm</code> (tỉ số đáy <code>2 : 3</code>) và chiều cao <code>h = 5 cm</code>: đường chéo chia chiều cao theo tỉ lệ <code>2 : 3</code> thành <code>h₁ = 2 cm, h₂ = 3 cm</code> → <span class="m-inline">S(OAB) = ½×4×2 = 4</span>, <span class="m-inline">S(OCD) = ½×6×3 = 9</span>, và <span class="m-inline">S(ABCD) = ½(4 + 6)×5 = <b>25 cm²</b></span> (khớp 100%)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy ngộ nhận hai cánh bên bằng trung bình cộng (4 + 9)/2 = 6.5 cm²!</div>Một lỗi rất phổ biến là đoán mò cánh bên bằng trung bình cộng <code>(4 + 9) / 2 = 6.5</code> (cho tổng sai <code>26</code>)! Thực chất diện tích cánh bên luôn là <b>trung bình nhân</b> <span class="m-inline">√(4 × 9) = 6 cm²</span> (nhỏ hơn trung bình cộng khi 2 đáy khác nhau!).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>25 cm²</b> (Hai cánh bên đều bằng <code>√(4×9) = 6 cm²</code> ⇒ <code>4 + 6 + 6 + 9 = 25 cm²</code>).`
      },
      exam3: {
        title: 'Đề 3 (APMOPS Singapore & JJMO Sơ Cấp): Quy Tắc Tích Chéo Diện Tích 4 Mảnh Tứ Giác Bất Kỳ',
        exam: 'APMOPS Singapore & JJMO Sơ cấp',
        isRecent2026: true,
        contestRegion: 'asia',
        contestYear: 2025,
        twistSummary: 'Tổng quát lên tứ giác lồi bất kỳ (không cần hai cạnh song song!): tích diện tích hai tam giác đối đỉnh luôn bằng nhau S₁ × S₃ = S₂ × S₄!',
        statementHtml: `
          <p>Một mảnh vườn hình tứ giác lồi <code>ABCD</code> (không có cặp cạnh nào song song) được chia thành 4 luống hoa hình tam giác bởi hai lối đi thẳng là hai đường chéo <code>AC</code> và <code>BD</code> cắt nhau tại <code>O</code>. Biết diện tích ba luống lần lượt là <span class="m-inline">S(△OAB) = 6 m²</span>, <span class="m-inline">S(△OBC) = 15 m²</span> và <span class="m-inline">S(△OCD) = 20 m²</span>.</p>
          <p><b>Câu hỏi:</b> Tính diện tích luống hoa thứ tư <b><code>S(△OAD)</code></b> (theo <code>m²</code>)!</p>
        `,
        answerPlaceholder: 'Nhập diện tích luống △OAD (theo m²)...',
        acceptedAnswers: ['8', '8 m2', '8 m²'],
        thinkingHtml: `
          <ol>
            <li><b>Không song song thì hai cánh bên không còn bằng nhau:</b> Ta không được giả sử <code>S(OAD) = S(OBC)</code> như hình thang nữa!</li>
            <li><b>Nhưng tỉ số dọc theo một đường chéo vẫn bất biến:</b> Cả cặp trên <code>(OAB, OBC)</code> lẫn cặp dưới <code>(OAD, OCD)</code> đều nằm dọc đường chéo <code>AC</code> nên cùng chia theo đúng tỉ số <code>OA / OC</code>!</li>
          </ol>
        `,
        hints: [
          'Nhìn dọc theo đường chéo <code>AC</code>: hai tam giác <code>△OAB</code> (6 m²) và <code>△OBC</code> (15 m²) có chung đỉnh <code>B</code> nên tỉ số hai đáy <code>OA / OC</code> bằng bao nhiêu?',
          'Ta có <code>OA / OC = 6 / 15 = 2 / 5</code>! Bây giờ nhìn sang phía đỉnh <code>D</code> cũng trên chính đường chéo <code>AC</code> đó: hai tam giác <code>△OAD</code> và <code>△OCD</code> (20 m²) cũng có tỉ số diện tích đúng bằng <code>OA / OC</code>!',
          'Vậy <code>S(△OAD) / 20 = 2 / 5</code> — nhân chéo tìm ngay diện tích luống thứ tư!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập tỉ số đoạn đường chéo <code>OA / OC</code> từ đỉnh <code>B</code>):</b> Hai tam giác <code>△OAB</code> và <code>△OBC</code> có chung đường cao hạ từ đỉnh <code>B</code> xuống đường chéo <code>AC</code>, nên tỉ số diện tích bằng đúng tỉ số hai cạnh đáy:</p>
          <div class="math-block">${frac('OA','OC')} = ${frac('S(△OAB)','S(△OBC)')} = ${frac('6','15')} = ${frac('2','5')}</div>
          <p><b>Bước 2 (Áp dụng cùng tỉ số <code>OA / OC</code> cho hai tam giác chung đỉnh <code>D</code>):</b> Hai tam giác <code>△OAD</code> và <code>△OCD</code> cũng có chung đường cao hạ từ đỉnh <code>D</code> xuống đường chéo <code>AC</code>:</p>
          <div class="math-block">${frac('S(△OAD)','S(△OCD)')} = ${frac('OA','OC')} = ${frac('2','5')} &nbsp;⇒&nbsp; S(△OAD) = ${frac('2','5')} × 20 = <b>8 m²</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng đối xứng dọc theo đường chéo thứ hai <code>BD</code> — Quy tắc Tích Chéo <span class="m-inline">S₁ · S₃ = S₂ · S₄</span>):</b><br/>
          • Đổi vai trò sang đường chéo <code>BD</code>: cặp bên phải <code>(OBC, OCD)</code> chung đỉnh <code>C</code> cho tỉ số <span class="m-inline">${frac('OB','OD')} = ${frac('S(△OBC)','S(△OCD)')} = ${frac('15','20')} = ${frac('3','4')}</span>.<br/>
          • Cặp bên trái <code>(OAB, OAD)</code> chung đỉnh <code>A</code> cũng phải có tỉ số <span class="m-inline">${frac('S(△OAB)','S(△OAD)')} = ${frac('OB','OD')} = ${frac('3','4')}</span> ⇒ <span class="m-inline">S(△OAD) = 6 × ${frac('4','3')} = <b>8 m²</b></span>!<br/>
          <i>(Ghi nhớ quy tắc Tích Chéo cho mọi tứ giác lồi: <span class="m-inline">S(OAB) × S(OCD) = S(OBC) × S(OAD) = 6 × 20 = 15 × 8 = 120</span>!).</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhân chéo nhầm hai tam giác KỀ CẠNH thay vì hai tam giác ĐỐI ĐỈNH!</div>Trong đẳng thức <span class="m-inline">S₁ × S₃ = S₂ × S₄</span>, hai mảnh nhân với nhau bắt buộc phải là <b>hai tam giác đối đỉnh qua tâm <code>O</code></b> (<code>OAB × OCD = OBC × OAD</code>)! Nếu lấy nhầm <code>6 × 15 ÷ 20 = 4.5</code> là ghép sai thứ tự đỉnh tứ giác!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>8 m²</b> (<span class="m-inline">6 × 20 ÷ 15 = 8 m²</span>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Định Lý 1/7 Diện Tích Của Routh–Feynman): Tam Giác Lõi Chia Ba Cạnh 2 : 1',
        exam: 'Tuyển sinh Lớp 6 Ams Nâng Cao, APMOPS & Kangaroo',
        twistSummary: 'Một trong những định lý đẹp nhất hình học sơ cấp (từng được nhà vật lý Nobel Richard Feynman giải bằng tỉ số diện tích): Ba đường chia cạnh theo tỉ số 2:1 bao quanh tam giác lõi đúng bằng 1/7 tam giác lớn!',
        statementHtml: `
          <p>Cho tam giác <code>ABC</code> có diện tích bằng <b><code>70 cm²</code></b>. Trên các cạnh <code>BC, CA, AB</code> theo cùng một chiều quay, lấy lần lượt các điểm <code>D, E, F</code> sao cho <b><code>BD = 2·DC</code></b>, <b><code>CE = 2·EA</code></b> và <b><code>AF = 2·FB</code></b>. Nối ba đoạn thẳng <code>AD, BE, CF</code> đôi một cắt nhau tại <code>P, Q, R</code> tạo thành một tam giác nhỏ <code>△PQR</code> ở chính giữa.</p>
          <p><b>Câu hỏi:</b> Tính diện tích tam giác trung tâm <b><code>△PQR</code></b> (theo <code>cm²</code>)!</p>
        `,
        answerPlaceholder: 'Nhập diện tích tam giác lõi △PQR (theo cm²)...',
        acceptedAnswers: ['10', '10 cm2', '10 cm²'],
        thinkingHtml: `
          <ol>
            <li><b>Phân hoạch không chồng lấn bằng 3 tam giác viền quanh lõi:</b> Đặt <code>Q = AD ∩ BE</code>, <code>R = BE ∩ CF</code>, <code>P = CF ∩ AD</code>. Trên đoạn <code>AD</code>, điểm <code>Q</code> nằm gần <code>A</code> còn <code>P</code> nằm gần <code>D</code>, nên <code>△ABC</code> được lát khít không chồng lấn bởi tam giác lõi <code>△PQR</code> và 3 tam giác viền bằng nhau <code>△ABQ, △BCR, △CAP</code>!</li>
            <li><b>Tuyệt chiêu chia 3 mảnh quanh điểm trong <code>Q</code> (<code>v + 2v + 4v = 7v</code>):</b> Vì <code>Q ∈ AD</code> (<code>BD = 2DC</code>) nên <code>S(△ABQ) = 2·S(△ACQ)</code>; vì <code>Q ∈ BE</code> (<code>CE = 2EA</code>) nên <code>S(△BCQ) = 2·S(△ABQ)</code> ⇒ Tỉ lệ <code>1 : 2 : 4</code> tổng là <code>7</code> phần!</li>
          </ol>
        `,
        hints: [
          'Đặt tên 3 đỉnh của tam giác lõi là <code>Q = AD ∩ BE</code>, <code>R = BE ∩ CF</code> và <code>P = CF ∩ AD</code>. Toàn bộ <code>△ABC</code> được chia khít không đè lên nhau thành tam giác lõi <code>△PQR</code> và 3 tam giác viền có diện tích bằng nhau là <code>△ABQ</code>, <code>△BCR</code>, <code>△CAP</code>!',
          'Để tính <code>S(△ABQ)</code> cực nhanh: nối <code>Q</code> với cả 3 đỉnh <code>A, B, C</code> chia <code>△ABC</code> thành 3 tam giác chung đỉnh <code>Q</code> là <code>△ACQ, △ABQ, △BCQ</code>! Vì <code>Q</code> nằm trên <code>AD</code> mà <code>BD = 2·DC</code>, diện tích <code>△ABQ</code> gấp mấy lần <code>△ACQ</code>?',
          '<code>S(△ABQ) = 2·S(△ACQ)</code>! Hoàn toàn tương tự, vì <code>Q</code> nằm trên <code>BE</code> mà <code>CE = 2·EA</code> nên <code>S(△BCQ) = 2·S(△ABQ)</code>! Đặt <code>S(△ACQ) = v</code> thì <code>v + 2v + 4v = 7v = 70 cm² ⇒ S(△ABQ) = 2v = 20 cm²</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính diện tích 3 tam giác quanh giao điểm <code>Q = AD ∩ BE</code> theo tỉ lệ <code>1 : 2 : 4</code>):</b> Điểm <code>Q</code> nằm bên trong <code>△ABC</code> nên ba tam giác <code>△ACQ, △ABQ, △BCQ</code> ghép khít thành <code>△ABC</code>:<br/>
          • Vì <code>Q</code> nằm trên <code>AD</code> và <code>BD = 2·DC</code>: ta có <span class="m-inline">S(△ABD) = 2·S(△ACD)</span> và <span class="m-inline">S(△QBD) = 2·S(△QCD)</span>; trừ vế theo vế suy ra <span class="m-inline">S(△ABQ) = 2·S(△ACQ)</span>.<br/>
          • Hoàn toàn tương tự, vì <code>Q</code> nằm trên <code>BE</code> và <code>CE = 2·EA</code> nên <span class="m-inline">S(△BCQ) = 2·S(△BAQ)</span>.<br/>
          Đặt <span class="m-inline">S(△ACQ) = v</span> thì <span class="m-inline">S(△ABQ) = 2v</span> và <span class="m-inline">S(△BCQ) = 4v</span>. Cộng lại: <span class="m-inline">v + 2v + 4v = 7v = 70 ⇒ v = 10 cm²</span>, suy ra <span class="m-inline">S(△ABQ) = 2v = 20 cm²</span>!</p>
          <p><b>Bước 2 (Kiểm tra thứ tự điểm trên đoạn <code>AD</code> &amp; trừ 3 mảnh viền đối xứng):</b> Gọi <code>R = BE ∩ CF</code> và <code>P = CF ∩ AD</code>. Theo tính đối xứng vòng quanh: <span class="m-inline">S(△ABQ) = S(△BCR) = S(△CAP) = 20 cm²</span>. Hơn nữa trên đoạn <code>AD</code>, <span class="m-inline">${frac('AQ','QD')} = ${frac('S(△ABQ)','S(△DBQ)')} = ${frac('20','2/3 × 40')} = ${frac('3','4')}</span>, trong khi <span class="m-inline">${frac('AP','PD')} = ${frac('6','1')}</span> (do <code>S(△CAP) = 20, S(△CDP) = 10/3</code>), nên thứ tự thẳng hàng chắc chắn là <code>A – Q – P – D</code> ⇒ Ba tam giác viền <code>△ABQ, △BCR, △CAP</code> đôi một <b>không chồng lấn nhau</b> và bao quanh đúng lõi <code>△PQR</code>:</p>
          <div class="math-block">S(△PQR) = 70 − 3 × 20 = <b>10 cm²</b> (= ${frac('1','7')} S<sub>ABC</sub>!)</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bao Hàm – Loại Trừ Trên 3 Tam Giác Dải Hẹp <code>1/3</code> Diện Tích):</b><br/>
          • Xét ba tam giác dải hẹp dọc theo ba cạnh: <code>△ADC</code> (<code>DC = ⅓BC</code>), <code>△BEA</code> (<code>EA = ⅓CA</code>) và <code>△CFB</code> (<code>FB = ⅓AB</code>). Mỗi dải hẹp có diện tích <span class="m-inline">${frac('1','3')}S</span>, nên tổng diện tích 3 dải hẹp bằng đúng <span class="m-inline">3 × ${frac('1','3')}S = S</span>.<br/>
          • Khi phủ 3 dải hẹp lên <code>△ABC</code>: chúng <b>bỏ trống hoàn toàn</b> tam giác lõi <code>△PQR</code> ở tâm, nhưng từng cặp lại <b>chồng đôi lên nhau</b> tại 3 tam giác góc nhỏ là <code>△AEQ = △ADC ∩ △BEA</code>, <code>△BFR = △BEA ∩ △CFB</code> và <code>△CDP = △CFB ∩ △ADC</code>.<br/>
          • Trong <code>△ACQ</code> (diện tích <span class="m-inline">v = ${frac('1','7')}S</span>), vì <span class="m-inline">AE = ${frac('1','3')}AC</span> nên <span class="m-inline">S(△AEQ) = ${frac('1','3')} × ${frac('1','7')}S = ${frac('1','21')}S</span>! Tổng 3 phần chồng đôi ở 3 góc là <span class="m-inline">3 × ${frac('1','21')}S = ${frac('1','7')}S</span> ⇒ Phần lõi bị bỏ trống phải bằng đúng tổng phần bị đè đôi: <span class="m-inline">S(△PQR) = ${frac('1','7')} × 70 = <b>10 cm²</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trừ 3 dải hẹp (1/3 + 1/3 + 1/3 = 1) rồi tưởng lõi bằng 0, hoặc quên phần chồng đôi 1/21 ở 3 góc!</div>Khi lấy <code>S(△ABC)</code> trừ đi 3 tam giác <code>△ADC, △BEA, △CFB</code> (mỗi cái bằng <code>1/3</code> diện tích lớn), ba tam giác này <b>giao nhau từng đôi một</b> tại 3 tam giác nhỏ ở góc (mỗi góc bằng <code>1/21</code> diện tích lớn), nên theo Nguyên lý Bao hàm – Loại trừ phải <b>cộng trả lại <code>3 × (1/21) = 1/7</code></b>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>10 cm²</b> (Định lý <code>1/7</code> diện tích: <code>70 − 3 × 20 = 10 cm²</code>).`
      }
    },

    // ========================================================================
    // 115 (LỚP 6): SƠ ĐỒ ĐOẠN THẲNG, TỈ SỐ NGHỊCH ĐẢO & ĐÀN BÒ ĂN CỎ NEWTON
    // ========================================================================
    {
      id: 115,
      grade: 6,
      code: 'Lớp 6 • Dạng 15',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'vn',
      contestYear: 2025,
      shortTitle: 'Tỉ Số Vận Tốc & Đàn Bò Ăn Cỏ Newton',
      title: 'Lớp 6 – Sơ Đồ Đoạn Thẳng & Tỉ Lệ Nghịch: Đi Sớm – Đi Muộn & Bài Toán Đàn Bò Ăn Cỏ Newton (Ams & APMOPS)',
      topic: 'Tỉ lệ nghịch vận tốc & Đàn bò ăn cỏ Newton',
      exam: 'Tuyển sinh Lớp 6 Hà Nội – Amsterdam, Trần Đại Nghĩa & APMOPS',
      vizId: 'g6_barmodel',
      vizTitle: 'Sơ Đồ Thanh Đoạn Thẳng Tỉ Lệ Nghịch (40 km/h vs 60 km/h) & Cánh Đồng Cỏ Mọc Đều Newton',
      vizGuideHtml: 'Kéo thanh điều chỉnh vận tốc để quan sát tỉ lệ thời gian <code>t₁ : t₂ = 3 : 2</code> trên sơ đồ thanh Singapore Bar Model khớp khít độ lệch <code>1.0 giờ</code>!',
      statementHtml: `
        <p><b>[Dạng toán Tỉ lệ nghịch kinh điển Tuyển sinh Lớp 6 Hà Nội – Amsterdam &amp; Trần Đại Nghĩa]:</b><br/>
        Một xe buýt đưa học sinh đi dự thi Olympic từ trường <code>A</code> tới địa điểm thi <code>B</code> theo một giờ hẹn cố định. Bác tài xế nhẩm tính: nếu xe chạy đều với vận tốc <b><code>40 km/h</code></b> thì sẽ tới <code>B</code> <b>muộn 30 phút</b> so với giờ hẹn; còn nếu xe chạy đều với vận tốc <b><code>60 km/h</code></b> thì sẽ tới <code>B</code> <b>sớm 30 phút</b> so với giờ hẹn.</p>
        <p><b>Câu hỏi:</b> Tính độ dài quãng đường <b><code>AB</code></b> (theo <code>km</code>)!</p>
      `,
      answerPlaceholder: 'Nhập độ dài quãng đường AB (theo km)...',
      acceptedAnswers: ['120', '120 km', '120km'],
      hints: [
        'Một xe đến <b>sớm 30 phút</b> và một xe đến <b>muộn 30 phút</b> so với cùng một mốc giờ hẹn ⇒ Tổng thời gian đi hết quãng đường <code>AB</code> của hai phương án chênh lệch nhau bao nhiêu giờ?',
        'Chênh lệch nhau đúng <code>30 + 30 = 60 phút = 1 giờ</code>! Trên cùng một quãng đường <code>AB</code>, vận tốc và thời gian là hai đại lượng <b>tỉ lệ nghịch</b>: tỉ số vận tốc là <code>v₁ : v₂ = 40 : 60 = 2 : 3</code> thì tỉ số thời gian <code>t₁ : t₂</code> bằng bao nhiêu?',
        'Tỉ số thời gian đảo ngược lại thành <code>t₁ : t₂ = 3 : 2</code>! Bài toán trở về Hiệu – Tỉ quen thuộc của Lớp 5–6: hiệu <code>3 − 2 = 1</code> phần ứng với <code>1 giờ</code> ⇒ <code>t₁ = 3 giờ</code>, nhân với <code>40 km/h</code> ra ngay quãng đường!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Cùng quãng đường <code>AB</code>, tỉ số vận tốc <code>40 : 60 = 2 : 3</code> ⇒ tỉ số thời gian đảo ngược thành <code>3 : 2</code>, còn hiệu thời gian là <code>30 + 30 = 60 phút = 1 giờ</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Biến "Sớm – Muộn" thành Hiệu thời gian trên trục số:</b> Mốc <code>−30 phút</code> (sớm) và mốc <code>+30 phút</code> (muộn) nằm ở hai phía của giờ hẹn nên khoảng cách thời gian giữa chúng là <b>tổng</b> <span class="m-inline">30 + 30 = 60 phút = 1 giờ</span>!</li>
          <li><b>Sức mạnh của Tỉ lệ nghịch (Singapore Bar Model):</b> Trên cùng quãng đường <span class="m-inline">S = v₁t₁ = v₂t₂</span>, <span class="m-inline">v₁ : v₂ = 2 : 3 ⇔ t₁ : t₂ = 3 : 2</span> — vẽ thanh 3 phần và thanh 2 phần giải nhẩm trong 5 giây không cần giải phương trình mẫu số!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai lỗi mất điểm đáng tiếc nhất: Lấy 30 − 30 = 0 hoặc quên đổi 30 phút sang 0.5 giờ!</div>1) Một bên đến <i>trước</i> giờ hẹn 30 phút, một bên đến <i>sau</i> giờ hẹn 30 phút nên hiệu thời gian phải là <code>0.5 + 0.5 = 1 giờ</code> (nếu cả hai cùng đến sớm 10 phút và 40 phút thì mới trừ <code>40 − 10 = 30 phút</code>!).<br/>2) Vận tốc đang tính theo <code>km/h</code> nên bắt buộc đổi phút sang <b>giờ</b> trước khi nhân!`,
      mindsetHtml: `<p><b>Phương pháp Thanh mô hình (Singapore Bar Model &amp; Sơ đồ đoạn thẳng Việt Nam):</b> Thay vì lập phương trình phân thức dễ quy đồng nhầm, quy các đại lượng tỉ lệ thuận/nghịch về <i>số phần bằng nhau</i> giúp học sinh 11–12 tuổi nhìn xuyên cấu trúc bài toán chỉ bằng một hình vẽ!</p>`,
      finalAnswerHtml: `Đáp số: <b>120 km</b> (Chạy 40 km/h mất 3 giờ, chạy 60 km/h mất 2 giờ; giờ hẹn chuẩn là sau 2.5 giờ — ứng với tốc độ đúng giờ <code>120 / 2.5 = 48 km/h</code>!).`,
      solutions: [
        {
          tab: 'Cách 1: Tỉ lệ nghịch & Sơ đồ Hiệu – Tỉ ★',
          title: 'Vẽ sơ đồ đoạn thẳng 3 phần – 2 phần theo tỉ số nghịch đảo của vận tốc',
          bodyHtml: `
            <p><b>Bước 1 (Tính hiệu thời gian giữa hai phương án):</b> Phương án 1 đến sau giờ hẹn <code>30 phút</code>, Phương án 2 đến trước giờ hẹn <code>30 phút</code>, nên Phương án 1 tốn nhiều thời gian hơn Phương án 2 là: <span class="m-inline">30 + 30 = 60 phút = 1 giờ</span>.</p>
            <p><b>Bước 2 (Chuyển tỉ số vận tốc sang tỉ số thời gian):</b> Trên cùng một quãng đường <code>AB</code>, vận tốc và thời gian là hai đại lượng tỉ lệ nghịch (<span class="m-inline">v₁ × t₁ = v₂ × t₂</span>). Vì tỉ số vận tốc là <span class="m-inline">${frac('v₁','v₂')} = ${frac('40','60')} = ${frac('2','3')}</span> nên tỉ số thời gian là:</p>
            <div class="math-block">${frac('t₁','t₂')} = ${frac('3','2')}</div>
            <p><b>Bước 3 (Giải bài toán Hiệu – Tỉ):</b> Vẽ <code>t₁</code> gồm <code>3</code> phần bằng nhau, <code>t₂</code> gồm <code>2</code> phần bằng nhau. Hiệu số phần là <span class="m-inline">3 − 2 = 1</span> phần, ứng với <code>1 giờ</code> ⇒ <span class="m-inline">t₁ = 3 giờ</span> (và <span class="m-inline">t₂ = 2 giờ</span>). Quãng đường <code>AB</code> dài là: <span class="m-inline">40 × 3 = <b>120 km</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: So sánh trên mỗi 1 km (Rút về đơn vị)',
          title: 'Mỗi 1 km chạy ở 60 km/h tiết kiệm được bao nhiêu giờ so với chạy ở 40 km/h?',
          bodyHtml: `
            <p>Xét riêng trên mỗi <b><code>1 km</code></b> đường đi:<br/>
            • Xe chạy <code>40 km/h</code> tốn <span class="m-inline">${frac('1','40')}</span> giờ;<br/>
            • Xe chạy <code>60 km/h</code> chỉ tốn <span class="m-inline">${frac('1','60')}</span> giờ.<br/>
            Vậy cứ đi mỗi <code>1 km</code>, xe nhanh tiết kiệm được: <span class="m-inline">${frac('1','40')} − ${frac('1','60')} = ${frac('3 − 2','120')} = ${frac('1','120')} giờ</span>.</p>
            <p>Để tổng thời gian tiết kiệm trên cả quãng đường đạt đúng <code>1 giờ</code> (60 phút), số ki-lô-mét của quãng đường <code>AB</code> phải là: <span class="m-inline">1 ÷ ${frac('1','120')} = <b>120 km</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Cắt hình tại đúng mốc "Giờ hẹn"',
          title: 'Hình dung hai xe xuất phát cùng lúc: Đúng tại Giờ hẹn, hai xe đang ở đâu?',
          bodyHtml: `
            <p>Hãy tưởng tượng có hai xe cùng xuất phát từ <code>A</code> một lúc (Xe Chậm <code>40 km/h</code>, Xe Nhanh <code>60 km/h</code>) và bấm dừng đồng hồ tại đúng <b>Giờ hẹn</b>:<br/>
            • Xe Chậm còn phải chạy thêm <code>0.5 giờ</code> nữa mới tới <code>B</code> ⇒ Nó còn cách <code>B</code> ở phía trước <span class="m-inline">40 × 0.5 = 20 km</span>.<br/>
            • Xe Nhanh đã tới <code>B</code> từ <code>0.5 giờ</code> trước rồi; nếu nó cứ chạy thẳng qua <code>B</code> thêm 0.5 giờ thì nó đã vượt quá <code>B</code> một đoạn <span class="m-inline">60 × 0.5 = 30 km</span>!<br/>
            Vậy tính tới đúng Giờ hẹn, Xe Nhanh đã bỏ xa Xe Chậm tổng cộng <span class="m-inline">20 + 30 = 50 km</span>! Mà mỗi giờ Xe Nhanh bỏ xa Xe Chậm <span class="m-inline">60 − 40 = 20 km</span> ⇒ Thời gian từ lúc xuất phát đến Giờ hẹn là <span class="m-inline">50 ÷ 20 = 2.5 giờ</span>. Suy ra quãng đường <span class="m-inline">AB = 40 × (2.5 + 0.5) = <b>120 km</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Bài Toán Kinh Điển Của Isaac Newton — APMOPS & Toán Tuổi Thơ): Đàn Bò Ăn Cỏ Mọc Đều Hàng Ngày',
        exam: 'Isaac Newton (1707), APMOPS Singapore & Toán Tuổi Thơ',
        twistSummary: 'Tuyệt chiêu "Cử một đội bò cố định chuyên ăn phần cỏ mới mọc mỗi ngày" biến bài toán có lượng cỏ thay đổi thành bài toán lượng cỏ tĩnh!',
        statementHtml: `
          <p><b>[Bài toán Đàn bò ăn cỏ nổi tiếng của nhà bác học Isaac Newton — Arithmetica Universalis]:</b><br/>
          Trên một cánh đồng có sẵn một lượng cỏ ban đầu, đồng thời cỏ mới vẫn mọc thêm đều đặn với tốc độ không đổi mỗi ngày (sức ăn của mỗi con bò mỗi ngày là như nhau). Người ta thấy:<br/>
          • Nếu thả <b><code>27</code> con bò</b> thì chúng ăn hết sạch cỏ sau <b><code>6</code> ngày</b>;<br/>
          • Nếu thả <b><code>23</code> con bò</b> thì chúng ăn hết sạch cỏ sau <b><code>9</code> ngày</b>.</p>
          <p><b>Câu hỏi:</b> Nếu thả <b><code>21</code> con bò</b> lên cánh đồng đó thì chúng sẽ ăn hết sạch cỏ sau <b>bao nhiêu ngày</b>?</p>
        `,
        answerPlaceholder: 'Nhập số ngày để 21 con bò ăn hết cỏ...',
        acceptedAnswers: ['12', '12 ngay', '12 ngày'],
        thinkingHtml: `
          <ol>
            <li><b>Đặt đơn vị đo lường tự nhiên "1 suất cỏ = lượng cỏ 1 con bò ăn trong 1 ngày":</b> Không cần đặt 3 ẩn đại số! Trong 6 ngày, 27 con bò ăn tổng cộng <code>27 × 6 = 162</code> suất; trong 9 ngày, 23 con bò ăn <code>23 × 9 = 207</code> suất!</li>
            <li><b>Giải thích vì sao <code>207 &gt; 162</code> rồi tách "Đội bò gác cỏ mới":</b> Chênh lệch <code>207 − 162 = 45</code> suất chính là lượng cỏ mới mọc thêm trong <code>9 − 6 = 3</code> ngày ⇒ Cỏ mọc <code>15</code> suất/ngày! Cử hẳn <code>15</code> con bò chỉ chuyên ăn cỏ mới mọc thì phần cỏ cũ ban đầu còn lại cho <code>21 − 15 = 6</code> con bò!</li>
          </ol>
        `,
        hints: [
          'Quy ước lượng cỏ 1 con bò ăn trong 1 ngày là <b>1 suất cỏ</b>. Hãy tính tổng số suất cỏ được ăn ở kịch bản 1 (<code>27 × 6 = 162</code> suất) và kịch bản 2 (<code>23 × 9 = 207</code> suất). Vì sao kịch bản 2 lại nhiều hơn kịch bản 1 tới <code>207 − 162 = 45</code> suất cỏ?',
          'Vì kịch bản 2 kéo dài lâu hơn <code>9 − 6 = 3</code> ngày nên cánh đồng kịp mọc thêm <code>45</code> suất cỏ mới! Suy ra mỗi ngày cỏ mọc thêm đúng <code>45 ÷ 3 = 15</code> suất, và lượng cỏ có sẵn từ đầu trên đồng là <code>162 − 6 × 15 = 72</code> suất!',
          'Khi thả <code>21</code> con bò: hãy phân công riêng <b><code>15</code> con bò</b> mỗi ngày chỉ ăn sạch <code>15</code> suất cỏ mới mọc trong ngày hôm đó! Khi đó chỉ còn <code>21 − 15 = 6</code> con bò tập trung ăn <code>72</code> suất cỏ gốc ban đầu — mất bao nhiêu ngày?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính tốc độ cỏ mọc mỗi ngày và lượng cỏ sẵn có ban đầu):</b> Gọi lượng cỏ 1 con bò ăn trong 1 ngày là <code>1 suất cỏ</code>.<br/>
          • <code>27</code> con bò ăn trong <code>6</code> ngày tiêu thụ: <span class="m-inline">27 × 6 = 162</span> suất (gồm cỏ gốc + cỏ mọc trong 6 ngày).<br/>
          • <code>23</code> con bò ăn trong <code>9</code> ngày tiêu thụ: <span class="m-inline">23 × 9 = 207</span> suất (gồm cỏ gốc + cỏ mọc trong 9 ngày).<br/>
          Hiệu số <span class="m-inline">207 − 162 = 45</span> suất chính là lượng cỏ mới mọc thêm trong <span class="m-inline">9 − 6 = 3</span> ngày ⇒ Mỗi ngày cánh đồng mọc thêm <span class="m-inline">45 ÷ 3 = <b>15 suất/ngày</b></span>, và lượng cỏ sẵn có ban đầu là <span class="m-inline">162 − 6 × 15 = <b>72 suất</b></span>.</p>
          <p><b>Bước 2 (Phân công "Đội bò gác cỏ mới"):</b> Trong đàn <code>21</code> con bò, cử riêng <code>15</code> con bò mỗi ngày ăn vừa hết <code>15</code> suất cỏ mới mọc thêm của ngày hôm đó. Còn lại <span class="m-inline">21 − 15 = 6</span> con bò cùng nhau ăn <code>72</code> suất cỏ gốc ban đầu, nên thời gian ăn hết sạch đồng cỏ là: <span class="m-inline">72 ÷ 6 = <b>12 ngày</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Lập phương trình cân bằng năng suất &amp; Phân tích ngưỡng bền vững Sinh thái!):</b><br/>
          • Gọi <code>G₀</code> là cỏ ban đầu, <code>g</code> là cỏ mọc/ngày, <code>b</code> là sức ăn 1 bò/ngày, <code>t</code> là số ngày cần tìm. Hệ phương trình:<br/>
          <span class="m-inline">G₀ + 6g = 162b</span> &nbsp;<code>(1)</code>; &nbsp; <span class="m-inline">G₀ + 9g = 207b</span> &nbsp;<code>(2)</code>; &nbsp; <span class="m-inline">G₀ + t·g = 21t·b</span> &nbsp;<code>(3)</code>.<br/>
          Lấy <code>(2) − (1)</code> được <span class="m-inline">3g = 45b ⇒ g = 15b</span>, thế vào <code>(1)</code> được <span class="m-inline">G₀ = 72b</span>. Thay vào <code>(3)</code>: <span class="m-inline">72b + 15t·b = 21t·b ⇔ 6t = 72 ⇔ t = <b>12 ngày</b></span>!<br/>
          • <i>Ý nghĩa thực tiễn sâu sắc:</i> Nếu chỉ thả <code>≤ 15</code> con bò (bằng hoặc ít hơn tốc độ cỏ mọc <code>15</code> suất/ngày), đàn bò sẽ <b>ăn mãi mãi không bao giờ cạn đồng cỏ</b> (chăn thả bền vững)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy dùng Tam suất Tỉ lệ nghịch đơn thuần 27 × 6 ÷ 21 (quên cỏ vẫn mọc thêm)!</div>Nếu tưởng lượng cỏ cố định không mọc thêm thì <code>27 × 6 = 162 ≠ 207 = 23 × 9</code> đã mâu thuẫn ngay từ đề bài! Nhớ rằng khi giảm số bò từ 23 xuống 21, thời gian kéo dài hơn nên cỏ càng có thêm ngày để mọc!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>12 ngày</b> (Cỏ gốc <code>72</code> suất, mọc <code>15</code> suất/ngày ⇒ <code>72 ÷ (21 − 15) = 12</code> ngày).`
      },
      exam3: {
        title: 'Đề 3 (Đề Thi Vào Lớp 6 Hà Nội – Amsterdam & SASMO): Hai Xe Đi Ngược Chiều Gặp Nhau Hai Lần (Công Thức 1AB – 3AB)',
        exam: 'Tuyển sinh Lớp 6 Hà Nội – Amsterdam & SASMO',
        isRecent2026: true,
        contestRegion: 'vn',
        contestYear: 2024,
        twistSummary: 'Không biết vận tốc của cả hai xe vẫn tính ra chính xác quãng đường AB nhờ nhận xét: Lần gặp 1 tổng quãng đường hai xe là 1·AB, còn Lần gặp 2 tổng quãng đường là 3·AB!',
        statementHtml: `
          <p>Hai vận động viên xe đạp xuất phát cùng một lúc: An đi từ <code>A</code> hướng về <code>B</code>, Bình đi từ <code>B</code> hướng về <code>A</code> với vận tốc riêng không đổi. Hai người <b>gặp nhau lần thứ nhất</b> tại một địa điểm cách <code>A</code> là <b><code>40 km</code></b>. Sau khi mỗi người chạm tới đầu bên kia (<code>B</code> hoặc <code>A</code>), họ lập tức quay đầu đạp ngược trở lại mà không nghỉ, và <b>gặp nhau lần thứ hai</b> tại một địa điểm cách <code>B</code> là <b><code>18 km</code></b>.</p>
          <p><b>Câu hỏi:</b> Tính độ dài quãng đường <b><code>AB</code></b> (theo <code>km</code>)!</p>
        `,
        answerPlaceholder: 'Nhập độ dài quãng đường AB (theo km)...',
        acceptedAnswers: ['102', '102 km', '102km'],
        thinkingHtml: `
          <ol>
            <li><b>Đếm tổng số lần quãng đường <code>AB</code> mà CẢ HAI gộp lại đã đi:</b><br/>
            • Tính tới <b>Lần gặp 1</b>: hai người đi từ hai đầu chụm lại nên tổng quãng đường của hai người cộng lại bằng đúng <b><code>1 × AB</code></b>!<br/>
            • Tính từ đầu tới <b>Lần gặp 2</b>: mỗi người đều đã đi hết 1 lượt <code>AB</code> để chạm đích (tổng là <code>2 × AB</code>), rồi quay đầu đi ngược chiều chụm lại thêm <code>1 × AB</code> nữa ⇒ Tổng quãng đường cả hai đã đi bằng đúng <b><code>3 × AB</code></b>!</li>
            <li><b>Suy ra tỉ lệ thời gian gấp 3 lần cho riêng một mình An:</b> Tổng quãng đường chung gấp <code>3</code> lần (với tổng vận tốc không đổi) nghĩa là tổng thời gian gấp <code>3</code> lần ⇒ Riêng một mình An cũng đã đi được quãng đường gấp <code>3</code> lần lần đầu (<code>3 × 40 = 120 km</code>)!</li>
          </ol>
        `,
        hints: [
          'Đừng lập hệ phương trình hai vận tốc vội! Hãy cộng chung quãng đường của cả An và Bình: từ lúc xuất phát tới Lần gặp 1, cả hai cộng lại đã đi được đúng <code>1</code> lần đoạn <code>AB</code>. Vậy tính từ lúc xuất phát cho tới Lần gặp 2 (sau khi cả hai đã chạm đích rồi quay đầu gặp lại), tổng quãng đường cả hai đi được gấp mấy lần đoạn <code>AB</code>?',
          'Khi chạm hai đầu <code>B</code> và <code>A</code>, tổng quãng đường hai người đã đi là <code>2 × AB</code>; từ hai đầu quay lại gặp nhau lần 2 họ đi chung thêm <code>1 × AB</code> nữa ⇒ Tổng cộng cả hai đã đi đúng <b><code>3 × AB</code></b> (gấp 3 lần thời gian tới Lần gặp 1)!',
          'Ở Lần gặp 1 (ứng với tổng <code>1 × AB</code>), riêng An đi được <code>40 km</code>. Vậy tới Lần gặp 2 (ứng với tổng <code>3 × AB</code>), riêng An đã đi được <code>3 × 40 = 120 km</code>! Nhìn hành trình của An (đi hết <code>AB</code> tới <code>B</code> rồi quay lại cách <code>B</code> là <code>18 km</code>): <code>AB + 18 = 120</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (So sánh tổng quãng đường chung ở hai lần gặp):</b><br/>
          • Từ lúc xuất phát tới <b>Lần gặp thứ nhất</b>: An và Bình xuất phát từ hai đầu <code>A, B</code> tiến lại gặp nhau nên tổng quãng đường cả hai đi được bằng đúng <b><code>1</code> lần <code>AB</code></b>.<br/>
          • Từ lúc xuất phát tới <b>Lần gặp thứ hai</b>: An đã chạm <code>B</code> rồi quay lại, Bình đã chạm <code>A</code> rồi quay lại — vẽ hai vệt đường thấy tổng quãng đường cả hai đi được phủ kín đúng <b><code>3</code> lần <code>AB</code></b>!</p>
          <p><b>Bước 2 (Tính tổng quãng đường riêng của An tới Lần gặp thứ hai):</b> Vì vận tốc mỗi người không đổi, tổng quãng đường chung gấp <code>3</code> lần kéo theo thời gian từ lúc xuất phát tới Lần gặp 2 gấp <code>3</code> lần thời gian tới Lần gặp 1. Trong lần đầu An đi được <code>40 km</code>, nên tính tới Lần gặp 2 tổng quãng đường An đã đi là: <span class="m-inline">3 × 40 = 120 km</span>.</p>
          <p><b>Bước 3 (Đối chiếu vị trí cách <code>B</code> 18 km):</b> Hành trình <code>120 km</code> của An gồm đi trọn từ <code>A</code> đến <code>B</code> rồi quay ngược từ <code>B</code> lại một đoạn <code>18 km</code> (vì <code>120 &lt; 2·AB</code> nên An chưa về lại tới A):</p>
          <div class="math-block">AB + 18 = 120 &nbsp;⇒&nbsp; AB = 120 − 18 = <b>102 km</b></div>
          <p><i>(Kiểm tra điều kiện hợp lệ: với <code>AB = 102 km</code>, ở lần 1 Bình đi <code>102 − 40 = 62 km</code>; tới lần 2 Bình đi <code>3 × 62 = 186 = 102 + 84 km</code>, tức qua <code>A</code> rồi quay lại cách <code>A</code> là <code>84 km</code> — đúng cách <code>B</code> là <code>102 − 84 = 18 km</code> ✓!).</i></p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Thiết lập phương trình Tỉ số Vận tốc <span class="m-inline">v<sub>An</sub> / v<sub>Bình</sub></span> kiểm chứng độc lập):</b><br/>
          Gọi <code>S = AB (km, S &gt; 40)</code>. Vì trong cùng một khoảng thời gian, tỉ số quãng đường bằng đúng tỉ số vận tốc:<br/>
          • Tới Lần gặp 1: An đi <code>40</code>, Bình đi <span class="m-inline">S − 40</span> ⇒ <span class="m-inline">${frac('v<sub>An</sub>','v<sub>Bình</sub>')} = ${frac('40','S − 40')}</span>.<br/>
          • Tới Lần gặp 2: An đi <span class="m-inline">S + 18</span>, Bình đi từ <code>B → A</code> (<code>S</code>) rồi quay lại tới điểm cách <code>B</code> là 18 (tức cách <code>A</code> là <span class="m-inline">S − 18</span>), tổng cộng Bình đi <span class="m-inline">2S − 18</span> ⇒ <span class="m-inline">${frac('v<sub>An</sub>','v<sub>Bình</sub>')} = ${frac('S + 18','2S − 18')}</span>.<br/>
          Cho hai tỉ số bằng nhau: <span class="m-inline">40(2S − 18) = (S − 40)(S + 18) ⇔ 80S − 720 = S² − 22S − 720 ⇔ S² − 102S = 0</span>. Vì <code>S &gt; 0</code> nên <span class="m-inline">S = <b>102 km</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm nhầm Lần gặp 2 chỉ có tổng quãng đường là 2×AB thay vì 3×AB!</div>Nhiều học sinh thấy chữ <i>"gặp lần thứ 2"</i> liền nhân <code>2 × 40 = 80</code>! Hãy nhớ: khi hai người đi được tổng <code>2 × AB</code> chính là khoảnh khắc họ đang đứng ở <b>hai đầu mút đối diện <code>B</code> và <code>A</code></b> (cách xa nhau nhất!), phải đi tiếp thêm <code>1 × AB</code> nữa mới chạm mặt nhau lần thứ 2 (tổng các lần gặp ngược chiều luôn theo dãy số lẻ <code>1·AB, 3·AB, 5·AB, ...</code>)!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>102 km</b> (Công thức vàng <code>3 × d₁ − d₂ = 3 × 40 − 18 = 102 km</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — APMOPS & Toán Học Tuổi Trẻ): Ba Vòi Nước Mở Từng Cặp Đôi Một (12h – 15h – 20h)',
        exam: 'APMOPS Singapore & Toán Học Tuổi Trẻ THCS',
        twistSummary: 'Kỹ thuật Cộng Đối Xứng Vòng Quanh 2(v₁ + v₂ + v₃) giải nhanh trong 10 giây mà không cần tìm riêng từng vòi, kèm bước kiểm tra nghiệm dương bắt buộc!',
        statementHtml: `
          <p>Một bể chứa nước có lắp 3 vòi chảy vào: nếu chỉ mở đồng thời <b>Vòi 1 và Vòi 2</b> thì đầy bể sau <b><code>12</code> giờ</b>; nếu chỉ mở đồng thời <b>Vòi 2 và Vòi 3</b> thì đầy bể sau <b><code>15</code> giờ</b>; nếu chỉ mở đồng thời <b>Vòi 1 và Vòi 3</b> thì đầy bể sau <b><code>20</code> giờ</b>.</p>
          <p><b>Câu hỏi:</b> Nếu mở đồng thời <b>cả 3 vòi cùng một lúc</b> từ khi bể cạn thì sau <b>bao nhiêu giờ</b> bể sẽ đầy nước?</p>
        `,
        answerPlaceholder: 'Nhập số giờ để cả 3 vòi chảy đầy bể...',
        acceptedAnswers: ['10', '10 gio', '10 giờ', '10h'],
        thinkingHtml: `
          <ol>
            <li><b>Quy về năng suất phần bể chảy được trong 1 giờ:</b> Coi dung tích bể là <code>1</code> đơn vị (hoặc đặt dung tích ảo bằng <code>BCNN(12, 15, 20) = 60</code> lít để hoàn toàn không có phân số!).</li>
            <li><b>Cộng đối xứng cả 3 giả thiết:</b> Trong tổng <code>(V₁ + V₂) + (V₂ + V₃) + (V₁ + V₃)</code>, mỗi vòi xuất hiện đúng <b><code>2</code> lần</b>! Đồng thời kiểm tra từng vòi riêng biệt đều có lưu lượng <code>&gt; 0</code> để đảm bảo bài toán thực tế có nghiệm hợp lệ.</li>
          </ol>
        `,
        hints: [
          'Coi toàn bộ bể là <code>1</code> đơn vị: trong 1 giờ, cặp (Vòi 1 + Vòi 2) chảy được <code>1/12</code> bể, cặp (Vòi 2 + Vòi 3) chảy được <code>1/15</code> bể, cặp (Vòi 1 + Vòi 3) chảy được <code>1/20</code> bể.',
          'Hãy cộng thẳng cả 3 phân số năng suất đó lại: <code>1/12 + 1/15 + 1/20</code> (quy đồng mẫu chung <code>60</code>)! Tổng này biểu diễn lưu lượng trong 1 giờ của mấy lần cả 3 vòi?',
          'Mỗi vòi được cộng lặp đúng 2 lần nên <code>2 × (V₁ + V₂ + V₃) = (5 + 4 + 3)/60 = 12/60 = 1/5</code> bể/giờ! Chia 2 để ra năng suất của 1 bộ 3 vòi rồi nghịch đảo tìm số giờ!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Biểu diễn năng suất theo đơn vị phần bể/giờ):</b> Gọi <span class="m-inline">x, y, z</span> (phần bể/giờ) lần lượt là lượng nước Vòi 1, Vòi 2, Vòi 3 chảy riêng trong <code>1</code> giờ. Theo đề bài:</p>
          <div class="math-block">x + y = ${frac('1','12')}, &nbsp;&nbsp; y + z = ${frac('1','15')}, &nbsp;&nbsp; z + x = ${frac('1','20')}</div>
          <p><b>Bước 2 (Cộng đối xứng 3 vế và chia đôi):</b> Cộng cả ba đẳng thức lại, mỗi vòi xuất hiện đúng 2 lần:</p>
          <div class="math-block">2(x + y + z) = ${frac('1','12')} + ${frac('1','15')} + ${frac('1','20')} = ${frac('5 + 4 + 3','60')} = ${frac('12','60')} = ${frac('1','5')} &nbsp;⇒&nbsp; x + y + z = ${frac('1','10')} \text{ (bể/giờ)}</div>
          <p><b>Bước 3 (Kiểm tra tính khả thi thực tế <code>x, y, z &gt; 0</code> &amp; kết luận):</b> Trừ từng cặp ta có <span class="m-inline">z = ${frac('1','10')} − ${frac('1','12')} = ${frac('1','60')} &gt; 0</span>, <span class="m-inline">x = ${frac('1','10')} − ${frac('1','15')} = ${frac('1','30')} &gt; 0</span>, <span class="m-inline">y = ${frac('1','10')} − ${frac('1','20')} = ${frac('1','20')} &gt; 0</span> (cả 3 vòi đều là vòi chảy vào hợp lệ ✓). Vậy mở cả 3 vòi cùng lúc sẽ đầy bể sau <span class="m-inline">1 ÷ ${frac('1','10')} = <b>10 giờ</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kỹ thuật Đặt Dung Tích Ảo <code>BCNN(12, 15, 20) = 60</code> Lít — Không Cần Cộng Phân Số!):</b><br/>
          • Vì thời gian làm đầy phụ thuộc tỉ lệ thuận với dung tích bể, ta chọn dung tích bể là <span class="m-inline">V = BCNN(12, 15, 20) = 60</span> lít.<br/>
          • Khi đó lưu lượng mỗi giờ là số nguyên tuyệt đẹp: <code>(Vòi 1 + Vòi 2) = 60 ÷ 12 = 5</code> lít/h; <code>(Vòi 2 + Vòi 3) = 60 ÷ 15 = 4</code> lít/h; <code>(Vòi 1 + Vòi 3) = 60 ÷ 20 = 3</code> lít/h.<br/>
          • Cộng lại chia đôi: cả 3 vòi mỗi giờ chảy được <span class="m-inline">(5 + 4 + 3) ÷ 2 = 6</span> lít/h (riêng từng vòi là <code>2, 3, 1</code> lít/h) ⇒ Thời gian chảy đầy bể <code>60</code> lít là <span class="m-inline">60 ÷ 6 = <b>10 giờ</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy lớn: Quên chia 2 sau khi cộng 3 cặp, hoặc đề cho bộ số vi phạm bất đẳng thức lưu lượng!</div>1) Tổng <code>1/12 + 1/15 + 1/20 = 1/5</code> là sức chảy của <b>6 vòi (mỗi vòi nhân đôi)</b>! Nếu quên chia 2 sẽ trả lời nhầm là <code>5 giờ</code>!<br/>2) Bắt buộc kiểm tra <code>x, y, z &gt; 0</code> (ví dụ nếu đề ra <code>10h, 30h, 40h</code> thì <code>(1/10+1/30+1/40)/2 = 19/240 &lt; 1/10</code> khiến vòi thứ ba có lưu lượng âm — tức là ống thoát nước chứ không phải vòi cấp!).`,
        finalAnswerHtml: `Đáp số Đề 4: <b>10 giờ</b> (Lưu lượng 3 vòi = <code>½ × (1/12 + 1/15 + 1/20) = 1/10</code> bể/giờ).`
      }
    },

    // ========================================================================
    // 116 (LỚP 6): ĐẠI SỐ BOOLE, CỔNG LOGIC & PHÉP TOÁN BIT (ACSL JUNIOR)
    // ========================================================================
    {
      id: 116,
      grade: 6,
      code: 'Lớp 6 • Dạng 16',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'cs_intl',
      contestYear: 2025,
      shortTitle: 'Cổng Logic Boole & Bitwise (ACSL Mỹ)',
      title: 'Lớp 6 – Khoa Học Máy Tính Trên Giấy (ACSL Junior): Đại Số Boole, Cổng Logic AND/OR/XOR & Phép Toán Bit',
      topic: 'Đại số Boole, Cổng Logic & Bitwise (ACSL)',
      exam: 'ACSL Junior Division (Mỹ) & Bebras Quốc Tế',
      vizId: 'g6_booleangate',
      vizTitle: 'Bảng Mạch Điện Tử Số Tương Tác: Công Tắc (A, B, C) → Cổng XOR, NOT, OR, AND → Đèn LED',
      vizGuideHtml: 'Nhấp trực tiếp vào 3 công tắc đầu vào <code>A, B, C</code> (<code>0</code> hoặc <code>1</code>) trên sơ đồ mạch để xem dòng điện xanh phát sáng chạy qua từng cổng logic tới đèn LED <code>Y</code>!',
      statementHtml: `
        <p><b>[Chuẩn đề thi Khoa học Máy tính Thanh thiếu niên Mỹ — ACSL Junior Division]:</b><br/>
        Một mạch điện tử số có 3 công tắc nhị phân đầu vào <code>(A, B, C)</code> (mỗi công tắc chỉ nhận trạng thái <code>0</code> = Tắt hoặc <code>1</code> = Bật, tạo thành <span class="m-inline">2³ = 8</span> bộ trạng thái khác nhau). Đèn LED ở đầu ra <code>Y</code> được nối theo biểu thức cổng logic:</p>
        <div class="math-block">Y = (A &nbsp;XOR&nbsp; B) &nbsp;AND&nbsp; (B &nbsp;OR&nbsp; (NOT C))</div>
        <p><i>(Nhắc lại luật cổng logic: <code>XOR</code> bằng <code>1</code> khi hai đầu vào <b>khác nhau</b>; <code>AND</code> bằng <code>1</code> khi cả hai cùng bằng <code>1</code>; <code>OR</code> bằng <code>1</code> khi có ít nhất một đầu bằng <code>1</code>; <code>NOT</code> đảo <code>0 ↔ 1</code>).</i></p>
        <p><b>Câu hỏi:</b> Trong tất cả <code>8</code> bộ giá trị của <code>(A, B, C)</code>, có <b>bao nhiêu bộ</b> làm đèn LED bật sáng (<code>Y = 1</code>)?</p>
      `,
      answerPlaceholder: 'Nhập số bộ (A, B, C) làm Y = 1...',
      acceptedAnswers: ['3', '3 bo', '3 bộ'],
      hints: [
        'Nhìn vào cổng tổng cuối cùng là cổng <b><code>AND</code></b>: muốn đầu ra <code>Y = 1</code> thì CẢ nhánh trái <code>(A XOR B)</code> LẪN nhánh phải <code>(B OR (NOT C))</code> đều bắt buộc phải bằng <code>1</code>!',
        'Xét điều kiện nhánh trái <code>A XOR B = 1</code> trước: hai công tắc <code>A</code> và <code>B</code> phải ngược trạng thái nhau, nên chỉ có 2 trường hợp của <code>(A, B)</code> là <code>(0, 1)</code> hoặc <code>(1, 0)</code>!',
        'Thay từng cặp vào nhánh phải <code>B OR (NOT C) = 1</code>: khi <code>(A, B) = (0, 1)</code> thì <code>B = 1</code> đã làm cổng OR luôn bằng <code>1</code> với cả <code>C = 0</code> lẫn <code>C = 1</code> (được mấy bộ?); còn khi <code>(A, B) = (1, 0)</code> thì <code>0 OR (NOT C) = 1</code> đòi hỏi <code>C</code> bằng mấy?'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Cổng <code>AND</code> cuối cùng ép <code>A XOR B = 1</code> (tức <code>(A,B) = (0,1)</code> hoặc <code>(1,0)</code>) đồng thời <code>B OR (NOT C) = 1</code> — xét riêng 2 nhánh đó!',
      thinkingHtml: `
        <ol>
          <li><b>Chiến thuật Phân nhánh ngược từ Cổng gốc (Backtracking from Output):</b> Trong đề thi ACSL 3–5 biến, lập bảng chân trị 16–32 dòng rất dễ nhầm; thay vào đó thấy cổng cuối là <code>AND</code> thì khóa ngay từng nhân tử phải bằng <code>1</code>!</li>
          <li><b>Tận dụng tính "Nuốt" (Domination Law) của cổng OR:</b> Hễ một chân của cổng <code>OR</code> đã bằng <code>1</code> (<code>1 OR X = 1</code>), đầu ra chắc chắn bằng <code>1</code> bất chấp biến <code>C</code> còn lại bằng <code>0</code> hay <code>1</code> (nhân đôi số nghiệm ngay lập tức!).</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai lỗi kinh điển khi mới học cổng Logic: Nhầm XOR với OR, hoặc đếm thiếu biến tự do C!</div>1) Với <code>A = 1, B = 1</code> thì <code>A OR B = 1</code> nhưng <b><code>A XOR B = 0</code></b> (cổng XOR là "hoặc loại trừ" — hai đầu giống nhau thì tắt!).<br/>2) Ở nhánh <code>A = 0, B = 1</code>, thấy biểu thức đúng mà không phụ thuộc vào <code>C</code> thì phải đếm đủ <b><code>2</code> bộ</b> (ứng với <code>C = 0</code> và <code>C = 1</code>), tuyệt đối không đếm thành 1 bộ!`,
      mindsetHtml: `<p><b>Nền móng của Kiến trúc Máy tính &amp; Vi mạch (ACSL Junior):</b> Toàn bộ bộ vi xử lý (CPU) hàng tỷ bóng bán dẫn trong máy tính chỉ được ghép từ đúng các cổng sơ cấp <code>AND, OR, NOT, XOR</code> này (ví dụ bộ cộng nhị phân 1-bit Half-Adder dùng chính <code>Sum = A XOR B</code> và <code>Carry = A AND B</code>!).</p>`,
      finalAnswerHtml: `Đáp số: <b>3 bộ</b> — gồm <code>(0, 1, 0)</code>, <code>(0, 1, 1)</code> và <code>(1, 0, 0)</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Phân nhánh từ Cổng AND cuối ★',
          title: 'Khóa A XOR B = 1 thành 2 nhánh rời nhau — Giải trong 15 giây không cần lập bảng 8 dòng',
          bodyHtml: `
            <p><b>Bước 1 (Điều kiện cần và đủ ở cổng <code>AND</code> cuối):</b> Để <span class="m-inline">Y = 1</span>, ta phải có đồng thời <span class="m-inline">(A \text{ XOR } B) = 1</span> <b>và</b> <span class="m-inline">(B \text{ OR } (\text{NOT } C)) = 1</span>. Điều kiện <span class="m-inline">A \text{ XOR } B = 1</span> xảy ra khi và chỉ khi <code>A ≠ B</code>, chia thành 2 trường hợp rời nhau:</p>
            <ul>
              <li><b>Trường hợp 1 (<code>A = 0, B = 1</code>):</b> Thay <code>B = 1</code> vào vế sau được <span class="m-inline">1 \text{ OR } (\text{NOT } C) = 1</span> — luôn đúng với <b>cả 2 giá trị</b> <span class="m-inline">C ∈ {0, 1}</span>! Thu được <b><code>2</code> bộ</b>: <code>(0, 1, 0)</code> và <code>(0, 1, 1)</code>.</li>
              <li><b>Trường hợp 2 (<code>A = 1, B = 0</code>):</b> Thay <code>B = 0</code> vào vế sau được <span class="m-inline">0 \text{ OR } (\text{NOT } C) = \text{NOT } C = 1 ⇔ C = 0</span>! Thu được <b><code>1</code> bộ</b>: <code>(1, 0, 0)</code>.</li>
            </ul>
            <p>Tổng cộng có <span class="m-inline">2 + 1 = <b>3 bộ</b></span> làm đèn LED sáng.</p>
          `
        },
        {
          tab: 'Cách 2: Rút gọn Đại số Boole chuẩn ACSL',
          title: 'Khai triển phân phối như đa thức: (A\'B + AB\')(B + C\') = A\'B + AB\'C\'',
          bodyHtml: `
            <p>Trong ký hiệu Đại số Boole của kỳ thi ACSL (dấu nhân là <code>AND</code>, dấu cộng là <code>OR</code>, dấu phẩy trên <code>X'</code> là <code>NOT X</code>, dùng hằng đẳng thức <span class="m-inline">B·B = B</span> và <span class="m-inline">B'·B = 0</span>):</p>
            <div class="math-block">Y = (A'B + AB')(B + C') = A'BB + A'BC' + AB'B + AB'C' = A'B(1 + C') + 0 + AB'C' = A'B + AB'C'</div>
            <p>Hai hạng tử <code>A'B</code> (ứng với <code>A=0, B=1, C</code> tùy ý → <code>2</code> bộ) và <code>AB'C'</code> (ứng với <code>A=1, B=0, C=0</code> → <code>1</code> bộ) xung khắc hoàn toàn vì khác giá trị của <code>A</code>, nên tổng số nghiệm là <span class="m-inline">2 + 1 = <b>3 bộ</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Bảng chân trị vét cạn 8 dòng',
          title: 'Kiểm chứng độc lập toàn bộ không gian 2³ = 8 trạng thái (000 đến 111)',
          bodyHtml: `
            <p>Liệt kê đủ 8 bộ <code>(A, B, C)</code> từ <code>000</code> đến <code>111</code>:<br/>
            • 4 bộ có <code>A = B</code> (<code>000, 001, 110, 111</code>) đều cho <code>A XOR B = 0 ⇒ Y = 0</code>.<br/>
            • 4 bộ có <code>A ≠ B</code>: <code>010 → 1 AND (1 OR 1) = 1</code> ✓; &nbsp; <code>011 → 1 AND (1 OR 0) = 1</code> ✓; &nbsp; <code>100 → 1 AND (0 OR 1) = 1</code> ✓; &nbsp; <code>101 → 1 AND (0 OR 0) = 0</code> ✗.<br/>
            Đếm trực tiếp có chính xác <b>3 bộ</b> cho đầu ra bằng <code>1</code>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (ACSL Junior — Định Luật De Morgan): Đếm Số Bộ 4 Công Tắc (A, B, C, D) Làm Sáng Mạch Đảo Cổng',
        exam: 'ACSL Junior Division (Mỹ)',
        twistSummary: 'Áp dụng Định luật De Morgan NOT(X OR Y) = (NOT X) AND (NOT Y) để tách mạch 4 biến 16 trạng thái thành quy tắc nhân 1 × 3 = 3 trong chớp mắt!',
        statementHtml: `
          <p>Xét mạch logic gồm <b>4 công tắc nhị phân</b> <code>(A, B, C, D)</code> (có tất cả <span class="m-inline">2⁴ = 16</span> bộ trạng thái đầu vào) với biểu thức đầu ra:</p>
          <div class="math-block">F = [ NOT( (NOT A) &nbsp;OR&nbsp; B ) ] &nbsp;AND&nbsp; (C &nbsp;OR&nbsp; D)</div>
          <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu bộ</b> trong <code>16</code> bộ <code>(A, B, C, D)</code> làm đầu ra <code>F = 1</code>?</p>
        `,
        answerPlaceholder: 'Nhập số bộ 4 bit (A, B, C, D) làm F = 1...',
        acceptedAnswers: ['3', '3 bo', '3 bộ'],
        thinkingHtml: `
          <ol>
            <li><b>Phá dấu <code>NOT</code> bao ngoài bằng Định luật De Morgan:</b> Một cổng <code>OR</code> chỉ bằng <code>0</code> khi <b>cả hai chân của nó cùng bằng <code>0</code></b>! Do đó <span class="m-inline">\text{NOT}(X \text{ OR } Y) = (\text{NOT } X) \text{ AND } (\text{NOT } Y)</span>.</li>
            <li><b>Tách độc lập hai cặp biến <code>(A, B)</code> và <code>(C, D)</code>:</b> Vì hai ngoặc không dùng chung biến nào, số bộ nghiệm bằng <i>(Số cặp <code>(A, B)</code> thỏa ngoặc trái) × (Số cặp <code>(C, D)</code> thỏa ngoặc phải)</i>!</li>
          </ol>
        `,
        hints: [
          'Để cả biểu thức <code>[ngoặc 1] AND [ngoặc 2] = 1</code>, ngoặc thứ nhất <code>NOT((NOT A) OR B)</code> phải bằng <code>1</code>, nghĩa là biểu thức bên trong <code>(NOT A) OR B</code> phải bằng <code>0</code>!',
          'Cổng <code>OR</code> chỉ ra <code>0</code> khi CẢ HAI đầu vào cùng bằng <code>0</code>: vậy cần <code>NOT A = 0</code> VÀ <code>B = 0</code> ⇒ Khóa cứng duy nhất <code>A = 1, B = 0</code> (chỉ có <code>1</code> cách chọn cặp <code>(A, B)</code>)!',
          'Ngoặc thứ hai yêu cầu <code>C OR D = 1</code>: trong <code>2 × 2 = 4</code> cặp <code>(C, D)</code>, chỉ trừ cặp <code>(0, 0)</code> là tắt, còn mấy cặp bật? Nhân số cách của <code>(A, B)</code> với <code>(C, D)</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Áp dụng Định luật De Morgan thu gọn ngoặc đầu):</b> Theo định luật De Morgan <span class="m-inline">\text{NOT}(X \text{ OR } Y) = (\text{NOT } X) \text{ AND } (\text{NOT } Y)</span> (với <span class="m-inline">X = \text{NOT } A</span> thì <span class="m-inline">\text{NOT } X = A</span>):</p>
          <div class="math-block">\text{NOT}((\text{NOT } A) \text{ OR } B) = A \text{ AND } (\text{NOT } B)</div>
          <p>Biểu thức trở thành <span class="m-inline">F = A \text{ AND } (\text{NOT } B) \text{ AND } (C \text{ OR } D)</span>.</p>
          <p><b>Bước 2 (Đếm bằng Quy tắc Nhân trên hai nhóm biến độc lập):</b><br/>
          • Điều kiện <span class="m-inline">A \text{ AND } (\text{NOT } B) = 1</span> ép duy nhất <b><code>A = 1, B = 0</code></b> → có <code>1</code> cách.<br/>
          • Điều kiện <span class="m-inline">C \text{ OR } D = 1</span> đúng với mọi cặp <code>(C, D)</code> khác <code>(0, 0)</code> → có <span class="m-inline">4 − 1 = 3</span> cách: <code>(0,1), (1,0), (1,1)</code>.<br/>
          Theo quy tắc nhân, có tất cả <span class="m-inline">1 × 3 = <b>3 bộ</b></span> thỏa mãn: <code>(1,0,0,1), (1,0,1,0), (1,0,1,1)</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng Tính Đối Ngẫu Với Phép Kéo Theo Logic <span class="m-inline">A → B</span>):</b><br/>
          • Trong logic Toán – Tin, biểu thức <span class="m-inline">(\text{NOT } A) \text{ OR } B</span> chính là mệnh đề kéo theo <b>"Nếu A thì B" (<span class="m-inline">A ⇒ B</span>)</b>! Phủ định của mệnh đề kéo theo <span class="m-inline">\text{NOT}(A ⇒ B)</span> chỉ đúng trong trường hợp phản ví dụ duy nhất là <b>giả thiết <code>A = 1</code> đúng mà kết luận <code>B = 0</code> sai</b>!<br/>
          • Kết hợp <code>(A, B) = (1, 0)</code> với <code>3</code> cặp <code>(C, D) ∈ {(0,1), (1,0), (1,1)}</code> thu được ngay <b>3 bộ</b> mà không cần biến đổi ký hiệu!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy phá ngoặc NOT sai: Tưởng NOT((NOT A) OR B) = A OR (NOT B)!</div>Sai lầm phổ biến nhất của học sinh mới thi ACSL là đưa <code>NOT</code> vào từng hạng tử nhưng <b>quên lật cổng <code>OR</code> thành cổng <code>AND</code></b>! Nếu giữ nhầm cổng <code>OR</code> sẽ đếm vọt lên <code>3 × 3 = 9</code> bộ (sai gấp 3 lần!).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>3 bộ</b> — <code>(1, 0, 0, 1)</code>, <code>(1, 0, 1, 0)</code> và <code>(1, 0, 1, 1)</code>.`
      },
      exam3: {
        title: 'Đề 3 (ACSL Bit-String Flicking): Phép Toán Bit Từng Cột & Hằng Đẳng Thức Bộ Cộng (X XOR Y) + (X AND Y) = X OR Y',
        exam: 'ACSL Junior / Intermediate (Bit-String Flicking)',
        isRecent2026: true,
        contestRegion: 'cs_intl',
        contestYear: 2025,
        twistSummary: 'Vừa luyện thao tác bit từng cột chuẩn ACSL, vừa khám phá hằng đẳng thức thần kỳ của CPU: (X XOR Y) + (X AND Y) luôn bằng đúng (X OR Y)!',
        statementHtml: `
          <p><b>[Chuyên đề Bit-String Flicking — ACSL Mỹ]:</b><br/>
          Cho hai số nhị phân 5-bit <span class="m-inline">X = 11010₂</span> và <span class="m-inline">Y = 01110₂</span>. Phép toán <code>XOR</code> và <code>AND</code> giữa hai chuỗi bit được thực hiện độc lập trên từng cột vị trí tương ứng từ phải sang trái.</p>
          <p><b>Câu hỏi:</b> Hãy tính giá trị ở <b>hệ thập phân (cơ số 10)</b> của tổng số học sau:</p>
          <div class="math-block">S = (11010₂ &nbsp;XOR&nbsp; 01110₂) + (11010₂ &nbsp;AND&nbsp; 01110₂)</div>
        `,
        answerPlaceholder: 'Nhập giá trị thập phân của S...',
        acceptedAnswers: ['30'],
        thinkingHtml: `
          <ol>
            <li><b>Cách trực tiếp (Thao tác cột bit rồi đổi sang cơ số 10):</b> Đặt dọc hai chuỗi <code>11010</code> và <code>01110</code>: cột nào khác nhau thì <code>XOR</code> ghi <code>1</code>, cột nào cùng là <code>1–1</code> thì <code>AND</code> ghi <code>1</code>.</li>
            <li><b>Cách bản chất Kiến trúc Máy tính:</b> Tại sao cộng kết quả của <code>XOR</code> và <code>AND</code> lại không bao giờ sinh số nhớ (carry)? Vì không có cột nào vừa khác nhau (<code>XOR = 1</code>) lại vừa cùng bằng 1 (<code>AND = 1</code>) ⇒ Tổng chính là <code>X OR Y</code>!</li>
          </ol>
        `,
        hints: [
          'Đặt hai chuỗi 5 bit thẳng cột: <code>X = 1 1 0 1 0</code> và <code>Y = 0 1 1 1 0</code>. Ở phép <code>X XOR Y</code> (khác nhau ghi 1, giống nhau ghi 0), chuỗi 5 bit thu được là gì?',
          '<code>11010 XOR 01110 = 10100₂</code> (= <code>16 + 4 = 20</code>)! Còn ở phép <code>X AND Y</code> (cả hai cùng là 1 mới ghi 1), ta được <code>11010 AND 01110 = 01010₂</code> (= <code>8 + 2 = 10</code>)!',
          'Cộng hai giá trị thập phân <code>20 + 10</code> lại (và đối chiếu xem nó có bằng đúng <code>11010 OR 01110 = 11110₂</code> không)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính từng phép toán bit trên 5 cột tương ứng):</b> Đặt thẳng hàng các trọng số <span class="m-inline">(16, 8, 4, 2, 1)</span> của <span class="m-inline">X = 11010₂</span> và <span class="m-inline">Y = 01110₂</span>:</p>
          <ul>
            <li><b>Phép <code>XOR</code></b> (hai bit khác nhau cho <code>1</code>, giống nhau cho <code>0</code>): <span class="m-inline">11010₂ \text{ XOR } 01110₂ = 10100₂ = 16 + 4 = 20</span>.</li>
            <li><b>Phép <code>AND</code></b> (cả hai bit cùng bằng <code>1</code> mới cho <code>1</code>): <span class="m-inline">11010₂ \text{ AND } 01110₂ = 01010₂ = 8 + 2 = 10</span>.</li>
          </ul>
          <p><b>Bước 2 (Cộng tổng thập phân):</b> <span class="m-inline">S = 20 + 10 = <b>30</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chứng minh Hằng Đẳng Thức Vi Xử Lý <span class="m-inline">(X \text{ XOR } Y) + (X \text{ AND } Y) = X \text{ OR } Y</span> — Nhẩm 3 giây!):</b><br/>
          • Xét tại mỗi cột bit thứ <code>k</code> (ứng với <span class="m-inline">2ᵏ</span>):<br/>
          &nbsp;&nbsp;– Nếu cặp bit là <code>(0, 0)</code>: <code>XOR = 0, AND = 0 ⇒ 0 + 0 = 0</code> (= <code>0 OR 0</code>).<br/>
          &nbsp;&nbsp;– Nếu cặp bit là <code>(1, 0)</code> hoặc <code>(0, 1)</code>: <code>XOR = 1, AND = 0 ⇒ 1 + 0 = 1</code> (= <code>1 OR 0</code>).<br/>
          &nbsp;&nbsp;– Nếu cặp bit là <code>(1, 1)</code>: <code>XOR = 0, AND = 1 ⇒ 0 + 1 = 1</code> (= <code>1 OR 1</code>).<br/>
          • Vì ở mọi cột, hai số <code>(X XOR Y)</code> và <code>(X AND Y)</code> không bao giờ cùng có bit <code>1</code> nên phép cộng nhị phân không sinh bất kỳ số nhớ nào sang cột bên trái ⇒ Tổng luôn bằng đúng <b><code>X OR Y</code></b>! Ta có ngay <span class="m-inline">11010₂ \text{ OR } 01110₂ = 11110₂ = 16 + 8 + 4 + 2 + 0 = <b>30</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Phân biệt hai hằng đẳng thức vàng của Lập trình Thi đấu (USACO / Chuyên Tin)!</div>• Tổng không nhân đôi: <span class="m-inline">(X \text{ XOR } Y) + (X \text{ AND } Y) = X \text{ OR } Y</span> (= <code>30</code>).<br/>• Tổng số học thông thường (nhân đôi phần nhớ <code>AND</code>): <span class="m-inline">X + Y = (X \text{ XOR } Y) + 2·(X \text{ AND } Y) = (X \text{ OR } Y) + (X \text{ AND } Y)</span> (kiểm tra: <code>26 + 14 = 20 + 2×10 = 30 + 10 = 40</code> ✓!).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>30</b> (<span class="m-inline">20 + 10 = 30 = 11110₂</span>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — ACSL Intermediate & Chuyên Tin): Giải Mã Số Bí Mật X Từ X AND 13 = 5 Và X OR 13 = 29',
        exam: 'ACSL Intermediate & Tuyển Sinh Chuyên Tin',
        twistSummary: 'Ứng dụng Định luật Bảo toàn Tổng Bit X + Y = (X AND Y) + (X OR Y) tìm ra X = 21 chỉ bằng một phép trừ, kèm kiểm tra điều kiện tương thích (X AND Y) ⊆ (X OR Y)!',
        statementHtml: `
          <p>Một hệ thống khóa mật mã giấu một số nguyên không âm <code>X</code>. Khi đem <code>X</code> thực hiện phép toán bit từng cột (ở hệ nhị phân) với hằng số <code>13</code>, hệ thống trả về hai kết quả:</p>
          <div class="math-block">X &nbsp;AND&nbsp; 13 = 5 &nbsp;&nbsp;&nbsp; và &nbsp;&nbsp;&nbsp; X &nbsp;OR&nbsp; 13 = 29</div>
          <p><b>Câu hỏi:</b> Tìm giá trị thập phân của số bí mật <b><code>X</code></b>!</p>
        `,
        answerPlaceholder: 'Nhập số nguyên X...',
        acceptedAnswers: ['21'],
        thinkingHtml: `
          <ol>
            <li><b>Định luật Bảo toàn Bit tại từng cột <span class="m-inline">2ᵏ</span>:</b> So sánh tổng số bit <code>1</code> của cặp <code>(xₖ, yₖ)</code> với cặp <code>(xₖ AND yₖ, xₖ OR yₖ)</code>: khi <code>(0,0) → 0+0=0+0</code>; khi <code>(1,0)</code> hay <code>(0,1) → 1 = 0 + 1</code>; khi <code>(1,1) → 2 = 1 + 1</code>! Nhân với <span class="m-inline">2ᵏ</span> cộng lại cho <span class="m-inline">X + Y = (X \text{ AND } Y) + (X \text{ OR } Y)</span>!</li>
            <li><b>Kiểm chứng ngược từng cột bit (Điều kiện đủ <code>⇔</code>):</b> Trong tự luận Toán – Tin, sau khi tính <span class="m-inline">X = 5 + 29 − 13 = 21</span>, luôn phải thử lại nhị phân vì nếu đề cho số mâu thuẫn (ví dụ <code>X AND 13 = 6</code> trong khi <code>13</code> không có bit <code>2</code>!) thì phương trình thực ra vô nghiệm!</li>
          </ol>
        `,
        hints: [
          'Đổi ba số đã biết sang nhị phân 5-bit: <code>13 = 01101₂</code>, <code>5 = 00101₂</code>, và <code>29 = 11101₂</code>! Hãy tìm từng bit của <code>X = x₄x₃x₂x₁x₀₂</code>!',
          'Ở những cột mà bit của <code>13</code> bằng <code>1</code> (hàng 8, 4, 1): phép <code>X AND 13 = 00101₂</code> cho biết ngay những cột nào của <code>X</code> bằng <code>1</code> hay <code>0</code>! Còn ở những cột mà bit của <code>13</code> bằng <code>0</code> (hàng 16, 2): phép <code>X OR 13 = 11101₂</code> tiết lộ nốt các cột đó của <code>X</code>!',
          'Cách siêu tốc thứ hai: chứng minh với mọi số nguyên không âm <code>X, Y</code> luôn có <code>X + Y = (X AND Y) + (X OR Y)</code> ⇒ <code>X + 13 = 5 + 29 = 34</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh Định luật Bảo toàn Tổng Bit <span class="m-inline">X + Y = (X \text{ AND } Y) + (X \text{ OR } Y)</span>):</b> Viết <span class="m-inline">X = ∑ xₖ 2ᵏ</span> và <span class="m-inline">Y = ∑ yₖ 2ᵏ</span> với <span class="m-inline">xₖ, yₖ ∈ {0, 1}</span>. Tại mỗi hàng vị trí thứ <code>k</code>:<br/>
          • Nếu <span class="m-inline">xₖ = yₖ = 0</span> thì <span class="m-inline">xₖ + yₖ = 0 = (0 \text{ AND } 0) + (0 \text{ OR } 0)</span>.<br/>
          • Nếu một bit bằng <code>1</code>, một bit bằng <code>0</code> thì <span class="m-inline">xₖ + yₖ = 1 = 0 + 1 = (xₖ \text{ AND } yₖ) + (xₖ \text{ OR } yₖ)</span>.<br/>
          • Nếu <span class="m-inline">xₖ = yₖ = 1</span> thì <span class="m-inline">xₖ + yₖ = 2 = 1 + 1 = (1 \text{ AND } 1) + (1 \text{ OR } 1)</span>.<br/>
          Nhân đẳng thức ở từng hàng với <span class="m-inline">2ᵏ</span> rồi cộng lại trên mọi hàng <code>k ≥ 0</code>, ta thu được hằng đẳng thức <span class="m-inline">X + Y = (X \text{ AND } Y) + (X \text{ OR } Y)</span>.</p>
          <p><b>Bước 2 (Tính <code>X</code> và thử lại điều kiện đủ trên 5 bit):</b> Thay <code>Y = 13</code>:</p>
          <div class="math-block">X + 13 = 5 + 29 = 34 &nbsp;⇒&nbsp; X = 34 − 13 = <b>21</b></div>
          <p><b>Thử lại từng bit:</b> <span class="m-inline">X = 21 = 10101₂</span> và <span class="m-inline">13 = 01101₂</span> cho <span class="m-inline">21 \text{ AND } 13 = 00101₂ = 5</span> ✓ và <span class="m-inline">21 \text{ OR } 13 = 11101₂ = 29</span> ✓! Nghiệm duy nhất là <b><code>X = 21</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Khôi Phục Trực Tiếp Từng Cột Bit Nhị Phân — Tương Tự Sơ Đồ Venn Hai Tập Hợp!):</b><br/>
          Xem số nhị phân như tập hợp các vị trí bit <code>1</code>: <code>13 = 8 + 4 + 1 = {8, 4, 1}</code>; phần giao <code>X ∩ 13 = 5 = {4, 1}</code>; phần hợp <code>X ∪ 13 = 29 = 16 + 8 + 4 + 1 = {16, 8, 4, 1}</code>.<br/>
          • Những bit thuộc <code>X</code> nằm <i>trong</i> <code>13</code> chính là phần giao <code>{4, 1}</code> (bit <code>8</code> không thuộc giao nên <code>8 ∉ X</code>).<br/>
          • Những bit thuộc <code>X</code> nằm <i>ngoài</i> <code>13</code> chính là hiệu tập hợp <code>(X ∪ 13) \ 13 = {16, 8, 4, 1} \ {8, 4, 1} = {16}</code>.<br/>
          Ghép hai phần rời nhau được <span class="m-inline">X = {16, 4, 1} = 16 + 4 + 1 = <b>21</b></span> (song ánh 100% với công thức Bao hàm – Loại trừ <span class="m-inline">|X| + |Y| = |X ∩ Y| + |X ∪ Y|</span>!)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy áp dụng máy móc X = A + B − Y mà không thử lại tính tồn tại!</div>Công thức <span class="m-inline">X = (X \text{ AND } Y) + (X \text{ OR } Y) − Y</span> chỉ là <b>điều kiện cần</b>! Muốn hệ có nghiệm thực sự, mọi bit <code>1</code> của <code>A = (X AND Y)</code> phải nằm trong <code>Y</code> và mọi bit <code>1</code> của <code>Y</code> phải nằm trong <code>B = (X OR Y)</code> (tức <span class="m-inline">A ⊆ Y ⊆ B</span>). Luôn viết 1 dòng thử lại nhị phân như cuối Bước 2 để đạt điểm tuyệt đối!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>X = 21</b> (<code>10101₂</code>: thỏa mãn <code>21 AND 13 = 5</code> và <code>21 OR 13 = 29</code>).`
      }
    },

    // ========================================================================
    // 213 (LỚP 7): BẤT BIẾN ĐẠI SỐ & ĐƠN BIẾN XÓA BẢNG (VÒNG TRÒN NGA)
    // ========================================================================
    {
      id: 213,
      grade: 7,
      code: 'Lớp 7 • Dạng 13',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'ru_eu',
      contestYear: 2025,
      shortTitle: 'Bất Biến Xóa Bảng & Đơn Biến (Vòng Tròn Nga)',
      title: 'Lớp 7 – Chuyên Đề Vòng Tròn Nga: Thuật Toán Xóa Bảng (a + b − 1; ab + a + b) & Đơn Biến Trọng Số (Fomin & Tournament of Towns)',
      topic: 'Bất biến xóa bảng & Đơn biến (Vòng tròn Nga)',
      exam: 'Fomin Mathematical Circles Ch.11 & Tournament of Towns',
      vizId: 'g7_blackboard',
      vizTitle: 'Bảng Phấn Tương Tác Moscow: Xóa 2 Số Bất Kỳ (a, b) Thay Bằng (a + b − 1) — Bất Biến ∑(xᵢ − 1) = 190',
      vizGuideHtml: 'Nhấp chọn 2 viên phấn số bất kỳ trên bảng để xóa và gộp thành <code>a + b − 1</code> (hoặc bấm <b>⚡ Tự gộp ngẫu nhiên</b>): dù chọn thứ tự nào, con số cuối cùng còn lại luôn là <b>191</b>!',
      statementHtml: `
        <p><b>[Kinh điển Vòng tròn Toán học Nga — Fomin, Genkin, Itenberg Chương 11 "Invariants"]:</b><br/>
        Trên bảng đen viết <b><code>20</code> số nguyên dương đầu tiên</b>: <code>1, 2, 3, ..., 19, 20</code>. Ở mỗi bước, một học sinh xóa đi <b>2 số bất kỳ</b> <code>a</code> và <code>b</code> đang có trên bảng rồi viết thay vào đó <b>1 số mới</b> bằng <span class="m-inline">a + b − 1</span>. Sau <code>19</code> bước thực hiện như vậy, trên bảng chỉ còn lại duy nhất một con số.</p>
        <p><b>Câu hỏi:</b> Con số duy nhất còn lại trên bảng sau bước thứ 19 bằng <b>bao nhiêu</b>?</p>
      `,
      answerPlaceholder: 'Nhập con số cuối cùng còn lại trên bảng...',
      acceptedAnswers: ['191'],
      hints: [
        'Hãy thử với bảng nhỏ chỉ có 3 số <code>1, 2, 3</code> (sau 2 bước): nếu gộp <code>(1, 2) → 2</code> rồi <code>(2, 3) → 4</code>; nếu gộp <code>(2, 3) → 4</code> rồi <code>(1, 4) → 4</code>! Kết quả cuối luôn cố định!',
        'Quan sát tổng tất cả các số trên bảng: mỗi khi xóa hai số <code>a, b</code> (tổng giảm <code>a + b</code>) và viết lại <code>a + b − 1</code>, tổng của cả bảng bị hụt đi đúng bao nhiêu đơn vị?',
        'Mỗi bước tổng toàn bảng giảm đi đúng <code>1</code> đơn vị! Hãy tính tổng ban đầu <code>1 + 2 + ··· + 20</code> bằng cách ghép cặp Gauss rồi trừ đi <code>19</code> bước giảm!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Mỗi bước thay <code>(a, b)</code> bởi <code>a + b − 1</code> làm tổng các số trên bảng giảm đi đúng <code>1</code> đơn vị (hoặc giữ nguyên bất biến <code>∑(xᵢ − 1)</code>)!',
      thinkingHtml: `
        <ol>
          <li><b>Hai cách nhìn cùng một bản chất Bất biến:</b><br/>
          • <i>Góc nhìn Biến thiên hằng số:</i> Tổng các số <span class="m-inline">S</span> giảm đúng <code>1</code> sau mỗi bước (<span class="m-inline">ΔS = −1</span>), mà số bước cố định bằng <code>20 − 1 = 19</code> bước.<br/>
          • <i>Góc nhìn Đổi biến bảo toàn 100%:</i> Chuyển <code>−1</code> sang thành <span class="m-inline">(a + b − 1) − 1 = (a − 1) + (b − 1)</span> ⇒ Tổng các lượng lệch <span class="m-inline">I = ∑(xᵢ − 1)</span> <b>bất biến tuyệt đối</b> từ đầu tới cuối!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy đếm nhầm có 20 bước thay vì 19 bước!</div>Từ <code>20</code> con số, mỗi bước làm số lượng con số trên bảng giảm đi <code>1</code> để dừng lại khi còn <b><code>1</code> số cuối cùng</b> (không phải 0 số!), nên chỉ có đúng <b><code>20 − 1 = 19</code> bước</b> (trừ đi <code>19</code> chứ không trừ <code>20</code> — nếu dùng bất biến <span class="m-inline">∑(xᵢ − 1) = x<sub>cuối</sub> − 1</span> thì tự động tránh được hoàn toàn lỗi đếm số bước này!).`,
      mindsetHtml: `<p><b>Kỹ thuật "Dịch tâm tìm Bất biến" (Shifted Invariant):</b> Gặp phép gộp tuyến tính <span class="m-inline">a + b + c</span>, ta luôn cộng <code>c</code> vào hai vế thành <span class="m-inline">(a + b + c) + c = (a + c) + (b + c)</span>; gặp phép gộp tích <span class="m-inline">ab + a + b</span> (ở Đề 2 ngay bên cạnh!), ta cộng <code>1</code> vào hai vế thành <span class="m-inline">(ab + a + b) + 1 = (a + 1)(b + 1)</span>!</p>`,
      finalAnswerHtml: `Đáp số: <b>191</b> (Tổng ban đầu <span class="m-inline">20 × 21 / 2 = 210</span>, qua 19 bước mỗi bước giảm 1 còn <span class="m-inline">210 − 19 = 191</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Bất biến tuyệt đối ∑(xᵢ − 1) ★',
          title: 'Biến đổi (a + b − 1) − 1 = (a − 1) + (b − 1) — Không sợ đếm nhầm số bước!',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập đại lượng Bất biến <code>I</code>):</b> Xét tổng <span class="m-inline">I = ∑ (xᵢ − 1)</span> lấy trên tất cả các số <span class="m-inline">xᵢ</span> đang có mặt trên bảng. Ở mỗi bước, hai số hạng <span class="m-inline">(a − 1) + (b − 1)</span> bị xóa đi và được thay thế bởi <span class="m-inline">(a + b − 1) − 1 = a + b − 2</span>. Vì <span class="m-inline">(a − 1) + (b − 1) = a + b − 2</span> nên giá trị của <code>I</code> <b>không hề thay đổi sau mọi bước xóa</b>!</p>
            <p><b>Bước 2 (Tính <code>I</code> ở trạng thái đầu và đồng nhất với trạng thái cuối):</b><br/>
            • Ban đầu với 20 số <code>1, 2, ..., 20</code>: <span class="m-inline">I<sub>đầu</sub> = (1−1) + (2−1) + ··· + (20−1) = 0 + 1 + 2 + ··· + 19 = ${frac('19 × 20','2')} = 190</span>.<br/>
            • Cuối cùng khi trên bảng chỉ còn 1 số duy nhất là <code>X</code>: <span class="m-inline">I<sub>cuối</sub> = X − 1</span>.<br/>
            Do <span class="m-inline">I<sub>cuối</sub> = I<sub>đầu</sub></span> nên <span class="m-inline">X − 1 = 190 ⇒ X = <b>191</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Độ hụt tổng ΔS = −1 qua 19 bước',
          title: 'Tính tổng Gauss ban đầu 210 trừ đi 19 lần giảm 1 đơn vị',
          bodyHtml: `
            <p>Tổng ban đầu của 20 số trên bảng là <span class="m-inline">S₀ = 1 + 2 + ··· + 20 = ${frac('20 × 21','2')} = 210</span>.</p>
            <p>Ở mỗi bước: số lượng các số trên bảng giảm đi <span class="m-inline">2 − 1 = 1</span> số, đồng thời tổng các số trên bảng thay đổi một lượng <span class="m-inline">ΔS = (a + b − 1) − (a + b) = −1</span>. Để giảm từ <code>20</code> số xuống còn <code>1</code> số cuối cùng, quá trình bắt buộc diễn ra qua đúng <span class="m-inline">20 − 1 = 19</span> bước. Vậy số cuối cùng còn lại bằng tổng cuối cùng: <span class="m-inline">S₁₉ = 210 − 19 × 1 = <b>191</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Thực thi một thứ tự cụ thể',
          title: 'Vì đã biết kết quả là bất biến, gộp tuần tự từ 1 lên 20 để kiểm chứng trong 5 giây',
          bodyHtml: `
            <p>Do số hạng <code>1</code> có tính chất đặc biệt <span class="m-inline">1 + b − 1 = b</span> (xóa số <code>1</code> gộp với bất kỳ số nào thì số kia giữ nguyên!), ta xóa số <code>1</code> ngay ở bước đầu tiên (còn 19 số <code>2, 3, ..., 20</code>). Từ đó còn <code>18</code> bước cộng dồn hết 19 số này và trừ <code>18</code>: <span class="m-inline">(2 + 3 + ··· + 20) − 18 = 209 − 18 = <b>191</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Russian Math Circle & AMC 10 Classic): Xóa (a, b) Thay Bằng (ab + a + b) Trên 99 Phân Số 1, 1/2, ..., 1/99!',
        exam: 'Vòng Tròn Toán Học Nga & AMC 10 Kinh Điển',
        twistSummary: 'Phép thế Simon (ab + a + b) + 1 = (a + 1)(b + 1) biến phép gộp phi tuyến rối rắm thành Tích Khử Dây Chuyền (2/1)(3/2)···(100/99) = 100!',
        statementHtml: `
          <p>Trên bảng viết <b><code>99</code> số hữu tỉ</b>: <span class="m-inline">1, ${frac('1','2')}, ${frac('1','3')}, ${frac('1','4')}, ..., ${frac('1','99')}</span>. Ở mỗi bước, ta chọn hai số <code>a, b</code> bất kỳ trên bảng, xóa chúng đi và viết thay vào đó một số mới bằng <b><span class="m-inline">a·b + a + b</span></b>. Cứ làm vậy sau <code>98</code> bước trên bảng chỉ còn lại duy nhất một số <code>X</code>.</p>
          <p><b>Câu hỏi:</b> Giá trị của con số cuối cùng <b><code>X</code></b> bằng bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập giá trị số cuối cùng X...',
        acceptedAnswers: ['99'],
        thinkingHtml: `
          <ol>
            <li><b>Động cơ tìm Bất biến Nhân tử:</b> Nhìn biểu thức đối xứng <span class="m-inline">ab + a + b</span> — nó thiếu đúng số <b><code>+ 1</code></b> để đóng thành tích hai ngoặc <span class="m-inline">ab + a + b + 1 = (a + 1)(b + 1)</span>!</li>
            <li><b>Lập tích bất biến <span class="m-inline">P = ∏(xᵢ + 1)</span>:</b> Mỗi khi xóa <code>a, b</code> và ghi <code>c = ab + a + b</code>, hai thừa số <span class="m-inline">(a + 1)(b + 1)</span> trong tích <code>P</code> được thay bằng <span class="m-inline">(c + 1)</span> — bằng hệt nhau nên <code>P</code> không đổi!</li>
          </ol>
        `,
        hints: [
          'Hãy thử với 3 số đầu <code>1, 1/2, 1/3</code>: gộp <code>1</code> và <code>1/2</code> được <code>1×(1/2) + 1 + 1/2 = 2</code>; gộp tiếp <code>2</code> và <code>1/3</code> được <code>2×(1/3) + 2 + 1/3 = 3</code>! Với <code>n</code> phân số đầu <code>1..1/n</code>, số cuối có vẻ luôn bằng <code>n</code>!',
          'Để chứng minh chặt chẽ cho mọi thứ tự xóa: hãy cộng thêm <code>1</code> vào biểu thức số mới <code>c = ab + a + b</code> rồi phân tích nhân tử: <code>c + 1 = ab + a + b + 1 = ?</code>',
          '<code>c + 1 = (a + 1)(b + 1)</code>! Vậy tích <code>P = (x₁ + 1)(x₂ + 1)···</code> của tất cả các số trên bảng (sau khi cộng 1 vào mỗi số) là BẤT BIẾN! Hãy tính tích ban đầu <code>(1 + 1)(1/2 + 1)(1/3 + 1)···(1/99 + 1)</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Phát hiện đại lượng Bất biến dạng Tích <span class="m-inline">P = ∏(xᵢ + 1)</span>):</b> Khi hai số <code>a, b</code> bị xóa để thay bằng <span class="m-inline">c = ab + a + b</span>, ta có hằng đẳng thức:</p>
          <div class="math-block">c + 1 = ab + a + b + 1 = a(b + 1) + (b + 1) = (a + 1)(b + 1)</div>
          <p>Điều này chứng tỏ tích <span class="m-inline">P = ∏ (xᵢ + 1)</span> lấy trên mọi số <span class="m-inline">xᵢ</span> đang có mặt trên bảng là <b>bất biến tuyệt đối</b> (không thay đổi sau bất kỳ bước xóa nào và không phụ thuộc vào thứ tự chọn cặp!).</p>
          <p><b>Bước 2 (Tính tích khử dây chuyền ở trạng thái đầu):</b></p>
          <div class="math-block">P<sub>đầu</sub> = (1 + 1)(${frac('1','2')} + 1)(${frac('1','3')} + 1) ··· (${frac('1','99')} + 1) = ${frac('2','1')} × ${frac('3','2')} × ${frac('4','3')} × ··· × ${frac('100','99')} = 100</div>
          <p><b>Bước 3 (Đồng nhất với trạng thái cuối):</b> Khi trên bảng chỉ còn số duy nhất <code>X</code>, ta có <span class="m-inline">P<sub>cuối</sub> = X + 1</span>. Từ <span class="m-inline">X + 1 = 100</span> suy ra ngay <span class="m-inline">X = <b>99</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phát hiện Quy Luật Từ Nhỏ Lên Lớn &amp; Khép Kín Tính Giao Hoán – Kết Hợp Của Phép Toán <code>a ⋆ b</code>):</b><br/>
          • Định nghĩa phép toán hai ngôi <span class="m-inline">a ⋆ b = ab + a + b</span>. Hiển nhiên <span class="m-inline">a ⋆ b = b ⋆ a</span> (giao hoán), và kiểm tra tính kết hợp:<br/>
          <span class="m-inline">(a ⋆ b) ⋆ c = (ab + a + b)c + (ab + a + b) + c = abc + ab + bc + ca + a + b + c = a ⋆ (b ⋆ c)</span>!<br/>
          • Vì phép <code>⋆</code> vừa giao hoán vừa kết hợp nên <b>mọi thứ tự gộp 99 số đều cho cùng một kết quả duy nhất</b>! Ta chỉ việc gộp lần lượt từ trái sang phải bằng quy nạp: <span class="m-inline">S₁ = 1</span>; giả sử sau khi gộp tới <span class="m-inline">${frac('1','k')}</span> được kết quả <code>k</code>, gộp thêm <span class="m-inline">${frac('1','k + 1')}</span> ta có <span class="m-inline">k ⋆ ${frac('1','k+1')} = ${frac('k','k+1')} + k + ${frac('1','k+1')} = k + 1</span>! Tại <code>k = 99</code> kết quả đúng bằng <b>99</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ hai lưu ý tự luận quan trọng: Quên trừ trả lại 1 ở bước cuối (đáp nhầm 100), hoặc gộp 1 thứ tự mà quên chứng minh tính kết hợp!</div>1) Con số <code>100</code> là giá trị của <span class="m-inline">P = X + 1</span>, nên phải trừ trả lại <code>1</code> để ra <b><code>X = 99</code></b>!<br/>2) Nếu giải theo Cách 2 (chọn một thứ tự gộp thuận tiện từ trái sang phải), bắt buộc phải chứng minh phép <code>a ⋆ b</code> có <b>tính giao hoán và kết hợp</b> (hoặc dùng bất biến Cách 1), nếu không giám khảo sẽ trừ điểm vì chưa chứng minh các thứ tự khác cũng ra 99!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>99</b> (Bất biến <span class="m-inline">∏(xᵢ + 1) = 100 = X + 1 ⇒ X = 99</span>).`
      },
      exam3: {
        title: 'Đề 3 (Moscow Math Festival & Kvantik): Xóa (a, b) Thay Bằng Hiệu Tuyệt Đối |a − b| Trên Dãy 1..2025',
        exam: 'Moscow Mathematical Festival & Kvantik Lớp 7',
        isRecent2026: true,
        contestRegion: 'ru_eu',
        contestYear: 2025,
        twistSummary: 'Phép thay (a, b) ↦ |a − b| không bảo toàn giá trị cuối, nhưng bảo toàn 100% tính CHẴN LẺ của tổng toàn bảng! Kết hợp chặn dưới lẻ ≥ 1 với thuật toán ghép cặp đạt đúng 1!',
        statementHtml: `
          <p>Trên bảng viết <b><code>2025</code> số nguyên dương liên tiếp</b>: <code>1, 2, 3, ..., 2024, 2025</code>. Ở mỗi bước, ta chọn 2 số <code>a, b</code> bất kỳ trên bảng, xóa chúng đi và viết thay vào đó hiệu không âm <b><code>|a − b|</code></b>. Sau <code>2024</code> bước, trên bảng chỉ còn lại một số tự nhiên duy nhất <code>X</code> (ở bài này giá trị <code>X</code> có thể khác nhau tùy cách chọn cặp xóa!).</p>
          <p><b>Câu hỏi:</b> Giá trị tự nhiên <b>nhỏ nhất có thể</b> của con số cuối cùng <code>X</code> bằng bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập giá trị nhỏ nhất có thể của X...',
        acceptedAnswers: ['1'],
        thinkingHtml: `
          <ol>
            <li><b>Phân biệt bài toán Cực trị với bài toán Bất biến cứng:</b> Với phép <code>|a − b|</code>, thứ tự xóa khác nhau cho kết quả khác nhau! Để tìm <span class="m-inline">X<sub>min</sub></span>, trước hết ta kiểm tra xem <code>X = 0</code> có đạt được không bằng bất biến đồng dư <code>mod 2</code>: <b>tổng và hiệu hai số nguyên luôn cùng tính chẵn lẻ</b> (<span class="m-inline">|a − b| ≡ a + b (mod 2)</span>)!</li>
            <li><b>Khép kín chiều xây dựng cấu hình:</b> Nếu tổng ban đầu lẻ ⇒ <code>X</code> lẻ ⇒ <code>X ≥ 1</code>; tiếp theo bắt buộc chỉ rõ cách bắt cặp cụ thể từ <code>1..2025</code> thu về đúng số <code>1</code>!</li>
          </ol>
        `,
        hints: [
          'Nhận xét vàng của Số học Chẵn lẻ: với hai số nguyên bất kỳ <code>a, b</code>, hiệu <code>|a − b|</code> và tổng <code>a + b</code> hơn kém nhau một số CHẴN (vì <code>(a + b) − (a − b) = 2b</code> chẵn!), nên khi thay <code>a, b</code> bởi <code>|a − b|</code>, <b>tính chẵn lẻ của tổng các số trên bảng không bao giờ đổi</b>!',
          'Hãy kiểm tra tổng ban đầu <code>S₀ = 1 + 2 + ··· + 2025 = 2025 × 2026 / 2 = 2025 × 1013</code> là số CHẴN hay số LẺ? (Hoặc đếm trực tiếp: từ 1 đến 2025 có <code>1013</code> số lẻ — tổng của lẻ số lẻ là số LẺ!). Vậy số cuối <code>X</code> không thể bằng <code>0</code> ⇒ <code>X ≥ 1</code>!',
          'Để chỉ ra dấu bằng <code>X = 1</code> thực hiện được: giữ riêng số <code>1</code> đầu tiên, ghép <code>2024</code> số từ <code>2</code> đến <code>2025</code> thành <code>1012</code> cặp kề nhau <code>(3−2), (5−4), ..., (2025−2024)</code> để tạo ra toàn số <code>1</code>, rồi ghép đôi các số <code>1</code> với nhau thành <code>0</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh chặn dưới <code>X ≥ 1</code> bằng Bất biến Chẵn lẻ):</b> Giả sử <span class="m-inline">a ≥ b</span>. Khi xóa hai số <code>a, b</code> và viết <span class="m-inline">a − b</span> lên bảng, tổng các số trên bảng giảm đi một lượng bằng <span class="m-inline">(a + b) − (a − b) = 2b</span> — luôn là một <b>số chẵn</b>! Do đó tính chẵn lẻ của tổng toàn bảng được bảo toàn qua mọi bước.</p>
          <p>Tổng ban đầu là <span class="m-inline">S₀ = 1 + 2 + ··· + 2025 = ${frac('2025 × 2026','2')} = 2025 × 1013</span> (tích của hai số lẻ nên <b><code>S₀</code> là số lẻ</b>). Suy ra số cuối cùng <code>X</code> còn lại trên bảng bắt buộc phải là <b>số tự nhiên lẻ</b> ⇒ <span class="m-inline">X ≠ 0</span>, tức <span class="m-inline">X ≥ 1</span>.</p>
          <p><b>Bước 2 (Xây dựng chiến thuật xóa tường minh đạt đúng <code>X = 1</code>):</b><br/>
          • <i>Giai đoạn 1:</i> Giữ nguyên số <code>1</code> đứng đầu; chia <code>2024</code> số từ <code>2</code> đến <code>2025</code> thành <code>1012</code> cặp số liên tiếp <code>(2, 3), (4, 5), ..., (2024, 2025)</code>. Xóa từng cặp thay bằng <span class="m-inline">|3 − 2| = 1, ..., |2025 − 2024| = 1</span>. Lúc này trên bảng có đúng <span class="m-inline">1 + 1012 = 1013</span> chữ số <code>1</code>.<br/>
          • <i>Giai đoạn 2:</i> Lấy <code>1012</code> chữ số <code>1</code> bắt thành <code>506</code> cặp <code>(1, 1)</code> xóa đi để tạo ra <code>506</code> chữ số <code>0</code> (còn lại đúng một chữ số <code>1</code> lẻ loi).<br/>
          • <i>Giai đoạn 3:</i> Lần lượt xóa từng chữ số <code>0</code> với số <code>1</code> (<span class="m-inline">|1 − 0| = 1</span>) cho tới hết 506 số 0 ⇒ Trên bảng còn lại duy nhất số <b><code>1</code></b>! Vậy <span class="m-inline">X<sub>min</sub> = <b>1</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Thu Giảm Theo Khối 4 Số Liên Tiếp <code>| |a − (a+1)| − |(a+2) − (a+3)| | = 0</code>!):</b><br/>
          • Bốn số nguyên liên tiếp bất kỳ <code>(m, m+1, m+2, m+3)</code> luôn triệt tiêu sạch về <b><code>0</code></b> sau 3 bước xóa: xóa <code>(m, m+1) → 1</code>, xóa <code>(m+2, m+3) → 1</code>, rồi xóa <code>(1, 1) → 0</code>!<br/>
          • Vì <span class="m-inline">2025 = 4 × 506 + 1</span> (chia 4 dư 1), ta giữ lại số <code>1</code> đầu tiên và chia <code>2024</code> số từ <code>2..2025</code> thành đúng <code>506</code> khối 4 số liên tiếp → thu về một số <code>1</code> và <code>506</code> số <code>0</code> → gộp hết các số <code>0</code> vào <code>1</code> ra ngay <b><code>X = 1</code></b>! <i>(Mẹo tổng quát cho <code>1..N</code>: nếu <code>N ≡ 0, 3 (mod 4)</code> thì <span class="m-inline">X<sub>min</sub> = 0</span>; nếu <code>N ≡ 1, 2 (mod 4)</code> thì <span class="m-inline">X<sub>min</sub> = 1</span>!).</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm "2025 lẻ nên tổng lẻ" cho mọi số lẻ N!</div>Cẩn thận: không phải cứ <code>N</code> lẻ là tổng <code>1..N</code> lẻ đâu! Ví dụ <code>N = 3</code> (lẻ!) nhưng <code>1 + 2 + 3 = 6</code> lại CHẴN (và từ <code>1, 2, 3</code> ta xóa <code>(1,2)→1</code> rồi <code>(1,3)→2 ≠ 0</code>? Không: xóa <code>(2,3)→1</code> rồi <code>(1,1)→0</code> đạt được <b><code>0</code></b>!). Luôn kiểm tra tính chẵn lẻ của <span class="m-inline">N(N+1)/2</span> theo <code>N mod 4</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>1</b> (Vì <code>2025 ≡ 1 (mod 4)</code> cho tổng ban đầu lẻ ⇒ <code>X ≥ 1</code>, và ghép khối 4 số đạt đúng <code>1</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Tournament of Towns & KöMaL): Đơn Biến Trọng Số Tìm Số Bước Tối Đa Trò Chơi Lật Xu 10101010',
        exam: 'Tournament of Towns Junior & KöMaL Hungary',
        twistSummary: 'Đỉnh cao kỹ thuật Đơn biến (Monovariant): Gán trọng số tuyến tính wᵢ = 9 − i chứng minh mỗi nước đi làm tổng trọng số giảm ít nhất 1 đơn vị từ 20 xuống 0!',
        statementHtml: `
          <p>Tám đồng xu xếp thành một hàng ngang từ trái sang phải (vị trí <code>1</code> đến <code>8</code>), ban đầu đặt xen kẽ Sấp (<code>1</code>) – Ngửa (<code>0</code>) theo chuỗi: <b><code>1 0 1 0 1 0 1 0</code></b>. Ở mỗi nước đi hợp lệ, bạn chọn một đồng xu bất kỳ đang <b>Sấp (<code>1</code>)</b> để lật nó thành <b>Ngửa (<code>0</code>)</b>; đồng thời nếu đồng xu đó không phải là đồng cuối cùng bên phải (vị trí 8), bạn được phép <b>tùy ý lật hoặc giữ nguyên</b> đúng <b>1 đồng xu nằm ngay sát bên phải nó</b>. Trò chơi dừng khi cả 8 đồng xu đều Ngửa (<code>0 0 0 0 0 0 0 0</code>).</p>
          <p><b>Câu hỏi:</b> Một người cố tình kéo dài trò chơi lâu nhất có thể thì thực hiện được <b>tối đa bao nhiêu nước đi</b>?</p>
        `,
        answerPlaceholder: 'Nhập số nước đi tối đa...',
        acceptedAnswers: ['20', '20 nuoc', '20 nước', '20 buoc', '20 bước'],
        thinkingHtml: `
          <ol>
            <li><b>Vì sao không dùng giá trị nhị phân <span class="m-inline">2⁸⁻ⁱ</span> để chặn trên số bước?</b> Giá trị nhị phân chứng minh trò chơi luôn dừng (vì <span class="m-inline">2ᵏ &gt; 2ᵏ⁻¹</span>), nhưng sẽ cho cận trên quá lỏng (<code>170</code> bước) vì mỗi nước chỉ được chạm tối đa <b>1</b> đồng bên phải chứ không bật được cả dãy <code>100...0 → 011...1</code>!</li>
            <li><b>Động cơ chế tạo Đơn biến Tuyến tính chặt khít:</b> Ở nước đi kéo dài tốt nhất, một bit <code>1</code> ở vị trí <code>i</code> tắt đi và bật bit <code>0 → 1</code> ở vị trí <code>i + 1</code> (tức hạt <code>1</code> dịch sang phải 1 ô!). Muốn phép dịch <code>i → i + 1</code> và phép tắt ở ô 8 đều giảm đúng <code>−1</code>, ta gán cho vị trí <code>i</code> trọng số <b><span class="m-inline">wᵢ = 9 − i</span></b> (tức <code>8, 7, 6, 5, 4, 3, 2, 1</code>)!</li>
          </ol>
        `,
        hints: [
          'Hãy nhìn mỗi chữ số <code>1</code> như một "quân tốt" trên hàng 8 ô: khi lật <code>1 → 0</code> ở ô <code>i</code> và lật <code>0 → 1</code> ở ô <code>i + 1</code>, quân tốt đã bước sang phải 1 ô (từ <code>i</code> sang <code>i + 1</code>); còn khi ở ô <code>8</code> lật <code>1 → 0</code> thì quân tốt bước ra khỏi bàn!',
          'Gán cho mỗi ô thứ <code>i</code> (<code>i = 1..8</code>) trọng số bằng số bước cần để ra khỏi mép phải: <code>w₁ = 8, w₂ = 7, w₃ = 6, w₄ = 5, w₅ = 4, w₆ = 3, w₇ = 2, w₈ = 1</code>! Hãy kiểm tra xem trong MỌI nước đi hợp lệ (dù ô <code>i + 1</code> đang là 0 hay 1, có lật hay không), tổng trọng số <code>W</code> của các đồng Sấp giảm đi ít nhất bao nhiêu!',
          'Lật ô <code>i</code> từ <code>1 → 0</code> làm mất <code>−wᵢ</code>, còn ô <code>i + 1</code> tăng tối đa <code>+w_{i+1} = +(wᵢ − 1)</code> ⇒ Mỗi nước đi luôn có <code>ΔW ≤ −1</code>! Tính tổng trọng số ban đầu của <code>1 0 1 0 1 0 1 0</code> (tại các ô <code>1, 3, 5, 7</code>) và chỉ ra cách đi từng quân từ phải qua trái không va chạm nhau!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập Đơn biến Trọng số Tuyến tính chứng minh chặn trên <code>≤ 20</code> bước):</b> Gán cho vị trí thứ <code>i</code> (từ trái sang phải, <code>i = 1, 2, ..., 8</code>) trọng số <span class="m-inline">wᵢ = 9 − i</span> (lần lượt là <code>8, 7, 6, 5, 4, 3, 2, 1</code>), và gọi <code>W</code> là tổng trọng số của tất cả các đồng xu đang Sấp (<code>1</code>). Xét một nước đi bất kỳ chọn đồng xu Sấp tại vị trí <code>i</code>:</p>
          <ul>
            <li>Nếu <code>i = 8</code>: đồng 8 đổi <code>1 → 0</code> ⇒ <span class="m-inline">ΔW = −w₈ = −1</span>.</li>
            <li>Nếu <code>1 ≤ i ≤ 7</code>: đồng <code>i</code> đổi <code>1 → 0</code> (giảm <span class="m-inline">wᵢ</span>). Ở vị trí <code>i + 1</code>, trường hợp làm <code>W</code> tăng nhiều nhất là đồng <code>i + 1</code> đang <code>0</code> được lật thành <code>1</code> (tăng <span class="m-inline">+w<sub>i+1</sub></span>); các khả năng khác (giữ nguyên hoặc lật <code>1 → 0</code>) làm tăng <code>0</code> hoặc giảm thêm. Do đó luôn có:</li>
          </ul>
          <div class="math-block">ΔW ≤ −wᵢ + w<sub>i+1</sub> = −(9 − i) + (8 − i) = −1</div>
          <p>Ban đầu chuỗi <code>1 0 1 0 1 0 1 0</code> có các đồng Sấp ở vị trí <code>1, 3, 5, 7</code> nên <span class="m-inline">W₀ = w₁ + w₃ + w₅ + w₇ = 8 + 6 + 4 + 2 = 20</span>. Khi kết thúc (<code>00000000</code>) có <span class="m-inline">W<sub>cuối</sub> = 0</span>. Vì mỗi bước giảm ít nhất <code>1</code> đơn vị và <code>W ≥ 0</code>, tổng số bước không thể vượt quá <b><code>20</code> bước</b>!</p>
          <p><b>Bước 2 (Chỉ ra chiến thuật tường minh đạt đúng <code>20</code> bước):</b> Ta dẫn từng bit <code>1</code> đi bộ sang phải ra khỏi ô 8 theo thứ tự <b>từ quân bên phải nhất đến quân bên trái nhất</b> để phía bên phải của nó luôn toàn số <code>0</code>:<br/>
          • Quân ở ô <code>7</code>: <code>(7→8)</code> rồi tắt ô <code>8</code> → tốn <b><code>2</code></b> bước.<br/>
          • Quân ở ô <code>5</code>: <code>(5→6→7→8)</code> rồi tắt ô <code>8</code> → tốn <b><code>4</code></b> bước.<br/>
          • Quân ở ô <code>3</code>: <code>(3→4→5→6→7→8)</code> rồi tắt ô <code>8</code> → tốn <b><code>6</code></b> bước.<br/>
          • Quân ở ô <code>1</code>: <code>(1→2→3→4→5→6→7→8)</code> rồi tắt ô <code>8</code> → tốn <b><code>8</code></b> bước.<br/>
          Tổng cộng thực hiện được chính xác <span class="m-inline">2 + 4 + 6 + 8 = <b>20 nước đi</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm Số Lần Tắt Cực Đại Tại Từng Cột <span class="m-inline">mᵢ</span> Bằng Quy Nạp Từ Trái Sang Phải):</b><br/>
          Gọi <span class="m-inline">mᵢ</span> là tổng số lần đồng xu ở vị trí <code>i</code> được chọn làm tâm nước đi (đổi từ <code>1 → 0</code>) trong suốt cả ván chơi (tổng số nước đi là <span class="m-inline">M = m₁ + m₂ + ··· + m₈</span>):<br/>
          • Tại vị trí <code>1</code> (ngoài cùng bên trái): không có đồng nào ở bên trái nó để lật nó trở lại thành <code>1</code>! Nó xuất phát là <code>1</code> nên chỉ có thể tắt tối đa <span class="m-inline">m₁ ≤ 1</span> lần.<br/>
          • Tại mọi vị trí <code>i + 1</code>: đồng xu này chỉ có thể chuyển từ <code>0 → 1</code> khi đồng ngay bên trái nó (vị trí <code>i</code>) thực hiện nước đi! Do đó tổng số lần nó có mặt ở trạng thái <code>1</code> để tắt không vượt quá <i>(giá trị ban đầu <span class="m-inline">b<sub>i+1</sub></span>) + (số lần đồng <code>i</code> tắt <span class="m-inline">mᵢ</span>)</i>: <span class="m-inline">m<sub>i+1</sub> ≤ b<sub>i+1</sub> + mᵢ</span>!<br/>
          Tính nối tiếp cho <code>b = [1, 0, 1, 0, 1, 0, 1, 0]</code>: <span class="m-inline">m₁ ≤ 1 ⇒ m₂ ≤ 1 ⇒ m₃ ≤ 2 ⇒ m₄ ≤ 2 ⇒ m₅ ≤ 3 ⇒ m₆ ≤ 3 ⇒ m₇ ≤ 4 ⇒ m₈ ≤ 4</span> ⇒ <span class="m-inline">M ≤ 1+1+2+2+3+3+4+4 = <b>20 nước</b></span> (và đạt dấu bằng khi dẫn quân từ phải qua trái)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy lớn nhất: Đoán nhầm số bước tối đa bằng giá trị nhị phân 10101010₂ = 170!</div>Nếu đề cho phép <i>"lật một đồng <code>1 → 0</code> và lật TẤT CẢ bao nhiêu đồng tùy ý ở phía bên phải nó"</i> thì mới đạt <code>170</code> bước (đếm lùi nhị phân từng đơn vị)! Còn ở đây mỗi lượt chỉ chạm được <b>1 đồng sát kề bên phải</b>, nên trọng số đúng là cấp số cộng <code>8..1</code> chứ không phải cấp số nhân <code>128..1</code>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>20 nước đi</b> (Đơn biến <span class="m-inline">W₀ = 8 + 6 + 4 + 2 = 20</span>, mỗi bước <code>ΔW ≤ −1</code>, đạt 20 khi dẫn từng quân 1 từ phải qua trái).`
      }
    },

    // ========================================================================
    // 214 (LỚP 7): GÓC TRÊN LƯỚI Ô VUÔNG & CẮT GHÉP CỐI XAY GIÓ (JJMO NHẬT BẢN)
    // ========================================================================
    {
      id: 214,
      grade: 7,
      code: 'Lớp 7 • Dạng 14',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'asia',
      contestYear: 2025,
      shortTitle: 'Góc Lưới Vuông 45° & Cối Xay Gió (JJMO Nhật)',
      title: 'Lớp 7 – Tinh Hoa Olympic THCS Nhật Bản (JJMO): Góc Ẩn 45° Trên Lưới Ô Vuông & Cắt Ghép Bánh Xe Cối Xay Gió',
      topic: 'Góc trên lưới ô vuông & Cắt ghép (JJMO Nhật)',
      exam: 'JJMO (Olympic Toán THCS Nhật Bản) & Kvantik',
      vizId: 'g7_jjmogrid',
      vizTitle: 'Lưới Ô Vuông 3×2 Nhật Bản: Nối Đường Phụ BC Biến Góc Lệch Thành Tam Giác Vuông Cân 45°!',
      vizGuideHtml: 'Bấm từng bước để bật đường nối bí mật <code>BC</code> và xoay khít hai tam giác vuông góc <code>1 × 2</code> bằng nhau chứng minh <code>BA = BC = √5</code> và <code>∠ABC = 90°</code>!',
      statementHtml: `
        <p><b>[Bài toán Lưới ô vuông kinh điển của Olympic Toán THCS Nhật Bản JJMO &amp; Tạp chí Kvantik]:</b><br/>
        Trên mặt giấy kẻ ô vuông đơn vị kích thước <b><code>3 × 2</code></b> (gồm 3 cột ngang × 2 hàng dọc, tọa độ các nút lưới từ <code>(0, 0)</code> đến <code>(3, 2)</code>), người ta đánh dấu 3 nút lưới: <b><code>A(0, 1)</code></b>, <b><code>B(2, 0)</code></b> và <b><code>C(3, 2)</code></b>.</p>
        <p><b>Câu hỏi:</b> Không sử dụng máy tính bỏ túi hay bảng lượng giác, hãy tìm số đo chính xác của góc <b><code>∠BAC</code></b> (theo đơn vị độ)!</p>
      `,
      answerPlaceholder: 'Nhập số đo góc ∠BAC (theo độ)...',
      acceptedAnswers: ['45', '45 do', '45 độ', '45°'],
      hints: [
        'Tia <code>AB</code> đi sang phải 2 ô, xuống 1 ô; tia <code>AC</code> đi sang phải 3 ô, lên 1 ô — hai góc riêng lẻ này đều là góc lẻ vô tỉ! Bí quyết của JJMO: hãy nối thêm đoạn thẳng thứ ba <b><code>BC</code></b> để khép kín tam giác <code>△ABC</code>!',
        'Quan sát hai tam giác vuông nằm ở rìa lưới tạo bởi cạnh <code>AB</code> (ngang <code>2</code>, đứng <code>1</code>) và cạnh <code>BC</code> (ngang <code>1</code>, đứng <code>2</code>): hai tam giác vuông này quan hệ thế nào với nhau?',
        'Cả hai đều là tam giác vuông có hai cạnh góc vuông <code>1</code> và <code>2</code> ⇒ Hai tam giác bằng nhau (<code>c.g.c</code>), suy ra <code>BA = BC</code> và tổng hai góc nhọn kề tại đỉnh <code>B</code> bằng <code>90°</code> ⇒ <code>∠ABC = 180° − 90° = 90°</code>! Một tam giác vừa vuông tại <code>B</code> vừa cân tại <code>B</code> thì góc ở đáy <code>∠BAC</code> bằng bao nhiêu độ?'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Nối đoạn <code>BC</code> và so sánh hai tam giác vuông góc lưới kích thước <code>2 × 1</code> (dưới <code>AB</code>) và <code>1 × 2</code> (dưới <code>BC</code>) ⇒ <code>△ABC</code> vuông cân tại <code>B</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Động cơ nối đoạn thẳng thứ ba trên lưới vuông:</b> Khi đề hỏi góc tạo bởi hai tia xiên trên lưới ô vuông mà từng góc với đường lưới không phải góc đặc biệt (<code>30°, 45°, 60°</code>), gần như chắc chắn <b>tam giác nối 3 đỉnh là một tam giác vuông cân hoặc tam giác đều ẩn mình</b>!</li>
          <li><b>Phép xoay <code>90°</code> trên lưới:</b> Đi <i>(ngang 2, xuống 1)</i> và đi <i>(ngang 1, lên 2)</i> chính là hai tam giác vuông <code>1 × 2</code> bằng hệt nhau được xoay vuông góc <code>90°</code>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy ước lượng bằng mắt hoặc chia đôi góc 45°!</div>Nhiều bạn nhìn tia <code>AB</code> dốc <code>1/2</code> liền đoán bừa góc với phương ngang là <code>22.5°</code> hay <code>30°</code> (thực tế <span class="m-inline">arctan(1/2) ≈ 26.565°</span> và <span class="m-inline">arctan(1/3) ≈ 18.435°</span> — cả hai đều là số lẻ phức tạp, nhưng tổng của chúng lại khít tuyệt đối <b><code>26.565° + 18.435° = 45°</code></b>!).`,
      mindsetHtml: `<p><b>Vẻ đẹp Hình học Sơ cấp Nhật Bản (JJMO &amp; Sangaku):</b> Truyền thống Toán học Nhật Bản đặc biệt ưa chuộng những chứng minh chỉ bằng một đường kẻ phụ làm hiện ra hai hình bằng nhau — giúp học sinh Lớp 7 chứng minh được công thức Euler <span class="m-inline">arctan(1/2) + arctan(1/3) = π/4</span> mà chưa cần học lượng giác!</p>`,
      finalAnswerHtml: `Đáp số: <b>45°</b> (Tam giác <code>△ABC</code> vuông cân tại <code>B</code> với <span class="m-inline">BA = BC = √5</span> và <span class="m-inline">AC = √10</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Hai tam giác vuông bằng nhau 1×2 ★',
          title: 'Thuần Hình học Lớp 7 (c.g.c + tổng ba góc tam giác) — Không cần cả Định lý Pythagore!',
          bodyHtml: `
            <p><b>Bước 1 (Nối đoạn phụ <code>BC</code> và xét hai tam giác vuông ở góc lưới):</b> Gọi <code>O(0, 0)</code> là góc dưới-trái và <code>D(3, 0)</code> là góc dưới-phải của khung lưới <code>3 × 2</code>. Xét hai tam giác vuông <code>△AOB</code> (vuông tại <code>O</code>, có <code>OA = 1, OB = 2</code>) và <code>△BDC</code> (vuông tại <code>D</code>, có <code>BD = 1, DC = 2</code>):</p>
            <ul>
              <li>Ta có <code>OA = BD = 1</code>, <code>∠AOB = ∠BDC = 90°</code>, và <code>OB = DC = 2</code> ⇒ <b><code>△AOB = △BDC (c.g.c)</code></b>!</li>
              <li>Suy ra hai cạnh huyền bằng nhau: <b><code>BA = BC</code></b> (tam giác <code>△ABC</code> cân tại <code>B</code>), đồng thời <span class="m-inline">∠ABO = ∠BCD</span>.</li>
            </ul>
            <p><b>Bước 2 (Chứng minh góc vuông <code>∠ABC = 90°</code>):</b> Trong tam giác vuông <code>△BDC</code>, hai góc nhọn phụ nhau: <span class="m-inline">∠CBD + ∠BCD = 90°</span>. Thay <span class="m-inline">∠BCD = ∠ABO</span> vào được <span class="m-inline">∠ABO + ∠CBD = 90°</span>. Vì ba điểm <code>O, B, D</code> thẳng hàng trên đáy dưới nên:</p>
            <div class="math-block">∠ABC = 180° − (∠ABO + ∠CBD) = 180° − 90° = 90°</div>
            <p><b>Bước 3:</b> Tam giác <code>△ABC</code> vừa vuông tại <code>B</code> vừa cân tại <code>B</code> nên <span class="m-inline">∠BAC = ∠BCA = ${frac('180° − 90°','2')} = <b>45°</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Định lý Pythagore Đảo & Diện tích',
          title: 'Tính bình phương 3 cạnh BA² = 5, BC² = 5, AC² = 10 trên lưới tọa độ',
          bodyHtml: `
            <p>Áp dụng Định lý Pythagore trên các tam giác vuông theo đường lưới cho 3 đoạn thẳng nối <code>A(0,1), B(2,0), C(3,2)</code>:</p>
            <ul>
              <li><span class="m-inline">AB² = 2² + 1² = 5</span>; &nbsp;&nbsp; <span class="m-inline">BC² = 1² + 2² = 5</span>; &nbsp;&nbsp; <span class="m-inline">AC² = 3² + 1² = 10</span>.</li>
            </ul>
            <p>Ta thấy đồng thời <span class="m-inline">AB = BC = √5</span> và <span class="m-inline">AB² + BC² = 5 + 5 = 10 = AC²</span>! Theo <b>Định lý Pythagore đảo</b>, tam giác <code>△ABC</code> vuông tại <code>B</code>; kết hợp <code>AB = BC</code> suy ra <code>△ABC</code> vuông cân tại <code>B</code> ⇒ <span class="m-inline">∠BAC = <b>45°</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Trừ diện tích khung chữ nhật 3×2',
          title: 'Kiểm chứng diện tích S(△ABC) = 2.5 = ½ · BA · BC khẳng định góc kẹp giữa bằng 90°',
          bodyHtml: `
            <p>Diện tích hình chữ nhật bao ngoài <code>3 × 2</code> là <code>6</code> ô vuông. Trừ đi 3 tam giác vuông ở 3 góc (<code>△AOB</code> diện tích <code>½×1×2 = 1</code>; <code>△BDC</code> diện tích <code>½×1×2 = 1</code>; tam giác góc trên-trái diện tích <code>½×3×1 = 1.5</code>), ta được diện tích <span class="m-inline">S(△ABC) = 6 − (1 + 1 + 1.5) = 2.5</span>. Mặt khác với hai cạnh <span class="m-inline">BA = BC = √5</span>, diện tích lớn nhất mà một tam giác có hai cạnh <code>√5, √5</code> có thể đạt được là khi hai cạnh đó vuông góc nhau: <span class="m-inline">½ × √5 × √5 = 2.5</span>! Dấu bằng xảy ra chứng tỏ <code>BA ⊥ BC</code> ⇒ <code>△ABC</code> vuông cân tại <code>B</code> ⇒ <span class="m-inline">∠BAC = <b>45°</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (JJMO Preliminary — Dải 3 Hình Vuông Nối Liền): Tính Tổng Ba Góc Đường Chéo ∠HAD + ∠HBD + ∠HCD',
        exam: 'JJMO Sơ Tuyển (Nhật Bản) & MOEMS',
        twistSummary: 'Hai con đường tuyệt đẹp gặp nhau: Cách 1 dùng Tam giác đồng dạng tỉ số 1 : √2 (△HCB ~ △ACH); Cách 2 ghép thêm hàng lưới bên dưới quy thẳng về Đề 1!',
        statementHtml: `
          <p>Xếp <b>3 hình vuông đơn vị</b> cạnh <code>1 cm</code> nối liền thành một dải ngang <code>1 × 3</code> trên cạnh đáy thẳng hàng <code>A – B – C – D</code> (với <code>AB = BC = CD = 1 cm</code>), phía trên cạnh <code>CD</code> có đỉnh góc phải-trên là <code>H</code> (<code>HD ⊥ AD</code> và <code>HD = 1 cm</code>). Từ đỉnh <code>H</code> nối ba tia xiên xuống <code>A, B, C</code>.</p>
          <p><b>Câu hỏi:</b> Tính tổng số đo của ba góc nhọn <b><code>∠HAD + ∠HBD + ∠HCD</code></b> (theo độ)!</p>
        `,
        answerPlaceholder: 'Nhập tổng số đo 3 góc (theo độ)...',
        acceptedAnswers: ['90', '90 do', '90 độ', '90°'],
        thinkingHtml: `
          <ol>
            <li><b>Tách riêng góc đặc biệt đã biết:</b> Trong hình vuông đơn vị cuối cùng, <code>HD = CD = 1</code> và <code>∠HDC = 90°</code> nên đường chéo tạo góc <b><code>∠HCD = 45°</code></b>. Ta chỉ còn phải tính tổng hai góc lẻ <code>∠HAD + ∠HBD</code>!</li>
            <li><b>Phát hiện cặp tam giác đồng dạng ẩn trên cạnh <span class="m-inline">CH = √2</span>:</b> Nhìn hai đoạn trên đáy tính từ điểm <code>C</code> sang trái: <code>CB = 1</code> và <code>CA = 2</code>, còn đoạn xiên <span class="m-inline">CH = √2</span> — con số <span class="m-inline">√2</span> chính là trung bình nhân giữa <code>1</code> và <code>2</code> (<span class="m-inline">1 / √2 = √2 / 2</span>)!</li>
          </ol>
        `,
        hints: [
          'Góc thứ ba <code>∠HCD</code> là góc đường chéo của hình vuông đơn vị <code>1 × 1</code> nên bằng ngay <code>45°</code>! Bây giờ làm sao tính tổng hai góc còn lại <code>∠HAD + ∠HBD</code>?',
          'Cách 1 (Ghép lưới): Đặt thêm một hàng 3 ô vuông xuống ngay phía dưới đáy <code>AD</code> để tạo khung lưới <code>3 × 2</code> giống Đề 1! Kẻ tia từ <code>A</code> đi xuống 1 ô và sang phải 2 ô tới <code>K</code>: góc dưới bằng đúng <code>∠HBD</code>, còn tổng hai góc tại <code>A</code> chính là góc <code>45°</code> của Đề 1!',
          'Cách 2 (Đồng dạng c.g.c không cần vẽ thêm lưới): Xét <code>△HCB</code> và <code>△ACH</code> có chung góc tù <code>∠HCA = 135°</code> và tỉ số <code>CB / CH = 1 / √2 = √2 / 2 = CH / CA</code> ⇒ <code>△HCB ~ △ACH</code> ⇒ <code>∠CHB = ∠HAD</code>, dùng góc ngoài tại <code>C</code> của <code>△HBC</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính góc <code>∠HCD</code> và đường chéo <code>CH</code>):</b> Tam giác <code>△HDC</code> vuông cân tại <code>D</code> (<code>HD = CD = 1 cm</code>) nên <span class="m-inline">∠HCD = 45°</span> và <span class="m-inline">CH = √(1² + 1²) = √2 cm</span>.</p>
          <p><b>Bước 2 (Chứng minh <code>△HCB ~ △ACH</code> để gộp hai góc nhọn):</b> Trên tia <code>DC</code> kéo dài sang trái có <code>CB = 1 cm</code> và <code>CA = 2 cm</code>. Xét hai tam giác <code>△HCB</code> và <code>△ACH</code>:</p>
          <div class="math-block">${frac('CB','CH')} = ${frac('1','√2')} &nbsp;&nbsp; và &nbsp;&nbsp; ${frac('CH','CA')} = ${frac('√2','2')} = ${frac('1','√2')} &nbsp;&nbsp; (kèm \text{ góc chung } ∠HCB = ∠ACH = 135°)</div>
          <p>Vậy <b><code>△HCB ~ △ACH (c.g.c)</code></b>, suy ra hai góc tương ứng bằng nhau: <span class="m-inline">∠CHB = ∠CAH = ∠HAD</span>.</p>
          <p><b>Bước 3 (Áp dụng Định lý Góc ngoài tại đỉnh <code>C</code> của <code>△HBC</code>):</b> Vì <code>D</code> nằm trên tia đối của tia <code>CB</code> nên <code>∠HCD</code> là góc ngoài tại đỉnh <code>C</code> của <code>△HBC</code>:</p>
          <div class="math-block">∠HAD + ∠HBD = ∠CHB + ∠HBC = ∠HCD = 45°</div>
          <p>Cộng cả ba góc lại: <span class="m-inline">(∠HAD + ∠HBD) + ∠HCD = 45° + 45° = <b>90°</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dựng Lưới Phản Chiếu <code>3 × 2</code> Đưa Trực Tiếp Về Tam Giác Vuông Cân Đề 1):</b><br/>
          • Đặt hệ tọa độ nút lưới: <code>A(0, 1), B(1, 1), C(2, 1), D(3, 1)</code> và <code>H(3, 2)</code>. Lấy thêm nút lưới <code>K(2, 0)</code> ở hàng dưới.<br/>
          • Tam giác vuông dưới <code>A</code> tới <code>K(2, 0)</code> có cạnh ngang <code>2</code>, cạnh đứng <code>1</code> — bằng hệt tam giác vuông <code>△BDH</code> (cạnh ngang <code>BD = 2</code>, cạnh đứng <code>DH = 1</code>)! Do đó góc hạ từ tia ngang <code>AD</code> xuống tia <code>AK</code> bằng đúng <span class="m-inline">∠KAD = ∠HBD</span>!<br/>
          • Khi đó tổng <span class="m-inline">∠HAD + ∠HBD = ∠HAD + ∠KAD = ∠HAK</span>. Mà ba nút <code>A(0,1), K(2,0), H(3,2)</code> chính là tam giác vuông cân tại <code>K</code> của Đề 1 (<span class="m-inline">KA = KH = √5, AH = √10</span>) nên <span class="m-inline">∠HAK = 45°</span>! Cộng thêm <span class="m-inline">∠HCD = 45°</span> ra ngay <b>90°</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy ghép sai thứ tự đỉnh đồng dạng △HCB ~ △AHC thay vì △ACH!</div>Khi lập tỉ số cạnh kề góc chung <code>∠C = 135°</code>: trong <code>△HCB</code> hai cạnh kề góc <code>C</code> là <code>CH = √2</code> và <code>CB = 1</code>; trong <code>△ACH</code> hai cạnh kề góc <code>C</code> là <code>CA = 2</code> và <code>CH = √2</code>, nên đỉnh <code>H</code> của tam giác nhỏ phải ứng với đỉnh <code>A</code> của tam giác lớn (<code>△HCB ~ △ACH</code>)!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>90°</b> (<span class="m-inline">∠HAD + ∠HBD = 45°</span> cộng với <span class="m-inline">∠HCD = 45°</span> bằng <code>90°</code>).`
      },
      exam3: {
        title: 'Đề 3 (JJMO & Chữ Thập Thụy Sĩ 1/5 Diện Tích): Hình Vuông Lõi Tạo Bởi 4 Đoạn Nối Đỉnh Tới Trung Điểm Cạnh',
        exam: 'JJMO Nhật Bản, Kangaroo & Toán Tuổi Thơ',
        isRecent2026: true,
        contestRegion: 'asia',
        contestYear: 2024,
        twistSummary: 'Phép cắt ghép không một dòng phương trình: Gập 4 mẩu tam giác nhô ra ở viền vào 4 hốc khuyết biến hình vuông lớn thành Chữ thập gồm đúng 5 hình vuông lõi bằng nhau!',
        statementHtml: `
          <p>Cho hình vuông <code>ABCD</code> có cạnh dài <b><code>10 cm</code></b>. Gọi <code>M, N, P, Q</code> theo thứ tự là <b>trung điểm</b> của các cạnh <code>AB, BC, CD, DA</code>. Nối 4 đoạn thẳng theo cùng chiều quay là <code>AN, BP, CQ, DM</code>; bốn đoạn thẳng này cắt nhau bao quanh một tứ giác nhỏ ở chính giữa hình vuông.</p>
          <p><b>Câu hỏi:</b> Chứng minh tứ giác nhỏ ở chính giữa là hình vuông và tính <b>diện tích</b> của nó (theo <code>cm²</code>)!</p>
        `,
        answerPlaceholder: 'Nhập diện tích hình vuông nhỏ ở giữa (theo cm²)...',
        acceptedAnswers: ['20', '20 cm2', '20 cm²'],
        thinkingHtml: `
          <ol>
            <li><b>Vì sao tứ giác ở giữa chắc chắn là hình vuông?</b> Phép quay <code>90°</code> quanh tâm của <code>ABCD</code> biến <code>A → B → C → D</code> và biến trung điểm <code>N → P → Q → M</code>, nên biến đường thẳng <code>AN → BP → CQ → DM</code>! Bốn đường lần lượt vuông góc từng cặp và cách tâm đều nhau ⇒ Miền giao ở giữa là một <b>hình vuông</b>!</li>
            <li><b>Phép cắt ghép "Chữ thập 5 ô vuông" (5-Square Cross Dissection):</b> Qua mỗi đỉnh <code>A, B, C, D</code> đều có một tam giác vuông nhỏ bị cắt rời ra mà cạnh huyền của nó bằng đúng nửa cạnh hình vuông (<code>5 cm</code>) — khớp khít để lắp sang hốc bên cạnh tạo thành đúng <code>5</code> hình vuông bằng hình vuông lõi!</li>
          </ol>
        `,
        hints: [
          'Diện tích cả hình vuông lớn <code>ABCD</code> là <code>10 × 10 = 100 cm²</code>. Do tính đối xứng quay <code>90°</code> quanh tâm, tứ giác lõi ở giữa chắc chắn là một hình vuông (gọi cạnh của nó là <code>s</code>, diện tích là <code>s²</code>).',
          'Cách cắt ghép trực quan: mỗi dải giữa hai đường song song (như <code>AN ∥ CQ</code> và <code>BP ∥ DM</code>) cắt 4 góc tạo ra 4 tam giác vuông nhỏ có cạnh huyền <code>AM = MB = 5 cm</code>. Khi xoay lắp mỗi tam giác nhỏ đó bù vào cạnh đối diện bên kia trung điểm, toàn bộ <code>ABCD</code> biến thành hình <b>Chữ thập gồm mấy hình vuông</b> kích thước <code>s × s</code>?',
          'Biến thành đúng <b>5 hình vuông bằng nhau</b> (1 ô ở tâm + 4 cánh Bắc, Nam, Đông, Tây)! Vậy diện tích ô ở tâm chỉ việc lấy <code>100 ÷ 5</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh tứ giác lõi là hình vuông bằng tính đối xứng &amp; góc phụ nhau):</b> Bốn tam giác vuông <code>△ABN, △BCP, △CDQ, △DAM</code> bằng nhau (<code>c.g.c</code>, hai cạnh góc vuông <code>10 cm</code> và <code>5 cm</code>) nên <span class="m-inline">∠BAN = ∠CBP</span>. Gọi <code>E = AN ∩ BP</code>: trong <code>△ABE</code> có <span class="m-inline">∠BAE + ∠ABE = ∠BAN + (90° − ∠CBP) = 90° ⇒ ∠AEB = 90°</span>. Tương tự cả 4 góc giao điểm đều vuông; kết hợp phép quay <code>90°</code> quanh tâm hình vuông bảo toàn cấu hình suy ra tứ giác lõi <code>EFGH</code> có 4 góc vuông và 4 cạnh bằng nhau (gọi cạnh là <code>s</code>) ⇒ là <b>hình vuông</b>!</p>
          <p><b>Bước 2 (Phép cắt ghép Chữ thập 5 ô vuông):</b> Gọi <code>H = AN ∩ DM</code>. Hai tam giác vuông <code>△AMH</code> (cạnh huyền <code>AM = 5</code>) và <code>△BNE</code> (hoặc tam giác bù qua trung điểm <code>M</code> là <code>△BMK</code> nếu kẻ từ <code>B</code> song song <code>DM</code>): chính xác hơn, hai tam giác vuông tại <code>H</code> và tại chân vuông góc từ <code>B</code> xuống <code>AN</code> (tại <code>E</code>) có <span class="m-inline">AM = MB = 5</span> và góc nhọn bằng nhau nên <code>△AMH</code> ghép khít với hình thang <code>MBEH</code> tạo thành đúng một hình vuông cạnh <code>s</code>! Thực hiện đồng thời ở cả 4 cạnh <code>AB, BC, CD, DA</code>, toàn bộ diện tích <code>100 cm²</code> của <code>ABCD</code> được cắt ghép không thừa không thiếu thành một <b>hình chữ thập gồm 5 hình vuông cạnh <code>s</code></b>:</p>
          <div class="math-block">5 · s² = S(ABCD) = 10² = 100 &nbsp;⇒&nbsp; s² = ${frac('100','5')} = <b>20 cm²</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tam Giác Đồng Dạng &amp; Định Lý Pythagore — Kiểm Chứng Độ Dài Từng Đoạn):</b><br/>
          • Trong tam giác vuông <code>△ABN</code> (<span class="m-inline">AB = 10, BN = 5</span>): cạnh huyền <span class="m-inline">AN = √(10² + 5²) = √125 = 5√5 cm</span>.<br/>
          • Gọi <code>E = AN ∩ BP</code> (<code>∠AEB = 90°</code>) và <code>H = AN ∩ DM</code> (<code>∠AHD = 90°</code>). Ta có <span class="m-inline">△AEB ~ △ABN (g.g)</span> với cạnh huyền <code>AB = 10</code> ứng với <code>AN = 5√5</code>:<br/>
          &nbsp;&nbsp;– <span class="m-inline">${frac('AE','AB')} = ${frac('AB','AN')} ⇒ AE = ${frac('10²','5√5')} = ${frac('20','√5')} = 4√5 cm</span>;<br/>
          &nbsp;&nbsp;– <span class="m-inline">${frac('BE','BN')} = ${frac('AB','AN')} ⇒ BE = ${frac('5 × 10','5√5')} = 2√5 cm</span> (và do đối xứng quay <code>90°</code> nên <span class="m-inline">AH = BE = 2√5 cm</span>!).<br/>
          • Trên đoạn <code>AN</code>, cạnh của hình vuông lõi là <span class="m-inline">s = EH = AE − AH = 4√5 − 2√5 = 2√5 cm</span> ⇒ Diện tích là <span class="m-inline">s² = (2√5)² = <b>20 cm²</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm tỉ lệ diện tích lõi bằng 1/4 (= 25 cm²) thay vì 1/5 (= 20 cm²)!</div>Vì thấy các trung điểm chia đôi cạnh (<code>1/2</code>), rất nhiều học sinh đoán nhầm diện tích hình vuông lõi bằng <code>(1/2)² = 1/4</code> hình vuông lớn (<code>25 cm²</code>)! Thực tế công thức tổng quát khi lấy điểm cách đỉnh <span class="m-inline">1/k</span> cạnh sẽ được khám phá trọn vẹn ở ngay Đề 4 tiếp theo!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>20 cm²</b> (Chữ thập 5 hình vuông bằng nhau: <code>100 ÷ 5 = 20 cm²</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — JJMO Final & PMWC): Bánh Xe Cối Xay Gió Chia Ba Cạnh (AM = BN = CP = DQ = 5 cm Trên Cạnh 15 cm)',
        exam: 'JJMO Final (Nhật Bản) & PMWC Hồng Kông',
        twistSummary: 'Tổng quát hóa Đề 3 lên tỉ số chia 1 : 3 trên hình vuông cạnh 15 cm: Khám phá công thức tổng quát (k − 1)² / (k² + 1) · L² cho diện tích đúng bằng 2/5 × 225 = 90 cm²!',
        statementHtml: `
          <p>Cho hình vuông <code>ABCD</code> có cạnh dài <b><code>15 cm</code></b>. Trên 4 cạnh <code>AB, BC, CD, DA</code> theo cùng một chiều quay, lấy lần lượt các điểm chia ba <code>M, N, P, Q</code> sao cho <b><code>AM = BN = CP = DQ = 5 cm</code></b> (bằng <span class="m-inline">${frac('1','3')}</span> cạnh hình vuông). Nối bốn đoạn thẳng <code>AN, BP, CQ, DM</code> cắt nhau tạo thành một hình vuông nhỏ ở chính giữa.</p>
          <p><b>Câu hỏi:</b> Tính diện tích của hình vuông nhỏ ở chính giữa đó (theo <code>cm²</code>)!</p>
        `,
        answerPlaceholder: 'Nhập diện tích hình vuông ở giữa (theo cm²)...',
        acceptedAnswers: ['90', '90 cm2', '90 cm²'],
        thinkingHtml: `
          <ol>
            <li><b>Nhận xét xu hướng khi điểm chia dịch gần về đỉnh góc:</b> Ở Đề 3 khi <code>BN = ½·BC</code> thì lõi chiếm <code>1/5</code>; bây giờ <code>BN = ⅓·BC</code> (các tia <code>AN, CQ</code> mở rộng xa nhau hơn; nếu <code>BN → 0</code> thì 4 tia trùng 4 cạnh nên lõi tiến tới toàn bộ hình vuông lớn!) ⇒ Diện tích lõi phải <b>lớn hơn <code>1/5</code></b>!</li>
            <li><b>Tính trực tiếp cạnh hình vuông lõi bằng hiệu hai hình chiếu trên tia <code>AN</code>:</b> Trong <code>△ABN</code> vuông tại <code>B</code> (<code>AB = 15, BN = 5</code>), đường vuông góc <code>BE ⊥ AN</code> cho <span class="m-inline">AE = AB² / AN</span> và do quay <code>90°</code> có <span class="m-inline">AH = BE = (AB·BN) / AN</span> ⇒ Cạnh lõi <span class="m-inline">s = AE − AH = AB(AB − BN) / AN</span>!</li>
          </ol>
        `,
        hints: [
          'Áp dụng Pythagore trong tam giác vuông <code>△ABN</code> (hai cạnh góc vuông <code>AB = 15 cm</code> và <code>BN = 5 cm</code>): <span class="m-inline">AN² = 15² + 5² = 225 + 25 = 250 ⇒ AN = 5√10 cm</span>!',
          'Gọi <code>E = AN ∩ BP</code> và <code>H = AN ∩ DM</code>. Giống hệt Đề 3, phép quay <code>90°</code> quanh tâm cho <code>BP ⊥ AN</code> tại <code>E</code>, <code>DM ⊥ AN</code> tại <code>H</code>, và <code>AH = BE</code>! Hãy dùng <code>△AEB ~ △ABN</code> để tính <code>AE</code> và <code>BE</code>!',
          'Ta có <code>AE = AB² / AN = 225 / (5√10) = 45 / √10</code> và <code>AH = BE = (AB × BN) / AN = 75 / (5√10) = 15 / √10</code>! Vậy cạnh hình vuông lõi là <code>s = AE − AH = 30 / √10</code> — bình phương lên ra ngay diện tích!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính cạnh huyền <code>AN</code> và xác nhận hình vuông lõi <code>EFGH</code>):</b> Phép quay <code>90°</code> quanh tâm hình vuông <code>ABCD</code> biến <code>A → B → C → D</code> và <code>N → P → Q → M</code> (do <code>BN = CP = DQ = AM = 5 cm</code>), nên biến 4 đường <code>AN → BP → CQ → DM</code> thành 2 cặp đường song song đôi một vuông góc cách đều tâm ⇒ Miền tứ giác ở giữa là hình vuông <code>EFGH</code> (với <code>E = AN ∩ BP</code>, <code>H = AN ∩ DM</code>). Trong <code>△ABN</code> vuông tại <code>B</code>:</p>
          <div class="math-block">AN = √(AB² + BN²) = √(15² + 5²) = √250 = 5√10 cm</div>
          <p><b>Bước 2 (Dùng tam giác đồng dạng tính cạnh lõi <code>s = EH = AE − AH</code>):</b> Vì <code>∠AEB = 90° = ∠ABN</code> và góc <code>∠BAE</code> chung nên <code>△AEB ~ △ABN (g.g)</code>:</p>
          <div class="math-block">AE = ${frac('AB²','AN')} = ${frac('225','5√10')} = ${frac('45','√10')} cm, &nbsp;&nbsp;&nbsp; BE = ${frac('AB · BN','AN')} = ${frac('15 × 5','5√10')} = ${frac('15','√10')} cm</div>
          <p>Mặt khác, trong tam giác vuông <code>△DAM</code> vuông tại <code>A</code> (<span class="m-inline">DA = 15, AM = 5, DM = 5√10</span>), vì <code>AN ⊥ DM</code> tại <code>H</code> nên <code>AH</code> chính là <b>đường cao hạ từ đỉnh góc vuông <code>A</code> xuống cạnh huyền <code>DM</code></b>! Áp dụng hệ thức diện tích cho <code>△DAM</code>:</p>
          <div class="math-block">AH · DM = DA · AM &nbsp;⇒&nbsp; AH = ${frac('15 × 5','5√10')} = ${frac('15','√10')} cm &nbsp;(= BE)</div>
          <p>Do <code>H</code> nằm giữa <code>A</code> và <code>E</code> trên tia <code>AN</code> (<span class="m-inline">${frac('15','√10')} &lt; ${frac('45','√10')}</span>), cạnh hình vuông lõi là:</p>
          <div class="math-block">s = EH = AE − AH = ${frac('45','√10')} − ${frac('15','√10')} = ${frac('30','√10')} cm &nbsp;⇒&nbsp; S<sub>lõi</sub> = s² = ${frac('900','10')} = <b>90 cm²</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phát Hiện Hình Bình Hành <code>ANCQ</code> — Giải Gọn Trong 3 Dòng!):</b><br/>
          • Trên hai cạnh đối diện song song <code>AD</code> và <code>BC</code> của hình vuông <code>ABCD</code> cạnh <code>15 cm</code>, ta có <span class="m-inline">AQ = AD − DQ = 15 − 5 = 10 cm</span> và <span class="m-inline">NC = BC − BN = 15 − 5 = 10 cm</span>. Vì <code>AQ = NC = 10 cm</code> và <code>AQ ∥ NC</code> nên tứ giác <b><code>ANCQ</code> là một HÌNH BÌNH HÀNH</b>!<br/>
          • Diện tích hình bình hành <code>ANCQ</code> tính theo đáy <code>AQ = 10 cm</code> và chiều cao <code>AB = 15 cm</code> là: <span class="m-inline">S(ANCQ) = 10 × 15 = 150 cm²</span>.<br/>
          • Mặt khác, tính diện tích chính hình bình hành <code>ANCQ</code> đó theo đáy xiên <span class="m-inline">AN = 5√10 cm</span> và khoảng cách vuông góc <code>s</code> giữa hai cạnh song song <code>AN, CQ</code> (chính là cạnh hình vuông lõi!): <span class="m-inline">s × AN = 150 ⇒ s = ${frac('150','5√10')} = ${frac('30','√10')} cm</span> ⇒ Diện tích hình vuông lõi <span class="m-inline">s² = ${frac('900','10')} = <b>90 cm²</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Tuyệt chiêu Hình bình hành ANCQ giải mọi tỉ số 1/k trong 5 giây!</div>Nhìn Cách 2: với hình vuông cạnh <code>L</code> và điểm chia <span class="m-inline">BN = L/k</span>, hình bình hành <code>ANCQ</code> luôn có đáy <span class="m-inline">AQ = NC = (1 − 1/k)L</span>, diện tích <span class="m-inline">(1 − 1/k)L²</span>, và cạnh bên <span class="m-inline">AN = L√(1 + 1/k²)</span> ⇒ Diện tích hình vuông lõi luôn bằng <span class="m-inline">s² = ${frac('(k − 1)²','k² + 1')} · L²</span>! Kiểm tra: <code>k = 2</code> (Đề 3) cho <code>1/5 · L²</code>; <code>k = 3</code> (Đề 4) cho <code>4/10 · L² = 2/5 × 225 = 90 cm²</code>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>90 cm²</b> (Hình bình hành <code>ANCQ</code> có diện tích <code>10 × 15 = 150 = s × 5√10 ⇒ s² = 90 cm²</code>).`
      }
    },

    // ========================================================================
    // 215 (LỚP 7): KHÁM PHÁ QUY LUẬT ĐA TẦNG (CEMC WATERLOO FRYER & AIMO ÚC)
    // ========================================================================
    {
      id: 215,
      grade: 7,
      code: 'Lớp 7 • Dạng 15',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      shortTitle: 'Khám Phá Đa Tầng Tổ Ong & Tháp Lẻ (Fryer)',
      title: 'Lớp 7 – Phong Cách Tự Luận Dẫn Dắt Waterloo Fryer & AIMO: Lát Tổ Ong Lục Giác Tâm & Song Ánh Vỏ Lập Phương 3D',
      topic: 'Quy luật đa tầng & Song ánh 3D (Waterloo Fryer)',
      exam: 'CEMC Waterloo Fryer (Canada) & AIMO Investigation (Úc)',
      vizId: 'g7_fryerhex',
      vizTitle: 'Tổ Ong Lục Giác Tâm Vòng 0..10 ⇄ Phép Chiếu Vỏ Góc Khối Lập Phương (n+1)³ − n³',
      vizGuideHtml: 'Kéo thanh trượt số vòng <code>n</code> từ <code>0</code> đến <code>10</code> và bật nút <b>🧊 Góc nhìn Vỏ Lập phương 3D</b> để thấy tổ ong phẳng chính là vỏ bọc 3 mặt ngoài của khối lập phương <code>11³ − 10³ = 331</code>!',
      statementHtml: `
        <p><b>[Phong cách đề thi Tự luận dẫn dắt nhiều ý — CEMC Waterloo Fryer (Canada) &amp; AIMO (Úc)]:</b><br/>
        Một nghệ nhân lát sàn bằng các viên gạch hình <b>lục giác đều</b> bằng nhau theo từng vòng đồng tâm:</p>
        <ul>
          <li><b>Vòng 0 (Tâm):</b> đặt <code>1</code> viên gạch màu vàng ở chính giữa.</li>
          <li><b>Vòng 1:</b> ghép khít <code>6</code> viên gạch bao quanh Vòng 0 (tổng cộng có <code>1 + 6 = 7</code> viên).</li>
          <li><b>Vòng 2:</b> ghép khít <code>12</code> viên gạch bao quanh Vòng 1 (tổng cộng có <code>7 + 12 = 19</code> viên); và cứ tiếp tục như vậy, mỗi Vòng thứ <code>k</code> (<code>k ≥ 1</code>) cần nhiều hơn vòng ngay trước nó đúng <code>6</code> viên gạch (tức Vòng <code>k</code> có <code>6k</code> viên).</li>
        </ul>
        <p><b>Câu hỏi:</b> Để lát hoàn chỉnh sàn nhà từ Vòng 0 ra tới hết <b>Vòng 10</b>, nghệ nhân cần dùng tất cả <b>bao nhiêu viên gạch</b> lục giác?</p>
      `,
      answerPlaceholder: 'Nhập tổng số viên gạch từ Vòng 0 đến hết Vòng 10...',
      acceptedAnswers: ['331', '331 vien', '331 viên'],
      hints: [
        'Ý (a) dẫn dắt: Viết biểu thức tổng số viên gạch sau <code>n</code> vòng bằng cách giữ riêng viên tâm <code>1</code> và đặt thừa số chung <code>6</code> ra ngoài các vòng từ <code>1</code> đến <code>n</code>!',
        'Ý (b) lập công thức: <code>H(n) = 1 + 6 × (1 + 2 + 3 + ··· + n)</code>! Áp dụng công thức ghép cặp Gauss <code>1 + 2 + ··· + n = n(n + 1)/2</code> thì <code>H(n)</code> rút gọn thành đa thức bậc hai nào?',
        '<code>H(n) = 1 + 3n(n + 1) = 3n² + 3n + 1</code>! Nhận ra <code>3n² + 3n + 1</code> chính là hiệu hai lập phương <code>(n + 1)³ − n³</code>! Hãy thay <code>n = 10</code> vào để ra ngay đáp số!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Tổng số viên gạch là <code>1 + 6(1 + 2 + ··· + 10)</code> — đồng thời trùng khít hằng đẳng thức vỏ khối lập phương <code>11³ − 10³</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Phương pháp Dẫn dắt 3 nấc của đề thi Waterloo Fryer:</b> Luôn kiểm tra công thức tổng quát tại các mốc nhỏ đã biết trong đề (<code>n = 0 → 1</code>; <code>n = 1 → 7</code>; <code>n = 2 → 19</code>) trước khi thay <code>n = 10</code> — thói quen này triệt tiêu 100% lỗi lệch chỉ số <code>n</code> với <code>n − 1</code>!</li>
          <li><b>Kết nối Đại số – Hình học không gian bất ngờ:</b> Biểu thức <span class="m-inline">1 + 3n(n + 1) = 3n² + 3n + 1 = (n + 1)³ − n³</span> cho thấy toàn bộ tổ ong phẳng <code>n</code> vòng có thể dựng lên không gian thành đúng lớp vỏ 3 mặt (Trên, Trước, Phải) của khối lập phương cạnh <code>n + 1</code>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai bẫy hay gặp: Quên cộng viên gạch tâm "+ 1" (ra 330), hoặc đếm nhầm Vòng 10 chỉ tới k = 9!</div>Đề bài đánh số viên tâm là <b>Vòng 0</b>, vòng tiếp theo là <b>Vòng 1</b> (<code>6</code> viên), ..., nên lát hết <b>Vòng 10</b> phải cộng đủ từ <code>6×1</code> đến <code>6×10</code> VÀ cộng thêm <code>1</code> viên ở Vòng 0!`,
      mindsetHtml: `<p><b>Số Lục giác Tâm (Centered Hexagonal Numbers):</b> Dãy số <code>1, 7, 19, 37, 61, 91, 127, 169, 217, 271, 331</code> xuất hiện khắp nơi từ cấu trúc tổ ong tự nhiên, mạng ăng-ten trạm phát sóng di động 5G (Cellular Hexagonal Grid) cho tới đồ họa isometric 3D trong lập trình game!</p>`,
      finalAnswerHtml: `Đáp số: <b>331 viên gạch</b> (<span class="m-inline">1 + 6 × 55 = 331 = 11³ − 10³</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Đặt nhân tử chung 6 & Tổng Gauss ★',
          title: 'Tách viên tâm Vòng 0 và cộng cấp số cộng 6(1 + 2 + ... + 10)',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh vì sao Vòng thứ <code>k</code> luôn có <code>6k</code> viên gạch):</b> Toàn bộ tổ ong đến Vòng <code>k</code> tạo thành một lục giác đều lớn có <code>6</code> cạnh, mỗi cạnh gồm <span class="m-inline">k + 1</span> viên gạch. Trên viền ngoài cùng (Vòng <code>k</code>), nếu cộng <span class="m-inline">6(k + 1)</span> viên trên 6 cạnh thì <code>6</code> viên ở 6 đỉnh góc bị đếm lặp 2 lần, nên số viên của riêng Vòng <code>k</code> là <span class="m-inline">6(k + 1) − 6 = 6k</span> viên (đúng với mọi <code>k ≥ 1</code>).</p>
            <p><b>Bước 2 (Tính tổng từ Vòng 0 đến Vòng 10):</b></p>
            <div class="math-block">H(10) = 1 + (6×1 + 6×2 + ··· + 6×10) = 1 + 6 × ${frac('10 × 11','2')} = 1 + 6 × 55 = <b>331 viên gạch</b></div>
          `
        },
        {
          tab: 'Cách 2: Song ánh Vỏ Lập Phương (n+1)³ − n³',
          title: 'Nhìn tổ ong 2D như hình chiếu trục đo 3D của lớp vỏ khối lập phương 11×11×11 bọc ngoài 10×10×10!',
          bodyHtml: `
            <p>Từ công thức tổng quát <span class="m-inline">H(n) = 1 + 6 · ${frac('n(n + 1)','2')} = 3n² + 3n + 1</span>, nhận xét hằng đẳng thức lập phương:</p>
            <div class="math-block">(n + 1)³ − n³ = (n³ + 3n² + 3n + 1) − n³ = 3n² + 3n + 1 = H(n)</div>
            <p><b>Ý nghĩa hình học 3D tuyệt đẹp:</b> Xét khối lập phương lớn gồm <span class="m-inline">11 × 11 × 11 = 1331</span> khối lập phương nhỏ đơn vị, rồi rút bỏ khối <span class="m-inline">10 × 10 × 10 = 1000</span> ở góc khuất phía sau-dưới-trái: phần vỏ lộ ra gồm đúng 1 khối đỉnh góc (Vòng 0 = <code>1</code>) + 3 thanh cạnh dài 10 + 3 mặt vuông <code>10 × 10</code> — khi nhìn xiên theo đường chéo chính, mỗi khối đơn vị của lớp vỏ hiện ra thành đúng 1 hình lục giác đều của tổ ong 10 vòng! Vậy <span class="m-inline">H(10) = 11³ − 10³ = 1331 − 1000 = <b>331 viên</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Chia tổ ong thành 3 Hình thoi 10×11 + 1',
          title: 'Cắt hình lục giác lớn thành 1 viên tâm và 3 hình bình hành bằng nhau quay 120°',
          bodyHtml: `
            <p>Bỏ riêng <code>1</code> viên gạch tâm ở giữa ra, toàn bộ các viên gạch còn lại từ Vòng 1 đến Vòng <code>n</code> có thể chia đối xứng theo 3 góc <code>120°</code> thành <b>3 mảng hình thoi/hình bình hành bằng hệt nhau</b>, mỗi mảng có kích thước <code>n</code> hàng × <code>(n + 1)</code> cột (gồm <span class="m-inline">n(n + 1)</span> viên)!</p>
            <p>Với <code>n = 10</code>: mỗi mảng hình bình hành có <span class="m-inline">10 × 11 = 110</span> viên ⇒ Tổng cả sàn tổ ong là <span class="m-inline">1 + 3 × 110 = <b>331 viên</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (CEMC Waterloo Fryer — Tháp Tam Giác Số Lẻ): Chứng Minh Tổng Các Số Trên Dòng Thứ 10 Đúng Bằng 10³!',
        exam: 'CEMC Waterloo Fryer (Canada) & Nicomachus Theorem',
        twistSummary: 'Khám phá định lý cổ đại của Nicomachus qua đề thi Waterloo Fryer: Xếp liên tiếp các số lẻ thành tháp tam giác thì tổng dòng thứ n luôn bằng n³!',
        statementHtml: `
          <p>Người ta viết liên tiếp dãy các số nguyên dương lẻ <code>1, 3, 5, 7, 9, 11, ...</code> thành một tháp tam giác (Dòng 1 có 1 số, Dòng 2 có 2 số, Dòng 3 có 3 số, ..., Dòng thứ <code>n</code> có đúng <code>n</code> số lẻ):</p>
          <div class="math-block">Dòng 1: &nbsp; 1<br/>Dòng 2: &nbsp; 3, &nbsp; 5<br/>Dòng 3: &nbsp; 7, &nbsp; 9, &nbsp; 11<br/>Dòng 4: &nbsp; 13, &nbsp; 15, &nbsp; 17, &nbsp; 19</div>
          <p><b>Câu hỏi:</b> Tính tổng của tất cả <code>10</code> số lẻ nằm trên <b>Dòng thứ 10</b> của tháp!</p>
        `,
        answerPlaceholder: 'Nhập tổng các số lẻ trên Dòng thứ 10...',
        acceptedAnswers: ['1000'],
        thinkingHtml: `
          <ol>
            <li><b>Bước (a) Khám phá quy luật từ 4 dòng đầu:</b> Dòng 1: <code>1 = 1³</code>; Dòng 2: <code>3 + 5 = 8 = 2³</code>; Dòng 3: <code>7 + 9 + 11 = 27 = 3³</code>; Dòng 4: <code>13 + 15 + 17 + 19 = 64 = 4³</code>!</li>
            <li><b>Bước (b) Chứng minh chặt chẽ (không được đoán suông!):</b> Đếm xem phía trên Dòng <code>n</code> đã tiêu tốn bao nhiêu số lẻ (<span class="m-inline">1 + 2 + ··· + (n − 1) = n(n−1)/2</span> số) để tìm chính xác số đầu tiên và số cuối cùng của Dòng <code>n</code>!</li>
          </ol>
        `,
        hints: [
          'Cộng thử 4 dòng trên đề bài: Dòng 1 = <code>1</code>, Dòng 2 = <code>8</code>, Dòng 3 = <code>27</code>, Dòng 4 = <code>64</code> — bạn nhận ra ngay dãy lập phương <code>n³</code>! Nhưng hãy tự chứng minh vì sao Dòng 10 chắc chắn bằng <code>10³</code>!',
          'Phía trên Dòng 10 (từ Dòng 1 đến Dòng 9) có tất cả <code>1 + 2 + ··· + 9 = 9 × 10 / 2 = 45</code> số lẻ! Vậy Dòng 10 bắt đầu từ số lẻ thứ <code>46</code> và kết thúc ở số lẻ thứ <code>55</code>!',
          'Số lẻ thứ <code>k</code> có công thức <code>2k − 1</code>: vậy số đầu Dòng 10 là <code>2×46 − 1 = 91</code> và số cuối Dòng 10 là <code>2×55 − 1 = 109</code>. Lấy trung bình cộng hai đầu nhân với <code>10</code> số hạng!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Xác định vị trí thứ tự các số lẻ trên Dòng thứ <code>n</code>):</b> Tổng số các số lẻ nằm ở <code>n − 1</code> dòng phía trên Dòng <code>n</code> là <span class="m-inline">A = 1 + 2 + ··· + (n − 1) = ${frac('n(n − 1)','2')}</span> số. Do đó Dòng thứ <code>n</code> gồm <code>n</code> số lẻ liên tiếp từ số lẻ thứ <span class="m-inline">A + 1</span> đến số lẻ thứ <span class="m-inline">B = A + n = ${frac('n(n + 1)','2')}</span>.</p>
          <p><b>Bước 2 (Tìm số đầu, số cuối &amp; chứng minh tổng Dòng <code>n</code> luôn bằng <code>n³</code>):</b> Vì số lẻ thứ <code>k</code> là <span class="m-inline">2k − 1</span>:<br/>
          • Số đầu Dòng <code>n</code>: <span class="m-inline">u<sub>đầu</sub> = 2(A + 1) − 1 = 2A + 1 = n(n − 1) + 1 = n² − n + 1</span>.<br/>
          • Số cuối Dòng <code>n</code>: <span class="m-inline">u<sub>cuối</sub> = 2B − 1 = n(n + 1) − 1 = n² + n − 1</span>.<br/>
          Trung bình cộng của dãy cách đều trên Dòng <code>n</code> đúng bằng <span class="m-inline">${frac('(n² − n + 1) + (n² + n − 1)','2')} = n²</span>! Nhân với <code>n</code> số hạng trên dòng được tổng Dòng <code>n</code> là <span class="m-inline">n × n² = n³</span>.</p>
          <p><b>Bước 3:</b> Thay <code>n = 10</code> (dãy <code>91, 93, ..., 109</code>): tổng Dòng 10 bằng <span class="m-inline">10³ = <b>1000</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng Tính Chất Tổng <code>K</code> Số Lẻ Đầu Tiên Bằng <code>K²</code> — Chứng Minh 2 Dòng Tuyệt Đẹp!):</b><br/>
          • Ta đã biết tổng của <code>K</code> số nguyên dương lẻ đầu tiên luôn bằng <span class="m-inline">1 + 3 + ··· + (2K − 1) = K²</span>.<br/>
          • Tính hết Dòng <code>10</code> có <span class="m-inline">B = 1 + 2 + ··· + 10 = 55</span> số lẻ (tổng từ đỉnh xuống hết Dòng 10 là <span class="m-inline">55²</span>); tính hết Dòng <code>9</code> có <span class="m-inline">A = 1 + 2 + ··· + 9 = 45</span> số lẻ (tổng 9 dòng đầu là <span class="m-inline">45²</span>).<br/>
          • Lấy hiệu hai bình phương ra ngay riêng Dòng 10: <span class="m-inline">55² − 45² = (55 − 45)(55 + 45) = 10 × 100 = <b>1000</b></span>! <i>(Hệ quả: Cộng các dòng từ 1 đến n cho luôn công thức <span class="m-inline">1³ + 2³ + ··· + n³ = [n(n+1)/2]²</span>!).</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy sai công thức số lẻ thứ k (viết nhầm 2k + 1 thay vì 2k − 1)!</div>Số lẻ thứ nhất (<code>k = 1</code>) là <code>1 = 2(1) − 1</code>! Nếu dùng nhầm <code>2k + 1</code> thì số đầu Dòng 10 bị vọt thành <code>2(46) + 1 = 93</code> (lệch thêm <code>+2 × 10 = +20</code> đơn vị!).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>1000</b> (Dãy 10 số lẻ <code>91 + 93 + ··· + 109 = 10³ = 1000</code>).`
      },
      exam3: {
        title: 'Đề 3 (AIMO Investigation Úc & AoPS): Tính Tổng Toàn Bộ 100 Ô Số Trong Bảng Nhân Cửu Chương 10×10',
        exam: 'AIMO (Úc) & AoPS Counting',
        isRecent2026: true,
        contestRegion: 'asia',
        contestYear: 2025,
        twistSummary: 'Phân tích nhân tử hai chiều (∑ i)(∑ j) = 55² = 3025 đối chiếu với phép bóc 10 đường viền chữ L chứng minh trực quan 1³ + 2³ + ··· + 10³ = (1 + 2 + ··· + 10)²!',
        statementHtml: `
          <p>Xét một bảng ô vuông kích thước <b><code>10 × 10</code></b> gồm <code>100</code> ô (các hàng đánh số <code>i = 1..10</code>, các cột đánh số <code>j = 1..10</code>). Tại mỗi ô nằm ở Hàng <code>i</code> và Cột <code>j</code>, người ta điền tích <b><code>i × j</code></b> (bảng nhân mở rộng tới 10).</p>
          <p><b>Câu hỏi:</b> Không cộng thủ công 100 ô, hãy tính <b>tổng của tất cả <code>100</code> con số</b> được viết trong bảng!</p>
        `,
        answerPlaceholder: 'Nhập tổng của 100 con số trong bảng nhân 10×10...',
        acceptedAnswers: ['3025'],
        thinkingHtml: `
          <ol>
            <li><b>Đặt nhân tử chung theo từng Hàng rồi gộp cả 10 Hàng:</b> Hàng thứ <code>i</code> gồm <code>i×1 + i×2 + ··· + i×10 = i × (1 + 2 + ··· + 10) = 55·i</code>!</li>
            <li><b>Góc nhìn hình học "Bóc 10 lớp viền chữ L":</b> Nếu không cộng theo hàng ngang mà cộng theo 10 viền chữ L ngược bọc từ góc <code>(1,1)</code> ra góc <code>(10,10)</code>, viền thứ <code>k</code> có tổng đúng bằng <span class="m-inline">k³</span>!</li>
          </ol>
        `,
        hints: [
          'Hãy tính tổng các số trên <b>Hàng 1</b>: <code>1 + 2 + ··· + 10 = 55</code>. Bây giờ nhìn sang <b>Hàng 2</b>: <code>2 + 4 + ··· + 20 = 2 × (1 + 2 + ··· + 10) = 2 × 55</code>!',
          'Tổng quát, Hàng thứ <code>i</code> có tổng là <code>i × 55</code>! Khi cộng tất cả 10 hàng từ <code>i = 1</code> đến <code>i = 10</code>, ta đặt được nhân tử chung <code>55</code> ra ngoài như thế nào?',
          'Tổng cả bảng = <code>(1 + 2 + ··· + 10) × 55 = 55 × 55 = 55²</code>! (Mẹo tính bình phương số tận cùng bằng 5: lấy <code>5 × 6 = 30</code> rồi ghép đuôi <code>25</code>!).'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng trên từng hàng thứ <code>i</code> bằng tính chất phân phối):</b> Đặt <span class="m-inline">T = 1 + 2 + ··· + 10 = ${frac('10 × 11','2')} = 55</span>. Trên hàng thứ <code>i</code> (<code>1 ≤ i ≤ 10</code>), các số trong 10 ô có tổng là:</p>
          <div class="math-block">Hᵢ = i·1 + i·2 + ··· + i·10 = i · (1 + 2 + ··· + 10) = 55 · i</div>
          <p><b>Bước 2 (Cộng tổng cả 10 hàng lại):</b></p>
          <div class="math-block">S = H₁ + H₂ + ··· + H₁₀ = 55 · (1 + 2 + ··· + 10) = 55 × 55 = 55² = <b>3025</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng Theo 10 Viền Chữ L — Chứng Minh Hình Học <span class="m-inline">1³ + 2³ + ··· + 10³ = 55²</span>!):</b><br/>
          Phân hoạch bảng <code>10 × 10</code> thành 10 viền chữ L ngược rời nhau, trong đó viền thứ <code>k</code> (<code>k = 1..10</code>) gồm ô góc chéo <code>(k, k)</code> ghép với cánh ngang <code>(k, 1..k−1)</code> và cánh dọc <code>(1..k−1, k)</code>:<br/>
          • Tổng các số trên riêng viền chữ L thứ <code>k</code> là:<br/>
          <span class="m-inline">Lₖ = k·(1 + 2 + ··· + (k−1)) + (1 + 2 + ··· + (k−1))·k + k² = 2k · ${frac('(k−1)k','2')} + k² = k²(k − 1) + k² = k³</span>!<br/>
          • Vậy tổng cả bảng cũng chính là <span class="m-inline">1³ + 2³ + ··· + 10³</span> — và bằng đúng diện tích hình vuông cạnh <code>1 + 2 + ··· + 10 = 55</code> ở Cách 1: <span class="m-inline">55² = <b>3025</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm trùng đường chéo nếu lấy Tổng Hàng + Tổng Cột!</div>Tổng 10 hàng đã phủ kín 100% cả 100 ô của bảng (<code>= 3025</code>)! Một số bạn tính tổng 10 hàng rồi lại cộng thêm tổng 10 cột nữa là đếm gấp đôi toàn bộ bảng!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>3025</b> (<span class="m-inline">(1 + 2 + ··· + 10)² = 55² = 3025</span>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Waterloo Fryer): Đếm Số Que Diêm Dựng Tháp Lưới Tam Giác Đều 8 Tầng Theo 3 Phương Song Song',
        exam: 'CEMC Waterloo Fryer (Canada) & UKMT IMC',
        twistSummary: 'Đếm từng ô tam giác dễ đếm trùng cạnh chung ở giữa — nhưng phân loại toàn bộ que diêm theo 3 phương song song (Ngang, Xiên Trái, Xiên Phải) cho đáp số ngay trong 1 phép nhân!',
        statementHtml: `
          <p>Dùng các que diêm bằng nhau (mỗi que dài <code>1</code> đơn vị) để xếp khít một tháp hình tam giác đều lớn cạnh <b><code>8</code> đơn vị</b> được chia lưới bên trong thành các tam giác đều nhỏ cạnh <code>1</code> đơn vị (Tầng 1 trên đỉnh có <code>1</code> tam giác nhỏ gồm <code>3</code> que diêm; ghép thêm Tầng 2 bên dưới thành tam giác lớn cạnh <code>2</code> gồm <code>9</code> que diêm; ghép thêm Tầng 3 thành tam giác lớn cạnh <code>3</code> gồm <code>18</code> que diêm, ...; hai tam giác nhỏ kề cạnh dùng chung đúng 1 que diêm ở ranh giới).</p>
          <p><b>Câu hỏi:</b> Cần tất cả <b>bao nhiêu que diêm</b> để xếp hoàn chỉnh tháp lưới <b><code>8</code> tầng</b> đó?</p>
        `,
        answerPlaceholder: 'Nhập tổng số que diêm của tháp 8 tầng...',
        acceptedAnswers: ['108', '108 que', '108 que diem'],
        thinkingHtml: `
          <ol>
            <li><b>Cách 1 — Đếm theo từng hướng que diêm (3 phương đối xứng <code>120°</code>):</b> Mọi que diêm trong tháp chỉ nằm theo đúng <b>1 trong 3 hướng</b>: <i>Ngang</i>, <i>Xiên song song cạnh Trái</i>, hoặc <i>Xiên song song cạnh Phải</i>! Do tam giác đều đối xứng quay <code>120°</code> nên số que diêm ở cả 3 hướng bằng hệt nhau!</li>
            <li><b>Cách 2 — Đếm số que lắp thêm khi mở thêm Tầng thứ <code>k</code>:</b> Mỗi ô tam giác xuôi ở Tầng <code>k</code> (có <code>k</code> tam giác xuôi!) chỉ cần lắp thêm đúng <code>3</code> que mới (2 que bên + 1 que đáy), còn các tam giác ngược xen ở giữa tự động khép kín không tốn thêm que nào!</li>
          </ol>
        `,
        hints: [
          'Đừng đếm <code>64</code> tam giác nhỏ nhân 3 rồi trừ cạnh chung (rất dễ nhầm cạnh biên và cạnh trong)! Hãy chỉ đếm riêng các que diêm nằm <b>NGANG</b> từ đỉnh xuống đáy của tháp 8 tầng!',
          'Đếm các que nằm ngang: đáy Tầng 1 có <code>1</code> que ngang; đáy Tầng 2 có <code>2</code> que ngang; đáy Tầng 3 có <code>3</code> que ngang; ..., đáy Tầng 8 có <code>8</code> que ngang ⇒ Tổng số que nằm ngang là <code>1 + 2 + ··· + 8 = 36</code> que!',
          'Khi xoay cả tháp tam giác đều một góc <code>120°</code>, các que nằm ngang biến thành các que xiên trái, rồi xoay tiếp <code>120°</code> biến thành các que xiên phải ⇒ Cả 3 hướng đều có đúng <code>36</code> que! Nhân 3 là xong!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Phân hoạch toàn bộ que diêm thành 3 họ theo hướng song song với 3 cạnh tam giác lớn):</b> Mỗi que diêm đơn vị trong tháp thuộc duy nhất một trong 3 họ rời nhau: <i>(1) Họ nằm ngang</i> (song song đáy dưới), <i>(2) Họ xiên trái</i> (song song cạnh bên trái), và <i>(3) Họ xiên phải</i> (song song cạnh bên phải).</p>
          <p><b>Bước 2 (Đếm họ que diêm nằm ngang &amp; nhân 3 theo tính đối xứng quay <code>120°</code>):</b> Trong tháp <code>8</code> tầng có 8 đường thẳng ngang từ đáy Tầng 1 xuống đáy Tầng 8, độ dài lần lượt là <code>1, 2, 3, ..., 8</code> que diêm:</p>
          <div class="math-block">Q<sub>ngang</sub> = 1 + 2 + 3 + ··· + 8 = ${frac('8 × 9','2')} = 36 \text{ que diêm}</div>
          <p>Phép quay <code>120°</code> quanh trọng tâm bảo toàn trọn vẹn tháp tam giác đều và hoán vị vòng quanh 3 họ que diêm, nên <span class="m-inline">Q<sub>xiên trái</sub> = Q<sub>xiên phải</sub> = Q<sub>ngang</sub> = 36</span>. Vậy tổng số que diêm cần dùng là: <span class="m-inline">3 × 36 = <b>108 que diêm</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Song Ánh Mỗi Tam Giác Xuôi Độc Quyền Đúng 3 Que Diêm + Kiểm Chứng Cạnh Chung Nội Bộ!):</b><br/>
          • <b>Gán mỗi tam giác xuôi 3 que:</b> Ở Tầng thứ <code>k</code> (<code>k = 1..8</code>) có đúng <code>k</code> tam giác nhỏ <b>mũi nhọn hướng lên trên (tam giác xuôi)</b> và <code>k − 1</code> tam giác nhỏ mũi chúc xuống dưới (tam giác ngược). Ta giao cho mỗi tam giác xuôi sở hữu trọn cả <code>3</code> cạnh của nó: hai tam giác xuôi bất kỳ chỉ có thể chạm nhau ở đỉnh chứ <b>không bao giờ chung cạnh với nhau</b>, đồng thời 3 cạnh của các tam giác xuôi đã tạo sẵn luôn toàn bộ 3 cạnh cho các tam giác ngược kẹt ở khe giữa! Vì có <span class="m-inline">1 + 2 + ··· + 8 = 36</span> tam giác xuôi nên tổng số que là <span class="m-inline">3 × 36 = <b>108 que</b></span>!<br/>
          • <b>Kiểm chứng bằng bù trừ cạnh chung:</b> Tháp cạnh <code>8</code> có diện tích gấp <span class="m-inline">8² = 64</span> tam giác đơn vị (<code>64 × 3 = 192</code> cạnh tam giác con). Trong đó có <code>3 × 8 = 24</code> que nằm trên biên ngoài (thuộc 1 tam giác), còn toàn bộ các que bên trong đều là cạnh chung của 2 tam giác ⇒ <span class="m-inline">24 + 2·Q<sub>trong</sub> = 192 ⇒ Q<sub>trong</sub> = 84 ⇒ Q = 24 + 84 = <b>108 que</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm thiếu các tam giác ngược ở giữa (tưởng chỉ có 36 tam giác nhỏ thay vì 8² = 64 tam giác)!</div>Nếu dùng phương pháp đếm tổng cạnh các tam giác nhỏ rồi chia đôi cạnh chung: tháp 8 tầng có <code>36</code> tam giác xuôi + <code>28</code> tam giác ngược = <b><code>64</code> tam giác đơn vị</b> (tỉ số diện tích đồng dạng <code>8² = 64</code>)! Còn nếu gán 3 que cho mỗi tam giác xuôi như Cách 2 thì không phải đếm tam giác ngược nữa!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>108 que diêm</b> (<span class="m-inline">3 × (1 + 2 + ··· + 8) = 3 × 36 = 108</span> que).`
      }
    },

    // ========================================================================
    // 216 (LỚP 7): NGĂN XẾP STACK (LIFO) & BIỂU THỨC HẬU TỐ RPN (ACSL & ZIO)
    // ========================================================================
    {
      id: 216,
      grade: 7,
      code: 'Lớp 7 • Dạng 16',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'cs_intl',
      contestYear: 2025,
      shortTitle: 'Ngăn Xếp Stack & Hậu Tố RPN (ACSL Mỹ)',
      title: 'Lớp 7 – Khoa Học Máy Tính Trên Giấy (ACSL & ZIO): Ngăn Xếp LIFO Stack, Biểu Thức Hậu Tố RPN & Điều Phối Toa Tàu',
      topic: 'Ngăn xếp Stack & Biểu thức Hậu tố RPN (ACSL)',
      exam: 'ACSL Junior/Intermediate (Mỹ), Bebras & ZIO (Ấn Độ)',
      vizId: 'g7_rpnstack',
      vizTitle: 'Mô Phỏng Ống Ngăn Xếp LIFO Stack Thực Thi Từng Token Biểu Thức Hậu Tố RPN Không Dấu Ngoặc',
      vizGuideHtml: 'Bấm <b>▶ Nhịp Stack tiếp theo</b> để xem máy tính đọc từng phần tử từ trái sang phải: gặp Số thì đẩy <code>PUSH</code> vào đỉnh ống Stack, gặp Phép toán thì lấy <code>POP</code> 2 số trên đỉnh ra tính rồi đẩy kết quả vào lại!',
      statementHtml: `
        <p><b>[Chuyên đề Prefix / Postfix — Kỳ thi Khoa học Máy tính Mỹ ACSL Junior &amp; Intermediate]:</b><br/>
        Để tính nhanh biểu thức số học mà <b>không cần bất kỳ dấu ngoặc nào</b>, máy tính sử dụng <b>Ký pháp Hậu tố Ba Lan Ngược (Postfix / RPN)</b> cùng một ngăn xếp <b><code>Stack</code></b> (vào sau – ra trước): đọc lần lượt từ trái sang phải, gặp <b>số</b> thì đẩy (<code>Push</code>) lên đỉnh Stack; gặp <b>toán tử hai ngôi</b> (<code>+, −, *, /</code>) thì rút (<code>Pop</code>) 2 số ở trên cùng của Stack ra (gọi số rút sau nằm dưới là <code>a</code>, số rút trước nằm trên đỉnh là <code>b</code>), thực hiện phép tính <b><code>a (toán tử) b</code></b> rồi đẩy kết quả trở lại đỉnh Stack.</p>
        <p><b>Câu hỏi:</b> Hãy tính giá trị cuối cùng còn lại trong Stack của biểu thức Hậu tố kinh điển sau:</p>
        <div class="math-block">15 &nbsp; 7 &nbsp; 1 &nbsp; 1 &nbsp; + &nbsp; − &nbsp; / &nbsp; 3 &nbsp; * &nbsp; 2 &nbsp; 1 &nbsp; 1 &nbsp; + &nbsp; + &nbsp; −</div>
      `,
      answerPlaceholder: 'Nhập kết quả cuối cùng của biểu thức RPN...',
      acceptedAnswers: ['5'],
      hints: [
        'Đọc 4 số đầu tiên đẩy chồng lên Stack (viết từ đáy lên đỉnh): <code>[15, 7, 1, 1]</code>. Bây giờ gặp dấu <code>+</code> đầu tiên: rút hai số trên đỉnh (<code>1</code> và <code>1</code>) cộng lại được <code>2</code> đẩy vào ⇒ Stack còn <code>[15, 7, 2]</code>!',
        'Tiếp theo gặp dấu <code>−</code> rồi dấu <code>/</code> (chú ý thứ tự <code>dưới − đỉnh</code> và <code>dưới / đỉnh</code>!): trên <code>[15, 7, 2]</code>, dấu <code>−</code> lấy <code>7 − 2 = 5</code> ⇒ Stack thành <code>[15, 5]</code>; dấu <code>/</code> lấy <code>15 / 5 = 3</code> ⇒ Stack còn <code>[3]</code>! Sau đó đẩy <code>3</code> vào rồi nhân <code>*</code> được <code>[9]</code>!',
        'Từ Stack <code>[9]</code>, đọc tiếp nửa sau <code>2  1  1  +  +  −</code>: đẩy <code>2, 1, 1</code> thành <code>[9, 2, 1, 1]</code> → dấu <code>+</code> thành <code>[9, 2, 2]</code> → dấu <code>+</code> thành <code>[9, 4]</code> → dấu <code>−</code> cuối cùng lấy <code>9 − 4</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Mô phỏng ống Stack từ đáy lên đỉnh: <code>[15,7,1,1] →(+) [15,7,2] →(−) [15,5] →(/) [3] →(3,*) [9]</code>, rồi xử lý cụm sau <code>2 1 1 + + −</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Quy tắc sống còn với phép Trừ và phép Chia trong Stack:</b> Khi <code>a</code> được đẩy vào trước (nằm dưới) rồi <code>b</code> được đẩy vào sau (nằm trên đỉnh), toán tử tiếp theo luôn tác động theo đúng thứ tự xuất hiện ban đầu từ trái qua phải là <b><code>a − b</code></b> và <b><code>a / b</code></b> (tuyệt đối không lấy đỉnh trừ đáy <code>b − a</code>)!</li>
          <li><b>Nhận diện cụm "2 số liền kề + 1 toán tử":</b> Ngoài việc chạy ống Stack, bạn có thể đóng khung thay thế trực tiếp từng bộ ba <code>(a  b  op) ↦ (a op b)</code> ngay trên dòng chữ như rút gọn phân biểu thức!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy chết người: Lấy số vừa Pop đầu tiên trừ/chia cho số Pop thứ hai (2 − 7 = −5 thay vì 7 − 2 = 5)!</div>Số nằm trên đỉnh Stack là toán hạng <b>bên phải (<code>b</code>)</b> vừa mới đọc vào sau, còn số nằm ngay dưới nó mới là toán hạng <b>bên trái (<code>a</code>)</b> đọc vào trước! Đảo thứ tự ở phép <code>−</code> hoặc <code>/</code> làm sai lệch toàn bộ biểu thức!`,
      mindsetHtml: `<p><b>Vì sao mọi Trình biên dịch (Python, C++, Java, Máy ảo JVM/WebAssembly) đều dịch biểu thức sang Hậu tố RPN?</b> Biểu thức Trung tố quen thuộc <code>((15 ÷ (7 − (1 + 1))) × 3) − (2 + (1 + 1))</code> cần tới 10 dấu ngoặc lồng nhau và luật ưu tiên nhân chia trước cộng trừ sau, trong khi dạng Hậu tố RPN chạy thẳng 1 lượt duy nhất từ trái qua phải với độ phức tạp tuyến tính <code>O(N)</code>!</p>`,
      finalAnswerHtml: `Đáp số: <b>5</b> (Biểu thức tương đương <span class="m-inline">((15 ÷ (7 − (1 + 1))) × 3) − (2 + (1 + 1)) = 9 − 4 = 5</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Mô phỏng Ngăn xếp Stack từng nhịp ★',
          title: 'Theo dõi trạng thái ống Stack [đáy → đỉnh] qua toàn bộ 15 phần tử',
          bodyHtml: `
            <p>Quét tuần tự 15 phần tử từ trái sang phải và cập nhật mảng Stack (phần tử bên phải cùng là đỉnh Stack):</p>
            <ul>
              <li>Đọc <code>15, 7, 1, 1</code> (4 lệnh Push): Stack = <code>[15, 7, 1, 1]</code> (độ cao cực đại = 4).</li>
              <li>Đọc <code>+</code>: Pop <code>1, 1</code> → tính <code>1 + 1 = 2</code> → Stack = <code>[15, 7, 2]</code>.</li>
              <li>Đọc <code>−</code>: Pop <code>2</code> (phải) và <code>7</code> (trái) → tính <code>7 − 2 = 5</code> → Stack = <code>[15, 5]</code>.</li>
              <li>Đọc <code>/</code>: Pop <code>5</code> (phải) và <code>15</code> (trái) → tính <code>15 ÷ 5 = 3</code> → Stack = <code>[3]</code>.</li>
              <li>Đọc <code>3</code> rồi đọc <code>*</code>: Stack = <code>[3, 3] → [9]</code>.</li>
              <li>Đọc <code>2, 1, 1</code>: Stack = <code>[9, 2, 1, 1]</code>.</li>
              <li>Đọc <code>+</code> rồi đọc <code>+</code>: Stack = <code>[9, 2, 2] → [9, 4]</code>.</li>
              <li>Đọc <code>−</code> cuối cùng: Pop <code>4</code> (phải) và <code>9</code> (trái) → tính <code>9 − 4 = <b>5</b></code>!</li>
            </ul>
          `
        },
        {
          tab: 'Cách 2: Đóng ngoặc thu gọn cụm 3 phần tử',
          title: 'Mẹo giải nhanh trên giấy thi ACSL: Gạch chân cụm [Số₁ Số₂ ToánTử] gần nhất!',
          bodyHtml: `
            <p>Không cần vẽ lại Stack nhiều dòng, cứ tìm từ trái sang phải nơi nào có <b>2 con số đứng sát ngay trước 1 toán tử</b> <code>[a  b  op]</code> thì thay cả bộ ba đó bằng kết quả <code>(a op b)</code>:</p>
            <div class="math-block">15 &nbsp; 7 &nbsp; <u>1 &nbsp; 1 &nbsp; +</u> &nbsp; − &nbsp; / &nbsp; 3 &nbsp; * &nbsp; 2 &nbsp; <u>1 &nbsp; 1 &nbsp; +</u> &nbsp; + &nbsp; −</div>
            <div class="math-block">→ &nbsp; 15 &nbsp; <u>7 &nbsp; 2 &nbsp; −</u> &nbsp; / &nbsp; 3 &nbsp; * &nbsp; <u>2 &nbsp; 2 &nbsp; +</u> &nbsp; − &nbsp; → &nbsp; <u>15 &nbsp; 5 &nbsp; /</u> &nbsp; 3 &nbsp; * &nbsp; 4 &nbsp; −</div>
            <div class="math-block">→ &nbsp; <u>3 &nbsp; 3 &nbsp; *</u> &nbsp; 4 &nbsp; − &nbsp; → &nbsp; <u>9 &nbsp; 4 &nbsp; −</u> &nbsp; = &nbsp; <b>5</b></div>
          `
        },
        {
          tab: 'Cách 3: Khôi phục Cây Biểu Thức Nhị Phân (AST)',
          title: 'Dịch ngược Hậu tố sang Trung tố có đầy đủ ngoặc để kiểm tra hai chiều',
          bodyHtml: `
            <p>Thay vì tính số ngay, ở mỗi toán tử ta ghép hai biểu thức con thành chuỗi Trung tố <code>(A op B)</code>:<br/>
            • Cụm đầu <code>15 7 1 1 + − / 3 *</code> khôi phục thành <span class="m-inline">((15 ÷ (7 − (1 + 1))) × 3) = ((15 ÷ 5) × 3) = 9</span>.<br/>
            • Cụm sau <code>2 1 1 + +</code> khôi phục thành <span class="m-inline">(2 + (1 + 1)) = 4</span>.<br/>
            • Dấu <code>−</code> ở gốc cây nối hai nhánh con: <span class="m-inline">9 − 4 = <b>5</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (ACSL Prefix Notation): Tính Giá Trị Biểu Thức Tiền Tố Ba Lan (Polish Notation) Quét Ngược Phải → Trái',
        exam: 'ACSL Junior / Intermediate (Mỹ)',
        twistSummary: 'Đảo ngược sang Ký pháp Tiền tố (toán tử đặt TRƯỚC hai toán hạng): Quét từ Phải sang Trái bằng Stack hoặc gom cụm [ToánTử Số₁ Số₂]!',
        statementHtml: `
          <p><b>[Chuyên đề Prefix Notation — ACSL Mỹ]:</b><br/>
          Trong <b>Ký pháp Tiền tố (Prefix / Polish Notation)</b>, mỗi toán tử hai ngôi được viết <b>ngay phía trước</b> hai toán hạng của nó (ví dụ <code>− 10 3</code> có nghĩa là <code>10 − 3 = 7</code>).</p>
          <p><b>Câu hỏi:</b> Hãy tính giá trị của biểu thức Tiền tố sau:</p>
          <div class="math-block">* &nbsp; + &nbsp; 4 &nbsp; / &nbsp; 18 &nbsp; 3 &nbsp; − &nbsp; 11 &nbsp; 6</div>
        `,
        answerPlaceholder: 'Nhập giá trị của biểu thức Tiền tố...',
        acceptedAnswers: ['50'],
        thinkingHtml: `
          <ol>
            <li><b>Cách gom cụm trực tiếp trên giấy:</b> Tìm bất kỳ nơi nào có <b>1 toán tử theo sau ngay bởi 2 con số</b> <code>[op  a  b]</code> và thay bằng <code>(a op b)</code>!</li>
            <li><b>Cách chạy Stack từ Phải sang Trái:</b> Đọc ngược từ cuối dãy về đầu dãy; vì số trái <code>a</code> được đọc sau (lên đỉnh Stack!) nên khi gặp toán tử ta tính trực tiếp <code>đỉnh (op) dưới_đỉnh</code>!</li>
          </ol>
        `,
        hints: [
          'Nhìn lướt biểu thức <code>*  +  4  /  18  3  −  11  6</code> để tìm các cụm <b>[ToánTử  Số₁  Số₂]</b> đứng liền nhau!',
          'Có ngay hai cụm liền nhau: <code>[/  18  3] = 18 ÷ 3 = 6</code> và <code>[−  11  6] = 11 − 6 = 5</code>! Thay hai kết quả đó vào biểu thức gốc, ta còn lại chuỗi ngắn nào?',
          'Biểu thức thu gọn thành <code>*  +  4  6  5</code>! Tiếp tục gom cụm <code>[+  4  6] = 10</code> để còn <code>*  10  5</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Gom các cụm sơ cấp <code>[Toán tử  Số₁  Số₂]</code>):</b> Trong chuỗi <code>*  +  4  /  18  3  −  11  6</code>, nhận diện hai cụm toán tử đi kèm trực tiếp 2 số nguyên:</p>
          <ul>
            <li><span class="m-inline">/ &nbsp; 18 &nbsp; 3 &nbsp;=&nbsp; 18 ÷ 3 = 6</span></li>
            <li><span class="m-inline">− &nbsp; 11 &nbsp; 6 &nbsp;=&nbsp; 11 − 6 = 5</span></li>
          </ul>
          <p><b>Bước 2 (Thay thế thu gọn nối tiếp về gốc):</b></p>
          <div class="math-block">* &nbsp; <u>+ &nbsp; 4 &nbsp; 6</u> &nbsp; 5 &nbsp; → &nbsp; <u>* &nbsp; 10 &nbsp; 5</u> &nbsp; = &nbsp; 10 × 5 = <b>50</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Thuật Toán Quét Stack Ngược Từ Phải Sang Trái Chuẩn Máy Tính):</b><br/>
          Đọc từng phần tử từ <b>phải sang trái</b> (từ <code>6</code> về <code>*</code>); khi gặp toán tử thì Pop đỉnh làm số hạng <b>trái</b> <code>a</code>, Pop tiếp làm số hạng <b>phải</b> <code>b</code>:<br/>
          • Đọc <code>6</code>, đọc <code>11</code> → Stack = <code>[6, 11]</code> (đỉnh là <code>11</code>).<br/>
          • Đọc <code>−</code> → tính <code>11 − 6 = 5</code> → Stack = <code>[5]</code>.<br/>
          • Đọc <code>3</code>, đọc <code>18</code> → Stack = <code>[5, 3, 18]</code>; đọc <code>/</code> → tính <code>18 ÷ 3 = 6</code> → Stack = <code>[5, 6]</code>.<br/>
          • Đọc <code>4</code> → Stack = <code>[5, 6, 4]</code>; đọc <code>+</code> → tính <code>4 + 6 = 10</code> → Stack = <code>[5, 10]</code>.<br/>
          • Đọc <code>*</code> → tính <code>10 × 5 = <b>50</b></code> (khớp biểu thức Trung tố <span class="m-inline">(4 + (18 ÷ 3)) × (11 − 6) = 50</span>)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy giữ nhầm quy tắc thứ tự Pop của Hậu tố khi quét ngược Tiền tố!</div>Khi quét <b>Hậu tố (Trái → Phải)</b>, số trái vào trước nên nằm ở <i>dưới</i> đỉnh; ngược lại khi quét <b>Tiền tố (Phải → Trái)</b>, số phải vào trước nên số trái nằm ngay trên <b>đỉnh</b> Stack! Muốn không bao giờ nhầm dấu trên giấy, hãy dùng kỹ thuật gạch chân gom cụm <code>[op a b]</code> ở Cách 1!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>50</b> (<span class="m-inline">(4 + 18/3) × (11 − 6) = 10 × 5 = 50</span>).`
      },
      exam3: {
        title: 'Đề 3 (Bebras Quốc Tế, ZIO Ấn Độ & Số Catalan Knuth): Điều Phối 4 Toa Tàu Qua Ngã Ba Ray Cụt Stack',
        exam: 'Bebras Quốc Tế, ZIO (Ấn Độ) & Olympic Tin Học',
        isRecent2026: true,
        contestRegion: 'cs_intl',
        contestYear: 2025,
        twistSummary: 'Bài toán Ray cụt đường sắt nổi tiếng của Donald Knuth: Trong 4! = 24 hoán vị của 4 toa tàu, loại bỏ đúng 10 hoán vị chứa "mẫu cấm 3–1–2" để tìm ra số Catalan C₄ = 14!',
        statementHtml: `
          <p><b>[Bài toán Điều phối Ray cụt Đường sắt — Donald Knuth, Bebras &amp; ZIO Ấn Độ]:</b><br/>
          Bốn toa tàu đánh số theo thứ tự <b><code>1, 2, 3, 4</code></b> đang nằm ở đường ray bên phải để lần lượt đi sang đường ray xuất bến ở bên trái qua một <b>nhánh ray cụt trung gian</b> hoạt động đúng như một <b>Ngăn xếp <code>Stack</code></b>: ở mỗi bước, hoặc đưa toa đầu tiên còn lại bên phải đi vào đỉnh ray cụt (<code>Push</code>), hoặc kéo toa đang nằm ở đỉnh ray cụt ra đường ray bên trái (<code>Pop</code>; toa đã ra bên trái không được lùi lại).</p>
          <p><b>Câu hỏi:</b> Trong tất cả <span class="m-inline">4! = 24</span> thứ tự xuất bến khác nhau của 4 toa tàu ở bên trái, có <b>bao nhiêu thứ tự</b> có thể tạo ra được?</p>
        `,
        answerPlaceholder: 'Nhập số thứ tự xuất bến hợp lệ (trong 24 hoán vị)...',
        acceptedAnswers: ['14', '14 thu tu', '14 thứ tự', '14 cach', '14 cách'],
        thinkingHtml: `
          <ol>
            <li><b>Phát hiện "Mẫu cấm 3 – 1 – 2" của Knuth:</b> Vì sao thứ tự <code>3, 1, 2</code> không bao giờ tạo được? Muốn toa <code>3</code> ra đầu tiên, cả <code>1</code> và <code>2</code> phải nằm chờ sẵn trong ray cụt với <b><code>2</code> đè lên trên <code>1</code></b> — nên sau khi <code>3</code> ra, toa <code>2</code> bắt buộc phải ra trước toa <code>1</code> (không thể có <code>1</code> ra trước <code>2</code>)!</li>
            <li><b>Song ánh với Dãy Ngoặc Hợp lệ (Số Catalan):</b> Mỗi hành trình hợp lệ tương ứng <code>1 – 1</code> với một dãy gồm <code>4</code> lệnh <code>Push "("</code> và <code>4</code> lệnh <code>Pop ")"</code> sao cho tại mọi thời điểm số lệnh <code>Pop</code> không vượt quá số lệnh <code>Push</code>!</li>
          </ol>
        `,
        hints: [
          'Hãy thử với 3 toa <code>1, 2, 3</code> trước (có <code>3! = 6</code> hoán vị): chỉ có duy nhất <b>1 hoán vị bất khả thi</b> là <code>(3, 1, 2)</code> (vì khi <code>3</code> ra thì trong ray cụt <code>2</code> đang nằm chặn trên <code>1</code>!), còn lại <code>5</code> hoán vị đều thực hiện được!',
          'Định lý Knuth cho 4 toa <code>{1, 2, 3, 4}</code>: một thứ tự xuất bến BẤT KHẢ THI khi và chỉ khi tồn tại 3 toa <code>a &lt; b &lt; c</code> sao cho toa lớn nhất <code>c</code> xuất hiện trước, rồi đến toa nhỏ nhất <code>a</code>, rồi mới đến toa giữa <code>b</code> (mẫu <code>c ... a ... b</code>)!',
          'Cách đếm siêu gọn bằng Quy hoạch động Catalan theo thời điểm Toa <code>1</code> xuất bến: gọi <code>C₀=1, C₁=1, C₂=2, C₃=5</code>. Khi Toa <code>1</code> ra ở vị trí thứ <code>k + 1</code> (sau <code>k</code> toa <code>2..k+1</code> và trước <code>3 − k</code> toa còn lại): <code>C₄ = C₀C₃ + C₁C₂ + C₂C₁ + C₃C₀</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Điều kiện cần và đủ của Knuth — Tránh mẫu cấm <code>c ... a ... b</code> với <code>a &lt; b &lt; c</code>):</b> Một hoán vị đầu ra thực hiện được qua 1 Stack khi và chỉ khi không chứa bộ ba nào có thứ tự xuất bến <code>c</code> trước, rồi đến <code>a</code>, rồi đến <code>b</code> (với <code>1 ≤ a &lt; b &lt; c ≤ 4</code>). Thật vậy: muốn <code>c</code> xuất bến khi <code>a, b</code> chưa ra thì cả <code>a</code> và <code>b</code> đều đã phải đi vào Stack (<code>a</code> vào trước nằm dưới, <code>b</code> vào sau nằm trên), buộc <code>b</code> phải ra trước <code>a</code>!</p>
          <p><b>Bước 2 (Đếm phần bù — Liệt kê sạch các hoán vị vi phạm trong <code>24</code> hoán vị):</b><br/>
          • <b>Toa <code>4</code> ra đầu tiên (<code>4, _, _, _</code> — có 6 hoán vị):</b> Ba toa còn lại <code>{1, 2, 3}</code> đều đang xếp chồng sẵn trong Stack theo thứ tự từ đỉnh xuống đáy là <code>3 → 2 → 1</code>, nên chỉ có <b>duy nhất 1</b> cách ra hợp lệ là <code>(4, 3, 2, 1)</code> (loại <b><code>5</code></b> hoán vị!).<br/>
          • <b>Toa <code>3</code> ra đầu tiên (<code>3, _, _, _</code> — có 6 hoán vị):</b> Hai toa <code>1, 2</code> đang nằm trong Stack với <code>2</code> ở trên <code>1</code>, nên mọi hoán vị mà <code>1</code> đứng trước <code>2</code> đều bị cấm (bất kể <code>4</code> chèn vào đâu trong 3 khe quanh <code>1, 2</code>): loại <b><code>3</code></b> hoán vị <code>(3,4,1,2), (3,1,4,2), (3,1,2,4)</code> (3 hoán vị còn lại <code>(3,4,2,1), (3,2,4,1), (3,2,1,4)</code> đều hợp lệ ✓!).<br/>
          • <b>Toa <code>2</code> ra đầu tiên (<code>2, _, _, _</code>):</b> Chỉ cần <code>{3, 4}</code> phía sau không phạm mẫu <code>4 ... 1 ... 3</code> → chỉ loại <b><code>1</code></b> hoán vị <code>(2, 4, 1, 3)</code>.<br/>
          • <b>Toa <code>1</code> ra đầu tiên (<code>1, _, _, _</code>):</b> Ba toa <code>{2, 3, 4}</code> trở về bài toán 3 toa → chỉ loại <b><code>1</code></b> hoán vị <code>(1, 4, 2, 3)</code>.<br/>
          Tổng số hoán vị bị loại là <span class="m-inline">5 + 3 + 1 + 1 = 10</span> ⇒ Có đúng <span class="m-inline">24 − 10 = <b>14 thứ tự hợp lệ</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Song Ánh Với Dãy Ngoặc Hợp Lệ &amp; Công Thức Số Catalan <span class="m-inline">C₄ = 14</span> — Chuẩn Olympic Tin Học!):</b><br/>
          • Mỗi chuỗi thao tác hợp lệ gồm đúng <code>4</code> lệnh <code>Push</code> (ký hiệu <code>"("</code>) và <code>4</code> lệnh <code>Pop</code> (ký hiệu <code>")"</code>) sao cho mọi tiền tố luôn có số dấu <code>"(" ≥</code> số dấu <code>")"</code>. Hơn nữa, hai chuỗi lệnh khác nhau luôn sinh ra hai hoán vị đầu ra khác nhau (tại bước đầu tiên một chuỗi Push còn chuỗi kia Pop, toa xuất ra ở bước Pop đó sẽ khác hẳn nhau!).<br/>
          • Số dãy ngoặc hợp lệ gồm <code>n</code> cặp ngoặc chính là <b>Số Catalan thứ <code>n</code></b>: <span class="m-inline">Cₙ = ${frac('1','n + 1')} ${binom('2n','n')}</span> (hoặc tính truy hồi theo thời điểm Toa 1 ra khỏi Stack: <span class="m-inline">C₀=1, C₁=1, C₂=2, C₃=5 ⇒ C₄ = C₀C₃ + C₁C₂ + C₂C₁ + C₃C₀ = 5 + 2 + 2 + 5 = 14</span>).<br/>
          • Với <code>n = 4</code>: <span class="m-inline">C₄ = ${frac('1','5')} × ${frac('8 × 7 × 6 × 5','24')} = ${frac('70','5')} = <b>14 thứ tự</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm "Cấm thứ tự giảm dần 3–2–1" với "Cấm mẫu 3–1–2"!</div>Thứ tự đảo ngược hoàn toàn <b><code>(4, 3, 2, 1)</code> lại HOÀN TOÀN HỢP LỆ</b> (chỉ việc Push cả 4 toa <code>1, 2, 3, 4</code> vào ray cụt rồi Pop liên tiếp 4 lần ra <code>4, 3, 2, 1</code>)! Thứ tự bị cấm của Stack là <b><code>(3, 1, 2)</code></b> (lớn ra trước, rồi đến nhỏ nhất, rồi mới đến số ở giữa)!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>14 thứ tự</b> (Số Catalan <span class="m-inline">C₄ = ${frac('1','5')}C(8,4) = 14</span>, loại 10 hoán vị chứa mẫu cấm <code>c–a–b</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — ACSL Intermediate): Giải Phương Trình Tìm Ẩn Số x Bên Trong Biểu Thức Hậu Tố RPN',
        exam: 'ACSL Intermediate Division (Mỹ)',
        twistSummary: 'Đẩy trực tiếp biểu thức đại số chứa ẩn x vào ống Ngăn xếp Stack để dịch chuỗi Hậu tố thành phương trình bậc nhất 3(x + 4) − 2x = 25!',
        statementHtml: `
          <p>Cho biểu thức Hậu tố (Postfix / RPN) chứa ẩn số <code>x</code> như sau:</p>
          <div class="math-block">x &nbsp; 4 &nbsp; + &nbsp; 3 &nbsp; * &nbsp; x &nbsp; 2 &nbsp; * &nbsp; −</div>
          <p>Biết rằng sau khi máy tính thực thi xong biểu thức Hậu tố trên bằng ngăn xếp <code>Stack</code>, giá trị cuối cùng thu được bằng <b><code>25</code></b>.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của ẩn số <b><code>x</code></b>!</p>
        `,
        answerPlaceholder: 'Nhập giá trị của x...',
        acceptedAnswers: ['13', 'x = 13', 'x=13'],
        thinkingHtml: `
          <ol>
            <li><b>Chạy Stack tượng trưng (Symbolic Stack Execution):</b> Thay vì đẩy con số cụ thể, ta đẩy chính đa thức theo <code>x</code> vào ống Stack!</li>
            <li><b>Kiểm soát dấu trừ ở bước Pop cuối:</b> Nhánh trái <code>3(x + 4)</code> nằm ở đáy Stack, nhánh phải <code>2x</code> nằm trên đỉnh Stack, nên phép <code>−</code> cuối lấy <code>3(x + 4) − 2x = x + 12</code>!</li>
          </ol>
        `,
        hints: [
          'Chạy Stack tượng trưng cho 5 phần tử đầu <code>x  4  +  3  *</code>: đẩy <code>x</code> và <code>4</code> → gặp <code>+</code> gộp thành <code>(x + 4)</code> → đẩy <code>3</code> → gặp <code>*</code> gộp thành biểu thức nào?',
          'Sau 5 phần tử đầu, trong Stack có 1 phần tử duy nhất là <code>3(x + 4)</code>! Đọc tiếp 3 phần tử kế <code>x  2  *</code> sẽ đẩy thêm phần tử thứ hai là <code>2x</code> lên đỉnh Stack: <code>[3(x + 4),  2x]</code>!',
          'Gặp dấu <code>−</code> cuối cùng: lấy phần tử dưới trừ phần tử đỉnh được <code>3(x + 4) − 2x = 25</code>! Giải tìm <code>x</code> rồi thay ngược lại vào biểu thức RPN để kiểm chứng!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thực thi Ngăn xếp Stack tượng trưng theo ẩn <code>x</code>):</b></p>
          <ul>
            <li>Đọc <code>x, 4, +</code>: Stack = <code>[x + 4]</code>.</li>
            <li>Đọc <code>3, *</code>: Stack = <code>[3(x + 4)]</code> = <code>[3x + 12]</code>.</li>
            <li>Đọc <code>x, 2, *</code>: đẩy <code>x</code> và <code>2</code> rồi nhân lại trên đỉnh → Stack = <code>[3x + 12,  2x]</code>.</li>
            <li>Đọc <code>−</code> cuối cùng (lấy phần tử dưới trừ phần tử trên đỉnh): kết quả là <span class="m-inline">(3x + 12) − 2x = x + 12</span>.</li>
          </ul>
          <p><b>Bước 2 (Giải phương trình &amp; thử lại trực tiếp):</b></p>
          <div class="math-block">x + 12 = 25 &nbsp;⇔&nbsp; x = 25 − 12 = <b>13</b></div>
          <p><i>Thử lại với <code>x = 13</code>:</i> <code>13 4 + → 17</code>; <code>17 3 * → 51</code>; <code>13 2 * → 26</code>; <code>51 26 − → 25</code> (khớp tuyệt đối ✓!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính Tuyến Tính Bậc Nhất Qua 2 Giá Trị Thử <code>x = 0</code> Và <code>x = 1</code> — Mẹo Kiểm Tra Chống Nhầm Dấu!):</b><br/>
          • Vì trong biểu thức chỉ có các phép cộng, trừ và nhân với hằng số (<code>x</code> không nhân với <code>x</code> và không nằm dưới mẫu phép chia!), kết quả của Stack chắc chắn là một hàm bậc nhất <span class="m-inline">f(x) = a·x + b</span>!<br/>
          • Thử <code>x = 0</code>: <code>0 4 + 3 * 0 2 * − = 12 − 0 = 12 ⇒ b = 12</code>.<br/>
          • Thử <code>x = 1</code>: <code>1 4 + 3 * 1 2 * − = 15 − 2 = 13 ⇒ a + b = 13 ⇒ a = 1</code>.<br/>
          • Vậy <span class="m-inline">f(x) = x + 12 = 25 ⇒ x = <b>13</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trừ ngược đỉnh cho đáy 2x − (3x + 12) = 25 ⇒ x = −37!</div>Nếu quên quy tắc <code>dưới − đỉnh</code> ở phép trừ cuối cùng sẽ ra phương trình <code>−x − 12 = 25 ⇒ x = −37</code>! Chỉ cần mất 3 giây thay số vừa tìm được chạy lại biểu thức RPN từ đầu là phát hiện ngay lỗi đảo dấu!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>x = 13</b> (<span class="m-inline">3(x + 4) − 2x = x + 12 = 25 ⇒ x = 13</span>).`
      }
    }
  ];
})();
