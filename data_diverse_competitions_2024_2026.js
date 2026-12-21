/* ==========================================================================
   TUYỂN TẬP MỞ RỘNG ĐA NGUỒN KỲ THI QUỐC TẾ & CHUYÊN TOÁN – TIN (V12)
   8 Chuyên đề mới × 4 Mức đề = 32 Bài toán & 96 Gợi ý Socratic 3 tầng
   Nguồn kỳ thi bổ sung: UKMT (JMC/IMC Anh), CEMC Waterloo (Gauss/Pascal/Beaver Canada),
   APMOPS (Hwa Chong Singapore), Australian AMC (Úc), IMSO/BIMC, BmMT (UC Berkeley),
   Purple Comet!, Bebras / USACO & Chuyên Sư Phạm / KHTN / PTNK ĐHQG TP.HCM 2024–2025.
   Cân bằng hoàn hảo cả 4 khối lớp: Lớp 6 (11 dạng) • Lớp 7 (11 dạng) • Lớp 8 (11 dạng) • Lớp 9 (11 dạng) = 44 Dạng • 176 Đề!
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  const NEW_G6 = [
    // ========================================================================
    // 111: LỚP 6 — DẠNG 11: THUẬT TOÁN CÂN ĐĨA & LÝ THUYẾT THÔNG TIN TAM PHÂN
    // ========================================================================
    {
      id: 111,
      code: 'L6 • Dạng 11',
      grade: 6,
      gradeLabel: 'Lớp 6',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'intl',
      contestYear: 2025,
      exam: 'APMOPS Singapore, Bebras & Australian AMC',
      topic: 'Dạng 11: Thuật toán Cân đĩa & Cây tam phân (log₃)',
      shortTitle: 'Cân 27 Đồng Xu Trong 3 Lần Cân',
      title: 'Lớp 6 – Dạng 11 (Toán – Tin Thuật Toán): Chia Ba Nhóm Trên Cân Hai Đĩa & Cây Quyết Định Tam Phân',
      vizId: 'g6_ternarycoin',
      vizTitle: 'Cân Đĩa Hai Bên & Cây Quyết Định Tam Phân 3 Nhánh (27 → 9 → 3 → 1)',
      vizGuideHtml: 'Nhấp chọn kịch bản đồng xu giả nằm ở <b>Nhóm Trái, Nhóm Phải hay Nhóm Ngoài bàn cân</b> để xem chiếc cân nghiêng thực tế và thu hẹp từ <code>27 → 9 → 3 → 1</code> chỉ sau đúng 3 lần cân!',
      statementHtml: `
        <p>Kho báu có <b><code>27</code> đồng xu vàng</b> nhìn bề ngoài giống hệt nhau, nhưng bên trong có trà trộn đúng <b><code>1</code> đồng xu giả nhẹ hơn</b> các đồng xu thật (26 đồng xu thật có khối lượng bằng nhau).</p>
        <p>Sử dụng một chiếc <b>cân đĩa hai bên không có quả cân</b>, cần thực hiện <b>ít nhất bao nhiêu lần cân</b> để <i>chắc chắn</i> tìm ra đồng xu giả trong mọi trường hợp xấu nhất?</p>
      `,
      answerPlaceholder: 'Nhập số lần cân ít nhất...',
      acceptedAnswers: ['3', '3 lan', '3 lần'],
      hints: [
        'Bẫy lớn nhất là chia đôi đống xu (<code>13 vs 13, dư 1</code>)! Hãy nghĩ xem: một chiếc cân hai đĩa không chỉ cho 2 kết quả mà cho tới <b>3 kết quả có thể xảy ra</b> (Đĩa trái nhẹ hơn, Đĩa phải nhẹ hơn, hoặc Hai đĩa THĂNG BẰNG)!',
        'Vì có <b>3 kết quả</b>, thông tin thu được là tối ưu nhất khi bạn chia <code>27</code> đồng xu thành <b>3 nhóm bằng nhau: <code>9 — 9 — 9</code></b>! Đặt 9 xu lên đĩa trái, 9 xu lên đĩa phải và để 9 xu ở ngoài bàn cân — dù cân nghiêng bên nào hay thăng bằng, bạn đều khoanh vùng được xu giả nằm gọn trong <b>đúng 1 nhóm 9 xu</b>!',
        'Sau lần cân 1 chỉ còn <code>9</code> xu nghi vấn; làm y hệt chia thành <code>3 — 3 — 3</code> ở lần cân 2 thì còn mấy xu? Và cần tổng cộng mấy lần cân để thu hẹp về đúng <code>1</code> đồng xu giả?'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Cân hai đĩa có 3 kết quả (Trái nhẹ / Phải nhẹ / Cân bằng) — hãy chia 27 đồng xu thành 3 phần bằng nhau <code>9 – 9 – 9</code> thay vì chia đôi!',
      thinkingHtml: `
        <ol>
          <li><b>Tại sao trực giác "chia đôi" thất bại?</b> Nếu chia <code>13 vs 13</code> (để ngoài 1): trường hợp xấu nhất cân nghiêng, bạn vẫn còn tới <code>13</code> xu (mất 4–5 lần cân!). Chia không đều làm lãng phí nhánh "Hai đĩa thăng bằng".</li>
          <li><b>Nguyên lý Cây Quyết Định Tam Phân (Information Theory Bound):</b> Mỗi lần cân trên cân hai đĩa phân nhánh thành tối đa <code>3</code> kết quả, nên sau <code>k</code> lần cân chỉ phân biệt được tối đa <span class="m-inline">3<sup>k</sup></span> khả năng. Với <span class="m-inline">N = 27 = 3³</span>, cận dưới lý thuyết là <code>k = 3</code> lần cân!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy chia đôi nhị phân (Ra 4 hoặc 5 lần cân) &amp; Quên "Đĩa cân ảo thứ 3"</div>Bàn mặt đất bên ngoài chiếc cân chính là <b>"đĩa cân thứ 3"</b>! Khi hai đĩa trên cân bằng nhau, cả hai đĩa đó đều là xu thật nên đồng xu giả chắc chắn nằm ở nhóm để trên mặt bàn!`,
      finalAnswerHtml: `Đáp số: <b>3 lần cân</b> (Thu hẹp theo lũy thừa cơ số 3: <code>27 → 9 → 3 → 1</code>).`,
      mindsetHtml: `
        <p><b>Liên hệ Khoa học Máy tính (Lower Bounds trong Thuật toán):</b> Lý luận đếm số lá của cây quyết định (<span class="m-inline">3<sup>k</sup> ≥ N</span>) chính là cách chứng minh định lý kinh điển trong Tin học rằng mọi thuật toán sắp xếp dựa trên phép so sánh đều cần ít nhất <span class="m-inline">⌈log₂(N!)⌉ ≈ N log₂ N</span> bước!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Chia 3 nhóm đều ★',
          title: 'Thuật toán Chia để trị Tam phân (27 → 9 → 3 → 1)',
          bodyHtml: `
            <p><b>• Lần cân 1:</b> Chia 27 xu thành 3 nhóm <code>A(9), B(9), C(9)</code>. Đặt <code>A</code> và <code>B</code> lên hai đĩa cân: nếu đĩa nào bốc lên cao hơn (nhẹ hơn) thì xu giả ở nhóm đó; nếu cân thăng bằng thì xu giả ở nhóm <code>C</code>. Sau lần 1 luôn còn đúng <b>9 xu</b> nghi vấn.</p>
            <p><b>• Lần cân 2:</b> Chia 9 xu nghi vấn thành <code>3 — 3 — 3</code>, đặt 2 nhóm lên cân ⇒ Xác định chính xác nhóm <b>3 xu</b> chứa xu giả.</p>
            <p><b>• Lần cân 3:</b> Chia 3 xu cuối thành <code>1 — 1 — 1</code>, đặt 2 xu lên cân ⇒ Tìm ra chính xác <b>1 đồng xu giả</b>!</p>
            <p><b>Chứng minh 2 lần cân không đủ:</b> 2 lần cân chỉ tạo tối đa <span class="m-inline">3² = 9 &lt; 27</span> nhánh kết quả nên theo Nguyên lý Dirichlet không thể phân biệt 27 đồng xu. Vậy ít nhất là <b>3 lần cân</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Cận dưới Lượng thông tin',
          title: 'Công thức tổng quát ⌈log₃ N⌉ cho mọi số lượng N đồng xu',
          bodyHtml: `
            <p>Tổng quát với <code>N</code> đồng xu (biết trước xu giả nhẹ hơn): mỗi phép cân giảm kích thước tập nghi vấn đi tối đa 3 lần. Do đó số lần cân tối thiểu trong trường hợp xấu nhất là số nguyên <code>k</code> nhỏ nhất thỏa mãn:</p>
            <div class="math-block">3<sup>k−1</sup> &lt; N ≤ 3<sup>k</sup> &nbsp;⇔&nbsp; k = ⌈log₃ N⌉</div>
            <p>Thay <code>N = 27</code>: vì <span class="m-inline">3² = 9 &lt; 27 ≤ 27 = 3³</span> nên <code>k = 3</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Mã hóa Hệ Tam phân (Base 3)',
          title: 'Cân không cần phụ thuộc kết quả trước (Non-adaptive Weighing)',
          bodyHtml: `
            <p>Gán cho 27 đồng xu 27 mã tam phân 3 chữ số từ <code>000₃</code> đến <code>222₃</code>. Ở lượt cân thứ <code>i</code> (<code>i = 1, 2, 3</code>), đặt tất cả xu có chữ số thứ <code>i</code> bằng <code>0</code> lên đĩa trái, bằng <code>2</code> lên đĩa phải (bằng <code>1</code> để ngoài): mỗi lượt có đúng 9 xu mỗi bên! Đọc kết quả 3 lượt (Trái nhẹ = <code>0</code>, Bằng = <code>1</code>, Phải nhẹ = <code>2</code>) ghép lại thành chính xác mã số của đồng xu giả!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (IMSO & Australian AMC): Với 25 Viên Ngọc, Lần Cân Đầu Tiên Được Đặt Mấy Viên Lên Mỗi Đĩa?',
        exam: 'IMSO Quốc Tế & Australian AMC',
        twistSummary: 'Không hỏi số lần cân nữa mà hỏi CHIẾN THUẬT CHIA NHÓM HỢP LỆ ở bước đầu tiên: Đặt k viên lên mỗi đĩa sao cho cả 3 nhánh sau lần cân 1 đều không vượt quá 3² = 9 viên!',
        statementHtml: `
          <p>Có <b><code>25</code> viên ngọc</b> bề ngoài như nhau, trong đó có <code>1</code> viên ngọc giả nhẹ hơn các viên thật. Để chắc chắn tìm ra viên ngọc giả sau <b>tối đa <code>3</code> lần cân</b> trên cân đĩa hai bên, ở <b>lần cân đầu tiên</b> bạn An đặt <code>k</code> viên lên đĩa trái, <code>k</code> viên lên đĩa phải và để <code>25 − 2k</code> viên ở ngoài bàn cân.</p>
          <p><b>Câu hỏi:</b> Tính <b>tổng tất cả các giá trị nguyên dương của <code>k</code></b> giúp bạn An chắc chắn thành công trong không quá 3 lần cân.</p>
        `,
        answerPlaceholder: 'Nhập tổng các giá trị hợp lệ của k...',
        acceptedAnswers: ['17', '8+9', '8 + 9'],
        thinkingHtml: `
          <ol>
            <li><b>Điều kiện cần và đủ ở nút gốc của cây quyết định:</b> Sau lần cân đầu tiên, bạn An chỉ còn lại <b><code>2</code> lần cân</b>. Mà 2 lần cân chỉ giải quyết được tối đa <span class="m-inline">3² = 9</span> viên ngọc!</li>
            <li><b>Thiết lập bất đẳng thức hai đầu cho <code>k</code>:</b> Trường hợp xấu nhất có thể rơi vào đĩa trái (<code>k</code> viên), đĩa phải (<code>k</code> viên) HOẶC nhóm để ngoài (<code>25 − 2k</code> viên) ⇒ Cả <code>k</code> lẫn <code>25 − 2k</code> đều phải <b><code>≤ 9</code></b>!</li>
          </ol>
        `,
        hints: [
          'Sau khi thực hiện xong lần cân thứ nhất, bạn chỉ còn lại <b>2 lần cân</b>. Với 2 lần cân trên cân hai đĩa, số viên ngọc tối đa có thể tìm ra chắc chắn là bao nhiêu?',
          'Hai lần cân xử lý được tối đa <span class="m-inline">3² = 9</span> viên! Khi đặt <code>k</code> viên lên mỗi đĩa, 3 nhóm được tạo ra có số lượng là <code>k</code>, <code>k</code> và <code>25 − 2k</code>. Trong trường hợp xấu nhất, viên giả có thể rơi vào bất kỳ nhóm nào trong 3 nhóm này!',
          'Vậy cần đồng thời <span class="m-inline">k ≤ 9</span> VÀ <span class="m-inline">25 − 2k ≤ 9</span>! Hãy giải hai bất phương trình nguyên này để tìm mọi giá trị của <code>k</code> rồi cộng chúng lại!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Giới hạn của 2 lần cân còn lại):</b> Sau lần cân thứ nhất, chỉ còn 2 lần cân nên nhóm nghi vấn còn lại không được vượt quá <span class="m-inline">3² = 9</span> viên ngọc.</p>
          <p><b>Bước 2 (Chặn cả 3 nhánh của lần cân đầu):</b> Lần cân 1 chia 25 viên thành 3 nhóm có kích thước <code>k</code> (đĩa trái), <code>k</code> (đĩa phải) và <code>25 − 2k</code> (ngoài cân). Để mọi nhánh đều giải quyết xong trong 2 lần cân tiếp theo, ta bắt buộc phải có:</p>
          <div class="math-block">k ≤ 9 &nbsp;&nbsp;và&nbsp;&nbsp; 25 − 2k ≤ 9</div>
          <p><b>Bước 3 (Tìm <code>k</code>):</b> Từ <span class="m-inline">25 − 2k ≤ 9 ⇔ 2k ≥ 16 ⇔ k ≥ 8</span>. Kết hợp với <span class="m-inline">k ≤ 9</span> suy ra chỉ có đúng 2 cách đặt hợp lệ là <b><code>k = 8</code></b> (chia <code>8 – 8 – 9</code>) và <b><code>k = 9</code></b> (chia <code>9 – 9 – 7</code>).</p>
          <p>Tổng các giá trị hợp lệ của <code>k</code> là: <span class="m-inline">8 + 9 = <b>17</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm tra trực tiếp bảng nhánh xấu nhất max(k, 25 − 2k) ≤ 9):</b> Nếu thử lấy <code>k = 7</code> (<code>7 vs 7</code>, để ngoài <code>11</code> viên) thì khi hai đĩa thăng bằng, viên giả nằm trong đống <b>11 &gt; 9 = 3²</b> viên ở ngoài (thất bại!); ngược lại nếu lấy <code>k = 10</code> (<code>10 vs 10</code>, ngoài <code>5</code>) thì khi cân lệch còn <b>10 &gt; 9</b> viên (cũng thất bại!). Chỉ có đúng <code>k = 8</code> (nhánh lớn nhất <code>9</code>) và <code>k = 9</code> (nhánh lớn nhất <code>9</code>) đạt trần <code>≤ 9</code> ⇒ Tổng <span class="m-inline">8 + 9 = <b>17</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tưởng chỉ có duy nhất 1 cách chia gần đều nhất <code>8 – 8 – 9</code>!</div>Nhiều bạn tìm ra <code>k = 8</code> (<code>8–8–9</code>) liền dừng lại và điền đáp số <code>8</code> mà quên mất cách chia <code>9 – 9 – 7</code> (<code>k = 9</code>) cũng có nhóm lớn nhất bằng <code>9 ≤ 3²</code> nên hoàn toàn thành công trong 3 lần cân!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>17</b> (Gồm hai giá trị hợp lệ <code>k = 8</code> và <code>k = 9</code>).`
      },
      exam3: {
        title: 'Đề 3 (Bebras Quốc Tế 2025 & USACO Bronze): Dò Đứt Cáp Quang Ngầm 1000 km Bằng Tìm Kiếm Nhị Phân',
        exam: 'Bebras Computational Thinking 2025 & USACO',
        isRecent2026: true,
        contestRegion: 'intl',
        contestYear: 2025,
        twistSummary: 'Đặt cạnh nhau để phân biệt sâu sắc Tam phân (log₃) và Nhị phân (log₂): Máy đo cáp quang chỉ trả về 2 trạng thái (Thông / Đứt) nên cơ số thu hẹp phải là 2ᵏ thay vì 3ᵏ!',
        statementHtml: `
          <p>Một tuyến cáp quang biển dài <b><code>1000 km</code></b> nối từ trạm <code>0</code> đến trạm <code>1000</code> gồm <code>1000</code> đoạn cáp dài <code>1 km</code> ghép nối tiếp qua các hộp kỹ thuật đặt tại mỗi ki-lô-mét (<code>1, 2, ..., 999</code>). Bão biển làm đứt đúng <b><code>1</code> đoạn cáp dài 1 km</b>.</p>
          <p>Mỗi lần kiểm tra, kỹ sư cử tàu ra một hộp kỹ thuật thứ <code>m</code> để thử tín hiệu từ trạm <code>0</code> tới <code>m</code>: máy đo chỉ báo <b>"CÒN THÔNG"</b> (đoạn đứt nằm sau mốc <code>m</code>) hoặc <b>"MẤT TÍN HIỆU"</b> (đoạn đứt nằm trước mốc <code>m</code>).</p>
          <p><b>Câu hỏi:</b> Kỹ sư cần thực hiện <b>ít nhất bao nhiêu lần đo</b> để chắc chắn xác định đúng đoạn cáp <code>1 km</code> bị đứt?</p>
        `,
        answerPlaceholder: 'Nhập số lần đo ít nhất...',
        acceptedAnswers: ['10', '10 lan', '10 lần'],
        thinkingHtml: `
          <ol>
            <li><b>Phân biệt rạch ròi số nhánh thông tin:</b> Khác với chiếc cân hai đĩa có <i>3 trạng thái</i>, phép đo tín hiệu tại mốc <code>m</code> chỉ trả về đúng <b>2 trạng thái (Đúng / Sai — 1 bit thông tin)</b>!</li>
            <li><b>Thuật toán Tìm kiếm Nhị phân (Binary Search):</b> Mỗi lần đo tại trung điểm chia đôi đoạn nghi vấn, nên sau <code>k</code> lần đo kiểm soát được tối đa <span class="m-inline">2<sup>k</sup></span> đoạn cáp!</li>
          </ol>
        `,
        hints: [
          'Mỗi lần đo tại hộp kỹ thuật <code>m</code> chỉ cho <b>2 kết quả</b> ("Còn thông" hoặc "Mất tín hiệu"), không có kết quả thứ 3! Vậy ở lần đo đầu tiên nên chọn mốc <code>m</code> ở đâu trên tuyến <code>1000 km</code>?',
          'Chọn ngay chính giữa <code>m = 500</code>! Dù thông hay mất tín hiệu, vùng nghi vấn đều giảm một nửa từ <code>1000</code> đoạn xuống còn đúng <code>500</code> đoạn!',
          'Tiếp tục bổ đôi liên tiếp: <code>1000 → 500 → 250 → 125 → ...</code> (hoặc tìm lũy thừa nhỏ nhất của <code>2</code> lớn hơn hoặc bằng <code>1000</code>: nhớ rằng <span class="m-inline">2⁹ = 512</span> và <span class="m-inline">2¹⁰ = 1024</span>)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Cận dưới theo Cây nhị phân):</b> Ban đầu có <code>1000</code> đoạn cáp đơn vị có thể bị đứt. Mỗi lần đo chỉ có <code>2</code> kết quả nên sau <code>k</code> lần đo, cây quyết định có tối đa <span class="m-inline">2<sup>k</sup></span> lá. Để phân biệt đủ 1000 khả năng, bắt buộc:</p>
          <div class="math-block">2<sup>k</sup> ≥ 1000</div>
          <p>Vì <span class="m-inline">2⁹ = 512 &lt; 1000 ≤ 1024 = 2¹⁰</span> nên cần ít nhất <b><code>k = 10</code> lần đo</b>.</p>
          <p><b>Bước 2 (Chiến thuật Tìm kiếm Nhị phân đạt đúng 10 lần):</b> Ở mỗi bước, nếu đoạn nghi vấn còn <code>L</code> ki-lô-mét, kỹ sư luôn đo tại mốc chia đôi <span class="m-inline">⌊L / 2⌋</span>. Độ dài đoạn nghi vấn xấu nhất sau từng lượt đo giảm theo dãy: <code>1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1</code> (đúng <b>10 bước</b> về tới 1 km duy nhất!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Mở rộng 1.000.000 km trong Phỏng vấn Thuật toán Google / USACO):</b> Nhờ tốc độ tăng hàm mũ của <span class="m-inline">2<sup>k</sup></span>, ngay cả khi tuyến cáp dài tới <b>1 triệu km</b> (<span class="m-inline">10⁶ &lt; 2²⁰ = 1,048,576</span>), thuật toán Tìm kiếm Nhị phân cũng chỉ cần đúng <b>20 lần đo</b> thay vì đi dò tuần tự 1 triệu lần!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm nhầm số bước chia đôi hoặc áp nhầm log₃!</div>Một số bạn lấy <span class="m-inline">3⁷ = 2187 ≥ 1000</span> ra <code>7</code> lần (nhầm sang cân hai đĩa!), hoặc đếm thiếu 1 nhịp khi chia từ <code>125 → 63</code> (phải làm tròn LÊN <code>⌈125/2⌉ = 63</code> vì trường hợp xấu nhất luôn rơi vào nửa lớn hơn!).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>10 lần đo</b> (Vì <code>2⁹ = 512 &lt; 1000 ≤ 1024 = 2¹⁰</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Bài Toán 12 Đồng Xu Kinh Điển — Chưa Biết Xu Giả Nặng Hay Nhẹ Hơn!',
        exam: 'Mathematical Circles & Olympic Toán – Tin',
        twistSummary: 'Đỉnh cao lý thuyết thông tin trên cân đĩa: Khi CHƯA BIẾT xu giả nặng hơn hay nhẹ hơn, mỗi đồng xu sinh ra 2 trạng thái (Nặng/Nhẹ) — tìm số đồng xu tối đa giải được trong 3 lần cân!',
        statementHtml: `
          <p>Bạn có <code>N</code> đồng xu nhìn giống hệt nhau, trong đó có đúng <code>1</code> đồng xu giả có khối lượng khác xu thật, nhưng <b>chưa biết đồng xu giả NẶNG HƠN hay NHẸ HƠN</b> xu thật.</p>
          <p>Chỉ dùng <b><code>3</code> lần cân</b> trên chiếc cân hai đĩa không có quả cân, hỏi giá trị <b>lớn nhất của <code>N</code></b> là bao nhiêu để bạn luôn chắc chắn tìm ra đồng xu giả <b>VÀ kết luận được nó nặng hơn hay nhẹ hơn</b>?</p>
        `,
        answerPlaceholder: 'Nhập số đồng xu tối đa N...',
        acceptedAnswers: ['12', '12 xu', '12 đồng xu', '12 dong xu'],
        thinkingHtml: `
          <ol>
            <li><b>Đếm số kịch bản cần phân biệt:</b> Mỗi đồng xu trong <code>N</code> đồng có 2 khả năng (giả-nặng hoặc giả-nhẹ) ⇒ Có tất cả <b><code>2N</code> kịch bản</b> khác nhau!</li>
            <li><b>Tại sao không thể đạt <code>2N ≤ 27 ⇒ N = 13</code>?</b> Vì ở lần cân đầu tiên <code>k vs k</code>: nếu hai đĩa bằng nhau thì 2 lần cân còn lại phải giải quyết <code>2(N − 2k)</code> kịch bản, nhưng nhánh "thăng bằng cả 3 lần" không cho biết nặng hay nhẹ nên tối đa chỉ xử lý được <code>3² − 1 = 8</code> kịch bản (<code>N − 2k ≤ 4</code>); còn nếu cân lệch ở lần 1 thì chỉ có 2 hướng lệch gánh <code>4k</code> kịch bản, mà 2 lần cân sau tối đa có <code>2 × 9 = 18</code> lá, nhưng vì đối xứng trái-phải mỗi bên chỉ có 9 lá (số lẻ!) trong khi <code>2k</code> chẵn nên <span class="m-inline">2k ≤ 8 ⇒ k ≤ 4</span>! Vậy <span class="m-inline">N ≤ 2(4) + 4 = 12</span>!</li>
          </ol>
        `,
        hints: [
          'Vì bạn phải kết luận cả <b>đồng nào là giả</b> LẪN <b>nó nặng hay nhẹ</b>, mỗi đồng xu tạo ra <code>2</code> kịch bản (tổng cộng <code>2N</code> kịch bản), trong khi 3 lần cân chỉ có tối đa <span class="m-inline">3³ = 27</span> chuỗi kết quả cân!',
          'Hơn nữa, chuỗi kết quả "Cân bằng – Cân bằng – Cân bằng" không bao giờ nghiêng bên nào nên không thể cho biết xu giả nặng hay nhẹ (mất ít nhất 1 lá, còn <code>26</code> lá ⇒ <code>N ≤ 13</code>). Hãy kiểm tra xem <code>N = 13</code> có làm được ở ngay lần cân 1 không!',
          'Nếu <code>N = 13</code>: đặt <code>4 vs 4</code> (để ngoài <code>5</code>) thì khi cân bằng còn <code>5</code> xu = <code>10</code> kịch bản &gt; <span class="m-inline">3² = 9</span> lá (bất khả thi!); còn đặt <code>5 vs 5</code> (ngoài <code>3</code>) thì khi cân lệch có <code>5</code> xu nghi nặng + <code>5</code> xu nghi nhẹ = <code>10</code> kịch bản trên 1 nhánh lệch &gt; <code>9</code> lá (cũng bất khả thi!). Suy ra <code>N</code> tối đa là bao nhiêu với cách chia <code>4 – 4 – 4</code>?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh chặt chẽ <code>N ≤ 12</code>):</b> Xét lần cân đầu tiên đặt <code>k</code> xu mỗi đĩa, để ngoài <code>N − 2k</code> xu:</p>
          <ul>
            <li>Nếu cân lệch sang trái: chỉ các xu đĩa trái có thể giả-nặng (<code>k</code> kịch bản) và các xu đĩa phải có thể giả-nhẹ (<code>k</code> kịch bản) ⇒ Tổng <code>2k</code> kịch bản phải được phân biệt trong 2 lần cân còn lại (<span class="m-inline">3² = 9</span> lá) ⇒ <span class="m-inline">2k ≤ 9 ⇒ k ≤ 4</span> (vì <code>k</code> nguyên).</li>
            <li>Nếu cân thăng bằng: xu giả nằm trong <code>N − 2k</code> xu ngoài (có <code>2(N − 2k)</code> kịch bản) và nhánh cân bằng cả 2 lần sau không xác định được nặng/nhẹ nên <span class="m-inline">2(N − 2k) ≤ 9 − 1 = 8 ⇒ N − 2k ≤ 4</span>.</li>
          </ul>
          <p>Cộng lại: <span class="m-inline">N = 2k + (N − 2k) ≤ 8 + 4 = <b>12 đồng xu</b></span>!</p>
          <p><b>Bước 2 (Thuật toán giải hoàn chỉnh <code>12</code> xu — Chia <code>4 vs 4</code>, ngoài <code>4</code>):</b></p>
          <ul>
            <li><i>Nếu <code>A₁A₂A₃A₄ = B₁B₂B₃B₄</code>:</i> Cả 8 xu này đều là THẬT! Lấy 3 xu ngoài <code>C₁C₂C₃</code> cân với 3 xu thật (Lần 2): nếu bằng nhau thì <code>C₄</code> là giả, đem cân <code>C₄</code> với 1 xu thật ở Lần 3 biết ngay nặng/nhẹ; nếu lệch (ví dụ <code>C₁C₂C₃</code> nhẹ hơn) thì đem <code>C₁ vs C₂</code> ở Lần 3 là xong!</li>
            <li><i>Nếu <code>A₁A₂A₃A₄ &lt; B₁B₂B₃B₄</code>:</i> Các ứng viên mang nhãn <code>Aᵢ(-)</code> hoặc <code>Bᵢ(+)</code>. Lần 2 thực hiện phép tráo kinh điển <b><code>A₁A₂B₁ vs A₃B₂ + (1 xu thật C₁)</code></b> (3 vs 3): mỗi kết quả trong 3 kết quả chỉ để sót lại tối đa 3 kịch bản, giải dứt điểm ở Lần 3!</li>
          </ul>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức Tổng quát cho <code>k</code> lần cân):</b> Bằng phương pháp mã hóa tam phân đối xứng triệt tiêu (không có hai cột nào trùng hoặc đối nhau và tổng mỗi dòng bằng 0), với <code>k ≥ 2</code> lần cân luôn tìm được xu giả và biết nặng/nhẹ trong tối đa <span class="m-inline">N<sub>max</sub> = ${frac('3<sup>k</sup> − 3', '2')}</span> đồng xu! Thay <code>k = 3</code>: <span class="m-inline">(27 − 3) / 2 = <b>12 đồng xu</b></span>. <i>(Nếu đề KHÔNG bắt buộc kết luận nặng hay nhẹ và cho mượn sẵn 1 xu thật bên ngoài thì mới lên được 13 xu)</i>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy lần cân thứ 2 khi hai đĩa lệch ở lần 1!</div>Khi <code>A₁A₂A₃A₄</code> nhẹ hơn <code>B₁B₂B₃B₄</code>, nếu ở Lần 2 bạn chỉ cân <code>A₁A₂ vs A₃A₄</code> thì nhỡ chúng bằng nhau bạn còn tới 4 xu <code>B₁..B₄</code> cho 1 lần cân cuối (thất bại!). Chìa khóa thiên tài là phải <b>TRÁO CHÉO</b> một xu nhóm A sang đĩa phải và một xu nhóm B sang đĩa trái (<code>A₁A₂B₁ vs A₃B₂C₁</code>)!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>12 đồng xu</b> (Công thức tổng quát <code>(3³ − 3) / 2 = 12</code>).`
      }
    }
  ];

  const NEW_G7 = [
    // ========================================================================
    // 211: LỚP 7 — DẠNG 11: ĐA GIÁC LƯỚI NGUYÊN & ĐỊNH LÝ PICK (S = I + B/2 - 1)
    // ========================================================================
    {
      id: 211,
      code: 'L7 • Dạng 11',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2024,
      exam: 'CEMC Waterloo Gauss, APMOPS & UKMT',
      topic: 'Dạng 11: Đa giác Lưới nguyên & Định lý Pick',
      shortTitle: 'Định Lý Pick S = I + B/2 − 1',
      title: 'Lớp 7 – Dạng 11 (Hình học Lưới × Số học): Tính Diện Tích Đa Giác Nút Lưới Bằng Định Lý Pick & Phần Bù Khung Chữ Nhật',
      vizId: 'g7_picklattice',
      vizTitle: 'Bàn Tọa Độ Lưới Nguyên: Đếm Điểm Trong (I = 18) • Điểm Biên ƯCLN (B = 8) • Khung Bù Trừ 21 đvdt',
      vizGuideHtml: 'Bật/tắt lớp <b>🟢 Điểm nguyên bên trong (I)</b>, <b>🟡 Điểm nguyên trên biên (B)</b> và <b>🟥 3 Tam giác vuông phần bù</b> quanh tứ giác <code>ABCD</code> để thấy Định lý Pick khớp 100% với phương pháp đóng khung chữ nhật!',
      statementHtml: `
        <p>Trên mặt phẳng tọa độ lưới ô vuông đơn vị (mỗi ô nhỏ có diện tích <code>1</code>), cho tứ giác lồi <code>ABCD</code> có 4 đỉnh nằm tại các điểm nút lưới nguyên:</p>
        <div class="math-block">A(1, 1), &nbsp;&nbsp; B(7, 2), &nbsp;&nbsp; C(5, 6), &nbsp;&nbsp; D(1, 5)</div>
        <p><b>Câu hỏi:</b> Tính <b>diện tích</b> của tứ giác <code>ABCD</code>.</p>
      `,
      answerPlaceholder: 'Nhập diện tích tứ giác ABCD...',
      acceptedAnswers: ['21', '21 dvdt'],
      hints: [
        'Tứ giác <code>ABCD</code> có các cạnh nằm xiên nên không thể dùng trực tiếp công thức đáy × chiều cao! Bạn có 2 con đường cực đẹp: <b>Đóng khung hình chữ nhật bao ngoài</b> hoặc dùng <b>Định lý Pick</b> <span class="m-inline">S = I + B/2 − 1</span>!',
        '<b>Nếu đóng khung chữ nhật:</b> Hãy vẽ hình chữ nhật <code>[1..7] × [1..6]</code> (rộng <code>6</code>, cao <code>5</code>, diện tích <code>30</code>) ôm khít tứ giác <code>ABCD</code>, rồi trừ đi diện tích 3 tam giác vuông nằm ở 3 góc ngoài!',
        '<b>Nếu dùng Định lý Pick:</b> Đếm số điểm nút lưới nằm hẳn bên trong tứ giác (<code>I = 18</code>) và số điểm nút trên 4 cạnh biên (chú ý cạnh <code>DA</code> có 3 điểm giữa, cạnh <code>BC</code> có trung điểm <code>(6,4)</code> nên tổng <code>B = 8</code>), rồi tính <span class="m-inline">I + B/2 − 1</span>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đóng khung tứ giác trong hình chữ nhật <code>6 × 5 = 30</code> rồi trừ 3 tam giác vuông ở góc, hoặc dùng Định lý Pick <code>S = I + B/2 − 1</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Sức mạnh kỳ diệu của Định lý Pick (Georg Pick, 1899):</b> Mọi đa giác đơn có tất cả các đỉnh là điểm tọa độ nguyên đều có diện tích tính chỉ bằng phép đếm điểm: <span class="m-inline">S = I + ${frac('B', '2')} − 1</span>, với <code>I</code> là số điểm nguyên nằm hẳn bên trong và <code>B</code> là số điểm nguyên nằm trên các cạnh biên!</li>
          <li><b>Bổ đề Số học đếm điểm biên không sợ sót:</b> Đoạn thẳng nối hai điểm nguyên <span class="m-inline">(x₁, y₁)</span> và <span class="m-inline">(x₂, y₂)</span> được chia thành đúng <span class="m-inline">ƯCLN(|x₂ − x₁|, |y₂ − y₁|)</span> đoạn nguyên bằng nhau!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy đếm thiếu điểm nguyên nằm giữa cạnh xiên (Quên <code>(6, 4)</code> trên cạnh BC!)</div>Nhiều bạn đếm điểm biên <code>B</code> chỉ lấy 4 đỉnh + 3 điểm trên cạnh đứng <code>DA</code> ra <code>B = 7</code> (sai!), quên mất cạnh xiên <code>BC</code> đi từ <code>(7,2)</code> tới <code>(5,6)</code> có <span class="m-inline">ƯCLN(|−2|, |4|) = 2</span> nên đi qua đúng điểm nguyên chính giữa <b><code>(6, 4)</code></b> (làm <code>B = 8</code>)!`,
      finalAnswerHtml: `Đáp số: <b>21</b> (Theo Pick: <code>18 + 8/2 − 1 = 21</code>; theo khung bù trừ: <code>30 − (3 + 4 + 2) = 21</code>).`,
      mindsetHtml: `
        <p><b>Liên hệ Đồ họa Máy tính &amp; GIS (Shoelace Formula):</b> Trong lập trình Chuyên Tin / USACO, diện tích đa giác bất kỳ được tính trong <code>O(N)</code> bằng <i>Công thức Dây giày (Shoelace)</i>, kết hợp <code>gcd(|Δx|, |Δy|)</code> và Định lý Pick để đếm hàng tỷ điểm nguyên bên trong đa giác mà không cần duyệt lưới!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Khung chữ nhật bù trừ ★',
          title: 'Bao ngoài bằng hình chữ nhật 6 × 5 = 30 rồi trừ 3 tam giác vuông góc',
          bodyHtml: `
            <p>Xét hình chữ nhật bao ngoài <code>[1 ≤ x ≤ 7, 1 ≤ y ≤ 6]</code> có chiều rộng <code>7 − 1 = 6</code>, chiều cao <code>6 − 1 = 5</code> ⇒ Diện tích khung <span class="m-inline">S<sub>khung</sub> = 6 × 5 = 30</span>. Phần nằm ngoài tứ giác <code>ABCD</code> gồm đúng 3 tam giác vuông:</p>
            <ul>
              <li>Dưới cạnh <code>AB</code>: đáy <code>6</code>, cao <code>1</code> ⇒ diện tích <span class="m-inline">½ × 6 × 1 = 3</span>.</li>
              <li>Bên phải cạnh <code>BC</code>: đáy <code>2</code>, cao <code>4</code> ⇒ diện tích <span class="m-inline">½ × 2 × 4 = 4</span>.</li>
              <li>Phía trên cạnh <code>CD</code>: đáy <code>4</code>, cao <code>1</code> ⇒ diện tích <span class="m-inline">½ × 4 × 1 = 2</span> (cạnh <code>DA</code> trùng khít biên trái khung!).</li>
            </ul>
            <div class="math-block">S<sub>ABCD</sub> = 30 − (3 + 4 + 2) = 30 − 9 = <b>21</b></div>
          `
        },
        {
          tab: 'Cách 2: Định lý Pick S = I + B/2 − 1',
          title: 'Kết hợp ƯCLN đếm điểm biên B = 8 và điểm trong I = 18',
          bodyHtml: `
            <p><b>• Đếm điểm nguyên trên biên <code>B</code> bằng ƯCLN:</b> Tổng số đoạn nút lưới dọc theo 4 cạnh là <span class="m-inline">B = gcd(6,1) + gcd(2,4) + gcd(4,1) + gcd(0,4) = 1 + 2 + 1 + 4 = 8</span> điểm biên.</p>
            <p><b>• Đếm điểm nguyên bên trong <code>I</code> theo từng đường tung độ:</b> Tại <code>x = 2</code> có 4 điểm (<code>y=2..5</code>); <code>x = 3</code> có 4 điểm (<code>y=2..5</code>); <code>x = 4</code> có 4 điểm (<code>y=2..5</code>); <code>x = 5</code> có 4 điểm (<code>y=2..5</code>); <code>x = 6</code> có 2 điểm (<code>y=2, 3</code> vì <code>(6,4)</code> nằm trên biên) ⇒ <span class="m-inline">I = 4 + 4 + 4 + 4 + 2 = 18</span>.</p>
            <div class="math-block">S = I + ${frac('B', '2')} − 1 = 18 + ${frac('8', '2')} − 1 = <b>21</b></div>
          `
        },
        {
          tab: 'Cách 3: Công thức Dây giày (Shoelace)',
          title: 'Thuật toán Hình học Tính toán O(N) cho mọi tọa độ lớn',
          bodyHtml: `
            <p>Liệt kê tọa độ ngược chiều kim đồng hồ <code>(1,1) → (7,2) → (5,6) → (1,5) → (1,1)</code> và nhân chéo:</p>
            <div class="math-block">2S = |(1·2 − 1·7) + (7·6 − 2·5) + (5·5 − 6·1) + (1·1 − 5·1)| = |−5 + 32 + 19 − 4| = 42 &nbsp;⇒&nbsp; S = <b>21</b></div>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (CEMC Waterloo Pascal & MATHCOUNTS): Đếm Số Điểm Tọa Độ Nguyên Nằm Hẳn Bên Trong Tam Giác Vuông 24×18',
        exam: 'CEMC Waterloo Pascal & MATHCOUNTS',
        twistSummary: 'Đảo chiều Định lý Pick: Biết sẵn diện tích S cực dễ tính (½ × 24 × 18 = 216), dùng ƯCLN(24, 18) tính B để suy ngược ra số điểm nguyên bên trong I mà không cần đếm tay!',
        statementHtml: `
          <p>Trong mặt phẳng tọa độ <code>Oxy</code>, xét tam giác vuông <code>OAB</code> có ba đỉnh tại <code>O(0, 0)</code>, <code>A(24, 0)</code> và <code>B(0, 18)</code>.</p>
          <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu điểm có cả hoành độ và tung độ đều là số nguyên</b> nằm <b>HẲN BÊN TRONG</b> tam giác <code>OAB</code> (không tính các điểm nằm trên ba cạnh của tam giác)?</p>
        `,
        answerPlaceholder: 'Nhập số điểm nguyên bên trong tam giác...',
        acceptedAnswers: ['193', '193 diem', '193 điểm'],
        thinkingHtml: `
          <ol>
            <li><b>Đừng bao giờ cộng tay 23 cột khi kích thước lớn!</b> Với tam giác vuông lớn, diện tích <span class="m-inline">S = ½ × 24 × 18 = 216</span> tính xong trong 2 giây — đây là lúc dùng <b>Định lý Pick theo chiều ngược</b>: <span class="m-inline">I = S − B/2 + 1</span>!</li>
            <li><b>Bản chất đối xứng hình chữ nhật (Cách 2 không cần thuộc Pick):</b> Ghép 2 tam giác vuông bằng nhau thành hình chữ nhật <code>24 × 18</code>, đếm tổng điểm nguyên bên trong chữ nhật rồi trừ số điểm nguyên nằm đúng trên đường chéo <code>AB</code> và chia đôi!</li>
          </ol>
        `,
        hints: [
          'Diện tích tam giác vuông <code>OAB</code> là <span class="m-inline">S = ½ × 24 × 18 = 216</span>. Để dùng Định lý Pick <span class="m-inline">I = S − B/2 + 1</span>, bạn chỉ cần tìm tổng số điểm nguyên <code>B</code> nằm trên cả 3 cạnh!',
          'Cạnh đáy <code>OA</code> chia thành <code>24</code> đoạn đơn vị, cạnh đứng <code>OB</code> chia thành <code>18</code> đoạn đơn vị. Còn cạnh huyền nối <code>A(24, 0)</code> và <code>B(0, 18)</code> đi qua bao nhiêu đoạn nguyên? Hãy tính <b><code>ƯCLN(24, 18)</code></b>!',
          'Ta có <code>ƯCLN(24, 18) = 6</code> ⇒ Tổng số điểm nguyên trên toàn bộ chu vi 3 cạnh là <code>B = 24 + 18 + 6 = 48</code>. Thay vào <span class="m-inline">I = 216 − 48/2 + 1</span>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Diện tích tam giác):</b> Tam giác <code>OAB</code> vuông tại <code>O</code> có diện tích <span class="m-inline">S = ½ × 24 × 18 = 216</span>.</p>
          <p><b>Bước 2 (Đếm điểm nguyên trên biên <code>B</code>):</b> Số đoạn lưới nguyên trên từng cạnh lần lượt là: cạnh <code>OA</code> có <code>24</code> đoạn, cạnh <code>OB</code> có <code>18</code> đoạn, và cạnh huyền <code>AB</code> có <span class="m-inline">ƯCLN(24, 18) = 6</span> đoạn. Cộng quanh chu vi khép kín:</p>
          <div class="math-block">B = 24 + 18 + 6 = 48 điểm nguyên trên biên</div>
          <p><b>Bước 3 (Áp dụng Định lý Pick tìm <code>I</code>):</b></p>
          <div class="math-block">S = I + ${frac('B', '2')} − 1 &nbsp;⇒&nbsp; I = 216 − ${frac('48', '2')} + 1 = 216 − 24 + 1 = <b>193 điểm</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đối xứng Hình chữ nhật 24×18 — Tuyệt đẹp không cần nhớ công thức Pick!):</b> Dựng hình chữ nhật <code>[0..24] × [0..18]</code>: bên trong lòng hình chữ nhật có đúng <span class="m-inline">(24 − 1) × (18 − 1) = 23 × 17 = 391</span> điểm nguyên (với <span class="m-inline">1 ≤ x ≤ 23, 1 ≤ y ≤ 17</span>). Đường chéo <code>AB</code> chia đôi hình chữ nhật và đi qua đúng <span class="m-inline">ƯCLN(24, 18) − 1 = 6 − 1 = 5</span> điểm nguyên nằm trong lòng chữ nhật! Bỏ 5 điểm trên đường chéo rồi chia đều cho 2 tam giác đối xứng: <span class="m-inline">(391 − 5) ÷ 2 = 386 ÷ 2 = <b>193 điểm</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy cộng trùng 3 đỉnh khi tính <code>B</code> hoặc quên trừ điểm trên đường chéo!</div>Khi cộng số đoạn <code>24 + 18 + 6 = 48</code>, mỗi đoạn gắn với điểm đầu của nó nên đã tính 3 đỉnh đúng 1 lần (tuyệt đối không cộng hay trừ thêm 3!). Còn nếu dùng Cách 2 mà lấy <code>391 ÷ 2</code> sẽ lẻ ngay <code>195.5</code> vì quên trừ <code>5</code> điểm nguyên nằm ngay trên đường chéo!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>193 điểm nguyên</b> nằm hẳn bên trong tam giác.`
      },
      exam3: {
        title: 'Đề 3 (CEMC Waterloo Gauss 2024 & Kangaroo): Diện Tích Ngôi Sao Bốn Cánh Đối Xứng Trên Lưới 6×6',
        exam: 'CEMC Waterloo Gauss 2024 & IKMC Kangaroo',
        isRecent2026: true,
        contestRegion: 'us',
        contestYear: 2024,
        twistSummary: 'Ứng dụng Định lý Pick cho đa giác LÕM (Ngôi sao 4 cánh): Công thức S = I + B/2 − 1 vẫn đúng tuyệt đối dù đa giác không lồi, miễn biên không tự cắt!',
        statementHtml: `
          <p>Trên khung lưới ô vuông <code>6 × 6</code> (tọa độ từ <code>0</code> đến <code>6</code>), người ta vẽ một <b>ngôi sao 4 cánh đối xứng</b> bằng cách nối lần lượt 8 điểm nút lưới theo vòng khép kín:</p>
          <div class="math-block">(3, 6) → (4, 4) → (6, 3) → (4, 2) → (3, 0) → (2, 2) → (0, 3) → (2, 4) → (3, 6)</div>
          <p><b>Câu hỏi:</b> Tính <b>diện tích</b> của ngôi sao 4 cánh đó.</p>
        `,
        answerPlaceholder: 'Nhập diện tích ngôi sao 4 cánh...',
        acceptedAnswers: ['12', '12 dvdt'],
        thinkingHtml: `
          <ol>
            <li><b>Định lý Pick có dùng được cho hình ngôi sao lõm không?</b> CÓ 100%! Định lý Pick đúng cho <i>mọi đa giác đơn (không tự cắt, không có lỗ thủng)</i> bất kể lồi hay lõm!</li>
            <li><b>Kiểm chứng chéo bằng Cắt ghép hình cơ bản:</b> Tách ngôi sao bằng 4 đoạn nối các góc lõm <code>(2,2)–(4,2)–(4,4)–(2,4)</code> thành 1 hình vuông tâm <code>2 × 2</code> cộng với 4 tam giác cánh bằng nhau!</li>
          </ol>
        `,
        hints: [
          'Cả 8 cạnh của ngôi sao đều có độ chênh tọa độ <code>(|Δx|, |Δy|)</code> là <code>(1, 2)</code> hoặc <code>(2, 1)</code> (có <code>ƯCLN(1, 2) = 1</code>) ⇒ Trên biên ngôi sao chỉ có đúng <b><code>B = 8</code> điểm nguyên</b> là 8 đỉnh!',
          'Đếm số điểm nguyên nằm hẳn bên trong ngôi sao: khối vuông trung tâm <code>x ∈ {2,3,4}, y ∈ {2,3,4}</code> có <code>9</code> điểm, nhưng 4 góc <code>(2,2), (2,4), (4,2), (4,4)</code> là đỉnh biên nên còn 5 điểm tâm + 4 điểm trên 4 trục cánh <code>(3,5), (5,3), (3,1), (1,3)</code> ⇒ Tổng <code>I = 9</code> điểm trong!',
          'Thay <code>I = 9, B = 8</code> vào Định lý Pick <span class="m-inline">S = I + B/2 − 1</span> (hoặc tách ngôi sao thành 1 hình vuông tâm <code>2×2</code> + 4 tam giác cân đáy <code>2</code> cao <code>2</code>)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính bằng Định lý Pick cho đa giác lõm):</b></p>
          <ul>
            <li><b>Điểm biên <code>B</code>:</b> Mỗi cạnh trong 8 cạnh đều dịch chuyển <code>1</code> ô theo một trục và <code>2</code> ô theo trục kia (<span class="m-inline">ƯCLN(1, 2) = 1</span>) nên không có điểm nguyên nào nằm giữa các cạnh ⇒ <span class="m-inline">B = 8</span>.</li>
            <li><b>Điểm trong <code>I</code>:</b> Gồm tâm <code>(3,3)</code> và 4 cánh chữ thập dài 2 đơn vị từ tâm ra 4 phía: <code>(3,4), (3,5)</code>; <code>(3,2), (3,1)</code>; <code>(4,3), (5,3)</code>; <code>(2,3), (1,3)</code> ⇒ <span class="m-inline">I = 1 + 4 × 2 = 9</span> điểm trong.</li>
          </ul>
          <div class="math-block">S = I + ${frac('B', '2')} − 1 = 9 + ${frac('8', '2')} − 1 = <b>12</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cắt thành 1 Hình vuông tâm + 4 Tam giác cánh — Nhẩm trong 5 giây!):</b> Nối 4 đỉnh góc lõm <code>(2,2) – (4,2) – (4,4) – (2,4)</code> ta tách ngôi sao thành:<br/>
          • 1 hình vuông lõi ở giữa cạnh <code>4 − 2 = 2</code> ⇒ diện tích <span class="m-inline">2² = 4</span>.<br/>
          • 4 tam giác cân bằng nhau ở 4 cánh, mỗi tam giác có đáy <code>2</code> và chiều cao <code>6 − 4 = 2</code> ⇒ diện tích <span class="m-inline">4 × (½ × 2 × 2) = 8</span>.<br/>
          Tổng diện tích ngôi sao = <span class="m-inline">4 + 8 = <b>12</b></span> (khớp tuyệt đối)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm nhầm 4 đỉnh góc lõm <code>(2,2), (2,4), (4,2), (4,4)</code> vào điểm trong <code>I</code>!</div>Vì 4 điểm này là đỉnh của đa giác nên chúng thuộc tập điểm biên <code>B</code> chứ không thuộc tập điểm trong <code>I</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>12</b> (<code>I = 9, B = 8 ⇒ S = 9 + 4 − 1 = 12</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Đếm Điểm Nguyên Bên Trong Tam Giác Xiên Lớn O(0,0) – P(30,12) – Q(10,26)',
        exam: 'AIME & Chuyên Tin Hình Học Tính Toán',
        twistSummary: 'Tổng hợp cả 3 vũ khí Hình học Tính toán: Công thức định thức Dây giày ½|x₁y₂ − x₂y₁| + ƯCLN trên cả 3 cạnh xiên + Định lý Pick cho tam giác tọa độ lớn!',
        statementHtml: `
          <p>Trong mặt phẳng tọa độ <code>Oxy</code>, cho tam giác <code>OPQ</code> có cả 3 cạnh đều nằm xiên với tọa độ các đỉnh là:</p>
          <div class="math-block">O(0, 0), &nbsp;&nbsp; P(30, 12), &nbsp;&nbsp; Q(10, 26)</div>
          <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu điểm tọa độ nguyên <code>(x, y)</code></b> nằm <b>HẲN BÊN TRONG</b> tam giác <code>OPQ</code>?</p>
        `,
        answerPlaceholder: 'Nhập số điểm nguyên nằm hẳn bên trong △OPQ...',
        acceptedAnswers: ['326', '326 diem', '326 điểm'],
        thinkingHtml: `
          <ol>
            <li><b>Bước 1 — Diện tích tam giác có 1 đỉnh tại gốc <code>O(0,0)</code>:</b> Công thức định thức (Shoelace thu gọn) cho ngay <span class="m-inline">S = ½ |x₁y₂ − y₁x₂|</span> mà không cần vẽ khung lớn <code>30 × 26 = 780</code>!</li>
            <li><b>Bước 2 — Tổng điểm biên bằng 3 phép <code>ƯCLN</code>:</b> Tính <code>ƯCLN(|Δx|, |Δy|)</code> trên cả 3 cạnh <code>OP, PQ, QO</code> rồi rút <code>I = S − B/2 + 1</code>!</li>
          </ol>
        `,
        hints: [
          'Tính diện tích <code>△OPQ</code> trước: bạn có thể bao ngoài bằng hình chữ nhật <code>[0..30] × [0..26]</code> (<code>780</code>) trừ phần ngoài, HOẶC dùng công thức định thức 1 dòng cho tam giác tại gốc tọa độ: <span class="m-inline">S = ½ |30 × 26 − 12 × 10|</span>!',
          'Diện tích là <span class="m-inline">S = ½ × (780 − 120) = 330</span>! Bây giờ hãy tính số đoạn nguyên trên từng cạnh bằng ƯCLN: cạnh <code>OP</code> có <code>ƯCLN(30, 12)</code>, cạnh <code>OQ</code> có <code>ƯCLN(10, 26)</code>, còn cạnh <code>PQ</code> có <code>(|30−10|, |12−26|) = (20, 14)</code>!',
          'Cộng 3 ước chung lớn nhất: <span class="m-inline">B = 6 + 2 + 2 = 10</span> điểm biên. Thay vào công thức Pick đảo <span class="m-inline">I = S − B/2 + 1</span> để chốt đáp số!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính diện tích <code>△OPQ</code> bằng định thức Dây giày):</b> Với <code>O(0,0), P(30,12), Q(10,26)</code>:</p>
          <div class="math-block">S = ${frac('1', '2')} |30 × 26 − 12 × 10| = ${frac('1', '2')} × (780 − 120) = 330</div>
          <p><b>Bước 2 (Tính số điểm nguyên trên chu vi 3 cạnh xiên):</b></p>
          <ul>
            <li>Cạnh <code>OP</code>: <span class="m-inline">ƯCLN(30, 12) = 6</span></li>
            <li>Cạnh <code>PQ</code>: <span class="m-inline">ƯCLN(|10 − 30|, |26 − 12|) = ƯCLN(20, 14) = 2</span></li>
            <li>Cạnh <code>QO</code>: <span class="m-inline">ƯCLN(10, 26) = 2</span></li>
          </ul>
          <p>Suy ra tổng số điểm nguyên nằm trên biên tam giác là <span class="m-inline">B = 6 + 2 + 2 = 10</span>.</p>
          <p><b>Bước 3 (Rút <code>I</code> từ Định lý Pick):</b></p>
          <div class="math-block">I = S − ${frac('B', '2')} + 1 = 330 − ${frac('10', '2')} + 1 = 330 − 5 + 1 = <b>326 điểm</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đóng khung chữ nhật 30×26 không cần nhớ định thức):</b> Bao tam giác <code>△OPQ</code> trong hình chữ nhật <code>[0..30] × [0..26]</code> có diện tích <code>30 × 26 = 780</code>. Phần nằm ngoài <code>△OPQ</code> gồm đúng 3 tam giác vuông ở 3 góc:<br/>
          • Dưới cạnh <code>OP</code>: <span class="m-inline">½ × 30 × 12 = 180</span>;<br/>
          • Bên trái cạnh <code>OQ</code>: <span class="m-inline">½ × 10 × 26 = 130</span>;<br/>
          • Góc trên-phải nối <code>(30,26)</code> với <code>P(30,12)</code> và <code>Q(10,26)</code>: <span class="m-inline">½ × 20 × 14 = 140</span>.<br/>
          Suy ra <span class="m-inline">S = 780 − (180 + 130 + 140) = 330</span>, kết hợp <span class="m-inline">B = 6 + 2 + 2 = 10</span> cho ngay <span class="m-inline">I = 330 − 10/2 + 1 = <b>326 điểm</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trừ nhầm hình chữ nhật góc khi đóng khung!</div>Khi hai đỉnh <code>P(30, 12)</code> và <code>Q(10, 26)</code> đã nằm ngay trên cạnh phải (<code>x = 30</code>) và cạnh trên (<code>y = 26</code>) của khung chữ nhật <code>30 × 26</code> thì phần phía ngoài cạnh <code>PQ</code> chỉ là 1 tam giác vuông duy nhất (chỉ khi một đỉnh lùi hẳn vào trong lòng khung mới phát sinh thêm hình chữ nhật nhỏ ở góc!). Dùng định thức <span class="m-inline">½|x₁y₂ − x₂y₁|</span> giúp tránh bẫy hình vẽ này 100%!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>326 điểm nguyên</b> (<code>S = 330, B = 10 ⇒ I = 330 − 5 + 1 = 326</code>).`
      }
    }
  ];

  const NEW_G8 = [
    // ========================================================================
    // 309: LỚP 8 — DẠNG 9: LOGIC HIỆP SĨ - KẺ NÓI DỐI & TỰ QUY CHIẾU
    // ========================================================================
    {
      id: 309,
      code: 'L8 • Dạng 9',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'intl',
      contestYear: 2025,
      exam: 'Australian AMC, UKMT IMC & BmMT Berkeley',
      topic: 'Dạng 9: Logic Hiệp sĩ – Kẻ nói dối & Tự quy chiếu',
      shortTitle: 'Vòng Tròn Hiệp Sĩ & Kẻ Nói Dối',
      title: 'Lớp 8 – Dạng 9 (Logic Mệnh Đề & SAT): Phản Chứng Vòng Tròn Hiệp Sĩ – Kẻ Nói Dối & Mệnh Đề Tự Quy Chiếu',
      vizId: 'g8_logiccircle',
      vizTitle: 'Bàn Tròn Logic 5 Người: Nhấp Đổi Nhãn Hiệp Sĩ (T) / Nói Dối (F) & Máy Dò Mâu Thuẫn Tức Thì',
      vizGuideHtml: 'Nhấp trực tiếp vào từng người trên bàn tròn để đổi vai <b>🛡️ Hiệp sĩ (Nói thật)</b> hoặc <b>🎭 Kẻ nói dối (Nói sai)</b> — máy dò logic sẽ chiếu sáng xanh khi cả 5 phát biểu đều tự nhất quán!',
      statementHtml: `
        <p>Trên một hòn đảo chỉ có hai tộc người: <b>Hiệp sĩ</b> (luôn luôn nói thật) và <b>Kẻ nói dối</b> (luôn luôn nói sai). Có <b><code>5</code> cư dân</b> của đảo đứng thành một vòng tròn khép kín.</p>
        <p>Lần lượt từng người một đều chỉ vào hai người đứng sát hai bên mình và nói: <i>"Cả hai người đứng cạnh tôi đều là Kẻ nói dối!"</i>.</p>
        <p><b>Câu hỏi:</b> Trên vòng tròn 5 người đó có <b>chính xác bao nhiêu Hiệp sĩ</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng Hiệp sĩ...',
      acceptedAnswers: ['2', '2 hiep si', '2 hiệp sĩ'],
      hints: [
        'Hãy dịch câu nói <i>"Cả hai người cạnh tôi đều là Kẻ nói dối"</i> sang hai chiều logic:<br/>• Nếu người nói là <b>Hiệp sĩ (T)</b> thì câu đó ĐÚNG ⇒ Cả 2 người đứng cạnh anh ta bắt buộc phải là <b>Kẻ nói dối (F)</b>!',
        'Ngược lại, nếu người nói là <b>Kẻ nói dối (F)</b> thì câu <i>"Cả hai người cạnh tôi đều là F"</i> phải SAI ⇒ Nghĩa là <b>ít nhất 1 trong 2 người cạnh anh ta phải là Hiệp sĩ (T)</b> (tức không bao giờ có 3 Kẻ nói dối <code>F – F – F</code> đứng liên tiếp nhau)!',
        'Trên vòng tròn 5 chỗ: không được có hai chữ <code>T</code> đứng cạnh nhau (nên tối đa <code>⌊5/2⌋ = 2</code> chữ <code>T</code>), đồng thời không được có ba chữ <code>F</code> đứng liên tiếp (nên không thể chỉ có 0 hay 1 chữ <code>T</code> vì sẽ còn ≥ 4 chữ <code>F</code> liền nhau!). Kết luận ngay số Hiệp sĩ!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Hai Hiệp sĩ không thể đứng cạnh nhau (cận trên), và ba Kẻ nói dối cũng không thể đứng liên tiếp nhau vì người ở giữa sẽ vô tình nói thật (cận dưới)!',
      thinkingHtml: `
        <ol>
          <li><b>Kỹ thuật dịch Mệnh đề Phủ định chuẩn De Morgan (Toán – Tin):</b> Phủ định của mệnh đề <code>"Trái = F VÀ Phải = F"</code> KHÔNG PHẢI là <code>"Cả hai đều là T"</code>, mà là <code>"Trái = T HOẶC Phải = T"</code> (ít nhất một người bên cạnh là Hiệp sĩ)!</li>
          <li><b>Kẹp hai đầu bằng Cận trên &amp; Cận dưới trên Vòng tròn:</b><br/>
            • Không có cụm <code>T – T</code> ⇒ Giữa các <code>T</code> phải có ít nhất một <code>F</code>.<br/>
            • Không có cụm <code>F – F – F</code> ⇒ Giữa hai <code>T</code> liên tiếp có <i>tối đa hai</i> chữ <code>F</code>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy phủ định sai câu nói của Kẻ nói dối!</div>Sai lầm phổ biến nhất của học sinh lớp 7–8 là nghĩ Kẻ nói dối nói ngược hoàn toàn thành <i>"Cả hai người cạnh tôi đều là Hiệp sĩ"</i> (rồi dẫn đến chuỗi <code>T–F–T–F</code> không khép được vòng lẻ 5 người và kết luận 0 Hiệp sĩ!). Nhớ kỹ: phủ định của <b>"Tất cả"</b> là <b>"Có ít nhất một người không phải"</b>!`,
      finalAnswerHtml: `Đáp số: <b>2 Hiệp sĩ</b> (Cấu hình duy nhất trên vòng tròn là <code>T – F – T – F – F</code>).`,
      mindsetHtml: `
        <p><b>Liên hệ Tin học Lý thuyết (2-SAT / Boolean Satisfiability):</b> Bài toán tìm nhãn <code>T/F</code> thỏa mãn mọi ràng buộc địa phương chính là bài toán <i>SAT</i> — nền tảng của kiểm chứng vi mạch, trình biên dịch và AI suy luận hình thức!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Kẹp cấm (TT) & (FFF) ★',
          title: 'Chặn trên và chặn dưới số Hiệp sĩ bằng hai mẫu bị cấm',
          bodyHtml: `
            <p>Gọi Hiệp sĩ là <code>T</code>, Kẻ nói dối là <code>F</code>:</p>
            <ul>
              <li><b>Luật 1 (Cấm <code>T–T</code>):</b> Nếu một người là <code>T</code>, câu nói của anh ta đúng nên cả hai người kề anh ta đều là <code>F</code>. Vậy không có hai chữ <code>T</code> nào đứng kề nhau trên vòng 5 người ⇒ Số chữ <code>T</code> nhiều nhất là <span class="m-inline">⌊5 / 2⌋ = 2</span>.</li>
              <li><b>Luật 2 (Cấm <code>F–F–F</code>):</b> Giả sử có 3 người <code>F</code> đứng liền nhau. Khi đó người <code>F</code> ở giữa có cả hai hàng xóm đều là <code>F</code>, làm câu nói của anh ta trở thành ĐÚNG (mâu thuẫn!).</li>
            </ul>
            <p>Nếu chỉ có <code>0</code> hoặc <code>1</code> chữ <code>T</code> trên vòng 5 người thì sẽ xuất hiện ít nhất <code>4</code> chữ <code>F</code> liên tiếp (vi phạm Luật 2!). Vậy bắt buộc có đúng <b>2 Hiệp sĩ</b> (mẫu <code>T – F – T – F – F</code> kiểm tra thỏa mãn cả 5 người!).</p>
          `
        },
        {
          tab: 'Cách 2: Phân hoạch Khối (TFF) và (TF)',
          title: 'Phương pháp tổng quát giải được cho vòng tròn N người bất kỳ (ví dụ N = 2026)',
          bodyHtml: `
            <p>Vì phải có ít nhất 1 chữ <code>T</code>, đọc theo chiều kim đồng hồ từ một chữ <code>T</code>: theo sau mỗi chữ <code>T</code> chỉ được phép có <b>1 chữ <code>F</code></b> (khối <code>TF</code> dài 2) hoặc <b>2 chữ <code>F</code></b> (khối <code>TFF</code> dài 3)!</p>
            <p>Gọi <code>a</code> là số khối <code>TF</code> và <code>b</code> là số khối <code>TFF</code> thì tổng độ dài vòng tròn là <span class="m-inline">2a + 3b = 5</span>. Nghiệm nguyên không âm duy nhất là <code>a = 1, b = 1</code> ⇒ Tổng số Hiệp sĩ là <span class="m-inline">a + b = 1 + 1 = <b>2</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Duyệt cây phân nhánh (SAT)',
          title: 'Gán thử vị trí #1 và lan truyền ràng buộc (Constraint Propagation)',
          bodyHtml: `
            <p>Không mất tổng quát (vì không thể cả 5 người cùng là <code>F</code> — nếu cả 5 đều là <code>F</code> thì câu nói của mỗi người đều trở thành ĐÚNG, mâu thuẫn!), chọn người #1 là <code>T</code> ⇒ #2 và #5 bắt buộc là <code>F</code>. Xét hai người còn lại #3 và #4: không thể cùng là <code>T</code> (vì <code>T</code> không thể đứng cạnh <code>T</code>), cũng không thể cùng là <code>F</code> (vì khi đó 4 người liên tiếp <code>#2–#3–#4–#5</code> đều là <code>F</code>, làm câu nói của #3 và #4 trở thành ĐÚNG, mâu thuẫn!) ⇒ Trong hai người #3, #4 có đúng 1 người là <code>T</code> và 1 người là <code>F</code>. Thử lại cấu hình <code>T – F – T – F – F</code> thấy cả 5 câu nói đều nhất quán 100% ⇒ Luôn có đúng <b>2 Hiệp sĩ</b>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (BIMC & CEMC Waterloo Beaver): 100 Tấm Thẻ Tự Quy Chiếu Xung Đột Đôi Một',
        exam: 'BIMC Quốc Tế & Waterloo Beaver',
        twistSummary: 'Nghịch lý tự quy chiếu kinh điển: 100 mệnh đề đôi một xung đột nhau chỉ cho phép tối đa 1 mệnh đề đúng, và trường hợp "0 mệnh đề đúng" tự sập bẫy bởi tấm thẻ thứ 100!',
        statementHtml: `
          <p>Trên bàn có <b><code>100</code> tấm thẻ</b> đánh số từ <code>1</code> đến <code>100</code>. Trên tấm thẻ mang số <code>k</code> (với <code>1 ≤ k ≤ 100</code>) có in dòng chữ:</p>
          <div class="math-block">"Trong 100 tấm thẻ trên bàn này, có ĐÚNG k tấm thẻ in mệnh đề SAI."</div>
          <p><b>Câu hỏi:</b> Tấm thẻ <b>duy nhất</b> trên bàn in mệnh đề <b>ĐÚNG</b> mang số mấy?</p>
        `,
        answerPlaceholder: 'Nhập số thứ tự của tấm thẻ đúng (1..100)...',
        acceptedAnswers: ['99', 'the 99', 'thẻ 99', 'so 99', 'số 99'],
        thinkingHtml: `
          <ol>
            <li><b>Đặt một ẩn duy nhất cho toàn bộ hệ thống:</b> Dù có 100 tấm thẻ, trên thực tế thực tại khách quan chỉ có <b>một con số cố định <code>F</code></b> là tổng số tấm thẻ sai trên bàn (<code>0 ≤ F ≤ 100</code>)!</li>
            <li><b>Đối chiếu <code>F</code> với nội dung từng thẻ:</b> Thẻ số <code>k</code> nói <i>"F = k"</i>. Vậy chỉ riêng thẻ có số thứ tự <code>k = F</code> là nói ĐÚNG, còn tất cả các thẻ khác đều nói SAI!</li>
          </ol>
        `,
        hints: [
          'Các tấm thẻ lần lượt khẳng định số thẻ sai trên bàn là <code>1, 2, 3, ..., 100</code>. Hai con số khác nhau không thể cùng đúng một lúc — vậy trên bàn có thể có <b>tối đa bao nhiêu tấm thẻ ĐÚNG</b>?',
          'Chỉ có thể có <b>tối đa 1 tấm thẻ ĐÚNG</b> (tức là có <code>0</code> thẻ đúng hoặc <code>1</code> thẻ đúng)! Bây giờ hãy thử kiểm tra trường hợp có <code>0</code> thẻ đúng xem điều gì xảy ra với tấm thẻ số <code>100</code>!',
          'Nếu có <code>0</code> thẻ đúng thì cả <code>100</code> thẻ đều SAI — nhưng khi đó tấm thẻ số <code>100</code> (ghi <i>"Có đúng 100 thẻ sai"</i>) lại trở thành ĐÚNG (mâu thuẫn!). Vậy bắt buộc phải có đúng <b>1 thẻ đúng</b> và bao nhiêu thẻ sai?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh có tối đa 1 thẻ đúng):</b> Vì số lượng thực tế các tấm thẻ sai trên bàn là một số tự nhiên duy nhất <code>F</code>, nên không thể có hai tấm thẻ mang hai số khác nhau <code>k₁ ≠ k₂</code> cùng nói đúng. Do đó số thẻ đúng chỉ có thể là <code>0</code> hoặc <code>1</code>.</p>
          <p><b>Bước 2 (Loại trường hợp 0 thẻ đúng):</b> Giả sử có <code>0</code> thẻ đúng ⇒ Có <code>F = 100</code> thẻ sai. Nhưng khi <code>F = 100</code> thì mệnh đề trên thẻ số <code>100</code> (<i>"Có đúng 100 tấm thẻ sai"</i>) lại hoàn toàn ĐÚNG, mâu thuẫn với giả sử 0 thẻ đúng!</p>
          <p><b>Bước 3 (Kết luận):</b> Vậy bắt buộc có đúng <code>1</code> thẻ đúng ⇒ Số thẻ sai là <span class="m-inline">F = 100 − 1 = 99</span>. Kiểm tra thấy khi <code>F = 99</code>, đúng là chỉ có duy nhất <b>tấm thẻ số 99</b> nói đúng, còn 99 tấm thẻ kia đều nói sai (tự nhất quán 100%)!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phương trình Điểm bất động Logic &amp; Đối chiếu biến thể "ÍT NHẤT k"):</b> Gọi <code>F ∈ {0..100}</code> là số thẻ sai thực tế và <code>I(1 ≤ F ≤ 100)</code> là số thẻ nói đúng (vì chỉ thẻ mang số <code>k = F</code> mới khớp!). Phương trình tự nhất quán là <span class="m-inline">F + I(1 ≤ F ≤ 100) = 100</span>: nếu <code>F = 0</code> thì <code>0 + 0 ≠ 100</code> (loại); với <code>1 ≤ F ≤ 100</code> thì <code>F + 1 = 100 ⇒ F = <b>99</b></code> (duy nhất <b>thẻ số 99</b> đúng!). <i>(Mở rộng: nếu đề đổi thành "Có ÍT NHẤT k thẻ sai" thì <code>T = 100 − T ⇒ T = 50</code> thẻ đầu đúng!)</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc nhầm câu hỏi: Hỏi "Có bao nhiêu thẻ đúng" (1) khác với "Thẻ đúng mang số mấy" (99)!</div>Luôn gạch chân từ để hỏi cuối cùng: trên bàn chỉ có <b>1</b> tấm thẻ đúng, nhưng số in trên tấm thẻ đó là số <b>99</b>!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>Thẻ số 99</b> (Có đúng 1 thẻ đúng là thẻ #99 và 99 thẻ còn lại sai).`
      },
      exam3: {
        title: 'Đề 3 (BmMT UC Berkeley 2024–2025 & AMC 10): Hàng Dài 2025 Đại Biểu Nhìn Về Bên Trái',
        exam: 'Berkeley Mini Math Tournament (BmMT) & AMC 10',
        isRecent2026: true,
        contestRegion: 'us',
        contestYear: 2025,
        twistSummary: 'Bất biến dây chuyền kỳ diệu: Dù người đứng đầu hàng là Hiệp sĩ hay Kẻ nói dối, tổng số Hiệp sĩ trong cả 2025 đại biểu luôn hội tụ về cùng một con số duy nhất!',
        statementHtml: `
          <p>Tại một hội nghị có <b><code>2025</code> đại biểu</b> xếp thành một hàng dọc từ trái sang phải (đánh số từ <code>#1</code> đến <code>#2025</code>), mỗi người là Hiệp sĩ (luôn nói thật) hoặc Kẻ nói dối (luôn nói sai).</p>
          <p>Người <code>#1</code> ngồi im không nói gì, còn tất cả <code>2024</code> người từ <code>#2</code> đến <code>#2025</code> đều lần lượt tuyên bố: <i>"Trong tất cả những người đang đứng ở bên trái tôi, số Kẻ nói dối nhiều hơn hẳn số Hiệp sĩ!"</i>.</p>
          <p><b>Câu hỏi:</b> Trong <code>2025</code> đại biểu đó có tất cả <b>bao nhiêu Hiệp sĩ</b>?</p>
        `,
        answerPlaceholder: 'Nhập tổng số Hiệp sĩ trong 2025 người...',
        acceptedAnswers: ['1012', '1012 hiep si', '1012 hiệp sĩ'],
        thinkingHtml: `
          <ol>
            <li><b>Phát hiện Quy tắc Tất định 100%:</b> Một người là Hiệp sĩ (<code>T</code>) khi và chỉ khi câu nói của họ ĐÚNG! Nghĩa là người thứ <code>i</code> là <code>T</code> ⇔ Trước mặt họ thực sự có <code>Số F &gt; Số T</code>; ngược lại nếu trước mặt có <code>Số F ≤ Số T</code> thì câu nói đó SAI nên bản thân người thứ <code>i</code> tự động phải là <code>F</code>!</li>
            <li><b>Thử nghiệm với hàng nhỏ 5–7 người cho cả 2 trường hợp của người <code>#1</code>:</b> Bạn sẽ kinh ngạc thấy bộ cân bằng tự điều chỉnh số lượng <code>T</code> và <code>F</code> sát nút nhau qua từng nhịp chẵn – lẻ!</li>
          </ol>
        `,
        hints: [
          'Nhận xét chìa khóa: Tại vị trí thứ <code>i ≥ 2</code>, nếu bên trái đang có <code>F &gt; T</code> thì mệnh đề ĐÚNG ⇒ người thứ <code>i</code> bắt buộc là <b><code>T</code></b>; còn nếu bên trái đang có <code>F ≤ T</code> thì mệnh đề SAI ⇒ người thứ <code>i</code> bắt buộc là <b><code>F</code></b>!',
          'Hãy viết thử 6 người đầu cho <b>Trường hợp 1 (Người #1 = F)</b>:<br/>• #1 = <code>F</code> ⇒ bên trái #2 có (1F, 0T: F&gt;T) nên #2 = <code>T</code> ⇒ bên trái #3 có (1F, 1T) nên #3 = <code>F</code> ⇒ #4 = <code>T</code>... Dãy tuần hoàn xen kẽ hoàn hảo <code>F, T, F, T, ..., F</code>!',
          'Kiểm tra tiếp <b>Trường hợp 2 (Người #1 = T)</b>: #1 = <code>T</code> ⇒ #2 thấy (0F, 1T) nên #2 = <code>F</code> ⇒ #3 thấy (1F, 1T) nên #3 = <code>F</code> ⇒ #4 thấy (2F, 1T) nên #4 = <code>T</code>... Hãy đếm số chữ <code>T</code> trong <code>2025</code> người ở cả hai trường hợp xem chúng có bằng nhau không!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Quy luật truy hồi tất định):</b> Tại vị trí <code>i ≥ 2</code>, mệnh đề <i>"bên trái có F &gt; T"</i> đúng khi và chỉ khi người <code>i</code> là Hiệp sĩ (<code>T</code>). Ta xét 2 khả năng của người <code>#1</code>:</p>
          <p><b>• Trường hợp 1 (<code>#1 = F</code>):</b></p>
          <ul>
            <li><code>#2</code> thấy (1F, 0T: F &gt; T đúng) ⇒ <code>#2 = T</code> (tích lũy: 1F, 1T).</li>
            <li><code>#3</code> thấy (1F, 1T: F &gt; T sai) ⇒ <code>#3 = F</code> (tích lũy: 2F, 1T).</li>
            <li>Cứ mỗi cặp chẵn–lẻ tiếp theo lặp lại y hệt: vị trí chẵn luôn là <code>T</code>, vị trí lẻ luôn là <code>F</code>. Trong <code>1..2025</code> có đúng <span class="m-inline">⌊2025 / 2⌋ = <b>1012</b></span> vị trí chẵn là Hiệp sĩ!</li>
          </ul>
          <p><b>• Trường hợp 2 (<code>#1 = T</code>):</b></p>
          <ul>
            <li><code>#2</code> thấy (0F, 1T: sai) ⇒ <code>#2 = F</code> (tích lũy: 1F, 1T).</li>
            <li>Từ mốc <code>(1F, 1T)</code> sau người <code>#2</code> trở đi, trạng thái tích lũy <b>giống hệt</b> Trường hợp 1! Do đó từ <code>#3</code> đến <code>#2025</code> lại xen kẽ <code>F, T, F, T, ..., F</code> (có 1011 chữ T ở các vị trí chẵn <code>4, 6, ..., 2024</code>), cộng thêm người <code>#1 = T</code> ban đầu cũng cho đúng <span class="m-inline">1 + 1011 = <b>1012 Hiệp sĩ</b></span>!</li>
          </ul>
          <p>Cả hai trường hợp đều cho đáp số bất biến duy nhất là <b>1012 Hiệp sĩ</b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chứng minh Bất biến theo từng cặp 2 người liên tiếp):</b> Ghép 2024 người đầu thành <code>1012</code> cặp <code>(1,2), (3,4), ..., (2023,2024)</code>. Bằng quy nạp: ngay sau mỗi cặp <code>2m</code> người, tổng tích lũy luôn cân bằng tuyệt đối <b><code>m Hiệp sĩ + m Kẻ nói dối</code></b>! Do đó sau người <code>#2024</code> chắc chắn có đúng <code>1012</code> Hiệp sĩ và <code>1012</code> Kẻ nói dối; người cuối <code>#2025</code> thấy <code>1012 F = 1012 T</code> nên là Kẻ nói dối ⇒ Tổng số Hiệp sĩ là <b>1012</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chia đôi làm tròn lên <code>1013</code> thay vì <code>1012</code>!</div>Vì <code>2025 = 2 × 1012 + 1</code> là số lẻ và sau mỗi khối chẵn <code>2k</code> người luôn có đúng <code>k</code> Hiệp sĩ và <code>k</code> Kẻ nói dối (<code>F = T</code>), nên người lẻ cuối cùng <code>#2025</code> nhìn thấy <code>1012 F = 1012 T</code> (không lớn hơn!) ⇒ Người <code>#2025</code> chắc chắn là Kẻ nói dối, nên số Hiệp sĩ là <b>1012</b> chứ không phải 1013!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>1012 Hiệp sĩ</b> (Bất biến ở cả hai trường hợp người đầu hàng).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Bài Toán Tìm "Ngôi Sao" Trong 64 Người Với Số Câu Hỏi Ít Nhất',
        exam: 'Chuyên Tin ĐHQG & Olympic Toán – Tin',
        twistSummary: 'Thuật toán loại trừ đồ thị có hướng O(N) kinh điển của Khoa học Máy tính: Mỗi câu hỏi "A có biết B không?" luôn gạch tên được chắc chắn 1 người!',
        statementHtml: `
          <p>Trong một khán phòng có <b><code>64</code> khách mời</b>. Định nghĩa một người là <b>"Ngôi sao"</b> nếu <i>tất cả 63 người còn lại đều biết người đó</i>, nhưng bản thân người đó <i>không biết bất kỳ ai</i> trong 63 người kia (khán phòng có đúng 1 Ngôi sao).</p>
          <p>Mỗi lượt, phóng viên được chỉ vào một người <code>A</code> và hỏi đúng câu: <i>"Bạn có biết người <code>B</code> kia không?"</i> (khách mời luôn trả lời thật Có hoặc Không).</p>
          <p><b>Câu hỏi:</b> Phóng viên cần hỏi <b>ít nhất bao nhiêu câu hỏi</b> để chắc chắn xác định được ai là Ngôi sao?</p>
        `,
        answerPlaceholder: 'Nhập số câu hỏi ít nhất...',
        acceptedAnswers: ['63', '63 cau', '63 câu', '63 cau hoi'],
        thinkingHtml: `
          <ol>
            <li><b>Phép màu của một câu hỏi đơn lẻ <code>Knows(A, B)</code>:</b><br/>
              • Nếu <code>A</code> trả lời <b>"CÓ"</b> (A biết B) ⇒ <code>A</code> không thể là Ngôi sao (vì Ngôi sao không biết ai!) ⇒ <b>Loại ngay <code>A</code></b>!<br/>
              • Nếu <code>A</code> trả lời <b>"KHÔNG"</b> (A không biết B) ⇒ <code>B</code> không thể là Ngôi sao (vì mọi người đều phải biết Ngôi sao!) ⇒ <b>Loại ngay <code>B</code></b>!</li>
            <li><b>Chứng minh cận dưới chặt (Adversary Argument):</b> Vì đề đã bảo đảm tồn tại sẵn 1 Ngôi sao trong 64 người, chỉ cần loại sạch <code>63</code> người không phải Ngôi sao thì người duy nhất sống sót chắc chắn là Ngôi sao! Và một câu hỏi chỉ loại được tối đa 1 người trong kịch bản đối kháng!</li>
          </ol>
        `,
        hints: [
          'Đừng đoán <code>64 × 63</code> câu và cũng đừng đoán <code>log₂(64) = 6</code> câu! Hãy phân tích xem khi hỏi <code>A</code>: <i>"Bạn có biết <code>B</code> không?"</i>, bạn loại được ai nếu câu trả lời là <b>CÓ</b>, và loại được ai nếu câu trả lời là <b>KHÔNG</b>?',
          'Nếu <b>CÓ</b> → <code>A</code> biết người khác nên <b><code>A</code> bị loại</b> khỏi danh sách ứng viên Ngôi sao. Nếu <b>KHÔNG</b> → có người không biết <code>B</code> nên <b><code>B</code> bị loại</b>! Nghĩa là <b>MỌI câu hỏi đều loại được chính xác 1 ứng viên</b>!',
          'Ban đầu có <code>64</code> ứng viên và đề bài đã cho biết chắc chắn có đúng 1 Ngôi sao trong phòng. Để loại <code>63</code> người từ 64 người xuống còn 1 người cuối cùng cần bao nhiêu câu hỏi?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thuật toán Đấu loại trực tiếp — Tốn đúng 63 câu hỏi):</b> Chọn 2 ứng viên bất kỳ <code>A, B</code> và hỏi <code>A</code> có biết <code>B</code> không:</p>
          <ul>
            <li>Nếu <b>Có</b>: loại <code>A</code>, giữ <code>B</code>;</li>
            <li>Nếu <b>Không</b>: loại <code>B</code>, giữ <code>A</code>.</li>
          </ul>
          <p>Sau mỗi câu hỏi, tập ứng viên giảm đi đúng <code>1</code> người. Lặp lại đúng <b><code>64 − 1 = 63</code> câu hỏi</b>, chỉ còn lại duy nhất 1 người chưa bị loại — vì đề đã cho tồn tại Ngôi sao (Ngôi sao không bao giờ bị loại ở bất kỳ câu hỏi nào!) nên người sống sót cuối cùng chắc chắn là Ngôi sao.</p>
          <p><b>Bước 2 (Chứng minh không thể ít hơn 63 câu hỏi — Kịch bản Đối kháng):</b> Giả sử dùng <code>≤ 62</code> câu hỏi. Xét đồ thị các cặp được hỏi: "Đối thủ" luôn trả lời sao cho người có ít lần từng xuất hiện làm đối tượng bị loại nhất bị gạch, hoặc đơn giản nhận xét một người chỉ bị chứng minh <i>không phải Ngôi sao</i> khi họ trả lời "Có" một lần hoặc bị người khác trả lời "Không" về họ một lần — mỗi câu trả lời chỉ tạo ra đúng <b>1 bằng chứng loại trừ</b> cho 1 phía (vì câu "A biết B" hoàn toàn hợp lệ với việc B là Ngôi sao, và câu "A không biết B" hoàn toàn hợp lệ với việc A là Ngôi sao!). Muốn có đủ bằng chứng loại 63 người bắt buộc phải có ít nhất <b>63 câu hỏi</b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Mở rộng trong Phỏng vấn Thuật toán khi CHƯA BIẾT phòng có Ngôi sao hay không!):</b> Nếu đề bài nói <i>"có thể KHÔNG có Ngôi sao nào"</i>, sau 63 câu hỏi tìm ra ứng viên duy nhất <code>C</code>, ta cần hỏi thêm để kiểm chứng <code>C</code> (kiểm tra <code>C</code> không biết 63 người kia và 63 người kia đều biết <code>C</code>, trừ đi những cặp đã hỏi sẵn từ vòng loại, mất tổng cộng tối đa <code>3N − 4</code> câu thay vì <span class="m-inline">N(N−1)</span> câu)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm sang Tìm kiếm Nhị phân <code>log₂(64) = 6</code> câu hỏi!</div>Tìm kiếm nhị phân chỉ dùng được khi danh sách đã có <i>quan hệ thứ tự bắc cầu</i> (như nặng hơn / lớn hơn) hoặc được gom nhóm cân chung một lượt! Còn câu hỏi <i>"A có biết B không"</i> chỉ tác động lên 2 cá nhân A, B và không hề bắc cầu nên không bao giờ chia đôi tập hợp được!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>63 câu hỏi</b> (Mỗi câu hỏi loại đúng 1 ứng viên từ 64 xuống 1).`
      }
    },

    // ========================================================================
    // 310: LỚP 8 — DẠNG 10: GẤP GIẤY ORIGAMI HÌNH HỌC & GÓC ĐA GIÁC SAO
    // ========================================================================
    {
      id: 310,
      code: 'L8 • Dạng 10',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'intl',
      contestYear: 2025,
      exam: 'UKMT IMC, Purple Comet! & CEMC Cayley',
      topic: 'Dạng 10: Gấp giấy Origami & Đa giác sao',
      shortTitle: 'Nếp Gấp Origami Hình Chữ Nhật 16×12',
      title: 'Lớp 8 – Dạng 10 (Biến Hình Đối Xứng Trục): Tính Độ Dài Nếp Gấp Origami Khi Chập Hai Đỉnh Đối Diện',
      vizId: 'g8_origami',
      vizTitle: 'Mô Phỏng Gấp Giấy Origami Tương Tác (0% → 100%): Nếp Gấp Trung Trực EF ⊥ Đường Chéo AC',
      vizGuideHtml: 'Kéo thanh trượt <b>📄 Gấp đỉnh A trùng lên đỉnh C (0% → 100%)</b> để quan sát nếp gấp <code>EF</code> chính là đường trung trực vuông góc với đường chéo <code>AC = 20 cm</code> tại trung điểm <code>M</code>!',
      statementHtml: `
        <p>Cho một tờ giấy hình chữ nhật <code>ABCD</code> có chiều dài <code>AB = 16 cm</code> và chiều rộng <code>BC = 12 cm</code>.</p>
        <p>Người ta gấp tờ giấy một lần sao cho đỉnh <code>A</code> (dưới-trái) được đặt trùng khít lên đỉnh đối diện <code>C</code> (trên-phải), tạo thành đoạn thẳng nếp gấp <b><code>EF</code></b> nối từ cạnh <code>AB</code> sang cạnh <code>CD</code>.</p>
        <p><b>Câu hỏi:</b> Độ dài đoạn nếp gấp <b><code>EF</code></b> bằng bao nhiêu <code>cm</code>?</p>
      `,
      answerPlaceholder: 'Nhập độ dài nếp gấp EF (cm)...',
      acceptedAnswers: ['15', '15 cm', '15cm'],
      hints: [
        'Định lý số 1 của mọi bài toán Gấp giấy Origami: Khi gấp điểm <code>A</code> trùng khít lên điểm <code>C</code>, đường nếp gấp <code>EF</code> chính là <b>đường trung trực của đoạn thẳng nối <code>AC</code></b> (đi qua trung điểm <code>M</code> của <code>AC</code> và vuông góc với <code>AC</code>)!',
        'Trong tam giác vuông <code>△ABC</code> (<code>AB = 16, BC = 12</code>), dùng Pythagore tính ngay đường chéo <code>AC = 20 cm</code> ⇒ Đoạn nửa đường chéo <code>AM = MC = 10 cm</code>.',
        'Nhìn tam giác vuông nhỏ <code>△AME</code> (vuông tại <code>M</code>) và tam giác vuông lớn <code>△CBA</code> (vuông tại <code>B</code>): chúng có chung góc nhọn <code>∠CAB</code> nên <b>đồng dạng với nhau</b>! Lập tỉ số <span class="m-inline">ME / BC = AM / AB</span> để tìm <code>ME</code>, rồi nhân đôi ra <code>EF = 2 · ME</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Nếp gấp <code>EF</code> là đường trung trực của đường chéo <code>AC = 20 cm</code> ⇒ Dùng cặp tam giác vuông đồng dạng <code>△AME ~ △CBA</code> để tính nửa nếp gấp <code>ME</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Bất biến Đối xứng Trục trong Gấp giấy (Origami Axiom):</b> Phép gấp giấy phẳng thực chất là <i>phép đối xứng trục qua đường nếp gấp <code>d</code></i>: mọi đoạn thẳng và góc được bảo toàn độ dài/số đo, và nếu điểm <code>A</code> biến thành <code>A'</code> thì nếp gấp <code>d</code> luôn là <b>trung trực của <code>AA'</code></b>!</li>
          <li><b>Hai con đường giải chuẩn Olympic Hình học 8:</b><br/>
            • <i>Con đường Đồng dạng (nhanh nhất):</i> <code>EF ⊥ AC</code> tạo ngay tam giác vuông <code>△AME</code> đồng dạng với <code>△CBA</code> tỉ lệ <code>3–4–5</code>!<br/>
            • <i>Con đường Đại số Pythagore (Định lý Haga):</i> Đặt <code>AE = CE = x</code> tìm cạnh hình thoi <code>AEC F</code> rồi tính đường chéo thứ hai <code>EF</code>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy tưởng nếp gấp đi qua hai đỉnh kia (<code>BD = 20 cm</code>) hoặc song song cạnh ngắn (<code>12 cm</code>)!</div>Rất nhiều bạn mới đọc đề nhầm tưởng khi gấp <code>A</code> trùng <code>C</code> thì nếp gấp chính là đường chéo thứ hai <code>BD</code>! Chỉ trên <i>hình vuông</i> hai đường chéo mới vuông góc nhau; còn trên hình chữ nhật <code>16 × 12</code>, đường chéo <code>BD</code> không vuông góc với <code>AC</code> nên gấp theo <code>BD</code> đỉnh <code>A</code> sẽ văng ra ngoài chứ không trùng <code>C</code>!`,
      finalAnswerHtml: `Đáp số: <b>EF = 15 cm</b> (<code>AC = 20 ⇒ AM = 10 ⇒ ME = 10 × 12/16 = 7.5 ⇒ EF = 15 cm</code>).`,
      mindsetHtml: `
        <p><b>Toán học Origami &amp; Thiết kế Cơ khí Vũ trụ (Miura-ori):</b> Các tấm pin mặt trời vệ tinh NASA và túi khí ô tô đều dùng hình học nếp gấp (Computational Origami) để thu gọn tấm phẳng lớn vào khoang tên lửa rồi bung mở chỉ bằng 1 chuyển động kéo!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tam giác đồng dạng ★',
          title: 'Dùng trung trực EF ⊥ AC và △AME ~ △CBA (Tỉ lệ vàng 3–4–5)',
          bodyHtml: `
            <p>Vì điểm <code>A</code> gấp trùng lên <code>C</code> qua nếp gấp <code>EF</code> nên <code>EF</code> là đường trung trực của <code>AC</code> (cắt <code>AC</code> tại trung điểm <code>M</code> và <code>EF ⊥ AC</code>).</p>
            <p>Theo Pythagore trong <code>△ABC</code>: <span class="m-inline">AC = √(16² + 12²) = 20 cm ⇒ AM = 10 cm</span>.</p>
            <p>Xét <code>△AME</code> (vuông tại <code>M</code>) và <code>△CBA</code> (vuông tại <code>B</code>) có chung góc nhọn <code>∠MAE = ∠BAC</code> nên <code>△AME ~ △CBA</code> (g.g):</p>
            <div class="math-block">${frac('ME', 'BC')} = ${frac('AM', 'AB')} &nbsp;⇒&nbsp; ME = 10 × ${frac('12', '16')} = 7.5 cm</div>
            <p>Vì <code>AB ∥ CD</code> nên <code>M</code> cũng là trung điểm của <code>EF</code> ⇒ <span class="m-inline">EF = 2 · ME = 2 × 7.5 = <b>15 cm</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Hình thoi AECF & Pythagore',
          title: 'Chứng minh tứ giác AECF là hình thoi cạnh 12.5 cm',
          bodyHtml: `
            <p>Đặt <code>AE = x</code> (<code>E ∈ AB</code>) thì sau khi gấp <code>CE = AE = x</code> và <code>BE = 16 − x</code>. Áp dụng Pythagore trong <code>△EBC</code> vuông tại <code>B</code>:</p>
            <div class="math-block">(16 − x)² + 12² = x² &nbsp;⇔&nbsp; 256 − 32x + 144 = 0 &nbsp;⇔&nbsp; 32x = 400 &nbsp;⇔&nbsp; x = 12.5 cm</div>
            <p>Tứ giác <code>AECF</code> có hai đường chéo vuông góc cắt nhau tại trung điểm mỗi đường nên là <b>hình thoi</b> cạnh <code>12.5 cm</code>, nửa đường chéo <code>AM = 10 cm</code> ⇒ Nửa đường chéo kia <span class="m-inline">ME = √(12.5² − 10²) = √(156.25 − 100) = √56.25 = 7.5 cm ⇒ EF = <b>15 cm</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Tọa độ Giải tích phẳng',
          title: 'Viết phương trình đường trung trực cho bài toán lập trình đồ họa',
          bodyHtml: `
            <p>Đặt <code>A(0,0), B(16,0), C(16,12), D(0,12)</code> ⇒ Trung điểm <code>M(8, 6)</code>, véc-tơ pháp tuyến <code>AC = (16, 12) = 4(4, 3)</code>. Đường thẳng <code>EF</code> có phương trình <span class="m-inline">4(x − 8) + 3(y − 6) = 0 ⇔ 4x + 3y = 50</span>. Cho <code>y = 0 ⇒ E(12.5, 0)</code>; cho <code>y = 12 ⇒ F(3.5, 12)</code> ⇒ <span class="m-inline">EF = √((12.5 − 3.5)² + 12²) = √(9² + 12²) = <b>15 cm</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Định Lý Haga Origami — Purple Comet! & CEMC): Gấp Góc Hình Vuông Cạnh 12 cm Chạm Trung Điểm Cạnh Trên',
        exam: 'Purple Comet! & CEMC Waterloo',
        twistSummary: 'Định lý Haga thứ nhất lừng danh của Toán học Origami: Gấp một đỉnh của hình vuông chạm vào trung điểm cạnh đối diện tự động sinh ra hàng loạt tam giác vuông tỉ lệ vàng 3–4–5!',
        statementHtml: `
          <p>Cho tờ giấy hình vuông <code>ABCD</code> cạnh <b><code>12 cm</code></b> (đỉnh <code>A</code> trên-trái, <code>D</code> trên-phải, <code>C</code> dưới-phải, <code>B</code> dưới-trái). Gọi <code>M</code> là <b>trung điểm</b> của cạnh trên <code>AD</code> (<code>AM = MD = 6 cm</code>).</p>
          <p>Người ta gấp góc dưới-phải của tờ giấy lên sao cho đỉnh <code>C</code> trùng khít vào điểm <code>M</code>; khi đó cạnh dưới của tờ giấy vắt chéo qua cắt cạnh bên trái <code>AB</code> tại điểm <code>F</code>.</p>
          <p><b>Câu hỏi:</b> Tính <b>chu vi của tam giác vuông <code>△MAF</code></b> ở góc trên-trái (theo <code>cm</code>).</p>
        `,
        answerPlaceholder: 'Nhập chu vi tam giác MAF (cm)...',
        acceptedAnswers: ['24', '24 cm', '24cm'],
        thinkingHtml: `
          <ol>
            <li><b>Bước 1 — Giải tam giác vuông góc trên-phải <code>△MDE</code> bằng ẩn <code>x</code>:</b> Gọi nếp gấp cắt cạnh phải <code>DC</code> tại <code>E</code>. Vì <code>C</code> gập lên <code>M</code> nên <code>ME = CE = x</code> và <code>DE = 12 − x</code>. Dùng Pythagore với <code>MD = 6</code> ra ngay tam giác <code>3–4–5</code>!</li>
            <li><b>Bước 2 — Góc vuông <code>∠C = 90°</code> di chuyển tới <code>M</code> tạo cặp góc phụ nhau:</b> Góc <code>∠DCB = 90°</code> khi gập lên biến thành <code>∠EMF = 90°</code> ⇒ Hai tam giác vuông hai bên <code>M</code> là <code>△MDE</code> và <code>△FAM</code> đồng dạng với nhau!</li>
          </ol>
        `,
        hints: [
          'Gọi <code>E</code> là điểm gập trên cạnh phải <code>DC</code>. Vì đỉnh <code>C</code> gập trùng vào <code>M</code> nên đoạn <code>CE</code> bằng đoạn <code>ME</code>! Đặt <code>ME = CE = x</code> thì <code>DE = 12 − x</code>. Hãy dùng Pythagore trong tam giác vuông <code>△MDE</code> (có <code>MD = 6</code>) để tìm <code>x</code>!',
          'Từ <span class="m-inline">6² + (12 − x)² = x²</span> giải ra <code>x = 7.5 cm</code>, <code>DE = 4.5 cm</code>! Nhận xét ba cạnh của <code>△MDE</code> là <code>(4.5, 6, 7.5) = 1.5 × (3, 4, 5)</code>!',
          'Vì góc vuông của tờ giấy tại <code>C</code> được gập lên trùng vào <code>M</code> nên <code>∠EMF = 90°</code> ⇒ <code>∠AMF + ∠DME = 90°</code> ⇒ <code>△MAF ~ △EDM</code>! Biết cạnh <code>AM = 6 cm</code> ứng với cạnh <code>DE = 4.5 cm</code> (tỉ lệ <code>3 : 4 : 5</code> với <code>AM = 6</code> là cạnh <code>3 × 2</code>!), hãy tìm <code>AF, MF</code> và cộng chu vi <code>△MAF</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính tam giác vuông bên phải <code>△MDE</code>):</b> Gọi nếp gấp cắt cạnh phải <code>DC</code> tại <code>E</code>. Đặt <code>CE = ME = x</code> ⇒ <code>DE = 12 − x</code>. Trong <code>△MDE</code> vuông tại <code>D</code> (<code>MD = 6 cm</code>):</p>
          <div class="math-block">6² + (12 − x)² = x² &nbsp;⇔&nbsp; 36 + 144 − 24x = 0 &nbsp;⇔&nbsp; 24x = 180 &nbsp;⇔&nbsp; x = 7.5 cm</div>
          <p>Suy ra <code>DE = 4.5 cm, MD = 6 cm, ME = 7.5 cm</code> (tỉ lệ đúng bằng <code>3 : 4 : 5</code>!).</p>
          <p><b>Bước 2 (Chuyển góc vuông qua điểm <code>M</code> sang <code>△MAF</code>):</b> Vì góc vuông tại đỉnh <code>C</code> gập trùng vào <code>M</code> nên <code>∠EMF = 90°</code>. Ta có <span class="m-inline">∠AMF = 90° − ∠DME = ∠DEM</span>, suy ra hai tam giác vuông <code>△MAF</code> và <code>△EDM</code> đồng dạng (g.g):</p>
          <div class="math-block">${frac('AM', 'DE')} = ${frac('AF', 'DM')} = ${frac('MF', 'EM')} &nbsp;⇒&nbsp; ${frac('6', '4.5')} = ${frac('AF', '6')} = ${frac('MF', '7.5')} = ${frac('4', '3')}</div>
          <p>Tính được ngay <code>AF = 8 cm</code> và <code>MF = 10 cm</code> (tam giác <code>6 – 8 – 10</code>!). Vậy chu vi <code>△MAF</code> là <span class="m-inline">6 + 8 + 10 = <b>24 cm</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Định lý Haga tổng quát — Chia ba cạnh hình vuông không cần thước đo!):</b> Trên hình vuông cạnh <code>a</code>, khi gấp góc dưới-phải chạm trung điểm cạnh trên, điểm cắt <code>F</code> trên cạnh trái <b>LUÔN LUÔN</b> chia cạnh trái tại mốc <span class="m-inline">AF = ${frac('2', '3')}a</span> (và phần dưới <span class="m-inline">BF = ${frac('1', '3')}a</span>)! Với <code>a = 12 cm</code>, ta nhẩm 1 giây ra ngay <span class="m-inline">AF = ${frac('2', '3')} × 12 = 8 cm</span>, ghép với <code>AM = 6 cm</code> cho cạnh huyền <code>10 cm</code> và chu vi <b>24 cm</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy ghép sai cặp cạnh tương ứng giữa <code>△MAF</code> và <code>△EDM</code>!</div>Nhiều bạn thấy <code>AM = 6</code> và <code>DM = 6</code> bằng nhau nên tưởng hai tam giác bằng nhau (<code>AF = 4.5</code>)! Cẩn thận: góc nhọn tại <code>M</code> của tam giác trái bằng góc nhọn tại <b><code>E</code></b> (chứ không phải tại <code>M</code>) của tam giác phải, nên cạnh kề <code>AM = 6</code> phải tương ứng với cạnh <code>DE = 4.5</code>!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>24 cm</b> (Ba cạnh của <code>△MAF</code> là <code>6 cm, 8 cm, 10 cm</code>).`
      },
      exam3: {
        title: 'Đề 3 (UKMT IMC 2024–2025 & CEMC Cayley): Tổng 7 Góc Nhọn Ở Đỉnh Ngôi Sao 7 Cánh Bất Kỳ {7/3}',
        exam: 'UKMT IMC (Anh) & CEMC Cayley',
        isRecent2026: true,
        contestRegion: 'intl',
        contestYear: 2025,
        twistSummary: 'Tuyệt kỹ "Góc quay Con Rùa" (Turtle Turning Angle) của Toán – Tin: Giải mọi ngôi sao méo mó không đều chỉ trong 10 giây bằng cách đếm số vòng tự quay quanh tâm!',
        statementHtml: `
          <p>Trên mặt phẳng có 7 điểm <span class="m-inline">A₁, A₂, A₃, A₄, A₅, A₆, A₇</span> xếp theo vòng tròn (<i>không nhất thiết cách đều nhau</i>). Người ta vẽ một ngôi sao 7 cánh nhọn dạng <code>{7/3}</code> bằng một nét gấp khúc khép kín cứ bỏ qua 2 điểm lại nối với điểm thứ 3:</p>
          <div class="math-block">A₁ → A₄ → A₇ → A₃ → A₆ → A₂ → A₅ → A₁</div>
          <p><b>Câu hỏi:</b> Tổng số đo của <b>7 góc nhọn ở 7 đỉnh</b> của ngôi sao này luôn bằng bao nhiêu độ?</p>
        `,
        answerPlaceholder: 'Nhập tổng số đo 7 góc đỉnh (độ)...',
        acceptedAnswers: ['180', '180 do', '180 độ', '180°'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao chia thành hàng chục tam giác nhỏ rất dễ rối và sai?</b> Vì 7 cánh cắt nhau tạo ra cả thất giác bên trong lẫn tầng giao điểm thứ hai!</li>
            <li><b>Tư duy Lập trình Con Rùa (Logo / Python Turtle):</b> Hãy tưởng tượng một chú rùa bò dọc theo nét vẽ ngôi sao và quay đầu tại mỗi đỉnh! Nếu góc trong đỉnh ngôi sao là <span class="m-inline">αᵢ</span>, chú rùa phải quay một góc ngoài bù với nó là <span class="m-inline">180° − αᵢ</span>! Đi hết 7 cạnh trở về đúng hướng ban đầu, chú rùa đã xoay tổng cộng mấy vòng <code>360°</code>?!</li>
          </ol>
        `,
        hints: [
          'Vì tổng 7 góc là một hằng số bất biến không phụ thuộc vào việc 7 điểm có đều hay không, bạn có thể thử xét trường hợp đặc biệt <b>7 điểm chia đều đường tròn</b> (góc nội tiếp chắn 1 cung nhỏ <code>360° / 7</code>)!',
          'Khi 7 điểm nằm trên đường tròn: mỗi góc ở đỉnh ngôi sao (ví dụ <code>∠A₅A₁A₄</code>) là một <b>góc nội tiếp</b> chắn đúng <b>1 cung đơn vị</b> <code>A₄A₅</code> giữa hai điểm kề nhau trên đường tròn!',
          'Cả 7 góc nội tiếp ở 7 đỉnh chắn rời nhau trọn vẹn cả 7 cung đơn vị ghép thành cả đường tròn <code>360°</code>! Mà số đo góc nội tiếp bằng <b>một nửa</b> số đo cung bị chắn — vậy tổng 7 góc bằng bao nhiêu độ?!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Phương pháp Góc quay Véc-tơ / Con Rùa — Đúng cho mọi ngôi sao không nội tiếp đường tròn!):</b> Cho một điểm di động đi dọc theo chu trình <code>A₁ → A₄ → A₇ → A₃ → A₆ → A₂ → A₅ → A₁</code>. Tại mỗi đỉnh thứ <code>i</code> có góc nhọn bên trong <span class="m-inline">αᵢ</span>, véc-tơ hướng đi phải xoay một góc ngoài là <span class="m-inline">180° − αᵢ</span>.</p>
          <p><b>Bước 2 (Đếm số vòng quay toàn phần):</b> Mỗi bước nối nhảy qua <code>3</code> khoảng đỉnh quanh tâm, nên sau <code>7</code> bước tổng quãng đường góc quét quanh tâm đúng bằng <b><code>3</code> vòng tròn đầy</b> (<span class="m-inline">3 × 360° = 1080°</span>):</p>
          <div class="math-block">(180° − α₁) + (180° − α₂) + ··· + (180° − α₇) = 3 × 360° = 1080°</div>
          <p>Rút ra ngay: <span class="m-inline">α₁ + α₂ + ··· + α₇ = 7 × 180° − 1080° = 1260° − 1080° = <b>180°</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng trong 3 giây bằng Góc nội tiếp đường tròn!):</b> Đặt 7 đỉnh nằm trên một đường tròn theo thứ tự <span class="m-inline">A₁..A₇</span> chia đường tròn thành 7 cung <span class="m-inline">c₁..c₇</span> (tổng <span class="m-inline">360°</span>). Góc đỉnh tại <span class="m-inline">A₁</span> tạo bởi hai dây <span class="m-inline">A₁A₄</span> và <span class="m-inline">A₁A₅</span> chắn đúng cung đơn <span class="m-inline">A₄A₅ = c₄</span> nên có số đo <span class="m-inline">½ c₄</span>! Tương tự 7 đỉnh lần lượt chắn đúng 7 cung đơn rời nhau ⇒ Tổng 7 góc = <span class="m-inline">½(c₁ + c₂ + ··· + c₇) = ½ × 360° = <b>180°</b></span>! <i>(Tổng quát cho ngôi sao <code>{n/k}</code> luôn là <code>(n − 2k) × 180°</code>!)</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm giữa hai loại ngôi sao 7 cánh: <code>{7/3}</code> (180°) và <code>{7/2}</code> (540°)!</div>Ngôi sao 7 cánh có 2 kiểu nối khác nhau:<br/>• Kiểu nhọn <b><code>{7/3}</code></b> (bước nhảy 3 đỉnh như đề bài): tổng 7 góc = <code>(7 − 2×3) × 180° = 180°</code>.<br/>• Kiểu bè <b><code>{7/2}</code></b> (bước nhảy 2 đỉnh <code>A₁→A₃→A₅...</code>): tổng 7 góc = <code>(7 − 2×2) × 180° = 540°</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>180°</b> (Công thức tổng quát ngôi sao <code>{n/k}</code>: <code>(n − 2k) × 180°</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Đếm Số Tam Giác Tù Tạo Bởi 3 Đỉnh Của Đa Giác Đều 18 Cạnh',
        exam: 'AIME, UKMT JMO & Chuyên Toán',
        twistSummary: 'Hạ chiều bài toán đếm hình học sang Tổ hợp trên Đường tròn: "Tam giác nội tiếp là tam giác tù ⇔ Cả 3 đỉnh nằm gọn trong cùng một nửa đường tròn mở (không chứa tâm O)"!',
        statementHtml: `
          <p>Cho đa giác đều <b><code>18</code> đỉnh</b> nội tiếp trong đường tròn tâm <code>O</code>. Người ta nối các bộ <code>3</code> đỉnh bất kỳ của đa giác để tạo thành các tam giác (có tất cả <span class="m-inline">C(18, 3) = 816</span> tam giác).</p>
          <p><b>Câu hỏi:</b> Trong <code>816</code> tam giác đó, có chính xác <b>bao nhiêu tam giác TÙ</b> (tam giác có một góc lớn hơn <code>90°</code>)?</p>
        `,
        answerPlaceholder: 'Nhập số lượng tam giác tù...',
        acceptedAnswers: ['504', '504 tam giac', '504 tam giác'],
        thinkingHtml: `
          <ol>
            <li><b>Tiêu chuẩn Đường tròn cho Góc tù:</b> Trong đường tròn <code>(O)</code>, góc nội tiếp <code>∠ABC &gt; 90°</code> khi và chỉ khi nó chắn cung lớn hơn nửa đường tròn — tức cả 3 đỉnh <code>A, B, C</code> nằm gọn về một phía của đường kính đi qua đỉnh đầu tiên!</li>
            <li><b>Kỹ thuật "Chốt đỉnh đầu theo chiều kim đồng hồ" chống đếm trùng 100%:</b> Mọi tam giác tù có đúng 1 góc tù (ở giữa) và 1 đỉnh "đi đầu" theo chiều kim đồng hồ mở đầu cung ngắn <code>&lt; 180°</code> chứa cả 3 đỉnh!</li>
          </ol>
        `,
        hints: [
          'Đánh số 18 đỉnh quanh đường tròn là <code>1, 2, ..., 18</code> theo chiều kim đồng hồ (đỉnh đối diện qua tâm <code>O</code> của đỉnh <code>1</code> là đỉnh <code>10</code>, chia đường tròn làm hai nửa mỗi nửa 9 khoảng cung).',
          'Một tam giác là tam giác tù khi và chỉ khi cả 3 đỉnh của nó nằm gọn trong một cung <b>nhỏ hơn nửa đường tròn</b>! Hãy cố định <b>đỉnh đầu tiên</b> của cung ngắn đó (có <code>18</code> cách chọn đỉnh đầu, ví dụ chọn đỉnh <code>1</code>).',
          'Khi đỉnh đầu của cung ngắn là đỉnh <code>1</code>, hai đỉnh còn lại bắt buộc phải được chọn từ <b><code>8</code> đỉnh tiếp theo</b> theo chiều kim đồng hồ là <code>{2, 3, 4, 5, 6, 7, 8, 9}</code> (không được chạm đỉnh đối diện <code>10</code> vì chạm <code>10</code> sẽ thành tam giác vuông!). Tính <span class="m-inline">18 × C(8, 2)</span>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Điều kiện cần và đủ của tam giác tù nội tiếp):</b> Tam giác <code>ABC</code> nội tiếp <code>(O)</code> là tam giác tù khi và chỉ khi tâm <code>O</code> nằm hẳn bên ngoài tam giác — tương đương với việc tồn tại duy nhất một đỉnh trong 3 đỉnh (gọi là <i>đỉnh gốc</i>) sao cho đi từ đỉnh gốc theo chiều kim đồng hồ chưa tới nửa vòng tròn (<code>&lt; 180°</code>) đã gặp cả hai đỉnh còn lại.</p>
          <p><b>Bước 2 (Đếm theo quy tắc nhân không lặp):</b></p>
          <ul>
            <li>Chọn đỉnh gốc: có <b><code>18</code></b> cách chọn (ví dụ đỉnh số <code>1</code>).</li>
            <li>Đỉnh đối diện qua tâm của đỉnh <code>1</code> là đỉnh <code>10</code>. Để cung chứa 3 đỉnh nhỏ hơn <code>180°</code>, hai đỉnh còn lại phải được chọn bất kỳ trong tập <b><code>8</code></b> đỉnh <code>{2, 3, 4, 5, 6, 7, 8, 9}</code> (khi đó góc ở đỉnh nằm giữa chắc chắn chắn cung <code>&gt; 180°</code> nên là góc tù!): có <span class="m-inline">${binom('8', '2')} = 28</span> cách chọn.</li>
          </ul>
          <div class="math-block">N<sub>tù</sub> = 18 × 28 = <b>504 tam giác tù</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phân loại đủ cả 816 tam giác: Vuông + Tù + Nhọn để kiểm chứng!):</b><br/>
          • <b>Tam giác vuông:</b> Cạnh huyền phải là 1 trong <code>9</code> đường kính của 18-giác; mỗi đường kính ghép với 1 trong <code>16</code> đỉnh còn lại ⇒ <span class="m-inline">9 × 16 = 144</span> tam giác vuông.<br/>
          • <b>Tam giác tù:</b> <b><code>504</code></b> tam giác (như trên, chiếm tới hơn 61% tổng số tam giác!).<br/>
          • <b>Tam giác nhọn:</b> <span class="m-inline">816 − 144 − 504 = 168</span> tam giác nhọn! <i>(Xác suất chọn ngẫu nhiên 3 đỉnh được tam giác tù là <code>504/816 = 21/34</code>, khi số đỉnh tiến ra vô cực sẽ tiến tới đúng <code>3/4 = 75%</code>!)</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy đếm sai cực kỳ phổ biến!</div><b>Bẫy 1:</b> Chọn nhầm trong <code>9</code> đỉnh <code>{2..10}</code> (<span class="m-inline">18 × C(9,2) = 648</span>) — nếu chọn trúng đỉnh <code>10</code> thì cạnh <code>1–10</code> là đường kính nên tạo thành <b>tam giác vuông</b> chứ không phải tù!<br/><b>Bẫy 2:</b> Tưởng phải chia cho 2 hoặc chia cho 3 vì sợ trùng — KHÔNG chia, vì trên một cung ngắn <code>&lt; 180°</code> chỉ có <b>duy nhất 1 đỉnh đầu tiên</b> tính theo chiều kim đồng hồ!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>504 tam giác tù</b> (Trong tổng số 816 tam giác: 144 vuông, 504 tù, 168 nhọn).`
      }
    },

    // ========================================================================
    // 311: LỚP 8 — DẠNG 11: ĐỒ THỊ GIẢI ĐẤU, CHU TRÌNH 3 & CÂY KHUNG KRUSKAL
    // ========================================================================
    {
      id: 311,
      code: 'L8 • Dạng 11',
      grade: 8,
      gradeLabel: 'Lớp 8',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      exam: 'Australian AMC, BmMT, USACO & Chuyên Tin',
      topic: 'Dạng 11: Đồ thị Giải đấu & Cây khung tối ưu',
      shortTitle: 'Đồ Thị Giải Cờ Vua Có 2 Người Bỏ Cuộc',
      title: 'Lớp 8 – Dạng 11 (Lý Thuyết Đồ Thị): Kẹp Bất Đẳng Thức Cạnh C(m, 2) Trong Giải Đấu Vòng Tròn & Cây Khung',
      vizId: 'g8_tournament',
      vizTitle: 'Đồ Thị Giải Đấu Vòng Tròn: Cụm Đầy Đủ K_m + 2 Kỳ Thủ Rút Lui (Chứng Minh Đúng 83 Ván ⇒ n = 15)',
      vizGuideHtml: 'Kéo thanh trượt chọn số kỳ thủ khỏe mạnh <code>m</code> và bật/tắt <b>ván đấu trực tiếp giữa 2 người rút lui</b> để thấy vì sao con số <code>83 ván</code> ép cứng đồng thời <code>m = 13 (n = 15)</code> VÀ hai người rút lui đã gặp nhau!',
      statementHtml: `
        <p>Một giải cờ vua thi đấu theo thể thức <b>vòng tròn một lượt</b> (mỗi cặp kỳ thủ gặp nhau tối đa 1 ván). Có <b><code>2</code> kỳ thủ bị ốm</b> nên mỗi người trong hai người này chỉ kịp thi đấu đúng <b><code>3</code> ván</b> rồi xin rút lui khỏi giải.</p>
        <p>Tất cả các kỳ thủ còn lại đều hoàn thành đầy đủ mọi ván đấu với nhau. Khi giải kết thúc, ban tổ chức thống kê có tổng cộng đúng <b><code>83</code> ván cờ</b> đã diễn ra.</p>
        <p><b>Câu hỏi:</b> Ban đầu có tất cả <b>bao nhiêu kỳ thủ</b> tham dự giải (tính cả 2 người rút lui)?</p>
      `,
      answerPlaceholder: 'Nhập tổng số kỳ thủ ban đầu...',
      acceptedAnswers: ['15', '15 ky thu', '15 kỳ thủ'],
      hints: [
        'Đừng gọi tổng số kỳ thủ là <code>n</code> trước, hãy gọi <b><code>m</code> là số kỳ thủ khỏe mạnh không bỏ cuộc</b> (khi đó đáp số cần tìm sẽ là <code>n = m + 2</code>)! Giữa <code>m</code> kỳ thủ khỏe mạnh này đã diễn ra chính xác bao nhiêu ván cờ?',
        'Giữa <code>m</code> kỳ thủ khỏe mạnh có <span class="m-inline">C(m, 2) = m(m − 1) / 2</span> ván cờ. Còn 2 kỳ thủ rút lui mỗi người đấu 3 ván: cẩn thận vì <b>chưa biết 2 người rút lui có đấu với nhau hay không</b>! Nếu họ KHÔNG đấu với nhau thì góp thêm <code>3 + 3 = 6</code> ván; nếu họ CÓ đấu với nhau 1 ván thì chỉ góp thêm <code>3 + 3 − 1 = 5</code> ván!',
        'Vậy <span class="m-inline">C(m, 2)</span> chỉ có thể bằng <code>83 − 6 = 77</code> hoặc <code>83 − 5 = 78</code>! Hãy thử giá trị <span class="m-inline">m(m − 1)/2</span> quanh mốc 78 (nhớ <span class="m-inline">13 × 12 / 2 = ?</span>) rồi cộng thêm 2 người rút lui!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Gọi <code>m</code> là số kỳ thủ đấu trọn giải (<span class="m-inline">C(m,2)</span> ván); 2 người rút lui đóng góp <code>5</code> hoặc <code>6</code> ván tùy việc họ có gặp nhau hay không ⇒ Kẹp <span class="m-inline">C(m,2) ∈ {77, 78}</span>!',
      thinkingHtml: `
        <ol>
          <li><b>Tại sao tách Đồ thị thành "Lõi đầy đủ <span class="m-inline">K<sub>m</sub></span>" + "2 Đỉnh ngoại biên"?</b> Trong Lý thuyết Đồ thị, khi có một vài đỉnh đặc biệt bậc thấp, ta luôn xóa tạm chúng đi để lộ ra đồ thị con đầy đủ <span class="m-inline">K<sub>m</sub></span> có công thức cạnh <span class="m-inline">m(m−1)/2</span> cực chặt!</li>
          <li><b>Vẻ đẹp của phép kẹp Rời rạc:</b> Khoảng cách giữa các số tam giác liên tiếp (<span class="m-inline">66, 78, 91</span>) là 12–13 đơn vị, lớn hơn hẳn độ dao động <code>{5, 6}</code> của 2 đỉnh ngoại biên, nên một phương trình có <i>2 ẩn</i> lại xác định <b>duy nhất cả hai ẩn</b>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai cái bẫy kinh điển của bài toán Giải đấu rút lui</div><b>1. Quên trường hợp 2 người bỏ cuộc đấu với nhau:</b> Ai mặc định cộng <code>3 + 3 = 6</code> sẽ giải phương trình <span class="m-inline">m(m−1)/2 + 6 = 83 ⇔ m(m−1) = 154</span> vô nghiệm nguyên rồi tưởng đề sai!<br/><b>2. Quên cộng lại 2 người bỏ cuộc:</b> Giải ra <code>m = 13</code> phải cộng trả <code>13 + 2 = 15</code> kỳ thủ ban đầu!`,
      finalAnswerHtml: `Đáp số: <b>15 kỳ thủ</b> (<code>13</code> người đấu đủ <code>78</code> ván + <code>2</code> người rút lui góp <code>5</code> ván — hai người rút lui đã đấu với nhau 1 ván!).`,
      mindsetHtml: `
        <p><b>Liên hệ Khoa học Dữ liệu &amp; Đồ thị Mạng xã hội:</b> Phân tách mạng lớn thành một lõi kết nối dày đặc (<i>Dense Clique / Core</i>) và các nút biên thưa (<i>Periphery</i>) là kỹ thuật cốt lõi trong phát hiện cộng đồng (Community Detection) và phân tích giải đấu Esports!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tách lõi K_m & Kẹp ★',
          title: 'Xét hai trường hợp cạnh nối giữa 2 người bỏ cuộc (5 hoặc 6 ván phụ)',
          bodyHtml: `
            <p>Gọi <code>m</code> là số kỳ thủ thi đấu trọn vẹn giải (tổng số kỳ thủ ban đầu là <code>n = m + 2</code>). Số ván đấu giữa <code>m</code> kỳ thủ này là <span class="m-inline">${binom('m', '2')} = ${frac('m(m − 1)', '2')}</span>.</p>
            <p>Xét 2 kỳ thủ rút lui <code>A</code> và <code>B</code> (mỗi người đấu 3 ván):</p>
            <ul>
              <li>Nếu <code>A</code> và <code>B</code> <b>không đấu với nhau</b>: số ván có mặt A hoặc B là <code>3 + 3 = 6</code> ván.</li>
              <li>Nếu <code>A</code> và <code>B</code> <b>có đấu với nhau 1 ván</b>: ván <code>A–B</code> bị tính 2 lần trong tổng bậc <code>3 + 3</code> nên số ván có mặt A hoặc B là <code>3 + 3 − 1 = 5</code> ván.</li>
            </ul>
            <p>Do đó <span class="m-inline">${frac('m(m − 1)', '2')} ∈ {83 − 6, 83 − 5} = {77, 78}</span>. Kiểm tra dãy số tam giác: <span class="m-inline">${frac('12×11','2')} = 66</span>, <span class="m-inline">${frac('13×12','2')} = 78</span>, <span class="m-inline">${frac('14×13','2')} = 91</span> ⇒ Chỉ có <b><code>m = 13</code></b> thỏa mãn (và chứng tỏ A, B đã gặp nhau 1 ván!). Vậy ban đầu có <span class="m-inline">n = 13 + 2 = <b>15 kỳ thủ</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Bất đẳng thức Kẹp trực tiếp',
          title: 'Không cần chia trường hợp — Kẹp 77 ≤ m(m−1)/2 ≤ 78',
          bodyHtml: `
            <p>Gọi <code>e ∈ {0, 1}</code> là số ván đấu giữa hai người bỏ cuộc. Phương trình tổng số cạnh của đồ thị giải đấu là:</p>
            <div class="math-block">${frac('m(m − 1)', '2')} + (6 − e) = 83 &nbsp;⇒&nbsp; 154 ≤ m(m − 1) ≤ 156</div>
            <p>Vì <span class="m-inline">12 × 11 = 132 &lt; 154</span> và <span class="m-inline">14 × 13 = 182 &gt; 156</span>, tích hai số tự nhiên liên tiếp duy nhất nằm trong <code>[154, 156]</code> là <span class="m-inline">13 × 12 = 156</span> ⇒ <code>m = 13, e = 1 ⇒ n = <b>15</b></code>.</p>
          `
        },
        {
          tab: 'Cách 3: Bổ đề Bắt tay (Tổng bậc)',
          title: 'Tính qua tổng bậc của toàn bộ n đỉnh trên đồ thị',
          bodyHtml: `
            <p>Tổng số bậc của mọi đỉnh bằng 2 lần tổng số cạnh: <span class="m-inline">∑ deg(v) = 2 × 83 = 166</span>. Hai đỉnh rút lui có bậc bằng <code>3</code> (tổng bậc = 6), nên <code>m</code> đỉnh còn lại có tổng bậc bằng <code>160</code>. Mỗi đỉnh trong <code>m</code> đỉnh này nối với <code>m − 1</code> đỉnh khỏe và tối đa 2 đỉnh rút lui, cụ thể tổng số cạnh nối sang 2 đỉnh rút lui là <code>6 − 2e ∈ {4, 6}</code> ⇒ <span class="m-inline">m(m − 1) = 160 − (6 − 2e) ∈ {154, 156} ⇒ m = 13, n = <b>15</b></span>.</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (BmMT & AMC 10): Đếm Số Bộ Ba Thắng Vòng Tròn A → B → C → A Trong Giải Đấu 7 Người',
        exam: 'BmMT UC Berkeley & AMC 10',
        twistSummary: 'Tuyệt kỹ Đếm phần bù trên Đồ thị có hướng (Định lý Kendall): Không cần vẽ đồ thị chi tiết, chỉ cần biết dãy số trận thắng của 7 người là tính ra ngay số tam giác thắng vòng tròn!',
        statementHtml: `
          <p>Một giải cầu lông gồm <b><code>7</code> vận động viên</b> thi đấu vòng tròn 1 lượt (mỗi cặp đấu đúng 1 trận và cầu lông không có kết quả hòa, tổng cộng có <span class="m-inline">C(7, 2) = 21</span> trận).</p>
          <p>Kết thúc giải, số trận thắng của 7 vận động viên lần lượt là: <b><code>5, 4, 4, 3, 2, 2, 1</code></b>.</p>
          <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu bộ 3 vận động viên <code>{X, Y, Z}</code></b> tạo thành một <b>"vòng thắng luẩn quẩn"</b> (tức là trong 3 người đó, người thứ nhất thắng người thứ hai, người thứ hai thắng người thứ ba, và người thứ ba lại thắng người thứ nhất)?</p>
        `,
        answerPlaceholder: 'Nhập số bộ ba thắng vòng tròn...',
        acceptedAnswers: ['8', '8 bo ba', '8 bộ ba'],
        thinkingHtml: `
          <ol>
            <li><b>Phân loại mọi bộ 3 đỉnh trong Đồ thị Giải đấu (Tournament Graph):</b> Xét 3 người bất kỳ, giữa họ có 3 trận đấu. Chỉ có đúng <b>2 kiểu cấu trúc</b> có thể xảy ra:<br/>
              • <i>Kiểu Bắc cầu (Không tạo vòng):</i> Có đúng <b>1 người toàn thắng cả 2 người kia</b> (số trận thắng nội bộ là <code>2 – 1 – 0</code>)!<br/>
              • <i>Kiểu Vòng tròn (3-Cycle):</i> Mỗi người thắng đúng 1 trận nội bộ (<code>1 – 1 – 1</code>)!</li>
            <li><b>Đếm phần bù siêu tốc:</b> Mỗi lần một vận động viên có <span class="m-inline">wᵢ</span> trận thắng, cứ chọn 2 nạn nhân bất kỳ trong <span class="m-inline">wᵢ</span> người bị anh ta đánh bại (<span class="m-inline">C(wᵢ, 2)</span> cách) sẽ tạo ra đúng <b>1 bộ ba kiểu Bắc cầu</b> mà anh ta đứng đầu!</li>
          </ol>
        `,
        hints: [
          'Tổng số bộ 3 vận động viên chọn từ 7 người là <span class="m-inline">C(7, 3) = 35</span> bộ ba. Đừng cố dựng bảng kết quả cụ thể! Hãy đếm <b>số bộ ba KHÔNG tạo thành vòng tròn</b> rồi lấy <code>35</code> trừ đi!',
          'Một bộ ba <code>{X, Y, Z}</code> <i>không</i> tạo thành vòng tròn khi và chỉ khi có <b>duy nhất 1 người trong bộ ba đó thắng cả 2 người còn lại</b>!',
          'Nếu một vận động viên thắng tổng cộng <code>w</code> người trong giải, anh ta làm "người thắng cả 2" cho đúng <span class="m-inline">C(w, 2)</span> bộ ba! Hãy tính tổng <span class="m-inline">C(5,2) + C(4,2) + C(4,2) + C(3,2) + C(2,2) + C(2,2) + C(1,2)</span> rồi lấy <code>35</code> trừ đi!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tổng không gian mẫu các bộ ba):</b> Có tất cả <span class="m-inline">${binom('7', '3')} = 35</span> bộ ba vận động viên.</p>
          <p><b>Bước 2 (Đếm các bộ ba Bắc cầu không tạo vòng):</b> Một bộ ba <i>không</i> tạo thành vòng thắng luẩn quẩn khi và chỉ khi có duy nhất một người trong bộ ba thắng cả hai người kia. Vận động viên thứ <code>i</code> có <span class="m-inline">wᵢ</span> trận thắng sẽ đứng đầu (thắng cả 2 người kia) trong đúng <span class="m-inline">${binom('wᵢ', '2')}</span> bộ ba. Do đó tổng số bộ ba không tạo vòng là:</p>
          <div class="math-block">${binom('5','2')} + ${binom('4','2')} + ${binom('4','2')} + ${binom('3','2')} + ${binom('2','2')} + ${binom('2','2')} + ${binom('1','2')} = 10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</div>
          <p><b>Bước 3 (Trừ phần bù):</b> Số bộ ba tạo vòng thắng khép kín là <span class="m-inline">35 − 27 = <b>8 bộ ba</b></span>! (Đáng kinh ngạc: kết quả <b>8</b> chỉ phụ thuộc vào dãy điểm số chứ không hề phụ thuộc chi tiết ai thắng ai!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm hai cách qua Cặp Thắng – Thua &amp; Cực trị AIME):</b> Trong mỗi bộ ba Bắc cầu có đúng 1 đỉnh nhận 1 thắng + 1 thua, còn trong mỗi bộ ba Vòng tròn cả 3 đỉnh đều nhận 1 thắng + 1 thua. Do đó <span class="m-inline">∑ wᵢ(6 − wᵢ) = 5·1 + 4·2 + 4·2 + 3·3 + 2·4 + 2·4 + 1·5 = 51 = 1·(#Bắc cầu) + 3·(#Vòng)</span>. Kết hợp <code>(#Bắc cầu) + (#Vòng) = 35</code> suy ra <span class="m-inline">2·(#Vòng) = 51 − 35 = 16 ⇒ #Vòng = <b>8 bộ ba</b></span>! <i>(Cực đại đạt 14 bộ ba khi cả 7 người đều thắng 3 trận)</i>.</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy sợ một bộ ba Bắc cầu bị đếm lặp 2 lần!</div>Trong một bộ ba Bắc cầu (<code>A</code> thắng cả <code>B, C</code> và <code>B</code> thắng <code>C</code>), chỉ có <b>duy nhất một mình <code>A</code></b> có 2 trận thắng nội bộ (<code>B</code> chỉ có 1, <code>C</code> có 0), nên khi tính tổng <span class="m-inline">∑ C(wᵢ, 2)</span> mỗi bộ ba Bắc cầu được đếm chính xác 1 lần, không bao giờ trùng!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>8 bộ ba</b> thắng vòng tròn (<code>35 − 27 = 8</code>).`
      },
      exam3: {
        title: 'Đề 3 (USACO, Bebras 2025 & Chuyên Tin): Cây Khung Nhỏ Nhất (Kruskal) Kết Nối 6 Trạm Máy Chủ AI',
        exam: 'USACO, Bebras 2025 & Chuyên Tin',
        isRecent2026: true,
        contestRegion: 'intl',
        contestYear: 2025,
        twistSummary: 'Đưa trực tiếp thuật toán Cây Khung Nhỏ Nhất (Minimum Spanning Tree — Kruskal) vào toán tư duy: Sắp xếp cạnh từ rẻ nhất đến đắt nhất, chọn cạnh không tạo chu trình cho đủ N − 1 = 5 cạnh!',
        statementHtml: `
          <p>Một trung tâm nghiên cứu cần lắp cáp quang kết nối liên thông <b><code>6</code> trạm máy chủ AI</b> (<code>A, B, C, D, E, F</code>) sao cho từ bất kỳ trạm nào cũng truyền dữ liệu tới được mọi trạm khác (có thể truyền qua trạm trung gian). Chi phí lắp đặt 9 tuyến cáp khả thi (tính bằng triệu USD) như sau:</p>
          <ul>
            <li><code>BC = 2</code>, &nbsp; <code>AC = 3</code>, &nbsp; <code>EF = 3</code>, &nbsp; <code>AB = 4</code>, &nbsp; <code>DE = 4</code>,</li>
            <li><code>CD = 5</code>, &nbsp; <code>BD = 6</code>, &nbsp; <code>CE = 7</code>, &nbsp; <code>DF = 8</code>.</li>
          </ul>
          <p><b>Câu hỏi:</b> Tổng chi phí lắp đặt <b>nhỏ nhất</b> để kết nối liên thông cả 6 trạm là bao nhiêu triệu USD?</p>
        `,
        answerPlaceholder: 'Nhập tổng chi phí nhỏ nhất (triệu USD)...',
        acceptedAnswers: ['17', '17 trieu', '17 triệu'],
        thinkingHtml: `
          <ol>
            <li><b>Định lý Cây (Tree Property):</b> Để nối liên thông <code>N = 6</code> đỉnh với chi phí dương nhỏ nhất, đồ thị tối ưu chắc chắn không được chứa bất kỳ vòng khép kín (chu trình) dư thừa nào — tức là một <b>Cây</b> có đúng <b><code>6 − 1 = 5</code> cạnh</b>!</li>
            <li><b>Thuật toán Tham lam Kruskal (1956):</b> Duyệt các tuyến cáp theo thứ tự chi phí tăng dần; tuyến nào nối 2 cụm chưa thông nhau thì LẤY, tuyến nào nối 2 trạm đã thông nhau sẵn (tạo vòng khép kín) thì BỎ QUA!</li>
          </ol>
        `,
        hints: [
          'Để kết nối liên thông <code>6</code> trạm mà không lãng phí cáp dư thừa, bạn cần chọn đúng <b><code>6 − 1 = 5</code> tuyến cáp</b> không tạo thành bất kỳ chu trình khép kín nào!',
          'Các tuyến cáp đã được sắp tăng dần: hãy chọn ngay 3 tuyến rẻ nhất đầu tiên là <b><code>BC = 2</code></b>, <b><code>AC = 3</code></b> và <b><code>EF = 3</code></b>. Bây giờ xét tuyến tiếp theo <b><code>AB = 4</code></b>: hai trạm <code>A</code> và <code>B</code> đã thông với nhau qua <code>C</code> chưa?',
          '<code>A</code> và <code>B</code> đã nối qua <code>A–C–B</code> nên phải <b>LOẠI bỏ <code>AB = 4</code></b> (nếu lấy sẽ tạo tam giác thừa <code>ABC</code>)! Hãy xét tiếp <code>DE = 4</code> và <code>CD = 5</code> để nối cụm <code>{A,B,C}</code> với cụm <code>{D,E,F}</code> rồi cộng 5 tuyến được chọn!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Áp dụng Thuật toán Kruskal duyệt cạnh tăng dần để chọn đủ <code>6 − 1 = 5</code> cạnh):</b></p>
          <ol>
            <li>Tuyến <b><code>BC = 2</code></b>: Chọn ✓ (Cụm: <code>{B,C}</code>).</li>
            <li>Tuyến <b><code>AC = 3</code></b>: Chọn ✓ (Nối A vào <code>{B,C} → {A,B,C}</code>).</li>
            <li>Tuyến <b><code>EF = 3</code></b>: Chọn ✓ (Cụm mới: <code>{E,F}</code>).</li>
            <li>Tuyến <code>AB = 4</code>: <b>LOẠI ✗</b> (Vì A và B đã nằm chung cụm <code>{A,B,C}</code>, lắp thêm tạo chu trình tam giác <code>ABC</code> dư thừa!).</li>
            <li>Tuyến <b><code>DE = 4</code></b>: Chọn ✓ (Nối D vào <code>{E,F} → {D,E,F}</code>).</li>
            <li>Tuyến <b><code>CD = 5</code></b>: Chọn ✓ (Cầu nối duy nhất ghép hai cụm <code>{A,B,C}</code> và <code>{D,E,F}</code> thành 1 mạng liên thông cả 6 trạm!).</li>
          </ol>
          <p><b>Bước 2 (Tổng chi phí cực tiểu):</b> <span class="m-inline">2 + 3 + 3 + 4 + 5 = <b>17 triệu USD</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chứng minh tính tối ưu tuyệt đối bằng Lát cắt — Cut Property):</b> Xét lát cắt chia 6 trạm làm hai bờ <code>S₁ = {A, B, C}</code> và <code>S₂ = {D, E, F}</code>. Mọi mạng liên thông bắt buộc phải có ít nhất 1 sợi cáp bắc qua hai bờ <code>S₁ – S₂</code>. Nhìn danh sách cạnh nối giữa <code>{A,B,C}</code> và <code>{D,E,F}</code> chỉ có <code>CD = 5, BD = 6, CE = 7</code> ⇒ Cầu nối rẻ nhất là <code>5</code>! Nội bộ <code>{A,B,C}</code> cần 2 cạnh rẻ nhất là <code>2 + 3 = 5</code>; nội bộ <code>{D,E,F}</code> cần 2 cạnh rẻ nhất là <code>3 + 4 = 7</code> ⇒ Tổng không thể nhỏ hơn <span class="m-inline">5 + 5 + 7 = <b>17</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy cộng vội 5 số nhỏ nhất trong đề (<code>2 + 3 + 3 + 4 + 4 = 16</code>)!</div>Ai không vẽ đồ thị mà chỉ nhặt 5 con số bé nhất <code>2, 3, 3, 4, 4</code> cộng lại ra <code>16</code> sẽ sai ngay lập tức: vì 5 cạnh đó tạo thành 1 tam giác <code>{A, B, C}</code> tách rời hoàn toàn khỏi nhánh <code>{D, E, F}</code> — hai nửa mạng bị đứt lìa không thể truyền dữ liệu cho nhau!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>17 triệu USD</b> (5 tuyến cáp tối ưu: <code>BC=2, AC=3, EF=3, DE=4, CD=5</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Định Lý Mantel–Turán — Số Dây Cáp Tối Đa Của Mạng 13 Máy Chủ Không Chứa Tam Giác',
        exam: 'USAJMO, AIME & Chuyên Toán – Tin',
        twistSummary: 'Định lý nền tảng mở đầu Lý thuyết Đồ thị Cực trị (Extremal Graph Theory — Mantel 1907): Đồ thị N đỉnh không chứa tam giác đạt nhiều cạnh nhất khi chia đôi thành Đồ thị hai phía đầy đủ!',
        statementHtml: `
          <p>Một mạng bảo mật gồm <b><code>13</code> máy chủ</b> được nối với nhau bằng các đường cáp trực tiếp hai chiều. Giao thức an toàn quy định <b>không được phép có bất kỳ 3 máy chủ nào đôi một nối trực tiếp với nhau</b> (tức đồ thị mạng không chứa bất kỳ tam giác <span class="m-inline">K₃</span> nào).</p>
          <p><b>Câu hỏi:</b> Mạng máy chủ đó có thể lắp đặt được <b>tối đa bao nhiêu đường cáp</b>?</p>
        `,
        answerPlaceholder: 'Nhập số đường cáp tối đa...',
        acceptedAnswers: ['42', '42 cap', '42 đường cáp', '42 dây cáp'],
        thinkingHtml: `
          <ol>
            <li><b>Đoán cấu hình cực đại trước khi chứng minh:</b> Làm sao đặt thật nhiều cạnh mà không bao giờ tạo thành tam giác? Hãy chia 13 máy chủ thành <b>2 phe (Nhóm Trái <code>A</code> và Nhóm Phải <code>B</code>)</b>, cấm nối trong nội bộ cùng phe và nối TẤT CẢ các cặp khác phe! (Đồ thị 2 phía không bao giờ có chu trình lẻ nên chắc chắn 0 tam giác!).</li>
            <li><b>Tối ưu tích <code>a × b</code> với <code>a + b = 13</code>:</b> Tích hai số tự nhiên có tổng bằng 13 lớn nhất khi hai số gần nhau nhất là <code>7 × 6 = 42</code>! Và ta chứng minh không một đồ thị nào vượt qua được <code>42</code> bằng bất đẳng thức trên cạnh kề!</li>
          </ol>
        `,
        hints: [
          'Hãy thử xây dựng một mạng 13 máy chủ không có tam giác và nhiều cáp nhất bằng cách chia 13 máy chủ thành <b>hai nhóm rời nhau</b> (Nhóm A gồm <code>a</code> máy, Nhóm B gồm <code>13 − a</code> máy) rồi nối mọi máy nhóm A với mọi máy nhóm B!',
          'Mạng hai phía đó không bao giờ có 3 máy đôi một nối nhau (vì theo Dirichlet, 3 máy bất kỳ phải có ít nhất 2 máy nằm cùng một nhóm nên không có cáp nối giữa chúng!). Với <code>a + b = 13</code>, tích số cáp <code>a × b</code> đạt lớn nhất bằng bao nhiêu?',
          'Với <code>a = 7, b = 6</code> ta được <code>7 × 6 = 42</code> cáp! Để chứng minh chặt chẽ <code>E ≤ ⌊13² / 4⌋ = 42</code> cho MỌI đồ thị không tam giác: chọn đỉnh <code>u</code> có bậc lớn nhất <code>d</code>; <code>d</code> hàng xóm của <code>u</code> không được nối với nhau một cạnh nào, nên mỗi cạnh của đồ thị phải có ít nhất 1 đầu mút nằm trong <code>13 − d</code> đỉnh còn lại ⇒ <span class="m-inline">E ≤ d(13 − d) ≤ 42</span>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh bất đẳng thức Mantel <code>E ≤ 42</code> chỉ trong 4 dòng!):</b> Gọi <code>u</code> là máy chủ có nhiều dây cáp nhất với bậc <span class="m-inline">d = deg(u)</span>, và gọi <code>S</code> là tập gồm <code>d</code> máy chủ nối trực tiếp với <code>u</code>, còn <code>R</code> là tập <code>13 − d</code> máy chủ còn lại (gồm cả <code>u</code>).</p>
          <p>Vì mạng không có tam giác nên <b>giữa hai máy bất kỳ trong <code>S</code> tuyệt đối không có dây cáp nào</b>! Suy ra mọi dây cáp của toàn mạng đều phải có ít nhất một đầu mút nằm trong tập <code>R</code>. Mà mỗi máy trong <code>R</code> có bậc tối đa là <code>d</code> (do <code>d</code> là bậc lớn nhất!), nên tổng số dây cáp không vượt quá tổng bậc của các đỉnh trong <code>R</code>:</p>
          <div class="math-block">E ≤ ∑<sub>v ∈ R</sub> deg(v) ≤ |R| × d = (13 − d) · d</div>
          <p>Vì <code>d</code> nguyên và <span class="m-inline">d + (13 − d) = 13</span> nên tích <span class="m-inline">d(13 − d) ≤ 7 × 6 = <b>42</b></span>.</p>
          <p><b>Bước 2 (Chỉ ra cấu hình đạt đúng 42 cáp):</b> Chia 13 máy chủ thành Nhóm A (<code>7</code> máy) và Nhóm B (<code>6</code> máy), nối mỗi máy Nhóm A với tất cả 6 máy Nhóm B (Đồ thị hai phía đầy đủ <span class="m-inline">K<sub>7,6</sub></span>) ⇒ Có đúng <code>7 × 6 = 42</code> dây cáp và không chứa tam giác nào!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chứng minh bằng Bất đẳng thức Cauchy–Schwarz trên cạnh <code>uv</code>):</b> Nếu hai đỉnh <code>u, v</code> có cáp nối nhau, chúng không được có bất kỳ hàng xóm chung nào ⇒ <span class="m-inline">deg(u) + deg(v) ≤ 13</span>! Cộng bất đẳng thức này trên tất cả <code>E</code> cạnh của đồ thị, vế trái mỗi đỉnh <code>u</code> xuất hiện đúng <span class="m-inline">deg(u)</span> lần: <span class="m-inline">∑ deg(u)² ≤ 13E</span>. Mặt khác theo Cauchy–Schwarz: <span class="m-inline">∑ deg(u)² ≥ (∑ deg(u))² / 13 = (2E)² / 13 = 4E² / 13</span> ⇒ <span class="m-inline">4E² / 13 ≤ 13E ⇔ E ≤ 169 / 4 = 42.25 ⇒ <b>E ≤ 42</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tưởng nối thành vòng ngũ giác hoặc cây hình sao được nhiều cạnh hơn!</div>Cây hình sao 13 đỉnh chỉ có <code>12</code> cạnh; còn ghép các chu trình 4 đỉnh rời nhau chỉ được tối đa 12–16 cạnh. Công thức Mantel tổng quát cho <code>N</code> đỉnh không tam giác luôn là <span class="m-inline">⌊N² / 4⌋</span>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>42 đường cáp</b> (Đồ thị hai phía đầy đủ <code>K₇,₆</code>: <code>⌊13² / 4⌋ = 42</code>).`
      }
    }
  ];

  const NEW_G9 = [
    // ========================================================================
    // 409: LỚP 9 — DẠNG 9: HÀM TỔNG CHỮ SỐ S(n), UKMT IMC 2024 Q25 & LEGENDRE
    // ========================================================================
    {
      id: 409,
      code: 'L9 • Dạng 9',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'vn',
      contestYear: 2025,
      exam: 'Chuyên Sư Phạm, Chuyên KHTN & UKMT IMC',
      topic: 'Dạng 9: Hàm tổng chữ số S(n), Ước số & Legendre',
      shortTitle: 'Phương Trình n + S(n) + S(S(n)) = 2025',
      title: 'Lớp 9 – Dạng 9 (Số Học Chuyên): Kỹ Thuật Chặn Khoảng & Sàng Đồng Dư mod 9 Cho Hàm Tổng Chữ Số S(n)',
      vizId: 'g9_digitsum',
      vizTitle: 'Phễu Sàng Số Học [1977 .. 2025]: Khóa Đồng Dư n ≡ 0 (mod 3) & Lọc Ra Đúng 4 Nghiệm',
      vizGuideHtml: 'Kéo thanh trượt duyệt ứng viên <code>n</code> trong cửa sổ hẹp <code>[1977..2025]</code> hoặc bật nút <b>⚡ Bật Sàng mod 3</b> để thấy chỉ các bội của 3 mới có cơ hội và lọc ra chính xác 4 nghiệm <code>1989, 1995, 2007, 2013</code>!',
      statementHtml: `
        <p>Với mỗi số nguyên dương <code>m</code>, ký hiệu <b><code>S(m)</code></b> là tổng các chữ số trong biểu diễn thập phân của <code>m</code> (ví dụ <code>S(2025) = 9</code>).</p>
        <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu số nguyên dương <code>n</code></b> thỏa mãn phương trình:</p>
        <div class="math-block">n + S(n) + S(S(n)) = 2025</div>
      `,
      answerPlaceholder: 'Nhập số lượng nghiệm nguyên dương n...',
      acceptedAnswers: ['4', '4 so', '4 số', '4 nghiem', '4 nghiệm'],
      hints: [
        'Hàm <code>S(n)</code> rất nhỏ so với <code>n</code>! Vì <code>n &lt; 2025</code> nên tổng chữ số lớn nhất có thể có dưới 2025 là của số <code>1999</code>: <code>S(n) ≤ 1 + 9 + 9 + 9 = 28</code> (và với <code>m ≤ 28</code> thì <code>S(m) ≤ S(28) = 10</code>, hoặc tối đa của <code>19</code> là <code>10</code> — cẩn thận: <code>S(29)=11</code> nhưng <code>S(n) ≤ 28</code> nên <code>S(S(n)) ≤ S(19) = 10</code>)! Từ đó hãy kẹp chặt khoảng giá trị của <code>n</code>!',
        'Ta có <span class="m-inline">2025 − 28 − 10 = 1987 ≤ n ≤ 2025</span>! Khoảng thử chỉ còn chưa tới 40 số! Bây giờ dùng <b>Vũ khí Đồng dư mod 9</b> để cắt đi 2/3 số ứng viên ngay lập tức: nhớ rằng mọi số đều đồng dư với tổng chữ số của nó theo <code>mod 9</code> (<span class="m-inline">S(S(n)) ≡ S(n) ≡ n (mod 9)</span>)!',
        'Theo <code>mod 9</code>: vế trái <span class="m-inline">n + S(n) + S(S(n)) ≡ 3n (mod 9)</span>, còn vế phải <span class="m-inline">2025 ≡ 0 (mod 9)</span> ⇒ <span class="m-inline">3n ≡ 0 (mod 9) ⇔ n ⋮ 3</span>! Hãy kiểm tra các số chia hết cho 3 từ <code>1989</code> đến <code>2022</code> (chỉ có đúng 12 số!) để đếm đủ không sót nghiệm nào!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Chặn <code>S(n) ≤ 28, S(S(n)) ≤ 10 ⇒ 1987 ≤ n ≤ 2025</code>, rồi dùng bất biến <code>n + S(n) + S(S(n)) ≡ 3n ≡ 2025 ≡ 0 (mod 9) ⇒ n ⋮ 3</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Hai định lý nền tảng của mọi bài toán Hàm tổng chữ số <code>S(n)</code> trong đề Chuyên Sư Phạm / Chuyên KHTN:</b><br/>
            • <i>Định lý 1 (Bất biến đồng dư mod 9):</i> <span class="m-inline">S(m) ≡ m (mod 9)</span> với mọi <span class="m-inline">m ∈ ℕ*</span>.<br/>
            • <i>Định lý 2 (Chặn biên logarit):</i> Nếu <span class="m-inline">n &lt; 2025</span> thì <span class="m-inline">S(n) ≤ S(1999) = 28</span>, và với mọi <span class="m-inline">k ≤ 28</span> thì <span class="m-inline">S(k) ≤ S(19) = 10</span>!</li>
          <li><b>Chiến thuật kiểm tra không bao giờ sót nghiệm:</b> Tách thành hai khúc thập phân nhỏ <code>1989..1998</code> (4 số chia hết cho 3) và <code>2001..2022</code> (8 số chia hết cho 3) — trên mỗi khúc chữ số hàng trăm cố định nên <code>n + S(n)</code> tăng rất đều!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai cái bẫy làm học sinh giỏi đánh rơi điểm 10!</div><b>1. Rút gọn đồng dư sai:</b> Từ <span class="m-inline">3n ≡ 0 (mod 9)</span> nhiều bạn suy bừa ra <span class="m-inline">n ≡ 0 (mod 9)</span> nên bỏ sót hai nghiệm chia hết cho 3 nhưng không chia hết cho 9 là <b><code>1995</code></b> và <b><code>2013</code></b>! Nhớ kỹ: chia cả hai vế và mô-đun cho <code>ƯCLN(3, 9) = 3</code> thì <span class="m-inline">n ≡ 0 (mod 3)</span>!<br/><b>2. Thử thiếu biên dưới <code>1989</code>:</b> Nếu chặn quá rộng hoặc nhẩm sai đầu 198x sẽ bỏ sót nghiệm nhỏ nhất <b><code>1989</code></b> (<code>1989 + 27 + 9 = 2025</code>)!`,
      finalAnswerHtml: `Đáp số: <b>4 nghiệm</b> (<code>n ∈ {1989, 1995, 2007, 2013}</code>).`,
      mindsetHtml: `
        <p><b>Liên hệ Toán – Tin (Checksum &amp; Digital Root):</b> Phép lặp <span class="m-inline">S(S(...S(n)))</span> cho tới khi còn 1 chữ số được gọi là <i>Căn số học (Digital Root)</i>, tính trong <code>O(1)</code> bằng công thức <code>1 + (n − 1) % 9</code> và được ứng dụng trong thuật toán kiểm tra mã thẻ ngân hàng Luhn / ISBN!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Chặn biên & Sàng mod 3 ★',
          title: 'Thu hẹp về 12 ứng viên chia hết cho 3 trong đoạn [1987, 2024]',
          bodyHtml: `
            <p><b>1. Chặn khoảng của <code>n</code>:</b> Hiển nhiên <code>n &lt; 2025</code>. Trong các số nguyên dương nhỏ hơn 2025, số có tổng chữ số lớn nhất là <code>1999</code> với <code>S(1999) = 28</code> ⇒ <span class="m-inline">S(n) ≤ 28</span>. Với mọi số tự nhiên <code>m ≤ 28</code>, tổng chữ số lớn nhất đạt tại <code>m = 19</code> hoặc <code>28</code> là <span class="m-inline">S(m) ≤ 10</span>. Do đó:</p>
            <div class="math-block">n = 2025 − S(n) − S(S(n)) ≥ 2025 − 28 − 10 = 1987</div>
            <p><b>2. Sàng đồng dư <code>mod 9</code>:</b> Vì <span class="m-inline">S(x) ≡ x (mod 9)</span> nên <span class="m-inline">n + S(n) + S(S(n)) ≡ 3n (mod 9)</span>. Mà <span class="m-inline">2025 = 9 × 225 ≡ 0 (mod 9)</span> ⇒ <span class="m-inline">3n ≡ 0 (mod 9) ⇔ n ⋮ 3</span>.</p>
            <p><b>3. Kiểm tra các bội của 3 trong <code>[1987, 2024]</code>:</b></p>
            <ul>
              <li><i>Nhánh <code>1989..1998</code>:</i> <code>1989 → 1989+27+9 = 2025</code> (<b>Nhận ✓</b>); <code>1992 → 1992+21+3 = 2016</code>; <code>1995 → 1995+24+6 = 2025</code> (<b>Nhận ✓</b>); <code>1998 → 1998+27+9 = 2034</code>.</li>
              <li><i>Nhánh <code>2001..2022</code>:</i> Với <code>n = 2000 + k</code> (<code>0 &lt; k ≤ 24</code>): <code>2001 → 2007</code>; <code>2004 → 2016</code>; <code>2007 → 2007+9+9 = 2025</code> (<b>Nhận ✓</b>); <code>2010 → 2010+3+3 = 2016</code>; <code>2013 → 2013+6+6 = 2025</code> (<b>Nhận ✓</b>); <code>2016 → 2016+9+9 = 2034</code>; mọi <code>n ≥ 2019</code> đã có <code>n + S(n) &gt; 2025</code>.</li>
            </ul>
            <p>Vậy phương trình có chính xác <b>4 nghiệm</b>: <code>1989, 1995, 2007, 2013</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Phân tích theo giá trị S(n)',
          title: 'Đặt k = S(n) ∈ [1..28] chia hết cho 3 để không cần thử nhiều số n',
          bodyHtml: `
            <p>Vì <code>n ⋮ 3</code> nên <code>k = S(n)</code> cũng phải chia hết cho <code>3</code> và <code>3 ≤ k ≤ 27</code> (chỉ có 9 giá trị của <code>k</code>!). Với mỗi <code>k ∈ {3, 6, 9, 12, 15, 18, 21, 24, 27}</code>, ta tính ngay ứng viên duy nhất <span class="m-inline">n = 2025 − k − S(k)</span> rồi kiểm tra ngược lại xem <span class="m-inline">S(n)</span> có đúng bằng <code>k</code> hay không:</p>
            <ul>
              <li><code>k = 6 ⇒ n = 2025 − 6 − 6 = 2013</code>, kiểm tra <code>S(2013) = 6 ✓</code>!</li>
              <li><code>k = 9 ⇒ n = 2025 − 9 − 9 = 2007</code>, kiểm tra <code>S(2007) = 9 ✓</code>!</li>
              <li><code>k = 24 ⇒ n = 2025 − 24 − 6 = 1995</code>, kiểm tra <code>S(1995) = 24 ✓</code>!</li>
              <li><code>k = 27 ⇒ n = 2025 − 27 − 9 = 1989</code>, kiểm tra <code>S(1989) = 27 ✓</code>!</li>
            </ul>
            <p>(5 giá trị <code>k</code> còn lại là <code>3, 12, 15, 18, 21</code> cho <code>n = 2019, 2010, 2004, 1998, 2001</code> đều không khớp <code>S(n) = k</code>). Cách này nhanh gấp đôi và tuyệt đối không thể sót nghiệm!</p>
          `
        },
        {
          tab: 'Cách 3: Chứng minh Vô nghiệm khi đổi vế phải!',
          title: 'Dấu hiệu nhận biết ngay phương trình vô nghiệm trong 3 giây',
          bodyHtml: `
            <p>Nhờ bất biến <span class="m-inline">n + S(n) + S(S(n)) ≡ 3n (mod 9) ∈ {0, 3, 6}</span>, vế trái <b>LUÔN CHIA HẾT CHO 3</b> với mọi <code>n</code>! Do đó nếu đề thi đổi số <code>2025</code> thành <code>2026</code> (chia 3 dư 1) hoặc <code>2024</code> (chia 3 dư 2), bạn chứng minh phương trình <b>VÔ NGHIỆM</b> chỉ trong đúng 2 dòng!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (UKMT IMC 2024 • Câu 25 Cuối Đề Quốc Gia Anh): Tỉ Lệ Phần Trăm Nghịch Đảo Đồng Xu Vàng – Bạc',
        exam: 'UKMT IMC 2024 • Question 25 (Vương Quốc Anh)',
        twistSummary: 'Câu 25 cuối đề thi Toán Trung cấp Vương quốc Anh (UKMT IMC 2024): Biến bài toán phần trăm tưởng chừng thiếu dữ kiện thành đếm ước dương nhỏ hơn 100 của 10.000 = 2⁴ × 5⁴!',
        statementHtml: `
          <p><b>[Đề thi chính thức UKMT Intermediate Mathematical Challenge 2024 • Câu 25]:</b></p>
          <p>Một đồng xu Vàng có giá trị <b>cao hơn <code>x%</code></b> so với một đồng xu Bạc. Ngược lại, đồng xu Bạc đó có giá trị <b>thấp hơn <code>y%</code></b> so với đồng xu Vàng.</p>
          <p>Biết rằng cả <code>x</code> và <code>y</code> đều là các <b>số nguyên dương</b>. Hỏi có tất cả <b>bao nhiêu giá trị có thể có của <code>x</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập số lượng giá trị nguyên dương của x...',
        acceptedAnswers: ['12', '12 gia tri', '12 giá trị'],
        thinkingHtml: `
          <ol>
            <li><b>Thiết lập liên hệ nghịch đảo phần trăm:</b> Gọi giá trị xu Vàng là <code>G</code>, xu Bạc là <code>S</code>. Ta có <span class="m-inline">G = S(1 + x/100)</span> và <span class="m-inline">S = G(1 − y/100)</span>. Nhân hai vế triệt tiêu <code>G · S</code> thu được đẳng thức đẹp: <span class="m-inline">(100 + x)(100 − y) = 10000</span>!</li>
            <li><b>Tư duy Ghép cặp Đối xứng Ước số (Không cần liệt kê thủ công!):</b> Số <span class="m-inline">10000 = 2⁴ × 5⁴</span> có <span class="m-inline">(4+1)(4+1) = 25</span> ước dương. Bỏ ước ở tâm <span class="m-inline">√10000 = 100</span> (ứng với <code>x = y = 0</code> bị loại), <code>24</code> ước còn lại chia thành đúng <b>12 cặp</b> <code>(100 − y, 100 + x)</code>!</li>
          </ol>
        `,
        hints: [
          'Gọi giá trị đồng xu Vàng là <code>G</code> và đồng xu Bạc là <code>S</code>. Dịch hai dữ kiện phần trăm sang phân số: <span class="m-inline">G / S = (100 + x) / 100</span> và <span class="m-inline">S / G = (100 − y) / 100</span>!',
          'Nhân hai phân số nghịch đảo đó với nhau: <span class="m-inline">(G/S) × (S/G) = 1</span> ⇒ <span class="m-inline">(100 + x)(100 − y) = 100² = 10000</span>! Vì <code>x, y</code> là các số nguyên dương và <code>S &gt; 0</code> nên <code>y &lt; 100</code> ⇒ <code>d = 100 − y</code> là ước nguyên dương của <code>10000</code> thỏa mãn <code>1 ≤ d ≤ 99</code>!',
          'Phân tích <span class="m-inline">10000 = 10⁴ = 2⁴ × 5⁴</span> có tất cả <span class="m-inline">(4 + 1)(4 + 1) = 25</span> ước dương! Trong 25 ước đó có 1 ước bằng <code>100</code>, còn lại 24 ước phân bố đối xứng qua <code>100</code> như thế nào?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Đưa về tích hai nhân tử bằng <code>10000</code>):</b> Gọi giá trị đồng xu Vàng và Bạc là <code>G, S &gt; 0</code>. Theo đề bài:</p>
          <div class="math-block">G = S · ${frac('100 + x', '100')} &nbsp;&nbsp;và&nbsp;&nbsp; S = G · ${frac('100 − y', '100')}</div>
          <p>Nhân vế theo vế và chia cho <code>G · S &gt; 0</code>, ta thu được:</p>
          <div class="math-block">(100 + x)(100 − y) = 10000 = 2⁴ × 5⁴</div>
          <p><b>Bước 2 (Đếm nghiệm bằng tính đối xứng ước số):</b> Vì <code>x, y</code> nguyên dương và <span class="m-inline">100 − y = 100S/G &gt; 0</span> nên đặt <span class="m-inline">d = 100 − y</span> thì <code>d</code> là ước nguyên dương của <code>10000</code> thỏa mãn <code>1 ≤ d &lt; 100</code>. Ngược lại, với mọi ước <code>d</code> của <code>10000</code> mà <code>1 ≤ d &lt; 100</code>, ta đều có <span class="m-inline">y = 100 − d ∈ [1..99]</span> và <span class="m-inline">x = ${frac('10000', 'd')} − 100 &gt; 0</span> là các số nguyên dương duy nhất!</p>
          <p>Số <code>10000 = 2⁴ × 5⁴</code> có tổng cộng <span class="m-inline">(4 + 1)(4 + 1) = 25</span> ước dương. Trừ đi ước chính phương ở giữa là <code>100</code>, còn <code>24</code> ước ghép thành 12 cặp <code>(d, 10000/d)</code> trong đó mỗi cặp có đúng 1 ước nhỏ hơn 100 ⇒ Có chính xác <b>12 giá trị</b> của <code>x</code>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Liệt kê trực tiếp 12 ước nhỏ hơn 100 để kiểm chứng tường minh):</b> Mọi ước của <span class="m-inline">2⁴ × 5⁴</span> nhỏ hơn 100 gồm:<br/>
          <code>d ∈ {1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80}</code> (đúng <b>12</b> ước!).<br/>
          Ví dụ: với <code>d = 80</code> (<code>y = 20%</code>) thì <code>100 + x = 125 ⇒ x = 25%</code> (Vàng hơn Bạc 25%, Bạc kém Vàng 20% — cặp phần trăm kinh điển trong kinh tế!); với <code>d = 50</code> (<code>y = 50%</code>) thì <code>x = 100%</code>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy chết người của câu 25 UKMT IMC!</div><b>Bẫy 1:</b> Tưởng <code>x</code> cũng phải nhỏ hơn hoặc bằng <code>100</code>! Không hề — một đồng xu Vàng hoàn toàn có thể đắt hơn đồng xu Bạc <code>9900%</code> (gấp 100 lần, ứng với <code>d = 1, y = 99%</code>)! Chỉ có phần trăm giảm <code>y%</code> mới bị chặn dưới <code>100%</code>!<br/><b>Bẫy 2:</b> Quên trừ ước <code>d = 100</code> (ứng với <code>x = 0, y = 0</code> không phải số nguyên dương!).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>12 giá trị</b> của <code>x</code> (Ứng với 12 ước dương nhỏ hơn 100 của <code>10000</code>).`
      },
      exam3: {
        title: 'Đề 3 (Đề Thi Chính Thức Chuyên Toán Sư Phạm Hà Nội 2025 • Câu 5): Phương Trình Mũ Nguyên Tố pˣ + y⁴ = 64',
        exam: 'Đề Chuyên Toán ĐHSP Hà Nội 2025 (Câu 5)',
        isRecent2026: true,
        contestRegion: 'vn',
        contestYear: 2025,
        twistSummary: 'Câu số học trong đề thi thật vào lớp 10 Chuyên Đại học Sư Phạm Hà Nội năm 2025: Dùng tốc độ tăng cực nhanh của lũy thừa bậc bốn y⁴ ≤ 64 để thu gọn miền thử về đúng 3 giá trị {0, 1, 2}!',
        statementHtml: `
          <p><b>[Đề thi chính thức vào lớp 10 THPT Chuyên Đại học Sư Phạm Hà Nội năm 2025]:</b></p>
          <p>Tìm bộ số gồm các số tự nhiên <code>x, y</code> và số nguyên tố <code>p</code> thỏa mãn phương trình:</p>
          <div class="math-block">p<sup>x</sup> + y⁴ = 64</div>
          <p><b>Câu hỏi:</b> Tính tổng <b><code>x + y + p</code></b> của bộ nghiệm tìm được.</p>
        `,
        answerPlaceholder: 'Nhập tổng x + y + p...',
        acceptedAnswers: ['8', '(6,0,2)'],
        thinkingHtml: `
          <ol>
            <li><b>Nhìn vào số hạng tăng nhanh nhất để chặn miền (Bounding):</b> Trong ba biến <code>(x, y, p)</code>, biến <code>y</code> mang số mũ bậc bốn <span class="m-inline">y⁴</span> và bị chặn trên bởi <code>64</code>! Vì <span class="m-inline">3⁴ = 81 &gt; 64</span> nên <code>y</code> chỉ có thể thuộc tập tí hon <b><code>{0, 1, 2}</code></b>!</li>
            <li><b>Tiêu chuẩn Lũy thừa của một số nguyên tố:</b> Với mỗi <code>y ∈ {0, 1, 2}</code>, hiệu <span class="m-inline">64 − y⁴</span> phải phân tích ra thừa số nguyên tố chỉ chứa <b>đúng một ước nguyên tố duy nhất</b> (hoặc bằng <code>1</code> khi <code>x = 0</code>)!</li>
          </ol>
        `,
        hints: [
          'Vì <code>p</code> là số nguyên tố (<code>p ≥ 2</code>) và <code>x</code> là số tự nhiên nên <span class="m-inline">p<sup>x</sup> ≥ 1</span> ⇒ <span class="m-inline">y⁴ = 64 − p<sup>x</sup> ≤ 63</span>! Với <code>y</code> là số tự nhiên (<span class="m-inline">y ≥ 0</span>), những giá trị nào của <code>y</code> có <span class="m-inline">y⁴ ≤ 63</span>?',
          'Vì <span class="m-inline">0⁴ = 0, 1⁴ = 1, 2⁴ = 16</span> còn <span class="m-inline">3⁴ = 81 &gt; 63</span>, nên chỉ có đúng 3 trường hợp: <b><code>y = 0</code></b>, <b><code>y = 1</code></b> hoặc <b><code>y = 2</code></b>!',
          'Thay lần lượt 3 giá trị của <code>y</code> để tính <span class="m-inline">p<sup>x</sup> = 64 − y⁴</span> (thu được <code>64, 63, 48</code>). Kiểm tra xem số nào là lũy thừa của một số nguyên tố duy nhất <code>p</code> rồi tính <code>x + y + p</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chặn miền giá trị của <code>y</code>):</b> Vì <code>p</code> nguyên tố và <span class="m-inline">x ∈ ℕ</span> nên <span class="m-inline">p<sup>x</sup> ≥ 1 ⇒ y⁴ = 64 − p<sup>x</sup> ≤ 63</span>. Do <span class="m-inline">y ∈ ℕ</span> và <span class="m-inline">3⁴ = 81 &gt; 63</span> nên <span class="m-inline">y ∈ {0, 1, 2}</span>.</p>
          <p><b>Bước 2 (Xét từng trường hợp của <code>y</code>):</b></p>
          <ul>
            <li><b>Với <code>y = 0</code>:</b> <span class="m-inline">p<sup>x</sup> = 64 = 2⁶</span>. Vì <code>p</code> là số nguyên tố nên nghiệm duy nhất là <b><code>p = 2, x = 6</code></b> (thỏa mãn!).</li>
            <li><b>Với <code>y = 1</code>:</b> <span class="m-inline">p<sup>x</sup> = 64 − 1 = 63 = 3² × 7</span> (chứa hai ước nguyên tố khác nhau là 3 và 7 nên không thể là lũy thừa của một số nguyên tố <code>p</code> ⇒ Loại!).</li>
            <li><b>Với <code>y = 2</code>:</b> <span class="m-inline">p<sup>x</sup> = 64 − 16 = 48 = 2⁴ × 3</span> (chứa cả ước nguyên tố 2 và 3 ⇒ Loại!).</li>
          </ul>
          <p><b>Bước 3 (Kết luận):</b> Bộ nghiệm duy nhất là <code>(x, y, p) = (6, 0, 2)</code> ⇒ Tổng <span class="m-inline">x + y + p = 6 + 0 + 2 = <b>8</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phân tích nhân tử Hiệu hai bình phương khi <code>x</code> chẵn — Mở rộng khi hằng số lớn!):</b> Nếu vế phải không nhỏ như 64 mà lớn (ví dụ <span class="m-inline">p<sup>x</sup> + y⁴ = 2²⁰</span>), với <code>y &gt; 0</code> ta xét tính chẵn lẻ và đồng dư <code>mod 3, mod 5</code> hoặc chuyển vế <span class="m-inline">p<sup>x</sup> = (8 − y²)(8 + y²)</span>! Khi một tích bằng <span class="m-inline">p<sup>x</sup></span> thì cả hai nhân tử <span class="m-inline">8 − y²</span> và <span class="m-inline">8 + y²</span> đều phải là lũy thừa của cùng số nguyên tố <code>p</code>, mà tổng hai nhân tử là <span class="m-inline">16 = 2⁴</span> nên nếu <code>y &gt; 0</code> bắt buộc <code>p = 2</code> ⇒ <span class="m-inline">8 + y²</span> là lũy thừa của 2 lớn hơn 8 và nhỏ hơn 16 (vô lý vì giữa 8 và 16 không có lũy thừa nào của 2!) ⇒ Lập tức suy ra <code>y = 0</code> không cần thử từng số!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai lỗi trừ điểm tự luận trong kỳ thi Chuyên Sư Phạm 2025!</div><b>1. Quên trường hợp <code>y = 0</code>:</b> Trong chương trình Việt Nam, tập <i>"số tự nhiên"</i> là <span class="m-inline">ℕ = {0, 1, 2, ...}</span> có chứa số <b><code>0</code></b>! Ai nhầm sang số nguyên dương (<span class="m-inline">y ≥ 1</span>) sẽ kết luận phương trình vô nghiệm và mất sạch điểm câu này!<br/><b>2. Quên kiểm tra khả năng <code>x = 0</code>:</b> Nếu <code>y⁴ = 63</code> có nghiệm nguyên thì <code>p⁰ = 1</code> sẽ sinh ra vô số số nguyên tố <code>p</code>! Ở đây <code>63</code> không phải lũy thừa bậc 4 nên <span class="m-inline">p<sup>x</sup> &gt; 1 ⇒ x ≥ 1</span> an toàn.`,
        finalAnswerHtml: `Đáp số Đề 3: <b>8</b> (Nghiệm duy nhất: <code>x = 6, y = 0, p = 2 ⇒ x + y + p = 8</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Định Lý Legendre — Đếm Số Chữ Số 0 Tận Cùng Của 2025 Giai Thừa (2025!)',
        exam: 'AIME, Chuyên KHTN & Chuyên Tin',
        twistSummary: 'Định lý Legendre v_p(n!) nền tảng của Số học Olympic & Lập trình thi đấu: Đếm lũy thừa của 5 ẩn trong 2025! qua các tầng 5¹, 5², 5³, 5⁴!',
        statementHtml: `
          <p>Cho tích giai thừa khổng lồ <span class="m-inline">N = 2025! = 1 × 2 × 3 × ··· × 2025</span> (một con số dài tới gần 5.820 chữ số!).</p>
          <p><b>Câu hỏi:</b> Khi viết đầy đủ số <code>2025!</code> trong hệ thập phân, ở tận cùng bên phải của nó có <b>bao nhiêu chữ số <code>0</code> đứng liên tiếp nhau</b>?</p>
        `,
        answerPlaceholder: 'Nhập số chữ số 0 tận cùng của 2025!...',
        acceptedAnswers: ['505', '505 chu so 0', '505 chữ số 0'],
        thinkingHtml: `
          <ol>
            <li><b>Mỗi chữ số <code>0</code> tận cùng sinh ra từ đâu?</b> Từ một thừa số <code>10 = 2 × 5</code>! Trong tích <code>1 × 2 × ··· × 2025</code>, số mũ của thừa số nguyên tố <code>2</code> luôn dồi dào gấp hơn 3 lần số mũ của thừa số nguyên tố <code>5</code>, nên số chữ số 0 tận cùng chính bằng <b>số mũ cao nhất của <code>5</code> trong phân tích nguyên tố của <code>2025!</code></b> (ký hiệu <span class="m-inline">v₅(2025!)</span>)!</li>
            <li><b>Công thức chồng tầng Legendre (1808):</b> Cứ mỗi bội của <code>5</code> đóng góp 1 thừa số 5; các bội của <code>25 = 5²</code> đóng góp <i>thêm 1</i> thừa số 5 thứ hai; bội của <code>125 = 5³</code> đóng góp thêm 1 thừa số 5 thứ ba; bội của <code>625 = 5⁴</code> đóng góp thêm 1 thừa số 5 thứ tư!</li>
          </ol>
        `,
        hints: [
          'Mỗi chữ số <code>0</code> ở tận cùng tương ứng với một cặp thừa số <code>2 × 5 = 10</code>. Vì thừa số chẵn (chứa <code>2</code>) có quá nhiều nên nút cổ chai quyết định số chữ số 0 chính là tổng số thừa số nguyên tố <b><code>5</code></b> xuất hiện trong tích <code>1 × 2 × ··· × 2025</code>!',
          'Nếu chỉ lấy <code>2025 ÷ 5 = 405</code> là chưa đủ, vì những số như <code>25 = 5×5</code> chứa tới 2 thừa số 5, <code>125 = 5³</code> chứa 3 thừa số 5, và <code>625 = 5⁴</code> chứa 4 thừa số 5!',
          'Áp dụng công thức Legendre (hoặc chia nguyên liên tiếp cho 5): cộng <span class="m-inline">⌊2025/5⌋ + ⌊2025/25⌋ + ⌊2025/125⌋ + ⌊2025/625⌋</span> (dừng lại vì <span class="m-inline">5⁵ = 3125 &gt; 2025</span>)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Quy về số mũ của 5):</b> Gọi <span class="m-inline">v₂(2025!)</span> và <span class="m-inline">v₅(2025!)</span> lần lượt là số mũ của 2 và 5 trong phân tích thừa số nguyên tố của <code>2025!</code>. Vì <span class="m-inline">v₂(2025!) &gt; v₅(2025!)</span> nên số lũy thừa của <code>10 = 2 × 5</code> chia hết <code>2025!</code> đúng bằng <span class="m-inline">v₅(2025!)</span>.</p>
          <p><b>Bước 2 (Áp dụng Công thức Legendre):</b></p>
          <div class="math-block">v₅(2025!) = ⌊${frac('2025','5')}⌋ + ⌊${frac('2025','25')}⌋ + ⌊${frac('2025','125')}⌋ + ⌊${frac('2025','625')}⌋ = 405 + 81 + 16 + 3 = <b>505</b></div>
          <p>(Vì <span class="m-inline">5⁵ = 3125 &gt; 2025</span> nên các số hạng tiếp theo đều bằng 0). Vậy <code>2025!</code> có tận cùng là <b>505 chữ số 0</b> liên tiếp!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Định lý Legendre theo Tổng chữ số Hệ cơ số 5 — Tính nhẩm thần tốc!):</b> Legendre chứng minh công thức tuyệt đẹp <span class="m-inline">v<sub>p</sub>(n!) = ${frac('n − S<sub>p</sub>(n)', 'p − 1')}</span>, trong đó <span class="m-inline">S₅(n)</span> là tổng các chữ số của <code>n</code> khi đổi sang <b>hệ cơ số 5</b>!<br/>
          Đổi <code>2025</code> sang hệ cơ số 5: <span class="m-inline">2025 = 3×625 + 1×125 + 1×25 + 0×5 + 0 = (31100)₅</span> ⇒ Tổng các chữ số hệ 5 là <span class="m-inline">S₅(2025) = 3 + 1 + 1 + 0 + 0 = 5</span>!<br/>
          Thay vào công thức: <span class="m-inline">v₅(2025!) = ${frac('2025 − 5', '5 − 1')} = ${frac('2020', '4')} = <b>505</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Mẹo chia nguyên liên tiếp tránh tính nhầm <code>2025 ÷ 625</code>!</div>Thay vì chia cho <code>25, 125, 625</code> dễ nhầm, bạn chỉ cần lấy thương vừa tìm được <b>chia nguyên tiếp cho 5</b>: <code>2025 ÷ 5 = 405</code> → <code>405 ÷ 5 = 81</code> → <code>81 ÷ 5 = 16</code> (dư 1 bỏ) → <code>16 ÷ 5 = 3</code> (dư 1 bỏ) → <code>3 ÷ 5 = 0</code>. Cộng các thương: <code>405 + 81 + 16 + 3 = 505</code>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>505 chữ số 0</b> (<code>405 + 81 + 16 + 3 = 505</code>).`
      }
    },

    // ========================================================================
    // 410: LỚP 9 — DẠNG 10: ĐA THỨC PHỤ P(x)-x, TRUY HỒI PTNK & PHƯƠNG TRÌNH HÀM
    // ========================================================================
    {
      id: 410,
      code: 'L9 • Dạng 10',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'vn',
      contestYear: 2025,
      exam: 'PTNK ĐHQG TP.HCM, AMC 10/12 & AIME',
      topic: 'Dạng 10: Đa thức phụ, Truy hồi & Phương trình hàm',
      shortTitle: 'Đa Thức Bậc Bốn P(1)=1..P(4)=4 → P(5)=29',
      title: 'Lớp 9 – Dạng 10 (Đại Số Chuyên): Kỹ Thuật Đặt Đa Thức Phụ Q(x) = P(x) − x Phá Bẫy Đoán Quy Luật',
      vizId: 'g9_polyaux',
      vizTitle: 'Đồ Thị Đa Thức Bậc 4 P(x) = (x−1)(x−2)(x−3)(x−4) + x Bứt Tốc Khỏi Đường Thẳng Bẫy y = x Tại x = 5',
      vizGuideHtml: 'Quan sát hai đường cong cắt nhau đúng tại 4 điểm nguyên <code>x = 1, 2, 3, 4</code> nhưng vừa bước sang <code>x = 5</code>, thành phần bậc bốn <code>4! = 24</code> phóng vọt đường cong lên <b>P(5) = 29</b> bỏ xa đường thẳng bẫy <code>y = 5</code>!',
      statementHtml: `
        <p>Cho đa thức bậc bốn có hệ số cao nhất bằng <code>1</code>: <span class="m-inline">P(x) = x⁴ + ax³ + bx² + cx + d</span>.</p>
        <p>Biết rằng đa thức nhận các giá trị đặc biệt tại 4 số nguyên dương đầu tiên:</p>
        <div class="math-block">P(1) = 1, &nbsp;&nbsp; P(2) = 2, &nbsp;&nbsp; P(3) = 3, &nbsp;&nbsp; P(4) = 4</div>
        <p><b>Câu hỏi:</b> Tính giá trị của <b><code>P(5)</code></b>.</p>
      `,
      answerPlaceholder: 'Nhập giá trị của P(5)...',
      acceptedAnswers: ['29'],
      hints: [
        'Tuyệt đối đừng trả lời <code>P(5) = 5</code> (nếu <code>P(x) = x</code> thì đó là đa thức bậc 1 chứ không phải bậc 4 có hệ số <span class="m-inline">x⁴</span> bằng 1)! Và cũng đừng lập hệ 4 phương trình 4 ẩn <code>a, b, c, d</code>!',
        'Hãy chuyển vế để tạo số <code>0</code> ở vế phải: cả 4 số <code>1, 2, 3, 4</code> đều làm cho hiệu <b><code>Q(x) = P(x) − x</code></b> bằng <code>0</code>! Nghĩa là <code>1, 2, 3, 4</code> chính là <b>4 nghiệm của đa thức bậc bốn <code>Q(x)</code></b>!',
        'Vì <code>P(x)</code> bậc 4 có hệ số của <span class="m-inline">x⁴</span> bằng <code>1</code> nên <code>Q(x) = P(x) − x</code> cũng có bậc 4 và hệ số của <span class="m-inline">x⁴</span> bằng <code>1</code> ⇒ Theo Định lý Bézout, <span class="m-inline">Q(x) = (x − 1)(x − 2)(x − 3)(x − 4)</span>! Hãy rút <code>P(x)</code> và thay <code>x = 5</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đặt đa thức phụ <code>Q(x) = P(x) − x</code> ⇒ <code>Q(x)</code> là đa thức bậc 4 hệ số cao nhất bằng 1 có đủ 4 nghiệm <code>1, 2, 3, 4</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Tại sao lập hệ 4 ẩn <code>a, b, c, d</code> là "tự sát thời gian" trong phòng thi?</b> Giải hệ <code>1 + a + b + c + d = 1</code>, <code>16 + 8a + 4b + 2c + d = 2</code>... tốn 15 phút và cực dễ sai dấu; còn nếu đề nâng lên bậc 2025 (<span class="m-inline">P(1)=1..P(2025)=2025</span>) thì hệ phương trình hoàn toàn vô phương cứu chữa!</li>
          <li><b>Nguyên lý Đặt Đa thức phụ (Auxiliary Polynomial):</b> Khi biết <span class="m-inline">P(xᵢ) = g(xᵢ)</span> tại <code>n</code> điểm với <code>g(x)</code> là một đa thức bậc thấp, ta luôn xét hiệu <span class="m-inline">Q(x) = P(x) − g(x)</span> để gom toàn bộ <code>n</code> điểm đã biết thành nhân tử <span class="m-inline">(x − x₁)(x − x₂)···(x − xₙ)</span> chỉ trong 1 dòng!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy tâm lý "1, 2, 3, 4 thì tiếp theo là 5"!</div>Câu hỏi này được gọi là <i>"Bẫy quy nạp chưa đủ"</i> nổi tiếng nhất trong các đề AMC 10 và tuyển sinh Chuyên Toán: hai đồ thị bậc 4 và bậc 1 chỉ giao nhau tại tối đa 4 điểm <code>1, 2, 3, 4</code> rồi lập tức tách rời nhau với khoảng cách bằng <span class="m-inline">4! = 24</span> tại <code>x = 5</code>!`,
      finalAnswerHtml: `Đáp số: <b>P(5) = 29</b> (<code>P(5) = 4! + 5 = 24 + 5 = 29</code>).`,
      mindsetHtml: `
        <p><b>Liên hệ Máy tính Sai phân Babbage &amp; Nội suy Lagrange (Khoa học Máy tính):</b> Bảng sai phân hữu hạn bậc <code>k</code> của đa thức bậc <code>k</code> luôn là hằng số <span class="m-inline">k! · a<sub>k</sub></span> — đây chính là nguyên lý cơ học của chiếc <i>Difference Engine</i> đầu tiên trong lịch sử máy tính của Charles Babbage (1822)!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Đa thức phụ Q(x) = P(x)−x ★',
          title: 'Phân tích nhân tử Bézout trong 3 dòng không cần tìm a, b, c, d',
          bodyHtml: `
            <p>Xét đa thức phụ <span class="m-inline">Q(x) = P(x) − x</span>. Vì <span class="m-inline">P(x) = x⁴ + ax³ + ···</span> nên <code>Q(x)</code> cũng là đa thức bậc 4 có hệ số cao nhất bằng <code>1</code>.</p>
            <p>Từ giả thiết <span class="m-inline">P(k) = k</span> với <span class="m-inline">k ∈ {1, 2, 3, 4}</span>, ta có <span class="m-inline">Q(1) = Q(2) = Q(3) = Q(4) = 0</span>. Một đa thức bậc 4 hệ số đầu bằng 1 có 4 nghiệm phân biệt <code>1, 2, 3, 4</code> được viết duy nhất thành:</p>
            <div class="math-block">Q(x) = (x − 1)(x − 2)(x − 3)(x − 4) &nbsp;⇒&nbsp; P(x) = (x − 1)(x − 2)(x − 3)(x − 4) + x</div>
            <p>Thay <code>x = 5</code>: <span class="m-inline">P(5) = (5 − 1)(5 − 2)(5 − 3)(5 − 4) + 5 = 4 × 3 × 2 × 1 + 5 = 24 + 5 = <b>29</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Bảng Sai phân hữu hạn Δ⁴',
          title: 'Công cụ tính nhẩm siêu tốc cho mọi đa thức tại các điểm cách đều',
          bodyHtml: `
            <p>Với mọi đa thức bậc 4 có hệ số đầu bằng <code>1</code>, sai phân hữu hạn cấp 4 trên các mốc nguyên liên tiếp luôn bằng <span class="m-inline">4! = 24</span>:</p>
            <div class="math-block">Δ⁴P(1) = P(5) − 4P(4) + 6P(3) − 4P(2) + P(1) = 24</div>
            <p>Thay <code>P(1)=1, P(2)=2, P(3)=3, P(4)=4</code>: <span class="m-inline">P(5) − 16 + 18 − 8 + 1 = 24 ⇔ P(5) − 5 = 24 ⇔ <b>P(5) = 29</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Tìm tường minh P(x)',
          title: 'Khai triển hệ số Stirling để kiểm chứng trực tiếp từng hạng tử',
          bodyHtml: `
            <p>Khai triển <span class="m-inline">(x−1)(x−4) · (x−2)(x−3) + x = (x² − 5x + 4)(x² − 5x + 6) + x = (x² − 5x)² + 10(x² − 5x) + 24 + x</span>, ta thu được đa thức tường minh <span class="m-inline">P(x) = x⁴ − 10x³ + 35x² − 49x + 24</span>! Kiểm tra: <code>P(1) = 1 − 10 + 35 − 49 + 24 = 1 ✓</code>, và tại <code>x = 5</code> thì <code>x² − 5x = 0</code> nên <span class="m-inline">P(5) = 0 + 0 + 24 + 5 = <b>29</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (AIME & Chuyên KHTN): Biến Đổi Nghịch Đảo P(k) = 1/k — Cú Bất Ngờ P(5) = 0!',
        exam: 'AIME & Thi Vào 10 Chuyên KHTN',
        twistSummary: 'Biến đổi nâng cao cực hay: Vế phải 1/k không phải là đa thức nên không được lấy P(x) − 1/x! Phải nhân chéo thành Q(x) = x·P(x) − 1 rồi thay điểm vàng x = 0 để tìm hệ số dẫn đầu!',
        statementHtml: `
          <p>Cho đa thức <b>bậc ba</b> <span class="m-inline">P(x)</span> (chưa cho trước hệ số cao nhất!) thỏa mãn đồng thời 4 điều kiện:</p>
          <div class="math-block">P(1) = 1, &nbsp;&nbsp; P(2) = ${frac('1','2')}, &nbsp;&nbsp; P(3) = ${frac('1','3')}, &nbsp;&nbsp; P(4) = ${frac('1','4')}</div>
          <p><b>Câu hỏi:</b> Tính giá trị của <b><code>P(5)</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị của P(5)...',
        acceptedAnswers: ['0', '0/5'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao không thể đặt <code>Q(x) = P(x) − 1/x</code>?</b> Vì <code>1/x</code> là phân thức hữu tỉ chứ KHÔNG PHẢI đa thức, nên không dùng được định lý phân tích nhân tử Bézout!</li>
            <li><b>Phép biến đổi quy đồng khử mẫu thần thánh:</b> Từ <span class="m-inline">P(k) = 1/k ⇔ k · P(k) − 1 = 0</span>! Đặt <span class="m-inline">Q(x) = x · P(x) − 1</span>: vì <code>P(x)</code> bậc 3 nên <code>Q(x)</code> là một <b>đa thức bậc 4 chân chính</b> có đủ 4 nghiệm <code>1, 2, 3, 4</code>, và ta tìm được hằng số nhân <code>c</code> nhờ thay <b><code>x = 0</code></b> làm triệt tiêu hoàn toàn <code>0 · P(0) = 0</code>!</li>
          </ol>
        `,
        hints: [
          'Đừng đoán <code>P(5) = 1/5</code>! Biểu thức <code>P(x) − 1/x</code> không phải là đa thức. Hãy quy đồng điều kiện <span class="m-inline">P(k) = 1/k</span> thành <span class="m-inline">k · P(k) − 1 = 0</span> và đặt đa thức phụ <b><code>Q(x) = x · P(x) − 1</code></b>!',
          'Vì <code>P(x)</code> có bậc <code>3</code> nên <code>Q(x) = x · P(x) − 1</code> là đa thức bậc <b><code>4</code></b> có 4 nghiệm <code>1, 2, 3, 4</code> ⇒ <span class="m-inline">Q(x) = c · (x − 1)(x − 2)(x − 3)(x − 4)</span> (với hằng số <code>c</code> chưa biết)!',
          'Làm sao tìm hằng số <code>c</code> mà không biết <code>P(x)</code>? Hãy thay <b><code>x = 0</code></b> vào hai biểu thức của <code>Q(0)</code>: một mặt <span class="m-inline">Q(0) = 0 · P(0) − 1 = −1</span>, mặt khác <span class="m-inline">Q(0) = c(−1)(−2)(−3)(−4) = 24c</span>! Tìm <code>c</code> rồi thay <code>x = 5</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Khử mẫu lập đa thức phụ bậc 4):</b> Xét đa thức <span class="m-inline">Q(x) = x · P(x) − 1</span>. Vì <code>P(x)</code> là đa thức bậc 3 nên <code>Q(x)</code> là đa thức có bậc không quá 4. Theo giả thiết, <span class="m-inline">Q(k) = k · (1/k) − 1 = 0</span> với mọi <span class="m-inline">k ∈ {1, 2, 3, 4}</span>, nên:</p>
          <div class="math-block">Q(x) = c · (x − 1)(x − 2)(x − 3)(x − 4)</div>
          <p><b>Bước 2 (Thay điểm vàng <code>x = 0</code> tìm hằng số <code>c</code>):</b> Tại <code>x = 0</code>, hạng tử <code>0 · P(0)</code> tự triệt tiêu bằng <code>0</code>! Ta có:</p>
          <div class="math-block">Q(0) = −1 = c · (−1)(−2)(−3)(−4) = 24c &nbsp;⇒&nbsp; c = −${frac('1', '24')}</div>
          <p><b>Bước 3 (Tính <code>P(5)</code>):</b> Thay <code>x = 5</code> vào đẳng thức <span class="m-inline">5 · P(5) − 1 = Q(5)</span>:</p>
          <div class="math-block">5 · P(5) − 1 = −${frac('1', '24')} × (4 × 3 × 2 × 1) = −1 &nbsp;⇒&nbsp; 5 · P(5) = 0 &nbsp;⇒&nbsp; <b>P(5) = 0</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức Tổng quát cho bậc <code>n</code> bất kỳ trong đề thi AIME!):</b> Nếu đa thức bậc <code>n</code> thỏa mãn <span class="m-inline">P(k) = 1/k</span> với <span class="m-inline">k = 1, 2, ..., n + 1</span> thì giá trị <span class="m-inline">P(n + 2)</span> luôn phân nhánh kỳ diệu theo tính chẵn lẻ của <code>n</code>:<br/>
          • Nếu <code>n</code> <b>LẺ</b> (như bậc <code>n = 3</code> ở đây): <span class="m-inline">(−1)<sup>n+1</sup> = +1</span> nên <span class="m-inline">P(n + 2) = <b>0</b></span>!<br/>
          • Nếu <code>n</code> <b>CHẴN</b> (ví dụ bậc <code>n = 4</code> thỏa <span class="m-inline">P(1)=1..P(5)=1/5</span>): <span class="m-inline">P(n + 2) = ${frac('2', 'n + 2')}</span> (ví dụ <code>P(6) = 2/6 = 1/3</code>)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên tìm hệ số <code>c</code> (tưởng <code>c = 1</code> giống Bài Mẫu!)</div>Ở Bài Mẫu đề đã cho sẵn <i>"hệ số cao nhất bằng 1"</i>; còn ở Đề 2 đề bài chỉ nói <i>"đa thức bậc ba P(x)"</i> nên hệ số cao nhất của <code>P(x)</code> (cũng chính là hệ số <code>c</code> của <code>Q(x)</code>) bằng <code>−1/24</code> chứ tuyệt đối không phải bằng <code>1</code>!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>P(5) = 0</b> (Tổng quát với bậc <code>n</code> lẻ bất kỳ luôn cho <code>P(n+2) = 0</code>!).`
      },
      exam3: {
        title: 'Đề 3 (Đề Chuyên Toán PTNK ĐHQG TP.HCM 2024–2025): Chu Kỳ Đồng Dư mod 7 Của Dãy Truy Hồi aₙ = 4aₙ₋₁ − aₙ₋₂',
        exam: 'Phổ Thông Năng Khiếu ĐHQG TP.HCM 2024–2025',
        isRecent2026: true,
        contestRegion: 'vn',
        contestYear: 2025,
        twistSummary: 'Khai thác hướng Số học trên Dãy truy hồi tuyến tính đặc trưng của đề Chuyên Toán PTNK TP.HCM: Khảo sát chu kỳ đồng dư mod 7 và phát hiện tính chất nửa chu kỳ đảo dấu aₙ₊₄ ≡ −aₙ!',
        statementHtml: `
          <p>Xét dãy số nguyên dương <span class="m-inline">(aₙ)</span> được xác định bởi <span class="m-inline">a₀ = 1, a₁ = 2</span> và hệ thức truy hồi với mọi <span class="m-inline">n ≥ 2</span>:</p>
          <div class="math-block">aₙ = 4aₙ₋₁ − aₙ₋₂</div>
          <p><b>Câu hỏi:</b> Trong <b><code>100</code> số hạng đầu tiên</b> tính từ <span class="m-inline">a₁, a₂, a₃, ..., a₁₀₀</span>, có tất cả <b>bao nhiêu số hạng chia hết cho <code>7</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập số lượng số hạng chia hết cho 7...',
        acceptedAnswers: ['25', '25 so', '25 số', '25 so hang'],
        thinkingHtml: `
          <ol>
            <li><b>Tuyệt đối không tính giá trị thật của <span class="m-inline">aₙ</span> tới <span class="m-inline">n = 100</span>!</b> Vì dãy tăng theo cấp số nhân <span class="m-inline">(2 + √3)ⁿ</span> nên <span class="m-inline">a₁₀₀</span> dài hơn 57 chữ số! Để xét tính chia hết cho <code>7</code>, ta chỉ cần tính dãy số dư <b><span class="m-inline">rₙ = aₙ mod 7 ∈ {0..6}</span></b>!</li>
            <li><b>Tìm chu kỳ lặp lại của cặp trạng thái liên tiếp <span class="m-inline">(rₙ₋₁, rₙ)</span>:</b> Vì bậc truy hồi là 2, hễ một cặp hai số dư liên tiếp lặp lại giống cặp ban đầu <code>(1, 2)</code> là toàn bộ dãy phía sau tuần hoàn vĩnh viễn!</li>
          </ol>
        `,
        hints: [
          'Bạn chỉ cần quan tâm tới số dư của <span class="m-inline">aₙ</span> khi chia cho <code>7</code>! Hãy tính vài số dư đầu tiên theo quy tắc <span class="m-inline">rₙ ≡ 4rₙ₋₁ − rₙ₋₂ (mod 7)</span> bắt đầu từ <span class="m-inline">r₀ = 1, r₁ = 2</span>!',
          'Tính thử: <span class="m-inline">r₂ = 4(2) − 1 = 7 ≡ <b>0</b></span>! Tiếp tục: <span class="m-inline">r₃ ≡ 4(0) − 2 = −2 ≡ 5</span>; <span class="m-inline">r₄ ≡ 4(5) − 0 = 20 ≡ 6 ≡ −1</span>; <span class="m-inline">r₅ ≡ 4(6) − 5 = 19 ≡ 5 ≡ −2</span>! Nhìn cặp <span class="m-inline">(r₄, r₅) = (−1, −2)</span> ngược dấu hệt với <span class="m-inline">(r₀, r₁) = (1, 2)</span>!',
          'Vì <span class="m-inline">(r₄, r₅) ≡ −(r₀, r₁) (mod 7)</span> nên cứ sau mỗi <b><code>4</code> chỉ số</b>, dãy chỉ đảo dấu modulo 7 (chu kỳ đầy đủ dài <code>8</code>: <code>r₁..r₈ = 2, 0, 5, 6, 5, 0, 2, 1</code>)! Trong mỗi khối 4 số liên tiếp có mấy số bằng <code>0 (mod 7)</code>? Từ <code>1</code> đến <code>100</code> có bao nhiêu số như vậy?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính bảng số dư modulo 7 tìm chu kỳ):</b> Đặt <span class="m-inline">rₙ = aₙ mod 7</span>, ta có <span class="m-inline">r₀ = 1, r₁ = 2</span> và <span class="m-inline">rₙ ≡ 4rₙ₋₁ − rₙ₋₂ (mod 7)</span>:</p>
          <ul>
            <li><span class="m-inline">r₂ ≡ 4(2) − 1 = 7 ≡ <b>0</b></span>; &nbsp; <span class="m-inline">r₃ ≡ 4(0) − 2 ≡ 5</span>; &nbsp; <span class="m-inline">r₄ ≡ 4(5) − 0 = 20 ≡ 6</span>;</li>
            <li><span class="m-inline">r₅ ≡ 4(6) − 5 = 19 ≡ 5</span>; &nbsp; <span class="m-inline">r₆ ≡ 4(5) − 6 = 14 ≡ <b>0</b></span>; &nbsp; <span class="m-inline">r₇ ≡ 4(0) − 5 ≡ 2</span>;</li>
            <li><span class="m-inline">r₈ ≡ 4(2) − 0 = 8 ≡ 1</span>; &nbsp; <span class="m-inline">r₉ ≡ 4(1) − 2 = 2</span>.</li>
          </ul>
          <p>Vì cặp trạng thái <span class="m-inline">(r₈, r₉) = (1, 2) = (r₀, r₁)</span> lặp lại y hệt trạng thái gốc nên dãy số dư tuần hoàn với <b>chu kỳ cơ sở dài <code>8</code></b>!</p>
          <p><b>Bước 2 (Đếm các chỉ số chia hết cho 7 trong <code>a₁ .. a₁₀₀</code>):</b> Trong mỗi chu kỳ 8 số hạng (<span class="m-inline">r₁..r₈ = [2, 0, 5, 6, 5, 0, 2, 1]</span>), <span class="m-inline">rₙ = 0</span> xảy ra tại <span class="m-inline">n ≡ 2, 6 (mod 8)</span> — tức chính xác khi và chỉ khi <b><span class="m-inline">n ≡ 2 (mod 4)</span></b> (dãy chỉ số <code>2, 6, 10, ..., 98</code>).</p>
          <p>Từ <code>1</code> đến <code>100</code> có đúng <span class="m-inline">100 ÷ 4 = <b>25 số hạng</b></span> chia hết cho 7!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng Tính chất Nửa chu kỳ đảo dấu không cần tính tới <span class="m-inline">r₉</span>!):</b> Ngay khi thấy <span class="m-inline">a₂ = 7 ≡ 0</span>, <span class="m-inline">a₃ ≡ −2 ≡ −a₁</span> và <span class="m-inline">a₄ ≡ −8 ≡ −1 ≡ −a₀ (mod 7)</span>, bằng quy nạp tuyến tính ta có ngay <span class="m-inline">aₙ₊₄ ≡ −aₙ (mod 7)</span> với mọi <code>n</code>! Do chữ số <code>0</code> không đổi khi đảo dấu (<span class="m-inline">−0 ≡ 0</span>), nên tính chất chia hết cho 7 lặp lại theo <b>chu kỳ 4</b> (mỗi khối 4 số có duy nhất 1 số chia hết cho 7) ⇒ <span class="m-inline">100 / 4 = <b>25</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chú ý điểm đầu của khoảng đếm: Từ <code>a₁..a₁₀₀</code> hay từ <code>a₀..a₁₀₀</code>!</div>Đề hỏi 100 số hạng đầu tính từ <code>a₁</code> đến <code>a₁₀₀</code> (mà <code>a₀ = 1</code> không chia hết cho 7 nên không ảnh hưởng, nhưng nếu đề hỏi chia hết cho số dư bằng <code>1</code> thì tính cả <code>a₀</code> hay không sẽ lệch 1 đơn vị!). Luôn đọc kỹ chỉ số bắt đầu.`,
        finalAnswerHtml: `Đáp số Đề 3: <b>25 số hạng</b> (Tất cả các số hạng có chỉ số <code>n = 4k + 2</code>: <code>a₂, a₆, ..., a₉₈</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Phương Trình Hàm Hoán Đổi Đối Xứng f(x) + 2f(12/x) = 3x',
        exam: 'AMC 12, AIME & Thi Vào 10 Chuyên Toán',
        twistSummary: 'Kỹ thuật Khử hàm bằng Phép thế Nghịch đảo Tự đối hợp g(g(x)) = x: Thay x = 3 và x = 12/3 = 4 để khóa chặt cặp ẩn (f(3), f(4)) trong hệ 2 phương trình bậc nhất!',
        statementHtml: `
          <p>Cho hàm số <span class="m-inline">f(x)</span> xác định với mọi số thực <span class="m-inline">x ≠ 0</span> và thỏa mãn đồng nhất thức:</p>
          <div class="math-block">f(x) + 2 · f(${frac('12', 'x')}) = 3x &nbsp;&nbsp;&nbsp; (∀x ≠ 0)</div>
          <p><b>Câu hỏi:</b> Tính giá trị chính xác của <b><code>f(3)</code></b>.</p>
        `,
        answerPlaceholder: 'Nhập giá trị của f(3)...',
        acceptedAnswers: ['5', 'f(3)=5', 'f(3) = 5'],
        thinkingHtml: `
          <ol>
            <li><b>Nhận diện cấu trúc Tự đối hợp (Involution):</b> Phép biến đổi đối số <span class="m-inline">g(x) = 12 / x</span> có tính chất lặp lại 2 lần sẽ quay về chính <code>x</code>: <span class="m-inline">g(g(x)) = 12 / (12 / x) = x</span>!</li>
            <li><b>Đóng kín hệ phương trình 2 ẩn:</b> Thay <code>x = 3</code> làm xuất hiện <code>f(3)</code> và <code>f(4)</code>; lập tức thay tiếp <code>x = 4</code> sẽ chỉ làm xuất hiện lại đúng <code>f(4)</code> và <code>f(3)</code> mà không đẻ thêm ẩn mới nào nữa!</li>
          </ol>
        `,
        hints: [
          'Đề yêu cầu tính <code>f(3)</code>, vậy bước tự nhiên nhất đầu tiên là thay trực tiếp <b><code>x = 3</code></b> vào phương trình hàm đã cho! Bạn thu được phương trình nào?',
          'Thay <code>x = 3</code> được: <code>f(3) + 2f(4) = 9</code> (vướng thêm ẩn phụ <code>f(4)</code>!). Bây giờ hãy nhìn đối số <code>12 / x</code>: nếu ta thay tiếp <b><code>x = 4</code></b> vào phương trình gốc thì <code>12 / 4</code> quay về số mấy?!',
          'Thay <code>x = 4</code> cho ngay phương trình thứ hai: <code>f(4) + 2f(3) = 12</code>! Giải hệ bậc nhất 2 ẩn <code>(f(3), f(4))</code> bằng cách nhân đôi phương trình thứ hai rồi trừ phương trình thứ nhất!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập hệ phương trình khép kín tại cặp điểm liên hợp <code>x = 3</code> và <code>x = 4</code>):</b></p>
          <ul>
            <li>Thay <code>x = 3</code> vào phương trình đã cho: <span class="m-inline">f(3) + 2f(4) = 3 × 3 = 9</span> &nbsp; <code>(1)</code>.</li>
            <li>Thay <code>x = 4</code> vào phương trình đã cho: <span class="m-inline">f(4) + 2f(3) = 3 × 4 = 12</span> &nbsp; <code>(2)</code>.</li>
          </ul>
          <p><b>Bước 2 (Khử <code>f(4)</code> tìm <code>f(3)</code>):</b> Lấy <code>2 × (2) − (1)</code>:</p>
          <div class="math-block">[4f(3) + 2f(4)] − [f(3) + 2f(4)] = 24 − 9 &nbsp;⇔&nbsp; 3f(3) = 15 &nbsp;⇔&nbsp; <b>f(3) = 5</b></div>
          <p>(Từ đó tính luôn được <code>f(4) = 2</code>, kiểm tra <code>5 + 2(2) = 9 ✓</code> và <code>2 + 2(5) = 12 ✓</code>!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải ra công thức tổng quát của hàm <code>f(x)</code> cho mọi <code>x ≠ 0</code> — Yêu cầu bắt buộc ở bài tự luận Chuyên Toán!):</b> Với mọi <span class="m-inline">x ≠ 0</span>, thay <span class="m-inline">x</span> bởi <span class="m-inline">12/x ≠ 0</span> vào phương trình gốc ta có <span class="m-inline">f(12/x) + 2f(x) = 36/x</span>. Nhân hai vế với <code>2</code> rồi trừ đi phương trình đầu được <span class="m-inline">3f(x) = ${frac('72', 'x')} − 3x ⇒ f(x) = ${frac('24', 'x')} − x</span>.<br/>
          • <b>Bước thử lại bắt buộc (Điều kiện đủ):</b> Với <span class="m-inline">f(x) = ${frac('24','x')} − x</span>, ta có <span class="m-inline">f(${frac('12','x')}) = ${frac('24','12/x')} − ${frac('12','x')} = 2x − ${frac('12','x')}</span>. Thay vào vế trái: <span class="m-inline">f(x) + 2f(${frac('12','x')}) = (${frac('24','x')} − x) + 2(2x − ${frac('12','x')}) = ${frac('24','x')} − x + 4x − ${frac('24','x')} = 3x</span> (thỏa mãn với mọi <span class="m-inline">x ≠ 0</span>!). Vậy <span class="m-inline">f(x) = ${frac('24','x')} − x</span> là hàm duy nhất cần tìm ⇒ <span class="m-inline">f(3) = ${frac('24','3')} − 3 = 8 − 3 = <b>5</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy khi hai hệ số bằng nhau: <code>f(x) + f(12/x) = 3x</code> (Vô nghiệm hàm!)</div>Nếu đề đổi hệ số <code>2</code> thành <code>1</code> (<span class="m-inline">f(x) + f(12/x) = 3x</span>), thì khi thay <code>x = 3</code> được <code>f(3) + f(4) = 9</code> nhưng thay <code>x = 4</code> lại được <code>f(4) + f(3) = 12 ≠ 9</code> (mâu thuẫn ⇒ Không tồn tại hàm số nào thỏa mãn!). Chính vì vậy ở bài tự luận, sau khi tìm ra <span class="m-inline">f(x) = 24/x − x</span> bắt buộc phải có bước <b>thử lại</b>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>f(3) = 5</b> (Hàm tổng quát duy nhất: <code>f(x) = 24/x − x</code>).`
      }
    },

    // ========================================================================
    // 411: LỚP 9 — DẠNG 11: THUẬT TOÁN THAM LAM, CÂY HUFFMAN & QUY HOẠCH ĐỘNG
    // ========================================================================
    {
      id: 411,
      code: 'L9 • Dạng 11',
      grade: 9,
      gradeLabel: 'Lớp 9',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      exam: 'USACO, Waterloo CCC & Thi Vào 10 Chuyên Tin',
      topic: 'Dạng 11: Tối ưu Tham lam vs Quy hoạch động (Toán – Tin)',
      shortTitle: 'Lập Lịch Phòng Lab AI Tối Đa Ca Họp',
      title: 'Lớp 9 – Dạng 11 (Tư Duy Thuật Toán Toán – Tin): Lập Lịch Khoảng Thời Gian Tham Lam & Ranh Giới Với Quy Hoạch Động',
      vizId: 'g9_scheduling',
      vizTitle: 'Biểu Đồ Gantt 8 Ca Đăng Ký Phòng Lab AI: So Sánh Chiến Thuật "Kết Thúc Sớm Nhất" (4 Ca ★) Với 2 Bẫy Tham Lam Sai',
      vizGuideHtml: 'Chuyển đổi giữa 3 nút chiến thuật trên biểu đồ trục thời gian 8h–18h: <b>✅ Tham lam chuẩn (Kết thúc sớm nhất → 4 ca)</b>, <b>❌ Bẫy Bắt đầu sớm nhất (2 ca)</b> và <b>❌ Bẫy Thời lượng ngắn nhất</b>!',
      statementHtml: `
        <p>Phòng Siêu máy tính AI của trường chỉ phục vụ được <b>tối đa 1 nhóm nghiên cứu tại một thời điểm</b> (nếu nhóm trước kết thúc đúng lúc <code>t</code> giờ thì nhóm sau được phép bắt đầu ngay từ <code>t</code> giờ). Trong ngày có <b><code>8</code> nhóm</b> gửi phiếu đăng ký khung giờ <code>[Bắt đầu, Kết thúc)</code> như sau:</p>
        <ul>
          <li>Nhóm A: <code>[8, 14)</code>, &nbsp; Nhóm B: <code>[9, 11)</code>, &nbsp; Nhóm C: <code>[10, 13)</code>, &nbsp; Nhóm D: <code>[11, 13)</code>,</li>
          <li>Nhóm E: <code>[12, 16)</code>, &nbsp; Nhóm F: <code>[13, 15)</code>, &nbsp; Nhóm G: <code>[15, 17)</code>, &nbsp; Nhóm H: <code>[16, 18)</code>.</li>
        </ul>
        <p><b>Câu hỏi:</b> Phòng máy có thể chấp nhận cho <b>tối đa bao nhiêu nhóm</b> sử dụng trong ngày mà không có hai nhóm nào bị trùng giờ nhau?</p>
      `,
      answerPlaceholder: 'Nhập số nhóm tối đa được duyệt...',
      acceptedAnswers: ['4', '4 nhom', '4 nhóm'],
      hints: [
        'Cẩn thận đừng chọn Nhóm A <code>[8, 14)</code> chỉ vì họ đến sớm nhất lúc 8h sáng — một mình Nhóm A chiếm phòng suốt 6 tiếng làm hỏng mất 4 nhóm ngắn ở giữa!',
        'Nguyên lý Tham lam kinh điển của Khoa học Máy tính (<i>Interval Scheduling</i>): Muốn nhường lại nhiều thời gian trống nhất cho các nhóm phía sau, ca đầu tiên được chọn phải là ca <b>TRẢ PHÒNG (KẾT THÚC) SỚM NHẤT</b>!',
        'Hãy sắp xếp 8 ca theo <b>giờ kết thúc tăng dần</b>: ca kết thúc sớm nhất là Nhóm B <code>[9, 11)</code> (trả phòng lúc 11h)! Từ mốc <code>11h</code> trở đi, trong các ca bắt đầu <code>≥ 11h</code>, ca nào lại kết thúc sớm nhất? Cứ chọn nối tiếp cho tới cuối ngày!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Sắp xếp các ca theo <b>thời điểm KẾT THÚC tăng dần</b> rồi lần lượt chọn ca trả phòng sớm nhất không đè lên ca vừa chọn!',
      thinkingHtml: `
        <ol>
          <li><b>Bài học số 1 của Tư duy Thuật toán (Algorithmic Thinking):</b> Không phải mọi ý tưởng Tham lam (Greedy) đều đúng! Có 3 ý tưởng tự nhiên: (i) Chọn ca bắt đầu sớm nhất → SAI (dính ca siêu dài <code>[8, 14)</code>); (ii) Chọn ca ngắn nhất trước → SAI (một ca ngắn nằm chèn giữa <code>[10.5, 11.5)</code> có thể phá hỏng cả hai ca <code>[9, 11)</code> và <code>[11, 13)</code>!); (iii) <b>Chọn ca KẾT THÚC sớm nhất → ĐÚNG TUYỆT ĐỐI 100%</b>!</li>
          <li><b>Chứng minh bằng "Đổi chỗ không tệ đi" (Exchange Argument):</b> Giả sử phương án tối ưu bất kỳ chọn ca đầu tiên kết thúc lúc <span class="m-inline">e₁</span>, còn thuật toán tham lam chọn ca B kết thúc sớm nhất lúc <span class="m-inline">11 ≤ e₁</span>. Ta có thể tháo ca đầu của phương án tối ưu ra và thay bằng ca B mà hoàn toàn không va chạm với các ca phía sau (vì <span class="m-inline">11 ≤ e₁</span>)!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy ranh giới đầu mút <code>[9, 11)</code> và <code>[11, 13)</code> có được chọn chung không?</div>Đề đã nêu rõ quy ước nửa mở <code>[Bắt đầu, Kết thúc)</code>: nhóm B trả phòng lúc <code>11h00</code> thì nhóm D bắt đầu lúc <code>11h00</code> tiếp nhận phòng ngay lập tức, <b>hoàn toàn hợp lệ</b>! (Nếu đề nói cần 30 phút dọn phòng ở giữa thì mới cộng <code>+0.5</code> vào giờ kết thúc của mọi ca!).`,
      finalAnswerHtml: `Đáp số: <b>4 nhóm</b> (Chuỗi tối ưu: <code>B[9,11) → D[11,13) → F[13,15) → G[15,17)</code> hoặc <code>H[16,18)</code>).`,
      mindsetHtml: `
        <p><b>Từ Tham lam O(N log N) lên Quy hoạch động Có Trọng số (USACO Silver):</b> Nếu mỗi nhóm trả tiền thuê phòng khác nhau và cần <i>tối đa hóa doanh thu</i> thay vì số lượng nhóm, thuật toán tham lam không còn đúng nữa mà chuyển sang <b>Quy hoạch động + Tìm kiếm nhị phân</b>: <span class="m-inline">dp[i] = max(dp[i−1], wᵢ + dp[p(i)])</span>!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tham lam Giờ kết thúc ★',
          title: 'Thuật toán Earliest Finish Time (EFT) chuẩn O(N log N)',
          bodyHtml: `
            <p>Sắp xếp 8 nhóm theo <b>thời điểm kết thúc tăng dần</b>: <code>B[9,11), C[10,13), D[11,13), A[8,14), F[13,15), E[12,16), G[15,17), H[16,18)</code>. Duyệt từ trái qua phải:</p>
            <ol>
              <li>Chọn <b>Nhóm B <code>[9, 11)</code></b> (kết thúc sớm nhất lúc <code>11h</code>).</li>
              <li>Loại C<code>[10,13)</code> vì <code>10 &lt; 11</code>; chọn <b>Nhóm D <code>[11, 13)</code></b> (bắt đầu <code>11 ≥ 11</code>, kết thúc lúc <code>13h</code>).</li>
              <li>Loại A<code>[8,14)</code>; chọn <b>Nhóm F <code>[13, 15)</code></b> (bắt đầu <code>13 ≥ 13</code>, kết thúc lúc <code>15h</code>).</li>
              <li>Loại E<code>[12,16)</code>; chọn <b>Nhóm G <code>[15, 17)</code></b> (bắt đầu <code>15 ≥ 15</code>, kết thúc lúc <code>17h</code>; loại H<code>[16,18)</code> vì <code>16 &lt; 17</code>).</li>
            </ol>
            <p>Thu được tối đa <b>4 nhóm</b>!</p>
          `
        },
        {
          tab: 'Cách 2: Chứng minh đối ngẫu Lát cắt thời điểm',
          title: 'Chứng minh không thể có 5 nhóm bằng 4 mốc giờ đinh ghim (Dual Piercing Points)',
          bodyHtml: `
            <p>Để chứng minh chặt chẽ kiểu Toán Olympic rằng <b>không cách nào chọn được 5 nhóm</b>, ta chỉ ra <b>4 thời điểm chốt (đinh ghim)</b> trên trục thời gian: <code>t₁ = 10.5h</code>, <code>t₂ = 12.5h</code>, <code>t₃ = 14.5h</code> và <code>t₄ = 16.5h</code>!</p>
            <ul>
              <li>Mốc <code>10.5h</code> đâm xuyên qua: <code>A, B, C</code>.</li>
              <li>Mốc <code>12.5h</code> đâm xuyên qua: <code>A, C, D, E</code>.</li>
              <li>Mốc <code>14.5h</code> đâm xuyên qua: <code>E, F</code>.</li>
              <li>Mốc <code>16.5h</code> đâm xuyên qua: <code>G, H</code>.</li>
            </ul>
            <p>Cả 8 nhóm của đề bài đều bị đâm xuyên bởi ít nhất 1 trong 4 mốc giờ này! Vì hai nhóm rời nhau không thể cùng chứa chung một mốc giờ, nên theo Nguyên lý Dirichlet số nhóm rời nhau tối đa không thể vượt quá số mốc giờ đinh ghim là <b>4 nhóm</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Quy hoạch động trên Trục giờ',
          title: 'Tính mảng dp[t] = số nhóm tối đa kết thúc trước hoặc đúng t giờ',
          bodyHtml: `
            <p>Tính tuần tự từ <code>t = 8</code> đến <code>18</code> theo <span class="m-inline">dp[t] = max(dp[t−1], max<sub>eᵢ=t</sub>(1 + dp[sᵢ]))</span>:<br/>
            <code>dp[8..10] = 0</code> → <code>dp[11] = 1</code> (nhờ B) → <code>dp[12] = 1</code> → <code>dp[13] = 1 + dp[11] = 2</code> (nhờ D) → <code>dp[14] = max(2, 1+dp[8]) = 2</code> → <code>dp[15] = 1 + dp[13] = 3</code> (nhờ F) → <code>dp[16] = max(3, 1+dp[12]) = 3</code> → <code>dp[17] = 1 + dp[15] = <b>4</b></code> (nhờ G) → <code>dp[18] = max(4, 1+dp[16]) = <b>4</b></code>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Chuyên Tin & Cây Huffman): Chi Phí Nhỏ Nhất Khi Hàn Nối 5 Đoạn Cáp Quang [3, 4, 5, 6, 9]',
        exam: 'Thi Vào 10 Chuyên Tin & AoPS',
        twistSummary: 'Thuật toán Cây mã hóa Huffman (David Huffman, 1952): Luôn gộp 2 phần tử NHỎ NHẤT trong tập hiện tại (kể cả phần tử vừa gộp xong!) thay vì cộng dồn một sợi dây dài dần từ đầu đến cuối!',
        statementHtml: `
          <p>Đội kỹ thuật có <b><code>5</code> cuộn cáp quang</b> rời nhau với độ dài lần lượt là <b><code>3 m, 4 m, 5 m, 6 m</code> và <code>9 m</code></b>. Mỗi lần đưa 2 cuộn cáp có độ dài <code>a</code> và <code>b</code> vào máy hàn nhiệt để nối thành một cuộn dài <code>a + b</code>, chi phí vận hành máy cho mối hàn đó bằng đúng <b><code>a + b</code> đô-la</b>.</p>
          <p><b>Câu hỏi:</b> Để hàn nối cả 5 cuộn cáp thành <b>1 sợi cáp duy nhất</b> dài <code>27 m</code>, tổng chi phí nhỏ nhất có thể là bao nhiêu đô-la?</p>
        `,
        answerPlaceholder: 'Nhập tổng chi phí nhỏ nhất (USD)...',
        acceptedAnswers: ['61', '61 usd', '61$', '61 đô-la'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao hàn nối tiếp một mạch <code>(((3+4)+5)+6)+9</code> bị đắt?</b> Vì cuộn <code>3</code> và <code>4</code> sau khi ghép thành <code>7</code> đã lớn hơn cặp <code>5</code> và <code>6</code>! Nếu bạn lấy <code>7 + 5 = 12</code> là bạn bắt đoạn <code>7</code> phải chịu chi phí hàn thêm nhiều tầng không cần thiết!</li>
            <li><b>Bản chất Cây Nhị phân Trọng số độ sâu (Huffman Tree):</b> Nếu trên cây ghép nối, cuộn dài <span class="m-inline">Lᵢ</span> nằm ở độ sâu <span class="m-inline">dᵢ</span> (tham gia vào <span class="m-inline">dᵢ</span> lần hàn), thì tổng chi phí bằng <span class="m-inline">∑ Lᵢ · dᵢ</span>. Để tổng này nhỏ nhất, mọi bước phải ghép <b>2 cuộn có độ dài nhỏ nhất ĐANG CÓ trên bàn</b>!</li>
          </ol>
        `,
        hints: [
          'Đừng cộng dồn một mạch <code>3 + 4 = 7 → 7 + 5 = 12 → 12 + 6 = 18 → 18 + 9 = 27</code> (tổng <code>7 + 12 + 18 + 27 = 64</code> USD vẫn chưa phải nhỏ nhất đâu)!',
          'Quy tắc Cây Huffman tối ưu: Sau mỗi lần hàn 2 cuộn ngắn nhất, hãy bỏ cuộn mới vào lại đống cáp, <b>sắp xếp lại</b> và tiếp tục nhặt ra <b>2 cuộn ngắn nhất hiện có</b>! Ở Bước 1: hàn <code>3 + 4 = 7</code> (tốn <code>7</code> USD), trên bàn lúc này có 4 cuộn <code>{5, 6, 7, 9}</code> — hai cuộn nào ngắn nhất?',
          'Hai cuộn ngắn nhất trong <code>{5, 6, 7, 9}</code> là <b><code>5</code> và <code>6</code></b>! Hàn <code>5 + 6 = 11</code> (tốn <code>11</code> USD), trên bàn còn <code>{7, 9, 11}</code>. Hãy hàn tiếp 2 bước cuối cùng rồi cộng cả 4 lần chi phí lại!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thực thi Thuật toán Tham lam Huffman với Hàng đợi ưu tiên Min-Heap):</b></p>
          <ol>
            <li>Đống cáp ban đầu <code>{3, 4, 5, 6, 9}</code> → Hàn hai cuộn ngắn nhất <code>3 + 4 = 7</code> (Chi phí 1 = <b><code>7</code></b> USD). Đống cáp mới: <code>{5, 6, 7, 9}</code>.</li>
            <li>Trong <code>{5, 6, 7, 9}</code>, hai cuộn ngắn nhất là <code>5</code> và <code>6</code> → Hàn <code>5 + 6 = 11</code> (Chi phí 2 = <b><code>11</code></b> USD). Đống cáp mới: <code>{7, 9, 11}</code>.</li>
            <li>Trong <code>{7, 9, 11}</code>, hai cuộn ngắn nhất là <code>7</code> và <code>9</code> → Hàn <code>7 + 9 = 16</code> (Chi phí 3 = <b><code>16</code></b> USD). Đống cáp mới: <code>{11, 16}</code>.</li>
            <li>Hàn nốt <code>11 + 16 = 27</code> (Chi phí 4 = <b><code>27</code></b> USD).</li>
          </ol>
          <div class="math-block">Tổng chi phí cực tiểu = 7 + 11 + 16 + 27 = <b>61 đô-la</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính tổng theo Độ sâu lá trên Cây nhị phân <span class="m-inline">∑ Lᵢ · dᵢ</span>):</b> Cây nhị phân đầy đủ có 5 lá sẽ có độ sâu các lá là <code>(3, 3, 2, 2, 2)</code> hoặc <code>(4, 4, 3, 2, 1)</code>:<br/>
          • Với cây cân bằng độ sâu <code>(3, 3, 2, 2, 2)</code> (gán cuộn ngắn nhất cho độ sâu lớn nhất): <span class="m-inline">3×3 + 4×3 + 5×2 + 6×2 + 9×2 = 9 + 12 + 10 + 12 + 18 = <b>61</b></span>!<br/>
          • Với cây lệch một bên độ sâu <code>(4, 4, 3, 2, 1)</code>: <span class="m-inline">3×4 + 4×4 + 5×3 + 6×2 + 9×1 = 12 + 16 + 15 + 12 + 9 = 64 &gt; 61</span>!<br/>
          Vì một cây nhị phân đầy đủ 5 lá chỉ có đúng 2 hình dáng không đẳng cấu này nên <b>61 USD</b> chắc chắn là giá trị nhỏ nhất tuyệt đối!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm bài "Hàn 2 cuộn bất kỳ" với bài "Chỉ được hàn 2 cuộn nằm cạnh nhau trên hàng"!</div>Nếu các cuộn cáp xếp cố định trên hàng thẳng và <i>chỉ được hàn 2 cuộn kề nhau</i> thì không dùng Huffman được mà phải dùng Quy hoạch động khoảng <span class="m-inline">dp[i][j]</span> (Matrix Chain / Knuth Yao); còn khi được tự do nhặt 2 cuộn bất kỳ thì Huffman Min-Heap luôn tối ưu tuyệt đối trong <code>O(N log N)</code>!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>61 đô-la</b> (Rẻ hơn 3 đô-la so với cách hàn nối đuôi tuần tự 64 đô-la).`
      },
      exam3: {
        title: 'Đề 3 (Waterloo CCC & Chuyên Tin 2025): Khi Nào Tham Lam Thất Bại? — Bài Toán Đổi Tiền Quy Hoạch Động {1, 6, 10}',
        exam: 'Waterloo CCC (Canada) & Chuyên Tin 2025',
        isRecent2026: true,
        contestRegion: 'us',
        contestYear: 2025,
        twistSummary: 'Bài học ranh giới kinh điển giữa Tham lam và Quy hoạch động: Với hệ tiền xu không chuẩn {1, 6, 10}, thói quen "bốc đồng xu mệnh giá lớn nhất trước" bị sập bẫy hoàn toàn tại số tiền 28 đồng!',
        statementHtml: `
          <p>Hệ thống máy bán hàng tự động của một trạm nghiên cứu sử dụng 3 mệnh giá đồng xu kim loại: <b><code>1 đồng</code>, <code>6 đồng</code> và <code>10 đồng</code></b> (mỗi loại có số lượng không giới hạn).</p>
          <p><b>Câu hỏi:</b> Để trả chính xác số tiền <b><code>28 đồng</code></b>, máy cần nhả ra <b>ít nhất bao nhiêu đồng xu</b>?</p>
        `,
        answerPlaceholder: 'Nhập số đồng xu ít nhất...',
        acceptedAnswers: ['4', '4 dong', '4 đồng', '4 xu', '4 đồng xu'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao thói quen đổi tiền ngoài đời thực (Tham lam) bị sập bẫy?</b> Tiền tệ ngoài đời thực (<code>1, 2, 5, 10</code>) được thiết kế đặc biệt (<i>Canonical Coin System</i>) để bốc đồng lớn nhất luôn đúng. Nhưng với bộ <code>{1, 6, 10}</code>, nếu bốc tham lam hai đồng 10 trước (<code>28 − 20 = 8 = 6 + 1 + 1</code>) bạn sẽ tốn tới <b>5 đồng xu</b>!</li>
            <li><b>Tư duy Quy hoạch động <code>dp[s]</code> (Xét tất cả lựa chọn cho đồng xu cuối cùng):</b> <span class="m-inline">dp[28] = 1 + min(dp[27], dp[22], dp[18])</span>, hoặc xét theo số lượng đồng <code>10</code> được dùng (<code>0, 1</code> hay <code>2</code> đồng 10)!</li>
          </ol>
        `,
        hints: [
          'Cảnh báo bẫy! Nếu bạn lấy nhiều đồng <code>10</code> nhất có thể (<code>10 + 10 + 6 + 1 + 1 = 28</code>), bạn tốn <b><code>5</code> đồng xu</b> — nhưng <code>5</code> CHƯA PHẢI là số đồng xu ít nhất!',
          'Hãy thử <b>bớt đi 1 đồng 10</b> (chỉ dùng đúng <code>1</code> đồng <code>10</code>): phần tiền còn lại là <code>28 − 10 = 18</code> đồng!',
          'Số tiền <code>18</code> đồng có chia hết vừa khít cho mệnh giá <b><code>6</code> đồng</b> mà không tốn một đồng lẻ <code>1</code> nào không?! Tính tổng số đồng xu và chứng minh không thể chỉ dùng <code>3</code> đồng xu!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh không thể ít hơn 4 đồng xu):</b> Mệnh giá lớn nhất là <code>10</code> đồng, nên nếu chỉ dùng <code>≤ 3</code> đồng xu thì tổng số tiền tối đa chỉ đạt được <span class="m-inline">3 × 10 = 30</span>; cụ thể với 3 đồng xu từ <code>{1, 6, 10}</code>: <code>10+10+10 = 30</code>, <code>10+10+6 = 26</code>, <code>10+10+1 = 21</code>, còn mọi tổ hợp khác <code>≤ 10+6+6 = 22 &lt; 28</code> ⇒ Không có tổ hợp 3 đồng xu nào có tổng bằng <code>28</code>!</p>
          <p><b>Bước 2 (Chỉ ra phương án Quy hoạch động đạt đúng 4 đồng xu):</b> Dùng <code>1</code> đồng <code>10</code> và <code>3</code> đồng <code>6</code>:</p>
          <div class="math-block">28 = 10 + 6 + 6 + 6 &nbsp;&nbsp;(Đúng <b>4 đồng xu</b>!)</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảng Quy hoạch động <code>dp[x]</code> chuẩn Chuyên Tin / USACO):</b> Với công thức <span class="m-inline">dp[x] = 1 + min<sub>c ∈ {1,6,10}</sub> dp[x − c]</span>:<br/>
          <code>dp[0] = 0</code> → <code>dp[6] = 1</code> → <code>dp[10] = 1</code> → <code>dp[12] = 2 (6+6)</code> → <code>dp[16] = 2 (10+6)</code> → <code>dp[18] = 3 (6+6+6)</code> → <code>dp[20] = 2 (10+10)</code> → <code>dp[22] = 3 (10+6+6)</code> → tại <code>x = 28</code>:<br/>
          <span class="m-inline">dp[28] = 1 + min(dp[27], dp[22], dp[18]) = 1 + min(4, 3, 3) = <b>4 đồng xu</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Phản ví dụ kinh điển chứng minh "Tham lam ≠ Quy hoạch động"!</div>Hãy nhớ mãi bộ ba mệnh giá <code>{1, 6, 10}</code> (hoặc <code>{1, 3, 4}</code> với tổng <code>6 = 3+3</code> thay vì <code>4+1+1</code>): khi tham lam cục bộ ở bước đầu đẩy phần dư vào những đồng lẻ <code>1</code> vụn vặt, nhường lại một chút ở bước đầu (lấy 10 thay vì 20) sẽ khớp bội số chẵn của mệnh giá trung gian <code>6</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>4 đồng xu</b> (<code>10 + 6 + 6 + 6 = 28</code>, thắng phương án tham lam 5 đồng <code>10+10+6+1+1</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn): Bài Toán Qua Cầu Đêm Với 1 Đèn Pin (1, 2, 5, 10 Phút) — Phá Kỷ Lục 19 Xuống 17 Phút!',
        exam: 'Microsoft Puzzle, USACO & Olympic Toán – Tin',
        twistSummary: 'Bài toán phỏng vấn thuật toán huyền thoại: Đập tan ngộ nhận "luôn để người nhanh nhất cầm đèn dẫn từng người qua cầu" (19 phút) bằng chiến thuật ghép hai người CHẬM NHẤT đi cùng một lượt (17 phút)!',
        statementHtml: `
          <p>Bốn nhà thám hiểm cần vượt qua một cây cầu treo hẹp trong đêm tối với thời gian đi hết cầu của từng người lần lượt là <b><code>1 phút, 2 phút, 5 phút</code> và <code>10 phút</code></b>. Cây cầu có 3 quy định nghiêm ngặt:</p>
          <ul>
            <li>Mỗi lượt chỉ có <b>tối đa 2 người</b> được bước lên cầu;</li>
            <li>Bắt buộc phải cầm theo <b>chiếc đèn pin duy nhất</b> của đoàn (nên nếu còn người ở bờ xuất phát thì phải có 1 người ở bờ đích cầm đèn quay lại);</li>
            <li>Khi 2 người đi cùng nhau, họ phải đi theo tốc độ của <b>người chậm hơn</b>.</li>
          </ul>
          <p><b>Câu hỏi:</b> Thời gian <b>ngắn nhất</b> để cả 4 người đều sang tới bờ bên kia là bao nhiêu phút?</p>
        `,
        answerPlaceholder: 'Nhập tổng thời gian ngắn nhất (phút)...',
        acceptedAnswers: ['17', '17 phut', '17 phút'],
        thinkingHtml: `
          <ol>
            <li><b>Phân tích vì sao cách thông thường tốn <code>19 phút</code>:</b> Nếu cho người <code>1 phút</code> cầm đèn đi kèm lần lượt với <code>10</code> (tốn 10p + 1p về), với <code>5</code> (tốn 5p + 1p về) và với <code>2</code> (tốn 2p), hai con số lớn nhất <code>10</code> và <code>5</code> đều bị tính riêng rẽ (<code>10 + 5 = 15</code> phút đã bay mất cho riêng chiều đi của 2 người chậm)!</li>
            <li><b>Ý tưởng đột phá "Giấu số 5 vào trong số 10":</b> Cách duy nhất để không phải cộng cả <code>10</code> lẫn <code>5</code> là cho <b>hai người chậm nhất <code>(5, 10)</code> đi qua cầu CÙNG MỘT LƯỢT</b> (chỉ tốn <code>10</code> phút thay vì <code>15</code> phút)! Nhưng để không bắt <code>5</code> hoặc <code>10</code> phải cầm đèn chạy ngược về, ta phải <b>cử sẵn người nhanh <code>2 phút</code> sang bờ bên kia đứng đợi từ lượt đầu tiên</b>!</li>
          </ol>
        `,
        hints: [
          'Cẩn thận! Nếu bạn cho người nhanh nhất (<code>1 phút</code>) làm "người lái đò" cầm đèn dẫn từng người qua cầu: <code>(1,10)→10p + 1←1p + (1,5)→5p + 1←1p + (1,2)→2p = 19 phút</code> — <b>19 phút CHƯA PHẢI là ngắn nhất</b>!',
          'Tại sao 19 phút bị lãng phí? Vì người <code>5 phút</code> và người <code>10 phút</code> đi ở hai lượt riêng nên tốn <code>5 + 10 = 15 phút</code>! Nếu cho <b><code>5</code> và <code>10</code> đi qua cầu CÙNG NHAU</b> trong một lượt thì cả hai chỉ tốn tổng cộng <code>10 phút</code>! Nhưng ai ở bờ bên kia sẽ cầm đèn chạy về mà không phải là 5 hay 10?',
          'Hãy đưa hai người nhanh nhất <b><code>(1, 2)</code> sang trước ở Lượt 1</b> (<code>2 phút</code>), cho <code>1</code> cầm đèn về (<code>1 phút</code>), để <code>2</code> đứng trực sẵn ở bờ đích! Tiếp theo cho <code>(5, 10)</code> cùng sang (<code>10 phút</code>) rồi giao đèn cho <code>2</code> chạy về! Hãy cộng đủ 5 chặng xem chỉ tốn bao nhiêu phút!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Lịch trình tối ưu ghép hai người chậm nhất — 17 phút):</b> Với 4 người cần sang bờ và tối đa 2 người qua mỗi lượt sang, bắt buộc phải có ít nhất <code>3</code> lượt đi sang và <code>2</code> lượt cầm đèn quay về (tổng 5 chặng):</p>
          <ol>
            <li><b>Chặng 1 (Đi →):</b> Người <code>1</code> và người <code>2</code> cùng qua cầu → tốn <b><code>2 phút</code></b> (Bờ đích có: <code>1, 2</code>).</li>
            <li><b>Chặng 2 (Về ←):</b> Người <code>1</code> cầm đèn quay về → tốn <b><code>1 phút</code></b> (Để người <code>2</code> chốt sẵn ở bờ đích!).</li>
            <li><b>Chặng 3 (Đi →):</b> Hai người chậm nhất <b><code>5</code> và <code>10</code> cùng qua cầu</b> → chỉ tốn <b><code>10 phút</code></b> (Bờ đích có: <code>2, 5, 10</code>).</li>
            <li><b>Chặng 4 (Về ←):</b> Người <code>2</code> ở bờ đích cầm đèn quay về đón người <code>1</code> → tốn <b><code>2 phút</code></b>.</li>
            <li><b>Chặng 5 (Đi →):</b> Người <code>1</code> và người <code>2</code> cùng qua cầu lần cuối → tốn <b><code>2 phút</code></b>.</li>
          </ol>
          <div class="math-block">T<sub>min</sub> = 2 + 1 + 10 + 2 + 2 = <b>17 phút</b></div>
          <p><b>Bước 2 (Chứng minh không thể dưới 17 phút):</b> Cần ít nhất 5 chặng (3 đi, 2 về). Nếu <code>5</code> và <code>10</code> đi ở 2 chặng khác nhau: 3 chặng đi tốn ít nhất <code>10 + 5 + 2 = 17</code>, cộng 2 chặng về <code>≥ 1 + 1 = 2</code> là <code>≥ 19 phút</code>. Còn nếu <code>5</code> và <code>10</code> đi cùng một chặng (<code>10</code> phút): để tránh 5 hoặc 10 phải quay về, 2 chặng đi kia đều không có 5 và 10 (tức đều là cặp <code>(1, 2)</code> tốn <code>2 + 2 = 4</code> phút), và 2 chặng về không thể cùng là người <code>1</code> (vì lượt <code>(5,10)</code> sang thì <code>1</code> không đi cùng để quay về ngay được!) nên 2 chặng về tốn ít nhất <code>1 + 2 = 3</code> phút ⇒ Tổng <code>≥ 10 + 4 + 3 = 17</code> phút!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức Quy hoạch động tổng quát cho <code>N</code> người <code>t₁ ≤ t₂ ≤ ... ≤ tₙ</code> trong Chuyên Tin!):</b> Để đưa hai người chậm nhất <span class="m-inline">(tₙ₋₁, tₙ)</span> sang sông rồi thu bài toán về <code>N − 2</code> người đầu, chỉ có đúng 2 chiến thuật cạnh tranh nhau:<br/>
          • <i>Chiến thuật A (Người nhanh nhất <span class="m-inline">t₁</span> dẫn từng người):</i> tốn <span class="m-inline">tₙ + t₁ + tₙ₋₁ + t₁ = 2t₁ + tₙ₋₁ + tₙ</span>.<br/>
          • <i>Chiến thuật B (Dùng <span class="m-inline">t₁, t₂</span> làm trạm trung chuyển cho <span class="m-inline">tₙ₋₁, tₙ</span> đi chung):</i> tốn <span class="m-inline">t₂ + t₁ + tₙ + t₂ = t₁ + 2t₂ + tₙ</span>.<br/>
          So sánh hai công thức: Chiến thuật B thắng khi và chỉ khi <b><span class="m-inline">2t₂ &lt; t₁ + tₙ₋₁</span></b>! Với <code>(1, 2, 5, 10)</code>: <span class="m-inline">2×2 = 4 &lt; 1 + 5 = 6</span> nên Chiến thuật B tiết kiệm được đúng <code>6 − 4 = 2</code> phút (<code>19 → 17</code>)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">💡 Khi nào Chiến thuật "Người 1 phút dẫn từng người" LẠI THẮNG?</div>Hãy đổi bộ thời gian thành <code>(1, 4, 5, 10)</code>! Khi đó <span class="m-inline">2t₂ = 8 &gt; t₁ + t₃ = 6</span>: nếu dùng trạm trung chuyển sẽ tốn <code>4 + 1 + 10 + 4 + 4 = 23 phút</code>, trong khi cho người <code>1 phút</code> dẫn từng người chỉ tốn <code>10 + 1 + 5 + 1 + 4 = 21 phút</code>! Nhờ công thức Quy hoạch động <span class="m-inline">min(2t₁ + tₙ₋₁ + tₙ, t₁ + 2t₂ + tₙ)</span>, máy tính luôn chọn trúng phương án tối ưu cho mọi dữ liệu!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>17 phút</b> (<code>(1,2)→2 + 1←1 + (5,10)→10 + 2←2 + (1,2)→2 = 17</code>).`
      }
    }
  ];

  window.DATA_GRADE_6 = (window.DATA_GRADE_6 || []).concat(NEW_G6);
  window.DATA_GRADE_7 = (window.DATA_GRADE_7 || []).concat(NEW_G7);
  window.DATA_GRADE_8 = (window.DATA_GRADE_8 || []).concat(NEW_G8);
  window.DATA_GRADE_9 = (window.DATA_GRADE_9 || []).concat(NEW_G9);

  // Đồng bộ toàn bộ 32 đề mới (96 gợi ý Socratic 3 tầng) vào PEDAGOGY_UPGRADE_128
  const pedMap = window.PEDAGOGY_UPGRADE_128 || (window.PEDAGOGY_UPGRADE_128 = {});
  [].concat(NEW_G6, NEW_G7, NEW_G8, NEW_G9).forEach(item => {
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
