/* ==========================================================================
   MAIN CONTROLLER V4 — STEP-BY-STEP VISUAL & SOLUTION STORYBOARD (STAGE 0..4)
   Initial clean problem diagram -> progressive step buttons -> final answer
   ========================================================================== */

(function () {
  const problems = window.PROBLEMS_DATA || [];
  const levels = window.LEVEL_METADATA || {};
  let currentId = null;       // Must start null so initial selectProblem always renders both problem & visualizer!
  let gradeFilter = '6';
  let subExam = 1;            // 1..4
  let activeSolIdx = 0;       // Default 0 = show Cách 1 cleanly (instead of dumping all 3 solutions at once)
  let currentStage = 0;       // 0 = Hình gốc & Đề bài, 1 = Ý tưởng, 2 = Lời giải, 3 = Đa cách/Bẫy, 4 = Đáp án cuối
  let activeAppView = 'studio'; // 'studio' | 'curriculum' | 'vault' | 'library'
  let vaultSubTab = 'recent';   // 'recent' | 'catalog'
  let activeSolPane = 'idea';   // 'idea' | 'proof' | 'trap' | 'variants'
  let problemCollapsed = false;
  let catalogGradeFilter = 'all';
  let catalogSearchQuery = '';
  let walkthroughTimer = null;
  let hintOpen = false;
  let hintUnlocked = 1;       // 1..3 progressive Socratic hint tiers
  let solvedSet = new Set();  // Stores keys like "101-1", "101-2"

  const STAGE_PILL_LABELS = [
    '0. Hình gốc',
    '1. Bước 1',
    '2. Bước 2',
    '3. Bước 3',
    '4. Đáp án'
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
      '👣 <b>Bước 1/4:</b> Đặt quả nặng <code>m_C = 3</code> ⇒ Cân bằng đòn bẩy <code>BC</code> tại điểm tựa <code>D</code> suy ra <code>m_B = 6</code> và khối lượng gộp tại D là <code>m_D = 9</code>.',
      '🔎 <b>Bước 2/4:</b> Cân bằng cạnh <code>AC</code> tại <code>E</code> cho <code>m_A = 1</code> ⇒ Trên thanh <code>AD</code> cân bằng tại P ta thu được ngay tỉ số <b>AP : PD = 9 : 1</b>!',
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
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị nhỏ nhất <b>P_min = 5</b> đạt được chính xác tại điểm rơi <b>(x = 2, y = 3)</b>!'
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
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối không có hốc lõm nên <b>S_toàn_phần = 2 × (9 + 6 + 6) = 42 cm²</b>!'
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

  const FONT_SCALES = [0.92, 1.0, 1.1, 1.18];
  let fontScaleIdx = 1;
  let layoutMode = 'balanced'; // 'balanced' | 'viz-lg' | 'stack-xl'
  let themeMode = 'dark';      // 'dark' | 'light' | 'ocean'
  let searchQuery = '';
  let cinemaOpen = false;

  try {
    const saved = JSON.parse(localStorage.getItem('olympiad_solved_v3') || '[]');
    if (Array.isArray(saved)) solvedSet = new Set(saved);
    const savedTheme = localStorage.getItem('olympiad_theme_v1');
    if (savedTheme === 'light' || savedTheme === 'ocean' || savedTheme === 'dark') {
      themeMode = savedTheme;
    }
    const savedScaleIdx = parseInt(localStorage.getItem('olympiad_fscale_v1') || '1', 10);
    if (!Number.isNaN(savedScaleIdx) && savedScaleIdx >= 0 && savedScaleIdx < FONT_SCALES.length) {
      fontScaleIdx = savedScaleIdx;
    }
    const savedLayout = localStorage.getItem('olympiad_layout_v1');
    if (savedLayout === 'balanced' || savedLayout === 'viz-lg' || savedLayout === 'stack-xl') {
      layoutMode = savedLayout;
    }
  } catch (_) {}

  function saveSolved() {
    try { localStorage.setItem('olympiad_solved_v3', JSON.stringify(Array.from(solvedSet))); } catch (_) {}
  }

  function stopWalkthroughTimer() {
    if (walkthroughTimer) {
      clearInterval(walkthroughTimer);
      walkthroughTimer = null;
    }
    const autoBtn = document.getElementById('btn-viz-auto');
    if (autoBtn) autoBtn.textContent = '⏯ Tự chiếu chậm';
  }

  let recentRegionFilter = 'all';
  let recentGradeFilter = 'all';
  let domainFilter = 'all';
  let traditionFilter = 'all';
  let groupedStripMode = true;
  let libTradFilter = 'all';
  let libGradeFilter = 'all';
  let activeVizKey = null;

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

  function isTypeSolved(id) {
    return solvedSet.has(`${id}-1`) || solvedSet.has(`${id}-2`) || solvedSet.has(`${id}-3`) || solvedSet.has(`${id}-4`);
  }

  function solvedCountOfType(id) {
    return (solvedSet.has(`${id}-1`) ? 1 : 0)
      + (solvedSet.has(`${id}-2`) ? 1 : 0)
      + (solvedSet.has(`${id}-3`) ? 1 : 0)
      + (solvedSet.has(`${id}-4`) ? 1 : 0);
  }

  function starsStr(n) {
    return '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n));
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
      .replace(/\s+/g, ' ');
    // Convert decimal comma (e.g. 1,44 -> 1.44) without corrupting coordinate pairs like (6, 11)
    if (!out.includes('(') && /^\-?\d+,\d+$/.test(out)) {
      out = out.replace(',', '.');
    } else if (out.includes('(')) {
      out = out.replace(/\s*,\s*/g, ',');
    }
    return out;
  }

  function candidateNormForms(s) {
    const base = normalizeAns(s);
    const forms = new Set([base, stripViDiacritics(base)]);
    // Strip optional leading variable assignment like "n = 34", "x + y = 17", "k_min = 6", "đáp số: 12"
    const afterColon = base.replace(/^(đáp số|dap so|đs|ds|ans|answer)\s*[:=]\s*/i, '').trim();
    forms.add(afterColon);
    forms.add(stripViDiacritics(afterColon));
    if (afterColon.includes('=')) {
      const rhs = afterColon.split('=').pop().trim();
      if (rhs) {
        forms.add(normalizeAns(rhs));
        forms.add(stripViDiacritics(normalizeAns(rhs)));
      }
    }
    return Array.from(forms).filter(Boolean);
  }

  function parseSimpleFraction(s) {
    const clean = normalizeAns(s);
    const m = clean.match(/^(-?\d+)\/([1-9]\d*)$/);
    if (!m) return null;
    return { num: parseInt(m[1], 10), den: parseInt(m[2], 10), raw: clean };
  }

  function applyThemeClasses() {
    document.documentElement.classList.toggle('light', themeMode === 'light');
    document.documentElement.classList.toggle('ocean', themeMode === 'ocean');
    const btn = document.getElementById('btn-theme');
    if (btn) {
      const lblMap = {
        dark: '☀️ Sáng Sapphire',
        light: '🌊 Xanh Ocean',
        ocean: '🌌 Tối Aurora'
      };
      btn.textContent = lblMap[themeMode] || '☀️ Đổi giao diện';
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
    if (lbl) lbl.textContent = `${Math.round(sc * 100)}%`;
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
    }
    document.querySelectorAll('[data-lmode]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lmode') === layoutMode);
    });
    const wideBtn = document.getElementById('btn-viz-wide');
    if (wideBtn) {
      wideBtn.textContent = layoutMode === 'viz-lg' ? '⚖️ Về cân đối' : '↔ Hình lớn';
    }
  }

  window.setLayoutMode = function (mode) {
    layoutMode = mode;
    try { localStorage.setItem('olympiad_layout_v1', layoutMode); } catch (_) {}
    applyLayoutMode();
  };

  window.toggleQuickWideViz = function () {
    window.setLayoutMode(layoutMode === 'viz-lg' ? 'balanced' : 'viz-lg');
  };

  window.toggleVizCinema = function (force) {
    cinemaOpen = typeof force === 'boolean' ? force : !cinemaOpen;
    const card = document.getElementById('viz-studio-card');
    const bd = document.getElementById('cinema-backdrop');
    const btn = document.getElementById('btn-viz-cinema');
    if (card) card.classList.toggle('cinema-open', cinemaOpen);
    if (bd) bd.classList.toggle('hidden', !cinemaOpen);
    if (btn) btn.textContent = cinemaOpen ? '✕ Thu nhỏ (Esc)' : '⛶ Phóng cực đại';
  };

  window.toggleDisplayPopover = function (e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.toggle('hidden');
  };

  window.switchAppView = function (viewName) {
    const valid = ['studio', 'curriculum', 'vault', 'library'];
    activeAppView = valid.includes(viewName) ? viewName : 'studio';
    valid.forEach(v => {
      const el = document.getElementById(`view-${v}`);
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
      window.switchVaultSubTab(vaultSubTab);
    } else if (activeAppView === 'library') {
      renderLibraryPanel();
    }
  };

  window.switchVaultSubTab = function (tab) {
    vaultSubTab = tab === 'catalog' ? 'catalog' : 'recent';
    const recPanel = document.getElementById('recent-panel');
    const catPanel = document.getElementById('catalog-panel');
    const btnRec = document.getElementById('btn-vault-recent');
    const btnCat = document.getElementById('btn-vault-catalog');
    if (recPanel) recPanel.classList.toggle('hidden', vaultSubTab !== 'recent');
    if (catPanel) catPanel.classList.toggle('hidden', vaultSubTab !== 'catalog');
    if (btnRec) btnRec.classList.toggle('btn-primary', vaultSubTab === 'recent');
    if (btnCat) btnCat.classList.toggle('btn-primary', vaultSubTab === 'catalog');
    if (vaultSubTab === 'recent') {
      renderRecentVault();
    } else {
      renderCatalogTable();
    }
  };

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
        sumEl.textContent = `${prob.code} · Đề ${subExam}/4: ${prob.shortTitle} (đang thu gọn đề bài)`;
      }
    }
    if (btnCol) btnCol.textContent = problemCollapsed ? '▾ Hiện đề bài' : '▴ Thu gọn đề';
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
    if (searchQuery && gradeFilter !== 'all') {
      // Keep global instant search across all grades when typing, unless domain/tradition narrowed
      return problems;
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

    const domPills = [
      `<button type="button" class="tax-pill ${domainFilter === 'all' ? 'active' : ''}" onclick="setDomainFilter('all')">Tất cả <span class="tax-count">${baseAfterTrad.length}</span></button>`
    ].concat(domains.map(d => {
      const cnt = baseAfterTrad.filter(p => p.domain === d.key).length;
      if (cnt === 0 && domainFilter !== d.key) return '';
      return `<button type="button" class="tax-pill ${domainFilter === d.key ? 'active' : ''}" onclick="setDomainFilter('${d.key}')" title="${d.label}">${d.icon} ${d.short} <span class="tax-count">${cnt}</span></button>`;
    })).filter(Boolean).join('');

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
          <span class="tax-row-label">Trục:</span>
          ${domPills}
        </div>
        <div class="tax-row">
          <select class="tax-trad-select" aria-label="Lọc theo trường phái nguồn" onchange="setTraditionFilter(this.value)">
            ${tradOptions}
          </select>
          <button type="button" class="tax-pill" onclick="toggleGroupedStripMode()" title="Đổi cách trình bày">
            ${groupedStripMode ? '🗂️ Nhóm theo Trục' : '⚡ Lưới gọn'}
          </button>
          ${hasSubFilter ? `<button type="button" class="tax-pill" style="border-color:var(--rose);color:var(--rose);" onclick="resetTaxonomyFilters()">✕ Đặt lại</button>` : ''}
        </div>
      </div>
    `;
  }

  function countSolvedExamsInGrade(g) {
    let cnt = 0;
    problems.filter(p => p.grade === g).forEach(p => {
      if (solvedSet.has(`${p.id}-1`)) cnt++;
      if (solvedSet.has(`${p.id}-2`)) cnt++;
      if (solvedSet.has(`${p.id}-3`)) cnt++;
      if (solvedSet.has(`${p.id}-4`)) cnt++;
    });
    return cnt;
  }

  window.setGradeFilter = function (g) {
    gradeFilter = String(g);
    document.querySelectorAll('[data-gfilter]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
    });
    renderLevelBanner();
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
    if (gradeFilter === 'all') {
      banner.innerHTML = `
        <div style="font-size:15px;font-weight:800;">Toàn Bộ 4 Khối Lớp (Lớp 6 → Lớp 9) — ${problems.length} Chuyên Đề • ${grandTotal} Đề</div>
        <span class="badge badge-topic">Đã giải: ${solvedSet.size} / ${grandTotal} đề</span>
      `;
    } else {
      const g = parseInt(gradeFilter, 10);
      const gProbs = problems.filter(p => p.grade === g);
      const totalExamsG = countAllExams(gProbs);
      const doneExamsG = countSolvedExamsInGrade(g);
      banner.innerHTML = `
        <div style="font-size:15px;font-weight:800;">Lộ Trình Lớp ${g} — ${gProbs.length} Chuyên Đề (${totalExamsG} Đề) phân theo 6 Trục Chuyên Môn</div>
        <span class="badge badge-topic">Đã giải Lớp ${g}: ${doneExamsG} / ${totalExamsG} đề</span>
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
    document.querySelectorAll('[data-sgrade]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-sgrade') === String(prob.grade));
    });
    const sel = document.getElementById('studio-prob-select');
    if (sel) {
      const gProbs = problems.filter(p => p.grade === prob.grade);
      const groups = [];
      const byDom = {};
      gProbs.forEach(p => {
        const dk = p.domain || 'other';
        if (!byDom[dk]) {
          byDom[dk] = { label: `${p.domainIcon || '📘'} ${p.domainShort || 'Chuyên đề'}`, list: [] };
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
    const solvedTag = document.getElementById('studio-solved-tag');
    if (solvedTag) {
      const sc = solvedCountOfType(prob.id);
      solvedTag.textContent = sc > 0 ? `✓ Đã hoàn thành ${sc}/4 đề` : '4 mức đề lũy tiến';
    }
  }

  function renderChipHtml(p) {
    const active = p.id === currentId;
    const shortTopic = p.topic.replace(/^Dạng\s*\d+:\s*/i, '');
    const examPills = [1, 2, 3, 4].map(k => {
      const done = solvedSet.has(`${p.id}-${k}`);
      return `<button type="button" class="chip-exam-pill ${done ? 'done' : ''}" onclick="event.stopPropagation(); openProblemInStudio(${p.id}, ${k})">${done ? '✓ ' : ''}Đề ${k}</button>`;
    }).join('');
    return `
      <div class="prob-chip ${active ? 'active' : ''}" onclick="openProblemInStudio(${p.id}, 1)">
        <div>
          <div class="prob-chip-top">
            <span>${p.code} <span class="trad-flags" title="Trường phái xuất xứ">${tradFlagsOf(p)}</span></span>
            <span class="prob-chip-stars">${starsStr(p.stars)}</span>
          </div>
          <div class="prob-chip-title" title="${p.shortTitle}">${p.shortTitle}</div>
          <div style="font-size:12.3px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px;" title="${shortTopic}">
            ${shortTopic}
          </div>
        </div>
        <div class="chip-exam-row">${examPills}</div>
      </div>
    `;
  }

  function renderStrip() {
    renderTaxonomyBar();
    const strip = document.getElementById('problem-strip');
    const list = filteredProblems();
    if (list.length === 0) {
      strip.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 14px 18px; border-radius: 12px; background: var(--card-alt); border: 1px dashed var(--border-bright); font-size: 14px; color: var(--muted);">
          🔎 Không có chuyên đề nào khớp tổ hợp bộ lọc hiện tại${searchQuery ? ` (từ khóa <b>"${searchQuery}"</b>)` : ''}.
          <button type="button" class="btn stepper-btn" style="margin-left:10px;" onclick="document.getElementById('quick-search').value=''; resetTaxonomyFilters(); onQuickSearch('');">↺ Hiển thị lại toàn bộ</button>
        </div>
      `;
    } else if (!groupedStripMode) {
      strip.innerHTML = list.map(renderChipHtml).join('');
    } else {
      const groups = [];
      const byKey = {};
      list.forEach(p => {
        const gKey = `${gradeFilter === 'all' ? p.grade : ''}_${p.domain || 'other'}`;
        if (!byKey[gKey]) {
          byKey[gKey] = {
            title: `${gradeFilter === 'all' ? `Lớp ${p.grade} — ` : ''}${p.domainIcon || '📘'} ${p.domainLabel || 'Chuyên đề'}`,
            items: []
          };
          groups.push(byKey[gKey]);
        }
        byKey[gKey].items.push(p);
      });
      strip.innerHTML = groups.map(grp => `
        <div class="domain-group-header">
          <span>${grp.title}</span>
          <span class="domain-group-sub">${grp.items.length} chuyên đề • ${countAllExams(grp.items)} đề</span>
        </div>
        ${grp.items.map(renderChipHtml).join('')}
      `).join('');
    }

    const totalExams = countAllExams(problems);
    const progEl = document.getElementById('progress-pill');
    if (progEl) progEl.textContent = `✓ ${solvedSet.size} / ${totalExams}`;
    renderLevelBanner();
  }

  function mountCurrentExamVisualizer(prob) {
    const vizMountEl = document.getElementById('viz-mount');
    const nextKey = `${prob.id}-${subExam}`;
    if (activeVizKey !== nextKey || !vizMountEl || vizMountEl.children.length === 0) {
      activeVizKey = nextKey;
      window.mountVisualizer(prob.vizId, vizMountEl, subExam, prob);
    } else if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(0);
    }

    const vg = document.getElementById('viz-guide');
    if (vg) {
      if (subExam === 1 && prob.vizGuideHtml) {
        vg.classList.remove('hidden');
        vg.innerHTML = `🔬 <b>Gợi ý tự tương tác thêm trên hình:</b> ${prob.vizGuideHtml}`;
      } else if (subExam >= 2) {
        vg.classList.remove('hidden');
        vg.innerHTML = `🔬 <b>Mô hình tương tác trực tiếp của Đề ${subExam}/4:</b> Bấm <b>▶ Bước tiếp theo</b> để mở dần từng bước dựng hình khớp với thông số của bài biến đổi này, hoặc tự kéo thanh trượt / bấm nút thử nghiệm ngay trên đồ họa!`;
      } else {
        vg.classList.add('hidden');
      }
    }
  }

  window.selectProblem = function (id, examNum) {
    const prob = problems.find(p => p.id === id);
    if (!prob) return;
    stopWalkthroughTimer();
    currentId = id;
    subExam = examNum || 1;
    hintOpen = false;
    hintUnlocked = 1;
    activeSolIdx = 0;
    activeSolPane = 'idea';
    problemCollapsed = false;
    currentStage = 0; // Always start cleanly at Stage 0: Initial Problem Setup Figure without spoilers!

    if (gradeFilter !== 'all' && String(prob.grade) !== gradeFilter) {
      gradeFilter = String(prob.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
    }
    if (domainFilter !== 'all' && prob.domain !== domainFilter) {
      domainFilter = 'all';
    }
    if (traditionFilter !== 'all' && !(Array.isArray(prob.traditions) && prob.traditions.includes(traditionFilter))) {
      traditionFilter = 'all';
    }
    try {
      if (window.history && window.history.replaceState && location.protocol !== 'about:') {
        window.history.replaceState(null, '', `#bai-${id}`);
      }
    } catch (_) {}

    renderStrip();
    renderStudioContextBar(prob);
    mountCurrentExamVisualizer(prob);
    renderProblemContent(prob);
    syncStepperUI(prob);
  };

  window.switchSubExam = function (num) {
    stopWalkthroughTimer();
    subExam = num;
    hintOpen = false;
    hintUnlocked = 1;
    activeSolIdx = 0;
    activeSolPane = 'idea';
    problemCollapsed = false;
    currentStage = 0;
    const prob = problems.find(p => p.id === currentId);
    if (prob) {
      renderStudioContextBar(prob);
      mountCurrentExamVisualizer(prob);
      renderProblemContent(prob);
      syncStepperUI(prob);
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

  window.toggleFullOrResetSolutions = function () {
    stopWalkthroughTimer();
    if (currentStage < 4) {
      applyStage(4);
    } else {
      applyStage(0);
    }
  };

  // Keep alias for backward compatibility if called anywhere
  window.toggleShowSolutions = window.toggleFullOrResetSolutions;

  function syncSolutionSubPanes() {
    ['idea', 'proof', 'trap', 'variants'].forEach(k => {
      const pane = document.getElementById(`spane-${k}`);
      if (pane) pane.classList.toggle('hidden', k !== activeSolPane);
    });
    document.querySelectorAll('[data-spane]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-spane') === activeSolPane);
    });
  }

  window.setSolutionPane = function (paneName) {
    const valid = ['idea', 'proof', 'trap', 'variants'];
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

  function applyStage(st, forcedPane) {
    const clamped = Math.max(0, Math.min(4, st));
    currentStage = clamped;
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
    if (prob) {
      updateStageVisibility(prob);
      syncStepperUI(prob);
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
    if (autoBtn) autoBtn.textContent = '⏸ Dừng trình chiếu';
    // Calm, deliberate 3.6 seconds per step so student reads each visual layer comfortably!
    walkthroughTimer = setInterval(() => {
      if (currentStage < 4) {
        applyStage(currentStage + 1);
        if (currentStage >= 4) {
          stopWalkthroughTimer();
        }
      } else {
        stopWalkthroughTimer();
      }
    }, 3600);
  };

  function syncStepperUI(prob) {
    // 1. Right-pane stage pills
    const pillsEl = document.getElementById('viz-stage-pills');
    if (pillsEl) {
      pillsEl.innerHTML = STAGE_PILL_LABELS.map((lbl, idx) => {
        const cls = idx === currentStage ? 'stage-pill active' : (idx < currentStage ? 'stage-pill done' : 'stage-pill');
        return `<button type="button" class="${cls}" onclick="setWalkthroughStage(${idx})">${lbl}</button>`;
      }).join('');
    }

    // 1b. Animated progress track fill
    const progFill = document.getElementById('viz-progress-fill');
    if (progFill) {
      const pcts = [8, 28, 52, 76, 100];
      progFill.style.width = `${pcts[currentStage] || 8}%`;
    }

    // 2. Right-pane Prev / Next button states & dynamic label
    const prevVizBtn = document.getElementById('btn-viz-prev');
    const nextVizBtn = document.getElementById('btn-viz-next');
    if (prevVizBtn) {
      prevVizBtn.disabled = (currentStage <= 0);
      prevVizBtn.style.opacity = currentStage <= 0 ? '0.45' : '1';
    }
    if (nextVizBtn) {
      if (currentStage < 3) {
        nextVizBtn.textContent = `▶ Bước tiếp theo (${currentStage + 1}/4)`;
      } else if (currentStage === 3) {
        nextVizBtn.textContent = '🎯 Hiện Đáp án cuối (4/4)';
      } else {
        nextVizBtn.textContent = '↺ Xem lại từ Hình gốc (0/4)';
      }
    }

    // 3. Right-pane stage caption (per-variant when subExam >= 2, plus v15 ECAP extension fallback)
    const capEl = document.getElementById('viz-stage-caption');
    if (capEl && prob) {
      let arr = VIZ_STAGE_CAPTIONS[prob.vizId] || (window.VIZ_STAGE_CAPTIONS_EXT && window.VIZ_STAGE_CAPTIONS_EXT[prob.vizId]);
      if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
        const vMeta = window.VARIANT_STAGE_CAPTIONS[`${prob.id}-${subExam}`];
        if (vMeta && vMeta.caps) arr = vMeta.caps;
      }
      capEl.innerHTML = (arr && arr[currentStage])
        ? arr[currentStage]
        : `<b>Bước ${currentStage}/4:</b> Quan sát sự thay đổi tương ứng trên mô hình trực quan.`;
    }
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
      {
        num: 1,
        obj: prob,
        tagText: '📘 Mức 1/4 • Bài Mẫu Cốt Lõi',
        tagBg: 'var(--blue-soft)',
        tagColor: 'var(--blue)',
        title: prob.shortTitle + ' — ' + prob.exam,
        twist: 'Nền tảng phương pháp luận: Đầy đủ 3 cách giải độc lập, bẫy sai lầm, mở rộng Toán – Tin & mô hình gốc.',
        btnCls: 'btn'
      }
    ];
    if (prob.exam2) {
      tiers.push({
        num: 2,
        obj: prob.exam2,
        tagText: '🔥 Mức 2/4 • Bài Tương Tự & Biến Đổi',
        tagBg: 'var(--amber-soft)',
        tagColor: 'var(--amber)',
        title: prob.exam2.title,
        twist: prob.exam2.twistSummary || 'Biến đổi tham số và cấu trúc thực chiến từ Bài Mẫu.',
        btnCls: 'btn btn-amber'
      });
    }
    if (prob.exam3) {
      tiers.push({
        num: 3,
        obj: prob.exam3,
        tagText: '🏆 Mức 3/4 • Đề Thi Giải Trẻ 2024–2026',
        tagBg: 'var(--violet-soft)',
        tagColor: 'var(--violet)',
        title: prob.exam3.title,
        twist: prob.exam3.twistSummary || `Ứng dụng thực tế trong đề thi ${prob.exam3.exam}.`,
        btnCls: 'btn btn-recent'
      });
    }
    if (prob.exam4) {
      tiers.push({
        num: 4,
        obj: prob.exam4,
        tagText: '🔴 Mức 4/4 • Thử Thách Khó Hơn Cuối Dạng',
        tagBg: 'var(--rose-soft)',
        tagColor: 'var(--rose)',
        title: prob.exam4.title,
        twist: prob.exam4.twistSummary || 'Biến đổi sâu & nâng độ khó phân loại cuối chuyên đề.',
        btnCls: 'btn btn-rose'
      });
    }

    const cardsHtml = tiers.map(t => {
      const isActive = (subExam === t.num);
      const isDone = solvedSet.has(`${prob.id}-${t.num}`);
      return `
        <div class="variant-card ${isActive ? 'active-tier' : ''}">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
              <span class="variant-tier-tag" style="background:${t.tagBg};color:${t.tagColor};">${t.tagText}</span>
              ${isDone
                ? `<span class="badge badge-topic">✓ Đã giải đúng</span>`
                : (isActive ? `<span class="badge badge-grade">● Đang mở</span>` : '')}
            </div>
            <div class="variant-card-title">${t.title}</div>
            <div class="variant-twist-line" style="margin-top:7px;">
              <b>Điểm biến đổi:</b> ${t.twist}
            </div>
          </div>
          <div class="variant-card-actions">
            ${isActive
              ? `<span style="font-size:12px;font-weight:800;color:var(--primary);">👁️ Đang làm ở khung trên</span>
                 <button type="button" class="btn stepper-btn" onclick="openVariantAndScroll(${t.num}, 4)">📖 Xem lời giải &amp; đáp án</button>`
              : `<button type="button" class="btn btn-primary stepper-btn" onclick="openVariantAndScroll(${t.num}, 0)">✍️ Bấm vào làm &amp; Tương tác →</button>
                 <button type="button" class="btn stepper-btn" onclick="openVariantAndScroll(${t.num}, 4)">📖 Lời giải</button>`}
          </div>
        </div>
      `;
    }).join('');

    box.innerHTML = `
      <div class="variant-ladder-head">
        <div>
          <h3 class="variant-ladder-title">🧗 Bài Tập Tương Tự, Có Biến Đổi &amp; Thử Thách Khó Hơn Cùng Dạng (${prob.code})</h3>
          <div class="variant-ladder-sub">Mỗi bài biến đổi dưới đây đều có <b>ô tự chấm đáp số, lời giải chi tiết từng bước</b> và <b>mô hình đồ họa tương tác trực tiếp riêng</b> khi bấm vào làm!</div>
        </div>
        <span class="badge badge-topic"> Đã hoàn thành: ${solvedCountOfType(prob.id)} / ${tiers.length} mức</span>
      </div>
      <div class="variant-ladder-grid">${cardsHtml}</div>
    `;
  }

  function renderProblemContent(prob) {
    const e1Btn = document.getElementById('btn-exam-1');
    const e2Btn = document.getElementById('btn-exam-2');
    const e3Btn = document.getElementById('btn-exam-3');
    const e4Btn = document.getElementById('btn-exam-4');
    const d1Done = solvedSet.has(`${prob.id}-1`) ? ' ✓' : '';
    const d2Done = solvedSet.has(`${prob.id}-2`) ? ' ✓' : '';
    const d3Done = solvedSet.has(`${prob.id}-3`) ? ' ✓' : '';
    const d4Done = solvedSet.has(`${prob.id}-4`) ? ' ✓' : '';

    e1Btn.textContent = `Đề 1: Bài mẫu${d1Done}`;
    e1Btn.className = `hexam-tab ${subExam === 1 ? 'active' : ''}`;

    if (prob.exam2) {
      e2Btn.classList.remove('hidden');
      e2Btn.textContent = `Đề 2: Tương tự${d2Done}`;
      e2Btn.className = `hexam-tab ${subExam === 2 ? 'active' : ''}`;
    } else {
      e2Btn.classList.add('hidden');
    }

    if (e3Btn) {
      if (prob.exam3) {
        e3Btn.classList.remove('hidden');
        e3Btn.textContent = `Đề 3: Đề mới${d3Done}`;
        e3Btn.className = `hexam-tab ${subExam === 3 ? 'active' : ''}`;
      } else {
        e3Btn.classList.add('hidden');
      }
    }

    if (e4Btn) {
      if (prob.exam4) {
        e4Btn.classList.remove('hidden');
        e4Btn.textContent = `Đề 4: Thử thách${d4Done}`;
        e4Btn.className = `hexam-tab ${subExam === 4 ? 'active' : ''}`;
      } else {
        e4Btn.classList.add('hidden');
      }
    }

    syncProblemCollapseUI();

    const subObj = getSubExamObj(prob);
    const activeExamLabel = subObj ? subObj.exam : prob.exam;
    const starBoost = subExam === 4 ? 2 : (subObj ? 1 : 0);
    const diffStars = Math.min(5, prob.stars + starBoost);

    document.getElementById('p-badges').innerHTML = `
      <span class="meta-code-tag">${prob.code} · Đề ${subExam}/4</span>
      <span class="meta-sep">•</span>
      <span>${prob.domainShort || prob.topic} (${tradFlagsOf(prob)})</span>
      <span class="meta-sep">•</span>
      <span>${activeExamLabel}</span>
      <span class="meta-sep">•</span>
      <span class="meta-stars">${starsStr(diffStars)}</span>
    `;

    let cleanTitle = '';
    if (!subObj) {
      cleanTitle = prob.shortTitle || prob.title;
    } else {
      cleanTitle = String(subObj.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    }
    document.getElementById('p-title').textContent = cleanTitle;
    document.getElementById('p-statement').innerHTML = subObj ? subObj.statementHtml : prob.statementHtml;

    const inp = document.getElementById('ans-input');
    inp.value = '';
    const rawPh = (subObj ? subObj.answerPlaceholder : prob.answerPlaceholder) || 'Nhập đáp số của bạn...';
    inp.placeholder = rawPh.length > 34 ? 'Nhập đáp số rồi bấm Chấm bài...' : rawPh;

    const fb = document.getElementById('ans-feedback');
    fb.className = 'feedback-msg hidden';
    fb.textContent = '';

    const hb = document.getElementById('hint-box');
    hb.classList.toggle('hidden', !hintOpen);
    renderHintBox(prob);

    let vizHeadingText = prob.vizTitle;
    if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
      const vMeta = window.VARIANT_STAGE_CAPTIONS[`${prob.id}-${subExam}`];
      if (vMeta && vMeta.title) vizHeadingText = vMeta.title;
    }
    document.getElementById('viz-heading').textContent = vizHeadingText;
    document.getElementById('viz-code-badge').textContent = `· ${prob.code} · Đề ${subExam}/4`;

    const thinkEl = document.getElementById('thinking-box');
    const trapEl = document.getElementById('trap-box');
    const mindsetEl = document.getElementById('mindset-box');

    if (!subObj) {
      thinkEl.innerHTML = prob.thinkingHtml
        ? `<div class="thinking-title">🧭 Phân tích Ý tưởng &amp; Con đường tìm ra lời giải</div>${prob.thinkingHtml}`
        : `<div class="thinking-title">🧭 Gợi mở Ý tưởng cốt lõi</div>${prob.hintHtml}`;

      trapEl.innerHTML = prob.trapHtml;

      const ansHtml = `<span>🎯 ${prob.finalAnswerHtml}</span>`;
      const topAnsEl = document.getElementById('top-final-ans');
      if (topAnsEl) topAnsEl.innerHTML = ansHtml;
      document.getElementById('final-ans').innerHTML = ansHtml;

      mindsetEl.innerHTML = `
        <div class="mindset-title">🚀 Mở rộng Tư duy &amp; Bản chất Toán – Tin</div>
        ${prob.mindsetHtml || '<p style="margin:0;">Hãy chuyển sang tab <b>4. Bốn đề cùng dạng</b> hoặc thanh chọn Đề ở Khung 1 để luyện thêm các bài biến đổi tương ứng.</p>'}
      `;
    } else {
      const labelIdx = subExam === 4
        ? 'Đề 4 (Thử thách nâng cao)'
        : (subExam === 3 ? 'Đề 3 (Đề thi mới)' : 'Đề 2 (Bài tương tự & biến đổi)');
      const twistNote = subObj.twistSummary
        ? `<p style="margin:0 0 8px;"><b>🔄 Điểm biến đổi cốt lõi:</b> ${subObj.twistSummary}</p>`
        : `<p style="margin:0 0 8px;">Bài thi <b>${subObj.exam}</b> phát triển từ cấu trúc nền của <b>${prob.topic}</b>.</p>`;
      let strategyBody = '';
      if (subObj.thinkingHtml) {
        strategyBody = subObj.thinkingHtml;
      } else if (Array.isArray(subObj.hints) && subObj.hints.length >= 2) {
        strategyBody = `
          <ol>
            <li><b>Định hướng phá băng:</b> ${subObj.hints[0]}</li>
            <li><b>Chìa khóa biến đổi:</b> ${subObj.hints[1]}</li>
          </ol>
        `;
      } else {
        strategyBody = `<div style="font-size:14px;opacity:0.96;">${subObj.hintHtml || prob.hintHtml}</div>`;
      }

      thinkEl.innerHTML = `
        <div class="thinking-title">🧭 Phân Tích Tư Duy &amp; Chiến Lược — ${labelIdx}</div>
        ${twistNote}
        ${strategyBody}
      `;
      trapEl.innerHTML = subObj.altMethodAndTrapHtml || prob.trapHtml;
      const ansSubHtml = `<span>🎯 ${subObj.finalAnswerHtml}</span>`;
      const topAnsEl = document.getElementById('top-final-ans');
      if (topAnsEl) topAnsEl.innerHTML = ansSubHtml;
      document.getElementById('final-ans').innerHTML = ansSubHtml;
      mindsetEl.innerHTML = `
        <div class="mindset-title">🔄 Liên Hệ Phương Pháp Trong Chuyên Đề</div>
        ${twistNote}
        <p style="margin:0;">Bạn có thể bấm sang ngăn <b>4. Bốn đề cùng dạng</b> để đối chiếu sự thay đổi cấu trúc giữa 4 mức độ.</p>
      `;
    }

    renderVariantLadder(prob);
    updateStageVisibility(prob);

    // Top Context Bar Prev/Next Archetype Navigation
    const idx = problems.findIndex(p => p.id === prob.id);
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    prevBtn.disabled = (idx <= 0);
    prevBtn.style.opacity = idx <= 0 ? '0.4' : '1';
    nextBtn.disabled = (idx >= problems.length - 1);
    nextBtn.style.opacity = idx >= problems.length - 1 ? '0.4' : '1';

    if (idx < problems.length - 1) {
      const nxt = problems[idx + 1];
      nextBtn.textContent = (nxt.grade !== prob.grade)
        ? `Sang Lớp ${nxt.grade} →`
        : `CĐ tiếp →`;
    } else {
      nextBtn.textContent = 'CĐ cuối';
    }
  }

  function updateStageVisibility(prob) {
    const subObj = getSubExamObj(prob);
    const togBtn = document.getElementById('btn-toggle-sol');
    if (togBtn) {
      togBtn.textContent = currentStage < 4 ? 'Lời giải' : 'Ẩn lời giải';
    }

    const stageLabels = [
      '· Đang ẩn',
      '· Bước 1/4: Ý tưởng',
      '· Bước 2/4: Lời giải',
      '· Bước 3/4: Đa cách & Bẫy',
      '· Bước 4/4: Hoàn chỉnh'
    ];
    const indEl = document.getElementById('sol-stage-indicator');
    if (indEl) indEl.textContent = stageLabels[currentStage] || '';

    const lockedBox = document.getElementById('sol-locked-placeholder');
    const fullWrap = document.getElementById('full-solution-wrap');
    const botAns = document.getElementById('final-ans');

    if (currentStage === 0) {
      if (lockedBox) lockedBox.classList.remove('hidden');
      fullWrap.classList.add('hidden');
    } else {
      if (lockedBox) lockedBox.classList.add('hidden');
      fullWrap.classList.remove('hidden');
      botAns.classList.toggle('hidden', currentStage < 4);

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
        <span>Tiến trình mở bài giải: <b>Bước ${currentStage}/4</b></span>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          ${currentStage > 0 ? `<button type="button" class="btn stepper-btn" onclick="stepWalkthrough(-1)">◀ Bước trước</button>` : ''}
          ${currentStage < 4
            ? `<button type="button" class="btn btn-primary stepper-btn" onclick="stepWalkthrough(1)">▶ Mở bước tiếp (${currentStage + 1}/4)</button>
               <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(4)">📖 Mở hết</button>`
            : `<button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(0)">↺ Thu gọn lời giải</button>`}
        </div>
      `;
    }
  }

  function renderE1Solutions(prob, firstWayOnly) {
    const heading = document.getElementById('sol-section-heading');
    const tabsEl = document.getElementById('sol-tabs');

    if (firstWayOnly) {
      if (heading) heading.textContent = 'Lời giải cốt lõi';
      tabsEl.innerHTML = `<span class="badge badge-topic">Cách 1 / ${prob.solutions.length}</span>`;
      const s0 = prob.solutions[0];
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card step-reveal-anim">
          <h4 class="sol-card-title">
            <span>${s0.tab} — ${s0.title}</span>
          </h4>
          <div>${s0.bodyHtml}</div>
        </div>
      `;
      return;
    }

    if (heading) heading.textContent = 'Phương pháp giải:';
    const safeIdx = (typeof activeSolIdx === 'number' && prob.solutions[activeSolIdx])
      ? activeSolIdx
      : (activeSolIdx === 'all' ? 'all' : 0);

    let tHtml = prob.solutions.map((s, idx) => {
      const hasStar = /★/.test(s.tab) ? ' ★' : '';
      return `
        <button class="sol-tab ${safeIdx === idx ? 'active' : ''}" onclick="setSolTab(${idx})" title="${String(s.tab || '').replace(/"/g, '&quot;')}">
          Cách ${idx + 1}${hasStar}
        </button>
      `;
    }).join('');
    tHtml += `
      <button class="sol-tab ${safeIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">
        Xem gộp (${prob.solutions.length})
      </button>
    `;
    tabsEl.innerHTML = tHtml;

    const list = safeIdx === 'all'
      ? prob.solutions.map((s, idx) => ({ s, idx }))
      : [{ s: prob.solutions[safeIdx], idx: safeIdx }];

    document.getElementById('sol-body').innerHTML = list.map(({ s }) => `
      <div class="sol-card">
        <h4 class="sol-card-title">
          <span>${s.tab} — ${s.title}</span>
        </h4>
        <div>${s.bodyHtml}</div>
      </div>
    `).join('');
  }

  function renderVariantSolutions(prob, subObj, firstWayOnly) {
    const heading = document.getElementById('sol-section-heading');
    const tabsEl = document.getElementById('sol-tabs');
    const dLabel = subExam === 4
      ? `Đề 4 (${subObj.exam})`
      : (subExam === 3 ? `Đề 3 (${subObj.exam})` : `Đề 2 (${subObj.exam})`);

    if (!subObj.secondWayHtml) {
      if (heading) heading.textContent = `Lời giải chi tiết — ${dLabel}`;
      tabsEl.innerHTML = '';
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card step-reveal-anim">
          <h4 class="sol-card-title">Trình bày từng bước — ${subObj.exam}</h4>
          <div>${subObj.solutionHtml}</div>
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
      if (heading) heading.textContent = 'Lời giải cốt lõi:';
      tabsEl.innerHTML = `<span class="badge badge-topic">Cách 1 / 2</span>`;
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card step-reveal-anim">
          <h4 class="sol-card-title"><span>${vWays[0].tab} — ${vWays[0].title}</span></h4>
          <div>${vWays[0].bodyHtml}</div>
        </div>
      `;
      return;
    }

    if (heading) heading.textContent = 'Phương pháp giải:';
    const safeIdx = (activeSolIdx === 0 || activeSolIdx === 1) ? activeSolIdx : (activeSolIdx === 'all' ? 'all' : 0);
    tabsEl.innerHTML = `
      <button class="sol-tab ${safeIdx === 0 ? 'active' : ''}" onclick="setSolTab(0)">${vWays[0].shortTab}</button>
      <button class="sol-tab ${safeIdx === 1 ? 'active' : ''}" onclick="setSolTab(1)">${vWays[1].shortTab}</button>
      <button class="sol-tab ${safeIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">Xem gộp (2)</button>
    `;
    const list = safeIdx === 'all' ? vWays : [vWays[safeIdx]];
    document.getElementById('sol-body').innerHTML = list.map(s => `
      <div class="sol-card">
        <h4 class="sol-card-title"><span>${s.tab} — ${s.title}</span></h4>
        <div>${s.bodyHtml}</div>
      </div>
    `).join('');
  }

  window.setSolTab = function (idx) {
    activeSolIdx = idx;
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    if (!subObj) {
      renderE1Solutions(prob, false);
    } else {
      renderVariantSolutions(prob, subObj, false);
    }
  };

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
      { icon: '💡', short: 'Tầng 1: Định hướng', full: 'Tầng 1/3 — Định hướng góc nhìn (Gợi mở nhẹ, chưa lộ chìa khóa)' },
      { icon: '🔑', short: 'Tầng 2: Chìa khóa', full: 'Tầng 2/3 — Chìa khóa biến đổi / Bất biến cốt lõi' },
      { icon: '🧭', short: 'Tầng 3: Phép tính chốt', full: 'Tầng 3/3 — Thiết lập phép tính chốt tới đáp số' }
    ];
    const maxT = hints.length;
    const curU = Math.max(1, Math.min(maxT, hintUnlocked));

    const tabsHtml = hints.map((_, i) => {
      const tNum = i + 1;
      const meta = tierMeta[i] || { icon: '💡', short: `Tầng ${tNum}` };
      const isActive = tNum === curU;
      const isUnlocked = tNum <= curU;
      const lockIcon = isUnlocked ? meta.icon : '🔒';
      const cls = `hint-tier-btn ${isActive ? 'active' : (isUnlocked ? 'unlocked' : '')}`;
      return `<button type="button" class="${cls}" onclick="unlockHintTier(${tNum})">${lockIcon} ${meta.short}</button>`;
    }).join('');

    const cardsHtml = hints.slice(0, curU).map((hText, i) => {
      const meta = tierMeta[i] || { icon: '💡', full: `Gợi ý tầng ${i + 1}` };
      return `
        <div class="hint-step-card step-reveal-anim">
          <div class="hint-step-label">${meta.icon} ${meta.full}</div>
          <div>${hText}</div>
        </div>
      `;
    }).join('');

    const footerHtml = curU < maxT
      ? `
        <span style="font-size:12.5px;color:var(--muted);">Hãy tự nháp thử với gợi ý trên trước; nếu vẫn bí mới bấm mở tầng tiếp theo nhé!</span>
        <button type="button" class="btn btn-amber stepper-btn" onclick="unlockNextHint()">🔓 Mở tiếp Gợi ý Tầng ${curU + 1}/${maxT} →</button>
      `
      : `
        <span style="font-size:12.5px;font-weight:700;color:var(--fg);">✨ Đã mở đủ ${maxT}/${maxT} tầng gợi ý! Hãy nhập đáp số vào ô trên để hệ thống chấm ngay.</span>
      `;

    hb.innerHTML = `
      <div class="hint-header">
        <span class="hint-header-title">💡 HỆ THỐNG GỢI Ý SOCRATIC TỪNG TẦNG — ĐỀ ${subExam}/4</span>
        <span style="font-size:12.5px;font-weight:700;color:var(--muted);">Đã mở: ${curU} / ${maxT} tầng</span>
      </div>
      <div class="hint-tier-tabs">${tabsHtml}</div>
      <div class="hint-tier-list">${cardsHtml}</div>
      <div class="hint-footer">${footerHtml}</div>
    `;
  }

  window.unlockHintTier = function (tierNum) {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    hintOpen = true;
    hintUnlocked = Math.max(1, tierNum);
    document.getElementById('hint-box').classList.remove('hidden');
    renderHintBox(prob);
  };

  window.unlockNextHint = function () {
    window.unlockHintTier(hintUnlocked + 1);
  };

  window.toggleHint = function () {
    hintOpen = !hintOpen;
    const prob = problems.find(p => p.id === currentId);
    document.getElementById('hint-box').classList.toggle('hidden', !hintOpen);
    if (prob) renderHintBox(prob);
  };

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
                <div style="font-size:11.5px;font-weight:850;color:var(--primary);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.03em;">${b.badge}</div>
                <div style="font-size:15.5px;font-weight:850;color:var(--fg);line-height:1.35;">${b.title}</div>
                <div style="font-size:12.2px;font-weight:700;color:var(--blue);margin-top:3px;">Tác giả / Nguồn: ${b.authors}</div>
                <div style="font-size:12.5px;color:var(--fg);margin-top:8px;line-height:1.52;"><b>Trọng tâm:</b> ${b.focus}</div>
                <div style="font-size:12.3px;color:var(--muted);margin-top:5px;line-height:1.52;"><b>Giá trị sư phạm:</b> ${b.whyGreat}</div>
              </div>
              <div style="margin-top:4px;padding-top:10px;border-top:1px solid var(--border);">
                <div style="font-size:11.3px;font-weight:800;color:var(--muted);margin-bottom:6px;">Chuyên đề thực hành tương ứng:</div>
                <div style="display:flex;flex-direction:column;gap:5px;">${sampleBtns}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.toggleLibrary = function () {
    if (activeAppView !== 'library') {
      window.switchAppView('library');
    } else {
      window.switchAppView('studio');
    }
  };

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

    const regionTagMap = {
      us: 'Bắc Mỹ',
      ru_eu: 'Nga & Âu',
      asia: 'Châu Á',
      cs_intl: 'Tin học',
      vn: 'Chuyên VN'
    };
    const regionTag = (r) => regionTagMap[r] || 'Quốc tế';
    const rows = filtered.map(it => `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:8px 9px;font-weight:750;white-space:nowrap;">Lớp ${it.grade} <span style="color:var(--muted);font-weight:600;">(${it.code.split('•')[1] ? it.code.split('•')[1].trim() : it.code})</span></td>
        <td style="padding:8px 9px;white-space:nowrap;"><span class="cat-tier-tag">${regionTag(it.region)}</span> <span style="font-size:12.2px;color:var(--muted);font-weight:650;">${it.contest}</span></td>
        <td style="padding:8px 9px;font-weight:700;color:var(--fg);">${String(it.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '')}</td>
        <td style="padding:8px 9px;white-space:nowrap;">
          <button type="button" class="btn btn-primary stepper-btn" onclick="jumpFromRecent(${it.id}, ${it.examNum}, 0)">Mở bài</button>
          <button type="button" class="btn stepper-btn" onclick="jumpFromRecent(${it.id}, ${it.examNum}, 4)">Đáp án</button>
        </td>
      </tr>
    `).join('');

    const atlas = (window.US_INTL_CONTEST_GUIDE || []).map(g => {
      const sp = problems.find(x => x.id === g.sampleId);
      const spCode = sp ? `${sp.code}: ${sp.shortTitle}` : `Chuyên đề #${g.sampleId}`;
      return `
      <div style="padding:13px 15px;border-radius:12px;background:var(--card-alt);border:1px solid var(--border);display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:11.3px;font-weight:850;color:var(--primary);text-transform:uppercase;letter-spacing:0.03em;">${g.region} • ${g.ages}</div>
          <div style="font-size:14.2px;font-weight:850;color:var(--fg);margin:4px 0 6px;line-height:1.35;">${g.name}</div>
          <div style="font-size:12.2px;color:var(--muted);line-height:1.48;"><b>Thể thức:</b> ${g.format}</div>
          <div style="font-size:12.2px;color:var(--fg);line-height:1.48;margin-top:4px;"><b>Đặc trưng:</b> ${g.signature}</div>
        </div>
        <button type="button" class="btn-calm-link" onclick="jumpFromRecent(${g.sampleId}, ${g.sampleExam}, 0)">
          <span><b>Tiêu biểu:</b> ${spCode}</span>
          <span class="btn-calm-arrow">→</span>
        </button>
      </div>
    `;
    }).join('');

    document.getElementById('recent-body').innerHTML = `
      ${atlas ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px;margin-bottom:18px;">${atlas}</div>` : ''}
      <div style="font-size:13px;color:var(--fg);font-weight:800;margin-bottom:8px;padding-top:10px;border-top:1px solid var(--border);">Danh sách ${filtered.length} đề thi thực hành khớp bộ lọc</div>
      <table style="width:100%;border-collapse:collapse;font-size:12.8px;text-align:left;">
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

  window.toggleRecentContests = function () {
    if (activeAppView === 'vault' && vaultSubTab === 'recent') {
      window.switchAppView('studio');
    } else {
      vaultSubTab = 'recent';
      window.switchAppView('vault');
    }
  };

  window.setRecentFilter = function (reg, grd) {
    recentRegionFilter = reg;
    recentGradeFilter = grd;
    renderRecentVault();
  };

  window.jumpFromRecent = function (id, examNum, targetStage) {
    selectProblem(id, examNum);
    window.switchAppView('studio');
    if (targetStage > 0) applyStage(targetStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.setCatalogGradeFilter = function (g) {
    catalogGradeFilter = String(g || 'all');
    renderCatalogTable();
  };

  window.onCatalogSearch = function (val) {
    catalogSearchQuery = String(val || '').trim().toLowerCase();
    renderCatalogTable();
  };

  function shortCatTitle(t) {
    return String(t || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '');
  }

  function renderCatalogTable() {
    const cfEl = document.getElementById('catalog-filters');
    if (cfEl) {
      const gOpts = [
        { k: 'all', lbl: 'Tất cả (256 đề)' },
        { k: '6', lbl: 'Lớp 6 (64)' },
        { k: '7', lbl: 'Lớp 7 (64)' },
        { k: '8', lbl: 'Lớp 8 (64)' },
        { k: '9', lbl: 'Lớp 9 (64)' }
      ];
      cfEl.innerHTML =
        `<div class="mini-grade-pills">` +
        gOpts.map(o => `<button type="button" class="mini-gpill ${catalogGradeFilter === o.k ? 'active' : ''}" onclick="setCatalogGradeFilter('${o.k}')">${o.lbl}</button>`).join('') +
        `</div>` +
        `<input type="search" class="search-input" style="max-width:240px;padding:6px 12px;" placeholder="Tìm nhanh trong mục lục..." value="${catalogSearchQuery.replace(/"/g, '&quot;')}" oninput="onCatalogSearch(this.value)" />`;
    }

    const catList = problems.filter(p => {
      if (catalogGradeFilter !== 'all' && String(p.grade) !== catalogGradeFilter) return false;
      if (!catalogSearchQuery) return true;
      const hay = [
        p.code, p.shortTitle, p.exam, p.finalAnswerHtml,
        p.exam2 && p.exam2.title, p.exam2 && p.exam2.finalAnswerHtml,
        p.exam3 && p.exam3.title, p.exam3 && p.exam3.finalAnswerHtml,
        p.exam4 && p.exam4.title, p.exam4 && p.exam4.finalAnswerHtml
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
          <tr style="background:var(--card-alt);border-top:1.5px solid var(--border-bright);border-bottom:1px solid var(--border);">
            <td colspan="5" style="padding:8px 10px;font-weight:850;font-size:12.8px;color:var(--primary);">${secKey}</td>
          </tr>
        `;
      }
      return headerRow + `
        <tr style="border-bottom:1px solid var(--border);vertical-align:top;">
          <td style="padding:9px 8px;font-weight:800;white-space:nowrap;color:var(--blue);">
            ${p.code}
            <div style="font-size:10.8px;font-weight:650;color:var(--muted);margin-top:2px;">${tradFlagsOf(p)}</div>
          </td>
          <td style="padding:9px 8px;">
            <button type="button" class="cat-exam-btn" onclick="jumpFromCatalog(${p.id}, 1)">
              <span class="cat-tier-tag">Đề 1</span>${p.shortTitle}
            </button>
            <div class="cat-ans-line">${p.finalAnswerHtml}</div>
          </td>
          <td style="padding:9px 8px;">
            ${p.exam2 ? `
              <button type="button" class="cat-exam-btn" onclick="jumpFromCatalog(${p.id}, 2)">
                <span class="cat-tier-tag">Đề 2</span>${shortCatTitle(p.exam2.title)}
              </button>
              <div class="cat-ans-line">${p.exam2.finalAnswerHtml}</div>
            ` : '—'}
          </td>
          <td style="padding:9px 8px;">
            ${p.exam3 ? `
              <button type="button" class="cat-exam-btn" onclick="jumpFromCatalog(${p.id}, 3)">
                <span class="cat-tier-tag">Đề 3</span>${shortCatTitle(p.exam3.title)}
              </button>
              <div class="cat-ans-line">${p.exam3.finalAnswerHtml}</div>
            ` : '—'}
          </td>
          <td style="padding:9px 8px;">
            ${p.exam4 ? `
              <button type="button" class="cat-exam-btn" onclick="jumpFromCatalog(${p.id}, 4)">
                <span class="cat-tier-tag">Đề 4</span>${shortCatTitle(p.exam4.title)}
              </button>
              <div class="cat-ans-line">${p.exam4.finalAnswerHtml}</div>
            ` : '—'}
          </td>
        </tr>
      `;
    }).join('');
    const bodyEl = document.getElementById('catalog-body');
    if (bodyEl) {
      bodyEl.innerHTML = `
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);color:var(--muted);">
              <th style="padding:8px;">Mã CĐ</th>
              <th style="padding:8px;">Đề 1 • Bài Mẫu (3 Cách)</th>
              <th style="padding:8px;">Đề 2 • Biến Đổi Tương Tự</th>
              <th style="padding:8px;">Đề 3 • Đề Thi Mới</th>
              <th style="padding:8px;">Đề 4 • Thử Thách</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }
  }

  window.toggleCatalog = function () {
    if (activeAppView === 'vault' && vaultSubTab === 'catalog') {
      window.switchAppView('studio');
    } else {
      vaultSubTab = 'catalog';
      window.switchAppView('vault');
    }
  };

  window.jumpFromCatalog = function (id, examNum) {
    selectProblem(id, examNum);
    window.switchAppView('studio');
    applyStage(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.checkUserAnswer = function () {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    const accepted = subObj ? subObj.acceptedAnswers : prob.acceptedAnswers;

    const rawInputStr = String(document.getElementById('ans-input').value || '').trim();
    const raw = normalizeAns(rawInputStr);
    const fb = document.getElementById('ans-feedback');
    if (!raw) {
      fb.className = 'feedback-msg';
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = 'Hãy nhập đáp số của em vào ô trước khi bấm kiểm tra nhé!';
      return;
    }

    const userForms = candidateNormForms(rawInputStr);
    const acceptedForms = new Set();
    accepted.forEach(a => candidateNormForms(a).forEach(f => acceptedForms.add(f)));

    const ok = userForms.some(uf => acceptedForms.has(uf));
    fb.className = 'feedback-msg';
    if (ok) {
      stopWalkthroughTimer();
      solvedSet.add(`${prob.id}-${subExam}`);
      saveSolved();
      currentStage = 4;
      activeSolPane = 'proof';
      if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
        window.VIZ_ACTIVE_SET_STAGE(4);
      }
      renderStrip();
      renderStudioContextBar(prob);
      renderProblemContent(prob);
      syncStepperUI(prob);
      const fbNew = document.getElementById('ans-feedback');
      fbNew.className = 'feedback-msg celebrate-pop';
      fbNew.style.background = 'var(--primary-soft)';
      fbNew.style.color = 'var(--primary)';
      fbNew.textContent = '🎉 Chính xác tuyệt đối! Toàn bộ 4/4 bước lời giải, đa góc tiếp cận và hình đáp án cuối đã được mở khóa để em đối chiếu!';
      return;
    }

    // Smart coaching check: did the student enter an equal but unsimplified fraction (e.g. 22/64 for 11/32)?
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

    if (unsimplifiedMatch) {
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = `💡 Giá trị phân số "${unsimplifiedMatch.raw}" của em ĐÃ ĐÚNG rồi, nhưng chưa tối giản! Trong các kỳ thi AMC / MATHCOUNTS / Chuyên Toán cần rút gọn tử và mẫu về phân số tối giản — em rút gọn rồi bấm chấm lại nhé!`;
    } else {
      fb.style.background = 'var(--rose-soft)';
      fb.style.color = 'var(--rose)';
      fb.textContent = 'Chưa chính xác! Hãy bấm "💡 Gợi ý Socratic (3 tầng)" để xem gợi mở từng nấc, hoặc bấm "▶ Bước tiếp theo" để dò từng bước hình vẽ nhé!';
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

  function bootApp() {
    applyThemeClasses();
    applyFontScale();
    applyLayoutMode();

    const ansInp = document.getElementById('ans-input');
    if (ansInp) {
      ansInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') window.checkUserAnswer();
      });
    }

    document.addEventListener('click', () => {
      const pop = document.getElementById('display-popover');
      if (pop && !pop.classList.contains('hidden')) {
        pop.classList.add('hidden');
      }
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
    const found = problems.find(p => p.id === hashId);
    if (found) {
      gradeFilter = String(found.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(found.id, 1);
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
