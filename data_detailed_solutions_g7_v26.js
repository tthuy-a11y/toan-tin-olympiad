/* V26 — ĐÁP ÁN & LỜI GIẢI SIÊU CHI TIẾT TỪNG DÒNG KHỐI LỚP 7 (64 ĐỀ) */
(function () {
  const probs = window.PROBLEMS_DATA || [];
  if (!probs.length) return;
  const { frac, binom } = window.MATH_HELPERS;
  const byId = {};
  probs.forEach(p => { byId[p.id] = p; });

  function upgradeDetailedV26(key, data) {
    const [idStr, exStr] = key.split('-');
    const p = byId[parseInt(idStr, 10)];
    if (!p) return;
    const ex = parseInt(exStr, 10);
    const target = ex === 1 ? p : p['exam' + ex];
    if (!target) return;

    if (data.finalAnswerHtml) target.finalAnswerHtml = data.finalAnswerHtml;
    if (data.answerCalcHtml) target.answerCalcHtml = data.answerCalcHtml;
    if (data.answerVerifyHtml) target.answerVerifyHtml = data.answerVerifyHtml;
    if (data.thinkingHtml) target.thinkingHtml = data.thinkingHtml;

    if (ex === 1) {
      if (data.solutionHtml && p.solutions && p.solutions[0]) p.solutions[0].bodyHtml = data.solutionHtml;
      if (data.sol1Html && p.solutions && p.solutions[1]) p.solutions[1].bodyHtml = data.sol1Html;
      if (data.sol2Html && p.solutions && p.solutions[2]) p.solutions[2].bodyHtml = data.sol2Html;
    } else {
      if (data.solutionHtml) target.solutionHtml = data.solutionHtml;
      if (data.secondWayHtml) target.secondWayHtml = data.secondWayHtml;
    }
  }

  // =========================================================================
  // CHUYÊN ĐỀ 203 (L7 • CĐ 01): TỈ LỆ PHA TRỘN & ĐÒN BẨY ARCHIMEDES
  // =========================================================================

  upgradeDetailedV26('203-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>200 ml</b> dung dịch bình B (<code>40%</code>). Quanh mốc <code>25%</code>, lượng muối thiếu của <code>300 ml</code> bình A là <code>300 × (25 − 15) = 3000</code> phần; chia cho độ dư <code>40 − 25 = 15</code> của mỗi ml bình B được <code>200 ml</code> (tổng <code>500 ml</code> đạt đúng <code>25%</code>).`,
    answerCalcHtml: `Ta lập cân bằng đòn bẩy nồng độ: <code>300 × (25 − 15) = V × (40 − 25)</code> <code>⇒ 300 × 10 = 15 × V</code> <code>⇒ 3000 = 15V</code> <code>⇒ V = 3000 ÷ 15 =</code> <b>200 ml</b>.`,
    answerVerifyHtml: `Thử lại bằng lượng muối nguyên chất: <code>300 × 0.15 + 200 × 0.40 = 45 + 80 = 125</code> đơn vị muối trong tổng thể tích <code>500 ml</code>, cho nồng độ <code>125 ÷ 500 = 25%</code> khớp đề gốc.`,
    solutionHtml: `<p><b>Bước 1 (Xác định vạch chuẩn cân bằng 25% và đo độ thiếu – độ thừa của từng mi-li-lít):</b> Trong bài toán pha trộn hai dung dịch cùng khối lượng riêng để đạt nồng độ đích <code>25%</code>, ta lấy mốc <code>25%</code> làm điểm tựa của chiếc đòn bẩy Archimedes và xét từng <code>1 ml</code> của mỗi bình:</p>
<ul>
  <li><b>Bình A (nồng độ <code>15%</code>, đang có sẵn <code>300 ml</code>):</b> Nhạt hơn mốc chuẩn <code>25%</code> một khoảng bằng <code>25% − 15% = 10%</code>. Nghĩa là cứ mỗi <code>1 ml</code> bình A đưa vào hỗn hợp sẽ <b>thiếu</b> <code>10</code> đơn vị phần trăm muối cần được bù thêm.</li>
  <li><b>Bình B (nồng độ <code>40%</code>, cần rót thêm <code>V ml</code>):</b> Đậm đặc hơn mốc chuẩn <code>25%</code> một khoảng bằng <code>40% − 25% = 15%</code>. Nghĩa là cứ mỗi <code>1 ml</code> bình B rót vào sẽ <b>dư thừa</b> ra <code>15</code> đơn vị phần trăm muối để san sang cho bình A.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Độ thiếu của mỗi ml bình A là <code>10%</code>, còn độ dư của mỗi ml bình B là <code>15%</code>.</p>
<p><b>Bước 2 (Thiết lập phương trình cân bằng Đòn bẩy "Tổng lượng muối thiếu = Tổng lượng muối thừa"):</b> Gọi <code>V</code> (đơn vị: <code>ml</code>, điều kiện <code>V &gt; 0</code>) là thể tích dung dịch bình B (<code>40%</code>) cần đổ thêm vào <code>300 ml</code> bình A (<code>15%</code>). Hỗn hợp cuối cùng dừng chính xác ở vạch <code>25%</code> khi và chỉ khi tổng phần thiếu của toàn bộ <code>300 ml</code> bình A bằng đúng tổng phần dư của <code>V ml</code> bình B:</p>
<div class="math-block">300 × (25 − 15) = V × (40 − 25)</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình cân bằng thể tích cần giải là <code>300 × (25 − 15) = V × (40 − 25)</code>.</p>
<p><b>Bước 3 (Biến đổi đại số tuần tự từng dòng để tìm thể tích V):</b> Ta thu gọn từng vế của phương trình mà không làm tắt bất kỳ phép tính nào:</p>
<ul>
  <li><b>Thu gọn hiệu số trong hai ngoặc đơn:</b> Ta có <code>25 − 15 = 10</code> ở vế trái và <code>40 − 25 = 15</code> ở vế phải.</li>
  <li><b>Thay các hiệu vừa tính vào phương trình:</b> Đẳng thức trở thành <code>300 × 10 = V × 15</code>.</li>
  <li><b>Tính tích ở vế trái:</b> Lấy <code>300 × 10 = 3000</code>, suy ra <code>15 × V = 3000</code>.</li>
  <li><b>Chia cả hai vế cho hệ số <code>15</code>:</b> Ta tìm được <code>V = ${frac('3000', '15')} = ${frac('600', '3')} = 200</code> (<code>ml</code>), thỏa mãn điều kiện <code>V &gt; 0</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Thể tích dung dịch bình B (<code>40%</code>) cần rót thêm là <code>V = 200 ml</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng độc lập không phụ thuộc quy tắc đòn bẩy, ta tính trực tiếp lượng muối nguyên chất có trong từng bình trước và sau khi pha trộn:</p>
<ul>
  <li>Lượng muối nguyên chất có sẵn trong <code>300 ml</code> bình A (<code>15%</code>) là: <code>300 × ${frac('15', '100')} = 3 × 15 = 45</code> (đơn vị muối).</li>
  <li>Lượng muối nguyên chất có trong <code>200 ml</code> bình B (<code>40%</code>) rót thêm là: <code>200 × ${frac('40', '100')} = 2 × 40 = 80</code> (đơn vị muối).</li>
  <li>Sau khi khuấy đều, tổng lượng muối là <code>45 + 80 = 125</code> đơn vị nằm trong tổng thể tích <code>300 + 200 = 500 ml</code>, cho nồng độ hỗn hợp đúng bằng <code>${frac('125', '500')} = ${frac('25', '100')} = 25%</code> (khớp 100% yêu cầu đề bài!).</li>
</ul>
<p>Vậy cần đổ thêm đúng <b>200 ml</b> dung dịch bình B.</p>`,
    sol1Html: `<p><b>Bước 1 (Biểu diễn lượng muối nguyên chất và tổng thể tích theo ẩn x):</b> Không dùng hình ảnh đòn bẩy, ta giải trực tiếp từ định nghĩa bảo toàn chất tan của Lớp 7. Gọi <code>x</code> (<code>ml</code>, với <code>x &gt; 0</code>) là thể tích dung dịch bình B nồng độ <code>40%</code> cần rót thêm vào bình A:</p>
<ul>
  <li>Lượng muối nguyên chất có sẵn trong <code>300 ml</code> dung dịch bình A (<code>15%</code>) là: <code>300 × 0.15 = 45</code> (đơn vị muối).</li>
  <li>Lượng muối nguyên chất mang thêm vào từ <code>x ml</code> dung dịch bình B (<code>40%</code>) là: <code>0.40 × x</code> (đơn vị muối).</li>
  <li>Sau khi đổ chung, tổng lượng muối là <code>45 + 0.40x</code> và tổng thể tích hỗn hợp là <code>300 + x</code> (<code>ml</code>).</li>
</ul>
<p><b>Bước 2 (Lập phương trình nồng độ 25% và giải từng dòng):</b> Vì hỗn hợp thu được có nồng độ đúng <code>25% = 0.25</code>, tổng lượng muối phải bằng <code>0.25</code> nhân tổng thể tích:</p>
<div class="math-block">45 + 0.40x = 0.25 × (300 + x) &nbsp;⇔&nbsp; 45 + 0.40x = 75 + 0.25x</div>
<ul>
  <li>Chuyển hạng tử <code>0.25x</code> sang vế trái và chuyển hằng số <code>45</code> sang vế phải (đổi dấu): <code>0.40x − 0.25x = 75 − 45</code>.</li>
  <li>Thu gọn hai vế được <code>0.15x = 30</code>; nhân cả hai vế với <code>100</code> để khử số thập phân: <code>15x = 3000</code>.</li>
  <li>Chia cả hai vế cho <code>15</code>: <code>x = 3000 ÷ 15 = 200</code> (<code>ml</code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>x = 200 ml</code> ngược lại hai vế phương trình gốc: vế trái cho <code>45 + 0.40 × 200 = 45 + 80 = 125</code>, vế phải cho <code>0.25 × (300 + 200) = 0.25 × 500 = 125</code> (hai vế bằng nhau tuyệt đối và trùng khớp hoàn toàn với Cách 1). Đáp số: <b>200 ml</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Thiết lập tỉ số thể tích bằng Sơ đồ Đường chéo Hóa học):</b> Trong các bài toán pha trộn thực tế của Hóa học và Toán tỉ lệ, từ đẳng thức cân bằng quanh nồng độ đích <code>25%</code> là <code>V<sub>A</sub> × (25 − 15) = V<sub>B</sub> × (40 − 25)</code>, ta suy ra tỉ lệ thể tích giữa hai dung dịch luôn <b>tỉ lệ nghịch</b> với khoảng cách nồng độ từ mỗi bình tới mốc đích <code>25%</code>:</p>
<div class="math-block">${frac('V<sub>A</sub>', 'V<sub>B</sub>')} = ${frac('40 − 25', '25 − 15')} = ${frac('15', '10')} = ${frac('3', '2')}</div>
<p><b>Bước 2 (Giải bài toán tìm một số khi biết tỉ số 3 : 2 và giá trị của bình A):</b> Phân số tối giản <code>${frac('3', '2')}</code> cho biết công thức pha chuẩn: cứ mỗi <code>3</code> phần thể tích dung dịch bình A (<code>15%</code>) kết hợp với đúng <code>2</code> phần thể tích dung dịch bình B (<code>40%</code>) sẽ luôn tạo thành hỗn hợp có nồng độ <code>25%</code>:</p>
<ul>
  <li>Giá trị thể tích của <code>1</code> phần bằng nhau ứng với <code>300 ml</code> bình A (chiếm <code>3</code> phần) là: <code>300 ÷ 3 = 100</code> (<code>ml</code>).</li>
  <li>Thể tích dung dịch bình B cần dùng ứng với <code>2</code> phần bằng nhau là: <code>V<sub>B</sub> = 2 × 100 = 200</code> (<code>ml</code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra điểm trung bình có trọng số theo tỉ lệ <code>3 : 2</code>: lấy <code>(3 × 15% + 2 × 40%) ÷ (3 + 2) = (45% + 80%) ÷ 5 = 125% ÷ 5 = 25%</code>. Ba phương pháp độc lập đều khẳng định đáp số duy nhất là <b>200 ml</b>.</p>`
  });

  upgradeDetailedV26('203-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>20 km/h</b>. Cùng đi quãng đèo <code>S</code> nhưng lượt lên (<code>15 km/h</code>) chậm bằng nửa lượt xuống (<code>30 km/h</code>) nên tốn gấp đôi thời gian; lấy tổng quãng đường <code>2S</code> chia tổng thời gian <code>${frac('S', '15')} + ${frac('S', '30')} = ${frac('S', '10')}</code> được đúng <code>20 km/h</code>.`,
    answerCalcHtml: `Gọi chiều dài dốc đèo là <code>S</code>: <code>v<sub>tb</sub> = ${frac('S + S', frac('S', '15') + ' + ' + frac('S', '30'))} = ${frac('2S', frac('3S', '30'))} = ${frac('2S', frac('S', '10'))} = 2 × 10 =</code> <b>20 km/h</b>.`,
    answerVerifyHtml: `Thử lại với đèo dài <code>30 km</code>: lượt lên mất <code>2</code> giờ, lượt về mất <code>1</code> giờ; cả chuyến khứ hồi đi <code>60 km</code> trong <code>3</code> giờ nên vận tốc trung bình bằng <code>60 ÷ 3 = 20 km/h</code>.`,
    solutionHtml: `<p><b>Bước 1 (Đặt ẩn phụ chiều dài đèo S và biểu diễn thời gian của từng lượt đi – về):</b> Nhiều học sinh vội lấy trung bình cộng <code>(15 + 30) ÷ 2 = 22.5 km/h</code> và rơi ngay vào bẫy kinh điển, bởi hai mức vận tốc này không diễn ra trong hai khoảng thời gian bằng nhau! Để tính đúng từ gốc, ta gọi chiều dài con đường từ chân đèo lên đỉnh đèo là <code>S</code> (đơn vị: <code>km</code>, với <code>S &gt; 0</code>):</p>
<ul>
  <li><b>Lượt 1 (leo từ chân đèo lên đỉnh đèo với vận tốc <code>15 km/h</code>):</b> Thời gian xe đạp phải bỏ ra là <code>t<sub>1</sub> = ${frac('S', '15')}</code> (giờ).</li>
  <li><b>Lượt 2 (thả dốc từ đỉnh đèo về chân đèo trên đúng con đường dài <code>S</code> với vận tốc <code>30 km/h</code>):</b> Thời gian xe đạp đi hết lượt về là <code>t<sub>2</sub> = ${frac('S', '30')}</code> (giờ).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Thời gian lượt lên là <code>t<sub>1</sub> = ${frac('S', '15')}</code> giờ và thời gian lượt xuống là <code>t<sub>2</sub> = ${frac('S', '30')}</code> giờ (thời gian leo đèo dài gấp đôi thời gian thả dốc).</p>
<p><b>Bước 2 (Thiết lập biểu thức Vận tốc trung bình khứ hồi theo định nghĩa vật lý – toán học):</b> Theo định nghĩa gốc, vận tốc trung bình trên toàn chuyến đi luôn bằng <b>Tổng quãng đường thực đi</b> chia cho <b>Tổng thời gian thực tốn</b>. Cả chuyến khứ hồi xe đi quãng đường <code>S + S = 2S</code> (<code>km</code>) trong tổng thời gian <code>t<sub>1</sub> + t<sub>2</sub></code> (giờ):</p>
<div class="math-block">v<sub>tb</sub> = ${frac('Tổng quãng đường', 'Tổng thời gian')} = ${frac('2S', frac('S', '15') + ' + ' + frac('S', '30'))}</div>
<p>✅ <b>Chốt Bước 2:</b> Vận tốc trung bình được biểu diễn bởi thương số phân thức <code>v<sub>tb</sub> = 2S ÷ (${frac('S', '15')} + ${frac('S', '30')})</code>.</p>
<p><b>Bước 3 (Quy đồng mẫu số và rút gọn triệt tiêu hoàn toàn đại lượng S từng dòng):</b> Ta biến đổi biểu thức ở mẫu số rồi thực hiện phép chia phân số tuần tự:</p>
<ul>
  <li><b>Quy đồng hai phân số thời gian ở dưới mẫu về mẫu chung <code>30</code>:</b> Nhân cả tử và mẫu của <code>${frac('S', '15')}</code> với <code>2</code> ta được <code>${frac('2S', '30')}</code>.</li>
  <li><b>Cộng tổng thời gian ở dưới mẫu:</b> <code>t<sub>1</sub> + t<sub>2</sub> = ${frac('2S', '30')} + ${frac('S', '30')} = ${frac('2S + S', '30')} = ${frac('3S', '30')}</code>; rút gọn cả tử và mẫu cho <code>3</code> được <code>${frac('S', '10')}</code> (giờ).</li>
  <li><b>Chia tổng quãng đường <code>2S</code> cho tổng thời gian <code>${frac('S', '10')}</code>:</b> Chia cho một phân số bằng nhân với phân số nghịch đảo của nó, tức là <code>v<sub>tb</sub> = 2S × ${frac('10', 'S')}</code>.</li>
  <li><b>Triệt tiêu thừa số dương <code>S</code>:</b> Vì <code>S &gt; 0</code> nên <code>S</code> ở tử và <code>S</code> ở mẫu chia hết cho nhau bằng <code>1</code>, còn lại <code>v<sub>tb</sub> = 2 × 10 = 20</code> (<code>km/h</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Độ dài con đèo <code>S</code> tự triệt tiêu hoàn toàn và vận tốc trung bình khứ hồi luôn bằng <code>20 km/h</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Hãy chọn một con đèo cụ thể dài <code>S = 30 km</code> (bội chung nhỏ nhất của <code>15</code> và <code>30</code>) để kiểm tra thực tế:</p>
<ul>
  <li>Lượt leo lên dài <code>30 km</code> ở vận tốc <code>15 km/h</code> hết <code>30 ÷ 15 = 2</code> giờ; lượt thả dốc dài <code>30 km</code> ở vận tốc <code>30 km/h</code> hết <code>30 ÷ 30 = 1</code> giờ.</li>
  <li>Tổng quãng đường cả đi lẫn về là <code>30 + 30 = 60 km</code>, tổng thời gian là <code>2 + 1 = 3</code> giờ, suy ra vận tốc trung bình là <code>60 ÷ 3 = 20 km/h</code> (khớp tuyệt đối 100%!).</li>
</ul>
<p>Vậy vận tốc trung bình của xe đạp trên toàn chuyến khứ hồi là <b>20 km/h</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chuyển bài toán vận tốc thành bài toán Đòn bẩy theo trọng số thời gian):</b> Quan sát công thức <code>S = v × t</code>, ta thấy quãng đường <code>S</code> đóng vai trò giống hệt "lượng muối", trong đó <b>vận tốc <code>v</code> là nồng độ</b> còn <b>thời gian <code>t</code> là thể tích</b>! Vì quãng đường lượt đi và lượt về bằng nhau (<code>15 × t<sub>1</sub> = 30 × t<sub>2</sub></code>), thời gian tỉ lệ nghịch với vận tốc:</p>
<ul>
  <li>Lập tỉ số thời gian hai lượt: <code>${frac('t<sub>1</sub>', 't<sub>2</sub>')} = ${frac('30', '15')} = ${frac('2', '1')}</code>, nghĩa là xe đi ở vận tốc <code>15 km/h</code> trong <code>2</code> phần thời gian và đi ở vận tốc <code>30 km/h</code> chỉ trong <code>1</code> phần thời gian.</li>
</ul>
<p><b>Bước 2 (Áp dụng cân bằng Đòn bẩy hoặc Trung bình điều hòa để tìm điểm tựa v<sub>tb</sub>):</b> Đặt quả nặng <code>2</code> tại vạch <code>15 km/h</code> và quả nặng <code>1</code> tại vạch <code>30 km/h</code>, điểm tựa cân bằng <code>v<sub>tb</sub></code> thỏa mãn phương trình mô-men (hoặc công thức trung bình điều hòa hai vận tốc cùng quãng đường):</p>
<div class="math-block">2 × (v<sub>tb</sub> − 15) = 1 × (30 − v<sub>tb</sub>) &nbsp;⇔&nbsp; v<sub>tb</sub> = ${frac('2 × v<sub>1</sub> × v<sub>2</sub>', 'v<sub>1</sub> + v<sub>2</sub>')} = ${frac('2 × 15 × 30', '15 + 30')}</div>
<ul>
  <li>Giải từ phương trình đòn bẩy: <code>2v<sub>tb</sub> − 30 = 30 − v<sub>tb</sub> ⇔ 3v<sub>tb</sub> = 60 ⇔ v<sub>tb</sub> = 60 ÷ 3 = 20</code> (<code>km/h</code>).</li>
  <li>Tính từ phân thức trung bình điều hòa: tử số <code>2 × 15 × 30 = 900</code>, mẫu số <code>15 + 30 = 45</code>, thương số <code>900 ÷ 45 = 20</code> (<code>km/h</code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Khoảng cách từ mốc <code>15</code> đến <code>20</code> là <code>5</code> đơn vị, khoảng cách từ mốc <code>20</code> đến <code>30</code> là <code>10</code> đơn vị; tỉ số hai cánh tay đòn <code>5 : 10 = 1 : 2</code> đúng bằng nghịch đảo tỉ lệ thời gian <code>2 : 1</code>. Đáp số hoàn toàn trùng khớp: <b>20 km/h</b>.</p>`
  });

  upgradeDetailedV26('203-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>12 học sinh</b> ở Phòng B. So với điểm trung bình chung <code>21.0</code>, mỗi bạn Phòng A (<code>19.0</code>) thiếu <code>2</code> điểm nên <code>18</code> bạn thiếu tổng cộng <code>18 × 2 = 36</code> điểm; mỗi bạn Phòng B (<code>24.0</code>) dư <code>3</code> điểm nên số học sinh Phòng B là <code>36 ÷ 3 = 12</code> học sinh.`,
    answerCalcHtml: `Cân bằng độ lệch điểm quanh mốc chuẩn <code>21.0</code>: <code>n<sub>B</sub> × (24.0 − 21.0) = 18 × (21.0 − 19.0)</code> <code>⇒ 3 × n<sub>B</sub> = 18 × 2 = 36</code> <code>⇒ n<sub>B</sub> = 36 ÷ 3 =</code> <b>12 học sinh</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng tổng điểm toàn câu lạc bộ: Phòng A đạt <code>18 × 19 = 342</code> điểm, Phòng B đạt <code>12 × 24 = 288</code> điểm; trung bình chung là <code>(342 + 288) ÷ (18 + 12) = 630 ÷ 30 = 21.0</code> điểm.`,
    solutionHtml: `<p><b>Bước 1 (So sánh điểm trung bình từng phòng với mốc chuẩn toàn câu lạc bộ 21.0 điểm):</b> Đề bài cho biết khi gộp tất cả học sinh của hai phòng lại thì điểm trung bình chung dừng đúng ở vạch <code>21.0</code> điểm. Thay vì phải nhân các số lớn ngay từ đầu, ta đo "độ thiếu" và "độ dư" bình quân đầu người của từng phòng quanh trục xoay <code>21.0</code>:</p>
<ul>
  <li><b>Xét Phòng A (gồm <code>18</code> học sinh, điểm trung bình <code>19.0</code>):</b> Tính bình quân, mỗi học sinh Phòng A thấp hơn mức chuẩn chung là <code>21.0 − 19.0 = 2.0</code> điểm. Vì cả phòng có <code>18</code> bạn nên toàn bộ Phòng A đang <b>thiếu</b> tổng cộng <code>18 × 2 = 36</code> điểm so với vạch chuẩn.</li>
  <li><b>Xét Phòng B (gồm <code>n<sub>B</sub></code> học sinh, điểm trung bình <code>24.0</code>):</b> Tính bình quân, mỗi học sinh Phòng B cao hơn mức chuẩn chung là <code>24.0 − 21.0 = 3.0</code> điểm, tức mỗi bạn Phòng B đóng góp một phần <b>dư thừa</b> là <code>3</code> điểm.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Toàn bộ Phòng A đang thiếu <code>36</code> điểm, còn mỗi học sinh Phòng B giúp bù lại <code>3</code> điểm dư.</p>
<p><b>Bước 2 (Thiết lập phương trình cân bằng Đòn bẩy "Tổng điểm dư = Tổng điểm thiếu"):</b> Gọi <code>n<sub>B</sub></code> (với <code>n<sub>B</sub></code> là số nguyên dương) là số học sinh của Phòng B. Điểm trung bình gộp của cả câu lạc bộ bằng đúng <code>21.0</code> khi và chỉ khi tổng số điểm dư ra của <code>n<sub>B</sub></code> bạn Phòng B bù vừa khít cho tổng số điểm thiếu của <code>18</code> bạn Phòng A:</p>
<div class="math-block">n<sub>B</sub> × (24.0 − 21.0) = 18 × (21.0 − 19.0)</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình cân bằng sĩ số hai phòng là <code>n<sub>B</sub> × (24 − 21) = 18 × (21 − 19)</code>.</p>
<p><b>Bước 3 (Giải phương trình bậc nhất từng dòng để tìm sĩ số n<sub>B</sub>):</b> Ta thực hiện tuần tự các phép tính số học cơ bản:</p>
<ul>
  <li><b>Tính hai cánh tay đòn điểm số trong ngoặc:</b> Ta có <code>24.0 − 21.0 = 3</code> và <code>21.0 − 19.0 = 2</code>.</li>
  <li><b>Thay vào hai vế của đẳng thức:</b> <code>n<sub>B</sub> × 3 = 18 × 2</code>.</li>
  <li><b>Tính tổng điểm thiếu ở vế phải:</b> <code>18 × 2 = 36</code>, đưa phương trình về dạng chuẩn <code>3 × n<sub>B</sub> = 36</code>.</li>
  <li><b>Chia cả hai vế cho <code>3</code>:</b> <code>n<sub>B</sub> = 36 ÷ 3 = 12</code> (học sinh), là một số nguyên dương hoàn toàn hợp lệ.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Sĩ số của Phòng B là <code>n<sub>B</sub> = 12</code> học sinh (tỉ lệ sĩ số hai phòng <code>18 : 12 = 3 : 2</code> đúng bằng nghịch đảo tỉ lệ khoảng cách điểm <code>2 : 3</code>).</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta thay <code>n<sub>B</sub> = 12</code> học sinh vào công thức tính điểm trung bình cộng truyền thống để kiểm tra chéo từ đầu đến cuối:</p>
<ul>
  <li>Tổng số điểm bài thi của <code>18</code> bạn Phòng A là: <code>18 × 19.0 = 18 × (20 − 1) = 360 − 18 = 342</code> (điểm).</li>
  <li>Tổng số điểm bài thi của <code>12</code> bạn Phòng B là: <code>12 × 24.0 = 12 × (20 + 4) = 240 + 48 = 288</code> (điểm).</li>
  <li>Tổng số điểm cả câu lạc bộ là <code>342 + 288 = 630</code> điểm trên tổng số <code>18 + 12 = 30</code> học sinh, cho điểm trung bình chung là <code>630 ÷ 30 = 63 ÷ 3 = 21.0</code> điểm (khớp 100% đề gốc!).</li>
</ul>
<p>Vậy Phòng B có đúng <b>12 học sinh</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Biểu diễn tổng điểm và tổng sĩ số theo định nghĩa Trung bình cộng):</b> Gọi <code>x</code> là số học sinh của Phòng B (điều kiện: <code>x</code> nguyên dương). Từ công thức <code>Tổng điểm = Điểm trung bình × Số học sinh</code>, ta tính riêng cho từng nhóm:</p>
<ul>
  <li>Tổng điểm của <code>18</code> học sinh Phòng A (trung bình <code>19.0</code>) là: <code>18 × 19 = 342</code> (điểm).</li>
  <li>Tổng điểm của <code>x</code> học sinh Phòng B (trung bình <code>24.0</code>) là: <code>24 × x = 24x</code> (điểm).</li>
  <li>Khi gộp chung hai phòng, toàn câu lạc bộ có tổng sĩ số <code>18 + x</code> học sinh và tổng quỹ điểm là <code>342 + 24x</code>.</li>
</ul>
<p><b>Bước 2 (Lập phương trình phân thức cho điểm trung bình chung 21.0 và giải tìm x):</b> Vì điểm trung bình gộp của cả câu lạc bộ bằng <code>21.0</code> điểm, ta lập tỉ số tổng điểm trên tổng sĩ số:</p>
<div class="math-block">${frac('342 + 24x', '18 + x')} = 21 &nbsp;⇔&nbsp; 342 + 24x = 21 × (18 + x)</div>
<ul>
  <li><b>Khai triển tích ở vế phải bằng tính chất phân phối:</b> <code>21 × 18 + 21 × x = 378 + 21x</code>, phương trình thành <code>342 + 24x = 378 + 21x</code>.</li>
  <li><b>Chuyển vế gom ẩn <code>x</code> sang trái và hằng số sang phải:</b> <code>24x − 21x = 378 − 342</code>, thu gọn được <code>3x = 36</code>.</li>
  <li><b>Chia hai vế cho <code>3</code>:</b> <code>x = 36 ÷ 3 = 12</code> (học sinh).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>x = 12</code> vào phân thức vế trái ta được <code>(342 + 24 × 12) ÷ (18 + 12) = (342 + 288) ÷ 30 = 630 ÷ 30 = 21</code>, bằng đúng vế phải. Cả phương pháp Đại số lẫn phương pháp Đòn bẩy đều cho đáp số chính xác là <b>12 học sinh</b>.</p>`
  });

  upgradeDetailedV26('203-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>20%</b> (nhập số nguyên <b>20</b>). Sau Lần 1 múc bỏ <code>100 ml</code> và rót bù nước lọc <code>0%</code>, nồng độ giảm xuống <code>(3 × 20% + 0%) ÷ 4 = 15%</code>; sang Lần 2 trộn <code>300 ml</code> loại <code>15%</code> với <code>100 ml</code> loại <code>35%</code> đưa nồng độ về đúng <code>20%</code>.`,
    answerCalcHtml: `Pha trộn 2 chặng tỉ lệ <code>3 : 1</code>: Chặng 1 có <code>C<sub>1</sub> = ${frac('3 × 20% + 0%', '4')} = 15%</code>; Chặng 2 có <code>C<sub>2</sub> = ${frac('3 × 15% + 35%', '4')} = ${frac('80%', '4')} =</code> <b>20%</b>.`,
    answerVerifyHtml: `Kiểm chứng lượng muối: bình đầu có <code>80</code> đơn vị muối; Lần 1 mất <code>1/4</code> còn <code>60</code>; Lần 2 mất <code>1/4</code> còn <code>45</code> rồi cộng <code>35</code> muối mới thành <code>80</code> muối trong <code>400 ml</code>, tức đúng <code>20%</code>.`,
    solutionHtml: `<p><b>Bước 1 (Phân tích bản chất vật lý khi múc bớt 100 ml dung dịch đồng nhất ra khỏi bình 400 ml):</b> Nhiều học sinh bối rối tưởng rằng khi múc bớt dung dịch ra thì nồng độ phần còn lại bị thay đổi, nhưng thực chất dung dịch đã khuấy đều là đồng nhất ở mọi giọt! Ta bóc tách rõ thao tác ở mỗi chặng:</p>
<ul>
  <li>Khi trong bình <code>400 ml</code> đang có dung dịch nồng độ <code>C<sub>cũ</sub></code> và ta múc đổ đi <code>100 ml</code>, phần chất lỏng còn nằm lại trong bình có thể tích <code>400 − 100 = 300 ml</code> và <b>vẫn giữ nguyên nồng độ <code>C<sub>cũ</sub></code></b>.</li>
  <li>Ngay sau đó, ta rót bù vào <code>100 ml</code> chất lỏng mới có nồng độ <code>C<sub>bù</sub></code>, đưa tổng thể tích trong bình quay trở về đúng <code>300 + 100 = 400 ml</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mỗi chặng thao tác tương đương với việc pha trộn <code>300 ml</code> dung dịch nồng độ <code>C<sub>cũ</sub></code> với <code>100 ml</code> chất lỏng nồng độ <code>C<sub>bù</sub></code> (tỉ lệ thể tích luôn là <code>3 : 1</code>).</p>
<p><b>Bước 2 (Thiết lập công thức tổng quát tính nồng độ mới sau mỗi chặng pha tỉ lệ 3 : 1):</b> Chia cả tử và mẫu của công thức trung bình trọng số thể tích cho ước chung <code>100 ml</code>, nồng độ mới <code>C<sub>mới</sub></code> sau một lần múc – rót bù luôn được tính bởi công thức gọn đẹp:</p>
<div class="math-block">C<sub>mới</sub> = ${frac('300 × C<sub>cũ</sub> + 100 × C<sub>bù</sub>', '300 + 100')} = ${frac('3 × C<sub>cũ</sub> + 1 × C<sub>bù</sub>', '4')}</div>
<p>✅ <b>Chốt Bước 2:</b> Quy tắc chuyển trạng thái qua mỗi lượt là <code>C<sub>mới</sub> = (3 × C<sub>cũ</sub> + C<sub>bù</sub>) ÷ 4</code>.</p>
<p><b>Bước 3 (Áp dụng công thức tuần tự cho Chặng 1 và Chặng 2 không gộp bước):</b> Ta tính nối tiếp nồng độ sau Lần 1 (<code>C<sub>1</sub></code>) rồi mới dùng kết quả đó làm đầu vào cho Lần 2 (<code>C<sub>2</sub></code>):</p>
<ul>
  <li><b>Tại Lần 1 (pha với nước tinh khiết <code>0%</code>):</b> Đầu vào là nồng độ ban đầu <code>C<sub>cũ</sub> = 20%</code> và nước tinh khiết hoàn toàn không chứa muối nên <code>C<sub>bù</sub> = 0%</code>. Thay số: <code>C<sub>1</sub> = (3 × 20% + 1 × 0%) ÷ 4 = (60% + 0%) ÷ 4 = 60% ÷ 4 = 15%</code>.</li>
  <li><b>Chuyển giao sang Lần 2:</b> Kết thúc Lần 1, bình đang chứa <code>400 ml</code> dung dịch muối nồng độ <code>15%</code>. Khi múc bỏ <code>100 ml</code> ở đầu Lần 2, <code>300 ml</code> còn lại trong bình mang nồng độ <code>C<sub>cũ</sub> = 15%</code>.</li>
  <li><b>Tại Lần 2 (rót bù <code>100 ml</code> muối đậm đặc <code>35%</code>):</b> Thay <code>C<sub>cũ</sub> = 15%</code> và <code>C<sub>bù</sub> = 35%</code> vào công thức: <code>C<sub>2</sub> = (3 × 15% + 1 × 35%) ÷ 4 = (45% + 35%) ÷ 4 = 80% ÷ 4 = 20%</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Nồng độ sau Lần 1 hạ xuống <code>15%</code>, và sau Lần 2 được kéo ngược trở lại đúng <code>20%</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng chéo bằng cách đếm trực tiếp khối lượng muối nguyên chất (coi <code>1%</code> của <code>100 ml</code> là <code>1</code> đơn vị muối):</p>
<ul>
  <li>Ban đầu <code>400 ml</code> loại <code>20%</code> có <code>4 × 20 = 80</code> đơn vị muối. Lần 1 múc bỏ <code>100 ml</code> (tức <code>${frac('1', '4')}</code> bình) làm mất <code>80 ÷ 4 = 20</code> đơn vị, còn <code>60</code> đơn vị; đổ thêm nước lọc <code>0%</code> giữ nguyên <code>60</code> đơn vị muối.</li>
  <li>Lần 2 lại múc bỏ <code>${frac('1', '4')}</code> bình nên mất tiếp <code>60 ÷ 4 = 15</code> đơn vị, còn <code>60 − 15 = 45</code> đơn vị; rót bù <code>100 ml</code> loại <code>35%</code> nạp thêm đúng <code>35</code> đơn vị muối, nâng tổng muối lên <code>45 + 35 = 80</code> đơn vị trong bình <code>400 ml</code> ⇒ nồng độ <code>80 ÷ 400 = 20%</code> (khớp 100%!).</li>
</ul>
<p>Vậy nồng độ dung dịch sau lần thứ hai là <b>20%</b> (nhập số nguyên <b>20</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Quy đổi nồng độ ra số đơn vị muối nguyên chất ban đầu và sau Lần 1):</b> Cách an toàn bậc nhất để không bao giờ nhầm nồng độ qua nhiều chặng là theo dõi trực tiếp lượng muối thật đang nằm trong chiếc bình <code>400 ml</code>:</p>
<ul>
  <li><b>Lúc xuất phát:</b> Lượng muối nguyên chất có trong <code>400 ml</code> dung dịch <code>20%</code> là <code>m<sub>0</sub> = 400 × ${frac('20', '100')} = 80</code> (đơn vị muối).</li>
  <li><b>Thao tác Lần 1:</b> Múc bỏ <code>100 ml</code> ra khỏi <code>400 ml</code> nghĩa là giữ lại <code>${frac('300', '400')} = ${frac('3', '4')}</code> lượng muối trong bình, rồi rót nước tinh khiết <code>0%</code> (thêm <code>0</code> muối): <code>m<sub>1</sub> = ${frac('3', '4')} × 80 + 0 = 60</code> (đơn vị muối).</li>
</ul>
<p><b>Bước 2 (Tính lượng muối sau Lần 2 và quy đổi ngược về nồng độ phần trăm):</b> Ở Lần 2, ta tiếp tục giữ lại <code>${frac('3', '4')}</code> lượng muối <code>m<sub>1</sub></code> sau khi múc bỏ <code>100 ml</code>, rồi cộng thêm lượng muối nằm trong <code>100 ml</code> dung dịch đậm đặc <code>35%</code> (chứa <code>100 × ${frac('35', '100')} = 35</code> đơn vị muối):</p>
<div class="math-block">m<sub>2</sub> = ${frac('3', '4')} × 60 + 100 × ${frac('35', '100')} = 45 + 35 = 80 &nbsp;⇒&nbsp; C<sub>2</sub> = ${frac('80', '400')} × 100% = 20%</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thật thú vị, tổng lượng muối bị múc bỏ qua cả hai lượt là <code>20 + 15 = 35</code> đơn vị muối, đúng bằng <code>35</code> đơn vị muối được rót bù vào ở Lần 2! Vì tổng lượng muối bảo toàn ở mức <code>80</code> đơn vị trên cùng thể tích bình <code>400 ml</code>, nồng độ cuối cùng chắc chắn bằng nồng độ ban đầu là <b>20%</b> (nhập <b>20</b>).</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 208 (L7 • CĐ 02): CHUỖI TỰ ĐỒNG DẠNG & BẤT BIẾN TỈ LỆ
  // =========================================================================

  upgradeDetailedV26('208-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>4/7</b> tảng phô mai. Trong mỗi vòng 3 lượt cắt liên tiếp, Sarika, Dev và Rajiv luôn nhận bánh theo tỉ lệ bất biến <code>4 : 2 : 1</code>; vì tổng cộng có <code>4 + 2 + 1 = 7</code> phần bằng nhau và cả tảng bánh được chia hết, Sarika ăn đúng <code>4/7</code> tảng bánh.`,
    answerCalcHtml: `Xét tỉ lệ một vòng 3 lượt: <code>Sarika : Dev : Rajiv = ${frac('1', '2')} : ${frac('1', '4')} : ${frac('1', '8')} = 4 : 2 : 1</code> <code>⇒</code> Phần của Sarika trên tổng <code>7</code> phần là <code>${frac('4', '4 + 2 + 1')} =</code> <b>4/7</b>.`,
    answerVerifyHtml: `Kiểm chứng tổng cả 3 bạn và phương trình tự đồng dạng: <code>${frac('4', '7')} + ${frac('2', '7')} + ${frac('1', '7')} = ${frac('7', '7')} = 1</code> tảng bánh; đồng thời thay <code>S = ${frac('4', '7')}</code> vào <code>${frac('1', '2')} + ${frac('1', '8')}S</code> được <code>${frac('1', '2')} + ${frac('1', '14')} = ${frac('8', '14')} = ${frac('4', '7')}</code>.`,
    solutionHtml: `<p><b>Bước 1 (Theo dõi chi tiết 3 lượt cắt đầu tiên của Vòng 1 để phát hiện tỉ lệ vàng 4 : 2 : 1):</b> Coi toàn bộ tảng phô mai nguyên vẹn ban đầu có khối lượng là <code>1</code> đơn vị. Ta tính tường minh phần bánh mỗi bạn cắt ăn và phần bánh còn thừa lại trên bàn qua <code>3</code> lượt đầu tiên:</p>
<ul>
  <li><b>Lượt 1 (Sarika cắt một nửa tảng bánh):</b> Sarika ăn <code>${frac('1', '2')}</code>; phần phô mai còn lại trên bàn là <code>1 − ${frac('1', '2')} = ${frac('1', '2')}</code>.</li>
  <li><b>Lượt 2 (Dev cắt một nửa phần còn lại):</b> Dev ăn <code>${frac('1', '2')} × ${frac('1', '2')} = ${frac('1', '4')}</code>; phần phô mai còn lại trên bàn là <code>${frac('1', '2')} − ${frac('1', '4')} = ${frac('1', '4')}</code>.</li>
  <li><b>Lượt 3 (Rajiv cắt một nửa phần còn lại):</b> Rajiv ăn <code>${frac('1', '2')} × ${frac('1', '4')} = ${frac('1', '8')}</code>; phần phô mai còn thừa để chuyển sang Vòng 2 là <code>${frac('1', '4')} − ${frac('1', '8')} = ${frac('1', '8')}</code>.</li>
</ul>
<p>Quy đồng ba phân số ăn được ở Vòng 1 về mẫu chung <code>8</code>: Sarika nhận <code>${frac('4', '8')}</code>, Dev nhận <code>${frac('2', '8')}</code>, Rajiv nhận <code>${frac('1', '8')}</code>.</p>
<p>✅ <b>Chốt Bước 1:</b> Ngay trong Vòng 1, phần ăn của ba bạn <code>Sarika : Dev : Rajiv</code> lập thành tỉ lệ <code>4 : 2 : 1</code> (Sarika luôn gấp đôi Dev và gấp bốn lần Rajiv).</p>
<p><b>Bước 2 (Chứng minh tỉ lệ 4 : 2 : 1 là đại lượng bất biến trên mọi vòng lặp vô hạn):</b> Bắt đầu Vòng 2 trên mẩu thừa <code>${frac('1', '8')}</code>, ba bạn lặp lại đúng quy tắc cắt một nửa: Sarika ăn <code>${frac('1', '16')}</code>, Dev ăn <code>${frac('1', '32')}</code>, Rajiv ăn <code>${frac('1', '64')}</code> (quy đồng mẫu <code>64</code> là <code>${frac('4', '64')} : ${frac('2', '64')} : ${frac('1', '64')}</code>, vẫn giữ nguyên tỉ lệ <code>4 : 2 : 1</code>!). Ở mọi vòng thứ <code>k</code> bất kỳ, Sarika đều ăn gấp <code>2</code> lần Dev và gấp <code>4</code> lần Rajiv, đồng thời mẩu bánh thừa sau <code>k</code> vòng là <code>(${frac('1', '8')})<sup>k</sup></code> thu nhỏ dần về <code>0</code> (toàn bộ tảng bánh <code>1</code> đơn vị được ăn hết sạch):</p>
<div class="math-block">Tổng số phần bằng nhau = 4 + 2 + 1 = 7 (phần) &nbsp;⇒&nbsp; Phần của Sarika = ${frac('4', '4 + 2 + 1')} = ${frac('4', '7')}</div>
<p>✅ <b>Chốt Bước 2:</b> Toàn bộ tảng phô mai <code>1</code> đơn vị được chia trọn vẹn theo đúng tỉ lệ tổng <code>4 : 2 : 1</code> gồm <code>7</code> phần bằng nhau.</p>
<p><b>Bước 3 (Tính tường minh phân số tối giản của từng bạn không bỏ bước):</b> Từ tổng <code>7</code> phần bằng nhau của cả tảng phô mai <code>1</code> đơn vị, mỗi <code>1</code> phần tương ứng với <code>${frac('1', '7')}</code> tảng phô mai:</p>
<ul>
  <li><b>Tổng phần phô mai của Sarika (chiếm <code>4</code> phần):</b> <code>4 × ${frac('1', '7')} = ${frac('4', '7')}</code> (phân số đã tối giản vì <code>ƯCLN(4, 7) = 1</code>).</li>
  <li><b>Tổng phần phô mai của Dev (chiếm <code>2</code> phần):</b> <code>2 × ${frac('1', '7')} = ${frac('2', '7')}</code> tảng phô mai.</li>
  <li><b>Tổng phần phô mai của Rajiv (chiếm <code>1</code> phần):</b> <code>1 × ${frac('1', '7')} = ${frac('1', '7')}</code> tảng phô mai.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng cộng Sarika đã ăn <code>${frac('4', '7')}</code> tảng phô mai ban đầu.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng kết quả bằng hai phép thử độc lập:</p>
<ul>
  <li><b>Kiểm tra bảo toàn toàn tảng bánh:</b> Cộng phần của cả ba người được <code>${frac('4', '7')} + ${frac('2', '7')} + ${frac('1', '7')} = ${frac('4 + 2 + 1', '7')} = ${frac('7', '7')} = 1</code> (vừa khít 100% tảng phô mai!).</li>
  <li><b>Kiểm tra xấp xỉ số thập phân sau 2 vòng đầu:</b> Riêng 2 lượt đầu của Sarika đã là <code>${frac('1', '2')} + ${frac('1', '16')} = ${frac('9', '16')} = 0.5625</code>, cộng thêm lượt vòng 3 (<code>${frac('1', '128')} ≈ 0.0078</code>) ra <code>0.5703</code>, hội tụ cực nhanh về <code>${frac('4', '7')} ≈ 0.5714</code>!</li>
</ul>
<p>Vậy phân số tối giản cần điền là <b>4/7</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Nhận diện cấu trúc "Trò chơi Tự đồng dạng" sau khi kết thúc Vòng 1):</b> Gọi <code>S</code> là tổng phần phô mai mà người cầm dao cắt đầu tiên (Sarika) nhận được trong suốt cả quá trình vô hạn. Ta tách phần ăn của Sarika thành 2 giai đoạn:</p>
<ul>
  <li><b>Giai đoạn đầu (3 lượt của Vòng 1):</b> Sarika ăn ngay <code>${frac('1', '2')}</code> ở lượt 1; Dev ăn <code>${frac('1', '4')}</code> ở lượt 2; Rajiv ăn <code>${frac('1', '8')}</code> ở lượt 3. Phần bánh còn sót lại trên đĩa sau 3 lượt là <code>1 − (${frac('1', '2')} + ${frac('1', '4')} + ${frac('1', '8')}) = 1 − ${frac('7', '8')} = ${frac('1', '8')}</code> tảng bánh gốc.</li>
  <li><b>Giai đoạn từ Vòng 2 trở đi:</b> Ngay lúc này Sarika lại là người cầm dao cắt đầu tiên trên mẩu bánh <code>${frac('1', '8')}</code>! Toàn bộ trò chơi phía sau là bản sao thu nhỏ đúng <code>8</code> lần của trò chơi gốc, nên từ mẩu <code>${frac('1', '8')}</code> này Sarika sẽ ăn thêm được đúng <code>${frac('1', '8')} × S</code>.</li>
</ul>
<p><b>Bước 2 (Thiết lập phương trình tự đồng dạng và giải tìm S từng dòng):</b> Cộng phần ăn ở lượt 1 với phần ăn thu được từ bản sao thu nhỏ <code>${frac('1', '8')}</code>:</p>
<div class="math-block">S = ${frac('1', '2')} + ${frac('1', '8')}S &nbsp;⇔&nbsp; S − ${frac('1', '8')}S = ${frac('1', '2')} &nbsp;⇔&nbsp; ${frac('7', '8')}S = ${frac('1', '2')}</div>
<ul>
  <li>Nhân cả hai vế của đẳng thức <code>${frac('7', '8')}S = ${frac('1', '2')}</code> với phân số nghịch đảo <code>${frac('8', '7')}</code>: <code>S = ${frac('1', '2')} × ${frac('8', '7')} = ${frac('8', '14')}</code>.</li>
  <li>Rút gọn cả tử và mẫu của <code>${frac('8', '14')}</code> cho <code>2</code>: <code>S = ${frac('4', '7')}</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Áp dụng cùng tư duy cho Dev (người đi đầu trên phần còn lại <code>${frac('1', '2')}</code> sau lượt 1 của Sarika): Dev ăn đúng <code>${frac('1', '2')} × S = ${frac('1', '2')} × ${frac('4', '7')} = ${frac('2', '7')}</code>, và Rajiv ăn <code>${frac('1', '2')} × ${frac('2', '7')} = ${frac('1', '7')}</code>. Tổng ba phần <code>${frac('4', '7')} + ${frac('2', '7')} + ${frac('1', '7')} = 1</code> khẳng định đáp số <b>4/7</b> đúng tuyệt đối.</p>`,
    sol2Html: `<p><b>Bước 1 (Viết tổng chuỗi phân số lùi vô hạn của riêng Sarika qua các vòng):</b> Sarika chỉ cầm dao cắt ở các lượt <code>1, 4, 7, 10, ...</code> (cách nhau đúng <code>3</code> lượt cắt đôi). Vì cứ qua mỗi lượt cắt đôi miếng bánh giảm đi <code>2</code> lần, nên cứ sau <code>3</code> lượt miếng bánh của Sarika giảm đi <code>2 × 2 × 2 = 8</code> lần:</p>
<ul>
  <li>Vòng 1 (lượt 1): Sarika ăn <code>${frac('1', '2')}</code>.</li>
  <li>Vòng 2 (lượt 4): Sarika ăn <code>${frac('1', '2')} × ${frac('1', '8')} = ${frac('1', '16')}</code>.</li>
  <li>Vòng 3 (lượt 7): Sarika ăn <code>${frac('1', '16')} × ${frac('1', '8')} = ${frac('1', '128')}</code>, và cứ thế tiếp diễn mãi.</li>
</ul>
<p><b>Bước 2 (Dùng kỹ thuật "Nhân lùi với 1/8 rồi trừ vế theo vế" thuần số học Lớp 7):</b> Đặt tổng các miếng bánh của Sarika là <code>S = ${frac('1', '2')} + ${frac('1', '16')} + ${frac('1', '128')} + ...</code>. Nhân cả hai vế của đẳng thức với tỉ số lùi <code>${frac('1', '8')}</code> để dịch mỗi phân số sang đúng phân số đứng liền sau nó:</p>
<div class="math-block">S − ${frac('1', '8')}S = (${frac('1', '2')} + ${frac('1', '16')} + ${frac('1', '128')} + ...) − (${frac('1', '16')} + ${frac('1', '128')} + ...) = ${frac('1', '2')}</div>
<ul>
  <li>Toàn bộ chuỗi đuôi từ <code>${frac('1', '16')} + ${frac('1', '128')} + ...</code> xuất hiện giống hệt ở cả hai ngoặc nên triệt tiêu sạch về <code>0</code>!</li>
  <li>Thu gọn vế trái <code>(${frac('8', '8')} − ${frac('1', '8')})S = ${frac('7', '8')}S = ${frac('1', '2')}</code>, suy ra <code>S = ${frac('1', '2')} ÷ ${frac('7', '8')} = ${frac('1', '2')} × ${frac('8', '7')} = ${frac('4', '7')}</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả 3 cách tiếp cận (Tỉ lệ bất biến <code>4 : 2 : 1</code>, Phương trình trạng thái tự đồng dạng và Kỹ thuật nhân lùi triệt tiêu chuỗi) đều dẫn tới phân số tối giản duy nhất là <b>4/7</b>.</p>`
  });

  upgradeDetailedV26('208-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>2</b> (hay <b>R = 2</b>). Vì hai hình đồng dạng theo tỉ số độ dài <code>k = R</code>, toàn bộ miền nằm giữa đường tròn và hình vuông ở hình thứ hai có diện tích gấp <code>R<sup>2</sup></code> lần hình thứ nhất; giải <code>${frac('1', '4')}R<sup>2</sup> = 1</code> suy ra <code>R<sup>2</sup> = 4</code> nên <code>R = 2</code>.`,
    answerCalcHtml: `Dùng tỉ số diện tích hai hình đồng dạng (tỉ số <code>k = R</code>): <code>${frac('1', '4')} × R<sup>2</sup> × S<sub>1</sub> = S<sub>1</sub></code> <code>⇒ ${frac('1', '4')}R<sup>2</sup> = 1</code> <code>⇒ R<sup>2</sup> = 4</code> <code>⇒ R =</code> <b>2</b> (do <code>R &gt; 0</code>).`,
    answerVerifyHtml: `Thử lại theo <code>π</code>: Hình 1 (<code>r = 1</code>) có diện tích tô đậm <code>π − 2</code>; Hình 2 với <code>R = 2</code> có diện tích tô đậm <code>${frac('1', '4')}(4π − 8) = π − 2</code> bằng khít Hình 1.`,
    solutionHtml: `<p><b>Bước 1 (Nhận diện phép đồng dạng phóng đại giữa hai cặp "Đường tròn – Hình vuông nội tiếp"):</b> Thay vì lao vào tính cạnh hình vuông chứa căn thức phức tạp ngay từ đầu, ta quan sát mối quan hệ hình học giữa hai hình:</p>
<ul>
  <li><b>Hình thứ nhất:</b> Gồm đường tròn bán kính <code>r = 1</code> và hình vuông nội tiếp của nó. Gọi tổng diện tích toàn bộ miền nằm giữa đường tròn này và hình vuông nội tiếp là <code>S<sub>1</sub></code> (ta biết chắc <code>S<sub>1</sub> &gt; 0</code> vì đường tròn bao ngoài 4 cạnh hình vuông tạo thành 4 viên phân bằng nhau).</li>
  <li><b>Hình thứ hai:</b> Gồm đường tròn bán kính <code>R</code> (<code>R &gt; 0</code>) và hình vuông nội tiếp của nó. Mọi hình tròn gắn kèm hình vuông nội tiếp đều có dáng hình học giống hệt nhau, chỉ khác kích thước! Cụ thể, Hình 2 là ảnh phóng to của Hình 1 với tỉ số đồng dạng độ dài là <code>k = ${frac('R', '1')} = R</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Hình thứ hai đồng dạng với hình thứ nhất theo tỉ số phóng đại độ dài <code>k = R</code>.</p>
<p><b>Bước 2 (Áp dụng định lý bình phương tỉ số đồng dạng cho diện tích và lập phương trình):</b> Theo quy tắc vàng của Hình học: khi mọi kích thước độ dài được nhân lên gấp <code>k = R</code> lần thì diện tích của mọi phần tương ứng đều được nhân lên gấp <b><code>k<sup>2</sup> = R<sup>2</sup></code> lần</b>! Do đó, toàn bộ miền nằm giữa đường tròn bán kính <code>R</code> và hình vuông nội tiếp của nó có diện tích bằng <code>R<sup>2</sup> × S<sub>1</sub></code>. Vì ở Hình 2 người ta chỉ tô đậm đúng <code>${frac('1', '4')}</code> miền đó và diện tích tô đậm hai hình bằng nhau, ta có:</p>
<div class="math-block">${frac('1', '4')} × R<sup>2</sup> × S<sub>1</sub> = S<sub>1</sub></div>
<p>✅ <b>Chốt Bước 2:</b> Đẳng thức cân bằng hai phần tô đậm là <code>${frac('1', '4')} × R<sup>2</sup> × S<sub>1</sub> = S<sub>1</sub></code>.</p>
<p><b>Bước 3 (Biến đổi đại số tuần tự từng dòng để giải tìm bán kính R):</b> Ta thu gọn phương trình mà không cần dùng tới giá trị xấp xỉ của số <code>π</code>:</p>
<ul>
  <li><b>Chia cả hai vế cho diện tích dương <code>S<sub>1</sub></code> (<code>S<sub>1</sub> ≠ 0</code>):</b> Đại lượng <code>S<sub>1</sub></code> ở hai vế triệt tiêu hoàn toàn, để lại phương trình cực gọn <code>${frac('1', '4')} × R<sup>2</sup> = 1</code>.</li>
  <li><b>Nhân cả hai vế với <code>4</code> để khử mẫu số:</b> Ta thu được <code>R<sup>2</sup> = 1 × 4 = 4</code>.</li>
  <li><b>Khai căn tìm nghiệm hình học dương:</b> Hai số bình phương bằng <code>4</code> là <code>2</code> và <code>−2</code>, nhưng bán kính đường tròn bắt buộc dương (<code>R &gt; 0</code>), nên nghiệm duy nhất là <code>R = 2</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Bán kính đường tròn thứ hai bằng <code>R = 2</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng trực tiếp bằng công thức diện tích chứa hằng số <code>π</code> (nhớ rằng hình vuông nội tiếp đường tròn bán kính <code>r</code> có hai đường chéo vuông góc dài bằng đường kính <code>2r</code>, nên diện tích hình vuông là <code>${frac('(2r) × (2r)', '2')} = 2r<sup>2</sup></code>):</p>
<ul>
  <li>Tại Hình 1 (<code>r = 1</code>): Diện tích hình tròn là <code>π × 1<sup>2</sup> = π</code>, diện tích hình vuông nội tiếp là <code>2 × 1<sup>2</sup> = 2</code> ⇒ diện tích tô đậm toàn phần là <code>π − 2</code>.</li>
  <li>Tại Hình 2 (<code>R = 2</code>): Diện tích hình tròn là <code>π × 2<sup>2</sup> = 4π</code>, diện tích hình vuông nội tiếp là <code>2 × 2<sup>2</sup> = 8</code> ⇒ một phần tư miền giữa có diện tích là <code>${frac('1', '4')} × (4π − 8) = π − 2</code> (bằng khít Hình 1!).</li>
</ul>
<p>Vậy bán kính cần tìm là <b>R = 2</b> (nhập <b>2</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Tính tường minh diện tích hình vuông nội tiếp qua hai đường chéo vuông góc):</b> Học sinh Lớp 7 hoàn toàn có thể tính thẳng diện tích theo <code>π</code> mà không cần dùng căn <code>√2</code> nhờ nhận xét: hình vuông nội tiếp đường tròn bán kính <code>r</code> là một hình thoi đặc biệt có hai đường chéo vuông góc và cùng bằng đường kính <code>d = 2r</code>, nên diện tích hình vuông luôn bằng <code>${frac('d × d', '2')} = ${frac('(2r)<sup>2</sup>', '2')} = 2r<sup>2</sup></code>:</p>
<ul>
  <li><b>Ở Hình 1 (bán kính <code>r = 1</code>):</b> Diện tích hình tròn là <code>π × 1<sup>2</sup> = π</code>; diện tích hình vuông nội tiếp là <code>2 × 1<sup>2</sup> = 2</code>. Toàn bộ miền nằm giữa được tô đậm có diện tích <code>A<sub>1</sub> = π − 2</code>.</li>
  <li><b>Ở Hình 2 (bán kính <code>R</code>):</b> Diện tích hình tròn là <code>πR<sup>2</sup></code>; diện tích hình vuông nội tiếp là <code>2R<sup>2</sup></code>. Chỉ <code>${frac('1', '4')}</code> miền nằm giữa được tô đậm nên diện tích tô đậm là <code>A<sub>2</sub> = ${frac('1', '4')}(πR<sup>2</sup> − 2R<sup>2</sup>)</code>.</li>
</ul>
<p><b>Bước 2 (Đặt thừa số chung (π − 2) và giải phương trình diện tích A<sub>2</sub> = A<sub>1</sub>):</b> Đặt <code>R<sup>2</sup></code> ra ngoài dấu ngoặc trong biểu thức của <code>A<sub>2</sub></code> rồi cho bằng <code>A<sub>1</sub></code>:</p>
<div class="math-block">${frac('R<sup>2</sup>', '4')} × (π − 2) = 1 × (π − 2) &nbsp;⇔&nbsp; ${frac('R<sup>2</sup>', '4')} = 1 &nbsp;⇔&nbsp; R<sup>2</sup> = 4</div>
<ul>
  <li>Vì <code>π ≈ 3.1416 &gt; 2</code> nên hiệu <code>(π − 2) &gt; 0</code> khác <code>0</code>, cho phép chia sạch cả hai vế cho <code>(π − 2)</code>.</li>
  <li>Từ <code>R<sup>2</sup> = 4</code> và điều kiện bán kính <code>R &gt; 0</code>, ta tìm được ngay <code>R = 2</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với <code>R = 2</code>, mỗi <code>1</code> múi viên phân trong <code>4</code> múi bằng nhau của Hình 2 đã có diện tích <code>${frac('4π − 8', '4')} = π − 2</code>, bằng đúng tổng cả <code>4</code> múi viên phân của Hình 1! Hai cách giải độc lập cùng khẳng định đáp số <b>R = 2</b>.</p>`
  });

  upgradeDetailedV26('208-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>8.5 dặm</b> (hay <b>17/2</b> dặm) cách thị trấn A. Lúc <code>15</code> phút, Xe 2 vừa chạm mốc <b>dặm 10</b> còn Xe 1 đã tới <b>dặm 7</b>; từ đó hai xe chạy ngược chiều cùng tốc độ <code>40 mph</code> nên gặp nhau tại trung điểm <code>(7 + 10) ÷ 2 = 8.5 dặm</code>.`,
    answerCalcHtml: `Lúc <code>t = 15</code> phút (khi Xe 2 tới dặm <code>10</code>), Xe 1 ở vị trí <code>5 + 40 × ${frac('15 − 12', '60')} = 5 + 2 = 7</code> dặm; gặp nhau tại trung điểm <code>x = ${frac('7 + 10', '2')} =</code> <b>8.5 dặm</b>.`,
    answerVerifyHtml: `Thử lại tổng thời gian tới mốc <code>8.5</code> dặm: Xe 1 mất <code>12 + ${frac('3.5', '40')} × 60 = 12 + 5.25 = 17.25</code> phút; Xe 2 mất <code>15 + ${frac('1.5', '40')} × 60 = 15 + 2.25 = 17.25</code> phút (khớp tuyệt đối!).`,
    solutionHtml: `<p><b>Bước 1 (Tính thời điểm mỗi xe hoàn thành chặng biên 5 dặm đầu tiên của mình):</b> Gắn trục tọa độ dọc theo con đường dài <code>15 dặm</code> với thị trấn <code>A</code> tại mốc <code>0</code> và thị trấn <code>B</code> tại mốc <code>15</code>. Con đường gồm 3 chặng: Chặng trái <code>[0, 5]</code> (tốc độ <code>25 mph</code>), Chặng giữa <code>[5, 10]</code> (tốc độ <code>40 mph</code>), và Chặng phải <code>[10, 15]</code> (tốc độ <code>20 mph</code>). Hai xe xuất phát cùng lúc tại <code>t = 0</code> phút:</p>
<ul>
  <li><b>Xe 1 (đi từ A tại mốc <code>0</code> sang phải):</b> Đi hết <code>5 dặm</code> đầu với tốc độ <code>25 mph</code> mất khoảng thời gian <code>t<sub>A</sub> = ${frac('5', '25')} = ${frac('1', '5')}</code> giờ; đổi ra phút là <code>${frac('1', '5')} × 60 = 12</code> phút. Vậy đúng lúc <code>12</code> phút, Xe 1 chạm vạch <b>dặm 5</b>.</li>
  <li><b>Xe 2 (đi từ B tại mốc <code>15</code> sang trái):</b> Đi hết <code>5 dặm</code> biên phải (từ <code>15</code> về <code>10</code>) với tốc độ <code>20 mph</code> mất khoảng thời gian <code>t<sub>B</sub> = ${frac('5', '20')} = ${frac('1', '4')}</code> giờ; đổi ra phút là <code>${frac('1', '4')} × 60 = 15</code> phút. Vậy đúng lúc <code>15</code> phút, Xe 2 mới chạm vạch <b>dặm 10</b>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xe 1 vào Chặng giữa lúc <code>12</code> phút (tại dặm <code>5</code>), còn Xe 2 vào Chặng giữa lúc <code>15</code> phút (tại dặm <code>10</code>).</p>
<p><b>Bước 2 (Đồng bộ hóa đồng hồ tại mốc t = 15 phút để chụp vị trí hai xe trên Chặng giữa):</b> Trong bài toán chuyển động nhiều chặng tốc độ, chìa khóa vàng là <b>đưa cả hai xe về cùng một mốc thời gian</b> khi cả hai đã cùng nằm trên một đoạn đường! Ta xét đúng thời điểm <code>t = 15</code> phút:</p>
<ul>
  <li>Xe 2 vừa đặt bánh tới cột mốc <b>dặm 10</b> và chuẩn bị chạy sang trái với tốc độ <code>40 mph</code>.</li>
  <li>Xe 1 đã qua dặm <code>5</code> từ lúc <code>12</code> phút, nên đã chạy trước trong Chặng giữa (tốc độ <code>40 mph</code>) được <code>15 − 12 = 3</code> phút = <code>${frac('3', '60')} = ${frac('1', '20')}</code> giờ.</li>
</ul>
<div class="math-block">x<sub>Xe 1 (15 phút)</sub> = 5 + 40 × ${frac('3', '60')} = 5 + 2 = 7 (dặm) &nbsp;⇒&nbsp; x<sub>gặp</sub> = ${frac('7 + 10', '2')} = 8.5 (dặm)</div>
<p>✅ <b>Chốt Bước 2:</b> Đúng lúc <code>t = 15</code> phút, Xe 1 đang ở <b>dặm 7</b> còn Xe 2 đang ở <b>dặm 10</b> (cả hai đều nằm gọn trong Chặng giữa <code>[5, 10]</code>).</p>
<p><b>Bước 3 (Dùng tính đối xứng cùng tốc độ 40 mph tìm chính xác điểm gặp nhau):</b> Kể từ mốc <code>t = 15</code> phút trở đi, bài toán trở nên đẹp bất ngờ:</p>
<ul>
  <li>Khoảng cách còn lại giữa Xe 1 (dặm <code>7</code>) và Xe 2 (dặm <code>10</code>) là <code>10 − 7 = 3</code> (dặm).</li>
  <li>Hai xe đi ngược chiều tiến vào nhau trên cùng Chặng giữa nên có <b>cùng vận tốc giới hạn <code>40 mph</code></b> (tổng vận tốc khép khoảng cách là <code>40 + 40 = 80 mph</code>).</li>
  <li>Vì hai xe đi nhanh bằng hệt nhau, mỗi xe sẽ đi thêm đúng một nửa quãng đường <code>3 ÷ 2 = 1.5 dặm</code> và gặp nhau chính xác tại <b>trung điểm</b> của đoạn nối từ <code>7</code> đến <code>10</code>: <code>x<sub>gặp</sub> = 7 + 1.5 = (7 + 10) ÷ 2 = 8.5</code> (dặm).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Hai xe gặp nhau tại vị trí cách thị trấn A đúng <code>8.5 dặm</code> (tức <code>${frac('17', '2')}</code> dặm).</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta tính độc lập tổng thời gian lăn bánh từ vạch xuất phát tới điểm hẹn <code>8.5 dặm</code> của từng chiếc xe:</p>
<ul>
  <li><b>Đồng hồ của Xe 1 (từ dặm <code>0</code> tới dặm <code>8.5</code>):</b> Gồm <code>5 dặm</code> đầu (<code>12</code> phút) cộng với <code>8.5 − 5 = 3.5 dặm</code> ở tốc độ <code>40 mph</code> mất <code>${frac('3.5', '40')} × 60 = ${frac('210', '40')} = 5.25</code> phút ⇒ tổng cộng <code>12 + 5.25 = 17.25</code> phút.</li>
  <li><b>Đồng hồ của Xe 2 (từ dặm <code>15</code> về dặm <code>8.5</code>):</b> Gồm <code>5 dặm</code> cuối (<code>15</code> phút) cộng với <code>10 − 8.5 = 1.5 dặm</code> ở tốc độ <code>40 mph</code> mất <code>${frac('1.5', '40')} × 60 = ${frac('90', '40')} = 2.25</code> phút ⇒ tổng cộng <code>15 + 2.25 = 17.25</code> phút (hai đồng hồ khớp nhau từng giây!).</li>
</ul>
<p>Vậy hai xe gặp nhau tại vị trí cách A đúng <b>8.5 dặm</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Khoanh vùng khoảng thời gian gặp nhau và lập phương trình tọa độ theo giờ):</b> Gọi <code>t</code> (đơn vị: giờ) là thời điểm hai xe gặp nhau tính từ lúc xuất phát. Ta đổi các mốc qua ranh giới sang cùng mẫu số <code>80</code> để so sánh dễ dàng:</p>
<ul>
  <li>Xe 1 qua dặm <code>5</code> lúc <code>${frac('5', '25')} = ${frac('1', '5')} = ${frac('16', '80')}</code> giờ, và sẽ tới dặm <code>10</code> lúc <code>${frac('1', '5')} + ${frac('5', '40')} = ${frac('16 + 10', '80')} = ${frac('26', '80')}</code> giờ.</li>
  <li>Xe 2 qua dặm <code>10</code> lúc <code>${frac('5', '20')} = ${frac('1', '4')} = ${frac('20', '80')}</code> giờ, và sẽ tới dặm <code>5</code> lúc <code>${frac('1', '4')} + ${frac('5', '40')} = ${frac('20 + 10', '80')} = ${frac('30', '80')}</code> giờ.</li>
  <li>Vì lúc <code>t = ${frac('20', '80')}</code> giờ Xe 1 vẫn chưa tới dặm <code>10</code>, còn lúc <code>t = ${frac('26', '80')}</code> giờ Xe 2 đã lùi qua dặm <code>10</code>, thời điểm gặp nhau bắt buộc thỏa mãn <code>${frac('20', '80')} ≤ t ≤ ${frac('26', '80')}</code> (cả hai xe cùng ở đoạn giữa <code>40 mph</code>).</li>
</ul>
<p><b>Bước 2 (Giải phương trình tọa độ x<sub>1</sub>(t) = x<sub>2</sub>(t) tìm thời điểm t và vị trí gặp):</b> Với <code>t</code> trong khoảng trên, tọa độ cách A của Xe 1 là <code>x<sub>1</sub> = 5 + 40(t − ${frac('1', '5')}) = 40t − 3</code>, còn tọa độ cách A của Xe 2 là <code>x<sub>2</sub> = 10 − 40(t − ${frac('1', '4')}) = 20 − 40t</code>:</p>
<div class="math-block">40t − 3 = 20 − 40t &nbsp;⇔&nbsp; 80t = 23 &nbsp;⇔&nbsp; t = ${frac('23', '80')} (giờ) &nbsp;⇒&nbsp; x = 40 × ${frac('23', '80')} − 3 = ${frac('23', '2')} − 3 = 8.5</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thay <code>t = ${frac('23', '80')}</code> giờ vào biểu thức của Xe 2 cũng cho <code>x<sub>2</sub> = 20 − 40 × ${frac('23', '80')} = 20 − 11.5 = 8.5</code> dặm, đồng thời <code>${frac('23', '80')}</code> nằm chính giữa <code>[${frac('20', '80')}, ${frac('26', '80')}]</code>. Đáp số chính xác là <b>8.5 dặm</b>.</p>`
  });

  upgradeDetailedV26('208-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>2/3</b>. Trong 2 lượt đầu, An thắng ngay ở lượt 1 với xác suất <code>${frac('1', '2')}</code>, còn cả hai cùng tung Sấp với xác suất <code>${frac('1', '4')}</code> đưa trò chơi trở lại trạng thái đầu; giải phương trình <code>P = ${frac('1', '2')} + ${frac('1', '4')}P</code> thu được <code>P = 2/3</code>.`,
    answerCalcHtml: `Phương trình xác suất tự đồng dạng sau 2 lượt tung: <code>P = ${frac('1', '2')} + ${frac('1', '4')}P</code> <code>⇒ P − ${frac('1', '4')}P = ${frac('1', '2')}</code> <code>⇒ ${frac('3', '4')}P = ${frac('1', '2')}</code> <code>⇒ P = ${frac('1', '2')} × ${frac('4', '3')} =</code> <b>2/3</b>.`,
    answerVerifyHtml: `Kiểm chứng qua xác suất thắng của Bình: Bình chỉ được chơi nếu An tung Sấp lượt đầu (<code>${frac('1', '2')}</code>), khi đó Bình thành người đi trước nên <code>P<sub>Bình</sub> = ${frac('1', '2')} × ${frac('2', '3')} = ${frac('1', '3')}</code>; tổng <code>${frac('2', '3')} + ${frac('1', '3')} = 1</code>.`,
    solutionHtml: `<p><b>Bước 1 (Liệt kê đầy đủ 3 nhánh kết cục có thể xảy ra trong chu kỳ 2 lượt tung đầu tiên):</b> Gọi <code>P</code> là xác suất để An (người cầm đồng xu tung đầu tiên) giành chiến thắng chung cuộc. Vì đồng xu cân bằng nên ở mỗi lần tung, xác suất ra Ngửa (<code>N</code>) và xác suất ra Sấp (<code>S</code>) đều bằng <code>${frac('1', '2')}</code>. Ta xét trọn vẹn một chu kỳ gồm Lượt 1 (của An) và Lượt 2 (của Bình nếu có):</p>
<ul>
  <li><b>Nhánh 1 — Lượt 1 An tung được mặt Ngửa (<code>N</code>):</b> Biến cố này xảy ra với xác suất <code>${frac('1', '2')}</code>. Trò chơi dừng lại ngay lập tức và An thắng tuyệt đối (xác suất thắng trong nhánh này là <code>1</code>).</li>
  <li><b>Nhánh 2 — Lượt 1 An tung Sấp (<code>S</code>), sang Lượt 2 Bình tung Ngửa (<code>SN</code>):</b> Vì hai lần tung độc lập nên xác suất xảy ra nhánh này là <code>${frac('1', '2')} × ${frac('1', '2')} = ${frac('1', '4')}</code>. Khi đó Bình thắng cuộc ngay ở Lượt 2 nên cơ hội thắng của An trong nhánh này bằng <code>0</code>.</li>
  <li><b>Nhánh 3 — Cả Lượt 1 của An và Lượt 2 của Bình đều ra Sấp (<code>SS</code>):</b> Xác suất cả hai cùng trượt là <code>${frac('1', '2')} × ${frac('1', '2')} = ${frac('1', '4')}</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Ba nhánh rời nhau có tổng xác suất <code>${frac('1', '2')} + ${frac('1', '4')} + ${frac('1', '4')} = 1</code> (bao quát 100% mọi khả năng của 2 lượt đầu).</p>
<p><b>Bước 2 (Sử dụng tính Tự đồng dạng ở Nhánh 3 để thiết lập phương trình xác suất P):</b> Hãy nhìn kỹ vào Nhánh 3 (cả hai vừa tung Sấp, xác suất <code>${frac('1', '4')}</code>): lúc này chưa ai thắng, đồng xu lại quay về tay An để An tung trước, Bình tung sau... Đồng xu không có trí nhớ nên trạng thái trò chơi kể từ đầu Lượt 3 giống hệt 100% lúc ban đầu! Do đó, nếu đã rơi vào Nhánh 3 thì xác suất An thắng tiếp về sau lại đúng bằng <code>P</code>. Cộng xác suất An thắng ở Nhánh 1 và Nhánh 3:</p>
<div class="math-block">P = ${frac('1', '2')} × 1 + ${frac('1', '4')} × 0 + ${frac('1', '4')} × P &nbsp;⇔&nbsp; P = ${frac('1', '2')} + ${frac('1', '4')}P</div>
<p>✅ <b>Chốt Bước 2:</b> Xác suất chiến thắng <code>P</code> của An thỏa mãn phương trình bậc nhất <code>P = ${frac('1', '2')} + ${frac('1', '4')}P</code>.</p>
<p><b>Bước 3 (Giải phương trình bậc nhất từng dòng để tìm phân số tối giản của P):</b> Ta thực hiện tuần tự các phép biến đổi đại số với phân số:</p>
<ul>
  <li><b>Chuyển hạng tử chứa ẩn <code>${frac('1', '4')}P</code> từ vế phải sang vế trái:</b> Đổi dấu cộng thành dấu trừ, ta được <code>P − ${frac('1', '4')}P = ${frac('1', '2')}</code>.</li>
  <li><b>Quy đồng hệ số của <code>P</code> ở vế trái về mẫu số <code>4</code>:</b> Viết <code>P = ${frac('4', '4')}P</code>, suy ra <code>(${frac('4', '4')} − ${frac('1', '4')})P = ${frac('3', '4')}P = ${frac('1', '2')}</code>.</li>
  <li><b>Chia hai vế cho <code>${frac('3', '4')}</code> (tức nhân với nghịch đảo <code>${frac('4', '3')}</code>):</b> Ta có <code>P = ${frac('1', '2')} × ${frac('4', '3')} = ${frac('4', '6')}</code>.</li>
  <li><b>Rút gọn về phân số tối giản:</b> Chia cả tử số <code>4</code> và mẫu số <code>6</code> cho ước chung lớn nhất là <code>2</code>, ta được <code>P = ${frac('2', '3')}</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Xác suất giành chiến thắng của người tung trước (An) là <code>P = ${frac('2', '3')}</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cách so sánh tỉ lệ thắng trực tiếp giữa An và Bình trong mỗi cặp 2 lượt:</p>
<ul>
  <li>Trong mỗi chu kỳ 2 lượt, cơ hội thắng ngay của An là <code>${frac('1', '2')} = ${frac('2', '4')}</code>, còn cơ hội thắng ngay của Bình là <code>${frac('1', '4')}</code> — nghĩa là ở mọi chu kỳ An luôn có cơ hội thắng gấp đôi Bình (tỉ lệ <code>2 : 1</code>).</li>
  <li>Vì xác suất không ai tung ra Ngửa sau <code>n</code> lượt là <code>(${frac('1', '2')})<sup>n</sup></code> tiến nhanh về <code>0</code>, tổng xác suất thắng của hai bạn bằng <code>1</code>; chia <code>1</code> theo tỉ lệ <code>2 : 1</code> cho ngay An thắng <code>${frac('2', '3')}</code> và Bình thắng <code>${frac('1', '3')}</code> (khớp 100%!).</li>
</ul>
<p>Vậy xác suất để An giành chiến thắng là <b>2/3</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đặt mình vào góc nhìn của Bình để lập tỉ lệ đối xứng giữa hai người chơi):</b> Thay vì xét cả 2 lượt đầu, ta chỉ cần xét đúng <b>Lượt 1 duy nhất</b> của An để tìm mối liên hệ trực tiếp giữa xác suất thắng của An (<code>P<sub>An</sub></code>) và xác suất thắng của Bình (<code>P<sub>Bình</sub></code>):</p>
<ul>
  <li>Nếu Lượt 1 An tung ra Ngửa (xác suất <code>${frac('1', '2')}</code>): An thắng ngay lập tức, Bình thậm chí chưa được chạm tay vào đồng xu nên cơ hội của Bình ở nhánh này là <code>0</code>.</li>
  <li>Nếu Lượt 1 An tung ra Sấp (xác suất <code>${frac('1', '2')}</code>): Đồng xu được trao sang tay Bình! Ngay khoảnh khắc Bình cầm đồng xu chuẩn bị tung, Bình đóng vai trò <b>người tung đầu tiên</b> của trò chơi mới hoàn toàn giống hệt An lúc xuất phát, nên xác suất Bình thắng kể từ lúc đó đúng bằng <code>P<sub>An</sub></code>!</li>
</ul>
<p><b>Bước 2 (Kết hợp tỉ lệ P<sub>Bình</sub> = 1/2 P<sub>An</sub> với định luật tổng xác suất bằng 1):</b> Nhân xác suất An tung Sấp lượt đầu (<code>${frac('1', '2')}</code>) với cơ hội thắng khi cầm xu trước (<code>P<sub>An</sub></code>), đồng thời lưu ý xác suất hòa vô tận <code>(${frac('1', '2')})<sup>n</sup> → 0</code> nên chắc chắn có một người thắng (<code>P<sub>An</sub> + P<sub>Bình</sub> = 1</code>):</p>
<div class="math-block">P<sub>Bình</sub> = ${frac('1', '2')} × P<sub>An</sub> &nbsp;và&nbsp; P<sub>An</sub> + P<sub>Bình</sub> = 1 &nbsp;⇒&nbsp; P<sub>An</sub> + ${frac('1', '2')}P<sub>An</sub> = 1 &nbsp;⇔&nbsp; ${frac('3', '2')}P<sub>An</sub> = 1</div>
<ul>
  <li>Nhân cả hai vế của <code>${frac('3', '2')}P<sub>An</sub> = 1</code> với phân số nghịch đảo <code>${frac('2', '3')}</code>, ta thu được <code>P<sub>An</sub> = ${frac('2', '3')}</code> (và <code>P<sub>Bình</sub> = ${frac('1', '3')}</code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng thử 3 lượt thắng đầu của An (lượt 1, lượt 3, lượt 5): <code>${frac('1', '2')} + ${frac('1', '8')} + ${frac('1', '32')} = ${frac('16 + 4 + 1', '32')} = ${frac('21', '32')} = 0.65625</code>, tiến sát ngay giá trị <code>${frac('2', '3')} ≈ 0.6667</code>. Đáp số chính xác là <b>2/3</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 215 (L7 • CĐ 03): QUY LUẬT ĐA TẦNG & SONG ÁNH 3D (WATERLOO FRYER)
  // =========================================================================

  upgradeDetailedV26('215-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>331 viên</b> gạch lục giác. Ngoài <code>1</code> viên tâm ở Vòng 0, từ Vòng 1 đến Vòng 10 mỗi vòng thứ <code>k</code> có <code>6k</code> viên nên tổng số gạch là <code>1 + 6 × (1 + 2 + ... + 10) = 1 + 6 × 55 = 331</code> viên.`,
    answerCalcHtml: `Đặt thừa số chung <code>6</code> cho 10 vòng quanh tâm: <code>H(10) = 1 + 6 × ${frac('10 × 11', '2')} = 1 + 6 × 55 = 1 + 330 =</code> <b>331 viên</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng hiệu hai lập phương <code>(n + 1)<sup>3</sup> − n<sup>3</sup> = 3n(n + 1) + 1</code>: với <code>n = 2</code> cho <code>27 − 8 = 19</code> viên (khớp đề); với <code>n = 10</code> cho <code>1331 − 1000 = 331</code> viên.`,
    solutionHtml: `<p><b>Bước 1 (Kiểm tra quy luật từng vòng nhỏ và giải thích vì sao Vòng k có đúng 6k viên gạch):</b> Theo mô tả lát sàn đồng tâm từ trong ra ngoài: Vòng 0 ở chính giữa có <code>1</code> viên; Vòng 1 bao quanh có <code>6 = 6 × 1</code> viên (tổng <code>7</code> viên); Vòng 2 có <code>12 = 6 × 2</code> viên (tổng <code>19</code> viên). Ta giải thích tận gốc quy luật <code>6k</code> viên của Vòng thứ <code>k</code>:</p>
<ul>
  <li>Khi lát tới hết Vòng thứ <code>k</code> (<code>k ≥ 1</code>), viền ngoài cùng tạo thành một hình lục giác đều lớn gồm <code>6</code> cạnh bằng nhau, trên mỗi cạnh xếp thẳng hàng <code>k + 1</code> viên gạch.</li>
  <li>Nếu cộng đơn thuần <code>6 × (k + 1)</code> viên trên <code>6</code> cạnh thì <code>6</code> viên nằm đúng ở <code>6</code> đỉnh góc của lục giác bị đếm lặp <code>2</code> lần; trừ bỏ <code>6</code> lần trùng lặp ta thu được đúng <code>6(k + 1) − 6 = 6k</code> viên gạch ở Vòng <code>k</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Số gạch ở Vòng 0 là <code>1</code> viên, và ở mỗi Vòng thứ <code>k</code> (<code>1 ≤ k ≤ 10</code>) là <code>6k</code> viên.</p>
<p><b>Bước 2 (Thiết lập biểu thức tổng số viên gạch từ Vòng 0 đến Vòng 10 bằng nhân tử chung 6):</b> Gọi <code>H(10)</code> là tổng số viên gạch cần dùng để lát kín từ tâm Vòng 0 ra tới hết Vòng 10. Tách riêng <code>1</code> viên ở tâm và đặt thừa số chung <code>6</code> ra khỏi tổng của <code>10</code> vòng đồng tâm:</p>
<div class="math-block">H(10) = 1 + (6 × 1 + 6 × 2 + ... + 6 × 10) = 1 + 6 × (1 + 2 + 3 + ... + 10)</div>
<p>✅ <b>Chốt Bước 2:</b> Bài toán quy về tính tổng cấp số cộng tự nhiên liên tiếp <code>1 + 2 + ... + 10</code> rồi nhân <code>6</code> và cộng <code>1</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép tính số học không gộp bước):</b> Ta tính lần lượt từng thành phần trong biểu thức <code>H(10)</code>:</p>
<ul>
  <li><b>Tính tổng Gauss từ <code>1</code> đến <code>10</code>:</b> Ghép <code>5</code> cặp số cách đều hai đầu <code>(1 + 10) + (2 + 9) + (3 + 8) + (4 + 7) + (5 + 6)</code>, mỗi cặp đều bằng <code>11</code>, ta được <code>${frac('10 × 11', '2')} = 5 × 11 = 55</code>.</li>
  <li><b>Tính tổng số gạch của cả 10 vòng bao quanh tâm:</b> Nhân kết quả trên với <code>6</code> hướng đối xứng lục giác: <code>6 × 55 = 330</code> (viên gạch).</li>
  <li><b>Cộng trả lại viên gạch vàng ở Vòng 0 (Tâm):</b> <code>H(10) = 1 + 330 = 331</code> (viên gạch).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng số viên gạch lục giác từ Vòng 0 đến hết Vòng 10 là <code>331</code> viên.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Rút gọn công thức tổng quát cho <code>n</code> vòng là <code>H(n) = 1 + 6 × ${frac('n(n + 1)', '2')} = 1 + 3n(n + 1)</code>, ta thay thử vào cả ba mốc nhỏ đã cho sẵn trong đề gốc:</p>
<ul>
  <li>Với <code>n = 0</code> (chỉ có tâm): <code>H(0) = 1 + 3 × 0 × 1 = 1</code> viên (khớp Vòng 0!).</li>
  <li>Với <code>n = 1</code> (tới Vòng 1): <code>H(1) = 1 + 3 × 1 × 2 = 1 + 6 = 7</code> viên (khớp <code>7</code> viên!).</li>
  <li>Với <code>n = 2</code> (tới Vòng 2): <code>H(2) = 1 + 3 × 2 × 3 = 1 + 18 = 19</code> viên (khớp 100%!). Thay <code>n = 10</code> cho <code>1 + 3 × 10 × 11 = 331</code> viên.</li>
</ul>
<p>Vậy nghệ nhân cần dùng tất cả <b>331 viên</b> gạch lục giác.</p>`,
    sol1Html: `<p><b>Bước 1 (Biến đổi đại số phát hiện hằng đẳng thức hiệu hai số lập phương liên tiếp):</b> Từ công thức tổng <code>n</code> vòng tổ ong <code>H(n) = 1 + 3n(n + 1) = 3n<sup>2</sup> + 3n + 1</code>, ta đối chiếu với phép khai triển lập phương của tổng <code>(n + 1)<sup>3</sup></code> bằng phép nhân phân phối Lớp 7:</p>
<ul>
  <li>Ta tính <code>(n + 1)<sup>2</sup> = (n + 1)(n + 1) = n<sup>2</sup> + 2n + 1</code>.</li>
  <li>Nhân tiếp với <code>(n + 1)</code>: <code>(n + 1)<sup>3</sup> = (n + 1)(n<sup>2</sup> + 2n + 1) = n<sup>3</sup> + 3n<sup>2</sup> + 3n + 1</code>.</li>
  <li>Chuyển <code>n<sup>3</sup></code> sang vế trái, ta bắt gặp đẳng thức tuyệt đẹp: <code>(n + 1)<sup>3</sup> − n<sup>3</sup> = 3n<sup>2</sup> + 3n + 1 = H(n)</code>!</li>
</ul>
<p><b>Bước 2 (Giải thích trực quan hình học 3D "Vỏ khối lập phương" và tính H(10)):</b> Xét khối lập phương lớn kích thước <code>11 × 11 × 11</code> (gồm <code>11<sup>3</sup></code> khối đơn vị), rút bỏ khối con <code>10 × 10 × 10</code> (gồm <code>10<sup>3</sup></code> khối đơn vị) ở góc khuất phía sau. Lớp vỏ còn lại gồm <code>3</code> mặt vuông chụp lại ở một đỉnh góc; khi nhìn xiên dọc theo đường chéo chính của khối lập phương, mỗi khối đơn vị trên lớp vỏ hiện ra thành đúng <code>1</code> viên gạch lục giác đều của sàn tổ ong <code>10</code> vòng!</p>
<div class="math-block">H(10) = 11<sup>3</sup> − 10<sup>3</sup> = (11 × 11 × 11) − (10 × 10 × 10) = 1331 − 1000 = 331</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử nhanh song ánh 3D ở các mốc nhỏ: <code>H(0) = 1<sup>3</sup> − 0<sup>3</sup> = 1</code>, <code>H(1) = 2<sup>3</sup> − 1<sup>3</sup> = 8 − 1 = 7</code>, <code>H(2) = 3<sup>3</sup> − 2<sup>3</sup> = 27 − 8 = 19</code> — tất cả đều khớp 100% và cho cùng đáp số <b>331 viên</b> gạch.</p>`,
    sol2Html: `<p><b>Bước 1 (Chia sàn tổ ong quanh viên tâm thành 3 mảng Hình bình hành bằng hệt nhau):</b> Ta nhấc riêng <code>1</code> viên gạch màu vàng ở Vòng 0 (Tâm) ra ngoài. Phần còn lại từ Vòng 1 đến Vòng 10 là một vành lục giác đều có tính đối xứng quay góc <code>120°</code> hoàn hảo quanh tâm:</p>
<ul>
  <li>Từ tâm lục giác, kẻ <code>3</code> tia phân chia mặt phẳng thành <code>3</code> góc bằng nhau <code>120°</code> (tương tự ngôi sao 3 cánh chia đều mặt đồng hồ tại các hướng 12 giờ, 4 giờ và 8 giờ).</li>
  <li>Ba đường cắt này chia khít toàn bộ các viên gạch từ Vòng 1 đến Vòng 10 thành <b><code>3</code> mảng hình bình hành (ghép từ các viên lục giác) hoàn toàn bằng nhau</b> và không chồng lấn một viên nào!</li>
</ul>
<p><b>Bước 2 (Đếm kích thước Hàng × Cột của một mảng hình bình hành mà không cần cấp số cộng):</b> Quan sát riêng <code>1</code> trong <code>3</code> mảng hình bình hành đó: theo chiều tỏa ra từ Vòng 1 tới Vòng 10 có đúng <code>10</code> hàng gạch song song, còn trên mỗi hàng ngang lại xếp đều đặn đúng <code>10 + 1 = 11</code> viên gạch bằng nhau!</p>
<div class="math-block">Số gạch 1 mảng = 10 × 11 = 110 (viên) &nbsp;⇒&nbsp; H(10) = 1 + 3 × 110 = 1 + 330 = 331 (viên)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với trường hợp tổng quát <code>n</code> vòng, mỗi mảng hình bình hành có kích thước <code>n × (n + 1)</code> viên, nên cả sàn gồm <code>1 + 3n(n + 1)</code> viên — tái tạo chính xác công thức của Cách 1 mà chỉ dùng một phép nhân diện tích! Đáp số: <b>331 viên</b>.</p>`
  });

  upgradeDetailedV26('215-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>1000</b>. Phía trên Dòng 10 có <code>1 + 2 + ... + 9 = 45</code> số lẻ nên Dòng 10 gồm 10 số lẻ liên tiếp từ số lẻ thứ <code>46</code> (<code>91</code>) đến số lẻ thứ <code>55</code> (<code>109</code>); tổng của chúng bằng <code>(91 + 109) × 10 ÷ 2 = 1000 = 10<sup>3</sup></code>.`,
    answerCalcHtml: `Sau <code>45</code> số lẻ đầu của 9 dòng trên, Dòng 10 bắt đầu từ <code>2 × 46 − 1 = 91</code> đến <code>2 × 55 − 1 = 109</code>: <code>S<sub>10</sub> = ${frac('(91 + 109) × 10', '2')} =</code> <b>1000</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng hiệu tổng bình phương số lẻ: tổng <code>55</code> số lẻ đầu (10 dòng) là <code>55<sup>2</sup> = 3025</code>, trừ tổng <code>45</code> số lẻ đầu (9 dòng) là <code>45<sup>2</sup> = 2025</code> được <code>3025 − 2025 = 1000</code>.`,
    solutionHtml: `<p><b>Bước 1 (Đếm tổng số lượng số lẻ đã viết ở 9 dòng phía trên để định vị chỉ số Dòng 10):</b> Trên tháp số lẻ, các số nguyên dương lẻ <code>1, 3, 5, 7, ...</code> được xếp nối tiếp nhau không bỏ sót số nào, trong đó Dòng 1 chứa <code>1</code> số, Dòng 2 chứa <code>2</code> số, ..., Dòng 9 chứa <code>9</code> số:</p>
<ul>
  <li>Tổng số lượng các số lẻ đã dùng hết ở cả <code>9</code> dòng phía trên Dòng 10 là: <code>1 + 2 + 3 + ... + 9 = ${frac('9 × 10', '2')} = 45</code> (số lẻ đầu tiên).</li>
  <li>Vì Dòng thứ 10 có đúng <code>10</code> số lẻ đứng tiếp ngay sau số lẻ thứ <code>45</code>, nên Dòng 10 bắt đầu tại <b>số lẻ thứ <code>45 + 1 = 46</code></b> và kết thúc tại <b>số lẻ thứ <code>45 + 10 = 55</code></b> của dãy số lẻ tự nhiên!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mười số trên Dòng 10 là các số lẻ có số thứ tự từ <code>K = 46</code> đến <code>K = 55</code>.</p>
<p><b>Bước 2 (Tìm giá trị số đầu – số cuối của Dòng 10 và lập công thức tổng cấp số cộng):</b> Trong dãy số nguyên dương lẻ <code>1, 3, 5, ...</code>, số lẻ đứng ở vị trí thứ <code>K</code> luôn được tính bằng công thức <code>a<sub>K</sub> = 2K − 1</code> (thử <code>K = 1 ⇒ 1</code>; <code>K = 2 ⇒ 3</code>; <code>K = 3 ⇒ 5</code>):</p>
<ul>
  <li><b>Số hạng đầu tiên bên trái của Dòng 10 (ứng với <code>K = 46</code>):</b> <code>a<sub>46</sub> = 2 × 46 − 1 = 92 − 1 = 91</code>.</li>
  <li><b>Số hạng cuối cùng bên phải của Dòng 10 (ứng với <code>K = 55</code>):</b> <code>a<sub>55</sub> = 2 × 55 − 1 = 110 − 1 = 109</code>.</li>
</ul>
<div class="math-block">S<sub>10</sub> = 91 + 93 + 95 + ... + 107 + 109 = ${frac('(91 + 109) × 10', '2')}</div>
<p>✅ <b>Chốt Bước 2:</b> Dòng 10 là dãy <code>10</code> số lẻ cách đều <code>2</code> đơn vị từ <code>91</code> đến <code>109</code>.</p>
<p><b>Bước 3 (Thực hiện phép tính chi tiết và chứng minh định lý tổng quát S<sub>n</sub> = n<sup>3</sup>):</b> Ta hoàn tất phép tính số học cho Dòng 10 và mở rộng tầm nhìn tổng quát chuẩn tự luận Fryer:</p>
<ul>
  <li><b>Tổng mỗi cặp đối xứng đầu – cuối trên Dòng 10:</b> <code>91 + 109 = 200</code>.</li>
  <li><b>Nhân với số cặp <code>10 ÷ 2 = 5</code> cặp:</b> <code>S<sub>10</sub> = 200 × 5 = 1000</code> (chính xác bằng <code>10<sup>3</sup></code>!).</li>
  <li><b>Bản chất tổng quát ở Dòng thứ <code>n</code>:</b> Phía trên có <code>${frac('n(n − 1)', '2')}</code> số lẻ, nên số đầu Dòng <code>n</code> là <code>n<sup>2</sup> − n + 1</code> và số cuối là <code>n<sup>2</sup> + n − 1</code>; trung bình cộng hai đầu đúng bằng <code>n<sup>2</sup></code>, nhân với <code>n</code> số hạng luôn cho <code>S<sub>n</sub> = n × n<sup>2</sup> = n<sup>3</sup></code>!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng tất cả <code>10</code> số lẻ trên Dòng thứ 10 bằng <code>1000</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cả hai cách trực tiếp nhất:</p>
<ul>
  <li><b>Kiểm tra quy luật <code>n<sup>3</sup></code> trên 4 dòng mẫu của đề bài:</b> Dòng 1 bằng <code>1 = 1<sup>3</sup></code>; Dòng 2 bằng <code>3 + 5 = 8 = 2<sup>3</sup></code>; Dòng 3 bằng <code>7 + 9 + 11 = 27 = 3<sup>3</sup></code>; Dòng 4 bằng <code>13 + 15 + 17 + 19 = 64 = 4<sup>3</sup></code>!</li>
  <li><b>Cộng tay cả 10 số trên Dòng 10:</b> <code>(91 + 109) + (93 + 107) + (95 + 105) + (97 + 103) + (99 + 101) = 200 × 5 = 1000</code> (khớp 100%!).</li>
</ul>
<p>Vậy tổng các số trên Dòng thứ 10 là <b>1000</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Áp dụng định lý kinh điển "Tổng của K số lẻ nguyên dương đầu tiên luôn bằng K<sup>2</sup>"):</b> Không cần tìm số hạng đầu <code>91</code> hay số hạng cuối <code>109</code>, ta sử dụng tính chất hình học xếp gạch vuông chữ L: <code>1 = 1<sup>2</sup></code>, <code>1 + 3 = 4 = 2<sup>2</sup></code>, <code>1 + 3 + 5 = 9 = 3<sup>2</sup></code>, tổng quát tổng của <code>K</code> số lẻ đầu tiên luôn bằng <code>K<sup>2</sup></code>:</p>
<ul>
  <li>Tính từ đỉnh tháp (Dòng 1) xuống hết <b>Dòng 10</b> có tất cả: <code>K<sub>10</sub> = 1 + 2 + ... + 10 = ${frac('10 × 11', '2')} = 55</code> số lẻ đầu tiên.</li>
  <li>Tính từ đỉnh tháp (Dòng 1) xuống hết <b>Dòng 9</b> có tất cả: <code>K<sub>9</sub> = 1 + 2 + ... + 9 = ${frac('9 × 10', '2')} = 45</code> số lẻ đầu tiên.</li>
</ul>
<p><b>Bước 2 (Lấy tổng 10 dòng đầu trừ đi tổng 9 dòng đầu bằng hiệu hai bình phương):</b> Tổng riêng của Dòng 10 chính là hiệu giữa tổng của <code>55</code> số lẻ đầu tiên và tổng của <code>45</code> số lẻ đầu tiên:</p>
<div class="math-block">S<sub>10</sub> = 55<sup>2</sup> − 45<sup>2</sup> = (55 − 45) × (55 + 45) = 10 × 100 = 1000</div>
<ul>
  <li>Ta cũng có thể tính thẳng từng bình phương để đối chiếu: <code>55<sup>2</sup> = 3025</code> và <code>45<sup>2</sup> = 2025</code>, trừ nhau được <code>3025 − 2025 = 1000</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách giải này còn chứng minh tức thì một hệ quả nổi tiếng khác: tổng các dòng từ Dòng 1 đến Dòng 10 là <code>1<sup>3</sup> + 2<sup>3</sup> + ... + 10<sup>3</sup> = 55<sup>2</sup> = 3025</code>! Đáp số Dòng 10 chắc chắn là <b>1000</b>.</p>`
  });

  upgradeDetailedV26('215-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>3025</b>. Đặt thừa số chung <code>i</code> trên từng Hàng <code>i</code> được tổng Hàng <code>i</code> bằng <code>i × (1 + 2 + ... + 10) = 55i</code>; cộng tiếp cả 10 hàng và đặt thừa số chung <code>55</code> lần thứ hai được tổng toàn bảng là <code>55 × 55 = 55<sup>2</sup> = 3025</code>.`,
    answerCalcHtml: `Phân tích nhân tử chung hai tầng theo hàng và cột: <code>S = (1 + 2 + ... + 10) × (1 + 2 + ... + 10) = (${frac('10 × 11', '2')})<sup>2</sup> = 55<sup>2</sup> =</code> <b>3025</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng 10 lớp viền chữ L ngược của bảng nhân: viền thứ <code>k</code> có tổng <code>k<sup>3</sup></code>, nên tổng 100 ô bằng <code>1<sup>3</sup> + 2<sup>3</sup> + ... + 10<sup>3</sup> = 55<sup>2</sup> = 3025</code>.`,
    solutionHtml: `<p><b>Bước 1 (Tính tổng riêng của một hàng ngang thứ i bất kỳ bằng tính chất phân phối):</b> Bảng cửu chương mở rộng <code>10 × 10</code> có <code>100</code> ô, nhưng các số trong bảng không hề hỗn loạn mà mang cấu trúc tích rất chặt chẽ. Ta xét riêng một <b>Hàng ngang thứ <code>i</code></b> cố định (với <code>i</code> là một số từ <code>1</code> đến <code>10</code>):</p>
<ul>
  <li>Mười ô nằm từ Cột <code>1</code> đến Cột <code>10</code> trên Hàng <code>i</code> lần lượt mang giá trị: <code>i × 1, i × 2, i × 3, ..., i × 10</code>.</li>
  <li>Đặt thừa số chung <code>i</code> ra ngoài dấu ngoặc, tổng của riêng Hàng <code>i</code> (ký hiệu là <code>H<sub>i</sub></code>) bằng: <code>H<sub>i</sub> = i × (1 + 2 + 3 + ... + 10)</code>.</li>
  <li>Vì tổng Gauss từ <code>1</code> đến <code>10</code> bằng <code>${frac('10 × 11', '2')} = 55</code>, nên tổng của Hàng thứ <code>i</code> luôn gọn đẹp là <code>H<sub>i</sub> = 55 × i</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tổng các số trên Hàng <code>1</code> là <code>55 × 1</code>, Hàng <code>2</code> là <code>55 × 2</code>, ..., và Hàng <code>10</code> là <code>55 × 10</code>.</p>
<p><b>Bước 2 (Gom tổng cả 10 hàng ngang bằng cách đặt thừa số chung 55 lần thứ hai):</b> Tổng toàn bộ <code>100</code> ô số trong bảng (ký hiệu là <code>S</code>) bằng tổng của cả <code>10</code> hàng ngang từ <code>H<sub>1</sub></code> đến <code>H<sub>10</sub></code>. Lúc này cả <code>10</code> hàng lại có chung thừa số <code>55</code>:</p>
<div class="math-block">S = H<sub>1</sub> + H<sub>2</sub> + ... + H<sub>10</sub> = 55 × 1 + 55 × 2 + ... + 55 × 10 = 55 × (1 + 2 + ... + 10) = 55<sup>2</sup></div>
<p>✅ <b>Chốt Bước 2:</b> Tổng của toàn bộ <code>100</code> tích <code>i × j</code> trong bảng <code>10 × 10</code> rút gọn thành một bình phương duy nhất là <code>S = 55<sup>2</sup></code>.</p>
<p><b>Bước 3 (Thực hiện phép tính bình phương 55 × 55 tuần tự không nhầm lẫn):</b> Ta tính tích <code>55 × 55</code> chi tiết từng bước và kiểm tra bằng quy tắc bình phương số tận cùng là <code>5</code>:</p>
<ul>
  <li><b>Tách theo phép nhân phân phối:</b> <code>55 × 55 = 55 × (50 + 5) = 55 × 50 + 55 × 5</code>.</li>
  <li><b>Tính từng tích thành phần:</b> Ta có <code>55 × 5 = 275</code> nên <code>55 × 50 = 2750</code>.</li>
  <li><b>Cộng hai kết quả lại:</b> <code>S = 2750 + 275 = 3025</code>. (Đúng quy tắc nhẩm <code>(10a + 5)<sup>2</sup> = 100a(a + 1) + 25</code>: lấy <code>5 × 6 = 30</code> ghép đuôi <code>25</code> thành <code>3025</code>!).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Giá trị chính xác của tổng <code>100</code> ô số trong bảng nhân <code>10 × 10</code> là <code>3025</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng mô hình <b>Diện tích Hình vuông lớn cạnh 55 đơn vị</b> và thử trên bảng nhỏ <code>2 × 2</code>, <code>3 × 3</code>:</p>
<ul>
  <li>Trên bảng nhỏ <code>2 × 2</code>: <code>(1 × 1 + 1 × 2) + (2 × 1 + 2 × 2) = 1 + 2 + 2 + 4 = 9 = (1 + 2)<sup>2</sup></code> (khớp!). Trên bảng <code>3 × 3</code>: tổng các hàng <code>6 + 12 + 18 = 36 = (1 + 2 + 3)<sup>2</sup></code> (khớp!).</li>
  <li>Về mặt hình học, chia mỗi cạnh của hình vuông cạnh <code>1 + 2 + ... + 10 = 55</code> thành <code>10</code> đoạn dài <code>1, 2, ..., 10</code> sẽ cắt hình vuông diện tích <code>55<sup>2</sup> = 3025</code> thành đúng <code>100</code> hình chữ nhật con có diện tích <code>i × j</code>!</li>
</ul>
<p>Vậy tổng của tất cả <code>100</code> con số trong bảng là <b>3025</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Bóc bảng 10 × 10 theo 10 lớp viền chữ L ngược từ góc trên – trái):</b> Thay vì cộng theo từng hàng ngang, ta phân hoạch <code>100</code> ô của bảng thành <code>10</code> lớp viền hình chữ L ngược đánh số <code>k = 1, 2, ..., 10</code>, trong đó Viền thứ <code>k</code> gồm các ô có chỉ số lớn hơn giữa hàng và cột đúng bằng <code>k</code>:</p>
<ul>
  <li><b>Cánh ngang dưới của Viền <code>k</code> (các ô <code>(k, 1), (k, 2), ..., (k, k − 1)</code>):</b> Có tổng bằng <code>k × (1 + 2 + ... + (k − 1)) = k × ${frac('(k − 1)k', '2')}</code>.</li>
  <li><b>Cánh dọc phải của Viền <code>k</code> (các ô <code>(1, k), (2, k), ..., (k − 1, k)</code>):</b> Đối xứng hoàn toàn với cánh ngang nên cũng có tổng bằng <code>k × ${frac('(k − 1)k', '2')}</code>.</li>
  <li><b>Ô góc chéo của Viền <code>k</code> (ô <code>(k, k)</code>):</b> Mang giá trị <code>k × k = k<sup>2</sup></code>.</li>
</ul>
<p><b>Bước 2 (Chứng minh tổng Viền thứ k luôn bằng k<sup>3</sup> và cộng dồn 10 viền):</b> Cộng hai cánh với ô góc chéo của Viền thứ <code>k</code>, ta bắt gặp phép rút gọn kỳ diệu:</p>
<div class="math-block">V<sub>k</sub> = 2 × k × ${frac('(k − 1)k', '2')} + k<sup>2</sup> = k<sup>2</sup>(k − 1) + k<sup>2</sup> = (k<sup>3</sup> − k<sup>2</sup>) + k<sup>2</sup> = k<sup>3</sup></div>
<ul>
  <li>Do đó tổng <code>100</code> ô của bảng chính là tổng của <code>10</code> viền: <code>S = 1<sup>3</sup> + 2<sup>3</sup> + 3<sup>3</sup> + ... + 10<sup>3</sup></code>.</li>
  <li>Theo kết quả tháp số lẻ ở Đề 2, tổng <code>10</code> dòng đầu của tháp lẻ bằng tổng của <code>1 + 2 + ... + 10 = 55</code> số lẻ đầu tiên, tức bằng <code>55<sup>2</sup> = 3025</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thử trực tiếp 3 viền đầu: Viền 1 là <code>1 = 1<sup>3</sup></code>; Viền 2 là <code>2 + 2 + 4 = 8 = 2<sup>3</sup></code>; Viền 3 là <code>(3 + 6) + (3 + 6) + 9 = 27 = 3<sup>3</sup></code>; tổng 3 viền đầu <code>1 + 8 + 27 = 36 = 6<sup>2</sup></code>. Với 10 viền, đáp số chắc chắn là <b>3025</b>.</p>`
  });

  upgradeDetailedV26('215-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>108 que diêm</b>. Chia toàn bộ các que diêm của tháp lưới tam giác đều <code>8</code> tầng theo <code>3</code> phương song song với <code>3</code> cạnh lớn: mỗi phương có đúng <code>1 + 2 + ... + 8 = 36</code> que diêm, nên tổng cả <code>3</code> phương cần <code>3 × 36 = 108</code> que diêm.`,
    answerCalcHtml: `Đếm theo 3 hướng cạnh song song đối xứng <code>120°</code>: mỗi hướng có <code>${frac('8 × 9', '2')} = 36</code> que <code>⇒</code> Tổng số que diêm là <code>3 × 36 =</code> <b>108 que diêm</b>.`,
    answerVerifyHtml: `Kiểm chứng công thức <code>Q(n) = ${frac('3n(n + 1)', '2')}</code> tại các mốc đề cho: <code>n = 1</code> ra <code>3</code> que, <code>n = 2</code> ra <code>9</code> que, <code>n = 3</code> ra <code>18</code> que; tại <code>n = 8</code> ra đúng <code>108</code> que.`,
    solutionHtml: `<p><b>Bước 1 (Phân loại toàn bộ que diêm vào 3 nhóm rời nhau theo phương đặt que):</b> Nếu đếm trực tiếp từng tam giác nhỏ rồi cố trừ đi các que diêm dùng chung ở giữa, ta rất dễ nhầm giữa que biên và que nội bộ. Thay vào đó, hãy quan sát <b>hướng nghiêng</b> của mỗi que diêm đơn vị trên tháp tam giác đều lớn cạnh <code>8</code>:</p>
<ul>
  <li><b>Nhóm 1 (Các que diêm nằm ngang):</b> Song song với cạnh đáy dưới cùng của tháp lớn.</li>
  <li><b>Nhóm 2 (Các que diêm xiên theo sườn trái):</b> Song song với cạnh bên trái của tháp lớn (nghiêng góc <code>60°</code>).</li>
  <li><b>Nhóm 3 (Các que diêm xiên theo sườn phải):</b> Song song với cạnh bên phải của tháp lớn (nghiêng góc <code>120°</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mỗi que diêm trong tháp thuộc về đúng <code>1</code> trong <code>3</code> nhóm phương hướng (không sót que nào và không que nào bị đếm hai lần).</p>
<p><b>Bước 2 (Đếm chính xác Nhóm que nằm ngang và dùng phép quay đối xứng 120°):</b> Ta đếm riêng Nhóm 1 (các que nằm ngang) từ đỉnh tháp xuống đáy tháp <code>8</code> tầng:</p>
<ul>
  <li>Đáy của Tầng 1 (trên cùng) là <code>1</code> đoạn ngang dài <code>1</code> que diêm; đáy của Tầng 2 dài <code>2</code> que diêm; đáy của Tầng 3 dài <code>3</code> que diêm; cứ đều đặn như vậy cho tới đáy dưới cùng của Tầng 8 dài đúng <code>8</code> que diêm!</li>
  <li>Mặt khác, nếu ta xoay toàn bộ tháp tam giác đều một góc <code>120°</code> quanh tâm của nó, tháp trùng khít lên chính nó nhưng Nhóm que Ngang biến thành Nhóm Xiên trái, và Nhóm Xiên trái biến thành Nhóm Xiên phải ⇒ Ba nhóm bắt buộc có số lượng que <b>bằng hệt nhau</b>!</li>
</ul>
<div class="math-block">Q<sub>ngang</sub> = 1 + 2 + 3 + ... + 8 = ${frac('8 × 9', '2')} &nbsp;⇒&nbsp; Q<sub>tổng</sub> = 3 × Q<sub>ngang</sub> = 3 × ${frac('8 × 9', '2')}</div>
<p>✅ <b>Chốt Bước 2:</b> Tổng số que diêm của cả tháp gấp đúng <code>3</code> lần tổng số que nằm ngang <code>1 + 2 + ... + 8</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép tính số học không bỏ bước):</b> Ta tính lần lượt giá trị của <code>Q<sub>ngang</sub></code> và <code>Q<sub>tổng</sub></code>:</p>
<ul>
  <li><b>Tính tổng số que nằm ngang từ Tầng 1 đến Tầng 8:</b> Ghép <code>4</code> cặp đầu – cuối <code>(1 + 8) + (2 + 7) + (3 + 6) + (4 + 5)</code>, mỗi cặp bằng <code>9</code>, được <code>Q<sub>ngang</sub> = ${frac('8 × 9', '2')} = 4 × 9 = 36</code> (que diêm).</li>
  <li><b>Suy ra số que của hai nhóm xiên:</b> Nhờ đối xứng quay, <code>Q<sub>xiên trái</sub> = 36</code> que và <code>Q<sub>xiên phải</sub> = 36</code> que.</li>
  <li><b>Tính tổng số que diêm toàn tháp:</b> <code>Q<sub>tổng</sub> = 3 × 36 = 108</code> (que diêm).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tháp lưới tam giác đều <code>8</code> tầng cần chính xác <code>108</code> que diêm.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với tháp <code>n</code> tầng tổng quát, công thức vừa chứng minh là <code>Q(n) = ${frac('3n(n + 1)', '2')}</code>. Ta thay thử trực tiếp vào cả ba số liệu mẫu đề bài đã cho sẵn để đối chứng:</p>
<ul>
  <li>Tại <code>n = 1</code> tầng: <code>Q(1) = 3 × 1 × 2 ÷ 2 = 3</code> que diêm (khớp đề gốc!).</li>
  <li>Tại <code>n = 2</code> tầng: <code>Q(2) = 3 × 2 × 3 ÷ 2 = 9</code> que diêm (khớp đề gốc!).</li>
  <li>Tại <code>n = 3</code> tầng: <code>Q(3) = 3 × 3 × 4 ÷ 2 = 18</code> que diêm (khớp 100%!). Thay <code>n = 8</code> chắc chắn thu được <code>108</code> que diêm.</li>
</ul>
<p>Vậy cần tất cả <b>108 que diêm</b> để xếp hoàn chỉnh tháp lưới 8 tầng.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Phân chia tháp thành các "Tam giác đơn vị mũi hướng lên" không chung cạnh):</b> Quan sát kỹ các ô tam giác nhỏ cạnh <code>1</code> bên trong mỗi tầng của tháp, ta thấy chúng gồm hai loại xen kẽ nhau: <i>tam giác xuôi</i> (mũi nhọn hướng lên trên) và <i>tam giác ngược</i> (mũi nhọn chúc xuống dưới):</p>
<ul>
  <li>Ở Tầng 1 có <code>1</code> tam giác xuôi; Tầng 2 có <code>2</code> tam giác xuôi (xen giữa là <code>1</code> tam giác ngược); Tầng 3 có <code>3</code> tam giác xuôi (xen giữa là <code>2</code> tam giác ngược); ...; Tầng thứ <code>k</code> có đúng <code>k</code> tam giác xuôi.</li>
  <li>Nhận xét then chốt: <b>hai tam giác xuôi bất kỳ chỉ chạm nhau tại điểm đỉnh, tuyệt đối không bao giờ dùng chung que diêm nào!</b> Hơn nữa, khi ta dùng <code>3</code> que diêm để dựng xong mỗi tam giác xuôi, toàn bộ <code>3</code> cạnh của mọi tam giác ngược ở khe giữa đã tự động được tạo thành từ đáy và cạnh bên của các tam giác xuôi bao quanh mà không tốn thêm một que diêm nào!</li>
</ul>
<p><b>Bước 2 (Đếm tổng số tam giác xuôi trong 8 tầng và nhân 3 que cho mỗi tam giác):</b> Mỗi que diêm trong toàn tháp thuộc quyền sở hữu độc quyền của đúng <code>1</code> tam giác xuôi (gồm <code>3</code> que cho mỗi tam giác xuôi):</p>
<div class="math-block">Số tam giác xuôi = 1 + 2 + ... + 8 = ${frac('8 × 9', '2')} = 36 &nbsp;⇒&nbsp; Số que diêm = 36 × 3 = 108</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra thêm bằng cách đếm tổng cạnh của cả <code>8<sup>2</sup> = 64</code> tam giác nhỏ (gồm <code>36</code> xuôi + <code>28</code> ngược): tổng số cạnh là <code>64 × 3 = 192</code> cạnh; trừ đi <code>3 × 8 = 24</code> que nằm trên biên ngoài của tháp lớn thì còn <code>192 − 24 = 168</code> cạnh nằm bên trong (mỗi que bên trong được 2 tam giác dùng chung nên có <code>168 ÷ 2 = 84</code> que trong); cộng lại <code>24 + 84 = 108</code> que! Ba cách đếm đều hội tụ về <b>108 que diêm</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 207 (L7 • CĐ 04): HÌNH HỌC BÙ TRỪ & TỰ ĐỒNG DẠNG
  // =========================================================================

  upgradeDetailedV26('207-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>5 ft</b> (hay <b>h = 5</b>). Mỗi ngọn núi vuông cân có diện tích bằng bình phương chiều cao (<code>64</code> và <code>144</code>), còn phần chồng lấn cao <code>h</code> có diện tích <code>h<sup>2</sup></code>; từ <code>64 + 144 − h<sup>2</sup> = 183</code> suy ra <code>h<sup>2</sup> = 25</code> nên <code>h = 5</code>.`,
    answerCalcHtml: `Áp dụng bù trừ diện tích hai tam giác vuông cân: <code>8<sup>2</sup> + 12<sup>2</sup> − h<sup>2</sup> = 183</code> <code>⇒ 64 + 144 − h<sup>2</sup> = 183</code> <code>⇒ h<sup>2</sup> = 208 − 183 = 25</code> <code>⇒ h =</code> <b>5 ft</b>.`,
    answerVerifyHtml: `Thử lại với <code>h = 5 ft</code> (thỏa mãn <code>0 &lt; 5 &lt; 8 &lt; 12</code>): diện tích tổng bức tranh kính là <code>64 + 144 − 5<sup>2</sup> = 208 − 25 = 183 ft<sup>2</sup></code> khớp tuyệt đối đề bài.`,
    solutionHtml: `<p><b>Bước 1 (Chứng minh công thức vàng S = H<sup>2</sup> cho mọi ngọn núi vuông cân góc sườn 45°):</b> Xét một ngọn núi bất kỳ có góc ở đỉnh bằng <code>90°</code>, hai sườn núi dốc góc <code>45°</code> so với đường chân trời nằm ngang và có độ cao đỉnh là <code>H</code> (<code>ft</code>). Hạ đường cao vuông góc từ đỉnh núi xuống mặt đất (độ dài <code>H</code>):</p>
<ul>
  <li>Đường cao chia ngọn núi thành <code>2</code> tam giác vuông nhỏ ở bên trái và bên phải.</li>
  <li>Trong mỗi tam giác vuông nhỏ, góc ở chân đường cao là <code>90°</code> và góc nghiêng ở chân sườn núi là <code>45°</code>, nên góc nhọn còn lại trên đỉnh bằng <code>180° − 90° − 45° = 45°</code>.</li>
  <li>Vì hai góc nhọn cùng bằng <code>45°</code> nên mỗi nửa là một tam giác vuông cân có cạnh đáy dưới đất dài đúng bằng chiều cao <code>H</code>! Suy ra toàn bộ ngọn núi có cạnh đáy dài <code>H + H = 2H</code> và diện tích là <code>S = ${frac('1', '2')} × (2H) × H = H<sup>2</sup></code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mọi tam giác vuông cân có sườn nghiêng <code>45°</code> và đỉnh cao <code>H</code> luôn có diện tích đúng bằng <code>H<sup>2</sup></code>.</p>
<p><b>Bước 2 (Chứng minh miền chồng lấn dưới thung lũng cũng là một "ngọn núi thu nhỏ" diện tích h<sup>2</sup>):</b> Quan sát phần hai tấm kính ngọn núi đè chồng lên nhau ở khoảng giữa:</p>
<ul>
  <li>Cạnh bên trái của phần chồng lấn là sườn phải của núi thứ nhất (nghiêng góc <code>45°</code> với mặt đất); cạnh bên phải là sườn trái của núi thứ hai (cũng nghiêng góc <code>45°</code> với mặt đất); cạnh dưới là đường chân trời nằm ngang.</li>
  <li>Tam giác chồng lấn này có hai góc ở đáy đều bằng <code>45°</code>, nên góc tại đỉnh giao nhau (thung lũng cao <code>h ft</code>) bằng <code>180° − 45° − 45° = 90°</code>! Nó đồng dạng y hệt hai ngọn núi lớn với chiều cao <code>h</code>, nên có diện tích <code>S<sub>giao</sub> = h<sup>2</sup></code>.</li>
</ul>
<div class="math-block">S<sub>tranh</sub> = S<sub>1</sub> + S<sub>2</sub> − S<sub>giao</sub> &nbsp;⇔&nbsp; 8<sup>2</sup> + 12<sup>2</sup> − h<sup>2</sup> = 183</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình bù trừ diện tích bức tranh kính là <code>8<sup>2</sup> + 12<sup>2</sup> − h<sup>2</sup> = 183</code>.</p>
<p><b>Bước 3 (Biến đổi đại số tuần tự từng dòng để tìm độ cao thung lũng h):</b> Ta tính tường minh từng bình phương và giải phương trình tìm <code>h</code>:</p>
<ul>
  <li><b>Tính diện tích riêng của hai ngọn núi:</b> Núi thứ nhất cao <code>8 ft</code> có diện tích <code>S<sub>1</sub> = 8 × 8 = 64</code> (<code>ft<sup>2</sup></code>); núi thứ hai cao <code>12 ft</code> có diện tích <code>S<sub>2</sub> = 12 × 12 = 144</code> (<code>ft<sup>2</sup></code>).</li>
  <li><b>Cộng tổng diện tích hai núi chưa trừ chồng lấn:</b> <code>64 + 144 = 208</code> (<code>ft<sup>2</sup></code>), phương trình trở thành <code>208 − h<sup>2</sup> = 183</code>.</li>
  <li><b>Tìm bình phương chiều cao phần giao:</b> Chuyển vế ta có <code>h<sup>2</sup> = 208 − 183 = 25</code>.</li>
  <li><b>Khai căn với điều kiện độ cao dương (<code>h &gt; 0</code>):</b> Vì <code>5 × 5 = 25</code> nên <code>h = 5</code> (<code>ft</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Độ cao điểm giao nhau ở thung lũng là <code>h = 5 ft</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm tra tính hợp lệ hình học và tổng diện tích các miền không chồng lấn:</p>
<ul>
  <li>Vì <code>h = 5 ft</code> nhỏ hơn hẳn cả <code>8 ft</code> và <code>12 ft</code> nên hai đỉnh núi thực sự nhô cao rõ rệt hai bên thung lũng (đáy chồng lấn dài <code>2h = 10 ft</code> nhỏ hơn đáy núi nhỏ <code>16 ft</code>).</li>
  <li>Phần riêng chỉ thuộc núi 1 rộng <code>64 − 25 = 39 ft<sup>2</sup></code>, phần riêng chỉ thuộc núi 2 rộng <code>144 − 25 = 119 ft<sup>2</sup></code>, cộng với phần chung <code>25 ft<sup>2</sup></code> cho tổng <code>39 + 119 + 25 = 183 ft<sup>2</sup></code> (khớp 100%!).</li>
</ul>
<p>Vậy giá trị độ cao cần tìm là <b>h = 5</b> (hay <b>5 ft</b>).</p>`,
    sol1Html: `<p><b>Bước 1 (Gắn trục tọa độ dọc đường chân trời và viết phương trình hai sườn núi giao nhau):</b> Đặt trục hoành <code>Ox</code> trùng với đường chân trời nằm ngang, trục tung <code>Oy</code> hướng thẳng đứng lên trên, và chọn gốc <code>O(0, 0)</code> tại chân bên trái của ngọn núi thứ nhất (cao <code>8 ft</code>, đáy rộng <code>2 × 8 = 16 ft</code> từ <code>x = 0</code> đến <code>x = 16</code>):</p>
<ul>
  <li>Sườn bên phải của núi thứ nhất đi xuống góc <code>45°</code> từ đỉnh <code>(8, 8)</code> tới chân phải <code>(16, 0)</code> nên tại mọi hoành độ <code>x</code> trên sườn này, độ cao là <code>y = 16 − x</code>.</li>
  <li>Gọi <code>a</code> là hoành độ chân bên trái của ngọn núi thứ hai (cao <code>12 ft</code>, đáy rộng <code>24 ft</code>, với <code>0 &lt; a &lt; 16</code>). Sườn bên trái của núi thứ hai đi lên góc <code>45°</code> từ <code>(a, 0)</code> nên có phương trình độ cao là <code>y = x − a</code>.</li>
</ul>
<p><b>Bước 2 (Tìm độ rộng đoạn đáy chồng lấn (16 − a) theo độ cao giao điểm h và lập phương trình):</b> Tại điểm giao thung lũng có độ cao <code>y = h</code>, hoành độ <code>x</code> thỏa mãn đồng thời cả hai sườn <code>16 − x = h</code> và <code>x − a = h</code>. Cộng vế theo vế để khử <code>x</code>:</p>
<div class="math-block">(16 − x) + (x − a) = h + h &nbsp;⇒&nbsp; 16 − a = 2h &nbsp;⇒&nbsp; S<sub>giao</sub> = ${frac('1', '2')} × (2h) × h = h<sup>2</sup></div>
<ul>
  <li>Thay vào công thức bù trừ diện tích hai tam giác: <code>${frac('1', '2')} × 16 × 8 + ${frac('1', '2')} × 24 × 12 − h<sup>2</sup> = 183 ⇔ 64 + 144 − h<sup>2</sup> = 183</code>.</li>
  <li>Giải được <code>h<sup>2</sup> = 208 − 183 = 25 ⇒ h = 5</code> (<code>ft</code>), đồng thời xác định luôn chân trái núi thứ hai đặt tại <code>a = 16 − 2 × 5 = 6 ft</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Với <code>a = 6</code>, giao điểm nằm tại hoành độ <code>x = a + h = 6 + 5 = 11</code>; thay <code>x = 11</code> vào sườn phải núi 1 được <code>y = 16 − 11 = 5</code>, thay vào sườn trái núi 2 được <code>y = 11 − 6 = 5</code> (hai sườn cắt nhau chuẩn xác tại độ cao <b>5 ft</b>).</p>`,
    sol2Html: `<p><b>Bước 1 (Lấy đối xứng toàn bộ bức tranh qua đường chân trời để biến tam giác thành Hình vuông):</b> Hãy tưởng tượng đường chân trời là mặt hồ phẳng lặng phản chiếu bức tranh kính xuống dưới mặt nước! Khi ghép mỗi tam giác vuông cân với ảnh đối xứng của nó qua cạnh huyền nằm ngang:</p>
<ul>
  <li>Ngọn núi thứ nhất (góc đỉnh <code>90°</code>, cạnh đáy ngang là đường chéo dài <code>2 × 8 = 16 ft</code>) ghép với bóng dưới nước tạo thành một <b>hình vuông đặt nghiêng</b> có hai đường chéo vuông góc cùng dài <code>16 ft</code>, diện tích bằng <code>${frac('16 × 16', '2')} = 128</code> (<code>ft<sup>2</sup></code>).</li>
  <li>Ngọn núi thứ hai (đường chéo ngang dài <code>2 × 12 = 24 ft</code>) ghép với bóng của nó tạo thành hình vuông đặt nghiêng có diện tích <code>${frac('24 × 24', '2')} = 288</code> (<code>ft<sup>2</sup></code>).</li>
  <li>Miền giao nhau cao <code>h</code> (đường chéo ngang dài <code>2h</code>) ghép với bóng của nó cũng tạo thành hình vuông đặt nghiêng có diện tích <code>${frac('(2h) × (2h)', '2')} = 2h<sup>2</sup></code>.</li>
</ul>
<p><b>Bước 2 (Lập phương trình bù trừ trên tổng diện tích nhân đôi và giải tìm h):</b> Vì phần trên mặt đất rộng <code>183 ft<sup>2</sup></code> nên tổng diện tích cả tranh thật lẫn bóng nước bằng <code>2 × 183 = 366 ft<sup>2</sup></code>:</p>
<div class="math-block">128 + 288 − 2h<sup>2</sup> = 366 &nbsp;⇔&nbsp; 416 − 2h<sup>2</sup> = 366 &nbsp;⇔&nbsp; 2h<sup>2</sup> = 50 &nbsp;⇔&nbsp; h<sup>2</sup> = 25</div>
<ul>
  <li>Do chiều cao <code>h &gt; 0</code>, từ <code>h<sup>2</sup> = 25</code> ta suy ra ngay <code>h = 5</code> (<code>ft</code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể tính cạnh bên của ba hình vuông nghiêng bằng Định lý Pythagore (<code>8√2</code>, <code>12√2</code> và <code>h√2</code>), bình phương lên vẫn cho đúng <code>128 + 288 − 2h<sup>2</sup> = 366</code> và khẳng định <b>h = 5</b> (<b>5 ft</b>).</p>`
  });

  upgradeDetailedV26('207-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>108°</b> (nhập <b>108</b>). Toàn bộ hình tròn bán kính <code>3</code> có diện tích <code>9π</code> nên phần tô đậm chiếm một nửa là <code>4.5π</code>; trừ đi vành khăn giữa rộng <code>4π − π = 3π</code> còn lại <code>1.5π</code> trên vành khăn ngoài rộng <code>5π</code>, ứng với góc <code>${frac('1.5', '5')} × 360° = 108°</code>.`,
    answerCalcHtml: `Cân bằng nửa diện tích hình tròn bán kính <code>3</code>: <code>(2<sup>2</sup> − 1<sup>2</sup>)π + ${frac('θ', '360°')} × (3<sup>2</sup> − 2<sup>2</sup>)π = ${frac('9π', '2')}</code> <code>⇒ 3 + ${frac('5θ', '360°')} = 4.5</code> <code>⇒ θ = 0.3 × 360° =</code> <b>108°</b>.`,
    answerVerifyHtml: `Kiểm chứng hai miền: miền tô đậm bằng <code>3π + ${frac('108°', '360°')} × 5π = 3π + 1.5π = 4.5π</code>; miền trắng bằng lõi tâm <code>1π</code> cộng quạt ngoài <code>${frac('252°', '360°')} × 5π = 3.5π</code>, tổng cũng đúng <code>4.5π</code>.`,
    solutionHtml: `<p><b>Bước 1 (Xác định tổng diện tích mục tiêu của miền tô đậm từ điều kiện chia đôi hình tròn lớn):</b> Toàn bộ cấu hình nằm khép kín bên trong đường tròn lớn nhất tâm <code>O</code> bán kính <code>r<sub>3</sub> = 3</code>. Ta tính tổng diện tích hình tròn bao ngoài này và diện tích phần tô đậm:</p>
<ul>
  <li>Tổng diện tích toàn bộ hình tròn bán kính <code>3</code> là: <code>S<sub>toàn hình</sub> = π × 3<sup>2</sup> = 9π</code>.</li>
  <li>Đề bài cho biết bên trong đường tròn bán kính <code>3</code>, tổng diện tích miền tô đậm bằng đúng tổng diện tích miền không tô đậm (miền trắng). Nghĩa là mỗi miền chiếm chính xác một nửa diện tích hình tròn lớn: <code>S<sub>đậm</sub> = 9π ÷ 2 = 4.5π</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tổng diện tích phần tô đậm bắt buộc bằng <code>S<sub>đậm</sub> = 4.5π</code>.</p>
<p><b>Bước 2 (Tách miền tô đậm thành 2 vùng không giao nhau và lập phương trình theo góc θ = ∠BOC):</b> Gọi số đo góc ở tâm cần tìm là <code>θ = ∠BOC</code> (đơn vị: độ, với <code>0° &lt; θ &lt; 180°</code>). Theo đề bài, miền tô đậm gồm hai phần tách rời nhau qua đường tròn nhỡ bán kính <code>2</code>:</p>
<ul>
  <li><b>Phần 1 (Trọn vẹn hình vành khăn giữa bán kính <code>1</code> và bán kính <code>2</code>):</b> Có diện tích bằng hiệu diện tích hình tròn bán kính <code>2</code> trừ hình tròn bán kính <code>1</code>: <code>S<sub>vành trong</sub> = π × 2<sup>2</sup> − π × 1<sup>2</sup> = 4π − 1π = 3π</code>.</li>
  <li><b>Phần 2 (Hình quạt của vành khăn ngoài giữa bán kính <code>2</code> và bán kính <code>3</code> chắn góc <code>θ</code>):</b> Cả vòng vành khăn ngoài rộng <code>π × 3<sup>2</sup> − π × 2<sup>2</sup> = 9π − 4π = 5π</code>, nên phần hình quạt góc <code>θ</code> chiếm phân số <code>${frac('θ', '360°')}</code> của <code>5π</code>.</li>
</ul>
<div class="math-block">3π + ${frac('θ', '360°')} × 5π = 4.5π</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình xác định góc <code>θ</code> là <code>3π + ${frac('θ', '360°')} × 5π = 4.5π</code>.</p>
<p><b>Bước 3 (Giải phương trình bậc nhất từng dòng để tìm chính xác số đo góc θ):</b> Ta khử hằng số <code>π</code> và giải tuần tự từng phép tính:</p>
<ul>
  <li><b>Chia cả hai vế của phương trình cho số dương <code>π</code>:</b> Chữ <code>π</code> biến mất hoàn toàn, còn lại <code>3 + ${frac('5 × θ', '360°')} = 4.5</code>.</li>
  <li><b>Trừ cả hai vế cho <code>3</code>:</b> Ta thu được phần đóng góp của hình quạt ngoài là <code>${frac('5 × θ', '360°')} = 4.5 − 3 = 1.5</code>.</li>
  <li><b>Chia cả hai vế cho <code>5</code> để tìm tỉ số góc <code>${frac('θ', '360°')}</code>:</b> Ta có <code>${frac('θ', '360°')} = ${frac('1.5', '5')} = ${frac('3', '10')} = 0.3</code>.</li>
  <li><b>Nhân với <code>360°</code>:</b> <code>θ = 0.3 × 360° = 3 × 36° = 108°</code> (thỏa mãn điều kiện góc tù nhỏ hơn <code>180°</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Số đo góc ở tâm cần tìm là <code>∠BOC = 108°</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta tính riêng tổng diện tích miền tô đậm và tổng diện tích miền không tô đậm khi <code>∠BOC = 108°</code> để đối chiếu trực tiếp:</p>
<ul>
  <li><b>Tổng miền tô đậm:</b> Vành giữa <code>3π</code> cộng quạt ngoài <code>${frac('108°', '360°')} × 5π = 0.3 × 5π = 1.5π</code>, bằng <code>3π + 1.5π = 4.5π</code>.</li>
  <li><b>Tổng miền không tô đậm (trắng):</b> Gồm hình tròn lõi tâm bán kính <code>1</code> (diện tích <code>1π</code>) cộng phần quạt trắng còn lại của vành ngoài ứng với góc <code>360° − 108° = 252°</code> (diện tích <code>${frac('252°', '360°')} × 5π = 0.7 × 5π = 3.5π</code>), bằng <code>1π + 3.5π = 4.5π</code> (bằng nhau tuyệt đối!).</li>
</ul>
<p>Vậy số đo góc <code>∠BOC</code> là <b>108°</b> (nhập <b>108</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đổi đơn vị diện tích lấy hình tròn nhỏ nhất làm 1 phần — Không cần viết chữ π):</b> Vì diện tích hình tròn tỉ lệ thuận với bình phương bán kính (<code>S = πr<sup>2</sup></code>), ta chọn diện tích hình tròn nhỏ nhất bán kính <code>1</code> làm <b><code>1</code> đơn vị diện tích</b>:</p>
<ul>
  <li>Hình tròn bán kính <code>1</code> rộng <code>1<sup>2</sup> = 1</code> phần; hình tròn bán kính <code>2</code> rộng <code>2<sup>2</sup> = 4</code> phần; hình tròn bán kính <code>3</code> rộng <code>3<sup>2</sup> = 9</code> phần.</li>
  <li>Từ đó suy ra diện tích <code>3</code> lớp đồng tâm từ trong ra ngoài lập thành dãy số lẻ liên tiếp: <b>Lõi tâm = <code>1</code> phần</b>; <b>Vành giữa = <code>4 − 1 = 3</code> phần</b>; <b>Vành ngoài = <code>9 − 4 = 5</code> phần</b> (tổng cộng <code>1 + 3 + 5 = 9</code> phần).</li>
</ul>
<p><b>Bước 2 (Tính tỉ lệ phần thiếu trên Vành ngoài và quy đổi sang số đo độ):</b> Để miền tô đậm bằng miền trắng, miền tô đậm phải chiếm đúng một nửa của <code>9</code> phần là <code>9 ÷ 2 = 4.5</code> phần. Vì Vành giữa đã được tô kín trọn <code>3</code> phần, nên chiếc quạt tô đậm trên Vành ngoài cần đóng góp thêm đúng <code>4.5 − 3 = 1.5</code> phần trên tổng số <code>5</code> phần của Vành ngoài:</p>
<div class="math-block">${frac('∠BOC', '360°')} = ${frac('1.5', '5')} = ${frac('3', '10')} &nbsp;⇒&nbsp; ∠BOC = ${frac('3', '10')} × 360° = 3 × 36° = 108°</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra nhanh bằng số phần: Đậm = <code>3 + 1.5 = 4.5</code> phần; Trắng = <code>1</code> (lõi tâm) + <code>(5 − 1.5)</code> (phần còn lại vành ngoài) = <code>1 + 3.5 = 4.5</code> phần. Phương pháp tỉ số đồng dạng loại bỏ hoàn toàn phép nhân với <code>π</code> và khẳng định đáp số <b>108°</b>.</p>`
  });

  upgradeDetailedV26('207-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>23.75</b> <code>inch<sup>2</sup></code> (hay <b>95/4</b>). Mỗi hình chữ nhật <code>5 × 3</code> rộng <code>15 inch<sup>2</sup></code>; khi quay <code>90°</code> quanh trung điểm <code>M</code> của cạnh dài <code>5 inch</code>, hai hình đè chồng lên nhau một hình vuông cạnh <code>2.5 inch</code> rộng <code>6.25 inch<sup>2</sup></code>, nên diện tích được phủ là <code>30 − 6.25 = 23.75</code>.`,
    answerCalcHtml: `Áp dụng công thức bù trừ hai hình chữ nhật bằng nhau: <code>S<sub>phủ</sub> = 5 × 3 + 5 × 3 − 2.5<sup>2</sup> = 15 + 15 − 6.25 =</code> <b>23.75</b> <code>inch<sup>2</sup></code> (tức <b>95/4</b>).`,
    answerVerifyHtml: `Kiểm chứng bằng cộng 5 mảnh rời nhau: nửa trái gốc <code>7.5</code> + viền trên phải gốc <code>1.25</code> + ô vuông giao <code>6.25</code> + viền phải mới <code>1.25</code> + nửa dưới mới <code>7.5 = 23.75 inch<sup>2</sup></code>.`,
    solutionHtml: `<p><b>Bước 1 (Định vị hình chữ nhật gốc ABCD quanh chốt xoay trung điểm M của cạnh dài DC):</b> Đặt hình chữ nhật <code>ABCD</code> sao cho cạnh dài <code>DC = 5 inch</code> nằm ngang làm đáy dưới, cạnh <code>AB = 5 inch</code> nằm ngang ở trên và hai cạnh bên thẳng đứng <code>DA = CB = 3 inch</code>. Mỗi hình chữ nhật trước và sau khi quay đều có diện tích <code>5 × 3 = 15 inch<sup>2</sup></code>. Đóng chiếc đinh ghim cố định tại trung điểm <code>M</code> của đáy <code>DC</code>:</p>
<ul>
  <li>Từ chốt <code>M</code> vươn sang bên <b>Trái</b> (hướng 9 giờ) tới góc <code>D</code> dài đúng một nửa cạnh dài: <code>MD = 5 ÷ 2 = 2.5 inch</code>.</li>
  <li>Từ chốt <code>M</code> vươn sang bên <b>Phải</b> (hướng 3 giờ) tới góc <code>C</code> cũng dài <code>MC = 5 ÷ 2 = 2.5 inch</code>.</li>
  <li>Từ đường đáy ngang đi qua <code>M</code>, hình chữ nhật gốc vươn thẳng lên <b>Trên</b> (hướng 12 giờ) một độ cao <code>3 inch</code>, còn phía <b>Dưới</b> <code>M</code> hoàn toàn trống.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Hình chữ nhật gốc chiếm miền bên trên <code>M</code> (cao <code>3</code>), trải sang trái <code>2.5</code> và sang phải <code>2.5</code>.</p>
<p><b>Bước 2 (Theo dõi vị trí từng cạnh sau phép quay 90° thuận chiều kim đồng hồ quanh M):</b> Khi xoay tấm bìa <code>90°</code> theo chiều kim đồng hồ quanh đinh ghim <code>M</code> để tạo thành hình chữ nhật thứ hai:</p>
<ul>
  <li>Cánh trái <code>MD = 2.5 inch</code> (hướng 9 giờ) quay <code>90°</code> lên hướng 12 giờ ⇒ hình mới chỉ vươn lên <b>Trên</b> <code>M</code> một đoạn <code>2.5 inch</code> (thấp hơn trần <code>3 inch</code> của hình gốc!).</li>
  <li>Cánh phải <code>MC = 2.5 inch</code> (hướng 3 giờ) quay <code>90°</code> xuống hướng 6 giờ ⇒ thò xuống phía <b>Dưới</b> đáy <code>DC</code> một đoạn <code>2.5 inch</code> (vùng này hoàn toàn không đụng hình gốc).</li>
  <li>Bề cao <code>3 inch</code> (đang ở phía Trên, hướng 12 giờ) quay <code>90°</code> sang hướng 3 giờ ⇒ hình mới trải toàn bộ sang bên <b>Phải</b> của <code>M</code> tới khoảng cách <code>3 inch</code> (vượt qua mép phải <code>2.5 inch</code> của hình gốc!).</li>
</ul>
<div class="math-block">S<sub>phủ</sub> = S<sub>1</sub> + S<sub>2</sub> − S<sub>giao</sub> = (5 × 3) + (5 × 3) − (2.5 × 2.5)</div>
<p>✅ <b>Chốt Bước 2:</b> Hai hình chỉ giao nhau ở góc phần tư <b>Trên – Phải</b> của điểm <code>M</code>, tạo thành hình vuông cạnh <code>2.5 inch</code>.</p>
<p><b>Bước 3 (Tính diện tích hình vuông chồng lấn và thực hiện phép trừ bù trừ từng dòng):</b> Ta kiểm tra kỹ kích thước miền giao ở góc Trên – Phải của <code>M</code> rồi tính kết quả dưới cả dạng thập phân và phân số tối giản:</p>
<ul>
  <li><b>Bề rộng ngang của miền giao (về bên phải <code>M</code>):</b> Hình gốc vươn sang phải <code>2.5 inch</code>, hình mới vươn sang phải <code>3 inch</code> ⇒ phần chung theo chiều ngang dài <code>min(2.5, 3) = 2.5 inch</code>.</li>
  <li><b>Bề cao dọc của miền giao (lên phía trên <code>M</code>):</b> Hình gốc cao <code>3 inch</code>, hình mới vươn lên trên <code>2.5 inch</code> ⇒ phần chung theo chiều dọc dài <code>min(3, 2.5) = 2.5 inch</code>.</li>
  <li><b>Diện tích phần chồng lấn:</b> <code>S<sub>giao</sub> = 2.5 × 2.5 = 6.25</code> (<code>inch<sup>2</sup></code>), hay viết dạng phân số là <code>${frac('5', '2')} × ${frac('5', '2')} = ${frac('25', '4')}</code>.</li>
  <li><b>Tổng diện tích mặt phẳng được che phủ:</b> <code>S<sub>phủ</sub> = 15 + 15 − 6.25 = 30 − 6.25 = 23.75</code> (<code>inch<sup>2</sup></code>), hay <code>30 − ${frac('25', '4')} = ${frac('120 − 25', '4')} = ${frac('95', '4')}</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng diện tích miền được phủ bởi hai hình chữ nhật là <code>23.75 inch<sup>2</sup></code> (tức <code>${frac('95', '4')} inch<sup>2</sup></code>).</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta cắt toàn bộ hình hợp nhất thành các mảnh chữ nhật rời nhau không chồng lấn để cộng kiểm tra chéo:</p>
<ul>
  <li>Hình gốc gồm toàn bộ diện tích <code>15 inch<sup>2</sup></code>; phần của hình thứ hai <b>thò ra ngoài</b> hình gốc gồm hai mảnh: mảnh dưới đáy kích thước <code>3 × 2.5 = 7.5 inch<sup>2</sup></code> và dải hẹp bên phải mép <code>BC</code> kích thước <code>(3 − 2.5) × 2.5 = 0.5 × 2.5 = 1.25 inch<sup>2</sup></code>.</li>
  <li>Cộng diện tích hình gốc với phần nhô thêm của hình mới: <code>15 + 7.5 + 1.25 = 23.75 inch<sup>2</sup></code> (khớp tuyệt đối 100%!).</li>
</ul>
<p>Vậy tổng diện tích miền mặt phẳng được phủ là <b>23.75</b> <code>inch<sup>2</sup></code> (hoặc nhập phân số <b>95/4</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Gắn hệ trục tọa độ vuông góc Oxy với gốc tại tâm quay M(0, 0)):</b> Phương pháp tọa độ giúp xác định miền giao chính xác tuyệt đối ngay cả khi không vẽ hình! Đặt điểm ghim <code>M</code> tại gốc <code>(0, 0)</code>, trục <code>Ox</code> dọc theo cạnh đáy <code>DC</code> sang phải, trục <code>Oy</code> hướng thẳng đứng lên trên:</p>
<ul>
  <li>Hình chữ nhật ban đầu <code>R<sub>1</sub></code> gồm mọi điểm <code>(x, y)</code> thỏa mãn: <code>−2.5 ≤ x ≤ 2.5</code> và <code>0 ≤ y ≤ 3</code>.</li>
  <li>Phép quay <code>90°</code> thuận chiều kim đồng hồ quanh gốc <code>(0, 0)</code> biến mỗi điểm <code>(x, y)</code> thành điểm mới <code>(x', y') = (y, −x)</code> (ví dụ điểm <code>(0, 3)</code> trên trục <code>Oy</code> dương xoay sang <code>(3, 0)</code> trên trục <code>Ox</code> dương; điểm <code>(−2.5, 0)</code> xoay lên <code>(0, 2.5)</code>).</li>
</ul>
<p><b>Bước 2 (Tìm miền tọa độ của hình chữ nhật thứ hai R<sub>2</sub> và lấy giao hai khoảng tọa độ):</b> Vì <code>y</code> chạy trên đoạn <code>[0, 3]</code> nên hoành độ mới <code>x' = y</code> chạy trên <code>[0, 3]</code>; vì <code>x</code> chạy trên <code>[−2.5, 2.5]</code> nên tung độ mới <code>y' = −x</code> cũng chạy trên <code>[−2.5, 2.5]</code>. Một điểm thuộc miền giao <code>R<sub>1</sub> ∩ R<sub>2</sub></code> khi thỏa mãn đồng thời cả hai hình:</p>
<div class="math-block">x ∈ [−2.5, 2.5] ∩ [0, 3] = [0, 2.5] &nbsp;và&nbsp; y ∈ [0, 3] ∩ [−2.5, 2.5] = [0, 2.5]</div>
<ul>
  <li>Độ dài đoạn hoành độ chung là <code>2.5 − 0 = 2.5</code>; độ dài đoạn tung độ chung là <code>2.5 − 0 = 2.5</code> ⇒ diện tích miền giao là <code>2.5 × 2.5 = 6.25</code>.</li>
  <li>Áp dụng bù trừ diện tích: <code>S(R<sub>1</sub> ∪ R<sub>2</sub>) = 15 + 15 − 6.25 = 23.75</code> (<code>inch<sup>2</sup></code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đổi sang phân số tối giản <code>23.75 = 23 + ${frac('3', '4')} = ${frac('92 + 3', '4')} = ${frac('95', '4')}</code>. Cả phép dựng hình trực tiếp lẫn phép quay tọa độ đều khẳng định đáp số <b>23.75</b> (hay <b>95/4</b>).</p>`
  });

  upgradeDetailedV26('207-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>50</b> <code>m<sup>2</sup></code>. Diện tích sàn có thảm phủ là <code>130 − 25 = 105 m<sup>2</sup></code>, còn tổng diện tích 3 tấm thảm vuông là <code>155 m<sup>2</sup></code>; do không có vùng chồng 3 lớp nên phần dôi ra <code>155 − 105 = 50 m<sup>2</sup></code> chính là diện tích chồng đúng 2 lớp.`,
    answerCalcHtml: `Tính tổng vải thảm trừ diện tích sàn có phủ thảm: <code>S<sub>2 lớp</sub> = (5<sup>2</sup> + 7<sup>2</sup> + 9<sup>2</sup>) − (130 − 25) = (25 + 49 + 81) − 105 = 155 − 105 =</code> <b>50</b> <code>m<sup>2</sup></code>.`,
    answerVerifyHtml: `Kiểm chứng phân vùng sàn: vùng 1 lớp rộng <code>105 − 50 = 55 m<sup>2</sup></code>; tổng sàn <code>25 + 55 + 50 = 130 m<sup>2</sup></code> và tổng vải thảm <code>55 + 2 × 50 = 155 m<sup>2</sup></code> khớp 100%.`,
    solutionHtml: `<p><b>Bước 1 (Tính diện tích mặt sàn thực tế có ít nhất 1 tấm thảm che phủ):</b> Sàn căn phòng có tổng diện tích là <code>130 m<sup>2</sup></code>, được chia thành các vùng tùy theo số lớp thảm đè lên nó. Theo giả thiết của đề bài:</p>
<ul>
  <li>Vùng mặt sàn trống không có tấm thảm nào che phủ (<code>0</code> lớp thảm) có diện tích <code>25 m<sup>2</sup></code>.</li>
  <li>Không có vị trí nào trên sàn bị cả <code>3</code> tấm thảm cùng đè lên nhau (vùng chồng <code>3</code> lớp có diện tích bằng <code>0 m<sup>2</sup></code>).</li>
  <li>Do đó, phần mặt sàn thực sự được thảm che phủ (chỉ gồm vùng phủ đúng <code>1</code> lớp và vùng phủ đúng <code>2</code> lớp) có tổng diện tích là: <code>S<sub>có thảm</sub> = 130 − 25 = 105</code> (<code>m<sup>2</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tổng diện tích mặt sàn được che phủ (gồm vùng 1 lớp + vùng 2 lớp) là <code>105 m<sup>2</sup></code>.</p>
<p><b>Bước 2 (Phân tích "độ dôi diện tích vải thảm" khi trải chồng 2 lớp và lập biểu thức):</b> Hãy hình dung nếu ta mang cả <code>3</code> tấm thảm hình vuông cạnh <code>5 m</code>, <code>7 m</code>, <code>9 m</code> trải tách rời hoàn toàn ngoài sân rộng thì chúng chiếm tổng diện tích vải là <code>5<sup>2</sup> + 7<sup>2</sup> + 9<sup>2</sup></code>. Khi đem vào phòng gói gọn trên vùng sàn <code>105 m<sup>2</sup></code>:</p>
<ul>
  <li>Tại mỗi <code>1 m<sup>2</sup></code> sàn chỉ có <code>1</code> lớp thảm: lượng vải thảm nằm ở đó đúng bằng diện tích sàn (<code>1 m<sup>2</sup></code> vải cho <code>1 m<sup>2</sup></code> sàn, không dôi ra).</li>
  <li>Tại mỗi <code>1 m<sup>2</sup></code> sàn có <b><code>2</code> tấm thảm chồng lên nhau</b>: có tới <code>2 m<sup>2</sup></code> vải nằm đè trên <code>1 m<sup>2</sup></code> sàn, tức làm <b>dôi thêm đúng <code>2 − 1 = 1 m<sup>2</sup></code> vải</b> so với diện tích mặt sàn!</li>
</ul>
<div class="math-block">S<sub>chồng 2 lớp</sub> = S<sub>tổng vải</sub> − S<sub>có thảm</sub> = (5<sup>2</sup> + 7<sup>2</sup> + 9<sup>2</sup>) − (130 − 25)</div>
<p>✅ <b>Chốt Bước 2:</b> Diện tích sàn chồng đúng 2 lớp bằng hiệu giữa tổng diện tích 3 tấm thảm và diện tích sàn có thảm (<code>105 m<sup>2</sup></code>).</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép bình phương, cộng và trừ không bỏ bước):</b> Ta tính chi tiết diện tích từng tấm thảm vuông và hoàn tất phép trừ:</p>
<ul>
  <li><b>Diện tích mỗi tấm thảm hình vuông:</b> Tấm thứ nhất rộng <code>5 × 5 = 25</code> (<code>m<sup>2</sup></code>); tấm thứ hai rộng <code>7 × 7 = 49</code> (<code>m<sup>2</sup></code>); tấm thứ ba rộng <code>9 × 9 = 81</code> (<code>m<sup>2</sup></code>).</li>
  <li><b>Tổng diện tích vải của cả 3 tấm thảm:</b> <code>S<sub>tổng vải</sub> = 25 + 49 + 81 = 74 + 81 = 155</code> (<code>m<sup>2</sup></code>).</li>
  <li><b>Diện tích mặt sàn có đúng 2 tấm thảm chồng nhau:</b> <code>S<sub>chồng 2 lớp</sub> = 155 − 105 = 50</code> (<code>m<sup>2</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng diện tích các phần sàn có đúng 2 tấm thảm chồng lên nhau là <code>50 m<sup>2</sup></code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Từ kết quả <code>S<sub>chồng 2 lớp</sub> = 50 m<sup>2</sup></code>, ta tìm luôn diện tích sàn chỉ phủ 1 lớp là <code>105 − 50 = 55 m<sup>2</sup></code> rồi kiểm tra cả hai định luật bảo toàn của đề gốc:</p>
<ul>
  <li><b>Kiểm tra tổng mặt sàn căn phòng:</b> <code>25</code> (vùng 0 lớp) <code>+ 55</code> (vùng 1 lớp) <code>+ 50</code> (vùng 2 lớp) <code>+ 0</code> (vùng 3 lớp) <code>= 130 m<sup>2</sup></code> (khớp!).</li>
  <li><b>Kiểm tra tổng lượng vải thảm đã dùng:</b> <code>0 × 25 + 1 × 55 + 2 × 50 + 3 × 0 = 55 + 100 = 155 m<sup>2</sup></code>, đúng bằng <code>5<sup>2</sup> + 7<sup>2</sup> + 9<sup>2</sup> = 155 m<sup>2</sup></code> (khớp 100%!).</li>
</ul>
<p>Vậy tổng diện tích các phần mặt sàn có đúng 2 tấm thảm chồng lên nhau là <b>50</b> <code>m<sup>2</sup></code>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đặt ẩn diện tích theo số lớp phủ S<sub>0</sub>, S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub> để lập hệ phương trình bảo toàn):</b> Gọi <code>S<sub>0</sub>, S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub></code> (đơn vị: <code>m<sup>2</sup></code>) lần lượt là tổng diện tích các vùng mặt sàn có đúng <code>0</code> tấm, <code>1</code> tấm, <code>2</code> tấm và <code>3</code> tấm thảm che phủ. Theo đề bài, ta đã biết <code>S<sub>0</sub> = 25</code> và <code>S<sub>3</sub> = 0</code>:</p>
<ul>
  <li><b>Phương trình bảo toàn diện tích sàn (<code>130 m<sup>2</sup></code>):</b> Bốn vùng phân hoạch kín căn phòng nên <code>S<sub>0</sub> + S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> = 130 ⇒ 25 + S<sub>1</sub> + S<sub>2</sub> + 0 = 130 ⇒ S<sub>1</sub> + S<sub>2</sub> = 105</code>.</li>
  <li><b>Phương trình bảo toàn diện tích vải thảm:</b> Vùng <code>S<sub>1</sub></code> góp <code>1</code> lớp vải, vùng <code>S<sub>2</sub></code> góp <code>2</code> lớp vải, vùng <code>S<sub>3</sub></code> góp <code>3</code> lớp vải nên tổng diện tích 3 tấm thảm là <code>1 × S<sub>1</sub> + 2 × S<sub>2</sub> + 3 × S<sub>3</sub> = 5<sup>2</sup> + 7<sup>2</sup> + 9<sup>2</sup> = 25 + 49 + 81 = 155</code>.</li>
</ul>
<p><b>Bước 2 (Khử ẩn S<sub>1</sub> bằng phép trừ vế theo vế hai phương trình):</b> Thay <code>S<sub>3</sub> = 0</code> vào phương trình thứ hai được <code>S<sub>1</sub> + 2S<sub>2</sub> = 155</code>. Đặt hai phương trình thẳng cột rồi lấy dòng dưới trừ dòng trên:</p>
<div class="math-block">(S<sub>1</sub> + 2S<sub>2</sub>) − (S<sub>1</sub> + S<sub>2</sub>) = 155 − 105 &nbsp;⇔&nbsp; S<sub>2</sub> = 50 (m<sup>2</sup>)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể áp dụng trực tiếp Công thức Bao hàm – Loại trừ cho hợp của 3 tập hợp <code>A, B, C</code> khi <code>|A ∩ B ∩ C| = 0</code>: diện tích hợp <code>105 = (25 + 49 + 81) − (|A ∩ B| + |B ∩ C| + |C ∩ A|) + 0</code>, suy ra tổng các phần giao đôi một đúng bằng <code>155 − 105 =</code> <b>50</b> <code>m<sup>2</sup></code>!</p>`
  });


  // =========================================================================
  // CHUYÊN ĐỀ 214 (L7 • CĐ 05): GÓC TRÊN LƯỚI Ô VUÔNG & CẮT GHÉP (JJMO NHẬT)
  // =========================================================================

  upgradeDetailedV26('214-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>45°</b> (nhập <b>45</b>). Nối thêm đoạn <code>BC</code> trên lưới <code>3 × 2</code>, hai tam giác vuông góc lưới <code>1 × 2</code> bằng nhau cho <code>BA = BC</code> và góc xen giữa <code>∠ABC = 180° − 90° = 90°</code>; tam giác <code>△ABC</code> vuông cân tại <code>B</code> nên <code>∠BAC = 45°</code>.`,
    answerCalcHtml: `Từ <code>△AOB = △BDC</code> (<code>c.g.c</code>) suy ra <code>BA = BC</code> và <code>∠ABC = 180° − 90° = 90°</code> <code>⇒ ∠BAC = ${frac('180° − 90°', '2')} =</code> <b>45°</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng Pythagore đảo trên lưới: <code>AB<sup>2</sup> = 5</code>, <code>BC<sup>2</sup> = 5</code> và <code>AC<sup>2</sup> = 10 = AB<sup>2</sup> + BC<sup>2</sup></code> nên <code>△ABC</code> vuông cân tại <code>B</code>, cho <code>∠BAC = 45°</code>.`,
    solutionHtml: `<p><b>Bước 1 (Dựng đoạn thẳng phụ BC và chứng minh hai tam giác vuông góc lưới 1 × 2 bằng nhau):</b> Trên khung lưới ô vuông đơn vị <code>3 × 2</code>, gọi <code>O(0, 0)</code> là nút góc dưới-trái và <code>D(3, 0)</code> là nút góc dưới-phải. Ba điểm <code>O(0, 0)</code>, <code>B(2, 0)</code>, <code>D(3, 0)</code> thẳng hàng trên trục ngang tạo thành góc bẹt <code>180°</code> tại <code>B</code>. Nối đoạn thẳng <code>BC</code>, ta xét hai tam giác vuông ở hai góc dưới là <code>△AOB</code> và <code>△BDC</code>:</p>
<ul>
  <li><b>Trong <code>△AOB</code>:</b> Góc tại nút lưới <code>O</code> bằng <code>∠AOB = 90°</code>, cạnh đứng <code>OA = 1</code> ô và cạnh ngang <code>OB = 2</code> ô.</li>
  <li><b>Trong <code>△BDC</code>:</b> Góc tại nút lưới <code>D</code> bằng <code>∠BDC = 90°</code>, cạnh ngang <code>BD = 3 − 2 = 1</code> ô và cạnh đứng <code>DC = 2</code> ô.</li>
  <li><b>Đối chiếu ba yếu tố cạnh – góc – cạnh:</b> Vì <code>OA = BD = 1</code>, <code>∠AOB = ∠BDC = 90°</code> và <code>OB = DC = 2</code> nên <code>△AOB = △BDC</code> (trường hợp <code>c.g.c</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Hai tam giác vuông <code>△AOB</code> và <code>△BDC</code> bằng nhau từng đôi một, suy ra hai cạnh huyền bằng nhau <code>BA = BC</code> và hai góc nhọn tương ứng bằng nhau <code>∠ABO = ∠BCD</code>.</p>
<p><b>Bước 2 (Chứng minh góc ∠ABC vuông 90° bằng tổng hai góc nhọn phụ nhau tại đỉnh B):</b> Để tính góc của tam giác <code>△ABC</code>, ta đã biết nó cân tại <code>B</code> (<code>BA = BC</code>), nay ta tính chính xác số đo góc ở đỉnh <code>∠ABC</code>:</p>
<ul>
  <li>Trong tam giác vuông <code>△BDC</code> (vuông tại <code>D</code>), tổng hai góc nhọn luôn phụ nhau bằng <code>90°</code>, tức là <code>∠CBD + ∠BCD = 90°</code>.</li>
  <li>Thay <code>∠BCD = ∠ABO</code> (từ Bước 1) vào đẳng thức trên, ta thu được <code>∠ABO + ∠CBD = 90°</code>.</li>
  <li>Tại điểm <code>B</code> nằm trên đường thẳng đáy <code>OBD</code>, ba góc kề nhau <code>∠ABO</code>, <code>∠ABC</code> và <code>∠CBD</code> ghép thành góc bẹt <code>180°</code>:</li>
</ul>
<div class="math-block">∠ABC = 180° − (∠ABO + ∠CBD) = 180° − 90° = 90° &nbsp;⇒&nbsp; ∠BAC = ${frac('180° − 90°', '2')} = 45°</div>
<p>✅ <b>Chốt Bước 2:</b> Tam giác <code>△ABC</code> vừa cân tại <code>B</code> (<code>BA = BC</code>) vừa có góc đỉnh <code>∠ABC = 90°</code> nên là tam giác vuông cân tại <code>B</code>.</p>
<p><b>Bước 3 (Tính tường minh số đo góc đáy ∠BAC của tam giác vuông cân △ABC):</b> Áp dụng định lý tổng ba góc trong một tam giác cho <code>△ABC</code>:</p>
<ul>
  <li>Vì <code>△ABC</code> cân tại <code>B</code> nên hai góc ở đáy bằng nhau: <code>∠BAC = ∠BCA</code>.</li>
  <li>Tổng hai góc ở đáy bằng <code>∠BAC + ∠BCA = 180° − ∠ABC = 180° − 90° = 90°</code>.</li>
  <li>Chia đôi tổng này ta được <code>∠BAC = 90° ÷ 2 = 45°</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Số đo chính xác của góc <code>∠BAC</code> là <code>45°</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng độc lập bằng Định lý Pythagore trên tọa độ ba đỉnh <code>A(0, 1)</code>, <code>B(2, 0)</code>, <code>C(3, 2)</code>:</p>
<ul>
  <li>Bình phương ba cạnh là: <code>AB<sup>2</sup> = (2 − 0)<sup>2</sup> + (0 − 1)<sup>2</sup> = 4 + 1 = 5</code>; <code>BC<sup>2</sup> = (3 − 2)<sup>2</sup> + (2 − 0)<sup>2</sup> = 1 + 4 = 5</code>; và <code>AC<sup>2</sup> = (3 − 0)<sup>2</sup> + (2 − 1)<sup>2</sup> = 9 + 1 = 10</code>.</li>
  <li>Ta thấy <code>AB = BC = √5</code> và <code>AB<sup>2</sup> + BC<sup>2</sup> = 5 + 5 = 10 = AC<sup>2</sup></code>, nên theo Định lý Pythagore đảo <code>△ABC</code> vuông cân tại <code>B</code> (khớp 100%!).</li>
</ul>
<p>Vậy số đo chính xác của góc <code>∠BAC</code> là <b>45°</b> (nhập <b>45</b>).</p>`,
    sol1Html: `<p><b>Bước 1 (Tính bình phương độ dài cả 3 cạnh của tam giác △ABC trên lưới tọa độ):</b> Với ba nút lưới <code>A(0, 1)</code>, <code>B(2, 0)</code> và <code>C(3, 2)</code>, mỗi đoạn thẳng nối hai nút lưới đều là cạnh huyền của một tam giác vuông có hai cạnh góc vuông đi dọc theo vạch kẻ ngang – dọc:</p>
<ul>
  <li><b>Xét cạnh <code>AB</code>:</b> Độ lệch ngang là <code>|2 − 0| = 2</code> ô, độ lệch dọc là <code>|0 − 1| = 1</code> ô ⇒ theo Pythagore <code>AB<sup>2</sup> = 2<sup>2</sup> + 1<sup>2</sup> = 4 + 1 = 5</code>.</li>
  <li><b>Xét cạnh <code>BC</code>:</b> Độ lệch ngang là <code>|3 − 2| = 1</code> ô, độ lệch dọc là <code>|2 − 0| = 2</code> ô ⇒ theo Pythagore <code>BC<sup>2</sup> = 1<sup>2</sup> + 2<sup>2</sup> = 1 + 4 = 5</code>.</li>
  <li><b>Xét cạnh <code>AC</code>:</b> Độ lệch ngang là <code>|3 − 0| = 3</code> ô, độ lệch dọc là <code>|2 − 1| = 1</code> ô ⇒ theo Pythagore <code>AC<sup>2</sup> = 3<sup>2</sup> + 1<sup>2</sup> = 9 + 1 = 10</code>.</li>
</ul>
<p><b>Bước 2 (Áp dụng Định lý Pythagore đảo để chứng minh tam giác vuông cân tại B):</b> Đối chiếu ba giá trị bình phương vừa tìm được (<code>5</code>, <code>5</code> và <code>10</code>):</p>
<div class="math-block">AB<sup>2</sup> = BC<sup>2</sup> = 5 &nbsp;và&nbsp; AB<sup>2</sup> + BC<sup>2</sup> = 5 + 5 = 10 = AC<sup>2</sup> &nbsp;⇒&nbsp; ∠ABC = 90°, &nbsp; AB = BC</div>
<ul>
  <li>Vì <code>AB = BC = √5</code> nên <code>△ABC</code> cân tại <code>B</code> (<code>∠BAC = ∠BCA</code>); đồng thời <code>∠ABC = 90°</code> nên <code>∠BAC = (180° − 90°) ÷ 2 = 45°</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tỉ số cạnh huyền trên cạnh góc vuông là <code>${frac('AC', 'AB')} = ${frac('√10', '√5')} = √2</code>, đặc trưng duy nhất của tam giác vuông cân có góc nhọn <b>45°</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Tính diện tích tam giác △ABC bằng phép bù trừ trên khung chữ nhật 3 × 2):</b> Khung lưới hình chữ nhật bao ngoài ba đỉnh <code>A(0, 1)</code>, <code>B(2, 0)</code>, <code>C(3, 2)</code> có chiều rộng <code>3</code> ô, chiều cao <code>2</code> ô nên diện tích toàn khung là <code>3 × 2 = 6</code>. Phần nằm ngoài <code>△ABC</code> gồm <code>3</code> tam giác vuông ở <code>3</code> góc khung:</p>
<ul>
  <li>Góc dưới-trái <code>(0, 0)</code> có diện tích <code>${frac('1 × 2', '2')} = 1</code>; góc dưới-phải <code>(3, 0)</code> có diện tích <code>${frac('1 × 2', '2')} = 1</code>; góc trên-trái <code>(0, 2)</code> có diện tích <code>${frac('3 × 1', '2')} = 1.5</code>.</li>
  <li>Trừ tổng ba góc khỏi khung chữ nhật: <code>S(△ABC) = 6 − (1 + 1 + 1.5) = 6 − 3.5 = 2.5</code> (đơn vị diện tích).</li>
</ul>
<p><b>Bước 2 (So sánh đường cao h<sub>A</sub> hạ từ A xuống BC với cạnh bên AB để suy ra góc vuông):</b> Theo Định lý Pythagore trên lưới, hai cạnh bên có độ dài <code>AB = √(2<sup>2</sup> + 1<sup>2</sup>) = √5</code> và <code>BC = √(1<sup>2</sup> + 2<sup>2</sup>) = √5</code>. Gọi <code>h<sub>A</sub></code> là chiều cao vuông góc hạ từ đỉnh <code>A</code> xuống đường thẳng chứa đáy <code>BC</code>:</p>
<div class="math-block">S(△ABC) = ${frac('1', '2')} × BC × h<sub>A</sub> = 2.5 &nbsp;⇔&nbsp; ${frac('1', '2')} × √5 × h<sub>A</sub> = 2.5 &nbsp;⇒&nbsp; h<sub>A</sub> = ${frac('5', '√5')} = √5 = AB</div>
<ul>
  <li>Trong mọi tam giác, đường vuông góc hạ từ <code>A</code> xuống đường thẳng <code>BC</code> chỉ có thể dài bằng đoạn xiên <code>AB</code> khi chân đường cao trùng khít với điểm <code>B</code>, tức là <code>AB ⊥ BC</code> hay <code>∠ABC = 90°</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kết hợp <code>AB = BC = √5</code> với <code>∠ABC = 90°</code>, tam giác <code>△ABC</code> vuông cân tại <code>B</code> nên chắc chắn <code>∠BAC =</code> <b>45°</b>.</p>`
  });

  upgradeDetailedV26('214-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>90°</b> (nhập <b>90</b>). Tam giác vuông cân <code>△HDC</code> cho <code>∠HCD = 45°</code>; ghép hai góc nhọn còn lại <code>∠HBD</code> và <code>∠HAD</code> trên lưới ô vuông tạo thành tam giác vuông cân có góc đỉnh <code>45°</code>, nên tổng ba góc bằng <code>45° + 45° = 90°</code>.`,
    answerCalcHtml: `Ta có <code>∠HCD = 45°</code>; dựng <code>M(2, 1)</code> và <code>N(3, −1)</code> quanh tia <code>Ox</code> được <code>OM<sup>2</sup> = MN<sup>2</sup> = 5</code>, <code>ON<sup>2</sup> = 10</code> <code>⇒ ∠HAD + ∠HBD = 45°</code> <code>⇒</code> Tổng <code>= 45° + 45° =</code> <b>90°</b>.`,
    answerVerifyHtml: `Kiểm chứng qua tam giác đồng dạng <code>△HCB ∼ △ACH</code> (tỉ số <code>1 : √2</code> quanh góc <code>135°</code>): góc ngoài <code>∠HCD = ∠HAD + ∠CHA = ∠HAD + ∠HBD = 45°</code>, cộng <code>∠HCD = 45°</code> ra đúng <code>90°</code>.`,
    solutionHtml: `<p><b>Bước 1 (Tính ngay góc đặc biệt ∠HCD = 45° và xác định kích thước tam giác vuông của 2 góc còn lại):</b> Vì <code>A, B, C, D</code> thẳng hàng theo thứ tự trên đáy với <code>AB = BC = CD = 1 cm</code> và <code>HD ⊥ AD</code> (<code>HD = 1 cm</code>), ta tính được khoảng cách từ từng đỉnh tới chân đường cao <code>D</code>:</p>
<ul>
  <li><b>Tại đỉnh <code>C</code> (<code>CD = 1 cm</code>):</b> Tam giác <code>△HDC</code> vuông tại <code>D</code> có hai cạnh góc vuông bằng nhau <code>HD = CD = 1 cm</code> nên là tam giác vuông cân, suy ra ngay <b><code>∠HCD = 45°</code></b>.</li>
  <li><b>Tại đỉnh <code>B</code> (<code>BD = 1 + 1 = 2 cm</code>):</b> Góc <code>∠HBD</code> là góc nhọn kề cạnh dài <code>2</code> của tam giác vuông có hai cạnh góc vuông <code>1</code> và <code>2</code>.</li>
  <li><b>Tại đỉnh <code>A</code> (<code>AD = 1 + 1 + 1 = 3 cm</code>):</b> Góc <code>∠HAD</code> là góc nhọn kề cạnh dài <code>3</code> của tam giác vuông có hai cạnh góc vuông <code>1</code> và <code>3</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Đã có <code>∠HCD = 45°</code>; bài toán quy về tính tổng hai góc nhọn <code>∠HBD + ∠HAD</code>.</p>
<p><b>Bước 2 (Ghép sát hai góc ∠HBD và ∠HAD quanh trục ngang Ox trên lưới ô vuông):</b> Để cộng hai góc nhọn không cùng đỉnh bằng hình học thuần túy, ta đặt chung đỉnh của chúng tại gốc lưới <code>O(0, 0)</code> với tia phân cách <code>Ox</code> nằm ngang sang phải:</p>
<ul>
  <li><b>Phía trên tia <code>Ox</code>, lấy nút lưới <code>M(2, 1)</code>:</b> Hạ vuông góc xuống <code>Ox</code> được tam giác vuông cạnh ngang <code>2</code>, cạnh đứng <code>1</code> bằng hệt <code>△HDB</code> (<code>c.g.c</code>) ⇒ góc <code>∠MOx = ∠HBD</code>.</li>
  <li><b>Phía dưới tia <code>Ox</code>, lấy nút lưới <code>N(3, −1)</code>:</b> Hạ vuông góc lên <code>Ox</code> được tam giác vuông cạnh ngang <code>3</code>, cạnh đứng <code>1</code> bằng hệt <code>△HDA</code> (<code>c.g.c</code>) ⇒ góc <code>∠xON = ∠HAD</code>.</li>
  <li>Vì tia <code>Ox</code> nằm giữa hai tia <code>OM</code> và <code>ON</code>, góc gộp <code>∠MON</code> bằng đúng tổng hai góc cần tính: <code>∠MON = ∠MOx + ∠xON = ∠HBD + ∠HAD</code>!</li>
</ul>
<div class="math-block">OM<sup>2</sup> = 2<sup>2</sup> + 1<sup>2</sup> = 5, &nbsp; MN<sup>2</sup> = 1<sup>2</sup> + 2<sup>2</sup> = 5, &nbsp; ON<sup>2</sup> = 3<sup>2</sup> + 1<sup>2</sup> = 10 &nbsp;⇒&nbsp; ∠MON = 45°</div>
<p>✅ <b>Chốt Bước 2:</b> Tổng hai góc <code>∠HBD + ∠HAD</code> chính bằng góc đỉnh <code>∠MON</code> của tam giác lưới <code>△OMN</code>.</p>
<p><b>Bước 3 (Chứng minh △OMN vuông cân tại M và cộng tổng cả 3 góc):</b> Ta kiểm tra độ dài bình phương ba cạnh của tam giác <code>△OMN</code> với <code>O(0, 0)</code>, <code>M(2, 1)</code>, <code>N(3, −1)</code>:</p>
<ul>
  <li><b>Cạnh <code>OM</code>:</b> Lệch ngang <code>2</code>, lệch dọc <code>1</code> ⇒ <code>OM<sup>2</sup> = 2<sup>2</sup> + 1<sup>2</sup> = 5</code>.</li>
  <li><b>Cạnh <code>MN</code>:</b> Lệch ngang <code>3 − 2 = 1</code>, lệch dọc <code>|−1 − 1| = 2</code> ⇒ <code>MN<sup>2</sup> = 1<sup>2</sup> + 2<sup>2</sup> = 5</code>.</li>
  <li><b>Cạnh <code>ON</code>:</b> Lệch ngang <code>3</code>, lệch dọc <code>1</code> ⇒ <code>ON<sup>2</sup> = 3<sup>2</sup> + 1<sup>2</sup> = 10</code>.</li>
  <li>Vì <code>OM = MN = √5</code> và <code>OM<sup>2</sup> + MN<sup>2</sup> = 5 + 5 = 10 = ON<sup>2</sup></code> nên theo Định lý Pythagore đảo, <code>△OMN</code> vuông cân tại <code>M</code> ⇒ <code>∠MON = 45°</code>, tức là <code>∠HBD + ∠HAD = 45°</code>.</li>
  <li>Cộng cả ba góc lại: <code>∠HAD + ∠HBD + ∠HCD = 45° + 45° = 90°</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng số đo của ba góc nhọn <code>∠HAD + ∠HBD + ∠HCD</code> bằng đúng <code>90°</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta đối chiếu độ lớn hợp lý của từng góc nhọn khi nhìn từ <code>H</code> xuống đáy:</p>
<ul>
  <li>Khi điểm chân tia lùi xa dần khỏi <code>D</code> (khoảng cách <code>1 → 2 → 3</code>), góc nghiêng giảm dần từ <code>∠HCD = 45°</code> xuống <code>∠HBD ≈ 26.565°</code> và <code>∠HAD ≈ 18.435°</code>.</li>
  <li>Cộng ba giá trị này lại: <code>18.435° + 26.565° + 45° = 90.000°</code> (khớp chính xác tuyệt đối!).</li>
</ul>
<p>Vậy tổng số đo ba góc cần tìm là <b>90°</b> (nhập <b>90</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Tính cạnh chéo CH = √2 và phát hiện cặp tam giác đồng dạng chung góc tù 135°):</b> Không cần vẽ thêm bất kỳ ô lưới phụ nào ra ngoài hình gốc, ta quan sát trực tiếp tại đỉnh <code>C</code> trên dải 3 ô vuông. Trong tam giác vuông cân <code>△HDC</code> (<code>HD = CD = 1 cm</code>), theo Định lý Pythagore cạnh huyền dài <code>CH = √(1<sup>2</sup> + 1<sup>2</sup>) = √2 cm</code>, và góc kề bù với <code>∠HCD = 45°</code> trên đáy thẳng <code>ABCD</code> là góc tù <code>∠HCB = 180° − 45° = 135°</code>:</p>
<ul>
  <li>Xét hai tam giác <code>△HCB</code> và <code>△ACH</code> có chung góc tù <code>∠HCB = ∠ACH = 135°</code> tại đỉnh <code>C</code>.</li>
  <li>Độ dài các cạnh kề góc <code>135°</code> đó lần lượt là: <code>CB = 1 cm</code>, <code>CH = √2 cm</code>, và <code>CA = CB + BA = 1 + 1 = 2 cm</code>.</li>
</ul>
<p><b>Bước 2 (Chứng minh △HCB ∼ △ACH trường hợp c.g.c và dùng định lý góc ngoài tam giác):</b> Lập tỉ số hai cặp cạnh kẹp góc <code>135°</code> của hai tam giác:</p>
<div class="math-block">${frac('CB', 'CH')} = ${frac('1', '√2')} &nbsp;và&nbsp; ${frac('CH', 'CA')} = ${frac('√2', '2')} = ${frac('1', '√2')} &nbsp;⇒&nbsp; △HCB ∼ △ACH (c.g.c)</div>
<ul>
  <li>Từ sự đồng dạng <code>△HCB ∼ △ACH</code>, hai góc nhọn tương ứng bằng nhau: <code>∠CHA = ∠HBC = ∠HBD</code>.</li>
  <li>Áp dụng định lý góc ngoài tại đỉnh <code>C</code> của tam giác <code>△ACH</code>: góc ngoài <code>∠HCD</code> bằng tổng hai góc trong không kề với nó, tức là <code>∠HAD + ∠CHA = ∠HCD = 45°</code>.</li>
  <li>Thay <code>∠CHA = ∠HBD</code> vào được <code>∠HAD + ∠HBD = 45°</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng <code>(∠HAD + ∠HBD) = 45°</code> với góc thứ ba <code>∠HCD = 45°</code>, ta thu được tổng chính xác <code>45° + 45° =</code> <b>90°</b> — một chứng minh Olympic Nhật Bản kinh điển chỉ trong vài dòng!</p>`
  });

  upgradeDetailedV26('214-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>20</b> <code>cm<sup>2</sup></code>. Xoay 4 tam giác vuông nhỏ ở góc một góc <code>180°</code> quanh 4 trung điểm cạnh biến toàn bộ hình vuông lớn <code>100 cm<sup>2</sup></code> thành chữ thập gồm 5 hình vuông bằng hệt nhau, nên hình vuông lõi rộng <code>100 ÷ 5 = 20 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Ghép hình chữ thập Thụy Sĩ gồm <code>5</code> hình vuông bằng nhau từ hình vuông cạnh <code>10 cm</code>: <code>S<sub>lõi</sub> = ${frac('10 × 10', '5')} = ${frac('100', '5')} =</code> <b>20</b> <code>cm<sup>2</sup></code>.`,
    answerVerifyHtml: `Kiểm chứng qua hình bình hành <code>ANCQ</code>: diện tích <code>S = 5 × 10 = 50 cm<sup>2</sup></code> và <code>AN<sup>2</sup> = 125</code>, nên diện tích lõi là <code>s<sup>2</sup> = 50<sup>2</sup> ÷ 125 = 20 cm<sup>2</sup></code>.`,
    solutionHtml: `<p><b>Bước 1 (Dùng phép quay đối xứng 90° quanh tâm để chứng minh tứ giác lõi là Hình vuông):</b> Gọi <code>O</code> là tâm của hình vuông lớn <code>ABCD</code> cạnh <code>10 cm</code> (có diện tích <code>S<sub>ABCD</sub> = 10 × 10 = 100 cm<sup>2</sup></code>). Xét phép quay <code>90°</code> thuận chiều kim đồng hồ quanh tâm <code>O</code>:</p>
<ul>
  <li>Bốn đỉnh xoay vòng <code>A → B → C → D → A</code> và bốn trung điểm cũng xoay vòng <code>N → P → Q → M → N</code>, nên bốn đoạn thẳng <code>AN, BP, CQ, DM</code> là ảnh quay <code>90°</code> liên tiếp của nhau!</li>
  <li>Vì một đường thẳng và ảnh quay <code>90°</code> của nó luôn vuông góc nhau, còn quay hai lần (<code>180°</code>) thì song song nhau, nên <code>AN ∥ CQ</code>, <code>BP ∥ DM</code> và <code>AN ⊥ BP ⊥ CQ ⊥ DM</code> (bốn góc giao nhau ở giữa đều bằng <code>90°</code>).</li>
  <li>Hơn nữa, phép quay <code>90°</code> quanh <code>O</code> biến miền tứ giác nhỏ ở giữa thành chính nó nên bốn cạnh của nó bằng nhau — đó là một <b>hình vuông lõi</b> cạnh <code>s</code> (diện tích <code>S<sub>lõi</sub> = s<sup>2</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Miền tứ giác ở chính giữa là hình vuông cạnh <code>s</code> với diện tích <code>S<sub>lõi</sub> = s<sup>2</sup></code>.</p>
<p><b>Bước 2 (Thực hiện phép cắt – xoay 180° quanh 4 trung điểm để dựng "Chữ thập 5 hình vuông"):</b> Quan sát vùng sát cạnh trên <code>AB</code> có trung điểm <code>M</code> (<code>MA = MB = 5 cm</code>). Các đường vuông góc chia vùng này thành một tam giác vuông nhỏ (cạnh huyền <code>MA = 5 cm</code>) và một hình thang vuông kế bên (cạnh xiên <code>MB = 5 cm</code>):</p>
<ul>
  <li>Cắt rời tam giác vuông nhỏ chứa <code>MA</code> rồi xoay <code>180°</code> quanh trung điểm <code>M</code> để cạnh <code>MA</code> chập khít lên cạnh <code>MB</code>.</li>
  <li>Nhờ các góc giao nhau đều vuông <code>90°</code> và khoảng cách giữa hai đường thẳng song song <code>AN, CQ</code> cũng như giữa <code>BP, DM</code> đều bằng <code>s</code>, tam giác vừa xoay lắp khít vào hình thang vuông tạo thành đúng <b><code>1</code> hình vuông nguyên vẹn cạnh <code>s</code></b>!</li>
</ul>
<div class="math-block">S<sub>ABCD</sub> = 1 × S<sub>lõi</sub> + 4 × S<sub>cánh</sub> = 5 × s<sup>2</sup> &nbsp;⇒&nbsp; s<sup>2</sup> = ${frac('10 × 10', '5')} = ${frac('100', '5')}</div>
<p>✅ <b>Chốt Bước 2:</b> Toàn bộ diện tích hình vuông lớn <code>ABCD</code> được cắt ghép bảo toàn thành một chữ thập gồm đúng <code>5</code> hình vuông nhỏ bằng hệt nhau (1 lõi + 4 cánh).</p>
<p><b>Bước 3 (Thực hiện phép chia số học tìm diện tích hình vuông lõi):</b> Vì phép cắt và ghép hình phẳng giữ nguyên tổng diện tích ban đầu (không hở, không chồng lấn):</p>
<ul>
  <li>Tổng diện tích của <code>5</code> hình vuông nhỏ cạnh <code>s</code> là: <code>5 × S<sub>lõi</sub> = 10 × 10 = 100</code> (<code>cm<sup>2</sup></code>).</li>
  <li>Chia cả hai vế cho <code>5</code>: <code>S<sub>lõi</sub> = 100 ÷ 5 = 20</code> (<code>cm<sup>2</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Hình vuông nhỏ ở chính giữa có diện tích đúng bằng <code>20 cm<sup>2</sup></code> (bằng <code>${frac('1', '5')}</code> diện tích hình vuông lớn).</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng chéo bằng phương pháp đại số – Pythagore trên hình bình hành <code>ANCQ</code> mà không dùng cắt ghép:</p>
<ul>
  <li>Tứ giác <code>ANCQ</code> có <code>AQ = NC = 5 cm</code> và <code>AQ ∥ NC</code> nên là hình bình hành có diện tích <code>S(ANCQ) = AQ × AB = 5 × 10 = 50 cm<sup>2</sup></code>.</li>
  <li>Mặt khác <code>AN<sup>2</sup> = AB<sup>2</sup> + BN<sup>2</sup> = 10<sup>2</sup> + 5<sup>2</sup> = 125</code>, và chiều cao vuông góc giữa hai đáy song song <code>AN, CQ</code> chính là cạnh lõi <code>s</code>, nên <code>AN × s = 50 ⇒ 125 × s<sup>2</sup> = 2500 ⇒ s<sup>2</sup> = 2500 ÷ 125 = 20 cm<sup>2</sup></code> (khớp 100%!).</li>
</ul>
<p>Vậy diện tích của hình vuông nhỏ ở chính giữa là <b>20</b> <code>cm<sup>2</sup></code>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chứng minh tứ giác ANCQ là hình bình hành và tính diện tích theo đáy đứng AQ):</b> Không cần cắt ghép hình, ta sử dụng công thức diện tích hình bình hành <code>S = Đáy × Chiều cao vuông góc</code> theo hai góc nhìn khác nhau trên cùng tứ giác <code>ANCQ</code>:</p>
<ul>
  <li>Vì <code>Q</code> là trung điểm <code>AD = 10 cm</code> và <code>N</code> là trung điểm <code>BC = 10 cm</code> nên <code>AQ = NC = 10 ÷ 2 = 5 cm</code>.</li>
  <li>Hai đoạn thẳng <code>AQ</code> và <code>NC</code> nằm trên hai cạnh đối của hình vuông <code>ABCD</code> nên vừa song song (<code>AQ ∥ NC</code>) vừa bằng nhau (<code>5 cm</code>), chứng tỏ <code>ANCQ</code> là một <b>hình bình hành</b>!</li>
  <li>Chọn <code>AQ = 5 cm</code> làm đáy, chiều cao vuông góc giữa <code>AD</code> và <code>BC</code> là <code>AB = 10 cm</code> ⇒ diện tích hình bình hành là <code>S(ANCQ) = 5 × 10 = 50</code> (<code>cm<sup>2</sup></code>).</li>
</ul>
<p><b>Bước 2 (Tính diện tích ANCQ lần thứ hai theo đáy xiên AN và chiều cao s để rút ra s<sup>2</sup>):</b> Do đối xứng quay <code>90°</code>, hai đường <code>BP</code> và <code>DM</code> vuông góc với cả <code>AN</code> lẫn <code>CQ</code>, nên khoảng cách vuông góc giữa hai cạnh song song <code>AN</code> và <code>CQ</code> đúng bằng cạnh <code>s</code> của hình vuông lõi! Áp dụng Định lý Pythagore cho tam giác vuông <code>△ABN</code>: <code>AN<sup>2</sup> = 10<sup>2</sup> + 5<sup>2</sup> = 100 + 25 = 125</code>:</p>
<div class="math-block">S(ANCQ) = AN × s = 50 &nbsp;⇒&nbsp; AN<sup>2</sup> × s<sup>2</sup> = 50<sup>2</sup> &nbsp;⇔&nbsp; 125 × s<sup>2</sup> = 2500 &nbsp;⇒&nbsp; s<sup>2</sup> = ${frac('2500', '125')} = 20</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ bình phương hai vế của <code>AN × s = 50</code>, ta tìm thẳng diện tích <code>s<sup>2</sup> = 20 cm<sup>2</sup></code> mà không phải rút căn số vô tỉ <code>√125</code>! Cả hai cách đều khẳng định đáp số <b>20</b> <code>cm<sup>2</sup></code>.</p>`
  });

  upgradeDetailedV26('214-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>90</b> <code>cm<sup>2</sup></code>. Trên hình vuông cạnh <code>15 cm</code>, hình bình hành <code>ANCQ</code> có diện tích <code>10 × 15 = 150 cm<sup>2</sup></code> và bình phương cạnh xiên <code>AN<sup>2</sup> = 250</code>; từ <code>AN<sup>2</sup> × s<sup>2</sup> = 150<sup>2</sup></code> suy ra diện tích lõi <code>s<sup>2</sup> = 22500 ÷ 250 = 90 cm<sup>2</sup></code>.`,
    answerCalcHtml: `Dùng diện tích hình bình hành <code>ANCQ</code>: <code>AN × s = 10 × 15 = 150</code> <code>⇒ (15<sup>2</sup> + 5<sup>2</sup>) × s<sup>2</sup> = 150<sup>2</sup></code> <code>⇒ 250 × s<sup>2</sup> = 22500</code> <code>⇒ s<sup>2</sup> =</code> <b>90</b> <code>cm<sup>2</sup></code>.`,
    answerVerifyHtml: `Kiểm chứng bằng bù trừ 4 tam giác biên: <code>225 − 4 × (${frac('15 × 5', '2')} − ${frac('1', '10')} × ${frac('15 × 5', '2')}) = 225 − 4 × (37.5 − 3.75) = 225 − 135 = 90 cm<sup>2</sup></code>.`,
    solutionHtml: `<p><b>Bước 1 (Chứng minh hình vuông lõi cạnh s và nhận diện hình bình hành trung gian ANCQ):</b> Trên hình vuông lớn <code>ABCD</code> cạnh <code>15 cm</code> (diện tích <code>15 × 15 = 225 cm<sup>2</sup></code>), bốn điểm <code>M, N, P, Q</code> được lấy theo cùng chiều quay với <code>AM = BN = CP = DQ = 5 cm</code>:</p>
<ul>
  <li>Phép quay <code>90°</code> quanh tâm hình vuông lớn biến bốn đoạn thẳng <code>AN → BP → CQ → DM → AN</code> nối tiếp nhau, nên <code>AN ∥ CQ</code>, <code>BP ∥ DM</code> và <code>AN ⊥ BP</code>. Miền tứ giác ở giữa có 4 góc vuông và 4 cạnh bằng nhau là một <b>hình vuông lõi</b> cạnh <code>s</code> (diện tích <code>S<sub>lõi</sub> = s<sup>2</sup></code>).</li>
  <li>Trên hai cạnh đối diện <code>AD</code> và <code>BC</code>: ta có <code>AQ = AD − DQ = 15 − 5 = 10 cm</code> và <code>NC = BC − BN = 15 − 5 = 10 cm</code>. Vì <code>AQ ∥ NC</code> và <code>AQ = NC = 10 cm</code> nên tứ giác <code>ANCQ</code> là một <b>hình bình hành</b>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tứ giác <code>ANCQ</code> là hình bình hành và khoảng cách vuông góc giữa hai cạnh song song <code>AN, CQ</code> của nó đúng bằng cạnh lõi <code>s</code>.</p>
<p><b>Bước 2 (Tính diện tích hình bình hành ANCQ theo hai đáy khác nhau để lập phương trình tìm s<sup>2</sup>):</b> Ta biểu diễn diện tích của cùng hình bình hành <code>ANCQ</code> bằng hai công thức "Đáy × Chiều cao":</p>
<ul>
  <li><b>Cách tính 1 (theo đáy đứng <code>AQ = 10 cm</code>):</b> Chiều cao hạ vuông góc từ <code>NC</code> sang <code>AQ</code> chính là cạnh ngang <code>AB = 15 cm</code> ⇒ <code>S(ANCQ) = 10 × 15 = 150</code> (<code>cm<sup>2</sup></code>).</li>
  <li><b>Cách tính 2 (theo đáy xiên <code>AN</code>):</b> Chiều cao hạ vuông góc giữa <code>AN</code> và <code>CQ</code> chính là cạnh <code>s</code> của hình vuông lõi ⇒ <code>S(ANCQ) = AN × s</code>. Trong tam giác vuông <code>△ABN</code> (vuông tại <code>B</code>), Định lý Pythagore cho <code>AN<sup>2</sup> = AB<sup>2</sup> + BN<sup>2</sup> = 15<sup>2</sup> + 5<sup>2</sup></code>.</li>
</ul>
<div class="math-block">AN × s = 150 &nbsp;⇔&nbsp; AN<sup>2</sup> × s<sup>2</sup> = 150<sup>2</sup> &nbsp;⇔&nbsp; (15<sup>2</sup> + 5<sup>2</sup>) × s<sup>2</sup> = 150<sup>2</sup></div>
<p>✅ <b>Chốt Bước 2:</b> Bình phương hai vế của đẳng thức diện tích ta có phương trình <code>(15<sup>2</sup> + 5<sup>2</sup>) × s<sup>2</sup> = 150<sup>2</sup></code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép bình phương, cộng và chia để tìm diện tích lõi s<sup>2</sup>):</b> Ta tính từng con số cụ thể không nhảy bước:</p>
<ul>
  <li><b>Tính bình phương cạnh xiên <code>AN<sup>2</sup></code>:</b> <code>15<sup>2</sup> + 5<sup>2</sup> = 225 + 25 = 250</code>.</li>
  <li><b>Tính bình phương diện tích hình bình hành <code>150<sup>2</sup></code>:</b> <code>150 × 150 = 22500</code>.</li>
  <li><b>Thay vào phương trình:</b> <code>250 × s<sup>2</sup> = 22500</code>.</li>
  <li><b>Chia hai vế cho <code>250</code>:</b> Rút gọn một chữ số <code>0</code> ở cả tử và mẫu được <code>s<sup>2</sup> = ${frac('2250', '25')}</code>; vì <code>225 ÷ 25 = 9</code> nên <code>2250 ÷ 25 = 90</code> (<code>cm<sup>2</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Diện tích hình vuông nhỏ ở chính giữa là <code>S<sub>lõi</sub> = s<sup>2</sup> = 90 cm<sup>2</sup></code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta đối chiếu công thức tổng quát của họ bài toán cối xay gió và kiểm tra chiều biến thiên vật lý:</p>
<ul>
  <li>Khi điểm chia cách đỉnh tỉ lệ <code>${frac('1', '3')}</code> cạnh lớn (so với <code>${frac('1', '2')}</code> ở Đề 3), bốn nhát cắt lùi ra sát 4 mép ngoài hơn nên lõi vuông phải phình to hơn <code>${frac('1', '5')}</code> diện tích; thực tế <code>${frac('90', '225')} = ${frac('2', '5')} = 40%</code> hoàn toàn hợp lý!</li>
  <li>Cạnh lõi <code>s = √90 = 3√10 cm</code> nhân với <code>AN = √250 = 5√10 cm</code> cho <code>3√10 × 5√10 = 15 × 10 = 150 cm<sup>2</sup></code> (khớp 100% diện tích <code>ANCQ</code>!).</li>
</ul>
<p>Vậy diện tích của hình vuông nhỏ ở chính giữa là <b>90</b> <code>cm<sup>2</sup></code>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Tính tổng diện tích 4 tam giác vuông lớn ốp sát 4 cạnh ngoài của hình vuông ABCD):</b> Hình vuông <code>ABCD</code> có tổng diện tích là <code>15 × 15 = 225 cm<sup>2</sup></code>. Bốn đường cắt <code>AN, BP, CQ, DM</code> tạo với 4 cạnh ngoài bốn tam giác vuông lớn bằng nhau là <code>△ABN, △BCP, △CDQ, △DAM</code>:</p>
<ul>
  <li>Mỗi tam giác vuông lớn có hai cạnh góc vuông là <code>15 cm</code> và <code>5 cm</code>, cạnh huyền bình phương <code>15<sup>2</sup> + 5<sup>2</sup> = 250</code>, và diện tích bằng <code>${frac('15 × 5', '2')} = 37.5</code> (<code>cm<sup>2</sup></code>).</li>
  <li>Tổng diện tích của cả <code>4</code> tam giác vuông lớn là <code>4 × 37.5 = 150</code> (<code>cm<sup>2</sup></code>).</li>
</ul>
<p><b>Bước 2 (Trừ bỏ 4 tam giác vuông nhỏ bị chồng 2 lớp ở 4 góc bằng tỉ số đồng dạng):</b> Bốn tam giác vuông lớn này phủ kín toàn bộ miền nằm ngoài hình vuông lõi, nhưng cứ hai tam giác kề nhau lại đè chồng lên nhau tại một tam giác vuông nhỏ (ví dụ <code>△ABN</code> và <code>△DAM</code> giao nhau tại tam giác vuông <code>△AMH</code> vuông tại giao điểm <code>H</code> của <code>AN ⊥ DM</code>):</p>
<div class="math-block">△AMH ∼ △DAM (g.g) &nbsp;⇒&nbsp; ${frac('S(△AMH)', 'S(△DAM)')} = ${frac('AM<sup>2</sup>', 'DM<sup>2</sup>')} = ${frac('5<sup>2</sup>', '250')} = ${frac('25', '250')} = ${frac('1', '10')}</div>
<ul>
  <li>Suy ra diện tích mỗi tam giác vuông nhỏ bị đếm lặp 2 lần là <code>37.5 × ${frac('1', '10')} = 3.75</code> (<code>cm<sup>2</sup></code>), tổng 4 góc chồng là <code>4 × 3.75 = 15</code> (<code>cm<sup>2</sup></code>).</li>
  <li>Theo Nguyên lý Bù trừ, diện tích phần viền ngoài lõi thực sự bằng <code>150 − 15 = 135</code> (<code>cm<sup>2</sup></code>), nên diện tích lõi là <code>225 − 135 = 90</code> (<code>cm<sup>2</sup></code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể cắt 4 tam giác nhỏ <code>3.75 cm<sup>2</sup></code> ghép bù vào các hình thang cạnh bên để chia hình lớn thành các mảnh đồng dạng — cả hai con đường đều hội tụ chính xác tại <b>90</b> <code>cm<sup>2</sup></code>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 211 (L7 • CĐ 06): ĐA GIÁC LƯỚI NGUYÊN & ĐỊNH LÝ PICK
  // =========================================================================

  upgradeDetailedV26('211-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>21</b> (đơn vị diện tích). Đóng khung hình chữ nhật nhỏ nhất bao quanh tứ giác <code>ABCD</code> có kích thước <code>6 × 5 = 30</code> rồi trừ đi 3 tam giác vuông thừa ở biên có diện tích lần lượt là <code>3</code>, <code>4</code> và <code>2</code>, ta được <code>30 − (3 + 4 + 2) = 21</code>.`,
    answerCalcHtml: `Dùng phương pháp đóng khung chữ nhật <code>[1..7] × [1..6]</code>: <code>S<sub>ABCD</sub> = 6 × 5 − (${frac('6 × 1', '2')} + ${frac('2 × 4', '2')} + ${frac('4 × 1', '2')}) = 30 − (3 + 4 + 2) =</code> <b>21</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng Định lý Pick: tứ giác có <code>B = 8</code> điểm biên và <code>I = 18</code> điểm trong, cho diện tích <code>S = 18 + 8 ÷ 2 − 1 = 21</code> khớp tuyệt đối.`,
    solutionHtml: `<p><b>Bước 1 (Dựng khung hình chữ nhật nhỏ nhất có cạnh song song trục tọa độ bao kín ABCD):</b> Quan sát tọa độ bốn đỉnh <code>A(1, 1)</code>, <code>B(7, 2)</code>, <code>C(5, 6)</code> và <code>D(1, 5)</code> trên lưới ô vuông đơn vị:</p>
<ul>
  <li>Hoành độ <code>x</code> nhỏ nhất của các đỉnh là <code>x<sub>min</sub> = 1</code> (tại <code>A</code> và <code>D</code>), hoành độ lớn nhất là <code>x<sub>max</sub> = 7</code> (tại <code>B</code>) ⇒ bề ngang của khung bằng <code>7 − 1 = 6</code> ô.</li>
  <li>Tung độ <code>y</code> nhỏ nhất là <code>y<sub>min</sub> = 1</code> (tại <code>A</code>), tung độ lớn nhất là <code>y<sub>max</sub> = 6</code> (tại <code>C</code>) ⇒ bề cao của khung bằng <code>6 − 1 = 5</code> ô.</li>
  <li>Diện tích toàn bộ khung hình chữ nhật bao ngoài <code>[1..7] × [1..6]</code> là: <code>S<sub>khung</sub> = 6 × 5 = 30</code> (đơn vị diện tích).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khung hình chữ nhật bao kín tứ giác <code>ABCD</code> có diện tích <code>S<sub>khung</sub> = 30</code>.</p>
<p><b>Bước 2 (Nhận diện chính xác các miền thừa nằm ngoài tứ giác ABCD nhưng trong khung chữ nhật):</b> Đi một vòng quanh bốn cạnh của tứ giác <code>ABCD</code> để đối chiếu với bốn mép của khung chữ nhật:</p>
<ul>
  <li><b>Cạnh trái <code>DA</code> nối <code>D(1, 5)</code> và <code>A(1, 1)</code>:</b> Cả hai đỉnh cùng có hoành độ <code>x = 1</code> nên đoạn <code>DA</code> trùng khít lên mép trái của khung (không có phần thừa nào ở bên trái!).</li>
  <li><b>Góc dưới-phải dưới cạnh <code>AB</code> (vuông tại <code>(7, 1)</code>):</b> Là tam giác vuông có hai cạnh góc vuông <code>7 − 1 = 6</code> và <code>2 − 1 = 1</code>.</li>
  <li><b>Góc trên-phải cạnh <code>BC</code> (vuông tại <code>(7, 6)</code>):</b> Là tam giác vuông có hai cạnh góc vuông <code>7 − 5 = 2</code> và <code>6 − 2 = 4</code>.</li>
  <li><b>Góc trên-trái trên cạnh <code>CD</code> (vuông tại <code>(1, 6)</code>):</b> Là tam giác vuông có hai cạnh góc vuông <code>5 − 1 = 4</code> và <code>6 − 5 = 1</code>.</li>
</ul>
<div class="math-block">S<sub>ABCD</sub> = S<sub>khung</sub> − (S<sub>dưới</sub> + S<sub>phải</sub> + S<sub>trên</sub>) = 30 − (${frac('6 × 1', '2')} + ${frac('2 × 4', '2')} + ${frac('4 × 1', '2')})</div>
<p>✅ <b>Chốt Bước 2:</b> Phần nằm ngoài tứ giác trong khung chữ nhật gồm đúng <code>3</code> tam giác vuông không chồng lấn ở 3 góc.</p>
<p><b>Bước 3 (Tính diện tích từng tam giác vuông góc và thực hiện phép trừ tuần tự):</b> Ta tính riêng từng mảnh thừa rồi trừ khỏi diện tích khung:</p>
<ul>
  <li><b>Diện tích tam giác dưới cạnh <code>AB</code>:</b> <code>S<sub>dưới</sub> = (6 × 1) ÷ 2 = 3</code>.</li>
  <li><b>Diện tích tam giác bên phải cạnh <code>BC</code>:</b> <code>S<sub>phải</sub> = (2 × 4) ÷ 2 = 8 ÷ 2 = 4</code>.</li>
  <li><b>Diện tích tam giác phía trên cạnh <code>CD</code>:</b> <code>S<sub>trên</sub> = (4 × 1) ÷ 2 = 2</code>.</li>
  <li><b>Tổng diện tích ba mảnh thừa và diện tích tứ giác:</b> Tổng phần thừa là <code>3 + 4 + 2 = 9</code>, suy ra <code>S<sub>ABCD</sub> = 30 − 9 = 21</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Diện tích của tứ giác lồi <code>ABCD</code> bằng <code>21</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cách kẻ đường chéo <code>AC</code> chia tứ giác <code>ABCD</code> thành hai tam giác <code>△ADC</code> và <code>△ABC</code>:</p>
<ul>
  <li>Tam giác <code>△ADC</code> có đáy thẳng đứng <code>AD = 5 − 1 = 4</code> (trên đường <code>x = 1</code>) và chiều cao ngang từ <code>C(5, 6)</code> tới đường <code>x = 1</code> bằng <code>5 − 1 = 4</code> ⇒ diện tích <code>S(△ADC) = (4 × 4) ÷ 2 = 8</code>.</li>
  <li>Tam giác <code>△ABC</code> (<code>A(1, 1), B(7, 2), C(5, 6)</code>) đặt trong khung <code>6 × 5 = 30</code> trừ 3 góc <code>(3 + 4 + 10 = 17)</code> có diện tích <code>30 − 17 = 13</code>; cộng lại <code>8 + 13 = 21</code> (khớp tuyệt đối 100%!).</li>
</ul>
<p>Vậy diện tích của tứ giác <code>ABCD</code> là <b>21</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Đếm số nút lưới nguyên B nằm trên 4 cạnh biên bằng quy tắc ƯCLN):</b> Trên lưới nguyên, đoạn thẳng nối <code>(x<sub>1</sub>, y<sub>1</sub>)</code> với <code>(x<sub>2</sub>, y<sub>2</sub>)</code> có độ lệch <code>Δx = |x<sub>2</sub> − x<sub>1</sub>|</code>, <code>Δy = |y<sub>2</sub> − y<sub>1</sub>|</code> luôn được các nút lưới chia thành đúng <code>ƯCLN(Δx, Δy)</code> đoạn nhỏ bằng nhau. Đi một vòng khép kín <code>A → B → C → D → A</code>:</p>
<ul>
  <li>Cạnh <code>AB</code> (<code>Δx = 6, Δy = 1</code>) có <code>ƯCLN(6, 1) = 1</code> đoạn; cạnh <code>BC</code> (<code>Δx = 2, Δy = 4</code>) có <code>ƯCLN(2, 4) = 2</code> đoạn (chứa thêm trung điểm <code>(6, 4)</code>).</li>
  <li>Cạnh <code>CD</code> (<code>Δx = 4, Δy = 1</code>) có <code>ƯCLN(4, 1) = 1</code> đoạn; cạnh đứng <code>DA</code> (<code>Δx = 0, Δy = 4</code>) có <code>4</code> đoạn ⇒ tổng số điểm nguyên trên biên là <code>B = 1 + 2 + 1 + 4 = 8</code> điểm.</li>
</ul>
<p><b>Bước 2 (Đếm số nút lưới nguyên I nằm hẳn bên trong tứ giác và áp dụng Định lý Pick):</b> Quét theo từng đường thẳng đứng <code>x = 2, 3, 4, 5, 6</code> nằm giữa biên trái <code>x = 1</code> và đỉnh phải <code>x = 7</code>:</p>
<ul>
  <li>Ở cả <code>4</code> cột <code>x = 2, 3, 4, 5</code>: cạnh dưới <code>AB</code> nằm dưới mức <code>y = 2</code> còn cạnh trên <code>CD</code> nằm trên mức <code>y = 5</code>, nên mỗi cột chứa trọn <code>4</code> nút nguyên <code>y ∈ {2, 3, 4, 5}</code> ⇒ có <code>4 × 4 = 16</code> điểm.</li>
  <li>Ở cột <code>x = 6</code>: nằm trên <code>AB</code> (<code>y &gt; 1.83</code>) và nằm dưới điểm biên <code>(6, 4)</code> của <code>BC</code> nên chứa đúng <code>2</code> nút nguyên là <code>(6, 2)</code> và <code>(6, 3)</code> ⇒ tổng điểm trong <code>I = 16 + 2 = 18</code> điểm.</li>
</ul>
<div class="math-block">S = I + ${frac('B', '2')} − 1 = 18 + ${frac('8', '2')} − 1 = 18 + 4 − 1 = 21</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Định lý Pick cho kết quả <code>21</code> trùng khít 100% với phương pháp đóng khung bù trừ hình chữ nhật ở Cách 1! Đáp số: <b>21</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Sắp xếp tọa độ 4 đỉnh theo chiều ngược kim đồng hồ để lập bảng Dây giày Shoelace):</b> Công thức Dây giày (Shoelace) của Hình học tính toán thực chất là phép cộng – trừ đại số các hình thang vuông chiếu từ từng cạnh xuống trục hoành. Ta xếp 4 đỉnh theo vòng ngược kim đồng hồ và lặp lại đỉnh xuất phát ở cuối danh sách: <code>A(1, 1) → B(7, 2) → C(5, 6) → D(1, 5) → A(1, 1)</code>:</p>
<ul>
  <li><b>Nhóm tích chéo xuống (<code>x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + x<sub>3</sub>y<sub>4</sub> + x<sub>4</sub>y<sub>1</sub></code>):</b> Lấy hoành độ điểm trước nhân tung độ điểm liền sau: <code>1 × 2 + 7 × 6 + 5 × 5 + 1 × 1</code>.</li>
  <li><b>Nhóm tích chéo lên (<code>y<sub>1</sub>x<sub>2</sub> + y<sub>2</sub>x<sub>3</sub> + y<sub>3</sub>x<sub>4</sub> + y<sub>4</sub>x<sub>1</sub></code>):</b> Lấy tung độ điểm trước nhân hoành độ điểm liền sau: <code>1 × 7 + 2 × 5 + 6 × 1 + 5 × 1</code>.</li>
</ul>
<p><b>Bước 2 (Tính tổng từng nhóm tích và áp dụng công thức một nửa hiệu tuyệt đối):</b> Thay các tích vừa liệt kê vào công thức diện tích đa giác Shoelace:</p>
<div class="math-block">S = ${frac('1', '2')} × |(2 + 42 + 25 + 1) − (7 + 10 + 6 + 5)| = ${frac('1', '2')} × |70 − 28| = ${frac('42', '2')} = 21</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn có thể thử xuất phát từ bất kỳ đỉnh nào (chẳng hạn <code>B → C → D → A → B</code>) hoặc đi thuận chiều kim đồng hồ (khi đó hiệu bên trong trị tuyệt đối đổi dấu thành <code>|28 − 70| = 42</code>), nửa trị tuyệt đối vẫn luôn cho đúng diện tích <b>21</b>.</p>`
  });

  upgradeDetailedV26('211-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>193 điểm</b> nguyên. Tam giác vuông <code>OAB</code> có diện tích <code>S = 216</code> và số điểm nguyên trên 3 cạnh biên là <code>B = 24 + 18 + 6 = 48</code>; áp dụng Định lý Pick đảo thu được <code>I = 216 − 24 + 1 = 193</code> điểm nguyên.`,
    answerCalcHtml: `Tính diện tích và điểm biên: <code>S = ${frac('24 × 18', '2')} = 216</code>, <code>B = 24 + 18 + 6 = 48</code> <code>⇒ I = S − ${frac('B', '2')} + 1 = 216 − 24 + 1 =</code> <b>193 điểm</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng đối xứng hình chữ nhật <code>24 × 18</code>: bên trong lòng chữ nhật có <code>23 × 17 = 391</code> điểm nguyên, trừ <code>5</code> điểm nằm trên đường chéo rồi chia đôi được <code>(391 − 5) ÷ 2 = 193</code> điểm.`,
    solutionHtml: `<p><b>Bước 1 (Tính diện tích S của tam giác vuông OAB và đếm số đoạn nguyên trên cạnh huyền AB):</b> Tam giác <code>OAB</code> vuông tại gốc tọa độ <code>O(0, 0)</code> với hai cạnh góc vuông nằm dọc hai trục tọa độ là <code>OA = 24</code> và <code>OB = 18</code>:</p>
<ul>
  <li><b>Diện tích tam giác <code>OAB</code>:</b> <code>S = ${frac('24 × 18', '2')} = 12 × 18 = 216</code> (đơn vị diện tích).</li>
  <li><b>Phân tích cạnh huyền nối <code>B(0, 18)</code> xuống <code>A(24, 0)</code>:</b> Độ lệch ngang là <code>Δx = 24</code>, độ lệch dọc là <code>Δy = 18</code>. Ước chung lớn nhất của hai số này là <code>ƯCLN(24, 18) = 6</code>.</li>
  <li>Điều đó có nghĩa là cứ lùi ngang <code>24 ÷ 6 = 4</code> ô và hạ xuống <code>18 ÷ 6 = 3</code> ô thì cạnh huyền lại đi trúng đúng <code>1</code> nút lưới nguyên! Cụ thể các nút nguyên trên đoạn <code>BA</code> là <code>(0, 18), (4, 15), (8, 12), (12, 9), (16, 6), (20, 3), (24, 0)</code> — chia cạnh <code>BA</code> thành đúng <code>6</code> đoạn nhỏ bằng nhau.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tam giác có diện tích <code>S = 216</code> và cạnh huyền <code>AB</code> được các điểm nguyên chia thành <code>6</code> đoạn.</p>
<p><b>Bước 2 (Tính tổng số điểm nguyên B trên toàn chu vi 3 cạnh và rút công thức Pick đảo):</b> Khi đi một vòng khép kín quanh biên <code>O → A → B → O</code> (mỗi đoạn đơn vị ứng với 1 đầu mút nên tổng số điểm biên bằng tổng số đoạn nguyên trên 3 cạnh):</p>
<ul>
  <li>Cạnh đáy <code>OA</code> trên trục hoành dài <code>24</code> ô đóng góp <code>24</code> đoạn nguyên; cạnh đứng <code>OB</code> trên trục tung dài <code>18</code> ô đóng góp <code>18</code> đoạn nguyên; cạnh huyền <code>AB</code> đóng góp <code>6</code> đoạn nguyên ⇒ tổng điểm biên là <code>B = 24 + 18 + 6 = 48</code> điểm.</li>
  <li>Từ công thức Định lý Pick <code>S = I + ${frac('B', '2')} − 1</code>, chuyển vế rút số điểm nằm hẳn bên trong <code>I</code>:</li>
</ul>
<div class="math-block">I = S − ${frac('B', '2')} + 1 = 216 − ${frac('48', '2')} + 1</div>
<p>✅ <b>Chốt Bước 2:</b> Biểu thức xác định số điểm nguyên nằm hẳn bên trong là <code>I = 216 − 48 ÷ 2 + 1</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép chia, trừ và cộng để tìm I):</b> Ta tính từng nấc rõ ràng:</p>
<ul>
  <li>Chia đôi số điểm biên: <code>48 ÷ 2 = 24</code>.</li>
  <li>Lấy diện tích tam giác trừ nửa số điểm biên: <code>216 − 24 = 192</code>.</li>
  <li>Cộng thêm <code>1</code> theo Định lý Pick đảo: <code>I = 192 + 1 = 193</code> (điểm nguyên).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Có tất cả <code>193</code> điểm tọa độ nguyên nằm hẳn bên trong tam giác <code>OAB</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng hoàn toàn độc lập mà không dùng Định lý Pick bằng phép ghép đối xứng thành <b>Hình chữ nhật 24 × 18</b>:</p>
<ul>
  <li>Xét hình chữ nhật <code>[0..24] × [0..18]</code>: các điểm nguyên nằm hẳn bên trong lòng hình chữ nhật có <code>x ∈ {1, 2, ..., 23}</code> (<code>23</code> giá trị) và <code>y ∈ {1, 2, ..., 17}</code> (<code>17</code> giá trị), tổng cộng có <code>23 × 17 = 391</code> điểm.</li>
  <li>Đường chéo <code>AB</code> chia hình chữ nhật thành <code>2</code> tam giác vuông bằng hệt nhau và đi xuyên qua đúng <code>6 − 1 = 5</code> điểm nguyên bên trong lòng chữ nhật là <code>(4, 15), (8, 12), (12, 9), (16, 6), (20, 3)</code>. Loại bỏ <code>5</code> điểm nằm trên đường chéo rồi chia đôi: <code>(391 − 5) ÷ 2 = 386 ÷ 2 = 193</code> điểm (khớp 100%!).</li>
</ul>
<p>Vậy có đúng <b>193 điểm</b> nguyên nằm hẳn bên trong tam giác <code>OAB</code>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Viết điều kiện tung độ nguyên bên dưới cạnh huyền AB theo từng cột x = 1..23):</b> Đoạn thẳng nối <code>B(0, 18)</code> với <code>A(24, 0)</code> có phương trình đoạn chắn <code>${frac('x', '24')} + ${frac('y', '18')} = 1</code>, hay rút gọn <code>y = 18 − ${frac('3', '4')}x</code>. Một điểm nguyên <code>(x, y)</code> nằm hẳn bên trong tam giác khi <code>1 ≤ x ≤ 23</code> và <code>1 ≤ y &lt; 18 − ${frac('3', '4')}x</code>:</p>
<ul>
  <li><b>Nhóm 5 cột chia hết cho 4 (<code>x = 4, 8, 12, 16, 20</code>):</b> Khi đó <code>18 − ${frac('3', '4')}x</code> nhận giá trị nguyên đúng trên cạnh huyền là <code>15, 12, 9, 6, 3</code>. Vì không lấy điểm trên cạnh nên số giá trị nguyên dương của <code>y</code> nhỏ hơn biên trên lần lượt là <code>14, 11, 8, 5, 2</code>.</li>
  <li><b>Nhóm 6 cụm, mỗi cụm gồm 3 cột không chia hết cho 4:</b> Cụm đầu <code>x = 1, 2, 3</code> có biên trên <code>17.25, 16.5, 15.75</code> nên số điểm nguyên lần lượt là <code>17 + 16 + 15 = 48</code>; mỗi cụm kế tiếp khi <code>x</code> tăng thêm <code>4</code> thì mỗi cột giảm đúng <code>3</code> điểm (cả cụm 3 cột giảm <code>3 × 3 = 9</code> điểm), lập thành dãy <code>48, 39, 30, 21, 12, 3</code>.</li>
</ul>
<p><b>Bước 2 (Cộng tổng hai nhóm cấp số cộng để tìm tổng số điểm nguyên trong cả 23 cột):</b> Ta tính riêng tổng của 5 cột chẵn bội của 4 và tổng của 6 cụm lẻ:</p>
<div class="math-block">I = (14 + 11 + 8 + 5 + 2) + (48 + 39 + 30 + 21 + 12 + 3) = 40 + ${frac('(48 + 3) × 6', '2')} = 40 + 153 = 193</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách đếm trực tiếp từng cột dọc theo chu kỳ 4 đơn vị vừa cho thấy tận mắt tọa độ mọi điểm nguyên bên trong, vừa khớp tuyệt đối với kết quả <b>193 điểm</b> của Định lý Pick đảo.</p>`
  });

  upgradeDetailedV26('211-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>12</b> (đơn vị diện tích). Ngôi sao 4 cánh trên lưới <code>6 × 6</code> có <code>B = 8</code> điểm nguyên trên biên và <code>I = 9</code> điểm nguyên bên trong; theo Định lý Pick, diện tích ngôi sao là <code>9 + 4 − 1 = 12</code>.`,
    answerCalcHtml: `Áp dụng Định lý Pick với <code>I = 9</code> điểm trong và <code>B = 8</code> điểm biên: <code>S = I + ${frac('B', '2')} − 1 = 9 + ${frac('8', '2')} − 1 = 9 + 4 − 1 =</code> <b>12</b>.`,
    answerVerifyHtml: `Kiểm chứng cắt ghép hình học: nối 4 đỉnh lõm tách ngôi sao thành 1 hình vuông tâm diện tích <code>4</code> và 4 tam giác cánh diện tích <code>2</code>, tổng <code>4 + 4 × 2 = 12</code>.`,
    solutionHtml: `<p><b>Bước 1 (Kiểm tra độ lệch tọa độ của cả 8 cạnh viền để đếm chính xác số điểm biên B):</b> Ngôi sao 4 cánh là một đa giác đơn khép kín gồm <code>8</code> đoạn thẳng nối lần lượt <code>8</code> đỉnh nút lưới: <code>(3, 6) → (4, 4) → (6, 3) → (4, 2) → (3, 0) → (2, 2) → (0, 3) → (2, 4) → (3, 6)</code>:</p>
<ul>
  <li>Xét cạnh thứ nhất từ <code>(3, 6)</code> xuống <code>(4, 4)</code>: độ lệch ngang là <code>Δx = |4 − 3| = 1</code>, độ lệch dọc là <code>Δy = |4 − 6| = 2</code>.</li>
  <li>Kiểm tra tương tự cho cả <code>7</code> cạnh còn lại: mọi cạnh của ngôi sao đều là đường chéo của một ô chữ nhật <code>1 × 2</code> hoặc <code>2 × 1</code> (một chiều lệch <code>1</code>, một chiều lệch <code>2</code>).</li>
  <li>Vì <code>ƯCLN(1, 2) = 1</code>, không có bất kỳ cạnh nào chứa thêm điểm tọa độ nguyên ở khoảng giữa hai đầu mút! Do đó tổng số điểm nguyên trên toàn đường biên chính bằng <code>8</code> đỉnh của ngôi sao: <code>B = 8</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Đa giác ngôi sao có đúng <code>B = 8</code> điểm nút lưới nguyên trên đường biên.</p>
<p><b>Bước 2 (Đếm số nút lưới nguyên I nằm hẳn bên trong ngôi sao nhờ đối xứng chữ thập):</b> Ngôi sao nhận điểm chính giữa khung lưới <code>(3, 3)</code> làm tâm đối xứng và nhận hai đường thẳng <code>x = 3</code>, <code>y = 3</code> làm hai trục đối xứng:</p>
<ul>
  <li><b>Tại chính tâm ngôi sao:</b> Có <code>1</code> điểm nguyên là <code>(3, 3)</code>.</li>
  <li><b>Trên trục cánh Trên (<code>x = 3</code>, đi từ tâm lên đỉnh nhọn <code>(3, 6)</code>):</b> Có đúng <code>2</code> điểm nguyên bên trong là <code>(3, 4)</code> và <code>(3, 5)</code>.</li>
  <li><b>Trên 3 trục cánh Dưới, Phải, Trái còn lại:</b> Do đối xứng quay <code>90°</code>, mỗi cánh cũng chứa đúng <code>2</code> điểm nguyên bên trong là <code>{(3, 2), (3, 1)}</code>, <code>{(4, 3), (5, 3)}</code> và <code>{(2, 3), (1, 3)}</code>. Các điểm chéo lân cận tâm là <code>(2, 2), (4, 2), (4, 4), (2, 4)</code> đều chính là <code>4</code> đỉnh hõm nằm trên biên nên không tính vào <code>I</code>!</li>
</ul>
<div class="math-block">I = 1 + 4 × 2 = 9, &nbsp; B = 8 &nbsp;⇒&nbsp; S = I + ${frac('B', '2')} − 1 = 9 + ${frac('8', '2')} − 1</div>
<p>✅ <b>Chốt Bước 2:</b> Bên trong lòng ngôi sao có đúng <code>I = 9</code> điểm nguyên, kết hợp với <code>B = 8</code> điểm biên.</p>
<p><b>Bước 3 (Thay số vào công thức Định lý Pick để tính diện tích S):</b> Lưu ý Định lý Pick hoàn toàn áp dụng đúng cho cả đa giác lõm miễn là các đỉnh nguyên và biên không tự cắt nhau:</p>
<ul>
  <li>Tính một nửa số điểm biên: <code>8 ÷ 2 = 4</code>.</li>
  <li>Cộng với số điểm trong <code>I = 9</code>: <code>9 + 4 = 13</code>.</li>
  <li>Trừ đi hằng số <code>1</code> của công thức Pick: <code>S = 13 − 1 = 12</code> (đơn vị diện tích).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Diện tích của ngôi sao 4 cánh đối xứng bằng <code>12</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cách trừ phần bên ngoài ngôi sao khỏi toàn bộ khung lưới lớn <code>6 × 6</code> (diện tích <code>36</code>):</p>
<ul>
  <li>Phần bên ngoài ngôi sao ở mỗi góc phần tư (ví dụ góc trên-phải <code>[3..6] × [3..6]</code> diện tích <code>9</code>) là một hình chữ L khuyết gồm hình vuông góc <code>[4..6] × [4..6]</code> diện tích <code>2 × 2 = 4</code> cộng với hai tam giác vuông cạnh <code>1 × 2</code> (diện tích mỗi tam giác là <code>1</code>), tổng mỗi góc phần tư bên ngoài rộng <code>4 + 1 + 1 = 6</code>.</li>
  <li>Trừ cả 4 góc bên ngoài khỏi khung <code>6 × 6</code>: <code>36 − 4 × 6 = 36 − 24 = 12</code> (khớp tuyệt đối 100%!).</li>
</ul>
<p>Vậy diện tích của ngôi sao 4 cánh là <b>12</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Kẻ 4 đoạn nối các đỉnh hõm để chia ngôi sao thành 1 Hình vuông lõi và 4 Tam giác cánh):</b> Quan sát tọa độ của <code>4</code> đỉnh hõm vào phía trong của ngôi sao là <code>M(2, 4)</code>, <code>N(4, 4)</code>, <code>P(4, 2)</code> và <code>Q(2, 2)</code>. Khi nối vòng <code>M – N – P – Q – M</code> dọc theo đúng các đường lưới ngang <code>y = 4, y = 2</code> và dọc <code>x = 2, x = 4</code>, ngôi sao được tách khít thành <code>5</code> mảnh cơ bản rời nhau:</p>
<ul>
  <li><b>Mảnh trung tâm <code>MNPQ</code>:</b> Là một hình vuông có cạnh ngang <code>4 − 2 = 2</code> ô và cạnh dọc <code>4 − 2 = 2</code> ô.</li>
  <li><b>Bốn mảnh cánh ở 4 hướng Trên, Phải, Dưới, Trái:</b> Là <code>4</code> tam giác cân bằng hệt nhau. Chẳng hạn cánh Trên có cạnh đáy <code>MN = 2</code> ô nằm trên đường <code>y = 4</code> và đỉnh nhọn tại <code>(3, 6)</code> nên chiều cao hạ vuông góc xuống đáy là <code>h = 6 − 4 = 2</code> ô.</li>
</ul>
<p><b>Bước 2 (Tính diện tích từng phần cơ bản và cộng tổng diện tích 5 mảnh):</b> Áp dụng công thức diện tích hình vuông và diện tích tam giác Lớp 7:</p>
<div class="math-block">S<sub>ngôi sao</sub> = S<sub>vuông tâm</sub> + 4 × S<sub>1 cánh</sub> = (2 × 2) + 4 × (${frac('2 × 2', '2')}) = 4 + 4 × 2 = 12</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhìn trên từng phần tư lưới <code>3 × 3</code> (diện tích <code>9</code>), phần thuộc ngôi sao gồm một ô vuông <code>1 × 1</code> ở tâm và hai nửa chữ nhật <code>1 × 2</code> (diện tích <code>1 + 1 + 1 = 3</code>), nhân <code>4</code> góc phần tư cũng cho <code>4 × 3 =</code> <b>12</b>!</p>`
  });

  upgradeDetailedV26('211-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>326 điểm</b> nguyên. Khung hình chữ nhật <code>30 × 26 = 780</code> trừ 3 tam giác vuông góc rộng <code>450</code> cho diện tích <code>S = 330</code>; số điểm nguyên trên 3 cạnh xiên là <code>B = 6 + 2 + 2 = 10</code>, nên Định lý Pick đảo cho <code>I = 330 − 5 + 1 = 326</code> điểm.`,
    answerCalcHtml: `Ta có <code>S = 30 × 26 − (180 + 130 + 140) = 330</code> và <code>B = ƯCLN(30,12) + ƯCLN(20,14) + ƯCLN(10,26) = 6 + 2 + 2 = 10</code> <code>⇒ I = 330 − ${frac('10', '2')} + 1 =</code> <b>326 điểm</b>.`,
    answerVerifyHtml: `Kiểm chứng diện tích bằng tích chéo từ gốc <code>O(0,0)</code>: <code>S = ${frac('|30 × 26 − 12 × 10|', '2')} = ${frac('780 − 120', '2')} = 330</code>; kiểm tra ngược Pick <code>326 + ${frac('10', '2')} − 1 = 330</code> khớp 100%.`,
    solutionHtml: `<p><b>Bước 1 (Đóng khung hình chữ nhật 30 × 26 để tính diện tích chính xác S của tam giác xiên OPQ):</b> Cả ba cạnh của tam giác <code>OPQ</code> với <code>O(0, 0)</code>, <code>P(30, 12)</code>, <code>Q(10, 26)</code> đều nằm xiên nên không thể nhân trực tiếp đáy với cao theo vạch lưới. Ta bao tam giác bằng khung hình chữ nhật <code>[0..30] × [0..26]</code> có diện tích <code>S<sub>khung</sub> = 30 × 26 = 780</code>, rồi trừ đi <code>3</code> tam giác vuông thừa ở 3 góc khung:</p>
<ul>
  <li><b>Tam giác vuông dưới cạnh <code>OP</code> (vuông tại <code>(30, 0)</code>):</b> Hai cạnh góc vuông <code>30</code> và <code>12</code> ⇒ diện tích <code>(30 × 12) ÷ 2 = 180</code>.</li>
  <li><b>Tam giác vuông trái cạnh <code>OQ</code> (vuông tại <code>(0, 26)</code>):</b> Hai cạnh góc vuông <code>10</code> và <code>26</code> ⇒ diện tích <code>(10 × 26) ÷ 2 = 130</code>.</li>
  <li><b>Tam giác vuông trên-phải cạnh <code>PQ</code> (vuông tại <code>(30, 26)</code>):</b> Cạnh ngang <code>30 − 10 = 20</code>, cạnh đứng <code>26 − 12 = 14</code> ⇒ diện tích <code>(20 × 14) ÷ 2 = 140</code>.</li>
  <li><b>Diện tích tam giác <code>OPQ</code>:</b> <code>S = 780 − (180 + 130 + 140) = 780 − 450 = 330</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tam giác xiên <code>OPQ</code> có diện tích chính xác là <code>S = 330</code>.</p>
<p><b>Bước 2 (Đếm tổng điểm nguyên B trên 3 cạnh xiên bằng ƯCLN và thiết lập Định lý Pick đảo):</b> Số đoạn lưới nguyên trên mỗi cạnh nối hai đỉnh nguyên bằng ước chung lớn nhất của độ lệch hoành độ <code>Δx</code> và độ lệch tung độ <code>Δy</code>:</p>
<ul>
  <li><b>Trên cạnh <code>OP</code> nối <code>(0, 0)</code> tới <code>(30, 12)</code>:</b> <code>Δx = 30</code>, <code>Δy = 12</code> ⇒ có <code>ƯCLN(30, 12) = 6</code> đoạn nguyên.</li>
  <li><b>Trên cạnh <code>PQ</code> nối <code>(30, 12)</code> tới <code>(10, 26)</code>:</b> <code>Δx = |10 − 30| = 20</code>, <code>Δy = |26 − 12| = 14</code> ⇒ có <code>ƯCLN(20, 14) = 2</code> đoạn nguyên.</li>
  <li><b>Trên cạnh <code>QO</code> nối <code>(10, 26)</code> về <code>(0, 0)</code>:</b> <code>Δx = 10</code>, <code>Δy = 26</code> ⇒ có <code>ƯCLN(10, 26) = 2</code> đoạn nguyên.</li>
</ul>
<div class="math-block">B = 6 + 2 + 2 = 10 &nbsp;⇒&nbsp; I = S − ${frac('B', '2')} + 1 = 330 − ${frac('10', '2')} + 1</div>
<p>✅ <b>Chốt Bước 2:</b> Toàn bộ chu vi tam giác chứa đúng <code>B = 10</code> điểm nguyên.</p>
<p><b>Bước 3 (Thực hiện tuần tự các phép tính số học tìm số điểm nằm hẳn bên trong I):</b> Thay <code>S = 330</code> và <code>B = 10</code> vào biểu thức Pick đảo:</p>
<ul>
  <li>Tính nửa số điểm biên: <code>10 ÷ 2 = 5</code>.</li>
  <li>Lấy diện tích trừ nửa số điểm biên: <code>330 − 5 = 325</code>.</li>
  <li>Cộng thêm <code>1</code>: <code>I = 325 + 1 = 326</code> (điểm nguyên).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Số điểm tọa độ nguyên nằm hẳn bên trong tam giác <code>OPQ</code> là <code>I = 326</code> điểm.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng cả danh sách <code>10</code> điểm biên cụ thể lẫn diện tích tích chéo để không thể sai sót:</p>
<ul>
  <li>Mười điểm nguyên trên biên gồm: <code>3</code> đỉnh <code>(0,0), (30,12), (10,26)</code> + <code>5</code> điểm chia 6 cạnh <code>OP</code> là <code>(5,2), (10,4), (15,6), (20,8), (25,10)</code> + <code>1</code> trung điểm <code>PQ</code> là <code>(20,19)</code> + <code>1</code> trung điểm <code>QO</code> là <code>(5,13)</code> = đủ đúng <code>10</code> điểm!</li>
  <li>Diện tích theo định thức tích chéo từ gốc <code>O(0,0)</code> là <code>${frac('|30 × 26 − 12 × 10|', '2')} = ${frac('780 − 120', '2')} = 330</code>; thay ngược <code>I = 326, B = 10</code> vào Pick cho <code>326 + 5 − 1 = 330</code> (khớp 100%!).</li>
</ul>
<p>Vậy có tất cả <b>326 điểm</b> tọa độ nguyên nằm hẳn bên trong tam giác <code>OPQ</code>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chứng minh công thức diện tích tích chéo S = 1/2 |x<sub>1</sub>y<sub>2</sub> − x<sub>2</sub>y<sub>1</sub>| và thu nhỏ tam giác tỉ lệ 1/2):</b> Nhận xét tất cả tọa độ của <code>P(30, 12)</code> và <code>Q(10, 26)</code> đều là số chẵn! Xét tam giác thu nhỏ một nửa <code>O(0, 0) – P'(15, 6) – Q'(5, 13)</code>:</p>
<ul>
  <li>Với mọi tam giác có một đỉnh ở gốc <code>O(0, 0)</code> và hai đỉnh ở góc phần tư thứ nhất <code>P'(x<sub>1</sub>, y<sub>1</sub>)</code>, <code>Q'(x<sub>2</sub>, y<sub>2</sub>)</code> (<code>x<sub>1</sub> &gt; x<sub>2</sub>, y<sub>2</sub> &gt; y<sub>1</sub></code>), rút gọn đại số khung chữ nhật trừ 3 góc luôn cho <code>S' = ${frac('1', '2')}(x<sub>1</sub>y<sub>2</sub> − x<sub>2</sub>y<sub>1</sub>)</code>.</li>
  <li>Thay tọa độ nhỏ gọn <code>(15, 6)</code> và <code>(5, 13)</code> vào: <code>S' = ${frac('15 × 13 − 5 × 6', '2')} = ${frac('195 − 30', '2')} = ${frac('165', '2')} = 82.5</code>.</li>
  <li>Số điểm biên của tam giác nhỏ <code>OP'Q'</code> là: <code>B' = ƯCLN(15, 6) + ƯCLN(10, 7) + ƯCLN(5, 13) = 3 + 1 + 1 = 5</code>.</li>
</ul>
<p><b>Bước 2 (Phóng đại gấp 2 lần về tam giác gốc OPQ và tính I):</b> Khi nhân đôi mọi tọa độ từ <code>OP'Q'</code> lên <code>OPQ</code> (tỉ số đồng dạng <code>k = 2</code>), diện tích nhân lên <code>k<sup>2</sup> = 4</code> lần còn số đoạn lưới nguyên trên mỗi cạnh nhân lên <code>k = 2</code> lần:</p>
<div class="math-block">S = 4 × 82.5 = 330, &nbsp; B = 2 × 5 = 10 &nbsp;⇒&nbsp; I = 330 − ${frac('10', '2')} + 1 = 326</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ rút thừa số chung <code>2</code> ra khỏi tọa độ ngay từ đầu, mọi phép nhân đều giảm xuống số có hai chữ số cực nhẹ nhàng và cho kết quả khớp tuyệt đối là <b>326 điểm</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 204 (L7 • CĐ 07): TRẢI PHẲNG KHÔNG GIAN 3D → 2D
  // =========================================================================

  upgradeDetailedV26('204-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>15 cm</b>. Khi trải phẳng hai mặt hộp kề nhau để nối thẳng hai đỉnh đối diện <code>A</code> và <code>B</code>, cách ngắn nhất luôn giữ nguyên cạnh dài nhất <code>12 cm</code> và gộp hai cạnh nhỏ nhất <code>5 + 4 = 9 cm</code>, cho đường chéo <code>√(12<sup>2</sup> + 9<sup>2</sup>) = √225 = 15 cm</code>.`,
    answerCalcHtml: `Chọn phương án trải phẳng gộp hai kích thước nhỏ nhất: <code>d<sub>min</sub> = √(12<sup>2</sup> + (5 + 4)<sup>2</sup>) = √(144 + 81) = √225 =</code> <b>15 cm</b>.`,
    answerVerifyHtml: `Kiểm chứng 2 phương án mở mặt còn lại: <code>√(5<sup>2</sup> + 16<sup>2</sup>) = √281 &gt; 15</code> và <code>√(4<sup>2</sup> + 17<sup>2</sup>) = √305 &gt; 15</code>, khẳng định <code>15 cm</code> là cực tiểu duy nhất.`,
    solutionHtml: `<p><b>Bước 1 (Giải thích vì sao đường bò ngắn nhất chỉ đi qua 2 mặt kề nhau và chuyển 3D sang 2D):</b> Hình hộp chữ nhật <code>12 cm × 5 cm × 4 cm</code> có <code>6</code> mặt chữ nhật, chia làm hai nhóm: <code>3</code> mặt chung đỉnh xuất phát <code>A</code> (Trước, Đáy, Trái) và <code>3</code> mặt chung đỉnh đích đối diện <code>B</code> (Nắp, Sau, Phải):</p>
<ul>
  <li>Khi con kiến xuất phát từ một mặt chứa <code>A</code> và bò vượt qua một cạnh mép hộp để sang mặt kề bên, mặt thứ hai đó đã lập tức chứa đỉnh đích <code>B</code>!</li>
  <li>Nếu ta mở bản lề cạnh mép chung để trải phẳng hai mặt hộp đó lên cùng một mặt bàn, hai mặt ghép thành một hình chữ nhật phẳng, và đường đi ngắn nhất giữa <code>A</code> và <code>B</code> chính là <b>đoạn thẳng nối hai đỉnh đối diện (đường chéo)</b> của hình chữ nhật ghép đó.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mỗi lộ trình ứng viên là đường chéo của hình chữ nhật phẳng tạo bởi <code>1</code> kích thước giữ nguyên và tổng của <code>2</code> kích thước còn lại.</p>
<p><b>Bước 2 (Thiết lập biểu thức Định lý Pythagore cho cả 3 phương án mở phẳng đôi mặt):</b> Với ba kích thước <code>12 cm</code>, <code>5 cm</code>, <code>4 cm</code>, có đúng <code>3</code> kiểu ghép cặp hai mặt kề nhau dẫn từ <code>A</code> tới <code>B</code>:</p>
<div class="math-block">d<sub>1</sub> = √(12<sup>2</sup> + (5 + 4)<sup>2</sup>), &nbsp;&nbsp; d<sub>2</sub> = √(5<sup>2</sup> + (12 + 4)<sup>2</sup>), &nbsp;&nbsp; d<sub>3</sub> = √(4<sup>2</sup> + (12 + 5)<sup>2</sup>)</div>
<p>✅ <b>Chốt Bước 2:</b> Ta cần tính tường minh cả ba độ dài <code>d<sub>1</sub>, d<sub>2</sub>, d<sub>3</sub></code> để chọn giá trị nhỏ nhất.</p>
<p><b>Bước 3 (Tính từng dòng bình phương và so sánh trực tiếp ba phương án):</b> Ta thực hiện phép tính số học cho từng lộ trình:</p>
<ul>
  <li><b>Phương án 1 (Giữ cạnh dài <code>12 cm</code>, gộp hai cạnh nhỏ <code>5 + 4 = 9 cm</code> — ví dụ bò qua Mặt Trước <code>12 × 4</code> rồi Mặt Nắp <code>12 × 5</code>):</b> Ta có <code>d<sub>1</sub> = √(12<sup>2</sup> + 9<sup>2</sup>) = √(144 + 81) = √225 = 15</code> (<code>cm</code>), vì <code>15 × 15 = 225</code>.</li>
  <li><b>Phương án 2 (Giữ cạnh <code>5 cm</code>, gộp <code>12 + 4 = 16 cm</code>):</b> Ta có <code>d<sub>2</sub> = √(5<sup>2</sup> + 16<sup>2</sup>) = √(25 + 256) = √281</code> (<code>cm</code>); vì <code>281 &gt; 225</code> nên <code>d<sub>2</sub> &gt; 15 cm</code>.</li>
  <li><b>Phương án 3 (Giữ cạnh <code>4 cm</code>, gộp <code>12 + 5 = 17 cm</code>):</b> Ta có <code>d<sub>3</sub> = √(4<sup>2</sup> + 17<sup>2</sup>) = √(16 + 289) = √305</code> (<code>cm</code>); vì <code>305 &gt; 225</code> nên <code>d<sub>3</sub> &gt; 15 cm</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> So sánh <code>√225 &lt; √281 &lt; √305</code>, lộ trình ngắn nhất có độ dài đúng bằng <code>15 cm</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm tra tính khả thi hình học của đoạn thẳng <code>15 cm</code> trên mặt hộp thật:</p>
<ul>
  <li>Trên hình chữ nhật trải phẳng <code>12 cm × 9 cm</code> (Mặt Trước nối Mặt Nắp), đoạn chéo từ <code>A(0, 0)</code> tới <code>B(12, 9)</code> cắt mép gấp ngang <code>y = 4</code> tại hoành độ <code>x = 12 × ${frac('4', '9')} = ${frac('16', '3')} ≈ 5.33 cm</code>, nằm gọn bên trong cạnh hộp dài <code>12 cm</code>!</li>
  <li>Độ dài hai chặng bò trên hai mặt gỗ lần lượt là <code>${frac('20', '3')} cm</code> và <code>${frac('25', '3')} cm</code>, cộng lại <code>${frac('45', '3')} = 15 cm</code> (khớp 100%!).</li>
</ul>
<p>Vậy quãng đường ngắn nhất con kiến cần bò là <b>15 cm</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Khai triển đại số tổng quát cho hộp chữ nhật a ≤ b ≤ c để tìm quy luật tối ưu):</b> Gọi ba kích thước của hình hộp sắp theo thứ tự tăng dần là <code>a ≤ b ≤ c</code> (trong đề này <code>a = 4</code>, <code>b = 5</code>, <code>c = 12</code>). Áp dụng hằng đẳng thức <code>(x + y)<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup> + 2xy</code> cho bình phương ba đường chéo trải phẳng:</p>
<ul>
  <li><b>Phương án gộp <code>(a + b)</code>:</b> <code>d<sub>1</sub><sup>2</sup> = c<sup>2</sup> + (a + b)<sup>2</sup> = (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>) + 2ab</code>.</li>
  <li><b>Phương án gộp <code>(a + c)</code>:</b> <code>d<sub>2</sub><sup>2</sup> = b<sup>2</sup> + (a + c)<sup>2</sup> = (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>) + 2ac</code>.</li>
  <li><b>Phương án gộp <code>(b + c)</code>:</b> <code>d<sub>3</sub><sup>2</sup> = a<sup>2</sup> + (b + c)<sup>2</sup> = (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>) + 2bc</code>.</li>
</ul>
<p><b>Bước 2 (So sánh phần dư 2ab, 2ac, 2bc và tính giá trị nhỏ nhất d<sub>1</sub>):</b> Cả ba biểu thức đều có chung tổng bình phương <code>a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> = 4<sup>2</sup> + 5<sup>2</sup> + 12<sup>2</sup> = 16 + 25 + 144 = 185</code>. Vì <code>4 &lt; 5 &lt; 12</code> nên tích hai cạnh nhỏ nhất <code>2ab = 2 × 4 × 5 = 40</code> nhỏ hơn hẳn <code>2ac = 96</code> và <code>2bc = 120</code>:</p>
<div class="math-block">d<sub>min</sub><sup>2</sup> = (4<sup>2</sup> + 5<sup>2</sup> + 12<sup>2</sup>) + 2 × 4 × 5 = 185 + 40 = 225 &nbsp;⇒&nbsp; d<sub>min</sub> = √225 = 15 (cm)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Quy tắc đại số chứng minh một định luật tổng quát dùng cho mọi bài thi Olympiad: <i>"Con kiến thông minh luôn giữ nguyên cạnh dài nhất và gộp hai cạnh ngắn nhất!"</i>. Đáp số chắc chắn là <b>15 cm</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Dùng tam giác đồng dạng xác định tọa độ điểm P nơi kiến bò vắt qua mép hộp):</b> Mở phẳng Mặt Trước (<code>12 cm × 4 cm</code>) nối với Mặt Nắp (<code>12 cm × 5 cm</code>) trên hệ tọa độ phẳng sao cho <code>A(0, 0)</code>, mép gấp chung nằm trên đường ngang <code>y = 4</code> (từ <code>x = 0</code> đến <code>x = 12</code>), và đỉnh đích tại <code>B(12, 9)</code>:</p>
<ul>
  <li>Đoạn thẳng nối <code>A(0, 0)</code> tới <code>B(12, 9)</code> cắt mép gấp <code>y = 4</code> tại điểm <code>P(x<sub>P</sub>, 4)</code>.</li>
  <li>Theo tỉ số đồng dạng giữa tam giác vuông nhỏ (cao <code>4</code>) và tam giác vuông lớn (cao <code>4 + 5 = 9</code>, đáy <code>12</code>), hoành độ điểm vượt cạnh là <code>x<sub>P</sub> = 12 × ${frac('4', '9')} = ${frac('48', '9')} = ${frac('16', '3')}</code> (<code>cm</code>).</li>
</ul>
<p><b>Bước 2 (Tính riêng độ dài hai đoạn bò thực tế AP và PB trong không gian 3D):</b> Trở lại chiếc hộp 3D thật, con kiến bò thẳng từ <code>A</code> tới <code>P</code> trên Mặt Trước, rồi từ <code>P</code> tới <code>B</code> trên Mặt Nắp (cách góc phải một đoạn <code>12 − ${frac('16', '3')} = ${frac('20', '3')} cm</code>):</p>
<div class="math-block">AP + PB = √((${frac('16', '3')})<sup>2</sup> + 4<sup>2</sup>) + √((${frac('20', '3')})<sup>2</sup> + 5<sup>2</sup>) = √(${frac('400', '9')}) + √(${frac('625', '9')}) = ${frac('20', '3')} + ${frac('25', '3')} = 15</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lưu ý ngoài lộ trình Mặt Trước → Mặt Nắp, lộ trình đối xứng Mặt Đáy (<code>12 × 5</code>) → Mặt Sau (<code>12 × 4</code>) cũng cho cùng tổng độ dài <code>${frac('25', '3')} + ${frac('20', '3')} =</code> <b>15 cm</b>!</p>`
  });

  upgradeDetailedV26('204-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>25 m</b>. Cắt dọc mặt xung quanh cột trụ (chu vi <code>12 m</code>, cao <code>7 m</code>) và ghép nối tiếp 2 vòng trải phẳng thu được hình chữ nhật rộng <code>24 m</code>, cao <code>7 m</code>; dây đèn ngắn nhất là đường chéo <code>√(24<sup>2</sup> + 7<sup>2</sup>) = 25 m</code>.`,
    answerCalcHtml: `Trải phẳng <code>2</code> vòng chu vi <code>12 m</code> thành bề ngang <code>W = 2 × 12 = 24 m</code> với cao <code>H = 7 m</code>: <code>L = √(24<sup>2</sup> + 7<sup>2</sup>) = √(576 + 49) = √625 =</code> <b>25 m</b>.`,
    answerVerifyHtml: `Kiểm chứng tách rời từng vòng: mỗi vòng dây leo đều lên độ cao <code>3.5 m</code>, dài <code>√(12<sup>2</sup> + 3.5<sup>2</sup>) = 12.5 m</code>; nhân 2 vòng được <code>2 × 12.5 = 25 m</code>.`,
    solutionHtml: `<p><b>Bước 1 (Biến đổi mặt cong hình trụ thành tờ giấy hình chữ nhật phẳng không làm đổi độ dài dây):</b> Mặt xung quanh của cây cột hình trụ tròn là mặt cong trong không gian 3D, nhưng nó có một tính chất vàng là <b>trải phẳng được hoàn toàn mà không bị nhăn hay co giãn</b>! Ta thực hiện thao tác tưởng tượng sau:</p>
<ul>
  <li>Dùng kéo cắt dọc theo đường sinh thẳng đứng nối từ điểm chân cột <code>A</code> lên thẳng điểm đỉnh cột <code>B</code> (độ cao <code>7 m</code>), rồi lột vỏ mặt xung quanh trải phẳng lên sân.</li>
  <li>Mỗi <code>1</code> vòng quấn trọn quanh thân cột có bề ngang đúng bằng chu vi đáy cột là <code>12 m</code> và chiều cao bằng chiều cao cột là <code>7 m</code>, tạo thành một hình chữ nhật <code>12 m × 7 m</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Một vòng thân cột khi trải phẳng là hình chữ nhật có bề ngang <code>12 m</code> và chiều cao <code>7 m</code>.</p>
<p><b>Bước 2 (Ghép nối tiếp 2 tờ hình chữ nhật cho hành trình quấn 2 vòng liên tục):</b> Vì dây đèn LED xuất phát từ <code>A</code> ở chân cột, quấn đúng <code>2</code> vòng trọn vẹn cùng chiều quanh thân cột rồi kết thúc tại <code>B</code> trên đỉnh cột:</p>
<ul>
  <li>Khi sợi dây đi hết mép phải của tờ chữ nhật vòng 1, nó bước ngay sang mép trái của vòng 2 ở cùng độ cao! Do đó ta đặt <b><code>2</code> hình chữ nhật <code>12 m × 7 m</code> sát khít cạnh nhau theo chiều ngang</b>.</li>
  <li>Hai tờ ghép lại tạo thành một hình chữ nhật lớn duy nhất có tổng chiều ngang <code>W = 12 + 12 = 24 m</code> và chiều cao giữ nguyên <code>H = 7 m</code>.</li>
  <li>Sợi dây ngắn nhất nối từ góc dưới-trái <code>A</code> tới góc trên-phải <code>B'</code> của hình chữ nhật ghép chính là đường chéo thẳng tắp:</li>
</ul>
<div class="math-block">L<sub>min</sub> = √(W<sup>2</sup> + H<sup>2</sup>) = √((2 × 12)<sup>2</sup> + 7<sup>2</sup>) = √(24<sup>2</sup> + 7<sup>2</sup>)</div>
<p>✅ <b>Chốt Bước 2:</b> Độ dài dây đèn ngắn nhất bằng cạnh huyền của tam giác vuông có hai cạnh góc vuông <code>24 m</code> và <code>7 m</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép nhân, bình phương, cộng và khai căn):</b> Ta tính chi tiết từng con số:</p>
<ul>
  <li><b>Tổng bề ngang 2 vòng chu vi:</b> <code>W = 2 × 12 = 24</code> (<code>m</code>).</li>
  <li><b>Bình phương hai cạnh góc vuông:</b> <code>24<sup>2</sup> = 24 × 24 = 576</code> và <code>7<sup>2</sup> = 7 × 7 = 49</code>.</li>
  <li><b>Tổng hai bình phương:</b> <code>L<sub>min</sub><sup>2</sup> = 576 + 49 = 625</code>.</li>
  <li><b>Khai căn bậc hai số dương:</b> Vì <code>25 × 25 = 625</code> (bộ ba số Pythagore kinh điển <code>7 – 24 – 25</code>), ta thu được <code>L<sub>min</sub> = √625 = 25</code> (<code>m</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Độ dài ngắn nhất của dây đèn LED là <code>25 m</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cách cắt đôi sợi dây theo từng vòng quấn quanh cột:</p>
<ul>
  <li>Vì đường thẳng chéo đi qua tâm của hình chữ nhật ghép <code>24 m × 7 m</code>, nên khi kết thúc vòng 1 (tại vạch ngang <code>12 m</code>), sợi dây nằm ở chính giữa cột tại độ cao <code>7 ÷ 2 = 3.5 m</code>.</li>
  <li>Độ dài dây ở riêng vòng 1 là <code>√(12<sup>2</sup> + 3.5<sup>2</sup>) = √(144 + 12.25) = √156.25 = 12.5 m</code>; vòng 2 hoàn toàn giống vòng 1 cũng dài <code>12.5 m</code>, cộng lại <code>12.5 + 12.5 = 25 m</code> (khớp 100%!).</li>
</ul>
<p>Vậy độ dài ngắn nhất của dây đèn LED là <b>25 m</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đặt ẩn độ cao trung gian h sau vòng 1 và chứng minh bằng Bất đẳng thức Tam giác):</b> Giả sử ta chưa biết hai vòng phải quấn đều nhau, gọi <code>h</code> (<code>0 ≤ h ≤ 7 m</code>) là độ cao trên đường sinh thẳng đứng chứa <code>AB</code> mà sợi dây chạm tới sau khi hoàn tất vòng quấn thứ nhất (điểm <code>M</code> cách chân cột <code>A</code> một đoạn <code>h</code>), rồi vòng thứ hai leo nốt độ cao <code>7 − h</code> lên tới đỉnh <code>B</code>:</p>
<ul>
  <li>Trải phẳng riêng Vòng 1 (chu vi <code>12 m</code>, leo cao <code>h</code>): dây căng thẳng dài ít nhất <code>L<sub>1</sub> = √(12<sup>2</sup> + h<sup>2</sup>)</code>.</li>
  <li>Trải phẳng riêng Vòng 2 (chu vi <code>12 m</code>, leo cao <code>7 − h</code>): dây căng thẳng dài ít nhất <code>L<sub>2</sub> = √(12<sup>2</sup> + (7 − h)<sup>2</sup>)</code>.</li>
</ul>
<p><b>Bước 2 (Biểu diễn tổng L<sub>1</sub> + L<sub>2</sub> thành đường gấp khúc nối 3 điểm tọa độ):</b> Trên hệ trục tọa độ phẳng, xét ba điểm <code>O(0, 0)</code>, <code>P(12, h)</code> và <code>Q(24, 7)</code>. Ta nhận ra ngay <code>OP = √(12<sup>2</sup> + h<sup>2</sup>) = L<sub>1</sub></code> và <code>PQ = √((24 − 12)<sup>2</sup> + (7 − h)<sup>2</sup>) = L<sub>2</sub></code>! Theo Bất đẳng thức Tam giác cho ba điểm <code>O, P, Q</code>:</p>
<div class="math-block">L = OP + PQ ≥ OQ = √(24<sup>2</sup> + 7<sup>2</sup>) = √(576 + 49) = √625 = 25 (m)</div>
<ul>
  <li>Dấu bằng <code>L = 25 m</code> xảy ra khi và chỉ khi điểm <code>P(12, h)</code> nằm thẳng hàng trên đoạn <code>OQ</code>, tức là <code>${frac('h', '12')} = ${frac('7', '24')} ⇒ h = 3.5 m</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lập luận Bất đẳng thức Tam giác chứng minh chặt chẽ rằng mọi cách quấn vòng thấp – vòng cao không đều nhau (<code>h ≠ 3.5 m</code>) đều làm dây dài hơn <code>25 m</code>. Giá trị ngắn nhất tuyệt đối là <b>25 m</b>.</p>`
  });

  upgradeDetailedV26('204-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 khối</b> lập phương. Để giấu hết <code>2N</code> mặt đậm của <code>N</code> khối thì số mối dán phải đạt <code>M ≥ N</code>; dưới 4 khối chỉ tạo được <code>N − 1</code> mối dán, nên cần ít nhất <code>4</code> khối xếp cụm vuông <code>2 × 2 × 1</code> để che sạch <code>8</code> mặt đậm.`,
    answerCalcHtml: `Điều kiện giấu hết <code>2N</code> mặt đậm qua <code>M</code> mối dán: <code>2M ≥ 2N ⇒ M ≥ N</code>; vòng vuông nhỏ nhất trên lưới lập phương cần <code>N = M =</code> <b>4 khối</b>.`,
    answerVerifyHtml: `Kiểm chứng cụm vuông <code>2 × 2 × 1</code>: xoay cạnh chung của 2 mặt tô đậm ở mỗi khối chụm vào trục tâm cụm, cả <code>8</code> mặt đậm úp khít vào <code>4</code> vách trong, lộ ra ngoài <code>16</code> mặt gỗ trơn.`,
    solutionHtml: `<p><b>Bước 1 (Khảo sát trực tiếp trường hợp 1, 2 và 3 khối để thấy sự thiếu hụt mối dán):</b> Mỗi khối lập phương có <code>6</code> mặt, trong đó có đúng <b><code>2</code> mặt tô đậm kề nhau</b> (chung nhau <code>1</code> cạnh tạo thành góc chữ L) và <code>4</code> mặt để trơn. Khi hai khối dán mặt-áp-mặt vào nhau, mỗi <code>1</code> mối dán chỉ úp khít <code>2</code> mặt vào nhau nên <b>che đi tối đa <code>2</code> mặt tô đậm</b>:</p>
<ul>
  <li><b>Với <code>N = 1</code> khối:</b> Có <code>0</code> mối dán, lộ nguyên cả <code>2</code> mặt tô đậm (loại).</li>
  <li><b>Với <code>N = 2</code> khối (tổng <code>2 × 2 = 4</code> mặt đậm):</b> Hai khối dán nhau chỉ có đúng <code>M = 1</code> mối dán, che tối đa <code>2</code> mặt nên chắc chắn còn lộ ít nhất <code>4 − 2 = 2</code> mặt đậm (loại).</li>
  <li><b>Với <code>N = 3</code> khối (tổng <code>3 × 2 = 6</code> mặt đậm):</b> Vì các khối lập phương có góc vuông <code>90°</code>, ba khối dán mặt-áp-mặt chỉ xếp được dạng <i>thanh thẳng <code>1 × 3</code></i> hoặc <i>góc chữ L</i>; cả hai hình đều chỉ có <code>M = 2</code> mối dán, che tối đa <code>2 × 2 = 4</code> mặt nên vẫn lộ ít nhất <code>6 − 4 = 2</code> mặt đậm (loại)!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Với <code>1, 2</code> hoặc <code>3</code> khối lập phương, tuyệt đối không thể giấu kín toàn bộ các mặt tô đậm.</p>
<p><b>Bước 2 (Thiết lập điều kiện cần tổng quát M ≥ N giữa số mối dán và số khối):</b> Gọi <code>N</code> là số khối lập phương sử dụng và <code>M</code> là tổng số cặp mặt tiếp xúc (số mối dán) trong khối ghép. Tổng số mặt tô đậm cần phải đem giấu vào các vách dán nội bộ là <code>2N</code> mặt, trong khi <code>M</code> mối dán chỉ cung cấp tổng cộng <code>2M</code> mặt nội bộ:</p>
<div class="math-block">2 × M ≥ 2 × N &nbsp;⇔&nbsp; M ≥ N &nbsp;&nbsp;⇒&nbsp;&nbsp; N<sub>nhỏ nhất có thể</sub> = 4</div>
<p>✅ <b>Chốt Bước 2:</b> Muốn đạt <code>M ≥ N</code>, các khối lập phương bắt buộc phải khép thành ít nhất một chu trình vòng tròn, mà trên lưới vuông góc <code>90°</code> chu trình ngắn nhất gồm <code>4</code> khối.</p>
<p><b>Bước 3 (Chỉ ra cách xếp và xoay tường minh 4 khối lập phương che kín 100% mặt đậm):</b> Điều kiện <code>N ≥ 4</code> mới chỉ là <i>cận dưới</i>; để khẳng định đáp số bằng <code>4</code>, ta phải dựng được cấu hình <code>4</code> khối thỏa mãn thật sự:</p>
<ul>
  <li><b>Cách xếp khung:</b> Đặt <code>4</code> khối lập phương trên mặt bàn thành một cụm vuông phẳng <code>2 × 2 × 1</code> (gồm 4 vị trí: Tây-Bắc, Đông-Bắc, Đông-Nam, Tây-Nam). Cụm này có đúng <code>M = 4</code> mối dán nội bộ tạo thành hình chữ thập ở giữa!</li>
  <li><b>Cách xoay từng khối:</b> Trên mỗi khối, <code>2</code> mặt tô đậm chung nhau <code>1</code> cạnh thẳng đứng. Ta xoay từng khối sao cho cạnh chung của <code>2</code> mặt tô đậm nằm trùng khít vào <b>đường trục thẳng đứng chính giữa tâm cụm <code>2 × 2 × 1</code></b>!</li>
  <li>Khi đó, hai mặt tô đậm của mỗi khối chính là hai mặt vách trong áp sát vào hai khối hàng xóm bên cạnh nó.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Cấu hình tấm vuông <code>2 × 2 × 1</code> tồn tại hợp lệ và dùng đúng <code>4</code> khối lập phương.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm đếm toàn bộ <code>4 × 6 = 24</code> mặt của <code>4</code> khối trong cấu hình <code>2 × 2 × 1</code> vừa dựng:</p>
<ul>
  <li><b>Bên trong 4 mối dán chữ thập:</b> Mỗi mối dán gồm <code>1</code> mặt đậm của khối này áp khít lên <code>1</code> mặt đậm của khối kề bên ⇒ giấu gọn toàn bộ <code>4 × 2 = 8</code> mặt tô đậm!</li>
  <li><b>Bên ngoài bề mặt khối ghép:</b> Gồm <code>4</code> mặt trên đỉnh + <code>4</code> mặt dưới đáy + <code>8</code> mặt xung quanh = <code>16</code> mặt lộ ra ngoài, tất cả <code>16/16</code> mặt này đều là mặt gỗ trơn (dù nhấc khối lên lật xem từ dưới đáy cũng không thấy mặt đậm nào!).</li>
</ul>
<p>Vậy Elijah cần dán ít nhất <b>4 khối</b> lập phương.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Mô hình hóa khối ghép bằng Đồ thị và tô màu bàn cờ 3D Đen – Trắng):</b> Hãy coi tâm của mỗi khối lập phương là một <i>đỉnh</i> của đồ thị, và mỗi mối dán mặt-áp-mặt giữa hai khối là một <i>cạnh nối</i> hai đỉnh đó. Để che hết <code>2N</code> mặt đậm thì số cạnh nối <code>M</code> phải lớn hơn hoặc bằng số đỉnh <code>N</code> (<code>M ≥ N</code>):</p>
<ul>
  <li>Một đồ thị có <code>M ≥ N</code> bắt buộc phải chứa ít nhất một <b>vòng khép kín (chu trình)</b>, bởi nếu không có vòng khép kín (đồ thị dạng cây) thì <code>N</code> đỉnh chỉ có tối đa <code>N − 1</code> cạnh!</li>
  <li>Bây giờ ta tô màu các ô không gian <code>(x, y, z)</code> xen kẽ Đen – Trắng theo tính chẵn lẻ của tổng tọa độ <code>x + y + z</code>: mỗi khi đi sang khối kề chung mặt, tổng <code>x + y + z</code> thay đổi <code>±1</code> nên màu sắc <b>luôn đổi từ Đen sang Trắng hoặc từ Trắng sang Đen</b>.</li>
</ul>
<p><b>Bước 2 (Chứng minh mọi vòng khép kín đều có chẵn đỉnh ≥ 4 và kiểm tra bậc mặt kề):</b> Giả sử có một vòng khép kín gồm <code>k</code> khối (<code>k ≥ 3</code>). Để đi <code>k</code> bước đổi màu liên tiếp mà quay trở về đúng màu của khối xuất phát, số bước <code>k</code> bắt buộc phải là <b>số chẵn</b>!</p>
<div class="math-block">M ≥ N &nbsp;⇒&nbsp; Tồn tại chu trình độ dài chẵn k ≥ 4 &nbsp;⇒&nbsp; N ≥ k ≥ 4</div>
<ul>
  <li>Hơn nữa trong vòng vuông phẳng <code>2 × 2 × 1</code> (<code>N = 4</code>), hai mối dán của mỗi khối nằm trên hai mặt kề nhau vuông góc <code>90°</code>, khớp hoàn hảo với giả thiết <i>"2 mặt tô đậm chung nhau một cạnh"</i>! (Nếu đề đổi thành 2 mặt tô đậm đối diện nhau thì 4 khối cũng chưa đủ!).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lập luận Lý thuyết Đồ thị kết hợp bất biến Chẵn – Lẻ bàn cờ 3D bác bỏ hoàn toàn mọi cấu hình <code>≤ 3</code> khối trong không gian 3 chiều và xác nhận đáp số tối tiểu <b>4 khối</b>.</p>`
  });

  upgradeDetailedV26('204-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>25 dm</b>. Vì mặt đáy và mặt đỉnh của cột bị sàn và trần khóa kín, chú kiến phải bò qua 2 bức tường đứng kề nhau; trải phẳng 2 bức tường đó thành hình chữ nhật rộng <code>16 + 8 = 24 dm</code>, cao <code>7 dm</code> cho đường chéo ngắn nhất <code>25 dm</code>.`,
    answerCalcHtml: `Trải phẳng 2 mặt bên thẳng đứng kề nhau (khóa nắp và đáy): <code>d<sub>min</sub> = √((16 + 8)<sup>2</sup> + 7<sup>2</sup>) = √(24<sup>2</sup> + 7<sup>2</sup>) = √625 =</code> <b>25 dm</b>.`,
    answerVerifyHtml: `Kiểm chứng điểm vượt cạnh đứng giữa tường <code>16 dm</code> và tường <code>8 dm</code>: độ cao <code>z = 7 × ${frac('16', '24')} = ${frac('14', '3')} dm</code> nằm hẳn trong khoảng <code>(0, 7)</code>; tổng hai đoạn <code>${frac('50', '3')} + ${frac('25', '3')} = 25 dm</code>.`,
    solutionHtml: `<p><b>Bước 1 (Phân tích ràng buộc vật lý "khóa mặt đáy &amp; mặt trần" để lọc lộ trình hợp lệ):</b> Nếu đây là chiếc hộp rời đặt lơ lửng, theo quy tắc gộp hai cạnh nhỏ nhất ta sẽ gộp <code>8 + 7 = 15</code> với cạnh <code>16</code>! Thế nhưng đề bài đặt bẫy thực tế cực hay: cây cột nối kịch từ sàn nhà lên sát trần nhà, nên cả <b>mặt đáy <code>16 × 8</code> lẫn mặt đỉnh <code>16 × 8</code> đều bị bít kín</b> không thể bò vào! Con kiến chỉ được phép bò trên <code>4</code> mặt tường thẳng đứng xung quanh cột (cao <code>7 dm</code>):</p>
<ul>
  <li><b>Hướng đi 1 (Vòng qua phía Trước – Phải):</b> Xuất phát từ góc chân cột <code>A</code>, bò trên Mặt Trước (rộng <code>16 dm</code>, cao <code>7 dm</code>), vượt qua cạnh đứng trước-phải sang Mặt Phải (rộng <code>8 dm</code>, cao <code>7 dm</code>) để lên tới góc sát trần đối diện <code>B</code>.</li>
  <li><b>Hướng đi 2 (Vòng qua phía Trái – Sau):</b> Xuất phát từ <code>A</code>, bò trên Mặt Trái (rộng <code>8 dm</code>, cao <code>7 dm</code>), vượt qua cạnh đứng sau-trái sang Mặt Sau (rộng <code>16 dm</code>, cao <code>7 dm</code>) để lên tới <code>B</code>.</li>
  <li><i>(Mọi cách bò vòng qua 3 hoặc 4 bức tường đều có bề ngang trải phẳng từ <code>16 + 8 + 16 = 40 dm</code> trở lên, dài hơn hẳn 2 bức tường).</i></li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Con kiến bắt buộc phải đi qua một bức tường rộng <code>16 dm</code> nối tiếp một bức tường rộng <code>8 dm</code> (cùng cao <code>7 dm</code>).</p>
<p><b>Bước 2 (Trải phẳng 2 bức tường thẳng đứng thành một hình chữ nhật 24 dm × 7 dm):</b> Dù đi theo Hướng 1 hay Hướng 2, khi mở phẳng hai bức tường vuông góc kề nhau ra cùng một mặt phẳng thẳng đứng:</p>
<ul>
  <li>Hai bức tường cao bằng nhau (<code>7 dm</code>) ghép nối liền thành một hình chữ nhật phẳng có tổng chiều ngang <code>W = 16 + 8 = 24 dm</code> và chiều cao <code>H = 7 dm</code>.</li>
  <li>Quãng đường ngắn nhất nối góc dưới-trái <code>A</code> tới góc trên-phải <code>B</code> là đường chéo thẳng của hình chữ nhật <code>24 dm × 7 dm</code>:</li>
</ul>
<div class="math-block">d<sub>min</sub> = √((16 + 8)<sup>2</sup> + 7<sup>2</sup>) = √(24<sup>2</sup> + 7<sup>2</sup>)</div>
<p>✅ <b>Chốt Bước 2:</b> Quãng đường ngắn nhất được tính bởi biểu thức Pythagore <code>√(24<sup>2</sup> + 7<sup>2</sup>)</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép tính số học không bỏ bước):</b> Ta tính chi tiết giá trị biểu thức căn bậc hai:</p>
<ul>
  <li><b>Cộng bề ngang hai bức tường đứng:</b> <code>16 + 8 = 24</code> (<code>dm</code>).</li>
  <li><b>Tính bình phương từng kích thước:</b> <code>24<sup>2</sup> = 24 × 24 = 576</code> và <code>7<sup>2</sup> = 7 × 7 = 49</code>.</li>
  <li><b>Cộng tổng hai bình phương:</b> <code>576 + 49 = 625</code>.</li>
  <li><b>Lấy căn bậc hai dương:</b> Vì <code>25 × 25 = 625</code> nên <code>d<sub>min</sub> = √625 = 25</code> (<code>dm</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Độ dài quãng đường ngắn nhất chú kiến phải bò là <code>25 dm</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm tra tọa độ điểm vượt qua mép cột đứng để đảm bảo đường đi không vi phạm sàn hay trần nhà:</p>
<ul>
  <li>Khi bò qua Mặt Trước (<code>16 dm</code>) rồi Mặt Phải (<code>8 dm</code>), điểm vượt mép cột đứng nằm ở độ cao <code>z = 7 × ${frac('16', '24')} = 7 × ${frac('2', '3')} = ${frac('14', '3')} ≈ 4.67 dm</code>.</li>
  <li>Giá trị <code>4.67 dm</code> nằm an toàn giữa mặt sàn (<code>0 dm</code>) và mặt trần (<code>7 dm</code>), hoàn toàn không chạm vào hai mặt bị khóa!</li>
</ul>
<p>Vậy quãng đường ngắn nhất chú kiến phải bò là <b>25 dm</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Biểu diễn tổng độ dài hai đoạn thẳng ngoài không gian 3D theo độ cao vượt cạnh z):</b> Giả sử chú kiến bò trên Mặt Trước (rộng <code>16 dm</code>) từ chân cột <code>A</code> lên tới điểm <code>P</code> nằm trên cạnh đứng trước-phải ở độ cao <code>z</code> (<code>0 ≤ z ≤ 7 dm</code>), rồi từ <code>P</code> bò chéo lên trên Mặt Phải (rộng <code>8 dm</code>, độ cao còn lại <code>7 − z</code>) để tới đích <code>B</code>:</p>
<ul>
  <li>Áp dụng Định lý Pythagore trên Mặt Trước phẳng: <code>AP = √(16<sup>2</sup> + z<sup>2</sup>)</code>.</li>
  <li>Áp dụng Định lý Pythagore trên Mặt Phải phẳng: <code>PB = √(8<sup>2</sup> + (7 − z)<sup>2</sup>)</code>.</li>
</ul>
<p><b>Bước 2 (Áp dụng Bất đẳng thức Tam giác trên hệ tọa độ phẳng để tìm cực tiểu và điểm đạt dấu bằng):</b> Đặt ba điểm trên mặt phẳng tọa độ là <code>A(0, 0)</code>, <code>P(16, z)</code> và <code>B'(24, 7)</code>. Khi đó tổng quãng đường <code>S(z) = AP + PB'</code> thỏa mãn Bất đẳng thức Tam giác:</p>
<div class="math-block">AP + PB' ≥ AB' = √(24<sup>2</sup> + 7<sup>2</sup>) = 25 &nbsp;&nbsp;(Dấu "=" khi ${frac('z', '16')} = ${frac('7', '24')} ⇔ z = ${frac('14', '3')} dm)</div>
<ul>
  <li>Thay trực tiếp <code>z = ${frac('14', '3')}</code> vào hai đoạn lẻ để kiểm tra: <code>AP = √(256 + ${frac('196', '9')}) = √(${frac('2500', '9')}) = ${frac('50', '3')} dm</code>, và <code>PB = √(64 + (${frac('7', '3')})<sup>2</sup>) = √(${frac('625', '9')}) = ${frac('25', '3')} dm</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng trực tiếp hai chặng bò trong không gian 3D được <code>${frac('50', '3')} + ${frac('25', '3')} = ${frac('75', '3')} = 25 dm</code> (còn nếu hộp không bị khóa trần thì đường đi qua trần sẽ ngắn hơn là <code>√(16<sup>2</sup> + 15<sup>2</sup>) = √481 ≈ 21.93 dm</code>, cho thấy việc đọc kỹ giả thiết khóa trần quan trọng đến nhường nào!). Đáp số: <b>25 dm</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 205 (L7 • CĐ 08): PHẢN XẠ GƯƠNG × SỐ HỌC BCNN
  // =========================================================================

  upgradeDetailedV26('205-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>3 lần</b> phản xạ. Duỗi thẳng tia laser <code>45°</code> trên lưới phòng gương ảo <code>6 m × 4 m</code>, tia chạm cảm biến góc đầu tiên tại <code>L = BCNN(6, 4) = 12</code> (ứng với <code>2</code> phòng ngang và <code>3</code> phòng dọc), cắt qua đúng <code>1 + 2 = 3</code> vách gương.`,
    answerCalcHtml: `Tìm bội chung nhỏ nhất <code>L = BCNN(6, 4) = 12</code> <code>⇒</code> Số lần chạm gương bằng <code>(${frac('12', '6')} − 1) + (${frac('12', '4')} − 1) = 1 + 2 =</code> <b>3 lần</b>.`,
    answerVerifyHtml: `Truy vết trực tiếp trong phòng <code>6 × 4</code>: <code>A(0,0) → (4,4)</code> [lần 1] <code>→ (6,2)</code> [lần 2] <code>→ (4,0)</code> [lần 3] <code>→ D(0,4)</code> trúng cảm biến góc và dừng lại.`,
    solutionHtml: `<p><b>Bước 1 (Sử dụng nguyên lý đối xứng gương để duỗi thẳng tia laser trên lưới phòng ảo):</b> Theo định luật phản xạ ánh sáng (góc phản xạ bằng góc tới), thay vì vẽ đường gấp khúc bật qua bật lại trong căn phòng <code>6 m × 4 m</code>, ta đặt liên tiếp các căn phòng gương ảo <code>6 m × 4 m</code> sát nhau thành một mặt phẳng lưới ô chữ nhật:</p>
<ul>
  <li>Trong không gian ảo, các vách gương thẳng đứng nằm tại các đường <code>x = 6, 12, 18, ...</code> (bội của <code>6</code>), còn các vách gương nằm ngang nằm tại các đường <code>y = 4, 8, 12, ...</code> (bội của <code>4</code>).</li>
  <li>Tia laser bắn ra từ gốc <code>A(0, 0)</code> hợp góc <code>45°</code> với cả hai vách tường sẽ bay thẳng một mạch theo tia phân giác <code>y = x</code>! Mỗi lần tia thẳng cắt xuyên qua một vách lưới chính là một lần tia thật chạm gương phản xạ.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Quỹ đạo duỗi thẳng của tia laser là tia <code>y = x</code> đi qua lưới vách dọc <code>x = 6m</code> và vách ngang <code>y = 4n</code>.</p>
<p><b>Bước 2 (Tìm tọa độ cảm biến góc đầu tiên trên lưới ảo bằng Bội chung nhỏ nhất):</b> Một điểm trên lưới ảo là cảm biến góc phòng khi và chỉ khi nó đồng thời nằm trên cả vách dọc (<code>x</code> chia hết cho <code>6</code>) lẫn vách ngang (<code>y</code> chia hết cho <code>4</code>). Vì trên tia <code>45°</code> ta luôn có <code>x = y = L &gt; 0</code>, lần đầu tiên tia trúng góc xảy ra tại số nguyên dương <code>L</code> nhỏ nhất chia hết cho cả <code>6</code> và <code>4</code>:</p>
<div class="math-block">L = BCNN(6, 4) = 12 &nbsp;⇒&nbsp; N<sub>phản xạ</sub> = (${frac('12', '6')} − 1) + (${frac('12', '4')} − 1)</div>
<p>✅ <b>Chốt Bước 2:</b> Tia laser dừng lại tại góc phòng ảo có tọa độ <code>(12, 12)</code>.</p>
<p><b>Bước 3 (Đếm tuần tự số vách gương dọc và vách gương ngang bị tia cắt xuyên qua):</b> Trên đoạn thẳng nối từ điểm bắn <code>(0, 0)</code> tới điểm dừng <code>(12, 12)</code> (không tính hai đầu mút vốn là hai góc phòng):</p>
<ul>
  <li><b>Số lần chạm vách gương dọc (Đông / Tây):</b> Khi <code>x</code> tăng từ <code>0</code> lên <code>12</code>, tia đi qua <code>m = 12 ÷ 6 = 2</code> ô phòng ngang nên chỉ cắt qua đúng <code>2 − 1 = 1</code> vách dọc ở giữa (tại <code>x = 6</code>, tức điểm ảo <code>(6, 6)</code>).</li>
  <li><b>Số lần chạm vách gương ngang (Bắc / Nam):</b> Khi <code>y</code> tăng từ <code>0</code> lên <code>12</code>, tia đi qua <code>n = 12 ÷ 4 = 3</code> ô phòng dọc nên cắt qua đúng <code>3 − 1 = 2</code> vách ngang ở giữa (tại <code>y = 4</code> và <code>y = 8</code>, tức hai điểm ảo <code>(4, 4)</code> và <code>(8, 8)</code>).</li>
  <li><b>Kiểm tra giao điểm rời nhau:</b> Ba điểm xuyên vách <code>(4, 4)</code>, <code>(6, 6)</code> và <code>(8, 8)</code> hoàn toàn phân biệt (không điểm nào rơi vào góc phòng sớm hơn <code>(12, 12)</code>).</li>
  <li><b>Tổng số lần phản xạ:</b> <code>1 + 2 = 3</code> (lần).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tia laser chạm gương phản xạ đúng <code>3</code> lần trước khi lọt vào cảm biến góc.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta vẽ truy vết đường gấp khúc thật sự bên trong căn phòng <code>6 m × 4 m</code> để đối chứng 100%:</p>
<ul>
  <li>Từ <code>A(0, 0)</code> bay lên-phải chạm tường trên tại <code>M<sub>1</sub>(4, 4)</code> (phản xạ 1); bật xuống-phải chạm tường phải tại <code>M<sub>2</sub>(6, 2)</code> (phản xạ 2); bật xuống-trái chạm tường dưới tại <code>M<sub>3</sub>(4, 0)</code> (phản xạ 3).</li>
  <li>Từ <code>M<sub>3</sub>(4, 0)</code> tia bay lên-trái thêm <code>4 m</code> ngang và <code>4 m</code> dọc, lọt thẳng vào cảm biến góc <code>D(0, 4)</code>!</li>
</ul>
<p>Vậy tia laser đã chạm gương phản xạ đúng <b>3 lần</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Theo dõi từng chặng bay thực tế góc 45° bên trong căn phòng 6 m × 4 m):</b> Vì tia laser hợp góc <code>45°</code> với các bức tường vuông góc, trên mọi đoạn bay thẳng giữa hai lần chạm gương, quãng đường dịch chuyển theo phương ngang <code>|Δx|</code> luôn <b>bằng đúng</b> quãng đường dịch chuyển theo phương dọc <code>|Δy|</code>:</p>
<ul>
  <li><b>Chặng 1 (từ <code>A(0, 0)</code> đi hướng Đông – Bắc):</b> Khoảng cách tới tường Đông là <code>6 m</code>, tới tường Bắc chỉ là <code>4 m</code> ⇒ tia chạm tường Bắc trước sau bước dịch <code>4 m</code> tại điểm <code>M<sub>1</sub>(4, 4)</code> (<b>Phản xạ lần 1</b>, đổi Bắc thành Nam).</li>
  <li><b>Chặng 2 (từ <code>M<sub>1</sub>(4, 4)</code> đi hướng Đông – Nam):</b> Khoảng cách còn lại tới tường Đông là <code>6 − 4 = 2 m</code>, tới tường Nam là <code>4 m</code> ⇒ tia chạm tường Đông trước sau bước dịch <code>2 m</code> tại <code>M<sub>2</sub>(6, 2)</code> (<b>Phản xạ lần 2</b>, đổi Đông thành Tây).</li>
</ul>
<p><b>Bước 2 (Theo dõi hai chặng cuối cho tới khi chạm góc phòng và lập tổng kết):</b> Từ điểm <code>M<sub>2</sub>(6, 2)</code> trên tường Đông, tia hướng về phía Tây – Nam:</p>
<ul>
  <li><b>Chặng 3 (từ <code>M<sub>2</sub>(6, 2)</code> đi hướng Tây – Nam):</b> Khoảng cách tới tường Tây là <code>6 m</code>, tới tường Nam chỉ là <code>2 m</code> ⇒ sau bước dịch <code>2 m</code> tia chạm tường Nam tại <code>M<sub>3</sub>(4, 0)</code> (<b>Phản xạ lần 3</b>, đổi Nam thành Bắc).</li>
  <li><b>Chặng 4 (từ <code>M<sub>3</sub>(4, 0)</code> đi hướng Tây – Bắc):</b> Khoảng cách tới tường Tây là <code>4 − 0 = 4 m</code> và tới tường Bắc cũng vừa khít <code>4 − 0 = 4 m</code> ⇒ tia đi thẳng vào đúng góc <code>D(0, 4)</code>!</li>
</ul>
<div class="math-block">A(0,0) → M<sub>1</sub>(4,4) → M<sub>2</sub>(6,2) → M<sub>3</sub>(4,0) → D(0,4) &nbsp;⇒&nbsp; Số điểm bật gương = 3</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng độ dài 4 chặng bay <code>4√2 + 2√2 + 2√2 + 4√2 = 12√2 m</code>, khớp hoàn toàn với đường chéo từ <code>(0, 0)</code> tới góc ảo <code>(12, 12)</code> của Cách 1 và xác nhận <b>3 lần</b> phản xạ.</p>`,
    sol2Html: `<p><b>Bước 1 (Thu gọn tỉ số đồng dạng của căn phòng và áp dụng quy tắc Chẵn – Lẻ tìm góc đích):</b> Phép thu nhỏ đồng dạng căn phòng <code>6 m × 4 m</code> bằng cách chia đôi mọi kích thước cho <code>ƯCLN(6, 4) = 2</code> biến căn phòng thành hình chữ nhật tối giản <code>p' × q' = 3 × 2</code> mà không hề làm thay đổi hình dáng đường đi hay số lần bật gương của tia <code>45°</code>!</p>
<ul>
  <li>Với hai kích thước nguyên tố cùng nhau <code>p' = 3</code> và <code>q' = 2</code>, tọa độ góc ảo đầu tiên trên lưới chuẩn hóa là <code>BCNN(3, 2) = 3 × 2 = 6</code>.</li>
  <li>Số phòng ảo tia đi qua theo chiều ngang là <code>m = 6 ÷ 3 = 2</code> (số <b>chẵn</b>); số phòng ảo tia đi qua theo chiều dọc là <code>n = 6 ÷ 2 = 3</code> (số <b>lẻ</b>).</li>
</ul>
<p><b>Bước 2 (Dùng công thức tổng quát p' + q' − 2 và xác định cảm biến góc nhận tia):</b> Khi <code>ƯCLN(p', q') = 1</code>, ta có <code>m = q'</code> và <code>n = p'</code>, nên tổng số lần phản xạ luôn tuân theo công thức vàng:</p>
<div class="math-block">N<sub>phản xạ</sub> = (m − 1) + (n − 1) = (q' − 1) + (p' − 1) = p' + q' − 2 = 3 + 2 − 2 = 3</div>
<ul>
  <li><b>Định vị góc đích bằng tính Chẵn – Lẻ:</b> Vì <code>m = 2</code> chẵn (lật trái – phải 2 lần trở về vách Trái <code>x = 0</code>) và <code>n = 3</code> lẻ (lật dưới – trên 3 lần sang vách Trên <code>y = 4</code>), tia chắc chắn kết thúc tại góc <code>D(0, 4)</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ công thức tối giản <code>p' + q' − 2</code>, ngay cả khi phòng rộng <code>600 m × 400 m</code> thì tỉ số tối giản vẫn là <code>3 : 2</code> và tia vẫn phản xạ đúng <b>3 lần</b>!</p>`
  });

  upgradeDetailedV26('205-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>6 lần</b> phản xạ. Trên lưới phòng gương ảo <code>15 m × 9 m</code>, tia <code>45°</code> chạm góc phòng đầu tiên tại <code>L = BCNN(15, 9) = 45</code>; tia đi qua <code>3</code> phòng ngang và <code>5</code> phòng dọc nên cắt qua <code>2 + 4 = 6</code> vách gương.`,
    answerCalcHtml: `Ta có <code>ƯCLN(15, 9) = 3 ⇒ L = BCNN(15, 9) = ${frac('15 × 9', '3')} = 45</code> <code>⇒ N<sub>phản xạ</sub> = (${frac('45', '15')} − 1) + (${frac('45', '9')} − 1) = 2 + 4 =</code> <b>6 lần</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng thu phóng đồng dạng chia <code>3</code> về phòng tối giản <code>5 × 3</code>: công thức <code>p' + q' − 2 = 5 + 3 − 2 = 6</code> lần phản xạ, kết thúc tại góc đối diện <code>C(15, 9)</code>.`,
    solutionHtml: `<p><b>Bước 1 (Chuyển bài toán phản xạ trong phòng 15 m × 9 m sang tia thẳng y = x trên lưới ảo):</b> Đặt góc xuất phát <code>A</code> tại gốc tọa độ <code>(0, 0)</code>, cạnh dài <code>15 m</code> nằm dọc trục hoành <code>Ox</code> và cạnh rộng <code>9 m</code> nằm dọc trục tung <code>Oy</code>:</p>
<ul>
  <li>Khi nhân bản căn phòng qua các mặt gương thành lưới vô hạn các ô chữ nhật <code>15 m × 9 m</code>, hệ thống vách gương dọc nằm tại <code>x = 15, 30, 45, ...</code> và hệ thống vách gương ngang nằm tại <code>y = 9, 18, 27, 36, 45, ...</code>.</li>
  <li>Tia laser bắn từ <code>(0, 0)</code> theo góc <code>45°</code> duỗi thẳng thành tia <code>y = x</code>. Nó chạm vào một cảm biến góc phòng lần đầu tiên khi gặp điểm <code>(L, L)</code> dương nhỏ nhất mà <code>L</code> đồng thời là bội của <code>15</code> và bội của <code>9</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Điểm dừng đầu tiên trên lưới gương ảo là <code>(L, L)</code> với <code>L = BCNN(15, 9)</code>.</p>
<p><b>Bước 2 (Tính BCNN(15, 9) và thiết lập công thức đếm tổng số vách gương bị cắt):</b> Phân tích hai kích thước ra thừa số nguyên tố: <code>15 = 3 × 5</code> và <code>9 = 3<sup>2</sup></code>, suy ra <code>ƯCLN(15, 9) = 3</code> và bội chung nhỏ nhất là <code>L = 3<sup>2</sup> × 5 = 45</code>. Trên hành trình từ <code>(0, 0)</code> tới <code>(45, 45)</code>:</p>
<div class="math-block">L = BCNN(15, 9) = 45 &nbsp;⇒&nbsp; N<sub>phản xạ</sub> = (${frac('45', '15')} − 1) + (${frac('45', '9')} − 1)</div>
<p>✅ <b>Chốt Bước 2:</b> Số ô phòng ảo tia đi qua là <code>m = 45 ÷ 15</code> theo phương ngang và <code>n = 45 ÷ 9</code> theo phương dọc.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép chia, trừ và kiểm tra tính phân biệt của các điểm chạm):</b> Ta tính chi tiết số lần chạm mỗi cặp tường đối diện:</p>
<ul>
  <li><b>Số lần phản xạ trên hai bức tường dọc (Đông / Tây):</b> Tia đi qua <code>m = 45 ÷ 15 = 3</code> ô phòng ngang nên xuyên qua <code>3 − 1 = 2</code> vách dọc nội bộ (tại <code>x = 15</code> và <code>x = 30</code>).</li>
  <li><b>Số lần phản xạ trên hai bức tường ngang (Bắc / Nam):</b> Tia đi qua <code>n = 45 ÷ 9 = 5</code> ô phòng dọc nên xuyên qua <code>5 − 1 = 4</code> vách ngang nội bộ (tại <code>y = 9, 18, 27</code> và <code>36</code>).</li>
  <li><b>Kiểm tra không trùng điểm góc giữa đường:</b> Trên tia <code>y = x</code>, tập mốc cắt vách dọc <code>{15, 30}</code> và tập mốc cắt vách ngang <code>{9, 18, 27, 36}</code> hoàn toàn rời nhau (không có phần tử chung), nên mỗi điểm cắt là đúng <code>1</code> lần bật gương trên cạnh tường!</li>
  <li><b>Cộng tổng số lần phản xạ:</b> <code>2 + 4 = 6</code> (lần).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tia laser phản xạ vào gương tổng cộng <code>6</code> lần.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta truy vết nhanh tọa độ thật trong phòng <code>15 × 9</code> (viết theo bội của <code>3 m</code>, tức trên lưới thu gọn <code>5 × 3</code>) để kiểm tra tận mắt từng lần bật gương:</p>
<ul>
  <li>Lộ trình 7 chặng thẳng nối 6 điểm chạm gương: <code>(0,0) → (9,9)</code> [lần 1] <code>→ (15,3)</code> [lần 2] <code>→ (12,0)</code> [lần 3] <code>→ (3,9)</code> [lần 4] <code>→ (0,6)</code> [lần 5] <code>→ (6,0)</code> [lần 6] <code>→ (15,9)</code>!</li>
  <li>Tia dừng chính xác tại góc đối diện <code>C(15, 9)</code> (do cả <code>m = 3</code> và <code>n = 5</code> đều là số lẻ) sau đúng <code>6</code> điểm bật gương!</li>
</ul>
<p>Vậy tia laser phản xạ vào gương tất cả <b>6 lần</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chuẩn hóa đơn vị đo bằng ƯCLN(15, 9) = 3 để đưa về phòng tối giản 5 × 3):</b> Số lần tia laser góc <code>45°</code> chạm tường chỉ phụ thuộc vào <b>tỉ số hình dáng</b> giữa chiều dài và chiều rộng chứ không phụ thuộc đơn vị đo! Vì cả <code>15 m</code> và <code>9 m</code> đều chia hết cho <code>d = ƯCLN(15, 9) = 3 m</code>:</p>
<ul>
  <li>Ta quy ước mỗi ô gạch vuông lớn cạnh <code>3 m</code> là <code>1</code> đơn vị dài mới.</li>
  <li>Khi đó căn phòng <code>15 m × 9 m</code> biến thành căn phòng tối giản kích thước <code>p' × q' = (15 ÷ 3) × (9 ÷ 3) = 5 × 3</code>, trong đó <code>ƯCLN(5, 3) = 1</code>.</li>
</ul>
<p><b>Bước 2 (Áp dụng định lý phản xạ trên phòng nguyên tố cùng nhau p' × q'):</b> Khi <code>p'</code> và <code>q'</code> nguyên tố cùng nhau (<code>ƯCLN(p', q') = 1</code>), bội chung nhỏ nhất của chúng luôn bằng tích <code>p' × q'</code>, nên số phòng ảo đi qua theo chiều ngang là <code>(p' × q') ÷ p' = q'</code> và theo chiều dọc là <code>(p' × q') ÷ q' = p'</code>:</p>
<div class="math-block">N<sub>phản xạ</sub> = (q' − 1) + (p' − 1) = p' + q' − 2 = 5 + 3 − 2 = 6 (lần)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sáu mốc chạm tường trên thang đo đơn vị <code>3 m</code> từ <code>0</code> tới <code>15</code> chính là các bội của <code>5</code> (<code>{5, 10}</code>) và các bội của <code>3</code> (<code>{3, 6, 9, 12}</code>), xếp theo thứ tự thời gian là <code>3, 5, 6, 9, 10, 12</code> — vừa đủ <b>6 lần</b> phản xạ đôi một tách biệt trước khi chạm đích <code>15</code>!</p>`
  });

  upgradeDetailedV26('205-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>7 lần</b> phản xạ. Trên lưới phòng ảo <code>12 m × 10 m</code>, tia đi qua <code>(3, 2)</code> có phương trình <code>2x = 3y</code>; tại góc ảo <code>(12m, 10n)</code> ta có <code>4m = 5n</code> cho nghiệm nhỏ nhất <code>(5, 4)</code>, tức tia cắt <code>4 + 3 = 7</code> vách gương.`,
    answerCalcHtml: `Tại góc ảo <code>(12m, 10n)</code> nằm trên tia qua <code>(3, 2)</code>: <code>${frac('12m', '3')} = ${frac('10n', '2')} ⇒ 4m = 5n ⇒ (m, n)<sub>min</sub> = (5, 4)</code> <code>⇒ (5 − 1) + (4 − 1) =</code> <b>7 lần</b>.`,
    answerVerifyHtml: `Kiểm chứng theo nhịp bay <code>t</code> qua véc-tơ <code>(3, 2)</code> tới đích <code>t = 20</code>: tia chạm vách dọc lúc <code>t ∈ {4, 8, 12, 16}</code> và vách ngang lúc <code>t ∈ {5, 10, 15}</code>, đủ <code>7</code> lần.`,
    solutionHtml: `<p><b>Bước 1 (Biểu diễn tia laser góc xiên đi qua điểm (3, 2) trên lưới phòng gương ảo 12 m × 10 m):</b> Điểm mới mẻ của đề MATHCOUNTS Target này là tia laser <b>không bắn theo góc 45°</b> mà bắn từ gốc <code>A(0, 0)</code> đi thẳng qua điểm <code>(3, 2)</code>:</p>
<ul>
  <li>Khi nhân bản căn phòng <code>12 m × 10 m</code> qua các bức tường gương thành lưới các phòng ảo nối tiếp nhau, quỹ đạo phản xạ vẫn được duỗi thẳng thành một tia thẳng duy nhất đi từ <code>(0, 0)</code> qua <code>(3, 2)</code>!</li>
  <li>Mọi điểm <code>(x, y)</code> nằm trên tia thẳng này đều giữ nguyên tỉ số ngang – dọc <code>x : y = 3 : 2</code>, viết dưới dạng tích chéo không phân số là <code>2x = 3y</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Trên lưới phòng gương ảo, tia laser chạy dọc theo đường thẳng <code>2x = 3y</code>.</p>
<p><b>Bước 2 (Thiết lập phương trình Diophantine tìm cảm biến góc phòng ảo đầu tiên):</b> Các cảm biến góc phòng trên lưới ảo nằm tại tọa độ <code>(12m, 10n)</code>, trong đó <code>m</code> là số ô phòng đi qua theo chiều ngang và <code>n</code> là số ô phòng đi qua theo chiều dọc (<code>m, n</code> nguyên dương). Thay <code>x = 12m</code> và <code>y = 10n</code> vào <code>2x = 3y</code>:</p>
<div class="math-block">2 × (12m) = 3 × (10n) &nbsp;⇔&nbsp; 24m = 30n &nbsp;⇔&nbsp; 4m = 5n</div>
<p>✅ <b>Chốt Bước 2:</b> Số phòng ngang <code>m</code> và số phòng dọc <code>n</code> phải là cặp số nguyên dương nhỏ nhất thỏa mãn <code>4m = 5n</code>.</p>
<p><b>Bước 3 (Giải tìm cặp (m, n) nguyên dương nhỏ nhất và đếm tổng số lần xuyên vách gương):</b> Ta lập luận chia hết rõ ràng từng bước:</p>
<ul>
  <li><b>Tìm <code>m</code> và <code>n</code> nhỏ nhất:</b> Từ <code>4m = 5n</code>, vế phải <code>5n</code> chia hết cho <code>5</code> nên <code>4m</code> phải chia hết cho <code>5</code>. Vì <code>ƯCLN(4, 5) = 1</code> nên <code>m</code> bắt buộc chia hết cho <code>5</code> ⇒ giá trị nguyên dương nhỏ nhất là <code>m = 5</code>. Thay <code>m = 5</code> vào <code>4 × 5 = 5n</code> tìm được <code>n = 4</code> (ứng với góc ảo <code>(60, 40)</code>).</li>
  <li><b>Đếm số vách gương dọc bị cắt:</b> Đi qua <code>m = 5</code> phòng ngang nên tia cắt qua <code>5 − 1 = 4</code> vách dọc nội bộ (tại <code>x = 12, 24, 36, 48</code>).</li>
  <li><b>Đếm số vách gương ngang bị cắt:</b> Đi qua <code>n = 4</code> phòng dọc nên tia cắt qua <code>4 − 1 = 3</code> vách ngang nội bộ (tại <code>y = 10, 20, 30</code>).</li>
  <li><b>Khẳng định không trùng điểm:</b> Nếu có một vách dọc và một vách ngang bị cắt tại cùng một điểm sớm hơn <code>(60, 40)</code> thì điểm đó đã là một góc phòng ảo <code>(12m', 10n')</code> với <code>m' &lt; 5</code>, mâu thuẫn với tính nhỏ nhất của <code>(5, 4)</code>! Vậy tổng số lần phản xạ là <code>4 + 3 = 7</code> (lần).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tia laser phản xạ đúng <code>7</code> lần trước khi trúng cảm biến góc.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Đặt tham số thời gian theo nhịp <code>(x, y) = (3t, 2t)</code> từ <code>t = 0</code> đến lúc dừng tại góc <code>(60, 40)</code> ứng với <code>t = 20</code>:</p>
<ul>
  <li>Tia chạm vách dọc (<code>3t</code> chia hết cho <code>12</code>, tức <code>t</code> chia hết cho <code>4</code>) tại <code>t ∈ {4, 8, 12, 16}</code> (4 lần).</li>
  <li>Tia chạm vách ngang (<code>2t</code> chia hết cho <code>10</code>, tức <code>t</code> chia hết cho <code>5</code>) tại <code>t ∈ {5, 10, 15}</code> (3 lần). Xếp theo thứ tự thời gian là <code>t = 4, 5, 8, 10, 12, 15, 16</code> — đủ đúng <code>7</code> lần chạm gương riêng biệt!</li>
</ul>
<p>Vậy tia laser đã phản xạ tất cả <b>7 lần</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Phép biến đổi "Co giãn hai thước đo" đưa tia góc xiên bất kỳ về lại tia 45°):</b> Vì sao tia đi qua <code>(3, 2)</code> lại khác tia <code>45°</code> đi qua <code>(1, 1)</code>? Chỉ vì mỗi nhịp tia tiến <code>3 m</code> theo phương ngang và <code>2 m</code> theo phương dọc! Ta có thể khử ngay độ lệch góc bằng cách chọn đơn vị thước đo riêng cho từng chiều của căn phòng <code>12 m × 10 m</code>:</p>
<ul>
  <li><b>Trên trục ngang (dài <code>12 m</code>):</b> Chọn <code>1</code> đơn vị ngang bằng <code>3 m</code> ⇒ chiều ngang phòng có độ dài mới là <code>P = 12 ÷ 3 = 4</code> (đơn vị ngang).</li>
  <li><b>Trên trục dọc (rộng <code>10 m</code>):</b> Chọn <code>1</code> đơn vị dọc bằng <code>2 m</code> ⇒ chiều dọc phòng có độ dài mới là <code>Q = 10 ÷ 2 = 5</code> (đơn vị dọc).</li>
</ul>
<p><b>Bước 2 (Giải bài toán tương đương tia 45° trong căn phòng chuẩn hóa 4 × 5):</b> Trong hệ đơn vị mới, điểm <code>(3 m, 2 m)</code> trở thành điểm <code>(1, 1)</code>, nên tia laser biến thành <b>tia <code>45°</code> chuẩn mực đi trong phòng chữ nhật <code>4 × 5</code></b>! Vì <code>ƯCLN(4, 5) = 1</code>, ta áp dụng trực tiếp công thức cho phòng tối giản:</p>
<div class="math-block">ƯCLN(4, 5) = 1 &nbsp;⇒&nbsp; N<sub>phản xạ</sub> = (4 − 1) + (5 − 1) = 3 + 4 = 7 (lần)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Lưu ý trên hệ <code>4 × 5</code>, tia đi qua <code>5</code> phòng ngang (lẻ → dừng ở vách Đông <code>x = 12</code>) và <code>4</code> phòng dọc (chẵn → dừng ở vách Nam <code>y = 0</code>), tức lọt vào cảm biến góc <code>B(12, 0)</code> sau đúng <b>7 lần</b> phản xạ!</p>`
  });

  upgradeDetailedV26('205-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>30 m</b>. Duỗi thẳng tia qua <code>(4, 3)</code> trên lưới phòng gương ảo <code>8 m × 9 m</code> theo tỉ lệ <code>3x = 4y</code>, góc ảo đầu tiên <code>(8m, 9n)</code> thỏa mãn <code>2m = 3n</code> cho điểm đích <code>(24, 18)</code>; tổng quãng đường bay là <code>√(24<sup>2</sup> + 18<sup>2</sup>) = 30 m</code>.`,
    answerCalcHtml: `Góc ảo đầu tiên <code>(8m, 9n)</code> thỏa mãn <code>${frac('8m', '4')} = ${frac('9n', '3')} ⇒ 2m = 3n ⇒ (m, n) = (3, 2)</code> <code>⇒ (24, 18)</code> <code>⇒ L = √(24<sup>2</sup> + 18<sup>2</sup>) = 6 × 5 =</code> <b>30 m</b>.`,
    answerVerifyHtml: `Kiểm chứng tổng 4 chặng thật trong phòng <code>8 × 9</code>: chặng 1 từ <code>(0,0) → (8,6)</code> dài <code>10 m</code>, hai chặng giữa mỗi chặng dài <code>5 m</code>, chặng 4 tới <code>(8,0)</code> dài <code>10 m</code>; tổng đúng <code>30 m</code>.`,
    solutionHtml: `<p><b>Bước 1 (Duỗi thẳng quỹ đạo gấp khúc thành đoạn thẳng trên lưới phòng gương ảo 8 m × 9 m):</b> Nhờ phép lấy đối xứng qua gương phẳng bảo toàn tuyệt đối độ dài mọi đoạn thẳng, tổng độ dài các chặng bay gấp khúc của tia laser trong phòng thật <code>8 m × 9 m</code> <b>bằng chính xác độ dài đoạn thẳng nối từ gốc <code>A(0, 0)</code> tới cảm biến góc đầu tiên</b> trên lưới phòng gương ảo!</p>
<ul>
  <li>Vì tia bắn từ <code>(0, 0)</code> đi thẳng qua điểm <code>(4, 3)</code> nên mọi điểm <code>(x, y)</code> trên tia duỗi thẳng đều thỏa mãn tỉ lệ <code>x : y = 4 : 3</code>, hay viết dạng tích chéo là <code>3x = 4y</code>.</li>
  <li>Các cảm biến góc trên lưới phòng ảo <code>8 m × 9 m</code> có tọa độ dạng <code>B'(8m, 9n)</code> với <code>m, n</code> là các số nguyên dương.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Cảm biến góc đầu tiên tia chạm tới là điểm <code>B'(8m, 9n)</code> ứng với cặp nguyên dương <code>(m, n)</code> nhỏ nhất thỏa mãn <code>3x = 4y</code>.</p>
<p><b>Bước 2 (Giải phương trình tìm tọa độ góc ảo đầu tiên và lập công thức quãng đường Pythagore):</b> Thay <code>x = 8m</code> và <code>y = 9n</code> vào phương trình đường thẳng <code>3x = 4y</code>:</p>
<div class="math-block">3 × (8m) = 4 × (9n) &nbsp;⇔&nbsp; 24m = 36n &nbsp;⇔&nbsp; 2m = 3n &nbsp;⇒&nbsp; L = √((8m)<sup>2</sup> + (9n)<sup>2</sup>)</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình rút gọn của chỉ số ô phòng là <code>2m = 3n</code>, và tổng quãng đường bay là <code>L = √((8m)<sup>2</sup> + (9n)<sup>2</sup>)</code>.</p>
<p><b>Bước 3 (Tính tường minh tọa độ (24, 18) và rút thừa số chung để khai căn nhanh):</b> Ta giải tuần tự từng phép tính mà không cần bình phương các số quá lớn:</p>
<ul>
  <li><b>Tìm cặp <code>(m, n)</code> nguyên dương nhỏ nhất:</b> Từ <code>2m = 3n</code> và <code>ƯCLN(2, 3) = 1</code>, suy ra <code>m</code> chia hết cho <code>3</code>; giá trị nguyên dương nhỏ nhất là <code>m = 3</code>, kéo theo <code>2 × 3 = 3n ⇒ n = 2</code>.</li>
  <li><b>Tính tọa độ góc ảo đích <code>B'</code>:</b> Hoành độ <code>x = 8 × 3 = 24</code> (<code>m</code>) và tung độ <code>y = 9 × 2 = 18</code> (<code>m</code>), tức điểm <code>B'(24, 18)</code>.</li>
  <li><b>Tính độ dài đoạn thẳng từ <code>(0, 0)</code> tới <code>(24, 18)</code>:</b> Nhận xét <code>24 = 6 × 4</code> và <code>18 = 6 × 3</code> có thừa số chung là <code>6</code>, nên theo Định lý Pythagore: <code>L = √((6 × 4)<sup>2</sup> + (6 × 3)<sup>2</sup>) = 6 × √(4<sup>2</sup> + 3<sup>2</sup>) = 6 × √(16 + 9) = 6 × √25 = 6 × 5 = 30</code> (<code>m</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng quãng đường tia laser đã bay từ lúc phát ra tới khi chạm cảm biến góc là <code>30 m</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Với <code>(m, n) = (3, 2)</code>, tia chỉ phản xạ <code>(3 − 1) + (2 − 1) = 3</code> lần (chia đường bay làm <code>4</code> chặng thẳng). Ta tính độ dài từng chặng thật trong phòng <code>8 m × 9 m</code>:</p>
<ul>
  <li>Chặng 1 từ <code>(0, 0) → (8, 6)</code> dài <code>√(8<sup>2</sup> + 6<sup>2</sup>) = 10 m</code>; Chặng 2 từ <code>(8, 6) → (4, 9)</code> dài <code>√(4<sup>2</sup> + 3<sup>2</sup>) = 5 m</code>.</li>
  <li>Chặng 3 từ <code>(4, 9) → (0, 6)</code> dài <code>√(4<sup>2</sup> + 3<sup>2</sup>) = 5 m</code>; Chặng 4 từ <code>(0, 6) → B(8, 0)</code> dài <code>√(8<sup>2</sup> + 6<sup>2</sup>) = 10 m</code>. Cộng 4 chặng thật: <code>10 + 5 + 5 + 10 = 30 m</code> (khớp 100%!).</li>
</ul>
<p>Vậy tổng quãng đường mà tia laser đã đi được là <b>30 m</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Định nghĩa "Nhịp bay cơ sở 5 mét" từ điểm định hướng (4, 3)):</b> Quan sát điểm <code>(4, 3)</code> mà tia laser đi qua ngay từ lúc xuất phát: cứ mỗi "nhịp cơ sở" tia dịch chuyển <code>4 m</code> theo phương ngang và <code>3 m</code> theo phương dọc (dù sau khi phản xạ gương hướng bay đổi sang trái/phải hay lên/xuống thì độ lớn <code>|Δx| = 4 m</code> và <code>|Δy| = 3 m</code> của một nhịp vẫn không hề thay đổi!):</p>
<ul>
  <li>Theo Định lý Pythagore trên tam giác vuông <code>3 – 4 – 5</code>, quãng đường xiên tia bay được trong mỗi <code>1</code> nhịp cơ sở luôn bằng: <code>d<sub>1 nhịp</sub> = √(4<sup>2</sup> + 3<sup>2</sup>) = √(16 + 9) = √25 = 5</code> (<code>m</code>).</li>
</ul>
<p><b>Bước 2 (Tìm số nhịp nguyên dương nhỏ nhất k bằng BCNN để tia chạm đúng góc phòng):</b> Sau <code>k</code> nhịp bay liên tiếp, tổng độ dịch ngang tích lũy là <code>4k</code> (<code>m</code>) và tổng độ dịch dọc tích lũy là <code>3k</code> (<code>m</code>). Tia đập trúng cảm biến góc lần đầu tiên tại số nguyên dương <code>k</code> nhỏ nhất sao cho <code>4k</code> chia hết cho chiều ngang phòng <code>8 m</code> đồng thời <code>3k</code> chia hết cho chiều dọc phòng <code>9 m</code>:</p>
<div class="math-block">(4k ⋮ 8 ⇔ k ⋮ 2) &nbsp;và&nbsp; (3k ⋮ 9 ⇔ k ⋮ 3) &nbsp;⇒&nbsp; k<sub>min</sub> = BCNN(2, 3) = 6 &nbsp;⇒&nbsp; L = 6 × 5 = 30 (m)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Tại <code>k = 6</code> nhịp, tổng dịch ngang là <code>4 × 6 = 24 = 3 × 8 m</code> và tổng dịch dọc là <code>3 × 6 = 18 = 2 × 9 m</code>, trùng khít tọa độ góc ảo <code>(24, 18)</code> của Cách 1 mà hoàn toàn không cần bình phương số hai chữ số! Đáp số: <b>30 m</b>.</p>`
  });


  // =========================================================================
  // CHUYÊN ĐỀ 209 (L7 • CĐ 09): SƠN & CẮT KHỐI 3D → ĐỈNH, CẠNH, MẶT 2D
  // =========================================================================

  upgradeDetailedV26('209-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>52 khối</b> lập phương nhỏ sơn đỏ đúng 1 mặt. Bóc bỏ viền mép <code>2</code> đơn vị trên từng mặt của hình hộp <code>6 × 5 × 4</code>, ba cặp mặt đối diện cho tổng cộng <code>2 × (4 × 3 + 4 × 2 + 3 × 2) = 52</code> khối.`,
    answerCalcHtml: `Tính phần ruột phẳng trên 3 cặp mặt đối diện: <code>N<sub>1</sub> = 2 × [(6 − 2)(5 − 2) + (6 − 2)(4 − 2) + (5 − 2)(4 − 2)] = 2 × (12 + 8 + 6) =</code> <b>52 khối</b>.`,
    answerVerifyHtml: `Kiểm chứng bảo toàn <code>120</code> khối đơn vị: <code>8</code> khối 3 mặt + <code>36</code> khối 2 mặt + <code>52</code> khối 1 mặt + <code>24</code> khối 0 mặt <code>= 120</code> khối khớp tuyệt đối.`,
    solutionHtml: `<p><b>Bước 1 (Hiểu bản chất quy luật "Bóc viền trừ 2" trên từng mặt phẳng của hình hộp):</b> Khối gỗ hình hộp chữ nhật kích thước <code>6 cm × 5 cm × 4 cm</code> được cưa thành <code>6 × 5 × 4 = 120</code> khối lập phương nhỏ cạnh <code>1 cm</code>. Hãy quan sát một mặt ngoài bất kỳ của khối hộp, chẳng hạn Mặt Nắp có lưới ô vuông <code>6 × 5</code>:</p>
<ul>
  <li>Toàn bộ các viên nằm ở vòng viền mép ngoài cùng của mặt <code>6 × 5</code> đều đồng thời tiếp giáp với các mặt đứng xung quanh nên bị dính <code>2</code> mặt sơn (ở cạnh) hoặc <code>3</code> mặt sơn (ở đỉnh góc).</li>
  <li>Chỉ những viên nằm lọt hẳn ở <b>phần ruột phẳng bên trong mặt</b> — sau khi bóc bỏ <code>2</code> hàng biên trước-sau và <code>2</code> cột biên trái-phải — mới chỉ phơi đúng <code>1</code> mặt ra ngoài!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Trên một mặt chữ nhật kích thước <code>p × q</code>, số khối nhỏ được sơn đúng 1 mặt luôn là hình chữ nhật lõi <code>(p − 2) × (q − 2)</code>.</p>
<p><b>Bước 2 (Thiết lập biểu thức tổng số khối sơn đúng 1 mặt trên cả 3 cặp mặt đối diện):</b> Hình hộp chữ nhật <code>6 × 5 × 4</code> có <code>6</code> mặt chia thành <code>3</code> cặp mặt đối diện bằng hệt nhau từng đôi một (Trên – Dưới <code>6 × 5</code>, Trước – Sau <code>6 × 4</code>, Trái – Phải <code>5 × 4</code>):</p>
<div class="math-block">N<sub>1 mặt</sub> = 2 × [ (6 − 2) × (5 − 2) + (6 − 2) × (4 − 2) + (5 − 2) × (4 − 2) ]</div>
<p>✅ <b>Chốt Bước 2:</b> Tổng số khối sơn 1 mặt bằng hai lần tổng diện tích ba lõi chữ nhật <code>4 × 3</code>, <code>4 × 2</code> và <code>3 × 2</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép trừ, phép nhân và phép cộng cho 3 cặp mặt):</b> Ta tính chi tiết số khối trên từng cặp mặt mà không gộp bước:</p>
<ul>
  <li><b>Cặp mặt Trên và Dưới (kích thước <code>6 × 5</code>):</b> Mỗi mặt có lõi <code>(6 − 2) × (5 − 2) = 4 × 3 = 12</code> khối ⇒ cả hai mặt có <code>2 × 12 = 24</code> khối.</li>
  <li><b>Cặp mặt Trước và Sau (kích thước <code>6 × 4</code>):</b> Mỗi mặt có lõi <code>(6 − 2) × (4 − 2) = 4 × 2 = 8</code> khối ⇒ cả hai mặt có <code>2 × 8 = 16</code> khối.</li>
  <li><b>Cặp mặt Trái và Phải (kích thước <code>5 × 4</code>):</b> Mỗi mặt có lõi <code>(5 − 2) × (4 − 2) = 3 × 2 = 6</code> khối ⇒ cả hai mặt có <code>2 × 6 = 12</code> khối.</li>
  <li><b>Tổng số khối sơn đỏ đúng 1 mặt trên cả 6 mặt:</b> <code>N<sub>1 mặt</sub> = 24 + 16 + 12 = 52</code> (khối).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Có tất cả <code>52</code> khối lập phương nhỏ được sơn đỏ đúng 1 mặt.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng định luật bảo toàn tổng thể tích <code>6 × 5 × 4 = 120</code> khối nhỏ qua đủ 4 nhóm sơn:</p>
<ul>
  <li><b>Nhóm 3 mặt sơn (8 đỉnh góc):</b> <code>8</code> khối. <b>Nhóm 2 mặt sơn (12 cạnh trừ đỉnh):</b> <code>4 × [(6 − 2) + (5 − 2) + (4 − 2)] = 4 × (4 + 3 + 2) = 36</code> khối.</li>
  <li><b>Nhóm 0 mặt sơn (ruột 3D bên trong):</b> <code>(6 − 2) × (5 − 2) × (4 − 2) = 4 × 3 × 2 = 24</code> khối. Cộng cả 4 nhóm: <code>8 + 36 + 52 + 24 = 120</code> khối (vừa khít 100%!).</li>
</ul>
<p>Vậy có tất cả <b>52 khối</b> lập phương nhỏ được sơn đỏ đúng 1 mặt.</p>`,
    sol1Html: `<p><b>Bước 1 (Tính riêng số lượng khối ở Đỉnh 3 mặt, Cạnh 2 mặt và Ruột 0 mặt):</b> Tổng số khối lập phương đơn vị được cưa ra từ khối hộp <code>6 × 5 × 4</code> là <code>120</code> khối. Vì mỗi khối nhỏ chỉ có thể dính <code>3</code>, <code>2</code>, <code>1</code> hoặc <code>0</code> mặt sơn, ta có thể tìm nhóm <code>1</code> mặt bằng phương pháp đếm phần bù:</p>
<ul>
  <li><b>Số khối sơn 3 mặt (nằm ở đỉnh):</b> Hình hộp chữ nhật luôn có đúng <code>8</code> đỉnh góc ⇒ <code>N<sub>3</sub> = 8</code> khối.</li>
  <li><b>Số khối sơn 2 mặt (nằm dọc 12 cạnh, trừ 2 đầu đỉnh):</b> Gồm <code>4</code> cạnh dài <code>6</code> (mỗi cạnh có <code>6 − 2 = 4</code> khối), <code>4</code> cạnh rộng <code>5</code> (mỗi cạnh có <code>5 − 2 = 3</code> khối), và <code>4</code> cạnh cao <code>4</code> (mỗi cạnh có <code>4 − 2 = 2</code> khối) ⇒ <code>N<sub>2</sub> = 4 × (4 + 3 + 2) = 36</code> khối.</li>
  <li><b>Số khối sơn 0 mặt (lõi gỗ 3D bên trong):</b> Gọt lớp vỏ dày <code>1 cm</code> ở cả 6 mặt còn khối hộp lõi <code>(6 − 2) × (5 − 2) × (4 − 2) = 4 × 3 × 2 = 24</code> khối ⇒ <code>N<sub>0</sub> = 24</code> khối.</li>
</ul>
<p><b>Bước 2 (Thực hiện phép trừ phần bù trên tổng 120 khối đơn vị):</b> Lấy tổng số khối trừ đi tổng của ba nhóm đã biết:</p>
<div class="math-block">N<sub>1</sub> = 120 − (N<sub>3</sub> + N<sub>2</sub> + N<sub>0</sub>) = 120 − (8 + 36 + 24) = 120 − 68 = 52 (khối)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phép đếm phần bù từ không gian 3 chiều và phép đếm trực tiếp trên 6 mặt phẳng 2 chiều ở Cách 1 hoàn toàn độc lập nhưng khớp nhau từng đơn vị tại đáp số <b>52 khối</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Tách mỗi kích thước của hình hộp thành tổng "Phần giữa + 2 đầu biên"):</b> Một phương pháp đại số tuyệt đẹp dùng được cho cả hình lập phương 4 chiều trong các kỳ thi Olympiad là tách mỗi cạnh dài <code>a</code> thành <code>(a − 2) + 2</code>, trong đó <code>(a − 2)</code> là số vị trí nằm ở khoảng giữa (không chạm sơn theo trục đó) và <code>2</code> là hai vị trí ở hai đầu mút (dính thêm <code>1</code> mặt sơn theo trục đó):</p>
<ul>
  <li>Trục dài: <code>6 = 4 + 2</code>; trục rộng: <code>5 = 3 + 2</code>; trục cao: <code>4 = 2 + 2</code>.</li>
  <li>Tổng số khối <code>120</code> chính là tích khai triển của ba ngoặc đơn: <code>(4 + 2) × (3 + 2) × (2 + 2)</code>.</li>
</ul>
<p><b>Bước 2 (Nhặt các hạng tử chứa đúng một lần thừa số biên "2" trong khai triển):</b> Khi nhân phân phối ba dấu ngoặc, một khối nhỏ được sơn <b>đúng 1 mặt</b> khi và chỉ khi tọa độ của nó chọn đầu biên (số <code>2</code>) ở đúng <code>1</code> dấu ngoặc và chọn phần giữa ở cả <code>2</code> dấu ngoặc còn lại:</p>
<div class="math-block">(4 + 2)(3 + 2)(2 + 2) = <u>(4×3×2)</u><sub>0 mặt</sub> + <u>2×(4×3 + 4×2 + 3×2)</u><sub>1 mặt</sub> + <u>4×(4 + 3 + 2)</u><sub>2 mặt</sub> + <u>8</u><sub>3 mặt</sub></div>
<ul>
  <li>Tính riêng hạng tử <code>1 mặt</code>: <code>2 × (12 + 8 + 6) = 2 × 26 = 52</code> (khối).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ một dòng khai triển đa thức duy nhất đã tự động sinh ra đồng thời cả bốn nhóm <code>24 + 52 + 36 + 8 = 120</code>, khẳng định chắc chắn đáp số <b>52 khối</b>.</p>`
  });

  upgradeDetailedV26('209-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>36 khối</b> nhỏ không dính sơn. Vì khối lập phương <code>5 × 5 × 5</code> đặt trên sàn nên mặt đáy không bị sơn; gọt 2 vách bên ở hai chiều ngang (còn <code>3</code>) và chỉ gọt 1 tầng nắp trên (còn <code>4</code>) được <code>3 × 3 × 4 = 36</code> khối.`,
    answerCalcHtml: `Tính kích thước khối lõi sạch sơn theo 3 trục không gian: <code>N<sub>0</sub> = (5 − 2) × (5 − 2) × (5 − 1) = 3 × 3 × 4 =</code> <b>36 khối</b>.`,
    answerVerifyHtml: `Kiểm chứng bảo toàn <code>125</code> khối khi sơn 5 mặt: <code>4</code> khối 3 mặt + <code>28</code> khối 2 mặt + <code>57</code> khối 1 mặt + <code>36</code> khối 0 mặt <code>= 125</code> khối khớp 100%.`,
    solutionHtml: `<p><b>Bước 1 (Phân tích số lớp vỏ bị dính sơn theo từng trục tọa độ khi mặt đáy chạm sàn):</b> Khối lập phương lớn <code>5 cm × 5 cm × 5 cm</code> gồm <code>125</code> khối nhỏ đơn vị được đặt cố định trên mặt sàn. Bình xịt sơn chỉ phủ lên <code>5</code> mặt lộ ra ngoài (Nắp trên + 4 mặt đứng xung quanh), còn <b>mặt đáy áp sát sàn hoàn toàn không bị sơn</b>. Ta xét điều kiện sạch sơn trên từng chiều:</p>
<ul>
  <li><b>Chiều ngang Trái – Phải (dài <code>5</code> ô):</b> Cả mặt ngoài cùng bên Trái và mặt ngoài cùng bên Phải đều dính sơn ⇒ phải bóc bỏ <code>2</code> lớp biên, còn lại <code>5 − 2 = 3</code> ô ở giữa.</li>
  <li><b>Chiều sâu Trước – Sau (rộng <code>5</code> ô):</b> Cả mặt ngoài cùng phía Trước và mặt ngoài cùng phía Sau đều dính sơn ⇒ phải bóc bỏ <code>2</code> lớp biên, còn lại <code>5 − 2 = 3</code> ô ở giữa.</li>
  <li><b>Chiều cao Trên – Dưới (cao <code>5</code> tầng):</b> Chỉ có mặt Nắp trên cùng dính sơn, còn mặt Đáy dưới cùng được sàn nhà che kín! Do đó theo chiều cao ta <b>chỉ bóc bỏ <code>1</code> tầng trên cùng</b>, giữ nguyên được <code>5 − 1 = 4</code> tầng bên dưới!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khối lõi hoàn toàn không dính sơn có dạng hình hộp chữ nhật kích thước <code>3 × 3 × 4</code> đặt sát sàn.</p>
<p><b>Bước 2 (Thiết lập công thức tính số khối nhỏ không dính mặt sơn nào):</b> Nhân ba kích thước của khối hộp lõi sạch sơn vừa xác định ở Bước 1:</p>
<div class="math-block">N<sub>0 mặt sơn</sub> = (5 − 2) × (5 − 2) × (5 − 1) = 3 × 3 × 4</div>
<p>✅ <b>Chốt Bước 2:</b> Số khối sạch sơn bằng tích <code>3 × 3 × 4</code> (nhiều hơn trường hợp sơn đủ 6 mặt đúng một lớp đáy <code>3 × 3 = 9</code> khối).</p>
<p><b>Bước 3 (Thực hiện tuần tự phép tính nhân số học):</b> Ta tính từng bước rõ ràng:</p>
<ul>
  <li>Diện tích mặt cắt ngang của lõi sạch sơn trên mỗi tầng là: <code>3 × 3 = 9</code> (khối trên mỗi tầng).</li>
  <li>Nhân với <code>4</code> tầng sạch sơn (từ Tầng 1 sát sàn lên tới Tầng 4): <code>N<sub>0 mặt sơn</sub> = 9 × 4 = 36</code> (khối nhỏ).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Có tất cả <code>36</code> khối lập phương nhỏ không dính bất kỳ mặt sơn nào.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để chắc chắn 100% không nhầm lẫn ở biên sát sàn, ta đếm đủ cả <code>4</code> nhóm sơn trên tổng <code>5<sup>3</sup> = 125</code> khối:</p>
<ul>
  <li><b>Nhóm 3 mặt sơn:</b> Chỉ có <code>4</code> đỉnh góc ở mặt nắp trên cùng (4 góc sát sàn chỉ dính 2 mặt đứng!) ⇒ <code>4</code> khối.</li>
  <li><b>Nhóm 2 mặt sơn:</b> Gồm <code>4</code> cạnh ngang trên nắp (<code>4 × 3 = 12</code>) cộng <code>4</code> cột đứng ở 4 góc từ tầng 1 đến tầng 4 (<code>4 × 4 = 16</code>) ⇒ <code>12 + 16 = 28</code> khối.</li>
  <li><b>Nhóm 1 mặt sơn:</b> Gồm ruột mặt nắp (<code>3 × 3 = 9</code>) cộng phần giữa của 4 mặt bên cao 4 tầng dưới (<code>4 × 3 × 4 = 48</code>) ⇒ <code>9 + 48 = 57</code> khối. Tổng 4 nhóm: <code>4 + 28 + 57 + 36 = 125</code> khối (khớp 100%!).</li>
</ul>
<p>Vậy có tất cả <b>36 khối</b> nhỏ không dính mặt sơn nào.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Thái ngang khối 5 × 5 × 5 thành 5 tầng phẳng từ đỉnh xuống mặt sàn):</b> Thay vì tưởng tượng khối hộp lõi 3D, ta cắt ngang khối lập phương thành <code>5</code> tầng phẳng đánh số từ Tầng 5 (trên đỉnh) xuống Tầng 1 (áp sát sàn nhà), mỗi tầng gồm <code>5 × 5 = 25</code> khối nhỏ:</p>
<ul>
  <li><b>Xét Tầng 5 (tầng trên cùng):</b> Toàn bộ <code>25</code> khối nhỏ của tầng này đều lộ mặt trên ra ngoài và bị phun sơn xanh trực tiếp từ trên xuống ⇒ Tầng 5 có <b><code>0</code> khối</b> sạch sơn.</li>
  <li><b>Xét một tầng bất kỳ trong 4 tầng dưới (Tầng 4, Tầng 3, Tầng 2 và Tầng 1 sát sàn):</b> Mặt trên và mặt dưới của mọi khối trong 4 tầng này đều bị che kín (bởi tầng gỗ lân cận hoặc bởi sàn nhà!). Chỉ có vòng viền chu vi ngoài cùng của bảng <code>5 × 5</code> (gồm <code>25 − 9 = 16</code> khối biên) bị phun sơn vào 4 mặt đứng xung quanh, còn lại đúng <code>3 × 3 = 9</code> khối ở tâm tầng hoàn toàn sạch sơn!</li>
</ul>
<p><b>Bước 2 (Cộng tổng số khối sạch sơn trên cả 5 tầng ngang):</b> Tổng hợp kết quả đếm trên từng lát cắt ngang:</p>
<div class="math-block">N<sub>0 mặt sơn</sub> = 0 (Tầng 5) + 9 (Tầng 4) + 9 (Tầng 3) + 9 (Tầng 2) + 9 (Tầng 1) = 4 × 9 = 36</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể lấy kết quả quen thuộc khi sơn đủ 6 mặt là <code>(5 − 2)<sup>3</sup> = 27</code> khối rồi cộng thêm <code>3 × 3 = 9</code> khối ở tâm mặt đáy được sàn nhà che sơn: <code>27 + 9 =</code> <b>36 khối</b>!</p>`
  });

  upgradeDetailedV26('209-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>8</b> (hay <b>n = 8</b>). Đặt cạnh lõi là <code>k = n − 2 &gt; 0</code>, số khối sơn 1 mặt là <code>6k<sup>2</sup></code> và số khối sơn 0 mặt là <code>k<sup>3</sup></code>; từ <code>6k<sup>2</sup> = k<sup>3</sup></code> suy ra <code>k = 6</code>, nên <code>n = 6 + 2 = 8</code>.`,
    answerCalcHtml: `Đặt <code>k = n − 2 &gt; 0</code>: cân bằng <code>N<sub>1</sub> = N<sub>0</sub> ⇔ 6(n − 2)<sup>2</sup> = (n − 2)<sup>3</sup></code> <code>⇒ 6k<sup>2</sup> = k<sup>3</sup> ⇒ k = 6</code> <code>⇒ n = 6 + 2 =</code> <b>8</b>.`,
    answerVerifyHtml: `Thử lại với <code>n = 8</code> (tổng <code>8<sup>3</sup> = 512</code> khối): nhóm 1 mặt có <code>6 × 6<sup>2</sup> = 216</code> khối, nhóm 0 mặt có <code>6<sup>3</sup> = 216</code> khối (bằng nhau tuyệt đối!).`,
    solutionHtml: `<p><b>Bước 1 (Biểu diễn số khối sơn 1 mặt và số khối sơn 0 mặt theo cạnh lõi k = n − 2):</b> Xét khối lập phương lớn kích thước <code>n × n × n</code> được sơn kín cả <code>6</code> mặt ngoài (với <code>n &gt; 2</code> nguyên dương). Để công thức đại số thật gọn, ta đặt độ dài cạnh của phần lõi sau khi bóc vỏ là <code>k = n − 2</code> (do <code>n &gt; 2</code> nên <code>k ≥ 1</code> là số nguyên dương):</p>
<ul>
  <li><b>Số khối đơn vị được sơn đúng 1 mặt (<code>N<sub>1</sub></code>):</b> Trên mỗi mặt vuông <code>n × n</code>, bóc bỏ vòng viền mép cạnh (<code>− 2</code> ở mỗi chiều) còn lại hình vuông phẳng kích thước <code>(n − 2) × (n − 2) = k<sup>2</sup></code> khối. Nhân cho <code>6</code> mặt bằng nhau của hình lập phương được <code>N<sub>1</sub> = 6 × k<sup>2</sup></code>.</li>
  <li><b>Số khối đơn vị không có mặt nào được sơn (<code>N<sub>0</sub></code>):</b> Bóc bỏ lớp vỏ dày <code>1</code> đơn vị ở cả <code>6</code> phía còn lại khối lập phương ruột ở tâm có kích thước <code>(n − 2) × (n − 2) × (n − 2) = k<sup>3</sup></code> khối, tức <code>N<sub>0</sub> = k<sup>3</sup></code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Theo ẩn phụ <code>k = n − 2 &gt; 0</code>, ta có <code>N<sub>1</sub> = 6k<sup>2</sup></code> và <code>N<sub>0</sub> = k<sup>3</sup></code>.</p>
<p><b>Bước 2 (Thiết lập phương trình cân bằng từ giả thiết N<sub>1</sub> = N<sub>0</sub> của đề bài):</b> Đề bài cho biết số lượng khối sơn đúng 1 mặt bằng chính xác số lượng khối không có mặt nào được sơn:</p>
<div class="math-block">N<sub>1</sub> = N<sub>0</sub> &nbsp;⇔&nbsp; 6 × k<sup>2</sup> = k<sup>3</sup> &nbsp;&nbsp;(với k = n − 2 &gt; 0)</div>
<p>✅ <b>Chốt Bước 2:</b> Bài toán quy về giải phương trình lũy thừa <code>6k<sup>2</sup> = k<sup>3</sup></code> trên miền <code>k &gt; 0</code>.</p>
<p><b>Bước 3 (Biến đổi đại số tuần tự từng dòng tìm k rồi trả về kích thước gốc n):</b> Ta giải phương trình cẩn thận không chia cho số <code>0</code>:</p>
<ul>
  <li><b>Kiểm tra điều kiện chia hai vế:</b> Vì đề cho <code>n &gt; 2</code> nên <code>k = n − 2 &gt; 0</code>, kéo theo bình phương <code>k<sup>2</sup> &gt; 0</code> (chắc chắn khác <code>0</code>).</li>
  <li><b>Chia cả hai vế của <code>6 × k<sup>2</sup> = k × k<sup>2</sup></code> cho số dương <code>k<sup>2</sup></code>:</b> Ta rút gọn được ngay <code>6 = k</code>, hay <code>k = 6</code>.</li>
  <li><b>Suy ra kích thước cạnh khối lập phương lớn <code>n</code>:</b> Thay <code>n − 2 = 6</code>, cộng <code>2</code> vào cả hai vế được <code>n = 6 + 2 = 8</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Giá trị duy nhất của cạnh khối lập phương lớn thỏa mãn đề bài là <code>n = 8</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp <code>n = 8</code> (tổng cộng <code>8<sup>3</sup> = 512</code> khối đơn vị) để kiểm chứng toàn bộ bảng phân loại:</p>
<ul>
  <li>Số khối sơn 1 mặt là <code>6 × (8 − 2)<sup>2</sup> = 6 × 36 = 216</code> khối; số khối sơn 0 mặt là <code>(8 − 2)<sup>3</sup> = 6<sup>3</sup> = 216</code> khối (bằng nhau khít <code>216 = 216</code>!).</li>
  <li>Số khối sơn 2 mặt là <code>12 × (8 − 2) = 72</code> khối và sơn 3 mặt là <code>8</code> khối; tổng <code>8 + 72 + 216 + 216 = 512 = 8<sup>3</sup></code> (khớp 100%!).</li>
</ul>
<p>Vậy giá trị cần tìm là <b>n = 8</b> (nhập <b>8</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (So sánh trực quan bằng "Số tấm vuông phẳng k × k" mà không cần đặt phương trình bậc ba):</b> Gọi <code>k = n − 2</code> (<code>k ≥ 1</code>) là cạnh của phần ruột sau khi gọt bỏ lớp vỏ ngoài. Hãy nhìn hình dạng hình học của hai nhóm khối đang được đem ra so sánh bằng nhau:</p>
<ul>
  <li><b>Nhóm sơn đúng 1 mặt:</b> Là phần lõi phẳng nằm trên <code>6</code> mặt ngoài của hình lập phương, tức gồm đúng <b><code>6</code> tấm vuông phẳng</b>, mỗi tấm có kích thước <code>k × k</code> khối nhỏ.</li>
  <li><b>Nhóm không dính sơn (khối lập phương ruột <code>k × k × k</code>):</b> Nếu ta cắt ngang khối ruột này thành từng tầng phẳng dày <code>1</code> đơn vị xếp chồng lên nhau, ta thu được đúng <b><code>k</code> tấm vuông phẳng</b>, mỗi tấm cũng có kích thước y hệt <code>k × k</code> khối nhỏ!</li>
</ul>
<p><b>Bước 2 (Đối chiếu số lượng tấm vuông bằng nhau để tìm ngay k và n):</b> Vì mỗi tấm vuông đều chứa cùng một số lượng <code>k × k</code> viên gỗ dương như nhau, hai nhóm bằng nhau khi và chỉ khi số tấm vuông của hai nhóm bằng nhau:</p>
<div class="math-block">k × (k × k) = 6 × (k × k) &nbsp;⇒&nbsp; Số tầng ruột k = 6 &nbsp;⇒&nbsp; n = k + 2 = 6 + 2 = 8</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ phép cắt lớp thành các tấm vuông <code>k × k</code>, ta còn thấy ngay: nếu <code>n &lt; 8</code> (<code>k &lt; 6</code>) thì nhóm 1 mặt nhiều hơn nhóm 0 mặt; còn nếu <code>n &gt; 8</code> (<code>k &gt; 6</code>) thì nhóm 0 mặt vượt nhóm 1 mặt! Vị trí cân bằng duy nhất là <b>n = 8</b>.</p>`
  });

  upgradeDetailedV26('209-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>8 khối</b> đơn vị không dính sơn. Trong lõi <code>3 × 3 × 3</code> gồm <code>27</code> khối, ba đường hầm xuyên tâm khoan mất <code>7</code> khối và làm sơn thấm vào <code>12</code> khối giữa cạnh, chỉ còn đúng <code>8</code> khối ở 8 đỉnh góc của lõi là sạch sơn.`,
    answerCalcHtml: `Xét trên khối lõi <code>3 × 3 × 3</code> (<code>27</code> viên): <code>N<sub>sạch</sub> = 27 − (1 + 6)<sub>bị khoan</sub> − 12<sub>chạm vách hầm</sub> = 27 − 19 =</code> <b>8 khối</b>.`,
    answerVerifyHtml: `Kiểm chứng tọa độ tâm <code>(0,0,0)</code>: không chạm vỏ ngoài (<code>≠ ±2</code>) và không kề hầm (<code>≠ 0</code>) ép cả 3 tọa độ thuộc <code>{−1, +1}</code>, cho đúng <code>2<sup>3</sup> = 8</code> khối.`,
    solutionHtml: `<p><b>Bước 1 (Loại toàn bộ lớp vỏ ngoài của khối 5 × 5 × 5 để thu hẹp về khối Rubik lõi 3 × 3 × 3):</b> Khi nhúng chìm toàn bộ khối rỗng vào thùng sơn vàng, sơn phủ kín cả mặt ngoài của khối <code>5 × 5 × 5</code> lẫn mọi vách bên trong 3 đường hầm:</p>
<ul>
  <li>Mọi khối đơn vị nằm ở lớp vỏ ngoài cùng của khối <code>5 × 5 × 5</code> đều phơi ít nhất 1 mặt ra mặt ngoài nên chắc chắn dính sơn 100%.</li>
  <li>Do đó, ứng viên có cơ hội không dính sơn bắt buộc phải nằm trọn bên trong phần ruột <code>(5 − 2) × (5 − 2) × (5 − 2) = 3 × 3 × 3</code> (gồm <code>27</code> vị trí, giống hệt một khối đồ chơi Rubik <code>3 × 3 × 3</code> đặt ở tâm!).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mọi khối sạch sơn đều phải nằm trong <code>27</code> vị trí của khối Rubik lõi <code>3 × 3 × 3</code>.</p>
<p><b>Bước 2 (Phân loại 27 vị trí của khối Rubik lõi 3 × 3 × 3 dưới tác động của 3 đường hầm xuyên tâm):</b> Một khối Rubik <code>3 × 3 × 3</code> luôn gồm <code>4</code> nhóm vị trí rời nhau: <code>1</code> viên Tâm giữa ruột + <code>6</code> viên Tâm mặt + <code>12</code> viên Giữa cạnh + <code>8</code> viên Đỉnh góc (<code>1 + 6 + 12 + 8 = 27</code>). Khi đục 3 đường hầm mảnh <code>1 × 1 × 5</code> đi xuyên qua tâm của 3 cặp mặt đối diện:</p>
<ul>
  <li>Phần giao của 3 đường hầm với khối lõi <code>3 × 3 × 3</code> đã khoan mất hoàn toàn <b><code>1</code> viên Tâm giữa ruột</b> và toàn bộ <b><code>6</code> viên Tâm mặt</b> (tổng cộng <code>7</code> vị trí biến thành lòng ống hầm chứa đầy nước sơn vàng!).</li>
</ul>
<div class="math-block">N<sub>0 mặt sơn</sub> = 27 (lõi 3×3×3) − 7 (bị khoan thành hầm) − 12 (kề vách hầm) = 8 (khối)</div>
<p>✅ <b>Chốt Bước 2:</b> Trong lõi <code>3 × 3 × 3</code> chỉ còn lại <code>27 − 7 = 20</code> khối gỗ thật (gồm <code>12</code> viên Giữa cạnh và <code>8</code> viên Đỉnh góc).</p>
<p><b>Bước 3 (Kiểm tra từng mặt tiếp xúc của 12 viên Giữa cạnh và 8 viên Đỉnh góc của lõi):</b> Ta xét tỉ mỉ hai nhóm còn lại trong <code>20</code> khối gỗ đó:</p>
<ul>
  <li><b>Xét 12 viên Giữa cạnh của lõi <code>3 × 3 × 3</code>:</b> Trên khối Rubik <code>3 × 3 × 3</code>, mỗi viên Giữa cạnh luôn áp mặt trực tiếp vào <code>2</code> viên Tâm mặt lân cận. Vì cả <code>6</code> viên Tâm mặt giờ đã là lòng hầm ngập sơn, nên mỗi viên trong <code>12</code> viên Giữa cạnh đều lộ <code>2</code> mặt vào lòng hầm và bị sơn vàng thấm ướt! (Loại cả <code>12</code> viên).</li>
  <li><b>Xét 8 viên Đỉnh góc của lõi <code>3 × 3 × 3</code>:</b> Mỗi viên góc có <code>6</code> mặt: <code>3</code> mặt hướng vào trong thì áp khít vào <code>3</code> viên Giữa cạnh (vẫn là gỗ đặc, chắn kín không cho sơn từ hầm lọt qua!); <code>3</code> mặt hướng ra ngoài thì áp khít vào lớp vỏ ngoài của khối <code>5 × 5 × 5</code> ở vị trí chéo góc (cũng là gỗ đặc chưa hề bị khoan!).</li>
  <li>Cả <code>6/6</code> mặt của mỗi viên trong <code>8</code> viên Đỉnh góc của lõi đều được <code>6</code> viên gỗ đặc bao bọc kín mít nên hoàn toàn khô ráo!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Còn lại đúng <code>8</code> khối đơn vị hoàn toàn không dính mặt sơn nào.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng phương pháp tọa độ 3 chiều <code>(x, y, z)</code> với tâm khối tại <code>(0, 0, 0)</code> và mỗi tọa độ thuộc tập <code>{−2, −1, 0, 1, 2}</code>:</p>
<ul>
  <li>Không nằm ở vỏ ngoài đòi hỏi <code>x, y, z ∈ {−1, 0, 1}</code>; ba đường hầm là các ô có ít nhất <code>2</code> tọa độ bằng <code>0</code>.</li>
  <li>Một ô gỗ <code>(x, y, z)</code> không kề mặt với hầm khi và chỉ khi <b>không có tọa độ nào bằng <code>0</code></b> (vì nếu có 1 số <code>0</code>, ví dụ <code>(1, 1, 0)</code>, thì ô kề mặt <code>(1, 0, 0)</code> đã có 2 số <code>0</code> tức thuộc hầm!). Vậy <code>x, y, z ∈ {−1, +1}</code>, cho đúng <code>2 × 2 × 2 = 8</code> khối <code>(±1, ±1, ±1)</code> (khớp 100%!).</li>
</ul>
<p>Vậy còn lại đúng <b>8 khối</b> đơn vị hoàn toàn không dính sơn.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chụp cắt lớp 5 tầng nằm ngang của khối 5 × 5 × 5 đã đục hầm chữ thập):</b> Cắt khối <code>5 × 5 × 5</code> từ dưới lên trên thành <code>5</code> tầng phẳng đánh số Tầng 1 đến Tầng 5 (mỗi tầng là bảng vuông <code>5 × 5</code>) và chỉ cần quan sát vùng lõi vuông <code>3 × 3</code> ở giữa mỗi tầng:</p>
<ul>
  <li><b>Tầng 1 (đáy dưới) và Tầng 5 (nắp trên):</b> Toàn bộ mặt dưới của Tầng 1 và mặt trên của Tầng 5 tiếp xúc trực tiếp với sơn bên ngoài khi nhúng chìm ⇒ cả hai tầng này đều có <b><code>0</code> khối</b> sạch sơn.</li>
  <li><b>Tầng 3 (tầng chính giữa tâm):</b> Hai đường hầm nằm ngang cắt nhau thành dấu cộng chữ thập ngay trên Tầng 3, khoét mất <code>5</code> ô của lõi <code>3 × 3</code>; bốn ô góc còn lại của lõi <code>3 × 3</code> trên Tầng 3 lại áp sát ngay vào các cánh của chữ thập hầm đó ⇒ Tầng 3 cũng có <b><code>0</code> khối</b> sạch sơn!</li>
</ul>
<p><b>Bước 2 (Đếm các ô góc khô ráo trên Tầng 2 và Tầng 4 để cộng tổng):</b> Bây giờ nhìn vào lõi vuông <code>3 × 3</code> của <b>Tầng 2</b> (và hoàn toàn đối xứng là <b>Tầng 4</b>): hai tầng này chỉ bị duy nhất đường hầm thẳng đứng xuyên qua <code>1</code> lỗ nhỏ ở đúng ô chính tâm!</p>
<div class="math-block">Lõi 3×3 của Tầng 2: 9 − 1 (lỗ tâm) − 4 (ô cạnh chạm lỗ tâm &amp; chạm hầm Tầng 3) = 4 khối góc sạch</div>
<ul>
  <li>Bốn khối ở 4 góc của lõi <code>3 × 3</code> tại Tầng 2 chỉ chạm chéo đỉnh với lỗ tâm (không chung mặt), mặt dưới chạm gỗ đặc Tầng 1, mặt trên chạm 4 khối góc đặc của Tầng 3 ⇒ cả <code>4</code> khối đều sạch sơn 100%! Tương tự Tầng 4 có <code>4</code> khối sạch sơn.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cộng số khối sạch sơn qua cả 5 lát cắt: <code>0 + 4 + 0 + 4 + 0 =</code> <b>8 khối</b> — trực quan tuyệt đối và khớp hoàn toàn với phương pháp lõi Rubik!</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 210 (L7 • CĐ 10): NGHIÊNG BỂ & THIẾT DIỆN (THỂ TÍCH 3D → 2D)
  // =========================================================================

  upgradeDetailedV26('210-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>4 dm</b>. Khi nghiêng bể kín quanh cạnh đáy phải, tiết diện nước trên mặt trước biến từ hình chữ nhật cao <code>7 dm</code> thành hình thang vuông có vách phải cao <code>10 dm</code>; bảo toàn trung bình hai đáy <code>(x + 10) ÷ 2 = 7</code> cho ngay <code>x = 4 dm</code>.`,
    answerCalcHtml: `Bảo toàn diện tích tiết diện trước <code>12 × 7 = 84 dm<sup>2</sup></code>: <code>${frac('x + 10', '2')} × 12 = 12 × 7</code> <code>⇒ ${frac('x + 10', '2')} = 7</code> <code>⇒ x = 14 − 10 =</code> <b>4 dm</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng thể tích nước 3D: lúc bể nằm ngang có <code>12 × 5 × 7 = 420 dm<sup>3</sup></code>; lúc nghiêng thành lăng trụ hình thang vuông có <code>${frac('4 + 10', '2')} × 12 × 5 = 420 dm<sup>3</sup></code>.`,
    solutionHtml: `<p><b>Bước 1 (Chiếu bài toán thể tích bể 3D xuống diện tích mặt kính phẳng 2D phía trước):</b> Bể kính kín có chiều dài đáy <code>12 dm</code>, chiều rộng (bề sâu) <code>5 dm</code> và chiều cao <code>10 dm</code>. Vì người ta xoay nghiêng bể quanh cạnh đáy bên phải dài <code>5 dm</code>:</p>
<ul>
  <li>Mực nước hoàn toàn đồng nhất dọc theo suốt bề sâu <code>5 dm</code> từ thành kính trước ra thành kính sau (khối nước luôn là một hình lăng trụ đứng có chiều cao lăng trụ bằng <code>5 dm</code>).</li>
  <li>Thể tích nước không đổi bằng <code>S<sub>mặt trước</sub> × 5</code>, nên <b>diện tích phần nước nhìn trên mặt kính trước <code>12 dm × 10 dm</code> được bảo toàn tuyệt đối</b>!</li>
  <li>Lúc đặt nằm ngang mực nước cao đều <code>7 dm</code>, diện tích phần nước ở mặt trước là: <code>S<sub>nước</sub> = 12 × 7 = 84</code> (<code>dm<sup>2</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Diện tích tiết diện nước trên mặt kính trước luôn cố định bằng <code>84 dm<sup>2</sup></code>.</p>
<p><b>Bước 2 (Thiết lập phương trình diện tích Hình thang vuông khi nước chạm mép trên vách phải):</b> Gọi <code>x</code> (<code>dm</code>) là độ cao mực nước còn bám dọc theo vách bên trái khi mực nước ở vách bên phải vừa dâng chạm đúng mép nắp trên (<code>10 dm</code>). Giả sử <code>x ≥ 0</code>, tiết diện nước trên mặt trước là một <b>hình thang vuông</b> có hai đáy song song là <code>x</code> và <code>10</code>, chiều cao vuông góc nối hai đáy chính là đáy bể <code>12 dm</code>:</p>
<div class="math-block">S<sub>thang vuông</sub> = ${frac('x + 10', '2')} × 12 = 84</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình bảo toàn diện tích mặt nước 2D là <code>${frac('x + 10', '2')} × 12 = 84</code>.</p>
<p><b>Bước 3 (Giải phương trình bậc nhất tuần tự từng dòng và kiểm tra điều kiện phủ đáy):</b> Ta biến đổi đại số từng nấc rõ ràng:</p>
<ul>
  <li><b>Chia cả hai vế của phương trình cho <code>12</code>:</b> Vì <code>84 ÷ 12 = 7</code>, ta thu được quy tắc trung bình cộng cực đẹp <code>${frac('x + 10', '2')} = 7</code>.</li>
  <li><b>Nhân cả hai vế với <code>2</code>:</b> Tổng độ cao cột nước ở hai vách là <code>x + 10 = 14</code>.</li>
  <li><b>Trừ cả hai vế cho <code>10</code>:</b> <code>x = 14 − 10 = 4</code> (<code>dm</code>).</li>
  <li><b>Kiểm tra tính hợp lệ hình học:</b> Giá trị <code>x = 4 dm</code> lớn hơn <code>0</code> và nhỏ hơn <code>10 dm</code>, chứng tỏ nước thực sự vẫn phủ kín trọn đáy bể <code>12 dm</code> và chưa rút khỏi vách trái!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Độ cao mực nước bám dọc vách bên trái là <code>x = 4 dm</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng thể tích 3D đầy đủ của cả phần nước và phần không khí trong bể kính kín (tổng dung tích bể <code>12 × 5 × 10 = 600 dm<sup>3</sup></code>):</p>
<ul>
  <li>Thể tích nước: ban đầu là <code>12 × 5 × 7 = 420 dm<sup>3</sup></code>; khi nghiêng với hai đáy <code>4 dm, 10 dm</code> là <code>${frac('4 + 10', '2')} × 12 × 5 = 7 × 60 = 420 dm<sup>3</sup></code> (khớp!).</li>
  <li>Thể tích không khí phía trên: ban đầu là <code>12 × 5 × (10 − 7) = 180 dm<sup>3</sup></code>; khi nghiêng là lăng trụ tam giác vuông góc trên-trái <code>${frac('1', '2')} × (10 − 4) × 12 × 5 = 3 × 60 = 180 dm<sup>3</sup></code> (khớp 100%!).</li>
</ul>
<p>Vậy mực nước dọc theo vách bên trái cao <b>4 dm</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Xác định tâm đối xứng M của mặt thoáng nước khi bể nằm ngang):</b> Trên mặt kính trước <code>12 dm × 10 dm</code>, khi bể đặt nằm ngang thì mặt thoáng của nước là đoạn thẳng ngang ở độ cao <code>h<sub>0</sub> = 7 dm</code>. Gọi <code>M</code> là trung điểm chính giữa của đoạn mặt nước đó (<code>M</code> cách vách trái <code>6 dm</code>, cách vách phải <code>6 dm</code> và cao <code>7 dm</code>):</p>
<ul>
  <li>Khi nghiêng bể sao cho mặt nước vẫn chạm vào cả hai vách đứng trái và phải, xét đường thẳng xoay qua tâm cố định <code>M</code>: tam giác vuông phần nước <b>dâng lên thêm</b> ở bên phải <code>M</code> và tam giác vuông phần nước <b>hạ thấp xuống</b> ở bên trái <code>M</code> có hai cạnh góc vuông ngang cùng bằng <code>6 dm</code> và hai góc nhọn đối đỉnh tại <code>M</code> bằng nhau.</li>
  <li>Do đó hai tam giác vuông này <b>bằng hệt nhau (trường hợp <code>g.c.g</code>)</b> — lượng nước hụt đi bên trái chảy sang lấp vừa khít phần dâng lên bên phải, bảo toàn đúng diện tích nước!</li>
</ul>
<p><b>Bước 2 (Áp dụng định luật bất biến trung bình cộng hai vách để nhẩm ngay x):</b> Nhờ mặt nước luôn đi qua điểm cố định <code>M</code> cao <code>7 dm</code>, vách bên phải dâng cao thêm bao nhiêu đề-xi-mét thì vách bên trái phải hạ thấp xuống bấy nhiêu đề-xi-mét:</p>
<div class="math-block">Δh = 10 − 7 = 3 (dm) &nbsp;⇒&nbsp; x = 7 − Δh = 7 − 3 = 4 (dm)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trung bình cộng độ cao nước ở hai vách là <code>(4 + 10) ÷ 2 = 7 dm</code> đúng bằng mực nước ban đầu, khẳng định đáp số <b>4 dm</b> chỉ trong 3 giây nhẩm!</p>`,
    sol2Html: `<p><b>Bước 1 (Đổi đối tượng sang theo dõi "Khối bọt không khí" không đổi trong bể kín):</b> Vì bể kính có nắp đậy kín hoàn toàn, khi nước dồn sang góc dưới-phải thì toàn bộ phần <b>không khí</b> trong bể bị dồn gọn lên góc trên-trái mà tổng thể tích (và diện tích tiết diện trước) của không khí vẫn giữ nguyên không đổi!</p>
<ul>
  <li>Trên mặt kính trước <code>12 dm × 10 dm</code>, lúc bể nằm ngang mực nước cao <code>7 dm</code> nên lớp không khí phía trên là hình chữ nhật dài <code>12 dm</code>, cao <code>10 − 7 = 3 dm</code>.</li>
  <li>Diện tích tiết diện không khí cố định bằng: <code>S<sub>khí</sub> = 12 × 3 = 36</code> (<code>dm<sup>2</sup></code>).</li>
</ul>
<p><b>Bước 2 (Lập phương trình diện tích Tam giác vuông không khí ở góc trên-trái):</b> Khi mực nước bên vách phải vừa chạm mép nắp trên (<code>10 dm</code>) và bên vách trái còn cao <code>x dm</code>, phần không khí ở góc trên-trái tạo thành một <b>tam giác vuông</b> (vuông tại góc nắp trên-trái) có cạnh ngang là nắp bể <code>12 dm</code> và cạnh đứng là đoạn vách trái khô ráo dài <code>10 − x</code> (<code>dm</code>):</p>
<div class="math-block">S<sub>khí</sub> = ${frac('1', '2')} × 12 × (10 − x) = 36 &nbsp;⇔&nbsp; 6 × (10 − x) = 36 &nbsp;⇔&nbsp; 10 − x = 6 &nbsp;⇒&nbsp; x = 4</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mẹo "đếm không khí thay vì đếm nước" biến hình thang 4 cạnh thành tam giác vuông 3 cạnh đơn giản hơn hẳn (và sẽ còn phát huy sức mạnh lớn hơn nữa ở bài khối lập phương 3D Đề 4!). Đáp số: <b>4 dm</b>.</p>`
  });

  upgradeDetailedV26('210-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>6 dm</b>. Diện tích tiết diện nước trên mặt trước không đổi bằng <code>12 × 2.5 = 30 dm<sup>2</sup></code>; khi nghiêng bể tới lúc nước chạm đỉnh vách phải <code>10 dm</code>, khối nước co thành tam giác vuông có diện tích <code>5b = 30</code>, giải ra <code>b = 6 dm</code>.`,
    answerCalcHtml: `Bảo toàn diện tích mặt bên 2D khi chuyển sang tam giác vuông: <code>${frac('1', '2')} × 10 × b = 12 × 2.5 = 30</code> <code>⇒ 5b = 30</code> <code>⇒ b = 30 ÷ 5 =</code> <b>6 dm</b>.`,
    answerVerifyHtml: `Kiểm chứng thể tích nước 3D: ban đầu có <code>12 × 5 × 2.5 = 150 dm<sup>3</sup></code>; sau khi nghiêng thành lăng trụ tam giác vuông cũng có <code>30 × 5 = 150 dm<sup>3</sup></code>.`,
    solutionHtml: `<p><b>Bước 1 (Tính diện tích nước 2D trên mặt trước và chứng minh hiện tượng "chuyển pha" rút khỏi vách trái):</b> Chiếu bể kính <code>12 dm × 5 dm × 10 dm</code> lên mặt kính phẳng phía trước kích thước <code>12 dm × 10 dm</code> (vì xoay quanh cạnh <code>5 dm</code> nên diện tích tiết diện nước ở mặt trước được bảo toàn):</p>
<ul>
  <li>Khi bể đặt nằm ngang với mực nước cao <code>2.5 dm</code>, diện tích nước trên mặt kính trước là: <code>S<sub>nước</sub> = 12 × 2.5 = 30</code> (<code>dm<sup>2</sup></code>).</li>
  <li><b>Tại sao lần này không thể dùng công thức hình thang <code>(x + 10) ÷ 2 = 2.5</code>?</b> Nếu máy móc giải <code>(x + 10) ÷ 2 = 2.5</code> sẽ ra <code>x = −5 &lt; 0</code> (vô lý vì độ cao nước không thể âm!). Thực chất, để chạm đỉnh <code>10 dm</code> bên phải mà nước vẫn chạm chân vách trái, cần tối thiểu <code>${frac('1', '2')} × 12 × 10 = 60 dm<sup>2</sup> &gt; 30 dm<sup>2</sup></code>. Vì chỉ có <code>30 dm<sup>2</sup></code>, nước đã rút khỏi vách trái và co về góc dưới-phải!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tiết diện nước có diện tích không đổi <code>30 dm<sup>2</sup></code> và mang hình dạng một <b>tam giác vuông</b> tại góc dưới-phải.</p>
<p><b>Bước 2 (Thiết lập phương trình diện tích Tam giác vuông cho đoạn đáy được phủ nước b):</b> Gọi <code>b</code> (đơn vị: <code>dm</code>, với <code>0 &lt; b &lt; 12</code>) là chiều dài phần đáy bể (tính từ góc dưới-phải sang trái) còn được nước che phủ khi mực nước dọc vách phải vừa chạm mép trên <code>10 dm</code>. Tam giác vuông nước có hai cạnh góc vuông là <code>10 dm</code> và <code>b dm</code>:</p>
<div class="math-block">S<sub>tam giác nước</sub> = ${frac('1', '2')} × 10 × b = 30</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình xác định phần đáy còn phủ nước là <code>${frac('1', '2')} × 10 × b = 30</code>.</p>
<p><b>Bước 3 (Giải phương trình bậc nhất từng dòng tìm b):</b> Ta thực hiện tuần tự các phép tính số học:</p>
<ul>
  <li><b>Thu gọn hệ số ở vế trái:</b> Lấy <code>${frac('1', '2')} × 10 = 5</code>, phương trình trở thành <code>5 × b = 30</code>.</li>
  <li><b>Chia cả hai vế cho <code>5</code>:</b> Ta tìm được <code>b = 30 ÷ 5 = 6</code> (<code>dm</code>).</li>
  <li><b>Đối chiếu miền giá trị vật lý:</b> Vì <code>0 &lt; 6 &lt; 12</code>, đoạn đáy có nước dài đúng <code>6 dm</code> (một nửa chiều dài đáy bể), hoàn toàn khớp với trạng thái tam giác vuông!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Phần mặt đáy bể còn được nước che phủ dài <code>b = 6 dm</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng trực tiếp bằng thể tích không gian 3 chiều (<code>dm<sup>3</sup></code>):</p>
<ul>
  <li>Thể tích nước lúc bể nằm ngang: <code>V<sub>đầu</sub> = 12 × 5 × 2.5 = 60 × 2.5 = 150</code> (<code>dm<sup>3</sup></code>).</li>
  <li>Thể tích khối lăng trụ đứng đáy tam giác vuông (hai cạnh góc vuông <code>10 dm</code>, <code>6 dm</code> và bề sâu <code>5 dm</code>) lúc nghiêng bể: <code>V<sub>nghiêng</sub> = (${frac('1', '2')} × 10 × 6) × 5 = 30 × 5 = 150</code> (<code>dm<sup>3</sup></code>, khớp 100%!).</li>
</ul>
<p>Vậy phần mặt đáy bể còn được nước che phủ dài <b>6 dm</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Tính tổng thể tích nước 3D và nhìn khối nước nghiêng như "Một nửa hình hộp con"):</b> Thay vì chiếu sang mặt phẳng 2D, ta làm việc thẳng với thể tích không gian 3 chiều của chiếc bể <code>12 dm × 5 dm × 10 dm</code>:</p>
<ul>
  <li>Lúc bể đặt nằm ngang, lượng nước cao <code>2.5 dm</code> chiếm thể tích: <code>V<sub>nước</sub> = 12 × 5 × 2.5 = 150</code> (<code>dm<sup>3</sup></code>).</li>
  <li>Khi nghiêng bể sao cho nước phủ kín vách phải (cao <code>10 dm</code>, sâu <code>5 dm</code>) và phủ một đoạn dài <code>b dm</code> trên mặt đáy, mặt phẳng thoáng của nước chính là mặt chéo cắt đôi một <b>hình hộp chữ nhật tưởng tượng</b> có kích thước <code>b × 5 × 10</code> thành hai nửa lăng trụ bằng hệt nhau!</li>
</ul>
<p><b>Bước 2 (Lập phương trình một nửa thể tích hình hộp con b × 5 × 10 bằng 150 dm<sup>3</sup>):</b> Hình hộp chữ nhật <code>b × 5 × 10</code> có thể tích <code>50b</code>, nên khối nêm nước chiếm một nửa thể tích đó là <code>${frac('50b', '2')} = 25b</code>:</p>
<div class="math-block">V<sub>nước</sub> = ${frac('b × 5 × 10', '2')} = 150 &nbsp;⇔&nbsp; 25 × b = 150 &nbsp;⇔&nbsp; b = ${frac('150', '25')} = 6 (dm)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể so sánh bằng tỉ lệ: lượng nước <code>2.5 dm</code> bằng đúng một nửa ngưỡng đầy chéo <code>5 dm</code> (ứng với lúc tam giác nước phủ trọn đáy <code>12 dm</code>), nên khi giữ nguyên cạnh cao <code>10 dm</code>, cạnh đáy của tam giác nước phải co lại đúng một nửa: <code>12 ÷ 2 =</code> <b>6 dm</b>!</p>`
  });

  upgradeDetailedV26('210-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>9 cm</b>. Lượng nước ban đầu có thể tích <code>60 × 6 = 360 cm<sup>3</sup></code>; khi đặt thẳng đứng thanh kim loại diện tích đáy <code>20 cm<sup>2</sup></code> chạm đáy bể, diện tích đáy tự do chỉ còn <code>60 − 20 = 40 cm<sup>2</sup></code>, nên mực nước dâng lên <code>360 ÷ 40 = 9 cm</code>.`,
    answerCalcHtml: `Thể tích nước <code>V = 60 × 6 = 360 cm<sup>3</sup></code> chia cho diện tích đáy tự do <code>S<sub>tự do</sub> = 60 − 20 = 40 cm<sup>2</sup></code>: <code>h' = ${frac('360', '40')} =</code> <b>9 cm</b>.`,
    answerVerifyHtml: `Kiểm chứng tổng thể tích dưới mặt nước <code>h' = 9 cm</code> (nhỏ hơn chiều cao cọc <code>15 cm</code>): nước <code>360 cm<sup>3</sup></code> + phần cọc ngập <code>20 × 9 = 180 cm<sup>3</sup></code> <code>= 540 cm<sup>3</sup> = 60 × 9</code>.`,
    solutionHtml: `<p><b>Bước 1 (Tính thể tích lượng nước nguyên thủy không đổi có sẵn trong bể):</b> Trước khi thả thanh kim loại vào, bể kính hình hộp chữ nhật có diện tích đáy <code>S<sub>bể</sub> = 60 cm<sup>2</sup></code> và chứa nước tới độ sâu <code>h<sub>0</sub> = 6 cm</code>:</p>
<ul>
  <li>Thể tích nước thực tế đang nằm trong bể là: <code>V<sub>nước</sub> = S<sub>bể</sub> × h<sub>0</sub> = 60 × 6 = 360</code> (<code>cm<sup>3</sup></code>).</li>
  <li>Vì thành bể cao tới <code>15 cm</code>, nếu nước không tràn qua miệng bể thì toàn bộ <code>360 cm<sup>3</sup></code> nước này được bảo toàn nguyên vẹn 100%.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Lượng nước trong bể có thể tích cố định là <code>V<sub>nước</sub> = 360 cm<sup>3</sup></code>.</p>
<p><b>Bước 2 (Quy bài toán thả cọc chạm đáy về bài toán "Thu hẹp diện tích đáy bể tự do"):</b> Thanh kim loại đặc hình lăng trụ đứng có diện tích đáy <code>S<sub>cọc</sub> = 20 cm<sup>2</sup></code> và chiều cao <code>15 cm</code> (bằng đúng chiều cao thành bể <code>15 cm</code>) được đặt thẳng đứng chạm khít đáy bể:</p>
<ul>
  <li>Từ đáy bể (<code>0 cm</code>) lên tới tận miệng bể (<code>15 cm</code>), tại mọi độ cao nằm ngang thanh kim loại đều chiếm mất một khoảng tiết diện không đổi bằng <code>20 cm<sup>2</sup></code>!</li>
  <li>Nước không thể xuyên vào bên trong kim loại đặc mà chỉ được phép dâng lên trong phần không gian trống xung quanh thanh kim loại, tức tương đương với một chiếc bể mới hẹp hơn có <b>diện tích đáy tự do</b> là <code>S<sub>tự do</sub> = 60 − 20 = 40 cm<sup>2</sup></code>!</li>
</ul>
<div class="math-block">S<sub>tự do</sub> = 60 − 20 = 40 (cm<sup>2</sup>) &nbsp;⇒&nbsp; h' = ${frac('V<sub>nước</sub>', 'S<sub>tự do</sub>')} = ${frac('360', '40')}</div>
<p>✅ <b>Chốt Bước 2:</b> Diện tích đáy tự do còn lại cho nước là <code>40 cm<sup>2</sup></code> và độ cao mực nước mới là <code>h' = 360 ÷ 40</code>.</p>
<p><b>Bước 3 (Thực hiện phép chia số học và kiểm tra hai ngưỡng giới hạn vật lý):</b> Trong bài toán nhúng vật thể vào bể nước, sau khi tính xong bắt buộc phải kiểm tra xem nước có ngập lút đỉnh vật thể hay tràn khỏi thành bể không:</p>
<ul>
  <li><b>Tính độ cao mực nước mới:</b> Rút gọn chữ số <code>0</code> ở tử và mẫu, <code>h' = 360 ÷ 40 = 36 ÷ 4 = 9</code> (<code>cm</code>).</li>
  <li><b>Kiểm tra ngưỡng đỉnh cọc (<code>15 cm</code>):</b> Vì <code>9 cm &lt; 15 cm</code> nên đầu trên của thanh kim loại vẫn nhô khô ráo bên trên mặt nước một đoạn <code>15 − 9 = 6 cm</code> (giả thiết thu hẹp đáy xuyên suốt phần ngập hoàn toàn chính xác!).</li>
  <li><b>Kiểm tra ngưỡng miệng bể (<code>15 cm</code>):</b> Vì <code>9 cm &lt; 15 cm</code> nên nước hoàn toàn không bị tràn ra ngoài.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Mực nước mới trong bể dâng lên tới độ cao chính xác là <code>9 cm</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng chéo bằng phương pháp cộng thể tích phần nước và phần kim loại nằm bên dưới vạch mặt nước <code>9 cm</code>:</p>
<ul>
  <li>Đoạn thanh kim loại nằm chìm dưới mặt nước cao <code>9 cm</code> có thể tích là: <code>V<sub>cọc chìm</sub> = 20 × 9 = 180</code> (<code>cm<sup>3</sup></code>).</li>
  <li>Tổng thể tích cả nước lẫn cọc chìm bên dưới mặt thoáng là <code>360 + 180 = 540 cm<sup>3</sup></code>; chia cho toàn bộ diện tích đáy bể <code>60 cm<sup>2</sup></code> cho độ cao <code>540 ÷ 60 = 9 cm</code> (khớp 100%!).</li>
</ul>
<p>Vậy mực nước mới trong bể dâng lên tới độ cao <b>9 cm</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Thiết lập phương trình cân bằng không gian bên dưới vạch mặt nước mới h'):</b> Gọi <code>h'</code> (đơn vị: <code>cm</code>, giả sử <code>h' ≤ 15</code>) là độ cao của mặt thoáng nước sau khi thả thanh kim loại chạm đáy bể. Xét toàn bộ khối hình hộp không gian bên trong lòng bể tính từ đáy bể (<code>0 cm</code>) lên tới mặt phẳng nước <code>h'</code>:</p>
<ul>
  <li>Tổng dung tích hình học của lòng bể tính từ đáy lên tới độ cao <code>h'</code> là: <code>V<sub>tổng dưới mặt nước</sub> = 60 × h'</code> (<code>cm<sup>3</sup></code>).</li>
  <li>Không gian đó được lấp kín hoàn toàn bởi hai phần rời nhau: lượng nước ban đầu (<code>60 × 6 = 360 cm<sup>3</sup></code>) và phần đoạn dưới của thanh kim loại bị ngập sâu <code>h'</code> trong nước (<code>V<sub>ngập</sub> = 20 × h'</code>).</li>
</ul>
<p><b>Bước 2 (Giải phương trình bậc nhất một ẩn tìm h' từng dòng):</b> Cho tổng thể tích nước và phần cọc ngập bằng dung tích lòng bể dưới mặt nước:</p>
<div class="math-block">360 + 20 × h' = 60 × h' &nbsp;⇔&nbsp; 60 × h' − 20 × h' = 360 &nbsp;⇔&nbsp; 40 × h' = 360 &nbsp;⇒&nbsp; h' = ${frac('360', '40')} = 9</div>
<ul>
  <li>Nghiệm <code>h' = 9 cm</code> thỏa mãn điều kiện <code>9 ≤ 15</code> (chưa ngập đỉnh cọc và chưa tràn bể).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhìn theo tỉ lệ nghịch giữa diện tích đáy và chiều cao khi thể tích nước không đổi: diện tích đáy tự do giảm đi tỉ lệ <code>${frac('40', '60')} = ${frac('2', '3')}</code>, nên chiều cao cột nước phải tăng lên tỉ lệ nghịch đảo <code>${frac('3', '2')}</code> lần: <code>6 × ${frac('3', '2')} =</code> <b>9 cm</b>!</p>`
  });

  upgradeDetailedV26('210-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>180</b> <code>cm<sup>3</sup></code>. Khi giữ nghiêng hộp lập phương kín cạnh <code>6 cm</code> (thể tích <code>216 cm<sup>3</sup></code>) với <code>B'</code> ở cao nhất và mặt nước qua <code>A', C', B</code>, chóp không khí <code>B'.A'BC'</code> chiếm đúng <code>${frac('1', '6')}</code> hộp (<code>36 cm<sup>3</sup></code>), nên thể tích nước là <code>216 − 36 = 180 cm<sup>3</sup></code>.`,
    answerCalcHtml: `Thể tích hộp <code>V = 6<sup>3</sup> = 216 cm<sup>3</sup></code>; trừ chóp không khí góc vuông <code>V<sub>khí</sub> = ${frac('1', '6')} × 216 = 36 cm<sup>3</sup></code> được <code>V<sub>nước</sub> = 216 − 36 =</code> <b>180</b> <code>cm<sup>3</sup></code>.`,
    answerVerifyHtml: `Kiểm chứng tỉ lệ hình học: khối lập phương chia đều thành <code>3</code> chóp đáy vuông quanh một đỉnh, mỗi chóp chia đôi theo đường chéo mặt thành <code>2</code> chóp góc vuông nên <code>V<sub>nước</sub> = ${frac('5', '6')} × 216 = 180 cm<sup>3</sup></code>.`,
    solutionHtml: `<p><b>Bước 1 (Chứng minh từ gốc vì sao khối chóp góc vuông B'.A'BC' bằng đúng 1/6 khối lập phương):</b> Thay vì áp đặt công thức hình học không gian cấp THPT, học sinh Lớp 7 hoàn toàn có thể chứng minh trực tiếp tỉ lệ <code>${frac('1', '6')}</code> bằng phép chia đối xứng trên khối lập phương <code>ABCD.A'B'C'D'</code> cạnh <code>6 cm</code> (tổng thể tích <code>V<sub>hộp</sub> = 6 × 6 × 6 = 216 cm<sup>3</sup></code>):</p>
<ul>
  <li>Lấy đỉnh <code>B</code> nối tới tất cả các đỉnh của <code>3</code> mặt vuông không đi qua <code>B</code> (gồm mặt trên <code>A'B'C'D'</code>, mặt sau <code>CDD'C'</code> và mặt trái <code>ADD'A'</code>). Nhờ tính đối xứng quay quanh đường chéo chính <code>BD'</code>, toàn bộ khối lập phương được chia khít thành <b><code>3</code> hình chóp đáy vuông bằng hệt nhau</b> ⇒ riêng hình chóp <code>B.A'B'C'D'</code> có thể tích bằng <code>${frac('1', '3')} V<sub>hộp</sub></code>.</li>
  <li>Trên mặt vuông <code>A'B'C'D'</code>, đường chéo <code>A'C'</code> chia mặt vuông thành <code>2</code> tam giác vuông bằng nhau (<code>△A'B'C'</code> và <code>△A'D'C'</code>). Mặt phẳng cắt <code>(BA'C')</code> chia đôi hình chóp <code>B.A'B'C'D'</code> thành <code>2</code> nửa có thể tích bằng nhau ⇒ nửa chứa đỉnh góc <code>B'</code> chính là khối chóp góc <code>B'.A'BC'</code>, chiếm đúng <code>${frac('1', '2')} × ${frac('1', '3')} = ${frac('1', '6')} V<sub>hộp</sub></code>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khối tứ diện vuông <code>B'.A'BC'</code> ở góc hộp có thể tích bằng chính xác <code>${frac('1', '6')}</code> thể tích hình lập phương.</p>
<p><b>Bước 2 (Phân định miền Không khí và miền Nước qua mặt phẳng thoáng nằm ngang (A'BC')):</b> Vì chiếc hộp kính kín được giữ sao cho đỉnh <code>B'</code> hướng lên vị trí cao nhất và mặt nước nằm ngang đi qua <code>3</code> đỉnh <code>A', C', B</code>:</p>
<ul>
  <li>Theo trọng lực, nước nặng hơn luôn chìm xuống toàn bộ không gian phía dưới mặt phẳng <code>(A'BC')</code>, còn toàn bộ không khí nhẹ hơn nổi dồn lên góc cao nhất phía trên mặt phẳng <code>(A'BC')</code> — chính là khối chóp góc <code>B'.A'BC'</code>!</li>
</ul>
<div class="math-block">V<sub>khí</sub> = ${frac('1', '6')} × 6<sup>3</sup> &nbsp;⇒&nbsp; V<sub>nước</sub> = V<sub>hộp</sub> − V<sub>khí</sub> = 6<sup>3</sup> − ${frac('1', '6')} × 6<sup>3</sup> = ${frac('5', '6')} × 6<sup>3</sup></div>
<p>✅ <b>Chốt Bước 2:</b> Thể tích lượng nước bằng tổng dung tích hộp trừ đi thể tích chóp không khí <code>${frac('1', '6')} × 6<sup>3</sup></code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép nhân, chia và trừ số học):</b> Ta tính chi tiết từng đại lượng:</p>
<ul>
  <li><b>Tổng dung tích hộp kính lập phương cạnh <code>6 cm</code>:</b> <code>V<sub>hộp</sub> = 6 × 6 × 6 = 36 × 6 = 216</code> (<code>cm<sup>3</sup></code>).</li>
  <li><b>Thể tích chóp không khí ở đỉnh <code>B'</code>:</b> <code>V<sub>khí</sub> = 216 ÷ 6 = 36</code> (<code>cm<sup>3</sup></code>).</li>
  <li><b>Thể tích lượng nước chứa trong hộp:</b> <code>V<sub>nước</sub> = 216 − 36 = 180</code> (<code>cm<sup>3</sup></code>).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Thể tích nước bên trong chiếc hộp kính lập phương là <code>180 cm<sup>3</sup></code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng lại thể tích khối chóp không khí <code>B.A'B'C'</code> bằng công thức thể tích hình chóp chuẩn <code>V = ${frac('1', '3')} × S<sub>đáy</sub> × h</code>:</p>
<ul>
  <li>Chọn tam giác vuông <code>△A'B'C'</code> (vuông tại <code>B'</code>, hai cạnh góc vuông <code>B'A' = B'C' = 6 cm</code>) làm đáy: diện tích đáy là <code>S<sub>đáy</sub> = ${frac('1', '2')} × 6 × 6 = 18 cm<sup>2</sup></code>.</li>
  <li>Cạnh bên <code>BB' = 6 cm</code> vuông góc với mặt phẳng <code>(A'B'C')</code> tại <code>B'</code> nên chiều cao <code>h = 6 cm</code> ⇒ <code>V<sub>khí</sub> = ${frac('1', '3')} × 18 × 6 = 36 cm<sup>3</sup></code>, suy ra <code>V<sub>nước</sub> = 216 − 36 = 180 cm<sup>3</sup></code> (khớp 100%!).</li>
</ul>
<p>Vậy thể tích lượng nước chứa trong hộp kính là <b>180</b> <code>cm<sup>3</sup></code>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Nhìn khối chóp không khí như 1 trong 4 góc gọt ra quanh Tứ diện đều nội tiếp):</b> Tại đỉnh <code>B'</code> của hình lập phương cạnh <code>a = 6 cm</code>, ba cạnh <code>B'A' = 6 cm</code>, <code>B'C' = 6 cm</code> và <code>B'B = 6 cm</code> đôi một vuông góc với nhau như góc tường phòng học! Mặt thoáng nước đi qua <code>A', C', B</code> là một tam giác đều cạnh <code>6√2 cm</code> cắt rời góc vuông <code>B'</code> ra khỏi hộp:</p>
<ul>
  <li>Nếu ta xem tam giác vuông cân <code>△A'B'C'</code> là mặt đáy (diện tích <code>S = ${frac('6 × 6', '2')} = 18 cm<sup>2</sup></code>) và đoạn <code>BB' = 6 cm</code> vuông góc với đáy đó là chiều cao của hình chóp tam giác <code>B.A'B'C'</code>.</li>
  <li>Hình lăng trụ đứng có cùng đáy <code>△A'B'C'</code> và cùng chiều cao <code>BB' = 6 cm</code> chính là một nửa khối lập phương, có thể tích <code>18 × 6 = 108 cm<sup>3</sup></code>; còn khối chóp cùng đáy cùng chiều cao chiếm đúng <code>${frac('1', '3')}</code> thể tích lăng trụ đó!</li>
</ul>
<p><b>Bước 2 (Tính thể tích chóp không khí và trừ khỏi thể tích khối lập phương):</b> Thay số vào mối liên hệ giữa lăng trụ nửa hộp và hình chóp góc:</p>
<div class="math-block">V<sub>khí</sub> = ${frac('1', '3')} × V<sub>nửa hộp</sub> = ${frac('1', '3')} × (${frac('6<sup>3</sup>', '2')}) = ${frac('108', '3')} = 36 (cm<sup>3</sup>) &nbsp;⇒&nbsp; V<sub>nước</sub> = 216 − 36 = 180 (cm<sup>3</sup>)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Khi đặt chiếc hộp kính này trở lại nằm ngang trên mặt bàn phẳng (diện tích đáy <code>6 × 6 = 36 cm<sup>2</sup></code>), lượng nước <code>180 cm<sup>3</sup></code> sẽ dâng đều tới độ cao <code>180 ÷ 36 = 5 cm</code> (tức chiếm <code>${frac('5', '6')}</code> chiều cao hộp <code>6 cm</code>). Đáp số chính xác là <b>180</b> <code>cm<sup>3</sup></code>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 201 (L7 • CĐ 11): NGUYÊN LÝ DIRICHLET (CHUỒNG BỒ CÂU)
  // =========================================================================

  upgradeDetailedV26('201-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>16 chiếc</b> tất. Trong trường hợp xấu nhất chưa có màu nào đạt đủ <code>6</code> chiếc, ta có thể lấy tối đa mỗi màu <code>6 − 1 = 5</code> chiếc từ cả 3 màu (<code>5 + 5 + 5 = 15</code> chiếc); lấy thêm chiếc thứ <code>16</code> chắc chắn tạo thành <code>6</code> chiếc cùng màu.`,
    answerCalcHtml: `Tính tổng trường hợp thất bại tối đa trên <code>3</code> màu đủ nguồn (<code>≥ 5</code>): <code>N<sub>nhỏ nhất</sub> = (5 + 5 + 5) + 1 = 15 + 1 =</code> <b>16 chiếc</b>.`,
    answerVerifyHtml: `Kiểm chứng hai chiều: với <code>15</code> chiếc, bộ <code>(5 Đỏ, 5 Xanh, 5 Đen)</code> hợp lệ và chưa màu nào đủ <code>6</code>; với <code>16</code> chiếc, theo Dirichlet <code>16 ÷ 3 = 5</code> dư <code>1</code> nên có ít nhất một màu <code>≥ 6</code>.`,
    solutionHtml: `<p><b>Bước 1 (Dựng mô hình 3 nhóm màu và xác định ngưỡng thất bại tối đa của từng màu):</b> Ngăn tủ tối có <code>3</code> nhóm màu tất riêng biệt là Đỏ (<code>10</code> chiếc), Xanh (<code>14</code> chiếc) và Đen (<code>18</code> chiếc). Yêu cầu của bài toán là phải chắc chắn <code>100%</code> có ít nhất một màu đạt đủ <b><code>6</code> chiếc tất</b> (tức <code>3</code> đôi cùng màu). Để tìm số tất nhỏ nhất đảm bảo luôn thắng, ta xét kịch bản cản trở lâu nhất ("trường hợp xấu nhất"):</p>
<ul>
  <li>Một màu tất vẫn chưa đạt mục tiêu chừng nào số chiếc lấy ra của màu đó không vượt quá <code>6 − 1 = 5</code> chiếc.</li>
  <li>Kiểm tra kho tất thực tế của từng màu so với mốc <code>5</code> chiếc: Đỏ có <code>10 ≥ 5</code>, Xanh có <code>14 ≥ 5</code> và Đen có <code>18 ≥ 5</code> (cả <code>3</code> màu đều dư sức cung cấp tối đa <code>5</code> chiếc cản trở).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Ở kịch bản xấu nhất chưa màu nào thắng, mỗi màu trong cả <code>3</code> màu có thể xuất hiện tối đa <code>5</code> chiếc.</p>
<p><b>Bước 2 (Tính tổng số tất ở ngưỡng thất bại dài nhất và cộng 1 chiếc quyết định):</b> Cộng số tất tối đa của cả <code>3</code> màu khi chưa màu nào chạm mốc <code>6</code> chiếc, rồi lấy thêm đúng <code>1</code> chiếc tất khóa sổ:</p>
<div class="math-block">N<sub>xấu nhất</sub> = 5 + 5 + 5 = 15 (chiếc) &nbsp;⇒&nbsp; N<sub>nhỏ nhất</sub> = 15 + 1 = 16 (chiếc)</div>
<p>✅ <b>Chốt Bước 2:</b> Số tất ít nhất cần lấy ra để phá vỡ hoàn toàn kịch bản xấu nhất là <code>16</code> chiếc.</p>
<p><b>Bước 3 (Chứng minh đại số chặt chẽ bằng phản chứng rằng 16 chiếc luôn thành công):</b> Trong bài thi tự luận Học sinh giỏi, ngoài việc nêu trường hợp xấu nhất ta cần chứng minh hai mặt (<i><code>15</code> chưa đủ</i> và <i><code>16</code> luôn đủ</i>):</p>
<ul>
  <li><b>Chứng minh <code>15</code> chiếc chưa đủ:</b> Vì <code>5 ≤ 10</code>, <code>5 ≤ 14</code>, <code>5 ≤ 18</code> nên khả năng bốc trúng bộ <code>5 Đỏ + 5 Xanh + 5 Đen = 15</code> chiếc hoàn toàn có thể xảy ra trên thực tế, và khi đó không có màu nào đạt <code>6</code> chiếc.</li>
  <li><b>Chứng minh <code>16</code> chiếc luôn đủ (phản chứng):</b> Giả sử lấy ra <code>16</code> chiếc bất kỳ gồm <code>a</code> chiếc Đỏ, <code>b</code> chiếc Xanh và <code>c</code> chiếc Đen, ta có <code>a + b + c = 16</code>.</li>
  <li>Nếu giả sử ngược lại rằng cả <code>3</code> màu đều chưa đủ <code>6</code> chiếc thì <code>a ≤ 5</code>, <code>b ≤ 5</code> và <code>c ≤ 5</code>. Cộng vế theo vế ba bất đẳng thức được <code>a + b + c ≤ 5 + 5 + 5 = 15</code>, mâu thuẫn trực tiếp với <code>a + b + c = 16</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Trong mọi cách bốc <code>16</code> chiếc tất, bắt buộc có ít nhất một trong ba số <code>a, b, c</code> lớn hơn hoặc bằng <code>6</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Hãy kiểm tra trực tiếp khoảnh khắc bốc chiếc tất thứ <code>16</code> sau khi đã có <code>5 Đỏ, 5 Xanh, 5 Đen</code> trên tay:</p>
<ul>
  <li>Tủ chỉ có đúng 3 màu nên chiếc thứ <code>16</code> bắt buộc là Đỏ, Xanh hoặc Đen; rơi vào màu nào thì màu đó cũng tăng từ <code>5</code> lên <code>5 + 1 = 6</code> chiếc (tạo đủ <code>3</code> đôi tất cùng một màu!).</li>
  <li>Kể cả khi <code>15</code> chiếc đầu không chia đều <code>(5, 5, 5)</code> thì trước chiếc thứ <code>16</code> đã có sẵn một màu đạt từ <code>6</code> chiếc trở lên rồi!</li>
</ul>
<p>Vậy cần lấy ra ít nhất <b>16 chiếc</b> tất.</p>`,
    sol1Html: `<p><b>Bước 1 (Thiết lập mô hình "Chuồng" và "Thỏ" chuẩn Nguyên lý Dirichlet tổng quát):</b> Phát biểu tổng quát của Nguyên lý Chuồng bồ câu (Dirichlet): <i>"Nếu nhốt <code>N</code> chú thỏ vào <code>m</code> chiếc lồng mà <code>N ≥ m × (k − 1) + 1</code> thì chắc chắn có ít nhất <code>1</code> chiếc lồng chứa từ <code>k</code> chú thỏ trở lên"</i>:</p>
<ul>
  <li><b>Xác định số lồng (<code>m</code>):</b> Ba màu tất Đỏ, Xanh, Đen đóng vai trò là <code>m = 3</code> chiếc lồng phân loại.</li>
  <li><b>Xác định mục tiêu mỗi lồng (<code>k</code>):</b> Cần ít nhất một lồng chứa từ <code>k = 6</code> chiếc tất trở lên (và cả 3 màu trong tủ đều có sẵn từ <code>10 &gt; 6</code> chiếc nên không màu nào bị cạn nguồn).</li>
</ul>
<p><b>Bước 2 (Áp dụng công thức phép chia có dư cho N = 16 chiếc tất trên 3 lồng màu):</b> Thay <code>m = 3</code> và <code>k = 6</code> vào bất đẳng thức Dirichlet để tìm giá trị nguyên nhỏ nhất của <code>N</code>:</p>
<div class="math-block">N<sub>min</sub> = m × (k − 1) + 1 = 3 × (6 − 1) + 1 = 3 × 5 + 1 = 16 &nbsp;&nbsp;(16 ÷ 3 = 5 dư 1)</div>
<ul>
  <li>Phép chia có dư <code>16 = 3 × 5 + 1</code> chỉ rõ: nếu rải đều mỗi nhóm màu <code>5</code> chiếc tất thì vẫn dư ra <code>1</code> chiếc bắt buộc phải xếp thêm vào một trong <code>3</code> nhóm, nâng nhóm đó lên tối thiểu <code>5 + 1 = 6</code> chiếc.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Chỉ ra phản ví dụ tối ưu ở <code>N − 1 = 15</code> chiếc là bộ <code>(5, 5, 5)</code> hợp lệ với kho <code>(10, 14, 18)</code> để khẳng định <code>16</code> không chỉ là điều kiện đủ mà còn là giá trị nhỏ nhất tuyệt đối. Đáp số: <b>16 chiếc</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Phân biệt rạch ròi hai bài toán dễ nhầm: "3 đôi cùng một màu" và "3 đôi bất kỳ"):</b> Trong các đề thi AMC 8 và SASMO, học sinh thường nhầm lẫn giữa hai câu hỏi có đáp số chênh lệch nhau gấp đôi trên cùng ngăn tủ <code>(10 Đỏ, 14 Xanh, 18 Đen)</code>:</p>
<ul>
  <li><b>Bài toán A (chính là đề gốc này):</b> Cần <i>"ít nhất 6 chiếc tất cùng một màu"</i> (tức cả <code>3</code> đôi đều phải mang chung một màu duy nhất, ví dụ cả <code>6</code> chiếc đều Đỏ). Bộ <code>(2 Đỏ, 2 Xanh, 2 Đen)</code> hay <code>(4 Đỏ, 4 Xanh, 4 Đen)</code> vẫn bị tính là <b>thất bại</b>!</li>
  <li><b>Bài toán B (biến thể đối chiếu):</b> Cần <i>"ghép đủ 3 đôi tất, các đôi không cần giống màu nhau"</i>. Khi đó bộ <code>(2 Đỏ, 2 Xanh, 2 Đen)</code> đã đủ <code>1</code> đôi Đỏ + <code>1</code> đôi Xanh + <code>1</code> đôi Đen = <code>3</code> đôi!</li>
</ul>
<p><b>Bước 2 (Tính toán song song công thức hai bài để khắc sâu bản chất ngưỡng cản trở):</b> Đặt hai phép tính ngưỡng xấu nhất cạnh nhau:</p>
<div class="math-block">Bài A (6 chiếc cùng 1 màu): N<sub>A</sub> = 3 × (6 − 1) + 1 = 16 &nbsp;|&nbsp; Bài B (3 đôi màu bất kỳ): N<sub>B</sub> = 2 × 2 + 3 × 1 + 1 = 8</div>
<ul>
  <li>Ở Bài B, sau khi ghép tối đa <code>2</code> đôi (<code>4</code> chiếc) thì mỗi màu trong <code>3</code> màu chỉ có thể lẻ ra tối đa <code>1</code> chiếc cô đơn (<code>4 + 3 = 7</code> chiếc mới có 2 đôi), nên chiếc thứ <code>8</code> là đủ 3 đôi bất kỳ.</li>
  <li>Ngược lại ở Bài A của đề gốc, kẻ phá bĩnh được phép tích trữ tới <code>5</code> chiếc ở <b>mỗi màu</b> (<code>5 + 5 + 5 = 15</code> chiếc) mà chưa màu nào chạm mốc <code>6</code>!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Sự đối lập minh bạch giữa <code>8</code> chiếc (3 đôi khác màu được) và <code>16</code> chiếc (6 chiếc cùng một màu) giúp ta không bao giờ mắc bẫy đọc đề và chốt chắc chắn đáp số <b>16 chiếc</b>.</p>`
  });

  upgradeDetailedV26('201-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>19 viên</b> bi. Ở trường hợp xấu nhất chưa màu nào đạt <code>6</code> viên, màu Vàng chỉ có <code>3</code> viên nên rút cạn <code>3</code> viên, còn ba màu Đỏ, Xanh, Trắng mỗi màu rút tối đa <code>5</code> viên; lấy thêm <code>1</code> viên chốt hạ sau <code>18</code> viên đó được <code>19</code> viên.`,
    answerCalcHtml: `Cộng ngưỡng cản trở thực tế của từng màu (<code>min(số bi có, 5)</code>) rồi cộng <code>1</code>: <code>N = (3 + 5 + 5 + 5) + 1 = 18 + 1 =</code> <b>19 viên</b>.`,
    answerVerifyHtml: `Kiểm chứng phản ví dụ và viên chốt: với <code>18</code> viên, bộ <code>(3 Vàng, 5 Đỏ, 5 Xanh, 5 Trắng)</code> chưa có màu nào đủ <code>6</code>; viên thứ <code>19</code> không thể là Vàng nên buộc nâng Đỏ, Xanh hoặc Trắng lên <code>6</code>.`,
    solutionHtml: `<p><b>Bước 1 (Kiểm tra hiện tượng "Cạn nguồn" bằng cách đối chiếu từng màu với ngưỡng cản trở 5 viên):</b> Mục tiêu của ta là lấy được ít nhất <code>6</code> viên bi cùng màu, nên ngưỡng cản trở tối đa của mỗi màu để chưa thắng là <code>6 − 1 = 5</code> viên. Nếu áp dụng máy móc công thức <code>4 × 5 + 1 = 21</code> viên thì sẽ sai ngay, vì ta phải kiểm tra số lượng bi thực có trong hộp của từng màu:</p>
<ul>
  <li><b>Nhóm bi Vàng (chỉ có <code>3</code> viên trong hộp):</b> Vì <code>3 &lt; 5</code>, màu Vàng bị <b>cạn nguồn</b>! Dù ta có xui xẻo bốc sạch sành sanh toàn bộ bi Vàng trong hộp thì cũng chỉ tốn tối đa <code>3</code> viên chứ không thể nào lên tới <code>5</code> viên.</li>
  <li><b>Nhóm bi Đỏ (<code>7</code> viên), Xanh (<code>9</code> viên) và Trắng (<code>12</code> viên):</b> Cả ba màu này đều có số lượng lớn hơn hoặc bằng <code>6</code>, nên trong kịch bản xấu nhất mỗi màu đều đủ sức xuất hiện tới <code>5</code> viên mà vẫn chưa chạm mốc <code>6</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Số viên cản trở tối đa của 4 màu Vàng, Đỏ, Xanh, Trắng lần lượt là <code>3, 5, 5</code> và <code>5</code> viên.</p>
<p><b>Bước 2 (Tính tổng số bi của kịch bản thất bại dài nhất và cộng 1 viên khóa sổ):</b> Quy tắc tổng quát cho bài toán Dirichlet có màu cạn nguồn là cộng các giá trị <code>min(số lượng thực có, k − 1)</code> của mọi màu rồi cộng thêm <code>1</code>:</p>
<div class="math-block">N<sub>xấu nhất</sub> = min(3, 5) + min(7, 5) + min(9, 5) + min(12, 5) = 3 + 5 + 5 + 5 = 18 &nbsp;⇒&nbsp; N<sub>min</sub> = 18 + 1 = 19</div>
<p>✅ <b>Chốt Bước 2:</b> Số viên bi ít nhất cần lấy ra là <code>18 + 1 = 19</code> viên.</p>
<p><b>Bước 3 (Chứng minh chặt chẽ bằng bất đẳng thức tổng rằng 19 viên đảm bảo 100% thành công):</b> Ta trình bày chứng minh hai vế thật chuẩn xác:</p>
<ul>
  <li><b>Với <code>18</code> viên (chưa đủ):</b> Cách bốc <code>3 Vàng + 5 Đỏ + 5 Xanh + 5 Trắng = 18</code> viên hoàn toàn khả thi (vì <code>3 ≤ 3</code>, <code>5 ≤ 7</code>, <code>5 ≤ 9</code>, <code>5 ≤ 12</code>) và chưa có màu nào đạt <code>6</code> viên.</li>
  <li><b>Với <code>19</code> viên (luôn thắng):</b> Gọi số bi Vàng, Đỏ, Xanh, Trắng lấy được trong <code>19</code> viên bất kỳ lần lượt là <code>v, d, x, t</code>, ta có <code>v + d + x + t = 19</code> và điều kiện kho bi <code>v ≤ 3</code>.</li>
  <li>Giả sử phản chứng rằng chưa có màu nào đạt <code>6</code> viên, tức <code>d ≤ 5</code>, <code>x ≤ 5</code> và <code>t ≤ 5</code>. Cộng bốn bất đẳng thức lại được <code>v + d + x + t ≤ 3 + 5 + 5 + 5 = 18</code>, mâu thuẫn với tổng bằng <code>19</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Khi lấy <code>19</code> viên bi, bắt buộc ít nhất một trong ba số <code>d, x, t</code> phải từ <code>6</code> trở lên.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Hình dung diễn biến vật lý ở lượt bốc thứ <code>19</code> sau kịch bản xấu nhất <code>(3 Vàng, 5 Đỏ, 5 Xanh, 5 Trắng)</code>:</p>
<ul>
  <li>Lúc này trong hộp chỉ còn lại <code>0 Vàng</code>, <code>2 Đỏ</code>, <code>4 Xanh</code> và <code>7 Trắng</code> (tổng <code>13</code> viên còn lại trong hộp hoàn toàn không còn viên Vàng nào).</li>
  <li>Do đó viên thứ <code>19</code> rút ra từ hộp bắt buộc là Đỏ, Xanh hoặc Trắng, lập tức đưa màu đó từ <code>5</code> viên cán đích <code>6</code> viên!</li>
</ul>
<p>Vậy cần lấy ra ít nhất <b>19 viên</b> bi.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Tách riêng nhóm "bi nhiễu không bao giờ thắng" ra khỏi hộp ngay từ đầu):</b> Quan sát tổng số bi của từng màu so với mục tiêu <code>6</code> viên: màu Vàng cả hộp chỉ có <code>3</code> viên (<code>3 &lt; 6</code>), nên màu Vàng <b>vĩnh viễn không bao giờ có thể là màu chiến thắng</b>! Nó chỉ đóng vai trò "viên bi nhiễu" làm tốn lượt bốc của ta:</p>
<ul>
  <li>Trong tình huống xui xẻo nhất, toàn bộ <code>3</code> viên bi Vàng vô tác dụng này sẽ bị rút ra hết!</li>
  <li>Sau khi loại bỏ <code>3</code> lượt rút nhầm bi Vàng đó, bài toán quy hoàn toàn về một chiếc hộp mới chỉ gồm <code>3</code> màu đủ tiêu chuẩn thắng là Đỏ (<code>7</code> viên), Xanh (<code>9</code> viên) và Trắng (<code>12</code> viên).</li>
</ul>
<p><b>Bước 2 (Áp dụng công thức Chuồng bồ câu chuẩn trên 3 màu đủ nguồn rồi cộng bi nhiễu):</b> Để chắc chắn lấy được <code>6</code> viên cùng màu từ chiếc hộp <code>3</code> màu đủ nguồn <code>(Đỏ, Xanh, Trắng)</code>, theo Nguyên lý Dirichlet chuẩn ta cần rút ít nhất <code>3 × (6 − 1) + 1 = 16</code> viên thuộc nhóm 3 màu này:</p>
<div class="math-block">N<sub>min</sub> = N<sub>bi nhiễu (&lt; 6)</sub> + [ 3 × (6 − 1) + 1 ] = 3 + (15 + 1) = 3 + 16 = 19 (viên)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Thực chất trong <code>19</code> viên lấy ra bất kỳ, vì nhiều nhất chỉ có <code>3</code> viên Vàng nên số bi thuộc ba màu <code>{Đỏ, Xanh, Trắng}</code> luôn ít nhất là <code>19 − 3 = 16</code> viên; chia <code>16</code> viên vào <code>3</code> màu (<code>16 ÷ 3 = 5</code> dư <code>1</code>) chắc chắn có một màu đạt <code>≥ 6</code> viên! Đáp số: <b>19 viên</b>.</p>`
  });

  upgradeDetailedV26('201-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>26 thẻ</b>. Ghép <code>50</code> thẻ từ <code>1</code> đến <code>50</code> thành đúng <code>25</code> cặp rời nhau có tổng bằng <code>51</code>; rút <code>25</code> thẻ vẫn có thể mỗi cặp chỉ trúng <code>1</code> thẻ, nhưng rút <code>26</code> thẻ vào <code>25</code> cặp chắc chắn có ít nhất <code>1</code> cặp đủ cả 2 thẻ tổng bằng <code>51</code>.`,
    answerCalcHtml: `Chia <code>50</code> thẻ thành <code>50 ÷ 2 = 25</code> chuồng cặp tổng <code>51</code>: theo Nguyên lý Dirichlet cần rút ít nhất <code>N = 25 + 1 =</code> <b>26 thẻ</b>.`,
    answerVerifyHtml: `Kiểm chứng hai chiều: tập <code>25</code> thẻ từ <code>1</code> đến <code>25</code> có tổng lớn nhất <code>49 &lt; 51</code>; thêm bất kỳ thẻ thứ <code>26</code> nào mang số <code>m ≥ 26</code> sẽ khớp ngay với thẻ <code>51 − m</code>!`,
    solutionHtml: `<p><b>Bước 1 (Tự thiết kế "Chiếc lồng tổng 51" bằng phương pháp ghép cặp đối xứng đầu – cuối):</b> Khác với bài toán màu tất hay màu bi đã chia sẵn nhóm màu, đề SASMO này chỉ cho dãy <code>50</code> số tự nhiên liên tiếp <code>1, 2, 3, ..., 50</code>. Chìa khóa của tư duy Olympiad là <b>tự đóng các chiếc lồng</b> sao cho hễ có <code>2</code> thẻ rơi vào cùng một lồng thì chúng lập tức có tổng bằng <code>51</code>:</p>
<ul>
  <li>Với mỗi số nguyên dương <code>k</code> (<code>1 ≤ k ≤ 50</code>), chỉ có duy nhất một số bạn đồng hành cộng với nó bằng <code>51</code> là số <code>51 − k</code>.</li>
  <li>Vì <code>51</code> là số lẻ nên phương trình <code>k = 51 − k ⇔ 2k = 51</code> không có nghiệm nguyên; nghĩa là hai số <code>k</code> và <code>51 − k</code> luôn khác nhau, không có tấm thẻ nào đứng lẻ loi một mình!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mỗi thẻ từ <code>1</code> đến <code>50</code> đều ghép đôi duy nhất với đúng một thẻ khác để tạo thành cặp có tổng bằng <code>51</code>.</p>
<p><b>Bước 2 (Liệt kê tường minh và đếm chính xác 25 chiếc lồng đôi một rời nhau):</b> Cho <code>k</code> chạy lần lượt từ <code>1</code> đến <code>25</code> (nửa đầu dãy số), các số bạn đồng hành <code>51 − k</code> chạy ngược từ <code>50</code> về <code>26</code> (nửa sau dãy số), phân hoạch toàn bộ <code>50</code> thẻ thành đúng <code>50 ÷ 2 = 25</code> chiếc lồng rời nhau:</p>
<div class="math-block">Lồng 1: {1, 50}, &nbsp; Lồng 2: {2, 49}, &nbsp; ..., &nbsp; Lồng 25: {25, 26} &nbsp;&nbsp;⇒&nbsp;&nbsp; N<sub>min</sub> = 25 + 1 = 26 (thẻ)</div>
<p>✅ <b>Chốt Bước 2:</b> Có tất cả <code>25</code> chiếc lồng cặp tổng <code>51</code>, mỗi lồng chứa đúng <code>2</code> tấm thẻ.</p>
<p><b>Bước 3 (Áp dụng Nguyên lý Chuồng bồ câu chứng minh 25 thẻ chưa đủ và 26 thẻ chắc chắn đủ):</b> Ta kiểm tra chặt chẽ cả hai ngưỡng sát nhau là <code>25</code> thẻ và <code>26</code> thẻ:</p>
<ul>
  <li><b>Tại ngưỡng <code>25</code> thẻ (chưa đảm bảo):</b> Ta hoàn toàn có thể rút trúng mỗi lồng đúng <code>1</code> thẻ — ví dụ rút trọn bộ <code>25</code> số nhỏ nhất <code>{1, 2, 3, ..., 24, 25}</code>. Trong bộ <code>25</code> thẻ này, hai thẻ lớn nhất cộng lại mới bằng <code>24 + 25 = 49 &lt; 51</code>, nên tuyệt đối không có hai thẻ nào có tổng bằng <code>51</code>!</li>
  <li><b>Tại ngưỡng <code>26</code> thẻ (chắc chắn 100% thành công):</b> Đem <code>26</code> tấm thẻ khác nhau bất kỳ vừa rút ra xếp trả về đúng <code>25</code> chiếc lồng ở Bước 2.</li>
  <li>Theo Nguyên lý Chuồng bồ câu (nhốt <code>26</code> chú thỏ vào <code>25</code> chiếc lồng, <code>26 &gt; 25</code>), chắc chắn phải có ít nhất <code>1</code> chiếc lồng chứa từ <code>2</code> tấm thẻ trở lên. Mà mỗi lồng chỉ có tối đa <code>2</code> thẻ trong hộp, nên chiếc lồng đó đã nhận đủ cả <code>2</code> tấm thẻ <code>{k, 51 − k}</code> của nó!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Số tấm thẻ ít nhất cần rút là <code>26</code> thẻ.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm tra trực tiếp hai tấm thẻ cùng nằm trong chiếc lồng đầy đủ đó:</p>
<ul>
  <li>Hai thẻ có giá trị là <code>k</code> và <code>51 − k</code> (với <code>1 ≤ k ≤ 25</code>), tổng của chúng là <code>k + (51 − k) = 51</code> thỏa mãn 100% yêu cầu đề bài!</li>
  <li><i>(Mở rộng thêm: nếu đề đổi thành tổng bằng <code>52</code> chẵn trên <code>1..50</code> thì thẻ <code>1</code> và thẻ <code>26</code> đứng lẻ một mình thành 2 lồng đơn, còn <code>48 ÷ 2 = 24</code> lồng đôi, khi đó phải cần <code>26 + 1 = 27</code> thẻ!).</i></li>
</ul>
<p>Vậy em cần rút ra ít nhất <b>26 thẻ</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đặt bài toán cực đại đối ngẫu: Tập con không chứa cặp tổng 51 lớn nhất có bao nhiêu phần tử?):</b> Thay vì dùng hình ảnh chuồng và thỏ, ta chia tập hợp <code>50</code> thẻ thành hai nửa bằng nhau: Nửa Nhỏ <code>A = {1, 2, ..., 25}</code> (gồm <code>25</code> thẻ) và Nửa Lớn <code>B = {26, 27, ..., 50}</code> (gồm <code>25</code> thẻ). Giả sử tập thẻ <code>T</code> ta rút ra <b>không chứa bất kỳ cặp nào có tổng bằng 51</b>:</p>
<ul>
  <li>Gọi <code>m</code> là số lượng thẻ của tập <code>T</code> nằm trong Nửa Nhỏ <code>A</code> (với <code>0 ≤ m ≤ 25</code>), giả sử đó là các số <code>a<sub>1</sub>, a<sub>2</sub>, ..., a<sub>m</sub></code>.</li>
  <li>Vì <code>T</code> không có cặp nào tổng bằng <code>51</code>, nên cả <code>m</code> số bù tương ứng là <code>51 − a<sub>1</sub>, 51 − a<sub>2</sub>, ..., 51 − a<sub>m</sub></code> (đều thuộc Nửa Lớn <code>B</code> và đôi một khác nhau!) đều <b>bị cấm</b> không được xuất hiện trong tập <code>T</code>!</li>
</ul>
<p><b>Bước 2 (Chứng minh bất đẳng thức |T| ≤ 25 cho mọi tập không có cặp tổng 51):</b> Trong <code>25</code> phần tử của Nửa Lớn <code>B</code>, đã có <code>m</code> phần tử bị cấm cửa, nên tập <code>T</code> chỉ được phép lấy tối đa <code>25 − m</code> phần tử từ Nửa Lớn <code>B</code>. Cộng số thẻ của <code>T</code> ở cả hai nửa:</p>
<div class="math-block">|T| = |T ∩ A| + |T ∩ B| ≤ m + (25 − m) = 25 &nbsp;⇒&nbsp; Mọi tập có |T| ≥ 26 đều chứa cặp tổng 51!</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đẳng thức <code>m + (25 − m) = 25</code> còn cho thấy có tới <code>2<sup>25</sup></code> tập con cỡ <code>25</code> không có cặp tổng <code>51</code> (chọn mỗi cặp 1 đại diện), nhưng ngay khi bước sang thẻ thứ <b>26</b> thì mọi tập hợp đều bắt buộc xuất hiện ít nhất một cặp có tổng đúng bằng <code>51</code>. Đáp số: <b>26 thẻ</b>.</p>`
  });

  upgradeDetailedV26('201-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>5 điểm</b>. Chia đôi hai cạnh tấm bảng <code>6 cm × 8 cm</code> tạo thành <code>4</code> ô chữ nhật con <code>3 cm × 4 cm</code> có đường chéo dài <code>5 cm</code>; chấm <code>5</code> điểm vào <code>4</code> ô chắc chắn có 2 điểm cùng thuộc 1 ô và cách nhau không quá <code>5 cm</code>.`,
    answerCalcHtml: `Chia bảng <code>6 × 8</code> thành <code>2 × 2 = 4</code> hình chữ nhật <code>3 × 4</code> (đường chéo <code>√(3<sup>2</sup> + 4<sup>2</sup>) = 5 cm</code>) <code>⇒ N<sub>min</sub> = 4 + 1 =</code> <b>5 điểm</b>.`,
    answerVerifyHtml: `Kiểm chứng 4 điểm chưa đủ: đặt <code>4</code> điểm ở <code>4</code> đỉnh góc bảng <code>6 × 8</code>, khoảng cách nhỏ nhất giữa hai điểm bất kỳ là <code>6 cm &gt; 5 cm</code> (các khoảng cách là <code>6, 8, 10 cm</code>).`,
    solutionHtml: `<p><b>Bước 1 (Phân hoạch tấm bảng 6 cm × 8 cm thành 4 "Chiếc lồng hình học" kích thước 3 cm × 4 cm):</b> Khi bài toán Dirichlet chuyển từ đếm đồ vật sang đặt điểm trên mặt phẳng liên tục, phương pháp chuẩn mực là <b>chia miền lớn thành các miền con (lồng hình học)</b> sao cho khoảng cách lớn nhất giữa hai điểm bất kỳ trong cùng một miền con không vượt quá <code>5 cm</code>:</p>
<ul>
  <li>Kẻ đường thẳng nối trung điểm hai cạnh dài <code>8 cm</code> (chia chiều dài thành <code>4 cm + 4 cm</code>) và đường thẳng nối trung điểm hai cạnh rộng <code>6 cm</code> (chia chiều rộng thành <code>3 cm + 3 cm</code>).</li>
  <li>Hai đường trung bình vuông góc này chia khít tấm bảng <code>6 cm × 8 cm</code> thành đúng <b><code>4</code> hình chữ nhật nhỏ bằng nhau</b>, mỗi ô có kích thước <code>3 cm × 4 cm</code>. (Nếu một điểm nằm trên vạch chia chung, ta quy ước gán nó vào một trong các ô chứa vạch đó).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Toàn bộ tấm bảng <code>6 cm × 8 cm</code> được phủ kín bởi <code>4</code> ô chữ nhật con kích thước <code>3 cm × 4 cm</code>.</p>
<p><b>Bước 2 (Chứng minh hai điểm bất kỳ trong cùng một ô 3 cm × 4 cm luôn cách nhau ≤ 5 cm):</b> Gọi <code>M(x<sub>1</sub>, y<sub>1</sub>)</code> và <code>N(x<sub>2</sub>, y<sub>2</sub>)</code> là hai điểm bất kỳ cùng nằm trong (hoặc trên cạnh) của một ô chữ nhật nhỏ kích thước ngang <code>4 cm</code>, dọc <code>3 cm</code>:</p>
<ul>
  <li>Độ chênh lệch hoành độ giữa hai điểm không thể vượt quá bề ngang ô: <code>Δx = |x<sub>2</sub> − x<sub>1</sub>| ≤ 4</code> (<code>cm</code>).</li>
  <li>Độ chênh lệch tung độ giữa hai điểm không thể vượt quá bề dọc ô: <code>Δy = |y<sub>2</sub> − y<sub>1</sub>| ≤ 3</code> (<code>cm</code>).</li>
  <li>Áp dụng Định lý Pythagore cho tam giác vuông có hai cạnh góc vuông <code>Δx</code> và <code>Δy</code> (kể cả trường hợp suy biến <code>Δx = 0</code> hoặc <code>Δy = 0</code>):</li>
</ul>
<div class="math-block">MN = √((Δx)<sup>2</sup> + (Δy)<sup>2</sup>) ≤ √(4<sup>2</sup> + 3<sup>2</sup>) = √(16 + 9) = √25 = 5 (cm)</div>
<p>✅ <b>Chốt Bước 2:</b> Khoảng cách lớn nhất có thể có trong một ô <code>3 cm × 4 cm</code> chính là đường chéo của nó dài đúng <code>5 cm</code>.</p>
<p><b>Bước 3 (Kiểm tra phản ví dụ với 4 điểm và áp dụng Nguyên lý Dirichlet cho 5 điểm):</b> Để khẳng định số điểm <i>ít nhất</i>, ta bắt buộc phải kiểm tra cả hai chiều:</p>
<ul>
  <li><b>Chiều 1 (Chứng minh <code>4</code> điểm chưa đủ):</b> Đặt <code>4</code> điểm tại đúng <code>4</code> đỉnh góc ngoài cùng của tấm bảng lớn <code>6 cm × 8 cm</code>. Khi đó khoảng cách giữa mọi cặp điểm chỉ nhận một trong ba giá trị: cạnh rộng <code>6 cm</code>, cạnh dài <code>8 cm</code> hoặc đường chéo lớn <code>√(6<sup>2</sup> + 8<sup>2</sup>) = 10 cm</code> — tất cả đều lớn hơn hẳn <code>5 cm</code>!</li>
  <li><b>Chiều 2 (Chứng minh <code>5</code> điểm luôn đủ):</b> Khi chấm <code>5</code> điểm bất kỳ lên tấm bảng đã chia làm <code>4</code> ô nhỏ, theo Nguyên lý Chuồng bồ câu (<code>5 &gt; 4</code>), chắc chắn tồn tại ít nhất <code>1</code> ô chữ nhật con <code>3 cm × 4 cm</code> chứa từ <code>2</code> điểm trở lên.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Theo kết quả Bước 2, hai điểm cùng nằm trong ô nhỏ đó có khoảng cách không vượt quá <code>5 cm</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm tra cả trường hợp ranh giới cực trị khi hai điểm trong cùng ô <code>3 × 4</code> cố đẩy ra xa nhau nhất:</p>
<ul>
  <li>Ngay cả khi một điểm nằm ở góc ngoài bảng <code>(0, 0)</code> và điểm kia nằm đúng tại tâm bảng <code>(4, 3)</code>, khoảng cách của chúng bằng <code>√(4<sup>2</sup> + 3<sup>2</sup>) = 5 cm</code> (vẫn thỏa mãn điều kiện <i>"không vượt quá <code>5 cm</code>"</i>, tức <code>≤ 5 cm</code>!).</li>
</ul>
<p>Vậy cần chấm ít nhất <b>5 điểm</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Phủ kín tấm bảng 6 × 8 bằng 4 hình tròn ngoại tiếp có bán kính R = 2.5 cm):</b> Chia tấm bảng <code>6 cm × 8 cm</code> thành <code>4</code> ô chữ nhật nhỏ <code>3 cm × 4 cm</code> và gọi tâm đối xứng của <code>4</code> ô nhỏ này lần lượt là <code>O<sub>1</sub>, O<sub>2</sub>, O<sub>3</sub>, O<sub>4</sub></code>:</p>
<ul>
  <li>Trong mỗi hình chữ nhật nhỏ <code>3 cm × 4 cm</code>, hai đường chéo bằng nhau dài <code>√(3<sup>2</sup> + 4<sup>2</sup>) = 5 cm</code> và cắt nhau tại trung điểm <code>O<sub>i</sub></code> của mỗi đường.</li>
  <li>Vì vậy, khoảng cách từ tâm <code>O<sub>i</sub></code> tới cả <code>4</code> đỉnh góc của ô nhỏ đều bằng <code>5 ÷ 2 = 2.5 cm</code>, và mọi điểm bên trong ô chữ nhật nhỏ đều cách tâm <code>O<sub>i</sub></code> một khoảng không vượt quá <code>2.5 cm</code>!</li>
  <li>Nói cách khác, <code>4</code> hình tròn tâm <code>O<sub>1</sub>, O<sub>2</sub>, O<sub>3</sub>, O<sub>4</sub></code> có cùng bán kính <code>R = 2.5 cm</code> phủ trùm kín mít toàn bộ tấm bảng <code>6 cm × 8 cm</code>.</li>
</ul>
<p><b>Bước 2 (Áp dụng Nguyên lý Dirichlet trên 4 hình tròn kết hợp Bất đẳng thức Tam giác):</b> Khi chấm <code>5</code> điểm lên tấm bảng được phủ bởi <code>4</code> hình tròn đó, chắc chắn có ít nhất <code>2</code> điểm <code>M</code> và <code>N</code> cùng thuộc vào một hình tròn tâm <code>O<sub>i</sub></code> (nghĩa là <code>MO<sub>i</sub> ≤ 2.5 cm</code> và <code>O<sub>i</sub>N ≤ 2.5 cm</code>):</p>
<div class="math-block">MN ≤ MO<sub>i</sub> + O<sub>i</sub>N ≤ 2.5 + 2.5 = 5 (cm)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cách chứng minh qua 4 đĩa tròn bán kính <code>2.5 cm</code> chỉ dùng Bất đẳng thức Tam giác <code>MN ≤ MO<sub>i</sub> + O<sub>i</sub>N</code> cực gọn mà không cần so sánh tọa độ <code>Δx, Δy</code>, đồng thời cùng cấu hình 4 góc bảng khẳng định đáp số tối tiểu là <b>5 điểm</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 202 (L7 • CĐ 12): TỔ HỢP ĐƯỜNG ĐI & PHẦN BÙ
  // =========================================================================

  upgradeDetailedV26('202-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>110 lộ trình</b>. Tổng số lộ trình ngắn nhất gồm <code>10</code> bước từ <code>A(0,0)</code> tới <code>B(6,4)</code> là <code>C(10, 4) = 210</code>; trừ đi số lộ trình đi qua công trường <code>X(3,2)</code> là <code>10 × 10 = 100</code>, còn lại <code>210 − 100 = 110</code> lộ trình hợp lệ.`,
    answerCalcHtml: `Đếm bằng phương pháp phần bù: <code>N = ${binom(10, 4)} − ${binom(5, 2)} × ${binom(5, 2)} = 210 − 10 × 10 = 210 − 100 =</code> <b>110 lộ trình</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng quy hoạch động cộng dồn trên lưới <code>6 × 4</code> (gán ô <code>X(3,2) = 0</code>): hàng đỉnh <code>y = 4</code> lần lượt đạt <code>1, 5, 15, 25, 40, 66</code> và tại <code>B(6,4)</code> đạt <code>66 + 44 = 110</code>.`,
    solutionHtml: `<p><b>Bước 1 (Mã hóa mỗi lộ trình ngắn nhất trên bản đồ lưới 6 × 4 thành xâu 10 bước E và N):</b> Để đi từ Nhà <code>A(0, 0)</code> tới Trường <code>B(6, 4)</code> với độ dài ngắn nhất là <code>10</code> đoạn phố, mỗi bước ta chỉ được tiến sang <b>Đông (<code>E</code>)</b> làm tăng hoành độ thêm <code>1</code>, hoặc tiến lên <b>Bắc (<code>N</code>)</b> làm tăng tung độ thêm <code>1</code>:</p>
<ul>
  <li>Trong toàn bộ hành trình từ <code>(0, 0)</code> đến <code>(6, 4)</code>, bất kỳ lộ trình ngắn nhất nào cũng bắt buộc gồm đúng <code>6</code> chữ <code>E</code> và <code>4</code> chữ <code>N</code> xếp theo một thứ tự nào đó (tổng cộng <code>6 + 4 = 10</code> bước).</li>
  <li>Mỗi lộ trình được xác định duy nhất khi ta chọn ra <code>4</code> vị trí trong tổng số <code>10</code> bước để điền chữ <code>N</code> (6 vị trí còn lại tự động điền chữ <code>E</code>), nên tổng số lộ trình tự do khi chưa có rào chắn là tổ hợp <code>${binom(10, 4)}</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tổng số đường đi ngắn nhất từ <code>A(0, 0)</code> đến <code>B(6, 4)</code> khi chưa rào chắn là <code>${binom(10, 4)}</code>.</p>
<p><b>Bước 2 (Đếm riêng số lộ trình vi phạm đi qua công trường X(3, 2) và lập công thức phần bù):</b> Thay vì đếm trực tiếp hàng chục ngả đường vòng tránh công trường dễ bị trùng lặp, ta dùng <b>Nguyên lý Phần bù</b> (<i>Đường hợp lệ = Tổng đường tự do − Đường đi qua <code>X(3, 2)</code></i>):</p>
<ul>
  <li>Một lộ trình đi qua <code>X(3, 2)</code> gồm hai chặng độc lập nối tiếp nhau: <b>Chặng đầu</b> từ <code>A(0, 0) → X(3, 2)</code> cần <code>3</code> Đông + <code>2</code> Bắc = <code>5</code> bước (có <code>${binom(5, 2)}</code> cách chọn 2 bước Bắc); <b>Chặng sau</b> từ <code>X(3, 2) → B(6, 4)</code> cần đi thêm <code>(6 − 3) = 3</code> Đông và <code>(4 − 2) = 2</code> Bắc = <code>5</code> bước (cũng có <code>${binom(5, 2)}</code> cách).</li>
  <li>Vì mỗi cách đi Chặng đầu ghép tự do với mọi cách đi Chặng sau nên theo quy tắc nhân, số lộ trình vướng công trường là <code>${binom(5, 2)} × ${binom(5, 2)}</code>:</li>
</ul>
<div class="math-block">N<sub>hợp lệ</sub> = ${binom(10, 4)} − ${binom(5, 2)} × ${binom(5, 2)}</div>
<p>✅ <b>Chốt Bước 2:</b> Công thức tổ hợp xác định số lộ trình tránh công trường là <code>${binom(10, 4)} − ${binom(5, 2)} × ${binom(5, 2)}</code>.</p>
<p><b>Bước 3 (Tính tường minh giá trị từng số tổ hợp tuần tự từng dòng):</b> Ta khai triển từng phân thức giai thừa và rút gọn cẩn thận:</p>
<ul>
  <li><b>Tính tổng lộ trình tự do <code>${binom(10, 4)}</code>:</b> Ta có <code>${frac('10 × 9 × 8 × 7', '4 × 3 × 2 × 1')}</code>; rút gọn <code>4 × 2 = 8</code> với số <code>8</code> trên tử, và rút gọn <code>9 ÷ 3 = 3</code>, còn lại <code>10 × 3 × 7 = 210</code> (lộ trình).</li>
  <li><b>Tính số cách đi mỗi nửa chặng <code>${binom(5, 2)}</code>:</b> Ta có <code>${frac('5 × 4', '2 × 1')} = ${frac('20', '2')} = 10</code> (cách).</li>
  <li><b>Tính tổng số lộ trình bị chặn qua <code>X(3, 2)</code>:</b> <code>10 × 10 = 100</code> (lộ trình).</li>
  <li><b>Thực hiện phép trừ phần bù:</b> <code>N<sub>hợp lệ</sub> = 210 − 100 = 110</code> (lộ trình).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Có chính xác <code>110</code> lộ trình ngắn nhất từ <code>A</code> đến <code>B</code> tránh được công trường <code>X(3, 2)</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng cách phân hoạch toàn bộ các lộ trình theo lát cắt chéo <code>x + y = 5</code> (vị trí sau đúng <code>5</code> bước đi đầu tiên):</p>
<ul>
  <li>Sau <code>5</code> bước, người đi bộ bắt buộc đứng ở đúng 1 trong 5 ngã tư có <code>x + y = 5</code> là <code>(1,4), (2,3), (3,2), (4,1), (5,0)</code> với số đường đi qua từng cửa ngõ lần lượt là <code>5×1 = 5</code>, <code>10×5 = 50</code>, <code>10×10 = 100</code>, <code>5×10 = 50</code> và <code>1×5 = 5</code>.</li>
  <li>Tổng cả 5 cửa ngõ bằng <code>5 + 50 + 100 + 50 + 5 = 210</code>; khóa cửa ngõ <code>X(3,2)</code> (<code>100</code> đường) còn lại <code>5 + 50 + 50 + 5 = 110</code> lộ trình (khớp 100%!).</li>
</ul>
<p>Vậy có tất cả <b>110 lộ trình</b> hợp lệ.</p>`,
    sol1Html: `<p><b>Bước 1 (Thiết lập quy tắc cộng Quy hoạch động Pascal tại từng ngã tư trên lưới):</b> Không cần thuộc công thức tổ hợp, ta có thể giải nhanh và không bao giờ nhầm bằng cách điền trực tiếp số đường đi tới từng ngã tư <code>(x, y)</code>. Vì chỉ đi sang Đông hoặc lên Bắc, để tới <code>(x, y)</code> ta chỉ có thể đi từ ngã tư bên trái <code>(x − 1, y)</code> sang hoặc từ ngã tư bên dưới <code>(x, y − 1)</code> lên:</p>
<ul>
  <li>Quy tắc tổng quát: <code>S(x, y) = S(x − 1, y) + S(x, y − 1)</code>, riêng ngã tư công trường bị khóa gán cứng <code>S(3, 2) = 0</code>!</li>
  <li><b>Hàng đáy <code>y = 0</code> (cho <code>x = 0..6</code>):</b> Chỉ có 1 đường thẳng sang Đông nên lần lượt là <code>1, 1, 1, 1, 1, 1, 1</code>.</li>
  <li><b>Hàng <code>y = 1</code> (cho <code>x = 0..6</code>):</b> Cộng dồn trái + dưới được <code>1, 2, 3, 4, 5, 6, 7</code>.</li>
</ul>
<p><b>Bước 2 (Lan truyền bảng số qua vùng rào chắn X(3, 2) = 0 lên tới đích B(6, 4)):</b> Tiếp tục cộng từng hàng từ <code>y = 2</code> lên <code>y = 4</code>:</p>
<ul>
  <li><b>Hàng <code>y = 2</code> (khóa <code>x = 3</code> bằng <code>0</code>):</b> <code>1, 3, 6, 0, 5, 11, 18</code> (vì tại <code>(4,2)</code> là <code>0 + 5 = 5</code>).</li>
  <li><b>Hàng <code>y = 3</code>:</b> <code>1, 4, 10, 10, 15, 26, 44</code> (vì tại <code>(3,3)</code> là <code>10 + 0 = 10</code>).</li>
  <li><b>Hàng <code>y = 4</code>:</b> <code>1, 5, 15, 25, 40, 66</code> và tại ô cuối cùng <code>B(6, 4)</code> là:</li>
</ul>
<div class="math-block">S(6, 4) = S(5, 4) + S(6, 3) = 66 + 44 = 110 (lộ trình)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp Quy hoạch động trên lưới còn cực mạnh ở chỗ: dù thành phố có rào cùng lúc 3–4 ngã tư bất kỳ, ta vẫn chỉ việc điền số <code>0</code> vào các ngã tư bị rào rồi cộng bình thường là ra đáp số chính xác <b>110 lộ trình</b>!</p>`,
    sol2Html: `<p><b>Bước 1 (Dựng "Lát cắt thời gian ở bước thứ 5" chia mọi hành trình thành các nhánh rời nhau):</b> Nhận xét rằng tại điểm xuất phát <code>A(0, 0)</code> tổng tọa độ là <code>x + y = 0</code>, và cứ mỗi bước đi (dù sang Đông hay lên Bắc) tổng <code>x + y</code> đều tăng thêm đúng <code>1</code> đơn vị:</p>
<ul>
  <li>Do đó, sau đúng <code>5</code> bước đầu tiên, mọi lộ trình bắt buộc phải đi qua đúng <b>một và chỉ một</b> ngã tư nằm trên đường chéo <code>x + y = 5</code>!</li>
  <li>Trong phạm vi bản đồ <code>0 ≤ x ≤ 6</code> và <code>0 ≤ y ≤ 4</code>, đường chéo <code>x + y = 5</code> chỉ gồm <code>5</code> ngã tư là: <code>P<sub>1</sub>(1, 4)</code>, <code>P<sub>2</sub>(2, 3)</code>, <code>X(3, 2)</code>, <code>P<sub>3</sub>(4, 1)</code> và <code>P<sub>4</sub>(5, 0)</code>.</li>
</ul>
<p><b>Bước 2 (Cộng số lộ trình đi qua 4 cửa ngõ mở P<sub>1</sub>, P<sub>2</sub>, P<sub>3</sub>, P<sub>4</sub>):</b> Vì cửa ngõ <code>X(3, 2)</code> bị rào chắn, một lộ trình hợp lệ phải đi qua đúng một trong <code>4</code> cửa ngõ mở còn lại (4 trường hợp đôi một không giao nhau):</p>
<div class="math-block">N = ${binom(5, 4)}${binom(5, 0)} + ${binom(5, 3)}${binom(5, 1)} + ${binom(5, 1)}${binom(5, 3)} + ${binom(5, 0)}${binom(5, 4)} = 5×1 + 10×5 + 5×10 + 1×5 = 110</div>
<ul>
  <li>Nhánh qua <code>P<sub>1</sub>(1, 4)</code> có <code>5 × 1 = 5</code> đường; nhánh qua <code>P<sub>2</sub>(2, 3)</code> có <code>10 × 5 = 50</code> đường; nhánh qua <code>P<sub>3</sub>(4, 1)</code> có <code>5 × 10 = 50</code> đường; nhánh qua <code>P<sub>4</sub>(5, 0)</code> có <code>1 × 5 = 5</code> đường.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì công trường <code>X(3, 2)</code> nằm đúng tâm đối xứng của hình chữ nhật <code>6 × 4</code> nên số đường qua <code>P<sub>1</sub></code> bằng <code>P<sub>4</sub></code> (<code>5</code>) và qua <code>P<sub>2</sub></code> bằng <code>P<sub>3</sub></code> (<code>50</code>), tổng <code>2 × (5 + 50) =</code> <b>110 lộ trình</b>.</p>`
  });

  upgradeDetailedV26('202-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>36 lộ trình</b>. Tách hành trình tại Tiệm sách <code>M(2,2)</code>: chặng 1 từ <code>A(0,0)</code> tới <code>M(2,2)</code> có <code>6</code> cách; chặng 2 từ <code>M(2,2)</code> tới <code>B(6,4)</code> tránh công trường <code>Y(4,3)</code> có <code>15 − 9 = 6</code> cách; nhân hai chặng thu được <code>6 × 6 = 36</code> lộ trình.`,
    answerCalcHtml: `Áp dụng quy tắc nhân hai chặng kết hợp phần bù chặng sau: <code>N = ${binom(4, 2)} × [${binom(6, 2)} − ${binom(3, 1)} × ${binom(3, 1)}] = 6 × (15 − 9) = 6 × 6 =</code> <b>36 lộ trình</b>.`,
    answerVerifyHtml: `Kiểm chứng qua tổng lộ trình ghé <code>M(2,2)</code>: tổng đường tự do qua <code>M</code> là <code>6 × 15 = 90</code>, trừ số đường qua cả <code>M</code> lẫn <code>Y</code> là <code>6 × 9 = 54</code> được <code>36</code>.`,
    solutionHtml: `<p><b>Bước 1 (Tách đôi bài toán tại điểm chốt bắt buộc M(2, 2) nhờ tính đơn điệu tọa độ):</b> Vì mỗi bước đi sang Đông hoặc lên Bắc chỉ làm các tọa độ <code>(x, y)</code> tăng lên chứ không bao giờ giảm xuống, việc bắt buộc ghé Tiệm sách <code>M(2, 2)</code> chia toàn bộ lộ trình từ <code>A(0, 0)</code> tới <code>B(6, 4)</code> thành hai chặng độc lập nối tiếp:</p>
<ul>
  <li><b>Chặng 1 (từ Nhà <code>A(0, 0)</code> tới Tiệm sách <code>M(2, 2)</code>):</b> Mọi điểm trên chặng này đều nằm trong ô vuông góc dưới-trái <code>0 ≤ x ≤ 2, 0 ≤ y ≤ 2</code>, nên chắc chắn 100% không bao giờ đi qua công trường <code>Y(4, 3)</code>!</li>
  <li><b>Chặng 2 (từ Tiệm sách <code>M(2, 2)</code> tới Trường <code>B(6, 4)</code>, tránh <code>Y(4, 3)</code>):</b> Vì <code>2 ≤ 4 ≤ 6</code> và <code>2 ≤ 3 ≤ 4</code>, công trường <code>Y(4, 3)</code> nằm lọt hẳn bên trong hình chữ nhật <code>[2..6] × [2..4]</code> của Chặng 2 nên ta áp dụng đếm phần bù trên Chặng 2.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tổng số lộ trình thỏa mãn bằng <code>(Số cách đi Chặng 1) × (Số cách đi Chặng 2 né Y)</code>.</p>
<p><b>Bước 2 (Thiết lập biểu thức tổ hợp cho từng chặng nối tiếp):</b> Ta đếm số bước Đông và số bước Bắc trên từng đoạn nhỏ:</p>
<ul>
  <li><b>Chặng 1 <code>A(0, 0) → M(2, 2)</code>:</b> Gồm <code>2</code> Đông + <code>2</code> Bắc = <code>4</code> bước ⇒ có <code>${binom(4, 2)}</code> cách.</li>
  <li><b>Chặng 2 tự do <code>M(2, 2) → B(6, 4)</code>:</b> Gồm <code>(6 − 2) = 4</code> Đông + <code>(4 − 2) = 2</code> Bắc = <code>6</code> bước ⇒ có <code>${binom(6, 2)}</code> cách tự do.</li>
  <li><b>Chặng 2 vi phạm đi qua <code>Y(4, 3)</code>:</b> Đoạn <code>M(2, 2) → Y(4, 3)</code> gồm <code>2</code> Đông + <code>1</code> Bắc = <code>3</code> bước (có <code>${binom(3, 1)}</code> cách); đoạn <code>Y(4, 3) → B(6, 4)</code> cũng gồm <code>2</code> Đông + <code>1</code> Bắc = <code>3</code> bước (có <code>${binom(3, 1)}</code> cách) ⇒ có <code>${binom(3, 1)} × ${binom(3, 1)}</code> cách vi phạm.</li>
</ul>
<div class="math-block">N = ${binom(4, 2)} × [ ${binom(6, 2)} − ${binom(3, 1)} × ${binom(3, 1)} ]</div>
<p>✅ <b>Chốt Bước 2:</b> Công thức tổ hợp tổng hợp cả hai ràng buộc là <code>${binom(4, 2)} × [${binom(6, 2)} − ${binom(3, 1)} × ${binom(3, 1)}]</code>.</p>
<p><b>Bước 3 (Tính tường minh từng số tổ hợp và thực hiện quy tắc nhân từng dòng):</b> Ta tính chi tiết từng giá trị:</p>
<ul>
  <li><b>Số cách đi Chặng 1:</b> <code>${binom(4, 2)} = ${frac('4 × 3', '2 × 1')} = ${frac('12', '2')} = 6</code> (cách).</li>
  <li><b>Tổng số cách tự do ở Chặng 2:</b> <code>${binom(6, 2)} = ${frac('6 × 5', '2 × 1')} = ${frac('30', '2')} = 15</code> (cách).</li>
  <li><b>Số cách vướng công trường ở Chặng 2:</b> Vì <code>${binom(3, 1)} = 3</code> nên có <code>3 × 3 = 9</code> (cách vi phạm), suy ra số cách hợp lệ của riêng Chặng 2 là <code>15 − 9 = 6</code> (cách).</li>
  <li><b>Ghép nối hai chặng theo quy tắc nhân:</b> <code>N = 6 × 6 = 36</code> (lộ trình).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Có tất cả <code>36</code> lộ trình ngắn nhất vừa ghé Tiệm sách <code>M(2, 2)</code> vừa tránh công trường <code>Y(4, 3)</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Trên Chặng 2 nhỏ gọn kích thước <code>4 × 2</code> có tâm <code>Y(4, 3)</code> bị khóa, ta có thể liệt kê tận tay toàn bộ <code>6</code> xâu bước đi hợp lệ của Chặng 2 (trong tổng 15 xâu 4 chữ <code>E</code>, 2 chữ <code>N</code>):</p>
<ul>
  <li>Đó là 3 đường vòng hẳn xuống dưới <code>Y</code>: <code>EEEENN, EEENEN, EENEEN</code>, và 3 đường vòng hẳn lên trên <code>Y</code>: <code>NNEEEE, NENEEE, ENNEEE</code> (đúng <code>3 + 3 = 6</code> đường Chặng 2!).</li>
  <li>Ghép với <code>6</code> đường Chặng 1 (<code>EENN, ENEN, ENNE, NEEN, NENE, NNEE</code>) cho đúng <code>6 × 6 = 36</code> lộ trình (khớp 100%!).</li>
</ul>
<p>Vậy có tất cả <b>36 lộ trình</b> thỏa mãn.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Dùng quy tắc cộng ngã tư trên khung dưới-trái để tìm số đường tới Tiệm sách M(2, 2)):</b> Ta áp dụng thuật toán cộng dồn Pascal trực tiếp trên lưới, nhưng khóa chặt mọi ô nằm ngoài hai khung hình chữ nhật <code>[0..2] × [0..2]</code> và <code>[2..6] × [2..4]</code> (vì đi ra ngoài hai khung này thì không thể ghé qua <code>M(2, 2)</code> bằng đường ngắn nhất!):</p>
<ul>
  <li>Trong khung đầu <code>[0..2] × [0..2]</code>: Hàng <code>y = 0</code> là <code>1, 1, 1</code>; Hàng <code>y = 1</code> là <code>1, 2, 3</code>; Hàng <code>y = 2</code> là <code>1, 3, 6</code>. Vậy tại chốt <code>M(2, 2)</code> có đúng <code>6</code> đường đi tới.</li>
</ul>
<p><b>Bước 2 (Tiếp tục cộng dồn từ mốc M(2, 2) = 6 trên khung trên-phải [2..6] × [2..4] với Y(4, 3) = 0):</b> Khởi tạo <code>S(2, 2) = 6</code> và gán cứng công trường <code>S(4, 3) = 0</code>, ta tính lần lượt 3 hàng ngang của khung thứ hai (cho <code>x = 2, 3, 4, 5, 6</code>):</p>
<ul>
  <li><b>Hàng dưới của khung 2 (<code>y = 2</code>):</b> Chỉ nhận luồng đi sang Đông từ <code>M(2, 2)</code> nên giữ nguyên <code>6, 6, 6, 6, 6</code>.</li>
  <li><b>Hàng giữa của khung 2 (<code>y = 3</code>):</b> <code>S(2,3) = 6</code>; <code>S(3,3) = 6 + 6 = 12</code>; <code>S(4,3) = 0</code> (rào chắn!); <code>S(5,3) = 0 + 6 = 6</code>; <code>S(6,3) = 6 + 6 = 12</code>.</li>
  <li><b>Hàng trên của khung 2 (<code>y = 4</code>):</b> <code>S(2,4) = 6</code>; <code>S(3,4) = 6 + 12 = 18</code>; <code>S(4,4) = 18 + 0 = 18</code>; <code>S(5,4) = 18 + 6 = 24</code>; và tại đích <code>B(6, 4)</code>:</li>
</ul>
<div class="math-block">S(6, 4) = S(5, 4) + S(6, 3) = 24 + 12 = 36 (lộ trình)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mọi con số trên khung thứ hai đều là bội của <code>6</code> (chính là thừa số <code>6</code> cách đến <code>M(2, 2)</code> nhân phân phối vào từng nút!), xác nhận kết quả chính xác tuyệt đối là <b>36 lộ trình</b>.</p>`
  });

  upgradeDetailedV26('202-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>3150</b>. Có tất cả <code>C(10, 5) = 252</code> đường đi ngắn nhất trên lưới hình thoi <code>5 × 5</code> (diện tích <code>25</code>); ghép thành <code>126</code> cặp đối xứng gương qua trục thẳng đứng thì mỗi cặp luôn có tổng diện tích đúng bằng <code>25</code>, nên tổng diện tích là <code>126 × 25 = 3150</code>.`,
    answerCalcHtml: `Ghép đôi đối xứng cho <code>N = ${binom(10, 5)} = 252</code> đường đi trên hình thoi diện tích <code>5<sup>2</sup> = 25</code>: <code>S<sub>tổng</sub> = ${frac('252', '2')} × 25 = 126 × 25 =</code> <b>3150</b>.`,
    answerVerifyHtml: `Kiểm chứng trên cỡ nhỏ: lưới <code>1 × 1</code> cho <code>1 + 0 = 1</code>; lưới <code>2 × 2</code> có <code>6</code> đường cho tổng diện tích <code>0 + 1 + 2 + 2 + 3 + 4 = 12</code>!`,
    solutionHtml: `<p><b>Bước 1 (Đếm tổng số đường đi ngắn nhất gồm 10 bước trên lưới hình thoi 5 × 5):</b> Hình thoi lớn gồm <code>5 × 5 = 25</code> ô vuông đơn vị (tổng diện tích toàn lưới là <code>25</code>). Hai cạnh dưới của hình thoi lần lượt đi theo hai hướng Đông-Bắc (lên-phải, dài <code>5</code> cạnh) và Tây-Bắc (lên-trái, dài <code>5</code> cạnh):</p>
<ul>
  <li>Để đi ngắn nhất từ đỉnh dưới cùng lên tới đỉnh trên cùng, mỗi đường đi <code>P</code> bắt buộc phải thực hiện đúng <code>5</code> bước Đông-Bắc và <code>5</code> bước Tây-Bắc theo một thứ tự nào đó (tổng cộng <code>5 + 5 = 10</code> bước).</li>
  <li>Số đường đi hợp lệ chính là số cách chọn <code>5</code> bước Đông-Bắc trong <code>10</code> bước: <code>N = ${binom(10, 5)}</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tổng số đường đi hợp lệ là <code>N = ${binom(10, 5)}</code> đường, và diện tích toàn bộ lưới hình thoi là <code>25</code>.</p>
<p><b>Bước 2 (Sử dụng phép đối xứng gương qua trục thẳng đứng để ghép cặp bù diện tích bằng 25):</b> Kẻ trục thẳng đứng nối đỉnh dưới cùng với đỉnh trên cùng của hình thoi. Với mỗi đường đi <code>P</code> bất kỳ:</p>
<ul>
  <li>Đường đi <code>P</code> chia toàn bộ hình thoi diện tích <code>25</code> thành hai miền rời nhau: miền nằm bên trái <code>P</code> có diện tích <code>L(P)</code> và miền nằm bên phải <code>P</code> có diện tích cần tính <code>R(P)</code>, nên luôn có <code>L(P) + R(P) = 25</code>.</li>
  <li>Lấy đối xứng gương đường <code>P</code> qua trục thẳng đứng (tức đổi mọi bước Đông-Bắc thành Tây-Bắc và ngược lại), ta thu được đường đi hợp lệ <code>P'</code>. Qua phép lật gương trái ↔ phải, miền nằm bên phải của <code>P'</code> chính là ảnh gương của miền nằm bên trái của <code>P</code>, nên <code>R(P') = L(P)</code>!</li>
  <li>Không có đường nào tự trùng với ảnh gương của nó (<code>P' ≠ P</code>), vì ngay từ bước đầu tiên tại đỉnh dưới cùng đường đi đã buộc phải rẽ sang phải hoặc rẽ sang trái khỏi trục đứng!</li>
</ul>
<div class="math-block">R(P) + R(P') = R(P) + L(P) = 25 &nbsp;⇒&nbsp; S<sub>tổng</sub> = ${frac('N', '2')} × 25 = ${frac('1', '2')} × ${binom(10, 5)} × 25</div>
<p>✅ <b>Chốt Bước 2:</b> Toàn bộ <code>N</code> đường đi chia khít thành <code>${frac('N', '2')}</code> cặp <code>(P, P')</code>, mỗi cặp đóng góp tổng diện tích đúng bằng <code>25</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép tính tổ hợp, phép chia và phép nhân):</b> Ta tính chi tiết không bỏ bước:</p>
<ul>
  <li><b>Tính tổng số đường đi <code>N = ${binom(10, 5)}</code>:</b> Ta có <code>${frac('10 × 9 × 8 × 7 × 6', '5 × 4 × 3 × 2 × 1')}</code>; rút gọn <code>5 × 2 = 10</code> với <code>10</code>, rút gọn <code>4</code> với <code>8</code> còn <code>2</code>, và rút gọn <code>3</code> với <code>9</code> còn <code>3</code>, được <code>N = 3 × 2 × 7 × 6 = 252</code> (đường đi).</li>
  <li><b>Tính số cặp đường đối xứng:</b> <code>252 ÷ 2 = 126</code> (cặp).</li>
  <li><b>Nhân với diện tích <code>25</code> của mỗi cặp:</b> <code>S<sub>tổng</sub> = 126 × 25 = 63 × 50 = 3150</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng diện tích thu được trên tất cả các đường đi hợp lệ là <code>3150</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Để kiểm chứng chắc chắn 100%, ta thử công thức tổng quát <code>${frac('1', '2')} × ${binom('2n', 'n')} × n<sup>2</sup></code> trên lưới hình thoi nhỏ <code>2 × 2</code> (<code>n = 2</code>, có <code>${binom(4, 2)} = 6</code> đường đi, diện tích hình thoi <code>4</code>):</p>
<ul>
  <li>Liệt kê trực tiếp diện tích bên phải của cả <code>6</code> đường trên lưới <code>2 × 2</code>: <code>RRLL → 0</code>, <code>RLRL → 1</code>, <code>RLLR → 2</code>, <code>LRRL → 2</code>, <code>LRLR → 3</code>, <code>LLRR → 4</code>; cộng lại <code>0 + 1 + 2 + 2 + 3 + 4 = 12</code>, đúng bằng <code>${frac('6', '2')} × 4 = 12</code> (khớp tuyệt đối!).</li>
</ul>
<p>Vậy tổng diện tích cần tìm trên lưới <code>5 × 5</code> là <b>3150</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đổi thứ tự đếm Double Counting: Đếm số lần mỗi ô vuông đơn vị được cộng vào tổng):</b> Thay vì nhìn từng đường đi trong số <code>252</code> đường đi, ta đổi góc nhìn sang <b><code>25</code> ô vuông đơn vị</b> của lưới hình thoi <code>5 × 5</code>. Mỗi ô vuông đơn vị có tọa độ lưới <code>(i, j)</code> (với <code>1 ≤ i, j ≤ 5</code>):</p>
<ul>
  <li>Tổng số đường đi ngắn nhất trên lưới là <code>N = ${binom(10, 5)} = 252</code> đường.</li>
  <li>Một đường đi <code>P</code> bất kỳ tương ứng với việc rạch một đường biên từ dưới lên trên đi ngang qua các cột, đẩy một số ô vuông sang bên phải nó và phần còn lại sang bên trái nó.</li>
</ul>
<p><b>Bước 2 (So sánh cặp ô đối xứng qua trục thẳng đứng để tính tổng đóng góp của từng ô):</b> Xét một ô vuông đơn vị <code>c</code> bất kỳ và ô ảnh đối xứng gương của nó qua trục thẳng đứng là <code>c'</code> (riêng <code>5</code> ô nằm dọc trên trục thẳng đứng giữa hình thoi thì tự đối xứng <code>c' = c</code>):</p>
<ul>
  <li>Với mọi đường đi <code>P</code>, ô <code>c</code> nằm ở bên phải của <code>P</code> khi và chỉ khi ô ảnh <code>c'</code> nằm ở bên trái của đường ảnh gương <code>P'</code> (tức <code>c'</code> <b>không</b> nằm bên phải của <code>P'</code>!).</li>
  <li>Do đó, khi quét qua toàn bộ <code>252</code> đường đi, tổng số lần ô <code>c</code> được tính cộng với tổng số lần ô <code>c'</code> được tính luôn bằng đúng <code>252</code> lần (trung bình mỗi ô được tính đúng <code>252 ÷ 2 = 126</code> lần; riêng ô trên trục giữa <code>c = c'</code> thì được tính chính xác <code>126</code> lần!).</li>
</ul>
<div class="math-block">Tổng diện tích = 25 (ô vuông) × ${frac('252', '2')} (lần trung bình mỗi ô) = 25 × 126 = 3150</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kỹ thuật Đếm bằng hai cách (Double Counting) cho thấy bài toán Câu 25 khó nhất đề AMC 8 2025 thực chất chỉ là tích của diện tích lưới <code>25</code> với nửa số đường đi <code>126</code>, chốt đáp số <b>3150</b>.</p>`
  });

  upgradeDetailedV26('202-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>42 lộ trình</b>. Đây là Số Catalan thứ 5: tổng số đường đi từ <code>(0,0)</code> đến <code>(5,5)</code> là <code>C(10, 5) = 252</code>, trừ đi số đường vi phạm vượt vùng ngập <code>y &gt; x</code> (bằng số đường tới <code>(4,6)</code> là <code>C(10, 4) = 210</code>) còn lại <code>252 − 210 = 42</code> lộ trình.`,
    answerCalcHtml: `Dùng công thức Số Catalan thứ <code>n = 5</code>: <code>C<sub>5</sub> = ${binom(10, 5)} − ${binom(10, 4)} = ${frac('1', '5 + 1')} × ${binom(10, 5)} = ${frac('252', '6')} =</code> <b>42 lộ trình</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng bảng cộng dồn tam giác dưới <code>y ≤ x</code>: các đỉnh trên đường chéo <code>(0,0)..(5,5)</code> lần lượt nhận dãy Catalan <code>1, 1, 2, 5, 14, 42</code> khớp tuyệt đối!`,
    solutionHtml: `<p><b>Bước 1 (Xác định miền lưới tam giác dưới khô ráo y ≤ x và điều kiện biên trên đường chéo):</b> Robot xuất phát từ <code>A(0, 0)</code> đi tới <code>B(5, 5)</code> chỉ bằng bước Đông (<code>x</code> tăng <code>1</code>) hoặc bước Bắc (<code>y</code> tăng <code>1</code>). Vì toàn bộ miền phía trên đường thẳng <code>y = x</code> (tức các điểm có <code>y &gt; x</code> như <code>(0,1), (1,2), (2,3), (3,4), (4,5)</code>) bị ngập nước không được phép đi vào:</p>
<ul>
  <li>Mọi ngã tư ngập nước có <code>y &gt; x</code> đều có số cách đi tới bằng <code>0</code>.</li>
  <li>Tại mọi ngã tư khô ráo <code>(x, y)</code> với <code>0 ≤ y ≤ x ≤ 5</code>, số lộ trình hợp lệ <code>S(x, y)</code> bằng tổng số lộ trình từ ô bên trái bước sang cộng với ô bên dưới bước lên.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Miền hoạt động hợp lệ của Robot là lưới tam giác vuông cân bên dưới và trên đường chéo <code>0 ≤ y ≤ x ≤ 5</code>.</p>
<p><b>Bước 2 (Thiết lập công thức truy hồi Quy hoạch động và đặc tính tại bờ chéo x = y):</b> Gọi <code>S(x, y)</code> là số lộ trình hợp lệ từ <code>(0, 0)</code> tới <code>(x, y)</code>:</p>
<div class="math-block">S(x, y) = S(x − 1, y) + S(x, y − 1) &nbsp;&nbsp;(với S(0, 0) = 1 và S(x, y) = 0 khi y &gt; x)</div>
<ul>
  <li>Lưu ý quan trọng tại các nút nằm ngay trên bờ chéo <code>(k, k)</code>: nút bên trái của nó là <code>(k − 1, k)</code> có tung độ lớn hơn hoành độ nên bị ngập nước (<code>S(k − 1, k) = 0</code>), kéo theo <code>S(k, k) = S(k, k − 1)</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Ta có thể tính chính xác từng hàng ngang từ <code>y = 0</code> lên <code>y = 5</code> chỉ bằng phép cộng số tự nhiên.</p>
<p><b>Bước 3 (Tính tuần tự từng hàng từ y = 0 lên y = 5 không bỏ sót một nút nào):</b> Ta lập bảng giá trị <code>S(x, y)</code> theo từng tầng <code>y</code>:</p>
<ul>
  <li><b>Hàng <code>y = 0</code> (<code>x = 0, 1, 2, 3, 4, 5</code>):</b> Chỉ có 1 đường thẳng sang Đông ⇒ <code>1, 1, 1, 1, 1, 1</code>.</li>
  <li><b>Hàng <code>y = 1</code> (<code>x = 1, 2, 3, 4, 5</code>):</b> Lần lượt là <code>1, 2, 3, 4, 5</code> (vì <code>S(1,1) = 1</code>, <code>S(2,1) = 1 + 1 = 2</code>, ..., <code>S(5,1) = 4 + 1 = 5</code>).</li>
  <li><b>Hàng <code>y = 2</code> (<code>x = 2, 3, 4, 5</code>):</b> <code>S(2,2) = 2</code>; <code>S(3,2) = 2 + 3 = 5</code>; <code>S(4,2) = 5 + 4 = 9</code>; <code>S(5,2) = 9 + 5 = 14</code>.</li>
  <li><b>Hàng <code>y = 3</code> (<code>x = 3, 4, 5</code>):</b> <code>S(3,3) = 5</code>; <code>S(4,3) = 5 + 9 = 14</code>; <code>S(5,3) = 14 + 14 = 28</code>.</li>
  <li><b>Hàng <code>y = 4</code> (<code>x = 4, 5</code>) và Hàng <code>y = 5</code> (<code>x = 5</code>):</b> <code>S(4,4) = 14</code>; <code>S(5,4) = 14 + 28 = 42</code>; cuối cùng tại đích <code>S(5,5) = 0 + S(5,4) = 42</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Số lộ trình hợp lệ đưa Robot tới đích <code>B(5, 5)</code> là <code>42</code> lộ trình.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Nhìn các giá trị nằm dọc theo bờ chéo <code>S(0,0) = 1, S(1,1) = 1, S(2,2) = 2, S(3,3) = 5, S(4,4) = 14, S(5,5) = 42</code> — đây chính là <b>dãy số Catalan</b> lừng danh trong Toán học và Tin học!</p>
<ul>
  <li>Kiểm tra bằng tay ở mốc <code>(3, 3)</code>: có đúng <code>5</code> đường hợp lệ là <code>EEENNN, EENENN, EENNEN, ENEENN, ENENEN</code>, khớp 100% với <code>S(3, 3) = 5</code> trên bảng!</li>
  <li>Đồng thời công thức Catalan <code>C<sub>5</sub> = ${frac('1', '5 + 1')} × ${binom(10, 5)} = 252 ÷ 6 = 42</code> cũng khớp tuyệt đối!</li>
</ul>
<p>Vậy Robot có tất cả <b>42 lộ trình</b> hợp lệ.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đếm tổng đường tự do và dựng "Vạch chạm ngập đầu tiên y = x + 1"):</b> Đây là phép chứng minh <i>Nguyên lý Phản xạ André</i> đẹp bậc nhất Tổ hợp Olympiad. Trước hết, tổng số đường ngắn nhất từ <code>(0, 0)</code> tới <code>(5, 5)</code> khi chưa cấm vùng ngập nước là <code>${binom(10, 5)} = 252</code> đường. Bây giờ xét một đường <b>phạm luật</b> bất kỳ (có ít nhất một nút lọt vào vùng ngập <code>y &gt; x</code>):</p>
<ul>
  <li>Vì <code>x, y</code> là các số nguyên thay đổi từng đơn vị một, hễ vượt sang <code>y &gt; x</code> thì đường đi bắt buộc phải chạm vào đường thẳng song song sát cạnh là <b><code>y = x + 1</code></b>!</li>
  <li>Gọi <code>K</code> là ngã tư <b>đầu tiên</b> trên hành trình mà đường phạm luật chạm vào vạch <code>y = x + 1</code>.</li>
</ul>
<p><b>Bước 2 (Thực hiện phép lật gương đoạn đuôi sau K qua đường y = x + 1 để lập song ánh tới B'(4, 6)):</b> Giữ nguyên phần đường từ <code>(0, 0)</code> tới <code>K</code>, còn trên toàn bộ đoạn đuôi từ <code>K</code> tới đích <code>B(5, 5)</code> ta tráo đổi mọi bước <b>Đông ↔ Bắc</b> (tương đương lấy đối xứng gương đoạn đuôi qua đường thẳng <code>y = x + 1</code>):</p>
<ul>
  <li>Qua đường gương <code>y = x + 1</code>, điểm đích <code>B(5, 5)</code> biến thành điểm ảnh cố định <code>B'(5 − 1, 5 + 1) = B'(4, 6)</code>!</li>
  <li>Ngược lại, mọi đường đi từ <code>(0, 0)</code> (nằm dưới vạch <code>y = x + 1</code>) tới <code>B'(4, 6)</code> (nằm trên vạch <code>y = x + 1</code>) đều bắt buộc cắt vạch <code>y = x + 1</code> tại một điểm đầu tiên <code>K</code>, lật lại đoạn sau <code>K</code> trả về duy nhất 1 đường phạm luật! Vậy số đường phạm luật bằng đúng tổng số đường từ <code>(0, 0)</code> tới <code>(4, 6)</code> (gồm <code>4</code> Đông + <code>6</code> Bắc, tức <code>${binom(10, 4)}</code> đường):</li>
</ul>
<div class="math-block">N<sub>hợp lệ</sub> = ${binom(10, 5)} − ${binom(10, 4)} = 252 − 210 = 42 (lộ trình)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Rút gọn đại số cho mọi kích thước <code>n</code>: <code>${binom('2n', 'n')} − ${binom('2n', 'n − 1')} = ${binom('2n', 'n')} × (1 − ${frac('n', 'n + 1')}) = ${frac('1', 'n + 1')}${binom('2n', 'n')}</code>; thay <code>n = 5</code> cho <code>252 ÷ 6 =</code> <b>42 lộ trình</b>!</p>`
  });


  // =========================================================================
  // CHUYÊN ĐỀ 212 (L7 • CĐ 13): CHIA KẸO EULER (STARS & BARS)
  // =========================================================================

  upgradeDetailedV26('212-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>84 cách</b> phân chia. Xếp <code>10</code> tấm vé thành một hàng ngang sẽ tạo ra <code>10 − 1 = 9</code> khe trống ở giữa; chọn <code>4 − 1 = 3</code> khe khác nhau để đặt 3 vách ngăn chia vé cho 4 câu lạc bộ (mỗi nơi ít nhất 1 vé) có <code>C(9, 3) = 84</code> cách.`,
    answerCalcHtml: `Đặt <code>4 − 1 = 3</code> vách ngăn vào <code>10 − 1 = 9</code> khe trống giữa 10 tấm vé: <code>N = ${binom(9, 3)} = ${frac('9 × 8 × 7', '3 × 2 × 1')} =</code> <b>84 cách</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng tổng 9 phân hoạch nguyên dương của <code>10</code> thành 4 phần: <code>4 + 12 + 12 + 12 + 6 + 24 + 4 + 4 + 6 = 84</code> cách chia khớp tuyệt đối.`,
    solutionHtml: `<p><b>Bước 1 (Dựng mô hình hàng ngang gồm 10 tấm vé ngôi sao và 9 khe trống nội bộ):</b> Vì cả <code>10</code> tấm vé mời hoàn toàn giống hệt nhau, mỗi cách phân chia chỉ phụ thuộc vào <b>số lượng vé</b> mà từng câu lạc bộ trong <code>4</code> câu lạc bộ khác nhau (<i>Toán, Tin học, Vật lý, Robotics</i>) nhận được. Hãy trải <code>10</code> tấm vé (ký hiệu <code>★</code>) thành một hàng ngang và đánh dấu các khe trống <code>□</code> nằm xen giữa hai tấm vé kề nhau:</p>
<ul>
  <li>Sơ đồ hàng vé: <code>★ □ ★ □ ★ □ ★ □ ★ □ ★ □ ★ □ ★ □ ★ □ ★</code> (gồm đúng <code>10</code> ngôi sao <code>★</code> và <code>10 − 1 = 9</code> khe trống <code>□</code> ở giữa).</li>
  <li>Lưu ý ta không đặt khe trống ở hai đầu ngoài cùng của hàng vé, bởi nếu vách ngăn đứng ở đầu ngoài cùng sẽ sinh ra câu lạc bộ nhận <code>0</code> tấm vé (trái yêu cầu mỗi nơi ít nhất <code>1</code> tấm vé!).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Giữa <code>10</code> tấm vé xếp thẳng hàng có đúng <code>9</code> khe trống nội bộ hợp lệ.</p>
<p><b>Bước 2 (Thiết lập song ánh 1 – 1 giữa cách chia vé và cách chọn 3 khe đặt vách ngăn):</b> Để chia dãy <code>10</code> tấm vé thành <code>4</code> khúc liên tiếp (Khúc 1 trao CLB Toán, Khúc 2 trao CLB Tin học, Khúc 3 trao CLB Vật lý, Khúc 4 trao CLB Robotics):</p>
<ul>
  <li>Ta cần đặt đúng <code>4 − 1 = 3</code> thanh vách ngăn <code>|</code> vào <code>3</code> khe trống <b>khác nhau</b> trong tổng số <code>9</code> khe trống <code>□</code> (không đặt 2 thanh vách chung 1 khe để khúc giữa hai vách luôn có ít nhất <code>1</code> tấm vé!).</li>
  <li>Mỗi bộ <code>3</code> khe được chọn xác định duy nhất một bộ nghiệm nguyên dương <code>x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 10</code> (<code>x<sub>i</sub> ≥ 1</code>) và ngược lại:</li>
</ul>
<div class="math-block">Số cách chia = ${binom('10 − 1', '4 − 1')} = ${binom(9, 3)} = ${frac('9 × 8 × 7', '3 × 2 × 1')}</div>
<p>✅ <b>Chốt Bước 2:</b> Số cách phân chia vé đúng bằng tổ hợp chập <code>3</code> của <code>9</code>, ký hiệu <code>${binom(9, 3)}</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự phép tính tổ hợp không bỏ bước):</b> Ta rút gọn phân thức giai thừa từng dòng rõ ràng:</p>
<ul>
  <li><b>Tính tích trên tử số và mẫu số:</b> Tử số là <code>9 × 8 × 7</code>; mẫu số khử hoán vị của 3 vách ngăn giống nhau là <code>3 × 2 × 1 = 6</code>.</li>
  <li><b>Rút gọn trước khi nhân để tránh số lớn:</b> Chia <code>9 ÷ 3 = 3</code> và chia <code>8 ÷ 2 = 4</code>.</li>
  <li><b>Nhân kết quả cuối cùng:</b> <code>3 × 4 × 7 = 12 × 7 = 84</code> (cách phân chia).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Ban tổ chức có tất cả <code>84</code> cách phân chia vé cho 4 câu lạc bộ.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng trực tiếp bằng cách phân loại mọi bộ 4 số nguyên dương cộng lại bằng <code>10</code> và đếm số hoán vị cho 4 câu lạc bộ:</p>
<ul>
  <li>Các bộ dạng <code>(7,1,1,1)</code>, <code>(4,2,2,2)</code>, <code>(3,3,3,1)</code> mỗi bộ có <code>4</code> cách trao (tổng <code>12</code> cách); các bộ <code>(6,2,1,1)</code>, <code>(5,3,1,1)</code>, <code>(5,2,2,1)</code> mỗi bộ có <code>12</code> cách (tổng <code>36</code> cách).</li>
  <li>Hai bộ đối xứng đôi <code>(4,4,1,1)</code> và <code>(3,3,2,2)</code> mỗi bộ có <code>6</code> cách (tổng <code>12</code> cách); bộ 4 số khác nhau <code>(4,3,2,1)</code> có <code>4! = 24</code> cách. Cộng lại: <code>12 + 36 + 12 + 24 = 84</code> cách (khớp 100%!).</li>
</ul>
<p>Vậy ban tổ chức có tất cả <b>84 cách</b> phân chia.</p>`,
    sol1Html: `<p><b>Bước 1 (Phát trước cho mỗi câu lạc bộ 1 tấm vé bắt buộc để khử điều kiện ≥ 1):</b> Thay vì cấm đặt vách ngăn chung khe, ta có thể giải quyết yêu cầu <i>"mỗi CLB nhận ít nhất 1 vé"</i> ngay từ đầu bằng cách lấy <code>4</code> tấm vé đi phát sẵn cho mỗi CLB đúng <code>1</code> tấm vé làm vốn:</p>
<ul>
  <li>Số vé còn lại trên tay ban tổ chức sau khi phát vốn là: <code>10 − 4 = 6</code> (tấm vé tự do, ký hiệu là <code>6</code> ngôi sao <code>★</code>).</li>
  <li>Gọi <code>y<sub>1</sub>, y<sub>2</sub>, y<sub>3</sub>, y<sub>4</sub></code> là số vé tự do phát thêm cho 4 CLB, ta được phương trình nghiệm nguyên không âm <code>y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub> + y<sub>4</sub> = 6</code> với <code>y<sub>i</sub> ≥ 0</code> (CLB nào nhận thêm <code>0</code> vé vẫn đã có <code>1</code> vé ban đầu!).</li>
</ul>
<p><b>Bước 2 (Xếp chung 6 ngôi sao tự do và 3 que vách ngăn trên 9 vị trí):</b> Khi cho phép <code>y<sub>i</sub> = 0</code>, các que vách ngăn <code>|</code> được phép đứng sát nhau hoặc đứng ở đầu dãy. Do đó mỗi nghiệm không âm tương ứng <code>1 – 1</code> với một cách xếp <code>6</code> ngôi sao <code>★</code> và <code>4 − 1 = 3</code> que vách ngăn <code>|</code> vào một dãy gồm <code>6 + 3 = 9</code> ô:</p>
<div class="math-block">Số bộ nghiệm không âm = ${binom('6 + 4 − 1', '4 − 1')} = ${binom(9, 3)} = ${frac('9 × 8 × 7', '3 × 2 × 1')} = 84 (cách)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kể cả khi ta chọn vị trí cho <code>6</code> ngôi sao thay vì chọn vị trí cho <code>3</code> que vách ngăn thì tính chất đối xứng tổ hợp <code>${binom(9, 6)} = ${binom(9, 3)} = 84</code> vẫn dẫn về duy nhất đáp số <b>84 cách</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Phân hoạch theo số vé x<sub>1</sub> trao cho CLB Toán đầu tiên):</b> Gọi số vé của 4 CLB là <code>x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 10</code> (<code>x<sub>i</sub> ≥ 1</code>). Vì ba CLB phía sau cần tối thiểu <code>1 + 1 + 1 = 3</code> vé, nên số vé <code>x<sub>1</sub></code> của CLB Toán chỉ có thể nhận một trong <code>7</code> giá trị từ <code>1</code> đến <code>7</code>:</p>
<ul>
  <li>Khi cố định <code>x<sub>1</sub></code>, tổng số vé còn lại cho 3 CLB sau là <code>S = 10 − x<sub>1</sub></code> (với <code>S</code> chạy từ <code>3</code> đến <code>9</code>).</li>
  <li>Chia <code>S</code> tấm vé cho <code>3</code> CLB (mỗi nơi <code>≥ 1</code>) cần đặt <code>2</code> vách ngăn vào <code>S − 1</code> khe trống, tức có <code>${binom('S − 1', 2)}</code> cách.</li>
</ul>
<p><b>Bước 2 (Cộng chuỗi các số tam giác Pascal bằng Khúc côn cầu Hockey-Stick):</b> Cho <code>x<sub>1</sub></code> giảm dần từ <code>7</code> xuống <code>1</code> (tức <code>S − 1</code> tăng từ <code>2</code> lên <code>8</code>), tổng số cách chia là tổng của 7 số tam giác liên tiếp:</p>
<div class="math-block">N = ${binom(2, 2)} + ${binom(3, 2)} + ${binom(4, 2)} + ${binom(5, 2)} + ${binom(6, 2)} + ${binom(7, 2)} + ${binom(8, 2)} = 1 + 3 + 6 + 10 + 15 + 21 + 28 = 84</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đẳng thức <code>1 + 3 + 6 + 10 + 15 + 21 + 28 = 84 = ${binom(9, 3)}</code> chính là Định lý Gậy Khúc Côn Cầu (Hockey-Stick Identity) nổi tiếng trên Tam giác Pascal, kiểm chứng hoàn hảo đáp số <b>84 cách</b>.</p>`
  });

  upgradeDetailedV26('212-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>220 bộ</b> nghiệm nguyên. Phát trước định mức sàn <code>0 + 1 + 2 + 3 = 6</code> đơn vị cho bốn biến thì phần dư không âm còn lại bằng <code>15 − 6 = 9</code>; chia <code>9</code> đơn vị không âm cho <code>4</code> biến bằng 3 vách ngăn có <code>C(12, 3) = 220</code> bộ.`,
    answerCalcHtml: `Đổi sang biến không âm với tổng dư <code>15 − (0 + 1 + 2 + 3) = 9</code>: <code>N = ${binom('9 + 4 − 1', '4 − 1')} = ${binom(12, 3)} = ${frac('12 × 11 × 10', '6')} =</code> <b>220 bộ</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng biến nguyên dương <code>≥ 1</code>: đặt <code>A = a + 1, B = b, C = c − 1, D = d − 2</code> có tổng <code>13</code>, cho <code>${binom(12, 3)} = 220</code> bộ.`,
    solutionHtml: `<p><b>Bước 1 (Chuẩn hóa 4 điều kiện chặn dưới khác nhau 0, 1, 2, 3 về chuẩn nguyên dương ≥ 1):</b> Phương trình <code>a + b + c + d = 15</code> có bốn cận dưới không đồng đều là <code>a ≥ 0</code>, <code>b ≥ 1</code>, <code>c ≥ 2</code> và <code>d ≥ 3</code>. Để đưa bài toán về đúng mô hình cơ sở "đặt vách ngăn vào khe trống" (yêu cầu mọi ẩn đều <code>≥ 1</code>), ta thực hiện phép đổi biến tuyến tính từng ẩn một:</p>
<ul>
  <li>Vì <code>a ≥ 0</code> nên cộng thêm <code>1</code>: đặt <code>A = a + 1</code> ⇒ ta có <code>A ≥ 1</code> (và <code>a = A − 1</code>).</li>
  <li>Vì <code>b ≥ 1</code> đã chuẩn sẵn: đặt <code>B = b</code> ⇒ ta có <code>B ≥ 1</code>.</li>
  <li>Vì <code>c ≥ 2</code> nên bớt đi <code>1</code>: đặt <code>C = c − 1</code> ⇒ ta có <code>C ≥ 1</code> (và <code>c = C + 1</code>).</li>
  <li>Vì <code>d ≥ 3</code> nên bớt đi <code>2</code>: đặt <code>D = d − 2</code> ⇒ ta có <code>D ≥ 1</code> (và <code>d = D + 2</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mỗi bộ nghiệm nguyên <code>(a, b, c, d)</code> thỏa mãn đề gốc tương ứng <code>1 – 1</code> với duy nhất một bộ 4 số nguyên dương <code>(A, B, C, D)</code> thỏa mãn <code>A, B, C, D ≥ 1</code>.</p>
<p><b>Bước 2 (Tính tổng mới của A + B + C + D và thiết lập công thức tổ hợp khe trống):</b> Cộng vế theo vế bốn ẩn mới vừa đặt và thay <code>a + b + c + d = 15</code> vào:</p>
<div class="math-block">A + B + C + D = (a + 1) + b + (c − 1) + (d − 2) = (a + b + c + d) − 2 = 15 − 2 = 13 &nbsp;⇒&nbsp; N = ${binom('13 − 1', '4 − 1')} = ${binom(12, 3)}</div>
<p>✅ <b>Chốt Bước 2:</b> Phương trình mới là <code>A + B + C + D = 13</code> (<code>A, B, C, D ≥ 1</code>), có số nghiệm bằng <code>${binom(12, 3)}</code>.</p>
<p><b>Bước 3 (Giải thích mô hình 13 ngôi sao – 12 khe trống và tính tường minh C(12, 3)):</b> Ta diễn giải và thực hiện phép tính số học từng dòng:</p>
<ul>
  <li>Xếp <code>13</code> ngôi sao thành một hàng ngang tạo ra đúng <code>13 − 1 = 12</code> khe trống nội bộ ở giữa chúng.</li>
  <li>Chọn <code>4 − 1 = 3</code> khe trống khác nhau trong <code>12</code> khe để đặt <code>3</code> vách ngăn có <code>${binom(12, 3)}</code> cách.</li>
  <li>Khai triển phân thức: <code>${binom(12, 3)} = ${frac('12 × 11 × 10', '3 × 2 × 1')} = ${frac('12 × 11 × 10', '6')}</code>.</li>
  <li>Chia rút gọn <code>12 ÷ 6 = 2</code> rồi nhân nhẩm: <code>2 × 11 × 10 = 22 × 10 = 220</code> (bộ nghiệm).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Phương trình đã cho có tất cả <code>220</code> bộ bốn số nguyên có thứ tự <code>(a, b, c, d)</code> thỏa mãn.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm tra song ánh ở các bộ biên cực trị và kiểm tra trên tổng nhỏ:</p>
<ul>
  <li>Với bộ nhỏ nhất ở 3 ẩn đầu <code>(A, B, C, D) = (1, 1, 1, 10)</code>, trả về <code>(a, b, c, d) = (0, 1, 2, 12)</code> có tổng <code>0 + 1 + 2 + 12 = 15</code> và đạt khít cả ba cận dưới <code>0, 1, 2</code>!</li>
  <li>Nếu thử giảm tổng đề bài từ <code>15</code> xuống mức sàn tối thiểu <code>0 + 1 + 2 + 3 = 6</code> thì tổng mới là <code>6 − 2 = 4</code>, công thức cho <code>${binom('4 − 1', 3)} = ${binom(3, 3)} = 1</code> bộ duy nhất là <code>(0, 1, 2, 3)</code> (khớp 100%!).</li>
</ul>
<p>Vậy có tất cả <b>220 bộ</b> nghiệm thỏa mãn.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chuẩn hóa cả 4 ẩn về không âm ≥ 0 bằng phép "Phát trước định mức sàn"):</b> Thay vì đưa về chuẩn <code>≥ 1</code>, trong Tổ hợp hiện đại người ta thường đưa tất cả các ẩn về chuẩn <b>không âm (<code>≥ 0</code>)</b> bằng cách phát trước cho từng giỏ đúng số kẹo tối thiểu mà giỏ đó yêu cầu:</p>
<ul>
  <li>Giỏ A cần tối thiểu <code>0</code> viên, giỏ B cần <code>1</code> viên, giỏ C cần <code>2</code> viên, giỏ D cần <code>3</code> viên ⇒ tổng số kẹo phải trích ra phát định mức sàn trước là <code>0 + 1 + 2 + 3 = 6</code> (viên).</li>
  <li>Đặt số kẹo nhận thêm tự do của mỗi giỏ là <code>a' = a ≥ 0</code>, <code>b' = b − 1 ≥ 0</code>, <code>c' = c − 2 ≥ 0</code>, và <code>d' = d − 3 ≥ 0</code>.</li>
  <li>Tổng số kẹo tự do còn lại để chia tùy ý (cho phép nhận thêm <code>0</code> viên) là: <code>a' + b' + c' + d' = 15 − 6 = 9</code>.</li>
</ul>
<p><b>Bước 2 (Áp dụng công thức Sao và Vách cho 9 ngôi sao tự do trộn với 3 que vách ngăn):</b> Xếp <code>9</code> ngôi sao <code>★</code> cùng với <code>4 − 1 = 3</code> que vách ngăn <code>|</code> thành một dãy gồm <code>9 + 3 = 12</code> vị trí:</p>
<div class="math-block">a' + b' + c' + d' = 9 &nbsp;(a', b', c', d' ≥ 0) &nbsp;⇒&nbsp; N = ${binom('9 + 3', '3')} = ${binom(12, 3)} = ${frac('12 × 11 × 10', '3 × 2 × 1')} = 220</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả hai phép chuẩn hóa (đưa về <code>≥ 1</code> tổng <code>13</code>, hoặc đưa về <code>≥ 0</code> tổng <code>9</code>) đều hội tụ về đúng tổ hợp <code>${binom(12, 3)}</code> và khẳng định đáp số <b>220 bộ</b>.</p>`
  });

  upgradeDetailedV26('212-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>462 cách</b> chọn. Khi chọn <code>5</code> trạm Sáng trong <code>15</code> trạm thì còn lại <code>10</code> trạm Tắt; xếp <code>10</code> trạm Tắt thành một hàng tạo ra <code>9</code> khe ở giữa cộng <code>2</code> vị trí hai đầu bìa là <code>11</code> chỗ trống rời nhau, thả <code>5</code> trạm Sáng vào <code>11</code> chỗ đó có <code>C(11, 5) = 462</code> cách.`,
    answerCalcHtml: `Thả <code>5</code> trạm Sáng vào <code>(15 − 5) + 1 = 11</code> khe tạo bởi 10 trạm Tắt: <code>N = ${binom(11, 5)} = ${frac('11 × 10 × 9 × 8 × 7', '5 × 4 × 3 × 2 × 1')} =</code> <b>462 cách</b>.`,
    answerVerifyHtml: `Kiểm chứng công thức trên cỡ nhỏ: với <code>5</code> trạm chọn <code>3</code> cho <code>${binom(3, 3)} = 1</code> cách duy nhất <code>{1, 3, 5}</code>; với <code>6</code> trạm chọn <code>2</code> cho <code>${binom(5, 2)} = 10</code> cách.`,
    solutionHtml: `<p><b>Bước 1 (Đảo ngược trình tự tư duy: Xếp sẵn 10 trạm đèn Tắt làm vách ngăn tự nhiên):</b> Nếu ta cố chọn lần lượt từng trạm đèn Sáng trên dãy <code>1..15</code> thì số trạm bị cấm kề bên sẽ thay đổi rối rắm (chọn ở đầu dãy cấm 1 ô, chọn ở giữa dãy cấm 2 ô!). Thủ thuật Olympiad kinh điển là <b>xếp các trạm Tắt ra trước</b>:</p>
<ul>
  <li>Trong tổng số <code>15</code> trạm đèn, bật sáng <code>5</code> trạm nghĩa là luôn có đúng <code>15 − 5 = 10</code> trạm đèn Tắt (ký hiệu chữ <code>T</code>).</li>
  <li>Đặt <code>10</code> chữ <code>T</code> thành một hàng ngang và đánh dấu mọi vị trí trống <code>□</code> có thể chèn trạm Sáng vào (gồm các khe giữa hai chữ <code>T</code> và cả 2 đầu mút ngoài cùng): <code>□ T □ T □ T □ T □ T □ T □ T □ T □ T □ T □</code>.</li>
  <li>Đếm số ô trống <code>□</code>: giữa <code>10</code> chữ <code>T</code> có <code>10 − 1 = 9</code> khe nội bộ, cộng thêm <code>2</code> ô ở hai đầu trái – phải là đúng <code>9 + 2 = 11</code> ô trống <code>□</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mười trạm Tắt tạo ra đúng <code>11</code> ô trống <code>□</code> được ngăn cách đôi một bởi các chữ <code>T</code>.</p>
<p><b>Bước 2 (Chứng minh phép thả 5 trạm Sáng vào 11 ô trống tạo song ánh 1 – 1 với mọi cách chọn):</b> Chọn ra <code>5</code> ô trống <b>khác nhau</b> bất kỳ trong <code>11</code> ô trống <code>□</code>, đặt vào mỗi ô được chọn đúng <code>1</code> chữ <code>S</code> (trạm Sáng), thu hồi <code>6</code> ô <code>□</code> thừa rồi đánh số thứ tự cho cả dãy <code>10 + 5 = 15</code> chữ cái từ <code>1</code> đến <code>15</code>:</p>
<ul>
  <li>Giữa hai ô <code>□</code> bất kỳ luôn có ít nhất một chữ <code>T</code> đứng chắn nên hai chữ <code>S</code> <b>tuyệt đối không bao giờ nằm sát cạnh nhau</b>.</li>
  <li>Ngược lại, bất kỳ cách chọn <code>5</code> trạm Sáng không kề nhau nào khi xóa số thứ tự đi cũng tương ứng với đúng <code>5</code> ô <code>□</code> phân biệt trong sơ đồ <code>10</code> chữ <code>T</code>:</li>
</ul>
<div class="math-block">Số cách chọn = ${binom('15 − 5 + 1', '5')} = ${binom(11, 5)} = ${frac('11 × 10 × 9 × 8 × 7', '5 × 4 × 3 × 2 × 1')}</div>
<p>✅ <b>Chốt Bước 2:</b> Số cách chọn <code>5</code> trạm đèn không kề nhau trên dãy <code>15</code> trạm bằng tổ hợp <code>${binom(11, 5)}</code>.</p>
<p><b>Bước 3 (Rút gọn phân thức giai thừa từng cặp nhỏ để tính chính xác C(11, 5)):</b> Ta triệt tiêu từng thừa số ở mẫu <code>5 × 4 × 3 × 2 × 1</code> với tử số <code>11 × 10 × 9 × 8 × 7</code>:</p>
<ul>
  <li>Ghép <code>5 × 2 = 10</code> ở dưới mẫu rút gọn sạch với thừa số <code>10</code> ở trên tử.</li>
  <li>Lấy thừa số <code>4</code> ở mẫu chia vào <code>8</code> trên tử được <code>8 ÷ 4 = 2</code>.</li>
  <li>Lấy thừa số <code>3</code> ở mẫu chia vào <code>9</code> trên tử được <code>9 ÷ 3 = 3</code>.</li>
  <li>Nhân các thừa số nguyên còn lại trên tử: <code>11 × 3 × 2 × 7 = 11 × 42 = 462</code> (cách chọn).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Kỹ sư có tất cả <code>462</code> cách chọn 5 trạm đèn thỏa mãn.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng công thức tổng quát <code>${binom('n − k + 1', 'k')}</code> bằng các trường hợp nhỏ dễ đếm tay nhất:</p>
<ul>
  <li>Với <code>n = 5</code> trạm chọn <code>k = 3</code> trạm không kề nhau: công thức cho <code>${binom('5 − 3 + 1', 3)} = ${binom(3, 3)} = 1</code> cách, thực tế đúng là chỉ có duy nhất bộ <code>{1, 3, 5}</code>!</li>
  <li>Với <code>n = 6</code> trạm chọn <code>k = 2</code> trạm không kề nhau: tổng tự do <code>${binom(6, 2)} = 15</code> trừ <code>5</code> cặp kề nhau <code>(1,2)..(5,6)</code> còn <code>10</code> cách, khớp 100% với <code>${binom('6 − 2 + 1', 2)} = ${binom(5, 2)} = 10</code>!</li>
</ul>
<p>Vậy kỹ sư có tất cả <b>462 cách</b> chọn.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Biểu diễn khoảng cách giữa 5 trạm Sáng thành phương trình Chia kẹo Euler 6 ẩn):</b> Gọi vị trí của 5 trạm Sáng theo thứ tự tăng dần là <code>1 ≤ p<sub>1</sub> &lt; p<sub>2</sub> &lt; p<sub>3</sub> &lt; p<sub>4</sub> &lt; p<sub>5</sub> ≤ 15</code>. Chính <code>5</code> trạm Sáng này chia <code>10</code> trạm Tắt còn lại thành <code>6</code> khoảng ngăn cách:</p>
<ul>
  <li>Gọi <code>g<sub>0</sub></code> là số trạm Tắt đứng bên trái <code>p<sub>1</sub></code>, và <code>g<sub>5</sub></code> là số trạm Tắt đứng bên phải <code>p<sub>5</sub></code> ⇒ vì hai đầu đại lộ có thể có trạm Sáng ngay nên <code>g<sub>0</sub> ≥ 0</code> và <code>g<sub>5</sub> ≥ 0</code>.</li>
  <li>Gọi <code>g<sub>1</sub>, g<sub>2</sub>, g<sub>3</sub>, g<sub>4</sub></code> lần lượt là số trạm Tắt đứng kẹp giữa <code>(p<sub>1</sub>, p<sub>2</sub>)</code>, <code>(p<sub>2</sub>, p<sub>3</sub>)</code>, <code>(p<sub>3</sub>, p<sub>4</sub>)</code> và <code>(p<sub>4</sub>, p<sub>5</sub>)</code> ⇒ điều kiện <i>không có hai trạm Sáng kề nhau</i> tương đương với <code>g<sub>1</sub> ≥ 1, g<sub>2</sub> ≥ 1, g<sub>3</sub> ≥ 1, g<sub>4</sub> ≥ 1</code>!</li>
</ul>
<p><b>Bước 2 (Khử cận dưới ≥ 1 của 4 khoảng giữa và giải bằng công thức Sao – Vách):</b> Tổng số trạm Tắt ở cả 6 khoảng luôn bằng <code>15 − 5 = 10</code>. Phát trước <code>1</code> trạm Tắt bắt buộc vào mỗi khoảng trong <code>4</code> khoảng giữa (tốn <code>4</code> trạm), phần dư không âm còn lại là <code>10 − 4 = 6</code> chia vào <code>6</code> khoảng (<code>6</code> sao + <code>6 − 1 = 5</code> vách = <code>11</code> vị trí):</p>
<div class="math-block">g<sub>0</sub> + g<sub>1</sub> + g<sub>2</sub> + g<sub>3</sub> + g<sub>4</sub> + g<sub>5</sub> = 10 &nbsp;⇒&nbsp; N = ${binom('6 + 6 − 1', '6 − 1')} = ${binom(11, 5)} = 462 (cách)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể đổi chỉ số trực tiếp <code>q<sub>1</sub> = p<sub>1</sub>, q<sub>2</sub> = p<sub>2</sub> − 1, q<sub>3</sub> = p<sub>3</sub> − 2, q<sub>4</sub> = p<sub>4</sub> − 3, q<sub>5</sub> = p<sub>5</sub> − 4</code> để nén điều kiện cách nhau <code>≥ 2</code> thành bộ 5 số phân biệt tùy ý <code>1 ≤ q<sub>1</sub> &lt; q<sub>2</sub> &lt; q<sub>3</sub> &lt; q<sub>4</sub> &lt; q<sub>5</sub> ≤ 15 − 4 = 11</code>, cũng ra ngay <code>${binom(11, 5)} =</code> <b>462 cách</b>!</p>`
  });

  upgradeDetailedV26('212-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>68 cách</b> chia kẹo. Đổi sang biến độ thiếu <code>y<sub>i</sub> = 5 − x<sub>i</sub></code> có tổng bằng <code>6</code>; tổng nghiệm không âm tự do là <code>C(9, 3) = 84</code>, trừ đi <code>16</code> bộ vi phạm có biến từ <code>5</code> trở lên còn lại <code>84 − 16 = 68</code> cách.`,
    answerCalcHtml: `Đặt <code>y<sub>i</sub> = 5 − x<sub>i</sub></code> có tổng <code>20 − 14 = 6</code>: <code>N = ${binom(9, 3)} − (4 + 4 × 3) = 84 − 16 =</code> <b>68 cách</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng Bao hàm – Loại trừ trên tổng gốc <code>14</code>: <code>${binom(13, 3)} − 4 × ${binom(8, 3)} + 6 × 1 = 286 − 224 + 6 = 68</code> cách chia.`,
    solutionHtml: `<p><b>Bước 1 (Đổi biến sang "Số kẹo hụt dưới mức trần 5 viên" để hạ tổng từ 14 xuống 6):</b> Gọi số kẹo chia cho 4 bạn An, Bình, Chi, Dũng lần lượt là <code>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub></code> với tổng <code>x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 14</code> và chặn hai đầu <code>1 ≤ x<sub>i</sub> ≤ 5</code>. Vì tổng <code>14</code> nằm gần mức trần tối đa <code>4 × 5 = 20</code> hơn mức sàn <code>4 × 1 = 4</code>, ta đặt ẩn phụ đối xứng từ trần xuống: <code>y<sub>i</sub> = 5 − x<sub>i</sub></code>:</p>
<ul>
  <li>Khi <code>x<sub>i</sub></code> chạy qua các giá trị hợp lệ <code>{1, 2, 3, 4, 5}</code> thì <code>y<sub>i</sub> = 5 − x<sub>i</sub></code> chạy tương ứng <code>1 – 1</code> qua tập <code>{4, 3, 2, 1, 0}</code> (tức điều kiện mới là <code>0 ≤ y<sub>i</sub> ≤ 4</code>).</li>
  <li>Tổng mới của 4 biến độ hụt là: <code>y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub> + y<sub>4</sub> = (5 − x<sub>1</sub>) + (5 − x<sub>2</sub>) + (5 − x<sub>3</sub>) + (5 − x<sub>4</sub>) = 20 − 14 = 6</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Bài toán quy hoàn toàn về đếm số bộ nghiệm nguyên của <code>y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub> + y<sub>4</sub> = 6</code> với <code>0 ≤ y<sub>i</sub> ≤ 4</code>.</p>
<p><b>Bước 2 (Đếm tổng nghiệm không âm tự do và phân loại các bộ vi phạm vượt trần y<sub>i</sub> ≥ 5):</b> Nếu tạm bỏ điều kiện chặn trên <code>y<sub>i</sub> ≤ 4</code>, số bộ nghiệm nguyên không âm (<code>y<sub>i</sub> ≥ 0</code>) của phương trình tổng bằng <code>6</code> là <code>${binom('6 + 4 − 1', '4 − 1')} = ${binom(9, 3)}</code>. Một bộ không âm bị loại khi có ít nhất một biến <code>y<sub>i</sub> ≥ 5</code>:</p>
<ul>
  <li>Vì tổng của cả 4 biến không âm chỉ bằng <code>6</code>, <b>tuyệt đối không thể có 2 biến cùng <code>≥ 5</code></b> (bởi <code>5 + 5 = 10 &gt; 6</code>)! Đây là ưu điểm vượt trội giúp ta không bị chồng lấn khi trừ phần bù!</li>
</ul>
<div class="math-block">N<sub>hợp lệ</sub> = ${binom(9, 3)} − [ N<sub>(6, 0, 0, 0)</sub> + N<sub>(5, 1, 0, 0)</sub> ]</div>
<p>✅ <b>Chốt Bước 2:</b> Mọi bộ vi phạm chỉ có duy nhất một biến <code>≥ 5</code>, thuộc đúng hai dạng <code>(6, 0, 0, 0)</code> hoặc <code>(5, 1, 0, 0)</code>.</p>
<p><b>Bước 3 (Tính tường minh C(9, 3) và đếm sạch hai nhóm vi phạm để trừ phần bù):</b> Ta thực hiện tuần tự từng phép tính:</p>
<ul>
  <li><b>Tổng số bộ không âm tự do:</b> <code>${binom(9, 3)} = ${frac('9 × 8 × 7', '3 × 2 × 1')} = 3 × 4 × 7 = 84</code> (bộ).</li>
  <li><b>Nhóm vi phạm 1 — Dạng hoán vị của <code>(6, 0, 0, 0)</code>:</b> Chọn <code>1</code> trong <code>4</code> biến để nhận số <code>6</code> (ba biến kia bằng <code>0</code>) có đúng <code>4</code> bộ.</li>
  <li><b>Nhóm vi phạm 2 — Dạng hoán vị của <code>(5, 1, 0, 0)</code>:</b> Chọn <code>1</code> trong <code>4</code> biến nhận số <code>5</code> có <code>4</code> cách, rồi chọn <code>1</code> trong <code>3</code> biến còn lại nhận số <code>1</code> có <code>3</code> cách ⇒ có <code>4 × 3 = 12</code> bộ.</li>
  <li><b>Số cách chia kẹo hợp lệ:</b> Lấy tổng tự do trừ tổng hai nhóm vi phạm: <code>84 − (4 + 12) = 84 − 16 = 68</code> (cách chia).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Cô giáo có tất cả <code>68</code> cách chia kẹo thỏa mãn <code>1 ≤ x<sub>i</sub> ≤ 5</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta liệt kê trực tiếp toàn bộ <code>7</code> phân hoạch của <code>14</code> thành <code>4</code> số nguyên trong đoạn <code>[1..5]</code> để đối chứng độc lập:</p>
<ul>
  <li><code>(5,5,3,1)</code> có <code>12</code> hoán vị; <code>(5,5,2,2)</code> có <code>6</code>; <code>(5,4,4,1)</code> có <code>12</code>; <code>(5,4,3,2)</code> có <code>24</code>.</li>
  <li><code>(5,3,3,3)</code> có <code>4</code> hoán vị; <code>(4,4,4,2)</code> có <code>4</code>; <code>(4,4,3,3)</code> có <code>6</code>. Cộng đủ 7 nhóm: <code>12 + 6 + 12 + 24 + 4 + 4 + 6 = 68</code> cách (khớp 100%!).</li>
</ul>
<p>Vậy cô giáo có tất cả <b>68 cách</b> chia kẹo.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Áp dụng Nguyên lý Bao hàm – Loại trừ trực tiếp trên phương trình gốc tổng 14):</b> Xét phương trình gốc <code>x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 14</code> với điều kiện sàn <code>x<sub>i</sub> ≥ 1</code>. Đầu tiên, nếu chưa giới hạn trần <code>x<sub>i</sub> ≤ 5</code>, số cách đặt <code>3</code> vách ngăn vào <code>14 − 1 = 13</code> khe giữa 14 viên kẹo là <code>N<sub>0</sub> = ${binom(13, 3)} = ${frac('13 × 12 × 11', '6')} = 13 × 22 = 286</code> cách. Tiếp theo ta xét các biến cố vi phạm trần (nhận từ <code>6</code> viên trở lên):</p>
<ul>
  <li><b>Khi 1 bạn cụ thể vượt trần (ví dụ <code>x<sub>1</sub> ≥ 6</code>):</b> Phát trước cho bạn đó <code>5</code> viên kẹo, còn lại <code>14 − 5 = 9</code> viên chia cho 4 bạn (mỗi bạn <code>≥ 1</code>) có <code>${binom('9 − 1', 3)} = ${binom(8, 3)} = 56</code> cách. Nhân cho <code>4</code> bạn có <code>4 × 56 = 224</code> lượt trừ.</li>
  <li><b>Khi 2 bạn cùng lúc vượt trần (ví dụ <code>x<sub>1</sub> ≥ 6</code> và <code>x<sub>2</sub> ≥ 6</code>):</b> Các bộ như <code>(6, 6, 1, 1)</code> đã bị trừ lặp <code>2</code> lần ở trên nên phải được cộng bù lại! Có <code>${binom(4, 2)} = 6</code> cách chọn cặp 2 bạn; phát trước cho 2 bạn đó <code>5 + 5 = 10</code> viên thì còn đúng <code>14 − 10 = 4</code> viên chia cho 4 bạn (<code>≥ 1</code>), chỉ có <code>${binom('4 − 1', 3)} = ${binom(3, 3)} = 1</code> cách duy nhất!</li>
  <li>Không thể có 3 bạn cùng <code>≥ 6</code> vì <code>6 + 6 + 6 + 1 = 19 &gt; 14</code>.</li>
</ul>
<p><b>Bước 2 (Tổng hợp công thức cộng – trừ đan dấu Bao hàm – Loại trừ):</b> Thay các số hạng vừa tính vào công thức:</p>
<div class="math-block">N = ${binom(13, 3)} − ${binom(4, 1)} × ${binom(8, 3)} + ${binom(4, 2)} × ${binom(3, 3)} = 286 − 4 × 56 + 6 × 1 = 286 − 224 + 6 = 68</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Hai hướng giải từ hai đầu (đổi biến từ trần <code>84 − 16 = 68</code> và Bao hàm – Loại trừ từ sàn <code>286 − 224 + 6 = 68</code>) kiểm chứng chéo cho nhau không sai một đơn vị, khẳng định đáp số <b>68 cách</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 206 (L7 • CĐ 14): BẤT BIẾN TÔ MÀU & VÒNG HAMILTON
  // =========================================================================

  upgradeDetailedV26('206-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>Không</b> (hay <b>Không thể</b> lát kín). Tô màu bàn cờ <code>8 × 8</code> xen kẽ <code>32</code> Đen và <code>32</code> Trắng, hai góc đối diện luôn cùng màu nên <code>62</code> ô còn lại gồm <code>32</code> ô màu này và <code>30</code> ô màu kia, không thể lát bằng <code>31</code> Domino vốn phủ đúng <code>31</code> Đen và <code>31</code> Trắng.`,
    answerCalcHtml: `Mỗi Domino phủ <code>1</code> Đen + <code>1</code> Trắng nên <code>31</code> viên cần <code>(31, 31)</code>; bỏ 2 góc chéo cùng màu chỉ còn <code>(32, 30) ≠ (31, 31)</code> <code>⇒</code> <b>Không</b>.`,
    answerVerifyHtml: `Kiểm chứng chỉ số <code>(r + c)</code>: hai góc <code>(1,1)</code> và <code>(8,8)</code> có tổng <code>2</code> và <code>16</code> cùng chẵn; thử trên bàn cờ <code>2 × 2</code> bỏ 2 góc chéo cũng còn 2 ô rời nhau.`,
    solutionHtml: `<p><b>Bước 1 (Thiết lập bất biến tô màu bàn cờ vua 8 × 8 xen kẽ Đen – Trắng):</b> Để chứng minh một bài toán lát gạch là <i>bất khả thi</i>, ta không bao giờ thử xếp mò hàng triệu trường hợp mà tìm một <b>đại lượng bất biến</b>. Tô màu bàn cờ <code>8 × 8</code> (<code>64</code> ô) xen kẽ hai màu Đen và Trắng sao cho hai ô chung cạnh luôn khác màu nhau:</p>
<ul>
  <li>Đánh số hàng <code>r</code> từ <code>1</code> đến <code>8</code> và cột <code>c</code> từ <code>1</code> đến <code>8</code>: quy ước mọi ô có tổng <code>r + c</code> là <b>số chẵn</b> mang màu <b>Đen</b>, mọi ô có tổng <code>r + c</code> là <b>số lẻ</b> mang màu <b>Trắng</b>.</li>
  <li>Mỗi hàng ngang <code>8</code> ô có đúng <code>4</code> ô Đen và <code>4</code> ô Trắng, nên bàn cờ nguyên vẹn ban đầu có đúng <code>8 × 4 = 32</code> ô Đen và <code>8 × 4 = 32</code> ô Trắng.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Bàn cờ <code>8 × 8</code> ban đầu có <code>32</code> ô Đen (<code>r + c</code> chẵn) và <code>32</code> ô Trắng (<code>r + c</code> lẻ).</p>
<p><b>Bước 2 (Chứng minh 2 ô ở hai góc đối diện theo đường chéo luôn cùng một màu):</b> Xét cả hai trường hợp cắt bỏ một cặp góc đối diện theo đường chéo chính hoặc đường chéo phụ của bàn cờ:</p>
<ul>
  <li><b>Trường hợp cắt cặp góc <code>(1, 1)</code> và <code>(8, 8)</code>:</b> Tổng tọa độ là <code>1 + 1 = 2</code> (chẵn) và <code>8 + 8 = 16</code> (chẵn) ⇒ cả <code>2</code> ô bị cắt bỏ đều là <b>ô Đen</b>! Khi đó <code>62</code> ô còn lại gồm <code>30</code> ô Đen và <code>32</code> ô Trắng.</li>
  <li><b>Trường hợp cắt cặp góc <code>(1, 8)</code> và <code>(8, 1)</code>:</b> Tổng tọa độ là <code>1 + 8 = 9</code> (lẻ) và <code>8 + 1 = 9</code> (lẻ) ⇒ cả <code>2</code> ô bị cắt bỏ đều là <b>ô Trắng</b>! Khi đó <code>62</code> ô còn lại gồm <code>32</code> ô Đen và <code>30</code> ô Trắng.</li>
</ul>
<div class="math-block">Số ô (Đen, Trắng) còn lại = (30, 32) hoặc (32, 30) &nbsp;≠&nbsp; 31 Domino yêu cầu = (31, 31)</div>
<p>✅ <b>Chốt Bước 2:</b> Phần bàn cờ <code>62</code> ô còn lại luôn bị lệch số lượng giữa hai màu: <code>32</code> ô màu này và <code>30</code> ô màu kia.</p>
<p><b>Bước 3 (Đối chiếu với cấu trúc của 31 viên gạch Domino 2 × 1 để rút ra mâu thuẫn):</b> Ta phân tích tính chất bất biến của mỗi viên gạch Domino kích thước <code>2 × 1</code>:</p>
<ul>
  <li>Dù đặt nằm ngang hay dựng đứng, một viên Domino <code>2 × 1</code> luôn đè khít lên hai ô vuông kề cạnh nhau (một ô có <code>r + c</code> chẵn và một ô có <code>r + c</code> lẻ), tức luôn phủ đúng <b><code>1</code> ô Đen và <code>1</code> ô Trắng</b>.</li>
  <li>Giả sử phản chứng rằng có thể dùng <code>31</code> viên Domino lát kín <code>62</code> ô còn lại (không viên nào chồng lên nhau và không thò ra ngoài). Khi đó tổng số ô Đen bị phủ phải là <code>31 × 1 = 31</code> ô và tổng số ô Trắng bị phủ cũng phải là <code>31 × 1 = 31</code> ô!</li>
  <li>Thế nhưng <code>31 ≠ 30</code> và <code>31 ≠ 32</code> — mâu thuẫn trực tiếp!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Giả sử lát được dẫn tới điều vô lý <code>31 = 32</code>, chứng tỏ tuyệt đối không tồn tại cách lát nào.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên mô hình thu nhỏ cùng tính chất là bàn cờ <code>2 × 2</code> cắt bỏ hai góc đối diện <code>(1, 1)</code> và <code>(2, 2)</code>:</p>
<ul>
  <li>Hai ô còn lại là <code>(1, 2)</code> và <code>(2, 1)</code> chỉ chạm nhau ở một điểm đỉnh chéo chứ không chung cạnh nào, nên <code>1</code> viên Domino <code>2 × 1</code> hiển nhiên không thể lát được!</li>
</ul>
<p>Vậy câu trả lời chính xác là <b>Không</b> (nhập <b>Không</b> hoặc <code>khong</code>).</p>`,
    sol1Html: `<p><b>Bước 1 (Mã hóa bàn cờ bằng bảng số nhị phân 0 – 1 theo số dư của r + c khi chia cho 2):</b> Dưới góc nhìn Tin học, thay vì dùng hộp bút tô màu, ta đánh số hàng <code>r ∈ {0, 1, ..., 7}</code>, cột <code>c ∈ {0, 1, ..., 7}</code> và ghi vào mỗi ô vuông giá trị số học <code>f(r, c)</code> bằng số dư của <code>(r + c)</code> khi chia cho <code>2</code> (chẵn ghi <code>0</code>, lẻ ghi <code>1</code>):</p>
<ul>
  <li>Trên bàn cờ <code>8 × 8</code> nguyên vẹn, mỗi hàng có bốn số <code>0</code> và bốn số <code>1</code>, nên tổng tất cả các số ghi trên <code>64</code> ô của bàn cờ là <code>T<sub>64</sub> = 8 × 4 × 1 = 32</code>.</li>
  <li>Mỗi viên Domino <code>2 × 1</code> phủ hai ô kề cạnh có tổng chỉ số hơn kém nhau <code>1</code> đơn vị, nên luôn phủ một ô ghi số <code>0</code> và một ô ghi số <code>1</code> ⇒ tổng hai số nằm dưới mỗi viên Domino luôn bất biến bằng <code>0 + 1 = 1</code>!</li>
</ul>
<p><b>Bước 2 (So sánh tổng số học của 31 viên Domino với tổng số học còn lại trên bàn cờ):</b> Nếu <code>31</code> viên Domino lát kín phần còn lại của bàn cờ thì tổng các số nằm dưới <code>31</code> viên gạch bắt buộc phải bằng <code>31 × 1 = 31</code>. Trong khi đó khi khoét hai góc đối diện:</p>
<div class="math-block">Khoét (0,0) &amp; (7,7): T<sub>còn</sub> = 32 − 0 − 0 = 32 ≠ 31 &nbsp;|&nbsp; Khoét (0,7) &amp; (7,0): T<sub>còn</sub> = 32 − 1 − 1 = 30 ≠ 31</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Vì ở cả hai đường chéo, tổng các số trên <code>62</code> ô còn lại đều là <b>số chẵn</b> (<code>32</code> hoặc <code>30</code>) không thể bằng số lẻ <code>31</code>, ta khẳng định chắc chắn 100% đáp số là <b>Không</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Dựng Đường đi khép kín Hamilton qua 64 ô để hiểu sâu Định lý Gomory):</b> Nhiều bạn học sinh giỏi đặt câu hỏi sâu hơn: <i>"Nếu cắt bỏ 2 ô khác màu bất kỳ thì có lát được không?"</i>. Câu trả lời là <b>luôn luôn lát được 100%</b> (Định lý Gomory), và chính chứng minh này càng làm nổi bật vì sao 2 góc đối diện thất bại!</p>
<ul>
  <li>Trên bàn cờ <code>8 × 8</code> (có chẵn ô), ta dễ dàng vẽ được một vòng dây khép kín đi qua tất cả <code>64</code> ô, mỗi ô đúng <code>1</code> lần theo bước sang ô kề cạnh (giống trò chơi Rắn săn mồi khép đuôi).</li>
  <li>Dọc theo vòng dây <code>64</code> ô đó, màu các ô xen kẽ nghiêm ngặt: <code>Đen – Trắng – Đen – Trắng – ...</code>.</li>
</ul>
<p><b>Bước 2 (So sánh phép cắt vòng dây khi bỏ 2 ô khác màu với khi bỏ 2 góc đối diện cùng màu):</b> Quan sát số lượng ô trên các đoạn dây còn lại sau khi cắt bỏ <code>2</code> ô:</p>
<div class="math-block">Bỏ 1 Đen + 1 Trắng ⇒ 2 đoạn dây đều Chẵn ô (Lát kín!) &nbsp;|&nbsp; Bỏ 2 góc cùng màu ⇒ Hiệu |Đen − Trắng| = 2 ≠ 0 (Vô nghiệm!)</div>
<ul>
  <li>Khi bỏ <code>1</code> Đen + <code>1</code> Trắng, mỗi đoạn dây còn lại bắt đầu ở một màu và kết thúc ở màu kia nên có chẵn ô, cứ đặt Domino nối đuôi dọc theo dây là kín!</li>
  <li>Ngược lại, hai góc đối diện mang <b>cùng một màu</b> làm độ chênh lệch <code>|N<sub>Đen</sub> − N<sub>Trắng</sub>| = |32 − 30| = 2</code>, trong khi mỗi Domino đóng góp độ chênh <code>1 − 1 = 0</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đặt định lý chiều thuận cạnh định lý chiều nghịch giúp ta nắm trọn bản chất Toán rời rạc của bài toán Domino và chốt đáp số <b>Không</b>.</p>`
  });

  upgradeDetailedV26('206-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>Không</b> (hay <b>Không thể</b> lát kín). Tô 3 màu cho bàn cờ <code>8 × 8</code> theo số dư của <code>(r + c)</code> chia <code>3</code> được số ô <code>(21, 22, 21)</code>; bỏ góc <code>(0, 0)</code> thuộc Màu 0 còn lại <code>(20, 22, 21)</code>, lệch với mức <code>(21, 21, 21)</code> của <code>21</code> viên gạch <code>3 × 1</code>.`,
    answerCalcHtml: `Tô màu theo số dư <code>(r + c)</code> chia <code>3</code>: 64 ô có <code>(21, 22, 21)</code>; bỏ ô <code>(0,0)</code> còn <code>(20, 22, 21) ≠ (21, 21, 21)</code> <code>⇒</code> <b>Không</b>.`,
    answerVerifyHtml: `Kiểm chứng tô 3 màu theo Cột dọc (Đỏ <code>24</code>, Vàng <code>24</code>, Xanh <code>16</code>): bỏ góc Cột 1 còn <code>(23, 24, 16)</code> có số dư khi chia 3 lệch nhau là <code>(2, 0, 1)</code>.`,
    solutionHtml: `<p><b>Bước 1 (Thiết kế phép tô 3 màu đường chéo phù hợp với viên gạch thẳng 3 × 1):</b> Ở Đề 1 viên Domino dài <code>2</code> ô nên ta tô <code>2</code> màu; sang Đề 2 viên gạch thẳng Tromino có kích thước <code>3 × 1</code> (dài <code>3</code> ô) và số ô còn lại là <code>64 − 1 = 63</code> chia hết cho <code>3</code>, nên tô 2 màu Đen – Trắng thông thường không còn đủ mạnh! Ta nâng cấp lên <b>phép tô 3 màu theo số dư chia cho 3</b>:</p>
<ul>
  <li>Đánh số hàng từ dưới lên <code>r ∈ {0, 1, ..., 7}</code> và cột từ trái sang phải <code>c ∈ {0, 1, ..., 7}</code> (ô góc dưới-trái bị cắt là <code>(0, 0)</code>).</li>
  <li>Lấy tổng chỉ số <code>r + c</code> chia cho <code>3</code>: nếu dư <code>0</code> tô <b>Màu 0</b>; nếu dư <code>1</code> tô <b>Màu 1</b>; nếu dư <code>2</code> tô <b>Màu 2</b>.</li>
  <li>Mỗi viên gạch thẳng <code>3 × 1</code> (dù đặt ngang hay đặt dọc) luôn đè lên <code>3</code> ô có tổng <code>r + c</code> là <b>3 số nguyên liên tiếp</b>, nên chắc chắn luôn che đúng <code>1</code> ô Màu 0 + <code>1</code> ô Màu 1 + <code>1</code> ô Màu 2!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Nếu <code>21</code> viên gạch <code>3 × 1</code> lát kín <code>63</code> ô còn lại thì trên bàn cờ bắt buộc phải có đúng <code>21</code> ô Màu 0, <code>21</code> ô Màu 1 và <code>21</code> ô Màu 2.</p>
<p><b>Bước 2 (Đếm chính xác số lượng ô của từng màu trên bàn cờ 8 × 8 nguyên vẹn):</b> Trong tập <code>8</code> chỉ số <code>{0, 1, 2, 3, 4, 5, 6, 7}</code>, khi chia cho <code>3</code> ta phân thành ba nhóm: Nhóm dư 0 là <code>{0, 3, 6}</code> (có <code>3</code> số); Nhóm dư 1 là <code>{1, 4, 7}</code> (có <code>3</code> số); Nhóm dư 2 là <code>{2, 5}</code> (có <code>2</code> số). Kết hợp số dư của hàng <code>r</code> và cột <code>c</code>:</p>
<div class="math-block">Bàn cờ 64 ô: (Màu 0, Màu 1, Màu 2) = (21, 22, 21) &nbsp;⇒&nbsp; Khoét (0, 0) còn: (20, 22, 21) ≠ (21, 21, 21)</div>
<p>✅ <b>Chốt Bước 2:</b> Phép đếm tổ hợp số dư cho bộ số lượng ba màu trên 64 ô là <code>(21, 22, 21)</code>.</p>
<p><b>Bước 3 (Kiểm tra chi tiết từng phép nhân cộng và chỉ ra mâu thuẫn khi khoét góc (0, 0)):</b> Ta tính tường minh số ô của từng màu để đảm bảo chính xác 100%:</p>
<ul>
  <li><b>Số ô Màu 0 (tổng dư chia hết cho 3, gồm các cặp dư <code>0+0, 1+2, 2+1</code>):</b> <code>3 × 3 + 3 × 2 + 2 × 3 = 9 + 6 + 6 = 21</code> (ô).</li>
  <li><b>Số ô Màu 1 (tổng dư chia 3 dư 1, gồm các cặp dư <code>0+1, 1+0, 2+2</code>):</b> <code>3 × 3 + 3 × 3 + 2 × 2 = 9 + 9 + 4 = 22</code> (ô).</li>
  <li><b>Số ô Màu 2 (tổng dư chia 3 dư 2, gồm các cặp dư <code>0+2, 2+0, 1+1</code>):</b> <code>3 × 2 + 2 × 3 + 3 × 3 = 6 + 6 + 9 = 21</code> (ô). (Kiểm tra tổng: <code>21 + 22 + 21 = 64</code> ô).</li>
  <li><b>Trừ đi ô góc <code>(0, 0)</code> bị cắt bỏ:</b> Vì <code>0 + 0 = 0</code> chia <code>3</code> dư <code>0</code> nên ô <code>(0, 0)</code> thuộc <b>Màu 0</b>! Cắt nó đi làm <code>63</code> ô còn lại có <code>20</code> ô Màu 0, <code>22</code> ô Màu 1 và <code>21</code> ô Màu 2 — lệch hẳn so với yêu cầu <code>(21, 21, 21)</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Bàn cờ khuyết góc <code>(0, 0)</code> thiếu <code>1</code> ô Màu 0 và thừa <code>1</code> ô Màu 1 nên tuyệt đối không thể lát kín bằng gạch <code>3 × 1</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Nhìn vào bộ <code>(21, 22, 21)</code> ta còn khám phá thêm điều thú vị: muốn lát được bằng gạch <code>3 × 1</code> thì ô bị khoét <b>bắt buộc phải thuộc Màu 1</b> (như ô <code>(2, 2)</code> có <code>2 + 2 = 4</code> chia 3 dư 1), chứ khoét bất kỳ góc nào trong 4 góc của bàn cờ <code>8 × 8</code> đều thất bại:</p>
<ul>
  <li>Bốn góc <code>(0,0), (0,7), (7,0), (7,7)</code> có tổng chỉ số là <code>0, 7, 7, 14</code> (chia 3 dư <code>0, 1, 1, 2</code>; nếu xoay bàn cờ đặt góc bị khoét về <code>(0,0)</code> thì phép tô <code>r + c</code> luôn báo góc đó là Màu 0!).</li>
</ul>
<p>Vậy câu trả lời chắc chắn là <b>Không</b> (nhập <b>Không</b> hoặc <code>khong</code>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Tô 3 màu sọc dọc theo từng Cột — Nhẩm trong 10 giây không cần cộng hàng với cột):</b> Một biến thể tô màu cực thông minh khác là sơn mỗi cột dọc một màu lặp theo chu kỳ 3 cột: các Cột <code>1, 4, 7</code> sơn màu <b>Đỏ</b>; các Cột <code>2, 5, 8</code> sơn màu <b>Vàng</b>; các Cột <code>3, 6</code> sơn màu <b>Xanh</b>:</p>
<ul>
  <li>Trước khi cắt góc, bàn cờ <code>8 × 8</code> có: <code>3 × 8 = 24</code> ô Đỏ, <code>3 × 8 = 24</code> ô Vàng, và <code>2 × 8 = 16</code> ô Xanh.</li>
  <li>Ô góc dưới-trái nằm ở Cột 1 (màu Đỏ), nên sau khi cắt bỏ ô này, <code>63</code> ô còn lại gồm: <code>23</code> ô Đỏ, <code>24</code> ô Vàng và <code>16</code> ô Xanh.</li>
</ul>
<p><b>Bước 2 (Chứng minh bất biến số dư chia 3 của hiệu số ô giữa các màu):</b> Xét tác động của mỗi viên gạch thẳng <code>3 × 1</code> lên bộ ba số lượng <code>(Đỏ, Vàng, Xanh)</code> khi ta bóc dần từng viên gạch ra khỏi bàn cờ:</p>
<ul>
  <li>Nếu viên gạch <code>3 × 1</code> đặt <b>nằm ngang</b>: nó băng qua 3 cột liên tiếp nên luôn phủ đúng <code>1 Đỏ + 1 Vàng + 1 Xanh</code> (cả ba màu cùng giảm <code>1</code>, hiệu số ô giữa hai màu bất kỳ giữ nguyên!).</li>
  <li>Nếu viên gạch <code>3 × 1</code> đặt <b>dựng đứng</b>: cả 3 ô của nó nằm chung trong 1 cột nên giảm <code>3</code> ô của cùng một màu (không làm thay đổi số dư khi chia cho <code>3</code> của mỗi màu!).</li>
</ul>
<div class="math-block">Muốn lát kín về (0, 0, 0) thì Đỏ, Vàng, Xanh phải cùng số dư khi chia cho 3, nhưng (23, 24, 16) chia 3 dư (2, 0, 1)!</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Ba số dư <code>2, 0, 1</code> đôi một khác hẳn nhau chứng tỏ dù đặt bao nhiêu viên ngang hay dọc cũng không bao giờ đưa cả ba màu về <code>(0, 0, 0)</code> được! Đáp số: <b>Không</b>.</p>`
  });

  upgradeDetailedV26('206-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>11</b>. Toàn bộ <code>27</code> bội số của <code>3</code> từ <code>1</code> đến <code>81</code> phải nằm trong vùng giao <code>r × c</code> ô của <code>r</code> hàng và <code>c</code> cột chia hết cho <code>3</code>; vì <code>r + c ≤ 10</code> cho tích tối đa <code>25 &lt; 27</code>, tổng nhỏ nhất là <code>5 + 6 = 11</code>.`,
    answerCalcHtml: `Gom <code>27</code> bội của <code>3</code> vào vùng giao <code>r × c ≥ 27</code>: vì <code>5 × 5 = 25 &lt; 27</code> còn <code>5 × 6 = 30 ≥ 27</code> nên <code>(r + c)<sub>min</sub> = 5 + 6 =</code> <b>11</b>.`,
    answerVerifyHtml: `Kiểm chứng trên bảng <code>9 × 9</code>: xếp <code>27</code> bội của 3 vào khung góc trên-trái <code>5 × 6</code> (kín <code>24</code> ô của 4 hàng đầu và 3 ô đầu hàng 5) cho đúng <code>5</code> hàng, <code>6</code> cột.`,
    solutionHtml: `<p><b>Bước 1 (Đếm số lượng bội số của 3 trong các số từ 1 đến 81 và điều kiện chia hết của tích):</b> Trong dãy <code>81</code> số nguyên dương liên tiếp <code>1, 2, 3, ..., 81</code> được điền vào bảng <code>9 × 9</code>:</p>
<ul>
  <li>Các số chia hết cho <code>3</code> là <code>3 × 1, 3 × 2, ..., 3 × 27</code> ⇒ có đúng <code>81 ÷ 3 = 27</code> bội số của <code>3</code> (còn lại <code>81 − 27 = 54</code> số không chia hết cho <code>3</code>).</li>
  <li>Vì <code>3</code> là một <b>số nguyên tố</b>, tích của 9 số trên một hàng (hoặc một cột) chia hết cho <code>3</code> khi và chỉ khi trên hàng (hoặc cột) đó có chứa <b>ít nhất một</b> trong <code>27</code> bội số của <code>3</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Muốn giảm tối đa số hàng và cột có tích chia hết cho <code>3</code>, ta phải gom toàn bộ <code>27</code> bội số của <code>3</code> vào ít hàng và ít cột nhất có thể.</p>
<p><b>Bước 2 (Thiết lập bất đẳng thức diện tích vùng giao r × c ≥ 27):</b> Giả sử trong một cách điền bảng hợp lệ, có đúng <code>r</code> hàng và <code>c</code> cột có tích chia hết cho <code>3</code> (với <code>1 ≤ r, c ≤ 9</code>):</p>
<ul>
  <li>Các hàng còn lại (<code>9 − r</code> hàng) và các cột còn lại (<code>9 − c</code> cột) không chứa bất kỳ bội số nào của <code>3</code>.</li>
  <li>Do đó, mỗi số trong cả <code>27</code> bội số của <code>3</code> bắt buộc phải nằm ở một ô vừa thuộc một trong <code>r</code> hàng đó, vừa thuộc một trong <code>c</code> cột đó! Số ô giao nhau của <code>r</code> hàng và <code>c</code> cột đúng bằng <code>r × c</code> ô (mỗi ô chỉ chứa <code>1</code> số):</li>
</ul>
<div class="math-block">r × c ≥ 27 &nbsp;&nbsp;(với 1 ≤ r, c ≤ 9) &nbsp;⇒&nbsp; (r + c)<sub>min</sub> = 5 + 6 = 11</div>
<p>✅ <b>Chốt Bước 2:</b> Hai số nguyên dương <code>r, c ≤ 9</code> phải thỏa mãn điều kiện cần <code>r × c ≥ 27</code>.</p>
<p><b>Bước 3 (Chứng minh chặt chẽ cận dưới r + c ≥ 11 bằng cực đại tích khi tổng cố định):</b> Ta kiểm tra xem tổng <code>r + c</code> có thể bằng <code>10</code> hoặc nhỏ hơn hay không:</p>
<ul>
  <li><b>Giả sử <code>r + c ≤ 10</code>:</b> Khi tổng không quá <code>10</code>, tích <code>r × c</code> lớn nhất đạt được khi hai số càng gần nhau càng tốt trên tổng <code>10</code>. Liệt kê mọi cặp tổng <code>10</code>: <code>1 × 9 = 9</code>, <code>2 × 8 = 16</code>, <code>3 × 7 = 21</code>, <code>4 × 6 = 24</code>, và lớn nhất là <code>5 × 5 = 25</code>.</li>
  <li>Vì ngay cả tích lớn nhất <code>25</code> vẫn nhỏ hơn <code>27</code> (<code>25 &lt; 27</code>, thiếu ít nhất <code>2</code> ô để nhét hết 27 bội của 3!), nên <code>r + c ≤ 10</code> hoàn toàn bất khả thi!</li>
  <li><b>Xét <code>r + c = 11</code>:</b> Chọn <code>r = 5</code> hàng và <code>c = 6</code> cột (đều <code>≤ 9</code>), ta có <code>r × c = 5 × 6 = 30 ≥ 27</code> (đủ sức chứa trọn 27 bội của 3!).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng số hàng và cột có tích chia hết cho <code>3</code> luôn thỏa mãn <code>r + c ≥ 11</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc bằng cách dựng bảng 9 × 9 cụ thể đạt đúng 11 &amp; Kết luận):</b> Trong bài toán cực trị tổ hợp, ta bắt buộc chỉ ra một cách điền thật sự đạt <code>r = 5, c = 6</code>:</p>
<ul>
  <li>Trong khung chữ nhật góc trên-trái gồm <code>5</code> hàng đầu × <code>6</code> cột đầu (<code>30</code> ô): điền <code>24</code> bội đầu của <code>3</code> phủ kín <code>4</code> hàng đầu × <code>6</code> cột đầu (<code>4 × 6 = 24</code> ô), rồi điền nốt <code>3</code> bội cuối (<code>75, 78, 81</code>) vào các ô <code>(5, 1), (5, 2), (5, 3)</code> của hàng 5.</li>
  <li>Điền <code>54</code> số không chia hết cho <code>3</code> vào <code>54</code> ô còn lại của bảng <code>9 × 9</code>. Khi đó cả <code>5</code> hàng đầu và <code>6</code> cột đầu đều chứa ít nhất 1 bội của 3 (tích chia hết cho 3), còn <code>4</code> hàng cuối và <code>3</code> cột cuối toàn số không chia hết cho 3 (tích không chia hết cho 3)!</li>
</ul>
<p>Vậy giá trị nhỏ nhất cần tìm là <b>11</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chứng minh bất đẳng thức (r + c)<sup>2</sup> ≥ 4rc bằng hằng đẳng thức bình phương):</b> Không cần liệt kê thử từng cặp số có tổng bằng <code>10</code>, ta có thể tìm chặn dưới của tổng <code>r + c</code> từ điều kiện tích <code>r × c ≥ 27</code> bằng một hằng đẳng thức đại số quen thuộc:</p>
<ul>
  <li>Khai triển bình phương của tổng và hiệu: <code>(r + c)<sup>2</sup> = r<sup>2</sup> + 2rc + c<sup>2</sup></code> và <code>(r − c)<sup>2</sup> = r<sup>2</sup> − 2rc + c<sup>2</sup></code>.</li>
  <li>Trừ hai đẳng thức trên rồi chuyển vế, ta luôn có đồng nhất thức: <code>(r + c)<sup>2</sup> = (r − c)<sup>2</sup> + 4rc</code>.</li>
  <li>Vì bình phương của mọi số thực luôn không âm (<code>(r − c)<sup>2</sup> ≥ 0</code>) và vùng giao phải chứa đủ 27 bội số của 3 (<code>rc ≥ 27</code>), ta đánh giá được ngay bình phương của tổng:</li>
</ul>
<p><b>Bước 2 (So sánh với các số chính phương gần 108 nhất để tìm số nguyên (r + c)<sub>min</sub>):</b> Thay <code>rc ≥ 27</code> vào bất đẳng thức vừa thiết lập:</p>
<div class="math-block">(r + c)<sup>2</sup> = (r − c)<sup>2</sup> + 4rc ≥ 0 + 4 × 27 = 108 &nbsp;⇒&nbsp; r + c ≥ 11 &nbsp;(vì 10<sup>2</sup> = 100 &lt; 108 &lt; 121 = 11<sup>2</sup>)</div>
<ul>
  <li>Do <code>r + c</code> là số nguyên dương và <code>10<sup>2</sup> = 100 &lt; 108</code> nên <code>r + c</code> không thể nhỏ hơn hoặc bằng <code>10</code>; số nguyên dương nhỏ nhất có bình phương <code>≥ 108</code> là <code>11</code> (<code>11<sup>2</sup> = 121 ≥ 108</code>).</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Đẳng thức <code>(r + c)<sup>2</sup> = (r − c)<sup>2</sup> + 4rc</code> cũng chỉ luôn cách chọn dấu bằng tối ưu: muốn <code>r + c = 11</code> đạt tích <code>rc</code> lớn nhất thì hiệu <code>|r − c|</code> phải nhỏ nhất (bằng <code>1</code>), tức <code>{r, c} = {5, 6}</code> cho <code>5 × 6 = 30 ≥ 27</code>. Đáp số chính xác là <b>11</b>.</p>`
  });

  upgradeDetailedV26('206-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>Không</b> (hay <b>Không thể</b> tồn tại). Mỗi bước nhảy chữ L của quân Mã trên bàn cờ <code>5 × 5</code> luôn đổi màu ô đứng; xuất phát từ ô Đen <code>(1, 1)</code> sau <code>25</code> bước lẻ quân Mã bắt buộc đáp xuống một ô Trắng nên không thể quay về ô Đen <code>(1, 1)</code>.`,
    answerCalcHtml: `Xuất phát tại <code>(1, 1)</code> có tổng tọa độ <code>1 + 1 = 2</code> (chẵn), mỗi bước nhảy Mã đổi tính chẵn lẻ nên sau <code>25</code> bước lẻ tổng tọa độ là số lẻ <code>≠ 2</code> <code>⇒</code> <b>Không</b>.`,
    answerVerifyHtml: `Kiểm chứng đếm màu trên bàn cờ <code>5 × 5</code>: có <code>13</code> ô Đen và <code>12</code> ô Trắng; mọi chu trình đổi màu khép kín bắt buộc có số ô Đen bằng số ô Trắng, mà <code>13 ≠ 12</code> nên vô nghiệm.`,
    solutionHtml: `<p><b>Bước 1 (Chứng minh định luật bất biến "Mỗi nước nhảy chữ L của quân Mã luôn đổi màu ô"):</b> Đánh số các hàng và các cột của bàn cờ <code>5 × 5</code> từ <code>1</code> đến <code>5</code>, rồi tô màu xen kẽ Đen – Trắng theo tính chẵn lẻ của tổng tọa độ <code>S = r + c</code> (tổng chẵn tô màu <b>Đen</b>, tổng lẻ tô màu <b>Trắng</b>; ô xuất phát <code>(1, 1)</code> có <code>1 + 1 = 2</code> chẵn nên là <b>ô Đen</b>):</p>
<ul>
  <li>Trong một nước nhảy chữ L hợp lệ bất kỳ của quân Mã từ <code>(r, c)</code> tới <code>(r', c')</code>, một tọa độ thay đổi <code>±2</code> đơn vị (là số <b>chẵn</b>) và tọa độ kia thay đổi <code>±1</code> đơn vị (là số <b>lẻ</b>).</li>
  <li>Cộng hai độ biến thiên lại: tổng tọa độ mới <code>S' = r' + c'</code> thay đổi một lượng bằng <code>(±2) + (±1) ∈ {−3, −1, +1, +3}</code> — luôn luôn là một <b>số lẻ</b>!</li>
  <li>Vì <code>Chẵn + Lẻ = Lẻ</code> và <code>Lẻ + Lẻ = Chẵn</code>, sau mỗi một bước nhảy, quân Mã <b>bắt buộc phải chuyển sang ô khác màu</b> với ô vừa đứng!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Quân Mã xuất phát ở ô Đen <code>(1, 1)</code> sẽ đi theo chuỗi màu bắt buộc: <code>Đen → Trắng → Đen → Trắng → ...</code>.</p>
<p><b>Bước 2 (Xác định quy luật màu sắc của ô quân Mã đứng sau k bước nhảy):</b> Từ chuỗi luân phiên màu ở Bước 1, ta quy nạp ngay màu của ô sau <code>k</code> bước nhảy tính từ ô Đen <code>(1, 1)</code>:</p>
<div class="math-block">k chẵn (k = 2, 4, ..., 24) ⇒ Đứng ở Ô Đen &nbsp;|&nbsp; k lẻ (k = 1, 3, ..., 25) ⇒ Đứng ở Ô Trắng</div>
<p>✅ <b>Chốt Bước 2:</b> Sau mọi số lẻ bước nhảy, quân Mã luôn nằm trên một ô màu Trắng.</p>
<p><b>Bước 3 (Kiểm tra điều kiện khép kín hành trình tại bước nhảy thứ 25 để suy ra mâu thuẫn):</b> Giả sử phản chứng rằng tồn tại một hành trình đi tuần khép kín qua đủ <code>25</code> ô của bàn cờ <code>5 × 5</code>:</p>
<ul>
  <li>Đếm chính xác số bước nhảy: ô thứ nhất là <code>(1, 1)</code>; để đi qua hết <code>24</code> ô còn lại (mỗi ô đúng 1 lần) cần thực hiện <code>24</code> bước nhảy đầu tiên; sau đó từ ô thứ <code>25</code> phải nhảy thêm <b>bước thứ <code>25</code></b> để quay trở về ô xuất phát <code>(1, 1)</code>.</li>
  <li>Theo kết quả Bước 2, vì <code>k = 25</code> là một <b>số lẻ</b>, kết thúc bước nhảy thứ <code>25</code> quân Mã bắt buộc đáp xuống một <b>ô màu Trắng</b>!</li>
  <li>Thế nhưng đích đến của bước thứ <code>25</code> lại là ô xuất phát <code>(1, 1)</code> vốn là <b>ô màu Đen</b> — một ô không thể vừa Trắng vừa Đen (mâu thuẫn!).</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Không tồn tại bất kỳ chu trình khép kín độ dài <code>25</code> nào của quân Mã trên bàn cờ <code>5 × 5</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Nguyên lý này thậm chí còn khẳng định một kết quả mạnh hơn nữa cho mọi bàn cờ kích thước <code> lẻ × lẻ</code>:</p>
<ul>
  <li>Ngay cả trên bàn cờ nhỏ <code>3 × 3</code> (<code>9</code> ô), vòng đi dài nhất của quân Mã chỉ đi qua được <code>8</code> ô biên rồi về chỗ cũ sau <code>8</code> bước chẵn (bỏ lại ô tâm <code>(2, 2)</code> cô lập).</li>
  <li>Trên bàn <code>5 × 5</code> (gồm <code>13</code> Đen và <code>12</code> Trắng), chỉ tồn tại đường đi tuần <i>không khép kín</i> (<code>24</code> bước: bắt đầu Đen → kết thúc Đen, đi qua 13 Đen xen kẽ 12 Trắng), còn đường đi <i>khép kín</i> <code>25</code> bước thì tuyệt đối bất khả thi!</li>
</ul>
<p>Vậy câu trả lời chính xác là <b>Không</b> (nhập <code>khong</code> hoặc <b>Không</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đếm trực tiếp số lượng Ô Đen và Ô Trắng trên toàn bàn cờ 5 × 5):</b> Tô màu bàn cờ <code>5 × 5</code> xen kẽ Đen – Trắng với bốn góc bàn cờ là màu Đen:</p>
<ul>
  <li>Ba hàng lẻ (Hàng 1, Hàng 3, Hàng 5): mỗi hàng bắt đầu và kết thúc bằng ô Đen nên có <code>3</code> ô Đen và <code>2</code> ô Trắng ⇒ cộng 3 hàng lẻ có <code>3 × 3 = 9</code> Đen và <code>3 × 2 = 6</code> Trắng.</li>
  <li>Hai hàng chẵn (Hàng 2, Hàng 4): mỗi hàng bắt đầu và kết thúc bằng ô Trắng nên có <code>2</code> ô Đen và <code>3</code> ô Trắng ⇒ cộng 2 hàng chẵn có <code>2 × 2 = 4</code> Đen và <code>2 × 3 = 6</code> Trắng.</li>
  <li>Tổng toàn bàn cờ <code>25</code> ô gồm đúng: <code>9 + 4 = 13</code> <b>ô Đen</b> và <code>6 + 6 = 12</code> <b>ô Trắng</b>.</li>
</ul>
<p><b>Bước 2 (Đối chiếu với điều kiện cân bằng 1 – 1 trên một vòng tròn xen kẽ màu):</b> Vì mỗi bước nhảy của quân Mã luôn đi từ ô Đen sang ô Trắng hoặc từ ô Trắng sang ô Đen, nếu tồn tại một hành trình khép kín thành một <b>vòng tròn</b> đi qua tất cả các ô mỗi ô đúng <code>1</code> lần, thì trên vòng tròn đó các hạt màu Đen và hạt màu Trắng phải nằm xen kẽ hoàn toàn không có hai hạt cùng màu nào đứng cạnh nhau:</p>
<div class="math-block">Trên mọi vòng tròn xen kẽ Đen – Trắng khép kín: N<sub>Đen</sub> = N<sub>Trắng</sub>, &nbsp;nhưng trên bàn 5×5 có 13 ≠ 12!</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Nhờ phép đếm <code>13 Đen ≠ 12 Trắng</code>, ta chứng minh được ngay rằng kể cả khi đề bài cho quân Mã xuất phát từ <b>bất kỳ ô nào khác</b> chứ không riêng gì ô góc <code>(1, 1)</code>, hành trình khép kín trên bàn <code>5 × 5</code> vẫn tuyệt đối không tồn tại! Đáp số: <b>Không</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 213 (L7 • CĐ 15): BẤT BIẾN XÓA BẢNG & ĐƠN BIẾN (VÒNG TRÒN NGA)
  // =========================================================================

  upgradeDetailedV26('213-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>191</b>. Tổng ban đầu của 20 số từ <code>1</code> đến <code>20</code> bằng <code>210</code>; ở mỗi bước xóa hai số <code>(a, b)</code> thay bằng <code>a + b − 1</code> thì tổng trên bảng luôn giảm đúng <code>1</code> đơn vị, nên sau <code>19</code> bước con số cuối cùng bằng <code>210 − 19 = 191</code>.`,
    answerCalcHtml: `Tổng ban đầu <code>S<sub>0</sub> = ${frac('20 × 21', '2')} = 210</code> trừ đi <code>19</code> bước giảm <code>1</code> đơn vị: <code>X = 210 − 19 × 1 =</code> <b>191</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng đại lượng bất biến tuyệt đối <code>I = ∑(x<sub>i</sub> − 1)</code>: lúc đầu <code>I = 0 + 1 + ... + 19 = 190</code>, lúc cuối <code>X − 1 = 190</code> cho ngay <code>X = 191</code>.`,
    solutionHtml: `<p><b>Bước 1 (Khảo sát độ biến thiên của số lượng số và Tổng toàn bảng qua mỗi bước xóa):</b> Ban đầu trên bảng có <code>20</code> số nguyên dương liên tiếp <code>1, 2, 3, ..., 20</code>. Xét một bước thao tác bất kỳ khi học sinh chọn xóa hai số <code>a, b</code> và viết lên bảng một số mới là <code>c = a + b − 1</code>:</p>
<ul>
  <li><b>Sự thay đổi số lượng các số:</b> Mỗi bước xóa đi <code>2</code> số và viết bù <code>1</code> số nên bảng giảm đi đúng <code>2 − 1 = 1</code> số. Để từ <code>20</code> số rút về <code>1</code> số duy nhất, bắt buộc phải đi qua đúng <code>20 − 1 = 19</code> bước.</li>
  <li><b>Sự thay đổi tổng toàn bảng:</b> Tổng các số trên bảng mất đi <code>(a + b)</code> nhưng được cộng bù lại <code>(a + b − 1)</code>, nên độ thay đổi tổng là <code>ΔS = (a + b − 1) − (a + b) = −1</code>. Nghĩa là sau mỗi một bước, tổng toàn bảng <b>luôn giảm đi đúng <code>1</code> đơn vị</b> dù chọn cặp số nào!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Quá trình kéo dài đúng <code>19</code> bước và ở mỗi bước tổng các số trên bảng luôn giảm đi đúng <code>1</code> đơn vị.</p>
<p><b>Bước 2 (Tính tổng ban đầu S<sub>0</sub> và thiết lập công thức tìm số cuối cùng X):</b> Gọi <code>S<sub>0</sub></code> là tổng của <code>20</code> số ban đầu <code>1 + 2 + ... + 20</code>, và gọi <code>X</code> là con số duy nhất còn lại sau bước thứ <code>19</code> (tổng toàn bảng lúc cuối chính là <code>X</code>):</p>
<div class="math-block">S<sub>0</sub> = ${frac('(1 + 20) × 20', '2')} = 210 &nbsp;⇒&nbsp; X = S<sub>19</sub> = S<sub>0</sub> − 19 × 1 = 210 − 19</div>
<p>✅ <b>Chốt Bước 2:</b> Con số cuối cùng không phụ thuộc thứ tự chọn xóa và được tính bởi hiệu <code>X = 210 − 19</code>.</p>
<p><b>Bước 3 (Thực hiện tuần tự từng phép tính số học không bỏ bước):</b> Ta tính chi tiết từng con số:</p>
<ul>
  <li><b>Tổng Gauss ban đầu <code>S<sub>0</sub></code>:</b> Ghép <code>10</code> cặp đầu – cuối <code>(1 + 20) + (2 + 19) + ... + (10 + 11)</code>, mỗi cặp bằng <code>21</code>, được <code>21 × 10 = 210</code>.</li>
  <li><b>Tổng lượng hao hụt sau <code>19</code> bước:</b> <code>19 × 1 = 19</code>.</li>
  <li><b>Giá trị con số duy nhất còn lại trên bảng:</b> <code>X = 210 − 19 = 191</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Con số còn lại trên bảng sau bước thứ 19 chắc chắn bằng <code>191</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta kiểm chứng bằng phép thử trên dãy nhỏ <code>3</code> số <code>{1, 2, 3}</code> và kiểm chứng bằng đại lượng bất biến tuyệt đối:</p>
<ul>
  <li>Trên dãy <code>{1, 2, 3}</code> (tổng <code>6</code>, qua <code>2</code> bước): nếu gộp <code>(1, 2) → 2</code> rồi <code>(2, 3) → 4</code>; nếu gộp <code>(2, 3) → 4</code> rồi <code>(1, 4) → 4</code> — mọi cách đều ra <code>6 − 2 = 4</code>!</li>
  <li>Trên dãy <code>1..20</code>: tổng các lượng <code>(x − 1)</code> ban đầu là <code>0 + 1 + 2 + ... + 19 = (19 × 20) ÷ 2 = 190</code> được bảo toàn nguyên vẹn tới cuối nên <code>X − 1 = 190 ⇒ X = 191</code> (khớp 100%!).</li>
</ul>
<p>Vậy con số duy nhất còn lại trên bảng bằng <b>191</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Biến đổi đẳng thức c = a + b − 1 để tìm đại lượng Bất biến tuyệt đối):</b> Trong trường phái Vòng tròn Toán học Nga, khi thấy mỗi bước tổng bị lệch một hằng số <code>−1</code>, ta có thể khử luôn hằng số đó để tạo ra một đại lượng <b>hoàn toàn không đổi</b> ở mọi bước! Trừ cả hai vế của quy tắc <code>c = a + b − 1</code> cho <code>1</code>:</p>
<ul>
  <li>Ta thu được đẳng thức: <code>c − 1 = (a + b − 1) − 1 = (a − 1) + (b − 1)</code>!</li>
  <li>Điều này có nghĩa là nếu tại mọi thời điểm ta tính tổng <code>I</code> của tất cả các biểu thức <code>(x − 1)</code> ứng với mọi số <code>x</code> đang có trên bảng, thì hai số hạng bị xóa <code>(a − 1) + (b − 1)</code> bằng khít số hạng mới <code>(c − 1)</code> được viết vào ⇒ đại lượng <code>I</code> bất biến 100%!</li>
</ul>
<p><b>Bước 2 (Cho giá trị bất biến I ở trạng thái đầu bằng trạng thái cuối để tìm X):</b> Ta tính <code>I</code> lúc xuất phát (20 số từ <code>1</code> đến <code>20</code>) và lúc kết thúc (chỉ còn một số <code>X</code>):</p>
<div class="math-block">I<sub>đầu</sub> = (1 − 1) + (2 − 1) + ... + (20 − 1) = 0 + 1 + ... + 19 = ${frac('19 × 20', '2')} = 190 = I<sub>cuối</sub> = X − 1</div>
<ul>
  <li>Từ phương trình <code>X − 1 = 190</code>, cộng <code>1</code> vào hai vế ta tìm được ngay <code>X = 190 + 1 = 191</code> mà không cần đếm xem trò chơi có bao nhiêu bước!</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kỹ thuật "dịch tâm bất biến" từ <code>x</code> sang <code>x − 1</code> này chính là chìa khóa mở đường cho bài toán tích phân số <code>(x + 1)</code> khó hơn ở Đề 2 ngay sau đây! Đáp số: <b>191</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Chứng minh phép toán a ∘ b = a + b − 1 có tính Giao hoán và Kết hợp):</b> Xét phép toán hai ngôi <code>a ∘ b = a + b − 1</code>. Hiển nhiên <code>a ∘ b = b ∘ a</code> (giao hoán). Ta kiểm tra thêm khi gộp ba số <code>a, b, c</code> theo hai thứ tự khác nhau:</p>
<ul>
  <li>Gộp <code>(a ∘ b)</code> trước rồi gộp với <code>c</code>: <code>(a + b − 1) + c − 1 = a + b + c − 2</code>.</li>
  <li>Gộp <code>(b ∘ c)</code> trước rồi gộp với <code>a</code>: <code>a + (b + c − 1) − 1 = a + b + c − 2</code>.</li>
  <li>Vì phép toán vừa giao hoán vừa kết hợp, kết quả sau cùng luôn duy nhất (bằng tổng cả <code>n</code> số trừ đi <code>n − 1</code>), cho phép ta chọn một kịch bản xóa thuận tiện nhất để nhẩm!</li>
</ul>
<p><b>Bước 2 (Sử dụng tính chất "Phần tử đơn vị trung hòa 1" để tính nhẩm tức thì):</b> Quan sát con số <code>1</code> đầu tiên trên bảng: với mọi số <code>b</code>, ta luôn có <code>1 ∘ b = 1 + b − 1 = b</code> (số <code>1</code> biến mất mà giữ nguyên hoàn toàn giá trị của <code>b</code>!):</p>
<div class="math-block">Bước 1: Gộp (1, 2) → 2 &nbsp;(còn 19 số 2..20 có tổng 209) &nbsp;⇒&nbsp; 18 bước tiếp theo: 209 − 18 = 191</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Bạn cũng có thể gộp từ hai đầu vào như Gauss: <code>10</code> bước đầu gộp 10 cặp <code>(1,20), (2,19), ..., (10,11)</code> sinh ra <code>10</code> con số <code>20</code> (tổng <code>200</code>); rồi <code>9</code> bước cuối gộp 10 số <code>20</code> lại làm tổng giảm thêm <code>9</code> còn <code>200 − 9 =</code> <b>191</b>!</p>`
  });

  upgradeDetailedV26('213-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>99</b>. Cộng thêm <code>1</code> vào <code>ab + a + b</code> được <code>(a + 1)(b + 1)</code> nên tích <code>P = ∏(x<sub>i</sub> + 1)</code> là đại lượng bất biến; tích ban đầu rút gọn dây chuyền bằng <code>${frac('100', '1')} = 100</code>, suy ra <code>X + 1 = 100</code> nên <code>X = 99</code>.`,
    answerCalcHtml: `Bất biến tích <code>P = (1 + 1)(${frac('1', '2')} + 1)...(${frac('1', '99')} + 1) = ${frac('2', '1')} × ${frac('3', '2')} × ... × ${frac('100', '99')} = 100 = X + 1</code> <code>⇒ X = 100 − 1 =</code> <b>99</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng gộp tuần tự từ trái qua phải: <code>1 ⋆ ${frac('1', '2')} = 2</code>, tiếp tục <code>2 ⋆ ${frac('1', '3')} = 3</code>, quy nạp <code>k ⋆ ${frac('1', 'k + 1')} = k + 1</code> nên hết <code>${frac('1', '99')}</code> ra đúng <code>99</code>.`,
    solutionHtml: `<p><b>Bước 1 (Phân tích đa thức ab + a + b + 1 thành nhân tử để phát hiện Tích bất biến):</b> Ở mỗi bước xóa hai số <code>a, b</code> và viết số mới <code>c = a × b + a + b</code>, tổng các số thay đổi rất phức tạp vì có tích <code>a × b</code>. Tuy nhiên, nếu ta cộng thêm <code>1</code> vào cả hai vế và nhóm nhân tử chung theo kiến thức Lớp 7:</p>
<ul>
  <li>Ta có: <code>c + 1 = a × b + a + b + 1 = a × (b + 1) + 1 × (b + 1) = (a + 1) × (b + 1)</code>!</li>
  <li>Xét đại lượng <code>P</code> là <b>tích của tất cả các giá trị <code>(x + 1)</code></b> đối với mọi số <code>x</code> đang có mặt trên bảng. Khi hai số <code>a, b</code> bị xóa đi và thay bằng <code>c</code>, cặp thừa số <code>(a + 1) × (b + 1)</code> trong tích <code>P</code> được thay bằng thừa số <code>(c + 1)</code> có giá trị bằng hệt nó!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Đại lượng tích <code>P = ∏(x + 1)</code> là một <b>bất biến tuyệt đối</b>, giữ nguyên giá trị qua cả <code>98</code> bước xóa.</p>
<p><b>Bước 2 (Tính giá trị tích bất biến P ở trạng thái ban đầu gồm 99 phân số):</b> Lúc đầu trên bảng có <code>99</code> số hữu tỉ là <code>1, ${frac('1', '2')}, ${frac('1', '3')}, ..., ${frac('1', '99')}</code>. Cộng thêm <code>1</code> vào từng số một rồi quy đồng mẫu từng ngoặc (<code>${frac('1', 'k')} + 1 = ${frac('k + 1', 'k')}</code>):</p>
<div class="math-block">P<sub>đầu</sub> = (1 + 1) × (${frac('1', '2')} + 1) × (${frac('1', '3')} + 1) × ... × (${frac('1', '99')} + 1) = ${frac('2', '1')} × ${frac('3', '2')} × ${frac('4', '3')} × ... × ${frac('100', '99')}</div>
<p>✅ <b>Chốt Bước 2:</b> Tích <code>P<sub>đầu</sub></code> biến thành một chuỗi <code>99</code> phân số có tử số trước bằng mẫu số liền sau.</p>
<p><b>Bước 3 (Rút gọn dây chuyền Telescoping và giải phương trình tìm số cuối cùng X):</b> Ta thu gọn tích phân số và đối chiếu với trạng thái kết thúc:</p>
<ul>
  <li><b>Triệt tiêu chéo liên hoàn:</b> Trong tích <code>${frac('2', '1')} × ${frac('3', '2')} × ${frac('4', '3')} × ... × ${frac('99', '98')} × ${frac('100', '99')}</code>, các thừa số <code>2, 3, 4, ..., 99</code> lần lượt xuất hiện một lần ở trên tử và một lần ở dưới mẫu nên rút gọn sạch cho nhau!</li>
  <li><b>Giá trị của tích ban đầu:</b> Chỉ còn lại tử số cuối chia cho mẫu số đầu: <code>P<sub>đầu</sub> = ${frac('100', '1')} = 100</code>.</li>
  <li><b>Đối chiếu trạng thái cuối:</b> Sau <code>98</code> bước, trên bảng chỉ còn duy nhất một số <code>X</code> nên <code>P<sub>cuối</sub> = X + 1</code>.</li>
  <li><b>Bảo toàn bất biến <code>P<sub>cuối</sub> = P<sub>đầu</sub></code>:</b> Ta có <code>X + 1 = 100 ⇒ X = 100 − 1 = 99</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Con số duy nhất còn lại trên bảng sau <code>98</code> bước bằng <code>99</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Ta thử trực tiếp trên tập nhỏ gồm <code>3</code> số đầu <code>{1, ${frac('1', '2')}, ${frac('1', '3')}}</code> theo thứ tự xóa bất kỳ (không theo thứ tự từ trái sang phải):</p>
<ul>
  <li>Xóa cặp phân số lẻ <code>(${frac('1', '2')}, ${frac('1', '3')})</code> trước: số mới là <code>${frac('1', '2')} × ${frac('1', '3')} + ${frac('1', '2')} + ${frac('1', '3')} = ${frac('1 + 3 + 2', '6')} = 1</code>!</li>
  <li>Trên bảng còn <code>{1, 1}</code>; xóa nốt cặp <code>(1, 1)</code> được <code>1 × 1 + 1 + 1 = 3</code> (khớp 100% quy luật <code>n</code> phân số đầu luôn kết thúc ở <code>X = n</code>!). Với <code>n = 99</code>, đáp số chắc chắn là <code>99</code>.</li>
</ul>
<p>Vậy giá trị của con số cuối cùng <code>X</code> là <b>99</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Chứng minh phép gộp a ⋆ b = ab + a + b không phụ thuộc thứ tự chọn cặp):</b> Đặt phép toán gộp hai số là <code>a ⋆ b = ab + a + b</code>. Rõ ràng <code>a ⋆ b = b ⋆ a</code> (tính giao hoán). Tiếp theo xét ba số <code>a, b, c</code> bất kỳ:</p>
<ul>
  <li>Nếu gộp <code>(a ⋆ b)</code> trước rồi gộp với <code>c</code>: <code>(ab + a + b) × c + (ab + a + b) + c = abc + ab + bc + ca + a + b + c</code>.</li>
  <li>Biểu thức <code>abc + ab + bc + ca + a + b + c</code> hoàn toàn đối xứng đối với cả ba biến <code>a, b, c</code>, chứng tỏ phép toán <code>⋆</code> có <b>tính kết hợp</b>! Nhờ vậy, mọi thứ tự xóa 98 bước trên 99 phân số đều cho ra đúng <b>cùng một đáp số duy nhất</b>!</li>
</ul>
<p><b>Bước 2 (Thực hiện kịch bản gộp tuần tự từ trái sang phải và chứng minh quy nạp k → k + 1):</b> Ta chủ động chọn kịch bản xóa từ trái sang phải: bước 1 gộp <code>1</code> với <code>${frac('1', '2')}</code> được <code>1 × ${frac('1', '2')} + 1 + ${frac('1', '2')} = 2</code>; bước 2 lấy <code>2</code> gộp với <code>${frac('1', '3')}</code> được <code>2 × ${frac('1', '3')} + 2 + ${frac('1', '3')} = 3</code>. Tổng quát ở bước gộp số nguyên <code>k</code> với phân số kế tiếp <code>${frac('1', 'k + 1')}</code>:</p>
<div class="math-block">k ⋆ ${frac('1', 'k + 1')} = k × ${frac('1', 'k + 1')} + k + ${frac('1', 'k + 1')} = k + (${frac('k', 'k + 1')} + ${frac('1', 'k + 1')}) = k + ${frac('k + 1', 'k + 1')} = k + 1</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Quá trình tăng đều đặn từng đơn vị nguyên <code>1 → 2 → 3 → 4 → ...</code>; tới bước thứ <code>98</code> khi gộp số <code>98</code> với phân số cuối cùng <code>${frac('1', '99')}</code>, kết quả bật lên đúng <code>98 + 1 =</code> <b>99</b>!</p>`
  });

  upgradeDetailedV26('213-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>1</b>. Mỗi bước thay <code>(a, b)</code> bằng <code>|a − b|</code> làm tổng toàn bảng giảm một số chẵn nên bảo toàn tính chẵn lẻ; tổng ban đầu từ <code>1</code> đến <code>2025</code> là số lẻ <code>2025 × 1013</code> nên <code>X ≥ 1</code>, và ghép cặp 4 số liên tiếp đạt đúng <code>X = 1</code>.`,
    answerCalcHtml: `Tổng đầu <code>S<sub>0</sub> = ${frac('2025 × 2026', '2')} = 2025 × 1013</code> là số lẻ và bất biến chẵn lẻ ép <code>X</code> lẻ <code>⇒ X ≥ 1</code>; ghép <code>506</code> cụm 4 số về <code>0</code> cho <code>X<sub>min</sub> =</code> <b>1</b>.`,
    answerVerifyHtml: `Kiểm chứng kịch bản <code>2024</code> bước: giữ số <code>1</code>, bắt <code>1012</code> cặp liên tiếp từ <code>2..2025</code> ra <code>1012</code> số <code>1</code>, ghép tiếp thành <code>506</code> số <code>0</code> rồi gộp hết với số <code>1</code> đầu tiên (tổng <code>1012 + 506 + 506 = 2024</code> bước).`,
    solutionHtml: `<p><b>Bước 1 (Chứng minh bất biến tính Chẵn – Lẻ của tổng toàn bảng dưới phép thay |a − b|):</b> Khác với hai đề đầu, phép thay hai số <code>a, b</code> bằng hiệu tuyệt đối <code>|a − b|</code> không có tính kết hợp (chọn cặp khác nhau có thể ra kết quả cuối khác nhau!). Muốn tìm giá trị tự nhiên <b>nhỏ nhất</b> của <code>X</code>, trước hết ta tìm điều kiện chặn dưới bằng bất biến Chẵn – Lẻ:</p>
<ul>
  <li>Xét một bước xóa hai số <code>a, b</code> bất kỳ (không mất tính tổng quát giả sử <code>a ≥ b</code>), số mới viết lên bảng là <code>|a − b| = a − b</code>.</li>
  <li>Độ hụt đi của tổng tất cả các số trên bảng sau bước này là: <code>(a + b) − (a − b) = 2 × b</code>.</li>
  <li>Vì <code>b</code> là số tự nhiên nên <code>2 × b</code> luôn là một <b>số chẵn</b>! Hiệu của một số với một số chẵn luôn giữ nguyên tính chẵn – lẻ ban đầu.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tính chẵn – lẻ của tổng các số trên bảng là bất biến suốt toàn bộ <code>2024</code> bước xóa.</p>
<p><b>Bước 2 (Xét tính chẵn – lẻ của tổng ban đầu S<sub>0</sub> từ 1 đến 2025 để bác bỏ giá trị 0):</b> Tính tổng xuất phát của <code>2025</code> số nguyên dương đầu tiên:</p>
<div class="math-block">S<sub>0</sub> = 1 + 2 + ... + 2025 = ${frac('2025 × 2026', '2')} = 2025 × 1013 &nbsp;(Lẻ × Lẻ = Lẻ) &nbsp;⇒&nbsp; X lẻ &nbsp;⇒&nbsp; X ≥ 1</div>
<ul>
  <li>Vì cả <code>2025</code> và <code>1013</code> đều là số lẻ nên tích <code>S<sub>0</sub></code> là một <b>số lẻ</b>.</li>
  <li>Khi kết thúc sau <code>2024</code> bước, tổng trên bảng chính là con số tự nhiên duy nhất <code>X</code>, nên <code>X</code> bắt buộc phải là <b>số lẻ</b>! Do <code>0</code> là số chẵn nên <code>X ≠ 0</code>, kéo theo <code>X ≥ 1</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Mọi cách xóa hợp lệ đều cho kết quả cuối cùng là một số tự nhiên lẻ <code>X ≥ 1</code>.</p>
<p><b>Bước 3 (Xây dựng thuật toán xóa tường minh từng đợt để thực sự đạt dấu bằng X = 1):</b> Để chứng minh giá trị nhỏ nhất đúng bằng <code>1</code>, ta chỉ ra một quy trình xóa cụ thể gồm đủ <code>2024</code> bước đưa dãy <code>1..2025</code> về đúng số <code>1</code>:</p>
<ul>
  <li><b>Đợt 1 (<code>1012</code> bước):</b> Để riêng số <code>1</code> đầu tiên sang một bên; chia <code>2024</code> số còn lại <code>{2, 3, ..., 2025}</code> thành <code>2024 ÷ 2 = 1012</code> cặp hai số liên tiếp <code>(2, 3), (4, 5), ..., (2024, 2025)</code>. Xóa từng cặp thay bằng hiệu <code>|3 − 2| = 1</code>, ..., thu được <code>1012</code> chữ số <code>1</code> mới.</li>
  <li><b>Đợt 2 (<code>506</code> bước):</b> Chia <code>1012</code> chữ số <code>1</code> mới sinh ra thành <code>1012 ÷ 2 = 506</code> cặp <code>(1, 1)</code>; xóa từng cặp thay bằng <code>|1 − 1| = 0</code>, thu được <code>506</code> chữ số <code>0</code> (cùng chữ số <code>1</code> đầu bảng vẫn giữ nguyên).</li>
  <li><b>Đợt 3 (<code>506</code> bước):</b> Lần lượt gộp từng chữ số <code>0</code> trong <code>506</code> số <code>0</code> vào chữ số <code>1</code> đầu bảng (<code>|1 − 0| = 1</code>), cuối cùng trên bảng còn lại duy nhất số <code>1</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Quy trình 3 đợt hoàn toàn hợp lệ và tạo ra kết quả <code>X = 1</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng số bước và đối chiếu quy luật chia cho <code>4</code>:</p>
<ul>
  <li>Tổng số bước đã dùng qua 3 đợt là <code>1012 + 506 + 506 = 2024</code> bước (khớp chính xác <code>2025 − 1 = 2024</code> bước!), và số lượng phần tử còn lại là <code>1</code> phần tử mang giá trị <code>1</code>.</li>
  <li>Kết hợp chặn dưới <code>X ≥ 1</code> (Bước 2) và cấu hình đạt <code>X = 1</code> (Bước 3), giá trị nhỏ nhất được chứng minh trọn vẹn!</li>
</ul>
<p>Vậy giá trị tự nhiên nhỏ nhất có thể của con số cuối cùng <code>X</code> là <b>1</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Thiết kế "Mô-đun tiêu hủy 4 số liên tiếp về 0" cho mọi dãy số tự nhiên dài):</b> Một kỹ thuật cực gọn của học sinh chuyên Toán Nga là nhận xét rằng bất kỳ bộ <b><code>4</code> số nguyên liên tiếp</b> nào <code>(m, m + 1, m + 2, m + 3)</code> cũng đều có thể tự triệt tiêu thành một con số <code>0</code> duy nhất chỉ qua <code>3</code> bước xóa:</p>
<ul>
  <li>Bước nhỏ 1: Xóa cặp <code>(m, m + 1)</code> viết hiệu <code>|(m + 1) − m| = 1</code>.</li>
  <li>Bước nhỏ 2: Xóa cặp <code>(m + 2, m + 3)</code> viết hiệu <code>|(m + 3) − (m + 2)| = 1</code>.</li>
  <li>Bước nhỏ 3: Xóa hai số <code>1</code> vừa tạo ra để viết hiệu <code>|1 − 1| = 0</code>!</li>
</ul>
<p><b>Bước 2 (Thực hiện phép chia có dư 2025 cho 4 để tách phần đầu và 506 khối 4 số):</b> Đem độ dài dãy <code>N = 2025</code> chia cho <code>4</code> ta được phép chia có dư:</p>
<div class="math-block">2025 = 4 × 506 + 1 &nbsp;⇒&nbsp; Tách {1} và 506 khối (2,3,4,5), (6,7,8,9), ..., (2022,2023,2024,2025)</div>
<ul>
  <li>Áp dụng mô-đun 3 bước trên cho từng khối trong <code>506</code> khối 4 số (tốn <code>506 × 3 = 1518</code> bước), toàn bộ <code>2024</code> số phía sau biến thành <code>506</code> con số <code>0</code>!</li>
  <li>Dùng <code>506</code> bước cuối gộp hết <code>506</code> số <code>0</code> vào số <code>1</code> đầu dãy (<code>|1 − 0| = 1</code>, tổng <code>1518 + 506 = 2024</code> bước) thu ngay <code>X = 1</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Mở rộng cho mọi <code>N</code>: nếu <code>N</code> chia <code>4</code> dư <code>0</code> hoặc <code>3</code> thì tổng chẵn và đạt được <code>X<sub>min</sub> = 0</code>; nếu <code>N</code> chia <code>4</code> dư <code>1</code> hoặc <code>2</code> (như <code>2025</code> chia 4 dư 1) thì tổng lẻ nên <code>X<sub>min</sub> =</code> <b>1</b>!</p>`
  });

  upgradeDetailedV26('213-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>20 nước</b> đi. Gán trọng số <code>w<sub>i</sub> = 9 − i</code> từ <code>8</code> xuống <code>1</code>, tổng điểm ban đầu của chuỗi <code>10101010</code> là <code>20</code>; mỗi nước đi làm tổng điểm giảm ít nhất <code>1</code> nên tối đa <code>20</code> nước, và dẫn từng đồng từ phải sang trái đạt đúng <code>20</code> nước.`,
    answerCalcHtml: `Đơn biến trọng số <code>w<sub>i</sub> = 9 − i</code> có <code>ΔW ≤ −w<sub>i</sub> + w<sub>i+1</sub> = −1</code> mỗi nước: <code>N<sub>max</sub> = W<sub>0</sub> = 8 + 6 + 4 + 2 =</code> <b>20 nước</b>.`,
    answerVerifyHtml: `Kiểm chứng dẫn từng đồng <code>1</code> thoát khỏi mép phải (từ ô 7 lùi về ô 1): bốn đồng ở ô <code>7, 5, 3, 1</code> lần lượt tốn <code>2, 4, 6, 8</code> nước; tổng đúng <code>20</code> nước.`,
    solutionHtml: `<p><b>Bước 1 (Thiết kế hàm Đơn biến trọng số vị trí W cho 8 đồng xu từ trái sang phải):</b> Trong trò chơi lật xu này, tổng số đồng xu Sấp (<code>1</code>) không nhất thiết giảm đi ở mỗi nước (vì khi tắt ô <code>i</code> từ <code>1 → 0</code>, ta có quyền bật ô <code>i + 1</code> từ <code>0 → 1</code> giữ nguyên số đồng Sấp!). Nhưng hãy để ý: quân Sấp đã bị <b>đẩy dịch sang bên phải</b> gần vạch kết thúc hơn! Để đo lường sự dịch chuyển một chiều đó, ta gán điểm thưởng <code>w<sub>i</sub> = 9 − i</code> cho từng vị trí <code>i = 1..8</code>:</p>
<ul>
  <li>Điểm thưởng từ Ô 1 đến Ô 8 giảm dần từng nấc 1 điểm: <code>(w<sub>1</sub>, w<sub>2</sub>, w<sub>3</sub>, w<sub>4</sub>, w<sub>5</sub>, w<sub>6</sub>, w<sub>7</sub>, w<sub>8</sub>) = (8, 7, 6, 5, 4, 3, 2, 1)</code>.</li>
  <li>Gọi <code>W</code> là <b>tổng số điểm của tất cả các ô đang mang đồng xu Sấp (<code>1</code>)</b> (ô đang Ngửa <code>0</code> tính <code>0</code> điểm).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Trạng thái xuất phát <code>1 0 1 0 1 0 1 0</code> (Sấp ở ô <code>1, 3, 5, 7</code>) có tổng điểm <code>W<sub>0</sub> = 8 + 6 + 4 + 2 = 20</code>, còn trạng thái dừng <code>0 0 0 0 0 0 0 0</code> có <code>W<sub>cuối</sub> = 0</code>.</p>
<p><b>Bước 2 (Chứng minh bất đẳng thức Đơn biến ΔW ≤ −1 cho mọi nước đi hợp lệ):</b> Xét một nước đi hợp lệ bất kỳ khi người chơi chọn đồng xu đang Sấp (<code>1</code>) tại vị trí <code>i</code> để lật thành Ngửa (<code>0</code>):</p>
<ul>
  <li><b>Nếu chọn Ô cuối cùng <code>i = 8</code>:</b> Ô 8 chuyển từ <code>1 → 0</code> và không có ô bên phải nên quỹ điểm <code>W</code> giảm đúng <code>w<sub>8</sub> = 1</code> điểm (<code>ΔW = −1</code>).</li>
  <li><b>Nếu chọn Ô <code>i</code> với <code>1 ≤ i ≤ 7</code>:</b> Riêng việc lật Ô <code>i</code> từ <code>1 → 0</code> đã làm quỹ mất đi <code>w<sub>i</sub></code> điểm. Ở ô kế bên phải <code>i + 1</code>, tình huống bù điểm nhiều nhất cho quỹ là khi ô <code>i + 1</code> đang là <code>0</code> và người chơi chọn lật nó lên <code>1</code> (cộng thêm <code>w<sub>i+1</sub></code> điểm; nếu giữ nguyên hoặc lật từ <code>1 → 0</code> thì quỹ còn giảm sâu hơn nữa!):</li>
</ul>
<div class="math-block">ΔW ≤ −w<sub>i</sub> + w<sub>i+1</sub> = −(9 − i) + (8 − i) = −1 &nbsp;⇒&nbsp; Số nước đi ≤ W<sub>0</sub> − W<sub>cuối</sub> = 20 − 0 = 20</div>
<p>✅ <b>Chốt Bước 2:</b> Vì <code>W</code> bắt đầu từ <code>20</code>, kết thúc tại <code>0</code> và mỗi nước giảm ít nhất <code>1</code> đơn vị, không một ai có thể chơi quá <code>20</code> nước!</p>
<p><b>Bước 3 (Xây dựng chiến thuật "Dẫn quân tuần tự từ Phải sang Trái" đạt trọn vẹn 20 nước):</b> Muốn kéo dài tối đa đủ <code>20</code> nước, ở <b>mọi</b> nước đi ta tuyệt đối không được làm phí điểm nào (tức mỗi lần tắt ô <code>i</code> với <code>i ≤ 7</code> đều phải bật được ô <code>i + 1</code> đang từ <code>0 → 1</code>!). Ta xử lý lần lượt từng đồng <code>1</code> từ phải qua trái để phần đường bên phải nó luôn sạch toàn số <code>0</code>:</p>
<ul>
  <li><b>Đợt 1 (Dẫn đồng <code>1</code> ở Ô 7 ra biên phải):</b> Nước 1 lật cặp <code>(7, 8)</code> đẩy quân <code>1</code> sang Ô 8; Nước 2 lật tắt Ô 8 ⇒ tốn <code>2</code> nước (chuỗi thành <code>1 0 1 0 1 0 0 0</code>).</li>
  <li><b>Đợt 2 (Dẫn đồng <code>1</code> ở Ô 5 ra biên phải):</b> Lần lượt lật <code>(5,6), (6,7), (7,8)</code> rồi tắt riêng Ô 8 ⇒ tốn <code>3 + 1 = 4</code> nước (chuỗi thành <code>1 0 1 0 0 0 0 0</code>).</li>
  <li><b>Đợt 3 (Dẫn đồng <code>1</code> ở Ô 3 ra biên phải):</b> Đẩy từng bước <code>3 → 4 → 5 → 6 → 7 → 8</code> (<code>5</code> nước) rồi tắt Ô 8 (<code>1</code> nước) ⇒ tốn <code>6</code> nước.</li>
  <li><b>Đợt 4 (Dẫn đồng <code>1</code> ở Ô 1 ra biên phải):</b> Đẩy từng bước <code>1 → 2 → ... → 8</code> (<code>7</code> nước) rồi tắt Ô 8 (<code>1</code> nước) ⇒ tốn <code>8</code> nước.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng số nước thực hiện qua 4 đợt là <code>2 + 4 + 6 + 8 = 20</code> nước, chạm khít trần lý thuyết!</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra trên phiên bản mini <code>4</code> đồng xu <code>1 0 1 0</code> để kiểm chứng công thức:</p>
<ul>
  <li>Với <code>4</code> đồng <code>1 0 1 0</code>, trọng số <code>(4, 3, 2, 1)</code> cho <code>W<sub>0</sub> = 4 + 2 = 6</code> nước; chạy thật: <code>1010 → 1001 → 1000 → 0100 → 0010 → 0001 → 0000</code> đúng <code>6</code> nước không hơn không kém!</li>
</ul>
<p>Vậy số nước đi tối đa có thể thực hiện là <b>20 nước</b> đi.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Đặt ẩn m<sub>i</sub> là số lần Ô thứ i được chọn làm đồng chính để tắt 1 → 0):</b> Không cần phát minh ra hàm trọng số từ trước, ta vẫn tìm được chặn trên tuyệt đối bằng cách đếm số lần tối đa mỗi ô có thể chuyển sang trạng thái Sấp (<code>1</code>) tính từ biên trái sang phải! Gọi <code>m<sub>i</sub></code> là tổng số nước đi trong cả ván chơi mà người chơi chọn Ô <code>i</code> làm đồng chính để tắt <code>1 → 0</code> (tổng số nước cả ván là <code>M = m<sub>1</sub> + m<sub>2</sub> + ... + m<sub>8</sub></code>):</p>
<ul>
  <li><b>Tại Ô 1 (đầu trái, ban đầu là <code>1</code>):</b> Không có ô nào đứng bên trái Ô 1 để lật nó trở lại thành <code>1</code> sau khi tắt ⇒ <code>m<sub>1</sub> ≤ 1</code>.</li>
  <li><b>Tại Ô 2 (ban đầu là <code>0</code>):</b> Ô 2 chỉ có thể được bật từ <code>0 → 1</code> nhờ các nước đi chọn Ô 1! Vì Ô 1 đi tối đa <code>m<sub>1</sub> ≤ 1</code> lần nên <code>m<sub>2</sub> ≤ 0 + m<sub>1</sub> ≤ 1</code>.</li>
  <li><b>Tại Ô 3 (ban đầu là <code>1</code>):</b> Có sẵn <code>1</code> lần Sấp ban đầu cộng tối đa <code>m<sub>2</sub></code> lần được Ô 2 bật lại ⇒ <code>m<sub>3</sub> ≤ 1 + m<sub>2</sub> ≤ 2</code>.</li>
</ul>
<p><b>Bước 2 (Lan truyền bất đẳng thức dây chuyền tới Ô 8 và cộng tổng trần tối đa):</b> Tiếp tục quy tắc <code>m<sub>i</sub> ≤ (giá trị đầu của Ô i) + m<sub>i−1</sub></code> cho các ô từ <code>4</code> đến <code>8</code>: ta có <code>m<sub>4</sub> ≤ 0 + 2 = 2</code>, <code>m<sub>5</sub> ≤ 1 + 2 = 3</code>, <code>m<sub>6</sub> ≤ 0 + 3 = 3</code>, <code>m<sub>7</sub> ≤ 1 + 3 = 4</code> và <code>m<sub>8</sub> ≤ 0 + 4 = 4</code>:</p>
<div class="math-block">M = m<sub>1</sub> + m<sub>2</sub> + ... + m<sub>8</sub> ≤ 1 + 1 + 2 + 2 + 3 + 3 + 4 + 4 = 20 (nước đi)</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Trong chiến thuật dẫn quân từ phải sang trái ở Cách 1, Ô 1 đi đúng <code>1</code> lần, Ô 2 đi <code>1</code> lần, Ô 3 và 4 đi <code>2</code> lần, Ô 5 và 6 đi <code>3</code> lần, Ô 7 và 8 đi <code>4</code> lần — tất cả 8 bất đẳng thức đồng thời đạt dấu bằng, khẳng định đáp số tối đa là <b>20 nước</b>.</p>`
  });

  // =========================================================================
  // CHUYÊN ĐỀ 216 (L7 • CĐ 16): NGĂN XẾP STACK & BIỂU THỨC HẬU TỐ RPN (ACSL)
  // =========================================================================

  upgradeDetailedV26('216-1', {
    finalAnswerHtml: `Đáp số chính thức: <b>5</b>. Mô phỏng ngăn xếp <code>Stack</code> từ trái sang phải trên biểu thức Hậu tố: nhánh đầu thu gọn thành <code>(15 ÷ 5) × 3 = 9</code> ở đáy Stack, nhánh sau thu gọn thành <code>2 + 2 = 4</code> ở đỉnh Stack, và dấu trừ cuối lấy <code>9 − 4 = 5</code>.`,
    answerCalcHtml: `Chạy <code>Stack</code> hai nhánh: nhánh 1 cho <code>[15, 7, 2] → [15, 5] → [3] → [9]</code>; nhánh 2 cho <code>[9, 2, 2] → [9, 4]</code>; phép <code>−</code> cuối cùng cho <code>9 − 4 =</code> <b>5</b>.`,
    answerVerifyHtml: `Kiểm chứng dịch ngược sang biểu thức Trung tố có ngoặc: <code>((15 ÷ (7 − (1 + 1))) × 3) − (2 + (1 + 1)) = ((15 ÷ 5) × 3) − 4 = 9 − 4 = 5</code> khớp 100%.`,
    solutionHtml: `<p><b>Bước 1 (Nắm vững quy ước mảng Stack [đáy → đỉnh] để tuyệt đối không nhầm thứ tự Trừ và Chia):</b> Trong ký pháp Hậu tố RPN, các phép cộng và nhân có tính giao hoán, nhưng với <b>phép trừ (<code>−</code>) và phép chia (<code>/</code>)</b> chỉ cần đảo ngược thứ tự hai số rút ra là sai toàn bộ bài toán! Quy tắc viết mảng <code>Stack = [đáy, ..., a, b]</code> (đỉnh nằm ở ngoài cùng bên phải) giúp chống nhầm 100%:</p>
<ul>
  <li>Khi đọc gặp một <b>con số</b>: viết nối con số đó vào tận cùng bên phải của mảng <code>Stack</code> (thao tác <code>Push</code>).</li>
  <li>Khi đọc gặp một <b>toán tử</b>: nhìn đúng <code>2</code> con số nằm ngoài cùng bên phải là <code>a</code> (đứng trước) và <code>b</code> (đứng sau trên đỉnh), thay cả cặp <code>a, b</code> bằng kết quả <b><code>a (toán tử) b</code></b> theo đúng chiều thuận trái sang phải!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Với cách ghi <code>Stack</code> từ trái qua phải, hai toán hạng trên đỉnh luôn được tính theo đúng thứ tự viết <code>số áp chót (dấu) số cuối</code>.</p>
<p><b>Bước 2 (Thực thi tuần tự 9 phần tử đầu tiên của biểu thức: 15  7  1  1  +  −  /  3  *):</b> Ta chạy từng lệnh một trên nửa đầu biểu thức:</p>
<ul>
  <li><b>Đọc 4 số liên tiếp <code>15, 7, 1, 1</code>:</b> Đẩy cả 4 số vào ngăn xếp ⇒ <code>Stack = [15, 7, 1, 1]</code>.</li>
  <li><b>Gặp dấu <code>+</code>:</b> Gộp hai số ngoài cùng bên phải <code>1 + 1 = 2</code> ⇒ <code>Stack = [15, 7, 2]</code>.</li>
  <li><b>Gặp dấu <code>−</code>:</b> Lấy hai số ngoài cùng bên phải trừ nhau theo chiều thuận <code>7 − 2 = 5</code> ⇒ <code>Stack = [15, 5]</code>.</li>
  <li><b>Gặp dấu <code>/</code>:</b> Lấy hai số trong Stack chia nhau theo chiều thuận <code>15 ÷ 5 = 3</code> ⇒ <code>Stack = [3]</code>.</li>
  <li><b>Đọc số <code>3</code> rồi gặp dấu nhân <code>&#42;</code>:</b> Đẩy <code>3</code> thành <code>[3, 3]</code>, rồi nhân hai số cuối <code>3 × 3 = 9</code> ⇒ <code>Stack = [9]</code>.</li>
</ul>
<div class="math-block">[15, 7, 1, 1] →(+) [15, 7, 2] →(−) [15, 5] →(/) [3] →(3, ×) [9] →(2, 1, 1, +, +) [9, 4] →(−) [5]</div>
<p>✅ <b>Chốt Bước 2:</b> Sau 9 phần tử đầu tiên, ngăn xếp chỉ còn giữ duy nhất kết quả trung gian <code>Stack = [9]</code>.</p>
<p><b>Bước 3 (Thực thi tiếp 6 phần tử còn lại: 2  1  1  +  +  − để thu kết quả cuối):</b> Với con số <code>9</code> đang nằm chờ ở đáy ngăn xếp, ta đọc tiếp phần đuôi:</p>
<ul>
  <li><b>Đọc 3 số <code>2, 1, 1</code>:</b> Lần lượt đẩy lên trên số <code>9</code> ⇒ <code>Stack = [9, 2, 1, 1]</code>.</li>
  <li><b>Gặp dấu <code>+</code> thứ nhất của nhánh sau:</b> Cộng hai số cuối <code>1 + 1 = 2</code> ⇒ <code>Stack = [9, 2, 2]</code>.</li>
  <li><b>Gặp dấu <code>+</code> thứ hai của nhánh sau:</b> Cộng tiếp hai số cuối <code>2 + 2 = 4</code> ⇒ <code>Stack = [9, 4]</code>.</li>
  <li><b>Gặp dấu <code>−</code> cuối cùng:</b> Lấy hai số còn lại trừ nhau theo chiều thuận: <code>9 − 4 = 5</code> ⇒ <code>Stack = [5]</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Kết thúc toàn bộ <code>15</code> phần tử, ngăn xếp còn lại duy nhất giá trị <code>5</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tính hợp lệ của biểu thức RPN (định lý cân bằng bậc ngăn xếp: có <code>8</code> con số và <code>7</code> toán tử hai ngôi, hiệu <code>8 − 7 = 1</code> kết quả duy nhất) và đối chiếu biểu thức ngoặc Trung tố:</p>
<ul>
  <li>Biểu thức Hậu tố đã cho chính là ví dụ mẫu nổi tiếng toàn cầu của Wikipedia về thuật toán RPN cho biểu thức <code>((15 ÷ (7 − (1 + 1))) × 3) − (2 + (1 + 1)) = 9 − 4 = 5</code> (khớp 100%!).</li>
</ul>
<p>Vậy giá trị cuối cùng còn lại trong Stack là <b>5</b>.</p>`,
    sol1Html: `<p><b>Bước 1 (Áp dụng kỹ thuật thi giấy ACSL "Khoanh bộ ba hạt nhân [Số<sub>1</sub>  Số<sub>2</sub>  Toán tử]"):</b> Khi làm bài thi tốc độ trên giấy của ACSL, thay vì viết lại mảng Stack qua 10 dòng, ta quét mắt tìm mọi cụm 3 phần tử liền kề gồm <b>2 con số đứng ngay trước 1 dấu phép tính</b> và thay cả cụm đó bằng kết quả của nó:</p>
<ul>
  <li>Trong dãy gốc <code>15 &nbsp; 7 &nbsp; (1 &nbsp; 1 &nbsp; +) &nbsp; − &nbsp; / &nbsp; 3 &nbsp; &#42; &nbsp; 2 &nbsp; (1 &nbsp; 1 &nbsp; +) &nbsp; + &nbsp; −</code>, xuất hiện đồng thời hai cụm hạt nhân <code>(1  1  +) = 2</code>.</li>
  <li>Thay cả hai cụm bằng số <code>2</code>, dãy dài 15 phần tử rút xuống còn 11 phần tử: <code>15 &nbsp; 7 &nbsp; 2 &nbsp; − &nbsp; / &nbsp; 3 &nbsp; &#42; &nbsp; 2 &nbsp; 2 &nbsp; + &nbsp; −</code>.</li>
</ul>
<p><b>Bước 2 (Tiếp tục thu gọn dây chuyền từng lớp từ trong ra ngoài cho tới số cuối cùng):</b> Trên dãy 11 phần tử vừa thu được, lập tức lộ diện hai bộ ba hạt nhân mới là <code>(7  2  −) = 5</code> và <code>(2  2  +) = 4</code>:</p>
<div class="math-block">15 &nbsp; (7 &nbsp; 2 &nbsp; −) &nbsp; / &nbsp; 3 &nbsp; &#42; &nbsp; (2 &nbsp; 2 &nbsp; +) &nbsp; − &nbsp;⇒&nbsp; (15 &nbsp; 5 &nbsp; /) &nbsp; 3 &nbsp; &#42; &nbsp; 4 &nbsp; − &nbsp;⇒&nbsp; (3 &nbsp; 3 &nbsp; &#42;) &nbsp; 4 &nbsp; − &nbsp;⇒&nbsp; 9 &nbsp; 4 &nbsp; − &nbsp;=&nbsp; 5</div>
<ul>
  <li>Ở nhịp kế tiếp <code>(15  5  /)</code> co thành <code>3</code>; rồi <code>(3  3  &#42;)</code> co thành <code>9</code>; cuối cùng <code>(9  4  −)</code> cho ngay kết quả <code>9 − 4 = 5</code>.</li>
</ul>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kỹ thuật thu gọn song song các cụm hạt nhân độc lập thực chất là đánh giá các nút lá của Cây Biểu Thức cùng một lúc, tiết kiệm hơn nửa thời gian nháp và khẳng định đáp số <b>5</b>.</p>`,
    sol2Html: `<p><b>Bước 1 (Dịch từng bước từ Ký pháp Hậu tố sang Biểu thức Trung tố có đầy đủ cặp ngoặc):</b> Để hiểu cách trình biên dịch máy tính chuyển đổi giữa ngôn ngữ máy và ngôn ngữ toán phổ thông, ta vẫn dùng Stack nhưng thay vì tính ra số ngay, ta đẩy <b>chuỗi biểu thức có ngoặc</b> vào Stack:</p>
<ul>
  <li>Cụm <code>15, 7, 1, 1, +</code> biến Stack thành <code>[15, &nbsp; 7, &nbsp; "(1 + 1)"]</code>.</li>
  <li>Gặp <code>−</code> rồi gặp <code>/</code> rồi gặp <code>3, &#42;</code> lần lượt đóng gói từ trong ra ngoài thành một phần tử duy nhất trong Stack: <code>["((15 ÷ (7 − (1 + 1))) × 3)"]</code>.</li>
  <li>Đọc tiếp <code>2, 1, 1, +, +</code> đóng gói phần tử thứ hai trên đỉnh Stack: <code>"(2 + (1 + 1))"</code>.</li>
</ul>
<p><b>Bước 2 (Nối hai nhánh lớn bằng dấu trừ cuối cùng và tính giá trị biểu thức ngoặc):</b> Toán tử cuối cùng ở cực phải biểu thức Hậu tố luôn là <b>nút gốc</b> nối hai nhánh con lớn nhất của Cây Biểu Thức Nhị Phân (AST):</p>
<div class="math-block">E = ((15 ÷ (7 − (1 + 1))) × 3) − (2 + (1 + 1)) = ((15 ÷ 5) × 3) − (2 + 2) = 9 − 4 = 5</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Quan sát biểu thức Trung tố cần tới <code>5</code> cặp ngoặc đơn lồng nhau trong khi biểu thức Hậu tố không tốn một dấu ngoặc nào — đó chính là lý do kiến trúc vi xử lý và máy tính khoa học HP ưu tiên RPN! Đáp số: <b>5</b>.</p>`
  });

  upgradeDetailedV26('216-2', {
    finalAnswerHtml: `Đáp số chính thức: <b>50</b>. Trong biểu thức Tiền tố đã cho, hai cụm hạt nhân <code>(/ 18 3) = 6</code> và <code>(− 11 6) = 5</code> rút gọn dãy thành <code>* + 4 6 5</code>; tính tiếp cụm <code>(+ 4 6) = 10</code> đưa về phép nhân gốc <code>10 × 5 = 50</code>.`,
    answerCalcHtml: `Thu gọn các cụm Tiền tố <code>[Dấu Số<sub>1</sub> Số<sub>2</sub>]</code>: <code>&#42; + 4 (/ 18 3) (− 11 6) = &#42; (+ 4 6) 5 = &#42; 10 5 =</code> <b>50</b>.`,
    answerVerifyHtml: `Kiểm chứng bằng quét Stack ngược từ phải sang trái: đọc <code>6, 11, −</code> ra <code>[5]</code>; đọc <code>3, 18, /</code> ra <code>[5, 6]</code>; đọc <code>4, +</code> ra <code>[5, 10]</code>; gặp <code>&#42;</code> tính <code>10 × 5 = 50</code>.`,
    solutionHtml: `<p><b>Bước 1 (Nhận diện các cụm hạt nhân [Toán tử  Số<sub>1</sub>  Số<sub>2</sub>] trong biểu thức Tiền tố):</b> Trong Ký pháp Tiền tố Ba Lan (Prefix Notation) gồm <code>9</code> phần tử: <code>&#42; &nbsp; + &nbsp; 4 &nbsp; / &nbsp; 18 &nbsp; 3 &nbsp; − &nbsp; 11 &nbsp; 6</code> (với <code>&#42;</code> là phép nhân và <code>/</code> là phép chia), mỗi toán tử luôn tác động lên đúng <code>2</code> toán hạng đứng ngay liền bên phải nó theo thứ tự <code>Số<sub>1</sub> (toán tử) Số<sub>2</sub></code>:</p>
<ul>
  <li>Quét dọc chuỗi từ trái qua phải, dấu <code>&#42;</code> và dấu <code>+</code> đầu dãy chưa thể tính ngay vì đứng sau chúng vẫn còn xen các dấu phép tính khác.</li>
  <li>Tại giữa và cuối dãy, ta bắt gặp ngay <b><code>2</code> cụm hạt nhân</b> mà ngay sau một dấu phép tính là hai con số nguyên liên tiếp: cụm <code>(/ &nbsp; 18 &nbsp; 3)</code> và cụm <code>(− &nbsp; 11 &nbsp; 6)</code>!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Hai cụm hạt nhân tính được ngay ở lớp trong cùng là <code>/ 18 3 = 18 ÷ 3 = 6</code> và <code>− 11 6 = 11 − 6 = 5</code>.</p>
<p><b>Bước 2 (Thiết lập sơ đồ thu gọn dây chuyền từ 9 phần tử về 1 kết quả duy nhất):</b> Thay giá trị của từng cụm hạt nhân vừa tính vào đúng vị trí của khối 3 phần tử đó, các toán tử đang chờ phía trước sẽ lần lượt nhận đủ hai con số liền sau để kích hoạt phép tính:</p>
<div class="math-block">&#42; &nbsp; + &nbsp; 4 &nbsp; (/ &nbsp; 18 &nbsp; 3) &nbsp; (− &nbsp; 11 &nbsp; 6) &nbsp;⇒&nbsp; &#42; &nbsp; (+ &nbsp; 4 &nbsp; 6) &nbsp; 5 &nbsp;⇒&nbsp; &#42; &nbsp; 10 &nbsp; 5 &nbsp;=&nbsp; 50</div>
<p>✅ <b>Chốt Bước 2:</b> Toàn bộ biểu thức Tiền tố co gọn qua 3 nhịp rõ rệt về phép nhân cuối cùng <code>10 × 5</code>.</p>
<p><b>Bước 3 (Thực hiện tỉ mỉ từng nhịp thay số và kiểm tra thứ tự toán hạng):</b> Ta kiểm tra kỹ từng phép tính không giao hoán (chia và trừ) ở mỗi nhịp:</p>
<ul>
  <li><b>Nhịp 1:</b> Trong <code>/ 18 3</code>, số đứng trước là <code>18</code>, số đứng sau là <code>3</code> nên <code>18 ÷ 3 = 6</code>; trong <code>− 11 6</code>, số đứng trước là <code>11</code>, số đứng sau là <code>6</code> nên <code>11 − 6 = 5</code>. Dãy co lại còn 5 phần tử: <code>&#42; &nbsp; + &nbsp; 4 &nbsp; 6 &nbsp; 5</code>.</li>
  <li><b>Nhịp 2:</b> Trên dãy <code>&#42; &nbsp; + &nbsp; 4 &nbsp; 6 &nbsp; 5</code>, ngay bên phải dấu <code>+</code> đã là hai con số <code>4</code> và <code>6</code>! Cụm <code>(+ &nbsp; 4 &nbsp; 6)</code> có giá trị <code>4 + 6 = 10</code>, đưa dãy về 3 phần tử: <code>&#42; &nbsp; 10 &nbsp; 5</code>.</li>
  <li><b>Nhịp 3:</b> Cụm gốc cuối cùng <code>(&#42; &nbsp; 10 &nbsp; 5)</code> cho kết quả <code>10 × 5 = 50</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Giá trị chính xác của biểu thức Tiền tố đã cho là <code>50</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Khôi phục biểu thức Tiền tố sang biểu thức Trung tố có ngoặc để kiểm chứng hai chiều:</p>
<ul>
  <li>Toán tử đầu tiên <code>&#42;</code> là phép nhân chính giữa hai nhánh: nhánh trái là <code>+ 4 / 18 3 = (4 + (18 ÷ 3)) = 4 + 6 = 10</code>; nhánh phải là <code>− 11 6 = (11 − 6) = 5</code>.</li>
  <li>Viết lại toàn bộ biểu thức Trung tố: <code>(4 + (18 ÷ 3)) × (11 − 6) = 10 × 5 = 50</code>; chuyển ngược biểu thức này sang Tiền tố khớp từng ký tự với đề gốc!</li>
</ul>
<p>Vậy giá trị của biểu thức Tiền tố là <b>50</b>.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Thiết lập thuật toán chuẩn Khoa học Máy tính: Quét Stack ngược từ Phải sang Trái):</b> Trong lập trình máy tính, để tính biểu thức Tiền tố chỉ bằng một vòng lặp duy nhất mà không cần tìm kiếm cụm hạt nhân, máy tính đọc biểu thức từ <b>phải sang trái</b> (từ phần tử cuối cùng <code>6</code> lùi ngược về phần tử đầu tiên <code>&#42;</code>):</p>
<ul>
  <li>Gặp số thì <code>Push</code> vào đỉnh Stack.</li>
  <li>Vì quét từ phải sang trái nên toán hạng bên trái <code>a</code> luôn được đọc <b>sau</b> toán hạng bên phải <code>b</code> (tức <code>a</code> nằm ngay trên đỉnh Stack, còn <code>b</code> nằm ngay dưới <code>a</code>!). Khi gặp toán tử, máy rút đỉnh làm <code>a</code>, rút số kế tiếp làm <code>b</code> rồi tính <code>a (toán tử) b</code>!</li>
</ul>
<p><b>Bước 2 (Chạy từng lệnh Stack từ phần tử thứ 9 ngược về phần tử thứ 1):</b> Ta ghi trạng thái <code>Stack</code> (đỉnh ở bên phải) qua từng bước quét ngược:</p>
<ul>
  <li>Đọc <code>6</code>, đọc <code>11</code> ⇒ <code>Stack = [6, 11]</code>. Gặp <code>−</code>: lấy đỉnh <code>11</code> trừ <code>6</code> được <code>5</code> ⇒ <code>Stack = [5]</code>.</li>
  <li>Đọc <code>3</code>, đọc <code>18</code> ⇒ <code>Stack = [5, 3, 18]</code>. Gặp <code>/</code>: lấy đỉnh <code>18</code> chia <code>3</code> được <code>6</code> ⇒ <code>Stack = [5, 6]</code>.</li>
  <li>Đọc <code>4</code> ⇒ <code>Stack = [5, 6, 4]</code>. Gặp <code>+</code>: lấy đỉnh <code>4</code> cộng <code>6</code> được <code>10</code> ⇒ <code>Stack = [5, 10]</code>.</li>
  <li>Gặp toán tử đầu dãy <code>&#42;</code>: lấy đỉnh <code>10</code> nhân <code>5</code> được kết quả cuối cùng:</li>
</ul>
<div class="math-block">[6, 11] →(−) [5] →(3, 18, /) [5, 6] →(4, +) [5, 10] →(&#42;) [10 × 5] = [50]</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Cả hai phương pháp (thu gọn cụm hạt nhân trên giấy và mô phỏng Stack quét ngược phải → trái của máy tính) đều cho kết quả thống nhất tuyệt đối là <b>50</b>.</p>`
  });

  upgradeDetailedV26('216-3', {
    finalAnswerHtml: `Đáp số chính thức: <b>14 thứ tự</b> xuất bến. Điều phối <code>4</code> toa tàu qua ray cụt Stack gồm <code>4</code> lệnh <code>Push</code> và <code>4</code> lệnh <code>Pop</code> không bao giờ để <code>Pop</code> vượt <code>Push</code>, tương ứng với Số Catalan thứ 4 là <code>C(8, 4) ÷ 5 = 70 ÷ 5 = 14</code> thứ tự.`,
    answerCalcHtml: `Tính theo Số Catalan thứ <code>n = 4</code> (hoặc lấy <code>4! = 24</code> trừ <code>10</code> hoán vị kẹt ray): <code>C<sub>4</sub> = ${frac('1', '4 + 1')} × ${binom(8, 4)} = ${frac('70', '5')} =</code> <b>14 thứ tự</b>.`,
    answerVerifyHtml: `Kiểm chứng đếm trực tiếp theo toa ra đầu tiên: đầu <code>4</code> có <code>1</code> cách, đầu <code>3</code> có <code>3</code> cách, đầu <code>2</code> có <code>5</code> cách, đầu <code>1</code> có <code>5</code> cách; tổng <code>1 + 3 + 5 + 5 = 14</code>.`,
    solutionHtml: `<p><b>Bước 1 (Phát hiện định luật cấm "Lớn – Nhỏ – Vừa" (mẫu 3–1–2) của Donald Knuth trên ray cụt Stack):</b> Bốn toa tàu tiến vào ngã ba từ bên phải theo đúng thứ tự tăng dần <code>1, 2, 3, 4</code>. Hãy tìm hiểu vì sao không phải mọi hoán vị trong <code>4! = 4 × 3 × 2 × 1 = 24</code> thứ tự đều đi qua ray cụt được. Xét ba toa bất kỳ có số hiệu <code>a &lt; b &lt; c</code>:</p>
<ul>
  <li>Giả sử ở đầu ra bên trái, bạn muốn toa lớn nhất <code>c</code> xuất bến <b>trước</b> cả hai toa nhỏ hơn là <code>a</code> và <code>b</code>.</li>
  <li>Vì ở đầu vào bên phải <code>a</code> và <code>b</code> đứng chặn trước mũi <code>c</code>, muốn lấy được <code>c</code> ra thì cả <code>a</code> lẫn <code>b</code> phải đã chui vào nằm chờ trong ray cụt (<code>a</code> vào trước nằm ở dưới đáy, <code>b</code> vào sau đỗ chắn ngay phía trên <code>a</code>)!</li>
  <li>Do đó, sau khi <code>c</code> đã đi qua, toa <code>b</code> nằm trên đỉnh ray cụt <b>bắt buộc phải ra trước toa <code>a</code></b>! Nghĩa là mọi thứ tự có dạng <code>... c ... a ... b ...</code> (Lớn ra trước, rồi tới Nhỏ, rồi mới tới Vừa — gọi là <i>mẫu cấm 312</i>) đều bị kẹt cứng 100%!</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Một thứ tự xuất bến tạo ra được khi và chỉ khi không chứa bất kỳ bộ ba toa <code>a &lt; b &lt; c</code> nào xếp theo kiểu <code>c ... a ... b</code>.</p>
<p><b>Bước 2 (Phân nhóm toàn bộ 24 hoán vị thành 4 nhóm theo Toa tàu xuất bến đầu tiên):</b> Ta chia <code>24</code> hoán vị thành <code>4</code> nhóm rời nhau dựa vào con số đứng đầu dãy xuất bến (mỗi nhóm có <code>3! = 6</code> hoán vị):</p>
<div class="math-block">N<sub>hợp lệ</sub> = N<sub>(1, □, □, □)</sub> + N<sub>(2, □, □, □)</sub> + N<sub>(3, □, □, □)</sub> + N<sub>(4, □, □, □)</sub> = 5 + 5 + 3 + 1 = 14</div>
<p>✅ <b>Chốt Bước 2:</b> Ta kiểm đếm tường minh cả số thứ tự hợp lệ lẫn số thứ tự bị kẹt trong từng nhóm.</p>
<p><b>Bước 3 (Liệt kê và kiểm chứng chi tiết từng nhóm không bỏ sót một hoán vị nào):</b> Xét lần lượt từ nhóm bị ép chặt nhất (toa <code>4</code> ra đầu) tới nhóm thoáng nhất (toa <code>1</code> ra đầu):</p>
<ul>
  <li><b>Nhóm toa <code>4</code> ra đầu <code>(4, □, □, □)</code> (6 hoán vị):</b> Để toa <code>4</code> ra đầu tiên, cả 3 toa <code>1, 2, 3</code> phải nằm chồng khít trong ray cụt theo thứ tự đỉnh xuống đáy <code>3 → 2 → 1</code>. Khi kéo ra chỉ có <b><code>1</code> thứ tự duy nhất</b> là <code>(4, 3, 2, 1)</code> (loại <code>5</code> thứ tự kia).</li>
  <li><b>Nhóm toa <code>3</code> ra đầu <code>(3, □, □, □)</code> (6 hoán vị):</b> Lúc <code>3</code> ra, trong ray cụt đang có <code>2</code> đè trên <code>1</code> nên <code>2</code> bắt buộc ra trước <code>1</code> (toa <code>4</code> chèn vào 1 trong 3 vị trí sau <code>3</code> tùy ý) ⇒ có <b><code>3</code> thứ tự hợp lệ</b>: <code>(3, 4, 2, 1), (3, 2, 4, 1), (3, 2, 1, 4)</code> (loại <code>3</code> thứ tự có 1 trước 2).</li>
  <li><b>Nhóm toa <code>2</code> ra đầu <code>(2, □, □, □)</code> (6 hoán vị):</b> Trong 6 cách xếp <code>{1, 3, 4}</code> phía sau, chỉ có duy nhất bộ <code>(4, 1, 3)</code> vi phạm mẫu Lớn–Nhỏ–Vừa với <code>1 &lt; 3 &lt; 4</code> ⇒ có <code>6 − 1 =</code> <b><code>5</code> thứ tự hợp lệ</b>: <code>(2,1,3,4), (2,1,4,3), (2,3,1,4), (2,3,4,1), (2,4,3,1)</code>.</li>
  <li><b>Nhóm toa <code>1</code> ra đầu <code>(1, □, □, □)</code> (6 hoán vị):</b> Toa <code>1</code> vào rồi ra ngay để lại ray cụt rỗng cho <code>{2, 3, 4}</code>; chỉ có duy nhất bộ <code>(4, 2, 3)</code> vi phạm mẫu Lớn–Nhỏ–Vừa với <code>2 &lt; 3 &lt; 4</code> ⇒ có <code>6 − 1 =</code> <b><code>5</code> thứ tự hợp lệ</b>: <code>(1,2,3,4), (1,2,4,3), (1,3,2,4), (1,3,4,2), (1,4,3,2)</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Tổng số thứ tự xuất bến tạo ra được là <code>1 + 3 + 5 + 5 = 14</code> thứ tự.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Kiểm tra tổng bảo toàn <code>24</code> hoán vị và thử mô phỏng thật một ca khó như <code>(2, 4, 3, 1)</code>:</p>
<ul>
  <li>Số thứ tự hợp lệ (<code>14</code>) cộng số thứ tự bị loại (<code>5 + 3 + 1 + 1 = 10</code>) bằng đúng <code>14 + 10 = 24 = 4!</code> (không trùng, không sót!).</li>
  <li>Chạy thử <code>(2, 4, 3, 1)</code>: <code>Push 1, Push 2, Pop 2 → Push 3, Push 4, Pop 4, Pop 3, Pop 1</code> ra đúng <code>(2, 4, 3, 1)</code> mượt mà 100%!</li>
</ul>
<p>Vậy có tất cả <b>14 thứ tự</b> xuất bến có thể tạo ra được.</p>`,
    secondWayHtml: `<p><b>Bước 1 (Thiết lập song ánh 1 – 1 giữa chuỗi thao tác điều phối tàu và Đường đi lưới Catalan):</b> Mỗi một toa trong <code>4</code> toa tàu muốn đi từ ray phải sang bến trái đều phải trải qua đúng <code>1</code> lệnh <code>Push</code> (vào ray cụt) và đúng <code>1</code> lệnh <code>Pop</code> (ra khỏi ray cụt). Vậy mỗi quy trình điều phối hoàn chỉnh là một chuỗi gồm đúng <code>4</code> chữ <code>Push</code> và <code>4</code> chữ <code>Pop</code>:</p>
<ul>
  <li><b>Điều kiện hợp lệ duy nhất của Stack:</b> Không được thực hiện lệnh <code>Pop</code> khi ray cụt đang rỗng — tức tại mọi thời điểm từ đầu tới cuối, số lệnh <code>Pop</code> đã thực hiện (<code>y</code>) không bao giờ vượt quá số lệnh <code>Push</code> đã thực hiện (<code>x</code>): <code>y ≤ x</code>!</li>
  <li><b>Vì sao hai chuỗi lệnh khác nhau luôn sinh ra hai thứ tự tàu khác nhau?</b> Xét bước đầu tiên mà hai chuỗi lệnh rẽ nhánh (một chuỗi chọn <code>Pop</code> toa đỉnh <code>u</code> ra ngay, chuỗi kia chọn <code>Push</code> thêm toa mới <code>v &gt; u</code> vào đè lên <code>u</code>): ở chuỗi thứ nhất vị trí xuất bến tiếp theo là <code>u</code>, còn ở chuỗi thứ hai vị trí xuất bến tiếp theo chắc chắn là một toa từ <code>v</code> trở lên (<code>≥ v &gt; u</code>) — hai hoán vị đầu ra khác nhau ngay tại vị trí đó!</li>
</ul>
<p><b>Bước 2 (Tính Số Catalan thứ 4 từ công thức đường đi lưới không vượt đường chéo y = x):</b> Nhờ song ánh <code>1 – 1</code>, số thứ tự xuất bến của <code>4</code> toa tàu đúng bằng số lộ trình từ <code>(0, 0)</code> tới <code>(4, 4)</code> không vượt lên trên đường chéo <code>y = x</code> (Số Catalan <code>C<sub>4</sub></code>):</p>
<div class="math-block">C<sub>4</sub> = ${binom(8, 4)} − ${binom(8, 3)} = ${frac('1', '4 + 1')} × ${binom(8, 4)} = ${frac('1', '5')} × ${frac('8 × 7 × 6 × 5', '4 × 3 × 2 × 1')} = ${frac('70', '5')} = 14</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Kiểm tra nhanh công thức Catalan <code>C<sub>n</sub></code> cho số toa nhỏ hơn: với <code>n = 1</code> toa có <code>C<sub>1</sub> = 1</code>; với <code>n = 2</code> toa có <code>C<sub>2</sub> = 2</code>; với <code>n = 3</code> toa có <code>C<sub>3</sub> = 5</code> (đúng <code>3! − 1 = 5</code>, chỉ cấm duy nhất <code>3–1–2</code>); và với <code>n = 4</code> toa chính xác là <b>14 thứ tự</b>!</p>`
  });

  upgradeDetailedV26('216-4', {
    finalAnswerHtml: `Đáp số chính thức: <b>13</b> (hay <b>x = 13</b>). Mô phỏng ngăn xếp <code>Stack</code> chứa ẩn <code>x</code> trên biểu thức Hậu tố cho nhánh đầu là <code>3(x + 4) = 3x + 12</code>, trừ đi nhánh sau <code>2x</code> còn lại <code>x + 12</code>; giải phương trình <code>x + 12 = 25</code> tìm được <code>x = 13</code>.`,
    answerCalcHtml: `Biên dịch biểu thức Hậu tố sang đại số: <code>(x + 4) × 3 − (x × 2) = 25</code> <code>⇒ 3x + 12 − 2x = 25</code> <code>⇒ x + 12 = 25</code> <code>⇒ x =</code> <b>13</b>.`,
    answerVerifyHtml: `Thử lại trực tiếp <code>x = 13</code> vào dãy Hậu tố <code>13 4 + 3 &#42; 13 2 &#42; −</code>: Stack chạy <code>[13, 4] → [17] → [51] → [51, 13, 2] → [51, 26] → 51 − 26 = 25</code> khớp đề gốc!`,
    solutionHtml: `<p><b>Bước 1 (Mô phỏng Ngăn xếp Stack tượng trưng chứa ẩn x qua 5 phần tử đầu tiên):</b> Để giải phương trình ẩn <code>x</code> nằm bên trong biểu thức Hậu tố <code>x &nbsp; 4 &nbsp; + &nbsp; 3 &nbsp; &#42; &nbsp; x &nbsp; 2 &nbsp; &#42; &nbsp; −</code> (với <code>&#42;</code> là phép nhân), ta chạy ngăn xếp <code>Stack</code> từ trái sang phải y hệt như với các con số, nhưng giữ nguyên biểu thức đại số của <code>x</code> trong từng ô của Stack:</p>
<ul>
  <li><b>Đọc <code>x</code> rồi đọc <code>4</code>:</b> Đẩy lần lượt hai toán hạng vào ngăn xếp ⇒ <code>Stack = [x, &nbsp; 4]</code>.</li>
  <li><b>Gặp dấu <code>+</code>:</b> Cộng hai phần tử trên đỉnh thành tổng <code>(x + 4)</code> ⇒ <code>Stack = [x + 4]</code>.</li>
  <li><b>Đọc số <code>3</code>:</b> Đẩy <code>3</code> lên đỉnh bên phải ⇒ <code>Stack = [x + 4, &nbsp; 3]</code>.</li>
  <li><b>Gặp dấu nhân <code>&#42;</code> thứ nhất:</b> Nhân cả biểu thức <code>(x + 4)</code> với <code>3</code> theo tính chất phân phối (<code>3 × x + 3 × 4 = 3x + 12</code>) ⇒ <code>Stack = [3x + 12]</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Kết thúc 5 phần tử đầu tiên, dưới đáy Stack đang lưu biểu thức bậc nhất <code>3x + 12</code>.</p>
<p><b>Bước 2 (Mô phỏng tiếp 4 phần tử cuối x  2  *  − và thiết lập phương trình đại số):</b> Giữ nguyên <code>3x + 12</code> ở đáy Stack, ta đọc tiếp <code>4</code> phần tử còn lại:</p>
<ul>
  <li><b>Đọc <code>x</code> rồi đọc <code>2</code>:</b> Đẩy nối tiếp cả hai lên trên ⇒ <code>Stack = [3x + 12, &nbsp; x, &nbsp; 2]</code> (lúc này Stack có 3 phần tử).</li>
  <li><b>Gặp dấu nhân <code>&#42;</code> thứ hai:</b> Chỉ rút đúng <b><code>2</code> phần tử ngoài cùng bên phải</b> là <code>x</code> và <code>2</code> để nhân thành <code>2x</code> ⇒ <code>Stack = [3x + 12, &nbsp; 2x]</code>.</li>
  <li><b>Gặp dấu trừ <code>−</code> cuối cùng:</b> Lấy phần tử đứng trước trừ đi phần tử đứng sau trên đỉnh: <code>(3x + 12) − 2x</code>. Theo giả thiết kết quả này bằng <code>25</code>:</li>
</ul>
<div class="math-block">(3x + 12) − 2x = 25 &nbsp;⇔&nbsp; (3 − 2)x + 12 = 25 &nbsp;⇔&nbsp; x + 12 = 25</div>
<p>✅ <b>Chốt Bước 2:</b> Toàn bộ biểu thức Hậu tố thu gọn thành phương trình bậc nhất cực gọn <code>x + 12 = 25</code>.</p>
<p><b>Bước 3 (Giải phương trình bậc nhất tuần tự từng dòng tìm ẩn số x):</b> Ta hoàn tất các bước biến đổi đại số:</p>
<ul>
  <li><b>Thu gọn các hạng tử đồng dạng chứa <code>x</code>:</b> <code>3x − 2x = 1x = x</code>, vế trái còn lại <code>x + 12</code>.</li>
  <li><b>Chuyển hằng số <code>+12</code> sang vế phải (trừ hai vế cho <code>12</code>):</b> <code>x = 25 − 12 = 13</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 3:</b> Giá trị duy nhất của ẩn số <code>x</code> là <code>x = 13</code>.</p>
<p><b>Bước 4 (Thử lại vào đề gốc &amp; Kết luận):</b> Thay trực tiếp con số <code>x = 13</code> vào biểu thức Hậu tố ban đầu thành <code>13 &nbsp; 4 &nbsp; + &nbsp; 3 &nbsp; &#42; &nbsp; 13 &nbsp; 2 &nbsp; &#42; &nbsp; −</code> và chạy máy Stack thuần số từ đầu đến cuối:</p>
<ul>
  <li>Đọc <code>13, 4, +</code> được <code>[17]</code>; đọc <code>3, &#42;</code> được <code>[17 × 3] = [51]</code>.</li>
  <li>Đọc <code>13, 2, &#42;</code> được <code>[51, 26]</code>; gặp dấu <code>−</code> cuối tính <code>51 − 26 = 25</code> (bằng đúng <code>25</code> không sai một đơn vị!).</li>
</ul>
<p>Vậy giá trị của ẩn số cần tìm là <b>x = 13</b> (nhập <b>13</b>).</p>`,
    secondWayHtml: `<p><b>Bước 1 (Nhận diện bản chất hàm số bậc nhất f(x) = Ax + B của biểu thức Stack):</b> Một tuyệt chiêu kiểm chứng cực nhanh trong phòng thi ACSL mà không sợ nhân phân phối nhầm dấu là quan sát bậc của ẩn <code>x</code> trong dãy <code>x &nbsp; 4 &nbsp; + &nbsp; 3 &nbsp; &#42; &nbsp; x &nbsp; 2 &nbsp; &#42; &nbsp; −</code>:</p>
<ul>
  <li>Ở nhánh đầu, <code>x</code> chỉ cộng với hằng số <code>4</code> rồi nhân với hằng số <code>3</code>; ở nhánh sau, <code>x</code> chỉ nhân với hằng số <code>2</code>; cuối cùng hai nhánh bậc nhất trừ cho nhau (hoàn toàn không có phép nhân <code>x × x</code> hay phép chia cho <code>x</code>!).</li>
  <li>Do đó, kết quả cuối cùng của Stack chắc chắn là một biểu thức bậc nhất có dạng <code>f(x) = A × x + B</code> với hai hệ số cố định <code>A, B</code>!</li>
</ul>
<p><b>Bước 2 (Thay thử hai giá trị số siêu nhỏ x = 0 và x = 1 để tìm ngay A, B và giải f(x) = 25):</b> Ta chỉ việc chạy Stack bằng số học thuần túy tại hai điểm mẫu <code>x = 0</code> và <code>x = 1</code>:</p>
<ul>
  <li><b>Thử với <code>x = 0</code>:</b> Dãy <code>0  4  +  3  &#42;  0  2  &#42;  −</code> cho nhánh đầu <code>(0 + 4) × 3 = 12</code>, nhánh sau <code>0 × 2 = 0</code>, hiệu <code>f(0) = 12 − 0 = 12</code> ⇒ từ <code>A × 0 + B = 12</code> suy ra ngay <code>B = 12</code>!</li>
  <li><b>Thử với <code>x = 1</code>:</b> Dãy <code>1  4  +  3  &#42;  1  2  &#42;  −</code> cho nhánh đầu <code>(1 + 4) × 3 = 15</code>, nhánh sau <code>1 × 2 = 2</code>, hiệu <code>f(1) = 15 − 2 = 13</code> ⇒ từ <code>A × 1 + 12 = 13</code> suy ra ngay <code>A = 1</code>!</li>
</ul>
<div class="math-block">f(x) = 1 × x + 12 = x + 12 = 25 &nbsp;⇒&nbsp; x = 25 − 12 = 13</div>
<p><b>Bước 3 (Đối chiếu đáp số &amp; Kiểm chứng chéo):</b> Phương pháp nội suy bậc nhất qua hai điểm <code>x = 0</code> và <code>x = 1</code> tái tạo chính xác biểu thức <code>x + 12</code> của Cách 1 và xác nhận 100% nghiệm <b>x = 13</b>.</p>`
  });


})();
