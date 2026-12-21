/* ==========================================================================
   CHUYÊN ĐỀ MỞ RỘNG LỚP 6 & LỚP 7: TƯ DUY HẠ CHIỀU KHÔNG GIAN 3D ⇄ HÌNH CƠ BẢN 2D
   4 Chuyên đề cốt lõi × 4 Mức đề lũy tiến = 16 Bài toán & 48 Gợi ý Socratic 3 tầng:
   • 109 (L6 • Dạng 9): Hình chiếu 3 hướng (3D → 3 mặt phẳng Trên – Trước – Cạnh)
   • 110 (L6 • Dạng 10): Gấp – Mở Hình khai triển (Cube Nets) & Suy luận Xúc xắc lăn
   • 209 (L7 • Dạng 9): Sơn mặt ngoài & Cắt khối 3D (Phân rã về Đỉnh 0D, Đoạn 1D, HCN 2D, Lõi)
   • 210 (L7 • Dạng 10): Mặt cắt Thiết diện, Nghiêng bể nước & Nhúng cọc (3D → Tam giác / Hình thang 2D)
   ========================================================================== */

(function () {
  const { frac } = window.MATH_HELPERS;

  const SPATIAL_G6 = [
    // ========================================================================
    // 109: LỚP 6 — DẠNG 9: HÌNH CHIẾU 3 HƯỚNG (3D -> 3 MẶT PHẲNG 2D)
    // ========================================================================
    {
      id: 109,
      code: 'L6 • Dạng 9',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 3,
      isRecent2026: false,
      exam: 'AMC 8, IKMC Kangaroo & SASMO Lớp 6',
      topic: 'Dạng 9: Hình chiếu 3 hướng (3D → 2D)',
      shortTitle: 'Chiếu Tháp 3D Về 3 Lưới Phẳng 2D',
      title: 'Lớp 6 – Dạng 9 (Hạ chiều 3D → 2D): Phương Pháp Hình Chiếu 3 Hướng Tính Diện Tích Toàn Phần',
      vizId: 'g6_proj3d',
      vizTitle: 'Phòng Thí Nghiệm Chiếu Tháp Lập Phương 3D Lên 3 Mặt Phẳng 2D (Trên – Trước – Phải)',
      vizGuideHtml: 'Nhấn các nút <b>🔄 Xoay góc nhìn 3D</b> hoặc bật/tắt tia chiếu màu để quan sát cách tháp 14 khối lập phương 3D ép phẳng thành 3 lưới vuông 2D: Mặt Trên (9 ô), Mặt Trước (6 ô) và Mặt Phải (6 ô)!',
      statementHtml: `
        <p>Một mô hình tháp bậc thang gồm <b>14 khối lập phương gỗ</b> cạnh <code>1 cm</code> được dán khít mặt vào nhau theo 3 tầng:</p>
        <ul>
          <li><b>Tầng 1 (đáy):</b> Bảng vuông <code>3 × 3</code> gồm <code>9</code> khối;</li>
          <li><b>Tầng 2 (giữa):</b> Bảng vuông <code>2 × 2</code> gồm <code>4</code> khối đặt khít vào góc sau-trái;</li>
          <li><b>Tầng 3 (đỉnh):</b> Đúng <code>1</code> khối đặt trên đỉnh góc sau-trái.</li>
        </ul>
        <p><b>Câu hỏi:</b> Khi nhấc khối gỗ này lên để sơn kín toàn bộ bề mặt bên ngoài (<b>tính cả mặt đáy</b>), tổng <b>diện tích toàn phần</b> của khối gỗ là bao nhiêu <code>cm²</code>?</p>
      `,
      answerPlaceholder: 'Nhập diện tích toàn phần (cm²)...',
      acceptedAnswers: ['42', '42 cm2', '42cm2'],
      hints: [
        'Nếu đếm thủ công từng mặt vuông nhỏ trên hình 3D, bạn rất dễ đếm sót các mặt bậc thang bị khuất! Thay vào đó, hãy tưởng tượng chiếu đèn song song từ <b>6 hướng</b>: Trên, Dưới, Trước, Sau, Phải, Trái!',
        'Vì tháp xếp bậc thang giảm dần đều (không có hốc lõm bị che khuất giữa hai cột cao), tổng diện tích các mặt hướng lên TRÊN đúng bằng diện tích hình chiếu phẳng 2D nhìn từ trên xuống (<code>3 × 3 = 9 cm²</code>), bằng luôn mặt ĐÁY!',
        'Nhìn thẳng từ Phía Trước thấy lưới bậc thang <code>3 + 2 + 1 = 6</code> ô vuông (bằng tổng các mặt hướng ra Sau); nhìn từ Bên Phải cũng thấy <code>3 + 2 + 1 = 6</code> ô vuông (bằng tổng các mặt hướng sang Trái). Áp dụng công thức: <span class="m-inline">S = 2 × (S<sub>trên</sub> + S<sub>trước</sub> + S<sub>phải</sub>)</span>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Hãy chiếu khối 3D lên 3 mặt phẳng cơ bản 2D (Trên, Trước, Phải) rồi nhân đôi tổng diện tích 3 hình chiếu đó!',
      thinkingHtml: `
        <ol>
          <li><b>Nguyên lý Hạ chiều Hình chiếu (Orthogonal Projection):</b> Một khối ghép từ các lập phương đơn vị nếu <i>không có hốc lõm</i> thì mọi mặt đơn vị quay về hướng Bắc đều nhìn thấy trọn vẹn từ hướng Bắc, và tổng diện tích của chúng bằng đúng diện tích mặt đối diện (hướng Nam)!</li>
          <li><b>Quy 3D phức tạp về 3 hình phẳng 2D cơ bản:</b> Ta chỉ cần vẽ 3 lưới ô vuông 2D: <b>Hình chiếu Bằng</b> (nhìn từ trên), <b>Hình chiếu Đứng</b> (nhìn từ trước) và <b>Hình chiếu Cạnh</b> (nhìn từ phải), rồi tính <span class="m-inline">S<sub>toàn phần</sub> = 2 × (S<sub>bằng</sub> + S<sub>đứng</sub> + S<sub>cạnh</sub>)</span>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai cái bẫy kinh điển khi tính diện tích khối lập phương ghép</div><b>1. Quên mặt đáy hoặc đếm thiếu mặt khuất phía sau:</b> Đề hỏi diện tích toàn phần của khối gỗ (nhấc lên sơn kín) thì bắt buộc tính cả mặt đáy <code>9 cm²</code> (nếu đề nói "sơn phần lộ ra khi đặt cố định trên sàn" thì mới trừ mặt đáy <code>42 − 9 = 33 cm²</code>).<br/><b>2. Khi nào phải cộng thêm phần bù?</b> Nếu giữa hai cột cao có một <i>thung lũng / giếng lõm</i>, tia nhìn ngang bị chắn nên phải cộng thêm diện tích các vách đứng trong hốc lõm (sẽ rèn ngay ở <b>Đề 2</b>!).`,
      finalAnswerHtml: `Đáp số: <b>42 cm²</b> (<code>2 × (9 + 6 + 6) = 42 cm²</code>).`,
      mindsetHtml: `
        <p><b>Liên hệ Đồ họa Máy tính 3D &amp; CAD (Tin học):</b> Kỹ thuật biến vật thể 3D thành 3 hình chiếu vuông góc 2D chính là chuẩn bản vẽ kỹ thuật Monge và phép dựng <i>Orthographic Camera</i> trong Unity / Blender / AutoCAD!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Chiếu 3 mặt phẳng 2D ★',
          title: 'Hạ chiều 3D xuống 3 hình phẳng cơ bản (Trên – Trước – Phải) trong 10 giây',
          bodyHtml: `
            <p>Vì khối bậc thang có độ cao giảm đơn điệu từ góc sau-trái ra ngoài nên không có mặt nào nằm trong hốc lõm khuất tia chiếu. Ta chiếu khối 3D lên 3 mặt phẳng vuông góc:</p>
            <ul>
              <li><b>Hình chiếu Trên (2D):</b> Thấy trọn bảng vuông đáy <code>3 × 3</code> ⇒ <span class="m-inline">S<sub>trên</sub> = S<sub>dưới</sub> = 9 cm²</span>.</li>
              <li><b>Hình chiếu Trước (2D):</b> Độ cao tối đa của 3 cột từ trái qua phải là <code>3, 2, 1</code> ⇒ <span class="m-inline">S<sub>trước</sub> = S<sub>sau</sub> = 3 + 2 + 1 = 6 cm²</span>.</li>
              <li><b>Hình chiếu Phải (2D):</b> Độ cao tối đa của 3 hàng từ sau ra trước là <code>3, 2, 1</code> ⇒ <span class="m-inline">S<sub>phải</sub> = S<sub>trái</sub> = 3 + 2 + 1 = 6 cm²</span>.</li>
            </ul>
            <div class="math-block">S<sub>toàn phần</sub> = 2 × (9 + 6 + 6) = 2 × 21 = <b>42 cm²</b></div>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn trừ mặt dán',
          title: 'Lấy tổng mặt của 14 khối rời trừ đi 2 lần số cặp mặt dán khít',
          bodyHtml: `
            <p>Khi chưa dán, <code>14</code> khối lập phương cạnh <code>1 cm</code> có tổng diện tích là <span class="m-inline">14 × 6 = 84 cm²</span>. Mỗi mối dán giữa hai khối kề mặt làm biến mất <b>2 mặt vuông</b> (<code>2 cm²</code>):</p>
            <ul>
              <li>Nội bộ tầng 1 (<code>3×3</code>): có <code>12</code> mối dán ngang; nội bộ tầng 2 (<code>2×2</code>): có <code>4</code> mối dán ngang; nội bộ tầng 3 (<code>1×1</code>): <code>0</code> mối dán.</li>
              <li>Mối dán dọc giữa tầng 1–2 là <code>4</code> mặt; giữa tầng 2–3 là <code>1</code> mặt.</li>
            </ul>
            <p>Tổng số mối dán là <span class="m-inline">12 + 4 + 4 + 1 = 21</span> mối dán ⇒ Diện tích còn lộ ra ngoài là <span class="m-inline">84 − 2 × 21 = <b>42 cm²</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Tách chu vi từng tầng',
          title: 'Cộng diện tích xung quanh từng lát cắt ngang + Trên + Đáy',
          bodyHtml: `
            <p>Tách tổng các mặt thẳng đứng (xung quanh) theo chu vi hình chữ nhật 2D của từng tầng:</p>
            <ul>
              <li>Xung quanh Tầng 1 (hình vuông <code>3×3</code> cao 1): chu vi <span class="m-inline">4 × 3 = 12 cm²</span>.</li>
              <li>Xung quanh Tầng 2 (hình vuông <code>2×2</code> cao 1): chu vi <span class="m-inline">4 × 2 = 8 cm²</span>.</li>
              <li>Xung quanh Tầng 3 (hình vuông <code>1×1</code> cao 1): chu vi <span class="m-inline">4 × 1 = 4 cm²</span>.</li>
            </ul>
            <p>Cộng thêm tổng các mặt nằm ngang hướng lên trên (<code>9 cm²</code>) và mặt đáy (<code>9 cm²</code>): <span class="m-inline">(12 + 8 + 4) + 9 + 9 = <b>42 cm²</b></span>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (AMC 8 & Toán Tuổi Thơ): Bất Biến Khoét Góc So Với Khoét Giếng Tâm Mặt Trên Khối 3×3×3',
        exam: 'AMC 8 & Toán Tuổi Thơ',
        twistSummary: 'Phân biệt rạch ròi 2 phép biến đổi khoét 3D: Khoét ở ĐỈNH GÓC bảo toàn hình chiếu (ΔS = 0), nhưng khoét tạo GIẾNG LÕM ở tâm mặt làm lộ thêm 4 vách đứng khuất (ΔS = +4)!',
        statementHtml: `
          <p>Từ một khối lập phương đặc kích thước <code>3 cm × 3 cm × 3 cm</code> (gồm <code>27</code> khối nhỏ <code>1 × 1 × 1</code>), người ta tháo bỏ <b>2 khối nhỏ không kề nhau</b>:</p>
          <ol>
            <li>Một khối ở <b>đỉnh góc trên-trước-phải</b>;</li>
            <li>Một khối ở <b>chính giữa tâm của mặt trên</b> (tạo thành một hốc lõm sâu <code>1 cm</code> ở giữa mặt trên).</li>
          </ol>
          <p><b>Câu hỏi:</b> Diện tích toàn phần của vật thể <code>25</code> khối còn lại là bao nhiêu <code>cm²</code>?</p>
        `,
        answerPlaceholder: 'Nhập diện tích toàn phần mới (cm²)...',
        acceptedAnswers: ['58', '58 cm2', '58cm2'],
        thinkingHtml: `
          <ol>
            <li><b>Tư duy Vi phân (Tính độ biến thiên ΔS thay vì đếm lại từ đầu!):</b> Khối lập phương <code>3 × 3 × 3</code> ban đầu có diện tích toàn phần rất đẹp là <span class="m-inline">S₀ = 6 × 3² = 54 cm²</span>.</li>
            <li><b>Soi từng vị trí tháo bỏ bằng hình chiếu 2D:</b> Khi rút 1 khối đơn vị ra, ta kiểm tra xem nó <i>làm mất đi bao nhiêu mặt ngoài cũ</i> và <i>làm lộ thêm bao nhiêu mặt vách mới bên trong</i>!</li>
          </ol>
        `,
        hints: [
          'Đừng đếm từng mặt của 25 khối! Hãy xuất phát từ diện tích toàn phần ban đầu của khối lập phương <code>3 × 3 × 3</code> là <span class="m-inline">S₀ = 6 × 9 = 54 cm²</span> rồi xét độ thay đổi <code>ΔS</code> ở từng chỗ bị khoét.',
          'Ở <b>đỉnh góc trên-trước-phải</b>: khối bị rút đi vốn có <code>3</code> mặt ngoài (Trên, Trước, Phải), nhưng khi nhấc nó ra lại lộ đúng <code>3</code> mặt mới ở phía trong hướng ra Trên, Trước, Phải ⇒ <code>ΔS₁ = −3 + 3 = 0</code>!',
          'Ở <b>chính giữa tâm mặt trên</b> (không chạm khối góc vừa rút): nhấc nó ra làm mất <code>1</code> mặt vuông ở nắp trên, nhưng lộ ra <code>1</code> đáy giếng + <code>4</code> vách đứng quanh thành giếng (tổng <code>5</code> mặt mới!) ⇒ Tính <code>ΔS₂ = −1 + 5</code> rồi cộng vào <code>54</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Diện tích khối gốc):</b> Khối lập phương <code>3 × 3 × 3</code> ban đầu có diện tích toàn phần <span class="m-inline">S₀ = 6 × 3² = 54 cm²</span>.</p>
          <p><b>Bước 2 (Phép biến đổi 1 — Khoét khối ở đỉnh góc):</b> Khối ở đỉnh góc trên-trước-phải có <code>3</code> mặt lộ ra ngoài và <code>3</code> mặt áp vào trong. Khi tháo nó đi, ta mất 3 mặt cũ nhưng lộ ra đúng 3 mặt mới tương ứng trên 3 hình chiếu ⇒ <span class="m-inline">ΔS₁ = −3 + 3 = 0 cm²</span>.</p>
          <p><b>Bước 3 (Phép biến đổi 2 — Khoét khối ở tâm mặt trên):</b> Hai khối bị tháo chỉ chung đỉnh chéo chứ <i>không chung mặt nào</i> nên độc lập hoàn toàn. Khối tâm mặt trên vốn chỉ có <code>1</code> mặt lộ ra ngoài; khi tháo bỏ nó, bên trong lộ ra tới <code>5</code> mặt vuông mới (gồm 1 mặt đáy hốc và 4 vách đứng thành hốc) ⇒ <span class="m-inline">ΔS₂ = −1 + 5 = +4 cm²</span>.</p>
          <div class="math-block">S<sub>mới</sub> = 54 + 0 + 4 = <b>58 cm²</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức Hình chiếu 3 hướng + Bù vách khuất):</b> Dù khoét góc và khoét tâm mặt trên, cả 3 hình chiếu ngoài (Trên, Trước, Phải) của khối vẫn giữ nguyên là 3 hình vuông <code>3 × 3 = 9 cm²</code>! Tuy nhiên tia chiếu ngang đi xuyên qua mặt trên không nhìn thấy <b>4 vách đứng bên trong giếng tâm mặt trên</b> (mỗi vách <code>1 cm²</code>). Do đó: <span class="m-inline">S = 2 × (9 + 9 + 9) + 4 = 54 + 4 = <b>58 cm²</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trực giác ngược: "Bớt thể tích thì diện tích phải giảm!"</div>Rất nhiều học sinh tưởng khoét bớt 2 khối gỗ thì diện tích phải nhỏ hơn 54 cm²! Thực tế thể tích giảm từ <code>27 → 25 cm³</code>, nhưng diện tích bề mặt lại <b>TĂNG từ 54 lên 58 cm²</b> vì hốc lõm tạo thêm vách trong!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>58 cm²</b> (Khoét góc: <code>ΔS = 0</code>; khoét tâm mặt: <code>ΔS = +4</code>).`
      },
      exam3: {
        title: 'Đề 3 (IKMC Kangaroo 2025 & SASMO): Suy Luận Ngược Số Khối Cực Đại & Cực Tiểu Từ 2 Hình Chiếu 2D',
        exam: 'IKMC Kangaroo 2025 & SASMO',
        isRecent2026: true,
        contestRegion: 'intl',
        contestYear: 2025,
        twistSummary: 'Bài toán suy luận ngược từ 2D về 3D: Chỉ biết hình chiếu Trước và hình chiếu Phải trên đế 3×3, tìm chênh lệch giữa số khối lập phương NHIỀU NHẤT và ÍT NHẤT!',
        statementHtml: `
          <p>Một mô hình xếp từ các khối lập phương <code>1 × 1 × 1</code> đặt trên bảng lưới vuông <code>3 × 3</code> (các khối đặt chồng thẳng đứng từ mặt bàn lên, không có khối nào lơ lửng; có thể có những ô trên bàn không đặt khối nào).</p>
          <p>Biết rằng khi nhìn thẳng từ <b>Phía Trước</b> (3 cột từ trái sang phải), độ cao nhìn thấy lần lượt là <b><code>3, 2, 1</code></b>; và khi nhìn thẳng từ <b>Bên Phải</b> (3 hàng từ sau ra trước), độ cao nhìn thấy cũng lần lượt là <b><code>3, 2, 1</code></b>.</p>
          <p><b>Câu hỏi:</b> Gọi <code>M</code> là số khối lập phương <b>nhiều nhất</b> và <code>m</code> là số khối lập phương <b>ít nhất</b> có thể dùng để tạo ra đúng hai hình chiếu trên. Tính hiệu <b><code>M − m</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập hiệu M − m (ví dụ: 8)...',
        acceptedAnswers: ['8', '8 khoi', '8 khối'],
        thinkingHtml: `
          <ol>
            <li><b>Mã hóa vật thể 3D thành Ma trận độ cao 2D <code>h(r, c)</code>:</b> Thay vì tưởng tượng chồng gạch 3D mơ hồ, hãy viết một bảng vuông <code>3 × 3</code> trên giấy! Mỗi ô <code>(r, c)</code> ghi số tầng gạch tại ô đó.</li>
            <li><b>Dịch điều kiện hình chiếu thành Cực đại Hàng &amp; Cột:</b> Hình chiếu Phải <code>[3, 2, 1]</code> nghĩa là <i>số lớn nhất của mỗi hàng</i> lần lượt bằng <code>3, 2, 1</code>; Hình chiếu Trước <code>[3, 2, 1]</code> nghĩa là <i>số lớn nhất của mỗi cột</i> lần lượt bằng <code>3, 2, 1</code>!</li>
          </ol>
        `,
        hints: [
          'Hãy chuyển khối 3D thành một bảng vuông 2D kích thước <code>3 × 3</code>, trong đó mỗi ô ghi chiều cao cột gạch tại vị trí đó. Điều kiện đề bài nghĩa là: Max của 3 hàng là <code>[3, 2, 1]</code> và Max của 3 cột cũng là <code>[3, 2, 1]</code>!',
          '<b>Tìm <code>M</code> (nhiều nhất):</b> Ô ở giao của Hàng có trần <code>R</code> và Cột có trần <code>C</code> không bao giờ được vượt quá cả <code>R</code> lẫn <code>C</code> ⇒ Ta nhét tối đa <span class="m-inline">h(r, c) = min(R<sub>r</sub>, C<sub>c</sub>)</span> vào tất cả 9 ô!',
          '<b>Tìm <code>m</code> (ít nhất):</b> Để tốn ít gạch nhất, hãy cho một cột cao duy nhất "gánh" đồng thời cả điều kiện của Hàng lẫn Cột bằng cách chỉ đặt gạch trên đường chéo <code>(1,1)=3, (2,2)=2, (3,3)=1</code>, còn 6 ô kia bằng <code>0</code>! Cuối cùng lấy <code>M − m</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Hạ chiều 3D về Bảng độ cao 3×3):</b> Gọi <span class="m-inline">h<sub>r,c</sub> ≥ 0</span> là số khối lập phương chồng tại hàng <code>r</code> (từ sau ra trước, trần hàng <span class="m-inline">R = [3, 2, 1]</span>) và cột <code>c</code> (từ trái sang phải, trần cột <span class="m-inline">C = [3, 2, 1]</span>).</p>
          <p><b>Bước 2 (Tính số khối NHIỀU NHẤT <code>M</code>):</b> Tại mọi ô <code>(r, c)</code>, chiều cao tối đa không làm vỡ trần hàng và trần cột là <span class="m-inline">min(R<sub>r</sub>, C<sub>c</sub>)</span>. Điền bảng <code>3 × 3</code>:</p>
          <ul>
            <li>Hàng 1 (trần 3): <code>min(3,3)=3, min(3,2)=2, min(3,1)=1</code> → tổng <code>6</code>.</li>
            <li>Hàng 2 (trần 2): <code>min(2,3)=2, min(2,2)=2, min(2,1)=1</code> → tổng <code>5</code>.</li>
            <li>Hàng 3 (trần 1): <code>min(1,3)=1, min(1,2)=1, min(1,1)=1</code> → tổng <code>3</code>.</li>
          </ul>
          <p>Kiểm tra thấy max từng hàng và từng cột đều đúng bằng <code>3, 2, 1</code> ⇒ <span class="m-inline">M = 6 + 5 + 3 = 14</span> khối.</p>
          <p><b>Bước 3 (Tính số khối ÍT NHẤT <code>m</code>):</b> Tổng các phần tử trong bảng ít nhất phải bằng tổng max của 3 cột là <code>3 + 2 + 1 = 6</code> (vì 3 cột rời nhau). Đặt đúng 3 trụ trên đường chéo <code>h(1,1) = 3, h(2,2) = 2, h(3,3) = 1</code> và 6 ô còn lại bằng <code>0</code> thỏa mãn cả hàng lẫn cột ⇒ <span class="m-inline">m = 6</span> khối.</p>
          <div class="math-block">M − m = 14 − 6 = <b>8 khối</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm trực tiếp số khối "núp bóng" có thể rút bỏ):</b> Xuất phát từ cấu hình đầy nhất <code>M = 14</code> khối, giữ lại 3 trụ xương sống trên đường chéo <code>(3, 2, 1)</code> đã đủ tạo bóng chiếu cho cả hai hướng! Toàn bộ 6 cột phụ xung quanh gồm <code>2 + 1 + 2 + 1 + 1 + 1 = <b>8 khối</b></code> đều đang "núp bóng" hoàn toàn sau 3 trụ chính nên rút bỏ sạch cả 8 khối này bóng chiếu 2D không hề nhúc nhích!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tự đặt thêm giả thiết "ô nào ở đáy cũng phải có gạch"</div>Nếu đề KHÔNG nói hình chiếu từ trên xuống kín <code>3 × 3</code>, các ô ngoài đường chéo hoàn toàn được phép bằng <code>0</code> (<code>m = 6</code>). Chỉ khi đề cho thêm "nhìn từ trên xuống thấy đủ 9 ô vuông" thì 6 ô kia mới phải nâng từ <code>0</code> lên <code>1</code> (khi đó <code>m = 6 + 6 = 12</code>).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>8 khối</b> (<code>M = 14</code> khối nhiều nhất, <code>m = 6</code> khối ít nhất ⇒ <code>14 − 6 = 8</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Khối Lập Phương 4×4×4 Bị Khoan Xuyên Tâm Từ Cả 3 Hướng',
        exam: 'AMC 8 Câu 23 & Olympic THCS',
        twistSummary: 'Thử thách không gian kinh điển: Khoan 3 đường hầm 2×2 xuyên tâm khối 4×4×4 giao nhau ở lõi — phải đếm chuẩn cả mặt ngoài lẫn 48 mặt vách trong lòng đường hầm!',
        statementHtml: `
          <p>Một khối lập phương đặc kích thước <code>4 cm × 4 cm × 4 cm</code> (gồm <code>64</code> khối đơn vị) bị khoan thủng bởi <b>3 đường hầm hình hộp vuông <code>2 × 2 × 4</code></b> đi xuyên qua chính giữa tâm của mỗi cặp mặt đối diện (Trước – Sau, Trái – Phải và Trên – Dưới).</p>
          <p><b>Câu hỏi:</b> Tính <b>tổng diện tích toàn phần</b> (bao gồm cả phần bề mặt bên ngoài và toàn bộ các vách bên trong lòng đường hầm) của khối khung còn lại theo <code>cm²</code>.</p>
        `,
        answerPlaceholder: 'Nhập tổng diện tích toàn phần (cm²)...',
        acceptedAnswers: ['120', '120 cm2', '120cm2'],
        thinkingHtml: `
          <ol>
            <li><b>Giải phẫu khối khung còn lại:</b> Khi khoan 3 đường hầm <code>2 × 2</code> xuyên tâm khối <code>4 × 4 × 4</code>, toàn bộ phần ruột giữa bị lấy đi, chỉ còn lại đúng <b>bộ khung gồm 8 khối đỉnh góc và 12 cặp khối dọc theo 12 cạnh</b> (tổng cộng <code>8 + 12×2 = 32</code> khối đơn vị)!</li>
            <li><b>Tách mặt phẳng 2D thành "Vỏ ngoài" + "6 Cổ hầm":</b> Mỗi mặt ngoài là hình vuông <code>4×4</code> thủng lỗ <code>2×2</code>; còn từ buồng rỗng <code>2×2×2</code> ở tâm nhìn ra 6 cửa có đúng 6 cổ hầm ngắn dài <code>1 cm</code>!</li>
          </ol>
        `,
        hints: [
          'Đừng hoảng trước 3 đường hầm giao nhau! Trước hết hãy tính diện tích <b>6 mặt ngoài</b>: mỗi mặt vuông <code>4 × 4 = 16 cm²</code> bị khoét một cửa sổ vuông <code>2 × 2 = 4 cm²</code> ở chính giữa ⇒ 6 mặt ngoài có diện tích bao nhiêu?',
          '6 mặt ngoài có <span class="m-inline">6 × (16 − 4) = 72 cm²</span>. Bây giờ hãy đứng ở buồng rỗng <code>2 × 2 × 2</code> ngay tâm khối nhìn ra 6 hướng (Trên, Dưới, Trước, Sau, Trái, Phải): mỗi hướng là một cổ đường hầm hình vuông <code>2 × 2</code> sâu đúng <code>1 cm</code>!',
          'Mỗi cổ đường hầm vuông <code>2 × 2</code> sâu <code>1 cm</code> có chu vi thành hầm là <span class="m-inline">4 × 2 = 8 cm</span> nên diện tích 4 vách thành của 1 cổ hầm là <code>8 × 1 = 8 cm²</code> (và các cổ hầm không chồng lấn vách nhau!). Nhân cho 6 cổ hầm rồi cộng với <code>72 cm²</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Diện tích 6 mặt vỏ ngoài bằng hình phẳng 2D):</b> Mỗi mặt của khối <code>4 × 4 × 4</code> là hình vuông <code>16 cm²</code> bị đục một lỗ vuông <code>2 × 2 = 4 cm²</code> ở tâm nên còn <code>12 cm²</code>. Tổng diện tích mặt ngoài là:</p>
          <div class="math-block">S<sub>ngoài</sub> = 6 × (16 − 4) = 72 cm²</div>
          <p><b>Bước 2 (Diện tích vách trong lòng hầm):</b> Ba đường hầm giao nhau tạo ra một buồng trống <code>2 × 2 × 2</code> ở chính tâm. Nối từ buồng trống tâm này ra 6 mặt ngoài là <b>6 đoạn cổ hầm</b> độc lập, mỗi đoạn có mặt cắt vuông <code>2 × 2</code> và chiều sâu đúng <code>1 cm</code>. Mỗi đoạn cổ hầm có 4 vách thành diện tích <span class="m-inline">4 × (2 × 1) = 8 cm²</span>:</p>
          <div class="math-block">S<sub>trong hầm</sub> = 6 × 8 = 48 cm²</div>
          <p><b>Bước 3 (Cộng tổng):</b> <span class="m-inline">S<sub>toàn phần</sub> = 72 + 48 = <b>120 cm²</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng độc lập bằng Đồ thị Khối &amp; Mặt dán — Tuyệt đối không sợ đếm trùng!):</b> Khối khung còn lại gồm <code>8</code> khối đỉnh + <code>12 × 2 = 24</code> khối cạnh = <code>32</code> khối lập phương đơn vị (có <span class="m-inline">32 × 6 = 192</span> mặt vuông). Dọc theo mỗi cạnh trong <code>12</code> cạnh của lập phương lớn là một thanh 4 khối nối tiếp có đúng <code>3</code> mối dán mặt phẳng (tổng cộng <span class="m-inline">12 × 3 = 36</span> mối dán, ngoài ra không còn mối dán nào khác!). Trừ đi <code>2 × 36 = 72</code> mặt bị dán khuất: <span class="m-inline">192 − 72 = <b>120 cm²</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy cộng trùng giao điểm 3 đường hầm</div>Nhiều bạn tính diện tích xung quanh của cả một hầm dài 4 cm là <code>4 × (2 × 4) = 32 cm²</code> rồi nhân 3 hầm thành <code>96</code>, cộng với <code>72</code> ra <code>168 cm²</code> — SAI vì vùng tâm <code>2 × 2 × 2</code> ở giữa đã bị rỗng hoàn toàn, không hề có vách ngăn nào ở giữa buồng tâm cả!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>120 cm²</b> (<code>72 cm²</code> mặt ngoài + <code>48 cm²</code> vách hầm bên trong).`
      }
    },

    // ========================================================================
    // 110: LỚP 6 — DẠNG 10: HÌNH KHAI TRIỂN LẬP PHƯƠNG & XÚC XẮC LĂN (3D <-> 2D)
    // ========================================================================
    {
      id: 110,
      code: 'L6 • Dạng 10',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'intl',
      contestYear: 2025,
      exam: 'IKMC Kangaroo, Bebras & AMC 8',
      topic: 'Dạng 10: Hình khai triển & Xúc xắc lăn (2D ⇄ 3D)',
      shortTitle: 'Gấp Lưới Z 2D Thành Lập Phương 3D',
      title: 'Lớp 6 – Dạng 10 (Biến đổi 2D ⇄ 3D): Quy Tắc "Cách 1 Ô" & "Xoay Góc Chữ L 90°" Trên Hình Khai Triển',
      vizId: 'g6_cubenet',
      vizTitle: 'Mô Hình Gấp Mượt Lưới 2D Thành Khối Lập Phương 3D (0% → 100%) & Cung Xoay Chữ L 90°',
      vizGuideHtml: 'Kéo thanh trượt <b>📐 Góc gấp 2D → 3D (0% → 100%)</b> để xem tận mắt 6 ô vuông phẳng dạng bậc thang Z từ từ gập lên trong không gian 3D khép thành khối lập phương, và đối chiếu màu sắc 3 cặp mặt đối diện!',
      statementHtml: `
        <p>Cho một tấm bìa phẳng 2D gồm <b>6 ô vuông</b> đánh số từ <code>1</code> đến <code>6</code> xếp theo hình bậc thang chữ Z trên lưới:</p>
        <ul>
          <li><b>Hàng 1 (trên):</b> Ô <code>[1]</code> và ô <code>[2]</code> nằm kề nhau ở cột 1 và cột 2;</li>
          <li><b>Hàng 2 (giữa):</b> Ba ô <code>[3] — [4] — [5]</code> nằm liên tiếp ở cột 2, cột 3, cột 4 (ô <code>[3]</code> nằm ngay dưới ô <code>[2]</code>);</li>
          <li><b>Hàng 3 (dưới):</b> Ô <code>[6]</code> nằm ở cột 4 (ngay dưới ô <code>[5]</code>).</li>
        </ul>
        <p>Khi gấp tấm bìa này theo các cạnh kề thành một khối lập phương 3D, gọi <code>a, b, c</code> lần lượt là chữ số ở mặt <b>đối diện</b> với mặt <code>1</code>, mặt <code>2</code> và mặt <code>3</code>.</p>
        <p><b>Câu hỏi:</b> Hãy tìm số có 3 chữ số <b><code>abc</code></b> (viết liền <code>a, b, c</code> theo đúng thứ tự đó).</p>
      `,
      answerPlaceholder: 'Nhập số 3 chữ số abc (ví dụ: 465)...',
      acceptedAnswers: ['465', '4-6-5', '4, 6, 5', '4,6,5'],
      hints: [
        'Không cần cắt giấy thật! Trước tiên hãy nhìn vào <b>Hàng 2</b> có 3 ô thẳng hàng liên tiếp <code>[3] — [4] — [5]</code>: khi gập hai cánh hai bên lên 90° quanh ô giữa <code>[4]</code>, hai mặt nào sẽ đứng song song đối diện nhau?',
        'Đúng rồi: <b>Quy tắc Cách 1 ô thẳng hàng</b> cho ngay <code>3</code> đối diện với <code>5</code> (<code>c = 5</code>)! Bây giờ để tìm mặt đối diện với <code>[1]</code>, hãy dùng <b>Phép xoay góc chữ L 90°</b>: lăn ô <code>[1]</code> (đang dính bên trái ô <code>[2]</code>) xoay 90° quanh góc chung xuống dính vào bên trái ô <code>[3]</code>!',
        'Sau khi lăn 90°, ô <code>[1]</code> tạo với Hàng 2 thành dải thẳng <code>[1] — [3] — [4]</code> ⇒ Cách 1 ô suy ra ngay <code>1</code> đối diện với <code>4</code> (<code>a = 4</code>)! Cặp duy nhất còn lại cho <code>2</code> là số mấy (<code>b = ?</code>)? Ghép thành số <code>abc</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Dùng Quy tắc "Cách 1 ô thẳng hàng" cho dải <code>[3]–[4]–[5]</code>, rồi xoay cánh chữ L <code>[1]–[2]</code> một góc 90° xuống cạnh <code>[3]</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Tại sao học sinh hay lúng túng với hình khai triển chữ Z / bậc thang?</b> Vì chỉ có 1 dải 3 ô thẳng hàng <code>[3]–[4]–[5]</code>, còn các ô <code>[1], [2], [6]</code> nằm lệch dòng!</li>
          <li><b>Hai định lý bất biến phẳng hóa mọi hình khai triển lập phương:</b><br/>
            • <i>Định lý 1 (Cách 1 ô):</i> Hai ô cùng hàng/cột cách nhau đúng 1 ô luôn đối diện nhau.<br/>
            • <i>Định lý 2 (Bước nhảy Mã 2×3 / Xoay cạnh chữ L 90°):</i> Hai cạnh tạo góc vuông chữ L trên lưới phẳng khi gấp thành 3D sẽ chập khít làm một cạnh! Vì vậy ta được quyền <b>xoay 90°</b> cả nhánh ô quanh đỉnh góc lõm mà không làm đổi vị trí mặt trên lập phương 3D!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy nhìn chéo nhầm <code>1</code> đối diện <code>6</code></div>Nhìn trên giấy phẳng thấy <code>[1]</code> ở đầu góc trái-trên còn <code>[6]</code> ở đầu góc phải-dưới đối xứng xa nhau nhất nên rất nhiều bạn đoán bừa <code>1 ↔ 6</code>! Kỳ thực khi gấp lại, cả <code>[1]</code> (Mặt Trái) và <code>[6]</code> (Mặt Trước) lại <b>kề sát cạnh nhau</b> chứ hoàn toàn không đối diện!`,
      finalAnswerHtml: `Đáp số: <b>465</b> (<code>1 ↔ 4</code>, <code>2 ↔ 6</code>, <code>3 ↔ 5</code> ⇒ <code>a = 4, b = 6, c = 5</code>).`,
      mindsetHtml: `
        <p><b>Tư duy Toán – Tin (Biến đổi Nhóm quay SO(3) &amp; Đồ thị đối ngẫu):</b> Mọi hình khai triển lập phương thực chất là một <i>Cây khung (Spanning Tree)</i> gồm 5 cạnh bản lề của đồ thị 6 mặt khối lập phương! Phép "xoay góc chữ L 90°" chính là thao tác cắt một bản lề và dán sang bản lề kề trên cây khung.</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cách 1 ô & Xoay chữ L ★',
          title: 'Biến đổi hoàn toàn trên mặt phẳng 2D trong 15 giây không cần tưởng tượng rối mắt',
          bodyHtml: `
            <p><b>1. Tìm cặp của <code>3</code> (Quy tắc Cách 1 ô):</b> Trên Hàng 2 có 3 ô liên tiếp <code>[3] — [4] — [5]</code> ⇒ Mặt <code>3</code> chắc chắn đối diện mặt <b><code>5</code></b> (<code>c = 5</code>).</p>
            <p><b>2. Tìm cặp của <code>1</code> (Xoay góc chữ L 90°):</b> Cạnh dưới của ô <code>[1]</code> và cạnh trái của ô <code>[3]</code> chung đỉnh góc lõm giữa <code>[2]–[3]</code> nên khi gấp 3D sẽ chập vào nhau! Ta xoay ô <code>[1]</code> một góc <code>90°</code> ngược chiều kim đồng hồ xuống nằm ngay bên trái ô <code>[3]</code>, tạo thành hàng ngang <code>[1] — [3] — [4]</code> ⇒ Cách 1 ô suy ra mặt <code>1</code> đối diện mặt <b><code>4</code></b> (<code>a = 4</code>).</p>
            <p><b>3. Tìm cặp của <code>2</code> (Loại trừ duy nhất):</b> Sau khi đã ghép <code>(3, 5)</code> và <code>(1, 4)</code>, chỉ còn lại đúng cặp <code>2</code> đối diện <b><code>6</code></b> (<code>b = 6</code>) ⇒ Số cần tìm là <b><code>465</code></b>!</p>
          `
        },
        {
          tab: 'Cách 2: Quy tắc "Mã đi chữ nhật 2×3"',
          title: 'Mẹo nhận diện nhanh trên lưới Olympiad Châu Á (SASMO / Kangaroo)',
          bodyHtml: `
            <p>Trên bất kỳ hình khai triển hợp lệ nào của khối lập phương, hai ô nằm ở <b>hai góc đối diện của khung chữ nhật <code>2 × 3</code></b> (nhảy chữ L như quân Mã: 2 ô một phương + 1 ô vuông góc) hoặc cách nhau một bậc thang chữ Z kép luôn là <b>hai mặt đối diện</b>:</p>
            <ul>
              <li>Trên dải ngang Hàng 2 <code>[3] — [4] — [5]</code>: cách 1 ô cho ngay <code>3 ↔ 5</code> (<code>c = 5</code>).</li>
              <li>Từ <code>[1](1,1)</code> nhảy chữ L (sang phải 2 cột, xuống 1 hàng) tới đúng <code>[4](2,3)</code> ⇒ <code>1 ↔ 4</code> (<code>a = 4</code>).</li>
              <li>Đường chéo bậc thang chữ Z <code>[2](1,2) → [3](2,2) → [4](2,3) → [5](2,4) → [6](3,4)</code> ghép nốt cặp còn lại <code>2 ↔ 6</code> (<code>b = 6</code>) ⇒ Số 3 chữ số cần tìm là <b>465</b>!</li>
            </ul>
          `
        },
        {
          tab: 'Cách 3: Đặt cố định Đáy [3] gấp 3D',
          title: 'Kiểm chứng trực tiếp bằng hệ tọa độ 6 mặt (Đáy – Trên – Trước – Sau – Trái – Phải)',
          bodyHtml: `
            <p>Đặt cố định ô <b><code>[3]</code> nằm ở Mặt Đáy</b> trên mặt bàn rồi gập các mép lên phía trên:</p>
            <ul>
              <li>Ô <code>[2]</code> (phía Bắc của <code>[3]</code>) dựng đứng lên thành <b>Mặt Sau</b>; ô <code>[1]</code> (bên trái <code>[2]</code>) gập tiếp ra trước thành <b>Mặt Trái</b>.</li>
              <li>Ô <code>[4]</code> (bên phải <code>[3]</code>) dựng đứng lên thành <b>Mặt Phải</b> (đối diện Mặt Trái <code>[1]</code> ✓!).</li>
              <li>Ô <code>[5]</code> (gắn tiếp vào <code>[4]</code>) gập ngang úp lên thành <b>Mặt Trên</b> (đối diện Mặt Đáy <code>[3]</code> ✓!).</li>
              <li>Ô <code>[6]</code> (phía Nam của <code>[5]</code>) cụp xuống thành <b>Mặt Trước</b> (đối diện Mặt Sau <code>[2]</code> ✓!).</li>
            </ul>
            <p>Cả 6 mặt khít hoàn hảo ⇒ <code>a = 4, b = 6, c = 5</code> ⇒ <b>465</b>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (IKMC Kangaroo & Bebras): Xúc Xắc Chuẩn Lăn 5 Bước Gấp Khúc Trên Lưới Ô Vuông',
        exam: 'IKMC Kangaroo & Bebras Tin Học',
        twistSummary: 'Chuyển từ gấp hình tĩnh sang biến đổi trạng thái động 3D trên mặt phẳng 2D: Theo dõi bộ 3 mặt (Trên, Trước, Phải) và bất biến "Lăn 2 bước cùng hướng = Đảo mặt Trên ↔ Đáy"!',
        statementHtml: `
          <p>Một viên xúc xắc chuẩn (tổng số chấm trên mọi cặp mặt đối diện luôn bằng <b><code>7</code></b>: <code>1↔6, 2↔5, 3↔4</code>) đặt tại ô xuất phát <code>(0, 0)</code> trên bàn cờ với trạng thái ban đầu:</p>
          <ul>
            <li>Mặt <b>TRÊN</b> có <b><code>1</code> chấm</b>;</li>
            <li>Mặt <b>TRƯỚC</b> (hướng Nam) có <b><code>2</code> chấm</b>;</li>
            <li>Mặt <b>PHẢI</b> (hướng Đông) có <b><code>3</code> chấm</b>.</li>
          </ul>
          <p>Người ta lăn viên xúc xắc không trượt qua các cạnh kề theo lộ trình <b>5 bước</b>: <b>2 bước sang Đông → 2 bước xuống Nam → 1 bước sang Đông</b>.</p>
          <p><b>Câu hỏi:</b> Khi dừng lại ở ô đích, mặt <b>TRÊN CÙNG</b> của viên xúc xắc có bao nhiêu chấm?</p>
        `,
        answerPlaceholder: 'Nhập số chấm ở mặt trên cùng (1..6)...',
        acceptedAnswers: ['3', '3 cham', '3 chấm'],
        thinkingHtml: `
          <ol>
            <li><b>Mã hóa cả viên xúc xắc 3D chỉ bằng 3 con số <code>(Trên, Trước, Phải)</code>:</b> Vì tổng hai mặt đối diện luôn bằng <code>7</code>, biết <code>(Trên, Trước, Phải)</code> là biết ngay <code>(Đáy = 7−Trên, Sau = 7−Trước, Trái = 7−Phải)</code>!</li>
            <li><b>Định lý "Lăn 2 bước thẳng hàng":</b> Bất cứ khi nào xúc xắc lăn <b>2 bước liên tiếp cùng một hướng</b> (lật <code>180°</code>), mặt Trên và mặt Đáy đổi chỗ cho nhau, mặt trục quay giữ nguyên, còn cặp mặt theo hướng lăn đổi chỗ cho nhau!</li>
          </ol>
        `,
        hints: [
          'Chỉ cần ghi 3 số <code>(Trên, Trước, Phải)</code>! Ban đầu tại <code>(0,0)</code> ta có <code>(1, 2, 3)</code> (nên Đáy = 6, Sau = 5, Trái = 4). Khi lăn 1 bước sang <b>Đông (Phải)</b>, mặt Trước giữ nguyên, mặt Trái lật lên thành mặt Trên, còn mặt Trên cũ đổ sang Phải!',
          'Mẹo tính cực nhanh: Lăn <b>2 bước sang Đông</b> là xoay <code>180°</code> sang phải ⇒ Mặt Trước giữ nguyên là <code>2</code>, mặt Trên <code>1</code> lật xuống Đáy (Đáy <code>6</code> lên Trên), mặt Phải <code>3</code> đổi sang Trái (Trái <code>4</code> sang Phải) ⇒ Hết 2 bước Đông trạng thái là <code>(Trên=6, Trước=2, Phải=4)</code>!',
          'Từ <code>(6, 2, 4)</code> lăn tiếp <b>2 bước xuống Nam</b> (xoay <code>180°</code> ra trước): mặt Phải giữ nguyên là <code>4</code>, còn mặt Trên <code>6</code> lại lật <code>180°</code> về <code>7 − 6 = 1</code>! Cuối cùng từ <code>(Trên=1, Trước=5, Phải=4)</code> lăn <b>1 bước sang Đông</b> thì mặt Trái (<code>7 − Phải</code>) sẽ lật lên mặt Trên!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Quy tắc chuyển trạng thái 3 mặt <code>(T, F, R)</code> = (Trên, Trước, Phải)):</b></p>
          <ul>
            <li>Lăn 1 bước sang <b>Đông</b>: mặt Trước giữ nguyên, mặt Trái (<code>7 − R</code>) lật lên Trên, mặt Trên cũ đổ sang Phải ⇒ <span class="m-inline">(T, F, R) ↦ (7 − R, F, T)</span>.</li>
            <li>Lăn 1 bước xuống <b>Nam</b>: mặt Phải giữ nguyên, mặt Sau (<code>7 − F</code>) lật lên Trên, mặt Trên cũ đổ ra Trước ⇒ <span class="m-inline">(T, F, R) ↦ (7 − F, T, R)</span>.</li>
          </ul>
          <p><b>Bước 2 (Tính tuần tự qua 5 bước lăn):</b></p>
          <ul>
            <li>Xuất phát <code>(0,0)</code>: <code>(1, 2, 3)</code></li>
            <li>Đông #1 → <code>(7−3, 2, 1) = (4, 2, 1)</code>; &nbsp; Đông #2 → <code>(7−1, 2, 4) = (6, 2, 4)</code>.</li>
            <li>Nam #1 → <code>(7−2, 6, 4) = (5, 6, 4)</code>; &nbsp; Nam #2 → <code>(7−6, 5, 4) = (1, 5, 4)</code>.</li>
            <li>Đông #3 (bước cuối) → <code>(7−4, 5, 1) = <b>(3, 5, 1)</b></code>.</li>
          </ul>
          <p>Vậy tại ô đích, mặt trên cùng có đúng <b>3 chấm</b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bất biến lật 180° — Giải nhẩm không cần nháp từng bước!):</b><br/>
          • <b>2 bước Đông</b> = lật <code>180°</code> ngang: <code>Trên: 1 → 6</code>, <code>Phải: 3 → 4</code> (mặt Trước vẫn là 2).<br/>
          • <b>2 bước Nam</b> = lật <code>180°</code> dọc: giữ nguyên trục ngang nên <b>mặt Phải vẫn là <code>4</code></b> (suy ra mặt Trái vẫn là <code>7 − 4 = 3</code>!), còn <code>Trên: 6 → 1</code>.<br/>
          • <b>1 bước Đông cuối:</b> Lăn sang phải đúng 1 nấc sẽ đưa mặt Trái (đang là <code>3</code>!) lật thẳng lên làm mặt Trên ⇒ Đáp số <b>3 chấm</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm chiều lăn Đông (Trái lên Trên chứ không phải Phải lên Trên!)</div>Khi viên xúc xắc lăn sang <b>Phải (Đông)</b>, mặt Phải cũ úp xuống ĐẤT (Đáy), còn mặt <b>TRÁI</b> mới là mặt trồi lên đỉnh (Trên)! Ai viết nhầm <code>(T, F, R) ↦ (R, F, 7−T)</code> là ngược chiều quay hoàn toàn!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>3 chấm</b> ở mặt trên cùng.`
      },
      exam3: {
        title: 'Đề 3 (2025 AMC 8 & Kangaroo Cadet): Tìm Tổng Lớn Nhất Của 3 Mặt Cùng Gặp Nhau Tại Một Đỉnh',
        exam: 'AMC 8 & IKMC Kangaroo Cadet 2025',
        isRecent2026: true,
        contestRegion: 'us',
        contestYear: 2025,
        twistSummary: 'Thay vì gấp thử từng đỉnh trong 8 đỉnh của lập phương, dùng đối ngẫu cấu trúc: "3 mặt gặp nhau tại 1 đỉnh ⇔ Chọn đúng 1 mặt từ mỗi cặp trong 3 cặp mặt đối diện"!',
        statementHtml: `
          <p>Một tấm bìa hình chữ thập gồm 6 ô vuông được gấp lại thành một khối lập phương:</p>
          <ul>
            <li>Cột dọc chính giữa từ trên xuống dưới gồm 4 ô ghi các số: <b><code>2, 5, 8, 11</code></b>;</li>
            <li>Hai cánh ngang gắn vào hai bên trái và phải của ô <code>5</code> ghi lần lượt số <b><code>3</code></b> (bên trái) và số <b><code>7</code></b> (bên phải).</li>
          </ul>
          <p>Trên khối lập phương hoàn chỉnh có <code>8</code> đỉnh, mỗi đỉnh là điểm chung của đúng <code>3</code> mặt vuông.</p>
          <p><b>Câu hỏi:</b> Tìm <b>giá trị lớn nhất</b> của tổng 3 con số ghi trên 3 mặt cùng chụm vào một đỉnh.</p>
        `,
        answerPlaceholder: 'Nhập tổng lớn nhất tại một đỉnh...',
        acceptedAnswers: ['26'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao kiểm tra thủ công 8 đỉnh vừa lâu vừa dễ sót?</b> Vì các mặt ở đầu xa của chữ thập (như ô <code>11</code> ở cuối cột dọc) khi cuộn tròn lại sẽ chạm vào hai cánh ngang <code>3</code> và <code>7</code> mà mắt nhìn trên giấy phẳng không thấy chúng gần nhau!</li>
            <li><b>Định lý Tổ hợp Đỉnh Lập phương:</b> Khối lập phương có 3 cặp mặt đối diện. Hai mặt đối diện thì song song (không bao giờ chung đỉnh); ngược lại, cứ chọn <b>1 mặt từ mỗi cặp đối diện</b> (<span class="m-inline">2 × 2 × 2 = 8</span> bộ ba) thì 3 mặt đó đôi một vuông góc nên <b>chắc chắn giao nhau tại đúng 1 đỉnh</b>!</li>
          </ol>
        `,
        hints: [
          'Đừng cố dò từng đỉnh trên hình phẳng! Trước hết hãy dùng quy tắc "Cách 1 ô thẳng hàng" để liệt kê <b>3 cặp mặt đối diện</b> của hình chữ thập này!',
          'Dọc cột <code>[2] – [5] – [8] – [11]</code> cho 2 cặp đối diện là <code>{2, 8}</code> và <code>{5, 11}</code>. Ngang hàng <code>[3] – [5] – [7]</code> cho cặp đối diện thứ ba là <code>{3, 7}</code>.',
          'Tại bất kỳ đỉnh nào của khối lập phương cũng có đúng 3 mặt gặp nhau, mỗi mặt lấy từ một cặp đối diện ở trên (và vì có <code>2 × 2 × 2 = 8</code> cách chọn khớp đúng 8 đỉnh nên mọi cách chọn đều tạo thành 1 đỉnh thật!). Hãy chọn số lớn hơn ở mỗi cặp rồi cộng lại!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Xác định 3 cặp mặt đối diện từ hình khai triển 2D):</b> Áp dụng quy tắc cách 1 ô trên đường thẳng:</p>
          <ul>
            <li>Theo cột dọc <code>2 — 5 — 8 — 11</code>: mặt <code>2</code> đối diện mặt <code>8</code>; mặt <code>5</code> đối diện mặt <code>11</code>.</li>
            <li>Theo hàng ngang <code>3 — 5 — 7</code>: mặt <code>3</code> đối diện mặt <code>7</code>.</li>
          </ul>
          <p><b>Bước 2 (Áp dụng nguyên lý giao 3 mặt vuông góc):</b> Mỗi đỉnh của khối lập phương được tạo bởi giao của 3 mặt đôi một không đối diện nhau — tức chọn đúng 1 số từ mỗi tập <code>{2, 8}</code>, <code>{5, 11}</code> và <code>{3, 7}</code>. Vì có tất cả <span class="m-inline">2 × 2 × 2 = 8</span> bộ chọn tương ứng 1–1 với <code>8</code> đỉnh của khối lập phương, tổng lớn nhất đạt được khi ta chọn số lớn hơn ở cả 3 cặp:</p>
          <div class="math-block">S<sub>max</sub> = max(2, 8) + max(5, 11) + max(3, 7) = 8 + 11 + 7 = <b>26</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dựng trực tiếp khối 3D kiểm chứng đỉnh đạt tổng 26):</b> Đặt ô <code>[5]</code> làm Mặt Đáy ⇒ Ô <code>[2]</code> là Mặt Sau, ô <code>[8]</code> là Mặt Trước, ô <code>[3]</code> là Mặt Trái, ô <code>[7]</code> là Mặt Phải, còn ô <code>[11]</code> cuộn tiếp từ Mặt Trước lên úp thành <b>Mặt Trên</b>! Khi đó tại đỉnh <b>Trên – Trước – Phải</b>, ba mặt cùng chụm lại chính là <b>Mặt Trên (<code>11</code>) + Mặt Trước (<code>8</code>) + Mặt Phải (<code>7</code>) = <code>26</code></b>! (Tổng nhỏ nhất ở đỉnh đối diện Dưới–Sau–Trái là <code>5 + 2 + 3 = 10</code>).</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chỉ xét các ô có chung góc ngay trên tờ giấy 2D!</div>Trên giấy phẳng, quanh ô <code>[5]</code> chỉ thấy các cụm như <code>(2, 5, 7) = 14</code> hoặc <code>(5, 8, 7) = 20</code>, còn ô <code>[11]</code> nằm tít ở đuôi dưới một mình nên học sinh quên mất khi cuộn 3D lên nắp, ô <code>[11]</code> chạm vào cả <code>[8]</code> lẫn <code>[7]</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>26</b> (Đỉnh chung của 3 mặt <code>8, 11, 7</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Ghép Thêm 1 Ô Vào Khối Chữ T Để Tạo Hình Khai Triển Lập Phương Hợp Lệ',
        exam: 'SASMO Gold & Tuyển Sinh Lớp 6–7 Chuyên',
        twistSummary: 'Suy luận cấu trúc 11 mẫu hình khai triển lập phương: Từ 5 ô hình chữ T đã phủ 5 mặt, xác định chính xác bao nhiêu vị trí kề cạnh trong 10 vị trí xung quanh sẽ gấp khít thành Mặt Nắp mà không bị đè mặt!',
        statementHtml: `
          <p>Trên một tờ giấy kẻ ô vuông vô hạn, người ta đã tô xanh <b>5 ô vuông tạo thành hình chữ T</b> gồm:</p>
          <ul>
            <li>3 ô liên tiếp ở hàng ngang trên: <code>(1,1), (1,2), (1,3)</code>;</li>
            <li>2 ô ở cột dọc chính giữa nối xuống dưới: <code>(2,2)</code> và <code>(3,2)</code>.</li>
          </ul>
          <p>Xung quanh hình chữ T này có tất cả <b>10 ô vuông trắng</b> có chung ít nhất một cạnh với hình chữ T. Người ta muốn chọn tô thêm <b>đúng 1 ô trắng</b> trong 10 ô đó để thu được một hình khai triển gồm 6 ô vuông có thể gấp thành một khối lập phương hoàn chỉnh.</p>
          <p><b>Câu hỏi:</b> Trong 10 ô trắng kề cạnh đó, có <b>chính xác bao nhiêu ô</b> thỏa mãn yêu cầu?</p>
        `,
        answerPlaceholder: 'Nhập số vị trí ô trắng hợp lệ...',
        acceptedAnswers: ['4', '4 o', '4 ô', '4 vi tri', '4 vị trí'],
        thinkingHtml: `
          <ol>
            <li><b>Gấp thử 5 ô chữ T trước để tìm "Mặt còn khuyết":</b> Đặt ô tâm <code>(2,2)</code> làm <b>Mặt Đáy</b> ⇒ Ô <code>(1,2)</code> dựng thành <b>Mặt Sau</b>, hai cánh <code>(1,1)</code> và <code>(1,3)</code> gập vào làm <b>Mặt Trái</b> và <b>Mặt Phải</b>, còn ô <code>(3,2)</code> dựng lên làm <b>Mặt Trước</b>!</li>
            <li><b>Chìa khóa 1 giây:</b> 5 ô chữ T đã phủ kín Đáy + 4 mặt xung quanh, chỉ còn thiếu duy nhất <b>MẶT NẮP TRÊN</b>! Một mặt phẳng hình hộp có 4 mặt bên thì có đúng <b>4 mép miệng trên</b> — ô thứ 6 gắn vào đúng 1 trong 4 mép miệng trên đó sẽ úp vừa khít làm Mặt Nắp!</li>
          </ol>
        `,
        hints: [
          'Hãy đặt cố định ô giữa <code>(2, 2)</code> trên mặt bàn làm <b>Mặt Đáy</b> rồi gấp 4 ô còn lại của chữ T lên 90°! Bạn sẽ thấy 5 ô chữ T tạo thành một chiếc hộp hở thiếu đúng 1 mặt nào?',
          'Ô <code>(1,2)</code> là Mặt Sau, hai cánh <code>(1,1)</code> và <code>(1,3)</code> xoay vào làm Mặt Trái và Mặt Phải, còn <code>(3,2)</code> dựng lên làm Mặt Trước ⇒ Chiếc hộp chỉ thiếu duy nhất <b>Mặt Nắp Trên</b>! Chiếc hộp có 4 mặt xung quanh (Sau, Trước, Trái, Phải) nên có đúng <b>4 cạnh mép miệng hộp ở phía trên</b>!',
          'Hãy truy ngược từng cạnh trong 4 cạnh miệng hộp về lại tờ giấy 2D: mép trên của Mặt Sau <code>(1,2)</code> là ô phía Bắc <code>(0,2)</code>; mép trên của Mặt Trước <code>(3,2)</code> là ô phía Nam <code>(4,2)</code>; còn khi cánh Trái <code>(1,1)</code> gắn từ Mặt Sau xoay ra trước, cạnh nào của <code>(1,1)</code> đang hướng lên trời làm miệng hộp?!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Xác định mặt còn thiếu của chiếc hộp 5 mặt):</b> Đặt ô <code>(2,2)</code> làm <b>Mặt Đáy</b>:</p>
          <ul>
            <li>Ô <code>(1,2)</code> (phía trên <code>(2,2)</code>) dựng thẳng đứng làm <b>Mặt Sau</b>;</li>
            <li>Hai ô cánh <code>(1,1)</code> và <code>(1,3)</code> gắn vào hai cạnh bên của Mặt Sau nên gập vuông góc ra phía trước làm <b>Mặt Trái</b> và <b>Mặt Phải</b>;</li>
            <li>Ô <code>(3,2)</code> (phía dưới <code>(2,2)</code>) dựng thẳng đứng làm <b>Mặt Trước</b>.</li>
          </ul>
          <p>Như vậy 5 ô chữ T đã tạo thành chiếc hộp 5 mặt hoàn chỉnh, chỉ thiếu duy nhất <b>Mặt Nắp Trên</b>!</p>
          <p><b>Bước 2 (Truy ngược 4 mép miệng hộp về lưới 2D):</b> Để ô thứ 6 gập thành Mặt Nắp Trên, nó phải gắn vào đúng 1 trong 4 cạnh mép trên của 4 mặt xung quanh:</p>
          <ol>
            <li>Mép trên của Mặt Sau <code>(1,2)</code> chính là cạnh Bắc ⇒ Ô <b><code>(0, 2)</code></b> hợp lệ.</li>
            <li>Mép trên của Mặt Trước <code>(3,2)</code> chính là cạnh Nam ⇒ Ô <b><code>(4, 2)</code></b> hợp lệ.</li>
            <li>Khi Mặt Trái <code>(1,1)</code> dựng đứng cùng Mặt Sau rồi gập ra trước, cạnh Bắc của <code>(1,1)</code> vẫn hướng thẳng lên trời làm mép miệng trái ⇒ Ô <b><code>(0, 1)</code></b> hợp lệ! (Trong khi cạnh Tây <code>(1,0)</code> gập vào đè lên Mặt Trước, cạnh Nam <code>(2,1)</code> đè lên Mặt Đáy!).</li>
            <li>Đối xứng, mép miệng phải của <code>(1,3)</code> là cạnh Bắc ⇒ Ô <b><code>(0, 3)</code></b> hợp lệ!</li>
          </ol>
          <p>Vậy trong 10 ô kề cạnh chỉ có chính xác <b>4 ô hợp lệ</b>: <code>(0,1), (0,2), (0,3)</code> và <code>(4,2)</code>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đối chiếu với Bảng phân loại 11 Hình khai triển Lập phương kinh điển):</b> Mọi hình khai triển lập phương có cột trục dài 4 ô đều thuộc họ <b><code>1–4–1</code></b> (hai cánh nằm ở hai phía khác nhau của trục 4 ô):<br/>
          • Nếu nối thêm <code>(0,2)</code> hoặc <code>(4,2)</code>, trục dọc kéo dài thành 4 ô nhưng 2 cánh <code>(1,1)</code> và <code>(1,3)</code> nằm hai bên trục ⇒ Đều là mẫu chữ thập <code>1–4–1</code> chuẩn (2 cách)!<br/>
          • Nếu nối vào <code>(0,1)</code> hoặc <code>(0,3)</code>, ta thu được mẫu bậc thang <b><code>1–3–2</code></b> chuẩn (2 cách)!<br/>
          Còn cả 6 vị trí kia đều tạo ra hình chữ U kẹp góc vuông <code>2×2</code> khuyết hoặc đặt cả 2 cánh về cùng một bên của trục (<code>0–4–2</code>) nên chắc chắn đè mặt!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chết người: Tưởng hai đầu ngang <code>(1,0)</code> và <code>(1,4)</code> gấp được thành nắp!</div>Rất nhiều bạn nối dài thanh ngang của chữ T sang <code>(1,0)</code> thành hàng 4 ô <code>(1,0)–(1,1)–(1,2)–(1,3)</code> mà quên rằng khi hàng 4 ô đó cuộn thành 4 mặt vòng quanh (Trái–Sau–Phải–Trước), ô <code>(1,0)</code> sẽ biến thành <b>Mặt Trước</b> và đè thẳng vào ô <code>(3,2)</code> vốn cũng là Mặt Trước! Hãy bấm thử vào từng ô trên mô hình 3D bên phải để tận mắt xem va chạm!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>4 vị trí</b> (<code>(0,1), (0,2), (0,3)</code> ở phía trên thanh ngang và <code>(4,2)</code> ở đáy chân chữ T).`
      }
    }
  ];

  const SPATIAL_G7 = [
    // ========================================================================
    // 209: LỚP 7 — DẠNG 9: SƠN MẶT NGOÀI & CẮT KHỐI 3D (3D -> 0D, 1D, 2D, LÕI)
    // ========================================================================
    {
      id: 209,
      code: 'L7 • Dạng 9',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 4,
      isRecent2026: false,
      exam: 'AMC 8, MATHCOUNTS & HSG Lớp 6–7',
      topic: 'Dạng 9: Sơn & Cắt khối 3D → Đỉnh, Cạnh, Mặt 2D',
      shortTitle: 'Bóc Lớp Khối Hộp Sơn 6×5×4',
      title: 'Lớp 7 – Dạng 9 (Phân rã 3D → 0D/1D/2D): Sơn Mặt Ngoài Khối Hộp & Kỹ Thuật "Bóc Vỏ Củ Hành"',
      vizId: 'g7_paintcube',
      vizTitle: 'Mô Hình Tách Lớp 3D (Exploded View): 8 Đỉnh (3 Mặt) • 12 Thanh Cạnh (2 Mặt) • 6 HCN Phẳng 2D (1 Mặt) • Lõi',
      vizGuideHtml: 'Kéo thanh trượt <b>💥 Độ tách lớp 3D (Explode 0% → 100%)</b> hoặc bấm lọc từng nhóm <code>3 mặt / 2 mặt / 1 mặt / 0 mặt</code> để xem khối hộp <code>6×5×4</code> bung ra thành các hình chữ nhật phẳng 2D <code>(a−2)×(b−2)</code>!',
      statementHtml: `
        <p>Một khối gỗ đặc hình hộp chữ nhật kích thước <b><code>6 cm × 5 cm × 4 cm</code></b> được nhúng sơn đỏ kín toàn bộ <code>6</code> mặt ngoài, sau đó cưa theo lưới đều thành <code>6 × 5 × 4 = 120</code> khối lập phương nhỏ cạnh <code>1 cm</code>.</p>
        <p><b>Câu hỏi:</b> Trong <code>120</code> khối lập phương nhỏ đó, có tất cả <b>bao nhiêu khối được sơn đỏ ĐÚNG 1 MẶT</b>?</p>
      `,
      answerPlaceholder: 'Nhập số khối nhỏ được sơn đúng 1 mặt...',
      acceptedAnswers: ['52', '52 khoi', '52 khối'],
      hints: [
        'Một khối nhỏ chỉ dính sơn <b>đúng 1 mặt</b> khi nó nằm trên một trong 6 mặt của khối hộp lớn nhưng <i>không được chạm vào bất kỳ cạnh hay đỉnh nào</i> (vì chạm cạnh sẽ dính 2 mặt sơn, chạm đỉnh sẽ dính 3 mặt sơn)!',
        'Hãy hạ chiều từng mặt hộp xuống một <b>hình chữ nhật phẳng 2D</b>! Xét mặt trên có kích thước <code>6 × 5</code>: khi "gọt bỏ" viền biên rộng <code>1 cm</code> ở cả 4 phía (trái, phải, trên, dưới), hình chữ nhật lõi bên trong còn lại kích thước là <code>(6 − 2) × (5 − 2) = 4 × 3 = 12</code> ô!',
        'Khối hộp có 3 cặp mặt đối diện kích thước <code>6×5</code>, <code>6×4</code> và <code>5×4</code>. Hãy tính diện tích 3 hình chữ nhật phẳng sau khi bóc viền <code>(4×3, 4×2, 3×2)</code> rồi nhân đôi cho 3 cặp mặt!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Trên mỗi mặt chữ nhật 2D kích thước <code>A × B</code>, bóc bỏ khung viền rộng 1 ô xung quanh sẽ còn lại hình chữ nhật lõi <code>(A − 2) × (B − 2)</code> gồm toàn các khối sơn đúng 1 mặt!',
      thinkingHtml: `
        <ol>
          <li><b>Bản đồ Hạ chiều theo số mặt sơn (Từ 3D xuống các hình cơ bản):</b> Với khối hộp <code>a × b × c</code> (<span class="m-inline">a, b, c ≥ 2</span>) sơn kín 6 mặt, số mặt sơn của mỗi khối con tương ứng 1–1 với chiều hình học của bộ phận chứa nó:<br/>
            • <b><code>3 mặt sơn</code> (0D — Đỉnh):</b> Luôn là <b>8 đỉnh</b> = <code>8</code> khối.<br/>
            • <b><code>2 mặt sơn</code> (1D — Đoạn cạnh):</b> 12 cạnh sau khi cắt bỏ 2 đầu đỉnh = <span class="m-inline">4[(a−2) + (b−2) + (c−2)]</span>.<br/>
            • <b><code>1 mặt sơn</code> (2D — Hình chữ nhật lõi mặt):</b> 6 mặt phẳng bóc viền = <span class="m-inline">2[(a−2)(b−2) + (b−2)(c−2) + (c−2)(a−2)]</span>.<br/>
            • <b><code>0 mặt sơn</code> (3D — Khối lõi trong):</b> Bóc vỏ cả 6 phía = <span class="m-inline">(a−2)(b−2)(c−2)</span>.</li>
          <li><b>Chốt kiểm chứng chống sai sót 100%:</b> Tổng cả 4 nhóm luôn phải bằng đúng thể tích ban đầu <span class="m-inline">a × b × c</span>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai bẫy mất điểm hay gặp nhất</div><b>1. Trừ 1 thay vì trừ 2:</b> Bóc viền hai đầu của một đoạn dài <code>6</code> phải trừ <b>cả đầu trái lẫn đầu phải</b> (<code>6 − 2 = 4</code>), tuyệt đối không phải <code>6 − 1 = 5</code>!<br/><b>2. Trường hợp suy biến khi có một cạnh bằng 1:</b> Nếu tấm gỗ mỏng <code>6 × 5 × 1</code> thì một khối ở giữa tấm gỗ bị sơn cả mặt trên lẫn mặt dưới (2 mặt!), không áp dụng máy móc công thức <code>a, b, c ≥ 2</code> được.`,
      finalAnswerHtml: `Đáp số: <b>52 khối</b> sơn đúng 1 mặt (Kiểm chứng đủ 120 khối: <code>8 [3 mặt] + 36 [2 mặt] + 52 [1 mặt] + 24 [0 mặt] = 120</code>).`,
      mindsetHtml: `
        <p><b>Tư duy Đa thức Đại số (Khai triển Nhị thức 3 chiều):</b> Nhìn đẳng thức <span class="m-inline">6 × 5 × 4 = (4 + 2)(3 + 2)(2 + 2)</span>! Khi khai triển tích 3 ngoặc này theo lũy thừa của <code>2</code>, ta thu được chính xác 4 hạng tử: <span class="m-inline">2³ = 8</span> (3 mặt), <span class="m-inline">2²(4+3+2) = 36</span> (2 mặt), <span class="m-inline">2¹(12+8+6) = 52</span> (1 mặt), và <span class="m-inline">2⁰(4·3·2) = 24</span> (0 mặt)!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bóc viền 6 mặt phẳng 2D ★',
          title: 'Chuyển mỗi mặt hộp sang bài toán diện tích hình chữ nhật phẳng (A−2)×(B−2)',
          bodyHtml: `
            <p>Khối con được sơn đúng 1 mặt là các khối nằm lọt bên trong lòng của 6 mặt chữ nhật (không chạm 12 cạnh biên). Khi bóc bỏ 1 hàng biên ở mỗi bên (mỗi chiều giảm đi <code>2</code> đơn vị):</p>
            <ul>
              <li>Hai mặt Trên &amp; Dưới (<code>6 × 5</code>) → lõi phẳng <code>(6−2) × (5−2) = 4 × 3 = 12</code> khối/mặt.</li>
              <li>Hai mặt Trước &amp; Sau (<code>6 × 4</code>) → lõi phẳng <code>(6−2) × (4−2) = 4 × 2 = 8</code> khối/mặt.</li>
              <li>Hai mặt Trái &amp; Phải (<code>5 × 4</code>) → lõi phẳng <code>(5−2) × (4−2) = 3 × 2 = 6</code> khối/mặt.</li>
            </ul>
            <div class="math-block">N<sub>1 mặt</sub> = 2 × (12 + 8 + 6) = 2 × 26 = <b>52 khối</b></div>
          `
        },
        {
          tab: 'Cách 2: Đếm Phần bù Bảo toàn 120 khối',
          title: 'Lấy tổng 120 khối trừ đi Đỉnh (8), Cạnh (36) và Lõi không sơn (24)',
          bodyHtml: `
            <p>Ta tính 3 nhóm còn lại cực nhanh để kiểm chứng chéo:</p>
            <ul>
              <li><b>Nhóm 3 mặt sơn (8 đỉnh):</b> <code>8</code> khối.</li>
              <li><b>Nhóm 2 mặt sơn (12 cạnh bóc 2 đầu):</b> <span class="m-inline">4 × [(6−2) + (5−2) + (4−2)] = 4 × (4 + 3 + 2) = 36</span> khối.</li>
              <li><b>Nhóm 0 mặt sơn (khối lõi 3D bên trong):</b> <span class="m-inline">(6−2) × (5−2) × (4−2) = 4 × 3 × 2 = 24</span> khối.</li>
            </ul>
            <p>Suy ra số khối sơn đúng 1 mặt là: <span class="m-inline">120 − (8 + 36 + 24) = 120 − 68 = <b>52 khối</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Khai triển Đại số (a−2 + 2)',
          title: 'Góc nhìn Hàm sinh Đa thức cực mạnh cho mọi chiều không gian',
          bodyHtml: `
            <p><b>Vì sao phép tách <code>L = (L − 2) + 2</code> đếm được số mặt sơn?</b> Trên mỗi trục kích thước <code>L</code> (dài, rộng, cao), có đúng <code>(L − 2)</code> vị trí ở khoảng giữa (đóng góp <code>0</code> mặt sơn theo trục đó) và <code>2</code> vị trí đầu mút chạm vỏ ngoài (đóng góp <code>1</code> mặt sơn theo trục đó). Khi nhân 3 ngoặc theo quy tắc nhân tổ hợp:</p>
            <div class="math-block">120 = (4 + 2)(3 + 2)(2 + 2) = (4·3·2) + 2¹·(4·3 + 4·2 + 3·2) + 2²·(4 + 3 + 2) + 2³</div>
            <p>Hạng tử chứa lũy thừa <span class="m-inline">2<sup>k</sup></span> chính là tổng các cách chọn đúng <code>k</code> trục lấy ở đầu mút (2 lựa chọn/trục) và <code>3 − k</code> trục lấy ở khoảng giữa — tức đếm chính xác số khối được sơn đúng <code>k</code> mặt! Với <code>k = 1</code>, hạng tử <span class="m-inline">2¹</span> cho ngay <span class="m-inline">2 × (12 + 8 + 6) = <b>52 khối</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (AMC 8 & Tuyển Sinh Chuyên): Khối Lập Phương 5×5×5 Đặt Trên Sàn — Chỉ Sơn 5 Mặt (Đáy Không Sơn!)',
        exam: 'AMC 8 & Tuyển Sinh Chuyên',
        twistSummary: 'Biến đổi phá vỡ công thức học vẹt (n−2)³: Mặt đáy sát sàn KHÔNG bị phun sơn, làm chiều cao của khối lõi không sơn kéo dài chạm xuống tận mặt đất!',
        statementHtml: `
          <p>Một khối lập phương lớn kích thước <b><code>5 cm × 5 cm × 5 cm</code></b> (gồm <code>125</code> khối nhỏ <code>1 × 1 × 1</code>) được đặt nằm yên trên sàn nhà. Người ta dùng bình xịt phun sơn xanh kín tất cả các mặt lộ ra ngoài (gồm <b>mặt nắp trên và 4 mặt xung quanh</b>, còn <b>mặt đáy áp sát sàn nhà hoàn toàn không dính sơn</b>).</p>
          <p><b>Câu hỏi:</b> Khi tháo rời thành <code>125</code> khối nhỏ, có tất cả <b>bao nhiêu khối nhỏ KHÔNG dính bất kỳ mặt sơn nào</b>?</p>
        `,
        answerPlaceholder: 'Nhập số khối không dính sơn (0 mặt sơn)...',
        acceptedAnswers: ['36', '36 khoi', '36 khối'],
        thinkingHtml: `
          <ol>
            <li><b>Đừng học thuộc lòng <code>(n − 2)³</code>! Hãy nhớ BẢN CHẤT của phép trừ:</b> Ta trừ <code>2</code> trên một trục là vì trục đó bị sơn ở <i>cả hai đầu</i>! Nếu một trục chỉ bị sơn ở <i>một đầu</i> thì ta chỉ bóc đi <b><code>1</code> lớp</b>!</li>
            <li><b>Giải phẫu 3 chiều dài – rộng – cao:</b> Chiều ngang bị sơn cả Trái &amp; Phải (<code>5 − 2 = 3</code>); chiều sâu bị sơn cả Trước &amp; Sau (<code>5 − 2 = 3</code>); riêng chiều cao chỉ bị sơn Mặt Trên, còn Mặt Đáy sạch sơn nên chỉ bóc 1 tầng trên (<code>5 − 1 = 4</code>)!</li>
          </ol>
        `,
        hints: [
          'Nếu nhắm mắt lấy <code>(5 − 2)³ = 27</code> là bạn đã mặc định mặt đáy cũng bị sơn! Hãy xét riêng từng tầng ngang của khối <code>5 × 5 × 5</code> từ trên xuống dưới.',
          'Tầng 5 (nắp trên cùng) bị phun sơn từ trên xuống nên cả 25 khối tầng 5 đều dính sơn. Còn ở <b>4 tầng dưới (Tầng 1, 2, 3, 4)</b>: mỗi tầng là một lát vuông <code>5 × 5</code> chỉ bị phun sơn ở 4 mép xung quanh!',
          'Trên mỗi lát vuông 2D <code>5 × 5</code> của 4 tầng dưới, bóc vòng viền ngoài cùng đi sẽ còn lại lõi vuông phẳng <code>(5 − 2) × (5 − 2) = 3 × 3 = 9</code> khối sạch sơn (kể cả tầng 1 sát sàn vì sàn không có sơn!). Nhân cho 4 tầng!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Phân tích số lớp bị bóc theo từng trục tọa độ):</b> Một khối nhỏ không dính sơn khi nó không nằm ở mặt trên và không nằm ở 4 mặt xung quanh:</p>
          <ul>
            <li><b>Chiều trái – phải:</b> Bóc 2 vách trái và phải ⇒ còn <code>5 − 2 = 3</code> hàng.</li>
            <li><b>Chiều trước – sau:</b> Bóc 2 vách trước và sau ⇒ còn <code>5 − 2 = 3</code> cột.</li>
            <li><b>Chiều trên – dưới:</b> Chỉ bóc 1 lớp ở mặt nắp trên (vì mặt đáy sát sàn không bị sơn!) ⇒ còn <code>5 − 1 = 4</code> tầng!</li>
          </ul>
          <p><b>Bước 2 (Tính thể tích khối lõi không sơn):</b> Khối lõi sạch sơn là một hình hộp chữ nhật đứng chạm sàn có kích thước <code>3 × 3 × 4</code>:</p>
          <div class="math-block">N<sub>0 mặt</sub> = 3 × 3 × 4 = <b>36 khối</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng đủ cả 4 nhóm cộng lại đúng 125 khối):</b><br/>
          • <b>3 mặt sơn:</b> Chỉ có <code>4</code> đỉnh ở nắp trên = <code>4</code> khối (4 đỉnh sát sàn chỉ dính 2 mặt bên nên chuyển xuống nhóm 2 mặt!).<br/>
          • <b>2 mặt sơn:</b> 4 cạnh nắp trên (<code>4 × 3 = 12</code>) + 4 cột góc đứng cao 4 tầng từ sàn lên sát nắp (<code>4 × 4 = 16</code>) = <code>28</code> khối.<br/>
          • <b>1 mặt sơn:</b> Lõi nắp trên (<code>3 × 3 = 9</code>) + lõi 4 mặt bên (mỗi mặt là hình chữ nhật <code>3 × 4 = 12</code>, 4 mặt là <code>48</code>) = <code>57</code> khối.<br/>
          • <b>Tổng kiểm chứng:</b> <code>4 + 28 + 57 + 36 = 125</code> khối (khớp tuyệt đối 100%)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển: Đáp số 27 của những ai thuộc vẹt công thức!</div>Trong đề thi thật, đáp án nhiễu A luôn là <code>27</code>! Hãy nhớ quy tắc vàng: <b>Trục nào sơn 2 đầu thì trừ 2, sơn 1 đầu thì trừ 1, không sơn đầu nào thì trừ 0</b>! (Ví dụ đặt khối vào góc tường nhà khiến Đáy + Trái + Sau đều không dính sơn thì số khối sạch sơn tăng lên tới <code>(5−1)(5−1)(5−1) = 4³ = 64</code> khối!).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>36 khối</b> không dính sơn (<code>3 × 3 × 4 = 36</code>).`
      },
      exam3: {
        title: 'Đề 3 (MATHCOUNTS State & AMC 8/10): Tìm Kích Thước n Khi Số Khối 1 Mặt Sơn Bằng Số Khối 0 Mặt Sơn',
        exam: 'MATHCOUNTS State & AMC 8/10',
        isRecent2026: true,
        contestRegion: 'us',
        contestYear: 2024,
        twistSummary: 'Bài toán đại số ngược giữa Diện tích 2D và Thể tích 3D: Lập phương trình cân bằng giữa 6 hình vuông lõi mặt 6(n−2)² và khối lập phương lõi trong (n−2)³!',
        statementHtml: `
          <p>Một khối lập phương lớn kích thước <b><code>n × n × n</code></b> (với <code>n &gt; 2</code> là số nguyên dương) được sơn kín toàn bộ 6 mặt ngoài rồi cắt thành <span class="m-inline">n³</span> khối lập phương đơn vị <code>1 × 1 × 1</code>.</p>
          <p>Khi phân loại các khối đơn vị, người ta nhận thấy số lượng khối được <b>sơn đúng 1 mặt</b> bằng chính xác số lượng khối <b>không có mặt nào được sơn</b>.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của <b><code>n</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập độ dài cạnh n...',
        acceptedAnswers: ['8', 'n=8', 'n = 8'],
        thinkingHtml: `
          <ol>
            <li><b>Biểu diễn cả hai đại lượng theo biến phụ <code>k = n − 2</code> (cạnh của lõi bên trong):</b> Đặt <code>k = n − 2 &gt; 0</code> giúp phương trình bậc 3 co gọn về phép chia nhẩm 1 dòng!</li>
            <li><b>Ý nghĩa hình học của tỉ số Thể tích / Diện tích:</b> Lõi 0 mặt sơn là khối lập phương cạnh <code>k</code> (thể tích <span class="m-inline">k³</span>), còn nhóm 1 mặt sơn chính là 6 mặt vuông cạnh <code>k</code> ốp sát quanh lõi đó (tổng diện tích <span class="m-inline">6k²</span>)!</li>
          </ol>
        `,
        hints: [
          'Đặt độ dài cạnh của khối lõi bên trong sau khi bóc vỏ là <code>k = n − 2</code> (vì <code>n &gt; 2</code> nên <code>k ≥ 1</code>). Hãy viết công thức số khối <code>0 mặt sơn</code> và số khối <code>1 mặt sơn</code> theo <code>k</code>!',
          'Khối lõi không sơn là lập phương <code>k × k × k</code> nên có <span class="m-inline">k³</span> khối. Còn trên mỗi mặt trong 6 mặt ngoài, phần sơn đúng 1 mặt là hình vuông 2D kích thước <code>k × k</code> nên cả 6 mặt có <span class="m-inline">6k²</span> khối!',
          'Cho <span class="m-inline">k³ = 6k²</span> (với <code>k &gt; 0</code>) để tìm <code>k</code>, rồi đừng quên cộng trả lại 2 lớp vỏ biên để ra <code>n = k + 2</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập biểu thức theo lõi <code>k = n − 2</code>):</b> Với <code>n &gt; 2</code>, đặt <code>k = n − 2 ≥ 1</code>:</p>
          <ul>
            <li>Số khối đơn vị sơn đúng 1 mặt (6 hình vuông lõi mặt 2D): <span class="m-inline">N₁ = 6(n − 2)² = 6k²</span>.</li>
            <li>Số khối đơn vị không có mặt nào được sơn (khối lập phương lõi 3D): <span class="m-inline">N₀ = (n − 2)³ = k³</span>.</li>
          </ul>
          <p><b>Bước 2 (Giải phương trình cân bằng):</b> Theo giả thiết <span class="m-inline">N₁ = N₀</span>:</p>
          <div class="math-block">k³ = 6k² &nbsp;⇔&nbsp; k²(k − 6) = 0</div>
          <p>Vì <code>k = n − 2 &gt; 0</code> nên <code>k = 6 ⇒ n = 6 + 2 = <b>8</b></code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Trực giác ghép cặp 1–1 không cần giải phương trình bậc 3!):</b> Hãy chia khối lõi <code>k × k × k</code> thành <code>k</code> lát phẳng 2D nằm ngang, mỗi lát có <span class="m-inline">k²</span> khối không sơn. Trong khi đó, 6 mặt vuông sơn 1 mặt ở bên ngoài mỗi mặt cũng có đúng <span class="m-inline">k²</span> khối! Để số lát <span class="m-inline">k × k²</span> bằng đúng 6 mặt <span class="m-inline">6 × k²</span> thì hiển nhiên phải có đúng <code>k = 6</code> lát ⇒ Cộng 2 lớp vỏ ngoài ra ngay <code>n = 6 + 2 = <b>8</b></code>! <i>(Kiểm chứng tại n=8: 8 + 72 + 216 + 216 = 512 = 8³)</i>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy dừng sớm khi vừa giải ra <code>k = 6</code>!</div>Trong phòng thi MATHCOUNTS / AMC, hơn 30% học sinh giải ra <code>n − 2 = 6</code> quá vui mừng nên khoanh luôn đáp án <code>6</code> mà quên cộng trả lại <code>+ 2</code> để ra <code>n = 8</code>! Luôn đọc lại câu hỏi xem đề hỏi cạnh lõi hay cạnh khối lớn ban đầu.`,
        finalAnswerHtml: `Đáp số Đề 3: <b>n = 8</b> (Khi đó cả nhóm 1 mặt sơn và nhóm 0 mặt sơn đều bằng <code>216</code> khối).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Nhúng Sơn Khối Lập Phương 5×5×5 Đã Đục 3 Đường Hầm Chữ Thập Xuyên Tâm',
        exam: 'AMC 10 & Olympic Toán – Tin',
        twistSummary: 'Đỉnh cao suy luận lõi 3D: Nhúng cả khối 5×5×5 đã đục 3 đường hầm 1×1 xuyên tâm vào thùng sơn để sơn chảy vào cả trong lòng hầm — hỏi còn sót lại mấy khối hoàn toàn KHÔNG dính sơn?!',
        statementHtml: `
          <p>Từ một khối lập phương đặc <code>5 × 5 × 5</code> (gồm <code>125</code> khối đơn vị), người ta đục bỏ <b>3 đường hầm mảnh kích thước <code>1 × 1 × 5</code></b> đi xuyên qua đúng ô tâm chính giữa của 3 cặp mặt đối diện (giao nhau tại ô tâm khối, tổng cộng lấy đi <code>13</code> khối, còn lại <code>112</code> khối đơn vị).</p>
          <p>Sau đó người ta <b>nhúng chìm toàn bộ khối rỗng này vào thùng sơn vàng</b> để sơn phủ kín cả mặt ngoài lẫn mọi vách bên trong 3 đường hầm, rồi tháo rời thành <code>112</code> khối đơn vị.</p>
          <p><b>Câu hỏi:</b> Trong <code>112</code> khối đơn vị đó, còn lại <b>bao nhiêu khối hoàn toàn KHÔNG dính mặt sơn nào</b>?</p>
        `,
        answerPlaceholder: 'Nhập số khối 0 mặt sơn...',
        acceptedAnswers: ['8', '8 khoi', '8 khối'],
        thinkingHtml: `
          <ol>
            <li><b>Bước thu phóng không gian thần tốc (5×5×5 → Lõi 3×3×3):</b> Mọi khối nằm ở lớp vỏ ngoài cùng của khối <code>5 × 5 × 5</code> chắc chắn đã dính sơn ở mặt ngoài! Vì vậy các khối 0 mặt sơn chỉ có thể ẩn náu bên trong <b>khối lõi <code>3 × 3 × 3</code></b> ở giữa!</li>
            <li><b>Xem 3 đường hầm đã làm gì với khối lõi <code>3 × 3 × 3</code>:</b> Ba đường hầm <code>1×1</code> đi qua tâm thực chất chỉ đục bay <b>1 khối tâm + 6 khối tâm mặt</b> của lõi <code>3 × 3 × 3</code>! Bây giờ chỉ cần kiểm tra trong 20 khối còn lại của lõi <code>3 × 3 × 3</code> (12 khối cạnh và 8 khối đỉnh góc), khối nào không chạm mặt với 7 ô hầm vừa đục!</li>
          </ol>
        `,
        hints: [
          'Bóc bỏ ngay toàn bộ lớp vỏ ngoài cùng của khối <code>5 × 5 × 5</code> vì tất cả chúng đều đã dính sơn mặt ngoài! Bạn chỉ cần xét <b>khối lõi <code>3 × 3 × 3</code></b> (27 khối) nằm lọt ở bên trong!',
          'Trong khối lõi <code>3 × 3 × 3</code> này, 3 mũi khoan <code>1 × 1</code> đi qua chính giữa theo 3 trục tọa độ đã khoét mất đúng <b>1 ô tâm chính giữa + 6 ô tâm của 6 mặt</b> (tổng <code>7</code> ô bị biến thành đường hầm chứa đầy sơn!).',
          'Trong <code>27 − 7 = 20</code> khối còn lại của lõi <code>3 × 3 × 3</code> (gồm <code>12</code> khối ở giữa các cạnh và <code>8</code> khối ở 8 đỉnh góc của lõi <code>3 × 3 × 3</code>): các khối giữa cạnh có kề mặt với 6 ô tâm mặt vừa chứa sơn không? Còn <b>8 khối ở 8 đỉnh góc của lõi <code>3 × 3 × 3</code></b> thì sao?!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Mô hình trực quan "Khối Rubik <code>3 × 3 × 3</code>" ẩn trong lòng khối <code>5 × 5 × 5</code>):</b> Bóc bỏ toàn bộ lớp vỏ ngoài cùng của khối <code>5 × 5 × 5</code> (vì mọi khối ở lớp vỏ ngoài đều đã trực tiếp dính sơn mặt ngoài). Phần còn lại ở chính giữa là một <b>khối lõi Rubik <code>3 × 3 × 3</code></b> gồm <code>27</code> khối đơn vị.</p>
          <p><b>Bước 2 (Xem 3 đường hầm khoét mất những viên nào của khối Rubik <code>3 × 3 × 3</code>):</b> Ba mũi khoan chữ thập <code>1 × 1</code> đi xuyên chính giữa 3 cặp mặt đối diện đã rút bỏ đúng <b><code>1</code> viên tâm chính giữa + <code>6</code> viên tâm mặt</b> của khối Rubik <code>3 × 3 × 3</code> (tổng cộng <code>7</code> vị trí trở thành lòng hầm chứa đầy sơn).</p>
          <p><b>Bước 3 (Kiểm tra <code>27 − 7 = 20</code> viên còn lại của khối Rubik <code>3 × 3 × 3</code>):</b></p>
          <ul>
            <li><b>12 viên giữa cạnh của khối Rubik <code>3 × 3 × 3</code>:</b> Mỗi viên cạnh của khối Rubik luôn nằm kẹp giữa và <b>áp mặt trực tiếp vào 2 viên tâm mặt</b>. Vì cả 6 viên tâm mặt đều đã bị đục thành đường hầm chứa sơn, nên cả 12 viên giữa cạnh đều bị thấm <b>2 mặt sơn hầm</b>!</li>
            <li><b>8 viên góc của khối Rubik <code>3 × 3 × 3</code>:</b> Mỗi viên góc chỉ chạm mặt với 3 viên giữa cạnh của khối Rubik (ở 3 phía trong) và 3 viên thuộc lớp vỏ <code>5 × 5 × 5</code> (ở 3 phía ngoài) — cả 6 láng giềng chung mặt này đều là <b>khối gỗ đặc chưa bị đục</b>, che chắn kín mít cả 6 mặt! <i>(Kiểm tra bằng tọa độ <span class="m-inline">(x, y, z) ∈ {−2, −1, 0, 1, 2}³</span>: đó chính là 8 vị trí <span class="m-inline">(±1, ±1, ±1)</span> không có tọa độ nào bằng <code>±2</code> hay kề với trục hầm có hai tọa độ bằng <code>0</code>).</i></li>
          </ul>
          <p>Vậy có chính xác <b>8 khối</b> hoàn toàn không dính mặt sơn nào!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảng phân bố đầy đủ cả 112 khối để kiểm chứng tổng thể):</b> Bằng phân loại số tọa độ thuộc biên <code>{±2}</code>, lớp giữa <code>{±1}</code> và trục <code>{0}</code>, toàn bộ <code>112</code> khối còn lại phân rã tuyệt đẹp thành:<br/>
          • <b>3 mặt sơn:</b> <code>8</code> khối (8 đỉnh ngoài <code>(±2, ±2, ±2)</code>).<br/>
          • <b>2 mặt sơn:</b> <code>72</code> khối (gồm 36 khối cạnh ngoài + 24 khối vành miệng hầm + 12 khối giao cạnh lõi).<br/>
          • <b>1 mặt sơn:</b> <code>24</code> khối (4 khối đường chéo trên mỗi mặt ngoài × 6 mặt).<br/>
          • <b>0 mặt sơn:</b> <b><code>8</code> khối</b> (<code>(±1, ±1, ±1)</code>).<br/>
          Tổng cộng: <code>8 + 72 + 24 + 8 = 112</code> khối (khớp tuyệt đối 100%)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trừ đơn giản <code>27 − 7 = 20</code> khối!</div>Sai lầm phổ biến nhất là lấy <code>27</code> khối lõi không sơn ban đầu trừ đi <code>7</code> khối bị khoan mất trong lõi rồi đáp ngay <code>20</code> — quên mất rằng khi sơn chảy vào lòng đường hầm, 12 khối nằm sát vách hầm bên trong lõi cũng bị sơn thấm ướt!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>8 khối</b> không dính sơn (chính là 8 đỉnh góc <code>(±1, ±1, ±1)</code> của khối lõi <code>3×3×3</code>).`
      }
    },

    // ========================================================================
    // 210: LỚP 7 — DẠNG 10: THIẾT DIỆN, NGHIÊNG BỂ NƯỚC & NHÚNG CỌC (3D -> 2D)
    // ========================================================================
    {
      id: 210,
      code: 'L7 • Dạng 10',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 4,
      isRecent2026: false,
      exam: 'AMC 8 Câu 20–24, MATHCOUNTS & HSG Lớp 7',
      topic: 'Dạng 10: Nghiêng bể & Thiết diện (Thể tích 3D → 2D)',
      shortTitle: 'Nghiêng Bể Nước 3D Về Hình Thang 2D',
      title: 'Lớp 7 – Dạng 10 (Hạ chiều Thể tích 3D → Diện tích 2D): Nghiêng Bể Kính & Bất Biến Đường Trung Bình Hình Thang',
      vizId: 'g7_water3d',
      vizTitle: 'Bể Kính 3D Nghiêng Mực Nước Thời Gian Thực ⇄ Mặt Cắt Hình Thang Vuông 2D Bảo Toàn Diện Tích',
      vizGuideHtml: 'Kéo thanh trượt <b>🌊 Góc nghiêng bể kính</b> từ nằm ngang đến lúc chạm mép nắp phải: quan sát khối nước 3D bên trái và mặt cắt <b>Hình thang vuông 2D</b> bên phải luôn xoay quanh đúng tâm đối xứng <code>M(6, 7)</code> cố định!',
      statementHtml: `
        <p>Một bể kính hình hộp chữ nhật có nắp kín với chiều dài đáy <code>12 dm</code>, chiều rộng <code>5 dm</code> và chiều cao <code>10 dm</code>. Khi đặt bể nằm ngang trên bàn, mực nước trong bể cao đều <b><code>7 dm</code></b>.</p>
        <p>Người ta từ từ nâng nghiêng cạnh đáy bên trái lên (xoay bể quanh cạnh đáy <code>5 dm</code> bên phải) cho đến khi mặt nước ở vách bên phải <b>vừa chạm đúng mép nắp trên (<code>10 dm</code>)</b>.</p>
        <p><b>Câu hỏi:</b> Ngay tại thời điểm đó, mực nước còn bám dọc theo vách bên trái có độ cao là <b>bao nhiêu <code>dm</code></b>?</p>
      `,
      answerPlaceholder: 'Nhập độ cao mực nước ở vách trái (dm)...',
      acceptedAnswers: ['4', '4 dm', '4dm'],
      hints: [
        'Suốt quá trình xoay bể quanh cạnh đáy rộng <code>5 dm</code>, chiều rộng <code>5 dm</code> vuông góc với mặt trước là hằng số không đổi ở mọi lát cắt! Vì vậy hãy bỏ ngay số <code>5 dm</code> đi và chiếu toàn bộ bể 3D thành <b>một hình chữ nhật mặt bên 2D kích thước <code>12 dm × 10 dm</code></b>!',
        'Trên hình chữ nhật mặt bên 2D <code>12 × 10</code>: ban đầu nước là hình chữ nhật dài <code>12</code>, cao <code>7</code> nên diện tích mặt cắt nước là <code>12 × 7 = 84 dm²</code>. Khi nghiêng chạm đỉnh vách phải (<code>10 dm</code>), khối nước biến thành một <b>hình thang vuông</b> có hai đáy song song là <code>x</code> (vách trái) và <code>10</code> (vách phải), chiều cao hình thang là đáy bể <code>12 dm</code>!',
        'Cho diện tích hình thang vuông <span class="m-inline">½ × (x + 10) × 12 = 84</span> (hoặc nhận xét ngay: đường trung bình của hình thang <span class="m-inline">(x + 10)/2</span> luôn bằng đúng mực nước gốc <code>7 dm</code>!) để tìm <code>x</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Hạ chiều bể 3D về mặt bên phẳng 2D (<code>12 × 10</code>): diện tích hình chữ nhật nước ban đầu <code>12 × 7</code> bằng đúng diện tích hình thang vuông hai đáy <code>x</code> và <code>10</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Nguyên lý Hạ chiều Lăng trụ (3D Volume → 2D Cross-Section Area):</b> Bất kỳ khối nước hay vật thể nào có thiết diện không đổi dọc theo chiều rộng <code>W</code> đều có thể tích <span class="m-inline">V = W × S<sub>mặt bên</sub></span>. Khi <code>V</code> và <code>W</code> không đổi thì <b>Diện tích mặt bên 2D <span class="m-inline">S<sub>mặt bên</sub></span> BẤT BIẾN TUYỆT ĐỐI</b>!</li>
          <li><b>Hai trạng thái hình học 2D cần kiểm tra khi nghiêng bể:</b><br/>
            • Nếu lượng nước đủ nhiều (nghiệm <span class="m-inline">x ≥ 0</span>): mặt cắt nước là <b>Hình thang vuông</b> có trung bình cộng hai cột nước bằng mực nước gốc <span class="m-inline">(h<sub>trái</sub> + h<sub>phải</sub>)/2 = h₀</span>.<br/>
            • Nếu lượng nước ít (giải ra <span class="m-inline">x &lt; 0</span>): nước đã rút khỏi vách trái, lộ một phần đáy bể và mặt cắt chuyển thành <b>Tam giác vuông</b> (sẽ gặp ngay ở <b>Đề 2</b>)!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên kiểm tra điều kiện Hình thang vs Tam giác (<code>x ≥ 0</code>)</div>Công thức trung bình cộng <span class="m-inline">(x + h<sub>phải</sub>)/2 = h₀</span> chỉ đúng khi nước còn chạm vách trái (<span class="m-inline">x ≥ 0</span>, tức <span class="m-inline">h₀ ≥ ½ h<sub>phải</sub></span>). Ở bài này <code>7 ≥ 5</code> nên <code>x = 4 ≥ 0</code> hoàn toàn hợp lệ!`,
      finalAnswerHtml: `Đáp số: <b>4 dm</b> (Trung bình cộng hai vách <code>(4 + 10) / 2 = 7 dm</code> không đổi!).`,
      mindsetHtml: `
        <p><b>Liên hệ Vật lý &amp; Mô phỏng Thủy lực (Fluid Simulation):</b> Điểm chính giữa của mặt nước trên mặt cắt 2D <code>M(6, 7)</code> được gọi là <i>Tâm nổi / Điểm chốt Euler</i> khi nghiêng bình trụ thẳng đứng — mọi mặt nước nghiêng không chạm đáy hay nắp đều quay quanh đúng điểm cố định này!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Hình thang vuông 2D ★',
          title: 'Bảo toàn diện tích mặt bên 2D (Triệt tiêu hoàn toàn chiều rộng 5 dm)',
          bodyHtml: `
            <p>Chiếu vuông góc bể kính 3D lên mặt phẳng trước <code>12 dm × 10 dm</code> (vì chiều rộng <code>5 dm</code> không đổi nên diện tích nước trên mặt bên được bảo toàn):</p>
            <ul>
              <li>Khi đặt nằm ngang: diện tích mặt bên của nước là hình chữ nhật <span class="m-inline">S = 12 × 7 = 84 dm²</span>.</li>
              <li>Khi nghiêng chạm đỉnh phải (<code>10 dm</code>): gọi độ cao nước còn lại trên vách trái là <code>x (dm)</code>. Mặt bên của nước là <b>hình thang vuông</b> có hai đáy song song <code>x</code> và <code>10</code>, chiều cao (cạnh đáy bể) là <code>12 dm</code>:</li>
            </ul>
            <div class="math-block">${frac('x + 10', '2')} × 12 = 84 &nbsp;⇔&nbsp; x + 10 = 14 &nbsp;⇔&nbsp; <b>x = 4 dm</b></div>
            <p>(Vì <code>x = 4 &gt; 0</code> nên nước thực sự vẫn phủ kín đáy bể và bám trên vách trái <code>4 dm</code>).</p>
          `
        },
        {
          tab: 'Cách 2: Bất biến Tâm xoay mặt nước',
          title: 'Chứng minh bằng hai tam giác vuông bằng nhau (g.c.g) qua trung điểm M!',
          bodyHtml: `
            <p>Gọi <code>M</code> là trung điểm của đoạn mặt nước nằm ngang ban đầu (cách đều hai vách trái, phải mỗi bên <code>6 dm</code> và ở độ cao <code>7 dm</code>). Kẻ đường thẳng qua <code>M</code> chạm đỉnh vách phải tại độ cao <code>10 dm</code> (dâng lên <code>+3 dm</code>) và cắt vách trái tại độ cao <code>7 − 3 = 4 dm</code> (hạ xuống <code>−3 dm</code>):</p>
            <p>Khi đó tam giác vuông "nước dâng thêm" ở nửa phải và tam giác vuông "nước hụt đi" ở nửa trái có chung cạnh góc vuông ngang <code>6 dm</code> và cặp góc nhọn đối đỉnh tại <code>M</code> bằng nhau ⇒ <b>Hai tam giác vuông bằng nhau (cạnh góc vuông – góc nhọn kề)</b>, nên tổng diện tích nước bên dưới đường thẳng đó bằng đúng diện tích chữ nhật gốc <code>84 dm²</code>! Suy ra đây chính là mặt nước thật và mực nước vách trái bằng <span class="m-inline">7 − 3 = <b>4 dm</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Xét Tam giác Không khí',
          title: 'Đổi vai trò: Tính qua tam giác vuông chứa KHÔNG KHÍ ở góc trên!',
          bodyHtml: `
            <p>Phần <b>không khí</b> bên trên mặt nước ban đầu có diện tích mặt bên là <span class="m-inline">S<sub>khí</sub> = 12 × (10 − 7) = 36 dm²</span>.</p>
            <p>Khi mực nước chạm đúng đỉnh trên-phải, toàn bộ lượng không khí dồn vào một <b>tam giác vuông</b> ở góc trên-trái có một cạnh góc vuông là nắp trên <code>12 dm</code> và cạnh góc vuông kia dọc theo vách trái là <code>(10 − x)</code>:</p>
            <div class="math-block">${frac('1', '2')} × 12 × (10 − x) = 36 &nbsp;⇔&nbsp; 6(10 − x) = 36 &nbsp;⇔&nbsp; 10 − x = 6 &nbsp;⇔&nbsp; <b>x = 4 dm</b></div>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (MATHCOUNTS Target & AMC 8): Nghiêng Bể Khi Ít Nước — Chuyển Pha Từ Hình Thang Sang Tam Giác Vuông 2D!',
        exam: 'MATHCOUNTS Target & AMC 8',
        twistSummary: 'Khi mực nước ban đầu thấp (2.5 dm < ½ × 10 dm), nghiêng chạm mép trên 10 dm sẽ làm lộ một phần đáy bể — thiết diện 2D chuyển pha từ Hình thang sang Tam giác vuông!',
        statementHtml: `
          <p>Vẫn chiếc bể kính hình hộp chữ nhật có đáy dài <code>12 dm</code>, rộng <code>5 dm</code> và cao <code>10 dm</code>, nhưng lần này khi đặt nằm ngang mực nước chỉ cao <b><code>2.5 dm</code></b>.</p>
          <p>Người ta nghiêng bể quanh cạnh đáy <code>5 dm</code> bên phải cho đến khi mực nước dọc theo vách đứng bên phải <b>vừa chạm đúng mép trên (<code>10 dm</code>)</b> (lúc này nước đã rút hết khỏi vách trái và chỉ còn phủ một phần mặt đáy bể).</p>
          <p><b>Câu hỏi:</b> Khi đó, phần mặt đáy bể (dọc theo chiều dài <code>12 dm</code>) còn được nước che phủ dài <b>bao nhiêu <code>dm</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập độ dài đáy bể có nước phủ (dm)...',
        acceptedAnswers: ['6', '6 dm', '6dm'],
        thinkingHtml: `
          <ol>
            <li><b>Dấu hiệu phát hiện "Chuyển pha hình học" (Hình thang → Tam giác):</b> Nếu thử dùng công thức đường trung bình hình thang <span class="m-inline">(x + 10)/2 = 2.5</span>, ta ra <span class="m-inline">x = −5 &lt; 0</span> (âm!) — đó chính là tín hiệu toán học báo rằng mặt nước đã cắt qua mặt đáy trước khi vươn tới vách trái!</li>
            <li><b>Vẽ lại hình cơ bản 2D mới:</b> Khi nước tụ về góc vuông dưới-phải của mặt bên, thiết diện nước 2D là một <b>tam giác vuông</b> có hai cạnh góc vuông là <code>10 dm</code> (vách phải) và <code>b</code> (đoạn đáy bị nước phủ)!</li>
          </ol>
        `,
        hints: [
          'Hạ chiều khối nước 3D về mặt bên phẳng 2D (<code>12 dm × 10 dm</code>): khi đặt nằm ngang, diện tích mặt cắt nước 2D là hình chữ nhật <code>12 × 2.5 = 30 dm²</code>.',
          'Khi nghiêng bể sao cho nước rút khỏi vách trái và dồn về góc vuông dưới-phải (chạm độ cao <code>10 dm</code> ở vách phải và phủ đoạn dài <code>b</code> trên đáy bể), miền nước trên mặt bên 2D là hình cơ bản gì?',
          'Đó là một <b>tam giác vuông</b> có hai cạnh góc vuông là <code>10 dm</code> và <code>b dm</code>! Hãy giải phương trình diện tích tam giác vuông <span class="m-inline">½ × 10 × b = 30</span> để tìm <code>b</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính diện tích mặt cắt nước 2D bất biến &amp; Chứng minh thiết diện là tam giác):</b> Vì chiều rộng bể <code>5 dm</code> không đổi theo phương trục xoay, diện tích miền nước trên mặt phẳng bên <code>12 × 10</code> luôn không đổi và bằng:</p>
          <div class="math-block">S<sub>nước 2D</sub> = 12 × 2.5 = 30 dm²</div>
          <p><i>(Chứng minh chặt chẽ vì sao nước đã rút khỏi vách trái: nếu nước vẫn phủ kín toàn bộ đáy <code>12 dm</code> khi chạm đỉnh vách phải <code>10 dm</code>, thì diện tích mặt cắt nước tối thiểu phải bằng tam giác nối góc đáy trái lên đỉnh phải là <span class="m-inline">½ × 12 × 10 = 60 dm² &gt; 30 dm²</span> — vô lý! Do đó nước chắc chắn đã rút khỏi vách trái và tụ về góc vuông dưới-phải).</i></p>
          <p><b>Bước 2 (Thiết lập tam giác vuông tại góc dưới-phải):</b> Gọi <code>b (dm)</code> là độ dài đoạn đáy bể được nước phủ. Thiết diện nước là một <b>tam giác vuông</b> có hai cạnh góc vuông là <code>10</code> và <code>b</code>:</p>
          <div class="math-block">${frac('1', '2')} × 10 × b = 30 &nbsp;⇔&nbsp; 5b = 30 &nbsp;⇔&nbsp; <b>b = 6 dm</b></div>
          <p>(Kiểm tra thấy <code>0 &lt; b = 6 ≤ 12</code> hoàn toàn nằm gọn trên đáy bể, tức đúng một nửa mặt đáy được phủ nước!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính nguyên vẹn bằng Thể tích 3D Lăng trụ đứng đáy tam giác):</b> Thể tích nước trong bể là <span class="m-inline">V = 12 × 5 × 2.5 = 150 dm³</span>. Khi nghiêng, khối nước tạo thành một <b>hình lăng trụ đứng có đáy là tam giác vuông</b> (hai cạnh góc vuông <code>10 dm</code>, <code>b dm</code>) và chiều cao lăng trụ là chiều rộng bể <code>5 dm</code>: <span class="m-inline">V = (½ · 10 · b) × 5 = 25b = 150 ⇒ <b>b = 6 dm</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Quy tắc phân nhánh tốc độ cao trong phòng thi AMC / MATHCOUNTS</div>Với bể chữ nhật <code>L × H</code> chứa mực nước <code>h₀</code> nghiêng chạm đỉnh <code>H</code>:<br/>• Nếu <span class="m-inline">h₀ ≥ ½ H</span>: Thiết diện là <b>Hình thang vuông</b> (<span class="m-inline">h<sub>trái</sub> = 2h₀ − H</span>).<br/>• Nếu <span class="m-inline">h₀ &lt; ½ H</span>: Thiết diện là <b>Tam giác vuông</b> (<span class="m-inline">b<sub>đáy</sub> = 2L · h₀ / H</span>).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>6 dm</b> (Nước phủ đúng một nửa chiều dài đáy bể).`
      },
      exam3: {
        title: 'Đề 3 (AMC 8 & Tuyển Sinh Chuyên 6–7): Đặt Cọc Sắt Thẳng Đứng Chạm Đáy Bể — Quy Về Thu Hẹp Đáy Phẳng 2D!',
        exam: 'AMC 8 & Tuyển Sinh Chuyên 6–7',
        isRecent2026: true,
        contestRegion: 'vn',
        contestYear: 2025,
        twistSummary: 'Tuyệt chiêu giải bài toán nhúng cọc không cần giải phương trình ẩn phụ: Khi cọc đặc chạm đáy và cao vượt mặt nước mới, nó đơn giản chỉ "ăn bớt" diện tích mặt đáy 2D dành cho nước!',
        statementHtml: `
          <p>Một bể kính hình hộp chữ nhật có diện tích đáy là <b><code>60 cm²</code></b> và thành bể cao <code>15 cm</code>, ban đầu đang chứa nước sâu <b><code>6 cm</code></b>.</p>
          <p>Người ta thả thẳng đứng một thanh kim loại đặc hình lăng trụ đứng có diện tích đáy <b><code>20 cm²</code></b> và chiều cao <code>15 cm</code> sao cho đáy thanh kim loại đặt khít lên đáy bể.</p>
          <p><b>Câu hỏi:</b> Mực nước mới trong bể sẽ dâng lên tới độ cao <b>bao nhiêu <code>cm</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập độ cao mực nước mới (cm)...',
        acceptedAnswers: ['9', '9 cm', '9cm'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao nhiều bạn làm bài này bị mắc vào vòng lặp vô hạn?</b> Nếu bạn tính <i>"cọc nhúng sâu 6 cm đẩy đi 20×6 = 120 cm³ nước làm nước dâng thêm 120/60 = 2 cm lên 8 cm; nhưng lên 8 cm thì cọc lại ngập thêm 2 cm nữa..."</i> bạn sẽ rơi vào cấp số nhân vô hạn giống bài con ruồi bay zíc-zắc!</li>
            <li><b>Cú chuyển góc nhìn Hạ chiều Mặt Bằng 2D:</b> Khi thanh sắt đứng chạm đáy và nhô cao hơn mặt nước, toàn bộ lượng nước <code>360 cm³</code> chỉ còn được phép nằm trong <b>phần diện tích đáy rỗng hình vành chữ nhật 2D</b> rộng <span class="m-inline">60 − 20 = 40 cm²</span>!</li>
          </ol>
        `,
        hints: [
          'Trước hết hãy tính tổng thể tích nước có trong bể (lượng nước này không đổi nếu chưa tràn bể): <span class="m-inline">V<sub>nước</sub> = 60 × 6 = 360 cm³</span>.',
          'Đừng cộng thể tích cả thanh sắt <code>20 × 15</code> vào nước (vì phần thanh sắt nhô trên không khí không hề đẩy nước)! Thay vào đó hãy nhìn từ <b>trên xuống Mặt Đáy phẳng 2D</b>: thanh sắt chiếm mất <code>20 cm²</code> ở mọi độ cao từ <code>0</code> đến <code>15 cm</code>!',
          'Vậy vùng không gian còn trống dành cho nước bây giờ chỉ là một cột lăng trụ có <b>diện tích đáy hiệu dụng 2D</b> bằng <span class="m-inline">S<sub>trống</sub> = 60 − 20 = 40 cm²</span>. Lấy <span class="m-inline">V<sub>nước</sub> ÷ S<sub>trống</sub></span> và kiểm tra xem kết quả có nhỏ hơn chiều cao <code>15 cm</code> của cọc không!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thể tích nước không đổi):</b> Lượng nước có sẵn trong bể là <span class="m-inline">V<sub>nước</sub> = 60 × 6 = 360 cm³</span>.</p>
          <p><b>Bước 2 (Hạ chiều xuống diện tích đáy tự do 2D):</b> Giả sử mực nước mới <span class="m-inline">h' ≤ 15 cm</span> (chưa ngập đỉnh thanh kim loại và chưa tràn thành bể). Khi đó từ đáy bể lên tới độ cao <span class="m-inline">h'</span>, thanh kim loại luôn chiếm diện tích ngang <code>20 cm²</code>, nên diện tích mặt cắt ngang 2D còn lại dành cho nước là:</p>
          <div class="math-block">S<sub>tự do</sub> = 60 − 20 = 40 cm²</div>
          <p><b>Bước 3 (Tính độ cao mực nước mới):</b></p>
          <div class="math-block">h' = ${frac('V<sub>nước</sub>', 'S<sub>tự do</sub>')} = ${frac('360', '40')} = <b>9 cm</b></div>
          <p>(Đối chiếu: <code>9 cm &lt; 15 cm</code> nên thanh kim loại đúng là vẫn nhô cao hơn mặt nước <code>6 cm</code> và nước không tràn bể — hoàn toàn hợp lệ!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Lập phương trình tổng Thể tích Nước + Phần cọc ngập dưới nước):</b> Gọi <code>h'</code> là độ cao mực nước mới. Với điều kiện <span class="m-inline">h' ≤ 15 cm</span> (chưa ngập đỉnh thanh kim loại), phần thanh kim loại thực sự nằm chìm dưới mặt nước chỉ có chiều cao <code>h'</code> (thể tích <span class="m-inline">20 · h'</span>). Tổng thể tích của nước và phần cọc chìm lấp đầy hình hộp đáy <code>60 cm²</code> cao <code>h'</code>:<br/>
          <span class="m-inline">360 + 20 · h' = 60 · h' ⇔ 40 · h' = 360 ⇔ <b>h' = 9 cm</b></span> (thỏa mãn <span class="m-inline">9 ≤ 15</span>)! <i>(Và nếu cộng chuỗi vô hạn <code>6 + 2 + 2/3 + 2/9 + ...</code> bằng phép nhân lùi lớp 7 cũng hội tụ về đúng 9 cm!)</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy sai kinh điển trong đề Tuyển sinh Lớp 6–7 Chuyên</div><b>Bẫy 1 (Đáp số 8 cm):</b> Lấy phần cọc ngập ban đầu <code>20 × 6 = 120 cm³</code> chia cho <code>60 cm²</code> ra <code>+2 cm → 8 cm</code> (quên rằng ở phần dâng thêm cũng có mặt cọc chiếm chỗ!).<br/><b>Bẫy 2 (Đáp số 11 cm):</b> Cộng cả thể tích phần cọc khô ráo trên không khí <code>(360 + 20×15) / 60 = 11 cm</code>! <i>(Chỉ cộng toàn bộ thể tích vật khi vật đó thấp hơn mực nước mới và bị <b>nhấn chìm hoàn toàn</b>!)</i>`,
        finalAnswerHtml: `Đáp số Đề 3: <b>9 cm</b> (Diện tích đáy tự do giảm còn <code>2/3</code> nên mực nước tăng gấp <code>3/2</code> lần: <code>6 × 3/2 = 9 cm</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Nghiêng Hộp Kính Lập Phương Kín Qua Đỉnh Cao B\' — Thiết Diện Tam Giác Đều & Chóp Không Khí 1/6',
        exam: 'AMC 10 & MATHCOUNTS National',
        twistSummary: 'Nâng cấp từ nghiêng quanh CẠNH (lăng trụ 2D) lên nghiêng chéo quanh ĐỈNH 3D trong hộp kính kín: Không khí nổi lên góc cao nhất B\' tạo thành Khối chóp tam giác vuông V = ⅙ abc!',
        statementHtml: `
          <p>Một chiếc <b>hộp kính hình lập phương kín</b> trong suốt <code>ABCD.A'B'C'D'</code> cạnh <b><code>6 cm</code></b> (đáy là <code>ABCD</code>, mặt đối diện là <code>A'B'C'D'</code>, các cạnh bên <code>AA', BB', CC', DD'</code>) chứa một lượng nước bên trong.</p>
          <p>Người ta giữ nghiêng chiếc hộp kính trong không gian sao cho <b>đỉnh <code>B'</code> hướng lên vị trí cao nhất</b>, và khi nước đứng yên thì mặt phẳng thoáng nằm ngang của nước đi qua đúng <b>3 đỉnh kề với <code>B'</code> là <code>A', C'</code> và <code>B</code></b>.</p>
          <p><b>Câu hỏi:</b> Thể tích lượng nước chứa bên trong chiếc hộp kính lập phương đó là bao nhiêu <code>cm³</code>?</p>
        `,
        answerPlaceholder: 'Nhập thể tích nước trong hộp (cm³)...',
        acceptedAnswers: ['180', '180 cm3', '180cm3', '180 cm³'],
        thinkingHtml: `
          <ol>
            <li><b>Nhận diện hình học 2D của mặt thoáng nước &amp; vị trí không khí theo trọng lực:</b> Vì đỉnh <code>B'</code> ở vị trí cao nhất còn mặt thoáng nằm ngang đi qua <code>A', C', B</code>, nên toàn bộ phần <b>không khí</b> trong hộp kín nổi dồn lên phía trên mặt phẳng <code>(A'BC')</code> bao quanh đỉnh <code>B'</code>, còn toàn bộ <b>nước</b> nằm ở phần dưới! Hơn nữa, 3 đoạn biên của mặt nước (<code>A'C', A'B, BC'</code>) đều là đường chéo của hình vuông cạnh <code>6 cm</code> nên mặt thoáng là một <b>tam giác đều phẳng 2D</b> cạnh <span class="m-inline">6√2 cm</span>!</li>
            <li><b>Đếm phần bù (Tính chóp KHÔNG KHÍ ở đỉnh cao <code>B'</code> thay vì tính khối nước 7 mặt bên dưới!):</b> Phần không khí ở góc cao <code>B'</code> chính là <b>khối chóp góc vuông <code>B'.A'BC'</code></b> có 3 cạnh <code>B'A', B'C', B'B</code> đôi một vuông góc tại <code>B'</code> và đều bằng <code>6 cm</code>!</li>
          </ol>
        `,
        hints: [
          `Khối nước nằm phía dưới mặt thoáng có hình đa diện 7 mặt rất khó tính trực tiếp! Hãy dùng tư duy <b>Phần bù</b>: lấy thể tích cả hộp lập phương (<span class="m-inline">6³ = 216 cm³</span>) trừ đi thể tích <b>phần không khí nổi lên ở góc cao nhất <code>B'</code></b>!`,
          `Phần không khí nằm phía trên mặt thoáng <code>(A'BC')</code> quanh đỉnh cao nhất <code>B'</code> là hình chóp tam giác <b><code>B'.A'BC'</code></b> (hay viết lại theo đỉnh <code>B</code> là <code>B.A'B'C'</code>). Nếu chọn tam giác vuông phẳng 2D <code>△A'B'C'</code> làm đáy chóp thì đường cao hạ từ <code>B</code> vuông góc với mặt <code>(A'B'C')</code> chính là cạnh nào?`,
          `Vì cạnh <code>BB' = 6 cm</code> vuông góc với mặt <code>(A'B'C')</code> và diện tích tam giác vuông <code>△A'B'C'</code> là <span class="m-inline">½ × 6 × 6 = 18 cm²</span>, hãy tính <span class="m-inline">V<sub>không khí</sub> = ⅓ × S<sub>đáy</sub> × BB'</span> rồi lấy <code>216</code> trừ đi!`
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thể tích toàn hộp &amp; phân tách Nước – Không khí theo trọng lực):</b> Hộp kính lập phương cạnh <code>6 cm</code> có tổng dung tích <span class="m-inline">V<sub>hộp</sub> = 6³ = 216 cm³</span>. Khi giữ nghiêng để đỉnh <code>B'</code> ở cao nhất và mặt thoáng nằm ngang đi qua <code>A', B, C'</code>, mặt thoáng cắt hộp theo thiết diện tam giác đều <code>△A'BC'</code> (3 cạnh đều là đường chéo mặt vuông dài <span class="m-inline">6√2 cm</span>), chia hộp thành <b>phần không khí nổi ở góc cao nhất <code>B'</code></b> và <b>phần nước ở bên dưới</b>.</p>
          <p><b>Bước 2 (Tính thể tích chóp không khí ở góc cao <code>B'</code>):</b> Phần không khí là khối chóp tứ diện vuông <code>B'.A'BC'</code>. Đổi đỉnh nhìn theo hình chóp <code>B.A'B'C'</code>:</p>
          <ul>
            <li>Đáy chóp là <b>tam giác vuông phẳng 2D</b> <code>△A'B'C'</code> (vuông tại <code>B'</code>, nửa mặt vuông <code>A'B'C'D'</code>) có diện tích <span class="m-inline">S<sub>đáy</sub> = ½ × 6 × 6 = 18 cm²</span>.</li>
            <li>Đường cao chóp hạ từ <code>B</code> xuống mặt phẳng <code>(A'B'C')</code> chính là cạnh <span class="m-inline">BB' = 6 cm</span> (vì <code>BB' ⊥ (A'B'C'D')</code>).</li>
          </ul>
          <div class="math-block">V<sub>không khí</sub> = ${frac('1', '3')} × S<sub>đáy</sub> × BB' = ${frac('1', '3')} × 18 × 6 = 36 cm³</div>
          <p><b>Bước 3 (Thể tích nước trong hộp):</b> <span class="m-inline">V<sub>nước</sub> = 216 − 36 = <b>180 cm³</b></span> (chiếm đúng <code>5/6</code> dung tích hộp!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phân rã Hình học Khối lập phương thành 6 hình chóp để chứng minh tỉ lệ 1/6 không cần nhớ công thức!):</b> Chọn một đỉnh của hình lập phương cạnh <code>a</code> (ví dụ đỉnh <code>D</code>) rồi nối với tất cả các đỉnh của 3 mặt vuông không chứa <code>D</code>: khối lập phương được chia khít thành <b>3 hình chóp tứ giác đáy vuông bằng hệt nhau</b> (do đối xứng hoán vị 3 trục), suy ra mỗi chóp đáy vuông có thể tích đúng bằng <span class="m-inline">⅓ a³</span>! Tiếp tục kẻ đường chéo chia đôi mặt đáy vuông thành 2 tam giác vuông bằng nhau ⇒ Mỗi khối chóp góc vuông cắt bởi 3 đỉnh kề một góc (như <code>B'.A'BC'</code>) <b>luôn chiếm chính xác <span class="m-inline">½ × ⅓ = ⅙</span> thể tích khối lập phương</b>! Vậy phần không khí chiếm <code>1/6</code> hộp (<code>36 cm³</code>), suy ra lượng nước chiếm <span class="m-inline">⅚ × 216 = <b>180 cm³</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm hệ số 1/2 (Lăng trụ) với 1/6 (Hình chóp góc vuông) &amp; Bản chất hộp kín!</div>• <b>Về tỉ lệ thể tích:</b> Khi nghiêng hộp quanh <b>một cạnh</b> cho mặt nước đi qua mặt chéo thì phần không khí chiếm <code>1/2</code> hộp (lăng trụ tam giác); còn khi nghiêng chéo quanh <b>một đỉnh</b> cho mặt nước đi qua 3 đỉnh <code>A', B, C'</code> thì chóp không khí thu nhọn về đỉnh <code>B'</code> nên chỉ chiếm đúng <code>1/3 × 1/2 = 1/6</code> hộp!<br/>• <b>Lưu ý vật lý:</b> Đề chuẩn phải là <b>hộp kính kín</b> (vì nếu mở nắp trên hoàn toàn, khi nâng góc <code>B'</code> cao hơn mặt phẳng ngang <code>(A'C')</code> thì góc đối diện <code>D'</code> sẽ chúc thấp hơn <code>(A'C')</code> làm nước tràn ra qua <code>D'</code>!).`,
        finalAnswerHtml: `Đáp số Đề 4: <b>180 cm³</b> (Chóp không khí ở đỉnh cao <code>B'</code> chiếm đúng <code>1/6</code> hộp = <code>36 cm³</code>, nên thể tích nước là <code>5/6</code> hộp = <code>180 cm³</code>).`
      }
    }
  ];

  window.DATA_GRADE_6 = (window.DATA_GRADE_6 || []).concat(SPATIAL_G6);
  window.DATA_GRADE_7 = (window.DATA_GRADE_7 || []).concat(SPATIAL_G7);

  // Đồng bộ cả 16 đề mới (48 gợi ý Socratic 3 tầng) vào PEDAGOGY_UPGRADE_128
  const pedMap = window.PEDAGOGY_UPGRADE_128 || (window.PEDAGOGY_UPGRADE_128 = {});
  SPATIAL_G6.concat(SPATIAL_G7).forEach(item => {
    pedMap[`${item.id}-1`] = { hints: item.hints };
    [2, 3, 4].forEach(k => {
      const sub = item[`exam${k}`];
      if (sub) {
        pedMap[`${item.id}-${k}`] = {
          hints: sub.hints,
          thinkingHtml: sub.thinkingHtml,
          secondWayHtml: sub.secondWayHtml,
          altMethodAndTrapHtml: sub.altMethodAndTrapHtml,
          acceptedAnswers: sub.acceptedAnswers
        };
      }
    });
  });
})();
