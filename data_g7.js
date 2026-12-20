/* ==========================================================================
   CẤP ĐỘ LỚP 7 — 6 DẠNG BÀI TOÁN OLYMPIAD ĐIỂN HÌNH (AMC 8, MATHCOUNTS, HSG 7)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.DATA_GRADE_7 = [
    // L7 - DẠNG 1
    {
      id: 201,
      code: 'L7 • Dạng 1',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 2,
      exam: 'MOEMS-M & AMC 8',
      topic: 'Dạng 1: Nguyên lý Dirichlet (Chuồng bồ câu)',
      shortTitle: 'Ngăn Tủ Tất Trong Bóng Tối',
      title: 'Lớp 7 – Dạng 1 (Dirichlet): Tư Duy Trường Hợp Xấu Nhất & Chuồng Bồ Câu',
      vizId: 'g7_pigeonhole',
      vizTitle: 'Mô Hình 3 Chuồng Màu & Kịch Bản Kẻ Đối Kháng Xấu Nhất',
      statementHtml: `
        <p>Trong một ngăn tủ tối có để lẫn lộn <b>10 chiếc tất Đỏ</b>, <b>14 chiếc tất Xanh</b> và <b>18 chiếc tất Đen</b> (các chiếc tất cùng màu hoàn toàn giống nhau).</p>
        <p><b>Câu hỏi:</b> Không nhìn vào tủ, cần lấy ra <b>ít nhất bao nhiêu chiếc tất</b> để chắc chắn <code>100%</code> trong số lấy ra có <b>ít nhất 6 chiếc tất cùng một màu</b> (tức 3 đôi cùng màu)?</p>
      `,
      answerPlaceholder: 'Nhập số chiếc tất ít nhất cần lấy...',
      acceptedAnswers: ['16', '16 chiec', '16 chiếc'],
      hintHtml: `<b>Gợi ý Socratic:</b> Hãy tưởng tượng có một "kẻ phá bĩnh" ngồi trong tủ cố tình đưa tất cho bạn sao cho bạn lấy được nhiều chiếc nhất mà <i>vẫn chưa màu nào chạm mốc 6 chiếc</i>! Tối đa kẻ đó trì hoãn bạn được bao nhiêu chiếc?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy khi có một màu bị ít hơn k − 1</div>Ở bài này cả 3 màu đều có ≥ 10 chiếc nên xấu nhất là <code>5 + 5 + 5 = 15</code>. Nhưng nếu màu Đỏ chỉ có <code>3</code> chiếc thì xấu nhất chỉ lấy hết <code>3 + 5 + 5 = 13</code> rồi chiếc thứ <code>14</code> đã thắng!`,
      finalAnswerHtml: `Đáp số: <b>16 chiếc tất</b> (Trường hợp xấu nhất lấy <code>5 Đỏ + 5 Xanh + 5 Đen = 15</code> chiếc, chiếc thứ 16 chắc chắn chốt đủ 6 chiếc một màu).`,
      solutions: [
        {
          tab: 'Cách 1: Kịch bản xấu nhất ★',
          title: 'Tư duy Trò chơi Đối kháng (Adversarial Worst-Case)',
          bodyHtml: `
            <p>Để trì hoãn việc xuất hiện <code>6</code> chiếc cùng màu lâu nhất có thể, trường hợp xấu nhất là ta bốc chạm ngưỡng sát nút (<code>5</code> chiếc) ở <b>tất cả 3 màu</b>:</p>
            <div class="math-block">N<sub>xấu nhất</sub> = 5 (Đỏ) + 5 (Xanh) + 5 (Đen) = 15 chiếc</div>
            <p>Khi bốc thêm <b>chiếc thứ 16</b>, vì chỉ có 3 màu nên nó bắt buộc rơi vào một trong ba nhóm 5 chiếc ở trên, nâng nhóm đó lên <b>6 chiếc cùng màu</b>!</p>
          `
        },
        {
          tab: 'Cách 2: Nguyên lý Dirichlet',
          title: 'Phát biểu chuẩn Chuồng và Thỏ trong bài thi tự luận HSG',
          bodyHtml: `
            <p>Xem <code>3</code> màu là <code>3</code> chuồng. Nếu lấy <code>16</code> chiếc tất xếp vào <code>3</code> chuồng, giả sử phản chứng mỗi chuồng có nhiều nhất <code>5</code> chiếc thì tổng số tất tối đa chỉ là <code>3 × 5 = 15 &lt; 16</code> (mâu thuẫn!). Vậy tồn tại ít nhất một chuồng chứa <code>≥ 6</code> chiếc tất.</p>
          `
        },
        {
          tab: 'Cách 3: Khác biệt "3 đôi cùng màu" vs "3 đôi bất kỳ"',
          title: 'Phân biệt hai câu hỏi cực hay bị nhầm trong đề AMC 8',
          bodyHtml: `
            <ul>
              <li><b>"3 đôi cùng một màu" (6 chiếc cùng màu):</b> Cần <code>5×3 + 1 =</code> <b>16 chiếc</b>.</li>
              <li><b>"3 đôi bất kỳ" (có thể khác màu nhau):</b> Mỗi khi đủ 2 chiếc cùng màu là tạo được 1 đôi, tối đa dư lại 3 chiếc lẻ ở 3 màu ⇒ Xấu nhất chỉ giữ được 2 đôi (4 chiếc) + 3 chiếc lẻ = 7 chiếc; chiếc thứ <b>8</b> đã chắc chắn tạo đủ 3 đôi!</li>
            </ul>
          `
        }
      ]
    },

    // L7 - DẠNG 2
    {
      id: 202,
      code: 'L7 • Dạng 2',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 2,
      exam: 'AMC 8 Câu 25 & MOEMS',
      topic: 'Dạng 2: Tổ hợp Đường đi & Phần bù',
      shortTitle: 'Lộ Trình Phố Có Công Trường',
      title: 'Lớp 7 – Dạng 2 (Tổ hợp lưới): Đếm Lộ Trình Ngắn Nhất Có Điểm Chặn',
      vizId: 'g7_gridpaths',
      vizTitle: 'Mô Hình Lưới Tổ Hợp 6×4 & Lan Truyền Quy Hoạch Động',
      statementHtml: `
        <p>Bản đồ đường phố từ Nhà <code>A(0,0)</code> tới Trường <code>B(6,4)</code> là lưới <code>6 × 4</code>. Mỗi bước chỉ đi sang <b>Đông (E)</b> hoặc lên <b>Bắc (N)</b> để đường đi ngắn nhất (10 đoạn). Ngã tư <b>X(3,2)</b> bị rào chắn không thể đi qua.</p>
        <p><b>Câu hỏi:</b> Có tất cả bao nhiêu lộ trình ngắn nhất từ <code>A</code> tới <code>B</code> tránh được <code>X(3,2)</code>?</p>
      `,
      answerPlaceholder: 'Nhập số lộ trình hợp lệ...',
      acceptedAnswers: ['110', '110 duong'],
      hintHtml: `<b>Gợi ý Socratic:</b> Đếm tổng số lộ trình khi đường thông suốt bằng tổ hợp ${binom('10','4')}, rồi trừ đi số lộ trình đi xuyên qua <code>X(3,2)</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy cộng thay vì nhân hai chặng</div>Số đường từ <code>A → X</code> (10 cách) và từ <code>X → B</code> (10 cách) là hai công đoạn nối tiếp nên phải <b>nhân</b> <code>10 × 10 = 100</code>!`,
      finalAnswerHtml: `Đáp số: <b>110 lộ trình</b> (<code>210 − 10 × 10 = 110</code>).`,
      solutions: [
        {
          tab: 'Cách 1: Tổ hợp phần bù ★',
          title: 'Mã hóa chuỗi 6E–4N và trừ nhánh đi qua công trường',
          bodyHtml: `
            <p>Tổng lộ trình không chặn: <span class="m-inline">${binom('10','4')} = 210</span>. Số lộ trình đi qua <code>X(3,2)</code> gồm chặng <code>A→X</code> (<span class="m-inline">${binom('5','2')} = 10</span>) nhân chặng <code>X→B</code> (<span class="m-inline">${binom('5','2')} = 10</span>) bằng <code>100</code>. Hợp lệ: <code>210 − 100 =</code> <b>110</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Cộng trên đỉnh lưới',
          title: 'Quy tắc Pascal dp[x][y] = dp[x−1][y] + dp[x][y−1]',
          bodyHtml: `
            <p>Gán <code>dp[0][0] = 1</code> và <code>dp[3][2] = 0</code>, cộng lan truyền từ Tây và Nam lên từng ngã tư thu được <code>66 + 44 =</code> <b>110</b> tại <code>B(6,4)</code> — áp dụng được cho cả chục điểm chặn!</p>
          `
        },
        {
          tab: 'Cách 3: Góc nhìn Thuật toán',
          title: 'Độ phức tạp O(1) bằng Giai thừa vs. O(W·H) bằng Bảng DP',
          bodyHtml: `
            <p>Trong Tin học thi đấu (USACO / CSES Grid Paths): lưới nhỏ nhiều chướng ngại vật dùng bảng DP <code>O(W·H)</code>; lưới khổng lồ <code>10⁵ × 10⁵</code> ít chướng ngại vật dùng Tổ hợp kết hợp Bao hàm – Loại trừ!</p>
          `
        }
      ]
    },

    // L7 - DẠNG 3
    {
      id: 203,
      code: 'L7 • Dạng 3',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 3,
      exam: 'MATHCOUNTS Sprint & Target',
      topic: 'Dạng 3: Tỉ lệ Pha trộn & Đòn bẩy Archimedes',
      shortTitle: 'Đòn Bẩy Pha Trộn Dung Dịch',
      title: 'Lớp 7 – Dạng 3 (Tỉ lệ & Trung bình trọng số): Quy Tắc Đòn Bẩy Pha Trộn',
      vizId: 'g7_lever',
      vizTitle: 'Đòn Bẩy Thăng Bằng Nồng Độ 15% – 25% – 40%',
      statementHtml: `
        <p>Phòng thí nghiệm có hai bình dung dịch muối: bình A nồng độ <b>15%</b> và bình B nồng độ <b>40%</b>. Bạn đang có sẵn <b>300 ml</b> dung dịch bình A (<code>15%</code>).</p>
        <p><b>Câu hỏi:</b> Cần đổ thêm vào đó <b>bao nhiêu ml dung dịch bình B (<code>40%</code>)</b> để thu được hỗn hợp có nồng độ đúng <b>25%</b>?</p>
      `,
      answerPlaceholder: 'Nhập thể tích bình B cần thêm (ml)...',
      acceptedAnswers: ['200', '200 ml', '200ml'],
      hintHtml: `<b>Gợi ý Socratic:</b> Nhìn thanh đòn bẩy ở khung bên phải với điểm tựa đặt tại vạch <code>25%</code>! Cánh tay đòn bên trái dài <code>25 − 15 = 10</code>, cánh tay đòn bên phải dài <code>40 − 25 = 15</code>. Muốn cân thăng bằng thì tỉ số hai quả nặng thể tích phải như thế nào?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy lấy tỉ lệ thuận thay vì tỉ lệ nghịch cánh tay đòn</div>Bên nào có nồng độ nằm <i>xa</i> vạch đích 25% hơn (bình B cách 15%, bình A chỉ cách 10%) thì thể tích cần dùng phải <b>ít hơn</b> theo tỉ lệ nghịch <code>10 : 15 = 2 : 3</code>!`,
      finalAnswerHtml: `Đáp số: <b>200 ml</b> dung dịch 40% (Tổng hỗn hợp thu được là 500 ml nồng độ 25%).`,
      solutions: [
        {
          tab: 'Cách 1: Đòn bẩy Archimedes ★',
          title: 'Tuyệt kỹ giải nhẩm 5 giây không cần giải phương trình của đội tuyển Mỹ',
          bodyHtml: `
            <p>Trung bình có trọng số chính là <b>tâm khối lượng của đòn bẩy</b>! Đặt điểm tựa tại nồng độ đích <code>25%</code>:</p>
            <ul>
              <li>Độ lệch của bình A: <code>25% − 15% = 10%</code></li>
              <li>Độ lệch của bình B: <code>40% − 25% = 15%</code></li>
            </ul>
            <p>Điều kiện cân bằng mô-men: <span class="m-inline">V<sub>A</sub> × 10 = V<sub>B</sub> × 15 ⇒ V<sub>B</sub> = ${frac('10','15')} × 300 = <b>200 ml</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn chất tan',
          title: 'Lập phương trình lượng muối nguyên chất chuẩn lớp 7',
          bodyHtml: `
            <p>Gọi <code>x (ml)</code> là thể tích dung dịch 40% cần thêm. Tổng lượng muối trước và sau khi pha không đổi:</p>
            <div class="math-block">0.15 × 300 + 0.40x = 0.25(300 + x) &nbsp;⇔&nbsp; 45 + 0.40x = 75 + 0.25x &nbsp;⇔&nbsp; 0.15x = 30 &nbsp;⇔&nbsp; x = 200 ml</div>
          `
        },
        {
          tab: 'Cách 3: Sơ đồ đường chéo',
          title: 'Quy tắc đường chéo trong Hóa học & Toán thực tế',
          bodyHtml: `
            <p>Lấy hiệu chéo qua tâm <code>25%</code>: phần tương ứng với A là <code>|40 − 25| = 15</code>, phần tương ứng với B là <code>|15 − 25| = 10</code> ⇒ Tỉ lệ <span class="m-inline">V<sub>A</sub> : V<sub>B</sub> = 15 : 10 = 3 : 2</span>. Vì <span class="m-inline">V<sub>A</sub> = 300 ml</span> nên <span class="m-inline">V<sub>B</sub> = 200 ml</span>.</p>
          `
        }
      ]
    },

    // L7 - DẠNG 4
    {
      id: 204,
      code: 'L7 • Dạng 4',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 3,
      exam: 'MATHCOUNTS Target & AMC 8',
      topic: 'Dạng 4: Trải phẳng Không gian 3D → 2D',
      shortTitle: 'Con Kiến Trên Hộp 12×5×4',
      title: 'Lớp 7 – Dạng 4 (Hình không gian): Trải Phẳng Hộp 3D Tìm Đường Kiến Bò',
      vizId: 'g7_antbox',
      vizTitle: 'Mô Hình Mở Phẳng 3D → 2D & Tối Ưu Điểm Vượt Cạnh P',
      statementHtml: `
        <p>Chiếc hộp chữ nhật có kích thước <code>12 cm × 5 cm × 4 cm</code>. Một con kiến bò trên <b>bề mặt ngoài</b> từ đỉnh dưới-trước-trái <code>A</code> tới đỉnh đối diện trên-sau-phải <code>B</code>.</p>
        <p><b>Câu hỏi:</b> Quãng đường ngắn nhất con kiến cần bò là bao nhiêu <code>cm</code>?</p>
      `,
      answerPlaceholder: 'Nhập độ dài ngắn nhất (cm)...',
      acceptedAnswers: ['15', '15 cm', '15cm'],
      hintHtml: `<b>Gợi ý Socratic:</b> Trải phẳng 2 mặt hộp kề nhau để dùng định lý Pythagore, nhưng hãy thử cả 3 nút phương án mở hộp ở khung bên phải!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy chỉ mở 1 cặp mặt</div>Mở cặp <code>(12+5) × 4</code> ra <code>√305 ≈ 17.46 cm</code> dài hơn rất nhiều so với cặp <code>12 × (4+5)</code> ra đúng <code>15 cm</code>!`,
      finalAnswerHtml: `Đáp số: <b>15 cm</b> (Luôn gộp hai kích thước nhỏ nhất <code>4 + 5 = 9</code> làm một cạnh góc vuông).`,
      solutions: [
        {
          tab: 'Cách 1: So sánh 3 hình trải ★',
          title: 'Kiểm tra đủ 3 tam giác vuông sau khi trải phẳng',
          bodyHtml: `
            <ul>
              <li><b>Cách 1:</b> <span class="m-inline">√(12² + (4+5)²) = √225 = <b>15 cm</b></span>.</li>
              <li><b>Cách 2:</b> <span class="m-inline">√((12+4)² + 5²) = √281 ≈ 16.76 cm</span>.</li>
              <li><b>Cách 3:</b> <span class="m-inline">√((12+5)² + 4²) = √305 ≈ 17.46 cm</span>.</li>
            </ul>
          `
        },
        {
          tab: 'Cách 2: Bất đẳng thức Đại số',
          title: 'Chứng minh quy tắc gộp 2 kích thước nhỏ nhất',
          bodyHtml: `
            <p>Vì <span class="m-inline">L² + (W + H)² = L² + W² + H² + 2WH</span> nên biểu thức nhỏ nhất khi tích <code>2WH</code> nhỏ nhất ⇔ chọn <code>W, H</code> là hai cạnh bé nhất (<code>4</code> và <code>5</code>).</p>
          `
        },
        {
          tab: 'Cách 3: Tọa độ điểm vượt P',
          title: 'Tam giác đồng dạng tìm vị trí kiến sang mặt nắp',
          bodyHtml: `
            <p>Điểm <code>P</code> chia cạnh dài <code>12 cm</code> theo tỉ lệ hai chiều cao <code>4 : 5</code>, tức cách mép trái <span class="m-inline">12 × ${frac('4','9')} = ${frac('16','3')} ≈ 5.33 cm</span>.</p>
          `
        }
      ]
    },

    // L7 - DẠNG 5
    {
      id: 205,
      code: 'L7 • Dạng 5',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 4,
      exam: 'MATHCOUNTS State & AMC 8',
      topic: 'Dạng 5: Phản xạ Gương × Số học BCNN',
      shortTitle: 'Tia Laser Trong Phòng Gương',
      title: 'Lớp 7 – Dạng 5 (Đối xứng gương): Tia Laser 45° Trong Phòng Gương 6 m × 4 m',
      vizId: 'g7_laser',
      vizTitle: 'Mô Hình Dội Tường vs. Nhân Bản Phòng Gương BCNN(p, q)',
      statementHtml: `
        <p>Căn phòng gương hình chữ nhật <code>6 m × 4 m</code> đặt 4 cảm biến ở 4 góc <code>A(0,0), B(6,0), C(6,4), D(0,4)</code>. Tia laser bắn từ <code>A(0,0)</code> hợp góc <code>45°</code> với hai vách tường, phản xạ liên tiếp đến khi trúng một góc phòng thì dừng.</p>
        <p><b>Câu hỏi:</b> Tia laser đã <b>chạm gương phản xạ bao nhiêu lần</b> trước khi lọt vào cảm biến góc?</p>
      `,
      answerPlaceholder: 'Nhập số lần phản xạ...',
      acceptedAnswers: ['3', '3 lan', '3 lần'],
      hintHtml: `<b>Gợi ý Socratic:</b> Bấm sang chế độ <b>"2. Nhân bản gương (BCNN)"</b> ở khung bên phải để duỗi đường gấp khúc thành tia thẳng <code>y = x</code>!`,
      trapHtml: `<div class="trap-title">⚠ Bẫy đếm cả góc đích</div>Tại điểm cuối <code>(12, 12)</code> tia dừng ở góc chứ không phản xạ, nên công thức là <code>(L/p − 1) + (L/q − 1)</code>!`,
      finalAnswerHtml: `Đáp số: <b>3 lần phản xạ</b>, kết thúc tại góc <b>D(0, 4)</b> với quãng đường <code>12√2 m</code>.`,
      solutions: [
        {
          tab: 'Cách 1: Truy vết trên lưới',
          title: 'Theo dõi từng nhịp bay 45°',
          bodyHtml: `<p>Tọa độ lần lượt: <code>(0,0) → (4,4) [#1] → (6,2) [#2] → (4,0) [#3] → (0,4) [Góc D]</code> → Đúng <b>3 lần</b> phản xạ.</p>`
        },
        {
          tab: 'Cách 2: Nhân bản gương BCNN ★',
          title: 'Lật phòng qua gương đưa về BCNN(6, 4) = 12',
          bodyHtml: `<p>Tia thẳng <code>y = x</code> gặp góc phòng ảo đầu tiên tại <code>(12, 12)</code> vì <code>BCNN(6,4) = 12</code>. Cắt qua <code>12/6 − 1 = 1</code> vách dọc và <code>12/4 − 1 = 2</code> vách ngang ⇒ <code>1 + 2 =</code> <b>3 lần</b>.</p>`
        },
        {
          tab: 'Cách 3: Chẵn – Lẻ tìm góc đích',
          title: 'Quy tắc Parity giải phòng 2026 × 1000 trong 10 giây',
          bodyHtml: `<p>Số phòng ngang <code>m = 12/6 = 2</code> (chẵn → về tường Trái <code>x=0</code>), số phòng dọc <code>n = 12/4 = 3</code> (lẻ → lên tường Trên <code>y=4</code>) ⇒ Góc <code>D(0,4)</code>!</p>`
        }
      ]
    },

    // L7 - DẠNG 6
    {
      id: 206,
      code: 'L7 • Dạng 6',
      grade: 7,
      gradeLabel: 'Lớp 7',
      stars: 4,
      exam: 'USA Math Circle & HSG',
      topic: 'Dạng 6: Bất biến Tô màu & Vòng Hamilton',
      shortTitle: 'Domino Bàn Cờ Khuyết Góc',
      title: 'Lớp 7 – Dạng 6 (Bất biến): Bàn Cờ 8×8 Khuyết Hai Góc Đối Diện & Định Lý Gomory',
      vizId: 'g7_domino',
      vizTitle: 'Mô Hình Bất Biến Tô Màu & Lát Domino Theo Chu Trình Hamilton',
      statementHtml: `
        <p>Bàn cờ vua <code>8 × 8</code> bị cắt bỏ <b>2 ô ở hai góc đối diện theo đường chéo</b> (còn <code>62</code> ô). Hỏi có thể dùng <code>31</code> viên gạch Domino <code>2 × 1</code> lát kín phần còn lại không? (Nhập <code>Có</code> hoặc <code>Không</code>).</p>
      `,
      answerPlaceholder: 'Nhập Có hoặc Không...',
      acceptedAnswers: ['khong', 'không', 'khong the', 'không thể', 'no', 'khong lat duoc', 'không lát được'],
      hintHtml: `<b>Gợi ý Socratic:</b> Mỗi viên Domino luôn che 1 ô Sáng và 1 ô Tối. Hai góc đối diện có cùng màu hay khác màu?`,
      trapHtml: `<div class="trap-title">⚠ Bẫy điều kiện chia hết</div><code>62 : 2 = 31</code> chỉ là điều kiện cần về diện tích, không đảm bảo sự cân bằng về cấu trúc màu!`,
      finalAnswerHtml: `Đáp số: <b>KHÔNG THỂ</b> (còn 30 Sáng ≠ 32 Tối); nhưng nếu bỏ 1 Sáng + 1 Tối bất kỳ thì <b>LUÔN LÁT ĐƯỢC</b> nhờ Định lý Gomory!`,
      solutions: [
        {
          tab: 'Cách 1: Bất biến Tô màu ★',
          title: 'Chứng minh bất khả thi bằng bất biến chênh lệch ô Sáng – ô Tối',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập cấu trúc tô màu bàn cờ):</b> Tô màu xen kẽ 64 ô bàn cờ <code>8 × 8</code> thành <code>32</code> ô Sáng và <code>32</code> ô Tối như bàn cờ vua thực tế. Hai ô ở hai góc đối diện theo đường chéo chính (ví dụ góc trái-trên và góc phải-dưới) luôn nằm cùng loại đường chéo nên <b>có cùng một màu</b> (cùng là 2 ô Sáng).</p>
            <p><b>Bước 2 (Đếm số lượng hai màu sau khi khoét góc):</b> Sau khi cắt bỏ 2 ô góc Sáng, phần bàn cờ 62 ô còn lại gồm đúng <b><code>30</code> ô Sáng</b> và <b><code>32</code> ô Tối</b>.</p>
            <p><b>Bước 3 (Phát hiện bất biến của mỗi viên gạch Domino):</b> Vì hai ô kề cạnh nhau trên lưới luôn trái màu nhau, nên mỗi viên gạch Domino <code>2 × 1</code> đặt ngang hay dọc cũng đều phủ <b>đúng 1 ô Sáng và 1 ô Tối</b>. Do đó nếu xếp được <code>31</code> viên Domino thì chúng bắt buộc phải phủ đúng <code>31</code> ô Sáng và <code>31</code> ô Tối — mâu thuẫn hoàn toàn với <code>30 Sáng ≠ 32 Tối</code>! Kết luận: <b>Không thể lát kín</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồng dư (r + c) mod k',
          title: 'Đại số hóa tọa độ ô vuông — Chìa khóa mở rộng lên gạch 3×1, 4×1',
          bodyHtml: `
            <p><b>Bước 1 (Gán nhãn tọa độ):</b> Đánh số hàng <code>r ∈ {0..7}</code> và cột <code>c ∈ {0..7}</code>, gán cho mỗi ô giá trị đồng dư <span class="m-inline">f(r, c) = (r + c) mod 2</span>. Hai ô kề cạnh có tổng <code>r + c</code> hơn kém nhau <code>1</code> nên luôn nhận một nhãn <code>0</code> và một nhãn <code>1</code>.</p>
            <p><b>Bước 2 (Kiểm tra hai góc đối diện):</b> Góc <code>(0, 0)</code> có <code>0 + 0 = 0 (chẵn)</code>; góc đối diện <code>(7, 7)</code> có <code>7 + 7 = 14 (chẵn)</code> ⇒ Cả hai ô bị cắt đều mang nhãn <code>0</code>, làm tổng nhãn <code>0</code> hụt mất 2 đơn vị so với nhãn <code>1</code>!</p>
            <p><b>Bước 3 (Sức mạnh mở rộng):</b> Nếu đề đổi thành lát bằng gạch thẳng <code>3 × 1</code> (Tromino), tô 2 màu sẽ thất bại; nhưng nhờ công thức tọa độ ta nâng ngay lên <b>tô 3 màu</b> <span class="m-inline">(r + c) mod 3 ∈ {0, 1, 2}</span> (mỗi thanh <code>3 × 1</code> luôn phủ đủ 3 số dư <code>0, 1, 2</code>)!</p>
          `
        },
        {
          tab: 'Cách 3: Định lý Gomory',
          title: 'Tại sao xóa 1 ô Sáng + 1 ô Tối BẤT KỲ lại luôn lát kín được 100%?',
          bodyHtml: `
            <p><b>Bước 1 (Dựng đường rắn khép kín Hamilton 64 ô):</b> Vẽ một đường đi khép kín đi qua tất cả 64 ô của bàn cờ mỗi ô đúng 1 lần rồi quay về điểm xuất phát (xem đường zíc-zắc trên mô hình bên phải). Dọc theo vòng tròn 64 ô này, màu các ô bắt buộc xen kẽ nghiêm ngặt: <code>S – T – S – T – ··· – S – T</code>.</p>
            <p><b>Bước 2 (Cắt vòng tròn tại 1 ô Sáng và 1 ô Tối bất kỳ):</b> Khi xóa đi 1 ô Sáng và 1 ô Tối ở bất cứ vị trí nào trên bàn cờ, vòng tròn 64 ô bị tách thành 2 đoạn đường rời nhau (hoặc 1 đoạn nếu 2 ô đó kề nhau trên vòng). Vì hai đầu bị cắt khác màu nhau, nên mỗi đoạn còn lại đều bắt đầu bằng Sáng và kết thúc bằng Tối ⇒ <b>Độ dài của mỗi đoạn bắt buộc là SỐ CHẴN</b>!</p>
            <p><b>Bước 3:</b> Một dãy các ô kề cạnh nối đuôi nhau có số lượng chẵn thì luôn lát khít 100% bằng cách đặt các viên Domino nối tiếp từng cặp 2 ô dọc theo đường đi đó!</p>
          `
        }
      ]
    }
  ];
})();
