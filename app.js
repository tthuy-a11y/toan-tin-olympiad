/* ==========================================================================
   TOÁN – TIN OLYMPIAD STUDIO V18 — UNIFIED CONTROLLER
   Subtractive Visual Calm • Synchronized Text↔Diagram Walkthrough • Mastery Map
   Spoiler-Free 256 Practice Vault • Sketch Overlay • Context Math Keypad
   ========================================================================== */

(function () {
  const problems = window.PROBLEMS_DATA || [];
  let currentId = null;
  let gradeFilter = '6';
  let subExam = 1;               // 1..4
  let activeSolIdx = 0;          // 0 = Cách 1 focused by default
  let currentStage = 0;          // 0 = Tự giải, 1 = Ý tưởng, 2 = Nhịp chứng minh đầu, 3 = Trọn chứng minh & Đa cách, 4 = Đáp án cuối
  let activeAppView = 'studio';  // 'studio' | 'curriculum' | 'vault' | 'library'
  let libSubTab = 'books';       // 'books' | 'atlas' | 'formulas'
  let activeSolPane = 'idea';    // 'idea' | 'proof' | 'formula' | 'trap' | 'variants'
  let problemCollapsed = false;
  let formulaDrawerOpen = false; // Spoiler-free formula, operation & application primer
  let formulaAtlasGrade = 'all';
  let formulaAtlasDomain = 'all';
  let formulaAtlasQuery = '';

  // Vault (256-Problem Practice Catalog) filters & spoiler-free state
  let catalogGradeFilter = 'all';
  let catalogTradFilter = 'all';
  let catalogStatusFilter = 'all'; // 'all' | 'todo' | 'review' | 'done'
  let catalogSearchQuery = '';
  let catalogShowAnswers = false;  // Default FALSE = Spoiler-Free student practice!

  // Walkthrough, Progressive Proof & Socratic Hints
  let walkthroughTimer = null;
  let hintOpen = false;
  let hintUnlocked = 1;          // 1..3 unlocked count
  let activeHintViewTier = 1;    // Single active visible hint card for visual compactness
  let proofChunksShown = 2;      // Progressive proof step reveal count at Stage 2

  // Mastery & Attempt Coaching State
  let solvedSet = new Set();     // Backward-compatible keys "101-1"
  let masteryMap = {};           // "101-1" -> 'star' | 'solved' | 'review'
  let attemptCountByExam = {};   // "101-1" -> wrong attempt counter
  let usedHintByExam = {};       // "101-1" -> boolean
  let viewedSolByExam = {};      // "101-1" -> boolean
  let notesMap = {};             // "101-1" -> personal scratchpad text

  // 4-Question Smart Practice Sprint
  let sprintItems = [];          // [{ id, examNum, code, shortTitle }]
  let sprintIdx = 0;

  const STAGE_PILL_LABELS = [
    '0·Gốc',
    'B1',
    'B2',
    'B3',
    '4·Đáp án'
  ];

  const STAGE_PILL_TITLES = [
    'Bước 0: Hình gốc ban đầu (Tự giải không lộ đáp án)',
    'Bước 1: Mở gợi mở ý tưởng & bước dựng đầu tiên',
    'Bước 2: Nhịp chứng minh từng bước đồng bộ với mô hình',
    'Bước 3: Đối chiếu đa cách giải & bẫy sai lầm',
    'Bước 4: Kết luận & hình đáp án hoàn chỉnh'
  ];

  const VIZ_STAGE_CAPTIONS = {
    g6_lockers: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cả 100 chiếc tủ từ #1 đến #100 đều đang <b>ĐÓNG</b> trước khi học sinh đi qua.',
      '👣 <b>Bước 1/4:</b> Học sinh #1 đi qua mở toàn bộ 100 chiếc tủ (mọi bội số của 1).',
      '🔎 <b>Bước 2/4:</b> Sau lượt HS #10, xét Tủ #9 — các ước bắt cặp <code>(1,9)</code> còn ước <code>(3×3)★</code> đứng lẻ một mình làm tủ <b>MỞ</b>!',
      '⚖️ <b>Bước 3/4:</b> Xét Tủ #24 sau lượt HS #36 — có 8 ước đi đủ 4 cặp <code>(1,24), (2,12), (3,8), (4,6)</code> nên Mở rồi Đóng triệt tiêu!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sau đủ 100 lượt, chỉ đúng <b>10 tủ số chính phương</b> (1, 4, 9, 16, 25, 36, 49, 64, 81, 100) còn MỞ!'
    ],
    g6_telescope: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phân số đầu tiên <code>1/(1×2) = 1 − 1/2</code> phủ đúng nửa bên phải <code>[1/2, 1]</code> của thanh đơn vị.',
      '👣 <b>Bước 1/4:</b> Ghép thêm mảnh thứ hai <code>1/(2×3) = 1/2 − 1/3</code> nối khít vào mốc <code>1/2</code>, triệt tiêu <code>−1/2 + 1/2</code>!',
      '🔎 <b>Bước 2/4:</b> Ghép tới <code>N = 4</code> mảnh — toàn bộ các vách nối ở giữa triệt tiêu dây chuyền, chỉ còn trống đoạn đỏ <code>[0, 1/5]</code>.',
      '📐 <b>Bước 3/4:</b> Mở rộng tới <code>N = 15</code> mảnh — tổng độ dài luôn bằng <code>1</code> trừ đi mẩu đỏ còn thiếu <code>1/(N+1)</code> ở đầu trái.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>N = 99</code>, các số hạng giữa khử sạch, còn lại <b>S = 1 − 1/100 = 99/100</b>!'
    ],
    g6_venn: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Lớp có 40 bạn: CLB Toán 25 bạn, CLB Python 22 bạn và 5 bạn chỉ chơi Cờ vua ở bên ngoài.',
      '👣 <b>Bước 1/4:</b> Tách 5 bạn Cờ vua ra khỏi vùng xét ⇒ Hợp hai vòng tròn <code>|Toán ∪ Python|</code> có đúng <code>40 − 5 = 35</code> bạn.',
      '🔎 <b>Bước 2/4:</b> Đối chiếu thanh độ dài: tổng <code>25 + 22 = 47</code> vượt quá <code>35</code> là vì phần giao ở giữa bị cộng lặp 2 lần!',
      '📐 <b>Bước 3/4:</b> Số bạn ở phần giao chính bằng phần đếm thừa: <code>47 − 35 = 12</code> bạn (suy ra Chỉ Toán = 13, Chỉ Python = 10).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có đúng <b>12 học sinh</b> tham gia cả hai CLB (kiểm chứng: <code>13 + 12 + 10 + 5 = 40</code>)!'
    ],
    g6_drone: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tại <code>t = 0h</code>, An (8 km/h) và Bình (7 km/h) cách nhau 30 km; Drone (20 km/h) bắt đầu xuất phát từ xe An.',
      '👣 <b>Bước 1/4:</b> Drone bay tới gặp xe Bình lần đầu tại <code>t ≈ 1.11 giờ</code> rồi lập tức quay đầu bay ngược về phía An.',
      '🔎 <b>Bước 2/4:</b> Drone gặp lại An tại <code>t ≈ 1.59 giờ</code> — thay vì cộng vô hạn đoạn zíc-zắc, hãy nhìn trục thời gian tổng!',
      '📐 <b>Bước 3/4:</b> Hai xe đạp tiến lại gần nhau với vận tốc gộp <code>8 + 7 = 15 km/h</code> nên sẽ chạm mặt sau đúng <code>30 / 15 = 2 giờ</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Drone bay đều 20 km/h liên tục suốt đúng 2.00 giờ ⇒ Tổng quãng đường = <b>20 × 2 = 40 km</b>!'
    ],
    g6_modlcm: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Minh họa xếp hàng theo nhóm 3, nhóm 4, nhóm 5 với một sĩ số thử ban đầu (chưa thỏa thiếu đều 1 người).',
      '👣 <b>Bước 1/4:</b> Ý tưởng đột phá — Mượn thêm <b>"+1 Học sinh ảo"</b> (vòng tròn vàng) đứng lấp vào ô trống ở hàng cuối!',
      '🔎 <b>Bước 2/4:</b> Khi có thêm 1 học sinh ảo, cả 3 kiểu xếp hàng 3, 4, 5 đều phải vừa khít không dư ⇒ <code>N + 1</code> là bội chung của 3, 4, 5.',
      '📐 <b>Bước 3/4:</b> Ta có <code>BCNN(3, 4, 5) = 60</code>; trong khoảng từ 100 đến 150 chỉ có duy nhất bội chung <code>N + 1 = 120</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trả lại 1 học sinh ảo ⇒ Sĩ số thật của khối là <b>N = 120 − 1 = 119 học sinh</b>!'
    ],
    g6_twosquares: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông trái cạnh 8 cm đặt sát hình vuông phải cạnh <code>x</code> chưa biết. Cần tìm diện tích tam giác xanh <code>ACF</code>.',
      '👣 <b>Bước 1/4:</b> Kẻ đường chéo phụ <code>BF</code> — cả <code>AC</code> và <code>BF</code> đều tạo góc 45° với đáy nên <b>BF song song với đáy AC</b>!',
      '🔎 <b>Bước 2/4:</b> Khi cạnh <code>x</code> thay đổi, đỉnh <code>F</code> chỉ trượt dọc đường ray song song với <code>AC</code> nên chiều cao hạ xuống <code>AC</code> không đổi!',
      '🧲 <b>Bước 3/4:</b> Kéo trượt chậm đỉnh <code>F</code> trùng khít về <code>B</code> (<code>x → 0</code>) — tam giác <code>ACF</code> giữ nguyên diện tích và biến thành <code>△ABC</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> <b>S(ACF) = S(ABC) = (8 × 8) / 2 = 32 cm²</b> (bất biến với mọi giá trị <code>x</code>)!'
    ],
    g7_pigeonhole: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba khay phân loại màu (Đỏ, Xanh, Đen) đang trống 0 chiếc; vạch đứt xanh là mục tiêu 6 chiếc (3 đôi) cùng màu.',
      '👣 <b>Bước 1/4:</b> Kịch bản xấu nhất — 3 chiếc đầu tiên rơi rải đều mỗi màu 1 chiếc <code>[1, 1, 1]</code>, chưa ghép được đôi nào.',
      '🔎 <b>Bước 2/4:</b> Tiếp tục bốc xấu nhất lên 9 chiếc <code>[3, 3, 3]</code> — số tất luôn bị san phẳng để cản không cho cột nào bứt lên 6.',
      '⚠️ <b>Bước 3/4:</b> Trạng thái kẹt cực đại tại <b>15 chiếc</b> <code>[5, 5, 5]</code> — cả 3 cột đều sát nút vạch 6 chiếc nhưng vẫn chưa đủ 3 đôi cùng màu!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bốc thêm chiếc thứ <b>16</b> bắt buộc rơi vào 1 trong 3 cột ⇒ Chắc chắn đạt <b>6 chiếc cùng màu</b> (Đáp số: <b>16</b>)!'
    ],
    g7_gridpaths: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sơ đồ lưới phố từ <code>A(0,0)</code> đến <code>B(6,4)</code> (chỉ đi Đông/Bắc), ngã tư <code>X(3,2)</code> bị rào chắn công trường ✕.',
      '👣 <b>Bước 1/4:</b> Xuất phát từ <code>A = 1</code>, cộng dồn số cách đi theo từng đường chéo tới <code>x + y = 3</code> (mỗi nút = Trái + Dưới).',
      '🔎 <b>Bước 2/4:</b> Làn sóng chạm đường chéo <code>x + y = 5</code> chứa công trường <code>X(3,2)</code> — khóa cứng số đường đi qua <code>X</code> bằng <b>0</b>!',
      '📐 <b>Bước 3/4:</b> Cộng dồn tiếp vòng qua công trường tới đường chéo <code>x + y = 8</code> trên bảng quy hoạch động.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đích <code>B(6,4)</code> nhận đúng <b>110 lộ trình</b> (khớp công thức phần bù <code>C(10,4) − C(5,2)×C(5,2) = 210 − 100 = 110</code>)!'
    ],
    g7_lever: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bên trái có 300 ml dung dịch A (15%), điểm tựa đặt tại nồng độ mục tiêu 25%; cần tìm lượng dung dịch B (40%) bên phải.',
      '👣 <b>Bước 1/4:</b> Xác định độ dài hai cánh tay đòn tới điểm tựa 25%: bên trái <code>25 − 15 = 10</code>, bên phải <code>40 − 25 = 15</code>.',
      '🔎 <b>Bước 2/4:</b> Thử rót 130 ml bình B — mô-men phải (<code>130×15 = 1950</code>) chưa đủ thắng mô-men trái (<code>300×10 = 3000</code>), thanh còn nghiêng trái.',
      '⚖️ <b>Bước 3/4:</b> Thử rót 300 ml bình B — mô-men phải (<code>4500</code>) nặng hơn mô-men trái làm thanh đòn bẩy nghiêng hẳn sang phải.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cân bằng mô-men <code>300 × 10 = V_B × 15</code> ⇒ Rót chính xác <b>V_B = 200 ml</b> dung dịch 40%!'
    ],
    g7_antbox: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Hình hộp chữ nhật <code>12 × 5 × 4 cm</code>; con kiến cần bò trên bề mặt từ đỉnh <code>A</code> tới đỉnh đối diện <code>B</code>.',
      '👣 <b>Bước 1/4:</b> Xét đường bò vượt qua điểm <code>P</code> trên cạnh chung giữa mặt trước (12×4) và mặt nắp trên (12×5).',
      '🔎 <b>Bước 2/4:</b> Mở phẳng chậm nắp hộp 3D xuống cùng mặt phẳng 2D với mặt trước thành hình chữ nhật trải phẳng <code>12 × (4 + 5)</code>!',
      '📐 <b>Bước 3/4:</b> Dịch điểm <code>P</code> về vị trí thẳng hàng để kéo căng đường gấp khúc <code>AP + PB</code> thành đoạn thẳng <code>AB</code> ngắn nhất!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Áp dụng Pythagore trên hình phẳng tối ưu: <b>AB = √(12² + 9²) = √225 = 15 cm</b>!'
    ],
    g7_laser: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phòng gương chữ nhật <code>6 m × 4 m</code> với 4 cảm biến góc A, B, C, D; tia laser phóng góc 45° từ góc <code>A(0,0)</code>.',
      '👣 <b>Bước 1/4:</b> Nhịp 1 — Tia laser đi chéo 45° chạm gương trên lần đầu tiên tại tọa độ <code>(4, 4)</code> (#1).',
      '🔎 <b>Bước 2/4:</b> Nhịp 2 &amp; 3 — Tia bật sang chạm gương phải tại <code>(6, 2)</code> (#2) rồi chạm tiếp gương dưới tại <code>(4, 0)</code> (#3).',
      '⚡ <b>Bước 3/4:</b> Nhịp 4 — Từ <code>(4, 0)</code> tia laser bắn trúng thẳng cảm biến góc <b>D(0, 4)</b> sau đúng <b>3 lần phản xạ</b>!',
      '🎯 <b>Đáp án cuối &amp; Nhân bản gương (Bước 4/4):</b> Lật gương thành ô vuông ảo <code>BCNN(6,4) = 12 m</code> (2 ngang × 3 dọc) ⇒ Cắt <code>(2−1)+(3−1) = 3</code> vách tới góc <b>D</b>!'
    ],
    g7_domino: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bàn cờ vua <code>8 × 8</code> bị cắt bỏ 2 ô ở hai góc đối diện <code>(0,0)</code> và <code>(7,7)</code>, còn lại 62 ô trống.',
      '👣 <b>Bước 1/4:</b> Đánh dấu màu Sáng (S) và Tối (T) — hai góc đối diện cùng nằm trên đường chéo chẵn nên đều là ô <b>SÁNG</b> (còn 30 Sáng, 32 Tối)!',
      '🚫 <b>Bước 2/4:</b> Mỗi viên Domino luôn phủ 1 Sáng + 1 Tối ⇒ Đặt tối đa 30 viên chỉ phủ được 30 Sáng + 30 Tối, luôn dư ra <b>2 ô Tối lẻ loi</b>!',
      '✨ <b>Bước 3/4:</b> Mở rộng Định lý Gomory — nếu cắt 1 Sáng + 1 Tối bất kỳ, vẽ đường chu trình khép kín Hamilton đi qua 64 ô bàn cờ.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bỏ 2 góc đối diện thì <b>KHÔNG THỂ lát kín</b>; còn bỏ 1 ô Sáng + 1 ô Tối bất kỳ thì luôn lát kín được 31 viên!'
    ],
    g8_modpower: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát chữ số tận cùng (đồng hồ <code>mod 10</code>) của tổng <code>2ᵏ + 3ᵏ + 7ᵏ</code> bắt đầu từ <code>k = 1</code>.',
      '👣 <b>Bước 1/4:</b> Tăng lên <code>k = 2</code>: ta có <code>2² ≡ 4</code>, <code>3² ≡ 9</code>, <code>7² ≡ 9 (mod 10)</code> ⇒ Tổng tận cùng là <code>(4+9+9) mod 10 = 2</code>.',
      '🔎 <b>Bước 2/4:</b> Mở trọn bảng 4 cột <code>k = 1..4</code> — cả ba lũy thừa <code>2ᵏ, 3ᵏ, 7ᵏ</code> đều lặp lại chữ số tận cùng theo <b>chu kỳ 4 nhịp</b>!',
      '📐 <b>Bước 3/4:</b> Kiểm chứng tại <code>k = 6</code> (chia 4 dư 2) — bộ ba chữ số tận cùng quay lại <code>(4, 9, 9)</code> giống hệt bậc <code>k = 2</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vì <code>2026 = 4 × 506 + 2</code> (dư 2), chữ số tận cùng bằng đúng nhịp 2: <b>(4 + 9 + 9) mod 10 = 2</b>!'
    ],
    g8_sfft: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhánh đường cong thực <code>1/x + 1/y = 1/6</code> (hay <code>xy − 6x − 6y = 0</code>), cần lọc các điểm tọa độ nguyên dương.',
      '👣 <b>Bước 1/4:</b> Kẻ hai đường tiệm cận vàng <code>x = 6</code> và <code>y = 6</code> — vì <code>1/x &lt; 1/6</code> nên mọi nghiệm nguyên dương đều có <code>x &gt; 6, y &gt; 6</code>.',
      '🔎 <b>Bước 2/4:</b> Thủ thuật nhân tử Simon (SFFT) — cộng bù ô góc vuông <b>6 × 6 = 36</b> vào hai vế để đóng thành tích <code>(x − 6)(y − 6) = 36</code>!',
      '📐 <b>Bước 3/4:</b> Số <code>36 = 2² × 3²</code> có <code>(2+1)(2+1) = 9</code> ước dương ⇒ Xuất hiện đúng 9 điểm lưới nguyên màu xanh trên đồ thị!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phương trình có đúng <b>9 cặp nghiệm nguyên dương</b> (bấm vào từng nút nghiệm để xem hình chữ nhật diện tích tương ứng)!'
    ],
    g8_masspoints: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> có diện tích 120 cm², <code>BD:DC = 1:2</code>, <code>AE:EC = 3:1</code>, hai đường cắt nhau tại <code>P</code>. Tìm <code>S(ABP)</code>.',
      '👣 <b>Bước 1/4:</b> Đặt quả nặng <code>m<sub>C</sub> = 3</code> ⇒ Cân bằng đòn bẩy <code>BC</code> tại điểm tựa <code>D</code> suy ra <code>m<sub>B</sub> = 6</code> và khối lượng gộp tại D là <code>m<sub>D</sub> = 9</code>.',
      '🔎 <b>Bước 2/4:</b> Cân bằng cạnh <code>AC</code> tại <code>E</code> cho <code>m<sub>A</sub> = 1</code> ⇒ Trên thanh <code>AD</code> cân bằng tại P ta thu được ngay tỉ số <b>AP : PD = 9 : 1</b>!',
      '📐 <b>Bước 3/4:</b> Ta có <code>S(ABD) = (1/3)·120 = 40 cm²</code>; mà <code>AP/AD = 9/10</code> nên <code>S(ABP) = (9/10) × 40 = 36 cm²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> <b>S(ABP) = 36 cm²</b> (ba mảnh quanh P có diện tích 36 cm², 72 cm², 12 cm² cộng lại đúng bằng 120 cm²)!'
    ],
    g8_geomprob: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông tọa độ <code>60 × 60 = 3600</code> biểu diễn cặp thời điểm đến <code>(x, y)</code> ngẫu nhiên của An và Bình.',
      '👣 <b>Bước 1/4:</b> Kẻ đường chéo tâm <code>y = x</code> — nơi hai bạn đến đúng cùng một lúc (chênh lệch 0 phút).',
      '🔎 <b>Bước 2/4:</b> Mở rộng sang hai bên đường chéo <code>±15</code> phút để tạo thành dải lục giác xanh <code>|x − y| ≤ 15</code> (miền gặp được nhau)!',
      '📐 <b>Bước 3/4:</b> Trừ phần bù — hai tam giác vuông màu đỏ không gặp nhau ở hai góc có cạnh <code>60 − 15 = 45</code>, ghép lại thành hình vuông <code>45² = 2025</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xác suất gặp nhau = <b>(3600 − 2025) / 3600 = 7/16</b> (43.75%), đối chiếu trực tiếp với 500 chấm mô phỏng!'
    ],
    g8_cauchy: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát đồ thị biểu thức <code>P = 4/x + 9/y</code> (với <code>x + y = 5</code>) tại một vị trí thử ban đầu <code>x = 1.20</code>.',
      '👣 <b>Bước 1/4:</b> Thử đoán điểm đối xứng <code>x = y = 2.5</code> ⇒ Được <code>P = 5.200</code>, chấm cam vẫn nằm lệch bên phải đáy thấp nhất của đường cong!',
      '🚫 <b>Bước 2/4:</b> Cảnh báo bẫy Cauchy sai (<code>4.80</code>) — đường đứt đỏ 4.80 nằm lơ lửng dưới đáy vì điều kiện dấu bằng <code>4/x = 9/y</code> và <code>x = y</code> xung đột!',
      '📐 <b>Bước 3/4:</b> Dùng bất đẳng thức Cauchy–Schwarz (Titu): <code>4/x + 9/y ≥ (2+3)² / (x+y) = 25/5 = 5</code>, dấu bằng khi <code>x/2 = y/3 = 1</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị nhỏ nhất <b>P<sub>min</sub> = 5</b> đạt được chính xác tại điểm rơi <b>(x = 2, y = 3)</b>!'
    ],
    g8_nim: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mô hình thu nhỏ 21 viên sỏi (cùng chia 5 dư 1 giống 2026 viên), mỗi lượt được bốc từ 1 đến 4 viên.',
      '👣 <b>Bước 1/4:</b> Phân tích ngược từ cuối — <code>0</code> là Thua (L); từ <code>1, 2, 3, 4</code> đều bốc hết về 0 trong 1 nước nên mang nhãn Thắng (W).',
      '🔎 <b>Bước 2/4:</b> Mở ô số <code>5</code> — bốc 1, 2, 3 hay 4 viên từ 5 đều để lại <code>{4, 3, 2, 1}</code> toàn vị trí Thắng cho đối thủ ⇒ <b>5 là Tử huyệt (L)</b>!',
      '📐 <b>Bước 3/4:</b> Quy nạp chu kỳ 5 — mọi bội số của 5 (<code>0, 5, 10, 15, 20, ..., 2025</code>) đều là các chốt Tử huyệt (L)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vì <code>2026 ≡ 1 (mod 5)</code>, An (đi trước) chắc chắn thắng bằng cách <b>bốc 1 viên ở nước đầu</b> rồi luôn bốc bù tròn 5!'
    ],
    g9_vieta: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Parabol <code>y = x² − 4x + 1</code> cắt trục hoành tại hai nghiệm vô tỉ <code>x₁, x₂</code> với <code>x₁ + x₂ = 4</code>, <code>x₁x₂ = 1</code>.',
      '👣 <b>Bước 1/4:</b> Khởi tạo tổng bậc 1 từ Định lý Viète: <b>S₁ = x₁ + x₂ = 4</b> (không giải nghiệm căn thức).',
      '🔎 <b>Bước 2/4:</b> Nâng lên tổng bình phương bậc 2: <b>S₂ = S₁² − 2P = 4² − 2(1) = 14</b>.',
      '📐 <b>Bước 3/4:</b> Dùng hệ thức truy hồi Newton <code>Sₙ = 4·Sₙ₋₁ − Sₙ₋₂</code> để tính bậc 3: <b>S₃ = 4(14) − 4 = 52</b>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Áp dụng thêm một nhịp truy hồi cho bậc 4: <b>S₄ = x₁⁴ + x₂⁴ = 4(52) − 14 = 194</b>!'
    ],
    g9_circles: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai đường tròn bán kính <code>R₁ = 9</code> và <code>R₂ = 4</code> tiếp xúc ngoài trên mặt đất; tìm bán kính viên bi nhỏ <code>r</code> kẹt ở giữa.',
      '👣 <b>Bước 1/4:</b> Dựng hình thang vuông nối hai tâm lớn <code>O₁O₂</code> — tính theo Pythagore được đoạn tiếp điểm lớn trên đất là <code>2√(R₁R₂) = 12 cm</code>!',
      '🔎 <b>Bước 2/4:</b> Dựng tiếp hai hình thang vuông nhỏ nối tâm viên bi <code>r</code> với hai tâm lớn ⇒ Hai đoạn tiếp điểm con là <code>2√(9r)</code> và <code>2√(4r)</code>.',
      '📐 <b>Bước 3/4:</b> Cộng hai đoạn thẳng trên mặt đất: <code>2√(9r) + 2√(4r) = 12</code> ⇒ Chia cả hai vế cho <code>2√(36r)</code> thu được <code>1/√r = 1/3 + 1/2 = 5/6</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>√r = 6/5</code> bình phương lên thu được bán kính viên bi <b>r = 36/25 = 1.44 cm</b>!'
    ],
    g9_fibbinary: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát cơ sở tại độ dài <code>n = 2</code> bit: có <b>3 chuỗi hợp lệ</b> (<code>00, 01, 10</code>), chỉ loại chuỗi <code>11</code>.',
      '👣 <b>Bước 1/4:</b> Xét <code>n = 3</code> bit — phân hoạch thành 2 nhánh rời nhau theo đuôi: kết thúc bằng <code>"0"</code> (3 chuỗi) + kết thúc bằng <code>"01"</code> (2 chuỗi) = <b>5 chuỗi</b>.',
      '🔎 <b>Bước 2/4:</b> Thiết lập công thức truy hồi Fibonacci <code>F(n) = F(n−1) + F(n−2)</code> và mở bảng tới <code>n = 5</code> (<code>F(5) = 13</code>).',
      '📐 <b>Bước 3/4:</b> Cộng dồn tuần tự từng cột lên tới <code>n = 8</code>: <code>F(6) = 21 → F(7) = 34 → F(8) = 55</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>n = 10</code> bit: <code>F(9) = 89</code> ⇒ <b>F(10) = 89 + 55 = 144 chuỗi nhị phân</b> hợp lệ!'
    ],
    g9_orthocenter: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác nhọn <code>ABC</code> (cạnh 13, 14, 15) nội tiếp đường tròn <code>(O)</code>, ba đường cao đồng quy tại trực tâm <code>H</code>. Tìm <code>AH</code>.',
      '👣 <b>Bước 1/4:</b> Kéo dài đường cao <code>AD</code> cắt đường tròn <code>(O)</code> tại <code>H\'</code> — chứng minh được <b>H\' đối xứng với trực tâm H qua cạnh BC</b> (<code>DH = DH\'</code>)!',
      '🔎 <b>Bước 2/4:</b> Dùng phương tích hai dây cắt nhau tại <code>D</code>: <code>AD·DH\' = BD·DC = 5 × 9 = 45</code>; biết <code>AD = 12</code> tính ra <code>DH = 3.75 ⇒ AH = 8.25</code>!',
      '📐 <b>Bước 3/4:</b> Kẻ thêm đường kính phụ <code>BK</code> — tứ giác <code>AHCK</code> là hình bình hành nên chứng minh được định lý bất biến <b>AH = 2·OM</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử kéo trượt đỉnh <code>A</code> trên cung tròn — hình dạng tam giác đổi nhưng <b>AH = 33/4 = 8.25</b> luôn bất biến!'
    ],
    g9_expdioph: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng thử các số mũ tự nhiên <code>x = 0, 1, 2...</code> cho phương trình nghiệm nguyên <code>2ˣ + 57 = y²</code>.',
      '👣 <b>Bước 1/4:</b> Bật sàng đồng dư <code>mod 3</code> — mọi ô <b>x LẺ</b> đều làm vế trái chia 3 dư 2 nên bị gạch đỏ loại sạch (vì <code>y² mod 3 ∈ {0, 1}</code>)!',
      '🔎 <b>Bước 2/4:</b> Thay <code>x = 2k</code> (chẵn) để đưa về hiệu hai bình phương: <code>y² − (2ᵏ)² = 57 ⇔ (y − 2ᵏ)(y + 2ᵏ) = 57 = 1×57 = 3×19</code>!',
      '📐 <b>Bước 3/4:</b> Đối chiếu góc nhìn kẹp bình phương — với mọi <code>x = 2k ≥ 10</code>, <code>2²ᵏ + 57</code> luôn bị kẹp chặt giữa <code>(2ᵏ)²</code> và <code>(2ᵏ + 1)²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải cặp ước <code>(3, 19)</code> được <code>2ᵏ = 8 ⇒ k = 3</code> ⇒ Nghiệm nguyên không âm duy nhất là <b>(x, y) = (6, 11)</b>!'
    ],
    g9_markov: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tại <code>n = 0</code> giây, con bọ xuất phát ở đỉnh <code>A</code> của tam giác <code>ABC</code> với xác suất <code>P₀ = 1</code> (100%).',
      '👣 <b>Bước 1/4:</b> Sau <code>n = 1</code> giây, con bọ bắt buộc nhảy sang <code>B</code> hoặc <code>C</code> nên xác suất nó đứng ở <code>A</code> sụt về <b>P₁ = 0</b>.',
      '🔎 <b>Bước 2/4:</b> Tính tiếp tới <code>n = 3</code> giây theo hệ thức truy hồi trạng thái <code>aₙ = 2ⁿ⁻¹ − aₙ₋₁</code> (số đường về A ở bước n bằng số đường không ở A bước trước).',
      '📐 <b>Bước 3/4:</b> Dừng tại đúng mốc đề hỏi <code>n = 6</code> giây: <code>a₆ = 22</code> lộ trình về A trên không gian mẫu <code>2⁶ = 64</code> ⇒ <b>P₆ = 22/64 = 11/32</b>!',
      '🎯 <b>Đáp án cuối &amp; Hội tụ Markov (Bước 4/4):</b> Chốt đáp án <b>11/32</b> (34.38%) và quan sát đồ thị hội tụ êm về phân phối dừng <code>1/3</code>!'
    ],
    g6_placevalue: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ava viết số 3 chữ số <code>N = abc</code>; Brandon viết thêm chữ số <code>d</code> vào bên phải làm số tăng đúng <code>2024</code>.',
      '👣 <b>Bước 1/4:</b> Dịch hàng thập phân — viết thêm <code>d</code> biến <code>N</code> thành <b>10 khối N</b> cộng thêm mẩu đơn vị <code>d</code> (tức <code>10N + d</code>).',
      '🔎 <b>Bước 2/4:</b> Trừ đi 1 khối <code>N</code> gốc ban đầu ⇒ Phần chênh lệch <code>2024</code> chính là <b>9N + d = 2024</b>!',
      '📐 <b>Bước 3/4:</b> Vì <code>0 ≤ d ≤ 9</code> và <code>2024</code> chia <code>9</code> dư <code>8</code> (<code>2+0+2+4 = 8</code>), chữ số ghép đuôi bắt buộc là <b>d = 8</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thương số <code>2016 ÷ 9 = 224</code> ⇒ Số gốc <code>224</code>, viết thêm <b>8</b> được <code>2248</code> (<code>2248 − 224 = 2024</code>)!'
    ],
    g6_coinstack: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồng xu Vàng dày <code>1 mm</code>, đồng xu Bạc dày <code>3 mm</code>. Cần xếp cột xu cao đúng <code>8 mm</code> (thứ tự có phân biệt).',
      '👣 <b>Bước 1/4:</b> Nhóm dùng <code>0</code> xu Bạc (8 xu Vàng 1 mm): chỉ có duy nhất <b>1 cột</b>.',
      '🔎 <b>Bước 2/4:</b> Nhóm dùng <code>1</code> xu Bạc + <code>5</code> xu Vàng (6 đồng xu): dịch chuyển xu Bạc qua 6 tầng tạo thêm <b>6 cột</b>.',
      '📐 <b>Bước 3/4:</b> Nhóm dùng <code>2</code> xu Bạc + <code>2</code> xu Vàng (4 đồng xu): chọn 2 trong 4 vị trí đặt xu Bạc có <code>C(4,2) = 6</code> cột!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng cộng có <b>1 + 6 + 6 = 13 cách xếp</b> (khớp bảng truy hồi <code>F(h) = F(h−1) + F(h−3)</code> tại <code>h = 8</code>)!'
    ],
    g7_mountains: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai đỉnh núi vuông góc 90° cao <code>8 ft</code> và <code>12 ft</code> (sườn dốc 45°), tổng diện tích tranh kính là <code>183 ft²</code>.',
      '👣 <b>Bước 1/4:</b> Tách hai ngọn núi rời nhau — mỗi tam giác vuông cân cao <code>H</code> có đáy <code>2H</code> nên diện tích là <code>H²</code> (<code>8² = 64</code> và <code>12² = 144</code>).',
      '🔎 <b>Bước 2/4:</b> Khi hai sườn 45° giao nhau ở độ cao <code>h</code>, miền chồng lấn ở giữa cũng là tam giác vuông cân diện tích <b>h²</b>!',
      '📐 <b>Bước 3/4:</b> Kéo trượt hai đỉnh núi lại gần tới khi diện tích hợp <code>64 + 144 − h² = 208 − h²</code> giảm về đúng <code>183 ft²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>208 − h² = 183 ⇒ h² = 25</code> chốt độ cao giao điểm <b>h = 5 ft</b>!'
    ],
    g7_infcheese: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tảng phô mai hình vuông nguyên vẹn (diện tích <code>1</code>) trước khi Sarika, Dev và Rajiv luân phiên cắt một nửa.',
      '👣 <b>Bước 1/4:</b> Nhát cắt thứ 1 — Sarika ăn nửa bên trái (<code>1/2</code> tảng phô mai).',
      '🔎 <b>Bước 2/4:</b> Hết Vòng 1 (3 lượt): Sarika <code>1/2</code>, Dev <code>1/4</code>, Rajiv <code>1/8</code> ⇒ Tỉ lệ phần ăn giữa ba bạn là <b>4 : 2 : 1</b>!',
      '📐 <b>Bước 3/4:</b> Vòng 2 lặp lại tự đồng dạng y hệt trên mẩu góc <code>1/8</code> còn lại (<code>1/16</code>, <code>1/32</code>, <code>1/64</code>), giữ nguyên tỉ lệ <code>4 : 2 : 1</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khi ăn tới vô hạn, Sarika chiếm đúng <code>4</code> phần trên <code>4 + 2 + 1 = 7</code> phần ⇒ Đáp số <b>4/7</b>!'
    ],
    g8_passcode: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mật khẩu gồm 4 ô khóa lấy từ <code>{1..9}</code> (không có 0), cần đúng 1 số chẵn và đúng 1 số nguyên tố.',
      '👣 <b>Bước 1/4:</b> Phân hoạch <code>{1..9}</code> thành 4 rổ rời nhau nhờ chữ số bản lề <b>{2}</b> (vừa chẵn vừa nguyên tố), <code>{4,6,8}</code>, <code>{3,5,7}</code> và <code>{1,9}</code>!',
      '🔎 <b>Bước 2/4:</b> Nhánh 1 (Có số <code>2</code>): chọn 1 trong 4 ô đặt số <code>2</code>, cả 3 ô kia chỉ được lấy từ <code>{1, 9}</code> ⇒ <code>4 × 2³ = 32</code> mã.',
      '📐 <b>Bước 3/4:</b> Nhánh 2 (Không có số <code>2</code>): đặt 1 số từ <code>{4,6,8}</code> và 1 số từ <code>{3,5,7}</code> vào <code>4×3 = 12</code> cặp ô, 2 ô còn lại từ <code>{1,9}</code> ⇒ <code>12 × 9 × 4 = 432</code> mã.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai nhánh rời nhau: <b>32 + 432 = 464 mật khẩu</b> hợp lệ!'
    ],
    g8_median25: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chia 25 số <code>1..25</code> thành 5 hàng (5 nhóm); cách chia tự nhiên đang cho trung vị của 5 trung vị là <code>M = 13</code>.',
      '👣 <b>Bước 1/4:</b> Sắp mỗi hàng tăng dần từ trái qua phải và sắp cột trung vị (cột 3) tăng dần từ trên xuống ⇒ <code>M</code> nằm ở <b>tâm bảng (3, 3)</b>.',
      '🔎 <b>Bước 2/4:</b> Khóa góc trái-trên <code>3 × 3</code> (9 ô màu vàng) — cả 9 ô này đều <code>≤</code> trung vị hàng của chúng và <code>≤ M</code> ⇒ Bắt buộc <b>M ≥ 9</b>!',
      '📐 <b>Bước 3/4:</b> Dồn đúng 9 số nhỏ nhất <code>{1..9}</code> lấp đầy khối góc <code>3 × 3</code> (ba nhóm đầu có trung vị <code>3, 6, 9</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dãy 5 trung vị <code>[3, 6, 9, 12, 17]</code> đạt cực tiểu chính xác <b>M<sub>min</sub> = 9</b>!'
    ],
    g9_semicircle: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nửa đường tròn lớn đường kính <code>AB</code> có dây <code>CD = 16 ∥ AB</code> tiếp xúc với nửa đường tròn khoét bên dưới.',
      '👣 <b>Bước 1/4:</b> Hạ <code>OM ⊥ CD</code> từ tâm lớn <code>O</code> ⇒ <code>MC = MD = 8</code>, và khoảng cách giữa hai đường song song <code>CD, AB</code> bằng đúng bán kính nhỏ <b>r</b>!',
      '🔎 <b>Bước 2/4:</b> Dựng tam giác vuông <code>△OMC</code> có cạnh huyền <code>R</code> và hai cạnh góc vuông <code>r, 8</code> ⇒ <b>R² − r² = 8² = 64</b>!',
      '📐 <b>Bước 3/4:</b> Thử suy biến cực hạn <code>r → 0</code>: dây <code>CD = 16</code> hạ xuống thành đường kính <code>AB = 16 (R = 8)</code> ⇒ Diện tích nửa hình tròn = <code>32π</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích phần tô đậm = <code>½π(R² − r²) = ½π(64) = <b>32π</b></code> (<b>k = 32</b> bất biến dù kéo đổi R hay dịch tâm nhỏ)!'
    ],
    g9_percolation: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng <code>6 × 6</code> của đề Chuyên Toán Hà Nội 2024–2025: ô trắng kề cạnh <code>≥ 2</code> ô đỏ sẽ hóa đỏ ở bước kế tiếp.',
      '👣 <b>Bước 1/4:</b> Thử <code>k = 5</code> ô chéo: chu vi ban đầu <code>P₀ = 20 &lt; 24</code> nên lan tối đa 25 ô rồi bị đóng băng — chứng tỏ Chu vi <code>P</code> không bao giờ tăng!',
      '🔎 <b>Bước 2/4:</b> Đặt <code>k = 6</code> ô trên đường chéo chính — tổng chu vi ban đầu (viền xanh lá) đạt đúng <b>P₀ = 4 × 6 = 24</b>!',
      '📐 <b>Bước 3/4:</b> Lan truyền qua 2 nhịp sóng — số ô đỏ tăng vọt nhưng đồng hồ <b>Chu vi P = 24</b> giữ nguyên bất biến!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phủ đỏ kín cả <code>36/36</code> ô với <code>P = 24</code> ⇒ Giá trị nhỏ nhất cần tìm là <b>k<sub>min</sub> = 6</b>!'
    ],
    g6_proj3d: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Tháp bậc thang 14 khối lập phương (<code>9 + 4 + 1</code>). Kéo thanh xoay 3D để quan sát từ mọi hướng.',
      '👣 <b>Bước 1/4 (Chiếu Bằng — Xanh lá):</b> Chiếu thẳng từ trên xuống được hình vuông 2D <code>3 × 3 = 9 cm²</code> (bằng luôn mặt đáy!).',
      '🔎 <b>Bước 2/4 (Chiếu Đứng — Xanh dương):</b> Chiếu thẳng từ phía trước được bậc thang 2D <code>3 + 2 + 1 = 6 cm²</code> (bằng mặt sau!).',
      '📐 <b>Bước 3/4 (Chiếu Cạnh — Vàng cam):</b> Chiếu từ bên phải cũng được bậc thang 2D <code>3 + 2 + 1 = 6 cm²</code> (bằng mặt trái!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối không có hốc lõm nên <b>S<sub>tp</sub> = 2 × (9 + 6 + 6) = 42 cm²</b>!'
    ],
    g6_cubenet: [
      '🖼️ <b>Hình 2D ban đầu (Bước 0/4):</b> Lưới phẳng 6 ô bậc thang chữ Z đánh số <code>1..6</code>. Kéo thanh trượt để gấp mượt lên không gian 3D!',
      '👣 <b>Bước 1/4 (Cách 1 ô thẳng hàng):</b> Hàng giữa có <code>[3] — [4] — [5]</code> ⇒ Gập lên thấy ngay <b>3 đối diện 5</b> (<code>c = 5</code>)!',
      '🔎 <b>Bước 2/4 (Xoay góc chữ L 90°):</b> Xoay ô <code>[1]</code> quanh góc chung xuống cạnh <code>[3]</code> thành <code>[1\']–[3]–[4]</code> ⇒ <b>1 đối diện 4</b> (<code>a = 4</code>)!',
      '📐 <b>Bước 3/4 (Khép kín 100% lập phương 3D):</b> Cặp duy nhất còn lại đóng kín mặt Trước &amp; Sau là <b>2 đối diện 6</b> (<code>b = 6</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ba mặt đối diện của <code>(1, 2, 3)</code> là <code>(4, 6, 5)</code> ⇒ Số cần tìm là <b>465</b>!'
    ],
    g7_paintcube: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Khối hộp <code>6 × 5 × 4 = 120</code> khối sơn đỏ kín 6 mặt (Vàng: 3 mặt, Xanh dương: 2 mặt, Xanh lá: 1 mặt).',
      '👣 <b>Bước 1/4 (Tách lớp 3D):</b> Bung khối hộp 3D để thấy nhóm 1 mặt sơn chính là <b>6 tấm hình chữ nhật phẳng 2D</b> nằm giữa 6 mặt!',
      '🔎 <b>Bước 2/4 (Hạ chiều bóc viền 2D):</b> Mỗi mặt <code>A × B</code> bóc viền 1 ô còn lõi phẳng <code>(A−2)(B−2)</code>: <code>4×3 = 12</code>, <code>4×2 = 8</code>, <code>3×2 = 6</code>!',
      '📐 <b>Bước 3/4 (Kiểm chứng lõi trong 0 mặt):</b> Khối lõi không dính sơn bên trong cùng có kích thước <code>4 × 3 × 2 = 24</code> khối.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số khối sơn đúng 1 mặt = <b>2 × (12 + 8 + 6) = 52 khối</b> (<code>8 + 36 + 52 + 24 = 120</code>)!'
    ],
    g7_water3d: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Bể kính <code>12 × 5 × 10 dm</code> đặt nằm ngang chứa nước cao đều <code>7 dm</code> (diện tích mặt bên <code>12 × 7 = 84 dm²</code>).',
      '👣 <b>Bước 1/4 (Hạ chiều 3D → 2D):</b> Nghiêng bể quanh cạnh đáy <code>5 dm</code> — chiều rộng 5 dm không đổi nên mặt cắt nước biến thành <b>Hình thang vuông 2D</b>!',
      '🔎 <b>Bước 2/4 (Tâm xoay bất biến M):</b> Mặt nước xoay quanh đúng trung điểm cố định <code>M(6, 7)</code>: bên phải dâng bao nhiêu thì bên trái hạ bấy nhiêu!',
      '📐 <b>Bước 3/4 (Chạm mép nắp 10 dm):</b> Vách phải đạt <code>10 dm</code> (tăng <code>+3 dm</code>) ⇒ Vách trái hạ <code>−3 dm</code> xuống <code>7 − 3 = 4 dm</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đường trung bình hình thang <code>(x + 10)/2 = 7</code> ⇒ Cột nước vách trái cao <b>x = 4 dm</b>!'
    ],
    g6_ternarycoin: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Kho báu 27 đồng xu (1 xu giả nhẹ hơn) trước chiếc cân hai đĩa không có quả cân.',
      '👣 <b>Bước 1/4:</b> Lần cân 1 — Chia đều 3 nhóm <code>9 – 9 – 9</code> (mặt bàn ngoài là đĩa ảo thứ 3) ⇒ Thu hẹp về đúng <b>9 xu</b>!',
      '🔎 <b>Bước 2/4:</b> Lần cân 2 — Chia 9 xu nghi vấn thành <code>3 – 3 – 3</code> ⇒ Thu hẹp về đúng <b>3 xu</b>!',
      '📐 <b>Bước 3/4:</b> Lần cân 3 — Chia 3 xu cuối thành <code>1 – 1 – 1</code> ⇒ Chỉ định chính xác <b>1 đồng xu giả</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cận dưới lượng thông tin <code>⌈log₃ 27⌉ = 3</code> ⇒ Ít nhất <b>3 lần cân</b>!'
    ],
    g7_picklattice: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tứ giác lồi <code>ABCD</code> nối 4 nút lưới <code>A(1,1), B(7,2), C(5,6), D(1,5)</code>.',
      '👣 <b>Bước 1/4:</b> Cách 1 (Đóng khung chữ nhật <code>6 × 5 = 30</code>): trừ 3 tam giác vuông góc <code>3 + 4 + 2 = 9</code> còn <b>21</b>!',
      '🔎 <b>Bước 2/4:</b> Cách 2 (Định lý Pick): đếm được <code>I = 18</code> điểm xanh trong lòng và <code>B = 8</code> điểm vàng trên biên (có <code>(6,4)</code> giữa BC)!',
      '📐 <b>Bước 3/4:</b> Thay vào công thức Georg Pick: <code>S = I + B/2 − 1 = 18 + 8/2 − 1 = 21</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cả 3 phương pháp (Khung bù trừ, Pick, Dây giày Shoelace) đều cho <b>S = 21</b>!'
    ],
    g8_logiccircle: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thử gán cả 5 người là Kẻ nói dối <code>[F,F,F,F,F]</code> — mâu thuẫn đỏ rực vì tất cả đều hóa ra nói thật!',
      '👣 <b>Bước 1/4:</b> Luật 1 (Cấm <code>T–T</code>): hai Hiệp sĩ không thể đứng cạnh nhau ⇒ Số Hiệp sĩ tối đa là <code>⌊5/2⌋ = 2</code>!',
      '🔎 <b>Bước 2/4:</b> Luật 2 (Cấm <code>F–F–F</code>): thử gán chỉ 1 Hiệp sĩ <code>[T,F,F,F,F]</code> — người <code>F</code> ở giữa hai chữ F vẫn bị mâu thuẫn!',
      '📐 <b>Bước 3/4:</b> Gán cấu hình <code>[T, F, T, F, F]</code> — cả 5 vòng tròn bật sáng xanh lá tự nhất quán 100%!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trên bàn tròn có chính xác <b>2 Hiệp sĩ</b>!'
    ],
    g8_origami: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tờ giấy hình chữ nhật <code>ABCD</code> kích thước <code>16 cm × 12 cm</code> trước khi gấp.',
      '👣 <b>Bước 1/4:</b> Gấp 45% đưa <code>A</code> tiến về <code>C</code> — xuất hiện đường chéo <code>AC = 20 cm</code> và nếp gấp trung trực <code>EF ⊥ AC</code> tại trung điểm <code>M</code>!',
      '🔎 <b>Bước 2/4:</b> Gấp 80% — xét cặp tam giác đồng dạng <code>△AME ~ △CBA</code> (<code>3–4–5</code>): từ <code>AM = 10</code> suy ra <code>ME = 7.5 cm</code>!',
      '📐 <b>Bước 3/4:</b> Gấp khít 100% đỉnh <code>A</code> trùng <code>C</code> — tứ giác <code>AECF</code> là hình thoi cạnh <code>12.5 cm</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ dài nếp gấp <b>EF = 2 × 7.5 = 15 cm</b>!'
    ],
    g8_tournament: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thử <code>m = 11</code> người khỏe (55 ván) + 2 người ốm (6 ván) = 61 ván (nhỏ hơn 83 ván).',
      '👣 <b>Bước 1/4:</b> Tăng lên <code>m = 12</code> người khỏe (<code>C(12,2) = 66</code> ván) + 6 ván = 72 ván (vẫn nhỏ hơn 83).',
      '🔎 <b>Bước 2/4:</b> Xét <code>m = 13</code> người khỏe (<code>C(13,2) = 78</code> ván): nếu 2 người ốm KHÔNG đấu nhau sẽ thành <code>78 + 6 = 84 ≠ 83</code>!',
      '📐 <b>Bước 3/4:</b> Bật ván đấu trực tiếp <code>A–B</code> giữa 2 người ốm (giảm từ +6 xuống +5 ván) ⇒ Khớp chuẩn <code>78 + 5 = 83</code> ván!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải có <code>13 + 2 =</code> <b>15 kỳ thủ</b> tham dự ban đầu!'
    ],
    g9_digitsum: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chặn <code>S(n) ≤ 28, S(S(n)) ≤ 10</code> thu hẹp miền về <code>[1987 .. 2024]</code>; sàng <code>mod 9</code> ép <code>n ⋮ 3</code>!',
      '👣 <b>Bước 1/4:</b> Mở nghiệm đầu tiên <code>n = 1989</code>: <code>1989 + 27 + 9 = 2025</code> ★!',
      '🔎 <b>Bước 2/4:</b> Bật sáng toàn bộ 4 nghiệm trên lưới 13 ứng viên, soi nghiệm thứ hai <code>1995 + 24 + 6 = 2025</code> ★!',
      '📐 <b>Bước 3/4:</b> Kiểm tra khúc <code>200x</code>: <code>2007 + 9 + 9 = 2025</code> ★!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nghiệm thứ tư <code>2013 + 6 + 6 = 2025</code> ★ ⇒ Có chính xác <b>4 nghiệm</b>!'
    ],
    g9_polyaux: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bốn điểm đã biết <code>(1,1), (2,2), (3,3), (4,4)</code> nằm thẳng hàng trên đường đứt đỏ <code>y = x</code>.',
      '👣 <b>Bước 1/4:</b> Đặt đa thức phụ <code>Q(x) = P(x) − x</code> có đủ 4 nghiệm <code>1, 2, 3, 4</code> ⇒ <code>Q(x) = (x−1)(x−2)(x−3)(x−4)</code>!',
      '🔎 <b>Bước 2/4:</b> Vẽ đường cong bậc 4 màu xanh lá <code>P(x)</code> uốn lượn cắt đường thẳng <code>y = x</code> đúng 4 lần trong <code>[1..4]</code>!',
      '📐 <b>Bước 3/4:</b> Vừa qua <code>x = 4</code>, số hạng bậc bốn phóng vọt đường cong lên cao thêm đúng <code>4! = 24</code> đơn vị so với bẫy <code>y = 5</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị chính xác là <b>P(5) = 24 + 5 = 29</b>!'
    ],
    g9_scheduling: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu đồ thời gian 8 nhóm đăng ký phòng Lab AI từ <code>8h</code> đến <code>18h</code>.',
      '🚫 <b>Bước 1/4:</b> Bẫy Tham lam sai "Chọn nhóm đến sớm nhất" — chọn <code>A[8,14)</code> chiếm 6 tiếng làm cả ngày chỉ xếp được <b>2 nhóm</b>!',
      '✅ <b>Bước 2/4:</b> Tham lam chuẩn "Chọn nhóm KẾT THÚC sớm nhất" — chọn được chuỗi rời nhau <b>B → D → F → G = 4 nhóm</b>!',
      '📐 <b>Bước 3/4:</b> Chứng minh không thể có 5 nhóm: dựng 4 đường đinh ghim vàng <code>10.5h, 12.5h, 14.5h, 16.5h</code> đâm xuyên sạch cả 8 ca!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xếp được tối đa <b>4 nhóm nghiên cứu</b>!'
    ],
    g6_numbase: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mẫu khoáng vật <code>89 g</code> ở đĩa Trái; bộ 7 quả cân nhị phân <code>[64, 32, 16, 8, 4, 2, 1 g]</code> đang ở trạng thái <code>0</code>.',
      '👣 <b>Bước 1/4:</b> Vì <code>1+2+...+32 = 63 &lt; 89</code>, bắt buộc bật quả <b>64 g</b> (còn thiếu <code>89 − 64 = 25 g</code>).',
      '🔎 <b>Bước 2/4:</b> Bỏ qua <code>32 g</code> (&gt; 25), bật tiếp quả <b>16 g</b> (tổng <code>80 g</code>, còn thiếu <code>9 g</code>).',
      '📐 <b>Bước 3/4:</b> Bật quả <b>8 g</b> (tổng <code>88 g</code>, còn thiếu đúng <code>1 g</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bật quả <b>1 g</b> ⇒ Mã nhị phân <code>(1011001)₂ = 89 g</code> thăng bằng với đúng <b>4 quả cân</b>!'
    ],
    g7_starsbars: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hàng <code>10</code> ngôi sao (10 vé thưởng giống nhau) cần chia cho 4 câu lạc bộ (mỗi CLB <code>≥ 1</code> vé).',
      '👣 <b>Bước 1/4:</b> Giữa 10 ngôi sao xuất hiện chính xác <b>9 khe trống</b> đánh số <code>#1 .. #9</code> (không tính 2 đầu ngoài cùng).',
      '🔎 <b>Bước 2/4:</b> Đặt <b>3 thanh vách ngăn</b> vào 3 khe khác nhau (ví dụ <code>#2, #5, #6</code> chia thành <code>2 + 3 + 1 + 4 = 10</code>)!',
      '📐 <b>Bước 3/4:</b> Thiết lập song ánh 1–1: mỗi cách chọn 3 khe trong 9 khe ứng với duy nhất 1 bộ nghiệm nguyên dương!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng số cách phân chia là <b>C(9, 3) = 84 cách</b>!'
    ],
    g8_expectation: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> <code>10</code> học sinh nhặt ngẫu nhiên 10 chiếc mũ; đếm số học sinh nhặt đúng mũ của mình.',
      '👣 <b>Bước 1/4:</b> Khảo sát mẫu nhỏ <code>N = 3</code> (6 hoán vị): trung bình số mũ đúng là <code>(3+1+1+1+0+0)/6 = 1.000</code>!',
      '🔎 <b>Bước 2/4:</b> Quay lại <code>N = 10</code>: mỗi biến chỉ thị <code>Iₖ</code> có kỳ vọng <code>E[Iₖ] = 1/10</code> (không cần các biến độc lập!).',
      '📐 <b>Bước 3/4:</b> Cộng tuyến tính 10 học sinh: <code>E[X] = 10 × (1/10) = 1</code>, khớp với trung bình 1000 ván Monte Carlo!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kỳ vọng số học sinh nhận đúng mũ luôn bằng <b>1</b> (bất biến với mọi <code>N ≥ 1</code>)!'
    ],
    g9_germainrelay: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức AIME gồm 5 thừa số <code>x⁴ + 324</code> ở Tử số chia cho 5 thừa số <code>x⁴ + 324</code> ở Mẫu số.',
      '👣 <b>Bước 1/4:</b> Phát hiện <code>324 = 4 × 3⁴</code> — kích hoạt đồng nhất thức Sophie Germain <code>a⁴ + 4b⁴</code>!',
      '🔎 <b>Bước 2/4:</b> Tách mỗi ngoặc thành <code>f(x − 3)·f(x + 3)</code> với <code>f(t) = t² + 9</code> (bước nhảy đúng 6 đơn vị!).',
      '📐 <b>Bước 3/4:</b> Gạch chéo triệt tiêu sạch 9 cặp mắt xích chung từ <code>f(7)</code> đến <code>f(55)</code> giữa tử và mẫu!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chỉ còn sót <code>f(61) / f(1) = (61² + 9) / (1² + 9) = 3730 / 10 =</code> <b>373</b>!'
    ]
  };

  const FONT_SCALES = [0.92, 1.0, 1.08, 1.16];
  let fontScaleIdx = 1;
  let layoutMode = 'balanced';   // 'balanced' | 'viz-lg' | 'stack-xl' | 'custom'
  let customLeftRatio = null;    // 0.34 .. 0.66 when dragged via #split-resizer
  let themeMode = 'dark';        // 'dark' | 'light' | 'ocean'
  let soundEnabled = false;      // Opt-in quiet classroom default
  let searchQuery = '';
  let cinemaOpen = false;
  let lastSavedProbId = null;
  let lastSavedExam = 1;

  let recentRegionFilter = 'all';
  let recentGradeFilter = 'all';
  let domainFilter = 'all';
  let traditionFilter = 'all';
  let groupedStripMode = true;
  let libTradFilter = 'all';
  let libGradeFilter = 'all';
  let activeVizKey = null;

  // Sketch overlay state
  let sketchOpen = false;
  let sketchColor = '#f43f5e';
  let sketchPassthrough = false;
  let sketchDrawing = false;
  let sketchCtx = null;

  // Load persisted preferences & progress
  try {
    const saved = JSON.parse(localStorage.getItem('olympiad_solved_v3') || '[]');
    if (Array.isArray(saved)) solvedSet = new Set(saved);

    const savedMastery = JSON.parse(localStorage.getItem('olympiad_mastery_v18') || '{}');
    if (savedMastery && typeof savedMastery === 'object') masteryMap = savedMastery;
    solvedSet.forEach(k => { if (!masteryMap[k]) masteryMap[k] = 'solved'; });

    const savedNotes = JSON.parse(localStorage.getItem('olympiad_notes_v18') || '{}');
    if (savedNotes && typeof savedNotes === 'object') notesMap = savedNotes;

    const savedTheme = localStorage.getItem('olympiad_theme_v1');
    if (savedTheme === 'light' || savedTheme === 'ocean' || savedTheme === 'dark') {
      themeMode = savedTheme;
    } else if (document.documentElement.classList.contains('light')) {
      themeMode = 'light';
    }
    const savedScaleIdx = parseInt(localStorage.getItem('olympiad_fscale_v1') || '1', 10);
    if (!Number.isNaN(savedScaleIdx) && savedScaleIdx >= 0 && savedScaleIdx < FONT_SCALES.length) {
      fontScaleIdx = savedScaleIdx;
    }
    const savedLayout = localStorage.getItem('olympiad_layout_v1');
    if (savedLayout === 'balanced' || savedLayout === 'viz-lg' || savedLayout === 'stack-xl' || savedLayout === 'custom') {
      layoutMode = savedLayout;
    }
    const savedRatio = parseFloat(localStorage.getItem('olympiad_split_ratio_v18') || '');
    if (!Number.isNaN(savedRatio) && savedRatio >= 0.34 && savedRatio <= 0.66) {
      customLeftRatio = savedRatio;
    }
    soundEnabled = localStorage.getItem('olympiad_sound_v18') === '1';

    const lastSession = JSON.parse(localStorage.getItem('olympiad_last_prob_v18') || 'null');
    if (lastSession && lastSession.id) {
      lastSavedProbId = parseInt(lastSession.id, 10);
      lastSavedExam = parseInt(lastSession.exam || 1, 10) || 1;
    }
  } catch (_) {}

  function saveSolved() {
    try {
      localStorage.setItem('olympiad_solved_v3', JSON.stringify(Array.from(solvedSet)));
      localStorage.setItem('olympiad_mastery_v18', JSON.stringify(masteryMap));
    } catch (_) {}
  }

  function saveSessionBookmark() {
    if (!currentId) return;
    try {
      localStorage.setItem('olympiad_last_prob_v18', JSON.stringify({ id: currentId, exam: subExam }));
    } catch (_) {}
  }

  function stopWalkthroughTimer() {
    if (walkthroughTimer) {
      clearInterval(walkthroughTimer);
      walkthroughTimer = null;
    }
    const autoBtn = document.getElementById('btn-viz-auto');
    if (autoBtn) autoBtn.textContent = '⏯';
  }

  const TRAD_FLAG_MAP = { us: 'Mỹ', ru_eu: 'Nga/Âu', asia: 'Châu Á', cs_intl: 'KHMT', vn: 'VN' };
  function tradFlagsOf(p) {
    const arr = (p && Array.isArray(p.traditions)) ? p.traditions : ['us'];
    return arr.map(k => TRAD_FLAG_MAP[k] || 'QT').join(' · ');
  }

  function examsCountOf(p) {
    return 1 + (p.exam2 ? 1 : 0) + (p.exam3 ? 1 : 0) + (p.exam4 ? 1 : 0);
  }

  function countAllExams(list) {
    return (list || problems).reduce((acc, p) => acc + examsCountOf(p), 0);
  }

  function solvedCountOfType(id) {
    return (solvedSet.has(id + '-1') ? 1 : 0)
      + (solvedSet.has(id + '-2') ? 1 : 0)
      + (solvedSet.has(id + '-3') ? 1 : 0)
      + (solvedSet.has(id + '-4') ? 1 : 0);
  }

  function starsHtml(n) {
    const on = Math.max(1, Math.min(5, n || 1));
    const off = 5 - on;
    return '<span class="stars-on">' + '★'.repeat(on) + '</span>'
      + (off > 0 ? '<span class="stars-off">' + '★'.repeat(off) + '</span>' : '');
  }

  function masteryStatusOf(key) {
    if (masteryMap[key] === 'star') return 'star';
    if (solvedSet.has(key)) return masteryMap[key] === 'review' ? 'review' : 'solved';
    if (masteryMap[key] === 'review') return 'review';
    return 'todo';
  }

  function stripViDiacritics(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  function normalizeAns(s) {
    let out = String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s*;\s*/g, ',')
      .replace(/\s+/g, ' ');
    if (!out.includes('(') && /^\-?\d+,\d+$/.test(out)) {
      out = out.replace(',', '.');
    } else if (out.includes('(') || out.includes(',')) {
      out = out.replace(/\s*,\s*/g, ',');
    }
    return out;
  }

  function candidateNormForms(s) {
    const base = normalizeAns(s);
    const forms = new Set([base, stripViDiacritics(base)]);
    const addVariant = (v) => {
      if (!v) return;
      const nv = normalizeAns(v);
      const sv = stripViDiacritics(nv);
      forms.add(nv);
      forms.add(sv);
      // Normalize radical forms: "2*sqrt(3)", "2sqrt(3)", "2 căn 3", "2 can 3" <-> "2√3"
      const radNorm = sv
        .replace(/\*?\s*(?:sqrt|can)\s*\(\s*(\d+)\s*\)/g, '√$1')
        .replace(/\*?\s*can\s+(\d+)/g, '√$1')
        .replace(/√\s*\(\s*(\d+)\s*\)/g, '√$1')
        .replace(/\s*([+\-])\s*/g, '$1')
        .replace(/\s+/g, '');
      if (radNorm && radNorm !== sv) {
        forms.add(radNorm);
      }
      const noSpace = nv.replace(/\s+/g, '');
      if (noSpace) forms.add(noSpace);
      // Unordered multi-root / coordinate set canonicalization when comma-separated outside parens
      if (!nv.includes('(') && nv.includes(',')) {
        const sortedTokens = nv.split(',').map(x => x.trim()).filter(Boolean).sort().join(',');
        if (sortedTokens) forms.add(sortedTokens);
      }
      // Normalize "32 pi" / "32pi" <-> "32π"
      if (/pi\b/.test(sv)) {
        const piForm = nv.replace(/\s*pi\b/g, 'π');
        forms.add(piForm);
        forms.add(stripViDiacritics(piForm));
      }
      if (nv.includes('π')) {
        const asciiPi = nv.replace(/\s*π/g, 'pi');
        forms.add(asciiPi);
        forms.add(stripViDiacritics(asciiPi));
      }
      // Normalize natural Vietnamese "không thể" <-> "không" and "có thể" <-> "có"
      if (sv === 'khong the' || sv === 'khong') {
        forms.add('không');
        forms.add('khong');
        forms.add('không thể');
        forms.add('khong the');
      }
      if (sv === 'co the' || sv === 'co') {
        forms.add('có');
        forms.add('co');
        forms.add('có thể');
        forms.add('co the');
      }
    };
    addVariant(base);
    const afterColon = base.replace(/^(đáp số|dap so|đs|ds|ans|answer)\s*[:=]\s*/i, '').trim();
    addVariant(afterColon);
    if (afterColon.includes('=') && !afterColon.includes(',')) {
      const rhs = afterColon.split('=').pop().trim();
      if (rhs) addVariant(rhs);
    }
    return Array.from(forms).filter(Boolean);
  }

  function parseSimpleFraction(s) {
    const clean = normalizeAns(s);
    const m = clean.match(/^(-?\d+)\/([1-9]\d*)$/);
    if (!m) return null;
    return { num: parseInt(m[1], 10), den: parseInt(m[2], 10), raw: clean };
  }

  // Optional gentle harmonic chime on right answer (opt-in only)
  function playGentleSuccessChime() {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.26);
      });
    } catch (_) {}
  }

  window.toggleSoundFeedback = function () {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem('olympiad_sound_v18', soundEnabled ? '1' : '0'); } catch (_) {}
    syncSoundButtonUI();
    if (soundEnabled) playGentleSuccessChime();
  };

  function syncSoundButtonUI() {
    const btn = document.getElementById('btn-sound-toggle');
    if (btn) {
      btn.textContent = soundEnabled ? '🔔 Âm báo: Đang bật nhẹ' : '🔕 Âm báo: Đang tắt';
    }
  }

  // ==========================================================================
  // DISPLAY SETTINGS, THEME & RESIZABLE SPLIT-PANE
  // ==========================================================================
  function applyThemeClasses() {
    document.documentElement.classList.toggle('light', themeMode === 'light');
    document.documentElement.classList.toggle('ocean', themeMode === 'ocean');
    const btn = document.getElementById('btn-theme');
    if (btn) {
      const lblMap = {
        dark: 'Đang dùng: Tối Aurora → Đổi sang Sáng',
        light: 'Đang dùng: Sáng Sapphire → Đổi sang Ocean',
        ocean: 'Đang dùng: Xanh Ocean → Đổi sang Tối'
      };
      btn.textContent = lblMap[themeMode] || 'Đổi giao diện Sáng / Tối';
    }
  }

  window.toggleTheme = function () {
    const order = ['dark', 'light', 'ocean'];
    themeMode = order[(order.indexOf(themeMode) + 1) % order.length];
    try { localStorage.setItem('olympiad_theme_v1', themeMode); } catch (_) {}
    applyThemeClasses();
  };

  function applyFontScale() {
    const sc = FONT_SCALES[fontScaleIdx] || 1.0;
    document.documentElement.style.setProperty('--font-scale', String(sc));
    const lbl = document.getElementById('font-scale-lbl');
    if (lbl) lbl.textContent = Math.round(sc * 100) + '%';
  }

  window.changeFontScale = function (delta) {
    fontScaleIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, fontScaleIdx + delta));
    try { localStorage.setItem('olympiad_fscale_v1', String(fontScaleIdx)); } catch (_) {}
    applyFontScale();
  };

  function applyLayoutMode() {
    const ws = document.getElementById('workspace-top');
    if (ws) {
      ws.classList.toggle('layout-viz-lg', layoutMode === 'viz-lg');
      ws.classList.toggle('layout-stack-xl', layoutMode === 'stack-xl');
      if (layoutMode === 'custom' && customLeftRatio) {
        ws.style.setProperty('--left-col', customLeftRatio.toFixed(3) + 'fr');
        ws.style.setProperty('--right-col', (1 - customLeftRatio).toFixed(3) + 'fr');
      } else {
        ws.style.removeProperty('--left-col');
        ws.style.removeProperty('--right-col');
      }
    }
    document.querySelectorAll('[data-lmode]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lmode') === layoutMode);
    });
    const wideBtn = document.getElementById('btn-viz-wide');
    if (wideBtn) {
      wideBtn.textContent = layoutMode === 'viz-lg' ? '⚖️ Cân đối' : '↔ Rộng';
    }
    if (sketchOpen) resizeSketchCanvas(true);
  }

  function syncStickyTopOffset() {
    const tb = document.querySelector('.topbar');
    if (!tb) return;
    const h = Math.max(46, Math.round(tb.getBoundingClientRect().height || tb.offsetHeight || 50));
    document.documentElement.style.setProperty('--sticky-top', (h + 10) + 'px');
  }

  window.setLayoutMode = function (mode) {
    layoutMode = mode;
    try { localStorage.setItem('olympiad_layout_v1', layoutMode); } catch (_) {}
    applyLayoutMode();
  };

  window.toggleQuickWideViz = function () {
    window.setLayoutMode(layoutMode === 'viz-lg' ? 'balanced' : 'viz-lg');
  };

  function initSplitPaneResizer() {
    const handle = document.getElementById('split-resizer');
    const ws = document.getElementById('workspace-top');
    if (!handle || !ws) return;
    let dragging = false;

    handle.addEventListener('pointerdown', (e) => {
      if (window.innerWidth < 1100 || layoutMode === 'stack-xl') return;
      dragging = true;
      handle.classList.add('dragging');
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = ws.getBoundingClientRect();
      if (rect.width < 600) return;
      const ratio = Math.max(0.35, Math.min(0.65, (e.clientX - rect.left) / rect.width));
      customLeftRatio = ratio;
      layoutMode = 'custom';
      applyLayoutMode();
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('dragging');
      try {
        localStorage.setItem('olympiad_layout_v1', 'custom');
        if (customLeftRatio) localStorage.setItem('olympiad_split_ratio_v18', String(customLeftRatio));
      } catch (_) {}
    };
    handle.addEventListener('pointerup', stopDrag);
    handle.addEventListener('pointercancel', stopDrag);
    handle.addEventListener('dblclick', () => {
      customLeftRatio = null;
      window.setLayoutMode('balanced');
    });
  }

  window.toggleVizCinema = function (force) {
    cinemaOpen = typeof force === 'boolean' ? force : !cinemaOpen;
    const card = document.getElementById('viz-studio-card');
    const bd = document.getElementById('cinema-backdrop');
    const btn = document.getElementById('btn-viz-cinema');
    if (card) card.classList.toggle('cinema-open', cinemaOpen);
    if (bd) bd.classList.toggle('hidden', !cinemaOpen);
    if (btn) btn.textContent = cinemaOpen ? '✕ Đóng (Esc)' : '⛶ Phóng to';
    if (sketchOpen) setTimeout(() => resizeSketchCanvas(true), 50);
  };

  window.toggleDisplayPopover = function (e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const hub = document.getElementById('stem-hub-popover');
    if (hub) hub.classList.add('hidden');
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.toggle('hidden');
  };

  window.toggleStemHubPopover = function (e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.add('hidden');
    const hub = document.getElementById('stem-hub-popover');
    if (hub) hub.classList.toggle('hidden');
  };

  // ==========================================================================
  // 4 NON-OVERLAPPING WINDOWS & SUB-VIEWS
  // ==========================================================================
  window.switchAppView = function (viewName) {
    const valid = ['studio', 'curriculum', 'vault', 'library'];
    activeAppView = valid.includes(viewName) ? viewName : 'studio';
    valid.forEach(v => {
      const el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('hidden', v !== activeAppView);
    });
    document.querySelectorAll('[data-appview]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-appview') === activeAppView);
    });
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.add('hidden');

    if (activeAppView === 'curriculum') {
      renderStrip();
    } else if (activeAppView === 'vault') {
      renderCatalogTable();
      if (typeof window.syncVaultExtendedPanels === 'function') {
        window.syncVaultExtendedPanels();
      }
    } else if (activeAppView === 'library') {
      window.switchLibrarySubTab(libSubTab);
    }
  };

  window.switchLibrarySubTab = function (sub) {
    libSubTab = (sub === 'atlas' || sub === 'formulas') ? sub : 'books';
    const booksP = document.getElementById('books-library-panel');
    const atlasP = document.getElementById('recent-panel');
    const formP = document.getElementById('formulas-atlas-panel');
    const bBooks = document.getElementById('btn-lib-tab-books');
    const bAtlas = document.getElementById('btn-lib-tab-atlas');
    const bForm = document.getElementById('btn-lib-tab-formulas');
    if (booksP) booksP.classList.toggle('hidden', libSubTab !== 'books');
    if (atlasP) atlasP.classList.toggle('hidden', libSubTab !== 'atlas');
    if (formP) formP.classList.toggle('hidden', libSubTab !== 'formulas');
    if (bBooks) bBooks.classList.toggle('btn-primary', libSubTab === 'books');
    if (bAtlas) bAtlas.classList.toggle('btn-primary', libSubTab === 'atlas');
    if (bForm) bForm.classList.toggle('btn-primary', libSubTab === 'formulas');
    if (libSubTab === 'books') renderLibraryPanel();
    else if (libSubTab === 'atlas') renderRecentVault();
    else renderFormulaAtlasPanel();
  };

  window.openFormulaAtlasForGrade = function (g) {
    formulaAtlasGrade = g ? String(g) : 'all';
    libSubTab = 'formulas';
    window.switchAppView('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Backward-compatible window toggles
  window.switchVaultSubTab = function (tab) {
    if (tab === 'recent') {
      libSubTab = 'atlas';
      window.switchAppView('library');
    } else {
      window.switchAppView('vault');
    }
  };

  window.toggleLibrary = function () {
    if (activeAppView === 'library' && libSubTab === 'books') {
      window.switchAppView('studio');
    } else {
      libSubTab = 'books';
      window.switchAppView('library');
    }
  };

  window.toggleRecentContests = function () {
    if (activeAppView === 'library' && libSubTab === 'atlas') {
      window.switchAppView('studio');
    } else {
      libSubTab = 'atlas';
      window.switchAppView('library');
    }
  };

  window.toggleCatalog = function () {
    if (activeAppView === 'vault') {
      window.switchAppView('studio');
    } else {
      window.switchAppView('vault');
    }
  };

  // ==========================================================================
  // CONTEXT MATH KEYPAD, PERSONAL SCRATCHPAD & TRANSPARENT SKETCH OVERLAY
  // ==========================================================================
  window.insertMathToken = function (e, tok) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const inp = document.getElementById('ans-input');
    if (!inp) return;
    inp.focus();
    if (tok === 'CLEAR') {
      inp.value = '';
      return;
    }
    const start = typeof inp.selectionStart === 'number' ? inp.selectionStart : inp.value.length;
    const end = typeof inp.selectionEnd === 'number' ? inp.selectionEnd : inp.value.length;
    inp.value = inp.value.slice(0, start) + tok + inp.value.slice(end);
    const nextPos = start + tok.length;
    try { inp.setSelectionRange(nextPos, nextPos); } catch (_) {}
  };

  function currentExamKey() {
    return (currentId || 101) + '-' + subExam;
  }

  window.toggleTextScratchpad = function (force) {
    const dr = document.getElementById('text-scratchpad-drawer');
    const btn = document.getElementById('btn-scratchpad');
    if (!dr) return;
    const open = typeof force === 'boolean' ? force : dr.classList.contains('hidden');
    dr.classList.toggle('hidden', !open);
    if (btn) btn.classList.toggle('active-tool', open);
    if (open) {
      syncScratchpadContent();
      const ta = document.getElementById('scratchpad-textarea');
      if (ta) ta.focus();
    }
  };

  function syncScratchpadContent() {
    const ta = document.getElementById('scratchpad-textarea');
    const meta = document.getElementById('scratchpad-meta');
    if (!ta) return;
    const key = currentExamKey();
    ta.value = notesMap[key] || '';
    if (meta) {
      const prob = problems.find(p => p.id === currentId);
      meta.textContent = prob ? '(' + prob.code + ' · Đề ' + subExam + '/4 — tự lưu)' : '(Tự động lưu)';
    }
  }

  window.clearTextScratchpad = function () {
    const ta = document.getElementById('scratchpad-textarea');
    const key = currentExamKey();
    delete notesMap[key];
    if (ta) ta.value = '';
    try { localStorage.setItem('olympiad_notes_v18', JSON.stringify(notesMap)); } catch (_) {}
  };

  function resizeSketchCanvas(preserveImage) {
    const wrap = document.getElementById('sketch-overlay-wrap');
    const canvas = document.getElementById('sketch-canvas');
    const svgBox = document.querySelector('#viz-mount .viz-svg-wrap') || document.getElementById('viz-mount');
    if (!wrap || !canvas || !svgBox) return;

    let snapshot = null;
    if (preserveImage && canvas.width > 0 && canvas.height > 0) {
      try {
        snapshot = document.createElement('canvas');
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        snapshot.getContext('2d').drawImage(canvas, 0, 0);
      } catch (_) { snapshot = null; }
    }

    const rect = svgBox.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width || 480));
    const h = Math.max(200, Math.round(rect.height || 280));
    wrap.style.height = h + 'px';
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    sketchCtx = canvas.getContext('2d');
    if (sketchCtx) {
      sketchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sketchCtx.lineCap = 'round';
      sketchCtx.lineJoin = 'round';
      if (snapshot) {
        sketchCtx.drawImage(snapshot, 0, 0, snapshot.width, snapshot.height, 0, 0, w, h);
      }
    }
  }

  window.toggleSketchOverlay = function (force) {
    const wrap = document.getElementById('sketch-overlay-wrap');
    const bar = document.getElementById('sketch-toolbar');
    const btn = document.getElementById('btn-sketch-overlay');
    if (!wrap) return;
    sketchOpen = typeof force === 'boolean' ? force : !sketchOpen;
    wrap.classList.toggle('hidden', !sketchOpen);
    if (bar) bar.classList.toggle('hidden', !sketchOpen);
    if (btn) btn.classList.toggle('active-tool', sketchOpen);
    if (sketchOpen) {
      sketchPassthrough = false;
      syncSketchToolbarUI();
      resizeSketchCanvas(false);
    }
  };

  window.setSketchTool = function (col) {
    sketchColor = col;
    sketchPassthrough = false;
    syncSketchToolbarUI();
  };

  window.toggleSketchPassthrough = function () {
    sketchPassthrough = !sketchPassthrough;
    syncSketchToolbarUI();
  };

  window.clearSketchCanvas = function () {
    const canvas = document.getElementById('sketch-canvas');
    if (!canvas || !sketchCtx) return;
    sketchCtx.save();
    sketchCtx.setTransform(1, 0, 0, 1, 0, 0);
    sketchCtx.clearRect(0, 0, canvas.width, canvas.height);
    sketchCtx.restore();
  };

  function syncSketchToolbarUI() {
    const canvas = document.getElementById('sketch-canvas');
    const passBtn = document.getElementById('btn-sketch-passthrough');
    if (canvas) canvas.classList.toggle('passthrough', sketchPassthrough);
    if (passBtn) passBtn.classList.toggle('active', sketchPassthrough);
    document.querySelectorAll('[data-skcol]').forEach(b => {
      b.classList.toggle('active', !sketchPassthrough && b.getAttribute('data-skcol') === sketchColor);
    });
  }

  function initSketchCanvasEvents() {
    const canvas = document.getElementById('sketch-canvas');
    if (!canvas) return;
    let lastX = 0, lastY = 0;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (!sketchOpen || sketchPassthrough) return;
      if (!sketchCtx) resizeSketchCanvas(true);
      if (!sketchCtx) return;
      sketchDrawing = true;
      [lastX, lastY] = getPos(e);
      canvas.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!sketchDrawing || !sketchCtx) return;
      const [nx, ny] = getPos(e);
      sketchCtx.save();
      if (sketchColor === 'ERASE') {
        sketchCtx.globalCompositeOperation = 'destination-out';
        sketchCtx.lineWidth = 18;
      } else {
        sketchCtx.globalCompositeOperation = 'source-over';
        sketchCtx.strokeStyle = sketchColor;
        sketchCtx.lineWidth = 2.6;
      }
      sketchCtx.beginPath();
      sketchCtx.moveTo(lastX, lastY);
      sketchCtx.lineTo(nx, ny);
      sketchCtx.stroke();
      sketchCtx.restore();
      lastX = nx;
      lastY = ny;
    });

    const endStroke = () => { sketchDrawing = false; };
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
  }

  window.jumpMobileStudioPane = function (which) {
    document.querySelectorAll('[data-mobpane]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-mobpane') === which);
    });
    if (which === 'viz') {
      const vCard = document.getElementById('viz-studio-card');
      if (vCard) vCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (which === 'pad') {
      window.toggleTextScratchpad(true);
      const pad = document.getElementById('text-scratchpad-drawer');
      if (pad) pad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const pCard = document.getElementById('problem-panel-card');
      if (pCard) pCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // ==========================================================================
  // BOOK-GRADE MATH CLASSIFICATION & BIDIRECTIONAL TEXT ↔ SVG HOVER COUPLING
  // ==========================================================================
  const CS_TOKEN_RE = /^(PUSH|POP|TOP|LIFO|FIFO|RPN|BST|DFA|FSM|XOR|AND|OR|NOT|NAND|NOR|Pre|In|Post|Preorder|Inorder|Postorder|mod|[01]{4,}[₂2]?)$/i;

  function autoFitSvgTextOverflow() {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg || !svg.viewBox || !svg.viewBox.baseVal) return;
    const vbW = svg.viewBox.baseVal.width || 520;
    const pad = 8;
    svg.querySelectorAll('text:not([data-autofit])').forEach(t => {
      t.setAttribute('data-autofit', '1');
      try {
        const bb = t.getBBox();
        if (!bb || bb.width <= 0) return;
        const anchor = (t.getAttribute('text-anchor') || 'start').trim();
        const curFs = parseFloat(t.getAttribute('font-size') || '12') || 12;
        if (anchor === 'middle') {
          const cx = parseFloat(t.getAttribute('x') || String(vbW / 2));
          const maxHalf = Math.min(cx - pad, vbW - pad - cx);
          const maxW = Math.max(80, 2 * maxHalf);
          if (bb.width > maxW) {
            const scaled = Math.max(9.2, +(curFs * (maxW / bb.width)).toFixed(2));
            t.setAttribute('font-size', String(scaled));
          }
        } else if (bb.x < pad - 2) {
          const dx = (pad - bb.x);
          const curX = parseFloat(t.getAttribute('x') || '0');
          t.setAttribute('x', (curX + dx).toFixed(1));
        } else if (bb.x + bb.width > vbW - pad + 2) {
          const avail = Math.max(50, vbW - pad - bb.x);
          if (anchor === 'end') {
            const curX = parseFloat(t.getAttribute('x') || String(vbW - pad));
            t.setAttribute('x', Math.min(curX, vbW - pad).toFixed(1));
          } else if (bb.width > avail) {
            const scaled = Math.max(9.2, +(curFs * (avail / bb.width)).toFixed(2));
            t.setAttribute('font-size', String(scaled));
          }
        }
      } catch (_) {}
    });
  }

  let v24VizMutGuard = false;
  let vizZoomPct = 100; // 100 | 130 | 160

  window.cycleVizSvgZoom = function (forcePct) {
    if (typeof forcePct === 'number') {
      vizZoomPct = forcePct;
    } else {
      vizZoomPct = vizZoomPct === 100 ? 130 : (vizZoomPct === 130 ? 160 : 100);
    }
    applyVizZoomClass();
  };

  function applyVizZoomClass() {
    const wrap = document.querySelector('#viz-mount .viz-svg-wrap');
    if (wrap) {
      wrap.classList.toggle('viz-zoom-130', vizZoomPct === 130);
      wrap.classList.toggle('viz-zoom-160', vizZoomPct === 160);
    }
    const zBtn = document.getElementById('btn-viz-zoom');
    if (zBtn) {
      zBtn.textContent = `🔍 ${vizZoomPct}%`;
      zBtn.classList.toggle('active', vizZoomPct > 100);
    }
  }

  function showVizHoverTooltip(msg) {
    const tip = document.getElementById('viz-hover-tooltip');
    if (!tip) return;
    if (!msg) {
      tip.classList.add('hidden');
      tip.textContent = '';
    } else {
      tip.textContent = msg;
      tip.classList.remove('hidden');
    }
  }

  function syncSvgStageProgressHud(svg, stOverride) {
    if (!svg) return;
    const st = typeof stOverride === 'number' ? stOverride : currentStage;
    const ns = 'http://www.w3.org/2000/svg';
    const vb = (svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width) ? svg.viewBox.baseVal.width : 520;
    let hud = svg.querySelector('g[data-v33-stage-hud]');
    if (hud && hud.getAttribute('data-stage') === String(st)) return;
    if (!hud) {
      hud = document.createElementNS(ns, 'g');
      hud.setAttribute('data-v33-stage-hud', '1');
      hud.setAttribute('pointer-events', 'none');
      svg.appendChild(hud);
    }
    hud.setAttribute('data-stage', String(st));
    const startX = vb - 34;
    let dotsHtml = '';
    for (let k = 0; k <= 4; k++) {
      const cx = (startX + k * 6.5).toFixed(1);
      const isCur = k === st;
      const isDone = k < st;
      const fill = isCur ? '#10b981' : (isDone ? '#0ea5e9' : 'rgba(148,163,184,0.35)');
      const r = isCur ? '2.5' : '1.9';
      dotsHtml += `<circle cx="${cx}" cy="6.5" r="${r}" fill="${fill}" data-st-dot="${k}-${st}"/>`;
    }
    hud.innerHTML = dotsHtml;
  }

  function releaseVizMutGuardMicrotask() {
    Promise.resolve().then(() => { v24VizMutGuard = false; });
  }

  function enhanceVisualizerStageFx() {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) return;
    applyVizZoomClass();
    const ns = 'http://www.w3.org/2000/svg';
    v24VizMutGuard = true;
    try {
      syncSvgStageProgressHud(svg);
      if (svg.querySelector('[data-v24-defs]')) return;
      const defs = document.createElementNS(ns, 'defs');
      defs.setAttribute('data-v24-defs', '1');
      defs.innerHTML = `
        <radialGradient id="v24-ambient-spot" cx="50%" cy="44%" r="62%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.09" />
          <stop offset="68%" stop-color="#10b981" stop-opacity="0.03" />
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
        </radialGradient>
        <filter id="v24-card-shadow" x="-6%" y="-8%" width="114%" height="122%">
          <feDropShadow dx="0" dy="2.2" stdDeviation="2.6" flood-color="#020617" flood-opacity="0.22" />
        </filter>
      `;
      svg.insertBefore(defs, svg.firstChild);

      // Soft non-interactive atmospheric spotlight behind diagram geometry
      const bg = document.createElementNS(ns, 'rect');
      bg.setAttribute('class', 'v24-ambient-bg');
      bg.setAttribute('x', '0');
      bg.setAttribute('y', '0');
      bg.setAttribute('width', '100%');
      bg.setAttribute('height', '100%');
      bg.setAttribute('fill', 'url(#v24-ambient-spot)');
      bg.setAttribute('pointer-events', 'none');
      defs.insertAdjacentElement('afterend', bg);

      // Subtle card elevation shadow on large informational summary boxes
      let cardCount = 0;
      svg.querySelectorAll('rect[rx]').forEach(r => {
        if (cardCount >= 5) return;
        const fill = (r.getAttribute('fill') || '').trim();
        const w = parseFloat(r.getAttribute('width') || '0');
        const h = parseFloat(r.getAttribute('height') || '0');
        if ((fill === 'var(--card)' || fill === 'var(--card-alt)') && w >= 140 && h >= 38 && !r.getAttribute('filter')) {
          r.setAttribute('filter', 'url(#v24-card-shadow)');
          cardCount++;
        }
      });

      // Gentle directional flow on dashed construction / auxiliary lines (capped for visual calm)
      let flowCount = 0;
      svg.querySelectorAll('line[stroke-dasharray], path[stroke-dasharray]').forEach(el => {
        if (flowCount >= 8) return;
        const cls = el.getAttribute('class') || '';
        if (/\bfx-/.test(cls)) return;
        const dash = (el.getAttribute('stroke-dasharray') || '').trim();
        if (!dash || dash === 'none') return;
        const sw = parseFloat(el.getAttribute('stroke-width') || '1.2');
        if (sw >= 1.1) {
          el.classList.add('fx-aux-flow');
          flowCount++;
        }
      });

      // Gentle emerald breathing halo on Stage-4 winning highlight boxes/shapes
      if (currentStage === 4) {
        let pulseCount = 0;
        svg.querySelectorAll('rect, polygon, circle').forEach(el => {
          if (pulseCount >= 3) return;
          const cls = el.getAttribute('class') || '';
          if (/\bfx-/.test(cls)) return;
          const stroke = (el.getAttribute('stroke') || '').toLowerCase();
          const sw = parseFloat(el.getAttribute('stroke-width') || '1');
          if ((stroke === '#10b981' || stroke === '#34d399') && sw >= 2) {
            el.classList.add('fx-target-pulse');
            pulseCount++;
          }
        });
      }
    } catch (_) {
    } finally {
      releaseVizMutGuardMicrotask();
    }
  }

  const NON_GEOM_UPPER_RE = /^(?:AND|OR|XOR|NOT|MOD|MIN|MAX|LIFO|FIFO|PUSH|POP|TOP|RPN|BST|DFA|FSM|TBC|UCLN|BCNN|AMC|AIME|IMO|SASMO|IKMC|IMAS|PMWC|ITMO|THCS)$/i;
  const PURE_UNIT_RE = /^(?:cm²|cm³|cm|m²|m³|m|dm²|dm|km²|km|mm²|mm|ft²|ft|giờ|phút|giây|độ|°)$/i;

  function addSvgLabelTarget(map, key, el) {
    if (!key || !el) return;
    if (!map.has(key)) map.set(key, []);
    const arr = map.get(key);
    if (arr.indexOf(el) === -1) arr.push(el);
  }

  function resolveSvgTargetsForToken(rawTxt, svgLabels) {
    const txt = String(rawTxt || '').trim();
    if (!txt || txt.length > 32 || PURE_UNIT_RE.test(txt)) return [];
    const found = [];
    const pushAll = (arr) => {
      if (!arr) return;
      arr.forEach(el => { if (found.indexOf(el) === -1) found.push(el); });
    };

    if (svgLabels.has(txt)) {
      pushAll(svgLabels.get(txt));
      return found;
    }

    const strippedGeom = txt.replace(/^(?:△|∆|∠|widehat)/, '').trim();
    if (svgLabels.has(strippedGeom)) {
      pushAll(svgLabels.get(strippedGeom));
      return found;
    }

    // 2-to-4 vertex geometric figure (e.g. AB, BC, EF, ABC, ABCD, BEFG, A'B'C)
    if (!NON_GEOM_UPPER_RE.test(strippedGeom)) {
      const pts = strippedGeom.match(/[A-Z][₀₁₂₃₄']*/g);
      if (pts && pts.join('') === strippedGeom && pts.length >= 2 && pts.length <= 4) {
        const hitPts = pts.filter(pt => svgLabels.has(pt));
        if (hitPts.length >= 2 || (pts.length === 2 && hitPts.length >= 1 && svgLabels.size <= 14)) {
          hitPts.forEach(pt => pushAll(svgLabels.get(pt)));
          if (found.length) return found;
        }
      }
    }

    // Compound mathematical code token (e.g. "AB = 16 cm", "BD : DC = 1 : 2", "x + y", "(x, y)", "k = 3..100")
    const coordM = txt.match(/\((-?\d+,\s*-?\d+)\)/);
    if (coordM && svgLabels.has('(' + coordM[1] + ')')) {
      pushAll(svgLabels.get('(' + coordM[1] + ')'));
    }

    const subTokens = txt.match(/[A-Z][₀₁₂₃₄']*|[A-Z]{2,4}|[xyznkmabcdpqrhtv]\b|\b\d{2,5}\b/g) || [];
    subTokens.forEach(st => {
      if (PURE_UNIT_RE.test(st) || NON_GEOM_UPPER_RE.test(st)) return;
      if (svgLabels.has(st)) {
        pushAll(svgLabels.get(st));
      } else if (/^[A-Z]{2,4}$/.test(st)) {
        const pts = st.split('');
        const hitPts = pts.filter(pt => svgLabels.has(pt));
        if (hitPts.length >= 2) hitPts.forEach(pt => pushAll(svgLabels.get(pt)));
      }
    });
    return found;
  }

  function updateAnswerFormatCoupleTip() {
    const tipEl = document.querySelector('#ans-format-hint .ans-fmt-couple-tip');
    if (!tipEl) return;
    const hlCnt = document.querySelectorAll('#p-statement .svg-hl-term').length;
    if (hlCnt > 0) {
      tipEl.innerHTML = `💡 Rê chuột vào <b>${hlCnt} ký hiệu gạch chân chấm</b> trong đề để soi vị trí trên mô hình`;
    } else {
      tipEl.innerHTML = '💡 Thao tác thanh trượt / nút điều khiển trên mô hình bên phải để kiểm nghiệm trực quan';
    }
  }

  function enhanceMathAndSvgLinks() {
    autoFitSvgTextOverflow();
    enhanceVisualizerStageFx();
    // 1. Distinguish Computer Science tokens from Mathematical inline expressions
    const containers = document.querySelectorAll('#p-statement, #sol-body, #thinking-box, #trap-box, #mindset-box, #hint-box, #viz-stage-caption, #formula-primer-drawer, #exam-formula-callout, #formula-encyclopedia-box, #formula-atlas-body, #proof-primer-bridge, #final-ans, #ans-feedback');
    containers.forEach(box => {
      box.querySelectorAll('code').forEach(c => {
        const txt = (c.textContent || '').trim();
        if (CS_TOKEN_RE.test(txt)) c.classList.add('cs-tok');
        else c.classList.remove('cs-tok');
      });
    });

    // 2. Collect geometric points, polygons, algebraic variables & milestone values visible in the SVG diagram
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) {
      updateAnswerFormatCoupleTip();
      return;
    }
    const svgLabels = new Map();
    svg.querySelectorAll('text').forEach(t => {
      const raw = (t.textContent || '').trim();
      if (!raw || raw.length > 44) return;
      const clean = raw.replace(/[★✓✗!•]/g, '').trim();
      if (!clean) return;

      // Exact short geometric / variable / function label
      if (/^([A-Z][₀₁₂₃₄']*\([^)]+\)|\(-?\d+,\s*-?\d+\)|(?:△|∠)?[A-Z]{1,4}|[A-Z][₀₁₂₃₄']+|[xyznkmabcdpqrhtv]|P\([^)]{1,6}\)|R[₁₂]?|S[₁₂₃₄]?)$/.test(clean) && !NON_GEOM_UPPER_RE.test(clean)) {
        addSvgLabelTarget(svgLabels, clean, t);
        const noPre = clean.replace(/^(?:△|∠)/, '');
        if (noPre !== clean) addSvgLabelTarget(svgLabels, noPre, t);
        const baseLetter = clean.split('(')[0].trim();
        if (baseLetter && baseLetter.length <= 4 && baseLetter !== clean) {
          addSvgLabelTarget(svgLabels, baseLetter, t);
        }
      }

      // Leading vertex with coordinate or annotation, e.g. "A (0, 6)", "M (trung điểm)", "H(72/25, 96/25)"
      const leadPt = clean.match(/^([A-Z][₀₁₂₃₄']*)\s*(?:\([^)]{1,22}\)|[:=])/);
      if (leadPt && !NON_GEOM_UPPER_RE.test(leadPt[1])) {
        addSvgLabelTarget(svgLabels, leadPt[1], t);
      }

      // Coordinate pair inside label
      const coordM = clean.match(/\((-?\d+,\s*-?\d+)\)/);
      if (coordM) addSvgLabelTarget(svgLabels, '(' + coordM[1] + ')', t);

      // Segment / triangle / quad mentions inside concise SVG labels (<= 26 chars)
      if (clean.length <= 26) {
        const segMatches = clean.match(/(?:△|∠)?[A-Z]{2,4}\b/g) || [];
        segMatches.forEach(sg => {
          const core = sg.replace(/^(?:△|∠)/, '');
          if (!NON_GEOM_UPPER_RE.test(core)) {
            addSvgLabelTarget(svgLabels, sg, t);
            addSvgLabelTarget(svgLabels, core, t);
          }
        });
      }

      // Algebraic variable assignments inside SVG labels, e.g. "x = 5", "k = 3", "h = 12 ft", "S₁ = 46"
      if (clean.length <= 32) {
        const varEqRe = /\b([xyznkmabcdpqrhtv]|[A-Z][₀₁₂₃₄']*)\s*[=:≈≤≥]/g;
        let vm;
        while ((vm = varEqRe.exec(clean)) !== null) {
          if (!NON_GEOM_UPPER_RE.test(vm[1])) addSvgLabelTarget(svgLabels, vm[1], t);
        }
      }

      // Standalone >=2-digit numeric milestones / locker / coin / node labels (e.g. "27", "60", "100", "#12", "2025")
      const numM = clean.match(/^#?(\d{2,5})(?:₂)?$/);
      if (numM) {
        addSvgLabelTarget(svgLabels, numM[1], t);
        addSvgLabelTarget(svgLabels, clean, t);
      }
    });

    // Attach interactive hover tooltips on clickable/draggable SVG controls
    svg.querySelectorAll('[data-idx], [data-n], [data-v], [data-i], [data-bi], [data-nidx], [data-cell], .viz-drag-handle').forEach(node => {
      if (node.getAttribute('data-v33-tip')) return;
      node.setAttribute('data-v33-tip', '1');
      node.addEventListener('mouseenter', () => {
        const isDrag = node.classList && node.classList.contains('viz-drag-handle');
        const label = (node.textContent || '').trim().slice(0, 28);
        showVizHoverTooltip(isDrag
          ? '👆 Giữ chuột / ngón tay kéo trực tiếp điểm này trên hình'
          : `👆 Nhấp trực tiếp trên hình${label ? ': ' + label : ' để đổi trạng thái'}`);
      });
      node.addEventListener('mouseleave', () => showVizHoverTooltip(''));
    });

    const proofContainers = document.querySelectorAll('#p-statement, #sol-body, #thinking-box, #proof-primer-bridge, #final-ans');
    proofContainers.forEach(box => {
      box.querySelectorAll('.svg-hl-term').forEach(el => {
        el.classList.remove('svg-hl-term');
        el.onmouseenter = null;
        el.onmouseleave = null;
      });
      if (svgLabels.size === 0) return;
      box.querySelectorAll('code:not(.cs-tok), .m-var').forEach(c => {
        const txt = (c.textContent || '').trim();
        const targets = resolveSvgTargetsForToken(txt, svgLabels);
        if (!targets.length) return;
        c.classList.add('svg-hl-term');
        c.onmouseenter = () => {
          highlightSvgTargets(txt, true, svgLabels);
          showVizHoverTooltip(`🔍 Đang soi "${txt}" trên mô hình trực quan`);
        };
        c.onmouseleave = () => {
          highlightSvgTargets(txt, false, svgLabels);
          showVizHoverTooltip('');
        };
      });
    });

    updateAnswerFormatCoupleTip();
  }

  function highlightSvgTargets(token, on, svgLabels) {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) return;
    if (!on) {
      svg.querySelectorAll('.svg-hl-glow').forEach(el => el.classList.remove('svg-hl-glow'));
      return;
    }
    const targets = resolveSvgTargetsForToken(token, svgLabels);
    targets.forEach(t => {
      t.classList.add('svg-hl-glow');
      const prev = t.previousElementSibling;
      if (prev && /^(circle|polygon|line|rect|path|ellipse)$/i.test(prev.tagName)) {
        prev.classList.add('svg-hl-glow');
      }
      const pGrp = t.parentElement;
      if (pGrp && pGrp.tagName && pGrp.tagName.toLowerCase() === 'g' && pGrp.children.length <= 4) {
        Array.from(pGrp.children).forEach(sib => {
          if (/^(circle|rect|polygon|path)$/i.test(sib.tagName)) {
            const w = parseFloat(sib.getAttribute('width') || '0');
            if (w <= 120) sib.classList.add('svg-hl-glow');
          }
        });
      }
    });
  }

  // ==========================================================================
  // PROBLEM COLLAPSE, CURRICULUM FILTERS & 6-DOMAIN MASTERY MAP
  // ==========================================================================
  function syncProblemCollapseUI() {
    const bodyEl = document.getElementById('problem-body-collapsible');
    const barEl = document.getElementById('prob-collapsed-bar');
    const btnCol = document.getElementById('btn-collapse-prob');
    const btnFoc = document.getElementById('btn-focus-sol');
    const prob = problems.find(p => p.id === currentId);
    if (bodyEl) bodyEl.classList.toggle('hidden', problemCollapsed);
    if (barEl) {
      barEl.classList.toggle('hidden', !problemCollapsed);
      const sumEl = document.getElementById('prob-collapsed-summary');
      if (sumEl && prob) {
        sumEl.textContent = prob.code + ' · Bài ' + subExam + '/4: ' + prob.shortTitle + ' (đang thu gọn đề bài)';
      }
    }
    if (btnCol) btnCol.textContent = problemCollapsed ? '▾ Hiện đề' : '▴ Gọn';
    if (btnFoc) btnFoc.textContent = problemCollapsed ? '⤡ Hiện lại đề bài' : '⤢ Tập trung lời giải';
  }

  window.toggleProblemCollapse = function (force) {
    problemCollapsed = typeof force === 'boolean' ? force : !problemCollapsed;
    syncProblemCollapseUI();
  };

  window.toggleFocusSolution = function () {
    if (currentStage === 0) {
      applyStage(4, 'proof');
      problemCollapsed = true;
    } else {
      problemCollapsed = !problemCollapsed;
    }
    syncProblemCollapseUI();
  };

  window.openProblemInStudio = function (id, examNum) {
    selectProblem(id, examNum || 1);
    window.switchAppView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.onQuickSearch = function (val) {
    searchQuery = String(val || '').trim().toLowerCase();
    renderStrip();
  };

  function gradeBaseProblems() {
    if (!searchQuery && gradeFilter !== 'all') {
      const gNum = parseInt(gradeFilter, 10);
      return problems.filter(p => p.grade === gNum);
    }
    return problems;
  }

  function matchesSearch(p) {
    if (!searchQuery) return true;
    const hay = [
      p.code, p.legacyCode, p.domainLabel, p.topic, p.shortTitle, p.title, p.exam,
      p.exam2 && p.exam2.title, p.exam2 && p.exam2.exam,
      p.exam3 && p.exam3.title, p.exam3 && p.exam3.exam,
      p.exam4 && p.exam4.title, p.exam4 && p.exam4.exam
    ].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(searchQuery);
  }

  function filteredProblems() {
    return gradeBaseProblems().filter(p => {
      if (domainFilter !== 'all' && p.domain !== domainFilter) return false;
      if (traditionFilter !== 'all' && !(Array.isArray(p.traditions) && p.traditions.includes(traditionFilter))) return false;
      return matchesSearch(p);
    });
  }

  window.setDomainFilter = function (d) {
    domainFilter = String(d || 'all');
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  window.setTraditionFilter = function (t) {
    traditionFilter = String(t || 'all');
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  window.resetTaxonomyFilters = function () {
    domainFilter = 'all';
    traditionFilter = 'all';
    renderStrip();
  };

  window.toggleGroupedStripMode = function () {
    groupedStripMode = !groupedStripMode;
    renderStrip();
  };

  function renderDomainMasteryGrid() {
    const gridEl = document.getElementById('domain-mastery-grid');
    if (!gridEl) return;
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const scopeProbs = gradeFilter === 'all'
      ? problems
      : problems.filter(p => p.grade === parseInt(gradeFilter, 10));

    const cards = domains.map(d => {
      const dProbs = scopeProbs.filter(p => p.domain === d.key);
      if (dProbs.length === 0) return '';
      const totalEx = countAllExams(dProbs);
      let solvedEx = 0, starEx = 0;
      dProbs.forEach(p => {
        [1, 2, 3, 4].forEach(k => {
          const key = p.id + '-' + k;
          if (solvedSet.has(key)) solvedEx++;
          if (masteryMap[key] === 'star') starEx++;
        });
      });
      const pct = totalEx > 0 ? Math.round((solvedEx / totalEx) * 100) : 0;
      const isAct = domainFilter === d.key;
      return `
        <div class="mastery-axis-card ${isAct ? 'active' : ''}" onclick="setDomainFilter('${isAct ? 'all' : d.key}')" title="Nhấp để lọc riêng trục ${d.label}">
          <div class="mastery-axis-top">
            <span>${d.icon} ${d.short}</span>
            <span style="color:${solvedEx > 0 ? 'var(--primary)' : 'var(--muted)'}">${solvedEx}/${totalEx}${starEx > 0 ? ' (★' + starEx + ')' : ''}</span>
          </div>
          <div class="mastery-bar-track">
            <div class="mastery-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).filter(Boolean).join('');
    gridEl.innerHTML = cards;
  }

  function renderTaxonomyBar() {
    const bar = document.getElementById('taxonomy-bar');
    if (!bar) return;
    const base = gradeBaseProblems().filter(matchesSearch);
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const trads = window.TRADITION_CATALOG_V15 || [];

    const baseAfterTrad = base.filter(p =>
      traditionFilter === 'all' || (Array.isArray(p.traditions) && p.traditions.includes(traditionFilter))
    );
    const baseAfterDom = base.filter(p =>
      domainFilter === 'all' || p.domain === domainFilter
    );

    const activeDomObj = domains.find(d => d.key === domainFilter);
    const activeDomInfo = activeDomObj
      ? `<button type="button" class="tax-pill active" onclick="setDomainFilter('all')" title="Nhấp để bỏ lọc riêng trục này">${activeDomObj.icon} Đang lọc: ${activeDomObj.short} ✕</button>`
      : `<span style="font-size:12px;color:var(--muted);font-weight:650;">💡 Nhấp vào thẻ trục ở trên để lọc nhanh (${baseAfterTrad.length} chuyên đề)</span>`;

    const tradOptions = [
      `<option value="all" ${traditionFilter === 'all' ? 'selected' : ''}>Trường phái: Tất cả (${baseAfterDom.length})</option>`
    ].concat(trads.map(t => {
      const cnt = baseAfterDom.filter(p => Array.isArray(p.traditions) && p.traditions.includes(t.key)).length;
      return `<option value="${t.key}" ${traditionFilter === t.key ? 'selected' : ''}>${t.short} (${cnt})</option>`;
    })).join('');

    const hasSubFilter = domainFilter !== 'all' || traditionFilter !== 'all';
    bar.innerHTML = `
      <div class="tax-row" style="justify-content:space-between;">
        <div class="tax-row">
          ${activeDomInfo}
        </div>
        <div class="tax-row">
          <select class="tax-trad-select" aria-label="Lọc theo trường phái nguồn" onchange="setTraditionFilter(this.value)">
            ${tradOptions}
          </select>
          <button type="button" class="tax-pill" onclick="toggleGroupedStripMode()" title="Đổi cách trình bày danh sách chuyên đề">
            ${groupedStripMode ? 'Nhóm theo Trục' : 'Lưới gọn'}
          </button>
          ${hasSubFilter ? `<button type="button" class="tax-pill" style="border-color:var(--rose);color:var(--rose);" onclick="resetTaxonomyFilters()">✕ Đặt lại</button>` : ''}
        </div>
      </div>
    `;
  }

  function countSolvedExamsInGrade(g) {
    let cnt = 0;
    problems.filter(p => p.grade === g).forEach(p => {
      [1, 2, 3, 4].forEach(k => { if (solvedSet.has(p.id + '-' + k)) cnt++; });
    });
    return cnt;
  }

  window.setGradeFilter = function (g) {
    gradeFilter = String(g);
    document.querySelectorAll('[data-gfilter]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
    });
    renderLevelBanner();
    renderDomainMasteryGrid();
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  function renderLevelBanner() {
    const banner = document.getElementById('level-banner');
    if (!banner) return;
    const grandTotal = countAllExams(problems);
    let starCnt = 0, revCnt = 0;
    Object.keys(masteryMap).forEach(k => {
      if (masteryMap[k] === 'star') starCnt++;
      else if (masteryMap[k] === 'review') revCnt++;
    });
    const badgeExtra = (starCnt > 0 ? ` · ★ ${starCnt} tự giải` : '') + (revCnt > 0 ? ` · ↺ ${revCnt} cần ôn` : '');

    if (gradeFilter === 'all') {
      banner.innerHTML = `
        <div style="font-size:17.5px;font-weight:900;">Toàn Bộ 4 Khối Lớp (Lớp 6 → Lớp 9) — ${problems.length} Chuyên Đề • ${grandTotal} Đề</div>
        <span class="badge badge-topic">Đã hoàn thành: ${solvedSet.size} / ${grandTotal} đề${badgeExtra}</span>
      `;
    } else {
      const g = parseInt(gradeFilter, 10);
      const gProbs = problems.filter(p => p.grade === g);
      const totalExamsG = countAllExams(gProbs);
      const doneExamsG = countSolvedExamsInGrade(g);
      banner.innerHTML = `
        <div style="font-size:17.5px;font-weight:900;">Lộ Trình Lớp ${g} — ${gProbs.length} Chuyên Đề (${totalExamsG} Đề) theo 6 Trục Chuyên Môn</div>
        <span class="badge badge-topic">Tiến độ Lớp ${g}: ${doneExamsG} / ${totalExamsG} đề${badgeExtra}</span>
      `;
    }

    [6, 7, 8, 9].forEach(g => {
      const btn = document.querySelector(`[data-gfilter="${g}"]`);
      if (btn) {
        const gProbs = problems.filter(p => p.grade === g);
        btn.textContent = `Lớp ${g} (${gProbs.length} CĐ)`;
      }
    });
    const allBtn = document.querySelector('[data-gfilter="all"]');
    if (allBtn) allBtn.textContent = `Tất cả (${problems.length} CĐ)`;
  }

  function renderStudioContextBar(prob) {
    if (!prob) return;
    document.querySelectorAll('[data-sgrade]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sgrade') === String(prob.grade));
    });
    const sel = document.getElementById('studio-prob-select');
    if (sel) {
      const gradeList = problems.filter(p => p.grade === prob.grade);
      const groups = [];
      const byDom = {};
      gradeList.forEach(p => {
        const dk = p.domain || 'other';
        if (!byDom[dk]) {
          byDom[dk] = { label: (p.domainIcon || '①') + ' ' + (p.domainShort || p.domainLabel || 'Chuyên đề'), list: [] };
          groups.push(byDom[dk]);
        }
        byDom[dk].list.push(p);
      });
      sel.innerHTML = groups.map(grp => `
        <optgroup label="${grp.label}">
          ${grp.list.map(p => {
            const doneCnt = solvedCountOfType(p.id);
            const suffix = doneCnt > 0 ? ` (✓${doneCnt}/4)` : '';
            const cShort = p.code.split('•')[1] ? p.code.split('•')[1].trim() : p.code;
            return `<option value="${p.id}" ${p.id === prob.id ? 'selected' : ''}>${cShort}: ${p.shortTitle}${suffix}</option>`;
          }).join('')}
        </optgroup>
      `).join('');
      sel.value = String(prob.id);
    }
    renderSprintBar();
  }

  function renderChipHtml(p) {
    const active = p.id === currentId;
    const shortTopic = p.topic.replace(/^Dạng\s*\d+:\s*/i, '');
    const examPills = [1, 2, 3, 4].map(k => {
      const key = p.id + '-' + k;
      const st = masteryStatusOf(key);
      const cls = st === 'star' || st === 'solved' ? 'done' : (st === 'review' ? 'review' : '');
      const mark = st === 'star' ? '★ ' : (st === 'solved' ? '✓ ' : (st === 'review' ? '↺ ' : ''));
      return `<button type="button" class="chip-exam-pill ${cls}" onclick="event.stopPropagation(); openProblemInStudio(${p.id}, ${k})">${mark}Bài ${k}</button>`;
    }).join('');
    return `
      <div class="prob-chip ${active ? 'active' : ''}" onclick="openProblemInStudio(${p.id}, 1)">
        <div>
          <div class="prob-chip-top">
            <span>${p.code} <span class="trad-flags" title="Trường phái xuất xứ">${tradFlagsOf(p)}</span></span>
            <span class="prob-chip-stars">${starsHtml(p.stars)}</span>
          </div>
          <div class="prob-chip-title" title="${p.shortTitle}">${p.shortTitle}</div>
          <div style="font-size:12.2px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px;" title="${shortTopic}">
            ${shortTopic}
          </div>
        </div>
        <div class="chip-exam-row">${examPills}</div>
      </div>
    `;
  }

  function renderStrip() {
    renderTaxonomyBar();
    renderDomainMasteryGrid();
    const strip = document.getElementById('problem-strip');
    const list = filteredProblems();
    if (!strip) return;
    if (list.length === 0) {
      strip.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 14px 18px; border-radius: 12px; background: var(--card-alt); border: 1px dashed var(--border-bright); font-size: 14px; color: var(--muted);">
          Không có chuyên đề nào khớp tổ hợp bộ lọc hiện tại${searchQuery ? ` (từ khóa <b>"${searchQuery}"</b>)` : ''}.
          <button type="button" class="btn stepper-btn" style="margin-left:10px;" onclick="document.getElementById('quick-search').value=''; resetTaxonomyFilters(); onQuickSearch('');">↺ Hiển thị lại toàn bộ</button>
        </div>
      `;
    } else if (!groupedStripMode) {
      strip.innerHTML = list.map(renderChipHtml).join('');
    } else {
      const groups = [];
      const byKey = {};
      list.forEach(p => {
        const gKey = (gradeFilter === 'all' ? p.grade : '') + '_' + (p.domain || 'other');
        if (!byKey[gKey]) {
          byKey[gKey] = {
            title: (gradeFilter === 'all' ? 'Lớp ' + p.grade + ' — ' : '') + (p.domainIcon || '①') + ' ' + (p.domainLabel || 'Chuyên đề'),
            items: []
          };
          groups.push(byKey[gKey]);
        }
        byKey[gKey].items.push(p);
      });
      strip.innerHTML = groups.map(grp => {
        let doneInGrp = 0;
        const totInGrp = countAllExams(grp.items);
        grp.items.forEach(p => { [1,2,3,4].forEach(k => { if (solvedSet.has(p.id + '-' + k)) doneInGrp++; }); });
        return `
          <div class="domain-group-header">
            <span>${grp.title}</span>
            <span class="domain-group-sub">${grp.items.length} chuyên đề • Đã giải ${doneInGrp}/${totInGrp} đề</span>
          </div>
          ${grp.items.map(renderChipHtml).join('')}
        `;
      }).join('');
    }

    const totalExams = countAllExams(problems);
    const progEl = document.getElementById('progress-pill');
    if (progEl) progEl.textContent = `✓ ${solvedSet.size} / ${totalExams}`;
    renderLevelBanner();
  }

  // ==========================================================================
  // 4-QUESTION SMART PRACTICE SPRINT
  // ==========================================================================
  window.startPracticeSprint = function () {
    const gTarget = gradeFilter === 'all'
      ? ((problems.find(p => p.id === currentId) || { grade: 6 }).grade)
      : parseInt(gradeFilter, 10);
    const poolByTier = [[], [], [], []];
    problems.filter(p => p.grade === gTarget).forEach(p => {
      [1, 2, 3, 4].forEach(tier => {
        const key = p.id + '-' + tier;
        poolByTier[tier - 1].push({
          id: p.id,
          examNum: tier,
          code: p.code,
          shortTitle: p.shortTitle,
          unsolved: !solvedSet.has(key)
        });
      });
    });

    sprintItems = [0, 1, 2, 3].map(idx => {
      const tierPool = poolByTier[idx];
      const candidates = tierPool.filter(x => x.unsolved);
      const src = candidates.length > 0 ? candidates : tierPool;
      return src[Math.floor(Math.random() * src.length)];
    }).filter(Boolean);

    sprintIdx = 0;
    if (sprintItems.length > 0) {
      window.switchAppView('studio');
      selectProblem(sprintItems[0].id, sprintItems[0].examNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.startReviewSprint = function () {
    const scopeProbs = gradeFilter === 'all'
      ? problems
      : problems.filter(p => p.grade === parseInt(gradeFilter, 10));
    const srcProbs = scopeProbs.length > 0 ? scopeProbs : problems;
    const reviewList = [];
    const todoList = [];
    srcProbs.forEach(p => {
      [1, 2, 3, 4].forEach(tier => {
        const key = p.id + '-' + tier;
        const item = { id: p.id, examNum: tier, code: p.code, shortTitle: p.shortTitle, unsolved: !solvedSet.has(key) };
        const st = masteryStatusOf(key);
        if (st === 'review') reviewList.push(item);
        else if (st === 'todo') todoList.push(item);
      });
    });
    const combined = reviewList.concat(todoList);
    if (combined.length === 0) {
      window.startPracticeSprint();
      return;
    }
    const picked = [];
    const pool = combined.slice();
    while (picked.length < 4 && pool.length > 0) {
      const rIdx = picked.length < reviewList.length ? 0 : Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(rIdx, 1)[0]);
    }
    sprintItems = picked;
    sprintIdx = 0;
    if (sprintItems.length > 0) {
      window.switchAppView('studio');
      selectProblem(sprintItems[0].id, sprintItems[0].examNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  let mobileVizPinned = false;
  window.toggleMobilePinViz = function (force) {
    const vCard = document.getElementById('viz-studio-card');
    const btn = document.getElementById('btn-mob-pin-viz');
    if (!vCard) return;
    mobileVizPinned = typeof force === 'boolean' ? force : !mobileVizPinned;
    vCard.classList.toggle('mob-viz-pinned', mobileVizPinned);
    if (btn) {
      btn.classList.toggle('active', mobileVizPinned);
      btn.textContent = mobileVizPinned ? '📌 Bỏ ghim' : '📌 Ghim hình';
    }
  };

  window.exportProgressJson = function () {
    const payload = {
      version: 'v28',
      exportedAt: new Date().toISOString(),
      solved: Array.from(solvedSet),
      mastery: masteryMap,
      notes: notesMap,
      mockHistory: JSON.parse(localStorage.getItem('olympiad_mock_history_v28') || '[]')
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'olympiad-toan-tin-progress.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  window.importProgressJson = function (e) {
    const file = e && e.target && e.target.files ? e.target.files[0] : null;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.solved)) solvedSet = new Set(data.solved.map(String));
        if (data.mastery && typeof data.mastery === 'object') masteryMap = Object.assign({}, masteryMap, data.mastery);
        if (data.notes && typeof data.notes === 'object') notesMap = Object.assign({}, notesMap, data.notes);
        saveSolved();
        try { localStorage.setItem('olympiad_notes_v18', JSON.stringify(notesMap)); } catch (_) {}
        if (Array.isArray(data.mockHistory)) {
          try { localStorage.setItem('olympiad_mock_history_v28', JSON.stringify(data.mockHistory)); } catch (_) {}
        }
        renderStrip();
        syncScratchpadContent();
        const prob = problems.find(p => p.id === currentId);
        if (prob) renderProblemContent(prob);
      } catch (_) {}
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  };

  window.jumpSprintSlot = function (idx) {
    if (!sprintItems[idx]) return;
    sprintIdx = idx;
    selectProblem(sprintItems[idx].id, sprintItems[idx].examNum);
  };

  window.exitPracticeSprint = function () {
    sprintItems = [];
    sprintIdx = 0;
    renderSprintBar();
  };

  function renderSprintBar() {
    const bar = document.getElementById('sprint-bar');
    if (!bar) return;
    if (!sprintItems.length) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    bar.classList.remove('hidden');
    let doneCnt = 0;
    const slotsHtml = sprintItems.map((it, i) => {
      const isCur = it.id === currentId && it.examNum === subExam;
      const isDone = solvedSet.has(it.id + '-' + it.examNum);
      if (isDone) doneCnt++;
      return `<button type="button" class="sprint-slot-btn ${isCur ? 'active' : (isDone ? 'done' : '')}" onclick="jumpSprintSlot(${i})">${isDone ? '✓ ' : ''}Câu ${i + 1} (Đề ${it.examNum})</button>`;
    }).join('');
    bar.innerHTML = `
      <div class="sprint-slots">
        <b>⚡ Đề luyện nhanh 4 câu (${doneCnt}/${sprintItems.length}):</b>
        ${slotsHtml}
      </div>
      <button type="button" class="btn-strip-action" onclick="exitPracticeSprint()">✕ Kết thúc phiên</button>
    `;
  }

  // ==========================================================================
  // STUDIO PROBLEM SELECTION, MOUNTING & SYNCHRONIZED STAGE WALKTHROUGH
  // ==========================================================================
  function isStage0ReadoutSpoilerText(txt, ans0, escAns) {
    if (!txt) return false;
    if (/Đáp số|Đáp án|Kết quả cuối|Nghiệm duy nhất/i.test(txt)) return true;
    if (ans0 && ans0.length >= 2 && escAns) {
      const re = new RegExp('(⇒|⟹|=|là|được|tổng|bằng|đúng)\\s*' + escAns + '(\\b|°|!|\\.)', 'i');
      if (re.test(txt)) return true;
    }
    return false;
  }

  function isStage0ButtonSpoilerText(bt, ans0, escAns) {
    if (!bt) return false;
    if (/Đáp án|Đáp số|Thắng!|nghiệm chuẩn/i.test(bt)) return true;
    if (ans0 && ans0.length >= 2 && escAns) {
      const re = new RegExp('(=|→|⇒|về|tới|đặt|gốc|chốt)[^a-zA-Z0-9]*' + escAns + '(\\b|°|!|\\))', 'i');
      if (re.test(bt)) return true;
    }
    return false;
  }

  function syncStage0ControlSpoilerGuard(prob) {
    const mount = document.getElementById('viz-mount');
    if (!mount || !prob) return;
    const subObj = getSubExamObj(prob);
    const activeObj = subObj || prob;
    const ans0 = String((activeObj.acceptedAnswers || [])[0] || '').trim();
    const escAns = ans0 ? ans0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';

    v24VizMutGuard = true;
    try {
      const allSliders = mount.querySelectorAll('input[type="range"]').length;
      const allSvgClicks = mount.querySelectorAll('[data-idx], [data-n], [data-v], [data-i], [data-bi], [data-nidx], [data-cell], .viz-drag-handle').length;
      const btns = Array.from(mount.querySelectorAll('button'));

      btns.forEach(btn => {
        if (!btn.hasAttribute('data-v34-btn-checked')) {
          btn.setAttribute('data-v34-btn-checked', '1');
          const origTxt = (btn.textContent || '').trim();
          if (isStage0ButtonSpoilerText(origTxt, ans0, escAns)) {
            btn.setAttribute('data-v34-ans-btn', '1');
            btn.setAttribute('data-v34-orig-html', btn.innerHTML);
          }
        }
      });

      const spoilerBtns = btns.filter(b => b.getAttribute('data-v34-ans-btn') === '1');
      const nonSpoilerControlCount = allSliders + allSvgClicks + (btns.length - spoilerBtns.length);

      spoilerBtns.forEach((btn, idx) => {
        const origHtml = btn.getAttribute('data-v34-orig-html') || btn.innerHTML;
        if (currentStage < 3) {
          if (nonSpoilerControlCount === 0 && idx === 0) {
            btn.classList.remove('hidden');
            btn.disabled = false;
            btn.textContent = '⚡ Thử cấu hình đặc biệt';
          } else {
            btn.classList.add('hidden');
            btn.disabled = true;
            btn.textContent = '🔒 Mở ở Bước 3';
          }
        } else {
          btn.classList.remove('hidden');
          btn.disabled = false;
          if (btn.innerHTML !== origHtml) btn.innerHTML = origHtml;
        }
      });

      mount.querySelectorAll('.readout-box').forEach(rb => {
        const curTxt = (rb.textContent || '').trim();
        const isMaskedMsg = curTxt.indexOf('Chế độ tự khám phá') !== -1;
        if (!isMaskedMsg) {
          rb.setAttribute('data-v34-orig-readout', rb.innerHTML);
        }
        if (currentStage < 3) {
          if (!isMaskedMsg && isStage0ReadoutSpoilerText(curTxt, ans0, escAns)) {
            rb.setAttribute('data-v34-masked', '1');
            rb.innerHTML = '🧭 <b>Chế độ tự khám phá:</b> Kéo thanh trượt hoặc thao tác trên mô hình để quan sát sự biến thiên và tự dự đoán kết quả trước khi mở lời giải.';
          }
        } else if (isMaskedMsg && rb.hasAttribute('data-v34-orig-readout')) {
          rb.innerHTML = rb.getAttribute('data-v34-orig-readout');
        }
      });
    } finally {
      releaseVizMutGuardMicrotask();
    }
  }

  function mountCurrentExamVisualizer(prob) {
    const vizMountEl = document.getElementById('viz-mount');
    const nextKey = prob.id + '-' + subExam;
    if (activeVizKey !== nextKey || !vizMountEl || vizMountEl.children.length === 0) {
      activeVizKey = nextKey;
      window.mountVisualizer(prob.vizId, vizMountEl, subExam, prob);
      if (sketchOpen) {
        window.clearSketchCanvas();
        setTimeout(() => resizeSketchCanvas(false), 30);
      }
    } else if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
    syncStage0ControlSpoilerGuard(prob);
  }

  window.resetCurrentVisualizer = function () {
    stopWalkthroughTimer();
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    activeVizKey = '';
    vizZoomPct = 100;
    mountCurrentExamVisualizer(prob);
    if (currentStage > 0 && typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(currentStage);
    }
    syncStage0ControlSpoilerGuard(prob);
    syncStepperUI(prob);
    enhanceMathAndSvgLinks();
    triggerControlledVizStageAnim();
  };

  window.previewVizStageFromProofStep = function (stNum, btnEl) {
    stopWalkthroughTimer();
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const st = Math.max(0, Math.min(4, parseInt(stNum, 10) || 1));
    if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(st);
    }
    const curSvg = document.querySelector('#viz-mount svg');
    if (curSvg) {
      v24VizMutGuard = true;
      try { syncSvgStageProgressHud(curSvg, st); } finally { releaseVizMutGuardMicrotask(); }
    }
    const pillsEl = document.getElementById('viz-stage-pills');
    if (pillsEl) {
      pillsEl.innerHTML = STAGE_PILL_LABELS.map((lbl, idx) => {
        const cls = idx === st ? 'stage-pill active' : (idx < st ? 'stage-pill done' : 'stage-pill');
        const ttl = STAGE_PILL_TITLES[idx] || '';
        return `<button type="button" class="${cls}" title="${ttl}" onclick="setWalkthroughStage(${idx})">${lbl}</button>`;
      }).join('');
    }
    const progFill = document.getElementById('viz-progress-fill');
    if (progFill) {
      const pcts = [8, 28, 52, 76, 100];
      progFill.style.width = (pcts[st] || 8) + '%';
    }
    const capEl = document.getElementById('viz-stage-caption');
    if (capEl) {
      let arr = VIZ_STAGE_CAPTIONS[prob.vizId] || (window.VIZ_STAGE_CAPTIONS_EXT && window.VIZ_STAGE_CAPTIONS_EXT[prob.vizId]);
      if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
        const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
        if (vMeta && vMeta.caps) arr = vMeta.caps;
      }
      capEl.innerHTML = (arr && arr[st])
        ? arr[st]
        : `<b>Bước ${st}/4:</b> Quan sát sự thay đổi tương ứng trên mô hình trực quan.`;
    }
    document.querySelectorAll('#sol-body .sol-step-card.viz-synced-step').forEach(el => el.classList.remove('viz-synced-step'));
    document.querySelectorAll('#sol-body .sol-step-viz-sync-btn.active').forEach(el => el.classList.remove('active'));
    if (btnEl) {
      btnEl.classList.add('active');
      const card = btnEl.closest('.sol-step-card');
      if (card) card.classList.add('viz-synced-step');
    }
    enhanceMathAndSvgLinks();
    triggerControlledVizStageAnim();
    if (window.innerWidth < 1100 && !mobileVizPinned) {
      const vCard = document.getElementById('viz-studio-card');
      if (vCard) vCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  window.selectProblem = function (id, examNum) {
    const prob = problems.find(p => p.id === id);
    if (!prob) return;
    stopWalkthroughTimer();
    currentId = id;
    subExam = examNum || 1;
    hintOpen = false;
    hintUnlocked = 1;
    activeHintViewTier = 1;
    activeSolIdx = 0;
    activeSolPane = 'idea';
    problemCollapsed = false;
    formulaDrawerOpen = false;
    proofChunksShown = 2;
    currentStage = 0;

    if (gradeFilter !== 'all' && String(prob.grade) !== gradeFilter) {
      gradeFilter = String(prob.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
    }
    if (domainFilter !== 'all' && prob.domain !== domainFilter) domainFilter = 'all';
    if (traditionFilter !== 'all' && !(Array.isArray(prob.traditions) && prob.traditions.includes(traditionFilter))) {
      traditionFilter = 'all';
    }
    try {
      if (window.history && window.history.replaceState && location.protocol !== 'about:') {
        window.history.replaceState(null, '', '#bai-' + id);
      }
    } catch (_) {}

    saveSessionBookmark();
    renderStrip();
    renderStudioContextBar(prob);
    mountCurrentExamVisualizer(prob);
    renderProblemContent(prob);
    syncStepperUI(prob);
    syncScratchpadContent();
    enhanceMathAndSvgLinks();
  };

  window.switchSubExam = function (num) {
    stopWalkthroughTimer();
    subExam = num;
    hintOpen = false;
    hintUnlocked = 1;
    activeHintViewTier = 1;
    activeSolIdx = 0;
    activeSolPane = 'idea';
    problemCollapsed = false;
    formulaDrawerOpen = false;
    proofChunksShown = 2;
    currentStage = 0;
    const prob = problems.find(p => p.id === currentId);
    if (prob) {
      saveSessionBookmark();
      renderStudioContextBar(prob);
      mountCurrentExamVisualizer(prob);
      renderProblemContent(prob);
      syncStepperUI(prob);
      syncScratchpadContent();
      enhanceMathAndSvgLinks();
    }
  };

  window.openVariantAndScroll = function (num, targetStage) {
    window.switchSubExam(num);
    if (typeof targetStage === 'number' && targetStage > 0) {
      applyStage(targetStage);
    }
    const ws = document.getElementById('workspace-top');
    if (ws && typeof ws.scrollIntoView === 'function') {
      ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.startOrAdvanceGuidedStep = function () {
    stopWalkthroughTimer();
    if (currentStage < 4) {
      applyStage(currentStage + 1);
    } else {
      applyStage(0);
    }
  };

  window.toggleFullOrResetSolutions = function () {
    stopWalkthroughTimer();
    if (currentStage < 4) {
      viewedSolByExam[currentExamKey()] = true;
      activeSolIdx = 'all';
      applyStage(4, 'proof');
    } else {
      activeSolIdx = 0;
      applyStage(0);
    }
  };
  window.toggleShowSolutions = window.toggleFullOrResetSolutions;

  function syncSolutionSubPanes() {
    ['idea', 'proof', 'formula', 'trap', 'variants'].forEach(k => {
      const pane = document.getElementById('spane-' + k);
      if (pane) pane.classList.toggle('hidden', k !== activeSolPane);
    });
    document.querySelectorAll('[data-spane]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-spane') === activeSolPane);
    });
    const showFullExtras = (activeSolPane === 'proof' && currentStage >= 3);
    const trapBr = document.getElementById('proof-trap-bridge');
    const extBr = document.getElementById('proof-extension-bridge');
    if (trapBr) trapBr.classList.toggle('hidden', !showFullExtras);
    if (extBr) extBr.classList.toggle('hidden', !showFullExtras);
  }

  window.setSolutionPane = function (paneName) {
    const valid = ['idea', 'proof', 'formula', 'trap', 'variants'];
    const nextPane = valid.includes(paneName) ? paneName : 'proof';
    if (nextPane === 'proof' && currentStage < 2) {
      applyStage(2, 'proof');
      return;
    }
    if (nextPane === 'trap' && currentStage < 3) {
      applyStage(3, 'trap');
      return;
    }
    if (currentStage === 0) {
      applyStage(1, nextPane);
      return;
    }
    activeSolPane = nextPane;
    syncSolutionSubPanes();
  };

  function triggerControlledVizStageAnim() {
    const mountEl = document.getElementById('viz-mount');
    if (!mountEl) return;
    mountEl.classList.remove('viz-stage-anim');
    void mountEl.offsetWidth;
    mountEl.classList.add('viz-stage-anim');
    setTimeout(() => mountEl.classList.remove('viz-stage-anim'), 260);
  }

  function applyStage(st, forcedPane) {
    const clamped = Math.max(0, Math.min(4, st));
    const changed = clamped !== currentStage;
    currentStage = clamped;
    if (clamped >= 2 && !solvedSet.has(currentExamKey())) {
      viewedSolByExam[currentExamKey()] = true;
    }
    if (clamped <= 2) {
      proofChunksShown = 2;
    } else {
      proofChunksShown = 99;
    }

    if (forcedPane) {
      activeSolPane = forcedPane;
    } else if (clamped === 1) {
      activeSolPane = 'idea';
    } else if (clamped === 2) {
      activeSolPane = 'proof';
      activeSolIdx = 0;
    } else if (clamped >= 3) {
      if (activeSolPane === 'idea') activeSolPane = 'proof';
    }

    const prob = problems.find(p => p.id === currentId);
    if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(currentStage);
    }
    if (prob) syncStage0ControlSpoilerGuard(prob);
    const curSvg = document.querySelector('#viz-mount svg');
    if (curSvg) {
      v24VizMutGuard = true;
      try { syncSvgStageProgressHud(curSvg); } finally { releaseVizMutGuardMicrotask(); }
    }
    if (changed) triggerControlledVizStageAnim();
    if (prob) {
      updateStageVisibility(prob);
      syncStepperUI(prob);
      enhanceMathAndSvgLinks();
    }
  }

  window.setWalkthroughStage = function (st) {
    stopWalkthroughTimer();
    applyStage(st);
  };

  window.stepWalkthrough = function (delta) {
    stopWalkthroughTimer();
    if (delta > 0 && currentStage >= 4) {
      applyStage(0);
    } else {
      applyStage(currentStage + delta);
    }
  };

  window.toggleSlowWalkthrough = function () {
    if (walkthroughTimer) {
      stopWalkthroughTimer();
      return;
    }
    if (currentStage >= 4) {
      applyStage(0);
    }
    const autoBtn = document.getElementById('btn-viz-auto');
    if (autoBtn) autoBtn.textContent = '⏸';
    walkthroughTimer = setInterval(() => {
      if (currentStage < 4) {
        applyStage(currentStage + 1);
        if (currentStage >= 4) stopWalkthroughTimer();
      } else {
        stopWalkthroughTimer();
      }
    }, 3400);
  };

  function syncStepperUI(prob) {
    const pillsEl = document.getElementById('viz-stage-pills');
    if (pillsEl) {
      pillsEl.innerHTML = STAGE_PILL_LABELS.map((lbl, idx) => {
        const cls = idx === currentStage ? 'stage-pill active' : (idx < currentStage ? 'stage-pill done' : 'stage-pill');
        const ttl = STAGE_PILL_TITLES[idx] || '';
        return `<button type="button" class="${cls}" title="${ttl}" onclick="setWalkthroughStage(${idx})">${lbl}</button>`;
      }).join('');
    }

    const progFill = document.getElementById('viz-progress-fill');
    if (progFill) {
      const pcts = [8, 28, 52, 76, 100];
      progFill.style.width = (pcts[currentStage] || 8) + '%';
    }

    const prevVizBtn = document.getElementById('btn-viz-prev');
    const nextVizBtn = document.getElementById('btn-viz-next');
    const guideBtn = document.getElementById('btn-step-guide');
    if (prevVizBtn) {
      prevVizBtn.disabled = (currentStage <= 0);
      prevVizBtn.style.opacity = currentStage <= 0 ? '0.42' : '1';
    }
    if (nextVizBtn) {
      if (currentStage < 3) {
        nextVizBtn.textContent = `▶ Bước tiếp (${currentStage + 1}/4)`;
      } else if (currentStage === 3) {
        nextVizBtn.textContent = '🎯 Hiện Đáp án (4/4)';
      } else {
        nextVizBtn.textContent = '↺ Về Hình gốc';
      }
    }
    if (guideBtn) {
      guideBtn.textContent = currentStage === 0
        ? '▶ Từng bước'
        : (currentStage < 4 ? `▶ Bước ${currentStage + 1}/4` : '↺ Làm lại');
    }

    const capEl = document.getElementById('viz-stage-caption');
    if (capEl && prob) {
      let arr = VIZ_STAGE_CAPTIONS[prob.vizId] || (window.VIZ_STAGE_CAPTIONS_EXT && window.VIZ_STAGE_CAPTIONS_EXT[prob.vizId]);
      if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
        const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
        if (vMeta && vMeta.caps) arr = vMeta.caps;
      }
      capEl.innerHTML = (arr && arr[currentStage])
        ? arr[currentStage]
        : `<b>Bước ${currentStage}/4:</b> Quan sát sự thay đổi tương ứng trên mô hình trực quan.`;
    }
    syncVizInteractiveGuide(prob);
  }

  function syncVizInteractiveGuide(prob) {
    const guideEl = document.getElementById('viz-guide');
    if (!guideEl || !prob) return;
    const mount = document.getElementById('viz-mount');
    const sliders = mount ? mount.querySelectorAll('input[type="range"]').length : 0;
    const btns = mount ? mount.querySelectorAll('button:not(.hidden)').length : 0;
    const drags = mount ? mount.querySelectorAll('.viz-drag-handle').length : 0;
    const clickNodes = mount ? mount.querySelectorAll('[data-idx], [data-n], [data-v], [data-i], [data-bi], [data-nidx], [data-cell]').length : 0;

    const actions = [];
    if (drags > 0) actions.push('<b>Kéo trực tiếp điểm sáng</b> trên hình SVG');
    if (clickNodes > 0) actions.push('<b>Nhấp trực tiếp vào phần tử trên hình</b> để đổi trạng thái');
    if (sliders > 0) actions.push(`<b>Kéo ${sliders > 1 ? sliders + ' thanh trượt' : 'thanh trượt'} tham số</b> để thử nghiệm tức thì`);
    if (btns > 0) actions.push('<b>Bấm nút điều khiển</b> dưới hình để chạy thử kịch bản');
    actions.push('Dùng dãy <b>0·Gốc → 4·Đáp án</b> (hoặc phím <b>← / →</b>) để xem 5 bước dựng hình, bấm <b>↺</b> để đặt lại &amp; bấm <b>✎ Vẽ phụ</b> để kẻ đường phụ');

    const customNote = (subExam === 1 && prob.vizGuideHtml) ? `<div style="margin-bottom:3px;">${prob.vizGuideHtml}</div>` : '';
    guideEl.innerHTML = `${customNote}<div>💡 <b>Hướng dẫn tương tác:</b> ${actions.join(' • ')}.</div>`;
    guideEl.classList.remove('hidden');
  }

  function getSubExamObj(prob) {
    if (subExam === 4 && prob.exam4) return prob.exam4;
    if (subExam === 3 && prob.exam3) return prob.exam3;
    if (subExam === 2 && prob.exam2) return prob.exam2;
    return null;
  }

  function renderVariantLadder(prob) {
    const box = document.getElementById('variant-ladder');
    if (!box || !prob) return;
    const tiers = [
      { num: 1, title: prob.shortTitle + ' — ' + prob.exam, twist: 'Bài mẫu cốt lõi với 3 cách giải độc lập.' }
    ];
    if (prob.exam2) tiers.push({ num: 2, title: prob.exam2.title, twist: prob.exam2.twistSummary || 'Biến đổi tương tự.' });
    if (prob.exam3) tiers.push({ num: 3, title: prob.exam3.title, twist: prob.exam3.twistSummary || prob.exam3.exam });
    if (prob.exam4) tiers.push({ num: 4, title: prob.exam4.title, twist: prob.exam4.twistSummary || 'Thử thách nâng cao.' });

    box.innerHTML = `
      <div class="variant-ladder-grid">
        ${tiers.map(t => `
          <div class="variant-card">
            <div>
              <div style="font-size:12px;font-weight:850;color:var(--blue);margin-bottom:4px;">Bài ${t.num}/4</div>
              <div style="font-weight:800;font-size:13.5px;">${String(t.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '')}</div>
              <div style="font-size:12.2px;color:var(--muted);margin-top:4px;">${t.twist}</div>
            </div>
            <div>
              <button type="button" class="btn stepper-btn" onclick="openVariantAndScroll(${t.num}, 0)">Mở Bài ${t.num} →</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderNextTierStrip(prob) {
    const strip = document.getElementById('next-tier-strip');
    if (!strip || !prob) return;
    const nextNum = subExam < 4 ? subExam + 1 : 1;
    const nextMap = { 1: prob, 2: prob.exam2, 3: prob.exam3, 4: prob.exam4 };
    const nextObj = nextMap[nextNum];
    if (!nextObj) {
      strip.innerHTML = '';
      return;
    }
    const cleanNext = nextNum === 1
      ? prob.shortTitle
      : String(nextObj.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    strip.innerHTML = `
      <span>${subExam < 4 ? '🔥 <b>Bài luyện tiếp theo trong chuyên đề:</b>' : '↺ <b>Đã ở mức cuối chuyên đề:</b>'} Bài ${nextNum}/4 — ${cleanNext}</span>
      <button type="button" class="btn btn-amber stepper-btn" onclick="openVariantAndScroll(${nextNum}, 0)">Làm Bài ${nextNum} →</button>
    `;
  }

  function examDoneSymbol(key) {
    const st = masteryStatusOf(key);
    if (st === 'star') return ' ★';
    if (st === 'solved') return ' ✓';
    if (st === 'review') return ' ↺';
    return '';
  }

  function buildSymbolQuickGlossaryHtml(rawSample, openByDefault) {
    const txt = String(rawSample || '');
    const items = [];
    if (/\bmod\b|≡/i.test(txt)) {
      items.push('<li><b><code>a mod m</code> &amp; <code>A ≡ B (mod m)</code> (Số dư phép chia):</b> <code>a mod m</code> là <b>số dư khi chia <code>a</code> cho <code>m</code></b> (ví dụ <code>14 mod 3 = 2</code> vì <code>14 = 3×4 + 2</code>). Dấu 3 gạch <code>A ≡ B (mod m)</code> nghĩa là <code>A</code> và <code>B</code> có <b>cùng số dư khi chia cho <code>m</code></b>.</li>');
    }
    if (/⋮|\s∣\s/.test(txt)) {
      items.push('<li><b><code>A ⋮ m</code> / <code>m ∣ A</code> (Chia hết):</b> <code>A ⋮ m</code> đọc là "<code>A</code> chia hết cho <code>m</code>"; <code>m ∣ A</code> đọc là "<code>m</code> là ước của <code>A</code>".</li>');
    }
    if (/ƯCLN|BCNN/.test(txt)) {
      items.push('<li><b><code>ƯCLN(a, b)</code> &amp; <code>BCNN(a, b)</code>:</b> <code>ƯCLN</code> là số lớn nhất mà cả <code>a, b</code> cùng chia hết (bằng <code>1</code> gọi là hai số <i>nguyên tố cùng nhau</i>); <code>BCNN</code> là số dương nhỏ nhất chia hết cho cả <code>a</code> và <code>b</code>.</li>');
    }
    if (/∈/.test(txt)) {
      items.push('<li><b><code>x ∈ {a, b, ...}</code> (Thuộc tập hợp):</b> Đọc là "<code>x</code> nhận một trong các giá trị bên trong ngoặc nhọn <code>{...}</code>".</li>');
    }
    if (/[⌊⌋⌈⌉]/.test(txt)) {
      items.push('<li><b><code>⌊x⌋</code> (Phần nguyên dưới) &amp; <code>⌈x⌉</code> (Làm tròn lên):</b> <code>⌊7/3⌋ = ⌊2.33⌋ = 2</code> (chia lấy thương nguyên, bỏ phần dư); <code>⌈7/3⌉ = 3</code>.</li>');
    }
    if (/\d+!|\bn!\b|\bk!\b/.test(txt)) {
      items.push('<li><b><code>n!</code> (Giai thừa):</b> Tích tất cả các số tự nhiên từ <code>1</code> đến <code>n</code> (ví dụ <code>4! = 1 × 2 × 3 × 4 = 24</code>; quy ước <code>0! = 1</code>).</li>');
    }
    if (/⊕|\bXOR\b/i.test(txt)) {
      items.push('<li><b><code>A ⊕ B</code> (Phép XOR bit):</b> So sánh từng cột nhị phân — hai bit <b>khác nhau</b> cho ra <code>1</code>, hai bit <b>giống nhau</b> cho ra <code>0</code>.</li>');
    }
    if (/m-binom|\bC\(\d+,\s*\d+\)/.test(txt)) {
      items.push('<li><b>Tổ hợp <code>C(n, k)</code>:</b> Số cách chọn ra <code>k</code> phần tử (không tính thứ tự) từ <code>n</code> phần tử: <code>n(n−1)···(n−k+1) ÷ (1·2···k)</code>.</li>');
    }
    if (!items.length) return '';
    return `
      <details ${openByDefault ? 'open' : ''} style="margin-top:9px;padding:8px 12px;border-radius:9px;background:var(--card);border:1px dashed var(--border-bright);font-size:13.3px;line-height:1.58;">
        <summary style="cursor:pointer;font-weight:800;color:var(--blue);">💡 Giải nghĩa nhanh ký hiệu Toán – Tin xuất hiện trong bài này</summary>
        <ul style="margin:6px 0 2px;padding-left:19px;">${items.join('')}</ul>
      </details>
    `;
  }

  function buildFormulaEncyclopediaCardHtml(prob, activeTier, mode) {
    if (!prob) return '';
    const enc = window.FORMULA_ENCYCLOPEDIA_V22 || {};
    const f = enc[prob.id];
    if (!f) return '';

    const shortCode = prob.code.split('•')[1] ? prob.code.split('•')[1].trim() : prob.code;
    const totalF = Object.keys(enc).length || problems.length;
    let rightActionHtml = '';
    if (mode === 'drawer') {
      rightActionHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-strip-action" onclick="openFormulaAtlasForGrade(${prob.grade})" title="Mở Bách khoa toàn bộ ${totalF} Công thức & Ứng dụng">📚 Bách khoa ${totalF} Công thức</button>
          <button type="button" class="btn-strip-action" onclick="toggleFormulaDrawer(false)">✕ Thu gọn</button>
        </div>
      `;
    } else if (mode === 'pane') {
      rightActionHtml = `
        <button type="button" class="btn-strip-action" onclick="openFormulaAtlasForGrade(${prob.grade})">📚 Bách khoa ${totalF} Công thức →</button>
      `;
    } else {
      rightActionHtml = `
        <button type="button" class="btn btn-primary stepper-btn" onclick="openProblemInStudio(${prob.id}, 1)">Luyện ${shortCode} →</button>
      `;
    }

    const tierRowsHtml = [1, 2, 3, 4].map(t => {
      const desc = (f.examFormulas && f.examFormulas[t]) || '';
      if (!desc) return '';
      const isAct = mode !== 'atlas' && t === activeTier;
      const btnAction = mode === 'atlas'
        ? `<button type="button" class="btn-strip-action" onclick="openProblemInStudio(${prob.id}, ${t})">Bài ${t} →</button>`
        : (isAct
          ? `<span class="badge badge-topic" style="white-space:nowrap;">Đang xem Bài ${t}</span>`
          : `<button type="button" class="btn-strip-action" onclick="switchSubExamKeepFormula(${t})">Sang Bài ${t}</button>`);
      return `
        <div class="formula-tier-item ${isAct ? 'active-tier' : ''}">
          <div>${desc}</div>
          <div style="flex-shrink:0;">${btnAction}</div>
        </div>
      `;
    }).join('');

    const deepTopic = (window.DEEP_PEDAGOGY_V32 || {})[prob.id] || {};
    const condBlock = deepTopic.theoryConditionsHtml
      ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-bright);"><b>📋 Điều kiện &amp; Quy tắc áp dụng chuẩn:</b><div style="margin-top:3px;">${deepTopic.theoryConditionsHtml}</div></div>`
      : '';
    const appBoostBlock = deepTopic.applicationsBoostHtml
      ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-bright);">${deepTopic.applicationsBoostHtml}</div>`
      : '';

    const cardCls = mode === 'atlas' ? 'formula-atlas-card' : 'formula-enc-wrap';
    return `
      <div class="${cardCls}">
        <div>
          <div class="formula-enc-head">
            <div>
              <div class="formula-enc-kicker">📐 ${prob.code} • ${prob.domainIcon || '①'} ${prob.domainShort || prob.topic} (${tradFlagsOf(prob)})</div>
              <h4 class="formula-enc-title">${f.name}</h4>
            </div>
            ${rightActionHtml}
          </div>
          <div class="math-block">${f.formulaHtml}</div>
          <div class="formula-symbols-note"><b>🔤 Giải nghĩa ký hiệu:</b> ${f.symbolsHtml}</div>
          <div class="formula-enc-grid">
            <div class="formula-enc-sec formula-enc-sec-op">
              <div class="formula-enc-sec-title">⚙️ Bản chất Lý thuyết &amp; Điều kiện Áp dụng</div>
              <div>${f.operationHtml}${condBlock}</div>
            </div>
            <div class="formula-enc-sec formula-enc-sec-app">
              <div class="formula-enc-sec-title">🌍 Ứng dụng Thực tiễn (Toán – Tin, Khoa học &amp; Đời sống)</div>
              <div>${f.applicationsHtml}${appBoostBlock}</div>
            </div>
          </div>
        </div>
        <div class="formula-tier-box">
          <div class="formula-tier-box-title">🧭 Bản đồ Lý thuyết &amp; Phép biến đổi qua 4 Bài Toán Phân Bậc (Không lộ đáp số)</div>
          <div class="formula-tier-list">${tierRowsHtml}</div>
        </div>
      </div>
    `;
  }

  window.toggleFormulaDrawer = function (force) {
    const dr = document.getElementById('formula-primer-drawer');
    const btn = document.getElementById('btn-formula-drawer');
    const prob = problems.find(p => p.id === currentId);
    if (!dr || !prob) return;
    formulaDrawerOpen = typeof force === 'boolean' ? force : !formulaDrawerOpen;
    dr.classList.toggle('hidden', !formulaDrawerOpen);
    if (btn) btn.classList.toggle('active', formulaDrawerOpen);
    if (formulaDrawerOpen) {
      dr.innerHTML = buildFormulaEncyclopediaCardHtml(prob, subExam, 'drawer');
      enhanceMathAndSvgLinks();
    }
  };

  window.switchSubExamKeepFormula = function (num) {
    const wasDrawer = formulaDrawerOpen;
    const prevStage = currentStage;
    const prevPane = activeSolPane;
    window.switchSubExam(num);
    if (wasDrawer) {
      window.toggleFormulaDrawer(true);
    } else if (prevStage > 0 && prevPane === 'formula') {
      applyStage(prevStage, 'formula');
    }
  };

  function renderProblemContent(prob) {
    const eBtns = [1, 2, 3, 4].map(n => document.getElementById('btn-exam-' + n));
    const labels = ['1·Mẫu', '2·Tương tự', '3·Vận dụng', '4·Nâng cao'];
    const fullTitles = [
      'Bài 1: Bài toán mẫu cốt lõi (3 cách giải)',
      'Bài 2: Bài toán tương tự & biến đổi cấu trúc',
      'Bài 3: Bài toán vận dụng thực chiến',
      'Bài 4: Bài toán thử thách nâng cao'
    ];
    const objs = [prob, prob.exam2, prob.exam3, prob.exam4];
    eBtns.forEach((btn, i) => {
      if (!btn) return;
      const n = i + 1;
      if (!objs[i]) {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
        btn.textContent = labels[i] + examDoneSymbol(prob.id + '-' + n);
        btn.title = fullTitles[i];
        btn.className = 'hexam-tab ' + (subExam === n ? 'active' : '');
      }
    });

    syncProblemCollapseUI();

    const subObj = getSubExamObj(prob);
    const activeExamLabel = subObj ? subObj.exam : prob.exam;
    const starBoost = subExam === 4 ? 2 : (subObj ? 1 : 0);
    const diffStars = Math.min(5, prob.stars + starBoost);

    const hasFormula = Boolean((window.FORMULA_ENCYCLOPEDIA_V22 || {})[prob.id]);
    document.getElementById('p-badges').innerHTML = `
      <span class="meta-code-tag">${prob.code} · Bài ${subExam}/4</span>
      <span class="meta-sep">•</span>
      <span>${prob.domainShort || prob.topic} (${tradFlagsOf(prob)})</span>
      <span class="meta-sep">•</span>
      <span>${activeExamLabel}</span>
      <span class="meta-sep">•</span>
      <span class="meta-stars">${starsHtml(diffStars)}</span>
      ${hasFormula ? `<button type="button" id="btn-formula-drawer" class="formula-pill-trigger ${formulaDrawerOpen ? 'active' : ''}" onclick="toggleFormulaDrawer()" title="Xem giới thiệu công thức, bản chất phép tính & ứng dụng thực tế (không lộ đáp số)">📐 Công thức &amp; Ứng dụng</button>` : ''}
    `;

    const cleanTitle = !subObj
      ? (prob.shortTitle || prob.title)
      : String(subObj.title || '').replace(/^(?:Đề|Bài)\s*[1-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    document.getElementById('p-title').textContent = cleanTitle;
    document.getElementById('p-statement').innerHTML = formatEditorialProblemStatement(subObj ? subObj.statementHtml : prob.statementHtml);

    const fmtEl = document.getElementById('ans-format-hint');
    if (fmtEl) {
      fmtEl.innerHTML = buildAnswerFormatHintHtml(subObj || prob);
    }

    const inp = document.getElementById('ans-input');
    inp.value = '';
    inp.classList.remove('input-shake', 'input-correct');
    const rawPh = (subObj ? subObj.answerPlaceholder : prob.answerPlaceholder) || 'Nhập đáp số của bạn...';
    inp.placeholder = rawPh.length > 36 ? 'Nhập đáp số rồi bấm Chấm bài...' : rawPh;

    const fb = document.getElementById('ans-feedback');
    fb.className = 'feedback-msg hidden';
    fb.innerHTML = '';

    const hb = document.getElementById('hint-box');
    hb.classList.toggle('hidden', !hintOpen);
    renderHintBox(prob);

    const fDrawer = document.getElementById('formula-primer-drawer');
    if (fDrawer) {
      fDrawer.classList.toggle('hidden', !formulaDrawerOpen);
      fDrawer.innerHTML = formulaDrawerOpen ? buildFormulaEncyclopediaCardHtml(prob, subExam, 'drawer') : '';
    }

    const glossarySample = subObj
      ? [subObj.thinkingHtml, subObj.solutionHtml, subObj.secondWayHtml].join(' ')
      : [prob.thinkingHtml, (prob.solutions || []).map(s => s.bodyHtml).join(' ')].join(' ');
    const glossaryBoxOpen = buildSymbolQuickGlossaryHtml(glossarySample, true);
    const glossaryBoxCompact = buildSymbolQuickGlossaryHtml(glossarySample, false);

    const fEnc = (window.FORMULA_ENCYCLOPEDIA_V22 || {})[prob.id];
    const deepTopic = (window.DEEP_PEDAGOGY_V32 || {})[prob.id] || {};
    const deepProb = (deepTopic.problems && deepTopic.problems[subExam]) || {};

    const calloutEl = document.getElementById('exam-formula-callout');
    if (calloutEl) {
      if (fEnc && fEnc.examFormulas && fEnc.examFormulas[subExam]) {
        calloutEl.classList.remove('hidden');
        calloutEl.innerHTML = `
          <div class="exam-formula-callout-top">
            <div class="sol-major-title-wrap">
              <span class="major-sec-badge badge-sec-2">MỤC 2</span>
              <span class="exam-formula-tag" title="${String(fEnc.name || '').replace(/"/g, '&quot;')}">Lý Thuyết Nền Tảng &amp; Quy Tắc Áp Dụng — Bài ${subExam}/4</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-strip-action" onclick="setSolutionPane('formula')">📐 Toàn bộ 4 bài trong chuyên đề →</button>
            </div>
          </div>
          <div class="theory-master-sheet">
            <div class="theory-theorem-name">📐 ${fEnc.name}</div>
            <div class="math-block">${fEnc.formulaHtml}</div>
            <div class="theory-row-box"><b>🔤 Giải nghĩa ký hiệu:</b> ${fEnc.symbolsHtml}</div>
            <div class="theory-row-box"><b>⚙️ Bản chất lý thuyết (Vì sao đúng?):</b> ${fEnc.operationHtml}</div>
            ${deepTopic.theoryConditionsHtml ? `<div class="theory-row-box"><b>📋 Điều kiện &amp; Quy tắc áp dụng chuẩn:</b> ${deepTopic.theoryConditionsHtml}</div>` : ''}
            <div class="theory-specific-apply">
              <div class="theory-specific-head">🎯 CỤ THỂ HÓA LÝ THUYẾT VÀO BÀI TOÁN NÀY (BÀI ${subExam}/4)</div>
              <div>${fEnc.examFormulas[subExam]}</div>
              ${deepProb.theoryApplyHtml ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--border-bright);">${deepProb.theoryApplyHtml}</div>` : ''}
            </div>
          </div>
          ${glossaryBoxCompact}
        `;
      } else {
        calloutEl.classList.add('hidden');
        calloutEl.innerHTML = '';
      }
    }

    const fBox = document.getElementById('formula-encyclopedia-box');
    if (fBox) {
      fBox.innerHTML = buildFormulaEncyclopediaCardHtml(prob, subExam, 'pane');
    }

    let vizHeadingText = prob.vizTitle;
    if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
      const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
      if (vMeta && vMeta.title) vizHeadingText = vMeta.title;
    }
    document.getElementById('viz-heading').textContent = vizHeadingText;
    document.getElementById('viz-code-badge').textContent = `· ${prob.code.replace(/\s*•\s*/g, '·')}·B${subExam}/4`;

    const thinkEl = document.getElementById('thinking-box');
    const trapEl = document.getElementById('trap-box');
    const mindsetEl = document.getElementById('mindset-box');
    const primerBridgeEl = document.getElementById('proof-primer-bridge');
    const trapBridgeEl = document.getElementById('proof-trap-bridge');
    const extBridgeEl = document.getElementById('proof-extension-bridge');

    const howToThinkBlock = deepProb.howToThinkHtml
      ? `
        <div class="deep-pedagogy-subcard deep-think-card">
          <div class="deep-pedagogy-subhead">🧭 DẤU HIỆU NHẬN DIỆN &amp; CÁCH TƯ DUY THÁO GỠ ĐIỂM NGHẼN</div>
          <div class="deep-pedagogy-subbody">${deepProb.howToThinkHtml}</div>
        </div>
      `
      : '';

    const fullAppsHtml = (fEnc && fEnc.applicationsHtml ? fEnc.applicationsHtml : '') +
      (deepTopic.applicationsBoostHtml ? `<div style="margin-top:7px;padding-top:7px;border-top:1px dashed var(--border-bright);">${deepTopic.applicationsBoostHtml}</div>` : '');

    const fullExtHtml = (deepProb.extensionHtml ? `<div>${deepProb.extensionHtml}</div>` : '') +
      (prob.mindsetHtml ? `<div style="${deepProb.extensionHtml ? 'margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-bright);' : ''}">${prob.mindsetHtml}</div>` : '');

    if (!subObj) {
      const formattedThink = prob.thinkingHtml ? formatThinkingBoxHtml(prob.thinkingHtml) : prob.hintHtml;
      thinkEl.innerHTML = (prob.thinkingHtml
        ? `<div class="thinking-title">Phân tích Cách Tư Duy &amp; Điểm Mở Khóa Bài Toán</div>${formattedThink}${howToThinkBlock}`
        : `<div class="thinking-title">Gợi mở Ý tưởng cốt lõi</div>${prob.hintHtml}${howToThinkBlock}`) + glossaryBoxOpen;
      if (primerBridgeEl) {
        primerBridgeEl.innerHTML = buildProofPrimerBridgeHtml(formattedThink + howToThinkBlock, '');
      }
      trapEl.innerHTML = prob.trapHtml;
      document.getElementById('final-ans').innerHTML = buildDetailedFinalAnswerHtml(prob, null, 1);
      mindsetEl.innerHTML = `
        <div class="mindset-title">Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa Bài Toán</div>
        ${fullAppsHtml ? `<div class="deep-pedagogy-subcard deep-app-card"><div class="deep-pedagogy-subhead">🌍 ỨNG DỤNG THỰC TIỄN &amp; LIÊN MÔN</div><div class="deep-pedagogy-subbody">${fullAppsHtml}</div></div>` : ''}
        <div class="deep-pedagogy-subcard deep-ext-card"><div class="deep-pedagogy-subhead">🚀 TỔNG QUÁT HÓA &amp; BÀI TOÁN MỞ RỘNG</div><div class="deep-pedagogy-subbody">${fullExtHtml || '<p style="margin:0;">Hãy chuyển sang Bài 2, 3, 4 trên thanh tiêu đề để rèn khả năng thích ứng khi bài toán biến đổi cấu trúc.</p>'}</div></div>
      `;
    } else {
      const labelIdx = subExam === 4
        ? 'Bài 4 (Thử thách nâng cao)'
        : (subExam === 3 ? 'Bài 3 (Vận dụng thực chiến)' : 'Bài 2 (Bài tương tự & biến đổi)');
      const twistNote = subObj.twistSummary
        ? `<p style="margin:0 0 8px;"><b>Điểm phát triển từ Bài mẫu:</b> ${subObj.twistSummary}</p>`
        : `<p style="margin:0 0 8px;">Bài toán <b>${subObj.exam}</b> phát triển từ cấu trúc nền của <b>${prob.topic}</b>.</p>`;
      let strategyBody = '';
      if (subObj.thinkingHtml) {
        strategyBody = formatThinkingBoxHtml(subObj.thinkingHtml);
      } else if (Array.isArray(subObj.hints) && subObj.hints.length >= 2) {
        strategyBody = `<ol class="thinking-roadmap"><li><b>Định hướng:</b> ${subObj.hints[0]}</li><li><b>Chìa khóa:</b> ${subObj.hints[1]}</li></ol>`;
      } else {
        strategyBody = `<div>${subObj.hintHtml || prob.hintHtml}</div>`;
      }
      thinkEl.innerHTML = `<div class="thinking-title">Phân Tích Cách Tư Duy — ${labelIdx}</div>${twistNote}${strategyBody}${howToThinkBlock}${glossaryBoxOpen}`;
      if (primerBridgeEl) {
        primerBridgeEl.innerHTML = buildProofPrimerBridgeHtml(strategyBody + howToThinkBlock, twistNote);
      }
      trapEl.innerHTML = subObj.altMethodAndTrapHtml || prob.trapHtml;
      document.getElementById('final-ans').innerHTML = buildDetailedFinalAnswerHtml(prob, subObj, subExam);
      mindsetEl.innerHTML = `
        <div class="mindset-title">Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa — ${labelIdx}</div>
        ${twistNote}
        ${fullAppsHtml ? `<div class="deep-pedagogy-subcard deep-app-card"><div class="deep-pedagogy-subhead">🌍 ỨNG DỤNG THỰC TIỄN &amp; LIÊN MÔN</div><div class="deep-pedagogy-subbody">${fullAppsHtml}</div></div>` : ''}
        <div class="deep-pedagogy-subcard deep-ext-card"><div class="deep-pedagogy-subhead">🚀 TỔNG QUÁT HÓA &amp; BÀI TOÁN MỞ RỘNG TỪ BÀI NÀY</div><div class="deep-pedagogy-subbody">${fullExtHtml}</div></div>
      `;
    }

    const activeTrapHtml = subObj ? (subObj.altMethodAndTrapHtml || prob.trapHtml) : prob.trapHtml;
    if (trapBridgeEl) {
      trapBridgeEl.innerHTML = `
        <div class="proof-extra-head">
          <span class="major-sec-badge badge-sec-5">MỤC 5</span>
          <span class="major-sec-heading-text">Sai Lầm Thường Gặp &amp; Bẫy Cần Tránh — Bài ${subExam}/4</span>
        </div>
        <div class="trap-box" style="margin:0;">${activeTrapHtml}</div>
      `;
    }
    if (extBridgeEl) {
      extBridgeEl.innerHTML = `
        <div class="proof-extra-head">
          <span class="major-sec-badge badge-sec-6">MỤC 6</span>
          <span class="major-sec-heading-text">Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa Bài Toán</span>
        </div>
        <div class="proof-ext-grid">
          ${fullAppsHtml ? `
            <div class="deep-pedagogy-subcard deep-app-card">
              <div class="deep-pedagogy-subhead">🌍 ỨNG DỤNG THỰC TIỄN (TOÁN – TIN • KHOA HỌC • ĐỜI SỐNG)</div>
              <div class="deep-pedagogy-subbody">${fullAppsHtml}</div>
            </div>
          ` : ''}
          <div class="deep-pedagogy-subcard deep-ext-card">
            <div class="deep-pedagogy-subhead">🚀 MỞ RỘNG, TỔNG QUÁT HÓA &amp; BÀI TOÁN TỰ LUYỆN NÂNG CAO (BÀI ${subExam}/4)</div>
            <div class="deep-pedagogy-subbody">${fullExtHtml}</div>
          </div>
        </div>
      `;
    }

    renderVariantLadder(prob);
    renderNextTierStrip(prob);
    updateStageVisibility(prob);

    const idx = problems.findIndex(p => p.id === prob.id);
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    prevBtn.disabled = (idx <= 0);
    prevBtn.style.opacity = idx <= 0 ? '0.4' : '1';
    nextBtn.disabled = (idx >= problems.length - 1);
    nextBtn.style.opacity = idx >= problems.length - 1 ? '0.4' : '1';
    if (idx < problems.length - 1) {
      const nxt = problems[idx + 1];
      nextBtn.textContent = (nxt.grade !== prob.grade) ? `Sang Lớp ${nxt.grade} →` : 'CĐ tiếp →';
    } else {
      nextBtn.textContent = 'CĐ cuối';
    }
    if (typeof window.syncParametricDrillForProblem === 'function') {
      window.syncParametricDrillForProblem(prob.id);
    }
  }

  function sanitizeStatementMarkup(rawHtml) {
    if (!rawHtml) return '';
    let s = String(rawHtml);
    // 1. Strip redundant standalone meta-bracket headers <p><b>[Đề chính thức...]:</b></p>
    s = s.replace(/<p>\s*<(?:b|strong)>\s*\[[^\]]+\]\s*:?\s*<\/(?:b|strong)>\s*:?\s*<\/p>/gi, '');
    // 2. Strip inline leading meta-bracket tags [Đề ...]: / [Thử thách ...]: / [Chuyên đề ...]:
    s = s.replace(/<(?:b|strong)>\s*\[(?:Đề|Thử thách|Biến đổi|Bài toán|Chuyên đề)[^\]]*\]\s*:?\s*<\/(?:b|strong)>\s*:?\s*(?:<br\s*\/?>\s*)?/gi, '');
    s = s.replace(/\[(?:Đề|Thử thách|Biến đổi|Bài toán|Chuyên đề)[^\]]*\]\s*:?\s*(?:<br\s*\/?>\s*)?/gi, '');
    // 3. Upgrade inline raw slash fractions inside <code>...</code> to vertical textbook .m-frac
    s = s.replace(/<code>\s*\{(\d+)\s*\/\s*(\d+)\}\s*<\/code>/g,
      '{<span class="m-frac"><span class="num">$1</span><span class="den">$2</span></span>}');
    s = s.replace(/<code>\s*(-?\d+)\s*\/\s*(\d+)\s*<\/code>/g,
      '<span class="m-frac"><span class="num">$1</span><span class="den">$2</span></span>');
    s = s.replace(/<code>\s*([A-Z]{1,3})\s*\/\s*([A-Z]{1,3})\s*=\s*(-?\d+)\s*\/\s*(\d+)\s*<\/code>/g,
      '<span class="m-frac"><span class="num"><code>$1</code></span><span class="den"><code>$2</code></span></span> = <span class="m-frac"><span class="num">$3</span><span class="den">$4</span></span>');
    return s.trim();
  }

  function cleanVizHeadingSpoiler(rawTitle, acceptedAnswers) {
    let t = String(rawTitle || '').trim();
    if (!t) return 'Mô Hình Trực Quan Tương Tác';
    const ans0 = String((acceptedAnswers || [])[0] || '').trim();
    const escAns = ans0 ? ans0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';

    // 1. Strip trailing parenthetical spoiler "(... = ans ...)" before arrow/colon splits so clock times like "4:00" remain intact
    if (escAns) {
      const parenAnsRe = new RegExp(`\\s*\\([^()]*\\b${escAns}(?:\\b|°|!|cm|m|dm|km|giờ|phút|\\))[^()]*\\)\\s*$`, 'i');
      const candP = t.replace(parenAnsRe, '').trim();
      if (candP.length >= 12) t = candP;
    }

    // 2. Strip trailing arrow consequence "⇒ ..." or "→ ..."
    if (/[⇒→]/.test(t)) {
      const idx = t.search(/\s*[⇒→]/);
      if (idx >= 12) {
        t = t.slice(0, idx).trim();
      } else {
        t = t.replace(/[⇒→]/g, '—').trim();
      }
    }

    // 3. Strip trailing ": <conclusion containing answer>" or "— <conclusion containing answer>" (requiring whitespace after colon so "4:00" is untouched)
    if (escAns) {
      const ansTailColonRe = new RegExp(`\\s*(?::\\s+|[—–-]\\s*)[^:—–-]*\\b${escAns}(\\b|°|!|cm|m|dm|km|giờ|phút|$).*$`, 'i');
      const candidate = t.replace(ansTailColonRe, '').trim();
      if (candidate.length >= 14) t = candidate;
    }

    // 4. Strip trailing "= <ans> [unit]!"
    if (escAns) {
      const eqAnsRe = new RegExp(`\\s*(=|là|được)\\s*${escAns}(?:\\s*(?:cm²|cm|m²|m|dm|km|ft²|ft|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°|que|ô|số|viên|cặp|bộ|hình|nghiệm))?\\s*[!)]*\\s*$`, 'i');
      const cand2 = t.replace(eqAnsRe, '').trim();
      if (cand2.length >= 12) t = cand2;
    }

    const genericTailEq = /\s*=\s*\d+\s*(?:cm²|cm|m|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°)\s*!?\s*$/i;
    if (genericTailEq.test(t)) {
      const cand3 = t.replace(genericTailEq, '').trim();
      if (cand3.length >= 12) t = cand3;
    }
    t = t.replace(/\s*=\s*-?\d+(?:\/\d+)?\s*!\s*$/, '').trim();
    if ((t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length) {
      t = t.replace(/\s*\([^()]*$/, '').trim();
    }
    t = t.replace(/[\s:—–\-,;]+$/, '').replace(/!+$/, '').trim();

    if (escAns && ans0.length >= 2) {
      const checkRe = new RegExp('(=|→|⇒|là|được)\\s*' + escAns + '(\\b|°|!|$)', 'i');
      if (checkRe.test(t)) {
        t = t.replace(new RegExp('\\s*(=|là|được)\\s*' + escAns + '[^,;:)]*', 'gi'), '').replace(/[\s:—–\-,;]+$/, '').trim();
      }
    }
    if (/(⇒|→|=\s*\d+\s*(cm|m|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°)?\s*(!|\))?$)/i.test(t)) {
      t = t.replace(/\s*=\s*\d+\s*(cm|m|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°)?\s*(!|\))?$/i, '').replace(/[⇒→]/g, '·').trim();
    }
    return t;
  }

  function sanitizeAllStatementsAndVizTitlesAtBoot() {
    const vCap = window.VARIANT_STAGE_CAPTIONS || {};
    const eCap = window.VIZ_STAGE_CAPTIONS_EXT || {};
    const normCapArr = (arr) => Array.isArray(arr)
      ? arr.map(c => String(c || '').replace(/(^|[^\p{L}])Đề\s*([1-4])\b/gu, '$1Bài $2'))
      : arr;

    Object.keys(VIZ_STAGE_CAPTIONS).forEach(k => {
      VIZ_STAGE_CAPTIONS[k] = normCapArr(VIZ_STAGE_CAPTIONS[k]);
    });
    Object.keys(eCap).forEach(k => {
      eCap[k] = normCapArr(eCap[k]);
    });

    problems.forEach(p => {
      p.statementHtml = sanitizeStatementMarkup(p.statementHtml);
      p.vizTitle = cleanVizHeadingSpoiler(p.vizTitle, p.acceptedAnswers);
      [2, 3, 4].forEach(ex => {
        const sub = p['exam' + ex];
        if (!sub) return;
        sub.statementHtml = sanitizeStatementMarkup(sub.statementHtml);
        const vk = p.id + '-' + ex;
        if (vCap[vk]) {
          if (vCap[vk].title) {
            vCap[vk].title = cleanVizHeadingSpoiler(vCap[vk].title, sub.acceptedAnswers);
          }
          if (vCap[vk].caps) {
            vCap[vk].caps = normCapArr(vCap[vk].caps);
          }
        }
      });
    });
  }

  function formatEditorialProblemStatement(rawHtml) {
    const cleaned = sanitizeStatementMarkup(rawHtml);
    if (!cleaned) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = cleaned;
    const children = Array.from(tmp.children);
    if (!children.length) {
      return `
        <div class="stmt-editorial-wrap">
          <div class="stmt-question-callout">
            <span class="stmt-q-badge">🎯 YÊU CẦU</span>
            <div class="stmt-q-text">${cleaned}</div>
          </div>
        </div>
      `;
    }

    const stripCauHoiPrefix = (h) => String(h || '')
      .replace(/^\s*<(?:b|strong)>\s*(?:Câu\s*hỏi|Yêu\s*cầu)\s*:?\s*<\/(?:b|strong)>\s*:?\s*/i, '')
      .trim();

    const qStartRe = /^\s*(?:<(?:b|strong)>\s*(?:Câu\s*hỏi|Yêu\s*cầu)[^<]*<\/(?:b|strong)>\s*:?\s*|(?:Hỏi|Tìm|Tính|Hãy\s+(?:tính|tìm|xác định|cho biết|đếm|chứng minh|chọn|viết)|Xác\s+định|Đếm\s+xem|Chứng\s+minh|Có\s+(?:tất\s+cả\s+)?bao\s+nhiêu|Cần\s+(?:ít\s+nhất|tối\s+thiểu|lấy|thực\s+hiện|bao\s+nhiêu)|Để\s+chắc\s+chắn)\b)/i;
    const qTailSentenceRe = /^([\s\S]{16,}[.!?])\s*(?:<br\s*\/?>\s*)?((?:<(?:b|strong)>\s*(?:Câu\s*hỏi|Yêu\s*cầu)[^<]*<\/(?:b|strong)>\s*:?\s*|(?:Hỏi|Tìm|Tính|Hãy\s+(?:tính|tìm|xác định|cho biết|đếm|chứng minh)|Xác\s+định|Chứng\s+minh|Có\s+(?:tất\s+cả\s+)?bao\s+nhiêu|Để\s+chắc\s+chắn|Cần\s+(?:lấy|thực\s+hiện|ít\s+nhất))[\s\S]+))$/i;
    const qContainsCueRe = /(?:\?\s*$|bao\s+nhiêu|hãy\s+(?:tính|tìm|xác\s+định|cho\s+biết)|tìm\s+giá\s+trị|tính\s+(?:giá\s+trị|diện\s+tích|tổng|hiệu|tích|thể\s+tích|độ\s+dài|chu\s+vi|xác\s+suất|số\s+dư))/i;

    const outBlocks = [];
    let questionHtml = '';

    const lastEl = children[children.length - 1];
    // Case 1: Statement ends with a display .math-block preceded by a question <p> (e.g., "Cho x + y = 5. Tìm GTNN của:" + .math-block)
    if (children.length >= 2 && lastEl.classList && lastEl.classList.contains('math-block')) {
      const prevEl = children[children.length - 2];
      if (prevEl && prevEl.tagName === 'P') {
        const prevH = (prevEl.innerHTML || '').trim();
        const splitM = prevH.match(qTailSentenceRe);
        if (splitM) {
          prevEl.innerHTML = splitM[1].trim();
          const mathBlockEl = children.pop();
          questionHtml = stripCauHoiPrefix(splitM[2]) + mathBlockEl.outerHTML;
        } else if (qStartRe.test(prevH) || qContainsCueRe.test(prevEl.textContent || '') || /:\s*$/.test((prevEl.textContent || '').trim())) {
          const mathBlockEl = children.pop();
          const qP = children.pop();
          questionHtml = stripCauHoiPrefix(qP.innerHTML) + mathBlockEl.outerHTML;
        }
      }
    }
    // Case 2: Multiple blocks ending with a <p>
    else if (children.length >= 2 && lastEl.tagName === 'P') {
      const lastH = (lastEl.innerHTML || '').trim();
      const lastTxt = (lastEl.textContent || '').trim();
      const splitM = lastH.match(qTailSentenceRe);
      if (qStartRe.test(lastH)) {
        questionHtml = stripCauHoiPrefix(lastH);
        children.pop();
      } else if (splitM) {
        lastEl.innerHTML = splitM[1].trim();
        questionHtml = stripCauHoiPrefix(splitM[2]);
      } else if (!/^\s*\([IVX1-9a-d]+\)/i.test(lastTxt) && qContainsCueRe.test(lastTxt)) {
        questionHtml = stripCauHoiPrefix(lastH);
        children.pop();
      }
    }
    // Case 3: Single <p> statement (either multi-sentence setup + question, or concise single-sentence question)
    else if (children.length === 1 && lastEl.tagName === 'P') {
      const fullH = (lastEl.innerHTML || '').trim();
      const splitM = fullH.match(qTailSentenceRe);
      if (splitM) {
        lastEl.innerHTML = splitM[1].trim();
        questionHtml = stripCauHoiPrefix(splitM[2]);
      } else {
        questionHtml = stripCauHoiPrefix(fullH);
        children.pop();
      }
    }

    children.forEach(el => {
      if (el.tagName === 'UL' || el.tagName === 'OL') {
        const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
        if (lis.length) {
          outBlocks.push(`<div class="stmt-cond-list">${lis.map(li => `<div class="stmt-cond-item">${li.innerHTML}</div>`).join('')}</div>`);
          return;
        }
      }
      if (el.tagName === 'P') {
        const pHtml = (el.innerHTML || '').trim();
        const bulletParts = pHtml.split(/<br\s*\/?>\s*(?=(?:<b>\s*)?(?:[•–—\-]|\([IVX1-9a-d]+\))\s+)/i);
        if (bulletParts.length >= 2) {
          if (/^\s*(?:<b>\s*)?\([IVX1-9a-d]+\)\s+/i.test(bulletParts[0])) {
            const items = bulletParts.map(seg => `<div class="stmt-cond-item">${seg.trim()}</div>`).join('');
            outBlocks.push(`<div class="stmt-cond-list">${items}</div>`);
            return;
          }
          if (bulletParts[0].trim()) outBlocks.push(`<p>${bulletParts[0].trim()}</p>`);
          const items = bulletParts.slice(1).map(seg => `<div class="stmt-cond-item">${seg.replace(/^(<b>\s*)?[•–—\-]\s*/i, '$1').trim()}</div>`).join('');
          outBlocks.push(`<div class="stmt-cond-list">${items}</div>`);
          return;
        }
      }
      outBlocks.push(el.outerHTML);
    });

    // Fallback when question precedes trailing numbered conditions (e.g. 307-2: "Có bao nhiêu..." followed by (I), (II), (III))
    if (!questionHtml) {
      questionHtml = 'Xác định đáp số chính xác thỏa mãn đồng thời toàn bộ các điều kiện của bài toán trên.';
    }

    outBlocks.push(`
      <div class="stmt-question-callout">
        <span class="stmt-q-badge">🎯 YÊU CẦU</span>
        <div class="stmt-q-text">${questionHtml}</div>
      </div>
    `);
    return `<div class="stmt-editorial-wrap">${outBlocks.join('')}</div>`;
  }

  function buildAnswerFormatHintHtml(activeObj) {
    if (!activeObj) return '';
    const acc = Array.isArray(activeObj.acceptedAnswers) ? activeObj.acceptedAnswers : [];
    const primary = String(acc[0] || '').trim();
    const lowerAll = acc.map(a => String(a || '').toLowerCase().trim());
    let fmtLabel = 'Số nguyên chính xác (không ghi kèm đơn vị)';
    if (lowerAll.some(a => a === 'khong' || a === 'khong the' || a === 'co' || a === 'an' || a === 'binh')) {
      if (lowerAll.some(a => a === 'an' || a === 'binh')) {
        fmtLabel = 'Tên người thắng hoặc nước đi đầu theo đề';
      } else {
        fmtLabel = 'Kết luận Có / Không (hoặc mã số theo quy ước đề)';
      }
    } else if (/^-?\d+\s*\/\s*\d+$/.test(primary)) {
      fmtLabel = 'Phân số tối giản a/b (không để khoảng trắng thừa)';
    } else if (/^-?\d+\.\d+$/.test(primary)) {
      fmtLabel = 'Số thập phân hoặc phân số tối giản';
    } else if (/[,;()]/.test(primary)) {
      fmtLabel = 'Cặp / bộ số đúng thứ tự đề yêu cầu';
    }
    return `
      <span class="ans-fmt-pill">⌨️ Định dạng đáp số: <b>${fmtLabel}</b></span>
      <span class="ans-fmt-couple-tip">💡 Rê chuột vào ký hiệu gạch chân để soi trực tiếp trên mô hình</span>
    `;
  }

  // Format Concept & Symbol Primer inside #thinking-box into a dedicated visual card + numbered roadmap across all 4 grades
  function formatThinkingBoxHtml(rawHtml) {
    if (!rawHtml) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = rawHtml;
    const primerRe = /^\s*<(?:b|strong)>\s*(?:(?:Mục\s*)?0\s*[.—–\-:]\s*)?((?:Giải nghĩa|Khái niệm)[\s\S]*?)\s*:?\s*<\/(?:b|strong)>\s*:?\s*([\s\S]*)$/i;
    const makePrimerCard = (titleRaw, bodyHtml) => {
      const card = document.createElement('div');
      card.className = 'concept-primer-card';
      const titleClean = titleRaw.replace(/:\s*$/, '').trim();
      card.innerHTML = `
        <div class="concept-primer-head">
          <span class="concept-primer-badge">📖 TỪ GỐC</span>
          <span class="concept-primer-title">${titleClean}</span>
        </div>
        <div class="concept-primer-body">${bodyHtml.trim()}</div>
      `;
      return card;
    };

    const strategyPs = [];
    Array.from(tmp.children).forEach(el => {
      if (el.tagName === 'P') {
        const html = el.innerHTML || '';
        const m = html.match(primerRe);
        if (m) {
          el.replaceWith(makePrimerCard(m[1], m[2]));
        } else if (/^\s*<b>\s*(Câu hỏi mở đường|Chìa khóa mở bài toán|Định hướng|Mở khóa)/i.test(html)) {
          strategyPs.push(el);
        }
      } else if (el.tagName === 'UL') {
        const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
        if (lis.length && primerRe.test(lis[0].innerHTML || '')) {
          const m = (lis[0].innerHTML || '').match(primerRe);
          const card = makePrimerCard(m[1], m[2]);
          el.parentNode.insertBefore(card, el);
          lis[0].remove();
          if (el.children.length) {
            const ol = document.createElement('ol');
            ol.className = 'thinking-roadmap';
            ol.innerHTML = el.innerHTML;
            el.replaceWith(ol);
          } else {
            el.remove();
          }
        }
      } else if (el.tagName === 'OL') {
        el.classList.add('thinking-roadmap');
      }
    });

    // Convert Grade 7/8 consecutive strategy <p> ("Câu hỏi mở đường" + "Chìa khóa mở bài toán") into matching numbered roadmap!
    if (strategyPs.length >= 2) {
      const ol = document.createElement('ol');
      ol.className = 'thinking-roadmap';
      strategyPs[0].parentNode.insertBefore(ol, strategyPs[0]);
      strategyPs.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = p.innerHTML;
        ol.appendChild(li);
        p.remove();
      });
    }
    return tmp.innerHTML;
  }

  window.jumpToProofAnchor = function (anchorId) {
    const el = document.getElementById(anchorId);
    if (!el) return;
    if (anchorId === 'proof-primer-bridge') {
      el.classList.remove('hidden');
      const det = el.querySelector('details');
      if (det) det.open = true;
    }
    if (anchorId === 'final-ans' && el.classList.contains('hidden')) {
      setWalkthroughStage(4);
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function buildProofPrimerBridgeHtml(formattedStrategyHtml, twistNoteHtml) {
    if (!formattedStrategyHtml) return '';
    return `
      <details class="proof-primer-details" open>
        <summary class="proof-primer-summary">
          <span class="sol-major-title-wrap">
            <span class="major-sec-badge badge-sec-1">MỤC 1</span>
            <span class="major-sec-heading-text">Cách Tư Duy, Giải Nghĩa Từ Gốc &amp; Phân Tích Hướng Giải</span>
          </span>
          <span class="proof-primer-toggle-hint">▾ Thu gọn / Mở rộng</span>
        </summary>
        <div class="proof-primer-inner">
          ${twistNoteHtml || ''}
          ${formattedStrategyHtml}
        </div>
      </details>
    `;
  }

  function formatDistinctAcceptedAnswers(acceptedList) {
    if (!Array.isArray(acceptedList) || !acceptedList.length) return [];
    const seen = new Set();
    const out = [];
    acceptedList.forEach(raw => {
      const s = String(raw || '').trim();
      if (!s) return;
      const key = s.toLowerCase().replace(/\s+/g, '');
      if (seen.has(key)) return;
      seen.add(key);
      if (out.length < 3) out.push(s);
    });
    return out;
  }

  function buildDetailedFinalAnswerHtml(prob, subObj, tierNum) {
    const activeObj = subObj || prob;
    if (!activeObj) return '';
    const distinctAccepted = formatDistinctAcceptedAnswers(activeObj.acceptedAnswers);
    const primaryVal = distinctAccepted[0] || '';
    const acceptedHtml = distinctAccepted.length
      ? distinctAccepted.map(a => `<code>${a}</code>`).join(' &nbsp;·&nbsp; ')
      : '';
    const calcHtml = activeObj.answerCalcHtml || '';
    const verifyHtml = activeObj.answerVerifyHtml || '';
    const hasGrid = Boolean(calcHtml || verifyHtml);

    return `
      <div class="final-ans-detailed">
        <div class="final-ans-top">
          <div class="final-ans-headline">
            <span class="major-sec-badge badge-sec-4">MỤC 4</span>
            <span class="final-ans-section-title">Đáp Án Chính Thức &amp; Kiểm Chứng — Bài ${tierNum}/4</span>
            ${primaryVal ? `<span class="final-ans-primary-val">${primaryVal}</span>` : ''}
          </div>
          ${acceptedHtml ? `<span class="final-ans-accepted-note">Cách nhập đúng: ${acceptedHtml}</span>` : ''}
        </div>
        <div class="final-ans-summary-line">${activeObj.finalAnswerHtml || ''}</div>
        ${hasGrid ? `
          <div class="final-ans-grid">
            ${calcHtml ? `
              <div class="final-ans-detail-item final-ans-calc">
                <div class="final-ans-detail-label">🧮 Chuỗi phép tính cốt lõi ra đáp số</div>
                <div class="final-ans-detail-body">${calcHtml}</div>
              </div>
            ` : ''}
            ${verifyHtml ? `
              <div class="final-ans-detail-item final-ans-verify">
                <div class="final-ans-detail-label">✅ Thử lại &amp; Đối chiếu trực tiếp đề gốc</div>
                <div class="final-ans-detail-body">${verifyHtml}</div>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Split dense inline <br>• / <br>– bullet clusters inside a <p> into airy spaced sub-items
  function expandInlineBulletParagraph(pEl) {
    const html = (pEl.innerHTML || '').trim();
    if (/^(?:<(?:b|strong)>\s*)?(?:✅\s*|Chốt\s+Bước|Kết\s+quả\s+Bước)/i.test(html)) {
      return [`<div class="sol-step-takeaway">${html}</div>`];
    }
    const parts = html.split(/<br\s*\/?>\s*(?=(?:<b>\s*)?[•–—\-✓✗★]\s+)/i);
    if (parts.length < 2 || (!parts[0].trim() && parts.length < 3)) return [pEl.outerHTML];
    const lead = parts[0].trim();
    const items = parts.slice(1).map(seg => {
      const clean = seg.replace(/^(<b>\s*)?[•–—\-]\s*/i, '$1').trim();
      return `<div class="sol-subitem">${clean}</div>`;
    }).join('');
    const out = [];
    if (lead) out.push(`<p class="sol-sublead">${lead}</p>`);
    out.push(`<div class="sol-sublist">${items}</div>`);
    return out;
  }

  // Format editorial proof HTML into crisp Step-Card Timeline (.sol-step-card) OR Alternative Method Card (.sol-alt-card)
  function formatEditorialSolutionHtml(rawHtml, wayTag, hideSyncBtn) {
    if (!rawHtml) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = rawHtml;
    const nodes = Array.from(tmp.children);
    if (!nodes.length) return rawHtml;

    const stepHeaderRe = /^\s*<(?:b|strong)>\s*Bước\s*(\d+)(?!\d)\s*([\s\S]*?)\s*:?\s*<\/(?:b|strong)>\s*:?\s*([\s\S]*)$/i;
    const hasSteps = nodes.some(el => el.tagName === 'P' && stepHeaderRe.test(el.innerHTML || ''));

    if (!hasSteps) {
      // Secondary / alternative methods without explicit Bước N headers: wrap in structured .sol-alt-card with method header & conclusion highlight!
      let altTitle = '';
      const altHeaderRe = /^\s*<(?:b|strong)>\s*((?:Cách\s*[23]|Phương pháp|Góc nhìn)[\s\S]*?)\s*:?\s*<\/(?:b|strong)>\s*:?\s*([\s\S]*)$/i;
      const bodyParts = [];
      const hasMathBlock = nodes.some(el => el.classList && el.classList.contains('math-block'));

      nodes.forEach((el, idx) => {
        if (idx === 0 && el.tagName === 'P' && altHeaderRe.test(el.innerHTML || '')) {
          const m = (el.innerHTML || '').match(altHeaderRe);
          altTitle = (m[1] || '').trim().replace(/:\s*$/, '');
          const rest = (m[2] || '').replace(/^(?:<br\s*\/?>|\s)+/i, '').trim();
          if (rest) {
            const pRest = document.createElement('p');
            pRest.innerHTML = rest;
            bodyParts.push(...expandInlineBulletParagraph(pRest));
          }
          return;
        }
        if (el.tagName === 'P') {
          bodyParts.push(...expandInlineBulletParagraph(el));
        } else if (el.tagName === 'UL' || el.tagName === 'OL') {
          const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
          if (lis.length) {
            bodyParts.push(`<div class="sol-sublist">${lis.map(li => `<div class="sol-subitem">${li.innerHTML}</div>`).join('')}</div>`);
          } else {
            bodyParts.push(el.outerHTML);
          }
        } else {
          bodyParts.push(el.outerHTML);
        }
      });

      // Highlight final conclusive derivation paragraph when no standalone .math-block exists
      if (!hasMathBlock && bodyParts.length >= 1) {
        const lastIdx = bodyParts.length - 1;
        if (/^<p\b/i.test(bodyParts[lastIdx]) && /(?:⇒|⟹|⇔|=|<b>)/.test(bodyParts[lastIdx])) {
          bodyParts[lastIdx] = bodyParts[lastIdx].replace(/^<p(\s|>)/i, '<p class="sol-alt-conclude"$1');
        }
      }

      return `
        <div class="sol-step-card sol-alt-card">
          <div class="sol-step-head">
            <span class="sol-step-badge sol-alt-badge">✦ ĐỐI CHIẾU</span>
            <span class="sol-step-heading">${altTitle || 'Phương pháp giải độc lập & kiểm chứng chéo'}</span>
          </div>
          <div class="sol-step-body">${bodyParts.join('')}</div>
        </div>
      `;
    }

    const groups = [];
    let current = null;
    nodes.forEach(el => {
      if (el.tagName === 'P' && stepHeaderRe.test(el.innerHTML || '')) {
        const m = (el.innerHTML || '').match(stepHeaderRe);
        const num = m[1];
        let subTitle = (m[2] || '').trim().replace(/^[:–—\-]\s*/, '').replace(/:\s*$/, '').trim();
        if (subTitle.startsWith('(') && subTitle.endsWith(')')) {
          subTitle = subTitle.slice(1, -1).trim();
        }
        const restHtml = (m[3] || '').trim();
        current = { type: 'step', num, subTitle, bodyNodes: [] };
        if (restHtml) {
          const pRest = document.createElement('p');
          pRest.innerHTML = restHtml;
          current.bodyNodes.push(pRest);
        }
        groups.push(current);
      } else if (current) {
        current.bodyNodes.push(el);
      } else {
        groups.push({ type: 'intro', el });
      }
    });

    const lastStepIdx = groups.map(g => g.type).lastIndexOf('step');
    const altCls = wayTag ? ' sol-step-altway' : '';
    const badgePrefix = wayTag ? `${wayTag} · ` : '';
    return groups.map((g, idx) => {
      if (g.type === 'intro') {
        return `<div class="sol-intro-lead">${g.el.outerHTML}</div>`;
      }
      const isVerify = idx === lastStepIdx && /thử lại|kiểm chứng|kiểm tra|kết luận|đối chiếu/i.test(g.subTitle + ' ' + (g.bodyNodes[0] ? g.bodyNodes[0].textContent : ''));
      const bodyHtml = g.bodyNodes.map(el => {
        if (el.tagName === 'P') return expandInlineBulletParagraph(el).join('');
        if (el.tagName === 'UL' || el.tagName === 'OL') {
          const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
          if (lis.length) {
            const isOl = el.tagName === 'OL';
            return `<div class="sol-sublist">${lis.map((li, liIdx) => `<div class="sol-subitem">${isOl ? `<span class="sol-subitem-idx">${liIdx + 1}.</span>` : ''}${li.innerHTML}</div>`).join('')}</div>`;
          }
        }
        return el.outerHTML;
      }).join('');
      const sNum = parseInt(g.num, 10);
      const syncBtnHtml = (!wayTag && !hideSyncBtn && sNum >= 1 && sNum <= 4)
        ? `<button type="button" class="sol-step-viz-sync-btn" data-sync-st="${sNum}" onclick="previewVizStageFromProofStep(${sNum}, this)" title="Minh họa Bước ${sNum}/4 ngay trên mô hình bên phải (vẫn giữ mở trọn lời giải)">👁 Hình B${sNum}</button>`
        : '';
      return `
        <div class="sol-step-card${altCls}${isVerify ? ' sol-step-verify' : ''}">
          <div class="sol-step-head">
            <span class="sol-step-badge">${isVerify ? '✓ ' : ''}${badgePrefix}BƯỚC ${g.num}</span>
            ${g.subTitle ? `<span class="sol-step-heading">${g.subTitle}</span>` : ''}
            ${syncBtnHtml}
          </div>
          <div class="sol-step-body">${bodyHtml}</div>
        </div>
      `;
    }).join('');
  }

  // Format proof HTML into progressive chunks when at Stage 2 so long 200-470 word proofs reveal rhythmically
  function buildProgressiveProofHtml(rawHtml, allowChunking) {
    const formatted = formatEditorialSolutionHtml(rawHtml);
    if (!allowChunking || currentStage >= 3 || proofChunksShown >= 50) {
      return formatted;
    }
    const tmp = document.createElement('div');
    tmp.innerHTML = formatted || '';
    const children = Array.from(tmp.children);
    if (children.length <= 2) return formatted;

    const visCount = Math.min(children.length, Math.max(1, proofChunksShown));
    if (visCount >= children.length) return formatted;

    const out = children.map((el, idx) => {
      const clone = el.outerHTML;
      return idx < visCount
        ? `<div class="proof-step-chunk">${clone}</div>`
        : `<div class="proof-step-chunk chunk-locked">${clone}</div>`;
    }).join('');

    const rem = children.length - visCount;
    return out + `
      <div class="proof-reveal-bar">
        <span>Đang mở nhịp chứng minh ${visCount}/${children.length} để bạn đối chiếu từng bước với hình bên phải.</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-primary stepper-btn" onclick="revealNextProofChunk()">▾ Hiện bước kế tiếp (+${rem})</button>
          <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(3)">Mở trọn bài</button>
        </div>
      </div>
    `;
  }

  window.revealNextProofChunk = function () {
    proofChunksShown += 2;
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    if (!subObj) renderE1Solutions(prob, currentStage === 2);
    else renderVariantSolutions(prob, subObj, currentStage === 2);
    enhanceMathAndSvgLinks();
  };

  function updateStageVisibility(prob) {
    const subObj = getSubExamObj(prob);
    const togBtn = document.getElementById('btn-toggle-sol');
    if (togBtn) {
      togBtn.textContent = currentStage < 4 ? 'Lời giải' : 'Ẩn lời giải';
    }

    const stageLabels = [
      '· Đang ẩn',
      '· Bước 1/4: Ý tưởng',
      '· Bước 2/4: Lời giải từng nhịp',
      '· Bước 3/4: Đa cách & Bẫy',
      '· Bước 4/4: Hoàn chỉnh'
    ];
    const indEl = document.getElementById('sol-stage-indicator');
    if (indEl) indEl.textContent = stageLabels[currentStage] || '';

    const solPanelCard = document.getElementById('solution-panel-card');
    const fullWrap = document.getElementById('full-solution-wrap');
    const botAns = document.getElementById('final-ans');
    const primerBridgeEl = document.getElementById('proof-primer-bridge');
    const calloutDetails = document.querySelector('#exam-formula-callout details');

    // SUBTRACTIVE CLEANLINESS: Completely hide Solution Panel Card at Stage 0!
    if (currentStage === 0) {
      if (solPanelCard) solPanelCard.classList.add('hidden');
      fullWrap.classList.add('hidden');
      botAns.classList.add('hidden');
      if (primerBridgeEl) primerBridgeEl.classList.add('hidden');
    } else {
      if (solPanelCard) solPanelCard.classList.remove('hidden');
      fullWrap.classList.remove('hidden');
      botAns.classList.toggle('hidden', currentStage < 4);
      if (primerBridgeEl) {
        primerBridgeEl.classList.toggle('hidden', currentStage < 2);
      }
      if (calloutDetails) {
        calloutDetails.open = (currentStage >= 3);
      }

      if (currentStage >= 2) {
        if (!subObj) {
          renderE1Solutions(prob, currentStage === 2);
        } else {
          renderVariantSolutions(prob, subObj, currentStage === 2);
        }
      }
      syncSolutionSubPanes();
    }

    const footerEl = document.getElementById('sol-step-footer');
    if (footerEl) {
      footerEl.innerHTML = `
        <span>Nhịp dẫn dắt đồng bộ Chữ ↔ Hình: <b>Bước ${currentStage}/4</b></span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn stepper-btn" onclick="printCurrentExamSheet(true)" title="In hoặc Lưu PDF phiếu đề kèm hình minh họa, công thức & lời giải chi tiết">🖨️ Phiếu PDF</button>
          ${currentStage > 0 ? `<button type="button" class="btn stepper-btn" onclick="stepWalkthrough(-1)">◀ Lùi</button>` : ''}
          ${currentStage < 4
            ? `<button type="button" class="btn btn-primary stepper-btn" onclick="stepWalkthrough(1)">▶ Bước tiếp (${currentStage + 1}/4)</button>
               <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(4)">Mở đủ</button>`
            : `<button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(0)">↺ Thu gọn về tự giải</button>`}
        </div>
      `;
    }
  }

  window.printCurrentExamSheet = function (includeSolutions) {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    const activeExamLabel = subObj ? subObj.exam : prob.exam;
    const cleanTitle = !subObj
      ? (prob.shortTitle || prob.title)
      : String(subObj.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    const stmtHtml = subObj ? subObj.statementHtml : prob.statementHtml;
    const fEnc = (window.FORMULA_ENCYCLOPEDIA_V22 || {})[prob.id];
    const svgEl = document.querySelector('#viz-mount svg');
    let svgMarkup = '';
    if (svgEl) {
      svgMarkup = svgEl.outerHTML
        .replace(/var\(--fg\)/g, '#0f172a')
        .replace(/var\(--muted\)/g, '#475569')
        .replace(/var\(--card\)/g, '#f8fafc')
        .replace(/var\(--card-alt\)/g, '#f1f5f9')
        .replace(/var\(--border-bright\)/g, '#cbd5e1')
        .replace(/var\(--border\)/g, '#e2e8f0')
        .replace(/var\(--primary\)/g, '#059669')
        .replace(/var\(--amber\)/g, '#b45309')
        .replace(/#fde047|#fef08a|#fbbf24/gi, '#b45309');
    }

    let solSection = '';
    if (includeSolutions) {
      const deepTopicP = (window.DEEP_PEDAGOGY_V32 || {})[prob.id] || {};
      const deepProbP = (deepTopicP.problems && deepTopicP.problems[subExam]) || {};
      const thinkHtml = formatThinkingBoxHtml(subObj ? subObj.thinkingHtml : prob.thinkingHtml) +
        (deepProbP.howToThinkHtml ? `<div style="margin-top:8px;">${deepProbP.howToThinkHtml}</div>` : '');
      const ways = !subObj
        ? (prob.solutions || []).map((s, idx) => `<div class="p-way"><h4>${s.tab} — ${s.title}</h4>${formatEditorialSolutionHtml(s.bodyHtml, idx >= 1 ? 'CÁCH ' + (idx + 1) : '', true)}</div>`).join('')
        : `<div class="p-way"><h4>Cách 1: Lời giải chuẩn từng bước</h4>${formatEditorialSolutionHtml(subObj.solutionHtml, '', true)}</div>` +
          (subObj.secondWayHtml ? `<div class="p-way"><h4>Cách 2: Góc nhìn độc lập &amp; kiểm chứng chéo</h4>${formatEditorialSolutionHtml(subObj.secondWayHtml, 'CÁCH 2', true)}</div>` : '');
      const trapHtml = subObj ? (subObj.altMethodAndTrapHtml || prob.trapHtml) : prob.trapHtml;
      const activeObj = subObj || prob;
      const ansHtml = activeObj.finalAnswerHtml || '';
      const calcHtml = activeObj.answerCalcHtml || '';
      const verifyHtml = activeObj.answerVerifyHtml || '';
      const extPrintHtml = (fEnc && fEnc.applicationsHtml ? `<div><b>Ứng dụng thực tiễn:</b> ${fEnc.applicationsHtml}</div>` : '') +
        (deepTopicP.applicationsBoostHtml ? `<div style="margin-top:5px;">${deepTopicP.applicationsBoostHtml}</div>` : '') +
        (deepProbP.extensionHtml ? `<div style="margin-top:7px;">${deepProbP.extensionHtml}</div>` : '') +
        (prob.mindsetHtml ? `<div style="margin-top:5px;">${prob.mindsetHtml}</div>` : '');
      solSection = `
        <div class="p-sec"><h3>1. Cách Tư Duy &amp; Phân Tích Hướng Giải Từ Gốc</h3>${thinkHtml}</div>
        ${fEnc ? `<div class="p-sec"><h3>2. Lý Thuyết Nền Tảng &amp; Quy Tắc Áp Dụng</h3><div class="math-block">${fEnc.formulaHtml}</div><div><b>Giải nghĩa ký hiệu:</b> ${fEnc.symbolsHtml}</div><div style="margin-top:4px;">${fEnc.operationHtml}</div>${deepTopicP.theoryConditionsHtml ? `<div style="margin-top:4px;"><b>Điều kiện áp dụng:</b> ${deepTopicP.theoryConditionsHtml}</div>` : ''}<div style="margin-top:5px;">${(fEnc.examFormulas && fEnc.examFormulas[subExam]) || ''} ${deepProbP.theoryApplyHtml || ''}</div></div>` : ''}
        <div class="p-sec"><h3>3. Lời Giải Chi Tiết Từng Bước &amp; Đa Góc Nhìn</h3>${ways}</div>
        <div class="p-ans">
          <div>🎯 4. ĐÁP ÁN &amp; KIỂM CHỨNG: ${ansHtml}</div>
          ${calcHtml ? `<div style="margin-top:6px;font-weight:500;font-size:13.5px;"><b>🧮 Chuỗi phép tính cốt lõi:</b> ${calcHtml}</div>` : ''}
          ${verifyHtml ? `<div style="margin-top:4px;font-weight:500;font-size:13.5px;"><b>✅ Thử lại &amp; Kiểm chứng:</b> ${verifyHtml}</div>` : ''}
        </div>
        <div class="p-trap">${trapHtml}</div>
        ${extPrintHtml ? `<div class="p-sec"><h3>6. Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa Bài Toán</h3>${extPrintHtml}</div>` : ''}
      `;
    } else {
      solSection = `
        <div class="p-work-box">
          <div style="font-weight:800;color:#334155;margin-bottom:6px;">✎ Phần trình bày lời giải &amp; nháp của học sinh:</div>
          <div style="height:320px;border-top:1px dashed #cbd5e1;"></div>
        </div>
      `;
    }

    const docHtml = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/>
      <title>Phiếu Học Tập ${prob.code} - Đề ${subExam}/4</title>
      <style>
        body{font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#0f172a;max-width:840px;margin:20px auto;padding:0 18px;line-height:1.62;font-size:14px;}
        .p-head{border-bottom:2.5px solid #059669;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;}
        .p-kicker{font-size:11.5px;font-weight:800;color:#0369a1;text-transform:uppercase;letter-spacing:0.04em;}
        h1{font-size:19px;margin:3px 0 0;line-height:1.3;}
        .p-stmt{background:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid #0284c7;border-radius:10px;padding:12px 15px;margin-bottom:14px;}
        .p-svg{text-align:center;border:1px solid #e2e8f0;border-radius:10px;padding:8px;margin-bottom:14px;background:#ffffff;}
        .p-svg svg{max-width:520px;width:100%;height:auto;}
        .p-sec{margin-top:14px;}
        h3{font-size:14.5px;color:#0369a1;border-bottom:1px solid #e2e8f0;padding-bottom:4px;margin:12px 0 8px;text-transform:uppercase;}
        h4{font-size:14px;color:#0f172a;margin:10px 0 6px;}
        .sol-step-card,.concept-primer-card{border:1px solid #cbd5e1;border-left:3.5px solid #0284c7;border-radius:9px;padding:9px 12px;margin-bottom:8px;background:#f8fafc;page-break-inside:avoid;}
        .sol-step-verify{border-left-color:#059669;background:#ecfdf5;}
        .sol-alt-card{border-left-color:#7c3aed;}
        .sol-step-head,.concept-primer-head{display:flex;gap:8px;align-items:baseline;margin-bottom:5px;font-weight:800;}
        .sol-step-badge,.concept-primer-badge{font-size:10.5px;padding:1px 7px;border-radius:99px;background:#e0f2fe;color:#0369a1;}
        .sol-sublist{padding-left:10px;border-left:2px solid #cbd5e1;margin:5px 0;}
        .sol-subitem{padding:3px 7px;margin-bottom:4px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;}
        .math-block,.sol-alt-conclude{background:#fff;border:1px solid #cbd5e1;border-left:3.5px solid #059669;border-radius:8px;padding:8px 12px;margin:7px 0;font-weight:700;text-align:center;}
        .m-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:0.9em;padding:0 2px;}
        .m-frac .num{border-bottom:1px solid currentColor;padding:0 2px;}
        .p-trap{margin-top:12px;padding:10px 13px;border-radius:9px;background:#fff1f2;border-left:3.5px solid #e11d48;page-break-inside:avoid;}
        .trap-title{font-weight:800;color:#be123c;margin-bottom:3px;}
        .p-ans{margin-top:12px;padding:10px 14px;border-radius:9px;background:#ecfdf5;border:1.5px solid #059669;font-weight:800;font-size:15px;}
        .p-work-box{border:1.5px solid #cbd5e1;border-radius:10px;padding:12px 15px;margin-top:14px;}
        code{font-family:'JetBrains Mono',Consolas,monospace;background:#f1f5f9;padding:1px 4px;border-radius:4px;font-size:0.93em;}
      <` + `/style><` + `/head><body>
      <div class="p-head">
        <div>
          <div class="p-kicker">Toán – Tin Olympiad Studio • ${prob.code} • Đề ${subExam}/4 • ${activeExamLabel}</div>
          <h1>${cleanTitle}</h1>
        </div>
        <div style="font-size:12px;color:#64748b;white-space:nowrap;">${includeSolutions ? 'Phiếu Học Tập &amp; Lời Giải' : 'Phiếu Đề Tự Luyện'}</div>
      </div>
      <div class="p-stmt">${stmtHtml}</div>
      ${svgMarkup ? `<div class="p-svg">${svgMarkup}</div>` : ''}
      ${solSection}
      <script>window.onload=function(){setTimeout(function(){window.print();},250);};<` + `/script>
      <` + `/body><` + `/html>`;

    const w = window.open('', '_blank');
    if (w && w.document) {
      w.document.open();
      w.document.write(docHtml);
      w.document.close();
    }
  };

  function renderE1Solutions(prob, firstWayOnly) {
    const heading = document.getElementById('sol-section-heading');
    const tabsEl = document.getElementById('sol-tabs');

    if (firstWayOnly) {
      if (heading) heading.textContent = 'Lời giải cốt lõi (Từng nhịp)';
      tabsEl.innerHTML = `<span class="badge badge-topic">Cách 1 / ${prob.solutions.length}</span>`;
      const s0 = prob.solutions[0];
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card">
          <h4 class="sol-card-title"><span>${s0.tab} — ${s0.title}</span></h4>
          <div class="sol-steps-timeline">${buildProgressiveProofHtml(s0.bodyHtml, true)}</div>
        </div>
      `;
      return;
    }

    if (heading) heading.textContent = 'Lời Giải Chi Tiết Từng Bước';
    const safeIdx = (typeof activeSolIdx === 'number' && prob.solutions[activeSolIdx])
      ? activeSolIdx
      : (activeSolIdx === 'all' ? 'all' : 0);

    let tHtml = prob.solutions.map((s, idx) => {
      const hasStar = /★/.test(s.tab) ? ' ★' : '';
      return `
        <button type="button" class="sol-tab ${safeIdx === idx ? 'active' : ''}" onclick="setSolTab(${idx})" title="${String(s.tab || '').replace(/"/g, '&quot;')}">
          Cách ${idx + 1}${hasStar}
        </button>
      `;
    }).join('');
    tHtml += `
      <button type="button" class="sol-tab ${safeIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">
        Xem gộp (${prob.solutions.length})
      </button>
    `;
    tabsEl.innerHTML = tHtml;

    const list = safeIdx === 'all'
      ? prob.solutions.map((s, idx) => ({ s, idx }))
      : [{ s: prob.solutions[safeIdx], idx: safeIdx }];

    document.getElementById('sol-body').innerHTML = list.map(({ s, idx }) => `
      <div class="sol-card">
        <h4 class="sol-card-title"><span>${s.tab} — ${s.title}</span></h4>
        <div class="sol-steps-timeline">${formatEditorialSolutionHtml(s.bodyHtml, idx >= 1 ? 'CÁCH ' + (idx + 1) : '')}</div>
      </div>
    `).join('');
  }

  function renderVariantSolutions(prob, subObj, firstWayOnly) {
    const heading = document.getElementById('sol-section-heading');
    const tabsEl = document.getElementById('sol-tabs');
    const dLabel = subExam === 4
      ? `Bài 4 (${subObj.exam})`
      : (subExam === 3 ? `Bài 3 (${subObj.exam})` : `Bài 2 (${subObj.exam})`);

    if (!subObj.secondWayHtml) {
      if (heading) heading.textContent = `Lời giải chi tiết — ${dLabel}`;
      tabsEl.innerHTML = '';
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card">
          <h4 class="sol-card-title">Trình bày từng bước — ${subObj.exam}</h4>
          <div class="sol-steps-timeline">${buildProgressiveProofHtml(subObj.solutionHtml, firstWayOnly)}</div>
        </div>
      `;
      return;
    }

    const vWays = [
      {
        shortTab: 'Cách 1 ★',
        tab: 'Cách 1: Lời giải chuẩn ★',
        title: `Trình bày chuẩn từng bước — ${subObj.exam}`,
        bodyHtml: subObj.solutionHtml
      },
      {
        shortTab: 'Cách 2',
        tab: 'Cách 2: Góc nhìn thứ 2',
        title: 'Phương pháp giải độc lập & kiểm chứng chéo',
        bodyHtml: subObj.secondWayHtml
      }
    ];

    if (firstWayOnly) {
      if (heading) heading.textContent = 'Lời giải cốt lõi (Từng nhịp):';
      tabsEl.innerHTML = `<span class="badge badge-topic">Cách 1 / 2</span>`;
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card">
          <h4 class="sol-card-title"><span>${vWays[0].tab} — ${vWays[0].title}</span></h4>
          <div class="sol-steps-timeline">${buildProgressiveProofHtml(vWays[0].bodyHtml, true)}</div>
        </div>
      `;
      return;
    }

    if (heading) heading.textContent = 'Lời Giải Chi Tiết Từng Bước';
    const safeIdx = (activeSolIdx === 0 || activeSolIdx === 1) ? activeSolIdx : (activeSolIdx === 'all' ? 'all' : 0);
    tabsEl.innerHTML = `
      <button type="button" class="sol-tab ${safeIdx === 0 ? 'active' : ''}" onclick="setSolTab(0)">${vWays[0].shortTab}</button>
      <button type="button" class="sol-tab ${safeIdx === 1 ? 'active' : ''}" onclick="setSolTab(1)">${vWays[1].shortTab}</button>
      <button type="button" class="sol-tab ${safeIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">Xem gộp (2)</button>
    `;
    const list = safeIdx === 'all'
      ? vWays.map((s, idx) => ({ s, idx }))
      : [{ s: vWays[safeIdx], idx: safeIdx }];
    document.getElementById('sol-body').innerHTML = list.map(({ s, idx }) => `
      <div class="sol-card">
        <h4 class="sol-card-title"><span>${s.tab} — ${s.title}</span></h4>
        <div class="sol-steps-timeline">${formatEditorialSolutionHtml(s.bodyHtml, idx >= 1 ? 'CÁCH ' + (idx + 1) : '')}</div>
      </div>
    `).join('');
  }

  window.setSolTab = function (idx) {
    activeSolIdx = idx;
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    if (!subObj) renderE1Solutions(prob, false);
    else renderVariantSolutions(prob, subObj, false);
    enhanceMathAndSvgLinks();
  };

  // ==========================================================================
  // COMPACT SINGLE-TIER SOCRATIC HINTS (NO TALL STACKED WALLS)
  // ==========================================================================
  function renderHintBox(prob) {
    const hb = document.getElementById('hint-box');
    const hBtn = document.getElementById('btn-hint');
    if (!hb || !prob) return;
    const subObj = getSubExamObj(prob);
    const activeObj = subObj || prob;
    const hints = Array.isArray(activeObj.hints) && activeObj.hints.length > 0 ? activeObj.hints : null;

    if (hBtn) {
      const total = hints ? hints.length : 1;
      hBtn.textContent = hintOpen
        ? `Ẩn gợi ý (${Math.min(hintUnlocked, total)}/${total})`
        : `Gợi ý (${total})`;
    }

    if (!hints) {
      hb.innerHTML = activeObj.hintHtml || prob.hintHtml || '';
      return;
    }

    const tierMeta = [
      { icon: '💡', short: 'Tầng 1: Định hướng', full: 'Tầng 1/3 — Định hướng góc nhìn' },
      { icon: '🔑', short: 'Tầng 2: Chìa khóa', full: 'Tầng 2/3 — Chìa khóa biến đổi / Bất biến' },
      { icon: '🧭', short: 'Tầng 3: Phép tính chốt', full: 'Tầng 3/3 — Thiết lập phép tính chốt' }
    ];
    const maxT = hints.length;
    const curU = Math.max(1, Math.min(maxT, hintUnlocked));
    const viewT = Math.max(1, Math.min(curU, activeHintViewTier));

    const tabsHtml = hints.map((_, i) => {
      const tNum = i + 1;
      const meta = tierMeta[i] || { icon: '💡', short: 'Tầng ' + tNum };
      const isActive = tNum === viewT;
      const isUnlocked = tNum <= curU;
      const lockIcon = isUnlocked ? meta.icon : '🔒';
      const cls = 'hint-tier-btn ' + (isActive ? 'active' : (isUnlocked ? 'unlocked' : ''));
      return `<button type="button" class="${cls}" onclick="unlockHintTier(${tNum})">${lockIcon} ${meta.short}</button>`;
    }).join('');

    // Keep all curU unlocked cards in DOM for integrity, display only viewT card for compactness!
    const cardsHtml = hints.slice(0, curU).map((hText, i) => {
      const tNum = i + 1;
      const meta = tierMeta[i] || { icon: '💡', full: 'Gợi ý tầng ' + tNum };
      return `
        <div class="hint-step-card ${tNum !== viewT ? 'inactive-tier' : ''}">
          <div class="hint-step-label">${meta.icon} ${meta.full}</div>
          <div>${hText}</div>
        </div>
      `;
    }).join('');

    const footerHtml = curU < maxT
      ? `
        <span style="font-size:12px;color:var(--muted);">Thử tự nháp với tầng này trước khi mở nấc tiếp theo.</span>
        <button type="button" class="btn btn-amber stepper-btn" onclick="unlockNextHint()">🔓 Mở Tầng ${curU + 1}/${maxT} →</button>
      `
      : `<span style="font-size:12px;font-weight:700;color:var(--muted);">Đã mở đủ ${maxT}/${maxT} tầng gợi ý — bấm các nút Tầng 1..3 ở trên để xem lại từng nấc.</span>`;

    hb.innerHTML = `
      <div class="hint-header">
        <span class="hint-header-title">GỢI Ý SOCRATIC TỪNG NẤC — BÀI ${subExam}/4</span>
        <button type="button" class="btn-strip-action" onclick="toggleHint()">✕ Thu gọn</button>
      </div>
      <div class="hint-tier-tabs">${tabsHtml}</div>
      <div class="hint-tier-list">${cardsHtml}</div>
      <div class="hint-footer">${footerHtml}</div>
    `;
    enhanceMathAndSvgLinks();
  }

  window.unlockHintTier = function (tierNum) {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    hintOpen = true;
    usedHintByExam[currentExamKey()] = true;
    hintUnlocked = Math.max(hintUnlocked, tierNum);
    activeHintViewTier = Math.max(1, tierNum);
    document.getElementById('hint-box').classList.remove('hidden');
    renderHintBox(prob);
  };

  window.unlockNextHint = function () {
    const next = hintUnlocked + 1;
    window.unlockHintTier(next);
  };

  window.toggleHint = function () {
    hintOpen = !hintOpen;
    if (hintOpen) usedHintByExam[currentExamKey()] = true;
    const prob = problems.find(p => p.id === currentId);
    document.getElementById('hint-box').classList.toggle('hidden', !hintOpen);
    if (prob) renderHintBox(prob);
  };

  // ==========================================================================
  // WINDOW 4: TRADITIONS ATLAS & 8 CLASSIC TEXTBOOK COLLECTIONS
  // ==========================================================================
  function classifyContestTradition(rawReg, contestName, fallbackProb) {
    if (rawReg === 'ru_eu' || rawReg === 'asia' || rawReg === 'cs_intl' || rawReg === 'vn' || rawReg === 'us') {
      return rawReg;
    }
    const s = String(contestName || '').toLowerCase();
    if (/acsl|bebras|zio|oucc|ccc|usaco|tin học|hamming|stack|bst|dfa/.test(s)) return 'cs_intl';
    if (/jjmo|apmops|sasmo|smo|bimc|iwymic|pmwc|aimo|australian|nhật|singapore/.test(s)) return 'asia';
    if (/chuyên|hà nội|khtn|sư phạm|ptnk|lam sơn|phan bội châu|trần đại nghĩa|ams|hsg/.test(s)) return 'vn';
    if (/moscow|fomin|kvantik|tournament of towns|kömal|komal|omj|jbmo|ukmt|kangaroo|ikmc|nga/.test(s)) return 'ru_eu';
    if (fallbackProb && Array.isArray(fallbackProb.traditions) && fallbackProb.traditions.length) {
      return fallbackProb.traditions[0];
    }
    return 'us';
  }

  function renderLibraryPanel() {
    const libs = window.WORLD_OLYMPIAD_LIBRARY_V15 || [];
    const filtered = libs.filter(b => {
      const okT = libTradFilter === 'all' || b.tradition === libTradFilter;
      const okG = libGradeFilter === 'all' || (Array.isArray(b.grades) && b.grades.includes(parseInt(libGradeFilter, 10)));
      return okT && okG;
    });
    const fEl = document.getElementById('library-filters');
    if (fEl) {
      const tOpts = [
        { k: 'all', lbl: `Tất cả (${libs.length} bộ sách)` },
        { k: 'ru_eu', lbl: 'Vòng Tròn Nga & Đông Âu' },
        { k: 'us', lbl: 'Giáo Trình & Tự Luận Bắc Mỹ' },
        { k: 'asia', lbl: 'Châu Á – Thái Bình Dương' },
        { k: 'cs_intl', lbl: 'Khoa Học Máy Tính Trẻ' },
        { k: 'vn', lbl: 'Tủ Sách Chuyên Việt Nam' }
      ];
      const gOpts = [
        { k: 'all', lbl: 'Mọi khối 6–9' },
        { k: '6', lbl: 'Lớp 6' },
        { k: '7', lbl: 'Lớp 7' },
        { k: '8', lbl: 'Lớp 8' },
        { k: '9', lbl: 'Lớp 9' }
      ];
      fEl.innerHTML =
        tOpts.map(o => `<button type="button" class="btn stepper-btn ${libTradFilter === o.k ? 'btn-primary' : ''}" onclick="setLibraryFilter('${o.k}', '${libGradeFilter}')">${o.lbl}</button>`).join('') +
        `<span style="margin:0 4px;color:var(--border);">|</span>` +
        gOpts.map(o => `<button type="button" class="btn stepper-btn ${libGradeFilter === o.k ? 'btn-amber' : ''}" onclick="setLibraryFilter('${libTradFilter}', '${o.k}')">${o.lbl}</button>`).join('');
    }

    const bodyEl = document.getElementById('library-body');
    if (!bodyEl) return;
    bodyEl.innerHTML = `
      <div class="library-grid">
        ${filtered.map(b => {
          const sampleBtns = (b.sampleIds || []).map(sid => {
            const pr = problems.find(x => x.id === sid);
            if (!pr) return '';
            return `<button type="button" class="btn-calm-link" onclick="jumpFromLibrary(${pr.id})"><span><b>${pr.code}:</b> ${pr.shortTitle}</span><span class="btn-calm-arrow">→</span></button>`;
          }).join('');
          return `
            <div class="library-card">
              <div>
                <div style="font-size:11.3px;font-weight:850;color:var(--primary);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.03em;">${b.badge}</div>
                <div style="font-size:15.2px;font-weight:850;color:var(--fg);line-height:1.35;">${b.title}</div>
                <div style="font-size:12px;font-weight:700;color:var(--blue);margin-top:3px;">Tác giả / Nguồn: ${b.authors}</div>
                <div style="font-size:12.4px;color:var(--fg);margin-top:8px;line-height:1.52;"><b>Trọng tâm:</b> ${b.focus}</div>
                <div style="font-size:12.2px;color:var(--muted);margin-top:5px;line-height:1.52;"><b>Giá trị sư phạm:</b> ${b.whyGreat}</div>
              </div>
              <div style="margin-top:4px;padding-top:10px;border-top:1px solid var(--border);">
                <div style="font-size:11.2px;font-weight:800;color:var(--muted);margin-bottom:6px;">Chuyên đề thực hành tương ứng:</div>
                <div style="display:flex;flex-direction:column;gap:5px;">${sampleBtns}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.setLibraryFilter = function (tr, gr) {
    libTradFilter = tr;
    libGradeFilter = gr;
    renderLibraryPanel();
  };

  window.jumpFromLibrary = function (id) {
    selectProblem(id, 1);
    window.switchAppView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.setFormulaAtlasGrade = function (g) {
    formulaAtlasGrade = String(g || 'all');
    renderFormulaAtlasPanel();
  };

  window.setFormulaAtlasDomain = function (d) {
    formulaAtlasDomain = String(d || 'all');
    renderFormulaAtlasPanel();
  };

  window.onFormulaAtlasSearch = function (val) {
    formulaAtlasQuery = String(val || '').trim().toLowerCase();
    renderFormulaAtlasPanel();
  };

  function renderFormulaAtlasPanel() {
    const enc = window.FORMULA_ENCYCLOPEDIA_V22 || {};
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const totalFormulas = problems.filter(p => Boolean(enc[p.id])).length;
    const fEl = document.getElementById('formula-atlas-filters');
    if (fEl) {
      const cntG = g => problems.filter(p => p.grade === g && Boolean(enc[p.id])).length;
      const gOpts = [
        { k: 'all', lbl: `Tất cả (${totalFormulas})` },
        { k: '6', lbl: `Lớp 6 (${cntG(6)})` },
        { k: '7', lbl: `Lớp 7 (${cntG(7)})` },
        { k: '8', lbl: `Lớp 8 (${cntG(8)})` },
        { k: '9', lbl: `Lớp 9 (${cntG(9)})` }
      ];
      const dOpts = [{ k: 'all', lbl: 'Mọi trục chuyên môn' }].concat(
        domains.map(d => ({ k: d.key, lbl: (d.icon || '') + ' ' + (d.short || d.label) }))
      );
      fEl.innerHTML =
        `<div class="mini-grade-pills">` +
        gOpts.map(o => `<button type="button" class="mini-gpill ${formulaAtlasGrade === o.k ? 'active' : ''}" onclick="setFormulaAtlasGrade('${o.k}')">${o.lbl}</button>`).join('') +
        `</div>` +
        `<select class="tax-trad-select" aria-label="Lọc công thức theo trục chuyên môn" onchange="setFormulaAtlasDomain(this.value)">` +
        dOpts.map(o => `<option value="${o.k}" ${formulaAtlasDomain === o.k ? 'selected' : ''}>${o.lbl}</option>`).join('') +
        `</select>` +
        `<input type="search" class="search-input" style="max-width:230px;padding:6px 11px;" placeholder="Tìm công thức, định lý, ứng dụng..." value="${formulaAtlasQuery.replace(/"/g, '&quot;')}" oninput="onFormulaAtlasSearch(this.value)" />`;
    }

    const list = problems.filter(p => {
      if (!enc[p.id]) return false;
      if (formulaAtlasGrade !== 'all' && String(p.grade) !== formulaAtlasGrade) return false;
      if (formulaAtlasDomain !== 'all' && p.domain !== formulaAtlasDomain) return false;
      if (!formulaAtlasQuery) return true;
      const f = enc[p.id];
      const hay = [
        p.code, p.shortTitle, p.topic, p.domainLabel,
        f.name, f.formulaHtml, f.symbolsHtml, f.operationHtml, f.applicationsHtml
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(formulaAtlasQuery);
    });

    const bodyEl = document.getElementById('formula-atlas-body');
    if (!bodyEl) return;
    if (list.length === 0) {
      bodyEl.innerHTML = `
        <div style="padding:14px 18px;border-radius:12px;background:var(--card-alt);border:1px dashed var(--border-bright);font-size:14px;color:var(--muted);">
          Không tìm thấy công thức nào khớp bộ lọc hiện tại.
          <button type="button" class="btn stepper-btn" style="margin-left:10px;" onclick="setFormulaAtlasGrade('all');setFormulaAtlasDomain('all');onFormulaAtlasSearch('');">↺ Hiện lại toàn bộ ${totalFormulas} công thức</button>
        </div>
      `;
      return;
    }

    bodyEl.innerHTML = `
      <div style="font-size:12.6px;font-weight:750;color:var(--muted);margin-bottom:10px;">Đang hiển thị <b>${list.length} / ${totalFormulas}</b> chuyên đề công thức &amp; ứng dụng thực tiễn</div>
      <div class="formula-atlas-grid">
        ${list.map(p => buildFormulaEncyclopediaCardHtml(p, 1, 'atlas')).join('')}
      </div>
    `;
    enhanceMathAndSvgLinks();
  }

  function collectRecentContestItems() {
    const items = [];
    problems.forEach(p => {
      if (p.isRecent2026) {
        items.push({
          id: p.id, examNum: 1, grade: p.grade, code: p.code,
          contest: p.exam,
          region: classifyContestTradition(p.contestRegion, p.exam, p),
          year: p.contestYear || 2025,
          title: p.title, ansHtml: p.finalAnswerHtml
        });
        if (p.exam2) {
          items.push({
            id: p.id, examNum: 2, grade: p.grade, code: p.code,
            contest: p.exam2.exam,
            region: classifyContestTradition(p.exam2.contestRegion, p.exam2.exam, p),
            year: p.exam2.contestYear || 2025,
            title: p.exam2.title, ansHtml: p.exam2.finalAnswerHtml
          });
        }
      }
      if (p.exam3) {
        items.push({
          id: p.id, examNum: 3, grade: p.grade, code: p.code,
          contest: p.exam3.exam,
          region: classifyContestTradition(p.exam3.contestRegion, p.exam3.exam, p),
          year: p.exam3.contestYear || 2025,
          title: p.exam3.title, ansHtml: p.exam3.finalAnswerHtml
        });
      }
      if (p.exam4 && p.exam4.isRecent2026) {
        items.push({
          id: p.id, examNum: 4, grade: p.grade, code: p.code,
          contest: p.exam4.exam,
          region: classifyContestTradition(p.exam4.contestRegion, p.exam4.exam, p),
          year: p.exam4.contestYear || 2025,
          title: p.exam4.title, ansHtml: p.exam4.finalAnswerHtml
        });
      }
    });
    return items;
  }

  function renderRecentVault() {
    const allRecent = collectRecentContestItems();
    const filtered = allRecent.filter(it => {
      const okR = recentRegionFilter === 'all' || it.region === recentRegionFilter;
      const okG = recentGradeFilter === 'all' || String(it.grade) === recentGradeFilter;
      return okR && okG;
    });

    const fEl = document.getElementById('recent-filters');
    if (fEl) {
      const regOpts = [
        { k: 'all', lbl: `Tất cả 5 trường phái (${allRecent.length} đề)` },
        { k: 'us', lbl: 'Bắc Mỹ (AMC / MATHCOUNTS / Fryer)' },
        { k: 'ru_eu', lbl: 'Nga & Châu Âu (Math Circles / ToT / UKMT)' },
        { k: 'asia', lbl: 'Châu Á – TBD (JJMO / APMOPS / SMO)' },
        { k: 'cs_intl', lbl: 'Tin Học (ACSL / Bebras / ZIO / CCC)' },
        { k: 'vn', lbl: 'Chuyên Việt Nam (Ams / KHTN / Lam Sơn / PBC)' }
      ];
      const grdOpts = [
        { k: 'all', lbl: 'Mọi khối' },
        { k: '6', lbl: 'Lớp 6' },
        { k: '7', lbl: 'Lớp 7' },
        { k: '8', lbl: 'Lớp 8' },
        { k: '9', lbl: 'Lớp 9' }
      ];
      fEl.innerHTML =
        regOpts.map(o => `<button type="button" class="btn stepper-btn ${recentRegionFilter === o.k ? 'btn-primary' : ''}" onclick="setRecentFilter('${o.k}', '${recentGradeFilter}')">${o.lbl}</button>`).join('') +
        `<span style="margin:0 4px;color:var(--border);">|</span>` +
        grdOpts.map(o => `<button type="button" class="btn stepper-btn ${recentGradeFilter === o.k ? 'btn-amber' : ''}" onclick="setRecentFilter('${recentRegionFilter}', '${o.k}')">${o.lbl}</button>`).join('');
    }

    const regionTagMap = { us: 'Bắc Mỹ', ru_eu: 'Nga & Âu', asia: 'Châu Á', cs_intl: 'Tin học', vn: 'Chuyên VN' };
    const regionTag = (r) => regionTagMap[r] || 'Quốc tế';
    const rows = filtered.map(it => `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:8px 9px;font-weight:750;white-space:nowrap;">Lớp ${it.grade} <span style="color:var(--muted);font-weight:600;">(${it.code.split('•')[1] ? it.code.split('•')[1].trim() : it.code})</span></td>
        <td style="padding:8px 9px;white-space:nowrap;"><span class="cat-tier-tag">${regionTag(it.region)}</span> <span style="font-size:12.2px;color:var(--muted);font-weight:650;">${it.contest}</span></td>
        <td style="padding:8px 9px;font-weight:700;color:var(--fg);">${String(it.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '')}</td>
        <td style="padding:8px 9px;white-space:nowrap;">
          <button type="button" class="btn btn-primary stepper-btn" onclick="jumpFromRecent(${it.id}, ${it.examNum}, 0)">Làm bài</button>
          <button type="button" class="btn stepper-btn" onclick="jumpFromRecent(${it.id}, ${it.examNum}, 4)">Lời giải</button>
        </td>
      </tr>
    `).join('');

    const atlas = (window.US_INTL_CONTEST_GUIDE || []).map(g => {
      const sp = problems.find(x => x.id === g.sampleId);
      const spCode = sp ? `${sp.code}: ${sp.shortTitle}` : `Chuyên đề #${g.sampleId}`;
      return `
      <div style="padding:13px 15px;border-radius:12px;background:var(--card-alt);border:1px solid var(--border);display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:11.2px;font-weight:850;color:var(--primary);text-transform:uppercase;letter-spacing:0.03em;">${g.region} • ${g.ages}</div>
          <div style="font-size:14px;font-weight:850;color:var(--fg);margin:4px 0 6px;line-height:1.35;">${g.name}</div>
          <div style="font-size:12px;color:var(--muted);line-height:1.48;"><b>Thể thức:</b> ${g.format}</div>
          <div style="font-size:12px;color:var(--fg);line-height:1.48;margin-top:4px;"><b>Đặc trưng:</b> ${g.signature}</div>
        </div>
        <button type="button" class="btn-calm-link" onclick="jumpFromRecent(${g.sampleId}, ${g.sampleExam}, 0)">
          <span><b>Tiêu biểu:</b> ${spCode}</span>
          <span class="btn-calm-arrow">→</span>
        </button>
      </div>
      `;
    }).join('');

    const bodyEl = document.getElementById('recent-body');
    if (bodyEl) {
      bodyEl.innerHTML = `
        ${atlas ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:11px;margin-bottom:16px;">${atlas}</div>` : ''}
        <div style="font-size:13px;color:var(--fg);font-weight:800;margin-bottom:8px;padding-top:10px;border-top:1px solid var(--border);">Danh mục ${filtered.length} đề thi tiêu biểu theo khu vực</div>
        <table style="width:100%;border-collapse:collapse;font-size:12.6px;text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);color:var(--muted);">
              <th style="padding:7px 9px;">Khối lớp</th>
              <th style="padding:7px 9px;">Khu vực &amp; Kỳ thi</th>
              <th style="padding:7px 9px;">Tên bài toán</th>
              <th style="padding:7px 9px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }
  }

  window.setRecentFilter = function (reg, grd) {
    recentRegionFilter = reg;
    recentGradeFilter = grd;
    renderRecentVault();
  };

  window.jumpFromRecent = function (id, examNum, targetStage) {
    selectProblem(id, examNum);
    window.switchAppView('studio');
    if (targetStage > 0) applyStage(targetStage, 'proof');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // WINDOW 3: SPOILER-FREE 256-PROBLEM PRACTICE VAULT
  // ==========================================================================
  window.toggleCatalogSpoilerMode = function () {
    catalogShowAnswers = !catalogShowAnswers;
    const btn = document.getElementById('btn-toggle-cat-answers');
    if (btn) {
      btn.textContent = catalogShowAnswers ? '🙈 Ẩn đáp án (Chế độ tự luyện)' : '👁 Hiện đáp án tra cứu';
      btn.classList.toggle('btn-amber', catalogShowAnswers);
    }
    renderCatalogTable();
  };

  window.setCatalogGradeFilter = function (g) {
    catalogGradeFilter = String(g || 'all');
    renderCatalogTable();
  };

  window.setCatalogStatusFilter = function (st) {
    catalogStatusFilter = String(st || 'all');
    renderCatalogTable();
  };

  window.setCatalogTradFilter = function (tr) {
    catalogTradFilter = String(tr || 'all');
    renderCatalogTable();
  };

  window.onCatalogSearch = function (val) {
    catalogSearchQuery = String(val || '').trim().toLowerCase();
    renderCatalogTable();
  };

  function shortCatTitle(t) {
    return String(t || '').replace(/^(?:Đề|Bài)\s*[1-4]\s*(\([^)]*\))?\s*:\s*/i, '');
  }

  function renderCatalogStatusOrAns(key, ansHtml) {
    if (catalogShowAnswers) {
      return `<div class="cat-ans-line">${ansHtml}</div>`;
    }
    const st = masteryStatusOf(key);
    if (st === 'star') return `<span class="cat-status-tag st-star">★ Đã tự giải độc lập</span>`;
    if (st === 'solved') return `<span class="cat-status-tag st-solved">✓ Đã hoàn thành</span>`;
    if (st === 'review') return `<span class="cat-status-tag st-review">↺ Cần tự làm lại</span>`;
    return '';
  }

  function matchesCatStatus(key) {
    if (catalogStatusFilter === 'all') return true;
    const st = masteryStatusOf(key);
    if (catalogStatusFilter === 'todo') return st === 'todo';
    if (catalogStatusFilter === 'review') return st === 'review';
    if (catalogStatusFilter === 'done') return st === 'star' || st === 'solved';
    return true;
  }

  function renderCatalogCell(p, tier, titleStr, ansHtml) {
    const key = p.id + '-' + tier;
    const matchSt = matchesCatStatus(key);
    const dimStyle = matchSt ? '' : 'opacity:0.28;';
    return `
      <td style="padding:9px 8px;${dimStyle}">
        <div class="cat-cell-head">
          <button type="button" class="cat-exam-btn" onclick="jumpFromCatalog(${p.id}, ${tier}, 0)">
            <span class="cat-tier-tag">Bài ${tier}</span>${titleStr}
          </button>
          <span role="button" tabindex="0" class="cat-peek-sol-btn" onclick="jumpFromCatalog(${p.id}, ${tier}, 4)" title="Mở thẳng hồ sơ lời giải 6 mục Bài ${tier}">📖</span>
        </div>
        ${renderCatalogStatusOrAns(key, ansHtml)}
      </td>
    `;
  }

  function renderCatalogTable() {
    const cfEl = document.getElementById('catalog-filters');
    const grandExams = countAllExams(problems);
    if (cfEl) {
      const gOpts = [
        { k: 'all', lbl: `Tất cả (${grandExams})` },
        { k: '6', lbl: 'Lớp 6' },
        { k: '7', lbl: 'Lớp 7' },
        { k: '8', lbl: 'Lớp 8' },
        { k: '9', lbl: 'Lớp 9' }
      ];
      const stOpts = [
        { k: 'all', lbl: 'Mọi trạng thái' },
        { k: 'todo', lbl: 'Chưa làm' },
        { k: 'review', lbl: '↺ Cần ôn lại' },
        { k: 'done', lbl: '✓ Đã giải' }
      ];
      const trOpts = [
        { k: 'all', lbl: 'Mọi trường phái' },
        { k: 'us', lbl: 'Bắc Mỹ' },
        { k: 'ru_eu', lbl: 'Nga & Âu' },
        { k: 'asia', lbl: 'Châu Á' },
        { k: 'cs_intl', lbl: 'Tin học QT' },
        { k: 'vn', lbl: 'Chuyên VN' }
      ];
      cfEl.innerHTML =
        `<div class="mini-grade-pills">` +
        gOpts.map(o => `<button type="button" class="mini-gpill ${catalogGradeFilter === o.k ? 'active' : ''}" onclick="setCatalogGradeFilter('${o.k}')">${o.lbl}</button>`).join('') +
        `</div>` +
        `<select class="tax-trad-select" aria-label="Lọc theo trạng thái làm bài" onchange="setCatalogStatusFilter(this.value)">` +
        stOpts.map(o => `<option value="${o.k}" ${catalogStatusFilter === o.k ? 'selected' : ''}>${o.lbl}</option>`).join('') +
        `</select>` +
        `<select class="tax-trad-select" aria-label="Lọc theo trường phái" onchange="setCatalogTradFilter(this.value)">` +
        trOpts.map(o => `<option value="${o.k}" ${catalogTradFilter === o.k ? 'selected' : ''}>${o.lbl}</option>`).join('') +
        `</select>` +
        `<input type="search" class="search-input" style="max-width:215px;padding:6px 11px;" placeholder="Tìm tên bài, kỳ thi..." value="${catalogSearchQuery.replace(/"/g, '&quot;')}" oninput="onCatalogSearch(this.value)" />`;
    }

    const catList = problems.filter(p => {
      if (catalogGradeFilter !== 'all' && String(p.grade) !== catalogGradeFilter) return false;
      if (catalogTradFilter !== 'all' && !(Array.isArray(p.traditions) && p.traditions.includes(catalogTradFilter))) return false;
      if (catalogStatusFilter !== 'all') {
        const anyTierMatch = [1, 2, 3, 4].some(k => matchesCatStatus(p.id + '-' + k));
        if (!anyTierMatch) return false;
      }
      if (!catalogSearchQuery) return true;
      const hay = [
        p.code, p.shortTitle, p.exam,
        p.exam2 && p.exam2.title, p.exam2 && p.exam2.exam,
        p.exam3 && p.exam3.title, p.exam3 && p.exam3.exam,
        p.exam4 && p.exam4.title, p.exam4 && p.exam4.exam,
        catalogShowAnswers ? p.finalAnswerHtml : ''
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(catalogSearchQuery);
    });

    let lastSection = '';
    const rows = catList.map(p => {
      const secKey = `Lớp ${p.grade} — ${p.domainIcon || '①'} ${p.domainLabel || 'Chuyên đề'}`;
      let headerRow = '';
      if (secKey !== lastSection) {
        lastSection = secKey;
        headerRow = `
          <tr style="background:var(--card-alt);border-top:2px solid var(--border-bright);border-bottom:1.5px solid var(--border);">
            <td colspan="5" style="padding:10px 12px;font-weight:900;font-size:15.5px;color:var(--fg);">${secKey}</td>
          </tr>
        `;
      }
      return headerRow + `
        <tr style="border-bottom:1px solid var(--border);vertical-align:top;">
          <td style="padding:9px 8px;font-weight:800;white-space:nowrap;color:var(--blue);">
            ${p.code}
            <div style="font-size:10.6px;font-weight:650;color:var(--muted);margin-top:2px;">${tradFlagsOf(p)}</div>
          </td>
          ${renderCatalogCell(p, 1, p.shortTitle, p.finalAnswerHtml)}
          ${p.exam2 ? renderCatalogCell(p, 2, shortCatTitle(p.exam2.title), p.exam2.finalAnswerHtml) : '<td>—</td>'}
          ${p.exam3 ? renderCatalogCell(p, 3, shortCatTitle(p.exam3.title), p.exam3.finalAnswerHtml) : '<td>—</td>'}
          ${p.exam4 ? renderCatalogCell(p, 4, shortCatTitle(p.exam4.title), p.exam4.finalAnswerHtml) : '<td>—</td>'}
        </tr>
      `;
    }).join('');

    const bodyEl = document.getElementById('catalog-body');
    if (bodyEl) {
      bodyEl.innerHTML = `
        <table style="width:100%;border-collapse:collapse;font-size:12.4px;text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);color:var(--muted);">
              <th style="padding:8px;">Mã CĐ</th>
              <th style="padding:8px;">Bài 1 • Bài Mẫu (3 Cách)</th>
              <th style="padding:8px;">Bài 2 • Biến Đổi Tương Tự</th>
              <th style="padding:8px;">Bài 3 • Vận Dụng Thực Chiến</th>
              <th style="padding:8px;">Bài 4 • Thử Thách Nâng Cao</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      enhanceMathAndSvgLinks();
    }
  }

  // Default targetStage = 0 (Practice without spoiling the answer!)
  window.jumpFromCatalog = function (id, examNum, targetStage) {
    selectProblem(id, examNum);
    window.switchAppView('studio');
    if (typeof targetStage === 'number' && targetStage > 0) {
      viewedSolByExam[id + '-' + examNum] = true;
      applyStage(targetStage, 'proof');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // PROGRESSIVE ANSWER CHECKING & MULTI-STEP COACHING
  // ==========================================================================
  window.checkUserAnswer = function () {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    const accepted = subObj ? subObj.acceptedAnswers : prob.acceptedAnswers;
    const inp = document.getElementById('ans-input');
    const rawInputStr = String((inp && inp.value) || '').trim();
    const raw = normalizeAns(rawInputStr);
    const fb = document.getElementById('ans-feedback');
    const examKey = currentExamKey();

    if (!raw) {
      fb.className = 'feedback-msg';
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = 'Hãy nhập đáp số của bạn vào ô trước khi bấm Chấm bài.';
      return;
    }

    const userForms = candidateNormForms(rawInputStr);
    const acceptedForms = new Set();
    accepted.forEach(a => candidateNormForms(a).forEach(f => acceptedForms.add(f)));

    const ok = userForms.some(uf => acceptedForms.has(uf));
    if (ok) {
      stopWalkthroughTimer();
      const independent = !viewedSolByExam[examKey] && !usedHintByExam[examKey];
      solvedSet.add(examKey);
      masteryMap[examKey] = viewedSolByExam[examKey] ? 'review' : (independent ? 'star' : 'solved');
      saveSolved();
      playGentleSuccessChime();

      currentStage = 4;
      activeSolPane = 'proof';
      activeSolIdx = 'all';
      proofChunksShown = 99;
      if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
        window.VIZ_ACTIVE_SET_STAGE(4);
      }
      renderStrip();
      renderProblemContent(prob);
      syncStepperUI(prob);
      enhanceMathAndSvgLinks();

      const inpAfter = document.getElementById('ans-input');
      if (inpAfter) {
        inpAfter.value = rawInputStr;
        inpAfter.classList.add('input-correct');
      }
      const fbNew = document.getElementById('ans-feedback');
      fbNew.className = 'feedback-msg celebrate-pop';
      fbNew.style.background = 'var(--primary-soft)';
      fbNew.style.color = 'var(--primary)';
      const badgeTxt = independent ? '★ Tự giải độc lập xuất sắc!' : '✓ Chính xác!';
      const activeObj = subObj || prob;
      const quickCalcNote = activeObj && activeObj.answerCalcHtml
        ? `<div style="width:100%;font-size:13.2px;font-weight:500;color:var(--fg);margin-top:4px;padding-top:6px;border-top:1px dashed rgba(16,185,129,0.35);"><b>🧮 Tóm tắt phép tính chốt:</b> ${activeObj.answerCalcHtml}</div>`
        : '';
      let nextSprintBtn = '';
      if (sprintItems.length > 0 && sprintIdx < sprintItems.length - 1) {
        nextSprintBtn = `<button type="button" class="btn btn-primary stepper-btn" onclick="jumpSprintSlot(${sprintIdx + 1})">Sang Câu ${sprintIdx + 2}/4 →</button>`;
      }
      fbNew.innerHTML = `<span>${badgeTxt} Lời giải chi tiết từng bước, đa góc nhìn và khung kiểm chứng đáp số đã mở bên dưới.</span>${nextSprintBtn}${quickCalcNote}`;
      enhanceMathAndSvgLinks();
      return;
    }

    // Check unsimplified fraction (e.g. 14/32 for 7/16)
    let unsimplifiedMatch = null;
    for (const uf of userForms) {
      const uFrac = parseSimpleFraction(uf);
      if (!uFrac) continue;
      for (const a of accepted) {
        const aFrac = parseSimpleFraction(a);
        if (aFrac && uFrac.num * aFrac.den === aFrac.num * uFrac.den) {
          unsimplifiedMatch = uFrac;
          break;
        }
      }
      if (unsimplifiedMatch) break;
    }

    fb.className = 'feedback-msg';
    if (unsimplifiedMatch) {
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = `💡 Giá trị phân số "${unsimplifiedMatch.raw}" ĐÃ ĐÚNG nhưng chưa tối giản! Hãy rút gọn tử và mẫu về phân số tối giản rồi bấm Chấm bài lại nhé.`;
      return;
    }

    // Gentle shake + progressive coaching
    attemptCountByExam[examKey] = (attemptCountByExam[examKey] || 0) + 1;
    const tries = attemptCountByExam[examKey];
    if (!solvedSet.has(examKey) && tries >= 2) {
      masteryMap[examKey] = 'review';
      saveSolved();
    }
    if (inp) {
      inp.classList.remove('input-shake');
      void inp.offsetWidth;
      inp.classList.add('input-shake');
    }

    fb.style.background = 'var(--rose-soft)';
    fb.style.color = 'var(--rose)';
    if (tries === 1) {
      fb.innerHTML = `
        <span>Chưa khớp đáp số — đừng vội xem lời giải, thử kiểm tra lại điều kiện hoặc mở Gợi ý Tầng 1 nhé!</span>
        <button type="button" class="btn btn-amber stepper-btn" onclick="unlockHintTier(1)">💡 Mở Gợi ý Tầng 1</button>
      `;
    } else {
      fb.innerHTML = `
        <span>Lần thử #${tries} chưa khớp — bạn có thể xem tiếp Gợi ý Tầng 2 hoặc bật Bước 1 trên Mô hình.</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-amber stepper-btn" onclick="unlockHintTier(2)">🔑 Gợi ý Tầng 2</button>
          <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(1)">▶ Mở Bước 1</button>
        </div>
      `;
    }
  };

  window.navStep = function (delta) {
    const idx = problems.findIndex(p => p.id === currentId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < problems.length) {
      const target = problems[nextIdx];
      if (gradeFilter !== 'all') gradeFilter = String(target.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(target.id, 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  function syncDynamicCatalogCounters() {
    const nProbs = problems.length;
    const nExams = countAllExams(problems);
    const nFormulas = Object.keys(window.FORMULA_ENCYCLOPEDIA_V22 || {}).length || nProbs;
    const nBooks = (window.WORLD_OLYMPIAD_LIBRARY_V15 || []).length || 8;

    document.title = `Toán – Tin Olympiad Studio | Lớp 6–9 • ${nProbs} Chuyên Đề • ${nExams} Đề Thi, Công Thức & Mô Hình Tương Tác`;
    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setTxt('hero-total-pill', `6–9 • ${nExams} Bài ▾`);
    setTxt('tab-cnt-curriculum', String(nProbs));
    setTxt('tab-cnt-vault', String(nExams));
    setTxt('btn-ctx-curriculum', `Lộ trình ${nProbs} CĐ`);
    setTxt('cur-strip-title', `LỘ TRÌNH ${nProbs} CHUYÊN ĐỀ & BẢN ĐỒ LÀM CHỦ 6 TRỤC CHUYÊN MÔN`);
    setTxt('vault-strip-title', `DANH MỤC ${nExams} BÀI TOÁN • LỌC THEO TRẠNG THÁI, KHỐI LỚP & TRƯỜNG PHÁI`);
    setTxt('vault-main-heading', `Mục Lục Học Sâu ${nProbs} Chuyên Đề × 4 Bài Toán Phân Bậc (${nExams} Bài Toán)`);
    setTxt('lib-strip-title', `CẨM NANG ${nFormulas} LÝ THUYẾT & CÔNG THỨC • 5 TRƯỜNG PHÁI & TỦ SÁCH KINH ĐIỂN`);
    setTxt('btn-lib-tab-formulas', `📐 ${nFormulas} Lý thuyết & Ứng dụng`);
    setTxt('btn-lib-tab-books', `${nBooks} Bộ Giáo trình Kinh điển`);
    setTxt('formula-main-heading', `Bách Khoa ${nFormulas} Lý Thuyết, Công Thức, Bản Chất & Ứng Dụng Thực Tiễn (Lớp 6 – Lớp 9)`);
    setTxt('books-main-heading', `${nBooks} Bộ Giáo Trình & Tuyển Tập Toán – Tin Thiếu Niên Toàn Cầu (Lớp 6 – Lớp 9)`);
    setTxt('btn-vmode-catalog-lbl', `📋 Danh Mục ${nExams} Bài Toán Theo ${nProbs} Chuyên Đề`);
  }

  // Expose shared runtime bridge for Mock Exam Center, Review Notebook & Parametric Infinite Drill (v31)
  window.OLYMPIAD_RUNTIME = {
    getCurrentProblemId: () => currentId,
    getCurrentSubExam: () => subExam,
    gradeAnswer: function (rawInputStr, accepted) {
      const raw = normalizeAns(String(rawInputStr || '').trim());
      if (!raw) return { status: 'empty', raw: '' };
      const list = Array.isArray(accepted) ? accepted : [];
      const userForms = candidateNormForms(rawInputStr);
      const acceptedForms = new Set();
      list.forEach(a => candidateNormForms(a).forEach(f => acceptedForms.add(f)));
      if (userForms.some(uf => acceptedForms.has(uf))) {
        return { status: 'correct', raw };
      }
      for (const uf of userForms) {
        const uFrac = parseSimpleFraction(uf);
        if (!uFrac) continue;
        for (const a of list) {
          const aFrac = parseSimpleFraction(a);
          if (aFrac && uFrac.num * aFrac.den === aFrac.num * uFrac.den) {
            return { status: 'unsimplified', raw: uFrac.raw };
          }
        }
      }
      return { status: 'wrong', raw };
    },
    recordExamOutcome: function (examKey, isCorrect) {
      if (!examKey) return;
      if (isCorrect) {
        solvedSet.add(examKey);
        if (!masteryMap[examKey] || masteryMap[examKey] === 'review') {
          masteryMap[examKey] = 'solved';
        }
      } else {
        if (!solvedSet.has(examKey)) {
          masteryMap[examKey] = 'review';
        } else {
          masteryMap[examKey] = 'review';
        }
      }
      saveSolved();
      renderStrip();
    },
    getReviewKeys: function () {
      return Object.keys(masteryMap).filter(k => masteryMap[k] === 'review');
    },
    getMasteryStatus: function (examKey) {
      return masteryMap[examKey] || (solvedSet.has(examKey) ? 'solved' : 'unsolved');
    },
    clearReviewKey: function (examKey) {
      if (masteryMap[examKey] === 'review') {
        masteryMap[examKey] = solvedSet.has(examKey) ? 'solved' : '';
        if (!masteryMap[examKey]) delete masteryMap[examKey];
        saveSolved();
        renderStrip();
      }
    },
    openExamWithFullSolution: function (probId, examIdx) {
      window.switchAppView('studio');
      selectProblem(probId, examIdx || 1);
      window.setWalkthroughStage(4);
      window.setSolutionPane('proof');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    openExamCleanPractice: function (probId, examIdx) {
      window.switchAppView('studio');
      selectProblem(probId, examIdx || 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    playSuccessChime: playGentleSuccessChime,
    enhanceMath: enhanceMathAndSvgLinks
  };

  function bootApp() {
    sanitizeAllStatementsAndVizTitlesAtBoot();
    syncDynamicCatalogCounters();
    applyThemeClasses();
    applyFontScale();
    applyLayoutMode();
    syncSoundButtonUI();
    initSplitPaneResizer();
    initSketchCanvasEvents();
    syncStickyTopOffset();

    const vizMountEl = document.getElementById('viz-mount');
    if (vizMountEl && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        if (v24VizMutGuard) return;
        autoFitSvgTextOverflow();
        enhanceVisualizerStageFx();
      });
      obs.observe(vizMountEl, { childList: true, subtree: true });
    }

    const ansInp = document.getElementById('ans-input');
    const keypad = document.getElementById('math-keypad');
    if (ansInp) {
      ansInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') window.checkUserAnswer();
      });
      if (keypad) {
        ansInp.addEventListener('focus', () => keypad.classList.remove('hidden'));
        ansInp.addEventListener('blur', () => {
          setTimeout(() => {
            if (document.activeElement !== ansInp) keypad.classList.add('hidden');
          }, 150);
        });
      }
    }

    const padTa = document.getElementById('scratchpad-textarea');
    if (padTa) {
      padTa.addEventListener('input', () => {
        const key = currentExamKey();
        if (padTa.value.trim()) notesMap[key] = padTa.value;
        else delete notesMap[key];
        try { localStorage.setItem('olympiad_notes_v18', JSON.stringify(notesMap)); } catch (_) {}
      });
    }

    window.addEventListener('resize', () => {
      syncStickyTopOffset();
      if (sketchOpen) resizeSketchCanvas(true);
    });

    document.addEventListener('click', () => {
      const pop = document.getElementById('display-popover');
      if (pop && !pop.classList.contains('hidden')) pop.classList.add('hidden');
      const hub = document.getElementById('stem-hub-popover');
      if (hub && !hub.classList.contains('hidden')) hub.classList.add('hidden');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cinemaOpen) {
        window.toggleVizCinema(false);
        return;
      }
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' && currentStage < 4) {
        e.preventDefault();
        window.stepWalkthrough(1);
      } else if (e.key === 'ArrowLeft' && currentStage > 0) {
        e.preventDefault();
        window.stepWalkthrough(-1);
      }
    });

    const m = (location.hash || '').match(/#bai-(\d+)/);
    const hashId = m ? parseInt(m[1], 10) : null;
    const foundHash = problems.find(p => p.id === hashId);
    const foundSaved = !foundHash && lastSavedProbId ? problems.find(p => p.id === lastSavedProbId) : null;
    const initialProb = foundHash || foundSaved;

    if (initialProb) {
      gradeFilter = String(initialProb.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(initialProb.id, foundHash ? 1 : lastSavedExam);
    } else {
      setGradeFilter('6');
      const firstList = filteredProblems();
      if (firstList.length && currentId === null) {
        selectProblem(firstList[0].id, 1);
      }
    }
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
})();
