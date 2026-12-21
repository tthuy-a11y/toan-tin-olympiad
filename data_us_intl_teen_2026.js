/* ==========================================================================
   V13 — FULL 176-PROBLEM AUDIT COMPLETION (32 ĐỀ 4 MULTI-WAY SOLUTIONS)
   + 4 NEW ICONIC US TEEN & INTERNATIONAL YOUTH OLYMPIAD ARCHETYPES (112, 212, 312, 412)
   + INTERACTIVE US & INTERNATIONAL YOUTH CONTEST ATLAS (48 DẠNG × 4 ĐỀ = 192 ĐỀ)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;
  const PED = window.PEDAGOGY_UPGRADE_128 || (window.PEDAGOGY_UPGRADE_128 = {});

  function extendPed(key, extra) {
    PED[key] = Object.assign({}, PED[key] || {}, extra);
  }

  // ==========================================================================
  // PHẦN 1: HOÀN THIỆN ĐA HƯỚNG GIẢI (secondWayHtml) & CHIẾN LƯỢC TƯ DUY (thinkingHtml)
  // CHO TOÀN BỘ 32 ĐỀ SỐ 4 (101-4..108-4, 201-4..208-4, 301-4..308-4, 401-4..408-4)
  // ==========================================================================
  const EXAM4_UPGRADES = {
    '101-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tách nhân tố chẵn khỏi nhân tố lẻ:</b> Mọi số nguyên dương <code>n</code> đều phân tích duy nhất thành <span class="m-inline">n = 2<sup>a</sup> · m</span> với <code>m</code> lẻ. Vì các học sinh số chẵn nghỉ hết nên thừa số <span class="m-inline">2<sup>a</sup></span> đứng ngoài cuộc, chỉ riêng các ước của <code>m</code> mới chạm vào tủ <code>n</code>!</li>
          <li><b>Từ "m có lẻ ước" ra 2 họ số rời nhau:</b> Điều kiện <code>m = k²</code> (chính phương lẻ) kết hợp với <code>a</code> chẵn sinh ra họ <span class="m-inline">u²</span>, còn kết hợp với <code>a</code> lẻ sinh ra thêm họ mới <span class="m-inline">2v²</span>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Phân nhóm theo bậc lũy thừa của 2 từ <code>2⁰</code> đến <code>2⁶</code> — Không thể trùng hay sót!):</b> Tủ <span class="m-inline">n = 2<sup>a</sup> · k²</span> (với <code>k</code> lẻ) ≤ 100 được đếm trực tiếp theo từng tầng <code>a = 0..6</code>:<br/>
        • <code>a = 0</code> (<span class="m-inline">k² ≤ 100</span>, <code>k</code> lẻ): <code>k ∈ {1, 3, 5, 7, 9}</code> → <b>5</b> tủ (<code>1, 9, 25, 49, 81</code>).<br/>
        • <code>a = 1</code> (<span class="m-inline">2k² ≤ 100 ⇔ k² ≤ 50</span>): <code>k ∈ {1, 3, 5, 7}</code> → <b>4</b> tủ (<code>2, 18, 50, 98</code>).<br/>
        • <code>a = 2</code> (<span class="m-inline">4k² ≤ 100 ⇔ k² ≤ 25</span>): <code>k ∈ {1, 3, 5}</code> → <b>3</b> tủ (<code>4, 36, 100</code>).<br/>
        • <code>a = 3</code> (<span class="m-inline">8k² ≤ 100 ⇔ k² ≤ 12</span>): <code>k ∈ {1, 3}</code> → <b>2</b> tủ (<code>8, 72</code>).<br/>
        • <code>a = 4, 5, 6</code> (<span class="m-inline">k = 1</span>): cho <code>16, 32, 64</code> → <b>3</b> tủ.<br/>
        Tổng cộng: <span class="m-inline">5 + 4 + 3 + 2 + 3 = <b>17 chiếc tủ mở</b></span>!</p>
      `
    },
    '102-4': {
      thinkingHtml: `
        <ol>
          <li><b>Nguyên tắc giữ cầu nối chung khi mẫu có 3 thừa số:</b> Với <span class="m-inline">k(k+1)(k+2)</span>, hai số hạng liên tiếp dùng chung cặp <span class="m-inline">(k+1)(k+2)</span>, nên ta phải tách thành hiệu của hai phân số có <b>tích 2 thừa số</b> dưới mẫu!</li>
          <li><b>Kiểm soát hệ số cân bằng tử số:</b> Hiệu hai đầu mút <span class="m-inline">(k + 2) − k = 2</span> sinh ra thừa số <code>2</code> trên tử, do đó phải nhân <span class="m-inline">1/2</span> ở ngoài ngoặc.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tìm công thức tổng quát quy nạp <code>Tₙ</code> từ 2 số hạng đầu — Mẹo MATHCOUNTS Target):</b> Tính thử hai tổng riêng phần đầu tiên theo mẫu số <span class="m-inline">4(n + 1)(n + 2)</span>:<br/>
        • <code>n = 1</code>: <span class="m-inline">T₁ = ${frac('1','6')} = ${frac('1 × 4','4 × 2 × 3')}</span>;<br/>
        • <code>n = 2</code>: <span class="m-inline">T₂ = ${frac('1','6')} + ${frac('1','24')} = ${frac('5','24')} = ${frac('2 × 5','4 × 3 × 4')}</span>.<br/>
        Phát hiện ngay công thức tổng quát <span class="m-inline">Tₙ = ${frac('n(n + 3)','4(n + 1)(n + 2)')}</span> (dễ dàng chứng minh bằng quy nạp <span class="m-inline">Tₙ − Tₙ₋₁ = ${frac('1','n(n+1)(n+2)')}</span>). Thay <code>n = 18</code> ra ngay trong 3 giây: <span class="m-inline">T₁₈ = ${frac('18 × 21','4 × 19 × 20')} = ${frac('9 × 21','2 × 380')} = <b>${frac('189','760')}</b></span>!</p>
      `
    },
    '103-4': {
      thinkingHtml: `
        <ol>
          <li><b>Theo dõi số lần đếm của lõi trung tâm:</b> Khi cộng 3 vòng đơn <code>|A| + |B| + |C|</code> rồi trừ 3 phần giao đôi, những bạn học đúng 1 môn hoặc đúng 2 môn đều đã được đếm chuẩn <code>1</code> lần, riêng bạn học cả 3 môn bị đếm <code>3 − 3 = 0</code> lần!</li>
          <li><b>Tách phần tử ngoại lai trước tiên:</b> Trừ <code>4</code> bạn không học môn nào khỏi <code>60</code> bạn để chốt <code>|A ∪ B ∪ C| = 56</code> trước khi thay công thức.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đặt ẩn trực tiếp trên 7 miền rời nhau của Sơ đồ Venn):</b> Gọi <code>x</code> là số bạn học cả 3 lớp ở lõi tâm. Khi đó:<br/>
        • Ba cánh hoa giao đúng 2 môn lần lượt là: Toán–Python = <code>15 − x</code>, Python–Robot = <code>12 − x</code>, Toán–Robot = <code>14 − x</code>.<br/>
        • Riêng môn Toán (chỉ 1 môn) = <span class="m-inline">32 − [(15 − x) + (14 − x) + x] = 3 + x</span>.<br/>
        • Cộng toàn bộ vòng tròn Toán (32 bạn) + phần ngoài Toán của Python (<span class="m-inline">28 − 15 = 13</span>) + phần chỉ riêng Robot (<span class="m-inline">26 − [(14 − x) + (12 − x) + x] = x</span>):<br/>
        Tổng hợp 3 vòng = <span class="m-inline">32 + 13 + x = 45 + x = 56 ⇒ x = <b>11 học sinh</b></span>!</p>
      `
    },
    '104-4': {
      thinkingHtml: `
        <ol>
          <li><b>Xem bậc thang cuốn như dòng nước trôi đều:</b> Số bậc thang lộ ra từ đáy lên đỉnh cố định bằng <code>L</code>. Mỗi giây tổng số bậc đi lên bằng <i>(số bậc An tự bước) + (số bậc thang tự trồi lên)</i>.</li>
          <li><b>So sánh phần bù trừ giữa 2 lần đi:</b> An bước ít đi bao nhiêu bậc thì thang cuốn phải chạy bù bấy nhiêu bậc trong khoảng thời gian chênh lệch!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Suy luận chênh lệch trực tiếp không cần đặt phương trình đại số):</b><br/>
        • Lần 1 (12 giây): An tự bước được <span class="m-inline">2 × 12 = 24</span> bậc.<br/>
        • Lần 2 (18 giây): An chỉ tự bước được <span class="m-inline">1 × 18 = 18</span> bậc (hụt đi <code>24 − 18 = 6</code> bậc).<br/>
        Sở dĩ An bước ít hơn <code>6</code> bậc mà vẫn lên tới đỉnh là vì ở Lần 2 An đứng trên thang lâu hơn <code>18 − 12 = 6</code> giây, được thang tự đẩy bù 6 bậc đó ⇒ Tốc độ thang chạy là <span class="m-inline">6 ÷ 6 = 1 bậc/giây</span>.<br/>
        Vậy trong 12 giây ở Lần 1, thang đẩy giúp <code>12</code> bậc, tổng cộng thang có <span class="m-inline">24 + 12 = <b>36 bậc</b></span>!</p>
      `
    },
    '105-4': {
      thinkingHtml: `
        <ol>
          <li><b>Phát hiện quy luật ngầm của cặp (Số chia, Số dư):</b> Ba cặp <code>(3, 1), (5, 2), (7, 3)</code> có số dư bằng một nửa số chia trừ <code>0.5</code>! Do đó chỉ cần <b>nhân đôi <code>N</code> thành <code>2N</code></b>, các số dư lập tức biến thành <code>(2, 4, 6)</code> — đều thiếu đúng <code>1</code> đơn vị!</li>
          <li><b>Kiểm tra tính chẵn lẻ khi chia ngược cho 2:</b> Vì <code>2N + 1</code> luôn là số lẻ nên chỉ nhận bội lẻ của <code>BCNN(3, 5, 7) = 105</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Sàng bậc thang từ mô-đun lớn nhất 7 → 5 → 3 chuẩn tự luận):</b><br/>
        • Các số chia <code>7</code> dư <code>3</code> có dạng <span class="m-inline">N = 7k + 3</span>. Để <code>N</code> chia <code>5</code> dư <code>2</code>, thử <code>k ∈ {0, 1, 2}</code> thấy ngay <code>k = 2</code> cho <span class="m-inline">N = 17</span> (chia 7 dư 3 và chia 5 dư 2 ✓!). Vậy <span class="m-inline">N = 35m + 17</span>.<br/>
        • Tiếp tục cần <span class="m-inline">35m + 17 ≡ 1 (mod 3) ⇔ (−1)m + 2 ≡ 1 (mod 3) ⇔ m ≡ 1 (mod 3)</span>, đặt <span class="m-inline">m = 3t + 1</span>:<br/>
        <span class="m-inline">N = 35(3t + 1) + 17 = 105t + 52</span>. Với <span class="m-inline">100 ≤ N ≤ 200</span>, chọn <code>t = 1</code> thu được ngay <span class="m-inline">N = 105 + 52 = <b>157 quyển sách</b></span>!</p>
      `
    },
    '106-4': {
      thinkingHtml: `
        <ol>
          <li><b>Quy diện tích về tỉ số đoạn thẳng không phụ thuộc kích thước cạnh:</b> Dù không biết riêng chiều dài <code>a</code> và chiều rộng <code>b</code>, tích <code>a·b = 120</code> đã khóa chặt tỉ số <span class="m-inline">AM/AB = 2·S(ADM)/(ab)</span> và <span class="m-inline">CN/CB = 2·S(DCN)/(ab)</span>!</li>
          <li><b>Lấy phần bù của 3 tam giác vuông góc:</b> Biết tỉ số phần còn lại <code>MB/AB</code> và <code>BN/BC</code> sẽ tính được ngay diện tích tam giác góc thứ ba <code>△MBN</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Phép biến hình Co giãn Đẳng tích — Chọn hình chữ nhật chuẩn <code>10 × 12</code>!):</b> Phép co chiều ngang đi <code>k</code> lần và giãn chiều dọc lên <code>k</code> lần biến mọi hình chữ nhật diện tích <code>120</code> về hình chữ nhật <code>AB = 10 cm, BC = 12 cm</code> mà <b>bảo toàn 100% diện tích mọi tam giác bên trong</b>! Trên hình <code>10 × 12</code>:<br/>
        • <span class="m-inline">S<sub>ADM</sub> = ½ · 12 · AM = 24 ⇒ AM = 4 cm ⇒ MB = 10 − 4 = 6 cm</span>.<br/>
        • <span class="m-inline">S<sub>DCN</sub> = ½ · 10 · CN = 30 ⇒ CN = 6 cm ⇒ BN = 12 − 6 = 6 cm</span>.<br/>
        • <span class="m-inline">S<sub>MBN</sub> = ½ · 6 · 6 = 18 cm² ⇒ S<sub>DMN</sub> = 120 − (24 + 30 + 18) = <b>48 cm²</b></span>!</p>
      `
    },
    '107-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tách riêng phần thay đổi bậc hàng:</b> Khi chèn chữ số <code>0</code> vào giữa <span class="m-inline">ab</span> thành <span class="m-inline">a0b</span>, chữ số đơn vị <code>b</code> đứng yên, chỉ có chữ số chục <code>10a</code> nhảy lên thành <code>100a</code> (tăng thêm đúng <code>90a</code>)!</li>
          <li><b>Dùng tính nguyên tố cùng nhau khóa chữ số:</b> Rút gọn về tỉ số tối giản giữa hai chữ số <code>a, b ∈ {0..9}</code> sẽ cho nghiệm duy nhất.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Lập luận phần tăng thêm <code>8 lần</code> số ban đầu — Giải nhẩm 10 giây):</b> Số mới <span class="m-inline">a0b</span> gấp <code>9</code> lần số cũ <span class="m-inline">ab</span>, nghĩa là phần giá trị <b>tăng thêm</b> bằng đúng <b>8 lần</b> số ban đầu! Mặt khác, phép chèn số <code>0</code> chỉ đẩy chữ số <code>a</code> từ hàng chục (<code>10a</code>) lên hàng trăm (<code>100a</code>), tức tăng thêm <span class="m-inline">100a − 10a = 90a</span>:<br/>
        <span class="m-inline">8 × (ab) = 90a ⇒ 4 × (ab) = 45a</span>. Vì <span class="m-inline">ƯCLN(4, 45) = 1</span> và <code>1 ≤ a ≤ 9</code> nên <code>a</code> bắt buộc chia hết cho <code>4</code> (<span class="m-inline">a ∈ {4, 8}</span>):<br/>
        • <code>a = 4 ⇒ ab = 45</code> (hợp lệ ✓!).<br/>
        • <code>a = 8 ⇒ ab = 90</code> (chữ số hàng chục là 9 ≠ 8, loại!). Vậy đáp số duy nhất là <b>45</b>!</p>
      `
    },
    '108-4': {
      thinkingHtml: `
        <ol>
          <li><b>Xử lý điều kiện cấm hai phần tử kề nhau:</b> Khi cố định số xu Bạc <code>s</code> và số xu Vàng <code>g</code>, ta xếp toàn bộ các xu Vàng ra trước tạo thành <code>g + 1</code> khe xen kẽ, rồi đặt mỗi xu Bạc vào tối đa 1 khe!</li>
          <li><b>Góc nhìn Quy hoạch động ghép khối:</b> Mọi xu Bạc (trừ khi nằm dưới đáy cùng) đều phải có ít nhất 1 xu Vàng lót ngay dưới nó thành khối gộp <code>4 mm</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Quy hoạch động Truy hồi <code>F(h) = F(h−1) + F(h−4)</code> chuẩn Chuyên Tin):</b> Gọi <code>F(h)</code> là số cột xu hợp lệ cao <code>h mm</code>. Xét đồng xu đặt ở <b>trên đỉnh cùng</b>:<br/>
        • Nếu đỉnh là <b>xu Vàng (1 mm)</b>: phần dưới cao <code>h − 1</code> hợp lệ bất kỳ → có <code>F(h − 1)</code> cách.<br/>
        • Nếu đỉnh là <b>xu Bạc (3 mm)</b>: với <code>h ≥ 4</code>, ngay dưới nó bắt buộc phải là <b>xu Vàng (1 mm)</b> (tạo thành cụm <code>4 mm</code>), phần dưới cao <code>h − 4</code> hợp lệ bất kỳ → có <code>F(h − 4)</code> cách.<br/>
        Khởi tạo <code>F(0)=1, F(1)=1, F(2)=1, F(3)=2</code> (<code>VVV</code> hoặc <code>B</code>), tính nối tiếp:<br/>
        <code>F(4) = 2+1 = 3</code> → <code>F(5) = 3+1 = 4</code> → <code>F(6) = 4+1 = 5</code> → <code>F(7) = 5+2 = 7</code> → <code>F(8) = 7+3 = 10</code> → <code>F(9) = 10 + 4 = <b>14 cách</b></code>!</p>
      `
    },
    '201-4': {
      thinkingHtml: `
        <ol>
          <li><b>Thiết kế "Chuồng hình học" từ con số mục tiêu 5 cm:</b> Trong nguyên lý Dirichlet hình học, nếu muốn ép khoảng cách hai điểm <code>≤ d</code>, ta phải phân hoạch miền lớn thành ít mảnh nhỏ nhất sao cho <b>đường kính (khoảng cách xa nhất) của mỗi mảnh đều <code>≤ d</code></b>!</li>
          <li><b>Nhận diện bộ ba Pythagore 3–4–5:</b> Chia đôi cả hai cạnh <code>6 cm</code> và <code>8 cm</code> cho ta đúng 4 hình chữ nhật con <code>3 × 4</code> có đường chéo <code>5 cm</code>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Phủ bằng 4 hình tròn bán kính <code>R = 2.5 cm</code> &amp; Đối chứng 4 góc):</b><br/>
        • <i>Chứng minh <code>4</code> điểm chưa đủ:</i> Đặt 4 điểm tại 4 đỉnh <code>(0,0), (8,0), (0,6), (8,6)</code>; các khoảng cách đôi một là <code>6 cm, 8 cm, 10 cm</code> đều lớn hơn <code>5 cm</code>!<br/>
        • <i>Chứng minh <code>5</code> điểm luôn đủ bằng hình tròn ngoại tiếp:</i> Mỗi ô chữ nhật con <code>3 × 4</code> nội tiếp trọn vẹn trong một hình tròn tâm tại tâm ô và bán kính <span class="m-inline">R = 2.5 cm</span> (đường kính <code>2R = 5 cm</code>). Bốn hình tròn đường kính <code>5 cm</code> phủ kín toàn bộ bảng <code>6 × 8</code>, nên khi đặt <b>5 điểm</b> chắc chắn có 1 hình tròn chứa ≥ 2 điểm, khoảng cách giữa chúng không vượt quá đường kính <code>5 cm</code>!</p>
      `
    },
    '202-4': {
      thinkingHtml: `
        <ol>
          <li><b>Bản chất bất biến tiền tố của đường đi Catalan:</b> Điều kiện <code>y ≤ x</code> tại mọi ngã tư có nghĩa là tại mọi thời điểm, <i>tổng số bước lên Bắc không bao giờ vượt quá tổng số bước sang Đông</i> — giống hệt quy tắc mở ngoặc <code>(</code> và đóng ngoặc <code>)</code> hợp lệ!</li>
          <li><b>Hai vũ khí song hành:</b> Lưới nhỏ (<code>n ≤ 6</code>) cộng bảng tam giác dưới trong 20 giây; lưới tổng quát dùng đối xứng gương André <span class="m-inline">Cₙ = C(2n, n)/(n + 1)</span>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Công thức Truy hồi Phân tích Đích chạm Đường chéo đầu tiên của Catalan):</b> Gọi <span class="m-inline">C<sub>n</sub></span> là số đường Catalan từ <code>(0,0)</code> tới <code>(n,n)</code> (<span class="m-inline">C₀ = 1</span>). Xét điểm đầu tiên <span class="m-inline">(k, k)</span> (với <span class="m-inline">1 ≤ k ≤ n</span>) mà Robot chạm lại vào đường chéo <code>y = x</code>: bước đầu bắt buộc là sang Đông <code>(1,0)</code>, bước vào <code>(k,k)</code> bắt buộc là từ dưới lên <code>(k, k−1)</code>, phần giữa là đường Catalan cỡ <span class="m-inline">k − 1</span>, phần sau là cỡ <span class="m-inline">n − k</span>:<br/>
        <span class="m-inline">Cₙ = ∑ C<sub>k−1</sub>·C<sub>n−k</sub></span> ⇒ <code>C₁ = 1</code>, <code>C₂ = 2</code>, <code>C₃ = 1·2 + 1·1 + 2·1 = 5</code>, <code>C₄ = 14</code>, và <span class="m-inline">C₅ = 1·14 + 1·5 + 2·2 + 5·1 + 14·1 = 14 + 5 + 4 + 5 + 14 = <b>42 lộ trình</b></span>!</p>
      `
    },
    '203-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tách biệt thao tác "Múc ra" và thao tác "Rót bù":</b> Khi múc ra <code>100 ml</code> từ bình đã khuấy đều, nồng độ phần còn lại <i>không đổi</i>, nhưng khối lượng muối thực tế giảm đi đúng tỉ lệ thể tích <code>1/4</code>!</li>
          <li><b>Theo dõi số gam chất tan nguyên chất:</b> Chuyển từ phần trăm sang số gam muối giúp biến bài toán phân số lồng nhau thành phép cộng trừ số nguyên cực đơn giản.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tính trực tiếp theo khối lượng gam muối nguyên chất — Không sợ nhầm tỉ lệ!):</b><br/>
        • Ban đầu bình <code>400 ml</code> (<code>20%</code>) chứa: <span class="m-inline">400 × 20% = 80 g</span> muối.<br/>
        • <b>Lần 1:</b> Đổ đi <code>100/400 = 1/4</code> bình làm mất <code>20 g</code> muối, còn lại <code>60 g</code> muối (rót nước lọc 0% không thêm gam muối nào).<br/>
        • <b>Lần 2:</b> Lại đổ đi <code>1/4</code> bình làm mất <code>60 ÷ 4 = 15 g</code> muối (còn <code>45 g</code>), rồi rót thêm <code>100 ml</code> dung dịch <code>35%</code> mang vào <span class="m-inline">100 × 35% = 35 g</span> muối mới.<br/>
        Tổng lượng muối cuối cùng là <span class="m-inline">45 + 35 = 80 g</span> trong <code>400 ml</code> ⇒ Nồng độ = <span class="m-inline">80 / 400 = <b>20%</b></span>!</p>
      `
    },
    '204-4': {
      thinkingHtml: `
        <ol>
          <li><b>Xử lý mặt bị khóa (trần &amp; sàn không thể đi qua):</b> Khác với chiếc hộp lơ lửng có 6 mặt tự do, chiếc cột nối kịch trần chỉ cho phép kiến bò qua <b>các mặt tường thẳng đứng</b> xung quanh cột!</li>
          <li><b>So sánh 2 chiều quấn quanh cột:</b> Từ góc trước-trái sang góc sau-phải đều phải đi qua đúng 1 mặt rộng (<code>16 dm</code>) + 1 mặt sâu (<code>8 dm</code>), trải phẳng thành một dải chữ nhật duy nhất rộng <code>24 dm</code>, cao <code>7 dm</code>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tối ưu hóa đại số vị trí điểm vượt cạnh đứng <code>P(0, y)</code> bằng Bất đẳng thức Minkowski):</b> Giả sử con kiến bò qua cạnh đứng chung ở độ cao <code>z</code> (<span class="m-inline">0 ≤ z ≤ 7</span>): quãng đường trên tường trước rộng <code>16 dm</code> là <span class="m-inline">√(16² + z²)</span> và trên tường bên rộng <code>8 dm</code> là <span class="m-inline">√(8² + (7 − z)²)</span>. Theo bất đẳng thức Minkowski (cộng vectơ <span class="m-inline">(16, z) + (8, 7 − z) = (24, 7)</span>):<br/>
        <span class="m-inline">L(z) = √(16² + z²) + √(8² + (7 − z)²) ≥ √((16 + 8)² + (z + 7 − z)²) = √(24² + 7²) = √625 = <b>25 dm</b></span> (dấu bằng đạt tại <span class="m-inline">z = ${frac('16','24')} × 7 = ${frac('14','3')} dm</span>)!</p>
      `
    },
    '205-4': {
      thinkingHtml: `
        <ol>
          <li><b>Biến tổng nhiều đoạn gấp khúc thành 1 cạnh huyền duy nhất:</b> Phép đối xứng gương bảo toàn độ dài tuyệt đối, nên tổng quãng đường zíc-zắc trong phòng thật bằng chính độ dài đoạn thẳng nối <code>(0,0)</code> tới góc phòng ảo đầu tiên!</li>
          <li><b>Tìm góc ảo bằng phương trình đồng bộ bội số:</b> Điểm <code>(8m, 9n)</code> nằm trên tia <span class="m-inline">y = (3/4)x</span> kéo theo <code>3n = 2m ⇒ m = 3, n = 2</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tính trực tiếp độ dài từng đoạn phản xạ trong phòng thật để kiểm chứng):</b> Tia laser bay theo vectơ vận tốc đơn vị tỉ lệ <code>(4, 3)</code> (cứ đi ngang <code>4 m</code>, dọc <code>3 m</code> thì quãng đường chéo dài <span class="m-inline">√(4² + 3²) = 5 m</span>!):<br/>
        • Chặng 1: <code>(0,0) → (8, 6)</code> (chạm tường phải): dài <code>2 × 5 = 10 m</code>.<br/>
        • Chặng 2: <code>(8,6) → (4, 9)</code> (chạm tường trên): ngang 4, dọc 3 → dài <code>5 m</code>.<br/>
        • Chặng 3: <code>(4,9) → (0, 6)</code> (chạm tường trái): ngang 4, dọc 3 → dài <code>5 m</code>.<br/>
        • Chặng 4: <code>(0,6) → (8, 0)</code> (trúng góc <code>B(8,0)</code>!): ngang 8, dọc 6 → dài <code>10 m</code>.<br/>
        Cộng 4 chặng: <span class="m-inline">10 + 5 + 5 + 10 = <b>30 mét</b></span> (khớp tuyệt đối)!</p>
      `
    },
    '206-4': {
      thinkingHtml: `
        <ol>
          <li><b>Bất biến đồ thị hai phía của Quân Mã:</b> Mọi nước đi chữ L (<code>±1, ±2</code>) đều làm tổng tọa độ <code>r + c</code> thay đổi một số lẻ, nên đồ thị nước đi quân Mã luôn là <b>đồ thị hai phía (Đen ↔ Trắng)</b>!</li>
          <li><b>Định lý Chu trình Chẵn:</b> Trong mọi đồ thị hai phía, bất kỳ chu trình khép kín nào quay về đỉnh xuất phát cũng bắt buộc có độ dài <b>CHẴN</b> — trong khi bàn cờ <code>5 × 5</code> có <code>25</code> ô (số lẻ)!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đếm trực tiếp số lượng ô Đen và ô Trắng trên bàn 5×5):</b> Tô màu bàn cờ <code>5 × 5</code> sao cho 4 góc là màu Đen: trên bàn có <b><code>13</code> ô Đen</b> và chỉ có <b><code>12</code> ô Trắng</b>. Giả sử tồn tại một chu trình khép kín 25 bước đi qua mỗi ô đúng 1 lần; vì màu các ô trên chu trình phải xen kẽ <code>Đen – Trắng – Đen – Trắng – ···</code> khép vòng tròn nên số ô Đen bắt buộc phải <b>bằng đúng số ô Trắng</b>! Nhưng <code>13 ≠ 12</code> (mâu thuẫn trực tiếp) ⇒ Kết luận <b>Không thể</b>!</p>
      `
    },
    '207-4': {
      thinkingHtml: `
        <ol>
          <li><b>Đếm diện tích theo "số lớp vải thảm" tại mỗi điểm sàn:</b> Tổng diện tích 3 tấm thảm rời là <span class="m-inline">5² + 7² + 9² = 155 m²</span>, trong khi diện tích mặt sàn thực sự có thảm là <span class="m-inline">130 − 25 = 105 m²</span>.</li>
          <li><b>Giải mã phần diện tích dôi ra:</b> Vì không có chỗ nào chồng 3 lớp (<span class="m-inline">S₃ = 0</span>), toàn bộ phần diện tích dôi ra <code>155 − 105</code> chính là vùng được đếm 2 lần (chồng đúng 2 lớp)!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Thiết lập hệ phương trình Phân hoạch Mặt sàn theo số lớp <code>S₀, S₁, S₂, S₃</code>):</b> Gọi <span class="m-inline">Sₖ</span> là diện tích mặt sàn có đúng <code>k</code> tấm thảm đè lên. Đề cho <span class="m-inline">S₀ = 25</span> và <span class="m-inline">S₃ = 0</span>. Ta có hệ 2 phương trình bảo toàn:<br/>
        • Bảo toàn diện tích phòng: <span class="m-inline">S₀ + S₁ + S₂ + S₃ = 130 ⇒ S₁ + S₂ = 130 − 25 = 105</span> (1).<br/>
        • Bảo toàn tổng vải thảm: <span class="m-inline">1·S₁ + 2·S₂ + 3·S₃ = 25 + 49 + 81 = 155 ⇒ S₁ + 2S₂ = 155</span> (2).<br/>
        Lấy (2) trừ (1) vế theo vế triệt tiêu ngay <span class="m-inline">S₁</span>: <span class="m-inline">S₂ = 155 − 105 = <b>50 m²</b></span> (và <span class="m-inline">S₁ = 55 m²</span>)!</p>
      `
    },
    '208-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tính không nhớ (Memoryless) &amp; Tự đồng dạng của trò chơi:</b> Nếu cả An và Bình đều tung trượt (ra Sấp, xác suất <code>1/4</code>), ván chơi quay trở lại trạng thái xuất phát mới tinh 100%!</li>
          <li><b>Tỉ số lợi thế cố định ở mọi vòng:</b> Ở bất kỳ cặp lượt nào, xác suất An thắng ngay luôn gấp đôi xác suất Bình thắng ngay sau đó.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tổng cấp số nhân lùi vô hạn &amp; Phương trình chuyển vai 1 dòng):</b><br/>
        • <i>Theo chuỗi vô hạn:</i> An thắng ở lượt <code>1, 3, 5, ...</code> với xác suất <span class="m-inline">P = ${frac('1','2')} + (${frac('1','2')})³ + (${frac('1','2')})⁵ + ··· = ${frac('1/2','1 − 1/4')} = <b>${frac('2','3')}</b></span>.<br/>
        • <i>Theo chuyển vai siêu tốc:</i> Nếu lượt 1 An tung Sấp (xác suất <code>1/2</code>), Bình trở thành "người tung trước" nên xác suất Bình thắng cả ván đúng bằng <span class="m-inline">½·P</span>. Vì <span class="m-inline">P<sub>An</sub> + P<sub>Bình</sub> = 1</span> nên <span class="m-inline">P + ½P = 1 ⇒ P = <b>2/3</b></span>!</p>
      `
    },
    '301-4': {
      thinkingHtml: `
        <ol>
          <li><b>Nhận diện nhân tố nút thắt cổ chai (Bottleneck Prime):</b> Mỗi số <code>0</code> tận cùng cần một cặp <code>2 × 5 = 10</code>; trong tích <code>100!</code> cứ 2 số có một bội của 2 nhưng cứ 5 số mới có một bội của 5, nên số lượng thừa số <code>5</code> quyết định hoàn toàn đáp số!</li>
          <li><b>Đếm theo tầng lũy thừa Legendre:</b> Thay vì đếm từng số có mấy thừa số 5, hãy đếm có bao nhiêu bội của <code>5¹</code>, rồi cộng thêm bao nhiêu bội của <code>5² = 25</code>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Định lý Legendre dạng Tổng chữ số Hệ cơ số 5: <span class="m-inline">v₅(n!) = (n − S₅(n)) / 4</span>):</b> Đổi số <code>100</code> sang hệ cơ số 5: vì <span class="m-inline">100 = 4 × 25 + 0 × 5 + 0 × 1 = (400)₅</span> nên tổng các chữ số của 100 trong hệ cơ số 5 là <span class="m-inline">S₅(100) = 4 + 0 + 0 = 4</span>. Áp dụng công thức Legendre cơ số <code>p = 5</code>:<br/>
        <span class="m-inline">v₅(100!) = ${frac('100 − S₅(100)','5 − 1')} = ${frac('100 − 4','4')} = ${frac('96','4')} = <b>24 chữ số 0</b></span>!</p>
      `
    },
    '302-4': {
      thinkingHtml: `
        <ol>
          <li><b>Khử phân thức lệch tử số bằng SFFT:</b> Nhân <code>4xy</code> đưa <span class="m-inline">1/x + 2/y = 1/4</span> về <span class="m-inline">(x − 4)(y − 8) = 32</span>.</li>
          <li><b>Nguyên lý Cực đại Tổng khi Tích cố định:</b> Ngược với cực tiểu AM-GM (hai số bằng nhau), tổng <span class="m-inline">u + v</span> của hai số nguyên dương có tích <span class="m-inline">uv = 32</span> đạt <b>lớn nhất</b> khi hai thừa số dạt ra hai biên cực đoan nhất <code>(1, 32)</code>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Rút hàm một biến <code>y(x)</code> và khảo sát tính đơn điệu trực tiếp):</b> Từ <span class="m-inline">${frac('2','y')} = ${frac('1','4')} − ${frac('1','x')} = ${frac('x − 4','4x')}</span> (với <code>x ≥ 5</code> nguyên) suy ra <span class="m-inline">y = ${frac('8x','x − 4')} = 8 + ${frac('32','x − 4')}</span>. Khi đó tổng cần tìm là:<br/>
        <span class="m-inline">x + y = (x − 4) + ${frac('32','x − 4')} + 12</span>. Liệt kê toàn bộ 6 ước dương <span class="m-inline">d = x − 4 ∈ {1, 2, 4, 8, 16, 32}</span> cho các tổng tương ứng là <code>45, 30, 24, 24, 30, 45</code> ⇒ Giá trị lớn nhất tuyệt đối là <b>45</b>!</p>
      `
    },
    '303-4': {
      thinkingHtml: `
        <ol>
          <li><b>Không tính trực tiếp tam giác lõi mà trừ 3 tam giác viền rời nhau:</b> Ba đường <code>AD, BE, CF</code> chia tam giác <code>ABC</code> thành 1 tam giác lõi ở giữa và 3 mảnh viền <code>△ABP, △BCQ, △CAR</code> không hề chồng lên nhau!</li>
          <li><b>Bất biến đối xứng xoay vòng:</b> Vì cả 3 tỉ số chia cạnh đều bằng <code>1 : 2</code> theo chiều kim đồng hồ, chỉ cần dùng Mass Points tính đúng 1 mảnh <span class="m-inline">S(ABP) = (2/7)S</span> là ra ngay phần lõi <span class="m-inline">1 − 3 × (2/7) = 1/7</span>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Áp dụng trực tiếp Định lý Routh tổng quát của AIME / Olympic Hình học):</b> Cho <span class="m-inline">BD/DC = r</span>, <span class="m-inline">CE/EA = s</span>, <span class="m-inline">AF/FB = t</span>; diện tích tam giác trung tâm tạo bởi 3 đường Cevian luôn được tính bởi công thức Routh:<br/>
        <span class="m-inline">S<sub>PQR</sub> = ${frac('(rst − 1)²','(rs + r + 1)(st + s + 1)(tr + t + 1)')} · S<sub>ABC</sub></span>.<br/>
        Thay <span class="m-inline">r = s = t = ${frac('1','2')}</span>: tử số là <span class="m-inline">(${frac('1','8')} − 1)² = ${frac('49','64')}</span>, mẫu số là <span class="m-inline">(${frac('1','4')} + ${frac('1','2')} + 1)³ = (${frac('7','4')})³ = ${frac('343','64')}</span> ⇒ Tỉ số = <span class="m-inline">${frac('49','343')} = ${frac('1','7')}</span> ⇒ <span class="m-inline">S<sub>PQR</sub> = ${frac('140','7')} = <b>20 cm²</b></span>!</p>
      `
    },
    '304-4': {
      thinkingHtml: `
        <ol>
          <li><b>Thu gọn 3 bất đẳng thức tam giác về trần 1/2:</b> Khi tổng 3 đoạn cố định <span class="m-inline">a + b + c = 1</span>, điều kiện <span class="m-inline">a &lt; b + c</span> tương đương hoàn toàn với <span class="m-inline">a &lt; 1/2</span>!</li>
          <li><b>Tam giác trung điểm trong Hệ tọa độ Barycentric (Trọng tâm):</b> Ba ràng buộc <span class="m-inline">a, b, c &lt; 1/2</span> cắt tam giác đều mẫu <span class="m-inline">a + b + c = 1</span> theo 3 đường trung bình, giữ lại đúng phần lõi <code>1/4</code> ở tâm!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Hệ tọa độ Tam giác đều Trọng tâm — Lời giải không cần viết bất phương trình Oxy!):</b> Mọi bộ ba độ dài <span class="m-inline">(a, b, c)</span> với <span class="m-inline">a, b, c &gt; 0</span> và <span class="m-inline">a + b + c = 1</span> tương ứng đều với một điểm nằm trong một <b>tam giác đều</b> có chiều cao bằng <code>1</code> (theo định lý Viviani, tổng 3 khoảng cách đến 3 cạnh bằng <code>1</code>). Ba vùng vi phạm <span class="m-inline">a ≥ 1/2</span>, <span class="m-inline">b ≥ 1/2</span>, <span class="m-inline">c ≥ 1/2</span> là 3 tam giác đều nhỏ ở 3 đỉnh (mỗi cái chiếm <code>1/4</code> diện tích và đôi một không giao nhau!). Phần hợp lệ ở tâm là tam giác trung bình chiếm đúng <span class="m-inline">1 − 3 × ${frac('1','4')} = <b>${frac('1','4')}</b></span>!</p>
      `
    },
    '305-4': {
      thinkingHtml: `
        <ol>
          <li><b>Quy hai biến đối xứng về một biến tích duy nhất <code>t = xy</code>:</b> Vì <span class="m-inline">x + y = 2</span> đã cố định, cả <span class="m-inline">x² + y² = 4 − 2xy</span> lẫn <span class="m-inline">5/(xy)</span> đều chỉ phụ thuộc vào tích <span class="m-inline">t = xy ∈ (0, 1]</span>!</li>
          <li><b>Phát hiện cực trị nằm ở biên <code>t = 1</code>:</b> Khi <code>t</code> tăng lên <code>1</code>, cả <span class="m-inline">−2t</span> lẫn <span class="m-inline">5/t</span> đều giảm mạnh, nên phải tách hệ số để đồng biến nghịch biến chạm biên <code>t = 1</code>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Xét hiệu trực tiếp <span class="m-inline">S − 7</span> không cần mò cách tách AM-GM!):</b> Dự đoán dấu bằng tại tâm đối xứng <code>x = y = 1</code> cho <code>S = 1 + 1 + 5 = 7</code>. Với <span class="m-inline">t = xy ∈ (0, 1]</span>, ta xét hiệu trực tiếp:<br/>
        <span class="m-inline">S − 7 = (4 − 2t + ${frac('5','t')}) − 7 = ${frac('5 − 3t − 2t²','t')} = ${frac('(1 − t)(5 + 2t)','t')}</span>.<br/>
        Vì <span class="m-inline">0 &lt; t ≤ 1</span> nên <span class="m-inline">1 − t ≥ 0</span>, <span class="m-inline">5 + 2t &gt; 0</span> và <span class="m-inline">t &gt; 0</span> ⇒ <span class="m-inline">S − 7 ≥ 0 ⇔ S ≥ <b>7</b></span> (đẳng thức khi và chỉ khi <code>t = 1 ⇔ x = y = 1</code>)!</p>
      `
    },
    '306-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tìm mô-đun vô hiệu hóa mọi lũy thừa của 2:</b> Tập nước đi <span class="m-inline">{1, 2, 4, 8, 16, ...}</span> không có số nào chia hết cho <code>3</code>! Đây chính là "gót chân Achilles" khóa toàn bộ trò chơi vào chu kỳ đồng dư <code>mod 3</code>.</li>
          <li><b>Chọn nước bốc nhỏ nhất trong họ nước thắng:</b> Từ <code>2027 ≡ 2 (mod 3)</code>, mọi <span class="m-inline">2<sup>2m+1</sup> ≡ 2 (mod 3)</span> đều thắng, trong đó nhỏ nhất là <span class="m-inline">2¹ = 2</span>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Quy nạp bảng hàm Sprague–Grundy <code>G(n) = n mod 3</code> của Chuyên Tin):</b> Tính trực tiếp nhãn Grundy từ <code>n = 0</code> bằng quy tắc <code>mex</code>:<br/>
        • <code>G(0) = 0</code> (Thua);<br/>
        • <code>G(1) = mex{G(0)} = 1</code>; <code>G(2) = mex{G(1), G(0)} = 2</code>;<br/>
        • <code>G(3) = mex{G(2), G(1)} = 0</code> (Thua!);<br/>
        • <code>G(4) = mex{G(3), G(2), G(0)} = 1</code>; <code>G(5) = mex{G(4), G(3), G(1)} = 2</code>; <code>G(6) = 0</code>...<br/>
        Chu kỳ <code>0, 1, 2</code> lặp lại vĩnh viễn! Tại <code>2027</code> có <code>G(2027) = 2 ≠ 0</code>, bốc nhỏ nhất <b>2 viên sỏi</b> đưa đối thủ về <code>G(2025) = 0</code>!</p>
      `
    },
    '307-4': {
      thinkingHtml: `
        <ol>
          <li><b>Phân rã hoán vị không điểm bất động thành các chu trình rời nhau:</b> Một hoán vị của 4 người không có ai đứng yên (không có chu trình độ dài 1) chỉ có thể phân tích thành <code>2 + 2</code> (hai cặp đổi chéo) hoặc <code>4</code> (một vòng tròn 4 người)!</li>
          <li><b>Đối chiếu với Bao hàm – Loại trừ Euler:</b> Cả đếm chu trình lẫn công thức tổng đan dấu <span class="m-inline">n! ∑ (−1)ᵏ / k!</span> đều chốt cùng con số <code>9</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Công thức Truy hồi Mất trật tự Euler <span class="m-inline">Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂)</span>):</b> Bạn A có <code>3</code> cách đội nhầm mũ của một người <code>X ∈ {B, C, D}</code>. Với mỗi lựa chọn của A, chia 2 nhánh rời nhau:<br/>
        • <i>Nhánh 1:</i> Bạn <code>X</code> đội luôn chiếc mũ của A → Hai người còn lại phải đổi mũ cho nhau, có <span class="m-inline">D₂ = 1</span> cách.<br/>
        • <i>Nhánh 2:</i> Bạn <code>X</code> KHÔNG đội mũ của A (coi mũ A như "mũ cấm riêng của X") → Ba người còn lại lập thành bài toán mất trật tự cỡ 3, có <span class="m-inline">D₃ = 2</span> cách.<br/>
        Theo quy tắc nhân: <span class="m-inline">D₄ = 3 × (1 + 2) = <b>9 cách</b></span>!</p>
      `
    },
    '308-4': {
      thinkingHtml: `
        <ol>
          <li><b>Khối chặn <code>3 × 3</code> ở góc lớn nhất:</b> Muốn trung vị của các trung vị đạt <code>M</code>, phải có ít nhất <code>3</code> nhóm có trung vị <code>≥ M</code>, và trong mỗi nhóm đó có ít nhất <code>3</code> số (vị trí 3, 4, 5) đều <code>≥ M</code> ⇒ Tổng cộng cần ít nhất <code>3 × 3 = 9</code> số <code>≥ M</code>!</li>
          <li><b>Tận dụng tính đối xứng gương <code>x ↔ 26 − x</code>:</b> Đảo ngược tập <code>{1..25}</code> biến ngay cực tiểu <code>M_min = 9</code> thành cực đại <code>M_max = 26 − 9 = 17</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Dùng Song ánh Đảo dấu <code>f(x) = 26 − x</code> từ kết quả Bài Mẫu 2026 AMC 8):</b> Phép biến đổi <span class="m-inline">f(x) = 26 − x</span> là song ánh đảo ngược thứ tự trên tập <code>{1, 2, ..., 25}</code>, biến trung vị <code>m</code> của bất kỳ nhóm 5 số nào thành trung vị <span class="m-inline">26 − m</span>, và biến trung vị của 5 trung vị từ <code>M</code> thành <span class="m-inline">26 − M</span>! Vì ở Đề 1 ta đã chứng minh chặt chẽ <span class="m-inline">M<sub>min</sub> = 9</span>, nên giá trị lớn nhất bắt buộc là <span class="m-inline">M<sub>max</sub> = 26 − M<sub>min</sub> = 26 − 9 = <b>17</b></span>!</p>
      `
    },
    '401-4': {
      thinkingHtml: `
        <ol>
          <li><b>Quy đồng để hồi phục tính đối xứng đa thức:</b> Phân thức <span class="m-inline">x₁³/x₂ + x₂³/x₁</span> khi quy đồng mẫu chung <span class="m-inline">x₁x₂</span> lập tức biến tử số thành tổng lũy thừa chẵn <span class="m-inline">x₁⁴ + x₂⁴</span>!</li>
          <li><b>Đi đường tắt bình phương hai nhịp:</b> Thay vì tính lần lượt bậc 1 → 2 → 3 → 4, hãy nhảy thẳng <span class="m-inline">S₁ → S₂ → S₄</span> bằng hai phép bình phương và nhớ trừ đúng <span class="m-inline">2(x₁x₂)²</span>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Kiểm chứng bằng Hệ thức Truy hồi Newton <span class="m-inline">Sₙ = 6Sₙ₋₁ − 2Sₙ₋₂</span>):</b> Vì nghiệm thỏa mãn <span class="m-inline">x² = 6x − 2</span> nên với <span class="m-inline">S₀ = 2, S₁ = 6</span>:<br/>
        • <span class="m-inline">S₂ = 6(6) − 2(2) = 32</span>;<br/>
        • <span class="m-inline">S₃ = 6(32) − 2(6) = 192 − 12 = 180</span>;<br/>
        • <span class="m-inline">S₄ = 6(180) − 2(32) = 1080 − 64 = 1016</span>.<br/>
        Chia cho tích nghiệm <span class="m-inline">P = x₁x₂ = 2</span> thu được <span class="m-inline">K = 1016 ÷ 2 = <b>508</b></span> (khớp tuyệt đối và không bao giờ lo quên bình phương <code>P²</code>)!</p>
      `
    },
    '402-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tái sử dụng cấu trúc tự đồng dạng (Đệ quy Hình học):</b> Bộ ba đường tròn mới <span class="m-inline">(R₁, r₂, r₁)</span> tiếp xúc mặt đất <code>d</code> có cấu trúc giống hệt bộ ba ban đầu <span class="m-inline">(R₁, r₁, R₂)</span>!</li>
          <li><b>Cộng tuyến tính "Độ cong căn" <span class="m-inline">1/√r</span>:</b> Đặt <span class="m-inline">u = 1/√R</span> biến phép dựng hình tròn tiếp xúc phức tạp thành phép cộng phân số lớp 6: <span class="m-inline">u₂ = 1/3 + 5/6 = 7/6</span>!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Chứng minh trực tiếp bằng Đoạn tiếp tuyến trên mặt đất không cần nhớ công thức nghịch đảo):</b> Gọi <span class="m-inline">T₁, T', T*</span> lần lượt là tiếp điểm của bánh xe <span class="m-inline">R₁ = 9</span>, viên bi mới <span class="m-inline">r₂</span> và viên bi cũ <span class="m-inline">r₁ = 36/25</span> trên mặt đất <code>d</code>. Áp dụng bổ đề tiếp tuyến <span class="m-inline">2√(AB)</span>:<br/>
        • <span class="m-inline">T₁T* = 2√(9 × ${frac('36','25')}) = 2 × 3 × ${frac('6','5')} = ${frac('36','5')} cm</span>.<br/>
        • Mặt khác <span class="m-inline">T₁T' + T'T* = 2√(9r₂) + 2√(${frac('36','25')}r₂) = (6 + ${frac('12','5')})√r₂ = ${frac('42','5')}√r₂</span>.<br/>
        Cho hai vế bằng nhau: <span class="m-inline">${frac('42','5')}√r₂ = ${frac('36','5')} ⇒ √r₂ = ${frac('6','7')} ⇒ r₂ = ${frac('36','49')} ⇒ p + q = <b>85</b></span>!</p>
      `
    },
    '403-4': {
      thinkingHtml: `
        <ol>
          <li><b>Cẩn trọng hệ số nhân khi mở rộng bảng chữ cái:</b> Với bảng chữ cái <code>{0, 1, 2}</code> có tới <b>2 ký tự tự do</b> (<code>1</code> và <code>2</code>), nên mỗi nhánh mở rộng không chạm số 0 đều nhân đôi số cách!</li>
          <li><b>Kiểm chứng độc lập bằng đếm tổ hợp theo số chữ số <code>0</code>:</b> Vì độ dài chỉ là <code>5</code>, ta có thể đếm trực tiếp theo <code>k ∈ {0, 1, 2, 3}</code> chữ số 0 không kề nhau để khóa chặt kết quả.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đếm trực tiếp bằng Vách ngăn theo số lượng chữ số <code>0</code> — Kiểm chứng độc lập 100%):</b> Xét số chữ số <code>0</code> xuất hiện là <code>k</code> (vì không có hai số 0 kề nhau trong 5 ô nên <code>k ∈ {0, 1, 2, 3}</code>); <code>5 − k</code> vị trí còn lại mỗi ô có <code>2</code> cách chọn (<code>1</code> hoặc <code>2</code>):<br/>
        • <code>k = 0</code> (không có số 0): <span class="m-inline">2⁵ = 32</span> chuỗi.<br/>
        • <code>k = 1</code> (1 số 0 ở 5 vị trí): <span class="m-inline">${binom('5','1')} × 2⁴ = 5 × 16 = 80</span> chuỗi.<br/>
        • <code>k = 2</code> (3 ký tự khác 0 tạo 4 khe đặt 2 số 0): <span class="m-inline">${binom('4','2')} × 2³ = 6 × 8 = 48</span> chuỗi.<br/>
        • <code>k = 3</code> (2 ký tự khác 0 tạo 3 khe đặt 3 số 0: <code>0X0X0</code>): <span class="m-inline">${binom('3','3')} × 2² = 1 × 4 = 4</span> chuỗi.<br/>
        Tổng cộng: <span class="m-inline">32 + 80 + 48 + 4 = <b>164 chuỗi</b></span>!</p>
      `
    },
    '404-4': {
      thinkingHtml: `
        <ol>
          <li><b>Tọa độ hóa thông minh dựa trên hai đường thẳng vuông góc có sẵn:</b> Đường trung trực <code>OM</code> và đường cao <code>AD</code> cùng vuông góc với cạnh đáy <code>BC</code>, nên chiếu đoạn <code>OH</code> theo phương ngang – dọc đưa ngay về một tam giác vuông siêu gọn!</li>
          <li><b>Đẳng thức Sylvester – Euler trong thi Chuyên &amp; AIME:</b> Công thức <span class="m-inline">OH² = 9R² − (a² + b² + c²)</span> tính trực tiếp từ 3 cạnh và bán kính ngoại tiếp trong 15 giây.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Dùng Hệ thức Vectơ Sylvester <span class="m-inline">OH² = 9R² − (a² + b² + c²)</span> chuẩn Chuyên Toán &amp; AIME):</b> Với tâm ngoại tiếp <code>O</code> và trọng tâm <code>G</code>, trên đường thẳng Euler luôn có <span class="m-inline"><b>OH</b> = 3<b>OG</b> = <b>OA</b> + <b>OB</b> + <b>OC</b></span>. Bình phương vô hướng kết hợp định lý cosin thu được hằng đẳng thức kinh điển:<br/>
        <span class="m-inline">OH² = 9R² − (a² + b² + c²)</span>.<br/>
        Thay <span class="m-inline">R = ${frac('65','8')}</span> (từ Đề 2) và <span class="m-inline">a² + b² + c² = 13² + 14² + 15² = 169 + 196 + 225 = 590</span>:<br/>
        <span class="m-inline">64 · OH² = 64 · 9 · (${frac('65','8')})² − 64 · 590 = 9 × 4225 − 37760 = 38025 − 37760 = <b>265</b></span>!</p>
      `
    },
    '405-4': {
      thinkingHtml: `
        <ol>
          <li><b>Khớp hai hạng tử bậc cao nhất của đa thức bậc chẵn:</b> Thấy <span class="m-inline">n⁴ + 2n³ + ···</span>, phần khai căn xấp xỉ bắt buộc khởi đầu bằng <span class="m-inline">n² + n</span> vì <span class="m-inline">(n² + n)² = n⁴ + 2n³ + n²</span> khử sạch cả bậc 4 lẫn bậc 3!</li>
          <li><b>Định vị cửa sổ thoát nghiệm hữu hạn:</b> Khi <span class="m-inline">(n² + n)² &lt; P(n)</span> luôn đúng, mọi nghiệm nguyên dương chỉ có thể xuất hiện ở miền nhỏ nơi <span class="m-inline">P(n) ≥ (n² + n + 1)²</span> (tức <span class="m-inline">n² ≤ 9</span>)!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đặt ẩn phụ tam thức <span class="m-inline">t = n² + n</span> đưa về kẹp bậc hai lớp 8!):</b> Gom nhóm khéo léo đa thức bậc bốn theo biến <span class="m-inline">t = n² + n ≥ 2</span>:<br/>
        <span class="m-inline">P(n) = (n⁴ + 2n³ + n²) + (n² + n) + n + 10 = t² + t + (n + 10)</span>.<br/>
        Vì <span class="m-inline">n ≥ 1</span> nên <span class="m-inline">P(n) &gt; t²</span> luôn đúng. Mặt khác số chính phương liền sau <span class="m-inline">t²</span> là <span class="m-inline">(t + 1)² = t² + 2t + 1</span>. Để <span class="m-inline">P(n)</span> là số chính phương thì bắt buộc <span class="m-inline">P(n) ≥ (t + 1)² ⇔ n + 10 ≥ t + 1 = n² + n + 1 ⇔ n² ≤ 9 ⇔ n ∈ {1, 2, 3}</span>! Kiểm tra thấy chỉ dấu bằng <span class="m-inline">n² = 9 ⇒ <b>n = 3</b></span> cho <span class="m-inline">P(3) = (t + 1)² = 13² = 169</span>!</p>
      `
    },
    '406-4': {
      thinkingHtml: `
        <ol>
          <li><b>Giảm chiều không gian 3D về 2 trạng thái nhờ tính đối xứng của Tứ diện đều:</b> Ba đỉnh <code>B, C, D</code> hoàn toàn bình đẳng đối với <code>A</code>, nên ta chỉ cần theo dõi xác suất ở <code>A</code> (<span class="m-inline">pₙ</span>) và không ở <code>A</code> (<span class="m-inline">1 − pₙ</span>)!</li>
          <li><b>Kiểm chứng bằng đếm lộ trình độ dài 4 trên đồ thị <span class="m-inline">K₄</span>:</b> Tổng không gian mẫu là <span class="m-inline">3⁴ = 81</span> đường đi, đếm số chu trình 4 bước <code>A → X → Y → Z → A</code> rồi rút gọn cho 3!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đếm trực tiếp số chu trình 4 bước <code>A → v₁ → v₂ → v₃ → A</code> trên Tứ diện đều):</b> Sau 4 giây có tất cả <span class="m-inline">3⁴ = 81</span> hành trình đồng khả năng. Xét đỉnh giữa <span class="m-inline">v₂</span> ở giây thứ 2:<br/>
        • <i>TH1 (<span class="m-inline">v₂ = A</span>):</i> <code>A → v₁ → A → v₃ → A</code>: có <code>3</code> cách chọn <span class="m-inline">v₁ ∈ {B,C,D}</span> và <code>3</code> cách chọn <span class="m-inline">v₃ ∈ {B,C,D}</span> → <code>3 × 3 = 9</code> đường.<br/>
        • <i>TH2 (<span class="m-inline">v₂ ≠ A</span>):</i> <code>A → v₁ → v₂ → v₃ → A</code>: có <code>3</code> cách chọn <span class="m-inline">v₁</span>, <code>2</code> cách chọn <span class="m-inline">v₂ ∈ {B,C,D} ∖ {v₁}</span>, và <code>2</code> cách chọn <span class="m-inline">v₃ ∈ {B,C,D} ∖ {v₂}</span> (vì <span class="m-inline">v₃ ≠ A</span> để bước 4 còn nhảy về A!) → <code>3 × 2 × 2 = 12</code> đường.<br/>
        Tổng cộng có <span class="m-inline">9 + 12 = 21</span> đường hợp lệ ⇒ Xác suất = <span class="m-inline">${frac('21','81')} = <b>${frac('7','27')}</b></span>!</p>
      `
    },
    '407-4': {
      thinkingHtml: `
        <ol>
          <li><b>Khai triển đại số <span class="m-inline">(r₁ + r₂)² − r₁² − r₂² = 2r₁r₂</span>:</b> Hiệu diện tích nửa hình tròn lớn trừ hai nửa hình tròn con luôn triệt tiêu sạch các bình phương và chỉ còn lại tích <span class="m-inline">π·r₁·r₂</span>!</li>
          <li><b>Liên hệ Hệ thức lượng trong tam giác vuông của Archimedes:</b> Dựng dây vuông góc <code>CD ⊥ AB</code> biến diện tích lưỡi liềm cong Arbelos thành đúng diện tích hình tròn đường kính <code>CD</code>.</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Định lý Hình tròn Đẳng tích Archimedes qua Đường cao <code>CD</code>):</b> Từ <code>C</code> kẻ <code>CD ⊥ AB</code> cắt nửa đường tròn lớn đường kính <code>AB</code> tại <code>D</code>. Vì góc nội tiếp chắn nửa đường tròn <span class="m-inline">∠ADB = 90°</span> nên theo hệ thức lượng trong tam giác vuông <code>△ADB</code>:<br/>
        <span class="m-inline">CD² = AC · CB = 10 × 4 = 40</span>.<br/>
        Theo Định lý Archimedes, diện tích miền Arbelos bằng chính xác diện tích hình tròn có đường kính <code>CD</code> (bán kính <span class="m-inline">CD/2</span>):<br/>
        <span class="m-inline">S<sub>Arbelos</sub> = π · (${frac('CD','2')})² = ${frac('π · CD²','4')} = ${frac('40π','4')} = 10π cm² ⇒ k = <b>10</b></span>!</p>
      `
    },
    '408-4': {
      thinkingHtml: `
        <ol>
          <li><b>Bất biến Đơn điệu của Chu vi trên bảng chữ nhật tổng quát <code>m × n</code>:</b> Mỗi khi một ô mới hóa đỏ (kề ≥ 2 cạnh đỏ), nó lấp đi ít nhất 2 cạnh biên cũ và chỉ mở ra tối đa 2 cạnh biên mới ⇒ Chu vi <span class="m-inline">P</span> không bao giờ tăng: <span class="m-inline">4k ≥ P₀ ≥ P<sub>cuối</sub> = 2(m + n)</span>!</li>
          <li><b>Kỹ thuật "Đặt hạt giống nhảy cách 1 cột" để kiến tạo nghiệm <code>k = 7</code>:</b> Không cần đặt mỗi cột 1 ô — sau khi khối <code>5 × 5</code> hóa đỏ, chỉ cần 1 ô ở cột 7 là kéo sập cả cột 6 lẫn cột 7!</li>
        </ol>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Quy nạp Mở rộng Khung chữ nhật <code>m × n → m × (n + 2)</code> của Olympic Tổ hợp):</b> Gọi <span class="m-inline">f(m, n)</span> là số ô đỏ ban đầu ít nhất để phủ kín bảng <code>m × n</code>. Một khi bảng con <code>m × n</code> ở bên trái đã hóa đỏ hoàn toàn, chỉ cần đặt thêm <b>1 ô hạt giống duy nhất</b> ở góc cột thứ <code>n + 2</code> (tại <code>(1, n + 2)</code>) là cột trống <code>n + 1</code> bị kẹp ở giữa tự động hóa đỏ dây chuyền từ hàng 1 xuống hàng <code>m</code>, kéo theo cả cột <code>n + 2</code> hóa đỏ! Do đó <span class="m-inline">f(m, n + 2) ≤ f(m, n) + 1</span> và <span class="m-inline">f(m, n + 1) ≤ f(m, n) + 1</span>. Từ bảng vuông <span class="m-inline">f(5, 5) = 5</span>, mở rộng sang <code>5 × 7</code> rồi <code>5 × 8</code> ta có <span class="m-inline">f(5, 8) ≤ 5 + 1 + 1 = 7</span>; kết hợp cận dưới chu vi <span class="m-inline">f(5, 8) ≥ ⌈(5 + 8)/2⌉ = 7</span> chốt chặt <b>k<sub>min</sub> = 7 ô</b>!</p>
      `
    }
  };

  Object.keys(EXAM4_UPGRADES).forEach(k => extendPed(k, EXAM4_UPGRADES[k]));

  // ==========================================================================
  // PHẦN 2: BẢN ĐỒ ĐẶC TRƯNG CÁC KỲ THI TOÁN – TIN THANH THIẾU NIÊN MỸ & QUỐC TẾ
  // ==========================================================================
  window.US_INTL_CONTEST_GUIDE = [
    {
      region: '🇺🇸 Mỹ (MAA)',
      name: 'AMC 8 → AMC 10/12 → AIME',
      ages: 'Lớp 6–8 (AMC 8) • Lớp 8–10 (AMC 10) • Top 5% thi AIME',
      format: 'AMC 8: 25 câu / 40 phút • AMC 10: 25 câu / 75 phút • AIME: 15 câu điền số 000–999 / 3 giờ',
      signature: 'Tổ hợp Stars & Bars, Xác suất Hình học & Markov, Mass Points, SFFT, Hệ cơ số b, Đồng nhất thức Sophie Germain.',
      sampleId: 212, sampleExam: 1
    },
    {
      region: '🇺🇸 Mỹ (Middle School)',
      name: 'MATHCOUNTS (Chapter • State • National)',
      ages: 'Thanh thiếu niên THCS Mỹ (Lớp 6, 7, 8)',
      format: '4 vòng đặc sản: Sprint (30 câu tốc độ / 40p) • Target (8 câu sâu) • Team (đồng đội) • Countdown (bấm chuông đối kháng 1v1)',
      signature: 'Hệ cơ số & nhị phân, Tỉ lệ đòn bẩy, Trải phẳng 3D → 2D, Phản xạ gương BCNN, Kỳ vọng tuyến tính.',
      sampleId: 112, sampleExam: 1
    },
    {
      region: '🇺🇸 Mỹ (Đại học Ivy/MIT)',
      name: 'HMMT • PUMaC • CMIMC • BMT/BmMT • ARML',
      ages: 'THCS nâng cao (BmMT) & THPT (Lớp 8–12)',
      format: 'Vòng Cá nhân theo chủ đề + Team Relay (Tiếp sức chuyền đáp số T₁→T₂→T₃) + Guts/Estimation (Ước lượng trực tiếp) + CMIMC Tối ưu Thuật toán',
      signature: 'Biến ngẫu nhiên chỉ thị (Linearity of Expectation), Tiếp sức Đại số Relay, Cực trị Đồ thị, Tối ưu Tham lam & Quy hoạch động.',
      sampleId: 312, sampleExam: 1
    },
    {
      region: '🌏 Quốc tế & Châu Âu–Á',
      name: 'JBMO • BIMC/IMC • SMO Junior • UKMT • Waterloo • Kangaroo',
      ages: '11–15.5 tuổi (Lớp 6–9 Quốc tế)',
      format: 'Trắc nghiệm tư duy (Kangaroo, UKMT IMC, Waterloo Gauss/Cayley) đến Tự luận chứng minh 4.5 giờ (JBMO, SMO Round 2)',
      signature: 'Định lý Pick lưới nguyên, Gấp giấy Origami, Số học n⁴+4ⁿ, Kẹp phần nguyên tổng căn thức, Cân tam phân & Logic Hiệp sĩ.',
      sampleId: 412, sampleExam: 1
    }
  ];

  // ==========================================================================
  // PHẦN 3: 4 CHUYÊN ĐỀ MỚI ĐẶC TRƯNG KỲ THI MỸ & QUỐC TẾ (112, 212, 312, 412)
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 112: LỚP 6 — DẠNG 12: HỆ CƠ SỐ KHÁC 10, QUẢ CÂN NHỊ PHÂN & TAM PHÂN ĐỐI XỨNG
  // --------------------------------------------------------------------------
  const ARCH_112 = {
    id: 112,
    code: 'L6 • Dạng 12',
    grade: 6,
    gradeLabel: 'Lớp 6',
    stars: 4,
    isRecent2026: true,
    contestRegion: 'us',
    contestYear: 2025,
    exam: 'MATHCOUNTS Sprint, AMC 8 & Bebras Quốc Tế',
    topic: 'Dạng 12: Hệ cơ số b & Quả cân Nhị phân',
    shortTitle: 'Quả Cân Nhị Phân & Hệ Cơ Số b',
    title: 'Lớp 6 – Dạng 12 (Toán – Tin Mỹ MATHCOUNTS & AMC 8): Bộ Quả Cân Nhị Phân 2ᵏ, Đổi Hệ Cơ Số b & Số Đối Xứng Kép',
    vizId: 'g6_numbase',
    vizTitle: 'Bàn Cân Nhị Phân [64, 32, 16, 8, 4, 2, 1 g]: Bật/Tắt Bit Cơ Số 2 Để Cân Vật Nặng 89 g',
    vizGuideHtml: 'Nhấp trực tiếp vào từng quả cân lũy thừa của 2 (<code>64, 32, 16, 8, 4, 2, 1 g</code>) hoặc kéo thanh khối lượng từ <code>1..127 g</code> để thấy mọi số tự nhiên đều có <b>duy nhất một mã nhị phân</b>!',
    statementHtml: `
      <p>Trong phòng thí nghiệm <b>MATHCOUNTS</b> có một bộ gồm <code>7</code> quả cân chuẩn có khối lượng là các lũy thừa của 2: <b><code>1 g, 2 g, 4 g, 8 g, 16 g, 32 g, 64 g</code></b> (mỗi loại chỉ có đúng <code>1</code> quả).</p>
      <p>Người ta đặt một mẫu khoáng vật nặng <b><code>89 g</code></b> ở đĩa cân bên trái, và chỉ được phép đặt các quả cân chuẩn ở <b>đĩa cân bên phải</b> sao cho hai đĩa thăng bằng hoàn hảo.</p>
      <p><b>Câu hỏi:</b> Cần sử dụng chính xác <b>bao nhiêu quả cân</b> trong bộ 7 quả cân trên để cân thăng bằng mẫu vật <code>89 g</code>?</p>
    `,
    answerPlaceholder: 'Nhập số quả cân cần dùng (ví dụ: 4)...',
    acceptedAnswers: ['4', '4 qua', '4 quả', '4 qua can', '4 quả cân'],
    hints: [
      'Vì tổng tất cả các quả cân nhỏ hơn <code>64 g</code> chỉ là <code>1 + 2 + 4 + 8 + 16 + 32 = 63 g &lt; 89 g</code>, nên bắt buộc phải dùng quả cân lớn nhất <b><code>64 g</code></b>! Sau khi đặt <code>64 g</code>, còn thiếu bao nhiêu gam nữa?',
      'Còn thiếu <code>89 − 64 = 25 g</code>! Quả <code>32 g</code> lớn hơn <code>25 g</code> nên bỏ qua; quả lớn nhất tiếp theo đặt vừa là <b><code>16 g</code></b>! Hãy trừ tiếp <code>25 − 16</code> xem còn mấy gam!',
      'Còn thiếu <code>25 − 16 = 9 g = 8 g + 1 g</code>! Đếm tổng số quả cân đã chọn (đó chính là số lượng chữ số <code>1</code> khi viết <code>89</code> sang hệ nhị phân cơ số 2)!'
    ],
    hintHtml: '<b>Gợi ý Socratic:</b> Bóc dần lũy thừa lớn nhất của 2 không vượt quá số gam còn lại: <code>89 = 64 + 25 = 64 + 16 + 9 = ...</code>!',
    thinkingHtml: `
      <ol>
        <li><b>Tại sao kỳ thi Mỹ (MATHCOUNTS / AMC 8 / CMIMC) cực kỳ chuộng Hệ cơ số <code>b</code>?</b> Vì nó nối trực tiếp Số học cấu tạo số với Kiến trúc Máy tính! Mọi số nguyên dương đều phân tích <b>duy nhất</b> thành tổng các lũy thừa phân biệt của 2 (Định lý biểu diễn nhị phân).</li>
        <li><b>Hai thuật toán đổi cơ số ngược chiều nhau:</b> <i>Từ trái sang phải</i> (bóc lũy thừa lớn nhất <code>64 → 16 → 8 → 1</code>) hoặc <i>Từ phải sang trái</i> (chia liên tiếp cho <code>2</code> lấy số dư từ dưới lên).</li>
      </ol>
    `,
    trapHtml: `<div class="trap-title">⚠ Bẫy tưởng có nhiều cách chọn quả cân khác nhau!</div>Nhờ tính chất vàng <span class="m-inline">1 + 2 + 4 + ··· + 2<sup>k−1</sup> = 2<sup>k</sup> − 1 &lt; 2<sup>k</sup></span>, nếu bạn bỏ qua một quả cân cần thiết (ví dụ bỏ <code>64 g</code> khi cân <code>89 g</code>, hoặc bỏ <code>16 g</code> khi còn <code>25 g</code>) thì gom hết toàn bộ các quả nhỏ hơn cộng lại cũng không bao giờ đủ bù! Do đó cách chọn <code>4</code> quả cân là <b>DUY NHẤT</b>!`,
    finalAnswerHtml: `Đáp số: <b>4 quả cân</b> (Gồm <code>64 g + 16 g + 8 g + 1 g = 89 g</code>, ứng với mã nhị phân <code>89 = 1011001₂</code> có 4 bit <code>1</code>).`,
    mindsetHtml: `
      <p><b>Liên hệ Khoa học Máy tính (Bitmask &amp; Hàm <code>popcount</code>):</b> Trong C++ / Python thi USACO, số quả cân cần dùng để biểu diễn <code>N</code> chính là số bit <code>1</code> trong thanh ghi nhị phân (<code>__builtin_popcount(89) == 4</code> hay <code>bin(89).count('1') == 4</code>)!</p>
    `,
    solutions: [
      {
        tab: 'Cách 1: Bóc lũy thừa lớn nhất ★',
        title: 'Thuật toán Tham lam từ quả nặng nhất xuống nhẹ nhất (Chứng minh tính duy nhất)',
        bodyHtml: `
          <p>Nhận xét tổng các quả cân từ <code>1 g</code> đến <span class="m-inline">2<sup>k−1</sup></span> luôn bằng <span class="m-inline">2<sup>k</sup> − 1</span>. Ta trừ dần lũy thừa lớn nhất của 2 không vượt quá phần còn lại:</p>
          <ul>
            <li>Vì <span class="m-inline">1 + 2 + ··· + 32 = 63 &lt; 89</span> nên bắt buộc chọn quả <b><code>64 g</code></b> → Còn lại <span class="m-inline">89 − 64 = 25 g</span>.</li>
            <li>Bỏ qua <code>32 g</code> (&gt; 25); vì <span class="m-inline">1 + 2 + 4 + 8 = 15 &lt; 25</span> nên bắt buộc chọn quả <b><code>16 g</code></b> → Còn lại <span class="m-inline">25 − 16 = 9 g</span>.</li>
            <li>Vì <span class="m-inline">1 + 2 + 4 = 7 &lt; 9</span> nên bắt buộc chọn quả <b><code>8 g</code></b> → Còn lại <span class="m-inline">9 − 8 = 1 g</span>, chọn nốt quả <b><code>1 g</code></b>.</li>
          </ul>
          <div class="math-block">89 = 64 + 16 + 8 + 1 &nbsp;⇒&nbsp; Dùng đúng <b>4 quả cân</b>!</div>
        `
      },
      {
        tab: 'Cách 2: Chia liên tiếp cho 2',
        title: 'Đổi 89 sang hệ nhị phân (1011001)₂ từ bit hàng đơn vị đi lên',
        bodyHtml: `
          <p>Chia liên tiếp cho <code>2</code> và ghi lại các số dư (bit <code>1</code> = có dùng quả cân, bit <code>0</code> = không dùng):</p>
          <ul>
            <li><code>89 ÷ 2 = 44</code> dư <b>1</b> (quả <code>1 g</code> ✓)</li>
            <li><code>44 ÷ 2 = 22</code> dư 0 (quả <code>2 g</code>) &nbsp;|&nbsp; <code>22 ÷ 2 = 11</code> dư 0 (quả <code>4 g</code>)</li>
            <li><code>11 ÷ 2 = 5</code> dư <b>1</b> (quả <code>8 g</code> ✓) &nbsp;|&nbsp; <code>5 ÷ 2 = 2</code> dư <b>1</b> (quả <code>16 g</code> ✓)</li>
            <li><code>2 ÷ 2 = 1</code> dư 0 (quả <code>32 g</code>) &nbsp;|&nbsp; <code>1 ÷ 2 = 0</code> dư <b>1</b> (quả <code>64 g</code> ✓)</li>
          </ul>
          <p>Viết ngược số dư từ dưới lên: <span class="m-inline">89 = (1011001)₂</span> có đúng <b>4 chữ số 1</b> ⇒ <b>4 quả cân</b>.</p>
        `
      },
      {
        tab: 'Cách 3: Xét tính Chẵn – Lẻ đệ quy',
        title: 'Tư duy đệ quy O(log N) trong lập trình Toán – Tin',
        bodyHtml: `
          <p>Gọi <code>f(n)</code> là số quả cân cần cho <code>n</code> gam: nếu <code>n</code> lẻ thì bắt buộc phải có quả <code>1 g</code> (vì mọi quả khác đều chẵn!) nên <span class="m-inline">f(2k + 1) = 1 + f(k)</span>; nếu <code>n</code> chẵn thì không dùng quả <code>1 g</code> và chia đôi mọi quả còn lại nên <span class="m-inline">f(2k) = f(k)</span>:</p>
          <div class="math-block">f(89) = 1 + f(44) = 1 + f(22) = 1 + f(11) = 2 + f(5) = 3 + f(2) = 3 + f(1) = <b>4</b></div>
        `
      }
    ],
    exam2: {
      title: 'Đề 2 (MATHCOUNTS Chapter Sprint): Giải Mã Cơ Số Ẩn Từ Phương Trình (245)_b = 165',
      exam: 'MATHCOUNTS Chapter Sprint (Mỹ)',
      twistSummary: 'Dạng bài kinh điển xuất hiện hằng năm ở MATHCOUNTS Mỹ: Khai triển cấu tạo số trong hệ cơ số ẩn b thành phương trình bậc hai 2b² + 4b + 5 = 165!',
      statementHtml: `
        <p>Trong hệ ghi số theo <b>cơ số <code>b</code></b> (với <code>b</code> là số nguyên dương lớn hơn <code>5</code>), số có ba chữ số <span class="m-inline">(245)<sub>b</sub></span> khi đổi sang hệ thập phân (cơ số 10) có giá trị đúng bằng <b><code>165</code></b>.</p>
        <p><b>Câu hỏi:</b> Tìm giá trị của cơ số <b><code>b</code></b>.</p>
      `,
      answerPlaceholder: 'Nhập cơ số b (ví dụ: 8)...',
      acceptedAnswers: ['8', 'b=8', 'b = 8', 'co so 8', 'cơ số 8'],
      thinkingHtml: `
        <ol>
          <li><b>Bản chất của ký hiệu <span class="m-inline">(245)<sub>b</sub></span>:</b> Giống hệt hệ thập phân <span class="m-inline">245 = 2·10² + 4·10 + 5</span>, trong hệ cơ số <code>b</code> các hàng từ phải sang trái có trọng số là <span class="m-inline">1, b, b²</span>!</li>
          <li><b>Mẹo kẹp nhanh không cần giải công thức nghiệm bậc hai:</b> Vì <span class="m-inline">2b² &lt; 2b² + 4b + 5 = 165</span> nên <span class="m-inline">b² &lt; 82.5 ⇒ b ≤ 9</span>, kết hợp chữ số <code>5</code> có mặt trong số ép <span class="m-inline">b ≥ 6</span>!</li>
        </ol>
      `,
      hints: [
        'Hãy khai triển <span class="m-inline">(245)<sub>b</sub></span> sang hệ thập phân theo lũy thừa của <code>b</code>: chữ số <code>2</code> đứng ở hàng <span class="m-inline">b²</span>, chữ số <code>4</code> đứng ở hàng <span class="m-inline">b¹</span> và chữ số <code>5</code> ở hàng đơn vị!',
        'Ta có phương trình: <span class="m-inline">2b² + 4b + 5 = 165 ⇔ 2b² + 4b = 160 ⇔ b(b + 2) = 80</span>!',
        'Tìm số nguyên dương <code>b &gt; 5</code> sao cho tích hai số cách nhau 2 đơn vị <code>b × (b + 2)</code> bằng đúng <code>80</code>!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Khai triển cấu tạo số cơ số <code>b</code>):</b> Điều kiện tồn tại chữ số <code>5</code> trong hệ cơ số <code>b</code> là <span class="m-inline">b &gt; 5</span>. Theo định nghĩa hệ cơ số <code>b</code>:</p>
        <div class="math-block">(245)<sub>b</sub> = 2 · b² + 4 · b + 5 = 165</div>
        <p><b>Bước 2 (Rút gọn về tích hai số nguyên cách nhau 2 đơn vị):</b> Trừ <code>5</code> rồi chia hai vế cho <code>2</code>:</p>
        <div class="math-block">2b² + 4b = 160 &nbsp;⇔&nbsp; b² + 2b = 80 &nbsp;⇔&nbsp; b(b + 2) = 80 = 8 × 10</div>
        <p>Vì <code>b &gt; 0</code> nên nghiệm duy nhất là <b><code>b = 8</code></b> (hệ bát phân — Octal).</p>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Kẹp độ lớn &amp; Xét tính chẵn lẻ trong 5 giây không cần biến đổi đại số — Phong cách MATHCOUNTS Countdown):</b><br/>
        • Từ <span class="m-inline">2b² &lt; 165 ⇒ b² &lt; 82.5 ⇒ b ≤ 9</span>; mặt khác có chữ số <code>5</code> nên <span class="m-inline">b ∈ {6, 7, 8, 9}</span>.<br/>
        • Xét tính chẵn lẻ: <span class="m-inline">2b² + 4b + 5</span> luôn là số LẺ với mọi <code>b</code>, nhưng xét <b>chia hết cho 4</b>: <span class="m-inline">165 − 5 = 160</span> chia hết cho <code>16</code>, mà <span class="m-inline">2b(b + 2)</span> muốn chia hết cho <code>16</code> thì <code>b</code> bắt buộc phải CHẴN (<span class="m-inline">b ∈ {6, 8}</span>)! Thử <code>b = 6</code> cho <code>2(36)+24+5 = 101 &lt; 165</code> ⇒ Chốt ngay <b><code>b = 8</code></b>!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên điều kiện chữ số luôn nhỏ hơn cơ số (<code>chữ số &lt; b</code>)!</div>Trong các bài có nhiều nghiệm hoặc đếm cơ số ở AMC 8/10, luôn nhớ rằng nếu xuất hiện chữ số <code>5</code> thì cơ số <code>b</code> bắt buộc phải từ <code>6</code> trở lên (giống như hệ nhị phân cơ số 2 chỉ có các chữ số 0 và 1)!`,
      finalAnswerHtml: `Đáp số Đề 2: <b>b = 8</b> (Kiểm chứng: <code>2×8² + 4×8 + 5 = 128 + 32 + 5 = 165</code>).`
    },
    exam3: {
      title: 'Đề 3 (AMC 8/10 & MATHCOUNTS State 2024–2025): Số Đối Xứng Kép Trong Cả Hệ Thập Phân Và Hệ Nhị Phân',
      exam: 'MATHCOUNTS State & AMC 8/10 (Mỹ)',
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      twistSummary: 'Kết hợp cấu trúc đối xứng (Palindrome) đồng thời trên 2 hệ cơ số 10 và 2 — dùng tính chẵn lẻ ở bit cuối để loại ngay một nửa ứng viên!',
      statementHtml: `
        <p>Một số nguyên dương được gọi là <b>số đối xứng</b> (palindrome) nếu đọc các chữ số của nó từ trái sang phải hay từ phải sang trái đều giống hệt nhau (lưu ý: <i>không được viết chữ số <code>0</code> vô nghĩa ở đầu bên trái</i>, và mọi số có 1 chữ số đều là số đối xứng).</p>
        <p><b>Câu hỏi:</b> Trong các số nguyên dương nhỏ hơn <code>100</code> (từ <code>1</code> đến <code>99</code>), có tất cả <b>bao nhiêu số</b> vừa là số đối xứng trong <b>hệ thập phân (cơ số 10)</b>, vừa là số đối xứng khi viết trong <b>hệ nhị phân (cơ số 2)</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng số đối xứng kép từ 1 đến 99...',
      acceptedAnswers: ['7', '7 so', '7 số'],
      thinkingHtml: `
        <ol>
          <li><b>Nhát cắt Parity (Chẵn – Lẻ) loại sạch mọi số chẵn trong 1 giây:</b> Trong hệ nhị phân, chữ số đầu tiên bên trái luôn là <code>1</code>; muốn dãy nhị phân đối xứng thì chữ số tận cùng bên phải cũng phải là <code>1</code> ⇒ <b>Mọi số cần tìm bắt buộc phải là SỐ LẺ</b>!</li>
          <li><b>Chỉ cần thử đúng 10 số lẻ đối xứng hệ 10:</b> Gồm 5 số lẻ một chữ số <code>{1, 3, 5, 7, 9}</code> và 5 số lẻ hai chữ số <code>{11, 33, 55, 77, 99}</code>!</li>
        </ol>
      `,
      hints: [
        'Nhận xét cực mạnh: Trong hệ nhị phân, mọi số nguyên dương đều bắt đầu bằng bit <code>1</code> ở bên trái. Vậy để dãy bit nhị phân đọc xuôi ngược giống nhau, bit cuối cùng bên phải cũng phải là <code>1</code> — tức số đó bắt buộc là <b>số CHẴN hay số LẺ</b>?',
        'Bắt buộc phải là <b>SỐ LẺ</b>! Trong các số đối xứng hệ thập phân từ <code>1</code> đến <code>99</code>, chỉ có 5 số lẻ 1 chữ số (<code>1, 3, 5, 7, 9</code>) và 5 số lẻ 2 chữ số (<code>11, 33, 55, 77, 99</code>). Đừng quên kiểm tra cả nhóm 1 chữ số nhé!',
        'Đổi sang nhị phân: nhóm 1 chữ số có <code>1=1₂, 3=11₂, 5=101₂, 7=111₂, 9=1001₂</code> (cả 5 đều đối xứng!). Nhóm 2 chữ số: hãy kiểm tra <code>11, 33, 55, 77, 99</code> xem những số nào có dạng <span class="m-inline">2<sup>k</sup> + 1</span> hoặc đối xứng bit!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Điều kiện số lẻ từ hệ nhị phân):</b> Biểu diễn nhị phân của mọi số nguyên dương luôn bắt đầu bằng chữ số <code>1</code>. Để biểu diễn nhị phân đối xứng, chữ số tận cùng của nó cũng phải là <code>1</code>, suy ra số đó bắt buộc là <b>số lẻ</b>.</p>
        <p><b>Bước 2 (Kiểm tra 10 số lẻ đối xứng hệ thập phân trong <code>[1..99]</code>):</b></p>
        <ul>
          <li><b>Nhóm 1 chữ số (5 số lẻ):</b> <code>1 = (1)₂ ✓</code>, <code>3 = (11)₂ ✓</code>, <code>5 = (101)₂ ✓</code>, <code>7 = (111)₂ ✓</code>, <code>9 = (1001)₂ ✓</code> → Đạt cả <b>5</b> số!</li>
          <li><b>Nhóm 2 chữ số (5 số lẻ):</b><br/>
            • <code>11 = 8 + 2 + 1 = (1011)₂</code> (không đối xứng ✗);<br/>
            • <code>33 = 32 + 1 = (100001)₂</code> (đối xứng <b>✓</b>);<br/>
            • <code>55 = 32 + 16 + 4 + 2 + 1 = (110111)₂</code> (không đối xứng ✗);<br/>
            • <code>77 = 64 + 8 + 4 + 1 = (1001101)₂</code> (không đối xứng ✗);<br/>
            • <code>99 = 64 + 32 + 2 + 1 = (1100011)₂</code> (đối xứng <b>✓</b>).</li>
        </ul>
        <p>Tổng cộng có <span class="m-inline">5 + 2 = <b>7 số</b></span> thỏa mãn: <code>{1, 3, 5, 7, 9, 33, 99}</code>.</p>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Sinh ngược từ các Palindrome Nhị phân độ dài 1..7 bit — Nhanh hơn khi mở rộng lên 1000!):</b> Thay vì đổi từ hệ 10 sang hệ 2, ta liệt kê thẳng các mẫu bit đối xứng từ <code>1</code> đến <code>7</code> bit (&lt; 100):<br/>
        • 1–4 bit: <code>1₂=1 ✓</code>; <code>11₂=3 ✓</code>; <code>101₂=5 ✓, 111₂=7 ✓</code>; <code>1001₂=9 ✓, 1111₂=15(✗)</code>.<br/>
        • 5 bit (<code>1ab a1₂ = 17 + 10a + 4b</code>): cho <code>17, 21, 27, 31</code> (không số nào chia hết cho 11 ✗).<br/>
        • 6 bit (<code>1ab ba1₂ = 33 + 18a + 6b</code>): cần chia hết cho 11 ⇒ <code>18a + 6b ≡ 0 (mod 11) ⇔ 7a + 6b ≡ 0</code> với <code>a,b ∈ {0,1}</code> ⇒ chỉ có <code>a = b = 0</code> cho <b><code>33</code> ✓</b>!<br/>
        • 7 bit (&lt; 100 nên <code>1a0 c 0a1₂</code> hoặc <code>1100011₂</code>): chỉ có <code>65, 73, 99</code> (&lt;100), trong đó duy nhất <b><code>99</code> ✓</b> chia hết cho 11 ⇒ Đủ <b>7 số</b>!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai bẫy kinh điển của bài Palindrome Kép ở MATHCOUNTS!</div>(1) Quên mất các số có <b>1 chữ số</b> <code>1, 3, 5, 7, 9</code> đều là số đối xứng hợp lệ (nếu quên sẽ điền nhầm <code>2</code>!); (2) Nhìn nhầm dãy <code>55 = 110111₂</code> (bên trái hai số 1, bên phải ba số 1!) tưởng đối xứng rồi đếm thừa thành <code>8</code>!`,
      finalAnswerHtml: `Đáp số Đề 3: <b>7 số</b> (<code>1, 3, 5, 7, 9, 33, 99</code>).`
    },
    exam4: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Hệ Tam Phân Cân Bằng Bachet — Đặt Quả Cân {1, 3, 9, 27, 81 g} Ở Cả Hai Đĩa!',
      exam: 'USA Math Circle, AIME & Khoa Học Máy Tính Knuth',
      twistSummary: 'Nâng cấp vượt bậc từ Nhị phân (1 đĩa: {0, 1}) sang Hệ Tam Phân Đối Xứng (2 đĩa: {−1, 0, +1}) với các quả cân lũy thừa của 3!',
      statementHtml: `
        <p>Khi được phép đặt quả cân ở <b>CẢ HAI ĐĨA CÂN</b> (cả bên đĩa có vật lẫn đĩa đối diện), nhà toán học Bachet chứng minh bộ quả cân tiết kiệm nhất là các <b>lũy thừa của 3</b>: <b><code>1 g, 3 g, 9 g, 27 g, 81 g</code></b> (mỗi loại đúng <code>1</code> quả, cân được mọi vật nguyên từ <code>1 g</code> đến <code>121 g</code>!).</p>
        <p>Đặt một mảnh thiên thạch nặng <b><code>50 g</code></b> ở đĩa cân <b>bên Trái</b>.</p>
        <p><b>Câu hỏi:</b> Để hai đĩa cân thăng bằng, cần sử dụng tổng cộng <b>bao nhiêu quả cân</b> (tính gộp cả số quả đặt thêm ở đĩa Trái lẫn số quả đặt ở đĩa Phải)?</p>
      `,
      answerPlaceholder: 'Nhập tổng số quả cân cần dùng...',
      acceptedAnswers: ['4', '4 qua', '4 quả', '4 qua can', '4 quả cân'],
      thinkingHtml: `
        <ol>
          <li><b>Ý nghĩa đại số của việc đặt quả cân ở hai đĩa:</b> Quả cân ở đĩa Phải mang dấu <b><code>+1</code></b>, quả cân đặt chung với vật ở đĩa Trái mang dấu <b><code>−1</code></b>, quả không dùng mang dấu <b><code>0</code></b>! Bài toán trở thành biểu diễn duy nhất <span class="m-inline">50 = ∑ cₖ · 3<sup>k</sup></span> với <span class="m-inline">cₖ ∈ {−1, 0, +1}</span>!</li>
          <li><b>Thuật toán chia cho 3 lấy dư đối xứng <code>{−1, 0, +1}</code>:</b> Nếu chia 3 dư <code>2</code>, ta viết thành <b>dư <code>−1</code> và nhớ <code>+1</code></b> lên thương tiếp theo!</li>
        </ol>
      `,
      hints: [
        'Tổng 4 quả nhỏ <code>1 + 3 + 9 + 27 = 40 g &lt; 50 g</code>, nên ở đĩa Phải bắt buộc phải đặt quả cân lớn nhất <b><code>81 g</code></b>! Khi đó đĩa Phải đang nặng hơn đĩa Trái (<code>50 g</code>) bao nhiêu gam?',
        'Đĩa Phải đang nặng hơn đĩa Trái đúng <code>81 − 50 = 31 g</code>! Vậy bạn cần đặt thêm tổng cộng <code>31 g</code> quả cân sang <b>đĩa Trái</b> (cùng phía với thiên thạch 50 g)!',
        'Làm sao ghép <code>31 g</code> từ các quả còn lại <code>{1, 3, 9, 27 g}</code>? Ta thấy ngay <code>31 = 27 + 3 + 1</code>! Hãy đếm tổng số quả cân đã dùng trên cả hai đĩa!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Xác định quả cân lớn nhất 81 g):</b> Vì bốn quả cân nhỏ cộng lại mới đạt <span class="m-inline">1 + 3 + 9 + 27 = 40 g &lt; 50 g</span>, nên bắt buộc phải đặt quả <b><code>81 g</code></b> ở đĩa Phải (đối diện với vật 50 g).</p>
        <p><b>Bước 2 (Bù phần chênh lệch sang đĩa Trái):</b> Độ chênh giữa hai đĩa lúc này là <span class="m-inline">81 − 50 = 31 g</span>. Vì <span class="m-inline">31 ≤ 40</span> và tách duy nhất thành tổng các lũy thừa của 3 là <span class="m-inline">31 = 27 + 3 + 1</span> (không dùng quả <code>9 g</code>), ta đặt 3 quả <b><code>27 g, 3 g, 1 g</code></b> sang đĩa Trái cùng với thiên thạch:</p>
        <div class="math-block">Đĩa Trái: 50 + 27 + 3 + 1 = 81 g &nbsp;=&nbsp; Đĩa Phải: 81 g</div>
        <p>Vậy có duy nhất 1 cách cân, sử dụng tổng cộng <span class="m-inline">1 + 3 = <b>4 quả cân</b></span> (bỏ trống quả <code>9 g</code>).</p>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Thuật toán Đổi sang Hệ Tam phân Đối xứng <code>{−1, 0, +1}</code> từ hàng đơn vị đi lên):</b> Chia liên tiếp cho <code>3</code>, hễ gặp số dư <code>2</code> thì đổi thành <b><code>−1</code></b> (đặt ở đĩa Trái) và cộng <code>+1</code> nhớ vào thương:<br/>
        • <code>50 = 3 × 16 + 2 = 3 × 17 + (−1)</code> → quả <code>1 g</code> mang hệ số <b>−1</b> (đĩa Trái ✓);<br/>
        • <code>17 = 3 × 5 + 2 = 3 × 6 + (−1)</code> → quả <code>3 g</code> mang hệ số <b>−1</b> (đĩa Trái ✓);<br/>
        • <code>6 = 3 × 2 + 0</code> → quả <code>9 g</code> mang hệ số <b>0</b> (không dùng!);<br/>
        • <code>2 = 3 × 1 + (−1)</code> → quả <code>27 g</code> mang hệ số <b>−1</b> (đĩa Trái ✓);<br/>
        • <code>1 = 3 × 0 + (+1)</code> → quả <code>81 g</code> mang hệ số <b>+1</b> (đĩa Phải ✓).<br/>
        Mã tam phân cân bằng là <code>(+1, −1, 0, −1, −1)₃</code> có đúng <b>4 chữ số khác 0</b> ⇒ <b>4 quả cân</b>!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chỉ đếm 3 quả ở đĩa Trái mà quên cộng quả 81 g ở đĩa Phải!</div>Đề hỏi tổng số quả cân sử dụng trên cả hai đĩa: gồm <code>1</code> quả ở đĩa Phải (<code>81 g</code>) + <code>3</code> quả ở đĩa Trái (<code>27, 3, 1 g</code>) = <b>4 quả cân</b>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>4 quả cân</b> (Đĩa Trái: <code>50 + 27 + 3 + 1 = 81 g</code>; Đĩa Phải: <code>81 g</code>).`
    }
  };

  // --------------------------------------------------------------------------
  // 212: LỚP 7 — DẠNG 12: CHIA KẸO EULER (STARS AND BARS) & SONG ÁNH VÁCH NGĂN
  // --------------------------------------------------------------------------
  const ARCH_212 = {
    id: 212,
    code: 'L7 • Dạng 12',
    grade: 7,
    gradeLabel: 'Lớp 7',
    stars: 4,
    isRecent2026: true,
    contestRegion: 'us',
    contestYear: 2025,
    exam: 'AMC 8/10, MATHCOUNTS Target & BmMT Berkeley',
    topic: 'Dạng 12: Chia kẹo Euler (Stars & Bars)',
    shortTitle: 'Chia Kẹo Euler (Stars & Bars)',
    title: 'Lớp 7 – Dạng 12 (Tổ Hợp Đặc Sản Mỹ AMC & MATHCOUNTS): Bài Toán Chia Kẹo Euler — Ngôi Sao & Vách Ngăn',
    vizId: 'g7_starsbars',
    vizTitle: 'Mô Hình 10 Ngôi Sao ★ & 3 Vách Ngăn | : Nhấp Chọn 3 Trong 9 Khe Giữa Để Chia Cho 4 CLB (C(9,3) = 84)',
    vizGuideHtml: 'Nhấp trực tiếp vào 9 khe trống giữa 10 ngôi sao <code>★</code> để dời vị trí 3 thanh vách ngăn <code>|</code> và quan sát <b>song ánh 1–1</b> giữa vị trí vách ngăn với bộ nghiệm nguyên dương <code>(x₁, x₂, x₃, x₄)</code>!',
    statementHtml: `
      <p>Ban tổ chức hội trại STEM có <b><code>10</code> tấm vé mời</b> giống hệt nhau cần trao hết cho <b><code>4</code> câu lạc bộ</b> khác nhau: <i>CLB Toán, CLB Tin học, CLB Vật lý</i> và <i>CLB Robotics</i>.</p>
      <p>Để khích lệ phong trào, <b>mỗi câu lạc bộ phải nhận được ít nhất <code>1</code> tấm vé</b>.</p>
      <p><b>Câu hỏi:</b> Hỏi ban tổ chức có tất cả <b>bao nhiêu cách phân chia</b> số lượng vé cho 4 câu lạc bộ?</p>
    `,
    answerPlaceholder: 'Nhập tổng số cách chia vé...',
    acceptedAnswers: ['84', '84 cach', '84 cách'],
    hints: [
      'Vì các tấm vé giống hệt nhau, một cách chia hoàn toàn được xác định bởi bộ 4 số nguyên dương <span class="m-inline">(x₁, x₂, x₃, x₄)</span> sao cho <span class="m-inline">x₁ + x₂ + x₃ + x₄ = 10</span> (với <span class="m-inline">xᵢ ≥ 1</span>). Hãy xếp <code>10</code> tấm vé thành một hàng ngang: <code>★ _ ★ _ ★ _ ★ _ ★ _ ★ _ ★ _ ★ _ ★ _ ★</code>!',
      'Giữa <code>10</code> ngôi sao đứng thẳng hàng có chính xác <b><code>9</code> khe trống ở giữa</b>! Để chia hàng 10 ngôi sao này thành <code>4</code> đoạn khác rỗng từ trái sang phải cho 4 CLB, bạn cần đặt mấy thanh <b>vách ngăn <code>|</code></b> vào các khe đó (mỗi khe tối đa 1 vách)?',
      'Cần đặt đúng <code>4 − 1 = 3</code> vách ngăn vào <code>10 − 1 = 9</code> khe trống! Hãy tính số tổ hợp <span class="m-inline">C(9, 3)</span>!'
    ],
    hintHtml: '<b>Gợi ý Socratic:</b> Xếp 10 ngôi sao thẳng hàng tạo ra <code>9</code> khe ở giữa; chọn <code>3</code> khe để đặt 3 vách ngăn chia thành 4 phần khác rỗng!',
    thinkingHtml: `
      <ol>
        <li><b>Tại sao "Stars and Bars" (Ngôi sao &amp; Vách ngăn) là kỹ thuật Tổ hợp số 1 của học sinh Mỹ?</b> Vì nó biến bài toán đếm nghiệm phương trình <span class="m-inline">x₁ + x₂ + ··· + xₖ = n</span> (nếu liệt kê từng trường hợp sẽ hàng chục nhánh dễ sót!) thành <b>một phép chọn tổ hợp duy nhất</b> trong 5 giây!</li>
        <li><b>Phân biệt rạch ròi 2 công thức cốt lõi:</b><br/>
          • <i>Nghiệm nguyên dương (<span class="m-inline">xᵢ ≥ 1</span>):</i> Cấm hai vách chạm nhau ⇒ Chọn <span class="m-inline">k − 1</span> khe trong <span class="m-inline">n − 1</span> khe: <b><span class="m-inline">C(n − 1, k − 1)</span></b>.<br/>
          • <i>Nghiệm tự nhiên (<span class="m-inline">xᵢ ≥ 0</span>, cho phép hộp rỗng):</i> Xếp chung <span class="m-inline">n</span> sao và <span class="m-inline">k − 1</span> vách trên <span class="m-inline">n + k − 1</span> chỗ: <b><span class="m-inline">C(n + k − 1, k − 1)</span></b>!</li>
      </ol>
    `,
    trapHtml: `<div class="trap-title">⚠ Bẫy đếm nhầm 11 khe hoặc đặt 4 vách ngăn thay vì 3 vách!</div>Muốn chia một thanh gỗ thành <code>4</code> đoạn chỉ cần cưa <b><code>3</code> nhát</b> (3 vách ngăn)! Và vì mỗi CLB cần <code>≥ 1</code> vé nên không được đặt vách ở 2 đầu mút ngoài cùng và không được đặt 2 vách chung 1 khe ⇒ Chỉ được chọn trong <code>10 − 1 = 9</code> khe giữa!`,
    finalAnswerHtml: `Đáp số: <b>84 cách chia</b> (<span class="m-inline">C(10 − 1, 4 − 1) = C(9, 3) = 84</span>).`,
    mindsetHtml: `
      <p><b>Cầu nối sang Học máy &amp; Đa thức nhiều biến:</b> Số đơn thức bậc <code>d</code> của <code>k</code> biến <span class="m-inline">x₁<sup>a₁</sup>···xₖ<sup>aₖ</sup></span> (<span class="m-inline">a₁ + ··· + aₖ = d, aᵢ ≥ 0</span>) trong Đại số và AI Polynomial Kernel chính là công thức Stars &amp; Bars <span class="m-inline">C(d + k − 1, k − 1)</span>!</p>
    `,
    solutions: [
      {
        tab: 'Cách 1: Đặt 3 vách vào 9 khe ★',
        title: 'Song ánh trực quan giữa bộ nghiệm nguyên dương và vị trí vách ngăn',
        bodyHtml: `
          <p>Xếp <code>10</code> tấm vé (<code>★</code>) thành một hàng ngang. Ở giữa hai tấm vé liên tiếp có một khe trống, tạo thành tất cả <code>10 − 1 = 9</code> khe trống.</p>
          <p>Mỗi cách chọn ra <b><code>3</code> khe khác nhau</b> trong <code>9</code> khe đó để đặt 3 thanh vách ngăn (<code>|</code>) sẽ chia hàng 10 tấm vé thành đúng 4 nhóm liên tiếp khác rỗng tương ứng cho 4 CLB (ví dụ <code>★ ★ | ★ ★ ★ | ★ | ★ ★ ★ ★</code> ứng với <code>(2, 3, 1, 4)</code>). Ngược lại, mọi cách chia hợp lệ đều ứng với duy nhất 1 cách đặt 3 vách. Vậy số cách chia là:</p>
          <div class="math-block">${binom('9', '3')} = ${frac('9 × 8 × 7', '3 × 2 × 1')} = <b>84 cách</b></div>
        `
      },
      {
        tab: 'Cách 2: Phát trước 1 vé (Đổi biến)',
        title: 'Đưa về bài toán cho phép hộp rỗng y₁ + y₂ + y₃ + y₄ = 6 (yᵢ ≥ 0)',
        bodyHtml: `
          <p>Ta phát trước cho mỗi câu lạc bộ đúng <code>1</code> tấm vé (tốn <code>4</code> vé). Trong tay còn lại <code>10 − 4 = 6</code> tấm vé phát tự do (lúc này một CLB có thể nhận thêm <code>0</code> vé!).</p>
          <p>Xếp chung <code>6</code> tấm vé còn lại (<code>★</code>) và <code>3</code> thanh vách ngăn (<code>|</code>) vào <code>6 + 3 = 9</code> vị trí trên một hàng (ví dụ <code>| ★ ★ | | ★ ★ ★ ★</code> ứng với thêm <code>(0, 2, 0, 4)</code> ⇒ tổng <code>(1, 3, 1, 5)</code>):</p>
          <div class="math-block">${binom('6 + 4 − 1', '4 − 1')} = ${binom('9', '3')} = <b>84 cách</b></div>
        `
      },
      {
        tab: 'Cách 3: Phân loại bộ số + Hoán vị',
        title: 'Kiểm chứng độc lập bằng liệt kê phân hoạch số 10 thành 4 phần',
        bodyHtml: `
          <p>Mọi bộ 4 số nguyên dương có tổng bằng 10 (không kể thứ tự) chỉ gồm 9 mẫu phân hoạch:</p>
          <ul>
            <li><code>(7,1,1,1)</code>: 4 hoán vị; &nbsp; <code>(6,2,1,1)</code>: 12 hoán vị; &nbsp; <code>(5,3,1,1)</code>: 12 hoán vị;</li>
            <li><code>(5,2,2,1)</code>: 12 hoán vị; &nbsp; <code>(4,4,1,1)</code>: 6 hoán vị; &nbsp; <code>(4,3,2,1)</code>: 24 hoán vị;</li>
            <li><code>(4,2,2,2)</code>: 4 hoán vị; &nbsp; <code>(3,3,3,1)</code>: 4 hoán vị; &nbsp; <code>(3,3,2,2)</code>: 6 hoán vị.</li>
          </ul>
          <p>Cộng lại: <span class="m-inline">4 + 12 + 12 + 12 + 6 + 24 + 4 + 4 + 6 = <b>84 cách</b></span> (khớp 100%, và thấy rõ Stars &amp; Bars nhanh gấp 10 lần)!</p>
        `
      }
    ],
    exam2: {
      title: 'Đề 2 (MATHCOUNTS Target & AMC 10): Phương Trình Nghiệm Nguyên Có Cận Dưới Khác Nhau (0, 1, 2, 3)',
      exam: 'MATHCOUNTS Target & AMC 10 (Mỹ)',
      twistSummary: 'Biến đổi kinh điển của AMC 10: Bốn ẩn có 4 ngưỡng tối thiểu lệch hẳn nhau (a ≥ 0, b ≥ 1, c ≥ 2, d ≥ 3) — phải đổi biến chuẩn hóa đồng loạt về ≥ 0!',
      statementHtml: `
        <p>Xét phương trình bốn ẩn nguyên:</p>
        <div class="math-block">a + b + c + d = 15</div>
        <p>Biết rằng các ẩn phải thỏa mãn đồng thời bốn điều kiện chặn dưới khác nhau: <b><code>a ≥ 0</code></b>, <b><code>b ≥ 1</code></b>, <b><code>c ≥ 2</code></b> và <b><code>d ≥ 3</code></b>.</p>
        <p><b>Câu hỏi:</b> Có tất cả bao nhiêu bộ bốn số nguyên có thứ tự <code>(a, b, c, d)</code> thỏa mãn yêu cầu trên?</p>
      `,
      answerPlaceholder: 'Nhập số bộ nghiệm (a, b, c, d)...',
      acceptedAnswers: ['220', '220 bo', '220 bộ'],
      thinkingHtml: `
        <ol>
          <li><b>Chuẩn hóa mọi cận dưới về <code>≥ 0</code> ("Phát đủ định mức sàn trước"):</b> Coi <code>a, b, c, d</code> là 4 chiếc giỏ nhận 15 quả táo, trong đó giỏ B đòi tối thiểu 1 quả, giỏ C đòi 2 quả, giỏ D đòi 3 quả ⇒ Bỏ sẵn vào 4 giỏ <code>0 + 1 + 2 + 3 = 6</code> quả táo!</li>
          <li><b>Áp dụng công thức hộp có thể rỗng:</b> Số táo tự do còn lại là <code>15 − 6 = 9</code> quả chia vào <code>4</code> giỏ (<span class="m-inline">≥ 0</span>) ⇒ <span class="m-inline">C(9 + 4 − 1, 4 − 1)</span>!</li>
        </ol>
      `,
      hints: [
        `Đừng tách trường hợp <code>a = 0</code> và <code>a ≥ 1</code>! Hãy đặt ẩn phụ để đưa cả 4 biến về cùng điều kiện <b>lớn hơn hoặc bằng 0</b>: đặt <span class="m-inline">a′ = a</span>, <span class="m-inline">b′ = b − 1</span>, <span class="m-inline">c′ = c − 2</span>, <span class="m-inline">d′ = d − 3</span>!`,
        `Khi đó <span class="m-inline">a′, b′, c′, d′ ≥ 0</span> và tổng mới của chúng bằng <span class="m-inline">15 − (0 + 1 + 2 + 3) = 9</span>!`,
        `Xếp chung <code>9</code> ngôi sao và <code>4 − 1 = 3</code> thanh vách ngăn trên một hàng gồm <code>9 + 3 = 12</code> vị trí: tính <span class="m-inline">C(12, 3)</span>!`
      ],
      solutionHtml: `
        <p><b>Bước 1 (Đổi biến khử cận dưới lệch):</b> Đặt <span class="m-inline">a' = a</span>, <span class="m-inline">b' = b − 1</span>, <span class="m-inline">c' = c − 2</span>, <span class="m-inline">d' = d − 3</span>. Điều kiện bài toán tương đương 1–1 với <span class="m-inline">a', b', c', d' ∈ ℕ</span> (tức <code>≥ 0</code>) và:</p>
        <div class="math-block">a' + b' + c' + d' = 15 − (0 + 1 + 2 + 3) = 9</div>
        <p><b>Bước 2 (Áp dụng Stars and Bars cho nghiệm không âm):</b> Xếp <code>9</code> ngôi sao và <code>4 − 1 = 3</code> vách ngăn vào <code>12</code> vị trí:</p>
        <div class="math-block">${binom('9 + 4 − 1', '4 − 1')} = ${binom('12', '3')} = ${frac('12 × 11 × 10', '3 × 2 × 1')} = <b>220 bộ nghiệm</b></div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đổi biến sang Nghiệm Nguyên Dương <code>≥ 1</code> để dùng công thức Khe trống <code>C(N − 1, k − 1)</code>):</b> Nếu bạn chỉ thích nhớ <i>duy nhất 1 công thức</i> nghiệm nguyên dương (đỡ nhầm lẫn giữa hai công thức!): hãy cộng bù sao cho cả 4 biến đều <b><code>≥ 1</code></b>! Đặt <span class="m-inline">A = a + 1 ≥ 1</span>, <span class="m-inline">B = b ≥ 1</span>, <span class="m-inline">C = c − 1 ≥ 1</span>, <span class="m-inline">D = d − 2 ≥ 1</span>. Khi đó:<br/>
        <span class="m-inline">A + B + C + D = (a + b + c + d) + 1 − 1 − 2 = 15 − 2 = 13</span> (với <span class="m-inline">A, B, C, D ≥ 1</span>)!<br/>
        Đặt <code>3</code> vách ngăn vào <code>13 − 1 = 12</code> khe trống giữa 13 ngôi sao cho ngay <span class="m-inline">${binom('12','3')} = <b>220 bộ nghiệm</b></span> (mẹo chống nhầm công thức tuyệt đối)!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy áp nhầm công thức C(9 − 1, 3) = C(8, 3) = 56 sau khi đổi về ≥ 0!</div>Sau khi đã trừ đi <code>6</code> để đưa về <span class="m-inline">a'+b'+c'+d' = 9</span> với các biến <b><code>≥ 0</code></b> (được phép bằng 0!), hai vách ngăn được phép đứng sát nhau nên tổng số vị trí là <code>9 + 3 = 12</code> (<span class="m-inline">C(12, 3) = 220</span>) chứ không phải <code>9 − 1 = 8</code>!`,
      finalAnswerHtml: `Đáp số Đề 2: <b>220 bộ nghiệm</b> (<code>C(12, 3) = 220</code>).`
    },
    exam3: {
      title: 'Đề 3 (AMC 10A & BmMT UC Berkeley 2024–2025): Chọn 5 Trạm Đèn Không Kề Nhau Trên Dãy 15 Trạm',
      exam: 'AMC 10A & BmMT UC Berkeley (Mỹ)',
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      twistSummary: 'Song ánh thiên tài của Olympic Mỹ: Biến 5 trạm đèn ĐƯỢC CHỌN thành 5 thanh vách ngăn chia 10 trạm đèn TẮT thành 6 khoảng cách (4 khoảng giữa ≥ 1)!',
      statementHtml: `
        <p>Dọc theo đại lộ có <b><code>15</code> trạm đèn</b> xếp thành một hàng thẳng đánh số từ <code>1</code> đến <code>15</code>. Kỹ sư cần chọn ra đúng <b><code>5</code> trạm đèn</b> để bật đèn pha công suất cao, sao cho <b>không có bất kỳ hai trạm đèn sáng nào nằm sát cạnh nhau</b>.</p>
        <p><b>Câu hỏi:</b> Hỏi kỹ sư có tất cả <b>bao nhiêu cách chọn</b> 5 trạm đèn thỏa mãn?</p>
      `,
      answerPlaceholder: 'Nhập số cách chọn 5 trạm không kề nhau...',
      acceptedAnswers: ['462', '462 cach', '462 cách'],
      thinkingHtml: `
        <ol>
          <li><b>Đảo ngược góc nhìn — Xếp 10 trạm TẮT trước!</b> Khi chọn <code>5</code> trạm SÁNG trong <code>15</code> trạm, chắc chắn còn lại <code>15 − 5 = 10</code> trạm TẮT!</li>
          <li><b>Chèn SÁNG vào khe của TẮT (hoặc dùng phương trình khoảng trống Stars &amp; Bars):</b> Xếp <code>10</code> trạm TẮT ra trước sẽ tạo thành <b><code>11</code> khe</b> (gồm 9 khe giữa + 2 khe ở hai đầu mút ngoài cùng). Chỉ cần thả <code>5</code> trạm SÁNG vào <code>11</code> khe đó (mỗi khe tối đa 1 trạm) rồi đánh số lại từ 1 đến 15!</li>
        </ol>
      `,
      hints: [
        'Nếu chọn trực tiếp trên <code>1..15</code> sẽ rất rắc rối vì chọn số ở biên khác với chọn số ở giữa! Thay vào đó, hãy để <b><code>10</code> bóng đèn TẮT</b> (<code>○</code>) xếp thành hàng ngang trước!',
        'Xung quanh <code>10</code> bóng đèn tắt <code>_ ○ _ ○ _ ○ _ ○ _ ○ _ ○ _ ○ _ ○ _ ○ _ ○ _</code> có tất cả <b>bao nhiêu vị trí khe</b> (tính cả khe ngoài cùng bên trái và khe ngoài cùng bên phải)?',
        'Có chính xác <code>10 + 1 = 11</code> khe! Chọn <code>5</code> khe bất kỳ trong <code>11</code> khe này để đặt 5 bóng đèn SÁNG (sau đó đánh số thứ tự từ 1 đến 15 từ trái qua phải) sẽ đảm bảo không có hai bóng sáng nào kề nhau: tính <span class="m-inline">C(11, 5)</span>!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập song ánh Khe trống):</b> Mọi cấu hình hợp lệ đều gồm đúng <code>5</code> trạm Sáng (<code>★</code>) và <code>15 − 5 = 10</code> trạm Tắt (<code>○</code>) sao cho không có hai chữ <code>★</code> nào đứng liền nhau.</p>
        <p><b>Bước 2 (Xếp 10 trạm Tắt trước):</b> Đặt <code>10</code> chữ <code>○</code> thành một hàng ngang tạo ra <code>10 + 1 = 11</code> khe xen kẽ (9 khe giữa và 2 khe ở hai đầu): <code>_ ○ _ ○ _ ··· _ ○ _</code>.</p>
        <p><b>Bước 3 (Chọn 5 khe đặt trạm Sáng):</b> Chọn <code>5</code> trong <code>11</code> khe (mỗi khe đặt đúng 1 chữ <code>★</code>), rồi đánh số toàn bộ 15 vị trí từ <code>1</code> đến <code>15</code>. Phép dựng này là song ánh 1–1, nên số cách chọn là:</p>
        <div class="math-block">${binom('11', '5')} = ${frac('11 × 10 × 9 × 8 × 7', '5 × 4 × 3 × 2 × 1')} = <b>462 cách</b></div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đại số hóa bằng Stars &amp; Bars trên 6 khoảng cách &amp; Kỹ thuật Dịch chỉ số Kaplansky):</b><br/>
        • <i>Theo Stars &amp; Bars:</i> 5 trạm sáng đóng vai 5 vách ngăn chia 10 trạm tắt thành 6 khoảng <span class="m-inline">g₀ + g₁ + g₂ + g₃ + g₄ + g₅ = 10</span> với <span class="m-inline">g₀, g₅ ≥ 0</span> và 4 khoảng giữa <span class="m-inline">g₁, g₂, g₃, g₄ ≥ 1</span>. Đổi biến trừ 4 còn tổng <code>6</code> cho <code>6</code> biến không âm ⇒ <span class="m-inline">${binom('6 + 6 − 1','6 − 1')} = ${binom('11','5')} = <b>462</b></span>!<br/>
        • <i>Theo Dịch chỉ số:</i> Giả sử chọn <span class="m-inline">1 ≤ x₁ &lt; x₂ &lt; x₃ &lt; x₄ &lt; x₅ ≤ 15</span> với <span class="m-inline">xᵢ₊₁ − xᵢ ≥ 2</span>. Đặt <span class="m-inline">y₁ = x₁, y₂ = x₂ − 1, y₃ = x₃ − 2, y₄ = x₄ − 3, y₅ = x₅ − 4</span> thì <span class="m-inline">1 ≤ y₁ &lt; y₂ &lt; y₃ &lt; y₄ &lt; y₅ ≤ 11</span> ⇒ Chọn 5 số phân biệt từ <code>1..11</code> có <span class="m-inline">${binom('11','5')} = <b>462 cách</b></span>!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Công thức Vàng Bổ đề Kaplansky cho mọi bài AMC / AIME!</div>Chọn <code>k</code> phần tử không kề nhau trên hàng thẳng <code>n</code> phần tử luôn có đúng <b><span class="m-inline">C(n − k + 1, k)</span></b> cách! <i>(Mở rộng vòng tròn <code>n</code> trạm: công thức là <span class="m-inline">${frac('n','n − k')} C(n − k, k)</span>)</i>!`,
      finalAnswerHtml: `Đáp số Đề 3: <b>462 cách chọn</b> (<code>C(15 − 5 + 1, 5) = C(11, 5) = 462</code>).`
    },
    exam4: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Chia Kẹo Có Trần Hai Đầu 1 ≤ xᵢ ≤ 5 — Stars & Bars Kết Hợp Bao Hàm Loại Trừ',
      exam: 'AMC 10 / AIME & SMO Junior (Singapore)',
      twistSummary: 'Đỉnh cao Stars & Bars ở AMC 10 Câu 22+ và AIME: Khi mỗi người vừa có mức tối thiểu (≥ 1) vừa bị chặn mức tối đa (≤ 5), phải phối hợp Bao hàm – Loại trừ hoặc Đổi biến Phần bù đối xứng!',
      statementHtml: `
        <p>Cô giáo có <b><code>14</code> viên kẹo</b> giống hệt nhau chia hết cho <b><code>4</code> bạn học sinh</b> (An, Bình, Chi, Dũng) sao cho mỗi bạn nhận được <b>ít nhất <code>1</code> viên kẹo</b> nhưng <b>không ai nhận quá <code>5</code> viên kẹo</b> (<span class="m-inline">1 ≤ xᵢ ≤ 5</span>).</p>
        <p><b>Câu hỏi:</b> Hỏi cô giáo có tất cả <b>bao nhiêu cách chia kẹo</b> thỏa mãn?</p>
      `,
      answerPlaceholder: 'Nhập số cách chia kẹo có trần 1..5...',
      acceptedAnswers: ['68', '68 cach', '68 cách'],
      thinkingHtml: `
        <ol>
          <li><b>Xử lý chặn trên <span class="m-inline">xᵢ ≤ 5</span> bằng Bao hàm – Loại trừ (PIE):</b> Bỏ trần trên thì <span class="m-inline">x₁+x₂+x₃+x₄ = 14 (xᵢ ≥ 1)</span> có <span class="m-inline">C(13, 3) = 286</span> cách. Một bạn "phạm luật" tức là nhận <b><code>≥ 6</code> viên</b>! Trừ đi trường hợp ≥ 1 bạn nhận ≥ 6 viên, rồi cộng bù lại trường hợp 2 bạn cùng nhận ≥ 6 viên!</li>
          <li><b>Tuyệt chiêu Đổi biến Phần bù <span class="m-inline">yᵢ = 5 − xᵢ</span> siêu nhanh:</b> Vì tổng trần <code>4 × 5 = 20</code> rất gần <code>14</code>, số kẹo "còn thiếu so với mức trần 5" chỉ có tổng bằng <code>20 − 14 = 6</code>!</li>
        </ol>
      `,
      hints: [
        'Nếu CHƯA có giới hạn trần <code>≤ 5</code>, số cách chia <code>14</code> viên kẹo cho 4 bạn (mỗi bạn <code>≥ 1</code>) theo Đề 1 là <span class="m-inline">C(13, 3) = 286</span> cách. Bây giờ hãy loại bỏ các cách chia vi phạm (có bạn nhận <b><code>≥ 6</code> viên</b>)!',
        'Nếu cố định 1 bạn vi phạm (ví dụ An nhận <code>≥ 6</code> viên, tức phát trước cho An 5 viên thừa thì tổng còn <code>14 − 5 = 9</code> viên với mọi người <code>≥ 1</code>): có <span class="m-inline">C(8, 3) = 56</span> cách cho mỗi bạn × 4 bạn = <code>224</code>! Nhưng cẩn thận: liệu có thể <b>2 bạn cùng nhận ≥ 6 viên</b> một lúc không?',
        'CÓ! Vì <code>6 + 6 + 1 + 1 = 14 ≤ 14</code>! Chọn 2 trong 4 bạn cùng vi phạm (<code>C(4,2) = 6</code> cặp), mỗi cặp phát trước <code>5 + 5 = 10</code> viên còn tổng <code>4</code> viên cho 4 người (<code>≥ 1</code>) có <span class="m-inline">C(3, 3) = 1</span> cách ⇒ Theo Bao hàm – Loại trừ: <code>286 − 224 + 6</code>!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Tổng không chặn trần trên):</b> Số nghiệm nguyên dương của <span class="m-inline">x₁ + x₂ + x₃ + x₄ = 14</span> (<span class="m-inline">xᵢ ≥ 1</span>) là <span class="m-inline">${binom('13','3')} = 286</span>.</p>
        <p><b>Bước 2 (Áp dụng Nguyên lý Bao hàm – Loại trừ cho biến cố vi phạm <span class="m-inline">xᵢ ≥ 6</span>):</b></p>
        <ul>
          <li><b>1 bạn nhận <code>≥ 6</code> viên:</b> Chọn 1 trong 4 bạn có <code>4</code> cách; trừ trước 5 viên của bạn đó còn tổng <span class="m-inline">14 − 5 = 9</span> (<span class="m-inline">≥ 1</span>) có <span class="m-inline">${binom('8','3')} = 56</span> cách ⇒ Trừ đi <span class="m-inline">4 × 56 = 224</span>.</li>
          <li><b>2 bạn cùng nhận <code>≥ 6</code> viên:</b> Chọn 2 trong 4 bạn có <span class="m-inline">${binom('4','2')} = 6</span> cặp; trừ trước <code>5 + 5 = 10</code> viên còn tổng <span class="m-inline">14 − 10 = 4</span> (<span class="m-inline">≥ 1</span>) có duy nhất <span class="m-inline">${binom('3','3')} = 1</span> cách (ví dụ <code>6, 6, 1, 1</code>) ⇒ Cộng bù lại <span class="m-inline">6 × 1 = 6</span>.</li>
          <li><b>3 bạn nhận <code>≥ 6</code> viên:</b> <span class="m-inline">6 × 3 + 1 = 19 &gt; 14</span> ⇒ Vô nghiệm (0 cách).</li>
        </ul>
        <div class="math-block">Số cách hợp lệ = 286 − 224 + 6 = <b>68 cách</b></div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Đổi biến Đối xứng từ Trần xuống <span class="m-inline">yᵢ = 5 − xᵢ</span> — Giải trong 15 giây không sợ quên cộng bù!):</b> Đặt <span class="m-inline">yᵢ = 5 − xᵢ</span> là số kẹo bạn thứ <code>i</code> nhận <i>ít hơn mức tối đa 5</i>. Vì <span class="m-inline">1 ≤ xᵢ ≤ 5</span> nên <span class="m-inline">0 ≤ yᵢ ≤ 4</span> và tổng rất nhỏ:<br/>
        <span class="m-inline">y₁ + y₂ + y₃ + y₄ = 20 − 14 = 6</span>!<br/>
        • Số nghiệm không âm bất kỳ (<span class="m-inline">yᵢ ≥ 0</span>) của tổng bằng <code>6</code> là <span class="m-inline">${binom('6 + 3','3')} = ${binom('9','3')} = 84</span>.<br/>
        • Các nghiệm vi phạm <span class="m-inline">yᵢ ≥ 5</span> (chỉ có thể 1 biến ≥ 5 vì tổng bằng 6!): hoặc một biến bằng <code>6</code> và ba biến bằng <code>0</code> (<code>4</code> hoán vị của <code>6,0,0,0</code>), hoặc một biến bằng <code>5</code>, một biến bằng <code>1</code> và hai biến bằng <code>0</code> (<code>4 × 3 = 12</code> hoán vị của <code>5,1,0,0</code>) → Tổng vi phạm = <code>4 + 12 = 16</code>.<br/>
        Trừ đi: <span class="m-inline">84 − 16 = <b>68 cách</b></span> (nhanh như chớp và khớp tuyệt đối)!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Cái bẫy chết người ra "62" vì quên cộng bù giao 2 bạn cùng ≥ 6!</div>Rất nhiều thí sinh AMC 10 chỉ tính <code>286 − 4 × 56 = 62</code> rồi dừng! Phải luôn kiểm tra xem <code>2 × 6 + 1 + 1 = 14 ≤ Tổng</code> có xảy ra không: bộ nghiệm <code>(6, 6, 1, 1)</code> đã bị trừ tới 2 lần nên bắt buộc phải <b>cộng bù <code>+6</code></b> để ra <b>68</b>!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>68 cách chia</b> (<code>286 − 224 + 6 = 68</code>, hoặc theo phần bù trần <code>84 − 16 = 68</code>).`
    }
  };

  // --------------------------------------------------------------------------
  // 312: LỚP 8 — DẠNG 12: KỲ VỌNG TUYẾN TÍNH (LINEARITY OF EXPECTATION) & BIẾN CHỈ THỊ
  // --------------------------------------------------------------------------
  const ARCH_312 = {
    id: 312,
    code: 'L8 • Dạng 12',
    grade: 8,
    gradeLabel: 'Lớp 8',
    stars: 5,
    isRecent2026: true,
    contestRegion: 'us',
    contestYear: 2025,
    exam: 'MATHCOUNTS National, AMC 10/12, HMMT & CMIMC',
    topic: 'Dạng 12: Kỳ vọng tuyến tính & Biến chỉ thị',
    shortTitle: 'Kỳ Vọng Tuyến Tính Trả Mũ (E = 1)',
    title: 'Lớp 8 – Dạng 12 (Xác Suất Vũ Khí Tối Thượng Mỹ HMMT / AMC 10): Tính Tuyến Tính Của Kỳ Vọng & Biến Ngẫu Nhiên Chỉ Thị',
    vizId: 'g8_expectation',
    vizTitle: 'Ma Trận Biến Chỉ Thị & Mô Phỏng Monte Carlo 1000 Lượt Chia Mũ: Bất Biến Kỳ Vọng E[X] = 1 Cho Mọi Sĩ Số N!',
    vizGuideHtml: 'Đổi sĩ số lớp <code>N</code> từ <code>2</code> đến <code>12</code> học sinh và bấm <b>🎲 Chia mũ ngẫu nhiên 1000 lần</b> để chứng kiến giá trị trung bình thực nghiệm luôn hội tụ sát nút về đúng <b><code>1.00</code> học sinh</b>!',
    statementHtml: `
      <p>Sau buổi lễ tốt nghiệp trại hè <b>MATHCOUNTS</b>, có <b><code>10</code> học sinh</b> cùng tung <code>10</code> chiếc mũ (mỗi chiếc có ghi tên riêng của từng bạn) lên không trung. Khi mũ rơi xuống, mỗi bạn nhặt ngẫu nhiên <code>1</code> chiếc mũ (mọi cách phân phối <span class="m-inline">10!</span> đều đồng khả năng).</p>
      <p>Gọi <code>X</code> là số lượng học sinh nhặt được <b>đúng chiếc mũ của chính mình</b>.</p>
      <p><b>Câu hỏi:</b> Tính giá trị trung bình theo lý thuyết xác suất (<b>kỳ vọng toán học <span class="m-inline">E[X]</span></b>) của số học sinh nhận đúng mũ của mình.</p>
    `,
    answerPlaceholder: 'Nhập giá trị kỳ vọng E[X]...',
    acceptedAnswers: ['1', '1.0', '1,0', '1 hoc sinh', '1 học sinh'],
    hints: [
      'Đừng cố tính xác suất có đúng 0 bạn, 1 bạn, 2 bạn, ..., 10 bạn nhận đúng mũ trên mẫu số <span class="m-inline">10! = 3,628,800</span>! Hãy thử tính trung bình cho lớp siêu nhỏ <b><code>N = 2</code> bạn</b> và <b><code>N = 3</code> bạn</b> (<code>6</code> hoán vị) xem trung bình bằng mấy!',
      'Với <code>N = 2</code>: hoán vị <code>(1,2)</code> có 2 bạn đúng, <code>(2,1)</code> có 0 bạn đúng ⇒ Trung bình <code>(2 + 0)/2 = 1</code>! Với <code>N = 3</code>: <code>(1,2,3)→3</code>, ba hoán vị đổi 2 người có <code>1</code> bạn đúng, hai hoán vị xoay vòng có <code>0</code> bạn đúng ⇒ Trung bình <code>(3 + 1 + 1 + 1 + 0 + 0)/6 = 6/6 = 1</code>!',
      '<b>Bí quyết Biến Chỉ Thị:</b> Xét riêng bạn thứ <code>k</code> (<code>k = 1..10</code>): xác suất riêng bạn <code>k</code> nhận đúng chiếc mũ của mình là <code>1/10</code> (kỳ vọng đóng góp <code>1/10</code>). Nhờ <b>Tính tuyến tính của Kỳ vọng</b> <span class="m-inline">E[I₁ + ··· + I₁₀] = E[I₁] + ··· + E[I₁₀]</span> (đúng ngay cả khi các biến phụ thuộc nhau!), cộng 10 bạn lại ra bao nhiêu?'
    ],
    hintHtml: '<b>Gợi ý Socratic:</b> Tách <span class="m-inline">X = I₁ + I₂ + ··· + I₁₀</span> với <span class="m-inline">Iₖ ∈ {0, 1}</span> chỉ thị bạn thứ <code>k</code> nhận đúng mũ (xác suất <code>1/10</code>) rồi cộng 10 kỳ vọng thành phần!',
    thinkingHtml: `
      <ol>
        <li><b>"Siêu năng lực" được dạy sớm nhất trong các CLB Toán Mỹ (AoPS / MATHCOUNTS / HMMT):</b> Định lý <b>Tính tuyến tính của Kỳ vọng</b> khẳng định <span class="m-inline">E[X₁ + X₂ + ··· + Xₙ] = E[X₁] + E[X₂] + ··· + E[Xₙ]</span> <b>LUÔN ĐÚNG TUYỆT ĐỐI</b> ngay cả khi các biến <span class="m-inline">Xᵢ</span> <i>phụ thuộc chặt chẽ vào nhau</i> (ví dụ bạn 1 lấy nhầm mũ bạn 2 ảnh hưởng trực tiếp đến bạn 2)!</li>
        <li><b>Kỹ thuật Biến Chỉ Thị (Indicator Variable <span class="m-inline">Iₖ ∈ {0, 1}</span>):</b> Hễ bài toán hỏi kỳ vọng "số lượng đối tượng thỏa tính chất P", ta đặt <span class="m-inline">Iₖ = 1</span> nếu đối tượng <code>k</code> thỏa P và <code>0</code> nếu không ⇒ <span class="m-inline">E[Iₖ] = P(Iₖ = 1)</span>, biến bài toán tổng thể phức tạp thành xác suất của <b>1 phần tử đơn lẻ</b>!</li>
      </ol>
    `,
    trapHtml: `<div class="trap-title">⚠ Hai ngộ nhận trực giác rất phổ biến của học sinh!</div>(1) Tưởng lớp càng đông (100 người, 1000 người) thì trung bình càng ít hoặc càng nhiều người nhận đúng mũ — thực tế khi <code>N</code> tăng, xác suất mỗi người giảm còn <code>1/N</code> nhưng số người lại nhân <code>N</code> nên <span class="m-inline">N × (1/N) = <b>1</b></span> bất biến vĩnh viễn! (2) Tưởng không có trường hợp "đúng 9 người nhận đúng mũ" (vì người thứ 10 tự động đúng) sẽ làm lệch tổng — tính tuyến tính đã tự bao gồm mọi tương quan đó!`,
    finalAnswerHtml: `Đáp số: <b>1</b> (Trung bình luôn có đúng <code>1</code> học sinh nhận đúng mũ, bất biến với mọi số lượng <code>N ≥ 1</code>!).`,
    mindsetHtml: `
      <p><b>Ứng dụng trong Khoa học Máy tính (Thuật toán Ngẫu nhiên Quicksort &amp; Hashing):</b> Chính kỹ thuật Biến chỉ thị này là công cụ chuẩn để chứng minh thuật toán sắp xếp nhanh <i>Randomized Quicksort</i> có số phép so sánh trung bình <span class="m-inline">O(N log N)</span> và phân tích độ đụng độ bảng băm (Hash Table) trong CMIMC / đại học MIT &amp; CMU!</p>
    `,
    solutions: [
      {
        tab: 'Cách 1: Biến chỉ thị & Tuyến tính ★',
        title: 'Lời giải 3 dòng chuẩn HMMT / AMC 10 không cần đếm hoán vị mất trật tự',
        bodyHtml: `
          <p>Với mỗi học sinh thứ <code>k</code> (<code>k = 1, 2, ..., 10</code>), đặt <b>biến ngẫu nhiên chỉ thị</b> <span class="m-inline">Iₖ = 1</span> nếu học sinh <code>k</code> nhận đúng mũ của mình, và <span class="m-inline">Iₖ = 0</span> nếu nhận sai mũ. Khi đó tổng số học sinh nhận đúng mũ là <span class="m-inline">X = I₁ + I₂ + ··· + I₁₀</span>.</p>
          <p>Xét riêng học sinh <code>k</code>: chiếc mũ của bạn ấy có khả năng rơi đều vào tay bất kỳ ai trong 10 bạn, nên <span class="m-inline">E[Iₖ] = 1 · P(Iₖ = 1) + 0 · P(Iₖ = 0) = ${frac('1', '10')}</span>. Theo <b>tính tuyến tính của kỳ vọng</b>:</p>
          <div class="math-block">E[X] = ∑<sub>k=1</sub><sup>10</sup> E[Iₖ] = 10 × ${frac('1', '10')} = <b>1</b></div>
        `
      },
      {
        tab: 'Cách 2: Đếm hai cách trên bảng 10! hoán vị',
        title: 'Chứng minh Tổ hợp thuần túy Lớp 8 hoàn toàn không cần công thức nâng cao',
        bodyHtml: `
          <p>Theo định nghĩa trung bình cộng trên toàn bộ <span class="m-inline">10!</span> hoán vị đồng khả năng: <span class="m-inline">E[X] = ${frac('Tổng số lượt nhận đúng mũ trên cả 10! hoán vị', '10!')}</span>.</p>
          <p>Ta đếm tử số <b>theo từng cột học sinh</b> thay vì theo từng hàng hoán vị: Cố định học sinh thứ <code>k</code> nhận đúng mũ số <code>k</code>, khi đó <code>9</code> chiếc mũ còn lại hoán vị tự do cho 9 bạn kia nên có đúng <span class="m-inline">9!</span> hoán vị mà học sinh <code>k</code> nhận đúng mũ! Nhân cho <code>10</code> học sinh:</p>
          <div class="math-block">E[X] = ${frac('10 × 9!', '10!')} = ${frac('10!', '10!')} = <b>1</b></div>
        `
      },
      {
        tab: 'Cách 3: Khảo sát mẫu nhỏ N = 1, 2, 3, 4',
        title: 'Kiểm chứng trực tiếp qua công thức Mất trật tự Euler Dₙ',
        bodyHtml: `
          <p>Kiểm tra trực tiếp bằng phân phối xác suất đầy đủ cho <code>N = 4</code> (<code>24</code> hoán vị):<br/>
          • Đúng 4 người: <code>1</code> cách (đóng góp <code>4×1 = 4</code>); &nbsp; Đúng 3 người: <code>0</code> cách;<br/>
          • Đúng 2 người: <span class="m-inline">C(4,2) × D₂ = 6 × 1 = 6</span> cách (đóng góp <code>2×6 = 12</code>);<br/>
          • Đúng 1 người: <span class="m-inline">C(4,1) × D₃ = 4 × 2 = 8</span> cách (đóng góp <code>1×8 = 8</code>); &nbsp; Đúng 0 người: <span class="m-inline">D₄ = 9</span> cách (<code>0×9 = 0</code>).<br/>
          Trung bình = <span class="m-inline">(4 + 12 + 8 + 0) / 24 = 24 / 24 = <b>1</b></span>!</p>
        `
      }
    ],
    exam2: {
      title: 'Đề 2 (AMC 10 & BMT UC Berkeley): Kỳ Vọng Số Cặp Nam – Nữ Đứng Kề Nhau Trên Hàng Ngang 10 Người',
      exam: 'AMC 10 & Berkeley Math Tournament (BMT)',
      twistSummary: 'Đặt biến chỉ thị trên KHE GIỮA HAI VỊ TRÍ thay vì trên từng người: 10 học sinh tạo ra 9 khe kề nhau, mỗi khe có cùng xác suất là cặp khác giới!',
      statementHtml: `
        <p>Xếp ngẫu nhiên <b><code>6</code> bạn Nam</b> và <b><code>4</code> bạn Nữ</b> thành một hàng ngang gồm <code>10</code> vị trí (mọi cách xếp đều đồng khả năng).</p>
        <p>Ta gọi một cặp hai vị trí đứng sát cạnh nhau là một <i>"cặp giao lưu"</i> nếu ở hai vị trí đó có <b>một bạn Nam và một bạn Nữ</b>.</p>
        <p><b>Câu hỏi:</b> Tính giá trị kỳ vọng (trung bình) của số <i>"cặp giao lưu"</i> trên hàng ngang đó. <i>(Nhập phân số tối giản <code>a/b</code> hoặc số thập phân)</i></p>
      `,
      answerPlaceholder: 'Nhập kỳ vọng dưới dạng 24/5 hoặc 4.8...',
      acceptedAnswers: ['24/5', '4.8', '4,8'],
      thinkingHtml: `
        <ol>
          <li><b>Đặt biến chỉ thị tại 9 KHE KỀ NHAU <code>(i, i + 1)</code>:</b> Hàng <code>10</code> người có đúng <code>9</code> cặp vị trí kề nhau: <code>(1,2), (2,3), ..., (9,10)</code>. Tổng số cặp giao lưu là <span class="m-inline">X = I₁ + I₂ + ··· + I₉</span>!</li>
          <li><b>Tính đối xứng vị trí tuyệt đẹp:</b> Xác suất để vị trí <code>i</code> và vị trí <code>i + 1</code> là 1 Nam + 1 Nữ giống hệt xác suất rút ngẫu nhiên 2 người từ 10 người được 1 Nam + 1 Nữ!</li>
        </ol>
      `,
      hints: [
        'Trên hàng ngang <code>10</code> chỗ đứng có tất cả bao nhiêu cặp chỗ đứng sát cạnh nhau? Có đúng <code>10 − 1 = 9</code> cặp kề nhau: <code>(1,2), (2,3), ..., (9,10)</code>!',
        'Xét riêng cặp vị trí đầu tiên <code>(1, 2)</code>: có <span class="m-inline">C(10, 2) = 45</span> cách chọn 2 bạn đứng vào hai chỗ đó, trong đó có bao nhiêu cách gồm <b>1 bạn Nam (trong 6 Nam) và 1 bạn Nữ (trong 4 Nữ)</b>?',
        'Có <code>6 × 4 = 24</code> cách khác giới trên tổng <code>45</code> cách ⇒ Xác suất tại 1 khe bất kỳ là <span class="m-inline">24/45 = 8/15</span>. Nhân với <code>9</code> khe theo tính tuyến tính của kỳ vọng rồi rút gọn!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập 9 biến chỉ thị cho 9 cặp vị trí kề nhau):</b> Trên hàng <code>10</code> vị trí có <code>9</code> cặp kề nhau <span class="m-inline">(i, i + 1)</span> với <span class="m-inline">i = 1..9</span>. Đặt <span class="m-inline">Iᵢ = 1</span> nếu cặp <span class="m-inline">(i, i + 1)</span> gồm 1 Nam và 1 Nữ, ngược lại <span class="m-inline">Iᵢ = 0</span>.</p>
        <p><b>Bước 2 (Tính xác suất tại một cặp kề bất kỳ):</b> Do mọi vị trí bình đẳng như nhau, xác suất hai chỗ <span class="m-inline">(i, i + 1)</span> khác giới là:</p>
        <div class="math-block">P(Iᵢ = 1) = ${frac('6 × 4', binom('10', '2'))} = ${frac('24', '45')} = ${frac('8', '15')}</div>
        <p><b>Bước 3 (Cộng tuyến tính 9 khe):</b></p>
        <div class="math-block">E[X] = ∑<sub>i=1</sub><sup>9</sup> E[Iᵢ] = 9 × ${frac('8', '15')} = <b>${frac('24', '5')} = 4.8</b></div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tính theo xác suất có điều kiện 2 chiều <code>Nam–Nữ + Nữ–Nam</code>):</b> Tại bất kỳ cặp kề <code>(i, i + 1)</code> nào:<br/>
        • Xác suất chỗ <code>i</code> là Nam VÀ chỗ <code>i + 1</code> là Nữ: <span class="m-inline">${frac('6','10')} × ${frac('4','9')} = ${frac('24','90')}</span>.<br/>
        • Xác suất chỗ <code>i</code> là Nữ VÀ chỗ <code>i + 1</code> là Nam: <span class="m-inline">${frac('4','10')} × ${frac('6','9')} = ${frac('24','90')}</span>.<br/>
        Cộng hai chiều rời nhau được <span class="m-inline">${frac('48','90')} = ${frac('8','15')}</span> cho mỗi khe. Nhân <code>9</code> khe thu được ngay <span class="m-inline">9 × ${frac('8','15')} = <b>${frac('24','5')} = 4.8</b></span>! <i>(Tổng quát cho <code>a</code> Nam và <code>b</code> Nữ luôn là <span class="m-inline">${frac('2ab','a + b')}</span> — ở đây <span class="m-inline">${frac('2 × 6 × 4','6 + 4')} = ${frac('48','10')} = 4.8</span>!)</i></p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên nhân 2 chiều (Nam–Nữ và Nữ–Nam) hoặc nhân nhầm 10 khe!</div>Nếu chỉ tính <code>(6/10) × (4/9) = 4/15</code> là mới tính chiều <code>Nam đứng trái, Nữ đứng phải</code>, thiếu mất chiều ngược lại <code>Nữ trái, Nam phải</code>! Và hàng thẳng 10 người chỉ có <b>9 khe</b> chứ không phải 10 khe (trừ khi đứng thành vòng tròn mới là 10 khe)!`,
      finalAnswerHtml: `Đáp số Đề 2: <b>24/5</b> (hay <b>4.8</b> — công thức tổng quát <code>2ab / (a + b)</code>).`
    },
    exam3: {
      title: 'Đề 3 (HMMT November & AMC 10B 2024–2025): Kỳ Vọng Số "Đỉnh Núi" Cực Đại Trên Vòng Tròn 9 Số',
      exam: 'Harvard–MIT Math Tournament (HMMT) & AMC 10B',
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      twistSummary: 'Tuyệt phẩm đối xứng hoán vị của giải Harvard–MIT (HMMT): Trong 3 số phân biệt bất kỳ đứng cạnh nhau, xác suất số lớn nhất rơi vào chính giữa luôn bằng đúng 1/3!',
      statementHtml: `
        <p>Chín tấm thẻ mang các số phân biệt <b><code>1, 2, 3, 4, 5, 6, 7, 8, 9</code></b> được xáo trộn hoàn toàn ngẫu nhiên rồi xếp thành một <b>vòng tròn</b> gồm <code>9</code> vị trí.</p>
        <p>Một tấm thẻ trên vòng tròn được gọi là một <b>"Đỉnh núi"</b> nếu con số ghi trên nó <b>lớn hơn cả hai con số</b> ghi trên hai tấm thẻ nằm sát ngay bên trái và bên phải nó.</p>
        <p><b>Câu hỏi:</b> Giá trị kỳ vọng (trung bình) của số lượng <b>"Đỉnh núi"</b> xuất hiện trên vòng tròn là bao nhiêu?</p>
      `,
      answerPlaceholder: 'Nhập kỳ vọng số Đỉnh núi...',
      acceptedAnswers: ['3', '3.0', '3,0', '3 dinh', '3 đỉnh'],
      thinkingHtml: `
        <ol>
          <li><b>Đừng xét theo giá trị con số (số 9, số 8...) mà hãy xét theo VỊ TRÍ GHẾ NGỒI trên vòng tròn!</b> Nếu xét theo từng vị trí ghế thứ <code>i</code> (<code>i = 1..9</code>), bộ 3 tấm thẻ rơi vào cụm ghế <code>(trái, giữa i, phải)</code> là 3 con số đôi một phân biệt có <code>3! = 6</code> thứ tự xếp đồng khả năng!</li>
          <li><b>Đối xứng 1/3 kỳ diệu:</b> Trong 3 số phân biệt bất kỳ, mỗi vị trí (trái, giữa, phải) có xác suất bằng nhau là <b><code>1/3</code></b> để giữ con số lớn nhất trong 3 số đó!</li>
        </ol>
      `,
      hints: [
        'Trên vòng tròn có <code>9</code> vị trí ghế ngồi hoàn toàn đối xứng nhau. Hãy đặt biến chỉ thị <span class="m-inline">Iₖ</span> tại <b>vị trí ghế thứ <code>k</code></b> (<code>k = 1..9</code>): khi nào tấm thẻ đặt ở ghế <code>k</code> trở thành một "Đỉnh núi"?',
        'Thẻ ở ghế <code>k</code> là "Đỉnh núi" khi và chỉ khi nó là <b>con số LỚN NHẤT trong cụm 3 ghế liên tiếp</b> <code>(k−1, k, k+1)</code>!',
        'Xét bất kỳ bộ 3 số phân biệt <code>{a, b, c}</code> nào rơi vào 3 ghế <code>(k−1, k, k+1)</code>: có <code>3! = 6</code> cách hoán vị đồng khả năng, trong đó có mấy cách mà số lớn nhất nằm ở ghế chính giữa <code>k</code>? Lấy xác suất đó nhân với <code>9</code> ghế!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Đặt biến chỉ thị theo 9 vị trí trên vòng tròn):</b> Đánh số 9 vị trí ghế quanh vòng tròn từ <code>1</code> đến <code>9</code>. Gọi <span class="m-inline">Iₖ = 1</span> nếu thẻ tại vị trí <code>k</code> lớn hơn cả hai thẻ kề nó, và <span class="m-inline">Iₖ = 0</span> nếu ngược lại.</p>
        <p><b>Bước 2 (Dùng đối xứng hoán vị của bộ 3 ghế liên tiếp):</b> Xét 3 vị trí liên tiếp quanh ghế <code>k</code>. Dù 3 con số phân biệt nào rơi vào 3 ghế này, cả <span class="m-inline">3! = 6</span> thứ tự sắp xếp tương đối giữa chúng đều có xác suất bằng nhau. Trong 6 thứ tự đó (ví dụ với <code>a &lt; b &lt; c</code>), chỉ có đúng <b>2 thứ tự</b> đặt số lớn nhất <code>c</code> ở chính giữa (<code>a – c – b</code> và <code>b – c – a</code>):</p>
        <div class="math-block">P(Iₖ = 1) = ${frac('2', '6')} = ${frac('1', '3')}</div>
        <p><b>Bước 3 (Cộng tuyến tính trên cả vòng tròn 9 ghế):</b></p>
        <div class="math-block">E[X] = ∑<sub>k=1</sub><sup>9</sup> E[Iₖ] = 9 × ${frac('1', '3')} = <b>3</b></div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Tính kỳ vọng theo Giá trị Tấm thẻ <code>v = 1..9</code> để kiểm chứng chéo!):</b> Thay vì theo vị trí ghế, ta tính xác suất bản thân <b>số <code>v</code></b> trở thành Đỉnh núi (tức 2 người hàng xóm của <code>v</code> đều được chọn từ <code>v − 1</code> số nhỏ hơn <code>v</code> trong tổng số <code>8</code> số còn lại):<br/>
        <span class="m-inline">P(số v là đỉnh) = ${frac(binom('v − 1','2'), binom('8','2'))} = ${frac('(v − 1)(v − 2)','56')}</span>.<br/>
        Cộng từ <code>v = 1</code> đến <code>9</code> (nhờ hằng đẳng thức Hockey-Stick <span class="m-inline">∑<sub>v=3</sub><sup>9</sup> C(v−1, 2) = C(9, 3) = 84</span>):<br/>
        <span class="m-inline">E[X] = ${frac('C(9, 3)','C(8, 2)')} = ${frac('84','28')} = <b>3</b></span> (hai góc nhìn khác hẳn nhau cùng hội tụ chính xác về <b>3</b>)!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Phân biệt Vòng tròn vs. Hàng thẳng trong đề HMMT!</div>Trên <b>vòng tròn</b> <code>n</code> số (<code>n ≥ 3</code>), cả <code>n</code> vị trí đều có đủ 2 hàng xóm nên kỳ vọng là <span class="m-inline">n / 3</span>. Còn nếu xếp trên <b>hàng thẳng</b> và không tính 2 đầu mút làm đỉnh núi thì chỉ có <code>n − 2</code> vị trí ở giữa nên kỳ vọng là <span class="m-inline">(n − 2) / 3</span> (nếu tính cả đầu mút lớn hơn hàng xóm duy nhất của nó thì cộng thêm <span class="m-inline">2 × ½ = 1</span> thành <span class="m-inline">(n + 1) / 3</span>)!`,
      finalAnswerHtml: `Đáp số Đề 3: <b>3 đỉnh núi</b> (Bất biến <code>n / 3 = 9 / 3 = 3</code>).`
    },
    exam4: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Bài Toán Sưu Tập Đủ Bộ 6 Huy Hiệu (Coupon Collector — CMIMC & AIME)',
      exam: 'CMIMC Carnegie Mellon & AIME (Mỹ)',
      twistSummary: 'Chia quá trình ngẫu nhiên thành 6 giai đoạn chờ đợi nối tiếp nhau: Giai đoạn thứ k chờ săn huy hiệu mới khi trong tay đã có k − 1 mẫu cũ (kỳ vọng số lần thử của phân phối hình học 1/p)!',
      statementHtml: `
        <p>Ban tổ chức Olympic Toán – Tin phát hành bộ sưu tập gồm <b><code>6</code> mẫu huy hiệu khác nhau</b>. Mỗi hộp quà bí ẩn (blind box) chứa ngẫu nhiên <code>1</code> trong <code>6</code> mẫu huy hiệu với xác suất bằng nhau là <code>1/6</code> và hoàn toàn độc lập giữa các hộp.</p>
        <p><b>Câu hỏi:</b> Theo lý thuyết kỳ vọng toán học, trung bình một học sinh cần mở <b>bao nhiêu hộp quà</b> để sưu tập được <b>đủ cả <code>6</code> mẫu huy hiệu</b> khác nhau? <i>(Nhập số thập phân chính xác hoặc phân số tối giản <code>a/b</code>)</i></p>
      `,
      answerPlaceholder: 'Nhập kỳ vọng số hộp (ví dụ: 14.7 hoặc 147/10)...',
      acceptedAnswers: ['14.7', '14,7', '147/10'],
      thinkingHtml: `
        <ol>
          <li><b>Tách tổng thời gian chờ thành 6 chặng săn mẫu mới:</b> Đặt <span class="m-inline">T = T₁ + T₂ + T₃ + T₄ + T₅ + T₆</span>, trong đó <span class="m-inline">Tₖ</span> là số hộp phải mở thêm để tìm được <b>mẫu huy hiệu khác biệt thứ <code>k</code></b> sau khi đã có <code>k − 1</code> mẫu!</li>
          <li><b>Bổ đề Kỳ vọng Phân phối Hình học <span class="m-inline">E = 1 / p</span>:</b> Nếu mỗi lần mở hộp có xác suất thành công là <code>p</code> (ví dụ tung xúc xắc chờ ra mặt 6 có <code>p = 1/6</code> thì trung bình mất <code>6</code> lần!), thì trung bình cần mở đúng <b><code>1 / p</code> hộp</b>!</li>
        </ol>
      `,
      hints: [
        'Hộp đầu tiên mở ra chắc chắn là mẫu mới 100% (<span class="m-inline">T₁ = 1</span> hộp). Sau khi đã có 1 mẫu, mỗi hộp tiếp theo có xác suất <span class="m-inline">p₂ = 5/6</span> ra mẫu mới — vậy trung bình cần mấy hộp (<span class="m-inline">1 / p₂ = 6/5</span>) để đạt mẫu thứ 2?',
        'Tương tự, khi đã có <code>2, 3, 4, 5</code> mẫu trong tay, xác suất mở trúng mẫu chưa có lần lượt giảm xuống còn <span class="m-inline">4/6, 3/6, 2/6</span> và khó nhất là mẫu cuối cùng chỉ có xác suất <span class="m-inline">1/6</span> (trung bình riêng mẫu cuối tốn tới <code>6</code> hộp)!',
        'Cộng kỳ vọng cả 6 chặng: <span class="m-inline">E[T] = 6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1</span>!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Chia quá trình thành 6 giai đoạn độc lập):</b> Gọi <span class="m-inline">Tₖ</span> (<code>k = 1..6</code>) là số hộp cần mở kể từ lúc vừa đủ <code>k − 1</code> mẫu cho tới khi mở được mẫu mới thứ <code>k</code>. Tổng số hộp là <span class="m-inline">T = T₁ + T₂ + T₃ + T₄ + T₅ + T₆</span>.</p>
        <p><b>Bước 2 (Tính kỳ vọng từng giai đoạn <span class="m-inline">E[Tₖ] = 1 / pₖ</span>):</b> Khi đã có <code>k − 1</code> mẫu, còn <code>6 − (k − 1) = 7 − k</code> mẫu chưa có nên xác suất mở trúng mẫu mới ở mỗi hộp là <span class="m-inline">pₖ = ${frac('7 − k', '6')}</span>, suy ra <span class="m-inline">E[Tₖ] = ${frac('6', '7 − k')}</span>.</p>
        <p><b>Bước 3 (Cộng tuyến tính chuỗi điều hòa):</b></p>
        <div class="math-block">E[T] = ${frac('6','6')} + ${frac('6','5')} + ${frac('6','4')} + ${frac('6','3')} + ${frac('6','2')} + ${frac('6','1')} = 1 + 1.2 + 1.5 + 2 + 3 + 6 = <b>14.7 hộp</b> &nbsp;(${frac('147','10')})</div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Chứng minh Bổ đề <span class="m-inline">E = 1/p</span> bằng Phương trình Tự đồng dạng Markov từ Lớp 7):</b> Tại sao phép thử xác suất <code>p</code> lại có kỳ vọng số lần thử bằng <code>1/p</code>? Gọi <code>E</code> là số hộp trung bình cần mở: mở hộp đầu tiên đã tốn <code>1</code> hộp; với xác suất <code>p</code> ta thành công và dừng ngay (thêm 0 hộp), còn với xác suất <code>1 − p</code> ta mở trùng mẫu cũ nên quay về đúng vạch xuất phát (cần trung bình thêm <code>E</code> hộp nữa!):<br/>
        <span class="m-inline">E = 1 + p·0 + (1 − p)·E ⇔ p·E = 1 ⇔ E = ${frac('1','p')}</span>!<br/>
        Áp dụng cho <span class="m-inline">p ∈ {1, 5/6, 4/6, 3/6, 2/6, 1/6}</span> rồi quy đồng mẫu số 10: <span class="m-inline">${frac('10 + 12 + 15 + 20 + 30 + 60','10')} = <b>${frac('147','10')} = 14.7</b></span>!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy trực giác đoán "6 hộp" hoặc "12 hộp"!</div>Hơn một nửa số hộp (<code>3 + 6 = 9</code> trên <code>14.7</code> hộp!) bị tiêu tốn chỉ để săn <b>2 mẫu huy hiệu cuối cùng</b> vì càng về cuối xác suất bốc trùng mẫu cũ càng cao! Tổng quát cho <code>N</code> mẫu là <span class="m-inline">N · Hₙ ≈ N ln N</span>.`,
      finalAnswerHtml: `Đáp số Đề 4: <b>14.7 hộp</b> (hay phân số tối giản <b>147/10</b>).`
    }
  };

  // --------------------------------------------------------------------------
  // 412: LỚP 9 — DẠNG 12: ĐỒNG NHẤT THỨC SOPHIE GERMAIN, TIẾP SỨC ARML RELAY & KẸP KHỬ DÂY CHUYỀN
  // --------------------------------------------------------------------------
  const ARCH_412 = {
    id: 412,
    code: 'L9 • Dạng 12',
    grade: 9,
    gradeLabel: 'Lớp 9',
    stars: 5,
    isRecent2026: true,
    contestRegion: 'us',
    contestYear: 2025,
    exam: 'AIME, ARML Team Relay, JBMO & SMO Junior',
    topic: 'Dạng 12: Sophie Germain, ARML Relay & Kẹp căn thức',
    shortTitle: 'Sophie Germain & Tiếp Sức ARML Relay',
    title: 'Lớp 9 – Dạng 12 (Đỉnh Cao AIME • ARML Relay • JBMO): Đồng Nhất Thức Sophie Germain, Tiếp Sức Đồng Đội Mỹ & Kẹp Khử Dây Chuyền',
    vizId: 'g9_germainrelay',
    vizTitle: 'Sơ Đồ Khử Dây Chuyền Bậc Bốn Sophie Germain (AIME): 10 Nhân Tử Khóa Chéo Triệt Tiêu Còn (61² + 9)/10 = 373',
    vizGuideHtml: 'Bấm <b>▶ Bước tiếp theo</b> để xem từng thừa số <span class="m-inline">x⁴ + 324</span> tách đôi thành hai mắt xích <span class="m-inline">((x−3)² + 9)((x+3)² + 9)</span> và gạch chéo triệt tiêu sạch tử với mẫu!',
    statementHtml: `
      <p><b>[Bài toán Huyền thoại Kỳ thi Chọn Đội tuyển Mỹ AIME]:</b> Không sử dụng máy tính bỏ túi, hãy tính giá trị nguyên chính xác của biểu thức phân thức bậc bốn khổng lồ sau:</p>
      <div class="math-block">A = ${frac('(10⁴ + 324)(22⁴ + 324)(34⁴ + 324)(46⁴ + 324)(58⁴ + 324)', '(4⁴ + 324)(16⁴ + 324)(28⁴ + 324)(40⁴ + 324)(52⁴ + 324)')}</div>
    `,
    answerPlaceholder: 'Nhập giá trị nguyên của biểu thức A...',
    acceptedAnswers: ['373'],
    hints: [
      'Con số <code>324</code> không phải ngẫu nhiên! Hãy phân tích <code>324</code> ra thừa số: <span class="m-inline">324 = 18² = 4 × 81 = 4 × 3⁴</span>! Biểu thức <span class="m-inline">x⁴ + 4 · 3⁴</span> gợi nhớ tới hằng đẳng thức phân tích nhân tử nổi tiếng nào?',
      '<b>Đồng nhất thức Sophie Germain:</b> Thêm bớt <span class="m-inline">4x²·3² = 36x²</span> để tạo hiệu hai bình phương: <span class="m-inline">x⁴ + 4·3⁴ = (x² + 18)² − (6x)² = (x² − 6x + 18)(x² + 6x + 18) = [(x − 3)² + 9][(x + 3)² + 9]</span>!',
      'Chú ý hai mắt xích <span class="m-inline">(x − 3)² + 9</span> và <span class="m-inline">(x + 3)² + 9</span> cách nhau đúng <code>6</code> đơn vị! Khi thay <code>x = 10</code> ở tử và <code>x = 4</code> ở mẫu, mắt xích <span class="m-inline">(10 − 3)² + 9 = 7² + 9</span> triệt tiêu ngay với <span class="m-inline">(4 + 3)² + 9 = 7² + 9</span>! Xem hai đầu cuối còn sót lại mắt xích nào!'
    ],
    hintHtml: '<b>Gợi ý Socratic:</b> Viết <span class="m-inline">324 = 4 · 3⁴</span> rồi dùng Sophie Germain tách <span class="m-inline">x⁴ + 324 = [(x − 3)² + 9][(x + 3)² + 9]</span> để khử dây chuyền giữa tử và mẫu!',
    thinkingHtml: `
      <ol>
        <li><b>Nhận diện "Mật khẩu" <span class="m-inline">a⁴ + 4b⁴</span> (Đồng nhất thức Sophie Germain):</b> Mọi học sinh thi AIME, HMMT, JBMO, SMO Junior và Chuyên KHTN đều khắc cốt ghi tâm: tổng hai bình phương <span class="m-inline">a² + b²</span> không phân tích được, nhưng <span class="m-inline">a⁴ + 4b⁴ = (a² + 2b²)² − (2ab)²</span> <b>luôn tách được thành tích 2 nhân tử bậc hai</b>!</li>
        <li><b>Viết dưới dạng dịch chuyển tịnh tiến để thấy ngay dây chuyền:</b> <span class="m-inline">(a² − 2ab + 2b²) = (a − b)² + b²</span> và <span class="m-inline">(a² + 2ab + 2b²) = (a + b)² + b²</span>! Vì <span class="m-inline">b = 3</span> nên bước nhảy giữa hai nhân tử là <span class="m-inline">2b = 6</span>, khớp khít với bước nhảy <code>4 → 10 → 16 → 22 → ··· → 58</code> của đề bài!</li>
      </ol>
    `,
    trapHtml: `<div class="trap-title">⚠ Bẫy tính sai đầu mút cuối cùng (58 + 3)² + 9 hay quên mẫu đầu (4 − 3)² + 9!</div>Nhiều thí sinh tách đúng Sophie Germain nhưng ở bước gạch chéo cuối lại lấy nhầm <code>58² + 9</code> thay vì <b><code>(58 + 3)² + 9 = 61² + 9 = 3730</code></b>, hoặc tưởng mẫu số gạch hết còn <code>1</code> mà quên mắt xích đầu tiên ở mẫu là <b><code>(4 − 3)² + 9 = 10</code></b>!`,
    finalAnswerHtml: `Đáp số: <b>373</b> (<span class="m-inline">[(58 + 3)² + 9] / [(4 − 3)² + 9] = (3721 + 9) / 10 = 373</span>).`,
    mindsetHtml: `
      <p><b>Tinh hoa các kỳ thi Toán Thanh thiếu niên Mỹ &amp; Quốc tế:</b> Chuyên đề cuối cùng này hội tụ trọn vẹn 4 phong cách thi đặc sắc nhất thế giới: (1) <i>Tích khử đại số AIME</i>; (2) <i>Số học nguyên tố JBMO Châu Âu</i>; (3) <i>Vòng Tiếp sức Đồng đội 3 người ARML / HMMT Relay Mỹ</i>; và (4) <i>Kẹp bất đẳng thức ước lượng SMO Junior / HMMT</i>!</p>
    `,
    solutions: [
      {
        tab: 'Cách 1: Sophie Germain Dây chuyền ★',
        title: 'Tách x⁴ + 4·3⁴ thành hàm tịnh tiến f(x − 3)·f(x + 3) với f(t) = t² + 9',
        bodyHtml: `
          <p>Nhận xét <span class="m-inline">324 = 4 × 81 = 4 × 3⁴</span>. Áp dụng đồng nhất thức Sophie Germain cho <span class="m-inline">x⁴ + 4 · 3⁴</span>:</p>
          <div class="math-block">x⁴ + 324 = (x⁴ + 36x² + 324) − 36x² = (x² + 18)² − (6x)² = (x² − 6x + 18)(x² + 6x + 18)</div>
          <p>Đặt hàm phụ <span class="m-inline">f(t) = t² + 9</span>, ta viết lại gọn tuyệt đối: <span class="m-inline">x⁴ + 324 = [(x − 3)² + 9][(x + 3)² + 9] = f(x − 3) · f(x + 3)</span>! Thay vào tử và mẫu:</p>
          <div class="math-block">A = ${frac('[f(7)f(13)] · [f(19)f(25)] · [f(31)f(37)] · [f(43)f(49)] · [f(55)f(61)]', '[f(1)f(7)] · [f(13)f(19)] · [f(25)f(31)] · [f(37)f(43)] · [f(49)f(55)]')}</div>
          <p>Chín cặp <span class="m-inline">f(7), f(13), ..., f(55)</span> ở tử và mẫu triệt tiêu sạch sẽ, chỉ còn lại:</p>
          <div class="math-block">A = ${frac('f(61)', 'f(1)')} = ${frac('61² + 9', '1² + 9')} = ${frac('3721 + 9', '10')} = ${frac('3730', '10')} = <b>373</b></div>
        `
      },
      {
        tab: 'Cách 2: Thu nhỏ mô hình 1–2 cặp',
        title: 'Chiến thuật thực chiến phòng thi khi quên hằng đẳng thức: Thử 1 cặp và 2 cặp đầu!',
        bodyHtml: `
          <p>Giả sử trong phòng thi bạn tạm quên cách tách <span class="m-inline">x⁴ + 324</span>, hãy xét thương rút gọn chỉ gồm 1 cặp đầu rồi 2 cặp đầu:</p>
          <ul>
            <li>1 cặp: <span class="m-inline">A₁ = ${frac('10⁴ + 324','4⁴ + 324')} = ${frac('10324','580')} = ${frac('178','10')} = ${frac('13² + 9','10')}</span> (vì chia cả tử và mẫu cho 58 ra ngay <code>178 / 10</code>!).</li>
            <li>2 cặp: nhân tiếp với <span class="m-inline">${frac('22⁴ + 324','16⁴ + 324')} = ${frac('234256 + 324','65536 + 324')} = ${frac('234580','65860')} = ${frac('634','178')}</span> ⇒ Tích 2 cặp <span class="m-inline">A₂ = ${frac('178','10')} × ${frac('634','178')} = ${frac('634','10')} = ${frac('25² + 9','10')}</span>!</li>
          </ul>
          <p>Quy luật lộ diện 100%: sau <code>k</code> cặp luôn bằng <span class="m-inline">${frac('(12k + 1)² + 9','10')}</span> ⇒ Với <code>k = 5</code> cặp: <span class="m-inline">${frac('61² + 9','10')} = <b>373</b></span>!</p>
        `
      },
      {
        tab: 'Cách 3: Đổi biến trung điểm u = x ± 3',
        title: 'Giải thích vì sao bước nhảy 6 đơn vị lại sinh ra hằng số 324',
        bodyHtml: `
          <p>Đặt <span class="m-inline">t = x − 3</span> ở tử và <span class="m-inline">t = x + 3</span> ở mẫu: tích hai số phức liên hợp <span class="m-inline">x⁴ + 324 = |x² + 18i|² = |(x − 3 − 3i)(x + 3 + 3i)|² = ((x−3)² + 9)((x+3)² + 9)</span>. Góc nhìn số phức giải thích trọn vẹn nguồn gốc mọi đồng nhất thức dạng Sophie Germain và cho đáp số <b>373</b>!</p>
        `
      }
    ],
    exam2: {
      title: 'Đề 2 (JBMO Junior Balkan & USA Math Olympiad): Tìm Mọi Số Nguyên Dương n Để n⁴ + 4ⁿ Là Số Nguyên Tố',
      exam: 'JBMO (Olympic Toán Trẻ Balkan) & USA Math Olympiad',
      twistSummary: 'Ứng dụng Số học kinh điển nhất của Sophie Germain ở các kỳ thi Olympic Thanh thiếu niên Quốc tế: Biến lũy thừa mũ lẻ 4²ᵏ⁺¹ thành 4·(2ᵏ)⁴ để phân tích nhân tử!',
      statementHtml: `
        <p>Xét biểu thức mũ – đa thức hỗn hợp <span class="m-inline">P(n) = n⁴ + 4<sup>n</sup></span> với <code>n</code> là số nguyên dương.</p>
        <p><b>Câu hỏi:</b> Có tất cả <b>bao nhiêu số nguyên dương <code>n</code></b> sao cho giá trị của <span class="m-inline">n⁴ + 4<sup>n</sup></span> là một <b>số nguyên tố</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng giá trị nguyên dương n...',
      acceptedAnswers: ['1', '1 gia tri', '1 giá trị', '1 so', '1 số'],
      thinkingHtml: `
        <ol>
          <li><b>Chia hai nửa Chẵn – Lẻ của <code>n</code>:</b> Nếu <code>n</code> chẵn thì cả <span class="m-inline">n⁴</span> lẫn <span class="m-inline">4ⁿ</span> đều chẵn nên tổng chia hết cho 2 (và <code>&gt; 2</code>), chắc chắn là hợp số!</li>
          <li><b>Khi <code>n</code> lẻ (<span class="m-inline">n = 2k + 1</span>):</b> Tách một thừa số 4 ra khỏi <span class="m-inline">4<sup>2k+1</sup> = 4 · (2<sup>k</sup>)⁴</span> — xuất hiện nguyên hình dạng chuẩn Sophie Germain <span class="m-inline">a⁴ + 4b⁴</span>!</li>
        </ol>
      `,
      hints: [
        'Hãy thử tính <span class="m-inline">P(n) = n⁴ + 4<sup>n</sup></span> tại vài giá trị đầu: <code>n = 1 ⇒ 1 + 4 = 5</code> (nguyên tố ✓!); <code>n = 2 ⇒ 16 + 16 = 32</code> (hợp số); <code>n = 3 ⇒ 81 + 64 = 145 = 5 × 29</code> (hợp số)!',
        'Với mọi <code>n</code> CHẴN: <span class="m-inline">n⁴ + 4<sup>n</sup></span> là số chẵn lớn hơn 2 nên luôn là hợp số. Còn khi <code>n</code> LẺ (<span class="m-inline">n = 2k + 1</span> với <code>k ≥ 1</code>), hãy viết <span class="m-inline">4<sup>2k+1</sup> = 4 · 4<sup>2k</sup> = 4 · (2<sup>k</sup>)⁴</span>!',
        'Áp dụng Sophie Germain cho <span class="m-inline">a = n</span> và <span class="m-inline">b = 2<sup>k</sup></span>: kiểm tra xem với <code>k ≥ 1</code> nhân tử nhỏ hơn <span class="m-inline">(n − 2<sup>k</sup>)² + 4<sup>k</sup></span> có luôn lớn hơn <code>1</code> không!'
      ],
      solutionHtml: `
        <p><b>Bước 1 (Xét <code>n = 1</code> và <code>n</code> chẵn):</b></p>
        <ul>
          <li>Với <code>n = 1</code>: <span class="m-inline">P(1) = 1⁴ + 4¹ = 5</span> là số nguyên tố (nhận!).</li>
          <li>Với <code>n ≥ 2</code> chẵn: <span class="m-inline">n⁴</span> chẵn và <span class="m-inline">4<sup>n</sup></span> chẵn nên <span class="m-inline">P(n)</span> là số chẵn lớn hơn <code>2</code> ⇒ luôn là hợp số.</li>
        </ul>
        <p><b>Bước 2 (Xét <code>n ≥ 3</code> lẻ):</b> Đặt <span class="m-inline">n = 2k + 1</span> với <code>k ≥ 1</code>. Khi đó <span class="m-inline">4<sup>n</sup> = 4 · 4<sup>2k</sup> = 4 · (2<sup>k</sup>)⁴</span>. Áp dụng đồng nhất thức Sophie Germain với <span class="m-inline">a = n, b = 2<sup>k</sup></span>:</p>
        <div class="math-block">n⁴ + 4<sup>n</sup> = [(n − 2<sup>k</sup>)² + (2<sup>k</sup>)²] · [(n + 2<sup>k</sup>)² + (2<sup>k</sup>)²]</div>
        <p>Vì <code>k ≥ 1</code> nên <span class="m-inline">(2<sup>k</sup>)² = 4<sup>k</sup> ≥ 4</span>, kéo theo cả hai nhân tử đều lớn hơn hoặc bằng <code>4 &gt; 1</code> ⇒ <span class="m-inline">P(n)</span> luôn là hợp số với mọi <code>n ≥ 3</code> lẻ!</p>
        <p>Vậy chỉ có <b>duy nhất <code>1</code> giá trị</b> nguyên dương của <code>n</code> (đó là <code>n = 1</code>).</p>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Kiểm chứng trực tiếp tại <code>n = 3, 5</code> và Bẫy đọc câu hỏi!):</b><br/>
        • Với <code>n = 3 (k = 1, b = 2)</code>: công thức cho ngay <span class="m-inline">3⁴ + 4³ = [(3−2)² + 4][(3+2)² + 4] = 5 × 29 = 145</span>.<br/>
        • Với <code>n = 5 (k = 2, b = 4)</code>: <span class="m-inline">5⁴ + 4⁵ = [(5−4)² + 16][(5+4)² + 16] = 17 × 97 = 1649</span> (nếu không có Sophie Germain, thử chia <code>1649</code> bằng tay phải xét tới căn bậc hai 40 rất mất thời gian!).<br/>
        Vậy cả tập số nguyên dương <span class="m-inline">n ∈ ℤ⁺</span> chỉ có đúng <b>1 số</b> thỏa mãn (chú ý cả trường hợp <code>n = 1</code> lẫn câu hỏi "có bao nhiêu số" đều có đáp án là <b>1</b>)!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên chứng minh nhân tử nhỏ hơn lớn hẳn hơn 1!</div>Trong bài thi tự luận JBMO / Chuyên Toán, tách được thành tích <span class="m-inline">A · B</span> chưa đủ kết luận hợp số nếu chưa chỉ rõ <b>cả <code>A &gt; 1</code> và <code>B &gt; 1</code></b>! Chính tại <code>n = 1 (k = 0)</code>, nhân tử nhỏ bằng <span class="m-inline">(1 − 1)² + 1² = 1</span> nên <span class="m-inline">P(1) = 1 × 5 = 5</span> thoát khỏi lưới hợp số để trở thành số nguyên tố duy nhất!`,
      finalAnswerHtml: `Đáp số Đề 2: <b>1 giá trị duy nhất</b> (<code>n = 1</code> cho <code>1⁴ + 4¹ = 5</code> nguyên tố).`
    },
    exam3: {
      title: 'Đề 3 (Vòng Thi Tiếp Sức Đồng Đội Mỹ ARML / HMMT Relay 2024–2025): Chuyền Đáp Số 3 Chặng T₁ → T₂ → T₃',
      exam: 'ARML Team Relay & HMMT / BMT (Mỹ)',
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      twistSummary: 'Trải nghiệm đúng thể thức Relay Round nổi tiếng nhất nước Mỹ (ARML / HMMT / BMT): Học sinh #1 truyền T₁ cho #2, #2 truyền T₂ cho #3 — và chiến thuật rút gọn đại số trước khi nhận số!',
      statementHtml: `
        <p><b>[Thể thức Vòng Tiếp Sức ARML Relay của Thanh Thiếu Niên Mỹ — Đội 3 Học Sinh]:</b> Ký hiệu <code>T₁</code> là đáp số của Vị trí #1 chuyền cho Vị trí #2, và <code>T₂</code> là đáp số của Vị trí #2 chuyền cho Vị trí #3:</p>
        <ul>
          <li><b>🏃 Vị trí #1:</b> Tính giá trị nguyên dương của căn thức lồng Ramanujan: <span class="m-inline">T₁ = √(1 + 23 × √(1 + 24 × 26))</span>.</li>
          <li><b>🏃 Vị trí #2:</b> Nhận số <code>T₁</code>. Biết ba số thực <code>a, b, c</code> thỏa mãn <span class="m-inline">a + b + c = 0</span> và <span class="m-inline">a·b·c = T₁</span>. Tính <span class="m-inline">T₂ = ${frac('a³ + b³ + c³', '6')}</span>.</li>
          <li><b>🏃 Vị trí #3 (Người chốt đích):</b> Nhận số <code>T₂</code>. Tính giá trị của biểu thức <span class="m-inline">T₃ = ${frac('T₂⁴ + 4', 'T₂² − 2T₂ + 2')}</span>.</li>
        </ul>
        <p><b>Câu hỏi:</b> Nhập đáp số chốt hạ <b><code>T₃</code></b> mà Vị trí #3 nộp cho ban giám khảo!</p>
      `,
      answerPlaceholder: 'Nhập đáp số cuối cùng T₃ của đội tiếp sức...',
      acceptedAnswers: ['170'],
      thinkingHtml: `
        <ol>
          <li><b>Chiến thuật Thực chiến Vòng Relay của Đội tuyển Mỹ:</b> Trong phòng thi ARML, Vị trí #2 và #3 <i>không ngồi chờ thụ động</i>! Ngay từ giây đầu tiên, Vị trí #2 đã rút gọn xong <span class="m-inline">T₂ = 3T₁ / 6 = T₁ / 2</span> và Vị trí #3 đã rút gọn xong <span class="m-inline">T₃ = (T₂ + 1)² + 1</span>! Vừa nhận mảnh giấy chuyền xuống là điền đáp số trong 2 giây!</li>
          <li><b>Ba hằng đẳng thức kinh điển kết nối thành một chuỗi:</b> Hiệu bình phương <span class="m-inline">(n−1)(n+1) + 1 = n²</span> → Hằng đẳng thức Gauss <span class="m-inline">a³ + b³ + c³ − 3abc</span> → Sophie Germain <span class="m-inline">x⁴ + 4</span>!</li>
        </ol>
      `,
      hints: [
        '<b>Giải Vị trí #1:</b> Áp dụng <span class="m-inline">(n − 1)(n + 1) + 1 = n²</span> từ trong ra ngoài: <span class="m-inline">1 + 24 × 26 = 25² ⇒ √(1 + 24×26) = 25</span>! Thay ra lớp ngoài để tìm <code>T₁</code>!',
        'Từ <span class="m-inline">T₁ = √(1 + 23 × 25) = 24</span>, sang <b>Vị trí #2:</b> Khi <span class="m-inline">a + b + c = 0</span>, hằng đẳng thức bậc ba Gauss cho <span class="m-inline">a³ + b³ + c³ = 3abc = 3T₁</span>! Tính ngay <code>T₂</code>!',
        'Từ <span class="m-inline">T₂ = 72 / 6 = 12</span>, sang <b>Vị trí #3:</b> Áp dụng Sophie Germain cho <span class="m-inline">x⁴ + 4 = x⁴ + 4·1⁴ = (x² − 2x + 2)(x² + 2x + 2)</span> để khử sạch mẫu số rồi thay <code>T₂ = 12</code>!'
      ],
      solutionHtml: `
        <p><b>• Chặng 1 (Tìm <code>T₁</code> bằng hằng đẳng thức <span class="m-inline">1 + (n − 1)(n + 1) = n²</span>):</b></p>
        <div class="math-block">√(1 + 24 × 26) = √(25²) = 25 &nbsp;⇒&nbsp; T₁ = √(1 + 23 × 25) = √(24²) = <b>24</b></div>
        <p><b>• Chặng 2 (Tìm <code>T₂</code> bằng hằng đẳng thức Gauss khi <span class="m-inline">a + b + c = 0</span>):</b> Vì <span class="m-inline">a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) = 0</span> nên <span class="m-inline">a³ + b³ + c³ = 3abc = 3T₁</span>:</p>
        <div class="math-block">T₂ = ${frac('3 × 24', '6')} = <b>12</b></div>
        <p><b>• Chặng 3 (Chốt <code>T₃</code> bằng Sophie Germain <span class="m-inline">x⁴ + 4</span>):</b> Phân tích <span class="m-inline">T₂⁴ + 4 = (T₂² − 2T₂ + 2)(T₂² + 2T₂ + 2)</span>, rút gọn mẫu số còn:</p>
        <div class="math-block">T₃ = T₂² + 2T₂ + 2 = (T₂ + 1)² + 1 = 13² + 1 = <b>170</b></div>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Mẹo Đặc biệt hóa biến của Vị trí #2 &amp; Chia đa thức trực tiếp ở Vị trí #3):</b><br/>
        • Tại Vị trí #2: Vì đề khẳng định giá trị <span class="m-inline">(a³+b³+c³)/6</span> xác định duy nhất từ <span class="m-inline">a+b+c = 0, abc = 24</span>, học sinh thi Relay Mỹ có thể thử kiểm tra bằng bộ số cụ thể (hoặc thế <span class="m-inline">c = −(a + b)</span>: <span class="m-inline">a³ + b³ − (a + b)³ = −3ab(a + b) = 3abc = 72 ⇒ 72/6 = 12</span>).<br/>
        • Tại Vị trí #3: Thay trực tiếp <code>T₂ = 12</code> để kiểm chứng chéo: tử số <span class="m-inline">12⁴ + 4 = 20736 + 4 = 20740</span>, mẫu số <span class="m-inline">144 − 24 + 2 = 122</span>, và <span class="m-inline">20740 ÷ 122 = <b>170</b></span> (khớp tuyệt đối)!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Quy tắc sống còn của Vòng Thi Tiếp Sức ARML Relay!</div>Trong vòng Relay, một lỗi sai số học nhỏ ở Vị trí #1 sẽ kéo sập cả 2 đồng đội phía sau! Ví dụ nếu Vị trí #1 khai căn ẩu ra <code>25</code> thay vì <code>24</code> thì Vị trí #2 sẽ ra số lẻ <code>12.5</code> — ngay lúc thấy số thập phân bất thường ở bài nguyên, Vị trí #2 trong các đội mạnh ở Mỹ sẽ báo hiệu kiểm tra lại ngay!`,
      finalAnswerHtml: `Đáp số Đề 3: <b>T₃ = 170</b> (Chuỗi chuyền: <code>T₁ = 24 → T₂ = 12 → T₃ = 170</code>).`
    },
    exam4: {
      title: 'Đề 4 (Thử Thách Khó Hơn): Kẹp Bất Đẳng Thức Khử Dây Chuyền Tìm Phần Nguyên Tổng 100 Nghịch Đảo Căn',
      exam: 'SMO Junior (Singapore), HMMT Bounding & Chuyên KHTN',
      twistSummary: 'Đỉnh cao ước lượng giải tích sơ cấp không máy tính: Nhân liên hợp tạo hai dãy khử dây chuyền kẹp tổng 100 căn vô tỉ vào khoảng rộng đúng 1 đơn vị (18 < S < 19)!',
      statementHtml: `
        <p>Xét tổng gồm <code>100</code> số hạng chứa căn thức sau đây (không sử dụng máy tính):</p>
        <div class="math-block">S = ${frac('1', '√1')} + ${frac('1', '√2')} + ${frac('1', '√3')} + ··· + ${frac('1', '√100')}</div>
        <p><b>Câu hỏi:</b> Tìm <b>phần nguyên <span class="m-inline">⌊S⌋</span></b> của tổng <code>S</code> (tức số nguyên lớn nhất không vượt quá <code>S</code>).</p>
      `,
      answerPlaceholder: 'Nhập phần nguyên của S...',
      acceptedAnswers: ['18'],
      thinkingHtml: `
        <ol>
          <li><b>Làm sao khử dây chuyền biểu thức <span class="m-inline">1 / √k</span>?</b> Nếu làm giảm mẫu thành <span class="m-inline">√k + √(k−1) &lt; 2√k</span> hoặc làm tăng mẫu thành <span class="m-inline">√(k+1) + √k &gt; 2√k</span>, khi nhân liên hợp tử và mẫu lập tức biến thành <b>hiệu hai căn liên tiếp</b> <span class="m-inline">2(√k − √(k−1))</span>!</li>
          <li><b>Bí quyết tách riêng số hạng đầu <code>k = 1</code> khi chặn trên:</b> Nếu áp dụng cận trên từ <code>k = 1</code> sẽ ra <span class="m-inline">2√100 = 20</span> (khoảng kẹp <code>(18, 20)</code> rộng 2 đơn vị chưa chốt được phần nguyên!). Tách riêng số <code>1</code> đầu tiên và chỉ kẹp từ <code>k = 2..100</code> thu hẹp cận trên xuống đúng <b><code>19</code></b>!</li>
        </ol>
      `,
      hints: [
        `So sánh <span class="m-inline">2√k</span> với hai tổng căn lân cận: với mọi <code>k ≥ 2</code>, ta luôn có <span class="m-inline">√k + √(k − 1) &lt; 2√k &lt; √(k + 1) + √k</span>! Hãy lấy nghịch đảo nhân <code>2</code> rồi trục căn thức ở mẫu!`,
        `Khi trục căn thức: <span class="m-inline">2(√(k + 1) − √k) &lt; ${frac('1','√k')} &lt; 2(√k − √(k − 1))</span>! Hãy cộng vế trái từ <code>k = 1</code> đến <code>100</code> để tìm cận dưới của <code>S</code>!`,
        `Cận dưới cho <span class="m-inline">S &gt; 2(√101 − √1) &gt; 2(10 − 1) = 18</span>! Để tìm cận trên thật chặt, hãy <b>giữ nguyên số hạng đầu tiên <code>1/√1 = 1</code></b> và cộng vế phải từ <code>k = 2</code> đến <code>100</code>: <span class="m-inline">S &lt; 1 + 2(√100 − √1) = 19</span>!`
      ],
      solutionHtml: `
        <p><b>Bước 1 (Thiết lập bất đẳng thức kép khử dây chuyền):</b> Với mọi số nguyên dương <code>k</code>:</p>
        <ul>
          <li><span class="m-inline">${frac('1','√k')} = ${frac('2','√k + √k')} &gt; ${frac('2','√(k + 1) + √k')} = 2(√(k + 1) − √k)</span> &nbsp;(đúng với mọi <code>k ≥ 1</code>).</li>
          <li><span class="m-inline">${frac('1','√k')} = ${frac('2','√k + √k')} &lt; ${frac('2','√k + √(k − 1)')} = 2(√k − √(k − 1))</span> &nbsp;(đúng với mọi <code>k ≥ 2</code>).</li>
        </ul>
        <p><b>Bước 2 (Cộng dây chuyền chặn dưới từ <code>k = 1</code> đến <code>100</code>):</b></p>
        <div class="math-block">S &gt; 2[(√2 − √1) + (√3 − √2) + ··· + (√101 − √100)] = 2(√101 − 1) &gt; 2(10 − 1) = 18</div>
        <p><b>Bước 3 (Tách riêng <code>1/√1 = 1</code>, cộng chặn trên từ <code>k = 2</code> đến <code>100</code>):</b></p>
        <div class="math-block">S &lt; 1 + 2[(√2 − √1) + (√3 − √2) + ··· + (√100 − √99)] = 1 + 2(√100 − 1) = 1 + 18 = 19</div>
        <p>Vì <span class="m-inline">18 &lt; S &lt; 19</span> nên phần nguyên của <code>S</code> bằng chính xác <b><code>⌊S⌋ = 18</code></b>.</p>
      `,
      secondWayHtml: `
        <p><b>Cách 2 (Trực giác Hình học Diện tích Dưới Đường cong <span class="m-inline">y = 1/√x</span> — Riemann Sum của HMMT / Giải tích):</b> Dựng các hình chữ nhật chiều rộng <code>1</code> dưới đường cong nghịch biến <span class="m-inline">f(x) = x<sup>−1/2</sup></span> (có nguyên hàm là <span class="m-inline">2√x</span>):<br/>
        • Tổng diện tích 100 hình chữ nhật nhô lên trên đường cong từ <code>[1, 101]</code> lớn hơn diện tích hình phẳng <span class="m-inline">∫₁¹⁰¹ x<sup>−1/2</sup>dx = 2(√101 − 1) ≈ 18.0997 &gt; 18</span>!<br/>
        • Tách hộp đầu tiên diện tích <code>1</code>, 99 hộp còn lại nằm lọt hoàn toàn bên dưới đường cong trên đoạn <code>[1, 100]</code> nên nhỏ hơn <span class="m-inline">1 + ∫₁¹⁰⁰ x<sup>−1/2</sup>dx = 1 + 2(10 − 1) = 19</span>!<br/>
        Giá trị thực tế là <span class="m-inline">S ≈ 18.5896</span> ⇒ Phần nguyên chắc chắn bằng <b>18</b>!</p>
      `,
      altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy không tách số hạng đầu làm cận trên lỏng thành 20!</div>Nếu dùng <span class="m-inline">1/√k &lt; 2(√k − √(k−1))</span> ngay từ <code>k = 1</code> thì <span class="m-inline">1 &lt; 2(1 − 0) = 2</span> bị lãng phí mất nguyên <code>1</code> đơn vị, làm cận trên ra <code>20</code> (<span class="m-inline">18 &lt; S &lt; 20</span> không biết phần nguyên là 18 hay 19!). Tách riêng số hạng đầu tiên chính là "chìa khóa vàng" của mọi bài kẹp tổng chuỗi ở SMO Junior và Chuyên KHTN!`,
      finalAnswerHtml: `Đáp số Đề 4: <b>18</b> (Vì <code>18 &lt; 2(√101 − 1) &lt; S ≈ 18.5896 &lt; 19</code>).`
    }
  };

  window.DATA_GRADE_6 = (window.DATA_GRADE_6 || []).concat([ARCH_112]);
  window.DATA_GRADE_7 = (window.DATA_GRADE_7 || []).concat([ARCH_212]);
  window.DATA_GRADE_8 = (window.DATA_GRADE_8 || []).concat([ARCH_312]);
  window.DATA_GRADE_9 = (window.DATA_GRADE_9 || []).concat([ARCH_412]);

  // Đăng ký đủ 16 khóa vào PEDAGOGY_UPGRADE_128 cho 4 chuyên đề mới
  [ARCH_112, ARCH_212, ARCH_312, ARCH_412].forEach(item => {
    extendPed(`${item.id}-1`, {
      hints: item.hints,
      thinkingHtml: item.thinkingHtml,
      acceptedAnswers: item.acceptedAnswers
    });
    [2, 3, 4].forEach(num => {
      const ex = item[`exam${num}`];
      if (!ex) return;
      extendPed(`${item.id}-${num}`, {
        hints: ex.hints,
        thinkingHtml: ex.thinkingHtml,
        secondWayHtml: ex.secondWayHtml,
        altMethodAndTrapHtml: ex.altMethodAndTrapHtml,
        acceptedAnswers: ex.acceptedAnswers
      });
    });
  });
})();
