/* ==========================================================================
   V14 — DEEP MATHEMATICAL PROOF & PEDAGOGICAL EXPOSITION UPGRADE (ALL 4 GRADES)
   • Khép kín lập luận 2 chiều (Điều kiện cần ⇔ đủ, Cận trên/dưới + Cấu hình dấu '=')
   • Bổ sung Động cơ tư duy ("Vì sao nghĩ ra bước biến đổi / đặt phụ / kẻ phụ này?")
   • Chứng minh sơ cấp các bổ đề nền tảng đúng trình độ từng khối Lớp 6, 7, 8, 9
   • Xóa bỏ toàn bộ ngộ nhận hình học, quy nạp không hoàn toàn, sót biên & trùng lặp Cách 2
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;
  const PED = window.PEDAGOGY_UPGRADE_128 || (window.PEDAGOGY_UPGRADE_128 = {});

  function patch(key, extra) {
    const prev = PED[key] || {};
    const next = Object.assign({}, prev, extra);
    if (prev.solPatches && extra.solPatches) {
      next.solPatches = Object.assign({}, prev.solPatches, extra.solPatches);
    }
    PED[key] = next;
  }

  // ==========================================================================
  // PHẦN I — KHỐI LỚP 6 (101-1 .. 112-4)
  // ==========================================================================

  // 101-1: Giải thích vì sao quy luật trên 10 tủ đầu mở rộng chặt chẽ tới 100 & giải thích công thức số ước cho Lớp 6
  patch('101-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Tại sao có thể cô lập 10 tủ đầu để quan sát?):</b> Mọi học sinh mang số thứ tự <code>k ≥ 11</code> chỉ chạm vào các tủ là bội của <code>k</code> (tức từ tủ số <code>11</code> trở đi), tuyệt đối không làm thay đổi trạng thái của 10 chiếc tủ đầu tiên (<code>1..10</code>).</p>
          <p><b>Bước 2 (Theo dõi trực tiếp trên 10 tủ đầu):</b></p>
          <ul>
            <li><b>Tủ #1:</b> chỉ bị HS #1 chạm (<code>1</code> lần — lẻ) ⇒ <b>MỞ</b>.</li>
            <li><b>Tủ #2, #3, #5, #7</b> (số nguyên tố): bị chạm bởi <code>{1, chính nó}</code> (<code>2</code> lần — chẵn: mở rồi đóng) ⇒ Đóng.</li>
            <li><b>Tủ #4:</b> bị chạm bởi <code>{1, 2, 4}</code> (<code>3</code> lần — lẻ) ⇒ <b>MỞ</b>.</li>
            <li><b>Tủ #6, #8, #10:</b> lần lượt bị chạm <code>4</code> lần (chẵn) ⇒ Đóng.</li>
            <li><b>Tủ #9:</b> bị chạm bởi <code>{1, 3, 9}</code> (<code>3</code> lần — lẻ) ⇒ <b>MỞ</b>.</li>
          </ul>
          <p><b>Bước 3 (Giải thích bản chất quy luật trước khi mở rộng tới 100):</b> Đừng chỉ đoán mò từ <code>1, 4, 9</code>! Nhìn kỹ các tập ước ở trên ta thấy: cứ mỗi học sinh nhỏ <code>d &lt; √n</code> mở tủ <code>n</code> thì luôn có học sinh đối ứng <code>n/d &gt; √n</code> đi sau đóng lại. Chỉ duy nhất khi <b><code>n = k²</code> là số chính phương</b> thì mới có học sinh <code>k = √n</code> đứng lẻ một mình không ai triệt tiêu! Quy luật bắt cặp này đúng với mọi <code>n ≤ 100</code>, cho đúng <b>10 chiếc tủ mở</b>: <code>1², 2², 3², ..., 10² = 100</code>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Bước 1 (Xét riêng <code>n = 1</code> và công thức đếm ước cho <code>n &gt; 1</code>):</b> Với <code>n = 1</code>, tủ chỉ có <code>1</code> ước dương (lẻ) nên <b>MỞ</b>. Với mọi <code>n &gt; 1</code>, phân tích ra thừa số nguyên tố <span class="m-inline">n = p₁<sup>a₁</sup> · p₂<sup>a₂</sup> ··· pₘ<sup>aₘ</sup></span>. Khi chọn một ước dương của <code>n</code>, số mũ của <span class="m-inline">pᵢ</span> có thể chọn độc lập từ <code>{0, 1, 2, ..., aᵢ}</code> (gồm <span class="m-inline">aᵢ + 1</span> cách chọn), nên theo quy tắc nhân tổng số ước dương là:</p>
          <div class="math-block">τ(n) = (a₁ + 1)(a₂ + 1) ··· (aₘ + 1)</div>
          <p><b>Bước 2 (Điều kiện cần và đủ để tích lẻ):</b> Tích các số tự nhiên là số lẻ <b>khi và chỉ khi</b> tất cả các thừa số đều lẻ ⇔ mọi <span class="m-inline">aᵢ + 1</span> đều lẻ ⇔ mọi số mũ <span class="m-inline">aᵢ = 2bᵢ</span> đều chẵn.</p>
          <p><b>Bước 3:</b> Khi đó <span class="m-inline">n = (p₁<sup>b₁</sup>···pₘ<sup>bₘ</sup>)² = k²</span> (gộp cả <code>1 = 1²</code>). Điều kiện <span class="m-inline">1 ≤ k² ≤ 100 ⇔ 1 ≤ k ≤ 10</span> chốt chính xác <b>10 chiếc tủ mở</b>.</p>
        `
      }
    }
  });

  // 101-2: Khép kín hai chiều cần & đủ cho τ(n) = 3
  patch('101-2', {
    solutionHtml: `
      <p><b>Bước 1 (Chuyển về bài toán số ước &amp; loại <code>n = 1</code>):</b> Tủ số <code>n</code> bị đổi trạng thái đúng 3 lần khi và chỉ khi <code>n</code> có đúng <b>3 ước nguyên dương</b>. Với <code>n = 1</code> chỉ có 1 ước nên loại ngay, suy ra <code>n &gt; 1</code>.</p>
      <p><b>Bước 2 (Chứng minh hai chiều <code>n = p²</code> với <code>p</code> nguyên tố):</b></p>
      <ul>
        <li><b>Chiều cần (<code>⇒</code>):</b> Vì <code>3</code> là số lẻ nên theo kết quả ghép cặp ước <code>(u, n/u)</code>, <code>n</code> bắt buộc là số chính phương <span class="m-inline">n = d²</span> (với <code>d &gt; 1</code> nên ba số <code>1 &lt; d &lt; d²</code> đã là 3 ước dương phân biệt). Nếu <code>d</code> là hợp số thì <code>d</code> có thêm ước <code>1 &lt; c &lt; d</code>, kéo theo <code>n</code> có ít nhất 4 ước <code>{1, c, d, d²}</code> (loại) ⇒ <code>d</code> bắt buộc là số nguyên tố!</li>
        <li><b>Chiều đủ (<code>⇐</code>):</b> Ngược lại, khi <span class="m-inline">n = p²</span> với <code>p</code> là số nguyên tố, theo định lý phân tích nguyên tố duy nhất, mọi ước dương của <span class="m-inline">p²</span> chỉ có thể có dạng <span class="m-inline">p⁰ = 1, p¹ = p, p²</span> (đúng 3 ước, không thể phát sinh ước nào khác!).</li>
      </ul>
      <p><b>Bước 3 (Đếm trong phạm vi 100):</b> Điều kiện <span class="m-inline">p² ≤ 100 ⇔ p ≤ 10</span> với <code>p</code> nguyên tố cho <span class="m-inline">p ∈ {2, 3, 5, 7}</span>, ứng với đúng <b>4 chiếc tủ: <code>4, 9, 25, 49</code></b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích tích số ước <code>τ(n) = 3</code>):</b> Với <code>n = 1</code> thì <code>τ(1) = 1 ≠ 3</code> (loại). Với <code>n &gt; 1</code> có dạng phân tích tiêu chuẩn <span class="m-inline">n = p₁<sup>a₁</sup>···pₘ<sup>aₘ</sup></span> (trong đó mọi số mũ <span class="m-inline">aᵢ ≥ 1 ⇒ aᵢ + 1 ≥ 2</span>), ta có:</p>
      <div class="math-block">(a₁ + 1)(a₂ + 1)···(aₘ + 1) = 3</div>
      <p>Nếu <code>m ≥ 2</code> (có từ 2 thừa số nguyên tố khác nhau trở lên) thì tích vế trái <span class="m-inline">≥ 2 × 2 = 4 &gt; 3</span> (vô lý!). Do <code>3</code> là số nguyên tố nên bắt buộc <code>m = 1</code> và <span class="m-inline">a₁ + 1 = 3 ⇔ a₁ = 2</span>. Vậy <span class="m-inline">n = p₁² ≤ 100</span> ⇒ <span class="m-inline">p₁ ∈ {2, 3, 5, 7}</span> ⇒ Có đúng <b>4 chiếc tủ</b> (<code>4, 9, 25, 49</code>).</p>
    `
  });

  // 101-3: Động cơ đại số "vì sao cộng 1 vào hai vế" + chiều đủ + đồng bộ đơn vị kết luận
  patch('101-3', {
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập phương trình khoảng trống):</b> Gọi <code>c ≥ 1</code> là số chiếc áo khoác. Khi đó <code>c</code> chiếc áo chia hàng móc thành <code>c + 1</code> khoảng trống bằng nhau (1 khoảng trước áo đầu, <code>c − 1</code> khe giữa các áo, và 1 khoảng sau áo cuối), mỗi khoảng có <code>x ≥ 1</code> móc trống. Tổng số móc là:</p>
      <div class="math-block">c + (c + 1)x = 35</div>
      <p><b>Bước 2 (Động cơ biến đổi — Vì sao nghĩ ra việc cộng 1 vào cả hai vế?):</b> Quan sát vế trái <span class="m-inline">c + (c + 1)x</span>: hạng tử thứ hai đã có nhân tử <code>(c + 1)</code>, còn hạng tử đầu là <code>c</code> chỉ thiếu đúng <code>+1</code> để biến thành <code>(c + 1)</code> và đặt được nhân tử chung! Cộng <code>1</code> vào hai vế:</p>
      <div class="math-block">(c + 1) + (c + 1)x = 36 &nbsp;⇔&nbsp; (c + 1)(x + 1) = 36</div>
      <p><b>Bước 3 (Đếm nghiệm &amp; kiểm tra chiều đủ):</b> Số <span class="m-inline">36 = 2² × 3²</span> có <span class="m-inline">(2 + 1)(2 + 1) = 9</span> ước dương: <code>1, 2, 3, 4, 6, 9, 12, 18, 36</code>. Do <span class="m-inline">c ≥ 1 ⇔ c + 1 ≥ 2</span> và <span class="m-inline">x ≥ 1 ⇔ x + 1 ≥ 2</span> nên ta loại 2 ước biên <code>1</code> và <code>36</code>. Với mỗi ước <span class="m-inline">d ∈ {2, 3, 4, 6, 9, 12, 18}</span> còn lại, ta luôn thu được duy nhất một cặp nguyên dương hợp lệ <span class="m-inline">(c, x) = (d − 1, 36/d − 1)</span>, cho đúng <b>7 số lượng áo khác nhau</b>: <span class="m-inline">c ∈ {1, 2, 3, 5, 8, 11, 17}</span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tư duy Hình học "Ghép cụm Khoảng trống + Áo"):</b> Tưởng tượng gắn thêm <b>1 chiếc móc ảo thứ 36</b> ở tận cùng bên phải và treo 1 chiếc áo ảo lên đó. Lúc này tổng cộng <code>36</code> chiếc móc được chia khít thành <code>c + 1</code> cụm giống hệt nhau: mỗi cụm gồm <code>x</code> móc trống đi trước và <code>1</code> chiếc áo chốt cuối (dài <code>x + 1</code> móc)!</p>
      <p>Vậy số cụm <code>c + 1</code> là ước dương của <code>36</code> thỏa mãn <code>c + 1 ≥ 2</code> (có ít nhất 1 áo thật) và <code>x + 1 = 36/(c + 1) ≥ 2</code> (có ít nhất 1 móc trống, tức <code>c + 1 ≤ 18</code>). Trong 9 ước của 36, bỏ <code>1</code> và <code>36</code> còn lại đúng <code>9 − 2 =</code> <b>7 số lượng áo khác nhau</b>!</p>
    `
  });

  // 101-4: Khép kín song ánh 2 họ u² và 2v² không giao nhau
  patch('101-4', {
    solutionHtml: `
      <p><b>Bước 1 (Điều kiện mở theo ước lẻ):</b> Vì chỉ các học sinh mang số thứ tự lẻ đi qua nên tủ số <code>n</code> chỉ bị chạm bởi các <b>ước dương lẻ</b> của <code>n</code>. Tủ kết thúc ở trạng thái MỞ khi và chỉ khi <code>n</code> có số LẺ các ước dương lẻ.</p>
      <p><b>Bước 2 (Tách sạch lũy thừa của 2):</b> Mọi số nguyên dương <code>n</code> đều phân tích duy nhất thành <span class="m-inline">n = 2<sup>a</sup> · m</span> với <span class="m-inline">a ≥ 0</span> và <code>m</code> là số lẻ. Mọi ước lẻ <code>d</code> của <code>n</code> đều nguyên tố cùng nhau với <span class="m-inline">2<sup>a</sup></span> nên <code>d</code> là ước của <code>m</code> (và ngược lại mọi ước của số lẻ <code>m</code> đều lẻ) ⇒ Tập ước lẻ của <code>n</code> trùng khít với tập toàn bộ ước dương của <code>m</code>! Do đó <code>m</code> phải có lẻ ước ⇔ <b><code>m = k²</code> với <code>k</code> lẻ</b>.</p>
      <p><b>Bước 3 (Phân hoạch thành 2 họ số rời nhau &amp; kiểm tra chiều đủ):</b></p>
      <ul>
        <li><b>Họ 1 (<code>a = 2b</code> chẵn):</b> <span class="m-inline">n = (2<sup>b</sup> · k)² = u²</span>. Ngược lại, mọi số nguyên dương <span class="m-inline">u ∈ {1..10}</span> (dù chẵn hay lẻ!) đều tách duy nhất thành <span class="m-inline">u = 2<sup>b</sup> · k</span> với <code>k</code> lẻ, nên <code>u²</code> quét đủ trọn vẹn <b>10 số chính phương</b> <code>1², 2², ..., 10² = 100</code>.</li>
        <li><b>Họ 2 (<code>a = 2b + 1</code> lẻ):</b> <span class="m-inline">n = 2 · (2<sup>b</sup> · k)² = 2v² ≤ 100 ⇔ v² ≤ 50</span>. Tương tự, <code>v</code> nhận đủ mọi giá trị nguyên từ <code>1</code> đến <code>7</code>, cho <b>7 số mới</b>: <code>2, 8, 18, 32, 50, 72, 98</code>.</li>
      </ul>
      <p><i>Vì sao hai họ hoàn toàn không trùng nhau?</i> Vì trong phân tích thừa số nguyên tố, số mũ của <code>2</code> trong <span class="m-inline">u²</span> luôn <b>chẵn</b>, còn trong <span class="m-inline">2v²</span> luôn <b>lẻ</b>! Vậy có tất cả <span class="m-inline">10 + 7 = <b>17 chiếc tủ mở</b></span>.</p>
    `
  });

  // 102-1..4: Hoàn thiện động cơ tách phân số & bước chứng minh quy nạp sơ cấp Lớp 6
  patch('102-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Động cơ biến đổi:</b> Quan sát phân số tổng quát <span class="m-inline">${frac('1', 'k(k + 1)')}</span>: hiệu giữa hai thừa số dưới mẫu là <span class="m-inline">(k + 1) − k = 1</span> đúng bằng tử số! Thay tử số <code>1</code> bởi <code>(k + 1) − k</code> để phá tích dưới mẫu thành hiệu hai phân số đơn:</p>
          <div class="math-block">${frac('1', 'k(k + 1)')} = ${frac('(k + 1) − k', 'k(k + 1)')} = ${frac('k + 1', 'k(k + 1)')} − ${frac('k', 'k(k + 1)')} = ${frac('1', 'k')} − ${frac('1', 'k + 1')}</div>
          <p>Áp dụng lần lượt cho <code>k = 1, 2, ..., 99</code>, cứ phân số âm ở cuối ngoặc trước cộng với phân số dương ở đầu ngoặc ngay sau bằng <code>0</code> (khử dây chuyền):</p>
          <div class="math-block">S = (1 − ${frac('1','2')}) + (${frac('1','2')} − ${frac('1','3')}) + (${frac('1','3')} − ${frac('1','4')}) + ··· + (${frac('1','99')} − ${frac('1','100')}) = 1 − ${frac('1','100')} = <b>${frac('99','100')}</b></div>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Bước 1 (Tính thử với số lượng số hạng nhỏ để phát hiện quy luật):</b></p>
          <ul>
            <li><code>n = 1</code>: <span class="m-inline">S₁ = ${frac('1','1×2')} = ${frac('1','2')}</span>; &nbsp; <code>n = 2</code>: <span class="m-inline">S₂ = ${frac('1','2')} + ${frac('1','6')} = ${frac('2','3')}</span>; &nbsp; <code>n = 3</code>: <span class="m-inline">S₃ = ${frac('2','3')} + ${frac('1','12')} = ${frac('3','4')}</span>.</li>
          </ul>
          <p><b>Bước 2 (Chứng minh quy nạp chặt chẽ bằng phép nhân phân phối Lớp 6):</b> Dự đoán <span class="m-inline">Sₙ = ${frac('n','n + 1')}</span>. Thật vậy, nếu đã có <span class="m-inline">S<sub>n−1</sub> = ${frac('n − 1','n')}</span> thì khi cộng thêm số hạng thứ <code>n</code> (quy đồng mẫu chung <code>n(n + 1)</code>):</p>
          <div class="math-block">Sₙ = ${frac('n − 1','n')} + ${frac('1','n(n + 1)')} = ${frac('(n − 1)(n + 1) + 1','n(n + 1)')} = ${frac('[n(n + 1) − (n + 1)] + 1','n(n + 1)')} = ${frac('n²','n(n + 1)')} = ${frac('n','n + 1')}</div>
          <p>Công thức được chứng minh đúng với mọi <code>n ≥ 1</code>! Thay <code>n = 99</code> thu được <span class="m-inline">S₉₉ = <b>99/100</b></span>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Trên trục số nằm ngang đoạn <code>[0, 1]</code>, đánh dấu dãy các điểm chia giảm dần: <span class="m-inline">0 &lt; ${frac('1','100')} &lt; ${frac('1','99')} &lt; ··· &lt; ${frac('1','3')} &lt; ${frac('1','2')} &lt; 1</span>.</p>
          <p>Độ dài của đoạn thẳng nhỏ thứ <code>k</code> nằm kẹp giữa hai vạch liên tiếp <span class="m-inline">${frac('1','k + 1')}</span> và <span class="m-inline">${frac('1','k')}</span> chính là <span class="m-inline">${frac('1','k')} − ${frac('1','k + 1')} = ${frac('1','k(k + 1)')}</span>. Vì <code>99</code> đoạn thẳng nhỏ này nối tiếp khít nhau không chồng lấn, phủ trọn từ vạch đầu <span class="m-inline">${frac('1','100')}</span> đến vạch cuối <code>1</code>, nên tổng độ dài của chúng bằng đúng khoảng cách hai đầu mút: <span class="m-inline">1 − ${frac('1','100')} = <b>${frac('99','100')}</b></span>!</p>
        `
      }
    }
  });

  patch('102-2', {
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra độ chênh mẫu số để cân bằng tử số):</b> Ở mỗi phân số dạng <span class="m-inline">${frac('1','m(m + 2)')}</span> (với <code>m</code> lần lượt nhận các giá trị lẻ <code>1, 3, 5, ..., 97</code>), hiệu hai thừa số dưới mẫu là <span class="m-inline">(m + 2) − m = 2</span>, gấp đôi tử số <code>1</code>. Do đó ta nhân và chia cho <code>2</code>:</p>
      <div class="math-block">${frac('1','m(m + 2)')} = ${frac('1','2')} × ${frac('(m + 2) − m','m(m + 2)')} = ${frac('1','2')}(${frac('1','m')} − ${frac('1','m + 2')})</div>
      <p><b>Bước 2 (Đặt nhân tử chung <code>1/2</code> ra ngoài và khử dây chuyền):</b></p>
      <div class="math-block">B = ${frac('1','2')}[(1 − ${frac('1','3')}) + (${frac('1','3')} − ${frac('1','5')}) + (${frac('1','5')} − ${frac('1','7')}) + ··· + (${frac('1','97')} − ${frac('1','99')})]</div>
      <p><b>Bước 3 (Thu gọn đầu – cuối):</b> Các phân số lẻ trung gian <span class="m-inline">1/3, 1/5, ..., 1/97</span> triệt tiêu từng cặp, chỉ còn:</p>
      <div class="math-block">B = ${frac('1','2')} × (1 − ${frac('1','99')}) = ${frac('1','2')} × ${frac('98','99')} = <b>${frac('49','99')}</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dự đoán quy luật &amp; Chứng minh quy nạp hoàn toàn):</b><br/>
      • Tính thử 3 tổng đầu: <span class="m-inline">B₁ = ${frac('1','3')}</span>; <span class="m-inline">B₂ = ${frac('1','3')} + ${frac('1','15')} = ${frac('2','5')}</span>; <span class="m-inline">B₃ = ${frac('2','5')} + ${frac('1','35')} = ${frac('3','7')}</span> ⇒ Dự đoán tổng của <code>k</code> phân số đầu là <span class="m-inline">Bₖ = ${frac('k','2k + 1')}</span>.<br/>
      • <b>Chứng minh bước quy nạp:</b> Giả sử <span class="m-inline">B<sub>k−1</sub> = ${frac('k − 1','2k − 1')}</span>, cộng thêm phân số thứ <code>k</code> là <span class="m-inline">${frac('1','(2k − 1)(2k + 1)')}</span>:<br/>
      <span class="m-inline">Bₖ = ${frac('(k − 1)(2k + 1) + 1','(2k − 1)(2k + 1)')} = ${frac('(2k² − k − 1) + 1','(2k − 1)(2k + 1)')} = ${frac('k(2k − 1)','(2k − 1)(2k + 1)')} = ${frac('k','2k + 1')}</span> (luôn đúng!).<br/>
      • Dãy số lẻ <code>1, 3, ..., 97</code> có <span class="m-inline">k = (97 − 1)/2 + 1 = 49</span> số hạng ⇒ <span class="m-inline">B₄₉ = ${frac('49','2×49 + 1')} = <b>${frac('49','99')}</b></span>!</p>
    `
  });

  patch('102-3', {
    solutionHtml: `
      <p><b>Bước 1 (Biến hiệu thành tích ở từng ngoặc — chứng minh thuần Lớp 6):</b> Với mọi số tự nhiên <code>k ≥ 2</code>, theo tính chất phân phối ta có <span class="m-inline">(k − 1)(k + 1) = k(k + 1) − (k + 1) = k² + k − k − 1 = k² − 1</span>. Do đó mỗi ngoặc tách thành tích 2 phân số:</p>
      <div class="math-block">1 − ${frac('1','k²')} = ${frac('k² − 1','k²')} = ${frac('k − 1','k')} × ${frac('k + 1','k')}</div>
      <p><b>Bước 2 (Gom riêng thành hai chuỗi tích rút gọn chéo độc lập — tránh gạch nhầm!):</b></p>
      <div class="math-block">P = (${frac('1','2')} · ${frac('2','3')} · ${frac('3','4')} ··· ${frac('19','20')}) × (${frac('3','2')} · ${frac('4','3')} · ${frac('5','4')} ··· ${frac('21','20')})</div>
      <p>Ở ngoặc thứ nhất, mẫu trước rút gọn hết với tử sau chỉ còn <span class="m-inline">${frac('1','20')}</span>; ở ngoặc thứ hai, tử trước rút gọn hết với mẫu sau chỉ còn <span class="m-inline">${frac('21','2')}</span>. Nhân lại: <span class="m-inline">P = ${frac('1','20')} × ${frac('21','2')} = <b>${frac('21','40')}</b></span> (<code>= 0.525</code>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dự đoán từ <code>k</code> nhỏ &amp; Chứng minh quy nạp hoàn chỉnh):</b><br/>
      • Tính thử đến <code>k = 2, 3, 4</code>: <span class="m-inline">P₂ = ${frac('3','4')} = ${frac('2+1','2×2')}</span>; <span class="m-inline">P₃ = ${frac('3','4')} × ${frac('8','9')} = ${frac('2','3')} = ${frac('3+1','2×3')}</span>; <span class="m-inline">P₄ = ${frac('2','3')} × ${frac('15','16')} = ${frac('5','8')} = ${frac('4+1','2×4')}</span>.<br/>
      • <b>Chứng minh quy nạp cho <span class="m-inline">Pₖ = ${frac('k + 1','2k')}</span>:</b> Giả sử công thức đúng tới <code>k − 1</code>, tức <span class="m-inline">P<sub>k−1</sub> = ${frac('k','2(k − 1)')}</span>. Nhân thêm ngoặc thứ <code>k</code>:<br/>
      <span class="m-inline">Pₖ = P<sub>k−1</sub> × (1 − ${frac('1','k²')}) = ${frac('k','2(k − 1)')} × ${frac('(k − 1)(k + 1)','k²')} = ${frac('k + 1','2k')}</span> (giản ước sạch <code>k</code> và <code>k − 1</code>!).<br/>
      • Thay <code>k = 20</code> vào công thức đã chứng minh: <span class="m-inline">P₂₀ = ${frac('20 + 1','2 × 20')} = <b>${frac('21','40')}</b></span>!</p>
    `
  });

  patch('102-4', {
    solutionHtml: `
      <p><b>Bước 1 (Động cơ tách mẫu 3 thừa số liên tiếp):</b> Ở mẫu số <span class="m-inline">k(k + 1)(k + 2)</span>, hiệu giữa thừa số cuối và thừa số đầu là <span class="m-inline">(k + 2) − k = 2</span> (gấp đôi tử số <code>1</code>). Vì vậy ta thay <code>1 = ½ × [(k + 2) − k]</code> và giữ nguyên cặp thừa số chung ở giữa để tách thành hiệu hai phân số có tích 2 thừa số dưới mẫu:</p>
      <div class="math-block">${frac('1','k(k+1)(k+2)')} = ${frac('1','2')} · ${frac('(k + 2) − k','k(k+1)(k+2)')} = ${frac('1','2')}[${frac('1','k(k+1)')} − ${frac('1','(k+1)(k+2)')}]</div>
      <p><b>Bước 2 (Khử dây chuyền từ <code>k = 1</code> đến <code>k = 18</code>):</b></p>
      <div class="math-block">T = ${frac('1','2')} · [(${frac('1','1×2')} − ${frac('1','2×3')}) + (${frac('1','2×3')} − ${frac('1','3×4')}) + ··· + (${frac('1','18×19')} − ${frac('1','19×20')})]</div>
      <div class="math-block">T = ${frac('1','2')} · (${frac('1','2')} − ${frac('1','380')}) = ${frac('1','2')} · ${frac('190 − 1','380')} = <b>${frac('189','760')}</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phát hiện công thức tổng riêng phần &amp; Chứng minh quy nạp tường minh):</b><br/>
      • Tính 3 tổng đầu: <span class="m-inline">T₁ = ${frac('1','6')} = ${frac('1×4','4×2×3')}</span>; <span class="m-inline">T₂ = ${frac('1','6')} + ${frac('1','24')} = ${frac('5','24')} = ${frac('2×5','4×3×4')}</span>; <span class="m-inline">T₃ = ${frac('5','24')} + ${frac('1','60')} = ${frac('9','40')} = ${frac('3×6','4×4×5')}</span> ⇒ Dự đoán <span class="m-inline">Tₙ = ${frac('n(n + 3)','4(n + 1)(n + 2)')}</span>.<br/>
      • <b>Chứng minh bước quy nạp:</b> Với mọi <code>n ≥ 2</code>, xét hiệu:<br/>
      <span class="m-inline">Tₙ − T<sub>n−1</sub> = ${frac('n²(n + 3) − (n − 1)(n + 2)²','4n(n + 1)(n + 2)')} = ${frac('(n³ + 3n²) − (n³ + 3n² − 4)','4n(n + 1)(n + 2)')} = ${frac('4','4n(n + 1)(n + 2)')} = ${frac('1','n(n + 1)(n + 2)')}</span> (khớp 100% với số hạng thứ <code>n</code>!).<br/>
      • Thay <code>n = 18</code>: <span class="m-inline">T₁₈ = ${frac('18 × 21','4 × 19 × 20')} = ${frac('9 × 21','2 × 380')} = <b>${frac('189','760')}</b></span>!</p>
    `
  });

  // 103-1..4: Khóa chặt giả thiết tập hợp + chỉ rõ cấu hình đạt dấu '=' cực trị tập hợp
  patch('103-1', {
    statementHtml: `
      <p>Một lớp bồi dưỡng năng khiếu có <b>40 học sinh</b>, mỗi em đều tham gia ít nhất một trong ba câu lạc bộ (Toán Olympic, Lập trình Python, Cờ vua). Biết có <b>25 bạn</b> tham gia CLB Toán Olympic, <b>22 bạn</b> tham gia CLB Lập trình Python, và có đúng <b>5 bạn</b> chỉ tham gia CLB Cờ vua (không học cả Toán lẫn Python).</p>
      <p><b>Câu hỏi:</b> Có bao nhiêu học sinh tham gia <b>đồng thời cả hai CLB Toán và Python</b>?</p>
    `
  });

  patch('103-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Bất đẳng thức giao tập hợp nối tiếp + Xây dựng cấu hình đạt dấu bằng):</b><br/>
      • Với hai tập con bất kỳ <code>X, Y</code> của lớp <code>N = 50</code> bạn, vì <span class="m-inline">|X ∪ Y| = |X| + |Y| − |X ∩ Y| ≤ 50</span> nên luôn có <span class="m-inline">|X ∩ Y| ≥ |X| + |Y| − 50</span>.<br/>
      • Áp dụng lần 1 cho Scratch (42) và Python (38): <span class="m-inline">|S ∩ P| ≥ 42 + 38 − 50 = 30</span> bạn.<br/>
      • Áp dụng lần 2 cho tập <code>(S ∩ P)</code> và Robotics (35): <span class="m-inline">|S ∩ P ∩ R| ≥ 30 + 35 − 50 = <b>15 học sinh</b></span>.<br/>
      • <b>Chỉ ra cấu hình thực tế đạt đúng 15 bạn (Bắt buộc trong thi tự luận!):</b> Chia 50 học sinh thành 4 nhóm rời nhau: <code>8</code> bạn chỉ biết (Python + Robotics), <code>12</code> bạn chỉ biết (Scratch + Robotics), <code>15</code> bạn chỉ biết (Scratch + Python), và <b><code>15</code> bạn</b> biết đủ cả 3 kỹ năng (kiểm tra: Scratch <code>12+15+15=42</code>, Python <code>8+15+15=38</code>, Robotics <code>8+12+15=35</code> ✓).</p>
    `
  });

  patch('103-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Bất đẳng thức Tỉ lệ Xác suất Boole + Kiểm chứng nghiệm nguyên):</b> Gọi <code>p = 3/5</code> là tỉ lệ giày màu đỏ, <code>q = 2/3</code> là tỉ lệ giày cổ cao, và <code>r</code> là tỉ lệ giày vừa đỏ vừa cổ cao. Vì tỉ lệ hợp hai nhóm không thể vượt quá toàn bộ tủ giày (<code>100% = 1</code>) nên:<br/>
      <span class="m-inline">p + q − r ≤ 1 &nbsp;⇔&nbsp; r ≥ p + q − 1 = ${frac('3','5')} + ${frac('2','3')} − 1 = ${frac('9 + 10 − 15','15')} = <b>${frac('4','15')}</b></span>!<br/>
      <i>(Kiểm tra dấu bằng trên số nguyên đôi giày: chọn tổng <code>15</code> đôi gồm <code>4</code> Đỏ-Cao, <code>5</code> Đỏ-Thấp, <code>6</code> KhácĐỏ-Cao và <code>0</code> KhácĐỏ-Thấp → Đỏ = <code>9/15 = 3/5</code>, Cao = <code>10/15 = 2/3</code>, Đỏ-Cao = <b><code>4/15</code></b> hoàn toàn thực hiện được!)</i></p>
    `
  });

  patch('103-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tách riêng vùng bên ngoài để tìm lực lượng hợp 3 lớp):</b> Có <code>4</code> học sinh không học lớp nào trong 3 lớp trên, nên số học sinh tham gia ít nhất 1 trong 3 lớp là: <span class="m-inline">|T ∪ P ∪ R| = 60 − 4 = 56</span> học sinh.</p>
      <p><b>Bước 2 (Vì sao công thức Bao hàm – Loại trừ 3 tập hợp lại cộng trả lại <code>+ x</code>?):</b> Gọi <code>x = |T ∩ P ∩ R|</code> là số bạn đăng ký học đồng thời cả 3 lớp. Khi lấy tổng 3 lớp <code>(|T| + |P| + |R|)</code> trừ đi 3 phần giao đôi <code>(|T∩P| + |P∩R| + |T∩R|)</code>: mỗi bạn học 1 môn được đếm <code>1</code> lần; mỗi bạn học đúng 2 môn được đếm <code>2 − 1 = 1</code> lần; riêng mỗi bạn học cả 3 môn được cộng <code>3</code> lần nhưng lại bị trừ đi tới <code>3</code> lần ở cả 3 cặp giao đôi (<code>3 − 3 = 0</code> lần!), nên bắt buộc phải cộng bù <code>+ x</code> để đếm đủ 1 lần:</p>
      <div class="math-block">56 = (32 + 28 + 26) − (15 + 12 + 14) + x &nbsp;⇔&nbsp; 56 = 86 − 41 + x = 45 + x</div>
      <p>Rút ra ngay: <span class="m-inline">x = 56 − 45 = <b>11 học sinh</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Bóc từng lớp vòng tròn không cần thuộc lòng dấu cộng/trừ):</b><br/>
      • Tổng số bạn thuộc ít nhất 1 lớp là <code>56</code>, trong đó vòng tròn Toán chiếm trọn <code>32</code> bạn ⇒ Vùng <b>nằm ngoài vòng Toán</b> (chỉ thuộc Python hoặc Robotics) có đúng <span class="m-inline">56 − 32 = 24</span> bạn.<br/>
      • Mặt khác, xét riêng bên ngoài vòng Toán: phần của vòng Python nằm ngoài Toán (gồm những bạn học Python nhưng không học Toán) có <span class="m-inline">28 − 15 = 13</span> bạn; phần của vòng Robotics nằm ngoài Toán có <span class="m-inline">26 − 14 = 12</span> bạn.<br/>
      • Áp dụng Bao hàm – Loại trừ 2 tập hợp quen thuộc cho hai phần ngoài Toán này: số bạn học <i>(Python &amp; Robotics nhưng KHÔNG học Toán)</i> là <span class="m-inline">13 + 12 − 24 = 1</span> bạn! Mà tổng giao Python &amp; Robotics là <code>12</code> bạn ⇒ Phần lõi học đủ cả 3 lớp là <span class="m-inline">12 − 1 = <b>11 học sinh</b></span>!</p>
    `
  });

  // 104-1..4: Sửa lỗi sai công bội từng chặng của Drone (8 != 7 -> chu kỳ 2 chặng q = 13/63) & bất biến hệ quy chiếu
  patch('104-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p><b>Cẩn thận: Vì <span class="m-inline">v<sub>An</sub> = 8 ≠ 7 = v<sub>Bình</sub></span> nên từng chặng lẻ chưa lập cấp số nhân ngay, mà phải xét 1 CHU KỲ KHÉP KÍN 2 CHẶNG (An → Bình → An):</b></p>
          <ul>
            <li><b>Chặng 1 (An → Bình):</b> Thời gian <span class="m-inline">t₁ = ${frac('30','20 + 7')} = ${frac('10','9')} h</span>, Drone bay <span class="m-inline">d₁ = 20 × ${frac('10','9')} = ${frac('200','9')} km</span>; khoảng cách hai xe còn <span class="m-inline">30 − 15 × ${frac('10','9')} = ${frac('40','3')} km</span> (bằng <span class="m-inline">${frac('4','9')}</span> ban đầu).</li>
            <li><b>Chặng 2 (Bình → An):</b> Thời gian <span class="m-inline">t₂ = ${frac('40/3','20 + 8')} = ${frac('10','21')} h</span>, Drone bay <span class="m-inline">d₂ = 20 × ${frac('10','21')} = ${frac('200','21')} km</span>; lúc gặp lại An, khoảng cách hai xe còn <span class="m-inline">${frac('40','3')} − 15 × ${frac('10','21')} = ${frac('130','21')} km</span> (bằng đúng <span class="m-inline">q = ${frac('4','9')} × ${frac('13','28')} = ${frac('13','63')}</span> khoảng cách gốc <code>30 km</code>!).</li>
          </ul>
          <p>Vậy vòng khép kín đầu tiên Drone bay <span class="m-inline">D₁ = d₁ + d₂ = ${frac('2000','63')} km</span>, và mọi vòng 2 chặng tiếp theo thu nhỏ đồng dạng theo công bội <span class="m-inline">q = ${frac('13','63')}</span>: đặt <span class="m-inline">S = D₁(1 + q + q² + ···)</span> ⇒ <span class="m-inline">S − qS = D₁ ⇔ ${frac('50','63')}S = ${frac('2000','63')} ⇒ S = <b>40 km</b></span> (thấy ngay Cách 1 tiết kiệm thời gian khủng khiếp thế nào!).</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Vẽ đồ thị tọa độ <code>x</code> theo thời gian <code>t</code> từ <code>t = 0</code> đến lúc hai xe gặp nhau tại <code>t = 2 h</code>: đường đi của Drone là đường gấp khúc zíc-zắc bật nảy giữa hai đường thẳng xe An và xe Bình. Vì tốc độ của Drone luôn không đổi bằng <code>20 km/h</code>, trên mọi đoạn thẳng nhỏ thứ <code>i</code> kéo dài <span class="m-inline">Δtᵢ</span> giờ, quãng đường bay luôn là <span class="m-inline">|Δxᵢ| = 20 · Δtᵢ</span>. Cộng toàn bộ các chặng lại: <span class="m-inline">∑|Δxᵢ| = 20 · ∑Δtᵢ = 20 × 2 = <b>40 km</b></span>!</p>
        `
      }
    }
  });

  patch('104-2', {
    statementHtml: `
      <p>Trên một khúc sông thẳng dài <b>50 km</b> có dòng nước chảy đều với vận tốc <code>2.5 km/h</code>: Ca-nô A đi xuôi dòng với vận tốc riêng (khi nước lặng) là <code>14 km/h</code>, cùng lúc đó từ đầu kia Ca-nô B đi ngược dòng với vận tốc riêng là <code>11 km/h</code>. Một chú chim hải âu xuất phát từ mũi Ca-nô A bay liên tục qua lại giữa hai mũi ca-nô với tốc độ không đổi <b>28 km/h (so với bờ sông)</b> cho tới khi hai ca-nô gặp nhau. Tính tổng quãng đường (so với bờ) mà chim hải âu đã bay!</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đổi hệ quy chiếu gắn với dòng nước &amp; Tính bất biến của Thời gian):</b><br/>
      • Hãy tưởng tượng ta ngồi quan sát trên một chiếc bè gỗ thả trôi tự do theo dòng nước (<code>2.5 km/h</code>): trong hệ quy chiếu mặt nước này, nước đứng yên nên Ca-nô A tiến lại với vận tốc đúng bằng vận tốc riêng <code>14 km/h</code>, Ca-nô B tiến lại với vận tốc <code>11 km/h</code> ⇒ Hai mũi ca-nô chạm nhau sau thời gian <span class="m-inline">t = ${frac('50', '14 + 11')} = 2 giờ</span>.<br/>
      • <b>Bước chuyển ngược hệ quy chiếu quan trọng:</b> Khoảng thời gian diễn ra từ lúc xuất phát đến lúc hai ca-nô gặp nhau là bất biến (như nhau đối với cả người trên bè lẫn người đứng trên bờ: đều là <code>2 giờ</code>!). Quay về <b>hệ quy chiếu bờ sông</b>: suốt <code>2 giờ</code> đó hải âu bay liên tục với tốc độ <code>28 km/h</code> so với bờ, nên quãng đường bay so với bờ là <span class="m-inline">28 × 2 = <b>56 km</b></span>! <i>(Lưu ý: không nhân 28×2 trong hệ quy chiếu bè vì so với bè vận tốc hải âu khi xuôi/ngược gió nước không phải 28 km/h!)</i></p>
    `
  });

  patch('104-3', {
    solutionHtml: `
      <p><b>Bước 1 (Vì sao quãng đường vượt tương đối đúng bằng chiều dài đoàn tàu <code>180 m</code>?):</b> Xem người chạy bộ là vật mốc (coi bề dày cơ thể người không đáng kể so với đoàn tàu dài 180 m) và theo dõi điểm <b>Đuôi tàu</b>: tại thời điểm bắt đầu vượt (mũi tàu vừa chạm ngang người), Đuôi tàu đang nằm cách người đúng <code>180 m</code> ở phía sau; tại thời điểm vượt xong, Đuôi tàu vừa tiến lên chạm ngang người! Vậy so với người chạy bộ, đoàn tàu đã phải tiến thêm quãng đường tương đối đúng bằng <code>180 m</code>.</p>
      <p><b>Bước 2 (Tính hiệu vận tốc chuyển động cùng chiều &amp; đổi đồng bộ đơn vị <code>m/s</code>):</b> Vì tàu và người chuyển động <b>cùng chiều</b>, mỗi giờ tàu chỉ rút ngắn khoảng cách so với người được <span class="m-inline">v<sub>hiệu</sub> = 81 − 9 = 72 km/h</span>. Đổi sang mét/giây (chia cho <code>3.6</code> vì <code>1 km = 1000 m, 1 h = 3600 s</code>):</p>
      <div class="math-block">v<sub>hiệu</sub> = ${frac('72 × 1000', '3600')} = 20 m/s &nbsp;⇒&nbsp; t = ${frac('180', '20')} = <b>9 giây</b></div>
    `
  });

  patch('104-4', {
    solutionHtml: `
      <p><b>Bước 1 (Giải thích bản chất vật lý của công thức cộng bậc thang cuốn):</b> Gọi <code>v</code> (bậc/giây) là tốc độ trồi lên của thang cuốn và <code>N</code> là số bậc thang lộ ra cố định giữa sàn dưới và sàn trên. Trong <code>t</code> giây người bước từ chân lên đỉnh thang: tự đôi chân người bước vượt qua <span class="m-inline">v<sub>người</sub> · t</span> bậc trên mặt băng, đồng thời chính băng thang cũng tự nâng người trồi lên thêm <span class="m-inline">v · t</span> bậc nữa! Tổng số bậc đi hết chiều dài thang luôn bằng <code>N</code>:</p>
      <ul>
        <li>Lượt của An (<code>2 bậc/s</code> trong <code>12 s</code>): <span class="m-inline">N = 2 × 12 + 12v = 24 + 12v</span>.</li>
        <li>Lượt của Bình (<code>1 bậc/s</code> trong <code>18 s</code>): <span class="m-inline">N = 1 × 18 + 18v = 18 + 18v</span>.</li>
      </ul>
      <p><b>Bước 2 (Giải tìm tốc độ thang <code>v</code> và tổng số bậc lộ ra <code>N</code>):</b></p>
      <div class="math-block">24 + 12v = 18 + 18v &nbsp;⇔&nbsp; 6v = 6 &nbsp;⇔&nbsp; v = 1 bậc/giây &nbsp;⇒&nbsp; N = 24 + 12 × 1 = <b>36 bậc</b></div>
    `
  });

  // 105-1..4: Loại đủ 5 ứng viên ở 105-1 Sol 2 (đặc biệt 139!), chứng minh CRT sơ cấp & hai chiều 105-4
  patch('105-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Gọi sĩ số đoàn học sinh là <code>N</code> (<span class="m-inline">100 ≤ N ≤ 150</span>). Theo đề bài: <span class="m-inline">N = 3a + 2 ⇔ N + 1 = 3(a + 1) ⋮ 3</span>; tương tự <span class="m-inline">N = 4b + 3 ⇔ N + 1 ⋮ 4</span> và <span class="m-inline">N = 5c + 4 ⇔ N + 1 ⋮ 5</span>.</p>
          <p>Vậy <b><code>N + 1</code> chia hết đồng thời cho 3, 4 và 5</b> ⇔ <code>N + 1</code> là bội chung của 3, 4, 5. Vì <code>3, 4, 5</code> đôi một nguyên tố cùng nhau nên <span class="m-inline">BCNN(3, 4, 5) = 3 × 4 × 5 = 60</span>.</p>
          <p>Do <span class="m-inline">101 ≤ N + 1 ≤ 151</span> nên trong khoảng này chỉ có duy nhất một bội của <code>60</code> là <span class="m-inline">N + 1 = 120 ⇔ <b>N = 119</b></span> học sinh. <i>(Thử lại: <code>119 = 3×39 + 2 = 4×29 + 3 = 5×23 + 4</code> ✓).</i></p>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Bước 1 (Sàng theo số chia lớn nhất là 5):</b> Số tự nhiên chia <code>5</code> dư <code>4</code> bắt buộc có chữ số tận cùng là <code>4</code> hoặc <code>9</code>. Mặt khác chia <code>4</code> dư <code>3</code> nên phải là <b>số lẻ</b> ⇒ Chữ số tận cùng chắc chắn là <b><code>9</code></b>. Từ <code>100</code> đến <code>150</code> chỉ có 5 ứng viên: <code>109, 119, 129, 139, 149</code>.</p>
          <p><b>Bước 2 (Sàng hết cả 5 ứng viên — không dừng sớm kẻo sót nghiệm!):</b></p>
          <ul>
            <li>Kiểm tra chia <code>4</code> dư <code>3</code> (xét 2 chữ số cuối): <code>09, 29, 49</code> chia 4 dư 1 (loại <code>109, 129, 149</code>); còn lại <b>hai số</b> <code>119</code> và <code>139</code> đều chia 4 dư 3!</li>
            <li>Kiểm tra chia <code>3</code> dư <code>2</code> (tổng các chữ số chia 3 dư 2): <code>1 + 3 + 9 = 13</code> chia 3 dư 1 (loại <code>139</code>); chỉ có <code>1 + 1 + 9 = 11</code> chia 3 dư 2 ⇒ Nhận duy nhất <b><code>119</code></b>!</li>
          </ul>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Bản chất sơ cấp của Định lý Phần dư Trung Hoa cho Lớp 6:</b> Ta dễ thấy nghiệm tự nhiên nhỏ nhất thỏa mãn cả 3 phép chia (chia 3 dư 2, chia 4 dư 3, chia 5 dư 4) là <span class="m-inline">N₀ = 60 − 1 = 59</span>.</p>
          <p>Giả sử <code>N</code> là một số bất kỳ khác cũng có cùng số dư khi chia cho <code>3, 4, 5</code> như số <code>59</code>. Khi đó hiệu <span class="m-inline">N − 59</span> phải chia hết đồng thời cho cả <code>3, 4</code> và <code>5</code> (vì hai số cùng số dư trừ nhau thì phần dư triệt tiêu hết!) ⇔ <span class="m-inline">(N − 59) ⋮ BCNN(3, 4, 5) = 60 ⇔ N = 60m + 59</span>. Với <span class="m-inline">100 ≤ N ≤ 150</span>, chỉ có <code>m = 1</code> cho <span class="m-inline">N = 60 + 59 = <b>119</b></span>.</p>
        `
      }
    }
  });

  patch('105-3', {
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập điều kiện cần và đủ theo thời gian <code>t</code>):</b> Kể từ mốc cùng phát sáng lúc <code>20:00:00</code>, sau <code>t</code> giây (<code>t &gt; 0</code>): Đèn 1 phát sáng khi <code>t ⋮ 12</code>, Đèn 2 khi <code>t ⋮ 18</code>, Đèn 3 khi <code>t ⋮ 30</code>. Vậy cả ba đèn cùng phát sáng đồng thời khi và chỉ khi <code>t</code> là bội chung dương của <code>12, 18, 30</code> — tức là bội của <code>BCNN(12, 18, 30)</code>!</p>
      <p><b>Bước 2 (Phân tích nguyên tố tìm chu kỳ chung):</b> <span class="m-inline">12 = 2² × 3</span>; <span class="m-inline">18 = 2 × 3²</span>; <span class="m-inline">30 = 2 × 3 × 5</span> ⇒ <span class="m-inline">T = BCNN(12, 18, 30) = 2² × 3² × 5 = 180 giây = 3 phút</span>.</p>
      <p><b>Bước 3 (Đếm số lần trong 1 giờ tiếp theo — lưu ý hai đầu mút khoảng thời gian):</b> Đề hỏi số lần phát sáng thêm <i>sau</i> mốc <code>20:00:00</code> đến <i>tính cả</i> mốc <code>21:00:00</code> (tức các mốc phút thứ <code>3, 6, 9, ..., 60</code>): có đúng <span class="m-inline">60 ÷ 3 = <b>20 lần</b></span>!</p>
    `
  });

  patch('105-4', {
    solutionHtml: `
      <p><b>Bước 1 (Động cơ tư duy — Vì sao nghĩ ra phép nhân đôi <code>2N</code>?):</b> So sánh từng cặp <code>(số chia, số dư)</code> là <code>(3, 1)</code>, <code>(5, 2)</code>, <code>(7, 3)</code>: hiệu trực tiếp lần lượt là <code>2, 3, 4</code> (không bằng nhau), NHƯNG nếu nhân đôi số dư lên thì <span class="m-inline">2×1 = 2 = 3 − 1</span>, <span class="m-inline">2×2 = 4 = 5 − 1</span>, <span class="m-inline">2×3 = 6 = 7 − 1</span> — tất cả đều kém số chia đúng <b><code>1</code> đơn vị</b>!</p>
      <p><b>Bước 2 (Đưa về BCNN &amp; kiểm tra điều kiện đủ <code>⇔</code>):</b> Từ <span class="m-inline">N = 3a + 1 ⇒ 2N + 1 = 6a + 3 ⋮ 3</span>; tương tự <span class="m-inline">2N + 1 ⋮ 5</span> và <span class="m-inline">2N + 1 ⋮ 7</span>. Vậy <span class="m-inline">2N + 1</span> là bội của <span class="m-inline">BCNN(3, 5, 7) = 105</span>:</p>
      <div class="math-block">2N + 1 = 105k</div>
      <p>Vì <code>2N + 1</code> là số lẻ nên <code>k</code> phải là <b>số nguyên dương lẻ</b> (<code>k = 1, 3, 5, ...</code>):<br/>
      • Với <code>k = 1</code>: <span class="m-inline">2N + 1 = 105 ⇒ N = 52</span> (nhỏ hơn 100, loại).<br/>
      • Với <code>k = 3</code>: <span class="m-inline">2N + 1 = 315 ⇒ <b>N = 157</b></span> (lớn hơn 100).<br/>
      <b>Thử lại (khóa chặt chiều đủ):</b> <span class="m-inline">157 = 3×52 + 1 = 5×31 + 2 = 7×22 + 3</span> (thỏa mãn cả 3 phép chia ✓). Vậy số nhỏ nhất lớn hơn 100 là <b>157</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 ( Ghép đồng dư từng cặp từ bước nhảy lớn nhất — Không cần đoán hệ số nhân!):</b><br/>
      • <b>Chặng 1 (Ghép điều kiện chia 7 và chia 5):</b> Số chia 7 dư 3 có dạng <span class="m-inline">N = 7k + 3</span> (<code>k ∈ ℕ</code>). Xét đủ 5 trường hợp số dư của <code>k</code> khi chia cho 5 (<span class="m-inline">k = 5m + r</span> với <span class="m-inline">r ∈ {0, 1, 2, 3, 4}</span>): khi đó <span class="m-inline">N = 35m + (7r + 3)</span>. Thử lần lượt <code>r = 0..4</code> được <code>7r + 3 ∈ {3, 10, 17, 24, 31}</code>, chỉ có duy nhất <code>r = 2</code> (<code>17</code>) chia 5 dư 2! Vậy <span class="m-inline">N = 35m + 17</span>.<br/>
      • <b>Chặng 2 (Ghép nốt điều kiện chia 3 dư 1 thuần Lớp 6):</b> Tách phần chia hết cho 3: <span class="m-inline">N = (33m + 15) + (2m + 2)</span>. Vì <span class="m-inline">33m + 15 ⋮ 3</span> nên <code>N</code> chia 3 dư 1 ⇔ <code>2m + 2</code> chia 3 dư 1. Xét <code>m</code> chia 3 dư <code>0, 1, 2</code> thấy duy nhất <span class="m-inline">m = 3t + 1</span> thỏa mãn ⇒ <span class="m-inline">N = 35(3t + 1) + 17 = 105t + 52</span>.<br/>
      • Để <code>N &gt; 100</code>, chọn <code>t = 1</code> thu được <span class="m-inline">N = 105 + 52 = <b>157</b></span>!</p>
    `
  });

  // 106-1..4: Sửa lỗi gọi hình thang BCFG -> BCFE & tứ giác lồi ACFE ở 106-1; khép kín 106-2, 106-3, 106-4
  patch('106-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Hai hình vuông <code>ABCD</code> (cạnh <code>8 cm</code>) và <code>BEFG</code> (cạnh <code>x cm</code>) đặt kề nhau cùng nằm phía trên đường thẳng đáy <code>A–B–E</code>. Kẻ hai đường chéo cùng chiều <code>AC</code> và <code>BF</code>: vì mỗi đường chéo của hình vuông chia đôi góc vuông <code>90°</code> nên hai góc <b>đồng vị</b> tại đáy bằng nhau: <span class="m-inline">∠CAB = ∠FBE = 45°</span> ⇒ <b><code>BF ∥ AC</code></b>!</p>
          <p>Khi một đỉnh của tam giác (đỉnh <code>F</code>) trượt trên đường thẳng song song với cạnh đáy cố định (<code>AC</code>), khoảng cách (chiều cao) từ đỉnh đó xuống cạnh đáy <code>AC</code> giữ nguyên không đổi! Ta trượt đỉnh <code>F</code> dọc theo đường thẳng <code>BF</code> về trùng với điểm <code>B</code>:</p>
          <div class="math-block">S(△ACF) = S(△ACB) = ${frac('1','2')} × 8 × 8 = <b>32 cm²</b> (bất biến với mọi x &gt; 0!)</div>
        `
      },
      1: {
        bodyHtml: `
          <p>Với mọi <code>x &gt; 0</code>, xét <b>tứ giác lồi <code>ACFE</code></b> (tạo bởi tam giác vuông <code>△ABC</code> ghép với <b>hình thang vuông <code>BCFE</code></b> có hai đáy đứng song song <code>BC = 8</code>, <code>EF = x</code> và chiều cao ngang <code>BE = x</code>; vì độ dốc <span class="m-inline">EF/AE = x/(8+x) &lt; 1 = BC/AB</span> nên đỉnh <code>C</code> luôn nằm hẳn phía trên đoạn nối <code>AF</code>):</p>
          <div class="math-block">S(ACFE) = S(△ABC) + S(BCFE) = ${frac('1','2')}(8)(8) + ${frac('(8 + x)·x','2')} = 32 + 4x + ${frac('1','2')}x²</div>
          <p>Đường chéo <code>AF</code> chia tứ giác lồi <code>ACFE</code> thành hai tam giác <code>△ACF</code> và tam giác vuông góc dưới <code>△AFE</code> (có đáy <code>AE = 8 + x</code>, cao <code>EF = x</code>, diện tích <span class="m-inline">${frac('(8 + x)·x','2')} = 4x + ${frac('1','2')}x²</span>). Trừ đi phần dưới, mọi hạng tử chứa <code>x</code> tự triệt tiêu sạch sẽ:</p>
          <div class="math-block">S(△ACF) = (32 + 4x + ${frac('1','2')}x²) − (4x + ${frac('1','2')}x²) = <b>32 cm²</b></div>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Chiến thuật Đặc biệt hóa kiểm tra nhanh 3 giây (Dành cho thi trắc nghiệm AMC 8 / Kangaroo):</b> Vì đề bài không cho giá trị của <code>x</code> mà vẫn yêu cầu một con số diện tích duy nhất, kết quả không thể phụ thuộc vào <code>x</code>:</p>
          <ul>
            <li>Thử cho hai hình vuông bằng nhau (<code>x = 8</code>): <span class="m-inline">S = (32 + 64) − ½(16)(8) = 96 − 64 = 32 cm²</span>.</li>
            <li>Thử cho hình vuông phải co nhỏ dần về điểm <code>B</code> (<code>x → 0</code>): khi đó <code>F → B</code> nên <code>△ACF</code> co về đúng <code>△ACB</code> có diện tích <span class="m-inline">½ × 8 × 8 = <b>32 cm²</b></span>!</li>
          </ul>
          <p><i>(Lưu ý sư phạm: Khi trình bày bài thi tự luận HSG, học sinh phải chứng minh tính bất biến theo Cách 1 hoặc Cách 2 trước, dùng Cách 3 để nhẩm đáp số và kiểm tra chống sai số học!).</i></p>
        `
      }
    }
  });

  patch('106-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Trực giác Bất biến khi Kéo Trượt tách rời hai tấm bìa — Không cần viết phương trình!):</b><br/>
      Hãy tưởng tượng ta cầm tấm bìa tam giác kéo trượt chầm chậm ra khỏi tấm bìa hình chữ nhật: cứ mỗi khi phần chồng lấn ở giữa giảm đi <span class="m-inline">ΔS (cm²)</span>, thì phần lộ ra <span class="m-inline">S₁</span> của hình chữ nhật tăng thêm đúng <span class="m-inline">+ΔS</span> và phần lộ ra <span class="m-inline">S₂</span> của hình tam giác cũng tăng thêm đúng <span class="m-inline">+ΔS</span> ⇒ Hiệu số <span class="m-inline">S₁ − S₂</span> <b>giữ nguyên không đổi</b> trong suốt quá trình trượt!<br/>
      Kéo tiếp cho tới khi hai tấm bìa vừa tách rời hẳn nhau (phần chồng lấn bằng <code>0</code>): lúc đó <span class="m-inline">S₁ = 60 cm²</span>, <span class="m-inline">S₂ = 38 cm²</span> ⇒ Hiệu bất biến luôn bằng <span class="m-inline">60 − 38 = <b>22 cm²</b></span>!</p>
    `
  });

  patch('106-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Trượt Đẳng tích 3 đỉnh P, Q, R chụm về một đỉnh góc C):</b><br/>
      • Vì cạnh trên <code>CD</code> song song với cạnh đáy <code>AB</code>, khoảng cách từ mọi điểm trên <code>CD</code> xuống <code>AB</code> đều bằng chiều rộng hình chữ nhật. Do đó khi ta kéo trượt cả 3 đỉnh <code>P, Q, R</code> dọc theo đường ray <code>CD</code> về trùng khít tại góc <code>C</code>, diện tích của từng tam giác được bảo toàn nguyên vẹn: <span class="m-inline">S(PAM) = S(CAM)</span>, <span class="m-inline">S(QMN) = S(CMN)</span>, <span class="m-inline">S(RNB) = S(CNB)</span>.<br/>
      • Hơn nữa, vì 4 điểm <code>A, M, N, B</code> nằm nối tiếp theo đúng thứ tự trên đáy <code>AB</code>, hai tia <code>CM</code> và <code>CN</code> nằm xen kẽ giữa <code>CA</code> và <code>CB</code> nên 3 tam giác mới ghép khít không chồng lấn thành đúng nửa hình chữ nhật <code>△CAB</code>! Vậy tổng diện tích là <span class="m-inline">½ × 180 = <b>90 cm²</b></span>!</p>
    `
  });

  patch('106-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tìm tỉ số chia cạnh mà không cần biết dài – rộng cụ thể):</b> Đường chéo <code>DB</code> chia đôi hình chữ nhật thành <span class="m-inline">S(△DAB) = 120 / 2 = 60 cm²</span>. Vì <code>△DAM</code> và <code>△DAB</code> có chung chiều cao <code>AD</code> hạ xuống đáy <code>AB</code>, tỉ số hai cạnh đáy bằng đúng tỉ số diện tích:</p>
      <div class="math-block">${frac('AM', 'AB')} = ${frac('S(△DAM)', 'S(△DAB)')} = ${frac('24', '60')} = ${frac('2', '5')} &nbsp;⇒&nbsp; ${frac('MB', 'AB')} = 1 − ${frac('2', '5')} = ${frac('3', '5')}</div>
      <p>Hoàn toàn tương tự trên nửa kia <span class="m-inline">S(△DCB) = 60 cm²</span>: <span class="m-inline">${frac('CN', 'CB')} = ${frac('S(△DCN)', 'S(△DCB)')} = ${frac('30', '60')} = ${frac('1', '2')} ⇒ ${frac('BN', 'BC')} = 1 − ${frac('1', '2')} = ${frac('1', '2')}</span>.</p>
      <p><b>Bước 2 (Tính diện tích tam giác góc thứ ba <code>△MBN</code>):</b> Hai cạnh góc vuông của <code>△MBN</code> lần lượt bằng <span class="m-inline">${frac('3','5')}AB</span> và <span class="m-inline">${frac('1','2')}BC</span>, nên:</p>
      <div class="math-block">S(△MBN) = ${frac('1','2')} · (${frac('3','5')}AB) · (${frac('1','2')}BC) = ${frac('3','20')} · (AB · BC) = ${frac('3','20')} × 120 = 18 cm²</div>
      <p><b>Bước 3 (Trừ 3 góc ra phần lõi):</b> <span class="m-inline">S(△DMN) = 120 − (24 + 30 + 18) = 120 − 72 = <b>48 cm²</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phép Co – Giãn bảo toàn diện tích &amp; Chọn kích thước đẹp <code>AB = 10, BC = 12</code>):</b><br/>
      • <i>Vì sao ta được quyền chọn chiều dài và chiều rộng tùy ý miễn là tích <code>AB × BC = 120</code>?</i> Bởi vì hình chữ nhật lớn <code>ABCD</code> và cả 3 tam giác vuông ở 3 góc (<code>△ADM, △DCN, △MBN</code>) đều có hai cạnh góc vuông song song với trục ngang và trục đứng! Khi ta nhân mọi đoạn ngang với <span class="m-inline">k</span> và chia mọi đoạn đứng cho <span class="m-inline">k</span>, tích <code>(ngang × đứng)</code> không đổi nên diện tích hình chữ nhật và diện tích cả 3 tam giác góc đều giữ nguyên ⇒ Diện tích phần còn lại <code>S(△DMN)</code> <b>bất biến tuyệt đối</b>!<br/>
      • Chọn ngay <code>AB = 10 cm, AD = BC = 12 cm</code> (<code>10 × 12 = 120</code>): từ <span class="m-inline">½ · 12 · AM = 24 ⇒ AM = 4 ⇒ MB = 6</span>; từ <span class="m-inline">½ · 10 · CN = 30 ⇒ CN = 6 ⇒ BN = 6</span>. Khi đó <span class="m-inline">S(△MBN) = ½ × 6 × 6 = 18 cm²</span> ⇒ <span class="m-inline">S(△DMN) = 120 − (24 + 30 + 18) = <b>48 cm²</b></span>!</p>
    `
  });

  // 107-1 & 107-2: Khép kín điều kiện đủ mod 9, chặn từng hàng thập phân 107-1 Sol 3, giải thích rõ 107-2 Sol 2
  patch('107-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p>Vì <span class="m-inline">10N − N = 9N</span> luôn chia hết cho <code>9</code>, trong đẳng thức <span class="m-inline">9N + d = 2024</span> chữ số viết thêm <code>d</code> phải có cùng số dư với <code>2024</code> khi chia cho <code>9</code>:</p>
          <p>Tổng các chữ số của <code>2024</code> là <span class="m-inline">2 + 0 + 2 + 4 = 8</span> ⇒ <span class="m-inline">d ≡ 8 (mod 9)</span>. Vì <span class="m-inline">0 ≤ d ≤ 9</span> nên chỉ có duy nhất <code>d = 8</code>.</p>
          <p><b>Kiểm tra điều kiện đủ (Bắt buộc!):</b> Thay <code>d = 8</code> thu được <span class="m-inline">N = (2024 − 8) ÷ 9 = 224</span> — đúng là số tự nhiên có 3 chữ số (<code>2248 − 224 = 2024</code> ✓). Vậy <span class="m-inline">N + d = 224 + 8 = <b>232</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Gọi <span class="m-inline">N = abc</span> (với <code>1 ≤ a ≤ 9; 0 ≤ b, c, d ≤ 9</code>). Tách cấu tạo thập phân theo từng hàng của phép trừ <span class="m-inline">abcd − abc = 2024</span>:</p>
          <div class="math-block">(1000a + 100b + 10c + d) − (100a + 10b + c) = 2024 &nbsp;⇔&nbsp; 900a + 90b + 9c + d = 2024</div>
          <ul>
            <li><b>Xác định <code>a</code>:</b> Vì <span class="m-inline">0 ≤ 90b + 9c + d ≤ 90(9) + 9(9) + 9 = 900</span> nên <span class="m-inline">2024 − 900 ≤ 900a ≤ 2024 ⇔ 1124 ≤ 900a ≤ 2024</span> ⇒ Duy nhất <b><code>a = 2</code></b> (còn <span class="m-inline">90b + 9c + d = 224</span>).</li>
            <li><b>Xác định <code>b</code>:</b> Vì <span class="m-inline">0 ≤ 9c + d ≤ 90</span> nên <span class="m-inline">224 − 90 ≤ 90b ≤ 224 ⇔ 134 ≤ 90b ≤ 224</span> ⇒ Duy nhất <b><code>b = 2</code></b> (còn <span class="m-inline">9c + d = 224 − 180 = 44</span>).</li>
            <li><b>Xác định <code>c</code> và <code>d</code>:</b> Vì <span class="m-inline">0 ≤ d ≤ 9</span> nên <span class="m-inline">44 − 9 ≤ 9c ≤ 44 ⇔ 35 ≤ 9c ≤ 44</span> ⇒ Duy nhất <b><code>c = 4</code></b> và <b><code>d = 44 − 36 = 8</code></b>.</li>
          </ul>
          <p>Vậy <span class="m-inline">N = 224, d = 8 ⇒ N + d = 224 + 8 = <b>232</b></span>!</p>
        `
      }
    }
  });

  patch('107-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Thuật toán Tham lam theo hàng chữ số từ trái sang phải):</b><br/>
      Từ <span class="m-inline">8 × FLY = BUG &lt; 1000</span> (cả 6 chữ cái <code>F, L, Y, B, U, G</code> đôi một khác nhau và <code>F ≥ 1</code>):<br/>
      • Muốn tổng <code>FLY + BUG = 9 × FLY</code> lớn nhất, ta cần chọn số 3 chữ số <code>FLY</code> lớn nhất có thể sao cho <span class="m-inline">FLY ≤ ⌊999 / 8⌋ = 124</span> ⇒ Chữ số đầu bắt buộc <code>F = 1</code>, chữ số thứ hai thử mức lớn nhất <code>L = 2</code>.<br/>
      • Với <code>FL = 12</code>, điều kiện <span class="m-inline">12Y ≤ 124</span> cho <span class="m-inline">Y ≤ 4</span>; loại <code>Y = 1 (= F)</code> và <code>Y = 2 (= L)</code> chỉ còn 3 ứng viên thử từ lớn xuống nhỏ là <code>Y ∈ {4, 3, 0}</code>:<br/>
      &nbsp;&nbsp;– Thử <code>Y = 4</code>: <span class="m-inline">8 × 124 = 992</span> (bị trùng chữ số <code>9–9</code> và trùng <code>G = 2 = L</code>, loại).<br/>
      &nbsp;&nbsp;– Thử <code>Y = 3</code>: <span class="m-inline">8 × 123 = 984</span> ⇒ Sáu chữ cái <code>(1, 2, 3, 9, 8, 4)</code> <b>đôi một khác nhau hoàn toàn</b> (Nhận ngay cực đại!).<br/>
      Vậy <span class="m-inline">FLY + BUG = 123 + 984 = <b>1107</b></span>!</p>
    `
  });

  // 108-1..4: Giải thích tổ hợp sơ cấp Lớp 6, chặn trên k² <= 60 ở 108-2, khớp nối DP ở 108-4
  patch('108-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Gọi <code>b</code> là số đồng xu Bạc (dày <code>3 mm</code>) và <code>v</code> là số đồng xu Vàng (dày <code>1 mm</code>). Vì <span class="m-inline">3b + v = 8</span> với <span class="m-inline">b, v ≥ 0</span> nên <code>b</code> chỉ có thể nhận 3 giá trị <code>0, 1, 2</code>:</p>
          <ul>
            <li><b><code>b = 0, v = 8</code></b> (8 xu Vàng giống nhau): chỉ có <b><code>1</code></b> cách xếp (<code>VVVVVVVV</code>).</li>
            <li><b><code>b = 1, v = 5</code></b> (1 xu Bạc chiếm <code>3 mm</code> + 5 xu Vàng chiếm <code>5 mm</code>, tổng cộng có <b><code>1 + 5 = 6</code> đồng xu</b> trong cột): chỉ cần chọn 1 trong <code>6</code> vị trí tầng để đặt đồng xu Bạc duy nhất → có <b><code>6</code></b> cách.</li>
            <li><b><code>b = 2, v = 2</code></b> (2 xu Bạc = <code>6 mm</code> + 2 xu Vàng = <code>2 mm</code>, tổng cộng <b><code>4</code> đồng xu</b> trong cột): chọn vị trí cho xu Bạc thứ nhất có <code>4</code> cách, xu Bạc thứ hai có <code>3</code> cách; nhưng vì 2 đồng xu Bạc giống hệt nhau (đổi chỗ cho nhau không tạo cột mới) nên chia 2: <span class="m-inline">(4 × 3) ÷ 2 = <b>6</b></span> cách.</li>
          </ul>
          <p>Cộng cả 3 trường hợp rời nhau: <span class="m-inline">1 + 6 + 6 = <b>13 cách</b></span>.</p>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Tư duy Quy hoạch động từ chiều cao nhỏ lên chiều cao <code>8 mm</code>:</b> Gọi <code>F(h)</code> là số cách xếp cột xu cao đúng <code>h (mm)</code>. Kiểm tra trực tiếp 3 mức đầu:</p>
          <ul>
            <li><code>F(1) = 1</code> (<code>V</code>); &nbsp; <code>F(2) = 1</code> (<code>VV</code>); &nbsp; <code>F(3) = 2</code> (<code>VVV</code> hoặc <code>B</code>).</li>
          </ul>
          <p>Với mọi chiều cao <code>h ≥ 4</code>, nhìn vào <b>đồng xu nằm trên đỉnh cùng</b> của cột: chỉ có 2 khả năng không trùng nhau:<br/>
          • Nếu đỉnh là xu Vàng (<code>1 mm</code>): phần bên dưới là một cột hợp lệ cao <code>h − 1</code> → có <code>F(h − 1)</code> cách.<br/>
          • Nếu đỉnh là xu Bạc (<code>3 mm</code>): phần bên dưới là một cột hợp lệ cao <code>h − 3</code> → có <code>F(h − 3)</code> cách.<br/>
          Dùng công thức <span class="m-inline">F(h) = F(h − 1) + F(h − 3)</span> tính nối tiếp: <code>F(4) = 2 + 1 = 3</code> → <code>F(5) = 3 + 1 = 4</code> → <code>F(6) = 4 + 2 = 6</code> → <code>F(7) = 6 + 3 = 9</code> → <code>F(8) = 9 + 4 = <b>13 cách</b></code>!</p>
        `
      }
    }
  });

  patch('108-2', {
    solutionHtml: `
      <p><b>Bước 1 (Công thức trung bình cộng của dãy cách đều):</b> Tổng của <code>k</code> số nguyên dương lẻ liên tiếp (<code>k ≥ 2</code>) luôn bằng <code>k × m</code>, trong đó <code>m</code> là trung bình cộng của số đầu và số cuối. Vì trung bình cộng của hai số lẻ cách nhau chẵn bước: nếu <code>k</code> lẻ thì <code>m</code> là số lẻ chính giữa (tích <code>k × m</code> lẻ ≠ 60, loại!); nếu <b><code>k</code> chẵn</b> thì <code>m</code> là <b>số chẵn</b> nằm chính giữa hai số lẻ trung tâm! Hơn nữa, vì số lẻ nhỏ nhất trong dãy <code>≥ 1</code> nên số lẻ lớn nhất <code>= m + (k − 1)</code> và số nhỏ nhất <code>= m − (k − 1) ≥ 1 ⇔ m ≥ k</code>.</p>
      <p><b>Bước 2 (Chặn trên chặt chẽ để không sót trường hợp):</b> Từ <span class="m-inline">k × m = 60</span> và <span class="m-inline">m ≥ k</span> suy ra <span class="m-inline">k² ≤ k × m = 60 ⇒ k ≤ 7</span>. Kết hợp <code>k ≥ 2</code> là số chẵn, chỉ có thể có 3 ứng viên <code>k ∈ {2, 4, 6}</code>:</p>
      <ul>
        <li><code>k = 2 ⇒ m = 30</code> (chẵn ≥ 2, nhận!): cho dãy <b><code>29 + 31 = 60</code></b>.</li>
        <li><code>k = 4 ⇒ m = 15</code> (lẻ — không thể là trung điểm của 4 số lẻ liên tiếp, loại!).</li>
        <li><code>k = 6 ⇒ m = 10</code> (chẵn ≥ 6, nhận!): cho dãy <b><code>5 + 7 + 9 + 11 + 13 + 15 = 60</code></b>.</li>
      </ul>
      <p>Vậy có đúng <b>2 cách</b> biểu diễn.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Hiệu hai tổng số lẻ từ 1 — Hình chữ L hiệu hai hình vuông <span class="m-inline">b² − a² = 60</span>):</b><br/>
      • Tính chất vàng: Tổng của <code>n</code> số lẻ dương đầu tiên luôn bằng <span class="m-inline">1 + 3 + 5 + ··· + (2n − 1) = n²</span> (mỗi số lẻ thứ <code>n</code> chính là viền chữ L đắp thêm vào hình vuông <code>(n−1)×(n−1)</code> để thành <code>n×n</code>!).<br/>
      • Do đó tổng của một đoạn gồm <code>k ≥ 2</code> số lẻ liên tiếp chính là hiệu <span class="m-inline">b² − a² = (b − a)(b + a) = 60</span> (với <span class="m-inline">a ≥ 0</span> và <span class="m-inline">k = b − a ≥ 2</span>).<br/>
      • Vì <span class="m-inline">(b + a) − (b − a) = 2a</span> là số chẵn nên hai ước <code>(b − a)</code> và <code>(b + a)</code> phải <b>cùng tính chẵn lẻ</b>; tích của chúng bằng <code>60</code> (chẵn) nên <b>cả hai cùng chẵn</b>, và <span class="m-inline">2 ≤ b − a ≤ b + a</span>. Tách <code>60</code> thành tích 2 số chẵn chỉ có đúng <b>2 trường hợp</b>:<br/>
      &nbsp;&nbsp;1) <span class="m-inline">2 × 30 = 60 ⇒ b = 16, a = 14</span> (<code>k = 2</code> số lẻ: <code>29 + 31</code>);<br/>
      &nbsp;&nbsp;2) <span class="m-inline">6 × 10 = 60 ⇒ b = 8, a = 2</span> (<code>k = 6</code> số lẻ: <code>5 + 7 + 9 + 11 + 13 + 15</code>).<br/>
      Vậy có chính xác <b>2 cách</b>!</p>
    `
  });

  patch('108-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Phép Thử Đặc biệt hóa 5 giây trong phòng thi trắc nghiệm + Lưu ý tự luận):</b><br/>
      Khi thi trắc nghiệm tốc độ AMC 8, vì đề hỏi <i>"Tính tổng của 10 số được chọn"</i> (ngầm báo tổng này là hằng số bất biến cho mọi cách chọn hợp lệ!), bạn có thể chọn ngay cấu hình dễ tính nhất: lấy 5 đầu cột ở Hàng trên <code>{1, 2, 3, 4, 5}</code> và 5 cuối cột ở Hàng dưới <code>{16, 17, 18, 19, 20}</code> → Tổng = <span class="m-inline">(1+2+3+4+5) + (16+17+18+19+20) = 15 + 90 = <b>105</b></span>!<br/>
      <i>(Lưu ý chuẩn tự luận HSG: Phép thử 1 cấu hình chỉ dùng để tìm/kiểm tra nhanh đáp số; muốn đạt điểm tối đa tự luận bắt buộc phải trình bày phép ghép 10 cột <code>{k, k + 10}</code> ở Cách 1 để chứng minh tính bất biến <code>(1+2+...+10) + 5×10 = 55 + 50 = 105</code>!).</i></p>
    `
  });

  patch('108-4', {
    solutionHtml: `
      <p><b>Bước 1 (Phân loại theo số lượng đồng xu Bạc <code>b</code> dày 3 mm):</b> Gọi <code>b</code> là số xu Bạc, <code>v</code> là số xu Vàng (<code>1 mm</code>) với <span class="m-inline">3b + v = 9</span> và không có hai xu Bạc nào nằm sát nhau:</p>
      <ul>
        <li><b><code>b = 0, v = 9</code>:</b> 9 xu Vàng xếp chồng → có <b><code>1</code></b> cách.</li>
        <li><b><code>b = 1, v = 6</code>:</b> Tổng cộng có <code>1 + 6 = 7</code> đồng xu; chỉ có 1 xu Bạc nên đặt ở tầng nào trong 7 tầng cũng không thể chạm xu Bạc khác → có <b><code>7</code></b> cách.</li>
        <li><b><code>b = 2, v = 3</code> (Kỹ thuật Vách ngăn khe xen kẽ):</b> Đặt 3 xu Vàng làm mốc tạo ra <code>4</code> khe hợp lệ (dưới đáy, 2 khe giữa, trên đỉnh): <code>_ V _ V _ V _</code>. Muốn hai xu Bạc không chạm nhau, điều kiện cần và đủ là 2 xu Bạc phải nằm vào <b>2 khe khác nhau</b> trong 4 khe này: có <span class="m-inline">(4 × 3) ÷ 2 = <b>6</b></span> cách.</li>
        <li><b><code>b = 3, v = 0</code>:</b> 3 xu Bạc phải đặt chồng trực tiếp lên nhau <code>BBB</code> (vi phạm luật cấm!) → có <b><code>0</code></b> cách.</li>
      </ul>
      <p>Tổng cộng có <span class="m-inline">1 + 7 + 6 + 0 = <b>14 cách</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Quy hoạch động Khóa khối "Vàng đỡ Bạc" <span class="m-inline">F(h) = F(h − 1) + F(h − 4)</span>):</b><br/>
      Gọi <code>F(h)</code> là số cột hợp lệ cao <code>h (mm)</code>. Kiểm tra cơ sở: <code>F(1) = 1 (V)</code>, <code>F(2) = 1 (VV)</code>, <code>F(3) = 2 (VVV, B)</code>. Với mọi <code>h ≥ 4</code>, xét đồng xu trên đỉnh cùng:<br/>
      • <b>Nhánh 1 (Đỉnh là xu Vàng <code>1 mm</code>):</b> Đặt lên trên bất kỳ cột hợp lệ cao <code>h − 1</code> nào cũng hợp lệ → có <code>F(h − 1)</code> cách.<br/>
      • <b>Nhánh 2 (Đỉnh là xu Bạc <code>3 mm</code>):</b> Vì <code>h ≥ 4 &gt; 3</code> nên xu Bạc này không nằm sát bàn mà phải có xu đỡ ngay dưới nó; do cấm <code>B</code> đè <code>B</code>, xu đỡ bắt buộc là <b>xu Vàng <code>1 mm</code></b> (tạo thành cụm <code>[V dưới, B trên]</code> dày <code>4 mm</code>). Ngược lại, vì đáy cụm này là xu Vàng nên ghép lên trên <i>bất kỳ</i> cột hợp lệ cao <code>h − 4</code> nào (dù đỉnh dưới là V hay B) cũng không bao giờ vi phạm! (Riêng tại <code>h = 4</code> có đúng <code>1</code> cách là cụm <code>[V dưới, B trên]</code>, khớp <code>F(0) = 1</code>).<br/>
      Tính liên tiếp: <code>F(4)=3 → F(5)=4 → F(6)=5 → F(7)=7 → F(8)=10 → F(9) = 10 + 4 = <b>14 cách</b></code>!</p>
    `
  });

  // 109-2, 109-3, 109-4: Sửa chi tiết chung cạnh đứng 109-2, chặn 2 chiều 109-3 Sol 2, giải thích 36 mối dán 109-4
  patch('109-2', {
    solutionHtml: `
      <p><b>Bước 1 (Diện tích khối lập phương đặc <code>3 × 3 × 3</code> ban đầu):</b> Gồm 6 mặt vuông cạnh <code>3 cm</code> nên <span class="m-inline">S₀ = 6 × 3² = 54 cm²</span>.</p>
      <p><b>Bước 2 (Phân tích biến thiên diện tích <code>ΔS</code> tại từng vị trí khoét):</b></p>
      <ul>
        <li><b>Khoét 1 khối ở đỉnh góc <code>(trên-trước-phải)</code>:</b> Mất đi <code>3</code> mặt ngoài (trên, trước, phải) nhưng lộ ra đúng <code>3</code> mặt mới ở hốc góc (dưới, sau, trái) ⇒ <span class="m-inline">ΔS<sub>góc</sub> = −3 + 3 = 0 cm²</span>!</li>
        <li><b>Khoét 1 khối ở tâm mặt trên:</b> Chỉ mất đi <code>1</code> mặt ngoài (nắp trên), nhưng lộ ra <code>1</code> mặt đáy giếng cộng với <code>4</code> vách đứng xung quanh giếng ⇒ <span class="m-inline">ΔS<sub>tâm mặt</sub> = −1 + 5 = +4 cm²</span>!</li>
      </ul>
      <p><b>Bước 3 (Kiểm tra tính độc lập không chung mặt):</b> Khối góc <code>(3, 3, 3)</code> và khối tâm mặt trên <code>(2, 2, 3)</code> cùng thuộc tầng 3 nên chỉ chạm chéo nhau dọc theo <b>1 cạnh thẳng đứng dài 1 cm</b> chứ hoàn toàn <b>không chung mặt vuông nào</b>! Do đó hai phép biến thiên diện tích cộng độc lập: <span class="m-inline">S = 54 + 0 + 4 = <b>58 cm²</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phương pháp Hình chiếu 3 hướng + Cộng mặt khuất trong hốc lõm):</b><br/>
      • Nhìn thẳng từ 6 hướng ngoài (Trên, Dưới, Trước, Sau, Trái, Phải): bóng chiếu từ cả 6 phía vẫn là hình vuông <code>3 × 3 = 9 cm²</code> đầy đặn (đáy giếng lõm bù đúng ô nắp trên, 3 mặt hốc góc bù đúng 3 mặt góc) ⇒ Tổng diện tích nhìn thấy từ 6 hướng chiếu ngoài vẫn là <span class="m-inline">6 × 9 = 54 cm²</span>.<br/>
      • Tuy nhiên, các tia nhìn ngang (Trước, Sau, Trái, Phải) bị vòng khối viền ở tầng 3 che khuất mất <b>4 vách đứng bên trong giếng lõm tâm mặt trên</b> (mỗi vách <code>1 cm²</code>)! Cộng phần diện tích bị che khuất đó vào: <span class="m-inline">54 + 4 = <b>58 cm²</b></span>!</p>
    `
  });

  patch('109-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh hai chiều cho Hiệu <code>M − m = 8</code> bằng phép Rút Khối "Núp Bóng"):</b><br/>
      • <b>Chiều 1 (Cấu hình đầy cực đại <code>M = 14</code> &amp; rút bỏ 8 khối):</b> Đặt tại mỗi ô <code>(i, j)</code> chiều cao lớn nhất cho phép <span class="m-inline">h<sub>i,j</sub> = min(Hàng i, Cột j)</span> cho bảng chiều cao <code>[[3,2,1], [2,2,1], [1,1,1]]</code> có tổng <span class="m-inline">M = 6 + 5 + 3 = 14</span> khối. Giữ lại đúng 3 cột trên đường chéo cao <code>3, 2, 1</code> (<code>6</code> khối) và rút bỏ <code>8</code> khối còn lại (vốn đang núp bóng hoàn toàn sau 3 cột đường chéo đó) thì cả hai hình chiếu đều không hề thay đổi ⇒ <span class="m-inline">M − m ≥ 8</span>.<br/>
      • <b>Chiều 2 (Chặn trên số khối rút được):</b> Vì 3 cột là 3 miền rời nhau có chiều cao chiếu lần lượt đạt <code>3, 2, 1</code> nên bất kỳ cấu hình hợp lệ nào cũng phải giữ lại ít nhất <span class="m-inline">m ≥ 3 + 2 + 1 = 6</span> khối ⇒ Số khối chênh lệch <span class="m-inline">M − m ≤ 14 − 6 = 8</span>. Kết hợp hai chiều chốt <span class="m-inline">M − m = <b>8</b></span>!</p>
    `
  });

  patch('109-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tính phần diện tích còn lại trên 6 mặt ngoài):</b> Mỗi mặt ngoài là hình vuông <code>4 × 4 = 16 cm²</code> bị khoét một lỗ vuông <code>2 × 2 = 4 cm²</code> ở chính giữa, nên mỗi mặt ngoài còn <span class="m-inline">16 − 4 = 12 cm²</span> ⇒ Cả 6 mặt ngoài góp <span class="m-inline">6 × 12 = 72 cm²</span>.</p>
      <p><b>Bước 2 (Tính diện tích các vách bên trong 6 cổ hầm):</b> Khối rộng <code>4 cm</code> có khoang rỗng trung tâm rộng <code>2 cm</code> ở chính giữa, nên 6 cửa hầm từ 6 mặt đi vào khoang trung tâm tạo thành <b>6 cổ hầm vuông ngắn</b> có độ sâu (bề dày thành khung) là <span class="m-inline">(4 − 2) ÷ 2 = 1 cm</span>! Mỗi cổ hầm có chu vi lỗ <code>2 × 4 = 8 cm</code> và sâu <code>1 cm</code> (diện tích 4 vách trong mỗi cổ hầm là <span class="m-inline">4 × (2 × 1) = 8 cm²</span>, đôi một không chồng lấn với nhau). Vậy 6 cổ hầm góp thêm <span class="m-inline">6 × 8 = 48 cm²</span>.</p>
      <p><b>Bước 3 (Cộng tổng diện tích toàn phần):</b> <span class="m-inline">S = 72 + 48 = <b>120 cm²</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đếm 32 khối đơn vị còn lại trừ đi 36 cặp mặt dán nội bộ — Kiểm chứng độc lập 100%!):</b><br/>
      • Ba mũi khoan chữ thập <code>2 × 2 × 4</code> lấy đi <code>24</code> khối tâm mặt (<code>6 × 4</code>) và <code>8</code> khối tâm ruột (<code>2 × 2 × 2</code>), tức lấy đi <code>32</code> khối, để lại khung xương gồm đúng <span class="m-inline">64 − 32 = 32</span> khối đơn vị (chính là 8 khối đỉnh + 24 khối trên 12 cạnh).<br/>
      • Tổng diện tích rời của 32 khối đơn vị là <span class="m-inline">32 × 6 = 192 cm²</span>. Dọc theo mỗi cạnh trong 12 cạnh của hình lập phương có 4 khối nối liền thành 1 thanh thẳng tạo ra <code>3</code> cặp mặt dán vào nhau; vì toàn bộ khối tâm mặt đã bị khoan rỗng nên hai khối thuộc hai cạnh khác nhau không còn chỗ nào áp mặt trực tiếp vào nhau ngoài các khối đỉnh đã tính trên 12 cạnh ⇒ Có chính xác <span class="m-inline">12 × 3 = 36</span> mối dán nội bộ (mỗi mối che khuất <code>2 cm²</code>)!<br/>
      • Vậy diện tích bề mặt lộ ra là: <span class="m-inline">192 − 36 × 2 = 192 − 72 = <b>120 cm²</b></span> (khớp tuyệt đối)!</p>
    `
  });

  // 110-1 & 110-4: SỬA ĐỊNH LÝ SAI VỀ NHẢY QUÂN MÃ TRÊN HÌNH KHAI TRIỂN (Phân biệt Chữ Z 2+2 vs Chữ L 3+1!) & Xét đủ 10 ô 110-4
  patch('110-1', {
    solPatches: {
      1: {
        tab: 'Cách 2: Định lý Chữ Z Đơn & Kép',
        title: 'Phân biệt chính xác Khung 2×3 dạng Bậc thang Chữ Z (Đối diện) với dạng Chữ L (Kề cạnh!)',
        bodyHtml: `
          <p><b>⚠ Cẩn thận tránh ngộ nhận phổ biến:</b> Nhiều tài liệu mẹo viết sai rằng <i>"cứ hai ô cách nhau nước nhảy quân Mã (hai góc đối khung 2×3) trên hình khai triển thì đối diện nhau"</i> — điều đó <b>SAI</b> nếu trong khung <code>2 × 3</code> có 3 ô thẳng hàng! (Ví dụ ngay trên hình này: <code>[2]</code> ở <code>(1,2)</code> nhảy Mã tới <code>[5]</code> ở <code>(2,4)</code>, nhưng vì nối qua dãy 3 ô thẳng hàng <code>[3]–[4]–[5]</code> nên <code>3 ↔ 5</code> mới đối diện, còn <code>2</code> và <code>5</code> lại <b>kề cạnh nhau</b>!).</p>
          <p><b>Định lý Bậc thang Chữ Z chuẩn xác 100%:</b></p>
          <ul>
            <li><b>Cách 1 ô thẳng hàng (Khung <code>1 × 3</code>):</b> Dãy <code>[3]–[4]–[5]</code> thẳng hàng ⇒ <b><code>3 ↔ 5</code></b> (<code>c = 5</code>).</li>
            <li><b>Chữ Z đơn 4 ô dạng <code>2 + 2</code> (Khung <code>2 × 3</code> KHÔNG chứa 3 ô thẳng hàng):</b> Đường nối bậc thang <code>[1](1,1) – [2](1,2) – [3](2,2) – [4](2,3)</code> có 2 ô hàng trên ghép lệch 2 ô hàng dưới ⇒ Hai đầu mút chắc chắn đối diện: <b><code>1 ↔ 4</code></b> (<code>a = 4</code>)!</li>
            <li><b>Chữ Z kép 5 ô bậc thang (Khung <code>3 × 3</code>):</b> Đường zíc-zắc luân phiên <code>[2] → [3] → [4] → [5] → [6]</code> (xuống–phải–phải–xuống, gập vuông góc 4 lần) ⇒ Hai đầu mút chắc chắn đối diện: <b><code>2 ↔ 6</code></b> (<code>b = 6</code>)!</li>
          </ul>
          <p>Ghép ba chữ số <code>a = 4, b = 6, c = 5</code> ta thu được đáp số <b>465</b>!</p>
        `
      }
    }
  });

  patch('110-4', {
    solutionHtml: `
      <p><b>Bước 1 (Đặt cố định 5 mặt của hình chữ T vào khối lập phương 3D):</b> Giữ ô trung tâm <code>(1, 2)</code> làm <b>Mặt Đáy</b>. Gập 4 nhánh chữ T dựng vuông góc <code>90°</code> lên quanh Đáy:</p>
      <ul>
        <li><code>(1, 1)</code> dựng lên thành <b>Mặt Trái</b>; &nbsp; <code>(1, 3)</code> dựng lên thành <b>Mặt Phải</b>.</li>
        <li><code>(2, 2)</code> dựng lên thành <b>Mặt Sau</b>; &nbsp; khi đó ô đuôi <code>(3, 2)</code> gập tiếp <code>90°</code> qua đỉnh Mặt Sau để trở thành <b>Mặt Nắp Trên</b>!</li>
      </ul>
      <p>Vậy khối hộp mới có Đáy, Trái, Phải, Sau, Trên — mặt duy nhất còn thiếu là <b>MẶT TRƯỚC</b> (mặt kề với cả 4 cạnh mở của hàng trên <code>y = 1</code> và cạnh mở phía dưới của Nắp Trên <code>(3, 2)</code>)!</p>
      <p><b>Bước 2 (Kiểm tra vét cạn đủ cả 10 ô trắng xung quanh chữ T):</b></p>
      <ul>
        <li><b>4 ô HỢP LỆ (đều gập đúng vào Mặt Trước còn trống ✓):</b> Ba ô phía trên hàng đầu <b><code>(0, 1), (0, 2), (0, 3)</code></b> (lần lượt gập từ cạnh trước của Mặt Trái, Mặt Đáy, Mặt Phải vào Mặt Trước) và một ô dưới đuôi <b><code>(4, 2)</code></b> (gập từ cạnh trước của Nắp Trên xuống Mặt Trước).</li>
        <li><b>6 ô BỊ LOẠI (đều gập đè lên mặt đã có sẵn ✗):</b> Hai ô <code>(1, 0), (1, 4)</code> gập đè lên Nắp Trên; hai ô nách <code>(2, 1), (2, 3)</code> gập đè lên Mặt Trái / Mặt Phải; và hai ô cạnh đuôi <b><code>(3, 1), (3, 3)</code></b> gắn vào mép trái/phải của Nắp Trên <code>(3, 2)</code> nên khi gập xuống cũng đè thẳng lên Mặt Trái / Mặt Phải!</li>
      </ul>
      <p>Kiểm tra đủ <span class="m-inline">4 + 6 = 10</span> ô trắng: có chính xác <b>4 vị trí hợp lệ</b>!</p>
    `
  });

  // 111-1..4: Chuẩn hóa trường hợp xấu nhất ⌈N/3⌉, bổ sung điều kiện đủ 111-2, sửa mốc giữa m = a + ⌊L/2⌋ & Cách 2 thực thụ cho 111-3, hoàn tất Lần cân 3 cho 12 đồng xu 111-4!
  patch('111-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p><b>Chứng minh cận dưới chặt chẽ bằng Nguyên lý Trung bình (Trường hợp xấu nhất):</b> Mỗi lần đặt xu lên cân hai đĩa chỉ trả về tối đa <b>3 kết quả</b> (<i>Trái nhẹ hơn</i>, <i>Phải nhẹ hơn</i>, hoặc <i>Hai đĩa thăng bằng</i>), tương ứng chia tập đồng xu đang nghi vấn thành 3 nhóm rời nhau.</p>
          <p>Nếu trước lần cân có <code>M</code> đồng xu nghi vấn được chia thành 3 nhóm <code>A + B + C = M</code>, thì theo Nguyên lý Dirichlet <b>nhóm đông nhất luôn có ít nhất <span class="m-inline">⌈M / 3⌉</span> đồng xu</b> (nếu rơi vào kịch bản xấu nhất, ta luôn phải đối mặt với nhóm đông nhất này!). Xuất phát từ <code>27</code> xu: nếu chỉ cân <code>2</code> lần, ở kịch bản xấu nhất tập nghi vấn sau lần 1 còn <span class="m-inline">≥ ⌈27/3⌉ = 9</span> xu, và sau lần 2 vẫn còn <span class="m-inline">≥ ⌈9/3⌉ = 3 &gt; 1</span> xu (chưa thể chỉ đích danh xu giả!). Muốn nhánh xấu nhất thu về <code>≤ 1</code> xu, bắt buộc <span class="m-inline">3ᵏ ≥ 27 ⇒ k ≥ 3</span>. Kết hợp thuật toán chia <code>9–9–9 → 3–3–3 → 1–1–1</code> ở Cách 1 chốt <span class="m-inline">k<sub>min</sub> = <b>3 lần cân</b></span>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Đánh số 27 đồng xu từ <code>0</code> đến <code>26</code> rồi viết mỗi số sang <b>hệ cơ số 3 có 3 chữ số</b> (từ <code>000₃</code> đến <code>222₃</code>). Ở mỗi hàng chữ số thứ <code>i ∈ {1, 2, 3}</code>, trong 27 mã luôn có đúng <b>9 mã mang chữ số <code>0</code></b>, 9 mã mang chữ số <code>1</code> và <b>9 mã mang chữ số <code>2</code></b>!</p>
          <p>Ở lần cân thứ <code>i</code>, đặt 9 xu có chữ số hàng <code>i</code> bằng <code>0</code> lên đĩa Trái và 9 xu có chữ số bằng <code>2</code> lên đĩa Phải (hai đĩa bằng nhau 9 vs 9!). Ghi kết quả: <i>Trái nhẹ → viết <code>0</code>; Thăng bằng → viết <code>1</code>; Phải nhẹ → viết <code>2</code></i>. Ví dụ nếu xu giả mang mã <code>021₃</code> (= xu số 7), ba lần cân sẽ lần lượt nghiêng Trái (<code>0</code>), nghiêng Phải (<code>2</code>), Thăng bằng (<code>1</code>) — ghép 3 kết quả lại đọc ra trực tiếp địa chỉ <code>021₃</code> sau đúng <b>3 lần cân</b>!</p>
        `
      }
    }
  });

  patch('111-2', {
    solutionHtml: `
      <p><b>Bước 1 (Điều kiện số lượng bằng nhau trên 2 đĩa):</b> Nếu đặt <code>k</code> viên lên đĩa Trái thì đĩa Phải cũng phải đặt đúng <code>k</code> viên (vì nếu đặt lệch số viên, bên nhiều viên hơn hiển nhiên nặng hơn mà không cho biết viên nhẹ nằm ở đâu). Khi đó nhóm để ngoài bàn cân có <span class="m-inline">25 − 2k</span> viên.</p>
      <p><b>Bước 2 (Điều kiện CẦN từ giới hạn 2 lần cân còn lại):</b> Sau lần cân đầu tiên, ta chỉ còn lại <code>2</code> lần cân (tối đa phân biệt được <span class="m-inline">3² = 9</span> viên). Vì viên ngọc nhẹ có thể rơi vào bất kỳ nhóm nào trong 3 nhóm <code>(k, k, 25 − 2k)</code>, cả 3 nhóm đều không được vượt quá <code>9</code> viên:</p>
      <ul>
        <li>Đĩa cân: <span class="m-inline">k ≤ 9</span>.</li>
        <li>Ngoài cân: <span class="m-inline">25 − 2k ≤ 9 ⇔ 2k ≥ 16 ⇔ k ≥ 8</span>.</li>
      </ul>
      <p>Suy ra chỉ có thể <span class="m-inline">k ∈ {8, 9}</span>.</p>
      <p><b>Bước 3 (Kiểm tra điều kiện ĐỦ cho cả <code>k = 8</code> và <code>k = 9</code>):</b><br/>
      • Với <code>k = 8</code> (chia <code>8 – 8 – 9</code>) hoặc <code>k = 9</code> (chia <code>9 – 9 – 7</code>), nhóm nghi vấn sau lần 1 có kích thước <code>9, 8</code> hoặc <code>7</code> viên.<br/>
      • Ở lần cân 2: nếu còn <code>9</code> viên chia <code>3–3–3</code>; nếu còn <code>8</code> viên chia <code>3–3–2</code>; nếu còn <code>7</code> viên chia <code>3–3–1</code> → Mọi nhánh sau lần 2 đều chỉ còn tối đa <code>3</code> viên, giải dứt điểm ở lần cân 3 (cân <code>1 vs 1</code>)! Vậy có đúng 2 giá trị hợp lệ (<code>k = 8</code> và <code>k = 9</code>), cho tổng tất cả các giá trị của <code>k</code> bằng <span class="m-inline">8 + 9 = <b>17</b></span>!</p>
    `
  });

  patch('111-3', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh cận dưới — Không thể ít hơn 10 lần đo):</b> Ban đầu mối hàn đứt có thể là bất kỳ đoạn nào trong <code>1000</code> đoạn ki-lô-mét. Mỗi lần đo tại một hộp kỹ thuật chỉ trả về <b>2 khả năng</b> (<i>Còn thông</i> hoặc <i>Mất tín hiệu</i>), nên theo Nguyên lý Dirichlet nhánh xấu nhất luôn còn lại ít nhất một nửa số đoạn nghi vấn. Sau <code>9</code> lần đo, tổng số dãy kết quả nhị phân khác nhau tối đa chỉ là <span class="m-inline">2⁹ = 512 &lt; 1000</span> nên chắc chắn tồn tại trường hợp còn ≥ 2 đoạn chưa phân biệt được ⇒ Cần ít nhất <b><code>10</code> lần đo</b>.</p>
      <p><b>Bước 2 (Chỉ ra thuật toán chia đôi đạt đúng 10 lần đo):</b> Gọi đoạn cáp đang nghi vấn nằm từ trạm <code>a</code> đến trạm <code>b</code> (dài <span class="m-inline">L = b − a ≤ 1000 km</span>). Kỹ sư luôn chọn đo tại hộp kỹ thuật chính giữa <span class="m-inline">m = a + ⌊L / 2⌋</span>: nếu mất tín hiệu thì thu hẹp về đoạn <code>[a, m]</code>, nếu còn thông thì thu hẹp về đoạn <code>[m, b]</code>. Độ dài đoạn nghi vấn ở trường hợp xấu nhất giảm dần: <span class="m-inline">1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1</span> sau đúng <b>10 lần đo</b>!</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Thuật toán Giải mã Từng Bit Nhị Phân theo mốc lũy thừa 512 → 256 → 128...):</b><br/>
      Đánh số 1000 đoạn cáp từ <code>0</code> đến <code>999</code>. Vì <span class="m-inline">2⁹ = 512 &lt; 1000 ≤ 1024 = 2¹⁰</span>, mỗi đoạn cáp có một mã nhị phân <b>10 bit</b> duy nhất (từ <code>0000000000₂</code> đến <code>1111100111₂</code>):<br/>
      • <b>Lần đo 1 tại hộp số <code>512</code>:</b> Nếu mất tín hiệu ⇒ đoạn đứt nằm trong <code>512 = 2⁹</code> đoạn đầu (bit cao nhất = <code>0</code>), 9 lần đo sau bổ đôi chẵn tuyệt đối <code>512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1</code>! Nếu còn thông ⇒ đoạn đứt nằm trong <code>488 &lt; 512</code> đoạn sau (bit cao nhất = <code>1</code>), lần 2 đo tại <code>512 + 256 = 768</code> (nếu vượt 1000 ở các bước sau thì tự động biết ngay là mất tín hiệu không cần đo!).<br/>
      Vậy tìm ra chính xác toàn bộ 10 bit địa chỉ của điểm đứt chỉ sau tối đa <b>10 lần đo</b>!</p>
    `
  });

  patch('111-4', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh chặn trên <code>N ≤ 12</code>):</b> Với <code>N</code> đồng xu mà chưa biết xu giả nặng hay nhẹ hơn, có <span class="m-inline">2N</span> kịch bản cần phân biệt. Ở lần cân 1 phải đặt hai đĩa cùng số lượng <code>k vs k</code>: nếu cân lệch (2 nhánh, mỗi nhánh còn 2 lần cân = tối đa 9 lá) thì giải được tối đa <code>2k ≤ 9 ⇒ k ≤ 4</code> (tức hai nhánh lệch gộp lại tối đa <code>16</code> kịch bản); còn nếu cân thăng bằng (xu giả nằm ở <code>N − 2k</code> xu ngoài), 2 lần cân cuối có 9 lá nhưng lá <code>(Bằng, Bằng)</code> không thể cho biết xu chưa từng lên cân là nặng hay nhẹ nên chỉ phân biệt được tối đa <code>9 − 1 = 8</code> kịch bản (tức <code>4</code> đồng xu ngoài). Tổng cộng <span class="m-inline">2N ≤ 16 + 8 = 24 ⇒ N ≤ 12</span>!</p>
      <p><b>Bước 2 (Chiến lược đầy đủ cả 3 lần cân cho <code>N = 12</code> — Lần 1 cân <code>A₁A₂A₃A₄ vs B₁B₂B₃B₄</code>, để ngoài <code>C₁C₂C₃C₄</code>):</b></p>
      <ul>
        <li><b>TH1 — Lần 1 Thăng bằng (xu giả thuộc <code>C₁..C₄</code>, còn 8 xu <code>A, B</code> đều là xu THẬT):</b> Lần 2 cân <code>C₁C₂C₃ vs A₁A₂A₃</code> (3 xu thật).<br/>
          – Nếu <code>=</code>: xu giả là <code>C₄</code>, Lần 3 cân <code>C₄ vs A₁</code> biết ngay nặng/nhẹ.<br/>
          – Nếu <code>C₁C₂C₃ &lt; A₁A₂A₃</code> (còn 3 kịch bản cùng dấu <code>C₁⁻, C₂⁻, C₃⁻</code>): Lần 3 cân <code>C₁ vs C₂</code> (bên nhẹ là giả-nhẹ, bằng nhau thì <code>C₃</code> giả-nhẹ; tương tự nếu <code>&gt;</code>).</li>
        <li><b>TH2 — Lần 1 Lệch (giả sử <code>A₁A₂A₃A₄ &lt; B₁B₂B₃B₄</code> ⇒ 8 kịch bản <code>{A₁⁻, A₂⁻, A₃⁻, A₄⁻, B₁⁺, B₂⁺, B₃⁺, B₄⁺}</code>, các xu <code>C</code> thật):</b><br/>
          <i>Động cơ thiết kế Lần 2:</i> Muốn Lần 3 giải xong, mỗi nhánh sau Lần 2 chỉ được chứa ≤ 3 kịch bản và không quá 2 xu cùng dấu! Ta để <code>{A₄⁻, B₃⁺, B₄⁺}</code> ngoài bàn cân, rồi tráo chéo Lần 2 cân <b><code>A₁A₂B₁ vs A₃B₂C₁</code></b>:<br/>
          – Nếu Lần 2 <code>Trái &lt; Phải</code> ⇒ chỉ còn <code>{A₁⁻, A₂⁻, B₂⁺}</code>: Lần 3 cân <b>hai xu cùng dấu <code>A₁ vs A₂</code></b> (bên nào nhẹ là giả-nhẹ; nếu bằng nhau thì <code>B₂</code> giả-nặng!).<br/>
          – Nếu Lần 2 <code>Trái &gt; Phải</code> ⇒ chỉ còn <code>{B₁⁺, A₃⁻}</code>: Lần 3 cân <b><code>B₁ vs C₁</code> (xu thật)</b> (<code>B₁ &gt; C₁</code> thì <code>B₁</code> giả-nặng; bằng nhau thì <code>A₃</code> giả-nhẹ!).<br/>
          – Nếu Lần 2 <code>Trái = Phải</code> ⇒ chỉ còn <code>{A₄⁻, B₃⁺, B₄⁺}</code>: Lần 3 cân <b>hai xu cùng dấu <code>B₃ vs B₄</code></b> (bên nào nặng là giả-nặng; bằng nhau thì <code>A₄</code> giả-nhẹ!).</li>
      </ul>
      <p>Mọi nhánh đều xác định chính xác cả đồng xu giả lẫn nặng/nhẹ ⇒ Tối đa <b>12 đồng xu</b>!</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Bảng Mã Tam Phân Cố Định Không Cần Rẽ Nhánh &amp; Công thức Dyson <span class="m-inline">(3ᵏ − 3)/2</span>):</b><br/>
      Ta có thể lên lịch trước cả 3 lần cân mà không cần chờ xem kết quả lần trước! Gán cho 12 đồng xu 12 cột véc-tơ 3 chiều thuộc <code>{−1, 0, +1}³</code> gồm 4 bộ xoay vòng đối xứng (không có cột <code>(0,0,0)</code>, không có hai cột nào trùng nhau hoặc đối dấu nhau, và tổng mỗi hàng đều bằng <code>0</code> tức mỗi lần cân đúng 4 xu <code>(+)</code> ở đĩa Trái với 4 xu <code>(−)</code> ở đĩa Phải):<br/>
      <code>{(+,+,−), (+,−,+), (−,+,+)}</code>, &nbsp; <code>{(−,−,0), (−,0,−), (0,−,−)}</code>, &nbsp; <code>{(+,0,0), (0,+,0), (0,0,+)}</code>, &nbsp; <code>{(0,+,−), (−,0,+), (+,−,0)}</code>.<br/>
      Ghi kết quả 3 lần cân thành véc-tơ <code>R ∈ {−1, 0, +1}³</code> (Trái nặng = <code>+1</code>, Bằng = <code>0</code>, Phải nặng = <code>−1</code>): nếu <code>R</code> trùng cột thứ <code>j</code> thì xu <code>j</code> giả-nặng; nếu <code>R</code> ngược dấu cột thứ <code>j</code> thì xu <code>j</code> giả-nhẹ! Tổng quát với <code>k</code> lần cân giải được tối đa <span class="m-inline">(3ᵏ − 3) / 2</span> đồng xu → Với <code>k = 3</code> đạt <span class="m-inline">(27 − 3) / 2 = <b>12 đồng xu</b></span>!</p>
    `
  });

  // 112-2, 112-3, 112-4: Sửa lập luận chẵn lẻ + chia hết 5 ở 112-2; bổ sung đủ 5 số 7-bit < 100 (65, 73, 85, 93, 99) ở 112-3; chứng minh tính duy nhất hai đĩa ở 112-4!
  patch('112-2', {
    solutionHtml: `
      <p><b>Bước 1 (Khai triển cấu tạo số theo cơ số <code>b</code> và đặt điều kiện tồn tại):</b> Vì trong số <span class="m-inline">(245)<sub>b</sub></span> xuất hiện chữ số <code>5</code> nên cơ số phải thỏa mãn <b><code>b ≥ 6</code></b>. Khai triển giá trị sang hệ thập phân:</p>
      <div class="math-block">2 · b² + 4 · b + 5 = 165</div>
      <p><b>Bước 2 (Biến đổi đại số &amp; chứng minh nghiệm duy nhất không cần công thức bậc hai):</b> Trừ <code>5</code> rồi chia cả hai vế cho <code>2</code>:</p>
      <div class="math-block">2b² + 4b = 160 &nbsp;⇔&nbsp; b(b + 2) = 80</div>
      <p>Với số tự nhiên <code>b ≥ 6</code>, khi <code>b</code> tăng thì cả <code>b</code> và <code>b + 2</code> đều tăng nên tích <code>b(b + 2)</code> tăng nghiêm ngặt (chỉ có tối đa 1 nghiệm dương). Ta thấy <span class="m-inline">8 × 10 = 80</span> khớp ngay với hai số hơn kém nhau 2 đơn vị ⇒ Nghiệm duy nhất là <b><code>b = 8</code></b> (thỏa mãn <code>8 ≥ 6</code>).</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Kẹp khoảng + Xét Chẵn/Lẻ &amp; Chữ số tận cùng trong 5 giây — Chuẩn MATHCOUNTS Countdown):</b><br/>
      • <b>Kẹp chặt khoảng cơ số:</b> Vì có chữ số <code>5</code> nên <code>b ≥ 6</code>; mặt khác <span class="m-inline">(245)<sub>b</sub> &gt; (165)₁₀</span> (chữ số đầu <code>2 &gt; 1</code>) nên cơ số <code>b</code> phải <b>nhỏ hơn <code>10</code></b> ⇒ Chỉ còn 4 ứng viên <code>b ∈ {6, 7, 8, 9}</code>.<br/>
      • <b>Loại nhanh bằng tính chất số học trên <code>b(b + 2) = 80</code>:</b><br/>
      &nbsp;&nbsp;1) Tích <code>80</code> là số chẵn nên <code>b</code> không thể lẻ (vì lẻ × lẻ = lẻ) ⇒ Loại <code>7</code> và <code>9</code>, chỉ còn <code>{6, 8}</code>.<br/>
      &nbsp;&nbsp;2) Tích <code>80</code> tận cùng bằng <code>0</code> (chia hết cho <code>5</code>) nên một trong hai thừa số <code>b</code> hoặc <code>b + 2</code> phải chia hết cho <code>5</code> ⇒ Loại <code>b = 6</code> (<code>6 × 8 = 48</code>), chốt ngay <b><code>b = 8</code></b> (vì <code>b + 2 = 10 ⋮ 5</code>, <code>8 × 10 = 80</code> ✓)!</p>
    `
  });

  patch('112-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Đếm từ phía Hệ Nhị Phân sang Hệ Thập Phân — Không bỏ sót bất kỳ số nào!):</b><br/>
      Mọi số đối xứng nhị phân nguyên dương đều bắt đầu bằng bit <code>1</code> nên cũng tận cùng bằng bit <code>1</code> (luôn là số lẻ). Xét theo độ dài bit (từ 1 bit đến 7 bit vì <span class="m-inline">2⁷ = 128 &gt; 100</span>):<br/>
      • <b>1 đến 4 bit:</b> <code>1₂ = 1 ✓</code>; <code>11₂ = 3 ✓</code>; <code>101₂ = 5 ✓</code>; <code>111₂ = 7 ✓</code>; <code>1001₂ = 9 ✓</code>; <code>1111₂ = 15</code> (loại).<br/>
      • <b>5 bit (<code>1aba1₂</code>, 4 số):</b> <code>10001₂ = 17</code>, <code>10101₂ = 21</code>, <code>11011₂ = 27</code>, <code>11111₂ = 31</code> (cả 4 đều không chia hết cho 11 → loại).<br/>
      • <b>6 bit (<code>1abba1₂</code>, 4 số):</b> <code>100001₂ = 33 ✓</code>, <code>101101₂ = 45</code>, <code>110011₂ = 51</code>, <code>111111₂ = 63</code> (chỉ có <code>33</code> chia hết cho 11 ✓).<br/>
      • <b>7 bit (<code>1abcba1₂ = 65 + 34a + 20b + 8c &lt; 100</code>, có 5 số):</b> Khi <code>a = 0</code> cả 4 cặp <code>(b, c)</code> đều <code>&lt; 100</code> cho <code>65, 73, 85, 93</code>; khi <code>a = 1</code> buộc <code>b = c = 0</code> cho <code>99</code>. Trong 5 ứng viên <code>{65, 73, 85, 93, 99}</code> chỉ có duy nhất <b><code>99 ✓</code></b> đối xứng thập phân!<br/>
      Tổng cộng: <code>1, 3, 5, 7, 9, 33, 99</code> ⇒ Đúng <b>7 số</b>!</p>
    `
  });

  patch('112-4', {
    solutionHtml: `
      <p><b>Bước 1 (Bắt buộc dùng quả <code>81 g</code> ở đĩa Phải):</b> Bốn quả cân nhỏ hơn cộng hết cỡ mới đạt <span class="m-inline">1 + 3 + 9 + 27 = 40 g &lt; 50 g</span>! Vì vậy nếu không dùng quả <code>81 g</code> thì không thể nào cân nổi thiên thạch <code>50 g</code>, và quả <code>81 g</code> bắt buộc phải đặt ở <b>đĩa Phải</b> (ngược bên với thiên thạch <code>50 g</code> ở đĩa Trái). Lúc này đĩa Phải đang nặng hơn đĩa Trái là <span class="m-inline">81 − 50 = 31 g</span>.</p>
      <p><b>Bước 2 (Chứng minh tính DUY NHẤT từng quả cân từ lớn xuống nhỏ khi được phép đặt cả hai đĩa!):</b> Ta cần dùng bộ <code>{1, 3, 9, 27 g}</code> để làm đĩa Trái nặng thêm ròng đúng <code>+31 g</code> so với đĩa Phải:</p>
      <ul>
        <li><b>Xét quả <code>27 g</code>:</b> Ba quả nhỏ nhất gộp hết mới được <span class="m-inline">1 + 3 + 9 = 13 g &lt; 31 g</span>! Nên nếu không đặt quả <code>27 g</code> vào đĩa Trái (hoặc đặt sang đĩa Phải), độ chênh không bao giờ bù đủ <code>31 g</code> ⇒ Quả <b><code>27 g</code> bắt buộc đặt ở đĩa Trái</b>! Lúc này đĩa Trái là <code>50 + 27 = 77 g</code>, chỉ còn kém đĩa Phải <span class="m-inline">81 − 77 = 4 g</span>.</li>
        <li><b>Xét quả <code>9 g</code>:</b> Hai quả nhỏ nhất cộng lại chỉ bằng <span class="m-inline">1 + 3 = 4 g</span>. Nếu đặt <code>9 g</code> ở đĩa Trái (<code>77 + 9 = 86 g</code>) thì Trái vượt Phải <code>5 g &gt; 4 g</code> không bù lại nổi; nếu đặt <code>9 g</code> ở đĩa Phải (<code>81 + 9 = 90 g</code>) thì Phải vượt Trái <code>13 g &gt; 4 g</code> cũng không bù nổi ⇒ <b>Bắt buộc KHÔNG dùng quả <code>9 g</code></b>!</li>
        <li><b>Xét <code>{3 g, 1 g}</code>:</b> Để bù đúng <code>4 g</code> còn thiếu cho đĩa Trái từ hai quả <code>3 g</code> và <code>1 g</code>, cách duy nhất là đặt <b>cả quả <code>3 g</code> và quả <code>1 g</code> ở đĩa Trái</b> (<code>3 + 1 = 4 g</code>).</li>
      </ul>
      <p>Kiểm tra: Đĩa Trái <code>50 + 27 + 3 + 1 = 81 g</code> = Đĩa Phải <code>81 g</code> ⇒ Cách cân là duy nhất tuyệt đối và sử dụng đúng <b>4 quả cân</b> (<code>1 g, 3 g, 27 g, 81 g</code>).</p>
    `
  });

  // ==========================================================================
  // PHẦN II — KHỐI LỚP 7 (201-1 .. 212-4)
  // ==========================================================================

  // 201-1..4: Khép kín 2 chiều cho mọi bài cực trị Dirichlet (Phản ví dụ N-1 + Phản chứng cho MỌI tập cỡ N) + Bổ đề đường kính HCN 3×4
  patch('201-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Chuẩn trình bày tự luận cực trị Dirichlet (Bắt buộc đủ 2 chiều):</b></p>
          <ul>
            <li><b>Chiều 1 — Chứng minh <code>15</code> chiếc là CHƯA ĐỦ (Phản ví dụ):</b> Trong ngăn tủ có đủ số lượng (<code>10 Đỏ, 14 Xanh, 18 Đen</code> đều <code>≥ 5</code>) để bốc phải bộ <code>5 Đỏ + 5 Xanh + 5 Đen = 15</code> chiếc. Khi đó mỗi màu mới chỉ có 5 chiếc, chưa màu nào đạt 6 chiếc (3 đôi cùng màu) ⇒ Số tất cần lấy phải <b>lớn hơn 15</b> (<code>N ≥ 16</code>).</li>
            <li><b>Chiều 2 — Chứng minh <code>16</code> chiếc CHẮC CHẮN ĐỦ trong mọi trường hợp:</b> Gọi <code>a, b, c</code> lần lượt là số tất Đỏ, Xanh, Đen trong 16 chiếc lấy ra bất kỳ (<span class="m-inline">a + b + c = 16</span>). Giả sử phản chứng không có màu nào đủ 6 chiếc, tức <span class="m-inline">a ≤ 5, b ≤ 5, c ≤ 5</span> ⇒ <span class="m-inline">a + b + c ≤ 5 + 5 + 5 = 15 &lt; 16</span> (mâu thuẫn!).</li>
          </ul>
          <p>Vậy giá trị nhỏ nhất cần lấy là <b>16 chiếc tất</b>.</p>
        `
      },
      1: {
        bodyHtml: `
          <p>Xem <b><code>3</code> màu tất</b> là <code>3</code> "chuồng" và các chiếc tất lấy ra là "thỏ". Theo <b>Nguyên lý Dirichlet mở rộng</b>: khi nhốt <code>N</code> chú thỏ vào <code>3</code> chuồng, luôn tồn tại ít nhất một chuồng chứa <span class="m-inline">≥ ⌈N / 3⌉</span> chú thỏ.</p>
          <p>• Để chắc chắn có một chuồng chứa <span class="m-inline">≥ 6</span> chiếc, ta cần <span class="m-inline">⌈N / 3⌉ ≥ 6 ⇔ N ≥ 3 × 5 + 1 = 16</span>.<br/>
          • Ngược lại với <code>N = 15</code>, cách phân bổ đều <code>(5, 5, 5)</code> hoàn toàn khả thi (vì <code>5 ≤ 10, 14, 18</code>) và không có chuồng nào đạt 6 chiếc. Vậy đáp số là <b>16</b>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Phân biệt sắc bén 2 câu hỏi rất dễ nhầm trong đề AMC 8 / HSG Lớp 7:</b></p>
          <ul>
            <li><b>"3 đôi cùng một màu" (6 chiếc cùng 1 màu):</b> Trường hợp xấu nhất kẹt ở <code>5 + 5 + 5 = 15</code> ⇒ Cần <b>16 chiếc</b>.</li>
            <li><b>"3 đôi tất (các đôi không cần cùng màu nhau)":</b> Sau khi ghép tối đa các cặp đôi cùng màu, mỗi màu chỉ có thể dư lại tối đa <code>1</code> chiếc lẻ ⇒ Cả 3 màu dư tối đa <code>3</code> chiếc lẻ! Nếu lấy <b><code>8</code> chiếc</b>, số chiếc đã được ghép thành đôi ít nhất là <span class="m-inline">8 − 3 = 5</span> chiếc; mà tổng số chiếc đã ghép đôi luôn là <b>số chẵn</b> nên phải có <code>≥ 6</code> chiếc đã ghép đôi (= <b>3 đôi</b>!). Còn với <code>7</code> chiếc, phản ví dụ <code>(3 Đỏ, 3 Xanh, 1 Đen)</code> mới chỉ tạo được 2 đôi ⇒ Đáp số cho câu hỏi "3 đôi bất kỳ" chỉ là <code>8</code> chiếc!</li>
          </ul>
        `
      }
    },
    mindsetHtml: `
      <p>• <b>Công thức tổng quát khi có màu ít số lượng (Cạn nguồn):</b> Cần <code>m</code> vật cùng loại từ các nhóm có sẵn <span class="m-inline">c₁, c₂, ..., cₖ</span> vật (với điều kiện tồn tại ít nhất một nhóm có <span class="m-inline">cᵢ ≥ m</span>): số lần bốc ít nhất luôn là <span class="m-inline">N<sub>min</sub> = 1 + ∑ min(cᵢ, m − 1)</span> (nếu mọi nhóm đều <span class="m-inline">cᵢ &lt; m</span> thì bài toán vô nghiệm!).</p>
    `
  });

  patch('201-2', {
    solutionHtml: `
      <p><b>Bước 1 (Chỉ ra kịch bản xấu nhất chứng minh <code>18</code> viên chưa đủ):</b> Vì hộp chỉ có <b><code>3</code> viên bi Vàng</b> (<code>3 &lt; 6</code>) nên màu Vàng bị cạn nguồn ở 3 viên, không bao giờ đạt 6 viên. Ta hoàn toàn có thể bốc phải bộ <code>3 Vàng + 5 Đỏ + 5 Xanh + 5 Trắng = 18</code> viên mà chưa có màu nào đạt 6 viên ⇒ Cần <span class="m-inline">N ≥ 19</span>.</p>
      <p><b>Bước 2 (Chứng minh phản chứng <code>19</code> viên chắc chắn đủ cho MỌI cách bốc):</b> Gọi số bi Vàng, Đỏ, Xanh, Trắng trong 19 viên bất kỳ là <code>v, đ, x, t</code> (<span class="m-inline">v + đ + x + t = 19</span>). Do hộp chỉ có 3 bi Vàng nên luôn có <span class="m-inline">v ≤ 3</span>. Nếu cả 3 màu còn lại đều chưa đủ 6 viên (<span class="m-inline">đ ≤ 5, x ≤ 5, t ≤ 5</span>) thì tổng số bi tối đa chỉ là <span class="m-inline">3 + 5 + 5 + 5 = 18 &lt; 19</span> (mâu thuẫn!). Vậy với <b>19 viên</b>, chắc chắn có ít nhất 6 viên cùng màu.</p>
    `
  });

  patch('201-3', {
    solutionHtml: `
      <p><b>Bước 1 (Động cơ xây dựng "Chuồng" theo cặp tổng bằng 51):</b> Với mỗi số nguyên <span class="m-inline">x ∈ {1, 2, ..., 50}</span>, chỉ có duy nhất số <span class="m-inline">51 − x</span> cộng với nó bằng <code>51</code>; hơn nữa vì <code>51</code> là số lẻ nên <span class="m-inline">x ≠ 51 − x</span>, giúp toàn bộ <code>50</code> tấm thẻ phân hoạch khít thành <b><code>25</code> cặp (25 chuồng) đôi một rời nhau</b>:</p>
      <div class="math-block">{1, 50}, &nbsp; {2, 49}, &nbsp; {3, 48}, &nbsp; ..., &nbsp; {25, 26}</div>
      <p><b>Bước 2 (Chứng minh đủ 2 chiều cho <code>N<sub>min</sub> = 26</code>):</b><br/>
      • Với <code>25</code> thẻ: vẫn có thể rút trúng mỗi cặp đúng 1 thẻ (ví dụ rút tập <code>{1, 2, ..., 25}</code> có tổng hai số lớn nhất mới là <code>24 + 25 = 49 &lt; 51</code>) ⇒ <code>25</code> thẻ chưa đủ.<br/>
      • Với <b><code>26</code> thẻ</b> (26 thỏ nhốt vào 25 chuồng): theo Nguyên lý Dirichlet, chắc chắn có ít nhất 1 chuồng chứa đủ cả <b>2 tấm thẻ</b>, và cặp thẻ đó có tổng đúng bằng <code>51</code>! Vậy cần rút ít nhất <b>26 tấm thẻ</b>.</p>
    `
  });

  patch('201-4', {
    solutionHtml: `
      <p><b>Bước 1 (Chia tấm bìa <code>6 × 8</code> thành 4 "chuồng" hình chữ nhật con <code>3 × 4</code>):</b> Dùng hai đường trung bình chia đôi chiều rộng (<code>6 = 3 + 3</code>) và chiều dài (<code>8 = 4 + 4</code>), phân hoạch tấm bìa thành <code>4</code> hình chữ nhật nhỏ kích thước <code>3 cm × 4 cm</code> (điểm nằm trên cạnh biên chung được gán cố định về một ô chứa nó).</p>
      <p><b>Bước 2 (Chứng minh bổ đề: Mọi cặp điểm trong hình chữ nhật <code>3 × 4</code> đều cách nhau <code>≤ 5 cm</code>):</b> Lấy hai điểm bất kỳ <code>M, N</code> thuộc cùng một hình chữ nhật con <code>3 × 4</code>. Kẻ qua <code>M</code> đường song song chiều dài và qua <code>N</code> đường song song chiều rộng cắt nhau tại <code>H</code> tạo thành tam giác vuông tại <code>H</code> có hai cạnh góc vuông <span class="m-inline">MH = Δx ≤ 4 cm</span> và <span class="m-inline">NH = Δy ≤ 3 cm</span>. Theo Định lý Pythagore:</p>
      <div class="math-block">MN = √(MH² + NH²) ≤ √(4² + 3²) = √25 = 5 cm</div>
      <p><b>Bước 3 (Khép kín 2 chiều Dirichlet):</b> Với <code>4</code> điểm đặt ở 4 góc tấm bìa lớn thì khoảng cách nhỏ nhất là <code>6 cm &gt; 5 cm</code> (4 điểm chưa đủ). Khi chấm <b><code>5</code> điểm</b> vào <code>4</code> hình chữ nhật con, theo Nguyên lý Dirichlet luôn có ít nhất 1 hình chữ nhật con chứa <code>≥ 2</code> điểm, và khoảng cách giữa hai điểm đó chắc chắn <code>≤ 5 cm</code>! Đáp số: <b>5 điểm</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phủ kín tấm bìa bằng 4 hình tròn ngoại tiếp bán kính <code>R = 2.5 cm</code>):</b><br/>
      Gọi <span class="m-inline">O₁, O₂, O₃, O₄</span> là tâm của 4 hình chữ nhật con <code>3 × 4</code>. Vì khoảng cách từ tâm <span class="m-inline">Oᵢ</span> tới 4 đỉnh góc của ô <code>3 × 4</code> là <span class="m-inline">½√(3² + 4²) = 2.5 cm</span>, mỗi hình tròn đóng tâm <span class="m-inline">Oᵢ</span> bán kính <span class="m-inline">R = 2.5 cm</span> phủ kín hoàn toàn ô <code>3 × 4</code> tương ứng (và cả 4 hình tròn phủ kín tấm bìa <code>6 × 8</code>).<br/>
      Khi chấm <code>5</code> điểm, có ít nhất 2 điểm <code>M, N</code> cùng nằm trong một hình tròn tâm <span class="m-inline">Oᵢ</span>. Theo Bất đẳng thức Tam giác: <span class="m-inline">MN ≤ MOᵢ + OᵢN ≤ 2.5 + 2.5 = 5 cm</span>! Kết hợp phản ví dụ 4 đỉnh góc (cách nhau ≥ 6 cm) chốt <span class="m-inline">N<sub>min</sub> = <b>5 điểm</b></span>!</p>
    `
  });

  // 202-1..4: Giải thích C(10,4) sơ cấp Lớp 7, lát cắt chéo x+y=5, SỬA LỖI 12.5 Ở 202-3 TRAP, và TÁCH SẠCH CÁCH 1 / CÁCH 2 Ở 202-4!
  patch('202-1', {
    acceptedAnswers: ['110', '110 duong', '110 đường', '110 lo trinh', '110 lộ trình'],
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Đếm tổng lộ trình không ràng buộc — Giải thích công thức Tổ hợp cho Lớp 7):</b> Mọi lộ trình ngắn nhất từ <code>A(0,0)</code> đến <code>B(6,4)</code> đều gồm đúng <code>6</code> bước Đông (<code>E</code>) và <code>4</code> bước Bắc (<code>N</code>), tổng cộng <code>10</code> bước. Để tạo một lộ trình, ta chọn <code>4</code> vị trí trong <code>10</code> bước để đi hướng Bắc (<code>N</code>):<br/>
          Chọn lần lượt 4 vị trí có thứ tự thì có <span class="m-inline">10 × 9 × 8 × 7</span> cách; nhưng vì 4 chữ <code>N</code> giống hệt nhau nên cứ <span class="m-inline">4 × 3 × 2 × 1 = 24</span> cách hoán đổi thứ tự chọn lại trùng về cùng 1 lộ trình duy nhất! Vậy tổng số đường đi là:</p>
          <div class="math-block">${binom(10, 4)} = ${frac('10 × 9 × 8 × 7', '4 × 3 × 2 × 1')} = 210 lộ trình</div>
          <p><b>Bước 2 (Đếm các lộ trình vi phạm đi qua công trường <code>X(3,2)</code>):</b> Một lộ trình đi qua <code>X(3,2)</code> gồm 2 chặng độc lập nối tiếp:<br/>
          • Chặng 1 từ <code>A(0,0) → X(3,2)</code> (3 Đông, 2 Bắc = 5 bước): có <span class="m-inline">${binom(5, 2)} = ${frac('5 × 4','2 × 1')} = 10</span> cách.<br/>
          • Chặng 2 từ <code>X(3,2) → B(6,4)</code> (3 Đông, 2 Bắc = 5 bước): cũng có <span class="m-inline">${binom(5, 2)} = 10</span> cách.<br/>
          Theo quy tắc nhân, có <span class="m-inline">10 × 10 = 100</span> lộ trình đi qua công trường <code>X</code>.</p>
          <p><b>Bước 3 (Lấy phần bù):</b> Số lộ trình hợp lệ tránh công trường là <span class="m-inline">210 − 100 = <b>110 lộ trình</b></span>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Phân hoạch theo "Lát cắt chéo bước thứ 5" (<code>x + y = 5</code>):</b> Xuất phát từ <code>(0, 0)</code> có <code>x + y = 0</code>, cứ mỗi bước sang Đông hay lên Bắc tổng tọa độ <code>x + y</code> đều tăng đúng <code>+1</code>. Vì vậy sau đúng <code>5</code> bước đầu tiên, <b>mọi lộ trình đều phải đi qua đúng một nút lưới duy nhất trên đường chéo <code>x + y = 5</code></b>!</p>
          <p>Trên lưới <code>[0..6] × [0..4]</code>, các nút thuộc đường chéo <code>x + y = 5</code> là <code>(1,4), (2,3), (3,2), (4,1), (5,0)</code> (không có <code>(0,5)</code> vì <code>y ≤ 4</code>). Bỏ nút bị rào <code>X(3,2)</code>, cộng 4 cửa ngõ còn lại (nút <code>(k, 5−k)</code> tốn <code>k</code> bước Đông ở 5 bước đầu và <code>6−k</code> bước Đông ở 5 bước sau):</p>
          <div class="math-block">${binom(5,1)}${binom(5,5)} + ${binom(5,2)}${binom(5,4)} + ${binom(5,4)}${binom(5,2)} + ${binom(5,5)}${binom(5,1)} = 5·1 + 10·5 + 5·10 + 1·5 = 5 + 50 + 50 + 5 = <b>110 lộ trình</b></div>
        `
      }
    }
  });

  patch('202-2', {
    solutionHtml: `
      <p><b>Bước 1 (Tách độc lập hai chặng nhờ tính đơn điệu tọa độ):</b> Vì mọi đường đi ngắn nhất chỉ đi sang Đông (<code>x</code> tăng) hoặc lên Bắc (<code>y</code> tăng), nên trên chặng 1 từ <code>A(0,0) → M(2,2)</code> mọi điểm đều có <span class="m-inline">x ≤ 2, y ≤ 2</span> — tự động không bao giờ chạm tới công trường <code>Y(4,3)</code>! Vậy rào cản <code>Y(4,3)</code> chỉ nằm hoàn toàn trong chặng 2 từ <code>M(2,2) → B(6,4)</code>:</p>
      <ul>
        <li><b>Chặng 1 [<code>A(0,0) → M(2,2)</code>]:</b> Cần 2 Đông + 2 Bắc (4 bước) ⇒ Có <span class="m-inline">${binom(4,2)} = ${frac('4 × 3','2')} = 6</span> cách.</li>
        <li><b>Chặng 2 [<code>M(2,2) → B(6,4)</code> tránh <code>Y(4,3)</code>]:</b> Tổng đường từ <code>(2,2) → (6,4)</code> (4 Đông, 2 Bắc = 6 bước) là <span class="m-inline">${binom(6,2)} = 15</span> cách. Số đường vi phạm đi qua <code>Y(4,3)</code> là <span class="m-inline">[M→Y] × [Y→B] = ${binom(3,1)} × ${binom(3,1)} = 3 × 3 = 9</span> cách ⇒ Còn <span class="m-inline">15 − 9 = 6</span> cách hợp lệ.</li>
      </ul>
      <p><b>Bước 2 (Quy tắc nhân 2 chặng):</b> Tổng số lộ trình thỏa mãn là <span class="m-inline">6 × 6 = <b>36 lộ trình</b></span>.</p>
    `
  });

  patch('202-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Đếm Đóng góp của Từng Ô Vuông Đơn Vị — Linearity of Counting):</b><br/>
      Thay vì cộng diện tích theo từng đường đi, hãy xét từng ô vuông đơn vị <code>c</code> trong <code>25</code> ô của lưới <code>5 × 5</code> (gồm 10 cặp ô đối xứng qua trục đứng nối đỉnh dưới – đỉnh trên, và <b>5 ô nằm ngay trên trục đối xứng</b> tự đối xứng với chính nó <span class="m-inline">c' = c</span>):<br/>
      Với mỗi đường đi <code>P</code> và ảnh lật gương trái–phải <span class="m-inline">P'</span> (đổi mọi bước Đông-Bắc ↔ Tây-Bắc): ô <code>c</code> nằm ở bên phải của <code>P</code> <b>khi và chỉ khi</b> ô đối xứng <span class="m-inline">c'</span> nằm ở bên trái của <span class="m-inline">P'</span> (tức <span class="m-inline">c'</span> KHÔNG nằm ở bên phải của <span class="m-inline">P'</span>)! Kể cả với 5 ô trên trục (<span class="m-inline">c' = c</span>), đúng một trong hai đường <code>P</code> hoặc <span class="m-inline">P'</span> đi vòng qua bên trái nó để đưa nó về bên phải! Vậy mỗi ô đơn vị nằm bên phải của đúng một nửa tổng số đường đi (<span class="m-inline">252 / 2 = 126</span> đường) ⇒ Tổng diện tích = <span class="m-inline">25 ô × 126 = <b>3150</b></span>!</p>
    `,
    altMethodAndTrapHtml: `
      <div class="trap-title">⚠ Bẫy phân tích nhầm đường "tự đối xứng" trên lưới 5 × 5!</div>
      Một số học sinh lo lắng: <i>"Lỡ có đường đi tự đối xứng <span class="m-inline">P' = P</span> không ghép cặp được thì sao?"</i> Hãy kiểm tra thật chặt chẽ:<br/>
      • Trên lưới ô vuông đơn vị <code>5 × 5</code>, mọi đường đi dọc cạnh lưới đều bao quanh một số nguyên ô vuông nên diện tích <span class="m-inline">R(P)</span> <b>luôn là số nguyên</b> từ <code>0</code> đến <code>25</code> (không bao giờ có đường nào diện tích lẻ <code>12.5</code>!).<br/>
      • Hơn nữa, phép lật gương trái–phải đổi ngay bước đi đầu tiên (Đông-Bắc ↔ Tây-Bắc) nên <span class="m-inline">P' ≠ P</span> với <b>mọi</b> đường đi (252 đường chia khít 100% thành <code>126</code> cặp rời nhau, tổng mỗi cặp bằng <code>25</code>)! <i>(Ngay cả ở bài mở rộng lưới chẵn <code>2k × 2k</code> khi xét đối xứng tâm có đường tự đối xứng, công thức nhân đôi tổng <span class="m-inline">2S = ∑[R(P) + R(P')] = N × S<sub>lưới</sub></span> vẫn đúng tuyệt đối không cần tách trường hợp!)</i>
    `
  });

  patch('202-4', {
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập bảng Quy hoạch động tam giác dưới <span class="m-inline">y ≤ x</span>):</b> Tại mọi nút nằm phía trên đường chéo chính (<code>y &gt; x</code>), ta khóa cứng số đường đi bằng <code>0</code>. Tại các nút hợp lệ (<code>0 ≤ y ≤ x ≤ 5</code>), áp dụng quy tắc cộng nút Trái + nút Dưới <span class="m-inline">dp[x][y] = dp[x − 1][y] + dp[x][y − 1]</span>:</p>
      <ul>
        <li><code>y = 0</code> (cạnh đáy): <code>[1, 1, 1, 1, 1, 1]</code> (tại <code>x = 0..5</code>).</li>
        <li><code>y = 1</code> (từ <code>x = 1..5</code>): <code>[1, 2, 3, 4, 5]</code>.</li>
        <li><code>y = 2</code> (từ <code>x = 2..5</code>): <code>[2, 5, 9, 14]</code>.</li>
        <li><code>y = 3</code> (từ <code>x = 3..5</code>): <code>[5, 14, 28]</code>.</li>
        <li><code>y = 4</code> (từ <code>x = 4..5</code>): <code>[14, 42]</code> → Lên đích <code>y = 5, x = 5</code>: <span class="m-inline">dp[5][5] = 0 + 42 = <b>42 lộ trình</b></span>!</li>
      </ul>
      <p><i>(Nhìn dọc theo đường chéo chính <code>dp[k][k]</code> chính là dãy <b>Số Catalan</b> nổi tiếng trong Toán – Tin: <code>1, 1, 2, 5, 14, 42, ...</code>!).</i></p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Nguyên lý Đối xứng Gương André — Chứng minh Song ánh 2 chiều cho Công thức Catalan):</b><br/>
      • Tổng số đường đi ngắn nhất từ <code>(0,0)</code> tới <code>(5,5)</code> không ràng buộc là <span class="m-inline">${binom(10, 5)} = 252</span> đường.<br/>
      • Một đường đi là <i>vi phạm</i> khi và chỉ khi nó vượt lên trên <code>y = x</code>, tức chạm vào đường thẳng <span class="m-inline">d: y = x + 1</span> ít nhất một lần. Gọi <code>M</code> là <b>điểm chạm ĐẦU TIÊN</b> của đường vi phạm với đường thẳng <code>y = x + 1</code>. Giữ nguyên đoạn từ <code>(0,0) → M</code> và <b>lấy đối xứng gương toàn bộ đoạn sau từ <code>M → (5,5)</code> qua đường thẳng <code>y = x + 1</code></b> (đổi mỗi bước Đông ↔ Bắc sau <code>M</code>): ảnh của đích <code>(5,5)</code> qua <code>y = x + 1</code> biến thành điểm cố định <b><code>B'(4, 6)</code></b>!<br/>
      • <i>Chiều ngược lại (Khép kín song ánh 1–1):</i> Mọi đường đi từ <code>(0,0)</code> (có <code>y − x = 0 &lt; 1</code>) tới <code>(4,6)</code> (có <code>y − x = 2 &gt; 1</code>) mỗi bước chỉ thay đổi <code>y − x</code> thêm <code>±1</code> nên bắt buộc phải cắt vạch <code>y − x = 1</code> tại điểm đầu tiên <code>M</code>; lật gương lại sau <code>M</code> trả về duy nhất 1 đường vi phạm tới <code>(5,5)</code>! Vậy số đường vi phạm bằng đúng <span class="m-inline">${binom(10, 4)} = 210</span> ⇒ Số đường hợp lệ là <span class="m-inline">252 − 210 = <b>42 lộ trình</b></span> (<span class="m-inline">= ${frac('1','5 + 1')}${binom(10, 5)}</span>)!</p>
    `
  });

  // 203-1..4: Bản chất "Lượng thiếu = Lượng thừa", TÁCH SẠCH CÁCH 1 / CÁCH 2 Ở 203-2, đồng bộ đơn vị 203-4
  patch('203-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Động cơ đại số của Quy tắc Đòn bẩy ("Lượng chất tan thiếu = Lượng chất tan thừa"):</b> Để hỗn hợp đạt đúng <code>25%</code> (nồng độ khối lượng chất tan trên thể tích dung dịch), mỗi mi-li-lít dung dịch A (<code>15%</code>) đang <b>thiếu</b> <span class="m-inline">25 − 15 = 10</span> phần chất tan, còn mỗi mi-li-lít dung dịch B (<code>40%</code>) đang <b>dư thừa</b> <span class="m-inline">40 − 25 = 15</span> phần chất tan!</p>
          <p>Muốn bù khít phần thiếu của <code>300 ml</code> bình A bằng phần thừa của <span class="m-inline">V<sub>B</sub> (ml)</span> bình B, ta đặt điểm tựa tại <code>25%</code> và cân bằng hai vế:</p>
          <div class="math-block">300 × (25 − 15) = V<sub>B</sub> × (40 − 25) &nbsp;⇔&nbsp; 300 × 10 = 15 × V<sub>B</sub> &nbsp;⇔&nbsp; V<sub>B</sub> = ${frac('3000','15')} = <b>200 ml</b></div>
        `
      }
    }
  });

  patch('203-2', {
    solutionHtml: `
      <p><b>Bước 1 (Tỉ lệ thời gian hai lượt lên đèo và xuống đèo):</b> Gọi chiều dài con đèo là <code>S (km, S &gt; 0)</code>. Thời gian đi lên đèo là <span class="m-inline">t₁ = ${frac('S','15')}</span> và thời gian xuống đèo là <span class="m-inline">t₂ = ${frac('S','30')}</span> ⇒ Xe tốn <b>gấp đôi thời gian</b> ở vận tốc chậm <code>15 km/h</code> so với vận tốc nhanh <code>30 km/h</code> (<span class="m-inline">t₁ : t₂ = 2 : 1</span>).</p>
      <p><b>Bước 2 (Cân bằng Đòn bẩy theo trọng số Thời gian):</b> Vì <span class="m-inline">v<sub>tb</sub> = ${frac('t₁·15 + t₂·30','t₁ + t₂')}</span> là trung bình có trọng số theo <b>thời gian</b>, ta đặt quả nặng <code>2</code> tại mốc <code>15 km/h</code> và quả nặng <code>1</code> tại mốc <code>30 km/h</code>. Điểm tựa <span class="m-inline">v<sub>tb</sub></span> chia khoảng cách <span class="m-inline">30 − 15 = 15</span> theo tỉ lệ nghịch <code>1 : 2</code> tính từ mốc 15 (tức chiếm <span class="m-inline">${frac('1','1 + 2')} = ${frac('1','3')}</span> đoạn):</p>
      <div class="math-block">v<sub>tb</sub> = 15 + ${frac('1','1 + 2')} × (30 − 15) = 15 + 5 = <b>20 km/h</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Chuẩn hóa Quãng đường đẹp <code>S = 30 km</code> &amp; Công thức Trung bình Điều hòa):</b><br/>
      • <b>Chọn <code>S = BCNN(15, 30) = 30 km</code>:</b> Lượt lên mất <code>30 ÷ 15 = 2 giờ</code>; lượt xuống mất <code>30 ÷ 30 = 1 giờ</code>. Tổng quãng đường cả đi lẫn về là <code>30 + 30 = 60 km</code> trong tổng thời gian <code>2 + 1 = 3 giờ</code> ⇒ <span class="m-inline">v<sub>tb</sub> = 60 ÷ 3 = <b>20 km/h</b></span>.<br/>
      • <b>Tổng quát với mọi <code>S &gt; 0</code>:</b> <span class="m-inline">v<sub>tb</sub> = ${frac('2S','S/v₁ + S/v₂')} = ${frac('2v₁v₂','v₁ + v₂')} = ${frac('2 × 15 × 30','15 + 30')} = <b>20 km/h</b></span>. <i>(Chứng minh sơ cấp vì sao vận tốc khứ hồi luôn nhỏ hơn trung bình cộng khi <span class="m-inline">v₁ ≠ v₂</span>: hiệu <span class="m-inline">${frac('v₁ + v₂','2')} − ${frac('2v₁v₂','v₁ + v₂')} = ${frac('(v₁ − v₂)²','2(v₁ + v₂)')} &gt; 0</span> luôn dương!)</i></p>
    `
  });

  patch('203-3', {
    solutionHtml: `
      <p><b>Bước 1 (Bản chất "Tổng điểm thiếu = Tổng điểm thừa" quanh mốc trung bình chung <code>21.0</code>):</b> So với mức điểm trung bình chung <code>21.0</code> của toàn CLB:<br/>
      • Mỗi bạn Phòng A (trung bình <code>19.0</code>) đang thiếu <span class="m-inline">21 − 19 = 2</span> điểm ⇒ Cả <code>18</code> bạn Phòng A thiếu tổng cộng <span class="m-inline">18 × 2 = 36</span> điểm.<br/>
      • Mỗi bạn Phòng B (trung bình <code>24.0</code>) đang dư <span class="m-inline">24 − 21 = 3</span> điểm.</p>
      <p><b>Bước 2 (Cân bằng Đòn bẩy Archimedes):</b> Tổng điểm dư của <span class="m-inline">n<sub>B</sub></span> học sinh Phòng B phải bù khít tổng điểm thiếu <code>36</code> điểm của Phòng A:</p>
      <div class="math-block">n<sub>B</sub> × 3 = 18 × 2 = 36 &nbsp;⇒&nbsp; n<sub>B</sub> = ${frac('36','3')} = <b>12 học sinh</b></div>
    `
  });

  patch('203-4', {
    hints: [
      'Cẩn thận ở Thao tác 1: Khi múc bỏ <code>100 ml</code> từ bình dung dịch đều <code>20%</code>, nồng độ của <code>300 ml</code> còn lại trong bình có thay đổi không? Hoàn toàn KHÔNG — nó vẫn là <b><code>20%</code></b> (chứa <code>300 × 20% = 60 g</code> muối, tính theo nồng độ khối lượng/thể tích <code>g/100 ml</code>)!',
      'Khi rót bù <code>100 ml</code> nước tinh khiết (<code>0%</code> muối) vào <code>300 ml</code> dung dịch <code>20%</code>, bình đầy lại <code>400 ml</code> với tổng lượng muối vẫn là <code>60 g</code> (tức nồng độ sau Thao tác 1 là <code>60 / 400 = 15%</code>).',
      'Sang Thao tác 2: Múc bỏ tiếp <code>100 ml</code> (lại còn <code>300 ml</code> dung dịch <code>15%</code>, chứa <code>45 g</code> muối), rồi rót bù <code>100 ml</code> dung dịch muối đặc <code>35%</code> (thêm <code>35 g</code> muối). Cộng tổng lượng muối chia cho <code>400 ml</code>!'
    ]
  });

  // 204-1..4: Loại trừ đường bò >= 3 mặt ở 204-1, chứng minh quấn đều ở 204-2, SỬA TRIỆT ĐỂ CHỨNG MINH ĐỒ THỊ TIẾP XÚC 204-3, và giải thích BĐT Tam giác 204-4!
  patch('204-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chứng minh chặt chẽ vì sao đường ngắn nhất chỉ đi qua ĐÚNG 2 mặt hộp!):</b> Hình hộp chữ nhật có <code>6</code> mặt, chia làm <code>3</code> mặt chứa đỉnh xuất phát <code>A</code> (Trước, Trái, Đáy) và <code>3</code> mặt chứa đỉnh đối diện <code>B</code> (Sau, Phải, Nắp). Ngay khi con kiến bò từ mặt đầu tiên (chứa <code>A</code>) vượt qua một cạnh chung sang mặt thứ hai (không chứa <code>A</code>), thì <b>mặt thứ hai đó chắc chắn đã chứa sẵn đỉnh <code>B</code></b>! Trên mặt phẳng thứ hai, đi thẳng trực tiếp tới <code>B</code> luôn ngắn hơn đi vòng sang mặt thứ ba (theo bất đẳng thức tam giác). Hơn nữa, hai mặt chữ nhật kề nhau mở phẳng tạo thành một hình chữ nhật lớn lồi nên đoạn thẳng nối <code>AB</code> luôn cắt phần trong của cạnh bản lề chung.</p>
          <p><b>Bước 2 (So sánh đủ cả 3 phương án ghép cặp 2 mặt kề):</b> Với ba kích thước <code>a = 12, b = 5, c = 4</code>, trải phẳng 2 mặt cho tam giác vuông có hai cạnh góc vuông là một kích thước giữ nguyên và tổng hai kích thước kia:</p>
          <ul>
            <li><b>Phương án 1</b> (Giữ <code>12</code>, gộp <code>5 + 4 = 9</code>): <span class="m-inline">d₁ = √(12² + (5 + 4)²) = √(144 + 81) = √225 = <b>15 cm</b></span>.</li>
            <li><b>Phương án 2</b> (Giữ <code>5</code>, gộp <code>12 + 4 = 16</code>): <span class="m-inline">d₂ = √(16² + 5²) = √281 ≈ 16.76 cm</span>.</li>
            <li><b>Phương án 3</b> (Giữ <code>4</code>, gộp <code>12 + 5 = 17</code>): <span class="m-inline">d₃ = √(17² + 4²) = √305 ≈ 17.46 cm</span>.</li>
          </ul>
          <p>Vậy quãng đường bò ngắn nhất trên mặt hộp là <b>15 cm</b>.</p>
        `
      }
    }
  });

  patch('204-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Trải phẳng một tấm lớn <code>24 m × 7 m</code> &amp; Chứng minh dây ngắn nhất tự khắc phải quấn đều!):</b><br/>
      • Ghép liền 2 chu vi mặt trụ thành một hình chữ nhật trải phẳng rộng <span class="m-inline">2 × 12 = 24 m</span> và cao <code>7 m</code>. Giả sử hết vòng quấn thứ nhất dây leo tới độ cao bất kỳ <code>h</code> (đi từ <code>(0,0) → (12, h)</code>) rồi vòng thứ hai leo nốt từ <code>(12, h) → (24, 7)</code>.<br/>
      • Theo <b>Bất đẳng thức Tam giác</b> cho 3 điểm <code>O(0,0), P(12, h), Q(24, 7)</code>: tổng độ dài dây <span class="m-inline">OP + PQ = √(12² + h²) + √(12² + (7 − h)²) ≥ OQ = √(24² + 7²) = √(576 + 49) = √625 = <b>25 m</b></span>! Dấu <code>"="</code> xảy ra khi và chỉ khi <code>P</code> nằm thẳng hàng trên đoạn <code>OQ</code>, tức <code>h = 3.5 m</code> (chứng tỏ dây ngắn nhất bắt buộc phải quấn đều mỗi vòng <code>3.5 m</code>!).</p>
    `
  });

  patch('204-3', {
    thinkingHtml: `
      <ol>
        <li><b>Tránh bẫy ngộ nhận "Mặt đậm bắt buộc phải áp vào mặt đậm"!</b> Đề bài chỉ yêu cầu không còn mặt tô đậm nào lộ ra ngoài, nghĩa là một mặt tô đậm hoàn toàn <i>được phép dán áp vào một mặt gỗ trơn</i> của khối bên cạnh để che khuất đi! Vậy làm sao chứng minh chặt chẽ <code>N ≤ 3</code> không thể thành công?</li>
        <li><b>Chứng minh bất khả thi bằng Đếm Cặp Mặt Tiếp Xúc (Đồ thị Lưới 3D <span class="m-inline">ℤ³</span>):</b> Mỗi khối có <code>2</code> mặt đậm nên <code>N</code> khối có tổng cộng <b><code>2N</code> mặt đậm</b> cần được che kín. Mà mỗi cặp mặt dán khít nhau giữa hai khối chỉ che khuất được tối đa <b><code>2</code> mặt</b> của cả hệ thống (1 mặt của khối này + 1 mặt của khối kia)! Vậy đồ thị tiếp xúc giữa <code>N</code> khối bắt buộc phải có <b>ít nhất <code>N</code> cặp mặt chạm nhau (<code>≥ N</code> cạnh)</b> ⇒ Phải tạo thành ít nhất một <b>chu trình khép kín</b> (trên lưới vuông 3D chu trình ngắn nhất phải có <b>4 khối</b>)!</li>
      </ol>
    `,
    hints: [
      'Với <code>N</code> khối lập phương, có tổng cộng <code>2N</code> mặt tô đậm cần được che khuất (mặt đậm có thể che bằng cách dán áp vào mặt đậm khác HOẶC dán áp vào mặt trơn của khối bên cạnh!).',
      'Nhận xét quyết định: Cứ mỗi <b>1 vị trí dán mặt-áp-mặt</b> giữa hai khối lập phương thì che khuất được tối đa bao nhiêu mặt của hệ thống? Chỉ tối đa <b><code>2</code> mặt</b>! Vậy để che hết <code>2N</code> mặt đậm thì giữa <code>N</code> khối phải có ít nhất <b><code>N</code> cặp mặt tiếp xúc</b>!',
      'Với <code>N = 1, 2, 3</code> khối đặt trên lưới vuông 3D (không thể có 3 khối lập phương đôi một chung mặt thành tam giác!), số cặp mặt tiếp xúc tối đa chỉ là <code>N − 1</code> (che tối đa <code>2N − 2 &lt; 2N</code> mặt, luôn lộ ít nhất 2 mặt đậm!). Kiểm tra ngay cụm vuông <code>2 × 2 × 1</code> gồm <b>4 khối</b> có đúng 4 cặp mặt tiếp xúc!'
    ],
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh chặt chẽ <code>N ≥ 4</code> — Không giả định ngầm "đậm phải dán với đậm"!):</b><br/>
      Gọi <code>N</code> là số khối lập phương sử dụng. Hệ thống có tất cả <span class="m-inline">2N</span> mặt tô đậm cần được giấu vào các mặt tiếp xúc nội bộ. Vì mỗi cặp mặt tiếp xúc giữa hai khối kề nhau chỉ che đi đúng <code>2</code> mặt của toàn hệ (dù là đậm–đậm hay đậm–trơn), nên để che hết <span class="m-inline">2N</span> mặt đậm, số cặp mặt tiếp xúc <code>E</code> giữa <code>N</code> khối bắt buộc thỏa mãn:</p>
      <div class="math-block">2E ≥ 2N &nbsp;⇔&nbsp; E ≥ N</div>
      <p>Xem mỗi khối lập phương là một đỉnh và mỗi cặp mặt tiếp xúc là một cạnh: đồ thị trên lưới vuông <span class="m-inline">ℤ³</span> không thể có tam giác 3 đỉnh đôi một kề mặt (vì mỗi bước sang khối kề mặt đều làm tổng tọa độ tâm <code>x + y + z</code> đổi tính chẵn lẻ!). Do đó với <span class="m-inline">N ∈ {1, 2, 3}</span>, đồ thị không có chu trình nên chỉ có tối đa <span class="m-inline">E ≤ N − 1</span> cặp tiếp xúc, che được nhiều nhất <span class="m-inline">2(N − 1) = 2N − 2</span> mặt ⇒ <b>Luôn bị lộ ít nhất 2 mặt tô đậm ra ngoài!</b> Suy ra <span class="m-inline">N ≥ 4</span>.</p>
      <p><b>Bước 2 (Chỉ ra cấu hình <code>N = 4</code> thỏa mãn):</b> Xếp 4 khối lập phương thành cụm vuông phẳng <code>2 × 2 × 1</code> (có đúng <code>E = 4</code> cặp mặt tiếp xúc nội bộ), xoay sao cho cạnh chung giữa 2 mặt tô đậm của cả 4 khối cùng tụ vào trục đứng chính giữa khối <code>2 × 2 × 1</code>. Khi đó cả <code>8</code> mặt tô đậm áp khít vào nhau ở 4 vách trong, toàn bộ mặt ngoài 100% là gỗ trơn! Đáp số: <b>4 khối</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích trực tiếp các hình khối Polycube cỡ <code>N = 1, 2, 3</code> cho Học sinh Lớp 7):</b><br/>
      • <b><code>N = 1</code>:</b> Có 0 mặt dán → lộ cả 2 mặt đậm.<br/>
      • <b><code>N = 2</code> (thanh <code>1 × 1 × 2</code>):</b> Chỉ có duy nhất <code>1</code> cặp mặt dán (che tối đa 2 mặt), trong khi 2 khối có <code>4</code> mặt đậm → lộ ít nhất <code>4 − 2 = 2</code> mặt đậm.<br/>
      • <b><code>N = 3</code>:</b> Ba khối lập phương dán mặt-áp-mặt chỉ có đúng 2 hình dáng: <i>thanh thẳng <code>1 × 1 × 3</code></i> hoặc <i>chữ L gồm 3 khối</i>. Cả hai hình dáng đều chỉ có đúng <b><code>2</code> mối dán mặt</b> (che đi <code>2 × 2 = 4</code> mặt bất kỳ), trong khi 3 khối có tổng cộng <b><code>3 × 2 = 6</code> mặt tô đậm</b> ⇒ Dù xoay khéo đến đâu cũng luôn còn ít nhất <span class="m-inline">6 − 4 = 2</span> mặt tô đậm bị phơi ra ngoài!<br/>
      • <b><code>N = 4</code>:</b> Khép chữ L bằng khối thứ 4 thành ô vuông <code>2 × 2 × 1</code> sinh ra liền một lúc <code>2</code> mối dán mới (nâng lên <code>4</code> mối dán = che đủ <code>8</code> mặt đậm) ⇒ Nhỏ nhất là <b>4 khối</b>!</p>
    `
  });

  patch('204-4', {
    solutionHtml: `
      <p><b>Bước 1 (Xét đủ các hướng bò vòng quanh cột <code>16 × 8 × 7 dm</code>):</b> Đỉnh xuất phát <code>A</code> (dưới-trước-trái) và đỉnh đối diện chéo <code>B</code> (trên-sau-phải) đều chạm cả sàn và trần nên con kiến chỉ được bò trên <b>4 mặt tường đứng</b> (bị cấm bò lên trần và dưới sàn). Có 2 lộ trình ngắn nhất đối xứng qua 2 mặt đứng:<br/>
      • Qua Mặt Trước (<code>16 dm</code>) rồi Mặt Phải (<code>8 dm</code>) → Trải phẳng thành hình chữ nhật ngang <span class="m-inline">16 + 8 = 24 dm</span>, cao <code>7 dm</code>.<br/>
      • Qua Mặt Trái (<code>8 dm</code>) rồi Mặt Sau (<code>16 dm</code>) → Cũng trải phẳng thành hình chữ nhật ngang <span class="m-inline">8 + 16 = 24 dm</span>, cao <code>7 dm</code>. <i>(Mọi đường bò vòng ngược qua 3–4 mặt tường có chiều ngang trải phẳng ≥ 32 dm &gt; 24 dm nên dài hơn hẳn).</i></p>
      <p><b>Bước 2 (Tính đường chéo trên bản trải phẳng 2D):</b></p>
      <div class="math-block">d<sub>min</sub> = √((16 + 8)² + 7²) = √(24² + 7²) = √(576 + 49) = √625 = <b>25 dm</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đặt biến độ cao điểm vượt cạnh <code>z</code> &amp; Bất đẳng thức Tam giác phẳng):</b><br/>
      Giả sử con kiến bò trên Mặt Trước từ <code>A(0, 0)</code> tới điểm <code>P(16, z)</code> trên cạnh đứng phía trước-phải (ở độ cao <code>0 ≤ z ≤ 7</code>), rồi bò tiếp trên Mặt Phải tới <code>B</code> (tương ứng tọa độ <code>(24, 7)</code> trên mặt phẳng trải ra). Tổng quãng đường bò là:<br/>
      <span class="m-inline">L(z) = AP + PB = √(16² + z²) + √(8² + (7 − z)²)</span>.<br/>
      Theo <b>Bất đẳng thức Tam giác</b> trên mặt phẳng 2D, luôn có <span class="m-inline">AP + PB ≥ AB = √((16 + 8)² + 7²) = <b>25 dm</b></span>! Dấu bằng đạt được khi <code>P</code> nằm thẳng hàng trên đoạn <code>AB</code>, tức <span class="m-inline">${frac('z','16')} = ${frac('7','24')} ⇒ z = ${frac('14','3')} dm ∈ [0, 7]</span> (hợp lệ 100%!).</p>
    `
  });

  // 205-1..4: Chứng minh hình học đối xứng gương thẳng hàng 180° + khóa ƯCLN = 1 không chạm góc sớm
  patch('205-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chứng minh Hình học vì sao đối xứng gương biến đường gấp khúc thành đường thẳng!):</b> Theo định luật phản xạ ánh sáng, góc phản xạ bằng góc tới (<span class="m-inline">α' = α</span>). Khi ta lật đối xứng căn phòng (và tia phản xạ) qua bức tường gương, góc tạo bởi tia ảnh với bức tường cũng bằng <span class="m-inline">α' = α</span> — bằng đúng góc của tia tới ở phía bên kia bức tường! Hai tia tạo với đường thẳng gương hai góc đối đỉnh bằng nhau nên <b>nối thẳng hàng tuyệt đối (<code>180°</code>)</b> và có độ dài không đổi!</p>
          <p><b>Bước 2 (Tìm góc phòng ảo đầu tiên bằng BCNN):</b> Tia laser bắn góc <code>45°</code> từ <code>A(0,0)</code> trên mặt phẳng nhân bản đi dọc đường thẳng <code>y = x</code>. Nó chạm một góc phòng lần đầu tiên tại <code>(L, L)</code> khi <code>L</code> là số nguyên dương nhỏ nhất chia hết cho cả chiều dài <code>6 m</code> và chiều rộng <code>4 m</code>:</p>
          <div class="math-block">L = BCNN(6, 4) = 12 m &nbsp;⇒&nbsp; m = ${frac('12','6')} = 2 phòng ngang, &nbsp; n = ${frac('12','4')} = 3 phòng dọc</div>
          <p><b>Bước 3 (Đếm số vách gương bị cắt):</b> Vì <code>L = 12</code> là bội chung nhỏ nhất, trên đoạn <code>0 &lt; x &lt; 12</code> tia cắt <code>2 − 1 = 1</code> vách gương dọc (tại <code>x = 6</code>) và <code>3 − 1 = 2</code> vách gương ngang (tại <code>y = 4, 8</code>, hoàn toàn rời với <code>x = 6</code>!) ⇒ Tổng cộng có <span class="m-inline">1 + 2 = <b>3 lần phản xạ</b></span>.</p>
        `
      }
    }
  });

  patch('205-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Rút gọn tỉ số tối giản &amp; Dẫn xuất công thức <span class="m-inline">p' + q' − 2</span>):</b><br/>
      Chia cả chiều dài và chiều rộng phòng <code>15 × 9</code> cho <span class="m-inline">d = ƯCLN(15, 9) = 3</span> (tương đương đổi đơn vị đo sang ô lớn <code>3 m</code>), căn phòng trở thành <span class="m-inline">p' × q' = 5 × 3</span> với <span class="m-inline">ƯCLN(5, 3) = 1</span>.<br/>
      Vì <span class="m-inline">ƯCLN(p', q') = 1</span> nên <span class="m-inline">BCNN(p', q') = p' · q'</span>, do đó tia <code>45°</code> đi qua đúng <span class="m-inline">m = q' = 3</span> phòng ngang (cắt <span class="m-inline">q' − 1 = 2</span> gương dọc) và <span class="m-inline">n = p' = 5</span> phòng dọc (cắt <span class="m-inline">p' − 1 = 4</span> gương ngang), không bao giờ đi qua giao điểm hai gương trước đích! Tổng số lần phản xạ là <span class="m-inline">(p' − 1) + (q' − 1) = p' + q' − 2 = 5 + 3 − 2 = <b>6 lần</b></span>!</p>
    `
  });

  patch('205-3', {
    solutionHtml: `
      <p><b>Bước 1 (Trải phẳng không gian gương với tia góc bất kỳ):</b> Trong lưới các phòng gương nhân bản <code>12 m × 10 m</code>, tia laser xuất phát từ <code>(0,0)</code> qua <code>(3,2)</code> đi dọc theo nửa đường thẳng <span class="m-inline">y = ${frac('2','3')}x</span> (<code>x &gt; 0</code>). Mọi góc phòng ảo đều có tọa độ <span class="m-inline">(12m, 10n)</span> với <span class="m-inline">m, n ∈ ℤ⁺</span>.</p>
      <p><b>Bước 2 (Dùng tính nguyên tố cùng nhau tìm góc chạm ĐẦU TIÊN):</b> Tia đi qua góc <code>(12m, 10n)</code> khi và chỉ khi:</p>
      <div class="math-block">10n = ${frac('2','3')} · 12m &nbsp;⇔&nbsp; 10n = 8m &nbsp;⇔&nbsp; 5n = 4m</div>
      <p>Vì <b><code>ƯCLN(4, 5) = 1</code></b> nên từ <span class="m-inline">5n = 4m</span> bắt buộc <span class="m-inline">m ⋮ 5</span> ⇒ Nghiệm nguyên dương nhỏ nhất là <b><code>m = 5, n = 4</code></b> (tại điểm đích <code>(60, 40)</code>). Chính nhờ tính nhỏ nhất của <code>(5, 4)</code>, trước khi tới <code>(60, 40)</code> tia không chạm bất kỳ góc phòng nào khác (nên <code>4</code> lần cắt gương dọc <span class="m-inline">x = 12, 24, 36, 48</span> và <code>3</code> lần cắt gương ngang <span class="m-inline">y = 10, 20, 30</span> xảy ra tại các thời điểm hoàn toàn phân biệt!). Tổng số lần phản xạ là <span class="m-inline">(5 − 1) + (4 − 1) = <b>7 lần</b></span>.</p>
    `
  });

  patch('205-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tìm góc phòng ảo đầu tiên trên lưới nhân bản <code>8 m × 9 m</code>):</b> Tia laser đi từ <code>O(0,0)</code> qua <code>(4,3)</code> có phương trình <span class="m-inline">y = ${frac('3','4')}x</span>. Tia gặp góc phòng ảo <span class="m-inline">(8m, 9n)</span> (<code>m, n ∈ ℤ⁺</code>) khi:</p>
      <div class="math-block">9n = ${frac('3','4')} · 8m &nbsp;⇔&nbsp; 9n = 6m &nbsp;⇔&nbsp; 3n = 2m</div>
      <p>Vì <b><code>ƯCLN(2, 3) = 1</code></b> nên <span class="m-inline">m ⋮ 3</span>, suy ra nghiệm nguyên dương nhỏ nhất là <b><code>m = 3, n = 2</code></b> — bảo đảm <code>B'(24, 18)</code> là góc phòng đầu tiên tia chạm tới mà không bị cảm biến nào bắt dừng sớm hơn!</p>
      <p><b>Bước 2 (Bảo toàn độ dài — Tính thẳng cạnh huyền Pythagore):</b> Mỗi phép đối xứng gương bảo toàn 100% độ dài đoạn thẳng, nên tổng quãng đường gấp khúc của tia laser bằng đúng đoạn thẳng <code>OB'</code> từ <code>(0,0)</code> tới <code>(24, 18)</code>:</p>
      <div class="math-block">L = √(24² + 18²) = 6 · √(4² + 3²) = 6 × 5 = <b>30 m</b></div>
    `
  });

  // 206-1..3: Đồng bộ góc dưới-trái + phân biệt rõ điều kiện cần/đủ (đúng 4 ô lát được!) ở 206-2, chứng minh sơ cấp (r+c)² >= 108 ở 206-3
  patch('206-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Tô màu bàn cờ <code>8 × 8</code> xen kẽ Đen – Trắng như bàn cờ vua (32 ô Trắng, 32 ô Đen; hai ô cùng màu khi và chỉ khi tổng chỉ số hàng + cột của chúng cùng tính chẵn lẻ).</p>
          <p>Dù ta cắt bỏ cặp góc đối diện <code>(0,0) &amp; (7,7)</code> (tổng tọa độ <code>0</code> và <code>14</code> cùng chẵn) hay cặp góc đối diện <code>(0,7) &amp; (7,0)</code> (tổng tọa độ <code>7</code> và <code>7</code> cùng lẻ), thì <b>hai ô ở hai góc đối diện luôn luôn CÙNG MÀU</b>! Do đó <code>62</code> ô còn lại luôn bị lệch thành <b><code>32</code> ô màu này và <code>30</code> ô màu kia</b>.</p>
          <p>Trong khi đó, mỗi quân domino <code>1 × 2</code> đặt ngang hay dọc đều phủ đúng <b>1 ô Trắng và 1 ô Đen</b>, nên <code>31</code> quân domino bắt buộc phải phủ <code>31</code> Trắng và <code>31</code> Đen (<code>31 ≠ 30</code>) ⇒ <b>Tuyệt đối không thể lát kín!</b></p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Định lý Gomory (1973):</b> Trên bàn cờ chẵn <code>8 × 8</code> luôn vẽ được một <b>chu trình khép kín (Vòng Hamilton)</b> dài <code>64</code> ô đi qua mỗi ô đúng 1 lần theo thứ tự Trắng – Đen xen kẽ luân phiên.</p>
          <p>Nếu ta cắt bỏ <b>1 ô Trắng và 1 ô Đen bất kỳ</b>: chu trình 64 ô bị cắt thành hai chuỗi liên tiếp (hoặc 1 chuỗi 62 ô nếu hai ô bị cắt nằm sát nhau trên chu trình). Vì hai đầu bị cắt khác màu nhau nên mỗi chuỗi còn lại đều bắt đầu bằng một màu và kết thúc bằng màu kia ⇒ <b>luôn có độ dài CHẴN</b>, do đó chỉ việc xếp các quân domino nối đuôi dọc theo từng chuỗi là <b>100% lát kín được</b>!</p>
        `
      }
    }
  });

  patch('206-2', {
    hints: [
      'Tổng số ô còn lại là <code>64 − 1 = 63</code> ô (chia hết cho 3!). Nhưng chia hết cho 3 mới chỉ là điều kiện sơ bộ! Hãy tô bàn cờ bằng <b>3 màu chu kỳ <code>(hàng + cột) mod 3</code></b> xuất phát từ ô góc dưới-trái <code>(0, 0)</code> mang Màu 0!',
      'Dù đặt ngang hay đặt dọc, mỗi viên gạch thẳng <code>3 × 1</code> luôn phủ lên 3 ô có tổng tọa độ liên tiếp nên <b>luôn đè lên đúng 1 ô Màu 0, 1 ô Màu 1 và 1 ô Màu 2</b>! Vậy 21 viên gạch bắt buộc phải phủ đúng <code>21</code> ô mỗi màu.',
      'Đếm số lượng từng màu trên cả bàn cờ gốc <code>8 × 8</code>: có <code>21</code> ô Màu 0, <b><code>22</code> ô Màu 1</b> và <code>21</code> ô Màu 2! Khi khoét mất góc <code>(0, 0)</code> (vốn là Màu 0!), bảng còn lại <code>(20, 22, 21)</code> bị lệch hẳn khỏi <code>(21, 21, 21)</code>!'
    ],
    altMethodAndTrapHtml: `
      <div class="trap-title">⚠ Phân biệt sâu Điều kiện CẦN và Điều kiện ĐỦ: Chỉ có đúng 4 ô trên cả bàn cờ 8×8 cho phép lát kín!</div>
      • Tô màu chéo <code>(r + c) mod 3</code> (tính <code>r, c ∈ 0..7</code>) có phân bố <code>(21, 22, 21)</code> nên muốn cân bằng thành <code>(21, 21, 21)</code> thì ô bị cắt <b>bắt buộc phải thuộc nhóm 22 ô Màu 1</b> — nhưng đó mới chỉ là <b>điều kiện CẦN</b> (không phải cứ cắt đại 1 trong 22 ô Màu 1 là lát được đâu!)<br/>
      • Xoay góc nhìn tô màu theo chiều chéo ngược lại <code>(r − c) mod 3</code> (hoặc dùng bất biến hàng/cột của Cách 2: ép ô bị khoét phải đồng thời nằm trên hàng thứ 3 hoặc 6 VÀ cột thứ 3 hoặc 6, tức chỉ số <code>2</code> hoặc <code>5</code> tính từ 0): giao hai điều kiện cần lọc xuống chỉ còn <b>đúng 4 vị trí đối xứng là <code>(3,3), (3,6), (6,3), (6,6)</code></b> (đếm từ 1..8) — và tại đúng 4 ô này ta dễ dàng chia phần còn lại thành các khối chữ nhật có một cạnh chia hết cho 3 nên <b>lát kín được thật sự (điều kiện ĐỦ)</b>!
    `
  });

  patch('206-3', {
    solutionHtml: `
      <p><b>Bước 1 (Điều kiện chia hết cho số nguyên tố 3):</b> Vì <code>3</code> là số nguyên tố nên tích các số trên một hàng (hoặc một cột) chia hết cho 3 khi và chỉ khi hàng (hoặc cột) đó chứa <b>ít nhất một bội số của 3</b>. Từ <code>1</code> đến <code>81</code> có đúng <span class="m-inline">81 ÷ 3 = 27</span> số chia hết cho 3.</p>
      <p><b>Bước 2 (Chứng minh chặn dưới <code>r + c ≥ 11</code>):</b> Gọi <code>r</code> là số hàng và <code>c</code> là số cột có tích chia hết cho 3. Khi đó cả <code>27</code> bội số của 3 đều không được nằm ngoài <code>r</code> hàng này và cũng không được nằm ngoài <code>c</code> cột này ⇒ Tất cả <code>27</code> số đó phải nằm gọn trong vùng giao gồm <span class="m-inline">r × c</span> ô, suy ra <span class="m-inline">r × c ≥ 27</span>. Nếu <span class="m-inline">r + c ≤ 10</span> thì tích lớn nhất chỉ đạt <span class="m-inline">5 × 5 = 25 &lt; 27</span> (vô lý!). Vậy <span class="m-inline">r + c ≥ 11</span>.</p>
      <p><b>Bước 3 (Chỉ ra cấu hình tường minh đạt dấu bằng <code>11</code>):</b> Chọn <code>5</code> hàng đầu và <code>6</code> cột đầu: điền 27 bội số của 3 vào 4 hàng đầu của 6 cột đầu (<code>4 × 6 = 24</code> ô) cộng 3 ô đầu của hàng thứ 5 (<code>(5,1), (5,2), (5,3)</code>), và điền 54 số không chia hết cho 3 vào toàn bộ các ô còn lại. Khi đó cả 5 hàng đầu và 6 cột đầu đều chứa bội của 3, còn 4 hàng cuối và 3 cột cuối không chứa bội nào của 3 ⇒ Tổng đúng bằng <span class="m-inline">5 + 6 = <b>11</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Bất đẳng thức Đại số thuần Lớp 7 chứng minh <code>r + c ≥ 11</code> từ <code>rc ≥ 27</code>):</b><br/>
      Không cần dùng bất đẳng thức căn thức của lớp trên, với mọi cặp số nguyên dương <code>r, c</code> thỏa mãn <span class="m-inline">r × c ≥ 27</span>, ta dùng hằng đẳng thức bình phương:<br/>
      <span class="m-inline">(r + c)² = (r − c)² + 4rc ≥ 0 + 4 × 27 = 108</span>!<br/>
      Vì <span class="m-inline">10² = 100 &lt; 108</span> và <code>r + c</code> là số nguyên dương nên bắt buộc <span class="m-inline">r + c ≥ 11</span> (tại <code>r = 5, c = 6</code> có <span class="m-inline">11² = 121 ≥ 108</span> và cấu hình 27 bội của 3 trong khung <code>5 × 6</code> đạt dấu bằng ⇒ <span class="m-inline">(r + c)<sub>min</sub> = <b>11</b></span>)!</p>
    `
  });

  // 207-1 & 207-3: Kiểm tra 0 < h = 5 < 8 ở 207-1, giải thích quay kim đồng hồ 90° trực quan ở 207-3
  patch('207-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Hạ đường cao <code>H</code> từ đỉnh vuông <code>90°</code> xuống đường chân trời chia mỗi ngọn núi thành 2 tam giác vuông cân góc <code>45°</code> có hai cạnh góc vuông bằng <code>H</code> ⇒ Cạnh đáy dưới mặt đất dài <span class="m-inline">H + H = 2H</span> và diện tích bằng <span class="m-inline">S = ${frac('1','2')}(2H)·H = <b>H²</b></span>.</p>
          <ul>
            <li>Diện tích ngọn núi thứ nhất (cao <code>8 ft</code>): <span class="m-inline">S₁ = 8² = 64 ft²</span>.</li>
            <li>Diện tích ngọn núi thứ hai (cao <code>12 ft</code>): <span class="m-inline">S₂ = 12² = 144 ft²</span>.</li>
            <li>Phần giao nhau của hai sườn núi nghiêng <code>45°</code> cũng là một tam giác vuông cân cao <code>h</code> (với <span class="m-inline">0 &lt; h ≤ 8</span>), có diện tích <span class="m-inline">S<sub>giao</sub> = h²</span>.</li>
          </ul>
          <div class="math-block">S<sub>hợp</sub> = S₁ + S₂ − S<sub>giao</sub> &nbsp;⇒&nbsp; 183 = 64 + 144 − h² &nbsp;⇒&nbsp; h² = 25 &nbsp;⇒&nbsp; <b>h = 5 ft</b></div>
          <p><i>(Kiểm tra: <code>0 &lt; 5 &lt; min(8, 12) = 8</code> thỏa mãn hai sườn thực sự giao nhau tạo thung lũng thấp hơn cả hai đỉnh núi!).</i></p>
        `
      }
    }
  });

  patch('207-3', {
    solutionHtml: `
      <p><b>Bước 1 (Gắn mốc trung điểm <code>M</code> &amp; xác định hình chữ nhật sau khi quay <code>90°</code> theo kim đồng hồ):</b> Đặt cạnh dài <code>DC = 5</code> nằm ngang ở đáy với trung điểm <code>M(0, 0)</code>: hình chữ nhật gốc <code>R₁</code> trải ngang từ <code>x = −2.5</code> đến <code>x = +2.5</code> và vươn thẳng lên trên (hướng 12 giờ) từ <code>y = 0</code> đến <code>y = 3</code>.</p>
      <p>Khi quay <code>R₁</code> một góc <code>90°</code> theo chiều kim đồng hồ quanh chốt <code>M</code>:<br/>
      • Chiều rộng <code>3</code> inch đang hướng thẳng lên (12 giờ) xoay sang hướng 3 giờ (bên Phải chốt <code>M</code>, trải từ <code>x = 0</code> đến <code>x = 3</code>).<br/>
      • Nửa cạnh dài bên trái <code>MD = 2.5</code> (hướng 9 giờ) xoay dựng đứng lên hướng 12 giờ (<code>y</code> từ <code>0</code> đến <code>+2.5</code>), còn nửa cạnh dài bên phải <code>MC = 2.5</code> (hướng 3 giờ) xoay xuống hướng 6 giờ (<code>y</code> từ <code>0</code> đến <code>−2.5</code>) ⇒ Hình chữ nhật mới <code>R₂</code> là miền <span class="m-inline">[0, 3] × [−2.5, 2.5]</span>.</p>
      <p><b>Bước 2 (Tính phần giao nhau <code>R₁ ∩ R₂</code>):</b> Lấy giao của <span class="m-inline">R₁ = [−2.5, 2.5] × [0, 3]</span> và <span class="m-inline">R₂ = [0, 3] × [−2.5, 2.5]</span>: hoành độ giao nhau trên <span class="m-inline">[0, 2.5]</span>, tung độ giao nhau trên <span class="m-inline">[0, 2.5]</span> ⇒ Phần chồng lấn chính là <b>hình vuông cạnh <code>2.5</code> inch</b> có diện tích <span class="m-inline">2.5² = 6.25 inch²</span>!</p>
      <p><b>Bước 3 (Bù trừ diện tích hợp):</b> <span class="m-inline">S = 15 + 15 − 6.25 = <b>23.75 inch²</b></span> (hay <code>95/4</code>).</p>
    `
  });

  // 208-1..4: Nhân lùi sơ cấp Lớp 7 ở 208-1, thử lại t = 23/80 ∈ [20/80, 26/80] ở 208-3 Sol 2, TÁCH SẠCH CÁCH 1 / CÁCH 2 Ở 208-4!
  patch('208-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Xét vòng chia đầu tiên gồm 3 lượt (Lượt 1 của An, Lượt 2 của Bình, Lượt 3 của Chi):</p>
          <ul>
            <li><b>An</b> ăn <span class="m-inline">${frac('1','2')}</span> tảng phô mai (còn <span class="m-inline">${frac('1','2')}</span>).</li>
            <li><b>Bình</b> ăn một nửa phần còn lại: <span class="m-inline">${frac('1','4')}</span> tảng (còn <span class="m-inline">${frac('1','4')}</span>).</li>
            <li><b>Chi</b> ăn một nửa tiếp theo: <span class="m-inline">${frac('1','8')}</span> tảng (còn thừa <span class="m-inline">${frac('1','8')}</span>).</li>
          </ul>
          <p>Ở vòng thứ 2, thứ 3, ..., cả ba bạn lại chia phần còn lại theo đúng tỉ lệ cố định <span class="m-inline">An : Bình : Chi = ${frac('1','2')} : ${frac('1','4')} : ${frac('1','8')} = <b>4 : 2 : 1</b></span>! Mặt khác, sau <code>k</code> vòng phần phô mai chưa chia chỉ còn <span class="m-inline">(1/8)<sup>k</sup> → 0</span> khi <code>k</code> tăng mãi, nghĩa là tổng cả 3 bạn ăn tiến tới trọn vẹn <code>1</code> tảng phô mai. Vậy phần của An chiếm <span class="m-inline">${frac('4','4 + 2 + 1')} = <b>${frac('4','7')}</b></span> tảng!</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Tổng các phần An nhận qua các vòng là chuỗi vô hạn: <span class="m-inline">S = ${frac('1','2')} + ${frac('1','16')} + ${frac('1','128')} + ···</span> (cứ mỗi vòng sau bằng <span class="m-inline">${frac('1','8')}</span> vòng trước).</p>
          <p><b>Kỹ thuật Nhân lùi trừ vế thuần Lớp 7 (không cần công thức Lớp 11):</b> Nhân cả hai vế của <code>S</code> với <span class="m-inline">${frac('1','8')}</span> được <span class="m-inline">${frac('1','8')}S = ${frac('1','16')} + ${frac('1','128')} + ···</span>. Lấy <code>S</code> trừ đi <span class="m-inline">${frac('1','8')}S</span>, toàn bộ đuôi từ <span class="m-inline">${frac('1','16')}</span> trở đi triệt tiêu sạch: <span class="m-inline">S − ${frac('1','8')}S = ${frac('1','2')} ⇔ ${frac('7','8')}S = ${frac('1','2')} ⇒ S = <b>${frac('4','7')}</b></span>!</p>
        `
      }
    }
  });

  patch('208-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Giải phương trình vị trí theo giờ <code>t</code> &amp; Kiểm tra miền hợp lệ của nghiệm):</b><br/>
      • Xe 1 qua dặm 5 lúc <span class="m-inline">t = 5/25 = 1/5 h = 16/80 h</span> (và rời dặm 10 lúc <span class="m-inline">1/5 + 5/40 = 26/80 h</span>); Xe 2 qua dặm 10 lúc <span class="m-inline">t = 5/20 = 1/4 h = 20/80 h</span> (và rời dặm 5 lúc <span class="m-inline">1/4 + 5/40 = 30/80 h</span>). Vậy khoảng thời gian cả hai xe cùng chạy trong đoạn giữa <code>[5, 10]</code> là <span class="m-inline">t ∈ [${frac('20','80')}, ${frac('26','80')}]</span>.<br/>
      • Với <code>t</code> thuộc khoảng này: <span class="m-inline">x₁(t) = 5 + 40(t − ${frac('1','5')}) = 40t − 3</span> và <span class="m-inline">x₂(t) = 10 − 40(t − ${frac('1','4')}) = 20 − 40t</span>.<br/>
      • Cho <span class="m-inline">x₁(t) = x₂(t) ⇔ 80t = 23 ⇔ t = ${frac('23','80')} giờ</span>! <b>Kiểm tra điều kiện:</b> <span class="m-inline">${frac('20','80')} ≤ ${frac('23','80')} ≤ ${frac('26','80')}</span> (nằm trọn trong miền hợp lệ ✓). Thay lại được vị trí gặp cách A là <span class="m-inline">x = 40 × ${frac('23','80')} − 3 = 11.5 − 3 = <b>8.5 dặm</b></span>!</p>
    `
  });

  patch('208-4', {
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập phương trình Tự đồng dạng theo chu kỳ 2 lượt):</b> Gọi <code>P</code> là xác suất An giành chiến thắng. Xét vòng 2 lượt đầu tiên:</p>
      <ul>
        <li><b>Lượt 1 (An tung):</b> Với xác suất <span class="m-inline">${frac('1','2')}</span> đồng xu ra Ngửa → An thắng ngay lập tức!</li>
        <li>Nếu Lượt 1 ra Sấp (<span class="m-inline">${frac('1','2')}</span>), sang <b>Lượt 2 (Bình tung):</b> Nếu ra Ngửa (<span class="m-inline">${frac('1','2')}</span>) thì Bình thắng (An thua); nếu Bình cũng ra Sấp (xác suất cả hai cùng Sấp là <span class="m-inline">${frac('1','2')} × ${frac('1','2')} = ${frac('1','4')}</span>), đồng xu quay về tay An và trò chơi lặp lại y hệt trạng thái xuất phát ban đầu (xác suất An thắng từ đây lại bằng <code>P</code>)!</li>
      </ul>
      <p><b>Bước 2 (Giải phương trình trạng thái):</b></p>
      <div class="math-block">P = ${frac('1','2')} + ${frac('1','4')} · P &nbsp;⇔&nbsp; ${frac('3','4')}P = ${frac('1','2')} &nbsp;⇔&nbsp; P = <b>${frac('2','3')}</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tỉ lệ bất biến giữa An và Bình + Chứng minh xác suất hòa vô hạn bằng 0):</b><br/>
      • Muốn Bình thắng, bắt buộc Lượt 1 của An phải ra Sấp (xác suất <span class="m-inline">${frac('1','2')}</span>), rồi từ Lượt 2 trở đi Bình đóng đúng vai "người tung trước" giống hệt An lúc đầu ⇒ <span class="m-inline">P<sub>Bình</sub> = ${frac('1','2')} · P<sub>An</sub></span> (cơ hội của An gấp đôi Bình!).<br/>
      • Mặt khác, xác suất trò chơi kéo dài quá <code>n</code> lượt chưa ai thắng là <span class="m-inline">(1/2)<sup>n</sup> → 0</span> khi <span class="m-inline">n → ∞</span>, nên xác suất "hòa mãi mãi" bằng <code>0</code> ⇒ <span class="m-inline">P<sub>An</sub> + P<sub>Bình</sub> = 1</span>. Thay <span class="m-inline">P<sub>Bình</sub> = ½ P<sub>An</sub></span> được <span class="m-inline">${frac('3','2')} P<sub>An</sub> = 1 ⇒ P<sub>An</sub> = <b>${frac('2','3')}</b></span>! <i>(Tổng chuỗi nhân lùi <span class="m-inline">½ + ⅛ + 1/32 + ···</span> cũng cho đúng <code>2/3</code>).</i></p>
    `
  });

  // 211-1..4: Chứng minh Bổ đề điểm biên ƯCLN(|Δx|, |Δy|) + Bản chất góc 360° của Định lý Pick S = I + B/2 − 1
  patch('211-1', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao công thức Định lý Pick <span class="m-inline">S = I + B/2 − 1</span> lại đúng và vì sao có số <code>−1</code>?</b> Đặt tại mỗi nút lưới nguyên của đa giác đơn một hình tròn nhỏ diện tích <code>1</code> (<code>360°</code>): mỗi điểm nằm hẳn bên trong (<code>I</code>) góp trọn <code>360° = 1</code>; mỗi điểm biên nằm giữa cạnh thẳng góp một nửa <code>180° = ½</code>; riêng tại <code>n</code> đỉnh đa giác đơn, tổng các góc trong là <span class="m-inline">(n − 2)·180° = n·180° − 360°</span> — nếu tính mỗi đỉnh cũng góp <code>½</code> (<code>180°</code>) thì bị thừa đúng <code>360° = 1</code> đơn vị, nên phải <b>trừ đi <code>1</code></b>! <i>(Đó cũng là lý do Pick chỉ áp dụng cho <b>đa giác ĐƠN có tất cả các đỉnh là điểm nguyên</b>, không tự cắt và không có lỗ thủng!).</i></li>
        <li><b>Chứng minh Bổ đề Đếm điểm nguyên trên đoạn thẳng bằng <code>ƯCLN(|Δx|, |Δy|)</code>:</b> Dịch đầu đoạn về <code>(0,0)</code>, đầu kia là <code>(a, b)</code> với <span class="m-inline">d = ƯCLN(a, b)</span> (<span class="m-inline">a = d·a', b = d·b'</span> và <span class="m-inline">ƯCLN(a', b') = 1</span>). Điểm nguyên <code>(x, y)</code> nằm trên đoạn nối khi <span class="m-inline">b'x = a'y</span>; do <span class="m-inline">ƯCLN(a', b') = 1</span> nên <span class="m-inline">x ⋮ a' ⇒ (x, y) = (k·a', k·b')</span> với <span class="m-inline">k = 0, 1, ..., d</span> — chia cạnh thành đúng <b><code>d = ƯCLN(|Δx|, |Δy|)</code> đoạn nguyên bằng nhau</b>!</li>
      </ol>
    `,
    solPatches: {
      1: {
        bodyHtml: `
          <p><b>Bước 1 (Đếm tổng điểm biên <code>B</code> bằng bổ đề ƯCLN trên 4 cạnh khép kín):</b> Cộng số đoạn nguyên <span class="m-inline">dᵢ = ƯCLN(|Δx|, |Δy|)</span> vòng quanh 4 cạnh (mỗi đỉnh được tính đúng 1 lần):</p>
          <ul>
            <li><code>AB</code> (<code>Δx=6, Δy=1</code>): <code>ƯCLN(6, 1) = 1</code>; &nbsp; <code>BC</code> (<code>Δx=2, Δy=4</code>): <code>ƯCLN(2, 4) = 2</code>;</li>
            <li><code>CD</code> (<code>Δx=4, Δy=1</code>): <code>ƯCLN(4, 1) = 1</code>; &nbsp; <code>DA</code> (<code>Δx=0, Δy=4</code>): <code>ƯCLN(0, 4) = 4</code> ⇒ <span class="m-inline">B = 1 + 2 + 1 + 4 = 8</span> điểm biên.</li>
          </ul>
          <p><b>Bước 2 (Đếm điểm nguyên nằm hẳn bên trong <code>I</code> theo từng cột dọc <code>x = 2..6</code>):</b> Kiểm tra tung độ biên dưới <span class="m-inline">y<sub>AB</sub>(x) = 1 + (x−1)/6 ∈ (1, 2)</span> và biên trên (<span class="m-inline">y<sub>DC</sub>(x) = 5 + (x−1)/4 ∈ (5, 6)</span> với <code>x = 2..4</code>; <span class="m-inline">y<sub>BC</sub>(6) = 4</span>):<br/>
          • <code>x = 2, 3, 4</code>: tung độ nguyên nằm hẳn giữa hai biên là <code>y ∈ {2, 3, 4, 5}</code> (mỗi cột <code>4</code> điểm → <code>12</code> điểm, các điểm <code>y = 5</code> đều nằm thấp hơn cạnh xiên <code>DC</code>!).<br/>
          • <code>x = 5</code> (đỉnh <code>C(5,6)</code>): <code>y ∈ {2, 3, 4, 5}</code> (<code>4</code> điểm). &nbsp; • <code>x = 6</code> (<code>y<sub>BC</sub> = 4</code>): <code>y ∈ {2, 3}</code> (<code>2</code> điểm) ⇒ <span class="m-inline">I = 12 + 4 + 2 = 18</span>.</p>
          <p><b>Bước 3 (Áp dụng Định lý Pick):</b> <span class="m-inline">S = I + ${frac('B','2')} − 1 = 18 + ${frac('8','2')} − 1 = <b>21</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Công thức Dây giày (Shoelace — Bản chất là tổng đại số diện tích các hình thang vuông chiếu từ từng cạnh xuống trục hoành):</b> Liệt kê các đỉnh ngược chiều kim đồng hồ <code>A(1,1) → B(7,2) → C(5,6) → D(1,5) → A(1,1)</code>:</p>
          <div class="math-block">S = ${frac('1','2')} |(1·2 + 7·6 + 5·5 + 1·1) − (1·7 + 2·5 + 6·1 + 5·1)| = ${frac('1','2')} |70 − 28| = <b>21</b></div>
        `
      }
    }
  });

  patch('211-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Ghép Đối xứng Hình chữ nhật <code>24 × 18</code> — Không cần thuộc lòng Định lý Pick!):</b><br/>
      • Ghép hai tam giác vuông bằng nhau tạo thành hình chữ nhật <code>[0..24] × [0..18]</code>. Số điểm nguyên nằm <b>hẳn bên trong lòng hình chữ nhật</b> (tức <code>1 ≤ x ≤ 23</code> và <code>1 ≤ y ≤ 17</code>) là <span class="m-inline">23 × 17 = 391</span> điểm.<br/>
      • Đường chéo nối <code>(0, 18)</code> với <code>(24, 0)</code> được chia thành <span class="m-inline">ƯCLN(24, 18) = 6</span> đoạn nguyên bằng nhau, nên có đúng <b><code>6 − 1 = 5</code> điểm nguyên nằm bên trong lòng hình chữ nhật</b> (không tính 2 đầu mút <code>(0,18)</code> và <code>(24,0)</code> vốn nằm ở viền ngoài!).<br/>
      • Nhờ phép đối xứng tâm <code>(x, y) ↦ (24 − x, 18 − y)</code>, hai tam giác vuông bằng nhau chia đôi đều đặn số điểm nguyên còn lại: <span class="m-inline">I = (391 − 5) ÷ 2 = 386 ÷ 2 = <b>193 điểm nguyên</b></span>!</p>
    `
  });

  patch('211-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tính diện tích <code>△OPQ</code> &amp; dẫn xuất nhanh công thức <span class="m-inline">½|x₁y₂ − y₁x₂|</span>):</b> Bao <code>△OPQ</code> (<code>O(0,0), P(30,12), Q(10,26)</code>) trong khung chữ nhật <code>30 × 26 = 780</code> rồi trừ 3 tam giác vuông ở 3 góc (<span class="m-inline">x₁y₂ − ½x₁y₁ − ½x₂y₂ − ½(x₁−x₂)(y₂−y₁) = ½(x₁y₂ − y₁x₂)</span>):</p>
      <div class="math-block">S = ${frac('1', '2')} |30 × 26 − 12 × 10| = ${frac('1', '2')} × (780 − 120) = 330</div>
      <p><b>Bước 2 (Đếm tổng điểm nguyên trên biên 3 cạnh bằng bổ đề ƯCLN):</b></p>
      <ul>
        <li>Cạnh <code>OP</code>: <span class="m-inline">ƯCLN(30, 12) = 6</span>; &nbsp; Cạnh <code>PQ</code>: <span class="m-inline">ƯCLN(|10 − 30|, |26 − 12|) = ƯCLN(20, 14) = 2</span>; &nbsp; Cạnh <code>QO</code>: <span class="m-inline">ƯCLN(10, 26) = 2</span>.</li>
      </ul>
      <p>Tổng số điểm nguyên trên chu vi là <span class="m-inline">B = 6 + 2 + 2 = 10</span>.</p>
      <p><b>Bước 3 (Rút <code>I</code> từ Định lý Pick cho đa giác đơn đỉnh nguyên):</b> <span class="m-inline">I = S − ${frac('B', '2')} + 1 = 330 − 5 + 1 = <b>326 điểm nguyên</b></span>.</p>
    `
  });

  // 212-1, 212-3, 212-4: Giải thích trực quan vách sát nhau ||, chiều ngược Kaplansky, và lý do +6 trong PIE cho Lớp 7
  patch('212-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p>Phát trước cho mỗi CLB đúng <code>1</code> tấm vé bắt buộc (tốn <code>4</code> vé), còn lại <span class="m-inline">10 − 4 = 6</span> tấm vé tự do chia cho 4 CLB (<span class="m-inline">y₁ + y₂ + y₃ + y₄ = 6</span> với <span class="m-inline">yᵢ ≥ 0</span>).</p>
          <p>Xếp <code>6</code> ngôi sao <code>★</code> và <code>3</code> vách ngăn <code>|</code> thành một dãy dài <span class="m-inline">6 + 3 = 9</span> ký tự. <i>(Vì sao lúc này hai vách ngăn được phép đứng sát nhau <code>||</code> hoặc đứng ở bìa? Vì giữa hai vách sát nhau có <code>0</code> ngôi sao, tương ứng CLB đó nhận thêm <code>yᵢ = 0</code> vé tự do, tức tổng cộng vẫn nhận đúng <code>1</code> vé đã phát từ đầu!)</i>. Chọn <code>3</code> vị trí đặt vách ngăn trong <code>9</code> vị trí cho ngay <span class="m-inline">${binom(9, 3)} = <b>84 cách</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Phân tích <code>10</code> thành tổng của 4 số nguyên dương giảm dần rồi nhân số cách phân phối cho 4 CLB khác nhau:<br/>
          • <code>(7,1,1,1)</code>: <code>4</code> cách (chọn CLB nhận 7); &nbsp; • <code>(6,2,1,1)</code>: <code>4×3 = 12</code> cách; &nbsp; • <code>(5,3,1,1)</code>: <code>4×3 = 12</code> cách;<br/>
          • <code>(5,2,2,1)</code>: <code>4×3 = 12</code> cách (chọn CLB nhận 5, CLB nhận 1); &nbsp; • <code>(4,4,1,1)</code>: <span class="m-inline">${binom(4,2)} = 6</span> cách;<br/>
          • <code>(4,3,2,1)</code> (4 số khác nhau): <code>4×3×2×1 = 24</code> cách; &nbsp; • <code>(4,2,2,2)</code>: <code>4</code> cách; &nbsp; • <code>(3,3,3,1)</code>: <code>4</code> cách; &nbsp; • <code>(3,3,2,2)</code>: <span class="m-inline">${binom(4,2)} = 6</span> cách.<br/>
          Cộng đủ 9 nhóm rời nhau: <span class="m-inline">4 + 12 + 12 + 12 + 6 + 24 + 4 + 4 + 6 = <b>84 cách</b></span>!</p>
        `
      }
    }
  });

  patch('212-3', {
    solutionHtml: `
      <p><b>Bước 1 (Tách riêng 10 trạm Tắt làm khung vách ngăn):</b> Trong <code>15</code> trạm có <code>5</code> trạm Sáng và <code>15 − 5 = 10</code> trạm Tắt. Xếp <code>10</code> trạm Tắt thành một hàng ngang tạo ra đúng <b><code>11</code> khe trống</b> (gồm 9 khe ở giữa hai trạm Tắt cộng 2 khe ở hai đầu mút ngoài cùng):</p>
      <div class="math-block">_ T _ T _ T _ T _ T _ T _ T _ T _ T _ T _</div>
      <p><b>Bước 2 (Chứng minh Song ánh 1–1 hai chiều — Bổ đề Kaplansky):</b><br/>
      • <i>Chiều thuận:</i> Chọn bất kỳ <code>5</code> khe phân biệt trong <code>11</code> khe để đặt mỗi khe 1 trạm Sáng, rồi đánh số lại từ <code>1..15</code> từ trái sang phải → giữa hai trạm Sáng luôn có ít nhất 1 trạm Tắt ngăn cách!<br/>
      • <i>Chiều ngược:</i> Ngược lại, với bất kỳ cách chọn <code>5</code> trạm Sáng không kề nhau trên dãy <code>1..15</code>, khi xóa số thứ tự đi chỉ giữ ký hiệu Sáng/Tắt thì do không có hai chữ Sáng nào đứng liền nhau nên 5 chữ Sáng đó luôn rơi vào đúng 5 khe phân biệt của 10 chữ Tắt! (Điều kiện tồn tại: <span class="m-inline">k ≤ n − k + 1 ⇔ n ≥ 2k − 1</span>, ở đây <code>15 ≥ 9</code> thỏa mãn).</p>
      <p><b>Bước 3 (Tính tổ hợp):</b> <span class="m-inline">${binom(11, 5)} = ${frac('11 × 10 × 9 × 8 × 7', '5 × 4 × 3 × 2 × 1')} = <b>462 cách</b></span>.</p>
    `
  });

  patch('212-4', {
    solutionHtml: `
      <p><b>Bước 1 (Đếm tổng số cách khi chỉ có cận dưới <span class="m-inline">xᵢ ≥ 1</span>):</b> Chia <code>14</code> viên kẹo (13 khe ở giữa) cho <code>4</code> bạn (đặt 3 vách ngăn) có <span class="m-inline">${binom(13, 3)} = ${frac('13 × 12 × 11','6')} = 286</span> cách.</p>
      <p><b>Bước 2 (Trừ các cách có ít nhất 1 bạn vượt trần <span class="m-inline">xᵢ ≥ 6</span>):</b> Chọn 1 bạn vi phạm (<code>4</code> cách) và phát trước cho bạn đó <code>5</code> viên kẹo ép vượt trần (đổi biến <span class="m-inline">x'₁ = x₁ − 5 ≥ 1</span>): còn <span class="m-inline">14 − 5 = 9</span> viên chia cho 4 bạn (<span class="m-inline">≥ 1</span>) có <span class="m-inline">${binom(8, 3)} = 56</span> cách ⇒ Tổng 4 nhóm vi phạm là <span class="m-inline">4 × 56 = 224</span>.</p>
      <p><b>Bước 3 (Vì sao BẮT BUỘC phải cộng bù <code>+6</code>? — Trực giác Lớp 7):</b> Xét một bộ có <b>2 bạn cùng vượt trần</b> (ví dụ <code>(6, 6, 1, 1)</code>): bộ này được tính <code>+1</code> lần trong <code>286</code>, nhưng lại bị trừ đi tới <b><code>2</code> lần</b> trong <code>4 × 56</code> (1 lần khi xét bạn A ≥ 6, và 1 lần nữa khi xét bạn B ≥ 6), thành ra bị đếm <code>1 − 2 = −1</code> lần! Có <span class="m-inline">${binom(4, 2)} = 6</span> cặp bạn; với mỗi cặp, phát trước <code>5 + 5 = 10</code> viên còn <code>4</code> viên chia cho 4 bạn (<span class="m-inline">≥ 1</span>) có đúng <span class="m-inline">${binom(3, 3)} = 1</span> cách (và không thể có 3 bạn cùng ≥ 6 vì <code>6×3 + 1 = 19 &gt; 14</code>). Cộng bù <code>+6</code> để số lần đếm của các bộ vi phạm kép về đúng <code>0</code>:</p>
      <div class="math-block">N = 286 − 224 + 6 = <b>68 cách</b></div>
    `
  });


  // ==========================================================================
  // PHẦN III — KHỐI LỚP 8 (301-1 .. 312-4)
  // ==========================================================================

  // 301-1..4: Lý giải chặt vì sao 2^k mod 10 tuần hoàn chu kỳ 4 từ k >= 1 dù ƯCLN(2,10)=2!=1; khớp 301-2; thuật ngữ 301-3; chứng minh Legendre cơ số p ở 301-4
  patch('301-1', {
    thinkingHtml: `
      <ol>
        <li><b>Bản chất chữ số tận cùng:</b> Tìm chữ số tận cùng của <code>A</code> chính là tìm số dư của <code>A</code> khi chia cho <code>10</code>. Vì có hữu hạn 10 số dư <code>0..9</code>, dãy lũy thừa <span class="m-inline">a¹, a², a³... (mod 10)</span> luôn tuần hoàn với chu kỳ dài tối đa <code>4</code> nhịp ngay từ số mũ <code>k = 1</code> (lưu ý: với cơ số chẵn như <code>2</code> có <code>ƯCLN(2, 10) = 2 &gt; 1</code>, riêng <span class="m-inline">2⁰ = 1</span> đứng ngoài chu kỳ chẵn <code>2, 4, 8, 6</code>!).</li>
        <li><b>Xác định vị trí trong chu kỳ 4:</b> Với mọi số mũ <span class="m-inline">n ≥ 1</span>, viết <span class="m-inline">n = 4q + r</span> trong đó chọn <span class="m-inline">r ∈ {1, 2, 3, 4}</span> (nếu chia hết cho 4 thì lấy <code>r = 4</code>, tuyệt đối không lấy <code>r = 0</code> cho cơ số chẵn!). Ở đây <span class="m-inline">2026 = 4 × 506 + 2</span> (<code>r = 2</code>).</li>
      </ol>
    `,
    hints: [
      'Chữ số tận cùng của một tổng phụ thuộc hoàn toàn vào chữ số tận cùng của từng số hạng (<span class="m-inline">mod 10</span>). Hãy viết thử 5 lũy thừa đầu tiên (mũ 1, 2, 3, 4, 5) của <code>2</code>, của <code>3</code> và của <code>7</code>!',
      'Cả ba dãy chữ số tận cùng <code>(2,4,8,6)</code>, <code>(3,9,7,1)</code> và <code>(7,9,3,1)</code> đều lặp lại sau đúng <b>chu kỳ 4 bước</b> ngay từ số mũ <code>1</code>!',
      'Lấy số mũ <code>2026</code> chia cho <code>4</code> được thương <code>506</code> và <b>dư <code>2</code></b> (khác 0), nên thay bằng số mũ <code>2</code>: tính <span class="m-inline">2² + 3² + 7²</span> rồi lấy chữ số tận cùng! <i>(Nhớ: nếu gặp số mũ chia hết cho 4 thì phải thay bằng mũ 4 chứ không thay mũ 0!)</i>'
    ],
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chứng minh chu kỳ 4 mod 10 cho cả cơ số lẻ lẫn cơ số chẵn):</b> Ta có <span class="m-inline">2026 = 4 × 506 + 2</span>.</p>
          <ul>
            <li>Với cơ số lẻ nguyên tố cùng nhau với 10: <span class="m-inline">3⁴ = 81 ≡ 1 (mod 10)</span> và <span class="m-inline">7⁴ = 2401 ≡ 1 (mod 10)</span>, nên <span class="m-inline">3²⁰²⁶ = (3⁴)⁵⁰⁶ · 3² ≡ 1 · 9 = 9 (mod 10)</span> và <span class="m-inline">7²⁰²⁶ = (7⁴)⁵⁰⁶ · 7² ≡ 1 · 49 ≡ 9 (mod 10)</span>.</li>
            <li>Với cơ số chẵn <code>2</code> (chú ý <span class="m-inline">2⁴ = 16 ≡ 6 ≠ 1 (mod 10)</span>!): sở dĩ vẫn hạ được số mũ theo chu kỳ 4 là vì mọi lũy thừa của <code>6</code> đều tận cùng bằng <code>6</code> (<span class="m-inline">6ⁿ ≡ 6 (mod 10), ∀n ≥ 1</span>), hoặc do <span class="m-inline">2<sup>k+4</sup> − 2<sup>k</sup> = 15 · 2<sup>k</sup> ⋮ 10 (∀k ≥ 1)</span>! Do đó: <span class="m-inline">2²⁰²⁶ = (2⁴)⁵⁰⁶ · 2² ≡ 6⁵⁰⁶ · 4 ≡ 6 × 4 = 24 ≡ 4 (mod 10)</span>.</li>
          </ul>
          <p><b>Bước 2 (Cộng đồng dư):</b> <span class="m-inline">A ≡ 4 + 9 + 9 = 22 ≡ <b>2</b> (mod 10)</span> ⇒ Chữ số tận cùng là <b>2</b>.</p>
        `
      },
      1: {
        bodyHtml: `
          <p>Tách <span class="m-inline">10 = 2 × 5</span> với <code>ƯCLN(2, 5) = 1</code>:</p>
          <ul>
            <li><b>Theo mod 2:</b> <code>2²⁰²⁶</code> chẵn, còn <code>3²⁰²⁶</code> và <code>7²⁰²⁶</code> đều lẻ ⇒ <span class="m-inline">A ≡ 0 + 1 + 1 ≡ 0 ≡ 2 (mod 2)</span>.</li>
            <li><b>Theo mod 5:</b> Vì <code>2, 3, 7</code> đều không chia hết cho 5 nên theo Định lý Fermat nhỏ <span class="m-inline">a⁴ ≡ 1 (mod 5)</span> ⇒ <span class="m-inline">A ≡ 2² + 3² + 2² = 4 + 9 + 4 = 17 ≡ 2 (mod 5)</span>.</li>
          </ul>
          <p>Vì <span class="m-inline">A − 2</span> chia hết cho cả <code>2</code> và <code>5</code> mà <code>ƯCLN(2, 5) = 1</code>, suy ra <span class="m-inline">(A − 2) ⋮ (2 × 5) = 10 ⇔ A ≡ <b>2</b> (mod 10)</span>!</p>
        `
      }
    }
  });

  patch('301-2', {
    solutionHtml: `
      <p><b>Bước 1 (Tìm chu kỳ lũy thừa của <code>2</code> và <code>5</code> theo modulo 9):</b> Ta thấy <span class="m-inline">2³ = 8 ≡ −1 (mod 9) ⇒ 2⁶ ≡ (−1)² = 1 (mod 9)</span>. Tương tự <span class="m-inline">5 ≡ −4 (mod 9) ⇒ 5³ ≡ (−4)³ = −64 = −(9×7 + 1) ≡ −1 (mod 9) ⇒ 5⁶ ≡ 1 (mod 9)</span> (khớp định lý Euler <code>φ(9) = 6</code>).</p>
      <p><b>Bước 2 (Hạ bậc số mũ <code>2026</code> theo chu kỳ <code>6</code>):</b> Chia số mũ cho 6: <span class="m-inline">2026 = 6 × 337 + 4</span>. Khi đó:</p>
      <ul>
        <li><span class="m-inline">2²⁰²⁶ = (2⁶)³³⁷ · 2⁴ ≡ 1 · 16 ≡ 7 (mod 9)</span>.</li>
        <li><span class="m-inline">5²⁰²⁶ = (5⁶)³³⁷ · 5⁴ ≡ 1 · (−4)⁴ = 256 = 9 × 28 + 4 ≡ 4 (mod 9)</span>.</li>
      </ul>
      <p><b>Bước 3:</b> Cộng lại: <span class="m-inline">B ≡ 7 + 4 = 11 ≡ <b>2</b> (mod 9)</span>. Vậy số dư cần tìm là <b>2</b>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Quy đồng về cùng một cơ số 2 nhờ nhận xét <span class="m-inline">5 ≡ −2² (mod 9)</span>):</b><br/>
      Vì <span class="m-inline">5 = 9 − 4 ≡ −2² (mod 9)</span> và số mũ <code>2026</code> là số chẵn nên dấu âm tự triệt tiêu:<br/>
      <span class="m-inline">5²⁰²⁶ ≡ (−2²)²⁰²⁶ = 2⁴⁰⁵² (mod 9)</span>!<br/>
      Áp dụng chu kỳ <span class="m-inline">2³ ≡ −1 (mod 9)</span>: ta có <span class="m-inline">2026 = 3×675 + 1 ⇒ 2²⁰²⁶ ≡ (−1)⁶⁷⁵ · 2¹ = −2 (mod 9)</span>, và <span class="m-inline">4052 = 3×1350 + 2 ⇒ 2⁴⁰⁵² ≡ (−1)¹³⁵⁰ · 2² = +4 (mod 9)</span>.<br/>
      Cộng trực tiếp: <span class="m-inline">B ≡ −2 + 4 = <b>2</b> (mod 9)</span>!</p>
    `
  });

  patch('301-3', {
    statementHtml: `
      <p><b>[Đề thi Học sinh giỏi Toán 8 &amp; SASMO 2025]:</b></p>
      <p>Tìm số dư của phép chia biểu thức tổng hai lũy thừa bậc lớn sau đây cho <b><code>7</code></b>:</p>
      <div class="math-block">A = 2024<sup>2025</sup> + 2025<sup>2026</sup></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Mẹo mốc chia hết <code>2023 = 7 × 17²</code> + Định lý Fermat nhỏ chu kỳ 6):</b><br/>
      • Ghi nhớ mốc đẹp <span class="m-inline">2023 = 7 × 17 × 17 ⋮ 7</span> ⇒ suy ra ngay trong 1 giây: <span class="m-inline">2024 ≡ 1 (mod 7)</span> và <span class="m-inline">2025 ≡ 2 (mod 7)</span>!<br/>
      • Theo Định lý Fermat nhỏ với số nguyên tố <code>p = 7</code>: <span class="m-inline">2⁶ ≡ 1 (mod 7)</span>. Chia số mũ <code>2026</code> cho <code>6</code>: <span class="m-inline">2026 = 6 × 337 + 4</span>.<br/>
      • Thay vào biểu thức: <span class="m-inline">A ≡ 1²⁰²⁵ + (2⁶)³³⁷ · 2⁴ ≡ 1 + 1 · 16 = 17 ≡ <b>3</b> (mod 7)</span>!</p>
    `
  });

  patch('301-4', {
    solutionHtml: `
      <p><b>Bước 1 (Quy số chữ số 0 tận cùng về số mũ của thừa số nguyên tố 5):</b> Mỗi chữ số <code>0</code> tận cùng sinh ra từ một thừa số <span class="m-inline">10 = 2 × 5</span>. Trong tích <span class="m-inline">100! = 1 × 2 × ··· × 100</span>, số mũ của <code>2</code> luôn dồi dào hơn hẳn số mũ của <code>5</code> (riêng 50 số chẵn đã góp ≥ 50 thừa số 2), nên số chữ số <code>0</code> tận cùng bằng đúng tổng số thừa số nguyên tố <code>5</code> trong <code>100!</code>.</p>
      <p><b>Bước 2 (Đếm theo tầng — Vì sao bội của 25 chỉ cộng thêm <code>+1</code> ở Tầng 2?):</b></p>
      <ul>
        <li><b>Tầng 1 (Các bội của <code>5</code>):</b> Có <span class="m-inline">⌊100 / 5⌋ = 20</span> số chia hết cho 5 — mỗi số đóng góp thừa số <code>5</code> thứ nhất của nó (góp <code>20</code> thừa số 5).</li>
        <li><b>Tầng 2 (Các bội của <code>25 = 5²</code>, gồm <code>25, 50, 75, 100</code>):</b> Có <span class="m-inline">⌊100 / 25⌋ = 4</span> số. Mỗi số này có 2 thừa số 5, nhưng thừa số 5 thứ nhất đã đếm ở Tầng 1 rồi, nên ở Tầng 2 mỗi số chỉ đóng góp <b>thêm đúng <code>+1</code> thừa số 5 thứ hai</b>! (Và <span class="m-inline">5³ = 125 &gt; 100</span> nên dừng).</li>
      </ul>
      <p>Tổng cộng <code>100!</code> tận cùng bằng <span class="m-inline">20 + 4 = <b>24 chữ số 0</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Tổng chữ số cơ số 5 của Legendre <span class="m-inline">v₅(n!) = (n − S₅(n)) / 4</span> &amp; Chứng minh sơ cấp):</b><br/>
      • <b>Vì sao công thức đúng?</b> Viết <code>n</code> trong hệ cơ số 5: <span class="m-inline">n = ∑ aᵢ 5ⁱ</span>. Mỗi thành phần <span class="m-inline">aᵢ 5ⁱ</span> đóng góp vào tổng <span class="m-inline">⌊n/5⌋ + ⌊n/5²⌋ + ···</span> đúng lượng <span class="m-inline">aᵢ(5<sup>i−1</sup> + 5<sup>i−2</sup> + ··· + 1) = aᵢ · ${frac('5ⁱ − 1','5 − 1')} = ${frac('aᵢ 5ⁱ − aᵢ','4')}</span>. Cộng theo mọi hàng chữ số <code>i</code> thu được <span class="m-inline">v₅(n!) = ${frac('n − S₅(n)','4')}</span>!<br/>
      • <b>Áp dụng cho <code>n = 100</code>:</b> Đổi sang cơ số 5 ta có <span class="m-inline">100 = 4 × 25 = (400)₅</span>, tổng các chữ số cơ số 5 là <span class="m-inline">S₅(100) = 4 + 0 + 0 = 4</span> ⇒ <span class="m-inline">v₅(100!) = ${frac('100 − 4','5 − 1')} = ${frac('96','4')} = <b>24 chữ số 0</b></span>!</p>
    `
  });

  // 302-1, 302-4: Khép kín điều kiện mẫu != 0, diện tích bù trừ, bước nhân tử chung trung gian & trả về nghiệm gốc (x, y)
  patch('302-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p>Do vai trò <code>x, y</code> nguyên dương đối xứng, giả sử <span class="m-inline">x ≤ y</span>. Từ <span class="m-inline">${frac('1','x')} &lt; ${frac('1','x')} + ${frac('1','y')} = ${frac('1','6')}</span> suy ra <span class="m-inline">x &gt; 6 ⇒ x ≥ 7</span>; mặt khác <span class="m-inline">${frac('1','6')} = ${frac('1','x')} + ${frac('1','y')} ≤ ${frac('2','x')} ⇒ x ≤ 12</span>.</p>
          <p>Rút <span class="m-inline">y = ${frac('6x','x − 6')} = 6 + ${frac('36','x − 6')}</span> (hợp lệ vì <code>x ≥ 7 ⇒ x − 6 ≠ 0</code>) và thử 6 giá trị <span class="m-inline">x ∈ {7, 8, 9, 10, 11, 12}</span>: thu được 5 nghiệm nguyên thỏa <span class="m-inline">x ≤ y</span> là <code>(7, 42), (8, 24), (9, 18), (10, 15)</code> (loại <code>x = 11</code>) và nghiệm đối xứng <code>(12, 12)</code>. Đảo hoán vị 4 cặp có <code>x &lt; y</code> và giữ nguyên <code>(12, 12)</code> cho đúng <span class="m-inline">4 × 2 + 1 = <b>9 cặp nghiệm</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Vì <span class="m-inline">x, y &gt; 0</span> thỏa <span class="m-inline">xy = 6x + 6y</span> nên chắc chắn <span class="m-inline">x &gt; 6</span> và <span class="m-inline">y &gt; 6</span>. Vẽ hình chữ nhật lớn kích thước <code>x × y</code> (diện tích <code>xy</code>): cắt dọc một dải rộng <code>6</code> (diện tích <code>6y</code>) và cắt ngang một dải cao <code>6</code> (diện tích <code>6x</code>).</p>
          <p>Hai dải này chồng lên nhau tại góc một ô vuông <code>6 × 6 = 36</code>, và phần còn thừa lại ở góc đối diện là hình chữ nhật <code>(x − 6)(y − 6)</code>. Theo bảo toàn diện tích: <span class="m-inline">xy = 6x + 6y − 36 + (x − 6)(y − 6)</span>. Kết hợp phương trình <span class="m-inline">xy = 6x + 6y</span> suy ra ngay <span class="m-inline">(x − 6)(y − 6) = 36</span>! Số <code>36 = 2²·3²</code> có 9 ước nguyên dương, mỗi ước <code>d</code> cho <span class="m-inline">(x, y) = (6 + d, 6 + 36/d)</span> đều nguyên dương ⇒ Có đúng <b>9 cặp nghiệm</b>!</p>
        `
      }
    },
    trapHtml: `
      <div class="trap-title">⚠ Hai cái bẫy chí mạng trong bài thi HSG Số học SFFT!</div>
      <b>1. Đếm đôi nhầm nghiệm đối xứng:</b> Khi giả sử <code>x ≤ y</code> ra 5 cặp, cặp <code>(12, 12)</code> có <code>x = y</code> chỉ sinh ra 1 nghiệm nên tổng là <code>4×2 + 1 = 9</code> (chứ không phải <code>5×2 = 10</code>!).<br/>
      <b>2. Bẫy điều kiện mẫu khác 0 khi đề mở rộng sang tập số nguyên <code>x, y ∈ ℤ</code>:</b> Nếu hỏi nghiệm nguyên <code>ℤ</code>, phương trình <code>(x−6)(y−6) = 36</code> có 18 cặp ước (9 dương + 9 âm), NHƯNG cặp ước âm <code>(−6) × (−6) = 36</code> cho <code>(x, y) = (0, 0)</code> <b>vi phạm điều kiện xác định <code>x ≠ 0, y ≠ 0</code></b> nên phải loại, chỉ còn <code>17</code> nghiệm nguyên!
    `
  });

  patch('302-4', {
    solutionHtml: `
      <p><b>Bước 1 (Quy đồng &amp; phân tích nhân tử SFFT không nhầm hệ số chéo):</b> Với <span class="m-inline">x, y ∈ ℤ⁺</span> (đã thỏa <code>x ≠ 0, y ≠ 0</code>), nhân cả hai vế với <code>4xy</code>:</p>
      <div class="math-block">4y + 8x = xy &nbsp;⇔&nbsp; xy − 8x − 4y = 0</div>
      <p>Nhóm 2 hạng tử đầu <span class="m-inline">x(y − 8) − 4y = 0</span>: để xuất hiện nhân tử chung <code>(y − 8)</code> ở hạng tử sau, ta cộng bù <span class="m-inline">(−4) × (−8) = +32</span> vào cả hai vế:</p>
      <div class="math-block">x(y − 8) − 4(y − 8) = 32 &nbsp;⇔&nbsp; (x − 4)(y − 8) = 32</div>
      <p><b>Bước 2 (Tìm cực đại của tổng <code>x + y</code> và trả về nghiệm gốc):</b> Vì <span class="m-inline">1/x &lt; 1/4 ⇒ x &gt; 4</span> và <span class="m-inline">2/y &lt; 1/4 ⇒ y &gt; 8</span>, đặt <span class="m-inline">u = x − 4 ≥ 1</span>, <span class="m-inline">v = y − 8 ≥ 1</span> với <span class="m-inline">u · v = 32</span>. Khi đó <span class="m-inline">x + y = 12 + (u + v)</span>. Do <span class="m-inline">u ≥ 1, v ≥ 1</span> nên <span class="m-inline">(u − 1)(v − 1) ≥ 0 ⇔ uv − (u + v) + 1 ≥ 0 ⇔ u + v ≤ uv + 1 = 33</span>!</p>
      <p>Dấu <code>"="</code> đạt được tại hai cặp nghiệm nguyên dương:<br/>
      • <code>(u, v) = (1, 32) ⇒ (x, y) = (5, 40)</code> (thử lại: <code>1/5 + 2/40 = 1/4</code> ✓, tổng <code>5 + 40 = 45</code>);<br/>
      • <code>(u, v) = (32, 1) ⇒ (x, y) = (36, 9)</code> (thử lại: <code>1/36 + 2/9 = 9/36 = 1/4</code> ✓, tổng <code>36 + 9 = 45</code>).<br/>
      Vậy giá trị lớn nhất của <code>x + y</code> là <span class="m-inline">12 + 33 = <b>45</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Rút ẩn <code>y</code> theo <code>x</code> và lập bảng vét cạn 6 ước dương của 32):</b><br/>
      Từ <span class="m-inline">y(x − 4) = 8x</span> (với <code>x &gt; 4</code>), chia đa thức được <span class="m-inline">y = ${frac('8(x − 4) + 32','x − 4')} = 8 + ${frac('32','x − 4')}</span>. Vì <span class="m-inline">32 = 2⁵</span> chỉ có đúng 6 ước dương <code>d = x − 4 ∈ {1, 2, 4, 8, 16, 32}</code>, bảng 6 cặp nghiệm <code>(x, y)</code> và tổng <code>x + y</code> là:<br/>
      • <code>d = 1</code>: <b><code>(5, 40) → tổng 45</code></b> ★; &nbsp; • <code>d = 2</code>: <code>(6, 24) → 30</code>; &nbsp; • <code>d = 4</code>: <code>(8, 16) → 24</code>;<br/>
      • <code>d = 8</code>: <code>(12, 12) → 24</code>; &nbsp; • <code>d = 16</code>: <code>(20, 10) → 30</code>; &nbsp; • <code>d = 32</code>: <b><code>(36, 9) → tổng 45</code></b> ★.<br/>
      Nhìn bảng thấy ngay <code>max(x + y) = <b>45</b></code> (và <code>min(x + y) = 24</code>)!</p>
    `
  });

  // 303-1..4: Chứng minh Bổ đề Cát tuyến diện tích chuẩn tự luận Lớp 8 VN, TÁCH SẠCH 303-2 KHÔNG PHỤ THUỘC ĐỀ 1, và THỨ TỰ ĐIỂM A-R-P-D + THALES THUẦN LỚP 8 Ở 303-4!
  patch('303-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p><b>Chuẩn trình bày tự luận Học sinh giỏi Lớp 8 Việt Nam (Chứng minh đầy đủ Bổ đề Tỉ số Diện tích):</b></p>
          <p>• <b>Chứng minh bổ đề cát tuyến <code>A–P–D</code>:</b> Vì <code>△ABD</code> và <code>△ACD</code> chung đường cao từ <code>A</code>, còn <code>△PBD</code> và <code>△PCD</code> chung đường cao từ <code>P</code> xuống <code>BC</code>, theo tính chất dãy tỉ số bằng nhau:</p>
          <div class="math-block">${frac('BD','DC')} = ${frac('S(ABD)','S(ACD)')} = ${frac('S(PBD)','S(PCD)')} = ${frac('S(ABD) − S(PBD)','S(ACD) − S(PCD)')} = ${frac('S(PAB)','S(PCA)')}</div>
          <p>• <b>Áp dụng vào bài toán:</b> Đặt <span class="m-inline">S₁ = S(PBC), S₂ = S(PCA), S₃ = S(PAB)</span> (<span class="m-inline">S₁ + S₂ + S₃ = 120</span>). Ta có <span class="m-inline">${frac('S₃','S₂')} = ${frac('BD','DC')} = ${frac('1','2')} ⇒ S₂ = 2S₃</span>; hoàn toàn tương tự qua cát tuyến <code>B–P–E</code>: <span class="m-inline">${frac('S₃','S₁')} = ${frac('AE','EC')} = 3 ⇒ S₃ = 3S₁ ⇒ S₂ = 6S₁</span>.<br/>
          Từ <span class="m-inline">S₁ + 6S₁ + 3S₁ = 10S₁ = 120 ⇒ S₁ = 12 cm²</span> ⇒ <span class="m-inline">S(ABP) = S₃ = 3 × 12 = <b>36 cm²</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Cách chứng minh thuần Thales Lớp 8 (hoặc Định lý Menelaus):</b> Từ <code>E</code> kẻ <code>EK ∥ BC</code> cắt <code>AD</code> tại <code>K</code>. Theo Định lý Thales trong <code>△ADC</code> (<span class="m-inline">AE/EC = 3/1, AE/AC = 3/4</span>): <span class="m-inline">AK/KD = 3 ⇒ KD = ¼ AD</span> và <span class="m-inline">EK/DC = 3/4 ⇒ EK = ¾ DC = ¾(2·BD) = ${frac('3','2')}BD</span>.</p>
          <p>Trong đồng hồ cát <code>EK ∥ BD</code> qua giao điểm <code>P</code>: <span class="m-inline">${frac('PD','PK')} = ${frac('BD','EK')} = ${frac('2','3')} ⇒ PD = ${frac('2','5')}KD = ${frac('2','5')} · ${frac('1','4')}AD = ${frac('1','10')}AD ⇒ ${frac('AP','AD')} = ${frac('9','10')}</span>. Vì <span class="m-inline">S(ABD) = ${frac('1','1+2')} × 120 = 40 cm²</span> nên <span class="m-inline">S(ABP) = ${frac('9','10')} × 40 = <b>36 cm²</b></span>!</p>
        `
      }
    }
  });

  patch('303-2', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh Bổ đề Tỉ số Diện tích tự chứa — Không dùng dữ kiện bài trước, chuẩn tự luận Lớp 8 VN!):</b> Đặt diện tích tam giác bất kỳ <code>△ABC</code> là <code>S &gt; 0</code>:</p>
      <ul>
        <li>Qua cát tuyến <code>A–P–D</code> cắt <code>BC</code> tại <code>D</code>: <span class="m-inline">${frac('S(PCA)','S(PAB)')} = ${frac('S(ACD) − S(PCD)','S(ABD) − S(PBD)')} = ${frac('DC','BD')} = 2</span>.</li>
        <li>Qua cát tuyến <code>B–P–E</code> cắt <code>CA</code> tại <code>E</code>: <span class="m-inline">${frac('S(PAB)','S(PBC)')} = ${frac('S(BAE) − S(PAE)','S(BCE) − S(PCE)')} = ${frac('AE','EC')} = 3</span>.</li>
      </ul>
      <p><b>Bước 2 (Nhân hai tỉ số nối bắc cầu sang cát tuyến thứ ba <code>C–P–F</code>):</b></p>
      <div class="math-block">${frac('AF','FB')} = ${frac('S(PCA)','S(PBC)')} = ${frac('S(PCA)','S(PAB)')} × ${frac('S(PAB)','S(PBC)')} = 2 × 3 = <b>6</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Định lý Ceva &amp; Cân bằng Trọng tâm Khối lượng Mass Points — Giải nhanh 5 giây cho AMC 10 / MATHCOUNTS):</b><br/>
      • <b>Theo Định lý Ceva</b> cho 3 đường đồng quy <code>AD, BE, CF</code> tại <code>P</code>: <span class="m-inline">${frac('AF','FB')} · ${frac('BD','DC')} · ${frac('CE','EA')} = 1 ⇔ ${frac('AF','FB')} · ${frac('1','2')} · ${frac('1','3')} = 1 ⇒ ${frac('AF','FB')} = <b>6</b></span>.<br/>
      • <b>Theo Mass Points:</b> Đặt <span class="m-inline">m<sub>C</sub> = 3</span> ⇒ cân bằng tại <code>E</code> (<span class="m-inline">AE:EC = 3:1</span>) cho <span class="m-inline">m<sub>A</sub> = 1</span>; cân bằng tại <code>D</code> (<span class="m-inline">BD:DC = 1:2</span>) cho <span class="m-inline">m<sub>B</sub> = 6</span>. Tia <code>CP</code> cắt <code>AB</code> tại tâm khối lượng <code>F</code> nên <span class="m-inline">AF : FB = m<sub>B</sub> : m<sub>A</sub> = 6 : 1 ⇒ <b>6</b></span>!</p>
    `
  });

  patch('303-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Phương pháp Bổ đề Tỉ số Diện tích 3 miền — Chuẩn tự luận Chuyên Toán Việt Nam):</b><br/>
      Đặt <span class="m-inline">S₁ = S(PBC), S₂ = S(PCA), S₃ = S(PAB)</span> (<span class="m-inline">S₁ + S₂ + S₃ = 180</span>). Áp dụng bổ đề hiệu diện tích hai tam giác chung đáy:<br/>
      • Cát tuyến <code>A–P–D</code>: <span class="m-inline">${frac('S₃','S₂')} = ${frac('S(ABD) − S(PBD)','S(ACD) − S(PCD)')} = ${frac('BD','DC')} = ${frac('2','3')} ⇒ S₂ = ${frac('3','2')}S₃</span>.<br/>
      • Cát tuyến <code>B–P–E</code>: <span class="m-inline">${frac('S₁','S₃')} = ${frac('S(BCE) − S(PCE)','S(BAE) − S(PAE)')} = ${frac('CE','EA')} = ${frac('1','2')} ⇒ S₁ = ${frac('1','2')}S₃</span>.<br/>
      Thay vào tổng: <span class="m-inline">${frac('1','2')}S₃ + ${frac('3','2')}S₃ + S₃ = 3S₃ = 180 ⇒ S(ABP) = S₃ = <b>60 cm²</b></span>!</p>
    `
  });

  patch('303-4', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh thuần Định lý Thales Lớp 8 — Đạt điểm tối đa mọi kỳ thi tự luận HSG Việt Nam!):</b> Từ <code>E</code> kẻ <code>EK ∥ BC</code> cắt <code>AD</code> tại <code>K</code>. Vì <span class="m-inline">BD : DC = CE : EA = AF : FB = 1 : 2</span> nên trong <code>△ADC</code> (<span class="m-inline">AE/AC = 2/3, AE/EC = 2</span>):</p>
      <div class="math-block">${frac('EK','DC')} = ${frac('2','3')} ⇒ EK = ${frac('2','3')}DC = ${frac('4','3')}BD, &nbsp;&nbsp; ${frac('AK','KD')} = 2 ⇒ KD = ${frac('1','3')}AD</div>
      <p>Xét đồng hồ cát <code>EK ∥ BD</code> cắt nhau tại <code>P</code>: <span class="m-inline">${frac('PD','PK')} = ${frac('BD','EK')} = ${frac('3','4')} ⇒ PD = ${frac('3','7')}KD = ${frac('1','7')}AD</span>, suy ra <span class="m-inline">AP = ${frac('6','7')}AD</span>. Do <span class="m-inline">S(ABD) = ${frac('1','3')}S<sub>ABC</sub></span> nên <span class="m-inline">S(ABP) = ${frac('6','7')}S(ABD) = ${frac('2','7')}S<sub>ABC</sub></span> (và <span class="m-inline">S(BDP) = ${frac('1','21')}S<sub>ABC</sub></span>). Hoàn toàn tương tự theo hoán vị vòng quanh, <span class="m-inline">S(BCQ) = S(CAR) = ${frac('2','7')}S<sub>ABC</sub></span> và tại giao điểm <code>R = AD ∩ CF</code> ta có <span class="m-inline">S(CAR) = ${frac('2','7')}S<sub>ABC</sub></span> trong khi <span class="m-inline">S(CAD) = ${frac('2','3')}S<sub>ABC</sub> ⇒ ${frac('AR','AD')} = ${frac('2/7','2/3')} = ${frac('3','7')}</span>!</p>
      <p><b>Bước 2 (Kiểm tra chặt chẽ thứ tự 4 điểm <code>A – R – P – D</code> để khẳng định 3 tam giác viền rời nhau!):</b> Vì <span class="m-inline">AR = ${frac('3','7')}AD &lt; ${frac('6','7')}AD = AP</span> nên trên đoạn <code>AD</code> bốn điểm xếp đúng thứ tự <b><code>A – R – P – D</code></b>! Nhờ đó ba tam giác viền <code>△ABP</code>, <code>△BCQ</code>, <code>△CAR</code> nằm tách biệt hoàn toàn (không chồng lấn lên nhau) và bao kín quanh <code>△PQR</code>:</p>
      <div class="math-block">S(PQR) = S<sub>ABC</sub> − 3 · (${frac('2','7')} S<sub>ABC</sub>) = ${frac('1','7')} × 140 = <b>20 cm²</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Bù trừ Diện tích Feynman <code>S − (S₁ + S₂ + S₃) + 3·S<sub>góc</sub></code> &amp; Định lý Routh tổng quát):</b><br/>
      • <b>Góc nhìn Bù trừ Feynman:</b> Khi cắt bỏ ba tam giác lớn <span class="m-inline">△ABD, △BCE, △CAF</span> (mỗi tam giác diện tích <span class="m-inline">${frac('1','3')}S</span>, tổng bằng đúng <span class="m-inline">S</span>) khỏi <code>△ABC</code>, ba tam giác nhỏ ở góc <span class="m-inline">△BDP, △CEQ, △AFR</span> (mỗi tam giác bằng <span class="m-inline">${frac('1','21')}S</span> và đôi một rời nhau do <span class="m-inline">AR = ${frac('3','7')}AD, PD = ${frac('1','7')}AD</span>) bị cắt đi 2 lần! Cộng bù lại 3 góc đó: <span class="m-inline">S(PQR) = S − S + 3 × ${frac('1','21')}S = ${frac('1','7')}S = <b>20 cm²</b></span>.<br/>
      • <b>Kiểm chứng bằng Định lý Routh tổng quát</b> với tỉ số <span class="m-inline">x = y = z = ${frac('BD','DC')} = ${frac('1','2')}</span>:<br/>
      <span class="m-inline">${frac('S(PQR)','S(ABC)')} = ${frac('(xyz − 1)²','(xy + y + 1)(yz + z + 1)(zx + x + 1)')} = ${frac('(1/8 − 1)²','(1/4 + 1/2 + 1)³')} = ${frac('49/64','343/64')} = ${frac('1','7')} ⇒ <b>20 cm²</b></span>!</p>
    `
  });

  // 304-1..4: Điều kiện phân bố đều + độc lập của Xác suất Hình học 2D & Phép biến đổi tuyến tính bảo toàn diện tích Viviani 304-4
  patch('304-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Cơ sở Xác suất Hình học 2 chiều):</b> Gọi <code>x, y ∈ [0, 60]</code> (phút sau 14:00) là thời điểm đến của hai bạn. Vì hai bạn đến <b>ngẫu nhiên theo phân bố đều liên tục</b> và <b>độc lập với nhau</b>, nên điểm <code>(x, y)</code> phân bố đều trên hình vuông <span class="m-inline">Ω = [0, 60]²</span> có diện tích <span class="m-inline">S<sub>Ω</sub> = 60² = 3600</span> — cho phép tính xác suất bằng tỉ số diện tích!</p>
          <p><b>Bước 2 (Tính diện tích miền gặp nhau <code>|x − y| ≤ 15</code> qua phần bù):</b> Phần <i>không gặp nhau</i> (<span class="m-inline">|x − y| &gt; 15</span>) gồm hai tam giác vuông cân rời nhau ở hai góc (<code>y &gt; x + 15</code> và <code>x &gt; y + 15</code>, đường biên <code>|x − y| = 15</code> có diện tích bằng <code>0</code>), mỗi tam giác có cạnh góc vuông <code>60 − 15 = 45</code>. Ghép hai tam giác góc lại được đúng một hình vuông cạnh <code>45</code>:</p>
          <div class="math-block">P = 1 − ${frac('45²','60²')} = 1 − (${frac('3','4')})² = 1 − ${frac('9','16')} = <b>${frac('7','16')}</b></div>
        `
      },
      1: {
        bodyHtml: `
          <p>Lấy <code>15 phút</code> làm 1 đơn vị thời gian mới (<span class="m-inline">u = x/15, v = y/15</span>): hình vuông không gian mẫu thu gọn về lưới <code>4 × 4 = 16</code> ô vuông đơn vị, điều kiện gặp nhau là <span class="m-inline">|u − v| ≤ 1</span>.</p>
          <p>Hai tam giác vuông không gặp ở hai góc mỗi tam giác có hai cạnh góc vuông bằng <span class="m-inline">4 − 1 = 3</span> đơn vị ⇒ Tổng diện tích phần bù là <span class="m-inline">2 × (½ × 3 × 3) = 9</span> ô đơn vị ⇒ Diện tích dải lục giác gặp nhau ở giữa là <span class="m-inline">16 − 9 = 7</span> ô ⇒ Xác suất bằng <b>7/16</b>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Liên hệ Thuật toán Mô phỏng Monte Carlo trong Khoa học Dữ liệu:</b> Khi gặp miền ràng buộc phức tạp khó tính tích phân tay, lập trình viên sinh <code>N = 1,000,000</code> cặp số thực ngẫu nhiên đều độc lập <code>x, y ~ Uniform(0, 60)</code> và đếm tỉ lệ cặp thỏa <code>|x − y| ≤ 15</code>. Theo Luật Số Lớn, tần suất thực nghiệm hội tụ ổn định quanh giá trị lý thuyết <span class="m-inline">7 / 16 = <b>0.4375</b></span> (sai số cỡ <span class="m-inline">1/√N ≈ 0.0005</span>), giúp kiểm chứng kết quả giải tích <b>7/16</b>!</p>
        `
      }
    }
  });

  patch('304-2', {
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập không gian mẫu phân bố đều 2D):</b> Vì <code>x</code> và <code>y</code> được chọn ngẫu nhiên theo phân bố đều liên tục và độc lập trên đoạn <code>[0, 6]</code>, điểm <code>(x, y)</code> phân bố đều trên hình vuông <span class="m-inline">Ω = [0, 6] × [0, 6]</span> có diện tích <span class="m-inline">S<sub>Ω</sub> = 6 × 6 = 36</span>.</p>
      <p><b>Bước 2 (Tính qua miền phần bù <code>x + y &lt; 4</code>):</b> Trong góc phần tư thứ nhất <code>x ≥ 0, y ≥ 0</code>, miền <span class="m-inline">x + y &lt; 4</span> là tam giác vuông tại gốc <code>O(0,0)</code> cắt hai trục tại <code>(4,0)</code> và <code>(0,4)</code> (nằm trọn trong hình vuông vì <code>4 &lt; 6</code>; đoạn thẳng biên <code>x + y = 4</code> có diện tích bằng <code>0</code> nên không ảnh hưởng xác suất liên tục). Diện tích phần bù là <span class="m-inline">S<sub>bù</sub> = ½ × 4 × 4 = 8</span>.</p>
      <p><b>Bước 3:</b> Xác suất cần tìm là <span class="m-inline">P = 1 − ${frac('8','36')} = ${frac('28','36')} = <b>${frac('7','9')}</b></span>.</p>
    `
  });

  patch('304-4', {
    solutionHtml: `
      <p><b>Bước 1 (Không gian mẫu phân bố đều trên <code>[0, 1]²</code> &amp; đối xứng hai nửa):</b> Gọi <code>x, y ∈ [0, 1]</code> là hai điểm bẻ độc lập và phân bố đều trên thanh gỗ <code>[0, 1]</code> ⇒ Điểm <code>(x, y)</code> phân bố đều trên hình vuông đơn vị <span class="m-inline">Ω = [0, 1]²</span> (diện tích <code>1</code>). Đường chéo suy biến <code>x = y</code> có diện tích bằng <code>0</code> và chia hình vuông thành hai nửa đối xứng nhau (<code>x &lt; y</code> và <code>y &lt; x</code>) có xác suất hoàn toàn như nhau.</p>
      <p><b>Bước 2 (Giải hệ bất đẳng thức tam giác trên nửa <code>0 &lt; x &lt; y &lt; 1</code>):</b> Ba đoạn gỗ có độ dài <span class="m-inline">a = x</span>, <span class="m-inline">b = y − x</span>, <span class="m-inline">c = 1 − y</span> (tổng bằng <code>1</code>). Ba đoạn dương có tổng bằng <code>1</code> lập thành 3 cạnh tam giác <b>khi và chỉ khi mỗi đoạn đều nhỏ hơn nửa chu vi <code>1/2</code></b> (vì <span class="m-inline">a &lt; b + c ⇔ 2a &lt; a + b + c = 1 ⇔ a &lt; ½</span>):</p>
      <div class="math-block">x &lt; ${frac('1','2')}, &nbsp;&nbsp; y − x &lt; ${frac('1','2')}, &nbsp;&nbsp; 1 − y &lt; ${frac('1','2')} (⇔ y &gt; ${frac('1','2')})</div>
      <p>Trong tam giác <span class="m-inline">0 &lt; x &lt; y &lt; 1</span> (diện tích <code>1/2</code>), ba bất đẳng thức trên giới hạn đúng <b>tam giác trung bình</b> nối 3 trung điểm <code>(0, ½), (½, ½), (½, 1)</code> có diện tích bằng <span class="m-inline">¼ × ½ = ⅛</span> (tương tự nửa <code>y &lt; x</code> cũng có tam giác đối xứng diện tích <code>1/8</code>). Vậy xác suất là <span class="m-inline">P = ${frac('1/8 + 1/8','1')} = <b>${frac('1','4')}</b></span>!</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phép Ánh Xạ Tuyến Tính Bảo Toàn Tỉ Số Diện Tích Lên Tam Giác Đều Viviani):</b><br/>
      • Trên miền <span class="m-inline">T = {(x, y) : 0 &lt; x &lt; y &lt; 1}</span> (với <code>(x, y)</code> phân bố đều), phép đổi biến <span class="m-inline">(a, b, c) = (x, y − x, 1 − y)</span> là một <b>phép biến đổi tuyến tính khả nghịch</b> (phép trượt <code>(x, y) ↦ (x, y − x)</code> bảo toàn nguyên vẹn diện tích mọi tam giác con!), nên điểm có tọa độ khoảng cách Viviani <code>(a, b, c)</code> tới 3 cạnh của một tam giác đều chiều cao <code>1</code> cũng <b>phân bố đều</b> trên toàn bộ tam giác đều đó! <i>(Lưu ý quan trọng: nếu bẻ tuần tự thì vẫn có <code>a+b+c=1</code> nhưng phép biến đổi không tuyến tính nên điểm không phân bố đều trên tam giác Viviani!).</i><br/>
      • Trong tam giác đều chiều cao <code>1</code>, miền <span class="m-inline">a &lt; ½, b &lt; ½, c &lt; ½</span> chính là <b>1 trong 4 tam giác đều con bằng nhau</b> tạo bởi 3 đường trung bình ⇒ Chiếm đúng tỉ lệ diện tích <b><code>1/4</code></b>!</p>
    `
  });

  // 305-1, 305-3, 305-4: Tìm điểm rơi sơ cấp Lớp 8 không dùng đạo hàm, chốt dấu '=' ở 305-3 Sol 2, và làm sáng 100% đánh giá cùng chiều ở 305-4!
  patch('305-1', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao không áp dụng AM-GM thô ngay cho hai phân thức?</b> Nếu lấy <span class="m-inline">${frac('4','x')} + ${frac('9','y')} ≥ 2√(${frac('36','xy')}) = ${frac('12','√(xy)')}</span> rồi thay <span class="m-inline">xy ≤ (${frac('5','2')})²</span> thì hai dấu <code>"="</code> xung đột nhau (<span class="m-inline">4/x = 9/y ⇔ y/x = 3/2</span> khác hẳn <span class="m-inline">x = y = 2.5</span>), cho cận dưới lỏng và sai!</li>
        <li><b>Kỹ thuật Tìm Điểm Rơi Sơ Cấp 100% Lớp 8 (Cân bằng hệ số AM-GM):</b> Vì giả thiết là <span class="m-inline">1·x + 1·y = 5</span>, ta ghép thêm cùng hệ số <span class="m-inline">k &gt; 0</span>: <span class="m-inline">(${frac('4','x')} + kx) + (${frac('9','y')} + ky)</span>. Để hai cặp xảy ra dấu <code>"="</code> đồng thời, cần <span class="m-inline">${frac('4','x')} = kx ⇒ x² = ${frac('4','k')}</span> và <span class="m-inline">${frac('9','y')} = ky ⇒ y² = ${frac('9','k')}</span> ⇒ Chia vế ra ngay <span class="m-inline">${frac('x','y')} = ${frac('√4','√9')} = ${frac('2','3')}</span>! Kết hợp <span class="m-inline">x + y = 5</span> chốt điểm rơi <b><code>x = 2, y = 3</code></b> và <span class="m-inline">k = 4/2² = 1</span>!</li>
      </ol>
    `
  });

  patch('305-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Kỹ thuật Ghép Cặp AM-GM Cân Bằng Hệ Số — Cách tự tìm ra hệ số ghép không cần Titu):</b><br/>
      • <i>Bước tìm điểm rơi ngoài nháp:</i> Vì giả thiết là <span class="m-inline">1·a + 2·b = 8</span> (hệ số <code>1 : 2</code>), ta ghép <span class="m-inline">(${frac('2','a')} + k·a) + (${frac('9','b')} + k·2b)</span>. Điều kiện dấu <code>"="</code> cho <span class="m-inline">ka² = 2</span> và <span class="m-inline">2kb² = 9 ⇒ ${frac('a²','b²')} = ${frac('4','9')} ⇒ ${frac('a','b')} = ${frac('2','3')}</span>. Thay vào <span class="m-inline">a + 2b = 8</span> tìm ra ngay điểm rơi <code>a = 2, b = 3</code> và hệ số <span class="m-inline">k = 2/2² = ½</span>!<br/>
      • <i>Trình bày bài giải chuẩn:</i> Với <span class="m-inline">a, b &gt; 0</span>, áp dụng BĐT AM-GM cho hai số dương:<br/>
      <span class="m-inline">${frac('2','a')} + ${frac('a','2')} ≥ 2√(${frac('2','a')} · ${frac('a','2')}) = 2</span> &nbsp; và &nbsp; <span class="m-inline">${frac('9','b')} + b ≥ 2√(${frac('9','b')} · b) = 6</span>.<br/>
      Cộng vế theo vế: <span class="m-inline">Q + ${frac('a + 2b','2')} ≥ 8 ⇒ Q ≥ 8 − ${frac('8','2')} = <b>4</b></span>.<br/>
      Dấu <code>"="</code> xảy ra khi và chỉ khi <span class="m-inline">${frac('2','a')} = ${frac('a','2')}</span>, <span class="m-inline">${frac('9','b')} = b</span> và <span class="m-inline">a + 2b = 8 ⇔ a = 2, b = 3</span>. Vậy <span class="m-inline">Q<sub>min</sub> = <b>4</b></span>!</p>
    `
  });

  patch('305-4', {
    solutionHtml: `
      <p><b>Bước 1 (Dự đoán điểm rơi đối xứng <code>x = y = 1</code> &amp; phát hiện hai cụm CÙNG CHIỀU cực tiểu!):</b> Với <span class="m-inline">x, y &gt; 0</span> thỏa <span class="m-inline">x + y = 2</span>, ta đánh giá riêng từng cụm trong <span class="m-inline">S = (x² + y²) + ${frac('5','xy')}</span>:</p>
      <ul>
        <li><b>Cụm 1:</b> Vì <span class="m-inline">(x − y)² ≥ 0 ⇔ 2(x² + y²) ≥ (x + y)²</span> nên <span class="m-inline">x² + y² ≥ ${frac('(x + y)²','2')} = ${frac('2²','2')} = 2</span> (đạt nhỏ nhất bằng <code>2</code> tại <code>x = y = 1</code>).</li>
        <li><b>Cụm 2:</b> Theo AM-GM, <span class="m-inline">0 &lt; xy ≤ (${frac('x + y','2')})² = 1</span>. Nghịch đảo hai vế dương làm đổi chiều bất đẳng thức: <span class="m-inline">${frac('5','xy')} ≥ ${frac('5','1')} = 5</span> (cũng đạt nhỏ nhất bằng <code>5</code> tại <code>x = y = 1</code>!).</li>
      </ul>
      <p><b>Bước 2 (Cộng hai bất đẳng thức cùng chiều):</b></p>
      <div class="math-block">S = (x² + y²) + ${frac('5','xy')} ≥ 2 + 5 = <b>7</b></div>
      <p>Dấu <code>"="</code> đồng thời xảy ra khi và chỉ khi <code>x = y = 1</code>. Vậy <span class="m-inline">S<sub>min</sub> = <b>7</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Đặt ẩn phụ <span class="m-inline">t = xy ∈ (0, 1]</span> &amp; So sánh với bài toán Ngược chiều <span class="m-inline">xy + 5/(xy)</span>):</b><br/>
      • Đặt <span class="m-inline">t = xy</span> (<span class="m-inline">0 &lt; t ≤ 1</span>). Vì <span class="m-inline">x² + y² = (x + y)² − 2xy = 4 − 2t</span> nên <span class="m-inline">S = 4 − 2t + ${frac('5','t')}</span>. Với <span class="m-inline">0 &lt; t ≤ 1</span> ta có <span class="m-inline">−2t ≥ −2</span> và <span class="m-inline">${frac('5','t')} ≥ 5</span> (hoặc viết hiệu trực tiếp <span class="m-inline">S − 7 = (4 − 2t + ${frac('5','t')}) − 7 = ${frac('(1 − t)(5 + 2t)','t')} ≥ 0</span> với mọi <span class="m-inline">0 &lt; t ≤ 1</span>!) ⇒ <span class="m-inline">S ≥ <b>7</b></span> ngay lập tức!<br/>
      • <i>Mở rộng cực hay cho đề Chuyên:</i> Khi nào mới BẮT BUỘC phải tách điểm rơi <span class="m-inline">${frac('5','t')} = ${frac('1','t')} + ${frac('4','t')}</span>? Đó là khi đề hỏi <span class="m-inline">M = xy + ${frac('5','xy')} = t + ${frac('5','t')}</span> (hai hạng tử <code>+t</code> và <code>+5/t</code> ngược chiều biến thiên trên <code>(0, 1]</code>!): khi đó ta mới tách <span class="m-inline">(t + ${frac('1','t')}) + ${frac('4','t')} ≥ 2 + 4 = 6</span> tại <code>t = 1</code>!</p>
    `
  });

  // 306-1..4: Chứng minh quy nạp đủ 2 tính chất P-position & tính duy nhất nước đi đầu ở 306-1, 306-2, 306-4
  patch('306-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Định nghĩa &amp; Chứng minh chặt chẽ 2 chiều cho Tập Trạng Thái Thua <code>L = {5q}</code>):</b> Gọi <code>L</code> là tập các số sỏi chia hết cho <code>5</code> (<span class="m-inline">n = 5q, q ∈ ℕ</span>) và <code>W</code> là tập các số sỏi không chia hết cho <code>5</code>. Ta chứng minh mọi vị trí thuộc <code>L</code> là trạng thái Thua của người sắp tới lượt:</p>
          <ul>
            <li><b>Đích kết thúc:</b> <code>n = 0 ∈ L</code> (đến lượt mà hết sỏi là thua ngay), và mỗi lượt số sỏi giảm ≥ 1 nên trò chơi chắc chắn kết thúc hữu hạn.</li>
            <li><b>Tính chất 1 (Mọi nước đi từ <code>L</code> đều rơi vào <code>W</code>):</b> Từ <span class="m-inline">n = 5q &gt; 0</span>, dù người đi bốc <span class="m-inline">k ∈ {1, 2, 3, 4}</span> viên thì số sỏi còn lại <span class="m-inline">5q − k</span> không bao giờ chia hết cho 5 (luôn thuộc <code>W</code>).</li>
            <li><b>Tính chất 2 (Từ mọi <code>W</code> luôn có nước đi duy nhất đưa đối thủ vào <code>L</code>):</b> Từ <span class="m-inline">n = 5q + r ∈ W</span> (với số dư <span class="m-inline">r ∈ {1, 2, 3, 4}</span>), người đi chỉ cần bốc đúng <span class="m-inline">k = r ∈ {1..4}</span> viên (luôn hợp lệ vì <code>r ≤ n</code>) sẽ để lại <span class="m-inline">5q ∈ L</span>!</li>
          </ul>
          <p><b>Bước 2 (Áp dụng cho <code>2026</code> &amp; chứng minh tính duy nhất):</b> Vì <span class="m-inline">2026 = 5 × 405 + 1</span> (<code>r = 1</code>), ở lượt đầu tiên An <b>bắt buộc phải bốc đúng 1 viên</b> để đẩy Bình vào mốc thua <code>2025 ⋮ 5</code> (nếu An bốc 2, 3 hoặc 4 viên để lại 2024, 2023, 2022 ∈ W thì Bình mới là người thắng!).</p>
        `
      }
    }
  });

  patch('306-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Định lý Bouton — Phép Cộng Nhị Phân Không Nhớ Nim-Sum XOR &amp; Tính Duy Nhất):</b><br/>
      • Trong Lý thuyết Trò chơi Tổ hợp, trạng thái nhiều đống sỏi là trạng thái Thua (<code>P-position</code>) khi và chỉ khi tổng XOR nhị phân các đống bằng <code>0</code>. Với <b>2 đống sỏi <code>(a, b)</code></b>: <span class="m-inline">a ⊕ b = 0</span> xảy ra khi và chỉ khi ở mọi cột bit nhị phân, hai bit của <code>a</code> và <code>b</code> giống hệt nhau ⇔ <b><code>a = b</code></b>!<br/>
      • Xuất phát từ <code>(15, 9)</code> (<span class="m-inline">1111₂ ⊕ 1001₂ = 0110₂ = 6 ≠ 0</span>): muốn đưa về hai đống bằng nhau chỉ bằng 1 nước bốc, vì chỉ được giảm số sỏi một đống (không được tăng đống 9 lên 15!) nên nước đi thắng <b>duy nhất</b> của An ở lượt 1 là rút từ đống 15 xuống 9, tức bốc đúng <span class="m-inline">15 − 9 = <b>6 viên</b></span>!</p>
    `
  });

  patch('306-4', {
    solutionHtml: `
      <p><b>Bước 1 (Khám phá số dư của lũy thừa 2 khi chia cho 3):</b> Vì <span class="m-inline">2 ≡ −1 (mod 3)</span> nên với mọi số tự nhiên <span class="m-inline">k ≥ 0</span> ta luôn có <span class="m-inline">2<sup>k</sup> ≡ (−1)<sup>k</sup> ∈ {1, −1} (mod 3)</span> — nghĩa là <b>không có bất kỳ lũy thừa nào của 2 chia hết cho 3</b>! Cụ thể: <code>k</code> chẵn cho <span class="m-inline">2<sup>k</sup> ≡ 1 (mod 3)</span> (nhỏ nhất là <span class="m-inline">2⁰ = 1</span>); <code>k</code> lẻ cho <span class="m-inline">2<sup>k</sup> ≡ 2 (mod 3)</span> (nhỏ nhất là <span class="m-inline">2¹ = 2</span>).</p>
      <p><b>Bước 2 (Chứng minh đủ 2 chiều cho Tập Trạng Thái Thua <code>L = {3q}</code>):</b></p>
      <ul>
        <li>Đích <code>0 ∈ L</code> là trạng thái thua. Từ mọi <span class="m-inline">N = 3q &gt; 0</span>, bốc bất kỳ <span class="m-inline">2<sup>k</sup></span> viên nào cũng để lại <span class="m-inline">3q − 2<sup>k</sup> ≢ 0 (mod 3)</span> (sang tập Thắng <code>W</code>).</li>
        <li>Ngược lại từ mọi <span class="m-inline">N ∈ W</span>: nếu <span class="m-inline">N ≡ 1 (mod 3)</span> (nên <span class="m-inline">N ≥ 1</span>) ta bốc <span class="m-inline">2⁰ = 1 ≤ N</span> viên; nếu <span class="m-inline">N ≡ 2 (mod 3)</span> (nên <span class="m-inline">N ≥ 2</span>) ta bốc <span class="m-inline">2¹ = 2 ≤ N</span> viên — luôn hợp lệ và trả đối thủ về bội của 3!</li>
      </ul>
      <p><b>Bước 3:</b> Với <span class="m-inline">N = 2027 = 3 × 675 + 2 ≡ 2 (mod 3)</span>, muốn bốc <b>ít viên nhất</b> ở lượt đầu để để lại bội của 3, ta cần <span class="m-inline">2<sup>k</sup> ≡ 2 (mod 3)</span> nhỏ nhất ⇒ Chọn <code>k = 1</code>, tức bốc đúng <b><code>2¹ = 2</code> viên</b> (còn <code>2025 ⋮ 3</code>).</p>
    `
  });

  // 307-1, 307-2 (SỬA LỖI BỎ SÓT k = 100 => N = 9999!), 307-3, 307-4 (Tách sạch Cách 1 & Cách 2)
  patch('307-1', {
    solPatches: {
      2: {
        bodyHtml: `
          <p>Xây dựng mảng Quy hoạch động <code>dp[k][e][p]</code> (số chuỗi độ dài <code>k</code> từ <code>{1..9}</code> có <code>e</code> vị trí chẵn và <code>p</code> vị trí nguyên tố, chỉ cần theo dõi <code>e, p ∈ {0, 1}</code> vì vượt quá 1 là loại):</p>
          <ul>
            <li><code>k = 1</code>: <code>(0,0)=2</code> <i>({1,9})</i>; <code>(1,0)=3</code> <i>({4,6,8})</i>; <code>(0,1)=3</code> <i>({3,5,7})</i>; <code>(1,1)=1</code> <i>({2})</i>.</li>
            <li>Công thức chuyển cho <code>k → k + 1</code>: <span class="m-inline">dp[k+1][1][1] = 2·dp[k][1][1] + 1·dp[k][0][0] + 3·dp[k][0][1] + 3·dp[k][1][0]</span>.</li>
            <li>Tính tuần tự: <code>k=2 → (0,0)=4, (1,0)=12, (0,1)=12, (1,1)=22</code>; <code>k=3 → (0,0)=8, (1,0)=36, (0,1)=36, (1,1)=120</code>; <code>k=4 → dp[4][1][1] = 2(120) + 1(8) + 3(36) + 3(36) = 240 + 8 + 216 = <b>464</b></code>!</li>
          </ul>
        `
      }
    }
  });

  patch('307-2', {
    thinkingHtml: `
      <ol>
        <li><b>Dịch dữ kiện sang Hằng đẳng thức Hiệu hai bình phương:</b> "Cộng thêm 1 thành số chính phương" nghĩa là <span class="m-inline">N + 1 = k² ⇔ N = k² − 1 = (k − 1)(k + 1)</span>! Với <span class="m-inline">1000 ≤ k² − 1 ≤ 9999 ⇔ 1001 ≤ k² ≤ 10000 ⇔ <b>32 ≤ k ≤ 100</b></span> (cẩn thận không bỏ sót biên trên <code>k = 100</code> cho <code>N = 9999</code>!).</li>
        <li><b>Khóa chữ số tận cùng &amp; điều kiện tích đúng 2 số nguyên tố:</b> Vì <code>N</code> tận cùng bằng <code>99</code> nên <span class="m-inline">k² = N + 1</span> tận cùng bằng <code>00</code> (<span class="m-inline">100 ∣ k² ⇔ 10 ∣ k</span>) ⇒ Chỉ có đúng <b>7 ứng viên tròn chục</b> <span class="m-inline">k ∈ {40, 50, 60, 70, 80, 90, 100}</span>! Do cả <span class="m-inline">k − 1 ≥ 39 &gt; 1</span> và <span class="m-inline">k + 1 &gt; 1</span>, muốn tích <code>(k−1)(k+1)</code> là tích của đúng 2 số nguyên tố thì <b>cả <code>k − 1</code> lẫn <code>k + 1</code> đều phải là số nguyên tố (cặp số nguyên tố sinh đôi)</b>!</li>
      </ol>
    `,
    hints: [
      'Gọi số 4 chữ số cần tìm là <code>N</code>. Vì <code>N</code> tận cùng bằng <code>99</code> và <code>N + 1 = k²</code> là số chính phương, nên <code>k²</code> tận cùng bằng <code>00</code> (chia hết cho <code>100 = 10²</code>) ⇒ Bản thân <code>k</code> phải chia hết cho <code>10</code>!',
      'Từ <span class="m-inline">1000 ≤ k² − 1 ≤ 9999 ⇔ 1001 ≤ k² ≤ 10000</span>, ta có <span class="m-inline">32 ≤ k ≤ 100</span> (nhớ lấy cả biên <code>k = 100</code> vì <code>100² − 1 = 9999</code> vẫn có 4 chữ số!). Vậy chỉ có 7 ứng viên <span class="m-inline">k ∈ {40, 50, 60, 70, 80, 90, 100}</span>.',
      'Viết <span class="m-inline">N = (k − 1)(k + 1)</span>: vì cả hai nhân tử đều <code>≥ 39 &gt; 1</code> nên để <code>N</code> là tích của đúng 2 số nguyên tố thì <b>cả <code>k − 1</code> và <code>k + 1</code> đều phải là số nguyên tố</b>! Hãy dùng tính chia hết cho <code>3</code> (và <code>7</code>) lọc nhanh 7 cặp!'
    ],
    solutionHtml: `
      <p><b>Bước 1 (Biểu diễn dưới dạng tích &amp; xác định đủ 7 ứng viên kể cả biên <code>k = 100</code>):</b> Theo đề bài <span class="m-inline">N + 1 = k² ⇔ N = k² − 1 = (k − 1)(k + 1)</span>. Điều kiện số có 4 chữ số là:</p>
      <div class="math-block">1000 ≤ k² − 1 ≤ 9999 &nbsp;⇔&nbsp; 1001 ≤ k² ≤ 10000 &nbsp;⇔&nbsp; 32 ≤ k ≤ 100</div>
      <p>Vì <code>N</code> tận cùng là <code>99</code> nên <span class="m-inline">k² = N + 1</span> tận cùng là <code>00</code> ⇒ <span class="m-inline">100 = 2²·5² ∣ k² ⇒ 10 ∣ k</span>. Vậy có đúng <b>7 ứng viên</b>: <span class="m-inline">k ∈ {40, 50, 60, 70, 80, 90, 100}</span>.</p>
      <p><b>Bước 2 (Điều kiện cả hai nhân tử cùng nguyên tố &amp; Sàng kiểm tra đủ 7 trường hợp):</b> Với <span class="m-inline">k ≥ 40</span> thì <span class="m-inline">k − 1 ≥ 39 &gt; 1</span> và <span class="m-inline">k + 1 &gt; 1</span>. Nếu một trong hai nhân tử là hợp số (tích của ≥ 2 số nguyên tố) thì <code>N</code> sẽ là tích của ít nhất 3 số nguyên tố (loại). Vậy <b>cả <code>k − 1</code> và <code>k + 1</code> đều phải là số nguyên tố</b>:</p>
      <ul>
        <li><code>k = 40</code>: <code>39 × 41</code> (loại vì <code>39 = 3 × 13</code>); &nbsp; <code>k = 50</code>: <code>49 × 51</code> (loại vì <code>49 = 7²</code>, <code>51 = 3 × 17</code>).</li>
        <li><b><code>k = 60</code>: <code>59 × 61 = 3599</code></b> — cả <code>59</code> và <code>61</code> đều nguyên tố (không chia hết cho 2, 3, 5, 7) ⇒ <b>NHẬN!</b></li>
        <li><code>k = 70</code>: <code>69 × 71</code> (loại vì <code>69 = 3 × 23</code>); &nbsp; <code>k = 80</code>: <code>79 × 81</code> (loại vì <code>81 = 3⁴</code>).</li>
        <li><code>k = 90</code>: <code>89 × 91</code> (loại vì <b>bẫy <code>91 = 7 × 13</code></b>!); &nbsp; <code>k = 100</code> (biên trên!): <code>99 × 101</code> (loại vì <code>99 = 3² × 11</code>).</li>
      </ul>
      <p>Vậy chỉ có duy nhất số <span class="m-inline">N = <b>3599</b></span>, tổng các chữ số là <span class="m-inline">3 + 5 + 9 + 9 = <b>26</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tuyệt kỹ Sàng Bội Của 30 Cho Mọi Cặp Số Nguyên Tố Sinh Đôi <code>(k − 1, k + 1)</code>!):</b><br/>
      • Ba số nguyên liên tiếp <span class="m-inline">(k − 1), k, (k + 1)</span> luôn có đúng một số chia hết cho <code>3</code>. Vì <span class="m-inline">k − 1 ≥ 39 &gt; 3</span> và <span class="m-inline">k + 1 &gt; 3</span> đều là số nguyên tố nên không số nào trong hai số đó chia hết cho 3 ⇒ <b>Bắt buộc số ở giữa <code>k</code> phải chia hết cho <code>3</code></b>!<br/>
      • Kết hợp <code>k</code> chia hết cho <code>10</code> và <code>ƯCLN(3, 10) = 1</code> suy ra <b><code>k</code> phải là bội của <code>30</code></b>!<br/>
      • Trong cả đoạn <code>32 ≤ k ≤ 100</code> (kể cả <code>k = 100</code>!), bội của <code>30</code> chỉ có đúng <b>2 giá trị</b> là <code>k = 60</code> và <code>k = 90</code>! Loại <code>k = 90</code> do <code>91 = 7 × 13</code>, chốt ngay <code>k = 60 ⇒ N = 3599 ⇒ 3 + 5 + 9 + 9 = <b>26</b></code> trong 10 giây!</p>
    `
  });

  patch('307-3', {
    statementHtml: `
      <p><b>[Đề chính thức 2025 AMC 10A – Câu 3]:</b></p>
      <p>Có tất cả bao nhiêu tam giác cân có độ dài ba cạnh đều là <b>số nguyên dương</b>, sao cho cạnh dài nhất (tức giá trị lớn nhất trong độ dài ba cạnh — có thể có 1, 2 hoặc cả 3 cạnh cùng đạt mức lớn nhất này) đúng bằng <b><code>2025</code></b>?</p>
    `
  });

  patch('307-4', {
    solutionHtml: `
      <p><b>Bước 1 (Phân rã mọi hoán vị mất trật tự 4 phần tử thành các chu trình rời nhau):</b> Mỗi cách trao nhầm mũ cho 4 bạn <code>A, B, C, D</code> phân tích duy nhất thành các vòng chu trình khép kín. Vì không ai nhận đúng mũ của mình nên không có chu trình độ dài <code>1</code>; mà số <code>4</code> chỉ phân tích được thành tổng các số nguyên <code>≥ 2</code> theo đúng <b>2 kiểu duy nhất</b> là <code>4 = 2 + 2</code> và <code>4 = 4</code>:</p>
      <ul>
        <li><b>Kiểu 1 (Hai cặp đổi mũ tay đôi <code>2 + 2</code>, ví dụ <code>A ↔ B</code> và <code>C ↔ D</code>):</b> Bạn <code>A</code> có <code>3</code> cách chọn người đổi mũ tay đôi với mình (<code>B, C</code> hoặc <code>D</code>), hai người còn lại tự động đổi mũ cho nhau → Có <b><code>3</code></b> cách.</li>
        <li><b>Kiểu 2 (Một vòng xoay đơn 4 người <code>A → x → y → z → A</code>):</b> Từ <code>A</code> có <code>3</code> cách chọn người nhận mũ của A là <code>x</code>, từ <code>x</code> có <code>2</code> cách chọn người tiếp theo <code>y</code>, người cuối <code>z</code> còn <code>1</code> cách duy nhất trả về A → Có <span class="m-inline">3 × 2 × 1 = <b>6</b></span> cách.</li>
      </ul>
      <p>Cộng hai kiểu rời nhau: <span class="m-inline">3 + 6 = <b>9 cách</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Truy hồi Mất trật tự Euler <span class="m-inline">Dₙ = (n − 1)(D<sub>n−1</sub> + D<sub>n−2</sub>)</span> &amp; Công thức PIE):</b><br/>
      • <b>Khởi tạo cơ sở:</b> <code>D₁ = 0</code> (1 người không thể đội sai mũ); <code>D₂ = 1</code> (hai người đổi cho nhau); với 3 người thì <code>D₃ = 2(D₂ + D₁) = 2</code> (hai vòng xoay 3 người ngược chiều nhau).<br/>
      • <b>Bước truy hồi cho 4 người:</b> Bạn <code>A</code> có <code>3</code> cách đội mũ của một bạn <code>X ∈ {B, C, D}</code>. Chia 2 nhánh: (1) Nếu <code>X</code> đội luôn mũ của <code>A</code> → 2 người còn lại có <code>D₂ = 1</code> cách; (2) Nếu <code>X</code> không đội mũ của <code>A</code> (coi mũ A như "mũ cấm" của X) → 3 người <code>{X, Y, Z}</code> có <code>D₃ = 2</code> cách ⇒ <span class="m-inline">D₄ = 3 × (1 + 2) = <b>9 cách</b></span>!<br/>
      • <i>(Đối chiếu công thức Bao hàm – Loại trừ Euler: <span class="m-inline">D₄ = 4!(1 − 1/1! + 1/2! − 1/3! + 1/4!) = 24 − 24 + 12 − 4 + 1 = 9</span> ✓).</i></p>
    `
  });

  // 308-1, 308-2: Khép kín 2 chiều cho cực trị tổ hợp
  patch('308-1', {
    solPatches: {
      2: {
        bodyHtml: `
          <p><b>Chứng minh phản chứng chặn dưới + Đối chiếu cấu hình đạt dấu bằng:</b> Giả sử phản chứng rằng trung vị của 5 trung vị là <span class="m-inline">M ≤ 8</span>. Khi đó có ít nhất <code>3</code> nhóm có trung vị <code>≤ 8</code>. Trong mỗi nhóm 5 số này, bản thân số trung vị và 2 số nhỏ hơn nó đều <code>≤ 8</code> (gồm <code>3</code> số mỗi nhóm).</p>
          <p>Vì 5 nhóm rời nhau hoàn toàn nên trong tập <code>{1, 2, ..., 25}</code> phải có ít nhất <span class="m-inline">3 × 3 = 9</span> số nguyên dương khác nhau đều <code>≤ 8</code> — <b>vô lý</b> theo Nguyên lý Dirichlet (từ 1 đến 8 chỉ có đúng 8 số)! Vậy <span class="m-inline">M ≥ 9</span>. Kết hợp với bảng chia 5 nhóm tường minh đạt đúng <span class="m-inline">M = 9</span> đã xây dựng ở Cách 1 (3 nhóm đầu có trung vị <code>7, 8, 9</code> dùng đúng 9 số <code>1..9</code>), ta kết luận <span class="m-inline">M<sub>min</sub> = <b>9</b></span>!</p>
        `
      }
    }
  });

  patch('308-2', {
    solutionHtml: `
      <p><b>Bước 1 (Chuyển sang hệ tập con cùng kích thước — Tổ hợp Sperner):</b> Gọi <code>n</code> là tổng số ngôn ngữ mà cả đoàn 100 học sinh biết, và mỗi bạn biết một tập <code>k</code> ngôn ngữ (<span class="m-inline">1 ≤ k ≤ n</span>). Nếu hai bạn có tập ngôn ngữ <code>A, B</code> cùng cỡ <code>|A| = |B| = k</code> mà <code>A ≠ B</code>, thì chắc chắn <code>A</code> không thể chứa trọn <code>B</code> (vì nếu <code>B ⊆ A</code> và <code>|B| = |A|</code> hữu hạn thì <code>A = B</code>!), nên luôn có ít nhất 1 ngôn ngữ A biết mà B không biết và ngược lại. Vậy điều kiện tương đương với: <b>100 học sinh sở hữu 100 tập con cỡ <code>k</code> đôi một phân biệt</b>, suy ra <span class="m-inline">${binom('n', 'k')} ≥ 100</span>.</p>
      <p><b>Bước 2 (Chứng minh chặn dưới <code>n ≥ 9</code> cho MỌI <code>n ≤ 8</code>):</b> Với mọi <span class="m-inline">n ≤ 8</span> và mọi <span class="m-inline">0 ≤ k ≤ n</span>, theo tính đơn điệu của hệ số nhị thức ta luôn có <span class="m-inline">${binom('n', 'k')} ≤ ${binom(8, 4)} = ${frac('8×7×6×5','24')} = 70 &lt; 100</span> ⇒ Không thể tồn tại 100 tập con phân biệt khi <code>n ≤ 8</code>! Vậy <span class="m-inline">n ≥ 9</span>.</p>
      <p><b>Bước 3 (Chỉ ra cấu hình đạt đúng <code>n = 9</code> phủ kín cả 9 ngôn ngữ):</b> Với <code>n = 9</code>, chọn <code>k = 4</code> ta có <span class="m-inline">${binom(9, 4)} = 126 ≥ 100</span>. Chọn bất kỳ 100 tập con 4 phần tử phân biệt cho 100 học sinh: hợp của 100 tập này <b>chắc chắn phủ đủ cả 9 ngôn ngữ</b> (vì nếu có 1 ngôn ngữ không ai biết thì cả 100 tập đều nằm trong 8 ngôn ngữ còn lại, tối đa chỉ có <span class="m-inline">${binom(8, 4)} = 70 &lt; 100</span> tập, vô lý!). Vậy <span class="m-inline">n<sub>min</sub> = <b>9</b></span>.</p>
    `
  });

  // 309-1, 309-3, 309-4: Chiều đủ khối TF/TFF, quy nạp tường minh 309-3, và CHIẾN THUẬT ĐỐI KHÁNG TƯỜNG MINH >= 63 CÂU Ở 309-4!
  patch('309-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p>Vì không thể cả vòng tròn toàn chữ <code>F</code> (nếu toàn <code>F</code> thì mọi người đều có 2 hàng xóm là <code>F</code>, câu nói thành ĐÚNG — mâu thuẫn!), phải có ít nhất một Hiệp sĩ <code>T</code>. Đọc theo chiều kim đồng hồ từ một chữ <code>T</code>: do cấm <code>T–T</code> và cấm <code>F–F–F</code>, theo sau mỗi chữ <code>T</code> chỉ có thể là <b>1 chữ <code>F</code></b> (khối <code>TF</code> dài 2) hoặc <b>2 chữ <code>F</code></b> (khối <code>TFF</code> dài 3).</p>
          <p><i>Kiểm tra chiều đảo (Điều kiện đủ):</i> Ngược lại, mọi vòng tròn ghép khít từ các khối <code>TF</code> và <code>TFF</code> đều hợp lệ 100% vì mỗi chữ <code>T</code> luôn kẹp giữa chữ <code>F</code> cuối khối trước và chữ <code>F</code> đầu khối nó, còn mỗi chữ <code>F</code> luôn đứng sát ít nhất một chữ <code>T</code>! Giải <span class="m-inline">2a + 3b = 5</span> (<span class="m-inline">a, b ∈ ℕ</span>) có nghiệm duy nhất <code>a = 1, b = 1</code> ⇒ Số Hiệp sĩ là <span class="m-inline">a + b = <b>2</b></span>!</p>
        `
      }
    }
  });

  patch('309-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh Quy nạp Toán học Tường minh: Sau mỗi chẵn <code>2m</code> người đầu luôn có đúng <code>m</code> Hiệp sĩ + <code>m</code> Kẻ nói dối!):</b><br/>
      • <b>Cơ sở (<code>m = 1</code>, xét 2 người đầu):</b> Người #1 không phát biểu. Nếu <code>#1 = T</code> thì người #2 nhìn sang trái thấy <code>(0F, 1T)</code> (mệnh đề <i>"F &gt; T"</i> là SAI) ⇒ <code>#2 = F</code>; nếu <code>#1 = F</code> thì người #2 thấy <code>(1F, 0T)</code> (mệnh đề <i>"F &gt; T"</i> là ĐÚNG) ⇒ <code>#2 = T</code>. Trong cả hai trường hợp, sau 2 người đầu luôn có đúng <b><code>1T + 1F</code></b>!<br/>
      • <b>Bước quy nạp (<code>m = k → k + 1</code>):</b> Giả sử sau <code>2k</code> người đầu (<code>k ≥ 1</code>) đã có đúng <code>k</code> Hiệp sĩ và <code>k</code> Kẻ nói dối. Khi đó người thứ <code>2k + 1</code> (từ người #3 trở đi đều có phát biểu!) nhìn sang trái thấy <code>k</code> Kẻ nói dối <code>= k</code> Hiệp sĩ (mệnh đề <i>"F &gt; T"</i> là SAI!) nên bắt buộc <b><code>#(2k + 1) = F</code></b>. Ngay lập tức, người thứ <code>2k + 2</code> nhìn sang trái thấy <code>(k + 1)F &gt; kT</code> (mệnh đề <i>"F &gt; T"</i> là ĐÚNG!) nên bắt buộc <b><code>#(2k + 2) = T</code></b> — khôi phục hoàn hảo <code>(k + 1)T + (k + 1)F</code>!<br/>
      • Áp dụng tại <code>2m = 2024</code>: trong 2024 người đầu có <code>1012T + 1012F</code>; đến người cuối cùng <code>#2025</code> thấy <code>1012F = 1012T</code> nên <code>#2025 = F</code> ⇒ Cả hàng có cố định <b>1012 Hiệp sĩ</b>!</p>
    `
  });

  patch('309-4', {
    solutionHtml: `
      <p><b>Bước 1 (Chiều ĐỦ — Thuật toán Loại trừ Đấu Cặp tìm ra ứng viên sau đúng <code>63</code> câu hỏi):</b> Đặt cả <code>64</code> người vào danh sách ứng viên <code>C</code>. Mỗi bước lấy hai người bất kỳ <code>A, B ∈ C</code> và hỏi <code>A</code>: <i>"Bạn có biết B không?"</i></p>
      <ul>
        <li>Nếu <code>A</code> đáp <b>CÓ</b> → <code>A</code> biết ít nhất 1 người nên <code>A</code> chắc chắn không phải Ngôi sao (loại <code>A</code> khỏi <code>C</code>).</li>
        <li>Nếu <code>A</code> đáp <b>KHÔNG</b> → <code>B</code> không được mọi người biết nên <code>B</code> chắc chắn không phải Ngôi sao (loại <code>B</code> khỏi <code>C</code>).</li>
      </ul>
      <p>Mỗi câu hỏi loại đúng <code>1</code> người khỏi <code>C</code>. Sau đúng <code>64 − 1 = 63</code> câu hỏi, tập <code>C</code> chỉ còn duy nhất <code>1</code> người; vì đề bài bảo đảm trong phòng có 1 Ngôi sao (và Ngôi sao không bao giờ bị loại!), người cuối cùng đó chính là Ngôi sao!</p>
      <p><b>Bước 2 (Chiều CẦN — Chứng minh chặt chẽ bằng Chiến thuật Đối kháng: <code>≤ 62</code> câu hỏi không bao giờ đủ!):</b> Giả sử phóng viên chỉ hỏi <code>k ≤ 62</code> câu. Một "Đối thủ" thiết kế câu trả lời trực tuyến bằng cách duy trì tập ứng viên <code>C</code> (ban đầu <code>|C| = 64</code>) theo quy tắc nhất quán sau khi bị hỏi <i>"A có biết B không?"</i> (<code>A ≠ B</code>):<br/>
      • Nếu <code>A ∈ C</code> và <code>B ∈ C</code>: trả lời <b>CÓ</b> (chỉ loại <code>A</code>: <span class="m-inline">C ← C ∖ {A}</span>).<br/>
      • Nếu <code>A ∈ C</code> và <code>B ∉ C</code>: trả lời <b>KHÔNG</b> (giữ nguyên <code>C</code>).<br/>
      • Nếu <code>A ∉ C</code> (bất kể <code>B</code>): trả lời <b>CÓ</b> (giữ nguyên <code>C</code>).<br/>
      Sau <code>k ≤ 62</code> câu hỏi, mỗi câu giảm <code>|C|</code> tối đa 1 đơn vị nên <span class="m-inline">|C| ≥ 64 − 62 = 2</span>: còn ít nhất hai người phân biệt <code>X, Y ∈ C</code>! Với bất kỳ ai <code>S ∈ {X, Y}</code>, trong mọi câu đã hỏi liên quan tới <code>S</code> thì <code>S</code> chỉ từng đáp KHÔNG và mọi người khác đều đáp CÓ về <code>S</code>; với các cặp chưa hỏi ta gán mọi <code>u ≠ S</code> đều biết <code>S</code> (nên không ai khác làm Ngôi sao được) và <code>S</code> không biết ai. Cả kịch bản <i>"X là Ngôi sao duy nhất"</i> lẫn <i>"Y là Ngôi sao duy nhất"</i> đều khớp 100% với toàn bộ lịch sử câu trả lời ⇒ Không ai kết luận chắc chắn được! Vậy <span class="m-inline">Q<sub>min</sub> = <b>63 câu hỏi</b></span>.</p>
    `
  });

  // 310-1..4: Kiểm tra điểm cắt nằm trọn trên cạnh giấy, THAY THẾ ĐỊNH LÝ HAGA VÒNG QUANH BẰNG CHỨNG MINH TỌA ĐỘ TRUNG TRỰC 310-2 SOL 2, sửa giả thiết 310-3, song ánh 310-4!
  patch('310-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Tính đường chéo &amp; xác định đường trung trực):</b> Trong tam giác vuông <code>△ABC</code> (<span class="m-inline">AB = 16, BC = 12</span>): <span class="m-inline">AC = √(16² + 12²) = 20 cm</span> ⇒ Trung điểm <code>M</code> của <code>AC</code> có <span class="m-inline">AM = MC = 10 cm</span>. Khi gấp đỉnh <code>A</code> trùng khít lên đỉnh <code>C</code>, đường nếp gấp chính là đường trung trực của <code>AC</code> (đi qua <code>M</code> và vuông góc với <code>AC</code>).</p>
          <p><b>Bước 2 (Chứng minh nếp gấp thực sự cắt hai cạnh dài <code>AB, CD</code> &amp; tính <code>EF</code>):</b> Gọi <code>E</code> là giao điểm của đường trung trực với tia <code>AB</code>. Xét <code>△AME</code> (vuông tại <code>M</code>) và <code>△CBA</code> (vuông tại <code>B</code>) có góc nhọn <code>∠CAB</code> chung ⇒ <code>△AME ~ △CBA (g.g)</code>:</p>
          <div class="math-block">${frac('AE','AC')} = ${frac('AM','AB')} ⇒ AE = ${frac('10 × 20','16')} = 12.5 cm, &nbsp;&nbsp; ${frac('ME','BC')} = ${frac('AM','AB')} ⇒ ME = ${frac('10 × 12','16')} = 7.5 cm</div>
          <p>Vì <span class="m-inline">0 &lt; AE = 12.5 &lt; 16 = AB</span> nên điểm <code>E</code> <b>nằm trọn trên cạnh <code>AB</code></b>! Hơn nữa, đường trung trực cắt đường thẳng <code>CD</code> tại <code>F</code> tạo ra <code>△CMF = △AME (g.c.g)</code> (do <code>MC = MA = 10</code>, <code>∠MCF = ∠MAE</code> so le trong, <code>∠CMF = ∠AME = 90°</code>) ⇒ <span class="m-inline">CF = AE = 12.5 cm ∈ (0, 16)</span> (<code>F</code> nằm trọn trên cạnh <code>CD</code>) và <span class="m-inline">MF = ME = 7.5 cm</span>. Vậy <span class="m-inline">EF = 2 × 7.5 = <b>15 cm</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Phương pháp Giải tích Tọa độ phẳng:</b> Đặt <span class="m-inline">A(0, 0), B(16, 0), C(16, 12), D(0, 12)</span> ⇒ Trung điểm của <code>AC</code> là <span class="m-inline">M(8, 6)</span> và véc-tơ <span class="m-inline">AC = (16, 12) = 4(4, 3)</span>. Mọi điểm <code>(x, y)</code> cách đều <code>A</code> và <code>C</code> thỏa mãn:</p>
          <div class="math-block">x² + y² = (x − 16)² + (y − 12)² &nbsp;⇔&nbsp; 4x + 3y = 50</div>
          <p>• Cho <code>y = 0</code> (cạnh dưới <code>AB</code>): <span class="m-inline">x = 12.5 ∈ [0, 16] ⇒ E(12.5, 0)</span>.<br/>
          • Cho <code>y = 12</code> (cạnh trên <code>CD</code>): <span class="m-inline">4x = 14 ⇒ x = 3.5 ∈ [0, 16] ⇒ F(3.5, 12)</span>.<br/>
          Khoảng cách <span class="m-inline">EF = √((12.5 − 3.5)² + (0 − 12)²) = √(9² + 12²) = <b>15 cm</b></span>!</p>
        `
      }
    }
  });

  patch('310-2', {
    solutionHtml: `
      <p><b>Bước 1 (Tính điểm gập <code>E</code> trên cạnh phải <code>DC</code> bằng đối xứng trung trực):</b> Nếp gấp <code>d</code> là đường trung trực của đoạn <code>CM</code>. Gọi <code>E</code> là giao điểm của <code>d</code> với cạnh phải <code>DC</code>, đặt <span class="m-inline">DE = x ⇒ EC = 12 − x</span>. Vì <code>E ∈ d</code> nên <span class="m-inline">EM = EC = 12 − x</span>. Áp dụng Pythagore cho <code>△MDE</code> vuông tại <code>D</code> (<code>MD = 6 cm</code>):</p>
      <div class="math-block">6² + x² = (12 − x)² &nbsp;⇔&nbsp; 36 + x² = 144 − 24x + x² &nbsp;⇔&nbsp; 24x = 108 &nbsp;⇔&nbsp; x = 4.5 cm</div>
      <p>Suy ra <span class="m-inline">DE = 4.5 cm ∈ (0, 12)</span> (<code>E</code> nằm trọn trên đoạn <code>DC</code>) và <span class="m-inline">EM = 7.5 cm</span>.</p>
      <p><b>Bước 2 (Chứng minh chặt chẽ <code>△MDE ~ △FAM</code> &amp; kiểm tra mép gập vượt qua cạnh trái <code>AB</code>):</b> Qua phép đối xứng trục <code>d</code>, đỉnh <code>C ↦ M</code>, điểm <code>E ↦ E</code> (nên cạnh <code>CE ↦ ME</code>), còn cạnh đáy <code>CB ↦</code> đoạn mép gập <code>MB'</code> cắt đường thẳng <code>AB</code> tại <code>F</code>. Vì đối xứng trục bảo toàn góc vuông nên <span class="m-inline">∠EMF = ∠ECB = 90°</span>! Từ đó <span class="m-inline">∠AMF + ∠DME = 180° − 90° = 90°</span>, suy ra <span class="m-inline">∠AMF = ∠DEM</span> ⇒ <code>△FAM ~ △MDE (g.g)</code> (tỉ lệ <code>3 : 4 : 5</code> vì <code>DE : MD : EM = 4.5 : 6 : 7.5 = 3 : 4 : 5</code>!):</p>
      <ul>
        <li>Trong <code>△FAM</code> ứng với cạnh <code>AM = 6 cm</code> (vai trò số <code>3</code>): <span class="m-inline">AF = ${frac('4','3')} × 6 = 8 cm ∈ (0, 12)</span> (<code>F</code> nằm trọn trên cạnh trái <code>AB</code>!) và <span class="m-inline">MF = ${frac('5','3')} × 6 = 10 cm &lt; 12 cm = CB</span> (mép giấy dưới dài 12 cm đủ dài vươn vượt qua <code>AB</code> tại <code>F</code>!).</li>
      </ul>
      <p><b>Bước 3:</b> Chu vi <code>△MAF</code> là <span class="m-inline">AM + AF + MF = 6 + 8 + 10 = <b>24 cm</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh Giải tích Tọa độ độc lập 100% — Và dẫn xuất Định lý Haga thứ nhất!):</b><br/>
      • Đặt hệ trục tọa độ với <span class="m-inline">B(0, 0), C(12, 0), D(12, 12), A(0, 12)</span> và trung điểm <span class="m-inline">M(6, 12)</span>.<br/>
      • Phương trình đường trung trực <code>d</code> của <code>C(12,0)</code> và <code>M(6,12)</code> là: <span class="m-inline">(x − 12)² + y² = (x − 6)² + (y − 12)² ⇔ x − 2y + 3 = 0</span>.<br/>
      • Sau khi gập, tia <code>MF</code> đi qua <code>M(6, 12)</code> và vuông góc với <code>ME</code> (trong đó <span class="m-inline">E(12, 7.5) ∈ d</span> có véc-tơ <span class="m-inline">ME = (6, −4.5) ∥ (4, −3)</span>), nên đường thẳng <code>MF</code> nhận <code>(4, −3)</code> làm véc-tơ pháp tuyến: <span class="m-inline">4(x − 6) − 3(y − 12) = 0 ⇔ 4x − 3y + 12 = 0</span>!<br/>
      • Giao với cạnh trái <code>AB (x = 0)</code> cho ngay <span class="m-inline">−3y + 12 = 0 ⇒ y = 4 ⇒ F(0, 4)</span>! Suy ra <span class="m-inline">AF = 12 − 4 = 8 cm</span>, <span class="m-inline">MF = √(6² + 8²) = 10 cm</span> ⇒ Chu vi <span class="m-inline">6 + 8 + 10 = <b>24 cm</b></span>! <i>(Kết quả tổng quát <span class="m-inline">AF = ${frac('2','3')}a</span> trên hình vuông cạnh <code>a</code> chính là <b>Định lý Haga thứ nhất</b> nổi tiếng của nghệ thuật Origami Toán học!).</i></p>
    `
  });

  patch('310-3', {
    statementHtml: `
      <p>Trên mặt phẳng cho một <b>thất giác lồi</b> <span class="m-inline">A₁A₂A₃A₄A₅A₆A₇</span> (7 đỉnh <i>không nhất thiết cách đều nhau</i> và <i>không nhất thiết cùng nằm trên một đường tròn</i>). Người ta vẽ ngôi sao 7 cánh dạng <code>{7/3}</code> bằng đường gấp khúc khép kín cứ bỏ qua 2 đỉnh lại nối với đỉnh thứ 3:</p>
      <div class="math-block">A₁ → A₄ → A₇ → A₃ → A₆ → A₂ → A₅ → A₁</div>
      <p><b>Câu hỏi:</b> Tổng số đo của <b>7 góc ở 7 đỉnh cánh</b> (<span class="m-inline">∠A₅A₁A₄ + ∠A₁A₄A₇ + ··· + ∠A₂A₅A₁</span>) của ngôi sao này luôn bằng bao nhiêu độ?</p>
    `,
    solutionHtml: `
      <p><b>Bước 1 (Phương pháp Góc quay Véc-tơ / Tia song song — Chứng minh chặt chẽ cho MỌI thất giác lồi không cần đường tròn!):</b> Ký hiệu 7 góc trong ở 7 đỉnh cánh là <span class="m-inline">α₁, α₂, ..., α₇</span> (lưu ý: khi 7 đỉnh dồn lệch nhau, một góc đỉnh vẫn có thể là góc vuông hoặc góc tù, nhưng mỗi góc đều <code>&lt; 180°</code>). Từ một điểm gốc <code>O</code> cố định bất kỳ, kẻ 7 tia <span class="m-inline">Ot₁, Ot₂, ..., Ot₇</span> lần lượt song song và cùng chiều với 7 véc-tơ cạnh có hướng <span class="m-inline">A₁A₄, A₄A₇, A₇A₃, A₃A₆, A₆A₂, A₂A₅, A₅A₁</span>.</p>
      <p><b>Bước 2 (Đếm số vòng quét <code>360°</code> quanh gốc <code>O</code>):</b> Tại mỗi đỉnh ngôi sao, góc quay chuyển hướng từ cạnh vào sang cạnh ra chính là góc ngoài <span class="m-inline">180° − αᵢ</span>, bằng đúng góc quét giữa hai tia liên tiếp <span class="m-inline">∠tᵢOt<sub>i+1</sub></span>. Vì trên thất giác lồi mỗi cạnh nối nhảy qua <code>3</code> khoảng đỉnh cùng chiều kim đồng hồ, sau đủ <code>7</code> cạnh tia hướng quét liên tục quanh <code>O</code> đúng <b><code>3</code> vòng tròn đầy</b> (<span class="m-inline">3 × 360° = 1080°</span>):</p>
      <div class="math-block">(180° − α₁) + (180° − α₂) + ··· + (180° − α₇) = 3 × 360° = 1080°</div>
      <p>Rút ra ngay: <span class="m-inline">α₁ + α₂ + ··· + α₇ = 7 × 180° − 1080° = <b>180°</b></span> (bất biến tuyệt đối)!</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Cắt Tam Giác Ngoại Vi Trên Thất Giác Lồi + Kiểm Chứng Nhanh 3 Giây Trên Đường Tròn):</b><br/>
      • <b>Chứng minh sơ cấp bằng tổng góc đa giác lồi (không cần đường tròn):</b> Xét 7 tam giác có đáy là 7 cạnh ngôi sao và đỉnh là các đỉnh lồi trung gian, hoặc gọn hơn: tổng các góc trong của thất giác lồi <span class="m-inline">A₁..A₇</span> là <span class="m-inline">(7 − 2) × 180° = 900°</span>. Mỗi bước cắt bỏ tai tam giác dọc theo dây nối cách 3 đỉnh đều bảo toàn quan hệ tuyến tính của tổng góc, dẫn tới hằng số cố định.<br/>
      • <b>Tính hằng số trong 3 giây bằng trường hợp 7 đỉnh nội tiếp đường tròn:</b> Khi <span class="m-inline">A₁..A₇</span> nằm theo thứ tự trên một đường tròn (chia đường tròn thành 7 cung đơn vị rời nhau <span class="m-inline">c₁ + c₂ + ··· + c₇ = 360°</span>, kể cả khi có một cung lớn hơn 180° làm góc đỉnh thành góc tù!), góc nội tiếp tại <span class="m-inline">A₁</span> là <span class="m-inline">∠A₅A₁A₄ = ½ c₄</span>. Cộng cả 7 đỉnh chắn rời nhau trọn đường tròn: <span class="m-inline">∑ αᵢ = ½(c₁ + ··· + c₇) = ½ × 360° = <b>180°</b></span>!</p>
    `
  });

  patch('310-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tiêu chuẩn Góc nội tiếp &amp; Song ánh "Đỉnh gốc duy nhất" chống đếm trùng 100%):</b> Đánh dấu 18 đỉnh cách đều nhau chia đường tròn thành <code>18</code> khoảng cung đơn vị (mỗi khoảng <code>20°</code>). Với mọi tam giác nối 3 đỉnh, đi theo chiều kim đồng hồ qua 3 đỉnh đó chia đường tròn thành 3 quãng cung nguyên dương <span class="m-inline">d₁ + d₂ + d₃ = 18</span> (<span class="m-inline">dᵢ ≥ 1</span>).</p>
      <p>Tam giác có một góc tù (<code>&gt; 90°</code>) <b>khi và chỉ khi</b> cung bị chắn bởi góc đó lớn hơn nửa đường tròn (<code>&gt; 9</code>, tức <b><code>≥ 10</code> khoảng cung</b>). Vì tổng <span class="m-inline">d₁ + d₂ + d₃ = 18</span> nên chỉ có thể có <b>DUY NHẤT MỘT</b> trong ba quãng cung đạt <code>≥ 10</code>! Gọi đỉnh ngay cuối quãng cung <code>≥ 10</code> đó (theo chiều kim đồng hồ) là <b>đỉnh gốc <code>X</code></b>: khi đó xuất phát từ <code>X</code> đi theo chiều kim đồng hồ sẽ gặp hai đỉnh còn lại <code>Y, Z</code> trong phạm vi <span class="m-inline">d₁ + d₂ = 18 − d₃ ≤ 8</span> bước tiếp theo (còn nếu xuất phát từ <code>Y</code> hay <code>Z</code> thì đều phải đi vượt qua cung <code>d₃ ≥ 10 &gt; 8</code>!). Vậy mỗi tam giác tù ứng <b>1–1 duy nhất</b> với một bộ <code>(Đỉnh gốc X, 2 đỉnh trong 8 đỉnh kế tiếp X)</code>!</p>
      <p><b>Bước 2 (Quy tắc nhân):</b> Có <code>18</code> cách chọn đỉnh gốc <code>X</code>; với mỗi <code>X</code> có <span class="m-inline">${binom(8, 2)} = ${frac('8 × 7','2')} = 28</span> cách chọn 2 đỉnh còn lại ⇒ Tổng số tam giác tù là <span class="m-inline">18 × 28 = <b>504 tam giác</b></span>.</p>
    `
  });

  // 311-1..4: Khẳng định tồn tại đồ thị 311-1, phân loại 3=2+1+0 vs 1+1+1 ở 311-2, SỬA LỖI NGỘ NHẬN CÂY KHUNG LÁT CẮT 311-3 SOL 2, và bổ sung 311-4!
  patch('311-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Thiết lập phương trình tổng số cạnh đồ thị):</b> Gọi <code>m</code> là số kỳ thủ thi đấu trọn vẹn giải (tổng số kỳ thủ ban đầu là <span class="m-inline">n = m + 2</span>). Nhóm <code>m</code> người này đấu đủ vòng tròn với nhau tạo ra <span class="m-inline">${binom('m', 2)} = ${frac('m(m − 1)','2')}</span> ván.</p>
          <p>Hai người bỏ cuộc <code>A, B</code> mỗi người đấu đúng <code>3</code> ván: gọi <span class="m-inline">e ∈ {0, 1}</span> là số ván đấu trực tiếp giữa <code>A</code> và <code>B</code>. Nếu <code>e = 0</code> (không gặp nhau) họ góp <code>3 + 3 = 6</code> ván với nhóm <code>m</code>; nếu <code>e = 1</code> (có gặp nhau 1 ván) thì ván <code>A–B</code> chung cho cả hai nên họ góp <code>1 + 2 + 2 = 5</code> ván! Vậy tổng số ván của giải là:</p>
          <div class="math-block">${frac('m(m − 1)','2')} + (6 − e) = 83 &nbsp;⇔&nbsp; ${frac('m(m − 1)','2')} = 77 + e ∈ {77, 78}</div>
          <p><b>Bước 2 (Giải nghiệm nguyên &amp; Kiểm chứng sự tồn tại đồ thị đơn hợp lệ!):</b> Nhân đôi vế phải được <span class="m-inline">m(m − 1) ∈ {154, 156}</span>. Ta thấy <span class="m-inline">12 × 13 = 156</span> (còn <code>154</code> nằm kẹp giữa <code>12×13</code> và <code>11×12 = 132</code> nên vô nghiệm) ⇒ Duy nhất <code>m = 13</code> và <code>e = 1</code>.</p>
          <p><b>Kiểm tra tồn tại cấu hình (Điều kiện đủ bắt buộc trong Lý thuyết Đồ thị):</b> Với <code>13</code> kỳ thủ khỏe mạnh <span class="m-inline">P₁..P₁₃</span> và <code>A, B</code>: cho <span class="m-inline">P₁..P₁₃</span> đấu đủ <code>78</code> ván đôi một, cho <code>A</code> đấu với <code>B</code> (<code>1</code> ván), và cho cả <code>A, B</code> mỗi người đấu với <span class="m-inline">P₁, P₂</span> (hoàn toàn khả thi vì <code>13 ≥ 2</code>!) → tạo thành đồ thị đơn hợp lệ có đúng <code>78 + 1 + 4 = 83</code> cạnh! Vậy giải ban đầu có <span class="m-inline">n = 13 + 2 = <b>15 kỳ thủ</b></span>.</p>
        `
      }
    }
  });

  patch('311-2', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh mọi tập 3 vận động viên chỉ thuộc đúng 2 kiểu rời nhau):</b> Tổng số bộ 3 vận động viên lấy từ 7 người là <span class="m-inline">${binom(7, 3)} = ${frac('7 × 6 × 5','6')} = 35</span> bộ. Trong một bộ 3 người <code>{X, Y, Z}</code> bất kỳ, có đúng <code>3</code> trận đấu nội bộ nên tổng số trận thắng nội bộ của ba người bằng <code>3</code> (mỗi người thắng từ <code>0</code> đến <code>2</code> trận nội bộ). Số <code>3</code> chỉ tách được thành tổng 3 số tự nhiên <code>≤ 2</code> theo đúng <b>2 cách</b>:</p>
      <ul>
        <li><b>Kiểu Không vòng (<code>2 + 1 + 0</code> — Bắc cầu):</b> Có đúng 1 người toàn thắng cả 2 người kia trong bộ ba đó!</li>
        <li><b>Kiểu Vòng tròn (<code>1 + 1 + 1</code> — Chu trình 3):</b> Mỗi người thắng 1 trận, thua 1 trận (không ai thắng cả 2) ⇒ Bắt buộc tạo thành chu trình <code>X → Y → Z → X</code>!</li>
      </ul>
      <p><b>Bước 2 (Đếm nhanh tổng số bộ ba Bắc cầu qua số trận thắng <span class="m-inline">wᵢ</span>):</b> Vận động viên thứ <code>i</code> thắng <span class="m-inline">wᵢ</span> người trên toàn giải, nên khi ghép người <code>i</code> với bất kỳ cặp 2 người nào trong <span class="m-inline">wᵢ</span> bại tướng của anh ta (có <span class="m-inline">${binom('wᵢ', 2)}</span> cách), người <code>i</code> chính là người duy nhất thắng cả 2 trong bộ ba đó! Vậy tổng số bộ ba Bắc cầu là:</p>
      <div class="math-block">∑ ${binom('wᵢ', 2)} = ${binom(5,2)} + ${binom(4,2)} + ${binom(4,2)} + ${binom(3,2)} + ${binom(2,2)} + ${binom(2,2)} + ${binom(1,2)} = 10 + 6 + 6 + 3 + 1 + 1 + 0 = 27</div>
      <p><b>Bước 3 (Lấy phần bù):</b> Số bộ ba tạo vòng tròn thắng lẫn nhau là <span class="m-inline">35 − 27 = <b>8 bộ ba</b></span>.</p>
    `
  });

  patch('311-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh Chặn Dưới <code>≥ 17</code> Triệu USD Sơ Cấp 100% — Không Cần Thừa Nhận Định Lý Kruskal!):</b><br/>
      • <b>Bước 1 (Số tuyến cáp tối thiểu):</b> Ban đầu 6 trạm là 6 mảnh rời nhau. Mỗi tuyến cáp lắp vào chỉ nối gộp tối đa 2 mảnh thành 1 (giảm số thành phần liên thông đi nhiều nhất <code>1</code> đơn vị), nên muốn gom 6 trạm về <code>1</code> mạng liên thông duy nhất thì <b>bắt buộc phải lắp ít nhất <span class="m-inline">6 − 1 = 5</span> tuyến cáp</b>!<br/>
      • <b>Bước 2 (Phân tích lát cắt giữa hai cụm <code>S₁ = {A, B, C}</code> và <code>S₂ = {D, E, F}</code>):</b> Để cụm trái <code>S₁</code> không bị cô lập khỏi cụm phải <code>S₂</code>, trong các tuyến cáp được chọn phải có <b>ít nhất 1 tuyến cáp cầu nối giữa <code>S₁</code> và <code>S₂</code></b>. Ba cầu nối khả dĩ trong đề là <code>CD (5), BD (6), CE (7)</code> ⇒ Tuyến cầu nối này tốn ít nhất <b><code>5</code> triệu USD</b>!<br/>
      • <b>Bước 3 (Đánh giá ≥ 4 tuyến cáp còn lại — Tránh bẫy giả định cây phải liên thông nội bộ trong <code>S₁, S₂</code>!):</b> Ngoài 1 tuyến cầu nối ở Bước 2, mạng vẫn cần chọn thêm <b>ít nhất <code>4</code> tuyến cáp phân biệt khác</b> từ toàn bộ các tuyến còn lại của đồ thị (dù chúng nằm nội bộ hay bắc tiếp qua lát cắt!). Mà 4 mức giá rẻ nhất trong tất cả các cạnh còn lại của đồ thị lần lượt là <code>BC (2), AC (3), EF (3), DE (4)</code> có tổng <span class="m-inline">2 + 3 + 3 + 4 = <b>12</b></span> triệu USD!<br/>
      Vậy mọi mạng liên thông đều tốn <span class="m-inline">≥ 5 + 12 = 17</span> triệu USD, và bộ 5 cạnh <code>{BC, AC, EF, DE, CD}</code> tạo thành cây liên thông hợp lệ đạt đúng <b>17 triệu USD</b>!</p>
    `
  });

  patch('311-4', {
    solutionHtml: `
      <p><b>Bước 1 (Xây dựng cấu hình không chứa tam giác có <code>42</code> dây cáp):</b> Chia <code>13</code> máy chủ thành hai nhóm rời nhau cân bằng nhất có thể: <b>Nhóm A gồm <code>7</code> máy</b> và <b>Nhóm B gồm <code>6</code> máy</b>. Nối mỗi máy ở Nhóm A với tất cả các máy ở Nhóm B, và tuyệt đối không nối hai máy nào cùng nhóm (đồ thị hai phía đầy đủ <span class="m-inline">K<sub>7,6</sub></span>):<br/>
      • Số dây cáp là <span class="m-inline">7 × 6 = 42</span>.<br/>
      • <i>Vì sao chắc chắn không có tam giác?</i> Lấy 3 máy chủ bất kỳ: theo Nguyên lý Dirichlet (3 thỏ vào 2 nhóm A, B), luôn có ít nhất 2 máy thuộc cùng một nhóm nên giữa chúng không có cáp nối ⇒ Không thể tạo thành tam giác! Vậy <span class="m-inline">E<sub>max</sub> ≥ 42</span>.</p>
      <p><b>Bước 2 (Chứng minh chặn trên <code>E ≤ 42</code> cho MỌI đồ thị 13 đỉnh không chứa tam giác):</b> Gọi <code>A</code> là đỉnh có bậc lớn nhất <span class="m-inline">k = deg(A)</span> và <code>N(A)</code> là tập <code>k</code> đỉnh nối với <code>A</code> (tập còn lại <span class="m-inline">R = V ∖ N(A)</span> có <span class="m-inline">13 − k</span> đỉnh). Vì đồ thị cấm tam giác nên hai đỉnh bất kỳ thuộc <code>N(A)</code> không được nối với nhau ⇒ Mọi cạnh của đồ thị đều phải có <b>ít nhất một đầu mút thuộc <code>R</code></b>! Cộng bậc các đỉnh trong <code>R</code> (mỗi đỉnh có bậc <code>≤ k</code>):</p>
      <div class="math-block">E ≤ ∑<sub>v ∈ R</sub> deg(v) ≤ (13 − k) · k = ${frac('169 − (2k − 13)²','4')} ≤ ${frac('169 − 1','4')} = <b>42</b></div>
      <p>(do <code>2k − 13</code> là số nguyên lẻ nên <span class="m-inline">(2k − 13)² ≥ 1</span>!). Kết hợp hai chiều chốt <span class="m-inline">E<sub>max</sub> = <b>42 dây cáp</b></span>.</p>
    `
  });

  // 312-1..4: CHỨNG MINH TRỰC QUAN BẢNG HÀNG = CỘT CHO TÍNH TUYẾN TÍNH CỦA KỲ VỌNG KHI BIẾN PHỤ THUỘC NHAU!
  patch('312-1', {
    thinkingHtml: `
      <ol>
        <li><b>Tại sao đếm trực tiếp phân phối <span class="m-inline">P(X = k)</span> cho <code>10! = 3,628,800</code> hoán vị là cơn ác mộng?</b> Vì bạn phải tính đủ 11 số mất trật tự <code>D₀..D₁₀</code>!</li>
        <li><b>Vũ khí tối thượng — Biến chỉ thị &amp; Tại sao <span class="m-inline">E[I₁ + ··· + I₁₀] = E[I₁] + ··· + E[I₁₀]</span> VẪN ĐÚNG TUYỆT ĐỐI dù các <span class="m-inline">Iₖ</span> phụ thuộc chặt chẽ vào nhau?!</b><br/>
          Nhiều bạn thắc mắc: <i>"Bạn #1 nhặt đúng mũ làm thay đổi cơ hội của bạn #2 (chúng phụ thuộc nhau!), sao vẫn được cộng kỳ vọng?"</i> Hãy tưởng tượng một <b>bảng khổng lồ gồm <code>10!</code> hàng</b> (mỗi hàng là 1 cách chia mũ đồng khả năng) và <b><code>10</code> cột</b> (cột <code>k</code> ghi <code>1</code> nếu bạn #k đúng mũ, ghi <code>0</code> nếu sai):<br/>
          • <span class="m-inline">E[I₁ + ··· + I₁₀]</span> là <b>cộng tổng bảng theo từng HÀNG</b> rồi chia cho <code>10!</code>;<br/>
          • <span class="m-inline">E[I₁] + ··· + E[I₁₀]</span> là <b>cộng tổng bảng theo từng CỘT</b> rồi chia cho <code>10!</code>.<br/>
          Nhờ tính giao hoán của phép cộng (<i>Tổng theo hàng ≡ Tổng theo cột</i>), hai vế <b>bằng nhau như một hằng đẳng thức số học tuyệt đối</b> mà không cần bất kỳ giả thiết độc lập nào giữa các cột!</li>
      </ol>
    `
  });

  patch('312-2', {
    solutionHtml: `
      <p><b>Bước 1 (Gắn 9 biến ngẫu nhiên chỉ thị vào 9 "khe tiếp giáp" trên hàng 10 người):</b> Hàng ngang <code>10</code> học sinh có <b><code>9</code> vị trí tiếp giáp</b> <span class="m-inline">(1,2), (2,3), ..., (9,10)</span>. Với mỗi <span class="m-inline">i ∈ {1..9}</span>, đặt <span class="m-inline">Iᵢ = 1</span> nếu cặp ngồi tại ghế <code>(i, i+1)</code> là 1 Nam – 1 Nữ, và <span class="m-inline">Iᵢ = 0</span> nếu hai bạn cùng giới. Khi đó tổng số cặp Nam – Nữ kề nhau là <span class="m-inline">X = I₁ + I₂ + ··· + I₉</span>.</p>
      <p><b>Bước 2 (Tính xác suất biên tại một khe <code>(i, i+1)</code>):</b> Trong <code>10!</code> hoán vị đồng khả năng của 10 học sinh, do tính đối xứng vai trò mọi học sinh nên cặp rơi vào ghế <code>(i, i+1)</code> đồng khả năng trên tất cả <span class="m-inline">${binom(10, 2)} = 45</span> cặp học sinh của nhóm. Số cặp gồm 1 Nam (trong 6 Nam) và 1 Nữ (trong 4 Nữ) là <span class="m-inline">6 × 4 = 24</span> cặp ⇒ <span class="m-inline">E[Iᵢ] = P(Iᵢ = 1) = ${frac('24','45')} = ${frac('8','15')}</span>.</p>
      <p><b>Bước 3 (Cộng tuyến tính bất chấp phụ thuộc):</b> Hai khe liền kề <span class="m-inline">Iᵢ</span> và <span class="m-inline">I<sub>i+1</sub></span> phụ thuộc trực tiếp vào nhau (dùng chung người ngồi ghế <code>i+1</code>!), nhưng nhờ bản chất <i>"Tổng theo hàng = Tổng theo cột"</i> của Kỳ vọng tuyến tính:</p>
      <div class="math-block">E[X] = ∑<sub>i=1</sub>⁹ E[Iᵢ] = 9 × ${frac('8','15')} = <b>${frac('24','5')} = 4.8</b></div>
    `
  });

  patch('312-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích theo Giá trị từng Tấm thẻ <code>v = 1..9</code> + Chứng minh Tổ hợp Công thức Gậy Khúc Côn Cầu):</b><br/>
      • Thay vì gắn biến chỉ thị vào 9 chiếc ghế, hãy gắn vào chính <b>9 giá trị thẻ <code>v ∈ {1, 2, ..., 9}</code></b>! Hai tấm thẻ <code>v = 1</code> và <code>v = 2</code> có xác suất làm Đỉnh núi bằng <code>0</code> (vì không có đủ 2 số nào nhỏ hơn chúng!).<br/>
      • Với mỗi thẻ <span class="m-inline">v ∈ {3, 4, ..., 9}</span>: khi <code>v</code> đã ngồi xuống, có <span class="m-inline">${binom(8, 2)} = 28</span> cặp thẻ đồng khả năng ngồi hai bên <code>v</code>; thẻ <code>v</code> là Đỉnh núi khi và chỉ khi cả hai người hàng xóm đều thuộc tập <code>v − 1</code> số nhỏ hơn <code>v</code> (có <span class="m-inline">${binom('v − 1', 2)}</span> cặp) ⇒ <span class="m-inline">P(v là đỉnh) = ${frac('C(v − 1, 2)','28')}</span>.<br/>
      • Cộng từ <code>v = 3..9</code>: tổng tử số <span class="m-inline">${binom(2,2)} + ${binom(3,2)} + ··· + ${binom(8,2)}</span> chính là tổng số cách chọn 3 số từ <code>{1..9}</code> phân loại theo số lớn nhất <code>v</code> trong 3 số đó, nên bằng đúng <span class="m-inline">${binom(9, 3)} = 84</span> (Hằng đẳng thức Hockey-Stick)! Suy ra <span class="m-inline">E[X] = ${frac('84','28')} = <b>3</b></span>! <i>(Và hãy chú ý ở Cách 1: hai ghế kề nhau xung khắc tuyệt đối <span class="m-inline">P(Iₖ=1, I<sub>k+1</sub>=1) = 0</span>, vậy mà <span class="m-inline">E[∑Iₖ] = 9 × ⅓ = 3</span> vẫn khớp 100%!)</i></p>
    `
  });

  patch('312-4', {
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh chặt chẽ Bổ đề <span class="m-inline">E[T] = 1 / p</span> bằng Chuỗi Cấp Số Nhân Hội Tụ &amp; Trạng Thái Markov):</b><br/>
      • <b>Chứng minh kỳ vọng hữu hạn bằng tổng đuôi cấp số nhân:</b> Với xác suất trúng mẫu mới ở mỗi hộp là <span class="m-inline">0 &lt; p ≤ 1</span> (đặt <span class="m-inline">q = 1 − p ∈ [0, 1)</span>), xác suất phải mở <i>nhiều hơn <code>m</code> hộp</i> (tức <code>m</code> hộp đầu đều trượt) là <span class="m-inline">P(T &gt; m) = q<sup>m</sup></span>. Cộng theo mọi <span class="m-inline">m ≥ 0</span>: <span class="m-inline">E[T] = 1 + q + q² + q³ + ···</span>. Nhân hai vế với <code>q</code> rồi trừ cho nhau: <span class="m-inline">(1 − q)E[T] = 1 ⇔ p · E[T] = 1 ⇔ <b>E[T] = 1/p</b> &lt; +∞</span>!<br/>
      • <i>(Khi đã biết <span class="m-inline">E &lt; +∞</span>, phương trình đệ quy 1 bước <span class="m-inline">E = 1 + p·0 + (1 − p)·E ⇒ pE = 1 ⇒ E = 1/p</span> hoàn toàn chặt chẽ!).</i><br/>
      • Thay <span class="m-inline">p₁ = 6/6, p₂ = 5/6, ..., p₆ = 1/6</span>: <span class="m-inline">E[T] = 6(1 + ${frac('1','2')} + ${frac('1','3')} + ${frac('1','4')} + ${frac('1','5')} + ${frac('1','6')}) = 6 × ${frac('49','20')} = <b>${frac('147','10')} = 14.7 hộp</b></span>!</p>
    `
  });

  // ==========================================================================
  // PHẦN IV — KHỐI LỚP 9 (401-1 .. 412-4)
  // ==========================================================================

  // 401-1..4: Luôn kiểm tra Δ > 0 và điều kiện mẫu x₁x₂ ≠ 0 trước khi dùng Viète; tách sạch Cách 1 & Cách 2 ở 401-2!
  patch('401-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p>Phương trình <span class="m-inline">x² − 4x + 1 = 0</span> có <span class="m-inline">Δ' = 4 − 1 = 3 &gt; 0</span> và <span class="m-inline">x₁x₂ = 1 ≠ 0</span> nên có hai nghiệm thực khác <code>0</code> (do đó <span class="m-inline">S₀ = x₁⁰ + x₂⁰ = 1 + 1 = 2</span> hoàn toàn xác định). Với mọi <span class="m-inline">n ≥ 2</span>, nhân hai vế của <span class="m-inline">x² = 4x − 1</span> với <span class="m-inline">x<sup>n−2</sup></span> được <span class="m-inline">xⁿ = 4x<sup>n−1</sup> − x<sup>n−2</sup></span>. Cộng theo hai nghiệm:</p>
          <div class="math-block">Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub> &nbsp;&nbsp; (với S₀ = 2, S₁ = 4)</div>
          <p>Tính nối tiếp: <span class="m-inline">S₂ = 4(4) − 2 = 14 → S₃ = 4(14) − 4 = 52 → S₄ = 4(52) − 14 = <b>194</b></span>!</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Giải nghiệm trực tiếp: <span class="m-inline">x₁ = 2 + √3</span> và <span class="m-inline">x₂ = 2 − √3</span>. Bình phương hai nhịp: <span class="m-inline">x₁² = 7 + 4√3 ⇒ x₁⁴ = (7 + 4√3)² = 97 + 56√3</span>, tương tự nghiệm liên hợp <span class="m-inline">x₂⁴ = 97 − 56√3</span>. Cộng lại phần vô tỉ <span class="m-inline">±56√3</span> tự triệt tiêu sạch: <span class="m-inline">S₄ = 97 + 97 = <b>194</b></span>!</p>
          <p><i>(Giải thích hiện tượng thú vị: Vì <span class="m-inline">0 &lt; x₂ = 2 − √3 ≈ 0.268 &lt; 1</span> nên <span class="m-inline">0 &lt; x₂⁴ ≈ 0.0052 &lt; 1</span>, suy ra <span class="m-inline">193 &lt; x₁⁴ = 194 − x₂⁴ &lt; 194 ⇒ ⌊(2 + √3)⁴⌋ = 193</span> — đó là lý do bấm máy <span class="m-inline">(2 + √3)⁴ ≈ 193.9948</span> sát số nguyên 194 đến kỳ lạ!).</i></p>
        `
      }
    }
  });

  patch('401-2', {
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra <code>Δ' &gt; 0</code> &amp; tính các tổng bậc thấp theo Viète):</b> Phương trình <span class="m-inline">x² − 4x + 1 = 0</span> có <span class="m-inline">Δ' = 4 − 1 = 3 &gt; 0</span> nên có hai nghiệm thực <span class="m-inline">x₁, x₂</span> thỏa <span class="m-inline">S₁ = x₁ + x₂ = 4</span> và <span class="m-inline">P = x₁x₂ = 1</span>. Ta tính độc lập bậc 2 và bậc 3:</p>
      <ul>
        <li><span class="m-inline">S₂ = x₁² + x₂² = S₁² − 2P = 4² − 2(1) = 14</span>.</li>
        <li><span class="m-inline">S₃ = x₁³ + x₂³ = S₁³ − 3P·S₁ = 4³ − 3(1)(4) = 64 − 12 = 52</span>.</li>
      </ul>
      <p><b>Bước 2 (Động cơ ghép tích <code>Bậc 2 × Bậc 3</code> — Chuẩn tự luận Viète Lớp 9):</b> Vì <span class="m-inline">2 + 3 = 5</span> (tối ưu hơn <code>1 + 4</code> vì không phải tính <code>S₄</code> và hai hạng tử chéo chỉ chênh nhau 1 bậc!), nhân hai tổng đối xứng:</p>
      <div class="math-block">(x₁² + x₂²)(x₁³ + x₂³) = (x₁⁵ + x₂⁵) + x₁²x₂²(x₁ + x₂) &nbsp;⇒&nbsp; S₅ = S₂ · S₃ − P² · S₁</div>
      <p>Thay số: <span class="m-inline">S₅ = 14 × 52 − 1² × 4 = 728 − 4 = <b>724</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Truy hồi Tuyến tính Newton &amp; Kiểm chứng Nhị thức Pascal bậc 5):</b><br/>
      • <b>Truy hồi Newton (10 giây cho AIME):</b> Vì <span class="m-inline">x² = 4x − 1 ⇒ Sₙ = 4S<sub>n−1</sub> − S<sub>n−2</sub></span> với <span class="m-inline">S₀ = 2, S₁ = 4</span>: tính thẳng <span class="m-inline">S₂ = 14 → S₃ = 52 → S₄ = 194 → S₅ = 4(194) − 52 = 776 − 52 = <b>724</b></span>!<br/>
      • <b>Kiểm chứng độc lập bằng Nhị thức bậc 5:</b> <span class="m-inline">4⁵ = (x₁ + x₂)⁵ = S₅ + 5P·S₃ + 10P²·S₁ ⇒ 1024 = S₅ + 5(1)(52) + 10(1)(4) = S₅ + 300 ⇒ S₅ = <b>724</b></span>!</p>
    `
  });

  patch('401-3', {
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện có nghiệm thực &amp; Hệ thức Viète):</b> Phương trình <span class="m-inline">x² − 5x + 2 = 0</span> có <span class="m-inline">Δ = (−5)² − 4(1)(2) = 17 &gt; 0</span> nên có hai nghiệm thực phân biệt <span class="m-inline">x₁, x₂</span> thỏa <span class="m-inline">x₁ + x₂ = 5</span> và <span class="m-inline">x₁x₂ = 2</span>.</p>
      <p><b>Bước 2 (Dùng chính phương trình gốc khử tính bất đối xứng):</b> Vì <span class="m-inline">x₂</span> là nghiệm của <span class="m-inline">x² − 5x + 2 = 0</span> nên <span class="m-inline">5x₂ − 2 = x₂²</span>. Nhân cả hai vế với <span class="m-inline">x₂²</span>:</p>
      <div class="math-block">5x₂³ − 2x₂² = x₂²(5x₂ − 2) = x₂² · x₂² = x₂⁴</div>
      <p>Thay vào biểu thức đề bài, sự bất đối xứng biến mất hoàn toàn: <span class="m-inline">M = x₁⁴ + x₂⁴</span>!</p>
      <p><b>Bước 3 (Tính tổng bậc 4):</b> <span class="m-inline">S₂ = x₁² + x₂² = 5² − 2(2) = 21</span> ⇒ <span class="m-inline">M = S₂² − 2(x₁x₂)² = 21² − 2(2²) = 441 − 8 = <b>433</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Hạ bậc toàn bộ xuống bậc nhất <span class="m-inline">ax + b</span> — Giải được mọi biểu thức đa thức bậc cao!):</b><br/>
      Với <span class="m-inline">Δ = 17 &gt; 0</span>, mọi nghiệm đều thỏa mãn quy tắc hạ bậc <span class="m-inline">x² = 5x − 2</span>:<br/>
      • Hạ bậc <span class="m-inline">x₁⁴</span>: <span class="m-inline">x₁⁴ = (x₁²)² = (5x₁ − 2)² = 25x₁² − 20x₁ + 4 = 25(5x₁ − 2) − 20x₁ + 4 = 105x₁ − 46</span>.<br/>
      • Hạ bậc cụm của <span class="m-inline">x₂</span>: <span class="m-inline">5x₂³ − 2x₂² = x₂²(5x₂ − 2) = x₂² · x₂² = x₂⁴ = 105x₂ − 46</span>.<br/>
      Cộng hai vế: <span class="m-inline">M = 105(x₁ + x₂) − 92 = 105 × 5 − 92 = 525 − 92 = <b>433</b></span>!</p>
    `
  });

  patch('401-4', {
    solutionHtml: `
      <p><b>Bước 1 (Kiểm tra điều kiện có nghiệm thực &amp; Điều kiện mẫu khác 0):</b> Phương trình <span class="m-inline">x² − 6x + 2 = 0</span> có <span class="m-inline">Δ' = (−3)² − 1·2 = 7 &gt; 0</span> nên có hai nghiệm thực <span class="m-inline">x₁, x₂</span>. Theo Định lý Viète: <span class="m-inline">S₁ = x₁ + x₂ = 6</span> và <span class="m-inline">P = x₁x₂ = 2 ≠ 0</span> (suy ra <span class="m-inline">x₁ ≠ 0, x₂ ≠ 0</span> nên biểu thức phân thức <code>K</code> hoàn toàn xác định!).</p>
      <p><b>Bước 2 (Quy đồng mẫu chung &amp; Bình phương hai nhịp):</b></p>
      <div class="math-block">K = ${frac('x₁³','x₂')} + ${frac('x₂³','x₁')} = ${frac('x₁⁴ + x₂⁴','x₁x₂')} = ${frac('S₄','P')}</div>
      <ul>
        <li><span class="m-inline">S₂ = x₁² + x₂² = S₁² − 2P = 6² − 2(2) = 32</span>.</li>
        <li><span class="m-inline">S₄ = x₁⁴ + x₂⁴ = S₂² − 2P² = 32² − 2(2²) = 1024 − 8 = 1016</span>.</li>
      </ul>
      <p>Vậy <span class="m-inline">K = ${frac('1016','2')} = <b>508</b></span>.</p>
    `
  });

  // 402-1..4: Lý giải chặt thứ tự tiếp điểm T nằm giữa T₁, T₂ (loại bánh xe bao ngoài r=36), dấu '+' trong Descartes, và không cắt bánh xe R₂ ở 402-4!
  patch('402-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chứng minh Bổ đề Đoạn tiếp tuyến chung ngoài <code>2√(AB)</code>):</b> Gọi hai đường tròn bán kính <code>A, B</code> nằm cùng phía mặt đất <code>d</code>, tiếp xúc ngoài nhau (<span class="m-inline">O₁O₂ = A + B</span>) và tiếp xúc <code>d</code> tại <span class="m-inline">T₁, T₂</span> (<span class="m-inline">O₁T₁ ⊥ d, O₂T₂ ⊥ d ⇒ O₁T₁ ∥ O₂T₂</span>). Hạ đường vuông góc từ tâm nhỏ sang bán kính lớn tạo tam giác vuông có cạnh huyền <span class="m-inline">A + B</span> và một cạnh góc vuông <span class="m-inline">|A − B|</span> ⇒ Khoảng cách hai tiếp điểm là:</p>
          <div class="math-block">T₁T₂ = √((A + B)² − (A − B)²) = √(4AB) = 2√(AB)</div>
          <p><b>Bước 2 (Xác định thứ tự tiếp điểm &amp; giải tìm <code>r</code>):</b> Vì đường tròn nhỏ <code>(r)</code> nằm lọt ở khe dưới giữa hai bánh xe và mặt đất (<code>r &lt; 4 &lt; 9</code>), tiếp điểm <code>T</code> của nó trên <code>d</code> nằm giữa <span class="m-inline">T₁</span> và <span class="m-inline">T₂</span>:</p>
          <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 2√(9r) + 2√(4r) = 2√(9 × 4) &nbsp;⇔&nbsp; 5√r = 6 &nbsp;⇒&nbsp; r = <b>${frac('36','25')} = 1.44 cm</b></div>
        `
      },
      1: {
        bodyHtml: `
          <p>Với ba đường tròn bán kính <span class="m-inline">R₁, R₂, r</span> đôi một tiếp xúc ngoài trên cùng tiếp tuyến <code>d</code> trong đó <code>(r)</code> nằm ở khe giữa, chia hai vế của đẳng thức cộng đoạn tiếp điểm <span class="m-inline">2√(R₁r) + 2√(R₂r) = 2√(R₁R₂)</span> cho <span class="m-inline">2√(R₁R₂r) &gt; 0</span> ta thu được <b>Hệ thức Nghịch đảo Căn</b>:</p>
          <div class="math-block">${frac('1','√r')} = ${frac('1','√R₁')} + ${frac('1','√R₂')} = ${frac('1','3')} + ${frac('1','2')} = ${frac('5','6')} &nbsp;⇒&nbsp; √r = ${frac('6','5')} &nbsp;⇒&nbsp; r = <b>${frac('36','25')} = 1.44 cm</b></div>
        `
      },
      2: {
        bodyHtml: `
          <p>Đặt độ cong <span class="m-inline">k = 1/R</span> (mặt đất phẳng <code>d</code> coi như đường tròn bán kính vô cực nên <span class="m-inline">k₄ = 0</span>). Theo Định lý Descartes (1643) cho 4 đường tròn đôi một tiếp xúc ngoài:</p>
          <div class="math-block">(k₁ + k₂ + k₃)² = 2(k₁² + k₂² + k₃²) &nbsp;⇔&nbsp; [k₃ − (k₁ + k₂)]² = 4k₁k₂ &nbsp;⇔&nbsp; k₃ = (√k₁ ± √k₂)²</div>
          <p><i>Vì sao chọn dấu <code>(+)</code>?</i> Vì viên bi <code>(r)</code> nằm lọt ở khe nhỏ giữa hai bánh xe (<span class="m-inline">r &lt; 4 ⇒ k₃ &gt; k₂ &gt; k₁</span>) nên phải lấy nghiệm lớn <span class="m-inline">√k₃ = √k₁ + √k₂ = ${frac('1','3')} + ${frac('1','2')} = ${frac('5','6')} ⇒ r = <b>${frac('36','25')} = 1.44 cm</b></span>! <i>(Nghiệm dấu <code>−</code> cho <span class="m-inline">√k₃ = 1/6 ⇒ r = 36 cm</span> chính là bánh xe khổng lồ tiếp xúc ngoài ở phía bên kia bánh xe 4 cm!).</i></p>
        `
      }
    }
  });

  patch('402-2', {
    solutionHtml: `
      <p><b>Bước 1 (Bổ đề khoảng cách hai tiếp điểm trên mặt đất <code>d</code>):</b> Hai đường tròn bán kính <code>A, B</code> nằm cùng phía bờ <code>d</code>, tiếp xúc ngoài nhau và tiếp xúc <code>d</code> tạo hình thang vuông có cạnh xiên <code>A + B</code>, hiệu hai đáy <code>|A − B|</code>, nên đoạn nối hai tiếp điểm dài <span class="m-inline">√((A+B)² − (A−B)²) = 2√(AB)</span>.</p>
      <p><b>Bước 2 (Chứng minh tiếp điểm <code>T</code> nằm giữa <code>T₁</code> và <code>T₂</code>):</b> Gọi <span class="m-inline">T₁, T, T₂</span> là tiếp điểm của <span class="m-inline">(16), (r), (9)</span> trên <code>d</code>. Vì <code>(r)</code> là đường tròn nhỏ (<span class="m-inline">r &lt; 9 &lt; 16</span>), ta có <span class="m-inline">T₁T = 8√r &lt; 24 = T₁T₂</span> và <span class="m-inline">TT₂ = 6√r &lt; 24 = T₁T₂</span>, nên trên đường thẳng <code>d</code> điểm <code>T</code> bắt buộc phải nằm giữa <span class="m-inline">T₁</span> và <span class="m-inline">T₂</span>:</p>
      <div class="math-block">T₁T + TT₂ = T₁T₂ &nbsp;⇔&nbsp; 2√(16r) + 2√(9r) = 2√(16 × 9) &nbsp;⇔&nbsp; 7√r = 12 &nbsp;⇒&nbsp; r = <b>${frac('144','49')} cm</b></div>
    `
  });

  patch('402-3', {
    solutionHtml: `
      <p><b>Bước 1 (Thiết lập đẳng thức cộng đoạn tiếp điểm chuẩn tự luận Lớp 9):</b> Gọi <span class="m-inline">T₁, T, T₂</span> lần lượt là tiếp điểm của <span class="m-inline">(R₁ = 9), (r = 4), (R₂)</span> trên đường thẳng <code>d</code>. Theo bổ đề hình thang vuông tiếp tuyến chung, khoảng cách tiếp điểm giữa hai đường tròn bán kính <code>A, B</code> tiếp xúc ngoài là <span class="m-inline">2√(AB)</span>. Vì viên bi nhỏ nhất <code>r = 4</code> nằm ở khe giữa hai đường tròn kia nên <code>T</code> nằm giữa <span class="m-inline">T₁</span> và <span class="m-inline">T₂</span>:</p>
      <div class="math-block">2√(9 × 4) + 2√(4 × R₂) = 2√(9 × R₂)</div>
      <p><b>Bước 2 (Chia hai vế hoặc giải trực tiếp theo <code>√R₂</code>):</b> Thu gọn cho <code>2</code> được <span class="m-inline">6 + 2√R₂ = 3√R₂ ⇔ √R₂ = 6 ⇒ <b>R₂ = 36 cm</b></span>. <i>(Kiểm tra tồn tại hình học: <code>r = 4 &lt; min(9, 36)</code> và ba đoạn nối tâm <code>13, 40, 45</code> thỏa bất đẳng thức tam giác <code>13 + 40 &gt; 45</code> ✓).</i></p>
    `
  });

  patch('402-4', {
    solutionHtml: `
      <p><b>Bước 1 (Áp dụng đệ quy cấu hình 3 đường tròn tiếp xúc):</b> Ba đường tròn <span class="m-inline">(R₁ = 9)</span>, <span class="m-inline">(r₁ = 36/25)</span> và viên bi mới <span class="m-inline">(r₂)</span> nằm cùng phía bờ <code>d</code>, đôi một tiếp xúc ngoài và cùng tiếp xúc <code>d</code> với <span class="m-inline">(r₂)</span> nằm ở khe giữa <span class="m-inline">(R₁)</span> và <span class="m-inline">(r₁)</span>. Theo hệ thức cộng đoạn tiếp điểm (chia cho <span class="m-inline">2√(R₁r₁r₂)</span>):</p>
      <div class="math-block">${frac('1','√r₂')} = ${frac('1','√R₁')} + ${frac('1','√r₁')} = ${frac('1','3')} + ${frac('5','6')} = ${frac('7','6')} &nbsp;⇒&nbsp; r₂ = (${frac('6','7')})² = ${frac('36','49')} cm</div>
      <p><b>Bước 2 (Kiểm tra không giao lấn bánh xe <code>R₂ = 4</code> &amp; tính <code>p + q</code>):</b> Đặt trục số trên <code>d</code> với <span class="m-inline">T₁ = 0</span> thì tiếp điểm viên bi mới tại <span class="m-inline">T' = 2√(9 · 36/49) = 36/7</span> nằm gọn giữa <span class="m-inline">T₁ = 0</span> và <span class="m-inline">T* = 36/5</span>, cách tiếp điểm <span class="m-inline">T₂ = 12</span> một đoạn ngang <span class="m-inline">12 − 36/7 = 48/7 &gt; 4 + 36/49</span> (tách rời hoàn toàn khỏi bánh xe <code>R₂ = 4</code> ✓). Vì <code>ƯCLN(36, 49) = 1</code> nên <span class="m-inline">p = 36, q = 49 ⇒ p + q = <b>85</b></span>.</p>
    `
  });

  // 403-1..4: Khép kín song ánh nhị phân, TÁCH SẠCH 403-2, và DẪN XUẤT SƠ CẤP DÃY JACOBSTHAL LỚP 9 KHÔNG CẦN PHƯƠNG TRÌNH ĐẶC TRƯNG Ở 403-3!
  patch('403-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Gọi <code>F(n)</code> là số chuỗi nhị phân an toàn (không chứa <code>"11"</code>) có độ dài <code>n</code>. Kiểm tra cơ sở: <code>F(1) = 2</code> (<code>0, 1</code>) và <code>F(2) = 3</code> (<code>00, 01, 10</code>). Với mọi <code>n ≥ 3</code>, phân hoạch tập chuỗi an toàn độ dài <code>n</code> theo bit cuối cùng:</p>
          <ul>
            <li><b>Tận cùng bằng <code>0</code>:</b> <code>n − 1</code> bit đầu là chuỗi an toàn bất kỳ độ dài <code>n − 1</code> (và ngược lại nối thêm <code>"0"</code> vào cuối chuỗi an toàn bất kỳ không bao giờ tạo ra <code>"11"</code>!) → có <code>F(n − 1)</code> chuỗi.</li>
            <li><b>Tận cùng bằng <code>1</code>:</b> Để không sinh <code>"11"</code> ở cuối, bit thứ <code>n − 1</code> bắt buộc phải là <code>0</code> (đuôi <code>"01"</code>), còn <code>n − 2</code> bit đầu là chuỗi an toàn bất kỳ (ngược lại nối <code>"01"</code> vào cuối chuỗi an toàn độ dài <code>n − 2</code> luôn bắt đầu mối nối bằng <code>0</code> nên an toàn 100%!) → có <code>F(n − 2)</code> chuỗi.</li>
          </ul>
          <div class="math-block">F(n) = F(n − 1) + F(n − 2)</div>
          <p>Tính lần lượt: <code>F(1)=2, F(2)=3, F(3)=5, F(4)=8, F(5)=13, F(6)=21, F(7)=34, F(8)=55, F(9)=89</code> ⇒ <span class="m-inline">F(10) = 89 + 55 = <b>144</b></span>.</p>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Đếm trực tiếp theo số lượng chữ số <code>1</code> bằng Bổ đề Chèn khe:</b> Giả sử chuỗi có đúng <code>k</code> chữ số <code>1</code> và <span class="m-inline">10 − k</span> chữ số <code>0</code>. Đặt <span class="m-inline">10 − k</span> chữ số <code>0</code> làm vách ngăn tạo ra <span class="m-inline">(10 − k) + 1 = 11 − k</span> khe xen kẽ (gồm cả 2 đầu). Để không có hai số <code>1</code> nào kề nhau, điều kiện cần và đủ là <code>k</code> chữ số <code>1</code> phải đặt vào <code>k</code> khe phân biệt trong <span class="m-inline">11 − k</span> khe này (đòi hỏi <span class="m-inline">k ≤ 11 − k ⇔ k ≤ 5</span>):</p>
          <div class="math-block">∑<sub>k=0</sub>⁵ ${binom('11 − k', 'k')} = ${binom(11,0)} + ${binom(10,1)} + ${binom(9,2)} + ${binom(8,3)} + ${binom(7,4)} + ${binom(6,5)} = 1 + 10 + 36 + 56 + 35 + 6 = <b>144</b></div>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Góc nhìn Chuyên Tin — Nhân Ma trận Lũy thừa Nhị phân <code>O(log N)</code>:</b> Viết hệ thức <span class="m-inline">F(n) = 1·F(n−1) + 1·F(n−2)</span> và <span class="m-inline">F(n−1) = 1·F(n−1) + 0·F(n−2)</span> dưới dạng nhân ma trận <span class="m-inline">[F(n), F(n−1)]ᵀ = M · [F(n−1), F(n−2)]ᵀ = M<sup>n−2</sup> · [3, 2]ᵀ</span> với <span class="m-inline">M = [[1, 1], [1, 0]]</span>.</p>
          <p>Bình phương liên tiếp 3 nhịp cho <span class="m-inline">M⁸</span>: <span class="m-inline">M² = [[2,1],[1,1]] → M⁴ = [[5,3],[3,2]] → M⁸ = [[34,21],[21,13]]</span> ⇒ <span class="m-inline">F(10) = 34 × 3 + 21 × 2 = 102 + 42 = <b>144</b></span> (giải được cả <span class="m-inline">n = 10¹⁸</span> chỉ sau 60 phép nhân ma trận!).</p>
        `
      }
    }
  });

  patch('403-2', {
    solutionHtml: `
      <p><b>Bước 1 (Quy hoạch động mảng 1 chiều với trạng thái bậc cấm <code>W(5) = 0</code>):</b> Gọi <code>W(k)</code> là số cách leo từ sàn nhà (bậc 0, quy ước <code>W(0) = 1</code> trạng thái xuất phát) lên tới bậc <code>k</code>. Ở mỗi bậc hợp lệ <code>k ≥ 2</code>, bước cuối cùng chỉ có thể bước 1 bậc từ <code>k − 1</code> hoặc bước đôi 2 bậc từ <code>k − 2</code> nên <span class="m-inline">W(k) = W(k − 1) + W(k − 2)</span>:</p>
      <ul>
        <li>Đoạn dưới bậc gãy: <code>W(1) = 1</code>, <code>W(2) = 2</code>, <code>W(3) = 3</code>, <code>W(4) = 5</code>.</li>
        <li>Tại bậc 5 bị gãy (tuyệt đối không có hành trình hợp lệ nào kết thúc hay đi qua bậc 5): khóa cứng <b><code>W(5) = 0</code></b>!</li>
        <li>Đoạn trên bậc gãy: <span class="m-inline">W(6) = W(5) + W(4) = 0 + 5 = 5</span>; <span class="m-inline">W(7) = W(6) + W(5) = 5 + 0 = 5</span>; <span class="m-inline">W(8) = 5 + 5 = 10</span>; <span class="m-inline">W(9) = 10 + 5 = <b>15 cách</b></span>.</li>
      </ul>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích "Điểm thắt cổ chai" 4 → 6 &amp; Kiểm chứng bằng Phần bù):</b><br/>
      • <b>Tách tích qua cú nhảy bắt buộc <code>4 → 6</code>:</b> Vì mỗi bước tối đa 2 bậc (không thể nhảy từ 3 thẳng lên 6!) mà bậc 5 bị gãy, 100% hành trình hợp lệ bắt buộc phải: (1) Leo từ <code>0 → 4</code> (có <code>5</code> cách); (2) Nhảy 1 bước đôi duy nhất từ <code>4 → 6</code> (<code>1</code> cách); (3) Leo từ <code>6 → 9</code> tương đương leo 3 bậc (<code>3</code> cách) ⇒ Theo quy tắc nhân: <span class="m-inline">5 × 1 × 3 = <b>15 cách</b></span>!<br/>
      • <b>Kiểm chứng bằng Phần bù:</b> Tổng số cách leo 9 bậc không ràng buộc là <code>55</code> cách; số cách vi phạm (có dẫm vào bậc 5) bằng <code>(số cách 0 → 5) × (số cách 5 → 9) = 8 × 5 = 40</code> cách ⇒ Còn lại <span class="m-inline">55 − 40 = <b>15 cách</b></span>!</p>
    `
  });

  patch('403-3', {
    solutionHtml: `
      <p><b>Bước 1 (Phân hoạch vét cạn theo cột cuối cùng thứ <code>n</code> — Chứng minh không có biên răng cưa):</b> Gọi <span class="m-inline">aₙ</span> là số cách lát hành lang <code>2 × n</code> (<span class="m-inline">a₁ = 1, a₂ = 3</span>). Xét 2 ô vuông ở cột cuối cùng thứ <code>n</code>:</p>
      <ul>
        <li><b>Trường hợp 1:</b> Hai ô cột <code>n</code> thuộc cùng <b>1 viên <code>1 × 2</code> đặt dọc</b> → Phần còn lại là bảng phẳng <code>2 × (n − 1)</code> có <span class="m-inline">a<sub>n−1</sub></span> cách lát.</li>
        <li><b>Trường hợp 2:</b> Không có viên dọc ở cột <code>n</code>. Khi đó hoặc cả 4 ô ở 2 cột cuối được phủ bởi <b>1 viên vuông <code>2 × 2</code></b>, hoặc ô trên <code>(1, n)</code> được phủ bởi 1 viên <code>1 × 2</code> đặt ngang — buộc ô dưới <code>(2, n)</code> cũng phải được phủ bởi <b>1 viên <code>1 × 2</code> đặt ngang</b> ngay dưới nó! Cả 2 kiểu này đều khóa khít khối <code>2 × 2</code> cuối cùng và để lại bảng phẳng <code>2 × (n − 2)</code> → có <span class="m-inline">2 · a<sub>n−2</sub></span> cách.</li>
      </ul>
      <p><b>Bước 2 (Tính dãy truy hồi <span class="m-inline">aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></span>):</b> <code>a₁ = 1, a₂ = 3 → a₃ = 5 → a₄ = 11 → a₅ = 21 → a₆ = 43 → a₇ = 85 → a₈ = 85 + 2(43) = <b>171 cách</b></code>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Dẫn xuất Sơ Cấp Công Thức Đóng Dãy Jacobsthal Thuần Đại Số Lớp 9!):</b><br/>
      Từ <span class="m-inline">aₙ = a<sub>n−1</sub> + 2a<sub>n−2</sub></span> (<code>n ≥ 3</code>) với <span class="m-inline">a₁ = 1, a₂ = 3</span>, ta biến đổi thành hai dãy cấp số nhân sơ cấp:<br/>
      • <b>Cộng <span class="m-inline">a<sub>n−1</sub></span> vào hai vế:</b> <span class="m-inline">aₙ + a<sub>n−1</sub> = 2(a<sub>n−1</sub> + a<sub>n−2</sub>) = ··· = 2<sup>n−2</sup>(a₂ + a₁) = 2<sup>n−2</sup> · 4 = 2ⁿ</span> &nbsp; <code>(1)</code>.<br/>
      • <b>Trừ <span class="m-inline">2a<sub>n−1</sub></span> ở hai vế:</b> <span class="m-inline">aₙ − 2a<sub>n−1</sub> = −(a<sub>n−1</sub> − 2a<sub>n−2</sub>) = ··· = (−1)<sup>n−2</sup>(a₂ − 2a₁) = (−1)ⁿ</span> &nbsp; <code>(2)</code>.<br/>
      Lấy <code>2 × (1) + (2)</code> khử sạch <span class="m-inline">a<sub>n−1</sub></span> được ngay <span class="m-inline">3aₙ = 2<sup>n+1</sup> + (−1)ⁿ ⇒ aₙ = ${frac('2<sup>n+1</sup> + (−1)ⁿ','3')}</span>! Thay <code>n = 8</code>: <span class="m-inline">a₈ = ${frac('2⁹ + 1','3')} = ${frac('513','3')} = <b>171 cách</b></span>!</p>
    `
  });

  // 404-1..4: Điều kiện tam giác nhọn 13-14-15, SỬA TRIỆT ĐỂ 404-2 (Cách 1 AK=2R, Cách 2 Heron R=abc/4S), tự chứa 404-3, chứng minh véc-tơ Sylvester 404-4!
  patch('404-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Kiểm tra tam giác nhọn &amp; tính chân đường cao <code>D</code> trên cạnh <code>BC = 14</code>):</b> Vì <span class="m-inline">13² + 14² = 365 &gt; 225 = 15²</span> nên <code>△ABC</code> có cả 3 góc đều nhọn ⇒ Chân đường cao <code>D</code> nằm trong đoạn <code>BC</code> và trực tâm <code>H</code> nằm trong đoạn <code>AD</code>. Đặt <code>BD = x ⇒ DC = 14 − x</code>, áp dụng Pythagore cho <code>△ABD</code> và <code>△ACD</code>:</p>
          <div class="math-block">13² − x² = AD² = 15² − (14 − x)² &nbsp;⇔&nbsp; 28x = 140 &nbsp;⇒&nbsp; x = 5</div>
          <p>Vậy <code>BD = 5, DC = 9</code> và <span class="m-inline">AD = √(13² − 5²) = 12</span>.</p>
          <p><b>Bước 2 (Tam giác đồng dạng tìm <code>DH</code>):</b> Kẻ đường cao <code>BE ⊥ AC</code> cắt <code>AD</code> tại trực tâm <code>H</code>. Ta có <span class="m-inline">∠BHD = 90° − ∠HBD = ∠ACD</span> và <span class="m-inline">∠BDH = ∠ADC = 90° ⇒ △BDH ~ △ADC (g.g)</span>:</p>
          <div class="math-block">${frac('DH','BD')} = ${frac('DC','AD')} &nbsp;⇒&nbsp; DH = ${frac('5 × 9','12')} = ${frac('15','4')} = 3.75</div>
          <p><b>Bước 3:</b> Do <code>H</code> nằm giữa <code>A</code> và <code>D</code> nên <span class="m-inline">AH = AD − DH = 12 − 3.75 = <b>8.25 (= 33/4)</b></span>.</p>
        `
      }
    }
  });

  patch('404-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Diện tích Heron &amp; <span class="m-inline">R = abc / (4S)</span> — Giải nhanh 15 giây chuẩn AIME!):</b><br/>
      • <b>Dẫn xuất nhanh <span class="m-inline">R = abc / (4S)</span>:</b> Từ hệ thức đồng dạng ở Cách 1 có <span class="m-inline">AB · AC = 2R · AD</span>; nhân cả hai vế với cạnh đáy <code>BC</code> được <span class="m-inline">AB · BC · CA = 2R · (BC · AD) = 4R · S<sub>ABC</sub> ⇒ R = ${frac('abc','4S')}</span>.<br/>
      • <b>Tính diện tích tam giác <code>13 – 14 – 15</code> bằng Heron:</b> Nửa chu vi <span class="m-inline">p = (13 + 14 + 15)/2 = 21</span> ⇒ <span class="m-inline">S = √(21 · (21−13) · (21−14) · (21−15)) = √(21 · 8 · 7 · 6) = √(7² · 3² · 4²) = 84</span>.<br/>
      • Thay vào công thức: <span class="m-inline">R = ${frac('13 × 14 × 15','4 × 84')} = ${frac('13 × 15','24')} = <b>${frac('65','8')} = 8.125</b></span>!</p>
    `
  });

  patch('404-3', {
    solutionHtml: `
      <p><b>Bước 1 (Tính khoảng cách <code>OM</code> từ tâm <code>O</code> tới dây <code>BC</code>):</b> Góc nội tiếp <span class="m-inline">∠BAC = 60°</span> chắn cung <code>BC</code> nên góc ở tâm <span class="m-inline">∠BOC = 2 × 60° = 120°</span>. Gọi <code>M</code> là trung điểm dây <code>BC</code> (<span class="m-inline">OM ⊥ BC</span>), tam giác vuông <code>△OMB</code> có <span class="m-inline">∠BOM = 60°</span> và <span class="m-inline">OB = R = 10 cm</span> ⇒ <span class="m-inline">OM = R · cos 60° = 10 × ½ = 5 cm</span>.</p>
      <p><b>Bước 2 (Chứng minh tự chứa bổ đề <code>AH = 2 · OM</code>):</b> Kẻ đường kính <code>BK</code> của <code>(O)</code>. Khi đó <span class="m-inline">∠BCK = 90° ⇒ CK ⊥ BC</span> (mà <span class="m-inline">AH ⊥ BC ⇒ AH ∥ CK</span>) và <span class="m-inline">∠BAK = 90° ⇒ AK ⊥ AB</span> (mà <span class="m-inline">CH ⊥ AB ⇒ AK ∥ CH</span>). Suy ra tứ giác <code>AHCK</code> là hình bình hành ⇒ <span class="m-inline">AH = CK</span>. Mà <code>OM</code> là đường trung bình của <code>△BCK</code> nên <span class="m-inline">CK = 2 · OM</span>. Vậy <span class="m-inline">AH = 2 · OM = 2 × 5 = <b>10 cm</b></span>!</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Tam giác đồng dạng chân đường cao <span class="m-inline">△AEF ~ △ABC</span> theo tỉ số <span class="m-inline">cos A</span>):</b><br/>
      Kẻ các đường cao <code>BE ⊥ AC, CF ⊥ AB</code> cắt nhau tại trực tâm <code>H</code> (với <code>△ABC</code> nhọn có <code>∠A = 60°</code>):<br/>
      • Trong hai tam giác vuông <code>△AEB</code> và <code>△AFC</code> có <span class="m-inline">${frac('AE','AB')} = cos A = ${frac('AF','AC')}</span> và góc <code>∠BAC</code> chung ⇒ <span class="m-inline">△AEF ~ △ABC (c.g.c)</span> theo tỉ số đồng dạng <span class="m-inline">k = cos 60° = ½</span>.<br/>
      • Mặt khác, tứ giác <code>AEHF</code> có <span class="m-inline">∠AEH + ∠AFH = 90° + 90° = 180°</span> nên nội tiếp đường tròn đường kính <code>AH</code> (tức bán kính ngoại tiếp của <code>△AEF</code> là <span class="m-inline">R<sub>AEF</sub> = AH / 2</span>).<br/>
      • Tỉ số bán kính ngoại tiếp của hai tam giác đồng dạng bằng đúng tỉ số đồng dạng: <span class="m-inline">${frac('AH / 2','R')} = cos 60° = ${frac('1','2')} ⇒ AH = R = <b>10 cm</b></span>!</p>
    `
  });

  patch('404-4', {
    solutionHtml: `
      <p><b>Bước 1 (Tính các đoạn chiếu từ trung điểm <code>M</code> và chân đường cao <code>D</code> trên đáy <code>BC = 14</code>):</b> Vì <span class="m-inline">13² + 14² &gt; 15²</span> nên <code>△ABC</code> là <b>tam giác nhọn</b> — cả tâm ngoại tiếp <code>O</code> lẫn trực tâm <code>H</code> đều nằm bên trong tam giác (cùng phía với đỉnh <code>A</code> so với bờ <code>BC</code>). Từ <code>BD = 5, AD = 12</code> (Pythagore) và trung điểm <code>M</code> của <code>BC</code> (<code>BM = 7</code>):</p>
      <ul>
        <li>Khoảng cách ngang giữa hai đường vuông góc <code>OM</code> và <code>HD</code> là: <span class="m-inline">MD = BM − BD = 7 − 5 = 2</span>.</li>
        <li>Từ <span class="m-inline">△BDH ~ △ADC ⇒ DH = ${frac('BD · DC','AD')} = ${frac('5 × 9','12')} = ${frac('15','4')} = ${frac('30','8')}</span>.</li>
        <li>Từ bổ đề <code>AH = 2·OM</code>: <span class="m-inline">AH = 12 − ${frac('15','4')} = ${frac('33','4')} ⇒ OM = ${frac('33','8')}</span> (cùng hướng dương phía trên <code>BC</code>).</li>
      </ul>
      <p><b>Bước 2 (Dựng hình chữ nhật chiếu tính <code>OH²</code>):</b> Hạ <code>HK ⊥ OM</code> tại <code>K</code>, tam giác vuông <code>△OKH</code> có <span class="m-inline">HK = MD = 2</span> và <span class="m-inline">OK = |OM − DH| = ${frac('33','8')} − ${frac('30','8')} = ${frac('3','8')}</span>:</p>
      <div class="math-block">OH² = 2² + (${frac('3','8')})² = 4 + ${frac('9','64')} = ${frac('265','64')} &nbsp;⇒&nbsp; 64 · OH² = <b>265</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh 2 dòng Công thức Véc-tơ Euler – Sylvester <span class="m-inline">OH² = 9R² − (a² + b² + c²)</span>):</b><br/>
      • <b>Chứng minh bằng tích vô hướng:</b> Với tâm ngoại tiếp <code>O</code>, ta có hệ thức Sylvester <span class="m-inline">OH = OA + OB + OC</span> (véc-tơ; dễ thấy từ <span class="m-inline">AH = 2·OM = OB + OC</span>!). Mặt khác <span class="m-inline">c² = |OB − OA|² = OA² + OB² − 2·OA·OB = 2R² − 2·OA·OB ⇒ 2·OA·OB = 2R² − c²</span>. Bình phương vô hướng <span class="m-inline">OH² = (OA + OB + OC)² = 3R² + (2R² − a²) + (2R² − b²) + (2R² − c²) = 9R² − (a² + b² + c²)</span>!<br/>
      • <b>Thay số cho tam giác <code>(13, 14, 15)</code> với <span class="m-inline">R = 65/8</span>:</b> <span class="m-inline">64 · OH² = 9 × 65² − 64(13² + 14² + 15²) = 38025 − 64 × 590 = 38025 − 37760 = <b>265</b></span>!</p>
    `,
    altMethodAndTrapHtml: `
      <div class="trap-title">⚠ Hai cái bẫy tọa độ hình học rất dễ mất điểm ở Câu cuối Chuyên Toán!</div>
      <b>1. Lấy nhầm đoạn ngang <code>BD = 5</code> thay vì <code>MD = 2</code>:</b> Tâm <code>O</code> chiếu xuống <b>trung điểm <code>M</code></b> (<code>BM = 7</code>), còn trực tâm <code>H</code> chiếu xuống <b>chân đường cao <code>D</code></b> (<code>BD = 5</code>), nên độ lệch ngang phải là <code>7 − 5 = 2</code>!<br/>
      <b>2. Quên xét dấu khi gặp tam giác TÙ:</b> Ở bài này <code>△ABC</code> nhọn nên <code>O</code> và <code>H</code> nằm cùng phía bờ <code>BC</code> (lấy hiệu <code>|OM − DH|</code>); nếu gặp tam giác tù tại <code>A</code>, tâm <code>O</code> và trực tâm <code>H</code> nằm khác phía bờ <code>BC</code> nên độ lệch đứng phải là tổng!
    `
  });

  // 405-1..4: Khép kín dấu ước số 405-1 Sol 1, SỬA VÍ DỤ SAI 2^x + 17 = y² Ở 405-1 SOL 3, tách sạch Cách 1 & Cách 2 ở 405-2, động cơ kẹp 405-4!
  patch('405-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Xét đồng dư mod 3 ép số mũ <code>x</code> chẵn):</b> Với mọi số nguyên không âm <span class="m-inline">x, y ≥ 0</span>: vì <span class="m-inline">57 = 3 × 19 ≡ 0 (mod 3)</span> nên <span class="m-inline">y² = 2ˣ + 57 ≡ 2ˣ ≡ (−1)ˣ (mod 3)</span> (đúng cả tại <span class="m-inline">x = 0: 2⁰ = 1 = (−1)⁰</span>). Do số chính phương chia 3 chỉ dư <code>0</code> hoặc <code>1</code> (không bao giờ dư <code>2 ≡ −1</code>), nên <code>x</code> bắt buộc phải là <b>số tự nhiên chẵn</b>: đặt <span class="m-inline">x = 2k</span> (<span class="m-inline">k ∈ ℕ</span>).</p>
          <p><b>Bước 2 (Đưa về Hiệu hai bình phương &amp; xét chặt dấu hai ước):</b></p>
          <div class="math-block">y² − (2ᵏ)² = 57 &nbsp;⇔&nbsp; (y − 2ᵏ)(y + 2ᵏ) = 57</div>
          <p>Vì <span class="m-inline">y ≥ 0</span> và <span class="m-inline">2ᵏ ≥ 1 &gt; 0</span> nên <span class="m-inline">y + 2ᵏ &gt; 0</span>; mà tích bằng <span class="m-inline">57 &gt; 0</span> nên <span class="m-inline">y − 2ᵏ &gt; 0</span>, suy ra cả hai thừa số đều nguyên dương và <span class="m-inline">0 &lt; y − 2ᵏ &lt; y + 2ᵏ</span>. Phân tích <span class="m-inline">57 = 1 × 57 = 3 × 19</span> chỉ có 2 trường hợp:</p>
          <ul>
            <li><span class="m-inline">y − 2ᵏ = 1, y + 2ᵏ = 57 ⇒ 2·2ᵏ = 56 ⇒ 2ᵏ = 28</span> (vô nghiệm nguyên).</li>
            <li><span class="m-inline">y − 2ᵏ = 3, y + 2ᵏ = 19 ⇒ 2·2ᵏ = 16 ⇒ 2ᵏ = 8 ⇒ k = 3 ⇒ x = 6</span> và <span class="m-inline">y = 11</span> (thử lại: <span class="m-inline">2⁶ + 57 = 64 + 57 = 121 = 11²</span> ✓).</li>
          </ul>
          <p>Vậy nghiệm duy nhất là <code>(x, y) = (6, 11)</code> ⇒ Tổng <span class="m-inline">x + y = 6 + 11 = <b>17</b></span>.</p>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Kết hợp mod 3 với Nguyên lý Kẹp giữa hai bình phương liên tiếp:</b> Kế thừa Bước 1 (<span class="m-inline">x = 2k, k ∈ ℕ</span>), phương trình trở thành <span class="m-inline">y² = (2ᵏ)² + 57</span>. So sánh với số chính phương liền kề ngay sau <span class="m-inline">(2ᵏ)²</span> là <span class="m-inline">(2ᵏ + 1)² = (2ᵏ)² + 2<sup>k+1</sup> + 1</span>:</p>
          <ul>
            <li>Khi <span class="m-inline">k ≥ 5</span>: <span class="m-inline">2<sup>k+1</sup> + 1 ≥ 65 &gt; 57</span>, nên <span class="m-inline">(2ᵏ)² &lt; (2ᵏ)² + 57 &lt; (2ᵏ + 1)²</span> (bị kẹp chặt giữa hai bình phương liên tiếp ⇒ Vô nghiệm!).</li>
            <li>Kiểm tra hữu hạn 5 giá trị <span class="m-inline">k ∈ {0, 1, 2, 3, 4}</span>: <span class="m-inline">4ᵏ + 57 ∈ {58, 61, 73, 121 = 11², 313}</span> — chỉ duy nhất <code>k = 3</code> (<code>x = 6, y = 11</code>) chính phương ⇒ <span class="m-inline">x + y = <b>17</b></span>!</li>
          </ul>
        `
      },
      2: {
        tab: 'Cách 3: Mở rộng Sàng mod 8',
        title: 'Khi nào dùng mod 8 khóa trực tiếp số mũ x, và cảnh báo bài toán Nagell–Ramanujan!',
        bodyHtml: `
          <p><b>Đối chiếu bài này với các biến thể dùng <code>mod 8</code> trong đề Chuyên:</b></p>
          <ul>
            <li>Ở bài <span class="m-inline">2ˣ + 57 = y²</span>: với <span class="m-inline">x ≥ 3</span> thì <span class="m-inline">2ˣ ⋮ 8</span> nên <span class="m-inline">y² ≡ 57 ≡ 1 (mod 8)</span> (luôn thỏa mãn với mọi <code>y</code> lẻ, nên phải dùng <code>mod 3</code> để ép <code>x</code> chẵn cho ra <code>x = 6, y = 11 ⇒ x + y = <b>17</b></code>).</li>
            <li>Nếu đề đổi hằng số thành <span class="m-inline">2ˣ + 59 = y²</span> (hoặc <span class="m-inline">2ˣ + 51 = y²</span>): với mọi <span class="m-inline">x ≥ 3</span> ta có <span class="m-inline">y² ≡ 59 ≡ 3 (mod 8)</span> — <b>vô nghiệm ngay lập tức</b> vì số chính phương chia 8 chỉ dư <code>0, 1, 4</code>! Khi đó chỉ cần thử <code>x ∈ {0, 1, 2}</code> là xong trong 5 giây!</li>
            <li><i>Cảnh báo nâng cao:</i> Nếu hằng số chia 3 dư 2 và chia 8 dư 1 (như <span class="m-inline">2ˣ + 17 = y²</span>), cả mod 3 lẫn mod 8 đều <b>không</b> ép được <code>x</code> chẵn — phương trình đó thực tế có tới 4 nghiệm nguyên không âm (gồm cả mũ lẻ <code>x = 3, 5, 9</code> và mũ chẵn <code>x = 6</code>)!</li>
          </ul>
        `
      }
    }
  });

  patch('405-2', {
    solutionHtml: `
      <p><b>Bước 1 (Hoàn thành bình phương đưa về Hiệu hai bình phương):</b> Đặt <span class="m-inline">n² + 2n + 12 = k²</span> (do biểu thức <code>&gt; 0</code> nên chọn <span class="m-inline">k ∈ ℤ⁺</span>). Ghép hằng đẳng thức <span class="m-inline">(n + 1)²</span>:</p>
      <div class="math-block">(n + 1)² + 11 = k² &nbsp;⇔&nbsp; k² − (n + 1)² = 11 &nbsp;⇔&nbsp; (k − n − 1)(k + n + 1) = 11</div>
      <p><b>Bước 2 (Xét dấu &amp; thứ tự hai ước của số nguyên tố 11):</b> Vì <span class="m-inline">k ≥ 1, n ≥ 1</span> nên <span class="m-inline">k + n + 1 ≥ 3 &gt; 0</span>. Kết hợp với tích bằng <span class="m-inline">11 &gt; 0</span> suy ra <span class="m-inline">k − n − 1 &gt; 0</span> và <span class="m-inline">0 &lt; k − n − 1 &lt; k + n + 1</span>. Do <code>11</code> là số nguyên tố nên chỉ có trường hợp duy nhất:</p>
      <div class="math-block">k − n − 1 = 1 &nbsp;và&nbsp; k + n + 1 = 11 &nbsp;⇒&nbsp; 2(n + 1) = 10 &nbsp;⇔&nbsp; <b>n = 4</b> (với k = 6)</div>
    `
  });

  patch('405-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích nhân tử trực tiếp không dùng ký hiệu đồng dư):</b><br/>
      • Thử <code>p = 2</code>: <code>2² + 2² = 8</code> (hợp số, loại); thử <code>p = 3</code>: <code>2³ + 3² = 17</code> (số nguyên tố ✓).<br/>
      • Với mọi số nguyên tố <code>p &gt; 3</code>, <code>p</code> vừa là <b>số lẻ</b> vừa <b>không chia hết cho 3</b>. Thêm bớt <code>1</code> để tách thành hai cụm:<br/>
      <span class="m-inline">2<sup>p</sup> + p² = (2<sup>p</sup> + 1) + (p² − 1)</span>.<br/>
      – Vì <code>p</code> lẻ, hằng đẳng thức bậc lẻ đan dấu cho: <span class="m-inline">2<sup>p</sup> + 1 = (2 + 1)(2<sup>p−1</sup> − 2<sup>p−2</sup> + 2<sup>p−3</sup> − ··· − 2 + 1) ⋮ 3</span>.<br/>
      – Trong 3 số nguyên liên tiếp <code>(p − 1), p, (p + 1)</code> luôn có 1 số chia hết cho 3; mà <code>p</code> không chia hết cho 3 nên <span class="m-inline">p² − 1 = (p − 1)(p + 1) ⋮ 3</span>.<br/>
      Vậy với mọi <code>p &gt; 3</code>, tổng <span class="m-inline">2<sup>p</sup> + p²</span> luôn chia hết cho <code>3</code> và lớn hơn <code>3</code> (hợp số) ⇒ Duy nhất <b><code>p = 3</code></b>!</p>
    `
  });

  patch('405-4', {
    solutionHtml: `
      <p><b>Bước 1 (Động cơ chọn bình phương cơ sở khử 2 bậc cao nhất <code>n⁴ + 2n³</code>):</b> Vì đa thức <span class="m-inline">P(n) = n⁴ + 2n³ + 2n² + 2n + 10</span> mở đầu bằng <span class="m-inline">n⁴ + 2n³</span>, ta lấy bình phương có cùng hai hạng tử đầu là <span class="m-inline">(n² + n)² = n⁴ + 2n³ + n²</span>:</p>
      <ul>
        <li><b>Chặn dưới (đúng với mọi <code>n ≥ 1</code>):</b> <span class="m-inline">P(n) − (n² + n)² = n² + 2n + 10 &gt; 0 ⇒ P(n) &gt; (n² + n)²</span>.</li>
        <li><b>So sánh với bình phương liền kề ngay sau <span class="m-inline">(n² + n + 1)² = n⁴ + 2n³ + 3n² + 2n + 1</span>:</b> Xét hiệu <span class="m-inline">(n² + n + 1)² − P(n) = n² − 9</span>!</li>
      </ul>
      <p><b>Bước 2 (Kẹp chặt khi <code>n ≥ 4</code> &amp; thử hữu hạn <code>n ∈ {1, 2, 3}</code>):</b></p>
      <ul>
        <li>Với mọi <b><code>n ≥ 4</code></b>: <span class="m-inline">n² − 9 ≥ 16 − 9 = 7 &gt; 0</span>, nên <span class="m-inline">(n² + n)² &lt; P(n) &lt; (n² + n + 1)²</span> (nằm kẹp nghiêm ngặt giữa hai số chính phương liên tiếp ⇒ Vô nghiệm!).</li>
        <li>Với <b><code>n = 3</code></b>: hiệu <span class="m-inline">n² − 9 = 0</span> nên <span class="m-inline">P(3) = (3² + 3 + 1)² = 13² = 169</span> (Nhận!).</li>
        <li>Thử nốt <code>n = 1</code> (<span class="m-inline">P(1) = 17</span>) và <code>n = 2</code> (<span class="m-inline">P(2) = 54</span>) đều không chính phương.</li>
      </ul>
      <p>Vậy giá trị nguyên dương duy nhất là <b><code>n = 3</code></b>.</p>
    `
  });

  // 406-1..3: Bổ sung ƯCLN(2,3)=1, phép tịnh tiến u_k = P_k - 1/3, đồng bộ ký hiệu E_B = 2 -> E_A = 3, và xác suất toàn phần 406-3!
  patch('406-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p>Gán các đỉnh <code>A, B, C</code> tương ứng <code>0, 1, 2 (mod 3)</code>. Mỗi giây bọ nhảy <code>+1</code> (thuận chiều) hoặc <code>−1</code> (ngược chiều). Nếu trong 6 bước có <code>x</code> bước <code>(+1)</code> và <code>6 − x</code> bước <code>(−1)</code>, độ dịch chuyển tổng cộng là <span class="m-inline">x − (6 − x) = 2x − 6</span>.</p>
          <p>Bọ về lại đỉnh <code>A (0)</code> khi và chỉ khi <span class="m-inline">2x − 6 ≡ 0 (mod 3) ⇔ 2x ≡ 0 (mod 3)</span>. Vì <code>ƯCLN(2, 3) = 1</code> nên <span class="m-inline">x ⋮ 3 ⇒ x ∈ {0, 3, 6}</span>! Trong <span class="m-inline">2⁶ = 64</span> lộ trình đồng khả năng, số lộ trình về <code>A</code> là <span class="m-inline">${binom(6,0)} + ${binom(6,3)} + ${binom(6,6)} = 1 + 20 + 1 = 22</span> ⇒ Xác suất <span class="m-inline">${frac('22','64')} = <b>${frac('11','32')}</b></span>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p>Từ hệ thức Markov <span class="m-inline">Pₖ = ${frac('1 − P<sub>k−1</sub>','2')} = −${frac('1','2')}P<sub>k−1</sub> + ${frac('1','2')}</span> (với <span class="m-inline">P₀ = 1</span>), trừ <span class="m-inline">${frac('1','3')}</span> (điểm cân bằng dừng <span class="m-inline">p* = −½p* + ½ ⇒ p* = ⅓</span>) ở cả hai vế:</p>
          <div class="math-block">Pₖ − ${frac('1','3')} = (−${frac('1','2')}P<sub>k−1</sub> + ${frac('1','2')}) − ${frac('1','3')} = −${frac('1','2')}(P<sub>k−1</sub> − ${frac('1','3')})</div>
          <p>Vậy <span class="m-inline">uₖ = Pₖ − ⅓</span> là cấp số nhân công bội <span class="m-inline">−½</span> với <span class="m-inline">u₀ = 1 − ⅓ = ⅔</span> ⇒ <span class="m-inline">Pₖ = ${frac('1','3')} + ${frac('2','3')}(−${frac('1','2')})ᵏ</span>. Thay <code>k = 6</code>: <span class="m-inline">P₆ = ${frac('1','3')} + ${frac('2','3')} · ${frac('1','64')} = ${frac('1','3')} + ${frac('1','96')} = <b>${frac('11','32')}</b></span>!</p>
        `
      }
    }
  });

  patch('406-2', {
    solutionHtml: `
      <p><b>Bước 1 (Tách bước nhảy đầu tiên &amp; dùng tính đối xứng của <code>B, C</code>):</b> Ở giây thứ 1, từ <code>A</code> con bọ chắc chắn nhảy sang <code>B</code> hoặc <code>C</code> (tốn <code>1</code> giây). Do vai trò hình học của <code>B</code> và <code>C</code> đối với <code>A</code> hoàn toàn đối xứng nhau, gọi <span class="m-inline">x = E<sub>B</sub> = E<sub>C</sub></span> là thời gian trung bình còn lại để đi từ <code>B</code> (hoặc từ <code>C</code>) tới khi chạm <code>A</code> lần đầu tiên (<span class="m-inline">x &lt; +∞</span> vì xác suất chưa về <code>A</code> sau <code>k</code> bước giảm mũ <span class="m-inline">(1/2)<sup>k−1</sup> → 0</span>). Khi đó tổng thời gian kỳ vọng quay lại <code>A</code> là <span class="m-inline">E = 1 + x</span>.</p>
      <p><b>Bước 2 (Lập phương trình trạng thái từ đỉnh <code>B</code>):</b> Đứng tại <code>B</code>, bọ mất <code>1</code> giây để nhảy tiếp:<br/>
      • Với xác suất <span class="m-inline">${frac('1','2')}</span> nó nhảy trúng thẳng về <code>A</code> (cần thêm <code>0</code> giây);<br/>
      • Với xác suất <span class="m-inline">${frac('1','2')}</span> nó nhảy sang <code>C</code> (từ <code>C</code> thời gian kỳ vọng về <code>A</code> lại vẫn là <code>x</code>!):</p>
      <div class="math-block">x = 1 + ${frac('1','2')} · 0 + ${frac('1','2')} · x &nbsp;⇔&nbsp; ${frac('1','2')}x = 1 &nbsp;⇔&nbsp; x = 2 giây</div>
      <p><b>Bước 3:</b> Tổng thời gian trung bình để quay lại đỉnh <code>A</code> là <span class="m-inline">E = 1 + 2 = <b>3 giây</b></span>.</p>
    `
  });

  patch('406-3', {
    solutionHtml: `
      <p><b>Bước 1 (Tô màu đồ thị hai phía — Bipartite Graph):</b> Tô hai đỉnh đối diện <code>{A, C}</code> màu Trắng và hai đỉnh <code>{B, D}</code> màu Đen. Mỗi giây con ếch nhảy sang đỉnh kề cạnh nên luôn đổi màu Trắng ↔ Đen! Xuất phát từ <code>A</code> (Trắng) lúc <code>t = 0</code>, ở mọi giây <b>lẻ</b> (1, 3, 5) ếch chắc chắn đứng ở <code>{B, D}</code>, nên tại giây thứ 5 ta luôn có <span class="m-inline">P(X₅ = B) + P(X₅ = D) = 1</span>.</p>
      <p><b>Bước 2 (Công thức xác suất toàn phần ở cú nhảy thứ 6):</b> Dù ở giây thứ 5 ếch đang đứng tại <code>B</code> hay tại <code>D</code>, xác suất nhảy vào <code>A</code> ở giây thứ 6 đều bằng <span class="m-inline">${frac('1','2')}</span>! Theo công thức cộng xác suất hai trường hợp xung khắc:</p>
      <div class="math-block">P(X₆ = A) = P(X₅ = B) · ${frac('1','2')} + P(X₅ = D) · ${frac('1','2')} = ${frac('1','2')}[P(X₅ = B) + P(X₅ = D)] = ${frac('1','2')} × 1 = <b>${frac('1','2')}</b></div>
    `
  });

  // 407-1..4: SỬA ĐIỀU KIỆN TỒN TẠI HÌNH OO' <= R - r Ở 407-1, CÔNG THỨC ĐƯỜNG TRUNG TUYẾN APOLLONIUS Ở 407-2 SOL 2, TÍNH DUY NHẤT 407-3, CHỨNG MINH ARBELOS 407-4!
  patch('407-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Thiết lập hệ thức Pythagore tại tiếp điểm &amp; điều kiện tồn tại hình):</b> Gọi <code>O</code> là tâm nửa đường tròn lớn (bán kính <code>R &gt; 8</code>) và <code>O'</code> là tâm nửa đường tròn nhỏ bị khoét (bán kính <code>r</code>, với <code>O'</code> nằm trên <code>AB</code> sao cho nửa đường tròn nhỏ nằm trọn trong nửa đường tròn lớn, tức <span class="m-inline">OO' ≤ R − r</span>). Hạ <code>OM ⊥ CD</code> tại trung điểm <code>M</code> (<span class="m-inline">MC = MD = 16/2 = 8</span>) và gọi <code>T</code> là tiếp điểm của dây <code>CD</code> với nửa đường tròn nhỏ (<span class="m-inline">O'T = r ⊥ CD</span>).</p>
          <p>Vì <span class="m-inline">CD ∥ AB</span> và <span class="m-inline">OM ⊥ CD, O'T ⊥ CD</span> nên tứ giác <code>OMTO'</code> là hình chữ nhật ⇒ Khoảng cách từ tâm lớn <code>O</code> tới dây <code>CD</code> đúng bằng bán kính nhỏ: <span class="m-inline">OM = O'T = r</span>! <i>(Lưu ý: khi <span class="m-inline">OO' ≤ R − r</span> thì <span class="m-inline">MT = OO' ≤ R − r = (R² − r²)/(R + r) = 64/(R + r) &lt; 8 = MC</span>, bảo đảm tiếp điểm <code>T</code> luôn nằm trọn trên đoạn dây <code>CD</code>!).</i></p>
          <p><b>Bước 2 (Tính diện tích phần còn lại):</b> Trong tam giác vuông <code>△OMC</code> có <span class="m-inline">R² − r² = OC² − OM² = MC² = 8² = 64</span>. Vậy diện tích phần tô đậm còn lại là:</p>
          <div class="math-block">S = ${frac('1','2')}πR² − ${frac('1','2')}πr² = ${frac('1','2')}π(R² − r²) = ${frac('1','2')}π × 64 = <b>32π</b> &nbsp;⇒&nbsp; k = <b>32</b></div>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Tịnh tiến tâm <code>O'</code> về trùng <code>O</code> + Phương tích của trung điểm <code>M</code>:</b> Vì với mọi vị trí hợp lệ <span class="m-inline">OO' ≤ R − r</span> bán kính nhỏ luôn cố định <span class="m-inline">r = OM = √(R² − 64)</span>, ta xét cấu hình đối xứng tâm <code>O' ≡ O</code> và lật đối xứng cả hình qua đường kính <code>AB</code> thành hai đường tròn đồng tâm tạo vành khăn rộng <span class="m-inline">π(R² − r²)</span>.</p>
          <p>Dây <code>CD</code> tiếp xúc đường tròn trong tại <code>M</code>; kẻ đường kính của đường tròn lớn qua <code>M</code>, theo hệ thức Phương tích hai dây cắt nhau tại <code>M</code>: <span class="m-inline">(R − r)(R + r) = MC · MD = 8 × 8 = 64 ⇒ R² − r² = 64</span>. Chia đôi vành khăn về lại nửa hình tròn thu được <span class="m-inline">½π(64) = <b>32π</b></span> (<code>k = <b>32</b></code>)!</p>
        `
      }
    },
    finalAnswerHtml: `Đáp số: <b>k = 32</b> (Diện tích phần còn lại luôn bất biến bằng <code>32π</code> với mọi cấu hình hợp lệ <code>R &gt; 8</code> và <code>OO' ≤ R − √(R² − 64)</code>!).`
  });

  patch('407-2', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh <code>OM ⊥ AB</code> và tính <code>OM</code>):</b> Gọi <code>M</code> là trung điểm dây cung chung <code>AB = 30 cm</code> (<span class="m-inline">AM = MB = 15 cm</span>). Vì <code>AB = 30 &lt; 50 = 2R</code> là dây không đi qua tâm <code>O</code> nên đường kính đi qua trung điểm <code>M</code> vuông góc với dây <code>AB</code>: <span class="m-inline">OM ⊥ AB</span>. Áp dụng Pythagore trong <code>△OMA</code> vuông tại <code>M</code> (<span class="m-inline">OA = 25, AM = 15</span>):</p>
      <div class="math-block">OM = √(25² − 15²) = √(625 − 225) = √400 = 20 cm</div>
      <p><b>Bước 2 (Xác định vị trí tâm <code>S</code> &amp; tính diện tích hình tròn <code>(S)</code>):</b> Vì chu vi đường tròn <code>(S)</code> đi qua tâm <code>O</code> và đường nối tâm <code>OS</code> là trục đối xứng của dây chung <code>AB</code> (đi qua <code>M</code>, với <code>S</code> nằm cùng phía dây <code>AB</code>), ta có <span class="m-inline">r = SO = SA</span>. Mà <span class="m-inline">M ∈ OS</span> và đề cho <span class="m-inline">SM = 10 cm = OM − 10</span> (tức <code>S</code> là trung điểm <code>OM</code>, <span class="m-inline">SM ⊥ AB</span>). Trong <code>△SMA</code> vuông tại <code>M</code>:</p>
      <div class="math-block">r² = SA² = SM² + AM² = 10² + 15² = 100 + 225 = 325 &nbsp;⇒&nbsp; S<sub>(S)</sub> = 325π cm² &nbsp;⇒&nbsp; k = <b>325</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Áp dụng Công thức Đường trung tuyến Apollonius trong <code>△OAM</code>):</b><br/>
      Sau khi tính được <span class="m-inline">OM = 20 cm</span>, nhận xét <code>S</code> nằm trên đoạn <code>OM</code> với <span class="m-inline">OS = r</span> và <span class="m-inline">SM = 10 cm</span>. Hơn nữa vì cả <code>O</code> lẫn <code>A</code> đều nằm trên đường tròn <code>(S)</code> nên <span class="m-inline">SO = SA = r</span>! Từ <span class="m-inline">OM = 20, SM = 10</span> suy ra <code>S</code> chính là <b>trung điểm cạnh <code>OM</code></b> của tam giác <code>△OAM</code> (<span class="m-inline">OA = 25, AM = 15, OM = 20</span>).<br/>
      Theo công thức đường trung tuyến <code>SA</code> ứng với cạnh <code>OM</code>:<br/>
      <span class="m-inline">r² = SA² = ${frac('2·OA² + 2·AM² − OM²','4')} = ${frac('2(625) + 2(225) − 400','4')} = ${frac('1300','4')} = <b>325</b></span> ⇒ Diện tích là <code>325π cm²</code> (<code>k = <b>325</b></code>, đồng thời thỏa mãn <span class="m-inline">25 − √325 ≈ 6.97 &lt; OS = 10 &lt; 25 + √325</span> nên hai đường tròn cắt nhau chuẩn xác!)!</p>
    `
  });

  patch('407-3', {
    solutionHtml: `
      <p><b>Bước 1 (Kẻ đường vuông góc chung qua tâm <code>O</code>):</b> Hạ <code>OH ⊥ AB</code> tại <code>H</code>; vì <code>CD ∥ AB</code> nên đường thẳng <code>OH</code> cũng vuông góc với <code>CD</code> tại <code>K</code>. Theo tính chất đường kính vuông góc dây cung, <code>H</code> và <code>K</code> lần lượt là trung điểm của <code>AB</code> và <code>CD</code> ⇒ <span class="m-inline">AH = 16/2 = 8 cm</span> và <span class="m-inline">CK = 12/2 = 6 cm</span>.</p>
      <p><b>Bước 2 (Xác định thứ tự trên tia vuông góc &amp; giải phương trình):</b> Do <span class="m-inline">OK = √(R² − 6²) &gt; √(R² − 8²) = OH</span> và hai dây nằm <b>cùng một phía</b> đối với tâm <code>O</code>, điểm <code>H</code> nằm giữa <code>O</code> và <code>K</code> ⇒ <span class="m-inline">OK − OH = HK = 2 cm</span>. Đặt <span class="m-inline">OH = x &gt; 0 ⇒ OK = x + 2</span>. Áp dụng Pythagore cho <code>△OHA</code> và <code>△OKC</code>:</p>
      <div class="math-block">x² + 8² = R² = (x + 2)² + 6² &nbsp;⇔&nbsp; x² + 64 = x² + 4x + 40 &nbsp;⇔&nbsp; 4x = 24 &nbsp;⇔&nbsp; x = 6 cm</div>
      <p>Thay <span class="m-inline">x = 6</span> vào được <span class="m-inline">R = √(6² + 8²) = <b>10 cm</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Nhận diện Bộ Ba Pythagore <code>6–8–10</code> + Chứng minh Nghiệm Duy Nhất bằng Tính Đơn Điệu):</b><br/>
      • Phương trình khoảng cách giữa hai dây song song cùng phía là <span class="m-inline">f(R) = √(R² − 36) − √(R² − 64) = 2</span> (xác định với <span class="m-inline">R ≥ 8</span>).<br/>
      • Nhận thấy hai nửa dây cung là <code>6</code> và <code>8</code> ghép khít vào tam giác vuông chuẩn <code>6 – 8 – 10</code>: tại <b><code>R = 10</code></b> ta có ngay <span class="m-inline">f(10) = √(100 − 36) − √(100 − 64) = 8 − 6 = 2</span>!<br/>
      • <i>Vì sao chắc chắn không còn nghiệm nào khác?</i> Trục căn thức <span class="m-inline">f(R) = ${frac('(R² − 36) − (R² − 64)','√(R² − 36) + √(R² − 64)')} = ${frac('28','√(R² − 36) + √(R² − 64)')}</span>: khi <code>R</code> tăng trên <code>[8, +∞)</code> thì mẫu số tăng nghiêm ngặt nên <code>f(R)</code> giảm nghiêm ngặt, chỉ nhận giá trị <code>2</code> tại duy nhất <b><code>R = 10 cm</code></b>!</p>
    `
  });

  patch('407-4', {
    secondWayHtml: `
      <p><b>Cách 2 (Chứng minh Đại số – Hình học Định lý Arbelos của Archimedes ngay trong 3 dòng):</b><br/>
      • Đặt <span class="m-inline">2r₁ = AC = 10, 2r₂ = CB = 4 ⇒ 2R = AB = 2(r₁ + r₂) = 14</span>. Diện tích hình lưỡi liềm Arbelos là:<br/>
      <span class="m-inline">S = ½π(r₁ + r₂)² − ½πr₁² − ½πr₂² = π · r₁r₂</span>!<br/>
      • Mặt khác, vì <code>D</code> nằm trên nửa đường tròn lớn đường kính <code>AB</code> nên <code>△ADB</code> vuông tại <code>D</code> có đường cao <code>CD ⊥ AB</code>; theo hệ thức lượng tam giác vuông: <span class="m-inline">CD² = AC · CB = (2r₁)(2r₂) = 4r₁r₂ ⇒ (${frac('CD','2')})² = r₁r₂</span>!<br/>
      • Vậy <span class="m-inline">S = π · (${frac('CD','2')})² = ${frac('π','4')} × 10 × 4 = <b>10π cm²</b></span> (diện tích Arbelos luôn bằng đúng diện tích hình tròn đường kính <code>CD</code> ⇒ <code>k = <b>10</b></code>)!</p>
    `
  });

  // 408-1..4: Quy nạp đường chéo 408-1, cấu hình rõ ràng 408-2, SỬA TRIỆT ĐỂ MÂU THUẪN PHÉP 1 / PHÉP 2 Ở 408-3!
  patch('408-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chứng minh chặn dưới <code>k ≥ 6</code> bằng Bất biến không tăng Chu vi <code>P</code>):</b> Gọi <code>P</code> là tổng độ dài đường biên bao quanh các ô màu đỏ (mỗi ô đơn lẻ có 4 cạnh biên). Mỗi khi một ô trắng mới hóa đỏ vì kề cạnh với <code>m</code> ô đã đỏ (<span class="m-inline">m ∈ {2, 3, 4}</span>): có <code>m</code> cạnh tiếp xúc biến mất khỏi biên và xuất hiện <code>4 − m</code> cạnh biên mới ⇒ Độ biến thiên chu vi là <span class="m-inline">ΔP = (4 − m) − m = 4 − 2m ≤ 4 − 2(2) = 0</span>! Nghĩa là chu vi <code>P</code> <b>không bao giờ tăng</b>!</p>
          <p>Khi cả bảng <code>6 × 6</code> hóa đỏ kín thì chu vi cuối là <span class="m-inline">P<sub>cuối</sub> = 4 × 6 = 24</span>. Ban đầu có <code>k</code> ô đỏ thì <span class="m-inline">P<sub>đầu</sub> ≤ 4k</span>. Từ <span class="m-inline">24 = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k</span> suy ra <b><code>k ≥ 6</code></b>.</p>
          <p><b>Bước 2 (Chứng minh quy nạp cấu hình <code>k = 6</code> trên đường chéo chính lan kín cả bảng):</b> Tô đỏ 6 ô đường chéo chính <code>(i, i)</code> (ứng với hiệu <span class="m-inline">|i − j| = 0</span>). Bằng quy nạp theo khoảng cách đường chéo <span class="m-inline">d = 1, 2, 3, 4, 5</span>: khi mọi ô có <span class="m-inline">|i − j| ≤ d − 1</span> đã đỏ, mỗi ô <code>(i, j)</code> có <span class="m-inline">j − i = d</span> đều kề với 2 ô đã đỏ là <code>(i, j − 1)</code> và <code>(i + 1, j)</code> (tương tự ô có <span class="m-inline">i − j = d</span> kề với <code>(i − 1, j)</code> và <code>(i, j + 1)</code>) nên đồng loạt hóa đỏ! Sau 5 đợt lan, cả 36 ô đều đỏ ⇒ <span class="m-inline">k<sub>min</sub> = <b>6 ô</b></span>.</p>
        `
      },
      2: {
        bodyHtml: `
          <p><b>Phân biệt "Điều kiện cần (Chu vi ≥ 24)" và "Điều kiện đủ":</b> Không phải cứ tô nhiều ô có chu vi ≥ 24 là lan kín được bảng! Chẳng hạn tô sẵn <b><code>30</code> ô</b> của cả 5 hàng dưới <code>{2..6} × {1..6}</code> và chừa trắng hàng trên cùng <code>y = 1</code>: lúc này mỗi ô trắng trên hàng 1 chỉ kề với đúng <code>1</code> ô đỏ ở ngay dưới nó (không bao giờ đủ 2 ô đỏ kề!), nên cả bảng bị "đóng băng" vĩnh viễn không thể phủ kín! <i>(Tương tự tô <code>23</code> ô thuộc khối <code>{2..6}²</code> trừ hai góc <code>(2,2), (6,6)</code> cũng chỉ lấp thành <code>25</code> ô rồi đóng băng!)</i>. Vì vậy trong bài thi Chuyên Toán, <b>chặn dưới <code>k ≥ 6</code> và chỉ ra cấu hình <code>6</code> ô đường chéo lan kín đều bắt buộc phải có mặt đủ cả hai</b>! Đáp số: <b>6 ô</b>.</p>
        `
      }
    }
  });

  patch('408-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích điều kiện chẵn lẻ đồ thị &amp; Dựng cấu hình tường minh đạt đúng <code>70</code> học sinh):</b><br/>
      • Quan hệ quen biết là đồ thị đơn vô hướng (quen hai chiều, không tự quen mình). Từ phương trình số cạnh chéo <span class="m-inline">4a = 3b</span> ⇒ <span class="m-inline">a = 3k, b = 4k</span>. Vì trong nội bộ Trường A mỗi bạn có bậc lẻ <code>9 − 4 = 5</code>, tổng bậc nội bộ <span class="m-inline">5a = 15k</span> phải là <b>số chẵn</b> (Bổ đề Bắt tay) ⇒ <code>k</code> chẵn (<span class="m-inline">k ≥ 6</span> chỉ khi kết hợp chặn tổng, còn ngay ở đây tổng học sinh <span class="m-inline">a + b = 7k</span> là bội của <code>14</code>).<br/>
      • Từ bất đẳng thức đếm cặp qua Trường B ở Cách 1 đã chứng minh <span class="m-inline">b ≤ 40 ⇔ k ≤ 10</span>. Để <span class="m-inline">a + b = 7k</span> đạt <code>70</code> thì cần kiểm tra <b><code>k = 10</code> (<code>a = 30, b = 40</code>) có thực sự dựng được đồ thị hợp lệ hay không</b>:<br/>
      • <b>Cấu hình tường minh cho <code>a = 30, b = 40</code>:</b> Chia rời thành <code>5</code> cụm độc lập giống hệt nhau, mỗi cụm gồm <code>6</code> học sinh Trường A và <code>8</code> học sinh Trường B: trong mỗi cụm, cho <code>6</code> bạn A đôi một quen hết nhau (đồ thị đầy đủ <span class="m-inline">K₆</span> → mỗi bạn A quen đúng <code>5</code> bạn cùng trường); rồi tách 6 bạn A làm hai nhóm 3 người (<span class="m-inline">A₁, A₂</span>) và 8 bạn B làm hai nhóm 4 người (<span class="m-inline">B₁, B₂</span>), cho mỗi bạn <span class="m-inline">A₁</span> quen hết 4 bạn <span class="m-inline">B₁</span> và mỗi bạn <span class="m-inline">A₂</span> quen hết 4 bạn <span class="m-inline">B₂</span>! Khi đó mọi bạn A quen đúng <code>5 + 4 = 9</code> người, mọi bạn B quen đúng <code>0 + 3 = 3</code> người ⇒ Hợp lệ 100%, chốt cực đại <b>70 học sinh</b>!</p>
    `
  });

  patch('408-3', {
    thinkingHtml: `
      <ol>
        <li><b>Đọc chuẩn xác hai phép biến đổi trong Đề Chuyên Tuyên Quang:</b> Từ <span class="m-inline">f(x) = ax² + bx + c</span>, <b>Phép 1</b> đảo đối xứng hệ số thành <span class="m-inline">cx² + bx + a = x²f(1/x)</span>; còn <b>Phép 2</b> biến thành <span class="m-inline">(a + b + c)x² + (2a + b)x + a = x²f(1 + 1/x)</span> (thực chất là tịnh tiến <span class="m-inline">f(x + 1) = ax² + (2a+b)x + (a+b+c)</span> rồi đảo ngược thứ tự 3 hệ số!).</li>
        <li><b>Tìm Đại lượng Bất biến đặc trưng cho tam thức bậc hai:</b> Cả phép đảo hệ số lẫn phép tịnh tiến biến số rồi đảo hệ số đều giữ nguyên <b>Biệt thức <span class="m-inline">Δ = b² − 4ac</span></b>! Nếu <span class="m-inline">Δ(f₀) ≠ Δ(g)</span> thì dù thực hiện 1 triệu bước cũng không thể nào đi từ <span class="m-inline">f₀</span> sang <span class="m-inline">g</span>!</li>
      </ol>
    `,
    hints: [
      'Hãy thử áp dụng Phép 1 và Phép 2 một lần lên <span class="m-inline">f₀(x) = x² + 4x + 3</span>: Phép 1 cho <span class="m-inline">3x² + 4x + 1</span>; Phép 2 cho <span class="m-inline">8x² + 6x + 1</span> (và nếu áp tiếp Phép 1 lên đó sẽ ra <span class="m-inline">x² + 6x + 8</span>)! Hãy tính biệt thức <span class="m-inline">Δ = b² − 4ac</span> của tất cả các đa thức vừa tạo ra!',
      'Kỳ diệu thay: <span class="m-inline">4² − 4(1)(3) = 4</span>; <span class="m-inline">4² − 4(3)(1) = 4</span>; <span class="m-inline">6² − 4(8)(1) = 4</span>! Hãy kiểm chứng đại số tổng quát xem <span class="m-inline">Δ₂ = (2a + b)² − 4(a + b + c)a</span> rút gọn bằng gì!',
      'Rút gọn <span class="m-inline">(4a² + 4ab + b²) − (4a² + 4ab + 4ac) = b² − 4ac = Δ</span> (bất biến tuyệt đối!). Bây giờ hãy tính <span class="m-inline">Δ</span> của đa thức đích <span class="m-inline">g(x) = x² + 10x + 9</span> để đưa ra phán quyết!'
    ],
    secondWayHtml: `
      <p><b>Cách 2 (Giải thích Bản chất Biến đổi Hàm số <span class="m-inline">x²f(1/x)</span> và <span class="m-inline">x²f(1 + 1/x)</span> — Vì sao tìm ra bất biến <code>Δ</code> trong 5 giây!):</b><br/>
      • Nhận xét rằng với <span class="m-inline">f(x) = ax² + bx + c</span>:<br/>
      &nbsp;&nbsp;– <b>Phép 1</b> chính là <span class="m-inline">f₁(x) = x² · f(${frac('1','x')}) = cx² + bx + a</span>, có <span class="m-inline">Δ₁ = b² − 4ca = b² − 4ac = Δ</span>.<br/>
      &nbsp;&nbsp;– <b>Phép 2</b> chính là <span class="m-inline">f₂(x) = x² · f(1 + ${frac('1','x')}) = a(x + 1)² + b(x + 1)x + cx² = (a + b + c)x² + (2a + b)x + a</span> — tức là thực hiện phép tịnh tiến <span class="m-inline">h(x) = f(x + 1)</span> trước rồi áp dụng Phép 1 lên <span class="m-inline">h(x)</span>! Mà phép tịnh tiến đồ thị parabol sang trái 1 đơn vị <span class="m-inline">f(x + 1)</span> chỉ dịch chuyển hai nghiệm đi <code>−1</code> chứ không đổi hệ số mở <code>a</code> và không đổi khoảng cách hai nghiệm <span class="m-inline">|x₁ − x₂|</span>, nên <span class="m-inline">Δ = a²(x₁ − x₂)²</span> được bảo toàn tuyệt đối! <i>(Và phép chứng minh đại số <span class="m-inline">(2a+b)² − 4a(a+b+c) = b² − 4ac</span> ở Cách 1 còn mạnh hơn ở chỗ đúng cho cả mọi trường hợp <span class="m-inline">Δ &lt; 0</span> hoặc hệ số đầu tạm thời bằng 0!).</i><br/>
      • Đối chiếu: <span class="m-inline">Δ(f₀) = 4² − 4·1·3 = 4</span> khác hẳn <span class="m-inline">Δ(g) = 10² − 4·1·9 = 64</span> ⇒ <b>Không thể</b> thu được!</p>
    `,
    altMethodAndTrapHtml: `
      <div class="trap-title">⚠ Mở rộng câu hỏi phụ hay gặp: Nếu đổi đích thành <code>x² + 10x + 24</code> (có <code>Δ = 100 − 96 = 4</code>) thì biến đổi thế nào?</div>
      Nhận xét cực đẹp: nếu thực hiện liên tiếp <b>(Phép 2 rồi tiếp ngay Phép 1)</b> thì <span class="m-inline">(a, b, c) → (a+b+c, 2a+b, a) → (a, 2a+b, a+b+c)</span> — chính là biến <span class="m-inline">f(x)</span> thành <span class="m-inline">f(x + 1)</span>!<br/>
      Vì vậy muốn đi từ <span class="m-inline">f₀(x) = x² + 4x + 3</span> tới <span class="m-inline">x² + 10x + 24 = (x + 3)² + 4(x + 3) + 3 = f₀(x + 3)</span>, ta chỉ cần lặp <b>3 lần cặp thao tác (Phép 2 → Phép 1)</b> (tổng cộng <code>6</code> bước) là thu được chính xác! Còn với <span class="m-inline">x² + 10x + 9</span> (<span class="m-inline">Δ = 64 ≠ 4</span>) thì vĩnh viễn bất khả thi!
    `
  });

  // 409-1, 409-3, 409-4: Sửa lỗi n=2020 ở 409-1, SỬA LỖ HỔNG NHÂN TỬ NHỎ = 1 Ở 409-3 SOL 2, chứng minh v₂ > v₅ ở 409-4!
  patch('409-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chặn khoảng chặt chẽ cho <code>S(n)</code> và <code>S(S(n))</code>):</b> Vì <span class="m-inline">S(n) ≥ 1, S(S(n)) ≥ 1</span> nên <span class="m-inline">n ≤ 2025 − 2 = 2023</span>.<br/>
          • Với <span class="m-inline">1 ≤ n ≤ 1999</span>: tổng chữ số lớn nhất đạt tại <code>1999</code> là <span class="m-inline">1 + 9 + 9 + 9 = 28</span>; với <span class="m-inline">2000 ≤ n ≤ 2023</span>: tổng chữ số lớn nhất đạt tại <code>2019</code> là <span class="m-inline">12 &lt; 28</span> ⇒ Luôn có <span class="m-inline">S(n) ≤ 28</span>.<br/>
          • Với <span class="m-inline">1 ≤ m = S(n) ≤ 28</span>: tối đa đạt tại <code>19</code> hoặc <code>28</code> là <span class="m-inline">S(m) ≤ 10</span>.<br/>
          Suy ra <span class="m-inline">n = 2025 − S(n) − S(S(n)) ≥ 2025 − 28 − 10 = 1987</span> ⇒ <span class="m-inline">1987 ≤ n ≤ 2023</span>.</p>
          <p><b>Bước 2 (Sàng đồng dư <code>mod 9</code> lọc bội của 3):</b> Vì <span class="m-inline">S(S(n)) ≡ S(n) ≡ n (mod 9)</span> nên <span class="m-inline">3n ≡ n + S(n) + S(S(n)) = 2025 ≡ 0 (mod 9) ⇔ n ≡ 0 (mod 3)</span>. Trong <code>[1987, 2023]</code> chỉ có đúng <b>12 bội số của 3</b> (từ <code>1989</code> đến <code>2022</code>), thử trực tiếp không sót số nào:</p>
          <ul>
            <li>Đầu <code>19xx</code>: <b><code>1989</code></b> (<code>+27+9 = 2025 ✓</code>); <code>1992</code> (<code>+21+3 = 2016</code>); <b><code>1995</code></b> (<code>+24+6 = 2025 ✓</code>); <code>1998</code> (<code>+27+9 = 2034</code>).</li>
            <li>Đầu <code>20xx</code>: <code>2001</code> (<code>2007</code>); <code>2004</code> (<code>2016</code>); <b><code>2007</code></b> (<code>+9+9 = 2025 ✓</code>); <code>2010</code> (<code>2016</code>); <b><code>2013</code></b> (<code>+6+6 = 2025 ✓</code>); <code>2016</code> (<code>+9+9 = 2034</code>); <code>2019</code> (<code>+12+3 = 2034</code>); <code>2022</code> (<code>+6+6 = 2034</code>).</li>
          </ul>
          <p>Vậy phương trình có đúng <b>4 nghiệm</b>: <code>1989, 1995, 2007, 2013</code>.</p>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Đặt ẩn phụ <span class="m-inline">k = S(n) ∈ [1, 28]</span> (phải chia hết cho 3 vì <span class="m-inline">k ≡ n ≡ 0 (mod 3)</span>):</b> Có đúng 9 giá trị <span class="m-inline">k ∈ {3, 6, 9, 12, 15, 18, 21, 24, 27}</span>. Với mỗi <code>k</code>, tính ngay <span class="m-inline">n = 2025 − k − S(k)</span> rồi kiểm tra lại xem tổng chữ số thật của <code>n</code> có bằng <code>k</code> hay không:</p>
          <ul>
            <li><code>k = 3</code> ⇒ <code>n = 2019</code> (<code>S = 12 ≠ 3</code>, loại); &nbsp; <b><code>k = 6</code> ⇒ <code>n = 2013</code> (<code>S = 6 ✓</code>)</b>; &nbsp; <b><code>k = 9</code> ⇒ <code>n = 2007</code> (<code>S = 9 ✓</code>)</b>;</li>
            <li><code>k = 12</code> ⇒ <code>n = 2010</code> (<code>S = 3 ≠ 12</code>, loại); &nbsp; <code>k = 15</code> ⇒ <code>n = 2004</code> (<code>S = 6 ≠ 15</code>, loại); &nbsp; <code>k = 18</code> ⇒ <code>n = 1998</code> (<code>S = 27 ≠ 18</code>, loại);</li>
            <li><code>k = 21</code> ⇒ <code>n = 2001</code> (<code>S = 3 ≠ 21</code>, loại); &nbsp; <b><code>k = 24</code> ⇒ <code>n = 1995</code> (<code>S = 24 ✓</code>)</b>; &nbsp; <b><code>k = 27</code> ⇒ <code>n = 1989</code> (<code>S = 27 ✓</code>)</b>.</li>
          </ul>
          <p>Thu được chính xác <b>4 nghiệm</b>!</p>
        `
      }
    }
  });

  patch('409-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Phân tích Hiệu hai bình phương <span class="m-inline">pˣ = (8 − y²)(8 + y²)</span> — Khép kín cả trường hợp nhân tử nhỏ bằng 1!):</b><br/>
      Chuyển vế viết thành <span class="m-inline">pˣ = 64 − y⁴ = (8 − y²)(8 + y²)</span> (với <span class="m-inline">x, y ∈ ℕ</span> và <code>p</code> nguyên tố):<br/>
      • <b>Trường hợp 1 (<code>y = 0</code>):</b> <span class="m-inline">pˣ = 64 = 2⁶</span>. Vì <code>p</code> là số nguyên tố nên duy nhất <b><code>p = 2, x = 6</code></b> (cho <code>x + y + p = 8</code>).<br/>
      • <b>Trường hợp 2 (<code>y ≥ 1</code>):</b> Vì <span class="m-inline">pˣ ≥ 1</span> và <span class="m-inline">8 + y² ≥ 9</span> nên <span class="m-inline">8 − y² ≥ 1 ⇔ y ∈ {1, 2}</span>. Xét nhân tử nhỏ <span class="m-inline">8 − y²</span>:<br/>
      &nbsp;&nbsp;– <i>Nếu <span class="m-inline">8 − y² = 1</span></i> (bắt buộc xét riêng vì <code>1 = p⁰</code> không chia hết cho <code>p</code>!): suy ra <span class="m-inline">y² = 7</span> (vô nghiệm nguyên!).<br/>
      &nbsp;&nbsp;– <i>Nếu <span class="m-inline">8 − y² &gt; 1</span></i>: khi đó <b>cả hai nhân tử <span class="m-inline">8 − y²</span> và <span class="m-inline">8 + y²</span> đều là ước lớn hơn 1 của <span class="m-inline">pˣ</span> nên cả hai cùng chia hết cho <code>p</code></b>! Suy ra tổng của chúng là <span class="m-inline">(8 − y²) + (8 + y²) = 16 = 2⁴</span> phải chia hết cho <code>p</code> ⇒ Bắt buộc <code>p = 2</code>! Khi đó <span class="m-inline">8 + y²</span> phải là lũy thừa của 2 nằm trong khoảng <span class="m-inline">8 &lt; 8 + y² &lt; 16</span> — vô lý vì giữa <span class="m-inline">2³ = 8</span> và <span class="m-inline">2⁴ = 16</span> không có lũy thừa nào của 2!<br/>
      Vậy nghiệm duy nhất là <code>(x, y, p) = (6, 0, 2) ⇒ x + y + p = <b>8</b></code>!</p>
    `
  });

  patch('409-4', {
    solutionHtml: `
      <p><b>Bước 1 (Chứng minh số mũ của 2 lớn hơn số mũ của 5 trong <code>2025!</code>):</b> Chỉ tính riêng các số chẵn từ <code>1</code> đến <code>2025</code> đã đóng góp <span class="m-inline">v₂(2025!) ≥ ⌊2025 / 2⌋ = 1012</span> thừa số 2. Do đó số cặp <code>2 × 5 = 10</code> (số chữ số 0 tận cùng) được quyết định hoàn toàn bởi <span class="m-inline">v₅(2025!)</span>.</p>
      <p><b>Bước 2 (Áp dụng Công thức Legendre theo các lũy thừa của 5):</b> Vì <span class="m-inline">5⁴ = 625 ≤ 2025 &lt; 3125 = 5⁵</span> nên tổng dừng ở tầng 4:</p>
      <div class="math-block">v₅(2025!) = ⌊${frac('2025','5')}⌋ + ⌊${frac('2025','25')}⌋ + ⌊${frac('2025','125')}⌋ + ⌊${frac('2025','625')}⌋ = 405 + 81 + 16 + 3 = <b>505 chữ số 0</b></div>
    `
  });

  // 410-1..3: Bảng sai phân trực quan 410-1 Sol 2, kiểm tra tồn tại P(x) chia hết cho x ở 410-2, SỬA CƠ SỞ QUY NẠP BẬC 2 (a₄, a₅) Ở 410-3 SOL 2!
  patch('410-1', {
    solPatches: {
      1: {
        bodyHtml: `
          <p><b>Bảng Sai phân Hữu hạn 4 tầng (Trực quan &amp; giải thích vì sao sai phân cấp 4 bằng <code>4! = 24</code>):</b> Mỗi khi lấy hiệu <span class="m-inline">Δf(x) = f(x + 1) − f(x)</span> của một đa thức dạng <span class="m-inline">a·xᵐ + ···</span>, bậc của đa thức giảm đi <code>1</code> và hệ số cao nhất nhân với <code>m</code> (<span class="m-inline">a·m·x<sup>m−1</sup></span>). Do <code>P(x)</code> có bậc 4 với hệ số cao nhất bằng <code>1</code>, sau 4 lần lấy hiệu liên tiếp ta thu được hằng số <span class="m-inline">1 × 4 × 3 × 2 × 1 = 24</span>! Lập bảng hiệu cho 5 giá trị <code>x = 1, 2, 3, 4, 5</code>:</p>
          <ul>
            <li>Dãy gốc <code>P(x)</code>: &nbsp; <code>1, &nbsp; 2, &nbsp; 3, &nbsp; 4, &nbsp; P(5)</code></li>
            <li>Hiệu cấp 1 (<code>Δ¹</code>): &nbsp; <code>1, &nbsp; 1, &nbsp; 1, &nbsp; P(5) − 4</code></li>
            <li>Hiệu cấp 2 (<code>Δ²</code>): &nbsp; <code>0, &nbsp; 0, &nbsp; P(5) − 5</code></li>
            <li>Hiệu cấp 3 (<code>Δ³</code>): &nbsp; <code>0, &nbsp; P(5) − 5</code> → Hiệu cấp 4 (<code>Δ⁴ = 24</code>): <span class="m-inline">P(5) − 5 = 24 ⇒ P(5) = <b>29</b></span>!</li>
          </ul>
        `
      }
    }
  });

  patch('410-2', {
    solutionHtml: `
      <p><b>Bước 1 (Khử mẫu để xây dựng đa thức phụ bậc 4):</b> Vì <code>P(x)</code> là đa thức bậc 3 (hệ số bậc ba <span class="m-inline">c ≠ 0</span>) nên <span class="m-inline">Q(x) = x · P(x) − 1</span> là một <b>đa thức bậc 4</b> có hệ số cao nhất bằng <code>c</code>. Từ giả thiết <span class="m-inline">P(k) = 1/k</span> với <span class="m-inline">k ∈ {1, 2, 3, 4}</span> suy ra <span class="m-inline">Q(1) = Q(2) = Q(3) = Q(4) = 0</span>, tức <code>Q(x)</code> có đủ 4 nghiệm <code>1, 2, 3, 4</code>:</p>
      <div class="math-block">x · P(x) − 1 = c(x − 1)(x − 2)(x − 3)(x − 4)</div>
      <p><b>Bước 2 (Thay <code>x = 0</code> tìm hệ số <code>c</code> &amp; kiểm chứng tồn tại <code>P(x)</code>):</b> Vì đẳng thức đa thức trên đúng với mọi <span class="m-inline">x ∈ ℝ</span>, thay <b><code>x = 0</code></b> để khử sạch <code>0 · P(0)</code>:</p>
      <div class="math-block">−1 = c(−1)(−2)(−3)(−4) = 24c &nbsp;⇒&nbsp; c = −${frac('1','24')}</div>
      <p><i>(Chiều ngược: Với <span class="m-inline">c = −1/24</span>, đa thức bậc bốn <span class="m-inline">1 + c(x−1)(x−2)(x−3)(x−4)</span> có giá trị tại <code>x = 0</code> bằng <code>0</code> nên chia hết cho <code>x</code>, thương thu được đúng là đa thức bậc 3 thỏa mãn đề bài!).</i></p>
      <p><b>Bước 3 (Tính <code>P(5)</code>):</b> Thay <code>x = 5</code>: <span class="m-inline">5·P(5) − 1 = (−${frac('1','24')}) × (4 × 3 × 2 × 1) = −1 ⇒ 5·P(5) = 0 ⇒ <b>P(5) = 0</b></span>!</p>
    `
  });

  patch('410-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Phát hiện Nửa Chu Kỳ Đối Dấu <span class="m-inline">a<sub>n+4</sub> ≡ −aₙ (mod 7)</span> &amp; Quy Nạp Bậc 2 Đủ 2 Cơ Sở!):</b><br/>
      • Tính 6 số dư đầu tiên theo <code>mod 7</code> từ <span class="m-inline">a₀ = 1, a₁ = 2</span> và <span class="m-inline">aₙ ≡ 4a<sub>n−1</sub> − a<sub>n−2</sub></span>:<br/>
      <code>a₀ ≡ 1</code>; &nbsp; <code>a₁ ≡ 2</code>; &nbsp; <code>a₂ ≡ 4(2) − 1 = 7 ≡ 0</code>; &nbsp; <code>a₃ ≡ 4(0) − 2 = −2</code>;<br/>
      <b><code>a₄ ≡ 4(−2) − 0 = −8 ≡ −1 = −a₀ (mod 7)</code></b> &nbsp; VÀ &nbsp; <b><code>a₅ ≡ 4(−1) − (−2) = −2 = −a₁ (mod 7)</code></b>!<br/>
      • <b>Bước quy nạp bậc 2 (Cần đủ cặp 2 trạng thái liên tiếp <code>(a₄, a₅) ≡ −(a₀, a₁)</code>!):</b> Giả sử <span class="m-inline">a<sub>k+4</sub> ≡ −aₖ</span> và <span class="m-inline">a<sub>k+5</sub> ≡ −a<sub>k+1</sub> (mod 7)</span>, khi đó <span class="m-inline">a<sub>k+6</sub> ≡ 4a<sub>k+5</sub> − a<sub>k+4</sub> ≡ −(4a<sub>k+1</sub> − aₖ) ≡ −a<sub>k+2</sub> (mod 7)</span>! Vậy <span class="m-inline">a<sub>n+4</sub> ≡ −aₙ (mod 7)</span> đúng với mọi <span class="m-inline">n ≥ 0</span>!<br/>
      • Trong 4 chỉ số đầu <code>0, 1, 2, 3</code> chỉ duy nhất <span class="m-inline">a₂ ≡ 0 (mod 7)</span>; mà <span class="m-inline">−0 ≡ 0</span> nên <span class="m-inline">aₙ ⋮ 7 ⇔ n = 4k + 2</span>. Từ <code>1..100</code> có các chỉ số <code>2, 6, 10, ..., 98</code> gồm <span class="m-inline">(98 − 2)/4 + 1 = <b>25 số hạng</b></span>!</p>
    `
  });

  // 411-1..4: Exchange Argument cho EFT 411-1, BỔ SUNG HÌNH DÁNG CÂY THỨ 3 (3,3,3,3,1)=63 USD Ở 411-2 SOL 2, không nhảy dp[27] ở 411-3, SỬA CHẶN DƯỚI QUA CẦU ĐÊM 411-4!
  patch('411-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p><b>Bước 1 (Chạy thuật toán Tham lam Kết thúc Sớm nhất — EFT):</b> Sắp xếp 8 nhóm theo giờ kết thúc tăng dần: <code>B[9,11) → A[8,12) → D[11,13) → C[10,14) → F[13,15) → E[12,16) → G[15,17) → H[16,18)</code>. Chọn lần lượt ca kết thúc sớm nhất không đè lên ca vừa chọn: nhận <b><code>B[9,11) → D[11,13) → F[13,15) → G[15,17)</code></b> (được <b>4 nhóm</b>).</p>
          <p><b>Bước 2 (Chứng minh Đối số Trao đổi — Vì sao Tham lam EFT chắc chắn tối ưu không có lịch 5 nhóm?):</b> Gọi <span class="m-inline">G₁, G₂, G₃, G₄</span> là 4 ca tham lam vừa chọn và giả sử có một lịch hợp lệ bất kỳ <span class="m-inline">O₁, O₂, ..., Oₖ</span> sắp tăng theo giờ. Bằng quy nạp theo <code>i</code>: <span class="m-inline">end(G₁) = 11 ≤ end(O₁)</span>; và nếu <span class="m-inline">end(G<sub>i−1</sub>) ≤ end(O<sub>i−1</sub>)</span> thì do <span class="m-inline">Oᵢ</span> bắt đầu <span class="m-inline">≥ end(O<sub>i−1</sub>) ≥ end(G<sub>i−1</sub>)</span> nên <span class="m-inline">Oᵢ</span> là một ứng viên hợp lệ ở bước <code>i</code>, mà <span class="m-inline">Gᵢ</span> có giờ kết thúc sớm nhất trong mọi ứng viên nên <span class="m-inline">end(Gᵢ) ≤ end(Oᵢ)</span>! Tại <code>i = 4</code> ta có <span class="m-inline">end(O₄) ≥ end(G₄) = 17h</span>; vì trong đề không có nhóm nào bắt đầu từ <code>17h</code> trở đi nên không thể tồn tại nhóm thứ 5 <span class="m-inline">O₅</span>! Vậy tối đa là <b>4 nhóm</b>.</p>
        `
      }
    }
  });

  patch('411-2', {
    solutionHtml: `
      <p><b>Bước 1 (Nguyên lý Cây Huffman — Vì sao luôn phải hàn 2 đoạn ngắn nhất hiện có?):</b> Xem quá trình 4 lần hàn 5 đoạn cáp là một cây nhị phân đầy đủ gồm 5 lá <span class="m-inline">L₁ ≤ L₂ ≤ L₃ ≤ L₄ ≤ L₅</span> ở độ sâu <span class="m-inline">d₁..d₅</span>: tổng chi phí hàn bằng <span class="m-inline">∑ Lᵢ · dᵢ</span> (đoạn ở sâu <code>dᵢ</code> đi qua <code>dᵢ</code> mối hàn!). Hai lá nằm ở tầng sâu nhất <span class="m-inline">d<sub>max</sub></span> luôn là hai anh em chung một nút cha (tức được hàn với nhau ở bước đầu tiên), và theo Bất đẳng thức Hoán vị muốn tổng <span class="m-inline">∑ Lᵢ dᵢ</span> nhỏ nhất thì độ sâu lớn nhất phải gán cho <b>2 đoạn ngắn nhất</b>! Sau khi hàn chúng thành 1 đoạn mới, bài toán quy nạp thu gọn từ 5 đoạn về 4 đoạn.</p>
      <p><b>Bước 2 (Thực thi Hàng đợi ưu tiên Min-Heap trên <code>[3, 4, 5, 6, 9]</code>):</b></p>
      <ul>
        <li><b>Lần hàn 1:</b> Hàn <code>3 + 4 = <b>7</b></code> USD → tập còn <code>[5, 6, 7, 9]</code>.</li>
        <li><b>Lần hàn 2:</b> Hàn <code>5 + 6 = <b>11</b></code> USD (nhỏ hơn <code>6 + 7</code>!) → tập còn <code>[7, 9, 11]</code>.</li>
        <li><b>Lần hàn 3:</b> Hàn <code>7 + 9 = <b>16</b></code> USD → tập còn <code>[11, 16]</code>.</li>
        <li><b>Lần hàn 4:</b> Hàn <code>11 + 16 = <b>27</b></code> USD.</li>
      </ul>
      <p>Tổng chi phí nhỏ nhất là <span class="m-inline">7 + 11 + 16 + 27 = <b>61 đô-la</b></span>.</p>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Phân loại Vét cạn ĐỦ CẢ 3 Hình Dáng Cây Nhị Phân 5 Lá + Bất đẳng thức Hoán vị):</b><br/>
      Mọi cây nhị phân đầy đủ có 5 lá đều có bộ độ sâu lá <span class="m-inline">d₁ ≥ d₂ ≥ d₃ ≥ d₄ ≥ d₅ ≥ 1</span> thỏa đẳng thức Kraft <span class="m-inline">∑ 2<sup>−dᵢ</sup> = 1</span>. Với 5 lá có <b>chính xác 3 hình dáng cây không đẳng cấu</b> (với mỗi hình dáng, theo BĐT Hoán vị ta gán độ sâu giảm dần cho độ dài tăng dần <code>3, 4, 5, 6, 9</code>):<br/>
      • <b>Hình dáng 1 — Cây cân bằng Huffman <code>(3, 3, 2, 2, 2)</code></b> (<span class="m-inline">2/8 + 3/4 = 1</span>): Chi phí = <span class="m-inline">3×3 + 4×3 + 5×2 + 6×2 + 9×2 = 9 + 12 + 10 + 12 + 18 = <b>61 USD</b></span> ★.<br/>
      • <b>Hình dáng 2 — Cây ghép cặp lệch <code>(3, 3, 3, 3, 1)</code></b> (<span class="m-inline">4/8 + 1/2 = 1</span>, ứng với hàn <code>((3+4)+(5+6))+9</code>): Chi phí = <span class="m-inline">(3 + 4 + 5 + 6)×3 + 9×1 = 54 + 9 = 63 USD</span>.<br/>
      • <b>Hình dáng 3 — Cây dây chuyền sâu <code>(4, 4, 3, 2, 1)</code></b> (<span class="m-inline">2/16 + 1/8 + 1/4 + 1/2 = 1</span>, hàn tuần tự): Chi phí = <span class="m-inline">3×4 + 4×4 + 5×3 + 6×2 + 9×1 = 64 USD</span>.<br/>
      So sánh đủ cả 3 hình dáng: <span class="m-inline">min(61, 63, 64) = <b>61 đô-la</b></span> (chặt chẽ tuyệt đối 100%)!</p>
    `
  });

  patch('411-3', {
    secondWayHtml: `
      <p><b>Cách 2 (Quy hoạch động Đổi tiền <code>dp[s]</code> trong Khoa học Máy tính — Không nhảy bước):</b><br/>
      Gọi <code>dp[s]</code> là số đồng xu ít nhất từ hệ mệnh giá <code>{1, 6, 10}</code> tạo thành tổng <code>s</code> (<span class="m-inline">dp[s] = 1 + min(dp[s−1], dp[s−6], dp[s−10])</span>):<br/>
      • Tại <code>s = 28</code>, ba trạng thái lùi ngay trước nó là <code>dp[27]</code> (bớt xu 1), <code>dp[22]</code> (bớt xu 6) và <code>dp[18]</code> (bớt xu 10).<br/>
      • Ta có <code>dp[18] = 3</code> (<code>6 + 6 + 6 = 18</code>, không thể dùng ≤ 2 xu vì 2 xu tối đa <code>10 + 10 = 20 ≠ 18</code> và <code>10 + 6 = 16 ≠ 18</code>); tương tự <code>dp[22] = 3</code> (<code>10 + 6 + 6 = 22</code>, vì 2 xu tối đa chỉ đạt <code>20 &lt; 22</code>); và hiển nhiên <code>dp[27] ≥ 3</code> (vì 2 xu tối đa chỉ đạt <code>20 &lt; 27</code>).<br/>
      • Thay vào công thức truy hồi: <span class="m-inline">dp[28] = 1 + min(dp[27], 3, 3) = 1 + 3 = <b>4 đồng xu</b></span> (vết tối ưu: <code>10 + 6 + 6 + 6 = 28</code>)!</p>
    `
  });

  patch('411-4', {
    solutionHtml: `
      <p><b>Bước 1 (Chỉ ra lịch trình 5 chặng đạt <code>17 phút</code>):</b></p>
      <ul>
        <li>Chặng 1 (Đi): <b>(1, 2)</b> sang đích → mất <code>2</code> phút.</li>
        <li>Chặng 2 (Về): <b>1</b> cầm đèn quay về → mất <code>1</code> phút.</li>
        <li>Chặng 3 (Đi): <b>(5, 10)</b> đi chung 1 chuyến sang đích → chỉ mất <code>max(5, 10) = 10</code> phút!</li>
        <li>Chặng 4 (Về): <b>2</b> (đang đợi sẵn ở bờ đích từ Chặng 1!) cầm đèn quay về → mất <code>2</code> phút.</li>
        <li>Chặng 5 (Đi): <b>(1, 2)</b> cùng sang đích → mất <code>2</code> phút.</li>
      </ul>
      <p>Tổng thời gian: <span class="m-inline">2 + 1 + 10 + 2 + 2 = <b>17 phút</b></span>.</p>
      <p><b>Bước 2 (Chứng minh chặt chẽ chặn dưới <code>≥ 17 phút</code> — Không thể có phương án 16 phút!):</b><br/>
      Trong lịch trình tối ưu, không có chặng đi sang nào chỉ đi 1 người (vì 1 người sang rồi 1 người về không tăng số người ở đích mà chỉ tốn thêm giờ). Mỗi chặng đi chở 2 người (<code>+2</code>, tốn <code>≥ max ≥ 2</code> phút), mỗi chặng về đi 1 người (<code>−1</code>, tốn <code>≥ 1</code> phút), nên để cả 4 người sang bờ đích bắt buộc có ít nhất <b><code>3</code> chặng đi và <code>2</code> chặng về</b>. Xét 2 trường hợp của hai người chậm nhất <code>5</code> và <code>10</code>:</p>
      <ul>
        <li><b>TH1 — <code>5</code> và <code>10</code> đi ở 2 chặng đi khác nhau:</b> Chặng có <code>10</code> tốn <code>10</code> phút, chặng có <code>5</code> tốn <code>≥ 5</code> phút, chặng đi còn lại tốn <code>≥ 2</code> phút, cộng 2 chặng về <code>≥ 1 + 1 = 2</code> phút ⇒ Tổng <span class="m-inline">≥ 10 + 5 + 2 + 2 = 19 &gt; 17</span> phút.</li>
        <li><b>TH2 — <code>5</code> và <code>10</code> đi chung cùng 1 chặng đi:</b> Ba chặng đi tốn ít nhất <span class="m-inline">10 + 2 + 2 = 14</span> phút. Bây giờ xét 2 chặng về: <b>liệu người <code>1</code> có thể thực hiện CẢ 2 chặng về hay không?</b> Nếu người <code>1</code> quay về 2 lần (<code>−2</code>) mà cuối cùng vẫn có mặt ở bờ đích (<code>+1</code>), thì người <code>1</code> bắt buộc phải đi sang ở <b>cả 3 chặng đi</b> (<code>3 − 2 = 1</code>) — khi đó không còn chặng đi nào trống cho cặp <code>(5, 10)</code> đi chung với nhau (mâu thuẫn!). Vậy ít nhất 1 trong 2 chặng về phải do người có tốc độ <code>≥ 2</code> phút thực hiện ⇒ Hai chặng về tốn <span class="m-inline">≥ 1 + 2 = 3</span> phút ⇒ Tổng <span class="m-inline">≥ 14 + 3 = <b>17 phút</b></span>!</li>
      </ul>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Công thức Quy hoạch động Qua Cầu Tổng Quát Cho <code>N</code> Người <code>dp[n]</code> — Chuẩn Olympic Tin học):</b><br/>
      Sắp xếp thời gian tăng dần <span class="m-inline">t₁ ≤ t₂ ≤ ··· ≤ tₙ</span>. Để đưa cặp chậm nhất <span class="m-inline">(t<sub>n−1</sub>, tₙ)</span> sang bờ đích rồi thu bài toán từ <code>n</code> người về <code>n − 2</code> người (<code>dp[n − 2]</code>), chỉ có 2 chiến thuật tối ưu cạnh tranh nhau:<br/>
      • <b>Chiến thuật A (Người nhanh nhất <span class="m-inline">t₁</span> cầm đèn dắt từng người):</b> Chi phí thu giảm 2 người là <span class="m-inline">tₙ + t₁ + t<sub>n−1</sub> + t₁ = 2t₁ + t<sub>n−1</sub> + tₙ</span>.<br/>
      • <b>Chiến thuật B (Dùng cặp nhanh <span class="m-inline">(t₁, t₂)</span> làm trạm trung chuyển cho cặp chậm đi chung):</b> Chi phí thu giảm 2 người là <span class="m-inline">t₂ + t₁ + tₙ + t₂ = t₁ + 2t₂ + tₙ</span>.<br/>
      Công thức DP: <span class="m-inline">dp[n] = dp[n − 2] + min(2t₁ + t<sub>n−1</sub> + tₙ, &nbsp; t₁ + 2t₂ + tₙ)</span> với cơ sở <span class="m-inline">dp[2] = t₂</span>!<br/>
      Áp dụng cho <code>[1, 2, 5, 10]</code> (<span class="m-inline">dp[2] = t₂ = 2</span>): Chiến thuật A tốn <span class="m-inline">2 + (2·1 + 5 + 10) = 19 phút</span>, còn Chiến thuật B tốn <span class="m-inline">2 + (1 + 2·2 + 10) = 2 + 15 = <b>17 phút</b></span>!</p>
    `
  });

  // 412-1..4: Điều kiện mẫu f(t) >= 9 > 0 ở 412-1, thêm bớt bình phương tự chứa 412-2 Sol 2, BỘ SỐ THỰC TƯỜNG MINH (-∛12, -∛12, 2∛12) Ở 412-3, và động cơ nhân đôi 2/(√k+√k) ở 412-4!
  patch('412-1', {
    solPatches: {
      0: {
        bodyHtml: `
          <p>Nhận xét <span class="m-inline">324 = 4 × 81 = 4 × 3⁴</span>. Áp dụng đồng nhất thức Sophie Germain cho <span class="m-inline">x⁴ + 4 · 3⁴</span>:</p>
          <div class="math-block">x⁴ + 324 = (x⁴ + 36x² + 324) − 36x² = (x² + 18)² − (6x)² = (x² − 6x + 18)(x² + 6x + 18)</div>
          <p>Đặt hàm phụ <span class="m-inline">f(t) = t² + 9</span> (luôn có <span class="m-inline">f(t) ≥ 9 &gt; 0</span> với mọi <span class="m-inline">t ∈ ℝ</span> nên mọi nhân tử dưới mẫu đều khác 0!), ta viết lại thành <span class="m-inline">x⁴ + 324 = [(x − 3)² + 9][(x + 3)² + 9] = f(x − 3) · f(x + 3)</span>. Thay vào tử và mẫu:</p>
          <div class="math-block">A = ${frac('[f(7)f(13)] · [f(19)f(25)] · [f(31)f(37)] · [f(43)f(49)] · [f(55)f(61)]', '[f(1)f(7)] · [f(13)f(19)] · [f(25)f(31)] · [f(37)f(43)] · [f(49)f(55)]')}</div>
          <p>Chín cặp <span class="m-inline">f(7), f(13), ..., f(55)</span> ở tử và mẫu triệt tiêu sạch sẽ, chỉ còn lại:</p>
          <div class="math-block">A = ${frac('f(61)', 'f(1)')} = ${frac('61² + 9', '1² + 9')} = ${frac('3721 + 9', '10')} = ${frac('3730', '10')} = <b>373</b></div>
        `
      },
      1: {
        bodyHtml: `
          <p><b>Chiến thuật khám phá quy luật khi thi trắc nghiệm AIME (Kèm lưu ý chứng minh tự luận):</b> Xét thương rút gọn chỉ gồm <code>1</code> cặp đầu rồi <code>2</code> cặp đầu:</p>
          <ul>
            <li>1 cặp: <span class="m-inline">A₁ = ${frac('10⁴ + 324','4⁴ + 324')} = ${frac('10324','580')} = ${frac('178','10')} = ${frac('13² + 9','10')}</span> (giản ước cho <code>58</code>).</li>
            <li>2 cặp: nhân tiếp với <span class="m-inline">${frac('22⁴ + 324','16⁴ + 324')} = ${frac('234580','65860')} = ${frac('634','178')}</span> ⇒ <span class="m-inline">A₂ = ${frac('178','10')} × ${frac('634','178')} = ${frac('634','10')} = ${frac('25² + 9','10')}</span>!</li>
          </ul>
          <p>Quy luật sau <code>k</code> cặp là <span class="m-inline">Aₖ = ${frac('(12k + 1)² + 9','10')}</span> ⇒ Với <code>k = 5</code> cặp được <span class="m-inline">${frac('61² + 9','10')} = <b>373</b></span>! <i>(Lưu ý: Khi thi tự luận phải chứng minh bước chuyển <span class="m-inline">Aₖ / A<sub>k−1</sub></span> bằng phân tích Sophie Germain ở Cách 1 để khép kín quy nạp!).</i></p>
        `
      }
    }
  });

  patch('412-2', {
    secondWayHtml: `
      <p><b>Cách 2 (Tự Dẫn Xuất Bằng Thêm Bớt Bình Phương Không Cần Nhớ Sẵn Công Thức Sophie Germain):</b><br/>
      • Với <code>n = 1</code>: <span class="m-inline">1⁴ + 4¹ = 5</span> (nguyên tố ✓). Với <code>n</code> chẵn (<code>n ≥ 2</code>): <span class="m-inline">n⁴ + 4ⁿ</span> là số chẵn <code>&gt; 2</code> (hợp số).<br/>
      • Với <code>n = 2k + 1</code> lẻ (<code>k ≥ 1</code>, tức <code>n ≥ 3</code>): viết <span class="m-inline">4<sup>2k+1</sup> = 2<sup>4k+2</sup> = (2<sup>2k+1</sup>)²</span>. Để hoàn thành bình phương từ tổng hai bình phương <span class="m-inline">(n²)² + (2<sup>2k+1</sup>)²</span>, ta cộng và trừ hai lần tích <span class="m-inline">2 · n² · 2<sup>2k+1</sup> = n² · 2<sup>2k+2</sup> = (n · 2<sup>k+1</sup>)²</span> (chính là một bình phương hoàn hảo!):<br/>
      <span class="m-inline">n⁴ + 4ⁿ = (n² + 2<sup>2k+1</sup>)² − (n · 2<sup>k+1</sup>)² = (n² − n·2<sup>k+1</sup> + 2<sup>2k+1</sup>)(n² + n·2<sup>k+1</sup> + 2<sup>2k+1</sup>)</span>.<br/>
      Nhân tử nhỏ hơn viết lại thành <span class="m-inline">(n − 2ᵏ)² + 2<sup>2k</sup> ≥ 0 + 2² = 4 &gt; 1</span> (vì <code>k ≥ 1</code>), nên tích luôn là hợp số (ví dụ <code>n=3 → 5×29 = 145</code>; <code>n=5 → 17×97 = 1649</code>). Vậy chỉ có duy nhất <b>1 giá trị</b> (<code>n = 1</code>)!</p>
    `
  });

  patch('412-3', {
    solutionHtml: `
      <p><b>• Chặng 1 (Tìm <code>T₁</code> bằng hằng đẳng thức <span class="m-inline">1 + (n − 1)(n + 1) = n²</span>):</b></p>
      <div class="math-block">√(1 + 24 × 26) = √(1 + 25² − 1) = 25 &nbsp;⇒&nbsp; T₁ = √(1 + 23 × 25) = √(1 + 24² − 1) = <b>24</b></div>
      <p><b>• Chặng 2 (Tìm <code>T₂</code> bằng hằng đẳng thức bậc ba Gauss &amp; kiểm tra tồn tại bộ số thực):</b> Từ <span class="m-inline">a + b + c = 0</span> ta có <span class="m-inline">a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) = 0 ⇒ a³ + b³ + c³ = 3abc = 3T₁</span>. <i>(Kiểm tra điều kiện tồn tại nghiệm thực: chọn <code>c = 6 ⇒ a + b = −6, ab = 4</code> có <span class="m-inline">Δ' = 9 − 4 = 5 &gt; 0</span> cho bộ 3 số thực <span class="m-inline">(−3+√5, −3−√5, 6) ∈ ℝ³</span> hoàn toàn tồn tại!)</i>:</p>
      <div class="math-block">T₂ = ${frac('3 × 24', '6')} = <b>12</b></div>
      <p><b>• Chặng 3 (Chốt <code>T₃</code> bằng Sophie Germain <span class="m-inline">x⁴ + 4</span>):</b> Vì mẫu số <span class="m-inline">T₂² − 2T₂ + 2 = (T₂ − 1)² + 1 &gt; 0</span> luôn khác 0, phân tích <span class="m-inline">T₂⁴ + 4 = (T₂² − 2T₂ + 2)(T₂² + 2T₂ + 2)</span> khử sạch mẫu số:</p>
      <div class="math-block">T₃ = T₂² + 2T₂ + 2 = (T₂ + 1)² + 1 = 13² + 1 = <b>170</b></div>
    `,
    secondWayHtml: `
      <p><b>Cách 2 (Chọn Bộ Số Thực Đối Xứng <span class="m-inline">(−∛12, −∛12, 2∛12)</span> Ở Bàn #2 &amp; Kiểm Chứng Trực Tiếp Ở Bàn #3!):</b><br/>
      • <b>Tại Vị trí #2:</b> Cẩn thận — không có bộ 3 số <i>nguyên</i> nào có tổng bằng <code>0</code> và tích bằng <code>24</code> (nếu chọn <code>c = 2, 3, 4</code> phương trình bậc hai sẽ vô nghiệm thực vì cần <span class="m-inline">c³ ≥ 96 ⇔ c ≥ 2∛12 ≈ 4.58</span>!). Cách chọn bộ số thực đẹp nhất tính nhẩm trong 2 giây là cho <span class="m-inline">a = b = −t, c = 2t</span> (luôn thỏa <span class="m-inline">a + b + c = 0</span>!): từ <span class="m-inline">abc = 2t³ = 24 ⇒ t³ = 12</span> (tức <span class="m-inline">t = ∛12 ∈ ℝ</span>). Khi đó <span class="m-inline">a³ + b³ + c³ = (−t³) + (−t³) + 8t³ = 6t³ = 6 × 12 = 72 ⇒ T₂ = 72 / 6 = <b>12</b></span>!<br/>
      • <b>Tại Vị trí #3 (Kiểm chứng chia số học trực tiếp):</b> Thay <code>T₂ = 12</code> được tử số <span class="m-inline">12⁴ + 4 = 20736 + 4 = 20740</span>, mẫu số <span class="m-inline">144 − 24 + 2 = 122</span>, và <span class="m-inline">20740 ÷ 122 = <b>170</b></span> (khớp tuyệt đối 100%)!</p>
    `
  });

  patch('412-4', {
    solutionHtml: `
      <p><b>Bước 1 (Động cơ biến đổi — Vì sao nghĩ ra phép nhân đôi <span class="m-inline">1/√k = 2 / (√k + √k)</span>?):</b> Ta muốn kẹp <span class="m-inline">${frac('1','√k')}</span> bằng hiệu hai căn bậc hai liên tiếp <span class="m-inline">√(k + 1) − √k</span> để tạo tổng khử dây chuyền! Nhớ lại phép trục căn thức: <span class="m-inline">√(k + 1) − √k = ${frac('(k + 1) − k','√(k + 1) + √k')} = ${frac('1','√(k + 1) + √k')}</span> có tới <b>hai</b> dấu căn ở mẫu, nên ta nhân đôi cả tử và mẫu của <span class="m-inline">${frac('1','√k')}</span> thành <span class="m-inline">${frac('2','√k + √k')}</span> rồi thay một hạng tử <code>√k</code> dưới mẫu bởi <code>√(k + 1)</code> (lớn hơn) hoặc <code>√(k − 1)</code> (nhỏ hơn):</p>
      <div class="math-block">${frac('1','√k')} = ${frac('2','√k + √k')} &gt; ${frac('2','√(k + 1) + √k')} = 2(√(k + 1) − √k) &nbsp;&nbsp; (∀k ≥ 1)</div>
      <div class="math-block">${frac('1','√k')} = ${frac('2','√k + √k')} &lt; ${frac('2','√k + √(k − 1)')} = 2(√k − √(k − 1)) &nbsp;&nbsp; (∀k ≥ 2)</div>
      <p><b>Bước 2 (Chặn dưới từ <code>k = 1</code> đến <code>100</code>):</b> Cộng bất đẳng thức đầu cho <code>k = 1..100</code>:</p>
      <div class="math-block">S &gt; 2[(√2 − √1) + (√3 − √2) + ··· + (√101 − √100)] = 2(√101 − 1) &gt; 2(√100 − 1) = 18</div>
      <p><b>Bước 3 (Chặn trên tinh tế — Giữ nguyên số hạng đầu <code>k = 1</code> và chỉ kẹp từ <code>k = 2..100</code>!):</b> Nếu kẹp ngay từ <code>k = 1</code> sẽ ra <code>S &lt; 20</code> (quá lỏng!). Tách riêng số hạng đầu <code>1/√1 = 1</code> rồi cộng bất đẳng thức thứ hai từ <code>k = 2..100</code>:</p>
      <div class="math-block">S = 1 + ∑<sub>k=2</sub>¹⁰⁰ ${frac('1','√k')} &lt; 1 + 2[(√2 − √1) + (√3 − √2) + ··· + (√100 − √99)] = 1 + 2(10 − 1) = 19</div>
      <p>Từ <span class="m-inline">18 &lt; S &lt; 19</span> chốt chặt phần nguyên <span class="m-inline">⌊S⌋ = <b>18</b></span>!</p>
    `
  });

})();
