/* ==========================================================================
   HỆ THỐNG KIỂM DUYỆT SƯ PHẠM SÂU CHO TOÀN BỘ 128 ĐỀ TOÁN (V10)
   • 128 × 3 = 384 Gợi ý Socratic lũy tiến 3 tầng (Định hướng → Chìa khóa → Chốt biểu thức)
   • Phân tích phản xạ tư duy riêng (thinkingHtml) cho từng đề biến đổi & giải trẻ
   • Cách giải thứ 2 / Kiểm chứng độc lập (secondWayHtml) & Bẫy riêng (altMethodAndTrapHtml)
   ========================================================================== */

window.PEDAGOGY_UPGRADE_128 = {};

(function () {
  const U = window.PEDAGOGY_UPGRADE_128;
  const { frac, binom } = window.MATH_HELPERS;

  function regPed(key, data) {
    U[key] = data;
  }

  // ==========================================================================
  // LỚP 6 — DẠNG 1 (101-1 .. 101-4)
  // ==========================================================================
  regPed('101-1', {
    hints: [
      'Đừng vội theo dõi cả 100 tủ cùng lúc! Hãy thử nháp riêng 10 chiếc tủ đầu tiên (từ <code>1</code> đến <code>10</code>) xem sau khi học sinh #10 đi qua, những chiếc tủ nào đang MỞ?',
      'Học sinh thứ <code>k</code> chạm vào tủ số <code>n</code> khi và chỉ khi <code>k</code> là một <b>ước dương</b> của <code>n</code>. Vì ban đầu tủ ĐÓNG, muốn cuối cùng tủ MỞ thì số lượng ước dương của <code>n</code> phải là số CHẴN hay số LẺ?',
      'Ghép từng ước <code>d</code> của <code>n</code> với ước đối ứng <code>n/d</code> thành từng cặp <code>(d, n/d)</code>. Khi nào thì có một ước không ghép được với số khác mà đứng lẻ một mình (<code>d = n/d</code>)?'
    ]
  });
  regPed('101-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dịch yêu cầu "bị chạm đúng 3 lần":</b> Mỗi lần chạm ứng với 1 ước dương của số thứ tự tủ <code>n</code> ⇒ Cần tìm các số <code>1 ≤ n ≤ 100</code> có <b>đúng 3 ước nguyên dương</b> (<span class="m-inline">τ(n) = 3</span>).</li>
        <li><b>Khóa cấu trúc số học:</b> Vì 3 là số lẻ nên <code>n</code> bắt buộc là số chính phương (<span class="m-inline">n = d²</span>). Hơn nữa, nếu <code>d</code> là hợp số thì <code>d²</code> sẽ có nhiều hơn 3 ước (ví dụ <code>6² = 36</code> có tới 9 ước!) ⇒ <code>d</code> bắt buộc phải là <b>số nguyên tố</b>!</li>
      </ol>
    `,
    hints: [
      'Mỗi học sinh chạm vào tủ <code>n</code> chính là một ước dương của <code>n</code>. Vậy "bị đổi trạng thái đúng 3 lần" nghĩa là số <code>n</code> có đúng bao nhiêu ước dương?',
      'Số có 3 ước dương (3 là số lẻ!) trước hết phải là một <b>số chính phương</b> <code>n = d²</code>. Nhưng thử kiểm tra <code>1² = 1</code> (1 ước) và <code>6² = 36</code> (9 ước) — tại sao chúng không có đúng 3 ước?',
      'Để <code>n = d²</code> chỉ có đúng 3 ước là <code>{1, d, d²}</code> và không phát sinh ước nào khác, bản thân cơ số <code>d</code> phải là <b>số nguyên tố</b> ≤ 10!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Dùng công thức số ước nguyên tố τ(n) = 3):</b> Giả sử <span class="m-inline">n = p₁<sup>a₁</sup> · p₂<sup>a₂</sup> ··· pₘ<sup>aₘ</sup></span>. Khi đó số ước dương là <span class="m-inline">(a₁ + 1)(a₂ + 1)···(aₘ + 1) = 3</span>. Vì <code>3</code> là số nguyên tố nên tích này chỉ có duy nhất <b>1 thừa số lớn hơn 1</b>: <span class="m-inline">m = 1</span> và <span class="m-inline">a₁ + 1 = 3 ⇒ a₁ = 2</span>. Vậy <span class="m-inline">n = p²</span> với <code>p</code> nguyên tố ≤ 10 ⇒ <code>p ∈ {2, 3, 5, 7}</code> cho đúng <b>4 tủ</b> (<code>4, 9, 25, 49</code>).</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy kinh điển của Đề 2</div><b>Bẫy 1:</b> Đếm nhầm cả tủ số <code>1</code> (chỉ có 1 ước duy nhất là 1, bị chạm 1 lần ≠ 3 lần).<br/><b>Bẫy 2:</b> Đếm nhầm <code>16 = 4², 36 = 6², 64 = 8², 81 = 9², 100 = 10²</code> — các tủ này cũng MỞ ở cuối nhưng bị chạm lần lượt 5, 9, 7, 5, 9 lần chứ không phải 3 lần!`
  });
  regPed('101-3', {
    thinkingHtml: `
      <ol>
        <li><b>Vẽ sơ đồ cấu trúc lặp lại:</b> Với <code>c</code> chiếc áo, thanh móc bị chia thành <code>c + 1</code> khoảng trống bằng nhau (mỗi khoảng <code>x</code> móc). Ta thấy <code>c</code> chiếc áo đi kèm với <code>c</code> khoảng trống ngay trước nó, chỉ dư ra 1 khoảng trống cuối cùng dài <code>x</code> móc.</li>
        <li><b>Thủ thuật "Mượn thêm 1 chiếc áo ảo ở cuối":</b> Nếu gắn thêm <code>+1</code> móc ảo treo chiếc áo thứ <code>c + 1</code> vào đầu phải của thanh, thì tổng cộng <code>35 + 1 = 36</code> móc được chia đều tăm tắp thành <code>c + 1</code> cụm giống hệt nhau, mỗi cụm dài <code>x + 1</code> móc!</li>
      </ol>
    `,
    hints: [
      'Thử vẽ với số nhỏ: trên 35 móc, nếu chỉ treo <code>c = 1</code> chiếc áo ở chính giữa thì hai bên có bao nhiêu móc trống? Nếu treo <code>c = 2</code> chiếc áo thì thanh móc bị chia làm mấy khoảng trống bằng nhau?',
      'Gọi <code>c</code> là số áo (<code>c ≥ 1</code>) và <code>x</code> là số móc trống ở mỗi khoảng (<code>x ≥ 1</code>). Vì có <code>c + 1</code> khoảng trống và <code>c</code> móc có áo, hãy lập phương trình tổng số móc bằng <code>35</code>!',
      'Từ <code>c + (c + 1)x = 35</code>, hãy cộng thêm <code>1</code> vào cả hai vế để đặt nhân tử chung <code>(c + 1)(x + 1) = 36</code>, rồi đếm các ước của 36 thỏa mãn <code>c + 1 ≥ 2</code> và <code>x + 1 ≥ 2</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tư duy Hình học "Ghép cụm Áo + Khoảng trống"):</b> Tưởng tượng thêm <b>1 chiếc móc thứ 36</b> ở tận cùng bên phải và treo 1 chiếc áo ảo lên đó. Lúc này mỗi chiếc áo (gồm <code>c + 1</code> áo cả thật lẫn ảo) đều đứng ngay sau một khoảng <code>x</code> móc trống, tạo thành <code>c + 1</code> khối giống hệt nhau có độ dài <code>x + 1</code> móc! Vậy <code>c + 1</code> phải là ước của <code>36</code>. Loại <code>c + 1 = 1</code> (vì <code>c ≥ 1</code>) và <code>c + 1 = 36</code> (vì khi đó <code>x = 0</code> không có móc trống), từ 9 ước của 36 còn lại đúng <code>9 − 2 = <b>7</b></code> cách!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy biên c ≥ 1 và x ≥ 1 trong đề AMC 8</div>Số 36 có 9 ước dương, nếu vội vàng khoanh đáp án <code>9</code> hoặc <code>8</code> là mất điểm ngay! Phải kiểm tra hai đầu biên: ước <code>1</code> cho <code>c = 0</code> (chưa treo áo nào — loại) và ước <code>36</code> cho <code>x = 0</code> (không có móc trống nào — trái giả thiết "ít nhất 1 móc trống", loại!).`
  });
  regPed('101-4', {
    hints: [
      'Khi chỉ có các học sinh mang số thứ tự LẺ (<code>1, 3, 5, ..., 99</code>) đi qua, tủ số <code>n</code> chỉ bị chạm bởi các <b>ước dương LẺ</b> của <code>n</code>! Hãy thử kiểm tra tủ số <code>2</code> và tủ số <code>8</code> xem chúng bị chạm mấy lần?',
      'Viết mỗi số dưới dạng tách riêng hết thừa số 2: <span class="m-inline">n = 2<sup>a</sup> × m</span> (với <code>m</code> là số lẻ). Mọi ước lẻ của <code>n</code> đều chính là ước của <code>m</code>! Vậy để <code>n</code> có số lẻ các ước lẻ thì phần lẻ <code>m</code> phải là số gì?',
      'Phần lẻ <code>m</code> phải là số chính phương lẻ (<span class="m-inline">m = k²</span>). Khi số mũ <code>a</code> chẵn ta được họ số chính phương <span class="m-inline">u² ≤ 100</span> (10 số); khi <code>a</code> lẻ ta được họ số mới <span class="m-inline">2·v² ≤ 100 ⇔ v² ≤ 50</span>!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 2 (102-1 .. 102-4)
  // ==========================================================================
  regPed('102-1', {
    hints: [
      'Nếu quy đồng mẫu số chung của 99 phân số này sẽ ra con số hàng chục chữ số! Thay vào đó, hãy tính thử hiệu <span class="m-inline">1/2 − 1/3</span> và <span class="m-inline">1/3 − 1/4</span> xem chúng bằng gì?',
      'Mỗi phân số dạng <span class="m-inline">1 / [k(k+1)]</span> đều tách được thành hiệu hai phân số đơn <span class="m-inline">1/k − 1/(k+1)</span>. Hãy viết 3 số hạng đầu tiên nối tiếp nhau!',
      'Trong tổng <span class="m-inline">(1 − 1/2) + (1/2 − 1/3) + ··· + (1/99 − 1/100)</span>, các phân số trung gian triệt tiêu hết từng cặp, chỉ còn lại đúng số đầu tiên và số cuối cùng!'
    ]
  });
  regPed('102-2', {
    thinkingHtml: `
      <ol>
        <li><b>So sánh độ lệch mẫu số với tử số:</b> Ở Bài Mẫu hiệu hai thừa số dưới mẫu là <code>2 − 1 = 1</code> khớp tử số; còn ở Đề 2 hiệu hai thừa số là <code>3 − 1 = 5 − 3 = 2</code>, gấp đôi tử số <code>1</code>!</li>
        <li><b>Cân bằng hệ số trước khi khử:</b> Nếu lấy <span class="m-inline">1/(2k−1) − 1/(2k+1)</span> thì tử số sinh ra số <code>2</code>, vì vậy chỉ cần nhân hệ số điều chỉnh <b><code>1/2</code></b> ra ngoài ngoặc là chuỗi khử hoạt động trơn tru!</li>
      </ol>
    `,
    hints: [
      'Thử tính hiệu <span class="m-inline">1/1 − 1/3</span> và <span class="m-inline">1/3 − 1/5</span>: tử số của kết quả bằng <code>2</code> chứ không phải bằng <code>1</code> như đề bài!',
      'Để biến tử số từ <code>2</code> về lại <code>1</code>, hãy nhân cả biểu thức hiệu với <span class="m-inline">1/2</span>: <span class="m-inline">1/[(2k−1)(2k+1)] = ½ · [1/(2k−1) − 1/(2k+1)]</span>.',
      'Đặt <span class="m-inline">1/2</span> làm nhân tử chung cho cả 49 ngoặc: bên trong ngoặc chỉ còn lại số đầu <code>1</code> trừ đi số cuối <code>1/99</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Phát hiện quy luật quy nạp từ 3 tổng đầu):</b><br/>
      • Tổng 1 phân số đầu: <span class="m-inline">B₁ = ${frac('1','3')}</span>.<br/>
      • Tổng 2 phân số đầu: <span class="m-inline">B₂ = ${frac('1','3')} + ${frac('1','15')} = ${frac('6','15')} = ${frac('2','5')}</span>.<br/>
      • Tổng 3 phân số đầu: <span class="m-inline">B₃ = ${frac('2','5')} + ${frac('1','35')} = ${frac('15','35')} = ${frac('3','7')}</span>.<br/>
      Quy luật tuyệt đẹp: Tổng của <code>N</code> phân số lẻ liên tiếp luôn bằng <span class="m-inline">${frac('N', '2N + 1')}</span>! Dãy từ <code>1×3</code> đến <code>97×99</code> có <span class="m-inline">N = (97 − 1)/2 + 1 = 49</span> phân số ⇒ <span class="m-inline">B = ${frac('49', '2×49 + 1')} = <b>${frac('49','99')}</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên chia đôi 1/2 (Sai lầm số 1 phòng thi HSG Lớp 6)</div>Tới 70% học sinh mất điểm bài này viết thẳng <span class="m-inline">B = 1 − 1/99 = 98/99</span>! Cách kiểm tra nhẩm trong 2 giây để không bao giờ mắc bẫy: Số hạng đầu tiên chỉ là <code>1/3 ≈ 0.33</code> và các số sau nhỏ rất nhanh nên tổng không thể nào gần bằng <code>1</code> (<code>98/99</code>) được — nó phải nhỏ hơn <code>1/2</code> (<code>49/99</code>)!`
  });
  regPed('102-3', {
    thinkingHtml: `
      <ol>
        <li><b>Từ Tổng khử sang Tích khử:</b> Trong phép cộng ta cần dấu <code>(+)</code> và <code>(−)</code> triệt tiêu; còn trong <b>phép nhân</b> ta cần tử số của phân số này rút gọn chéo với mẫu số của phân số kế tiếp!</li>
        <li><b>Chìa khóa hằng đẳng thức hiệu hai bình phương:</b> Đừng để dạng <span class="m-inline">(k² − 1)/k²</span> như các số rời rạc <code>3/4 × 8/9 × 15/16...</code> — hãy tách ngay <span class="m-inline">k² − 1 = (k − 1)(k + 1)</span> để lộ ra hai dãy số liên tiếp!</li>
      </ol>
    `,
    hints: [
      'Quy đồng từng ngoặc nhỏ: <span class="m-inline">1 − 1/2² = 3/4</span>, <span class="m-inline">1 − 1/3² = 8/9</span>, <span class="m-inline">1 − 1/4² = 15/16</span>. Đừng nhân 3×8×15 vội — hãy phân tích <code>3, 8, 15...</code> thành tích hai số!',
      'Dùng hằng đẳng thức <span class="m-inline">k² − 1 = (k − 1)(k + 1)</span>: mỗi ngoặc <span class="m-inline">1 − 1/k²</span> viết thành tích <span class="m-inline">[(k − 1)/k] × [(k + 1)/k]</span>!',
      'Tách biểu thức thành 2 cụm nhân riêng: cụm thứ nhất <span class="m-inline">(1/2 · 2/3 · 3/4 ··· 19/20)</span> và cụm thứ hai <span class="m-inline">(3/2 · 4/3 · 5/4 ··· 21/20)</span> rồi gạch chéo rút gọn từng cụm!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tính thử 3 tích đầu để kiểm chứng công thức tổng quát):</b><br/>
      • Đến <code>k = 2</code>: <span class="m-inline">P₂ = ${frac('3','4')} = ${frac('2 + 1','2 × 2')}</span>.<br/>
      • Đến <code>k = 3</code>: <span class="m-inline">P₃ = ${frac('3','4')} × ${frac('8','9')} = ${frac('2','3')} = ${frac('3 + 1','2 × 3')}</span>.<br/>
      • Đến <code>k = 4</code>: <span class="m-inline">P₄ = ${frac('2','3')} × ${frac('15','16')} = ${frac('5','8')} = ${frac('4 + 1','2 × 4')}</span>.<br/>
      Công thức tổng quát đến <code>k</code> luôn là <span class="m-inline">Pₖ = ${frac('k + 1','2k')}</span>. Thay <code>k = 20</code> ra ngay <span class="m-inline">${frac('21','40')}</span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm sai số thừa số hoặc sót đầu/đuôi khi gạch chéo</div>Khi gạch chéo trực tiếp trên một dòng dài <span class="m-inline">(1·3)/2² × (2·4)/3² × ···</span> rất dễ gạch nhầm mất số <code>1/2</code> ở đầu hoặc số <code>21/20</code> ở cuối! Mẹo an toàn tuyệt đối là <b>gom riêng nhóm (k−1)/k đứng trước và nhóm (k+1)/k đứng sau</b> như lời giải chuẩn.`
  });
  regPed('102-4', {
    hints: [
      'Với tích 3 thừa số liên tiếp <span class="m-inline">k(k+1)(k+2)</span> dưới mẫu, đừng tách thành 3 phân số đơn! Hãy giữ nguyên thừa số chung <span class="m-inline">(k+1)</span> ở giữa và ghép thành cặp tích 2 thừa số.',
      'Thử quy đồng hiệu <span class="m-inline">1/[k(k+1)] − 1/[(k+1)(k+2)]</span>: mẫu chung là <span class="m-inline">k(k+1)(k+2)</span>, còn tử số là <span class="m-inline">(k + 2) − k = 2</span>!',
      'Đặt hệ số <span class="m-inline">1/2</span> ra ngoài: số hạng đầu tiên còn lại là <span class="m-inline">1/(1×2) = 1/2</span> (cẩn thận không phải là 1!), trừ đi số hạng cuối cùng <span class="m-inline">1/(19×20) = 1/380</span>!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 3 (103-1 .. 103-4)
  // ==========================================================================
  regPed('103-1', {
    hints: [
      'Trong 40 học sinh của lớp có 5 bạn chỉ chơi Cờ vua (đứng hoàn toàn bên ngoài cả hai CLB Toán và Python). Hãy tách riêng 5 bạn này ra trước!',
      'Số bạn tham gia ít nhất 1 trong 2 CLB Toán hoặc Python chỉ là <code>40 − 5 = 35</code> bạn. Nhưng tại sao cộng danh sách hai CLB lại lên tới <code>25 + 22 = 47</code> lượt tên?',
      'Phần chênh lệch vượt quá <code>35</code> chính là những bạn có tên ở CẢ HAI danh sách (được đếm 2 lần): lấy <code>47 − 35</code> là ra đáp số!'
    ]
  });
  regPed('103-2', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao công thức Venn 3 vòng thông thường chưa giải được ngay?</b> Vì đề không cho số bạn giao từng đôi mà hỏi <b>giá trị NHỎ NHẤT</b> của lõi giao cả 3 môn!</li>
        <li><b>Đảo ngược góc nhìn (Đếm phần khuyết):</b> Muốn số bạn "giỏi đủ cả 3 môn" ít nhất, ta phải làm cho số bạn "bị thiếu ít nhất 1 môn" đông đảo nhất có thể — tức là xếp 3 nhóm thiếu môn tách rời hẳn nhau!</li>
      </ol>
    `,
    hints: [
      'Thay vì đếm trực tiếp những bạn biết kỹ năng, hãy đếm phần bù: trong 50 học sinh, có bao nhiêu bạn <b>không biết Scratch</b>, bao nhiêu bạn <b>không biết Python</b>, và bao nhiêu bạn <b>không biết Robotics</b>?',
      'Ba nhóm "thiếu kỹ năng" đó có số lượng lần lượt là <code>8</code>, <code>12</code> và <code>15</code> bạn. Làm thế nào để tổng số học sinh bị thiếu ít nhất 1 kỹ năng đạt mức <b>tối đa</b>?',
      'Tối đa có <code>8 + 12 + 15 = 35</code> học sinh bị thiếu ít nhất 1 trong 3 môn (khi 3 nhóm thiếu này không trùng nhau). Số học sinh còn lại trong 50 bạn bắt buộc phải biết đủ cả 3 môn!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Bất đẳng thức Bao hàm – Loại trừ tổng quát cho k tập hợp):</b> Áp dụng liên tiếp bất đẳng thức giao hai tập hợp <span class="m-inline">|X ∩ Y| ≥ |X| + |Y| − N</span> (với <span class="m-inline">N = 50</span>):<br/>
      • Bước 1: Số bạn biết cả Scratch &amp; Python ít nhất là <span class="m-inline">42 + 38 − 50 = 30</span> bạn.<br/>
      • Bước 2: Giao nhóm 30 bạn này với 35 bạn biết Robotics: ít nhất có <span class="m-inline">30 + 35 − 50 = <b>15 học sinh</b></span> biết cả 3 môn!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm giữa Giá trị LỚN NHẤT và Giá trị NHỎ NHẤT của phần giao</div>Nếu đề hỏi "Tối đa bao nhiêu bạn biết cả 3 môn?" thì đáp số là <code>min(42, 38, 35) = 35</code> (khi các tập lồng vào nhau). Còn khi hỏi <b>"Ít nhất (tối thiểu)"</b> thì phải dùng tổng phần bù <code>50 − (8 + 12 + 15) = 15</code>!`
  });
  regPed('103-3', {
    thinkingHtml: `
      <ol>
        <li><b>Quy đổi phân số về số lượng cụ thể:</b> Tổng bộ sưu tập đã biết là <code>15</code> đôi giày nên ta đổi ngay <code>3/5</code> và <code>2/3</code> ra số đôi nguyên: <code>9</code> đôi Đỏ và <code>10</code> đôi Cổ cao.</li>
        <li><b>Tối thiểu hóa sự chồng lấn:</b> Để có ít giày "Đỏ &amp; Cổ cao" nhất, hãy ưu tiên đẩy tối đa các đôi Cổ cao sang nhóm giày Trắng (<code>15 − 9 = 6</code> đôi Trắng)!</li>
      </ol>
    `,
    hints: [
      'Với tổng cộng <code>15</code> đôi giày, hãy tính ra con số cụ thể trước: có bao nhiêu đôi màu Đỏ (<code>3/5 × 15</code>) và bao nhiêu đôi Cổ cao (<code>2/3 × 15</code>)?',
      'Có <code>9</code> đôi Đỏ (suy ra có <code>6</code> đôi Trắng) và <code>10</code> đôi Cổ cao. Để số đôi "vừa Đỏ vừa Cổ cao" nhỏ nhất, ta nên gán tối đa bao nhiêu đôi Cổ cao sang màu Trắng?',
      'Dù cả <code>6</code> đôi màu Trắng đều là Cổ cao thì vẫn còn dư <code>10 − 6 = 4</code> đôi Cổ cao bắt buộc phải mang màu Đỏ! Đừng quên chia cho tổng <code>15</code> đôi để ra phân số!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tính trực tiếp trên phân số không cần biết tổng 15 đôi!):</b> Gọi tỉ lệ giày Đỏ là <span class="m-inline">p = 3/5</span> và tỉ lệ Cổ cao là <span class="m-inline">q = 2/3</span>. Vì hợp của hai biến cố không vượt quá toàn bộ tập hợp (<code>100% = 1</code>) nên tỉ lệ phần giao luôn thỏa mãn <span class="m-inline">p + q − 1 = ${frac('3','5')} + ${frac('2','3')} − 1 = ${frac('9 + 10 − 15','15')} = <b>${frac('4','15')}</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhân xác suất độc lập 3/5 × 2/3 = 6/15 (Sai bản chất!)</div>Trong đề 2024 AMC 8 Câu 19, phương án nhiễu <code>2/5 = 6/15</code> bẫy rất nhiều thí sinh lấy hai phân số nhân nhau! Phép nhân chỉ tính trung bình khi hai thuộc tính độc lập ngẫu nhiên, còn đề hỏi <b>giá trị nhỏ nhất có thể</b> của tập hợp hữu hạn!`
  });
  regPed('103-4', {
    hints: [
      'Có <code>4</code> bạn đứng ngoài cả 3 lớp học. Vậy tổng số học sinh tham gia ít nhất một trong ba lớp <code>|A ∪ B ∪ C|</code> bằng <code>60 − 4 = 56</code> bạn.',
      'Hãy tính tổng số lượt đăng ký đơn lẻ <code>32 + 28 + 26 = 86</code>, rồi trừ đi tổng ba phần giao từng đôi <code>15 + 12 + 14 = 41</code>. Kết quả <code>86 − 41 = 45</code> đã bằng <code>56</code> chưa?',
      'Một bạn học CẢ 3 LỚP được cộng 3 lần ở tổng đơn nhưng lại bị trừ đi đúng 3 lần ở 3 giao đôi (<code>3 − 3 = 0</code> lần)! Vậy độ thiếu <code>56 − 45</code> chính là số bạn học cả 3 lớp!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 4 (104-1 .. 104-4)
  // ==========================================================================
  regPed('104-1', {
    hints: [
      'Đừng cố tính điểm gặp thứ nhất giữa Drone và Bình rồi lại tính điểm quay đầu gặp An — có vô hạn chặng ngắn dần như vậy!',
      'Chiếc Drone bay liên tục không nghỉ với tốc độ cố định <code>20 km/h</code>. Muốn tính tổng quãng đường <span class="m-inline">S = v × t</span>, bạn chỉ cần tìm xem <b>Drone bay tổng cộng trong bao nhiêu giờ</b>!',
      'Drone bay từ lúc hai xe xuất phát cho tới đúng khoảnh khắc hai xe đạp gặp nhau. Hai xe cách nhau <code>30 km</code> đi ngược chiều với vận tốc <code>8 km/h</code> và <code>7 km/h</code> thì sau mấy giờ gặp nhau?'
    ]
  });
  regPed('104-2', {
    thinkingHtml: `
      <ol>
        <li><b>Xử lý nhiễu vận tốc dòng nước:</b> Dòng nước đẩy ca-nô xuôi dòng nhanh thêm <code>+2.5 km/h</code> nhưng lại cản ca-nô ngược dòng chậm đi đúng <code>−2.5 km/h</code>.</li>
        <li><b>Bất biến vận tốc tương đối trên sông:</b> Khi cộng hai vận tốc để tìm tốc độ khép khoảng cách, đại lượng dòng nước tự triệt tiêu hoàn toàn: <span class="m-inline">(14 + 2.5) + (11 − 2.5) = 25 km/h</span>!</li>
      </ol>
    `,
    hints: [
      'Tính vận tốc thực so với bờ sông của từng ca-nô: ca-nô xuôi dòng được cộng thêm tốc độ nước, còn ca-nô ngược dòng bị trừ đi tốc độ nước.',
      'Cộng hai vận tốc thực đó lại để xem mỗi giờ khoảng cách <code>50 km</code> giữa hai mũi ca-nô thu hẹp được bao nhiêu km? Bạn có nhận ra điều kỳ diệu gì với con số <code>2.5 km/h</code> của dòng nước không?',
      'Hai ca-nô gặp nhau sau <code>50 ÷ 25 = 2 giờ</code>. Suốt 2 giờ đó chú hải âu bay với tốc độ <code>28 km/h</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Chọn hệ quy chiếu gắn với Dòng nước trôi):</b> Hãy tưởng tượng bạn ngồi trên một chiếc bè gỗ thả trôi tự do theo dòng nước <code>2.5 km/h</code>! Đối với chiếc bè, mặt nước đứng yên hoàn toàn, ca-nô 1 chạy thẳng với vận tốc riêng <code>14 km/h</code>, ca-nô 2 chạy ngược lại với vận tốc riêng <code>11 km/h</code> ⇒ Thời gian gặp nhau là <span class="m-inline">50 / (14 + 11) = 2 giờ</span>, nên chú hải âu bay được <span class="m-inline">28 × 2 = <b>56 km</b></span> mà không cần dùng tới con số <code>2.5 km/h</code>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy cộng cả dòng nước vào vận tốc Hải âu hoặc trừ nhầm hai vận tốc</div>Đề đã cho tốc độ bay của hải âu là <code>28 km/h</code> (so với mặt đất), tuyệt đối không cộng/trừ thêm <code>2.5 km/h</code> của nước sông vào tốc độ bay của chim trên không!`
  });
  regPed('104-3', {
    thinkingHtml: `
      <ol>
        <li><b>Phân biệt Ngược chiều vs. Cùng chiều:</b> Khi hai vật chuyển động <b>cùng chiều</b>, vật nhanh hơn chỉ rút ngắn khoảng cách so với vật chậm bằng <b>hiệu hai vận tốc</b> (<span class="m-inline">v₁ − v₂</span>).</li>
        <li><b>Hình dung hành trình "vượt qua thân tàu":</b> Chọn người chạy bộ làm mốc đứng yên: lúc đầu mũi tàu chạm người, lúc cuối đuôi tàu chạm người ⇒ Đoàn tàu phải trôi qua người đúng một đoạn bằng chiều dài thân tàu <code>180 m</code>!</li>
      </ol>
    `,
    hints: [
      'Người chạy bộ không đứng yên mà cũng đang chạy tiến về phía trước <code>5 m/s</code> cùng chiều với đoàn tàu <code>25 m/s</code>! Vậy mỗi giây đoàn tàu chỉ vượt hơn người đó bao nhiêu mét?',
      'Vận tốc vượt tương đối là <code>25 − 5 = 20 m/s</code>. Tính từ lúc mũi tàu ngang người chạy bộ đến lúc toa cuối cùng rời khỏi người đó, đoàn tàu cần vượt hơn người đó bao nhiêu mét?',
      'Lấy chiều dài đoàn tàu <code>180 m</code> chia cho hiệu vận tốc <code>20 m/s</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Lập phương trình tọa độ mặt đất kiểm chứng):</b> Chọn gốc tọa độ <code>x = 0</code> tại vị trí người chạy bộ lúc <code>t = 0</code> (cũng là vị trí mũi đầu tàu, nên đuôi tàu đang ở tọa độ <code>x = −180 m</code>). Sau <code>t</code> giây:<br/>
      • Tọa độ người chạy bộ: <span class="m-inline">x<sub>người</sub> = 5t</span>.<br/>
      • Tọa độ đuôi tàu: <span class="m-inline">x<sub>đuôi</sub> = −180 + 25t</span>.<br/>
      Tàu vượt qua hoàn toàn khi <span class="m-inline">x<sub>đuôi</sub> = x<sub>người</sub> ⇔ −180 + 25t = 5t ⇔ 20t = 180 ⇔ t = <b>9 giây</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy cộng nhầm hai vận tốc (25 + 5 = 30 → 6 giây)</div>Tổng vận tốc <code>25 + 5 = 30 m/s</code> chỉ đúng khi người và tàu đi <b>ngược chiều</b> lao vào nhau! Khi đi <b>cùng chiều</b>, người chạy phía trước làm kéo dài thời gian vượt nên phải lấy hiệu <code>25 − 5 = 20 m/s</code>.`
  });
  regPed('104-4', {
    hints: [
      'Khi thang cuốn đang chạy đi lên với tốc độ <code>v</code> (bậc/giây) và An cũng bước lên, tổng số bậc lộ ra của thang bằng <b>(Số bậc An tự bước) + (Số bậc thang tự trồi lên giúp An)</b>!',
      'Ở lần 1 (12 giây), An tự bước <code>2 × 12 = 24</code> bậc. Ở lần 2 (18 giây), An chỉ tự bước <code>1 × 18 = 18</code> bậc — ít hơn 6 bậc, nhưng vì đứng lâu hơn <code>18 − 12 = 6</code> giây nên thang đã đẩy bù đủ 6 bậc đó!',
      'Suy ra tốc độ của thang cuốn là <code>v = 6 ÷ 6 = 1 bậc/giây</code>. Thay ngược vào lần 1: tổng số bậc của thang là <code>(2 + 1) × 12</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 5 (105-1 .. 105-4)
  // ==========================================================================
  regPed('105-1', {
    hints: [
      'Chia 3 dư 2, chia 4 dư 3, chia 5 dư 4: tuy ba số dư khác nhau nhưng tất cả đều có chung một đặc điểm — mỗi kiểu xếp hàng đều <b>thiếu đúng 1 học sinh</b> ở hàng cuối!',
      'Nếu ta "mượn" thêm <code>1</code> học sinh ảo ghép vào đoàn (sĩ số trở thành <code>N + 1</code>), thì lúc này <code>N + 1</code> sẽ chia hết đồng thời cho cả <code>3, 4</code> và <code>5</code>!',
      'Tính <code>BCNN(3, 4, 5) = 60</code>, tìm bội của 60 nằm trong khoảng từ <code>100</code> đến <code>150</code> rồi nhớ <b>trừ trả lại 1 học sinh ảo</b>!'
    ]
  });
  regPed('105-2', {
    thinkingHtml: `
      <ol>
        <li><b>Kiểm tra hiệu giữa số chia và số dư:</b> <code>4 − 2 = 2</code>, <code>6 − 4 = 2</code>, <code>9 − 7 = 2</code> ⇒ Mọi phép chia đều <b>thiếu đúng 2 đơn vị</b>!</li>
        <li><b>Tránh bẫy nhân thô khi tìm BCNN:</b> Các số <code>4, 6, 9</code> không nguyên tố cùng nhau nên phải lấy <code>BCNN(4, 6, 9) = 36</code> chứ tuyệt đối không lấy <code>4 × 6 × 9 = 216</code>!</li>
      </ol>
    `,
    hints: [
      'Hãy lấy từng số chia trừ đi số dư tương ứng: <code>4 − 2</code>, <code>6 − 4</code> và <code>9 − 7</code> đều bằng mấy?',
      'Cả ba phép chia đều thiếu <code>2</code> đơn vị, nên nếu xét số <code>N + 2</code> thì <code>N + 2</code> sẽ chia hết cho cả <code>4, 6</code> và <code>9</code>! Hãy tính <code>BCNN(4, 6, 9)</code> thật cẩn thận!',
      '<code>BCNN(4, 6, 9) = 36</code>. Tìm bội số nhỏ nhất của <code>36</code> lớn hơn <code>200 + 2 = 202</code>, rồi trừ đi <code>2</code> để ra <code>N</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Duyệt bước nhảy lớn nhất theo số chia 9):</b> Các số lớn hơn 200 mà chia 9 dư 7 lập thành dãy cách đều 9 đơn vị: <span class="m-inline">9 × 22 + 7 = 205</span>, tiếp theo là <code>214, 223, 232...</code><br/>
      • Kiểm tra <code>205</code>: là số lẻ nên không thể chia 4 dư 2 (loại).<br/>
      • Kiểm tra <code>214</code>: <code>214 = 4 × 53 + 2</code> (chia 4 dư 2 ✓) và <code>214 = 6 × 35 + 4</code> (chia 6 dư 4 ✓) ⇒ Chốt ngay số nhỏ nhất là <b>214</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai lỗi cực hay mất điểm ở Đề 2</div><b>Lỗi 1:</b> Nhân thô <code>4 × 6 × 9 = 216</code> rồi lấy <code>216 − 2 = 214</code> — ở bài này vô tình trùng đáp số vì <code>216 = 36 × 6</code> vừa khéo vượt 200, nhưng nếu đề hỏi "lớn hơn 100" thì người nhân thô sẽ sót mất nghiệm <code>106, 142, 178</code>!<br/><b>Lỗi 2:</b> Quên đổi điều kiện biên: nếu <code>N = 198 + ...</code> mà lấy bội <code>36 × 5 = 180</code> là nhỏ hơn 200!`
  });
  regPed('105-3', {
    thinkingHtml: `
      <ol>
        <li><b>Bản chất chu kỳ trùng pha:</b> Đèn 1 sáng ở các bội của <code>12s</code>, Đèn 2 ở các bội của <code>18s</code>, Đèn 3 ở các bội của <code>30s</code> ⇒ Thời điểm cả 3 đèn cùng sáng chính là các <b>bội chung của 12, 18 và 30</b>!</li>
        <li><b>Đọc kỹ đầu mút khoảng thời gian (Fencepost Problem):</b> Đề hỏi "thêm bao nhiêu lần nữa" <i>sau</i> mốc <code>20:00:00</code> tới hết <code>21:00:00</code> — tức là không đếm mốc <code>t = 0</code> mà đếm mốc cuối <code>t = 60 phút</code>!</li>
      </ol>
    `,
    hints: [
      'Để tìm sau bao nhiêu giây cả ba đèn mới lại nhấp nháy cùng một lúc, em cần tìm Bội chung nhỏ nhất <code>BCNN(12, 18, 30)</code>.',
      'Phân tích nguyên tố: <code>12 = 2²·3</code>, <code>18 = 2·3²</code>, <code>30 = 2·3·5</code> ⇒ <code>BCNN = 180 giây</code>. Hãy đổi 180 giây sang đơn vị phút!',
      'Cứ đúng <code>3 phút</code> cả ba đèn cùng sáng 1 lần. Trong <code>60 phút</code> tiếp theo (từ phút thứ 3, 6, 9, ... đến phút thứ 60), có bao nhiêu mốc như vậy?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Liệt kê theo đồng hồ kiểm chứng bẫy +1 trồng cây):</b><br/>
      • Mốc gốc đã xảy ra (không đếm vào "thêm"): <code>20:00</code>.<br/>
      • Các mốc cùng sáng thêm: <code>20:03</code> (lần 1), <code>20:06</code> (lần 2), ..., <code>20:57</code> (lần 19), <code>21:00</code> (lần 20).<br/>
      Số hạng thứ <code>k</code> là <code>20:00 + 3k phút</code> với <code>1 ≤ k ≤ 20</code> ⇒ Chính xác <b>20 lần</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy "Trồng cây hai đầu" (+1 thành 21 lần)</div>Trong SASMO, phương án nhiễu luôn có cả <code>19, 20, 21</code>:<br/>• Nếu đề hỏi <i>"Từ 20:00 đến 21:00 có tổng cộng bao nhiêu lần cùng sáng (tính cả lúc 20:00)"</i> → Đáp số là <code>20 + 1 = 21</code>.<br/>• Ở đây đề hỏi rõ <i>"còn cùng phát sáng THÊM bao nhiêu lần nữa sau 20:00:00"</i> → Bỏ đầu 0, lấy đầu 60 → Đúng <b>20 lần</b>!`
  });
  regPed('105-4', {
    hints: [
      'Thử kiểm tra hiệu <code>(số chia − số dư)</code>: <code>3 − 1 = 2</code>, <code>5 − 2 = 3</code>, <code>7 − 3 = 4</code> — không bằng nhau nên không thể cộng thẳng một hằng số vào <code>N</code> được!',
      'Hãy nhân đôi số sách lên <b><code>2N</code></b> xem điều kỳ diệu gì xảy ra với các số dư: <code>1×2 = 2</code> (chia 3 thiếu 1!), <code>2×2 = 4</code> (chia 5 thiếu 1!), <code>3×2 = 6</code> (chia 7 thiếu 1!)!',
      'Vậy <code>2N + 1</code> chia hết cho <code>BCNN(3, 5, 7) = 105</code>! Vì <code>2N + 1</code> là số LẺ nằm trong khoảng <code>[201, 401]</code>, hãy chọn bội lẻ của 105 trong khoảng đó rồi giải ra <code>N</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 6 (106-1 .. 106-4)
  // ==========================================================================
  regPed('106-1', {
    hints: [
      'Đề bài không hề cho độ dài cạnh <code>x</code> của hình vuông bên phải mà vẫn hỏi một con số diện tích cụ thể — điều đó gợi ý mạnh mẽ rằng diện tích tam giác <code>ACF</code> không hề thay đổi dù <code>x</code> to hay nhỏ!',
      'Kẻ đường chéo <code>BF</code> của hình vuông bên phải: cả hai đường chéo <code>AC</code> và <code>BF</code> đều nghiêng góc <code>45°</code> so với đường đáy nên <b><code>BF</code> song song với <code>AC</code></b>!',
      'Giữ cố định đáy <code>AC</code> và trượt đỉnh <code>F</code> dọc đường thẳng song song <code>BF</code> về trùng với điểm <code>B</code>: diện tích <code>△ACF</code> bằng đúng diện tích tam giác vuông cân quen thuộc nào?'
    ]
  });
  regPed('106-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dấu hiệu bất biến phần giao:</b> Đề bài không cho hình chữ nhật và tam giác đè lên nhau nhiều hay ít mà bắt tính hiệu <span class="m-inline">S₁ − S₂</span> ⇒ Phần diện tích chồng lấn chắc chắn sẽ tự triệt tiêu khi lấy hiệu!</li>
        <li><b>Thủ thuật "Cộng cùng một đại lượng vào số bị trừ và số trừ":</b> Giống hệt <span class="m-inline">a − b = (a + c) − (b + c)</span>, chỉ cần ghép miền giao chung <span class="m-inline">S<sub>chung</sub></span> vào cả <span class="m-inline">S₁</span> và <span class="m-inline">S₂</span> là khôi phục nguyên vẹn hai hình ban đầu!</li>
      </ol>
    `,
    hints: [
      'Đừng lo lắng vì không biết phần hai tấm bìa đè lên nhau rộng bao nhiêu! Hãy đặt tên diện tích phần chồng lên nhau đó là <span class="m-inline">S<sub>chung</sub></span>.',
      'Nếu lấy phần chữ nhật không bị che (<span class="m-inline">S₁</span>) cộng thêm <span class="m-inline">S<sub>chung</sub></span> thì ra tròn diện tích hình nào? Tương tự <span class="m-inline">S₂ + S<sub>chung</sub></span> bằng diện tích hình nào?',
      'Ta có <span class="m-inline">S₁ + S<sub>chung</sub> = 60</span> và <span class="m-inline">S₂ + S<sub>chung</sub> = 38</span>. Hãy lấy hai đẳng thức này trừ vế theo vế!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đặc biệt hóa "Kéo hai tấm bìa tách rời hoàn toàn"):</b> Vì hiệu <span class="m-inline">S₁ − S₂</span> không phụ thuộc vị trí đặt chồng, hãy kéo trượt hai tấm bìa trên mặt bàn cho tới khi chúng <b>không còn chạm nhau</b> (<span class="m-inline">S<sub>chung</sub> = 0</span>)! Lúc đó <span class="m-inline">S₁ = 60 cm²</span> và <span class="m-inline">S₂ = 38 cm²</span> ⇒ Hiệu <span class="m-inline">S₁ − S₂ = 60 − 38 = <b>22 cm²</b></span> trong 2 giây!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tưởng phải biết diện tích phần giao nhau</div>Nhiều học sinh cố đặt hình vẽ đặc biệt như "cho phần giao bằng một nửa tam giác (19 cm²)" — thực ra thử với <code>19 cm²</code> ta có <code>S₁ = 60 − 19 = 41</code>, <code>S₂ = 38 − 19 = 19</code>, và <code>41 − 19</code> vẫn ra đúng <b>22 cm²</b>! Thử số cụ thể là cách kiểm tra kết quả tuyệt vời.`
  });
  regPed('106-3', {
    thinkingHtml: `
      <ol>
        <li><b>Nhận diện chiều cao chung giữa hai đường song song:</b> Cả 3 đỉnh <code>P, Q, R</code> tuy nằm rải rác tùy ý trên cạnh <code>CD</code>, nhưng khoảng cách từ bất kỳ điểm nào trên <code>CD</code> xuống cạnh đáy <code>AB</code> đều bằng đúng chiều rộng <code>BC = 10 cm</code>!</li>
        <li><b>Gộp 3 đáy rời thành cả chiều dài hình chữ nhật:</b> Khi ba tam giác có chung chiều cao <code>h = 10</code>, tổng diện tích của chúng chỉ phụ thuộc vào tổng ba cạnh đáy <code>AM + MN + NB = AB = 18 cm</code>!</li>
      </ol>
    `,
    hints: [
      'Đề không cho độ dài từng đoạn nhỏ <code>AM, MN, NB</code> cũng không cho vị trí <code>P, Q, R</code>! Nhưng hãy nhìn chiều cao hạ từ <code>P</code>, từ <code>Q</code> và từ <code>R</code> xuống đáy <code>AB</code>: chúng đều bằng độ dài cạnh nào?',
      'Cả 3 tam giác đều có chiều cao bằng chiều rộng hình chữ nhật <code>h = 10 cm</code>! Hãy viết biểu thức tổng diện tích <span class="m-inline">½·10·AM + ½·10·MN + ½·10·NB</span> và đặt thừa số chung!',
      'Đặt <span class="m-inline">½ × 10 = 5</span> ra ngoài, bên trong ngoặc là tổng <span class="m-inline">AM + MN + NB</span> chính bằng cả cạnh dài <code>AB = 18 cm</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Trượt cả 3 đỉnh P, Q, R chụm về cùng một điểm C!):</b> Giữ nguyên ba đáy trên <code>AB</code>, trượt từng đỉnh <code>P, Q, R</code> dọc theo đường thẳng song song <code>CD</code> về trùng khít tại góc <code>C</code>! Khi đó 3 tam giác răng cưa khép khít lại không hở khe nào, ghép thành đúng <b>1 tam giác lớn duy nhất <code>△CAB</code></b> (một nửa hình chữ nhật <code>ABCD</code>) có diện tích <span class="m-inline">(18 × 10) / 2 = <b>90 cm²</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">💡 Mở rộng cho n tam giác răng cưa bất kỳ</div>Dù chia đáy <code>AB</code> thành <code>3</code> đoạn hay <code>2026</code> đoạn nhỏ nối lên các điểm bất kỳ trên <code>CD</code>, tổng diện tích các tam giác răng cưa luôn bất biến bằng đúng <b>một nửa diện tích hình chữ nhật</b>!`
  });
  regPed('106-4', {
    hints: [
      'Muốn tính tam giác ở giữa <code>△DMN</code>, cách chuẩn nhất là lấy tổng diện tích hình chữ nhật <code>120 cm²</code> trừ đi 3 tam giác vuông ở 3 góc (đã biết 2 góc là <code>24</code> và <code>30</code>, chỉ còn thiếu góc <code>△MBN</code>)!',
      'Nửa hình chữ nhật <code>△DAB</code> có diện tích <code>120 / 2 = 60 cm²</code>, mà <code>△DAM = 24 cm²</code> chung chiều cao <code>AD</code> ⇒ Tỉ số <span class="m-inline">AM / AB = 24 / 60 = 2/5</span>, suy ra <span class="m-inline">MB / AB = 3/5</span>!',
      'Tương tự <span class="m-inline">CN / BC = 30 / 60 = 1/2 ⇒ BN / BC = 1/2</span>. Khi đó <span class="m-inline">S(MBN) = ½ · (3/5 AB) · (1/2 BC) = (3/20) × 120 = 18 cm²</span>!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 7 (107-1 .. 107-4)
  // ==========================================================================
  regPed('107-1', {
    hints: [
      'Ví dụ số <code>25</code> khi viết thêm chữ số <code>7</code> vào bên phải trở thành <code>257 = 25 × 10 + 7</code>. Vậy số <code>N</code> khi viết thêm chữ số <code>d</code> vào bên phải có giá trị đại số là gì?',
      'Số mới là <code>10N + d</code>, nên phần tăng thêm so với số cũ <code>N</code> là <code>(10N + d) − N = 9N + d = 2024</code>!',
      'Vì <code>9N</code> chia hết cho <code>9</code> và <code>0 ≤ d ≤ 9</code>, hãy chia <code>2024</code> cho <code>9</code> (hoặc cộng tổng chữ số <code>2 + 0 + 2 + 4</code>) để tìm ngay số dư <code>d</code>!'
    ]
  });
  regPed('107-2', {
    thinkingHtml: `
      <ol>
        <li><b>Thủ thuật tách khối chữ số lặp <code>ABCABC = 1001 × ABC</code>:</b> Bất kỳ số 6 chữ số nào lặp lại khối 3 chữ số đều chia hết cho <code>1001 = 7 × 11 × 13</code>, giúp hạ bài toán 6 chữ số xuống 3 chữ số trong 1 dòng!</li>
        <li><b>Tối ưu hóa có điều kiện "đôi một khác nhau":</b> Từ <code>8 × FLY = BUG ≤ 999</code> ta chặn được <code>FLY ≤ 124</code>, rồi chỉ cần thử lùi từ biên trên <code>124, 123...</code> cho tới khi không có chữ số nào trùng nhau!</li>
      </ol>
    `,
    hints: [
      'Hãy quan sát cấu trúc lặp lại: ví dụ <code>123123 = 123 × 1000 + 123 = 123 × 1001</code>. Áp dụng tương tự cho <code>FLYFLY</code> và <code>BUGBUG</code> để rút gọn phương trình!',
      'Chia hai vế cho <code>1001</code> được <code>8 × FLY = BUG</code>. Vì <code>BUG</code> chỉ có 3 chữ số (<code>≤ 999</code>), giá trị lớn nhất có thể của số 3 chữ số <code>FLY</code> là bao nhiêu?',
      '<code>999 ÷ 8 = 124</code> dư 7 nên <code>FLY ≤ 124</code>. Hãy thử <code>FLY = 124</code> trước xem 6 chữ số của <code>FLY</code> và <code>BUG</code> có đôi một khác nhau không; nếu trùng thì lùi xuống <code>123</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích từng chữ số không cần thử mò):</b> Từ <span class="m-inline">8 × FLY = BUG &lt; 1000</span> với <span class="m-inline">F ≥ 1</span> suy ra ngay <b>F = 1</b>. Để <code>FLY</code> lớn nhất và <code>L ≠ F = 1</code>, chữ số hàng chục <code>L</code> chỉ có thể là <code>2</code> (vì nếu <code>L ≥ 3 ⇒ 8 × 130 = 1040</code> có 4 chữ số!). Vậy <b>L = 2</b>. Tiếp tục chọn <code>Y</code> lớn nhất để <code>8 × 12Y &lt; 1000 ⇒ Y ∈ {4, 3, 0}</code>: tại <code>Y = 4</code> thì <code>BUG = 992</code> (trùng hai số 9 và trùng số 2); tại <code>Y = 3</code> thì <code>BUG = 984</code> (6 chữ số <code>1,2,3,9,8,4</code> phân biệt hoàn hảo ✓) ⇒ Tổng <code>123 + 984 = <b>1107</b></code>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên kiểm tra trùng chữ số ở FLY = 124!</div>Thí sinh làm vội lấy ngay <code>FLY<sub>max</sub> = 124 ⇒ BUG = 992</code> rồi cộng <code>124 + 992 = 1116</code> (đây chính là đáp án bẫy nổi tiếng nhất trong đề 2024 AMC 8 Câu 15, vì <code>BUG = 992</code> vi phạm <code>B ≠ U</code> và <code>G ≠ L</code>!).`
  });
  regPed('107-3', {
    thinkingHtml: `
      <ol>
        <li><b>Cẩn thận cộng dồn độ chênh lệch:</b> Độ chênh cho theo từng cặp liền kề (<code>+1, +2, +3</code>), nên so với bể 1 thì độ dôi thêm ở bể 2, 3, 4 phải là <b>tổng tích lũy</b>: <code>+1</code>, <code>+(1+2) = +3</code>, và <code>+(1+2+3) = +6</code>!</li>
        <li><b>Đặt ẩn trực tiếp vào đại lượng đề hỏi để chống nhầm cuối bài:</b> Có thể đặt thẳng số cá Bể 4 là <code>y</code> để khi giải xong không bao giờ quên cộng thêm 6!</li>
      </ol>
    `,
    hints: [
      'Gọi số cá ở Bể 1 là <code>x</code>. Bể 2 có <code>x + 1</code>. Cẩn thận: Bể 3 nhiều hơn <b>Bể 2</b> là 2 con, vậy Bể 3 nhiều hơn <b>Bể 1</b> là mấy con? Bể 4 nhiều hơn Bể 1 là mấy con?',
      'Bốn bể lần lượt có <code>x</code>, <code>x + 1</code>, <code>x + 3</code> và <code>x + 6</code> con cá. Hãy cộng cả 4 biểu thức này lại và cho bằng <code>90</code>!',
      'Giải <code>4x + 10 = 90</code> tìm được <code>x = 20</code> (đó mới là Bể 1!). Đọc kỹ lại câu hỏi: đề hỏi số cá ở <b>Bể thứ 4</b>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đặt ẩn trực tiếp tại Bể 4 để miễn nhiễm bẫy quên cộng 6!):</b> Gọi số cá của <b>Bể 4</b> là <code>y</code>. Lùi ngược lại:<br/>
      • Bể 3 ít hơn Bể 4 là 3 con: <code>y − 3</code>.<br/>
      • Bể 2 ít hơn Bể 3 là 2 con: <code>y − 5</code>.<br/>
      • Bể 1 ít hơn Bể 2 là 1 con: <code>y − 6</code>.<br/>
      Tổng 4 bể: <span class="m-inline">y + (y − 3) + (y − 5) + (y − 6) = 90 ⇔ 4y − 14 = 90 ⇔ 4y = 104 ⇔ y = <b>26 con cá</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy làm mất điểm oan ở câu dễ</div><b>Bẫy 1:</b> Viết nhầm 4 bể là <code>x, x+1, x+2, x+3</code> (tưởng so với Bể 1 hết) dẫn tới <code>4x + 6 = 90 ⇒ x = 21</code>!<br/><b>Bẫy 2:</b> Giải đúng <code>x = 20</code> rồi mừng quá điền luôn <code>20</code> mà quên đề hỏi Bể thứ 4 (<code>20 + 6 = 26</code>)!`
  });
  regPed('107-4', {
    hints: [
      'Gọi chữ số hàng chục là <code>a</code> (<code>1 ≤ a ≤ 9</code>) và chữ số hàng đơn vị là <code>b</code> (<code>0 ≤ b ≤ 9</code>). Giá trị số ban đầu là <code>10a + b</code>.',
      'Khi chèn chữ số <code>0</code> vào giữa <code>a</code> và <code>b</code>, chữ số <code>a</code> nhảy lên hàng trăm nên số mới có giá trị là <code>100a + b</code>!',
      'Giải phương trình <code>100a + b = 9 × (10a + b)</code> rút gọn về <code>5a = 4b</code>, rồi dựa vào tính chia hết cho 5 tìm chữ số <code>b</code> duy nhất khác 0!'
    ]
  });

  // ==========================================================================
  // LỚP 6 — DẠNG 8 (108-1 .. 108-4)
  // ==========================================================================
  regPed('108-1', {
    hints: [
      'Để tổng độ dày bằng <code>8 mm</code> từ các xu Vàng (<code>1 mm</code>) và Bạc (<code>3 mm</code>), số lượng xu Bạc <code>s</code> chỉ có thể nhận những giá trị nguyên không âm nào để <code>3s ≤ 8</code>?',
      'Chỉ có 3 trường hợp về số lượng xu Bạc: <code>s = 0</code> (8 Vàng), <code>s = 1</code> (1 Bạc + 5 Vàng = 6 đồng xu), và <code>s = 2</code> (2 Bạc + 2 Vàng = 4 đồng xu).',
      'Với <code>s = 1</code> (6 đồng xu), có 6 vị trí đặt xu Bạc. Còn với <code>s = 2</code> (4 đồng xu), có bao nhiêu cách chọn 2 trong 4 vị trí để đặt 2 đồng xu Bạc?'
    ]
  });
  regPed('108-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dùng tính chẵn lẻ khóa số lượng số hạng:</b> Tổng của <code>k</code> số lẻ chỉ là số chẵn (<code>60</code>) khi <code>k</code> là <b>số chẵn</b> (<code>k = 2, 4, 6, 8...</code>).</li>
        <li><b>Bản chất Trung bình cộng của dãy lẻ có số chẵn phần tử:</b> Khi có chẵn số lẻ liên tiếp, trung điểm chính giữa dãy là một <b>số nguyên CHẴN</b> <code>m = 60 / k</code>!</li>
      </ol>
    `,
    hints: [
      'Mỗi số hạng đều là số LẺ mà tổng bằng <code>60</code> (số CHẴN). Vậy số lượng các số hạng <code>k</code> trong tổng phải là số chẵn hay số lẻ?',
      'Số lượng số hạng <code>k</code> phải là <b>số chẵn</b> (<code>k ≥ 2</code>). Khi đó trung bình cộng <code>m = 60 / k</code> nằm chính giữa hai số lẻ trung tâm nên <code>m</code> bắt buộc phải là một <b>số nguyên CHẴN</b>!',
      'Thử lần lượt các ước chẵn <code>k = 2, 4, 6, 10...</code> của 60 xem trường hợp nào cho thương <code>m = 60/k</code> cũng là số chẵn VÀ số hạng đầu tiên <code>m − (k − 1) ≥ 1</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Dùng hiệu hai số chính phương — Định lý tổng các số lẻ đầu tiên!):</b> Mọi bạn học chuyên Toán đều biết tổng các số lẻ dương đầu tiên <span class="m-inline">1 + 3 + 5 + ··· + (2b − 1) = b²</span>! Do đó tổng một đoạn các số lẻ dương liên tiếp chính là <b>hiệu hai số chính phương</b> <span class="m-inline">b² − a² = 60</span> (với <span class="m-inline">b − a = k ≥ 2</span> và <span class="m-inline">a ≥ 0</span>):<br/>
      <span class="m-inline">(b − a)(b + a) = 60</span> (hai thừa số cùng tính chẵn lẻ ⇒ cùng chẵn và <code>b − a ≥ 2</code>):<br/>
      • <code>2 × 30 = 60 ⇒ b − a = 2, b + a = 30 ⇒ a = 14, b = 16</code> (2 số lẻ: <code>29 + 31</code> ✓).<br/>
      • <code>6 × 10 = 60 ⇒ b − a = 6, b + a = 10 ⇒ a = 2, b = 8</code> (6 số lẻ: <code>5 + 7 + ··· + 15</code> ✓).<br/>
      Hai cách phân tích chẵn×chẵn duy nhất cho đúng <b>2 cách</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy dễ nhầm trong đề 2026 AMC 8 Câu 18</div><b>Bẫy 1:</b> Chọn nhầm <code>k = 4</code> (<code>60 / 4 = 15</code>) — quên mất 4 số lẻ liên tiếp bao quanh 15 là <code>13 + 15?</code> Không phải: <code>12 + 14 + 16 + 18 = 60</code> là dãy số CHẴN, còn <code>11 + 13 + 15 + 17 = 56 ≠ 60</code>!<br/><b>Bẫy 2:</b> Lấy cả cặp <code>10 × 6 = 60</code> (<code>k = 10, m = 6</code>) làm xuất hiện các số lẻ ÂM <code>−3 + (−1) + 1 + ··· + 15 = 60</code> trái giả thiết nguyên dương!`
  });
  regPed('108-3', {
    thinkingHtml: `
      <ol>
        <li><b>Xếp lại dữ kiện thành ma trận 2 × 10:</b> Đặt <code>1..10</code> ở hàng trên và <code>11..20</code> ngay thẳng cột ở hàng dưới — hai số hơn kém nhau 10 chính là hai số nằm <b>cùng một cột</b>!</li>
        <li><b>Phát hiện bất biến tổng:</b> Chọn 10 số từ 10 cột mà mỗi cột cấm chọn cả 2 ⇒ Mỗi cột có <b>đúng 1 đại diện</b>! Chọn số ở hàng dưới chỉ đơn giản là cộng thêm <code>+10</code> vào số ở cột đó!</li>
      </ol>
    `,
    hints: [
      'Đề không hỏi "có bao nhiêu cách chọn" mà hỏi thẳng "tổng của 10 số được chọn bằng bao nhiêu" — chứng tỏ dù chọn theo cách nào thì tổng cũng luôn không đổi!',
      'Hãy ghép 20 số thành <b>10 cặp cột</b> hơn kém nhau 10 đơn vị: <code>(1, 11), (2, 12), ..., (10, 20)</code>. Vì cần chọn <code>5 + 5 = 10</code> số và không cặp nào được lấy cả hai, mỗi cặp đóng góp mấy số?',
      'Mỗi cột từ 1 đến 10 đóng góp đúng 1 số: có 5 cột lấy số gốc <code>k</code> và 5 cột lấy số <code>k + 10</code>. Vậy tổng luôn bằng <code>(1 + 2 + ··· + 10) + 5 × 10</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đặc biệt hóa chọn 1 cấu hình hợp lệ cụ thể — Xong trong 10 giây!):</b> Vì đề thi khẳng định tổng là duy nhất, ta chọn ngay cấu hình dễ cộng nhất: lấy 5 số đầu ở nhóm một <code>{1, 2, 3, 4, 5}</code> và 5 số cuối ở nhóm hai <code>{16, 17, 18, 19, 20}</code> (không có hai số nào chênh nhau 10!). Cộng từng cặp đầu-cuối: <span class="m-inline">(1+20) + (2+19) + (3+18) + (4+17) + (5+16) = 5 × 21 = <b>105</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">💡 Vẻ đẹp của Bất biến trong đề AMC 8</div>Nếu lỡ quên công thức tổng <code>1..10 = 55</code> mà tính nhầm thành <code>50</code> sẽ ra <code>100</code> (sai). Mẹo ghép 5 cặp đối xứng <code>(1+20) = 21 ⇒ 5 × 21 = 105</code> ở Cách 2 giúp kiểm tra chéo đảm bảo đúng 100%!`
  });
  regPed('108-4', {
    hints: [
      'Gọi <code>s</code> là số đồng xu Bạc (3 mm) trong phương trình <code>g + 3s = 9</code>. Trường hợp <code>s = 3, g = 0</code> (3 đồng xu Bạc chồng lên nhau) bị loại ngay vì vi phạm luật cấm!',
      'Với <code>s = 0</code> (9 xu Vàng) có 1 cách; với <code>s = 1</code> (1 xu Bạc + 6 xu Vàng = 7 xu) có 7 cách vì chỉ có 1 xu Bạc nên không thể chạm xu Bạc khác.',
      'Với <code>s = 2</code> và <code>g = 3</code> xu Vàng: hãy xếp 3 xu Vàng ra trước <code>_ V _ V _ V _</code> tạo thành <b>4 khe trống</b> (kể cả hai đầu), rồi chọn 2 trong 4 khe đó để đặt 2 xu Bạc!'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 1 (201-1 .. 201-4)
  // ==========================================================================
  regPed('201-1', {
    hints: [
      'Muốn biết "ít nhất bao nhiêu chiếc để CHẮC CHẮN 100%", ta phải tính xem trong <b>trường hợp xui xẻo nhất</b>, ta có thể rút ra tối đa bao nhiêu chiếc mà vẫn CHƯA có màu nào đạt 6 chiếc!',
      'Mục tiêu là <code>6</code> chiếc cùng màu, nên mức "sát nút mà vẫn thất bại" ở mỗi màu là <code>6 − 1 = 5</code> chiếc!',
      'Cả 3 màu Đỏ, Xanh, Đen đều có dư sức trên 5 chiếc, nên xấu nhất ta rút được <code>5 + 5 + 5 = 15</code> chiếc. Chỉ cần rút thêm <code>+1</code> chiếc nữa thì điều gì chắc chắn xảy ra?'
    ]
  });
  regPed('201-2', {
    thinkingHtml: `
      <ol>
        <li><b>Kiểm tra sức chứa từng chuồng trước khi nhân:</b> Có 4 màu bi và cần 6 viên cùng màu, nhưng màu Vàng chỉ có <b>3 viên (&lt; 5)</b>!</li>
        <li><b>Quy tắc cạn nguồn Dirichlet:</b> Chuồng nào có ít hơn <code>k − 1</code> phần tử thì kẻ đối kháng chỉ có thể nhét tối đa toàn bộ số phần tử đang có của chuồng đó rồi "hết hàng"!</li>
      </ol>
    `,
    hints: [
      'Đừng vội lấy <code>4 màu × 5 + 1 = 21</code>! Hãy nhìn kỹ số lượng bi màu Vàng trong hộp: có tất cả bao nhiêu viên bi Vàng?',
      'Màu Vàng chỉ có <code>3</code> viên nên không bao giờ rút ra được 5 viên Vàng! Trong kịch bản xấu nhất chưa màu nào đạt 6 viên, kẻ phá bĩnh rút tối đa bao nhiêu viên ở mỗi màu Vàng, Đỏ, Xanh, Trắng?',
      'Tối đa thất bại là <code>3 (Vàng) + 5 (Đỏ) + 5 (Xanh) + 5 (Trắng) = 18</code> viên. Cộng thêm viên chốt hạ <code>+1</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Áp dụng công thức trần cạn nguồn tổng quát):</b> Với các túi có số lượng <span class="m-inline">(3, 7, 9, 12)</span> và ngưỡng mục tiêu <span class="m-inline">m = 6</span>:<br/>
      <span class="m-inline">N<sub>min</sub> = 1 + min(3, 5) + min(7, 5) + min(9, 5) + min(12, 5) = 1 + 3 + 5 + 5 + 5 = <b>19 viên</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhân đồng loạt 4 × 5 + 1 = 21</div>Đây là câu bẫy kinh điển nhất trong các đề AMC 8 &amp; MATHCOUNTS: hễ thấy bài toán bốc bi/tất trong bóng tối, việc đầu tiên phải làm là <b>so sánh số lượng từng màu với ngưỡng (m − 1)</b> xem có màu nào bị cạn nguồn sớm không!`
  });
  regPed('201-3', {
    thinkingHtml: `
      <ol>
        <li><b>Khi đề không có sẵn "màu sắc", hãy tự đóng chuồng!</b> Điều kiện cần đạt là "hai số có tổng bằng 51" ⇒ Hãy gom mỗi cặp hai số cộng lại bằng 51 vào chung 1 chuồng!</li>
        <li><b>Kiểm tra xem có số nào đứng lẻ không:</b> Vì 51 là số lẻ nên từ 1 đến 50 ghép khít hoàn toàn thành <code>25</code> cặp rời nhau không thừa số trung tâm nào (khác với tổng 50 sẽ có số 25 đứng lẻ một mình!).</li>
      </ol>
    `,
    hints: [
      'Ở bài này không có màu Đỏ, Xanh, Đen sẵn — vậy cái gì đóng vai trò là các "chuồng bồ câu"? Hãy thử liệt kê các cặp số trong <code>1..50</code> có tổng bằng <code>51</code>!',
      'Ta ghép được đúng <b>25 cặp (25 chuồng)</b> rời nhau: <code>{1,50}, {2,49}, {3,48}, ..., {25,26}</code>. Nếu rút ra mà chưa có cặp nào tổng bằng 51 nghĩa là mỗi chuồng chỉ được phép có tối đa mấy thẻ?',
      'Xấu nhất ta rút <code>25</code> thẻ (mỗi chuồng đúng 1 thẻ, ví dụ rút toàn bộ <code>1..25</code>). Tấm thẻ tiếp theo chắc chắn rơi vào 1 trong 25 chuồng đã có người!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Chỉ rõ tập con cực đại không chứa cặp tổng 51):</b> Giả sử tập <code>S ⊂ {1..50}</code> không có hai phần tử nào tổng bằng 51. Với mỗi <span class="m-inline">k ∈ {1..25}</span>, tập <code>S</code> chứa nhiều nhất 1 phần tử của cặp <span class="m-inline">{k, 51 − k}</span> ⇒ <span class="m-inline">|S| ≤ 25</span>. Tập <span class="m-inline">S₀ = {1, 2, ..., 25}</span> có tổng hai số lớn nhất mới là <span class="m-inline">24 + 25 = 49 &lt; 51</span> nên <span class="m-inline">|S| = 25</span> hoàn toàn xảy ra được. Vậy cần ít nhất <span class="m-inline">25 + 1 = <b>26 thẻ</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Mở rộng cực hay: Nếu đề đổi thành "tổng bằng 50" thì sao?</div>Cẩn thận! Nếu đề hỏi "hai thẻ khác nhau có tổng bằng <b>50</b>" trên tập <code>1..50</code>: ta có 24 cặp <code>{1,49}..{24,26}</code>, còn hai thẻ <code>{25}</code> và <code>{50}</code> <b>đứng lẻ một mình</b> không ghép cặp được với ai! Lúc đó xấu nhất bốc cả 2 thẻ lẻ + 24 thẻ từ 24 cặp = 26 thẻ vẫn thất bại, phải cần tới thẻ thứ <b>27</b>!`
  });
  regPed('201-4', {
    hints: [
      'Trong hình học, muốn chứng minh luôn có 2 điểm cách nhau <code>≤ 5 cm</code>, ta phải chia hình chữ nhật <code>6 × 8</code> thành các ô nhỏ sao cho <b>khoảng cách xa nhất trong mỗi ô đúng bằng 5 cm</b>!',
      'Một hình chữ nhật nhỏ kích thước bao nhiêu thì có đường chéo bằng <code>5 cm</code>? Nhớ bộ ba Pythagore vàng <code>3 – 4 – 5</code>!',
      'Kẻ 2 đường trung bình chia bảng <code>6 × 8</code> thành <b>4 hình chữ nhật con <code>3 × 4</code></b> (mỗi ô có đường chéo 5 cm). Theo Dirichlet, cần chấm ít nhất mấy điểm vào 4 ô để chắc chắn có 1 ô chứa ≥ 2 điểm?'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 2 (202-1 .. 202-4)
  // ==========================================================================
  regPed('202-1', {
    hints: [
      'Mọi lộ trình ngắn nhất từ <code>A(0,0)</code> đến <code>B(6,4)</code> đều gồm đúng <code>6</code> bước Đông và <code>4</code> bước Bắc (tổng 10 bước). Khi chưa có rào chắn, có tất cả <span class="m-inline">C(10, 4) = 210</span> lộ trình.',
      'Thay vì đếm trực tiếp các đường né công trường, hãy đếm <b>số lộ trình đi XUYÊN QUA công trường <code>X(3,2)</code></b> rồi lấy 210 trừ đi!',
      'Đường đi qua <code>X(3,2)</code> gồm chặng 1 từ <code>(0,0) → (3,2)</code> (<span class="m-inline">C(5,2)</span> cách) nối tiếp chặng 2 từ <code>(3,2) → (6,4)</code> (<span class="m-inline">C(5,2)</span> cách). Nhớ dùng <b>quy tắc nhân</b> cho 2 chặng nối tiếp!'
    ]
  });
  regPed('202-2', {
    thinkingHtml: `
      <ol>
        <li><b>Xử lý điểm bắt buộc đi qua trước (<code>M(2,2)</code>):</b> Điểm bắt buộc chia bản đồ thành 2 bài toán con hoàn toàn độc lập nối tiếp nhau: <code>A(0,0) → M(2,2)</code> và <code>M(2,2) → B(6,4)</code>!</li>
        <li><b>Xử lý điểm cấm (<code>Y(4,3)</code>) trong miền con:</b> Kiểm tra tọa độ thấy <code>Y(4,3)</code> chỉ nằm trong hình chữ nhật chặng 2 (từ <code>(2,2)</code> đến <code>(6,4)</code>), nên chặng 1 thông suốt, còn chặng 2 áp dụng đúng đếm phần bù của Bài Mẫu!</li>
      </ol>
    `,
    hints: [
      'Vì bắt buộc phải ghé <code>M(2,2)</code>, mọi lộ trình hợp lệ được tách thành 2 chặng nối tiếp: Chặng 1 từ <code>(0,0) → (2,2)</code> và Chặng 2 từ <code>(2,2) → (6,4)</code>.',
      'Chặng 1 có <span class="m-inline">C(4,2) = 6</span> cách (không vướng công trường <code>Y(4,3)</code>). Còn ở Chặng 2 trên lưới con <code>4 × 2</code>, tổng số đường khi chưa chặn là <span class="m-inline">C(6,2) = 15</span> cách.',
      'Trong Chặng 2, trừ đi các đường đi từ <code>(2,2) → (4,3) → (6,4)</code> là <span class="m-inline">C(3,1) × C(3,1) = 9</span> đường, rồi lấy kết quả Chặng 1 nhân với Chặng 2!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Cộng số đường Pascal trực tiếp trên lưới con 4×2 từ M(2,2)):</b> Khởi tạo tại <code>M(2,2) = 6</code> cách (từ A lên). Chỉ điền bảng trong góc phải-trên <code>x ∈ [2..6], y ∈ [2..4]</code> với <code>dp[4][3] = 0</code>:<br/>
      • Hàng <code>y = 2</code>: <code>(2,2)=6 → (3,2)=6 → (4,2)=6 → (5,2)=6 → (6,2)=6</code>.<br/>
      • Hàng <code>y = 3</code>: <code>(2,3)=6 → (3,3)=12 → (4,3)=[0] → (5,3)=6 → (6,3)=12</code>.<br/>
      • Hàng <code>y = 4</code>: <code>(2,4)=6 → (3,4)=18 → (4,4)=18 → (5,4)=24 → (6,4) = 24 + 12 = <b>36 lộ trình</b></code>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trừ nhầm tất cả đường từ A → Y → B trên cả lưới lớn!</div>Một số bạn lấy <code>(Đường qua M) − (Tất cả đường từ A qua Y tới B)</code> là SAI nặng, vì có những đường đi qua <code>Y(4,3)</code> mà vốn dĩ <i>không đi qua M(2,2)</i>! Phải chỉ trừ những đường <b>vừa đi qua M vừa đi qua Y</b> (tức <code>6 × 9 = 54</code> đường từ <code>6 × 15 = 90</code> đường qua M, còn <code>90 − 54 = 36</code>)!`
  });
  regPed('202-3', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao câu 25 cuối đề 2025 AMC 8 không thể liệt kê từng đường?</b> Vì tổng số lộ trình lên tới <span class="m-inline">C(10, 5) = 252</span> đường khác nhau!</li>
        <li><b>Tư duy Ghép cặp Đối xứng (Symmetry Pairing):</b> Hễ không tính lẻ từng phần tử được thì hãy ghép mỗi đường đi <code>P</code> với ảnh phản chiếu gương <code>P'</code> của nó — tổng diện tích bên phải của cặp <code>(P, P')</code> luôn khép lại thành trọn vẹn cả hình thoi <code>5 × 5 = 25</code>!</li>
      </ol>
    `,
    hints: [
      'Xoay hình thoi 45° cho ngay ngắn thành hình vuông <code>5 × 5</code> (diện tích <code>25</code>). Mỗi đường đi từ góc dưới-trái lên góc trên-phải gồm 5 bước Ngang và 5 bước Dọc — có tất cả bao nhiêu đường đi như vậy?',
      'Có <span class="m-inline">C(10, 5) = 252</span> đường đi. Đừng tính diện tích từng đường! Với một đường đi <code>P</code> chia hình vuông thành phần trên-trái diện tích <code>A</code> và phần dưới-phải diện tích <code>B</code> (<code>A + B = 25</code>), nếu lật đối xứng đường <code>P</code> qua đường chéo thì diện tích phần bên phải của đường mới bằng bao nhiêu?',
      'Trung bình mỗi đường đi luôn quét đúng <b>một nửa diện tích hình vuông</b> là <span class="m-inline">25 / 2 = 12.5</span>! Hãy nhân <code>252</code> đường đi với <code>12.5</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đếm đóng góp của từng ô vuông đơn vị — Đổi thứ tự lấy tổng Double Counting!):</b> Trong hình vuông <code>5 × 5</code> có <code>25</code> ô đơn vị. Xét 2 ô đối xứng nhau qua đường chéo nối điểm đầu và điểm cuối (hoặc qua tâm hình vuông): một đường đi bất kỳ chứa ô thứ nhất ở phía bên phải khi và chỉ khi đường đối xứng của nó KHÔNG chứa ô đối ứng ở phía bên phải! Do đó trung bình mỗi ô đơn vị trong 25 ô xuất hiện ở phía bên phải của đúng <b>một nửa số đường đi</b> = <span class="m-inline">252 / 2 = 126</span> lần ⇒ Tổng diện tích = <span class="m-inline">25 ô × 126 lần = <b>3150</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">💡 Tầm vóc tư duy Olympic của Câu 25 AMC 8</div>Nhiều bạn sợ những đường đi tự đối xứng (có <code>R(P) = 12.5</code> sẵn) không ghép cặp được với đường khác! Nhưng nhìn theo <i>Giá trị trung bình</i> hoặc <i>Cộng <span class="m-inline">2S = ∑ [R(P) + R(P')] = 252 × 25</span></i> thì ngay cả các đường tự đối xứng (<span class="m-inline">P' = P</span>) vẫn thỏa mãn <span class="m-inline">R(P) + R(P) = 25</span> hoàn hảo không lệch 1 đơn vị nào!`
  });
  regPed('202-4', {
    hints: [
      'Trên lưới <code>5 × 5</code> với điều kiện mọi bước đi đều giữ <code>y ≤ x</code>, hãy thử dùng quy tắc cộng Pascal từ <code>(0,0) = 1</code> cho vài cột đầu (ghi <code>0</code> ở mọi điểm phía trên đường chéo <code>y &gt; x</code>)!',
      'Bạn sẽ thấy các số trên đường chéo chính <code>(0,0), (1,1), (2,2), (3,3), (4,4)</code> lần lượt là <code>1, 1, 2, 5, 14</code> — đây chính là dãy <b>Số Catalan</b>!',
      'Cộng nốt cột <code>x = 5</code> từ dưới lên (hoặc áp dụng công thức Số Catalan <span class="m-inline">C₅ = C(10, 5) / (5 + 1)</span>) để chốt kết quả tại <code>(5, 5)</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 3 (203-1 .. 203-4)
  // ==========================================================================
  regPed('203-1', {
    hints: [
      'Đặt điểm tựa của thanh đòn bẩy tại nồng độ mục tiêu <code>25%</code>: bình A (<code>15%</code>) cách điểm tựa <code>10%</code>, còn bình B (<code>40%</code>) cách điểm tựa <code>15%</code>.',
      'Theo quy tắc đòn bẩy Archimedes, bên nào có cánh tay đòn DÀI HƠN thì khối lượng/thể tích cần dùng phải NHỎ HƠN theo tỉ lệ nghịch!',
      'Lập tích cân bằng mô-men hai vế quanh mốc 25%: <code>300 × (25 − 15) = V_B × (40 − 25)</code> và giải tìm <code>V_B</code>!'
    ]
  });
  regPed('203-2', {
    thinkingHtml: `
      <ol>
        <li><b>Định nghĩa bất di bất dịch của Vận tốc trung bình:</b> <span class="m-inline">v<sub>tb</sub> = (Tổng quãng đường) / (Tổng thời gian)</span>, tuyệt đối không phải trung bình cộng của hai vận tốc trừ khi hai chặng đi trong <i>cùng một khoảng thời gian</i>!</li>
        <li><b>Vì sao vận tốc trung bình nghiêng về phía 15 km/h?</b> Vì lượt lên đèo đi chậm một nửa (15 vs 30) nên chiếc xe phải dành <b>gấp đôi thời gian</b> ở tốc độ 15 km/h so với tốc độ 30 km/h!</li>
      </ol>
    `,
    hints: [
      'Cẩn thận! Nếu bạn lấy <code>(15 + 30) ÷ 2 = 22.5</code> là rơi thẳng vào bẫy lớn nhất của bài toán chuyển động!',
      'Quãng đường lên đèo và xuống đèo bằng nhau mà chưa cho số cụ thể — hãy chọn thử chiều dài con đèo là một số chia hết cho cả 15 và 30, ví dụ <b><code>30 km</code></b>!',
      'Với đèo dài <code>30 km</code>: lên đèo mất <code>2 giờ</code>, xuống đèo mất <code>1 giờ</code>. Hãy lấy tổng quãng đường cả đi lẫn về (<code>60 km</code>) chia cho tổng thời gian (<code>3 giờ</code>)!'
    ],
    secondWayHtml: `
      <p><b>Cách 3 (Công thức Trung bình điều hòa tổng quát <span class="m-inline">2v₁v₂ / (v₁ + v₂)</span>):</b> Với mọi chuyến đi khứ hồi cùng quãng đường <code>S</code> ở hai vận tốc <span class="m-inline">v₁, v₂</span>:<br/>
      <span class="m-inline">v<sub>tb</sub> = ${frac('2S', 'S/v₁ + S/v₂')} = ${frac('2 v₁ v₂', 'v₁ + v₂')} = ${frac('2 × 15 × 30', '15 + 30')} = ${frac('900', '45')} = <b>20 km/h</b></span> (luôn nhỏ hơn hoặc bằng trung bình cộng <code>22.5 km/h</code> theo bất đẳng thức AM–HM!).</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Phân biệt "Cùng quãng đường" vs. "Cùng thời gian"</div>• Đi 2 giờ đầu ở <code>15 km/h</code> và 2 giờ sau ở <code>30 km/h</code> (<b>cùng thời gian</b>) ⇒ <span class="m-inline">v<sub>tb</sub> = (15+30)/2 = 22.5 km/h</span>.<br/>• Đi lên đèo ở <code>15 km/h</code> rồi về đúng đèo đó ở <code>30 km/h</code> (<b>cùng quãng đường</b>) ⇒ <span class="m-inline">v<sub>tb</sub> = 2·15·30/(15+30) = <b>20 km/h</b></span>!`
  });
  regPed('203-3', {
    thinkingHtml: `
      <ol>
        <li><b>Nhận diện bài toán trung bình có trọng số:</b> Điểm trung bình chung <code>21.0</code> chính là điểm tựa thăng bằng giữa Phòng A (<code>19.0</code> điểm, nặng <code>18</code> học sinh) và Phòng B (<code>24.0</code> điểm, nặng <span class="m-inline">n<sub>B</sub></span> học sinh).</li>
        <li><b>Giải nhẩm không cần tổng điểm:</b> Tổng độ thiếu điểm của Phòng A so với mốc 21 phải bù khít bằng tổng độ thừa điểm của Phòng B so với mốc 21!</li>
      </ol>
    `,
    hints: [
      'So với mức điểm trung bình chung <code>21.0</code>, mỗi học sinh ở Phòng A (trung bình <code>19.0</code>) đang bị thiếu bao nhiêu điểm? Và mỗi học sinh Phòng B (trung bình <code>24.0</code>) đang dư ra bao nhiêu điểm?',
      'Mỗi bạn Phòng A thiếu <code>2</code> điểm, nên cả <code>18</code> bạn Phòng A đang thiếu tổng cộng <code>18 × 2 = 36</code> điểm so với mức trung bình chung!',
      'Để kéo trung bình chung lên đúng <code>21.0</code>, Phòng B (mỗi bạn dư <code>3</code> điểm) phải bù đủ đúng <code>36</code> điểm đó ⇒ Cần bao nhiêu học sinh ở Phòng B?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Lập phương trình tổng điểm truyền thống để kiểm chứng):</b> Tổng số điểm của 18 bạn Phòng A là <span class="m-inline">18 × 19 = 342</span> điểm. Gọi Phòng B có <code>x</code> học sinh (tổng điểm <code>24x</code>). Điểm trung bình toàn CLB là 21 nên:<br/>
      <span class="m-inline">${frac('342 + 24x', '18 + x')} = 21 ⇔ 342 + 24x = 378 + 21x ⇔ 3x = 36 ⇔ x = <b>12 học sinh</b></span> (thấy ngay Cách 1 Đòn bẩy tránh được toàn bộ phép nhân số có 3 chữ số!).</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc nhầm câu hỏi sang "Tổng số học sinh cả CLB"</div>Sau khi tính ra Phòng B có <code>12</code> học sinh, hãy liếc lại câu hỏi cuối đề: đề hỏi <b>"Phòng B có bao nhiêu học sinh"</b> (điền <code>12</code>) chứ không hỏi tổng cả hai phòng (<code>18 + 12 = 30</code>)!`
  });
  regPed('203-4', {
    hints: [
      'Đừng tính phần trăm chồng chéo mà dễ nhầm: hãy tính thẳng ra <b>số gam muối nguyên chất</b> có trong bình <code>400 ml</code> ban đầu (<code>400 × 20% = 80</code> đơn vị muối)!',
      'Lần 1 múc bỏ đi <code>100 ml</code> từ <code>400 ml</code> (bỏ đi 1/4 lượng muối, còn <code>60</code> muối) rồi đổ nước lã 0% vào nên bình vẫn có <code>60</code> muối trong <code>400 ml</code> (tức nồng độ <code>15%</code>).',
      'Lần 2 lại múc bỏ đi 1/4 của <code>60</code> muối (còn <code>45</code> muối) rồi đổ thêm <code>100 ml</code> dung dịch <code>35%</code> (chứa <code>35</code> muối). Tổng lượng muối mới trong <code>400 ml</code> là bao nhiêu?'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 4 (204-1 .. 204-4)
  // ==========================================================================
  regPed('204-1', {
    hints: [
      'Một đường gấp khúc bò qua 2 mặt phẳng của hình hộp sẽ duỗi thành <b>đoạn thẳng ngắn nhất</b> nếu ta mở phẳng 2 mặt đó ra cùng một mặt phẳng 2D!',
      'Với ba kích thước <code>12, 5, 4</code>, có 3 cách ghép cặp thành tam giác vuông: <code>12</code> với <code>(5+4)</code>; <code>5</code> với <code>(12+4)</code>; hoặc <code>4</code> với <code>(12+5)</code>.',
      'Để cạnh huyền Pythagore nhỏ nhất, hãy giữ riêng cạnh dài nhất <code>12</code> và cộng gộp hai cạnh nhỏ nhất <code>5 + 4 = 9</code>: tính <span class="m-inline">√(12² + 9²)</span>!'
    ]
  });
  regPed('204-2', {
    thinkingHtml: `
      <ol>
        <li><b>Mặt xung quanh hình trụ thực chất là một tờ giấy cuộn tròn:</b> Cắt dọc thân cột cao <code>7 m</code> có chu vi <code>12 m</code> và trải phẳng 1 vòng ta được hình chữ nhật <code>12 m × 7 m</code>.</li>
        <li><b>Xử lý dây quấn <code>k = 2</code> vòng liên tiếp:</b> Thay vì để dây nhảy từ mép phải vòng về mép trái trên 1 tờ giấy, hãy dán nối tiếp <b>2 tờ giấy <code>12 × 7</code></b> sát cạnh nhau thành một hình chữ nhật rộng <code>24 m × 7 m</code> — sợi dây xoắn ốc duỗi thẳng tắp thành 1 đường chéo duy nhất!</li>
      </ol>
    `,
    hints: [
      'Nếu sợi dây chỉ quấn đúng <b>1 vòng</b> từ chân cột lên đỉnh cột, khi cắt dọc mặt trụ trải phẳng ra ta được hình chữ nhật kích thước <code>12 m × 7 m</code>.',
      'Vì sợi dây quấn đều <b>2 vòng trọn vẹn</b> quanh cột trong suốt chiều cao <code>7 m</code>, mỗi vòng đi lên đúng nửa chiều cao (<code>3.5 m</code>) — hoặc tương đương trải nối tiếp 2 vòng chu vi thành bề ngang <code>2 × 12 = 24 m</code>!',
      'Áp dụng Định lý Pythagore cho tam giác vuông có hai cạnh góc vuông là <code>24 m</code> và <code>7 m</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Chia đôi theo tính đối xứng của mỗi vòng quấn):</b> Vì dây quấn đều 2 vòng giống hệt nhau trên tổng chiều cao <code>7 m</code>, nên ở vòng thứ nhất dây leo từ độ cao <code>0 m</code> lên đúng trung điểm cao <code>3.5 m</code>! Trải phẳng 1 vòng có ngang <code>12 m</code> và cao <code>3.5 m</code>: độ dài 1 vòng dây là <span class="m-inline">√(12² + 3.5²) = √(144 + 12.25) = √156.25 = 12.5 m</span> ⇒ Tổng 2 vòng là <span class="m-inline">2 × 12.5 = <b>25 m</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy hay gặp khi giải bài Dây quấn Hình trụ</div><b>Bẫy 1:</b> Nhầm chu vi <code>12 m</code> thành bán kính rồi nhân thêm <code>2π</code>! Đề đã cho sẵn <b>chu vi đáy = 12 m</b> chính là bề ngang hình trải phẳng.<br/><b>Bẫy 2:</b> Tính 1 vòng <span class="m-inline">√(12² + 7²) = √193</span> rồi nhân đôi — SAI vì nhân đôi cả chiều cao thành 14 m thay vì chỉ nhân đôi chu vi ngang!`
  });
  regPed('204-3', {
    thinkingHtml: `
      <ol>
        <li><b>Hiểu cấu trúc 1 viên gạch đơn:</b> Hai mặt tô đậm có chung 1 cạnh trên khối lập phương tạo thành một "góc vuông lõm/lồi 90°" giống bìa một cuốn sách mở vuông góc.</li>
        <li><b>Điều kiện giấu sạch mọi mặt tô đậm:</b> Cứ mỗi mặt tô đậm phải được dán úp khít vào một mặt tô đậm khác! Để không bị hở dây chuyền mãi ra ngoài, các góc 90° tô đậm phải quay chụm quanh <b>cùng một cạnh trục chung</b> khép kín đủ một vòng tròn <code>360°</code>!</li>
      </ol>
    `,
    hints: [
      'Thử với 2 khối lập phương: nếu dán úp 1 mặt tô đậm của khối A vào 1 mặt tô đậm của khối B, thì khối A vẫn còn lộ 1 mặt tô đậm và khối B cũng còn lộ 1 mặt tô đậm (vì mỗi khối có 2 mặt đậm vuông góc nhau)!',
      'Thử với 3 khối lập phương xếp thành hình chữ L: tổng số mặt tô đậm là <code>3 × 2 = 6</code> mặt, muốn giấu hết cần <b>3 cặp mặt dán khít nhau</b>. Liệu 3 khối lập phương trên lưới vuông 90° có tạo thành vòng dán khép kín 3 cặp mặt được không?',
      'Trên lưới góc vuông 90°, không tồn tại chu trình lẻ độ dài 3! Phải chụm <b>4 khối lập phương</b> thành bảng vuông <code>2 × 2 × 1</code> xoay cả 4 góc tô đậm hướng vào trục tâm ở giữa (<code>4 × 90° = 360°</code>)!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Lý thuyết Đồ thị hai phía trên lưới 3D — Chứng minh chặt chẽ loại N = 3):</b> Xem tâm mỗi khối lập phương là một đỉnh trên lưới nguyên <span class="m-inline">ℤ³</span>, và mỗi cặp mặt tô đậm dán khít nhau là một cạnh nối hai đỉnh kề nhau. Vì mỗi khối có đúng 2 mặt tô đậm đều phải được dán kín, đồ thị các cạnh dán phải có <b>mọi đỉnh đều bậc 2</b> — tức là hợp của các <b>chu trình khép kín</b>! Trên lưới vuông <span class="m-inline">ℤ³</span> (đồ thị hai phía chẵn-lẻ), mọi chu trình khép kín đều có độ dài CHẴN và <code>≥ 4</code> ⇒ Cần ít nhất <b>4 khối lập phương</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm chẵn số mặt mà tưởng 2 khối hoặc 3 khối dán được!</div>Nhiều bạn thấy 2 khối có <code>2×2 = 4</code> mặt đậm (chẵn) tưởng úp được vào nhau — quên mất hai khối lập phương cứng chỉ chạm nhau tối đa <b>1 cặp mặt</b>! Còn 3 khối chỉ chạm nhau tối đa <b>2 cặp mặt</b> (hình chữ L), không bao giờ đóng nổi cặp mặt thứ 3!`
  });
  regPed('204-4', {
    hints: [
      'Đọc cực kỹ điều kiện thực tế của cây cột: mặt đáy gắn chặt xuống sàn và mặt trên kịch sát trần nhà! Vậy chú kiến có được bò băng qua mặt nắp <code>16 × 8</code> như hộp quà để trên bàn không?',
      'Mặt trên và mặt dưới đều bị khóa kín! Chú kiến chỉ được bò trên <b>4 bức tường thẳng đứng xung quanh cột</b> (gồm các mặt <code>16 × 7</code> và <code>8 × 7</code>).',
      'Trải phẳng 2 bức tường đứng kề nhau nối từ góc chân <code>A</code> tới góc trần đối diện <code>B</code> thành một hình chữ nhật duy nhất rộng <code>16 + 8 = 24 dm</code> và cao <code>7 dm</code>, rồi dùng Pythagore!'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 5 (205-1 .. 205-4)
  // ==========================================================================
  regPed('205-1', {
    hints: [
      'Thay vì vẽ tia sáng dội qua dội lại dễ nhầm góc, hãy tưởng tượng mỗi lần tia chạm gương là nó đi xuyên thẳng sang một <b>căn phòng ảo đối xứng</b> bên kia gương!',
      'Tia bắn góc <code>45°</code> từ <code>(0,0)</code> trở thành đường thẳng <code>y = x</code>. Các góc phòng ảo có tọa độ <code>(6m, 4n)</code>. Điểm góc đầu tiên nằm trên đường <code>y = x</code> có tọa độ bao nhiêu?',
      '<code>BCNN(6, 4) = 12</code> nên tia tới góc ảo <code>(12, 12)</code> (gồm <code>2</code> phòng ngang và <code>3</code> phòng dọc). Trên đường đi nó cắt qua <code>(2 − 1)</code> vách dọc và <code>(3 − 1)</code> vách ngang!'
    ]
  });
  regPed('205-2', {
    thinkingHtml: `
      <ol>
        <li><b>Rút gọn tỉ số kích thước phòng trước khi tính:</b> Phòng <code>15 m × 9 m</code> khi thu nhỏ đồng dạng đi <code>ƯCLN(15, 9) = 3</code> lần sẽ có đường đi tia laser 45° giống hệt phòng chuẩn <code>5 m × 3 m</code>!</li>
        <li><b>Áp dụng công thức nhân bản gương:</b> Đi qua <code>3</code> phòng ngang (<code>3×15 = 45</code>) và <code>5</code> phòng dọc (<code>5×9 = 45</code>) ⇒ Tổng số lần chạm vách là <code>(3 − 1) + (5 − 1) = 6</code>!</li>
      </ol>
    `,
    hints: [
      'Áp dụng phương pháp nhân bản phòng gương cho tia 45° (<code>y = x</code>): bạn cần tìm <code>L = BCNN(15, 9)</code> để biết tọa độ góc ảo đầu tiên <code>(L, L)</code>!',
      '<code>15 = 3 × 5</code> và <code>9 = 3 × 3</code> nên <code>BCNN(15, 9) = 45</code>. Vậy tia laser đi xuyên qua mấy phòng theo chiều ngang (<code>45 ÷ 15</code>) và mấy phòng theo chiều dọc (<code>45 ÷ 9</code>)?',
      'Qua <code>3</code> phòng ngang thì cắt <code>3 − 1 = 2</code> vách gương dọc; qua <code>5</code> phòng dọc thì cắt <code>5 − 1 = 4</code> vách gương ngang. Cộng lại ra tổng số lần phản xạ!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Bất biến đồng dạng tỉ lệ <span class="m-inline">p' : q'</span> — Nhẩm trong 3 giây!):</b> Chia cả hai kích thước <code>15</code> và <code>9</code> cho <code>ƯCLN(15, 9) = 3</code>, ta được cặp số nguyên tố cùng nhau <span class="m-inline">(p', q') = (5, 3)</span>. Mọi phòng gương góc 45° có tỉ lệ cạnh nguyên tố cùng nhau <span class="m-inline">p' : q'</span> luôn có số lần phản xạ đúng bằng <span class="m-inline">p' + q' − 2 = 5 + 3 − 2 = <b>6 lần</b></span> (và vì cả <code>3, 5</code> đều lẻ nên tia kết thúc ở góc chéo đối diện <code>C(15, 9)</code>)!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên trừ 2 ở điểm đầu/cuối hoặc lấy BCNN sai (15×9 = 135)</div>Nếu quên rút gọn cho <code>ƯCLN = 3</code> mà lấy <code>15 + 9 − 2 = 22</code> là sai gấp gần 4 lần (vì tia đã đâm trúng góc ngay từ mốc <code>45 m</code> rồi và dừng lại chứ không đi tới <code>135 m</code>!).`
  });
  regPed('205-3', {
    thinkingHtml: `
      <ol>
        <li><b>Phá bỏ giới hạn góc 45°:</b> Phương pháp nhân bản gương KHÔNG HỀ yêu cầu tia phải bắn góc 45°! Với mọi góc bắn đi từ <code>(0,0)</code> qua <code>(3,2)</code>, tia thẳng trong không gian gương ảo đơn giản có phương trình <span class="m-inline">y = ${frac('2','3')}x</span>!</li>
        <li><b>Tìm điểm lưới góc phòng đầu tiên trên tia:</b> Thay tọa độ góc ảo <code>x = 12m, y = 10n</code> vào <span class="m-inline">2x = 3y</span> để tìm cặp nguyên dương <code>(m, n)</code> nhỏ nhất!</li>
      </ol>
    `,
    hints: [
      'Trong không gian phòng gương trải phẳng, tia laser xuất phát từ <code>(0,0)</code> đi qua <code>(3,2)</code> là tia thẳng có tỉ số <span class="m-inline">y / x = 2 / 3</span> (cứ tiến ngang 3 m thì tiến dọc 2 m).',
      'Các góc phòng ảo trong lưới nhân bản có tọa độ <code>(12m, 10n)</code> với <code>m, n</code> nguyên dương. Hãy thay <code>x = 12m, y = 10n</code> vào đẳng thức <code>2x = 3y</code>!',
      'Từ <code>24m = 30n ⇔ 4m = 5n</code>, cặp nguyên dương nhỏ nhất là <code>m = 5</code> (5 phòng ngang) và <code>n = 4</code> (4 phòng dọc). Số vách gương bị cắt là <code>(m − 1) + (n − 1)</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Co giãn hệ trục đưa bài toán góc xiên về lại đúng bài góc 45°!):</b> Đổi đơn vị đo chiều ngang theo bước <code>3 m</code> (phòng rộng <code>12 / 3 = 4</code> đơn vị mới) và đơn vị đo chiều dọc theo bước <code>2 m</code> (phòng cao <code>10 / 2 = 5</code> đơn vị mới)! Trong hệ đơn vị mới này, điểm <code>(3, 2)</code> trở thành <code>(1, 1)</code> — tức là tia laser lại đi <b>đúng góc 45°</b> trong phòng <code>4 × 5</code> (nguyên tố cùng nhau) ⇒ Số lần phản xạ là <span class="m-inline">4 + 5 − 2 = <b>7 lần</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">💡 Kiểm tra xem tia có đi qua góc phòng nào sớm hơn không</div>Vì <code>ƯCLN(m, n) = ƯCLN(5, 4) = 1</code>, không có bất kỳ cặp nguyên dương nhỏ hơn nào thỏa mãn <code>4m = 5n</code>, nên tia chắc chắn không chạm góc nào trên đường đi và không bao giờ đập trúng giao điểm của vách ngang với vách dọc trước đích!`
  });
  regPed('205-4', {
    hints: [
      'Cộng độ dài từng đoạn zíc-zắc là bất khả thi nếu không biết vị trí từng điểm dội! Hãy duỗi thẳng toàn bộ đường bay bằng <b>Nhân bản gương</b> trên tia <span class="m-inline">y = (3/4)x</span>!',
      'Thay tọa độ góc phòng ảo <code>(8m, 9n)</code> vào <code>3x = 4y</code>: <code>24m = 36n ⇔ 2m = 3n</code> ⇒ Nghiệm nguyên dương nhỏ nhất là <code>m = 3, n = 2</code>, cho tọa độ góc đích ảo là <code>(24, 18)</code>!',
      'Phép đối xứng gương giữ nguyên 100% độ dài đường đi, nên tổng quãng đường laser bay chính là độ dài đoạn thẳng từ <code>(0, 0)</code> đến <code>(24, 18)</code>: tính <span class="m-inline">√(24² + 18²)</span>!'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 6 (206-1 .. 206-4)
  // ==========================================================================
  regPed('206-1', {
    hints: [
      'Đừng mất công vẽ thử 31 viên Domino trên giấy! Trên bàn cờ vua chuẩn <code>8 × 8</code> (32 ô Sáng, 32 ô Tối), một viên Domino <code>2 × 1</code> đặt ở bất kỳ đâu luôn che mấy ô Sáng và mấy ô Tối?',
      'Mỗi viên Domino luôn che đúng <b>1 ô Sáng + 1 ô Tối</b>, nên 31 viên Domino bắt buộc phải che đúng <code>31</code> ô Sáng và <code>31</code> ô Tối.',
      'Hãy kiểm tra màu của 2 ô ở <b>hai góc đối diện theo đường chéo</b> vừa bị cắt bỏ: chúng trái màu nhau hay cùng màu với nhau?'
    ]
  });
  regPed('206-2', {
    acceptedAnswers: ['khong', 'không', 'no', 'khong the', 'không thể', 'khong lat duoc', 'không lát được'],
    thinkingHtml: `
      <ol>
        <li><b>Tại sao tô 2 màu Đen – Trắng thông thường không giải được bài gạch 3×1?</b> Vì thanh <code>3 × 1</code> phủ 2 Đen + 1 Trắng hoặc 1 Đen + 2 Trắng không cố định!</li>
        <li><b>Nâng cấp lên Tô 3 màu đồng dư <code>(r + c) mod 3</code>:</b> Ba ô liên tiếp theo hàng ngang hay cột dọc luôn có tổng tọa độ là 3 số nguyên liên tiếp, nên chắc chắn chứa đủ <b>1 ô màu 0, 1 ô màu 1 và 1 ô màu 2</b>!</li>
      </ol>
    `,
    hints: [
      'Trên bàn cờ <code>8 × 8</code> bỏ đi 1 ô góc trên-trái <code>(0,0)</code> còn lại <code>63</code> ô (chia hết cho 3!). Nhưng đừng vội trả lời "Có" — với thanh thẳng <code>3 × 1</code>, hãy thử tô bàn cờ bằng <b>3 màu 0, 1, 2</b> theo quy tắc tuần hoàn!',
      'Đánh số hàng <code>r = 0..7</code>, cột <code>c = 0..7</code> và tô mỗi ô bằng số dư <span class="m-inline">(r + c) mod 3 ∈ {0, 1, 2}</span>. Mọi viên gạch thẳng <code>3 × 1</code> luôn phủ đúng 1 ô màu 0, 1 ô màu 1 và 1 ô màu 2!',
      'Vậy nếu lát được bằng 21 viên gạch <code>3 × 1</code> thì số ô còn lại của cả 3 màu phải đều bằng <code>21</code>! Hãy đếm xem trên bảng <code>8 × 8</code> ban đầu có bao nhiêu ô màu 0, màu 1, màu 2 — sau khi xóa ô <code>(0,0)</code> (màu 0) thì 3 màu có bằng nhau không?!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tô màu theo cột <code>c mod 3</code> siêu nhanh không cần cộng tọa độ!):</b> Đánh nhãn các cột 1..8 lần lượt là <code>1, 2, 0, 1, 2, 0, 1, 2</code> (có 3 cột nhãn 1 = 24 ô, 3 cột nhãn 2 = 24 ô, và chỉ có 2 cột nhãn 0 = 16 ô). Mỗi thanh <code>3 × 1</code> đặt ngang phủ <code>(1, 1, 1)</code> ở ba nhãn; đặt dọc phủ 3 ô cùng một nhãn ⇒ Số lượng ô mỗi nhãn phủ được phải <b>cùng số dư khi chia cho 3</b>! Nhưng sau khi khoét góc cột 1, số ô 3 nhãn là <code>(23, 24, 16)</code> có số dư mod 3 là <code>(2, 0, 1)</code> đôi một khác nhau ⇒ <b>Tuyệt đối không thể lát</b>! <i>(Chỉ lát được nếu khoét 1 trong 4 ô giao của hàng {3, 6} và cột {3, 6}!)</i></p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy thấy 63 chia hết cho 3 liền kết luận "Lát được"</div>Thậm chí nhiều học sinh vẽ thử nháp tưởng lát được rồi đếm nhầm! Trên bảng <code>8 × 8</code> theo màu <span class="m-inline">(r+c) mod 3</span> có <code>21</code> ô màu 0, <code>22</code> ô màu 1 và <code>21</code> ô màu 2 — nghĩa là chỉ khi xóa một ô thuộc <b>màu 1</b> (như ô <code>(2, 2)</code> tính từ 0, tức hàng 3 cột 3!) mới đưa về <code>(21, 21, 21)</code>; còn xóa ô góc <code>(0,0)</code> (màu 0) làm lệch thành <code>(20, 22, 21)</code> nên bất khả thi!`
  });
  regPed('206-3', {
    thinkingHtml: `
      <ol>
        <li><b>Dịch tính chia hết của tích sang vị trí đặt số:</b> Vì 3 là số nguyên tố, một hàng (hoặc cột) KHÔNG chia hết cho 3 khi không chứa bất kỳ bội số nào của 3; ngược lại chỉ cần dính 1 bội số của 3 là cả hàng và cột đó bị tính!</li>
        <li><b>Gom cụm tối ưu trên lưới:</b> Muốn tốn ít hàng <code>r</code> và ít cột <code>c</code> bị chia hết cho 3 nhất, phải nhốt toàn bộ <code>81 / 3 = 27</code> bội số của 3 vào gọn trong phần giao chữ nhật <code>r × c</code>!</li>
      </ol>
    `,
    hints: [
      'Từ <code>1</code> đến <code>81</code> có tất cả bao nhiêu số chia hết cho <code>3</code>? Và khi nào thì tích của 9 số trên một hàng chia hết cho 3?',
      'Có <code>81 ÷ 3 = 27</code> số chia hết cho 3. Nếu chỉ có đúng <code>r</code> hàng và <code>c</code> cột có tích chia hết cho 3, thì cả 27 số này bắt buộc phải nằm trọn trong các ô thuộc giao của <code>r</code> hàng đó và <code>c</code> cột đó!',
      'Giao của <code>r</code> hàng và <code>c</code> cột có đúng <code>r × c</code> ô, nên cần <code>r × c ≥ 27</code>. Hãy tìm tổng <code>r + c</code> nhỏ nhất thỏa mãn <code>r × c ≥ 27</code> (thử <code>r + c = 10 → 5×5 = 25</code> đã đủ 27 ô chưa?)!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Bất đẳng thức AM-GM chặn dưới trực tiếp trong 5 giây):</b> Từ điều kiện <span class="m-inline">r · c ≥ 27</span> với <code>r, c</code> nguyên dương, theo BĐT Cauchy (AM-GM):<br/>
      <span class="m-inline">r + c ≥ 2√(r · c) ≥ 2√27 = 2 × 5.196... ≈ 10.39</span>.<br/>
      Vì <code>r + c</code> là số nguyên nên bắt buộc <b><code>r + c ≥ 11</code></b>! Đẳng thức đạt được ngay tại <code>r = 5, c = 6</code> (<code>5 × 6 = 30 ≥ 27</code>).</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy gom vào hình vuông 6 × 6 rồi trả lời 6 + 6 = 12!</div>Một số bạn chỉ thử hình vuông cùng cạnh: thấy <code>5 × 5 = 25 &lt; 27</code> không đủ liền nhảy lên <code>6 × 6 = 36</code> và khoanh nhầm đáp án <code>12</code>, quên mất hình chữ nhật lệch 1 đơn vị <b><code>5 × 6 = 30 ≥ 27</code></b> chỉ tốn <code>5 + 6 = <b>11</b></code> hàng và cột!`
  });
  regPed('206-4', {
    acceptedAnswers: ['khong', 'không', 'khong the', 'không thể', 'no', 'khong co', 'không có'],
    hints: [
      'Tô bàn cờ <code>5 × 5</code> xen kẽ Đen – Trắng như bàn cờ vua (ô xuất phát <code>(1,1)</code> màu Đen). Hãy thử đặt quân Mã nhảy 1 nước chữ L bất kỳ xem nó đáp xuống ô màu gì?',
      'Mọi nước nhảy chữ L của quân Mã luôn đổi màu ô đứng: <b>Đen → Trắng → Đen → Trắng...</b>! Vậy sau số bước CHẴN quân Mã ở ô màu gì, và sau số bước LẺ quân Mã ở ô màu gì?',
      'Để đi qua hết 25 ô rồi quay về đúng ô xuất phát <code>(1,1)</code> cần tổng cộng đúng <b>25 nước nhảy</b> (25 là số LẺ!). Ở nước thứ 25 quân Mã bắt buộc đáp xuống ô màu gì?'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 7 (207-1 .. 207-4)
  // ==========================================================================
  regPed('207-1', {
    hints: [
      'Xét một ngọn núi rời dạng tam giác có đỉnh vuông <code>90°</code> ở trên và hai sườn dốc <code>45°</code>: nếu chiều cao từ đỉnh xuống mặt đất là <code>H</code>, thì cạnh đáy dưới mặt đất dài gấp mấy lần <code>H</code>?',
      'Đáy dài <code>2H</code> nên diện tích mỗi ngọn núi bằng đúng bình phương chiều cao: <span class="m-inline">S = ½ × 2H × H = H²</span>! Vậy hai ngọn núi cao <code>8</code> và <code>12</code> có diện tích riêng là <code>64</code> và <code>144</code>.',
      'Phần hai ngọn núi đè lên nhau ở giữa cũng có hai sườn 45° cắt nhau vuông góc ở độ cao <code>h</code> nên diện tích phần giao chính là <code>h²</code>! Lập phương trình <code>64 + 144 − h² = 183</code>!'
    ]
  });
  regPed('207-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dùng tỉ lệ tổng thể chốt mục tiêu trước:</b> Phần tô đậm bằng phần không tô đậm bên trong hình tròn lớn bán kính 3 (diện tích <code>9π</code>) ⇒ Phần tô đậm phải bằng đúng một nửa là <code>4.5π</code>!</li>
        <li><b>Tách 2 vùng tô đậm không giao nhau:</b> Vùng 1 là cả vành khăn trong (<code>1 ≤ r ≤ 2</code>) đã cố định bằng <code>3π</code>; vậy vùng quạt ở vành khăn ngoài (<code>2 ≤ r ≤ 3</code>, cả vòng là <code>5π</code>) chỉ cần đóng góp thêm <code>4.5π − 3π = 1.5π</code>!</li>
      </ol>
    `,
    hints: [
      'Hình tròn ngoài cùng có bán kính <code>3</code> nên tổng diện tích là <code>9π</code>. Để miền tô đậm bằng đúng miền trắng thì miền tô đậm phải có diện tích bằng mấy <code>π</code>?',
      'Cần <span class="m-inline">S<sub>đậm</sub> = 4.5π</span>. Trong đó riêng hình vành khăn nằm giữa bán kính <code>1</code> và <code>2</code> đã đóng góp <span class="m-inline">π(2² − 1²) = 3π</span> rồi! Vậy mảnh quạt ở vành ngoài cần có diện tích bao nhiêu?',
      'Cả vành khăn ngoài có diện tích <span class="m-inline">π(3² − 2²) = 5π</span>, mà mảnh quạt góc <code>∠BOC</code> chiếm <span class="m-inline">1.5π</span> ⇒ Tỉ lệ góc là <span class="m-inline">1.5 / 5 = 3/10</span> của <code>360°</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Loại bỏ hoàn toàn chữ π bằng đơn vị diện tích tương đối!):</b> Đặt diện tích hình tròn đơn vị bán kính 1 là <code>1</code> phần. Khi đó 3 hình tròn đồng tâm có diện tích lần lượt là <code>1, 4, 9</code> phần ⇒ Ba tầng từ trong ra ngoài (lõi, vành giữa, vành ngoài) có diện tích là <b><code>1, 3, 5</code> phần</b>! Cần tô đậm <span class="m-inline">9 / 2 = 4.5</span> phần, đã tô trọn vành giữa <code>3</code> phần ⇒ Cần lấy <span class="m-inline">(4.5 − 3) / 5 = 1.5 / 5 = 3/10</span> của vành ngoài ⇒ Góc <span class="m-inline">3/10 × 360° = <b>108°</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy lấy 1.5π chia nhầm cho cả hình tròn 9π thay vì vành khăn ngoài 5π!</div>Mảnh quạt tô đậm thêm chỉ nằm ở <b>vành khăn ngoài</b> (giữa r=2 và r=3, tổng diện tích <code>5π</code>) chứ không kéo dài vào tới tâm O (vì phần từ r=1 đến r=2 đã tô kín cả 360° rồi!). Nếu chia nhầm cho <code>9π</code> sẽ ra <code>60°</code> (đáp án bẫy của AMC 8!).`
  });
  regPed('207-3', {
    thinkingHtml: `
      <ol>
        <li><b>Đặt hệ trục tọa độ ngay tại tâm quay <code>M</code>:</b> Khi quay hình học phẳng một góc <code>90°</code>, đặt gốc <code>(0,0)</code> tại tâm quay biến phép quay thành công thức đổi tọa độ cực kỳ đơn giản <span class="m-inline">(x, y) ↦ (y, −x)</span>!</li>
        <li><b>Nhận diện hình dạng phần chồng lấn:</b> Giao của hai dải tọa độ chữ nhật song song trục luôn là một hình chữ nhật (ở đây là hình vuông cạnh <code>2.5</code>)!</li>
      </ol>
    `,
    hints: [
      'Mỗi hình chữ nhật đều có diện tích <code>5 × 3 = 15 inch²</code>. Theo nguyên lý Bù trừ, diện tích hợp của hai hình bằng <code>15 + 15 − S_giao</code> — ta chỉ cần tìm diện tích phần hai hình đè lên nhau!',
      'Đặt cạnh <code>DC = 5</code> nằm ngang với trung điểm <code>M(0,0)</code>: đoạn <code>MC</code> hướng sang phải dài <code>2.5</code>, và hình chữ nhật gốc vươn lên trên từ <code>y = 0</code> đến <code>y = 3</code>.',
      'Khi quay 90° chiều kim đồng hồ quanh <code>M</code>, nửa cạnh dài <code>MD = 2.5</code> xoay dựng đứng lên trên (từ <code>y = 0</code> đến <code>y = 2.5</code>), còn chiều rộng <code>3</code> xoay sang phải (từ <code>x = 0</code> đến <code>x = 3</code>). Giao của hai hình ở góc phần tư thứ nhất có kích thước bao nhiêu × bao nhiêu?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Hình học thuần túy không cần hệ tọa độ):</b> Trước khi quay, từ tâm <code>M</code> (trung điểm <code>DC = 5</code>) nhìn sang phải có đoạn biên <code>MC = 2.5</code> và bề cao hình chữ nhật gốc đi lên là <code>3</code> (lớn hơn 2.5). Sau khi quay 90° thuận kim đồng hồ quanh <code>M</code>, đoạn <code>MD = 2.5</code> dựng thẳng đứng lên trên (nằm lọt bên trong bề cao <code>3</code> của hình gốc!), còn bề rộng <code>3</code> đổ ngang sang phải (vượt ra ngoài <code>MC = 2.5</code> một đoạn <code>0.5</code>). Vậy phần hai hình chồng khít lên nhau ở góc trên-phải của <code>M</code> chính là hình vuông cạnh <code>MC = MD' = 2.5</code> có diện tích <span class="m-inline">2.5² = 6.25</span> ⇒ Diện tích phủ = <span class="m-inline">30 − 6.25 = <b>23.75 inch²</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc nhầm trung điểm cạnh dài 5 sang cạnh ngắn 3!</div>Trong hình chữ nhật <code>ABCD</code> với <code>AB = 5, AD = 3</code>, cạnh đối diện với <code>AB</code> là <b><code>DC = 5</code></b> (cạnh dài)! Nếu vẽ nhầm <code>DC = 3</code> sẽ tính phần giao là <code>1.5 × 3 = 4.5</code> (sai). Luôn đánh tên đỉnh <code>A–B–C–D</code> theo vòng khép kín!`
  });
  regPed('207-4', {
    hints: [
      'Căn phòng rộng <code>130 m²</code> mà còn trống <code>25 m²</code> không có thảm ⇒ Phần diện tích mặt sàn thực sự có thảm phủ là <code>130 − 25 = 105 m²</code>.',
      'Tổng diện tích của cả 3 tấm thảm vuông khi tính rời từng tấm là <code>5² + 7² + 9² = 25 + 49 + 81 = 155 m²</code>.',
      'Vì không có chỗ nào chồng 3 lớp, mỗi mét vuông có 2 tấm thảm đè lên nhau được cộng 2 lần trong con số <code>155</code> nhưng chỉ chiếm 1 lần trên sàn <code>105</code> ⇒ Lấy <code>155 − 105</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 7 — DẠNG 8 (208-1 .. 208-4)
  // ==========================================================================
  regPed('208-1', {
    hints: [
      'Chỉ xét riêng <b>vòng đầu tiên</b> gồm 3 nhát cắt: Sarika ăn <code>1/2</code>, Dev ăn <code>1/4</code>, Rajiv ăn <code>1/8</code>. Quy đồng mẫu số 8 thì tỉ lệ lượng phô mai 3 bạn ăn ở vòng 1 là mấy : mấy : mấy?',
      'Tỉ lệ ở vòng 1 là <b>4 : 2 : 1</b>! Sang vòng 2 (trên mẩu <code>1/8</code> còn lại), ba bạn lại ăn <code>1/16, 1/32, 1/64</code> — tỉ lệ giữa ba bạn vẫn giữ nguyên là <b>4 : 2 : 1</b> ở MỌI vòng!',
      'Khi ăn tới vô hạn không còn thừa gì (tổng cả 3 bạn ăn hết 1 tảng phô mai = <code>4 + 2 + 1 = 7</code> phần bằng nhau), Sarika chiếm mấy phần trên 7 phần đó?'
    ]
  });
  regPed('208-2', {
    thinkingHtml: `
      <ol>
        <li><b>Đừng mất thời gian tính hằng số vô tỉ <code>(π − 2)</code>!</b> Mọi đường tròn kèm hình vuông nội tiếp đều là các hình <b>đồng dạng</b> với nhau!</li>
        <li><b>Định lý vàng về tỉ số diện tích hình đồng dạng:</b> Khi phóng to kích thước dài gấp <code>k</code> lần thì mọi diện tích tương ứng đều phóng to gấp <b><code>k²</code> lần</b>!</li>
      </ol>
    `,
    hints: [
      'Bạn có thực sự cần phải tính diện tích hình vuông nội tiếp đường tròn theo <code>π</code> không? Hãy nhận xét rằng hai cặp "(Đường tròn + Hình vuông nội tiếp)" ở hai hình hoàn toàn <b>đồng dạng</b> với nhau theo tỉ số bán kính <code>R : 1</code>!',
      'Gọi tổng diện tích 4 múi tô đậm ở hình tròn bán kính <code>1</code> là <code>S₁</code>. Khi phóng to bán kính lên thành <code>R</code>, tổng diện tích cả 4 múi ở hình thứ hai sẽ gấp mấy lần <code>S₁</code>?',
      'Cả 4 múi ở hình thứ hai có diện tích <code>R² · S₁</code>, nên <b>một phần tư (1 múi)</b> của nó có diện tích <span class="m-inline">¼ R² · S₁</span>. Cho bằng <code>S₁</code> rồi giải tìm <code>R</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tính tường minh theo π để kiểm chứng trực tiếp):</b><br/>
      • Hình tròn bán kính <code>1</code> có diện tích <code>π</code>; hình vuông nội tiếp có đường chéo bằng đường kính <code>2</code> nên diện tích là <span class="m-inline">2² / 2 = 2</span> ⇒ Phần tô đậm hình 1 là <span class="m-inline">π − 2</span>.<br/>
      • Hình tròn bán kính <code>R</code> có diện tích <code>πR²</code>; hình vuông nội tiếp có đường chéo <code>2R</code> nên diện tích là <span class="m-inline">(2R)² / 2 = 2R²</span> ⇒ Một phần tư miền giữa là <span class="m-inline">${frac('1','4')}(πR² − 2R²) = ${frac('R²','4')}(π − 2)</span>.<br/>
      Cho hai diện tích bằng nhau và chia hai vế cho <span class="m-inline">(π − 2) ≠ 0</span> được <span class="m-inline">R² / 4 = 1 ⇒ <b>R = 2</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai lỗi cực phổ biến ở Đề 2 (2025 AMC 8 Câu 18)</div><b>Lỗi 1:</b> Nhầm tỉ số diện tích bằng tỉ số bán kính <code>R</code> thay vì <b>bình phương bán kính <code>R²</code></b> (dẫn tới trả lời nhầm <code>R = 4</code>!).<br/><b>Lỗi 2:</b> Nhầm cạnh hình vuông nội tiếp bằng đường kính <code>2R</code> (thực ra <b>đường chéo</b> hình vuông mới bằng <code>2R</code>!). Cách 1 dùng tính đồng dạng giúp bạn tránh sạch lỗi thứ 2!`
  });
  regPed('208-3', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao không dùng được công thức một dòng <code>S / (v₁ + v₂)</code> ngay từ đầu?</b> Vì vận tốc của mỗi xe bị thay đổi đột ngột khi vượt qua các cột mốc dặm <code>5</code> và dặm <code>10</code>!</li>
        <li><b>Kỹ thuật "Chụp ảnh đồng bộ thời gian" (Time-Synchronization):</b> Tính xem mỗi xe đi hết chặng biên 5 dặm đầu mất bao nhiêu phút (12 phút và 15 phút), rồi tua đồng hồ cả hai xe tới đúng mốc <b>15 phút</b> — lúc đó cả hai xe đều đã nằm gọn trong chặng giữa 40 mph!</li>
      </ol>
    `,
    hints: [
      'Đừng lập phương trình ẩn ngay! Hãy tính xem Xe 1 đi hết đoạn đầu <code>0 → 5 dặm</code> (ở tốc độ <code>25 mph</code>) mất bao nhiêu phút? Và Xe 2 đi hết đoạn cuối <code>15 → 10 dặm</code> (ở tốc độ <code>20 mph</code>) mất bao nhiêu phút?',
      'Xe 1 tới mốc dặm 5 lúc <b>phút thứ 12</b>; còn Xe 2 tới mốc dặm 10 lúc <b>phút thứ 15</b>! Hãy tính xem trong <code>3 phút</code> từ phút 12 đến phút 15, Xe 1 (lúc này đã vào đoạn giữa tốc độ <code>40 mph</code>!) tiến thêm được bao nhiêu dặm nữa?',
      'Trong 3 phút (<code>1/20 giờ</code>) ở tốc độ <code>40 mph</code>, Xe 1 đi thêm <code>2 dặm</code> tới <b>dặm 7</b>! Vậy đúng lúc phút 15, Xe 1 ở dặm 7 và Xe 2 ở dặm 10, cả hai cùng chạy ngược chiều với cùng tốc độ <code>40 mph</code> ⇒ Chúng sẽ gặp nhau ở đâu giữa 7 và 10?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Giải phương trình vị trí rencontre theo biến giờ t):</b> Giả sử hai xe gặp nhau trong đoạn giữa <code>[5, 10]</code> tại thời điểm <code>t</code> (giờ):<br/>
      • Vị trí Xe 1 (từ A, qua dặm 5 lúc <span class="m-inline">t = 1/5</span> giờ): <span class="m-inline">x₁(t) = 5 + 40(t − ${frac('1','5')}) = 40t − 3</span>.<br/>
      • Vị trí Xe 2 (từ B=15 lùi về, qua dặm 10 lúc <span class="m-inline">t = 1/4</span> giờ): <span class="m-inline">x₂(t) = 10 − 40(t − ${frac('1','4')}) = 20 − 40t</span>.<br/>
      Cho <span class="m-inline">x₁(t) = x₂(t) ⇒ 80t = 23 ⇒ 40t = 11.5</span> ⇒ Tọa độ gặp cách A là <span class="m-inline">x = 11.5 − 3 = <b>8.5 dặm</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên đổi phút sang giờ hoặc trừ nhầm khoảng cách từ B</div>Lưu ý hai chi tiết: (1) <code>3 phút = 3/60 = 1/20 giờ</code> nên ở <code>40 mph</code> xe đi được <code>2 dặm</code>; (2) Đề hỏi <b>cách thị trấn A bao nhiêu dặm</b> (<code>8.5</code> dặm), không phải cách B (<code>15 − 8.5 = 6.5</code> dặm)!`
  });
  regPed('208-4', {
    hints: [
      'Gọi <code>P</code> là xác suất thắng của An (người cầm xu tung đầu tiên). Ở lượt 1, An có xác suất <code>1/2</code> ra mặt Ngửa để thắng ngay lập tức!',
      'Nếu lượt 1 An tung ra Sấp (xác suất <code>1/2</code>) và lượt 2 Bình cũng tung ra Sấp (xác suất <code>1/2 × 1/2 = 1/4</code>), đồng xu quay trở lại tay An và trò chơi lặp lại giống hệt ban đầu!',
      'Từ đó xác suất An thắng thỏa mãn phương trình tự đồng dạng <span class="m-inline">P = ½ + ¼ P</span> — hãy chuyển vế giải ra <code>P</code>!'
    ]
  });
})();


/* ==========================================================================
   PART 2 — GRADE 8 & GRADE 9 PEDAGOGICAL DEEP COACHING (301-1..4 -> 408-1..4)
   64 Problems × 3-Tier Socratic Hints + Thinking Triggers + 2nd Methods + Traps
   ========================================================================== */
(function () {
  const U = window.PEDAGOGY_UPGRADE_128;
  const { frac, binom } = window.MATH_HELPERS;

  function regPed(key, data) {
    U[key] = data;
  }

  // ==========================================================================
  // LỚP 8 — DẠNG 1 (301-1 .. 301-4)
  // ==========================================================================
  regPed('301-1', {
    hints: [
      'Tìm chữ số tận cùng của một số tự nhiên chính là tìm <b>số dư của số đó khi chia cho 10</b> (<code>mod 10</code>).',
      'Hãy viết thử 5 lũy thừa đầu tiên của <code>2</code>: <code>2, 4, 8, 16, 32...</code> — chữ số tận cùng lặp lại cứ sau mỗi mấy nhịp? Kiểm tra tương tự với cơ số <code>3</code> và <code>7</code>!',
      'Cả ba lũy thừa đều lặp lại chữ số tận cùng theo chu kỳ <b>4 nhịp</b>! Lấy số mũ <code>2026</code> chia cho <code>4</code> xem dư mấy, rồi thay đúng số dư đó làm số mũ mới!'
    ]
  });
  regPed('301-2', {
    thinkingHtml: `
      <ol>
        <li><b>Không dùng nhầm chu kỳ 4 của mod 10 sang mod 9!</b> Mỗi số chia <code>m</code> có một chu kỳ lũy thừa riêng (theo Định lý Euler, với <code>m = 9</code> thì <span class="m-inline">φ(9) = 6</span> nên chu kỳ là ước của <code>6</code>!).</li>
        <li><b>Mẹo đồng dư đối xứng qua 9:</b> Chú ý <span class="m-inline">5 ≡ −4 (mod 9)</span> và mũ <code>2026</code> là số chẵn nên <span class="m-inline">5<sup>2026</sup> ≡ 4<sup>2026</sup> = 2<sup>4052</sup> (mod 9)</span> — quy cả hai số hạng về cùng một cơ số <code>2</code>!</li>
      </ol>
    `,
    hints: [
      'Cẩn thận: đây là tìm số dư khi chia cho <b><code>9</code></b> chứ không phải chữ số tận cùng (<code>mod 10</code>)! Hãy tính thử <span class="m-inline">2¹, 2², 2³, ..., 2⁶</span> khi chia cho 9 để tìm độ dài chu kỳ thật sự!',
      'Vì <span class="m-inline">2³ = 8 ≡ −1 (mod 9)</span> nên <span class="m-inline">2⁶ ≡ 1 (mod 9)</span> (chu kỳ dài <b>6 nhịp</b>!). Tương tự <span class="m-inline">5³ = 125 = 9×14 − 1 ≡ −1 (mod 9)</span> nên <span class="m-inline">5⁶ ≡ 1 (mod 9)</span>!',
      'Chia số mũ <code>2026</code> cho chu kỳ <code>6</code> được số dư là <code>4</code> ⇒ Biểu thức đồng dư với <span class="m-inline">2⁴ + 5⁴ (mod 9)</span>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Dùng hằng đẳng thức hoặc đồng dư âm <code>−1</code> chỉ với chu kỳ nửa 3 nhịp!):</b> Vì <span class="m-inline">2³ ≡ −1 (mod 9)</span> và <span class="m-inline">5³ ≡ −1 (mod 9)</span>, ta chia thẳng <code>2026</code> cho <code>3</code>: <span class="m-inline">2026 = 3 × 675 + 1</span>!<br/>
      • <span class="m-inline">2<sup>2026</sup> = (2³)<sup>675</sup> · 2¹ ≡ (−1)<sup>675</sup> · 2 = −2 (mod 9)</span>.<br/>
      • <span class="m-inline">5<sup>2026</sup> = (5³)<sup>675</sup> · 5¹ ≡ (−1)<sup>675</sup> · 5 = −5 (mod 9)</span>.<br/>
      Cộng lại: <span class="m-inline">(−2) + (−5) = −7 ≡ <b>2 (mod 9)</b></span> (nhanh gấp đôi không cần tính tới mũ 4 hay mũ 6!).</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quen tay chia số mũ 2026 cho 4!</div>Rất nhiều học sinh quen làm bài chữ số tận cùng nên hễ thấy mũ <code>2026</code> là chia luôn cho 4 (dư 2) rồi tính <span class="m-inline">(2² + 5²) mod 9 = 29 mod 9 = 2</span> — bài này vô tình ra cùng số 2 vì <span class="m-inline">2⁴+5⁴ ≡ 7+4 ≡ 2</span> trùng <span class="m-inline">4+7 ≡ 2</span>, nhưng nếu đổi mũ thành <code>2025</code> người chia 4 sẽ ra <code>7</code> (sai bét so với đáp số đúng <code>0</code>!). Luôn tìm bậc chu kỳ theo đúng mô-đun!`
  });
  regPed('301-3', {
    thinkingHtml: `
      <ol>
        <li><b>Nguyên tắc 2 bước của Đồng dư lũy thừa lớn:</b> (1) <i>Hạ cơ số trước</i> bằng cách chia cơ số cho 7 lấy số dư nhỏ; (2) <i>Hạ số mũ sau</i> bằng chu kỳ lũy thừa của số dư đó!</li>
        <li><b>Săn chu kỳ ngắn hơn cả Định lý Fermat nhỏ:</b> Theo Fermat nhỏ <span class="m-inline">2⁶ ≡ 1 (mod 7)</span>, nhưng thực tế ngay từ mũ 3 đã có <span class="m-inline">2³ = 8 ≡ 1 (mod 7)</span> (chu kỳ chỉ dài 3)!</li>
      </ol>
    `,
    hints: [
      'Đừng nhìn số <code>2024</code> và <code>2025</code> ở đáy mà sợ! Bước đầu tiên luôn là <b>lấy cơ số chia cho 7</b> xem <code>2024</code> chia 7 dư mấy và <code>2025</code> chia 7 dư mấy?',
      '<code>2024 = 7 × 289 + 1</code> (dư <code>1</code>!) nên <span class="m-inline">2024<sup>2025</sup> ≡ 1<sup>2025</sup> = 1 (mod 7)</span> ngay lập tức! Còn <code>2025</code> chia 7 dư <code>2</code>.',
      'Với <span class="m-inline">2<sup>2026</sup> (mod 7)</span>: nhận xét <span class="m-inline">2³ = 8 ≡ 1 (mod 7)</span> (chu kỳ 3). Chia <code>2026</code> cho <code>3</code> lấy dư rồi cộng hai kết quả lại!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Mẹo nhẩm số chia hết cho 7 gần 2024 mà không cần đặt tính chia dài):</b> Ta biết <span class="m-inline">2100</span> chia hết cho 7. Lùi xuống <span class="m-inline">70</span> là <span class="m-inline">2030</span> cũng chia hết cho 7 ⇒ Lùi tiếp <code>7</code> đơn vị thì <b><code>2023</code> chia hết cho 7</b>! Nhìn thấy <code>2023 ⋮ 7</code> trong 2 giây suy ra ngay <code>2024 ≡ 1</code> và <code>2025 ≡ 2 (mod 7)</code> không tốn một phép chia đặt cột nào!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy dùng cùng một quy tắc giảm cơ số cho cả số mũ!</div>Tuyệt đối nhớ quy tắc vàng của Đồng dư: <b>Cơ số</b> giảm theo <code>mod 7</code>, nhưng <b>Số mũ</b> phải giảm theo <b>độ dài chu kỳ</b> (<code>mod 3</code> hoặc <code>mod 6</code>), KHÔNG BAO GIỜ được lấy số mũ <code>2026</code> đem chia cho <code>7</code>!`
  });
  regPed('301-4', {
    hints: [
      'Mỗi chữ số <code>0</code> ở tận cùng bên phải sinh ra từ một thừa số <code>10 = 2 × 5</code>. Trong tích <code>1 × 2 × ··· × 100</code>, thừa số nguyên tố <code>2</code> nhiều hơn hay thừa số <code>5</code> hiếm hơn?',
      'Thừa số <code>5</code> hiếm hơn nhiều nên quyết định số chữ số 0! Trước hết có <code>100 ÷ 5 = 20</code> số chia hết cho 5 trong đoạn từ 1 đến 100.',
      'Đừng dừng ở 20! Những số chia hết cho <code>25 = 5 × 5</code> (gồm <code>25, 50, 75, 100</code>) mỗi số chứa tới <b>2 thừa số 5</b> nên phải cộng thêm phần dôi ra của chúng!'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 2 (302-1 .. 302-4)
  // ==========================================================================
  regPed('302-1', {
    hints: [
      'Nhân cả hai vế của phương trình <span class="m-inline">1/x + 1/y = 1/6</span> với mẫu thức chung <code>6xy</code> để khử toàn bộ phân số!',
      'Chuyển vế được <code>xy − 6x − 6y = 0</code>. Để đưa vế trái thành tích dạng <code>(x − 6)(y − 6)</code>, bạn cần cộng bù thêm hằng số bao nhiêu vào cả hai vế?',
      'Từ <code>(x − 6)(y − 6) = 36</code>, hãy kiểm tra xem có bao nhiêu ước nguyên dương của <code>36 = 2² × 3²</code> (và vì sao các ước âm không tạo được nghiệm nguyên dương)!'
    ]
  });
  regPed('302-2', {
    thinkingHtml: `
      <ol>
        <li><b>Ghép cặp hệ số chéo đúng vị trí trong SFFT:</b> Trong <code>xy + 3x + 5y</code>, chữ <code>x</code> đi với <code>3</code> nên trong ngoặc của <code>y</code> phải là <code>(y + 3)</code>, và chữ <code>y</code> đi với <code>5</code> nên ngoặc của <code>x</code> là <code>(x + 5)</code>!</li>
        <li><b>Chặn biên cực chặt khi mang dấu CỘNG:</b> Khác với dấu trừ, khi <code>x, y ≥ 1</code> thì <code>x + 5 ≥ 6</code> và <code>y + 3 ≥ 4</code> — nghĩa là phần lớn các ước nhỏ của 60 như 1, 2, 3, 4, 5 đều bị loại sạch!</li>
      </ol>
    `,
    hints: [
      'Đặt <code>x</code> làm nhân tử chung cho hai hạng tử đầu: <code>x(y + 3) + 5y = 45</code>. Cần cộng thêm mấy vào hai vế để xuất hiện nhân tử chung <code>(y + 3)</code>?',
      'Cộng <code>15</code> vào hai vế được <code>(x + 5)(y + 3) = 60</code>. Đừng vội đếm toàn bộ 12 ước của 60!',
      'Vì <code>x, y</code> nguyên dương (<code>x ≥ 1, y ≥ 1</code>) nên bắt buộc <code>x + 5 ≥ 6</code> VÀ <code>y + 3 ≥ 4</code>. Hãy liệt kê các cặp ước của 60 thỏa mãn đồng thời cả hai cận dưới này!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Rút ẩn y theo x và dùng phép chia đa thức):</b> Từ <span class="m-inline">y(x + 5) = 45 − 3x</span>, chia hai vế cho <span class="m-inline">x + 5 &gt; 0</span>:<br/>
      <span class="m-inline">y = ${frac('45 − 3x', 'x + 5')} = ${frac('−3(x + 5) + 60', 'x + 5')} = ${frac('60', 'x + 5')} − 3</span>.<br/>
      Để <code>y</code> nguyên dương (<code>y ≥ 1</code>), ta cần <span class="m-inline">x + 5</span> là ước của <code>60</code> sao cho <span class="m-inline">${frac('60','x+5')} ≥ 4 ⇔ x + 5 ≤ 15</span>. Kết hợp <span class="m-inline">x ≥ 1 ⇔ x + 5 ≥ 6</span>, các ước của 60 trong <code>[6, 15]</code> là <code>{6, 10, 12, 15}</code> ⇒ Đúng <b>4 cặp nghiệm</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm cả 12 ước của 60 hoặc quên loại y = 0!</div>Nếu quên chặn điều kiện <code>y ≥ 1</code> (ví dụ chọn <code>x + 5 = 20 ⇒ y + 3 = 3 ⇒ y = 0</code>), bạn sẽ đếm dư mất nghiệm bằng 0! Luôn viết rõ hai bất đẳng thức <code>u ≥ 6</code> và <code>v ≥ 4</code> ngay cạnh tích <code>u·v = 60</code>.`
  });
  regPed('302-3', {
    thinkingHtml: `
      <ol>
        <li><b>Xác định hằng số bù cho dấu TRỪ:</b> Với <code>ab − 3a − 5b = 9</code>, hằng số cần cộng thêm là tích hai hệ số tự do <code>(−3) × (−5) = +15</code> (luôn là cộng <code>+15</code> chứ không phải trừ <code>15</code>!), đưa về <code>(a − 5)(b − 3) = 24</code>.</li>
        <li><b>Kỷ luật bắt buộc kiểm tra nhánh ước âm:</b> Khi nhân tử có dạng <code>(a − 5)(b − 3)</code>, các giá trị như <code>a = 1 ⇒ a − 5 = −4</code> là số âm hoàn toàn hợp lệ cho <code>a ≥ 1</code>, nên bắt buộc phải thử xem có cặp ước âm nào nhân nhau bằng 24 không!</li>
      </ol>
    `,
    hints: [
      'Nhóm <code>a(b − 3) − 5b = 9</code>. Cẩn thận dấu: để tạo thành <code>−5(b − 3) = −5b + 15</code>, bạn cần <b>cộng <code>15</code></b> (chứ không phải trừ 15!) vào cả hai vế!',
      'Ta thu được <code>(a − 5)(b − 3) = 24</code>. Số <code>24 = 2³ × 3¹</code> có bao nhiêu ước nguyên dương? Mỗi ước dương đó có cho <code>a ≥ 1, b ≥ 1</code> không?',
      'Cả 8 ước dương của 24 đều cho <code>a &gt; 5, b &gt; 3</code> hợp lệ. Đừng quên kiểm tra nhánh <b>ước âm</b>: vì <code>a ≥ 1 ⇒ a − 5 ≥ −4</code> và <code>b ≥ 1 ⇒ b − 3 ≥ −2</code>, liệu hai số âm như vậy nhân nhau có đạt tới <code>24</code> được không?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đặt ẩn phụ tịnh tiến <code>u = a − 5, v = b − 3</code> để kiểm soát biên trong 5 giây):</b> Điều kiện <code>a, b ≥ 1</code> tương đương với <code>u ≥ −4</code> và <code>v ≥ −2</code>, cùng phương trình <code>u · v = 24</code>:<br/>
      • Nếu <code>u &gt; 0, v &gt; 0</code>: mọi cặp ước dương của 24 đều hiển nhiên <code>≥ 1 &gt; −2</code> ⇒ Có <span class="m-inline">(3+1)(1+1) = <b>8</b></span> cặp.<br/>
      • Nếu <code>u &lt; 0, v &lt; 0</code>: từ <code>−4 ≤ u ≤ −1</code> và <code>−2 ≤ v ≤ −1</code> suy ra <span class="m-inline">1 ≤ u·v ≤ (−4)(−2) = 8 &lt; 24</span> ⇒ Vô nghiệm! Tổng cộng chốt đúng <b>8 cặp</b>.</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Mở rộng: Khi nào nhánh ước âm THỰC SỰ sinh thêm nghiệm?</div>Giả sử vế phải không phải 24 mà là <code>6</code>: <code>(a − 5)(b − 3) = 6</code>! Khi đó ngoài 4 ước dương của 6, cặp ước âm <code>(−3) × (−2) = 6</code> cho <code>a = 2, b = 1</code> (NGUYÊN DƯƠNG HỢP LỆ!)! Đó là lý do các giám khảo Chuyên Toán luôn chấm rất gắt bước xét ước âm!`
  });
  regPed('302-4', {
    hints: [
      'Nhân cả hai vế của <span class="m-inline">1/x + 2/y = 1/4</span> với <code>4xy</code> để đưa về phương trình đa thức <code>xy − 8x − 4y = 0</code>.',
      'Cộng bù <code>8 × 4 = 32</code> vào hai vế theo SFFT được <code>(x − 4)(y − 8) = 32</code>. Đặt <code>u = x − 4 ≥ 1</code> và <code>v = y − 8 ≥ 1</code> thì <code>x + y = 12 + (u + v)</code>!',
      'Với hai số nguyên dương có tích cố định <code>u · v = 32</code>, tổng <code>u + v</code> lớn nhất khi hai thừa số gần nhau (<code>4 × 8</code>) hay khi hai thừa số dạt ra biên xa nhau nhất (<code>1 × 32</code>)?'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 3 (303-1 .. 303-4)
  // ==========================================================================
  regPed('303-1', {
    hints: [
      'Thay vì kẻ đường phụ song song, hãy đặt một quả nặng <span class="m-inline">m<sub>C</sub> = 3</span> tại đỉnh chung <code>C</code> của hai cạnh đã biết tỉ lệ <code>BC</code> và <code>AC</code>!',
      'Để thanh đòn bẩy <code>BC</code> cân tại <code>D</code> (<code>BD : DC = 1 : 2</code>) cần <span class="m-inline">m<sub>B</sub> = 6</span> (tổng dồn tại D là <span class="m-inline">m<sub>D</sub> = 9</span>). Để thanh <code>AC</code> cân tại <code>E</code> (<code>AE : EC = 3 : 1</code>) cần <span class="m-inline">m<sub>A</sub> = 1</span>!',
      'Trên thanh <code>AD</code> cân bằng tại <code>P</code>: tỉ số <span class="m-inline">AP : PD = m<sub>D</sub> : m<sub>A</sub> = 9 : 1</span> (tức <span class="m-inline">AP = 9/10 AD</span>), còn <span class="m-inline">S(ABD) = 1/3 S(ABC) = 40 cm²</span>!'
    ]
  });
  regPed('303-2', {
    thinkingHtml: `
      <ol>
        <li><b>Sức mạnh kép của bộ 3 quả nặng Mass Points:</b> Khi ba đường <code>AD, BE, CF</code> đồng quy tại tâm khối lượng <code>P</code>, hai quả nặng <span class="m-inline">m<sub>A</sub> = 1</span> và <span class="m-inline">m<sub>B</sub> = 6</span> đã tìm được tự động cân bằng trên cạnh thứ ba <code>AB</code> tại <code>F</code>!</li>
        <li><b>Kiểm chứng tức thì bằng Định lý Ceva:</b> Tích 3 tỉ số chia cạnh theo vòng khép kín <code>A → B → C → A</code> luôn bằng <code>1</code>!</li>
      </ol>
    `,
    hints: [
      'Ba đường thẳng <code>AD</code>, <code>BE</code> và <code>CF</code> đồng quy tại điểm <code>P</code>! Bạn có nhớ <b>Định lý Ceva</b> cho tích 3 tỉ số chia cạnh xoay vòng quanh tam giác không?',
      'Theo chiều vòng quanh <code>A → F → B → D → C → E → A</code>: <span class="m-inline">(AF / FB) × (BD / DC) × (CE / EA) = 1</span>! Chú ý thứ tự <code>CE / EA = 1 / 3</code> (đừng viết ngược thành 3/1)!',
      'Hoặc dùng Mass Points: từ <span class="m-inline">m<sub>A</sub> = 1, m<sub>B</sub> = 6</span>, điểm tựa cân bằng <code>F</code> trên cạnh <code>AB</code> thỏa mãn <span class="m-inline">m<sub>A</sub> · AF = m<sub>B</sub> · FB</span>!'
    ],
    secondWayHtml: `
      <p><b>Cách 3 (Phương pháp Tỉ số Diện tích thuần lớp 8 không cần định lý Ceva hay Mass Points):</b> Từ Bài Mẫu ta đã tính được diện tích 3 miền quanh <code>P</code> là <span class="m-inline">S(PCA) = 72 cm²</span> và <span class="m-inline">S(PBC) = 12 cm²</span>. Vì cát tuyến <code>C–P–F</code> chia đáy <code>AB</code> tại <code>F</code> nên tỉ số hai đoạn đáy bằng đúng tỉ số diện tích hai tam giác kề bên cánh <code>CP</code>:<br/>
      <span class="m-inline">${frac('AF', 'FB')} = ${frac('S(ACP)', 'S(BCP)')} = ${frac('72', '12')} = <b>6</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy viết ngược chiều tỉ số trong Định lý Ceva (ra 2/3 thay vì 6!)</div>Đề cho <code>AE : EC = 3 : 1</code> (đi từ A sang C), trong khi vòng xoay Ceva <code>A→B→C→A</code> cần đi từ <b>C về A</b> là <code>CE / EA = 1 / 3</code>! Viết nhầm <code>3/1</code> sẽ ra <code>AF/FB = 2/3</code>. Dùng Mass Points <span class="m-inline">m<sub>A</sub>·AF = m<sub>B</sub>·FB</span> giúp kiểm tra chéo thấy ngay <code>F</code> phải nằm gần <code>B</code> hơn (vì <span class="m-inline">m<sub>B</sub> = 6 &gt; m<sub>A</sub> = 1</span>)!`
  });
  regPed('303-3', {
    thinkingHtml: `
      <ol>
        <li><b>Chọn khối lượng khéo tại đỉnh chung <code>C</code> để tránh phân số:</b> Trên <code>BC</code> có <code>BD:DC = 2:3</code>, trên <code>CA</code> có <code>CE:EA = 1:2</code>. Chọn <span class="m-inline">m<sub>C</sub> = 2</span> sẽ giúp cả <span class="m-inline">m<sub>B</sub></span> lẫn <span class="m-inline">m<sub>A</sub></span> đều nguyên đẹp!</li>
        <li><b>Công thức diện tích trọng tâm siêu tốc:</b> Khi ba đỉnh mang khối lượng <span class="m-inline">(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>)</span>, tỉ lệ ba mảnh diện tích quanh <code>P</code> luôn là <span class="m-inline">S(PBC) : S(PCA) : S(PAB) = m<sub>A</sub> : m<sub>B</sub> : m<sub>C</sub></span>!</li>
      </ol>
    `,
    hints: [
      'Đỉnh <code>C</code> nối với cả hai cạnh đã biết tỉ số: <code>BD : DC = 2 : 3</code> và <code>CE : EA = 1 : 2</code>. Hãy thử gán quả nặng <span class="m-inline">m<sub>C</sub> = 2</span> tại đỉnh <code>C</code>!',
      'Với <span class="m-inline">m<sub>C</sub> = 2</span>: cân đòn bẩy <code>BC</code> (<code>2 · m_B = 3 · 2</code>) cho <span class="m-inline">m<sub>B</sub> = 3</span>; cân đòn bẩy <code>CA</code> (<code>1 · 2 = 2 · m_A</code>) cho <span class="m-inline">m<sub>A</sub> = 1</span>!',
      'Tổng khối lượng tại <code>D</code> là <span class="m-inline">m<sub>D</sub> = 3 + 2 = 5</span> nên <span class="m-inline">AP : PD = 5 : 1</span>, kết hợp <span class="m-inline">S(ABD) = (2/5) × 180 = 72 cm²</span>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Hệ phương trình Tỉ số Diện tích chuẩn tự luận HSG Việt Nam):</b> Đặt <span class="m-inline">S(PAB) = x, S(PBC) = y, S(PCA) = z</span> (<span class="m-inline">x + y + z = 180</span>):<br/>
      • Đường <code>AP</code> cắt <code>BC</code> tại <code>D</code>: <span class="m-inline">${frac('x','z')} = ${frac('BD','DC')} = ${frac('2','3')} ⇒ z = ${frac('3','2')}x</span>.<br/>
      • Đường <code>BP</code> cắt <code>CA</code> tại <code>E</code>: <span class="m-inline">${frac('y','x')} = ${frac('CE','EA')} = ${frac('1','2')} ⇒ y = ${frac('1','2')}x</span>.<br/>
      Thay vào tổng: <span class="m-inline">x + ${frac('1','2')}x + ${frac('3','2')}x = 3x = 180 ⇒ x = S(ABP) = <b>60 cm²</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">💡 Quy tắc kiểm tra 3 giây bằng tỉ lệ khối lượng</div>Ba quả nặng là <span class="m-inline">(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>) = (1, 3, 2)</span> (tổng = 6 phần). Tam giác <code>△ABP</code> nằm đối diện đỉnh <code>C</code> nên chiếm đúng <span class="m-inline">${frac('m_C', 'm_A + m_B + m_C')} = ${frac('2','6')} = ${frac('1','3')}</span> diện tích tam giác lớn = <span class="m-inline">180 / 3 = <b>60 cm²</b></span>!`
  });
  regPed('303-4', {
    hints: [
      'Ba đường <code>AD, BE, CF</code> không đồng quy mà tạo thành tam giác lõi <code>△PQR</code> ở giữa, được bao quanh bởi 3 tam giác viền rời nhau <code>△ABP, △BCQ, △CAR</code> có diện tích bằng nhau do đối xứng xoay vòng!',
      'Chỉ xét riêng hai đường <code>AD</code> (<code>BD:DC = 1:2</code>) và <code>BE</code> (<code>CE:EA = 1:2</code>) cắt nhau tại <code>P</code>: dùng Mass Points đặt <span class="m-inline">m<sub>C</sub> = 2 ⇒ m<sub>A</sub> = 1, m<sub>B</sub> = 4</span>!',
      'Từ đó <span class="m-inline">S(ABP) = m<sub>C</sub> / (m<sub>A</sub> + m<sub>B</sub> + m<sub>C</sub>) · S = (2/7) × 140 = 40 cm²</span>. Lấy <code>140</code> trừ đi 3 mảnh viền <code>40 cm²</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 4 (304-1 .. 304-4)
  // ==========================================================================
  regPed('304-1', {
    hints: [
      'Biến thời gian thành hình học: gọi <code>x ∈ [0, 60]</code> và <code>y ∈ [0, 60]</code> là số phút sau 2:00 chiều mà An và Bình đến. Mọi cặp <code>(x, y)</code> lấp đầy hình vuông <code>60 × 60</code>.',
      'Hai bạn gặp được nhau khi thời điểm đến cách nhau không quá 15 phút: <code>|x − y| ≤ 15</code> (tức là <code>y ≥ x − 15</code> và <code>y ≤ x + 15</code>).',
      'Thay vì tính diện tích dải lục giác ở giữa, hãy tính diện tích <b>2 tam giác vuông cân bị lỡ hẹn</b> ở hai góc (mỗi tam giác có cạnh góc vuông <code>60 − 15 = 45</code>) rồi lấy phần bù!'
    ]
  });
  regPed('304-2', {
    thinkingHtml: `
      <ol>
        <li><b>Từ bài toán đại số thực liên tục sang diện tích trên hệ trục <code>Oxy</code>:</b> Hai biến độc lập <code>x, y ∈ [0, 6]</code> sinh ra không gian mẫu là hình vuông diện tích <code>6 × 6 = 36</code>.</li>
        <li><b>Chọn miền dễ tính diện tích hơn:</b> Miền thỏa mãn <code>x + y ≥ 4</code> bên trong hình vuông là một ngũ giác, trong khi miền phần bù <code>x + y &lt; 4</code> ở góc gốc tọa độ chỉ là một tam giác vuông cân cực đẹp!</li>
      </ol>
    `,
    hints: [
      'Vẽ hình vuông không gian mẫu <code>[0, 6] × [0, 6]</code> có tổng diện tích là <code>36</code> trên mặt phẳng tọa độ <code>Oxy</code>.',
      'Vẽ đường thẳng ranh giới <code>x + y = 4</code>: đường này cắt trục <code>Ox</code> tại <code>(4, 0)</code> và cắt trục <code>Oy</code> tại <code>(0, 4)</code>.',
      'Miền thất bại <code>x + y &lt; 4</code> (với <code>x, y ≥ 0</code>) là tam giác vuông ở góc gốc tọa độ có hai cạnh góc vuông bằng <code>4</code>. Tính diện tích tam giác đó rồi lấy <code>(36 − S_tam_giác) / 36</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tính trực tiếp diện tích ngũ giác bằng cách chia hình thang + chữ nhật):</b><br/>
      • Với <code>x ∈ [0, 4]</code>: <code>y</code> chạy từ <code>4 − x</code> lên <code>6</code> (hình thang đứng đáy nhỏ <code>6 − 4 = 2</code>, đáy lớn <code>6</code>, cao <code>4</code>) ⇒ Diện tích <span class="m-inline">${frac('(2 + 6) × 4', '2')} = 16</span>.<br/>
      • Với <code>x ∈ [4, 6]</code>: mọi <code>y ∈ [0, 6]</code> đều thỏa <code>x + y ≥ 4</code> (hình chữ nhật <code>2 × 6</code>) ⇒ Diện tích <span class="m-inline">2 × 6 = 12</span>.<br/>
      Tổng diện tích thỏa mãn = <span class="m-inline">16 + 12 = 28</span> ⇒ Xác suất <span class="m-inline">${frac('28','36')} = <b>${frac('7','9')}</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm điểm nguyên rời rạc thay vì diện tích liên tục!</div>Đề bài ghi rõ <b>"hai số thực x và y"</b>! Nếu học sinh liệt kê các số nguyên <code>{0,1,2,3,4,5,6}</code> (49 cặp nguyên, có 39 cặp tổng ≥ 4 ra <code>39/49</code>) là sai hoàn toàn bản chất xác suất liên tục!`
  });
  regPed('304-3', {
    thinkingHtml: `
      <ol>
        <li><b>Dấu hiệu dùng Biến cố đối:</b> Tích của hai số là số CHẴN có tới 3 trường hợp (Chẵn×Chẵn, Chẵn×Lẻ, Lẻ×Chẵn), trong khi tích là số LẺ chỉ có <b>duy nhất 1 trường hợp là Lẻ × Lẻ</b>!</li>
        <li><b>Cẩn thận đếm số lẻ ở hai hộp không giống nhau:</b> Hộp I <code>{1..5}</code> bắt đầu bằng số lẻ nên có <code>3</code> lẻ, nhưng Hộp II <code>{6..10}</code> bắt đầu bằng số chẵn nên chỉ có <code>2</code> lẻ!</li>
      </ol>
    `,
    hints: [
      'Mỗi hộp có 5 tấm thẻ, rút mỗi hộp 1 thẻ thì không gian mẫu có tất cả <code>5 × 5 = 25</code> cặp thẻ đồng khả năng.',
      'Khi nào thì tích của hai số nguyên là <b>số LẺ</b>? Chỉ khi CẢ HAI thẻ rút ra đều mang số lẻ!',
      'Đếm riêng từng hộp: Hộp I <code>{1,2,3,4,5}</code> có mấy thẻ lẻ? Hộp II <code>{6,7,8,9,10}</code> có mấy thẻ lẻ? Nhân lại ra số cặp tích lẻ rồi lấy <code>1 − P(lẻ)</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Cộng trực tiếp 2 nhánh rời nhau theo Hộp I để kiểm tra chéo):</b><br/>
      • <b>Nhánh 1:</b> Hộp I rút được thẻ CHẴN (<code>{2, 4}</code> → <code>2</code> cách): khi đó thẻ Hộp II là số nào trong <code>5</code> thẻ tích cũng đều CHẴN → Có <span class="m-inline">2 × 5 = 10</span> cặp.<br/>
      • <b>Nhánh 2:</b> Hộp I rút được thẻ LẺ (<code>{1, 3, 5}</code> → <code>3</code> cách): khi đó Hộp II bắt buộc phải rút thẻ CHẴN (<code>{6, 8, 10}</code> → <code>3</code> cách) → Có <span class="m-inline">3 × 3 = 9</span> cặp.<br/>
      Tổng số cặp tích chẵn = <span class="m-inline">10 + 9 = 19</span> cặp trên 25 cặp ⇒ Xác suất = <b>19/25</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tưởng cả hai hộp đều có 3 số lẻ (ra 1 − 9/25 = 16/25)!</div>Đây là lỗi sai nhiều nhất trong phòng thi vào 10: thấy 5 số liên tiếp ở Hộp I có 3 số lẻ nên nhẩm vội Hộp II cũng có 3 số lẻ! Thực tế <code>{6, 7, 8, 9, 10}</code> có 3 số chẵn và chỉ có <b>2 số lẻ</b> là <code>7, 9</code>!`
  });
  regPed('304-4', {
    hints: [
      'Một thanh gỗ dài <code>1 m</code> bẻ làm 3 đoạn <code>a, b, c</code> (<code>a + b + c = 1</code>). Điều kiện <span class="m-inline">a &lt; b + c</span> tương đương <span class="m-inline">a &lt; 1 − a ⇔ a &lt; 1/2</span> — tức là <b>không đoạn nào được dài từ 0.5 m trở lên</b>!',
      'Gọi hai điểm bẻ là <code>x, y ∈ (0, 1)</code> và xét nửa tam giác <code>0 &lt; x &lt; y &lt; 1</code> (diện tích <code>1/2</code>): ba đoạn gỗ có độ dài là <code>x</code>, <code>y − x</code> và <code>1 − y</code>.',
      'Vẽ 3 đường thẳng <code>x = 1/2</code>, <code>y = 1/2</code> và <code>y − x = 1/2</code> bên trong tam giác vuông cân <code>0 &lt; x &lt; y &lt; 1</code>: chúng chia tam giác thành 4 tam giác nhỏ bằng nhau và chỉ đúng 1 tam giác ở giữa thỏa mãn!'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 5 (305-1 .. 305-4)
  // ==========================================================================
  regPed('305-1', {
    hints: [
      'Đừng dùng Cauchy hai bước riêng rẽ cho <code>4/x + 9/y</code> và <code>x + y</code> vì dấu bằng sẽ xung đột (một đằng đòi <code>4/x = 9/y</code>, một đằng đòi <code>x = y</code>)!',
      'Viết tử số dưới dạng bình phương: <span class="m-inline">P = 2²/x + 3²/y</span> để áp dụng Bất đẳng thức Cauchy–Schwarz dạng cộng mẫu (Titu)!',
      'Theo Titu: <span class="m-inline">2²/x + 3²/y ≥ (2 + 3)² / (x + y)</span>. Thay <code>x + y = 5</code> và kiểm tra điểm rơi tại <span class="m-inline">2/x = 3/y</span>!'
    ]
  });
  regPed('305-2', {
    thinkingHtml: `
      <ol>
        <li><b>Kiểm tra xem cực trị tự do có nằm trong miền cho phép không:</b> Nếu không bị chặn, <span class="m-inline">4x + 9/x</span> đạt cực tiểu tại <span class="m-inline">4x = 9/x ⇔ x = 1.5</span>. Nhưng đề bắt buộc <b><code>x ≥ 3</code></b> nên <code>1.5</code> nằm ngoài vùng hợp lệ!</li>
        <li><b>Kỹ thuật "Tách hệ số ăn theo điểm rơi biên <code>x = 3</code>":</b> Tại <code>x = 3</code>, phân thức <span class="m-inline">9/x = 3</span>, nên ta chỉ trích ra đúng <span class="m-inline">1·x</span> để ghép cặp AM-GM cân bằng <span class="m-inline">(x + 9/x)</span>, phần dư <span class="m-inline">3x</span> đánh giá thẳng theo biên <span class="m-inline">3x ≥ 9</span>!</li>
      </ol>
    `,
    hints: [
      'Thử kiểm tra điều kiện dấu bằng nếu dùng AM-GM trực tiếp cho <span class="m-inline">4x + 9/x</span>: <span class="m-inline">4x = 9/x ⇒ x² = 9/4 ⇒ x = 1.5</span>. Con số <code>1.5</code> có thỏa mãn điều kiện <code>x ≥ 3</code> của đề không?',
      'Không thỏa mãn! Khi <code>x ≥ 3</code>, biểu thức đạt giá trị nhỏ nhất ngay tại đầu mút biên <b><code>x = 3</code></b>. Tại <code>x = 3</code> thì <span class="m-inline">9/x = 3</span>, vậy cần ghép <span class="m-inline">9/x</span> với <span class="m-inline">k·x</span> có hệ số <code>k</code> bằng mấy để hai số hạng bằng nhau tại <code>x = 3</code>?',
      'Cần <code>k = 1</code>! Hãy tách <span class="m-inline">4x = x + 3x</span>, viết <span class="m-inline">Q = (x + 9/x) + 3x</span> rồi áp dụng AM-GM cho ngoặc đầu và <code>x ≥ 3</code> cho hạng tử sau!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Biến đổi tương đương Hiệu bình phương tại biên x = 3 — Tuyệt đối chặt chẽ!):</b> Dự đoán <span class="m-inline">Q<sub>min</sub> = Q(3) = 12 + 3 = 15</span>, ta xét trực tiếp hiệu số với mọi <code>x ≥ 3</code>:<br/>
      <span class="m-inline">Q − 15 = 4x + ${frac('9','x')} − 15 = ${frac('4x² − 15x + 9','x')} = ${frac('(x − 3)(4x − 3)','x')}</span>.<br/>
      Vì <code>x ≥ 3</code> nên <code>x − 3 ≥ 0</code>, <code>4x − 3 ≥ 9 &gt; 0</code> và <code>x &gt; 0</code> ⇒ <span class="m-inline">Q − 15 ≥ 0 ⇔ Q ≥ <b>15</b></span> (đẳng thức khi và chỉ khi <code>x = 3</code>)!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Công thức tổng quát tách điểm rơi biên x ≥ x₀</div>Muốn ghép <span class="m-inline">k·x + ${frac('b','x')}</span> đạt dấu bằng tại <span class="m-inline">x = x₀</span>, ta luôn chọn hệ số <span class="m-inline">k = ${frac('b', 'x₀²')}</span>! Ở đây <span class="m-inline">b = 9, x₀ = 3 ⇒ k = ${frac('9','3²')} = 1</span>, phần còn lại <span class="m-inline">(4 − 1)x = 3x</span> giữ riêng!`
  });
  regPed('305-3', {
    thinkingHtml: `
      <ol>
        <li><b>Đồng bộ mẫu thức với giả thiết tuyến tính lệch:</b> Giả thiết cho tổng <code>a + 2b = 8</code> chứ không phải <code>a + b</code>! Muốn dùng Titu để cộng hai mẫu ra đúng <code>a + 2b</code>, mẫu số thứ hai bắt buộc phải biến thành <b><code>2b</code></b>!</li>
        <li><b>Nhận diện bình phương đẹp trên tử:</b> Khi viết <span class="m-inline">9/b = 18 / (2b)</span>, hai tử số là <code>2</code> và <code>18</code> có tỉ số <code>1 : 9 = 1² : 3²</code>!</li>
      </ol>
    `,
    hints: [
      'Giả thiết cho tổng <code>a + 2b = 8</code>. Để khi cộng hai mẫu số trong BĐT Titu xuất hiện đúng cụm <code>a + 2b</code>, hãy nhân cả tử và mẫu của <span class="m-inline">9/b</span> với <code>2</code>!',
      'Ta được <span class="m-inline">Q = 2/a + 18/(2b)</span>. Hãy đặt thừa số chung <code>2</code> ra ngoài để bên trong xuất hiện hai tử số chính phương <span class="m-inline">1²/a + 3²/(2b)</span>!',
      'Áp dụng Titu cho <span class="m-inline">1²/a + 3²/(2b) ≥ (1 + 3)² / (a + 2b)</span> và thay <code>a + 2b = 8</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Ghép cặp AM-GM theo điểm rơi dự đoán <code>a = 2, b = 3</code>):</b> Tại <code>a = 2, b = 3</code> ta có <span class="m-inline">2/a = 1</span> và <span class="m-inline">9/b = 3</span>. Ghép thêm các bội của <code>a</code> và <code>2b</code> sao cho bằng nhau tại điểm rơi:<br/>
      • <span class="m-inline">${frac('2','a')} + ${frac('a','2')} ≥ 2√(${frac('2','a')} · ${frac('a','2')}) = 2</span> (dấu bằng tại <code>a = 2</code>).<br/>
      • <span class="m-inline">${frac('9','b')} + b ≥ 2√(${frac('9','b')} · b) = 6</span> (dấu bằng tại <code>b = 3</code>).<br/>
      Cộng vế theo vế: <span class="m-inline">Q + ${frac('a + 2b','2')} ≥ 8 ⇒ Q ≥ 8 − ${frac('8','2')} = <b>4</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên nhân 2 lên tử số khi đổi mẫu b thành 2b!</div>Một số bạn áp dụng vội Titu dạng <span class="m-inline">(√2 + 3)² / (a + 2b)</span> mà quên rằng mẫu ban đầu là <code>b</code> chứ không phải <code>2b</code>! Phải biến đổi tương đương <span class="m-inline">${frac('9','b')} = ${frac('18','2b')} = ${frac('(3√2)²','2b')}</span> trước khi cộng mẫu!`
  });
  regPed('305-4', {
    hints: [
      'Biểu thức <code>S</code> đối xứng hoàn toàn giữa <code>x</code> và <code>y</code>, nên dự đoán điểm rơi tại <code>x = y = 1</code> (khi đó <code>xy = 1</code> và <code>S = 1 + 1 + 5 = 7</code>).',
      'Đặt <code>t = xy</code>. Vì <code>x + y = 2</code> và <code>x, y &gt; 0</code> nên <span class="m-inline">0 &lt; t ≤ (x+y)²/4 = 1</span>, đồng thời <span class="m-inline">x² + y² = (x + y)² − 2xy = 4 − 2t</span>!',
      'Với <span class="m-inline">S = 4 − 2t + 5/t</span> trên miền <code>0 &lt; t ≤ 1</code>: hãy tách <span class="m-inline">5/t = 2/t + 3/t</span> rồi đánh giá <span class="m-inline">2(1/t − t) ≥ 0</span> và <span class="m-inline">3/t ≥ 3</span>!'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 6 (306-1 .. 306-4)
  // ==========================================================================
  regPed('306-1', {
    hints: [
      'Phân tích ngược từ số sỏi nhỏ nhất: nếu đến lượt ai mà trên bàn còn <code>5</code> viên sỏi (chỉ được bốc 1..4 viên), người đó bốc mấy viên cũng đều để lại 1..4 viên cho đối thủ bốc hết và THUA!',
      'Tương tự, các mốc <code>5, 10, 15, ..., 2025</code> (mọi bội số của <code>1 + 4 = 5</code>) đều là các <b>chốt Tử huyệt</b> dành cho người phải đi!',
      'Ban đầu có <code>2026</code> viên sỏi. Ở nước đầu tiên An cần bốc mấy viên để để lại trên bàn đúng một bội số của <code>5</code> cho Bình?'
    ]
  });
  regPed('306-2', {
    thinkingHtml: `
      <ol>
        <li><b>Từ Bất biến số học sang Bất biến Đối xứng hình học:</b> Trong trò chơi Nim 2 đống không giới hạn số viên bốc mỗi lượt, trạng thái an toàn tuyệt đối để trao cho đối thủ là <b>hai đống có số sỏi BẰNG HỆT NHAU <code>(m, m)</code></b>!</li>
        <li><b>Vì sao <code>(m, m)</code> chắc chắn thua?</b> Vì mỗi lượt chỉ được bốc ở 1 đống nên người đi từ <code>(m, m)</code> bắt buộc phá vỡ sự bằng nhau, còn người kia luôn khôi phục được sự bằng nhau cho tới tận <code>(0, 0)</code>!</li>
      </ol>
    `,
    hints: [
      'Giả sử trên bàn có 2 đống sỏi bằng hệt nhau, ví dụ <code>(2, 2)</code> hoặc <code>(9, 9)</code>, và đến lượt Bình phải đi trước — An có chiến thuật "bắt chước" nào để chắc chắn thắng Bình?',
      'Hễ Bình bốc bao nhiêu viên ở đống này thì An bốc đúng bấy nhiêu viên ở đống kia! Vậy mọi cặp hai đống bằng nhau <code>(k, k)</code> đều là Tử huyệt đối với người tới lượt!',
      'Từ trạng thái ban đầu <code>(15, 9)</code>, ở lượt đầu tiên An cần bốc bao nhiêu viên từ Đống 1 để đưa bàn cờ về ngay thế cân bằng <code>(9, 9)</code>?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Định lý Bouton — Phép toán XOR nhị phân của Nim nhiều đống trong Chuyên Tin):</b> Viết số sỏi mỗi đống sang hệ nhị phân: <span class="m-inline">15 = (1111)₂</span> và <span class="m-inline">9 = (1001)₂</span>. Tổng Nim-sum hiện tại là <span class="m-inline">15 ⊕ 9 = (0110)₂ = 6 ≠ 0</span> (vị trí Thắng!). Nước đi thắng duy nhất là biến Đống 1 thành <span class="m-inline">15 ⊕ 6 = 9</span> viên (để <span class="m-inline">9 ⊕ 9 = 0</span>), tức phải bốc đi <span class="m-inline">15 − 9 = <b>6 viên</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tham bốc sạch cả Đống 1 (15 viên)!</div>Nếu nước đầu An tham bốc hết cả 15 viên ở Đống 1 để lại <code>(0, 9)</code> thì Bình chỉ việc bốc sạch cả 9 viên ở Đống 2 trong 1 lượt và thắng ngay! Trong Nim, kiểm soát sự cân bằng quan trọng hơn ăn nhiều sỏi.`
  });
  regPed('306-3', {
    thinkingHtml: `
      <ol>
        <li><b>Đừng bị đánh lừa bởi chữ "trò chơi luân phiên":</b> Có những trò chơi mà thắng/thua đã được định đoạt sẵn bởi <b>Bất biến</b> ngay từ trước khi bước đầu tiên diễn ra, bất kể hai người chơi thông minh hay ngẫu nhiên!</li>
        <li><b>Theo dõi số lượng mảnh rời trên bàn:</b> Mỗi một nhát bẻ chỉ tác động lên 1 mảnh và chia mảnh đó thành 2 mảnh nhỏ ⇒ Tổng số mảnh trên bàn luôn tăng thêm đúng <code>+1</code> sau mỗi lượt!</li>
      </ol>
    `,
    hints: [
      'Thử với thanh sô-cô-la nhỏ <code>2 × 3 = 6</code> ô: dù bạn bẻ dọc trước hay bẻ ngang trước, hãy đếm xem cần đúng mấy nhát bẻ để tách rời cả 6 ô vuông <code>1 × 1</code>?',
      'Luôn cần đúng <code>6 − 1 = 5</code> nhát bẻ! Tại sao vậy? Hãy theo dõi <b>tổng số mảnh sô-cô-la rời nhau</b> trên bàn: ban đầu có <code>1</code> mảnh, mỗi lần chọn 1 mảnh bẻ đôi thì tổng số mảnh tăng thêm mấy?',
      'Mỗi lượt bẻ luôn làm số mảnh tăng thêm đúng <code>+1</code>. Để từ <code>1</code> mảnh ban đầu đạt tới <code>6 × 8 = 48</code> mảnh đơn <code>1 × 1</code> thì bắt buộc phải qua bao nhiêu lượt bẻ?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Quy nạp mạnh trên diện tích mảnh — Chứng minh chuẩn mực HSG):</b> Mệnh đề: Mọi mảnh chữ nhật gồm <code>S</code> ô đơn vị luôn cần đúng <code>S − 1</code> nhát bẻ để tách hết thành các ô <code>1 × 1</code>. Thật vậy, với <code>S = 1</code> cần <code>0</code> nhát (đúng). Giả sử đúng tới mọi mảnh nhỏ hơn <code>S</code>: khi nhát bẻ đầu tiên chia mảnh <code>S</code> thành hai mảnh diện tích <span class="m-inline">S₁</span> và <span class="m-inline">S₂</span> (<span class="m-inline">S₁ + S₂ = S</span>), tổng số nhát bẻ là <span class="m-inline">1 + (S₁ − 1) + (S₂ − 1) = S₁ + S₂ − 1 = S − 1</span>! Thay <span class="m-inline">S = 48</span> được <b>47 lượt</b>.</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm số đường rãnh kẻ trên bảng (5 + 7 = 12 nhát)!</div>Sai lầm phổ biến nhất là học sinh tưởng giống dùng dao cắt xuyên qua nhiều mảnh chồng lên nhau (5 đường ngang + 7 đường dọc = 12 lần)! Đề ghi rõ mỗi lượt <b>chỉ được cầm MỘT mảnh</b> đang có trên bàn để bẻ đôi, nên khi thanh đã tách ra thì các mảnh sau phải bẻ riêng từng mảnh, tổng luôn là <code>48 − 1 = 47</code>!`
  });
  regPed('306-4', {
    hints: [
      'Ghi nhãn Thắng (W) / Thua (L) cho vài số nhỏ với tập nước đi <code>{1, 2, 4, 8...}</code>: <code>0(L), 1(W), 2(W)</code>. Tại <code>3</code> viên, chỉ bốc được 1 (còn 2: W) hoặc 2 (còn 1: W) nên <b><code>3</code> là Tử huyệt (L)</b>! Thử tiếp với <code>4, 5, 6</code>!',
      'Các ô Tử huyệt L là <code>0, 3, 6, 9, ...</code> (mọi bội của <code>3</code>) vì không có bất kỳ lũy thừa <span class="m-inline">2<sup>k</sup></span> nào chia hết cho 3!',
      'Số <code>2027</code> chia cho <code>3</code> dư <code>2</code>. Vậy ở nước đầu tiên, lũy thừa của 2 <b>nhỏ nhất</b> mà An cần bốc để số sỏi còn lại chia hết cho 3 là bao nhiêu?'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 7 (307-1 .. 307-4)
  // ==========================================================================
  regPed('307-1', {
    hints: [
      'Trong 9 chữ số <code>{1, 2, 3, 4, 5, 6, 7, 8, 9}</code>, có một chữ số vô cùng đặc biệt vừa là <b>số chẵn</b> vừa là <b>số nguyên tố</b> — đó là chữ số nào?',
      'Đó là chữ số <b><code>2</code></b>! Hãy chia bài toán làm 2 trường hợp không giao nhau: (TH1) Mật khẩu có chứa chữ số <code>2</code>; (TH2) Mật khẩu không chứa chữ số <code>2</code>.',
      'Chú ý tập chữ số "trung lập" (lẻ và không nguyên tố) chỉ gồm đúng 2 số là <b><code>{1, 9}</code></b>! Ở TH1 các ô ngoài số 2 chỉ được lấy từ <code>{1, 9}</code>; ở TH2 cần 1 ô từ <code>{4,6,8}</code>, 1 ô từ <code>{3,5,7}</code> và 2 ô từ <code>{1,9}</code>!'
    ]
  });
  regPed('307-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dùng hai chữ số tận cùng khóa chặt cơ số <code>k</code>:</b> <code>N</code> tận cùng <code>99</code> mà <span class="m-inline">N + 1 = k²</span> ⇒ <span class="m-inline">k²</span> tận cùng <code>00</code> ⇒ <code>k</code> chia hết cho <code>10</code>! Từ 9000 số có 4 chữ số, chỉ trong 3 giây ta thu hẹp xuống còn đúng <b>6 ứng viên</b> <code>k ∈ {40, 50, 60, 70, 80, 90}</code>!</li>
        <li><b>Kiểm tra nguyên tố tỉnh táo:</b> <span class="m-inline">k² − 1 = (k − 1)(k + 1)</span> là tích của 2 số nguyên tố khi cả <code>k − 1</code> và <code>k + 1</code> đều nguyên tố — phải cảnh giác cao độ với hợp số giả dạng nguyên tố <code>91 = 7 × 13</code>!</li>
      </ol>
    `,
    hints: [
      'Kết hợp điều kiện (I) và (II): số <code>N</code> có 4 chữ số tận cùng bằng <code>...99</code> và <span class="m-inline">N = k² − 1</span>. Vậy số chính phương <span class="m-inline">k² = N + 1</span> phải có hai chữ số tận cùng là gì?',
      '<span class="m-inline">k²</span> tận cùng bằng <code>00</code> nên <code>k</code> phải chia hết cho <code>10</code>! Để <span class="m-inline">1000 ≤ k² − 1 ≤ 9999</span> thì <code>k</code> chỉ có thể nhận 6 giá trị tròn chục nào?',
      'Viết <span class="m-inline">N = (k − 1)(k + 1)</span> cho <code>k ∈ {40, 50, 60, 70, 80, 90}</code> và kiểm tra xem cặp <code>(k−1, k+1)</code> nào có CẢ HAI số đều là số nguyên tố (cẩn thận kiểm tra số <code>91</code> xem có chia hết cho 7 không nhé!)!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Dùng đồng dư mod 3 loại nhanh 4/6 ứng viên trong nháy mắt!):</b> Trong ba số nguyên liên tiếp <span class="m-inline">(k − 1), k, (k + 1)</span> luôn có đúng 1 số chia hết cho 3! Vì <span class="m-inline">k − 1 &gt; 3</span> và <span class="m-inline">k + 1 &gt; 3</span> đều phải là số nguyên tố (không được chia hết cho 3), nên bản thân <b><code>k</code> bắt buộc phải chia hết cho 3</b>! Kết hợp <code>k</code> chia hết cho 10 ⇒ <b><code>k</code> phải chia hết cho 30</b>! Trong <code>{40..90}</code> chỉ còn <code>k = 60</code> (<code>59 × 61</code> đều nguyên tố ✓) và <code>k = 90</code> (<code>89 × 91</code> loại vì <code>91 = 7 × 13</code>) ⇒ Duy nhất <b>1 số</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ "Sát thủ phòng thi" 91 = 7 × 13 trong đề 2025 AMC 8 Câu 23!</div>Hơn một nửa thí sinh làm tới bước cuối thấy <code>89 × 91</code> tưởng 91 là số nguyên tố nên khoanh đáp án <code>2</code>! Hãy khắc cốt ghi tâm hai hợp số lẻ dưới 100 hay giả dạng số nguyên tố nhất là <b><code>91 = 7 × 13</code></b> và <b><code>51 = 3 × 17</code></b>!`
  });
  regPed('307-3', {
    thinkingHtml: `
      <ol>
        <li><b>Phân chia rạch ròi vai trò của "cạnh dài nhất 2025":</b> Trong một tam giác cân, giá trị lớn nhất 2025 có thể xuất hiện ở <b>cặp hai cạnh bên</b> <code>(2025, 2025, b)</code> HOẶC xuất hiện duy nhất ở <b>cạnh đáy</b> <code>(a, a, 2025)</code>.</li>
        <li><b>Chống đếm trùng điểm giao (Tam giác đều):</b> Tam giác đều <code>(2025, 2025, 2025)</code> cũng là tam giác cân! Nếu ở nhánh 1 cho <code>b ≤ 2025</code> thì ở nhánh 2 bắt buộc khóa chặt <code>a &lt; 2025</code>!</li>
      </ol>
    `,
    hints: [
      'Một tam giác cân có cạnh dài nhất bằng <code>2025</code> có thể thuộc 2 dạng nào: (1) Hai cạnh bằng nhau cùng dài <code>2025</code>, hoặc (2) Chỉ có 1 cạnh đáy dài <code>2025</code> và hai cạnh bên bằng <code>a &lt; 2025</code>?',
      'Ở Dạng 1 <code>(2025, 2025, b)</code> với <code>1 ≤ b ≤ 2025</code>: kiểm tra bất đẳng thức tam giác <code>2025 + b &gt; 2025</code> và <code>2025 + 2025 &gt; b</code> thấy cả <code>2025</code> giá trị của <code>b</code> đều thỏa mãn!',
      'Ở Dạng 2 <code>(a, a, 2025)</code> với <code>a ≤ 2024</code>: điều kiện tạo thành tam giác diện tích dương là <code>a + a &gt; 2025</code> — vậy số nguyên <code>a</code> bắt đầu từ bao nhiêu đến <code>2024</code>?'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Dùng Bao hàm – Loại trừ kiểm chứng không lệch 1 đơn vị):</b><br/>
      • Tập A (hai cạnh bằng nhau đều = 2025): <code>b ∈ {1..2025}</code> có <code>2025</code> tam giác.<br/>
      • Tập B (cạnh còn lại = 2025, hai cạnh bằng nhau là <code>a ≤ 2025</code>): <code>2a ≥ 2026 ⇒ a ∈ {1013..2025}</code> có <span class="m-inline">2025 − 1013 + 1 = 1013</span> tam giác.<br/>
      • Giao <span class="m-inline">A ∩ B</span> chỉ gồm đúng 1 tam giác đều <code>(2025, 2025, 2025)</code>:<br/>
      Tổng số tam giác cân = <span class="m-inline">|A| + |B| − |A ∩ B| = 2025 + 1013 − 1 = <b>3037</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Ba lỗi lệch ±1 kinh điển của 2025 AMC 10A Câu 3</div>(1) Quên rằng tam giác đều cũng được định nghĩa là tam giác cân; (2) Đếm trùng tam giác đều ở cả hai nhánh ra <code>3038</code>; hoặc (3) Giải <code>2a &gt; 2025 ⇒ a ≥ 1012</code> (nhầm vì <code>2×1012 = 2024 &lt; 2025</code>, phải từ <code>1013</code>!).`
  });
  regPed('307-4', {
    hints: [
      'Tổng cộng có <span class="m-inline">4! = 24</span> cách trao 4 chiếc mũ. Muốn không ai nhận đúng mũ của mình (ví dụ mũ 1 không ở vị trí 1, mũ 2 không ở vị trí 2...), hãy xét xem người số 1 có mấy cách đội mũ sai?',
      'Người số 1 có <b><code>3</code> cách</b> đội mũ sai (giả sử đội mũ số 2). Lúc này xét tiếp người số 2: hoặc người số 2 đội lại đúng mũ số 1, hoặc người số 2 KHÔNG đội mũ số 1!',
      'Nếu người 2 đội mũ 1 thì người 3 và 4 chỉ còn 1 cách đổi chéo mũ cho nhau (<code>1</code> cách); nếu người 2 không đội mũ 1 thì còn <code>2</code> cách xoay vòng. Nhân tổng hai nhánh với <code>3</code> lựa chọn đầu của người 1!'
    ]
  });

  // ==========================================================================
  // LỚP 8 — DẠNG 8 (308-1 .. 308-4)
  // ==========================================================================
  regPed('308-1', {
    hints: [
      'Gọi 5 số trung vị xếp từ nhỏ đến lớn là <span class="m-inline">m₁ ≤ m₂ ≤ m₃ ≤ m₄ ≤ m₅</span>, ta cần cực tiểu hóa <span class="m-inline">M = m₃</span>. Chú ý cả 3 nhóm đầu đều có trung vị <code>≤ M</code>!',
      'Trong một nhóm gồm 5 số có trung vị <code>≤ M</code>, có ít nhất mấy số trong nhóm đó phải nhỏ hơn hoặc bằng <code>M</code>? (Số nhỏ thứ 1, số nhỏ thứ 2, và chính số trung vị thứ 3!)',
      'Ba nhóm đầu rời nhau, mỗi nhóm chứa ít nhất 3 số <code>≤ M</code> ⇒ Trong cả tập <code>{1..25}</code> phải có ít nhất <code>3 × 3 = 9</code> số khác nhau đều <code>≤ M</code>!'
    ]
  });
  regPed('308-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dịch ngôn ngữ giao tiếp sang Lý thuyết Tập hợp:</b> Mỗi học sinh là một tập con gồm <code>k</code> ngôn ngữ lấy từ vũ trụ <code>n</code> ngôn ngữ. Vì mọi tập con đều có <b>cùng kích thước <code>k</code></b>, hai tập con chỉ cần khác nhau (không trùng khít) là chắc chắn mỗi tập đều có ít nhất 1 phần tử mà tập kia không có!</li>
        <li><b>Tìm cực đại của <span class="m-inline">C(n, k)</span>:</b> Trên mỗi dòng thứ <code>n</code> của Tam giác Pascal, số lớn nhất luôn nằm ở chính giữa <span class="m-inline">k = ⌊n/2⌋</span>!</li>
      </ol>
    `,
    hints: [
      'Nếu hai bạn An và Bình cùng biết đúng <code>k</code> ngôn ngữ, khi nào thì "An biết ít nhất 1 ngôn ngữ Bình không biết, và Bình cũng biết ít nhất 1 ngôn ngữ An không biết"?',
      'Khi hai tập hợp có <b>cùng số phần tử <code>k</code></b>, chỉ cần hai tập đó <b>không trùng nhau</b> là điều kiện tự động thỏa mãn! Vậy với <code>n</code> ngôn ngữ, tối đa tạo được bao nhiêu tập con phân biệt cỡ <code>k</code>?',
      'Số tập con cỡ <code>k</code> là <span class="m-inline">C(n, k)</span>, đạt lớn nhất tại <span class="m-inline">k = ⌊n/2⌋</span>. Hãy thử tính <span class="m-inline">C(8, 4)</span> xem đã đủ <code>100</code> học sinh chưa, rồi thử tiếp <span class="m-inline">C(9, 4)</span>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Liên hệ Định lý Sperner — Nếu đề KHÔNG bắt mọi học sinh biết cùng số ngôn ngữ k thì đáp án có đổi không?):</b> Cực kỳ sâu sắc: Ngay cả khi bỏ điều kiện "mỗi bạn nói cùng <code>k</code> ngôn ngữ" (chỉ giữ điều kiện không tập ngôn ngữ của bạn nào là tập con của bạn kia — gọi là một <i>Antichain</i>), theo <b>Định lý Sperner (1928)</b> lực lượng lớn nhất của hệ tập con không bao hàm nhau vẫn đúng bằng <span class="m-inline">${binom('n', '⌊n/2⌋')}</span>! Do <span class="m-inline">${binom(8,4)} = 70 &lt; 100 &lt; 126 = ${binom(9,4)}</span>, đáp số vẫn kiên cố là <b>n = 9</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm sang 2ⁿ ≥ 100 ⇒ n = 7!</div>Nếu chỉ đếm tổng mọi tập con <span class="m-inline">2⁷ = 128 ≥ 100</span> mà chọn <code>n = 7</code> là SAI, vì trong <span class="m-inline">2⁷</span> tập con có những tập con to chứa trọn tập con bé (ví dụ bạn biết 5 thứ tiếng bao trùm hết bạn biết 2 thứ tiếng)! Phải lấy các tập cùng tầng <span class="m-inline">C(n, ⌊n/2⌋) ≥ 100</span>!`
  });
  regPed('308-3', {
    thinkingHtml: `
      <ol>
        <li><b>Hiểu cơ chế Trung vị của 6 số khi đã có cặp <code>(7, 7)</code> ở giữa:</b> Trong dãy gốc <code>2, 6, 7, 7, 28</code> đã có hai số <code>7</code> đứng sát nhau. Nếu chèn <code>N ≥ 7</code> vào bên phải thì vị trí thứ 3 và thứ 4 của dãy 6 số vẫn là hai số <code>7</code>, khóa cứng trung vị bằng <code>7</code>!</li>
        <li><b>Biện luận đủ các miền để không sót nghiệm âm hoặc nghiệm nhỏ:</b> Luôn kiểm tra cả 3 miền <code>N ≥ 7</code>, <code>6 ≤ N &lt; 7</code> và <code>N &lt; 6</code> xem nghiệm giải ra có thuộc đúng miền giả sử hay không!</li>
      </ol>
    `,
    hints: [
      'Tổng của 5 số ban đầu là <code>2 + 6 + 7 + 7 + 28 = 50</code>. Khi thêm <code>N</code>, trung bình cộng của 6 số là <span class="m-inline">(50 + N) / 6</span>, còn trung vị là trung bình cộng của <b>số đứng thứ 3 và số đứng thứ 4</b> khi xếp tăng dần!',
      'Thử xét trường hợp tự nhiên nhất <b><code>N ≥ 7</code></b>: khi xếp tăng dần <code>2, 6, 7, 7, ...</code> thì hai số ở vị trí thứ 3 và thứ 4 là hai số nào? Trung vị bằng bao nhiêu?',
      'Khi <code>N ≥ 7</code>, trung vị bằng <code>7</code> ⇒ Trung bình cộng phải bằng <code>2 × 7 = 14</code> ⇒ Tổng <code>50 + N = 6 × 14 = 84</code>! (Hãy kiểm tra nhanh cả trường hợp <code>N &lt; 6</code> xem có thỏa mãn điều kiện miền không).'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Bảng giá trị Trung vị theo vị trí trượt của N — Rõ ràng 100%):</b><br/>
      • <b>Miền 1 (<code>N ≤ 6</code>):</b> Dãy sắp xếp có vị trí #3 là <code>6</code> và #4 là <code>7</code> ⇒ Trung vị = <code>6.5</code> ⇒ Cần TBC = <code>13</code> ⇒ <span class="m-inline">50 + N = 78 ⇒ N = 28</span> (Loại vì <code>28 &gt; 6</code>!).<br/>
      • <b>Miền 2 (<code>6 &lt; N &lt; 7</code>):</b> Vị trí #3 là <code>N</code> và #4 là <code>7</code> ⇒ Trung vị = <span class="m-inline">(N + 7)/2</span> ⇒ Cần TBC = <span class="m-inline">N + 7</span> ⇒ <span class="m-inline">50 + N = 6N + 42 ⇒ N = 1.6</span> (Loại vì <code>1.6 &lt; 6</code>!).<br/>
      • <b>Miền 3 (<code>N ≥ 7</code>):</b> Vị trí #3 là <code>7</code> và #4 là <code>7</code> ⇒ Trung vị = <code>7</code> ⇒ Cần TBC = <code>14</code> ⇒ <span class="m-inline">50 + N = 84 ⇒ N = <b>34</b></span> (Thỏa mãn <code>34 ≥ 7</code> ✓)!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhận nhầm nghiệm ngoại lai N = 28 nếu đề hỏi "có bao nhiêu giá trị N"!</div>Đây là lý do học sinh Chuyên Toán luôn phải đối chiếu điều kiện miền sau khi giải phương trình chia trường hợp: phương trình ở nhánh <code>N ≤ 6</code> vẫn ra con số nguyên đẹp <code>N = 28</code>, nhưng khi thay lại vào dãy thì 28 nhảy sang tận cuối dãy làm trung vị đổi thành 7 chứ không còn là 6.5 nữa!`
  });
  regPed('308-4', {
    hints: [
      'Để trung vị thứ ba <code>M</code> lớn nhất, hãy nhìn vào 3 nhóm có trung vị lớn nhất (<span class="m-inline">m₃, m₄, m₅ ≥ M</span>): trong mỗi nhóm 5 số đó, có ít nhất <b>3 số</b> (vị trí 3, 4, 5) phải lớn hơn hoặc bằng <code>M</code>!',
      'Vậy trong tập <code>{1, 2, ..., 25}</code> phải có ít nhất <code>3 × 3 = 9</code> số nguyên phân biệt đều <code>≥ M</code>!',
      'Chín số lớn nhất trong tập <code>1..25</code> là <code>{17, 18, 19, 20, 21, 22, 23, 24, 25}</code> — vậy <code>M</code> không thể vượt quá số nào? (Hoặc dùng phép đối xứng <span class="m-inline">M<sub>max</sub> = 26 − M<sub>min</sub></span>!)'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 1 (401-1 .. 401-4)
  // ==========================================================================
  regPed('401-1', {
    hints: [
      'Không giải nghiệm căn thức <span class="m-inline">2 ± √3</span>! Theo Định lý Viète cho <span class="m-inline">x² − 4x + 1 = 0</span>, ta có ngay tổng <span class="m-inline">x₁ + x₂ = 4</span> và tích <span class="m-inline">x₁x₂ = 1</span>.',
      'Bước trung gian: hãy tính tổng bình phương <span class="m-inline">S₂ = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂</span> trước!',
      'Có <span class="m-inline">S₂ = 14</span> rồi, hãy bình phương chính <span class="m-inline">S₂</span> lên: <span class="m-inline">(x₁² + x₂²)² = x₁⁴ + x₂⁴ + 2(x₁x₂)²</span> để rút ra <span class="m-inline">S₄</span>!'
    ]
  });
  regPed('401-2', {
    thinkingHtml: `
      <ol>
        <li><b>Xử lý tổng lũy thừa bậc LẺ (<span class="m-inline">S₅</span>):</b> Không thể bình phương trực tiếp từ bậc chẵn lên bậc 5, nên ta có 2 vũ khí chuẩn: (1) <i>Truy hồi tuyến tính Newton</i> <span class="m-inline">S₅ = 4S₄ − S₃</span>; hoặc (2) <i>Nhân ghép bậc 2 với bậc 3</i>: <span class="m-inline">(x₁² + x₂²)(x₁³ + x₂³)</span>!</li>
      </ol>
    `,
    hints: [
      'Vì <span class="m-inline">x₁, x₂</span> là nghiệm của <span class="m-inline">x² − 4x + 1 = 0</span> nên <span class="m-inline">x⁵ = 4x⁴ − x³</span> cho mỗi nghiệm! Cộng hai nghiệm lại ta có công thức truy hồi nào nối <span class="m-inline">S₅</span> với <span class="m-inline">S₄</span> và <span class="m-inline">S₃</span>?',
      'Ta có <span class="m-inline">S₅ = 4·S₄ − S₃</span>! Từ <span class="m-inline">S₁ = 4</span> và <span class="m-inline">S₂ = 14</span>, hãy tính <span class="m-inline">S₃ = 4·S₂ − S₁</span> (hoặc <span class="m-inline">S₁³ − 3P·S₁</span>) và <span class="m-inline">S₄ = 194</span>.',
      'Thay <span class="m-inline">S₄ = 194</span> và <span class="m-inline">S₃ = 52</span> vào <span class="m-inline">S₅ = 4 × 194 − 52</span> (hoặc lấy <span class="m-inline">S₂ · S₃ − P² · S₁ = 14 × 52 − 4</span>)!'
    ],
    secondWayHtml: `
      <p><b>Cách 3 (Khai triển đối xứng <span class="m-inline">(x₁ + x₂)⁵</span> kiểm chứng độc lập):</b> Dùng dòng thứ 5 của Tam giác Pascal <code>1, 5, 10, 10, 5, 1</code> với <span class="m-inline">x₁x₂ = 1</span>:<br/>
      <span class="m-inline">4⁵ = (x₁ + x₂)⁵ = (x₁⁵ + x₂⁵) + 5x₁x₂(x₁³ + x₂³) + 10x₁²x₂²(x₁ + x₂)</span><br/>
      <span class="m-inline">⇒ 1024 = S₅ + 5(1)(52) + 10(1)(4) = S₅ + 260 + 40 = S₅ + 300 ⇒ S₅ = 1024 − 300 = <b>724</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhân (x₁² + x₂²)(x₁³ + x₂³) mà quên trừ số hạng chéo!</div>Khi lấy <span class="m-inline">(x₁² + x₂²)(x₁³ + x₂³) = 14 × 52 = 728</span>, nhiều bạn quên mất tích này sinh ra thêm 2 hạng tử chéo <span class="m-inline">x₁²x₂³ + x₂²x₁³ = (x₁x₂)²(x₁ + x₂) = 1² × 4 = 4</span>! Phải lấy <code>728 − 4 = 724</code>.`
  });
  regPed('401-3', {
    thinkingHtml: `
      <ol>
        <li><b>Dấu hiệu nhận diện bài Viète bất đối xứng trong đề thi vào 10 Chuyên:</b> Biểu thức <span class="m-inline">x₁⁴ + 5x₂³ − 2x₂²</span> trông lệch hẳn giữa <span class="m-inline">x₁</span> và <span class="m-inline">x₂</span>, nhưng các hệ số <code>5</code> và <code>−2</code> lại trùng khít với hệ số của phương trình gốc <span class="m-inline">x² − 5x + 2 = 0</span>!</li>
        <li><b>Kỹ thuật "Dùng phương trình gốc nâng/hạ bậc khử lệch":</b> Thay <span class="m-inline">5x₂ − 2 = x₂²</span> vào cụm sau sẽ biến toàn bộ cụm lệch thành đúng <span class="m-inline">x₂⁴</span>!</li>
      </ol>
    `,
    hints: [
      'Đừng bao giờ tính lẻ <span class="m-inline">x₁</span> và <span class="m-inline">x₂</span> bằng căn thức! Hãy nhìn kỹ cụm <span class="m-inline">5x₂³ − 2x₂² = x₂²(5x₂ − 2)</span> và so sánh <span class="m-inline">5x₂ − 2</span> với phương trình gốc <span class="m-inline">x² − 5x + 2 = 0</span>!',
      'Vì <span class="m-inline">x₂</span> là nghiệm của <span class="m-inline">x² − 5x + 2 = 0</span> nên <span class="m-inline">5x₂ − 2 = x₂²</span>! Vậy <span class="m-inline">x₂²(5x₂ − 2) = x₂² · x₂² = x₂⁴</span>, đưa <span class="m-inline">M</span> về tổng đối xứng <span class="m-inline">x₁⁴ + x₂⁴</span>!',
      'Dùng Định lý Viète với <span class="m-inline">x₁ + x₂ = 5</span> và <span class="m-inline">x₁x₂ = 2</span>: tính <span class="m-inline">S₂ = 5² − 2(2) = 21</span>, rồi tính <span class="m-inline">S₄ = S₂² − 2(x₁x₂)²</span> (nhớ bình phương cả <span class="m-inline">x₁x₂ = 2</span>)!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Hạ bậc x₁⁴ xuống bậc 1 thay vì nâng bậc x₂³ lên bậc 4!):</b> Từ <span class="m-inline">x² = 5x − 2</span>:<br/>
      • Với <span class="m-inline">x₁</span>: <span class="m-inline">x₁⁴ = (5x₁ − 2)² = 25x₁² − 20x₁ + 4 = 25(5x₁ − 2) − 20x₁ + 4 = 105x₁ − 46</span>.<br/>
      • Với <span class="m-inline">x₂</span>: <span class="m-inline">5x₂³ − 2x₂² = x₂²(5x₂ − 2) = (5x₂ − 2)² = 105x₂ − 46</span>.<br/>
      Cộng lại: <span class="m-inline">M = 105(x₁ + x₂) − 92 = 105 × 5 − 92 = 525 − 92 = <b>433</b></span> (kiểm chứng khớp tuyệt đối)!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy cần kiểm tra trước khi kết luận trong bài tự luận Chuyên</div>(1) Luôn kiểm tra <span class="m-inline">Δ = 25 − 8 = 17 &gt; 0</span> để khẳng định phương trình có 2 nghiệm thực trước khi áp dụng Viète.<br/>(2) Khi tính <span class="m-inline">S₄ = S₂² − 2P²</span> với <span class="m-inline">P = 2</span>, phải trừ <span class="m-inline">2 × 2² = 8</span> (ra <code>433</code>) chứ không phải trừ <span class="m-inline">2 × 2 = 4</span> (ra <code>437</code>)!`
  });
  regPed('401-4', {
    hints: [
      'Quy đồng mẫu thức chung <span class="m-inline">x₁x₂</span> cho hai phân thức: <span class="m-inline">K = (x₁⁴ + x₂⁴) / (x₁x₂)</span>!',
      'Theo Viète từ <span class="m-inline">x² − 6x + 2 = 0</span>: <span class="m-inline">S₁ = 6</span> và <span class="m-inline">P = 2</span> ⇒ <span class="m-inline">S₂ = 6² − 2(2) = 32</span>.',
      'Tính tử số <span class="m-inline">S₄ = S₂² − 2P² = 32² − 2(2²)</span>, rồi đừng quên <b>chia cho mẫu số <code>P = 2</code></b>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 2 (402-1 .. 402-4)
  // ==========================================================================
  regPed('402-1', {
    hints: [
      'Bổ đề cốt lõi: với hai đường tròn bán kính <code>A</code> và <code>B</code> tiếp xúc ngoài và cùng tiếp xúc mặt đất, nối hai tâm (dài <code>A + B</code>) và hạ vuông góc tạo hình thang vuông có hiệu hai đáy <code>|A − B|</code>. Theo Pythagore, đoạn tiếp điểm trên mặt đất bằng bao nhiêu?',
      'Đoạn tiếp điểm trên mặt đất luôn bằng <span class="m-inline">√((A + B)² − (A − B)²) = 2√(AB)</span>! Áp dụng cho cả 3 cặp đường tròn tiếp xúc!',
      'Điểm tiếp đất của viên bi <code>r</code> nằm giữa hai bánh xe <code>9</code> và <code>4</code> nên <span class="m-inline">2√(9r) + 2√(4r) = 2√(9 × 4)</span> — rút gọn tìm <span class="m-inline">√r</span> rồi bình phương lên!'
    ]
  });
  regPed('402-2', {
    thinkingHtml: `
      <ol>
        <li><b>Nhận diện cặp bán kính chính phương:</b> <span class="m-inline">R₁ = 16 = 4²</span> và <span class="m-inline">R₂ = 9 = 3²</span> đều khai căn nguyên, nên dùng hệ thức nghịch đảo căn <span class="m-inline">1/√r = 1/√R₁ + 1/√R₂</span> giải ra phân số tối giản chỉ trong 2 phép tính!</li>
      </ol>
    `,
    hints: [
      'Viên bi nhỏ bán kính <code>r</code> nằm ở khe giữa hai bánh xe <code>R₁ = 16</code> và <code>R₂ = 9</code> trên cùng tiếp tuyến ngang <code>d</code>.',
      'Dùng tổng đoạn tiếp tuyến <span class="m-inline">2√(16r) + 2√(9r) = 2√(16 × 9)</span>, hoặc dùng trực tiếp công thức nghịch đảo căn <span class="m-inline">1/√r = 1/√16 + 1/√9</span>!',
      'Từ <span class="m-inline">1/√r = 1/4 + 1/3 = 7/12</span>, nghịch đảo thành <span class="m-inline">√r = 12/7</span> rồi nhớ <b>bình phương lên</b> để ra bán kính <code>r</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Trình bày đầy đủ hình thang vuông chuẩn tự luận thi vào 10 Chuyên):</b> Gọi tâm và tiếp điểm trên <code>d</code> của ba đường tròn là <span class="m-inline">(O₁, T₁), (O, T), (O₂, T₂)</span>. Kẻ <span class="m-inline">OH ⊥ O₁T₁</span> tại <code>H</code> ⇒ <span class="m-inline">O₁H = 16 − r</span>, <span class="m-inline">O₁O = 16 + r</span> ⇒ <span class="m-inline">T₁T = OH = √((16+r)² − (16−r)²) = 8√r</span>. Hoàn toàn tương tự <span class="m-inline">TT₂ = 6√r</span> và <span class="m-inline">T₁T₂ = 2√(16·9) = 24</span>. Từ <span class="m-inline">8√r + 6√r = 24 ⇒ 14√r = 24 ⇒ √r = 12/7 ⇒ r = <b>144/49 cm</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên bình phương bước cuối (điền nhầm 12/7 thay vì 144/49)!</div>Sau khi giải xong <span class="m-inline">√r = 12/7</span>, rất nhiều thí sinh hấp tấp điền luôn <code>12/7</code>! Kiểm tra thứ nguyên độ dài: với bánh xe 16 cm và 9 cm, viên bi chèn ở khe dưới có <span class="m-inline">r = 144/49 ≈ 2.94 cm</span> hợp lý hơn hẳn <span class="m-inline">12/7 ≈ 1.71 cm</span>.`
  });
  regPed('402-3', {
    thinkingHtml: `
      <ol>
        <li><b>Đảo chiều bài toán (Inverse Problem):</b> Thay vì cho 2 bánh xe lớn tìm viên bi ở giữa, đề cho viên bi nhỏ ở giữa (<code>r = 4</code>) và một bánh xe bên cạnh (<code>R₁ = 9</code>), bắt giải ngược tìm bánh xe lớn thứ hai (<span class="m-inline">R₂</span>)!</li>
        <li><b>Xác định đúng vị trí ai nằm giữa ai trên tiếp tuyến <code>d</code>:</b> Đường tròn nhỏ nhất <code>r = 4</code> nằm lọt ở khe giữa, nên <span class="m-inline">1/√r</span> là <b>tổng</b> của <span class="m-inline">1/√R₁</span> và <span class="m-inline">1/√R₂</span>!</li>
      </ol>
    `,
    hints: [
      'Đọc kỹ vị trí hình học: đường tròn nhỏ nhất <code>r = 4</code> nằm ở <b>khe giữa</b> hai đường tròn <code>R₁ = 9</code> và <code>R₂</code>! Vậy trên mặt đất <code>d</code>, tiếp điểm nào nằm ở giữa hai tiếp điểm còn lại?',
      'Tiếp điểm của đường tròn <code>r = 4</code> nằm ở giữa, nên <span class="m-inline">2√(9 × 4) + 2√(R₂ × 4) = 2√(9 × R₂)</span> (hoặc tương đương <span class="m-inline">1/√4 = 1/√9 + 1/√R₂</span>)!',
      'Chuyển vế tính <span class="m-inline">1/√R₂ = 1/2 − 1/3 = 1/6</span>, từ đó suy ra <span class="m-inline">√R₂</span> và bình phương lên!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đặt ẩn <span class="m-inline">t = √R₂ &gt; 0</span> trên phương trình khoảng cách tiếp điểm):</b><br/>
      • Đoạn tiếp điểm giữa <code>(9)</code> và <code>(4)</code>: <span class="m-inline">2√(9 × 4) = 12 cm</span>.<br/>
      • Đoạn tiếp điểm giữa <code>(4)</code> và <code>(R₂)</code>: <span class="m-inline">2√(4 · t²) = 4t cm</span>.<br/>
      • Đoạn tiếp điểm tổng giữa <code>(9)</code> và <code>(R₂)</code>: <span class="m-inline">2√(9 · t²) = 6t cm</span>.<br/>
      Cộng đoạn thẳng: <span class="m-inline">12 + 4t = 6t ⇔ 2t = 12 ⇔ t = 6 ⇒ R₂ = t² = <b>36 cm</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy cộng nhầm 1/√R₂ = 1/√4 + 1/√9 = 5/6!</div>Nếu không đọc kỹ câu <i>"đường tròn nhỏ nhất r = 4 nằm ở khe giữa"</i> mà áp công thức máy móc lấy <code>1/2 + 1/3 = 5/6 ⇒ 36/25</code> thì đó là bán kính của viên bi nhỏ hơn nữa nằm kẹt giữa 4 và 9, chứ không phải bánh xe lớn thứ ba!`
  });
  regPed('402-4', {
    hints: [
      'Ở Bài Mẫu ta đã biết viên bi thế hệ 1 nằm giữa <span class="m-inline">R₁ = 9</span> và <span class="m-inline">R₂ = 4</span> có <span class="m-inline">√r₁ = 6/5</span> (tức <span class="m-inline">1/√r₁ = 5/6</span>).',
      'Viên bi siêu nhỏ thế hệ 2 (<span class="m-inline">r₂</span>) nằm ở khe giữa bánh xe <span class="m-inline">R₁ = 9</span> và viên bi <span class="m-inline">r₁ = 36/25</span> và vẫn tiếp xúc mặt đất <code>d</code> — tức cấu hình 3 đường tròn tiếp xúc lặp lại y hệt!',
      'Áp dụng công thức nghịch đảo căn cho cặp <span class="m-inline">(R₁, r₁)</span>: <span class="m-inline">1/√r₂ = 1/√9 + 1/√r₁ = 1/3 + 5/6</span>, tìm phân số tối giản <span class="m-inline">r₂ = p/q</span> rồi cộng <code>p + q</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 3 (403-1 .. 403-4)
  // ==========================================================================
  regPed('403-1', {
    hints: [
      'Thử đếm số chuỗi nhị phân không chứa <code>"11"</code> cho các độ dài nhỏ trước: với <code>n = 1</code> có <code>2</code> chuỗi (<code>0, 1</code>); với <code>n = 2</code> có <code>3</code> chuỗi (<code>00, 01, 10</code>); với <code>n = 3</code> có mấy chuỗi?',
      'Với độ dài <code>n</code> bất kỳ, hãy chia các chuỗi hợp lệ làm 2 nhóm theo bit cuối cùng: nếu kết thúc bằng <code>"0"</code> thì <code>n − 1</code> bit đầu tùy ý hợp lệ (<code>F(n−1)</code> chuỗi); nếu kết thúc bằng <code>"1"</code> thì bit sát trước nó bắt buộc là <code>"0"</code> (đuôi <code>"01"</code>), còn <code>n − 2</code> bit đầu tùy ý hợp lệ (<code>F(n−2)</code> chuỗi)!',
      'Dùng công thức Fibonacci <span class="m-inline">F(n) = F(n−1) + F(n−2)</span> xuất phát từ <code>F(1) = 2, F(2) = 3</code> cộng nối tiếp tới <code>F(10)</code>!'
    ]
  });
  regPed('403-2', {
    thinkingHtml: `
      <ol>
        <li><b>Quy hoạch động có chướng ngại vật:</b> Công thức chuyển trạng thái leo thang 1 hoặc 2 bậc vẫn là <span class="m-inline">W(k) = W(k−1) + W(k−2)</span>, chỉ cần khóa cứng <span class="m-inline">W(5) = 0</span> tại bậc hỏng!</li>
        <li><b>Góc nhìn Tổ hợp "Cổ chai bắt buộc":</b> Vì không thể bước quá 2 bậc mà bậc 5 bị gãy, mọi hành trình sống sót lên bậc 9 <b>100% phải đặt chân lên bậc 4, nhảy bước đôi qua đầu bậc 5 đáp xuống bậc 6</b>!</li>
      </ol>
    `,
    hints: [
      'Gọi <code>W(k)</code> là số cách leo lên tới bậc <code>k</code> (mỗi lần bước 1 hoặc 2 bậc). Hãy tính nhanh <code>W(1), W(2), W(3), W(4)</code> từ sàn <code>W(0) = 1</code>!',
      'Ta có <code>W(1)=1, W(2)=2, W(3)=3, W(4)=5</code>. Vì bậc 5 bị hỏng không được dẫm lên nên gán cứng <b><code>W(5) = 0</code></b>! Vậy số cách lên bậc 6 là <code>W(6) = W(5) + W(4)</code> bằng mấy?',
      'Từ <code>W(5) = 0</code> và <code>W(6) = 5</code>, hãy cộng tiếp <code>W(7) = W(6) + W(5)</code>, <code>W(8) = W(7) + W(6)</code> và <code>W(9) = W(8) + W(7)</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tách tích 2 giai đoạn qua cú nhảy bắt buộc 4 → 6):</b> Vì mỗi bước dài tối đa 2 bậc và bậc 5 bị cấm, không thể nhảy từ 3 lên 6 (xa 3 bậc), nên mọi đường đi hợp lệ bắt buộc gồm:<br/>
      1. Leo từ bậc <code>0 → 4</code>: có <code>5</code> cách.<br/>
      2. Nhảy 1 bước đôi duy nhất từ <code>4 → 6</code>: có <code>1</code> cách.<br/>
      3. Leo từ bậc <code>6 → 9</code> (tương đương leo cầu thang <code>9 − 6 = 3</code> bậc bình thường): có <code>3</code> cách.<br/>
      Nhân 3 chặng độc lập: <span class="m-inline">5 × 1 × 3 = <b>15 cách</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên đặt W(5) = 0 khi tính W(7) = W(6) + W(5)!</div>Một số học sinh tính đúng <code>W(6) = 5</code>, nhưng sang bậc 7 lại theo quán tính Fibonacci lấy <code>5 + 5 = 10</code> (quên mất <code>W(5) = 0</code> nên <code>W(7) = 5 + 0</code> vẫn chỉ bằng <code>5</code>!). Kiểm chứng lại bằng Cách 2 (<code>5 × 3 = 15</code>) giúp khóa chặt sai sót này!`
  });
  regPed('403-3', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao hệ số của <span class="m-inline">a<sub>n−2</sub></span> lại là <code>2</code> chứ không phải <code>3</code>?</b> Khi xét cách lấp kín phần đuôi của hành lang <code>2 × n</code>: nếu lấp bằng 1 viên dọc <code>2×1</code> ở cột cuối thì còn <code>2 × (n−1)</code>. Nếu lấp khối <code>2 × 2</code> cuối cùng thì có 3 kiểu lát khối <code>2×2</code> (2 dọc, 2 ngang, 1 vuông 2×2) — NHƯNG kiểu "2 viên dọc" đã nằm trong trường hợp đầu (có 1 viên dọc ở cột cuối) rồi, nên chỉ được cộng thêm <b>2 kiểu không có vách cắt dọc ở cột cuối</b> (2 viên ngang chồng nhau hoặc 1 viên vuông 2×2)!</li>
      </ol>
    `,
    hints: [
      'Gọi <span class="m-inline">a<sub>n</sub></span> là số cách lát hành lang <code>2 × n</code>. Hãy đếm cẩn thận 2 giá trị đầu: với <code>2 × 1</code> có <code>a₁ = 1</code> cách; với <code>2 × 2</code> có mấy cách (dùng gạch <code>1×2</code> và gạch vuông <code>2×2</code>)?',
      'Với <code>2 × 2</code> có <b><code>a₂ = 3</code> cách</b> (2 viên dọc, 2 viên ngang, hoặc 1 viên vuông 2×2). Bây giờ xét cột cuối cùng thứ <code>n</code> của bảng <code>2 × n</code>: có những cách nào phủ kín cột cuối mà không bị đếm trùng?',
      'Hoặc đặt 1 viên dọc ở cột cuối (<span class="m-inline">a<sub>n−1</sub></span> cách), hoặc phủ 2 cột cuối bằng 2 viên ngang / 1 viên vuông 2×2 (<span class="m-inline">2 · a<sub>n−2</sub></span> cách) ⇒ Dùng <span class="m-inline">a<sub>n</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub></span> tính lên <code>a₈</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Công thức đóng của Dãy Jacobsthal — Tính thẳng <span class="m-inline">a₈</span> trong 5 giây!):</b> Nghiệm phương trình đặc trưng <span class="m-inline">λ² − λ − 2 = 0</span> là <span class="m-inline">λ₁ = 2, λ₂ = −1</span>, cho công thức tổng quát tuyệt đẹp:<br/>
      <span class="m-inline">a<sub>n</sub> = ${frac('2<sup>n+1</sup> + (−1)ⁿ', '3')}</span>!<br/>
      Kiểm tra: <code>a₁ = (4−1)/3 = 1</code>; <code>a₂ = (8+1)/3 = 3</code>; và tại <code>n = 8</code>: <span class="m-inline">a₈ = ${frac('2⁹ + (−1)⁸', '3')} = ${frac('512 + 1', '3')} = ${frac('513', '3')} = <b>171</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm trùng ra công thức sai aₙ = aₙ₋₁ + 3aₙ₋₂!</div>Đây là cái bẫy kinh điển nhất trong môn Toán rời rạc &amp; Quy hoạch động: nếu ở nhánh <span class="m-inline">a<sub>n−2</sub></span> bạn tính cả trường hợp "2 viên gạch dọc cạnh nhau" thì cấu hình đó đã có viên gạch dọc ở cột cuối (bị đếm trùng 100% với nhánh <span class="m-inline">a<sub>n−1</sub></span>!).`
  });
  regPed('403-4', {
    hints: [
      'Gọi <span class="m-inline">T<sub>n</sub></span> là số chuỗi tam phân <code>{0, 1, 2}</code> độ dài <code>n</code> không chứa <code>"00"</code>. Cơ sở: <code>T₁ = 3</code> và <code>T₂ = 3² − 1 = 8</code> (chỉ loại chuỗi <code>"00"</code>).',
      'Xét ký tự cuối cùng của chuỗi độ dài <code>n</code>: nếu kết thúc bằng <code>1</code> hoặc <code>2</code> (2 lựa chọn hoàn toàn tự do!), <code>n − 1</code> vị trí đầu có bao nhiêu cách?',
      'Nếu kết thúc bằng <code>0</code>, ký tự sát trước nó bắt buộc phải là <code>1</code> hoặc <code>2</code> (2 lựa chọn: đuôi <code>"10"</code> hoặc <code>"20"</code>) và <code>n − 2</code> vị trí đầu có <span class="m-inline">T<sub>n−2</sub></span> cách ⇒ Áp dụng <span class="m-inline">T<sub>n</sub> = 2T<sub>n−1</sub> + 2T<sub>n−2</sub></span> tới <code>n = 5</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 4 (404-1 .. 404-4)
  // ==========================================================================
  regPed('404-1', {
    hints: [
      'Tam giác vàng <code>13 – 14 – 15</code> khi hạ đường cao <code>AD</code> xuống đáy <code>BC = 14</code> sẽ tách vừa khít thành hai tam giác vuông Pythagore quen thuộc <code>5 – 12 – 13</code> và <code>9 – 12 – 15</code> (tức <code>BD = 5, DC = 9, AD = 12</code>)!',
      'Kéo dài đường cao <code>AD</code> cắt đường tròn <code>(O)</code> tại <code>H\'</code>: chứng minh <code>H\'</code> đối xứng với trực tâm <code>H</code> qua <code>BC</code> (<code>DH = DH\'</code>) hoặc xét tam giác vuông đồng dạng <code>△BDH ~ △ADC</code>!',
      'Từ <span class="m-inline">AD · DH\' = BD · DC ⇔ 12 · DH = 5 × 9 = 45</span>, tính được <code>DH = 3.75</code> rồi lấy <code>AH = AD − DH</code>!'
    ]
  });
  regPed('404-2', {
    thinkingHtml: `
      <ol>
        <li><b>Hai con đường chuẩn mực tìm bán kính ngoại tiếp <code>R</code> từ 3 cạnh:</b> (1) <i>Công thức diện tích</i> <span class="m-inline">S = abc / (4R)</span> kết hợp Heron (hoặc đường cao <code>AD = 12</code>); (2) <i>Kẻ đường kính phụ <code>AK = 2R</code></i> tạo cặp tam giác vuông đồng dạng <span class="m-inline">△ABD ~ △AKC</span>!</li>
      </ol>
    `,
    hints: [
      'Từ Bài Mẫu, tam giác <code>13 – 14 – 15</code> có cạnh đáy <code>BC = 14</code> và đường cao tương ứng <code>AD = 12</code>. Vậy diện tích <code>S</code> của tam giác <code>ABC</code> bằng bao nhiêu?',
      'Diện tích <code>S = ½ × 14 × 12 = 84</code>. Bạn có nhớ công thức liên hệ giữa diện tích <code>S</code>, tích ba cạnh <code>a·b·c</code> và bán kính đường tròn ngoại tiếp <code>R</code> không?',
      'Dùng <span class="m-inline">R = (a · b · c) / (4S) = (13 × 14 × 15) / (4 × 84)</span> (hoặc kẻ đường kính <code>AK = 2R</code> dùng <span class="m-inline">AB · AC = 2R · AD</span>) rồi rút gọn phân số!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Kẻ đường kính phụ AK chứng minh trực tiếp công thức <span class="m-inline">AB·AC = 2R·AD</span> chuẩn tự luận Lớp 9):</b> Kẻ đường kính <code>AK = 2R</code> của đường tròn <code>(O)</code>. Xét <code>△ABD</code> và <code>△AKC</code> có:<br/>
      • <span class="m-inline">∠ADB = ∠ACK = 90°</span> (góc nội tiếp chắn nửa đường tròn).<br/>
      • <span class="m-inline">∠ABD = ∠AKC</span> (hai góc nội tiếp cùng chắn cung <code>AC</code>).<br/>
      Suy ra <span class="m-inline">△ABD ~ △AKC (g.g) ⇒ ${frac('AB','AK')} = ${frac('AD','AC')} ⇒ 2R = AK = ${frac('AB · AC','AD')} = ${frac('13 × 15','12')} = ${frac('65','4')} ⇒ R = <b>${frac('65','8')} = 8.125</b></span>!<br/>
      <i>(Kiểm chứng chéo với Bài Mẫu: <span class="m-inline">OM = AH / 2 = 33/8</span> ⇒ <span class="m-inline">R = √(OM² + BM²) = √((33/8)² + 7²) = √((1089 + 3136)/64) = √(4225/64) = 65/8</span> khớp 100%!)</i></p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm bán kính ngoại tiếp R với bán kính nội tiếp r = S / p!</div>Trong tam giác <code>13–14–15</code> (<code>S = 84, p = 21</code>): bán kính đường tròn <b>nội tiếp</b> là <span class="m-inline">r = S / p = 84 / 21 = 4</span>, còn bán kính đường tròn <b>ngoại tiếp</b> là <span class="m-inline">R = abc / (4S) = <b>65/8 = 8.125</b></span>! Luôn kiểm tra <span class="m-inline">R ≥ 2r</span> (Bất đẳng thức Euler: <span class="m-inline">8.125 &gt; 2×4 = 8</span> ✓)!`
  });
  regPed('404-3', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao không biết cạnh nào của tam giác mà vẫn tính được chính xác <code>AH</code>?</b> Vì bổ đề kinh điển <b><code>AH = 2 · OM</code></b> chỉ phụ thuộc vào khoảng cách từ tâm <code>O</code> đến dây <code>BC</code>, mà góc nội tiếp <code>∠BAC = 60°</code> đã khóa cứng góc ở tâm <code>∠BOC = 120°</code>!</li>
      </ol>
    `,
    hints: [
      'Đề cho phép hai cạnh <code>AB, AC</code> thay đổi tự do nhưng giữ cố định <code>R = 10 cm</code> và <code>∠BAC = 60°</code>. Hãy nhớ lại bổ đề đường kính <code>BK</code> ở Bài Mẫu: độ dài <code>AH</code> luôn gấp mấy lần khoảng cách <code>OM</code> từ tâm <code>O</code> tới dây <code>BC</code>?',
      'Luôn có <b><code>AH = 2 · OM</code></b>! Mặt khác, góc nội tiếp <code>∠BAC = 60°</code> chắn cung nhỏ <code>BC</code>, vậy góc ở tâm <code>∠BOC</code> bằng bao nhiêu độ?',
      '<code>∠BOC = 120°</code>, mà <code>OM ⊥ BC</code> là phân giác nên trong tam giác vuông <code>△OMB</code> ta có <code>∠BOM = 60°</code> và cạnh huyền <code>OB = R = 10 cm</code> ⇒ Tính <code>OM = R · cos 60°</code> rồi nhân đôi!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Định lý Sin kết hợp tam giác vuông — Hoặc đặc biệt hóa tam giác đều!):</b><br/>
      • <b>Chứng minh lượng giác tổng quát:</b> Trong <code>△AEH</code> vuông tại <code>E</code> (với <code>BE ⊥ AC, CF ⊥ AB</code>): <span class="m-inline">∠EHF = 180° − A</span>, định lý Sin trên đường tròn đường kính <code>AH</code> ngoại tiếp tứ giác <code>AEHF</code> cho <span class="m-inline">EF = AH · sin A</span>; mặt khác <span class="m-inline">△AEF ~ △ABC</span> theo tỉ số <span class="m-inline">cos A</span> nên <span class="m-inline">EF = BC · cos A = (2R sin A) cos A</span> ⇒ <b><span class="m-inline">AH = 2R cos A</span></b>! Thay <span class="m-inline">R = 10, A = 60°</span> được <span class="m-inline">AH = 2 × 10 × ${frac('1','2')} = <b>10 cm</b></span>!<br/>
      • <b>Kiểm chứng đặc biệt hóa 3 giây:</b> Chọn <code>△ABC</code> là tam giác đều nội tiếp <code>(O; 10)</code> ⇒ Trực tâm <code>H</code> trùng tâm <code>O</code> ⇒ <code>AH = AO = R = 10 cm</code>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Mở rộng nếu tam giác TÙ (∠A = 120°) thì sao?</div>Công thức tổng quát cho mọi tam giác nhọn hay tù là <b><span class="m-inline">AH = 2R · |cos A|</span></b>! Dù <code>∠A = 60°</code> hay <code>∠A = 120°</code> thì độ dài đoạn <code>AH</code> đều bằng đúng bán kính <code>R</code>!`
  });
  regPed('404-4', {
    hints: [
      'Tận dụng trọn vẹn kết quả của Bài Mẫu và Đề 2 trên tam giác <code>13–14–15</code>: trên đáy <code>BC = 14</code> (trung điểm <code>M</code> có <code>BM = 7</code>), chân đường cao <code>D</code> có <code>BD = 5</code> nên khoảng cách ngang giữa <code>O</code> và <code>H</code> chính là <code>MD = 7 − 5 = 2</code>!',
      'Tính tọa độ cao theo phương vuông góc với <code>BC</code>: trực tâm <code>H</code> có độ cao <span class="m-inline">DH = AD − AH = 12 − 33/4 = 15/4 = 30/8</span>; còn tâm <code>O</code> có độ cao <span class="m-inline">OM = AH / 2 = 33/8</span>!',
      'Vậy hiệu độ cao đứng giữa <code>O</code> và <code>H</code> chỉ là <span class="m-inline">33/8 − 30/8 = 3/8</span>, còn khoảng cách ngang là <code>2</code>! Dùng Pythagore <span class="m-inline">OH² = 2² + (3/8)²</span> rồi nhân với <code>64</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 5 (405-1 .. 405-4)
  // ==========================================================================
  regPed('405-1', {
    hints: [
      'Nhận xét hằng số <code>57 = 3 × 19</code> chia hết cho <code>3</code>! Khi chia một số chính phương <span class="m-inline">y²</span> cho <code>3</code>, số dư chỉ có thể là <code>0</code> hoặc <code>1</code> (không bao giờ dư 2!).',
      'Xét <span class="m-inline">2<sup>x</sup> + 57 = y²</span> theo <code>mod 3</code>: <span class="m-inline">(−1)<sup>x</sup> ≡ y² (mod 3)</span>. Nếu <code>x</code> là số lẻ thì vế trái dư <code>−1 ≡ 2 (mod 3)</code> (vô lý!) ⇒ <b><code>x</code> bắt buộc là số chẵn <code>x = 2k</code></b>!',
      'Thay <code>x = 2k</code> để xuất hiện hiệu hai bình phương <span class="m-inline">(y − 2ᵏ)(y + 2ᵏ) = 57 = 1 × 57 = 3 × 19</span> rồi giải hai trường hợp ước số!'
    ]
  });
  regPed('405-2', {
    thinkingHtml: `
      <ol>
        <li><b>Hai vũ khí song kiếm hợp bích cho phương trình đa thức chính phương <span class="m-inline">n² + 2n + 12 = k²</span>:</b><br/>
        • <i>Vũ khí 1 (Đưa về tích hiệu hai bình phương):</i> Gom <span class="m-inline">(n + 1)² + 11 = k² ⇔ (k − n − 1)(k + n + 1) = 11</span>.<br/>
        • <i>Vũ khí 2 (Phương pháp Kẹp giữa hai bình phương liên tiếp):</i> Khi <code>n</code> đủ lớn, <span class="m-inline">(n + 1)² + 11</span> lọt thỏm vào khe giữa <span class="m-inline">(n + 1)²</span> và <span class="m-inline">(n + 2)²</span>!</li>
      </ol>
    `,
    hints: [
      'Hãy tách 3 hạng tử của <span class="m-inline">n² + 2n + 12</span> thành hằng đẳng thức bình phương của <code>(n + 1)</code> cộng phần dư: <span class="m-inline">n² + 2n + 12 = (n + 1)² + 11</span>!',
      'Đặt <span class="m-inline">(n + 1)² + 11 = k²</span> (với <code>k</code> nguyên dương) và chuyển vế dùng hiệu hai bình phương: <span class="m-inline">k² − (n + 1)² = 11 ⇔ (k − n − 1)(k + n + 1) = 11</span>!',
      'Vì <code>11</code> là số nguyên tố và <span class="m-inline">k + n + 1 &gt; k − n − 1 &gt; 0</span>, cặp ước duy nhất là <code>k − n − 1 = 1</code> và <code>k + n + 1 = 11</code>. Giải hệ tìm <code>n</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Phương pháp Kẹp giữa hai số chính phương liên tiếp — Chuẩn mực mở rộng lên bậc 3, bậc 4):</b> Với mọi <code>n ≥ 1</code> ta luôn có cận dưới <span class="m-inline">(n + 1)² &lt; (n + 1)² + 11</span>. Xét bình phương liền kề ngay sau đó là <span class="m-inline">(n + 2)² = (n + 1)² + 2n + 3</span>:<br/>
      • Khi <span class="m-inline">2n + 3 &gt; 11 ⇔ 2n &gt; 8 ⇔ n ≥ 5</span>: ta có <span class="m-inline">(n + 1)² &lt; n² + 2n + 12 &lt; (n + 2)²</span> (bị kẹp giữa hai số chính phương liên tiếp nên vô nghiệm!).<br/>
      • Khi <code>n = 4</code>: <span class="m-inline">2n + 3 = 11</span> nên biểu thức bằng đúng <span class="m-inline">(4 + 2)² = 36 = 6²</span> (Nhận!).<br/>
      • Thử <code>n ∈ {1, 2, 3}</code> cho <code>15, 20, 27</code> đều không chính phương ⇒ Duy nhất <b>n = 4</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trả lời nhầm k = 6 thay vì n = 4!</div>Sau khi tìm ra số chính phương <code>36 = 6²</code>, hãy đọc kỹ đề hỏi giá trị của biến <b><code>n</code></b> (<code>n = 4</code>) chứ không hỏi căn bậc hai <code>k = 6</code>!`
  });
  regPed('405-3', {
    thinkingHtml: `
      <ol>
        <li><b>Dấu hiệu kinh điển của bài toán "Tìm số nguyên tố <code>p</code> để biểu thức mũ + đa thức nguyên tố":</b> Thử <code>p = 2, 3, 5, 7</code> thấy từ <code>p = 5</code> trở đi kết quả (<code>57, 177, 2169...</code>) đều <b>chia hết cho 3</b>!</li>
        <li><b>Chứng minh bằng đồng dư mod 3:</b> Số nguyên tố <code>p &gt; 3</code> luôn có 2 đặc tính vàng cùng lúc: <code>p</code> là <b>số lẻ</b> (nên <span class="m-inline">2ᵖ ≡ (−1)ᵖ = −1 mod 3</span>) VÀ <code>p</code> <b>không chia hết cho 3</b> (nên <span class="m-inline">p² ≡ 1 mod 3</span>)!</li>
      </ol>
    `,
    hints: [
      'Hãy tính thử giá trị của <span class="m-inline">A(p) = 2<sup>p</sup> + p²</span> với 4 số nguyên tố đầu tiên: <code>p = 2</code> (ra 8), <code>p = 3</code> (ra 17), <code>p = 5</code> (ra 57), <code>p = 7</code> (ra 177)!',
      'Để ý hai số <code>57 = 3 × 19</code> và <code>177 = 3 × 59</code> đều <b>chia hết cho 3</b>! Tại sao với mọi số nguyên tố <code>p &gt; 3</code> thì <span class="m-inline">2<sup>p</sup> + p²</span> luôn chia hết cho 3?',
      'Khi <code>p &gt; 3</code> là số nguyên tố thì <code>p</code> lẻ ⇒ <span class="m-inline">2<sup>p</sup> ≡ (−1)<sup>p</sup> = −1 (mod 3)</span>; đồng thời <code>p</code> không chia hết cho 3 nên <span class="m-inline">p ≡ ±1 ⇒ p² ≡ 1 (mod 3)</span>. Cộng hai đồng dư này lại!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Biến đổi đại số tách nhân tử chia hết cho 3 không cần ký hiệu mod):</b> Với mọi số nguyên tố <code>p &gt; 3</code> (<code>p</code> lẻ, <code>p ⋮̸ 3</code>), ta tách và ghép:<br/>
      <span class="m-inline">2<sup>p</sup> + p² = (2<sup>p</sup> + 1) + (p² − 1) = (2 + 1)(2<sup>p−1</sup> − 2<sup>p−2</sup> + ··· + 1) + (p − 1)(p + 1)</span>.<br/>
      • Cụm đầu có nhân tử <code>2 + 1 = 3</code> nên chia hết cho 3.<br/>
      • Trong ba số nguyên liên tiếp <code>(p − 1), p, (p + 1)</code> phải có một số chia hết cho 3; vì <code>p</code> nguyên tố lớn hơn 3 không chia hết cho 3 nên <code>(p − 1)(p + 1)</code> chắc chắn chia hết cho 3!<br/>
      Vậy tổng luôn chia hết cho 3 và lớn hơn 3 (hợp số) ⇒ Duy nhất <b>p = 3</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên thử p = 3 vì nghĩ mọi số đều chia hết cho 3!</div>Trong các bài toán xét số nguyên tố theo <code>mod 3</code>, bản thân số <b><code>p = 3</code></b> là ngoại lệ duy nhất có <span class="m-inline">p² ≡ 0 (mod 3)</span> chứ không phải <span class="m-inline">1 (mod 3)</span> — và gần như 90% các đề thi Chuyên Toán dạng này đều nhận nghiệm duy nhất ngay tại ngoại lệ <code>p = 3</code>!`
  });
  regPed('405-4', {
    hints: [
      'Quan sát bậc cao nhất của <span class="m-inline">P(n) = n⁴ + 2n³ + 2n² + 2n + 10</span>: hai hạng tử đầu <span class="m-inline">n⁴ + 2n³</span> khớp với khai triển của <span class="m-inline">(n² + n)² = n⁴ + 2n³ + n²</span>!',
      'Với mọi <code>n ≥ 1</code>, ta luôn có <span class="m-inline">P(n) &gt; (n² + n)²</span>. Hãy khai triển số chính phương liền kề ngay sau đó là <span class="m-inline">(n² + n + 1)² = n⁴ + 2n³ + 3n² + 2n + 1</span>!',
      'Lấy <span class="m-inline">(n² + n + 1)² − P(n) = n² − 9</span>: với mọi <code>n ≥ 4</code> hiệu này dương nên <span class="m-inline">P(n)</span> bị kẹp chặt giữa hai bình phương liên tiếp! Chỉ còn cần kiểm tra <code>n ∈ {1, 2, 3}</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 6 (406-1 .. 406-4)
  // ==========================================================================
  regPed('406-1', {
    hints: [
      'Sau <code>6</code> giây (mỗi giây có 2 hướng nhảy), không gian mẫu có <span class="m-inline">2⁶ = 64</span> lộ trình. Hãy gọi <span class="m-inline">aₖ</span> là số lộ trình kết thúc tại đỉnh <code>A</code> sau <code>k</code> giây!',
      'Muốn ở giây thứ <code>k</code> nhảy về <code>A</code>, thì ở giây <code>k − 1</code> con bọ phải đang đứng ở <code>B</code> hoặc <code>C</code> (có <span class="m-inline">2<sup>k−1</sup> − a<sub>k−1</sub></span> lộ trình như vậy, và từ B hay C đều có đúng 1 bước nhảy về A)!',
      'Dùng công thức <span class="m-inline">aₖ = 2<sup>k−1</sup> − a<sub>k−1</sub></span> tính nhanh từ <span class="m-inline">a₁ = 0</span> lên <span class="m-inline">a₆</span> rồi rút gọn phân số <span class="m-inline">a₆ / 64</span>!'
    ]
  });
  regPed('406-2', {
    thinkingHtml: `
      <ol>
        <li><b>Lợi dụng tính đối xứng gộp hai đỉnh <code>B, C</code> làm một trạng thái:</b> Vì <code>B</code> và <code>C</code> có vai trò hình học hoàn toàn bình đẳng đối với đích <code>A</code>, thời gian kỳ vọng còn lại để đi từ <code>B</code> về <code>A</code> bằng hệt thời gian kỳ vọng từ <code>C</code> về <code>A</code> (cùng gọi là <code>x</code>)!</li>
        <li><b>Thiết lập phương trình kỳ vọng có điều kiện (First-Step Analysis):</b> Tại <code>B</code>, tốn 1 giây tiếp theo: 50% về trúng <code>A</code> (cần thêm 0 giây) và 50% sang <code>C</code> (lại cần thêm kỳ vọng <code>x</code> giây) ⇒ <span class="m-inline">x = 1 + ½(0) + ½(x)</span>!</li>
      </ol>
    `,
    hints: [
      'Ở giây đầu tiên xuất phát từ <code>A</code>, dù nhảy sang <code>B</code> hay <code>C</code> thì con bọ đều tốn <code>1 giây</code> và rơi vào một đỉnh "khác A". Gọi <code>x</code> là số giây kỳ vọng cần đi thêm từ <code>B</code> (hoặc <code>C</code>) để chạm tới <code>A</code>!',
      'Khi đang đứng ở <code>B</code>, xét bước nhảy tiếp theo (tốn <code>1 giây</code>): với xác suất <code>1/2</code> nó về thẳng <code>A</code> (kết thúc: tốn thêm 0 giây); với xác suất <code>1/2</code> nó nhảy sang <code>C</code> (từ C lại cần kỳ vọng <code>x</code> giây nữa)!',
      'Giải phương trình <span class="m-inline">x = 1 + ½ · 0 + ½ · x</span> tìm <code>x</code>, rồi nhớ cộng <code>1 giây</code> của bước xuất phát đầu tiên (<span class="m-inline">E = 1 + x</span>)!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Tính bằng tổng chuỗi vô hạn để kiểm chứng trực tiếp):</b> Xác suất con bọ chạm lại <code>A</code> lần đầu tiên ở giây thứ <code>2</code> là <span class="m-inline">1/2</span>; ở giây thứ <code>3</code> (đi A→B→C→A hoặc A→C→B→A) là <span class="m-inline">1/4</span>; tổng quát chạm lại <code>A</code> lần đầu ở giây <span class="m-inline">k ≥ 2</span> (tức các bước <span class="m-inline">2..k−1</span> chỉ luân phiên B↔C rồi bước <span class="m-inline">k</span> mới về A) có xác suất là <span class="m-inline">(1/2)<sup>k−1</sup></span>!<br/>
      Kỳ vọng <span class="m-inline">E = 2·${frac('1','2')} + 3·${frac('1','4')} + 4·${frac('1','8')} + ···</span>. Nhân đôi: <span class="m-inline">2E = 2 + 3·${frac('1','2')} + 4·${frac('1','4')} + ···</span> ⇒ Trừ đi được <span class="m-inline">E = 2 + (${frac('1','2')} + ${frac('1','4')} + ${frac('1','8')} + ···) = 2 + 1 = <b>3 giây</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên cộng 1 giây bước đầu tiên rời khỏi A (trả lời nhầm x = 2)!</div>Giá trị <code>x = 2 giây</code> là thời gian trung bình đi từ <code>B</code> về <code>A</code>; còn bài toán tính từ lúc xuất phát tại <code>A</code> đi một vòng quay trở lại <code>A</code> nên tổng thời gian kỳ vọng là <span class="m-inline">E = 1 + 2 = <b>3 giây</b></span>!`
  });
  regPed('406-3', {
    thinkingHtml: `
      <ol>
        <li><b>Khác biệt sống còn giữa Hình vuông (4 đỉnh) và Tam giác (3 đỉnh):</b> Tam giác có chu trình lẻ, còn hình vuông <code>ABCD</code> là <b>đồ thị hai phía (Bipartite)</b>!</li>
        <li><b>Sự sụp đổ kỳ diệu của chuỗi đệ quy:</b> Từ <code>B</code> hoặc <code>D</code>, mỗi đỉnh chỉ kề với đúng hai đỉnh <code>A</code> và <code>C</code> (tỉ lệ 50%–50%), nên bất kể phân bố ở giây lẻ thứ 5 giữa B và D ra sao, sang giây chẵn thứ 6 xác suất rơi vào <code>A</code> luôn khóa cứng ở <b><code>1/2</code></b>!</li>
      </ol>
    `,
    hints: [
      'Hãy thử tính xác suất con ếch ở đỉnh <code>A</code> tại các giây nhỏ trước: giây 0 (<code>P₀ = 1</code>), giây 1 (ở B hoặc D nên <code>P₁ = 0</code>), giây 2 (<code>P₂ = ?</code>), giây 3 (<code>P₃ = 0</code>), giây 4 (<code>P₄ = ?</code>)!',
      'Bạn có thấy điều bất ngờ không: ở giây 2 xác suất ở <code>A</code> là <code>1/2</code>, và ở giây 4 xác suất ở <code>A</code> VẪN LÀ <code>1/2</code>! Tại sao nó không hề thay đổi?',
      'Vì ở giây thứ <code>5</code> (số lẻ), con ếch chắc chắn <code>100%</code> đang đứng ở <code>B</code> hoặc <code>D</code>! Mà dù đang đứng ở <code>B</code> hay đang đứng ở <code>D</code>, cú nhảy thứ 6 đều có xác suất đúng <code>1/2</code> nhảy vào <code>A</code> và <code>1/2</code> nhảy vào <code>C</code>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Đếm trực tiếp số lộ trình trên không gian mẫu <span class="m-inline">2⁶ = 64</span>):</b> Sau mỗi cặp 2 giây liên tiếp xuất phát từ tập <code>{A, C}</code>:<br/>
      • Từ <code>A</code> sau 2 bước: có 2 đường về lại <code>A</code> (A→B→A, A→D→A) và 2 đường sang <code>C</code> (A→B→C, A→D→C).<br/>
      • Từ <code>C</code> sau 2 bước: cũng có đúng 2 đường sang <code>A</code> và 2 đường ở lại <code>C</code>!<br/>
      Vậy qua 3 chặng đôi (6 giây), tổng số lộ trình kết thúc tại <code>A</code> bằng đúng tổng số lộ trình kết thúc tại <code>C</code> = <span class="m-inline">64 / 2 = 32</span> lộ trình ⇒ Xác suất <span class="m-inline">${frac('32','64')} = <b>${frac('1','2')}</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai cái bẫy lớn nhất của bài toán Hình vuông ABCD</div><b>Bẫy 1:</b> Tưởng giống tam giác có 4 đỉnh nên đoán hội tụ về <code>1/4</code>! (Trên hình vuông xác suất KHÔNG hội tụ về 1/4 mà dao động vĩnh viễn <code>0, 1/2, 0, 1/2...</code>!).<br/><b>Bẫy 2:</b> Nếu đề hỏi ở <b>giây lẻ</b> (ví dụ <code>7 giây</code>) thì đáp số bằng <b><code>0</code></b> ngay lập tức!`
  });
  regPed('406-4', {
    hints: [
      'Trên hình tứ diện đều <code>ABCD</code> trong không gian 3D, mỗi đỉnh đều nối trực tiếp với cả <b>3 đỉnh còn lại</b> (mỗi hướng xác suất <code>1/3</code>)!',
      'Gọi <span class="m-inline">p<sub>n</sub></span> là xác suất ở <code>A</code> sau <code>n</code> giây (<span class="m-inline">p₀ = 1, p₁ = 0</span>). Nếu ở giây <code>n − 1</code> con bọ không ở <code>A</code> (xác suất <span class="m-inline">1 − p<sub>n−1</sub></span>, tức đang ở B, C hoặc D), nó có xác suất đúng <code>1/3</code> để nhảy về <code>A</code>!',
      'Dùng hệ thức truy hồi <span class="m-inline">p<sub>n</sub> = (1 − p<sub>n−1</sub>) / 3</span> tính lần lượt <span class="m-inline">p₁ = 0 → p₂ = 1/3 → p₃ = ? → p₄ = ?</span>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 7 (407-1 .. 407-4)
  // ==========================================================================
  regPed('407-1', {
    hints: [
      'Diện tích phần tô đậm bằng nửa hình tròn lớn trừ nửa hình tròn khoét: <span class="m-inline">S = ½πR² − ½πr² = ½π(R² − r²)</span>. Ta chỉ cần tìm hiệu <span class="m-inline">R² − r²</span>!',
      'Hạ <span class="m-inline">OM ⊥ CD</span> từ tâm lớn <code>O</code> xuống dây <code>CD = 16</code> ⇒ <code>M</code> là trung điểm <code>CD</code> nên <code>MC = 8</code>.',
      'Vì dây <code>CD ∥ AB</code> và tiếp xúc với nửa đường tròn nhỏ bán kính <code>r</code>, khoảng cách <code>OM</code> giữa hai đường song song chính bằng <code>r</code>! Áp dụng Pythagore trong tam giác vuông <code>△OMC</code>!'
    ]
  });
  regPed('407-2', {
    thinkingHtml: `
      <ol>
        <li><b>Phản xạ số 1 khi hai đường tròn cắt nhau:</b> <i>"Đường nối hai tâm là đường trung trực của dây cung chung!"</i> — hạ ngay trục <span class="m-inline">O–S–M ⊥ AB</span> tại trung điểm <code>M</code> (<code>AM = 15 cm</code>)!</li>
        <li><b>Ghép hai tam giác vuông chung cạnh <code>AM = 15</code>:</b> Dùng <code>△OAM</code> tìm <code>OM = 20</code>, trừ <code>OS = 10</code> ra <code>SM = 10</code>, rồi dùng <code>△SAM</code> chốt thẳng <span class="m-inline">r² = SA²</span>!</li>
      </ol>
    `,
    hints: [
      'Đường tròn <code>(O)</code> có diện tích <span class="m-inline">625π cm²</span> ⇒ Bán kính <span class="m-inline">OA = R = 25 cm</span>. Gọi <code>M</code> là trung điểm dây chung <code>AB = 30 cm</code> thì <code>AM = 15 cm</code>.',
      'Trong tam giác vuông <code>△OAM</code> vuông tại <code>M</code> có cạnh huyền <code>25</code> và cạnh góc vuông <code>15</code>, hãy tính độ dài đoạn <code>OM</code>!',
      '<code>OM = 20 cm</code>, mà tâm <code>S</code> nằm trên đoạn <code>OM</code> cách <code>O</code> một đoạn <code>OS = 10 cm</code> ⇒ <code>SM = 10 cm</code>. Dùng Pythagore trong <code>△SAM</code> để tính <span class="m-inline">r² = SA²</span> (không cần khai căn vì diện tích là <span class="m-inline">πr²</span>)!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Dùng Định lý Cosin / Công thức trung tuyến khi chưa biết vuông góc):</b> Thực tế vì <code>S</code> cách <code>O</code> là <code>10</code> và <code>M</code> cách <code>O</code> là <code>20</code> nằm trên cùng đoạn <code>OM</code>, nên <b><code>S</code> chính là trung điểm của đoạn <code>OM</code></b>! Trong tam giác vuông <code>△OAM</code> (<code>OM = 20, AM = 15</code>), <code>SA</code> nối đỉnh <code>A</code> tới trung điểm cạnh góc vuông <code>OM</code> nên <span class="m-inline">SA² = (OM/2)² + AM² = 10² + 15² = <b>325</b> ⇒ k = 325</span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên chia đôi dây chung AB = 30 hoặc đọc thiếu vị trí tâm S!</div>(1) Nhớ chia đôi <code>AB = 30 ⇒ AM = 15</code> trước khi dùng Pythagore.<br/>(2) Đề ghi rõ <i>"S nằm trên đoạn OM"</i> nên <code>SM = 20 − 10 = 10</code>; nếu đề không nói nằm trên đoạn mà chỉ nói trên đường nối tâm thì còn trường hợp 2 nằm khác phía <code>M</code> (<code>SM = 20 + 10 = 30 ⇒ r² = 1125</code>)!`
  });
  regPed('407-3', {
    thinkingHtml: `
      <ol>
        <li><b>Dây nào gần tâm hơn?</b> Trong một đường tròn, dây lớn hơn thì gần tâm hơn: vì <code>AB = 16 &gt; CD = 12</code> và hai dây nằm cùng phía tâm <code>O</code>, nên thứ tự dọc theo trục vuông góc từ tâm ra ngoài là <code>O → H (trên AB) → K (trên CD)</code> với <code>HK = 2 cm</code>!</li>
        <li><b>Khử bậc hai bằng đẳng thức <span class="m-inline">R² = R²</span>:</b> Viết <span class="m-inline">R²</span> theo cả hai tam giác vuông <span class="m-inline">△OHA</span> và <span class="m-inline">△OKC</span> sẽ làm <span class="m-inline">d²</span> tự triệt tiêu thành phương trình bậc nhất!</li>
      </ol>
    `,
    hints: [
      'Kẻ đường thẳng từ tâm <code>O</code> vuông góc với hai dây song song <code>AB = 16</code> tại <code>H</code> và <code>CD = 12</code> tại <code>K</code>. Khi đó nửa độ dài hai dây là <code>AH = 8 cm</code> và <code>CK = 6 cm</code>.',
      'Vì hai dây nằm <b>cùng một phía</b> đối với <code>O</code> và dây ngắn hơn nằm xa tâm hơn, nếu đặt <code>OH = d</code> thì khoảng cách <code>OK</code> bằng bao nhiêu theo <code>d</code>?',
      '<code>OK = d + 2</code>! Áp dụng Pythagore cho hai bán kính bằng nhau <span class="m-inline">OA² = OC² ⇔ d² + 8² = (d + 2)² + 6²</span> để giải ra <code>d</code> rồi tính <span class="m-inline">R = √(d² + 8²)</span>!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Phản xạ Bộ ba Pythagore hoán vị <code>6 – 8 – 10</code> trong 3 giây!):</b> Nhìn thấy hai nửa dây cung là <b><code>8 cm</code></b> và <b><code>6 cm</code></b>, đồng thời khoảng cách hai dây chính là độ chênh giữa hai khoảng cách từ tâm: <span class="m-inline">8 − 6 = 2 cm</span> khớp khít đề bài! Vậy hai tam giác vuông <span class="m-inline">△OHA</span> và <span class="m-inline">△OKC</span> chính là hai bản sao đảo cạnh góc vuông của tam giác <b><code>(6, 8, 10)</code></b> và <b><code>(8, 6, 10)</code></b> ⇒ Chốt ngay cạnh huyền <span class="m-inline">R = <b>10 cm</b></span>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Phân biệt "Cùng phía tâm O" vs. "Khác phía tâm O"</div>Trong đề thi vào 10, nếu đề KHÔNG nói "cùng một phía đối với tâm O" mà chỉ cho "hai dây song song cách nhau 14 cm (hoặc 2 cm)", học sinh bắt buộc phải xét đủ 2 trường hợp (cùng phía: <code>|OK − OH| = d</code>; khác phía: <code>OK + OH = d</code>)!`
  });
  regPed('407-4', {
    hints: [
      'Tính bán kính của cả 3 nửa đường tròn từ đường kính đã cho: nửa đường tròn lớn có <code>R = 14 / 2 = 7</code>; hai nửa đường tròn bị khoét có <code>r₁ = 10 / 2 = 5</code> và <code>r₂ = 4 / 2 = 2</code>!',
      'Diện tích hình dao đóng giày Arbelos bằng diện tích nửa hình tròn lớn trừ đi tổng diện tích hai nửa hình tròn con: <span class="m-inline">S = ½πR² − ½πr₁² − ½πr₂²</span>!',
      'Thay <code>R = 7, r₁ = 5, r₂ = 2</code> vào <span class="m-inline">S = ½π(7² − 5² − 2²)</span> (nhớ chia đôi vì đây là các NỬA hình tròn!) để tìm hệ số <code>k</code>!'
    ]
  });

  // ==========================================================================
  // LỚP 9 — DẠNG 8 (408-1 .. 408-4)
  // ==========================================================================
  regPed('408-1', {
    hints: [
      'Số lượng ô đỏ tăng dần nên không thể làm bất biến chặn dưới được. Hãy chuyển sang theo dõi <b>TỔNG CHU VI <code>P</code></b> (tổng số đoạn cạnh biên ngăn cách vùng đỏ với vùng trắng hoặc mép bảng)!',
      'Khi một ô trắng kề cạnh với <code>m ≥ 2</code> ô đã đỏ được tô thành đỏ: nó làm biến mất <code>m</code> cạnh biên cũ nhưng chỉ sinh thêm <code>4 − m</code> cạnh biên mới ⇒ Độ biến thiên chu vi là <span class="m-inline">ΔP = 4 − 2m ≤ 0</span> (Chu vi KHÔNG BAO GIỜ TĂNG)!',
      'Khi toàn bộ bảng <code>6 × 6</code> đỏ kín thì chu vi cuối cùng là <code>4 × 6 = 24</code>, trong khi ban đầu <code>k</code> ô đỏ có chu vi tối đa là <code>4k</code> ⇒ So sánh <code>4k</code> với <code>24</code> và thử đặt <code>k</code> ô trên đường chéo chính!'
    ]
  });
  regPed('408-2', {
    thinkingHtml: `
      <ol>
        <li><b>Bước 1 — Đếm bằng hai cách (Double Counting) trên các cạnh nối giữa hai trường:</b> Gọi trường A có <code>a</code> học sinh, trường B có <code>b</code> học sinh. Số cặp quen nhau khác trường tính từ phía A là <code>4a</code>, tính từ phía B là <code>3b</code> ⇒ <code>4a = 3b ⇔ a = 3t, b = 4t</code> (tổng <code>a + b = 7t ≤ 80</code>)!</li>
        <li><b>Bước 2 — Chốt chặn Bổ đề Bắt tay (Handshaking Lemma) loại nghiệm giả <code>77</code>:</b> Trong nội bộ trường A, mỗi học sinh đều có bậc <code>5</code> (số LẺ!) ⇒ Tổng bậc nội bộ <code>5a</code> phải là số CHẴN (bằng 2 lần số cạnh trong A) ⇒ <code>a = 3t</code> phải CHẴN ⇒ <b><code>t</code> phải CHẴN</b>!</li>
      </ol>
    `,
    hints: [
      'Gọi số học sinh tham dự của trường A là <code>a</code> và của trường B là <code>b</code> (<code>a + b ≤ 80</code>). Hãy đếm tổng số cặp quen biết <i>giữa một bạn trường A và một bạn trường B</i> theo hai phía để tìm tỉ lệ giữa <code>a</code> và <code>b</code>!',
      'Đếm từ trường A có <code>4a</code> mối quen chéo; đếm từ trường B có <code>3b</code> mối quen chéo ⇒ <code>4a = 3b</code> ⇒ Đặt <code>a = 3t, b = 4t</code> (<code>a + b = 7t ≤ 80 ⇒ t ≤ 11</code>). Nhưng đừng vội lấy <code>t = 11</code> ra <code>77</code>!',
      'Hãy dùng dữ kiện (i) <i>"Mỗi bạn trường A quen đúng 5 bạn khác trong trường A"</i>! Tổng số cái bắt tay nội bộ trường A là <code>(5 × a) / 2</code> phải là số nguyên ⇒ <code>a = 3t</code> bắt buộc phải CHẴN! Và đừng quên chỉ ra một sơ đồ quen biết cụ thể tồn tại thật cho giá trị <code>t</code> chẵn lớn nhất!'
    ],
    secondWayHtml: `
      <p><b>Cách trình bày phần Xây dựng mô hình tồn tại (Bắt buộc để đạt trọn điểm 10 đề Chuyên Hà Nội 2025–2026!):</b> Với <code>t = 10</code> (<code>a = 30, b = 40</code>, tổng <b>70 học sinh</b>), ta chứng minh cấu hình hoàn toàn tồn tại bằng cách chia 30 bạn trường A thành <b>5 nhóm nhỏ mỗi nhóm 6 bạn</b> (<span class="m-inline">A₁..A₅</span>), và chia 40 bạn trường B thành <b>5 nhóm nhỏ mỗi nhóm 8 bạn</b> (<span class="m-inline">B₁..B₅</span>). Xét riêng từng cụm <span class="m-inline">(Aᵢ, Bᵢ)</span> gồm 6 bạn A và 8 bạn B:<br/>
      • Cho cả 6 bạn trong <span class="m-inline">Aᵢ</span> đôi một quen hết nhau ⇒ Mỗi bạn A quen đúng <code>5</code> bạn cùng trường A ✓.<br/>
      • Xếp 8 bạn <span class="m-inline">Bᵢ</span> trên vòng tròn <code>0..7</code> và 6 bạn <span class="m-inline">Aᵢ</span> nối đều (hoặc chia <span class="m-inline">Aᵢ</span> làm hai bộ 3 người và <span class="m-inline">Bᵢ</span> làm hai bộ 4 người: bộ 3 người A đầu quen hết bộ 4 người B đầu, bộ 3 người A sau quen hết bộ 4 người B sau!) ⇒ Mỗi bạn A quen đúng <code>4</code> bạn B và mỗi bạn B quen đúng <code>3</code> bạn A! Cực kỳ ngắn gọn và chặt chẽ tuyệt đối!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">⚠ Cái bẫy lịch sử "77 học sinh" của đề Chuyên Toán Hà Nội 2025–2026!</div>Trong kỳ thi thật tháng 6/2025 tại Hà Nội, hàng loạt thí sinh chỉ giải <code>4a = 3b ⇒ a + b = 7t ≤ 80</code> rồi kết luận ngay <code>max = 77</code> (ứng với <code>t = 11, a = 33, b = 44</code>), quên mất dữ kiện "mỗi học sinh A quen 5 học sinh A" ép <code>a</code> phải chẵn! Thậm chí với <code>t = 1</code> (lẻ) thì <code>a = 3 &lt; 6</code> còn không đủ 5 người để quen!`
  });
  regPed('408-3', {
    acceptedAnswers: ['khong', 'không', 'no', 'khong the', 'không thể', 'khong thu duoc', 'không thu được'],
    thinkingHtml: `
      <ol>
        <li><b>Dấu hiệu bài toán Bất biến Đại số:</b> Khi cho một quy trình lặp 2 phép biến đổi tùy ý và hỏi "có thể biến đa thức P thành đa thức Q được không", 99% đáp án là <b>KHÔNG</b> và chìa khóa là tìm một biểu thức của các hệ số <code>(a, b, c)</code> <b>giữ nguyên giá trị dưới cả 2 phép biến đổi</b>!</li>
        <li><b>Trực giác hình học tìm ngay Bất biến Δ:</b> Phép 1 (<span class="m-inline">P(x+1)</span>) chỉ tịnh tiến đồ thị sang trái 1 đơn vị (không đổi biệt thức Δ); Phép 2 (đảo ngược thứ tự hệ số <span class="m-inline">a ↔ c</span>) giữ nguyên <span class="m-inline">b</span> và tích <span class="m-inline">a·c</span> nên <b><span class="m-inline">Δ = b² − 4ac</span> BẤT BIẾN TUYỆT ĐỐI</b>!</li>
      </ol>
    `,
    hints: [
      'Hãy thử áp dụng Phép 1 (<span class="m-inline">P(x+1)</span>) và Phép 2 (đổi chỗ <span class="m-inline">a ↔ c</span>) một vài lần từ <span class="m-inline">x² + 4x + 3</span>: bạn thu được <span class="m-inline">x² + 6x + 8</span>, rồi <span class="m-inline">8x² + 6x + 1</span>... Hãy tính thử <b>biệt thức <span class="m-inline">Δ = b² − 4ac</span></b> của tất cả các đa thức vừa tìm được!',
      'Biệt thức Δ của tất cả chúng đều bằng <b><code>4</code></b>! Hãy chứng minh tổng quát: với <span class="m-inline">P(x) = ax² + bx + c</span>, sau Phép 1 hệ số mới là <span class="m-inline">(a, 2a + b, a + b + c)</span> thì <span class="m-inline">Δ\' = (2a + b)² − 4a(a + b + c)</span> rút gọn bằng bao nhiêu?',
      'Cả Phép 1 lẫn Phép 2 đều bảo toàn <span class="m-inline">Δ = b² − 4ac = 4</span> không đổi! Bây giờ hãy tính <span class="m-inline">Δ</span> của đa thức đích <span class="m-inline">Q(x) = x² + 10x + 9</span> để kết luận!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh bất biến Δ không cần khai triển đại số — Bằng công thức khoảng cách nghiệm Viète!):</b> Với mọi tam thức bậc hai <span class="m-inline">P(x) = a(x − x₁)(x − x₂)</span>, ta có hằng đẳng thức kinh điển <span class="m-inline">Δ = b² − 4ac = a²(x₁ − x₂)²</span>:<br/>
      • <b>Phép 1 (<span class="m-inline">x ↦ x + 1</span>):</b> Giữ nguyên hệ số đầu <code>a</code> và dịch cả hai nghiệm thành <span class="m-inline">x₁ − 1, x₂ − 1</span> ⇒ Hiệu <span class="m-inline">(x₁ − x₂)</span> không đổi ⇒ <code>Δ</code> không đổi!<br/>
      • <b>Phép 2 (<span class="m-inline">a ↔ c</span>):</b> Hiển nhiên <span class="m-inline">b² − 4ca = b² − 4ac</span> ⇒ <code>Δ</code> không đổi!<br/>
      Ban đầu <span class="m-inline">Δ₀ = 4² − 12 = 4</span>, trong khi đích có <span class="m-inline">Δ<sub>Q</sub> = 10² − 36 = 64 ≠ 4</span> ⇒ <b>Không thể</b>!</p>
    `,
    altMethodAndTrapHtml: `<div class="trap-title">💡 Mở rộng câu hỏi nâng cao: Còn đa thức x² + 10x + 24 thì có biến đổi tới được không?</div>Đa thức <span class="m-inline">x² + 10x + 24</span> có <span class="m-inline">Δ = 100 − 96 = 4</span> (khớp bất biến!) và thực tế chỉ cần bấm Phép 1 đúng 3 lần liên tiếp từ <span class="m-inline">x² + 4x + 3</span> (<span class="m-inline">(x+3)² + 4(x+3) + 3 = x² + 10x + 24</span>) là tới đích ngay!`
  });
  regPed('408-4', {
    acceptedAnswers: ['7', 'k=7', 'k = 7', '7 o', '7 ô'],
    hints: [
      'Dùng đúng đơn biến <b>Chu vi vùng đỏ <code>P</code></b> của Bài Mẫu: mỗi bước lan truyền sang ô kề <code>≥ 2</code> ô đỏ đều làm <code>ΔP ≤ 0</code> (chu vi không bao giờ tăng)!',
      'Khi toàn bộ bảng chữ nhật <code>5 × 8</code> được tô đỏ kín, hình chữ nhật lớn có chu vi là <span class="m-inline">P<sub>cuối</sub> = 2 × (5 + 8) = 26</span>! Trong khi ban đầu <code>k</code> ô đỏ rời nhau có chu vi tối đa là <code>4k</code>!',
      'Từ <span class="m-inline">4k ≥ 26 ⇒ k ≥ 6.5 ⇒ k ≥ 7</span>! Hãy kiểm chứng cấu hình <code>k = 7</code> ô (5 ô chéo của khối 5×5 cộng thêm ô <code>(1, 7)</code> và ô <code>(5, 8)</code>) trên mô hình lưới bên phải!'
    ]
  });
})();
