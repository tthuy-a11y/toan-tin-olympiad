/* ==========================================================================
   CHUYÊN ĐỀ SÂU LỚP 6 & LỚP 7: Ý TƯỞNG GIẢI, PHÁT TRIỂN TƯ DUY & ĐỀ SỐ 2
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.ENRICH_G6_G7 = {
    // =========================================================================
    // LỚP 6 (101 -> 106)
    // =========================================================================
    101: {
      thinkingHtml: `
        <ol>
          <li><b>Dịch ngôn ngữ đời thường sang Toán học:</b> "Học sinh thứ <code>k</code> chạm vào tủ số <code>n</code>" đồng nghĩa với "<code>n</code> là bội của <code>k</code>", hay ngược lại: <b>"<code>k</code> là một ước dương của <code>n</code>"</b>.</li>
          <li><b>Tìm điều kiện trạng thái cuối:</b> Ban đầu tủ ĐÓNG. Chạm 1 lần → Mở; 2 lần → Đóng; 3 lần → Mở. Vậy tủ mở ở cuối khi và chỉ khi <b>số lượng ước dương của <code>n</code> là số LẺ</b>.</li>
          <li><b>Đột phá cấu trúc:</b> Làm sao đếm số ước mà không cần liệt kê? Hãy ghép từng ước nhỏ <code>d</code> với ước đối ứng <code>n/d</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Tổng quát hóa cho <code>N</code> tủ bất kỳ:</b> Số lượng tủ mở từ <code>1</code> đến <code>N</code> luôn bằng phần nguyên căn bậc hai <code>⌊√N⌋</code> (ví dụ với <code>N = 2026</code>, vì <code>45² = 2025 ≤ 2026 &lt; 46² = 2116</code> nên ta chốt ngay <b>45 tủ mở</b> chỉ trong 3 giây!).</p>
        <p>• <b>Liên hệ Tin học:</b> Nếu mô phỏng trực tiếp 2 vòng lặp tốn <span class="m-inline">N(1 + 1/2 + ··· + 1/N) ≈ O(N log N)</span> phép tính, trong khi dùng bản chất Toán học <code>⌊√N⌋</code> chỉ tốn <b>O(1)</b>!</p>
      `,
      vizGuideHtml: `Bấm <b>▶ Chạy HS 1 → 100</b> để xem sóng đóng/mở, sau đó nhấp chuột vào ô <b>36</b> (Mở) và ô <b>24</b> (Đóng) để đối chiếu cặp ước tự triệt tiêu.`,
      exam2: {
        title: 'Đề 2 (MATHCOUNTS Chapter): Tìm Tủ Bị Chạm Đúng 3 Lần',
        exam: 'MATHCOUNTS Chapter Round',
        statementHtml: `
          <p>Vẫn với quy tắc <code>100</code> học sinh và <code>100</code> chiếc tủ khóa như Đề 1. Hỏi trong 100 chiếc tủ đó, có <b>bao nhiêu chiếc tủ bị đổi trạng thái ĐÚNG 3 LẦN</b> trong suốt quá trình?</p>
        `,
        answerPlaceholder: 'Nhập số lượng tủ bị chạm đúng 3 lần...',
        acceptedAnswers: ['4', '4 tu', '4 tủ'],
        finalAnswerHtml: `Đáp số Đề 2: <b>4 chiếc tủ</b> — mang số <code>4, 9, 25, 49</code> (bình phương của các số nguyên tố).`,
        solutionHtml: `
          <p><b>Bước 1 (Chuyển về bài toán số ước):</b> Tủ số <code>n</code> bị đổi trạng thái đúng 3 lần khi và chỉ khi <code>n</code> có <b>đúng 3 ước nguyên dương</b>.</p>
          <p><b>Bước 2 (Xác định cấu trúc số có 3 ước):</b> Vì 3 là số lẻ nên <code>n</code> phải là số chính phương (<span class="m-inline">n = d²</span>). Hơn nữa, ngoài 3 ước chắc chắn có là <code>1, d</code> và <code>d²</code>, <code>n</code> không được phép có thêm bất kỳ ước nào khác ⇒ <code>d</code> không được có ước nào ngoài 1 và chính nó, tức <b><code>d</code> phải là số nguyên tố</b>!</p>
          <p>*(Kiểm chứng bằng công thức số ước: <span class="m-inline">τ(n) = (a₁+1)(a₂+1)··· = 3</span>. Vì 3 nguyên tố nên chỉ có 1 thừa số nguyên tố với <span class="m-inline">a₁ + 1 = 3 ⇒ a₁ = 2 ⇒ n = p²</span>).*</p>
          <p><b>Bước 3 (Liệt kê trong phạm vi 100):</b> Ta cần <span class="m-inline">p² ≤ 100 ⇔ p ≤ 10</span> với <code>p</code> nguyên tố ⇒ <code>p ∈ {2, 3, 5, 7}</code>, tương ứng với 4 tủ: <b>4, 9, 25, 49</b>. <i>(Lưu ý bẫy: <code>36</code> hay <code>81 = 3⁴</code> cũng mở nhưng bị chạm tới 9 lần và 5 lần!)</i>.</p>
        `
      }
    },

    102: {
      thinkingHtml: `
        <ol>
          <li><b>Nhận diện dấu hiệu:</b> Mẫu số của từng phân số có dạng tích hai thừa số nối đuôi nhau (<code>1×2, 2×3, 3×4...</code>), hiệu giữa hai thừa số dưới mẫu bằng đúng tử số (<code>2 − 1 = 1</code>).</li>
          <li><b>Ý tưởng phá vỡ tích dưới mẫu:</b> Tách mỗi phân số thành <i>hiệu hai phân số đơn</i> để số âm của ngoặc trước cộng số dương của ngoặc sau bằng <code>0</code>!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Công thức tổng quát bước nhảy <code>d</code>:</b> <span class="m-inline">${frac('1','k(k + d)')} = ${frac('1','d')}(${frac('1','k')} − ${frac('1','k + d')})</span>.</p>
        <p>• <b>Mở rộng lên tích 3 thừa số (Lớp 7–8):</b> <span class="m-inline">${frac('1','k(k+1)(k+2)')} = ${frac('1','2')}[${frac('1','k(k+1)')} − ${frac('1',(k=>'(k+1)(k+2)')())}]</span> — cùng một triết lý khử dây chuyền!</p>
      `,
      vizGuideHtml: `Kéo thanh trượt <code>N</code> từ <code>2</code> lên <code>99</code> trên thước đơn vị bên phải: mỗi phân số mới chỉ lấp tiếp một mẩu sát bên trái, đẩy phần dư màu đỏ co về đúng <code>1/(N+1)</code>.`,
      exam2: {
        title: 'Đề 2 (HSG Lớp 6 & AMC 8): Dãy Phân Số Bước Nhảy Lẻ',
        exam: 'Đề thi HSG Lớp 6 & AMC 8',
        statementHtml: `
          <p>Tính giá trị chính xác của biểu thức (nhập phân số tối giản <code>a/b</code>):</p>
          <div class="math-block">B = ${frac('1', '1 × 3')} + ${frac('1', '3 × 5')} + ${frac('1', '5 × 7')} + ··· + ${frac('1', '97 × 99')}</div>
        `,
        answerPlaceholder: 'Nhập phân số tối giản (ví dụ: 49/99)...',
        acceptedAnswers: ['49/99'],
        finalAnswerHtml: `Đáp số Đề 2: <b>49/99</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm tra độ chênh mẫu số):</b> Hiệu hai thừa số dưới mỗi mẫu là <code>3 − 1 = 5 − 3 = 2</code>, trong khi tử số là <code>1</code>. Ta viết:</p>
          <div class="math-block">${frac('1', 'k(k + 2)')} = ${frac('1', '2')} × ${frac('(k + 2) − k', 'k(k + 2)')} = ${frac('1', '2')}(${frac('1', 'k')} − ${frac('1', 'k + 2')})</div>
          <p><b>Bước 2 (Đặt nhân tử chung 1/2 và khử liên tiếp):</b></p>
          <div class="math-block">B = ${frac('1', '2')}[(1 − ${frac('1','3')}) + (${frac('1','3')} − ${frac('1','5')}) + ··· + (${frac('1','97')} − ${frac('1','99')})]</div>
          <p><b>Bước 3 (Thu gọn đầu – cuối):</b> Chỉ còn số hạng đầu <code>1</code> và số hạng cuối <code>−1/99</code>:</p>
          <div class="math-block">B = ${frac('1', '2')} × (1 − ${frac('1', '99')}) = ${frac('1', '2')} × ${frac('98', '99')} = <b>${frac('49', '99')}</b></div>
        `
      }
    },

    103: {
      thinkingHtml: `
        <ol>
          <li><b>Tách nhiễu trước:</b> Luôn kiểm tra nhóm "không tham gia gì cả" (5 bạn Cờ vua) để tìm đúng kích thước vùng hợp <code>|A ∪ B| = 40 − 5 = 35</code>.</li>
          <li><b>Hiểu nguyên nhân dôi số:</b> Tại sao tổng <code>25 + 22 = 47</code> lại vượt quá <code>35</code>? Chính vì những bạn ngồi ở phần giao nhau được điểm danh 2 lần (1 lần ở CLB Toán, 1 lần ở CLB Python)!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng 3 tập hợp (Lớp 7–8):</b> <span class="m-inline">|A ∪ B ∪ C| = (|A|+|B|+|C|) − (|A∩B|+|B∩C|+|C∩A|) + |A∩B∩C|</span> (cộng lẻ, trừ chẵn).</p>
        <p>• <b>Tư duy cực trị Tập hợp:</b> Muốn giao nhỏ nhất → cho các phần "không thuộc" tách rời nhau tối đa!</p>
      `,
      vizGuideHtml: `Kéo thanh trượt đổi sĩ số CLB Toán và Python ở mô hình bên phải: hai hình tròn tự dịch lại gần nhau và thanh băng ở đáy đóng khung chính xác phần đè lên nhau.`,
      exam2: {
        title: 'Đề 2 (AMC 8 Nâng cao): Giá Trị Nhỏ Nhất Của Giao 3 Tập Hợp',
        exam: 'AMC 8 Câu 22',
        statementHtml: `
          <p>Trại hè Công nghệ có <b>50 học sinh</b>: có <code>42</code> bạn biết lập trình Scratch, <code>38</code> bạn biết lập trình Python và <code>35</code> bạn biết lắp ráp Robotics. Hỏi có <b>ít nhất bao nhiêu học sinh</b> biết làm đồng thời <b>cả 3 kỹ năng</b> trên?</p>
        `,
        answerPlaceholder: 'Nhập số học sinh ít nhất biết cả 3...',
        acceptedAnswers: ['15', '15 hoc sinh', '15 bạn'],
        finalAnswerHtml: `Đáp số Đề 2: Ít nhất <b>15 học sinh</b>.`,
        solutionHtml: `
          <p><b>Ý tưởng đột phá (Đếm phần bù — Đếm "nhược điểm" thay vì "ưu điểm"):</b></p>
          <ul>
            <li>Số bạn <i>không biết</i> Scratch: <code>50 − 42 = 8</code> bạn.</li>
            <li>Số bạn <i>không biết</i> Python: <code>50 − 38 = 12</code> bạn.</li>
            <li>Số bạn <i>không biết</i> Robotics: <code>50 − 35 = 15</code> bạn.</li>
          </ul>
          <p><b>Bước 2 (Đánh giá trường hợp xấu nhất):</b> Số bạn thiếu ít nhất 1 kỹ năng sẽ đông nhất khi 3 nhóm thiếu trên hoàn toàn không trùng ai với ai: tối đa <code>8 + 12 + 15 = 35</code> bạn thiếu ít nhất 1 môn.</p>
          <p><b>Bước 3 (Kết luận):</b> Vậy số học sinh giỏi trọn vẹn cả 3 kỹ năng ít nhất phải là: <code>50 − 35 =</code> <b>15 học sinh</b>! <i>(Dấu bằng hoàn toàn xảy ra được khi phân bổ 8, 12, 15 vào đúng 3 nhóm rời nhau)</i>.</p>
        `
      }
    },

    104: {
      thinkingHtml: `
        <ol>
          <li><b>Nhận diện bẫy phức tạp giả tạo:</b> Chuyển động của Drone bị chia thành vô hạn đoạn zíc-zắc ngắn dần, nhưng <b>tốc độ (20 km/h) không hề đổi</b>!</li>
          <li><b>Đổi đại lượng trung tâm:</b> Công thức <span class="m-inline">S = v × t</span> chỉ cần biết tổng thời gian <code>t</code> mà Drone bay — mà Drone chỉ dừng khi hai xe đạp đụng nhau!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Bài học hệ quy chiếu:</b> Khi hai vật chuyển động trên dòng sông hay thang cuốn, nếu cùng chịu một vận tốc nền <code>v₀</code> thì vận tốc tương đối khi đi ngược chiều nhau vẫn là <span class="m-inline">(v₁ + v₀) + (v₂ − v₀) = v₁ + v₂</span> (vận tốc dòng nước tự triệt tiêu!).</p>
      `,
      vizGuideHtml: `Bấm <b>▶ Chạy mô phỏng chuyển động</b> ở khung bên phải để xem đồng thời đường bay thực tế phía trên và đường gấp khúc hội tụ trên đồ thị Không – Thời gian phía dưới.`,
      exam2: {
        title: 'Đề 2 (MATHCOUNTS): Hải Âu Bay Giữa Hai Ca-Nô Trên Sông Có Dòng Nước',
        exam: 'MATHCOUNTS Sprint Round',
        statementHtml: `
          <p>Hai bến sông A và B cách nhau <b>50 km</b>. Cùng một lúc, ca-nô 1 xuôi dòng từ A về B (vận tốc riêng <code>14 km/h</code>), ca-nô 2 ngược dòng từ B về A (vận tốc riêng <code>11 km/h</code>). Nước sông chảy từ A về B với vận tốc <code>2.5 km/h</code>. Một chú hải âu bay qua lại liên tục giữa hai mũi ca-nô với tốc độ <b>28 km/h</b> từ lúc xuất phát đến khi hai ca-nô gặp nhau. Tính tổng quãng đường hải âu đã bay (<code>km</code>).</p>
        `,
        answerPlaceholder: 'Nhập quãng đường hải âu bay (km)...',
        acceptedAnswers: ['56', '56 km', '56km'],
        finalAnswerHtml: `Đáp số Đề 2: <b>56 km</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Tính vận tốc thực so với bờ của từng ca-nô):</b></p>
          <ul>
            <li>Ca-nô 1 đi xuôi dòng: <span class="m-inline">v₁ = 14 + 2.5 = 16.5 km/h</span>.</li>
            <li>Ca-nô 2 đi ngược dòng: <span class="m-inline">v₂ = 11 − 2.5 = 8.5 km/h</span>.</li>
          </ul>
          <p><b>Bước 2 (Tìm thời gian hai ca-nô gặp nhau):</b> Tổng vận tốc hai ca-nô tiến lại gần nhau là <code>16.5 + 8.5 = 25 km/h</code> <i>(chú ý <code>+2.5</code> và <code>−2.5</code> tự triệt tiêu!)</i>. Thời gian gặp nhau: <code>t = 50 / 25 = 2 giờ</code>.</p>
          <p><b>Bước 3:</b> Trong <code>2 giờ</code> đó hải âu bay liên tục ở tốc độ <code>28 km/h</code>, nên tổng quãng đường là <code>28 × 2 =</code> <b>56 km</b>.</p>
        `
      }
    },

    105: {
      thinkingHtml: `
        <ol>
          <li><b>Tìm điểm chung của các số dư khác nhau:</b> Chia 3 dư 2, chia 4 dư 3, chia 5 dư 4 — các số dư <code>2, 3, 4</code> tuy khác nhau nhưng <b>khoảng cách tới số chia đều bằng 1</b> (<code>3−2 = 4−3 = 5−4 = 1</code>).</li>
          <li><b>Kỹ thuật "Bù thêm cho chẵn hàng":</b> Cộng thêm 1 vào <code>N</code> để biến cả 3 phép chia có dư thành phép chia hết đồng thời!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Mở rộng khi hiệu không bằng nhau:</b> Ví dụ chia 3 dư 1, chia 5 dư 2, chia 7 dư 4 → Không cộng 1 số cố định được ngay, ta viết <span class="m-inline">N = 7k + 4</span> rồi thử <code>k = 0, 1, 2...</code> cho tới khi khớp chia 5 dư 2 (tìm 1 nghiệm riêng <span class="m-inline">N₀</span>), sau đó cộng thêm bội của <code>BCNN(3, 5, 7) = 105</code>!</p>
      `,
      vizGuideHtml: `Kéo thanh trượt sĩ số <code>N</code> từ 100 đến 150 trên mô hình bên phải và bật <b>✨ Học sinh ảo (+1)</b> để thấy duy nhất tại <code>N = 119</code> cả 3 hàng cuối đều khít đẹp.`,
      exam2: {
        title: 'Đề 2 (AMC 8): Tìm Số Tự Nhiên Chia 4 Dư 2, Chia 6 Dư 4, Chia 9 Dư 7',
        exam: 'AMC 8 & HSG Lớp 6',
        statementHtml: `
          <p>Tìm <b>số tự nhiên nhỏ nhất lớn hơn 200</b> sao cho khi chia số đó cho <code>4</code> dư <code>2</code>, chia cho <code>6</code> dư <code>4</code> và chia cho <code>9</code> dư <code>7</code>.</p>
        `,
        answerPlaceholder: 'Nhập số tự nhiên thỏa mãn...',
        acceptedAnswers: ['214'],
        finalAnswerHtml: `Đáp số Đề 2: <b>214</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Nhận xét độ thiếu đều):</b> Gọi số cần tìm là <code>N</code>. Ta thấy <code>4 − 2 = 2</code>, <code>6 − 4 = 2</code> và <code>9 − 7 = 2</code>. Vậy nếu cộng thêm <code>2</code> thì <b><code>N + 2</code> chia hết cho cả 4, 6 và 9</b>.</p>
          <p><b>Bước 2 (Tìm BCNN — cẩn thận không nhân thô 4×6×9!):</b> Phân tích <span class="m-inline">4 = 2², 6 = 2·3, 9 = 3² ⇒ BCNN(4, 6, 9) = 2² · 3² = 36</span>.</p>
          <p><b>Bước 3 (Chọn bội phù hợp điều kiện N &gt; 200):</b> Ta cần <code>N &gt; 200 ⇔ N + 2 &gt; 202</code>. Bội nhỏ nhất của <code>36</code> lớn hơn <code>202</code> là <code>36 × 6 = 216</code>.</p>
          <p>Suy ra <code>N + 2 = 216 ⇒ N = 216 − 2 =</code> <b>214</b>. <i>(Thử lại: 214 = 4×53+2 = 6×35+4 = 9×23+7 ✓)</i>.</p>
        `
      }
    },

    106: {
      thinkingHtml: `
        <ol>
          <li><b>Dấu hiệu bất biến từ đề bài:</b> Cạnh <code>x</code> không cho số cụ thể mà đề vẫn bắt tính diện tích cụ thể → Chắc chắn diện tích không phụ thuộc <code>x</code>!</li>
          <li><b>Tìm đường song song ẩn:</b> Hễ có hai hình vuông đặt cùng phương thì hai đường chéo cùng chiều luôn song song với nhau (cùng nghiêng <code>45°</code>) — chìa khóa để trượt đỉnh tam giác giữ nguyên diện tích!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Hai công cụ diện tích mạnh nhất lớp 6–7:</b> (1) <i>Trượt đỉnh song song (Shearing)</i> <span class="m-inline">S(ABC) = S(ABC')</span> khi <span class="m-inline">CC' ∥ AB</span>; (2) <i>Nguyên lý Cộng – Trừ phần chung</i>: <span class="m-inline">S₁ − S₂ = (S₁ + S<sub>chung</sub>) − (S₂ + S<sub>chung</sub>)</span>.</p>
      `,
      vizGuideHtml: `Bấm nút <b>🧲 Trượt đỉnh F về B (x → 0)</b> ở mô hình bên phải để xem hoạt ảnh biến hình tam giác lạ thành đúng một nửa hình vuông bên trái!`,
      exam2: {
        title: 'Đề 2 (MOEMS & Toán Tuổi Thơ): Hiệu Diện Tích Hai Miền Đặt Chồng Lên Nhau',
        exam: 'MOEMS Division M',
        statementHtml: `
          <p>Trên mặt bàn, người ta đặt một tấm bìa hình chữ nhật có diện tích <b>60 cm²</b> và một tấm bìa hình tam giác có diện tích <b>38 cm²</b> chồng lấn một phần lên nhau. Gọi <span class="m-inline">S₁</span> là diện tích phần hình chữ nhật không bị che, <span class="m-inline">S₂</span> là diện tích phần tam giác nằm ngoài hình chữ nhật. Tính hiệu <span class="m-inline">S₁ − S₂</span> (<code>cm²</code>).</p>
        `,
        answerPlaceholder: 'Nhập hiệu S₁ − S₂ (cm²)...',
        acceptedAnswers: ['22', '22 cm2', '22cm2'],
        finalAnswerHtml: `Đáp số Đề 2: <b>22 cm²</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Gọi tên phần giao nhau bị ẩn):</b> Gọi <span class="m-inline">S<sub>chung</sub></span> là diện tích miền chồng lên nhau của hai tấm bìa (đề không cho biết to hay nhỏ).</p>
          <p><b>Bước 2 (Cộng phần chung vào cả hai miền riêng):</b></p>
          <ul>
            <li><span class="m-inline">S₁ + S<sub>chung</sub> = S<sub>chữ nhật</sub> = 60 cm²</span>.</li>
            <li><span class="m-inline">S₂ + S<sub>chung</sub> = S<sub>tam giác</sub> = 38 cm²</span>.</li>
          </ul>
          <p><b>Bước 3 (Trừ vế theo vế làm biến mất phần chung):</b> <span class="m-inline">S₁ − S₂ = (S₁ + S<sub>chung</sub>) − (S₂ + S<sub>chung</sub>) = 60 − 38 =</span> <b>22 cm²</b> (luôn không đổi dù hai tấm bìa xê dịch thế nào!).</p>
        `
      }
    },

    // =========================================================================
    // LỚP 7 (201 -> 206)
    // =========================================================================
    201: {
      thinkingHtml: `
        <ol>
          <li><b>Từ khóa nhận diện:</b> Cụm từ <i>"ít nhất bao nhiêu... để CHẮC CHẮN 100% có..."</i> là dấu hiệu kinh điển của <b>Nguyên lý Dirichlet (Pigeonhole Principle)</b>.</li>
          <li><b>Đóng vai "Kẻ phá bĩnh thông minh":</b> Hãy tìm số lượng lớn nhất có thể rút ra mà <b>vẫn thất bại</b> (chưa màu nào đủ 6 chiếc), sau đó chỉ cần cộng thêm <code>+1</code> là chắc chắn thành công!</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Công thức tổng quát khi có nguồn giới hạn:</b> Nếu màu thứ <code>i</code> có tổng cộng <span class="m-inline">cᵢ</span> vật và ta cần <code>m</code> vật cùng màu, số lượng trường hợp xấu nhất là <span class="m-inline">∑ min(cᵢ, m − 1)</span>, và đáp số là <span class="m-inline">1 + ∑ min(cᵢ, m − 1)</span>!</p>
      `,
      vizGuideHtml: `Bấm liên tiếp nút <b>😈 Bốc xấu nhất (+1)</b> trên mô hình 3 chuồng bên phải: bạn sẽ thấy máy cố tình rải đều vào 3 cột để kìm hãm bạn tới tận chiếc thứ 15.`,
      exam2: {
        title: 'Đề 2 (AMC 8 Bẫy Cạn Nguồn): Hộp Bi Có Một Màu Ít Hơn Ngưỡng Cần Lấy',
        exam: 'AMC 8 & MATHCOUNTS',
        statementHtml: `
          <p>Trong hộp tối có <b>3 viên bi Vàng</b>, <b>7 viên bi Đỏ</b>, <b>9 viên bi Xanh</b> và <b>12 viên bi Trắng</b>. Không nhìn vào hộp, cần lấy ra ít nhất bao nhiêu viên bi để chắc chắn có <b>ít nhất 6 viên bi cùng một màu</b>?</p>
        `,
        answerPlaceholder: 'Nhập số viên bi ít nhất...',
        acceptedAnswers: ['19', '19 vien', '19 viên'],
        finalAnswerHtml: `Đáp số Đề 2: <b>19 viên bi</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Phát hiện bẫy cạn nguồn ở màu Vàng):</b> Nếu áp dụng máy móc 4 màu nhân 5 cộng 1 (<code>4×5 + 1 = 21</code>) sẽ <b>SAI</b>, vì màu Vàng trong hộp chỉ có tối đa <b>3 viên</b> (không thể rút được 5 viên Vàng!).</p>
          <p><b>Bước 2 (Thiết lập kịch bản xấu nhất thực tế):</b> Kẻ đối kháng cho ta rút cạn sạch <code>3</code> viên Vàng, và rút sát ngưỡng <code>5</code> viên ở 3 màu còn lại:</p>
          <div class="math-block">N<sub>xấu nhất</sub> = 3 (Vàng) + 5 (Đỏ) + 5 (Xanh) + 5 (Trắng) = 18 viên</div>
          <p><b>Bước 3:</b> Viên bi thứ <b>19</b> không thể là màu Vàng nữa, bắt buộc phải là Đỏ, Xanh hoặc Trắng → Đẩy một trong 3 màu đó từ 5 lên <b>6 viên cùng màu</b>!</p>
        `
      }
    },

    202: {
      thinkingHtml: `
        <ol>
          <li><b>Tại sao mọi đường ngắn nhất đều dài 10 bước?</b> Vì từ <code>(0,0)</code> tới <code>(6,4)</code> không được đi lùi sang Tây hay Nam, bắt buộc phải tiến đúng <code>6</code> đoạn Đông (<code>E</code>) và <code>4</code> đoạn Bắc (<code>N</code>).</li>
          <li><b>Song ánh Hình học ↔ Đại số:</b> Đếm đường gấp khúc trên bản đồ khó hơn nhiều so với đếm xem có bao nhiêu cách xếp chuỗi 10 bước gồm đúng 6 chữ <code>E</code> và 4 chữ <code>N</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tổ hợp phần bù ★',
          title: 'Biến đường đi thành chuỗi ký tự 6E–4N và trừ phần vi phạm',
          bodyHtml: `
            <p><b>Bước 1 (Tổng số đường khi chưa có công trường):</b> Mỗi lộ trình ngắn nhất là một dãy 10 bước gồm 6 chữ <code>E</code> và 4 chữ <code>N</code>. Chọn 4 vị trí đặt chữ <code>N</code> trong 10 bước có:</p>
            <div class="math-block">${binom('10','4')} = ${frac('10 × 9 × 8 × 7','4 × 3 × 2 × 1')} = 210 lộ trình</div>
            <p><b>Bước 2 (Đếm các lộ trình đi xuyên qua công trường X(3,2)):</b> Muốn đi qua <code>X(3,2)</code>, ta phải đi từ <code>A(0,0) → X(3,2)</code> (gồm 3E, 2N: có <span class="m-inline">${binom('5','2')} = 10</span> cách), sau đó đi tiếp từ <code>X(3,2) → B(6,4)</code> (cần thêm <code>6−3=3</code> bước E và <code>4−2=2</code> bước N: có <span class="m-inline">${binom('5','2')} = 10</span> cách). Theo <b>quy tắc nhân</b> hai công đoạn liên tiếp, có <code>10 × 10 = 100</code> lộ trình vi phạm.</p>
            <p><b>Bước 3 (Trừ phần bù):</b> Số lộ trình hợp lệ = <code>210 − 100 =</code> <b>110 lộ trình</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Cộng trên đỉnh lưới',
          title: 'Quy tắc cộng Pascal lan truyền theo từng ngã tư (Quy hoạch động)',
          bodyHtml: `
            <p><b>Bước 1 (Khởi tạo biên):</b> Dọc biên dưới <code>y = 0</code> (chỉ đi thẳng sang Đông) và biên trái <code>x = 0</code> (chỉ đi thẳng lên Bắc), mỗi ngã tư đều chỉ có duy nhất <b>1 cách</b> đi tới.</p>
            <p><b>Bước 2 (Công thức cộng tại ngã tư):</b> Tại ngã tư <code>(x, y)</code> bất kỳ, người đi chỉ có thể bước tới từ <code>(x−1, y)</code> hoặc <code>(x, y−1)</code>, nên <span class="m-inline">dp[x][y] = dp[x−1][y] + dp[x][y−1]</span>. Tại công trường <code>(3, 2)</code> ta khóa cứng <code>dp[3][2] = 0</code>.</p>
            <p><b>Bước 3 (Tính từng hàng từ dưới lên):</b></p>
            <ul>
              <li>Hàng <code>y = 1</code>: <code>1, 2, 3, 4, 5, 6, 7</code></li>
              <li>Hàng <code>y = 2</code>: <code>1, 3, 6, [0], 5, 11, 18</code></li>
              <li>Hàng <code>y = 3</code>: <code>1, 4, 10, 10, 15, 26, 44</code></li>
              <li>Hàng <code>y = 4</code>: <code>1, 5, 15, 25, 40, 66, <b>110</b></code>!</li>
            </ul>
          `
        },
        {
          tab: 'Cách 3: Cắt mặt phẳng chéo x+y=5',
          title: 'Phân hoạch Vandermonde qua lát cắt chéo chứa X(3,2)',
          bodyHtml: `
            <p>Mọi lộ trình ngắn nhất 10 bước đều phải đi qua <b>đúng 1 ngã tư</b> trên đường chéo giữa <code>x + y = 5</code>, tức <code>(k, 5 − k)</code> với <code>k ∈ {1, 2, 3, 4, 5}</code>. Loại bỏ ngã tư bị chặn <code>X(3, 2)</code> (<code>k = 3</code>) và cộng 4 nhánh rời nhau:</p>
            <div class="math-block">${binom('5','1')}${binom('5','0')} + ${binom('5','2')}${binom('5','1')} + 0 + ${binom('5','4')}${binom('5','3')} + ${binom('5','5')}${binom('5','4')} = 5·1 + 10·5 + 5·10 + 1·5 = <b>110 lộ trình</b></div>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Liên hệ Tam giác Pascal & Số Catalan:</b> Nếu cấm toàn bộ các ngã tư nằm phía trên đường chéo <code>y = x</code> trên lưới <code>n × n</code>, quy tắc cộng trên lưới sinh ra dãy <b>Số Catalan</b> <span class="m-inline">Cₙ = ${frac('1','n+1')}${binom('2n','n')}</span> (bài toán đếm dãy ngoặc đúng trong Tin học!).</p>
      `,
      vizGuideHtml: `Bạn có thể click vào <code>M(2,2)</code> hoặc <code>Y(4,3)</code> ngay trên lưới bên phải để kiểm chứng trực tiếp các bài toán nhiều điều kiện chặn!`,
      exam2: {
        title: 'Đề 2 (MATHCOUNTS): Vừa Phải Ghé Tiệm Sách M(2,2), Vừa Tránh Công Trường Y(4,3)',
        exam: 'MATHCOUNTS State Round',
        statementHtml: `
          <p>Trên cùng bản đồ lưới <code>6 × 4</code> từ <code>A(0,0)</code> tới <code>B(6,4)</code> (chỉ đi Đông và Bắc), bạn <b>bắt buộc phải ghé qua Tiệm sách tại <code>M(2,2)</code></b>, nhưng đồng thời phải <b>tránh công trường tại <code>Y(4,3)</code></b>. Hỏi có bao nhiêu lộ trình ngắn nhất thỏa mãn?</p>
        `,
        answerPlaceholder: 'Nhập số lộ trình thỏa mãn...',
        acceptedAnswers: ['36', '36 duong', '36 lộ trình'],
        finalAnswerHtml: `Đáp số Đề 2: <b>36 lộ trình</b>.`,
        solutionHtml: `
          <p><b>Bước 1 (Tách bài toán tại điểm bắt buộc M(2,2)):</b> Mọi lộ trình hợp lệ gồm 2 giai đoạn độc lập:</p>
          <ul>
            <li><b>Giai đoạn 1:</b> Đi từ <code>A(0,0) → M(2,2)</code> (2 Đông, 2 Bắc, không vướng <code>Y(4,3)</code>): có <span class="m-inline">${binom('4','2')} = 6</span> cách.</li>
            <li><b>Giai đoạn 2:</b> Đi từ <code>M(2,2) → B(6,4)</code> (lưới con kích thước <code>4 × 2</code>) mà không đi qua <code>Y(4,3)</code>.</li>
          </ul>
          <p><b>Bước 2 (Tính Giai đoạn 2 bằng Đếm phần bù trên lưới con):</b></p>
          <ul>
            <li>Tổng đường từ <code>(2,2) → (6,4)</code>: <span class="m-inline">${binom('4+2','2')} = ${binom('6','2')} = 15</span> cách.</li>
            <li>Số đường từ <code>(2,2) → (4,3) → (6,4)</code>: <span class="m-inline">${binom('3','1')} × ${binom('3','1')} = 3 × 3 = 9</span> cách.</li>
            <li>Số đường hợp lệ cho Giai đoạn 2: <code>15 − 9 = 6</code> cách.</li>
          </ul>
          <p><b>Bước 3 (Quy tắc nhân):</b> Tổng lộ trình = <code>6 × 6 =</code> <b>36 lộ trình</b>.</p>
        `
      }
    },

    203: {
      thinkingHtml: `
        <ol>
          <li><b>Bản chất hình học của Trung bình cộng có trọng số:</b> Mọi công thức dạng <span class="m-inline">C = ${frac('m₁C₁ + m₂C₂','m₁ + m₂')}</span> đều tương đương với phương trình cân bằng mô-men lực <span class="m-inline">m₁(C − C₁) = m₂(C₂ − C)</span>!</li>
          <li><b>Quy tắc phản xạ 3 giây:</b> Nồng độ hỗn hợp luôn nằm giữa hai nồng độ đầu và <b>nghiêng gần hơn về phía dung dịch nào có khối lượng/thể tích lớn hơn</b>.</li>
        </ol>
      `,
      mindsetHtml: `
        <p>• <b>Ứng dụng đa năng:</b> Quy tắc Đòn bẩy giải gọn cả 4 dạng bài thi Mỹ: <i>Pha trộn hóa chất</i>, <i>Điểm thi trung bình hai lớp</i>, <i>Giá trung bình hợp kim</i>, và <i>Vận tốc trung bình theo thời gian</i> (nhưng nhớ: cân theo <b>thời gian</b> chứ không phải quãng đường!).</p>
      `,
      vizGuideHtml: `Kéo thanh trượt thể tích bình B ở khung bên phải: thanh đòn bẩy sẽ nghiêng trái hoặc nghiêng phải và chỉ nằm ngang xanh lá đúng tại <code>200 ml</code>!`,
      exam2: {
        title: 'Đề 2 (MATHCOUNTS Kinh điển): Bẫy Vận Tốc Trung Bình Khứ Hồi Lên – Xuống Đèo',
        exam: 'MATHCOUNTS Countdown & AMC 8',
        statementHtml: `
          <p>Một chiếc xe đạp leo từ chân đèo lên đỉnh đèo với vận tốc không đổi <b>15 km/h</b>, rồi lập tức thả dốc quay về chân đèo trên đúng con đường đó với vận tốc <b>30 km/h</b>. Tính <b>vận tốc trung bình</b> của xe đạp trên toàn bộ chuyến đi khứ hồi (<code>km/h</code>).</p>
        `,
        answerPlaceholder: 'Nhập vận tốc trung bình (km/h)...',
        acceptedAnswers: ['20', '20 km/h', '20km/h'],
        finalAnswerHtml: `Đáp số Đề 2: <b>20 km/h</b> (Trung bình điều hòa, không phải 22.5 km/h!).`,
        solutionHtml: `
          <p><b>⚠ Tránh bẫy 22.5 km/h:</b> Không được lấy <code>(15 + 30)/2 = 22.5</code> vì xe đi lên chậm hơn nên tốn <b>gấp đôi thời gian</b> ở mức 15 km/h so với mức 30 km/h!</p>
          <p><b>Cách 1 (Đòn bẩy theo Thời gian):</b> Cùng quãng đường <code>S</code>, tỉ lệ thời gian <span class="m-inline">t<sub>lên</sub> : t<sub>xuống</sub> = 2 : 1</span>. Đặt quả nặng <code>2</code> ở đầu <code>15 km/h</code> và quả nặng <code>1</code> ở đầu <code>30 km/h</code>, điểm tựa chia khoảng cách <code>30 − 15 = 15</code> theo tỉ lệ <code>1 : 2</code> tính từ mốc 15: <span class="m-inline">v<sub>tb</sub> = 15 + ${frac('1','3')} × 15 =</span> <b>20 km/h</b>!</p>
          <p><b>Cách 2 (Chọn quãng đường giả định đẹp S = 30 km):</b> Thời gian lên = <code>30/15 = 2h</code>; thời gian xuống = <code>30/30 = 1h</code>. Tổng đường đi = <code>60 km</code> trong <code>3 giờ</code> ⇒ <span class="m-inline">v<sub>tb</sub> = 60 / 3 =</span> <b>20 km/h</b>.</p>
        `
      }
    },

    204: {
      thinkingHtml: `
        <ol>
          <li><b>Nguyên lý Geodesic (Đường trắc địa):</b> Việc gập một tờ giấy phẳng thành mặt hộp không làm co giãn khoảng cách trên bề mặt giấy. Do đó đường ngắn nhất trên mặt cong/gấp khúc (như hình hộp, hình trụ, hình nón) chính là <b>đoạn thẳng trên bản vẽ trải phẳng</b>!</li>
          <li><b>Kiểm soát mọi nhánh tô-pô:</b> Trên hình hộp có 6 mặt nên phải xét đủ các cặp mặt nối từ đỉnh xuất phát tới đỉnh đích.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: So sánh 3 hình trải ★',
          title: 'Mở phẳng từng cặp mặt kề nhau và tính cạnh huyền Pythagore',
          bodyHtml: `
            <p><b>Bước 1 (Xác định các lộ trình qua 2 mặt):</b> Đỉnh <code>A</code> chung của 3 mặt (Trước, Trái, Đáy); đỉnh <code>B</code> chung của 3 mặt đối diện (Sau, Phải, Nắp). Có 3 cấu hình trải phẳng đối xứng (nhấn 3 nút trên mô hình bên phải):</p>
            <ul>
              <li><b>Cấu hình 1 (Mặt Trước 12×4 + Mặt Nắp 12×5):</b> Ghép chung cạnh dài 12 tạo thành hình chữ nhật <code>12 × (4 + 5) = 12 × 9</code> ⇒ Đường chéo <span class="m-inline">d₁ = √(12² + 9²) = √(144 + 81) = √225 = <b>15 cm</b></span>.</li>
              <li><b>Cấu hình 2 (Mặt Trái 5×4 + Mặt Nắp 12×5):</b> Ghép chung cạnh 5 tạo thành hình chữ nhật <code>(4 + 12) × 5 = 16 × 5</code> ⇒ Đường chéo <span class="m-inline">d₂ = √(16² + 5²) = √281 ≈ 16.76 cm</span>.</li>
              <li><b>Cấu hình 3 (Mặt Trước 12×4 + Mặt Phải 5×4):</b> Ghép chung cạnh 4 tạo thành hình chữ nhật <code>(12 + 5) × 4 = 17 × 4</code> ⇒ Đường chéo <span class="m-inline">d₃ = √(17² + 4²) = √305 ≈ 17.46 cm</span>.</li>
            </ul>
            <p><b>Bước 2 (Kết luận):</b> So sánh <span class="m-inline">√225 &lt; √281 &lt; √305</span>, quãng đường ngắn nhất là <b>15 cm</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Bất đẳng thức Đại số',
          title: 'Khai triển hằng đẳng thức tìm quy luật chọn mặt không cần tính căn',
          bodyHtml: `
            <p><b>Bước 1:</b> Với ba kích thước <code>a ≤ b ≤ c</code> (ở đây <code>4 &lt; 5 &lt; 12</code>), bình phương 3 đường chéo có dạng:</p>
            <ul>
              <li><span class="m-inline">d₁² = c² + (a + b)² = (a² + b² + c²) + 2ab</span></li>
              <li><span class="m-inline">d₂² = b² + (a + c)² = (a² + b² + c²) + 2ac</span></li>
              <li><span class="m-inline">d₃² = a² + (b + c)² = (a² + b² + c²) + 2bc</span></li>
            </ul>
            <p><b>Bước 2:</b> Vì <code>0 &lt; a ≤ b ≤ c</code> nên hiển nhiên <code>2ab ≤ 2ac ≤ 2bc</code>. Vậy đường đi ngắn nhất luôn nhận cạnh dài nhất <code>c = 12</code> làm một cạnh góc vuông và tổng hai cạnh ngắn nhất <code>a + b = 4 + 5 = 9</code> làm cạnh góc vuông kia ⇒ <span class="m-inline">d<sub>min</sub> = √(12² + 9²) = <b>15 cm</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Định vị điểm vượt cạnh P',
          title: 'Sử dụng Tam giác đồng dạng xác định quỹ đạo thực trong không gian 3D',
          bodyHtml: `
            <p>Trên hình trải phẳng <code>12 × 9</code>, đoạn thẳng <code>AB</code> cắt đường gấp giữa mặt Trước và mặt Nắp tại <code>P</code>. Do cạnh gấp song song với đáy dài 12, theo định lý Thales (tam giác đồng dạng):</p>
            <div class="math-block">${frac('x_P', '12')} = ${frac('4', '4 + 5')} = ${frac('4', '9')} &nbsp;⇒&nbsp; x_P = ${frac('16', '3')} ≈ 5.33 cm</div>
            <p>Đoạn bò trên mặt Trước dài <span class="m-inline">√((16/3)² + 4²) = 20/3 cm</span>; đoạn bò trên mặt Nắp dài <span class="m-inline">25/3 cm</span>; tổng = <code>45/3 = 15 cm</code>.</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Mở rộng sang Hình trụ & Hình nón (Lớp 8–9):</b> Dây quấn <code>k</code> vòng quanh thân hình trụ chu vi <code>C</code>, chiều cao <code>H</code> khi trải phẳng ra là đường chéo của hình chữ nhật kích thước <b><code>(k · C) × H</code></b>, có độ dài <span class="m-inline">√((kC)² + H²)</span>!</p>
      `,
      vizGuideHtml: `Kéo thanh <b>Độ mở phẳng hộp</b> từ <code>0%</code> đến <code>100%</code> và chuyển thử sang Cách 2, Cách 3 để thấy vì sao tam giác vuông bị kéo dẹt làm cạnh huyền dài ra.`,
      exam2: {
        title: 'Đề 2 (AMC 10 / MATHCOUNTS): Sợi Ruy-Băng Quấn 2 Vòng Quanh Cột Trụ Tròn',
        exam: 'AMC 10 & MATHCOUNTS Target',
        statementHtml: `
          <p>Một chiếc cột hình trụ tròn thẳng đứng có chiều cao <b>7 m</b> và chu vi đáy bằng <b>12 m</b>. Người ta căng một dây đèn LED quấn đều từ điểm <code>A</code> ở chân cột, xoay đúng <b>2 vòng trọn vẹn quanh thân cột</b> để kết thúc tại điểm <code>B</code> trên đỉnh cột (nằm thẳng đứng ngay phía trên <code>A</code>). Tính độ dài ngắn nhất của dây đèn LED (<code>m</code>).</p>
        `,
        answerPlaceholder: 'Nhập độ dài dây đèn ngắn nhất (m)...',
        acceptedAnswers: ['25', '25 m', '25m'],
        finalAnswerHtml: `Đáp số Đề 2: <b>25 m</b> (Bộ ba Pythagore <code>7 – 24 – 25</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Trải phẳng mặt xung quanh hình trụ 2 lần):</b> Khi cắt dọc cột theo đường sinh <code>AB</code> và trải phẳng 1 vòng mặt trụ, ta được hình chữ nhật rộng <code>12 m</code>, cao <code>7 m</code>. Vì dây quấn <b>2 vòng liên tiếp</b>, ta đặt nối tiếp 2 hình chữ nhật như vậy cạnh nhau tạo thành một hình chữ nhật lớn có chiều ngang <code>2 × 12 = 24 m</code> và chiều cao <code>7 m</code>!</p>
          <p><b>Bước 2 (Áp dụng Định lý Pythagore):</b> Dây đèn ngắn nhất chính là đường chéo nối góc dưới-trái tới góc trên-phải của hình chữ nhật <code>24 m × 7 m</code>:</p>
          <div class="math-block">L = √(24² + 7²) = √(576 + 49) = √625 = <b>25 m</b></div>
        `
      }
    },

    205: {
      thinkingHtml: `
        <ol>
          <li><b>Nguyên lý Gương phẳng Vật lý → Toán học:</b> Tia phản xạ đối xứng với tia tới qua gương. Thay vì bẻ gập tia sáng ở trong 1 căn phòng, nếu ta nhìn vào <i>ảnh của căn phòng bên trong gương</i> thì tia sáng đi <b>thẳng tắp không đổi hướng</b>!</li>
          <li><b>Điều kiện chạm góc:</b> Mọi góc của các căn phòng ảo đều có tọa độ <code>(m·p, n·q)</code>. Vì tia đi góc <code>45°</code> (<code>x = y</code>) nên gặp góc đầu tiên khi <code>m·p = n·q = BCNN(p, q)</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Truy vết trên lưới',
          title: 'Dựng đường đi từng đoạn thẳng góc 45° cho phòng nhỏ',
          bodyHtml: `
            <p><b>Bước 1:</b> Xuất phát từ <code>(0,0)</code> với vận tốc thành phần <code>(+1, +1)</code>, sau 4 đơn vị chạm bức tường trên <code>y = 4</code> tại <code>(4, 4)</code> <i>(Phản xạ lần 1, đảo dấu vận tốc dọc thành −1)</i>.</p>
            <p><b>Bước 2:</b> Đi theo hướng <code>(+1, −1)</code> thêm 2 đơn vị chạm tường phải <code>x = 6</code> tại <code>(6, 2)</code> <i>(Phản xạ lần 2, đảo vận tốc ngang thành −1)</i>.</p>
            <p><b>Bước 3:</b> Đi hướng <code>(−1, −1)</code> thêm 2 đơn vị chạm tường dưới <code>y = 0</code> tại <code>(4, 0)</code> <i>(Phản xạ lần 3, đảo vận tốc dọc thành +1)</i>.</p>
            <p><b>Bước 4:</b> Đi hướng <code>(−1, +1)</code> thêm 4 đơn vị tới đúng <b>góc D(0, 4)</b> và dừng lại → Tổng cộng <b>3 lần phản xạ</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Nhân bản gương BCNN ★',
          title: 'Công thức tổng quát giải trong 15 giây cho mọi kích thước p × q',
          bodyHtml: `
            <p><b>Bước 1 (Tìm tọa độ đích trong không gian gương ảo):</b> Tia thẳng <code>y = x</code> xuất phát từ <code>(0,0)</code> chạm vào lưới giao điểm <code>(m·6, n·4)</code> lần đầu tiên tại hoành độ = tung độ = <code>L = BCNN(6, 4) = 12</code>.</p>
            <p><b>Bước 2 (Đếm số vách gương bị tia xuyên qua):</b></p>
            <ul>
              <li>Trên đoạn <code>x ∈ (0, 12)</code>, tia cắt qua vách dọc <code>x = 6</code>: có <code>12/6 − 1 = 1</code> lần chạm tường dọc.</li>
              <li>Trên đoạn <code>y ∈ (0, 12)</code>, tia cắt qua các vách ngang <code>y = 4, y = 8</code>: có <code>12/4 − 1 = 2</code> lần chạm tường ngang.</li>
            </ul>
            <p><i>(Không thể có chuyện tia cắt vách dọc và vách ngang tại cùng 1 điểm bên trong vì nếu thế điểm đó đã là góc phòng nhỏ hơn BCNN!)</i>.</p>
            <p><b>Bước 3:</b> Tổng số lần phản xạ = <code>1 + 2 =</code> <b>3 lần</b>; quãng đường = <span class="m-inline">√(12² + 12²) = 12√2 m</span>.</p>
          `
        },
        {
          tab: 'Cách 3: Chẵn – Lẻ tìm góc đích',
          title: 'Xác định ngay tia lọt vào góc B, C hay D bằng tính Chẵn – Lẻ',
          bodyHtml: `
            <p>Số ô phòng mở rộng theo chiều ngang là <code>m = L/p = 12/6 = 2</code>; theo chiều dọc là <code>n = L/q = 12/4 = 3</code>:</p>
            <ul>
              <li><code>m</code> <b>chẵn</b> → gương lật ngang chẵn lần nên vị trí thực nằm ở vách <b>Trái (x = 0)</b>; nếu <code>m</code> lẻ thì nằm ở vách <b>Phải (x = p)</b>.</li>
              <li><code>n</code> <b>lẻ</b> → gương lật dọc lẻ lần nên vị trí thực nằm ở vách <b>Trên (y = q)</b>; nếu <code>n</code> chẵn thì nằm ở vách <b>Dưới (y = 0)</b>.</li>
            </ul>
            <p>Với <code>(m=2 chẵn, n=3 lẻ)</code> → Vách Trái giao Vách Trên = <b>Góc D(0, 4)</b>!</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Mở rộng khi bắn tia theo hệ số góc <code>a/b</code> bất kỳ:</b> Nếu tia bắn từ <code>(0,0)</code> đi sang phải <code>a</code> đơn vị khi đi lên <code>b</code> đơn vị, ta chỉ việc co giãn hệ trục hoặc giải <span class="m-inline">m·p / a = n·q / b</span> bằng BCNN y hệt như góc 45°!</p>
      `,
      vizGuideHtml: `Chuyển qua lại giữa hai nút <b>1. Phòng thật</b> và <b>2. Nhân bản gương</b> ở mô hình bên phải: 3 chấm cam trên tường phòng thật tương ứng 1–1 với 3 giao điểm trên tia thẳng <code>y = x</code>!`,
      exam2: {
        title: 'Đề 2 (MATHCOUNTS National): Phòng Gương Lớn 15 m × 9 m',
        exam: 'MATHCOUNTS National Sprint',
        statementHtml: `
          <p>Trong căn phòng gương hình chữ nhật kích thước <b>15 m × 9 m</b>, một tia laser được bắn ra từ góc <code>A(0,0)</code> theo góc <code>45°</code> so với hai bức tường. Hỏi tia laser phản xạ vào gương tất cả <b>bao nhiêu lần</b> trước khi rơi trúng một góc phòng?</p>
        `,
        answerPlaceholder: 'Nhập tổng số lần phản xạ...',
        acceptedAnswers: ['6', '6 lan', '6 lần'],
        finalAnswerHtml: `Đáp số Đề 2: <b>6 lần phản xạ</b> (dừng ở góc đối diện <code>C(15, 9)</code>).`,
        solutionHtml: `
          <p><b>Bước 1 (Tính Bội chung nhỏ nhất):</b> Ta có <code>ƯCLN(15, 9) = 3 ⇒ L = BCNN(15, 9) = (15 × 9) / 3 = 45</code>.</p>
          <p><b>Bước 2 (Tính số phòng nhân bản mỗi chiều):</b></p>
          <ul>
            <li>Theo chiều ngang: <code>m = 45 / 15 = 3</code> phòng ⇒ Cắt qua <code>3 − 1 = 2</code> vách gương dọc.</li>
            <li>Theo chiều dọc: <code>n = 45 / 9 = 5</code> phòng ⇒ Cắt qua <code>5 − 1 = 4</code> vách gương ngang.</li>
          </ul>
          <p><b>Bước 3 (Kết luận):</b> Tổng số lần phản xạ = <code>2 + 4 =</code> <b>6 lần</b>. <i>(Vì cả <code>m = 3</code> và <code>n = 5</code> đều lẻ nên tia dừng tại góc Trên-Phải <code>C(15, 9)</code>)</i>.</p>
        `
      }
    },

    206: {
      thinkingHtml: `
        <ol>
          <li><b>Khi nào cần nghĩ tới Bất biến Tô màu?</b> Khi đề bài hỏi <i>"Có thể lát kín / phủ kín một bảng ô vuông bằng các viên gạch hình dạng cố định hay không?"</i>.</li>
          <li><b>Nguyên tắc thiết kế màu:</b> Hãy tô màu các ô sao cho <b>mọi cách đặt 1 viên gạch hợp lệ trên bàn cờ đều luôn che một tổ hợp màu cố định không đổi</b> (ví dụ Domino <code>2×1</code> luôn che 1 Trắng + 1 Đen; gạch thẳng <code>3×1</code> luôn che đủ 3 màu <code>0, 1, 2</code>!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bất biến Tô màu ★',
          title: 'Chứng minh phản chứng bằng chênh lệch số ô Sáng – Tối',
          bodyHtml: `
            <p><b>Bước 1:</b> Bàn cờ vua <code>8 × 8</code> ban đầu có đúng <code>32</code> ô Sáng và <code>32</code> ô Tối.</p>
            <p><b>Bước 2:</b> Hai ô ở hai góc đối diện theo đường chéo chính (<code>(0,0)</code> và <code>(7,7)</code>) luôn có <b>cùng một màu</b> (cùng màu Sáng). Khi cắt bỏ hai ô này, phần bàn cờ <code>62</code> ô còn lại gồm <b><code>30</code> ô Sáng và <code>32</code> ô Tối</b>.</p>
            <p><b>Bước 3:</b> Giả sử phản chứng lát kín được bằng <code>31</code> viên Domino <code>2 × 1</code>. Vì hai ô kề cạnh luôn khác màu nên mỗi viên Domino phủ đúng 1 ô Sáng và 1 ô Tối ⇒ 31 viên phải phủ đúng <code>31</code> Sáng và <code>31</code> Tối (mâu thuẫn với <code>30 ≠ 32</code>!). Vậy <b>không thể lát kín</b>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồng dư (r + c) mod k',
          title: 'Phương pháp tọa độ tổng quát cho mọi kích thước gạch k × 1',
          bodyHtml: `
            <p>Đánh số hàng <code>r ∈ {0..7}</code> và cột <code>c ∈ {0..7}</code>, gán cho mỗi ô nhãn số dư <span class="m-inline">M(r, c) = (r + c) mod 2</span>.</p>
            <p>Mỗi viên Domino <code>2 × 1</code> gồm 2 ô có tọa độ <code>(r, c)</code> và <code>(r+1, c)</code> (hoặc <code>(r, c+1)</code>) — hai tổng luôn hơn kém nhau 1 nên một ô dư <code>0</code>, một ô dư <code>1</code>. Trong khi đó hai góc <code>(0,0)</code> và <code>(7,7)</code> có tổng bằng <code>0</code> và <code>14</code> (cùng dư <code>0</code>) nên phá vỡ sự cân bằng!</p>
          `
        },
        {
          tab: 'Cách 3: Định lý Gomory',
          title: 'Chứng minh chiều thuận: Bỏ 1 Sáng + 1 Tối bất kỳ luôn lát kín 100%',
          bodyHtml: `
            <p><b>Bước 1:</b> Dựng một đường đi khép kín qua tất cả 64 ô mỗi ô đúng 1 lần (Chu trình Hamilton — xem nét đứt trên bàn cờ bên phải). Dọc theo chu trình này, màu các ô xen kẽ nghiêm ngặt: <code>S – T – S – T – ··· – S – T</code>.</p>
            <p><b>Bước 2:</b> Khi xóa đi 1 ô Sáng và 1 ô Tối ở bất kỳ vị trí nào, chu trình bị cắt thành 2 chuỗi ô liên tiếp. Do hai đầu bị cắt khác màu nhau, đầu mút của mỗi chuỗi còn lại bắt buộc phải có 1 đầu Sáng và 1 đầu Tối ⇒ <b>Số lượng ô trên mỗi chuỗi đều là số CHẴN</b>!</p>
            <p><b>Bước 3:</b> Ghép từng cặp 2 ô kề nhau dọc theo mỗi chuỗi, ta luôn thu được đúng <code>31</code> viên Domino phủ kín bàn cờ!</p>
          `
        }
      ],
      mindsetHtml: `
        <p>• <b>Liên hệ Lý thuyết Đồ thị (Tin học):</b> Bài toán lát Domino trên lưới bị khoét lỗ chính là bài toán tìm <b>Cặp ghép hoàn hảo trên Đồ thị hai phía (Bipartite Maximum Matching)</b> giải bằng thuật toán Hopcroft–Karp hoặc Luồng cực đại!</p>
      `,
      vizGuideHtml: `Nhấn nút <b>✨ 1 Sáng + 1 Tối bất kỳ</b> nhiều lần hoặc tự click lên bàn cờ bên phải để thấy vòng Hamilton tự cắt ghép 31 viên Domino trong mọi tình huống khác màu!`,
      exam2: {
        title: 'Đề 2 (AMC 10 & Chuyên Toán): Lát Gạch 3×1 (Tromino) Trên Bàn Cờ 8×8 Khuyết 1 Góc',
        exam: 'AMC 10 & Đề thi vào 10 Chuyên Toán',
        statementHtml: `
          <p>Trên bàn cờ <code>8 × 8</code> (<code>64</code> ô), người ta cắt bỏ <b>1 ô duy nhất ở góc dưới-trái <code>(0, 0)</code></b> (còn lại <code>63</code> ô — chia hết cho 3!). Hỏi có thể dùng <code>21</code> viên gạch thẳng kích thước <b>3 × 1</b> để lát kín <code>63</code> ô còn lại hay không? (Nhập <code>Có</code> hoặc <code>Không</code>).</p>
        `,
        answerPlaceholder: 'Nhập Có hoặc Không...',
        acceptedAnswers: ['khong', 'không', 'no', 'khong the', 'không thể'],
        finalAnswerHtml: `Đáp số Đề 2: <b>KHÔNG</b> (Tô 3 màu đồng dư <code>(r + c) mod 3</code> sẽ phát hiện lệch màu!).`,
        solutionHtml: `
          <p><b>Bước 1 (Thiết kế bảng tô 3 màu cho gạch 3 × 1):</b> Với mỗi ô <code>(r, c)</code> (<code>0 ≤ r, c ≤ 7</code>), ta tô màu theo số dư <code>(r + c) mod 3</code> (nhận các màu <code>0, 1, 2</code>). Bất kỳ viên gạch thẳng <code>3 × 1</code> nào (đặt ngang hay dọc) cũng phủ 3 ô có tổng tọa độ liên tiếp nên <b>luôn phủ đúng 1 ô Màu 0, 1 ô Màu 1 và 1 ô Màu 2</b>!</p>
          <p><b>Bước 2 (Đếm số lượng mỗi màu trên toàn bộ bàn cờ 8 × 8):</b> Trong tập <code>{0..7}</code> có ba số dư 0 (<code>0,3,6</code>), ba số dư 1 (<code>1,4,7</code>) và hai số dư 2 (<code>2,5</code>). Nhân tổ hợp hàng × cột ta đếm được trên 64 ô có:</p>
          <ul>
            <li><b>Màu 0:</b> <code>3×3 + 3×2 + 2×3 = 21</code> ô.</li>
            <li><b>Màu 1:</b> <code>3×3 + 3×3 + 2×2 = 22</code> ô <i>(Dư ra 1 ô!)</i>.</li>
            <li><b>Màu 2:</b> <code>3×2 + 3×3 + 2×3 = 21</code> ô.</li>
          </ul>
          <p><b>Bước 3 (Kết luận chấn động):</b> Muốn 21 viên gạch <code>3 × 1</code> phủ kín <code>(21, 21, 21)</code> thì ô bị cắt bỏ <b>bắt buộc phải mang Màu 1</b>! Nhưng ô góc <code>(0, 0)</code> lại có <code>0 + 0 = 0</code> (<b>Màu 0</b>), làm bàn cờ còn lại <code>(20, 22, 21)</code> ⇒ <b>Tuyệt đối không thể lát kín!</b></p>
        `
      }
    }
  };
})();
