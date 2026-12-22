/* ==========================================================================
   V22 — CẨM NANG 64 CÔNG THỨC, BẢN CHẤT PHÉP TÍNH & ỨNG DỤNG THỰC TIỄN
   Bao phủ trọn vẹn 64 Chuyên đề × 4 Mức đề = 256 Đề Toán – Tin Olympiad (Lớp 6–9)
   • Không lộ đáp số cụ thể (Spoiler-Free) khi tra cứu lý thuyết ở Bước 0
   • Giải nghĩa tường tận từng ký hiệu, quy tắc thực hiện phép tính & ứng dụng STEM
   ========================================================================== */

window.FORMULA_ENCYCLOPEDIA_V22 = window.FORMULA_ENCYCLOPEDIA_V22 || {};

(function () {
  const F = window.FORMULA_ENCYCLOPEDIA_V22;
  const { frac, binom } = window.MATH_HELPERS;

  // ==========================================================================
  // KHỐI LỚP 6 — 16 CHUYÊN ĐỀ (101 .. 116)
  // ==========================================================================

  F[101] = {
    name: 'Phân Tích Nguyên Tố & Công Thức Đếm Số Ước Dương τ(n)',
    formulaHtml: `n = p₁<sup>a₁</sup> · p₂<sup>a₂</sup> ··· pₘ<sup>aₘ</sup> &nbsp;⟹&nbsp; τ(n) = (a₁ + 1)(a₂ + 1)···(aₘ + 1)`,
    symbolsHtml: `<code>p₁, ..., pₘ</code> là các thừa số nguyên tố phân biệt; <code>a₁, ..., aₘ ≥ 1</code> là số mũ của từng thừa số; <code>τ(n)</code> là số lượng ước nguyên dương của <code>n</code> (quy ước <code>τ(1) = 1</code>).`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi tạo một ước dương của <code>n</code>, ta chọn số mũ cho từng nguyên tố <code>pᵢ</code> từ tập <code>{0, 1, ..., aᵢ}</code> gồm <code>aᵢ + 1</code> cách chọn độc lập, nên tổng số ước là tích các lựa chọn. Hơn nữa, mỗi ước <code>d &lt; √n</code> luôn bắt cặp đối xứng với ước <code>n/d &gt; √n</code>; chỉ khi <code>n = k²</code> là <b>số chính phương</b> thì mới có ước <code>k = √n</code> đứng lẻ một mình làm <code>τ(n)</code> là số lẻ.`,
    applicationsHtml: `<b>• Bảo mật &amp; Mật mã học (RSA):</b> Giao dịch ngân hàng trực tuyến dùng tích hai số nguyên tố cực lớn <code>N = p·q</code> (có đúng <code>τ(N) = 4</code> ước) vì phép nhân xuôi mất vài mili-giây nhưng tìm ngược ước số mất hàng nghìn năm.<br/><b>• Tối ưu thuật toán <code>O(√n)</code>:</b> Nhờ tính đối xứng cặp ước <code>(d, n/d)</code>, máy tính kiểm tra số nguyên tố hoặc liệt kê ước của <code>10¹²</code> chỉ cần chạy <code>10⁶</code> vòng lặp thay vì một nghìn tỷ vòng lặp.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Đảo trạng thái theo ước):</b> <span class="m-inline">τ(n) lẻ ⇔ mọi aᵢ chẵn ⇔ n = k²</span>; số chính phương trong <code>[1..N]</code> là <code>⌊√N⌋</code>.`,
      2: `<b>Công thức Đề 2 (Số có đúng p ước với p nguyên tố):</b> <span class="m-inline">τ(n) = p ⇔ n = q<sup>p−1</sup></span> với <code>q</code> là số nguyên tố (khi <code>p = 3</code> thì <code>n = q²</code>).`,
      3: `<b>Công thức Đề 3 (Cộng bù +1 đặt nhân tử chung):</b> <span class="m-inline">c + (c + 1)x = M ⇔ (c + 1)(x + 1) = M + 1</span>, đưa về đếm ước của <code>M + 1</code> thỏa điều kiện biên.`,
      4: `<b>Công thức Đề 4 (Tách lũy thừa chẵn lẻ 2ᵃ):</b> Viết <span class="m-inline">n = 2ᵃ · m</span> (<code>m</code> lẻ) ⇒ số ước dương lẻ của <code>n</code> đúng bằng <code>τ(m)</code>.`
    }
  };

  F[105] = {
    name: 'Đồng Dư Bù Khuyết & Bội Chung Nhỏ Nhất BCNN[m₁, m₂, m₃]',
    formulaHtml: `N ≡ mᵢ − k &nbsp;(mod mᵢ) &nbsp;(∀i) &nbsp;⟺&nbsp; (N + k) &nbsp;⋮&nbsp; BCNN[m₁, m₂, ..., mᵣ]`,
    symbolsHtml: `<code>N ≡ r (mod m)</code> đọc là "<code>N</code> chia <code>m</code> dư <code>r</code>"; ký hiệu <code>⋮</code> là "chia hết cho"; <code>k = mᵢ − rᵢ</code> là <b>phần thiếu (độ bù)</b> để số dư tròn thành một bội của <code>mᵢ</code>; <code>BCNN</code> là Bội chung nhỏ nhất.`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi các số dư <code>rᵢ</code> khác nhau, ta không thể lấy BCNN trực tiếp trên <code>N</code>. Thay vào đó, hãy kiểm tra <b>hiệu số thiếu</b> <code>mᵢ − rᵢ</code>: nếu tất cả cùng thiếu một lượng <code>k</code> (hoặc sau khi nhân <code>N</code> với một hệ số <code>c</code> để đồng bộ thành cùng thiếu <code>k</code>), thì phép cộng bù <code>c·N + k</code> lập tức biến mọi phép chia có dư thành phép chia hết đồng thời!`,
    applicationsHtml: `<b>• Lập lịch thiên văn &amp; Đèn tín hiệu hàng hải:</b> Dự báo thời điểm trùng pha của các vệ tinh, sao chổi, đèn hải đăng hoặc chu kỳ đèn giao thông thông minh.<br/><b>• Ghép kênh truyền thông &amp; Hệ thống RAID:</b> Định lý Thặng dư Trung Hoa (CRT) giúp chia nhỏ phép tính số lớn 2048-bit thành nhiều phép tính song song trên các số dư nhỏ trong vi xử lý.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Cùng thiếu 1):</b> <span class="m-inline">N chia mᵢ dư (mᵢ − 1) ⇔ N + 1 = t · BCNN[m₁, m₂, m₃]</span>.`,
      2: `<b>Công thức Đề 2 (Cùng thiếu k không đổi):</b> <span class="m-inline">m₁ − r₁ = m₂ − r₂ = k ⇔ N = t · BCNN[m₁, m₂, m₃] − k</span>.`,
      3: `<b>Công thức Đề 3 (Chu kỳ trùng pha):</b> Chu kỳ phát sáng đồng thời <span class="m-inline">T = BCNN[T₁, T₂, T₃]</span>; số lần trùng thêm trong khoảng <code>Δt</code> là <code>⌊Δt / T⌋</code>.`,
      4: `<b>Công thức Đề 4 (Nhân hệ số c đồng bộ độ thiếu):</b> Tìm hệ số nhỏ <code>c</code> sao cho <span class="m-inline">c·rᵢ ≡ −k (mod mᵢ) ⇔ c·N + k ⋮ BCNN[m₁, m₂, m₃]</span>.`
    }
  };

  F[107] = {
    name: 'Khai Triển Cấu Tạo Thập Phân Theo Giá Trị Vị Trí (Place-Value Decomposition)',
    formulaHtml: `<span class="m-bar">aₖaₖ₋₁···a₁a₀</span> = aₖ·10ᵏ + aₖ₋₁·10ᵏ⁻¹ + ··· + 10·a₁ + a₀ &nbsp;;&nbsp; <span class="m-bar">Nd</span> = 10·N + d`,
    symbolsHtml: `Gạch ngang trên đầu <span class="m-inline"><span class="m-bar">ab</span></span> ký hiệu số có các chữ số ghép liền nhau (khác với tích <code>a × b</code>); mỗi chữ số thỏa <code>0 ≤ aᵢ ≤ 9</code> và chữ số đầu tiên <code>aₖ ≥ 1</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b> Mọi thao tác "viết thêm chữ số vào cuối", "chèn chữ số 0 vào giữa" hay "lặp lại cụm chữ số" đều là phép nhân với lũy thừa của <code>10</code> cộng phần bù. Ví dụ: viết thêm chữ số <code>d</code> vào bên phải số <code>N</code> làm mỗi chữ số cũ dịch sang trái 1 hàng (tăng gấp 10 lần) rồi cộng <code>d</code>, tức tạo ra hiệu số <code>(10N + d) − N = 9N + d</code>!`,
    applicationsHtml: `<b>• Mã kiểm tra ISBN sách &amp; Số thẻ ngân hàng (Thuật toán Luhn):</b> Dùng trọng số vị trí thập phân để tự động phát hiện ngay khi người dùng gõ sai hoặc đảo vị trí 2 chữ số.<br/><b>• Nén dữ liệu &amp; Xử lý chuỗi số trong trình biên dịch:</b> Chuyển đổi chuỗi ký tự bàn phím sang số nhị phân trong thanh ghi CPU bằng sơ đồ Horner <code>N = 10·N + d</code>.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Ghép thêm chữ số d vào đuôi):</b> <span class="m-inline"><span class="m-bar">Nd</span> − N = (10N + d) − N = 9N + d</span> ⇒ lấy hiệu chia cho <code>9</code> thì thương là <code>N</code>, số dư chính là <code>d</code>!`,
      2: `<b>Công thức Đề 2 ( Khối chữ số lặp tuần hoàn):</b> <span class="m-inline"><span class="m-bar">ABCABC</span> = 1001 · <span class="m-bar">ABC</span> = 7 × 11 × 13 × <span class="m-bar">ABC</span></span>.`,
      3: `<b>Công thức Đề 3 (Chặn miền cực trị dãy tăng chặt):</b> Muốn cực đại phần tử lớn nhất khi biết tổng <code>S</code>, ta ép các phần tử nhỏ hơn nhận giá trị nguyên nhỏ nhất phân biệt có thể.`,
      4: `<b>Công thức Đề 4 (Chèn chữ số c vào giữa số 2 chữ số):</b> <span class="m-inline"><span class="m-bar">acb</span> = 100a + 10c + b</span> đối chiếu trực tiếp với bội <span class="m-inline">k·(10a + b)</span>.`
    }
  };

  F[112] = {
    name: 'Biểu Diễn Số Trong Hệ Cơ Số b & Hệ Tam Phân Cân Bằng Bachet',
    formulaHtml: `(dₖdₖ₋₁···d₁d₀)<sub>b</sub> = dₖ·bᵏ + dₖ₋₁·bᵏ⁻¹ + ··· + d₁·b + d₀ &nbsp;(0 ≤ dᵢ &lt; b)`,
    symbolsHtml: `<code>b ≥ 2</code> là cơ số của hệ đếm (<code>b = 2</code>: hệ nhị phân với bit <code>{0, 1}</code>; <code>b = 3</code>: hệ tam phân; <code>b = 10</code>: hệ thập phân). Trong hệ tam phân cân bằng hai đĩa cân, chữ số nhận giá trị <code>eᵢ ∈ {−1, 0, +1}</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b> Định lý biểu diễn cơ số khẳng định mọi số tự nhiên <code>N</code> đều phân tích <b>duy nhất</b> thành tổng các lũy thừa của cơ số <code>b</code> bằng thuật toán chia liên tiếp lấy số dư từ phải sang trái: <code>d₀ = N mod b</code>, rồi thay <code>N ← ⌊N / b⌋</code>. Khi <code>b = 2</code>, mỗi quả cân <span class="m-inline">2ⁱ</span> chỉ dùng tối đa 1 lần (chọn hoặc không chọn), giải thích vì sao bộ quả cân lũy thừa của 2 cân được mọi khối lượng nguyên!`,
    applicationsHtml: `<b>• Kiến trúc Máy tính &amp; Vi mạch số:</b> Toàn bộ dữ liệu văn bản, ảnh, âm thanh và lệnh CPU đều mã hóa bằng hệ nhị phân (<code>b = 2</code>) và hệ thập lục phân (<code>b = 16</code>).<br/><b>• Đo lường chuẩn xác &amp; Máy tính Tam phân Setun:</b> Hệ tam phân cân bằng <code>{−1, 0, +1}</code> của Bachet giúp cân mọi vật từ <code>1..121 g</code> chỉ bằng 5 quả cân và là nền tảng thiết kế mạch số đối xứng dấu không cần bit bù 2.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Số quả cân nhị phân):</b> Số quả cân <span class="m-inline">{1, 2, 4, ..., 2ᵏ}</span> cần dùng để cân khối lượng <code>N</code> đúng bằng <b>tổng các chữ số 1 (popcount)</b> của <code>N</code> ở hệ nhị phân.`,
      2: `<b>Công thức Đề 2 (Đổi cơ số b sang cơ số 10):</b> <span class="m-inline">(abc)<sub>b</sub> = a·b² + b₁·b + c = M</span> (với điều kiện bắt buộc <code>b &gt; max(a, b₁, c)</code>).`,
      3: `<b>Công thức Đề 3 (Đối xứng nhị phân Palindrome):</b> Số đối xứng trong hệ nhị phân không thể tận cùng bằng <code>0₂</code> ⇒ bắt buộc là <b>số lẻ</b> và bit đầu = bit cuối = <code>1</code>.`,
      4: `<b>Công thức Đề 4 (Tam phân cân bằng 2 đĩa cân):</b> <span class="m-inline">N = ∑ eᵢ·3ⁱ</span> với <span class="m-inline">eᵢ ∈ {−1, 0, +1}</span> (<code>+1</code>: đặt đĩa phải; <code>−1</code>: đặt cùng đĩa trái với vật!).`
    }
  };

  F[102] = {
    name: 'Tổng & Tích Phân Số Khử Dây Chuyền (Telescoping Series & Products)',
    formulaHtml: `${frac('d', 'k(k + d)')} = ${frac('1', 'k')} − ${frac('1', 'k + d')} &nbsp;⟹&nbsp; ${frac('1', 'k(k + d)')} = ${frac('1', 'd')}(${frac('1', 'k')} − ${frac('1', 'k + d')})`,
    symbolsHtml: `<code>k</code> là chỉ số chạy dọc theo các số hạng; <code>d</code> là bước nhảy (hiệu giữa thừa số lớn và thừa số nhỏ dưới mẫu).`,
    operationHtml: `<b>Bản chất phép tính:</b> Thay vì quy đồng mẫu số chung khổng lồ, ta viết tử số thành hiệu hai thừa số ở biên dưới mẫu để tách mỗi phân số phức tạp thành <b>hiệu hai phân số đơn</b>. Khi cộng nối tiếp <span class="m-inline">(a₁ − a₂) + (a₂ − a₃) + ··· + (aₙ − aₙ₊₁)</span>, mọi số hạng trung gian tự triệt tiêu từng cặp <code>−aᵢ + aᵢ = 0</code> như ống nhòm thu gọn, chỉ còn lại đúng <b>Đầu trừ Đuôi</b>: <span class="m-inline">a₁ − aₙ₊₁</span>!`,
    applicationsHtml: `<b>• Giải tích số &amp; Định lý Cơ bản của Vi tích phân:</b> Chính là phiên bản rời rạc của công thức tích phân Newton–Leibniz <span class="m-inline">∫ f'(x)dx = f(b) − f(a)</span>.<br/><b>• Khoa học dữ liệu &amp; Mảng Hiệu (Difference Array):</b> Trong lập trình thi đấu, mảng cộng dồn và mảng hiệu dùng nguyên lý khử dây chuyền để cập nhật hàng triệu phần tử trong thời gian <code>O(1)</code>.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Bước nhảy d = 1):</b> <span class="m-inline">∑<sub>k=1..n</sub> ${frac('1', 'k(k+1)')} = 1 − ${frac('1', 'n+1')} = ${frac('n', 'n+1')}</span>.`,
      2: `<b>Công thức Đề 2 (Bước nhảy d bất kỳ — nhớ hệ số 1/d!):</b> <span class="m-inline">${frac('1', '(2k−1)(2k+1)')} = ${frac('1', '2')}(${frac('1', '2k−1')} − ${frac('1', '2k+1')})</span>.`,
      3: `<b>Công thức Đề 3 (Tích khử hiệu bình phương):</b> <span class="m-inline">1 − ${frac('1', 'k²')} = ${frac('k − 1', 'k')} · ${frac('k + 1', 'k')}</span> ⇒ tách thành 2 chuỗi nhân gạch chéo độc lập.`,
      4: `<b>Công thức Đề 4 (Mẫu số tích 3 thừa số liên tiếp):</b> <span class="m-inline">${frac('1', 'k(k+1)(k+2)')} = ${frac('1', '2')}[${frac('1', 'k(k+1)')} − ${frac('1', '(k+1)(k+2)')}]</span>.`
    }
  };

  F[104] = {
    name: 'Vận Tốc Tương Đối & Chuyển Đổi Hệ Quy Chiếu Động Học',
    formulaHtml: `t<sub>gặp</sub> = ${frac('S₀', 'v₁ + v₂')} &nbsp;(ngược chiều) &nbsp;;&nbsp; t<sub>đuổi kịp</sub> = ${frac('S₀', '|v₁ − v₂|')} &nbsp;(cùng chiều) &nbsp;;&nbsp; S<sub>phụ</sub> = v<sub>phụ</sub> · t<sub>gặp</sub>`,
    symbolsHtml: `<code>S₀</code> là khoảng cách ban đầu giữa hai vật; <code>v₁, v₂</code> là vận tốc hai vật chính; <code>v<sub>phụ</sub></code> là tốc độ không đổi của vật thứ ba (chim/drone) bay qua lại liên tục trong suốt thời gian chuyển động.`,
    operationHtml: `<b>Bản chất phép tính (Đổi góc nhìn vĩ mô):</b> Khi một vật bay ngoằn ngoèo vô số chặng nhỏ với <b>tốc độ không đổi</b> <code>v</code>, đừng cộng từng chặng! Quãng đường luôn bằng <code>v × (Tổng thời gian bay)</code>, mà tổng thời gian bay đúng bằng thời gian hai vật chính gặp nhau. Đặc biệt trên dòng nước tốc độ <code>u</code>: vật xuôi dòng có vận tốc <code>v₁ + u</code>, vật ngược dòng có vận tốc <code>v₂ − u</code>, nên vận tốc tiếp cận <span class="m-inline">(v₁ + u) + (v₂ − u) = v₁ + v₂</span> <b>triệt tiêu hoàn toàn vận tốc dòng nước</b>!`,
    applicationsHtml: `<b>• Hàng không, Hàng hải &amp; Dẫn đường Radar:</b> Hệ thống cảnh báo va chạm trên máy bay (TCAS) tính thời gian tiếp cận trực tiếp bằng vector vận tốc tương đối bất chấp gió tầng cao.<br/><b>• Vật lý va chạm hạt &amp; Mô phỏng Game 2D/3D:</b> Engine vật lý gắn hệ quy chiếu lên một vật để biến bài toán hai vật chuyển động thành một vật đứng yên.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tổng thể hóa thời gian bay):</b> <span class="m-inline">S<sub>drone</sub> = v<sub>drone</sub> · ${frac('S₀', 'v₁ + v₂')}</span>.`,
      2: `<b>Công thức Đề 2 (Bất biến triệt tiêu dòng chảy):</b> <span class="m-inline">v<sub>xuôi</sub> + v<sub>ngược</sub> = (v₁ + u) + (v₂ − u) = v₁ + v₂</span> (không phụ thuộc <code>u</code>!).`,
      3: `<b>Công thức Đề 3 (Tàu vượt người đi cùng chiều — đổi đơn vị km/h → m/s):</b> <span class="m-inline">1  m/s = 3.6  km/h</span>; chiều dài tàu <span class="m-inline">L = (v<sub>tàu</sub> − v<sub>người</sub>) · t<sub>vượt</sub></span>.`,
      4: `<b>Công thức Đề 4 (Thang cuốn chạy ngầm):</b> Tổng số bậc lộ diện luôn cố định <span class="m-inline">N = b₁ + v<sub>thang</sub>·t₁ = b₂ + v<sub>thang</sub>·t₂</span>.`
    }
  };

  F[115] = {
    name: 'Năng Suất Công Việc Chung & Mô Hình Đàn Bò Ăn Cỏ Isaac Newton',
    formulaHtml: `G₀ + r · t = N<sub>bò</sub> · c · t &nbsp;⟹&nbsp; ${frac('G₀', 'c')} + ${frac('r', 'c')}·t = N<sub>bò</sub> · t`,
    symbolsHtml: `<code>G₀</code> là lượng cỏ có sẵn ban đầu trên đồng; <code>r</code> là tốc độ cỏ mọc thêm mỗi ngày; <code>c</code> là lượng cỏ 1 con bò ăn trong 1 ngày (chọn <code>c = 1</code> "suất cỏ/ngày" làm đơn vị chuẩn); <code>N<sub>bò</sub> · t</code> là tổng số suất bò-ngày.`,
    operationHtml: `<b>Bản chất phép tính:</b> Khác với bể nước tĩnh, đồng cỏ của Newton vừa bị ăn bớt vừa <b>tự sinh sôi đều đặn mỗi ngày</b>. Khi lấy hiệu tổng suất ăn của hai kịch bản <code>(N₁·t₁ − N₂·t₂)</code>, phần cỏ gốc <code>G₀</code> tự triệt tiêu sạch, để lộ ngay tốc độ cỏ mọc mỗi ngày <span class="m-inline">r = (N₂t₂ − N₁t₁) / (t₂ − t₁)</span>! Từ đó ta dành riêng <code>r</code> con bò "chuyên ăn phần cỏ mọc mới", số bò còn lại chỉ việc ăn hết lượng cỏ tĩnh <code>G₀</code>.`,
    applicationsHtml: `<b>• Quản trị Tài nguyên Tái tạo &amp; Sinh thái học:</b> Xác định ngưỡng khai thác bền vững (hồ cá, rừng trồng, pin mặt trời vừa nạp vừa xả): nếu số bò <code>N ≤ r</code> thì đồng cỏ không bao giờ cạn!<br/><b>• Kỹ thuật Hàng đợi Mạng máy tính (Queueing Theory):</b> Cân bằng tốc độ gói tin mới đổ vào bộ đệm (<code>r</code>) với số luồng CPU xử lý (<code>N</code>) để chống tràn bộ nhớ.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tỉ lệ nghịch thời gian – vận tốc trên cùng quãng đường):</b> <span class="m-inline">${frac('v₁', 'v₂')} = ${frac('t₂', 't₁')}</span>; hiệu thời gian kết hợp tỉ số cho ngay thời gian chuẩn.`,
      2: `<b>Công thức Đề 2 (Công thức Newton hai mốc thời gian):</b> <span class="m-inline">r = ${frac('N₂t₂ − N₁t₁', 't₂ − t₁')}</span> suất/ngày và <span class="m-inline">G₀ = (N₁ − r)·t₁</span> suất gốc.`,
      3: `<b>Công thức Đề 3 (Gặp nhau 2 lần trên đoạn AB):</b> Lần gặp 1 tổng quãng đường = <code>1·AB</code>; lần gặp 2 (sau khi chạm đích quay đầu) tổng quãng đường = <code>3·AB</code> ⇒ quãng đường mỗi xe đi gấp <b>3 lần</b> chặng 1!`,
      4: `<b>Công thức Đề 4 (Cộng từng cặp năng suất vòi nước):</b> Biết <span class="m-inline">x+y, y+z, z+x</span> ⇒ cộng cả 3 vế rồi chia đôi: <span class="m-inline">x + y + z = ${frac('1', '2')}(${frac('1', 't₁₂')} + ${frac('1', 't₂₃')} + ${frac('1', 't₃₁')})</span>.`
    }
  };

  F[106] = {
    name: 'Bất Biến Đẳng Tích (Trượt Đỉnh Song Song) & Hiệu Hai Miền Chồng Lấn',
    formulaHtml: `d ∥ AB &nbsp;⟹&nbsp; S<sub>△CAB</sub> = S<sub>△C'AB</sub> = ${frac('1', '2')} · AB · h &nbsp;;&nbsp; (A − C) = (A + M) − (C + M)`,
    symbolsHtml: `<code>d ∥ AB</code> là đường thẳng đi qua đỉnh <code>C</code> song song với đáy <code>AB</code>; <code>h</code> là khoảng cách vuông góc không đổi giữa hai đường song song; <code>M</code> là phần diện tích chung khi hai hình <code>A</code> và <code>C</code> đặt chồng lên nhau.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Trượt đỉnh đẳng tích (Phép biến dạng trượt Cavalieri):</b> Khi giữ nguyên cạnh đáy <code>AB</code> và trượt đỉnh thứ ba <code>C</code> dọc theo đường thẳng song song với <code>AB</code>, chiều cao <code>h</code> không đổi nên diện tích tam giác <b>bất biến tuyệt đối</b> (giúp khử hoàn toàn các cạnh chưa biết!).<br/>2. <b>Bù thêm phần chung <code>M</code>:</b> Hai miền rời rạc khó tính <code>A</code> và <code>C</code> khi cùng cộng thêm mảnh giao <code>M</code> sẽ ghép lại thành hai hình cơ bản (vuông, chữ nhật, tròn) đã biết sẵn diện tích!`,
    applicationsHtml: `<b>• Đồ họa Máy tính &amp; Biến đổi Affine (Shear Transform):</b> Phép trượt nghiêng ảnh 2D/3D có định thức ma trận bằng <code>1</code> nên bảo toàn 100% diện tích điểm ảnh.<br/><b>• Trắc địa &amp; Quy hoạch đất đai:</b> Chia lại ranh giới thửa đất gấp khúc thành đường thẳng mà vẫn giữ nguyên diện tích đất của hai hộ liền kề.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Đường chéo hai hình vuông kề nhau):</b> Hai đường chéo cùng góc <code>45°</code> luôn song song (<span class="m-inline">BD ∥ AC</span>) ⇒ trượt đỉnh từ hình vuông chưa biết cạnh về tâm/đỉnh hình vuông đã biết cạnh!`,
      2: `<b>Công thức Đề 2 (Bất biến hiệu hai miền chồng lấn):</b> <span class="m-inline">S<sub>không che 1</sub> − S<sub>không che 2</sub> = (S₁ − S<sub>chung</sub>) − (S₂ − S<sub>chung</sub>) = S₁ − S₂</span>.`,
      3: `<b>Công thức Đề 3 (Cộng gộp dãy răng cưa chung chiều cao):</b> <span class="m-inline">∑ ${frac('1', '2')} bᵢ · h = ${frac('1', '2')} h · (∑ bᵢ) = ${frac('1', '2')} · B · h</span>.`,
      4: `<b>Công thức Đề 4 (Tách hình chữ nhật bằng đường thẳng song song cạnh):</b> Mỗi cặp tam giác chung đáy – chung chiều cao trong hình chữ nhật luôn chiếm đúng <b>1/2</b> diện tích hình chữ nhật con.`
    }
  };

  F[114] = {
    name: 'Tỉ Số Diện Tích Chung Chiều Cao, Mô Hình Cánh Bướm & Quy Tắc Tích Chéo Tứ Giác',
    formulaHtml: `${frac('S<sub>△ABD</sub>', 'S<sub>△ADC</sub>')} = ${frac('BD', 'DC')} &nbsp;;&nbsp; S₁ · S₃ = S₂ · S₄ &nbsp;(tứ giác) &nbsp;;&nbsp; S<sub>cánh trái</sub> = S<sub>cánh phải</sub> &nbsp;(hình thang)`,
    symbolsHtml: `<code>BD, DC</code> là hai đoạn đáy nằm trên cùng một đường thẳng của hai tam giác chung đỉnh <code>A</code>; <code>S₁, S₂, S₃, S₄</code> là diện tích 4 tam giác con chia bởi hai đường chéo của một tứ giác lồi bất kỳ theo thứ tự vòng tròn.`,
    operationHtml: `<b>Bản chất phép tính (Phương pháp Diện tích Hà Nội – Ams):</b> Ở Lớp 6–7 chưa học định lý Thales hay tam giác đồng dạng, công cụ sắc bén nhất là <b>chuyển tỉ số độ dài thành tỉ số diện tích</b> (và ngược lại): hai tam giác chung đỉnh có đáy cùng nằm trên một đường thẳng thì có chung chiều cao, nên tỉ số diện tích đúng bằng tỉ số hai đáy! Áp dụng hai lần quanh giao điểm hai đường chéo tứ giác cho ngay <code>S₁/S₂ = DO/OB = S₄/S₃ ⇔ S₁·S₃ = S₂·S₄</code>!`,
    applicationsHtml: `<b>• Tọa độ Trọng tâm Barycentric trong Đồ họa 3D (GPU Ray-Tracing):</b> Card đồ họa kiểm tra tia sáng bắn trúng điểm nào trên lưới tam giác 3D và nội suy màu sắc bằng chính tỉ số diện tích 3 tam giác con đối diện!<br/><b>• Kiến trúc Kết cấu Giàn (Truss Analysis):</b> Phân bổ tải trọng lên các thanh giằng chéo trong mái vòm và cầu thép.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Cánh bướm &amp; Tỉ số đáy qua giao điểm):</b> Trong hình thang <code>AB ∥ CD</code>, <span class="m-inline">S<sub>△AOD</sub> = S<sub>△BOC</sub></span>.`,
      2: `<b>Công thức Đề 2 (Hình thang biết diện tích 2 đáy S<sub>trên</sub>, S<sub>dưới</sub>):</b> <span class="m-inline">S<sub>cánh</sub> = √(S<sub>trên</sub> · S<sub>dưới</sub>)</span> ⇒ <span class="m-inline">S<sub>thang</sub> = (√S<sub>trên</sub> + √S<sub>dưới</sub>)²</span>.`,
      3: `<b>Công thức Đề 3 (Tích chéo 4 mảnh tứ giác bất kỳ):</b> Hai mảnh đối đỉnh nhân nhau luôn bằng nhau: <span class="m-inline">S₁ × S₃ = S₂ × S₄</span>.`,
      4: `<b>Công thức Đề 4 (Định lý Routh sơ cấp — Chia 3 cạnh tỉ lệ k : 1):</b> Với tỉ số chia đều <span class="m-inline">k = 2</span> (tức điểm chia 1/3 cạnh), tam giác lõi luôn bằng <span class="m-inline">${frac('(k − 1)²', 'k² + k + 1')} · S = ${frac('1', '7')} · S</span>.`
    }
  };

  F[109] = {
    name: 'Hình Chiếu Vuông Góc 3 Hướng & Nguyên Lý Diện Tích Mặt Nhìn Thấy 3D',
    formulaHtml: `S<sub>toàn phần (không rỗng khuất)</sub> = 2 · (S<sub>Trước</sub> + S<sub>Phải</sub> + S<sub>Trên</sub>) + S<sub>hốc khuất trong</sub>`,
    symbolsHtml: `<code>S<sub>Trước</sub>, S<sub>Phải</sub>, S<sub>Trên</sub></code> là diện tích bóng chiếu vuông góc của khối 3D lên 3 mặt phẳng tọa độ (Chính diện, Cạnh phải, Mặt bằng từ trên nhìn xuống).`,
    operationHtml: `<b>Bản chất phép tính:</b> Thay vì đếm thủ công từng mặt vuông nhỏ dễ nhầm lẫn trên khối bậc thang 3D, hãy chiếu ánh sáng vuông góc từ 6 hướng (Trước–Sau, Trái–Phải, Trên–Dưới). Nếu khối không có đường hầm hay giếng lõm bị che khuất, số mặt hướng ra phía Trước luôn bằng đúng số mặt hướng ra phía Sau và bằng <code>S<sub>Trước</sub></code>! Đặc biệt, khoét 1 khối lập phương con ở <b>đỉnh góc</b> làm mất 3 mặt cũ nhưng lộ đúng 3 mặt mới ⇒ <b>diện tích toàn phần không đổi</b>!`,
    applicationsHtml: `<b>• Thiết kế Cơ khí CAD/CAM &amp; Bản vẽ Kỹ thuật Xây dựng:</b> Mọi chi tiết máy và tòa nhà đều được biểu diễn chuẩn quốc tế ISO bằng 3 hình chiếu vuông góc.<br/><b>• Chụp cắt lớp Y học (CT Scan) &amp; Khối Voxel trong Minecraft:</b> Tái tạo mô hình 3D nội tạng hoặc thế giới khối vuông từ các lát chiếu 2D và khử mặt ẩn (Back-face Culling) để tăng tốc dựng hình.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tháp bậc thang không lõm):</b> <span class="m-inline">S<sub>TP</sub> = 2 · (S<sub>Trước</sub> + S<sub>Phải</sub> + S<sub>Trên</sub>)</span>; trong đó <span class="m-inline">S<sub>Trước</sub> = ∑ max<sub>cột</sub></span>, <span class="m-inline">S<sub>Phải</sub> = ∑ max<sub>hàng</sub></span>.`,
      2: `<b>Công thức Đề 2 (Độ biến thiên diện tích khi khoét 1 ô con):</b> Khoét ở <b>Góc</b>: <code>ΔS = 0</code>; khoét ở <b>Cạnh</b>: <code>ΔS = +2</code>; khoét ở <b>Tâm mặt</b>: <code>ΔS = +4</code>.`,
      3: `<b>Công thức Đề 3 (Cực trị thể tích từ 2 hình chiếu):</b> Cực đại <span class="m-inline">V<sub>max</sub> = ∑<sub>i,j</sub> min(Rᵢ, Cⱼ)</span>; cực tiểu đạt khi ghép cặp chung các cột cao nhất có cùng độ cao.`,
      4: `<b>Công thức Đề 4 (Khoan xuyên tâm theo 3 trục — Bao hàm Loại trừ 3D):</b> <span class="m-inline">V<sub>còn</sub> = V<sub>gốc</sub> − (Vₓ + Vᵧ + V<sub>z</sub> − Giao đôi + Giao ba)</span>.`
    }
  };

  F[110] = {
    name: 'Trải Phẳng Lưới Khai Triển Lập Phương (11 Hexomino) & Bất Biến Xúc Xắc Chuẩn',
    formulaHtml: `Mặt đối diện trên lưới: Cách nhau 1 ô thẳng hàng hoặc đầu–cuối chữ Z &nbsp;;&nbsp; a + a<sub>đối</sub> = 7`,
    symbolsHtml: `Khối lập phương có <code>6</code> mặt, <code>12</code> cạnh, <code>8</code> đỉnh; trên xúc xắc chuẩn quốc tế, tổng số chấm của hai mặt đối diện bất kỳ luôn bằng <code>7</code> (các cặp <code>(1,6), (2,5), (3,4)</code>).`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi cắt dọc 7 cạnh của khối lập phương để trải phẳng ra mặt bàn, ta thu được đúng <b>11 hình khai triển (nets) hợp lệ</b> (không bao giờ chứa cụm 4 ô tạo thành hình vuông <code>2×2</code> hay dải 5 ô thẳng hàng). Để tìm mặt đối diện trên lưới 2D mà không cần gấp thật trong đầu: (1) Hai ô nằm cùng hàng/cột cách nhau đúng 1 ô luôn đối diện nhau; (2) Hai đầu mút của một đường gấp khúc chữ <b>Z</b> (bước 1 ô, rẽ vuông góc 1 ô, rẽ tiếp 1 ô) luôn đối diện nhau!`,
    applicationsHtml: `<b>• Công nghiệp Bao bì &amp; Thiết kế Dập Khuôn Carton:</b> Tối ưu hóa hình trải phẳng vỏ hộp từ tấm bìa phẳng sao cho tốn ít vật liệu nhất và gấp tự động trên dây chuyền robot.<br/><b>• Đồ họa 3D UV-Mapping &amp; Gấp tấm Pin Mặt trời Vệ tinh (Origami Vũ trụ):</b> Ánh xạ bề mặt vật thể 3D về ảnh phẳng 2D không chồng lấn.`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Nhận diện mặt đối diện trên lưới chữ Z):</b> Giữ cố định 1 ô làm Đáy, gập các ô kề dựng vuông góc thành 4 vách Đông–Tây–Nam–Bắc để tìm ô Nắp.`,
      2: `<b>Quy tắc Đề 2 (Theo dõi xúc xắc lăn trên lưới):</b> Chỉ cần lưu bộ 3 trạng thái <span class="m-inline">(Đỉnh, Trước, Phải)</span>; mặt Đáy luôn tự suy ra từ <span class="m-inline">7 − Đỉnh</span>!`,
      3: `<b>Quy tắc Đề 3 (3 mặt cùng gặp nhau tại 1 đỉnh):</b> Ba mặt chung đỉnh khi và chỉ khi trong 3 mặt đó <b>không chứa bất kỳ cặp mặt đối diện nào</b>!`,
      4: `<b>Quy tắc Đề 4 (Kiểm định lưới khai triển hợp lệ):</b> Không có hai ô nào sau khi gấp rơi trùng vào cùng một mặt trong 6 mặt <code>{Đáy, Nắp, Đông, Tây, Nam, Bắc}</code>.`
    }
  };

  F[103] = {
    name: 'Nguyên Lý Bao Hàm – Loại Trừ (Principle of Inclusion–Exclusion — PIE)',
    formulaHtml: `|A ∪ B| = |A| + |B| − |A ∩ B| &nbsp;;&nbsp; |A ∩ B|<sub>min</sub> = max(0,&nbsp; |A| + |B| − |Ω|)`,
    symbolsHtml: `<code>|Ω|</code> là tổng số phần tử toàn tập; <code>A ∪ B</code> là hợp (thuộc ít nhất 1 tập); <code>A ∩ B</code> là giao (thuộc đồng thời cả 2 tập); với 3 tập hợp: <span class="m-inline">|A ∪ B ∪ C| = (|A|+|B|+|C|) − (|A∩B|+|B∩C|+|C∩A|) + |A∩B∩C|</span>.`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi cộng trực tiếp <code>|A| + |B|</code>, những phần tử nằm trong vùng giao <code>A ∩ B</code> được đếm tới <b>2 lần</b>, nên phải trừ bớt <code>1</code> lần <code>|A ∩ B|</code> để mỗi phần tử trong hợp đúng được tính 1 lần. Đối với bài toán tìm <b>giao nhỏ nhất</b> của <code>k</code> tập hợp trong không gian <code>|Ω|</code>, cách ngắn nhất là chuyển sang đếm <b>phần bù</b> (số phần tử bị trượt ít nhất 1 điều kiện không thể vượt quá tổng các phần bù cộng lại)!`,
    applicationsHtml: `<b>• Cơ sở dữ liệu SQL &amp; Máy tìm kiếm Google:</b> Ước lượng nhanh số kết quả truy vấn kết hợp nhiều từ khóa (<code>JOIN / UNION / INTERSECT</code>) để chọn chiến lược tìm kiếm tối ưu.<br/><b>• Thống kê Dịch tễ học &amp; Kiểm định Chất lượng:</b> Tính tỉ lệ sản phẩm đạt đồng thời nhiều tiêu chuẩn kỹ thuật từ báo cáo kiểm tra từng hạng mục riêng lẻ.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Biểu đồ Venn 2 tập có phần tử ngoài):</b> <span class="m-inline">|Ω| − |Ngoài| = |A ∪ B| = |A| + |B| − |A ∩ B|</span>.`,
      2: `<b>Công thức Đề 2 (Cận dưới giao k tập hợp bằng Phần bù):</b> <span class="m-inline">|A₁ ∩ ··· ∩ Aₖ|<sub>min</sub> = max(0,&nbsp; |Ω| − ∑ (|Ω| − |Aᵢ|))</span>.`,
      3: `<b>Công thức Đề 3 (Giao tối thiểu theo tỉ lệ phần trăm):</b> <span class="m-inline">p(A ∩ B)<sub>min</sub> = max(0%,&nbsp; p(A) + p(B) − 100%)</span>.`,
      4: `<b>Công thức Đề 4 (PIE đầy đủ cho 3 tập hợp):</b> Cộng các tập đơn, trừ các giao đôi, rồi <b>cộng trả lại giao ba</b> (vì phần tử thuộc cả 3 tập đã bị cộng 3 lần rồi trừ 3 lần về 0!).`
    }
  };

  F[108] = {
    name: 'Phân Tích Trường Hợp Có Thứ Tự (Casework) & Truy Hồi Tổ Hợp Cơ Sở',
    formulaHtml: `1 + 3 + 5 + ··· + (2k − 1) = k² &nbsp;;&nbsp; F(n) = F(n − 1) + F(n − 2)`,
    symbolsHtml: `<code>k</code> là số lượng số hạng lẻ liên tiếp; trong truy hồi xếp chồng chiều cao <code>n</code>, <code>F(n)</code> là số cấu hình hợp lệ đạt tổng chiều cao <code>n</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Chia trường hợp rời nhau &amp; vét cạn (Exhaustive Disjoint Casework):</b> Chọn một đại lượng chốt (ví dụ số lượng đồng xu loại dày hơn, hoặc số lượng số hạng <code>k</code>), sắp xếp theo thứ tự tăng dần để không bao giờ đếm sót hay đếm trùng.<br/>2. <b>Truy hồi theo bước cuối cùng:</b> Khi có ràng buộc "cấm hai vật cùng loại đứng kề nhau", ta phân loại cấu hình độ dài <code>n</code> theo đúng viên gạch đặt ở vị trí cuối cùng để dẫn về các bài toán con nhỏ hơn <code>n − 1, n − 2, ...</code>!`,
    applicationsHtml: `<b>• Thiết kế Mã vạch (Barcode) &amp; Lưu trữ Đĩa từ (RLL Coding):</b> Ổ cứng và đĩa quang dùng mã cấm các bit cùng dấu đứng quá sát nhau để đầu đọc laser không bị trượt nhịp xung nhịp.<br/><b>• Kiểm thử Phần mềm Tổ hợp:</b> Phân hoạch không gian đầu vào thành các lớp tương đương rời nhau để kiểm tra 100% nhánh logic.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Hoán vị có lặp hai loại phần tử a xu Vàng d₁, b xu Bạc d₂):</b> Với mỗi nghiệm nguyên không âm <span class="m-inline">d₁·a + d₂·b = H</span>, số cách xếp thứ tự là <span class="m-inline">${binom('a + b', 'a')}</span>.`,
      2: `<b>Công thức Đề 2 (Tổng k số lẻ liên tiếp = Hiệu hai bình phương):</b> Trung bình cộng của <code>k</code> số lẻ cách đều bằng <span class="m-inline">S / k</span> (phải cùng tính chẵn lẻ với <code>k</code>!).`,
      3: `<b>Công thức Đề 3 (Phân hoạch thành các cặp xung đột độc lập):</b> Ghép các phần tử cấm đi cùng nhau thành <code>m</code> cặp rời nhau; nếu mỗi cặp chọn đúng 1 phần tử thì có <span class="m-inline">2ᵐ</span> cách.`,
      4: `<b>Công thức Đề 4 (Truy hồi có cấm hai phần tử B kề nhau):</b> Nếu kết thúc bằng <code>A</code> (dày <code>d₁</code>) còn tự do <span class="m-inline">F(n − d₁)</span>; nếu kết thúc bằng <code>B</code> (dày <code>d₂</code>) buộc ngay trước nó là <code>A</code> nên còn <span class="m-inline">F(n − d₂ − d₁)</span>!`
    }
  };

  F[113] = {
    name: 'Bất Biến Số Phần Tử, Tính Chẵn Lẻ & Tô Màu Bàn Cờ (Trường Phái Vòng Tròn Nga)',
    formulaHtml: `I(S<sub>sau</sub>) = I(S<sub>trước</sub>) &nbsp;(Bất biến tuyệt đối) &nbsp;;&nbsp; I(S<sub>sau</sub>) ≡ I(S<sub>trước</sub>) &nbsp;(mod 2)`,
    symbolsHtml: `<code>I(S)</code> là đại lượng đặc trưng của trạng thái <code>S</code> (như tổng các số, hiệu số mảnh trừ số nhát bẻ, hay màu sắc ô bàn cờ <code>(r + c) mod 2</code>).`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi một quá trình gồm hàng trăm bước phức tạp hỏi "cần bao nhiêu bước" hoặc "có thể đạt trạng thái đích hay không", đừng thử mò từng đường! Hãy tìm một <b>đại lượng bất biến</b> <code>I</code>: nếu mỗi bước luôn làm số mảnh tăng đúng <code>+1</code> (từ <code>1</code> mảnh lên <code>M</code> mảnh) thì mọi cách bẻ đều tốn đúng <code>M − 1</code> bước; còn nếu mỗi bước giữ nguyên tính chẵn lẻ (hoặc luôn đổi màu Đen ↔ Trắng) mà trạng thái đích vi phạm điều kiện đó, ta kết luận <b>Bất khả thi</b> trong một dòng!`,
    applicationsHtml: `<b>• Kiểm định An toàn Phần mềm &amp; Giao dịch Blockchain (Loop Invariants):</b> Chứng minh tổng số dư tài khoản trước và sau mọi giao dịch chuyển tiền luôn bảo toàn.<br/><b>• Phát hiện lỗi truyền tin (Parity Bit):</b> Gắn 1 bit bất biến chẵn lẻ vào mỗi byte dữ liệu trong RAM ECC và mạng máy tính.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Bất biến số thành phần liên thông khi bẻ sô-cô-la m × n):</b> Mỗi nhát bẻ 1 mảnh làm tổng số mảnh tăng đúng <code>+1</code> ⇒ số nhát bẻ luôn cố định bằng <span class="m-inline">m·n − 1</span>!`,
      2: `<b>Công thức Đề 2 (Bất biến chẵn lẻ khi lật đúng k chiếc cốc mỗi lượt):</b> Lật <code>k</code> cốc (gồm <code>i</code> cốc đang ngửa và <code>k − i</code> cốc đang úp) làm số cốc ngửa thay đổi một lượng <span class="m-inline">(k − i) − i = k − 2i</span>; khi <code>k</code> chẵn thì tính chẵn lẻ của số cốc ngửa luôn bất biến!`,
      3: `<b>Công thức Đề 3 (Bất biến chẵn lẻ tổng đại số ±1 ± 2 ± ··· ± n):</b> Thay dấu <code>+</code> bằng <code>−</code> trước số <code>x</code> làm tổng giảm <span class="m-inline">2x</span> (luôn chẵn) ⇒ tính chẵn lẻ của tổng luôn trùng với tính chẵn lẻ của <span class="m-inline">S = n(n + 1)/2</span>!`,
      4: `<b>Công thức Đề 4 (Quân Mã luôn đổi màu ô sau mỗi nước nhảy):</b> Nước đi chữ L <code>(±1, ±2)</code> đổi tổng tọa độ một lượng lẻ <code>±1</code> hoặc <code>±3</code> ⇒ <span class="m-inline">Trắng → Đen → Trắng → ···</span> nghiêm ngặt!`
    }
  };

  F[111] = {
    name: 'Cây Quyết Định Thông Tin: Cân Tam Phân 3ᵏ & Tìm Kiếm Nhị Phân 2ᵏ',
    formulaHtml: `N<sub>cân 2 đĩa (biết chiều nặng/nhẹ)</sub> ≤ 3ᵏ &nbsp;;&nbsp; N<sub>hỏi Đúng/Sai</sub> ≤ 2ᵏ &nbsp;;&nbsp; N<sub>12 xu chưa biết nặng/nhẹ</sub> ≤ ${frac('3ᵏ − 3', '2')}`,
    symbolsHtml: `<code>k</code> là số lần cân hoặc số câu hỏi kiểm tra tối đa; <code>3ᵏ</code> là số nhánh kết quả của cân đĩa thăng bằng (Trái nặng / Cân bằng / Phải nặng); <code>2ᵏ</code> là số nhánh của câu hỏi nhị phân (Có / Không).`,
    operationHtml: `<b>Bản chất phép tính (Lý thuyết Thông tin Shannon):</b> Một phép thử có <code>b</code> kết quả khả dĩ ở mỗi lượt thì sau <code>k</code> lượt chỉ có thể phân biệt tối đa <span class="m-inline">bᵏ</span> kịch bản khác nhau! Muốn đạt tối ưu trong trường hợp xấu nhất (Minimax), ở mỗi lượt ta phải chia tập ứng viên còn lại thành các nhánh có kích thước <b>gần bằng nhau nhất có thể</b> (chia 3 phần <code>⌈N/3⌉</code> cho cân hai đĩa; chia đôi <code>⌈N/2⌉</code> cho tìm kiếm nhị phân) để nhánh lớn nhất luôn nằm gọn trong sức chứa <span class="m-inline">b<sup>k−1</sup></span> của các lượt còn lại.`,
    applicationsHtml: `<b>• Tìm kiếm Nhị phân (Binary Search) &amp; ` + '`git bisect`' + `:</b> Tra cứu 1 tên trong danh bạ 1 tỷ người chỉ mất tối đa <code>⌈log₂(10⁹)⌉ = 30</code> phép so sánh; kỹ sư phần mềm dùng ` + '`git bisect`' + ` tìm chính xác bản commit gây lỗi trong 1000 phiên bản chỉ sau 10 lần chạy thử.<br/><b>• Dò điểm đứt cáp quang biển (OTDR) &amp; Xét nghiệm gộp Y tế:</b> Khoanh vùng sự cố trên tuyến cáp hàng nghìn km với số lần đo ít nhất.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Số lần cân tối thiểu tìm 1 xu giả đã biết nặng hơn):</b> <span class="m-inline">k<sub>min</sub> = ⌈log₃(N)⌉</span> (tức số <code>k</code> nhỏ nhất sao cho <span class="m-inline">3ᵏ ≥ N</span>).`,
      2: `<b>Công thức Đề 2 (Số viên đặt lên mỗi đĩa ở lượt đầu trong k lượt cân):</b> Nhánh còn lại sau lượt 1 không được vượt quá <span class="m-inline">3<sup>k−1</sup></span> ⇒ mỗi nhánh trong 3 nhánh <code>(x, x, N − 2x)</code> đều phải <span class="m-inline">≤ 3<sup>k−1</sup></span>!`,
      3: `<b>Công thức Đề 3 (Tìm kiếm nhị phân chia đôi đoạn dài L):</b> Số phép thử tối thiểu để thu hẹp về độ chính xác <code>1</code> đơn vị là <span class="m-inline">⌈log₂(L)⌉</span> (nhỏ nhất thỏa <span class="m-inline">2ᵏ ≥ L</span>).`,
      4: `<b>Công thức Đề 4 (Xu giả chưa biết nặng hay nhẹ hơn):</b> Có <span class="m-inline">2N</span> kịch bản cần phân biệt; với <code>k = 3</code> lần cân (<code>3³ = 27</code> nhánh, trừ 3 nhánh đồng nhất) giải được tối đa <span class="m-inline">N = (3³ − 3)/2 = 12</span> đồng xu!`
    }
  };

  F[116] = {
    name: 'Đại Số Boole, Định Luật De Morgan & Phép Toán Thao Tác Bit (Bitwise Logic)',
    formulaHtml: `<span class="m-bar">A · B</span> = <span class="m-bar">A</span> + <span class="m-bar">B</span> &nbsp;;&nbsp; <span class="m-bar">A + B</span> = <span class="m-bar">A</span> · <span class="m-bar">B</span> &nbsp;;&nbsp; (X  AND  M) + (X  OR  M) = X + M`,
    symbolsHtml: `<code>AND (·, ∧)</code> = 1 khi cả hai bit bằng 1; <code>OR (+, ∨)</code> = 1 khi có ít nhất một bit bằng 1; <code>XOR (⊕)</code> = 1 khi hai bit <b>khác nhau</b>; <code>NOT (¬, gạch ngang)</code> đảo <code>0 ↔ 1</code>; <code>LSHIFT-k / RSHIFT-k</code> dịch bit trái/phải và điền <code>0</code>; <code>LCIRC-k</code> xoay vòng bit.`,
    operationHtml: `<b>Bản chất phép tính:</b> Mọi phép toán bitwise làm việc <b>độc lập trên từng cột vị trí bit</b> mà không có nhớ sang cột bên cạnh! Đặc biệt:<br/>• <b>Định luật De Morgan:</b> Phủ định của một tích (NAND) bằng tổng các phủ định; phủ định của một tổng (NOR) bằng tích các phủ định.<br/>• <b>Bảo toàn tổng bit 1:</b> Tại mỗi cột bit, cặp <code>(xᵢ AND mᵢ, xᵢ OR mᵢ)</code> chỉ là phép sắp xếp lại thứ tự nhỏ–lớn của cặp <code>(xᵢ, mᵢ)</code>, nên tổng hai kết quả <code>(X AND M) + (X OR M)</code> luôn bằng chính xác <code>X + M</code>!`,
    applicationsHtml: `<b>• Thiết kế Bộ xử lý Trung tâm (CPU ALU) &amp; Card Đồ họa:</b> Hàng tỷ bóng bán dẫn silicon trong chip máy tính chỉ thực hiện các cổng NAND/NOR/XOR cơ bản để cộng, nhân và dựng hình 3D.<br/><b>• Mật mã dòng (Stream Cipher), Địa chỉ Mạng IP Subnet Mask &amp; Nén ảnh:</b> Dùng mặt nạ <code>IP AND Mask</code> để định tuyến Internet toàn cầu và dùng <code>Data ⊕ Key ⊕ Key = Data</code> để mã hóa đối xứng.`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Tính biểu thức cổng logic &amp; XOR):</b> <span class="m-inline">A ⊕ B = 1 ⇔ A ≠ B</span>; ưu tiên thực hiện trong ngoặc → <code>NOT</code> → <code>AND</code> → <code>XOR</code> → <code>OR</code>.`,
      2: `<b>Quy tắc Đề 2 (Đếm nghiệm mạch Boole n biến bằng Phần bù De Morgan):</b> Trong <span class="m-inline">2ⁿ</span> bộ đầu vào, nếu điều kiện làm mạch tắt dễ đếm hơn thì <span class="m-inline">Số bộ làm Sáng = 2ⁿ − Số bộ làm Tắt</span>.`,
      3: `<b>Quy tắc Đề 3 (ACSL Bit-String Flicking):</b> <code>LSHIFT-k</code> xóa <code>k</code> bit trái, bù <code>k</code> số 0 bên phải; <code>RCIRC-k</code> cắt <code>k</code> bit cuối đưa nguyên vẹn lên đầu xâu.`,
      4: `<b>Đẳng thức Vàng Đề 4 (Khôi phục số ẩn từ AND và OR):</b> <span class="m-inline">X + M = (X  AND  M) + (X  OR  M)</span> và <span class="m-inline">X  XOR  M = (X  OR  M) − (X  AND  M)</span>.`
    }
  };

  // ==========================================================================
  // KHỐI LỚP 7 — 16 CHUYÊN ĐỀ (201 .. 216)
  // ==========================================================================

  F[203] = {
    name: 'Trung Bình Trọng Số, Quy Tắc Đòn Bẩy Archimedes & Trung Bình Điều Hòa Vận Tốc',
    formulaHtml: `c<sub>TB</sub> = ${frac('m₁c₁ + m₂c₂', 'm₁ + m₂')} &nbsp;⟺&nbsp; ${frac('m₁', 'm₂')} = ${frac('|c₂ − c<sub>TB</sub>|', '|c<sub>TB</sub> − c₁|')} &nbsp;;&nbsp; v<sub>TB (đi–về cùng quãng đường)</sub> = ${frac('2v₁v₂', 'v₁ + v₂')}`,
    symbolsHtml: `<code>m₁, m₂</code> là khối lượng/thể tích (hoặc số phần tử) của hai nhóm; <code>c₁, c₂</code> là nồng độ (hoặc điểm trung bình) riêng của từng nhóm; <code>c<sub>TB</sub></code> là giá trị trung bình sau khi gộp chung.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Đòn bẩy pha trộn:</b> Lượng chất thừa của bên giàu <code>m₂(c₂ − c<sub>TB</sub>)</code> phải bù khít cho lượng chất thiếu của bên nghèo <code>m₁(c<sub>TB</sub> − c₁)</code>. Do đó tỉ số khối lượng <b>tỉ lệ nghịch</b> với khoảng cách tới điểm cân bằng <code>c<sub>TB</sub></code> (giống hệt bập bênh cơ học!).<br/>2. <b>Bẫy vận tốc trung bình:</b> Khi đi và về trên <b>cùng quãng đường</b> (chứ không phải cùng thời gian!), trọng số thời gian ở chặng đi chậm lớn hơn chặng đi nhanh, dẫn tới <b>trung bình điều hòa</b> <span class="m-inline">2v₁v₂/(v₁+v₂)</span> luôn nhỏ hơn trung bình cộng!`,
    applicationsHtml: `<b>• Dược học, Hóa công nghiệp &amp; Luyện kim:</b> Phối trộn chính xác nồng độ dung dịch truyền y tế, hợp kim và xăng sinh học.<br/><b>• Kinh tế học Tài chính &amp; Chỉ số Hiệu năng CPU (SPEC):</b> Dùng trung bình điều hòa để tính tốc độ xử lý trung bình (MIPS/FPS) và định giá trung bình chi phí đầu tư (DCA).`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Sơ đồ đường chéo / Đòn bẩy nồng độ):</b> <span class="m-inline">m₁ · (c<sub>TB</sub> − c₁) = m₂ · (c₂ − c<sub>TB</sub>)</span>; luôn kiểm tra chất không bay hơi (lượng muối/nước nguyên chất bất biến).`,
      2: `<b>Công thức Đề 2 (Trung bình điều hòa vận tốc khứ hồi):</b> <span class="m-inline">v<sub>TB</sub> = ${frac('Tổng quãng đường', 'Tổng thời gian')} = ${frac('2S', 'S/v₁ + S/v₂')} = ${frac('2v₁v₂', 'v₁ + v₂')}</span>.`,
      3: `<b>Công thức Đề 3 (Đòn bẩy điểm trung bình hai lớp/nhóm):</b> <span class="m-inline">${frac('N₁', 'N₂')} = ${frac('|Đ₂ − Đ<sub>chung</sub>|', '|Đ<sub>chung</sub> − Đ₁|')}</span>.`,
      4: `<b>Công thức Đề 4 (Múc bớt r lít từ bình V lít rồi rót bù dung dịch c<sub>bù</sub> lặp k lần):</b> Chênh lệch nồng độ so với bình bù giảm theo thừa số <code>(1 − r/V)</code> mỗi lượt: <span class="m-inline">cₖ = c<sub>bù</sub> + (c₀ − c<sub>bù</sub>)·(1 − ${frac('r', 'V')})ᵏ</span>!`
    }
  };

  F[208] = {
    name: 'Tổng Cấp Số Nhân Thu Gọn & Phép Tự Đồng Dạng Đệ Quy (Self-Similarity)',
    formulaHtml: `S = q + q² + ··· + qⁿ &nbsp;⟹&nbsp; (1 − q)S = q(1 − qⁿ) &nbsp;;&nbsp; S<sub>∞</sub> = ${frac('a₁', '1 − q')} &nbsp;(|q| &lt; 1)`,
    symbolsHtml: `<code>a₁</code> là số hạng đầu tiên; <code>q</code> là công bội (tỉ số không đổi giữa số hạng sau và số hạng ngay trước); khi quá trình lặp vô hạn với <code>0 &lt; q &lt; 1</code>, phần dư <span class="m-inline">qⁿ → 0</span>.`,
    operationHtml: `<b>Bản chất phép tính (Nhân công bội q rồi trừ lệch dòng — hoặc Tự đồng dạng):</b> Khi gặp một chuỗi hình học/xác suất lặp lại chính cấu trúc của nó ở quy mô thu nhỏ theo tỉ lệ <code>q</code>, gọi toàn bộ đại lượng cần tìm là <code>S</code>. Tách bước đầu tiên <code>a₁</code> ra ngoài thì toàn bộ phần đuôi còn lại chính là một bản sao thu nhỏ <code>q · S</code>! Từ phương trình bậc nhất sơ cấp <b><code>S = a₁ + q · S</code></b>, học sinh Lớp 7 giải ra ngay <span class="m-inline">S = a₁ / (1 − q)</span> mà không cần giới hạn giải tích phức tạp!`,
    applicationsHtml: `<b>• Đồ họa Fractal, Ăng-ten Viễn thông &amp; Lãi kép Ngân hàng:</b> Thiết kế ăng-ten tự đồng dạng đa băng tần trong điện thoại di động và định giá trái phiếu/niên kim tài chính.<br/><b>• Phân tích Độ phức tạp Thuật toán Chia để trị (Master Theorem):</b> Tính tổng chi phí cây đệ quy <code>N + N/2 + N/4 + ··· = 2N</code> trong thuật toán dựng Heap và xử lý ảnh mipmap.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Chia phần còn lại theo tỉ lệ cố định):</b> Chia mặt phẳng/tảng bánh thành <code>m</code> phần bằng nhau, giữ <code>a</code> phần, đem 1 phần chia lặp lại y hệt ⇒ tỉ lệ nhận được là <span class="m-inline">${frac('a', 'm − 1')}</span>!`,
      2: `<b>Công thức Đề 2 (Chuỗi hình lồng nhau đồng dạng tỉ số k):</b> Tỉ số diện tích giữa tầng sau và tầng trước là <span class="m-inline">q = k²</span> ⇒ <span class="m-inline">S<sub>tổng</sub> = ${frac('S₁', '1 − k²')}</span>.`,
      3: `<b>Công thức Đề 3 (Tổng quãng đường giảm theo cấp số nhân hữu hạn/vô hạn):</b> Nhân cả tổng với công bội <code>q</code> rồi lấy <code>S − qS</code> để khử toàn bộ các số hạng ở giữa.`,
      4: `<b>Công thức Đề 4 (Xác suất trò chơi luân phiên lặp chu kỳ):</b> Nếu người đầu thắng ngay ở lượt đầu với xác suất <code>p₀</code>, và cả vòng trượt về trạng thái y hệt ban đầu với xác suất <code>q</code>, thì <span class="m-inline">P = p₀ + q·P ⇔ P = ${frac('p₀', '1 − q')}</span>!`
    }
  };

  F[215] = {
    name: 'Tổng Cấp Số Cộng Gauss, Tháp Số Lẻ Lập Phương & Nhân Phân Phối Bảng 2 Chiều',
    formulaHtml: `1 + 2 + ··· + n = ${frac('n(n + 1)', '2')} &nbsp;;&nbsp; ∑<sub>i=1..n</sub> ∑<sub>j=1..m</sub> (i · j) = (∑<sub>i=1..n</sub> i)(∑<sub>j=1..m</sub> j)`,
    symbolsHtml: `<code>n</code> là số số hạng hoặc số tầng của tháp quy luật; trong cấp số cộng bất kỳ có số đầu <code>u₁</code>, số cuối <code>uₙ</code> và <code>n</code> số hạng thì <span class="m-inline">S = n(u₁ + uₙ)/2</span>.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Ghép cặp đầu–cuối của Gauss:</b> Viết dãy số xuôi rồi viết ngược lại ngay bên dưới, mỗi cột dọc đều có tổng không đổi bằng <code>(Số đầu + Số cuối)</code>.<br/>2. <b>Tách nhân tử trên lưới 2 chiều:</b> Tổng của mọi ô <code>i × j</code> trong bảng cửu chương không cần cộng từng dòng — đặt thừa số chung theo từng hàng rồi đặt tiếp theo cột giúp gom toàn bộ bảng <code>n × n</code> thành bình phương của một tổng đơn <span class="m-inline">[n(n+1)/2]²</span>!`,
    applicationsHtml: `<b>• Đánh giá Tốc độ Thuật toán Hai vòng lặp lồng nhau:</b> Chứng minh các thuật toán sắp xếp cơ bản (Bubble/Insertion Sort) thực hiện đúng <span class="m-inline">n(n−1)/2</span> phép so sánh.<br/><b>• Kiến trúc Mạng Tổ ong Hexagonal (Trạm phát sóng 5G &amp; Kho vận Robot):</b> Tính chính xác số lượng trạm/ô chứa mở rộng theo từng vành đai lục giác đồng tâm <span class="m-inline">1 + 6(1 + 2 + ··· + k)</span>.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Số ô tổ ong lục giác sau k vành đai quanh tâm):</b> Vành thứ <code>i</code> có <code>6i</code> ô ⇒ tổng cộng <span class="m-inline">Hₖ = 1 + 6 · ${frac('k(k + 1)', '2')} = 3k² + 3k + 1</span>.`,
      2: `<b>Công thức Đề 2 (Định lý Nicomachus — Hàng thứ n của tháp số lẻ):</b> Hàng thứ <code>n</code> gồm <code>n</code> số lẻ liên tiếp có trung bình cộng đúng bằng <code>n²</code> ⇒ tổng hàng thứ <code>n</code> là <span class="m-inline">n × n² = n³</span>!`,
      3: `<b>Công thức Đề 3 (Tổng toàn bộ bảng nhân n × n):</b> <span class="m-inline">∑<sub>1≤i,j≤n</sub> i·j = (1 + 2 + ··· + n)² = [${frac('n(n + 1)', '2')}]²</span>.`,
      4: `<b>Công thức Đề 4 (Đếm đoạn thẳng/que diêm dựng tháp tam giác đều n tầng):</b> Chia đều theo <b>3 phương song song</b> của cạnh tam giác: mỗi phương có <span class="m-inline">1 + 2 + ··· + n</span> đoạn ⇒ tổng cộng <span class="m-inline">3 · ${frac('n(n + 1)', '2')}</span> que diêm!`
    }
  };

  F[207] = {
    name: 'Phân Rã – Bù Trừ Diện Tích Hình Học & Tỉ Lệ Bình Phương Đồng Dạng',
    formulaHtml: `S<sub>hình đồng dạng tỉ số k</sub> = k² · S<sub>gốc</sub> &nbsp;;&nbsp; S<sub>quạt góc α°</sub> = ${frac('α°', '360°')} · πR² &nbsp;;&nbsp; |A ∪ B ∪ C| = ∑Sᵢ − ∑S<sub>giao đôi</sub> + S<sub>giao ba</sub>`,
    symbolsHtml: `<code>k</code> là tỉ số đồng dạng độ dài giữa hai hình; <code>R</code> là bán kính đường tròn; <code>α°</code> là số đo góc ở tâm của hình quạt tròn.`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi một miền hình học có biên cong hoặc bị cắt chéo phức tạp:<br/>1. <b>Cắt–ghép bảo toàn diện tích (Cut &amp; Paste / Rotation Invariance):</b> Phép quay hoặc tịnh tiến bảo toàn nguyên vẹn diện tích; phần diện tích quét thêm thường khớp khít với phần hụt đi.<br/>2. <b>Tỉ lệ bậc hai của diện tích:</b> Khi mọi kích thước dài tăng gấp <code>k</code> lần thì diện tích luôn tăng gấp <b><code>k²</code> lần</b> (ví dụ tam giác vuông cân có cạnh huyền gấp đôi hai hình nhỏ thì diện tích bằng tổng hoặc tỉ lệ chính xác theo bình phương cạnh!).`,
    applicationsHtml: `<b>• Đồ họa Vector SVG/PDF &amp; Cắt Laser CNC:</b> Phép toán Boole trên đa giác (Union, Intersection, Difference) để tính diện tích vật liệu kim loại hoặc kính màu cần cắt.<br/><b>• Quang học, Tưới tiêu Nông nghiệp Pivot &amp; Radar Quét Quạt:</b> Tính diện tích vùng phủ sóng theo góc quét <code>α°</code> và bán kính vành khuyên <span class="m-inline">π(R₂² − R₁²)</span>.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Hai tam giác vuông cân chồng nhau):</b> Tam giác vuông cân có cạnh đáy (cạnh huyền) bằng <code>c</code> luôn có chiều cao <span class="m-inline">c/2</span> và diện tích <span class="m-inline">S = ${frac('c²', '4')}</span>!`,
      2: `<b>Công thức Đề 2 (Diện tích hình vành khuyên quạt góc α°):</b> <span class="m-inline">S = ${frac('α°', '360°')} · π(R<sub>ngoài</sub>² − R<sub>trong</sub>²)</span>.`,
      3: `<b>Công thức Đề 3 (Phép quay quanh tâm đối xứng):</b> Hình ảnh sau khi quay bảo toàn diện tích gốc; miền hợp <span class="m-inline">S(H ∪ H') = 2·S(H) − S(H ∩ H')</span>.`,
      4: `<b>Công thức Đề 4 (Bao hàm – Loại trừ cho Diện tích n tấm thảm):</b> <span class="m-inline">S<sub>phủ sàn</sub> = (S₁ + S₂ + S₃) − (S₁₂ + S₂₃ + S₃₁) + S₁₂₃</span>.`
    }
  };

  F[214] = {
    name: 'Phép Quay Vuông Góc 90° Trên Lưới Ô Vuông & Mô Hình Cối Xay Gió (JJMO Nhật Bản)',
    formulaHtml: `<span class="m-vec">u</span> = (a, b) &nbsp;—(quay 90°)→&nbsp; <span class="m-vec">v</span> = (−b, a) &nbsp;⟹&nbsp; |<span class="m-vec">u</span>| = |<span class="m-vec">v</span>|,  <span class="m-vec">u</span> ⊥ <span class="m-vec">v</span> &nbsp;⟹&nbsp; Tam giác vuông cân (45°)`,
    symbolsHtml: `<code>(a, b)</code> là độ dời ngang <code>a</code> ô và dọc <code>b</code> ô giữa hai nút lưới vuông; hai tam giác vuông có hai cạnh góc vuông tương ứng là <code>(a, b)</code> bằng nhau theo trường hợp <code>c.g.c</code>.`,
    operationHtml: `<b>Bản chất phép tính (Không cần lượng giác THPT!):</b> Để chứng minh một góc bằng <code>45°</code> hoặc tính tổng các góc nhọn trên lưới ô vuông ở Lớp 7, tuyệt đối không cần công thức ` + '`tan(α + β)`' + `! Hãy dựng một <b>tam giác vuông cân nội tiếp lưới</b>: xuất phát từ đỉnh <code>P</code> đi tới <code>Q</code> theo bước lưới <code>(a, b)</code>, rồi từ <code>Q</code> rẽ vuông góc đi tiếp bước <code>(−b, a)</code> tới <code>R</code>. Khi đó <code>PQ = QR</code> và <code>∠PQR = 90°</code> nên <code>△PQR</code> vuông cân tại <code>Q</code>, lập tức suy ra <code>∠QPR = 45°</code>!`,
    applicationsHtml: `<b>• Đồ họa Điểm ảnh (Pixel Art), Robot Xe Tự hành &amp; Game Engine 2D:</b> Xoay vật thể <code>90°</code> trên màn hình chỉ bằng phép hoán đổi tọa độ nguyên <code>(x, y) → (−y, x)</code> không sai số dấu phẩy động, không cần gọi hàm ` + '`sin/cos`' + `!<br/><b>• Kiến trúc Lát sàn Mô-đun &amp; Cơ cấu Cánh Tuabin Gió:</b> Ghép 4 tam giác vuông bằng nhau quanh một hình vuông lõi (sơ đồ chứng minh định lý Pythagoras của Bhaskara &amp; Chu Bễ Toán Kinh).`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tam giác vuông cân trên lưới):</b> Nếu <span class="m-inline">PQ² = QR² = a² + b²</span> và <span class="m-inline">PR² = 2(a² + b²)</span> thì theo Pythagoras đảo, <code>△PQR</code> vuông cân tại <code>Q</code> ⇒ góc ở đỉnh bằng <b>45°</b>!`,
      2: `<b>Công thức Đề 2 (Cộng góc trên dải hình vuông 1×2, 1×3):</b> Ghép góc nhọn có tỉ số cạnh <code>1:2</code> với góc <code>1:3</code> bằng cách dựng tam giác vuông cân bước lưới <code>(2, 1)</code> và <code>(−1, 2)</code> có cạnh huyền đi qua bước <code>(1, 3)</code> ⇒ tổng đúng bằng <b>45°</b>!`,
      3: `<b>Công thức Đề 3 (Chữ thập Thụy Sĩ — Nối 4 đỉnh tới trung điểm 4 cạnh theo chiều kim đồng hồ):</b> 4 mảnh cắt rời bên ngoài ghép khít với 4 hình thang con thành 4 hình vuông bằng hình vuông lõi ⇒ <span class="m-inline">S<sub>lõi</sub> = ${frac('1', '5')} S<sub>ABCD</sub></span>!`,
      4: `<b>Công thức Đề 4 (Cối xay gió tổng quát chia cạnh tỉ lệ a : b trên cạnh L = a + b):</b> Hoặc dùng đồng dạng / Pythagoras để tính cạnh hình vuông lõi từ chiều cao hạ vuông góc.`
    }
  };

  F[211] = {
    name: 'Định Lý Pick Trên Đa Giác Đỉnh Nguyên & Công Thức ƯCLN Đếm Điểm Biên',
    formulaHtml: `S = I + ${frac('B', '2')} − 1 &nbsp;⟺&nbsp; I = S − ${frac('B', '2')} + 1 &nbsp;;&nbsp; B<sub>đoạn AB</sub> = ƯCLN(|x<sub>B</sub> − x<sub>A</sub>|,  |y<sub>B</sub> − y<sub>A</sub>|) + 1`,
    symbolsHtml: `<code>S</code> là diện tích đa giác đơn có tất cả các đỉnh nằm trên nút lưới tọa độ nguyên; <code>I</code> (Interior) là số nút lưới nguyên nằm hẳn <b>bên trong</b> đa giác; <code>B</code> (Boundary) là số nút lưới nguyên nằm ngay <b>trên cạnh biên</b> của đa giác.`,
    operationHtml: `<b>Bản chất phép tính:</b> Mỗi nút lưới nguyên bên trong đóng góp trọn vẹn một góc quay <code>360°</code> (tương đương <code>1</code> đơn vị diện tích); mỗi nút trên cạnh thẳng đóng góp nửa góc <code>180°</code> (<code>1/2</code> đơn vị); còn tổng góc trong của các đỉnh hụt đi <code>360°</code> (tức <code>−1</code> đơn vị). Định lý Pick tạo ra cây cầu hai chiều kỳ diệu: biết <code>I, B</code> tính ngay diện tích <code>S</code> của đa giác méo mó nhất; ngược lại biết diện tích <code>S</code> (tính bằng khung hình chữ nhật bao ngoài) và <code>B</code> (tính bằng ƯCLN tọa độ) suy ra ngay số điểm nguyên <code>I</code> bên trong hàng trăm ô lưới!`,
    applicationsHtml: `<b>• Hệ thống Thông tin Địa lý (GIS) &amp; Đo diện tích Ảnh Vệ tinh:</b> Ước lượng chính xác diện tích hồ nước, cánh rừng bằng cách đếm số điểm lưới (pixel centers) rơi vào miền đa giác.<br/><b>• Lý thuyết Số Hình học (Minkowski) &amp; Mật mã Lưới (Lattice Cryptography):</b> Mật mã hậu lượng tử dựa trên bài toán đếm và tìm điểm nguyên ngắn nhất trong đa diện lưới nhiều chiều.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tính xuôi diện tích đa giác lưới):</b> Đếm nút trong <code>I</code> và nút biên <code>B</code> ⇒ <span class="m-inline">S = I + ${frac('B', '2')} − 1</span>.`,
      2: `<b>Công thức Đề 2 (Đếm điểm nguyên trong tam giác vuông a × b):</b> Cạnh huyền đi qua <span class="m-inline">d = ƯCLN(a, b) − 1</span> điểm nguyên nội đoạn; ghép hai tam giác thành HCN <code>a × b</code> có <code>(a−1)(b−1)</code> điểm trong ⇒ <span class="m-inline">I = ${frac('(a − 1)(b − 1) − (ƯCLN(a, b) − 1)', '2')}</span>!`,
      3: `<b>Công thức Đề 3 (Đa giác không lồi / Hình ngôi sao đối xứng):</b> Định lý Pick vẫn đúng 100% cho mọi <b>đa giác đơn không lồi</b> (miễn các cạnh không tự cắt nhau và không có lỗ thủng).`,
      4: `<b>Công thức Đề 4 (Tính ngược I cho tam giác xiên lớn):</b> Tính <code>S</code> bằng <i>HCN bao ngoài trừ 3 tam giác vuông góc</i>, tính tổng điểm biên <span class="m-inline">B = ∑ ƯCLN(|Δxᵢ|, |Δyᵢ|)</span>, rồi thay vào <span class="m-inline">I = S − B/2 + 1</span>!`
    }
  };

  F[204] = {
    name: 'Trải Phẳng Không Gian 3D & Đường Trắc Địa Ngắn Nhất (Geodesic Unfolding)',
    formulaHtml: `d<sub>min (hộp a ≥ b ≥ c, đỉnh đối đỉnh)</sub> = √((b + c)² + a²) &nbsp;;&nbsp; d<sub>quấn k vòng trụ</sub> = √((k · C)² + H²)`,
    symbolsHtml: `<code>a ≥ b ≥ c</code> là 3 kích thước dài, rộng, cao của hình hộp chữ nhật; <code>C = 2πR</code> là chu vi đáy hình trụ và <code>H</code> là chiều cao trụ; <code>k</code> là số vòng quấn đều.`,
    operationHtml: `<b>Bản chất phép tính:</b> Khi con kiến bò trên bề mặt các mặt phẳng hoặc mặt trụ cong (những mặt có độ cong Gauss bằng 0 — <i>developable surfaces</i>), phép <b>trải phẳng không kéo giãn</b> bảo toàn 100% độ dài của mọi đường cong trên mặt! Nhờ đó đường gấp khúc trên không gian 3D biến thành <b>đoạn thẳng nối trực tiếp hai điểm</b> trên tờ giấy phẳng 2D. Lưu ý trên hình hộp <code>a ≥ b ≥ c</code> có 3 cách trải cặp mặt khác nhau cho 3 cạnh huyền <span class="m-inline">√((b+c)²+a²), √((a+c)²+b²), √((a+b)²+c²)</span>: muốn tổng bình phương nhỏ nhất phải <b>tách cạnh dài nhất <code>a</code> đứng riêng một mình</b>, gom hai cạnh nhỏ <code>(b + c)</code> vào chung!`,
    applicationsHtml: `<b>• Hàng không &amp; Hàng hải Quốc tế (Đường Trắc địa):</b> Máy bay bay từ Hà Nội đi Bắc Mỹ bay vòng qua gần Bắc Cực vì trên mặt cầu Trái Đất đó là đường trắc địa ngắn nhất.<br/><b>• Robot Quấn Sợi Carbon Thân Tên Lửa &amp; Lập kế hoạch chuyển động Robot:</b> Tính chiều dài sợi composite quấn xoắn ốc chịu lực tối ưu quanh vỏ trụ động cơ.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (So sánh 3 đường trải phẳng trên hộp a ≥ b ≥ c):</b> Vì <span class="m-inline">(b+c)² + a² = a²+b²+c² + 2bc</span> có tích đôi <code>2bc</code> nhỏ nhất trong <code>{2bc, 2ac, 2ab}</code>, nên <span class="m-inline">d<sub>min</sub> = √(a² + (b + c)²)</span>!`,
      2: `<b>Công thức Đề 2 (Trải mặt xung quanh hình trụ quấn k vòng):</b> Mở k vòng trụ thành hình chữ nhật rộng <span class="m-inline">k · C</span>, cao <code>H</code> ⇒ đường xoắn ốc biến thành đường chéo <span class="m-inline">L = √((k·C)² + H²)</span>.`,
      3: `<b>Công thức Đề 3 (Tối ưu ghép khối che giấu mặt diện tích lớn/mặt màu):</b> Đưa tối đa các mặt cần giấu áp sát vào mặt tiếp xúc chung giữa các khối con.`,
      4: `<b>Công thức Đề 4 (Kiến bò trên tường–sàn–trần phòng hộp):</b> Trải phẳng nhiều cách (đi qua sàn, qua trần, hoặc qua bức tường bên) và kiểm tra đoạn thẳng nối không cắt ra ngoài biên các mặt thực tế!`
    }
  };

  F[205] = {
    name: 'Nguyên Lý Phản Xạ Gương Ánh Sáng & Trải Lưới Phòng Ảo (Mirror Reflection Lattice)',
    formulaHtml: `∠i = ∠r &nbsp;;&nbsp; p·a = q·b = BCNN[a, b] &nbsp;⟹&nbsp; p = ${frac('b', 'ƯCLN(a,b)')},  q = ${frac('a', 'ƯCLN(a,b)')},  N<sub>chạm tường</sub> = p + q − 2`,
    symbolsHtml: `<code>a, b</code> là chiều dài và chiều rộng phòng gương hình chữ nhật; khi tia bắn góc <code>45°</code> từ một góc phòng, <code>p</code> là số ô phòng ảo đi ngang và <code>q</code> là số ô phòng ảo đi dọc tới góc đích đầu tiên.`,
    operationHtml: `<b>Bản chất phép tính (Xuyên gương thay vì bẻ góc!):</b> Vẽ tia sáng bật đi bật lại hàng chục lần trong 1 căn phòng rất dễ rối mắt. Thay vì bẻ gập tia sáng tại gương, hãy <b>lật đối xứng cả căn phòng qua mặt gương</b> để tạo thành lưới các "căn phòng ảo" xếp sát nhau! Lúc này tia sáng phản xạ biến thành <b>một tia thẳng tắp duy nhất</b> xuyên qua các vách lưới: mỗi lần tia cắt 1 đường lưới dọc là 1 lần chạm gương Đông/Tây, cắt 1 đường lưới ngang là 1 lần chạm gương Bắc/Nam, và cắt giao điểm lưới chính là rơi trúng lỗ ở góc phòng!`,
    applicationsHtml: `<b>• Cáp Quang Internet Xuyên Đại Dương &amp; Kính Tiềm Vọng:</b> Tín hiệu ánh sáng laser phản xạ toàn phần hàng triệu lần bên trong lõi sợi thủy tinh mỏng như sợi tóc.<br/><b>• Dựng hình Đồ họa Ray-Tracing &amp; Thiết kế Âm học Nhà hát:</b> Mô phỏng nguồn âm/nguồn sáng ảo đối xứng để triệt tiêu tiếng vang và tính đường ngắm bi-a chính xác.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tia 45° từ góc phòng a × b):</b> Đặt <span class="m-inline">d = ƯCLN(a, b),  p = b/d,  q = a/d</span> ⇒ số lần phản xạ trên tường trước khi lọt góc là <span class="m-inline">(p − 1) + (q − 1) = p + q − 2</span>!`,
      2: `<b>Quy tắc Đề 2 (Xác định chính xác góc đích nào):</b> Trong lưới phòng ảo, tọa độ góc <code>(p·a, q·b)</code> phụ thuộc tính <b>chẵn/lẻ của <code>p</code> và <code>q</code></b>: chẵn giữ nguyên biên gốc (Tây/Nam), lẻ lật sang biên đối diện (Đông/Bắc)!`,
      3: `<b>Công thức Đề 3 (Tia phản xạ góc bất kỳ đi từ A chạm gương d rồi tới B):</b> Lấy đối xứng điểm <code>B</code> qua gương <code>d</code> thành <code>B'</code> ⇒ đường đi ánh sáng chính là đoạn thẳng <code>AB'</code> và <span class="m-inline">L<sub>min</sub> = AB'</span> (Nguyên lý Fermat)!`,
      4: `<b>Công thức Đề 4 (Tổng quãng đường tia sáng đi được trong phòng ảo):</b> Áp dụng Pythagoras trực tiếp trên tam giác vuông lớn của lưới phòng ảo: <span class="m-inline">L = √((ΔX<sub>ảo</sub>)² + (ΔY<sub>ảo</sub>)²)</span>!`
    }
  };

  F[209] = {
    name: 'Phân Giải Tổ Hợp Hình Học Khối Hộp Sơn 3D: Lõi – Mặt – Cạnh – Đỉnh',
    formulaHtml: `a×b×c = 8<sub>(3 mặt)</sub> + 4(a+b+c−6)<sub>(2 mặt)</sub> + 2[(a−2)(b−2)+(b−2)(c−2)+(c−2)(a−2)]<sub>(1 mặt)</sub> + (a−2)(b−2)(c−2)<sub>(0 mặt)</sub>`,
    symbolsHtml: `<code>a, b, c ≥ 2</code> là kích thước khối hộp chữ nhật khi nhúng sơn cả 6 mặt ngoài rồi cắt thành <code>a·b·c</code> khối lập phương đơn vị <code>1×1×1</code> (khi <code>a = b = c = n</code>: <span class="m-inline">n³ = 8 + 12(n−2) + 6(n−2)² + (n−2)³ = [(n−2) + 2]³</span>!).`,
    operationHtml: `<b>Bản chất phép tính ("Bóc vỏ hành" không gian 3D):</b> Số mặt sơn của mỗi khối con <code>1×1×1</code> chính là số mặt biên của khối hộp lớn mà nó chạm vào! Khi gọt bỏ lớp vỏ dày <code>1</code> đơn vị ở cả hai đầu mỗi chiều (từ <code>a</code> còn <code>a − 2</code>), phần ruột bên trong hoàn toàn không dính giọt sơn nào có kích thước <code>(a−2)×(b−2)×(c−2)</code>. Lưu ý cực kỳ quan trọng: nếu đề chỉ sơn <b>5 mặt</b> (ví dụ hộp đặt trên bàn không sơn đáy!), thì chiều cao chỉ bị gọt 1 đầu trên nên kích thước lõi trở thành <code>(a−2)×(b−2)×(c−1)</code>!`,
    applicationsHtml: `<b>• Mô phỏng Phần tử Hữu hạn (FEM), Xử lý Ảnh Y khoa 3D Voxel &amp; Lưới Khí động học:</b> Phân tách các nút biên (Dirichlet boundary nodes) khỏi các nút lõi bên trong khi giải phương trình truyền nhiệt 3D.<br/><b>• Đóng gói Logistics, Kho lạnh &amp; Công nghệ Vật liệu Phủ Nano:</b> Tính tỉ lệ sản phẩm tiếp xúc bề mặt ngoài so với lõi bảo quản bên trong pallet.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (4 lớp phân hoạch khối hộp sơn đủ 6 mặt a, b, c ≥ 2):</b> Luôn kiểm tra tổng 4 nhóm <code>N₃ + N₂ + N₁ + N₀ = a·b·c</code> để tự thử lại 100% không sai sót!`,
      2: `<b>Công thức Đề 2 (Khối lập phương n×n×n đặt trên sàn — Chỉ sơn 5 mặt, đáy không sơn!):</b> Chiều đứng mất lớp nóc nhưng giữ lớp đáy (còn <code>n − 1</code> tầng lõi) ⇒ 3 mặt = <code>4</code>; 2 mặt = <code>4(n−2) + 4(n−1)</code>; 1 mặt = <code>(n−2)² + 4(n−2)(n−1)</code>; 0 mặt = <code>(n−2)²(n−1)</code>!`,
      3: `<b>Công thức Đề 3 (Khối lập phương n×n×n sơn 6 mặt &amp; Bài toán ngược N₁ = N₀):</b> <span class="m-inline">N₃ = 8,  N₂ = 12(n−2),  N₁ = 6(n−2)²,  N₀ = (n−2)³</span> ⇒ cân bằng phương trình theo ẩn <code>x = n − 2</code>!`,
      4: `<b>Công thức Đề 4 (Nhúng sơn khối lập phương n×n×n đã đục xuyên tâm 3 trục):</b> Phân nhóm theo đối xứng không gian (8 khối đỉnh, 12(n−2) khối cạnh ngoài, và các khối quanh thành đường hầm) rồi đếm số mặt lộ ra ngoài không khí của từng nhóm!`
    }
  };

  F[210] = {
    name: 'Bảo Toàn Thể Tích Chất Lỏng Khi Nghiêng Bể & Quy Chiếu Tiết Diện 2D',
    formulaHtml: `V<sub>nước</sub> = S<sub>tiết diện bên</sub> × Rộng = hằng số &nbsp;;&nbsp; h<sub>TB (hình thang đứng)</sub> = ${frac('h₁ + h₂', '2')} &nbsp;;&nbsp; h<sub>mới (cọc đặc)</sub> = ${frac('V<sub>nước</sub>', 'S<sub>đáy</sub> − S<sub>cọc</sub>')}`,
    symbolsHtml: `<code>h₁, h₂</code> là mực nước ở hai thành đối diện khi nghiêng bể quanh một cạnh đáy (khi nước vẫn phủ kín đáy thành hình thang vuông); <code>S<sub>đáy</sub>, S<sub>cọc</sub></code> là diện tích đáy bể và diện tích tiết diện ngang thanh sắt cắm chạm đáy.`,
    operationHtml: `<b>Bản chất phép tính:</b> Nước biến dạng theo bình chứa nhưng <b>thể tích nước không đổi</b>! Khi nghiêng bể hộp chữ nhật quanh một cạnh song song với chiều rộng <code>W</code>, mọi lát cắt dọc đều giống hệt nhau nên ta <b>bỏ qua chiều rộng <code>W</code></b>, thu gọn bài toán 3D về diện tích tiết diện 2D:<br/>• Nếu mặt nước chạm hai thành đứng (hình thang vuông): mực nước tại tâm đáy luôn bằng trung bình cộng <code>(h₁ + h₂)/2</code>.<br/>• Nếu nghiêng sâu hơn làm lộ một phần đáy khô: tiết diện nước thu thành <b>tam giác vuông</b> có diện tích <code>½ · x · y = Dài × h₀</code>!`,
    applicationsHtml: `<b>• Kỹ thuật Hàng không, Tàu biển &amp; Tên lửa Đẩy:</b> Tính toán cảm biến nhiên liệu và độ ổn định trọng tâm khi máy bay/tàu thủy nghiêng trong thùng chứa chất lỏng.<br/><b>• Thủy lực học Đập nước &amp; Thiết kế Bình định lượng Công nghiệp:</b> Đo lường dung tích chính xác chỉ bằng vạch chia mực nước.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tiết diện hình thang vuông ↔ Tiết diện tam giác vuông):</b> So sánh <span class="m-inline">V<sub>nước</sub></span> với nửa thể tích bể <span class="m-inline">${frac('1', '2')} V<sub>bể</sub></span> để biết mặt nước tạo thành hình thang hay tam giác!`,
      2: `<b>Công thức Đề 2 (Nghiêng bể tới mép tràn):</b> Khi nước vừa chạm mép miệng bể mà lượng nước <span class="m-inline">≤ ${frac('1', '2')} V<sub>bể</sub></span>, phần nước là lăng trụ tam giác vuông; nếu <span class="m-inline">&gt; ${frac('1', '2')} V<sub>bể</sub></span> thì <b>phần không khí trống</b> ở góc trên là lăng trụ tam giác vuông!`,
      3: `<b>Công thức Đề 3 (Thả cọc đặc đứng thẳng chạm đáy bể):</b> Nếu nước chưa ngập đỉnh cọc, nước chỉ dâng trong miền vành khuyên có diện tích hiệu dụng <span class="m-inline">S<sub>hiệu dụng</sub> = S<sub>đáy bể</sub> − S<sub>đáy cọc</sub></span> (sau đó kiểm tra lại xem <span class="m-inline">h<sub>mới</sub></span> có vượt chiều cao cọc không!).`,
      4: `<b>Công thức Đề 4 (Nghiêng khối lập phương quanh 1 đỉnh để mặt nước đi qua 3 đỉnh):</b> Khối chóp tam giác vuông góc tại đỉnh có thể tích <span class="m-inline">V<sub>chóp</sub> = ${frac('1', '6')} · a · b · c</span>!`
    }
  };

  F[201] = {
    name: 'Nguyên Lý Chuồng Bồ Câu Dirichlet & Chiến Lược Trường Hợp Xấu Nhất (Worst-Case)',
    formulaHtml: `N  vật xếp vào  k  chuồng &nbsp;⟹&nbsp; ∃ chuồng chứa  ≥ ⌈${frac('N', 'k')}⌉ = ⌊${frac('N − 1', 'k')}⌋ + 1  vật`,
    symbolsHtml: `<code>N</code> là tổng số vật được chọn; <code>k</code> là số nhóm (chuồng) phân loại; ký hiệu trần <code>⌈x⌉</code> là số nguyên nhỏ nhất <code>≥ x</code>.`,
    operationHtml: `<b>Bản chất phép tính (Đối kháng với "Thần Xui Xẻo"):</b> Khi đề hỏi "cần lấy <b>ít nhất bao nhiêu</b> vật để <b>chắc chắn</b> có <code>m</code> vật cùng nhóm", đừng tính xác suất may mắn! Hãy đóng vai đối thủ cố tình trì hoãn điều kiện thắng lâu nhất có thể: nhặt tối đa ở từng nhóm sao cho <b>chưa nhóm nào chạm mốc <code>m</code></b> (tức mỗi nhóm lấy <code>min(số lượng có sẵn, m − 1)</code> vật). Ngay khi cộng thêm <b><code>+ 1</code> vật quyết định cuối cùng</b>, mọi đường thoát đều đã kín nên chắc chắn phải có một nhóm cán đích <code>m</code>!`,
    applicationsHtml: `<b>• Khoa học Máy tính — Bảng Băm (Hash Collision) &amp; Định lý Không thể Nén Mọi Tệp:</b> Chứng minh không tồn tại thuật toán nén không mất dữ liệu nào làm ngắn đi được <i>mọi</i> tệp tin cùng lúc (vì số xâu ngắn ít hơn số xâu dài!).<br/><b>• Mạng Viễn thông &amp; Bảo mật Sinh nhật (Birthday Attack):</b> Đánh giá ngưỡng trùng lặp gói tin và chữ ký số.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Lấy chắc chắn m vật cùng loại từ k loại dồi dào):</b> Trường hợp xấu nhất lấy mỗi loại <code>m − 1</code> vật ⇒ cần <span class="m-inline">k(m − 1) + 1</span> vật.`,
      2: `<b>Công thức Đề 2 (Có nhóm "cạn nguồn" ít hơn m vật!):</b> Nếu loại <code>i</code> chỉ có <span class="m-inline">nᵢ &lt; m</span> vật thì trường hợp xấu nhất lấy sạch cả <span class="m-inline">nᵢ</span> vật đó: <span class="m-inline">N<sub>min</sub> = ∑<sub>i=1..k</sub> min(nᵢ,  m − 1) + 1</span>!`,
      3: `<b>Công thức Đề 3 (Ghép cặp các số có tổng/hiệu/ước chung thỏa điều kiện):</b> Phân hoạch tập nguồn thành <code>k</code> "chiếc lồng" (các cặp xung đột và các số đơn độc) sao cho hễ lấy 2 số trong cùng 1 lồng là thỏa mãn ⇒ cần <code>k + 1</code> số!`,
      4: `<b>Công thức Đề 4 (Nguyên lý Dirichlet Hình học):</b> Chia miền hình học lớn thành <code>k</code> miền con nhỏ (mỗi miền con có đường kính tối đa bằng <code>d</code>) ⇒ đặt <code>k + 1</code> điểm chắc chắn có 2 điểm cùng miền con, cách nhau <code>≤ d</code>!`
    }
  };

  F[202] = {
    name: 'Quy Hoạch Động Đếm Lộ Trình Lưới Pascal, Nút Chặn & Số Catalan',
    formulaHtml: `W(x, y) = W(x − 1, y) + W(x, y − 1) &nbsp;;&nbsp; W<sub>lưới tự do m×n</sub> = ${binom('m + n', 'm')} &nbsp;;&nbsp; Cₙ = ${frac('1', 'n + 1')}${binom('2n', 'n')}`,
    symbolsHtml: `<code>W(x, y)</code> là số lộ trình ngắn nhất từ gốc <code>(0, 0)</code> tới nút <code>(x, y)</code> khi chỉ đi sang Đông <code>(+1, 0)</code> hoặc lên Bắc <code>(0, +1)</code>; <code>Cₙ</code> là số Catalan thứ <code>n</code> (dãy <code>1, 1, 2, 5, 14, 42, 132...</code>).`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Song ánh xâu bước đi (Tổ hợp):</b> Mọi lộ trình ngắn nhất trên lưới <code>m × n</code> đều gồm đúng <code>m</code> bước Đông (Đ) và <code>n</code> bước Bắc (B), nên số đường đi tự do bằng số cách chọn <code>m</code> vị trí chữ Đ trong xâu dài <code>m + n</code>, tức <span class="m-inline">C(m+n, m)</span>.<br/>2. <b>Quy tắc cộng nút lưới (Quy hoạch động DP):</b> Để tới giao lộ <code>(x, y)</code>, bước cuối cùng chỉ có thể đến từ phía Tây <code>(x−1, y)</code> hoặc phía Nam <code>(x, y−1)</code> (hai tập đường đi rời nhau!). Nếu giao lộ bị rào chắn công trường, chỉ cần gán cứng <b><code>W(công trường) = 0</code></b> — phương pháp DP miễn nhiễm với mọi bẫy nhiều chướng ngại vật!`,
    applicationsHtml: `<b>• Lập trình Thi đấu, Bản đồ Định tuyến &amp; So khớp Chuỗi ADN (Edit Distance):</b> Thuật toán Quy hoạch động trên bảng 2 chiều là trái tim của tin sinh học và nhận dạng giọng nói.<br/><b>• Trình biên dịch Ngôn ngữ Lập trình (Số Catalan):</b> Đếm số dãy ngoặc hợp lệ ` + '`((()))`' + `, số cây nhị phân và số cách tam giác phân đa giác lồi trong đồ họa 3D.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tránh 1 điểm công trường P(a, b) trên lưới m × n):</b> Hoặc điền bảng DP với <code>W(P) = 0</code>, hoặc trừ phần bù: <span class="m-inline">${binom('m + n', 'm')} − ${binom('a + b', 'a')} · ${binom('(m − a) + (n − b)', 'm − a')}</span>.`,
      2: `<b>Công thức Đề 2 (Bắt buộc ghé M rồi đi tiếp tránh Y ở chặng 2):</b> Tách độc lập thành 2 chặng nhân nhau: <span class="m-inline">W(A → M → B  né  Y) = W(A → M) × W(M → B  né  Y)</span>!`,
      3: `<b>Công thức Đề 3 (Tổng diện tích dưới mọi lộ trình ngắn nhất m × n):</b> Ghép từng lộ trình <code>P</code> với lộ trình đối xứng tâm <code>P'</code>: tổng diện tích của mỗi cặp luôn bằng <code>m·n</code> ⇒ <span class="m-inline">S<sub>tổng</sub> = ${frac('m · n', '2')} · ${binom('m + n', 'm')}</span>!`,
      4: `<b>Công thức Đề 4 (Lộ trình dưới đường chéo y ≤ x — Nguyên lý Phản xạ André &amp; Số Catalan):</b> <span class="m-inline">Cₙ = ${binom('2n', 'n')} − ${binom('2n', 'n + 1')} = ${frac('1', 'n + 1')}${binom('2n', 'n')}</span>.`
    }
  };

  F[212] = {
    name: 'Bài Toán Chia Kẹo Euler (Stars & Bars) & Song Ánh Vách Ngăn Khe Trống Kaplansky',
    formulaHtml: `x₁ + x₂ + ··· + xₖ = n  (xᵢ ≥ 1) ⟹ ${binom('n − 1', 'k − 1')} &nbsp;;&nbsp; x₁ + ··· + xₖ = n  (xᵢ ≥ 0) ⟹ ${binom('n + k − 1', 'k − 1')}`,
    symbolsHtml: `<code>n</code> là số vật giống hệt nhau (ngôi sao ★); <code>k</code> là số nhóm/ẩn phân biệt cần chia (tạo bởi <code>k − 1</code> thanh vách ngăn <code>|</code>).`,
    operationHtml: `<b>Bản chất phép tính (Nghệ thuật Đổi biến Cận dưới!):</b><br/>• <b>Trường hợp dương chặt (<code>xᵢ ≥ 1</code>):</b> Xếp <code>n</code> ngôi sao thành hàng ngang tạo ra <code>n − 1</code> khe hở ở giữa; đặt <code>k − 1</code> vách ngăn vào <code>n − 1</code> khe khác nhau (không cho 2 vách chung 1 khe) tự khắc đảm bảo mỗi ngăn đều có ít nhất 1 ngôi sao ⇒ <span class="m-inline">C(n−1, k−1)</span> cách!<br/>• <b>Trường hợp không âm (<code>xᵢ ≥ 0</code>) hoặc cận dưới tùy ý (<code>xᵢ ≥ cᵢ</code>):</b> Mượn thêm/trừ bớt bằng phép đổi biến <span class="m-inline">yᵢ = xᵢ − cᵢ + 1 ≥ 1</span> để luôn quy gọn về công thức gốc không bao giờ nhầm!`,
    applicationsHtml: `<b>• Phân bổ Tài nguyên Đám mây (Cloud Computing) &amp; Đa thức Nhiều biến:</b> Đếm số đơn thức bậc <code>n</code> của <code>k</code> biến trong học máy (Polynomial Kernel SVM) chính là <span class="m-inline">C(n + k − 1, k − 1)</span>.<br/><b>• Vật lý Thống kê Lượng tử Bose–Einstein:</b> Công thức Stars &amp; Bars chính là phân bố các hạt photon/boson đồng nhất vào <code>k</code> mức năng lượng lượng tử!`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Chia n vật giống nhau cho k nhóm, mỗi nhóm ≥ 1):</b> Đặt <code>k − 1</code> vách vào <code>n − 1</code> khe giữa ⇒ <span class="m-inline">${binom('n − 1', 'k − 1')}</span> cách.`,
      2: `<b>Công thức Đề 2 (Nghiệm nguyên với cận dưới lệch xᵢ ≥ cᵢ):</b> Đặt <span class="m-inline">yᵢ = xᵢ − cᵢ ≥ 0</span> đưa về <span class="m-inline">y₁ + ··· + yₖ = N' = n − ∑cᵢ</span> ⇒ có <span class="m-inline">${binom("N' + k − 1", 'k − 1')}</span> nghiệm.`,
      3: `<b>Công thức Đề 3 (Bổ đề Kaplansky — Chọn r vật không kề nhau trên hàng m vị trí):</b> Xếp <code>m − r</code> vật KHÔNG chọn trước tạo ra <span class="m-inline">(m − r) + 1</span> khe hợp lệ (kể cả 2 đầu mút!) rồi thả <code>r</code> vật được chọn vào ⇒ <span class="m-inline">${binom('m − r + 1', 'r')}</span> cách!`,
      4: `<b>Công thức Đề 4 (Chia kẹo có cả Cận dưới lẫn Trần chặn trên xᵢ ≤ uᵢ):</b> Dùng <b>Stars &amp; Bars kết hợp Bao hàm – Loại trừ (PIE)</b>: lấy tổng số nghiệm trừ đi các cấu hình có ít nhất 1 biến vượt trần (<span class="m-inline">xᵢ ≥ uᵢ + 1</span>) cộng trả phần giao hai biến cùng vượt trần!`
    }
  };

  F[206] = {
    name: 'Tô Màu Bất Biến Lát Gạch Đa Ô (Polyomino Coloring) & Đồ Thị Đường Đi Hamilton',
    formulaHtml: `Domino  1×2  phủ  1  Đen + 1  Trắng &nbsp;⟹&nbsp; Lát kín  ⟹ N<sub>Đen</sub> = N<sub>Trắng</sub>`,
    symbolsHtml: `Bàn cờ 2 màu có <code>N<sub>Đen</sub>, N<sub>Trắng</sub></code> ô từng màu; với gạch thẳng <code>1×3</code> (tromino), ta tô <b>3 màu chu kỳ đường chéo</b> <code>(r + c) mod 3 ∈ {0, 1, 2}</code> sao cho mọi viên <code>1×3</code> ngang hay dọc đều phủ đúng 1 ô mỗi màu!`,
    operationHtml: `<b>Bản chất phép tính:</b> Điều kiện tổng số ô chia hết cho diện tích viên gạch (<code>S ⋮ k</code>) chỉ là điều kiện sơ bộ rất yếu! Muốn chứng minh <b>không thể lát kín</b> hoặc <b>không thể đi hết mỗi ô đúng 1 lần</b>, ta thiết kế một phép tô màu (hoặc gán trọng số) sao cho <b>mỗi viên gạch / mỗi bước đi luôn tiêu thụ cân bằng</b> các màu, trong khi bản thân bảng bị khuyết lại có số lượng các màu <b>lệch nhau</b>! Lưu ý chiều ngược lại: khi màu đã cân bằng, muốn khẳng định "Lát được" hay "Đi được" bắt buộc phải <b>chỉ ra một cấu hình lát / đường đi tường minh</b>!`,
    applicationsHtml: `<b>• Thiết kế Bố cục Vi mạch VLSI &amp; Cắt Tấm Vật liệu Công nghiệp:</b> Tối ưu hóa việc xếp các linh kiện hình chữ nhật lên đế chip silicon không chồng lấn.<br/><b>• Cơ học Thống kê (Mô hình Dimer Kasteleyn) &amp; Quy hoạch Lộ trình Robot Hút bụi:</b> Kiểm tra điều kiện tồn tại chu trình quét sạch mọi ô phòng một lần duy nhất.`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Bàn cờ khuyết 2 góc đối diện theo đường chéo):</b> Hai góc đối diện có tọa độ <code>(1,1)</code> và <code>(n,n)</code> (cùng tổng chẵn!) nên <b>luôn cùng màu</b> ⇒ làm lệch màu <code>|Đen − Trắng| = 2</code> ⇒ bất khả thi với Domino <code>1×2</code>!`,
      2: `<b>Quy tắc Đề 2 (Lát gạch 1 × k — Tô k màu đường chéo):</b> Tô ô <code>(r, c)</code> bằng màu <span class="m-inline">(r + c) mod k</span> (hoặc <span class="m-inline">(r − c) mod k</span>): mọi viên gạch <code>1×k</code> phủ đúng <code>k</code> số dư liên tiếp (đủ 1 ô mỗi màu)!`,
      3: `<b>Công thức Đề 3 (Gom m phần tử đặc biệt vào ít hàng &amp; cột nhất trên bảng n × n):</b> Nếu chỉ có <code>r</code> hàng và <code>c</code> cột chứa phần tử đặc biệt thì chúng chỉ giao nhau tại <code>r · c</code> ô ⇒ bắt buộc <span class="m-inline">r · c ≥ m</span>, suy ra tổng <span class="m-inline">(r + c)<sub>min</sub> ≥ ⌈2√m⌉</span>!`,
      4: `<b>Quy tắc Đề 4 (Chu trình Hamilton khép kín của Quân Mã trên bảng lẻ m × n):</b> Chu trình khép kín đổi màu liên tục phải có số ô Đen = số ô Trắng (tổng chẵn); trên bảng lẻ <code>m × n</code> (tổng số ô lẻ), chu trình khép kín <b>luôn bất khả thi</b>!`
    }
  };

  F[213] = {
    name: 'Bất Biến Đại Số Xóa Bảng & Đơn Biến Dừng Hữu Hạn (Monovariant — Vòng Tròn Nga)',
    formulaHtml: `a ∘ b = ab + a + b = (a + 1)(b + 1) − 1 &nbsp;⟹&nbsp; I = ∏<sub>i=1..n</sub> (xᵢ + 1)  bất biến tuyệt đối!`,
    symbolsHtml: `<code>x₁, ..., xₙ</code> là các số trên bảng; <b>Bất biến</b> <code>I</code> là đại lượng giữ nguyên không đổi sau mọi phép biến đổi; <b>Đơn biến (Monovariant)</b> <code>M</code> là đại lượng nguyên dương chỉ tăng nghiêm ngặt hoặc chỉ giảm nghiêm ngặt sau mỗi bước.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Khám phá bất biến ẩn bằng nhân tử hóa:</b> Khi phép xóa hai số <code>(a, b)</code> thay bằng biểu thức bậc hai như <code>ab + a + b</code> hay <code>a + b − ab</code>, hãy dùng thủ thuật nhân tử Simon cộng bù hằng số: <code>ab + a + b + 1 = (a + 1)(b + 1)</code>! Như vậy tích của mọi <code>(xᵢ + 1)</code> trên bảng trước và sau phép xóa là <b>không đổi</b>, cho phép tìm ngay số cuối cùng sau 1000 bước mà không cần biết thứ tự xóa!<br/>2. <b>Đơn biến chứng minh dừng:</b> Nếu một đại lượng nguyên không âm <code>M ≥ 0</code> luôn giảm ít nhất <code>1</code> đơn vị sau mỗi bước, quá trình bắt buộc phải kết thúc sau hữu hạn bước (không thể lặp vô tận)!`,
    applicationsHtml: `<b>• Kiểm chứng Thuật toán Tự kết thúc (Termination Proof trong Khoa học Máy tính):</b> Các hệ thống điều khiển tàu vũ trụ, máy bay dùng hàm đơn biến (Ranking Function / Lyapunov) để chứng minh phần mềm không bao giờ treo trong vòng lặp vô hạn.<br/><b>• Vật lý Bảo toàn (Năng lượng, Động lượng) &amp; Định giá Phái sinh Tài chính:</b> Rút kết quả cuối cùng trực tiếp từ định luật bảo toàn bất chấp quỹ đạo trung gian.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Xóa a, b viết a + b − c):</b> Mỗi lượt tổng toàn bảng giảm cố định một lượng <code>c</code> ⇒ sau <code>n − 1</code> lượt xóa còn 1 số duy nhất: <span class="m-inline">X = ∑ xᵢ − (n − 1)·c</span>!`,
      2: `<b>Công thức Đề 2 (Xóa a, b viết ab + a + b):</b> Cộng 1 hai vế: <span class="m-inline">(a ∘ b) + 1 = (a + 1)(b + 1)</span> ⇒ số cuối cùng <code>X</code> luôn thỏa <span class="m-inline">X + 1 = ∏ (xᵢ + 1)</span>!`,
      3: `<b>Công thức Đề 3 (Xóa a, b viết hiệu tuyệt đối |a − b|):</b> Vì <span class="m-inline">|a − b| ≡ a + b (mod 2)</span> nên tính chẵn lẻ của tổng toàn bảng là <b>bất biến mod 2</b>!`,
      4: `<b>Công thức Đề 4 (Đơn biến Tổng / Số nghịch thế / Trọng số vị trí):</b> Tìm hàm nguyên <span class="m-inline">M ∈ ℕ</span> giảm ít nhất 1 ở mỗi bước (hoặc tăng có chặn trên <code>M ≤ M<sub>max</sub></code>) ⇒ số bước tối đa bị chặn chặt bởi <span class="m-inline">M<sub>đầu</sub> − M<sub>cuối</sub></span>!`
    }
  };

  F[216] = {
    name: 'Ngăn Xếp LIFO (Stack) & Biểu Thức Hậu Tố Ba Lan Ngược RPN / Tiền Tố Prefix',
    formulaHtml: `Trung tố:  (A + B) × C &nbsp;⟺&nbsp; Hậu tố (RPN):  A  B  +  C  × &nbsp;⟺&nbsp; Tiền tố:  ×  +  A  B  C`,
    symbolsHtml: `<code>PUSH(x)</code> đẩy phần tử <code>x</code> vào đỉnh ngăn xếp; <code>POP()</code> lấy phần tử vừa vào gần nhất ra khỏi đỉnh (nguyên tắc <b>LIFO — Last-In, First-Out</b>: Vào sau, Ra trước). Lưu ý với phép trừ và chia không giao hoán: khi <code>POP</code> hai toán hạng cho RPN, đỉnh lấy ra trước là <b>toán hạng phải <code>b</code></b>, phần tử dưới là <b>toán hạng trái <code>a</code></b>, tính <code>a − b</code> hoặc <code>a / b</code>!`,
    operationHtml: `<b>Bản chất phép tính (Vì sao máy tính không cần dấu ngoặc?):</b> Con người viết biểu thức trung tố <code>(3 + 4) × 5</code> phải dùng ngoặc để ép thứ tự ưu tiên. Nhà lôgic học Jan Łukasiewicz phát minh ký pháp đặt toán tử ra ngay sau (RPN) hoặc trước (Prefix) hai toán hạng của nó: máy tính chỉ cần quét <b>1 lượt duy nhất từ trái sang phải</b> với 1 ngăn xếp — gặp số thì <code>PUSH</code>, gặp phép toán <code>∘</code> thì <code>POP</code> đúng 2 số trên đỉnh, tính <code>a ∘ b</code> rồi <code>PUSH</code> kết quả trả lại đỉnh!`,
    applicationsHtml: `<b>• Máy ảo Java (JVM Bytecode), WebAssembly, Ngôn ngữ PostScript (PDF) &amp; Trình biên dịch C++/Python:</b> Mọi biểu thức toán học trong mã nguồn đều được trình biên dịch chuyển sang mã ngăn xếp hậu tố (Thuật toán Shunting-Yard của Dijkstra) trước khi CPU thực thi.<br/><b>• Lịch sử Undo/Redo trong Word/Photoshop, Nút Back Trình duyệt &amp; Ngăn xếp Đệ quy (Call Stack):</b> Đều vận hành theo cấu trúc LIFO.`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Tính biểu thức Hậu tố RPN):</b> Quét từ <b>trái → phải</b>; gặp toán tử <code>∘</code> lấy đỉnh là <code>b</code>, kế dưới là <code>a</code>, thực hiện <span class="m-inline">a ∘ b</span> (cẩn thận thứ tự <span class="m-inline">a − b</span> và <span class="m-inline">a ÷ b</span>!).`,
      2: `<b>Quy tắc Đề 2 (Tính biểu thức Tiền tố Prefix):</b> Quét ngược từ <b>phải → trái</b>; khi gặp toán tử <code>∘</code>, phần tử vừa nằm trên đỉnh là <b>toán hạng trái <code>a</code></b>, kế dưới là <code>b</code>, thực hiện <span class="m-inline">a ∘ b</span>!`,
      3: `<b>Công thức Đề 3 (Số hoán vị hợp lệ đi qua 1 Ngăn xếp — Stack-Sortable Permutations):</b> Một hoán vị hợp lệ khi và chỉ khi <b>không chứa mẫu con <code>(3, 1, 2)</code></b> (số lớn ra trước mà hai số nhỏ hơn ra theo thứ tự tăng dần!); số hoán vị hợp lệ của <code>1..n</code> đúng bằng số Catalan <span class="m-inline">Cₙ = ${frac('1', 'n + 1')}${binom('2n', 'n')}</span>!`,
      4: `<b>Quy tắc Đề 4 (Giải phương trình ẩn x trên biểu thức RPN / Cây biểu thức):</b> Dựng ngược cây biểu thức từ RPN về biểu thức đại số theo <code>x</code> rồi giải phương trình bậc nhất.`
    }
  };

  // ==========================================================================
  // KHỐI LỚP 8 — 16 CHUYÊN ĐỀ (301 .. 316)
  // ==========================================================================

  F[301] = {
    name: 'Số Học Đồng Dư Lũy Thừa, Định Lý Nhỏ Fermat–Euler & Công Thức Legendre vₚ(n!)',
    formulaHtml: `a ≡ b  (mod  m) ⟹ aⁿ ≡ bⁿ  (mod  m) &nbsp;;&nbsp; a<sup>p−1</sup> ≡ 1  (mod  p) &nbsp;;&nbsp; vₚ(n!) = ∑<sub>k≥1</sub> ⌊${frac('n', 'pᵏ')}⌋`,
    symbolsHtml: `<code>p</code> là số nguyên tố và <code>ƯCLN(a, p) = 1</code>; với hợp số <code>m</code> nguyên tố cùng nhau với <code>a</code> thì <span class="m-inline">a<sup>φ(m)</sup> ≡ 1 (mod m)</span>; <code>vₚ(n!)</code> là số mũ lớn nhất của thừa số nguyên tố <code>p</code> trong phân tích của <code>n! = 1·2···n</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Hạ bậc lũy thừa bằng chu kỳ đồng dư:</b> Thay vì tính con số dài hàng nghìn chữ số <span class="m-inline">a<sup>N</sup></span>, ta tìm chu kỳ nhỏ nhất <code>T</code> mà <span class="m-inline">aᵀ ≡ 1 (mod m)</span> (hoặc <span class="m-inline">≡ −1</span>), rồi chia số mũ <span class="m-inline">N = T·q + r</span> để thu gọn <span class="m-inline">a<sup>N</sup> ≡ (aᵀ)<sup>q</sup> · aʳ ≡ aʳ (mod m)</span>!<br/>2. <b>Đếm theo tầng lũy thừa (Legendre):</b> Trong <code>1..n</code> có <code>⌊n/p⌋</code> bội của <code>p</code> (đóng góp tầng 1), trong đó <code>⌊n/p²⌋</code> bội của <code>p²</code> đóng góp thêm tầng 2... Cộng các tầng lại cho chính xác số mũ <code>vₚ(n!)</code> (ví dụ số chữ số 0 tận cùng của <code>n!</code> chính là <code>v₅(n!)</code> vì thừa số 2 luôn dư thừa so với 5!).`,
    applicationsHtml: `<b>• Chữ ký số Ngân hàng, TLS/HTTPS &amp; Đường cong Elliptic:</b> Phép lũy thừa nhanh theo mô-đun (Modular Exponentiation <code>O(log N)</code>) là phép tính được điện thoại và máy chủ thực hiện hàng triệu lần mỗi giây khi duyệt web bảo mật.<br/><b>• Hàm Băm Mật mã &amp; Bộ Sinh Số Giả Ngẫu Nhiên (PRNG):</b> Tạo chuỗi khóa chu kỳ dài trong mô phỏng Monte Carlo.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Chữ số tận cùng = Đồng dư mod 10):</b> Chu kỳ chữ số tận cùng của mọi cơ số luôn có độ dài <span class="m-inline">T ∈ {1, 2, 4}</span> (ước của <code>φ(10) = 4</code>)!`,
      2: `<b>Công thức Đề 2 (Chia số mũ cho chu kỳ Euler / Fermat):</b> Nếu <span class="m-inline">aᵀ ≡ 1 (mod m)</span> và <span class="m-inline">N ≡ r (mod T)</span> thì <span class="m-inline">a<sup>N</sup> ≡ aʳ (mod m)</span>.`,
      3: `<b>Công thức Đề 3 (Thu gọn cơ số lớn trước khi nâng lũy thừa):</b> Luôn lấy <span class="m-inline">A ≡ r₀ (mod m)</span> (chọn <span class="m-inline">r₀ ∈ {−2, −1, 0, 1, 2}</span> nếu có thể!) trước khi xét số mũ.`,
      4: `<b>Công thức Đề 4 (Đếm chữ số 0 tận cùng của n! — Định lý Legendre):</b> Vì <span class="m-inline">10 = 2 × 5</span> và <span class="m-inline">v₂(n!) ≥ v₅(n!)</span> nên số chữ số 0 tận cùng bằng <span class="m-inline">v₅(n!) = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ···</span>`
    }
  };

  F[315] = {
    name: 'Thuật Toán Euclid Tìm ƯCLN, Bổ Đề Bézout & Định Lý ƯCLN Lũy Thừa',
    formulaHtml: `ƯCLN(a, b) = ƯCLN(b,  a − q·b) &nbsp;;&nbsp; ƯCLN(aᵐ − 1,  aⁿ − 1) = a<sup>ƯCLN(m, n)</sup> − 1`,
    symbolsHtml: `<code>q</code> là số nguyên bất kỳ (thường chọn thương phép chia để số giảm nhanh nhất); khi <code>ƯCLN(a, b) = d</code> thì luôn tồn tại hai số nguyên <code>u, v</code> sao cho <code>a·u + b·v = d</code> (Đẳng thức Bézout).`,
    operationHtml: `<b>Bản chất phép tính:</b> Mọi ước chung <code>d</code> của <code>a</code> và <code>b</code> cũng bắt buộc là ước của hiệu <code>a − q·b</code> (và ngược lại, mọi ước chung của <code>b</code> và <code>a − q·b</code> cũng chia hết <code>a = (a − qb) + qb</code>)! Nhờ đó, đối với các biểu thức chứa ẩn <code>n</code> như câu 1 IMO đầu tiên trong lịch sử <span class="m-inline">(21n+4)/(14n+3)</span>, ta chỉ cần nhân chéo hệ số để <b>khử sạch ẩn <code>n</code></b>: <span class="m-inline">3(14n+3) − 2(21n+4) = 1</span>, lập tức chứng minh ƯCLN bằng 1 với mọi <code>n</code>!`,
    applicationsHtml: `<b>• Tìm Nghịch đảo Mô-đun trong Giải mã RSA (Extended Euclidean Algorithm):</b> Thuật toán Euclid mở rộng tìm khóa giải mã <code>d</code> thỏa <code>e·d ≡ 1 (mod φ(N))</code> chỉ trong vài micro-giây.<br/><b>• Rút gọn Phân số Chính xác Tuyệt đối trong CAS (SymPy / Mathematica) &amp; Đồng bộ Xung Nhịp Phần cứng PLL.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Khử ẩn n bằng tổ hợp tuyến tính Bézout — IMO 1959):</b> Nếu tìm được các số nguyên <code>u, v</code> sao cho <span class="m-inline">u·A(n) + v·B(n) = C</span> (hằng số không chứa <code>n</code>!), thì <span class="m-inline">ƯCLN(A(n), B(n))</span> phải là <b>ước dương của <code>|C|</code></b>!`,
      2: `<b>Công thức Đề 2 (Tìm giá trị lớn nhất của ƯCLN hai đa thức bậc nhất/hai theo n):</b> Khử <code>n</code> để tìm hằng số giới hạn <code>|C|</code>, sau đó <b>bắt buộc chỉ ra một giá trị nguyên cụ thể của <code>n</code></b> để ƯCLN thực sự đạt bằng <code>|C|</code>!`,
      3: `<b>Định lý Vàng Đề 3 (ƯCLN của hai số dạng aᵐ − 1 hoặc toàn chữ số 1):</b> <span class="m-inline">ƯCLN(aᵐ − 1, aⁿ − 1) = a<sup>ƯCLN(m, n)</sup> − 1</span> (hệ quả: ƯCLN của số gồm <code>m</code> chữ số 1 và <code>n</code> chữ số 1 là số gồm <code>ƯCLN(m, n)</code> chữ số 1!).`,
      4: `<b>Công thức Đề 4 (Đếm bước thuật toán Euclid &amp; Dãy Fibonacci — Định lý Lamé):</b> Cặp số nhỏ nhất khiến thuật toán Euclid tốn đúng <code>k</code> phép chia chính là hai số Fibonacci liên tiếp <span class="m-inline">(F<sub>k+2</sub>, F<sub>k+1</sub>)</span>!`
    }
  };

  F[302] = {
    name: 'Thủ Thuật Phân Tích Nhân Tử Yêu Thích Của Simon (SFFT — Complete the Rectangle)',
    formulaHtml: `xy + ax + by = c &nbsp;⟺&nbsp; (x + b)(y + a) = c + ab &nbsp;;&nbsp; kxy + ax + by = c &nbsp;⟺&nbsp; (kx + b)(ky + a) = kc + ab`,
    symbolsHtml: `<code>x, y</code> là các ẩn nguyên cần tìm; <code>a, b, c, k</code> là các hệ số nguyên đã biết (<code>k ≠ 0</code>).`,
    operationHtml: `<b>Bản chất phép tính ("Bù góc hình chữ nhật"):</b> Tưởng tượng một hình chữ nhật chia làm 4 ô bởi hai cạnh <code>(x + b)</code> và <code>(y + a)</code>: ba ô đầu có diện tích là <code>xy</code>, <code>ax</code> và <code>by</code> — chỉ còn thiếu đúng <b>ô góc nhỏ <code>a · b</code></b> là khép kín thành hình chữ nhật hoàn chỉnh! Cộng bù <code>ab</code> vào cả hai vế (hoặc nhân cả phương trình với hệ số <code>k</code> của <code>xy</code> trước rồi cộng <code>ab</code>) biến tổng 3 hạng tử rời rạc thành <b>tích hai ngoặc bằng hằng số</b>, đưa bài toán vô hạn về việc xét hữu hạn các cặp ước của <code>kc + ab</code>!`,
    applicationsHtml: `<b>• Thiết kế Thấu kính Quang học &amp; Mạch Điện trở Song song:</b> Phương trình tiêu cự thấu kính mỏng và điện trở tương đương <span class="m-inline">1/R₁ + 1/R₂ = 1/R</span> có dạng chính xác của SFFT <span class="m-inline">(R₁ − R)(R₂ − R) = R²</span>!<br/><b>• Phân tích Đa thức Đại số Máy tính &amp; Tối ưu Hóa Hình học Rời rạc.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Phương trình phân thức đơn vị 1/x + 1/y = 1/n):</b> Quy đồng <span class="m-inline">xy − nx − ny = 0 ⇔ (x − n)(y − n) = n²</span>; số nghiệm nguyên dương chính là <span class="m-inline">τ(n²)</span>!`,
      2: `<b>Công thức Đề 2 (Hệ số k·xy khác 1):</b> Nhân cả hai vế với <code>k</code> trước: <span class="m-inline">k²xy + kax + kby = kc ⇔ (kx + b)(ky + a) = kc + ab</span> (nhớ lọc các ước sao cho <code>kx + b − b</code> chia hết cho <code>k</code>!).`,
      3: `<b>Công thức Đề 3 (Ẩn mũ hoặc ẩn phụ đặt đưa về SFFT):</b> Đặt ẩn phụ để quy biểu thức đối xứng/bậc cao về dạng tích bù góc <span class="m-inline">(U + b)(V + a) = Hằng số</span>.`,
      4: `<b>Công thức Đề 4 (Tìm cực trị x + y hoặc x·y trên nghiệm nguyên SFFT):</b> Trên tích hai thừa số dương không đổi <span class="m-inline">U · V = M</span>, tổng <span class="m-inline">U + V</span> đạt <b>lớn nhất</b> khi hai ước lệch xa nhau nhất <code>(1, M)</code> và <b>nhỏ nhất</b> khi hai ước sát gần <span class="m-inline">√M</span> nhất!`
    }
  };

  F[305] = {
    name: 'Bất Đẳng Thức AM-GM (Cauchy), BĐT Cộng Mẫu Cauchy–Schwarz & Kỹ Thuật Chọn Điểm Rơi',
    formulaHtml: `${frac('a + b', '2')} ≥ √ab &nbsp;(a, b ≥ 0) &nbsp;;&nbsp; ${frac('x²', 'u')} + ${frac('y²', 'v')} ≥ ${frac('(x + y)²', 'u + v')} &nbsp;(u, v &gt; 0)`,
    symbolsHtml: `Dấu <code>"="</code> trong AM-GM xảy ra <b>khi và chỉ khi</b> <code>a = b</code>; dấu <code>"="</code> trong BĐT Cộng mẫu (Cauchy–Schwarz dạng Engel / Titu) xảy ra <b>khi và chỉ khi</b> tỉ số <span class="m-inline">x/u = y/v</span>.`,
    operationHtml: `<b>Bản chất phép tính (Nghệ thuật Chọn Điểm Rơi Biên!):</b> Mọi đánh giá AM-GM bản chất đều bắt nguồn từ sự thật hiển nhiên <span class="m-inline">(√a − √b)² ≥ 0</span>! Cái bẫy lớn nhất khiến học sinh trượt điểm câu cuối đề thi HSG/Chuyên là áp dụng vội <span class="m-inline">x + 1/x ≥ 2</span> khi điều kiện đề bài ép <code>x ≥ 2</code> (dấu <code>"="</code> tại <code>x = 1</code> không bao giờ xảy ra!). Giải pháp chuẩn mực là <b>Dự đoán điểm rơi tại biên <code>x = x₀</code></b> rồi tách hệ số <span class="m-inline">α·x + 1/x</span> sao cho hai số hạng bằng nhau đúng tại <code>x₀</code> (<span class="m-inline">α·x₀ = 1/x₀ ⇒ α = 1/x₀²</span>), phần dư còn lại đánh giá đơn điệu theo biên!`,
    applicationsHtml: `<b>• Tối ưu Hóa Kinh tế, Thiết kế Chi phí Tối thiểu &amp; Cơ học Kết cấu:</b> Tìm kích thước lon nước giải khát, bồn chứa nhiên liệu tốn ít kim loại nhất với thể tích cho trước.<br/><b>• Huấn luyện Trí tuệ Nhân tạo (Hàm Mất mát Lồi &amp; Phân kỳ KL):</b> Đảm bảo nghiệm tối ưu toàn cục tồn tại và đạt tại điểm cân bằng gradient bằng 0.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Ghép nghịch đảo khử ẩn khi điểm rơi đạt tự do):</b> <span class="m-inline">a·(x − c) + ${frac('b', 'x − c')} ≥ 2√ab</span> (với <code>x &gt; c</code>, đạt tại <span class="m-inline">(x − c)² = b/a</span>).`,
      2: `<b>Công thức Đề 2 (Tách hệ số chọn điểm rơi tại biên x ≥ m &gt; 1):</b> Muốn cực tiểu <span class="m-inline">x + ${frac('k', 'x')}</span> với <span class="m-inline">x ≥ m &gt; √k</span>, tách: <span class="m-inline">(${frac('k', 'm²')}x + ${frac('k', 'x')}) + (1 − ${frac('k', 'm²')})x ≥ ${frac('2k', 'm')} + (1 − ${frac('k', 'm²')})m = m + ${frac('k', 'm')}</span>!`,
      3: `<b>Công thức Đề 3 (BĐT Cộng mẫu Engel khi biết tổng a + b = S):</b> Ghép <span class="m-inline">${frac('1', 'a')} + ${frac('1', 'b')} ≥ ${frac('4', 'a + b')}</span> và tách điểm rơi cân đối tại <code>a = b = S/2</code>.`,
      4: `<b>Công thức Đề 4 (Liên hệ bậc hai a² + b² + c² và ab + bc + ca):</b> <span class="m-inline">(a + b + c)² = (a² + b² + c²) + 2(ab + bc + ca)</span> và <span class="m-inline">3(a² + b² + c²) ≥ (a + b + c)² ≥ 3(ab + bc + ca)</span>.`
    }
  };

  F[303] = {
    name: 'Định Lý Ceva, Menelaus & Phương Pháp Tâm Tỉ Cự (Mass Points)',
    formulaHtml: `Ceva:  ${frac('DB', 'DC')}·${frac('EC', 'EA')}·${frac('FA', 'FB')} = 1 &nbsp;;&nbsp; Mass Points:  m<sub>B</sub>·BD = m<sub>C</sub>·CD ⟹ m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub>`,
    symbolsHtml: `<code>AD, BE, CF</code> là 3 đường thẳng nối từ đỉnh tam giác tới cạnh đối diện (các đường <i>Cevian</i>) đồng quy tại điểm <code>P</code>; <code>m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub></code> là khối lượng giả định đặt tại 3 đỉnh sao cho <code>P</code> trở thành trọng tâm cân bằng của hệ.`,
    operationHtml: `<b>Bản chất phép tính (Cơ học Archimedes giải Hình học phẳng trong 20 giây!):</b> Thay vì kẻ 3–4 đường thẳng song song phụ rất dễ nhầm tỉ số, hãy đặt các quả nặng <code>m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub></code> lên 3 đỉnh tam giác sao cho từng cạnh cân bằng tại chân đường đồng quy (<code>Khối lượng × Cánh tay đòn = Hằng số</code>)! Khi đó điểm đồng quy <code>P</code> chính là tâm khối của toàn hệ, nên trên đường nối từ đỉnh <code>A</code> qua <code>P</code> tới điểm chia <code>D</code> (mang tổng khối lượng <code>m<sub>D</sub> = m<sub>B</sub> + m<sub>C</sub></code>), ta đọc ra ngay lập tức tỉ số đoạn thẳng trên đường đồng quy: <b><code>AP / PD = (m<sub>B</sub> + m<sub>C</sub>) / m<sub>A</sub></code></b>!`,
    applicationsHtml: `<b>• Kỹ thuật Hàng không Vũ trụ &amp; Cân bằng Trọng tâm Tàu/Máy bay:</b> Tính tâm khối (Center of Mass) của hệ nhiều khoang nhiên liệu và hàng hóa.<br/><b>• Đồ họa Máy tính (Nội suy Phong / Gouraud Shading &amp; Lưới Bézier):</b> Trọng số Barycentric tại điểm <code>P</code> chính là tỉ lệ khối lượng chuẩn hóa <span class="m-inline">(m<sub>A</sub>, m<sub>B</sub>, m<sub>C</sub>)/(m<sub>A</sub>+m<sub>B</sub>+m<sub>C</sub>)</span>!`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Gán khối lượng Mass Points từ 2 tỉ số cạnh):</b> Chọn khối lượng đỉnh chung là BCNN để tránh phân số, tính hai đỉnh còn lại theo quy tắc đòn bẩy ngược, rồi suy ra cả tỉ số cạnh thứ 3 lẫn tỉ số đoạn cắt bên trong <span class="m-inline">AP / PD = (m<sub>B</sub> + m<sub>C</sub>) / m<sub>A</sub></span>!`,
      2: `<b>Công thức Đề 2 (Định lý Ceva &amp; Tỉ số Diện tích Cộng tính Van Aubel):</b> <span class="m-inline">${frac('AP', 'PD')} = ${frac('AE', 'EC')} + ${frac('AF', 'FB')}</span>!`,
      3: `<b>Công thức Đề 3 (Chuyển từ tỉ số Mass Points sang tỉ số Diện tích tam giác con):</b> <span class="m-inline">${frac('S<sub>△PBC</sub>', 'S<sub>△ABC</sub>')} = ${frac('PD', 'AD')} = ${frac('m<sub>A</sub>', 'm<sub>A</sub> + m<sub>B</sub> + m<sub>C</sub>')}</span>!`,
      4: `<b>Công thức Đề 4 (Định lý Routh tổng quát cho 3 đường Cevian không đồng quy với tỉ số x, y, z):</b> <span class="m-inline">${frac('S<sub>lõi</sub>', 'S<sub>△ABC</sub>')} = ${frac('(xyz − 1)²', '(xy + y + 1)(yz + z + 1)(zx + x + 1)')}</span>.`
    }
  };

  F[310] = {
    name: 'Hình Học Gấp Giấy Origami (Định Lý Haga), Trung Trực Đối Xứng & Tổng Góc Đa Giác Sao',
    formulaHtml: `Gấp đỉnh  A  trùng  A' &nbsp;⟺&nbsp; Nếp gấp  d  là đường trung trực của  AA'`,
    symbolsHtml: `Mọi đoạn thẳng và góc ở mép giấy được gập lên đều <b>bảo toàn nguyên vẹn độ dài và số đo góc</b> qua trục đối xứng là đường nếp gấp <code>d</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Hai vũ khí vàng của Origami:</b> (a) Nếu điểm <code>A</code> gập trùng lên <code>A'</code> thì nếp gấp <code>EF</code> vuông góc với <code>AA'</code> tại trung điểm của <code>AA'</code>; (b) Nếu gập góc vuông <code>90°</code> của tờ giấy chạm vào cạnh đối diện (Định lý Haga), hai tam giác vuông hai bên góc chạm có tổng hai góc nhọn bằng <code>90°</code> nên <b>luôn đồng dạng với nhau</b>, cho kết quả hữu tỉ tuyệt đẹp!<br/>2. <b>Góc ngoài &amp; Phép quay bút (Turtle Turning Angle):</b> Tổng góc ở các đỉnh ngôi sao <code>n</code> cánh tính nhanh nhất bằng cách đếm xem cây bút vẽ khép kín ngôi sao đã quay trọn <b>bao nhiêu vòng <code>360°</code></b>!`,
    applicationsHtml: `<b>• Kỹ thuật Vũ trụ NASA (Kính viễn vọng James Webb &amp; Cánh buồm Mặt trời Miura-ori):</b> Gấp gương và tấm pin khổng lồ vào khoang tên lửa nhỏ rồi bung mở tự động ngoài quỹ đạo.<br/><b>• Y sinh học (Stent mạch vành tự bung) &amp; Thiết kế Túi khí An toàn Ô tô (Airbag Folding Algorithms).</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Gập 2 đỉnh đối diện của hình chữ nhật a × b trùng nhau — a &gt; b):</b> Nếp gấp là trung trực của đường chéo <span class="m-inline">√(a² + b²)</span>; dùng Pythagoras <span class="m-inline">x² = (a − x)² + b²</span> và đồng dạng suy ra độ dài nếp gấp <span class="m-inline">EF = ${frac('b', 'a')}√(a² + b²)</span>!`,
      2: `<b>Định lý Haga Đề 2 (Gập đỉnh góc vuông chạm trung điểm cạnh hình vuông cạnh a):</b> Tam giác vuông chính có tỉ lệ vàng Pythagoras <b><code>3 : 4 : 5</code></b> (cạnh <code>3a/8, a/2, 5a/8</code>)!`,
      3: `<b>Công thức Đề 3 (Tổng góc ở đỉnh ngôi sao n cánh bước nhảy k):</b> <span class="m-inline">∑ ∠đỉnh = (n − 2k) · 180°</span> (ví dụ sao 5 cánh bước 2: <code>180°</code>; sao 7 cánh bước 2: <code>540°</code>, bước 3: <code>180°</code>).`,
      4: `<b>Công thức Đề 4 (Tam giác tù từ n đỉnh đa giác đều nội tiếp đường tròn):</b> Tam giác nội tiếp là tam giác tù khi và chỉ khi cả 3 đỉnh nằm trọn về <b>một phía của một đường kính</b> (tâm đường tròn nằm ngoài tam giác)!`
    }
  };

  F[314] = {
    name: 'Đặt Trưng Đồ Thị Phẳng & Đa Diện Lồi Euler (V − E + F = 2) & Công Thức Dây Cung Moser',
    formulaHtml: `V − E + F = 2  (liên thông phẳng) &nbsp;;&nbsp; R<sub>Moser</sub>(n) = 1 + ${binom('n', '2')} + ${binom('n', '4')}`,
    symbolsHtml: `<code>V</code> (Vertices) là số đỉnh; <code>E</code> (Edges) là số cạnh/cung; <code>F</code> (Faces) là tổng số miền phẳng (tính cả 1 miền vô hạn bên ngoài đồ thị phẳng, hoặc tổng số mặt của đa diện lồi 3D); trong bài toán Moser, <code>R(n)</code> là số miền bên trong hình tròn chia bởi các dây cung nối <code>n</code> điểm trên đường tròn (không có 3 dây đồng quy).`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Định lý Euler:</b> Bắt đầu từ 1 cây khung có <code>E = V − 1</code> cạnh và chưa có chu trình nào (<code>F = 1</code> miền ngoài), ta có <code>V − (V − 1) + 1 = 2</code>. Cứ mỗi khi nối thêm 1 cạnh mới không cắt cạnh cũ, <code>E</code> tăng <code>+1</code> và cạnh đó chia đôi đúng 1 miền thành 2 miền làm <code>F</code> cũng tăng <code>+1</code> ⇒ hiệu <code>V − E + F = 2</code> <b>bất biến tuyệt đối</b>!<br/>2. <b>Cảnh báo cú lừa quy nạp Moser:</b> Với <code>n = 1, 2, 3, 4, 5</code> thì <code>R(n) = 1, 2, 4, 8, 16</code>, nhưng tại <code>n = 6</code> đáp số là <b><code>31</code> chứ không phải <code>32</code></b>! Công thức thật là tổng nhị thức bậc 4 <span class="m-inline">1 + C(n,2) + C(n,4)</span> suy trực tiếp từ <code>V − E + F = 2</code>!`,
    applicationsHtml: `<b>• Thiết kế Bo mạch Điện tử In (PCB Routing) &amp; Vi mạch Chip:</b> Kiểm tra đồ thị mạch có thể in trên 1 lớp phẳng không giao chéo dây hay không (<span class="m-inline">E ≤ 3V − 6</span>).<br/><b>• Hóa học Phân tử Fullerene C₆₀ (Giải Nobel Hóa học) &amp; Mái vòm Trắc địa:</b> Công thức Euler chứng minh mọi quả bóng đá / lồng carbon ghép từ lục giác và ngũ giác <b>bắt buộc phải có đúng 12 mặt ngũ giác</b>!`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Đa diện lồi ghép từ p mặt ngũ giác &amp; h mặt lục giác, mỗi đỉnh bậc 3 — Bóng đá C₆₀):</b> Từ <span class="m-inline">3V = 2E = 5p + 6h</span> và <span class="m-inline">V − E + (p + h) = 2</span> khử sạch <code>h</code> thu được bất biến <b><code>p = 12</code> mặt ngũ giác</b>!`,
      2: `<b>Bất đẳng thức Đồ thị Phẳng Đề 2 (Số cạnh tối đa không giao nhau với V ≥ 3 đỉnh):</b> Mỗi mặt bị bao bởi ít nhất 3 cạnh nên <span class="m-inline">2E ≥ 3F = 3(2 − V + E) ⇔ E<sub>max</sub> = 3V − 6</span>!`,
      3: `<b>Công thức Moser Đề 3 (Chia hình tròn bằng dây cung nối n điểm tổng quát):</b> Số giao điểm trong là <span class="m-inline">V<sub>trong</sub> = ${binom('n', '4')}</span> (cứ 4 điểm trên biên tạo đúng 1 giao điểm chéo!) ⇒ số miền trong hình tròn là <span class="m-inline">R(n) = 1 + ${binom('n', '2')} + ${binom('n', '4')}</span>!`,
      4: `<b>Công thức Đề 4 (Cắt góc đa diện lồi 3D &amp; Bắt tay cạnh–đỉnh):</b> Kết hợp <span class="m-inline">V − E + F = 2</span> với đẳng thức đếm hai chiều <span class="m-inline">2E = ∑ (số cạnh của từng mặt) = ∑ (bậc của từng đỉnh)</span>!`
    }
  };

  F[307] = {
    name: 'Đếm Phần Bù, Phân Hoạch Trường Hợp Rời Nhau & Công Thức Hoán Vị Mất Trật Tự Dₙ (!n)',
    formulaHtml: `|A| = |Ω| − |<span class="m-bar">A</span>| &nbsp;;&nbsp; Dₙ = n! ∑<sub>k=0..n</sub> ${frac('(−1)ᵏ', 'k!')} &nbsp;;&nbsp; Dₙ = (n − 1)(D<sub>n−1</sub> + D<sub>n−2</sub>)`,
    symbolsHtml: `<code>Dₙ</code> (còn ký hiệu <code>!n</code>) là số hoán vị của <code>{1, 2, ..., n}</code> không có bất kỳ phần tử nào nằm đúng vị trí ban đầu của nó (<code>pᵢ ≠ i</code> với mọi <code>i</code>): <code>D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Đếm phần bù (Complementary Counting):</b> Khi điều kiện chứa từ <i>"có ít nhất một..."</i>, đếm trực tiếp rất dễ trùng lặp (vì trường hợp có 2, có 3 chồng lấn nhau!). Ngược lại, mệnh đề phủ định <i>"không có cái nào..."</i> chỉ là một tích quy tắc nhân cực gọn!<br/>2. <b>Hoán vị mất trật tự (Derangements):</b> Được xây dựng từ Bao hàm – Loại trừ trên <code>n</code> tập điểm bất động, hoặc từ truy hồi thông minh: phần tử <code>1</code> chọn vị trí <code>k</code> (<code>n − 1</code> cách); nếu <code>k</code> nhảy trả về vị trí <code>1</code> thì còn <code>D<sub>n−2</sub></code>, nếu <code>k</code> cấm về vị trí <code>1</code> thì còn <code>D<sub>n−1</sub></code>!`,
    applicationsHtml: `<b>• Kiểm định Bảo mật Mật khẩu &amp; Ghép đôi Trao quà Ẩn danh (Secret Santa):</b> Tính xác suất không ai bốc trúng tên chính mình (<span class="m-inline">Dₙ / n! → 1/e ≈ 36.79%</span> hội tụ siêu nhanh ngay từ <code>n ≥ 5</code>!).<br/><b>• Thuật toán Đánh giá Rủi ro Trùng khóa Mạng.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Đếm cấu hình có ĐÚNG 1 chẵn &amp; ĐÚNG 1 nguyên tố trên tập {1..9}):</b> Tách phần tử bản lề duy nhất <b><code>{2}</code></b> (vừa chẵn vừa nguyên tố) thành 2 nhánh rời nhau: Nhánh có chữ số <code>2</code> (các ô còn lại thuộc <code>{1, 9}</code>) + Nhánh không có <code>2</code>!`,
      2: `<b>Công thức Đề 2 (Hiệu hai bình phương là tích 2 số nguyên tố):</b> <span class="m-inline">k² − 1 = (k − 1)(k + 1)</span> là tích đúng 2 số nguyên tố (với <code>k &gt; 2</code>) khi và chỉ khi <code>(k − 1, k + 1)</code> đều là <b>cặp số nguyên tố sinh đôi</b>!`,
      3: `<b>Công thức Đề 3 (Đếm tam giác cân không trùng tam giác đều):</b> Phân hoạch chặt thành 2 nhánh rời nhau: Nhánh 1 <code>(L, L, b)</code> với <code>1 ≤ b ≤ L</code> (đã gồm tam giác đều) + Nhánh 2 <code>(a, a, L)</code> với <code>L/2 &lt; a ≤ L − 1</code>!`,
      4: `<b>Công thức Đề 4 (Hoán vị mất trật tự Dₙ):</b> <span class="m-inline">D₁ = 0,  D₂ = 1,  D₃ = 2,  D₄ = 9,  D₅ = 44</span> theo công thức <span class="m-inline">Dₙ = n · D<sub>n−1</sub> + (−1)ⁿ</span>.`
    }
  };

  F[308] = {
    name: 'Cực Trị Thống Kê Trung Vị (Median), Bất Đẳng Thức Tổ Hợp Sperner & Đánh Giá Chặn Hai Chiều',
    formulaHtml: `Trung vị dãy  2m+1  số sắp tăng  a₁ ≤ ··· ≤ a<sub>2m+1</sub>  là  a<sub>m+1</sub> &nbsp;;&nbsp; |ℱ<sub>Sperner</sub>|<sub>max</sub> = ${binom('n', '⌊n/2⌋')}`,
    symbolsHtml: `Trung vị (Median) là phần tử đứng chính giữa sau khi sắp xếp; họ Sperner (antichain) là họ các tập con của tập <code>n</code> phần tử sao cho không có tập con nào chứa trọn tập con khác.`,
    operationHtml: `<b>Bản chất phép tính (Hai bước bắt buộc của mọi bài Toán Cực trị Rời rạc):</b><br/>• <b>Bước 1 — Chứng minh Cận (Bound):</b> Muốn cực tiểu hóa trung vị <code>M</code>, ta đẩy mọi phần tử đứng trước/bên dưới <code>M</code> xuống các giá trị nhỏ nhất khả dĩ; muốn cực đại hóa trung vị <code>M</code>, ta đẩy mọi phần tử đứng trên <code>M</code> lên sát trần lớn nhất khả dĩ!<br/>• <b>Bước 2 — Chỉ ra Cấu hình Đạt dấu "=" (Construction):</b> Một lời giải cực trị Olympiad chỉ được điểm tối đa khi vừa chứng minh không thể tốt hơn <code>M₀</code>, vừa <b>xây dựng tường minh một bảng số / tập hợp</b> thực sự đạt giá trị <code>M₀</code>!`,
    applicationsHtml: `<b>• Xử lý Ảnh Chống nhiễu (Median Filter) &amp; Khoa học Dữ liệu Kinh tế:</b> Dùng trung vị và trung vị-của-trung vị (thuật toán chọn phần tử thời gian tuyến tính <code>O(n)</code> BFPRT) để miễn nhiễm với các điểm dữ liệu nhiễu đột biến.<br/><b>• Thiết kế Mã Nhị phân Độc lập &amp; Phân quyền Bảo mật Đa cấp (Định lý Sperner).</b>`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Cực tiểu của Trung vị các Trung vị bảng lẻ (2r+1)×(2c+1)):</b> Để trung vị chung là <code>M</code>, cần ít nhất <code>r + 1</code> hàng có trung vị <code>≤ M</code>, và mỗi hàng đó cần ít nhất <code>c + 1</code> phần tử <code>≤ M</code> ⇒ tốn tối thiểu <span class="m-inline">(r + 1)(c + 1)</span> số nhỏ nhất, suy ra <span class="m-inline">M<sub>min</sub> = (r + 1)(c + 1)</span>!`,
      2: `<b>Định lý Sperner Đề 2 (Họ tập con lớn nhất đôi một không bao hàm nhau từ n phần tử):</b> Đạt cực đại khi chọn tất cả các tập con cùng kích thước ở tầng giữa <span class="m-inline">k = ⌊n/2⌋</span>, số lượng là <span class="m-inline">${binom('n', '⌊n/2⌋')}</span>!`,
      3: `<b>Quy tắc Đề 3 (Chèn thêm phần tử x vào dãy làm dịch chuyển Trung vị &amp; Trung bình cộng):</b> Khi <code>x</code> chèn qua bên trái/phải điểm giữa, trung vị bị kẹp bởi hai phần tử trung tâm của dãy cũ ⇒ chỉ cần xét 3 miền vị trí của <code>x</code>!`,
      4: `<b>Quy tắc Đề 4 (Cực đại của Trung vị các Trung vị bảng 1..N với N = (2r+1)(2c+1)):</b> Theo đối xứng đảo thứ tự <span class="m-inline">x ↔ N + 1 − x</span>, cần ít nhất <span class="m-inline">(r + 1)(c + 1)</span> phần tử <code>≥ M</code> ⇒ <span class="m-inline">M<sub>max</sub> = N + 1 − (r + 1)(c + 1)</span>!`
    }
  };

  F[306] = {
    name: 'Lý Thuyết Trò Chơi Tổ Hợp Đầy Đủ Thông Tin: Vị Trí Thắng/Thua (W/L), Bất Biến Mod & Tổng XOR Nim',
    formulaHtml: `Bốc  1..k  sỏi:  N ∈ L ⟺ N ≡ 0  (mod  k + 1) &nbsp;;&nbsp; Nim nhiều đống:  N ∈ L ⟺ x₁ ⊕ x₂ ⊕ ··· ⊕ xₘ = 0`,
    symbolsHtml: `<code>W</code> (Winning / N-position) là trạng thái mà người sắp đi có ít nhất 1 nước ép đối phương rơi vào <code>L</code>; <code>L</code> (Losing / P-position — "Tử huyệt") là trạng thái mà <b>mọi nước đi hợp lệ</b> đều dẫn sang <code>W</code> (và trạng thái kết thúc hết nước đi thuộc <code>L</code> nếu ai bốc viên cuối thắng).`,
    operationHtml: `<b>Bản chất phép tính (Quy nạp ngược từ đích &amp; Chiến lược Đối xứng / Bù chu kỳ):</b><br/>• Mọi trò chơi không hòa, hữu hạn bước đều phân hoạch duy nhất thành hai tập <code>W</code> và <code>L</code> bằng cách đánh dấu ngược từ trạng thái <code>0</code>.<br/>• Chiến thuật tất thắng luôn là một <b>bất biến giữ đối thủ ở tập <code>L</code></b>: nếu đối phương bốc <code>a</code> viên, ta bốc bù <code>(k + 1 − a)</code> viên để tổng hai lượt luôn chia hết cho <code>k + 1</code>; trên bàn đối xứng tâm, ta đi nước đối xứng qua tâm; trên nhiều đống sỏi Nim tự do (Định lý Bouton), ta đi nước đưa tổng <b>XOR nhị phân</b> về <code>0</code>!`,
    applicationsHtml: `<b>• Trí tuệ Nhân tạo Cờ Vua / Cờ Vây (AlphaZero, Cây Minimax &amp; Quy hoạch Động Trạng thái):</b> Phân tích ngược từ tàn cuộc (Endgame Tablebases) để tìm nước đi tất thắng tối ưu.<br/><b>• Kinh tế học Đấu giá &amp; Thiết kế Giao thức Đồng thuận Chống gian lận (Game Theory).</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Trò chơi Bốc 1..k viên, bốc viên cuối thắng):</b> Chu kỳ tử huyệt là <span class="m-inline">m = k + 1</span>; người đi trước thắng ⇔ <span class="m-inline">N mod (k + 1) = r ≠ 0</span>, và nước đi đầu tiên duy nhất là bốc đúng <b><code>r</code> viên</b>!`,
      2: `<b>Định lý Bouton Đề 2 (Trò chơi Nim nhiều đống x₁, x₂, ...):</b> Với 2 đống sỏi, <span class="m-inline">x₁ ⊕ x₂ = 0 ⇔ x₁ = x₂</span> (chiến thuật sao chép cân bằng hai đống); tổng quát <span class="m-inline">m</span> đống là đưa <span class="m-inline">x₁ ⊕ ··· ⊕ xₘ = 0</span>!`,
      3: `<b>Công thức Đề 3 (Trò chơi bẻ thanh sô-cô-la m × n từng nhát thẳng, ai hết nước đi thua):</b> Bất biến số mảnh tăng <code>+1</code> mỗi lượt ⇒ tổng số lượt cố định bằng <span class="m-inline">m·n − 1</span>: nếu <code>m·n − 1</code> lẻ thì người đi trước luôn thắng, nếu chẵn thì người đi sau luôn thắng!`,
      4: `<b>Công thức Đề 4 (Tập nước đi hạn chế S — ví dụ lũy thừa 2ᵏ):</b> Tìm mô-đun nhỏ <code>m</code> sao cho không phần tử nào của <code>S</code> chia hết cho <code>m</code> (với <span class="m-inline">S = {2ᵏ}</span> thì <span class="m-inline">2ᵏ mod 3 ∈ {1, 2} ≠ 0</span> ⇒ mọi bội của <code>3</code> đều là Tử huyệt <code>L</code>!).`
    }
  };

  F[313] = {
    name: 'Nguyên Lý Phần Tử Cực Hạn (Extremal Principle — Trường Phái Vòng Tròn Toán Nga)',
    formulaHtml: `Chọn  x<sup>*</sup> = argmin<sub>x ∈ S</sub> f(x)  hoặc  argmax<sub>x ∈ S</sub> f(x) &nbsp;⟹&nbsp; Mọi biến đổi làm giảm  f  dưới  f(x<sup>*</sup>)  đều mâu thuẫn!`,
    symbolsHtml: `<code>S</code> là một tập hợp <b>hữu hạn</b> khác rỗng các cấu hình/đối tượng (hoặc một tập hợp các số nguyên dương, vốn luôn tồn tại phần tử nhỏ nhất theo Nguyên lý Sắp thứ tự tốt!).`,
    operationHtml: `<b>Bản chất phép tính ("Bắt lấy kẻ đứng đầu hàng!"):</b> Khi đề toán có hàng nghìn đối tượng đan chéo phức tạp (như đồ thị giải đấu mọi cặp đều đấu với nhau, các điểm trên mặt phẳng, hay các con số đứng quanh vòng tròn), nếu chọn một phần tử ngẫu nhiên ta không biết gì về nó. Nhưng nếu trong một tập hữu hạn ta <b>chọn ngay phần tử CỰC ĐẠI hoặc CỰC TIỂU</b> (người thắng nhiều trận nhất, khoảng cách nhỏ nhất, đường đi có tổng chiều dài ngắn nhất...), thì ngay lập tức ta có hàng loạt bất đẳng thức một chiều <code>f(x) ≥ f(x<sub>min</sub>)</code> khóa chặt các phần tử lân cận, buộc cấu hình phải bộc lộ cấu trúc hoặc sinh mâu thuẫn!`,
    applicationsHtml: `<b>• Thiết kế Thuật toán Đồ thị &amp; Tối ưu Tổ hợp (Cây khung nhỏ nhất Prim/Kruskal, Đường đi ngắn nhất Dijkstra, Ghép cặp Ổn định Gale–Shapley):</b> Chứng minh tính đúng đắn bằng cách xét cạnh nhỏ nhất hoặc cấu hình giao chéo cực tiểu.<br/><b>• Vật lý Nguyên lý Tác dụng Tối thiểu Maupertuis–Hamilton.</b>`,
    examFormulas: {
      1: `<b>Định lý Vua Đồ thị Giải đấu Đề 1 (Tournament King):</b> Trong giải đấu vòng tròn 1 lượt không hòa, <b>người có số trận thắng nhiều nhất</b> luôn là một "Vị Vua" (thắng trực tiếp hoặc thắng bắc cầu 2 bước tới mọi đấu thủ khác)!`,
      2: `<b>Quy tắc Đề 2 (Số lẻ 2k + 1 người đứng khoảng cách đôi một phân biệt — Bắn vào người gần nhất):</b> Xét <b>cặp có khoảng cách nhỏ nhất toàn trường</b> <code>(A, B)</code>: hai bạn này chắc chắn bắn chéo nhau! Nếu có người thứ 3 bắn vào họ thì phần còn lại thiếu đạn; nếu không ai bắn vào họ thì bỏ cặp này quy nạp lùi về <code>2k − 1</code> người ⇒ luôn có ít nhất 1 người khô!`,
      3: `<b>Quy tắc Đề 3 (Khử giao chéo hình học bằng Đường nối có Tổng độ dài Nhỏ nhất):</b> Trong hữu hạn cách ghép cặp <code>n</code> điểm đỏ với <code>n</code> điểm xanh, cách ghép có <b>tổng độ dài các đoạn thẳng nhỏ nhất</b> không thể có 2 đoạn nào cắt nhau (vì theo BĐT tam giác, gỡ chéo <code>AC + BD &lt; AB + CD</code> sẽ làm tổng ngắn hơn nữa!).`,
      4: `<b>Quy tắc Đề 4 (Chia tập hợp giảm số xung đột — Phương pháp Cực trị Tổ hợp):</b> Chọn phân hoạch làm <b>cực tiểu hóa tổng số cạnh cùng màu</b>: khi đó mỗi đỉnh đều có số láng giềng khác màu <code>≥</code> số láng giềng cùng màu (nếu không, chuyển đỉnh đó sang nhóm kia sẽ làm số xung đột giảm thêm!).`
    }
  };

  F[304] = {
    name: 'Xác Suất Hình Học (Geometric Probability) Trên Miền Liên Tục 1D & 2D',
    formulaHtml: `P(A) = ${frac('Độ đo miền thuận lợi  μ(A)', 'Độ đo không gian mẫu  μ(Ω)')} = ${frac('S(A)', 'S(Ω)')}  (2 chiều)  hoặc  ${frac('L(A)', 'L(Ω)')}  (1 chiều)`,
    symbolsHtml: `<code>Ω</code> là miền tọa độ biểu diễn mọi cặp/bộ biến ngẫu nhiên phân bố đều độc lập; <code>S(A), S(Ω)</code> là diện tích miền thỏa điều kiện và diện tích toàn bộ miền <code>Ω</code>.`,
    operationHtml: `<b>Bản chất phép tính (Biến Đại số Ngẫu nhiên thành Diện tích Hình học!):</b> Khi hai đại lượng thực <code>x, y</code> được chọn ngẫu nhiên liên tục trong đoạn <code>[0, T]</code>, có <b>vô số không đếm được</b> các giá trị thực nên không thể liệt kê trường hợp rời rạc! Thay vào đó, mỗi cặp <code>(x, y)</code> là một điểm phân bố đều trong hình vuông <code>Ω = [0, T] × [0, T]</code> diện tích <span class="m-inline">T²</span>. Các bất phương trình điều kiện (như <code>|x − y| ≤ d</code> hay <code>x + y ≤ c</code>) cắt hình vuông bằng các đường thẳng thành tam giác/lục giác dễ dàng tính diện tích trong tích tắc!`,
    applicationsHtml: `<b>• Phương pháp Mô phỏng Monte Carlo trong Vật lý Hạt nhân, Tài chính Định lượng &amp; AI:</b> Ước lượng tích phân nhiều chiều bằng xác suất hình học.<br/><b>• Kỹ thuật Viễn thông Chống xung đột Gói tin (Giao thức ALOHA / CSMA Wifi):</b> Tính xác suất hai trạm phát sóng trong cùng cửa sổ thời gian <code>Δt</code> không bị đè tín hiệu lên nhau!`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Bài toán Hẹn gặp trong khoảng [0, T], mỗi người chờ tối đa d phút):</b> Miền gặp nhau <code>|x − y| ≤ d</code> là hình vuông trừ 2 tam giác vuông góc cạnh <code>(T − d)</code> ⇒ <span class="m-inline">P = 1 − (1 − ${frac('d', 'T')})²</span>!`,
      2: `<b>Công thức Đề 2 (Xác suất x + y ≤ c hoặc x·y ≤ c trên hình chữ nhật [0, a] × [0, b]):</b> Vẽ đường thẳng biên <code>x + y = c</code> trên hệ trục <code>Oxy</code> và cẩn thận kiểm tra đường thẳng cắt cạnh nào của hình chữ nhật (tránh tính nhầm phần tam giác lòi ra ngoài hộp!).`,
      3: `<b>Công thức Đề 3 (Xác suất rút thẻ có Tích là số chẵn bằng Biến cố Phần bù):</b> Tích là số chẵn khi có ít nhất 1 thẻ chẵn; biến cố đối là <b>cả hai thẻ đều lẻ</b> ⇒ <span class="m-inline">P(tích chẵn) = 1 − P(toàn lẻ)</span>!`,
      4: `<b>Công thức Đề 4 (Bẻ que dài L tại 2 điểm ngẫu nhiên thành Tam giác):</b> Đặt 3 đoạn <code>x, y, L − x − y</code> trên tam giác đều tọa độ (Simplex): điều kiện 3 BĐT tam giác <code>x, y, L−x−y &lt; L/2</code> cắt đúng <b>tam giác trung bình</b> ở chính giữa có diện tích bằng <b><code>1/4</code></b>!`
    }
  };

  F[312] = {
    name: 'Tính Tuyến Tính Của Kỳ Vọng Toán Học E[∑ Xᵢ] = ∑ E[Xᵢ] & Biến Chỉ Thị 0–1',
    formulaHtml: `E[X₁ + X₂ + ··· + Xₙ] = E[X₁] + E[X₂] + ··· + E[Xₙ] &nbsp;(luôn đúng dù các  Xᵢ  phụ thuộc nhau!)`,
    symbolsHtml: `<code>E[X]</code> (Expected Value) là giá trị trung bình lý thuyết của biến ngẫu nhiên <code>X</code>; <b>Biến chỉ thị (Indicator)</b> <code>Iₐ</code> nhận giá trị <code>1</code> nếu sự kiện <code>A</code> xảy ra và <code>0</code> nếu không xảy ra, có tính chất thần kỳ: <b><code>E[Iₐ] = 1·P(A) + 0 = P(A)</code></b>!`,
    operationHtml: `<b>Bản chất phép tính ("Siêu năng lực" không cần độc lập!):</b> Nếu tính kỳ vọng <code>E[X] = ∑ k·P(X = k)</code> theo định nghĩa cho bài trả nhầm <code>n</code> chiếc mũ, ta phải tính toàn bộ phân phối hoán vị mất trật tự cực kỳ cồng kềnh. Nhưng nếu tách tổng số mũ đúng thành tổng các biến chỉ thị <span class="m-inline">X = I₁ + I₂ + ··· + Iₙ</span> (trong đó <code>Iₖ = 1</code> nếu người thứ <code>k</code> nhận đúng mũ của mình), thì dù các <code>Iₖ</code> phụ thuộc chặt vào nhau, <b>tính tuyến tính của kỳ vọng vẫn đúng tuyệt đối</b>! Vì mỗi người có xác suất <code>1/n</code> nhận đúng mũ nên <span class="m-inline">E[X] = n × (1/n) = 1</span> chỉ trong 1 dòng duy nhất!`,
    applicationsHtml: `<b>• Phân tích Thuật toán Ngẫu nhiên (QuickSort <code>O(n log n)</code>, Bảng Băm &amp; Cấu trúc Skip List):</b> Chứng minh số phép so sánh trung bình của QuickSort bằng cách gắn biến chỉ thị cho từng cặp phần tử.<br/><b>• Định phí Bảo hiểm, Thử nghiệm Lâm sàng &amp; Phân tích Hiệu quả Hệ thống (Coupon Collector).</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Kỳ vọng số điểm bất động của hoán vị ngẫu nhiên n phần tử):</b> <span class="m-inline">E[X] = ∑<sub>i=1..n</sub> P(pᵢ = i) = n · ${frac('1', 'n')} = 1</span> (với mọi <code>n ≥ 1</code>!).`,
      2: `<b>Công thức Đề 2 (Kỳ vọng số cặp kề nhau / số đoạn chạy Runs trên hàng hoặc vòng tròn):</b> Đặt biến chỉ thị <span class="m-inline">Iⱼ = 1</span> tại mỗi vị trí nối <code>j</code> rồi cộng xác suất cục bộ <span class="m-inline">∑ P(Iⱼ = 1)</span>.`,
      3: `<b>Công thức Đề 3 (Kỳ vọng số cực đại cục bộ "Đỉnh núi" lớn hơn 2 láng giềng trên vòng tròn n số phân biệt):</b> Trong mỗi bộ 3 vị trí kề nhau trên vòng tròn, xác suất số đứng giữa lớn nhất trong 3 số là đúng <code>1/3</code> ⇒ <span class="m-inline">E = n · ${frac('1', '3')} = ${frac('n', '3')}</span>!`,
      4: `<b>Công thức Đề 4 (Sưu tập đủ bộ n mẫu huy hiệu — Coupon Collector):</b> Khi đã có <code>k</code> mẫu, xác suất mở trúng mẫu mới là <span class="m-inline">p = (n − k)/n</span> nên thời gian chờ trung bình chặng đó là <span class="m-inline">1/p = n/(n − k)</span> ⇒ Tổng kỳ vọng <span class="m-inline">E[T] = n(1 + ${frac('1', '2')} + ··· + ${frac('1', 'n')})</span>!`
    }
  };

  F[309] = {
    name: 'Lôgic Mệnh Đề (SAT), Kẹp Mẫu Cấm Hiệp Sĩ – Kẻ Nói Dối & Thuật Toán Loại Trừ Cặp',
    formulaHtml: `(P ⟹ Q) ≡ (¬P ∨ Q) ≡ (¬Q ⟹ ¬P) &nbsp;;&nbsp; Người  X  nói  S &nbsp;⟺&nbsp; (X = T  ⟺  S  đúng)`,
    symbolsHtml: `<code>T</code> (True / Hiệp sĩ) luôn nói mệnh đề đúng; <code>F</code> (False / Kẻ nói dối) luôn nói mệnh đề sai; ký hiệu <code>¬S</code> là mệnh đề phủ định của <code>S</code> (chú ý phủ định của <i>"Tất cả đều..."</i> là <i>"Có ít nhất một người không..."</i> chứ không phải "Tất cả đều không"!).`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Dịch phát biểu thành phương trình tương đương Boole:</b> Người <code>A</code> phát biểu mệnh đề <code>S</code> nghĩa là giá trị chân lý của <code>A</code> và của <code>S</code> <b>luôn trùng nhau</b> (<code>A ⇔ S</code>). Nếu <code>A</code> nói "Cả hai người cạnh tôi đều là <code>F</code>", thì khi <code>A = T</code> suy ra hai bên là <code>F</code> (cấm mẫu <code>TT</code>); còn khi <code>A = F</code> thì mệnh đề phải sai, tức <b>ít nhất một trong hai người cạnh A là <code>T</code></b> (cấm mẫu <code>FFF</code>)!<br/>2. <b>Khử cặp bất đối xứng (Tournament Elimination):</b> Một câu hỏi giữa <code>A</code> và <code>B</code> tuy chưa chỉ ra ai đúng, nhưng luôn <b>loại chắc chắn ít nhất 1 trong 2 người</b> khỏi danh sách ứng viên!`,
    applicationsHtml: `<b>• Bộ Giải Thỏa Mãn Ràng Buộc (SAT Solvers) trong Kiểm chứng Chip Intel/AMD:</b> Phát hiện lỗi thiết kế mạch hàng triệu cổng logic trước khi đúc silicon.<br/><b>• Chẩn đoán Lỗi Hệ thống Phân tán (Byzantine Fault Tolerance) &amp; Thuật toán Tìm Đa số Boyer–Moore.</b>`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Kẹp số lượng T trên vòng tròn N người bằng Mẫu cấm cục bộ):</b> Cấm <code>[T, T]</code> cho cận trên <span class="m-inline">T ≤ ⌊N/2⌋</span>; cấm <code>[F, F, F]</code> (mỗi cụm 3 người liên tiếp có ≥ 1 chữ T) cho cận dưới <span class="m-inline">T ≥ ⌈N/3⌉</span>!`,
      2: `<b>Quy tắc Đề 2 (Mệnh đề tự quy chiếu số lượng trên N tấm thẻ):</b> Mệnh đề <i>"Có đúng k mệnh đề sai"</i> (với <code>k</code> khác nhau từng đôi) là các mệnh đề <b>xung đột đôi một</b> ⇒ chỉ có thể có <b>tối đa 1</b> mệnh đề đúng (kiểm tra cả trường hợp <code>0</code> mệnh đề đúng!).`,
      3: `<b>Quy tắc Đề 3 (Chuỗi khẳng định nối đuôi trên hàng dọc):</b> Gán ẩn Boole cho người đầu hàng <code>x₁ ∈ {T, F}</code> rồi suy diễn dây chuyền để kiểm tra tính nhất quán và đếm nghiệm.`,
      4: `<b>Thuật toán Đề 4 (Tìm "Ngôi sao / Celebrity" trong N người với số câu hỏi ít nhất):</b> Mỗi câu hỏi <i>"A có biết B không?"</i> luôn loại được chính xác 1 người (Có → loại A; Không → loại B) ⇒ chỉ cần <code>N − 1</code> câu hỏi tìm ứng viên duy nhất (cộng bước xác thực nếu chưa đảm bảo tồn tại)!`
    }
  };

  F[311] = {
    name: 'Lý Thuyết Đồ Thị: Bổ Đề Bắt Tay, Chu Trình Tam Giác Giải Đấu, Cây Khung & Định Lý Mantel–Turán',
    formulaHtml: `∑<sub>v ∈ V</sub> deg(v) = 2E &nbsp;;&nbsp; E<sub>cây</sub> = V − 1 &nbsp;;&nbsp; E<sub>không có K₃</sub> ≤ ⌊${frac('V²', '4')}⌋`,
    symbolsHtml: `<code>V</code> là số đỉnh, <code>E</code> là số cạnh; <code>deg(v)</code> là bậc của đỉnh <code>v</code> (số cạnh nối với <code>v</code>); đồ thị đầy đủ <code>n</code> đỉnh có <span class="m-inline">C(n, 2) = n(n−1)/2</span> cạnh; <code>K₃</code> là chu trình tam giác 3 đỉnh đôi một nối với nhau.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Đếm hai chiều cạnh–đỉnh (Handshaking Lemma):</b> Mỗi cạnh (hoặc mỗi ván cờ) luôn có đúng 2 đầu mút (và đóng góp tổng <code>1</code> điểm cho hai kỳ thủ bất kể thắng–thua hay hòa <code>0.5 + 0.5</code>), nên tổng bậc bằng <code>2E</code> và tổng điểm cả giải luôn bằng tổng số trận!<br/>2. <b>Đếm tam giác vòng tròn giải đấu <code>A → B → C → A</code>:</b> Đếm trực tiếp cực khó, nhưng đếm phần bù <b>tam giác không vòng tròn (transitive)</b> cực dễ: mọi tam giác không tạo vòng luôn có duy nhất 1 đỉnh thắng cả 2 đỉnh kia, mà đỉnh có <code>wᵢ</code> trận thắng tạo ra đúng <span class="m-inline">C(wᵢ, 2)</span> tam giác như vậy!`,
    applicationsHtml: `<b>• Thiết kế Hạ tầng Mạng Cáp Quang &amp; Lưới Điện Quốc gia (Minimum Spanning Tree — Kruskal/Prim):</b> Kết nối <code>V</code> trạm biến áp với đúng <code>V − 1</code> tuyến cáp có tổng chi phí thấp nhất.<br/><b>• Phân tích Mạng Xã hội, Xếp hạng Giải Thể thao &amp; Khai phá Cụm Dữ liệu Đồ thị.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Tổng số trận / Tổng điểm giải đấu vòng tròn n người):</b> Đấu đủ là <span class="m-inline">${binom('n', '2')} = ${frac('n(n − 1)', '2')}</span> ván; khi có người bỏ cuộc giữa chừng, kẹp tổng điểm thực tế giữa hai số tam giác liên tiếp!`,
      2: `<b>Công thức Kendall–Babington Smith Đề 2 (Số bộ ba thắng vòng tròn A→B→C→A):</b> <span class="m-inline">N<sub>vòng</sub> = ${binom('n', '3')} − ∑<sub>i=1..n</sub> ${binom('wᵢ', '2')}</span> (trong đó <span class="m-inline">wᵢ</span> là số trận thắng của người thứ <code>i</code>)!`,
      3: `<b>Thuật toán Kruskal Đề 3 (Cây khung nhỏ nhất MST):</b> Sắp xếp các cạnh theo trọng số tăng dần, lần lượt chọn các cạnh rẻ nhất <b>không tạo thành chu trình</b> cho tới khi đủ <span class="m-inline">V − 1</span> cạnh.`,
      4: `<b>Định lý Mantel–Turán Đề 4 (Số cạnh tối đa của đồ thị V đỉnh không chứa tam giác K₃):</b> Đạt cực đại tại đồ thị hai phía cân bằng <span class="m-inline">K<sub>⌊V/2⌋, ⌈V/2⌉</sub></span> với <span class="m-inline">⌊${frac('V²', '4')}⌋</span> cạnh!`
    }
  };

  F[316] = {
    name: 'Cây Tìm Kiếm Nhị Phân (BST), Ba Phép Duyệt Cây & Máy Otomat Hữu Hạn Tất Định (DFA)',
    formulaHtml: `∀ u ∈ Trái(r),  v ∈ Phải(r):  key(u) ≤ key(r) &lt; key(v) &nbsp;;&nbsp; δ(q,  c) = q'  (Hàm chuyển DFA)`,
    symbolsHtml: `<b>Preorder (Tiền thứ tự):</b> <code>Gốc → Trái → Phải</code>; <b>Inorder (Trung thứ tự):</b> <code>Trái → Gốc → Phải</code> (trên cây BST luôn cho dãy tăng dần!); <b>Postorder (Hậu thứ tự):</b> <code>Trái → Phải → Gốc</code>; trong DFA số học chia cho <code>m</code>, mỗi trạng thái <code>qᵣ</code> đại diện cho số dư <code>r ∈ {0, 1, ..., m − 1}</code>.`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Khôi phục cây nhị phân duy nhất từ 2 dãy duyệt:</b> Phần tử đầu tiên của <code>Preorder</code> (hoặc cuối cùng của <code>Postorder</code>) <b>chắc chắn là nút Gốc</b>! Tra vị trí nút Gốc đó trên dãy <code>Inorder</code> lập tức chia dãy <code>Inorder</code> thành toàn bộ nhánh Trái (đứng bên trái Gốc) và toàn bộ nhánh Phải (đứng bên phải Gốc); áp dụng đệ quy cho từng nhánh sẽ dựng lại toàn bộ cây!<br/>2. <b>DFA đọc số nhị phân từ trái sang phải:</b> Khi ghép thêm bit <code>b ∈ {0, 1}</code> vào đuôi một số hiện có giá trị <code>X</code>, giá trị mới trở thành <b><code>2X + b</code></b> ⇒ trạng thái số dư mới trong DFA là <code>(2r + b) mod m</code>!`,
    applicationsHtml: `<b>• Cơ sở Dữ liệu Chỉ mục (B-Tree / Red-Black BST) &amp; Hệ thống Tệp Hệ điều hành:</b> Tra cứu bản ghi trong hàng triệu dòng dữ liệu với độ sâu logarit.<br/><b>• Bộ Tìm kiếm Biểu thức Chính quy (Regex Engine ` + '`grep`' + `), Phân tích Từ vựng Trình biên dịch &amp; Giao thức Mạng TCP/IP (Máy trạng thái hữu hạn FSM).</b>`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Chèn tuần tự dãy khóa vào BST &amp; Đếm chiều cao / độ sâu đường đi):</b> Nút gốc ở mức <code>0</code> (hoặc độ dài đường đi từ gốc bằng số cạnh đi qua); mỗi khóa mới so sánh từ gốc rẽ Trái (<code>≤</code>) hoặc Phải (<code>&gt;</code>) cho tới chỗ trống đầu tiên.`,
      2: `<b>Quy tắc Đề 2 (Khôi phục Postorder từ Preorder + Inorder):</b> Lấy phần tử đầu <code>Preorder</code> làm <code>Gốc</code> → tách hai nửa <code>Trái, Phải</code> trên <code>Inorder</code> → đệ quy xuất <code>Postorder(Trái) + Postorder(Phải) + Gốc</code>!`,
      3: `<b>Công thức Đề 3 (DFA kiểm tra số nhị phân chia hết cho m):</b> Từ trạng thái dư <code>r</code> đọc bit <code>b ∈ {0, 1}</code> chuyển sang trạng thái <span class="m-inline">δ(r, b) = (2r + b) mod m</span>; xâu được chấp nhận ⇔ kết thúc tại <code>r = 0</code>!`,
      4: `<b>Công thức Đề 4 (Quy hoạch động đếm số xâu độ dài L được DFA chấp nhận):</b> Tính tuần tự vector số xâu <span class="m-inline">dp[k][q'] = ∑<sub>δ(q, c) = q'</sub> dp[k − 1][q]</span> từ <code>k = 1</code> đến <code>L</code>!`
    }
  };

  // ==========================================================================
  // KHỐI LỚP 9 — 16 CHUYÊN ĐỀ (401 .. 416)
  // ==========================================================================

  F[405] = {
    name: 'Phương Trình Nghiệm Nguyên Mũ – Chính Phương & Kỹ Thuật Kẹp Giữa Hai Lũy Thừa Liên Tiếp',
    formulaHtml: `y² − 2<sup>2k</sup> = (y − 2ᵏ)(y + 2ᵏ) = C &nbsp;;&nbsp; u² &lt; P(x) &lt; (u + 1)² ⟹ P(x)  không thể là số chính phương!`,
    symbolsHtml: `<b><code>A mod m</code></b> là <b>số dư khi chia <code>A</code> cho <code>m</code></b> (ví dụ <code>8 mod 3 = 2</code> vì <code>8 = 3×2 + 2</code>); dấu 3 gạch <b><code>A ≡ B (mod m)</code></b> nghĩa là <code>A</code> và <code>B</code> có <b>cùng số dư khi chia cho <code>m</code></b>; ký hiệu <code>∈ {0, 1}</code> đọc là "thuộc tập hợp gồm 0 và 1". Khi số mũ chẵn <code>x = 2k</code>, lũy thừa <span class="m-inline">2<sup>2k</sup> = (2ᵏ)²</span> trở thành bình phương đúng, cho phép dùng hằng đẳng thức hiệu hai bình phương!`,
    operationHtml: `<b>Bản chất phép tính (Giải thích từ gốc thật dễ hiểu):</b><br/>1. <b>Dùng số dư phép chia cho 3 (hoặc 4) để ép số mũ phải chẵn:</b> Mọi số bình phương <code>y²</code> khi chia cho <code>3</code> chỉ bao giờ cũng dư <code>0</code> (nếu <code>y</code> chia hết cho 3) hoặc dư <code>1</code> (nếu <code>y</code> không chia hết cho 3, vì <code>1² = 1, 2² = 4</code> đều chia 3 dư 1) — <b>tuyệt đối không bao giờ dư <code>2</code></b>! Ngược lại, dãy <code>2ˣ</code> khi chia cho <code>3</code> có số dư luân phiên: mũ lẻ (<code>2¹=2, 2³=8, 2⁵=32...</code>) luôn <b>dư <code>2</code></b>, mũ chẵn (<code>2⁰=1, 2²=4, 2⁴=16...</code>) luôn <b>dư <code>1</code></b>. Do đó trong <code>2ˣ + 57 = y²</code> (với <code>57</code> chia hết cho 3), mọi số mũ <code>x</code> lẻ đều bị loại ngay lập tức, ép <code>x = 2k</code> chẵn để tách <span class="m-inline">(y − 2ᵏ)(y + 2ᵏ) = 57</span>!<br/>2. <b>Nguyên lý Kẹp Chính phương:</b> Giữa hai bình phương nguyên liên tiếp <span class="m-inline">u²</span> và <span class="m-inline">(u + 1)²</span> không có số chính phương nào khác!`,
    applicationsHtml: `<b>• Lý thuyết Đường cong Elliptic &amp; Định lý Mihăilescu (Giả thuyết Catalan <span class="m-inline">3² − 2³ = 1</span>):</b> Nền tảng của mật mã khóa công khai hiện đại trên thẻ căn cước chip và ví phần cứng.<br/><b>• Kiểm chứng Nghiệm Nguyên trong Hệ thống Đại số Máy tính.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Xét mod 3 ép số mũ chẵn x = 2k):</b> Vì <span class="m-inline">y² ≡ 0, 1 (mod 3)</span> và <span class="m-inline">2ˣ ≡ (−1)ˣ (mod 3)</span>, ép <code>x = 2k</code> rồi giải hệ ước <span class="m-inline">y − 2ᵏ = d₁,  y + 2ᵏ = d₂</span> (với <span class="m-inline">d₂ − d₁ = 2<sup>k+1</sup></span>).`,
      2: `<b>Công thức Đề 2 (Đa thức bậc hai n² + an + b là số chính phương):</b> Nhân <code>4</code> hoàn thành bình phương <span class="m-inline">(2n + a)² − (2y)² = a² − 4b</span> đưa về hiệu hai bình phương bằng hằng số!`,
      3: `<b>Công thức Đề 3 (Xét mod 3 cho biểu thức nguyên tố hỗn hợp 2ᵖ + p²):</b> Với mọi nguyên tố lẻ <code>p ≠ 3</code>, <span class="m-inline">p² ≡ 1 (mod 3)</span> và <span class="m-inline">2ᵖ ≡ −1 (mod 3)</span> ⇒ <span class="m-inline">2ᵖ + p² ≡ 0 (mod 3)</span> luôn chia hết cho <code>3</code>!`,
      4: `<b>Công thức Đề 4 (Kẹp đa thức bậc 4 dạng x⁴ + ax³ + bx² + cx + d = y²):</b> Hoàn thành bình phương hai hạng tử đầu <span class="m-inline">(x² + ${frac('a', '2')}x + m)²</span> để kẹp chặt đa thức giữa hai bình phương liên tiếp khi <code>x</code> lớn!`
    }
  };

  F[409] = {
    name: 'Hàm Tổng Chữ Số S(n), Bất Đẳng Thức Chặn 9·Số Chữ Số & Đồng Dư Mod 9',
    formulaHtml: `S(n) ≡ n  (mod  9) &nbsp;;&nbsp; 1 ≤ S(n) ≤ 9 · d(n) &nbsp;(d(n) = số chữ số của  n) &nbsp;;&nbsp; S(a + b) = S(a) + S(b) − 9·c<sub>nhớ</sub>`,
    symbolsHtml: `<code>S(n)</code> là tổng các chữ số thập phân của số tự nhiên <code>n</code>; <code>c<sub>nhớ</sub></code> là tổng số lần <b>có nhớ sang hàng bên trái</b> khi thực hiện phép cộng đặt cột dọc <code>a + b</code>!`,
    operationHtml: `<b>Bản chất phép tính (Sự kết hợp giữa Kẹp độ lớn và Đồng dư Mod 9!):</b> Hàm tổng chữ số <code>S(n)</code> tăng cực kỳ chậm so với bản thân <code>n</code>: một số có 4 chữ số (<code>≤ 9999</code>) có tổng chữ số tối đa chỉ là <code>9 × 4 = 36</code>, và <code>S(S(n)) ≤ S(29) = 11</code>! Vì vậy trong phương trình <code>n + S(n) + S(S(n)) = M</code>:<br/>• <b>Bước 1 (Kẹp miền cực hẹp):</b> Từ <code>n ≤ M</code> suy ra trần của <code>S(n)</code> và <code>S(S(n))</code>, nhốt chặt <code>n</code> vào một đoạn ngắn chỉ khoảng 30–50 số!<br/>• <b>Bước 2 (Lọc siêu tốc bằng Mod 9):</b> Vì <span class="m-inline">n ≡ S(n) ≡ S(S(n)) (mod 9)</span> nên <span class="m-inline">3n ≡ M (mod 9)</span>! Điều kiện này loại một lúc 2/3 hoặc 8/9 số ứng viên, chỉ còn đúng 3–5 số để thử trực tiếp!`,
    applicationsHtml: `<b>• Thuật toán Kiểm tra Chẵn lẻ Thập phân (Casting Out Nines) &amp; Mã Checksum Ngân hàng:</b> Phát hiện lỗi truyền dữ liệu số và số lần tràn bit nhớ (carry propagation) trong bộ cộng phần cứng máy tính.<br/><b>• Phân tích Bất biến Số học &amp; Định lý Kummer (Số lần nhớ khi cộng trong cơ số <code>p</code> đúng bằng <span class="m-inline">vₚ(C(a+b, a))</span>!).</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Giải phương trình n + S(n) + S(S(n)) = M):</b> Đầu tiên kiểm tra điều kiện cần <b><code>M ⋮ 3</code></b> (vì <span class="m-inline">n + S(n) + S(S(n)) ≡ 3n ≡ 0 (mod 3)</span>!), sau đó kẹp <span class="m-inline">M − S<sub>max</sub> − S₂<sub>max</sub> ≤ n ≤ M</span> và lọc theo <span class="m-inline">n mod 3</span>!`,
      2: `<b>Công thức Đề 2 (Tỉ lệ phần trăm nghịch đảo nguyên trong túi G vàng, S bạc):</b> Biến đổi điều kiện phần trăm nguyên thành sự chia hết trên tổng số đồng xu <code>N = G + S</code> và đánh giá chặn các ước nguyên tố!`,
      3: `<b>Công thức Đề 3 (Phương trình mũ nguyên tố pˣ + y²ᵏ = a²):</b> Phân tích <span class="m-inline">pˣ = (a − yᵏ)(a + yᵏ)</span> ⇒ hai nhân tử cùng là lũy thừa của nguyên tố <code>p</code>: <span class="m-inline">a − yᵏ = pᵘ,  a + yᵏ = pᵛ</span> với <span class="m-inline">pᵘ + pᵛ = 2a</span>!`,
      4: `<b>Liên hệ Legendre – Tổng chữ số cơ số p Đề 4:</b> <span class="m-inline">vₚ(n!) = ${frac('n − Sₚ(n)', 'p − 1')}</span> (trong đó <span class="m-inline">Sₚ(n)</span> là tổng các chữ số của <code>n</code> khi viết trong hệ cơ số <code>p</code>)!`
    }
  };

  F[413] = {
    name: 'Phương Trình Nghiệm Nguyên Thi Vào 10 Chuyên: Biệt Thức Δ Chính Phương, Viète Nhảy Bước & ƯCLN Nguyên Tố Cùng Nhau',
    formulaHtml: `a·b = c²  với  ƯCLN(a, b) = 1,  a, b &gt; 0 &nbsp;⟹&nbsp; a = u²,  b = v² &nbsp;;&nbsp; a² + ab + b² = (a + ${frac('b', '2')})² + ${frac('3b²', '4')}`,
    symbolsHtml: `Khi tích của hai số nguyên dương <b>nguyên tố cùng nhau</b> là một lũy thừa bậc <code>k</code>, thì bản thân từng thừa số phải độc lập là lũy thừa bậc <code>k</code>!`,
    operationHtml: `<b>Bản chất phép tính (3 kỹ thuật trụ cột câu Nghiệm Nguyên đề Chuyên KHTN / SP / Lam Sơn / Phan Bội Châu):</b><br/>1. <b>Coi 1 ẩn là tham số để xét <code>Δ</code>:</b> Viết phương trình bậc hai theo <code>x</code>; để <code>x</code> nguyên thì biệt thức <code>Δ(y)</code> phải vừa <code>≥ 0</code> (giúp chặn miền <code>y</code> nếu hệ số đầu âm!) vừa là <b>số chính phương</b> <code>Δ(y) = k²</code>.<br/>2. <b>Tách ƯCLN khi vế trái phân tích thành tích bằng bình phương/lập phương:</b> Gọi <code>d = ƯCLN(A, B)</code>, rút gọn hoặc chứng minh <code>d = 1</code> (hoặc <code>d ∈ {1, p}</code>) để ép từng nhân tử là số chính phương!<br/>3. <b>Bổ đề ước nguyên tố dạng <span class="m-inline">p = 4k + 3</span>:</b> Nếu <span class="m-inline">x² + y² ⋮ p</span> với nguyên tố <span class="m-inline">p ≡ 3 (mod 4)</span> (như <code>3, 7, 11, 19...</code>), thì bắt buộc <b>cả <code>x ⋮ p</code> lẫn <code>y ⋮ p</code></b>!`,
    applicationsHtml: `<b>• Mật mã Khóa Công khai &amp; Vành Số Nguyên Đại số (Gaussian / Eisenstein Integers):</b> Phân tích tính chia hết trên các trường số bậc hai ứng dụng trong chữ ký số hậu lượng tử.<br/><b>• Lý thuyết Mã Sửa lỗi Đại số.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Phương trình bậc hai 2 ẩn nguyên — Chặn miền &amp; Biệt thức Δ chính phương):</b> Viết theo ẩn <code>x</code>: điều kiện cần để có nghiệm nguyên là <span class="m-inline">Δ(y) ≥ 0</span> và <span class="m-inline">Δ(y) = k²</span>!`,
      2: `<b>Công thức Đề 2 (Tìm ước dương d của k·n² để n² + d = m² là số chính phương):</b> Từ <span class="m-inline">d = (m − n)(m + n)</span> và <span class="m-inline">d ∣ k·n²</span>, đặt <span class="m-inline">g = ƯCLN(m, n)</span> rút về hai nhân tử nguyên tố cùng nhau để xác định chính xác <code>d</code>!`,
      3: `<b>Công thức Đề 3 (Nhóm nhân tử đồng bậc &amp; Tính nguyên tố cùng nhau):</b> Gom các hạng tử bậc cao sang một vế (ví dụ <span class="m-inline">x²(x − y) = (4y² + 1)y + 1</span>) kết hợp đánh giá ước chung giữa các biểu thức kề nhau!`,
      4: `<b>Công thức Đề 4 (Nguyên lý Kẹp giữa hai Lập phương Liên tiếp trên ℤ):</b> So sánh vế trái với <span class="m-inline">x³</span> và <span class="m-inline">(x + 1)³ = x³ + 3x² + 3x + 1</span> (hoặc <span class="m-inline">(x + 2)³</span>) để kẹp chặt <span class="m-inline">x³ &lt; y³ &lt; (x + k)³</span> với hầu hết <code>x</code>!`
    }
  };

  F[401] = {
    name: 'Định Lý Viète & Hệ Thức Truy Hồi Tổng Lũy Thừa Nghiệm Newton–Girard',
    formulaHtml: `x₁ + x₂ = S = −${frac('b', 'a')},  x₁x₂ = P = ${frac('c', 'a')} &nbsp;⟹&nbsp; Sₙ = x₁ⁿ + x₂ⁿ = S · S<sub>n−1</sub> − P · S<sub>n−2</sub>`,
    symbolsHtml: `<code>x₁, x₂</code> là hai nghiệm của phương trình bậc hai <span class="m-inline">ax² + bx + c = 0</span> (kiểm tra điều kiện tồn tại nghiệm thực <span class="m-inline">Δ = b² − 4ac ≥ 0</span> khi đề yêu cầu nghiệm thực!); <span class="m-inline">S₀ = 2,  S₁ = S,  S₂ = S² − 2P</span>.`,
    operationHtml: `<b>Bản chất phép tính (Dùng chính phương trình gốc để hạ bậc!):</b> Tuyệt đối không bao giờ giải công thức căn thức cồng kềnh <span class="m-inline">x = (−b ± √Δ)/(2a)</span> rồi mũ 4, mũ 5! Vì <span class="m-inline">xᵢ</span> là nghiệm của <span class="m-inline">x² − Sx + P = 0</span> nên ta luôn có đẳng thức hạ bậc <span class="m-inline">xᵢ² = S·xᵢ − P</span>. Nhân hai vế với <span class="m-inline">xᵢ<sup>n−2</sup></span> rồi cộng hai nghiệm lại, ta thu được ngay công thức truy hồi tuyến tính <b><code>Sₙ = S·S<sub>n−1</sub> − P·S<sub>n−2</sub></code></b> tính mọi bậc <code>S₃, S₄, S₅, S₆...</code> chỉ bằng phép nhân và trừ số nguyên!`,
    applicationsHtml: `<b>• Thiết kế Bộ lọc Tín hiệu Số (DSP / Xử lý Âm thanh) &amp; Lý thuyết Điều khiển Tự động:</b> Kiểm tra độ ổn định các cực (poles) của hệ thống phản hồi mà không cần giải nghiệm tường minh.<br/><b>• Đại số Tuyến tính (Giá trị riêng Ma trận &amp; Vết ma trận <span class="m-inline">Tr(Aⁿ) = ∑ λᵢⁿ</span>).</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Biểu diễn nhanh S₂, S₃, S₄ theo S = x₁+x₂ và P = x₁x₂):</b> <span class="m-inline">S₂ = S² − 2P</span>; &nbsp; <span class="m-inline">S₃ = S³ − 3SP</span>; &nbsp; <span class="m-inline">S₄ = S₂² − 2P²</span>!`,
      2: `<b>Công thức Đề 2 (Truy hồi Newton cho bậc cao n ≥ 5 hoặc đa thức bậc 3):</b> Với bậc hai: <span class="m-inline">Sₙ = S·S<sub>n−1</sub> − P·S<sub>n−2</sub></span>; với bậc ba <span class="m-inline">x³ − e₁x² + e₂x − e₃ = 0</span>: <span class="m-inline">Sₙ = e₁S<sub>n−1</sub> − e₂S<sub>n−2</sub> + e₃S<sub>n−3</sub></span>!`,
      3: `<b>Kỹ thuật Đề 3 (Khử biểu thức bất đối xứng dạng x₁³ + a·x₂):</b> Dùng phương trình gốc <span class="m-inline">x₁² = S·x₁ − P</span> để hạ bậc riêng <span class="m-inline">x₁³</span> về bậc nhất rồi ghép với <span class="m-inline">x₂</span> thành biểu thức đối xứng của <span class="m-inline">x₁ + x₂</span>!`,
      4: `<b>Công thức Đề 4 (Phân thức đối xứng nghịch đảo nghiệm):</b> Quy đồng mẫu chung theo tích <span class="m-inline">P = x₁x₂</span> hoặc đặt đa thức biến đổi nghiệm <span class="m-inline">yᵢ = 1/xᵢ</span> (đảo ngược thứ tự hệ số đa thức!).`
    }
  };

  F[410] = {
    name: 'Định Lý Bézout Về Nghiệm Đa Thức & Kỹ Thuật Đặt Đa Thức Hiệu Phụ Q(x) = P(x) − g(x)',
    formulaHtml: `P(xᵢ) = g(xᵢ)  (∀ i = 1..n) &nbsp;⟺&nbsp; P(x) − g(x) = (x − x₁)(x − x₂)···(x − xₙ) · H(x)`,
    symbolsHtml: `<code>P(x)</code> là đa thức cần tìm; <code>g(x)</code> là một đa thức bậc thấp khớp toàn bộ các giá trị đã cho tại các điểm mốc phân biệt <code>x₁, ..., xₙ</code>; <code>H(x)</code> là đa thức thương (nếu <code>deg(P) = n</code> và hệ số cao nhất của <code>P</code> bằng <code>a</code> thì <code>H(x) = a</code> là hằng số!).`,
    operationHtml: `<b>Bản chất phép tính (Tuyệt chiêu né hệ phương trình 5 ẩn!):</b> Khi đề cho đa thức bậc 4 thỏa <code>P(1) = 1, P(2) = 2, P(3) = 3, P(4) = 4</code>, lập hệ 4 phương trình 4 ẩn là tự sát về thời gian! Hãy nhận ra vế phải trùng khít với hàm đơn giản <code>g(x) = x</code> tại cả 4 điểm: điều đó nghĩa là đa thức hiệu <b><code>Q(x) = P(x) − x</code></b> nhận <code>1, 2, 3, 4</code> làm 4 nghiệm! Theo Định lý Bézout, <code>Q(x)</code> bắt buộc chia hết cho tích <code>(x − 1)(x − 2)(x − 3)(x − 4)</code>. Nếu <code>g(x)</code> ban đầu là phân thức <code>1/k</code> (như <code>P(k) = 1/k</code>), chỉ cần <b>nhân chéo mẫu số</b> trước để xét đa thức <code>Q(x) = x·P(x) − 1</code>!`,
    applicationsHtml: `<b>• Nội suy Đường cong Đồ họa (Spline / Lagrange) &amp; Mã Reed–Solomon (Mã QR, Đĩa Blu-ray, Tàu Voyager):</b> Mã QR khôi phục dữ liệu bị rách/bẩn tới 30% bằng chính định lý nội suy đa thức duy nhất qua các điểm mẫu!<br/><b>• Chia sẻ Khóa Bí mật Shamir (Shamir's Secret Sharing trong Mật mã học):</b> Chia khóa hạt nhân/ngân hàng cho <code>n</code> người sao cho đủ <code>k</code> người mới dựng lại được đa thức gốc.`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (P(k) = g(k) với đa thức P bậc n hệ số đầu a = 1):</b> <span class="m-inline">P(x) = g(x) + (x − x₁)(x − x₂)···(x − xₙ)</span> (tại <span class="m-inline">x = n + 1</span> với mốc <code>1..n</code>, phần tích đúng bằng <code>n!</code>!).`,
      2: `<b>Công thức Đề 2 (Giá trị phân thức P(k) = 1/k cho k = 1..n+1 với deg(P) = n):</b> Đặt <span class="m-inline">Q(x) = x·P(x) − 1</span> (bậc <code>n + 1</code>!) có <code>n + 1</code> nghiệm <code>1..n+1</code> ⇒ <span class="m-inline">x·P(x) − 1 = c(x − 1)···(x − n − 1)</span>; thay <b><code>x = 0</code></b> để tìm ngay hằng số <code>c</code>!`,
      3: `<b>Quy tắc Đề 3 (Chu kỳ Pisano của dãy truy hồi tuyến tính aₙ = c₁a<sub>n−1</sub> + c₂a<sub>n−2</sub> theo mod m):</b> Trạng thái kế tiếp hoàn toàn xác định bởi cặp số dư liên tiếp <code>(aₖ mod m, a<sub>k+1</sub> mod m)</code>; tính tuần tự tới khi lặp lại cặp đầu <code>(a₀, a₁)</code> sẽ tìm ngay chu kỳ <code>T</code>!`,
      4: `<b>Kỹ thuật Đề 4 (Khử phương trình hàm hoán đổi tự nghịch đảo f(x) + k·f(c/x) = g(x)):</b> Thay <code>x</code> bởi <code>c/x</code> để lập phương trình thứ hai, rồi giải hệ 2 phương trình bậc nhất 2 ẩn khử trực tiếp <code>f(c/x)</code>!`
    }
  };

  F[412] = {
    name: 'Đồng Nhất Thức Sophie Germain & Khai Triển Nhân Tử Bậc Cao',
    formulaHtml: `a⁴ + 4b⁴ = (a⁴ + 4a²b² + 4b⁴) − 4a²b² = (a² + 2b²)² − (2ab)² = (a² − 2ab + 2b²)(a² + 2ab + 2b²)`,
    symbolsHtml: `<code>a, b</code> là hai biểu thức hoặc số nguyên bất kỳ; hai nhân tử bậc hai cũng viết được dưới dạng tổng hai bình phương: <span class="m-inline">(a − b)² + b²</span> và <span class="m-inline">(a + b)² + b²</span> (nên luôn dương với mọi <code>b ≠ 0</code>!).`,
    operationHtml: `<b>Bản chất phép tính ("Thêm bớt hạng tử giữa để tạo hiệu hai bình phương"):</b> Khi gặp tổng hai bình phương/bậc bốn như <span class="m-inline">n⁴ + 4</span> hay <span class="m-inline">x⁴ + x² + 1</span>, học sinh thường tưởng không phân tích được vì có dấu <code>+</code>! Bí quyết của nữ toán học gia Sophie Germain là không nhìn <span class="m-inline">a⁴ + 4b⁴</span> như <code>A² + B²</code> để chịu bó tay, mà <b>cộng bù hạng tử giữa <code>+ 4a²b²</code></b> để khép kín hằng đẳng thức <code>(a² + 2b²)²</code>, rồi trừ trả lại <code>− 4a²b² = −(2ab)²</code>! Đặc biệt khi rút gọn tích phân thức dây chuyền <span class="m-inline">∏ (k⁴ + ¼)</span>, nhân tử lớn của số hạng này trùng khít với nhân tử nhỏ của số hạng kế sau!`,
    applicationsHtml: `<b>• Kiểm tra Tính Nguyên tố Số lớn (Aurifeuillean Factorization):</b> Phân tích các số khổng lồ dạng <span class="m-inline">2<sup>4k+2</sup> + 1</span> trong dự án tính toán phân tán GIMPS/Cunningham.<br/><b>• Thu gọn Chuỗi Vô hạn &amp; Thiết kế Bộ lọc Đa thức Trực giao.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Rút gọn tích phân thức dây chuyền k⁴ + 4 hoặc k⁴ + 1/4 bằng Sophie Germain):</b> Mỗi hạng tử tách thành hai nhân tử bậc hai mà nhân tử lớn của bậc <code>k</code> trùng khít nhân tử nhỏ của bậc kế tiếp ⇒ triệt tiêu chéo dây chuyền!`,
      2: `<b>Công thức Đề 2 (Tìm mọi số nguyên dương n để n⁴ + 4ⁿ là số nguyên tố):</b> Nếu <code>n</code> chẵn thì chẵn <code>&gt; 2</code> (loại); nếu <code>n = 2k + 1</code> lẻ thì <span class="m-inline">4ⁿ = 4·(2ᵏ)⁴</span> áp dụng thẳng Sophie Germain, chỉ nguyên tố khi nhân tử nhỏ bằng <code>1</code>!`,
      3: `<b>Quy tắc Đề 3 (Bài toán Tiếp sức Đồng đội Relay T₁ → T₂ → T₃):</b> Rút gọn biểu thức đại số của Chặng 2 theo tham số <code>T₁</code> và Chặng 3 theo <code>T₂</code> trước, rồi thế nối tiếp từng chặng!`,
      4: `<b>Kỹ thuật Đề 4 (Khử căn / Bất đẳng thức kẹp liên hợp tìm phần nguyên tổng nghịch đảo căn):</b> Dùng <span class="m-inline">2(√(k + 1) − √k) &lt; ${frac('1', '√k')} &lt; 2(√k − √(k − 1))</span> để kẹp tổng khử dây chuyền từ cả hai phía!`
    }
  };

  F[414] = {
    name: 'Định Lý Biểu Diễn Duy Nhất Fibonacci (Zeckendorf), Dãy Khử Ai Cập Sylvester & Tỉ Lệ Vàng φ',
    formulaHtml: `∀ N ∈ ℕ<sup>*</sup>,  ∃!  N = F<sub>i₁</sub> + F<sub>i₂</sub> + ··· + F<sub>iᵣ</sub>  (i₁ ≫ i₂ ≫ ··· ≫ iᵣ ≥ 2,  |iᵤ − iᵥ| ≥ 2)`,
    symbolsHtml: `Dãy Fibonacci chuẩn Zeckendorf bắt đầu từ <span class="m-inline">F₂ = 1,  F₃ = 2,  F₄ = 3,  F₅ = 5,  F₆ = 8, ...</span> (bỏ <span class="m-inline">F₁ = 1</span> để không trùng hai số 1); ký hiệu <span class="m-inline">i ≫ j</span> nghĩa là <span class="m-inline">i − j ≥ 2</span> (<b>không có hai số Fibonacci liên tiếp</b>!); dãy Sylvester thỏa <span class="m-inline">s<sub>k+1</sub> = sₖ(sₖ − 1) + 1</span> (<span class="m-inline">2, 3, 7, 43, 1807...</span>).`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Thuật toán Tham lam Zeckendorf:</b> Ở mỗi bước luôn bốc số Fibonacci <b>lớn nhất <code>≤ N</code></b> rồi lặp lại với phần dư <code>N − Fₖ</code>. Vì <span class="m-inline">N &lt; F<sub>k+1</sub> = Fₖ + F<sub>k−1</sub></span> nên phần dư <code>N − Fₖ &lt; F<sub>k−1</sub></code> tự khắc cấm số kế bên <span class="m-inline">F<sub>k−1</sub></span> xuất hiện!<br/>2. <b>Dãy phân số đơn vị Sylvester:</b> Từ <span class="m-inline">s<sub>k+1</sub> − 1 = sₖ(sₖ − 1)</span>, chia hai vế cho tích ta được hằng đẳng thức khử <span class="m-inline">${frac('1', 'sₖ')} = ${frac('1', 'sₖ − 1')} − ${frac('1', 's<sub>k+1</sub> − 1')}</span>, giúp tính tổng nghịch đảo khổng lồ trong 1 dòng!`,
    applicationsHtml: `<b>• Mã Hóa Nén Dữ Liệu Tự Đồng Bộ (Fibonacci Coding):</b> Vì biểu diễn Zeckendorf không bao giờ chứa hai bit <code>11</code> cạnh nhau, các chuẩn nén dùng cặp <code>11</code> làm dấu kết thúc từ mã — nếu 1 bit bị hỏng trên đường truyền, bộ giải mã tự hồi phục ngay ở từ kế tiếp!<br/><b>• Cấu trúc Heap Fibonacci trong Thuật toán Đồ thị Tốc độ Cao &amp; Hình học Tỉ lệ Vàng Ngũ giác Đều.</b>`,
    examFormulas: {
      1: `<b>Quy tắc Đề 1 (Tìm biểu diễn Zeckendorf &amp; Trò chơi Fibonacci Nim):</b> Trừ liên tiếp số Fibonacci lớn nhất không vượt quá số hiện tại; trong trò chơi Fibonacci Nim, người đi đầu thua khi và chỉ khi <code>N</code> bản thân nó là 1 số Fibonacci (nếu không, nước thắng là bốc đúng <b>số hạng nhỏ nhất</b> trong phân tích Zeckendorf của <code>N</code>!).`,
      2: `<b>Công thức Đề 2 (Số ô vuông đơn vị bị đường chéo hình chữ nhật m × n cắt xuyên qua):</b> Đường chéo bắt đầu từ 1 ô, vượt qua <code>(m − 1)</code> vạch dọc và <code>(n − 1)</code> vạch ngang, trừ đi <code>ƯCLN(m, n) − 1</code> nút lưới đi xuyên góc ⇒ <span class="m-inline">N<sub>ô</sub> = m + n − ƯCLN(m, n)</span>!`,
      3: `<b>Chuỗi Sylvester Đề 3:</b> <span class="m-inline">∑<sub>k=1..n</sub> ${frac('1', 'sₖ')} = 1 − ${frac('1', 's<sub>n+1</sub> − 1')} = 1 − ${frac('1', 's₁·s₂···sₙ')}</span>!`,
      4: `<b>Công thức Đề 4 (Đệ quy chia chẵn – lẻ tính Tổng ước lẻ lớn nhất S(2N) = ∑<sub>i=1..2N</sub> f(i)):</b> Mọi số lẻ có <span class="m-inline">f(2j−1) = 2j−1</span> (tổng của <code>N</code> số lẻ đầu bằng <span class="m-inline">N²</span>!), còn mọi số chẵn thỏa <span class="m-inline">f(2j) = f(j)</span> ⇒ <span class="m-inline">S(2N) = N² + S(N)</span>!`
    }
  };

  F[402] = {
    name: 'Tiếp Tuyến Chung Của Đường Tròn Tiếp Xúc Ngoài & Công Thức Descartes – Căn Thức Ford',
    formulaHtml: `d<sub>tiếp tuyến chung</sub> = √((R + r)² − (R − r)²) = 2√(R · r) &nbsp;;&nbsp; ${frac('1', '√(r<sub>kẹp</sub>)')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')}`,
    symbolsHtml: `<code>R, r</code> là bán kính của hai đường tròn tiếp xúc ngoài với nhau và cùng tiếp xúc với một đường thẳng mặt sàn; <code>d</code> là khoảng cách giữa hai tiếp điểm trên mặt sàn; <code>r<sub>kẹp</sub></code> là bán kính viên bi tròn nhỏ lọt khít vào khe giữa hai bánh xe và mặt sàn!`,
    operationHtml: `<b>Bản chất phép tính (Hạ hình chữ nhật nối hai tâm!):</b> Đừng bao giờ đặt hệ trục tọa độ viết phương trình đường tròn bậc hai dài cả trang giấy! Chỉ cần nối đoạn nối tâm <code>O₁O₂ = R + r</code> và từ tâm nhỏ kẻ đường song song mặt sàn cắt bán kính lớn tại <code>H</code>, ta thu được ngay một tam giác vuông có cạnh huyền <code>R + r</code> và một cạnh góc vuông là hiệu hai bán kính <code>|R − r|</code>. Theo Pythagoras, đoạn tiếp tuyến chung trên mặt sàn bật ra kỳ diệu: <span class="m-inline">√((R+r)² − (R−r)²) = √4Rr = 2√Rr</span>! Áp dụng công thức này 3 lần cho viên bi kẹp giữa <code>(d₁₂ = d₁₃ + d₂₃)</code> rồi chia cho <span class="m-inline">2√R₁R₂r</span> cho ngay công thức nghịch đảo căn bậc hai!`,
    applicationsHtml: `<b>• Thiết kế Truyền động Bánh răng, Vòng bi Bạc đạn (Ball Bearings) &amp; Đóng gói Hạt Cầu Cơ khí.</b><br/><b>• Hình học Đường tròn Ford, Phân số Liên tục &amp; Lát phẳng Apollonius trong Đồ họa Fractal.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Bán kính viên bi r tiếp xúc cả 2 bánh xe R₁, R₂ và mặt sàn):</b> <span class="m-inline">2√R₁R₂ = 2√R₁r + 2√R₂r &nbsp;⟺&nbsp; ${frac('1', '√r')} = ${frac('1', '√R₁')} + ${frac('1', '√R₂')}</span>!`,
      2: `<b>Công thức Đề 2 (Hai đường tròn cách xa nhau hoặc cắt nhau có khoảng cách tâm D):</b> Độ dài đoạn tiếp tuyến chung ngoài luôn là <span class="m-inline">L<sub>ngoài</sub> = √(D² − (R − r)²)</span>; độ dài đoạn tiếp tuyến chung trong là <span class="m-inline">L<sub>trong</sub> = √(D² − (R + r)²)</span>!`,
      3: `<b>Công thức Đề 3 (Bài toán ngược tìm bán kính ẩn từ chiều dài tiếp tuyến hoặc chiều cao hộp chứa):</b> Chiều cao hộp bao khít hai quả cầu đặt chéo nhau trong ống rộng <code>W</code> thỏa <span class="m-inline">(W − R − r)² + (H − R − r)² = (R + r)²</span>!`,
      4: `<b>Định lý Đường tròn Tiếp xúc Descartes / Chuỗi Đường tròn trong Góc 2α Đề 4:</b> Dãy bán kính các đường tròn nội tiếp liên tiếp trong một góc nhọn tạo thành một <b>cấp số nhân</b>: <span class="m-inline">r₂² = r₁ · r₃</span>!`
    }
  };

  F[407] = {
    name: 'Diện Tích Miền Tròn Khuyết Chỉ Phụ Thuộc Một Dây Cung & Hình Lưỡi Liềm Archimedes–Hippocrates',
    formulaHtml: `S<sub>vành khuyên</sub> = π(R² − r²) = ${frac('π · AB²', '4')} &nbsp;;&nbsp; S<sub>Arbelos (dây vuông góc h)</sub> = ${frac('π · h²', '4')}`,
    symbolsHtml: `<code>AB</code> là dây cung của đường tròn lớn <code>(O, R)</code> tiếp xúc với đường tròn nhỏ đồng tâm <code>(O, r)</code>; trong hình "Dao thợ đóng giày" (Arbelos) của Archimedes gồm 1 bán nguyệt lớn đường kính <code>AC = 2r₁ + 2r₂</code> khoét đi 2 bán nguyệt nhỏ tiếp xúc tại <code>B</code>, <code>h</code> là đoạn vuông góc dựng từ <code>B</code> cắt bán nguyệt lớn.`,
    operationHtml: `<b>Bản chất phép tính (Vì sao đề chỉ cho 1 con số mà vẫn tính được diện tích?):</b> Học sinh thường bối rối: <i>"Đề không cho <code>R</code> cũng không cho <code>r</code>, chỉ cho mỗi dây cung <code>AB = 16</code> thì tính sao được?"</i> Bí mật nằm ở chỗ biểu thức diện tích cần tìm chỉ phụ thuộc vào <b>hiệu bình phương <code>R² − r²</code></b> (hoặc tích <code>r₁·r₂</code>), mà định lý Pythagoras tại tiếp điểm trung điểm dây cung cho đúng <span class="m-inline">R² − r² = (AB/2)²</span>! Hai ẩn riêng lẻ <code>R, r</code> tự động triệt tiêu trong công thức mà không cần tìm từng số! (Mẹo kiểm chứng cực nhanh khi thi trắc nghiệm: cho đường tròn nhỏ co về điểm <code>r = 0</code>, khi đó <code>AB = 2R</code>!)`,
    applicationsHtml: `<b>• Thiết kế Cơ khí Cam–Trục khuỷu, Thấu kính Khẩu độ Máy ảnh &amp; Đo lường Tiết diện Ống dẫn Dầu.</b><br/><b>• Lịch sử Cầu phương Hình phẳng (Trăng lưỡi liềm Hippocrates):</b> Miền phẳng giới hạn bởi toàn các cung tròn nhưng có diện tích đúng bằng diện tích tam giác vuông hữu tỉ (không chứa số vô tỉ <code>π</code>!).`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Bán nguyệt / Đường tròn đồng tâm biết dây tiếp tuyến CD):</b> <span class="m-inline">R² − r² = (${frac('CD', '2')})²</span> ⇒ cả vành khuyên bằng <span class="m-inline">${frac('π · CD²', '4')}</span> (nửa vành khuyên bán nguyệt bằng <span class="m-inline">${frac('π · CD²', '8')}</span>)!`,
      2: `<b>Công thức Đề 2 (Hai đường tròn (O, R) và (S, r) cắt nhau theo dây cung chung AB, biết khoảng cách tâm OS):</b> Đường nối tâm <code>OS</code> đi qua trung điểm <code>M</code> và vuông góc với <code>AB</code> ⇒ <span class="m-inline">OM = √(R² − (AB/2)²)</span>, tính <span class="m-inline">SM = |OM ± OS|</span> rồi suy ra <span class="m-inline">r² = SM² + (AB/2)²</span>!`,
      3: `<b>Công thức Đề 3 (Hai dây cung song song 2a, 2b cách nhau khoảng d trong đường tròn bán kính R):</b> Hạ vuông góc từ tâm <code>O</code> tới hai dây, lập quan hệ <span class="m-inline">|√(R² − a²) ± √(R² − b²)| = d</span> để giải tìm <code>R²</code>!`,
      4: `<b>Định lý Arbelos Archimedes Đề 4 (Bán nguyệt lớn khoét hai bán nguyệt nhỏ bán kính r₁, r₂):</b> <span class="m-inline">S<sub>Arbelos</sub> = ${frac('π(r₁ + r₂)² − πr₁² − πr₂²', '2')} = π·r₁·r₂ = ${frac('π · h²', '4')}</span> (bằng đúng diện tích hình tròn đường kính <code>h</code>)!`
    }
  };

  F[404] = {
    name: 'Trực Tâm Tam Giác Nội Tiếp (AH = 2·OM), Điểm Đối Xứng Qua Cạnh & Đường Thẳng Euler',
    formulaHtml: `<span class="m-vec">OH</span> = <span class="m-vec">OA</span> + <span class="m-vec">OB</span> + <span class="m-vec">OC</span> = 3<span class="m-vec">OG</span> &nbsp;⟹&nbsp; AH = 2 · OM &nbsp;;&nbsp; OH² = 9R² − (a² + b² + c²)`,
    symbolsHtml: `<code>O, G, H</code> lần lượt là tâm đường tròn ngoại tiếp (bán kính <code>R</code>), trọng tâm và trực tâm của <code>△ABC</code>; <code>M</code> là trung điểm cạnh <code>BC</code>; điểm đối xứng của trực tâm <code>H</code> qua cạnh <code>BC</code> và qua trung điểm <code>M</code> <b>luôn nằm trên đường tròn ngoại tiếp <code>(O)</code></b>!`,
    operationHtml: `<b>Bản chất phép tính (Kẻ đường kính phụ <code>AA'</code> — Chìa khóa vạn năng của Hình học Lớp 9!):</b> Để chứng minh <code>AH = 2·OM</code> và mọi tính chất của trực tâm bằng kiến thức Lớp 9 thuần túy (không cần vector!), chỉ cần <b>kẻ đường kính <code>AA'</code> của đường tròn <code>(O)</code></b>:<br/>• Vì <code>∠ABA' = 90°</code> (góc nội tiếp chắn nửa đường tròn) nên <code>A'B ⊥ AB</code>, mà <code>CH ⊥ AB</code> ⇒ <code>A'B ∥ CH</code>. Tương tự <code>A'C ∥ BH</code>.<br/>• Vậy tứ giác <b><code>BHCA'</code> là hình bình hành</b>! Suy ra <code>M</code> vừa là trung điểm <code>BC</code> vừa là trung điểm <code>HA'</code>, và <code>OM</code> chính là <b>đường trung bình của <code>△AHA'</code></b> nên <code>AH = 2·OM</code> ngay lập tức!`,
    applicationsHtml: `<b>• Định vị Tam giác Trắc địa, Dựng Lưới Tam giác Delaunay (3D Mesh Generation) &amp; Cơ học Kết cấu.</b><br/><b>• Hệ thống Dẫn đường Quang học &amp; Phản xạ Đa gương (Đường tròn Chín điểm Feuerbach).</b>`,
    examFormulas: {
      1: `<b>Bổ đề Vàng Đề 1 (Kẻ đường kính AA' tạo hình bình hành BHCA'):</b> Luôn cho <span class="m-inline">AH = 2·OM</span>; kết hợp Pythagoras trong <span class="m-inline">△OMB</span> (<span class="m-inline">OM² = R² − BC²/4</span>) ⇒ <span class="m-inline">AH² + BC² = 4R²</span> (không đổi khi <code>A, B, C</code> xoay trên <code>(O)</code> giữ góc <code>A</code> cố định)!`,
      2: `<b>Định lý Sin &amp; Bán kính Ngoại tiếp Đề 2:</b> <span class="m-inline">BC = 2Rsin A</span> và <span class="m-inline">AH = 2R|cos A|</span>; diện tích <span class="m-inline">S = ${frac('abc', '4R')}</span>!`,
      3: `<b>Phép đối xứng Trực tâm Đề 3:</b> Điểm đối xứng <span class="m-inline">H₁</span> của <code>H</code> qua cạnh <code>BC</code> và điểm đối xứng <span class="m-inline">H₂ = A'</span> của <code>H</code> qua trung điểm <code>M</code> của <code>BC</code> <b>đều thuộc đường tròn ngoại tiếp <code>(O)</code></b>!`,
      4: `<b>Đường thẳng Euler &amp; Khoảng cách OH Đề 4:</b> Ba điểm <code>O, G, H</code> thẳng hàng theo tỉ lệ <span class="m-inline">GH = 2·GO</span> và <span class="m-inline">OH² = 9R² − (a² + b² + c²)</span>!`
    }
  };

  F[415] = {
    name: 'Định Lý Ptolemy Cho Tứ Giác Nội Tiếp, Phương Tích Đường Tròn & Trục Đẳng Phương',
    formulaHtml: `ABCD  nội tiếp  ⟺ AC · BD = AB · CD + AD · BC &nbsp;;&nbsp; ℘<sub>M/(O)</sub> = MO² − R² = MA · MB`,
    symbolsHtml: `<code>AC, BD</code> là hai đường chéo và <code>(AB, CD), (AD, BC)</code> là hai cặp cạnh đối của tứ giác lồi nội tiếp <code>ABCD</code>; phương tích của điểm <code>M</code> đối với đường tròn <code>(O, R)</code> bằng <code>MA·MB</code> (độ dài đại số trên mọi cát tuyến qua <code>M</code> cắt đường tròn tại <code>A, B</code>).`,
    operationHtml: `<b>Bản chất phép tính:</b><br/>1. <b>Định lý Ptolemy &amp; Hệ quả cực kỳ lợi hại trên Tam giác đều nội tiếp:</b> Khi <code>△ABC</code> là tam giác đều nội tiếp đường tròn và điểm <code>M</code> nằm trên cung nhỏ <code>BC</code>, áp dụng Ptolemy cho tứ giác nội tiếp <code>ABMC</code> với <code>AB = BC = CA = a</code>, ta rút gọn cạnh <code>a</code> ở hai vế và thu ngay đẳng thức huyền thoại: <b><code>MA = MB + MC</code></b>! Tổng quát cho điểm <code>M</code> bất kỳ trong mặt phẳng, Bất đẳng thức Ptolemy khẳng định <code>AC·BD ≤ AB·CD + AD·BC</code> (dấu <code>=</code> khi và chỉ khi <code>ABCD</code> nội tiếp!).<br/>2. <b>Phương tích &amp; Tâm đẳng phương:</b> Ba trục đẳng phương của 3 đường tròn từng đôi một luôn đồng quy tại Tâm đẳng phương (giúp chứng minh 3 đường đồng quy không cần tính góc!).`,
    applicationsHtml: `<b>• Thuật toán Lập Bản đồ Sao Thiên văn (Almagest của Claudius Ptolemy):</b> Chính là nguồn gốc lịch sử sinh ra bảng hàm lượng giác <span class="m-inline">sin(α + β) = sin αcos β + cos αsin β</span>!<br/><b>• Định vị GPS Đa Trạm &amp; Sơ đồ Voronoi Trọng số (Power Diagram) trong Robot Tự hành.</b>`,
    examFormulas: {
      1: `<b>Định lý Ptolemy &amp; Hệ quả Schooten Đề 1:</b> Tứ giác nội tiếp <span class="m-inline">AC·BD = AB·CD + AD·BC</span>; nếu <code>△ABC</code> đều nội tiếp và <code>M</code> thuộc cung nhỏ <code>BC</code> thì <span class="m-inline">MA = MB + MC</span>!`,
      2: `<b>Bổ đề Archimedes Đề 2 (Hai dây cung AB ⊥ CD tại điểm P bên trong đường tròn bán kính R):</b> Kết hợp phương tích <span class="m-inline">PA · PB = PC · PD</span> với hằng đẳng thức vàng <span class="m-inline">PA² + PB² + PC² + PD² = 4R²</span>!`,
      3: `<b>Định lý Tâm Đẳng Phương Đề 3 (Ba đường tròn đôi một cắt nhau):</b> Ba dây cung chung (ba trục đẳng phương) luôn đồng quy tại Tâm đẳng phương <code>K</code> có cùng phương tích tới cả 3 đường tròn!`,
      4: `<b>Hệ thức Hai Tiếp Tuyến – Tâm Nội Tiếp Đề 4:</b> Từ <code>C</code> kẻ hai tiếp tuyến <code>CA, CB</code> tới <code>(O, R)</code> cắt <code>OC</code> tại <code>H</code> ⇒ <code>OC ⊥ AB</code> với <span class="m-inline">OH · OC = R²</span>, và giao điểm của đoạn <code>OC</code> với cung nhỏ <code>AB</code> chính là tâm đường tròn nội tiếp <code>△CAB</code>!`
    }
  };

  F[408] = {
    name: 'Bất Biến Chu Vi Lan Truyền Ô Đỏ (Bootstrap Percolation) & Đánh Giá Bậc Đồ Thị Tổ Hợp',
    formulaHtml: `Ô mới lây có  ≥ 2  cạnh giáp ô đỏ cũ (mất  ≥ 2  cạnh biên, thêm  ≤ 2  cạnh mới) ⟹ P<sub>sau</sub> ≤ P<sub>trước</sub>`,
    symbolsHtml: `<code>P</code> là tổng chu vi (tổng số đoạn cạnh đơn vị giáp ranh giữa vùng ô Đỏ và vùng ô Trắng/biên bảng) của tập tất cả các ô đã tô Đỏ trên bảng <code>n × n</code>.`,
    operationHtml: `<b>Bản chất phép tính (Kiệt tác 3 dòng của Stanislav Smirnov — Huy chương Fields!):</b> Quy tắc lan truyền: <i>"Một ô trắng sẽ hóa đỏ nếu có ít nhất 2 ô kề cạnh đã đỏ. Hỏi ban đầu cần tô ít nhất bao nhiêu ô đỏ để lan kín cả bảng <code>n × n</code>?"</i> Nếu thử vẽ tay trên bảng <code>6×6</code> hay <code>8×8</code> rất dễ kết luận sai! Hãy xét <b>Chu vi <code>P</code> của miền ô đỏ</b>: ban đầu có <code>k</code> ô đỏ thì chu vi tối đa là <code>P₀ ≤ 4k</code>. Mỗi khi 1 ô trắng hóa đỏ, nó có 4 cạnh nhưng ít nhất 2 cạnh giáp ô đỏ cũ đã biến mất khỏi biên ngoài, và nó chỉ đóng góp tối đa <code>2</code> cạnh biên mới ⇒ <b>Chu vi <code>P</code> không bao giờ tăng</b> (<code>P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k</code>)! Mà khi cả bảng <code>n × n</code> hóa đỏ hoàn toàn, chu vi của bảng là <code>4n</code> ⇒ bắt buộc <code>4n ≤ 4k ⇔ k ≥ n</code> (và <code>n</code> ô trên đường chéo chính lan kín thật)!`,
    applicationsHtml: `<b>• Mô hình Dịch tễ học Lan truyền Ngưỡng, Vật lý Vật liệu Từ (Ising Model) &amp; Lan truyền Tin tức trên Mạng Xã hội.</b><br/><b>• Dung sai Lỗi Bộ nhớ Mảng Lưới 2D trong Siêu máy tính.</b>`,
    examFormulas: {
      1: `<b>Định lý Chu vi Đề 1 (Lan truyền ngưỡng ≥ 2 láng giềng trên bảng vuông n × n):</b> <span class="m-inline">4n = P<sub>cuối</sub> ≤ P<sub>đầu</sub> ≤ 4k ⟹ k<sub>min</sub> = n</span>!`,
      2: `<b>Bất biến &amp; Cận Bậc Đồ thị Quen biết Đề 2 (Đếm hai chiều cạnh giữa hai nhóm đỉnh A, B):</b> Tổng số mối quen biết từ nhóm <code>A</code> sang <code>B</code> luôn bằng tổng từ <code>B</code> sang <code>A</code>: <span class="m-inline">∑<sub>u∈A</sub> deg(u) = ∑<sub>v∈B</sub> deg(v)</span>!`,
      3: `<b>Bất biến Biệt thức Δ Đề 3 (Phép biến đổi tam thức bậc hai ax² + bx + c):</b> Phép tịnh tiến <span class="m-inline">P(x) → P(x + k)</span> và phép đảo đối xứng hệ số <span class="m-inline">(a, b, c) ↔ (c, b, a)</span> đều bảo toàn tuyệt đối biệt thức <span class="m-inline">Δ = b² − 4ac</span>!`,
      4: `<b>Mở rộng Hình chữ nhật m × n Đề 4 (Lan truyền ngưỡng ≥ 2 trên bảng m × n):</b> Chu vi cuối bằng <span class="m-inline">2(m + n) ≤ 4k ⟹ k<sub>min</sub> = ⌈${frac('m + n', '2')}⌉</span> (kèm cấu hình đường chéo nối bậc thang đạt đúng dấu <code>"="</code>)!`
    }
  };

  F[406] = {
    name: 'Xích Markov Trạng Thái Hữu Hạn, Truy Hồi Xác Suất Đối Xứng & Kỳ Vọng Thời Gian Quay Lại',
    formulaHtml: `pₙ = P(Xₙ = A) = ${frac('1', 'd')} · (1 − p<sub>n−1</sub>) &nbsp;(trên đồ thị đều  K<sub>d+1</sub>) &nbsp;;&nbsp; E[T<sub>A → A</sub>] = ${frac('1', 'π<sub>A</sub>')} = |V|  (đồ thị đều)`,
    symbolsHtml: `<code>pₙ</code> là xác suất hạt/con ếch đứng tại đỉnh xuất phát <code>A</code> sau đúng <code>n</code> bước nhảy ngẫu nhiên đều sang các đỉnh kề; <code>π<sub>A</sub></code> là phân phối dừng (xác suất dài hạn ở đỉnh <code>A</code>).`,
    operationHtml: `<b>Bản chất phép tính (Gộp các trạng thái đối xứng để giảm từ 4–8 biến xuống chỉ còn 1 biến!):</b> Khi con ếch nhảy ngẫu nhiên trên Tam giác đều <code>ABC</code> hay Tứ diện đều <code>ABCD</code>, đừng viết hệ 4 phương trình 4 ẩn! Vì mọi đỉnh khác <code>A</code> đều bình đẳng đối xứng với nhau nên ta chỉ cần <b>2 nhóm trạng thái</b>: <i>"Đang ở A"</i> (xác suất <code>pₙ</code>) và <i>"Đang không ở A"</i> (xác suất <code>1 − pₙ</code>). Nếu ở bước <code>n − 1</code> ếch đang ở <code>A</code> thì bước <code>n</code> chắc chắn rời khỏi <code>A</code>; nếu đang ở một đỉnh ngoài <code>A</code> (xác suất <code>1 − p<sub>n−1</sub></code>) thì có xác suất <code>1/d</code> nhảy về lại <code>A</code> ⇒ thu ngay công thức 1 dòng <b><code>pₙ = (1 − p<sub>n−1</sub>) / d</code></b> với <code>p₀ = 1</code>!`,
    applicationsHtml: `<b>• Thuật toán Xếp hạng Trang Web Google PageRank:</b> Mô hình hóa người lướt web nhảy ngẫu nhiên qua các liên kết dưới dạng Xích Markov tỷ đỉnh.<br/><b>• Mô hình Ngôn ngữ AI, Tài chính Định lượng (Phỏng vấn Jane Street / Citadel) &amp; Động lực học Phân tử Sinh học.</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Bước nhảy ngẫu nhiên trên Tam giác K₃ — d = 2):</b> <span class="m-inline">p₀ = 1,  pₙ = ${frac('1 − p<sub>n−1</sub>', '2')}</span> (nghiệm tổng quát: <span class="m-inline">pₙ = ${frac('1', '3')} + ${frac('2', '3')}(−${frac('1', '2')})ⁿ</span>)!`,
      2: `<b>Định lý Kac Đề 2 (Thời gian trung bình quay trở lại đỉnh xuất phát A trên đồ thị đối xứng V đỉnh):</b> Thiết lập hệ kỳ vọng trạng thái bước đầu <span class="m-inline">E<sub>B</sub> = 1 + ${frac('1', 'd')}·0 + ${frac('d − 1', 'd')}E<sub>B</sub> ⇒ E<sub>B</sub> = d</span> ⇒ <span class="m-inline">E[T<sub>A→A</sub>] = 1 + E<sub>B</sub> = d + 1 = |V|</span>!`,
      3: `<b>Bất biến Đồ thị Hai phía Đề 3 (Bước nhảy trên Hình vuông / Khối lập phương):</b> Mọi bước nhảy đều đổi màu chẵn ↔ lẻ của đỉnh: sau số lẻ bước xác suất về <code>A</code> bằng <code>0</code>; trên hình vuông <code>ABCD</code>, từ <code>B</code> hay <code>D</code> bước kế đều sang <code>{A, C}</code> với xác suất <code>1/2</code> về <code>A</code> ⇒ <span class="m-inline">p<sub>2k</sub> = ${frac('1', '2')}</span> cố định với mọi <code>k ≥ 1</code>!`,
      4: `<b>Công thức Đề 4 (Bước nhảy trong Không gian 3D — Tứ diện đều K₄ với d = 3):</b> <span class="m-inline">p₀ = 1,  p₁ = 0,  pₙ = ${frac('1 − p<sub>n−1</sub>', '3')}</span>!`
    }
  };

  F[403] = {
    name: 'Quy Hoạch Động Đếm Tổ Hợp 1 Chiều: Truy Hồi Fibonacci, Nút Chặn & Dãy Jacobsthal',
    formulaHtml: `dp[n] = dp[n − 1] + dp[n − 2] &nbsp;;&nbsp; aₙ = a<sub>n−1</sub> + 2·a<sub>n−2</sub> = ${frac('2<sup>n+1</sup> + (−1)ⁿ', '3')}  (Jacobsthal)`,
    symbolsHtml: `<code>dp[n]</code> là số cấu hình hợp lệ có kích thước <code>n</code>; trạng thái cơ sở (base cases) <code>dp[0], dp[1]</code> phải được xác định cẩn thận để khớp từ bước chuyển đầu tiên.`,
    operationHtml: `<b>Bản chất phép tính (Phân hoạch theo hành động cuối cùng — Quy hoạch động trạng thái!):</b> Khi đếm số xâu nhị phân độ dài <code>n</code> không có hai số <code>1</code> kề nhau (hoặc số cách leo thang, lát gạch), liệt kê trực tiếp sẽ bùng nổ theo hàm mũ. Thay vào đó, hãy chia tập tất cả cấu hình độ dài <code>n</code> thành các nhánh <b>đôi một rời nhau</b> dựa vào ký tự/viên gạch đặt ở <b>vị trí cuối cùng</b>:<br/>• Nếu kết thúc bằng <code>0</code>: <code>n − 1</code> vị trí trước tự do hoàn toàn ⇒ có <code>dp[n − 1]</code> xâu.<br/>• Nếu kết thúc bằng <code>1</code>: vị trí áp chót <code>n − 1</code> bị ép buộc phải là <code>0</code>, còn <code>n − 2</code> vị trí đầu tự do ⇒ có <code>dp[n − 2]</code> xâu!<br/>Khi xuất hiện trạng thái phức tạp hơn (như chuỗi tam phân <code>{0, 1, 2}</code> cấm <code>00</code>), chỉ cần tách 2 mảng trạng thái song song <code>Z[n]</code> (kết thúc bằng 0) và <code>NZ[n]</code> (kết thúc khác 0)!`,
    applicationsHtml: `<b>• Thiết kế Thuật toán Quy hoạch Động (Dynamic Programming — Richard Bellman):</b> Trụ cột số 1 của đề thi Tuyển sinh Chuyên Tin, HSG Quốc gia Tin học (VOI) và phỏng vấn kỹ sư phần mềm.<br/><b>• Lý thuyết Mã hóa Kênh Truyền thông Có Ràng buộc (Constrained Channel Capacity Shannon).</b>`,
    examFormulas: {
      1: `<b>Công thức Đề 1 (Xâu nhị phân độ dài n không có hai bit 1 liên tiếp):</b> <span class="m-inline">F(1) = 2,  F(2) = 3,  F(n) = F(n − 1) + F(n − 2)</span>.`,
      2: `<b>Quy tắc Đề 2 (Quy hoạch động leo thang có bậc hỏng k):</b> Gán cứng <b><code>dp[k] = 0</code></b> rồi giữ nguyên công thức cộng <span class="m-inline">dp[i] = dp[i − 1] + dp[i − 2]</span> cho mọi bậc không hỏng (hoặc dùng quy tắc nhân qua điểm nút bắt buộc <span class="m-inline">0 → k−1 → k+1 → N</span>)!`,
      3: `<b>Công thức Đề 3 (Lát bảng 2 × n bằng gạch 1×2 và gạch vuông 2×2 — Dãy Jacobsthal):</b> Cột cuối đặt 1 gạch dọc còn <span class="m-inline">a<sub>n−1</sub></span>; đặt 2 gạch ngang HOẶC 1 gạch vuông 2×2 đều còn <span class="m-inline">a<sub>n−2</sub></span> ⇒ <span class="m-inline">aₙ = a<sub>n−1</sub> + 2·a<sub>n−2</sub></span> (với <code>a₁ = 1, a₂ = 3</code>)!`,
      4: `<b>Hệ Truy hồi Trạng thái Đề 4 (Xâu k-phân cấm hai chữ số 0 kề nhau):</b> Gọi <span class="m-inline">Tₙ</span> là tổng số xâu độ dài <code>n</code>: kết thúc khác <code>0</code> có <span class="m-inline">(k − 1)T<sub>n−1</sub></span> xâu; kết thúc bằng <code>0</code> buộc sát trước khác <code>0</code> nên có <span class="m-inline">(k − 1)T<sub>n−2</sub></span> xâu ⇒ <span class="m-inline">Tₙ = (k − 1)(T<sub>n−1</sub> + T<sub>n−2</sub>)</span>!`
    }
  };

  F[411] = {
    name: 'Tối Ưu Hóa Thuật Toán: Tham Lam (Greedy), Cây Nén Huffman & Quy Hoạch Động Đổi Tiền',
    formulaHtml: `Lập lịch đoạn: Chọn  min(end<sub>i</sub>) &nbsp;;&nbsp; Đổi tiền DP:  dp[x] = 1 + min<sub>c ∈ C,  c ≤ x</sub> dp[x − c]`,
    symbolsHtml: `<code>[start<sub>i</sub>, end<sub>i</sub>)</code> là các ca họp cần chọn tập con lớn nhất đôi một không giao nhau; <code>C</code> là tập mệnh giá đồng xu; <code>dp[x]</code> là số đồng xu ít nhất tạo thành tổng tiền <code>x</code>.`,
    operationHtml: `<b>Bản chất phép tính (Phân biệt ranh giới sống còn giữa Tham lam và Quy hoạch động!):</b><br/>• <b>Khi nào Tham lam (Greedy) đúng 100%?</b> Trong bài toán <i>Lập lịch chọn nhiều ca họp nhất</i> (luôn chọn ca <b>kết thúc sớm nhất</b> để nhường nhiều thời gian trống nhất cho phần sau — chứng minh bằng <i>Exchange Argument</i>) và bài toán <i>Hàn nối cáp / Mã nén Huffman</i> (luôn gộp <b>2 đoạn ngắn nhất</b> hiện có vì chúng sẽ bị cộng lặp lại nhiều tầng nhất ở đáy cây!).<br/>• <b>Khi nào Tham lam THẤT BẠI?</b> Trong bài toán <i>Đổi tiền với bộ mệnh giá bất kỳ</i> (như <code>{1, 6, 10}</code> đổi <code>28</code>: tham lam bốc <code>10+10+6+1+1 = 5</code> xu, nhưng tối ưu thật sự là <code>10+6+6+6 = 4</code> xu!), hoặc <i>Qua cầu đêm với 1 đèn pin</i> (để người nhanh nhất cầm đèn dẫn từng người chậm sẽ chậm hơn việc cho <b>2 người chậm nhất đi cùng nhau 1 lượt</b>!). Lúc đó phải dùng Quy hoạch động hoặc so sánh hai chiến lược ghép cặp!`,
    applicationsHtml: `<b>• Chuẩn Nén Tệp ZIP / GZIP / Ảnh JPEG / MP3 (Mã hóa Huffman):</b> Được hàng tỷ thiết bị sử dụng mỗi ngày để giảm dung lượng tệp không mất dữ liệu.<br/><b>• Hệ điều hành Lập lịch Tiến trình CPU, Điều phối Cổng Sân bay &amp; Tối ưu Chi phí Logistics.</b>`,
    examFormulas: {
      1: `<b>Thuật toán Tham lam Lập lịch Đoạn Đề 1 (Earliest Finish Time First):</b> Sắp xếp các đoạn tăng dần theo <b>thời điểm kết thúc <code>end<sub>i</sub></code></b> (KHÔNG phải theo thời điểm bắt đầu hay độ dài ngắn nhất!), chọn đoạn đầu tiên rồi lặp chọn đoạn kế tiếp có <code>start ≥ end<sub>vừa chọn</sub></code>.`,
      2: `<b>Thuật toán Huffman Đề 2 (Gộp n đoạn chi phí tổng nhỏ nhất):</b> Đưa vào hàng đợi ưu tiên (Min-Heap): mỗi bước rút <b>2 số nhỏ nhất <code>u, v</code></b>, cộng <code>u + v</code> vào tổng chi phí rồi đẩy <code>(u + v)</code> trở lại tập hợp cho tới khi còn 1 phần tử!`,
      3: `<b>Quy hoạch động Đổi tiền Đề 3:</b> Khởi tạo <code>dp[0] = 0</code>, tính tuần tự từ <code>1..S</code> theo <span class="m-inline">dp[x] = 1 + min<sub>c ≤ x</sub> dp[x − c]</span> để tìm nghiệm tối ưu toàn cục.`,
      4: `<b>Định lý Qua cầu Đêm Đề 4 (Tốc độ t₁ ≤ t₂ ≤ t₃ ≤ t₄):</b> Luôn so sánh <b>2 chiến lược chuẩn</b> cho 2 người chậm nhất <code>(t₃, t₄)</code>: Chiến lược A (<code>t₁</code> làm tài xế riêng): <span class="m-inline">2t₁ + t₂ + t₃ + t₄</span>; Chiến lược B (<code>t₁, t₂</code> qua trước làm trạm trung chuyển cho <code>t₃, t₄</code> đi chung!): <span class="m-inline">t₁ + 3t₂ + t₄</span>!`
    }
  };

  F[416] = {
    name: 'Lý Thuyết Thông Tin & Mã Tự Sửa Lỗi Vũ Trụ Hamming(n, k) & Cận Đóng Gói Cầu',
    formulaHtml: `S = (s₄ s₂ s₁)₂  chỉ đúng vị trí bit lỗi! &nbsp;;&nbsp; 2ᵏ · (1 + n) ≤ 2ⁿ  (Cận Hamming sửa 1 lỗi)`,
    symbolsHtml: `<code>n</code> là tổng độ dài khung bit truyền đi, <code>k</code> là số bit dữ liệu gốc, <code>r = n − k</code> là số bit kiểm tra chẵn lẻ đặt tại các vị trí lũy thừa của 2 (<code>1, 2, 4, 8, ...</code>); <b>Khoảng cách Hamming</b> <code>d(u, v)</code> là số vị trí bit mà hai xâu <code>u, v</code> khác nhau.`,
    operationHtml: `<b>Bản chất phép tính (Phát minh vĩ đại của Richard Hamming năm 1950):</b> Một bit kiểm tra chẵn lẻ đơn lẻ chỉ báo động <i>"có lỗi"</i> chứ không biết bit nào hỏng để sửa. Hamming đánh số các vị trí từ <code>1..7</code> ở dạng nhị phân 3-bit (<code>001..111</code>):<br/>• Bit kiểm tra <code>p₁</code> kiểm tra mọi vị trí có bit cuối = 1 (<code>1, 3, 5, 7</code>); <code>p₂</code> kiểm tra mọi vị trí có bit giữa = 1 (<code>2, 3, 6, 7</code>); <code>p₄</code> kiểm tra mọi vị trí có bit đầu = 1 (<code>4, 5, 6, 7</code>).<br/>• Khi tia vũ trụ bắn lật đúng 1 bit tại vị trí <code>j</code>, các tổng kiểm tra <code>(s₄, s₂, s₁)</code> bị lẻ <code>(=1)</code> đúng tại những nhóm chứa <code>j</code> — ghép 3 kết quả kiểm tra thành số nhị phân <span class="m-inline">(s₄s₂s₁)₂</span> cho ra <b>chính xác địa chỉ thập phân <code>j</code> của bit bị hỏng</b> để tự động lật ngược sửa lỗi ngay tại chỗ!`,
    applicationsHtml: `<b>• Truyền thông Tàu Thăm dò Không gian sâu NASA (Mars Rover / Voyager), Vệ tinh GPS &amp; Bộ nhớ RAM ECC Máy chủ:</b> Tự động sửa lỗi bit do bức xạ tia vũ trụ mà không cần yêu cầu gửi lại từ khoảng cách hàng trăm triệu km.<br/><b>• Đĩa lưu trữ RAID, Truyền thông 5G &amp; Điện toán Lượng tử Sửa lỗi (Quantum Error Correction).</b>`,
    examFormulas: {
      1: `<b>Giải mã Syndrome Hamming(7, 4) Đề 1:</b> Tính <span class="m-inline">s₁ = (b₁⊕b₃⊕b₅⊕b₇),  s₂ = (b₂⊕b₃⊕b₆⊕b₇),  s₄ = (b₄⊕b₅⊕b₆⊕b₇)</span> ⇒ Nếu <span class="m-inline">S = 4s₄ + 2s₂ + s₁ ≠ 0</span> thì đảo bit <span class="m-inline">b<sub>S</sub></span> rồi trích 4 bit dữ liệu <span class="m-inline">(b₃, b₅, b₆, b₇)</span>!`,
      2: `<b>Bất đẳng thức Đóng gói Cầu Hamming Đề 2 (Sphere-Packing Bound):</b> Để sửa mọi lỗi đơn trên khung <code>n</code> bit, mỗi từ mã cần một "quả cầu bảo vệ" gồm <code>1 + n</code> xâu rời nhau (chính nó + <code>n</code> xâu lệch 1 bit) ⇒ <span class="m-inline">2ᵏ(n + 1) ≤ 2ⁿ ⇔ n + 1 ≤ 2<sup>n−k</sup></span> (dấu <code>"="</code> đạt tại <b>Mã hoàn hảo</b> <span class="m-inline">n = 2ʳ − 1</span> như Hamming(7,4) và Hamming(15,11))!`,
      3: `<b>Cận Đóng gói &amp; Cận Plotkin Đề 3 (Chọn nhiều xâu nhất đôi một cách nhau ≥ d bit):</b> Để tự sửa <code>t</code> lỗi (hoặc phát hiện <code>d − 1</code> lỗi), khoảng cách Hamming tối thiểu phải thỏa <span class="m-inline">d<sub>min</sub> ≥ 2t + 1</span>; kiểm tra tổng khoảng cách đôi một <span class="m-inline">∑<sub>u&lt;v</sub> d(u, v) ≥ M·(M−1)/2 · d<sub>min</sub></span> trên từng cột bit để chặn trên số từ mã <code>M</code>!`,
      4: `<b>Lưới Chẵn lẻ 2 Chiều Đề 4 (2D Parity Matrix R × C):</b> Lưới 2 chiều luôn bắt được 1, 2, 3 lỗi; mẫu 4 lỗi nhỏ nhất <b>tàng hình</b> (làm mọi hàng và mọi cột đều chứa chẵn lỗi!) chính là <b>4 góc của một hình chữ nhật con</b> ⇒ có <span class="m-inline">${binom('R', '2')} × ${binom('C', '2')}</span> mẫu!`
    }
  };
})();

